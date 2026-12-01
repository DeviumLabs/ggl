import Document, { Html, Head, Main, NextScript } from "next/document";

// Consent Mode v2: precisa rodar antes do GTM (carregado no _app). Visitante que já
// aceitou (cookie ggl-consent=true) começa com "granted"; os demais, com "denied".
const consentDefaultScript = `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = window.gtag || gtag;
var gglConsent = (document.cookie.match(/(?:^|; )ggl-consent=([^;]*)/) || [])[1];
var gglGranted = gglConsent === 'true' ? 'granted' : 'denied';
var gglDefault = {
  ad_storage: gglGranted,
  ad_user_data: gglGranted,
  ad_personalization: gglGranted,
  analytics_storage: gglGranted
};
if (gglConsent === undefined) gglDefault.wait_for_update = 500;
gtag('consent', 'default', gglDefault);
gtag('set', 'ads_data_redaction', gglGranted === 'denied');
gtag('set', 'url_passthrough', true);
`;

class MyDocument extends Document {
  render() {
    return (
      <Html lang="pt-BR">
        <Head>
          <script id="consent-default" dangerouslySetInnerHTML={{ __html: consentDefaultScript }} />
          <link rel="preconnect" href="https://www.googletagmanager.com" />
          <link rel="preconnect" href="https://www.google-analytics.com" />
          <link rel="preconnect" href="https://www.youtube-nocookie.com" />
          <link rel="preconnect" href="https://i.ytimg.com" />
          <link rel="icon" href="/logo.png" type="image/png" />
          <meta name="msapplication-TileColor" content="#da532c" />
          <meta name="theme-color" content="#ffffff" />
          <meta name="referrer" content="strict-origin-when-cross-origin" />
        </Head>
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}

export default MyDocument;
