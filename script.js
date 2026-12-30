
// 1. Variables

const canteenName = "RGUKT Campus Canteen";

let cart = [];

// 2. Food Menu using an Array of Objects

const foodItems = [
    { id: 1, name: "Veg Fried Rice", price: 40 },
    { id: 2, name: "Veg Noodles", price: 40 },
    { id: 3, name: "Chicken Biryani", price: 120 },
    { id: 4, name: "Rambo Biryani", price: 150 },
    { id: 5, name: "Masala Dosa", price: 30 },
    { id: 6, name: "Chicken Dosa", price: 50 },
    { id: 7, name: "Egg Dosa", price: 40 },
    { id: 8, name: "Plain Dosa", price: 20 },
    { id: 9, name: "Pesara Dosa", price: 30 },
    { id: 10, name: "Fresh Juice", price: 40 }
];

// 3. Function to Display Food Items

function displayFood(items = foodItems) {

    const foodContainer =
        document.getElementById("foodContainer");

    foodContainer.innerHTML = "";

    if (items.length === 0) {
        foodContainer.innerHTML = "<p>No food items found.</p>";
        return;
    }

    items.forEach(function(food) {

        foodContainer.innerHTML += `
            <div class="food-card">

                <h3>${food.name}</h3>

                <p>Price: ₹${food.price}</p>

                <button onclick="addToCart(${food.id})">
                    Add to Cart
                </button>

            </div>
        `;

    });
}

// 4. Function to Add Food to Cart

function addToCart(foodId) {

    const food = foodItems.find(function(item) {
        return item.id === foodId;
    });

    const existingItem = cart.find(function(item) {
        return item.id === foodId;
    });

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            id: food.id,
            name: food.name,
            price: food.price,
            quantity: 1
        });

    }

    displayCart();

    alert(food.name + " added to cart successfully!");

}

// 5. Function to Display Cart Items

function displayCart() {

    const cartItems = document.getElementById("cartItems");

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML = "Your cart is empty.";

    }

    cart.forEach(function(item) {

        cartItems.innerHTML += `
            <div class="cart-item">

                <p>${item.name}</p>

                <p>₹${item.price}</p>

                <div>
                    <button onclick="changeQuantity(${item.id}, -1)">
                        -
                    </button>

                    <span>${item.quantity}</span>

                    <button onclick="changeQuantity(${item.id}, 1)">
                        +
                    </button>

                    <button onclick="removeItem(${item.id})">
                        Remove
                    </button>
                </div>

            </div>
        `;

    });

    calculateTotal();

}

// 6. Function to Calculate Total Amount

function calculateTotal() {

    let total = 0;

    cart.forEach(function(item) {

        total += item.price * item.quantity;

    });

    document.getElementById("totalAmount").innerText = total;

    return total;

}

// 7. Function to Change Quantity

function changeQuantity(foodId, value) {

    const item = cart.find(function(item) {
        return item.id === foodId;
    });

    if (!item) {
        return;
    }

    item.quantity += value;

    if (item.quantity <= 0) {

        removeItem(foodId);

    } else {

        displayCart();

    }

}

// 8. Function to Remove Item

function removeItem(foodId) {

    cart = cart.filter(function(item) {
        return item.id !== foodId;
    });

    displayCart();

}

// 9. Search Food using Input Event

document.getElementById("searchInput")
.addEventListener("input", function() {

    const searchValue = this.value.toLowerCase();

    const filteredItems = foodItems.filter(function(food) {

        return food.name.toLowerCase().includes(searchValue);

    });

    displayFood(filteredItems);

});

// 10. Function to Place Order

function placeOrder() {

    if (cart.length === 0) {

        alert("Please add food items to your cart first!");

        return;

    }

    const customerName = prompt("Enter your name:");

    if (customerName === null || customerName.trim() === "") {

        alert("Please enter a valid name.");

        return;

    }

    const total = calculateTotal();

    const confirmation = confirm(
        "Hello " + customerName +
        "! Your total bill is ₹" + total +
        ". Do you want to confirm your order?"
    );

    if (confirmation) {

        alert(
            "Order placed successfully!\n" +
            "Customer: " + customerName +
            "\nTotal Amount: ₹" + total +
            "\nThank you for visiting our canteen!"
        );

        cart = [];

        displayCart();

    } else {

        alert("Your order was not confirmed.");

    }

}

// 11. Function to Clear Cart

function clearCart() {

    if (cart.length === 0) {

        alert("Your cart is already empty!");

        return;

    }

    const confirmation = confirm(
        "Are you sure you want to clear the cart?"
    );

    if (confirmation) {

        cart = [];

        displayCart();

        alert("Cart cleared successfully!");

    }

}

// 12. Initial Function Calls

console.log("Welcome to " + canteenName);

displayFood();

displayCart();

var app=document.getElementById('typing');
var typewriter=new Typewriter(app,{
    loop:true,
    delay:75
});
typewriter
    .typeString('Welcome to Campus Canteen!')
    .pauseFor(1000)
    .deleteAll()
    .typeString('Enjoy Decisious Food!')
    .pauseFor(1000)
    .start();