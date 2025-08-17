let audio = new Audio();
let isPlaying = false;

function playSong(song) {
  audio.src = song; // Load the clicked song
  audio.play();
  isPlaying = true;
  document.getElementById("currentSong").textContent = "Now Playing: " + song;
  document.querySelector(".player button").textContent = "⏸ Pause";
}

function togglePlay() {
  if (isPlaying) {
    audio.pause();
    isPlaying = false;
    document.querySelector(".player button").textContent = "▶ Play";
  } else {
    audio.play();
    isPlaying = true;
    document.querySelector(".player button").textContent = "⏸ Pause";
  }
}
