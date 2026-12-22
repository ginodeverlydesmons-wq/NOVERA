import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import CartProvider from "../components/CartProvider";
import CookieBanner from "../components/CookieBanner";
import SGEffects from "../components/SGEffects";
export const metadata={
 title:{default:"SG — Silver Generation",template:"%s | SG"},
 description:"Silver Generation : montres de caractère et signatures olfactives dans un univers de luxe contemporain.",
 metadataBase:new URL("https://ginodeverlydesmons-wq.github.io/NOVERA/"),
 manifest:"/NOVERA/manifest.webmanifest",
 appleWebApp:{capable:true,title:"SG",statusBarStyle:"default"},
 themeColor:"#f5f1e9"
};
export default function RootLayout({children}){return <html lang="fr"><body><CartProvider><Header/><SGEffects/><main>{children}</main><Footer/><CookieBanner/></CartProvider></body></html>}
