
// ===================================
// CLOSETLY - DIGITAL WARDROBE PLANNER
// ===================================

// GET ELEMENTS
const $ = id => document.getElementById(id);

// LOAD DATA FROM LOCAL STORAGE
function getData(key) {
    try {
        return JSON.parse(localStorage.getItem(key)) || [];
    } catch {
        return [];
    }
}

let clothes = getData("closetClothes");
let outfits = getData("closetOutfits");

let selectedItems = new Set();

let schedules = JSON.parse(
    localStorage.getItem("closetSchedules") || "{}"
);

// SAVE DATA
function saveData() {
    localStorage.setItem(
        "closetClothes",
        JSON.stringify(clothes)
    );

    localStorage.setItem(
        "closetOutfits",
        JSON.stringify(outfits)
    );

    localStorage.setItem(
        "closetSchedules",
        JSON.stringify(schedules)
    );
}

// GENERATE UNIQUE ID
function generateId() {
    return crypto.randomUUID();
}

// HTML SECURITY
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

// CATEGORY ICONS
function getIcon(category) {
    const icons = {
        Tops: "👕",
        Bottoms: "👖",
        Dresses: "👗",
        Outerwear: "🧥",
        Shoes: "👟",
        Accessories: "👜"
    };

    return icons[category] || "👚";
}

// NAVIGATION
function showSection(id) {

    document.querySelectorAll(".section").forEach(section => {
        section.classList.remove("active");
    });

    $(id).classList.add("active");

    if (id === "outfits") {
        renderOutfits();
    }

    if (id === "calendar") {
        renderSchedules();
    }
}

// DISPLAY CLOTHING
function renderClothes() {

    const search = $("search").value.toLowerCase();
    const category = $("filter").value;

    const filtered = clothes.filter(item => {

        const matchesSearch =
            item.name.toLowerCase().includes(search);

        const matchesCategory =
            category === "All" ||
            item.category === category;

        return matchesSearch && matchesCategory;
    });

    $("totalItems").textContent = clothes.length;

    $("clothingList").innerHTML = filtered.length
        ? filtered.map(item => `
            <div class="clothing-card">

                ${
                    item.image
                    ? `<img src="${escapeHTML(item.image)}"
                        alt="${escapeHTML(item.name)}"
                        onerror="this.remove()">`
                    : `<div class="placeholder">
                        ${getIcon(item.category)}
                       </div>`
                }

                <div class="card-info">

                    <h3>${escapeHTML(item.name)}</h3>

                    <p>
                        ${escapeHTML(item.category)}
                        ·
                        ${escapeHTML(item.color || "No color")}
                    </p>

                    <button onclick="deleteClothing('${item.id}')">
                        Delete
                    </button>

                </div>
            </div>
        `).join("")
        : `<p class="empty">No clothing found. Add your first item!</p>`;
}

// ADD CLOTHING
$("clothingForm").addEventListener("submit", function(event) {

    event.preventDefault();

    const name = $("itemName").value.trim();
    const category = $("category").value;
    const color = $("color").value.trim();
    const image = $("image").value.trim();

    if (!name || !category) {
        alert("Please fill in all required fields.");
        return;
    }

    if (image && !/^https?:\/\//i.test(image)) {
        alert("Please enter a valid image URL.");
        return;
    }

    const newItem = {
        id: generateId(),
        name: name,
        category: category,
        color: color,
        image: image,
        createdAt: new Date().toISOString()
    };

    clothes.push(newItem);

    saveData();

    renderClothes();

    this.reset();

    alert("Clothing added successfully!");
});

// DELETE CLOTHING
function deleteClothing(id) {

    if (!confirm("Are you sure you want to delete?")) {
        return;
    }

    clothes = clothes.filter(item => item.id !== id);

    outfits = outfits.map(outfit => ({
        ...outfit,
        itemIds: outfit.itemIds.filter(itemId => itemId !== id)
    }));

    saveData();

    renderClothes();
    renderOutfits();

    alert("Clothing deleted!");
}

// SEARCH AND FILTER
$("search").addEventListener("input", renderClothes);

$("filter").addEventListener("change", renderClothes);

// ===================================
// OUTFIT PLANNER
// ===================================

// DISPLAY OUTFIT OPTIONS
function renderOutfits() {

    $("totalOutfits").textContent = outfits.length;

    $("outfitChoices").innerHTML = clothes.length
        ? clothes.map(item => `
            <div class="clothing-card ${
                selectedItems.has(item.id) ? "selected" : ""
            }">

                <div class="placeholder">
                    ${getIcon(item.category)}
                </div>

                <div class="card-info">

                    <h3>${escapeHTML(item.name)}</h3>

                    <p>${escapeHTML(item.category)}</p>

                    <button
                        onclick="toggleItem('${item.id}')">

                        ${
                            selectedItems.has(item.id)
                            ? "Selected ✓"
                            : "Select"
                        }

                    </button>

                </div>
            </div>
        `).join("")
        : `<p class="empty">Add clothing before creating outfits.</p>`;

    renderSavedOutfits();
    renderPlanOptions();
}

