import React, { useState, useEffect } from "react";
import { Pencil, Trash2, TestTube } from "lucide-react";
import { categoryApi } from "./categoryApi";
import { toast, ToastContainer } from "react-toastify";

const CategoryList = ({ onAdd, onEdit }) => {
  const [categories, setCategories] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [pageSize, setPageSize] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [selected, setSelected] = useState([]);
  const backendBaseUrl =
    process.env.NEXT_PUBLIC_BACKEND_URL || "https://backend.miamixplore.org";

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      const res = await categoryApi.getAll();
      if (res.success) {
        setCategories(res.data);
      }
    } catch (err) {
      console.error("Failed to load categories", err);
    }
  };

  const handleDelete = async (slug) => {
    if (window.confirm("Are you sure you want to delete this category?")) {
      try {
        await categoryApi.delete(slug);
        setCategories(categories.filter((c) => c.slug !== slug));
        setSelected(selected.filter((id) => id !== slug));
        toast.success("Category deleted successfully");
      } catch (err) {
        console.error("Delete failed", err);
        toast.error("Failed to delete category");
      }
    }
  };

  const handleBulkDelete = async () => {
    if (window.confirm("Delete all selected categories?")) {
      try {
        for (let slug of selected) {
          await categoryApi.delete(slug);
        }
        setCategories(categories.filter((c) => !selected.includes(c.slug)));
        toast.success(`${selected.length} category(ies) deleted successfully`);
        setSelected([]);
      } catch (err) {
        console.error("Bulk delete failed", err);
        toast.error("Failed to delete selected categories");
      }
    }
  };

  const toggleSelectAll = (e) => {
    if (e.target.checked) {
      setSelected(categories.map((c) => c.slug));
    } else {
      setSelected([]);
    }
  };

  const toggleSelect = (slug) => {
    setSelected((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  };

  const filteredCategories = categories.filter((c) => {
    const matchSearch =
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.slug.toLowerCase().includes(searchTerm.toLowerCase());
    const matchStatus = statusFilter === "all" || c.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const start = (currentPage - 1) * pageSize;
  const paginatedCategories = filteredCategories.slice(start, start + pageSize);

  async function handleTestClick(slug) {
    try {
      const res = await fetch(`${backendBaseUrl}/api/test/category/${slug}`);
      const data = await res.json();

      if (data.success) {
        toast.success(`✅ Test passed: ${data.result.message}`);
      } else {
        toast.error(`❌ Test failed: ${data.error}`);
      }
    } catch (err) {
      toast.warning("⚠️ Error running test");
    }
  }

  return (
    <div className="max-w-7xl mx-auto mt-6 p-6 bg-white shadow rounded-md">
      <ToastContainer />
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-semibold">Category List</h2>
        <button
          onClick={onAdd}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          + Add Category
        </button>
      </div>

      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2">
          <span>Show</span>
          <select
            value={pageSize}
            onChange={(e) => setPageSize(Number(e.target.value))}
            className="border px-2 py-1 rounded"
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={25}>25</option>
          </select>
          <span>entries</span>
        </div>

        <div className="flex items-center gap-4">
          <input
            type="text"
            placeholder="Search..."
            onChange={(e) => setSearchTerm(e.target.value)}
            className="border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          >
            <option value="all">All</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
          <button
            disabled={selected.length === 0}
            onClick={handleBulkDelete}
            className={`px-3 py-2 rounded ${
              selected.length === 0
                ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                : "bg-red-500 text-white hover:bg-red-600"
            }`}
          >
            Delete Selected
          </button>
        </div>
      </div>

      {/* Grid Header */}
      <div className="grid grid-cols-12 bg-gray-200 px-4 py-3 rounded-t text-sm font-medium">
        <div className="col-span-1">
          <input
            type="checkbox"
            onChange={toggleSelectAll}
            checked={
              selected.length === categories.length && categories.length > 0
            }
          />
        </div>
        <div className="col-span-4">Name</div>
        <div className="col-span-3">Slug</div>
        <div className="col-span-2">Status</div>
        <div className="col-span-2 text-right">Actions</div>
      </div>

      {/* Grid Items */}
      {paginatedCategories.length > 0 ? (
        paginatedCategories.map((c, idx) => {
          let rowBg = "";
          if ((idx + 1) % 3 === 0) {
            rowBg = "bg-gray-100";
          } else if (idx % 2 === 0) {
            rowBg = "bg-white";
          } else {
            rowBg = "bg-gray-50";
          }
          return (
            <div
              key={c._id}
              className={`grid grid-cols-12 items-center px-4 py-3 border-b border-gray-200 ${rowBg} text-sm`}
            >
              <div className="col-span-1">
                <input
                  type="checkbox"
                  checked={selected.includes(c.slug)}
                  onChange={() => toggleSelect(c.slug)}
                />
              </div>
              <div
                className="col-span-4 truncate"
                style={{
                  maxWidth: "200px",
                }}
              >
                {c.name}
              </div>
              <div className="col-span-3 truncate">{c.slug}</div>
              <div className="col-span-2 capitalize">
                <span
                  className={`px-2 py-1 rounded-full text-xs ${
                    c.status === "active"
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {c.status}
                </span>
              </div>
              <div className="col-span-2 flex justify-end gap-2">
                <Pencil
                  size={24}
                  className="bg-blue-100 text-blue-600 p-1 cursor-pointer hover:bg-blue-200 rounded"
                  onClick={() => onEdit(c)}
                />
                <Trash2
                  size={24}
                  className="bg-red-100 text-red-500 p-1 cursor-pointer hover:bg-red-200 rounded"
                  onClick={() => handleDelete(c.slug)}
                />
                <TestTube
                  size={24}
                  className="bg-green-100 text-green-600 p-1 cursor-pointer hover:bg-green-200 rounded"
                  onClick={() => handleTestClick(c.slug)}
                />
              </div>
            </div>
          );
        })
      ) : (
        <div className="text-center py-4 text-gray-500">
          No categories found.
        </div>
      )}

      {/* Pagination */}
      <div className="flex justify-between items-center mt-4">
        <p className="text-sm text-gray-600">
          Showing {(currentPage - 1) * pageSize + 1} to{" "}
          {Math.min(currentPage * pageSize, filteredCategories.length)} of{" "}
          {filteredCategories.length} entries
        </p>
        <div className="flex gap-2">
          <button
            onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
            disabled={currentPage === 1}
            className="px-3 py-1 rounded border border-gray-200 text-sm disabled:opacity-50"
          >
            Previous
          </button>
          <button
            onClick={() =>
              setCurrentPage((p) =>
                p * pageSize >= filteredCategories.length ? p : p + 1
              )
            }
            disabled={currentPage * pageSize >= filteredCategories.length}
            className="px-3 py-1 rounded border border-gray-200 text-sm disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default CategoryList;
