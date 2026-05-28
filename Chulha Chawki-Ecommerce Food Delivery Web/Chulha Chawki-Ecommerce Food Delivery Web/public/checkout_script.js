const CART_STORAGE_KEY = 'cart';
const upiId = 'luvsingh1907-1@oksbi';
const upiQrImagePath = 'luvqr.jpeg';

function getCartItemsFromStorage() {
  try {
    const carts = JSON.parse(sessionStorage.getItem(CART_STORAGE_KEY));
    return Array.isArray(carts) ? carts : [];
  } catch (error) {
    return [];
  }
}

function formatCurrency(amount) {
  const value = Number(amount) || 0;
  return `₹${Number.isInteger(value) ? value : value.toFixed(2)}`;
}

function normalizeCartItems() {
  return getCartItemsFromStorage().map((item, index) => {
    const quantity = Math.max(1, Number(item.quantity) || 1);
    const price = Number(item.price) || 0;

    return {
      ...item,
      index: index + 1,
      quantity,
      price,
      lineTotal: price * quantity
    };
  });
}

function getCartSummary() {
  return normalizeCartItems().reduce((summary, item) => {
    summary.itemCount += item.quantity;
    summary.subtotal += item.lineTotal;
    return summary;
  }, { itemCount: 0, subtotal: 0 });
}

function updatePaymentQr(amount) {
  const qrImage = document.getElementById('upi-qr');
  const upiIdElement = document.getElementById('upi-id');
  const upiAmount = document.getElementById('upi-amount');

  if (!qrImage || !upiAmount || !upiIdElement) {
    return;
  }

  qrImage.src = upiQrImagePath;
  qrImage.alt = `UPI QR code for ${upiId}`;
  upiIdElement.textContent = upiId;
  upiAmount.textContent = formatCurrency(amount);
}

function renderCartSection() {
  const checkoutCartItems = document.getElementById('checkout-cart-items');
  const checkoutCartTotal = document.getElementById('checkout-cart-total');
  const checkoutSubtotal = document.getElementById('checkout-subtotal');
  const checkoutGrandTotal = document.getElementById('checkout-grand-total');
  const checkoutGrandBill = document.getElementById('checkout-grand-bill');
  const checkoutItemCount = document.getElementById('checkout-item-count');
  const checkoutCountPill = document.getElementById('checkout-count-pill');
  const result = document.getElementById('result');

  if (!checkoutCartItems || !checkoutCartTotal || !checkoutSubtotal || !checkoutGrandTotal || !checkoutGrandBill || !checkoutItemCount || !checkoutCountPill || !result) {
    return;
  }

  const orderedItems = normalizeCartItems();
  const { itemCount, subtotal } = getCartSummary();

  if (orderedItems.length === 0) {
    checkoutCartItems.innerHTML = '<div class="empty-state">Your cart is empty. Add food from the menu to see it here.</div>';
  } else {
    checkoutCartItems.innerHTML = orderedItems.map(item => `
      <div class="checkout-cart-item">
        <img src="${item.img}" alt="${item.title}">
        <div>
          <div class="item-title">${item.index}. ${item.title}</div>
          <div class="item-meta">${formatCurrency(item.price)} x ${item.quantity}</div>
        </div>
        <div class="item-price">${formatCurrency(item.lineTotal)}</div>
      </div>
    `).join('');
  }

  const grandTotal = subtotal;

  checkoutItemCount.textContent = itemCount;
  checkoutCountPill.textContent = `${itemCount} item${itemCount === 1 ? '' : 's'}`;
  checkoutCartTotal.textContent = formatCurrency(subtotal);
  checkoutSubtotal.textContent = formatCurrency(subtotal);
  checkoutGrandTotal.textContent = formatCurrency(grandTotal);
  checkoutGrandBill.textContent = formatCurrency(grandTotal);
  updatePaymentQr(grandTotal);

  result.innerHTML = itemCount === 0
    ? ''
    : `
      <div class="result-header">
        <p class="result-title">Payment details</p>
        <span class="result-badge">Ready to Pay</span>
      </div>
      <div class="result-grid">
        <div class="result-row">
          <span class="result-label">Payable amount</span>
          <span class="result-value">${formatCurrency(grandTotal)}</span>
        </div>
        <div class="result-row">
          <span class="result-label">Order total</span>
          <span class="result-value">${formatCurrency(subtotal)}</span>
        </div>
        <div class="result-row">
          <span class="result-label">Payment mode</span>
          <span class="result-value">UPI QR</span>
        </div>
        <div class="result-row final">
          <span class="result-label">Final bill</span>
          <span class="result-value">${formatCurrency(grandTotal)}</span>
        </div>
      </div>
    `;
}

renderCartSection();

window.addEventListener('storage', function(event) {
  if (event.key === CART_STORAGE_KEY) {
    renderCartSection();
  }
});

document.addEventListener('visibilitychange', function() {
  if (document.visibilityState === 'visible') {
    renderCartSection();
  }
});

document.getElementById('copy-upi-btn').addEventListener('click', async function() {
  try {
    await navigator.clipboard.writeText(upiId);
    this.textContent = 'UPI ID Copied';
    setTimeout(() => {
      this.textContent = 'Copy UPI ID';
    }, 1600);
  } catch (error) {
    this.textContent = 'Copy failed';
    setTimeout(() => {
      this.textContent = 'Copy UPI ID';
    }, 1600);
  }
});
