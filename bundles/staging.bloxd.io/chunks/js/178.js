export const id = 178;
export const ids = [178];
export const modules = {
  43893: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      FORMER_BLOCK_IMAGE_NAMES: () => kt,
      textureAnimationData: () => St.t,
      textureNameToIndex: () => St.u
    });
    const kt = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((tt => [tt, `${tt}_block`])));
    var St = Bt(9997)
  },
  10115: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => St,
      e: () => Nt
    });
    var kt = Bt(10033);
    const St = "Air",
      Nt = Object.freeze(new kt.d(St, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);