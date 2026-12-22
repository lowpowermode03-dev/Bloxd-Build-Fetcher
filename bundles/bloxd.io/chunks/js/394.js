export const id = 394;
export const ids = [394];
export const modules = {
  66363: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      postprocessVertexShader: () => KI
    });
    var AI = eI(43307);
    const XI = "postprocessVertexShader",
      aI = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    AI.c.ShadersStore[XI] || (AI.c.ShadersStore[XI] = aI);
    const KI = {
      name: XI,
      shader: aI
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);