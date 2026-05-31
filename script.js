// Dark Mode

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    if(document.body.classList.contains("dark-mode")){
        themeBtn.textContent = "Light Mode";
    }
    else{
        themeBtn.textContent = "Dark Mode";
    }

});

// Volunteer Button

document.getElementById("joinBtn")
.addEventListener("click", () => {

    alert(
        "Thank you for your interest in volunteering with She Can Foundation."
    );

});

// Contact Form

document.querySelector(".contact-form")
.addEventListener("submit", function(e){

    e.preventDefault();

    alert("Message submitted successfully.");

    this.reset();

});

// Scroll Reveal

const reveals = document.querySelectorAll(".reveal");

window.addEventListener("scroll", () => {

    reveals.forEach(section => {

        const top = section.getBoundingClientRect().top;

        if(top < window.innerHeight - 100){
            section.classList.add("active");
        }

    });

});

// Counter Animation

const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {

    const updateCounter = () => {

        const target = +counter.dataset.target;
        const current = +counter.innerText;

        const increment = target / 100;

        if(current < target){

            counter.innerText =
            Math.ceil(current + increment);

            setTimeout(updateCounter,20);

        }else{

            counter.innerText = target + "+";

        }

    };

    updateCounter();

});