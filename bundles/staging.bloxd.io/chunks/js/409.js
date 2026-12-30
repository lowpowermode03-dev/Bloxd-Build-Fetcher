export const id = 409;
export const ids = [409];
export const modules = {
  67266: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      passPixelShader: () => TD
    });
    var cD = aD(44113);
    const mD = "passPixelShader",
      kD = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
    cD.d.ShadersStore[mD] || (cD.d.ShadersStore[mD] = kD);
    const TD = {
      name: mD,
      shader: kD
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);