"use client";

import { useEffect, useMemo } from "react";
import { MapContainer, TileLayer, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet.markercluster";
import "leaflet.markercluster/dist/MarkerCluster.css";
import type { PublicStructure } from "@/lib/structures/schemas";
import { getStructureAddress, hasCoordinates } from "@/lib/structures/helpers";

const BRAND = "#dc2626";
const DEFAULT_CENTER: [number, number] = [-34.85, -58.47];
const DEFAULT_ZOOM = 9;

const pinIcon = L.divIcon({
    className: "",
    html: `<svg width="24" height="32" viewBox="0 0 24 32" style="filter:drop-shadow(0 2px 6px rgba(0,0,0,0.45))">
        <path d="M12 0C5.4 0 0 5.4 0 12c0 9 12 20 12 20s12-11 12-20C24 5.4 18.6 0 12 0z" fill="${BRAND}" stroke="#fff" stroke-width="1.5"/>
        <circle cx="12" cy="12" r="4.5" fill="#fff"/>
    </svg>`,
    iconSize: [24, 32],
    iconAnchor: [12, 32],
    popupAnchor: [0, -30],
});

function clusterIcon(cluster: L.MarkerCluster) {
    return L.divIcon({
        className: "",
        html: `<div style="width:40px;height:40px;display:flex;align-items:center;justify-content:center;border-radius:9999px;background:${BRAND};border:2px solid #fff;color:#fff;font-weight:800;font-size:13px;box-shadow:0 4px 12px rgba(0,0,0,0.4)">${cluster.getChildCount()}</div>`,
        iconSize: [40, 40],
    });
}

const escapeHtml = (s: string) =>
    s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function StructuresMarkersLayer({
    structures,
}: {
    structures: Array<PublicStructure & { latitude: number; longitude: number }>;
}) {
    const map = useMap();

    useEffect(() => {
        const group = L.markerClusterGroup({
            iconCreateFunction: clusterIcon,
            maxClusterRadius: 42,
            disableClusteringAtZoom: 15,
        });

        for (const item of structures) {
            const address = getStructureAddress(item);
            const href = `/estructuras/${encodeURIComponent(item.slug)}`;
            const popupHtml = `
                <div style="min-width:210px;font-family:Inter,sans-serif;color:#111;padding:2px;">
                    <div style="font-size:11px;font-weight:700;text-transform:uppercase;color:#dc2626;margin-bottom:2px;">
                        ${escapeHtml(item.locality)} · ${escapeHtml(item.format_label)}
                    </div>
                    <div style="font-size:14px;font-weight:700;line-height:1.25;margin-bottom:6px;">
                        ${escapeHtml(item.name)}
                    </div>
                    ${
                        address
                            ? `<div style="font-size:12px;color:#525252;margin-bottom:10px;">${escapeHtml(address)}</div>`
                            : `<div style="margin-bottom:10px;"></div>`
                    }
                    <a href="${href}" style="display:inline-block;background:#dc2626;color:#fff;font-size:12px;font-weight:600;padding:6px 12px;border-radius:6px;text-decoration:none;">
                        Ver ubicación →
                    </a>
                </div>
            `;

            L.marker([item.latitude, item.longitude], { icon: pinIcon })
                .bindPopup(popupHtml)
                .addTo(group);
        }

        map.addLayer(group);

        if (structures.length === 1) {
            map.setView([structures[0].latitude, structures[0].longitude], 14);
        } else if (structures.length > 1) {
            const bounds = L.latLngBounds(
                structures.map((s) => [s.latitude, s.longitude] as [number, number])
            );
            map.fitBounds(bounds, { padding: [48, 48], maxZoom: 14 });
        }

        return () => {
            map.removeLayer(group);
        };
    }, [map, structures]);

    return null;
}

interface StructuresMapCanvasProps {
    structures: PublicStructure[];
    singleCenter?: [number, number];
    zoom?: number;
}

export default function StructuresMapCanvas({
    structures,
    singleCenter,
    zoom,
}: StructuresMapCanvasProps) {
    const geoStructures = useMemo(
        () => structures.filter(hasCoordinates),
        [structures]
    );

    const initialCenter: [number, number] = singleCenter
        ? singleCenter
        : geoStructures.length > 0
          ? [geoStructures[0].latitude, geoStructures[0].longitude]
          : DEFAULT_CENTER;

    const initialZoom = zoom ?? (singleCenter ? 14 : DEFAULT_ZOOM);

    return (
        <MapContainer
            center={initialCenter}
            zoom={initialZoom}
            scrollWheelZoom={false}
            className="w-full h-full z-0"
            style={{ height: "100%", width: "100%", background: "#111" }}
        >
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
                className="map-tiles-dark"
            />
            <StructuresMarkersLayer structures={geoStructures} />
        </MapContainer>
    );
}
