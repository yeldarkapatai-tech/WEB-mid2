const form=document.querySelector("#request-form");
const success=document.querySelector("#form-success");
const fields=[
    form.elements.name,
    form.elements.phone,
    form.elements.email,
    form.elements.date,
    form.elements.guests,
];
const requiredMessages={
    name:"Пожалуйста, введите имя.",
    phone:"Пожалуйста, введите телефон.",
    email:"Пожалуйста, введите e-mail.",
    date:"Выберите дату поездки.",
    guests:"Укажите количество человек.",
};

function checkCustomRules(field){
    field.setCustomValidity("");
    if(field.name==="name"&&field.value.trim()===""){
        field.setCustomValidity(requiredMessages.name);
    }

    const today=new Date().toISOString().slice(0,10);
    if(field.name==="date"&&field.value!==""&&field.value<today){
        field.setCustomValidity("Выберите дату,начиная с сегодняшней");
    }
}

function messageFor(field){
    const v = field.validity;
    if (v.valid) return "";
    if (v.valueMissing) return requiredMessages[field.name];
    if (v.typeMismatch) return "Введите e-mail вида name@mail.kz.";
    if (v.patternMismatch) return "Введите телефон в формате +7 700 000 00 00.";
    if (v.tooShort) return `Минимум ${field.minLength} символа.`;
    if (v.rangeUnderflow || v.rangeOverflow) return "Укажите от 1 до 10 человек.";
    return field.validationMessage;
}

function showError(field, message) {
    const error=document.querySelector(`#${field.id}-error`);
    error.textContent = message;
    if (message === "") {
        field.classList.remove("invalid");
    } else {
        field.classList.add("invalid");
    }
}

function validateField(field){
    checkCustomRules(field);
    showError(field, messageFor(field));
}

fields.forEach((field)=>{
    field.addEventListener("blur", ()=>validateField(field));
    field.addEventListener("input", ()=>{
        success.classList.add("hidden");
        const error=document.querySelector(`#${field.id}-error`);
        if(error.textContent!==""){
            validateField(field);
        }
    });
});

form.addEventListener("submit", (event)=>{
    event.preventDefault();
    fields.forEach(validateField);
    if(!form.checkValidity()){
        success.classList.add("hidden");
        form.querySelector(".invalid").focus();
        return;
    }

    success.classList.remove("hidden");
    form.reset();
    fields.forEach((field) => showError(field, ""));
    updateCounter();
});

const wishes=document.querySelector("#wishes");
const counter=document.querySelector("#wishes-counter");
const maxLength=300;
const warn=250;
function updateCounter(){
    const length=wishes.value.length;
    counter.textContent = length+"/"+maxLength;
    if(length>=warn){
        counter.classList.add("red");
    }else{
        counter.classList.remove("red");
    }
}
wishes.addEventListener("input", updateCounter);