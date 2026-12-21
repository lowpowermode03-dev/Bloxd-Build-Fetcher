export const id = 168;
export const ids = [168];
export const modules = {
  38503: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      FORMER_BLOCK_IMAGE_NAMES: () => uE,
      textureAnimationData: () => OE.p,
      textureNameToIndex: () => OE.t
    });
    const uE = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((EE => [EE, `${EE}_block`])));
    var OE = XE(9704)
  },
  9813: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => OE,
      g: () => pE
    });
    var uE = XE(9741);
    const OE = "Air",
      pE = Object.freeze(new uE.i(OE, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);