export const id = 178;
export const ids = [178];
export const modules = {
  44371: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      FORMER_BLOCK_IMAGE_NAMES: () => sw,
      textureAnimationData: () => Kw.s,
      textureNameToIndex: () => Kw.u
    });
    const sw = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((ww => [ww, `${ww}_block`])));
    var Kw = xw(10389)
  },
  10508: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Kw,
      f: () => ow
    });
    var sw = xw(10431);
    const Kw = "Air",
      ow = new sw.g(Kw, 0, "", (0, sw.q)(""))
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);