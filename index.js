const express = require("express");
const path = require("path");

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

/* ================= STATIC FILES ================= */
app.use("/js", express.static(path.join(__dirname, "js")));
app.use(express.static(path.join(__dirname, "public")));
app.use("/views", express.static(path.join(__dirname, "views")));

/* ================= TEMP USER STORAGE ================= */
let users = []; // in-memory users (no DB yet)

/* ================= HOME (DASHBOARD UI) ================= */
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "home.html"));
});

/* ================= AUTH (LOGIN / REGISTER) ================= */
app.get("/login", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "login.html"));
});

app.get("/register", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "register.html"));
});

app.post("/register", (req, res) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.json({ success: false, message: "All fields are required" });
    }

    const exists = users.find(u => u.email === email);
    if (exists) {
        return res.json({ success: false, message: "User already exists" });
    }

    users.push({ name, email, password });
    res.json({ success: true });
});

app.post("/login", (req, res) => {
    const { email, password } = req.body;

    const user = users.find(
        u => u.email === email && u.password === password
    );

    if (!user) {
        return res.json({ success: false, message: "Invalid credentials" });
    }

    res.json({ success: true });
});

/* ================= LUCKY NUMBER GAME ================= */
let luckyNumber = Math.floor(Math.random() * 10) + 1;
let attempts = 0;
const maxAttempts = 3;

function resetLuckyNumber() {
    luckyNumber = Math.floor(Math.random() * 10) + 1;
    attempts = 0;
}

app.get("/lucky-number", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "lucky-number.html"));
});

app.post("/lucky-number/guess", (req, res) => {
    const { name, guess } = req.body;

    if (!name || !name.trim()) {
        return res.json({ message: "Enter your name" });
    }

    if (attempts >= maxAttempts) {
        return res.json({ message: "No attempts left" });
    }

    attempts++;

    if (parseInt(guess) === luckyNumber) {
        return res.json({
            message: `🎉 Congrats ${name}, you won!`,
            attempts
        });
    }

    if (attempts === maxAttempts) {
        return res.json({
            message: `❌ Game Over! Number was ${luckyNumber}`
        });
    }

    res.json({
        message: `Wrong guess! Attempts left: ${maxAttempts - attempts}`
    });
});

app.post("/lucky-number/reset", (req, res) => {
    resetLuckyNumber();
    res.json({ message: "Game reset" });
});

/* ================= COLOR GAME ================= */
app.get("/color-game", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "color-game.html"));
});

/* ================= TYPING GAME ================= */
const words = ["Java", "Python", "Node", "React", "Spring"];
let wordIndex = 0;
let correctWords = [];
let typingMessage = "";

setInterval(() => {
    wordIndex = (wordIndex + 1) % words.length;
    typingMessage = "";
}, 5000);

app.get("/typing-game", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "typing-game.html"));
});

app.get("/typing-game/current-word", (req, res) => {
    res.json({
        word: words[wordIndex],
        message: typingMessage,
        correctWords
    });
});

app.post("/typing-game/type", (req, res) => {
    const { input } = req.body;

    if (input && input.toLowerCase() === words[wordIndex].toLowerCase()) {
        typingMessage = "✅ Great Skill!";
        if (!correctWords.includes(words[wordIndex])) {
            correctWords.push(words[wordIndex]);
        }
    } else {
        typingMessage = "";
    }

    res.json({
        message: typingMessage,
        correctWords
    });
});

/* ================= MEMORY GAME ================= */
let memoryCards = [];
let firstCardIndex = null;
let lockBoard = false;

function initMemoryGame() {
    const values = ["A","A","B","B","C","C","D","D"];
    memoryCards = values
        .sort(() => Math.random() - 0.5)
        .map(v => ({
            value: v,
            open: false,
            matched: false
        }));
    firstCardIndex = null;
    lockBoard = false;
}

function checkWin() {
    return memoryCards.every(card => card.matched);
}

app.get("/memory-game", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "memory-game.html"));
});

app.get("/memory-game/start", (req, res) => {
    initMemoryGame();
    res.json({ cards: memoryCards });
});

app.post("/memory-game/flip", (req, res) => {
    const { index } = req.body;

    if (
        lockBoard ||
        memoryCards[index].open ||
        memoryCards[index].matched
    ) {
        return res.json({ cards: memoryCards, lock: lockBoard });
    }

    memoryCards[index].open = true;

    if (firstCardIndex === null) {
        firstCardIndex = index;
        return res.json({ cards: memoryCards, lock: false });
    }

    const first = memoryCards[firstCardIndex];
    const second = memoryCards[index];

    if (first.value === second.value) {
        first.matched = second.matched = true;
        firstCardIndex = null;

        return res.json({
            cards: memoryCards,
            lock: false,
            match: true,
            win: checkWin()
        });
    }

    lockBoard = true;

    setTimeout(() => {
        first.open = false;
        second.open = false;
        firstCardIndex = null;
        lockBoard = false;
    }, 1000);

    res.json({
        cards: memoryCards,
        lock: true
    });
});

/* ================= SERVER ================= */
app.listen(PORT, () => {
    console.log(`🚀 Gamehub running at http://localhost:${PORT}`);
});
