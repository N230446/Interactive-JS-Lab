
// ========================================
// 1. GLOBAL VARIABLES
// ========================================

const canteenName = "RGUKT Campus Canteen";
const gstRate = 0.05;

let cart = [];
let customerName = "";

// ========================================
// 2. CONCEPT DETAILS
// Definition + Syntax + Example + Output
// ========================================

const topics = {

    // VARIABLES

    var: {
        definition: "var is used to declare a function-scoped or globally-scoped variable. It can be reassigned and redeclared.",
        syntax: "var variableName = value;",
        example: 'var food = "Biryani";\nconsole.log(food);',
        output: "Biryani"
    },

    let: {
        definition: "let is used to declare a block-scoped variable. It can be reassigned but cannot be redeclared in the same scope.",
        syntax: "let variableName = value;",
        example: "let quantity = 2;\nquantity = 3;\nconsole.log(quantity);",
        output: "3"
    },

    const: {
        definition: "const is used to declare a block-scoped variable whose binding cannot be reassigned.",
        syntax: "const variableName = value;",
        example: 'const canteen = "RGUKT";\nconsole.log(canteen);',
        output: "RGUKT"
    },

    global: {
        definition: "A global variable is declared outside functions and can be accessed throughout its accessible script scope.",
        UseCase: "Storing the canteen name or application configuration.", 
        syntax: 'const canteen = "RGUKT";\nfunction display() {\n    console.log(canteen);\n}',
        example: 'const canteen = "RGUKT Canteen";\nfunction display() {\n    console.log(canteen);\n}\ndisplay();',
        output: "RGUKT Canteen"
    },

    functionScope: {
        definition: "Variables declared inside a function are accessible only within that function.",
        syntax: "function calculate() {\n    let total = 500;\n}",
        example: "function calculate() {\n    let total = 500;\n    console.log(total);\n}\ncalculate();",
        output: "500"
    },

    block: {
        definition: "Variables declared using let and const inside a block are accessible only within that block.",
        syntax: "if (true) {\n    let x = 10;\n}",
        example: "if (true) {\n    let discount = 50;\n    const gst = 5;\n    console.log(discount);\n    console.log(gst);\n}",
        output: "50\n5"
    },

    lexical: {
        definition: "Lexical scope allows an inner function to access variables from its outer function.",
        syntax: "function outer() {\n    let x = 10;\n    function inner() {\n        console.log(x);\n    }\n}",
        example: "function cart() {\n    let total = 500;\n    function display() {\n        console.log(total);\n    }\n    display();\n}\ncart();",
        output: "500"
    },

    // FUNCTIONS

    declaration: {
        definition: "A function declaration defines a named function using the function keyword.",
        syntax: "function functionName() {\n    // statements\n}",
        example: "function calculateTotal(price, quantity) {\n    return price * quantity;\n}\nconsole.log(calculateTotal(100, 2));",
        output: "200"
    },

    expression: {
        definition: "A function expression is a function assigned to a variable.",
        syntax: "const name = function() {\n    // statements\n};",
        example: "const calculateGST = function(amount) {\n    return amount * 0.05;\n};\nconsole.log(calculateGST(500));",
        output: "25"
    },

    arrow: {
        definition: "An arrow function is a shorter way of writing a function expression using the => symbol.",
        syntax: "const functionName = (parameters) => {\n    // statements\n};",
        example: "const discount = (amount) => amount * 0.10;\nconsole.log(discount(500));",
        output: "50"
    },

    anonymous: {
        definition: "An anonymous function is a function without a name. It is commonly used as a callback or event handler.",
        syntax: "function() {\n    // statements\n}",
        example: 'document.getElementById("testClick")\n.addEventListener("click", function() {\n    console.log("Button clicked");\n});',
        output: "Button clicked (when the button is clicked)"
    },

    iife: {
        definition: "IIFE is a function that executes immediately after it is defined.",
        syntax: "(function() {\n    // statements\n})();",
        example: '(function() {\n    console.log("Application Initialized");\n})();',
        output: "Application Initialized"
    },

    parameters: {
        definition: "A function with parameters accepts input values to perform an operation.",
        syntax: "function add(a, b) {\n    return a + b;\n}",
        example: 'function addToCart(item, quantity) {\n    console.log(item, quantity);\n}\naddToCart("Biryani", 2);',
        output: "Biryani 2"
    },

    noParameters: {
        definition: "A function without parameters does not accept input values.",
        syntax: "function welcome() {\n    // statements\n}",
        example: 'function welcome() {\n    console.log("Welcome to Canteen");\n}\nwelcome();',
        output: "Welcome to Canteen"
    },

    return: {
        definition: "A function with a return value sends a result back to the calling statement using return.",
        syntax: "function calculate() {\n    return value;\n}",
        example: "function calculateBill(price, quantity) {\n    return price * quantity;\n}\nconsole.log(calculateBill(100, 3));",
        output: "300"
    },

    noReturn: {
        definition: "A function without a return value performs an operation without explicitly returning a result.",
        syntax: "function display() {\n    console.log('Message');\n}",
        example: 'function showMessage() {\n    console.log("Order placed");\n}\nshowMessage();',
        output: "Order placed"
    },

    // EVENTS

    click: {
        definition: "A click event occurs when the user clicks an HTML element.",
        syntax: 'element.addEventListener("click", function() {\n    // statements\n});',
        example: 'button.addEventListener("click", function() {\n    console.log("Item added");\n});',
        output: "Item added"
    },

    dblclick: {
        definition: "A double-click event occurs when an element is double-clicked.",
        syntax: 'element.addEventListener("dblclick", function() {\n    // statements\n});',
        example: 'button.addEventListener("dblclick", function() {\n    console.log("Double clicked");\n});',
        output: "Double clicked"
    },

    mouseover: {
        definition: "Mouseover occurs when the mouse pointer enters an element.",
        syntax: 'element.addEventListener("mouseover", function() {\n    // statements\n});',
        example: 'box.addEventListener("mouseover", function() {\n    box.style.backgroundColor = "orange";\n});',
        output: "Box background changes to orange."
    },

    mouseout: {
        definition: "Mouseout occurs when the mouse pointer leaves an element.",
        syntax: 'element.addEventListener("mouseout", function() {\n    // statements\n});',
        example: 'box.addEventListener("mouseout", function() {\n    box.style.backgroundColor = "white";\n});',
        output: "Box background changes to white."
    },

    keydown: {
        definition: "Keydown occurs when a keyboard key is pressed.",
        syntax: 'document.addEventListener("keydown", function(event) {\n    console.log(event.key);\n});',
        example: 'document.addEventListener("keydown", function(event) {\n    console.log(event.key);\n});',
        output: "Displays the pressed key."
    },

    keyup: {
        definition: "Keyup occurs when a keyboard key is released.",
        syntax: 'element.addEventListener("keyup", function() {\n    // statements\n});',
        example: 'input.addEventListener("keyup", function() {\n    console.log("Key released");\n});',
        output: "Key released"
    },

    input: {
        definition: "Input event occurs whenever the value of an input element changes.",
        syntax: 'element.addEventListener("input", function() {\n    // statements\n});',
        example: 'input.addEventListener("input", function() {\n    console.log(input.value);\n});',
        output: "Displays the entered text."
    },

    change: {
        definition: "Change occurs when an input value is changed and committed.",
        syntax: 'element.addEventListener("change", function() {\n    // statements\n});',
        example: 'input.addEventListener("change", function() {\n    console.log(input.value);\n});',
        output: "Displays the committed input value."
    },

    focus: {
        definition: "Focus occurs when an HTML element receives focus.",
        syntax: 'element.addEventListener("focus", function() {\n    // statements\n});',
        example: 'input.addEventListener("focus", function() {\n    input.style.backgroundColor = "orange";\n});',
        output: "Input background changes when selected."
    },

    blur: {
        definition: "Blur occurs when an HTML element loses focus.",
        syntax: 'element.addEventListener("blur", function() {\n    // statements\n});',
        example: 'input.addEventListener("blur", function() {\n    input.style.backgroundColor = "white";\n});',
        output: "Input background returns to white."
    },

    submit: {
        definition: "Submit occurs when a form is submitted.",
        syntax: 'form.addEventListener("submit", function(event) {\n    event.preventDefault();\n});',
        example: 'form.addEventListener("submit", function(event) {\n    event.preventDefault();\n    console.log("Form submitted");\n});',
        output: "Form submitted"
    },

    load: {
        definition: "Load occurs when the page and its dependent resources finish loading.",
        syntax: 'window.addEventListener("load", function() {\n    // statements\n});',
        example: 'window.addEventListener("load", function() {\n    console.log("Page Loaded");\n});',
        output: "Page Loaded"
    },

    // EVENT HANDLING AND TRIGGERS

    inline: {
        definition: "Inline event handling means writing an event handler directly inside an HTML element.",
        syntax: '<button onclick="showMessage()">Click Me</button>',
        example: 'function showMessage() {\n    alert("Welcome");\n}',
        output: "Welcome"
    },

    dom: {
        definition: "DOM event property assigns a function to an HTML element's event property.",
        syntax: 'element.onclick = function() {\n    // statements\n};',
        example: 'document.getElementById("btn").onclick = function() {\n    console.log("Clicked");\n};',
        output: "Clicked"
    },

    listener: {
        definition: "addEventListener() attaches an event handler to an HTML element.",
        syntax: 'element.addEventListener("click", function() {\n    // statements\n});',
        example: 'button.addEventListener("click", function() {\n    console.log("Added to cart");\n});',
        output: "Added to cart"
    },

    remove: {
        definition: "removeEventListener() removes a previously registered event handler.",
        syntax: 'element.removeEventListener("click", functionName);',
        example: 'function showMessage() {\n    console.log("Welcome");\n}\nbutton.addEventListener("click", showMessage);\nbutton.removeEventListener("click", showMessage);',
        output: "Event handler removed."
    },

    programClick: {
        definition: "click() programmatically triggers the click action on an HTML element.",
        syntax: 'element.click();',
        example: 'document.getElementById("testClick").click();',
        output: "Click event is triggered automatically."
    },

    dispatch: {
        definition: "dispatchEvent() dispatches an event to an HTML element programmatically.",
        syntax: 'const event = new Event("itemAdded");\nelement.dispatchEvent(event);',
        example: 'const event = new Event("itemAdded");\ncart.dispatchEvent(event);',
        output: "itemAdded event is triggered."
    },

    custom: {
        definition: "Custom events are user-defined events used to communicate application-specific actions.",
        syntax: 'const event = new CustomEvent("orderPlaced", {\n    detail: { status: "Success" }\n});\ndocument.dispatchEvent(event);',
        example: 'document.addEventListener("orderPlaced", function(event) {\n    console.log(event.detail.status);\n});\n\ndocument.dispatchEvent(new CustomEvent("orderPlaced", {\n    detail: { status: "Success" }\n}));',
        output: "Success"
    },

    // POPUP BOXES

    alert: {
        definition: "Alert box displays a message with an OK button.",
        syntax: 'alert("Message");',
        example: 'alert("Order placed successfully!");',
        output: "Displays a popup with OK button."
    },

    confirm: {
        definition: "Confirm box displays OK and Cancel buttons and returns a Boolean value.",
        syntax: 'let result = confirm("Message");',
        example: 'let result = confirm("Place order?");\nif (result) {\n    console.log("Confirmed");\n} else {\n    console.log("Cancelled");\n}',
        output: "OK: Confirmed\nCancel: Cancelled"
    },

    prompt: {
        definition: "Prompt box requests input from the user and returns a string or null.",
        syntax: 'let name = prompt("Enter your name:");',
        example: 'let name = prompt("Enter your name:");\nconsole.log(name);',
        output: "Displays the name entered by the user."
    }

};

