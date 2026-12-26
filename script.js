
// ===============================
// NUTRILIFE - MAIN JAVASCRIPT
// ===============================

// 1. BMI CALCULATOR
function calculateBMI() {
    let weight = Number(document.getElementById("weight").value);
    let height = Number(document.getElementById("height").value);
    let result = document.getElementById("result");

    if (weight <= 0 || height <= 0) {
        result.innerHTML = "Please enter valid weight and height!";
        return;
    }

    let bmi = weight / ((height / 100) ** 2);
    let category;

    if (bmi < 18.5) category = "Underweight";
    else if (bmi < 25) category = "Normal Weight";
    else if (bmi < 30) category = "Overweight";
    else category = "Obesity";

    result.innerHTML = "Your BMI: " + bmi.toFixed(2) +
        "<br>Category: " + category;
        document.getElementById("dashBMI").textContent =
    bmi.toFixed(2);
}


// 2. CALORIE CALCULATOR
function calculateCalories() {
    let age = Number(document.getElementById("age").value);
    let gender = document.getElementById("gender").value;
    let weight = Number(document.getElementById("calWeight").value);
    let height = Number(document.getElementById("calHeight").value);
    let activity = Number(document.getElementById("activity").value);

    let result = document.getElementById("calorieResult");

    if (age <= 0 || weight <= 0 || height <= 0) {
        result.innerHTML = "Please enter valid details!";
        return;
    }

    let bmr;

    if (gender === "male") {
        bmr = 10 * weight + 6.25 * height - 5 * age + 5;
    } else {
        bmr = 10 * weight + 6.25 * height - 5 * age - 161;
    }

    let calories = bmr * activity;

    result.innerHTML =
        "Your estimated daily calories: " +
        Math.round(calories) + " kcal";
}

// 3. DIET PLANS

function showDiet(type) {

    let dietResult = document.getElementById("dietResult");

    let plans = {

        weight: `
            <h2>🥗 Weight Loss Diet Plan</h2>
            <h3>🌅 Breakfast</h3>
            <p>Oats, milk and one apple</p>
            <h3>🍛 Lunch</h3>
            <p>2 roti, dal, green vegetables, salad and curd</p>
            <h3>☕ Evening Snacks</h3>
            <p>Roasted chana, sprouts or one seasonal fruit</p>
            <h3>🌙 Dinner</h3>
            <p>2 roti, mixed vegetables and dal</p>
        `,

        muscle: `
            <h2>💪 Muscle Gain Diet Plan</h2>
            <h3>🌅 Breakfast</h3>
            <p>Milk, oats, banana and eggs or paneer</p>
            <h3>🍛 Lunch</h3>
            <p>Rice, roti, dal, paneer or chicken and salad</p>
            <h3>☕ Evening Snacks</h3>
            <p>Milk, banana and roasted chana</p>
            <h3>🌙 Dinner</h3>
            <p>Roti, vegetables, dal and paneer</p>
        `,

        balanced: `
            <h2>🍎 Balanced Diet Plan</h2>
            <h3>🌅 Breakfast</h3>
            <p>Poha or upma, milk and one fruit</p>
            <h3>🍛 Lunch</h3>
            <p>Roti, dal, vegetables, curd and salad</p>
            <h3>☕ Evening Snacks</h3>
            <p>Seasonal fruit, nuts or sprouts</p>
            <h3>🌙 Dinner</h3>
            <p>Roti, vegetables, dal and salad</p>
        `
    };

    dietResult.innerHTML = plans[type] || "Diet plan not found!";
}


// 4. HEALTHY RECIPES

