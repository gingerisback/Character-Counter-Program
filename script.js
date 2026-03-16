const textingInput = document.getElementById("input");
const currentCounting = document.getElementById("currentCounting");
const progressBar = document.getElementById("progressFilled");
const dangerPopup = document.getElementById("dangerPopup");

const maxLength = parseInt(textingInput.getAttribute("maxlength"));

textingInput.addEventListener("input", () => {
    const currentLength = textingInput.value.length;
    const percentage = (currentLength / maxLength) * 100;

    currentCounting.textContent = currentLength;
    progressBar.style.width = `${percentage}%`;

    currentCounting.classList.remove("warning", "danger");
    progressBar.classList.remove("warning", "danger");
    textingInput.classList.remove("shake");
    dangerPopup.style.display = "none"; 

    if (percentage >= 80 && percentage < 100) {
        currentCounting.classList.add("warning");
        progressBar.classList.add("warning");
    }

    if (percentage >= 100) {
        currentCounting.classList.add("danger");
        progressBar.classList.add("danger");

        dangerPopup.style.display = "block";
        textingInput.classList.add("shake");
    }
});