"use client";

import React, { useState, useEffect } from "react";
import { Plus, Edit, Trash2, Megaphone } from "lucide-react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Image from "next/image";

const API_URL = "http://localhost:8080/api/basic";

const BasicSetting = () => {
  const [settings, setSettings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [editSetting, setEditSetting] = useState(null);
  const [form, setForm] = useState({ city: "", logo: "" });

  const fetchSettings = async () => {
    setLoading(true);
    try {
      const res = await fetch(API_URL, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      const data = await res.json();
      setSettings(data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load settings");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    try {
      const method = editSetting ? "PUT" : "POST";
      const url = editSetting ? `${API_URL}/${editSetting.id}` : API_URL;

      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error("Failed to save setting");

      toast.success(editSetting ? "Setting updated!" : "Setting created!");
      setFormOpen(false);
      setEditSetting(null);
      setForm({ city: "", logo: "" });
      fetchSettings();
    } catch (error) {
      console.error(error);
      toast.error("Failed to save setting");
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this setting?")) return;
    try {
      await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      toast.success("Setting deleted!");
      fetchSettings();
    } catch (error) {
      console.error(error);
      toast.error("Failed to delete setting");
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="max-w-7xl mx-auto mt-6 p-6 bg-white shadow rounded-md">
      <ToastContainer />

      {formOpen ? (
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-semibold mb-6">
            {editSetting ? "Edit Setting" : "Create Setting"}
          </h2>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmit();
            }}
            className="space-y-5"
          >
            <div>
              <label className="block font-medium mb-1">City</label>
              <input
                type="text"
                name="city"
                value={form.city}
                onChange={handleChange}
                placeholder="Enter city"
                className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div>
              <label className="block font-medium mb-1">Logo URL</label>
              <input
                type="text"
                name="logo"
                value={form.logo}
                onChange={handleChange}
                placeholder="Enter logo URL"
                className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="flex justify-start gap-3 mt-6">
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
                {editSetting ? "Update" : "Create"}
              </button>
            </div>
          </form>
        </div>
      ) : (
        <>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl font-semibold">Site Settings</h2>
            <button
              onClick={() => {
                setEditSetting(null);
                setForm({ city: "", logo: "" });
                setFormOpen(true);
              }}
              className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
            >
              + Add Setting
            </button>
          </div>

          {/* Grid Header */}
          <div className="grid grid-cols-6 bg-gray-200 px-4 py-3 rounded-t text-sm font-medium">
            <div className="col-span-2">City</div>
            <div className="col-span-2">Logo</div>
            <div className="col-span-2 text-right">Actions</div>
          </div>

          {/* Grid Items */}
          {settings.length > 0 ? (
            settings.map((s) => (
              <div
                key={s.id}
                className="grid grid-cols-6 items-center px-4 py-3 border-b border-gray-200 text-sm bg-white"
              >
                <div className="col-span-2">{s.city}</div>
                <div className="col-span-2">
                  {s.logo && (
                    <Image
                      src={
                        s.logo.startsWith("http")
                          ? s.logo
                          : `${process.env.NEXT_PUBLIC_BACKEND_URL}/${s.logo}`
                      }
                      alt="Logo"
                      width={80}
                      height={50}
                      className="object-cover rounded"
                    />
                  )}
                </div>
                <div className="col-span-2 flex justify-end gap-2">
                  <Edit
                    size={20}
                    className="bg-yellow-100 text-yellow-700 p-1 cursor-pointer hover:bg-yellow-200 rounded"
                    onClick={() => {
                      setEditSetting(s);
                      setForm({ city: s.city, logo: s.logo });
                      setFormOpen(true);
                    }}
                  />
                  <Trash2
                    size={20}
                    className="bg-red-100 text-red-700 p-1 cursor-pointer hover:bg-red-200 rounded"
                    onClick={() => handleDelete(s.id)}
                  />
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-4 text-gray-500">
              <div className="flex flex-col items-center">
                <Megaphone className="w-16 h-16 text-gray-300 mb-2" />
                No settings found.
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default BasicSetting;
