"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function loginUser() {

    const router = useRouter();

    const [form, setForm] = useState({
        email: "",
        phoneNo: "",
        password: "",
        isEmail: true
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const res = await fetch("/api/auth/loginUser", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(form),
            credentials: "include"
        });

        const data = await res.json();
        // console.log(data);

        if (data.status) {
            router.push("./home");
        }
        else {
            alert(data.message);
        }
    };

    const toggleLoginMethod = () => {
        setForm({
            ...form,
            isEmail: !form.isEmail
        });
    };

    return (
        <form onSubmit={handleSubmit}>
            {form.isEmail ? (
                <>
                    <input
                        name="email"
                        placeholder="Email"
                        onChange={handleChange}
                        value={form.email}
                    />
                    <br />
                </>
            ) : (
                <>
                    <input
                        name="phoneNo"
                        placeholder="Phone"
                        onChange={handleChange}
                        value={form.phoneNo}
                    />
                    <br />
                </>
            )}

            <input
                name="password"
                type="password"
                placeholder="Password"
                onChange={handleChange}
                value={form.password}
            />
            <br />

            <button type="submit">Login</button>
            <br />

            <button type="button" onClick={toggleLoginMethod}>
                Use {form.isEmail ? "Phone No" : "Email"} instead
            </button>
        </form>
    );
}