const express = require("express");
const path = require("path");
const fs = require("fs/promises");

const app = express();
const PORT = 3000;

const DATA_FILE = path.join(__dirname, "data", "guests.json");

let guests = [];
let nextId = 1;

async function saveGuests() {
    await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
    await fs.writeFile(DATA_FILE, JSON.stringify(guests, null, 2));
}

async function loadGuests() {
    try {
        const text = await fs.readFile(DATA_FILE, "utf8");
        return JSON.parse(text);
    } catch (err) {
        if (err.code === "ENOENT") {
            return [];
        }
        throw err;
    }
}

function validateGuest(body) {
    if (!body || typeof body.name !== "string") {
        return "name is required";
    }
    const name = body.name.trim();
    if (name.length === 0 || name.length > 50) {
        return "name must be 1 to 50 characters";
    }
    if (!Array.isArray(body.favFoods)) {
        return "favFoods must be an array";
    }
    if (body.favFoods.length > 5) {
        return "favFoods can have at most 5 items";
    }
    for (const food of body.favFoods) {
        if (typeof food !== "string") {
            return "each favorite food must be a string";
        }
    }
    return null;
}

app.use(express.json());
app.use(express.urlencoded());
app.use(express.static(path.join(__dirname, "public"), { extensions: ["html"] }));

app.get("/api/guests", (req, res) => {
    const food = req.query.food;
    if (typeof food !== "string" || food.trim() === "") {
        res.json(guests);
        return;
    }

    const wanted = food.trim().toLowerCase();
    const matches = guests.filter(g =>
        g.favFoods.join(",").toLowerCase().includes(wanted)
    );
    res.json(matches);
});

app.get("/api/guests/:id", (req, res) => {
    const id = Number(req.params.id);
    const guest = guests.find(g => g.id === id);
    if (!guest) {
        res.status(404).json({ error: "Guest not found!" });
    }
    else {
        res.json(guest);
    }
});

app.post("/api/guests", async (req, res) => {
    const message = validateGuest(req.body);
    if (message) {
        res.status(400).json({ error: message });
        return;
    }

    const guest = {
        id: nextId++,
        name: req.body.name.trim(),
        favFoods: req.body.favFoods
            .map(f => f.trim())
            .filter(f => f !== "")
    };
    guests.push(guest);
    await saveGuests();
    res.status(201).json(guest);
});

app.delete("/api/guests/:id", async (req, res) => {
    const id = Number(req.params.id);
    const gIndex = guests.findIndex(g => g.id === id);
    if (gIndex === -1) {
        res.status(404).json({ error: "Guest not found!" });
        return;
    }

    guests.splice(gIndex, 1);
    await saveGuests();
    res.status(204).end();
});

app.use((req, res) => {
    res.status(404).json({ error: "Not found" });
});

app.use((err, req, res, next) => {
    console.error(err);
    const status = err.status || 500;
    const message = status >= 500 ? "Server error" : err.message;
    res.status(status).json({ error: message });
});

async function start() {
    guests = await loadGuests();
    for (const guest of guests) {
        if (guest.id >= nextId) {
            nextId = guest.id + 1;
        }
    }

    app.listen(PORT, () => {
        console.log(`Server at http://localhost:${PORT}...`);
    });
}

start();
