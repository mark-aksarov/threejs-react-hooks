import { useThree } from "../context/ThreeContext";
import { useCallback, useEffect, useRef } from "react";
import { useBoxParams } from "../context/BoxParamsContext";
import * as BufferGeometryUtils from "three/examples/jsm/utils/BufferGeometryUtils";
import { BoxGeometry, BufferGeometry, MathUtils, Matrix4, Mesh, MeshPhysicalMaterial, NormalBufferAttributes } from "three";

export default function useBox() {
  const { render, getScene, addAnimation, removeAnimation } = useThree();
  const {
    roughness,
    opacity,
    boxSize,
    atomSize,
    hillSize
  } = useBoxParams();

  const createFlatFaceGeometry = useCallback(() => {
    const geometries = [];

    /*
      create box geometry for each atom
    */
    for (let x = 0; x < boxSize; x += atomSize * 2) {
      for (let z = 0; z < boxSize; z += atomSize * 2) {
        const boxHeight = 0.1;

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
        let boxHeight = 0.1;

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
              boxHeight += Math.exp(-(_x ** 2 + _z ** 2) / (2 * (0.2 ** 2))) * 1.5;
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
  }, [boxSize, atomSize, hillSize])

  const createBoxGeometry = useCallback((faceGeometryFactory: () => BufferGeometry<NormalBufferAttributes>) => {
    //bottom face
    const bottomFaceGeometry = faceGeometryFactory();

    //face size
    bottomFaceGeometry.computeBoundingBox();
    const faceSize = bottomFaceGeometry.boundingBox.max.x - bottomFaceGeometry.boundingBox.min.x;

    bottomFaceGeometry.rotateX(Math.PI);
    bottomFaceGeometry.translate(0, 0, faceSize);

    //top face
    const topFaceGeometry = faceGeometryFactory();
    topFaceGeometry.translate(0, faceSize, 0);

    //left face
    const leftFaceGeometry = faceGeometryFactory();
    leftFaceGeometry.rotateZ(Math.PI / 2);

    //right face
    const rightFaceGeometry = faceGeometryFactory();
    rightFaceGeometry.rotateZ(-Math.PI / 2);
    rightFaceGeometry.translate(faceSize, faceSize, 0);

    //front face
    const frontFaceGeometry = faceGeometryFactory();
    frontFaceGeometry.rotateX(-Math.PI / 2);

    //back face
    const backFaceGeometry = faceGeometryFactory();
    backFaceGeometry.rotateX(Math.PI / 2);
    backFaceGeometry.translate(0, faceSize, faceSize);

    //merge geometries
    const geometries = [bottomFaceGeometry, topFaceGeometry, leftFaceGeometry, rightFaceGeometry, frontFaceGeometry, backFaceGeometry];
    const mergedGeometry = BufferGeometryUtils.mergeGeometries(geometries, false);
    mergedGeometry.applyMatrix4(new Matrix4().makeTranslation(-boxSize / 2, -boxSize / 2, -boxSize / 2));

    return mergedGeometry;
  }, [createFlatFaceGeometry, createConvexFaceGeometry])

  const materialRef = useRef<MeshPhysicalMaterial>();

  useEffect(() => {
    materialRef.current = new MeshPhysicalMaterial({
      color: 0xa54fff,
      emissive: 0xc69bf2,
      sheenColor: 0xff8800,
      specularColor: 0xff8800,
      specularIntensity: 1,
      emissiveIntensity: 1,
      roughness: 0.4,
      metalness: 1,
      ior: 2.333,
      iridescence: 1,
      iridescenceIOR: 2.333,
      transparent: true,
      opacity: 1,
      reflectivity: 1,
      sheen: 1,
      sheenRoughness: 1,
      clearcoat: 0.6,
      clearcoatRoughness: 0.2,
      wireframe: false,
      vertexColors: false
    });
  }, [])

  const boxRef = useRef<Mesh>();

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

    boxRef.current = new Mesh(flatBoxGeometry, materialRef.current);
    boxRef.current.position.set(0, 0, -25);
    boxRef.current.renderOrder = 999;
    boxRef.current.onBeforeRender = function (renderer) { renderer.clearDepth(); };
    boxRef.current.layers.set(1);
    boxRef.current.morphTargetInfluences[0] = 0;

    const scene = getScene();
    scene.add(boxRef.current);

    return () => {
      scene.remove(boxRef.current);
    }
  }, [render, getScene, addAnimation, createFlatFaceGeometry, createConvexFaceGeometry, createBoxGeometry])

  useEffect(() => {
    let factor = 1;

    const animation = () => {
      if (boxRef.current.morphTargetInfluences[0] < 0 || boxRef.current.morphTargetInfluences[0] > 1) {
        factor *= -1;
      }

      boxRef.current.morphTargetInfluences[0] += 0.01 * factor;
      boxRef.current.rotateZ(0.012);
      boxRef.current.rotateX(0.007);
    }

    addAnimation(animation);

    return () => {
      removeAnimation(animation);
    }
  }, [addAnimation, removeAnimation])
}