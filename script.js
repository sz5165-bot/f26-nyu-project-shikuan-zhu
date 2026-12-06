console.log("script.js is connected");

// MOBILE NAVIGATION
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.getElementById("main-navigation");

function closeMenu() {
  navigation.classList.remove("is-open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Open navigation");
}

menuButton.addEventListener("click", () => {
  const isOpen =
    menuButton.getAttribute("aria-expanded") === "true";

  navigation.classList.toggle("is-open", !isOpen);

  menuButton.setAttribute(
    "aria-expanded",
    String(!isOpen)
  );

  menuButton.setAttribute(
    "aria-label",
    isOpen ? "Open navigation" : "Close navigation"
  );
});

// Close the mobile menu after choosing a link.
navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

// Escape closes the menu and returns focus to its button.
document.addEventListener("keydown", (event) => {
  if (
    event.key === "Escape" &&
    navigation.classList.contains("is-open")
  ) {
    closeMenu();
    menuButton.focus();
  }
});

// DAILY PRACTICE STATE
const exerciseOrder = ["chords", "rhythm", "song-section"];
const storageKey = "guitar-daily-practice-v1";

let storageMessage = "Practice records stay in this browser.";
let practiceHistory = loadPracticeHistory();
let activeDate = getLocalDateKey();

// completedExercises: players can restore and correct today's practice.
const completedExercises = new Set(
  practiceHistory[activeDate] || []
);

const practiceCards = document.querySelectorAll(
  "#practice [data-exercise]"
);
const practiceCount = document.getElementById("practice-count");
const dailyProgress = document.getElementById("daily-progress");
const weekContainer = document.getElementById("week-container");
const weeklyTotal = document.getElementById("weekly-total");
const todayLabel = document.getElementById("today-label");
const storageStatus = document.getElementById("storage-status");

// Create a date key using the user's local calendar date.
function getLocalDateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

// Load saved records and keep only valid exercise IDs.
function loadPracticeHistory() {
  try {
    const raw = localStorage.getItem(storageKey);

    if (!raw) return {};

    const saved = JSON.parse(raw);

    if (
      !saved ||
      typeof saved !== "object" ||
      Array.isArray(saved)
    ) {
      throw new Error("Invalid practice history");
    }

    const history = {};

    Object.entries(saved).forEach(([date, ids]) => {
      if (
        /^\d{4}-\d{2}-\d{2}$/.test(date) &&
        Array.isArray(ids)
      ) {
        history[date] = exerciseOrder.filter(
          (id) => ids.includes(id)
        );
      }
    });

    return history;
  } catch {
    storageMessage =
      "Saved records could not be loaded. Progress starts fresh.";

    console.warn("Practice history could not be loaded.");

    return {};
  }
}

// Save today's exercise IDs while keeping previous dates.
function savePracticeHistory() {
  practiceHistory[activeDate] = [...completedExercises];

  try {
    localStorage.setItem(
      storageKey,
      JSON.stringify(practiceHistory)
    );

    storageMessage = "Practice records stay in this browser.";
  } catch {
    storageMessage =
      "Progress could not be saved. Keep this page open.";

    console.warn("Practice history could not be saved.");
  }
}

// Switch to today's record when the local date changes.
function updateActiveDate() {
  const today = getLocalDateKey();

  if (today === activeDate) return;

  activeDate = today;
  completedExercises.clear();

  (practiceHistory[activeDate] || []).forEach((id) => {
    completedExercises.add(id);
  });
}

// Build this week's Monday-to-Sunday data array.
function getPracticeWeek() {
  const today = new Date();

  const monday = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate()
  );

  monday.setDate(
    monday.getDate() - (monday.getDay() + 6) % 7
  );

  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(monday);
    date.setDate(monday.getDate() + index);

    const dateKey = getLocalDateKey(date);
    const isToday = dateKey === activeDate;
    const isFuture = dateKey > activeDate;

    const ids = isToday
      ? [...completedExercises]
      : (practiceHistory[dateKey] || []);

    const count = exerciseOrder.filter(
      (id) => ids.includes(id)
    ).length;

    let status;

    if (isFuture) {
      status = "Upcoming";
    } else if (count === exerciseOrder.length) {
      status = "Completed";
    } else if (count > 0) {
      status = "In progress";
    } else {
      status = "Not started";
    }

    return {
      date: dateKey,
      day: date.toLocaleDateString("en-US", {
        weekday: "long"
      }),
      shortLabel: date.toLocaleDateString("en-US", {
        weekday: "short"
      }).charAt(0),
      status,
      completed:
        !isFuture && count === exerciseOrder.length,
      today: isToday
    };
  });
}

// REFLECTION STATE
let selectedFeeling = "just-right";

