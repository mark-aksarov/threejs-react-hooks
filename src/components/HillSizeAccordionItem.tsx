import React from "react";
import ToggleButton from "./common/ToggleButton";
import AccordionBody from "./common/AccordionBody";
import AccordionItem from "./common/AccordionItem";
import useHillSizes from "@/lib/hooks/useHillSizes";
import ToggleButtonGroup from "./common/ToggleButtonGroup";
import AccordionHeader from "./common/AccordionHeader/AccordionHeader";
import { useBoxParams, useBoxParamsDispatch } from "@/lib/context/BoxParamsContext";

export default function HillSizeAccordionItem() {
  const { hillSize } = useBoxParams();
  const hillSizes = useHillSizes();
  const dispatch = useBoxParamsDispatch();

  const changeHillSize = (value: number) => {
    dispatch({ type: "changeHillSize", value })
  }

  return (
    <AccordionItem id='hillSize'>
      <AccordionHeader>
        hill size
      </AccordionHeader>
      <AccordionBody>
        <ToggleButtonGroup initialValue={hillSize.toString()}>
          {
            hillSizes.map(hillSize =>
              <ToggleButton
                key={hillSize}
                value={hillSize.toString()}
                onClick={() => changeHillSize(hillSize)}
              >
                {hillSize}
              </ToggleButton>)
          }
        </ToggleButtonGroup>
      </AccordionBody>
    </AccordionItem>
  )
}