import InputRange from "./common/InputRange";
import AccordionBody from "./common/AccordionBody";
import AccordionItem from "./common/AccordionItem";
import React, { ChangeEvent, useState } from "react";
import AccordionHeader from "./common/AccordionHeader/AccordionHeader";
import { useBoxParams, useBoxParamsDispatch } from "@/lib/context/BoxParamsContext";

export default function HillHeightAccordionItem() {
  const { hillHeight } = useBoxParams();
  const dispatch = useBoxParamsDispatch();

  const [inputValue, setInputValue] = useState(hillHeight);

  const changingHillHeight = (e: ChangeEvent<HTMLInputElement>) => {
    setInputValue(parseFloat(e.target.value));
  }

  const changedHillHeight = () => {
    dispatch({ type: "changeHillHeight", value: inputValue })
  }

  return (
    <AccordionItem id='hillHeight'>
      <AccordionHeader>
        hill height
      </AccordionHeader>
      <AccordionBody>
        <InputRange
          id="hill-height"
          step={0.1}
          min={1}
          max={3}
          value={inputValue}
          onChanging={changingHillHeight}
          onChanged={changedHillHeight}
        />
      </AccordionBody>
    </AccordionItem>
  )
}