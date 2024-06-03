import { useCallback } from "react";
import { BoxGeometry, MathUtils, Matrix4 } from "three";
import { useBoxParams } from "../context/BoxParamsContext";
import * as BufferGeometryUtils from "three/examples/jsm/utils/BufferGeometryUtils";

export default function useCreateBoxSideConvexGeometry() {
  const {
    boxSize,
    atomSize,
    hillSize,
    hillHeight
  } = useBoxParams();

  const createGeometry = useCallback(() => {
    const geometries = [];

    /*
      create box geometry for each atom
    */
    for (let x = 0; x < boxSize; x += atomSize * 2) {
      for (let z = 0; z < boxSize; z += atomSize * 2) {
        let boxHeight = 0.01;

        /*
          calculate boxHeight to create hill for each atom

          i1 - start of hill on x
          i2 - end of hill on x

          j1 - start of hill on z
          j2 - end of hill on z
        */
        for (
          let i1 = 0, i2 = hillSize;
          i1 <= boxSize - hillSize && i2 <= boxSize;
          i1 += hillSize, i2 += hillSize
        ) {
          for (
            let j1 = 0, j2 = hillSize;
            j1 <= boxSize - hillSize && j2 <= boxSize;
            j1 += hillSize, j2 += hillSize
          ) {
            if (x >= i1 && x <= i2 && z >= j1 && z <= j2) {
              //transform x and y to values in range fron -0.5 to 0.5
              const _x = MathUtils.inverseLerp(i1, i2, x) - 0.5;
              const _z = MathUtils.inverseLerp(j1, j2, z) - 0.5;

              //calculate box height 
              boxHeight += Math.exp(-(_x ** 2 + _z ** 2) / (2 * (0.2 ** 2))) * hillHeight;
            }
          }
        }

        const boxGeometry = new BoxGeometry(atomSize, boxHeight, atomSize);
        boxGeometry.applyMatrix4(new Matrix4().makeTranslation(x + atomSize / 2, boxHeight / 2, z + atomSize / 2));
        geometries.push(boxGeometry);
      }
    }

    const mergedGeometry = BufferGeometryUtils.mergeGeometries(geometries, false);
    return mergedGeometry;
  }, [boxSize, atomSize, hillSize, hillHeight])

  return createGeometry;
}