import { useThree } from './ThreeContext';
import { useGetCanvas } from './CanvasContext';
import { Layers, Vector2, ShaderMaterial } from 'three';
import { initialBloomParams, useBloomParams } from './BloomParamsContext';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass';
import React, { ReactNode, createContext, useCallback, useContext, useEffect, useRef } from 'react';

interface PostprocessingContextType {
  getBloomComposer(): EffectComposer,
  getFinalComposer(): EffectComposer,
  bloomLayer: Layers
}

export const PostprocessingContext = createContext<PostprocessingContextType | null>(null);

export function PostprocessingProvider({
  children
}: {
  children: ReactNode
}) {
  const getCanvas = useGetCanvas();
  const { getScene, getCamera, getRenderer } = useThree();

  //bloom layer
  const bloomLayerRef = useRef<Layers | null>(null);
  if (bloomLayerRef.current === null) {
    const bloomLayer = new Layers();
    bloomLayer.set(1);
    bloomLayerRef.current = bloomLayer;
  }

  //render pass
  const renderPassRef = useRef<RenderPass | null>(null);
  const getRenderPass = useCallback(() => {
    if (renderPassRef.current !== null) {
      return renderPassRef.current;
    }
    renderPassRef.current = new RenderPass(getScene(), getCamera());
    return renderPassRef.current;
  }, [getScene, getCamera])

  //bloom pass
  const bloomParams = useBloomParams();
  const bloomPassRef = useRef<UnrealBloomPass | null>(null);
  const getBloomPass = useCallback(() => {
    if (bloomPassRef.current !== null) {
      return bloomPassRef.current;
    }
    const canvas = getCanvas();
    if (canvas === null) {
      throw new Error("DOM nodes have not yet been created, so canvasRef.current will be null");
    }

    const { strength, threshold, radius } = initialBloomParams;
    bloomPassRef.current = new UnrealBloomPass(
      new Vector2(canvas.offsetWidth / canvas.offsetHeight),
      strength, radius, threshold
    );
    return bloomPassRef.current;
  }, [getCanvas])

  useEffect(() => {
    const bloomPass = getBloomPass();
    bloomPass.strength = bloomParams.strength;
    bloomPass.radius = bloomParams.radius;
    bloomPass.threshold = bloomParams.threshold;
  }, [getBloomPass, bloomParams])

  //bloom composer
  const bloomComposerRef = useRef<EffectComposer | null>(null);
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

  //mix pass
  const mixPassRef = useRef<ShaderPass | null>(null);
  const getMixPass = useCallback(() => {
    if (mixPassRef.current !== null) {
      return mixPassRef.current;
    }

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
    mixPassRef.current = mixPass;

    return mixPass;
  }, [getBloomComposer])

  //final composer
  const finalComposerRef = useRef<EffectComposer | null>(null);
  const getFinalComposer = useCallback(() => {
    if (finalComposerRef.current !== null) {
      return finalComposerRef.current;
    }

    const renderer = getRenderer();
    const scene = getScene();
    const camera = getCamera();

    const renderPass = new RenderPass(scene, camera);
    const outputPass = new OutputPass();
    const mixPass = getMixPass();

    //final composer
    const finalComposer = new EffectComposer(renderer);
    finalComposer.addPass(renderPass);
    finalComposer.addPass(mixPass);
    finalComposer.addPass(outputPass);
    finalComposerRef.current = finalComposer;
    return finalComposer;
  }, [getRenderer, getMixPass, getScene, getCamera])

  return (
    <PostprocessingContext.Provider value={{
      getBloomComposer,
      getFinalComposer,
      bloomLayer: bloomLayerRef.current,
    }}>
      {children}
    </PostprocessingContext.Provider>
  )
}

export const usePostprocessing = () => {
  const object = useContext(PostprocessingContext);
  if (!object) { throw new Error("usePostprocessing must be used within a Provider") }
  return object;
}