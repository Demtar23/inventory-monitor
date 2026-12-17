# Inventory Monitor

A lightweight inventory monitoring dashboard built with
vanilla HTML, CSS, and JavaScript using the Northwind OData API.

## Overview

Inventory Monitor is a lightweight dashboard for reviewing product inventory
from the public Northwind OData service. It provides a clear view of current
stock levels, products that need reordering, and the total value of the
inventory currently displayed.

## Features

- Loads all Northwind products with automatic OData pagination.
- Displays product, category, supplier, price, stock, and status information.
- Highlights active products whose stock is at or below the reorder level.
- Calculates product count, reorder count, and stock value for the currently
  visible products.
- Supports case-insensitive product search and category filtering.
- Sorts products by price or stock in ascending and descending order.
- Provides loading, error, and empty-result states.
- Uses a responsive layout suitable for desktop and mobile screens.

## Technologies

- HTML5
- CSS3
- JavaScript (ES6+)
- Northwind OData API
- SQL (queries for the Northwind schema)

## Getting Started

The project has no package dependencies or build step. Because it uses ES
modules and fetches data from an external API, serve the project over HTTP
instead of opening `index.html` directly.

1. Clone or download the repository.
2. Open the project folder in Visual Studio Code.
3. Start a local HTTP server, for example with the Live Server extension.
4. Open the local URL provided by the server in a browser.

An internet connection is required to retrieve data from the Northwind OData
service.

## Live Demo

GitHub Pages link: [Inventory Monitor — Live Demo](https://demtar23.github.io/inventory-monitor/)

## Project Structure

```text
inventory-monitor/
|-- index.html          # Semantic dashboard markup
|-- styles.css          # Layout, component, status, and responsive styles
|-- script.js           # Application initialization, filtering, and sorting
|-- js/
|   |-- api.js          # Paginated Northwind OData requests
|   |-- product.js      # Product model and inventory business rules
|   `-- ui.js           # DOM rendering and UI state updates
|-- sql/
|   `-- queries.sql     # Three inventory queries for the Northwind schema
|-- README.md           # Project documentation
|-- AI_NOTES.md         # AI usage and developer verification notes
`-- .gitignore          # Local and environment-specific exclusions
```

## Known Limitations

All required features have been implemented.

- The dashboard depends on the availability of the public Northwind OData
  service. If the service is unavailable, the application displays its error state and cannot show inventory data.

## Time Spent

Approximately 5.5 hours.
