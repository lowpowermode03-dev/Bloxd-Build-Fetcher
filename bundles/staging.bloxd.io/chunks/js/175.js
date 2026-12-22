export const id = 175;
export const ids = [175];
export const modules = {
  43909: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      FORMER_BLOCK_IMAGE_NAMES: () => Qk,
      textureAnimationData: () => hk.m,
      textureNameToIndex: () => hk.o
    });
    const Qk = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((kk => [kk, `${kk}_block`])));
    var hk = Gk(9761)
  },
  9886: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => hk,
      d: () => ck
    });
    var Qk = Gk(9799);
    const hk = "Air",
      ck = Object.freeze(new Qk.d(hk, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);