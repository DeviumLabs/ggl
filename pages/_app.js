import "../styles/globals.css";
import "react-toastify/dist/ReactToastify.css";
import CookieConsent from "react-cookie-consent";
import { ToastContainer } from "react-toastify";
import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import MotionProvider from "../components/animations/MotionProvider";
import SiteLayout from "../components/layout/SiteLayout";
import { Plus_Jakarta_Sans, Merriweather, Nanum_Gothic } from "next/font/google";

const Whatsapp = dynamic(() => import("../components/whatsapp"), { ssr: false });

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700"],
  variable: "--font-jakarta"
});
const merri = Merriweather({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  variable: "--font-merri"
});
const nanum = Nanum_Gothic({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-nanum"
});

export default function MyApp({ Component, pageProps }) {
  const gtmLoadedRef = useRef(false);
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID || "GTM-NMZW62HG";

  const setGtag = () => {
    if (typeof window === "undefined") return;
    window.dataLayer = window.dataLayer || [];
    if (typeof window.gtag !== "function") {
      window.gtag = function gtag() {
        window.dataLayer.push(arguments);
      };
    }
  };

  const loadGTM = () => {
    if (gtmLoadedRef.current) return;
    if (typeof document !== "undefined" && document.getElementById("gtm-loader")) {
      gtmLoadedRef.current = true;
      return;
    }
    gtmLoadedRef.current = true;

    if (typeof window !== "undefined") {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    }

    const s = document.createElement("script");
    s.async = true;
    s.id = "gtm-loader";
    s.src = `https://www.googletagmanager.com/gtm.js?id=${gtmId}`;
    document.head.appendChild(s);
  };

  const handleAccept = () => {
    setGtag();
    window.gtag("consent", "update", {
      ad_storage: "granted",
      ad_user_data: "granted",
      ad_personalization: "granted",
      analytics_storage: "granted"
    });
    window.gtag("set", "ads_data_redaction", false);
  };

  const handleDecline = () => {
    setGtag();
    window.gtag("consent", "update", {
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
      analytics_storage: "denied"
    });
    window.gtag("set", "ads_data_redaction", true);
  };

  // Consent Mode v2 avançado: o GTM carrega sempre, com o consentimento definido no
  // script "consent-default" (negado até o visitante aceitar). Sem consentimento, as
  // tags do Google não gravam cookies e enviam só pings anônimos, que o Google usa
  // para modelar conversões de quem recusou ou ignorou o banner.
  useEffect(() => {
    loadGTM();
  }, []);

  const getLayout = Component.getLayout || ((page) => <SiteLayout>{page}</SiteLayout>);

  return (
    <div className={`${jakarta.className} ${jakarta.variable} ${merri.variable} ${nanum.variable}`}>
      <MotionProvider>
        {getLayout(<Component {...pageProps} />)}

        <ToastContainer position="bottom-left" autoClose={3500} newestOnTop closeOnClick pauseOnFocusLoss draggable pauseOnHover />

        <Whatsapp message="Olá! Vim pelo site e gostaria de falar com a GGL Móveis." />

        <CookieConsent
          location="none"
          buttonText="Aceitar"
          declineButtonText="Recusar"
          enableDeclineButton
          cookieName="ggl-consent"
          onAccept={handleAccept}
          onDecline={handleDecline}
          style={{
            background: "#ffffff",
            color: "#0F172A",
            position: "fixed",
            bottom: "20px",
            left: "20px",
            width: "300px",
            borderRadius: "8px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
            padding: "16px",
            textAlign: "left",
            zIndex: 9999
          }}
          buttonStyle={{
            background: "#0058C2",
            color: "#fff",
            fontSize: "14px",
            borderRadius: "6px",
            padding: "6px 12px"
          }}
          declineButtonStyle={{
            background: "#e5e7eb",
            color: "#111",
            fontSize: "14px",
            borderRadius: "6px",
            padding: "6px 12px",
            marginLeft: "8px"
          }}
        >
          <p style={{ marginBottom: "10px", fontSize: "14px" }}>
            Usamos cookies para melhorar sua experiência e medir desempenho.
          </p>
        </CookieConsent>
      </MotionProvider>
    </div>
  );
}
