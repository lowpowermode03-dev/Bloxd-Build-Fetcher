export const id = 399;
export const ids = [399];
export const modules = {
  66970: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      postprocessVertexShader: () => Dm
    });
    var dm = Um(44116);
    const xm = "postprocessVertexShader",
      Am = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    dm.e.ShadersStore[xm] || (dm.e.ShadersStore[xm] = Am);
    const Dm = {
      name: xm,
      shader: Am
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);