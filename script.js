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

// EXERCISE LIBRARY
const exerciseLibrary = [
  {
    id: "chords",
    title: "Chords",
    description: "Switch between G, C and D. Keep each chord clear.",
    minutes: 5
  },
  {
    id: "rhythm",
    title: "Rhythm",
    description: "Play a down-up pattern. Keep a steady 60 BPM.",
    minutes: 5
  },
  {
    id: "song-section",
    title: "Song Section",
    description: "Practice the first four bars. Play slowly, then repeat.",
    minutes: 5
  },
  {
    id: "fingerpicking",
    title: "Fingerpicking",
    description: "Pick a simple thumb-index-middle pattern. Keep the notes even.",
    minutes: 5
  },
  {
    id: "scales",
    title: "Scales",
    description: "Play the C major scale slowly up and down. Aim for clear notes.",
    minutes: 5
  },
  {
    id: "finger-warmup",
    title: "Finger Warm-up",
    description: "Play frets 1, 2, 3 and 4 on each string. Use a light touch.",
    minutes: 5
  }
];

const defaultPlan = ["chords", "rhythm", "song-section"];
const storageKey = "guitar-daily-practice-v2";

let storageMessage = "Practice records stay in this browser.";
const savedPlanState = loadPlanState();

let practiceHistory = savedPlanState.days;
let activeDate = getLocalDateKey();

let exerciseOrder = [
  ...(practiceHistory[activeDate]?.plan || savedPlanState.plan)
];

