export const id = 403;
export const ids = [403];
export const modules = {
  66327: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      passPixelShader: () => mi
    });
    var ei = Ui(43295);
    const Ri = "passPixelShader",
      Wi = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
    ei.b.ShadersStore[Ri] || (ei.b.ShadersStore[Ri] = Wi);
    const mi = {
      name: Ri,
      shader: Wi
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);