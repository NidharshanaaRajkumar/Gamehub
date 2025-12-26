let targetColor;
let colors = [];
const numOptions = 6;

const colorOptionsContainer = document.getElementById('color-options');
const colorTargetElement = document.getElementById('color-target');
const messageElement = document.getElementById('color-message');

function getRandomColor() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
}

function newColorGame() {
    colors = [];
    for (let i = 0; i < numOptions; i++) {
        colors.push(getRandomColor());
    }
    targetColor = colors[Math.floor(Math.random() * numOptions)];
    colorTargetElement.textContent = targetColor;

    colorOptionsContainer.innerHTML = '';
    colors.forEach(color => {
        const colorBox = document.createElement('div');
        colorBox.className = 'color-box';
        colorBox.style.backgroundColor = color;
        colorBox.addEventListener('click', () => checkGuess(color));
        colorOptionsContainer.appendChild(colorBox);
    });

    messageElement.textContent = '';
}

function checkGuess(guess) {
    if (guess === targetColor) {
        messageElement.textContent = 'Correct! You win!';
        messageElement.style.color = 'green';
        // Change all boxes to the correct color
        Array.from(colorOptionsContainer.children).forEach(box => {
            box.style.backgroundColor = targetColor;
        });
    } else {
        messageElement.textContent = 'Wrong! Try again.';
        messageElement.style.color = 'red';
    }
}