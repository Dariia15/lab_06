const products = [
  {
    id: 1,
    name: "Жіноче чорне плаття",
    category: "women",
    categoryName: "Жіночий одяг",
    price: 890,
    image: "images/women-dress.jpeg"
  },
  {
    id: 2,
    name: "Жіноче бежеве худі",
    category: "women",
    categoryName: "Жіночий одяг",
    price: 1290,
    image: "images/women-hoodie.jpeg"
  },
  {
    id: 3,
    name: "Жіноче пальто з поясом",
    category: "women",
    categoryName: "Жіночий одяг",
    price: 2590,
    image: "images/women-coat.jpeg"
  },
  {
    id: 4,
    name: "Чоловічий комплект з шортами",
    category: "men",
    categoryName: "Чоловічий одяг",
    price: 1490,
    image: "images/men-black-set.jpeg"
  },
  {
    id: 5,
    name: "Універсальний світшот",
    category: "men",
    categoryName: "Чоловічий одяг",
    price: 990,
    image: "images/unisex-sweatshirt.jpeg"
  },
  {
    id: 6,
    name: "Дитячий комплект Dino",
    category: "kids",
    categoryName: "Дитячий одяг",
    price: 1190,
    image: "images/kids-dino-set.jpeg"
  },
  {
    id: 7,
    name: "Дитяче худі на блискавці",
    category: "kids",
    categoryName: "Дитячий одяг",
    price: 980,
    image: "images/kids-hoodie.jpeg"
  }
];

let cart = [];
let currentCategory = "all";

const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const totalPrice = document.getElementById("totalPrice");

function renderProducts() {
  const searchText = searchInput.value.toLowerCase().trim();

  const filteredProducts = products.filter(product => {
    const matchesCategory = currentCategory === "all" || product.category === currentCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchText) ||
      product.categoryName.toLowerCase().includes(searchText);

    return matchesCategory && matchesSearch;
  });

  productGrid.innerHTML = "";

  if (filteredProducts.length === 0) {
    productGrid.innerHTML = "<p>Товарів не знайдено</p>";
    return;
  }

  filteredProducts.forEach(product => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}">
      <span class="tag">${product.categoryName}</span>
      <h4>${product.name}</h4>
      <p class="price">${product.price} грн</p>
      <button class="btn" onclick="addToCart(${product.id})">Додати в кошик</button>
    `;
    productGrid.appendChild(card);
  });
}

function addToCart(id) {
  const product = products.find(item => item.id === id);
  cart.push(product);
  updateCart();
  alert(`Товар "${product.name}" додано в кошик`);
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCart();
}

function updateCart() {
  cartCount.textContent = cart.length;

  if (cart.length === 0) {
    cartItems.textContent = "Кошик порожній";
    totalPrice.textContent = "0";
    return;
  }

  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;
    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML = `
      <span>${item.name}</span>
      <strong>${item.price} грн</strong>
      <button onclick="removeFromCart(${index})">Видалити</button>
    `;
    cartItems.appendChild(row);
  });

  totalPrice.textContent = total;
}

document.querySelectorAll(".category").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".category").forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");
    currentCategory = button.dataset.category;
    renderProducts();
  });
});

document.getElementById("searchBtn").addEventListener("click", renderProducts);
searchInput.addEventListener("input", renderProducts);

document.getElementById("clearCart").addEventListener("click", () => {
  cart = [];
  updateCart();
});

document.getElementById("orderBtn").addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Кошик порожній");
  } else {
    alert("Замовлення оформлено. Дякуємо за покупку!");
    cart = [];
    updateCart();
  }
});

document.getElementById("loginForm").addEventListener("submit", event => {
  event.preventDefault();
  const login = document.getElementById("login").value.trim();
  document.getElementById("loginMessage").textContent = `Вітаємо, ${login}! Ви увійшли в особистий кабінет.`;
});

document.getElementById("registerBtn").addEventListener("click", () => {
  document.getElementById("loginMessage").textContent = "Реєстрація успішна!";
});

renderProducts();
updateCart();
