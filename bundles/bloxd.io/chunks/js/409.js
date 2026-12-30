export const id = 409;
export const ids = [409];
export const modules = {
  66803: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      passPixelShader: () => nm
    });
    var am = Qm(43758);
    const Xm = "passPixelShader",
      Om = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
    am.d.ShadersStore[Xm] || (am.d.ShadersStore[Xm] = Om);
    const nm = {
      name: Xm,
      shader: Om
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);