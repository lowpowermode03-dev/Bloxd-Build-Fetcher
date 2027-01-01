export const id = 411;
export const ids = [411];
export const modules = {
  66957: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      passPixelShader: () => gC
    });
    var IC = zC(44092);
    const wC = "passPixelShader",
      cC = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
    IC.b.ShadersStore[wC] || (IC.b.ShadersStore[wC] = cC);
    const gC = {
      name: wC,
      shader: cC
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);