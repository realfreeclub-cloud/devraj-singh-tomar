"use client";

import React, { useState, useEffect } from "react";
import QRCode from "qrcode";
import { QrCode, Download, Copy, Check, Sparkles, RefreshCw, Smartphone, CreditCard, Link as LinkIcon, User } from "lucide-react";

export default function QrCodeStudioTool() {
  const [preset, setPreset] = useState<"url" | "upi" | "vcard" | "text">("url");
  const [rawText, setRawText] = useState("https://devrajsinghtomar.com");
  const [upiVpa, setUpiVpa] = useState("devraj@upi");
  const [upiName, setUpiName] = useState("Devraj Singh Tomar");
  const [upiAmount, setUpiAmount] = useState("");
  const [vcardName, setVcardName] = useState("Devraj Singh Tomar");
  const [vcardPhone, setVcardPhone] = useState("+91 79051 43051");
  const [vcardEmail, setVcardEmail] = useState("devraj@tecxontechnology.com");

  const [fgColor, setFgColor] = useState("#000000");
  const [bgColor, setBgColor] = useState("#ffffff");
  const [qrDataUrl, setQrDataUrl] = useState("");
  const [copied, setCopied] = useState(false);

  // Compute active payload based on preset
  const computedPayload = () => {
    if (preset === "url" || preset === "text") {
      return rawText;
    }
    if (preset === "upi") {
      let upi = `upi://pay?pa=${encodeURIComponent(upiVpa)}&pn=${encodeURIComponent(upiName)}&cu=INR`;
      if (upiAmount) upi += `&am=${encodeURIComponent(upiAmount)}`;
      return upi;
    }
    if (preset === "vcard") {
      return `BEGIN:VCARD\nVERSION:3.0\nFN:${vcardName}\nTEL:${vcardPhone}\nEMAIL:${vcardEmail}\nEND:VCARD`;
    }
    return rawText;
  };

  useEffect(() => {
    const payload = computedPayload();
    if (!payload) {
      setQrDataUrl("");
      return;
    }

    QRCode.toDataURL(payload, {
      width: 400,
      margin: 2,
      color: {
        dark: fgColor,
        light: bgColor,
      },
      errorCorrectionLevel: "M",
    })
      .then((url) => setQrDataUrl(url))
      .catch((err) => console.error("QR Error", err));
  }, [preset, rawText, upiVpa, upiName, upiAmount, vcardName, vcardPhone, vcardEmail, fgColor, bgColor]);

  const handleDownload = () => {
    if (!qrDataUrl) return;
    const link = document.createElement("a");
    link.download = `qrcode-${Date.now()}.png`;
    link.href = qrDataUrl;
    link.click();
  };

  const handleCopy = () => {
    if (!qrDataUrl) return;
    navigator.clipboard.writeText(computedPayload());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* LEFT: CONTROLS & PRESETS (7 COLS) */}
      <div className="lg:col-span-7 space-y-6">
        <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-5">
          <div className="flex items-center gap-2">
            <QrCode className="w-5 h-5 text-amber-400" />
            <h3 className="text-base font-bold text-white">Dynamic High-Resolution QR Studio</h3>
          </div>

          {/* Preset Buttons */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {[
              { id: "url", label: "Website URL", icon: LinkIcon },
              { id: "upi", label: "UPI Payment", icon: CreditCard },
              { id: "vcard", label: "vCard Contact", icon: User },
              { id: "text", label: "Plain Text", icon: Smartphone },
            ].map((p) => {
              const Icon = p.icon;
              const isSelected = preset === p.id;
              return (
                <button
                  key={p.id}
                  onClick={() => {
                    setPreset(p.id as any);
                    if (p.id === "url") setRawText("https://devrajsinghtomar.com");
                  }}
                  className={`p-2.5 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                    isSelected
                      ? "bg-amber-500 text-slate-950 border-amber-500 font-bold"
                      : "bg-slate-950 border-slate-800 text-slate-300 hover:text-white"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{p.label}</span>
                </button>
              );
            })}
          </div>

          {/* Dynamic Inputs according to preset */}
          {preset === "url" && (
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">Target Website URL:</label>
              <input
                type="url"
                value={rawText}
                onChange={(e) => setRawText(e.target.value)}
                placeholder="https://example.com"
                className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-amber-500 font-mono"
              />
            </div>
          )}

          {preset === "upi" && (
            <div className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">UPI VPA (ID) *:</label>
                <input
                  type="text"
                  value={upiVpa}
                  onChange={(e) => setUpiVpa(e.target.value)}
                  placeholder="name@okhdfcbank"
                  className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-amber-500 font-mono"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Payee Name:</label>
                  <input
                    type="text"
                    value={upiName}
                    onChange={(e) => setUpiName(e.target.value)}
                    placeholder="Merchant / Personal Name"
                    className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Amount INR (Optional):</label>
                  <input
                    type="number"
                    value={upiAmount}
                    onChange={(e) => setUpiAmount(e.target.value)}
                    placeholder="e.g. 500"
                    className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-amber-500 font-mono"
                  />
                </div>
              </div>
            </div>
          )}

          {preset === "vcard" && (
            <div className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Full Name:</label>
                <input
                  type="text"
                  value={vcardName}
                  onChange={(e) => setVcardName(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-amber-500"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Phone Number:</label>
                  <input
                    type="tel"
                    value={vcardPhone}
                    onChange={(e) => setVcardPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-amber-500 font-mono"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Email Address:</label>
                  <input
                    type="email"
                    value={vcardEmail}
                    onChange={(e) => setVcardEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>
            </div>
          )}

          {preset === "text" && (
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">Raw Text Payload:</label>
              <textarea
                rows={3}
                value={rawText}
                onChange={(e) => setRawText(e.target.value)}
                placeholder="Type any arbitrary string, WiFi credentials, or serial code..."
                className="w-full p-3 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-amber-500 font-mono"
              />
            </div>
          )}

          {/* Color Customization */}
          <div className="pt-2 border-t border-slate-800 flex items-center gap-6 text-xs text-slate-300">
            <div className="flex items-center gap-2">
              <span>QR Color:</span>
              <input
                type="color"
                value={fgColor}
                onChange={(e) => setFgColor(e.target.value)}
                className="w-8 h-8 rounded border border-slate-700 bg-transparent cursor-pointer"
              />
            </div>
            <div className="flex items-center gap-2">
              <span>Background:</span>
              <input
                type="color"
                value={bgColor}
                onChange={(e) => setBgColor(e.target.value)}
                className="w-8 h-8 rounded border border-slate-700 bg-transparent cursor-pointer"
              />
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT: QR PREVIEW & DOWNLOAD (5 COLS) */}
      <div className="lg:col-span-5 flex flex-col items-center justify-center p-6 sm:p-8 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-5 text-center">
        <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
          Live Rendered Output
        </span>

        {qrDataUrl ? (
          <div className="p-4 rounded-2xl bg-white shadow-xl max-w-[280px]">
            <img src={qrDataUrl} alt="Rendered QR Code" className="w-full h-auto rounded" />
          </div>
        ) : (
          <div className="w-64 h-64 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-center text-slate-500 text-xs">
            Generating code...
          </div>
        )}

        <div className="w-full space-y-2">
          <button
            onClick={handleDownload}
            disabled={!qrDataUrl}
            className="w-full py-3 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all shadow-md disabled:opacity-50"
          >
            <Download className="w-4 h-4" />
            <span>Download High-Res PNG</span>
          </button>

          <button
            onClick={handleCopy}
            className="w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs flex items-center justify-center gap-1.5 transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? "Payload Copied!" : "Copy Payload String"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
