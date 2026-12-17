-- Query 1:

SELECT ProductName, UnitPrice
FROM Products
WHERE UnitPrice > 20 AND Discontinued = 0
ORDER BY UnitPrice DESC;

-- Query 2:

SELECT ProductName, CategoryName
FROM Products
INNER JOIN Categories
ON Products.CategoryID = Categories.CategoryID
WHERE Categories.CategoryName = 'Seafood';

--Query 3:

SELECT ProductName, CategoryName, CompanyName, Country
FROM Products
INNER JOIN Categories
ON Products.CategoryID = Categories.CategoryID
INNER JOIN Suppliers
ON Products.SupplierID = Suppliers.SupplierID
WHERE Discontinued = 0 AND Products.UnitsInStock <= Products.ReorderLevel;