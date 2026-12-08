// Форма обратной связи: проверки и отправка повторяют подход лабораторной №8.
document.addEventListener("DOMContentLoaded", function () {
  const openButtons = document.querySelectorAll("[data-open-form]");
  const closeButton = document.getElementById("closeFeedback");
  const popup = document.getElementById("feedbackPopup");
  const form = document.getElementById("feedbackForm");
  const statusMessage = document.getElementById("formStatus");
  const submitButton = form.querySelector(".submit-button");
  const storageKey = "travelWayFeedbackData";
  // Используется адрес Formcarry из лабораторной №8.
  const FORM_URL = "https://formcarry.com/s/fzf0vXdf4fK";
  let animationFrame = null;
  let previousFocus = null;

  function openForm() {
    if (popup.classList.contains("is-open")) return;
    previousFocus = document.activeElement;
    popup.classList.add("is-open");
    popup.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    history.pushState({ feedbackOpen: true }, "", "#feedback");
    animatePopup(true);
    window.setTimeout(function () {
      form.elements.fullname.focus();
    }, 350);
  }

  function closeForm(useHistory) {
    if (!popup.classList.contains("is-open")) return;
    if (useHistory && location.hash === "#feedback") {
      history.back();
      return;
    }
    animatePopup(false);
    popup.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    window.setTimeout(function () {
      popup.classList.remove("is-open");
      if (previousFocus) previousFocus.focus();
    }, 270);
  }

  // RequestAnimationFrame управляет плавным масштабированием и прозрачностью окна.
  function animatePopup(isOpening) {
    if (animationFrame) cancelAnimationFrame(animationFrame);
    const panel = popup.querySelector(".modal-panel");
    const backdrop = popup.querySelector(".modal-backdrop");
    const duration = 260;
    const startTime = performance.now();
    function frame(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = isOpening ? eased : 1 - eased;
      panel.style.opacity = String(value);
      panel.style.transform = "scale(" + (0.88 + 0.12 * value) + ")";
      backdrop.style.opacity = String(value);
      if (progress < 1) {
        animationFrame = requestAnimationFrame(frame);
      } else {
        animationFrame = null;
        if (!isOpening) {
          panel.style.opacity = "";
          panel.style.transform = "";
          backdrop.style.opacity = "";
        }
      }
    }
    animationFrame = requestAnimationFrame(frame);
  }

  openButtons.forEach(function (button) {
    button.addEventListener("click", openForm);
  });
  closeButton.addEventListener("click", function () { closeForm(true); });
  popup.querySelector("[data-close-form]").addEventListener("click", function () { closeForm(true); });
  window.addEventListener("popstate", function () {
    if (popup.classList.contains("is-open")) closeForm(false);
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && popup.classList.contains("is-open")) closeForm(true);
  });

  function getFormData() {
    return {
      fullname: form.elements.fullname.value.trim(),
      email: form.elements.email.value.trim(),
      phone: form.elements.phone.value.trim(),
      organization: form.elements.organization.value.trim(),
      message: form.elements.message.value.trim(),
      consent: form.elements.consent.checked
    };
  }

  function saveFormData() {
    localStorage.setItem(storageKey, JSON.stringify(getFormData()));
  }

  function restoreFormData() {
    const savedData = localStorage.getItem(storageKey);
    if (!savedData) return;
    try {
      const data = JSON.parse(savedData);
      Object.keys(data).forEach(function (key) {
        if (form.elements[key]) {
          if (form.elements[key].type === "checkbox") {
            form.elements[key].checked = Boolean(data[key]);
          } else {
            form.elements[key].value = data[key] || "";
          }
        }
      });
    } catch (error) {
      localStorage.removeItem(storageKey);
    }
  }

  form.addEventListener("input", saveFormData);
  form.addEventListener("change", saveFormData);
  restoreFormData();

  function showError(message) {
    statusMessage.textContent = message;
    statusMessage.style.color = "#b43d3d";
  }

  form.addEventListener("submit", async function (event) {
    event.preventDefault();
    statusMessage.textContent = "";
    const data = getFormData();

    if (!data.consent) {
      showError("Необходимо согласиться на обработку персональных данных.");
      return;
    }
    if (!/^[А-Яа-яЁёA-Za-z]+ [А-Яа-яЁёA-Za-z]+ [А-Яа-яЁёA-Za-z]+$/.test(data.fullname)) {
      showError("Введите ФИО полностью: фамилию, имя и отчество.");
      return;
    }
    if (!/^7\d{10}$/.test(data.phone)) {
      showError("Телефон должен содержать ровно 11 цифр и начинаться с 7.");
      return;
    }
    if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.(ru|com|mail)$/i.test(data.email)) {
      showError("Email должен заканчиваться на .ru, .com или .mail.");
      return;
    }
    if (!/[А-Яа-яЁёA-Za-z]/.test(data.organization)) {
      showError("Название организации должно содержать хотя бы одну букву.");
      return;
    }
    if (!data.message) {
      showError("Напиши сообщение.");
      return;
    }

    submitButton.disabled = true;
    submitButton.innerHTML = 'Отправка... <span class="loading-dot">●</span>';
    try {
      const response = await fetch(FORM_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(data)
      });
      const result = await response.json();
      if (!response.ok || result.code !== 200) throw new Error("Ошибка отправки");
      statusMessage.textContent = "Сообщение успешно отправлено!";
      statusMessage.style.color = "#23805e";
      form.reset();
      localStorage.removeItem(storageKey);
    } catch (error) {
      showError("Ошибка отправки. Попробуйте ещё раз.");
      console.error(error);
    } finally {
      submitButton.disabled = false;
      submitButton.innerHTML = 'Отправить сообщение <span>↗</span>';
    }
  });
});
