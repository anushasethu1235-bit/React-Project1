import { useState } from "react";

const EditModal = ({ user, onClose, onSave }) => {
  const [form, setForm] = useState({
    name: user.name,
    email: user.email,
    phone: user.phone,
    website: user.website,
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const submit = () => {
    onSave({ ...user, ...form });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
      <div className="bg-white p-6 rounded-lg w-96">
        <h2 className="text-xl font-semibold mb-4">Edit User</h2>

        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          className="w-full p-2 border rounded mb-3"
          placeholder="Name"
        />

        <input
          name="email"
          value={form.email}
          onChange={handleChange}
          className="w-full p-2 border rounded mb-3"
          placeholder="Email"
        />

        <input
          name="phone"
          value={form.phone}
          onChange={handleChange}
          className="w-full p-2 border rounded mb-3"
          placeholder="Phone"
        />

        <input
          name="website"
          value={form.website}
          onChange={handleChange}
          className="w-full p-2 border rounded mb-3"
          placeholder="Website"
        />

        <div className="flex justify-end gap-4">
          <button onClick={onClose} className="px-4 py-2 bg-gray-300 rounded">
            Cancel
          </button>

          <button onClick={submit} className="px-4 py-2 bg-blue-600 text-white rounded">
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditModal;
