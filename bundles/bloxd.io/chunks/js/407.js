export const id = 407;
export const ids = [407];
export const modules = {
  66648: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      passPixelShader: () => vw
    });
    var sw = xw(43801);
    const Kw = "passPixelShader",
      ow = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
    sw.e.ShadersStore[Kw] || (sw.e.ShadersStore[Kw] = ow);
    const vw = {
      name: Kw,
      shader: ow
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);