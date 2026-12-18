
import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Dashboard() {
    const [medicines, setMedicines] = useState([]);
    const navigate = useNavigate();

    const fetchMedicines = async () => {
        try {
            const response = await axios.get(
                "http://localhost:5000/Medicines"
            );

            const data = response.data;

            data.sort((a, b) =>
                (a.time || "").localeCompare(b.time || "")
            );

            setMedicines(data);

        } catch (error) {
            console.log("Error fetching medicines:", error);
            alert("Unable to load medicines");
        }
    };

    useEffect(() => {
        fetchMedicines();

        const interval = setInterval(fetchMedicines, 60000);

        return () => clearInterval(interval);
    }, []);

    const markAsTaken = async (id) => {
        try {
            await axios.patch(
                `http://localhost:5000/Medicines/${id}/taken`
            );

            alert("Medicine marked as Taken");
            fetchMedicines();
        } catch (error) {
            alert("Unable to update medicine");
        }
    };

    const deleteMedicine = async (id) => {
        if (!window.confirm("Are you sure you want to delete this medicine?")) {
            return;
        }

        try {
            await axios.delete(
                `http://localhost:5000/Medicines/${id}`
            );

            alert("Medicine deleted successfully");
            fetchMedicines();
        } catch (error) {
            alert("Unable to delete medicine");
        }
    };

    const logout = () => {
        localStorage.removeItem("loggedInUser");
        navigate("/login");
    };

    return (
        <div className="dashboard-container">
            <h1>Medicine Reminder Dashboard</h1>

            <div className="dashboard-buttons">
                <Link to="/addmedicine">
                    <button>Add Medicine</button>
                </Link>

                <button onClick={logout}>Logout</button>
            </div>

            <h2>All Medicines</h2>

            {medicines.length === 0 ? (
                <p>No medicines added yet.</p>
            ) : (
                <div className="medicine-list">
                    {medicines.map((medicine) => (
                        <div className="medicine-card" key={medicine._id}>
                            <h3>{medicine.medicineName}</h3>

                            <p>Dosage: {medicine.dosage}</p>
                            <p>Date: {medicine.date?.slice(0, 10)}</p>
                            <p>Time: {medicine.time}</p>
                            <p>Notes: {medicine.notes}</p>
                            <p>Status: {medicine.status}</p>
                            <p>Reminder: {medicine.reminderStatus || "Not calculated"}</p>

                            {medicine.status !== "Taken" && (
                                <button onClick={() => markAsTaken(medicine._id)}>
                                    Mark as Taken
                                </button>
                            )}

                            <button onClick={() =>
                                navigate(`/editmedicine/${medicine._id}`)
                            }>
                                Edit
                            </button>

                            <button onClick={() => deleteMedicine(medicine._id)}>
                                Delete
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default Dashboard;
