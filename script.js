document.addEventListener("DOMContentLoaded", function () {
  const buttons = document.querySelectorAll(".price-card button");
  const modal = document.getElementById("orderModal");
  const form = document.getElementById("orderForm");

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      const card = button.closest(".price-card");

      const plan = card.querySelector("h3").textContent;
      const price = card.querySelector("h2").textContent;

      document.getElementById("selectedPlan").textContent = plan;
      document.getElementById("selectedPrice").textContent = price;

      modal.classList.add("active");
    });
  });

  window.closeOrder = function () {
    modal.classList.remove("active");
  };

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();

    const plan = document.getElementById("selectedPlan").textContent;
    const price = document.getElementById("selectedPrice").textContent;

    if (name === "" || phone === "") {
      alert("Заполните все поля!");
      return;
    }

    const message =
      "Здравствуйте! Хочу оформить абонемент.\n" +
      "Имя: " +
      name +
      "\n" +
      "Телефон: " +
      phone +
      "\n" +
      "Абонемент: " +
      plan +
      "\n" +
      "Цена: " +
      price;

    const telegramUsername = "YOUR_TELEGRAM";

    const url =
      "https://t.me/" +
      telegramUsername +
      "?text=" +
      encodeURIComponent(message);

    window.open(url, "_blank");
  });
});
