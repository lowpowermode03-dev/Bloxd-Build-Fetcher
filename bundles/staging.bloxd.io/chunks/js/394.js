export const id = 394;
export const ids = [394];
export const modules = {
  66249: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      postprocessVertexShader: () => ZF
    });
    var EF = yF(43430);
    const VF = "postprocessVertexShader",
      UF = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    EF.c.ShadersStore[VF] || (EF.c.ShadersStore[VF] = UF);
    const ZF = {
      name: VF,
      shader: UF
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);