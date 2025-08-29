"use client";

import React, { useState, useEffect } from "react";
import { Plus, Edit, Trash2, FileImage } from "lucide-react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const API_URL = "http://localhost:8080/api/page";

const Pages = () => {
  const [pages, setPages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [editPage, setEditPage] = useState(null);
  const [form, setForm] = useState({
    title: "",
    slug: "",
    content: "",
    meta_title: "",
    meta_description: "",
    meta_keywords: "",
    is_active: true,
  });

  const generateSlug = (title) =>
    title
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-");

  const fetchPages = async () => {
    setLoading(true);
    try {
      const res = await fetch(API_URL, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      const json = await res.json();
      setPages(json.data || []); // ✅ fix here
    } catch (error) {
      console.error(error);
      toast.error("Failed to load pages");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPages();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "title" && !editPage) {
      setForm({
        ...form,
        title: value,
        slug: generateSlug(value),
      });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleCheckboxChange = (e) =>
    setForm({ ...form, is_active: e.target.checked });

  const handleSubmit = async () => {
    try {
      const method = editPage ? "PUT" : "POST";
      const url = editPage ? `${API_URL}/${editPage.slug}` : API_URL;

      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error("Failed to save page");

      toast.success(editPage ? "Page updated!" : "Page created!");
      setFormOpen(false);
      setEditPage(null);
      setForm({
        title: "",
        slug: "",
        content: "",
        meta_title: "",
        meta_description: "",
        meta_keywords: "",
        is_active: true,
      });
      fetchPages();
    } catch (error) {
      console.error(error);
      toast.error("Failed to save page");
    }
  };

  const handleDelete = async (slug) => {
    if (!confirm("Are you sure you want to delete this page?")) return;
    try {
      await fetch(`${API_URL}/${slug}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      toast.success("Page deleted!");
      fetchPages();
    } catch (error) {
      console.error(error);
      toast.error("Failed to delete page");
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="space-y-6 max-w-7xl mx-auto mt-6">
      <ToastContainer />

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Pages</h2>
          <p className="text-gray-600 mt-1">
            Manage your static pages and content
          </p>
        </div>
        <button
          onClick={() => {
            setEditPage(null);
            setForm({
              title: "",
              slug: "",
              content: "",
              meta_title: "",
              meta_description: "",
              meta_keywords: "",
              is_active: true,
            });
            setFormOpen(true);
          }}
          className="inline-flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 shadow-md"
        >
          <Plus className="w-4 h-4" />
          New Page
        </button>
      </div>

      {/* Form */}
      {formOpen && (
        <div className="bg-white p-8 rounded-lg shadow-md max-w-3xl mx-auto">
          <h3 className="text-2xl font-semibold mb-6">
            {editPage ? "Edit Page" : "Create Page"}
          </h3>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmit();
            }}
            className="space-y-5"
          >
            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Title"
              required
              className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="text"
              name="slug"
              value={form.slug}
              onChange={handleChange}
              placeholder="Slug"
              required
              disabled={!!editPage}
              className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <textarea
              name="content"
              value={form.content}
              onChange={handleChange}
              placeholder="Content"
              rows={6}
              className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            <input
              type="text"
              name="meta_title"
              value={form.meta_title}
              onChange={handleChange}
              placeholder="Meta Title"
              className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="text"
              name="meta_description"
              value={form.meta_description}
              onChange={handleChange}
              placeholder="Meta Description"
              className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="text"
              name="meta_keywords"
              value={form.meta_keywords}
              onChange={handleChange}
              placeholder="Meta Keywords"
              className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.is_active}
                onChange={handleCheckboxChange}
              />
              Active
            </label>

            <div className="flex gap-3 mt-6">
              <button
                type="button"
                onClick={() => setFormOpen(false)}
                className="px-5 py-2 rounded-lg bg-gray-200 text-gray-700 hover:bg-gray-300 transition"
              >
                Back to List
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition"
              >
                {editPage ? "Update" : "Create"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Pages Grid */}
      {!formOpen && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          {pages.length > 0 ? (
            <div className="grid grid-cols-6 bg-gray-200 px-4 py-3 rounded-t text-sm font-medium">
              <div className="col-span-1">ID</div>
              <div className="col-span-2">Title</div>
              <div className="col-span-1">Slug</div>
              <div className="col-span-2 text-right">Actions</div>
            </div>
          ) : null}

          {pages.length > 0 ? (
            pages.map((p) => (
              <div
                key={p.slug}
                className="grid grid-cols-6 items-center px-4 py-3 border-b border-gray-200 text-sm bg-white"
              >
                <div className="col-span-1">{p.id}</div>
                <div className="col-span-2">{p.title}</div>
                <div className="col-span-1">{p.slug}</div>
                <div className="col-span-2 flex justify-end gap-2">
                  <Edit
                    size={20}
                    className="bg-yellow-100 text-yellow-700 p-1 cursor-pointer hover:bg-yellow-200 rounded"
                    onClick={() => {
                      setEditPage(p);
                      setForm({ ...p });
                      setFormOpen(true);
                    }}
                  />
                  <Trash2
                    size={20}
                    className="bg-red-100 text-red-700 p-1 cursor-pointer hover:bg-red-200 rounded"
                    onClick={() => handleDelete(p.slug)}
                  />
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-8 text-gray-500">
              <div className="flex flex-col items-center">
                <FileImage className="w-16 h-16 text-gray-300 mb-2" />
                No pages found.
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Pages;
