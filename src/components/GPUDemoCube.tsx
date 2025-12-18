"use client";

import { useEffect, useRef } from "react";

function createShader(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type)!;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return shader;
}

function createProgram(gl: WebGLRenderingContext, vsSource: string, fsSource: string) {
  const vs = createShader(gl, gl.VERTEX_SHADER, vsSource);
  const fs = createShader(gl, gl.FRAGMENT_SHADER, fsSource);
  const program = gl.createProgram()!;
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  return program;
}

function perspective(out: Float32Array, fovy: number, aspect: number, near: number, far: number) {
  const f = 1.0 / Math.tan(fovy / 2);
  out[0] = f / aspect;
  out[1] = 0;
  out[2] = 0;
  out[3] = 0;
  out[4] = 0;
  out[5] = f;
  out[6] = 0;
  out[7] = 0;
  out[8] = 0;
  out[9] = 0;
  out[10] = (far + near) / (near - far);
  out[11] = -1;
  out[12] = 0;
  out[13] = 0;
  out[14] = (2 * far * near) / (near - far);
  out[15] = 0;
}

function multiply(out: Float32Array, a: Float32Array, b: Float32Array) {
  const a00 = a[0], a01 = a[1], a02 = a[2], a03 = a[3];
  const a10 = a[4], a11 = a[5], a12 = a[6], a13 = a[7];
  const a20 = a[8], a21 = a[9], a22 = a[10], a23 = a[11];
  const a30 = a[12], a31 = a[13], a32 = a[14], a33 = a[15];

  const b00 = b[0], b01 = b[1], b02 = b[2], b03 = b[3];
  const b10 = b[4], b11 = b[5], b12 = b[6], b13 = b[7];
  const b20 = b[8], b21 = b[9], b22 = b[10], b23 = b[11];
  const b30 = b[12], b31 = b[13], b32 = b[14], b33 = b[15];

  out[0] = a00 * b00 + a01 * b10 + a02 * b20 + a03 * b30;
  out[1] = a00 * b01 + a01 * b11 + a02 * b21 + a03 * b31;
  out[2] = a00 * b02 + a01 * b12 + a02 * b22 + a03 * b32;
  out[3] = a00 * b03 + a01 * b13 + a02 * b23 + a03 * b33;
  out[4] = a10 * b00 + a11 * b10 + a12 * b20 + a13 * b30;
  out[5] = a10 * b01 + a11 * b11 + a12 * b21 + a13 * b31;
  out[6] = a10 * b02 + a11 * b12 + a12 * b22 + a13 * b32;
  out[7] = a10 * b03 + a11 * b13 + a12 * b23 + a13 * b33;
  out[8] = a20 * b00 + a21 * b10 + a22 * b20 + a23 * b30;
  out[9] = a20 * b01 + a21 * b11 + a22 * b21 + a23 * b31;
  out[10] = a20 * b02 + a21 * b12 + a22 * b22 + a23 * b32;
  out[11] = a20 * b03 + a21 * b13 + a22 * b23 + a23 * b33;
  out[12] = a30 * b00 + a31 * b10 + a32 * b20 + a33 * b30;
  out[13] = a30 * b01 + a31 * b11 + a32 * b21 + a33 * b31;
  out[14] = a30 * b02 + a31 * b12 + a32 * b22 + a33 * b32;
  out[15] = a30 * b03 + a31 * b13 + a32 * b23 + a33 * b33;
}

function rotationY(out: Float32Array, rad: number) {
  const c = Math.cos(rad), s = Math.sin(rad);
  out[0] = c; out[1] = 0; out[2] = -s; out[3] = 0;
  out[4] = 0; out[5] = 1; out[6] = 0; out[7] = 0;
  out[8] = s; out[9] = 0; out[10] = c; out[11] = 0;
  out[12] = 0; out[13] = 0; out[14] = 0; out[15] = 1;
}

function rotationX(out: Float32Array, rad: number) {
  const c = Math.cos(rad), s = Math.sin(rad);
  out[0] = 1; out[1] = 0; out[2] = 0; out[3] = 0;
  out[4] = 0; out[5] = c; out[6] = s; out[7] = 0;
  out[8] = 0; out[9] = -s; out[10] = c; out[11] = 0;
  out[12] = 0; out[13] = 0; out[14] = 0; out[15] = 1;
}

function translateZ(out: Float32Array, z: number) {
  out[0] = 1; out[1] = 0; out[2] = 0; out[3] = 0;
  out[4] = 0; out[5] = 1; out[6] = 0; out[7] = 0;
  out[8] = 0; out[9] = 0; out[10] = 1; out[11] = 0;
  out[12] = 0; out[13] = 0; out[14] = z; out[15] = 1;
}

