export const id = 178;
export const ids = [178];
export const modules = {
  44663: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      FORMER_BLOCK_IMAGE_NAMES: () => dm,
      textureAnimationData: () => xm.s,
      textureNameToIndex: () => xm.w
    });
    const dm = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((mm => [mm, `${mm}_block`])));
    var xm = Um(10466)
  },
  10594: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => xm,
      e: () => Am
    });
    var dm = Um(10508);
    const xm = "Air",
      Am = new dm.h(xm, 0, "", (0, dm.t)(""))
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);