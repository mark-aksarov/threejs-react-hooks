import React, { ChangeEvent } from "react";
import InputRange from "./common/InputRange";
import AccordionBody from "./common/AccordionBody";
import AccordionItem from "./common/AccordionItem";
import AccordionHeader from "./common/AccordionHeader/AccordionHeader";
import { useBoxParams, useBoxParamsDispatch } from "@/lib/context/BoxParamsContext";

export default function MetalnessAccordionItem() {
  const { metalness } = useBoxParams();
  const dispatch = useBoxParamsDispatch();

  const changeMetalness = (e: ChangeEvent<HTMLInputElement>) => {
    dispatch({ type: "changeMetalness", value: parseFloat(e.target.value) })
  }

  return (
    <AccordionItem id='metalness'>
      <AccordionHeader>
        metalness
      </AccordionHeader>
      <AccordionBody>
        <InputRange
          id="metalness"
          step={0.1}
          min={0}
          max={1}
          value={metalness}
          onChanging={changeMetalness}
        />
      </AccordionBody>
    </AccordionItem>
  )
}