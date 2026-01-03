// /* 
// =====================================================
//  JavaScript Events – Complete Connected Example
//  Every feature matches the PPT content.
// =====================================================
// */

// /* -------------------------------
//    1. UI EVENTS 
// ------------------------------- */
document.getElementById("btnWelcome").addEventListener("click", function () {
    document.getElementById("welcomeMsg").textContent = "Welcome to the Student Registration System!";
});

// Inline example from HTML (double-click)
function showDoubleClick() {
    document.getElementById("dblMsg").textContent = "Double-click detected!";
}

// Mouseover & mouseout
const hoverBox = document.getElementById("hoverBox");
hoverBox.addEventListener("mouseover", () => {
    document.getElementById("hoverResult").textContent = "Mouse entered!";
});
hoverBox.addEventListener("mouseout", () => {
    document.getElementById("hoverResult").textContent = "Mouse left!";
});


// /* -------------------------------
//    2. KEYBOARD EVENTS
// ------------------------------- */
document.getElementById("studentName").addEventListener("keydown", (e) => {
    document.getElementById("keyPressed").textContent = e.key;
});


// /* -------------------------------
//    3. FOCUS & BLUR EVENTS
// ------------------------------- */
const emailField = document.getElementById("emailField");

emailField.addEventListener("focus", () => {
    document.getElementById("focusMsg").textContent = "Email field is focused.";
});

emailField.addEventListener("blur", () => {
    document.getElementById("focusMsg").textContent = "Email field lost focus.";
});


// /* -------------------------------
//    4. FORM EVENTS
// ------------------------------- */
document.getElementById("department").addEventListener("change", (e) => {
    document.getElementById("formOutput").textContent =
        "Selected Department: " + e.target.value;
});

// Submit + preventDefault()
document.getElementById("registrationForm").addEventListener("submit", (e) => {
    e.preventDefault(); // stop page reload

    const name = document.getElementById("formName").value;
    const dept = document.getElementById("department").value;

    document.getElementById("formOutput").textContent =
        `Form Submitted → Name: ${name}, Department: ${dept}`;
});


// /* -------------------------------
//    5. DOCUMENT & WINDOW EVENTS
// ------------------------------- */

// DOMContentLoaded
document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("docMsg").textContent =
        "HTML document loaded & parsed!";
});

// Window resize
window.addEventListener("resize", () => {
    document.getElementById("resizeMsg").textContent =
        "Window size changed! Width: " + window.innerWidth;
});


// /* -------------------------------
//    6. MEDIA EVENTS
// ------------------------------- */

const video = document.getElementById("videoDemo");

video.addEventListener("play", () => {
    document.getElementById("videoStatus").textContent = "Video is playing...";
});
video.addEventListener("pause", () => {
    document.getElementById("videoStatus").textContent = "Video paused.";
});
video.addEventListener("ended", () => {
    document.getElementById("videoStatus").textContent = "Video ended.";
});


// /* -------------------------------
//    7. CLIPBOARD EVENTS
// ------------------------------- */

document.getElementById("copyField").addEventListener("copy", () => {
    document.getElementById("clipboardMsg").textContent = "Text copied!";
});

document.getElementById("copyField").addEventListener("cut", () => {
    document.getElementById("clipboardMsg").textContent = "Text cut!";
});

document.getElementById("copyField").addEventListener("paste", () => {
    document.getElementById("clipboardMsg").textContent = "Text pasted!";
});


// /* -------------------------------
//    8. DRAG & DROP EVENTS
// ------------------------------- */

const dragItem = document.getElementById("dragItem");
const dropZone = document.getElementById("dropZone");

dragItem.addEventListener("dragstart", () => {
    document.getElementById("dragMsg").textContent = "Dragging started...";
});

dropZone.addEventListener("dragover", (e) => {
    e.preventDefault(); // allow drop
});

dropZone.addEventListener("drop", () => {
    document.getElementById("dragMsg").textContent = "Item dropped!";
});


// /* -------------------------------
//    9. EVENT DELEGATION
// ------------------------------- */

document.getElementById("studentList").addEventListener("click", (e) => {
    const btn = e.target.closest(".delete");
    if (!btn) return;

    const li = btn.closest("li");
    li.remove();
});