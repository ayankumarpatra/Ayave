// ============================================================
// 1. SONG DATA (Easy to edit! Add any YouTube Video ID here)
// ============================================================
// Every song's thumbnail is fetched automatically from YouTube:
// https://img.youtube.com/vi/<youtubeId>/hqdefault.jpg
const SONGS = [
    // last unique id is 19
    // --- Top ENGLISH SONGS ---
    {
        id: 1,
        title: "Let Me Down Slowly",
        artist: "Alec Benjamin",
        category: "english",
        youtubeId: "50VNCymT-Cs",
        isFavorite: false
    }, 

    // --- Top HINDI SONGS ---
    {
        id: 2,
        title: "Tumse Mohabbat Hai",
        artist: "Smriti Thakur , JalRaj",
        category: "hindi",
        youtubeId: "ySVHUjkEHbc",
        isFavorite: false
    },
    {
        id: 3,
        title: "I Met Her Again",
        artist: "Maan Panu",
        category: "hindi",
        youtubeId: "Glhmg77LfAo",
        isFavorite: false
    },
    {
        id: 16,
        title: "Zara Zara x Let Me Down Slowly MASHUP",
        artist: "JalRaj",
        category: "hindi",
        youtubeId: "u9BQhXf4yQc",
        isFavorite: false
    },
    {
        id: 17,
        title: "The Last Letter",
        artist: "Maan Panu",
        category: "hindi",
        youtubeId: "kz0kbFmB7FU",
        isFavorite: false
    },
    {
        id: 18,
        title: "Parwaaz",
        artist: "Farak",
        category: "hindi",
        youtubeId: "BfM86k78AO0",
        isFavorite: false
    },
    {
        id: 19,
        title: "Taare",
        artist: "Farak (feat. Saswat Balan)",
        category: "hindi",
        youtubeId: "U0EI7XFkkV4",
        isFavorite: false
    },
    {
        id: 8,
        title: "Somewhere Only We Know",
        artist: "Keane ",
        category: "english",
        youtubeId: "Oextk-If8HQ",
        isFavorite: true
    },
    {
        id: 14 ,
        title: "Finding Her (Female Version)",
        artist: "Tanishka Bahl | Kushagra | Bharath | Saaheal",
        category: "hindi",
        youtubeId: "6VKrB1PYsS8",
        isFavorite: false
    },
    // --- Top BENGALI SONGS ---
    {
        id: 9,
        title: "Naam Na Jana Pakhi",
        artist: "Arijit Singh, Shreya Ghoshal",
        category: "bengali",
        youtubeId: "JiV8MLQjJsw",
        isFavorite: false
    },
    {
        id: 5,
        title: "O Mon Re",
        artist: " TanveerEvan,PiranKhan,Yash,Madhumita ",
        category: "bengali",
        youtubeId: "QXSgZxUyEos",
        isFavorite: false
    },
    {
        id: 6,
        title: "Amar Bhindesi Tara",
        artist: "Somlata Acharyya Chowdhury & Upal Sengupta",
        category: "bengali",
        youtubeId: "tNTbs9bk_1I",
        isFavorite: false
    },



    // Other Songs , not on top 

        {
        id: 4,
        title: "Choo Lo",
        artist: "The Local Train",
        category: "hindi",
        youtubeId: "sFMRqxCexDk",
        isFavorite: false
    },

    {
        id: 7,
        title: "Unstoppable ",
        artist: "Sia",
        category: "english",
        youtubeId: "YaEG2aWJnZ8",
        isFavorite: true
    },

    {
        id: 10,
        title: "Sajna ",
        artist: "Darshan Raval",
        category: "hindi",
        youtubeId: "YkjOuYP8wjc",
        isFavorite: false
    } ,
    {
        id: 11,
        title: "Vaaste",
        artist: "Dhvani Bhanushali",
        category: "hindi",
        youtubeId: "BBAyRBTfsOU",
        isFavorite: false
    },
    {
        id: 12,
        title: "Khola Janala ",
        artist: "Barisha Khan",
        category: "bengali",
        youtubeId: "mMOtKlPv_Qs",
        isFavorite: false
    },
    {
        id: 13,
        title: "Hridoyer Rong",
        artist: "Anupam Roy, Lagnajita , Jisshu , Koel ",
        category: "bengali",
        youtubeId: "76QOT-1ryKI",
        isFavorite: false
    },
    {
        id: 14,
        title: "Thik Emon Ebhabe",
        artist: "Arijit Singh",
        category: "bengali",
        youtubeId: "hjaAeQ2k7FM",
        isFavorite: false
    },
    // --- OTHERS (Japanese) ---
    {
        id: 15,
        title: "Shizume",
        artist: "RADWIMPS feat. Toaka",
        category: "others",
        youtubeId: "Xs0Lxif1u9E",
        isFavorite: false
    },

];

function getYoutubeThumbnail(youtubeId) {
    return `https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`;
}

// Extract a YouTube Video ID from a full URL or raw 11-char ID
function extractYoutubeId(text) {
    const trimmed = text.trim();
    if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) {
        return trimmed;
    }
    const match = trimmed.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
    return match ? match[1] : null;
}

