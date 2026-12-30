export const id = 401;
export const ids = [401];
export const modules = {
  66734: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      postprocessVertexShader: () => nm
    });
    var am = Qm(43758);
    const Xm = "postprocessVertexShader",
      Om = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    am.d.ShadersStore[Xm] || (am.d.ShadersStore[Xm] = Om);
    const nm = {
      name: Xm,
      shader: Om
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);