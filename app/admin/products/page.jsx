"use client";
import { admin_url } from "@/components/utlis";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { FiEdit, FiTrash2, FiExternalLink } from "react-icons/fi";
import { MdOutlineLocalOffer } from "react-icons/md";
import { IoEye } from "react-icons/io5";
import Link from "next/link";



const ProductTablePage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${admin_url}/product/get/all`);
      const data = await response.json();

      if (data.success) {
        setProducts(data.data);
      } else {
        toast.error(data.message || "Failed to load products");
      }
    } catch (error) {
      toast.error("Network error while fetching products");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleEdit = (productId) => {
    // Implement your routing here, e.g., router.push(`/admin/products/${productId}`)
    console.log("Navigate to edit:", productId);
  };

  return (
    <div className="max-w-7xl mx-auto p-6 text-gray-800 font-sans">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <MdOutlineLocalOffer className="text-gray-500" /> Products
          </h1>
          <p className="text-sm text-gray-500 mt-1">Manage your store's inventory and catalog.</p>
        </div>
      </div>

      <div className="bg-white border border-gray-100 rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100 text-sm font-medium text-gray-500 uppercase tracking-wider">
                <th className="p-4">Product</th>
                <th className="p-4">Category</th>
                <th className="p-4">Type</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loading ? (
                // Loading Skeleton
                [...Array(3)].map((_, i) => (
                  <tr key={i} className="animate-pulse">
                    <td className="p-4 flex items-center gap-3">
                      <div className="w-12 h-12 bg-gray-200 rounded-md"></div>
                      <div className="h-4 bg-gray-200 rounded w-24"></div>
                    </td>
                    <td className="p-4"><div className="h-4 bg-gray-200 rounded w-20"></div></td>
                    <td className="p-4"><div className="h-4 bg-gray-200 rounded w-16"></div></td>
                    <td className="p-4"><div className="h-4 bg-gray-200 rounded w-16"></div></td>
                    <td className="p-4 text-right"><div className="h-8 bg-gray-200 rounded w-8 ml-auto"></div></td>
                  </tr>
                ))
              ) : products.length === 0 ? (
                // Empty State
                <tr>
                  <td colSpan={5} className="p-8 text-center text-gray-500">
                    No products found. Add some to see them here.
                  </td>
                </tr>
              ) : (
                // Data Rows
                products.map((product) => (
                  <tr key={product._id} className="hover:bg-gray-50 transition-colors group">
                    {/* Product Image & Title */}
                    <td className="p-4">
                      <div className="flex items-center gap-4">
                        <img
                          src={product.thumbnail}
                          alt={product.title}
                          className="w-12 h-12 object-cover rounded-md border border-gray-200"
                        />
                        <div>
                          <p className="font-semibold text-gray-900 group-hover:text-black transition-colors">
                            {product.title}
                          </p>
                          <p className="text-xs text-gray-500 flex items-center gap-1">
                            /{product.slug} <FiExternalLink className="cursor-pointer hover:text-gray-800" />
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Category */}
                    <td className="p-4">
                      <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-gray-100 text-sm font-medium text-gray-700">
                        {product.category?.title || "Uncategorized"}
                      </div>
                    </td>

                    {/* Target Audience & Wear Type */}
                    <td className="p-4">
                      <div className="flex flex-col">
                        <span className="text-sm font-medium text-gray-800 capitalize">{product.wearType}</span>
                        <span className="text-xs text-gray-500 capitalize">{product.productfor}</span>
                      </div>
                    </td>

                    {/* Status Badge */}
                    <td className="p-4">
                      <span
                        className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold ${
                          product.status
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {product.status ? "Active" : "Draft"}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                         
                          href={`/admin/products/${product._id}/edit`}
                          className="p-2 text-gray-400 hover:text-black hover:bg-gray-100 rounded-md transition-colors"
                        >
                          <FiEdit className="text-lg" />
                        </Link>
                        <Link
                         href={`/admin/products/${product._id}/view`}
                          className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"

>
                          <IoEye className="text-lg" />
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        
        {/* Simple Footer/Pagination Area */}
        <div className="p-4 border-t border-gray-100 text-sm text-gray-500 flex justify-between items-center">
          <span>Showing {products.length} products</span>
        </div>
      </div>
    </div>
  );
};

export default ProductTablePage;