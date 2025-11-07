import { useRef, useMemo, useState, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as random from 'maath/random/dist/maath-random.esm';
import * as THREE from 'three';

function ParticleField() {
  const ref = useRef();
  const { viewport, pointer } = useThree();
  const [isActive, setIsActive] = useState(true);
  
  // Generate random sphere of particles with varied colors
  const [sphere, colors] = useMemo(() => {
    const count = 5000;
    const positions = random.inSphere(new Float32Array(count), { radius: 1.2 });
    
    // Create color gradient (blue to cyan)
    const cols = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const t = Math.random();
      cols[i] = t; // Use for color variation
    }
    
    return [positions, cols];
  }, []);

  // Pause animation when tab is not visible
  useEffect(() => {
    const handleVisibilityChange = () => {
      setIsActive(!document.hidden);
    };
    
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, []);

  // Rotate particles with mouse parallax
  useFrame((state, delta) => {
    if (!ref.current || !isActive) return;
    
    // Smooth rotation
    ref.current.rotation.x -= delta / 10;
    ref.current.rotation.y -= delta / 15;
    
    // Mouse parallax effect (subtle)
    const targetRotationX = pointer.y * 0.1;
    const targetRotationY = pointer.x * 0.1;
    
    ref.current.rotation.x = THREE.MathUtils.lerp(
      ref.current.rotation.x,
      ref.current.rotation.x + targetRotationX * delta,
      0.1
    );
    ref.current.rotation.y = THREE.MathUtils.lerp(
      ref.current.rotation.y,
      ref.current.rotation.y + targetRotationY * delta,
      0.1
    );
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#3b82f6"
          size={0.0025}
          sizeAttenuation={true}
          depthWrite={false}
          opacity={0.8}
          blending={THREE.AdditiveBlending}
        />
      </Points>
    </group>
  );
}

export const HeroCanvas = () => {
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

  // Check device pixel ratio to avoid high-DPR slowdowns
  const pixelRatio = Math.min(window.devicePixelRatio, 2);

  if (!hasWebGL) {
    // Fallback: simple gradient background with animated SVG
    return (
      <div className="absolute inset-0 bg-gradient-to-br from-primary-50 to-blue-100 opacity-30">
        <svg className="w-full h-full opacity-20" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <radialGradient id="grad1" cx="50%" cy="50%" r="50%">
              <stop offset="0%" style={{ stopColor: '#3b82f6', stopOpacity: 0.8 }} />
              <stop offset="100%" style={{ stopColor: '#1d4ed8', stopOpacity: 0.2 }} />
            </radialGradient>
          </defs>
          <circle cx="50" cy="50" r="40" fill="url(#grad1)" />
        </svg>
      </div>
    );
  }

  return (
    <div className="absolute inset-0">
      <Canvas
        camera={{ position: [0, 0, 1], fov: 75 }}
        dpr={pixelRatio}
        style={{ background: 'transparent' }}
        gl={{ 
          antialias: false, // Disable for better performance
          alpha: true,
          powerPreference: 'high-performance'
        }}
      >
        <ParticleField />
      </Canvas>
    </div>
  );
};
