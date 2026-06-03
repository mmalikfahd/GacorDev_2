import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import "./Home.css";

export default function Home() {
  const [typingDone, setTypingDone] = useState(false);
  const canvasRef = useRef(null);

  useEffect(() => {
    const timeout = setTimeout(() => setTypingDone(true), 3000);
    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
    if (typeof feather !== "undefined") feather.replace();
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof THREE === "undefined") return;

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const uniforms = {
      resolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
      time: { value: 0 },
    };

    const vert = `attribute vec2 position;void main(){gl_Position=vec4(position,0.0,1.0);}`;
    const frag = `
      precision highp float;
      uniform vec2 resolution;
      uniform float time;
      void main(){
        vec2 uv=gl_FragCoord.xy/resolution.xy;
        float w1=sin(uv.x*4.0+time*0.7)*0.04;
        float w2=sin(uv.x*6.0+time*1.1+1.5)*0.025;
        float w3=sin(uv.x*3.0+time*0.5+3.0)*0.035;
        float d1=abs(uv.y-0.45+w1);
        float d2=abs(uv.y-0.55+w2);
        float d3=abs(uv.y-0.5+w3);
        float g1=0.02/(d1+0.012);
        float g2=0.015/(d2+0.012);
        float g3=0.018/(d3+0.012);
        gl_FragColor=vec4(1.0,1.0,1.0,(g1+g2+g3)*0.2);
      }
    `;

    const geom = new THREE.BufferGeometry();
    const verts = new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]);
    geom.setAttribute("position", new THREE.BufferAttribute(verts, 2));
    geom.setIndex(new THREE.BufferAttribute(new Uint16Array([0, 1, 2, 2, 1, 3]), 1));

    const material = new THREE.RawShaderMaterial({
      vertexShader: vert,
      fragmentShader: frag,
      uniforms,
      transparent: true,
    });

    const mesh = new THREE.Mesh(geom, material);
    const scene = new THREE.Scene();
    scene.add(mesh);

    const updateSize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight);
      uniforms.resolution.value.set(window.innerWidth, window.innerHeight);
    };
    updateSize();
    window.addEventListener("resize", updateSize);

    let animId;
    const animate = () => {
      uniforms.time.value += 0.01;
      renderer.render(scene, camera);
      animId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", updateSize);
      geom.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <section className="hero">
      <canvas ref={canvasRef} className="hero-canvas" />


<div className="hero-blob hero-blob-1" />
      <div className="hero-blob hero-blob-2" />

      <div className="hero-content">
        <p className="hero-greeting">Hi there, welcome to my portfolio</p>
        <h1 className="hero-title">
          I'm <span className="hero-title-accent">Malik Fahd</span>
        </h1>
        <div className="hero-tagline">
          <span className={`hero-typing ${typingDone ? "hero-typing-done" : ""}`}>
            Frontend Developer · Crafting Clean & Creative Web Experiences
          </span>
        </div>
        <p className="hero-desc">
          Seorang web developer muda yang passionate dalam membangun antarmuka web yang elegan, responsif, dan fungsional. Berfokus pada kualitas kode dan pengalaman pengguna.
        </p>
        <div className="hero-cta">
          <Link to="/project" className="glass-btn glass-btn-primary">
            Lihat Project
          </Link>
          <Link to="/contact" className="glass-btn glass-btn-outline">
            Hubungi Saya
          </Link>
        </div>

        <div className="hero-badges">
          {["HTML5", "CSS3", "JavaScript", "React"].map((skill) => (
            <span key={skill} className="hero-badge">{skill}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
