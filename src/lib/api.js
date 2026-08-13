const API_URL = "https://fakestoreapi.com/products";

async function apiFetch(endpoint = "") {
  const response = await fetch(`${API_URL}${endpoint}`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(
      `API Error: ${response.status} ${response.statusText}`
    );
  }

  return response.json();
}

export async function getProducts() {
  return apiFetch();
}

export async function getProductById(id) {
  return apiFetch(`/${id}`);
}