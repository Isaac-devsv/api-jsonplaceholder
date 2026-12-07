import { HashRouter, Routes, Route } from 'react-router'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Users from './pages/Users'
import UserDetail from './pages/UserDetail'
import Posts from './pages/Posts'
import NotFound from './pages/NotFound'

function App() {
  return (
    // uso HashRouter porque GitHub Pages da 404 al recargar con BrowserRouter
    <HashRouter>
      <Navbar />

      <main className="app-container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/usuarios" element={<Users />} />
          <Route path="/usuarios/:id" element={<UserDetail />} />
          <Route path="/publicaciones" element={<Posts />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
    </HashRouter>
  )
}

export default App
