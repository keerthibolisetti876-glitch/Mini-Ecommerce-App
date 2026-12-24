
// Product data
const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        category: "Electronics",
        price: 1499,
        description: "Enjoy clear sound and comfortable listening.",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },
    {
        id: 2,
        name: "Smart Watch",
        category: "Accessories",
        price: 2199,
        description: "Track your daily activity in style.",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    },
    {
        id: 3,
        name: "Classic Sneakers",
        category: "Fashion",
        price: 1799,
        description: "Comfortable sneakers for everyday wear.",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    },
    {
        id: 4,
        name: "Travel Backpack",
        category: "Lifestyle",
        price: 999,
        description: "A spacious backpack for daily adventures.",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500"
    },
    {
        id: 5,
        name: "Sunglasses",
        category: "Fashion",
        price: 799,
        description: "A stylish addition to your outfit.",
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500"
    },
    {
        id: 6,
        name: "Digital Camera",
        category: "Electronics",
        price: 3499,
        description: "Capture your favourite moments.",
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500"
    },
    {
        id: 7,
        name: "Desk Lamp",
        category: "Home",
        price: 649,
        description: "Brighten your workspace beautifully.",
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500"
    },
    {
        id: 8,
        name: "Water Bottle",
        category: "Lifestyle",
        price: 399,
        description: "Stay hydrated throughout your day.",
        image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500"
    }
];

const productGrid = document.getElementById("productGrid");
const cartItems = document.getElementById("cartItems");
const cartSection = document.getElementById("cartSection");

const money = amount =>
    "₹" + amount.toLocaleString("en-IN");

// Load saved cart safely
function loadCart() {
    try {
        const saved = localStorage.getItem("shopEaseCart");

        if (!saved) return [];

        const parsed = JSON.parse(saved);

        if (!Array.isArray(parsed)) return [];

        return parsed.filter(item =>
            item &&
            products.some(product => product.id === item.id) &&
            Number.isInteger(item.quantity) &&
            item.quantity > 0 &&
            item.quantity <= 99
        ).map(item => ({
            id: item.id,
            quantity: item.quantity
        }));

    } catch (error) {
        console.warn("Saved cart could not be loaded.");
        return [];
    }
}

let cart = loadCart();

// Save cart
function saveCart() {
    try {
        localStorage.setItem("shopEaseCart", JSON.stringify(cart));
    } catch (error) {
        console.warn("Cart could not be saved.");
    }
}

// Display products from the data array
function displayProducts() {
    productGrid.replaceChildren();

    products.forEach(product => {
        const card = document.createElement("article");
        card.className = "product-card";

        const img = document.createElement("img");
        img.src = product.image;
        img.alt = product.name;
        img.loading = "lazy";

        const info = document.createElement("div");
        info.className = "product-info";

        const category = document.createElement("span");
        category.className = "product-category";
        category.textContent = product.category;

        const title = document.createElement("h3");
        title.textContent = product.name;

        const description = document.createElement("p");
        description.textContent = product.description;

        const price = document.createElement("div");
        price.className = "price";
        price.textContent = money(product.price);

        const button = document.createElement("button");
        button.className = "add-btn";
        button.textContent = "Add to Cart";

        button.addEventListener("click", () => {
            addToCart(product.id);
        });

        info.append(category, title, description, price, button);
        card.append(img, info);
        productGrid.appendChild(card);
    });
}

// Add product to cart
function addToCart(id) {
    const existing = cart.find(item => item.id === id);

    if (existing) {
        if (existing.quantity >= 99) {
            alert("Maximum quantity reached.");
            return;
        }

        existing.quantity++;
    } else {
        cart.push({ id, quantity: 1 });
    }

    saveCart();
    updateCart();
}

// Change product quantity
function changeQuantity(id, amount) {
    const item = cart.find(item => item.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        removeItem(id);
        return;
    }

    if (item.quantity > 99) {
        item.quantity = 99;
    }

    saveCart();
    updateCart();
}

