const tableBody = document.getElementById("products-table-body");
const tableRegion = document.getElementById("products-table-region");
const loadingState = document.getElementById("loading-state");
const errorState = document.getElementById("error-state");
const totalProducts = document.getElementById("total-products");
const needsReorder = document.getElementById("needs-reorder");
const stockValue = document.getElementById("stock-value");
const visibleProductsCount = document.getElementById("visible-products-count");
const categoryFilter = document.getElementById("category-filter");
const emptyState = document.getElementById("empty-state");

export function renderProducts(products) {
  tableBody.replaceChildren();

  for (const product of products) {
    const row = document.createElement("tr");

    const nameCell = document.createElement("td");
    nameCell.textContent = product.name;

    const categoryCell = document.createElement("td");
    categoryCell.textContent = product.category;

    const supplierCell = document.createElement("td");
    supplierCell.textContent = product.supplier;

    const priceCell = document.createElement("td");
    priceCell.textContent = product.price.toFixed(2);
    priceCell.classList.add("cell--numeric");

    const stockCell = document.createElement("td");
    stockCell.textContent = product.stock;
    stockCell.classList.add("cell--numeric");

    const statusCell = document.createElement("td");

    const status = document.createElement("span");

    status.classList.add("status");

    if (product.discontinued) {
      status.textContent = "Discontinued";
      status.classList.add("status--discontinued");
    } else if (product.needsReorder()) {
      status.textContent = "Needs reorder";
      status.classList.add("status--needs-reorder");
      row.classList.add("row--needs-reorder");
    } else {
      status.textContent = "In stock";
      status.classList.add("status--in-stock");
    }

    statusCell.append(status);

    row.append(
      nameCell,
      categoryCell,
      supplierCell,
      priceCell,
      stockCell,
      statusCell,
    );

    tableBody.append(row);
  }
}

export function setLoading(isLoading) {
  loadingState.hidden = !isLoading;
}

export function setError(hasError) {
  errorState.hidden = !hasError;
}

export function setTableVisibility(isVisible) {
  tableRegion.hidden = !isVisible;
}

export function renderSummary(products) {
  totalProducts.textContent = products.length;

  needsReorder.textContent = products.filter(
    (product) => product.needsReorder() === true,
  ).length;

  stockValue.textContent = products
    .reduce((acc, product) => product.stockValue + acc, 0)
    .toFixed(2);

  visibleProductsCount.textContent = `Products shown: ${products.length}`;
}

export function renderCategories(products) {
  const categories = new Map();

  for (const product of products) {
    categories.set(product.categoryId, product.category);
  }

  for (const [id, name] of categories) {
    const option = document.createElement("option");
    option.value = id;
    option.textContent = name;

    categoryFilter.append(option);
  }
}

export function setEmpty(isEmpty) {
  emptyState.hidden = !isEmpty;
}
