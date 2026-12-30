export const id = 206;
export const ids = [206];
export const modules = {
  11e3: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => vw,
      shaderPackTextures: () => Ow
    });
    var sw = xw(8748);
    let Kw = null,
      ow = null;

    function vw() {
      return ow ??= Promise.all([xw.e(102), xw.e(178)]).then((() => xw(44371))).then((ww => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: dw,
          textureNameToIndex: xw,
          textureAnimationData: ow
        } = ww;
        return Kw ??= (0, sw.l)(xw, ow, dw), Kw
      })), ow
    }

    function Ow() {
      if (null === Kw) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return Kw
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);