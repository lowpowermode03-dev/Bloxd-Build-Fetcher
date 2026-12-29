export const id = 399;
export const ids = [399];
export const modules = {
  66994: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      postprocessVertexShader: () => Oh
    });
    var xh = Bh(43762);
    const Vh = "postprocessVertexShader",
      kh = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    xh.d.ShadersStore[Vh] || (xh.d.ShadersStore[Vh] = kh);
    const Oh = {
      name: Vh,
      shader: kh
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);