// ========================================
// 3. DISPLAY CONCEPT DETAILS
// ========================================

function showTopic(topic) {

    const data = topics[topic];

    if (!data) return;

    const result = `
        <h3>Definition</h3>
        <p>${data.definition}</p>

        <h3>Syntax</h3>
        <pre>${data.syntax}</pre>

        <h3>Example Code</h3>
        <pre>${data.example}</pre>

        <h3>Expected Output</h3>
        <div class="output">${data.output.replace(/\n/g, "<br>")}</div>
    `;

    const section = document.getElementById(
        topic in {
            var:1, let:1, const:1, global:1,
            functionScope:1, block:1, lexical:1
        } ? "variablesResult" :
        topic in {
            declaration:1, expression:1, arrow:1,
            anonymous:1, iife:1, parameters:1,
            noParameters:1, return:1, noReturn:1
        } ? "functionsResult" :
        topic in {
            click:1, dblclick:1, mouseover:1,
            mouseout:1, keydown:1, keyup:1,
            input:1, change:1, focus:1, blur:1,
            submit:1, load:1
        } ? "eventsResult" :
        topic in {
            inline:1, dom:1, listener:1,
            remove:1, programClick:1,
            dispatch:1, custom:1
        } ? "triggersResult" : "popupsResult"
    );

    section.innerHTML = result;

    section.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });

}

