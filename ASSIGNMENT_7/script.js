const products = [
    { id: 1, name: "Phone", price: 15000, desc: "Smartphone" },
    { id: 2, name: "Laptop", price: 50000, desc: "Powerful laptop" },
    { id: 3, name: "Headphones", price: 2000, desc: "Wireless headphones" }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];


function displayProducts() {
    const productDiv = document.getElementById("products");

    products.forEach(p => {
        productDiv.innerHTML += `
            <div class="product">
                <h3>${p.name}</h3>
                <p>${p.desc}</p>
                <p>₹${p.price}</p>
                <button onclick="addToCart(${p.id})">Add to Cart</button>
            </div>
        `;
    });
}


function addToCart(id) {
    const item = cart.find(p => p.id === id);

    if (item) {
        item.qty++;
    } else {
        const product = products.find(p => p.id === id);
        cart.push({ ...product, qty: 1 });
    }

    updateCart();
}


function updateCart() {
    const cartDiv = document.getElementById("cart");
    cartDiv.innerHTML = "";

    let total = 0;

    cart.forEach((item, index) => {
        total += item.price * item.qty;

        cartDiv.innerHTML += `
            <div class="cart-item">
                ${item.name} - ₹${item.price} x ${item.qty}
                <button onclick="changeQty(${index}, 1)">+</button>
                <button onclick="changeQty(${index}, -1)">-</button>
                <button onclick="removeItem(${index})">Remove</button>
            </div>
        `;
    });

    document.getElementById("total").innerText = "Total: ₹" + total;
    localStorage.setItem("cart", JSON.stringify(cart));
}


function changeQty(index, change) {
    cart[index].qty += change;

    if (cart[index].qty <= 0) {
        cart.splice(index, 1);
    }

    updateCart();
}


function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}


function checkout() {
    const name = document.getElementById("customerName").value;
    const address = document.getElementById("address").value;

    if (name === "" || address === "") {
        alert("Please fill all details!");
        return;
    }

    if (cart.length === 0) {
        alert("Cart is empty!");
        return;
    }

    document.getElementById("message").innerText =
        "Order placed successfully! 🎉";

    cart = [];
    updateCart();
}


displayProducts();
updateCart();