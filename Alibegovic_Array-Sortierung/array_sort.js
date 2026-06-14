const a = [23, false, -7n, true, "Vladimir", {age: 11}];

document.getElementById("ausgabeVor").textContent = String(a);
a.sort((x, y) => {

    const typX = typeof x;
    const typY = typeof y;



    if (typX < typY) return -1;
    if (typX > typY) return 1;

   
    if (typX === "boolean") {
        return Number(x) - Number(y);
    }
    if (typX === "number") {
        return x - y;
    }

    if (typX === "bigint") {
        return x < y ? -1 : x > y ? 1 : 0;
    }

    if (typX === "string") {
        return x.localeCompare(y);
    }

    return 0; 
});
document.getElementById("ausgabeNach").textContent = String(a);
console.log(a);