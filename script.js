// Data Produk (Silakan ubah sesuai kebutuhan)
const products = [
  { id: 1, name: "Kemeja Flanel Kasual", price: 150000, image: "https://placeholder.com" },
  { id: 2, name: "Sepatu Sneakers Putih", price: 320000, image: "https://placeholder.com" },
  { id: 3, name: "Tas Ransel Harian", price: 210000, image: "https://placeholder.com" },
  { id: 4, name: "Jam Tangan Minimalis", price: 185000, image: "https://placeholder.com" }
];

let cart = [];

// Render Produk saat halaman dimuat
const productList = document.getElementById('product-list');

function renderProducts() {
  productList.innerHTML = '';
  products.forEach(p => {
    productList.innerHTML += `
      <div class="card">
        <img src="${p.image}" alt="${p.name}">
        <div class="card-body">
          <h3 class="card-title">${p.name}</h3>
          <p class="card-price">Rp ${p.price.toLocaleString('id-ID')}</p>
          <button class="add-btn" onclick="addToCart(${p.id})">+ Tambah ke Keranjang</button>
        </div>
      </div>
    `;
  });
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  updateCartUI();
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  updateCartUI();
}

function updateCartUI() {
  const cartCount = document.getElementById('cart-count');
  const cartItems = document.getElementById('cart-items');
  const cartTotal = document.getElementById('cart-total');

  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  cartCount.innerText = totalQty;

  cartItems.innerHTML = '';
  let totalPrice = 0;

  if (cart.length === 0) {
    cartItems.innerHTML = '<p class="empty-cart-msg">Keranjang masih kosong.</p>';
  } else {
    cart.forEach(item => {
      const subtotal = item.price * item.qty;
      totalPrice += subtotal;
      cartItems.innerHTML += `
        <div class="cart-item">
          <div>
            <strong>${item.name}</strong><br>
            <small>${item.qty} x Rp ${item.price.toLocaleString('id-ID')}</small>
          </div>
          <button class="remove-btn" onclick="removeFromCart(${item.id})">Hapus</button>
        </div>
      `;
    });
  }
  cartTotal.innerText = totalPrice.toLocaleString('id-ID');
}

function toggleCart() {
  const modal = document.getElementById('cart-modal');
  modal.style.display = modal.style.display === 'flex' ? 'none' : 'flex';
}

function checkoutWA() {
  if (cart.length === 0) return alert("Keranjang belanja Anda masih kosong!");

  // Ganti nomor WA di bawah ini (gunakan format 62)
  const phoneNumber = "6281234567890";
  let message = "Halo, saya ingin memesan produk berikut:\n\n";
  let total = 0;

  cart.forEach((item, index) => {
    const subtotal = item.price * item.qty;
    total += subtotal;
    message += `${index + 1}. ${item.name} (${item.qty}x) - Rp ${subtotal.toLocaleString('id-ID')}\n`;
  });

  message += `\n*Total Pembayaran: Rp ${total.toLocaleString('id-ID')}*`;
  const waUrl = `https://wa.me{phoneNumber}?text=${encodeURIComponent(message)}`;
  window.open(waUrl, '_blank');
}

// Jalankan render awal
renderProducts();
updateCartUI();
