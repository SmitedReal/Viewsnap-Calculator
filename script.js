    const desiredInput = document.getElementById('desired');
    const currentInput = document.getElementById('current');
    const sensitivity = document.getElementById('result');

    function updateSensitivity() {
        if (desiredInput.value === "" || currentInput.value === "") {
            sensitivity.textContent = ""
            return;
        }

        const desired = parseFloat(desiredInput.value);
        const current = parseFloat(currentInput.value);

        if (isNaN(desired) || isNaN(current)) {
            sensitivity.textContent = "no!";
            return;
        }

        const sensitivityValue = Math.abs((current - desired) / 0.022);
        sensitivity.textContent = `Sensitivity: ${sensitivityValue.toFixed(10)}`;
    }

    desiredInput.addEventListener('input', updateSensitivity);
    currentInput.addEventListener('input', updateSensitivity);

    window.addEventListener('load', () => {
        desiredInput.value = "";
        currentInput.value = "";
        sensitivity.textContent = "";
    });