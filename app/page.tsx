"use client";

import { useState } from "react";
import Sidebar from "../components/Sidebar";

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  async function runFlow() {
    if (!prompt) return;

    setLoading(true);

    const res = await fetch("/api/run", {
      method: "POST",
      body: JSON.stringify({ prompt }),
    });

    const data = await res.json();
    setResult(data.output);

    setLoading(false);
  }

  return (
    <div className="min-h-screen flex flex-col">

      <div className="flex justify-between items-center px-8 py-6">
        <div className="font-semibold text-lg">mushee.xyz</div>

        <div className="flex gap-6 text-sm opacity-80">
          <span>Product</span>
          <span>Solutions</span>
          <span>Pricing</span>
        </div>

        <div className="text-sm opacity-60">Sign in (coming soon)</div>
      </div>

      <div className="flex flex-1">

        <Sidebar />

        <div className="flex-1 flex flex-col items-center justify-center px-6">

          <h1 className="text-4xl font-semibold mb-6 text-center max-w-xl">
            Run AI flows that deliver real outcomes
          </h1>

          <div className="w-full max-w-2xl bg-white/5 border border-white/10 rounded-2xl p-5">

            <textarea
              className="w-full bg-transparent outline-none resize-none text-sm"
              placeholder="Draft a grant, write an email..."
              rows={4}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
            />

            <div className="flex justify-between mt-4">
              <span className="text-xs opacity-60">0.001 USDC</span>

              <button
                onClick={runFlow}
                className="bg-purple-600 px-4 py-2 rounded"
              >
                {loading ? "Running..." : "Run Flow"}
              </button>
            </div>
          </div>

          {result && (
            <div className="mt-6 w-full max-w-2xl bg-white/5 p-4 rounded">
              {result}
            </div>
          )}

        </div>
      </div>

      <div className="py-10 text-center opacity-50 text-sm">
        Gitcoin · ChainGPT · Yellow · Basecamp · Victus Capital
      </div>

    </div>
  );
}