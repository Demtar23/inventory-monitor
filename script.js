import { fetchProducts } from "./js/api.js";
import { Product } from "./js/product.js";
import {
  renderProducts,
  setLoading,
  setError,
  setTableVisibility,
  renderSummary,
} from "./js/ui.js";

async function init() {
  setLoading(true);
  setError(false);
  setTableVisibility(false);

  try {
    const data = await fetchProducts();

    const products = data.map((product) => new Product(product));

    renderProducts(products);
    renderSummary(products);

    setTableVisibility(true);
  } catch (error) {
    console.error(error);

    setError(true);
  } finally {
    setLoading(false);
  }
}

init();
