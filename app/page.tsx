import Banner from '@/components/home/Banner'
import TrustBar from '@/components/home/TrustBar'
import Specializations from '@/components/home/Specializations'
import WhyChooseUs from '@/components/home/WhyChooseUs'
import FeaturedDoctors from '@/components/home/FeaturedDoctors'
import PlatformStats from '@/components/home/PlatformStats'
import Testimonials from '@/components/home/Testimonials'
import CtaBanner from '@/components/home/CtaBanner'

export default function HomePage() {
  return (
    <div className="flex flex-col">
      <Banner />
      <TrustBar />
      <Specializations />
      <WhyChooseUs />
      <FeaturedDoctors />
      <PlatformStats />
      <Testimonials />
      <CtaBanner />
    </div>
  )
}