function showRecipe(type) {

    let recipes = {

        salad: `
            <div class="recipe-detail">
                <h2>🥗 Vegetable Salad</h2>
                <h3>🛒 Ingredients</h3>
                <p>🥒 Cucumber, 🍅 Tomato, 🥕 Carrot, 🍋 Lemon and Salt.</p>
                <h3>👨‍🍳 Preparation</h3>
                <p>Chop all vegetables, mix them in a bowl, add lemon juice and salt. Serve fresh.</p>
                <span>⏱️ Preparation Time: 15 Minutes</span>
            </div>
        `,

        fruit: `
            <div class="recipe-detail">
                <h2>🍎 Fruit Salad</h2>
                <h3>🛒 Ingredients</h3>
                <p>🍎 Apple, 🍌 Banana, 🍇 Grapes, 🍊 Orange and Pomegranate.</p>
                <h3>👨‍🍳 Preparation</h3>
                <p>Cut all fruits into small pieces. Mix gently and serve fresh.</p>
                <span>⏱️ Preparation Time: 10 Minutes</span>
            </div>
        `,

        sandwich: `
            <div class="recipe-detail">
                <h2>🥪 Healthy Sandwich</h2>
                <h3>🛒 Ingredients</h3>
                <p>🍞 Whole Wheat Bread, 🥒 Cucumber, 🍅 Tomato, Onion and Lettuce.</p>
                <h3>👨‍🍳 Preparation</h3>
                <p>Place vegetables between bread slices. Add a little seasoning and serve.</p>
                <span>⏱️ Preparation Time: 15 Minutes</span>
            </div>
        `,

        oats: `
            <div class="recipe-detail">
                <h2>🥣 Oats Breakfast</h2>
                <h3>🛒 Ingredients</h3>
                <p>🥣 Oats, 🥛 Milk, 🍌 Banana, 🍯 Honey and Almonds.</p>
                <h3>👨‍🍳 Preparation</h3>
                <p>Cook oats with milk. Add banana, almonds and honey. Serve warm.</p>
                <span>⏱️ Preparation Time: 10 Minutes</span>
            </div>
        `,
        
        bowl: `
    <div class="recipe-detail">
        <h2>🍓 Healthy Breakfast Bowl</h2>

        <h3>🛒 Ingredients</h3>
        <p>🍌 Banana | 🍎 Apple | 🥣 Oats | 🥛 Milk | 🍯 Honey</p>

        <h3>👨‍🍳 Preparation</h3>
        <p>Take oats in a bowl, add milk, chopped banana and apple. Add a little honey and mix well. Serve fresh.</p>

        <span>⏱️ Preparation Time: 20 Minutes</span>
    </div>
`,

meal: `
    <div class="recipe-detail">
        <h2>🥘 Nutritious Veg Meal</h2>

        <h3>🛒 Ingredients</h3>
        <p>🥦 Broccoli | 🥕 Carrot | 🥬 Spinach | 🍚 Rice | 🧂 Salt</p>

        <h3>👨‍🍳 Preparation</h3>
        <p>Wash and chop vegetables. Cook them with light spices. Serve hot with rice.</p>

        <span>⏱️ Preparation Time: 30 Minutes</span>
    </div>
`,

    };

    document.getElementById("recipeResult").innerHTML =
        recipes[type] || "Recipe not found!";

    document.getElementById("recipeResult").scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}



