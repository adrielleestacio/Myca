function showPage(pageNumber) {
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
    });

    // Show the selected page
    const selectedPage = document.getElementById(`page${pageNumber}`);
    if (selectedPage) {
        selectedPage.classList.add('active');
    }
}

function goToPage1() {
    showPage(1);
}

function goToPage2() {
    showPage(2);
}

function goToPage3() {
    showPage(3);
}

function goToPage4() {
    showPage(4);
}

function goToPage5() {
    showPage(5);
}

function goToPage6() {
    showPage(6);
}

// Reject Button - Shake effect when clicking No/Ignore
function rejectButton(button) {
    // Add shake animation
    button.classList.add('shake');

    // Remove the shake class after animation completes
    setTimeout(() => {
        button.classList.remove('shake');
    }, 500);
}

// Tap to Load - Increment loading bar on each tap
let loadingProgress = 0;

function tapToLoad() {
    const loadingFill = document.querySelector('.loading-fill');
    const tapButton = document.querySelector('.tap-button');

    if (!loadingFill || !tapButton) return;

    // Increment progress by 10% on each tap
    loadingProgress += 10;
    if (loadingProgress > 100) {
        loadingProgress = 100;
    }

    // Update loading bar width
    loadingFill.style.width = loadingProgress + '%';

    // If loading is complete, go to next page
    if (loadingProgress >= 100) {
        // Disable button
        tapButton.style.pointerEvents = 'none';
        tapButton.style.opacity = '0.6';

        // Go to next page after a short delay
        setTimeout(() => {
            goToPage5();
        }, 500);
    }
}



// Initialize with page 1
document.addEventListener('DOMContentLoaded', function () {
    showPage(1);
});

// Mail Modal Functions
function showMailContent() {
    const mailModal = document.getElementById('mailModal');
    const mailContent = document.querySelector('.mail-modal-content');
    if (!mailModal) return;
    mailModal.classList.add('show');

    // Add pixelize effect after a short delay
    if (mailContent) {
        setTimeout(() => {
            mailContent.classList.add('pixelize');
        }, 100);
    }
}

function closeMailModal() {
    const mailModal = document.getElementById('mailModal');
    const mailContent = document.querySelector('.mail-modal-content');
    if (mailContent) mailContent.classList.remove('pixelize');
    if (mailModal) mailModal.classList.remove('show');
}

// Close modal when clicking outside of it
// Camera modal functions
function showCameraPreview() {
    console.log('showCameraPreview called');
    // ensure page 6 is visible
    try { goToPage6(); } catch (e) { /* ignore */ }

    const cameraModal = document.getElementById('cameraModal');
    const cameraContent = document.querySelector('.camera-modal-content');
    if (!cameraModal) {
        console.warn('cameraModal element not found');
        return;
    }

    // Force visible immediately for debugging and reliability
    cameraModal.classList.add('show');
    cameraModal.style.display = 'flex';

    if (cameraContent) {
        // apply pixelize & animate immediately and again after a short delay
        cameraContent.classList.add('pixelize', 'animate');
        setTimeout(() => {
            cameraContent.classList.add('pixelize', 'animate');
        }, 120);
    } else {
        console.warn('camera modal content not found');
    }
}

function closeCameraModal() {
    const cameraModal = document.getElementById('cameraModal');
    const cameraContent = document.querySelector('.camera-modal-content');
    if (cameraContent) {
        cameraContent.classList.remove('pixelize');
        // reverse animation quickly
        cameraContent.classList.remove('animate');
    }
    if (cameraModal) {
        cameraModal.classList.remove('show');
        cameraModal.style.display = 'none';
    }
}

// Close modal when clicking outside of it (supports mail, camera, and music modals)
window.addEventListener('click', function (event) {
    const mailModal = document.getElementById('mailModal');
    const cameraModal = document.getElementById('cameraModal');
    const musicModal = document.getElementById('musicModal');
    if (mailModal && event.target === mailModal) {
        closeMailModal();
    }
    if (cameraModal && event.target === cameraModal) {
        closeCameraModal();
    }
    if (musicModal && event.target === musicModal) {
        closeMusicModal();
    }
});

