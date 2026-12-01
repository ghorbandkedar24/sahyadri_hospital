
function validateForm() {

    var email = document.getElementById("email").value;
    var password = document.getElementById("password").value;

    if (email == "") {
        alert("Please enter your email!");
        return false;
    }

    var pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!pattern.test(email)) {
        alert("Please enter a valid email!");
        return false;
    }

    if (password == "") {
        alert("Please enter your password!");
        return false;
    }

    if (password.length < 6) {
        alert("Password must contain at least 6 characters!");
        return false;
    }

    alert("Login Successful!");
    return true;
}
