import { useEffect, useRef } from "react";
import useResolution from "./useResolution";
import { useThree } from "../context/ThreeContext";
import { disposeMaterial, disposeObject } from "../utils/disposeResources";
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
  
          vec3 color1 = vec3(0.557,0.122,1.0); //purple
          vec3 color2 = vec3(0.129,0.263,1.);  //blue
          vec3 color3 = vec3(0.871,0.369,0.063);  //orange
        
          float a = abs(fract(uTime / 10.0) - 0.5) * 2.0;

          float mixValue1 = distance(st, vec2(0.0, 1.0));
          float mixValue2 = distance(st, vec2(1.0, 0.0));
          float mixValue3 = distance(st, vec2(0.0, 0.0));
          float mixValue4 = distance(st, vec2(1.0, 1.0));
          
          vec3 colorBluePurpleGradient1 = mix(color2, color1, mixValue1); //blue at top left
          vec3 colorBluePurpleGradient2 = mix(color2, color1, mixValue2); //blue at bottom right
          vec3 colorOrangePurpleGradient1 = mix(color3, color1, mixValue3); //orange at bottom left
          vec3 colorOrangePurpleGradient2 = mix(color3, color1, mixValue4); //orange at top right
          vec3 color4 = mix(colorBluePurpleGradient1, colorOrangePurpleGradient1, a);
          vec3 color5 = mix(colorBluePurpleGradient2, colorOrangePurpleGradient2, a);

          /*
            below 0.3 color is color4
            above 0.7 color is color5
            mix color5 and color6 in range [0.3, 0.7], 
          */
          vec3 color = mix(color4, color5, smoothstep(0.3, 0.7, st.x)); 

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
    render();

    return () => {
      scene.remove(backgroundRef.current);
      disposeObject(backgroundRef.current);
      render();
    }
  }, [getScene, render])

  //scale background whenever resolution changes
  useEffect(() => {
    const camera = getCamera();

    const distance = Math.abs(camera.position.z) - Math.abs(backgroundZRef.current);
    const aspect = resolution.x / resolution.y;
    const fovRad = MathUtils.degToRad(camera.fov);
    const height = 2 * Math.tan(fovRad / 2) * distance;
    const width = height * aspect;

    backgroundRef.current.scale.set(width, height, 1);

    render();
  }, [render, getCamera, resolution])
}