// ============================================================
// 2. APP STATE
// ============================================================
const FAVORITES_STORAGE_KEY = "ayave_favorites";
const ADDED_SONGS_STORAGE_KEY = "ayave_added_songs";
const YT_API_KEY_STORAGE = "ayave_yt_api_key";
const CSE_CX_STORAGE = "ayave_cse_cx";

function loadAddedSongs() {
    const saved = localStorage.getItem(ADDED_SONGS_STORAGE_KEY);
    if (!saved) return;
    try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
            parsed.forEach((song) => {
                if (song && song.youtubeId && !SONGS.some((s) => s.youtubeId === song.youtubeId)) {
                    SONGS.push(song);
                }
            });
        }
    } catch (err) {
        console.warn("Could not parse saved added songs:", err);
    }
}

loadAddedSongs();

let activeCategory = "all"; // "all" | "bengali" | "hindi" | "english"
let searchQuery = "";
let currentSongIndex = -1;
let currentCustomTrack = null; // Used when playing a YouTube search/URL track
let isPlaying = false;
let isShuffle = false;
let isRepeat = false;
let isMuted = false;

let ytPlayer = null;
let isYtReady = false;
let progressTimer = null;
let searchDebounceTimer = null;

let favoriteIds = loadFavorites();

function loadFavorites() {
    const saved = localStorage.getItem(FAVORITES_STORAGE_KEY);
    if (saved) {
        try {
            return new Set(JSON.parse(saved));
        } catch (err) {
            console.warn("Could not parse saved favorites:", err);
        }
    }
    return new Set(SONGS.filter((s) => s.isFavorite).map((s) => s.id));
}

function saveFavorites() {
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify([...favoriteIds]));
}

// ============================================================
// 3. DOM ELEMENTS
// ============================================================
const songsGrid = document.getElementById("songs-grid");
const favoritesGrid = document.getElementById("favorites-grid");
const sidebarFavoritesList = document.getElementById("sidebar-favorites-list");
const favCountBadge = document.getElementById("fav-count-badge");
const songsSectionTitle = document.getElementById("songs-section-title");
const songsCountLabel = document.getElementById("songs-count-label");
const resetFilterBtn = document.getElementById("reset-filter-btn");

const mainScroll = document.getElementById("main-scroll");
const topHeader = document.getElementById("top-header");
const mobileBrand = document.getElementById("mobile-brand");
const searchContainer = document.getElementById("search-container");
const btnSearchIcon = document.getElementById("btn-search-icon");
const searchInput = document.getElementById("search-input");
const searchDropdown = document.getElementById("search-dropdown");
const btnClearSearch = document.getElementById("btn-clear-search");
const btnYtKey = document.getElementById("btn-yt-key");

const barCover = document.getElementById("bar-cover");
const playerBgBlur = document.getElementById("player-bg-blur");
const barTitle = document.getElementById("bar-title");
const barArtist = document.getElementById("bar-artist");
const barFavBtn = document.getElementById("bar-fav-btn");

const btnPlayPause = document.getElementById("btn-play-pause");
const playPauseIcon = document.getElementById("play-pause-icon");
const btnRewind10 = document.getElementById("btn-rewind-10");
const btnForward10 = document.getElementById("btn-forward-10");
const btnPrev = document.getElementById("btn-prev");
const btnNext = document.getElementById("btn-next");
const btnShuffle = document.getElementById("btn-shuffle");
const btnRepeat = document.getElementById("btn-repeat");
const btnMute = document.getElementById("btn-mute");
const volumeIcon = document.getElementById("volume-icon");

const progressBar = document.getElementById("progress-bar");
const volumeBar = document.getElementById("volume-bar");
const currentTimeEl = document.getElementById("current-time");
const totalTimeEl = document.getElementById("total-time");

// ============================================================
// 4. YOUTUBE IFRAME API SETUP
// ============================================================
window.onYouTubeIframeAPIReady = function () {
    
    ytPlayer = new YT.Player("youtube-player", {
        height: "100%",
        width: "100%",
        playerVars: {
        playsinline: 1,
        controls: 0,
        rel: 0,
        modestbranding: 1,
        enablejsapi: 1,
        origin: window.location.origin
    },
        events: {
            onReady: onPlayerReady,
            onStateChange: onPlayerStateChange,
            onError: onPlayerError
        }
    });
};

function onPlayerReady() {
    isYtReady = true;
    ytPlayer.setVolume(Number(volumeBar.value));
}

function onPlayerStateChange(event) {
    if (event.data === YT.PlayerState.PLAYING) {
        isPlaying = true;
        updatePlayPauseUI();
        startProgressTimer();
    } else if (event.data === YT.PlayerState.PAUSED) {
        isPlaying = false;
        updatePlayPauseUI();
        stopProgressTimer();
    } else if (event.data === YT.PlayerState.ENDED) {
        stopProgressTimer();
        if (isRepeat) {
            ytPlayer.seekTo(0);
            ytPlayer.playVideo();
        } else {
            playNextSong();
        }
    }
}

function onPlayerError(event) {
    console.warn("YouTube Player error code:", event.data);
    barArtist.textContent = "Embed blocked by owner — try another song";
}

