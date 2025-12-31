// Get DOM elements
const openButton = document.getElementById('openButton');
const flap = document.getElementById('flap');
const letterFolded = document.getElementById('letterFolded');
const envelope = document.getElementById('envelope');

// Animation sequence
openButton.addEventListener('click', function () {
    // Hide button immediately
    openButton.classList.add('hidden');

    // Step 1: Open envelope flap (0-1s)
    setTimeout(() => {
        flap.classList.add('open');
    }, 100);

    // Step 2: Pull letter out of envelope (1-2.2s)
    setTimeout(() => {
        letterFolded.classList.add('pull-out');
    }, 1000);

    // Step 3: Hide envelope (2.5s)
    setTimeout(() => {
        envelope.classList.add('hide');
    }, 2500);

    // Step 4: Unfold letter (2-4s)
    setTimeout(() => {
        letterFolded.classList.add('unfold');
    }, 2000);
});
