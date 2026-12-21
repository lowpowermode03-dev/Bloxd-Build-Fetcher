export const id = 387;
export const ids = [387];
export const modules = {
  65373: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      postprocessVertexShader: () => lE
    });
    var uE = XE(42905);
    const OE = "postprocessVertexShader",
      pE = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    uE.d.ShadersStore[OE] || (uE.d.ShadersStore[OE] = pE);
    const lE = {
      name: OE,
      shader: pE
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);