// 5. NAVIGATION, CONTACT AND LOGIN
document.addEventListener("DOMContentLoaded", function () {

    // MOBILE MENU
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", function () {
            navLinks.classList.toggle("active");

            let isOpen = navLinks.classList.contains("active");

            menuToggle.textContent = isOpen ? "✕" : "☰";
            menuToggle.setAttribute("aria-expanded", isOpen);
        });

        document.querySelectorAll(".nav-links a").forEach(link => {
            link.addEventListener("click", function () {
                navLinks.classList.remove("active");
                menuToggle.textContent = "☰";
                menuToggle.setAttribute("aria-expanded", "false");
            });
        });
    }


    // CONTACT FORM
    const contactForm = document.getElementById("contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", function (e) {
            e.preventDefault();

            let name = document.getElementById("contactName").value;

            document.getElementById("contactResult").innerHTML =
                "Thank you, " + name + "! Your message has been received.";

            contactForm.reset();
        });
    }


    // LOGIN AND REGISTER
    let isRegister = false;

    const accountForm = document.getElementById("accountForm");
    const formTitle = document.getElementById("formTitle");
    const userName = document.getElementById("userName");
    const userEmail = document.getElementById("userEmail");
    const userPassword = document.getElementById("userPassword");
    const submitBtn = document.getElementById("submitBtn");
    const switchText = document.getElementById("switchText");
    const accountMessage = document.getElementById("accountMessage");

    if (accountForm && switchText) {

        // SWITCH LOGIN / REGISTER
        switchText.addEventListener("click", function (e) {
            if (e.target.id !== "switchBtn") return;

            e.preventDefault();

            isRegister = !isRegister;

            accountForm.reset();
            accountMessage.textContent = "";

            formTitle.textContent = isRegister
                ? "Create Account"
                : "Login";

            userName.style.display = isRegister ? "block" : "none";
            userName.required = isRegister;

            submitBtn.textContent = isRegister
                ? "Register"
                : "Login";

            switchText.innerHTML = isRegister
                ? 'Already have an account? <a href="#" id="switchBtn">Login</a>'
                : 'Don\'t have an account? <a href="#" id="switchBtn">Register</a>';
        });


        // REGISTER AND LOGIN SUBMIT
        accountForm.addEventListener("submit", function (e) {
            e.preventDefault();

            let name = userName.value.trim();
            let email = userEmail.value.trim().toLowerCase();
            let password = userPassword.value;

            let users = JSON.parse(
                localStorage.getItem("nutriUsers") || "[]"
            );

            if (isRegister) {

                if (!name) {
                    accountMessage.textContent = "Please enter your full name!";
                    return;
                }

                if (users.some(user => user.email === email)) {
                    accountMessage.textContent = "Email already registered!";
                    return;
                }

                users.push({
                    name: name,
                    email: email,
                    password: password
                });

                localStorage.setItem("nutriUsers", JSON.stringify(users));

                accountMessage.textContent =
                    "Account created successfully! Please Login.";

                isRegister = false;
                accountForm.reset();

                userName.style.display = "none";
                userName.required = false;

                formTitle.textContent = "Login";
                submitBtn.textContent = "Login";

                switchText.innerHTML =
                    'Don\'t have an account? <a href="#" id="switchBtn">Register</a>';

            } else {

                let user = users.find(
                    user => user.email === email &&
                            user.password === password
                );

                if (user) {

                    localStorage.setItem("nutriLoggedIn",
                        JSON.stringify({
                            name: user.name,
                            email: user.email
                        })
                    );

                    accountMessage.textContent =
                        "Welcome " + user.name + "! Login Successful.";

                    document.getElementById("account").style.display = "none";
                    document.getElementById("dashboard").style.display = "block";

                    document.getElementById("welcomeUser").textContent =
                        "Welcome, " + user.name + "! 👋";

                } else {
                    accountMessage.textContent =
                        "Invalid Email or Password!";
                }
            }
        });
    }


    // LOGOUT
    const logoutBtn = document.getElementById("logoutBtn");

    if (logoutBtn) {
        logoutBtn.addEventListener("click", function () {

            localStorage.removeItem("nutriLoggedIn");

            document.getElementById("dashboard").style.display = "none";
            document.getElementById("account").style.display = "flex";

            if (accountForm) accountForm.reset();

            if (accountMessage) {
                accountMessage.textContent = "You have logged out successfully.";
            }
        });
    }

});


// 6. OPEN BMI
function openBMI() {
    hideAllSections();

    document.getElementById("bmi").style.display = "block";
    document.getElementById("bmi").scrollIntoView({
        behavior: "smooth"
    });
}

// 7. OPEN CALORIES
function openCalories() {
    hideAllSections();

    document.getElementById("calories").style.display = "block";
    document.getElementById("calories").scrollIntoView({
        behavior: "smooth"
    });
}

// 8. OPEN DIET PLANS
function openDiet() {
    hideAllSections();

    document.getElementById("diet").style.display = "block";
    document.getElementById("diet").scrollIntoView({
        behavior: "smooth"
    });
}

