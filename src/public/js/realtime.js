const socket = io();

const form = document.getElementById("productForm");
const productsList = document.getElementById("productsList");

form.addEventListener("submit", e => {
    e.preventDefault();

    const product = {
        title: document.querySelector('input[name="title"]').value,
        description: document.querySelector('input[name="description"]').value,
        price: Number(document.querySelector('input[name="price"]').value),
        stock: Number(document.querySelector('input[name="stock"]').value),
        category: document.querySelector('input[name="category"]').value,
        status: true
    };

    socket.emit("addProduct", product);
    form.reset();
});

function deleteProduct(id) {
    socket.emit("deleteProduct", id);
}

socket.on("productsUpdated", products => {
    productsList.innerHTML = "";

    products.forEach(p => {
        const li = document.createElement("li");
        li.innerHTML = `
      <strong>${p.title}</strong> - $${p.price}
      <button onclick="deleteProduct('${p._id}')">Eliminar</button>
    `;
        productsList.appendChild(li);
    });
});
