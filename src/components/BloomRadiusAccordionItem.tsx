import InputRange from "./common/InputRange";
import AccordionBody from "./common/AccordionBody";
import AccordionItem from "./common/AccordionItem";
import React, { ChangeEvent, useState } from "react";
import { useThree } from "@/lib/context/ThreeContext";
import AccordionHeader from "./common/AccordionHeader/AccordionHeader";

export default function BloomRadiusAccordionItem() {
  const { getBloomPass, render } = useThree();
  const bloomPass = getBloomPass();
  const [radius, setRadius] = useState(bloomPass.radius);

  const changeRadius = (e: ChangeEvent<HTMLInputElement>) => {
    const newRadius = parseFloat(e.target.value);
    bloomPass.radius = newRadius;
    setRadius(newRadius);
    render();
  }

  return (
    <AccordionItem id='radius'>
      <AccordionHeader>
        bloom radius
      </AccordionHeader>
      <AccordionBody>
        <InputRange
          id="radius"
          step={0.05}
          min={0}
          max={1}
          value={radius}
          onChanging={changeRadius}
        />
      </AccordionBody>
    </AccordionItem>
  )
}