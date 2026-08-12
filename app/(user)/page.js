import Banner from "@/components/Banner";
import BottomWere from "@/components/BottomWere";
import CategorySection from "@/components/CategorySection";
import ClientVideos from "@/components/ClientsVideos";
import CollectionSection from "@/components/CollectionSection";
import FandQ from "@/components/FandQ";
import FeatureProducts from "@/components/FeatureProducts";
import HeroSection from "@/components/HeroSection";
import TopWere from "@/components/TopWere";
import Image from "next/image";

export default function Home() {
  return (
   <div>
  
   
<HeroSection />
    <CollectionSection />
    <CategorySection />
    <FeatureProducts />
    <Banner />
 <TopWere />
 <BottomWere />
 <ClientVideos />
<FandQ />

   </div>
  );
}

