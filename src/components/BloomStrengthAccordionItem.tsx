import InputRange from "./common/InputRange";
import AccordionBody from "./common/AccordionBody";
import AccordionItem from "./common/AccordionItem";
import React, { ChangeEvent, useState } from "react";
import { useThree } from "@/lib/context/ThreeContext";
import AccordionHeader from "./common/AccordionHeader/AccordionHeader";

export default function BloomStrengthAccordionItem() {
  const { getBloomPass, render } = useThree();
  const bloomPass = getBloomPass();
  const [strength, setStrength] = useState(bloomPass.strength);

  const changeStrength = (e: ChangeEvent<HTMLInputElement>) => {
    const newStrength = parseFloat(e.target.value);
    bloomPass.strength = newStrength;
    setStrength(newStrength);
    render();
  }

  return (
    <AccordionItem id='strength'>
      <AccordionHeader>
        bloom strength
      </AccordionHeader>
      <AccordionBody>
        <InputRange
          id="strength"
          step={0.05}
          min={0}
          max={1}
          value={strength}
          onChanging={changeStrength}
        />
      </AccordionBody>
    </AccordionItem>
  )
}