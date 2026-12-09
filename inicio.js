// Este código permite comprar un solo libro, mostrar el carrito, eliminar productos y buscar libros.
let cart = [];

function buy(product, price) {

    if (cart.length >= 1) {
        alert("Only 1 book can be added to the cart!");
        return;
    }

    cart.push({
        name: product,
        price: price
    });

    showCart();
}

function showCart() {
    let list = document.getElementById("cart-list");
    let total = document.getElementById("total");

    list.innerHTML = "";

    let sum = 0;

    cart.forEach((product, index) => {
        sum += product.price;

        list.innerHTML += `
            <div>
                ${product.name} - $${product.price}
                <button onclick="removeProduct(${index})">
                    Remove
                </button>
            </div>
        `;
    });

    total.textContent = sum.toFixed(2);
}

function removeProduct(index) {
    cart.splice(index, 1);
    showCart();
}

function searchProducts() {
    let text = document.getElementById("search-box").value.toLowerCase();
    let products = document.querySelectorAll(".product");

    products.forEach(product => {
        let name = product.querySelector("h2").textContent.toLowerCase();

        product.style.display = name.includes(text) ? "" : "none";
    });
}
