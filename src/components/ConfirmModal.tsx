import React from "react";
import type { Contact } from "../App";

interface ConfirmModalProps {
  contact: Contact | null;
  onConfirm: () => void;
  onCancel: () => void;
}

const ConfirmModal: React.FC<ConfirmModalProps> = ({ contact, onConfirm, onCancel }) => {
  if (!contact) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40">
      <div className="bg-white p-6 rounded shadow-lg w-80">
        <p>
          Bạn có chắc chắn muốn xóa liên hệ <b>{contact.name}</b>?
        </p>
        <div className="flex justify-end gap-2 mt-4">
          <button
            onClick={onCancel}
            className="bg-gray-400 text-white px-4 py-1 rounded hover:bg-gray-500"
          >
            Hủy
          </button>
          <button
            onClick={onConfirm}
            className="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600"
          >
            Xóa
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmModal;
