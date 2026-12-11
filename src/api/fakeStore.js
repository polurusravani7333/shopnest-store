// All calls to the Fake Store API live in this one file.
const BASE_URL = "https://fakestoreapi.com";

async function request(path) {
  const response = await fetch(`${BASE_URL}${path}`);
  if (!response.ok) {
    throw new Error(`The server responded with status ${response.status}.`);
  }
  // The API returns an empty body for a product id that does not exist,
  // so read the text first and only parse it when there is something to parse.
  const text = await response.text();
  return text ? JSON.parse(text) : null;
}

export const getProducts = () => request("/products");
export const getCategories = () => request("/products/categories");
export const getProduct = (id) => request(`/products/${id}`);
