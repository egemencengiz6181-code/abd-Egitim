import { Suspense, lazy } from 'react'
import { Route, Routes } from 'react-router-dom'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { ScrollToTop, FloatingContact, ScrollProgress, PageTitle } from './components/Layout'

const Home = lazy(() => import('./pages/Home'))
const Kurumsal = lazy(() => import('./pages/Kurumsal'))
const Hakkimizda = lazy(() => import('./pages/Hakkimizda'))
const EgitimFelsefemiz = lazy(() => import('./pages/EgitimFelsefemiz'))
const Bolgelerimiz = lazy(() => import('./pages/Bolgelerimiz'))
const Kurumlarimiz = lazy(() => import('./pages/Kurumlarimiz'))
const KurumDetay = lazy(() => import('./pages/KurumDetay'))
const Iletisim = lazy(() => import('./pages/Iletisim'))
const NotFound = lazy(() => import('./pages/NotFound'))

function Loader() {
  return (
    <div className="grid min-h-[60vh] place-items-center">
      <div className="h-10 w-10 animate-spin rounded-full border-2 border-brand-200 border-t-brand-600" />
    </div>
  )
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <PageTitle />
      <ScrollProgress />
      <Header />
      <main>
        <Suspense fallback={<Loader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/kurumsal" element={<Kurumsal />} />
            <Route path="/hakkimizda" element={<Hakkimizda />} />
            <Route path="/egitim-felsefemiz" element={<EgitimFelsefemiz />} />
            <Route path="/bolgelerimiz" element={<Bolgelerimiz />} />
            <Route path="/kurumlarimiz" element={<Kurumlarimiz />} />
            <Route path="/kurumlarimiz/:slug" element={<KurumDetay />} />
            <Route path="/iletisim" element={<Iletisim />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <FloatingContact />
    </>
  )
}
