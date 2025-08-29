import "@/styles/globals.css";
import { Poppins } from "next/font/google";
import { useRouter } from "next/router";
import FooterSection from "@/components/Footer/FooterSection";
import Header from "@/components/Header";
import NewHeader from "@/components/NewHeader";
import PrivateRoute from "@/admin-panel/components/PrivateRoute.js";
import AdminLayout from "@/admin-panel/components/layout/AdminLayout";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "600", "700"] });

export default function App({ Component, pageProps }) {
  const router = useRouter();
  const cityId = 6267;

  // ✅ Add all auth routes here
  const noLayoutRoutes = [
    "/login",
    "/user/signup",
    "/user/login",
    "/vendor/signup",
    "/vendor/login",
    "/user/forget-password",
    "/vendor/forget-password",
  ];

  const isAdminRoute = router.pathname.startsWith("/admin");
  const isAdminLogin = router.pathname === "/admin/login";
  const hideLayout = noLayoutRoutes.includes(router.pathname);

  const renderContent = () => {
    if (isAdminRoute) {
      if (isAdminLogin) {
        return <Component {...pageProps} cityId={cityId} />;
      }

      return (
        <PrivateRoute>
          <AdminLayout>
            <Component {...pageProps} cityId={cityId} />
          </AdminLayout>
        </PrivateRoute>
      );
    }

    return <Component {...pageProps} cityId={cityId} />;
  };

  return (
    <div className={poppins.className}>
      {/* ✅ Hide header for auth routes */}
      {!hideLayout &&
        !isAdminRoute &&
        (router.pathname === "/" ? <Header /> : <NewHeader />)}

      {renderContent()}

      {/* ✅ Hide footer for auth routes */}
      {!hideLayout && !isAdminRoute && <FooterSection />}
    </div>
  );
}