// 9. OPEN RECIPES
function openRecipes() {
    hideAllSections();

    document.getElementById("recipes").style.display = "block";
    document.getElementById("recipes").scrollIntoView({
        behavior: "smooth"
    });
}

// 10. HIDE OTHER SECTIONS
// HIDE ALL SECTIONS
function hideAllSections() {

    let sections = [
    "healthDashboard",
    "waterTracker",
    "dashboard",
    "account",
    "bmi",
    "calories",
    "diet",
    "recipes",
    "nutrition",
    "contact",
    "sleepTracker"
];

    sections.forEach(function(id) {
        let section = document.getElementById(id);

        if (section) {
            section.style.display = "none";
        }
    });

}

// 11. BACK TO DASHBOARD
// BACK TO DASHBOARD
function backToDashboard() {

    hideAllSections();

    let dashboard = document.getElementById("dashboard");

    dashboard.style.display = "block";

    dashboard.scrollIntoView({
        behavior: "smooth"
    });

}

// Favourite Recipes System

let favourites = JSON.parse(localStorage.getItem("favourites")) || [];

function toggleFavourite(type) {

    if (favourites.includes(type)) {
        favourites = favourites.filter(item => item !== type);
        alert("Recipe removed from favourites!");
    } else {
        favourites.push(type);
        alert("❤️ Recipe added to favourites!");
    }

    localStorage.setItem("favourites", JSON.stringify(favourites));

    displayFavourites();
}

function displayFavourites() {

    let container = document.getElementById("favouriteRecipes");

    if (!container) return;

    if (favourites.length === 0) {
        container.innerHTML = "<p>No favourite recipes saved yet!</p>";
        return;
    }

    container.innerHTML = favourites.map(item => `
        <div class="favourite-item">
            <h3>❤️ ${item.charAt(0).toUpperCase() + item.slice(1)}</h3>
            <button onclick="showRecipe('${item}')">
                View Recipe
            </button>
            <button onclick="toggleFavourite('${item}')">
                Remove
            </button>
        </div>
    `).join("");
}

displayFavourites();

