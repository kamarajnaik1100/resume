
$(document).ready(function() {

    $("#contactForm").submit(function(e) {

        e.preventDefault();

        Swal.fire({
            title: "Success!",
            text: "Message sent successfully!",
            icon: "success",
            confirmButtonText: "OK",
            confirmButtonColor: "#173b67"
        });

        $("#contactForm")[0].reset();

    });

});
