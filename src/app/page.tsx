import Image from "next/image";
import MaineSlider from "./_components/MaineSlider/MaineSlider";
import CategorySlider from "./_components/CategorySlider/CategorySlider";
import AllProducts from "./_components/AllProducts/AllProducts";

export default function Home() {
  return (
    <>
  <MaineSlider/>
  <CategorySlider/>
  <AllProducts/>
    </>
  );
}
