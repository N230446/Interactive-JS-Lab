// FOOD MENU DATA
const foodItems = [
    {
        id: 1,
        name: "Veg Fried Rice",
        price: 40,
        image: "images/Veg Fried Rice.jpeg"
    },
    {
        id: 2,
        name: "Veg Noodles",
        price: 40,
        image: "images/Veg Noodles.jpeg"
    },
    {
        id: 3,
        name: "Chicken Biryani",
        price: 120,
        image: "images/Chicken Biryani.jpeg"
    },
    {
        id: 4,
        name: "Rambo Biryani",
        price: 150,
        image: "images/Rambo Biryani.jpeg"
    },
    {
        id: 5,
        name: "Masala Dosa",
        price: 30,
        image: "images/Masala Dosa.jpeg"
    },
    {
        id: 6,
        name: "Chicken Dosa",
        price: 50,
        image: "images/Chicken Dosa.jpeg"
    },
    {
        id: 7,
        name: "Egg Dosa",
        price: 40,
        image: "images/Egg Dosa.jpeg"
    },
    {
        id: 8,
        name: "Plain Dosa",
        price: 20,
        image: "images/Plain Dosa.jpeg"
    },
    {
        id: 9,
        name: "Pesara Dosa",
        price: 30,
        image: "images/Pesara Dosa.jpeg"
    },
    {
        id: 10,
        name: "Fresh Juice",
        price: 40,
        image: "images/Fresh Juice.jpeg"
    },
    {
        id: 11,
        name: "Samosa",
        price: 20,
        image: "images/Samosa.jpeg"
    },
    {
        id: 12,
        name: "Idly",
        price: 25,
        image: "images/Idly.jpeg"
    }
];


// CART ARRAY
let cart = [];


// FUNCTION 1: DISPLAY FOOD ITEMS
function displayFood(items = foodItems) {

    const foodContainer = document.getElementById("foodContainer");

    foodContainer.innerHTML = "";

    if (items.length === 0) {
        foodContainer.innerHTML =
            `<p class="no-food">No food items found.</p>`;
        return;
    }

    items.forEach(function(food) {

        const foodCard = document.createElement("div");

        foodCard.className = "food-card";

        foodCard.innerHTML = `
            <img src="${food.image}"
                 alt="${food.name}"
                 onerror="this.style.display='none'">

            <h3>${food.name}</h3>

            <p class="food-price">₹${food.price}</p>

            <button class="add-btn" data-id="${food.id}">
                Add to Cart
            </button>
        `;

        foodContainer.appendChild(foodCard);

    });
}


// FUNCTION 2: ADD FOOD TO CART
function addToCart(id) {

    const selectedFood = foodItems.find(function(food) {
        return food.id === id;
    });

    const existingItem = cart.find(function(item) {
        return item.id === id;
    });

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            id: selectedFood.id,
            name: selectedFood.name,
            price: selectedFood.price,
            quantity: 1
        });

    }

    displayCart();

    alert(selectedFood.name + " added to your cart!");

}


// FUNCTION 3: DISPLAY CART ITEMS
function displayCart() {

    const cartItems = document.getElementById("cartItems");

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML =
            `<p class="empty-cart">Your cart is empty.</p>`;

    }

    cart.forEach(function(item) {

        const cartItem = document.createElement("div");

        cartItem.className = "cart-item";

        cartItem.innerHTML = `
            <h4>${item.name}</h4>

            <p>₹${item.price * item.quantity}</p>

            <div class="quantity-controls">

                <button class="quantity-btn"
                        data-id="${item.id}"
                        data-change="-1">-</button>

                <span>${item.quantity}</span>

                <button class="quantity-btn"
                        data-id="${item.id}"
                        data-change="1">+</button>

            </div>

            <button class="remove-btn"
                    data-id="${item.id}">
                Remove
            </button>
        `;

        cartItems.appendChild(cartItem);

    });

    calculateTotal();

}


// FUNCTION 4: CALCULATE BILL
function calculateTotal() {

    let subtotal = 0;

    cart.forEach(function(item) {

        subtotal += item.price * item.quantity;

    });

    // GST Calculation: 5%
    let gst = subtotal * 0.05;

    // Discount Calculation: 10%
    let discount = subtotal * 0.10;

    // Final Bill
    let finalTotal = subtotal + gst - discount;

    document.getElementById("subtotal").textContent =
        subtotal.toFixed(2);

    document.getElementById("gst").textContent =
        gst.toFixed(2);

    document.getElementById("discount").textContent =
        discount.toFixed(2);

    document.getElementById("finalTotal").textContent =
        finalTotal.toFixed(2);

}


