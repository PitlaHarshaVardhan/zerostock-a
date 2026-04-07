# Zeerostock - Inventory Search API & UI

Zeerostock allows buyers to search surplus inventory across multiple suppliers. This project contains both the API backend and the React UI for the application.

## 🚀 Setup & Execution

1. **Prerequisites**: Node.js (v18+)

2. **Backend**:
   ```bash
   cd backend
   npm install
   # Start the Express server on port 5000
   node server.js
   ```

3. **Frontend**:
   ```bash
   cd frontend
   npm install
   # Start the React / Vite dev server
   npm run dev
   ```

## 📂 Folder Structure
```text
/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   │   └── inventoryController.js   (Search & Filtering logic)
│   │   ├── data/
│   │   │   └── inventory.json           (Mock static data)
│   │   ├── middleware/
│   │   │   └── errorHandler.js          (Global Error Handler)
│   │   └── routes/
│   │       └── inventoryRoutes.js       (Express Routes)
│   ├── server.js                        (Express server entry)
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── ResultsTable.jsx         (Table handling empty/error/loading/success)
    │   │   └── SearchForm.jsx           (Input and Range filters)
    │   ├── services/
    │   │   └── api.js                   (Axios integration with Backend)
    │   ├── App.jsx                      (Main State Container)
    │   └── index.css                    (Tailwind configurations)
    ├── vite.config.js
    └── package.json
```

## 🔍 Search Logic Explanation
The search API retrieves inventory data dynamically through query parameters on `GET /search`:
- `q` : Performs a partial text match. We sanitize the query by converting it to lowercase and check if either the product `name` or `description` includes that string.
- `category` : Filters based on an exact (but case-insensitive) match of the selected category.
- `minPrice` & `maxPrice` : Numeric filters applying range constraints (`>= minPrice` and `<= maxPrice`).
- **Combining Filters**: Filters are applied cumulatively via a pipeline. Any result that survives all activated filters is returned.
- If no query parameters are sent, the complete dataset is returned effortlessly without any iteration logic.

### API Example
```http
GET http://localhost:5000/search?q=compressor&category=Machinery&maxPrice=5000

# Response
{
  "success": true,
  "count": 1,
  "data": [
    {
      "id": "ITEM-110",
      "name": "Air Compressor 80 Gallon",
      "category": "Machinery",
      ...
    }
  ]
}
```

## ⚡ Performance Optimization for Large Datasets
For scaling the search API past static arrays, a key performance optimization is to use **Database Indexing**. For example, in PostgreSQL or MongoDB, we can create compound indexes on `[category, price]` and enforce Full-Text Search indexing on the `name` and `description` fields. This ensures logarithmic time complexity (`O(log n)`) for queries rather than scanning every document line-by-line (`O(n)`).

## ✨ Advanced Feature Suggestion
**Live Supplier Stock Sync via WebSockets:** Introduce real-time updates for inventory count. If multiple buyers are looking at a surplus machinery item, we can utilize WebSockets (`Socket.io`) or Server-Sent Events to automatically decrease the "Available Quantity" on the frontend grid the moment another buyer checks out, preventing ghost-orders and giving real-time urgency to the surplus platform.

## 📈 Scalability Improvement (For Millions of Records)
**Elasticsearch Integration / Offloading the Search Engine:** With millions of products containing complex text descriptions, a relational database or standard NoSQL query engine will buckle under heavy wild-card `q=` searching. Integrating **Elasticsearch** as the primary read replica for the search API transforms the architecture to easily handle autocomplete, typo-tolerance ("fuzzy matching"), and large-scale filtering without touching the primary transactional database.
