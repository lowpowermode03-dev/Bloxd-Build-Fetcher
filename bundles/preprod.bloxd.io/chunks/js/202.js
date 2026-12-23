export const id = 202;
export const ids = [202];
export const modules = {
  10393: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => fV,
      shaderPackTextures: () => KV
    });
    var kV = FV(8124);
    let iV = null,
      lV = null;

    function fV() {
      return lV ??= Promise.all([FV.e(100), FV.e(176)]).then((() => FV(43867))).then((VV => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: GV,
          textureNameToIndex: FV,
          textureAnimationData: lV
        } = VV;
        return iV ??= (0, kV.o)(FV, lV, GV), iV
      })), lV
    }

    function KV() {
      if (null === iV) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return iV
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);