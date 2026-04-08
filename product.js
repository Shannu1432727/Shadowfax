// ===== PRODUCT PAGE LOGIC =====
let pdQtyVal = 1;

function changePdQty(delta) {
  pdQtyVal = Math.max(1, pdQtyVal + delta);
  document.getElementById('pdQty').textContent = pdQtyVal;
}

function switchPdImg(thumb, src) {
  document.getElementById('pdMainImg').src = src;
  document.querySelectorAll('.pd-thumb').forEach(t => t.classList.remove('active'));
  thumb.classList.add('active');
}

function loadProductPage() {
  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get('id'));
  const p = products.find(x => x.id === id);
  if (!p) { window.location = 'index.html'; return; }

  // Page title
  document.title = p.name + ' - ShopZone';

  // Breadcrumb
  document.getElementById('breadCat').textContent = p.category.charAt(0).toUpperCase() + p.category.slice(1);
  document.getElementById('breadCat').href = 'index.html';
  document.getElementById('breadName').textContent = p.name;

  const discounted = Math.round(p.price * 0.5);

  // Main image
  document.getElementById('pdMainImg').src = p.image;
  document.getElementById('pdMainImg').alt = p.name;

  // Thumbnails
  const galleryImgs = p.gallery || [p.image, p.image, p.image, p.image];
  document.getElementById('pdThumbs').innerHTML = galleryImgs.map((img, i) =>
    `<img src="${img}" class="pd-thumb${i === 0 ? ' active' : ''}" onclick="switchPdImg(this,'${img}')"
      onerror="this.src='https://via.placeholder.com/100?text=img'" alt="view ${i+1}">`
  ).join('');

  // Info
  document.getElementById('pdCategory').textContent = '🏷️ ' + p.category;
  document.getElementById('pdName').textContent = p.name;
  document.getElementById('pdStars').textContent = '★'.repeat(p.rating) + '☆'.repeat(5 - p.rating);
  document.getElementById('pdPriceNow').textContent = '₹' + discounted.toLocaleString('en-IN');
  document.getElementById('pdPriceMrp').textContent = '₹' + p.price.toLocaleString('en-IN');
  document.getElementById('pdDesc').textContent = p.description;

  // Features
  const featureMap = {
    clothing:       ['🧵 Premium Fabric','🎨 Multiple Colors','🔄 Easy Returns','📦 Free Delivery'],
    electronics:    ['⚡ Fast Performance','🔋 Long Battery','📦 1 Year Warranty','🔧 Free Service'],
    footwear:       ['👟 Comfortable Fit','💧 Water Resistant','🔄 Easy Returns','📦 Free Delivery'],
    accessories:    ['✨ Premium Quality','🎁 Gift Wrapping','🔄 Easy Returns','📦 Free Delivery'],
    appliances:     ['⚡ Energy Efficient','🔧 Installation Free','📦 1 Year Warranty','🛠️ Free Service'],
    laptops:        ['💻 High Performance','🔋 Long Battery Life','📦 1 Year Warranty','🚀 Free Setup'],
    airconditioners:['❄️ Fast Cooling','⚡ Energy Saving','🔧 Free Installation','📦 1 Year Warranty'],
  };
  const features = featureMap[p.category] || [];
  document.getElementById('pdFeatures').innerHTML = features.map(f => `<span>${f}</span>`).join('');

  // Add to cart button
  document.getElementById('pdCartBtn').onclick = () => {
    addToCartQty(p.id, pdQtyVal);
  };

  // Specs
  if (p.specs) {
    document.getElementById('pdSpecsSection').style.display = 'block';
    document.getElementById('pdSpecsTable').innerHTML = Object.entries(p.specs).map(([k, v]) =>
      `<tr><td class="spec-key">${k}</td><td class="spec-val">${v}</td></tr>`
    ).join('');
  }

  // EMI
  const emiEl = document.getElementById('pdEmi');
  if (discounted >= 5000) {
    const emi3 = Math.round(discounted / 3);
    const emi6 = Math.round(discounted / 6);
    const emi12 = Math.round(discounted / 12);
    emiEl.innerHTML = `
      <div class="emi-title">💳 EMI Options Available</div>
      <div class="emi-cards">
        <div class="emi-card bajaj">
          <div class="emi-bank-name">Bajaj Finserv</div>
          <div class="emi-plans">
            <span>3M — ₹${emi3.toLocaleString('en-IN')}/mo</span>
            <span>6M — ₹${emi6.toLocaleString('en-IN')}/mo</span>
            <span>12M — ₹${emi12.toLocaleString('en-IN')}/mo</span>
          </div>
        </div>
        <div class="emi-card icici">
          <div class="emi-bank-name">ICICI Bank</div>
          <div class="emi-plans">
            <span>3M — ₹${Math.round(emi3*1.01).toLocaleString('en-IN')}/mo</span>
            <span>6M — ₹${Math.round(emi6*1.01).toLocaleString('en-IN')}/mo</span>
            <span>12M — ₹${Math.round(emi12*1.015).toLocaleString('en-IN')}/mo</span>
          </div>
        </div>
        <div class="emi-card hdfc">
          <div class="emi-bank-name">HDFC Bank</div>
          <div class="emi-plans">
            <span>3M — ₹${Math.round(emi3*1.01).toLocaleString('en-IN')}/mo</span>
            <span>6M — ₹${Math.round(emi6*1.012).toLocaleString('en-IN')}/mo</span>
            <span>12M — ₹${Math.round(emi12*1.014).toLocaleString('en-IN')}/mo</span>
          </div>
        </div>
      </div>`;
  }

  // Related products (same category, exclude current)
  const related = products.filter(x => x.category === p.category && x.id !== p.id).slice(0, 6);
  document.getElementById('pdRelated').innerHTML = related.map(r => {
    const rDisc = Math.round(r.price * 0.5);
    const rStars = '★'.repeat(r.rating) + '☆'.repeat(5 - r.rating);
    return `
      <div class="pd-rel-card" onclick="window.location='product.html?id=${r.id}'">
        <div class="pd-rel-img-wrap">
          <img src="${r.image}" alt="${r.name}" onerror="this.src='https://via.placeholder.com/200?text=${r.name}'">
          <span class="discount-badge">50% OFF</span>
        </div>
        <div class="pd-rel-body">
          <h4>${r.name}</h4>
          <div class="pd-rel-stars">${rStars}</div>
          <div class="pd-rel-price">
            <span class="price-now">₹${rDisc.toLocaleString('en-IN')}</span>
            <span class="price-mrp">₹${r.price.toLocaleString('en-IN')}</span>
          </div>
          <button class="add-btn" onclick="event.stopPropagation(); addToCart(${r.id})">🛒 Add to Cart</button>
        </div>
      </div>`;
  }).join('') || '<p style="color:#aaa">No related products found.</p>';
}

function toggleProfile() {
  document.getElementById('profileDropdown').classList.toggle('open');
}

document.addEventListener('click', (e) => {
  const wrapper = document.querySelector('.profile-wrapper');
  if (wrapper && !wrapper.contains(e.target)) {
    document.getElementById('profileDropdown').classList.remove('open');
  }
});

// Load cart from sessionStorage so cart persists across pages
(function loadCart() {
  const saved = sessionStorage.getItem('shopzone_cart');
  if (saved) {
    cart = JSON.parse(saved);
    updateCart();
  }
})();

// Override updateCart to also save to sessionStorage
const _origUpdateCart = updateCart;
updateCart = function() {
  _origUpdateCart();
  sessionStorage.setItem('shopzone_cart', JSON.stringify(cart));
};

loadProductPage();
