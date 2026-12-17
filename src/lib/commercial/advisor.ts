export const COMMERCIAL_ADVISOR = {
    name: "Matías",
    role: "Administrador del sistema comercial",
    email: "vaglimatias@zonaurbanapublicidad.com.ar",
} as const;

export function buildAdvisorMailto(subject?: string, body?: string): string {
    const params = new URLSearchParams();
    if (subject) params.set("subject", subject);
    if (body) params.set("body", body);
    const query = params.toString();
    return query
        ? `mailto:${COMMERCIAL_ADVISOR.email}?${query}`
        : `mailto:${COMMERCIAL_ADVISOR.email}`;
}
