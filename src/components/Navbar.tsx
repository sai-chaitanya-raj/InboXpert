import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white px-6 py-4 flex justify-between items-center">
      <div className="text-2xl font-bold">InboXpert</div>
      <div className="space-x-6">
        <Link href="/">Home</Link>
        <Link href="/features">Features</Link>
        <Link href="/contact">Contact</Link>
      </div>
      <div>
        <button className="bg-yellow-400 text-blue-800 font-semibold px-4 py-2 rounded hover:bg-yellow-300 transition">
          Login with Google
        </button>
      </div>
    </nav>
  );
}