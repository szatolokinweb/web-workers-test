// heavy calculations
function createNumber() {
    let num = 0;

    for (let i = 0; i < 500000000; i++) {
        num += i;
    }

    return num;
}

self.addEventListener("message", () => {
    const number = createNumber();

    self.postMessage({
        number,
    });
});