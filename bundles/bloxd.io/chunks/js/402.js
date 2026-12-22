export const id = 402;
export const ids = [402];
export const modules = {
  66340: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      passPixelShader: () => xk
    });
    var Qk = Gk(43380);
    const hk = "passPixelShader",
      ck = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
    Qk.e.ShadersStore[hk] || (Qk.e.ShadersStore[hk] = ck);
    const xk = {
      name: hk,
      shader: ck
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);