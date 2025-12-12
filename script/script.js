// --- Global State Variables ---
window.currentMood = null;
let player = null; // Variable to hold the YouTube Player object

// --- Korean Song Recommendation Data ---
const songDatabase = {
    happy: { playlistId: "PLRzQGcdMDI5SI_nz0OY027JmLdbRVhhot" },
    sad: { playlistId: "PLRzQGcdMDI5QAwie5hLLXZVn5q3tqJyvt" },
    excited: { playlistId: "PLRzQGcdMDI5R5AN6qMhE5PBbBtbYM_AzZ" },
    sleepy: { playlistId: "PLRzQGcdMDI5RLI3IYphtbilAu-rdi2ZUf" },
    studious: { playlistId: "PLRzQGcdMDI5SQFZbPkwyoaWTLdRLhaymp" },
    surprise: { playlistId: "PLRzQGcdMDI5R6GvCEGjdwOUqkYrFoEFPi" },
    motivated: { playlistId: "PLRzQGcdMDI5Qz_bLWmh0qhVh038XFX36K" },
    romantic: { playlistId: "PLRzQGcdMDI5QHN2u74dPt41NH8AjxyS3d" }
};

// --- YouTube API Initialization Function (Required) ---
// This function runs automatically when the API script loads.
window.onYouTubeIframeAPIReady = function() {
    // We only initialize the player once a mood is selected.
    // This function will wait until it's called later in showSong().
    console.log("YouTube IFrame API Ready.");
};


// --- Core Function: Initializes or Loads the Playlist ---
// --- Core Function: Initializes or Loads the Playlist (FINAL FIX) ---
function loadPlaylist(mood) {
    const playlistId = songDatabase[mood].playlistId;
    const resultEl = document.getElementById("result");
    
    // 1. Show the result card
    resultEl.classList.remove("hidden");

    if (!player) {
        // A. PLAYER INITIALIZATION (First run)
        // We initialize with the specific playlist ID and autoplay/shuffle flags.
        player = new YT.Player('youtube-embed', {
            height: '250', 
            width: '100%', 
            playerVars: {
                'autoplay': 1,
                'rel': 0,
                'controls': 1,
                'listType': 'playlist',
                'list': playlistId,
                'shuffle': 1 // Keep shuffle for a random start
            },
            events: {
                'onReady': (event) => {
                    console.log(`Player ready. Loading playlist: ${playlistId}`);
                    event.target.playVideo();
                }
            }
        });
    } else {
        // B. EXISTING PLAYER (Subsequent mood selection)
        // FIX: Use loadPlaylist with only the essential 'list' parameter.
        // This is the most direct way to tell the player to switch playlists.
        player.loadPlaylist({
            list: playlistId
        });
        
        // Ensure playback starts immediately after loading the new playlist
        player.playVideo();
    }

    // Update the 'View Playlist' Link (Same as before)
    const link = document.getElementById("youtube-link");
    link.href = `https://www.youtube.com/playlist?list=${playlistId}`; 
}

// --- Mood Button Click Handler ---
const buttons = document.querySelectorAll(".mood-btn");
buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        const mood = btn.dataset.mood;
        window.currentMood = mood; 
        
        // Update visual state
        buttons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        
        // Update description (since you removed title/artist)
        document.getElementById("description").textContent = `Playing songs for the ${mood} mood.`;
        
        // Load the new playlist
        loadPlaylist(mood);

        // Scroll to the result section
        document.getElementById("result").scrollIntoView({ behavior: 'smooth' });
    });
});


// --- FIX: Function to handle the "Next Song" button click ---
function handleNextSong() {
    if (player) {
        // This is the API call for a true "Next" skip!
        player.nextVideo();
    } else {
        console.warn("Player not initialized. Select a mood first.");
    }
}

// Attach Event Listener for the Next Song button 
document.addEventListener('DOMContentLoaded', () => {
    const nextBtn = document.getElementById("next-song-btn");
    
    // The if(nextBtn) ensures we don't try to add a listener if the button isn't found in HTML
    if (nextBtn) {
        nextBtn.addEventListener('click', handleNextSong);
    }
});