// ============================================================
// 5. RENDERING FUNCTIONS (Using YouTube Thumbnails)
// ============================================================
function createSongCard(song) {
    const isLiked = favoriteIds.has(song.id);
    const isCurrent = !currentCustomTrack && currentSongIndex !== -1 && SONGS[currentSongIndex].id === song.id;
    const thumbUrl = getYoutubeThumbnail(song.youtubeId);

    const card = document.createElement("div");
    card.className = `group bg-[#181818] hover:bg-[#282828] p-3.5 rounded-xl transition duration-200 cursor-pointer flex flex-col relative ${
        isCurrent ? "ring-2 ring-emerald-500 bg-[#242424]" : ""
    }`;

    card.innerHTML = `
        <div class="relative mb-3 overflow-hidden rounded-lg aspect-square bg-neutral-900">
            <img src="${thumbUrl}" alt="${song.title}" class="w-full h-full object-cover group-hover:scale-105 transition duration-300">
            <button class="play-card-btn absolute bottom-2 right-2 w-10 h-10 rounded-full bg-emerald-500 text-black flex items-center justify-center shadow-xl opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition duration-200 hover:scale-105" title="Play ${song.title}">
                <i class="fa-solid ${isCurrent && isPlaying ? "fa-pause" : "fa-play"} text-sm ${isCurrent && isPlaying ? "" : "ml-0.5"}"></i>
            </button>
        </div>
        <div class="flex items-start justify-between gap-2">
            <div class="min-w-0">
                <h3 class="font-semibold text-sm text-white truncate">${song.title}</h3>
                <p class="text-xs text-neutral-400 truncate mt-0.5">${song.artist}</p>
            </div>
            <button class="fav-toggle-btn text-sm pt-0.5 transition ${isLiked ? "text-emerald-400" : "text-neutral-500 hover:text-white"}" title="Toggle Favorite">
                <i class="${isLiked ? "fa-solid" : "fa-regular"} fa-heart"></i>
            </button>
        </div>
        <span class="mt-2 inline-block self-start text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-neutral-800 text-neutral-300">${song.category}</span>
    `;

    card.addEventListener("click", () => {
        if (isCurrent) {
            togglePlayPause();
            return;
        }
        const index = SONGS.findIndex((s) => s.id === song.id);
        playSongAtIndex(index);
    });

    const favBtn = card.querySelector(".fav-toggle-btn");
    favBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleFavorite(song.id);
    });

    return card;
}

function renderSongs() {
    songsGrid.innerHTML = "";

    const filteredSongs = SONGS.filter((song) => {
        const matchesCategory = activeCategory === "all" || song.category === activeCategory;
        const query = searchQuery.trim().toLowerCase();
        const matchesSearch =
            !query ||
            song.title.toLowerCase().includes(query) ||
            song.artist.toLowerCase().includes(query) ||
            song.category.toLowerCase().includes(query);
        return matchesCategory && matchesSearch;
    });

    const categoryTitles = {
        all: "All Songs",
        english: "English Songs",
        hindi: "Hindi Songs",
        bengali: "Bengali Songs",
        others: "Others"
    };
    songsSectionTitle.textContent = categoryTitles[activeCategory] || "All Songs";
    songsCountLabel.textContent = `${filteredSongs.length} ${filteredSongs.length === 1 ? "song" : "songs"}`;

    if (activeCategory !== "all") {
        resetFilterBtn.classList.remove("hidden");
    } else {
        resetFilterBtn.classList.add("hidden");
    }

    if (filteredSongs.length === 0) {
        songsGrid.innerHTML = `<p class="col-span-full text-sm text-neutral-400 py-6">No matching songs in this category.</p>`;
        return;
    }

    filteredSongs.forEach((song) => {
        songsGrid.appendChild(createSongCard(song));
    });
}

function renderFavorites() {
    favoritesGrid.innerHTML = "";
    sidebarFavoritesList.innerHTML = "";

    const favSongs = SONGS.filter((song) => favoriteIds.has(song.id));
    favCountBadge.textContent = `${favSongs.length} Liked`;

    if (favSongs.length === 0) {
        favoritesGrid.innerHTML = `<p class="col-span-full text-sm text-neutral-400 py-4">No favorite songs yet. Click the heart icon on any music card!</p>`;
        sidebarFavoritesList.innerHTML = `<p class="text-xs text-neutral-500">No favorites yet.</p>`;
        return;
    }

    favSongs.forEach((song) => {
        favoritesGrid.appendChild(createSongCard(song));

        const row = document.createElement("button");
        row.className = "flex items-center gap-3 p-2 rounded-lg hover:bg-neutral-800/80 transition text-left w-full";
        row.innerHTML = `
            <img src="${getYoutubeThumbnail(song.youtubeId)}" alt="${song.title}" class="w-10 h-10 rounded object-cover flex-shrink-0">
            <div class="min-w-0 flex-1">
                <p class="text-xs font-semibold text-white truncate">${song.title}</p>
                <p class="text-[11px] text-neutral-400 truncate">${song.artist}</p>
            </div>
        `;
        row.addEventListener("click", () => {
            const index = SONGS.findIndex((s) => s.id === song.id);
            playSongAtIndex(index);
        });
        sidebarFavoritesList.appendChild(row);
    });
}

