import { useEffect, useRef } from "react";

export default function CubicGraph({a,b,c,d,roots}:{a:number,b:number,c:number,d:number,roots:number[]}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    ctx.clearRect(0,0,canvas.width,canvas.height);

    const scaleX = 20;
    const scaleY = 20;

    // axes
    ctx.beginPath();
    ctx.moveTo(0, canvas.height/2);
    ctx.lineTo(canvas.width, canvas.height/2);
    ctx.moveTo(canvas.width/2,0);
    ctx.lineTo(canvas.width/2,canvas.height);
    ctx.stroke();

    // curve
    ctx.beginPath();
    for (let px=-canvas.width/2; px<canvas.width/2; px+=0.5){
      const x = px/scaleX;
      const y = a*x**3 + b*x**2 + c*x + d;
      const py = -y*scaleY;

      if(px === -canvas.width/2)
        ctx.moveTo(canvas.width/2+px, canvas.height/2+py);
      else
        ctx.lineTo(canvas.width/2+px, canvas.height/2+py);
    }
    ctx.stroke();

    // roots
    ctx.fillStyle = "blue";
    roots.forEach(r=>{
      ctx.beginPath();
      ctx.arc(canvas.width/2 + r*scaleX, canvas.height/2, 4, 0, 2*Math.PI);
      ctx.fill();
    });

  }, [a,b,c,d,roots]);

  return <canvas ref={canvasRef} width={800} height={800} className="border"/>;
}