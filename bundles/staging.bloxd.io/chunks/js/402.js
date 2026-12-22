export const id = 402;
export const ids = [402];
export const modules = {
  66422: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      passPixelShader: () => KI
    });
    var AI = eI(43307);
    const XI = "passPixelShader",
      aI = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
    AI.c.ShadersStore[XI] || (AI.c.ShadersStore[XI] = aI);
    const KI = {
      name: XI,
      shader: aI
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);