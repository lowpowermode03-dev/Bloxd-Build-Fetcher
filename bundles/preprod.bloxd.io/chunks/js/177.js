export const id = 177;
export const ids = [177];
export const modules = {
  44392: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      FORMER_BLOCK_IMAGE_NAMES: () => aZ,
      textureAnimationData: () => sZ.o,
      textureNameToIndex: () => sZ.q
    });
    const aZ = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((ZZ => [ZZ, `${ZZ}_block`])));
    var sZ = QZ(10264)
  },
  10380: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => sZ,
      g: () => GZ
    });
    var aZ = QZ(10310);
    const sZ = "Air",
      GZ = Object.freeze(new aZ.f(sZ, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);