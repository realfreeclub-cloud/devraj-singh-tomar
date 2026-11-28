"use client";

import React, { useState, useEffect } from "react";
import { KeyRound, Copy, Check, RefreshCw, ShieldCheck, Hash } from "lucide-react";

export default function CryptoHasherTool() {
  const [input, setInput] = useState("Hello Devraj");
  const [sha256, setSha256] = useState("");
  const [sha512, setSha512] = useState("");
  const [base64, setBase64] = useState("");
  const [hex, setHex] = useState("");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Secure Token Generator State
  const [tokenLength, setTokenLength] = useState(32);
  const [includeSymbols, setIncludeSymbols] = useState(true);
  const [generatedToken, setGeneratedToken] = useState("");

  const computeHashes = async (text: string) => {
    if (!text) {
      setSha256("");
      setSha512("");
      setBase64("");
      setHex("");
      return;
    }

    try {
      const encoder = new TextEncoder();
      const data = encoder.encode(text);

      // SHA-256
      const hash256Buffer = await crypto.subtle.digest("SHA-256", data);
      const hash256Array = Array.from(new Uint8Array(hash256Buffer));
      const hash256Hex = hash256Array.map((b) => b.toString(16).padStart(2, "0")).join("");
      setSha256(hash256Hex);

      // SHA-512
      const hash512Buffer = await crypto.subtle.digest("SHA-512", data);
      const hash512Array = Array.from(new Uint8Array(hash512Buffer));
      const hash512Hex = hash512Array.map((b) => b.toString(16).padStart(2, "0")).join("");
      setSha512(hash512Hex);

      // Base64 & Hex
      setBase64(btoa(unescape(encodeURIComponent(text))));
      setHex(Array.from(data).map((b) => b.toString(16).padStart(2, "0")).join(""));
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    computeHashes(input);
  }, [input]);

  const generateRandomToken = () => {
    let chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    if (includeSymbols) chars += "!@#$%^&*()_+-=[]{}|;:,.<>?";
    const array = new Uint32Array(tokenLength);
    crypto.getRandomValues(array);
    let result = "";
    for (let i = 0; i < tokenLength; i++) {
      result += chars[array[i] % chars.length];
    }
    setGeneratedToken(result);
  };

  useEffect(() => {
    generateRandomToken();
  }, [tokenLength, includeSymbols]);

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1800);
  };

  return (
    <div className="space-y-6">
      {/* SECTION 1: HASH CALCULATOR */}
      <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
        <div className="flex items-center gap-2">
          <Hash className="w-5 h-5 text-amber-400" />
          <h3 className="text-base font-bold text-white">Client-Side Cryptographic Hasher</h3>
        </div>
        <p className="text-xs text-slate-400">
          Compute zero-leakage cryptographic digests locally in your browser via the Web Cryptography API.
        </p>

        <div>
          <label className="text-xs font-semibold text-slate-300 block mb-1">Raw Input String:</label>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type any plain text or secret to hash..."
            className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-amber-500 font-mono"
          />
        </div>

        <div className="space-y-3 pt-2">
          {/* SHA-256 */}
          <div>
            <div className="flex justify-between items-center text-xs mb-1">
              <span className="font-bold text-amber-400">SHA-256 (256-bit Hex)</span>
              <button
                onClick={() => handleCopy(sha256, "sha256")}
                className="text-[11px] text-slate-400 hover:text-white flex items-center gap-1"
              >
                {copiedKey === "sha256" ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                <span>{copiedKey === "sha256" ? "Copied" : "Copy"}</span>
              </button>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-slate-300 break-all select-all">
              {sha256 || "—"}
            </div>
          </div>

          {/* SHA-512 */}
          <div>
            <div className="flex justify-between items-center text-xs mb-1">
              <span className="font-bold text-amber-400">SHA-512 (512-bit Hex)</span>
              <button
                onClick={() => handleCopy(sha512, "sha512")}
                className="text-[11px] text-slate-400 hover:text-white flex items-center gap-1"
              >
                {copiedKey === "sha512" ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                <span>{copiedKey === "sha512" ? "Copied" : "Copy"}</span>
              </button>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-slate-300 break-all select-all max-h-20 overflow-y-auto">
              {sha512 || "—"}
            </div>
          </div>

          {/* Base64 & Hex */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <div className="flex justify-between items-center text-xs mb-1">
                <span className="font-bold text-slate-300">Base64 Encoded</span>
                <button
                  onClick={() => handleCopy(base64, "b64")}
                  className="text-[11px] text-slate-400 hover:text-white flex items-center gap-1"
                >
                  {copiedKey === "b64" ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedKey === "b64" ? "Copied" : "Copy"}</span>
                </button>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-slate-300 break-all select-all truncate">
                {base64 || "—"}
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center text-xs mb-1">
                <span className="font-bold text-slate-300">Hex Representation</span>
                <button
                  onClick={() => handleCopy(hex, "hex")}
                  className="text-[11px] text-slate-400 hover:text-white flex items-center gap-1"
                >
                  {copiedKey === "hex" ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedKey === "hex" ? "Copied" : "Copy"}</span>
                </button>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-slate-300 break-all select-all truncate">
                {hex || "—"}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 2: CRYPTOGRAPHICALLY SECURE KEY GENERATOR */}
      <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <KeyRound className="w-5 h-5 text-emerald-400" />
            <h3 className="text-base font-bold text-white">Cryptographically Secure Token Generator</h3>
          </div>
          <button
            onClick={generateRandomToken}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
            title="Generate New Secret"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-300">
          <div className="flex items-center gap-2">
            <span>Length:</span>
            <input
              type="number"
              min={12}
              max={128}
              value={tokenLength}
              onChange={(e) => setTokenLength(parseInt(e.target.value) || 32)}
              className="w-16 px-2 py-1 rounded-lg bg-slate-950 border border-slate-800 text-white font-mono text-center"
            />
          </div>

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={includeSymbols}
              onChange={(e) => setIncludeSymbols(e.target.checked)}
              className="w-4 h-4 rounded border-slate-800 text-amber-500"
            />
            <span>Include Special Symbols (!@#$%)</span>
          </label>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex-1 p-3 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs sm:text-sm text-emerald-400 break-all select-all">
            {generatedToken}
          </div>
          <button
            onClick={() => handleCopy(generatedToken, "token")}
            className="px-4 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition-colors shrink-0 flex items-center gap-1.5"
          >
            {copiedKey === "token" ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span>{copiedKey === "token" ? "Copied" : "Copy Secret"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
