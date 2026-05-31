import { useRef, useState, useEffect } from "react";

export default function Whiteboard() {
  const canvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [color, setColor] = useState("#2563eb");
  const [brushSize, setBrushSize] = useState(4);
  const [isEraser, setIsEraser] = useState(false);
  const lastPos = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }, []);

  const getPos = (e, canvas) => {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    if (e.touches) {
      return {
        x: (e.touches[0].clientX - rect.left) * scaleX,
        y: (e.touches[0].clientY - rect.top) * scaleY,
      };
    }
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  };

  const startDraw = (e) => {
    e.preventDefault();
    setIsDrawing(true);
    const pos = getPos(e, canvasRef.current);
    lastPos.current = pos;
  };

  const draw = (e) => {
    e.preventDefault();
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const pos = getPos(e, canvas);

    ctx.beginPath();
    ctx.moveTo(lastPos.current.x, lastPos.current.y);
    ctx.lineTo(pos.x, pos.y);
    ctx.strokeStyle = isEraser ? "#ffffff" : color;
    ctx.lineWidth = isEraser ? brushSize * 4 : brushSize;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.stroke();
    lastPos.current = pos;
  };

  const stopDraw = () => setIsDrawing(false);

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  };

  const colors = ["#2563eb", "#dc2626", "#16a34a", "#9333ea", "#ea580c", "#0891b2", "#000000"];

  return (
    <div className="whiteboard-panel">
      <div className="whiteboard-header">
        <span>✏️ Work Space</span>
        <span className="wb-hint">Draw or write here!</span>
      </div>

      <div className="wb-tools">
        <div className="color-palette">
          {colors.map((c) => (
            <button
              key={c}
              className={`color-dot ${color === c && !isEraser ? "selected" : ""}`}
              style={{ background: c }}
              onClick={() => { setColor(c); setIsEraser(false); }}
              title={c}
            />
          ))}
        </div>
        <div className="wb-actions">
          <button
            className={`wb-btn ${isEraser ? "active" : ""}`}
            onClick={() => setIsEraser(!isEraser)}
            title="Eraser"
          >🧹</button>
          <button className="wb-btn" onClick={clearCanvas} title="Clear all">🗑️</button>
        </div>
      </div>

      <div className="wb-size-row">
        <span style={{ fontSize: "0.7rem", color: "#6b7280" }}>Size</span>
        <input
          type="range" min="1" max="16" value={brushSize}
          onChange={(e) => setBrushSize(parseInt(e.target.value))}
          className="size-slider"
        />
      </div>

      <canvas
        ref={canvasRef}
        width={400}
        height={340}
        className="wb-canvas"
        onMouseDown={startDraw}
        onMouseMove={draw}
        onMouseUp={stopDraw}
        onMouseLeave={stopDraw}
        onTouchStart={startDraw}
        onTouchMove={draw}
        onTouchEnd={stopDraw}
        style={{ cursor: isEraser ? "cell" : "crosshair" }}
      />
    </div>
  );
}
