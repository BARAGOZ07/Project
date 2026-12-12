document.addEventListener("DOMContentLoaded", function () {
    const modal = document.getElementById("contactModal");
    const openButtons = document.querySelectorAll("[data-open-form]");
    const closeButtons = document.querySelectorAll("[data-close-form]");
    const form = document.getElementById("contactForm");

    function openModal() {
        modal.classList.add("active");
        document.body.style.overflow = "hidden";
    }

    function closeModal() {
        modal.classList.remove("active");
        document.body.style.overflow = "";
    }

    openButtons.forEach(function (button) {
        button.addEventListener("click", openModal);
    });

    closeButtons.forEach(function (button) {
        button.addEventListener("click", closeModal);
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            closeModal();
        }
    });

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const status = document.getElementById("contactStatus");

        status.textContent = "Форма заполнена. Отправка пока не настроена.";
        status.style.marginTop = "15px";
    });
});
