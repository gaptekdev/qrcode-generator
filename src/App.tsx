import React, { useState } from "react";
import { Input } from "./components/input";
import { PreviewCard } from "./components/preview-card";
import type { GeneratorFormState } from "../types";

const App: React.FC = () => {
  const [formData, setFormData] = useState<GeneratorFormState>({
    name: "",
    description: "",
    url: "",
  });

  // Track specifically what was actually "Generated" to prevent live updates while typing
  const [generatedValue, setGeneratedValue] = useState("");
  const [isGenerated, setIsGenerated] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleGenerate = () => {
    if (!formData.url && !formData.name) {
      alert("Please enter at least a Name or URL to generate a code.");
      return;
    }

    // Construct the JSON object as requested
    const jsonOutput = {
      name: formData.name || "N/A",
      description: formData.description || "N/A",
      url: formData.url || "N/A",
    };

    setGeneratedValue(JSON.stringify(jsonOutput, null, 2));
    setIsGenerated(true);
  };

  const handleReset = () => {
    setFormData({ name: "", description: "", url: "" });
    setGeneratedValue("");
    setIsGenerated(false);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-slate-100 py-6 px-6 sm:px-12 sticky top-0 z-10 backdrop-blur-md bg-white/80">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-200">
              <svg
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z"
                />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-slate-900">
                QRCode Generator
              </h1>
              <p className="text-xs text-slate-500 font-medium">
                Identity Systems Generator
              </p>
            </div>
          </div>
          <nav className="md:flex items-center gap-6">
            <a
              href="https://github.com/gaptekdev/qrcode-generator"
              target="_blank"
              className="text-sm font-medium text-indigo-600"
            >
              Source Code
            </a>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-8 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Form Column */}
          <section className="lg:col-span-7 xl:col-span-8">
            <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-xl shadow-slate-200/50 border border-slate-100">
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-slate-800 mb-2">
                  Generate QR Code
                </h2>
                <p className="text-slate-500">
                  Masukkan Data details pada form di bawah untuk menghasilkan QR
                  code.
                </p>
              </div>

              <div className="space-y-6">
                <Input
                  name="name"
                  label="Name"
                  placeholder="e.g. Dewi, Motor, Website dll"
                  value={formData.name}
                  onChange={handleInputChange}
                  helperText="Nama yang akan di encode dalam QR code"
                />

                <Input
                  name="description"
                  label="Description"
                  placeholder="e.g. Deskripsi singkat"
                  value={formData.description}
                  onChange={handleInputChange}
                  helperText="Deskripsi singkat atau job title"
                />

                <Input
                  name="url"
                  label="Target URL Link"
                  placeholder="https://example.com"
                  value={formData.url}
                  onChange={handleInputChange}
                  helperText="Link website atau profile"
                />

                <div className="pt-4 flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={handleGenerate}
                    className="flex-1 bg-indigo-600 text-white font-bold py-4 px-6 rounded-2xl hover:bg-indigo-700 active:scale-[0.98] transition-all duration-200 shadow-lg shadow-indigo-100 flex items-center justify-center gap-2"
                  >
                    Generate QR Code
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 10V3L4 14h7v7l9-11h-7z"
                      />
                    </svg>
                  </button>
                  <button
                    onClick={handleReset}
                    className="px-8 py-4 bg-slate-100 text-slate-600 font-bold rounded-2xl hover:bg-slate-200 transition-colors"
                  >
                    Reset
                  </button>
                </div>
              </div>
            </div>

            {/* Feature Highlights */}
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  title: "JSON Formatted",
                  desc: "Encodes structured data objects",
                  icon: "M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4",
                },
                {
                  title: "High Density",
                  desc: "Optimized for high-res downloads",
                  icon: "M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h14a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z",
                },
                {
                  title: "Local Privacy",
                  desc: "Codes generated in-browser",
                  icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
                },
              ].map((feature, idx) => (
                <div
                  key={idx}
                  className="flex gap-4 p-4 rounded-2xl bg-slate-100/50"
                >
                  <div className="shrink-0 w-10 h-10 rounded-xl bg-white flex items-center justify-center text-indigo-600 shadow-sm">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d={feature.icon}
                      />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 text-sm">
                      {feature.title}
                    </h4>
                    <p className="text-xs text-slate-500">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Preview Column */}
          <aside className="lg:col-span-5 xl:col-span-4 sticky top-28 space-y-6">
            <div className="flex items-center justify-between px-2 mb-2">
              <h2 className="text-sm font-bold uppercase tracking-widest text-slate-400">
                Preview
              </h2>
              {isGenerated && (
                <span className="flex items-center gap-1.5 text-xs font-bold text-emerald-500">
                  <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
                  Ready
                </span>
              )}
            </div>

            <PreviewCard
              title="QR Code"
              subtitle="Identitas Data"
              type="QR"
              isGenerated={isGenerated}
              value={generatedValue}
            />

            {isGenerated && (
              <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">
                  Encoded Data
                </h3>
                <pre className="text-[10px] bg-slate-50 p-3 rounded-lg text-slate-600 overflow-x-auto border border-slate-100">
                  {generatedValue}
                </pre>
              </div>
            )}

            <div className="bg-indigo-900 rounded-3xl p-6 text-white relative overflow-hidden shadow-2xl shadow-indigo-900/20">
              <div className="relative z-10">
                <h3 className="font-bold text-lg mb-2">Pro Tip</h3>
                <p className="text-indigo-200 text-sm leading-relaxed">
                  Ketika data QR code menjadi lebih kompleks. Aplikasi ini
                  menggunakan high-fidelity SVG rendering untuk memastikan
                  download tetap tajam.
                </p>
              </div>
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/20 rounded-full blur-3xl -mr-16 -mt-16"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full blur-2xl -ml-12 -mb-12"></div>
            </div>
          </aside>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-12 py-12 bg-white border-t border-slate-100 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2 opacity-60 grayscale">
            <img
              src="/src/assets/logo.png"
              alt="GaptekDev Logo"
              className="w-8 h-8 rounded-lg"
            />
            <span className="font-bold text-slate-900">GaptekDev</span>
          </div>
          <div className="flex gap-8 text-sm font-medium text-slate-400">
            <a
              href="https://github.com/gaptekdev/qrcode-generator"
              target="_blank"
              className="hover:text-slate-600 transition-colors"
            >
              Source Code
            </a>
            <a
              href="https://github.com/gaptekdev"
              target="_blank"
              className="hover:text-slate-600 transition-colors"
            >
              About
            </a>
          </div>
          <p className="text-xs text-slate-400 font-medium">
            © 2026 GapTekDev. QR Code Generator.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
