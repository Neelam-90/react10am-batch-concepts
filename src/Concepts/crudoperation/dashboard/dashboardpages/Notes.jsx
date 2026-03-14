import React from "react";
import { useNavigate } from "react-router-dom";

const Notes = ({ data }) => {
  const navigate = useNavigate();
  return (
    <div className="max-w-sm mx-auto mt-6 bg-white shadow-md rounded-xl overflow-hidden border border-gray-200">
      <div className="h-62.5 w-62.5 flex flex-col items-center justify-center">
        {/* Note Title */}
        <h2 className="text-xl font-semibold text-gray-800 mb-2">
          Title : {data.title}
        </h2>

        {/* Category */}
        <span className="inline-block bg-blue-100 text-blue-600 text-xs px-3 py-1 rounded-full mb-2">
          Category {data.category}
        </span>

        {/* Note Description */}
        <p className="text-gray-600 mb-3">{data.description}</p>

        {/* Buttons */}
        <div className="flex justify-end gap-2 my-3">
          <button
            onClick={() =>
              navigate(`/dashboard/updatenote/${data.userId}/${data.id}`)
            }
            className="px-4 py-2 mt-3 bg-yellow-500 hover:bg-yellow-600 text-white rounded-lg text-sm font-medium"
          >
            Update
          </button>

          <button className="px-4 py-2 mt-3 bg-red-500 hover:bg-red-600 text-white rounded-lg text-sm font-medium">
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default Notes;
