import React, { ChangeEvent } from "react";
import InputRange from "./common/InputRange";
import AccordionBody from "./common/AccordionBody";
import AccordionItem from "./common/AccordionItem";
import { useThree } from "@/lib/context/ThreeContext";
import AccordionHeader from "./common/AccordionHeader/AccordionHeader";

export default function BloomStrengthAccordionItem() {
  const { bloomStrength, setBloomStrength } = useThree();

  const changeStrength = (e: ChangeEvent<HTMLInputElement>) => {
    const newStrength = parseFloat(e.target.value);
    setBloomStrength(newStrength);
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
          value={bloomStrength}
          onChanging={changeStrength}
        />
      </AccordionBody>
    </AccordionItem>
  )
}