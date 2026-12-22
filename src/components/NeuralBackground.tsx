import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Builds a single BufferGeometry representing the 12 thin edges of a unit cube (1x1x1)
 * so we can render hundreds of glowing copper edges in one InstancedMesh draw call.
 */
function createCubeEdgeFrameGeometry(thickness = 0.016): THREE.BufferGeometry {
  const half = 0.5;
  const bars: THREE.BoxGeometry[] = [];
  const offsets = [-half, half];

  // 4 edges along X
  for (const y of offsets) {
    for (const z of offsets) {
      const g = new THREE.BoxGeometry(1, thickness, thickness);
      g.translate(0, y, z);
      bars.push(g);
    }
  }
  // 4 edges along Y
  for (const x of offsets) {
    for (const z of offsets) {
      const g = new THREE.BoxGeometry(thickness, 1, thickness);
      g.translate(x, 0, z);
      bars.push(g);
    }
  }
  // 4 edges along Z
  for (const x of offsets) {
    for (const y of offsets) {
      const g = new THREE.BoxGeometry(thickness, thickness, 1);
      g.translate(x, y, 0);
      bars.push(g);
    }
  }

  // Merge 12 edge bars into one BufferGeometry
  let totalVerts = 0;
  let totalIndices = 0;
  for (const b of bars) {
    totalVerts += b.attributes.position.count;
    totalIndices += b.index ? b.index.count : 0;
  }

  const positions = new Float32Array(totalVerts * 3);
  const indices = new Uint32Array(totalIndices);
  let vOffset = 0;
  let iOffset = 0;

  for (const b of bars) {
    const posAttr = b.attributes.position;
    positions.set(posAttr.array as Float32Array, vOffset * 3);
    if (b.index) {
      const idxArr = b.index.array;
      for (let i = 0; i < idxArr.length; i++) {
        indices[iOffset + i] = idxArr[i] + vOffset;
      }
      iOffset += idxArr.length;
    }
    vOffset += posAttr.count;
    b.dispose();
  }

  const merged = new THREE.BufferGeometry();
  merged.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  merged.setIndex(new THREE.BufferAttribute(indices, 1));
  return merged;
}

interface BlockMeta {
  gx: number;
  gz: number;
  baseX: number;
  baseZ: number;
  width: number;
  depth: number;
  baseHeight: number;
  phase: number;
  hasEdge: boolean;
  edgeIdx: number;
  curLift: number;
  curTiltX: number;
  curTiltZ: number;
}

