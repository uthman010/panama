import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";
import { collection, getDocs } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";
import { app, db } from "./firebase.js";

const auth = getAuth(app);
const emailEl = document.getElementById("email");
const logoutBtn = document.getElementById("logout-btn");
const productListEl = document.getElementById("product-list");
const selectedListEl = document.getElementById("selected-list");
const productDetailEl = document.getElementById("product-detail");
const detailNameEl = document.getElementById("detail-name");
const detailImageEl = document.getElementById("detail-image");
const detailCategoryEl = document.getElementById("detail-category");
const detailNegotiableEl = document.getElementById("detail-negotiable");
const buyButtonEl = document.getElementById("buy-button");
const searchInput = document.getElementById("search-input");

let allProducts = [];
let selectedProducts = [];
let currentSelectedProduct = null;

// Auth check
onAuthStateChanged(auth, (user) => {
  if (user && user.emailVerified) {
    emailEl.textContent = user.displayName || user.email;
  } else {
    window.location.href = "./assignment.html";
  }
});

logoutBtn.addEventListener("click", () => {
  signOut(auth).then(() => window.location.href = "./assignment.html");
});

// Fetch products from Firestore
async function fetchProducts() {
  const querySnapshot = await getDocs(collection(db, "products"));
  allProducts = querySnapshot.docs.map(doc => doc.data());
  renderProducts(allProducts);
}

// Render products
function renderProducts(productArray) {
  productListEl.innerHTML = "";
  productArray.forEach((product, index) => {
    const productHTML = `
      <div class="product">
        <img src="${product.image}" alt="${product.name}" />
        <h4>${product.name}</h4>
        <p>Category: ${product.category}</p>
        <p>Negotiable: ${product.negotiable ? "Yes" : "No"}</p>
        <button onclick="selectProduct(${index})">Select</button>
      </div>
    `;
    productListEl.innerHTML += productHTML;
  });
}

// Search filtering
searchInput.addEventListener("input", () => {
  const query = searchInput.value.toLowerCase();
  const filtered = allProducts.filter(product =>
    product.name.toLowerCase().includes(query) ||
    product.category.toLowerCase().includes(query)
  );
  renderProducts(filtered);
});

// Select product
window.selectProduct = function(index) {
  const product = allProducts[index];
  if (!selectedProducts.includes(product)) {
    selectedProducts.push(product);
    updateSelectedList();
  }
  showProductDetail(product);
};

function updateSelectedList() {
  selectedListEl.innerHTML = "";
  selectedProducts.forEach(prod => {
    const li = document.createElement("li");
    li.textContent = `${prod.name} (${prod.category}) - Negotiable: ${prod.negotiable ? "Yes" : "No"}`;
    selectedListEl.appendChild(li);
  });
}

function showProductDetail(product) {
  currentSelectedProduct = product;
  productDetailEl.style.display = "block";
  detailNameEl.textContent = product.name;
  detailImageEl.src = product.image;
  detailImageEl.alt = product.name;
  detailCategoryEl.textContent = product.category;
  detailNegotiableEl.textContent = product.negotiable ? "Yes" : "No";
}

buyButtonEl.addEventListener("click", () => {
  if (currentSelectedProduct) {
    alert(`You bought ${currentSelectedProduct.name}!`);
  }
});

// Initial load
fetchProducts();
