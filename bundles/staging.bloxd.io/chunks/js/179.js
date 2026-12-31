export const id = 179;
export const ids = [179];
export const modules = {
  44849: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      FORMER_BLOCK_IMAGE_NAMES: () => EU,
      textureAnimationData: () => cU.s,
      textureNameToIndex: () => cU.v
    });
    const EU = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((UU => [UU, `${UU}_block`])));
    var cU = aU(10610)
  },
  10752: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => cU,
      d: () => XU
    });
    var EU = aU(10663);
    const cU = "Air",
      XU = new EU.d(cU, 0, "", (0, EU.o)(""))
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);