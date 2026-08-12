"use client";
import { admin_url } from "@/components/utlis";
import { useParams, useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import {
  FiArrowLeft,
  FiEdit,
  FiBox,
  FiTag,
  FiCheckCircle,
  FiXCircle,
  FiImage,
} from "react-icons/fi";
import Link from "next/link";





const ProductViewPage = () => {
  const { id } = useParams();
  const router = useRouter();
  
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${admin_url}/product/get/view/${id}`);
      const data = await response.json();

      if (data.success) {
        setProduct(data.data);
      } else {
        toast.error(data.message || "Failed to load product details");
      }
    } catch (error) {
      toast.error("Network error while fetching product");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) fetchProduct();
  }, [id]);

  const handelDeleteProduct= async()=>{
    try {
      const response = await fetch(`${admin_url}/product/delete/${id}`,{
        method:"DELETE"
      })
      const data = await response.json();
      if(data.success){

        toast.success(data.message)
        router.push("/admin/products")
      }else{
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.response)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
        <p className="text-gray-500 mb-4">Product not found or has been deleted.</p>
        <button onClick={() => router.back()} className="text-black underline">Go Back</button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-6 font-sans text-gray-800 bg-gray-50 min-h-screen">
      {/* Header Actions */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-gray-500 hover:text-black transition-colors"
        >
          <FiArrowLeft /> Back to Products
        </button>
        <Link href={`/admin/products/${product._id}/edit`} className="flex items-center gap-2 bg-black text-white px-5 py-2.5 rounded-md hover:bg-gray-800 transition">
          <FiEdit /> Edit Product
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* LEFT COLUMN: Media */}
        <div className="space-y-6">
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <FiImage className="text-gray-400" /> Media
            </h3>
            {/* Main Thumbnail */}
            <div className="aspect-square w-full rounded-lg overflow-hidden bg-gray-100 border border-gray-200 mb-4">
              <img
                src={product.thumbnail}
                alt={product.title}
                className="w-full h-full object-cover"
              />
            </div>
            {/* Gallery */}
            {product.images && product.images.length > 0 && (
              <div className="grid grid-cols-4 gap-2">
                {product.images.map((img, idx) => (
                  <img
                    key={idx}
                    src={img}
                    alt={`Gallery ${idx}`}
                    className="w-full aspect-square object-cover rounded-md border border-gray-200 cursor-pointer hover:opacity-80"
                  />
                ))}
              </div>
            )}
          </div>

          {/* Status & Organization */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="font-semibold mb-4 border-b pb-2">Organization</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Status</span>
                <span className={`px-2 py-1 rounded-full text-xs font-semibold ${product.status ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                  {product.status ? "Active" : "Draft"}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-500">Category</span>
                <span className="font-medium bg-gray-100 px-2 py-1 rounded">{product.category.title}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-500">Wear Type</span>
                <span className="font-medium capitalize">{product.wearType}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-500">Target Audience</span>
                <span className="font-medium capitalize">{product.productfor}</span>
              </div>
            </div>

            {/* Badges */}
            <div className="mt-4 pt-4 border-t flex flex-wrap gap-2">
              {product.isFeatured && <span className="bg-amber-100 text-amber-800 text-xs px-2 py-1 rounded-full font-medium">★ Featured</span>}
              {product.isBestSeller && <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full font-medium">🔥 Best Seller</span>}
              {product.isNewArrival && <span className="bg-purple-100 text-purple-800 text-xs px-2 py-1 rounded-full font-medium">✨ New Arrival</span>}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Details & Variants */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Main Info Box */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="mb-6">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.title}</h1>
              <p className="text-gray-500 text-sm flex items-center gap-2">
                Slug: <code className="bg-gray-100 px-1 py-0.5 rounded text-black">{product.slug}</code>
              </p>
            </div>
            
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-gray-900 mb-2">Short Description</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{product.shortDescription}</p>
            </div>

            <div className="mb-6">
              <h3 className="text-sm font-semibold text-gray-900 mb-2">Full Description</h3>
              <div className="text-gray-600 text-sm leading-relaxed bg-gray-50 p-4 rounded-md border border-gray-100 min-h-[100px]">
                {product.description}
              </div>
            </div>

            {/* Tags & Bullet Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-gray-100">
              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2"><FiTag /> Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {product.tags.length > 0 ? product.tags.map((tag, idx) => (
                    <span key={idx} className="bg-gray-100 text-gray-700 text-xs px-2.5 py-1 rounded-md border border-gray-200">
                      {tag}
                    </span>
                  )) : <span className="text-xs text-gray-400">No tags added.</span>}
                </div>
              </div>
              
              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-3">Product Details List</h3>
                <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                  {product.details.length > 0 ? product.details.map((detail, idx) => (
                    <li key={idx}>{detail}</li>
                  )) : <li className="text-xs text-gray-400 list-none">No details added.</li>}
                </ul>
              </div>
            </div>
            
            {/* Features Dictionary/Map */}
            {product.features && Object.keys(product.features).length > 0 && (
              <div className="mt-6 pt-6 border-t border-gray-100">
                <h3 className="text-sm font-semibold text-gray-900 mb-3">Custom Features</h3>
                <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                  {Object.entries(product.features).map(([key, value], idx) => (
                    <div key={idx} className="flex justify-between text-sm border-b border-gray-50 pb-1">
                      <span className="text-gray-500">{key}:</span>
                      <span className="font-medium text-gray-900">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Variants Table */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <FiBox /> Product Variants ({product.variants.length})
            </h2>
            
            <div className="overflow-x-auto border border-gray-200 rounded-lg">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    <th className="p-3 border-b">SKU</th>
                    <th className="p-3 border-b">Attributes</th>
                    <th className="p-3 border-b text-right">Base Price</th>
                    <th className="p-3 border-b text-right">MRP</th>
                    <th className="p-3 border-b text-right">Stock</th>
                    <th className="p-3 border-b text-center">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {product.variants.map((variant) => (
                    <tr key={variant._id} className="hover:bg-gray-50 text-sm">
                      <td className="p-3 font-medium text-gray-900">{variant.sku || "N/A"}</td>
                      <td className="p-3 text-gray-600 capitalize">
                        {variant.attributes?.itemtype}: <span className="font-semibold text-black">{variant.attributes?.value}</span>
                      </td>
                      <td className="p-3 text-right font-medium text-gray-900">₹{variant.basePrice}</td>
                      <td className="p-3 text-right text-gray-500 line-through">₹{variant.mrp}</td>
                      <td className="p-3 text-right">
                        <span className={`font-semibold ${variant.stock > 10 ? 'text-green-600' : 'text-red-600'}`}>
                          {variant.stock}
                        </span>
                      </td>
                      <td className="p-3 text-center">
                        {variant.isActive ? (
                          <FiCheckCircle className="text-green-500 inline text-lg" title="Active" />
                        ) : (
                          <FiXCircle className="text-red-500 inline text-lg" title="Inactive" />
                        )}
                      </td>
                    </tr>
                  ))}
                  {product.variants.length === 0 && (
                    <tr>
                      <td colSpan={6} className="p-6 text-center text-gray-500">No variants available for this product.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

          </div>
<div className="flex justify-end">
   <button onClick={handelDeleteProduct} className="text-red-800 bg-red-300 font-bold px-3 py-2  rounded-2xl cursor-pointer">Delete Product</button>
</div>


        </div>
      </div>
    </div>
  );
};

export default ProductViewPage;