import React, { ChangeEvent } from "react";
import InputRange from "./common/InputRange";
import AccordionBody from "./common/AccordionBody";
import AccordionItem from "./common/AccordionItem";
import AccordionHeader from "./common/AccordionHeader";
import { useBloomParams, useBloomParamsDispatch } from "@/lib/context/BloomParamsContext";

export default function BloomStrengthAccordionItem() {
  const { strength } = useBloomParams();
  const dispatch = useBloomParamsDispatch();

  const changeStrength = (e: ChangeEvent<HTMLInputElement>) => {
    const newStrength = parseFloat(e.target.value);
    dispatch({ type: "changeStrength", value: newStrength });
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