export const id = 403;
export const ids = [403];
export const modules = {
  66899: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      postprocessVertexShader: () => gC
    });
    var IC = zC(44092);
    const wC = "postprocessVertexShader",
      cC = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    IC.b.ShadersStore[wC] || (IC.b.ShadersStore[wC] = cC);
    const gC = {
      name: wC,
      shader: cC
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);