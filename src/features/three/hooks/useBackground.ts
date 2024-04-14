import { useEffect } from "react";
import { useThree } from "../context/ThreeContext";
import { PlaneGeometry, ShaderMaterial, Mesh, Clock } from "three";

export default function useBackground() {
  const { render, getScene, addAnimation } = useThree();

  useEffect(() => {
    const geometry = new PlaneGeometry(120, 60);
    const material = new ShaderMaterial({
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
          vec3 color2 = vec3(0.129,0.263,1.);
          vec3 color3 = vec3(1.,0.525,0.);
        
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
        uResolution: { value: { x: window.innerWidth, y: window.innerHeight } },
      },
      colorWrite: true
    });

    const background = new Mesh(geometry, material);
    background.layers.set(0);

    background.position.setY(-15);
    background.position.setZ(-20);
    background.rotateX(-Math.PI / 5)

    addAnimation(() => {
      const clock = new Clock();
      material.uniforms.uTime.value = clock.getElapsedTime();
    })

    const scene = getScene();
    scene.add(background);

    render();
  }, [render, getScene, addAnimation])
}