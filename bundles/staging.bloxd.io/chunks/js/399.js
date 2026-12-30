export const id = 399;
export const ids = [399];
export const modules = {
  66592: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      postprocessVertexShader: () => vw
    });
    var sw = xw(43801);
    const Kw = "postprocessVertexShader",
      ow = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    sw.e.ShadersStore[Kw] || (sw.e.ShadersStore[Kw] = ow);
    const vw = {
      name: Kw,
      shader: ow
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);