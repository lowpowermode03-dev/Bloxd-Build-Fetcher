export const id = 407;
export const ids = [407];
export const modules = {
  67033: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      passPixelShader: () => Dm
    });
    var dm = Um(44116);
    const xm = "passPixelShader",
      Am = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
    dm.e.ShadersStore[xm] || (dm.e.ShadersStore[xm] = Am);
    const Dm = {
      name: xm,
      shader: Am
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);