export const id = 175;
export const ids = [175];
export const modules = {
  43989: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      FORMER_BLOCK_IMAGE_NAMES: () => EF,
      textureAnimationData: () => VF.q,
      textureNameToIndex: () => VF.t
    });
    const EF = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((FF => [FF, `${FF}_block`])));
    var VF = yF(9693)
  },
  9810: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => VF,
      e: () => UF
    });
    var EF = yF(9733);
    const VF = "Air",
      UF = Object.freeze(new EF.e(VF, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);