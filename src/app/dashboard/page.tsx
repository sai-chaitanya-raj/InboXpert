import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import EmailCard from "../../components/EmailCard";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="flex">
        <Sidebar />

        <main className="flex-1 p-6">
          <h1 className="text-3xl font-bold mb-6">Inbox</h1>

          <div className="grid gap-4">
            <EmailCard sender="John Doe" subject="Meeting Tomorrow" snippet="Don't forget our 10 AM meeting" time="9:30 AM" />
            <EmailCard sender="Amazon" subject="Order Shipped" snippet="Your order #12345 is on the way" time="8:15 AM" />
            <EmailCard sender="Netflix" subject="New Recommendations" snippet="Check out the new shows for you" time="7:50 AM" />
          </div>
        </main>
      </div>
    </div>
  );
}