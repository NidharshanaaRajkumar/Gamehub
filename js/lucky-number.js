async function guessLuckyNumber() {
    const name = document.getElementById('lucky-name').value;
    const guess = document.getElementById('lucky-guess').value;
    const response = await fetch('/lucky-number/guess', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, guess })
    });
    const data = await response.json();
    document.getElementById('lucky-message').innerText = data.message;
}

async function resetLuckyNumber() {
    const response = await fetch('/lucky-number/reset', { method: 'POST' });
    const data = await response.json();
    document.getElementById('lucky-message').innerText = data.message;
    document.getElementById('lucky-guess').value = '';
}
