function addieren() {
    const m1 = document.getElementById("zahl1").valueAsNumber;
    const m2 = document.getElementById("zahl2").valueAsNumber;
    const out = document.querySelector("#ergebnis>strong");
    if (isNaN(m1) || isNaN(m2)) {
        out.textContent = "Bitte beide Zahlen eingeben!";
        return;
    }

    out.textContent = `${m1 + m2}`;
}

function subtrahieren() {
    const m1 = document.getElementById("zahl1").valueAsNumber;
    const m2 = document.getElementById("zahl2").valueAsNumber;
    const out = document.querySelector("#ergebnis>strong");
    if (isNaN(m1) || isNaN(m2)) {
        out.textContent = "Bitte beide Zahlen eingeben!";
        return;
    }

    out.textContent = `${m1 - m2}`;
}

function multiplizieren() {
    const m1 = document.getElementById("zahl1").valueAsNumber;
    const m2 = document.getElementById("zahl2").valueAsNumber;
    const out = document.querySelector("#ergebnis>strong");
    if (isNaN(m1) || isNaN(m2)) {
        out.textContent = "Bitte beide Zahlen eingeben!";
        return;
    }

    out.textContent = `${m1 * m2}`;
}

function dividieren() {
    const m1 = document.getElementById("zahl1").valueAsNumber;
    const m2 = document.getElementById("zahl2").valueAsNumber;
    const out = document.querySelector("#ergebnis>strong");
    if (isNaN(m1) || isNaN(m2)) {
        out.textContent = "Bitte beide Zahlen eingeben!";
        return;
    }

    if (m2 === 0) {
        out.textContent = "Fehler: Division durch 0 ist nicht erlaubt!";
        return;
    }

    out.textContent = `${m1 / m2}`;
}