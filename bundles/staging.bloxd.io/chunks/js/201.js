export const id = 201;
export const ids = [201];
export const modules = {
  10313: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => ZF,
      shaderPackTextures: () => pF
    });
    var EF = yF(8022);
    let VF = null,
      UF = null;

    function ZF() {
      return UF ??= Promise.all([yF.e(100), yF.e(175)]).then((() => yF(43989))).then((FF => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: LF,
          textureNameToIndex: yF,
          textureAnimationData: UF
        } = FF;
        return VF ??= (0, EF.m)(yF, UF, LF), VF
      })), UF
    }

    function pF() {
      if (null === VF) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return VF
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);