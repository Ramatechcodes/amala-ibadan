async function loadOrders() {
  const res = await fetch("/api/orders");
  const orders = await res.json();

  const container = document.getElementById("orders");

  if (orders.length === 0) {
    container.innerHTML = "<p>No orders yet.</p>";
    return;
  }

  container.innerHTML = orders.map(order => `
    <div class="order-card">
      <h3>${order.name}</h3>
      <p>📞 ${order.phone}</p>
      <p>📍 ${order.address}</p>
      <p>💰 Total: ₦${order.total}</p>
      <p>🕒 ${new Date(order.createdAt).toLocaleString()}</p>

      <ul class="order-items">
        ${order.items.map(i => `<li>${i.name} - ₦${i.price}</li>`).join("")}
      </ul>
    </div>
  `).join("");
}

loadOrders();
