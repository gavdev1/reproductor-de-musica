const audio = document.getElementById('audio-file');
const playPauseBtn = document.getElementById('play-pause');
const playIcon = document.getElementById('play-icon');
const progressBar = document.getElementById('progress-bar');
const currentTimeEl = document.getElementById('current-time');
const durationEl = document.getElementById('duration');

// indica si el usuario está moviendo la barra
let isDragging = false;

// Canción de ejemplo
const songData = {
    title: "Midnight City",
    artist: "Synthwave Kid",
    cover: "https://picsum.photos/300/300?grayscale",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
};

function loadSong(song) {
    document.getElementById('track-title').innerText = song.title;
    document.getElementById('track-artist').innerText = song.artist;
    document.getElementById('track-img').src = song.cover;
    audio.src = song.url;
}

loadSong(songData);

// Controles
playPauseBtn.addEventListener('click', () => {
    if (audio.paused) {
        audio.play();
        playIcon.classList.replace('ph-play-fill', 'ph-pause-fill');
    } else {
        audio.pause();
        playIcon.classList.replace('ph-pause-fill', 'ph-play-fill');
    }
});


audio.addEventListener('timeupdate', () => {
    if (!isDragging && !isNaN(audio.duration)) {
        const progress = (audio.currentTime / audio.duration) * 100;
        progressBar.value = progress;
        updateTimeDisplay(audio.currentTime, currentTimeEl);
    }
});

// Barra de progreso
progressBar.addEventListener('mousedown', () => { isDragging = true; });
progressBar.addEventListener('mouseup', () => { isDragging = false; });

progressBar.addEventListener('input', () => {
    // Actualizamos el tiempo visualmente mientras arrastras
    const seekTime = (progressBar.value * audio.duration) / 100;
    updateTimeDisplay(seekTime, currentTimeEl);
});

progressBar.addEventListener('change', () => {
    // Solo cuando sueltas el click se cambia el tiempo real del audio
    audio.currentTime = (progressBar.value * audio.duration) / 100;
    isDragging = false;
});

function updateTimeDisplay(seconds, element) {
    let mins = Math.floor(seconds / 60);
    let secs = Math.floor(seconds % 60);
    if (secs < 10) secs = `0${secs}`;
    element.innerText = `${mins}:${secs}`;
}


audio.addEventListener('loadedmetadata', () => {
    updateTimeDisplay(audio.duration, durationEl);
});