import "./App.css";
import { Navbar } from "./components/ui/navbar";
import { Footer } from "./components/ui/footer";
import { ProcedureStatusCards } from "./components/dashboard/status-cards";

function App() {
  return (
    <>
      <Navbar />
      <ProcedureStatusCards />
      <Footer />
    </>
  );
}

export default App;
