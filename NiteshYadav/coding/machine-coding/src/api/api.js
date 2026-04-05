/**
 * 🎭 MOCK API — No server needed!
 * Just import this file and call like a real API.
 * All functions return Promises with a fake network delay.
 *
 * Usage:
 *   import { getEmployees, deleteEmployees, getAnalytics } from './mockApi.js'
 *
 *   const result = await getEmployees({ search: 'priya', page: 1, pageSize: 10 })
 */

// ─────────────────────────────────────────────
// 🔧 RAW DATA GENERATION (1000 employees)
// ─────────────────────────────────────────────

const DEPARTMENTS = ["Engineering", "Design", "Marketing", "Sales", "HR", "Finance", "Operations"];
const ROLES       = ["Intern", "Junior", "Mid", "Senior", "Lead", "Manager", "Director"];
const STATUSES    = ["Active", "Inactive", "On Leave", "Probation"];
const LOCATIONS   = ["Mumbai", "Delhi", "Bangalore", "Hyderabad", "Pune", "Chennai"];
const FIRST_NAMES = ["Aarav","Priya","Ravi","Sneha","Arjun","Kavya","Rohan","Divya","Kiran","Meera","Vikram","Ananya","Rahul","Pooja","Nikhil","Shruti","Aditya","Nisha","Suresh","Lakshmi"];
const LAST_NAMES  = ["Sharma","Verma","Patel","Singh","Kumar","Gupta","Mehta","Joshi","Rao","Nair","Reddy","Iyer","Bhat","Das","Chopra","Malhotra","Shah","Pillai","Menon","Banerjee"];

const rand    = (arr) => arr[Math.floor(Math.random() * arr.length)];
const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const randDate = (s, e) => new Date(s.getTime() + Math.random() * (e.getTime() - s.getTime())).toISOString().split("T")[0];
const sparkline = () => Array.from({ length: 7 }, () => randInt(10, 100));

// Seeded so data is stable across calls
let _employees = null;
function getDB() {
  if (_employees) return _employees;
  _employees = Array.from({ length: 1000 }, (_, i) => {
    const firstName = rand(FIRST_NAMES);
    const lastName  = rand(LAST_NAMES);
    return {
      id:             i + 1,
      name:           `${firstName} ${lastName}`,
      email:          `${firstName.toLowerCase()}.${lastName.toLowerCase()}${i}@company.com`,
      department:     rand(DEPARTMENTS),
      role:           rand(ROLES),
      status:         rand(STATUSES),
      salary:         randInt(300000, 5000000),
      joinDate:       randDate(new Date("2018-01-01"), new Date("2024-12-31")),
      avatar:         `https://api.dicebear.com/7.x/initials/svg?seed=${firstName}${lastName}`,
      performance:    randInt(1, 100),
      weeklyActivity: sparkline(),
      projects:       randInt(1, 20),
      location:       rand(LOCATIONS),
    };
  });
  return _employees;
}

// ─────────────────────────────────────────────
// 🛠 CORE FILTER ENGINE
// ─────────────────────────────────────────────

function applyFilters(data, params = {}) {
  let result = [...data];

  // Feature 5,6,7 — Search (name + email)
  if (params.search) {
    const q = params.search.toLowerCase();
    result = result.filter(e => e.name.toLowerCase().includes(q) || e.email.toLowerCase().includes(q));
  }

  // Feature 8 — Single department filter
  if (params.department) {
    result = result.filter(e => e.department === params.department);
  }

  // Feature 9 — Multi-select departments (array)
  if (params.departments?.length) {
    result = result.filter(e => params.departments.includes(e.department));
  }

  // Feature 9 — Multi-select statuses (array)
  if (params.statuses?.length) {
    result = result.filter(e => params.statuses.includes(e.status));
  }

  // Feature 8 — Single status
  if (params.status) {
    result = result.filter(e => e.status === params.status);
  }

  // Feature 8 — Single role
  if (params.role) {
    result = result.filter(e => e.role === params.role);
  }

  // Feature 10 — Salary range
  if (params.minSalary != null) result = result.filter(e => e.salary >= params.minSalary);
  if (params.maxSalary != null) result = result.filter(e => e.salary <= params.maxSalary);

  // Feature 11 — Date range
  if (params.startDate) result = result.filter(e => e.joinDate >= params.startDate);
  if (params.endDate)   result = result.filter(e => e.joinDate <= params.endDate);

  // Feature 13,14,15 — Sort
  if (params.sortBy) {
    const order = params.sortOrder === "desc" ? -1 : 1;
    result.sort((a, b) =>
      typeof a[params.sortBy] === "string"
        ? a[params.sortBy].localeCompare(b[params.sortBy]) * order
        : (a[params.sortBy] - b[params.sortBy]) * order
    );
  }

  return result;
}

