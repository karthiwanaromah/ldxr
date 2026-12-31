import "./globals.css";
import "./motion.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import MotionScripts from "../components/MotionScripts";
import MotionRoot from "../components/MotionRoot";
import { siteMetadata, structuredData } from "../lib/seo";

export const metadata = siteMetadata;

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f8f7f5",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div id="top" className="page-top" aria-hidden="true" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <MotionScripts />
        <MotionRoot>
          {children}
          <Footer />
        </MotionRoot>
      </body>
    </html>
  );
}
