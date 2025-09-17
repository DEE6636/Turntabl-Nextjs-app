
"use client";

import { useState } from "react";

const faqs = [
  { q: "How many days am I required to be in the office?", a: "At least 3 days in a week. Your selected days should be communicated with your lead beforehand." },
  { q: "What happens if I take a sick day or a holiday?", a: "If the sick day/holiday falls on one of your selected office days, your streak will be maintained and will not reset." },
  { q: "What is the 'Weekly Quota'?", a: "It is simply a visual indicator indicate that keeps track of how many full days (out of the minimum 3 days) you have been to the office for the current work week." },
  { q: "Will my streak break if I do not come to the office on my selected day but attend on a different day?", a: "No, your streak will not break. However, your lead will be notified of your absence on the originally selected day." },
  { q: "What happens if I spend more than 6h30m in the office but arrive later than 10:00 AM?", a: "No, your streak will not break but you will be flagged for not getting to the office on time." },
  { q: "What happens if I forget to clock in using the logger? Is my day lost?", a: "If you do not clock in with the logger, your data source is solely reliant on he access control but in case the access control is offline, your data for that day might be inaccurate. So we encourage everyone to use the logger once in a while to help keep accurate data." },
];

export default function Page() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="min-h-screen flex flex-col items-center justify-start bg-gradient-to-b from-lime-100 to-white p-6">
      <h1 className="text-xl font-bold text-center">FAQ</h1>
      <p className="text-lg font-semibold mb-6">Frequently Asked Questions</p>

      <div className="w-full max-w-md space-y-4">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="bg-lime-200 rounded-xl shadow p-4 cursor-pointer transition"
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
          >
            <div className="flex justify-between items-center">
              <span className="font-medium">{faq.q}</span>
              <span>{openIndex === index ? "▲" : "▼"}</span>
            </div>
            {openIndex === index && (
              <p className="mt-2 text-sm text-gray-700">{faq.a}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
