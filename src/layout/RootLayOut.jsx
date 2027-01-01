import { Outlet } from "react-router-dom";
import TopBar from "../component/TopBar";
import Header from "../component/Header";
import Footer from "../component/Footer";
function RootLayOut() {
  return (
    <>
      <TopBar/>
      <Header/>
      <main className="min-h-screen">
        <Outlet />
      </main>
      
      <Footer/>
    </>
  );
}

export default RootLayOut;
