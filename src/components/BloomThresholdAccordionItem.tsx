import React, { ChangeEvent } from "react";
import InputRange from "./common/InputRange";
import AccordionBody from "./common/AccordionBody";
import AccordionItem from "./common/AccordionItem";
import AccordionHeader from "./common/AccordionHeader";
import { useBloomParams, useBloomParamsDispatch } from "@/lib/context/BloomParamsContext";

export default function BloomThresholdAccordionItem() {
  const { threshold } = useBloomParams();
  const dispatch = useBloomParamsDispatch();

  const changeThreshold = (e: ChangeEvent<HTMLInputElement>) => {
    const newThreshold = parseFloat(e.target.value);
    dispatch({ type: "changeThreshold", value: newThreshold });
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