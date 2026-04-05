/* ============================================
   COMFORTY - script.js
   ============================================ */

/* ===== MAHSULOTLAR MA'LUMOTLARI ===== */
const products = [
  { id: 0, name: 'Library Stool Chair', price: 20,             img: './Image (20).png' },
  { id: 1, name: 'Library Stool Chair', price: 20, oldPrice: 30, img: './Image (21).png' },
  { id: 2, name: 'Library Stool Chair', price: 20,             img: './Image (22).png' },
  { id: 3, name: 'Library Stool Chair', price: 20,             img: './Image (23).png' },
  { id: 4, name: 'Library Stool Chair', price: 20,             img: './Image (29).png' },
  { id: 5, name: 'Library Stool Chair', price: 20, oldPrice: 40, img: './Image (30).png' },
  { id: 6, name: 'Library Stool Chair', price: 20,             img: './Image (31).png' },
];

/* ===== HOLAT (STATE) ===== */
let cart      = [];   // savat massivi: [{id, name, price, img, qty}]
let likeCount = 0;    // like hisoblagich

/* ============================================
   PAGE NAVIGATSIYA
   ============================================ */
function showPage(pageName) {
  // Barcha sahifalarni yashir
  document.querySelectorAll('.page').forEach(function(p) {
    p.classList.remove('active');
  });

  // Kerakli sahifani ko'rsat
  var pageMap = {
    home:    'homePage',
    shop:    'shopPage',
    cart:    'cartPage',
    product: 'productPage'
  };
  var el = document.getElementById(pageMap[pageName]);
  if (el) el.classList.add('active');

  // Tepaga qayt
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Sahifaga qarab maxsus amallar
  if (pageName === 'shop') renderShopPage();
  if (pageName === 'cart') renderCartPage();
}

function navClick(linkEl, pageName) {
  // Aktiv navni yangilash
  document.querySelectorAll('.nav-bar nav a').forEach(function(a) {
    a.classList.remove('active');
  });
  linkEl.classList.add('active');
  showPage(pageName);
  return false; // href ishlamasin
}

/* ============================================
   LIKE (YOQTIRISH) TUGMASI
   ============================================ */
document.addEventListener('DOMContentLoaded', function() {

  // Header like ikona bosganda hisoblagich oshadi
  var likeIcon = document.getElementById('likeIcon');
  if (likeIcon) {
    likeIcon.parentElement.addEventListener('click', function() {
      likeCount++;
      document.getElementById('likeCount').textContent = likeCount;

      // Animatsiya
      likeIcon.classList.add('liked');
      likeIcon.style.transform = 'scale(1.35)';
      setTimeout(function() {
        likeIcon.style.transform = 'scale(1)';
      }, 200);
    });
  }

});

/* Mahsulot kartasidagi yurak tugma (wishlist) */
function toggleWishlist(btn) {
  var isActive = btn.classList.toggle('active');

  if (isActive) {
    // Yoqtirildi — like countni oshir
    likeCount++;
    btn.querySelector('i').style.color = '#ef4444';
  } else {
    // Yoqtirish bekor qilindi — like countni kamaytir
    likeCount = Math.max(0, likeCount - 1);
    btn.querySelector('i').style.color = '';
  }

  // Header like sonini yangilash
  document.getElementById('likeCount').textContent = likeCount;

  // Header like ikonasini animatsiya qilish
  var likeIcon = document.getElementById('likeIcon');
  likeIcon.style.transform = 'scale(1.4)';
  setTimeout(function() { likeIcon.style.transform = 'scale(1)'; }, 200);
}

/* ============================================
   SAVAT (CART)
   ============================================ */

/* Mahsulotni savatga qo'shish — product id orqali */
function addToCart(productId) {
  var product = products.find(function(p) { return p.id === productId; });
  if (!product) return;

  // Savatda bormi tekshir
  var existing = cart.find(function(item) { return item.id === productId; });
  if (existing) {
    existing.qty++;
  } else {
    cart.push({
      id:    product.id,
      name:  product.name,
      price: product.price,
      img:   product.img,
      qty:   1
    });
  }

  // Badge yangilash va animatsiya
  updateCartBadge();
  cartBounce();
}

/* Savat badge raqamini yangilash */
function updateCartBadge() {
  var total = cart.reduce(function(sum, item) { return sum + item.qty; }, 0);
  document.getElementById('cartBadge').textContent = total;
}

/* Badge sakrash animatsiyasi */
function cartBounce() {
  var badge = document.getElementById('cartBadge');
  badge.style.transform = 'scale(1.5)';
  setTimeout(function() { badge.style.transform = 'scale(1)'; }, 220);
}

