
import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Register from "./components/Register";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import AddMedicine from "./components/AddMedicine";
import EditMedicine from "./components/EditMedicine";
import "./App.css";
function App() {

    return (
        <BrowserRouter>

            <Routes>

                <Route path="/" element={<Navigate to="/register" />} />

                <Route path="/register" element={<Register />} />

                <Route path="/login" element={<Login />} />

                <Route path="/dashboard" element={<Dashboard />} />

                <Route path="/addmedicine" element={<AddMedicine />} />

                <Route path="/editmedicine/:id" element={<EditMedicine />} />

            </Routes>

        </BrowserRouter>
    );
}

export default App;
