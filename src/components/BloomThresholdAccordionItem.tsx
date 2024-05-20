import React, { ChangeEvent } from "react";
import InputRange from "./common/InputRange";
import AccordionBody from "./common/AccordionBody";
import AccordionItem from "./common/AccordionItem";
import { useThree } from "@/lib/context/ThreeContext";
import AccordionHeader from "./common/AccordionHeader/AccordionHeader";

export default function BloomThresholdAccordionItem() {
  const { bloomThreshold, setBloomThreshold } = useThree();

  const changeThreshold = (e: ChangeEvent<HTMLInputElement>) => {
    const newThreshold = parseFloat(e.target.value);
    setBloomThreshold(newThreshold);
  }

  return (
    <AccordionItem id='threshold'>
      <AccordionHeader>
        bloom threshold
      </AccordionHeader>
      <AccordionBody>
        <InputRange
          id="threshold"
          step={0.05}
          min={0}
          max={1}
          value={bloomThreshold}
          onChanging={changeThreshold}
        />
      </AccordionBody>
    </AccordionItem>
  )
}