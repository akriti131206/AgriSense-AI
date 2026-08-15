import { NavLink } from "react-router-dom";
import { GiSprout } from "react-icons/gi";
import {
  FiGrid, FiCamera, FiDroplet, FiMessageSquare, FiTrendingUp,
  FiShoppingBag, FiCloud, FiBarChart2, FiUser, FiSettings, FiChevronsLeft, FiChevronsRight,
  FiPackage, FiPercent,
} from "react-icons/fi";

const NAV_GROUPS = [
  {
    label: "Overview",
    items: [
      { to: "/dashboard/farmer", label: "Farmer Dashboard", icon: FiGrid },
      { to: "/dashboard/buyer", label: "Buyer Dashboard", icon: FiShoppingBag },
      { to: "/dashboard/admin", label: "Admin Dashboard", icon: FiBarChart2 },
    ],
  },
  {
    label: "AI Tools",
    items: [
      { to: "/disease-detection", label: "Disease Detection", icon: FiCamera },
      { to: "/irrigation-advisor", label: "Irrigation Advisor", icon: FiDroplet },
      { to: "/farm-assistant", label: "Farm Assistant", icon: FiMessageSquare },
      { to: "/yield-prediction", label: "Yield Prediction", icon: FiTrendingUp },
    ],
  },
  {
    label: "Calculators",
    items: [
      { to: "/seed-calculator", label: "Seed Calculator", icon: FiPackage },
      { to: "/water-calculator", label: "Water Calculator", icon: FiDroplet },
      { to: "/cost-estimator", label: "Cost Estimator", icon: FiPercent },
    ],
  },
  {
    label: "Market & Insights",
    items: [
      { to: "/marketplace", label: "Marketplace", icon: FiShoppingBag },
      { to: "/weather", label: "Weather", icon: FiCloud },
      { to: "/analytics", label: "Analytics", icon: FiBarChart2 },
    ],
  },
  {
    label: "Account",
    items: [
      { to: "/profile", label: "Profile", icon: FiUser },
      { to: "/settings", label: "Settings", icon: FiSettings },
    ],
  },
];

export default function Sidebar({ collapsed, setCollapsed, mobileOpen, setMobileOpen }) {
  return (
    <>
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="dashboard-overlay d-lg-none"
        />
      )}
      <aside
        className={`dashboard-sidebar scrollbar-thin ${mobileOpen ? "mobile-open" : ""}`}
        style={{ "--sidebar-w": collapsed ? "80px" : "260px", padding: "1.2rem 0.9rem", display: "flex", flexDirection: "column" }}
      >
        <div className="d-flex align-items-center justify-content-between mb-4 px-1">
          <div className="d-flex align-items-center gap-2">
            <span className="d-flex align-items-center justify-content-center flex-shrink-0" style={{ width: 36, height: 36, borderRadius: 10, background: "var(--clr-primary)" }}>
              <GiSprout color="#fff" size={18} />
            </span>
            {!collapsed && <span className="font-display fw-bold">AgriSense</span>}
          </div>
          <button
            className="d-none d-lg-flex"
            onClick={() => setCollapsed((c) => !c)}
            style={{ background: "none", border: "none", padding: 4 }}
            aria-label="Toggle sidebar"
          >
            {collapsed ? <FiChevronsRight size={18} /> : <FiChevronsLeft size={18} />}
          </button>
          <button
            className="d-lg-none"
            onClick={() => setMobileOpen(false)}
            style={{ background: "none", border: "none", padding: 4 }}
            aria-label="Close menu"
          >
            <FiChevronsLeft size={18} />
          </button>
        </div>

        <nav className="d-flex flex-column gap-4 flex-grow-1">
          {NAV_GROUPS.map((group) => (
            <div key={group.label}>
              {!collapsed && (
                <div className="section-eyebrow px-2 mb-2" style={{ fontSize: "0.65rem" }}>{group.label}</div>
              )}
              <div className="d-flex flex-column gap-1">
                {group.items.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) => "d-flex align-items-center gap-2 px-2 py-2"}
                    style={({ isActive }) => ({
                      borderRadius: 12,
                      fontSize: "0.87rem",
                      fontWeight: 500,
                      color: isActive ? "var(--clr-primary-dark)" : "var(--clr-ink-soft)",
                      background: isActive ? "rgba(46,125,50,0.1)" : "transparent",
                    })}
                    title={item.label}
                  >
                    <item.icon size={17} style={{ flexShrink: 0 }} />
                    {!collapsed && <span>{item.label}</span>}
                  </NavLink>
                ))}
              </div>
            </div>
          ))}
        </nav>
      </aside>
    </>
  );
}
