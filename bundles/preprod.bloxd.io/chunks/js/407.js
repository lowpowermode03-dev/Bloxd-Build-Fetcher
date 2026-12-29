export const id = 407;
export const ids = [407];
export const modules = {
  67049: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      passPixelShader: () => Oh
    });
    var xh = Bh(43762);
    const Vh = "passPixelShader",
      kh = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
    xh.d.ShadersStore[Vh] || (xh.d.ShadersStore[Vh] = kh);
    const Oh = {
      name: Vh,
      shader: kh
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);