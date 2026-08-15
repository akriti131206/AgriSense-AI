import { lazy, Suspense } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import DashboardLayout from "../layouts/DashboardLayout";
import { Loader } from "../components/States";

const Landing = lazy(() => import("../pages/Landing"));
const Login = lazy(() => import("../pages/Login"));
const Register = lazy(() => import("../pages/Register"));
const FarmerDashboard = lazy(() => import("../pages/FarmerDashboard"));
const BuyerDashboard = lazy(() => import("../pages/BuyerDashboard"));
const AdminDashboard = lazy(() => import("../pages/AdminDashboard"));
const DiseaseDetection = lazy(() => import("../pages/DiseaseDetection"));
const IrrigationAdvisor = lazy(() => import("../pages/IrrigationAdvisor"));
const FarmAssistant = lazy(() => import("../pages/FarmAssistant"));
const YieldPrediction = lazy(() => import("../pages/YieldPrediction"));
const SeedCalculator = lazy(() => import("../pages/SeedCalculator"));
const WaterCalculator = lazy(() => import("../pages/WaterCalculator"));
const CostEstimator = lazy(() => import("../pages/CostEstimator"));
const Marketplace = lazy(() => import("../pages/Marketplace"));
const ProductDetails = lazy(() => import("../pages/ProductDetails"));
const WeatherDashboard = lazy(() => import("../pages/WeatherDashboard"));
const AnalyticsDashboard = lazy(() => import("../pages/AnalyticsDashboard"));
const Profile = lazy(() => import("../pages/Profile"));
const Settings = lazy(() => import("../pages/Settings"));
const NotFound = lazy(() => import("../pages/NotFound"));

function withSuspense(Component) {
  return (
    <Suspense fallback={<div className="py-5"><Loader /></div>}>
      <Component />
    </Suspense>
  );
}

// Placeholder for protected routes — in a real app this would check auth
// state and redirect to /login if the user isn't authenticated.
function ProtectedRoute({ children }) {
  return children;
}

export const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      { path: "/", element: withSuspense(Landing) },
      { path: "/login", element: withSuspense(Login) },
      { path: "/register", element: withSuspense(Register) },
      { path: "/marketplace", element: withSuspense(Marketplace) },
      { path: "/marketplace/:id", element: withSuspense(ProductDetails) },
    ],
  },
  {
    element: <ProtectedRoute><DashboardLayout /></ProtectedRoute>,
    children: [
      { path: "/dashboard/farmer", element: withSuspense(FarmerDashboard) },
      { path: "/dashboard/buyer", element: withSuspense(BuyerDashboard) },
      { path: "/dashboard/admin", element: withSuspense(AdminDashboard) },
      { path: "/disease-detection", element: withSuspense(DiseaseDetection) },
      { path: "/irrigation-advisor", element: withSuspense(IrrigationAdvisor) },
      { path: "/farm-assistant", element: withSuspense(FarmAssistant) },
      { path: "/yield-prediction", element: withSuspense(YieldPrediction) },
      { path: "/seed-calculator", element: withSuspense(SeedCalculator) },
      { path: "/water-calculator", element: withSuspense(WaterCalculator) },
      { path: "/cost-estimator", element: withSuspense(CostEstimator) },
      { path: "/weather", element: withSuspense(WeatherDashboard) },
      { path: "/analytics", element: withSuspense(AnalyticsDashboard) },
      { path: "/profile", element: withSuspense(Profile) },
      { path: "/settings", element: withSuspense(Settings) },
    ],
  },
  { path: "*", element: withSuspense(NotFound) },
]);

export default function AppRoutes() {
  return <RouterProvider router={router} />;
}