// Search Recipes Function
function searchRecipes() {
    
    let input = document.getElementById("searchRecipe")
        .value.toLowerCase();

    let cards = document.querySelectorAll(
        ".recipes-container .recipe-card"
    );

    cards.forEach(card => {

        let recipeName = card.querySelector("h3")
            .textContent.toLowerCase();

        if (recipeName.includes(input)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });
}

// Recipe Category Filter

function filterRecipes(category, button) {

    let cards = document.querySelectorAll(
        ".recipes-container .recipe-card"
    );

    cards.forEach(card => {

        let cardCategory = card.dataset.category;

        if (category === "all" || cardCategory === category) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });

    document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    button.classList.add("active");

    // Clear search when changing category
    document.getElementById("searchRecipe").value = "";
}

// ===============================
// SEARCH + CATEGORY FILTER SYSTEM
// ===============================


let selectedCategory = "all";

function searchRecipes() {
    searchAndFilterRecipes();
}

function filterRecipes(category, button) {
    selectedCategory = category;

    document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    if (button) {
        button.classList.add("active");
    }

    let searchInput = document.getElementById("searchRecipe");
    if (searchInput) {
        searchInput.value = "";
    }

    searchAndFilterRecipes();
}

function searchAndFilterRecipes() {
    let searchInput = document.getElementById("searchRecipe");

    let input = searchInput
        ? searchInput.value.toLowerCase().trim()
        : "";

    let cards = document.querySelectorAll(
        ".recipes-container .recipe-card"
    );

    cards.forEach(card => {
        let heading = card.querySelector("h3");
        let recipeName = heading
            ? heading.textContent.toLowerCase()
            : "";

        let category = card.dataset.category;

        let matchesSearch = recipeName.includes(input);
        let matchesCategory =
            selectedCategory === "all" ||
            category === selectedCategory;

        card.style.display =
            matchesSearch && matchesCategory ? "block" : "none";
    });
}


// ===============================
// WATER INTAKE TRACKER
// ===============================

const DAILY_WATER_GOAL = 8;

function getWaterDate() {
    let date = new Date();
    return date.getFullYear() + "-" +
        String(date.getMonth() + 1).padStart(2, "0") + "-" +
        String(date.getDate()).padStart(2, "0");
}

function getWaterIntake() {
    let savedDate = localStorage.getItem("waterDate");
    let today = getWaterDate();

    if (savedDate !== today) {
        localStorage.setItem("waterDate", today);
        localStorage.setItem("waterCount", "0");
    }

    return Number(localStorage.getItem("waterCount") || 0);
}

function updateWaterTracker(count) {
    count = Math.max(0, count);

    localStorage.setItem("waterDate", getWaterDate());
    localStorage.setItem("waterCount", count);

    let percentage = Math.min(
        (count / DAILY_WATER_GOAL) * 100,
        100
    );

    document.getElementById("waterCount").textContent = count;
    document.getElementById("waterML").textContent =
    count * 250;
// Update Dashboard Water Count
let dashWater = document.getElementById("dashWater");

if (dashWater) {
    dashWater.textContent = count;
}
    // Water Goal Celebration

let celebration = document.getElementById("waterCelebration");

if (celebration) {
    if (count >= 8) {
    celebration.style.display = "block";

    if (count === 8 && !celebration.dataset.played) {
        launchWaterConfetti();
        celebration.dataset.played = "true";
    }

} else {
    celebration.style.display = "none";
    celebration.dataset.played = "";
}
}

    document.getElementById("waterProgress").style.width =
        percentage + "%";

    document.getElementById("waterPercentage").textContent =
        Math.round(percentage) + "% Completed";

    let message = document.getElementById("waterMessage");

    if (count === 0) {
        message.textContent = "Start drinking water! 💧";
    } else if (count < DAILY_WATER_GOAL) {
        message.textContent = "Keep going! Stay hydrated 💙";
    } else {
        message.textContent = "🎉 Daily Water Goal Completed!";
    }
    saveWaterHistory(count);
}

function addWaterGlass() {
    updateWaterTracker(getWaterIntake() + 1);
}

function removeWaterGlass() {
    let count = getWaterIntake();

    if (count > 0) {
        updateWaterTracker(count - 1);
    }
}

function openWaterTracker() {
    hideAllSections();

    document.getElementById("waterTracker").style.display = "block";

    updateWaterTracker(getWaterIntake());

    document.getElementById("waterTracker").scrollIntoView({
        behavior: "smooth"
    });
}

// ===============================
// 7 DAYS WATER HISTORY
// ===============================

function saveWaterHistory(count) {

    let today = getWaterDate();

    let history = JSON.parse(
        localStorage.getItem("waterHistory") || "{}"
    );

    history[today] = count;

    localStorage.setItem(
        "waterHistory",
        JSON.stringify(history)
    );

    displayWaterHistory();
    updateWaterStreak();
displayWaterCalendar();
updateWaterAchievements();
}

// Display Previous 7 Days
function displayWaterHistory() {

    let history = JSON.parse(
        localStorage.getItem("waterHistory") || "{}"
    );

    let container = document.getElementById("waterHistoryList");

    if (!container) return;

    let html = "";

    for (let i = 6; i >= 0; i--) {

        let date = new Date();

        date.setDate(date.getDate() - i);

        let dateKey = date.getFullYear() + "-" +
            String(date.getMonth() + 1).padStart(2, "0") + "-" +
            String(date.getDate()).padStart(2, "0");

        let count = Number(history[dateKey] || 0);

        html += `
            <div class="history-item">
                <div>
                    <strong>${date.toLocaleDateString("en-IN")}</strong>
                    <p>${count} Glass | ${count * 250} ml</p>
                </div>

                <span>${Math.min(count / 8 * 100, 100).toFixed(0)}%</span>
            </div>
        `;
    }

    container.innerHTML = html;
}

// Load history when page opens
document.addEventListener("DOMContentLoaded", function () {
    displayWaterHistory();
});

// ===============================
// WATER TRACKER CONFETTI
// ===============================

function launchWaterConfetti() {

    let colors = [
        "#ff4757",
        "#2ed573",
        "#1e90ff",
        "#ffa502",
        "#e056fd"
    ];

    for (let i = 0; i < 100; i++) {

        let confetti = document.createElement("div");

        confetti.style.position = "fixed";
        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.top = "-10px";
        confetti.style.width = "10px";
        confetti.style.height = "10px";
        confetti.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];

        confetti.style.zIndex = "9999";
        confetti.style.pointerEvents = "none";
        confetti.style.borderRadius = "3px";

        document.body.appendChild(confetti);

        let duration = Math.random() * 3 + 2;

        confetti.animate([
            { transform: "translateY(0) rotate(0deg)", opacity: 1 },
            { transform: `translateY(100vh) rotate(720deg)`, opacity: 0 }
        ], {
            duration: duration * 1000,
            easing: "linear"
        });

        setTimeout(() => {
            confetti.remove();
        }, duration * 1000);
    }
}
// ===============================
// WATER GOAL STREAK SYSTEM
// ===============================

