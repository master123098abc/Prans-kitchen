import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export function FlyingBee() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    // SCENE SETUP
    const scene = new THREE.Scene();
    
    // Camera
    const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 10;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    
    // Config for lighting
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.5;
    
    renderer.domElement.id = 'bee-canvas';
    renderer.domElement.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 100;
    `;
    mountRef.current.appendChild(renderer.domElement);

    // ENVIRONMENT MAP
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    pmremGenerator.compileEquirectangularShader();
    const envTexture = pmremGenerator.fromScene(new RoomEnvironment()).texture;
    scene.environment = envTexture;
    scene.background = null;

    // LIGHTING
    // Bright ambient light
    const ambientLight = new THREE.AmbientLight(0xffffff, 2.5);
    scene.add(ambientLight);

    // Main directional light
    const dirLight1 = new THREE.DirectionalLight(0xffffff, 2.0);
    dirLight1.position.set(5, 10, 5);
    scene.add(dirLight1);

    // Front fill light
    const dirLight2 = new THREE.DirectionalLight(0xffffcc, 1.5);
    dirLight2.position.set(-5, 5, 10);
    scene.add(dirLight2);

    // BEE HIERARCHY
    const beeGroup = new THREE.Group(); 
    scene.add(beeGroup);

    let leftWing: THREE.Object3D | null = null;
    let rightWing: THREE.Object3D | null = null;
    let isLoaded = false;

    // LOAD MODEL
    const loader = new GLTFLoader();
    loader.setCrossOrigin('anonymous');
    
    // Encode the URL properly to avoid "Failed to fetch" in strict browsers like Safari
    const glbUrl = 'https://wrnyeppffiawwelmrbge.supabase.co/storage/v1/object/public/assets/flying_bee%20%281%29.glb';
    
    loader.load(glbUrl, (gltf) => {
      const model = gltf.scene;
      
      const scaleTransform = window.innerWidth < 768 ? 0.25 : 0.45;
      model.scale.set(scaleTransform, scaleTransform, scaleTransform);

      model.traverse((child) => {
        if ((child as any).isMesh) {
          const mesh = child as THREE.Mesh;
          const material = mesh.material as THREE.MeshStandardMaterial;
          
          if (material) {
            material.envMap = envTexture;
            material.envMapIntensity = 1.0;
            material.roughness = 0.7;
            material.metalness = 0.1;
            material.color.setHex(0xffffff);
            material.needsUpdate = true;
            
            if (gltf.parser) {
              gltf.parser.getDependency('texture', 0).then((tex: any) => {
                if (tex) {
                  tex.colorSpace = THREE.SRGBColorSpace;
                  tex.flipY = false;
                  material.map = tex;
                  material.needsUpdate = true;
                }
              }).catch(() => {});
              
              gltf.parser.getDependency('texture', 2).then((tex: any) => {
                if (tex) {
                  tex.flipY = false;
                  material.normalMap = tex;
                  material.needsUpdate = true;
                }
              }).catch(() => {});
            }
            
            if (material.map) {
              material.map.colorSpace = THREE.SRGBColorSpace;
              material.map.needsUpdate = true;
            }
            if (material.color) {
              mesh.castShadow = true;
            }
          }
        }
        if (child.name.toLowerCase().includes('left') && child.name.toLowerCase().includes('wing')) {
          leftWing = child;
        }
        if (child.name.toLowerCase().includes('right') && child.name.toLowerCase().includes('wing')) {
          rightWing = child;
        }
      });

      beeGroup.add(model);
      isLoaded = true;
    }, 
    undefined, 
    (error) => {
      console.error('Error loading bee model:', error);
    });

    const waypoints = [
      {s:0.00, x:0.50, y:0.05},
      {s:0.12, x:0.80, y:0.15},
      {s:0.25, x:0.20, y:0.28},
      {s:0.37, x:0.75, y:0.40},
      {s:0.50, x:0.15, y:0.53},
      {s:0.62, x:0.70, y:0.65},
      {s:0.75, x:0.20, y:0.77},
      {s:0.87, x:0.75, y:0.88},
      {s:1.00, x:0.85, y:0.95},
    ];

    const getScrollPercent = () => {
      const scrollTop = Math.max(window.pageYOffset, document.documentElement.scrollTop, document.body.scrollTop);
      const docHeight = Math.max(document.body.scrollHeight, document.body.offsetHeight, document.documentElement.clientHeight, document.documentElement.scrollHeight, document.documentElement.offsetHeight) - window.innerHeight;
      return docHeight > 0 ? scrollTop / docHeight : 0;
    };

    let currentX = window.innerWidth * 0.5;
    let currentY = window.innerHeight * 0.08;
    let targetX = currentX;
    let targetY = currentY;
    let currentRotY = 0;
    let targetRotY = 0;
    let currentTiltZ = 0;
    let targetTiltZ = 0;

    const clock = new THREE.Clock();

    function getVisibleBounds() {
      const vFOV = THREE.MathUtils.degToRad(camera.fov);
      const height = 2 * Math.tan(vFOV / 2) * camera.position.z;
      const width = height * camera.aspect;
      return { width, height };
    }

    const updateBeePosition = () => {
      const scrollPercent = getScrollPercent();
      
      let WP1 = waypoints[0];
      let WP2 = waypoints[waypoints.length - 1];
      
      for (let i = 0; i < waypoints.length - 1; i++) {
        if (scrollPercent >= waypoints[i].s && scrollPercent <= waypoints[i+1].s) {
          WP1 = waypoints[i];
          WP2 = waypoints[i+1];
          break;
        }
      }

      let percentageBetween = (scrollPercent - WP1.s) / (WP2.s - WP1.s);
      if (isNaN(percentageBetween)) percentageBetween = 0;
      
      const xPercent = WP1.x + (WP2.x - WP1.x) * percentageBetween;
      const yPercent = WP1.y + (WP2.y - WP1.y) * percentageBetween;
      
      targetX = xPercent * window.innerWidth;
      targetY = yPercent * window.innerHeight;

      if (targetX > currentX + 5) {
        targetRotY = 0;
        targetTiltZ = THREE.MathUtils.degToRad(-15);
      } else if (targetX < currentX - 5) {
        targetRotY = Math.PI;
        targetTiltZ = THREE.MathUtils.degToRad(15);
      } else {
        targetTiltZ = 0;
      }

      if (scrollPercent >= 0.95) {
        targetRotY = Math.PI; // Full 180 deg
      }
    };

    let animationFrameId: number;

    function animate() {
      animationFrameId = requestAnimationFrame(animate);
      updateBeePosition();
      
      if (isLoaded) {
        const time = clock.getElapsedTime();
        
        currentX += (targetX - currentX) * 0.08;
        currentY += (targetY - currentY) * 0.08;

        const bounds = getVisibleBounds();
        const beeWorldX = (currentX / window.innerWidth - 0.5) * bounds.width;
        const beeWorldY = (0.5 - currentY / window.innerHeight) * bounds.height;
        
        beeGroup.position.set(beeWorldX, beeWorldY, 0);

        let diff = targetRotY - currentRotY;
        while (diff < -Math.PI) diff += Math.PI * 2;
        while (diff > Math.PI) diff -= Math.PI * 2;
        currentRotY += diff * 0.08;

        currentTiltZ += (targetTiltZ - currentTiltZ) * 0.08;
        
        beeGroup.rotation.y = currentRotY;
        beeGroup.rotation.z = currentTiltZ;

        if (leftWing) leftWing.rotation.z = Math.sin(time * 15) * 0.5;
        if (rightWing) rightWing.rotation.z = -Math.sin(time * 15) * 0.5;
      }
      
      renderer.render(scene, camera);
    }
    
    updateBeePosition();
    currentX = targetX;
    currentY = targetY;
    
    animate();

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);

      if (isLoaded && beeGroup.children.length > 0) {
        const scaleTransform = window.innerWidth < 768 ? 0.25 : 0.45;
        beeGroup.children[0].scale.set(scaleTransform, scaleTransform, scaleTransform);
      }
      updateBeePosition();
    };

    window.addEventListener('scroll', updateBeePosition, { passive: true });
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('scroll', updateBeePosition);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div ref={mountRef} />
  );
}
