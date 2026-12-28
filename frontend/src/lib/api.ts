
import axios from "axios";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  "http://127.0.0.1:8000/api";

export const MEDIA_URL = API_URL.replace(/\/api\/?$/, "");

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export function getMediaUrl(path: string | null | undefined) {
  if (!path) return "";

  if (path.startsWith("http")) return path;

  return `${MEDIA_URL}${path.startsWith("/") ? "" : "/"}${path}`;
}

export default api;
