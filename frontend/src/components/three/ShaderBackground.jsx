import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Custom shader for light blueish-grey animated background
const vertexShader = `
  uniform float time;
  varying vec2 vUv;
  varying vec3 vPosition;
  
  void main() {
    vUv = uv;
    vPosition = position;
    
    vec3 pos = position;
    pos.y += sin(pos.x * 8.0 + time * 0.3) * 0.08;
    pos.x += cos(pos.y * 6.0 + time * 0.4) * 0.05;
    
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const fragmentShader = `
  uniform float time;
  uniform vec3 color1;
  uniform vec3 color2;
  uniform vec3 color3;
  varying vec2 vUv;
  
  void main() {
    vec2 uv = vUv;
    
    // Create smooth animated waves
    float wave1 = sin(uv.x * 5.0 + time * 0.2) * cos(uv.y * 4.0 + time * 0.15);
    float wave2 = sin(uv.x * 8.0 - time * 0.25) * cos(uv.y * 6.0 + time * 0.18);
    float pattern = (wave1 + wave2) * 0.5;
    
    // Mix colors smoothly for light blueish-grey aesthetic
    vec3 color = mix(color1, color2, pattern * 0.3 + 0.5);
    color = mix(color, color3, sin(time * 0.1 + uv.x * 2.0) * 0.15 + 0.5);
    
    // Add subtle vignette
    float vignette = 1.0 - length(uv - 0.5) * 0.4;
    color *= vignette;
    
    gl_FragColor = vec4(color, 1.0);
  }
`;

function ShaderPlane() {
  const mesh = useRef();

  // Light blueish-grey color palette
  const uniforms = useMemo(
    () => ({
      time: { value: 0 },
      color1: { value: new THREE.Color('#e8eef2') }, // Very light blue-grey
      color2: { value: new THREE.Color('#d4dde5') }, // Light blue-grey
      color3: { value: new THREE.Color('#e0e7ed') }, // Soft blue-grey
    }),
    []
  );

  useFrame((state) => {
    if (mesh.current) {
      uniforms.time.value = state.clock.elapsedTime;
    }
  });

  return (
    <mesh ref={mesh} position={[0, 0, 0]}>
      <planeGeometry args={[10, 10, 32, 32]} />
      <shaderMaterial
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

export const ShaderBackground = ({ className = '' }) => {
  // Check for WebGL support
  const hasWebGL = (() => {
    try {
      const canvas = document.createElement('canvas');
      return !!(
        window.WebGLRenderingContext &&
        (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
      );
    } catch (e) {
      return false;
    }
  })();

  const pixelRatio = Math.min(window.devicePixelRatio, 2);

  if (!hasWebGL) {
    // Fallback: Simple gradient background
    return (
      <div 
        className={`fixed inset-0 -z-10 ${className}`}
        style={{
          background: 'linear-gradient(135deg, #e8eef2 0%, #d4dde5 50%, #e0e7ed 100%)'
        }}
      />
    );
  }

  return (
    <div className={`fixed inset-0 -z-10 ${className}`}>
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        dpr={pixelRatio}
        gl={{ 
          antialias: true,
          alpha: false,
          powerPreference: 'high-performance'
        }}
      >
        <ShaderPlane />
      </Canvas>
    </div>
  );
};

export default ShaderBackground;
