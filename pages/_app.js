import "../styles/globals.css";
import "react-toastify/dist/ReactToastify.css";
import Link from "next/link";
import { useReportWebVitals } from "next/web-vitals";
import CookieConsent from "react-cookie-consent";
import { ToastContainer } from "react-toastify";
import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import MotionProvider from "../components/animations/MotionProvider";
import SiteLayout from "../components/layout/SiteLayout";
import { dlPush } from "../lib/analytics/dataLayer";
import { Plus_Jakarta_Sans, Merriweather, Nanum_Gothic } from "next/font/google";

const Whatsapp = dynamic(() => import("../components/whatsapp"), { ssr: false });

// Core Web Vitals (LCP, CLS, INP, FCP, TTFB) para o GA4, pelo evento "web_vitals" que o GTM já lê.
// Precisa ser pelo hook useReportWebVitals: no Next 16, o `export reportWebVitals` do _app só
// recebe medições internas do Next (hidratação, renderização), nunca as Web Vitals.
// A função fica fora do componente para o hook não registrar os observadores de novo a cada render.
function sendWebVital(metric) {
  dlPush("web_vitals", {
    metric_id: metric.id,
    metric_name: metric.name,
    metric_label: "web-vital",
    // CLS é fração (ex.: 0,08); multiplicamos por 1000 para caber em número inteiro no GA4.
    metric_value: Math.round(metric.name === "CLS" ? metric.value * 1000 : metric.value)
  });
}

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
  useReportWebVitals(sendWebVital);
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
          ariaAcceptLabel="Aceitar cookies de medição e publicidade"
          ariaDeclineLabel="Recusar cookies de medição e publicidade"
          style={{
            background: "#ffffff",
            color: "#0F172A",
            position: "fixed",
            bottom: "12px",
            left: "12px",
            right: "auto",
            width: "min(440px, calc(100vw - 24px))",
            border: "1px solid #CBD5E1",
            borderTop: "4px solid #0058C2",
            borderRadius: "12px",
            boxShadow: "0 12px 32px rgba(15,23,42,0.28)",
            padding: "18px 18px 16px",
            textAlign: "left",
            alignItems: "stretch",
            zIndex: 9999
          }}
          contentStyle={{ flex: "1 0 100%", margin: "0 0 14px" }}
          buttonWrapperClasses="tw-flex tw-gap-[10px] tw-w-full"
          buttonStyle={{
            background: "#0058C2",
            color: "#fff",
            fontSize: "15px",
            fontWeight: 600,
            borderRadius: "8px",
            border: "2px solid #0058C2",
            padding: "10px 22px",
            margin: 0,
            flex: "1 1 0",
            cursor: "pointer"
          }}
          declineButtonStyle={{
            background: "#fff",
            color: "#0F172A",
            fontSize: "15px",
            fontWeight: 600,
            borderRadius: "8px",
            border: "2px solid #94A3B8",
            padding: "10px 22px",
            margin: 0,
            flex: "1 1 0",
            cursor: "pointer"
          }}
        >
          <p style={{ margin: "0 0 6px", fontSize: "16px", fontWeight: 700 }}>Cookies e privacidade</p>
          <p style={{ margin: 0, fontSize: "14px", lineHeight: 1.5, color: "#334155" }}>
            Usamos cookies para medir o desempenho do site e dos nossos anúncios. A escolha é sua: o site funciona do mesmo jeito se você recusar.{" "}
            <Link href="/politica-de-privacidade" style={{ color: "#0058C2", textDecoration: "underline" }}>
              Política de Privacidade
            </Link>
          </p>
        </CookieConsent>
      </MotionProvider>
    </div>
  );
}
