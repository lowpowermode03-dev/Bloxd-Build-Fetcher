export const id = 402;
export const ids = [402];
export const modules = {
  66301: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      passPixelShader: () => ZF
    });
    var EF = yF(43430);
    const VF = "passPixelShader",
      UF = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
    EF.c.ShadersStore[VF] || (EF.c.ShadersStore[VF] = UF);
    const ZF = {
      name: VF,
      shader: UF
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);