function updateWaterStreak() {

    let history = JSON.parse(
        localStorage.getItem("waterHistory") || "{}"
    );

    let today = getWaterDate();
    let currentStreak = 0;
    let date = new Date();

    // Current Streak
    if (Number(history[today] || 0) < 8) {
        date.setDate(date.getDate() - 1);
    }

    while (true) {

        let key = date.getFullYear() + "-" +
            String(date.getMonth() + 1).padStart(2, "0") + "-" +
            String(date.getDate()).padStart(2, "0");

        if (Number(history[key] || 0) >= 8) {
            currentStreak++;
            date.setDate(date.getDate() - 1);
        } else {
            break;
        }
    }

    // Best Streak
    let dates = Object.keys(history).sort();
    let bestStreak = 0;
    let streak = 0;
    let previous = null;

    dates.forEach(key => {

        if (Number(history[key]) >= 8) {

            let current = new Date(key + "T00:00:00");

            if (previous &&
                (current - previous) === 86400000) {
                streak++;
            } else {
                streak = 1;
            }

            previous = current;
            bestStreak = Math.max(bestStreak, streak);

        } else {
            streak = 0;
            previous = null;
        }
    });

    document.getElementById("currentStreak").textContent =
        currentStreak;

    document.getElementById("bestStreak").textContent =
        bestStreak;
}

// ===============================
// WATER GOAL MONTHLY CALENDAR
// ===============================

let waterCalendarDate = new Date();

function displayWaterCalendar() {

    const year = waterCalendarDate.getFullYear();
    const month = waterCalendarDate.getMonth();

    const monthName = waterCalendarDate.toLocaleString("en-US", {
        month: "long",
        year: "numeric"
    });

    document.getElementById("calendarMonth").textContent = monthName;

    const calendar = document.getElementById("waterCalendar");
    calendar.innerHTML = "";

    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

    days.forEach(day => {
        calendar.innerHTML += `<div class="calendar-day">${day}</div>`;
    });

    const firstDay = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();

    for (let i = 0; i < firstDay; i++) {
        calendar.innerHTML += `<div></div>`;
    }

    let history = JSON.parse(localStorage.getItem("waterHistory") || "{}");

    for (let day = 1; day <= totalDays; day++) {

        let dateKey = year + "-" +
            String(month + 1).padStart(2, "0") + "-" +
            String(day).padStart(2, "0");

        let glasses = Number(history[dateKey] || 0);

        let status = glasses >= 8 ? "completed" : "not-completed";

        calendar.innerHTML += `
            <div class="calendar-date ${status}">
                ${day}
            </div>
        `;
    }
}

function changeWaterMonth(change) {
    waterCalendarDate.setMonth(
        waterCalendarDate.getMonth() + change
    );

    displayWaterCalendar();
}

