document.getElementById("myForm").addEventListener("submit", function(event){

    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let message = document.getElementById("message").value.trim();

    let error = document.getElementById("error");

    error.innerHTML = "";

    // Empty Field Validation
    if(name === "" || email === "" || phone === "" || message === ""){

        error.innerHTML = "Please fill all fields!";
        return;
    }

    // Email Validation
    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if(!email.match(emailPattern)){

        error.innerHTML = "Enter a valid email address!";
        return;
    }

    // Phone Validation
    let phonePattern = /^[0-9]{10}$/;

    if(!phone.match(phonePattern)){

        error.innerHTML = "Enter a valid 10-digit phone number!";
        return;
    }

    alert("Form submitted successfully!");

});