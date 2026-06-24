import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Partner from "./components/Partner";
function App() {
  return (
    <>
    <div className="bg-gray-100 ">
<Navbar />
      <Hero />

      <footer>
        <Partner />
      </footer>
    </div>
      
    </>
  );
}
export default App;