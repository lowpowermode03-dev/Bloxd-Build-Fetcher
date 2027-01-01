export const id = 179;
export const ids = [179];
export const modules = {
  44631: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      FORMER_BLOCK_IMAGE_NAMES: () => IC,
      textureAnimationData: () => wC.m,
      textureNameToIndex: () => wC.n
    });
    const IC = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((CC => [CC, `${CC}_block`])));
    var wC = zC(10683)
  },
  10830: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => wC,
      f: () => cC
    });
    var IC = zC(10723);
    const wC = "Air",
      cC = new IC.f(wC, 0, "", (0, IC.s)(""))
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);