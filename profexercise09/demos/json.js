const fs = require("fs/promises");
const path = require("path");

async function main() {
    const filepath = path.join(__dirname, "..", "..", "package.json");
    const text = await fs.readFile(filepath, "utf8");

    // Part 2: parse package.json
    console.log(typeof text);
    const pkg = JSON.parse(text);
    console.log(typeof pkg);

    for (const name in pkg.scripts) {
        console.log(`${name}: ${pkg.scripts[name]}`);
    }

    // Part 3: what survives JSON.stringify()?
    const guest = {
        name: "Bob",
        favFoods: ["Pizza", "Tacos"],
        nickname: undefined,
        joined: new Date(),
        greet() { return "Hi!"; }
    };
    console.log(JSON.stringify(guest));
    console.log(JSON.stringify(guest, null, 2));

    try {
        JSON.parse("{ name: 'Bob' }");
    } catch (err) {
        console.log(err.name, err.message);
    }

    try {
        await fs.readFile(path.join(__dirname, "nope.txt"), "utf8");
    } catch (err) {
        console.log(err.code);
    }
}

main();
