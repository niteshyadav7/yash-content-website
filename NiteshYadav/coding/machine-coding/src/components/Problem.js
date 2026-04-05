// import { useState } from "react";
// import { useUserData } from "./hooks/useUserData";

// const API = "https://dummyjson.com/users?limit=208";
// const pAGELIMIT = 10;

// const App = () => {
//   const [currentPage, setCurrentPage] = useState(1);
//   const [search, setSearch] = useState("");
//   const [sortConfig, setSortConfig] = useState({
//     key: null,
//     description: "asc",
//   });

//   const { data, error, loading } = useUserData(API);

//   if (loading) return <div>Loading...</div>;
//   if (error) return <div>Error occurred</div>;

//   const users = data?.users || [];

//   // Transform
//   const transformedData = users.map((v) => ({
//     id: v.id,
//     name: `${v.firstName} ${v.maidenName} ${v.lastName}`,
//     email: v.email,
//     age: v.age,
//     gender: v.gender,
//     role: v.role,
//   }));

//   // Filter
//   const filteredData = transformedData.filter((v) =>
//     [v.name, v.email, v.gender, v.role]
//       .join(" ")
//       .toLowerCase()
//       .includes(search.toLowerCase()),
//   );

//   // Sort
//   const sortdata = [...filteredData].sort((a, b) => {
//     if (!sortConfig.key) return 0;
//     const valueA = a[sortConfig.key];
//     const valueB = b[sortConfig.key];
//     if (typeof valueA === "string") {
//       return sortConfig.description === "asc"
//         ? valueA.localeCompare(valueB)
//         : valueB.localeCompare(valueA);
//     }
//     return sortConfig.key === "asc" ? valueA - valueB : valueB - valueA;
//   });

//   const handleSort = (value) => {
//     let description = "asc";
//     if (sortConfig.key === value && sortConfig.description === "asc") {
//       description = "desc";
//     }
//     setSortConfig({ key: value, description });
//   };

//   const totalPages = Math.ceil(sortdata.length / pAGELIMIT);
//   const startIndex = (currentPage - 1) * pAGELIMIT;
//   const endIndex = startIndex + pAGELIMIT;
//   const paginatedData = sortdata.slice(startIndex, endIndex);
//   const handlePrev = () => {
//     if (currentPage === 1) return;
//     setCurrentPage(currentPage - 1);
//   };
//   const handleNext = () => {
//     if (currentPage === totalPages) return;
//     setCurrentPage(currentPage + 1);
//   };
//   return (
//     <>
//       <div style={{ marginBottom: "10px" }}>
//         <input
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//           placeholder="Search..."
//         />
//       </div>

//       <table border="1" cellPadding="8">
//         <thead>
//           <tr>
//             <th>Sn.</th>
//             <th
//               onClick={() => handleSort("name")}
//               style={{ cursor: "pointer" }}
//             >
//               Name
//             </th>
//             <th
//               onClick={() => handleSort("email")}
//               style={{ cursor: "pointer" }}
//             >
//               Email
//             </th>
//             <th onClick={() => handleSort("age")} style={{ cursor: "pointer" }}>
//               Age
//             </th>
//             <th onClick={() => handleSort("gender")}>Gender</th>
//             <th onClick={() => handleSort("role")}>Role</th>
//           </tr>
//         </thead>

//         <tbody>
//           {paginatedData.map((v) => (
//             <tr key={v.id}>
//               <td>{v.id}</td>
//               <td>{v.name}</td>
//               <td>{v.email}</td>
//               <td>{v.age}</td>
//               <td>{v.gender}</td>
//               <td>{v.role}</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//       <div style={{ marginTop: "5px" }}>
//         <button disabled={currentPage === 1} onClick={() => handlePrev()}>
//           Prev
//         </button>
//         <span>
//           {currentPage} of {totalPages}
//         </span>
//         <button
//           disabled={currentPage === totalPages}
//           onClick={() => handleNext()}
//         >
//           Next
//         </button>
//       </div>
//     </>
//   );
// };

// export default App;
