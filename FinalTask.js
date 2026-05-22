

// let allProducts = [];
// let cart = [];
// let cartCount = 0;
// let totalAmount = 0;
// fetch("https://fakestoreapi.com/products")

//     .then(function (data) {
//         return data.json();
//     })

//     .then(function (productData) {
//         document.querySelector(".message").style.display = "none";
//         allProducts = productData;
//         displayProducts(allProducts);
//     })
//     .catch(function () {
//         document.querySelector(".message").innerHTML = "Error Fetching Data";
//     });

// function displayProducts(products) {

//     let productsDiv = document.querySelector("#products");
//     productsDiv.innerHTML = "";
//     products.map(function (product) {
//         productsDiv.innerHTML += `
//                 <div class="card">
//                     <img src="${product.image}"/>
//                     <h4>${product.title.slice(0, 20)}</h4>
//                     <p>Description : ${product.description.slice(0, 50)}
//                     <p>Price : ${product.price} $</p><br>
//                     <button class="add-btn" onclick='addToCart("${product.title}",${product.price} )'>Add To Cart</button>
//                     <button class="remove-btn" onclick="removeFromCart('${product.title} ')">Remove</button>
//                 </div>`;
//     });
//     console.log(productsDiv);

// }
// let searchInput = document.querySelector(".search")
// searchInput.addEventListener("keyup", function () {

//     let searchText = searchInput.value.toLowerCase();

//     let filteredProducts = allProducts.filter(function (product) {
//         return product.title.toLowerCase().includes(searchText);
//     });
//     displayProducts(filteredProducts);
// })

// function filterCategory(category) {
//     let filteredProducts = allProducts.filter(function (product) {
//         return product.category === category;
//     });
//     displayProducts(filteredProducts);
// }

// function addToCart(productName, productPrice) {
//     cart.push(productName);

//     cartCount++;
//     totalAmount = totalAmount + Number(productPrice);
//     document.querySelector(".count").innerHTML = cartCount;
//     document.querySelector(".total-price").innerHTML = totalAmount.toFixed(2);
//     console.log(cart);

// }

// function removeFromCart(productName) {
//     let index = cart.indexOf(productName);
//     if (index !== -1) {
//         cart.splice(index, 1);
//         cartCount--;
//         document.querySelector(".count").innerHTML = cartCount;
//     }
//     console.log(cart);
// }


/*Task 1
 Fetch all products from API and display:
 •	Product Image
 •	Title
 •	Price */


/*let productsContainer = document.querySelector(".products");

fetch("https://fakestoreapi.com/products")
    .then((response) => response.json())
    .then((data) => {

        data.forEach((product) => {

            productsContainer.innerHTML += `

                    <div class="card">
                        <img src="${product.image}" alt="${product.title}">

                        <div class="title">
                            ${product.title}
                        </div>

                        <div class="price">
                            $${product.price}
                        </div>
                    </div>

                    `;

        });

    })*/


/*Task 2
Add a loading message:
Loading...
before API data comes.*/

/*fetch("https://fakestoreapi.com/products")

    .then(function (response) {

        return response.json();
    })

    .then(function (data) {

        // Hide loading message
        document.querySelector(".loading").style.display =
            "none";

        let productsDiv =
            document.querySelector(".products");

        data.map(function (product) {

            productsDiv.innerHTML += `

                    <div class="card">

                        <img src="${product.image}">

                        <h3>
                            ${product.title.slice(0, 20)}...
                        </h3>

                        <p>
                            Price: $${product.price}
                        </p>

                    </div>
                `;
        });

    })*/

/* Task 3

If API fails:
Error Fetching Data
show inside UI.*/


/*let productsContainer = document.querySelector(".products");
let message = document.querySelector(".message");

fetch("https://fakestoreapi.com/product")

    .then((response) => {

        if (!response.ok) {
            throw new Error("API Failed");
        }

        return response.json();
    })

    .then((data) => {

        data.forEach((product) => {

            productsContainer.innerHTML += `

                    <div class="card">

                        <img src="${product.image}" alt="${product.title}">

                        <div class="title">
                            ${product.title}
                        </div>

                        <div class="price">
                            $${product.price}
                        </div>

                    </div>

                    `;

        });

    })

    .catch((error) => {

        message.innerHTML = "Error Fetching Data";

        console.log(error);

    });*/


