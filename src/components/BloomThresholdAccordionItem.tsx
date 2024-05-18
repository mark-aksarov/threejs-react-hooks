import InputRange from "./common/InputRange";
import AccordionBody from "./common/AccordionBody";
import AccordionItem from "./common/AccordionItem";
import React, { ChangeEvent, useState } from "react";
import { useThree } from "@/lib/context/ThreeContext";
import AccordionHeader from "./common/AccordionHeader/AccordionHeader";

export default function BloomThresholdAccordionItem() {
  const { getBloomPass, render } = useThree();
  const bloomPass = getBloomPass();
  const [threshold, setThreshold] = useState(bloomPass.threshold);

  const changeThreshold = (e: ChangeEvent<HTMLInputElement>) => {
    const newThreshold = parseFloat(e.target.value);
    bloomPass.threshold = newThreshold;
    setThreshold(newThreshold);
    render();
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
          value={threshold}
          onChanging={changeThreshold}
        />
      </AccordionBody>
    </AccordionItem>
  )
}