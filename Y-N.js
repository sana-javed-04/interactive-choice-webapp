
let cont = document.querySelector(".cont");
let img = document.querySelector("img");
let hed = document.querySelector("h1");
let yesbtn = document.getElementById("yesbtn");
let nobtn = document.getElementById("nobtn");

let click = 0;

nobtn.addEventListener("click", () => {
    click += 1;
    if (click == 1) {
        img.src = "https://gifdb.com/images/thumb/dudu-bubu-no-sign-7uqhh1opd9u7766w.gif";
        hed.innerText = "Itni jildi nahi karo 🙄";
    }
    else if (click == 2) {
        img.src = "https://gifdb.com/images/thumb/bubu-is-bored-and-sad-cwxjchi1l95q7s57.gif";
        hed.innerText = "Please think again 😟";
    }
    else if (click == 3) {
        img.src = "https://gifdb.com/images/thumb/bubu-shakes-dudu-okacyxxtlvxaxebk.gif";
        hed.innerText = "Man bi jio na 😫";

        // randomly move btn 

        nobtn.addEventListener("mouseover", () => {
            let contRect = cont.getBoundingClientRect();
            let noRect = nobtn.getBoundingClientRect();
            let x = Math.floor(Math.random() * (contRect.width - noRect.width)) + 1;
            let y = Math.floor(Math.random() * (contRect.height - noRect.height)) + 1;
            nobtn.style.left = x + "px";
            nobtn.style.top = y + "px";
        })
    };
});

yesbtn.addEventListener("click", () => {
    img.src = "https://gifdb.com/images/thumb/bubu-rubs-face-on-dudu-wc59ee7yfvtqulif.gif";
    hed.innerText = "Love you Too 🥰";


    // confitti effect
    // confetti();   or
    var duration = 1 * 1000;
    var animationEnd = Date.now() + duration;
    var defaults = { startVelocity: 30, spread: 360, ticks: 160, zIndex: 0 };

    function randomInRange(min, max) {
        return Math.random() * (max - min) + min;
    }

    var interval = setInterval(function () {
        var timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
            return clearInterval(interval);
        }

        var particleCount = 90 * (timeLeft / duration);
        // since particles fall down, start a bit higher than random
        confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
        confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 100);

})