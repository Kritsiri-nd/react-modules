import "./App.css";
import { Header } from "./components/components";
import { MainContent } from "./components/components";
import { ProductSection } from "./components/components";
import { Footer } from "./components/components";
import { FAQ } from "./components/components";



function App() {
  return (
    <div>
      <Header />
      <MainContent />
      <ProductSection />
      <FAQ />
      <Footer />
    </div>
  );
}

export default App;
