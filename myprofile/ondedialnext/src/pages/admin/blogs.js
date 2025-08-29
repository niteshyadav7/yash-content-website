import BlogPage from "@/admin-panel/components/pagesAdmin/BlogPage";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const BlogP = function () {
  return (
    <>
      <ToastContainer position="top-right" autoClose={3000} />
      <BlogPage />
    </>
  );
};
export default BlogP;
