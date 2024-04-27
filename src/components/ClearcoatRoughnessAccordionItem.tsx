import React, { ChangeEvent } from "react";
import InputRange from "./common/InputRange";
import AccordionBody from "./common/AccordionBody";
import AccordionItem from "./common/AccordionItem";
import AccordionHeader from "./common/AccordionHeader/AccordionHeader";
import { useBoxParams, useBoxParamsDispatch } from "@/lib/context/BoxParamsContext";

export default function ClearcoatRoughnessAccordionItem() {
  const { clearcoatRoughness } = useBoxParams();
  const dispatch = useBoxParamsDispatch();

  const changeClearcoatRoughness = (e: ChangeEvent<HTMLInputElement>) => {
    dispatch({ type: "changeClearcoatRoughness", value: parseFloat(e.target.value) });
  }

  return (
    <AccordionItem id='clearcoatRoughness'>
      <AccordionHeader>
        clearcoat roughness
      </AccordionHeader>
      <AccordionBody>
        <InputRange
          id="clearcoat-roughness"
          step={0.1}
          min={0}
          max={1}
          value={clearcoatRoughness}
          onChanging={changeClearcoatRoughness}
        />
      </AccordionBody>
    </AccordionItem>
  )
}