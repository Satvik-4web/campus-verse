import React, { useRef, useMemo, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { OrbitControls, useGLTF, Environment, Lightformer } from '@react-three/drei';
import { EffectComposer, Bloom, Glitch, ChromaticAberration, Vignette } from '@react-three/postprocessing';
import * as THREE from 'three';

/** Eased 0..1 ramp between two scroll positions. Every phase below uses this,
 *  which is what keeps the whole sequence on one clock. */
const ramp = (x, a, b) => {
  const t = THREE.MathUtils.clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

const BurstParticles = ({ smoothScroll }) => {
  const count = 75;
  const mesh = useRef();
  const dummy = useMemo(() => new THREE.Object3D(), []);
  
  // Pre-calculate random spherical directions and speeds
  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos((Math.random() * 2) - 1);
      const x = Math.sin(phi) * Math.cos(theta);
      const y = Math.sin(phi) * Math.sin(theta);
      const z = Math.cos(phi);
      const speed = 0.5 + Math.random() * 2.5;
      const scale = Math.random() * 0.2 + 0.05;
      temp.push({ dir: new THREE.Vector3(x, y, z), speed, scale });
    }
    return temp;
  }, [count]);

  useFrame(() => {
    if (!mesh.current || !smoothScroll) return;
    const p = smoothScroll.get();
    
    // Runs with the shell dissolve rather than after it, so the headset comes
    // apart into motes instead of detonating.
    const burstProgress = ramp(p, 0.54, 0.86);
    if (burstProgress === 0 && mesh.current.material.opacity === 0) return;
    
    // Ease out explosion
    const easeOut = 1 - Math.pow(1 - burstProgress, 4);
    
    particles.forEach((particle, i) => {
      // Particles travel outward based on their unique speed
      const dist = easeOut * 5.5 * particle.speed;
      dummy.position.copy(particle.dir).multiplyScalar(dist);
      
      // Scale up rapidly then shrink away smoothly
      const currentScale = burstProgress === 0 ? 0 : particle.scale * 0.55 * Math.sin(burstProgress * Math.PI);
      dummy.scale.set(currentScale, currentScale, currentScale);
      
      // Orient the streak along its direction vector to look like a warp-speed light streak
      dummy.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), particle.dir.clone().normalize());
      
      dummy.updateMatrix();
      mesh.current.setMatrixAt(i, dummy.matrix);
    });
    
    mesh.current.instanceMatrix.needsUpdate = true;
    
    // Fade out material globally as the burst dissipates
    mesh.current.material.opacity = burstProgress === 0 ? 0 : Math.max(0, 1 - burstProgress) * 0.7;
  });

  return (
    <instancedMesh ref={mesh} args={[null, null, count]}>
      <boxGeometry args={[0.03, 0.03, 0.22]} />
      <meshStandardMaterial 
        color="#38bdf8" 
        emissive="#38bdf8" 
        emissiveIntensity={3} 
        transparent 
        depthWrite={false} 
        toneMapped={false} 
        envMapIntensity={0}
        blending={THREE.AdditiveBlending}
      />
    </instancedMesh>
  );
};

/**
 * Expanding ring left behind by the burst. Camera-facing, additive and
 * depth-write-free so it reads as light rather than as a disc of geometry.
 */
