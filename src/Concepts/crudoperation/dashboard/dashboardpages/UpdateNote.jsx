import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const UpdateNote = () => {
  const { userId, postId } = useParams();
  const navigate = useNavigate();

  const [formdata, setFormData] = useState({
    title: "",
    description: "",
    category: "",
  });

  const handleInput = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formdata,
      [name]: value,
    });
  };

  const getSingleNote = async () => {
    try {
      const { data } = await axios.get(`http://localhost:3000/notes/${postId}`);
      setFormData(data);
    } catch (error) {
      console.log(error.message);
    }
  };

  useEffect(() => {
    getSingleNote();
  }, []);

  const handleForm = async (e) => {
    e.preventDefault();

    try {
      await axios.patch(`http://localhost:3000/notes/${id}`, formdata);

      toast.success("Note Updated Successfully");

      navigate("/dashboard/allnotes");
    } catch (error) {
      toast.error("Something went wrong");
    }
  };

  return (
    <div className="flex justify-center items-center bg-gray-100 w-full min-h-screen">
      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-700">
          Update Note
        </h2>

        <form onSubmit={handleForm}>
          <div className="mb-4">
            <label className="block text-gray-600 mb-2">Title</label>
            <input
              type="text"
              name="title"
              value={formdata.title}
              onChange={handleInput}
              className="w-full border border-gray-300 rounded-lg p-2"
            />
          </div>

          <div className="mb-4">
            <label className="block text-gray-600 mb-2">Description</label>
            <textarea
              rows="4"
              name="description"
              value={formdata.description}
              onChange={handleInput}
              className="w-full border border-gray-300 rounded-lg p-2"
            ></textarea>
          </div>

          <div className="mb-6">
            <label className="block text-gray-600 mb-2">Category</label>

            <select
              name="category"
              value={formdata.category}
              onChange={handleInput}
              className="w-full border border-gray-300 rounded-lg p-2"
            >
              <option value="Personal">Personal</option>
              <option value="Work">Work</option>
              <option value="Study">Study</option>
            </select>
          </div>

          <button className="w-full bg-blue-500 text-white py-2 rounded-lg">
            Update Note
          </button>
        </form>
      </div>
    </div>
  );
};

export default UpdateNote;