// SELECT CLOTHING
function toggleItem(id) {

    if (selectedItems.has(id)) {
        selectedItems.delete(id);
    } else {
        selectedItems.add(id);
    }

    renderOutfits();
}

// SAVE OUTFIT
$("saveOutfit").addEventListener("click", function() {

    const name = $("outfitName").value.trim();
    const occasion = $("outfitOccasion").value;

    if (!name) {
        alert("Please enter outfit name.");
        return;
    }

    if (selectedItems.size === 0) {
        alert("Please select clothing items.");
        return;
    }

    const newOutfit = {
        id: generateId(),
        name: name,
        occasion: occasion,
        itemIds: [...selectedItems]
    };

    outfits.push(newOutfit);

    selectedItems.clear();

    $("outfitName").value = "";

    saveData();

    renderOutfits();

    alert("Outfit saved successfully!");
});

// DISPLAY SAVED OUTFITS
function renderSavedOutfits() {

    $("outfitList").innerHTML = outfits.length
        ? outfits.map(outfit => `

            <div class="clothing-card">

                <div class="card-info">

                    <h3>${escapeHTML(outfit.name)}</h3>

                    <p>${escapeHTML(outfit.occasion)}</p>

                    <p>
                        ${outfit.itemIds.map(id => {
                            const item = clothes.find(c => c.id === id);
                            return item ? escapeHTML(item.name) : "";
                        }).filter(Boolean).join(", ")}
                    </p>

                    <button onclick="deleteOutfit('${outfit.id}')">
                        Delete Outfit
                    </button>

                </div>
            </div>

        `).join("")
        : `<p class="empty">No saved outfits yet.</p>`;
}

// DELETE OUTFIT
function deleteOutfit(id) {

    if (!confirm("Delete this outfit?")) return;

    outfits = outfits.filter(outfit => outfit.id !== id);

    Object.keys(schedules).forEach(date => {
        if (schedules[date] === id) {
            delete schedules[date];
        }
    });

    saveData();

    renderOutfits();
    renderSchedules();
}

// ===================================
// OUTFIT CALENDAR
// ===================================

// DISPLAY OUTFIT OPTIONS
function renderPlanOptions() {

    $("planOutfit").innerHTML = outfits.length
        ? outfits.map(outfit => `
            <option value="${outfit.id}">
                ${escapeHTML(outfit.name)}
            </option>
        `).join("")
        : `<option value="">Save an outfit first</option>`;
}

// SCHEDULE OUTFIT
$("scheduleBtn").addEventListener("click", function() {

    const date = $("planDate").value;
    const outfitId = $("planOutfit").value;

    if (!date || !outfitId) {
        alert("Please select date and outfit.");
        return;
    }

    schedules[date] = outfitId;

    saveData();

    renderSchedules();

    alert("Outfit scheduled successfully!");
});

// DISPLAY SCHEDULE
function renderSchedules() {

    renderPlanOptions();

    const entries = Object.entries(schedules)
        .sort((a, b) => a[0].localeCompare(b[0]));

    $("scheduleList").innerHTML = entries.length
        ? entries.map(([date, outfitId]) => {

            const outfit = outfits.find(
                item => item.id === outfitId
            );

            if (!outfit) return "";

            return `
                <div class="stat-card">

                    <h3>${date}</h3>

                    <p>${escapeHTML(outfit.name)}</p>

                    <button onclick="deleteSchedule('${date}')">
                        Remove
                    </button>

                </div>
            `;

        }).join("")
        : `<p class="empty">No outfits scheduled yet.</p>`;
}

// DELETE SCHEDULE
function deleteSchedule(date) {

    delete schedules[date];

    saveData();

    renderSchedules();
}

// ===================================
// DARK AND LIGHT MODE
// ===================================

$("themeBtn").addEventListener("click", function() {

    document.body.classList.toggle("dark");

    const isDark = document.body.classList.contains("dark");

    localStorage.setItem(
        "closetTheme",
        isDark ? "dark" : "light"
    );

    this.textContent = isDark ? "☀️" : "🌙";
});

// LOAD SAVED THEME
if (localStorage.getItem("closetTheme") === "dark") {

    document.body.classList.add("dark");

    $("themeBtn").textContent = "☀️";
}

// ===================================
// INITIALIZE APPLICATION
// ===================================

renderClothes();
renderOutfits();
renderSchedules();

console.log("Closetly application started successfully!");
