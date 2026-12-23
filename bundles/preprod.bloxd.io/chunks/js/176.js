export const id = 176;
export const ids = [176];
export const modules = {
  43867: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      FORMER_BLOCK_IMAGE_NAMES: () => kV,
      textureAnimationData: () => iV.v,
      textureNameToIndex: () => iV.z
    });
    const kV = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((VV => [VV, `${VV}_block`])));
    var iV = FV(9799)
  },
  9924: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => iV,
      e: () => lV
    });
    var kV = FV(9845);
    const iV = "Air",
      lV = Object.freeze(new kV.g(iV, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);