import { useState } from "react";
import Country from "./Country";
import Gender from "./Gender";
import Skills from "./Skills";

export default function MyForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    gender: "",
    password: "",
    country: "",
    skills: [],
    acceptedTerms: false,
  });
  const [submittedData, setSubmittedData] = useState(null);
  let handleFormData = (event) => {
    setFormData((currData) => {
      return { ...currData, [event.target.name]: event.target.value };
    });
  };
  let handelSubmit = (event) => {
    event.preventDefault();
    setFormData({
      name: "",
      email: "",
      gender: "",
      password: "",
      country: "",
      skills: [],
      acceptedTerms: false,
    });
  };
  return (
    <div>
      <form onSubmit={handelSubmit}>
        <label htmlFor="name">Enter Name</label>
        <input
          type="text"
          value={formData.name}
          id="name"
          placeholder="Enter Name"
          name="name"
          onChange={handleFormData}
        />
        <br />
        <label htmlFor="email">Enter Email</label>
        <input
          type="email"
          value={formData.email}
          id="email"
          placeholder="Enter Email"
          name="email"
          onChange={handleFormData}
        />
        <br />
        <label htmlFor="password">Enter Password</label>
        <input
          type="password"
          value={formData.password}
          id="password"
          placeholder="Enter Password"
          name="password"
          onChange={handleFormData}
        />
        <h4>Select Gender</h4>
        <Gender />
        <h4>Select Country</h4>
        <Country />
        <h4>Select Your Skills</h4>
        <Skills />
        <button>Submit</button>
      </form>
    </div>
  );
}
