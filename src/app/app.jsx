import Footer from "@/layout/Footer";
import Navbar from "@/layout/Navbar";
import AppRouter from "@/app/routes/AppRouter";

function App() {
  return (
    <>
      <Navbar />
      <AppRouter />
      <Footer/>
    </>
  );
}

export default App;