const BASE_URL = "https://services.odata.org/V4/Northwind/Northwind.svc/";

export async function fetchProducts() {
  const allProducts = [];
  let url = `${BASE_URL}Products?$expand=Category,Supplier`;

  while (url) {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const data = await response.json();

    allProducts.push(...data.value);

    const nextLink = data["@odata.nextLink"];

    if (nextLink) {
      url = new URL(nextLink, BASE_URL).href;
    } else {
      url = null;
    }
  }

  return allProducts;
}
