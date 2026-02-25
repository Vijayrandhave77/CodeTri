"use client";

const dummyContacts = [
  { id: 1, name: "John Doe", email: "john@example.com", message: "Hi, I need help." },
  { id: 2, name: "Jane Smith", email: "jane@example.com", message: "Interested in your services." },
];

export default function ContactPage() {
  return (
    <div className="overflow-x-auto">
      <h2 className="text-2xl font-semibold mb-4 text-dark-color">Contact Inquiries</h2>

      <table className="min-w-full bg-white shadow-md rounded-lg overflow-hidden">
        <thead className="bg-primary-color text-white">
          <tr>
            <th className="py-3 px-6 text-left">Name</th>
            <th className="py-3 px-6 text-left">Email</th>
            <th className="py-3 px-6 text-left">Message</th>
          </tr>
        </thead>
        <tbody>
          {dummyContacts.map((contact) => (
            <tr key={contact.id} className="border-b last:border-b-0 hover:bg-gray-100">
              <td className="py-3 px-6">{contact.name}</td>
              <td className="py-3 px-6">{contact.email}</td>
              <td className="py-3 px-6">{contact.message}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