/*Task 4
======
Use:
slice()
to limit:
•	title → 20 letters
•	description → 50 letters */

/*let productsContainer = document.getElementById("products");
let message = document.getElementById("message");

fetch("https://fakestoreapi.com/products")

    .then((response) => {

        return response.json();

    })

    .then((data) => {

        data.forEach((product) => {

            let shortTitle = product.title.slice(0, 20);
            let shortDescription = product.description.slice(0, 50);

            productsContainer.innerHTML += `

                    <div class="card">

                        <img src="${product.image}" alt="${product.title}">

                        <div class="title">
                            ${shortTitle}...
                        </div>

                        <div class="description">
                            ${shortDescription}...
                        </div>

                        <div class="price">
                            $${product.price}
                        </div>

                    </div>

                    `;

        });

    })*/


/*Task 5
======

Add hover effect to product cards using CSS.*/


/*let productsContainer = document.querySelector(".products");

fetch("https://fakestoreapi.com/products")
    .then((response) => response.json())
    .then((data) => {

        data.forEach((product) => {

            productsContainer.innerHTML += `

                    <div class="card">
                        <img src="${product.image}" alt="${product.title}">

                        <div class="title">
                            ${product.title}
                        </div>

                        <div class="price">
                            $${product.price}
                        </div>
                    </div>

                    `;

        });

    })*/

/*Task 6
======
Create a search bar.
User types:
shirt
Only shirt products should appear.*/

/*let productsContainer = document.querySelector("#products");
let searchInput = document.querySelector("#search");

let allProducts = [];

fetch("https://fakestoreapi.com/products")

    .then((response) => response.json())

    .then((data) => {

        allProducts = data;

        displayProducts(allProducts);

    });

function displayProducts(products) {

    productsContainer.innerHTML = "";

    products.forEach((product) => {

        productsContainer.innerHTML += `

                <div class="card">

                    <img src="${product.image}" alt="${product.title}">

                    <div class="title">
                        ${product.title.slice(0, 20)}...
                    </div>

                    <div class="price">
                        $${product.price}
                    </div>

                </div>

                `;

    });

}

searchInput.addEventListener("keyup", () => {

    let searchValue = searchInput.value.toLowerCase();

    let filteredProducts = allProducts.filter((product) => {

        return product.title.toLowerCase().includes(searchValue);

    });

    displayProducts(filteredProducts);

});*/


/*Task 7
=======
Create category buttons:
electronics
jewelery
men's clothing
women's clothing
When clicked → show only that category.*/


/*let productsContainer = document.querySelector(".products");

let allProducts = [];

fetch("https://fakestoreapi.com/products")

    .then((response) => response.json())

    .then((data) => {

        allProducts = data;

        displayProducts(allProducts);

    });

function displayProducts(products) {

    productsContainer.innerHTML = "";

    products.forEach((product) => {

        productsContainer.innerHTML += `

                <div class="card">

                    <img src="${product.image}" alt="${product.title}">

                    <div class="title">
                        ${product.title.slice(0, 20)}...
                    </div>

                    <div class="price">
                        $${product.price}
                    </div>

                </div>

                `;

    });

}

function filterCategory(category) {

    let filteredProducts = allProducts.filter((product) => {

        return product.category === category;

    });

    displayProducts(filteredProducts);

}*/


/*Task 8
=======
Add button:
Add To Cart
When clicked:
•	increase cart count
•	store product inside array */


