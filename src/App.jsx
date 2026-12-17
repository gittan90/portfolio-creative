import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Work from "./components/Work";
import About from "./components/About";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="mx-auto max-w-[1440px] bg-white">
      <Navbar />
      <main>
        <Hero />
        <Work />
        <About />
      </main>
      <Footer />
    </div>
  );
}
