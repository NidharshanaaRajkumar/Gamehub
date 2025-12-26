async function updateTypingGame() {
    const response = await fetch('/typing-game/current-word');
    const data = await response.json();
    document.getElementById('typing-word').innerText = data.word;
    document.getElementById('typing-message').innerText = data.message;
    document.getElementById('typing-correct').innerText = data.correctWords.join(', ');
}

async function typeWord() {
    const input = document.getElementById('typing-input').value;
    const response = await fetch('/typing-game/type', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ input })
    });
    const data = await response.json();
    document.getElementById('typing-message').innerText = data.message;
    document.getElementById('typing-correct').innerText = data.correctWords.join(', ');
}

// Initial load
(async () => {
    setInterval(updateTypingGame, 1000);
})();