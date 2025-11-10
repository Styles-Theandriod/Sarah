// lib/api.ts
import axios from "axios";

export const api = axios.create({
  baseURL: "https://your-backend.example.com/api", // replace with your backend
  timeout: 10000,
});

// Optionally add interceptors for auth tokens