function updateNowPlayingUI(song) {
    barTitle.textContent = song.title;
    barArtist.textContent = song.artist;
    // Hide placeholder image so the compact YouTube mini-player is visible at bottom-left
    barCover.classList.add("hidden");

    if (playerBgBlur && song.youtubeId) {
        playerBgBlur.src = getYoutubeThumbnail(song.youtubeId);
        playerBgBlur.classList.remove("opacity-0");
        playerBgBlur.classList.add("opacity-60");
    }

    if (song.id) {
        updateBarFavoriteIcon(song.id);
    } else {
        barFavBtn.innerHTML = `<i class="fa-regular fa-heart"></i>`;
    }
}

function updateBarFavoriteIcon(songId) {
    const liked = favoriteIds.has(songId);
    barFavBtn.innerHTML = `<i class="${liked ? "fa-solid text-emerald-400" : "fa-regular"} fa-heart"></i>`;
}

function updatePlayPauseUI() {
    if (isPlaying) {
        playPauseIcon.className = "fa-solid fa-pause text-sm";
    } else {
        playPauseIcon.className = "fa-solid fa-play text-sm ml-0.5";
    }
    renderSongs();
    renderFavorites();
}

// ============================================================
// 6. PLAYBACK & INTERACTION LOGIC
// ============================================================
function playSongAtIndex(index) {
    if (index < 0 || index >= SONGS.length) return;
    currentCustomTrack = null;
    currentSongIndex = index;
    const song = SONGS[currentSongIndex];

    updateNowPlayingUI(song);

    if (isYtReady && ytPlayer) {
        ytPlayer.loadVideoById(song.youtubeId);
        isPlaying = true;
        updatePlayPauseUI();
    } else {
        alert("YouTube player is still loading. Please try again in a second.");
    }
}

function playYoutubeTrack(youtubeId, title, artist) {
    currentSongIndex = -1;
    currentCustomTrack = { youtubeId, title, artist };

    updateNowPlayingUI(currentCustomTrack);

    if (isYtReady && ytPlayer) {
        ytPlayer.loadVideoById(youtubeId);
        isPlaying = true;
        updatePlayPauseUI();
    }
}

function togglePlayPause() {
    if (currentSongIndex === -1 && !currentCustomTrack) {
        playSongAtIndex(0);
        return;
    }
    if (!isYtReady || !ytPlayer) return;

    if (isPlaying) {
        ytPlayer.pauseVideo();
    } else {
        ytPlayer.playVideo();
    }
}

function playNextSong() {
    if (SONGS.length === 0) return;
    if (isShuffle) {
        const randomIndex = Math.floor(Math.random() * SONGS.length);
        playSongAtIndex(randomIndex);
    } else {
        const nextIndex = (currentSongIndex + 1) % SONGS.length;
        playSongAtIndex(nextIndex);
    }
}

function playPrevSong() {
    if (SONGS.length === 0) return;
    const prevIndex = (currentSongIndex - 1 + SONGS.length) % SONGS.length;
    playSongAtIndex(prevIndex);
}

/** Seek forward or backward by `deltaSeconds` within the current track. */
function seekBySeconds(deltaSeconds) {
    if (!isYtReady || !ytPlayer || typeof ytPlayer.getCurrentTime !== "function") return;
    const duration = ytPlayer.getDuration();
    if (!duration || duration <= 0) return;

    const targetTime = Math.min(Math.max(0, ytPlayer.getCurrentTime() + deltaSeconds), duration);
    ytPlayer.seekTo(targetTime, true);
    progressBar.value = Math.floor((targetTime / duration) * 100);
    currentTimeEl.textContent = formatTime(targetTime);
}

function toggleFavorite(songId) {
    if (favoriteIds.has(songId)) {
        favoriteIds.delete(songId);
    } else {
        favoriteIds.add(songId);
    }
    saveFavorites();
    if (!currentCustomTrack && currentSongIndex !== -1) {
        updateBarFavoriteIcon(SONGS[currentSongIndex].id);
    }
    renderSongs();
    renderFavorites();
}

function setActiveCategory(category) {
    activeCategory = category;

    document.querySelectorAll(".filter-btn").forEach((btn) => {
        if (btn.dataset.filter === category) {
            btn.className = "filter-btn bg-white text-black text-xs font-semibold px-3 py-1.5 rounded-full transition";
        } else {
            btn.className = "filter-btn bg-neutral-800 text-neutral-200 hover:bg-neutral-700 text-xs font-semibold px-3 py-1.5 rounded-full transition";
        }
    });

    renderSongs();
}

// ============================================================
// 7. YOUTUBE / GOOGLE SEARCH BAR + DROPDOWN CARDS
// ============================================================
function mapYoutubeLanguageToCategory(langCode, title = "") {
    const code = (langCode || "").toLowerCase();
    if (code.startsWith("en")) return "english";
    if (code.startsWith("hi")) return "hindi";
    if (code.startsWith("bn")) return "bengali";

    if (/[\u0980-\u09FF]/.test(title)) return "bengali";
    if (/[\u0900-\u097F]/.test(title)) return "hindi";
    return "others";
}

async function fetchYoutubeOembed(videoId) {
    try {
        const target = `https://www.youtube.com/watch?v=${videoId}`;
        const res = await fetch(`https://www.youtube.com/oembed?url=${encodeURIComponent(target)}&format=json`);
        if (!res.ok) return null;
        return await res.json();
    } catch {
        return null;
    }
}

