
const servingsInput = document.getElementById('servings');
servingsInput.addEventListener('input', function() {
    let count = parseFloat(servingsInput.value);
    if (isNaN(count) || count < 0) {
        count = 0;
    }

    document.getElementById('bread').innerText = (4 / 2) * count;
    document.getElementById('tomatoes').innerText = (3 / 2) * count;
    document.getElementById('basil').innerText = (6 / 2) * count;

    document.getElementById('pasta').innerText = (200 / 2) * count;
    document.getElementById('sauce').innerText = (150 / 2) * count;
    document.getElementById('garlic').innerText = (2 / 2) * count;

    document.getElementById('chocolate').innerText = (100 / 2) * count;
    document.getElementById('cream').innerText = (150 / 2) * count;
    document.getElementById('sugar').innerText = (1 / 2) * count;
});