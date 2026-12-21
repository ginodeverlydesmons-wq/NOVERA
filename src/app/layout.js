import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import CartProvider from "../components/CartProvider";
import CookieBanner from "../components/CookieBanner";

export const metadata = {
  title: { default: "SG — Silver Generation", template: "%s | SG" },
  description: "Silver Generation : mode, parfums, montres et accessoires sélectionnés avec soin.",
  metadataBase: new URL("https://ginodeverlydesmons-wq.github.io/NOVERA/")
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