// Bring clicked layer to front and auto-hover back
function bringToFront(element) {
    // Remove active class from all layers
    const layers = document.querySelectorAll('.camera-layer');
    layers.forEach(layer => layer.classList.remove('active'));

    // Add active class to clicked layer
    element.classList.add('active');

    // Auto-hover back after 2 seconds
    setTimeout(() => {
        element.classList.remove('active');
    }, 2000);
}

function exitToPage6() {
    closeCameraModal();
    goToPage6();
}

// Music Modal Functions
function showMusicModal() {
    console.log('showMusicModal called');
    // ensure page 6 is visible
    try { goToPage6(); } catch (e) { /* ignore */ }

    const musicModal = document.getElementById('musicModal');
    const musicContent = document.querySelector('.music-modal-content');
    if (!musicModal) {
        console.warn('musicModal element not found');
        return;
    }

    // Force visible immediately for debugging and reliability
    musicModal.classList.add('show');
    musicModal.style.display = 'flex';

    if (musicContent) {
        // apply pixelize & animate immediately and again after a short delay
        musicContent.classList.add('pixelize');
        setTimeout(() => {
            musicContent.classList.add('pixelize');
        }, 120);
    } else {
        console.warn('music modal content not found');
    }
}

function closeMusicModal() {
    const musicModal = document.getElementById('musicModal');
    const musicContent = document.querySelector('.music-modal-content');
    if (musicContent) musicContent.classList.remove('pixelize');
    if (musicModal) {
        musicModal.classList.remove('show');
        musicModal.style.display = 'none';
    }
}

function minimizeMusicModal() {
    const musicModal = document.getElementById('musicModal');
    const musicContent = document.querySelector('.music-modal-content');
    if (musicContent) {
        musicContent.classList.toggle('minimized');
    }
}