export default function GPUDemoCube() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const gl = canvas.getContext("webgl");
    if (!gl) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.floor(rect.width * dpr);
      canvas.height = Math.floor(rect.height * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();

    const vsSource = `
    attribute vec3 aPosition;
    attribute vec3 aColor;
    varying vec3 vColor;
    uniform mat4 uMVP;
    void main() {
      vColor = aColor;
      gl_Position = uMVP * vec4(aPosition, 1.0);
    }`;

    const fsSource = `
    precision mediump float;
    varying vec3 vColor;
    void main() {
      gl_FragColor = vec4(vColor, 1.0);
    }`;

    const program = createProgram(gl, vsSource, fsSource);
    gl.useProgram(program);

    const posLoc = gl.getAttribLocation(program, "aPosition");
    const colLoc = gl.getAttribLocation(program, "aColor");
    const mvpLoc = gl.getUniformLocation(program, "uMVP");

    const positions = new Float32Array([
      -1,-1, 1,  1,-1, 1,  1, 1, 1,  -1, 1, 1,
      -1,-1,-1, -1, 1,-1,  1, 1,-1,   1,-1,-1,
      -1, 1,-1, -1, 1, 1,  1, 1, 1,   1, 1,-1,
      -1,-1,-1,  1,-1,-1,  1,-1, 1,  -1,-1, 1,
       1,-1,-1,  1, 1,-1,  1, 1, 1,   1,-1, 1,
      -1,-1,-1, -1,-1, 1, -1, 1, 1,  -1, 1,-1,
    ]);

    const colors = new Float32Array([
      0.9,0.3,1.0, 0.9,0.3,1.0, 0.9,0.3,1.0, 0.9,0.3,1.0,
      0.2,0.8,1.0, 0.2,0.8,1.0, 0.2,0.8,1.0, 0.2,0.8,1.0,
      0.1,1.0,0.6, 0.1,1.0,0.6, 0.1,1.0,0.6, 0.1,1.0,0.6,
      1.0,0.8,0.3, 1.0,0.8,0.3, 1.0,0.8,0.3, 1.0,0.8,0.3,
      0.3,0.7,1.0, 0.3,0.7,1.0, 0.3,0.7,1.0, 0.3,0.7,1.0,
      0.9,0.9,0.9, 0.9,0.9,0.9, 0.9,0.9,0.9, 0.9,0.9,0.9,
    ]);

    const indices = new Uint16Array([
      0,1,2, 0,2,3,
      4,5,6, 4,6,7,
      8,9,10, 8,10,11,
      12,13,14, 12,14,15,
      16,17,18, 16,18,19,
      20,21,22, 20,22,23,
    ]);

    const posBuf = gl.createBuffer()!;
    gl.bindBuffer(gl.ARRAY_BUFFER, posBuf);
    gl.bufferData(gl.ARRAY_BUFFER, positions, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 3, gl.FLOAT, false, 0, 0);

    const colBuf = gl.createBuffer()!;
    gl.bindBuffer(gl.ARRAY_BUFFER, colBuf);
    gl.bufferData(gl.ARRAY_BUFFER, colors, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(colLoc);
    gl.vertexAttribPointer(colLoc, 3, gl.FLOAT, false, 0, 0);

    const idxBuf = gl.createBuffer()!;
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, idxBuf);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);

    gl.enable(gl.DEPTH_TEST);
    gl.enable(gl.CULL_FACE);
    gl.cullFace(gl.BACK);
    gl.clearColor(0, 0, 0, 1);

    let raf = 0;
    const proj = new Float32Array(16);
    const rotY = new Float32Array(16);
    const rotX = new Float32Array(16);
    const model = new Float32Array(16);
    const view = new Float32Array(16);
    const tmp = new Float32Array(16);
    const mvp = new Float32Array(16);

    const loop = (t: number) => {
      const aspect = canvas.width / canvas.height;
      perspective(proj, Math.PI / 3, aspect, 0.1, 100);
      rotationY(rotY, t * 0.001);
      rotationX(rotX, t * 0.0007);
      multiply(tmp, rotY, rotX);
      for (let i = 0; i < 16; i++) model[i] = tmp[i];
      translateZ(view, -6);
      multiply(tmp, proj, view);
      multiply(mvp, tmp, model);
      gl.uniformMatrix4fv(mvpLoc, false, mvp);

      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const onResize = () => resize();
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      gl.deleteBuffer(posBuf);
      gl.deleteBuffer(colBuf);
      gl.deleteBuffer(idxBuf);
      gl.useProgram(null);
    };
  }, []);

  return (
    <div className="relative w-full h-[360px] rounded-lg overflow-hidden">
      <canvas ref={canvasRef} className="w-full h-full" suppressHydrationWarning />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-fuchsia-500/10 via-cyan-400/10 to-emerald-500/10" />
    </div>
  );
}

