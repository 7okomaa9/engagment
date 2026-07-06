/* ==========================
   LOADER
========================== */

window.addEventListener("load", () => {

    const loader = document.querySelector(".loader");

    loader.style.opacity = "0";

    loader.style.visibility = "hidden";

    loader.style.transition = "0.8s";

});

/* ==========================
   HERO ANIMATION
========================== */

const title1 = document.querySelectorAll("h1")[0];
const amp = document.querySelector("h2");
const title2 = document.querySelectorAll("h1")[1];
const subtitle = document.querySelector(".subtitle");
const text = document.querySelector(".hero p");
const button = document.querySelector("#openInvitation");

const items = [subtitle, title1, amp, title2, text, button];

items.forEach((item) => {

    item.style.opacity = "0";
    item.style.transform = "translateY(40px)";
    item.style.transition = ".8s";

});

setTimeout(() => {

    items.forEach((item, index) => {

        setTimeout(() => {

            item.style.opacity = "1";
            item.style.transform = "translateY(0)";

        }, index * 200);

    });

}, 500);

/* ==========================
   FLOATING BUTTON
========================== */

setInterval(() => {

    button.animate([

        { transform: "translateY(0px)" },

        { transform: "translateY(-5px)" },

        { transform: "translateY(0px)" }

    ], {

        duration: 2000

    });

}, 2000);

/* ==========================
   OPEN INVITATION
========================== */

button.addEventListener("click", () => {

    document.body.style.transition = "1s";

    document.body.style.opacity = "0";

    setTimeout(() => {

        window.location.href = "invitation.html";

    }, 900);

});

/* ==========================
   MOUSE EFFECT
========================== */

document.addEventListener("mousemove", (e) => {

    const hero = document.querySelector(".hero");

    let x = (e.clientX / window.innerWidth - 0.5) * 20;

    let y = (e.clientY / window.innerHeight - 0.5) * 20;

    hero.style.backgroundPosition = `${50 + x}% ${50 + y}%`;

});