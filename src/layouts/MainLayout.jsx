import { Outlet } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import SocialFloatingButtons from "../components/common/SocialFloatingButtons";
import DonateBanner from "../components/common/DonateBanner";

export default function MainLayout() {
  const location = useLocation();

  return (
    <div className="min-h-screen w-full overflow-x-hidden">
      <Navbar />

      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          className="w-full"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.24, ease: "easeOut" }}
        >
          <Outlet />
        </motion.main>
      </AnimatePresence>

      <Footer />
      <SocialFloatingButtons />
      {location.pathname !== "/donate" && <DonateBanner />}
    </div>
  );
}
