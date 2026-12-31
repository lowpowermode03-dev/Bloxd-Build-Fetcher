export const id = 208;
export const ids = [208];
export const modules = {
  11237: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => dU,
      shaderPackTextures: () => HU
    });
    var EU = aU(8907);
    let cU = null,
      XU = null;

    function dU() {
      return XU ??= Promise.all([aU.e(103), aU.e(102), aU.e(179)]).then((() => aU(44849))).then((UU => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: pU,
          textureNameToIndex: aU,
          textureAnimationData: XU
        } = UU;
        return cU ??= (0, EU.k)(aU, XU, pU), cU
      })), XU
    }

    function HU() {
      if (null === cU) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return cU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);