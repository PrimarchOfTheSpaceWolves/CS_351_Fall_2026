const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

let guests = [
    { id: 1, name: "Bob", favFoods: ["pizza", "ice cream"]},
    { id: 2, name: "Susan", favFoods: ["pasta", "gelato"]}
]
let nextId = 3;

app.use(express.static(path.join(__dirname, "public"), { extensions: ["html"] }));
app.use(express.json());
app.use(express.urlencoded())

app.get("/api/guests", (req,res) => {
    res.json(guests);
});

app.get("/api/guests/:id", (req,res) => {
    const id = Number(req.params.id);
    const guest = guests.find(g => g.id === id);
    if(!guest) {
        res.status(404).json({ error: "Guest not found!" });        
    }
    else {
        res.json(guest);
    }
});

app.listen(PORT, () => {
    console.log(`Server at http://localhost:${PORT}...`);
})
