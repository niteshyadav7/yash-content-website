// import Header from "@/components/Header";
import Body from "@/components/Body";
import FooterSection from "@/components/Footer/FooterSection";
import Header from "@/components/Header";
import NewHeader from "@/components/NewHeader";
import "@/styles/globals.css";
import { useRouter } from "next/router";

export default function App({ Component, pageProps }) {
  const route = useRouter();
  console.log(route.pathname);
  const cityId = 6267;
  console.log(cityId);
  return (
    <>
      {route.pathname === "/" ? <Header /> : <NewHeader />}
      <Component {...pageProps} cityId={cityId} />
      <FooterSection />
    </>
  );
}
