// Starts the 3D devices (scene/main.js, bundled with three.js into /scene-3d.js) only where they
// will be drawn: a device with WebGL, and a visitor who has not asked for reduced motion or less
// data. Everywhere else the still stacks of real captures stay. Decoration only.
(() => {
  const host = document.querySelector("[data-scene]");
  if (!host) return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (typeof navigator !== "undefined" && navigator.connection && navigator.connection.saveData) return;
  let gl = null;
  try {
    const canvas = document.createElement("canvas");
    gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
  } catch {
    gl = null;
  }
  if (!gl) return;
  gl.getExtension?.("WEBGL_lose_context")?.loseContext(); // only a probe; three.js makes its own
  const start = () => {
    const script = document.createElement("script");
    script.type = "module";
    script.src = "/scene-3d.js";
    document.head.append(script);
  };
  // After the text has painted and the page has settled, so 3D never delays reading
  const idle = (callback) => (typeof requestIdleCallback === "function" ? requestIdleCallback(callback, { timeout: 1500 }) : setTimeout(callback, 300));
  if (document.readyState === "complete") idle(start);
  else addEventListener("load", () => idle(start), { once: true });
})();
