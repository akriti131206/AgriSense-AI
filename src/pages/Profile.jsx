import { FiMail, FiPhone, FiMapPin, FiCalendar, FiEdit2 } from "react-icons/fi";
import Card from "../components/Card";
import Button from "../components/Button";
import StatCard from "../components/StatCard";
import { GiWheat, GiFarmTractor } from "react-icons/gi";
import { FiCamera as FiCam } from "react-icons/fi";
import { useAuth } from "../context/AuthContext";
import users from "../data/users.json";

export default function Profile() {
  const { user } = useAuth();
  const profile = user || users[0];

  return (
    <div>
      <div className="mb-4">
        <h2 className="font-display mb-1" style={{ fontSize: "1.6rem", fontWeight: 700 }}>Your Profile</h2>
        <p className="text-soft mb-0" style={{ fontSize: "0.9rem" }}>Manage your personal and farm information.</p>
      </div>

      <div className="row g-4">
        <div className="col-lg-4">
          <Card className="text-center">
            <div
              className="d-flex align-items-center justify-content-center mx-auto font-mono"
              style={{ width: 84, height: 84, borderRadius: "50%", background: "var(--clr-primary)", color: "#fff", fontSize: "1.8rem", fontWeight: 700 }}
            >
              {profile.avatar}
            </div>
            <h5 className="mt-3 mb-0" style={{ fontWeight: 700 }}>{profile.name}</h5>
            <div className="text-soft" style={{ fontSize: "0.85rem", textTransform: "capitalize" }}>{profile.role}</div>
            <Button variant="ghost" icon={FiEdit2} className="mt-3 justify-content-center w-100">Edit Profile</Button>

            <div className="text-start mt-4 d-flex flex-column gap-3">
              <div className="d-flex align-items-center gap-2" style={{ fontSize: "0.87rem" }}><FiMail color="var(--clr-primary)" /> {profile.email}</div>
              <div className="d-flex align-items-center gap-2" style={{ fontSize: "0.87rem" }}><FiPhone color="var(--clr-primary)" /> {profile.phone}</div>
              <div className="d-flex align-items-center gap-2" style={{ fontSize: "0.87rem" }}><FiMapPin color="var(--clr-primary)" /> {profile.location}</div>
              <div className="d-flex align-items-center gap-2" style={{ fontSize: "0.87rem" }}><FiCalendar color="var(--clr-primary)" /> Joined {profile.joined}</div>
            </div>
          </Card>
        </div>

        <div className="col-lg-8">
          <div className="row g-3 mb-3">
            <div className="col-6 col-md-4"><StatCard icon={GiWheat} label="Active Crops" value={5} /></div>
            <div className="col-6 col-md-4"><StatCard icon={FiCam} label="Scans Done" value={12} accent="accent" /></div>
            <div className="col-6 col-md-4"><StatCard icon={GiFarmTractor} label="Total Area (ac)" value={21.6} decimals={1} /></div>
          </div>
          <Card>
            <h6 style={{ fontWeight: 700 }} className="mb-3">Farm Details</h6>
            <div className="row g-3">
              <div className="col-md-6">
                <label className="text-soft d-block mb-1" style={{ fontSize: "0.8rem" }}>Farm Name</label>
                <input defaultValue="Kumar Family Farm" style={{ width: "100%", padding: "0.55rem 0.8rem", borderRadius: 10, border: "1.5px solid var(--clr-border)" }} />
              </div>
              <div className="col-md-6">
                <label className="text-soft d-block mb-1" style={{ fontSize: "0.8rem" }}>Primary Crop</label>
                <input defaultValue="Wheat" style={{ width: "100%", padding: "0.55rem 0.8rem", borderRadius: 10, border: "1.5px solid var(--clr-border)" }} />
              </div>
              <div className="col-md-6">
                <label className="text-soft d-block mb-1" style={{ fontSize: "0.8rem" }}>Total Land (acres)</label>
                <input defaultValue="21.6" style={{ width: "100%", padding: "0.55rem 0.8rem", borderRadius: 10, border: "1.5px solid var(--clr-border)" }} />
              </div>
              <div className="col-md-6">
                <label className="text-soft d-block mb-1" style={{ fontSize: "0.8rem" }}>Irrigation Type</label>
                <input defaultValue="Drip + Canal" style={{ width: "100%", padding: "0.55rem 0.8rem", borderRadius: 10, border: "1.5px solid var(--clr-border)" }} />
              </div>
            </div>
            <Button variant="primary" className="mt-3">Save Changes</Button>
          </Card>
        </div>
      </div>
    </div>
  );
}
