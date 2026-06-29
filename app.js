const products = [
  { id: 1, name: "Laptop", price: 50000, img: "assets/laptop.jpeg" },
  { id: 2, name: "Smartphone", price: 20000, img: "assets/mobil.jpeg" },
  { id: 3, name: "Headphones", price: 2000, img: "assets/headphgone.jpeg" }
];



let cart = [];

function displayProducts() {
  const productSection = document.getElementById("products");
  products.forEach(p => {
    const div = document.createElement("div");
    div.className = "product";
    div.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>₹${p.price}</p>
      <button onclick="addToCart(${p.id})">Add to Cart</button>
    `;
    productSection.appendChild(div);
  });
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  cart.push(product);
  document.getElementById("cart-count").innerText = cart.length;
}

function viewCart() {
  const cartSection = document.getElementById("cart");
  const cartItems = document.getElementById("cart-items");
  cartItems.innerHTML = "";
  cart.forEach(item => {
    const li = document.createElement("li");
    li.textContent = `${item.name} - ₹${item.price}`;
    cartItems.appendChild(li);
  });
  cartSection.classList.remove("hidden");
}

function checkout() {
  alert("Checkout successful! Thank you for shopping.");
  cart = [];
  document.getElementById("cart-count").innerText = 0;
  document.getElementById("cart-items").innerHTML = "";
}
displayProducts();
