# Guitar Daily

**Latest mockups:** [Mobile](mockups/mobile-370.jpg) · [Desktop](mockups/desktop-1440.jpg)  
**Live site:** [Guitar Daily](https://sz5165-bot.github.io/f26-nyu-project-shikuan-zhu/)

## Project Log

### Week 13

### Week 12 — December 5, 2026

**Goal:** Add meaningful motion and make exercise completion controls easier to identify.

**What changed:** I gave the completion controls visible borders and a minimum height of 44px, responding to Yichen’s uncertainty about where to click. Completed cards now briefly scale up by 7% and return to their original size over 320ms. Card colors transition smoothly, and Continue Practice changes from green to purple on hover, then returns to green when the pointer leaves.

**Why this motion:** The card pop confirms a successful completion action. It plays only when an exercise is marked complete, not when completion is cancelled or saved progress is restored after refreshing. The hover transition helps identify Continue Practice as interactive.

**Design decision:** I tried a “Done! How did it feel?” shortcut below the cards but removed it because it added space and disrupted my layout. Making Daily Reflection easier to find remains a usability follow-up.

**Accessibility:** A prefers-reduced-motion media query disables the transitions and card animation for users who prefer reduced motion.

**What was hard, and what I tried:** The original color transition felt too subtle. I compared button press, card pop and combined hover effects in an interactive preview. I chose the card pop and increased its scale from 1.015 to 1.07. I also learned to remove the animation class before adding it again so repeated completion actions can replay the effect.

**Testing:** Code review and simulated interaction tests confirmed that completion triggers the animation class, cancellation removes it, and refresh recovery does not trigger it. Final browser testing of the animation, hover colors, reduced-motion behavior and layouts at 375px and 1440px is pending.

**Next steps:** Test the final motion on GitHub Pages and revisit access to Daily Reflection without adding another content block.

**AI use:** I used AI help debug changes I did not fully understand. Comparing the original and revised code helped me understand how CSS keyframes control the effect while JavaScript decides when it plays.

### Week 11 — November 23, 2026

**Main user story:** As a beginner guitar player, I want to practice for 15 minutes every day and track my progress so I can build a consistent practice habit.

**Live page:** [Guitar Daily](https://sz5165-bot.github.io/f26-nyu-project-shikuan-zhu/)

**Punch list results**
- Must-ship items finished:
  - Saved completed exercise IDs and confirmed refresh recovery through AI-assisted live-browser testing.
  - Replaced the fixed Saturday label with the actual local weekday.
  - Stored records by date and generated the current Monday-to-Sunday week. Date rollover and previous-record retention passed simulated tests.
- Items I cut, and why:
  - Plan editing and customization: I kept one beginner routine to focus on reliable progress tracking.
- View plan remains an unimplemented supporting feature. Both plan controls are disabled and visibly explained.
- Remaining verification: browser testing across an actual date change.

**What my user test showed:** YICHEN XIANG completed all three tasks. They briefly hesitated over whether to click the card background or the status text, and needed time to find Daily Reflection. I recorded clearer exercise controls and easier access to reflection as usability follow-ups. Saving progress and replacing sample weekly records were separate issues identified through my story audit.

**What changed since my Week 4 mockup, and why (if anything):** I kept the overall layout and placed completion controls inside the existing cards. Incomplete cards now use purple, gray and purple; completed cards turn green. I replaced the mockup’s sample progress with real records, so a new user starts at 0 / 3 instead of having Chords already completed. I also added explanations for unavailable plan controls and browser-based storage.

**The hardest problem this semester, and how I solved it:** Keeping the cards, daily progress and weekly total consistent was the hardest part. I replaced a counter with a Set of completed exercise IDs and used `render()` to calculate the displays from that state. This week, I added dated records so progress can be restored without saving individual visual changes.

**Final live-site testing:** I testing on GitHub Pages confirmed that completion and cancellation survived refresh, all three reflection choices displayed the correct feedback, and repeated clicks kept progress consistent. No Console errors or warnings were captured. The page had no horizontal overflow at 375px or 1440px. Date rollover and week boundaries passed simulated tests; browser testing across an actual date change remains unverified.

**What I'd build next if I had more time:** I would add plan customization and save reflection choices by date. Current practice records are stored only in the same browser and are not synced across devices.

**AI use:** I used AI to help investigate code I did not fully understand, especially saving a Set as an array, restoring records and handling date changes. AI provided code comparisons and explained how the saved data connects to `render()`. I reviewed the changes step by step; automated checks do not replace my final browser testing.

#### USER STORY AUDIT

**MAIN STORY:** As a beginner guitar player, I want to practice for 15 minutes every day and track my progress so I can build a consistent practice habit.

**Criterion 1:** The user can follow a clear 15-minute daily practice routine.
- **Status:** ✅ Done
- **Notes:** The page displays three exercises—Chords, Rhythm and Song Section—with instructions and a five-minute duration each.

**Criterion 2:** The user can mark exercises complete and see their progress.
- **Status:** ✅ Done
- **Notes:** Completing or cancelling an exercise updates its appearance, button, daily count and progress bar. My previous browser test confirmed that repeated clicks kept the count between 0 / 3 and 3 / 3.

**Criterion 3:** The user can track practice across the week.
- **Status:** ✅ Done
- **Notes:** The page generates the current Monday-to-Sunday week using local dates and saved practice records. Completing all three exercises marks today complete; cancelling one removes that mark. Browser testing confirmed today's updates. Historical-record retention and week boundaries passed simulated tests.

**Criterion 4:** The user can view and edit their practice plan.
- **Status:** Cut from this semester's interactive scope.
- **Notes:** The fixed beginner routine and plan summary remain visible. Plan editing was cut to prioritize reliable practice tracking. A separate View plan feature was not built. Both controls are disabled and have a visible explanation.

**Criterion 5:** The user’s practice records are saved between visits.
- **Status:** ✅ Done
- **Notes:** Completed exercise IDs are saved by date in localStorage. AI-assisted live-browser testing confirmed that completion and cancellation survived refresh. Records stay in the same browser and are not synced across devices.

**Changes since Week 1:** The main goal remains daily practice and progress tracking. Saved practice records are now implemented in the browser. Plan editing and customization were cut from this semester's scope. The project uses one fixed beginner routine, reversible completion and reflection feedback.

#### USER TEST NOTES

**Maker:** Shikuan Zhu
**Tester:** YICHEN XIANG

**Who the user is:** A beginner guitar player who wants a manageable daily routine and a clear way to track practice progress.

**Task 1 (full main story):** Imagine you have 15 minutes to practice guitar. Find today’s routine, record all three exercises as finished, and check how this affects your daily and weekly progress.

- **Completed?** Yes.
- **Where they hesitated or got stuck:** No obvious hesitation was observed. The visual layout and practice sequence were easy to follow.
- **What they said they expected:** A clear practice sequence with visible progress updates.

**Task 2:** You accidentally recorded an exercise as finished. Correct your progress so it reflects what you actually completed.

- **Completed?** With trouble.
- **Where they hesitated or got stuck:** The tester briefly hesitated over whether to click the card background or the status text, then successfully cancelled completion.
- **What they said they expected:** A clearer indication of which part of the card was clickable.

**Task 3:** After finishing today’s practice, express how difficult it felt and see how the page responds.

- **Completed?** With trouble.
- **Where they hesitated or got stuck:** The tester needed time to find Daily Reflection because it was farther down the page.
- **What they said they expected:** Reflection choices that were easier to find after completing the exercises.

**Tester’s one-line takeaway (summarized from observations):** Make exercise controls more obvious and make Daily Reflection easier to find.

#### PUNCH LIST

**MUST SHIP**

- [x] Save completed exercise IDs and restore them after refreshing.
  Source: Story audit, Criterion 5.
  Verification: AI-assisted live-browser testing.

- [x] Replace the fixed Saturday label with the actual local weekday.
  Source: Story audit, Criterion 3.
  Verification: Live page displayed the correct weekday.

- [x] Store practice results by date and display real weekly history.
  Source: Story audit, Criteria 3 and 5.
  Verification: Today's updates passed live-browser testing.
  Date rollover and history retention passed simulated tests.

**NICE TO HAVE — NOT COMPLETED**

- Add a separate View plan feature.
  Source: Story audit, Criterion 4.
  The routine is already visible on the main page.

- Make the exercise completion controls easier to identify.
  Source: User test, Task 2.
  The tester completed the task but briefly hesitated.

- Make Daily Reflection easier to find after practice.
  Source: User test, Task 3.
  The tester found it after searching.

**CUT**

- Plan editing and customization: I kept one beginner routine
  to focus on reliable daily and weekly progress tracking.

**REMAINING VERIFICATION**

- Test the page across an actual local date change in the browser.

### Week 10 — November 22, 2026

**Event Plan**

- **User story:** As a beginner guitar player, I want feedback based on how practice felt and the ability to correct my completion choices.
- **The event:** A `change` event on the existing reflection radio buttons reads `event.target.value`. The exercise buttons continue using clicks to toggle completion.
- **State:** `selectedFeeling` starts at `"just-right"`. A `Set` stores completed exercise IDs, starting with Chords. Exercises can now be completed or cancelled independently.
- **My function:** `getReflectionMessage(feeling)` accepts a feeling value and returns feedback text. `render()` uses the result in the existing reflection heading.


**What changed:** I connected the reflection choices to feedback without adding a new section. I also made all three exercise buttons reversible. Completing or cancelling an exercise updates its card, daily progress and weekly total.

**Why redraw on every event:** Each handler changes state and calls `render()` instead of updating individual parts of the page. This keeps the feedback, selected option, cards and counts consistent when the interactions are used together.

**What was hard, and what I tried:** The previous code disabled completed buttons and required a fixed order. To allow cancellation, I changed the handler to add or delete the exercise ID and let `render()` calculate each card’s appearance. I also used `white-space: pre-line` to display the feedback’s line breaks.

**What happened when I tried to break it:** I tested repeatedly toggling the "Reflection" option and switching between different practice statuses. After deselecting the "Chords" exercise, the progress was displayed as `0 / 3`; upon completing all exercises, the progress updated to `3 / 3`, and 5 days of practice were recorded. When one of the exercises was subsequently deselected, the weekly total returned to 4 days practiced. The "Reflection" option remained selected, and the weekly practice list continued to show 7 entries.

**My browser test:** I tested all three reflection choices and confirmed that each displayed the correct feedback. Repeatedly completing and cancelling exercises kept the daily progress between 0 / 3 and 3 / 3. The weekly total changed to 5 days when all exercises were complete and returned to 4 after cancellation. Both interactions worked together without losing the selected feeling, and the weekly list stayed at seven entries. No red errors appeared in the Console.

**What I learned or changed my mind about:** A completion action does not have to be permanent. Storing exercise IDs lets me add and remove choices while deriving the count, rather than manually increasing and decreasing several displays.

**Question for Joey:** For reversible exercise completion, is a toggle button with `aria-pressed` appropriate, or would a checkbox with a `change` event be clearer?

**Next week's goal:** Explore saving feelings and completed exercises by date and restoring them after a refresh.

**AI use:**My primary use of AI this week involved getting assistance with code changes I didn’t yet fully grasp—specifically, replacing fixed-sequence logic with a reversible completion mechanism. The AI ​​explained how `Set.add()` and `Set.delete()` affect state and helped me simulate repeated operations.

---

### Week 9 — November 15, 2026

**Render Plan**

- **User story:** As a beginner guitarist, I want my exercise cards and progress totals to stay in sync so I know what I still need to practice.
- **State:** Replace the click counter with a `Set` of completed exercise IDs, starting with `chords`.
- **What changes it:** Keep Rhythm → Song Section in order. Each valid click adds that exercise’s ID and calls `render()`.
- **What `render()` draws:** Move the card updates and weekly list into `render()`. Call it on page load and after each valid click. Clear the old list before looping through `practiceWeek`.
- **The `if` inside the loop:** Mark the sample day labeled “today” complete only when all three exercises are done. Keep the original status for every other day.
- **What else `render()` works out:** Calculate the daily count and weekly total, update the progress bar, and enable the next exercise button.

**What changed:**

**Patching vs. rendering:** Last week, the click handler directly changed the card color, button label, and progress bar. This week, the handler records the completed exercise ID and calls `render()`. The same function runs on page load and after each valid click, so the cards, progress bar, and weekly record all reflect the same state.

**What was hard, and what I tried:** I closed `render()` with `});` instead of `}`, which caused a syntax error. After fixing the closing brace, I added `render();` at the end of the script so the weekly list would appear before the first click.

**What happened when I tried to break it:** When I initially attempted the "song section" in my code, the count showed as 1/3. After each operation was completed, no repetition of any practice was calculated. Moreover, the selection here is one-time and cannot be cancelled. The weekly list still remains at seven items until all three exercises are completed, and then the total number of days changes from four days to five days.

**What I learned or changed my mind about:** I learned that I can store which exercises are complete and calculate the count whenever I draw the page. I also learned why I need to clear the weekly list before rebuilding it: otherwise, each call to `render()` would append another seven days.

**Question for Joey:** If I save completed exercise IDs in `localStorage`, how should I reset today’s progress when the date changes while keeping yesterday’s result in the weekly record?

**Next week's goal:** Save the daily progress, restore the data after refreshing, and then explore how to integrate the completed dates into the weekly records. And I also want to try setting the daily progress to a mode where it can be cancelled by simply clicking again here. Further consideration is needed.

**AI use:** I shared my code with AI when I couldn’t tell why the page wasn’t updating. I asked it to point out the exact lines causing the problem and explain the difference between a syntax error and a function that was defined but never called on page load. I also used AI to simulate repeated and out-of-order clicks.


### Week 8 — November 8, 2026

**State Plan**

- **User story:** As a beginner guitar player, I want to mark each exercise complete so I can see what I still need to practice today.
- **What does the page remember?** The number of completed exercises, stored in `practiceStepsCompleted`.
- **What does it start at?** 1 out of 3, matching the mockup where Chords is already complete.
- **What changes it?** Clicking **Mark complete** on the current exercise card.
- **What does the user see?** The card turns green, gains a checkmark, and shows **Completed**. The count and progress bar update.
- **What does the `if/else` decide?** If all three exercises are complete, show the final count. Otherwise, enable the next exercise’s button.

**What changed:** I moved the completion controls into the existing status area of the Rhythm and Song Section cards.

**What was hard, and what I tried:** My first approach added a button and message below the cards, which took up extra space. I moved the controls into the cards and reused the mockup’s green completion style.

**What happened when I tried to break it:** In an AI-assisted simulation, trying Song Section first kept the count at 1. Repeating Rhythm after completing it kept the count at 2. Once both exercises were complete, repeated actions could not push the count past 3. Live Server testing is still pending.

**What I learned or changed my mind about:** Updating a variable does not automatically update the page. I had to use the new count to update the progress bar, the card and the next button.

**Question for Joey:** My page goes back to 1 / 3 when I refresh it. If I save the completed count in the browser, how can I use it to restore the cards and buttons without saving each visual change separately?

I use practiceStepsCompleted - 1 to find the next button because Chords starts out complete and has no button. If I add more exercises later or let users complete them in any order, how should I change the way I track progress?

**Next week's goal:** Save daily progress between visits and explore connecting it to the weekly record.

**AI use:** I used AI to help debug problems I couldn’t solve on my own. After I moved the buttons into the practice cards, I wasn’t sure why the progress stopped updating. I shared my code and asked AI to explain where the HTML and JavaScript no longer matched. I learned that my script was still looking for a button I had removed. 

I updated the code to use the new buttons and asked AI to help me check what would happen if someone clicked twice or tried to skip an exercise.

------------------------

## **Instructions**

### **Step-by-Step: Getting Set Up**

**1\. Click the green "Use this template" button**

This creates a brand new repository under your own GitHub account, pre-loaded with the starting files.

**2\. Name your repository**

Use this naming convention:

`nyu-f26-lastname-firstname`

**3\. Click "Create repository from template"**

GitHub copies the files and takes you to your new repo page.

**4\. Click the green "Code" button → "Create Codespace"**

**5\. Wait about 15 minutes while it boots up**

This is normal. Codespaces is spinning up a virtual computer for you in the cloud, installing dependencies, and opening VS Code in your browser. Grab a sip of water while it loads.

**6\. You're ready**

When the browser tab opens to VS Code, open the `style.css` file in the file explorer on the left. The base styles are already written for you, and each rule has **STEP** comments showing where the grid properties go. That's your starting point — we'll type the grid code together in class, one step at a time.

---

## **GitHub Codespaces — A Brief Guide**

### **What Is It?**

Codespaces is a development environment that runs entirely in your browser. Instead of installing software on your own computer, you get a virtual computer in the cloud — pre-configured and ready to code — that you access through a web browser. Microsoft (which owns GitHub) hosts it.

### **What It Saves Us From**

Normally, getting a development environment set up requires installing and configuring a bunch of tools:

- A code editor (VS Code)
- A terminal (command line)
- Git (version control)
- Node.js, Python, or whatever runtime the project needs
- Extensions, themes, settings

Each one of these can break in unique ways depending on your operating system, your computer's permissions, or just bad luck. **Codespaces eliminates all of that.** You click one button and you're in a fully working environment. No "it works on my machine" problems.

### **How It Works (High Level)**

1. A project lives in a GitHub repository.
2. You click the green **Code** button and select **Open with Codespaces**.
3. GitHub spins up a lightweight virtual machine running Linux, installs the project's dependencies automatically, and opens a browser-based version of VS Code.
4. You code, save, and commit just like you would on your local machine.
5. When you're done, you stop the Codespace. Next time you come back, everything is exactly where you left it.

The environment is defined by a file called `devcontainer.json` (or `.devcontainer/`) in the repository. It's like a recipe that tells GitHub "this project needs X, Y, and Z."

### **The Catch: It's Slow to Start (And Why)**

A cold start takes **1–3 minutes**. Here's why:

- **A new virtual machine has to boot.** Codespaces isn't "running" until you open it. There's no always-on computer — one is created for you on demand. That means spinning up an OS from scratch.
- **Your dependencies install.** If the project requires packages or libraries, Codespaces runs the install process when it starts. This is the same `npm install` or `pip install` you'd run locally — it just happens automatically.
- **Extensions and settings sync.** VS Code loads your extensions, themes, and preferences from your GitHub account.

**Once it's running, it's fast.** The delay is only on the first launch of the day (or after you've manually stopped the Codespace). If you keep it open between sessions, there's no wait.

### **Tips**

- **Don't close your Codespace mid-session.** Just leave the tab open. If you close it, stop the Codespace from the GitHub dashboard so it doesn't eat into your monthly usage hours.
- **Your work is saved automatically.** Even if the Codespace stops, the files are stored on GitHub. You won't lose anything.
- **You get a fixed number of free hours per month** through the GitHub Student Developer Pack. A cold start uses some of those hours just booting up, so it's worth keeping one Codespace alive while you're actively working.
- **If you need to work offline,** you can always install VS Code and Git locally instead but it does take some set up — Codespaces is a convenience, not a requirement.

## **Weekly Update — JavaScript Arrays and Dynamic Content**

### Latest Mockup

[View the latest mockup](mockups/guitar-daily-mobile.pdf)
[Mobile mockup — 370px](mockups/mobile-370.jpg)
[Desktop mockup — 1440px](mockups/desktop-1440.jpg)

### Main Changes

- Created a separate script.js file and linked it to index.html.
- Created seven objects representing a sample week of guitar practice.
- Replaced the hard-coded weekly records with dynamically generated content.
- Added the original logo, menu icon, guitar, record, and sticker images.
- Organized the page into a single vertical layout matching the mobile mockup.

### Data Displayed

The practiceWeek array contains seven daily practice records.

Each object includes:

- day: the full name of the day
- shortLabel: the letter displayed above the daily marker
- status: the practice status
- completed: whether practice was completed
- today: whether the record represents the sample current day

The data is based on the mockup. It displays four completed days and Saturday in progress.

### How JavaScript Creates the HTML

The script selects the week-container element using getElementById().

A forEach() loop goes through the practiceWeek array. For each object, document.createElement() creates an li and two span elements.

The script uses textContent to set the day label and status marker. It adds classes and attributes, then uses appendChild() to insert the generated elements into the container.

The script also counts the completed days and displays the weekly total.

Keeping data in an array allows the weekly content to be updated without rewriting repeated HTML.

### Challenges and Solutions

Combining earlier styles with new layout changes created conflicting CSS rules. Incomplete removal of the desktop layout also left an unmatched brace.

I resolved this with assistance by consolidating the CSS into one vertical layout and removing leftover desktop rules. I also removed an extra closing section tag and invalid nested comments from the HTML.

### Goals Before Next Week

- Add interactive exercise completion.
- Connect exercise completion to weekly progress.
- Explore saving practice and reflection choices between visits.

## **Structure Audit — October 26, 2026**

### Fixed today:

-Fixed the sizing and responsiveness of certain fonts.

### Still missing:

- Confirm the required desktop layout.
- Add any missing section or content found during the audit.

### One thing I couldn't figure out:

- My current page follows the 375px mobile mockup. Should I also implement the desktop layout before the next layout assignment?

## Layout Audit

This checklist is based on my current repository review.
Additional items from my classroom audit should be added here.

- [x] Confirm that all six designed sections exist.
- [x] Confirm that the weekly records are generated from an array.
- [x] Fix the README headings and mockup link.
- [x] Add Grid to the page, Hero and practice cards.
- [x] Implement the responsive changes annotated in Assignment 4.
- [x] Check horizontal overflow at 375px and 1440px.

--- 

## Weekly Update — CSS Grid and Responsive Layout

### Main Changes

- Added named Grid areas for the page layout.
- Used Grid for the Hero and three practice cards.
- Added responsive layouts while keeping the JavaScript weekly records.

### Layout Decisions

Mobile uses one column. Desktop places the Hero text beside the artwork, displays the practice cards in a row, and arranges the three supporting sections in columns.

The cards use auto-fit and minmax() to adjust to available space. Navigation, card footers and button groups use Flexbox for single-row alignment. Text remains in normal flow.

### Responsive Changes

Following my Assignment 4 annotations, I chose 1024px for the desktop layout. A tablet query adds space between 600px and 1023px.

### Challenges and Solutions

I removed duplicate desktop media queries and fixed the card wrapper so all three cards are direct children of the Grid container.

### Remaining Work

The desktop page still shows the Daily Reflection heading, unlike the mockup. Typography, artwork spacing and horizontal overflow need browser checks at 375px and 1440px.

### Next Goals

- Finish browser checks and spacing adjustments.
- Create the 1440px comparison screenshot.
- Plan interactive exercise completion.

### AI Assistance

AI helped me review the code and understand why Grid only arranges direct children. Comparing the changes also clarified when to use Grid for layout and Flexbox for component rows.

---
