import { useEffect, useRef } from "react";
import useResolution from "./useResolution";
import { useThree } from "../context/ThreeContext";
import { disposeMaterial } from "../utils/disposeResources";
import { PlaneGeometry, ShaderMaterial, Mesh, Clock, MathUtils } from "three";

export default function useBackground() {
  const { render, getScene, getCamera, addAnimation, removeAnimation } = useThree();

  const resolution = useResolution();

  //material
  const materialRef = useRef<ShaderMaterial>();

  //create material
  useEffect(() => {
    materialRef.current = new ShaderMaterial({
      vertexShader: `
        precision mediump float;
        varying vec2 vUv;
                        
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        #ifdef GL_ES
        precision highp float;
        #endif

        uniform float uTime;
        uniform vec2 uResolution;

        void main() {
          vec2 st = gl_FragCoord.xy/uResolution.xy;
  
          vec3 color1 = vec3(0.557,0.122,1.0);
          vec3 color3 = vec3(0.129,0.263,1.);
          vec3 color2 = vec3(1.,0.525,0.);
        
          float a = abs(fract(uTime / 8.0) - 0.5);

          float mixValue1 = distance(st, vec2(a, a));
          float mixValue2 = distance(st, vec2(1.0-a, 1.0-a));
          float mixValue3 = distance(st, vec2(0.5-a, 0.5-a));
          
          vec3 color4 = mix(color1, color2, mixValue1);
          vec3 color5 = mix(color3, color2, mixValue2);
          vec3 color = mix(color4, color5, mixValue3);
          
          gl_FragColor = vec4(color, 1.0);
        }
      `,
      uniforms: {
        uTime: { value: 0.0 },
        uResolution: { value: { x: 0, y: 0 } },
      },
    });

    return () => {
      disposeMaterial(materialRef.current);
    }
  }, []);

  //update resolution
  useEffect(() => {
    materialRef.current.uniforms.uResolution.value = resolution;
  }, [resolution])

  //add gradient animation
  useEffect(() => {
    const clock = new Clock();

    const animation = () => {
      materialRef.current.uniforms.uTime.value = clock.getElapsedTime();
    }

    addAnimation(animation);

    return () => {
      removeAnimation(animation);
    }
  }, [render, getScene, addAnimation, removeAnimation])

  //background
  const backgroundZRef = useRef<number>(-1);
  const backgroundRef = useRef<Mesh>();

  //create background mesh
  useEffect(() => {
    const geometry = new PlaneGeometry(1, 1);

    backgroundRef.current = new Mesh(geometry);
    backgroundRef.current.layers.set(0);
    backgroundRef.current.position.setZ(backgroundZRef.current);
    backgroundRef.current.material = materialRef.current;

    const scene = getScene();
    scene.add(backgroundRef.current);

    return () => {
      scene.remove(backgroundRef.current);
    }
  }, [])

  //scale background whenever resolution changes
  useEffect(() => {
    const camera = getCamera();

    var distance = Math.abs(camera.position.z) - Math.abs(backgroundZRef.current);
    var aspect = resolution.x / resolution.y;
    const fovRad = MathUtils.degToRad(camera.fov);
    var height = 2 * Math.tan(fovRad / 2) * distance;
    var width = height * aspect;

    backgroundRef.current.scale.set(width, height, 1);

    render();
  }, [render, getCamera, resolution])
}