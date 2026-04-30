import { useState } from "react";
import axios from "axios";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    city: "",
    address: "",
    phone: "",
    email: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/customers", formData);
      alert("Data Saved Successfully");

      setFormData({
        name: "",
        company: "",
        city: "",
        address: "",
        phone: "",
        email: ""
      });

    } catch (error) {
      alert("Error saving data");
    }
  };

  return (
    <div className="container py-5">

      <h2 className="text-center mb-4">Customer Form</h2>

      <form onSubmit={handleSubmit} className="p-4 shadow rounded bg-light">

        <input name="name" value={formData.name} onChange={handleChange} className="form-control mb-3" placeholder="Name" required />
        
        <input name="company" value={formData.company} onChange={handleChange} className="form-control mb-3" placeholder="Company Name" />

        <input name="city" value={formData.city} onChange={handleChange} className="form-control mb-3" placeholder="City" />

        <input name="address" value={formData.address} onChange={handleChange} className="form-control mb-3" placeholder="Address" />

        <input name="phone" value={formData.phone} onChange={handleChange} className="form-control mb-3" placeholder="Phone Number" required />

        <input type="email" name="email" value={formData.email} onChange={handleChange} className="form-control mb-3" placeholder="Email" required />

        <button className="btn btn-primary w-100">Submit</button>

      </form>

    </div>
  );
}

export default Contact;