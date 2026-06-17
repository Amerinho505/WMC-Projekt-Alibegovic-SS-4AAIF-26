const API = "https://api.octagon-api.com";

let fighters = {};
let rankings = [];

// =====================
// Navbar
// =====================

const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

if (navToggle && navLinks) {
    navToggle.onclick = () => {
        navLinks.classList.toggle("open");
    };
}

// =====================
// Event Listener
// =====================

const reloadBtn = document.getElementById("reloadBtn");
if (reloadBtn) {
    reloadBtn.onclick = showRankings;
}

const divisionBtn = document.getElementById("loadDivisionBtn");
if (divisionBtn) {
    divisionBtn.onclick = loadDivision;
}

const fighterSearch = document.getElementById("fighterSearch");
if (fighterSearch) {
    fighterSearch.addEventListener("input", function () {
        showFighters(this.value);
    });
}

// =====================
// API
// =====================

async function getData(url) {
    const response = await fetch(API + url);
    return await response.json();
}

async function loadData() {

    const apiStatus = document.getElementById("apiStatus");

    if (apiStatus) {
        apiStatus.textContent = "Lädt...";
    }

    try {

        rankings = await getData("/rankings");
        fighters = await getData("/fighters");

        if (apiStatus) {
            apiStatus.textContent = "Online";
        }

        showStats();
        showRankings();
        showFighters();
        loadDivisionSelect();

        const paperSaved =
            document.getElementById("paperSaved");

        if (paperSaved) {
            paperSaved.textContent =
                Object.keys(fighters).length;
        }

    } catch (error) {

        if (apiStatus) {
            apiStatus.textContent = "Fehler";
        }

        console.log(error);
    }
}

// =====================
// Dashboard
// =====================

function showStats() {

    if (!Object.keys(fighters).length) return;

    const fighterArray = Object.values(fighters);

    const fightersCount =
        document.getElementById("fightersCount");

    const rankingsCount =
        document.getElementById("rankingsCount");

    const divisionCount =
        document.getElementById("divisionCount");

    const activeCount =
        document.getElementById("activeCount");

    if (fightersCount)
        fightersCount.textContent = fighterArray.length;

    if (rankingsCount)
        rankingsCount.textContent = rankings.length;

    if (divisionCount)
        divisionCount.textContent = rankings.length;

    let active = 0;

    fighterArray.forEach(f => {

        if (
            f.status &&
            f.status.toLowerCase() === "active"
        ) {
            active++;
        }

    });

    if (activeCount)
        activeCount.textContent = active;
}

// =====================
// Zufällige Fighter
// =====================

function showRankings() {

    const rankingsGrid =
        document.getElementById("rankingsGrid");

    if (!rankingsGrid) return;

    const fighterArray =
        Object.values(fighters);

    let html = "";

    fighterArray
        .sort(() => Math.random() - 0.5)
        .slice(0, 8)
        .forEach(fighter => {

            html += `
                <article class="ranking-card">

                    <h3>${fighter.name}</h3>

                    <p>
                        Division:
                        <span class="champion">
                            ${fighter.category || "Unbekannt"}
                        </span>
                    </p>

                    <p>
                        Record:
                        ${fighter.wins}-${fighter.losses}-${fighter.draws}
                    </p>

                </article>
            `;
        });

    rankingsGrid.innerHTML = html;
}

// =====================
// Fighter Suche
// =====================

function showFighters(search = "") {

    const fighterList =
        document.getElementById("fighterList");

    if (!fighterList) return;

    let html = "";

    Object.entries(fighters)

        .filter(([id, fighter]) =>
            fighter.name
                .toLowerCase()
                .includes(search.toLowerCase())
        )

        .slice(0, 80)

        .forEach(([id, fighter]) => {

            html += `
                <button class="fighter-row"
                    onclick="showFighter('${id}')">

                    <span>
                        <strong>${fighter.name}</strong><br>
                        <small>${fighter.category || ""}</small>
                    </span>

                    <small>
                        ${fighter.wins}-${fighter.losses}-${fighter.draws}
                    </small>

                </button>
            `;
        });

    fighterList.innerHTML = html;
}

