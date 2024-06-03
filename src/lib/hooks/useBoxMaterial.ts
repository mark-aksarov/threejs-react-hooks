import { useEffect, useRef } from "react";
import { MeshPhysicalMaterial } from "three";
import { useBoxParams } from "../context/BoxParamsContext";

export default function useBoxMaterial() {
  const {
    roughness,
    metalness,
    clearcoat,
    clearcoatRoughness,
  } = useBoxParams();

  //material
  const materialRef = useRef<MeshPhysicalMaterial | null>(null);

  //create material
  if (materialRef.current === null) {
    materialRef.current = new MeshPhysicalMaterial({
      color: 0xde5e10,
      emissive: 0xc69bf2,
      transparent: true,
      opacity: 1,
    });
  }

  //update roughness
  useEffect(() => {
    materialRef.current!.roughness = roughness;
  }, [roughness])

  //update metalness
  useEffect(() => {
    materialRef.current!.metalness = metalness;
  }, [metalness])

  //update clearcoat
  useEffect(() => {
    materialRef.current!.clearcoat = clearcoat;
  }, [clearcoat])

  //update clearcoatRoughness
  useEffect(() => {
    materialRef.current!.clearcoatRoughness = clearcoatRoughness;
  }, [clearcoatRoughness])

  return materialRef.current;
}