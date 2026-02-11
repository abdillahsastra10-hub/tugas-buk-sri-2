const toggle = document.getElementById("modeToggle");
toggle.onclick = () => {
  document.body.classList.toggle("dark");
  toggle.textContent =
    document.body.classList.contains("dark")
    ? "🌞 Light Mode"
    : "🌙 Dark Mode";
};

function showDetail(title, desc, img) {
  document.getElementById("popupTitle").innerText = title;
  document.getElementById("popupDesc").innerText = desc;
  document.getElementById("popupImg").src = img;
  document.getElementById("popup").style.display = "block";
}

function closePopup() {
  document.getElementById("popup").style.display = "none";
}