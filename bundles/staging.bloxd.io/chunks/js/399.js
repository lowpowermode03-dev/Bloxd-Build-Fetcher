export const id = 399;
export const ids = [399];
export const modules = {
  67018: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      postprocessVertexShader: () => XK
    });
    var pK = iK(43774);
    const aK = "postprocessVertexShader",
      AK = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    pK.b.ShadersStore[aK] || (pK.b.ShadersStore[aK] = AK);
    const XK = {
      name: aK,
      shader: AK
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);