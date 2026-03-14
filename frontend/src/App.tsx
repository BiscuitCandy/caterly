import { BrowserRouter, Routes, Route } from "react-router-dom";
import CaterlyLanding from "./CaterlyLanding";
import SignIn from "./pages/SignIn";
import GetStarted from "./pages/GetStarted";
import BecomeVendor from "./pages/BecomeVendor";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<CaterlyLanding />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/get-started" element={<GetStarted />} />
        <Route path="/become-vendor" element={<BecomeVendor />} />
      </Routes>
    </BrowserRouter>
  );
}