// Music Songs Data
const songs = [
    {
        title: "Gayuma",
        artist: "Abra ft. Thyro & Jeriko Aguilar",
        src: "music/Abra ft. Thyro & Jeriko Aguilar - Gayuma (Official Music Video).mp3",
        lyrics: [
            "[Intro: Thyro]",
            "Hey, oh, mm, uh",
            "Mm-mm, mm, yeah",
            "Oh, no, no",
            "",
            "[Verse 1: Abra, Thyro]",
            "Harana para sa dalaga",
            "Na kung 'di dahil sa pag-ibig ay tinalikuran ko na sana",
            "Dalaga na balak makasama",
            "Mula sa simula hanggang sa magsipagtunugan 'yung kampana",
            "Makasama ka na para bang tadhana",
            "At kamatayan lamang ang nag-iisang pintuan kung wala ka",
            "Ang tadhana sadyang kahanga-hanga",
            "Ibang mga babae sa mundo kinalimutan ko na para",
            "Masabi lang sa'yo na tapos na ang panggiginaw",
            "Ng puso kong naghihikahos 'pagkat naliligaw",
            "Ngayon paos na paos na sa kasisigaw",
            "Ng iyong pangalang laos na sa kalilitaw",
            "Ngunit bakit parang maraming nakatitig sa'tin? (No, mm-mm)",
            "At parang hindi sila sang-ayon sa pag-ibig natin (Yeah, yeah)",
            "Mahal kita kahit may pagka-alanganin",
            "'Pagkat sa'tin mas mukha ka pang lalaki kesa sa'kin",
            "(Oh, ooh-woah, ooh-woah, ooh-woah)",
            "",
            "[Chorus: Thyro, Abra]",
            "Hindi ko maipaliwanag",
            "(Hindi ko maipaliwanag ang lahat)",
            "Kung ba't marahil ikaw ang laging hinahanap",
            "(Ikaw ang laging hinahanap sapagkat)",
            "Paggising ko ikaw ang nasa isip",
            "Bitbit kita hanggang sa panaginip",
            "Kasi ikaw ang iniibig ko",
            "(Ikaw lang at wala nang iba)",
            "See upcoming pop shows",
            "Get tickets for your favorite artists",
            "You might also like",
            "Say Don't Go (Taylor's Version) [From the Vault]",
            "Taylor Swift",
            "Is It Over Now? (Taylor's Version) [From the Vault]",
            "Taylor Swift",
            "MY THANG (GO GETTA 2)",
            "O SIDE MAFIA",
            "",
            "[Post-Chorus: Thyro, Abra]",
            "Ngunit hindi ko maipaliwanag",
            "(Hindi ko maipaliwanag ang lahat)",
            "Kung ba't marahil ikaw ang laging hinahanap",
            "(Ikaw ang laging hinahanap sapagkat)",
            "Paggising ko ikaw ang nasa isip",
            "Bitbit kita hanggang sa panaginip",
            "Kasi ikaw ang iniibig ko",
            "",
            "[Verse 2: Abra, Thyro]",
            "Ang buhay parang dagat, na kung saan lahat tayo nagtipon",
            "Sa dami ng isda nakabingwit ako ng hipon",
            "Hindi ka lang maganda 'pag hindi nakatalikod",
            "Parang ipot ka ng ibon magpakipot",
            "Hindi kanais-nais pero hulog ka ng langit (Hulog ka ng langit)",
            "Nakakaadik kahit puro kuto ka sa anit (Kuto ka sa anit)",
            "Kalait-lait pero kahit ubod ka ng pangit",
            "Sa'kin mas kaakit-akit ka pa kapag natuto kang mag-ahit",
            "Hindi ka man napiling ikaw lang ang kapiling ko",
            "Kahit hindi pilitin, ikaw ang pipiliin ko",
            "Para kang Rebisco, ang sarap ng filling mo (Hayyy)",
            "Ikaw ang namimiss ko, mismo (Mismo)",
            "At kung kasama ka, parang naglakad ng aso, kaso date",
            "'Pag galit si Son Goku parang kamukha mo, babe",
            "Pero ika'y bituin kapag sa langit nakadungaw",
            "Kahit parang in between ka ng babae at bakulaw",
            "(Oh, ooh-woah, ooh-woah, ooh-woah)",
            "",
            "[Chorus: Thyro, Abra]",
            "Hindi ko maipaliwanag",
            "(Hindi ko maipaliwanag ang lahat)",
            "Kung ba't marahil ikaw ang laging hinahanap",
            "(Ikaw ang laging hinahanap sapagkat)",
            "Paggising ko ikaw ang nasa isip",
            "Bitbit kita hanggang sa panaginip",
            "Kasi ikaw ang iniibig ko",
            "(Ikaw lang at wala nang iba)",
            "",
            "[Post-Chorus: Thyro, Abra]",
            "Ngunit hindi ko maipaliwanag",
            "(Hindi ko maipaliwanag ang lahat)",
            "Kung ba't marahil ikaw ang laging hinahanap",
            "(Ikaw ang laging hinahanap sapagkat)",
            "Paggising ko ikaw ang nasa isip",
            "Bitbit kita hanggang sa panaginip",
            "Kasi ikaw ang iniibig ko (Kasi ikaw ang iniibig ko)",
            "",
            "[Bridge: Abra]",
            "Isang araw, dumalaw sa'kin ang aking dating kasintahan",
            "Ang sabi niya, \"Uy, meron akong nabalitaan\"",
            "Nang ikwento niya ako'y napaisip",
            "Sabay napatahimik nang sinabing, \"Hindi 'yan tunay na pag-ibig\"",
            "Ilang araw hinanap bago makita ang sagot",
            "Kung tama ang hinala, ito'y mabisa na gamot",
            "At nang aking inumin saka ko lang naunawaan",
            "Gayuma nga, 'lang hiya ako'y naloko lamang",
            "Nilinlang, dinaya, at inuto nang matindi",
            "Ngayon ay pili ko na kung sinong kupal sa hindi",
            "Ito ay pelikula na binuo patabingi",
            "Isa kang malaking libag na tinubuan ng pisngi",
            "Alam mo, mukha kang tuhod na may bukol, na may sugat, na may nana",
            "Ikaw ang dahilan kung ba't nasulat 'tong harana, para sa dalaga",
            "Na kung 'di dahil sa gayuma ay pinaliguan ko ng bala",
            "",
            "[Chorus: Thyro, Abra]",
            "Hindi ko maipaliwanag (Hindi ko maipaliwanag)",
            "Kung ba't marahil ikaw ang laging hinahanap (Oh)",
            "Paggising ko ikaw ang nasa isip (Badtrip)",
            "Bitbit kita hanggang sa panaginip (Ang pangit mo talaga)",
            "Kasi ikaw ang iniibig ko",
            "Ikaw lang at wa—, uh",
            "Teka, teka, teka, teka",
            "",
            "[Post-Chorus: Thyro, Abra]",
            "Ngunit hindi ko maipaliwanag",
            "(Pero ngayon ay maliwanag na lahat)",
            "Kung ba't marahil ikaw ang laging hinahanap",
            "('Di ako makapaniwala sapagkat)",
            "Paggising ko ikaw ang nasa isip (Kalokohan)",
            "Bitbit kita hanggang sa panaginip (Hay, nako)",
            "Kasi ikaw ang iniibig ko, oh-oh, oh-oh",
            "",
            "[Outro: Abra, Thyro, Both]",
            "Syempre 'yan ay dahil sa",
            "Ga-ga-gayuma, ga-ga-gayuma (Gayuma)",
            "Dahil sa ga-ga-gayuma, ga-ga-gayuma (Ga-ga-gayuma)",
            "Dahil sa ga-ga-gayuma, ga-ga-gayuma (Ga-ga-gayuma)",
            "Dahil sa ga-ga-gayuma, ga-ga-gayuma (Ga-ga, ga-ga-gayuma)",
            "Ga-ga-gayuma, ga-ga-gayuma",
            "Ga-ga-gayuma, ga-ga-gayuma",
            "Ga-ga-gayuma, ga-ga-gayuma (Ga-ga-gayuma)",
            "Ga-ga-gayuma, ga-ga-gayuma (Yeah, yeah)"
        ]
    },
    {
        title: "Who Knows",
        artist: "Daniel Caesar",
        src: "music/Daniel Caesar - Who Knows (Official Lyric Video) [glscfhJyZHo].mp3",
        lyrics: [
            "I'll probably be a waste of your time, but who knows?",
            "Chances are I'll step out of line, but who knows?",
            "Lately, you've set up in my mind",
            "Yeah girl you, and I like that",
            "Lately, I've been thinking that perhaps I am a coward",
            "Hiding in a disguise of an ever-giving flower",
            "Incompetent steward of all of that sweet, sweet power",
            "Yesterday was feeling so good, now it's gone",
            "I'd feel like that always if I could, is that wrong?",
            "Tell me 'bout the city you're from",
            "Is it hot? Does it snow there?",
            "Lately, I've been thinking 'bout my precarious future",
            "Will you be there with me by my side, my girl, my shooter?",
            "Who's to say who calculates? Not me, I'm no computer",
            "Is it a crime to be unsure?",
            "In time, we'll find if it's sustainable",
            "You're pure, you're kind, mature, divine",
            "You might be too good for me, unattainable",
            "Maybe we get married one day, but who knows?",
            "Think I'll take that thought to the grave, but who knows?",
            "I know that I'll love you always",
            "Yeah girl you, and I like that"
        ]
    },
    {
        title: "Ikaw Lang",
        artist: "kiyo",
        src: "music/kiyo - Ikaw Lang (Official Music Video).mp3",
        lyrics: [
            "Ikaw na kaya siguro ang pangakong paraiso",
            "Naglayag sa kawalan, 'di huminto kahit pawis 'to",
            "Napansin ko sa pag-ibig, tanga ka kahit alisto",
            "Sinangla ko pati puso, daig pa ang nag-casino",
            "Kalimutan ang kahapon, 'di pupwede yo'n sa akin",
            "Natutunan kong pumulot ng sarap sa nagpasakit",
            "Ang balakid na humarang, walang dating sa 'king hangarin",
            "Masaya sa naranasan kahit hindi man papalarin",
            "One, two, three, four",
            "Kaya sa pagtayo ko sa umaga",
            "Ay hanap ko na, ngiti mo na nagpasaya",
            "Kakaiba, nagbago na lahat-lahat",
            "Salamat at natagpuan kita",
            "Natagpuan kita (natagpuan kita)",
            "Natagpuan kita (natagpuan kita)",
            "Natagpuan kita (natagpuan kita)",
            "Natagpuan kita (natagpuan kita)",
            "Maliban sa 'king nanay, ikaw lang tumawag sa 'king gwapo",
            "Kahit malabo ang iyong mata",
            "Ako'y dakila mo na tagasuyo, paglingkuran, pagsilbihan",
            "Kahit pareho tayong alagain na",
            "Pero alam mo ba, ako sa 'yo sobrang tuwa",
            "Naka-order ka sa fast food nang ikaw lang mag-isa",
            "Isang problema lang kanina, ginawa mo nang lima",
            "'Di bale na, basta hindi mo kailanman 'pagpapaglit 'to sa iba",
            "Sasagipin kita, ako ang superhero, sa 'yo lang magbibida",
            "Ikaw pa din ang maganda sa paningin, walang iba",
            "One, two, three, four",
            "Kaya sa pagtayo ko sa umaga",
            "Ay hanap ko na, ngiti mo na nagpasaya",
            "Kakaiba, nagbago na lahat-lahat",
            "Salamat at natagpuan kita",
            "Natagpuan kita (natagpuan kita)",
            "Natagpuan kita (natagpuan kita)",
            "Natagpuan kita (natagpuan kita)",
            "Natagpuan kita (natagpuan kita)",
            "Ikaw lamang pipiliin talaga",
            "Dahil mas gusto mong mag-ukay kaysa na mag-SM pa (ikaw lang)",
            "Ikaw lamang pipiliin talaga",
            "Dahil gusto mong manatili kahit na mahirap na",
            "Alam mo, kase kapag kasama ka",
            "Lipad lang sa ulap pansamantala",
            "Mukhang si kupido ang pumana",
            "Sa akin pero baril ang dala niya",
            "Walang dala, walang dala (walang dala)",
            "Walang dala, walang dala, walang dala (walang dala)",
            "Walang dala, walang dala (walang dala)",
            "Walang dala, walang dala, walang dala",
            "Kaya sa pagtayo ko sa umaga",
            "Ay hanap ko na, ngiti mo na nagpasaya",
            "Kakaiba, nagbago na lahat-lahat",
            "Salamat at natagpuan kita",
            "Natagpuan kita (natagpuan kita)",
            "Natagpuan kita (natagpuan kita)",
            "Natagpuan kita (natagpuan kita)",
            "Natagpuan kita (natagpuan kita)",
            "Gusto ko, ako lang gusto",
            "Gusto ko, ako lang gusto",
            "Gusto ko, ako lang gusto",
            "Gusto ko, ako lang gusto (ayy)",
            "Gusto ko, ako lang gusto (ayy)",
            "Gusto ko, ako lamang ang gusto mo",
            "Gusto ko, ako lang gusto (ayy)",
            "Gusto ko, ako lamang ang gusto mo, ang gusto ko",
            "Gusto ko, ako lang gusto (ayy)",
            "Gusto ko, ako lamang ang gusto mo (whoo)",
            "Gusto ko, ako lang gusto (oh)",
            "Gusto ko, ako lamang ang gusto mo"
        ]
    },
    {
        title: "Panaginip",
        artist: "nicole",
        src: "music/Panaginip.mp3",
        lyrics: [
            "Bawat pikit ng aking mata, tanging ikaw nakikita",
            "Utak ko ay punong-puno ng imahinasyon, kasama ka",
            "Isang himala na lang kung mapapasa'kin ka",
            "Parang panaginip 'pag ika'y aking kapiling",
            "Huwag kang tumingin sa 'kin, ako'y nahuhumaling",
            "Ako'y nahuhumaling sa 'yo, sa 'yo, sa 'yo",
            "Natutulala na lang sa 'yo, napapabagal mo 'king mundo",
            "Nasisilayan ko na ang kinabukasan ko sa 'yo",
            "Imahinasyon pa rin ba 'to? Ika'y narito sa tabi ko",
            "Parang panaginip 'pag ika'y aking kapiling",
            "Huwag kang tumingin sa 'kin, ako'y nahuhumaling",
            "Ako'y nahuhumaling sa 'yo",
            "Paulit-ulit kang tumatakbo sa isip",
            "Paulit-ulit na lang pinapanalangin ka",
            "Maaari bang hawakan ang iyong mga kamay?",
            "Tayo na (tayo na), lilipad na nang sabay",
            "Parang panaginip 'pag ika'y aking kapiling",
            "Huwag kang tumingin sa 'kin, ako'y nahuhumaling sa 'yo"
        ]
    },
    {
        title: "When I Met You",
        artist: "APO Hiking Society",
        src: "music/When I Met You.mp3",
        lyrics: [
            "There I was, an empty piece of a shell",
            "Just minding my own world",
            "Without even knowing what love and life were all about",
            "Then you came",
            "You brought me out of the shell",
            "You gave the world to me",
            "And before I knew",
            "There I was, so in love with you",
            "You gave me a reason for my being",
            "And I love what I'm feeling",
            "You gave me a meaning to my life",
            "Yes, I've gone beyond existing",
            "And it all began when I met you",
            "I love the touch of your hair",
            "And when I look in your eyes",
            "I just know, I know I'm onto something good",
            "And I'm sure, my love for you will endure",
            "Your love will light up my world",
            "And take all my cares away where they can't bother me",
            "You gave me a reason for my being",
            "And I love what I'm feeling",
            "You gave me a meaning to my life",
            "Yes, I've gone beyond existing",
            "And it all began when I met you",
            "You taught me how to love",
            "You showed me a tomorrow and today",
            "My love, that's different from the yesterday I knew",
            "You taught me how to love",
            "And darling, I will always cherish you",
            "Today, tomorrow, and forever",
            "And I'm sure when evening comes around",
            "I know, we'll be making love like never before",
            "My love, who could ask for more?",
            "You gave me a reason for my being",
            "And I love what I'm feeling",
            "You gave me a meaning to my life",
            "Yes, I've gone beyond existing",
            "And it all began when I met you",
            "When I met you",
            "You gave me a reason (for my being)",
            "And I love what I'm feeling (love what I'm feeling)",
            "You gave me a meaning to my life",
            "Yes, I've gone beyond existing",
            "And it all began when I met you",
            "When I met you"
        ]
    },
    {
        title: "You're Gonna Live Forever in Me",
        artist: "John Mayer",
        src: "music/You're Gonna Live Forever in Me.mp3",
        lyrics: [
            "A great big bang and dinosaurs",
            "Fiery raining meteors",
            "It all ends unfortunately",
            "But you're gonna live forever in me",
            "I'll guarantee, just wait and see",
            "Parts of me were made by you",
            "And planets keep their distance too",
            "The moon's got a grip on the sea",
            "And you're gonna live forever in me",
            "I guarantee, it's your destiny",
            "Life is full of sweet mistakes",
            "And love's an honest one to make",
            "Time leaves no fruit on the tree",
            "But you're gonna live forever in me",
            "I guarantee, it's just meant to be",
            "And when the pastor asks the pews",
            "For reasons he can't marry you",
            "I'll keep my word in my seat",
            "But you're gonna live forever in me",
            "I'll guarantee, just wait and see"
        ]
    }
];