const ShockwaveRing = ({ smoothScroll, start, span, maxScale, thickness }) => {
  const ref = useRef();
  const matRef = useRef();

  useFrame(() => {
    if (!ref.current || !smoothScroll) return;
    const p = smoothScroll.get();
    const t = p <= start ? 0 : Math.min((p - start) / span, 1);

    // Fast out of the gate, coasting at the end.
    const ease = 1 - Math.pow(1 - t, 3);
    const scale = 0.15 + ease * maxScale;
    ref.current.scale.set(scale, scale, scale);

    // Invisible before it fires and once it has fully dissipated.
    matRef.current.opacity = t <= 0 || t >= 1 ? 0 : Math.pow(1 - t, 2.2) * 0.34;
  });

  return (
    <mesh ref={ref} scale={0}>
      <ringGeometry args={[1 - thickness, 1, 128]} />
      <meshBasicMaterial
        ref={matRef}
        color="#7dd3fc"
        transparent
        opacity={0}
        side={THREE.DoubleSide}
        depthWrite={false}
        toneMapped={false}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
};

/** Resting size of the headset. Owned here because useFrame writes scale every
 *  frame, so a JSX scale prop would fight it on every re-render. */
const BASE_SCALE = 0.88;

const GlowingHeadset = ({ smoothScroll }) => {
  const groupRef = useRef();
  const bodyRef = useRef();
  const materialsRef = useRef([]);
  const lastOpacity = useRef(-1);
  
  const { scene } = useGLTF('./meta-quest-3/source/Quest3.glb');

  const centeredModel = useMemo(() => {
    const cloned = scene.clone();
    const box = new THREE.Box3().setFromObject(cloned);
    const center = box.getCenter(new THREE.Vector3());
    cloned.position.set(-center.x, -center.y, -center.z);
    
    // Preserve the asset's authored textures, including its lenses and fabric.
    // Own the rendered materials so dissolving never mutates the cached GLTF.
    const mats = [];
    cloned.traverse((child) => {
      if (!child.isMesh) return;
      const prepare = (source) => {
        const material = source.clone();
        material.transparent = true;
        material.color.set('#527da9');
        material.roughness = 0.64;
        material.metalness = 0.18;
        material.envMapIntensity = 1.1;
        mats.push(material);
        return material;
      };
      child.material = Array.isArray(child.material)
        ? child.material.map(prepare)
        : prepare(child.material);
    });
    materialsRef.current = mats;
    
    return cloned;
  }, [scene]);

  useEffect(() => () => {
    centeredModel.traverse((child) => {
      if (!child.isMesh) return;
      const materials = Array.isArray(child.material) ? child.material : [child.material];
      materials.forEach((material) => material.dispose());
    });
  }, [centeredModel]);

  useFrame((state, delta) => {
    if (!smoothScroll) return;
    const p = smoothScroll.get();

    const handoff = ramp(p, 0.34, 0.78);
    const dissolve = ramp(p, 0.52, 0.82);

    if (groupRef.current) {
      const maxRot = 0.12;
      const pointerX = THREE.MathUtils.clamp((state.pointer.y * Math.PI) / 8, -maxRot, maxRot);
      const pointerY = THREE.MathUtils.clamp((state.pointer.x * Math.PI) / 8, -maxRot, maxRot);
      groupRef.current.rotation.x = THREE.MathUtils.damp(
        groupRef.current.rotation.x, THREE.MathUtils.lerp(-0.18 + pointerX, -0.12, handoff), 5, delta);
      groupRef.current.rotation.y = THREE.MathUtils.damp(
        groupRef.current.rotation.y, THREE.MathUtils.lerp(-0.42 + pointerY, 0.42, handoff), 5, delta);

      groupRef.current.rotation.z = 0.105 * (1 - handoff);
      const idleFloat = -0.32 + Math.sin(state.clock.elapsedTime * 0.75) * 0.045;
      const restY = THREE.MathUtils.lerp(idleFloat, 0, Math.min(p * 3, 1));
      
      const aspect = state.viewport.width / state.viewport.height;
      const scaleMultiplier = Math.min(1, aspect / 0.74);
      const currentBaseScale = BASE_SCALE * scaleMultiplier;

      groupRef.current.position.y = THREE.MathUtils.lerp(restY, 1.05, handoff);
      groupRef.current.position.z = THREE.MathUtils.lerp(0, -3.4, handoff);
      groupRef.current.scale.setScalar(THREE.MathUtils.lerp(currentBaseScale, currentBaseScale * 0.62, handoff));
    }

    if (bodyRef.current) {
      bodyRef.current.rotation.y = handoff * Math.PI * 0.9;

      const opacity = Math.max(0, 1 - dissolve);
      bodyRef.current.visible = opacity > 0.002;
      
      // Only iterate flat array if opacity changed
      if (Math.abs(lastOpacity.current - opacity) > 0.005) {
        lastOpacity.current = opacity;
        const mats = materialsRef.current;
        const dw = opacity > 0.9;
        for (let i = 0; i < mats.length; i++) {
          mats[i].opacity = opacity;
          mats[i].depthWrite = dw;
        }
      }
    }
  });

  return (
    <group ref={groupRef}>
      <group ref={bodyRef}>
        <group scale={20}>
          <primitive object={centeredModel} />
        </group>
      </group>

      <BurstParticles smoothScroll={smoothScroll} />
      <ShockwaveRing smoothScroll={smoothScroll} start={0.56} span={0.34} maxScale={9} thickness={0.012} />
    </group>
  );
};

const BrightParticles = () => {
  const count = 36;
  const mesh = useRef();
  const dummy = useMemo(() => new THREE.Object3D(), []);
  
  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * 40;
      const y = (Math.random() - 0.5) * 40;
      const z = (Math.random() - 0.5) * 40;
      const speed = 0.05 + Math.random() * 0.2;
      const scale = 0.5 + Math.random() * 1.5;
      temp.push({ x, y, z, speed, scale });
    }
    return temp;
  }, [count]);

  useFrame((state, delta) => {
    if (!mesh.current) return;
    particles.forEach((particle, i) => {
      particle.z += particle.speed * delta * 12;
      if (particle.z > 20) particle.z = -20;
      
      dummy.position.set(particle.x, particle.y, particle.z);
      dummy.rotation.x += delta;
      dummy.rotation.y += delta;
      dummy.scale.set(particle.scale, particle.scale, particle.scale);
      dummy.updateMatrix();
      mesh.current.setMatrixAt(i, dummy.matrix);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
    
    const targetRotationX = (state.pointer.y * Math.PI) / 16;
    const targetRotationY = (state.pointer.x * Math.PI) / 16;
    mesh.current.rotation.x = THREE.MathUtils.damp(mesh.current.rotation.x, targetRotationX, 2, delta);
    mesh.current.rotation.y = THREE.MathUtils.damp(mesh.current.rotation.y, targetRotationY, 2, delta);
  });

  return (
    <instancedMesh ref={mesh} args={[null, null, count]}>
      <sphereGeometry args={[0.02, 8, 8]} />
      <meshStandardMaterial 
        color="#38bdf8" 
        emissive="#38bdf8" 
        emissiveIntensity={1.5} 
        transparent 
        opacity={0.6}
        depthWrite={false} 
        envMapIntensity={0}
        blending={THREE.AdditiveBlending}
        toneMapped={false} 
      />
    </instancedMesh>
  );
};

const Scene = ({ smoothScroll, isTransitioning }) => {

  useFrame((state, delta) => {
    if (smoothScroll) {
      const p = Math.min(smoothScroll.get(), 1);
      const targetZ = 8 - Math.sin(p * Math.PI) * 1.15;
      state.camera.position.z = THREE.MathUtils.damp(state.camera.position.z, targetZ, 3, delta);
    }
  });

  return (
    <>
      <hemisphereLight intensity={0.85} color="#bddfff" groundColor="#234189" />
      <directionalLight position={[-2, 1, 5]} intensity={1.55} color="#acdfff" />
      <directionalLight position={[3, 2, -3]} intensity={5} color="#39ddff" />
      <directionalLight position={[-4, -1, -2]} intensity={4} color="#286aff" />
      <spotLight position={[-4, 6, 5]} angle={0.65} penumbra={1} intensity={55} color="#c7e7ff" />
      <spotLight position={[5, 1, 2]} angle={0.7} penumbra={1} intensity={40} color="#65c8ff" />

      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={2.5} color="#ffffff" position={[-4, 4, 4]} rotation={[0, Math.PI / 4, 0]} scale={[5, 7, 1]} />
        <Lightformer form="rect" intensity={1.2} color="#dbeafe" position={[4, 1, 3]} rotation={[0, -Math.PI / 4, 0]} scale={[3, 6, 1]} />
        <Lightformer form="rect" intensity={2} color="#ffffff" position={[0, 5, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[6, 3, 1]} />
        <Lightformer form="rect" intensity={3} color="#70baff" position={[1, 2, -4]} rotation={[0, Math.PI, 0]} scale={[5, 2, 1]} />
      </Environment>

      <BrightParticles />
      <GlowingHeadset smoothScroll={smoothScroll} isTransitioning={isTransitioning} />

      <EffectComposer disableNormalPass multisampling={4}>
        <Bloom luminanceThreshold={1.2} mipmapBlur intensity={0.18} />
        <Vignette eskil={false} offset={0.1} darkness={0.65} />
        {isTransitioning && (
           <>
             <Glitch 
               delay={[0.1, 0.5]}
               duration={[0.1, 0.3]}
               strength={[0.1, 0.5]}
               active={isTransitioning} 
               ratio={0.8}
             />
             <ChromaticAberration offset={[0.02, 0.002]} />
           </>
        )}
      </EffectComposer>

      <OrbitControls 
        enableZoom={false} 
        enablePan={false}
        autoRotate={false}
        enableRotate={false} 
      />
    </>
  );
};

export default Scene;
useGLTF.preload('./meta-quest-3/source/Quest3.glb');

