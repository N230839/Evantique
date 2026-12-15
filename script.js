// WAIT UNTIL THE HTML PAGE IS LOADED

<script>

    const music = document.getElementById("backgroundMusic");
    const musicButton = document.getElementById("musicButton");

    musicButton.addEventListener("click", function () {

        if (music.paused) {
            music.play();
            musicButton.textContent = "Turn Music Off";
        } else {
            music.pause();
            musicButton.textContent = "Play Music";
        }

    });

    music.play().then(function () {
        musicButton.textContent = "Turn Music Off";
    }).catch(function () {
        musicButton.textContent = "Play Music";
    });

</script>