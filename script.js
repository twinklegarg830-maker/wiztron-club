//==========================
// PRELOADER
//==========================

window.addEventListener("load", function () {

    document.getElementById("preloader").style.display = "none";

});

//==========================
// SCROLL TO TOP BUTTON
//==========================

const topBtn = document.getElementById("topBtn");

window.onscroll = function () {

    if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {

        topBtn.style.display = "block";

    }

    else {

        topBtn.style.display = "none";

    }

};

topBtn.onclick = function () {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

};

//==========================
// FAQ ACCORDION
//==========================

const questions = document.querySelectorAll(".faq-question");

questions.forEach((question) => {

    question.addEventListener("click", () => {

        const answer = question.nextElementSibling;

        const icon = question.querySelector("i");

        document.querySelectorAll(".faq-answer").forEach((item) => {

            if (item !== answer) {

                item.style.maxHeight = null;

            }

        });

        document.querySelectorAll(".faq-question i").forEach((i) => {

            if (i !== icon) {

                i.classList.remove("fa-minus");

                i.classList.add("fa-plus");

            }

        });

        if (answer.style.maxHeight) {

            answer.style.maxHeight = null;

            icon.classList.remove("fa-minus");

            icon.classList.add("fa-plus");

        }

        else {

            answer.style.maxHeight = answer.scrollHeight + "px";

            icon.classList.remove("fa-plus");

            icon.classList.add("fa-minus");

        }

    });

});

//==========================
// NAVBAR SHADOW
//==========================

window.addEventListener("scroll", () => {

    const header = document.querySelector("header");

    if (window.scrollY > 80) {

        header.style.background = "rgba(5,8,22,.95)";
        header.style.boxShadow = "0 5px 25px rgba(0,0,0,.3)";

    }

    else {

        header.style.background = "rgba(0,0,0,.25)";
        header.style.boxShadow = "none";

    }

});

//==========================
// ACTIVE NAV LINK
//==========================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach((section) => {

        const sectionTop = section.offsetTop - 150;

        if (pageYOffset >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach((link) => {

        link.classList.remove("active");

        if (link.getAttribute("href") == "#" + current) {

            link.classList.add("active");

        }

    });

});

//==========================
// CONTACT FORM
//==========================

const form = document.querySelector("form");

if (form) {

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        alert("🎉 Thank you for contacting Wiztron! We will reach you soon.");

        form.reset();

    });

}

//==========================
// FADE-IN ANIMATION
//==========================

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {

    threshold: 0.2

});

document.querySelectorAll("section").forEach((section) => {

    observer.observe(section);

});