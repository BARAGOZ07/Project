// Демонстрационный поиск билетов. Реального бронирования пока нет.
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("bookingForm");
  const from = document.getElementById("fromCity");
  const to = document.getElementById("toCity");
  const depart = document.getElementById("departDate");
  const back = document.getElementById("returnDate");
  const results = document.getElementById("searchResults");
  const swap = document.getElementById("swapCities");
  const returnField = document.querySelector(".return-field");
  const tripButtons = document.querySelectorAll(".trip-option");

  let tripType = "round";

  tripButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      tripButtons.forEach(function (item) { item.classList.remove("active"); });
      button.classList.add("active");
      tripType = button.dataset.trip;
      returnField.style.display = tripType === "oneway" ? "none" : "flex";
      back.required = tripType === "round";
    });
  });

  swap.addEventListener("click", function () {
    const current = from.value;
    from.value = to.value;
    to.value = current;
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const origin = from.value.trim();
    const destination = to.value.trim();

    if (!origin || !destination) {
      results.innerHTML = '<p class="form-status">Укажи город отправления и назначения.</p>';
      return;
    }
    if (origin.toLowerCase() === destination.toLowerCase()) {
      results.innerHTML = '<p class="form-status">Города отправления и назначения должны различаться.</p>';
      return;
    }
    if (!depart.value || (tripType === "round" && !back.value)) {
      results.innerHTML = '<p class="form-status">Выбери даты поездки.</p>';
      return;
    }
    if (tripType === "round" && back.value < depart.value) {
      results.innerHTML = '<p class="form-status">Дата возвращения не может быть раньше даты вылета.</p>';
      return;
    }

    const passengers = Number(document.getElementById("passengers").value);
    const flightClass = document.getElementById("flightClass").value;
    const basePrices = { "Париж": 15000, "Рим": 18000, "Токио": 35000, "Стамбул": 12000, "Барселона": 21000, "Лондон": 19000, "Прага": 14000, "Берлин": 13000 };
    const base = basePrices[destination] || 16000;
    const classMultiplier = flightClass === "Бизнес" ? 2.8 : (flightClass === "Комфорт" ? 1.5 : 1);
    const total = Math.round(base * passengers * classMultiplier);
    const dateText = tripType === "round" ? depart.value + " — " + back.value : depart.value;

    results.innerHTML = '<article class="result-card"><div><strong>' +
      escapeHTML(origin) + ' <span aria-hidden="true">→</span> ' + escapeHTML(destination) +
      '</strong><small>' + dateText + ' · ' + passengers + ' пассажир(а) · ' +
      escapeHTML(flightClass) + '</small></div><div class="result-price">от ' +
      total.toLocaleString("ru-RU") + ' ₽<small>демо-предложение</small></div></article>';
    results.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });

  function escapeHTML(value) {
    return value.replace(/[&<>"']/g, function (char) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[char];
    });
  }

  document.querySelectorAll(".choose-offer").forEach(function (button) {
    button.addEventListener("click", function () {
      from.value = button.dataset.from;
      to.value = button.dataset.to;
      document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
      to.focus({ preventScroll: true });
    });
  });
});
