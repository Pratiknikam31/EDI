const JSON_SERVER_BASE = (import.meta.env.VITE_JSON_SERVER_URL || '/mock-api').replace(/\/$/, '');

export const jsonServerUrl = (path = '') => {
  const suffix = String(path).replace(/^\//, '');
  return suffix ? `${JSON_SERVER_BASE}/${suffix}` : JSON_SERVER_BASE;
};
