import React, { useState, useEffect } from "react";
import { blogApi } from "./blogApi";
import { subCategoryApi } from "../subcategories/subCategoryApi";
import { categoryApi } from "../categories/categoryApi";
import dynamic from "next/dynamic";
const TiptapEditor = dynamic(
  () => import("@/admin-panel/components/blogs/TiptapEditor"),
  { ssr: false }
);
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function BlogForm({ blog, onBack, onSave }) {
  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    content: "",
    image: "",
    categoryId: "",
    subCategoryId: null,
    status: "active",
  });

  const [categories, setCategories] = useState([]);
  const [subCategories, setSubCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const editor = useEditor({
    extensions: [StarterKit],
    content: formData.content,
    onUpdate: ({ editor }) => {
      setFormData((prev) => ({
        ...prev,
        content: editor.getHTML(),
      }));
    },
  });

  useEffect(() => {
    const fetchOptions = async () => {
      try {
        const [catRes, subRes] = await Promise.all([
          categoryApi.getAll(),
          subCategoryApi.getAll(),
        ]);
        setCategories(catRes?.data || []);
        setSubCategories(subRes?.data || []);
      } catch (err) {
        toast.error("Failed to load categories or subcategories.");
      }
    };
    fetchOptions();
  }, []);
  useEffect(() => {
    if (blog) {
      setFormData({
        ...blog,
        subCategoryId: blog.subCategoryId || null,
      });
    }
  }, [blog]);
  const generateSlug = (title) =>
    title
      .toLowerCase()
      .replace(/[^a-z0-9 -]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
      .trim();

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "title") {
      setFormData({ ...formData, title: value, slug: generateSlug(value) });
    } else if (name === "subCategoryId") {
      setFormData({ ...formData, subCategoryId: value || null });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const payload = { ...formData };

      if (!payload.subCategoryId) delete payload.subCategoryId;

      if (blog) {
        await blogApi.update(blog.slug, payload);
        toast.success("Blog updated successfully!");
      } else {
        await blogApi.create(payload);
        toast.success("Blog created successfully!");
      }
      onSave();
    } catch (err) {
      console.error("❌ Blog save failed:", err);
      toast.error("Failed to save blog. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto mt-10 bg-white shadow-xl rounded-lg p-8">
      <h2 className="text-2xl font-semibold text-center text-blue-600 mb-6">
        {blog ? "Edit Blog Post" : "Create New Blog Post"}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-gray-700 font-medium mb-1">
            Title *
          </label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            placeholder="Enter blog title"
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all"
          />
        </div>
        <div>
          <label className="block text-gray-700 font-medium mb-1">Slug *</label>
          <input
            type="text"
            name="slug"
            value={formData.slug}
            onChange={handleChange}
            required
            placeholder="Auto-generated or custom slug"
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all"
          />
        </div>
        <div>
          <label className="block text-gray-700 font-medium mb-1">
            Content *
          </label>
          <TiptapEditor
            content={formData.content}
            onChange={(value) =>
              setFormData((prev) => ({ ...prev, content: value }))
            }
          />
        </div>

        <div>
          <label className="block text-gray-700 font-medium mb-1">
            Image URL
          </label>
          <input
            type="text"
            name="image"
            value={formData.image}
            onChange={handleChange}
            placeholder="https://example.com/image.jpg"
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all"
          />
        </div>
        <div>
          <label className="block text-gray-700 font-medium mb-1">
            Category *
          </label>
          <select
            value={formData.categoryId}
            name="categoryId"
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all"
          >
            <option value="">Select Category</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-gray-700 font-medium mb-1">
            SubCategory <span className="text-gray-400">(optional)</span>
          </label>
          <select
            name="subCategoryId"
            value={formData.subCategoryId || ""}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all"
          >
            <option value="">N/A</option>
            {subCategories.map((sub) => (
              <option key={sub.id} value={sub.id}>
                {sub.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-gray-700 font-medium mb-1">Status</label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all"
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
        <div className="flex justify-between items-center pt-6">
          <button
            type="submit"
            disabled={isLoading}
            className="bg-blue-600 text-white font-medium px-6 py-2 rounded-md hover:bg-blue-700 transition-all disabled:opacity-60"
          >
            {isLoading ? "Saving..." : "Save Blog"}
          </button>

          <button
            type="button"
            onClick={onBack}
            className="text-gray-600 hover:underline hover:text-gray-800"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default BlogForm;
