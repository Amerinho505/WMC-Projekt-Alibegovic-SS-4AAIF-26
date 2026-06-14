
let counter = 0;


document.getElementById("plus").addEventListener("click", () => {
    counter++;
    document.getElementById("counter").textContent = counter;
});

document.getElementById("minus").addEventListener("click", () => {
    counter--;
    document.getElementById("counter").textContent = counter;
});

document.getElementById("reset").addEventListener("click", () => {
    counter = 0;
    document.getElementById("counter").textContent = counter;
});