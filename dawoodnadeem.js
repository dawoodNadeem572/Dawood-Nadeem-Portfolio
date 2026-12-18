
/* =====================================
   DAWOOD NADEEM - PORTFOLIO JAVASCRIPT
===================================== */


/* AOS INITIALIZATION */

AOS.init({
    duration: 1000,
    once: true,
    offset: 100,
    easing: 'ease-in-out',
});


/* CURRENT YEAR */

document.getElementById("year").textContent =
    new Date().getFullYear();


/* NAVBAR CLOSE ON CLICK */

const navLinks = document.querySelectorAll(".nav-link");

const navbarCollapse = document.querySelector(".navbar-collapse");

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        if (navbarCollapse.classList.contains("show")) {

            const bsCollapse = bootstrap.Collapse.getOrCreateInstance(
                navbarCollapse
            );

            bsCollapse.hide();
        }

    });

});


/* ACTIVE NAVBAR LINK ON SCROLL */

const sections = document.querySelectorAll("section[id]");

function updateActiveLink() {

    let currentSection = "";

    sections.forEach(function(section) {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            currentSection = section.getAttribute("id");
        }

    });

    navLinks.forEach(function(link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }

    });

}

window.addEventListener("scroll", updateActiveLink);


/* BACK TO TOP BUTTON */

const backTop = document.getElementById("backTop");

window.addEventListener("scroll", function() {

    if (window.scrollY > 400) {

        backTop.classList.add("show");

    } else {

        backTop.classList.remove("show");

    }

});


/* CONTACT FORM - SEND MESSAGE TO WHATSAPP */

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const subject = document.getElementById("subject").value.trim();

    const message = document.getElementById("message").value.trim();


    if (!name || !email || !subject || !message) {

        alert("Please fill in all fields!");

        return;

    }


    // YOUR WHATSAPP NUMBER
    const whatsappNumber = "923152433976";


    // COMPLETE MESSAGE WITH ALL FORM DETAILS
    const whatsappMessage =
        "New Message From Portfolio Website\n\n" +
        "Name: " + name + "\n" +
        "Email: " + email + "\n" +
        "Subject: " + subject + "\n\n" +
        "Message:\n" + message;


    // CREATE WHATSAPP LINK
    const whatsappLink =
        "https://wa.me/" + whatsappNumber +
        "?text=" + encodeURIComponent(whatsappMessage);


    // OPEN WHATSAPP WITH PREFILLED MESSAGE
    const whatsappWindow = window.open(
        whatsappLink,
        "_blank"
    );


    // FALLBACK IF POPUP IS BLOCKED
    if (!whatsappWindow) {

        window.location.href = whatsappLink;

    }

});


/* SMOOTH SCROLLING */

document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {

    anchor.addEventListener("click", function(event) {

        const targetId = this.getAttribute("href");

        const target = document.querySelector(targetId);

        if (target) {

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

});
