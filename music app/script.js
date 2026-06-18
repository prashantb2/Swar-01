// 🔥 APNI MARZI KE SONG NAMES - GROUP KE SAATH
const songs = [
    // ===== DHURANDHAR (Movie) =====
    {
        title: "Dhurandhar - Title Track",
        artist: "Ed Sheeran",
        file: "songs/Dhurandhar - Title Track - Dhurandhar (320 kbps).mp3",
        image: "Dhurandhar-The-Revenge-Hindi-2026.jpg",
        group: "Dhurandhar",
        favorite: false
    },
    {
        title: "Lutt Le Gaya",
        artist: "Shashwat Sachdev, Simran Choudhary",
        file: "songs/Lutt Le Gaya - Dhurandhar (320 kbps).mp3",
        image: "Dhurandhar-The-Revenge-Hindi-2026.jpg",
        group: "Dhurandhar",
        favorite: false
    },
    {
        title: "Jaan se Guzarte Hain",
        artist: "	Khan Saab, Shashwat Sachdev",
        file: "songs/Jaan Se Guzarte Hain.mp3",
        image: "Dhurandhar-The-Revenge-Hindi-2026.jpg",
        group: "Dhurandhar",
        favorite: false
    },
    //=====  KHAT  =====
    {
        title: "Khat",
        artist: "Navjot Ahhuja",
        file: "songs/Khat - Khat (128 kbps).mp3",
        image: "poster/Khat-Hindi-2025-20251130113423-500x500.jpg",
        group: "Aashiqui 2",
        favorite: false
    },
    // ===== Kebe Aasi Tu =====
    {
        title: "Kebe Aasi Tu",
        artist: "Anshuman Satapathy, Kuldeep Pattanaik, Aseema Panda",
        file: "songs/Kebe Aasi Tu (PenduJatt.Com.Se).mp3",
        image: "poster/kebe-aasi-tu-anshuman-satapathy.webp",
        group: "Unknown",
        favorite: false
    },
    //=====  
    {
        title: "Arjan Vailly",
        artist: "Bhupinder Babbal",
        file: "songs/song4.mp3",
        image: "Dhurandhar-The-Revenge-Hindi-2026.jpg",
        group: "Animal",
        favorite: false
    }
    // 🔥 AISE 100 SONGS TAK ADD KARO
];

// ----------------------------
// PLAYER LOGIC
// ----------------------------

let currentSongIndex = 0;
let isShuffle = false;
let isRepeat = false;
let isPlaying = false;

const audio = document.getElementById('myAudio');
const progressBar = document.getElementById('progressBar');
const currentTimeDisplay = document.getElementById('currentTime');
const totalDurationDisplay = document.getElementById('totalDuration');
const volumeControl = document.getElementById('volumeControl');
const playBtn = document.getElementById('playBtn');

// Load Song
function loadSong(index) {
    const song = songs[index];
    audio.src = song.file;
    document.getElementById('songTitle').textContent = song.title;
    document.getElementById('songArtist').textContent = song.artist;
    document.getElementById('songImage').src = song.image;
    
    progressBar.value = 0;
    currentTimeDisplay.textContent = '0:00';
    updatePlaylist();
}

// Toggle Play/Pause
function togglePlay() {
    if (isPlaying) {
        audio.pause();
        playBtn.textContent = '▶️';
        isPlaying = false;
    } else {
        audio.play();
        playBtn.textContent = '⏸️';
        isPlaying = true;
    }
}

// Next Song
function nextSong() {
    if (isShuffle) {
        let randomIndex;
        do {
            randomIndex = Math.floor(Math.random() * songs.length);
        } while (randomIndex === currentSongIndex && songs.length > 1);
        currentSongIndex = randomIndex;
    } else {
        currentSongIndex = (currentSongIndex + 1) % songs.length;
    }
    loadSong(currentSongIndex);
    audio.play();
    playBtn.textContent = '⏸️';
    isPlaying = true;
}

// Previous Song
function prevSong() {
    if (currentSongIndex === 0) {
        currentSongIndex = songs.length - 1;
    } else {
        currentSongIndex--;
    }
    loadSong(currentSongIndex);
    audio.play();
    playBtn.textContent = '⏸️';
    isPlaying = true;
}

// Toggle Shuffle
function toggleShuffle() {
    isShuffle = !isShuffle;
    document.getElementById('shuffleBtn').classList.toggle('shuffle-active');
}

// Toggle Repeat
function toggleRepeat() {
    isRepeat = !isRepeat;
    document.getElementById('repeatBtn').classList.toggle('repeat-active');
}

// Toggle Favorite
function toggleFavorite(index) {
    songs[index].favorite = !songs[index].favorite;
    updatePlaylist();
}

