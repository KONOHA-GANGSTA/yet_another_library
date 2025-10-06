const { VITE_API_URL, DEV } = import.meta.env;

const BASE_URL = `${DEV ? "" : VITE_API_URL}/api`;

export const fetchClient = async <T>(
  endpoint: string,
  method: "POST" | "GET" | "PUT" | "DELETE" = "GET",
  params?: T,
  body?: object
) => {
  const url = `${BASE_URL}${endpoint}?${new URLSearchParams(params || {})}`;

  const config = {
    headers: {
      "Content-Type": "application/json",
    },
    method,
    body: body ? JSON.stringify(body) : undefined,
  };

  const response = await fetch(url, config);

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  return response.json();
};
