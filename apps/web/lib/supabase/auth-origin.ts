const localHosts = new Set(["localhost", "127.0.0.1"]);

export function getAuthOrigin(requestOrigin: string | null) {
  const configured = process.env.APP_URL?.trim();
  const value = configured || requestOrigin;

  if (!value || !URL.canParse(value)) {
    return null;
  }

  const origin = new URL(value);
  if (origin.username || origin.password) {
    return null;
  }

  if (localHosts.has(origin.hostname) && origin.protocol === "http:") {
    return origin.origin;
  }

  return configured && origin.protocol === "https:" ? origin.origin : null;
}
