const DeletePopup = ({ user, onCancel, onConfirm }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">
      <div className="bg-white p-6 w-80 rounded-lg">
        <h3 className="text-lg font-semibold">Delete User?</h3>
        <p className="text-gray-600 mt-2">
          Are you sure you want to delete <b>{user.name}</b>?
        </p>

        <div className="flex justify-end mt-4 gap-3">
          <button
            onClick={onCancel}
            className="px-4 py-2 rounded bg-gray-300"
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            className="px-4 py-2 rounded bg-red-600 text-white"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeletePopup;
