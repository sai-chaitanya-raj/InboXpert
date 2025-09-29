interface EmailCardProps {
  sender: string;
  subject: string;
  snippet: string;
  time: string;
}

export default function EmailCard({ sender, subject, snippet, time }: EmailCardProps) {
  return (
    <div className="p-4 bg-white rounded shadow hover:shadow-md transition cursor-pointer flex justify-between">
      <div>
        <h3 className="font-semibold">{sender}</h3>
        <p className="text-gray-600">{subject}</p>
        <p className="text-gray-400 text-sm">{snippet}</p>
      </div>
      <div className="text-gray-400 text-sm">{time}</div>
    </div>
  );
}