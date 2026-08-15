import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiUploadCloud, FiImage, FiCheckCircle, FiX } from "react-icons/fi";
import Card from "../components/Card";
import Button from "../components/Button";
import GrowthRing from "../components/GrowthRing";
import { Loader } from "../components/States";
import { Table } from "../components/UIKit";
import diseaseData from "../data/diseases.json";

export default function DiseaseDetection() {
  const [dragOver, setDragOver] = useState(false);
  const [preview, setPreview] = useState(null);
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState(null);
  const inputRef = useRef(null);

  const runScan = (file) => {
    if (file) setPreview(URL.createObjectURL(file));
    setResult(null);
    setScanning(true);
    setTimeout(() => {
      const pick = diseaseData.library[Math.floor(Math.random() * diseaseData.library.length)];
      setResult(pick);
      setScanning(false);
    }, 1800);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) runScan(file);
  };

  const reset = () => { setPreview(null); setResult(null); setScanning(false); };

  return (
    <div>
      <div className="mb-4">
        <h2 className="font-display mb-1" style={{ fontSize: "1.6rem", fontWeight: 700 }}>AI Crop Disease Detection</h2>
        <p className="text-soft mb-0" style={{ fontSize: "0.9rem" }}>Upload a leaf photo and get an instant diagnosis with treatment guidance.</p>
      </div>

      <div className="row g-4">
        <div className="col-lg-5">
          <Card className="h-100">
            {!preview ? (
              <div
                onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onDrop={handleDrop}
                onClick={() => inputRef.current?.click()}
                className="text-center d-flex flex-column align-items-center justify-content-center"
                style={{
                  border: `2px dashed ${dragOver ? "var(--clr-primary)" : "var(--clr-border)"}`,
                  borderRadius: 20,
                  padding: "3rem 1.5rem",
                  background: dragOver ? "rgba(46,125,50,0.05)" : "var(--clr-bg-alt)",
                  cursor: "pointer",
                  minHeight: 320,
                }}
              >
                <FiUploadCloud size={40} color="var(--clr-primary)" />
                <h6 className="mt-3" style={{ fontWeight: 700 }}>Drag & drop a leaf photo</h6>
                <p className="text-soft" style={{ fontSize: "0.85rem" }}>or click to browse — JPG, PNG up to 10MB</p>
                <input ref={inputRef} type="file" accept="image/*" hidden onChange={(e) => runScan(e.target.files?.[0])} />
              </div>
            ) : (
              <div className="position-relative">
                <img src={preview} alt="Uploaded leaf" style={{ width: "100%", borderRadius: 16, maxHeight: 320, objectFit: "cover" }} />
                <button
                  onClick={reset}
                  className="position-absolute d-flex align-items-center justify-content-center"
                  style={{ top: 10, right: 10, width: 32, height: 32, borderRadius: "50%", background: "rgba(0,0,0,0.55)", border: "none" }}
                >
                  <FiX color="#fff" size={16} />
                </button>
                {scanning && (
                  <div className="position-absolute d-flex align-items-center justify-content-center" style={{ inset: 0, background: "rgba(255,255,255,0.75)", borderRadius: 16 }}>
                    <Loader label="Analyzing leaf pattern" />
                  </div>
                )}
              </div>
            )}
            <div className="d-flex gap-2 mt-3">
              <Button variant="ghost" className="flex-fill justify-content-center" onClick={() => inputRef.current?.click()} icon={FiImage}>Choose Photo</Button>
              <input ref={inputRef} type="file" accept="image/*" hidden onChange={(e) => runScan(e.target.files?.[0])} />
            </div>
          </Card>
        </div>

        <div className="col-lg-7">
          <AnimatePresence mode="wait">
            {result ? (
              <motion.div key="result" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                <Card>
                  <div className="d-flex justify-content-between align-items-start flex-wrap gap-3">
                    <div>
                      <span className="d-flex align-items-center gap-1" style={{ color: "var(--clr-primary)", fontSize: "0.8rem", fontWeight: 700 }}>
                        <FiCheckCircle /> Detection Complete
                      </span>
                      <h3 className="font-display mt-1" style={{ fontWeight: 700 }}>{result.name}</h3>
                      <span className="text-soft" style={{ fontSize: "0.85rem" }}>Detected on {result.crop}</span>
                    </div>
                    <GrowthRing value={result.confidence} size={92} stroke={8} sublabel="confidence" />
                  </div>

                  <div className="row g-3 mt-2">
                    <div className="col-md-6">
                      <h6 className="section-eyebrow mb-2">Cause</h6>
                      <p style={{ fontSize: "0.87rem" }}>{result.cause}</p>
                      <h6 className="section-eyebrow mb-2 mt-3">Symptoms</h6>
                      <ul style={{ fontSize: "0.87rem", paddingLeft: 18 }}>
                        {result.symptoms.map((s) => <li key={s}>{s}</li>)}
                      </ul>
                    </div>
                    <div className="col-md-6">
                      <h6 className="section-eyebrow mb-2">Treatment</h6>
                      <p style={{ fontSize: "0.87rem" }}>{result.treatment}</p>
                      <h6 className="section-eyebrow mb-2 mt-3">Organic Remedies</h6>
                      <ul style={{ fontSize: "0.87rem", paddingLeft: 18 }}>
                        {result.organicRemedies.map((s) => <li key={s}>{s}</li>)}
                      </ul>
                    </div>
                    <div className="col-md-6">
                      <h6 className="section-eyebrow mb-2">Prevention</h6>
                      <ul style={{ fontSize: "0.87rem", paddingLeft: 18 }}>
                        {result.prevention.map((s) => <li key={s}>{s}</li>)}
                      </ul>
                    </div>
                    <div className="col-md-6">
                      <h6 className="section-eyebrow mb-2">Suggested Pesticides</h6>
                      <div className="d-flex flex-wrap gap-2">
                        {result.pesticides.map((p) => (
                          <span key={p} className="font-mono" style={{ fontSize: "0.75rem", background: "var(--clr-bg-alt)", padding: "0.3rem 0.7rem", borderRadius: 999 }}>{p}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ) : (
              <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <Card className="h-100 d-flex align-items-center justify-content-center text-center" style={{ minHeight: 380 }}>
                  <div>
                    <FiImage size={36} color="var(--clr-ink-soft)" />
                    <h6 className="mt-3">{scanning ? "Analyzing your photo…" : "Your diagnosis will appear here"}</h6>
                    <p className="text-soft" style={{ fontSize: "0.85rem" }}>Upload a clear photo of an affected leaf to get started.</p>
                  </div>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <h5 className="mt-5 mb-3" style={{ fontWeight: 700 }}>Detection History</h5>
      <Card>
        <Table
          columns={[
            { key: "date", label: "Date" },
            { key: "crop", label: "Crop" },
            { key: "disease", label: "Disease" },
            { key: "confidence", label: "Confidence", render: (r) => `${r.confidence}%` },
            { key: "status", label: "Status", render: (r) => (
              <span style={{ fontSize: "0.78rem", fontWeight: 600, color: r.status === "Resolved" ? "var(--clr-primary)" : r.status === "Treated" ? "var(--clr-info)" : "var(--clr-accent-dark)" }}>
                {r.status}
              </span>
            ) },
          ]}
          rows={diseaseData.history}
        />
      </Card>
    </div>
  );
}
