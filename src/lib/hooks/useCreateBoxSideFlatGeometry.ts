import { useCallback } from "react";
import { BoxGeometry, Matrix4 } from "three";
import { useBoxParams } from "../context/BoxParamsContext";
import * as BufferGeometryUtils from "three/examples/jsm/utils/BufferGeometryUtils";

export default function useCreateBoxSideFlatGeometry() {
  const {
    boxSize,
    atomSize
  } = useBoxParams();

  const createGeometry = useCallback(() => {
    const geometries = [];

    /*
      create box geometry for each atom
    */
    for (let x = 0; x < boxSize; x += atomSize * 2) {
      for (let z = 0; z < boxSize; z += atomSize * 2) {
        const boxHeight = 0.01;

        const boxGeometry = new BoxGeometry(atomSize, boxHeight, atomSize);
        boxGeometry.applyMatrix4(new Matrix4().makeTranslation(x + atomSize / 2, boxHeight / 2, z + atomSize / 2));
        geometries.push(boxGeometry);
      }
    }
    const mergedGeometry = BufferGeometryUtils.mergeGeometries(geometries, false);
    return mergedGeometry;
  }, [boxSize, atomSize])

  return createGeometry;
}