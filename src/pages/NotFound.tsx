import { Button } from '../components/ui'

export default function NotFound() {
  return (
    <section className="grid min-h-[80vh] place-items-center bg-sand-50 pt-24">
      <div className="max-w-shell container-px text-center">
        <p className="text-[7rem] font-bold leading-none text-gradient sm:text-[10rem]">404</p>
        <h1 className="mt-2 text-3xl font-bold text-ink">Sayfa bulunamadı</h1>
        <p className="mx-auto mt-4 max-w-md text-ink-soft">
          Aradığınız sayfa taşınmış veya kaldırılmış olabilir. Anasayfaya dönerek devam edebilirsiniz.
        </p>
        <div className="mt-8 flex justify-center">
          <Button to="/">Anasayfaya Dön</Button>
        </div>
      </div>
    </section>
  )
}
