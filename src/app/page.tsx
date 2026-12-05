import HeroSlider from "@/components/home/hero-slider";
import FeaturedStudios from "@/components/home/featured-studios";
import CategoryGrid from "@/components/home/category-grid";
import HowItWorksAndGuarantee from "@/components/home/how-it-works-and-guarantee";

export default function HomePage() {
  return (
    <div>
      <HeroSlider />
      <FeaturedStudios />
      <CategoryGrid />
      <HowItWorksAndGuarantee />
      
    </div>
  );
}