import { fetchProducts } from "./js/api.js";
import { Product } from "./js/product.js";
import {
  renderProducts,
  setLoading,
  setError,
  setTableVisibility,
  renderSummary,
  renderCategories,
  setEmpty,
} from "./js/ui.js";

let allProducts = [];

const productSearch = document.getElementById("product-search");
const inventoryControls = document.getElementById("inventory-controls");
const categoryFilter = document.getElementById("category-filter");
const sortProducts = document.getElementById("sort-products");

function applyFilters() {
  const searchTerm = productSearch.value.trim().toLowerCase();
  const selectedCategory = categoryFilter.value;
  const selectedSort = sortProducts.value;

  let visibleProducts = [...allProducts];

  visibleProducts = visibleProducts.filter((product) =>
    product.name.toLowerCase().includes(searchTerm),
  );

  if (selectedCategory !== "all") {
    visibleProducts = visibleProducts.filter(
      (product) => product.categoryId === Number(selectedCategory),
    );
  }

  switch (selectedSort) {
    case "price-asc":
      visibleProducts.sort((a, b) => a.price - b.price);
      break;

    case "price-desc":
      visibleProducts.sort((a, b) => b.price - a.price);
      break;

    case "stock-asc":
      visibleProducts.sort((a, b) => a.stock - b.stock);
      break;

    case "stock-desc":
      visibleProducts.sort((a, b) => b.stock - a.stock);
      break;

    default:
      break;
  }

  renderProducts(visibleProducts);
  renderSummary(visibleProducts);

  const isEmpty = visibleProducts.length === 0;

  if (isEmpty) {
    setEmpty(true);
    setTableVisibility(false);
  } else {
    setEmpty(false);
    setTableVisibility(true);
  }
}

async function init() {
  setLoading(true);
  setError(false);
  setTableVisibility(false);
  setEmpty(false);

  inventoryControls.addEventListener("submit", (event) => {
    event.preventDefault();
  });

  try {
    const data = await fetchProducts();

    allProducts = data.map((product) => new Product(product));

    renderCategories(allProducts);
    applyFilters();

    productSearch.addEventListener("input", applyFilters);
    categoryFilter.addEventListener("change", applyFilters);
    sortProducts.addEventListener("change", applyFilters);
  } catch (error) {
    console.error(error);

    setError(true);
  } finally {
    setLoading(false);
  }
}

init();
