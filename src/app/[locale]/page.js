import { DnaComponent } from "@/components/DnaComponent";
import GridCards from "@/components/component/GridCards";
import ContactForm from "@/components/ContatForm";
import Info from "@/newcomponents/Info";


import PartnersCarousel from "../../components/partners-carousel";

import Tagline from "@/components/Tagline";
import LifestyleBeautySection from "@/components/component/LifestyleBeautySection";

export default function page() {
  return (
    <main className="">
      <div className="bg-gradient-to-b from-white to-platinum-200">
        <DnaComponent />
      </div>
      {/* <div className="w-full bg-gradient-to-bl from-white from-10% via-white via-30% to-lightblue-300 to-90%  relative"> */}
      <div className="w-full  relative">
        <section className="w-full bg-gradient-to-b from-platinum-200 to-platinum-300 clip-piere2 ">
          <Tagline />
        </section>
        <div className="relative isolate bg-gradient-to-b from-white via-platinum-50 to-white">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[url('/honeycomb.svg')] bg-[length:96px_auto] bg-top bg-repeat opacity-20 [mask-image:linear-gradient(to_bottom,transparent,black_12%,black_48%,transparent_78%)]"
          />
          {/*  <CircularCards /> */}
          <GridCards />
          <LifestyleBeautySection />
        </div>
      </div>
      <section className="bg-gradient-to-b from-platinum-200 to-platinum-300 h-fit clip-piere4 py-8">
        <Info />
      </section>

      <div className="w-full bg-gradient-to-b from-white to-white relative ">
        <div className="max-w-5xl w-full mx-auto py-12 ">
          <ContactForm />
        </div>
      </div>
      <section className="bg-gradient-to-b from-platinum-200 to-platinum-300 clip-piere5">
        <PartnersCarousel />
      </section>
    </main>
  );
}
