import { useEffect, useRef } from "react";

export const FloatingCube = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let angle = 0;

    const drawCube = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;
      const size = 80;

      angle += 0.01;

      // 3D rotation calculations
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);

      // Define cube vertices
      const vertices = [
        [-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1],
        [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]
      ];

      // Rotate and project vertices
      const projected = vertices.map(([x, y, z]) => {
        // Rotate around Y axis
        const rotatedX = x * cos - z * sin;
        const rotatedZ = x * sin + z * cos;
        
        // Rotate around X axis
        const finalY = y * Math.cos(angle * 0.7) - rotatedZ * Math.sin(angle * 0.7);
        const finalZ = y * Math.sin(angle * 0.7) + rotatedZ * Math.cos(angle * 0.7);

        // Project to 2D
        const scale = 200 / (200 + finalZ * 50);
        return [
          centerX + rotatedX * size * scale,
          centerY + finalY * size * scale
        ];
      });

      // Draw cube edges with gradient glow
      const edges = [
        [0, 1], [1, 2], [2, 3], [3, 0], // Back face
        [4, 5], [5, 6], [6, 7], [7, 4], // Front face
        [0, 4], [1, 5], [2, 6], [3, 7]  // Connecting edges
      ];

      edges.forEach(([start, end]) => {
        const gradient = ctx.createLinearGradient(
          projected[start][0], projected[start][1],
          projected[end][0], projected[end][1]
        );
        gradient.addColorStop(0, "rgba(162, 89, 255, 0.8)");
        gradient.addColorStop(1, "rgba(0, 255, 255, 0.8)");

        ctx.strokeStyle = gradient;
        ctx.lineWidth = 3;
        ctx.shadowBlur = 20;
        ctx.shadowColor = "rgba(162, 89, 255, 0.8)";
        
        ctx.beginPath();
        ctx.moveTo(projected[start][0], projected[start][1]);
        ctx.lineTo(projected[end][0], projected[end][1]);
        ctx.stroke();
      });

      requestAnimationFrame(drawCube);
    };

    drawCube();
  }, []);

  return (
    <canvas
      ref={canvasRef}
      width={300}
      height={300}
      className="mx-auto animate-float"
    />
  );
};
