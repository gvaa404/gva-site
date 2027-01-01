const recording = document.getElementById('downloader-demo');
const chapters = document.querySelector('.demo-chapters');

// The static host can return the entire 3.4 MB MP4 for a range request.
// A local object URL supports seeking even when the host doesn't.
let preparing;
function prepareVideo() {
    if (!preparing) {
        preparing = fetch(recording.src)
            .then(response => {
                if (!response.ok) throw new Error('Video unavailable');
                return response.blob();
            })
            .then(blob => {
                const time = recording.currentTime;
                const playing = !recording.paused;
                recording.preload = 'metadata';
                recording.src = URL.createObjectURL(blob);
                if (time) recording.currentTime = time;
                if (playing) recording.play().catch(() => recording.focus());
            })
            .catch(() => {
                // The original video URL remains available through the native controls.
                chapters.hidden = true;
            });
    }
    return preparing;
}

if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
        if (entries.some(entry => entry.isIntersecting)) {
            observer.disconnect();
            prepareVideo();
        }
    });
    observer.observe(recording);
}

chapters.hidden = false;
for (const button of chapters.querySelectorAll('button')) {
    button.addEventListener('click', async () => {
        await prepareVideo();
        recording.currentTime = Number(button.dataset.time);
        recording.play().catch(() => recording.focus());
    });
}