// ========================================
// 4. HOME
// ========================================

function welcome() {

    document.getElementById("welcomeResult").innerText =
        "Welcome to " + canteenName + "!";

}

// ========================================
// 5. PRACTICAL EVENTS
// ========================================

document.getElementById("testClick")
.addEventListener("click", function() {

    document.getElementById("eventOutput").innerText =
        "Click Event Executed!";

});

document.getElementById("testDouble")
.addEventListener("dblclick", function() {

    document.getElementById("eventOutput").innerText =
        "Double Click Event Executed!";

});

const mouseBox = document.getElementById("mouseBox");

mouseBox.addEventListener("mouseover", function() {

    mouseBox.style.backgroundColor = "#ff8500";
    mouseBox.innerText = "Mouse Over Event!";

});

mouseBox.addEventListener("mouseout", function() {

    mouseBox.style.backgroundColor = "#ffe0b5";
    mouseBox.innerText = "Move your mouse here";

});

document.getElementById("keyboardInput")
.addEventListener("keydown", function(event) {

    document.getElementById("eventOutput").innerText =
        "Key Pressed: " + event.key;

});

document.getElementById("keyboardInput")
.addEventListener("keyup", function(event) {

    console.log("Key released: " + event.key);

});

// ========================================
// 6. EVENT TRIGGERS
// ========================================

