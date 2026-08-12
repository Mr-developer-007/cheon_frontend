"use client";

import { admin_url } from "@/components/utlis";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import {
  FaBoxOpen,
  FaImage,
  FaPlus,
  FaTrash,
  FaTags,
  FaSearch,
  FaSave,
} from "react-icons/fa";
import { MdDeleteOutline } from "react-icons/md";
import { SiTicktick } from "react-icons/si";
import { toast } from "react-toastify";

const emptyVariant = () => ({
  sku: "",
  attributes: {
    itemtype: "",
    value: "",
  },
  stock: 0,
  mrp: 0,
  basePrice: 0,
  images: [],
  isActive: true,
});

const Page = () => {
  const [variant, setVariant] = useState(emptyVariant());
 const [categories, setCategories] = useState([]);
  const [tagInput, setTagInput] = useState("");
  const [detailInput, setDetailInput] = useState("");
  const [keywordInput, setKeywordInput] = useState("");
  const [featureKey, setFeatureKey] = useState("");
  const [featureValue, setFeatureValue] = useState("");
  const [variantImagesInput, setVariantImagesInput] = useState("");
  const [loading, setLoading] = useState(false);
 const routes = useRouter()
  const [data, setData] = useState({
    title: "",
    shortDescription: "",
    description: "",
    thumbnail: null,
    images: [],
    category: "",
    wearType: "top",
    productfor: "female",
    isFeatured: false,
    isBestSeller: false,
    isNewArrival: false,
    tags: [],
    details: [],
    features: {},
    variants: [],
    seo: {
      metaTitle: "",
      metaDescription: "",
      keywords: [],
    },
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSeoChange = (e) => {
    const { name, value } = e.target;

    setData((prev) => ({
      ...prev,
      seo: {
        ...prev.seo,
        [name]: value,
      },
    }));
  };

  const handleCheckbox = (name) => {
    setData((prev) => ({
      ...prev,
      [name]: !prev[name],
    }));
  };

  const handleThumbnail = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    setData((prev) => ({
      ...prev,
      thumbnail: file,
    }));
  };

  const handleImages = (e) => {
    const files = Array.from(e.target.files || []);

    setData((prev) => ({
      ...prev,
      images:[ ...prev.images,...files],
    }));
  };

  const addTag = () => {
    if (!tagInput.trim()) return;

    setData((prev) => ({
      ...prev,
      tags: [...prev.tags, tagInput.trim()],
    }));

    setTagInput("");
  };

  const addDetail = () => {
    if (!detailInput.trim()) return;

    setData((prev) => ({
      ...prev,
      details: [...prev.details, detailInput.trim()],
    }));

    setDetailInput("");
  };

  const addKeyword = () => {
    if (!keywordInput.trim()) return;

    setData((prev) => ({
      ...prev,
      seo: {
        ...prev.seo,
        keywords: [...prev.seo.keywords, keywordInput.trim()],
      },
    }));

    setKeywordInput("");
  };

 

  const addFeature = () => {
    if (!featureKey.trim() || !featureValue.trim()) return;

    setData((prev) => ({
      ...prev,
      features: {
        ...prev.features,
        [featureKey.trim()]: featureValue,
      },
    }));

    setFeatureKey("");
    setFeatureValue("");
  };

  const removeArrayItem = (key, index) => {
    setData((prev) => ({
      ...prev,
      [key]: prev[key].filter((_, i) => i !== index),
    }));
  };

  const removeKeyword = (index) => {
    setData((prev) => ({
      ...prev,
      seo: {
        ...prev.seo,
        keywords: prev.seo.keywords.filter((_, i) => i !== index),
      },
    }));
  };

  const removeFeature = (key) => {
    const newFeatures = { ...data.features };
    delete newFeatures[key];

    setData((prev) => ({
      ...prev,
      features: newFeatures,
    }));
  };

  const handleVariantChange = (e) => {
    const { name, value } = e.target;

    if (name === "itemtype" || name === "value") {
      setVariant((prev) => ({
        ...prev,
        attributes: {
          ...prev.attributes,
          [name]: value,
        },
      }));
      return;
    }

    setVariant((prev) => ({
      ...prev,
      [name]:
        name === "stock" || name === "mrp" || name === "basePrice"
          ? Number(value)
          : value,
    }));
  };

  const addVariant = () => {
    if (!variant.sku.trim()) {
      alert("SKU is required");
      return;
    }

    if (!variant.attributes.itemtype.trim() || !variant.attributes.value.trim()) {
      alert("Variant item type and value are required");
      return;
    }

    if (!variant.basePrice) {
      alert("Base price is required");
      return;
    }

    const variantImages = variantImagesInput
      .split(",")
      .map((img) => img.trim())
      .filter(Boolean);

    setData((prev) => ({
      ...prev,
      variants: [
        ...prev.variants,
        {
          ...variant,
          images: variantImages,
        },
      ],
    }));

    setVariant(emptyVariant());
    setVariantImagesInput("");
  };

  const removeVariant = (index) => {
    setData((prev) => ({
      ...prev,
      variants: prev.variants.filter((_, i) => i !== index),
    }));
  };

const deleteImage = (index)=>{
  const images = data.images.filter((_,ind)=>ind !==index)
  setData(prev=>({...prev,images}))
}


const handelVarientImageAdd= (index)=>{
const images = variant.images.includes(index) ?variant.images.filter((item)=>item !=index)  : [...variant.images,index] 

  setVariant(prev=>({...prev,images}))
}

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!data.thumbnail) {
      alert("Thumbnail is required");
      return;
    }

    console.log(data)
    if (data.variants.length === 0) {
      alert("Please add at least one variant");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();

      formData.append("title", data.title);
      formData.append("shortDescription", data.shortDescription);
      formData.append("description", data.description);
      formData.append("category", data.category);
      formData.append("wearType", data.wearType);
      formData.append("productfor", data.productfor);

      formData.append("isFeatured", String(data.isFeatured));
      formData.append("isBestSeller", String(data.isBestSeller));
      formData.append("isNewArrival", String(data.isNewArrival));

      formData.append("features", JSON.stringify(data.features));
      formData.append("seo", JSON.stringify(data.seo));
      formData.append("tags", JSON.stringify(data.tags));
      formData.append("details", JSON.stringify(data.details));

      // Backend controller expects "Variants"
      formData.append("Variants", JSON.stringify(data.variants));

      formData.append("thumbnail", data.thumbnail);

      data.images.forEach((image) => {
        formData.append("images", image);
      });

      const res = await fetch(`${admin_url}/product/create`, {
        method: "POST",
        body: formData,
      });

      const result = await res.json();

      if (!res.ok) {
        alert(result.message || "Product create failed");
        return;
      }
      if(result.success){
toast.success(result.message);
routes.push("/admin/products")
      }

  
    } catch (error) {
      console.log(error);
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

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

  return (
    <div className="min-h-screen w-full bg-neutral-950 px-4 py-8 text-white">
      <form
        onSubmit={handleSubmit}
        className=" w-full space-y-8 rounded-3xl border border-white/10 bg-neutral-900 p-6 shadow-2xl"
      >
        <div className="flex items-center gap-3 border-b border-white/10 pb-5">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-500">
            <FaBoxOpen />
          </div>

          <div>
            <h1 className="text-2xl font-bold">Create Product</h1>
            <p className="text-sm text-neutral-400">
              Add product details, images, SEO and variants
            </p>
          </div>
        </div>

        <section className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <Input
            label="Product Title"
            name="title"
            value={data.title}
            onChange={handleChange}
            placeholder="Premium Polo T-Shirt"
          />





<label className="block">
      <span className="mb-2 block text-sm font-medium text-neutral-300">
        Category
      </span>

      <select
        name="category"
        value={data.category}
        onChange={handleChange}
        className="w-full rounded-xl border border-white/10 bg-neutral-800 px-4 py-3 text-white outline-none transition focus:border-orange-500"
      >
        {categories?.map((item) => (
          <option key={item._id} value={item._id}>
            {item.title}
          </option>
        ))}
      </select>
    </label>




          <div className="md:col-span-2">
            <Input
              label="Short Description"
              name="shortDescription"
              value={data.shortDescription}
              onChange={handleChange}
              placeholder="Small product description"
            />
          </div>

          <div className="md:col-span-2">
            <Textarea
              label="Description"
              name="description"
              value={data.description}
              onChange={handleChange}
              placeholder="Full product description"
            />
          </div>

          <Select
            label="Wear Type"
            name="wearType"
            value={data.wearType}
            onChange={handleChange}
            options={["top", "bottom", "other"]}
          />

          <Select
            label="Product For"
            name="productfor"
            value={data.productfor}
            onChange={handleChange}
            options={["male", "female", "both"]}
          />
        </section>






        <section className="rounded-2xl border border-white/10 bg-neutral-950 p-5">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold">
            <FaImage /> Product Images
          </h2>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <FileInput1
              label="Thumbnail"
              name="thumbnail"
              value={data.thumbnail}
              onChange={handleThumbnail}
            />

            <FileInput2
              label="Product Images"
              name="images"
              multiple
               value={data.images}
              onChange={handleImages}
              deleteImage={deleteImage}
            />
          </div>

         
        </section>












        

        <ArrayInput
          title="Tags"
          icon={<FaTags />}
          value={tagInput}
          setValue={setTagInput}
          onAdd={addTag}
          items={data.tags}
          onRemove={(index) => removeArrayItem("tags", index)}
          placeholder="polo"
        />

        <ArrayInput
          title="Details"
          value={detailInput}
          setValue={setDetailInput}
          onAdd={addDetail}
          items={data.details}
          onRemove={(index) => removeArrayItem("details", index)}
          placeholder="Machine wash"
        />

        <section className="rounded-2xl border border-white/10 bg-neutral-950 p-5">
          <h2 className="mb-4 text-lg font-semibold">Features</h2>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-[1fr_1fr_auto]">
            <Input
              label="Feature Name"
              value={featureKey}
              onChange={(e) => setFeatureKey(e.target.value)}
              placeholder="gsm"
            />

            <Input
              label="Feature Value"
            
              value={featureValue}
              onChange={(e) => setFeatureValue(e.target.value)}
              placeholder="220"
            />

            <button
              type="button"
              onClick={addFeature}
              className="mt-6 rounded-xl bg-orange-500 px-5 py-3 font-semibold hover:bg-orange-600"
            >
              Add
            </button>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {Object.entries(data.features).map(([key, value]) => (
              <span
                key={key}
                className="flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-sm"
              >
                {key}: {value}
                <button type="button" onClick={() => removeFeature(key)}>
                  <FaTrash className="text-red-400" />
                </button>
              </span>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-white/10 bg-neutral-950 p-5">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold">
            <FaSearch /> SEO
          </h2>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <Input
              label="Meta Title"
              name="metaTitle"
              value={data.seo.metaTitle}
              onChange={handleSeoChange}
              placeholder="Premium Polo T-Shirt"
            />

            <Input
              label="Meta Description"
              name="metaDescription"
              value={data.seo.metaDescription}
              onChange={handleSeoChange}
              placeholder="Buy premium polo t-shirt online"
            />
          </div>

          <div className="mt-5">
            <ArrayInput
              title="SEO Keywords"
              value={keywordInput}
              setValue={setKeywordInput}
              onAdd={addKeyword}
              items={data.seo.keywords}
              onRemove={removeKeyword}
              placeholder="premium tshirt"
            />
          </div>
        </section>

        <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <Checkbox
            label="Featured"
            checked={data.isFeatured}
            onChange={() => handleCheckbox("isFeatured")}
          />

          <Checkbox
            label="Best Seller"
            checked={data.isBestSeller}
            onChange={() => handleCheckbox("isBestSeller")}
          />

          <Checkbox
            label="New Arrival"
            checked={data.isNewArrival}
            onChange={() => handleCheckbox("isNewArrival")}
          />
        </section>

        <section className="rounded-2xl border border-white/10 bg-neutral-950 p-5">
          <h2 className="mb-4 text-lg font-semibold">Variants</h2>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            <Input
              label="SKU"
              name="sku"
              value={variant.sku}
              onChange={handleVariantChange}
              placeholder="TSHIRT-BLK-M"
            />

            <Input
              label="Item Type"
              name="itemtype"
              value={variant.attributes.itemtype}
              onChange={handleVariantChange}
              placeholder="size"
            />

            <Input
              label="Value"
              name="value"
              value={variant.attributes.value}
              onChange={handleVariantChange}
              placeholder="M"
            />

            <Input
              label="Stock"
              name="stock"
              type="number"
              value={variant.stock}
              onChange={handleVariantChange}
            />

            <Input
              label="MRP"
              name="mrp"
              type="number"
              value={variant.mrp}
              onChange={handleVariantChange}
            />

            <Input
              label="Base Price"
              name="basePrice"
              type="number"
              value={variant.basePrice}
              onChange={handleVariantChange}
            />

            <div className="md:col-span-3 flex flex-wrap gap-5">
             
   {data?.images &&  data?.images.length >0 &&
data?.images.map(((item,index)=> 
<div className="group relative cursor-pointer" key={index} onClick={()=>handelVarientImageAdd(index)}>
<img src={URL.createObjectURL(item)} alt="" className="h-[20rem]" />


{ variant.images.includes(index)  && <SiTicktick className="text-green-700 text-4xl absolute top-4 right-3" />

}
  </div>
  ))


}

            </div>
          </div>

          <button
            type="button"
            onClick={addVariant}
            className="mt-5 flex items-center gap-2 rounded-xl bg-green-600 px-5 py-3 font-semibold hover:bg-green-700"
          >
            <FaPlus /> Add Variant
          </button>

          <div className="mt-5 space-y-3">
            {data.variants.map((item, index) => (
              <div
                key={index}
                className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 p-4"
              >
                <div>
                  <p className="font-semibold">{item.sku}</p>
                  <p className="text-sm text-neutral-400">
                    {item.attributes.itemtype}: {item.attributes.value} | Stock:{" "}
                    {item.stock} | Price: ₹{item.basePrice}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => removeVariant(index)}
                  className="text-red-400 hover:text-red-500"
                >
                  <FaTrash />
                </button>
              </div>
            ))}
          </div>
        </section>

        <button
          type="submit"
          disabled={loading}
          className="flex w-full items-center justify-center gap-3 rounded-2xl bg-orange-500 px-6 py-4 text-lg font-bold transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <FaSave />
          {loading ? "Creating Product..." : "Create Product"}
        </button>
      </form>
    </div>
  );
};

export default Page;

const Input = ({
  label,
  name,
  type = "text",
  value,
  placeholder,
  onChange,
}) => {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-neutral-300">
        {label}
      </span>
      <input
        name={name}
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={onChange}
        className="w-full rounded-xl border border-white/10 bg-neutral-800 px-4 py-3 text-white outline-none transition placeholder:text-neutral-500 focus:border-orange-500"
      />
    </label>
  );
};

const Textarea = ({ label, name, value, placeholder, onChange }) => {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-neutral-300">
        {label}
      </span>
      <textarea
        name={name}
        value={value}
        placeholder={placeholder}
        onChange={onChange}
        rows={5}
        className="w-full resize-none rounded-xl border border-white/10 bg-neutral-800 px-4 py-3 text-white outline-none transition placeholder:text-neutral-500 focus:border-orange-500"
      />
    </label>
  );
};

const Select = ({ label, name, value, options, onChange }) => {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-neutral-300">
        {label}
      </span>

      <select
        name={name}
        value={value}
        onChange={onChange}
        className="w-full rounded-xl border border-white/10 bg-neutral-800 px-4 py-3 text-white outline-none transition focus:border-orange-500"
      >
        {options.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
    </label>
  );
};

const FileInput1 = ({ label, name, multiple, onChange,value }) => {
  return (<div>
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-neutral-300">
        {label}
      </span>

      <input
        name={name}
        type="file"
        accept="image/*"
        multiple={multiple}
        onChange={onChange}
        className="w-full rounded-xl border border-dashed border-white/20 bg-neutral-800 px-4 py-3 text-white file:mr-4 file:rounded-lg file:border-0 file:bg-orange-500 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white hover:file:bg-orange-600"
      />
    </label>

{value && 
<div className="p-4">
<img src={URL.createObjectURL(value)} alt="" className="h-[20rem]" />

  </div>

}

    </div>
  );
};

const FileInput2 = ({ label, name, multiple, onChange,value ,deleteImage}) => {
  return (<div>
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-neutral-300">
        {label}
      </span>

      <input
        name={name}
        type="file"
        accept="image/*"
        multiple={multiple}
        onChange={onChange}
        className="w-full rounded-xl border border-dashed border-white/20 bg-neutral-800 px-4 py-3 text-white file:mr-4 file:rounded-lg file:border-0 file:bg-orange-500 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white hover:file:bg-orange-600"
      />
    </label>
<div className="grid grid-cols-2 gap-3">
{value &&  value.length >0 &&
value.map(((item,index)=> 
<div className="group relative" key={index}>
<img src={URL.createObjectURL(item)} alt="" className="h-[20rem]" />
<div className=" opacity-0 group-hover:opacity-100  absolute top-0 left-0 w-full h-full bg-black/50 flex justify-center items-center ">
<MdDeleteOutline onClick={()=>deleteImage(index)}  className="text-4xl text-red-600 cursor-pointer"/>
 </div>
  </div>
  ))


}
</div>
    </div>
  );
};


const ArrayInput = ({
  title,
  icon,
  value,
  setValue,
  onAdd,
  items,
  onRemove,
  placeholder,
}) => {
  return (
    <section className="rounded-2xl border border-white/10 bg-neutral-950 p-5">
      <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold">
        {icon} {title}
      </h2>

      <div className="flex gap-3">
        <input
          value={value}
          placeholder={placeholder}
          onChange={(e) => setValue(e.target.value)}
          className="w-full rounded-xl border border-white/10 bg-neutral-800 px-4 py-3 text-white outline-none placeholder:text-neutral-500 focus:border-orange-500"
        />

        <button
          type="button"
          onClick={onAdd}
          className="rounded-xl bg-orange-500 px-5 py-3 font-semibold hover:bg-orange-600"
        >
          Add
        </button>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {items.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-sm"
          >
            {item}

            <button type="button" onClick={() => onRemove(index)}>
              <FaTrash className="text-red-400" />
            </button>
          </span>
        ))}
      </div>
    </section>
  );
};

const Checkbox = ({ label, checked, onChange }) => {
  return (
    <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-white/10 bg-neutral-950 p-5">
      <span className="font-medium">{label}</span>

      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="h-5 w-5 accent-orange-500"
      />
    </label>
  );
};