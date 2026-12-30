export const id = 206;
export const ids = [206];
export const modules = {
  11216: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => XK,
      shaderPackTextures: () => VK
    });
    var pK = iK(8877);
    let aK = null,
      AK = null;

    function XK() {
      return AK ??= Promise.all([iK.e(102), iK.e(178)]).then((() => iK(44337))).then((KK => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: wK,
          textureNameToIndex: iK,
          textureAnimationData: AK
        } = KK;
        return aK ??= (0, pK.h)(iK, AK, wK), aK
      })), AK
    }

    function VK() {
      if (null === aK) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return aK
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);