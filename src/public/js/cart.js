const cartId = window.location.pathname.split("/").pop();

function removeFromCart(pid) {
    fetch(`/api/carts/${cartId}/products/${pid}`, { method: "DELETE" })
        .then(() => location.reload());
}

function clearCart() {
    fetch(`/api/carts/${cartId}`, { method: "DELETE" })
        .then(() => location.reload());
}
