"use client"
import { useState } from "react"

export default function Register() {

  const [form, setForm] = useState({
    email: "",
    phoneNo: "",
    firstName: "",
    lastName: "",
    hashWord: ""
  })

  const handleChange = (e:any) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e:any) => {
    e.preventDefault()

	const res = await fetch("http://localhost:3000/api/users", {
	  method: "POST",
	  headers: { "Content-Type": "application/json" },
	  body: JSON.stringify(form),
	});

	const data = await res.json();
	console.log(data);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input name="firstName" placeholder="First Name" onChange={handleChange}/>
      <input name="lastName" placeholder="Last Name" onChange={handleChange}/>
      <input name="email" placeholder="Email" onChange={handleChange}/>
      <input name="phoneNo" placeholder="Phone" onChange={handleChange}/>
      <input name="hashWord" type="password" placeholder="Password" onChange={handleChange}/>
      <button type="submit">Register</button>
    </form>
  )
}
