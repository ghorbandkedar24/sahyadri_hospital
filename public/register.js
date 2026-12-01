
document.getElementById("registerForm").addEventListener("submit", async function(event) {

    event.preventDefault();

    var name = document.getElementById("name").value.trim();
    var email = document.getElementById("email").value.trim();
    var password = document.getElementById("password").value;

    // Name validation
    if (name == "") {
        alert("Please enter your name!");
        return;
    }

    // Email validation
    if (email == "") {
        alert("Please enter your email!");
        return;
    }

    var pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!pattern.test(email)) {
        alert("Please enter valid email!");
        return;
    }

    // Password validation
    if (password == "") {
        alert("Please enter your password!");
        return;
    }

    if (password.length < 6) {
        alert("Password must contain at least 6 characters!");
        return;
    }

    try {

        const response = await fetch("/api/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: name,
                email: email,
                password: password
            })
        });

        const result = await response.json();

        if (response.ok) {

            alert(result.message);

            document.getElementById("registerForm").reset();

        } else {

            alert(result.message);

        }

    } catch (error) {

        alert("Unable to connect to server!");

        console.log(error);

    }

});