function addSongToCatalog({ title, artist, category, youtubeId }) {
    const existingIdx = SONGS.findIndex((s) => s.youtubeId === youtubeId);
    if (existingIdx !== -1) {
        return { added: false, song: SONGS[existingIdx] };
    }

    const maxId = SONGS.reduce((max, s) => Math.max(max, Number(s.id) || 0), 0);
    const newSong = {
        id: maxId + 1,
        title: title || `YouTube Track (${youtubeId})`,
        artist: artist || "YouTube",
        category: category || "others",
        youtubeId,
        isFavorite: false
    };

    SONGS.push(newSong);

    const savedAdded = JSON.parse(localStorage.getItem(ADDED_SONGS_STORAGE_KEY) || "[]");
    savedAdded.push(newSong);
    localStorage.setItem(ADDED_SONGS_STORAGE_KEY, JSON.stringify(savedAdded));

    renderSongs();
    return { added: true, song: newSong };
}

function createSearchResultCard({ youtubeId, title, artist, category }) {
    const alreadyInLibrary = SONGS.some((s) => s.youtubeId === youtubeId);

    const card = document.createElement("div");
    card.className = "bg-[#181818] hover:bg-[#242424] border border-neutral-800 rounded-xl p-2.5 flex flex-col justify-between gap-2 transition";
    card.innerHTML = `
        <div>
            <div class="relative mb-2 overflow-hidden rounded-lg aspect-video bg-neutral-900">
                <img src="${getYoutubeThumbnail(youtubeId)}" alt="${title}" class="w-full h-full object-cover">
                <span class="absolute top-1.5 left-1.5 text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-black/75 text-neutral-200">${category}</span>
            </div>
            <h4 class="text-xs font-semibold text-white truncate" title="${title}">${title}</h4>
            <p class="text-[11px] text-neutral-400 truncate mt-0.5" title="${artist}">${artist}</p>
        </div>
        <div class="flex items-center gap-1.5 pt-1">
            <button type="button" class="search-add-btn flex-1 text-[11px] font-semibold py-1.5 px-2 rounded-lg transition flex items-center justify-center gap-1 ${
                alreadyInLibrary
                    ? "bg-neutral-800 text-emerald-400 cursor-default"
                    : "bg-neutral-800 hover:bg-neutral-700 text-white"
            }" ${alreadyInLibrary ? "disabled" : ""}>
                <i class="fa-solid ${alreadyInLibrary ? "fa-check" : "fa-plus"} text-[10px]"></i>
                <span>${alreadyInLibrary ? "Added" : "Add"}</span>
            </button>
            <button type="button" class="search-play-btn flex-1 bg-emerald-500 hover:bg-emerald-400 text-black text-[11px] font-semibold py-1.5 px-2 rounded-lg transition flex items-center justify-center gap-1">
                <i class="fa-solid fa-play text-[10px]"></i>
                <span>Play</span>
            </button>
        </div>
    `;

    const addBtn = card.querySelector(".search-add-btn");
    const playBtn = card.querySelector(".search-play-btn");

    addBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const { added } = addSongToCatalog({ title, artist, category, youtubeId });
        if (added) {
            addBtn.disabled = true;
            addBtn.className = "search-add-btn flex-1 text-[11px] font-semibold py-1.5 px-2 rounded-lg transition flex items-center justify-center gap-1 bg-neutral-800 text-emerald-400 cursor-default";
            addBtn.innerHTML = `<i class="fa-solid fa-check text-[10px]"></i><span>Added</span>`;
        }
    });

    playBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const existingIdx = SONGS.findIndex((s) => s.youtubeId === youtubeId);
        if (existingIdx !== -1) {
            playSongAtIndex(existingIdx);
        } else {
            playYoutubeTrack(youtubeId, title, artist);
        }
        searchDropdown.classList.add("hidden");
    });

    return card;
}

async function fetchYoutubeSearchResults(query, apiKey) {
    // Prefer secure server-side /api/youtube-search proxy (Vercel & local Vite dev)
    if (!localStorage.getItem(CSE_CX_STORAGE)) {
        try {
            const proxyRes = await fetch(`/api/youtube-search?q=${encodeURIComponent(query)}`);
            if (proxyRes.ok) {
                const proxyData = await proxyRes.json();
                return (proxyData.items || []).map((item) => ({
                    youtubeId: item.youtubeId,
                    title: item.title,
                    artist: item.artist,
                    category: mapYoutubeLanguageToCategory(item.langCode, item.title)
                }));
            }
        } catch {
            // Fall through to manual client key if provided
        }
    }

    if (!apiKey) return null;

    const searchUrl = `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&videoCategoryId=10&maxResults=5&q=${encodeURIComponent(query)}&key=${encodeURIComponent(apiKey)}`;
    const searchRes = await fetch(searchUrl);
    const searchData = await searchRes.json();

    if (!searchData.items || searchData.items.length === 0) return [];

    const videoIds = searchData.items.map((item) => item.id.videoId).filter(Boolean);
    const langMap = {};

    if (videoIds.length > 0) {
        try {
            const detailsUrl = `https://www.googleapis.com/youtube/v3/videos?part=snippet&id=${encodeURIComponent(videoIds.join(","))}&key=${encodeURIComponent(apiKey)}`;
            const detailsRes = await fetch(detailsUrl);
            const detailsData = await detailsRes.json();
            (detailsData.items || []).forEach((v) => {
                langMap[v.id] = v.snippet?.defaultAudioLanguage || v.snippet?.defaultLanguage || "";
            });
        } catch {
            // Fall back to script/others detection if details call fails
        }
    }

    return searchData.items.slice(0, 5).map((item) => {
        const videoId = item.id.videoId;
        const title = item.snippet.title;
        const artist = item.snippet.channelTitle;
        const category = mapYoutubeLanguageToCategory(langMap[videoId], title);
        return { youtubeId: videoId, title, artist, category };
    });
}

