export const id = 179;
export const ids = [179];
export const modules = {
  44672: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      FORMER_BLOCK_IMAGE_NAMES: () => cD,
      textureAnimationData: () => mD.v,
      textureNameToIndex: () => mD.z
    });
    const cD = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((DD => [DD, `${DD}_block`])));
    var mD = aD(10504)
  },
  10632: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => mD,
      f: () => kD
    });
    var cD = aD(10551);
    const mD = "Air",
      kD = new cD.f(mD, 0, "", (0, cD.k)(""))
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);