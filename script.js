
// JavaScript Functionality

// Display current date
document.addEventListener("DOMContentLoaded", function () {

    const homeSection = document.querySelector(".home");

    if (homeSection) {

        const date = new Date();

        const dateElement = document.createElement("p");

        dateElement.innerText =
            "Today's Date: " + date.toLocaleDateString();

        homeSection.appendChild(dateElement);

    }

});


// jQuery Functionality

$(document).ready(function () {

    // Add show/hide buttons to Resume and Bio-data sections
    $(".resume h2").each(function () {

        $(this).after(
            '<button class="toggle-btn">Show / Hide Section</button>'
        );

        $(this).next(".toggle-btn").click(function () {

            $(this).next().slideToggle();

        });

    });

    // Button hover effect
    $(".buttons button").hover(

        function () {
            $(this).css("background-color", "#1d4ed8");
        },

        function () {
            $(this).css("background-color", "#172554");
        }

    );

});
