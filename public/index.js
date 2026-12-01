
document.getElementById("appointmentForm").addEventListener("submit", async function(event) {

    event.preventDefault();

    var patient_name = document.getElementById("name").value.trim();
    var age = document.getElementById("age").value;
    var contact = document.getElementById("contact").value.trim();
    var disease = document.getElementById("disease").value.trim();
    var doctor = document.getElementById("doctor").value;
    var appointment_date = document.getElementById("date").value;
    var appointment_time = document.getElementById("time").value;

    if (patient_name == "" || age == "" || contact == "" ||
        disease == "" || doctor == "" ||
        appointment_date == "" || appointment_time == "") {

        alert("Please fill all appointment fields!");
        return;

    }

    try {

        const response = await fetch("/api/appointment", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                patient_name: patient_name,
                age: age,
                contact: contact,
                disease: disease,
                doctor: doctor,
                appointment_date: appointment_date,
                appointment_time: appointment_time
            })

        });

        const result = await response.json();

        if (response.ok) {

            alert(result.message);

            document.getElementById("appointmentForm").reset();

        } else {

            alert(result.message);

            console.log(result);

        }

    } catch (error) {

        alert("Unable to connect to server!");

        console.log(error);

    }

});
