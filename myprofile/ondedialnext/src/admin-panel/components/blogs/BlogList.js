import React, { useEffect, useState } from "react";
import { Pencil, Trash2 } from "lucide-react";
import { blogApi } from "./blogApi";
import { toast } from "react-toastify";

const BlogList = ({ onAdd, onEdit }) => {
  const [blogs, setBlogs] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [pageSize, setPageSize] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [selected, setSelected] = useState([]);

  useEffect(() => {
    loadBlogs();
  }, []);

  const loadBlogs = async () => {
    try {
      const res = await blogApi.getAll();
      if (res.success) {
        setBlogs(res.data);
      }
    } catch (err) {
      console.error("Error loading blogs", err);
    }
  };

  const handleDelete = async (slug) => {
    if (window.confirm("Are you sure you want to delete this blog?")) {
      try {
        await blogApi.delete(slug);
        setBlogs(blogs.filter((b) => b.slug !== slug));
        setSelected(selected.filter((id) => id !== slug));
      } catch (err) {
        console.error("Delete failed", err);
      }
    }
  };

  const handleBulkDelete = async () => {
    if (window.confirm("Delete all selected blogs?")) {
      for (let id of selected) {
        const blog = blogs.find((b) => b._id === id);
        if (blog) await blogApi.delete(blog.slug);
      }
      const count = selected.length;
      setBlogs(blogs.filter((b) => !selected.includes(b._id)));
      setSelected([]);
      toast.success(
        `${count} blog${count > 1 ? "s" : ""} deleted successfully`
      );
    }
  };

  const toggleSelectAll = (e) => {
    if (e.target.checked) {
      setSelected(blogs.map((b) => b._id));
    } else {
      setSelected([]);
    }
  };

  const toggleSelect = (id) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const filteredBlogs = blogs.filter((b) => {
    const matchSearch =
      b.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.slug.toLowerCase().includes(searchTerm.toLowerCase());
    const matchStatus = statusFilter === "all" || b.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const start = (currentPage - 1) * pageSize;
  const end = start + pageSize;
  const paginatedBlogs = filteredBlogs.slice(start, end);

  return (
    <div className="max-w-7xl mx-auto mt-6 p-6 bg-white shadow rounded-md">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-semibold">Blog List</h2>
        <button
          onClick={onAdd}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          + Add Blog
        </button>
      </div>

      {/* Controls */}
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
            className="border px-3 py-2 rounded transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          />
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
            checked={selected.length === blogs.length && blogs.length > 0}
          />
        </div>
        <div className="col-span-4">Title</div>
        <div className="col-span-2">Category</div>
        <div className="col-span-2">SubCategory</div>
        <div className="col-span-1">Status</div>
        <div className="col-span-2 text-right">Actions</div>
      </div>

      {/* Grid Items */}
      {paginatedBlogs.length > 0 ? (
        paginatedBlogs.map((b, idx) => {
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
              key={b._id}
              className={`grid grid-cols-12 items-center px-4 py-3 border-b border-gray-200 ${rowBg} text-sm`}
            >
              <div className="col-span-1">
                <input
                  type="checkbox"
                  checked={selected.includes(b._id)}
                  onChange={() => toggleSelect(b._id)}
                />
              </div>
              <div
                className="col-span-4 text-truncate"
                style={{
                  width: "200px",
                  overflow: "hidden",
                  whiteSpace: "nowrap",
                  textOverflow: "ellipsis",
                }}
              >
                {b.title}
              </div>

              <div className="col-span-2">{b.category?.name || "N/A"}</div>
              <div className="col-span-2">{b.subCategory?.name || "N/A"}</div>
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
              <div className="col-span-1 flex justify-end gap-2">
                <Pencil
                  size={32}
                  className="bg-blue-100 text-blue-600 p-2 cursor-pointer hover:bg-blue-200 rounded-[4px]"
                  onClick={() => onEdit(b)}
                />
                <Trash2
                  size={32}
                  className="bg-red-100 text-red-500 p-2 cursor-pointer hover:bg-red-200 rounded-[4px]"
                  onClick={() => handleDelete(b.slug)}
                />
              </div>
            </div>
          );
        })
      ) : (
        <div className="text-center py-4 text-gray-500">No blogs found.</div>
      )}

      {/* Pagination */}
      <div className="flex justify-between items-center mt-4">
        <p className="text-sm text-gray-600">
          Showing {(currentPage - 1) * pageSize + 1} to{" "}
          {Math.min(currentPage * pageSize, filteredBlogs.length)} of{" "}
          {filteredBlogs.length} entries
        </p>
        <div className="flex gap-2">
          <button
            onClick={() => setCurrentPage((p) => p - 1)}
            disabled={currentPage === 1}
            className="px-3 py-1 rounded border border-gray-200 text-sm disabled:opacity-50"
          >
            Previous
          </button>
          <button
            onClick={() => setCurrentPage((p) => p + 1)}
            disabled={currentPage * pageSize >= filteredBlogs.length}
            className="px-3 py-1 rounded border border-gray-200 text-sm disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default BlogList;
