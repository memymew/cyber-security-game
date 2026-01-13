// Game Engine for Sketch Style Design
// Handles the "Story -> Question" flow for all levels.

let currentScenes = [];
let currentSceneIndex = 0;
let currentScore = 0;
let currentLevel = 1;

// Load initial score if exists
if (localStorage.getItem("tempScore")) {
    currentScore = Number(localStorage.getItem("tempScore"));
}

function startLevel(level, scenes) {
    currentLevel = level;
    currentScenes = scenes;
    currentSceneIndex = 0;
    renderScene();
}

function renderScene() {
    const container = document.getElementById("scene-container");
    container.innerHTML = ""; // Clear previous content

    if (currentSceneIndex >= currentScenes.length) {
        finishLevel();
        return;
    }

    const sceneData = currentScenes[currentSceneIndex];

    // Step 1: Render Story View
    const storyDiv = document.createElement("div");
    storyDiv.className = "scene-story fade-in";

    // Calculate Progress
    const totalScenes = currentScenes.length;
    const currentStep = currentSceneIndex + 1;
    const pageTitle = document.title; // e.g., "ด่าน 1 — SMS หลอกลวง"

    // Only show progress for actual game levels (Level > 0)
    let progressHtml = "";
    if (currentLevel > 0) {
        const progressText = `${pageTitle} — ${currentStep}/${totalScenes}`;
        progressHtml = `<div class="level-progress">${progressText}</div>`;
    }

    storyDiv.innerHTML = `
        <div class="section">
            ${progressHtml}
            <h1 class="story-text">${sceneData.story}</h1>
            <div style="position: relative; display: inline-block;">
                <img src="${sceneData.img}" alt="Story Image" class="sketch-img">

            </div>
            <button class="next-btn sketch-btn" onclick="showQuestion()">ไปต่อ ▶</button>
        </div>
    `;
    container.appendChild(storyDiv);
}

function showQuestion() {
    const container = document.getElementById("scene-container");
    container.innerHTML = ""; // Clear story view

    const sceneData = currentScenes[currentSceneIndex];

    // Step 2: Render Question View
    const questionDiv = document.createElement("div");
    questionDiv.className = "scene-question fade-in";

    let optionsHtml = "";
    sceneData.options.forEach((opt, index) => {
        // Check if option is correct based on index matches sceneData.correct
        // We pass the index to the handler
        optionsHtml += `<button class="sketch-btn" onclick="handleAnswer(${index})">${opt}</button>`;
    });

    // Calculate Progress
    let progressHtml = "";
    if (currentLevel > 0) {
        const progressText = `${document.title} — ${currentSceneIndex + 1}/${currentScenes.length}`;
        progressHtml = `<div class="level-progress">${progressText}</div>`;
    }

    questionDiv.innerHTML = `
        <div class="section">
            ${progressHtml}
            <h1 class="story-text">${sceneData.question}</h1>
            
            <div class="options-group">
                ${optionsHtml}
            </div>

            <div style="position: relative; display: inline-block;">
                 <!-- Reuse image or show a generic 'thinking' image if available, for now reuse scene image or keep it simple -->
                 <!-- User asked for separated pages, maybe we don't need image here or use a smaller one? 
                      The request said "1 page story, 1 page question". Let's show the image again but maybe smaller or same. -->
                <img src="${sceneData.questionImg || sceneData.img}" alt="Question Image" class="sketch-img" style="max-width: 250px;">

            </div>
        </div>
    `;
    container.appendChild(questionDiv);
}

function handleAnswer(selectedIndex) {
    const sceneData = currentScenes[currentSceneIndex];

    // Check for "All Correct" mode (Intro) or specific feedback per option
    if (sceneData.correct === -1 || (sceneData.reasons && sceneData.reasons[selectedIndex])) {
        const msg = sceneData.reasons ? sceneData.reasons[selectedIndex] : sceneData.reason;
        // Keep title generic or custom? "ยินดีต้อนรับ" or "ดีเลย!"?
        // Let's use a flag or just reuse showPopup with true implies "Good".
        // But title "ถูกต้อง! 🎉" doesn't fit weather question.
        // Let's modify showPopup to accept custom title OR infer it.
        // Quickest way: Use isCorrect=true but update showPopup to handle Title override if needed?
        // Or better: Just change logic inside handleAnswer to pass title.

        customPopup("วันนี้เป็นวันที่ดี!", msg, true);
        return;
    }

    const isCorrect = (selectedIndex === sceneData.correct);

    if (isCorrect) {
        currentScore++;
        localStorage.setItem("tempScore", currentScore);
        showPopup(true, sceneData.reason);
    } else {
        showPopup(false, sceneData.reason);
    }
}

function customPopup(title, msg, isNext) {
    let popup = document.getElementById("custom-popup");
    if (!popup) {
        popup = document.createElement("div");
        popup.id = "custom-popup";
        popup.className = "popup-overlay";
        document.body.appendChild(popup);
    }

    popup.innerHTML = `
        <div class="popup-content">
            <h2>${title}</h2>
            <p>${msg}</p>
            <button class="sketch-btn" onclick="closePopupAndNext()">ไปต่อ</button>
        </div>
    `;
    popup.style.display = "flex";
}

function showPopup(isCorrect, reason) {
    // Create popup element dynamically if not exists
    let popup = document.getElementById("custom-popup");
    if (!popup) {
        popup = document.createElement("div");
        popup.id = "custom-popup";
        popup.className = "popup-overlay";
        document.body.appendChild(popup);
    }

    const title = isCorrect ? "ถูกต้อง! 🎉" : "ยังไม่ใช่นะ 😢";
    const btnText = "ไปข้อต่อไป";

    popup.innerHTML = `
        <div class="popup-content">
            <h2>${title}</h2>
            <p>${reason}</p>
            <button class="sketch-btn" onclick="closePopupAndNext()">${btnText}</button>
        </div>
    `;
    popup.style.display = "flex";
}

function closePopupAndNext() {
    document.getElementById("custom-popup").style.display = "none";
    currentSceneIndex++;
    renderScene();
}

function finishLevel() {
    // Save score or handle end of level
    localStorage.setItem("lastScore", currentScore);
    // Determine next level or result
    if (currentLevel === 0) {
        window.location.href = "select-level.html";
    } else if (currentLevel < 4) {
        // Ensure the next level file exists. Assuming level1 -> level2 -> level3 -> level4
        window.location.href = `level${currentLevel + 1}.html`;
    } else {
        window.location.href = "result.html";
    }
}
