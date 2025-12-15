import BrandPillars from "@/components/BrandPillars";
import FeaturedCollection from "@/components/FeaturedCollection";
import HeroSection from "@/components/HeroSection";
import Navbar from "@/components/Navbar";
import NewArrivals from "@/components/NewArrivals";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <HeroSection/>
      <FeaturedCollection/>
      <NewArrivals/>
      <BrandPillars/>
    </>
  );
}
