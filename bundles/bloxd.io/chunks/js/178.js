export const id = 178;
export const ids = [178];
export const modules = {
  44317: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      FORMER_BLOCK_IMAGE_NAMES: () => xh,
      textureAnimationData: () => Vh.s,
      textureNameToIndex: () => Vh.t
    });
    const xh = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((hh => [hh, `${hh}_block`])));
    var Vh = Bh(10287)
  },
  10422: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Vh,
      g: () => kh
    });
    var xh = Bh(10324);
    const Vh = "Air",
      kh = new xh.d(Vh, 0, "", (0, xh.m)(""))
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);