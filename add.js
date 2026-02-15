const container = document.getElementById("otpContainer");
const button = document.getElementById("refreshBtn");

function generateOTP() {
    container.innerHTML = "";

    for (let i = 0; i < 4; i++) {
        const randomNumber = Math.floor(Math.random() * 10);

        const box = document.createElement("div");
        box.classList.add("otp-box");
        box.textContent = randomNumber;

        // делаем фокусируемым
        box.setAttribute("tabindex", "0");

        container.appendChild(box);
    }
}

button.addEventListener("click", generateOTP);

// первый запуск при загрузке
generateOTP();