import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { LanguageProvider } from './context/LanguageContext'
import Header from './components/Header'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import CargoPage from './pages/CargoPage'
import PlaceholderPage from './pages/PlaceholderPage'

function Layout({ children, showFooter = true }) {
  return (
    <div className="app">
      <Header />
      <main>{children}</main>
      {showFooter && <Footer />}
    </div>
  )
}

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={
              <Layout>
                <HomePage />
              </Layout>
            }
          />
          <Route
            path="/gruzy"
            element={
              <Layout showFooter={false}>
                <CargoPage />
              </Layout>
            }
          />
          <Route path="/transport" element={<Layout><PlaceholderPage titleKey="transport" /></Layout>} />
          <Route path="/sklady" element={<Layout><PlaceholderPage titleKey="warehouses" /></Layout>} />
          <Route path="/about" element={<Layout><PlaceholderPage titleKey="about" /></Layout>} />
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  )
}
