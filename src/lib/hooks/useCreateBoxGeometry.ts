import { useCallback } from "react";
import { BufferGeometry, Matrix4, NormalBufferAttributes } from "three";
import * as BufferGeometryUtils from "three/examples/jsm/utils/BufferGeometryUtils";

export default function useCreateBoxGeometry() {
  const createGeometry = useCallback((faceGeometryFactory: () => BufferGeometry<NormalBufferAttributes>) => {
    //bottom face
    const bottomFaceGeometry = faceGeometryFactory();

    //face size
    bottomFaceGeometry.computeBoundingBox();
    const { min, max } = bottomFaceGeometry.boundingBox!;
    const actualBoxSize = max.x - min.x;

    bottomFaceGeometry.rotateX(Math.PI);
    bottomFaceGeometry.translate(0, 0, actualBoxSize);

    //top face
    const topFaceGeometry = faceGeometryFactory();
    topFaceGeometry.translate(0, actualBoxSize, 0);

    //left face
    const leftFaceGeometry = faceGeometryFactory();
    leftFaceGeometry.rotateZ(Math.PI / 2);

    //right face
    const rightFaceGeometry = faceGeometryFactory();
    rightFaceGeometry.rotateZ(-Math.PI / 2);
    rightFaceGeometry.translate(actualBoxSize, actualBoxSize, 0);

    //front face
    const frontFaceGeometry = faceGeometryFactory();
    frontFaceGeometry.rotateX(-Math.PI / 2);

    //back face
    const backFaceGeometry = faceGeometryFactory();
    backFaceGeometry.rotateX(Math.PI / 2);
    backFaceGeometry.translate(0, actualBoxSize, actualBoxSize);

    //merge geometries
    const geometries = [bottomFaceGeometry, topFaceGeometry, leftFaceGeometry, rightFaceGeometry, frontFaceGeometry, backFaceGeometry];
    const mergedGeometry = BufferGeometryUtils.mergeGeometries(geometries, false);
    mergedGeometry.applyMatrix4(new Matrix4().makeTranslation(-actualBoxSize / 2, -actualBoxSize / 2, -actualBoxSize / 2));

    return mergedGeometry;
  }, [])

  return createGeometry;
}