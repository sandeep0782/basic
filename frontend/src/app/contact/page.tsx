'use client'

import React from "react";
import RegisterForm from "../../components/RegisterForm";

export default function RegisterPage() {
    const handleUserRegistered = (userId: string) => {
        console.log("User registered with ID:", userId);
        // Navigate to dashboard or home
    };

    return (
        <div style={{ padding: 20, maxWidth: 500, margin: "0 auto" }}>
            <RegisterForm onRegistered={handleUserRegistered} />
        </div>
    );
}