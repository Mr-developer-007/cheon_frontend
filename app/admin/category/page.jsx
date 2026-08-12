"use client"
import { admin_url } from '@/components/utlis'
import React, { useEffect, useState, useRef } from 'react'
import { toast } from 'react-toastify'
import { FiEdit, FiTrash2, FiPlus, FiSave, FiX, FiCheckCircle, FiXCircle } from 'react-icons/fi'

const CategoryPage = () => {
  const [categories, setCategories] = useState([]);
  const [editingId, setEditingId] = useState(null);
  
  // Unified state for both adding and editing
  const [catData, setCatData] = useState({
    title: "",
    image: null
  });

  const fileInputRef = useRef(null);

  // Fetch Categories
  const getAllCategory = async () => {
    try {
      const response = await fetch(`${admin_url}/category/get`);
      const data = await response.json();
      
      if (data.success) {
        setCategories(data.data);
      } else {
        toast.error(data.message || "Failed to load categories");
      }
    } catch (error) {
      toast.error(error.message || "Network error occurred");
    }
  }

  useEffect(() => {
    getAllCategory();
  }, []);

  // Handle Form Submit (Both Add and Update)
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!catData.title) {
      toast.warn("Title is required");
      return;
    }

    if (!editingId && !catData.image) {
      toast.warn("Image is required for new categories");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("title", catData.title);
      if (catData.image) {
        formData.append("image", catData.image);
      }

      const endpoint = editingId 
        ? `${admin_url}/category/update/${editingId}` 
        : `${admin_url}/category/create`;
        
      const method = editingId ? "PUT" : "POST";

      const response = await fetch(endpoint, {
        method: method,
        body: formData,
      });
      
      const data = await response.json();
      
      if (data.success) {
        toast.success(data.message || `Category ${editingId ? 'updated' : 'added'}!`);
        resetForm();
        getAllCategory();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message || "An error occurred");
    }
  }

  // Handle Delete
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this category?")) return;

    try {
      const response = await fetch(`${admin_url}/category/delete/${id}`, {
        method: "DELETE",
      });
      const data = await response.json();

      if (data.success) {
        toast.success(data.message || "Category deleted");
        getAllCategory();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message || "Failed to delete category");
    }
  }

  // Handle Status Toggle
  const handleToggleStatus = async (id, currentStatus) => {
    try {
      const newStatus = !currentStatus;
      const formData = new FormData();
      // Sending boolean as string, ensure your backend parses this correctly
      formData.append("isActive", newStatus.toString()); 

      const response = await fetch(`${admin_url}/category/update/${id}`, {
        method: "PUT",
        body: formData,
      });
      
      const data = await response.json();
      
      if (data.success) {
        toast.success(`Status updated to ${newStatus ? 'Active' : 'Inactive'}`);
        // Optimistically update the UI to feel faster
        setCategories(categories.map(cat => 
          cat._id === id ? { ...cat, isActive: newStatus } : cat
        ));
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message || "Failed to update status");
    }
  }

  // Populate form for editing
  const handleEditClick = (category) => {
    setEditingId(category._id);
    setCatData({ title: category.title, image: null }); 
    if (fileInputRef.current) fileInputRef.current.value = "";
    
    // Scroll to top where the form is
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Reset form state
  const resetForm = () => {
    setEditingId(null);
    setCatData({ title: "", image: null });
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Category Management</h1>

      {/* Form Section */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8">
        <h2 className="text-xl font-semibold text-gray-700 mb-4 flex items-center gap-2">
          {editingId ? <FiEdit className="text-blue-500" /> : <FiPlus className="text-green-500" />}
          {editingId ? 'Edit Category' : 'Add New Category'}
        </h2>
        
        <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-4 items-start md:items-end">
          <div className="flex-1 w-full">
            <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
            <input 
              type="text" 
              required 
              value={catData.title} 
              placeholder="e.g. Electronics" 
              onChange={(e) => setCatData(prev => ({...prev, title: e.target.value}))}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            />
          </div>

          <div className="flex-1 w-full">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Image {editingId && <span className="text-gray-400 text-xs">(Leave empty to keep current)</span>}
            </label>
            <input 
              type="file" 
              ref={fileInputRef}
              onChange={(e) => setCatData(prev => ({...prev, image: e.target.files[0]}))}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 transition-all cursor-pointer"
            />
          </div>

          <div className="flex gap-2 w-full md:w-auto">
            <button 
              type="submit" 
              className={`flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg text-white font-medium transition-all ${
                editingId ? 'bg-blue-600 hover:bg-blue-700' : 'bg-green-600 hover:bg-green-700'
              }`}
            >
              {editingId ? <FiSave /> : <FiPlus />}
              {editingId ? 'Update' : 'Add'}
            </button>
            
            {editingId && (
              <button 
                type="button" 
                onClick={resetForm}
                className="flex items-center justify-center p-2.5 bg-gray-200 text-gray-700 hover:bg-gray-300 rounded-lg transition-all"
                title="Cancel Edit"
              >
                <FiX size={20} />
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Table Display Section */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-white">
          <h2 className="text-xl font-semibold text-gray-700">Category List</h2>
          <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm font-medium">
            Total: {categories.length}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full whitespace-nowrap text-left">
            <thead className="bg-gray-50 text-gray-600 text-sm uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4 font-semibold">Image</th>
                <th className="px-6 py-4 font-semibold">Title</th>
                <th className="px-6 py-4 font-semibold">Slug</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold">Created Date</th>
                <th className="px-6 py-4 font-semibold text-center">Actions</th>
              </tr>
            </thead>
            
            <tbody className="divide-y divide-gray-100">
              {categories.length === 0 ? (
                <tr>
                  <td colSpan="6" className="px-6 py-10 text-center text-gray-500">
                    No categories found. Add one above!
                  </td>
                </tr>
              ) : (
                categories.map((category) => (
                  <tr key={category._id} className="hover:bg-gray-50 transition-colors">
                    {/* Image Column */}
                    <td className="px-6 py-4">
                      <div className="h-12 w-12 rounded-lg overflow-hidden border border-gray-200 bg-gray-100">
                        <img 
                          src={category.image} 
                          alt={category.title} 
                          className="h-full w-full object-cover"
                          onError={(e) => { e.target.src = 'https://via.placeholder.com/150?text=No+Img' }}
                        />
                      </div>
                    </td>

                    {/* Title Column */}
                    <td className="px-6 py-4">
                      <span className="font-medium text-gray-800 capitalize">
                        {category.title}
                      </span>
                    </td>

                    {/* Slug Column */}
                    <td className="px-6 py-4">
                      <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">
                        {category.slug}
                      </span>
                    </td>

                    {/* Status Toggle Column */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => handleToggleStatus(category._id, category.isActive)}
                          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 ${
                            category.isActive ? 'bg-green-500' : 'bg-gray-300'
                          }`}
                        >
                          <span 
                            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200 ease-in-out ${
                              category.isActive ? 'translate-x-6' : 'translate-x-1'
                            }`} 
                          />
                        </button>
                        <span className={`text-sm font-medium ${category.isActive ? 'text-green-600' : 'text-gray-500'}`}>
                          {category.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </div>
                    </td>

                    {/* Date Column */}
                    <td className="px-6 py-4 text-sm text-gray-500">
                      {new Date(category.createdAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric'
                      })}
                    </td>

                    {/* Actions Column */}
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center gap-3">
                        <button 
                          onClick={() => handleEditClick(category)}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          title="Edit"
                        >
                          <FiEdit size={18} />
                        </button>
                        <button 
                          onClick={() => handleDelete(category._id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="Delete"
                        >
                          <FiTrash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default CategoryPage;