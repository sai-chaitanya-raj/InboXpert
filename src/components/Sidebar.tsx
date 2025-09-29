export default function Sidebar() {
  const tabs = ["Inbox", "Important", "Work", "Personal", "Spam"];
  return (
    <aside className="w-60 bg-white p-4 border-r h-screen">
      <ul className="space-y-4">
        {tabs.map((tab) => (
          <li key={tab} className="font-semibold hover:text-blue-600 cursor-pointer">
            {tab}
          </li>
        ))}
      </ul>
    </aside>
  );
}