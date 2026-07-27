const BASE_URL = "http://127.0.0.1:5000/api";

async function handle(res) {
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || "Something went wrong");
  }
  return data;
}

export function getProducts(params) {
  const query = new URLSearchParams(params).toString();
  return fetch(`${BASE_URL}/products?${query}`).then(handle);
}

export function getCategories() {
  return fetch(`${BASE_URL}/categories`).then(handle);
}

export function getProduct(id) {
  return fetch(`${BASE_URL}/products/${id}`).then(handle);
}

export function createProduct(payload) {
  return fetch(`${BASE_URL}/products`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  }).then(handle);
}

export function updateProduct(id, payload) {
  return fetch(`${BASE_URL}/products/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  }).then(handle);
}

export function deleteProduct(id) {
  return fetch(`${BASE_URL}/products/${id}`, { method: "DELETE" }).then(handle);
}
