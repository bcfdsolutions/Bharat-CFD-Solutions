"use client";

import { useState } from "react";
import ServicesCarousel from "./ServicesCarousel";
import ServicesCatalog from "./ServicesCatalog";

export default function ServicesShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);

  const inspectInSpotlight = (index: number) => {
    setActiveIndex(index);
    const target = document.getElementById("service-spotlight");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <ServicesCarousel
        activeIndex={activeIndex}
        onSelectIndex={setActiveIndex}
      />
      <ServicesCatalog onInspectInSpotlight={inspectInSpotlight} />
    </>
  );
}
