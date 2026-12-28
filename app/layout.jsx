import "./globals.css";

export const metadata = {
  title: "LDXR — Unity & Web Development Studio",
  description: "LDXR develops interactive Unity applications and bespoke websites, from first prototype to launch."
};

export default function Layout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
