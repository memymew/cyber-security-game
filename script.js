let score = 0;
let sceneIndex = 0;

// โหลดคะแนนจาก localStorage ถ้ามี
if (localStorage.getItem("tempScore")) {
    score = Number(localStorage.getItem("tempScore"));
}

function chooseAnswer(isCorrect, explain, goNext) {
    if (isCorrect) {
        score++;
        localStorage.setItem("tempScore", score);
        showPopup("ถูกต้อง!", explain, goNext);
    } else {
        showPopup("ยังไม่ถูกนะ", explain, goNext);
    }
}

function nextScene(redirect) {
    window.location.href = redirect;
}
