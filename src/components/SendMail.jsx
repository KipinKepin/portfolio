import { faMailchimp } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useMemo, useState } from "react";

const SendMail = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const isEmailValid = (email) => {
    return /^[^\s@]+@[^\s@]+.[^\s@]+$/.test(email);
  };

  const isFormValid = useMemo(() => {
    return (
      form.name.trim() !== "" &&
      form.email.trim() !== "" &&
      form.message.trim() !== "" &&
      isEmailValid(form.email)
    );
  }, [form]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isFormValid) return;

    setLoading(true);
    setStatus({
      type: "",
      message: "",
    });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setStatus({
          type: "success",
          message: "Message sent successfully!",
        });

        setForm({
          name: "",
          email: "",
          message: "",
        });
      } else {
        setStatus({
          type: "error",
          message: data.error || "Failed to send message.",
        });
      }
    } catch (error) {
      setStatus({
        type: "error",
        message: "Something went wrong. Please try again later.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full lg:w-[40%] bg-zinc-900/40 border border-zinc-500/80 rounded-3xl p-6 md:p-8 flex flex-col justify-between shadow-xl">
      {" "}
      <div>
        {" "}
        <div className="flex items-center gap-4 mb-8">
          {" "}
          <div className="w-10 h-10 rounded-full border border-zinc-100/40 flex items-center justify-center text-zinc-300 bg-zinc-800/50">
            {" "}
            <FontAwesomeIcon icon={faMailchimp} />{" "}
          </div>{" "}
          <h3 className="text-xl font-bold text-zinc-200">
            Send me an email
          </h3>{" "}
        </div>
        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Name"
            className="w-full bg-zinc-950/50 border border-zinc-500/80 rounded-xl px-4 py-3.5 text-sm text-zinc-200 focus:outline-none focus:border-teal-400 focus:ring-1 focus:ring-teal-400/50 transition-all placeholder:text-zinc-400"
          />

          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="E-mail"
            className="w-full bg-zinc-950/50 border border-zinc-500/80 rounded-xl px-4 py-3.5 text-sm text-zinc-200 focus:outline-none focus:border-teal-400 focus:ring-1 focus:ring-teal-400/50 transition-all placeholder:text-zinc-400"
          />

          <textarea
            name="message"
            placeholder="Message"
            value={form.message}
            onChange={handleChange}
            rows="4"
            className="w-full bg-zinc-950/50 border border-zinc-500/80 rounded-xl px-4 py-3.5 text-sm text-zinc-200 focus:outline-none focus:border-teal-400 focus:ring-1 focus:ring-teal-400/50 transition-all placeholder:text-zinc-400 resize-none"
          />

          <button
            type="submit"
            disabled={!isFormValid || loading}
            className="cursor-pointer bg-teal-500 hover:bg-teal-400 text-black font-semibold px-6 py-3 rounded-xl transition disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-teal-500"
          >
            {loading ? "Sending..." : "Send Message"}
          </button>
        </form>
        {status.message && (
          <p
            className={`mt-6 text-center ${
              status.type === "success" ? "text-teal-400" : "text-red-400"
            }`}
          >
            {status.message}
          </p>
        )}
      </div>
    </div>
  );
};

export default SendMail;
