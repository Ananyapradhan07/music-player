// ===== SELECT ELEMENTS =====
const audio = document.getElementById("audio");
const playBtn = document.getElementById("play");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const albumArt = document.getElementById("album-art");
const progress = document.getElementById("progress");
const songInput = document.getElementById("songInput");
const addSongBtn = document.getElementById("addSong");

// ===== SONG DATA =====
const songs = [
  { title: "Saint Avangeline", artist: "Lilith", src: "Lilith.mp3", img: "img1.jpeg" },
  { title: "Golden Brown", artist: "The Stranglers", src: "Golden_brown.mp3", img: "img2.jpeg" },
  { title: "Your Eyes", artist: "Shine, Amolo", src: "Your_eyes.mp3", img: "img3.jpeg" }
];

let songIndex = 0;
let isPlaying = false;

// ===== LOAD SONG =====
function loadSong(song) {
  title.textContent = song.title;
  artist.textContent = song.artist;
  audio.src = song.src;
  albumArt.src = song.img;
}

// ===== PLAY SONG =====
function playSong() {
  isPlaying = true;
  audio.play();
  playBtn.innerHTML = "❚❚"; // pause symbol
  albumArt.classList.add("rotate");
}

// ===== PAUSE SONG =====
function pauseSong() {
  isPlaying = false;
  audio.pause();
  playBtn.innerHTML = "▶"; // play symbol
  albumArt.classList.remove("rotate");
}

// ===== PLAY/PAUSE BUTTON =====
playBtn.addEventListener("click", () => {
  isPlaying ? pauseSong() : playSong();
});

// ===== NEXT SONG =====
nextBtn.addEventListener("click", () => {
  songIndex = (songIndex + 1) % songs.length;
  loadSong(songs[songIndex]);
  playSong();
});

// ===== PREVIOUS SONG =====
prevBtn.addEventListener("click", () => {
  songIndex = (songIndex - 1 + songs.length) % songs.length;
  loadSong(songs[songIndex]);
  playSong();
});

// // ===== UPDATE PROGRESS BAR (slider) =====
// audio.addEventListener("timeupdate", () => {
//   if (audio.duration) {
//     const progressPercent = (audio.currentTime / audio.duration) * 100;
//     progress.value = progressPercent;
//   }
// });

// // ===== SKIP BY DRAGGING OR CLICKING =====
// progress.addEventListener("input", () => {
//   const newTime = (progress.value / 100) * audio.duration;
//   audio.currentTime = newTime;
// });

// ===== AUTO PLAY NEXT =====
audio.addEventListener("ended", () => {
  songIndex = (songIndex + 1) % songs.length;
  loadSong(songs[songIndex]);
  playSong();
});

// ===== INITIAL LOAD =====
loadSong(songs[songIndex]);

// ===== UPDATE PROGRESS BAR & TIME =====
const currentTimeEl = document.getElementById("current-time");
const durationEl = document.getElementById("duration");

audio.addEventListener("timeupdate", () => {
  if (audio.duration) {
    const progressPercent = (audio.currentTime / audio.duration) * 100;
    progress.value = progressPercent;

    // update current time and duration
    currentTimeEl.textContent = formatTime(audio.currentTime);
    durationEl.textContent = formatTime(audio.duration);
  }
});

// ===== SKIP BY CLICKING OR DRAGGING
progress.addEventListener("input", setProgress);
progress.addEventListener("change", setProgress);

function setProgress() {
  const newTime = (progress.value / 100) * audio.duration;
  audio.currentTime = newTime;
}

// ===== FORMAT TIME (mm:ss) =====
function formatTime(time) {
  const minutes = Math.floor(time / 60) || 0;
  const seconds = Math.floor(time % 60) || 0;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

// when user clicks +Add Song
addSongBtn.addEventListener("click", () => {
  songInput.click(); // opens file picker
});

// when user selects a file
songInput.addEventListener("change", (event) => {
  const file = event.target.files[0];
  if (file) {
    const newSong = {
      title: file.name.replace(/\.[^/.]+$/, ""), // remove file extension
      artist: "Local File",
      src: URL.createObjectURL(file), // creates temporary local URL
      img: "default.jpg" // you can keep a default placeholder image
    };

    songs.push(newSong);
    songIndex = songs.length - 1; // jump to newly added song
    loadSong(newSong);
    playSong();
  }
});