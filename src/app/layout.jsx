import "../index.css";
import localFont from "next/font/local";
import StructuredData from "./StructuredData";

const roslindale = localFont({
  src: "../assets/fonts/roslindale font/Roslindale-DisplayCondensedMedium-Testing.ttf",
  weight: "500",
  style: "normal",
  display: "swap",
  variable: "--font-roslindale",
});

const geist = localFont({
  src: "../assets/fonts/Geist Font/Geist-Medium.ttf",
  weight: "500",
  style: "normal",
  display: "swap",
  variable: "--font-geist",
});

const siteUrl = new URL("https://sindhstationers.com/");
const pageTitle = "Sindh Stationers | Packing Tape Supplier in Karachi";
const pageDescription =
  "Sindh Stationers supplies packing tape in Karachi, including Scotch, double-sided, masking and stretch film rolls. Ask for current prices and available sizes on WhatsApp.";

export const metadata = {
  metadataBase: siteUrl,
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: "https://sindhstationers.com/",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [{ url: "/Favicon.svg?v=2", type: "image/svg+xml" }],
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: "https://sindhstationers.com/",
    siteName: "Sindh Stationers",
    locale: "en_PK",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "Sindh Stationers packing tape supplier in Karachi, Pakistan.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: [
      {
        url: "/og-image.jpg",
        alt: "Sindh Stationers packing tape supplier in Karachi, Pakistan.",
      },
    ],
  },
  // Add verification.google here only after receiving the real Search Console token.
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${roslindale.variable} ${geist.variable}`}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){function loadGtm(){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);}
              function scheduleGtm(){if('requestIdleCallback' in w){w.requestIdleCallback(loadGtm,{timeout:2500});}
              else{w.setTimeout(loadGtm,1000);}}
              if(d.readyState==='complete'){scheduleGtm();}else{w.addEventListener('load',scheduleGtm,{once:true});}
              })(window,document,'script','dataLayer','GTM-KLM5LM6K');`,
          }}
        />
      </head>
      <body>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-KLM5LM6K"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <StructuredData />
        {children}
      </body>
    </html>
  );
}
