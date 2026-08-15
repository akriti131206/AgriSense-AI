import { useState } from "react";
import { FiBell, FiLock, FiGlobe, FiMoon, FiTrash2 } from "react-icons/fi";
import Card from "../components/Card";
import Button from "../components/Button";
import { useToast } from "../context/ToastContext";

function Toggle({ checked, onChange }) {
  return (
    <button
      onClick={() => onChange(!checked)}
      style={{
        width: 46, height: 26, borderRadius: 999, border: "none", position: "relative",
        background: checked ? "var(--clr-primary)" : "var(--clr-border)", transition: "background 0.2s",
      }}
    >
      <span
        style={{
          position: "absolute", top: 3, left: checked ? 23 : 3, width: 20, height: 20, borderRadius: "50%",
          background: "#fff", transition: "left 0.2s", boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
        }}
      />
    </button>
  );
}

function Row({ icon: Icon, title, desc, control }) {
  return (
    <div className="d-flex justify-content-between align-items-center py-3" style={{ borderBottom: "1px solid var(--clr-border)" }}>
      <div className="d-flex gap-3 align-items-start">
        <Icon size={18} color="var(--clr-primary)" style={{ marginTop: 2 }} />
        <div>
          <div style={{ fontWeight: 600, fontSize: "0.9rem" }}>{title}</div>
          <div className="text-soft" style={{ fontSize: "0.8rem" }}>{desc}</div>
        </div>
      </div>
      {control}
    </div>
  );
}

export default function Settings() {
  const [notify, setNotify] = useState(true);
  const [sms, setSms] = useState(false);
  const [dark, setDark] = useState(false);
  const [lang, setLang] = useState("English");
  const { showToast } = useToast();

  return (
    <div>
      <div className="mb-4">
        <h2 className="font-display mb-1" style={{ fontSize: "1.6rem", fontWeight: 700 }}>Settings</h2>
        <p className="text-soft mb-0" style={{ fontSize: "0.9rem" }}>Manage notifications, security, and preferences.</p>
      </div>

      <div className="row g-4">
        <div className="col-lg-8">
          <Card className="mb-3">
            <h6 style={{ fontWeight: 700 }} className="mb-2">Notifications</h6>
            <Row icon={FiBell} title="Push notifications" desc="Disease alerts, weather warnings, order updates" control={<Toggle checked={notify} onChange={setNotify} />} />
            <Row icon={FiBell} title="SMS alerts" desc="Get critical alerts via text message" control={<Toggle checked={sms} onChange={setSms} />} />
          </Card>

          <Card className="mb-3">
            <h6 style={{ fontWeight: 700 }} className="mb-2">Appearance & Language</h6>
            <Row icon={FiMoon} title="Dark mode" desc="Easier on the eyes at night (UI preview only)" control={<Toggle checked={dark} onChange={setDark} />} />
            <Row
              icon={FiGlobe}
              title="Language"
              desc="Choose your preferred language for the app"
              control={
                <select value={lang} onChange={(e) => setLang(e.target.value)} style={{ border: "1.5px solid var(--clr-border)", borderRadius: 10, padding: "0.4rem 0.7rem", fontSize: "0.85rem" }}>
                  {["English", "Hindi", "Bhojpuri", "Marathi", "Tamil", "Telugu"].map((l) => <option key={l}>{l}</option>)}
                </select>
              }
            />
          </Card>

          <Card>
            <h6 style={{ fontWeight: 700 }} className="mb-2">Security</h6>
            <Row icon={FiLock} title="Change password" desc="Last updated 3 months ago" control={<Button variant="ghost" style={{ padding: "0.4rem 1rem", fontSize: "0.82rem" }}>Update</Button>} />
            <Row icon={FiTrash2} title="Delete account" desc="Permanently remove your account and data" control={<Button variant="ghost" style={{ padding: "0.4rem 1rem", fontSize: "0.82rem", color: "var(--clr-danger)", borderColor: "var(--clr-danger)" }}>Delete</Button>} />
          </Card>

          <Button variant="primary" className="mt-3" onClick={() => showToast("Settings saved!")}>Save Preferences</Button>
        </div>
      </div>
    </div>
  );
}