// Remove product
function removeItem(id) {
    cart = cart.filter(item => item.id !== id);

    saveCart();
    updateCart();
}

// Calculate cart information
function calculateCart() {
    const count = cart.reduce(
        (sum, item) => sum + item.quantity, 0
    );

    const subtotal = cart.reduce((sum, item) => {
        const product = products.find(p => p.id === item.id);
        return sum + product.price * item.quantity;
    }, 0);

    const delivery = count === 0 ? 0 : subtotal >= 499 ? 0 : 49;

    return {
        count,
        subtotal,
        delivery,
        total: subtotal + delivery
    };
}

// Display cart
function updateCart() {
    cartItems.replaceChildren();

    if (cart.length === 0) {
        const empty = document.createElement("div");
        empty.className = "empty-cart";
        empty.textContent = "Your cart is empty. Start shopping!";
        cartItems.appendChild(empty);
    }

    cart.forEach(item => {
        const product = products.find(p => p.id === item.id);

        if (!product) return;

        const row = document.createElement("div");
        row.className = "cart-item";

        const details = document.createElement("div");

        const name = document.createElement("h4");
        name.textContent = product.name;

        const price = document.createElement("p");
        price.textContent = money(product.price * item.quantity);

        details.append(name, price);

        const controls = document.createElement("div");
        controls.className = "quantity-controls";

        const minus = document.createElement("button");
        minus.textContent = "−";
        minus.setAttribute("aria-label", "Decrease quantity");
        minus.addEventListener("click", () => {
            changeQuantity(product.id, -1);
        });

        const quantity = document.createElement("span");
        quantity.textContent = item.quantity;

        const plus = document.createElement("button");
        plus.textContent = "+";
        plus.setAttribute("aria-label", "Increase quantity");
        plus.addEventListener("click", () => {
            changeQuantity(product.id, 1);
        });

        const remove = document.createElement("button");
        remove.className = "remove-btn";
        remove.textContent = "Remove";
        remove.addEventListener("click", () => {
            removeItem(product.id);
        });

        controls.append(minus, quantity, plus, remove);
        row.append(details, controls);
        cartItems.appendChild(row);
    });

    const totals = calculateCart();

    document.getElementById("cartCount").textContent = totals.count;
    document.getElementById("itemCount").textContent = totals.count;
    document.getElementById("subtotal").textContent = money(totals.subtotal);

    document.getElementById("delivery").textContent =
        totals.delivery === 0 && totals.count > 0
            ? "FREE"
            : money(totals.delivery);

    document.getElementById("total").textContent = money(totals.total);

    document.getElementById("checkoutBtn").disabled =
        totals.count === 0;
}

// Open and close cart
function toggleCart() {
    cartSection.classList.toggle("active");

    if (cartSection.classList.contains("active")) {
        cartSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }
}

// Checkout preview
function checkout() {
    if (cart.length === 0) return;

    const summary = document.getElementById("orderSummary");
    summary.replaceChildren();

    cart.forEach(item => {
        const product = products.find(p => p.id === item.id);

        const line = document.createElement("p");
        line.textContent =
            `${product.name} × ${item.quantity}: ` +
            money(product.price * item.quantity);

        summary.appendChild(line);
    });

    const totals = calculateCart();

    const totalLine = document.createElement("h3");
    totalLine.textContent = "Total: " + money(totals.total);

    summary.appendChild(totalLine);

    document.getElementById("checkoutModal").classList.add("show");
}

// Close checkout modal
function closeModal() {
    document.getElementById("checkoutModal").classList.remove("show");
}

// Finish demo order
function finishOrder() {
    cart = [];

    saveCart();
    updateCart();
    closeModal();

    cartSection.classList.remove("active");

    document.getElementById("products").scrollIntoView({
        behavior: "smooth"
    });
}

// Close modal by clicking outside
document.getElementById("checkoutModal").addEventListener(
    "click",
    function(event) {
        if (event.target === this) {
            closeModal();
        }
    }
);

// Initial display
displayProducts();
updateCart();
