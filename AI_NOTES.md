# AI Usage Notes

## AI Assistants Used

- ChatGPT — requirements analysis, project planning,
  JavaScript explanations, OData API integration guidance,
  and code review.

## Key Prompts

## AI Mistakes and Corrections

ChatGPT suggested using nested `$select` inside `$expand`
to reduce the amount of data transferred from the API.

After checking the actual API response in the browser
console, I noticed that the service still returned
all properties of Category and Supplier.

I reverted to the working `$expand=Category,Supplier`
query and preserved the existing pagination logic.

## Independent Work and Verification

- Created and configured the GitHub repository
  and local development environment.
- Explored the OData API responses in the browser.
- Verified that all 77 products were loaded.
- Inspected category and supplier data.
- Executed manual checks of the Product class,
  including reorder status and stock value calculations.
