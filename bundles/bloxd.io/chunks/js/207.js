export const id = 207;
export const ids = [207];
export const modules = {
  11104: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => TD,
      shaderPackTextures: () => vD
    });
    var cD = aD(8818);
    let mD = null,
      kD = null;

    function TD() {
      return kD ??= Promise.all([aD.e(103), aD.e(102), aD.e(179)]).then((() => aD(44672))).then((DD => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: ED,
          textureNameToIndex: aD,
          textureAnimationData: kD
        } = DD;
        return mD ??= (0, cD.n)(aD, kD, ED), mD
      })), kD
    }

    function vD() {
      if (null === mD) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return mD
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);