export const id = 178;
export const ids = [178];
export const modules = {
  44337: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      FORMER_BLOCK_IMAGE_NAMES: () => pK,
      textureAnimationData: () => aK.p,
      textureNameToIndex: () => aK.s
    });
    const pK = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((KK => [KK, `${KK}_block`])));
    var aK = iK(10591)
  },
  10730: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => aK,
      f: () => AK
    });
    var pK = iK(10646);
    const aK = "Air",
      AK = new pK.f(aK, 0, "", (0, pK.l)(""))
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);