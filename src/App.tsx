import { Routes, Route } from 'react-router'
import Layout from './components/Layout'
import Home from './pages/Home'
import Cases from './pages/Cases'
import Pricing from './pages/Pricing'
import About from './pages/About'
import Contacts from './pages/Contacts'
import Service from './pages/Service'
import Blog from './pages/Blog'
import Privacy from './pages/Privacy'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/cases" element={<Cases />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/about" element={<About />} />
        <Route path="/contacts" element={<Contacts />} />
        <Route path="/services/:serviceId" element={<Service />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/privacy" element={<Privacy />} />
      </Route>
    </Routes>
  )
}