async function fetchGoogleCseResults(query, apiKey, cx) {
    const url = `https://www.googleapis.com/customsearch/v1?key=${encodeURIComponent(apiKey)}&cx=${encodeURIComponent(cx)}&q=${encodeURIComponent(`site:youtube.com/watch ${query}`)}&num=5`;
    const res = await fetch(url);
    const data = await res.json();
    if (!data.items || data.items.length === 0) return [];

    const results = [];
    for (const item of data.items) {
        const videoId = extractYoutubeId(item.link || "");
        if (!videoId) continue;
        const oembed = await fetchYoutubeOembed(videoId);
        const title = oembed?.title || item.title.replace(/\s*-\s*YouTube$/i, "");
        const artist = oembed?.author_name || "YouTube";
        const category = mapYoutubeLanguageToCategory("", title);
        results.push({ youtubeId: videoId, title, artist, category });
        if (results.length === 5) break;
    }
    return results;
}

function getYoutubeApiKey() {
    return localStorage.getItem(YT_API_KEY_STORAGE) || "";
}

async function handleSearchDropdown(query) {
    const trimmed = query.trim();
    if (!trimmed) {
        searchDropdown.classList.add("hidden");
        btnClearSearch.classList.add("hidden");
        return;
    }

    btnClearSearch.classList.remove("hidden");
    searchDropdown.classList.remove("hidden");
    searchDropdown.innerHTML = "";

    const apiKey = getYoutubeApiKey();
    const cseCx = localStorage.getItem(CSE_CX_STORAGE);

    // 1. Check if the user pasted a YouTube URL or Video ID
    const directYtId = extractYoutubeId(trimmed);
    if (directYtId) {
        const header = document.createElement("div");
        header.className = "px-3 py-1.5 text-[10px] uppercase tracking-wider text-emerald-400 bg-neutral-900/80 font-semibold";
        header.textContent = "Direct YouTube Link";
        searchDropdown.appendChild(header);

        const grid = document.createElement("div");
        grid.className = "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 p-3";
        searchDropdown.appendChild(grid);

        const oembed = await fetchYoutubeOembed(directYtId);
        let langCode = "";
        try {
            const proxyRes = await fetch(`/api/youtube-search?id=${encodeURIComponent(directYtId)}`);
            if (proxyRes.ok) {
                const proxyData = await proxyRes.json();
                langCode = proxyData.langCode || "";
            } else if (apiKey) {
                const detailsRes = await fetch(`https://www.googleapis.com/youtube/v3/videos?part=snippet&id=${encodeURIComponent(directYtId)}&key=${encodeURIComponent(apiKey)}`);
                const detailsData = await detailsRes.json();
                const snippet = detailsData.items?.[0]?.snippet;
                langCode = snippet?.defaultAudioLanguage || snippet?.defaultLanguage || "";
            }
        } catch {
            // Ignore language lookup failure
        }

        const title = oembed?.title || `YouTube Track (${directYtId})`;
        const artist = oembed?.author_name || "YouTube Stream";
        const category = mapYoutubeLanguageToCategory(langCode, title);
        grid.appendChild(createSearchResultCard({ youtubeId: directYtId, title, artist, category }));
        return;
    }

    // 2. Local catalog matches (top 5 cards)
    const lower = trimmed.toLowerCase();
    const localMatches = SONGS.filter(
        (s) =>
            s.title.toLowerCase().includes(lower) ||
            s.artist.toLowerCase().includes(lower) ||
            s.category.toLowerCase().includes(lower)
    ).slice(0, 5);

    if (localMatches.length > 0) {
        const header = document.createElement("div");
        header.className = "px-3 py-1.5 text-[10px] uppercase tracking-wider text-neutral-400 bg-neutral-900/80 font-semibold";
        header.textContent = "In Your Library";
        searchDropdown.appendChild(header);

        const localGrid = document.createElement("div");
        localGrid.className = "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 p-3";
        localMatches.forEach((song) => {
            localGrid.appendChild(createSearchResultCard(song));
        });
        searchDropdown.appendChild(localGrid);
    }

    // 3. Live Google / YouTube Search (top 5 cards — via secure /api/youtube-search or manual key)
    const loadingEl = document.createElement("div");
    loadingEl.className = "px-3 py-2.5 text-xs text-neutral-400";
    loadingEl.textContent = cseCx ? "Searching via Google Search API..." : "Searching YouTube...";
    searchDropdown.appendChild(loadingEl);

    try {
        const results = (cseCx && apiKey)
            ? await fetchGoogleCseResults(trimmed, apiKey, cseCx)
            : await fetchYoutubeSearchResults(trimmed, apiKey);
        loadingEl.remove();

        if (results === null) {
            // Neither server proxy nor manual API key is available
            const setupBar = document.createElement("div");
            setupBar.className = "flex flex-wrap items-center justify-between gap-2 px-3 py-2.5 text-xs text-neutral-300 border-t border-neutral-800 bg-neutral-900/50";
            setupBar.innerHTML = `
                <span>Add a free Google API key (<i class="fa-solid fa-key text-emerald-400"></i>) for live top-5 song cards, or paste a YouTube URL.</span>
                <a href="https://www.youtube.com/results?search_query=${encodeURIComponent(trimmed)}" target="_blank" rel="noopener noreferrer" class="text-emerald-400 hover:underline flex items-center gap-1">
                    <span>Search on YouTube</span>
                    <i class="fa-solid fa-arrow-up-right-from-square text-[10px]"></i>
                </a>
            `;
            searchDropdown.appendChild(setupBar);
        } else if (results.length > 0) {
            const ytHeader = document.createElement("div");
            ytHeader.className = "px-3 py-1.5 text-[10px] uppercase tracking-wider text-red-400 bg-neutral-900/80 font-semibold";
            ytHeader.textContent = (cseCx && apiKey) ? "Google Search Results (Top 5)" : "YouTube Results (Top 5)";
            searchDropdown.appendChild(ytHeader);

            const grid = document.createElement("div");
            grid.className = "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 p-3";
            results.forEach((track) => {
                grid.appendChild(createSearchResultCard(track));
            });
            searchDropdown.appendChild(grid);
        } else if (localMatches.length === 0) {
            const emptyEl = document.createElement("div");
            emptyEl.className = "px-3 py-3 text-xs text-neutral-400";
            emptyEl.textContent = "No matching YouTube songs found.";
            searchDropdown.appendChild(emptyEl);
        }
    } catch (err) {
        loadingEl.textContent = "Could not reach Google / YouTube Search API.";
    }
}

