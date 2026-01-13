function showPopup(title, desc, callback) {
    document.getElementById("popupTitle").innerText = title;
    document.getElementById("popupDesc").innerText = desc;

    const bg = document.getElementById("popupBg");
    bg.style.display = "flex";

    document.getElementById("popupBtn").onclick = () => {
        bg.style.display = "none";
        if (callback) callback();
    };
}
