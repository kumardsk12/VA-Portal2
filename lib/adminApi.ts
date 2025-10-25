import axios from "axios";
import { readUserToken } from "@/lib/auth";

export function adminClient() {
  const token = readUserToken();
  return axios.create({
    baseURL:
      process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/$/, "") ||
      "http://localhost:5000/api",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {})
    },
    withCredentials: true
  });
}
