'use client';

import { admin_url } from '@/components/utlis';
import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import { FiEdit, FiTrash2 } from 'react-icons/fi';

// 1. Import Toastify and its CSS
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Page = () => {
  const [collectionData, setCollectionData] = useState({
    title: "",
    des: "",
    image: null
  });
  
  const [collectionsList, setCollectionsList] = useState([]);

  // Handle standard text inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setCollectionData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle the file input
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setCollectionData((prev) => ({
      ...prev,
      image: file
    }));
  };

  // Fetch Collections
  const getCollection = async () => {
    try {
      const response = await fetch(`${admin_url}/collection/get`);
      const data = await response.json();
      
      if (data.success) {
        setCollectionsList(data.collections);
      }
    } catch (error) {
      console.error("Error fetching collections:", error);
      toast.error("Failed to load collections.");
    }
  };

  useEffect(() => {
    getCollection();
  }, []);

  // Handle Form Submiobjectt
  const handleAddCollection = async (e) => {
    e.preventDefault();

    if (!collectionData.title || !collectionData.image) {
      toast.error("Please provide at least a title and an image.");
      return;
    }

    // Show a loading toast
    const toastId = toast.loading("Saving collection...");

    try {
      const formData = new FormData();
      formData.append("title", collectionData.title);
      formData.append("des", collectionData.des);
      formData.append("image", collectionData.image);

      const response = await fetch(`${admin_url}/collection/create`, {
        method: 'POST',
        body: formData, 
      });

      if (!response.ok) {
        throw new Error("Failed to add collection");
      }
      
      getCollection(); // Refresh table
      setCollectionData({ title: "", des: "", image: null }); // Reset state
      e.target.reset(); // Clear file input visually
      
      // Update the loading toast to a success state
      toast.update(toastId, { 
        render: "Collection added successfully!", 
        type: "success", 
        isLoading: false, 
        autoClose: 3000 
      });

    } catch (error) {
      console.error("Error submitting form:", error);
      // Update the loading toast to an error state
      toast.update(toastId, { 
        render: "Error adding collection.", 
        type: "error", 
        isLoading: false, 
        autoClose: 3000 
      });
    }
  };

  // Edit Placeholder
  const handleEdit = (id) => {
    toast.info("Edit mode coming soon!");
  };

  // Delete Handler
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this collection?")) {
      // Add your API call here, e.g., fetch(`${admin_url}/collection/delete/${id}`, { method: 'DELETE' })
      try {
        

        const response = await fetch(`${admin_url}/collection/delete/${id}`,{
    method:"DELETE"
})

const data = await response.json()
if(data.success){
setCollectionsList(collectionsList.filter(col => col._id !== id));
      toast.success(data.success);
}else{
    toast.error(data.message)
}
      } catch (error) {
        toast.error(error.response.data.message)
      }

    
      
    }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6 min-h-screen bg-gray-50 p-6">
      
      {/* Mount the ToastContainer here */}
      <ToastContainer 
        position="top-right" 
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
      
      {/* LEFT: Add Collection Form */}
      <div className="w-full lg:w-1/3">
        <form 
          onSubmit={handleAddCollection} 
          className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col gap-4 sticky top-6"
        >
          <h2 className="text-xl font-bold text-gray-800 mb-2 border-b pb-2">Add New Collection</h2>

          {/* Title Input */}
          <div className="flex flex-col">
            <label htmlFor="title" className="text-sm font-medium text-gray-600 mb-1">Title</label>
            <input 
              type="text" 
              name="title" 
              id="title"
              value={collectionData.title}
              onChange={handleChange}
              placeholder="Collection Title"
              className="border border-gray-300 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              required
            />
          </div>

          {/* Description Input */}
          <div className="flex flex-col">
            <label htmlFor="des" className="text-sm font-medium text-gray-600 mb-1">Description</label>
            <textarea 
              name="des" 
              id="des"
              rows="3"
              value={collectionData.des}
              onChange={handleChange}
              placeholder="Short description"
              className="border border-gray-300 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm resize-none"
            />
          </div>

          {/* Image File Input */}
          <div className="flex flex-col">
            <label htmlFor="image" className="text-sm font-medium text-gray-600 mb-1">Cover Image</label>
            <input 
              type="file"  
              name="image" 
              id="image"
              accept="image/*" 
              onChange={handleFileChange}
              className="border border-gray-300 rounded-lg p-2 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 cursor-pointer text-sm"
              required
            />
          </div>

          {/* Submit Button */}
          <button 
            type="submit"
            className="mt-2 bg-blue-600 text-white font-semibold py-2.5 px-4 rounded-lg hover:bg-blue-700 transition-colors text-sm"
          >
            Save Collection
          </button>
        </form>
      </div>

      {/* RIGHT: Collections Table */}
      <div className="w-full lg:w-2/3">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <h2 className="text-xl font-bold text-gray-800 mb-4 border-b pb-2">Collections List</h2>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 text-gray-600 text-sm border-b">
                  <th className="p-3 font-semibold rounded-tl-lg">Image</th>
                  <th className="p-3 font-semibold">Title</th>
                  <th className="p-3 font-semibold">Description</th>
                  <th className="p-3 font-semibold">Status</th>
                  <th className="p-3 font-semibold">Products</th>
                  <th className="p-3 font-semibold text-center rounded-tr-lg">Actions</th>
                </tr>
              </thead>
              <tbody>
                {collectionsList.length > 0 ? (
                  collectionsList.map((col) => (
                    <tr key={col._id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                      <td className="p-3">
                        {col.image ? (
                          <img 
                            src={col.image} 
                            alt={col.title} 
                            className="w-12 h-12 rounded-lg object-cover border border-gray-200"
                          />
                        ) : (
                          <div className="w-12 h-12 bg-gray-100 rounded-lg border border-gray-200 flex items-center justify-center text-xs text-gray-400">No Img</div>
                        )}
                      </td>
                      <td className="p-3 font-medium text-gray-800">{col.title}</td>
                      <td className="p-3 text-gray-600 text-sm max-w-xs truncate">{col.des}</td>
                      <td className="p-3">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${col.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                          {col.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </td>

                      <td className="p-3">
                       <Link href={`/admin/collections/${col._id}`}>Add</Link>
                      </td>
                      <td className="p-3">
                        <div className="flex items-center justify-center gap-3">
                          <button 
                            onClick={() => handleEdit(col._id)}
                            className="text-blue-500 hover:text-blue-700 p-1.5 hover:bg-blue-50 rounded-md transition-colors"
                            title="Edit"
                          >
                            <FiEdit size={18} />
                          </button>
                          <button 
                            onClick={() => handleDelete(col._id)}
                            className="text-red-500 hover:text-red-700 p-1.5 hover:bg-red-50 rounded-md transition-colors"
                            title="Delete"
                          >
                            <FiTrash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="p-8 text-center text-gray-500">
                      No collections found. Add one to get started!
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Page;