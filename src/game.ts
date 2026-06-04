export class Game {
  canvas: HTMLCanvasElement;
  gl: WebGLRenderingContext;
  width: number;
  height: number;

  constructor() {
    this.canvas = document.body.appendChild(document.createElement("canvas"));

    {
      const gl = this.canvas.getContext("webgl")
      if (!gl) {
        throw Error("Error: Unable to get WebGL context");
      } else {
        this.gl = gl;
      }
    }

    this.width = 0;
    this.height = 0;
    this.resize();

    window.addEventListener("resize", () => this.resize());
  }

  resize(): void {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
    this.width = this.canvas.width;
    this.height = this.canvas.height;
  }
}