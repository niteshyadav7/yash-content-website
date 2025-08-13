"use client";
import React, { useEffect, useState } from "react";
import QRCode from "react-qr-code";
import { toast } from "react-toastify";
import { saveAs } from "file-saver";
import * as htmlToImage from "dom-to-image-more";
import jsPDF from "jspdf";
import copy from "copy-to-clipboard";
import { useHotkeys } from "react-hotkeys-hook";
import clsx from "clsx";
import Barcode from "react-barcode";
import { isMobile } from "react-device-detect";
import {
  FacebookShareButton,
  TwitterShareButton,
  WhatsappShareButton,
  LinkedinShareButton,
  TelegramShareButton,
  EmailShareButton,
  PinterestShareButton,
  RedditShareButton,
  ViberShareButton,
} from "react-share";
import Style from "../style/customShareModal.module.scss";
import "@fortawesome/fontawesome-free/css/all.min.css";

interface ShareModalProps {
  show: boolean;
  setShowModal: (show: boolean) => void;
  shareUrl: string;
  pageTitle: string;
}

const CustomShareModal: React.FC<ShareModalProps> = ({
  show,
  setShowModal,
  shareUrl,
  pageTitle,
}) => {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  const handleCopy = () => {
    try {
      copy(shareUrl);
      toast.success("🔗 Link copied!");
    } catch {
      toast.error("❌ Copy failed");
    }
  };

  const downloadQRCode = async () => {
    const node = document.getElementById("qr-download-target");
    if (!node) return toast.error("❌ QR element not found!");

    try {
      const dataUrl = await htmlToImage.toPng(node);
      const link = document.createElement("a");
      link.href = dataUrl;
      link.download = "qr-code.png";
      link.click();
      toast.success("✅ QR Code downloaded!");
    } catch (err) {
      console.error(err);
      toast.error("❌ Failed to download QR");
    }
  };

  const downloadTxt = () => {
    const blob = new Blob([shareUrl], { type: "text/plain;charset=utf-8" });
    saveAs(blob, "share-link.txt");
    toast.success("✅ TXT downloaded");
  };

  const downloadPDF = () => {
    const pdf = new jsPDF();
    pdf.text(`Title: ${pageTitle}`, 10, 20);
    pdf.text(`URL: ${shareUrl}`, 10, 30);
    pdf.save("share-link.pdf");
    toast.success("✅ PDF downloaded");
  };

  const printPage = () => {
    const win = window.open(shareUrl, "_blank");
    if (win) {
      win.onload = () => setTimeout(() => win.print(), 1000);
    } else {
      toast.error("❌ Could not open print window");
    }
  };

  const toggleTheme = () =>
    setTheme((prev) => (prev === "light" ? "dark" : "light"));

  useEffect(() => {
    if (show) {
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    };
  }, [show]);

  useHotkeys("esc", () => show && setShowModal(false));

  if (!show) return null;

  return (
    <div
      className={clsx(Style.overlay)}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className={clsx(Style.modal, theme === "dark" && Style.dark)}>
        <div className={Style.headerRow}>
          <button onClick={toggleTheme} className={Style.toggleTheme}>
            {theme === "dark" ? "🌞 Light" : "🌙 Dark"}
          </button>

          <div className={Style.titleSection}>
            <h2 id="modal-title" className={Style.title}>
              Share This Page
            </h2>
            <p className={Style.subtitle}>{pageTitle}</p>
          </div>

          <button
            className={Style.close}
            onClick={() => setShowModal(false)}
            aria-label="Close"
          >
            &times;
          </button>
        </div>

        <div className={Style.urlBox}>
          <input type="text" value={shareUrl} readOnly />
          <button onClick={handleCopy} aria-label="Copy Link">
            <i className="fas fa-copy" /> Copy
          </button>
        </div>

        <div className={Style.buttons}>
          <FacebookShareButton url={shareUrl} className="FacebookShareButton">
            <i className="fab fa-facebook" /> Facebook
          </FacebookShareButton>

          <TwitterShareButton url={shareUrl} className="TwitterShareButton">
            <i className="fab fa-x-twitter" /> Twitter
          </TwitterShareButton>

          <LinkedinShareButton url={shareUrl} className="LinkedinShareButton">
            <i className="fab fa-linkedin" /> LinkedIn
          </LinkedinShareButton>

          <WhatsappShareButton url={shareUrl} className="WhatsappShareButton">
            <i className="fab fa-whatsapp" /> WhatsApp
          </WhatsappShareButton>

          <TelegramShareButton url={shareUrl} className="TelegramShareButton">
            <i className="fab fa-telegram" /> Telegram
          </TelegramShareButton>

          <EmailShareButton
            url={shareUrl}
            subject={pageTitle}
            className="EmailShareButton"
          >
            <i className="fas fa-envelope" /> Email
          </EmailShareButton>

          <PinterestShareButton
            url={shareUrl}
            media="https://yourdomain.com/default-share-image.jpg"
            className="PinterestShareButton"
          >
            <i className="fab fa-pinterest" /> Pinterest
          </PinterestShareButton>

          <RedditShareButton url={shareUrl} className="RedditShareButton">
            <i className="fab fa-reddit" /> Reddit
          </RedditShareButton>
          <ViberShareButton url={shareUrl} className="ViberShareButton">
            <i className="fab fa-viber" /> Viber
          </ViberShareButton>
          {isMobile && (
            <a
              href={`sms:?body=${encodeURIComponent(shareUrl)}`}
              className={Style.SmsShareButton}
            >
              <i className="fas fa-sms" /> SMS
            </a>
          )}
        </div>

        <div className={Style.extraButtons}>
          <button onClick={downloadTxt}>
            <i className="fas fa-file-alt" /> TXT
          </button>
          <button onClick={downloadPDF}>
            <i className="fas fa-file-pdf" /> PDF
          </button>
          <button onClick={printPage}>
            <i className="fas fa-print" /> Print
          </button>
        </div>

        <div className={Style.qrBarcodeWrapper}>
          <div className={Style.qr}>
            <p>Scan QR to open</p>
            <div id="qr-download-target" className={Style.qrWrapper}>
              <QRCode value={shareUrl} size={128} />
            </div>
            <button onClick={downloadQRCode}>
              <i className="fas fa-download" /> QR
            </button>
          </div>

          <div className={Style.barcode}>
            <p>Barcode</p>
            <Barcode value={shareUrl} height={1600} width={2.5} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomShareModal;
