import { Outlet } from "react-router-dom";
import AnnouncementBar from "./AnnouncementBar";
import Header from "./Header";
import Footer from "./Footer";
import FloatingWhatsApp from "../whatsapp/FloatingWhatsApp";
function MainLayout() {
  return (
    <>
      <AnnouncementBar />
      <Header />

      <main>
        <Outlet />
       
      </main>

      <Footer />
       <FloatingWhatsApp />
    </>
  );
}

export default MainLayout;