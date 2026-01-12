import { Routes, Route } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ThemeToggle from './components/ThemeToggle'
import Home from './pages/Home'
import MeetTheTeam from './pages/MeetTheTeam'
import Domains from './pages/Domains'
import Events from './pages/Events'
import Contact from './pages/Contact'
import JoinUs from './pages/JoinUs'

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/meet-the-team" element={<MeetTheTeam />} />
            <Route path="/domains" element={<Domains />} />
            <Route path="/events" element={<Events />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/join-us" element={<JoinUs />} />
          </Routes>
        </main>
        <Footer />
        <ThemeToggle />
      </div>
    </ThemeProvider>
  )
}

export default App