document.addEventListener("DOMContentLoaded", function () {
    displayWaterCalendar();
});
document.addEventListener("DOMContentLoaded", function () {
    updateWaterStreak();
    displayWaterCalendar();
});

// ===============================
// WATER REMINDER SYSTEM
// ===============================

let waterReminderInterval = null;

function startWaterReminder() {

    if (!("Notification" in window)) {
        alert("Your browser does not support notifications.");
        return;
    }

    Notification.requestPermission().then(permission => {

        if (permission !== "granted") {
            alert("Please allow notifications in browser settings.");
            document.getElementById("waterReminderToggle").checked = false;
            return;
        }

        if (waterReminderInterval) {
            clearInterval(waterReminderInterval);
        }

        document.getElementById("reminderStatus").textContent =
            "🟢 Reminder is ON";

        new Notification("💧 NutriLife Reminder", {
            body: "Stay hydrated! Drink a glass of water."
        });

        waterReminderInterval = setInterval(() => {

            new Notification("💧 Time to Drink Water!", {
                body: "Take a break and drink a glass of water."
            });

        }, 60 * 60 * 1000);
    });
}

function stopWaterReminder() {

    if (waterReminderInterval) {
        clearInterval(waterReminderInterval);
        waterReminderInterval = null;
    }

    document.getElementById("reminderStatus").textContent =
        "🔴 Reminder is OFF";
}

document.addEventListener("DOMContentLoaded", function () {

    const toggle = document.getElementById("waterReminderToggle");

    if (toggle) {
        toggle.addEventListener("change", function () {

            if (this.checked) {
                startWaterReminder();
            } else {
                stopWaterReminder();
            }

        });
    }

});
// ===============================
// HEALTH ACHIEVEMENTS
// ===============================

function updateWaterAchievements() {

    let history = JSON.parse(
        localStorage.getItem("waterHistory") || "{}"
    );

    let completedDays = Object.values(history).filter(
        count => Number(count) >= 8
    ).length;

    let achievements = [
        { id: "badge1", days: 1 },
        { id: "badge7", days: 7 },
        { id: "badge30", days: 30 },
        { id: "badge100", days: 100 }
    ];

    achievements.forEach(item => {

        let card = document.getElementById(item.id);

        if (!card) return;

        let status = card.querySelector("span");

        if (completedDays >= item.days) {
            card.classList.add("unlocked");
            status.textContent = "🏆 Unlocked";
        } else {
            card.classList.remove("unlocked");
            status.textContent = "🔒 Locked";
        }
    });
}

// Page load होने पर achievements check करें
document.addEventListener("DOMContentLoaded", function () {
    updateWaterAchievements();
});

// ===============================
// DAILY HEALTH CHALLENGE SYSTEM
// ===============================

function completeChallenge(type, points) {

    let today = new Date().toISOString().split("T")[0];

    let challenges = JSON.parse(
        localStorage.getItem("dailyChallenges") || "{}"
    );

    if (!challenges[today]) {
        challenges[today] = {};
    }

    if (challenges[today][type]) {
        alert("You have already completed this challenge today!");
        return;
    }

    challenges[today][type] = points;

    localStorage.setItem(
        "dailyChallenges",
        JSON.stringify(challenges)
    );

    updateChallengeUI();

    alert("🎉 Congratulations! You earned " + points + " points!");
}

function updateChallengeUI() {

    let today = new Date().toISOString().split("T")[0];

    let challenges = JSON.parse(
        localStorage.getItem("dailyChallenges") || "{}"
    );

    let todayData = challenges[today] || {};

    let totalPoints = Object.values(todayData).reduce(
        (total, points) => total + Number(points), 0
    );

    document.getElementById("challengePoints").textContent =
        totalPoints;

    let items = [
        { type: "water", id: "waterChallengeStatus" },
        { type: "walk", id: "walkChallengeStatus" },
        { type: "food", id: "foodChallengeStatus" }
    ];

    items.forEach(item => {

        let status = document.getElementById(item.id);

        if (!status) return;

        status.textContent = todayData[item.type]
            ? "🏆 Completed"
            : "🔒 Pending";

    });
}

