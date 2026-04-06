"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function AdminDashboard() {
    const router = useRouter();
    const [loading, setLoading] = useState(true);
    const [user, setUser] = useState({});

    useEffect(() => {
        fetch("/api/auth/verifyCookie", {
            method: "GET",
            credentials: "include",
        })
            .then(res => res.json())
            .then(data => {
                if (data.loggedIn) {
                    console.log("User already logged in");
                    setUser(data.user);
                    setLoading(false);

                } else {
                    console.log("User must log in");
                    router.push("/login");
                }
            })
            .catch(err => {
                console.error("Auth check failed:", err);
                router.push("/login");
            });
    }, [router]);

    if (loading) return <h1>Authenticating...</h1>;

    return (<>
                <h1>Welcome</h1>
                <br/>
                <p>
                    id : {user.id} <br/>
                    email: {user.email} <br/>
                    role: {user.role} <br/>
                </p>   
            </> 
            );
}