import React, { ChangeEvent } from "react";
import InputRange from "./common/InputRange";
import AccordionBody from "./common/AccordionBody";
import AccordionItem from "./common/AccordionItem";
import AccordionHeader from "./common/AccordionHeader";
import { useBloomParams, useBloomParamsDispatch } from "@/lib/context/BloomParamsContext";

export default function BloomRadiusAccordionItem() {
  const { radius } = useBloomParams();
  const dispatch = useBloomParamsDispatch();

  const changeRadius = (e: ChangeEvent<HTMLInputElement>) => {
    const newRadius = parseFloat(e.target.value);
    dispatch({ type: "changeRadius", value: newRadius });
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