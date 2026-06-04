import Layout from "./components/layout/Layout";
import Hero from "./components/Hero";
import PartnerLogos from "./components/PartnerLogos";
import Sevices from "./components/Sevices";
import Cta from "./components/Cta";
import Casestudies from "./components/Casestudies";
import Process from "./components/Process";
import Team from "./components/Team";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";

function App() {

  return (
    <>
     <div className="flex flex-col mx-auto container">
      <Layout>
        <Hero />
        <PartnerLogos />
        <Sevices />
        <Cta />
        <Casestudies />
        <Process />
        <Team />
        <Testimonials />
        <Contact />
      </Layout>
     </div>
    </>
  )
}

export default App
