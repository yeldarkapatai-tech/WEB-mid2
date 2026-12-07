// R4: проверяем контактные данные и число путешественников без отправки формы на сервер.
const contactForm = document.querySelector(".contacts-special-form");
const nameField = document.querySelector("#name");
const contactField = document.querySelector("#contact");
const guestsField = document.querySelector("#guests");
const wishesField = document.querySelector("#wishes");
const successMessage = document.querySelector("#form-success");
const wishesCounter = document.querySelector("#wishes-count");

function setFieldError(field, message) {
    const errorElement = document.querySelector(`#${field.id}-error`);
    errorElement.textContent = message;
    field.setAttribute("aria-invalid", String(message.length > 0));
}

function isValidContact(value) {
    const trimmedValue = value.trim();
    const digits = trimmedValue.replace(/\D/g, "");
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedValue);
    const isPhone = /^[+]?[0-9\s()-]+$/.test(trimmedValue)
        && digits.length >= 7
        && digits.length <= 15;
    const isTelegram = /^@[A-Za-z0-9_]{5,32}$/.test(trimmedValue);
    return isEmail || isPhone || isTelegram;
}

function validateForm() {
    let isValid = true;

    if (nameField.value.trim() === "") {
        setFieldError(nameField, "Пожалуйста, укажите ваше имя.");
        isValid = false;
    } else {
        setFieldError(nameField, "");
    }

    if (!isValidContact(contactField.value)) {
        setFieldError(contactField, "Введите корректный e-mail, телефон или Telegram.");
        isValid = false;
    } else {
        setFieldError(contactField, "");
    }

    const guests = Number(guestsField.value);
    if (!Number.isInteger(guests) || guests < 1 || guests > 10) {
        setFieldError(guestsField, "Укажите от 1 до 10 путешественников.");
        isValid = false;
    } else {
        setFieldError(guestsField, "");
    }

    return isValid;
}

contactForm.addEventListener("input", (event) => {
    const field = event.target;
    if (field.matches("#name, #contact, #guests")) {
        setFieldError(field, "");
    }

    if (field === wishesField) {
        const length = wishesField.value.length;
        wishesCounter.textContent = `${length} / 300`;
        wishesCounter.classList.toggle("near-limit", length >= 270);
    }
});

contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    successMessage.textContent = "";

    if (!validateForm()) {
        contactForm.querySelector('[aria-invalid="true"]').focus();
        return;
    }

    contactForm.reset();
    wishesCounter.textContent = "0 / 300";
    wishesCounter.classList.remove("near-limit");
    successMessage.textContent = "Спасибо! Заявка заполнена корректно. Мы скоро свяжемся с вами.";
});
