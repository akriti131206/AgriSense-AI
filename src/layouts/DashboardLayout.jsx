import { useState } from "react";
import { Outlet } from "react-router-dom";
import { FiMenu, FiBell, FiSearch } from "react-icons/fi";
import Sidebar from "../components/Sidebar";
import { useAuth } from "../context/AuthContext";

export default function DashboardLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user } = useAuth();

  return (
    <div className="dashboard-shell" style={{ background: "var(--clr-bg)" }}>
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />
      <div className="dashboard-main">
        <header
          className="d-flex align-items-center justify-content-between px-3 px-lg-4"
          style={{ height: 68, background: "#fff", borderBottom: "1px solid var(--clr-border)", position: "sticky", top: 0, zIndex: 800 }}
        >
          <div className="d-flex align-items-center gap-3">
            <button className="d-lg-none" onClick={() => setMobileOpen(true)} style={{ background: "none", border: "none" }}>
              <FiMenu size={22} />
            </button>
            <div className="d-none d-md-flex align-items-center" style={{ position: "relative" }}>
              <FiSearch size={15} style={{ position: "absolute", left: 12, color: "var(--clr-ink-soft)" }} />
              <input
                placeholder="Search crops, reports, orders…"
                style={{ paddingLeft: 34, paddingRight: 12, height: 38, borderRadius: 10, border: "1px solid var(--clr-border)", fontSize: "0.85rem", width: 260 }}
              />
            </div>
          </div>
          <div className="d-flex align-items-center gap-3">
            <button style={{ background: "none", border: "none", position: "relative" }} aria-label="Notifications">
              <FiBell size={19} />
              <span style={{ position: "absolute", top: -2, right: -2, width: 8, height: 8, borderRadius: "50%", background: "var(--clr-accent-dark)" }} />
            </button>
            <div className="d-flex align-items-center gap-2">
              <div
                className="d-flex align-items-center justify-content-center font-mono"
                style={{ width: 34, height: 34, borderRadius: "50%", background: "var(--clr-primary)", color: "#fff", fontSize: "0.8rem", fontWeight: 700 }}
              >
                {user?.avatar || "R"}
              </div>
              <span className="d-none d-md-inline" style={{ fontSize: "0.85rem", fontWeight: 600 }}>{user?.name || "Ravi Kumar"}</span>
            </div>
          </div>
        </header>
        <div className="p-3 p-lg-4">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
