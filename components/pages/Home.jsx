import Carousel from "../ui/Carousel"
import HeroSection from "../ui/HeroSection"
import Login from "../ui/Login"

const Home = () => {
  return (
    <div className="container  z-10 max-w-7xl m-auto">
      <HeroSection/>
      <Carousel/>
      
    </div>
  )
}

export default Home