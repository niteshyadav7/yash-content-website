// import Sidebar from "../Sidebar";
// import Header from "../Header";

import Header from "./Header";
import Sidebar from "./Sidebar";

export default function AdminLayout({ children }) {
  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto overflow-x-hidden p-6 scrollbar-hide">
          {children}
        </main>
      </div>
    </div>
  );
}
