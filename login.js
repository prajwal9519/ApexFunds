const modal = document.getElementById("loginModal");
const getStarted = document.querySelector(".getstarted-btn");
const closeBtn = document.querySelector(".close-btn");

// OPEN
getStarted.addEventListener("click", () => {
    modal.classList.remove("hidden");
    setTimeout(() => modal.classList.add("active"), 20);
});

// CLOSE (X)
closeBtn.addEventListener("click", () => {
    modal.classList.remove("active");
    setTimeout(() => modal.classList.add("hidden"), 300);
});

// CLOSE WHEN CLICKING OUTSIDE
modal.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.classList.remove("active");
        setTimeout(() => modal.classList.add("hidden"), 300);
    }
});


const login = document.querySelector(".login");

login.addEventListener("click", () => {
    modal.classList.remove("hidden");
    setTimeout(() => modal.classList.add("active"), 20);
});







