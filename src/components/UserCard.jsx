import React, { useState } from "react";
import image1 from "../assets/image1.svg";
import image2 from "../assets/image2.svg";
import image3 from "../assets/image3.svg";
import image4 from "../assets/image4.svg";
import image5 from "../assets/image5.svg";
import image6 from "../assets/image6.svg";
import image7 from "../assets/image7.svg";
import image8 from "../assets/image8.svg";
import image9 from "../assets/image9.svg";
import image10 from "../assets/image10.svg";

const pics = [
  image1,
  image2,
  image3,
  image4,
  image5,
  image6,
  image7,
  image8,
  image9,
  image10,
];

const UserCard = ({ user, index, onEdit, onDelete }) => {
  const [isFavorite, setIsFavorite] = useState(false);

  const handleFavorite = () => {
    setIsFavorite(!isFavorite);
  };

  return (
    <div className="bg-white shadow-md p-6 rounded-xl flex flex-col items-center text-center w-full sm:w-96">
      
      {/* User Image */}
      <img
        src={pics[index % pics.length]}
        alt="User"
        className="w-24 h-24 mx-auto rounded-full object-cover mb-3"
      />

      {/* User Name */}
      <h2 className="text-xl font-semibold">{user.name}</h2>

      {/* User Email */}
      <p className="text-gray-600">{user.email}</p>

      {/* User Phone */}
      <p className="text-gray-600">{user.phone}</p>

      {/* User Website */}
      <p className="text-gray-600">{user.website}</p>

      {/* Icons Section */}
      <div className="mt-4 flex gap-6 text-xl">
        
        {/* Favorite Icon */}
        <span
          onClick={handleFavorite}
          className={`cursor-pointer ${
            isFavorite ? "text-red-500" : "text-gray-500"
          } hover:text-red-600`}
        >
          {isFavorite ? "❤️" : "🤍"}
        </span>

        {/* Edit Icon */}
        <span
          onClick={() => onEdit(user)}
          className="cursor-pointer text-orange-500 hover:text-orange-700"
        >
          ✏️
        </span>

        {/* Delete Icon */}
        <span
          onClick={() => onDelete(user)}
          className="cursor-pointer text-gray-500 hover:text-gray-700"
        >
          🗑️
        </span>
      </div>
    </div>
  );
};

export default UserCard;