let currentSongIndex = 0;
let audio = new Audio();

// Load current song
function loadSong(index) {
    currentSongIndex = index;
    const song = songs[index];
    audio.pause(); // Pause any current song
    audio.src = song.src;
    document.querySelector('.current-song-title').textContent = song.title;
    document.querySelector('.current-song-artist').textContent = song.artist;
    displayLyrics(song.lyrics);
    updateSongList();

    // Try to play immediately after setting src
    audio.play().then(() => {
        const playPauseBtn = document.querySelector('.play-pause');
        playPauseBtn.textContent = '‖';
        playPauseBtn.classList.add('playing');
    }).catch(() => {
        // If not ready yet, wait for canplay
        audio.addEventListener('canplay', function onCanPlay() {
            audio.removeEventListener('canplay', onCanPlay);
            audio.play().then(() => {
                const playPauseBtn = document.querySelector('.play-pause');
                playPauseBtn.textContent = '‖';
                playPauseBtn.classList.add('playing');
            }).catch(error => {
                console.log('Play failed:', error);
                const playPauseBtn = document.querySelector('.play-pause');
                playPauseBtn.textContent = '▶';
                playPauseBtn.classList.remove('playing');
            });
        });
    });
}

// Display lyrics
function displayLyrics(lyrics) {
    const lyricsContainer = document.querySelector('.lyrics');
    lyricsContainer.innerHTML = lyrics.map(line => `<p>${line}</p>`).join('');
}

