"use client";

import React, { useEffect, useState } from "react";
import {
  FileText,
  BookOpen,
  FileImage,
  Megaphone,
  TrendingUp,
} from "lucide-react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import Link from "next/link";

// Generate chart data for Blog Categories (Area Chart)
const generateCategoryChartData = (blogs, categories) =>
  categories.map((cat) => ({
    category: cat.name,
    count: blogs.filter((blog) => blog.categoryId === cat.id).length,
  }));

// AreaChart for Blogs per Category (replaces Revenue vs Sales)
const BlogsPerCategoryAreaChart = ({ blogs, categories }) => {
  const data = generateCategoryChartData(blogs, categories);

  return (
    <ResponsiveContainer width="100%" height={300}>
      <AreaChart
        data={data}
        margin={{ top: 20, right: 30, left: 0, bottom: 0 }}
      >
        <defs>
          <linearGradient id="colorBlogs" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.8} />
            <stop offset="95%" stopColor="#4f46e5" stopOpacity={0} />
          </linearGradient>
        </defs>
        <XAxis dataKey="category" />
        <YAxis />
        <CartesianGrid strokeDasharray="3 3" />
        <Tooltip />
        <Legend />
        <Area
          type="monotone"
          dataKey="count"
          stroke="#4f46e5"
          fillOpacity={1}
          fill="url(#colorBlogs)"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
};

// BarChart for Blogs per Category (replaces Profit Bar Chart)
const BlogsPerCategoryBarChart = ({ blogs, categories }) => {
  const data = generateCategoryChartData(blogs, categories);

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="category" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar dataKey="count" fill="#4f46e5" />
      </BarChart>
    </ResponsiveContainer>
  );
};

const Dashboard = () => {
  const [blogs, setBlogs] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [blogsRes, categoriesRes] = await Promise.all([
          fetch("https://backend.miamixplore.org/api/blog"),
          fetch("https://backend.miamixplore.org/api/categories"),
        ]);

        const blogsData = await blogsRes.json();
        const categoriesData = await categoriesRes.json();

        setBlogs(blogsData?.data || []);
        setCategories(categoriesData?.data || []);
      } catch (error) {
        console.error("Failed to fetch data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const totalBlogs = blogs?.length || 0;

  const stats = [
    {
      name: "Total Posts",
      value: totalBlogs.toString(),
      change: "+12%",
      changeType: "increase",
      icon: FileText,
      color: "bg-blue-500",
    },
    {
      name: "Blog Articles",
      value: totalBlogs.toString(),
      change: "+5%",
      changeType: "increase",
      icon: BookOpen,
      color: "bg-green-500",
    },
    {
      name: "Pages",
      value: "8",
      change: "+2%",
      changeType: "increase",
      icon: FileImage,
      color: "bg-purple-500",
    },
    {
      name: "Active Ads",
      value: "6",
      change: "-3%",
      changeType: "decrease",
      icon: Megaphone,
      color: "bg-orange-500",
    },
  ];

  if (loading) {
    return (
      <div className="p-6 text-gray-700">
        <p>Loading dashboard data...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 p-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard Overview</h1>
        <p className="text-gray-600 mt-1">
          Welcome back! Here’s a colorful view of your content.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div
            key={stat.name}
            className="bg-white rounded-lg shadow-sm border border-gray-200 p-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
              <div className={`p-3 rounded-lg ${stat.color}`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
            </div>
            <div className="mt-4 flex items-center">
              <span
                className={`text-sm font-medium ${
                  stat.changeType === "increase"
                    ? "text-green-600"
                    : "text-red-600"
                }`}
              >
                {stat.change}
              </span>
              <span className="text-sm text-gray-500 ml-2">
                from last month
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Chart and Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Area Chart for Blogs per Category */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Blogs per Category
          </h3>
          <BlogsPerCategoryAreaChart blogs={blogs} categories={categories} />
        </div>

        {/* Bar Chart for Blogs per Category */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Blogs per Category (Bar)
          </h3>
          <BlogsPerCategoryBarChart blogs={blogs} categories={categories} />
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Quick Actions</h3>
        </div>
        <div className="p-6 grid grid-cols-2 gap-4">
          <Link href="admin/posts">
            <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 text-left w-full">
              <FileText className="w-8 h-8 text-blue-600 mb-2" />
              <p className="font-medium text-gray-900">New Post</p>
              <p className="text-sm text-gray-500">Create a new post</p>
            </button>
          </Link>
          <Link href="admin/blogs">
            <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 text-left w-full">
              <BookOpen className="w-8 h-8 text-green-600 mb-2" />
              <p className="font-medium text-gray-900">New Blog</p>
              <p className="text-sm text-gray-500">Write a blog article</p>
            </button>
          </Link>
          <Link href="admin/pages">
            <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 text-left w-full">
              <FileImage className="w-8 h-8 text-purple-600 mb-2" />
              <p className="font-medium text-gray-900">New Page</p>
              <p className="text-sm text-gray-500">Create a new page</p>
            </button>
          </Link>
          <Link href="admin/analytics">
            <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 text-left w-full">
              <TrendingUp className="w-8 h-8 text-orange-600 mb-2" />
              <p className="font-medium text-gray-900">Analytics</p>
              <p className="text-sm text-gray-500">View performance</p>
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
