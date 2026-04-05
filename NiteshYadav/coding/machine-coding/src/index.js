// const users = [
//   {
//     id: 1,
//     name: "John Smith",
//     email: "john@example.com",
//     age: 28,
//     role: "Admin",
//   },
//   {
//     id: 2,
//     name: "Alice Johnson",
//     email: "alice@example.com",
//     age: 24,
//     role: "User",
//   },
//   {
//     id: 3,
//     name: "Robert Brown",
//     email: "robert@example.com",
//     age: 32,
//     role: "Manager",
//   },
//   {
//     id: 4,
//     name: "Emma Davis",
//     email: "emma@example.com",
//     age: 21,
//     role: "User",
//   },
//   {
//     id: 5,
//     name: "Michael Wilson",
//     email: "michael@example.com",
//     age: 35,
//     role: "Admin",
//   },
//   {
//     id: 6,
//     name: "Sophia Taylor",
//     email: "sophia@example.com",
//     age: 27,
//     role: "HR",
//   },
//   {
//     id: 7,
//     name: "David Anderson",
//     email: "david@example.com",
//     age: 30,
//     role: "User",
//   },
//   {
//     id: 8,
//     name: "Olivia Thomas",
//     email: "olivia@example.com",
//     age: 26,
//     role: "Manager",
//   },
// ];

// const sortedByAge = [...users].sort((a, b) => a.age - b.age);
// console.log(sortedByAge);
// const sortByName = [...users].sort((a, b) => a.name.localeCompare(b.name));
// console.log(sortByName);

// const users = [
//   { id: 1, name: "Nitesh", city: "Delhi" },
//   { id: 2, name: "Rahul", city: "Mumbai" },
//   { id: 3, name: "Aman", city: "Delhi" },
//   { id: 4, name: "Priya", city: "Bangalore" },
// ];

// // filter by name

// const filterData = function (value) {
//   return users.filter((v) =>
//     v.name.toLocaleLowerCase().includes(value.toLocaleLowerCase()),
//   );
// };
// console.log(filterData("Nitesh"));

// const products = [
//   {
//     id: 1,
//     name: "iPhone 15",
//     category: "Electronics",
//     brand: "Apple",
//     price: 80000,
//     rating: 4.7,
//     stock: 10,
//   },
//   {
//     id: 2,
//     name: "Galaxy S24",
//     category: "Electronics",
//     brand: "Samsung",
//     price: 70000,
//     rating: 4.5,
//     stock: 0,
//   },
//   {
//     id: 3,
//     name: "Nike Air Max",
//     category: "Footwear",
//     brand: "Nike",
//     price: 9000,
//     rating: 4.3,
//     stock: 25,
//   },
//   {
//     id: 4,
//     name: "MacBook Pro",
//     category: "Electronics",
//     brand: "Apple",
//     price: 200000,
//     rating: 4.8,
//     stock: 5,
//   },
// ];

// // Case 1: Filter by Category

// const filterData = function (value) {
//   return products.filter(
//     (v) => v.category.toLowerCase() === value.toLowerCase(),
//   );
// };
// console.log(filterData("Electronics"));

// // Case 2: Filter by Price Range

// const filterDataPrice = function (min, max) {
//   return products.filter((v) => v.price <= max && v.price >= min);
// };

// console.log(filterDataPrice(9000, 15000));

// const employees = [
//   {
//     id: 101,
//     firstName: "Nitesh",
//     lastName: "Yadav",
//     department: "Engineering",
//     role: "Frontend Developer",
//     salary: 90000,
//     experience: 4,
//     rating: 4.5,
//     location: "Delhi",
//     joiningDate: "2021-06-15",
//     isActive: true,
//   },
//   {
//     id: 102,
//     firstName: "Rahul",
//     lastName: "Sharma",
//     department: "Engineering",
//     role: "Backend Developer",
//     salary: 120000,
//     experience: 6,
//     rating: 4.8,
//     location: "Mumbai",
//     joiningDate: "2019-03-20",
//     isActive: true,
//   },
//   {
//     id: 103,
//     firstName: "Aman",
//     lastName: "Verma",
//     department: "Design",
//     role: "UI/UX Designer",
//     salary: 75000,
//     experience: 3,
//     rating: 4.2,
//     location: "Bangalore",
//     joiningDate: "2022-01-10",
//     isActive: false,
//   },
//   {
//     id: 104,
//     firstName: "Priya",
//     lastName: "Singh",
//     department: "HR",
//     role: "HR Manager",
//     salary: 95000,
//     experience: 5,
//     rating: 4.6,
//     location: "Delhi",
//     joiningDate: "2020-09-01",
//     isActive: true,
//   },
//   {
//     id: 105,
//     firstName: "Karan",
//     lastName: "Mehta",
//     department: "Engineering",
//     role: "DevOps Engineer",
//     salary: 110000,
//     experience: 7,
//     rating: 4.4,
//     location: "Hyderabad",
//     joiningDate: "2018-11-12",
//     isActive: true,
//   },
//   {
//     id: 106,
//     firstName: "Sneha",
//     lastName: "Kapoor",
//     department: "Marketing",
//     role: "Marketing Manager",
//     salary: 85000,
//     experience: 5,
//     rating: 4.1,
//     location: "Mumbai",
//     joiningDate: "2021-04-25",
//     isActive: false,
//   },
//   {
//     id: 107,
//     firstName: "Vikas",
//     lastName: "Gupta",
//     department: "Engineering",
//     role: "Full Stack Developer",
//     salary: 130000,
//     experience: 8,
//     rating: 4.9,
//     location: "Delhi",
//     joiningDate: "2017-07-30",
//     isActive: true,
//   },
//   {
//     id: 108,
//     firstName: "Anjali",
//     lastName: "Rao",
//     department: "Finance",
//     role: "Accountant",
//     salary: 70000,
//     experience: 4,
//     rating: 4.0,
//     location: "Bangalore",
//     joiningDate: "2022-08-18",
//     isActive: true,
//   },
// ];

