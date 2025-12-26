import React, { useState } from "react";
import UserCard from "./UserCard";

const Users = () => {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    website: "",
  });

  // Handle input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Create user
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.phone || !form.website) return;

    setUsers([...users, form]);
    setForm({ name: "", email: "", phone: "", website: "" });
  };

  // Dummy edit handler
  const handleEdit = (user) => {
    alert(`Edit: ${user.name}`);
  };

  // Dummy delete handler
  const handleDelete = (user) => {
    setUsers(users.filter((u) => u !== user));
  };

  return (
    <div className="p-6">

      {/* Create User Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-md p-6 rounded-xl max-w-md mx-auto mb-10"
      >
        <h2 className="text-2xl font-bold mb-4 text-center">Create User</h2>

        <input
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          className="w-full mb-3 p-2 border rounded-lg"
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="w-full mb-3 p-2 border rounded-lg"
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone"
          value={form.phone}
          onChange={handleChange}
          className="w-full mb-3 p-2 border rounded-lg"
        />

        <input
          type="text"
          name="website"
          placeholder="Website"
          value={form.website}
          onChange={handleChange}
          className="w-full mb-4 p-2 border rounded-lg"
        />

        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded-lg w-full hover:bg-blue-600"
        >
          Add User
        </button>
      </form>

      {/* Show Users */}
      <div className="flex flex-wrap gap-6 justify-center">
        {users.map((user, index) => (
          <UserCard
            key={index}
            user={user}
            index={index}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </div>
  );
};

export default Users;
