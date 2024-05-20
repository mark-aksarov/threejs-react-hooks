import React, { ChangeEvent } from "react";
import InputRange from "./common/InputRange";
import AccordionBody from "./common/AccordionBody";
import AccordionItem from "./common/AccordionItem";
import { useThree } from "@/lib/context/ThreeContext";
import AccordionHeader from "./common/AccordionHeader/AccordionHeader";

export default function BloomRadiusAccordionItem() {
  const { bloomRadius, setBloomRadius } = useThree();

  const changeRadius = (e: ChangeEvent<HTMLInputElement>) => {
    const newRadius = parseFloat(e.target.value);
    setBloomRadius(newRadius);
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
          value={bloomRadius}
          onChanging={changeRadius}
        />
      </AccordionBody>
    </AccordionItem>
  )
}