function triggerMessage() {

    document.getElementById("triggerOutput").innerText =
        "Event Listener Executed Successfully!";

}

const triggerButton = document.getElementById("triggerButton");

triggerButton.addEventListener("click", triggerMessage);

// removeEventListener()

document.getElementById("removeButton")
.addEventListener("click", function() {

    triggerButton.removeEventListener("click", triggerMessage);

    document.getElementById("triggerOutput").innerText =
        "Event Listener Removed!";

});

// click() - Auto Add to Cart

document.getElementById("autoButton")
.addEventListener("click", function() {

    document.querySelector(".food-card button").click();

});

// dispatchEvent() and Custom Event

const cartElement = document.getElementById("cartItems");

document.getElementById("customButton")
.addEventListener("click", function() {

    const event = new CustomEvent("cartUpdated", {
        detail: {
            message: "Cart Updated Successfully!"
        }
    });

    cartElement.dispatchEvent(event);

});

cartElement.addEventListener("cartUpdated", function(event) {

    document.getElementById("triggerOutput").innerText =
        event.detail.message;

});

// ========================================
// 7. POPUP BOXES
// ========================================

function showAlert() {

    alert("Welcome to RGUKT Campus Canteen!");

}

function confirmOrder() {

    let result = confirm("Do you want to place the order?");

    document.getElementById("popupOutput").innerText =
        result ? "Order Confirmed!" : "Order Cancelled!";

}

function getName() {

    let name = prompt("Enter your name:");

    if (name !== null && name.trim() !== "") {

        customerName = name.trim();

        document.getElementById("popupOutput").innerText =
            "Welcome " + customerName + "!";

    } else {

        document.getElementById("popupOutput").innerText =
            "Name not entered.";

    }

}

// ========================================
// 8. SHOPPING CART
// ========================================

function addToCart(name, price) {

    let existingItem = cart.find(item => item.name === name);

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            name: name,
            price: price,
            quantity: 1
        });

    }

    displayCart();

}

