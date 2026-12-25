export const id = 395;
export const ids = [395];
export const modules = {
  66129: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      postprocessVertexShader: () => gt
    });
    var kt = Bt(43399);
    const St = "postprocessVertexShader",
      Nt = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    kt.c.ShadersStore[St] || (kt.c.ShadersStore[St] = Nt);
    const gt = {
      name: St,
      shader: Nt
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);