"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion, useTheme } from "@/lib/preferences";

const CELL = 48;

const vertexSource = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;

// Ticks on a 48px grid. Near the pointer they lean toward it; a slow scan line crosses the field.
const fragmentSource = `precision highp float;
uniform vec2 uSize;uniform float uDpr;uniform vec2 uPointer;uniform float uActive;uniform float uAccentOn;
uniform float uTime;uniform vec3 uInk;uniform vec3 uAccent;
void main(){
  vec2 px=vec2(gl_FragCoord.x,uSize.y*uDpr-gl_FragCoord.y)/uDpr;
  vec2 cell=floor(px/${CELL}.);
  vec2 c=(cell+.5)*${CELL}.;
  vec2 d=uPointer-c;
  float dist=max(length(d),.001);
  float near=smoothstep(280.,0.,dist)*uActive;
  vec2 dir=normalize(mix(vec2(1.,0.),d/dist*(d.x<0.?-1.:1.),near)+vec2(.0001,0.));
  vec2 q=px-c;
  float along=abs(dot(q,dir));
  float across=abs(q.x*dir.y-q.y*dir.x);
  float tick=smoothstep(1.1,.35,across)*smoothstep(.8,0.,along-(4.+5.*near));
  float scanY=mod(uTime*36.,uSize.y+160.)-80.;
  float trail=smoothstep(90.,0.,scanY-c.y)*step(c.y,scanY);
  float alpha=tick*(.10+.06*max(near,trail));
  alpha=max(alpha,smoothstep(.8,0.,abs(px.y-scanY))*.06);
  float chosen=uAccentOn*step(.5,1.-step(.5,distance(cell,floor(uPointer/${CELL}.))));
  vec3 color=mix(uInk,uAccent,chosen);
  alpha=mix(alpha,tick,chosen);
  gl_FragColor=vec4(color*alpha,alpha);
}`;

function hexToRgb(hex: string) {
  const value = parseInt(hex.trim().slice(1), 16);
  return [(value >> 16) / 255, ((value >> 8) & 255) / 255, (value & 255) / 255] as const;
}

function compile(gl: WebGLRenderingContext) {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertexSource],
    [gl.FRAGMENT_SHADER, fragmentSource],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

/** Starts the field and returns its cleanup, or null when WebGL is not available. */
function startField(host: HTMLElement, canvas: HTMLCanvasElement, reading: HTMLElement) {
  const gl = canvas.getContext("webgl", { alpha: true, antialias: false, powerPreference: "low-power" });
  if (!gl) return null;
  const program = compile(gl);
  if (!program) return null;

  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, "p");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const at = {
    size: uniform("uSize"),
    dpr: uniform("uDpr"),
    pointer: uniform("uPointer"),
    active: uniform("uActive"),
    accentOn: uniform("uAccentOn"),
    time: uniform("uTime"),
  };

  const styles = getComputedStyle(document.documentElement);
  gl.uniform3f(uniform("uInk"), ...hexToRgb(styles.getPropertyValue("--ink")));
  gl.uniform3f(uniform("uAccent"), ...hexToRgb(styles.getPropertyValue("--accent")));

  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const minFrame = finePointer ? 0 : 1000 / 31;
  const pointer = { x: 0, y: 0, active: 0, target: 0, quiet: true };
  let width = 0;
  let height = 0;
  let frame = 0;
  let last = 0;
  let elapsed = 0;
  let onScreen = true;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    width = host.clientWidth;
    height = host.clientHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    gl!.viewport(0, 0, canvas.width, canvas.height);
    gl!.uniform2f(at.size, width, height);
    gl!.uniform1f(at.dpr, dpr);
  }

  function draw(now: number) {
    frame = requestAnimationFrame(draw);
    if (now - last < minFrame) return;
    // Cap the step, so the scan line does not jump after a pause.
    elapsed += Math.min(now - last, 50) / 1000;
    last = now;
    pointer.active += (pointer.target - pointer.active) * 0.12;
    gl!.uniform2f(at.pointer, pointer.x, pointer.y);
    gl!.uniform1f(at.active, pointer.active);
    gl!.uniform1f(at.accentOn, pointer.target === 1 && !pointer.quiet ? 1 : 0);
    gl!.uniform1f(at.time, elapsed);
    gl!.drawArrays(gl!.TRIANGLES, 0, 3);
  }

  function update() {
    cancelAnimationFrame(frame);
    if (onScreen && !document.hidden) {
      last = performance.now();
      frame = requestAnimationFrame(draw);
    }
  }

  function onPointerMove(event: PointerEvent) {
    const box = host.getBoundingClientRect();
    pointer.x = event.clientX - box.left;
    pointer.y = event.clientY - box.top;
    pointer.target = pointer.y >= 0 && pointer.y <= box.height ? 1 : 0;
    // No accent tick or reading behind text, so contrast never drops there.
    pointer.quiet = event.target instanceof Element && event.target.closest("[data-quiet], header") !== null;
    reading.style.opacity = pointer.target === 1 && !pointer.quiet ? "1" : "0";
    const flip = pointer.x > width - 170 ? -150 : 18;
    reading.style.transform = `translate(${pointer.x + flip}px, ${pointer.y + 18}px)`;
    reading.textContent = `X ${Math.round(event.pageX)}  Y ${Math.round(event.pageY)}`;
  }

  function onPointerLeave() {
    pointer.target = 0;
    reading.style.opacity = "0";
  }

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(host);
  const visibility = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    update();
  });
  visibility.observe(host);
  document.addEventListener("visibilitychange", update);
  if (finePointer) {
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);
  }
  resize();
  host.dataset.live = "true";
  update();

  return () => {
    cancelAnimationFrame(frame);
    resizeObserver.disconnect();
    visibility.disconnect();
    document.removeEventListener("visibilitychange", update);
    window.removeEventListener("pointermove", onPointerMove);
    document.documentElement.removeEventListener("pointerleave", onPointerLeave);
    onPointerLeave();
    delete host.dataset.live;
  };
}

/** Decorative hero background. The SVG grid stands in without WebGL or with reduced motion. */
export function EdgeField() {
  const host = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const reading = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();
  const theme = useTheme();

  useEffect(() => {
    if (reduced || !host.current || !canvas.current || !reading.current) return;
    return startField(host.current, canvas.current, reading.current) ?? undefined;
  }, [reduced, theme]);

  return (
    <div ref={host} aria-hidden className="group absolute inset-0 overflow-hidden">
      <svg className="absolute inset-0 size-full text-ink opacity-10 group-data-live:hidden">
        <defs>
          <pattern id="edge-ticks" width={CELL} height={CELL} patternUnits="userSpaceOnUse">
            <path d={`M${CELL / 2 - 4} ${CELL / 2}h8`} stroke="currentColor" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#edge-ticks)" />
      </svg>
      <canvas ref={canvas} className="absolute inset-0 hidden size-full group-data-live:block" />
      <span
        ref={reading}
        className="absolute left-0 top-0 whitespace-pre font-mono text-[0.6875rem] text-ink-2 opacity-0 transition-opacity duration-140"
      />
    </div>
  );
}
