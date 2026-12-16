import { fetchProducts } from "./js/api.js";
import { Product } from "./js/product.js";

console.log("Inventory Monitor initialized");

async function init() {
  try {
    const data = await fetchProducts();

    const products = data.map((product) => new Product(product));

    console.log(products);
  } catch (error) {
    console.error(error);
  }
}

init();
