// Demonstration shopping cart (no payment processing).
const cart = [];
const cartButton = document.getElementById('cart-button');
const cartCount = document.getElementById('cart-count');
const cartDialog = document.getElementById('cart-dialog');
const cartItems = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const closeCart = document.getElementById('close-cart');

// Update cart contents and total.
function renderCart() {
    cartCount.textContent = cart.length;
    cartItems.replaceChildren();

    if (cart.length === 0) {
        cartItems.textContent = 'Your cart is empty!';
    }

    cart.forEach((item, index) => {
        const row = document.createElement('div');
        row.className = 'cart-item';
        const label = document.createElement('span');
        label.textContent = `${item.product} — $${item.price.toFixed(2)}`;
        const remove = document.createElement('button');
        remove.type = 'button';
        remove.className = 'remove-item';
        remove.textContent = 'Remove';
        remove.setAttribute('aria-label', `Remove ${item.product}`);
        remove.addEventListener('click', () => {
            cart.splice(index, 1);
            renderCart();
            (cartItems.querySelectorAll('button')[index] || cartItems.querySelector('button') || closeCart).focus();
        });
        row.append(label, remove);
        cartItems.appendChild(row);
    });

    const total = cart.reduce((sum, item) => sum + item.price, 0);
    cartTotal.textContent = `Total: $${total.toFixed(2)}`;
}

// Add online products to the demonstration cart.
document.querySelectorAll('button.add-cart[data-product]').forEach(button => {
    let feedbackTimer;
    button.addEventListener('click', () => {
        cart.push({ product: button.dataset.product, price: Number(button.dataset.price) });
        renderCart();
        button.textContent = 'ADDED! ✓';
        clearTimeout(feedbackTimer);
        feedbackTimer = setTimeout(() => {
            button.textContent = 'ADD TO CART';
        }, 1200);
    });
});

// Open and close the cart dialog.
cartButton.addEventListener('click', () => {
    renderCart();
    cartDialog.showModal();
});
closeCart.addEventListener('click', () => cartDialog.close());
cartDialog.addEventListener('click', event => {
    if (event.target === cartDialog) cartDialog.close();
});
