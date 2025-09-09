import React, { useState } from "react";
import ContactForm from "./components/ContactForm";
import ContactList from "./components/ContactList";
import ConfirmModal from "./components/ConfirmModal";


export interface Contact {
  id: number;
  name: string;
  phone: string;
}

const App: React.FC = () => {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [editingContact, setEditingContact] = useState<Contact | null>(null);
  const [deletingContact, setDeletingContact] = useState<Contact | null>(null);

  const handleSave = (contact: Contact) => {
    if (editingContact) {
      setContacts((prev) =>
        prev.map((c) => (c.id === contact.id ? contact : c))
      );
      setEditingContact(null);
    } else {
      setContacts((prev) => [...prev, contact]);
    }
  };

  const handleEdit = (contact: Contact) => {
    setEditingContact(contact);
  };

  const handleDelete = (contact: Contact) => {
    setDeletingContact(contact);
  };

  const confirmDelete = () => {
    if (deletingContact) {
      setContacts((prev) => prev.filter((c) => c.id !== deletingContact.id));
      setDeletingContact(null);
    }
  };

  return (
    <div className="max-w-2xl mx-auto mt-8 p-4 bg-white rounded shadow">
      <h1 className="text-2xl font-bold mb-4">📇 Quản Lý Liên Hệ</h1>
      <ContactForm
        onSave={handleSave}
        existingContacts={contacts}
        editingContact={editingContact}
        onCancelEdit={() => setEditingContact(null)}
      />
      <ContactList
        contacts={contacts}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
      <ConfirmModal
        contact={deletingContact}
        onConfirm={confirmDelete}
        onCancel={() => setDeletingContact(null)}
      />
    </div>
  );
};

export default App;
