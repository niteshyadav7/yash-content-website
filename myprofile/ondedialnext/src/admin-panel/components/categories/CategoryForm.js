import React, { useState, useEffect } from "react";
import { categoryApi } from "./categoryApi";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function CategoryForm({ category, onBack, onSave }) {
  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    status: "active",
  });
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (category) setFormData(category);
  }, [category]);

  const generateSlug = (name) =>
    name
      .toLowerCase()
      .replace(/[^a-z0-9 -]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
      .trim();

  const handleNameChange = (e) => {
    const name = e.target.value;
    setFormData({ ...formData, name, slug: generateSlug(name) });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      if (category) {
        await categoryApi.update(category.slug, formData);
        toast.success("Category updated successfully!");
      } else {
        await categoryApi.create(formData);
        toast.success("Category created successfully!");
      }
      onSave();
    } catch (err) {
      console.error(err);
      toast.error("Failed to save category. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 bg-white rounded-lg shadow-lg p-8">
      <h2 className="text-2xl text-center font-semibold text-gray-700 mb-6">
        {category ? "Edit Category" : "Add Category"}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-gray-600 font-medium mb-2">Name</label>
          <input
            type="text"
            value={formData.name}
            onChange={handleNameChange}
            required
            placeholder="Enter category name"
            className="w-full px-4 py-2 border border-gray-300 rounded-md text-gray-700 placeholder-gray-400
              focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
          />
        </div>

        <div>
          <label className="block text-gray-600 font-medium mb-2">Slug</label>
          <input
            type="text"
            value={formData.slug}
            onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
            required
            placeholder="URL-friendly slug"
            className="w-full px-4 py-2 border border-gray-300 rounded-md text-gray-700 placeholder-gray-400
              focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
          />
        </div>

        <div>
          <label className="block text-gray-600 font-medium mb-2">Status</label>
          <select
            value={formData.status}
            onChange={(e) =>
              setFormData({ ...formData, status: e.target.value })
            }
            className="w-full px-4 py-2 border border-gray-300 rounded-md text-gray-700
              focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>

        <div className="flex justify-between items-center pt-6">
          <button
            type="submit"
            disabled={isLoading}
            className="bg-blue-600 text-white font-medium px-6 py-2 rounded-md hover:bg-blue-700
              disabled:opacity-50 transition"
          >
            {isLoading ? "Saving..." : "Save"}
          </button>

          <button
            type="button"
            onClick={onBack}
            className="text-gray-600 hover:text-gray-800 font-medium transition"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default CategoryForm;
