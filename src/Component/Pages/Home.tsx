import MainLayout from "../layout/MainLayout";
import Banner from "../ui/Banner";
import Car from "../ui/Car";
import Customsay from "../ui/Customsay";

import Hero from "../ui/Hero";

function Home() {
  return (
    <>
      <MainLayout>
        <Hero />
        <Car />
        <Banner />
        <Customsay/>
      </MainLayout>
    </>
  );
}

export default Home;
