export const id = 204;
export const ids = [204];
export const modules = {
  10630: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => mi,
      shaderPackTextures: () => li
    });
    var ei = Ui(8383);
    let Ri = null,
      Wi = null;

    function mi() {
      return Wi ??= Promise.all([Ui.e(101), Ui.e(178)]).then((() => Ui(43852))).then((ii => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: ui,
          textureNameToIndex: Ui,
          textureAnimationData: Wi
        } = ii;
        return Ri ??= (0, ei.j)(Ui, Wi, ui), Ri
      })), Wi
    }

    function li() {
      if (null === Ri) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return Ri
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);