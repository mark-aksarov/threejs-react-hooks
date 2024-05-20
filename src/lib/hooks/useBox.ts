import { useThree } from "../context/ThreeContext";
import { useCallback, useEffect, useRef } from "react";
import { useBoxParams } from "../context/BoxParamsContext";
import { disposeMaterial, disposeObject } from "../utils/disposeResources";
import * as BufferGeometryUtils from "three/examples/jsm/utils/BufferGeometryUtils";
import { BoxGeometry, BufferGeometry, MathUtils, Matrix4, Mesh, MeshBasicMaterial, MeshPhysicalMaterial, NormalBufferAttributes, Object3D } from "three";

export default function useBox() {
  const { render, getScene, addAnimation, removeAnimation } = useThree();
  const {
    roughness,
    metalness,
    clearcoat,
    clearcoatRoughness,
    boxSize,
    atomSize,
    hillSize,
    hillHeight
  } = useBoxParams();

  const actualBoxSizeRef = useRef(0);

  const createFlatFaceGeometry = useCallback(() => {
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

  const createConvexFaceGeometry = useCallback(() => {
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

  const createBoxGeometry = useCallback((faceGeometryFactory: () => BufferGeometry<NormalBufferAttributes>) => {
    //bottom face
    const bottomFaceGeometry = faceGeometryFactory();

    //face size
    bottomFaceGeometry.computeBoundingBox();
    actualBoxSizeRef.current = bottomFaceGeometry.boundingBox.max.x - bottomFaceGeometry.boundingBox.min.x;

    bottomFaceGeometry.rotateX(Math.PI);
    bottomFaceGeometry.translate(0, 0, actualBoxSizeRef.current);

    //top face
    const topFaceGeometry = faceGeometryFactory();
    topFaceGeometry.translate(0, actualBoxSizeRef.current, 0);

    //left face
    const leftFaceGeometry = faceGeometryFactory();
    leftFaceGeometry.rotateZ(Math.PI / 2);

    //right face
    const rightFaceGeometry = faceGeometryFactory();
    rightFaceGeometry.rotateZ(-Math.PI / 2);
    rightFaceGeometry.translate(actualBoxSizeRef.current, actualBoxSizeRef.current, 0);

    //front face
    const frontFaceGeometry = faceGeometryFactory();
    frontFaceGeometry.rotateX(-Math.PI / 2);

    //back face
    const backFaceGeometry = faceGeometryFactory();
    backFaceGeometry.rotateX(Math.PI / 2);
    backFaceGeometry.translate(0, actualBoxSizeRef.current, actualBoxSizeRef.current);

    //merge geometries
    const geometries = [bottomFaceGeometry, topFaceGeometry, leftFaceGeometry, rightFaceGeometry, frontFaceGeometry, backFaceGeometry];
    const mergedGeometry = BufferGeometryUtils.mergeGeometries(geometries, false);
    mergedGeometry.applyMatrix4(new Matrix4().makeTranslation(-actualBoxSizeRef.current / 2, -actualBoxSizeRef.current / 2, -actualBoxSizeRef.current / 2));

    return mergedGeometry;
  }, [])

  //material
  const materialRef = useRef<MeshPhysicalMaterial>();

  //create material
  useEffect(() => {
    materialRef.current = new MeshPhysicalMaterial({
      color: 0xde5e10,
      emissive: 0xc69bf2,
      transparent: true,
      opacity: 1,
    });
  }, [])

  //update roughness
  useEffect(() => {
    materialRef.current.roughness = roughness;
  }, [roughness])

  //update metalness
  useEffect(() => {
    materialRef.current.metalness = metalness;
  }, [metalness])

  //update clearcoat
  useEffect(() => {
    materialRef.current.clearcoat = clearcoat;
  }, [clearcoat])

  //update clearcoatRoughness
  useEffect(() => {
    materialRef.current.clearcoatRoughness = clearcoatRoughness;
  }, [clearcoatRoughness])

  //box
  const boxRef = useRef<Object3D>();
  const boxMatrixRef = useRef<Matrix4>(null);

  //initialize the boxMatrixRef
  if (boxMatrixRef.current === null) {
    boxMatrixRef.current = new Matrix4();
    boxMatrixRef.current.makeTranslation(0, 0, -25);
  }

  //create box
  useEffect(() => {
    const createGeometries1 = createFlatFaceGeometry;
    const createGeometries2 = createConvexFaceGeometry;

    const flatBoxGeometry = createBoxGeometry(createGeometries1);
    const convexBoxGeometry = createBoxGeometry(createGeometries2);

    const fn = () => {
      const attribute = convexBoxGeometry.getAttribute('position');
      attribute.name = 'target';
      return attribute;
    }

    flatBoxGeometry.morphAttributes.position = [];
    flatBoxGeometry.morphAttributes.position[0] = fn();

    //box
    boxRef.current = new Object3D();
    boxRef.current.applyMatrix4(boxMatrixRef.current);

    const scene = getScene();
    scene.add(boxRef.current);

    //box outer
    const boxOuter = new Mesh(flatBoxGeometry, materialRef.current);
    boxOuter.layers.set(1);
    boxOuter.morphTargetInfluences[0] = 0;
    boxOuter.renderOrder = 999;
    boxRef.current.add(boxOuter);

    //box inner
    const boxInnerGeometry = new BoxGeometry(actualBoxSizeRef.current, actualBoxSizeRef.current, actualBoxSizeRef.current);
    const boxInnerMaterial = new MeshBasicMaterial({ color: 0xff61e7 });
    const boxInner = new Mesh(boxInnerGeometry, boxInnerMaterial);
    boxInner.layers.set(1);
    boxInner.renderOrder = 1000;
    boxInner.onBeforeRender = function (renderer) { renderer.clearDepth(); };
    boxRef.current.add(boxInner);

    render();

    return () => {
      boxMatrixRef.current = boxRef.current.matrix.clone();
      scene.remove(boxRef.current);
      disposeObject(boxRef.current);
      disposeMaterial(boxInnerMaterial);
      render();
    }
  }, [render, getScene, createFlatFaceGeometry, createConvexFaceGeometry, createBoxGeometry])

  //animate box
  useEffect(() => {
    let factor = 1;

    const animation = () => {
      const boxOuter = boxRef.current.children[0] as Mesh;

      if (boxOuter.morphTargetInfluences[0] < 0 || boxOuter.morphTargetInfluences[0] > 1) {
        factor *= -1;
      }

      boxOuter.morphTargetInfluences[0] += 0.01 * factor;
      boxRef.current.rotateZ(0.012);
      boxRef.current.rotateX(0.007);
    }

    addAnimation(animation);

    return () => {
      removeAnimation(animation);
    }
  }, [addAnimation, removeAnimation])
}