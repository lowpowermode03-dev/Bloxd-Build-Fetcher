export const id = 403;
export const ids = [403];
export const modules = {
  67628: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      postprocessVertexShader: () => dU
    });
    var EU = aU(44324);
    const cU = "postprocessVertexShader",
      XU = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    EU.e.ShadersStore[cU] || (EU.e.ShadersStore[cU] = XU);
    const dU = {
      name: cU,
      shader: XU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);