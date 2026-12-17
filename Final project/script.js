// JavaScript Document

const videoPart1 = [
{ src: "videos/Act1-Scene1.mp4", caption: "Act1-Scene1- What are you doing?" },
{ src: "videos/Act1-Scene2.mp4", caption: "Act1-Scene2- How long have we known each other?" },
{ src: "videos/Act1-Scene3.mp4", caption: "Act1-Scene3"},
{ src: "videos/Act1-Scene4.mp4", caption: "Act1-Scene4- Heard you talking about a new backpack" },
];

const videoPart2 = [
	{ src: "videos/Act2-Scene1.mp4", caption: "Act2-Scene1- watch this go in" },
	{src: "videos/Act2-Scene2.mp4", caption: "Act2-Scene2, nope"},
	{ src: "videos/Act2-Scene3.mp4", caption: "Act2-Scene3- that was going in bruh" },
 	{ src: "videos/Act2-Scene4.mp4", caption: "Act2-Scene4- look at all these people" },
];

const videoPart3= [
	{src: "videos/Act3-Scene1.mp4", caption: "Act3-Scene1- Wheres my phone?" },
	{ src: "videos/Act3-Scene2.mp4", caption: "Act3-Scene2- dont get excited (not getting replaced)" },
	{ src: "videos/Act3-Scene3.mp4", caption: "Act3-Scene3- Really?" },
	{ src: "videos/Act3-Scene4.mp4", caption: "Act3-Scene4- You dont have any fans" },
];

const musicTracks = [
"sounds/music01.mp3"
];

const titleOverlay = document.getElementById("titleOverlay");
const player = document.getElementById("player");
const titleText = document.getElementById("titleText"); // NEW

function picker(array) {
	const randomIndex = Math. floor(Math.random() * array. length);
	console. log("Random word:", array[randomIndex]) ;
	return array[randomIndex];
}

titleOverlay.addEventListener("click", buildVideo);

let playlist = []; // creates an empty array
let currentIndex = 0;

function buildVideo() {
	//titleOverlay.style.display = "none"; // Removed
	titleOverlay.classList.add("playing"); // New
	player.classList.add ("fullscreen") ;
	
	
// Start Here	
if (bgMusic) {
	bgMusic.src = picker(musicTracks); // random music pick
	bgMusic.currentTime = 0;
	bgMusic.volume = 1;
	bgMusic.play().catch(err => {
		console.warn("Music play interrupted:", err);
	});
}
	
	function fadeOutMusic() {
if (!bgMusic) return;
const fadeDuration = 3000; // total fade time in ms
const steps = 30; // number of volume steps
const stepTime = fadeDuration / steps;
const volumeStep = bgMusic.volume / steps;

	const fadeInterval = setInterval(() => {
// Reduce volume but never go below 0
bgMusic.volume = Math.max(0, bgMusic.volume - volumeStep);

	if (bgMusic.volume <= 0.01) {
bgMusic.volume = 0;
bgMusic.pause();
clearInterval(fadeInterval);
}
}, stepTime);
}
	
	playlist = [
		picker (videoPart1),
		picker(videoPart2),
		picker(videoPart3)
	];

	currentIndex = 0;

	playCurrent();
}
	
function playCurrent () {
	const current = playlist[currentIndex]; // { src: "...", caption: "..." }
	titleText.textContent = current.caption;
	
	player.src = current.src;
	player. load ();
	player.play ().catch (err => {
	console.warn("Play interrupted (autoplay policy?) :", err) ;
});
}

	// Advance when a video ends
player.addEventListener ("ended", () => {
	currentIndex++;
	if (currentIndex < playlist.length) {
		playCurrent () ;
	} else {
console.log("All three parts finished.") ;
fadeOutMusic();
	}
});