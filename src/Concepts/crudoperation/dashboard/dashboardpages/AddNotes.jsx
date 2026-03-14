import axios from "axios";
import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

const AddNotes = () => {
  const [formdata, setFormData] = useState({
    title: "",
    description: "",
    category: "",
  });
  const { userId } = useParams();
  const navigate = useNavigate();

  const handleInput = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formdata, [name]: value });
  };

  const handleForm = async (e) => {
    e.preventDefault();
    console.log(formdata);
    try {
      const { data } = await axios.post("/notes", {
        ...formdata,
        userId,
      });
      toast.success("notes added", { position: "top-left" });
      setFormData({
        title: "",
        description: "",
        category: "",
      });
      navigate(`/dashboard/allnotes/${userId}`);
    } catch (error) {
      toast.error("Something went wrong", { position: "top-right" });
      console.log(error.message);
    }
  };
  return (
    <div className="flex justify-center items-center bg-gray-100 w-full">
      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-700">
          Add New Note
        </h2>

        {/* Title */}
        <form onSubmit={handleForm}>
          <div className="mb-4">
            <label className="block text-gray-600 mb-2">Title</label>
            <input
              type="text"
              id="title"
              placeholder="Enter note title"
              name="title"
              value={formdata.title}
              onChange={handleInput}
              className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Description */}
          <div className="mb-4">
            <label className="block text-gray-600 mb-2">Description</label>
            <textarea
              rows="4"
              id="description"
              name="description"
              value={formdata.description}
              onChange={handleInput}
              placeholder="Write your note..."
              className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            ></textarea>
          </div>

          {/* Category */}
          <div className="mb-6">
            <label className="block text-gray-600 mb-2">Category</label>
            <select
              name="category"
              id="category"
              value={formdata.category}
              onChange={handleInput}
              className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              <option>Personal</option>
              <option>Work</option>
              <option>Study</option>
            </select>
          </div>

          {/* Button */}
          <button className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition">
            Add Note
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddNotes;
