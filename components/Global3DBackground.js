import { useEffect, useRef } from "react";

export default function Global3DBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    let disposed = false;
    let renderer;
    let frameId = 0;
    let scene;
    let camera;
    let system;
    let reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let pointerX = 0;
    let pointerY = 0;
    let targetX = 0;
    let targetY = 0;
    let scrollProgress = 0;
    let lastFrame = 0;

    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const createScene = async () => {
      const THREE = await import("three");
      if (disposed) return;

      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: false,
        powerPreference: "low-power",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.35));
      renderer.setClearColor(0x000000, 0);
      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(38, 1, 0.1, 40);
      camera.position.z = 9;
      system = new THREE.Group();
      scene.add(system);

      const cobalt = new THREE.MeshBasicMaterial({
        color: "#3158e8",
        transparent: true,
        opacity: 0.58,
        wireframe: true,
      });
      const lime = new THREE.MeshBasicMaterial({
        color: "#b8d93d",
        transparent: true,
        opacity: 0.8,
        wireframe: true,
      });
      const core = new THREE.Mesh(new THREE.IcosahedronGeometry(1.18, 1), cobalt);
      const kernel = new THREE.Mesh(new THREE.IcosahedronGeometry(0.49, 1), lime);
      system.add(core, kernel);

      const orbitMaterial = new THREE.MeshBasicMaterial({
        color: "#258c7b",
        transparent: true,
        opacity: 0.42,
      });
      const orbitA = new THREE.Mesh(new THREE.TorusGeometry(1.8, 0.009, 5, 120), orbitMaterial);
      const orbitB = new THREE.Mesh(new THREE.TorusGeometry(2.16, 0.006, 5, 120), cobalt);
      orbitA.rotation.set(0.72, 0.2, 0.25);
      orbitB.rotation.set(-0.46, 0.8, -0.5);
      system.add(orbitA, orbitB);

      const nodePositions = [];
      const nodeCount = window.matchMedia("(pointer: coarse)").matches ? 38 : 62;
      for (let index = 0; index < nodeCount; index += 1) {
        const polar = Math.acos(2 * Math.random() - 1);
        const azimuth = Math.random() * Math.PI * 2;
        const radius = 2.5 + Math.random() * 0.38;
        nodePositions.push(new THREE.Vector3(
          radius * Math.sin(polar) * Math.cos(azimuth),
          radius * Math.sin(polar) * Math.sin(azimuth),
          radius * Math.cos(polar)
        ));
      }

      const pointGeometry = new THREE.BufferGeometry().setFromPoints(nodePositions);
      const points = new THREE.Points(
        pointGeometry,
        new THREE.PointsMaterial({ color: "#3158e8", size: 0.045, transparent: true, opacity: 0.7 })
      );
      const linkPositions = [];
      nodePositions.forEach((node, index) => {
        nodePositions.slice(index + 1).forEach((candidate) => {
          if (node.distanceTo(candidate) < 1.15) linkPositions.push(node, candidate);
        });
      });
      const linkGeometry = new THREE.BufferGeometry().setFromPoints(linkPositions);
      const links = new THREE.LineSegments(
        linkGeometry,
        new THREE.LineBasicMaterial({ color: "#258c7b", transparent: true, opacity: 0.16 })
      );
      system.add(links, points);

      const resize = () => {
        const width = Math.max(1, window.innerWidth);
        const height = Math.max(1, window.innerHeight);
        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        system.position.x = width > 780 ? 2.8 : 0;
        system.position.y = width > 780 ? 0.05 : 0.5;
        system.scale.setScalar(width > 780 ? 1 : 0.72);
        render(0);
      };
      const onPointerMove = (event) => {
        if (window.matchMedia("(pointer: coarse)").matches) return;
        targetX = (event.clientX / Math.max(1, window.innerWidth) - 0.5) * 0.7;
        targetY = (event.clientY / Math.max(1, window.innerHeight) - 0.5) * 0.55;
      };
      const onScroll = () => {
        const range = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        scrollProgress = window.scrollY / range;
      };
      const onVisibilityChange = () => {
        if (document.hidden) window.cancelAnimationFrame(frameId);
        else if (!reduceMotion) frameId = window.requestAnimationFrame(render);
      };
      const render = (timestamp = 0) => {
        if (disposed || document.hidden) return;
        if (!reduceMotion && timestamp - lastFrame < 33) {
          frameId = window.requestAnimationFrame(render);
          return;
        }
        lastFrame = timestamp;
        pointerX += (targetX - pointerX) * 0.035;
        pointerY += (targetY - pointerY) * 0.035;
        system.rotation.y = timestamp * 0.00011 + scrollProgress * 0.42 + pointerX;
        system.rotation.x = pointerY * 0.5;
        core.rotation.set(timestamp * 0.00008, timestamp * 0.00012, 0);
        kernel.rotation.set(-timestamp * 0.00014, timestamp * 0.0001, 0);
        renderer.render(scene, camera);
        if (!reduceMotion) frameId = window.requestAnimationFrame(render);
      };

      window.addEventListener("resize", resize, { passive: true });
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      window.addEventListener("scroll", onScroll, { passive: true });
      document.addEventListener("visibilitychange", onVisibilityChange);
      onScroll();
      resize();
      if (!reduceMotion) frameId = window.requestAnimationFrame(render);

      return () => {
        window.removeEventListener("resize", resize);
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("scroll", onScroll);
        document.removeEventListener("visibilitychange", onVisibilityChange);
      };
    };

    let removeListeners;
    createScene().then((cleanup) => {
      removeListeners = cleanup;
    }).catch(() => {});

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      if (removeListeners) removeListeners();
      if (renderer) renderer.dispose();
    };
  }, []);

  return <canvas ref={canvasRef} className="global3DBackground" aria-hidden="true" />;
}
