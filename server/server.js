// 1. Import packages
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

// 2. Initialize Express
const app = express();
const PORT = 5000;

// 3. Middleware
app.use(express.json());
app.use(cors());

// 4. MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/MedicineReminder")
    .then(() => console.log("MongoDB Connected"))
    .catch((err) => console.log(err));

// 5. Medicine Schema
const MedicineSchema = new mongoose.Schema({
    medicineName: String,
      
    dosage:String,
      
    date:Date,
       
    time: String,
       
    notes: String,
    status: {
        type: String,
        enum: ["Pending", "Taken"],
        default: "Pending"
    }
});

// 6. Medicine Model
const Medicines = mongoose.model(
    "Medicines",
    MedicineSchema
);

// 7. Home API
app.get("/", (req, res) => {
    res.send("Medicine Reminder Server Running");
});

// 8. Add Medicine
app.post("/Medicines", async (req, res) => {
    try {
        const medicine = new Medicines(req.body);
        const result = await medicine.save();
        res.json(result);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// 9. Get All Medicines
app.get("/Medicines", async (req, res) => {
    try {
        const result = await Medicines.find();
        res.json(result);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// 10. Get Medicine By ID
app.get("/Medicines/:id", async (req, res) => {
    try {
        const result = await Medicines.findById(req.params.id);
        res.json(result);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// 11. Update Medicine
app.put("/Medicines/:id", async (req, res) => {
    try {
        const result = await Medicines.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        res.json(result);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// 12. Delete Medicine
app.delete("/Medicines/:id", async (req, res) => {
    try {
        const result = await Medicines.findByIdAndDelete(req.params.id);
        res.json(result);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// 13. Mark Medicine as Taken
app.patch("/Medicines/:id/taken", async (req, res) => {
    try {
        const result = await Medicines.findByIdAndUpdate(
            req.params.id,
            { status: "Taken" },
            { new: true }
        );
        res.json(result);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// 14. Search Medicine
app.get("/Search/:name", async (req, res) => {
    try {
        const result = await Medicines.find({
            medicineName: {
                $regex: req.params.name,
                $options: "i"
            }
        });
        res.json(result);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// 15. Today's Medicines
app.get("/Today", async (req, res) => {
    try {
        const start = new Date();
        start.setHours(0, 0, 0, 0);

        const end = new Date();
        end.setHours(23, 59, 59, 999);

        const result = await Medicines.find({
            date: { $gte: start, $lte: end }
        }).sort({ time: 1 });

        res.json(result);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// 16. Reminder Status
app.get("/Reminders", async (req, res) => {
    try {
        const medicines = await Medicines.find();
        const now = new Date();

        const result = medicines.map((medicine) => {
            let reminderStatus;

            const scheduledTime = new Date(
                medicine.date.toISOString().slice(0, 10) +
                "T" + medicine.time + ":00"
            );

            if (medicine.status === "Taken") {
                reminderStatus = "Taken";
            } else if (now < scheduledTime) {
                reminderStatus = "Upcoming";
            } else if (now - scheduledTime < 60000) {
                reminderStatus = "Due Now";
            } else {
                reminderStatus = "Missed";
            }

            return {
                ...medicine.toObject(),
                reminderStatus
            };
        });

        res.json(result);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// 17. Start Server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
// 16. Create User Schema

const UserSchema = new mongoose.Schema({
    name: String,
    email: String,
    createdAt: {
        type: Date,
        default: Date.now
    }
});

// 17. Create User Model

const Users = mongoose.model("User", UserSchema, "Users");
// 18. Add User

app.post("/Users", async (req, res) => {
    try {
        const user = new Users(req.body);
        const result = await user.save();
        res.json(result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 19. Fetch All Users

app.get("/Users", async (req, res) => {
    try {
        const result = await Users.find();
        res.json(result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 20. Fetch User by ID

app.get("/Users/:id", async (req, res) => {
    try {
        const result = await Users.findById(req.params.id);
        if (!result) return res.status(404).json({ error: "User not found" });
        res.json(result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 21. Update User

app.put("/Users/:id", async (req, res) => {
    try {
        const result = await Users.findByIdAndUpdate(
            req.params.id, req.body, { new: true }
        );
        if (!result) return res.status(404).json({ error: "User not found" });
        res.json(result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 22. Delete User

app.delete("/Users/:id", async (req, res) => {
    try {
        const result = await Users.findByIdAndDelete(req.params.id);
        if (!result) return res.status(404).json({ error: "User not found" });
        res.send("User deleted successfully");
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});