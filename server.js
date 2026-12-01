
const express = require('express');
const cors = require('cors');
const path = require('path');
const db = require('./db');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Serve frontend files
app.use(express.static(path.join(__dirname, 'public')));

// Test Database
app.get('/test-db', (req, res) => {

    db.query('SHOW TABLES', (err, result) => {

        if (err) {
            console.log("Database Query Error:", err.message);

            return res.status(500).json({
                message: "Database query failed",
                error: err.message
            });
        }

        res.json(result);

    });

});

// Patient Registration API
app.post('/api/register', (req, res) => {

    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({
            message: "Please fill all fields!"
        });
    }

    const sql = "INSERT INTO patients (name, email, password) VALUES (?, ?, ?)";

    db.query(sql, [name.trim(), email.trim(), password], (err, result) => {

        if (err) {

            console.log("Registration Error:", err.message);

            if (err.code === 'ER_DUP_ENTRY') {
                return res.status(409).json({
                    message: "Email already registered!"
                });
            }

            return res.status(500).json({
                message: "Registration failed!",
                error: err.message
            });

        }

        console.log("Patient Registered. ID:", result.insertId);

        res.status(201).json({
            message: "Registration Successful!"
        });

    });

});

// Appointment Booking API
app.post('/api/appointment', (req, res) => {

    const {
        patient_name,
        age,
        contact,
        disease,
        doctor,
        appointment_date,
        appointment_time
    } = req.body;

    if (
        !patient_name || !age || !contact ||
        !disease || !doctor ||
        !appointment_date || !appointment_time
    ) {
        return res.status(400).json({
            message: "Please fill all appointment fields!"
        });
    }

    const sql = `
        INSERT INTO appointments
        (patient_name, age, contact, disease, doctor,
        appointment_date, appointment_time)
        VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(sql, [
        patient_name.trim(),
        age,
        contact.trim(),
        disease.trim(),
        doctor,
        appointment_date,
        appointment_time
    ], (err, result) => {

        if (err) {

            console.log("Appointment Error:", err.message);

            return res.status(500).json({
                message: "Appointment booking failed!",
                error: err.message
            });

        }

        console.log("Appointment Booked. ID:", result.insertId);

        res.status(201).json({
            message: "Appointment Booked Successfully!"
        });

    });

});

// Start Server
app.listen(3000, () => {

    console.log("Server running at http://localhost:3000");

});
