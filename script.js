// =============================
// SELECT ELEMENTS
// =============================

const playButton = document.getElementById("playButton");
const videoModal = document.getElementById("videoModal");
const memoryVideo = document.getElementById("memoryVideo");


// =============================
// OPEN VIDEO
// =============================

playButton.addEventListener("click", async () => {

    videoModal.style.display = "flex";

    videoModal.animate(
        [
            { opacity: 0 },
            { opacity: 1 }
        ],
        {
            duration: 500,
            fill: "forwards"
        }
    );

    try {

        if (memoryVideo.requestFullscreen) {
            await memoryVideo.requestFullscreen();
        }

    } catch (e) {}

    memoryVideo.play();

});


// =============================
// CLOSE WHEN VIDEO ENDS
// =============================

memoryVideo.addEventListener("ended", () => {

    if (document.fullscreenElement) {
        document.exitFullscreen();
    }

    memoryVideo.pause();
    memoryVideo.currentTime = 0;

    videoModal.style.display = "none";

});


// =============================
// CLOSE IF USER EXITS FULLSCREEN
// =============================

document.addEventListener("fullscreenchange", () => {

    if (!document.fullscreenElement) {

        memoryVideo.pause();
        memoryVideo.currentTime = 0;

        videoModal.style.display = "none";

    }

});


// =============================
// HERO FADE-IN
// =============================

window.addEventListener("load", () => {

    document.querySelector(".hero").animate(

        [
            {
                opacity:0,
                transform:"translateY(40px)"
            },

            {
                opacity:1,
                transform:"translateY(0)"
            }

        ],

        {
            duration:1200,
            easing:"ease-out",
            fill:"forwards"
        }

    );

});


// =============================
// SCROLL REVEAL
// =============================

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("visible");

        }

    });

},{
    threshold:.15
});

document.querySelectorAll(

".chapter-no,.date,h2,.gold-line,.intro,.story,.memory-video,.quote"

).forEach(el=>{

    el.classList.add("hidden");

    observer.observe(el);

});