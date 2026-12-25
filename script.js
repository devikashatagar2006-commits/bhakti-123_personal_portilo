
$(document).ready(function () {

    // Mobile Navigation
    $("#menuBtn").click(function () {
        $("#navMenu").toggleClass("show");
    });

    // Close navigation after selecting a page
    $("#navMenu a").click(function () {
        $("#navMenu").removeClass("show");
    });

    // Contact Form Submission
    $("#contactForm").submit(function (event) {

        event.preventDefault();

        let name = $("#name").val().trim();
        let email = $("#email").val().trim();
        let message = $("#message").val().trim();

        if (name === "" || email === "" || message === "") {
            $("#result").html(
                "<p>Please fill in all the fields.</p>"
            );
            return;
        }

        $("#result").html(
            "<h3>Thank You, " +
            $("<div>").text(name).html() +
            "!</h3>" +
            "<p>Your message has been received.</p>"
        );

        $("#contactForm")[0].reset();

    });

});