/*let productsContainer = document.querySelector("#products");
let cartCount = document.querySelector("#cartCount");

let cart = [];
let count = 0;

fetch("https://fakestoreapi.com/products")

    .then((response) => response.json())

    .then((data) => {

        displayProducts(data);

    });

function displayProducts(products) {

    productsContainer.innerHTML = "";

    products.forEach((product) => {

        productsContainer.innerHTML += `

                <div class="card">

                    <img src="${product.image}" alt="${product.title}">

                    <div class="title">
                        ${product.title.slice(0, 20)}...
                    </div>

                    <div class="price">
                        $${product.price}
                    </div>

                    <button onclick="addToCart(${product.id})">
                        Add To Cart
                    </button>

                </div>

                `;

    });

}

function addToCart(id) {
    fetch("https://fakestoreapi.com/products")

        .then((response) => response.json())
        .then((data) => {
            let selectedProduct = data.find((product) => {
                return product.id === id;
            });
            cart.push(selectedProduct);
            count++;
            cartCount.innerHTML = count;

            console.log(cart);

        });

}*/


// Task 9 — Remove From Cart
// Add remove button.
// When clicked:
// •	remove item from array
// •	update cart count


/*let productsContainer = document.querySelector("#products");
let cartCount = document.querySelector("#cartCount");

let cart = [];
let count = 0;
let allProducts = [];

fetch("https://fakestoreapi.com/products")

    .then((response) => response.json())

    .then((data) => {

        allProducts = data;

        displayProducts(allProducts);

    });

function displayProducts(products) {

    productsContainer.innerHTML = "";

    products.forEach((product) => {

        productsContainer.innerHTML += `

                <div class="card">

                    <img src="${product.image}" alt="${product.title}">

                    <div class="title">
                        ${product.title.slice(0, 20)}...
                    </div>

                    <div class="price">
                        $${product.price}
                    </div>

                    <button class="addBtn" onclick="addToCart(${product.id})">
                        Add To Cart
                    </button>

                    <button class="removeBtn" onclick="removeFromCart(${product.id})">
                        Remove
                    </button>

                </div>

                `;

    });

}

function addToCart(id) {

    let selectedProduct = allProducts.find((product) => {

        return product.id === id;

    });
    cart.push(selectedProduct);
    count++;
    cartCount.innerHTML = count;
    console.log(cart);

}

function removeFromCart(id) {

    let productIndex = cart.findIndex((product) => {

        return product.id === id;

    });

    if (productIndex !== -1) {
        cart.splice(productIndex, 1);
        count--;
        cartCount.innerHTML = count;

    }

    console.log(cart);

}*/


/*Task
     =========
    10 — Total Price
Calculate total cart amount.
Example:
Total = $450 */

let productsContainer = document.querySelector(".products");

let cartCount = document.querySelector(".cartCount");

let totalPrice = document.querySelector(".totalPrice");

let cart = [];

let count = 0;

let total = 0;

let allProducts = [];

fetch("https://fakestoreapi.com/products")

    .then((response) => response.json())

    .then((data) => {

        allProducts = data;

        displayProducts(allProducts);

    });

function displayProducts(products) {
    productsContainer.innerHTML = "";
    products.forEach((product) => {

        productsContainer.innerHTML += `

                <div class="card">

                    <img src="${product.image}" alt="${product.title}">

                    <div class="title">
                        ${product.title.slice(0, 20)}...
                    </div>

                    <div class="price">
                        $${product.price}
                    </div>

                    <button class="addBtn" onclick="addToCart(${product.id})">
                        Add To Cart
                    </button>

                    <button class="removeBtn" onclick="removeFromCart(${product.id})">
                        Remove
                    </button>

                </div>

                `;

    });

}

function addToCart(id) {
    let selectedProduct = allProducts.find((product) => {

        return product.id === id;

    });
    cart.push(selectedProduct);
    count++;
    total += selectedProduct.price;
    cartCount.innerHTML = count;
    totalPrice.innerHTML = total.toFixed(2);
    console.log(cart);

}

function removeFromCart(id) {
    let productIndex = cart.findIndex((product) => {
        return product.id === id;
    });

    if (productIndex !== -1) {
        total -= cart[productIndex].price;
        cart.splice(productIndex, 1);
        count--;
        cartCount.innerHTML = count;
        totalPrice.innerHTML = total.toFixed(2);
    }
    console.log(cart);

}



