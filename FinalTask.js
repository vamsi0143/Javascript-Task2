

let allProducts = [];
let cart = [];
let cartCount = 0;
let totalAmount = 0;
fetch("https://fakestoreapi.com/products")

    .then(function (data) {
        return data.json();
    })

    .then(function (productData) {
        document.querySelector(".message").style.display = "none";
        allProducts = productData;
        displayProducts(allProducts);
    })
    .catch(function () {
        document.querySelector(".message").innerHTML = "Error Fetching Data";
    });

function displayProducts(products) {

    let productsDiv = document.querySelector("#products");
    productsDiv.innerHTML = "";
    products.map(function (product) {
        productsDiv.innerHTML += `
                <div class="card">
                    <img src="${product.image}"/>
                    <h4>${product.title.slice(0, 20)}</h4>
                    <p>Description : ${product.description.slice(0, 50)}
                    <p>Price : ${product.price} $</p><br>
                    <button class="add-btn" onclick='addToCart("${product.title}",${product.price} )'>Add To Cart</button>
                    <button class="remove-btn" onclick="removeFromCart('${product.title} ')">Remove</button>
                </div>`;
    });
    console.log(productsDiv);

}
let searchInput = document.querySelector(".search")
searchInput.addEventListener("keyup", function () {

    let searchText = searchInput.value.toLowerCase();

    let filteredProducts = allProducts.filter(function (product) {
        return product.title.toLowerCase().includes(searchText);
    });
    displayProducts(filteredProducts);
})

function filterCategory(category) {
    let filteredProducts = allProducts.filter(function (product) {
        return product.category === category;
    });
    displayProducts(filteredProducts);
}

function addToCart(productName, productPrice) {
    cart.push(productName);

    cartCount++;
    totalAmount = totalAmount + Number(productPrice);
    document.querySelector(".count").innerHTML = cartCount;
    document.querySelector(".total-price").innerHTML = totalAmount.toFixed(2);
    console.log(cart);

}

function removeFromCart(productName) {
    let index = cart.indexOf(productName);
    if (index !== -1) {
        cart.splice(index, 1);
        cartCount--;
        document.querySelector(".count").innerHTML = cartCount;
    }
    console.log(cart);
}