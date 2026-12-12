function wait(ms) {
    return new Promise((resolve, reject) => {
        setTimeout(resolve, ms);
    });
}

/*
wait(1000)
    .then(() => {
        console.log("Ready...");
        return wait(1000);
    })
    .then(() => {
        console.log("Set...");
        return wait(1000);
    })
    .then(() => {
        console.log("Go!");
    })
    .catch(err => console.log(err.message));

const p = wait(1000);
console.log(p);
*/

function falseStart() {
    return new Promise((resolve, reject) => {
        setTimeout(() => reject(new Error("False start!")), 500);
    });
}

async function countdown() {
    try {
        await wait(1000);
        console.log("Ready...");
        await wait(1000);
        console.log("Set...");
        await wait(1000);
        await falseStart();
        console.log("GO!!!");
    } catch (err) {
        console.log("Race stopped: " + err.message);
    } finally {
        console.log("Everyone back to the start");
    }
}

countdown();
console.log("Waiting for race to start...");

