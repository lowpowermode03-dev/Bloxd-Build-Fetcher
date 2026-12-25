export const id = 403;
export const ids = [403];
export const modules = {
  66189: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      passPixelShader: () => gt
    });
    var kt = Bt(43399);
    const St = "passPixelShader",
      Nt = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
    kt.c.ShadersStore[St] || (kt.c.ShadersStore[St] = Nt);
    const gt = {
      name: St,
      shader: Nt
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);