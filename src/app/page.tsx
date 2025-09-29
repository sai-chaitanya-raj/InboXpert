"use client";
import Navbar from "../components/Navbar";

export default function Home() {
  return (
    <main className="bg-gray-50 min-h-screen">
      <Navbar />
      <section className="flex flex-col items-center justify-center text-center py-20 px-4">
        <h1 className="text-5xl font-bold text-blue-600 mb-4">
          Welcome to InboXpert
        </h1>
        <p className="text-gray-700 text-lg max-w-xl mb-8">
          Master your inbox. Never miss what matters. Summarize, prioritize, and get notified for the emails that matter most.
        </p>
        <button
        onClick={() => window.location.href="/dashboard"}
         className="bg-blue-600 text-white font-semibold px-6 py-3 rounded hover:bg-blue-500 transition">
          Get Started
        </button>
      </section>

      {/* Mockup section */}
      <section className="bg-white shadow-md rounded-xl p-6 max-w-4xl mx-auto mt-10">
        <h2 className="text-2xl font-bold mb-4">Your Smart Inbox Preview</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 border rounded hover:shadow-md transition cursor-pointer">
            <h3 className="font-semibold">John Doe</h3>
            <p className="text-gray-600 text-sm">Meeting tomorrow at 10 AM</p>
          </div>
          <div className="p-4 border rounded hover:shadow-md transition cursor-pointer">
            <h3 className="font-semibold">Amazon</h3>
            <p className="text-gray-600 text-sm">Your order has been shipped</p>
          </div>
          <div className="p-4 border rounded hover:shadow-md transition cursor-pointer">
            <h3 className="font-semibold">Netflix</h3>
            <p className="text-gray-600 text-sm">New show recommendations for you</p>
          </div>
        </div>
      </section>
    </main>
  );
}