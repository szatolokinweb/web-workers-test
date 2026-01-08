const worker = new Worker("./worker.js");

setInterval(() => {
    worker.postMessage("Give me a number!");
}, 1000);

worker.addEventListener("message", (event) => {
    console.log(`The number from the worker: ${event.data.number}`);
});