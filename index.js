// 1️⃣ Menu items
const menu = {
  item1: { id: 1, name: "Pizza", price: 250, category: "Italian" },
  item2: { id: 2, name: "Burger", price: 150, category: "Fast Food" },
  item3: { id: 3, name: "Pasta", price: 200, category: "Italian" },
};

// 2️⃣ Destructure menu item
const { name: foodName, price } = menu.item1;
console.log(`🍕 ${foodName} - ₹${price}`);

// 3️⃣ Add items to cart using spread
let cart = { ...menu.item1 };
cart = { ...cart, ...menu.item2 }; // adding new item
console.log(cart);

// 4️⃣ Rest parameter for multiple items
function calculateBill(...items) {
  return items.reduce((total, item) => total + item.price, 0);
}

// 5️⃣ Template Literals for invoice
const total = calculateBill(menu.item1, menu.item2, menu.item3);
console.log(`
🧾 Order Summary:
------------------------
1. ${menu.item1.name} - ₹${menu.item1.price}
2. ${menu.item2.name} - ₹${menu.item2.price}
3. ${menu.item3.name} - ₹${menu.item3.price}
------------------------
Total: ₹${total}
`);

// 6️⃣ Optional Chaining
const customer = { name: "Aarav", contact: { phone: "9876543210" } };
console.log(customer.contact?.email || "Email not provided");
