"use client";
import { admin_url } from "@/components/utlis";
import { useParams, useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { FaSearch, FaPlus, FaCheck, FaTrash, FaArrowLeft } from "react-icons/fa";

const CollectionManagementPage = () => {
  const { id } = useParams();
  const router = useRouter();

  // States
  const [collection, setCollection] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // Search States
  const [searchText, setSearchText] = useState("");
  const [allSearch, setAllSearch] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  // Fetch Collection Details
  const fetchCollection = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${admin_url}/collection/getsingle/${id}`);
      const data = await response.json();

      if (data.success) {
        setCollection(data.collection);
      } else {
        toast.error("Failed to fetch collection details");
      }
    } catch (error) {
      toast.error("Network error while fetching collection");
    } finally {
      setLoading(false);
    }
  };

  // Fetch Search Results
  const fetchSearchProduct = async (search) => {
    try {
      setIsSearching(true);
      const response = await fetch(`${admin_url}/product/search/${search}`);
      const data = await response.json();

      if (data.success) {
        setAllSearch(data.data);
      } else {
        setAllSearch([]);
      }
    } catch (error) {
      setAllSearch([]);
      toast.error("Search failed");
    } finally {
      setIsSearching(false);
    }
  };

  // Add Product to Collection
  const addProduct = async (productId) => {
    try {
      const response = await fetch(`${admin_url}/collection/addproduct/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ productId }),
      });
      const data = await response.json();
      
      if (data.success) {
        setCollection(data.collection);
        toast.success("Product added successfully");
        setSearchText(""); // Clear search to close dropdown
        setShowDropdown(false);
      } else {
        toast.error(data.message || "Failed to add product");
      }
    } catch (error) {
      toast.error("Network error");
    }
  };

  // Optional: Remove Product (Assuming this endpoint exists based on your setup)
  const removeProduct = async (productId) => {
    try {
      const response = await fetch(`${admin_url}/collection/removeproduct/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId }),
      });
      const data = await response.json();
      
      if (data.success) {
        setCollection(data.collection);
        toast.success("Product removed");
      } else {
        toast.error(data.message || "Failed to remove product");
      }
    } catch (error) {
      toast.error("Network error");
    }
  };

  // Initial Fetch
  useEffect(() => {
    fetchCollection();
  }, []);

  // Debounced Search Effect
  useEffect(() => {
    const value = searchText.trim();

    if (value.length < 3) {
      setAllSearch([]);
      setIsSearching(false);
      setShowDropdown(false);
      return;
    }

    setShowDropdown(true);
    setIsSearching(true);

    const timer = setTimeout(() => {
      fetchSearchProduct(value);
    }, 500);

    return () => clearTimeout(timer);
  }, [searchText]);

  if (loading) {
    return (
      <div className="min-h-screen w-full bg-neutral-950 flex items-center justify-center text-white">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
      </div>
    );
  }

  if (!collection) {
    return (
      <div className="min-h-screen w-full bg-neutral-950 flex flex-col items-center justify-center text-white">
        <p className="text-xl text-neutral-400 mb-4">Collection not found.</p>
        <button onClick={() => router.back()} className="text-orange-500 hover:underline">Go Back</button>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-neutral-950 px-4 py-8 text-white font-sans">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* --- Header / Back Button --- */}
        <button 
          onClick={() => router.back()} 
          className="flex items-center gap-2 text-neutral-400 hover:text-white transition-colors"
        >
          <FaArrowLeft /> Back to Collections
        </button>

        {/* --- Collection Info Banner --- */}
        <div className="rounded-3xl border border-white/10 bg-neutral-900 p-6 shadow-2xl flex flex-col md:flex-row gap-6 items-start md:items-center relative overflow-hidden">
          <div className="h-32 w-32 shrink-0 rounded-2xl overflow-hidden bg-neutral-800 border border-white/10">
            <img 
              src={collection.image} 
              alt={collection.title} 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-grow">
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-3xl font-bold">{collection.title}</h1>
              <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${collection.isActive ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                {collection.isActive ? 'Active' : 'Inactive'}
              </span>
            </div>
            <p className="text-neutral-400 text-sm max-w-2xl leading-relaxed">
              {collection.des}
            </p>
            <div className="mt-4 flex gap-4 text-xs font-medium text-neutral-500 uppercase tracking-widest">
              <span>Items: {collection.product?.length || 0}</span>
              <span>Updated: {new Date(collection.updatedAt).toLocaleDateString()}</span>
            </div>
          </div>
        </div>

        {/* --- Search & Add Products Section --- */}
        <div className="relative z-50">
          <label className="block text-sm font-medium text-neutral-300 mb-2">Add Products to Collection</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <FaSearch className="text-neutral-500" />
            </div>
            <input
              type="text"
              placeholder="Search products by name or SKU..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-neutral-900 py-4 pl-12 pr-4 text-white outline-none transition placeholder:text-neutral-500 focus:border-orange-500 shadow-lg"
            />
          </div>

          {/* Search Dropdown */}
          {showDropdown && (
            <div className="absolute mt-2 w-full max-h-96 overflow-y-auto rounded-xl border border-white/10 bg-neutral-900 shadow-2xl py-2 scrollbar-thin scrollbar-thumb-neutral-700">
              {isSearching ? (
                <div className="p-4 text-center text-sm text-neutral-400">Searching products...</div>
              ) : allSearch.length > 0 ? (
                allSearch.map((item) => {
                  // Check if product is already in the collection
                  const isAdded = collection.product?.some(p => p._id === item._id);

                  return (
                    <div key={item._id} className="flex items-center justify-between p-3 hover:bg-white/5 transition-colors border-b border-white/5 last:border-0">
                      <div className="flex items-center gap-4">
                        <img src={item.thumbnail} alt={item.title} className="w-12 h-12 rounded-lg object-cover bg-neutral-800" />
                        <div>
                          <p className="font-semibold text-sm">{item.title}</p>
                          <p className="text-xs text-neutral-500 line-clamp-1">{item.shortDescription}</p>
                        </div>
                      </div>
                      
                      <button 
                        onClick={() => !isAdded && addProduct(item._id)}
                        disabled={isAdded}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                          isAdded 
                            ? "bg-white/10 text-neutral-400 cursor-not-allowed" 
                            : "bg-orange-500 text-white hover:bg-orange-600"
                        }`}
                      >
                        {isAdded ? <><FaCheck /> Added</> : <><FaPlus /> Add</>}
                      </button>
                    </div>
                  );
                })
              ) : (
                <div className="p-4 text-center text-sm text-neutral-400">No products found for "{searchText}"</div>
              )}
            </div>
          )}
        </div>

        {/* --- Existing Products Grid --- */}
        <div className="pt-6">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
            Products in Collection <span className="text-neutral-500 text-sm font-normal">({collection.product?.length || 0})</span>
          </h2>

          {collection.product?.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {collection.product.map((item) => (
                <div key={item._id} className="flex gap-4 p-4 rounded-xl border border-white/10 bg-neutral-900 hover:border-white/20 transition-colors group">
                  <div className="w-20 h-24 shrink-0 rounded-lg overflow-hidden bg-neutral-800">
                    <img src={item.thumbnail} alt={item.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex flex-col flex-grow justify-between py-1">
                    <div>
                      <p className="font-semibold text-sm line-clamp-1 mb-1">{item.title}</p>
                      <p className="text-xs text-neutral-500 uppercase tracking-widest">{item.slug}</p>
                    </div>
                    
                    <div className="flex justify-between items-center mt-2">
                      <span className="text-xs text-neutral-400 line-clamp-1 pr-2">{item.shortDescription}</span>
                      <button 
                        onClick={() => removeProduct(item._id)}
                        className="text-neutral-500 hover:text-red-500 transition-colors p-1.5 bg-neutral-800 rounded-md opacity-0 group-hover:opacity-100 focus:opacity-100"
                        title="Remove from collection"
                      >
                        <FaTrash size={12} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-white/10 bg-neutral-900/50 p-12 text-center text-neutral-500">
              <p>This collection is currently empty.</p>
              <p className="text-sm mt-1">Use the search bar above to add products.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default CollectionManagementPage;