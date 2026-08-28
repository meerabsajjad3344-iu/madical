// ========================================
// MOBILE MENU
// ========================================

const menuBtn =
    document.getElementById("menuBtn");

const navMenu =
    document.getElementById("navMenu");


menuBtn.addEventListener("click", function () {

    navMenu.classList.toggle("active");

});


// Close menu after clicking a link

document.querySelectorAll(".nav-menu a")
    .forEach(function (link) {

        link.addEventListener("click", function () {

            navMenu.classList.remove("active");

        });

    });



// ========================================
// APPOINTMENT FORM
// ========================================

const appointmentForm =
    document.getElementById("appointmentForm");

const formMessage =
    document.getElementById("formMessage");


appointmentForm.addEventListener(
    "submit",
    function (event) {

        event.preventDefault();


        const name =
            document.getElementById("name")
                .value.trim();

        const email =
            document.getElementById("email")
                .value.trim();

        const phone =
            document.getElementById("phone")
                .value.trim();

        const department =
            document.getElementById("department")
                .value;

        const date =
            document.getElementById("date")
                .value;

        const time =
            document.getElementById("time")
                .value;


        if (
            name === "" ||
            email === "" ||
            phone === "" ||
            department === "" ||
            date === "" ||
            time === ""
        ) {

            formMessage.textContent =
                "Please complete all required fields.";

            formMessage.style.color =
                "#dc3545";

            return;

        }


        // Email validation

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


        if (!emailPattern.test(email)) {

            formMessage.textContent =
                "Please enter a valid email address.";

            formMessage.style.color =
                "#dc3545";

            return;

        }


        // Success

        formMessage.textContent =
            `✓ Thank you ${name}! Your appointment request has been received.`;

        formMessage.style.color =
            "#198754";


        appointmentForm.reset();

    }
);



// ========================================
// FAQ
// ========================================

const faqQuestions =
    document.querySelectorAll(".faq-question");


faqQuestions.forEach(function (question) {

    question.addEventListener(
        "click",
        function () {

            const currentItem =
                question.parentElement;


            // Close other FAQ items

            document
                .querySelectorAll(".faq-item")
                .forEach(function (item) {

                    if (item !== currentItem) {

                        item.classList.remove("active");

                        item.querySelector(
                            ".faq-answer"
                        ).style.maxHeight = null;

                    }

                });


            currentItem.classList.toggle("active");


            const answer =
                currentItem.querySelector(
                    ".faq-answer"
                );


            if (
                currentItem.classList.contains("active")
            ) {

                answer.style.maxHeight =
                    answer.scrollHeight + "px";

            } else {

                answer.style.maxHeight = null;

            }

        }

    );

});



// ========================================
// BACK TO TOP
// ========================================

const backToTop =
    document.getElementById("backToTop");


window.addEventListener(
    "scroll",
    function () {

        if (window.scrollY > 500) {

            backToTop.classList.add("show");

        } else {

            backToTop.classList.remove("show");

        }

    }
);


backToTop.addEventListener(
    "click",
    function () {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    }
);



// ========================================
// SET MINIMUM APPOINTMENT DATE
// ========================================

const dateInput =
    document.getElementById("date");


const today =
    new Date().toISOString().split("T")[0];


dateInput.min = today;