// ---------- SEARCH ----------
function searchSongs() {
    const query = document.getElementById('searchInput').value.toLowerCase();
    const items = document.querySelectorAll('.song-item');
    items.forEach((item, index) => {
        const title = songs[index].title.toLowerCase();
        const artist = songs[index].artist.toLowerCase();
        if (title.includes(query) || artist.includes(query)) {
            item.style.display = 'flex';
        } else {
            item.style.display = 'none';
        }
    });
}

// ---------- DURATION / PROGRESS BAR ----------
audio.addEventListener('timeupdate', () => {
    if (audio.duration) {
        const progress = (audio.currentTime / audio.duration) * 100;
        progressBar.value = progress;
        currentTimeDisplay.textContent = formatTime(audio.currentTime);
    }
});

progressBar.addEventListener('input', () => {
    if (audio.duration) {
        const seekTime = (progressBar.value / 100) * audio.duration;
        audio.currentTime = seekTime;
    }
});

audio.addEventListener('loadedmetadata', () => {
    totalDurationDisplay.textContent = formatTime(audio.duration);
});

function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

// ---------- VOLUME CONTROL ----------
volumeControl.addEventListener('input', () => {
    audio.volume = volumeControl.value / 100;
});

// ---------- PLAYLIST ----------
function updatePlaylist() {
    const container = document.getElementById('songList');
    container.innerHTML = '';
    
    songs.forEach((song, index) => {
        const div = document.createElement('div');
        div.className = 'song-item';
        if (index === currentSongIndex) {
            div.classList.add('active');
        }
        
        const info = document.createElement('div');
        info.className = 'song-info';
        
        const title = document.createElement('span');
        title.className = 'song-title';
        title.textContent = song.title;
        
        const artist = document.createElement('span');
        artist.className = 'song-artist';
        artist.textContent = song.artist;
        
        const group = document.createElement('span');
        group.className = 'song-group';
        group.textContent = `🎬 ${song.group}`;
        
        info.appendChild(title);
        info.appendChild(artist);
        info.appendChild(group);
        
        const favBtn = document.createElement('button');
        favBtn.className = 'fav-btn';
        favBtn.textContent = song.favorite ? '⭐' : '☆';
        if (song.favorite) {
            favBtn.classList.add('favorite');
        }
        favBtn.onclick = (e) => {
            e.stopPropagation();
            toggleFavorite(index);
        };
        
        div.appendChild(info);
        div.appendChild(favBtn);
        
        div.onclick = () => {
            currentSongIndex = index;
            loadSong(index);
            audio.play();
            playBtn.textContent = '⏸️';
            isPlaying = true;
        };
        
        container.appendChild(div);
    });
    
    document.getElementById('songCount').textContent = songs.length;
}

// ---------- AUTO NEXT ----------
audio.addEventListener('ended', () => {
    if (isRepeat) {
        loadSong(currentSongIndex);
        audio.play();
    } else {
        nextSong();
    }
});

// ============================================
// KEYBOARD SHORTCUTS (YEH NAYA ADD KIYA HAI)
// ============================================

document.addEventListener('keydown', function(event) {
    // Agar user search box mein type kar raha hai toh ignore karo
    if (event.target.tagName === 'INPUT') return;
    
    switch(event.code) {
        case 'Space':
            // Spacebar - Play/Pause
            event.preventDefault();
            togglePlay();
            break;
            
        case 'ArrowRight':
            // Right Arrow - Next Song
            event.preventDefault();
            nextSong();
            break;
            
        case 'ArrowLeft':
            // Left Arrow - Previous Song
            event.preventDefault();
            prevSong();
            break;
            
        case 'ArrowUp':
            // Up Arrow - Volume Up
            event.preventDefault();
            if (audio.volume < 0.9) {
                audio.volume = Math.min(1, audio.volume + 0.1);
                volumeControl.value = audio.volume * 100;
            }
            break;
            
        case 'ArrowDown':
            // Down Arrow - Volume Down
            event.preventDefault();
            if (audio.volume > 0.1) {
                audio.volume = Math.max(0, audio.volume - 0.1);
                volumeControl.value = audio.volume * 100;
            }
            break;
            
        case 'KeyS':
            // S Key - Shuffle Toggle
            event.preventDefault();
            toggleShuffle();
            break;
            
        case 'KeyR':
            // R Key - Repeat Toggle
            event.preventDefault();
            toggleRepeat();
            break;
            
        case 'KeyF':
            // F Key - Favorite Toggle (current song)
            event.preventDefault();
            toggleFavorite(currentSongIndex);
            break;
    }
});

// ---------- INITIAL LOAD ----------
loadSong(0);
updatePlaylist();