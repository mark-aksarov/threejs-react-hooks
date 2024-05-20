import { useGetCanvas } from './CanvasContext';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass';
import React, { ReactNode, createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import {
  ReinhardToneMapping, Layers, Vector2, ShaderMaterial, Material, Mesh, MeshBasicMaterial,
  Color, PerspectiveCamera, WebGLRenderer, Scene, PCFSoftShadowMap,
} from 'three';

interface ThreeContextType {
  getCamera(): PerspectiveCamera,
  getScene(): Scene,
  getRenderer(): WebGLRenderer,
  resize(): void,
  render(): void,
  addAnimation(fn: () => void): void,
  removeAnimation(fn: () => void): void,
  bloomStrength: number,
  bloomThreshold: number,
  bloomRadius: number,
  setBloomStrength: React.Dispatch<React.SetStateAction<number>>,
  setBloomThreshold: React.Dispatch<React.SetStateAction<number>>,
  setBloomRadius: React.Dispatch<React.SetStateAction<number>>,
  resetBloomParams(): void,
  isFirstRenderComplete: boolean
}

export const ThreeContext = createContext<ThreeContextType>(null);

const initialBloomStrength = 0.25;
const initialBloomRadius = 1;
const initialBloomThreshold = 1;

export function ThreeProvider({
  children
}: {
  children: ReactNode
}) {
  const getCanvas = useGetCanvas();
  const isRenderingRef = useRef(false);

  //the loading overlay is displayed on top of scene until all objects in scene have been drawn.
  const [isFirstRenderComplete, setIsFirstRenderComplete] = useState(false);

  const getCameraFov = useCallback(() => {
    const canvas = getCanvas();
    let fieldOfView = 60;
    if (canvas.clientHeight > canvas.clientWidth) {
      fieldOfView = 80;
    }
    return fieldOfView;
  }, [getCanvas])

  //scene
  const sceneRef = useRef<Scene>(null);
  const getScene = useCallback(() => {
    if (sceneRef.current !== null) {
      return sceneRef.current;
    }
    const scene = new Scene();
    scene.background = new Color(0xff0000);
    sceneRef.current = scene;
    return scene;
  }, [])

  //camera
  const cameraRef = useRef<PerspectiveCamera>(null);
  const getCamera = useCallback(() => {
    if (cameraRef.current !== null) {
      return cameraRef.current;
    }
    const canvas = getCanvas();
    const camera = new PerspectiveCamera(getCameraFov(), canvas.offsetWidth / canvas.offsetHeight, 0.1, 100);
    camera.position.x = 0;
    camera.position.y = 0;
    camera.position.z = 0;
    camera.lookAt(0, 0, 0);
    camera.layers.enable(1);
    cameraRef.current = camera;
    return camera;
  }, [getCanvas, getCameraFov])

  //renderer
  const rendererRef = useRef<WebGLRenderer>(null);
  const getRenderer = useCallback(() => {
    if (rendererRef.current !== null) {
      return rendererRef.current;
    }
    const canvas = getCanvas();
    const renderer = new WebGLRenderer({ canvas, antialias: true });
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = PCFSoftShadowMap;
    renderer.toneMapping = ReinhardToneMapping;
    renderer.toneMappingExposure = 1.5;
    renderer.setClearColor(0x101000);
    rendererRef.current = renderer;
    return renderer;
  }, [getCanvas])

  //bloom layer
  const bloomLayerRef = useRef<Layers>(null);
  if (bloomLayerRef.current === null) {
    const bloomLayer = new Layers();
    bloomLayer.set(1);
    bloomLayerRef.current = bloomLayer;
  }

  //render pass
  const renderPassRef = useRef<RenderPass>(null);
  const getRenderPass = useCallback(() => {
    if (renderPassRef.current !== null) {
      return renderPassRef.current;
    }
    renderPassRef.current = new RenderPass(getScene(), getCamera());
    return renderPassRef.current;
  }, [getScene, getCamera])

  //bloom pass
  const bloomPassRef = useRef<UnrealBloomPass>(null);
  const getBloomPass = useCallback(() => {
    if (bloomPassRef.current !== null) {
      return bloomPassRef.current;
    }
    const canvas = getCanvas();
    bloomPassRef.current = new UnrealBloomPass(
      new Vector2(canvas.offsetWidth / canvas.offsetHeight),
      initialBloomStrength,
      initialBloomRadius,
      initialBloomThreshold
    );
    return bloomPassRef.current;
  }, [getCanvas])

  //bloom composer
  const bloomComposerRef = useRef<EffectComposer>(null);
  const getBloomComposer = useCallback(() => {
    if (bloomComposerRef.current !== null) {
      return bloomComposerRef.current;
    }

    const renderer = getRenderer();
    const renderPass = getRenderPass();
    const bloomPass = getBloomPass();

    const bloomComposer = new EffectComposer(renderer);
    bloomComposer.renderToScreen = false;
    bloomComposer.addPass(renderPass);
    bloomComposer.addPass(bloomPass);
    bloomComposerRef.current = bloomComposer;
    return bloomComposer;
  }, [getRenderer, getRenderPass, getBloomPass])

  //final composer
  const finalComposerRef = useRef<EffectComposer>(null);
  const getFinalComposer = useCallback(() => {
    if (finalComposerRef.current !== null) {
      return finalComposerRef.current;
    }

    const renderer = getRenderer();
    const scene = getScene();
    const camera = getCamera();

    const renderPass = new RenderPass(scene, camera);
    const outputPass = new OutputPass();
    const bloomComposer = getBloomComposer();
    const mixPass = new ShaderPass(
      new ShaderMaterial({
        uniforms: {
          baseTexture: { value: null },
          bloomTexture: { value: bloomComposer.renderTarget2.texture }
        },
        vertexShader: `
          varying vec2 vUv;
  
          void main() {
  
            vUv = uv;
  
            gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
  
          }
        `,
        fragmentShader: `
          uniform sampler2D baseTexture;
          uniform sampler2D bloomTexture;
  
          varying vec2 vUv;
  
          void main() {
  
            gl_FragColor = ( texture2D( baseTexture, vUv ) + vec4( 1.0 ) * texture2D( bloomTexture, vUv ) );
  
          }
        `,
        defines: {}
      }), 'baseTexture'
    );
    mixPass.needsSwap = true;

    //final composer
    const finalComposer = new EffectComposer(renderer);
    finalComposer.addPass(renderPass);
    finalComposer.addPass(mixPass);
    finalComposer.addPass(outputPass);
    finalComposerRef.current = finalComposer;
    return finalComposer;
  }, [getRenderer, getBloomComposer, getScene, getCamera])

  //bloom render
  const materialsRef = useRef<{ [key: string]: Material }>({});

  const bloomRender = useCallback(() => {
    const scene = getScene();
    const materials = materialsRef.current;
    const bloomLayer = bloomLayerRef.current;
    const bloomComposer = getBloomComposer();

    scene.traverse(object => {
      if (
        object instanceof Mesh &&
        bloomLayer.test(object.layers) === false
      ) {
        materials[object.uuid] = object.material;
        object.material = new MeshBasicMaterial({ color: 0x000000 });;
      }
    });

    bloomComposer.render();

    scene.traverse(object => {
      if (
        object instanceof Mesh &&
        materials[object.uuid]
      ) {
        object.material = materials[object.uuid];
        object.material.needsUpdate = true;
        delete materials[object.uuid];
      }
    });

    // render the entire scene, then render bloom scene on top
    getFinalComposer().render();
  }, [getScene, getBloomComposer, getFinalComposer])


  //animations
  const animationsRef = useRef<(() => void)[]>([]);

  const runAnimations = useCallback(() => {
    requestAnimationFrame(() => {
      animationsRef.current.forEach(fn => fn());
      render();
      runAnimations();
    });
  }, [])

  const addAnimation = useCallback((fn: () => void) => {
    animationsRef.current.push(fn);
  }, [])

  const removeAnimation = useCallback((fn: () => void) => {
    for (let i = 0; i < animationsRef.current.length; i++) {
      if (animationsRef.current[i] === fn) {
        animationsRef.current.splice(i, 1);
        break;
      }
    }
  }, [])

  const resize = useCallback(() => {
    const canvas = getCanvas();
    const renderer = getRenderer();
    const camera = getCamera();
    const bloomComposer = getBloomComposer();
    const finalComposer = getFinalComposer();

    const width = canvas.clientWidth;
    const height = canvas.clientHeight;

    const needResize = canvas.width !== width || canvas.height !== height;

    if (needResize) {
      renderer.setSize(width, height, false);
      bloomComposer.setSize(width, height);
      finalComposer.setSize(width, height);

      camera.aspect = width / height;
      camera.fov = getCameraFov();
      camera.updateProjectionMatrix();

      bloomRender();
    }
  }, [bloomRender, getCanvas, getRenderer, getCamera, getBloomComposer, getFinalComposer, getCameraFov]);

  const render = useCallback(() => {
    if (!isRenderingRef.current) {
      isRenderingRef.current = true;

      requestAnimationFrame(() => {
        bloomRender();
        isRenderingRef.current = false;
        setIsFirstRenderComplete(true);
      });
    }
  }, [bloomRender]);

  //run animations
  useEffect(() => {
    runAnimations();
  }, [runAnimations])

  //we use bloom params in react rendering
  const [bloomStrength, setBloomStrength] = useState(initialBloomStrength);
  const [bloomThreshold, setBloomThreshold] = useState(initialBloomRadius);
  const [bloomRadius, setBloomRadius] = useState(initialBloomThreshold);

  //also we must to synchronize bloom params with three.js
  useEffect(() => {
    const bloomPass = getBloomPass();
    bloomPass.strength = bloomStrength;
  }, [bloomStrength, getBloomPass])

  useEffect(() => {
    const bloomPass = getBloomPass();
    bloomPass.threshold = bloomThreshold;
  }, [bloomThreshold, getBloomPass])

  useEffect(() => {
    const bloomPass = getBloomPass();
    bloomPass.radius = bloomRadius;
  }, [bloomRadius, getBloomPass])

  const resetBloomParams = useCallback(() => {
    setBloomStrength(initialBloomStrength);
    setBloomThreshold(initialBloomThreshold);
    setBloomRadius(initialBloomRadius);
  }, [])

  return (
    <ThreeContext.Provider value={{
      getCamera,
      getScene,
      getRenderer,
      render,
      resize,
      addAnimation,
      removeAnimation,
      bloomStrength,
      bloomThreshold,
      bloomRadius,
      setBloomStrength,
      setBloomThreshold,
      setBloomRadius,
      resetBloomParams,
      isFirstRenderComplete
    }}>
      {children}
    </ThreeContext.Provider>
  )
}

export const useThree = () => {
  return useContext(ThreeContext);
}