// ============================================================
// 8. PROGRESS BAR & TIME FORMATTING
// ============================================================
function formatTime(seconds) {
    if (!seconds || isNaN(seconds)) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
}

function startProgressTimer() {
    stopProgressTimer();
    progressTimer = setInterval(() => {
        if (!isYtReady || !ytPlayer || typeof ytPlayer.getCurrentTime !== "function") return;
        const current = ytPlayer.getCurrentTime();
        const duration = ytPlayer.getDuration();
        if (duration > 0) {
            progressBar.value = Math.floor((current / duration) * 100);
            currentTimeEl.textContent = formatTime(current);
            totalTimeEl.textContent = formatTime(duration);
        }
    }, 500);
}

function stopProgressTimer() {
    if (progressTimer) {
        clearInterval(progressTimer);
        progressTimer = null;
    }
}

// ============================================================
// 9. EVENT LISTENERS
// ============================================================
btnPlayPause.addEventListener("click", togglePlayPause);
btnRewind10.addEventListener("click", () => seekBySeconds(-10));
btnForward10.addEventListener("click", () => seekBySeconds(10));
btnNext.addEventListener("click", playNextSong);
btnPrev.addEventListener("click", playPrevSong);

// Collapse full-width search bar into a compact left search icon on scroll
let isSearchExpanded = false;

function updateHeaderOnScroll() {
    const scrolled = mainScroll.scrollTop > 24;
    const keepExpanded = !scrolled || isSearchExpanded || searchInput.value.trim().length > 0;

    if (keepExpanded) {
        topHeader.classList.add("bg-[#121212]/90", "backdrop-blur-md");
        topHeader.classList.remove("bg-transparent", "backdrop-blur-none");
        searchContainer.classList.add("w-full");
        searchContainer.classList.remove("w-10");
        searchInput.classList.remove("w-10", "pr-0", "cursor-pointer", "placeholder-transparent", "bg-black/70", "border", "border-white/10");
        searchInput.classList.add("w-full", "pr-20", "bg-neutral-800/90");
        btnYtKey.classList.remove("hidden");
        if (mobileBrand) mobileBrand.classList.remove("hidden");
    } else {
        topHeader.classList.remove("bg-[#121212]/90", "backdrop-blur-md");
        topHeader.classList.add("bg-transparent", "backdrop-blur-none");
        searchContainer.classList.remove("w-full");
        searchContainer.classList.add("w-10");
        searchInput.classList.add("w-10", "pr-0", "cursor-pointer", "placeholder-transparent", "bg-black/70", "border", "border-white/10");
        searchInput.classList.remove("w-full", "pr-20", "bg-neutral-800/90");
        btnYtKey.classList.add("hidden");
        if (mobileBrand) mobileBrand.classList.add("hidden");
    }
}

mainScroll.addEventListener("scroll", updateHeaderOnScroll);

btnSearchIcon.addEventListener("click", () => {
    isSearchExpanded = true;
    updateHeaderOnScroll();
    searchInput.focus();
});

searchInput.addEventListener("focus", () => {
    isSearchExpanded = true;
    updateHeaderOnScroll();
});

searchInput.addEventListener("blur", () => {
    setTimeout(() => {
        if (!searchContainer.contains(document.activeElement) && !searchInput.value.trim()) {
            isSearchExpanded = false;
            updateHeaderOnScroll();
        }
    }, 150);
});

