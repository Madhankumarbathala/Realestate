import { useState } from "react";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.phone) {
      setError("All fields are required!");
      return;
    }
    setError("");
    alert("Form submitted successfully!");
    setForm({ name: "", email: "", phone: "" });
  };

  return (
    <section id="contact" className="py-20">
      <div className="max-w-lg mx-auto text-center">
        <h2 className="text-3xl font-bold mb-6 text-blue-600">Get In Touch</h2>
        <form onSubmit={handleSubmit} className="bg-white shadow-lg p-8 rounded-xl space-y-4">
          <input name="name" value={form.name} onChange={handleChange} placeholder="Your Name" className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400" />
          <input name="email" value={form.email} onChange={handleChange} placeholder="Your Email" className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400" />
          <input name="phone" value={form.phone} onChange={handleChange} placeholder="Your Phone" className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400" />
          {error && <p className="text-red-500 text-sm">{error}</p>}
          <button type="submit" className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 w-full transition">Submit</button>
        </form>
      </div>
    </section>
  );
}
