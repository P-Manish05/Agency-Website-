"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

type Testimonial = {
  id: string;
  name: string;
  role: string;
  message: string;
};

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchTestimonials() {
      const { data, error } = await supabase
        .from("testimonials")
        .select("*")
        .order("created_at", { ascending: true });

      if (error) {
        console.error(error);
      } else {
        setTestimonials(data || []);
      }
      setLoading(false);
    }

    fetchTestimonials();
  }, []);

  return (
    <section id="achievements" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">What Our Clients Say</h2>
          <p className="text-gray-400">
            Trusted by startups and businesses to build powerful digital products.
          </p>
        </div>

        {loading ? (
          <p className="text-center text-gray-400">Loading...</p>
        ) : (
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <div key={t.id} className="p-6 border border-gray-700 rounded-xl">
                <p className="text-gray-300 mb-4">"{t.message}"</p>
                <h4 className="font-semibold">{t.name}</h4>
                <span className="text-sm text-gray-400">{t.role}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}