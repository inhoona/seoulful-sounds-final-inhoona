// --- Mood Button Click Handler ---
const buttons = document.querySelectorAll(".mood-btn");

buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        const mood = btn.dataset.mood;
        
        // 1. Save the selected mood to the browser's local storage
        localStorage.setItem('selectedMood', mood);
        
        // 2. Add visual feedback (optional, but good practice)
        buttons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        // 3. Navigate to the results page after a brief delay for visual feedback
        setTimeout(() => {
            window.location.href = 'results.html';
        }, 200);
    });
});

// Optional: Apply active state on page load if a mood was previously selected
document.addEventListener('DOMContentLoaded', () => {
    const savedMood = localStorage.getItem('selectedMood');
    if (savedMood) {
        const activeBtn = document.querySelector(`.mood-btn[data-mood="${savedMood}"]`);
        if (activeBtn) {
            activeBtn.classList.add("active");
        }
    }
});