btnShuffle.addEventListener("click", () => {
    isShuffle = !isShuffle;
    btnShuffle.classList.toggle("opacity-100", isShuffle);
    btnShuffle.classList.toggle("opacity-60", !isShuffle);
    btnShuffle.classList.toggle("ring-1", isShuffle);
    btnShuffle.classList.toggle("ring-emerald-400", isShuffle);
    btnShuffle.classList.toggle("rounded-full", isShuffle);
});

btnRepeat.addEventListener("click", () => {
    isRepeat = !isRepeat;
    btnRepeat.classList.toggle("opacity-100", isRepeat);
    btnRepeat.classList.toggle("opacity-60", !isRepeat);
    btnRepeat.classList.toggle("ring-1", isRepeat);
    btnRepeat.classList.toggle("ring-emerald-400", isRepeat);
    btnRepeat.classList.toggle("rounded-full", isRepeat);
});

barFavBtn.addEventListener("click", () => {
    if (!currentCustomTrack && currentSongIndex !== -1) {
        toggleFavorite(SONGS[currentSongIndex].id);
    }
});

progressBar.addEventListener("input", () => {
    if (!isYtReady || !ytPlayer) return;
    const duration = ytPlayer.getDuration();
    if (duration > 0) {
        const seekToSeconds = (Number(progressBar.value) / 100) * duration;
        ytPlayer.seekTo(seekToSeconds, true);
    }
});

volumeBar.addEventListener("input", () => {
    const vol = Number(volumeBar.value);
    if (isYtReady && ytPlayer) {
        ytPlayer.setVolume(vol);
        if (vol > 0 && isMuted) {
            ytPlayer.unMute();
            isMuted = false;
        }
    }
    volumeIcon.className = vol === 0 ? "fa-solid fa-volume-xmark" : "fa-solid fa-volume-high";
});

btnMute.addEventListener("click", () => {
    if (!isYtReady || !ytPlayer) return;
    isMuted = !isMuted;
    if (isMuted) {
        ytPlayer.mute();
        volumeIcon.className = "fa-solid fa-volume-xmark";
    } else {
        ytPlayer.unMute();
        volumeIcon.className = "fa-solid fa-volume-high";
    }
});

document.querySelectorAll(".category-card").forEach((card) => {
    card.addEventListener("click", () => {
        setActiveCategory(card.dataset.category);
    });
});

document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
        setActiveCategory(btn.dataset.filter);
    });
});

resetFilterBtn.addEventListener("click", () => setActiveCategory("all"));

// Search input + dropdown
searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderSongs();

    clearTimeout(searchDebounceTimer);
    searchDebounceTimer = setTimeout(() => {
        handleSearchDropdown(searchQuery);
    }, 250);
});

searchInput.addEventListener("focus", () => {
    if (searchInput.value.trim()) {
        handleSearchDropdown(searchInput.value);
    }
});

btnClearSearch.addEventListener("click", () => {
    searchInput.value = "";
    searchQuery = "";
    searchDropdown.classList.add("hidden");
    btnClearSearch.classList.add("hidden");
    renderSongs();
});

// Close dropdown when clicking outside
document.addEventListener("click", (e) => {
    if (!searchContainer.contains(e.target)) {
        searchDropdown.classList.add("hidden");
    }
});

// Optional Google / YouTube Data API Key & Google Custom Search CX setup
btnYtKey.addEventListener("click", () => {
    const existing = localStorage.getItem(YT_API_KEY_STORAGE) || "";
    const entered = prompt(
        "Paste your free Google API Key (works with YouTube Data API v3 or Google Custom Search API). Leave blank to clear:",
        existing
    );
    if (entered === null) return;
    if (entered.trim()) {
        localStorage.setItem(YT_API_KEY_STORAGE, entered.trim());
        btnYtKey.classList.add("text-emerald-400");

        const existingCx = localStorage.getItem(CSE_CX_STORAGE) || "";
        const enteredCx = prompt(
            "Optional: If using Google Custom Search JSON API, paste your Search Engine ID (cx). Leave blank to use YouTube Data API v3 (recommended for language detection):",
            existingCx
        );
        if (enteredCx !== null) {
            if (enteredCx.trim()) {
                localStorage.setItem(CSE_CX_STORAGE, enteredCx.trim());
            } else {
                localStorage.removeItem(CSE_CX_STORAGE);
            }
        }
    } else {
        localStorage.removeItem(YT_API_KEY_STORAGE);
        localStorage.removeItem(CSE_CX_STORAGE);
        btnYtKey.classList.remove("text-emerald-400");
    }
});

window.addEventListener("DOMContentLoaded", () => {
    if (getYoutubeApiKey()) {
        btnYtKey.classList.add("text-emerald-400");
    }
});

document.getElementById("nav-home").addEventListener("click", () => {
    setActiveCategory("all");
    document.querySelector("main").scrollTo({ top: 0, behavior: "smooth" });
});

document.getElementById("nav-favorites").addEventListener("click", () => {
    document.getElementById("favorites-section").scrollIntoView({ behavior: "smooth" });
});

// ============================================================
// 10. INITIALIZE PAGE
// ============================================================
renderSongs();
renderFavorites();
if (window.YT && window.YT.Player && !ytPlayer) {
    window.onYouTubeIframeAPIReady();
}