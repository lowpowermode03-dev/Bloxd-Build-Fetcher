export const id = 206;
export const ids = [206];
export const modules = {
  11078: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Dm,
      shaderPackTextures: () => Bm
    });
    var dm = Um(8818);
    let xm = null,
      Am = null;

    function Dm() {
      return Am ??= Promise.all([Um.e(102), Um.e(178)]).then((() => Um(44663))).then((mm => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: Hm,
          textureNameToIndex: Um,
          textureAnimationData: Am
        } = mm;
        return xm ??= (0, dm.n)(Um, Am, Hm), xm
      })), Am
    }

    function Bm() {
      if (null === xm) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return xm
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);