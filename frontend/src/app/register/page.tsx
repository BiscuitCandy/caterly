"use client"
import { useState } from "react";

export default function Register() {
  const [form, setForm] = useState({
    email: "",
    phoneNo: "",
    firstName: "",
    lastName: "",
    password: "",
    passwordConformation: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const res = await fetch("http://localhost:3000/api/users/registerUser", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();
    console.log(data);
  };

  const resetForm = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setForm({
      email: "",
      phoneNo: "",
      firstName: "",
      lastName: "",
      password: "",
      passwordConformation: "",
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="firstName" placeholder="First Name" onChange={handleChange} value={form.firstName}/> <br/>
      <input name="lastName" placeholder="Last Name" onChange={handleChange} value={form.lastName}/> <br/>
      <input name="email" placeholder="Email" onChange={handleChange} value={form.email}/>  <br/>
      <input name="phoneNo" placeholder="Phone" onChange={handleChange} value={form.phoneNo}/> <br/>
      <input name="password" type="password" placeholder="Password" onChange={handleChange} value={form.password}/> <br/>
      <input name="passwordConformation" type="password" placeholder="Conform Password" onChange={handleChange} value={form.passwordConformation}/> <br/> <br/>
      <button type="submit">Register</button> <br/> <br/>
      <button onClick={resetForm}> Reset </button>
    </form>
  );
}
