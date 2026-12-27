import Script from "next/script";

/* Google Analytics 4, account "AKgroupz", property "akgroupz.in". Only visits: advertising storage stays off everywhere,
   and in Europe, the UK and Switzerland no cookies are set at all (they would need a question first).
   Loaded last, when the page is already usable. What it does is written on /privacy: keep the two in step. */
const ID = "G-8XBV9M4WCH";
const EUROPE = ["AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IE", "IT", "LV", "LT", "LU", "MT", "NL", "PL", "PT", "RO", "SK", "SI", "ES", "SE", "IS", "LI", "NO", "GB", "CH"];

const setUp = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}
gtag("consent","default",{ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied",analytics_storage:"granted"});
gtag("consent","default",{ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied",analytics_storage:"denied",region:${JSON.stringify(EUROPE)}});
gtag("js",new Date());`;

export function Analytics() {
  // Only on the real website, so that work on a laptop and previews don't count as visits.
  return (
    <Script id="analytics" strategy="lazyOnload">
      {`if(/(^|\\.)akgroupz\\.in$/.test(location.hostname)){${setUp}var s=document.createElement("script");s.async=true;s.src="https://www.googletagmanager.com/gtm.js?id=${ID}";document.head.appendChild(s)}`}
    </Script>
  );
}
