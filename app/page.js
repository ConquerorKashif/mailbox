'use client'
import Image from "next/image";
import { useState } from "react";
function MailboxApp() {

  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  const emails = [
    {
      id: 1,
      sender: "Azure Palm Resort",
      initial: "A",
      color: "bg-yellow-600",
      time: "9:30 AM",
      subject: "Action Required: Complete Your Pre Check-in",
      preview: "Dear Guest, Welcome to Azure Palm Resort. Please complete your pre check-in to ensure a smooth arrival…",
      unread: true,
      accentColor: "text-yellow-400",
      borderColor: "border-yellow-500/30",
    },
    {
      id: 2,
      sender: "Netflix",
      initial: "N",
      color: "bg-red-700",
      time: "3d ago",
      subject: "New Releases This Week",
      preview: "Check out the latest shows and movies…",
      unread: false,
      accentColor: "text-white",
      borderColor: "border-white/10",
    },
    {
      id: 3,
      sender: "Spotify",
      initial: "S",
      color: "bg-green-600",
      time: "4d ago",
      subject: "Your Weekly Mix is Ready",
      preview: "Discover new music tailored for you…",
      unread: false,
      accentColor: "text-white",
      borderColor: "border-white/10",
    },
    {
      id: 4,
      sender: "Amazon Prime",
      initial: "A",
      color: "bg-orange-700",
      time: "5d ago",
      subject: "Your package has been delivered",
      preview: "Track your recent orders and more…",
      unread: false,
      accentColor: "text-white",
      borderColor: "border-white/10",
    },
  ];
  const filtered = emails.filter(
    (e) =>
      e.sender.toLowerCase().includes(search.toLowerCase()) ||
      e.subject.toLowerCase().includes(search.toLowerCase())
  );
  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      {/* Phone Frame */}
      <div
        className="relative bg-zinc-950 rounded-[3rem] overflow-hidden shadow-2xl border border-zinc-800"
        style={{ width: 375, minHeight: 780 }}
      >
        {/* Status Bar */}
        <div className="flex justify-between items-center px-7 pt-4 pb-2 text-white text-sm font-semibold">
          <span>9:41</span>
          <div className="flex items-center gap-1 text-xs">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M1 9l2 2c4.97-4.97 13.03-4.97 18 0l2-2C16.93 2.93 7.08 2.93 1 9zm8 8l3 3 3-3c-1.65-1.66-4.34-1.66-6 0zm-4-4l2 2c2.76-2.76 7.24-2.76 10 0l2-2C15.14 9.14 8.87 9.14 5 13z" />
            </svg>
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M15.67 4H14V2h-4v2H8.33C7.6 4 7 4.6 7 5.33v15.33C7 21.4 7.6 22 8.33 22h7.33c.74 0 1.34-.6 1.34-1.33V5.33C17 4.6 16.4 4 15.67 4z" />
            </svg>
          </div>
        </div>

        {/* Header */}
        <div className="flex justify-between items-center px-6 pt-3 pb-4">
          <h1 className="text-white text-3xl font-bold tracking-tight">Mailboxes</h1>
          <button className="text-yellow-400 text-base font-medium">Edit</button>
        </div>

        {/* Search */}
        <div className="px-5 mb-4">
          <div className="flex items-center gap-3 bg-zinc-800/80 rounded-xl px-4 py-3">
            <svg className="w-5 h-5 text-zinc-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search"
              className="bg-transparent text-zinc-300 placeholder-zinc-500 text-base outline-none flex-1"
            />
          </div>
        </div>

        {/* Email List */}
        <div className="divide-y divide-zinc-800">
          {filtered.map((email) => (
            <button
              key={email.id}
              onClick={() => setSelected(selected === email.id ? null : email.id)}
              className={`w-full text-left px-5 py-4 flex gap-4 transition-colors ${selected === email.id ? "bg-zinc-800/60" : "hover:bg-zinc-900/80"
                }`}
            >
              {/* Avatar */}
              <div
                className={`w-11 h-11 rounded-full ${email.color} flex items-center justify-center flex-shrink-0 text-white font-bold text-lg`}
              >
                {email.initial}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start mb-0.5">
                  <span
                    className={`font-semibold text-base truncate ${email.unread ? "text-yellow-400" : "text-white"
                      }`}
                  >
                    {email.sender}
                  </span>
                  <span className="text-zinc-500 text-xs ml-2 flex-shrink-0">{email.time}</span>
                </div>
                <p
                  className={`text-sm font-semibold truncate ${email.unread ? "text-yellow-300" : "text-zinc-300"
                    }`}
                >
                  {email.subject}
                </p>
                <p className="text-sm text-zinc-500 truncate mt-0.5">{email.preview}</p>
              </div>
            </button>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex justify-center py-4 mt-4">
          <div className="w-28 h-1 bg-zinc-700 rounded-full" />
        </div>
      </div>
    </div>
  );
}
export default function Home() {
  return (
    <div>
      <MailboxApp />
    </div>
  );
}
