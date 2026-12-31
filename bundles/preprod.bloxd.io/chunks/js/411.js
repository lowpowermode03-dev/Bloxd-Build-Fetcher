export const id = 411;
export const ids = [411];
export const modules = {
  67679: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      passPixelShader: () => dU
    });
    var EU = aU(44324);
    const cU = "passPixelShader",
      XU = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
    EU.e.ShadersStore[cU] || (EU.e.ShadersStore[cU] = XU);
    const dU = {
      name: cU,
      shader: XU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);