// =====================
// Fighter Details
// =====================

function showFighter(id) {

    const fighter = fighters[id];

    // Local Storage
    localStorage.setItem(
        "lastFighter",
        fighter.name
    );

    const fighterDetail =
        document.getElementById("fighterDetail");

    if (!fighterDetail) return;

    fighterDetail.innerHTML = `

        <div class="fighter-profile">

            <img src="${fighter.imgUrl || ""}"
                onerror="this.style.display='none'">

            <div>

                <p class="eyebrow">
                    ${fighter.category || ""}
                </p>

                <h2>${fighter.name}</h2>

                <p class="muted">
                    ${fighter.nickname || "Kein Nickname"}
                </p>

                <div class="record">
                    <span>${fighter.wins} W</span>
                    <span>${fighter.losses} L</span>
                    <span>${fighter.draws} D</span>
                </div>

            </div>

        </div>

        <div class="info-grid">

            <div>
                <small>Status</small>
                ${fighter.status || "-"}
            </div>

            <div>
                <small>Alter</small>
                ${fighter.age || "-"}
            </div>

            <div>
                <small>Größe</small>
                ${fighter.height || "-"}
            </div>

            <div>
                <small>Gewicht</small>
                ${fighter.weight || "-"}
            </div>

            <div>
                <small>Style</small>
                ${fighter.fightingStyle || "-"}
            </div>

            <div>
                <small>Debüt</small>
                ${fighter.octagonDebut || "-"}
            </div>

            <div>
                <small>Geburtsort</small>
                ${fighter.placeOfBirth || "-"}
            </div>

            <div>
                <small>Trainiert bei</small>
                ${fighter.trainsAt || "-"}
            </div>

        </div>
    `;
}

// =====================
// Divisionen
// =====================

function loadDivisionSelect() {

    const select =
        document.getElementById("divisionSelect");

    if (!select) return;

    let html =
        `<option value="">Division auswählen...</option>`;

    rankings.forEach(rank => {

        html += `
            <option value="${rank.id}">
                ${rank.categoryName}
            </option>
        `;
    });

    select.innerHTML = html;
}

async function loadDivision() {

    const select =
        document.getElementById("divisionSelect");

    const result =
        document.getElementById("divisionResult");

    if (!select || !result) return;

    const id = select.value;

    if (!id) return;

    const division =
        await getData("/division/" + id);

    result.innerHTML = `
        <p class="eyebrow">${division.id}</p>

        <h2>${division.categoryName}</h2>

        <p>
            Champion:
            <span class="champion">
                ${division.champion?.championName || "Unbekannt"}
            </span>
        </p>
    `;
}

// =====================
// About Seite
// =====================

const lastFighterElement =
    document.getElementById("lastFighter");

if (lastFighterElement) {

    lastFighterElement.textContent =
        localStorage.getItem("lastFighter")
        || "Kein Fighter ausgewählt";
}

// =====================
// Sustainability Seite
// =====================

const saveBtn =
    document.getElementById("saveBtn");

const usageCounter =
    document.getElementById("usageCounter");

const savedPages =
    document.getElementById("savedPages");

if (saveBtn && usageCounter && savedPages) {

    let counter =
        Number(
            localStorage.getItem("usageCounter")
        ) || 0;

    usageCounter.textContent = counter;
    savedPages.textContent = counter * 5;

    saveBtn.onclick = () => {

        counter++;

        localStorage.setItem(
            "usageCounter",
            counter
        );

        usageCounter.textContent = counter;
        savedPages.textContent = counter * 5;
    };
}

// =====================
// Start
// =====================

if (document.getElementById("apiStatus")) {
    loadData();
}