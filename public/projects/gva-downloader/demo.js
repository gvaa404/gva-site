const recording = document.getElementById('downloader-demo');
const chapters = document.querySelector('.demo-chapters');

chapters.hidden = false;
for (const button of chapters.querySelectorAll('button')) {
    button.addEventListener('click', () => {
        recording.currentTime = Number(button.dataset.time);
        recording.play().catch(() => recording.focus());
    });
}
