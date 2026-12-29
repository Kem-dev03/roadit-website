import I18nProvider from "./i18n/I18nProvider";
import ThemeProvider from "./theme/ThemeProvider";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Work from "./components/Work";
import Services from "./components/Services";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const App = () => {
  return (
    <ThemeProvider>
      <I18nProvider>
        <Navbar />
        <main>
          <Hero />
          <About />
          <Work />
          <Services />
          <Contact />
        </main>
        <Footer />
      </I18nProvider>
    </ThemeProvider>
  );
};

export default App;
