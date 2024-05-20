import { useEffect } from "react";
import useHillSizes from "./useHillSizes";
import { useBoxParams, useBoxParamsDispatch } from "../context/BoxParamsContext";

export default function useHillSizeAutoUpdate() {
  const { hillSize: selectedHillSize } = useBoxParams();
  const dispatch = useBoxParamsDispatch();
  const hillSizes = useHillSizes();

  useEffect(() => {
    const newHillSize = hillSizes.reduce((a, b) => Math.abs(b - selectedHillSize) < Math.abs(a - selectedHillSize) ? b : a);
    dispatch({ type: "changeHillSize", value: newHillSize });
  }, [selectedHillSize, dispatch, hillSizes]);
}