// Track completion for today's selected exercises.
const completedExercises = new Set(
  practiceHistory[activeDate]?.done || []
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

// A valid plan contains exactly three different exercise IDs.
function validPlan(ids) {
  return (
    Array.isArray(ids) &&
    ids.length === 3 &&
    new Set(ids).size === 3 &&
    ids.every((id) =>
      exerciseLibrary.some((exercise) => exercise.id === id)
    )
  );
}

// Keep only completion IDs belonging to that day's plan.
function cleanDone(ids, plan) {
  return Array.isArray(ids)
    ? plan.filter((id) => ids.includes(id))
    : [];
}

// Load the editable plan and dated records.
function loadPlanState() {
  try {
    const raw = localStorage.getItem(storageKey);

    if (raw) {
      const saved = JSON.parse(raw);

      if (
        !saved ||
        !validPlan(saved.plan) ||
        !saved.days ||
        typeof saved.days !== "object" ||
        Array.isArray(saved.days)
      ) {
        throw new Error("Invalid saved plan");
      }

      const days = {};

      Object.entries(saved.days).forEach(([date, record]) => {
        if (
          /^\d{4}-\d{2}-\d{2}$/.test(date) &&
          record &&
          validPlan(record.plan)
        ) {
          days[date] = {
            plan: [...record.plan],
            done: cleanDone(record.done, record.plan)
          };
        }
      });

      return {
        plan: [...saved.plan],
        days
      };
    }

    // Import the previous version's records without deleting them.
    const previous = JSON.parse(
      localStorage.getItem("guitar-daily-practice-v1") || "{}"
    );

    if (
      !previous ||
      typeof previous !== "object" ||
      Array.isArray(previous)
    ) {
      throw new Error("Invalid previous records");
    }

    const days = {};

    Object.entries(previous).forEach(([date, ids]) => {
      if (
        /^\d{4}-\d{2}-\d{2}$/.test(date) &&
        Array.isArray(ids)
      ) {
        days[date] = {
          plan: [...defaultPlan],
          done: cleanDone(ids, defaultPlan)
        };
      }
    });

    return {
      plan: [...defaultPlan],
      days
    };
  } catch {
    storageMessage =
      "Saved records could not be loaded. Progress starts fresh.";

    console.warn("Practice history could not be loaded.");

    return {
      plan: [...defaultPlan],
      days: {}
    };
  }
}

// Save both today's plan and its completed exercise IDs.
function savePracticeHistory() {
  practiceHistory[activeDate] = {
    plan: [...exerciseOrder],
    done: [...completedExercises]
  };

  try {
    localStorage.setItem(
      storageKey,
      JSON.stringify({
        plan: savedPlanState.plan,
        days: practiceHistory
      })
    );

    storageMessage = "Practice records stay in this browser.";
  } catch {
    storageMessage =
      "Progress could not be saved. Keep this page open.";

    console.warn("Practice history could not be saved.");
  }
}

// A new date uses the saved routine with fresh progress.
function updateActiveDate() {
  const today = getLocalDateKey();

  if (today === activeDate) return;

  activeDate = today;

  const record = practiceHistory[activeDate];

  exerciseOrder = [
    ...(record?.plan || savedPlanState.plan)
  ];

  completedExercises.clear();

  (record?.done || []).forEach((id) => {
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

    const record = practiceHistory[dateKey];

const plan = isToday
  ? exerciseOrder
  : (record?.plan || defaultPlan);

const ids = isToday
  ? [...completedExercises]
  : (record?.done || []);

const count = plan.filter(
  (id) => ids.includes(id)
).length;

    let status;

    if (isFuture) {
      status = "Upcoming";
    } else if (count === plan.length) {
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
  !isFuture && count === plan.length,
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

document.getElementById("plan-title").textContent =
  exerciseOrder.every((id, index) => id === defaultPlan[index])
    ? "Beginner Foundations"
    : "My Daily Routine";

// Update the existing three slots with the selected exercises.
practiceCards.forEach((card, index) => {
  const exercise = exerciseLibrary.find(
    (item) => item.id === exerciseOrder[index]
  );

  const id = exercise.id;

  card.dataset.exercise = id;
  card.querySelector("h3").textContent = exercise.title;
  card.querySelector("p").textContent = exercise.description;
  card.querySelector(".duration").textContent =
    exercise.minutes + " min";

  const isComplete = completedExercises.has(id);
  const button = card.querySelector(".practice-step-button");

  card.classList.toggle("card-primary", isComplete);

  // Keep the middle slot gray.
  card.classList.toggle(
    "card-surface",
    !isComplete && index === 1
  );

  // Keep the first and last slots purple.
  card.classList.toggle(
    "card-accent",
    !isComplete && index !== 1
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

// PLAN EDITOR
const planDialog = document.getElementById("plan-dialog");
const planForm = document.getElementById("plan-form");
const planOptions = document.getElementById("plan-options");
const planFeedback = document.getElementById("plan-feedback");

const planCheckboxes = [];

// Create all six choices inside the dialog only.
exerciseLibrary.forEach((exercise) => {
  const label = document.createElement("label");
  label.classList.add("plan-option");

  const input = document.createElement("input");
  input.type = "checkbox";
  input.name = "exercises";
  input.value = exercise.id;

  const details = document.createElement("span");

  const title = document.createElement("strong");
  title.textContent =
    exercise.title + " · " + exercise.minutes + " min";

  const description = document.createElement("span");
  description.textContent = exercise.description;

  details.appendChild(title);
  details.appendChild(description);

  label.appendChild(input);
  label.appendChild(details);

  planOptions.appendChild(label);
  planCheckboxes.push(input);

  input.addEventListener("change", updatePlanFeedback);
});

// Keep retained exercises in order, then append new choices.
function getDraftPlan() {
  const selected = planCheckboxes
    .filter((input) => input.checked)
    .map((input) => input.value);

  return [
    ...exerciseOrder.filter((id) => selected.includes(id)),
    ...selected.filter((id) => !exerciseOrder.includes(id))
  ];
}

function updatePlanFeedback() {
  const count = getDraftPlan().length;

  planFeedback.textContent = count === 3
    ? "3 selected · 15 minutes. Ready to save."
    : count + " selected. Choose exactly 3 exercises.";
}

// Open the dialog with the current plan selected.
document.getElementById("edit-plan").addEventListener("click", () => {
  render();

  planCheckboxes.forEach((input) => {
    input.checked = exerciseOrder.includes(input.value);
  });

  updatePlanFeedback();
  planDialog.showModal();
});

// Cancel changes without altering the current routine.
document.getElementById("cancel-plan").addEventListener("click", () => {
  planDialog.close();
});

// Apply changes only after a valid Save.
planForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const nextPlan = getDraftPlan();

  if (!validPlan(nextPlan)) {
    planFeedback.textContent =
      "Choose exactly 3 different exercises before saving.";
    return;
  }

  updateActiveDate();

  exerciseOrder = nextPlan;
  savedPlanState.plan = [...nextPlan];

  // Retain completion only for exercises still in the plan.
  [...completedExercises].forEach((id) => {
    if (!nextPlan.includes(id)) {
      completedExercises.delete(id);
    }
  });

  practiceCards.forEach((card) => {
    card.classList.remove("is-completing");
  });

  savePracticeHistory();
  render();
  planDialog.close();
});