/* Savatdan mahsulot o'chirish */
function removeFromCart(index) {
  cart.splice(index, 1);
  updateCartBadge();
  renderCartPage(); // sahifani qayta chizish
}

/* Savat sahifasini chizish */
function renderCartPage() {
  var el = document.getElementById('cartContent');
  if (!el) return;

  if (cart.length === 0) {
    el.innerHTML = '<div class="cart-empty">🛒 Savat bo\'sh. Xarid qiling!</div>';
    return;
  }

  var total = cart.reduce(function(sum, item) { return sum + item.price * item.qty; }, 0);

  var html = cart.map(function(item, idx) {
    return '<div class="cart-item">' +
      '<div class="cart-item-img"><img src="' + item.img + '" alt="' + item.name + '"></div>' +
      '<div class="cart-item-info">' +
        '<div class="cart-item-name">' + item.name + '</div>' +
        '<div class="cart-item-price">$' + item.price + ' &times; ' + item.qty + ' = $' + (item.price * item.qty) + '</div>' +
      '</div>' +
      '<button class="cart-item-remove" onclick="removeFromCart(' + idx + ')">' +
        '<i class="fas fa-trash"></i>' +
      '</button>' +
    '</div>';
  }).join('');

  html += '<div class="cart-total">' +
    '<h3>Order Summary</h3>' +
    '<div class="total-row"><span>Jami</span><span>$' + total + '</span></div>' +
    '<button class="btn-primary checkout-btn">' +
      '<i class="fas fa-credit-card"></i> Checkout' +
    '</button>' +
  '</div>';

  el.innerHTML = html;
}

/* ============================================
   SHOP SAHIFASI
   ============================================ */
function renderShopPage() {
  var grid = document.getElementById('shopProducts');
  if (!grid) return;

  grid.innerHTML = products.map(function(p) {
    var badge = p.oldPrice
      ? '<div class="product-badge sale">Sales</div>'
      : '<div class="product-badge new">New</div>';

    var priceHtml = p.oldPrice
      ? '<span class="product-price">$' + p.price + '</span><span class="product-price-old">$' + p.oldPrice + '</span>'
      : '<span class="product-price">$' + p.price + '</span>';

    return '<div class="product-card" onclick="openProduct(' + p.id + ')">' +
      badge +
      '<button class="wishlist-btn" onclick="event.stopPropagation(); toggleWishlist(this)">' +
        '<i class="far fa-heart"></i>' +
      '</button>' +
      '<div class="product-image">' +
        '<img src="' + p.img + '" alt="' + p.name + '">' +
      '</div>' +
      '<div class="product-info">' +
        '<div class="info-left">' +
          '<div class="product-title">' + p.name + '</div>' +
          '<div>' + priceHtml + '</div>' +
        '</div>' +
        '<button class="add-to-cart" onclick="event.stopPropagation(); addToCart(' + p.id + ')">' +
          '<i class="fas fa-shopping-cart"></i>' +
        '</button>' +
      '</div>' +
    '</div>';
  }).join('');
}

/* ============================================
   MAHSULOT DETAIL SAHIFASI
   ============================================ */
function openProduct(productId) {
  var p = products.find(function(pr) { return pr.id === productId; });
  if (!p) return;

  var oldPriceHtml = p.oldPrice
    ? '<span class="detail-price-old">$' + p.oldPrice + '</span>'
    : '';

  document.getElementById('productDetailContent').innerHTML =
    '<button class="back-btn" onclick="showPage(\'home\')">&larr; Orqaga</button>' +
    '<div class="product-detail">' +
      '<div class="detail-image">' +
        '<img src="' + p.img + '" alt="' + p.name + '">' +
      '</div>' +
      '<div class="detail-info">' +
        '<h1>' + p.name + '</h1>' +
        '<div class="detail-price">$' + p.price + ' ' + oldPriceHtml + '</div>' +
        '<p class="detail-desc">Yuqori sifatli mebel, zamonaviy dizayn. Har qanday xona uchun mos, qulay va chiroyli.</p>' +
        '<button class="detail-btn" onclick="addToCart(' + p.id + '); showPage(\'cart\')">' +
          '<i class="fas fa-shopping-cart"></i> Savatga qo\'shish' +
        '</button>' +
      '</div>' +
    '</div>';

  showPage('product');
}

/* ============================================
   TABS (OUR PRODUCTS)
   ============================================ */
function setTab(btn) {
  document.querySelectorAll('.tab-btn').forEach(function(b) {
    b.classList.remove('active');
  });
  btn.classList.add('active');
}