"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

const ADMIN_PASSWORD = "apslock2024";

type Contact = {
  id: string;
  name: string;
  email: string;
  company?: string;
  services?: string;
  message: string;
  file_url?: string;
  created_at: string;
};

type Testimonial = {
  id: string;
  name: string;
  role: string;
  message: string;
  approved: boolean;
  created_at: string;
};

type Newsletter = {
  id: string;
  email: string;
  created_at: string;
};

export default function AdminPage() {
  const [authed, setAuthed] = useState(false);
  const [password, setPassword] = useState("");
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [newsletter, setNewsletter] = useState<Newsletter[]>([]);
  const [loading, setLoading] = useState(false);
  const [tab, setTab] = useState<"contacts" | "testimonials" | "newsletter">("contacts");

  function handleLogin() {
    if (password === ADMIN_PASSWORD) {
      setAuthed(true);
    } else {
      alert("Wrong password!");
    }
  }

  useEffect(() => {
    if (!authed) return;

    async function fetchData() {
      setLoading(true);

      const { data: contactData } = await supabase
        .from("contacts")
        .select("*")
        .order("created_at", { ascending: false });

      const { data: testimonialData } = await supabase
        .from("testimonials")
        .select("*")
        .order("created_at", { ascending: false });

      const { data: newsletterData } = await supabase
        .from("newsletter")
        .select("*")
        .order("created_at", { ascending: false });

      if (contactData) setContacts(contactData);
      if (testimonialData) setTestimonials(testimonialData);
      if (newsletterData) setNewsletter(newsletterData);
      setLoading(false);
    }

    fetchData();
  }, [authed]);

  async function toggleApprove(id: string, current: boolean) {
    const { error } = await supabase
      .from("testimonials")
      .update({ approved: !current })
      .eq("id", id);

    if (!error) {
      setTestimonials((prev) =>
        prev.map((t) => (t.id === id ? { ...t, approved: !current } : t))
      );
    }
  }

  async function deleteTestimonial(id: string) {
    const { error } = await supabase
      .from("testimonials")
      .delete()
      .eq("id", id);

    if (!error) {
      setTestimonials((prev) => prev.filter((t) => t.id !== id));
    }
  }

  if (!authed) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gray-950">
        <div className="bg-gray-900 p-10 rounded-2xl w-full max-w-sm text-center">
          <h1 className="text-2xl font-bold text-white mb-2">Admin Panel</h1>
          <p className="text-gray-400 text-sm mb-6">Enter password to continue</p>
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleLogin()}
            className="w-full p-3 mb-4 bg-gray-800 text-white rounded-lg outline-none"
          />
          <button
            onClick={handleLogin}
            className="w-full bg-white text-black py-3 rounded-lg font-semibold hover:bg-gray-200 transition"
          >
            Login
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-950 text-white px-6 py-12">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Admin Panel</h1>

        <div className="flex gap-4 mb-8">
          <button
            onClick={() => setTab("contacts")}
            className={`px-6 py-2 rounded-lg font-semibold transition ${tab === "contacts" ? "bg-white text-black" : "bg-gray-800 text-white"}`}
          >
            Contacts ({contacts.length})
          </button>
          <button
            onClick={() => setTab("testimonials")}
            className={`px-6 py-2 rounded-lg font-semibold transition ${tab === "testimonials" ? "bg-white text-black" : "bg-gray-800 text-white"}`}
          >
            Testimonials ({testimonials.length})
          </button>
          <button
            onClick={() => setTab("newsletter")}
            className={`px-6 py-2 rounded-lg font-semibold transition ${tab === "newsletter" ? "bg-white text-black" : "bg-gray-800 text-white"}`}
          >
            Newsletter ({newsletter.length})
          </button>
        </div>

        {loading ? (
          <p className="text-gray-400">Loading...</p>
        ) : tab === "contacts" ? (
          <div className="flex flex-col gap-4">
            {contacts.length === 0 ? (
              <p className="text-gray-400">No submissions yet.</p>
            ) : (
              contacts.map((c) => (
                <div key={c.id} className="bg-gray-900 border border-gray-800 rounded-xl p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h2 className="font-semibold text-lg">{c.name}</h2>
                    <span className="text-xs text-gray-500">
                      {new Date(c.created_at).toLocaleString()}
                    </span>
                  </div>
                  <p className="text-blue-400 text-sm mb-2">{c.email}</p>
                  {c.company && (
                    <p className="text-gray-400 text-sm mb-2">Company: {c.company}</p>
                  )}
                  {c.services && (
                    <p className="text-gray-400 text-sm mb-2">Services: {c.services}</p>
                  )}
                  <p className="text-gray-300 text-sm leading-relaxed mb-2">{c.message}</p>
                  {c.file_url && (<a href={c.file_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block mt-2 text-sm text-blue-400 hover:text-blue-300 font-semibold"
                    >
                      View Attached File
                    </a>
                  )}
                </div>
              ))
            )}
          </div>
        ) : tab === "testimonials" ? (
          <div className="flex flex-col gap-4">
            {testimonials.length === 0 ? (
              <p className="text-gray-400">No testimonials yet.</p>
            ) : (
              testimonials.map((t) => (
                <div key={t.id} className="bg-gray-900 border border-gray-800 rounded-xl p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h2 className="font-semibold text-lg">{t.name}</h2>
                    <span className="text-xs text-gray-500">
                      {new Date(t.created_at).toLocaleString()}
                    </span>
                  </div>
                  <p className="text-gray-400 text-sm mb-3">{t.role}</p>
                  <p className="text-gray-300 text-sm leading-relaxed mb-4">{t.message}</p>
                  <div className="flex gap-3">
                    <button
                      onClick={() => toggleApprove(t.id, t.approved)}
                      className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${
                        t.approved ? "bg-green-600 hover:bg-green-700" : "bg-gray-700 hover:bg-gray-600"
                      }`}
                    >
                      {t.approved ? "Approved" : "Approve"}
                    </button>
                    <button
                      onClick={() => deleteTestimonial(t.id)}
                      className="px-4 py-2 rounded-lg text-sm font-semibold bg-red-900 hover:bg-red-800 transition"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {newsletter.length === 0 ? (
              <p className="text-gray-400">No subscribers yet.</p>
            ) : (
              newsletter.map((n) => (
                <div key={n.id} className="bg-gray-900 border border-gray-800 rounded-xl p-6">
                  <div className="flex items-center justify-between">
                    <p className="text-white font-semibold">{n.email}</p>
                    <span className="text-xs text-gray-500">
                      {new Date(n.created_at).toLocaleString()}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </main>
  );
}
