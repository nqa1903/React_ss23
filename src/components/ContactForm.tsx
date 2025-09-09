import React, { useState, useEffect } from "react";
import type { Contact } from "../App";

interface ContactFormProps {
  onSave: (contact: Contact) => void;
  existingContacts: Contact[];
  editingContact: Contact | null;
  onCancelEdit: () => void;
}

const ContactForm: React.FC<ContactFormProps> = ({
  onSave,
  existingContacts,
  editingContact,
  onCancelEdit,
}) => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (editingContact) {
      setName(editingContact.name);
      setPhone(editingContact.phone);
    } else {
      setName("");
      setPhone("");
    }
  }, [editingContact]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !phone.trim()) {
      setError("Tên và số điện thoại không được để trống");
      return;
    }

    const duplicate = existingContacts.some(
      (c) => c.phone === phone && c.id !== editingContact?.id
    );
    if (duplicate) {
      setError("Số điện thoại đã tồn tại");
      return;
    }

    const newContact: Contact = editingContact
      ? { ...editingContact, name, phone }
      : { id: Date.now(), name, phone };

    onSave(newContact);
    setName("");
    setPhone("");
    setError("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
      <input
        type="text"
        placeholder="Tên liên hệ"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="border rounded px-2 py-1 w-1/2"
      />
      <input
        type="text"
        placeholder="Số điện thoại"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        className="border rounded px-2 py-1 w-1/2"
      />
      <button
        type="submit"
        className="bg-green-600 text-white px-4 rounded hover:bg-green-700"
      >
        {editingContact ? "Cập nhật" : "Thêm"}
      </button>
      {editingContact && (
        <button
          type="button"
          onClick={onCancelEdit}
          className="bg-gray-400 text-white px-4 rounded hover:bg-gray-500"
        >
          Hủy
        </button>
      )}
      {error && <p className="text-red-500 ml-2">{error}</p>}
    </form>
  );
};

export default ContactForm;
