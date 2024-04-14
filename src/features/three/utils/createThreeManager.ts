import { ThreeManager } from 'src/types';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import {
  Color, Layers, Material, Mesh, MeshBasicMaterial, PCFSoftShadowMap, Vector2,
  PerspectiveCamera, ReinhardToneMapping, Scene, ShaderMaterial, WebGLRenderer,
} from 'three';

/**
 * A function that creates a three manager object, which provides access to scene, camera and renderer
 * 
 * @param canvas a canvas element
 * @param onRender a function that calls after render complete 
 * @returns A three manager
 */
const createThreeManager = (canvas: HTMLCanvasElement, onRender: () => void): ThreeManager => {
  let isRendering = false;

  //scene
  const scene = new Scene();
  scene.background = new Color(0xffffff);

  let fieldOfView = 60;

  if (window.innerHeight > window.innerWidth) {
    fieldOfView = 80;
  }

  //camera
  const camera = new PerspectiveCamera(fieldOfView, canvas.offsetWidth / canvas.offsetHeight, 0.1, 200);
  camera.position.x = 0;
  camera.position.y = 15;
  camera.position.z = 20;
  camera.lookAt(0, 0, 0);
  camera.layers.enable(1);

  //renderer
  const renderer = new WebGLRenderer({ canvas, antialias: true });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFSoftShadowMap;
  renderer.toneMapping = ReinhardToneMapping;
  renderer.toneMappingExposure = 1.5;
  renderer.setClearColor(0x101000);

  //bloom
  const bloomLayer = new Layers();
  bloomLayer.set(1);

  const renderScene = new RenderPass(scene, camera);

  const bloomPass = new UnrealBloomPass(new Vector2(canvas.offsetWidth / canvas.offsetHeight), 1.5, 0.4, 0.85);
  bloomPass.threshold = 1;
  bloomPass.strength = 0.15;
  bloomPass.radius = 1;

  const bloomComposer = new EffectComposer(renderer);
  bloomComposer.renderToScreen = false;
  bloomComposer.addPass(renderScene);
  bloomComposer.addPass(bloomPass);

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

  const outputPass = new OutputPass();

  const finalComposer = new EffectComposer(renderer);
  finalComposer.addPass(renderScene);
  finalComposer.addPass(mixPass);
  finalComposer.addPass(outputPass);

  //animation
  const animations: (() => void)[] = [];

  const runAnimations = () => {
    const run = () => {
      requestAnimationFrame(() => {
        animations.forEach(fn => fn());
        render();
        run();
      });
    }
    run();
  }

  //bloom render
  const materials: { [key: string]: Material } = {};

  const bloomRender = () => {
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
    finalComposer.render();
  }

  //api
  const getScene = () => scene;

  const getCamera = () => camera;

  const getRenderer = () => renderer;

  const resize = () => {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;

    const needResize = canvas.width !== width || canvas.height !== height;

    if (needResize) {
      renderer.setSize(width, height, false);
      bloomComposer.setSize(width, height);
      finalComposer.setSize(width, height);
      camera.aspect = canvas.clientWidth / canvas.clientHeight;
      camera.updateProjectionMatrix();
      bloomRender();
    }
  }

  const render = () => {
    if (!isRendering) {
      isRendering = true;

      requestAnimationFrame(() => {
        bloomRender();
        isRendering = false;
        onRender();
      });
    }
  }

  const addAnimation = (fn: () => void) => {
    animations.push(fn);

    if (animations.length === 1) {
      runAnimations();
    }
  }

  return {
    resize,
    render,
    getCamera,
    getScene,
    getRenderer,
    addAnimation
  }
}

export default createThreeManager;