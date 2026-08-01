import React, { useState, useRef, useEffect, MouseEvent as ReactMouseEvent, TouchEvent as ReactTouchEvent } from 'react';
import { X, Download, RotateCcw, PenTool, Eraser, Image as ImageIcon } from 'lucide-react';

interface Point { x: number; y: number }
interface Stroke {
  points: Point[];
  color: string;
  size: number;
  isEraser: boolean;
}

interface ImageEditorModalProps {
  isOpen: boolean;
  imageUrl: string | null;
  onClose: () => void;
}

export function ImageEditorModal({ isOpen, imageUrl, onClose }: ImageEditorModalProps) {
  const imageCanvasRef = useRef<HTMLCanvasElement>(null);
  const drawingCanvasRef = useRef<HTMLCanvasElement>(null);
  
  const [imageSize, setImageSize] = useState({ width: 0, height: 0 });
  const [isDrawing, setIsDrawing] = useState(false);
  const [strokes, setStrokes] = useState<Stroke[]>([]);
  const [currentStroke, setCurrentStroke] = useState<Stroke | null>(null);
  
  // Tools
  const [color, setColor] = useState('#ff2a55');
  const [brushSize, setBrushSize] = useState(5);
  const [isEraserMode, setIsEraserMode] = useState(false);
  
  // Filters
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);
  const [saturation, setSaturation] = useState(100);

  const colors = ['#ff2a55', '#ffffff', '#000000', '#3b82f6', '#10b981', '#f59e0b'];

  // Load Image
  useEffect(() => {
    if (!isOpen || !imageUrl) return;
    
    // Reset state
    setStrokes([]);
    setBrightness(100);
    setContrast(100);
    setSaturation(100);
    
    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      // Calculate scaled size to fit screen while maintaining aspect ratio
      const maxWidth = window.innerWidth * 0.8;
      const maxHeight = window.innerHeight * 0.7;
      let width = img.width;
      let height = img.height;
      
      const aspect = width / height;
      if (width > maxWidth) {
        width = maxWidth;
        height = width / aspect;
      }
      if (height > maxHeight) {
        height = maxHeight;
        width = height * aspect;
      }
      
      setImageSize({ width, height });
      
      const ctx = imageCanvasRef.current?.getContext('2d');
      if (ctx && imageCanvasRef.current) {
        imageCanvasRef.current.width = width;
        imageCanvasRef.current.height = height;
        ctx.drawImage(img, 0, 0, width, height);
      }
    };
    img.src = imageUrl;
  }, [isOpen, imageUrl]);

  // Apply Filters to Image Canvas
  useEffect(() => {
    if (!isOpen || !imageUrl || !imageSize.width) return;
    const ctx = imageCanvasRef.current?.getContext('2d');
    if (!ctx || !imageCanvasRef.current) return;
    
    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      ctx.filter = `brightness(${brightness}%) contrast(${contrast}%) saturate(${saturation}%)`;
      ctx.clearRect(0, 0, imageSize.width, imageSize.height);
      ctx.drawImage(img, 0, 0, imageSize.width, imageSize.height);
    };
    img.src = imageUrl;
  }, [brightness, contrast, saturation, isOpen, imageUrl, imageSize]);

  // Render Drawing
  useEffect(() => {
    const ctx = drawingCanvasRef.current?.getContext('2d');
    if (!ctx || !drawingCanvasRef.current) return;
    
    drawingCanvasRef.current.width = imageSize.width;
    drawingCanvasRef.current.height = imageSize.height;
    
    ctx.clearRect(0, 0, imageSize.width, imageSize.height);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    
    const allStrokes = currentStroke ? [...strokes, currentStroke] : strokes;
    
    allStrokes.forEach(stroke => {
      if (stroke.points.length === 0) return;
      ctx.beginPath();
      ctx.moveTo(stroke.points[0].x, stroke.points[0].y);
      for (let i = 1; i < stroke.points.length; i++) {
        ctx.lineTo(stroke.points[i].x, stroke.points[i].y);
      }
      if (stroke.isEraser) {
        ctx.globalCompositeOperation = 'destination-out';
        ctx.strokeStyle = 'rgba(0,0,0,1)'; // Eraser actually subtracts alpha
      } else {
        ctx.globalCompositeOperation = 'source-over';
        ctx.strokeStyle = stroke.color;
      }
      ctx.lineWidth = stroke.size;
      ctx.stroke();
    });
    ctx.globalCompositeOperation = 'source-over';
  }, [strokes, currentStroke, imageSize]);

  const getCoordinates = (e: ReactMouseEvent | ReactTouchEvent | MouseEvent | TouchEvent) => {
    if (!drawingCanvasRef.current) return { x: 0, y: 0 };
    const rect = drawingCanvasRef.current.getBoundingClientRect();
    let clientX, clientY;
    
    if ('touches' in e) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = (e as ReactMouseEvent).clientX;
      clientY = (e as ReactMouseEvent).clientY;
    }
    
    return {
      x: clientX - rect.left,
      y: clientY - rect.top
    };
  };

  const startDrawing = (e: ReactMouseEvent | ReactTouchEvent) => {
    setIsDrawing(true);
    const { x, y } = getCoordinates(e);
    setCurrentStroke({
      points: [{ x, y }],
      color,
      size: brushSize,
      isEraser: isEraserMode
    });
  };

  const draw = (e: ReactMouseEvent | ReactTouchEvent) => {
    if (!isDrawing || !currentStroke) return;
    const { x, y } = getCoordinates(e);
    setCurrentStroke(prev => {
      if (!prev) return prev;
      return { ...prev, points: [...prev.points, { x, y }] };
    });
  };

  const stopDrawing = () => {
    if (isDrawing && currentStroke) {
      setStrokes([...strokes, currentStroke]);
      setCurrentStroke(null);
    }
    setIsDrawing(false);
  };

  const handleSave = () => {
    if (!imageCanvasRef.current || !drawingCanvasRef.current) return;
    
    // Create a merged canvas
    const mergedCanvas = document.createElement('canvas');
    mergedCanvas.width = imageSize.width;
    mergedCanvas.height = imageSize.height;
    const ctx = mergedCanvas.getContext('2d');
    if (!ctx) return;
    
    // Draw image with filters
    ctx.drawImage(imageCanvasRef.current, 0, 0);
    // Draw strokes
    ctx.drawImage(drawingCanvasRef.current, 0, 0);
    
    // Trigger download
    const dataUrl = mergedCanvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = 'scrapbook-memory.png';
    link.href = dataUrl;
    link.click();
  };

  if (!isOpen) return null;

  return (
    <div className="memory-editor-modal fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md p-4 font-sans animate-in fade-in duration-300">
      
      {/* Top Bar */}
      <div className="absolute top-0 left-0 w-full p-4 flex justify-between items-center bg-gradient-to-b from-black/80 to-transparent z-10">
        <h2 className="text-white text-xl font-semibold flex items-center gap-2">
          <ImageIcon size={24} /> Memory Editor
        </h2>
        <div className="flex gap-4">
          <button onClick={handleSave} className="flex items-center gap-2 bg-[#ff2a55] hover:bg-[#e6264d] text-white px-4 py-2 rounded-full font-medium transition-colors">
            <Download size={18} /> Save
          </button>
          <button onClick={onClose} className="p-2 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors">
            <X size={24} />
          </button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-6 w-full max-w-7xl mt-12">
        
        {/* Editor Sidebar */}
        <div className="w-full md:w-72 bg-white/10 backdrop-blur-xl rounded-2xl p-6 text-white shadow-2xl border border-white/20 flex flex-col gap-8 max-h-[80vh] overflow-y-auto">
          
          {/* Drawing Tools */}
          <div>
            <h3 className="text-xs uppercase tracking-widest text-white/50 font-bold mb-4">Drawing</h3>
            <div className="flex gap-2 mb-6">
              <button 
                onClick={() => setIsEraserMode(false)}
                className={`flex-1 flex justify-center py-3 rounded-lg transition-colors ${!isEraserMode ? 'bg-[#ff2a55] text-white shadow-[0_0_15px_rgba(255,42,85,0.4)]' : 'bg-white/5 hover:bg-white/10'}`}
              >
                <PenTool size={20} />
              </button>
              <button 
                onClick={() => setIsEraserMode(true)}
                className={`flex-1 flex justify-center py-3 rounded-lg transition-colors ${isEraserMode ? 'bg-white text-black shadow-[0_0_15px_rgba(255,255,255,0.4)]' : 'bg-white/5 hover:bg-white/10'}`}
              >
                <Eraser size={20} />
              </button>
            </div>
            
            <div className="mb-6">
              <label className="text-xs text-white/70 mb-2 flex justify-between">
                <span>Brush Size</span>
                <span>{brushSize}px</span>
              </label>
              <input type="range" min="1" max="50" value={brushSize} onChange={e => setBrushSize(parseInt(e.target.value))} className="w-full accent-white" />
            </div>

            {!isEraserMode && (
              <div className="flex flex-wrap gap-3">
                {colors.map(c => (
                  <button 
                    key={c} 
                    onClick={() => setColor(c)}
                    className={`w-8 h-8 rounded-full border-2 ${color === c ? 'border-white scale-125' : 'border-transparent hover:border-white/50'} transition-all shadow-sm`}
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>
            )}
            
            <button onClick={() => setStrokes([])} className="w-full mt-6 flex items-center justify-center gap-2 py-3 text-sm text-white/70 hover:text-white hover:bg-white/10 rounded-lg transition-colors border border-white/10 hover:border-white/20">
              <RotateCcw size={16} /> Clear Drawing
            </button>
          </div>

          {/* Filters */}
          <div className="border-t border-white/10 pt-8">
            <h3 className="text-xs uppercase tracking-widest text-white/50 font-bold mb-6">Filters</h3>
            
            <div className="flex flex-col gap-6">
              <div>
                <label className="text-xs text-white/70 mb-2 flex justify-between">
                  <span>Brightness</span>
                  <span>{brightness}%</span>
                </label>
                <input type="range" min="0" max="200" value={brightness} onChange={e => setBrightness(parseInt(e.target.value))} className="w-full accent-white" />
              </div>
              <div>
                <label className="text-xs text-white/70 mb-2 flex justify-between">
                  <span>Contrast</span>
                  <span>{contrast}%</span>
                </label>
                <input type="range" min="0" max="200" value={contrast} onChange={e => setContrast(parseInt(e.target.value))} className="w-full accent-white" />
              </div>
              <div>
                <label className="text-xs text-white/70 mb-2 flex justify-between">
                  <span>Saturation</span>
                  <span>{saturation}%</span>
                </label>
                <input type="range" min="0" max="200" value={saturation} onChange={e => setSaturation(parseInt(e.target.value))} className="w-full accent-white" />
              </div>
            </div>
            
            <button onClick={() => { setBrightness(100); setContrast(100); setSaturation(100); }} className="w-full mt-6 flex items-center justify-center gap-2 py-3 text-sm text-white/70 hover:text-white hover:bg-white/10 rounded-lg transition-colors border border-white/10 hover:border-white/20">
              <RotateCcw size={16} /> Reset Filters
            </button>
          </div>

        </div>

        {/* Canvas Area */}
        <div className="flex-1 flex items-center justify-center bg-black/40 rounded-2xl p-6 overflow-hidden shadow-inner relative border border-white/5">
          {imageSize.width > 0 && (
            <div className="relative shadow-[0_0_50px_rgba(0,0,0,0.5)] rounded-sm" style={{ width: imageSize.width, height: imageSize.height }}>
              <canvas 
                ref={imageCanvasRef} 
                className="absolute inset-0 z-10 pointer-events-none rounded-sm"
              />
              <canvas 
                ref={drawingCanvasRef}
                onMouseDown={startDrawing}
                onMouseMove={draw}
                onMouseUp={stopDrawing}
                onMouseLeave={stopDrawing}
                onTouchStart={startDrawing}
                onTouchMove={draw}
                onTouchEnd={stopDrawing}
                className="absolute inset-0 z-20 cursor-crosshair rounded-sm touch-none"
              />
            </div>
          )}
        </div>
        
      </div>
    </div>
  );
}
