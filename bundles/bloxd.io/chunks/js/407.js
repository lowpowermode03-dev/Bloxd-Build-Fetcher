export const id = 407;
export const ids = [407];
export const modules = {
  67084: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      passPixelShader: () => XK
    });
    var pK = iK(43774);
    const aK = "passPixelShader",
      AK = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
    pK.b.ShadersStore[aK] || (pK.b.ShadersStore[aK] = AK);
    const XK = {
      name: aK,
      shader: AK
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);