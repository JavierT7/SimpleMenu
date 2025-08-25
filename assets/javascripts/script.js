const videoPlayer = document.getElementById('video-player');
const videos = ['assets/videos/video1.mp4', 'assets/videos/video2.mp4'];
let currentVideoIndex = 0;

function playNextVideo() {
    if (currentVideoIndex < videos.length) {
        videoPlayer.src = videos[currentVideoIndex];
        videoPlayer.load();
        videoPlayer.play();
        currentVideoIndex++;
    } else {
        currentVideoIndex = 0;
        playNextVideo();
    }
}

videoPlayer.addEventListener('ended', () => {
    playNextVideo();
});

window.addEventListener('load', () => {
    playNextVideo();
});