// --- Global State Variables ---
let player = null; // Variable to hold the YouTube Player object

// --- Korean Song Recommendation Data 
const songDatabase = {
    happy: { playlistId: "PLRzQGcdMDI5SI_nz0OY027JmLdbRVhhot", description: "A bright, bubbly indie track that lifts your spirits instantly." },
    sad: { playlistId: "PLRzQGcdMDI5QAwie5hLLXZVn5q3tqJyvt", description: "Emotional vocals and soft instrumentals perfect for reflective moods." },
    excited: { playlistId: "PLRzQGcdMDI5R5AN6qMhE5PBbBtbYM_AzZ", description: "High energy, intense beats — perfect when you're hyped." },
    sleepy: { playlistId: "PLRzQGcdMDI5RLI3IYphtbilAu-rdi2ZUf", description: "Soft, warm vocals that feel like a lullaby." },
    studious: { playlistId: "PLRzQGcdMDI5SQFZbPkwyoaWTLdRLhaymp", description: "Calm and steady — ideal background music while focusing." },
    surprise: { playlistId: "PLRzQGcdMDI5R6GvCEGjdwOUqkYrFoEFPi", description: "A bold, stunning track perfect for unexpected feelings." },
    motivated: { playlistId: "PLRzQGcdMDI5Qz_bLWmh0qhVh038XFX36K", description: "Warm and emotional — gives you the push you need." },
    romantic: { playlistId: "PLRzQGcdMDI5QHN2u74dPt41NH8AjxyS3d", description: "Soft, sweet, and dreamy — perfect for romantic moods." }
};

// Get the current mood from Local Storage
const currentMood = localStorage.getItem('selectedMood');

// --- YouTube API Initialization Function (Required) ---
window.onYouTubeIframeAPIReady = function() {
    if (currentMood && songDatabase[currentMood]) {
        loadPlaylist(currentMood);
    } else {
        // If no mood is selected, redirect back to the home page
        window.location.href = 'index.html';
    }
};

// --- Core Function: Initializes the Player ---
function loadPlaylist(mood) {
    const data = songDatabase[mood];
    const playlistId = data.playlistId;

    // Update page content
    document.getElementById('results-title').textContent = `${mood} Sounds`;
    document.getElementById('results-tagline').textContent = `Here's a curated playlist for when you're feeling ${mood.toLowerCase()}.`;
    document.getElementById("description").textContent = data.description;
    document.getElementById("youtube-link").href = `https://www.youtube.com/playlist?list=${playlistId}`;

    // Initialize the player
    player = new YT.Player('youtube-embed', {
        height: '250', 
        width: '100%', 
        playerVars: {
            'autoplay': 1,
            'rel': 0,
            'controls': 1,
            'listType': 'playlist',
            'list': playlistId,
            'shuffle': 1
        },
        events: {
            'onReady': (event) => {
                event.target.playVideo();
            }
        }
    });
}

// --- NEW: Keyboard Shortcut Handler ---
document.addEventListener('keydown', (event) => {
    // Only proceed if the player is initialized and the user isn't typing in an input field
    if (!player || event.target.tagName === 'INPUT' || event.target.tagName === 'TEXTAREA') {
        return;
    }

    switch (event.code) {
        case 'Space':
            event.preventDefault(); // Prevent spacebar from scrolling the page
            if (player.getPlayerState() === YT.PlayerState.PLAYING || player.getPlayerState() === YT.PlayerState.BUFFERING) {
                player.pauseVideo();
            } else {
                player.playVideo();
            }
            break;

        case 'ArrowRight': // Right arrow key to skip
        case 'KeyN':       // 'N' key for next
            event.preventDefault();
            player.nextVideo();
            break;
            
        // You could add 'ArrowLeft' for player.previousVideo();
    }
});

// --- Event Listeners ---
document.addEventListener('DOMContentLoaded', () => {
    // 1. Next Song Button
    const nextBtn = document.getElementById("next-song-btn");
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
             if (player) {
                player.nextVideo();
            }
        });
    }

    // 2. Select Different Mood Button
    const changeMoodBtn = document.getElementById("change-mood-btn");
    if (changeMoodBtn) {
        changeMoodBtn.addEventListener('click', () => {
            // Clear the stored mood and go back to the home page
            localStorage.removeItem('selectedMood');
            window.location.href = 'index.html';
        });
    }
});