// Display Cart

function displayCart() {

    let html = "";

    cart.forEach(function(item, index) {

        let subtotal = item.price * item.quantity;

        html += `
            <div class="cart-row">

                <span>${item.name}</span>

                <span>₹${item.price}</span>

                <button onclick="changeQuantity(${index},-1)">-</button>

                <span>${item.quantity}</span>

                <button onclick="changeQuantity(${index},1)">+</button>

                <span>₹${subtotal}</span>

                <button onclick="removeItem(${index})">Remove</button>

            </div>
        `;

    });

    document.getElementById("cartItems").innerHTML =
        html || "Your cart is empty.";

    calculateBill();

}

// Change Quantity

function changeQuantity(index, value) {

    cart[index].quantity += value;

    if (cart[index].quantity <= 0) {

        cart.splice(index, 1);

    }

    displayCart();

}

// Remove Item

function removeItem(index) {

    cart.splice(index, 1);

    displayCart();

}

// ========================================
// 9. GST AND DISCOUNT
// ========================================

// Function Expression

const calculateGST = function(amount) {

    return amount * gstRate;

};

// Arrow Function

const calculateDiscount = (amount) => amount * 0.10;

// Calculate Bill

function calculateBill() {

    let subtotal = 0;

    cart.forEach(function(item) {

        subtotal += item.price * item.quantity;

    });

    let gst = calculateGST(subtotal);

    let discount = calculateDiscount(subtotal);

    let total = subtotal + gst - discount;

    document.getElementById("subtotal").innerText =
        subtotal.toFixed(2);

    document.getElementById("gst").innerText =
        gst.toFixed(2);

    document.getElementById("discount").innerText =
        discount.toFixed(2);

    document.getElementById("finalTotal").innerText =
        total.toFixed(2);

}

// Clear Cart

function clearCart() {

    cart = [];

    displayCart();

    document.getElementById("orderOutput").innerText =
        "Cart Cleared Successfully!";

}

// ========================================
// 10. PLACE ORDER
// ========================================

function placeOrder() {

    if (cart.length === 0) {

        alert("Please add food items first!");

        return;

    }

    if (!customerName) {

        let name = prompt("Enter your name:");

        if (name === null || name.trim() === "") {

            alert("Please enter your name!");

            return;

        }

        customerName = name.trim();

    }

    let result = confirm(
        "Hello " + customerName +
        "! Do you want to confirm your order?"
    );

    if (result) {

        const orderEvent = new CustomEvent("orderPlaced", {

            detail: {
                orderId: Date.now(),
                status: "Success"
            }

        });

        document.dispatchEvent(orderEvent);

        alert("Order Placed Successfully! Thank you " +
              customerName + "!");

        document.getElementById("orderOutput").innerText =
            "Thank you " + customerName +
            "! Your order was successful.";

        cart = [];

        customerName = "";

        displayCart();

    } else {

        document.getElementById("orderOutput").innerText =
            "Order Cancelled!";

    }

}

// Listen for Order Event

document.addEventListener("orderPlaced", function(event) {

    console.log("Order ID:", event.detail.orderId);
    console.log("Status:", event.detail.status);

});

// ========================================
// 11. FOOD SEARCH
// ========================================

document.getElementById("foodSearch")
.addEventListener("input", function() {

    let searchValue = this.value.toLowerCase();

    let cards = document.querySelectorAll(".food-card");

    cards.forEach(function(card) {

        let foodName = card.querySelector("h3")
        .innerText.toLowerCase();

        card.style.display =
            foodName.includes(searchValue) ? "block" : "none";

    });

});

// ========================================
// 12. WINDOW AND DOCUMENT EVENTS
// ========================================

document.addEventListener("DOMContentLoaded", function() {

    console.log("HTML Document Loaded!");

});

window.addEventListener("load", function() {

    console.log("Application Loaded Successfully!");

});

window.addEventListener("resize", function() {

    console.log("Window Resized!");

});

window.addEventListener("scroll", function() {

    console.log("Page Scrolled!");

});

// ========================================
// 13. IIFE
// ========================================

(function() {

    console.log("Campus Canteen Application Initialized!");

})();