// // employees.sort((a, b) => a.salary - b.salary);
// // employees.sort((a, b) => b.rating - a.rating);
// // employees.filter((v) => v.isActive);
// // employees.sort((a, b) => a.role.localeCompare(b.role));

// const sortData=function(data=[],key){
//   data.sort((a,b)=>(
//     if
//   ))
// }

// console.log(employees);

// const users = [
//   { name: "Nitesh", email: "nitesh@gmail.com" },
//   { name: "Aman", email: "aman@gmail.com" },
//   { name: "Rahul", email: "rahul@gmail.com" },
// ];

// const sortByName = [...users].sort((a, b) => a.name.localeCompare(b.name));
// const sortByEmail = [...users].sort((a, b) => a.email.localeCompare(b.email));
// console.log(sortByEmail);

// // console.log(sortByName);

export const products = [
  {
    id: 1,
    title: "Nike Air Zoom Pegasus 40",
    brand: "Nike",
    category: "footwear",
    price: 4999,
    rating: 4.5,
    stock: 25,
    thumbnail: "https://example.com/nike-pegasus.jpg",
  },
  {
    id: 2,
    title: "Adidas Ultraboost 22",
    brand: "Adidas",
    category: "footwear",
    price: 7999,
    rating: 4.7,
    stock: 18,
    thumbnail: "https://example.com/adidas-ultraboost.jpg",
  },
  {
    id: 3,
    title: "Levi's Slim Fit Jeans",
    brand: "Levi's",
    category: "clothing",
    price: 2499,
    rating: 4.2,
    stock: 40,
    thumbnail: "https://example.com/levis-jeans.jpg",
  },
  {
    id: 4,
    title: "Puma Sports T-Shirt",
    brand: "Puma",
    category: "clothing",
    price: 1299,
    rating: 4.0,
    stock: 60,
    thumbnail: "https://example.com/puma-tshirt.jpg",
  },
  {
    id: 5,
    title: "Apple iPhone 15",
    brand: "Apple",
    category: "electronics",
    price: 79999,
    rating: 4.8,
    stock: 10,
    thumbnail: "https://example.com/iphone15.jpg",
  },
  {
    id: 6,
    title: "Samsung Galaxy S24",
    brand: "Samsung",
    category: "electronics",
    price: 69999,
    rating: 4.6,
    stock: 15,
    thumbnail: "https://example.com/galaxy-s24.jpg",
  },
  {
    id: 7,
    title: "Boat Rockerz 450 Headphones",
    brand: "Boat",
    category: "electronics",
    price: 1499,
    rating: 4.3,
    stock: 50,
    thumbnail: "https://example.com/boat-headphones.jpg",
  },
  {
    id: 8,
    title: "H&M Casual Shirt",
    brand: "H&M",
    category: "clothing",
    price: 1799,
    rating: 4.1,
    stock: 35,
    thumbnail: "https://example.com/hm-shirt.jpg",
  },
  {
    id: 9,
    title: "Woodland Leather Boots",
    brand: "Woodland",
    category: "footwear",
    price: 5999,
    rating: 4.4,
    stock: 22,
    thumbnail: "https://example.com/woodland-boots.jpg",
  },
  {
    id: 10,
    title: "HP Pavilion 15 Laptop",
    brand: "HP",
    category: "electronics",
    price: 55999,
    rating: 4.5,
    stock: 12,
    thumbnail: "https://example.com/hp-pavilion.jpg",
  },
];

const filterProduct = products.filter((v) => {
  return (
    v.category.toLowerCase() === "footwear" &&
    v.price >= 5000 &&
    v.price <= 8000
  );
});
// console.log(filterProduct);
