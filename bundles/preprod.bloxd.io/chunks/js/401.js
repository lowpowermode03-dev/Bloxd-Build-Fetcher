export const id = 401;
export const ids = [401];
export const modules = {
  66216: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      passPixelShader: () => fV
    });
    var kV = FV(43342);
    const iV = "passPixelShader",
      lV = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
    kV.c.ShadersStore[iV] || (kV.c.ShadersStore[iV] = lV);
    const fV = {
      name: iV,
      shader: lV
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);