// Fetch menu items from JSON and display
async function getMenu() {
  try {
    const response = await fetch("https://raw.githubusercontent.com/saksham-accio/f2_contest_3/main/food.json");
    const data = await response.json();
    const menuDiv = document.getElementById("menu");

    data.forEach(item => {
      const card = document.createElement("div");
      card.classList.add("card");
      card.innerHTML = `
        <img src="${item.imgSrc}" alt="${item.name}">
        <h3>${item.name}</h3>
        <p>$${item.price}</p>
      `;
      menuDiv.appendChild(card);
    });
  } catch (error) {
    console.error("Error fetching menu:", error);
  }
}

// Take Order
function TakeOrder() {
  return new Promise((resolve) => {
    setTimeout(() => {
      const burgers = ["Cheeseburger", "Veggie Burger", "Chicken Burger", "Beef Burger", "Double Patty"];
      let order = [];
      for (let i = 0; i < 3; i++) {
        order.push(burgers[Math.floor(Math.random() * burgers.length)]);
      }
      resolve(order);
    }, 2500);
  });
}

// Order Preparation
function orderPrep() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ order_status: true, paid: false });
    }, 1500);
  });
}

// Payment
function payOrder() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ order_status: true, paid: true });
    }, 1000);
  });
}

// Thank You
function thankyouFnc() {
  alert("Thank you for eating with us today!");
}

// Main flow
async function init() {
  await getMenu();

  const order = await TakeOrder();
  console.log("Order Placed:", order);

  const orderStatus = await orderPrep();
  console.log("Order Status:", orderStatus);

  const payment = await payOrder();
  console.log("Payment Status:", payment);

  if (payment.paid) {
    thankyouFnc();
  }
}
