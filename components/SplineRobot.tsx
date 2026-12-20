// Keep the viewer's graphics context tied to the lifetime of the portrait.
const portrait = `<!doctype html>
<html lang="en">
  <head>
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <style>
      html, body { width: 100%; height: 100%; margin: 0; overflow: hidden; }
      spline-viewer { display: block; width: 100%; height: 100%; }
    </style>
    <script type="module" src="https://cdn.spline.design/@splinetool/viewer@2.0.93/build/spline-viewer.js"></script>
  </head>
  <body>
    <spline-viewer
      url="https://prod.spline.design/7s1iCLx-H-LOzHxC/scene.splinecode"
      mouse-controls="false"
    ></spline-viewer>
  </body>
</html>`;

export default function SplineRobot() {
  return (
    <iframe
      title="Daksh’s 3D robot"
      srcDoc={portrait}
      loading="lazy"
      sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox"
    />
  );
}
