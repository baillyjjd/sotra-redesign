import Header from './components/Header/Header'
import Hero from './components/Hero/Hero'
import QuickAccess from './components/QuickAccess/QuickAccess'
import Footer from './components/Footer/Footer'
import ToastProvider from './components/Toast/ToastProvider'

export default function App() {
  return (
    <ToastProvider>
      <a className="skip-link" href="#contenu">
        Aller au contenu principal
      </a>
      <Header />
      <main id="contenu" tabIndex={-1}>
        <Hero />
        <QuickAccess />
      </main>
      <Footer />
    </ToastProvider>
  )
}
