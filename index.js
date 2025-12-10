let pin = "";
    const correctPin = "121107";

    function press(num) {
        if (pin.length < 6) {
            pin += num;
            updateDisplay();
        }

        if (pin.length === 6) {
            checkPin();
        }
    }

    function updateDisplay() {
        document.getElementById("pinDisplay").innerText = "•".repeat(pin.length);
    }

    function clearPin() {
        pin = "";
        updateDisplay();
    }

    function backspace() {
        pin = pin.slice(0, -1);
        updateDisplay();
    }

    function checkPin() {
    if (pin === correctPin) {
        document.body.classList.add("fade-out");

        setTimeout(() => {
            window.location.href = "birthday.html";
        }, 500); // same duration as CSS
    } else {
        wrongAnimation();
        clearPin();
    }
}

    function wrongAnimation() {
        const display = document.getElementById("pinDisplay");
        display.classList.add("shake");

        setTimeout(() => {
            display.classList.remove("shake");
        }, 400);
    }
    
    function reveal() {
    const wordDiv = document.getElementById("word");

    // Fade out
    wordDiv.style.opacity = 0;

    setTimeout(() => {
        // Change text
        wordDiv.innerText = "YOUR BIRTHDAY";
        wordDiv.style.background = "#000000ff"; // optional highlight

        // Fade in
        wordDiv.style.opacity = 1;
    }, 500); // match transition duration
    }