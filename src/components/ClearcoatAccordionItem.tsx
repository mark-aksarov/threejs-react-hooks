import React, { ChangeEvent } from "react";
import InputRange from "./common/InputRange";
import AccordionBody from "./common/AccordionBody";
import AccordionItem from "./common/AccordionItem";
import AccordionHeader from "./common/AccordionHeader/AccordionHeader";
import { useBoxParams, useBoxParamsDispatch } from "@/lib/context/BoxParamsContext";

export default function ClearcoatAccordionItem() {
  const { clearcoat } = useBoxParams();
  const dispatch = useBoxParamsDispatch();

  const changeClearcoat = (e: ChangeEvent<HTMLInputElement>) => {
    dispatch({ type: "changeClearcoat", value: parseFloat(e.target.value) })
  }

  return (
    <AccordionItem id='clearcoat'>
      <AccordionHeader>
        clearcoat
      </AccordionHeader>
      <AccordionBody>
        <InputRange
          id="clearcoat"
          step={0.1}
          min={0}
          max={1}
          value={clearcoat}
          onChanging={changeClearcoat}
        />
      </AccordionBody>
    </AccordionItem>
  )
}