
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

function EditMedicine() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [medicineName, setMedicineName] = useState("");
    const [dosage, setDosage] = useState("");
    const [date, setDate] = useState("");
    const [time, setTime] = useState("");
    const [notes, setNotes] = useState("");

    useEffect(() => {
        const fetchMedicine = async () => {
            try {
                const response = await axios.get(
                    `http://localhost:5000/Medicines/${id}`
                );

                const medicine = response.data;

                setMedicineName(medicine.medicineName);
                setDosage(medicine.dosage);
                setDate(medicine.date.slice(0, 10));
                setTime(medicine.time);
                setNotes(medicine.notes || "");

            } catch (error) {
                alert("Unable to fetch medicine");
            }
        };

        fetchMedicine();
    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!medicineName || !dosage || !date || !time) {
            alert("Please fill all required fields");
            return;
        }

        try {
            await axios.put(
                `http://localhost:5000/Medicines/${id}`,
                {
                    medicineName,
                    dosage,
                    date,
                    time,
                    notes
                }
            );

            alert("Medicine updated successfully");
            navigate("/dashboard");

        } catch (error) {
            alert("Failed to update medicine");
        }
    };

    return (
        <div className="edit-medicine-container">

            <h2>Edit Medicine</h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    value={medicineName}
                    onChange={(e) => setMedicineName(e.target.value)}
                    placeholder="Medicine Name"
                />

                <input
                    type="text"
                    value={dosage}
                    onChange={(e) => setDosage(e.target.value)}
                    placeholder="Dosage"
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
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Notes"
                />

                <button type="submit">
                    Update Medicine
                </button>

            </form>

        </div>
    );
}

export default EditMedicine;
