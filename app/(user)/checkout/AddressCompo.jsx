"use client";

import { base_url } from "@/components/utlis";
import React, {
  useCallback,
  useEffect,
  useState,
} from "react";

import {
  FiAlertCircle,
  FiBriefcase,
  FiCheck,
  FiCheckCircle,
  FiHome,
  FiLoader,
  FiMapPin,
  FiPhone,
  FiPlus,
  FiRefreshCw,
  FiSave,
  FiUser,
  FiX,
} from "react-icons/fi";

const initialAddress = {
  fullname: "",
  phone: "",
  alternatePhone: "",
  address: "",
  landmark: "",
  city: "",
  state: "",
  pincode: "",
  addressType: "Home",
};

const AddressCompo = ({
  addressWant = null,
  setAddressWant,
  selectAddress,
}) => {
  const [addresses, setAddresses] = useState([]);
  const [fetchLoading, setFetchLoading] = useState(true);
  const [fetchError, setFetchError] = useState("");
  const [showCreateAddress, setShowCreateAddress] = useState(false);

  const selectedAddress =
    addressWant 

 

  const fetchAddresses = useCallback(
    async () => {
      try {
        setFetchLoading(true);
        setFetchError("");

        const response = await fetch(
          `${base_url}/address/get`,
          {
            method: "GET",
            credentials: "include",
            cache: "no-store",
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data?.message || "Unable to fetch addresses."
          );
        }

        const addressList = Array.isArray(data?.address)
          ? data.address
          : [];

        setAddresses(addressList);

        if (!addressList.length) {
          return;
        }

       
        
          

        

        const defaultAddress = addressList.find(
          (item) => item.isDefault
        );

       selectAddress(defaultAddress._id)
      } catch (error) {
        setAddresses([]);

        setFetchError(
          error?.message ||
            "Something went wrong while fetching addresses."
        );
      } finally {
        setFetchLoading(false);
      }
    },
    [
      addressWant?._id,
      
    ]
  );

  useEffect(() => {
    fetchAddresses();
  }, [fetchAddresses]);

  const handleAddressCreated = async () => {
    setShowCreateAddress(false);

    await fetchAddresses();
  };

  return (
    <>
      <section className="w-full">
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          {/* Header */}
          <div className="flex flex-col gap-4 border-b border-gray-100 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gray-900 text-white">
                <FiMapPin className="text-xl" />
              </div>

              <div>
                <h2 className="text-lg font-semibold text-gray-900 sm:text-xl">
                  Delivery Address
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Select an address for your order.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                setShowCreateAddress(true)
              }
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gray-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-gray-800"
            >
              <FiPlus className="text-lg" />
              Add New Address
            </button>
          </div>

          <div className="p-5 sm:p-7">
            {/* Loading */}
            {fetchLoading && (
              <AddressLoadingSkeleton />
            )}

            {/* Error */}
            {!fetchLoading && fetchError && (
              <div className="flex flex-col items-center justify-center rounded-2xl border border-red-200 bg-red-50 px-5 py-10 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-600">
                  <FiAlertCircle className="text-2xl" />
                </div>

                <h3 className="mt-4 font-semibold text-gray-900">
                  Unable to load addresses
                </h3>

                <p className="mt-2 max-w-md text-sm text-red-600">
                  {fetchError}
                </p>

                <button
                  type="button"
                  onClick={() => fetchAddresses()}
                  className="mt-5 inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-800 transition hover:bg-gray-50"
                >
                  <FiRefreshCw />
                  Try Again
                </button>
              </div>
            )}

            {/* Empty Address */}
            {!fetchLoading &&
              !fetchError &&
              addresses.length === 0 && (
                <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-gray-50 px-5 py-12 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-gray-600 shadow-sm">
                    <FiMapPin className="text-2xl" />
                  </div>

                  <h3 className="mt-4 text-lg font-semibold text-gray-900">
                    No address added
                  </h3>

                  <p className="mt-2 max-w-sm text-sm leading-6 text-gray-500">
                    Add your home or office address to
                    continue with your order.
                  </p>

                  <button
                    type="button"
                    onClick={() =>
                      setShowCreateAddress(true)
                    }
                    className="mt-5 inline-flex items-center gap-2 rounded-xl bg-gray-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-gray-800"
                  >
                    <FiPlus className="text-lg" />
                    Add Address
                  </button>
                </div>
              )}

            {/* Address Cards */}
            {!fetchLoading &&
              !fetchError &&
              addresses.length > 0 && (
                <div className="grid gap-4 lg:grid-cols-2">
                  {addresses.map((item) => (
                    <AddressCard
                      key={item._id}
                      address={item}
                      selected={
                        selectedAddress ===
                        item._id
                      }
                      onSelect={() =>
                        selectAddress(item._id)
                      }
                    />
                  ))}
                </div>
              )}

            {/* Selected Address Summary */}
            {!fetchLoading &&
              selectedAddress && (
                <div className="mt-6 rounded-2xl border border-green-200 bg-green-50 p-4">
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-green-600 text-white">
                      <FiCheck className="text-lg" />
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-green-900">
                        Selected delivery address
                      </p>

                      {/* <p className="mt-1 text-sm leading-6 text-green-800">
                        {selectedAddress.fullname},{" "}
                        {selectedAddress.address},{" "}
                        {selectedAddress.city},{" "}
                        {selectedAddress.state} -{" "}
                        {selectedAddress.pincode}
                      </p> */}
                    </div>
                  </div>
                </div>
              )}
          </div>
        </div>
      </section>

      {/* Create Address Modal */}
      {showCreateAddress && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-3 backdrop-blur-sm sm:p-5"
          onMouseDown={(event) => {
            if (
              event.target === event.currentTarget
            ) {
              setShowCreateAddress(false);
            }
          }}
        >
          <div className="max-h-[95vh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
            <CreateAddressCompo
              onAddressCreated={
                handleAddressCreated
              }
              onCancel={() =>
                setShowCreateAddress(false)
              }
            />
          </div>
        </div>
      )}
    </>
  );
};

