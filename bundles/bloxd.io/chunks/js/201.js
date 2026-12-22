export const id = 201;
export const ids = [201];
export const modules = {
  10120: (II, LI, eI) => {
    eI.d(LI, {
      d: () => KI,
      shaderPackTextures: () => SI
    });
    var AI = eI(7931);
    let XI = null,
      aI = null;

    function KI() {
      return aI ??= Promise.all([eI.e(100), eI.e(175)]).then((() => eI(43825))).then((II => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: LI,
          textureNameToIndex: eI,
          textureAnimationData: aI
        } = II;
        return XI ??= (0, AI.h)(eI, aI, LI), XI
      })), aI
    }

    function SI() {
      if (null === XI) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return XI
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);