// FUNCTION 5: CHANGE QUANTITY
function changeQuantity(id, change) {

    const item = cart.find(function(food) {
        return food.id === id;
    });

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {

        cart = cart.filter(function(food) {
            return food.id !== id;
        });

    }

    displayCart();

}


// FUNCTION 6: REMOVE ITEM
function removeItem(id) {

    cart = cart.filter(function(item) {
        return item.id !== id;
    });

    displayCart();

}


// FUNCTION 7: SEARCH FOOD
function searchFood() {

    const searchValue =
        document.getElementById("searchInput").value.toLowerCase();

    const filteredFoods = foodItems.filter(function(food) {

        return food.name.toLowerCase().includes(searchValue);

    });

    displayFood(filteredFoods);

}


// FUNCTION 8: PLACE ORDER
function placeOrder() {

    if (cart.length === 0) {

        alert("Your cart is empty! Please add food items.");

        return;

    }

    let total = document.getElementById("finalTotal").textContent;

    let confirmation = confirm(
        "Are you sure you want to place your order?"
    );

    if (confirmation) {

        alert(
            "Your order has been placed successfully!\n\n" +
            "Total Amount: ₹" + total
        );

        cart = [];

        displayCart();

    }

}


// FUNCTION 9: CLEAR CART
function clearCart() {

    if (cart.length === 0) {

        alert("Your cart is already empty!");

        return;

    }

    let confirmation = confirm(
        "Are you sure you want to clear your cart?"
    );

    if (confirmation) {

        cart = [];

        displayCart();

        alert("Cart cleared successfully!");

    }

}


// EVENT 1: ADD TO CART BUTTON CLICK
document.getElementById("foodContainer").addEventListener(
    "click",
    function(event) {

        if (event.target.classList.contains("add-btn")) {

            const id = Number(event.target.dataset.id);

            addToCart(id);

        }

    }
);


// EVENT 2: CART BUTTONS
document.getElementById("cartItems").addEventListener(
    "click",
    function(event) {

        const id = Number(event.target.dataset.id);

        if (event.target.classList.contains("quantity-btn")) {

            const change = Number(event.target.dataset.change);

            changeQuantity(id, change);

        }

        if (event.target.classList.contains("remove-btn")) {

            removeItem(id);

        }

    }
);


// EVENT 3: SEARCH INPUT
document.getElementById("searchInput").addEventListener(
    "input",
    searchFood
);


// EVENT 4: PLACE ORDER BUTTON
document.getElementById("orderBtn").addEventListener(
    "click",
    placeOrder
);


// EVENT 5: CLEAR CART BUTTON
document.getElementById("clearBtn").addEventListener(
    "click",
    clearCart
);


// LIBRARY 1: TYPEWRITER.JS
if (typeof Typewriter !== "undefined") {

    new Typewriter("#typing", {
        loop: true,
        delay: 70
    })

    .typeString("Favourite Food!")
    .pauseFor(1500)
    .deleteAll()

    .typeString("Delicious Meals!")
    .pauseFor(1500)
    .deleteAll()

    .typeString("Happy Moments!")
    .pauseFor(1500)
    .deleteAll()

    .start();

}


// LIBRARY 2: GSAP
if (typeof gsap !== "undefined") {

    gsap.from(".hero-content", {

        opacity: 0,
        y: 25,
        duration: 0.8

    });

}


// LIBRARY 3: PARTICLES.JS
if (typeof particlesJS !== "undefined") {

    particlesJS("particles-js", {

        particles: {

            number: {
                value: 45,
                density: {
                    enable: true,
                    value_area: 800
                }
            },

            color: {
                value: ["#ff8500", "#ffffff"]
            },

            shape: {
                type: "circle"
            },

            opacity: {
                value: 0.5,
                random: true
            },

            size: {
                value: 4,
                random: true
            },

            line_linked: {
                enable: true,
                distance: 150,
                color: "#ff8500",
                opacity: 0.3,
                width: 1
            },

            move: {
                enable: true,
                speed: 2,
                direction: "none",
                random: false,
                straight: false,
                out_mode: "out"
            }

        },

        interactivity: {

            detect_on: "canvas",

            events: {
                onhover: {
                    enable: true,
                    mode: "grab"
                },

                onclick: {
                    enable: true,
                    mode: "push"
                },

                resize: true
            },

            modes: {
                grab: {
                    distance: 140,
                    line_linked: {
                        opacity: 0.5
                    }
                },

                push: {
                    particles_nb: 3
                }
            }

        },

        retina_detect: true

    });

}


// INITIAL DISPLAY
displayFood();

displayCart();