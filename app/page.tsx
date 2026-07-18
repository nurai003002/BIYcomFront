import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ScrollReveal from '@/components/ScrollReveal'
import LeadModal from '@/components/LeadModal'
import Hero from '@/sections/Hero'
import Buildings from '@/sections/Buildings'
import Solutions from '@/sections/Solutions'
import Construction from '@/sections/Construction'
import Testimonials from '@/sections/Testimonials'
import News from '@/sections/News'
import LifeGallery from '@/sections/LifeGallery'
import { getBuildings, getTestimonials, getNews } from '@/lib/api'

export default async function Home() {
  const [buildings, testimonials, news] = await Promise.all([
    getBuildings(),
    getTestimonials(),
    getNews(),
  ])

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Buildings buildings={buildings} />
        <Solutions />
        <Construction />
        <Testimonials testimonials={testimonials} />
        <News news={news} />
        <LifeGallery />
      </main>
      <Footer />
      <ScrollReveal />
      <LeadModal />
    </>
  )
}