export default AddressCompo;

/* ================================
   ADDRESS CARD
================================ */

const AddressCard = ({
  address,
  selected,
  onSelect,
}) => {
  const AddressIcon =
    address.addressType === "Office"
      ? FiBriefcase
      : FiHome;

  return (
    <button
      type="button"
      onClick={onSelect}
      className={`relative w-full rounded-2xl border p-5 text-left transition-all duration-200 ${
        selected
          ? "border-gray-900 bg-gray-50 shadow-md ring-1 ring-gray-900"
          : "border-gray-200 bg-white hover:border-gray-400 hover:shadow-sm"
      }`}
    >
      {/* Selected Check */}
      <span
        className={`absolute right-4 top-4 flex h-6 w-6 items-center justify-center rounded-full border transition ${
          selected
            ? "border-gray-900 bg-gray-900 text-white"
            : "border-gray-300 bg-white text-transparent"
        }`}
      >
        <FiCheck className="text-sm" />
      </span>

      <div className="flex items-start gap-3 pr-8">
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
            selected
              ? "bg-gray-900 text-white"
              : "bg-gray-100 text-gray-600"
          }`}
        >
          <AddressIcon className="text-lg" />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-semibold capitalize text-gray-900">
              {address.fullname}
            </h3>

            <span className="rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-600">
              {address.addressType || "Home"}
            </span>

            {address.isDefault && (
              <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-2.5 py-1 text-xs font-medium text-green-700">
                <FiCheckCircle />
                Default
              </span>
            )}
          </div>

          <div className="mt-3 flex items-start gap-2 text-sm leading-6 text-gray-600">
            <FiMapPin className="mt-1 shrink-0 text-gray-400" />

            <p>
              {address.address}
              {address.landmark &&
                `, ${address.landmark}`}
              , {address.city}, {address.state} -{" "}
              {address.pincode}
              {address.country &&
                `, ${address.country}`}
            </p>
          </div>

          <div className="mt-2 flex items-center gap-2 text-sm text-gray-600">
            <FiPhone className="shrink-0 text-gray-400" />

            <span>{address.phone}</span>

            {address.alternatePhone && (
              <>
                <span className="text-gray-300">
                  |
                </span>
                <span>
                  {address.alternatePhone}
                </span>
              </>
            )}
          </div>
        </div>
      </div>
    </button>
  );
};

/* ================================
   CREATE ADDRESS FORM
================================ */

const CreateAddressCompo = ({
  onAddressCreated,
  onCancel,
}) => {
  const [address, setAddress] =
    useState(initialAddress);

  const [loading, setLoading] = useState(false);

  const [message, setMessage] = useState({
    type: "",
    text: "",
  });

  const clearMessage = () => {
    if (message.text) {
      setMessage({
        type: "",
        text: "",
      });
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setAddress((previous) => ({
      ...previous,
      [name]: value,
    }));

    clearMessage();
  };

  const handlePhoneChange = (event) => {
    const { name, value } = event.target;

    const numericValue = value
      .replace(/\D/g, "")
      .slice(0, 10);

    setAddress((previous) => ({
      ...previous,
      [name]: numericValue,
    }));

    clearMessage();
  };

  const handlePincodeChange = (event) => {
    const numericValue = event.target.value
      .replace(/\D/g, "")
      .slice(0, 6);

    setAddress((previous) => ({
      ...previous,
      pincode: numericValue,
    }));

    clearMessage();
  };

  const validateForm = () => {
    if (!address.fullname.trim()) {
      setMessage({
        type: "error",
        text: "Please enter your full name.",
      });
      return false;
    }

    if (address.phone.length !== 10) {
      setMessage({
        type: "error",
        text: "Phone number must contain 10 digits.",
      });
      return false;
    }

    if (
      address.alternatePhone &&
      address.alternatePhone.length !== 10
    ) {
      setMessage({
        type: "error",
        text: "Alternate phone number must contain 10 digits.",
      });
      return false;
    }

    if (!address.address.trim()) {
      setMessage({
        type: "error",
        text: "Please enter your complete address.",
      });
      return false;
    }

    if (!address.city.trim()) {
      setMessage({
        type: "error",
        text: "Please enter your city.",
      });
      return false;
    }

    if (!address.state.trim()) {
      setMessage({
        type: "error",
        text: "Please enter your state.",
      });
      return false;
    }

    if (address.pincode.length !== 6) {
      setMessage({
        type: "error",
        text: "Pincode must contain 6 digits.",
      });
      return false;
    }

    return true;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!validateForm()) return;

    try {
      setLoading(true);

      setMessage({
        type: "",
        text: "",
      });

      const response = await fetch(
        `${base_url}/address/create`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify(address),
        }
      );

      const data = await response
        .json()
        .catch(() => ({}));

      if (
        !response.ok ||
        data?.success === false ||
        data?.sccess === false
      ) {
        throw new Error(
          data?.message ||
            "Unable to create address."
        );
      }

      const createdAddress =
        data?.address || data?.data || null;

      setAddress(initialAddress);

      setMessage({
        type: "success",
        text:
          data?.message ||
          "Address created successfully.",
      });

      if (
        typeof onAddressCreated === "function"
      ) {
        await onAddressCreated(createdAddress);
      }
    } catch (error) {
      setMessage({
        type: "error",
        text:
          error?.message ||
          "Something went wrong while creating address.",
      });
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 pl-11 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10";

  return (
    <section className="w-full bg-white">
      {/* Modal Header */}
      <div className="sticky top-0 z-10 flex items-center justify-between border-b border-gray-100 bg-white px-5 py-5 sm:px-7">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gray-900 text-white">
            <FiMapPin className="text-xl" />
          </div>

          <div>
            <h2 className="text-lg font-semibold text-gray-900 sm:text-xl">
              Add New Address
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Enter your delivery information.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onCancel}
          className="flex h-10 w-10 items-center justify-center rounded-full text-gray-500 transition hover:bg-gray-100 hover:text-gray-900"
          aria-label="Close address form"
        >
          <FiX className="text-xl" />
        </button>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-7 p-5 sm:p-7"
      >
        {message.text && (
          <div
            className={`flex items-start gap-3 rounded-xl border px-4 py-3 text-sm ${
              message.type === "success"
                ? "border-green-200 bg-green-50 text-green-700"
                : "border-red-200 bg-red-50 text-red-700"
            }`}
          >
            {message.type === "success" ? (
              <FiCheckCircle className="mt-0.5 shrink-0 text-lg" />
            ) : (
              <FiAlertCircle className="mt-0.5 shrink-0 text-lg" />
            )}

            <span>{message.text}</span>
          </div>
        )}

        {/* Contact Details */}
        <div>
          <SectionHeading
            title="Contact Information"
            description="Details of the person receiving the order."
          />

          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <FormField
              label="Full Name"
              required
              icon={<FiUser />}
            >
              <input
                type="text"
                name="fullname"
                value={address.fullname}
                onChange={handleChange}
                placeholder="Enter full name"
                autoComplete="name"
                className={inputClass}
              />
            </FormField>

            <FormField
              label="Phone Number"
              required
              icon={<FiPhone />}
            >
              <input
                type="tel"
                name="phone"
                value={address.phone}
                onChange={handlePhoneChange}
                placeholder="10-digit phone number"
                inputMode="numeric"
                autoComplete="tel"
                className={inputClass}
              />
            </FormField>

            <FormField
              label="Alternate Phone"
              icon={<FiPhone />}
            >
              <input
                type="tel"
                name="alternatePhone"
                value={address.alternatePhone}
                onChange={handlePhoneChange}
                placeholder="Optional phone number"
                inputMode="numeric"
                className={inputClass}
              />
            </FormField>
          </div>
        </div>

        {/* Address Details */}
        <div className="border-t border-gray-100 pt-7">
          <SectionHeading
            title="Address Details"
            description="Enter the complete delivery location."
          />

          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <div className="md:col-span-2">
              <FormField
                label="Complete Address"
                required
                icon={<FiMapPin />}
              >
                <textarea
                  name="address"
                  value={address.address}
                  onChange={handleChange}
                  placeholder="House number, building, street and area"
                  rows={4}
                  autoComplete="street-address"
                  className={`${inputClass} resize-none`}
                />
              </FormField>
            </div>

            <FormField
              label="Landmark"
              icon={<FiMapPin />}
            >
              <input
                type="text"
                name="landmark"
                value={address.landmark}
                onChange={handleChange}
                placeholder="Nearby landmark"
                className={inputClass}
              />
            </FormField>

            <FormField
              label="City"
              required
              icon={<FiMapPin />}
            >
              <input
                type="text"
                name="city"
                value={address.city}
                onChange={handleChange}
                placeholder="Enter city"
                autoComplete="address-level2"
                className={inputClass}
              />
            </FormField>

            <FormField
              label="State"
              required
              icon={<FiMapPin />}
            >
              <input
                type="text"
                name="state"
                value={address.state}
                onChange={handleChange}
                placeholder="Enter state"
                autoComplete="address-level1"
                className={inputClass}
              />
            </FormField>

            <FormField
              label="Pincode"
              required
              icon={<FiMapPin />}
            >
              <input
                type="text"
                name="pincode"
                value={address.pincode}
                onChange={handlePincodeChange}
                placeholder="6-digit pincode"
                inputMode="numeric"
                autoComplete="postal-code"
                className={inputClass}
              />
            </FormField>
          </div>
        </div>

        {/* Address Type */}
        <div className="border-t border-gray-100 pt-7">
          <SectionHeading
            title="Address Type"
            description="Choose where this address belongs."
          />

          <div className="mt-4 grid max-w-md grid-cols-2 gap-3">
            <AddressTypeButton
              type="Home"
              active={
                address.addressType === "Home"
              }
              icon={<FiHome />}
              onClick={() =>
                setAddress((previous) => ({
                  ...previous,
                  addressType: "Home",
                }))
              }
            />

            <AddressTypeButton
              type="Office"
              active={
                address.addressType === "Office"
              }
              icon={<FiBriefcase />}
              onClick={() =>
                setAddress((previous) => ({
                  ...previous,
                  addressType: "Office",
                }))
              }
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-6 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className="rounded-xl border border-gray-300 bg-white px-6 py-3 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-60"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={loading}
            className="inline-flex min-w-44 items-center justify-center gap-2 rounded-xl bg-gray-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <>
                <FiLoader className="animate-spin text-lg" />
                Saving...
              </>
            ) : (
              <>
                <FiSave className="text-lg" />
                Save Address
              </>
            )}
          </button>
        </div>
      </form>
    </section>
  );
};

/* ================================
   REUSABLE COMPONENTS
================================ */

const SectionHeading = ({
  title,
  description,
}) => {
  return (
    <div>
      <h3 className="text-sm font-semibold uppercase tracking-wide text-gray-700">
        {title}
      </h3>

      <p className="mt-1 text-sm text-gray-500">
        {description}
      </p>
    </div>
  );
};

const FormField = ({
  label,
  required,
  icon,
  children,
}) => {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-gray-700">
        {label}

        {required && (
          <span className="ml-1 text-red-500">
            *
          </span>
        )}
      </label>

      <div className="relative">
        <span className="pointer-events-none absolute left-4 top-3.5 z-[1] text-lg text-gray-400">
          {icon}
        </span>

        {children}
      </div>
    </div>
  );
};

const AddressTypeButton = ({
  type,
  active,
  icon,
  onClick,
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium transition ${
        active
          ? "border-gray-900 bg-gray-900 text-white shadow-sm"
          : "border-gray-200 bg-white text-gray-600 hover:border-gray-400 hover:bg-gray-50"
      }`}
    >
      <span className="text-lg">{icon}</span>
      {type}
    </button>
  );
};

const AddressLoadingSkeleton = () => {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {[1, 2].map((item) => (
        <div
          key={item}
          className="animate-pulse rounded-2xl border border-gray-200 p-5"
        >
          <div className="flex gap-3">
            <div className="h-10 w-10 rounded-xl bg-gray-200" />

            <div className="flex-1">
              <div className="h-4 w-36 rounded bg-gray-200" />
              <div className="mt-4 h-3 w-full rounded bg-gray-100" />
              <div className="mt-2 h-3 w-4/5 rounded bg-gray-100" />
              <div className="mt-4 h-3 w-28 rounded bg-gray-100" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};