// Update song list highlighting
function updateSongList() {
    const songItems = document.querySelectorAll('.song-item');
    songItems.forEach((item, index) => {
        item.classList.toggle('active', index === currentSongIndex);
    });
}

// Music Playback Functions
function togglePlayPause() {
    const playPauseBtn = document.querySelector('.play-pause');
    if (audio.paused) {
        audio.play().then(() => {
            playPauseBtn.textContent = '‖';
            playPauseBtn.classList.add('playing');
        }).catch(error => {
            console.log('Play failed:', error);
        });
    } else {
        audio.pause();
        playPauseBtn.textContent = '▶';
        playPauseBtn.classList.remove('playing');
    }
}

function previousSong() {
    currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length;
    loadSong(currentSongIndex);
    if (!audio.paused) audio.play();
}

function nextSong() {
    currentSongIndex = (currentSongIndex + 1) % songs.length;
    loadSong(currentSongIndex);
    if (!audio.paused) audio.play();
}

// Initialize music modal with first song
function showMusicModal() {
    console.log('showMusicModal called');
    // ensure page 6 is visible
    try { goToPage6(); } catch (e) { /* ignore */ }

    const musicModal = document.getElementById('musicModal');
    const musicContent = document.querySelector('.music-modal-content');
    if (!musicModal) {
        console.warn('musicModal element not found');
        return;
    }

    // Force visible immediately for debugging and reliability
    musicModal.classList.add('show');
    musicModal.style.display = 'flex';

    if (musicContent) {
        // apply pixelize & animate immediately and again after a short delay
        musicContent.classList.add('pixelize');
        setTimeout(() => {
            musicContent.classList.add('pixelize');
        }, 120);
    } else {
        console.warn('music modal content not found');
    }

    // Load first song if not loaded
    if (!audio.src) {
        loadSong(0);
    }
}
