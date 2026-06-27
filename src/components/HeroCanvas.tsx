"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * HeroCanvas — Three.js 3D candlestick market chart.
 * - Procedural random-walk with mean-reversion (never repeats)
 * - Infinite left-scrolling candles with recycling
 * - Volume bars beneath, glowing gold trend line, periodic breakout flashes
 * - Reflective floor + grid + floating particles + fog
 * - Cinematic isometric tilt + mouse parallax orbit
 */
export default function HeroCanvas() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount || typeof window === "undefined") return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // ── SCENE ──
    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x070809, 18, 60);

    // ── CAMERA (cinematic isometric tilt) ──
    const camera = new THREE.PerspectiveCamera(38, mount.clientWidth / mount.clientHeight, 0.1, 200);
    camera.position.set(8, 10, 18);
    camera.lookAt(0, 1.5, 0);

    // ── RENDERER ──
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    // ── LIGHTING ──
    const ambient = new THREE.AmbientLight(0xffffff, 0.35);
    scene.add(ambient);

    const dir = new THREE.DirectionalLight(0xfff3d0, 0.7);
    dir.position.set(12, 14, 8);
    scene.add(dir);

    // Green ground glow
    const greenPool = new THREE.PointLight(0x1fcf8f, 2.4, 30, 1.8);
    greenPool.position.set(0, 0.5, -2);
    scene.add(greenPool);

    // Gold accent light from upper right
    const goldKey = new THREE.PointLight(0xe7c873, 1.2, 30, 1.6);
    goldKey.position.set(8, 6, 6);
    scene.add(goldKey);

    // ── FLOOR (reflective dark plane) ──
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(80, 80),
      new THREE.MeshStandardMaterial({
        color: 0x0b0d10,
        metalness: 0.6,
        roughness: 0.35,
      })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.6;
    scene.add(floor);

    // ── GRID ──
    const grid = new THREE.GridHelper(80, 40, 0x1c2027, 0x14181e);
    grid.position.y = -0.59;
    scene.add(grid);

    // ── PRICE DATA (procedural mean-reverting random walk) ──
    const TOTAL_CANDLES = 56;
    const SPACING = 0.42;
    const baseline = 100;

    interface Candle {
      mesh: THREE.Mesh;
      wick: THREE.Mesh;
      volume: THREE.Mesh;
      open: number;
      close: number;
      high: number;
      low: number;
      vol: number;
      x: number;
      flashGroup?: THREE.Group | null;
      flashTime?: number;
    }

    const candles: Candle[] = [];
    const candleMat = (isUp: boolean) =>
      new THREE.MeshStandardMaterial({
        color: isUp ? 0x1fcf8f : 0xef5b6b,
        emissive: isUp ? 0x0c5238 : 0x551c22,
        emissiveIntensity: 0.45,
        metalness: 0.35,
        roughness: 0.4,
      });
    const wickMat = (isUp: boolean) =>
      new THREE.MeshStandardMaterial({
        color: isUp ? 0x4fe0a8 : 0xff8794,
        emissive: isUp ? 0x0c5238 : 0x551c22,
        emissiveIntensity: 0.7,
      });
    const volMat = (isUp: boolean) =>
      new THREE.MeshStandardMaterial({
        color: isUp ? 0x1fcf8f : 0xef5b6b,
        emissive: isUp ? 0x0c5238 : 0x551c22,
        emissiveIntensity: 0.3,
        transparent: true,
        opacity: 0.55,
      });

    let lastClose = baseline;

    const makeOHLC = () => {
      // Mean-reverting random walk
      const drift = (baseline - lastClose) * 0.04;
      const shock = (Math.random() - 0.5) * 2.6;
      const open = lastClose;
      const close = Math.max(40, Math.min(160, lastClose + drift + shock));
      const high = Math.max(open, close) + Math.random() * 1.4;
      const low = Math.min(open, close) - Math.random() * 1.4;
      const vol = 0.3 + Math.random() * 1.2 + Math.abs(close - open) * 0.2;
      lastClose = close;
      return { open, close, high, low, vol };
    };

    const scaleY = (price: number) => (price - baseline) * 0.06;

    const buildCandle = (x: number): Candle => {
      const { open, close, high, low, vol } = makeOHLC();
      const isUp = close >= open;

      const bodyHeight = Math.max(0.05, Math.abs(close - open) * 0.06);
      const bodyMid = (open + close) / 2;

      const body = new THREE.Mesh(
        new THREE.BoxGeometry(0.32, bodyHeight, 0.32),
        candleMat(isUp)
      );
      body.position.set(x, scaleY(bodyMid), 0);
      scene.add(body);

      const wickHeight = (high - low) * 0.06;
      const wickMid = (high + low) / 2;
      const wick = new THREE.Mesh(
        new THREE.BoxGeometry(0.05, wickHeight, 0.05),
        wickMat(isUp)
      );
      wick.position.set(x, scaleY(wickMid), 0);
      scene.add(wick);

      const volHeight = vol * 0.5;
      const volume = new THREE.Mesh(
        new THREE.BoxGeometry(0.32, volHeight, 0.32),
        volMat(isUp)
      );
      volume.position.set(x, -0.55 + volHeight / 2, 0);
      scene.add(volume);

      return { mesh: body, wick, volume, open, close, high, low, vol, x, flashGroup: null, flashTime: 0 };
    };

    // Build initial candles
    for (let i = 0; i < TOTAL_CANDLES; i++) {
      const x = (i - TOTAL_CANDLES / 2) * SPACING;
      candles.push(buildCandle(x));
    }

    // ── BACKGROUND PARALLAX CANDLES (second, smaller series further back) ──
    const bgCandles: { mesh: THREE.Mesh; x: number }[] = [];
    let bgLast = baseline;
    for (let i = 0; i < 80; i++) {
      const drift = (baseline - bgLast) * 0.05;
      const shock = (Math.random() - 0.5) * 2.2;
      bgLast = Math.max(40, Math.min(160, bgLast + drift + shock));
      const x = (i - 40) * 0.35;
      const isUp = Math.random() > 0.5;
      const body = new THREE.Mesh(
        new THREE.BoxGeometry(0.2, 0.4 + Math.random() * 1, 0.2),
        new THREE.MeshStandardMaterial({
          color: isUp ? 0x1fcf8f : 0xef5b6b,
          emissive: isUp ? 0x0c5238 : 0x551c22,
          emissiveIntensity: 0.15,
          transparent: true,
          opacity: 0.4,
          metalness: 0.4,
          roughness: 0.6,
        })
      );
      body.position.set(x, scaleY(bgLast) - 0.5, -6);
      scene.add(body);
      bgCandles.push({ mesh: body, x });
    }

    // ── GOLD TREND LINE (riding the closes) ──
    const trendGeom = new THREE.BufferGeometry();
    const trendPositions = new Float32Array(TOTAL_CANDLES * 3);
    candles.forEach((c, i) => {
      trendPositions[i * 3] = c.x;
      trendPositions[i * 3 + 1] = scaleY(c.close) + 0.1;
      trendPositions[i * 3 + 2] = 0.18;
    });
    trendGeom.setAttribute("position", new THREE.BufferAttribute(trendPositions, 3));
    const trendLine = new THREE.Line(
      trendGeom,
      new THREE.LineBasicMaterial({ color: 0xe7c873, linewidth: 2, transparent: true, opacity: 0.9 })
    );
    scene.add(trendLine);

    // Glow line (slightly fatter, lower opacity)
    const glowGeom = new THREE.BufferGeometry();
    glowGeom.setAttribute("position", new THREE.BufferAttribute(new Float32Array(trendPositions), 3));
    const glowLine = new THREE.Line(
      glowGeom,
      new THREE.LineBasicMaterial({ color: 0xf0d896, linewidth: 4, transparent: true, opacity: 0.35 })
    );
    scene.add(glowLine);

    // ── FLOATING GOLD PARTICLES ──
    const particleCount = 90;
    const partGeom = new THREE.BufferGeometry();
    const partPos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      partPos[i * 3] = (Math.random() - 0.5) * 30;
      partPos[i * 3 + 1] = Math.random() * 10;
      partPos[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2;
    }
    partGeom.setAttribute("position", new THREE.BufferAttribute(partPos, 3));
    const particles = new THREE.Points(
      partGeom,
      new THREE.PointsMaterial({
        color: 0xe7c873,
        size: 0.06,
        transparent: true,
        opacity: 0.55,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    scene.add(particles);

    // ── BREAKOUT FLASH GROUP TEMPLATE ──
    const createFlash = (x: number, y: number) => {
      const group = new THREE.Group();

      // Ring
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.6, 0.04, 8, 32),
        new THREE.MeshBasicMaterial({
          color: 0xe7c873,
          transparent: true,
          opacity: 1,
        })
      );
      ring.rotation.x = Math.PI / 2;
      ring.position.set(x, y, 0);
      group.add(ring);

      // Halo (sphere with additive blending)
      const halo = new THREE.Mesh(
        new THREE.SphereGeometry(0.5, 16, 16),
        new THREE.MeshBasicMaterial({
          color: 0xf0d896,
          transparent: true,
          opacity: 0.4,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      halo.position.set(x, y, 0);
      group.add(halo);

      // Light beam (thin vertical box)
      const beam = new THREE.Mesh(
        new THREE.BoxGeometry(0.06, 8, 0.06),
        new THREE.MeshBasicMaterial({
          color: 0xe7c873,
          transparent: true,
          opacity: 0.7,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      beam.position.set(x, y + 4, 0);
      group.add(beam);

      scene.add(group);
      return group;
    };

    let activeFlashes: { group: THREE.Group; life: number; max: number }[] = [];
    let lastFlash = 0;

    // ── MOUSE PARALLAX ──
    const mouse = { x: 0, y: 0 };
    const onMouseMove = (e: MouseEvent) => {
      const rect = mount.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      mouse.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    mount.addEventListener("mousemove", onMouseMove);

    // ── RESIZE ──
    const handleResize = () => {
      if (!mount) return;
      camera.aspect = mount.clientWidth / mount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    };
    window.addEventListener("resize", handleResize);

    // ── ANIMATION LOOP ──
    const clock = new THREE.Clock();
    const SCROLL_SPEED = reduced ? 0 : 0.85;
    const LEFT_EDGE = -(TOTAL_CANDLES * SPACING) / 2 - 0.5;
    const RIGHT_EDGE = (TOTAL_CANDLES * SPACING) / 2;

    let raf = 0;
    const animate = () => {
      const dt = clock.getDelta();
      const t = clock.getElapsedTime();

      // Move all candles left
      candles.forEach((c) => {
        c.mesh.position.x -= SCROLL_SPEED * dt;
        c.wick.position.x -= SCROLL_SPEED * dt;
        c.volume.position.x -= SCROLL_SPEED * dt;
        c.x = c.mesh.position.x;

        // Recycle if off-left
        if (c.x < LEFT_EDGE) {
          const { open, close, high, low, vol } = makeOHLC();
          const isUp = close >= open;

          c.open = open;
          c.close = close;
          c.high = high;
          c.low = low;
          c.vol = vol;

          // Reposition to right edge
          const newX = RIGHT_EDGE;
          c.mesh.position.x = newX;
          c.wick.position.x = newX;
          c.volume.position.x = newX;
          c.x = newX;

          // Resize geometry
          const bodyHeight = Math.max(0.05, Math.abs(close - open) * 0.06);
          c.mesh.geometry.dispose();
          c.mesh.geometry = new THREE.BoxGeometry(0.32, bodyHeight, 0.32);
          c.mesh.position.y = scaleY((open + close) / 2);

          const wickHeight = (high - low) * 0.06;
          c.wick.geometry.dispose();
          c.wick.geometry = new THREE.BoxGeometry(0.05, wickHeight, 0.05);
          c.wick.position.y = scaleY((high + low) / 2);

          const volHeight = vol * 0.5;
          c.volume.geometry.dispose();
          c.volume.geometry = new THREE.BoxGeometry(0.32, volHeight, 0.32);
          c.volume.position.y = -0.55 + volHeight / 2;

          // Update materials
          (c.mesh.material as THREE.MeshStandardMaterial).color.setHex(isUp ? 0x1fcf8f : 0xef5b6b);
          (c.mesh.material as THREE.MeshStandardMaterial).emissive.setHex(isUp ? 0x0c5238 : 0x551c22);
          (c.wick.material as THREE.MeshStandardMaterial).color.setHex(isUp ? 0x4fe0a8 : 0xff8794);
          (c.volume.material as THREE.MeshStandardMaterial).color.setHex(isUp ? 0x1fcf8f : 0xef5b6b);
        }
      });

      // Sort candles by x for trend line
      const sorted = [...candles].sort((a, b) => a.x - b.x);
      const positions = trendGeom.attributes.position as THREE.BufferAttribute;
      sorted.forEach((c, i) => {
        positions.setXYZ(i, c.x, scaleY(c.close) + 0.1, 0.18);
      });
      positions.needsUpdate = true;
      const glowPositions = glowGeom.attributes.position as THREE.BufferAttribute;
      sorted.forEach((c, i) => {
        glowPositions.setXYZ(i, c.x, scaleY(c.close) + 0.1, 0.18);
      });
      glowPositions.needsUpdate = true;

      // Background candles drift slower (parallax)
      bgCandles.forEach((bc) => {
        bc.mesh.position.x -= SCROLL_SPEED * dt * 0.4;
        if (bc.mesh.position.x < -20) bc.mesh.position.x = 20;
      });

      // Particles float
      const particlePos = partGeom.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < particleCount; i++) {
        const y = particlePos.getY(i);
        particlePos.setY(i, y + 0.005 + Math.sin(t * 0.3 + i) * 0.002);
        if (particlePos.getY(i) > 12) particlePos.setY(i, 0);
      }
      particlePos.needsUpdate = true;

      // Periodic breakout flash
      if (!reduced && t - lastFlash > 3.4) {
        lastFlash = t;
        // Pick a random visible up-candle
        const visibleUps = candles.filter((c) => c.close > c.open && c.x > LEFT_EDGE + 2 && c.x < RIGHT_EDGE - 2);
        if (visibleUps.length > 0) {
          const target = visibleUps[Math.floor(Math.random() * visibleUps.length)];
          const flash = createFlash(target.x, scaleY(Math.max(target.open, target.close)) + 0.2);
          activeFlashes.push({ group: flash, life: 0, max: 1.6 });
        }
      }

      // Update active flashes
      activeFlashes = activeFlashes.filter((f) => {
        f.life += dt;
        const k = f.life / f.max;
        if (k >= 1) {
          scene.remove(f.group);
          f.group.traverse((obj) => {
            const m = obj as THREE.Mesh;
            if (m.geometry) m.geometry.dispose();
            if (m.material) {
              const mat = m.material as THREE.Material | THREE.Material[];
              if (Array.isArray(mat)) mat.forEach((x) => x.dispose());
              else mat.dispose();
            }
          });
          return false;
        }
        // Ring expands and fades
        const ring = f.group.children[0] as THREE.Mesh;
        ring.scale.setScalar(1 + k * 2);
        (ring.material as THREE.MeshBasicMaterial).opacity = 1 - k;
        // Halo pulses
        const halo = f.group.children[1] as THREE.Mesh;
        halo.scale.setScalar(1 + k * 1.5);
        (halo.material as THREE.MeshBasicMaterial).opacity = 0.4 * (1 - k);
        // Beam fades
        const beam = f.group.children[2] as THREE.Mesh;
        (beam.material as THREE.MeshBasicMaterial).opacity = 0.7 * (1 - k * 1.2);
        return true;
      });

      // Mouse parallax camera orbit
      const targetX = 8 + mouse.x * 2.5;
      const targetY = 10 + mouse.y * -1.2;
      camera.position.x += (targetX - camera.position.x) * 0.04;
      camera.position.y += (targetY - camera.position.y) * 0.04;
      camera.lookAt(0, 1.5, 0);

      renderer.render(scene, camera);
      raf = requestAnimationFrame(animate);
    };
    animate();

    // ── CLEANUP ──
    return () => {
      cancelAnimationFrame(raf);
      mount.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
      scene.traverse((obj) => {
        const m = obj as THREE.Mesh;
        if (m.geometry) m.geometry.dispose();
        if (m.material) {
          const mat = m.material as THREE.Material | THREE.Material[];
          if (Array.isArray(mat)) mat.forEach((x) => x.dispose());
          else mat.dispose();
        }
      });
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 0,
      }}
    />
  );
}
