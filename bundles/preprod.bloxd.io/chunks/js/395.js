export const id = 395;
export const ids = [395];
export const modules = {
  66269: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      postprocessVertexShader: () => mi
    });
    var ei = Ui(43295);
    const Ri = "postprocessVertexShader",
      Wi = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    ei.b.ShadersStore[Ri] || (ei.b.ShadersStore[Ri] = Wi);
    const mi = {
      name: Ri,
      shader: Wi
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);