import React, { useEffect, useState } from "react";
import { Pencil, Trash2 } from "lucide-react";
import { toast, ToastContainer } from "react-toastify";
import { subCategoryApi } from "./subCategoryApi";

function SubCategoryList({ onAdd, onEdit, refreshKey }) {
  const [subCategories, setSubCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selected, setSelected] = useState([]);
  const [pageSize, setPageSize] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    loadData();
  }, [refreshKey]);

  const loadData = async () => {
    const res = await subCategoryApi.getAll();
    if (res.success) {
      setSubCategories(res.data);
    }
  };

  const handleDelete = async (slug) => {
    if (window.confirm("Delete this sub-category?")) {
      await subCategoryApi.delete(slug);
      setSubCategories((prev) => prev.filter((sc) => sc.slug !== slug));
      setSelected((prev) => prev.filter((s) => s !== slug));
      toast.success("Sub-category deleted");
    }
  };

  const handleBulkDelete = async () => {
    if (window.confirm("Delete selected sub-categories?")) {
      for (let slug of selected) {
        await subCategoryApi.delete(slug);
      }
      setSubCategories((prev) =>
        prev.filter((sc) => !selected.includes(sc.slug))
      );
      toast.success(`${selected.length} sub-categorie(s) deleted`);
      setSelected([]);
    }
  };

  const toggleSelectAll = (e) => {
    if (e.target.checked) {
      setSelected(filtered.map((sc) => sc.slug));
    } else {
      setSelected([]);
    }
  };

  const toggleSelect = (slug) => {
    setSelected((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  };

  const filtered = subCategories.filter((sc) => {
    const matchSearch =
      sc.name.toLowerCase().includes(search.toLowerCase()) ||
      sc.slug.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "all" || sc.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const start = (currentPage - 1) * pageSize;
  const paginated = filtered.slice(start, start + pageSize);

  return (
    <div className="max-w-7xl mx-auto mt-6 p-6 bg-white shadow rounded-md">
      <ToastContainer />

      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-semibold">Sub-Categories</h2>
        <button
          onClick={onAdd}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          + Add Sub-Category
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
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border px-3 py-2 rounded"
          />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="border px-3 py-2 rounded"
          >
            <option value="all">All</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
          <button
            onClick={handleBulkDelete}
            disabled={selected.length === 0}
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
            checked={selected.length === filtered.length && filtered.length > 0}
          />
        </div>
        <div className="col-span-3">Name</div>
        <div className="col-span-3">Slug</div>
        <div className="col-span-2">Category</div>
        <div className="col-span-1">Status</div>
        <div className="col-span-2 text-right">Actions</div>
      </div>

      {/* Grid Rows */}
      {paginated.length > 0 ? (
        paginated.map((sc, idx) => {
          let rowBg = "";
          if ((idx + 1) % 3 === 0) rowBg = "bg-gray-100";
          else if (idx % 2 === 0) rowBg = "bg-white";
          else rowBg = "bg-gray-50";

          return (
            <div
              key={sc._id}
              className={`grid grid-cols-12 items-center px-4 py-3 border-b text-sm ${rowBg}`}
            >
              <div className="col-span-1">
                <input
                  type="checkbox"
                  checked={selected.includes(sc.slug)}
                  onChange={() => toggleSelect(sc.slug)}
                />
              </div>
              <div className="col-span-3 truncate">{sc.name}</div>
              <div className="col-span-3 truncate">{sc.slug}</div>
              <div className="col-span-2">{sc.category?.name || "-"}</div>
              <div className="col-span-1 capitalize">
                <span
                  className={`px-2 py-1 rounded-full text-xs ${
                    sc.status === "active"
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {sc.status}
                </span>
              </div>
              <div className="col-span-2 flex justify-end gap-2">
                <Pencil
                  size={24}
                  className="bg-blue-100 text-blue-600 p-1 rounded cursor-pointer hover:bg-blue-200"
                  onClick={() => onEdit(sc)}
                />
                <Trash2
                  size={24}
                  className="bg-red-100 text-red-600 p-1 rounded cursor-pointer hover:bg-red-200"
                  onClick={() => handleDelete(sc.slug)}
                />
              </div>
            </div>
          );
        })
      ) : (
        <div className="text-center py-4 text-gray-500">
          No sub-categories found.
        </div>
      )}

      {/* Pagination */}
      <div className="flex justify-between items-center mt-4">
        <p className="text-sm text-gray-600">
          Showing {start + 1} to {Math.min(start + pageSize, filtered.length)}{" "}
          of {filtered.length} entries
        </p>
        <div className="flex gap-2">
          <button
            onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
            disabled={currentPage === 1}
            className="px-3 py-1 rounded border text-sm disabled:opacity-50"
          >
            Previous
          </button>
          <button
            onClick={() =>
              setCurrentPage((p) =>
                p * pageSize >= filtered.length ? p : p + 1
              )
            }
            disabled={currentPage * pageSize >= filtered.length}
            className="px-3 py-1 rounded border text-sm disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}

export default SubCategoryList;
