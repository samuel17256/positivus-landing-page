import { Routes, Route } from 'react-router-dom'

import About from './components/pages/About'
import Services from './components/pages/Services'
import UseCases from './components/pages/UseCases'
// import Pricing from './pages/Pricing'
// import Blog from './pages/Blog'
import Layout from './components/layout/Layout';
import Home from './components/pages/Home';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="services" element={<Services />} />
        <Route path="use-cases" element={<UseCases />} />
        {/* <Route path="pricing" element={<Pricing />} /> */}
        {/* <Route path="blog" element={<Blog />} /> */}
      </Route>
    </Routes>
  )
}

export default App