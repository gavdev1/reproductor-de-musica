interface SongData {
  title: string;
  artist: string;
  cover: string;
  url: string;
}


// Selección de elementos con tipado fuerte
const audio = document.getElementById('audio-file') as HTMLAudioElement;
const playPauseBtn = document.getElementById('play-pause') as HTMLButtonElement;
const playIcon = document.getElementById('play-icon') as HTMLElement;
const progressBar = document.getElementById('progress-bar') as HTMLInputElement;
const currentTimeEl = document.getElementById('current-time') as HTMLSpanElement;
const durationEl = document.getElementById('duration') as HTMLSpanElement;

const trackTitle = document.getElementById('track-title') as HTMLHeadingElement;
const trackArtist = document.getElementById('track-artist') as HTMLParagraphElement;
const trackImg = document.getElementById('track-img') as HTMLImageElement;

// Estado
let isDragging: boolean = false;

// Datos de ejemplo
const currentSong: SongData = {
  title: "Midnight City",
  artist: "Synthwave Kid",
  cover: "https://picsum.photos/300/300?grayscale",
  url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
};

/**
 * Carga la información de la canción en el DOM
 */
function loadSong(song: SongData): void {
  trackTitle.innerText = song.title;
  trackArtist.innerText = song.artist;
  trackImg.src = song.cover;
  audio.src = song.url;
}

loadSong(currentSong);

/**
 * Alterna entre reproducción y pausa
 */
const togglePlay = (): void => {
  if (audio.paused) {
    audio.play();
    playIcon.classList.replace('ph-play-fill', 'ph-pause-fill');
  } else {
    audio.pause();
    playIcon.classList.replace('ph-pause-fill', 'ph-play-fill');
  }
};

playPauseBtn.addEventListener('click', togglePlay);

/**
 * Actualiza el texto del tiempo (min:seg)
 */
const updateTimeDisplay = (seconds: number, element: HTMLElement): void => {
  const mins: number = Math.floor(seconds / 60);
  const secs: number = Math.floor(seconds % 60);
  const formattedSecs: string = secs < 10 ? `0${secs}` : `${secs}`;
  element.innerText = `${mins}:${formattedSecs}`;
};

// --- EVENTOS DE AUDIO ---

audio.addEventListener('timeupdate', () => {
  if (!isDragging && !isNaN(audio.duration)) {
    const progress: number = (audio.currentTime / audio.duration) * 100;
    progressBar.value = progress.toString();
    updateTimeDisplay(audio.currentTime, currentTimeEl);
  }
});

audio.addEventListener('loadedmetadata', () => {
  updateTimeDisplay(audio.duration, durationEl);
});

// --- EVENTOS DE LA BARRA DE PROGRESO ---

progressBar.addEventListener('mousedown', () => {
  isDragging = true;
});

progressBar.addEventListener('input', () => {
  const seekTime: number = (parseFloat(progressBar.value) * audio.duration) / 100;
  updateTimeDisplay(seekTime, currentTimeEl);
});

progressBar.addEventListener('change', () => {
  audio.currentTime = (parseFloat(progressBar.value) * audio.duration) / 100;
  isDragging = false;
});

// Para dispositivos móviles
progressBar.addEventListener('mouseup', () => {
  isDragging = false;
});