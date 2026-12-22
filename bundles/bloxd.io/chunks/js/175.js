export const id = 175;
export const ids = [175];
export const modules = {
  43825: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      FORMER_BLOCK_IMAGE_NAMES: () => AI,
      textureAnimationData: () => XI.p,
      textureNameToIndex: () => XI.r
    });
    const AI = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((II => [II, `${II}_block`])));
    var XI = eI(9539)
  },
  9662: (II, LI, eI) => {
    eI.d(LI, {
      e: () => XI,
      g: () => aI
    });
    var AI = eI(9580);
    const XI = "Air",
      aI = Object.freeze(new AI.g(XI, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);