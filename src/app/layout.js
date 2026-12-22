import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import CartProvider from "../components/CartProvider";
import CookieBanner from "../components/CookieBanner";

export const metadata = {
  title: { default: "SG — Silver Generation", template: "%s | SG" },
  description: "Silver Generation : maison horlogère indépendante, montres de caractère et signatures olfactives.",
  metadataBase: new URL("https://ginodeverlydesmons-wq.github.io/NOVERA/"),
  manifest: "/NOVERA/manifest.webmanifest",
  appleWebApp: { capable: true, title: "SG", statusBarStyle: "black-translucent" },
  themeColor: "#090909"
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>
        <CartProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <CookieBanner />
        </CartProvider>
      </body>
    </html>
  );
}
