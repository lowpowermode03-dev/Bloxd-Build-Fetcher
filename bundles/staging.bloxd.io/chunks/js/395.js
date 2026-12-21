export const id = 395;
export const ids = [395];
export const modules = {
  65435: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      passPixelShader: () => lE
    });
    var uE = XE(42905);
    const OE = "passPixelShader",
      pE = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
    uE.d.ShadersStore[OE] || (uE.d.ShadersStore[OE] = pE);
    const lE = {
      name: OE,
      shader: pE
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);