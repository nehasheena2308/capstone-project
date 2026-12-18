
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function AddMedicine() {

    const [medicineName, setMedicineName] = useState("");
    const [dosage, setDosage] = useState("");
    const [date, setDate] = useState("");
    const [time, setTime] = useState("");
    const [notes, setNotes] = useState("");

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!medicineName || !dosage || !date || !time) {
            alert("Please fill all required fields");
            return;
        }

        try {
            const response = await axios.post(
                "http://localhost:5000/Medicines",
                {
                    medicineName,
                    dosage,
                    date,
                    time,
                    notes,
                    status: "Pending"
                }
            );

            alert("Medicine added successfully");

            setMedicineName("");
            setDosage("");
            setDate("");
            setTime("");
            setNotes("");

            navigate("/dashboard");

        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Failed to add medicine"
            );
        }
    };

    return (
        <div className="add-medicine-container">

            <h2>Add Medicine</h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    placeholder="Medicine Name"
                    value={medicineName}
                    onChange={(e) => setMedicineName(e.target.value)}
                />

                <input
                    type="text"
                    placeholder="Dosage (1 tablet / 5 ml)"
                    value={dosage}
                    onChange={(e) => setDosage(e.target.value)}
                />

                <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                />

                <input
                    type="time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                />

                <textarea
                    placeholder="Notes (Optional)"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                />

                <button type="submit">
                    Save Medicine
                </button>

            </form>

        </div>
    );
}

export default AddMedicine;