const reflectionMessage = document.getElementById("reflection-message");
const reflectionInputs = document.querySelectorAll(
  '#reflection-options input[name="practice-feeling"]'
);

// Returns the feedback message for a practice feeling.
function getReflectionMessage(feeling) {
  if (feeling === "challenging") {
    return "Small steps.\nKeep going.";
  } else if (feeling === "easy") {
    return "Ready for\nmore?";
  } else {
    return "Today,\nwell played.";
  }
}

// render: updates practice cards, the weekly record and reflection feedback from state.
function render() {
  updateActiveDate();

  const total = exerciseOrder.length;
  const completedCount = exerciseOrder.filter(
    (id) => completedExercises.has(id)
  ).length;
  const dayIsComplete = completedCount === total;

// Draw every card from its own completion state.  
practiceCards.forEach((card) => {
  const id = card.dataset.exercise;
  const isComplete = completedExercises.has(id);
  const button = card.querySelector(".practice-step-button");

// Completed cards are green.
card.classList.toggle("card-primary", isComplete);

// Rhythm is gray when incomplete.
card.classList.toggle(
  "card-surface",
  !isComplete && id === "rhythm"
);

// Chords and Song Section are purple when incomplete.
card.classList.toggle(
  "card-accent",
  !isComplete && (id === "chords" || id === "song-section")
);

  if (!button) return;

  button.disabled = false;
  button.textContent = isComplete ? "Completed" : "Mark complete";
  button.setAttribute("aria-pressed", String(isComplete));

  const title = card.querySelector("h3").textContent.trim();
  button.setAttribute("aria-label", `Toggle completion for ${title}`);
  button.title = isComplete
    ? "Click to undo completion"
    : "Click to mark complete";
});

  // Calculate the count and progress bar from the same state.
  practiceCount.textContent =
    `${completedCount} / ${total} complete${dayIsComplete ? "!" : ""}`;
  dailyProgress.max = total;
dailyProgress.value = completedCount;
dailyProgress.textContent =
  `${completedCount} of ${total} exercises complete`;

// Rebuild the current week from dated practice records.
weekContainer.replaceChildren();

let completedDays = 0;
const practiceWeek = getPracticeWeek();

practiceWeek.forEach((record) => {
  const item = document.createElement("li");
  item.classList.add("week-day");

  item.setAttribute("data-day", record.day);
  item.setAttribute("data-date", record.date);

  item.setAttribute(
    "aria-label",
    `${record.day}, ${record.date}: ${record.status}`
  );

  item.classList.toggle("is-today", record.today);

  if (record.today) {
    item.setAttribute("aria-current", "date");
    todayLabel.textContent = `Today: ${record.day}`;
  }

  const label = document.createElement("span");
  label.classList.add("day-label");
  label.setAttribute("aria-hidden", "true");
  label.textContent = record.shortLabel;

  const mark = document.createElement("span");
  mark.classList.add("day-mark");
  mark.setAttribute("aria-hidden", "true");

  if (record.completed) {
    mark.textContent = "✓";
    item.classList.add("is-complete");
    completedDays += 1;
  } else {
    mark.textContent = record.today ? "·" : "–";
  }

  item.appendChild(label);
  item.appendChild(mark);
  weekContainer.appendChild(item);
});

weeklyTotal.textContent =
  `${completedDays} ${completedDays === 1 ? "day" : "days"} practiced`;

if (storageStatus) {
  storageStatus.textContent = storageMessage;
}

  // Draw the feedback and selected radio button from state.
  reflectionMessage.textContent = getReflectionMessage(selectedFeeling);

  reflectionInputs.forEach((input) => {
    input.checked = input.value === selectedFeeling;
  });
}

practiceCards.forEach((card) => {
  const button = card.querySelector(".practice-step-button");
  if (!button) return;

button.addEventListener("click", () => {
  updateActiveDate();

  const id = card.dataset.exercise;

  // Remove the previous animation before updating completion.
  card.classList.remove("is-completing");

  if (completedExercises.has(id)) {
    completedExercises.delete(id);
  } else {
    completedExercises.add(id);
  }

  savePracticeHistory();
  render();

  // Play the pop only when the user marks this exercise complete.
  if (completedExercises.has(id)) {
    void card.offsetWidth;
    card.classList.add("is-completing");
  }
});
});

// Read the user's choice, update state, then redraw.
reflectionInputs.forEach((input) => {
  input.addEventListener("change", (event) => {
    selectedFeeling = event.target.value;
    render();
  });
});

// Check the date when the user returns to the page.
window.addEventListener("focus", render);

document.addEventListener("visibilitychange", () => {
  if (!document.hidden) {
    render();
  }
});

// Also handle a page left open overnight.
setInterval(() => {
  if (getLocalDateKey() !== activeDate) {
    render();
  }
}, 60000);

// Restore saved progress and draw the initial page.
render();