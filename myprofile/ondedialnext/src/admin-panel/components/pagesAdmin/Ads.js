"use client";
import React, { useState, useEffect } from "react";
import { Plus, Edit, Trash2, Megaphone } from "lucide-react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Image from "next/image";

const API_URL = "http://localhost:8080/api/banner";

// Predefined sections and sizes
const PREDEFINED_SECTIONS = {
  homepage: ["1200x300"],
  listing: ["300x300", "300x500"],
  landing: ["300x300", "300x300"],
  blog_landing: ["300x300"],
};

const Ads = () => {
  const [banners, setBanners] = useState([]);
  const [loading, setLoading] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [editBanner, setEditBanner] = useState(null);
  const [form, setForm] = useState({
    title: "",
    image: "",
    link: "",
    section: "",
    size: "",
    status: "active",
  });
  const [searchTerm, setSearchTerm] = useState("");
  const [selected, setSelected] = useState([]);
  const [pageSize, setPageSize] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  const fetchBanners = async () => {
    setLoading(true);
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setBanners(data);
    } catch (error) {
      console.error("Error fetching banners", error);
      toast.error("Failed to load banners");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBanners();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "section") {
      setForm({ ...form, section: value, size: "" });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = async () => {
    if (!form.section || !form.size) {
      toast.error("Please select a valid section and size");
      return;
    }

    const [expectedWidth, expectedHeight] = form.size.split("x").map(Number);

    const validateImageDimensions = (url) => {
      return new Promise((resolve, reject) => {
        const img = new window.Image();
        img.src = url.startsWith("http")
          ? url
          : `${process.env.NEXT_PUBLIC_BACKEND_URL}/${url}`;
        img.onload = () => {
          if (img.width !== expectedWidth || img.height !== expectedHeight) {
            reject(
              `Image dimensions should be ${expectedWidth}x${expectedHeight}px. Uploaded image is ${img.width}x${img.height}px`
            );
          } else resolve(true);
        };
        img.onerror = () => reject("Failed to load image. Check the URL.");
      });
    };

    try {
      await validateImageDimensions(form.image);

      const method = editBanner ? "PUT" : "POST";
      const url = editBanner ? `${API_URL}/${editBanner.id}` : API_URL;

      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error("Failed to save banner");

      toast.success(editBanner ? "Banner updated!" : "Banner created!");
      setFormOpen(false);
      setEditBanner(null);
      setForm({
        title: "",
        image: "",
        link: "",
        section: "",
        size: "",
        status: "active",
      });
      fetchBanners();
    } catch (error) {
      toast.error(error.message || error);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this banner?")) return;
    try {
      await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      toast.success("Banner deleted!");
      fetchBanners();
    } catch (error) {
      console.error("Delete error", error);
      toast.error("Failed to delete banner");
    }
  };

  const toggleSelect = (id) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = (e) => {
    if (e.target.checked) setSelected(filteredBanners.map((b) => b.id));
    else setSelected([]);
  };

  const handleBulkDelete = async () => {
    if (!confirm("Delete selected banners?")) return;
    for (let id of selected) {
      await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    }
    toast.success(`${selected.length} banner(s) deleted!`);
    setSelected([]);
    fetchBanners();
  };

  const filteredBanners = banners.filter(
    (b) =>
      b.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.section.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const start = (currentPage - 1) * pageSize;
  const paginatedBanners = filteredBanners.slice(start, start + pageSize);

  return (
    <div className="max-w-7xl mx-auto mt-6 p-6 bg-white shadow rounded-md">
      <ToastContainer />

      {formOpen ? (
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-semibold mb-6">
            {editBanner ? "Edit Banner" : "Create Banner"}
          </h2>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmit();
            }}
            className="space-y-5"
          >
            {/* Title */}
            <div className="flex flex-col">
              <label className="text-gray-700 font-medium mb-1">Title</label>
              <input
                type="text"
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="Enter banner title"
                className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            {/* Image */}
            <div className="flex flex-col">
              <label className="text-gray-700 font-medium mb-1">
                Image URL
              </label>
              <input
                type="text"
                name="image"
                value={form.image}
                onChange={handleChange}
                placeholder="Enter image URL"
                className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              {form.image && (
                <Image
                  src={
                    form.image.startsWith("http")
                      ? form.image
                      : `${process.env.NEXT_PUBLIC_BACKEND_URL}/${form.image}`
                  }
                  alt="Preview"
                  width={100}
                  height={100}
                  className="mt-2 h-28 w-full object-cover rounded-lg border"
                />
              )}
            </div>

            {/* Link */}
            <div className="flex flex-col">
              <label className="text-gray-700 font-medium mb-1">Link</label>
              <input
                type="text"
                name="link"
                value={form.link}
                onChange={handleChange}
                placeholder="Enter banner link"
                className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Section */}
            <div className="flex flex-col">
              <label className="text-gray-700 font-medium mb-1">Section</label>
              <select
                name="section"
                value={form.section}
                onChange={handleChange}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              >
                <option value="">Select Section</option>
                {Object.keys(PREDEFINED_SECTIONS).map((sec) => (
                  <option key={sec} value={sec}>
                    {sec.replace("_", " ").toUpperCase()}
                  </option>
                ))}
              </select>
            </div>

            {/* Size */}
            <div className="flex flex-col">
              <label className="text-gray-700 font-medium mb-1">Size</label>
              <select
                name="size"
                value={form.size}
                onChange={handleChange}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
                disabled={!form.section}
              >
                <option value="">Select Size</option>
                {form.section &&
                  PREDEFINED_SECTIONS[form.section].map((s, idx) => (
                    <option key={idx} value={s}>
                      {s}
                    </option>
                  ))}
              </select>
            </div>

            {/* Status */}
            <div className="flex flex-col">
              <label className="text-gray-700 font-medium mb-1">Status</label>
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>

            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => {
                  setFormOpen(false);
                  setEditBanner(null);
                  setForm({
                    title: "",
                    image: "",
                    link: "",
                    section: "",
                    size: "",
                    status: "active",
                  });
                }}
                className="px-5 py-2 border border-gray-300 rounded hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                {editBanner ? "Update" : "Create"}
              </button>
            </div>
          </form>
        </div>
      ) : (
        <>
          {/* Header */}
          <div className="flex justify-between items-center mb-5">
            <h2 className="text-2xl font-semibold flex items-center gap-3">
              <Megaphone /> Ads
            </h2>
            <button
              className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
              onClick={() => setFormOpen(true)}
            >
              <Plus size={20} /> Create Banner
            </button>
          </div>

          {/* Search and Bulk Actions */}
          <div className="flex justify-between items-center mb-4 gap-2 flex-wrap">
            <input
              type="text"
              placeholder="Search banners..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="border border-gray-300 rounded px-3 py-2 flex-grow max-w-sm"
            />

            {selected.length > 0 && (
              <button
                onClick={handleBulkDelete}
                className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
              >
                Delete Selected ({selected.length})
              </button>
            )}

            <select
              value={pageSize}
              onChange={(e) => setPageSize(Number(e.target.value))}
              className="border border-gray-300 rounded px-3 py-2"
            >
              {[10, 25, 50, 100].map((size) => (
                <option key={size} value={size}>
                  Show {size}
                </option>
              ))}
            </select>
          </div>

          {/* Table Header */}
          <div className="grid grid-cols-13 bg-gray-200 px-4 py-3 rounded-t text-sm font-medium">
            <div className="col-span-1">
              <input
                type="checkbox"
                onChange={toggleSelectAll}
                checked={
                  selected.length === filteredBanners.length &&
                  filteredBanners.length > 0
                }
              />
            </div>
            <div className="col-span-3">Title</div>
            <div className="col-span-2">Section</div>
            <div className="col-span-2">Size</div>
            <div className="col-span-2">Status</div>
            <div className="col-span-2 text-center">Click Count</div>{" "}
            {/* NEW */}
            <div className="col-span-1 text-right">Actions</div>
          </div>

          {/* Table Rows */}
          {loading ? (
            <div className="py-10 text-center col-span-full">
              Loading banners...
            </div>
          ) : paginatedBanners.length > 0 ? (
            paginatedBanners.map((b, idx) => {
              const rowBg = idx % 2 === 0 ? "bg-white" : "bg-gray-50";

              return (
                <div
                  key={b.id}
                  className={`grid grid-cols-13 items-center px-4 py-3 border-b border-gray-200 ${rowBg} text-sm`}
                >
                  <div className="col-span-1">
                    <input
                      type="checkbox"
                      checked={selected.includes(b.id)}
                      onChange={() => toggleSelect(b.id)}
                    />
                  </div>
                  <div
                    className="col-span-3 truncate"
                    style={{ maxWidth: 200 }}
                  >
                    {b.title}
                  </div>
                  <div className="col-span-2 truncate">{b.section}</div>
                  <div className="col-span-2 truncate">{b.size}</div>
                  <div className="col-span-2 capitalize">
                    <span
                      className={`px-2 py-1 rounded-full text-xs ${
                        b.status === "active"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {b.status}
                    </span>
                  </div>
                  <div className="col-span-2 truncate text-center font-mono">
                    {b.clickCount ?? 0}
                  </div>
                  <div className="col-span-1 flex justify-end gap-2">
                    <Edit
                      size={20}
                      className="bg-yellow-100 text-yellow-700 p-1 cursor-pointer hover:bg-yellow-200 rounded"
                      onClick={() => {
                        setEditBanner(b);
                        setForm({ ...b });
                        setFormOpen(true);
                      }}
                    />
                    <Trash2
                      size={20}
                      className="bg-red-100 text-red-700 p-1 cursor-pointer hover:bg-red-200 rounded"
                      onClick={() => handleDelete(b.id)}
                    />
                  </div>
                </div>
              );
            })
          ) : (
            <div className="py-10 text-center col-span-full text-gray-500">
              No banners found
            </div>
          )}

          {/* Pagination */}
          <div className="flex justify-between items-center mt-4">
            <div>
              Page {currentPage} of{" "}
              {Math.ceil(filteredBanners.length / pageSize) || 1}
            </div>
            <div className="flex gap-2">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                className="px-3 py-1 border rounded disabled:opacity-50"
              >
                Previous
              </button>
              <button
                disabled={currentPage >= filteredBanners.length / pageSize}
                onClick={() =>
                  setCurrentPage((p) =>
                    p < filteredBanners.length / pageSize ? p + 1 : p
                  )
                }
                className="px-3 py-1 border rounded disabled:opacity-50"
              >
                Next
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Ads;