export function NeuralBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const isMobile = window.innerWidth < 768;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x08090a, 0.036);

    const camera = new THREE.PerspectiveCamera(
      46,
      window.innerWidth / window.innerHeight,
      0.1,
      120
    );
    camera.position.set(0, 11.5, 17.5);
    camera.lookAt(0, 0, -2);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: !isMobile,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(isMobile ? 1 : Math.min(window.devicePixelRatio, 1.75));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    container.appendChild(renderer.domElement);

    // Lighting: Deep dark studio + warm copper & burnt-orange gap lights
    const ambient = new THREE.AmbientLight(0x111315, 1.4);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xf4f1eb, 1.15);
    keyLight.position.set(10, 18, 12);
    scene.add(keyLight);

    const copperFill = new THREE.PointLight(0xd97736, 24, 34, 1.6);
    copperFill.position.set(-5, 3.5, 2);
    scene.add(copperFill);

    const copperAccent = new THREE.PointLight(0xb96d42, 20, 32, 1.6);
    copperAccent.position.set(6, 2.5, -4);
    scene.add(copperAccent);

    // Cursor-reactive warm copper light
    const cursorLight = new THREE.PointLight(0xd97736, 22, 18, 1.7);
    cursorLight.position.set(0, 3.2, 0);
    scene.add(cursorLight);

    // Subtle warm under-glow plane in the gaps beneath blocks
    const gapPlaneGeo = new THREE.PlaneGeometry(54, 42);
    const gapPlaneMat = new THREE.MeshBasicMaterial({
      color: 0x96552f,
      transparent: true,
      opacity: 0.08,
    });
    const gapPlane = new THREE.Mesh(gapPlaneGeo, gapPlaneMat);
    gapPlane.rotation.x = -Math.PI / 2;
    gapPlane.position.y = -0.35;
    scene.add(gapPlane);

    // Grid of 3D Charcoal & Black Rectangular Blocks
    const cols = isMobile ? 12 : 20;
    const rows = isMobile ? 10 : 16;
    const spacing = 1.52;
    const totalBlocks = cols * rows;

    const boxGeo = new THREE.BoxGeometry(1, 1, 1);
    const blockMat = new THREE.MeshStandardMaterial({
      color: 0x0e1013,
      metalness: 0.84,
      roughness: 0.36,
    });
    const blockMesh = new THREE.InstancedMesh(boxGeo, blockMat, totalBlocks);
    blockMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);

    // Thin glowing copper edge frames on ~38% of blocks
    const blocks: BlockMeta[] = [];
    let edgeCount = 0;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const gx = c - (cols - 1) / 2;
        const gz = r - (rows - 1) / 2;
        const hasEdge = (c * 7 + r * 13) % 5 < 2;
        blocks.push({
          gx,
          gz,
          baseX: gx * spacing + ((c % 2) - 0.5) * 0.08,
          baseZ: gz * spacing + ((r % 2) - 0.5) * 0.08,
          width: 0.95 + ((c * 3 + r) % 4) * 0.14,
          depth: 0.95 + ((r * 3 + c) % 4) * 0.14,
          baseHeight: 0.8 + ((c * 11 + r * 17) % 10) * 0.34,
          phase: (c * 0.7 + r * 0.9) % (Math.PI * 2),
          hasEdge,
          edgeIdx: hasEdge ? edgeCount++ : -1,
          curLift: 0,
          curTiltX: 0,
          curTiltZ: 0,
        });
      }
    }

    const edgeGeo = createCubeEdgeFrameGeometry(0.015);
    const edgeMat = new THREE.MeshBasicMaterial({
      color: 0xd97736,
      transparent: true,
      opacity: 0.42,
    });
    const edgeMesh = new THREE.InstancedMesh(edgeGeo, edgeMat, edgeCount);
    edgeMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);

    // Landscape container tilted slightly for cinematic perspective
    const landscapeGroup = new THREE.Group();
    landscapeGroup.rotation.y = -0.32;
    landscapeGroup.add(blockMesh);
    landscapeGroup.add(edgeMesh);
    landscapeGroup.add(gapPlane);
    scene.add(landscapeGroup);

    // Scroll-driven state via GSAP ScrollTrigger
    const scrollState = {
      camX: 0,
      camY: 11.5,
      camZ: 17.5,
      lookY: 0,
      rotY: -0.32,
      spread: 1.0,
      heightScale: 1.0,
      partCenter: 0.0,
      organize: 0.0,
      edgeOpacity: 0.42,
      copperPower: 14,
      gapOpacity: 0.05,
    };

    const triggers: ScrollTrigger[] = [];

    if (!prefersReducedMotion) {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: document.body,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.25,
        },
      });

      // ABOUT: Camera moves closer, blocks rise & separate
      tl.to(scrollState, {
        camY: 9.2,
        camZ: 14.5,
        rotY: -0.18,
        spread: 1.12,
        heightScale: 1.15,
        edgeOpacity: 0.76,
        duration: 1,
      })
        // SKILLS: Organized dimensional composition, copper lighting more prominent
        .to(scrollState, {
          camY: 8.4,
          camZ: 13.5,
          rotY: 0.08,
          spread: 1.18,
          organize: 0.85,
          edgeOpacity: 0.85,
          copperPower: 28,
          gapOpacity: 0.12,
          duration: 1,
        })
        // PROJECTS: Camera travels through, center blocks part aside cleanly
        .to(scrollState, {
          camY: 6.8,
          camZ: 11.5,
          lookY: 0.6,
          rotY: 0.22,
          spread: 1.22,
          partCenter: 1.0,
          organize: 0.35,
          duration: 1.1,
        })
        // CERTIFICATIONS & SOCIAL: Deeper architectural perspective
        .to(scrollState, {
          camY: 8.5,
          camZ: 14.0,
          rotY: -0.12,
          partCenter: 0.45,
          heightScale: 0.95,
          edgeOpacity: 0.65,
          duration: 1,
        })
        // CONTACT: Simplified, serene final composition
        .to(scrollState, {
          camY: 10.5,
          camZ: 16.5,
          lookY: 0,
          rotY: -0.24,
          spread: 1.05,
          partCenter: 0.2,
          heightScale: 0.72,
          edgeOpacity: 0.5,
          copperPower: 16,
          gapOpacity: 0.06,
          duration: 1,
        });

      if (tl.scrollTrigger) triggers.push(tl.scrollTrigger);
    }

    let targetMouseX = 0;
    let targetMouseY = 0;
    let smoothMouseX = 0;
    let smoothMouseY = 0;
    let isVisible = !document.hidden;

    const onMouseMove = (e: MouseEvent) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onVisibilityChange = () => {
      isVisible = !document.hidden;
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('visibilitychange', onVisibilityChange);
    window.addEventListener('resize', onResize);

    const dummy = new THREE.Object3D();
    const edgeDummy = new THREE.Object3D();
    const clock = new THREE.Clock();
    let rafId = 0;

    const updateInstances = (t: number) => {
      // Cursor world projection on the landscape plane
      const cursorWorldX = smoothMouseX * 10;
      const cursorWorldZ = smoothMouseY * 8;

      for (let i = 0; i < blocks.length; i++) {
        const b = blocks[i];

        // Part center blocks during Projects section
        const centerDist = Math.abs(b.gx);
        const partPush =
          scrollState.partCenter * Math.max(0, 1 - centerDist / 5) * (b.gx >= 0 ? 2.4 : -2.4);

        const px = b.baseX * scrollState.spread + partPush;
        const pz = b.baseZ * scrollState.spread;

        // Proximity reaction to cursor
        const dx = px - cursorWorldX;
        const dz = pz - cursorWorldZ;
        const dist = Math.hypot(dx, dz);
        const proximity = Math.max(0, 1 - dist / 5.2);

        const targetLift = prefersReducedMotion
          ? 0
          : proximity * 1.15 + Math.sin(t * 0.8 + b.phase) * 0.14;
        const targetTiltX = prefersReducedMotion ? 0 : proximity * (dz * 0.035);
        const targetTiltZ = prefersReducedMotion ? 0 : proximity * (-dx * 0.035);

        b.curLift += (targetLift - b.curLift) * 0.08;
        b.curTiltX += (targetTiltX - b.curTiltX) * 0.08;
        b.curTiltZ += (targetTiltZ - b.curTiltZ) * 0.08;

        // Organize height smoothly in Skills section
        const organizedH = 1.6 + Math.sin(b.gx * 0.6 + b.gz * 0.6) * 0.5;
        const h =
          (b.baseHeight * (1 - scrollState.organize) +
            organizedH * scrollState.organize) *
            scrollState.heightScale +
          b.curLift;

        dummy.position.set(px, h * 0.5 - 0.3, pz);
        dummy.rotation.set(b.curTiltX, 0, b.curTiltZ);
        dummy.scale.set(b.width, Math.max(0.3, h), b.depth);
        dummy.updateMatrix();
        blockMesh.setMatrixAt(i, dummy.matrix);

        if (b.hasEdge) {
          edgeDummy.position.copy(dummy.position);
          edgeDummy.rotation.copy(dummy.rotation);
          edgeDummy.scale.set(
            b.width * 1.005,
            Math.max(0.3, h) * 1.005,
            b.depth * 1.005
          );
          edgeDummy.updateMatrix();
          edgeMesh.setMatrixAt(b.edgeIdx, edgeDummy.matrix);
        }
      }

      blockMesh.instanceMatrix.needsUpdate = true;
      edgeMesh.instanceMatrix.needsUpdate = true;
    };

    const animate = () => {
      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(animate);
      }
      if (!isVisible) return;

      const t = clock.getElapsedTime();

      // Smooth inertia on mouse movement
      smoothMouseX += (targetMouseX - smoothMouseX) * 0.055;
      smoothMouseY += (targetMouseY - smoothMouseY) * 0.055;

      updateInstances(t);

      // Gentle flicker + cursor proximity lighting
      const flicker = prefersReducedMotion
        ? 1
        : 0.92 + Math.sin(t * 2.1) * 0.05 + Math.cos(t * 3.7) * 0.03;
      copperFill.intensity = scrollState.copperPower * flicker;
      copperAccent.intensity = scrollState.copperPower * 0.85 * flicker;
      cursorLight.position.set(smoothMouseX * 8, 3.4, smoothMouseY * 6);
      edgeMat.opacity = scrollState.edgeOpacity;
      gapPlaneMat.opacity = scrollState.gapOpacity;

      landscapeGroup.rotation.y +=
        (scrollState.rotY + smoothMouseX * 0.08 - landscapeGroup.rotation.y) * 0.05;

      camera.position.x +=
        (scrollState.camX + smoothMouseX * 1.6 - camera.position.x) * 0.05;
      camera.position.y +=
        (scrollState.camY - smoothMouseY * 1.1 - camera.position.y) * 0.05;
      camera.position.z += (scrollState.camZ - camera.position.z) * 0.05;
      camera.lookAt(smoothMouseX * 0.5, scrollState.lookY, -1.5);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      triggers.forEach((st) => st.kill());
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('resize', onResize);
      boxGeo.dispose();
      blockMat.dispose();
      edgeGeo.dispose();
      edgeMat.dispose();
      gapPlaneGeo.dispose();
      gapPlaneMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#08090A]">
      <div ref={containerRef} className="absolute inset-0 h-full w-full" />
      {/* Stronger central negative-space vignette so Hero text & portrait stay crisp */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(8,9,10,0.45)_0%,rgba(8,9,10,0.88)_100%)]" />
    </div>
  );
}
