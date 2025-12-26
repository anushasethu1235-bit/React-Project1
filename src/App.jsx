import React, { useEffect, useState } from "react";
import UserCard from "./components/UserCard";
import EditModal from "./components/EditModal";
import DeletePopup from "./components/DeletePopup";
import Users from "./components/Users";   // ✅ Added import

const App = () => {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  // Fetch users
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => response.json())
      .then((data) => setUsers(data))
      .catch((error) => console.error("Error fetching users:", error));
  }, []);

  // Handle Edit
  const handleEdit = (user) => {
    setSelectedUser(user);
    setIsEditOpen(true);
  };

  // Save Edited User
  const saveEditedUser = (updatedUser) => {
    const updatedList = users.map((user) =>
      user.id === updatedUser.id ? updatedUser : user
    );
    setUsers(updatedList);
    setIsEditOpen(false);
  };

  // Handle Delete
  const handleDelete = (user) => {
    setSelectedUser(user);
    setIsDeleteOpen(true);
  };

  // Confirm Delete
  const confirmDelete = () => {
    const updatedList = users.filter((user) => user.id !== selectedUser.id);
    setUsers(updatedList);
    setIsDeleteOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-4xl font-bold text-center mb-8">
        User Profiles
      </h1>

      {/* ✅ Create User Form */}
      <Users users={users} setUsers={setUsers} />

      {/* User Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {users.map((user, index) => (
          <UserCard
            key={user.id}
            user={user}
            index={index}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        ))}
      </div>

      {/* Edit Modal */}
      {isEditOpen && (
        <EditModal
          user={selectedUser}
          onSave={saveEditedUser}
          onClose={() => setIsEditOpen(false)}
        />
      )}

      {/* Delete Popup */}
      {isDeleteOpen && (
        <DeletePopup
          user={selectedUser}
          onConfirm={confirmDelete}
          onCancel={() => setIsDeleteOpen(false)}
        />
      )}
    </div>
  );
};

export default App;
