// mock-db.js
// Simple mock API for product CRUD operations

let products = [
    { id: 101, name: "Laptiop", price: 50000 },
    { id: 102, name: "Mobile", price: 20000 },
    { id: 103, name: "Tablet", price: 30000 },
    { id: 104, name: "Monitor", price: 15000 }
];

// 1. Create a new product
const createProduct = (product) => new Promise((resolve, reject) => {
    // Don't allow duplicate IDs
    if (products.find(p => p.id === product.id)) {
        return reject(new Error("ID already taken"));
    }
    
    // Fill in defaults if stuff is missing
    const name = product.name && product.name.trim() ? product.name.trim() : "Unknown Product";
    const price = typeof product.price === 'number' ? product.price : 0;
    
    const newProd = { id: product.id, name, price };
    products.push(newProd);
    
    resolve({ message: "Created!", product: newProd });
});

// 2. Get all products (with fake network delay)
const getProducts = () => new Promise(resolve => {
    setTimeout(() => {
        resolve([...products]); // return a copy
    }, 2000);
});

// 3. Get one product by ID
const getProductById = (id) => new Promise((resolve, reject) => {
    setTimeout(() => {
        const found = products.find(p => p.id === id);
        found ? resolve({ ...found }) : reject(new Error("Not found"));
    }, 1000);
});

// 4. Search by name (partial match, case insensitive)
const searchProduct = (query) => new Promise(resolve => {
    setTimeout(() => {
        const results = products.filter(p => 
            p.name.toLowerCase().includes(query.toLowerCase())
        );
        resolve(results);
    }, 500);
});

// 5. Update existing product
const updateProduct = (id, updates) => new Promise((resolve, reject) => {
    const idx = products.findIndex(p => p.id === id);
    if (idx === -1) return reject(new Error("Product not found"));
    
    // Only update fields that are provided
    if (updates.name !== undefined) {
        products[idx].name = updates.name.trim() || "Unknown Product";
    }
    if (updates.price !== undefined) {
        products[idx].price = typeof updates.price === 'number' ? updates.price : 0;
    }
    
    resolve({ message: "Updated!", product: { ...products[idx] } });
});

// 6. Delete a product
const deleteProduct = (id) => new Promise((resolve, reject) => {
    const idx = products.findIndex(p => p.id === id);
    if (idx === -1) return reject(new Error("Not found"));
    
    const removed = products.splice(idx, 1)[0];
    resolve({ message: "Deleted!", product: removed });
});

// Export for Node.js usage
if (typeof module !== 'undefined') {
    module.exports = { createProduct, getProducts, getProductById, searchProduct, updateProduct, deleteProduct };
}

// Quick demo if you run this file directly
if (require.main === module) {
    (async () => {
        console.log("=== Mock API Test ===\n");
        
        try {
            // Fetch all
            const list = await getProducts();
            console.log("All products:", list.length);
            
            // Get one
            const mobile = await getProductById(102);
            console.log("Found:", mobile.name);
            
            // Search
            const matches = await searchProduct("tab");
            console.log("Search results:", matches.map(p => p.name));
            
            // Create
            await createProduct({ id: 105, name: "Headphones", price: 3000 });
            console.log("✓ Added new product");
            
            // Update
            await updateProduct(105, { price: 2500 });
            console.log("✓ Updated price");
            
            // Delete
            await deleteProduct(105);
            console.log("✓ Deleted product");
            
            // Try error case
            await getProductById(999);
        } catch (err) {
            console.log("✗ Error:", err.message);
        }
        
        console.log("\n=== Done ===");
    })();
}