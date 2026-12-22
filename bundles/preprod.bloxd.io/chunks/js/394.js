export const id = 394;
export const ids = [394];
export const modules = {
  66292: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      postprocessVertexShader: () => xk
    });
    var Qk = Gk(43380);
    const hk = "postprocessVertexShader",
      ck = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    Qk.e.ShadersStore[hk] || (Qk.e.ShadersStore[hk] = ck);
    const xk = {
      name: hk,
      shader: ck
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);