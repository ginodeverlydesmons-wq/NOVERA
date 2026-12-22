"use client";
import { useEffect, useState } from "react";
import { Download, Smartphone } from "lucide-react";

export default function PWAInstallButton({ compact = false }) {
  const [promptEvent, setPromptEvent] = useState(null);
  const [installed, setInstalled] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [ios, setIos] = useState(false);

  useEffect(() => {
    const ua = window.navigator.userAgent || "";
    setIos(/iphone|ipad|ipod/i.test(ua) && !window.navigator.standalone);
    setInstalled(window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true);
    const onPrompt = event => {
      event.preventDefault();
      setPromptEvent(event);
    };
    const onInstalled = () => {
      setInstalled(true);
      setPromptEvent(null);
      setHelpOpen(false);
    };
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/NOVERA/service-worker.js", { scope: "/NOVERA/" }).catch(() => {});
    }
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  const install = async () => {
    if (promptEvent) {
      await promptEvent.prompt();
      const choice = await promptEvent.userChoice;
      if (choice?.outcome === "accepted") setInstalled(true);
      setPromptEvent(null);
      return;
    }
    setHelpOpen(value => !value);
  };

  if (installed) return compact ? null : <span className="sg-install-done">SG est installée sur cet appareil.</span>;
  return <div className="sg-install-wrap">
    <button type="button" className={compact ? "sg-install-button sg-install-compact" : "sg-install-button"} onClick={install}>
      {compact ? <Smartphone size={15}/> : <Download size={16}/>}
      <span>Installer l’application SG</span>
    </button>
    {helpOpen && <div className="sg-install-help" role="status">
      {ios
        ? <>Sur iPhone : appuyez sur <strong>Partager</strong>, puis sur <strong>Sur l’écran d’accueil</strong>.</>
        : promptEvent
          ? "Votre installation est prête."
          : <>Si l’installation automatique n’est pas proposée, ouvrez le menu de votre navigateur puis choisissez <strong>Installer l’application</strong> ou <strong>Ajouter à l’écran d’accueil</strong>.</>}
    </div>}
  </div>;
}
