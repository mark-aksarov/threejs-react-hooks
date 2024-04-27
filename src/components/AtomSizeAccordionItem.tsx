import InputRange from "./common/InputRange";
import AccordionBody from "./common/AccordionBody";
import AccordionItem from "./common/AccordionItem";
import React, { ChangeEvent, useState } from "react";
import AccordionHeader from "./common/AccordionHeader/AccordionHeader";
import { useBoxParams, useBoxParamsDispatch } from "@/lib/context/BoxParamsContext";

export default function AtomSizeAccordionItem() {
  const { atomSize } = useBoxParams();
  const dispatch = useBoxParamsDispatch();

  const [inputValue, setInputValue] = useState(atomSize);

  const changingAtomSize = (e: ChangeEvent<HTMLInputElement>) => {
    setInputValue(parseFloat(e.target.value));
  }

  const changedAtomSize = () => {
    dispatch({ type: "changeAtomSize", value: inputValue })
  }

  return (
    <AccordionItem id='atomSize'>
      <AccordionHeader>
        atom size
      </AccordionHeader>
      <AccordionBody>
        <InputRange
          id="atom-size"
          step={0.01}
          min={0.1}
          max={0.2}
          value={inputValue}
          onChanging={changingAtomSize}
          onChanged={changedAtomSize}
        />
      </AccordionBody>
    </AccordionItem>
  )
}