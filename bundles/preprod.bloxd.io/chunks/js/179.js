export const id = 179;
export const ids = [179];
export const modules = {
  44299: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      FORMER_BLOCK_IMAGE_NAMES: () => am,
      textureAnimationData: () => Xm.n,
      textureNameToIndex: () => Xm.q
    });
    const am = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((mm => [mm, `${mm}_block`])));
    var Xm = Qm(10442)
  },
  10575: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Xm,
      i: () => Om
    });
    var am = Qm(10480);
    const Xm = "Air",
      Om = new am.g(Xm, 0, "", (0, am.n)(""))
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);