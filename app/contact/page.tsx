"use client";

import { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Loader2,
  CheckCircle,
} from "lucide-react";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    if (!form.name || !form.email || !form.message) {
      return "Please fill all required fields";
    }

    if (!form.email.includes("@")) {
      return "Please enter a valid email";
    }

    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const err = validate();
    if (err) {
      setError(err);
      return;
    }

    setError("");
    setLoading(true);

    try {
      // 👉 You can replace this with EmailJS or backend API
      await new Promise((resolve) => setTimeout(resolve, 1500));

      console.log("Form submitted:", form);

      setSuccess(true);
      setForm({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-28 bg-white relative overflow-hidden">

      {/* Background */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-blue-100 blur-3xl rounded-full opacity-40" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-green-100 blur-3xl rounded-full opacity-40" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* HEADER */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold">
            Contact <span className="text-green-600">Us</span>
          </h2>

          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Reach out to ENTER ICT Solutions & Trading PLC for ICT services,
            agricultural trade, consultancy, and partnership opportunities.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">

          {/* LEFT INFO */}
          <div className="space-y-6">

            <div className="p-6 border rounded-2xl bg-gray-50 flex items-center gap-4">
              <Mail className="text-blue-600" />
              <div>
                <h3 className="font-bold">Email</h3>
                <p className="text-gray-600">info@enterict.com</p>
              </div>
            </div>

            <div className="p-6 border rounded-2xl bg-gray-50 flex items-center gap-4">
              <Phone className="text-green-600" />
              <div>
                <h3 className="font-bold">Phone</h3>
                <p className="text-gray-600">+251 900 000 000</p>
              </div>
            </div>

            <div className="p-6 border rounded-2xl bg-gray-50 flex items-center gap-4">
              <MapPin className="text-red-500" />
              <div>
                <h3 className="font-bold">Location</h3>
                <p className="text-gray-600">Addis Ababa, Ethiopia</p>
              </div>
            </div>

          </div>

          {/* RIGHT FORM */}
          <form
            onSubmit={handleSubmit}
            className="p-8 border rounded-3xl shadow-lg bg-white space-y-4"
          >

            {/* Success Message */}
            {success && (
              <div className="flex items-center gap-2 text-green-600 bg-green-50 p-3 rounded-xl">
                <CheckCircle />
                Message sent successfully!
              </div>
            )}

            {/* Error */}
            {error && (
              <div className="text-red-600 bg-red-50 p-3 rounded-xl">
                {error}
              </div>
            )}

            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={form.name}
              onChange={handleChange}
              className="w-full p-3 border rounded-xl"
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={form.email}
              onChange={handleChange}
              className="w-full p-3 border rounded-xl"
            />

            <input
              type="text"
              name="subject"
              placeholder="Subject"
              value={form.subject}
              onChange={handleChange}
              className="w-full p-3 border rounded-xl"
            />

            <textarea
              name="message"
              placeholder="Your Message"
              value={form.message}
              onChange={handleChange}
              rows={5}
              className="w-full p-3 border rounded-xl"
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-blue-600 to-green-500 text-white py-3 rounded-xl flex items-center justify-center gap-2 hover:scale-[1.02] transition"
            >
              {loading ? (
                <>
                  <Loader2 className="animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send />
                  Send Message
                </>
              )}
            </button>
          </form>

        </div>
      </div>
    </section>
  );
}