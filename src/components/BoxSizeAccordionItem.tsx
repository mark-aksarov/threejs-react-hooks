import InputRange from "./common/InputRange";
import AccordionBody from "./common/AccordionBody";
import AccordionItem from "./common/AccordionItem";
import React, { ChangeEvent, useState } from "react";
import AccordionHeader from "./common/AccordionHeader/AccordionHeader";
import { useBoxParams, useBoxParamsDispatch } from "@/lib/context/BoxParamsContext";

export default function BoxSizeAccordionItem() {
  const { boxSize } = useBoxParams();
  const dispatch = useBoxParamsDispatch();

  const [inputValue, setInputValue] = useState(boxSize);

  const changingBoxSize = (e: ChangeEvent<HTMLInputElement>) => {
    setInputValue(parseFloat(e.target.value));
  }

  const changedBoxSize = () => {
    dispatch({ type: "changeBoxSize", value: inputValue })
  }

  return (
    <AccordionItem id='boxSize'>
      <AccordionHeader>
        box size
      </AccordionHeader>
      <AccordionBody>
        <InputRange
          id="box-size"
          step={1}
          min={5}
          max={12}
          value={inputValue}
          onChanging={changingBoxSize}
          onChanged={changedBoxSize}
        />
      </AccordionBody>
    </AccordionItem>
  )
}