document.addEventListener("DOMContentLoaded", function () {
    updateChallengeUI();
});
// ===============================
// NUTRILIFE - SLEEP TRACKER
// ===============================


// ===============================
// SLEEP TRACKER
// ===============================

function saveSleep() {

    let input = document.getElementById("sleepHours");
    let hours = Number(input.value);

    if (input.value.trim() === "" || hours <= 0 || hours > 24) {
        alert("Please enter sleep hours between 0 and 24!");
        return;
    }

    let today = new Date().toLocaleDateString();

    let sleepData = JSON.parse(localStorage.getItem("sleepHistory")) || {};

    sleepData[today] = hours;

    localStorage.setItem("sleepHistory", JSON.stringify(sleepData));

    showSleep();

    alert("Sleep data saved successfully! 🌙");
}


// DISPLAY SLEEP DATA
function showSleep() {

    let sleepData = JSON.parse(localStorage.getItem("sleepHistory")) || {};

    let today = new Date().toLocaleDateString();

    let hours = sleepData[today] || 0;

    document.getElementById("sleepResult").innerText =
        "Your sleep: " + hours + " Hours";

    document.getElementById("sleepProgressBar").style.width =
        Math.min((hours / 8) * 100, 100) + "%";

    // Update Dashboard
    let dashSleep = document.getElementById("dashSleep");

    if (dashSleep) {
        dashSleep.innerText = hours + " / 8";
    }

    // Sleep History
    let historyHTML = "";

    let dates = Object.keys(sleepData).reverse();

    dates.forEach(function(date) {

        historyHTML += `
            <p>📅 ${date} : ${sleepData[date]} Hours</p>
        `;

    });

    document.getElementById("sleepHistory").innerHTML =
        historyHTML || "No sleep records yet.";
}


document.addEventListener("DOMContentLoaded", showSleep);
// ===============================
// OPEN SLEEP TRACKER
// ===============================

function openSleepTracker() {

    hideAllSections();

    document.getElementById("sleepTracker").style.display = "block";

    showSleep();

    document.getElementById("sleepTracker").scrollIntoView({
        behavior: "smooth"
    });
}

// OPEN BMI CALCULATOR
function openBMICalculator() {
    hideAllSections();

    document.getElementById("bmi").style.display = "block";

    document.getElementById("bmi").scrollIntoView({
        behavior: "smooth"
    });
}

// OPEN CALORIE CALCULATOR
function openCalorieCalculator() {
    hideAllSections();

    document.getElementById("calories").style.display = "block";

    document.getElementById("calories").scrollIntoView({
        behavior: "smooth"
    });
}
// ===============================
// NUTRILIFE AI CHATBOT
// ===============================

function toggleChatbot() {
    const box = document.getElementById("chatbotBox");

    if (box.style.display === "none") {
        box.style.display = "block";
    } else {
        box.style.display = "none";
    }
}

async function sendMessage() {
    const input = document.getElementById("chatInput");
    const messages = document.getElementById("chatMessages");

    const message = input.value.trim();

    if (!message) {
        alert("Please enter a message!");
        return;
    }

    messages.innerHTML += `<p><b>You:</b> ${escapeChatText(message)}</p>`;
    input.value = "";

    const loading = document.createElement("p");
    loading.textContent = "NutriLife AI is typing...";
    messages.appendChild(loading);

    messages.scrollTop = messages.scrollHeight;

    try {
        const response = await fetch("http://localhost:3000/api/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ message: message })
        });

        const data = await response.json();
        loading.remove();

        if (!response.ok) {
            throw new Error(data.error || "Something went wrong");
        }

        const reply = document.createElement("p");
        reply.textContent = "🤖 NutriLife AI: " + data.reply;
        messages.appendChild(reply);

    } catch (error) {
        loading.textContent = "AI Error: " + error.message;
    }

    messages.scrollTop = messages.scrollHeight;
}

function escapeChatText(text) {
    return text.replace(/[&<>"']/g, function (char) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[char];
    });
}