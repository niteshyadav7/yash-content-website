import FooterSection from "@/components/Footer/FooterSection";
import Header from "@/components/Header";
import NewHeader from "@/components/NewHeader";
import "@/styles/globals.css";
import { useRouter } from "next/router";
import PrivateRoute from "@/admin-panel/components/PrivateRoute.js";
import AdminLayout from "@/admin-panel/components/layout/AdminLayout";

export default function App({ Component, pageProps }) {
  const router = useRouter();
  const cityId = 6267;

  // Public pages (no header/footer)
  const noLayoutRoutes = ["/login"];

  // Admin routes
  const isAdminRoute = router.pathname.startsWith("/admin");
  const isAdminLogin = router.pathname === "/admin/login";

  // Hide public layout
  const hideLayout = noLayoutRoutes.includes(router.pathname);

  const renderContent = () => {
    if (isAdminRoute) {
      // ✅ allow /admin/login without PrivateRoute or AdminLayout
      if (isAdminLogin) {
        return <Component {...pageProps} cityId={cityId} />;
      }

      // All other admin routes → protected + admin layout
      return (
        <PrivateRoute>
          <AdminLayout>
            <Component {...pageProps} cityId={cityId} />
          </AdminLayout>
        </PrivateRoute>
      );
    }

    // Public routes
    return <Component {...pageProps} cityId={cityId} />;
  };

  return (
    <>
      {/* Public layout only */}
      {!hideLayout &&
        !isAdminRoute &&
        (router.pathname === "/" ? <Header /> : <NewHeader />)}

      {renderContent()}

      {!hideLayout && !isAdminRoute && <FooterSection />}
    </>
  );
}