// Simulates network delay
const delay = (ms = 600) => new Promise(res => setTimeout(res, ms));

// Simulates random network error (5% chance) — for Feature 4 (error + retry)
function mayFail() {
  if (Math.random() < 0.05) throw new Error("Network error. Please retry.");
}

// ─────────────────────────────────────────────
// 📌 API FUNCTIONS
// ─────────────────────────────────────────────

/**
 * GET employees with search, filter, sort, paginate
 * Covers: Features 2, 5–18, 27
 *
 * @param {Object} params
 * @param {string}   params.search       — search by name or email
 * @param {string}   params.department   — single department filter
 * @param {string[]} params.departments  — multi-select departments
 * @param {string}   params.status       — single status
 * @param {string[]} params.statuses     — multi-select statuses
 * @param {string}   params.role         — single role
 * @param {number}   params.minSalary
 * @param {number}   params.maxSalary
 * @param {string}   params.startDate    — "YYYY-MM-DD"
 * @param {string}   params.endDate      — "YYYY-MM-DD"
 * @param {string}   params.sortBy       — "name"|"salary"|"joinDate"|"performance"|"projects"
 * @param {string}   params.sortOrder    — "asc"|"desc"
 * @param {number}   params.page         — default 1
 * @param {number}   params.pageSize     — default 10
 *
 * @returns {{ data, meta: { total, page, pageSize, totalPages, hasNextPage, hasPrevPage } }}
 */
export async function getEmployees(params = {}) {
  await delay();
  mayFail(); // enables Feature 4 — error state + retry

  const filtered = applyFilters(getDB(), params);

  const page      = params.page     || 1;
  const pageSize  = params.pageSize || 10;
  const total     = filtered.length;
  const totalPages = Math.ceil(total / pageSize);
  const start     = (page - 1) * pageSize;
  const data      = filtered.slice(start, start + pageSize);

  return {
    data,
    meta: { total, page, pageSize, totalPages, hasNextPage: page < totalPages, hasPrevPage: page > 1 },
  };
}

/**
 * GET all 1000 employees (no pagination)
 * Covers: Feature 16 (client-side pagination), Feature 28 (virtual scroll)
 */
export async function getAllEmployees(params = {}) {
  await delay(800);
  const data = applyFilters(getDB(), params);
  return { data, total: data.length };
}

/**
 * GET single employee by ID
 */
export async function getEmployeeById(id) {
  await delay(300);
  const emp = getDB().find(e => e.id === id);
  if (!emp) throw new Error(`Employee with id ${id} not found`);
  return emp;
}

/**
 * DELETE employees by IDs
 * Covers: Feature 21 — Bulk action (delete)
 *
 * @param {number[]} ids
 */
export async function deleteEmployees(ids = []) {
  await delay(500);
  if (!Array.isArray(ids) || ids.length === 0) throw new Error("Pass an array of ids");
  // Remove from in-memory DB
  const before = getDB().length;
  _employees = _employees.filter(e => !ids.includes(e.id));
  return { message: `Deleted ${before - _employees.length} employees`, deletedIds: ids };
}

/**
 * EXPORT employees as CSV string
 * Covers: Feature 26 — Export to CSV
 * Usage: trigger a file download from the returned CSV string
 *
 * @param {Object} params — same filter params as getEmployees
 * @returns {string} CSV content
 */
export async function exportToCSV(params = {}) {
  await delay(400);
  const filtered = applyFilters(getDB(), params);
  const headers  = ["id","name","email","department","role","status","salary","joinDate","location","performance","projects"];
  const rows     = filtered.map(e => headers.map(h => `"${e[h]}"`).join(","));
  return [headers.join(","), ...rows].join("\n");
}

