import CategoriesPage from "@/admin-panel/components/pagesAdmin/CategoriesPage";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const CategoriesP = function () {
  return (
    <>
      <ToastContainer position="top-right" autoClose={3000} />
      <CategoriesPage />
    </>
  );
};

export default CategoriesP;
