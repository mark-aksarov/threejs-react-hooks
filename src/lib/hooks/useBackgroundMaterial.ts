import useAnimation from "./useAnimation";
import useResolution from "./useResolution";
import { Clock, ShaderMaterial } from "three";
import { useCallback, useEffect, useRef } from "react";

export default function useBackgroundMaterial() {
  const resolution = useResolution();

  //material
  const materialRef = useRef<ShaderMaterial | null>(null);

  //create material
  if (materialRef.current === null) {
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
  }

  //update resolution
  useEffect(() => {
    if (resolution) {
      materialRef.current!.uniforms.uResolution.value = resolution;
    }
  }, [resolution])

  //update uTime rAF loop to create dynamic gradient effect
  const clockRef = useRef<Clock | null>(null);
  if (clockRef.current === null) {
    clockRef.current = new Clock();
  }
  const updateTimeUniform = useCallback(() => {
    materialRef.current!.uniforms.uTime.value = clockRef.current!.getElapsedTime();
  }, [])

  useAnimation(updateTimeUniform);

  return materialRef.current;
}