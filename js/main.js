// Общие настройки и небольшие действия страницы.
document.addEventListener("DOMContentLoaded", function () {
  const today = new Date();
  const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
    .toISOString().split("T")[0];
  const depart = document.getElementById("departDate");
  const back = document.getElementById("returnDate");
  depart.min = localToday;
  back.min = localToday;
  depart.value = localToday;

  depart.addEventListener("change", function () {
    back.min = depart.value;
    if (back.value && back.value < depart.value) {
      back.value = depart.value;
    }
  });
});
