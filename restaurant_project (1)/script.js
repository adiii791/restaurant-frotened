let total = 0;

function addToOrder(item, price) {
    const orderList = document.getElementById("order-list");
    const li = document.createElement("li");
    li.textContent = item + " - ₹" + price;
    orderList.appendChild(li);

    total += price;
    document.getElementById("total").textContent = "Total: ₹" + total;
}

function clearOrder() {
    document.getElementById("order-list").innerHTML = "";
    total = 0;
    document.getElementById("total").textContent = "Total: ₹0";
}