/**
 * Helper to trigger CSV download in browser
 * Covers: Feature 26
 */
export async function downloadCSV(params = {}, filename = "employees.csv") {
  const csv  = await exportToCSV(params);
  const blob = new Blob([csv], { type: "text/csv" });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement("a");
  a.href     = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

/**
 * GET department-level analytics
 * Covers: Features 29, 30 — Sparkline & inline bar charts
 *
 * @returns {{ data: Array<{ department, headcount, avgSalary, avgPerformance, activeCount, weeklyActivity, monthlyGrowth }> }}
 */
export async function getAnalytics() {
  await delay(700);
  const db   = getDB();
  const data = DEPARTMENTS.map(dept => {
    const group = db.filter(e => e.department === dept);
    return {
      department:     dept,
      headcount:      group.length,
      avgSalary:      Math.round(group.reduce((s, e) => s + e.salary, 0) / group.length),
      avgPerformance: Math.round(group.reduce((s, e) => s + e.performance, 0) / group.length),
      activeCount:    group.filter(e => e.status === "Active").length,
      weeklyActivity: sparkline(),           // use for Feature 29 — Sparkline
      monthlyGrowth:  Array.from({ length: 6 }, () => randInt(5, 50)), // Feature 30 — Bar chart
    };
  });
  return { data };
}

/**
 * GET all filter options for dropdowns
 */
export async function getFiltersMeta() {
  await delay(200);
  return {
    departments:  DEPARTMENTS,
    roles:        ROLES,
    statuses:     STATUSES,
    locations:    LOCATIONS,
    salaryRange:  { min: 300000, max: 5000000 },
  };
}

// ─────────────────────────────────────────────
// 📖 USAGE EXAMPLES (copy-paste ready)
// ─────────────────────────────────────────────
//
// import {
//   getEmployees, getAllEmployees, getEmployeeById,
//   deleteEmployees, downloadCSV, getAnalytics, getFiltersMeta
// } from './mockApi.js'
//
// // Feature 2 — Fetch
// const { data, meta } = await getEmployees({ page: 1, pageSize: 10 })
//
// // Feature 5,6,7 — Search (debounce this in your component!)
// const { data } = await getEmployees({ search: 'priya' })
//
// // Feature 8 — Single filter
// const { data } = await getEmployees({ department: 'Engineering', status: 'Active' })
//
// // Feature 9 — Multi-select
// const { data } = await getEmployees({ departments: ['Engineering','Design'], statuses: ['Active','Inactive'] })
//
// // Feature 10 — Salary range
// const { data } = await getEmployees({ minSalary: 500000, maxSalary: 2000000 })
//
// // Feature 11 — Date filter
// const { data } = await getEmployees({ startDate: '2022-01-01', endDate: '2023-12-31' })
//
// // Feature 12 — Combined filters
// const { data } = await getEmployees({ search: 'sharma', departments: ['HR'], minSalary: 400000, sortBy: 'salary', sortOrder: 'desc', page: 1 })
//
// // Feature 13,14 — Sort
// const { data } = await getEmployees({ sortBy: 'salary', sortOrder: 'desc' })
//
// // Feature 16 — Client-side pagination (get all, slice in frontend)
// const { data } = await getAllEmployees()
//
// // Feature 17,18 — Server-side pagination + page size
// const { data, meta } = await getEmployees({ page: 3, pageSize: 25 })
//
// // Feature 19,20,21 — Bulk delete
// await deleteEmployees([1, 2, 3, 4, 5])
//
// // Feature 26 — CSV export (auto-downloads file)
// await downloadCSV({ department: 'Engineering' }, 'engineering.csv')
//
// // Feature 28 — Virtual scroll (all 1000 rows)
// const { data } = await getAllEmployees()
//
// // Feature 29,30 — Charts (sparklines + bar charts)
// const { data } = await getAnalytics()
//
// // Dropdowns
// const { departments, roles, statuses } = await getFiltersMeta()
//
// // Feature 3 — Loading skeleton → set loading=true before call, false after
// // Feature 4 — Error + retry → wrap in try/catch (5% random fail chance built-in)
// try {
//   const result = await getEmployees(params)
// } catch (err) {
//   console.error(err.message) // "Network error. Please retry."
// }