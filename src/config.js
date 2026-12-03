const rawApiUrl =
  import.meta.env.VITE_API_URL || 'https://api-immigration.netlify.app';

export const API_URL = rawApiUrl.replace(/\/+$/, '');

export async function parseJsonSafe(response) {
  try {
    return await response.json();
  } catch {
    return {};
  }
}
