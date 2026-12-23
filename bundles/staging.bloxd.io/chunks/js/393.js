export const id = 393;
export const ids = [393];
export const modules = {
  66167: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      postprocessVertexShader: () => fV
    });
    var kV = FV(43342);
    const iV = "postprocessVertexShader",
      lV = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    kV.c.ShadersStore[iV] || (kV.c.ShadersStore[iV] = lV);
    const fV = {
      name: iV,
      shader: lV
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);