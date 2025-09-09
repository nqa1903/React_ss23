import React from "react";
import type { Contact } from "../App";

interface ContactItemProps {
  contact: Contact;
  onEdit: (contact: Contact) => void;
  onDelete: (contact: Contact) => void;
}

const ContactItem: React.FC<ContactItemProps> = ({ contact, onEdit, onDelete }) => {
  return (
    <tr>
      <td className="border px-4 py-2">{contact.name}</td>
      <td className="border px-4 py-2">{contact.phone}</td>
      <td className="border px-4 py-2 flex gap-2">
        <button
          onClick={() => onEdit(contact)}
          className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
        >
          Sửa
        </button>
        <button
          onClick={() => onDelete(contact)}
          className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
        >
          Xóa
        </button>
      </td>
    </tr>
  );
};

export default ContactItem;
