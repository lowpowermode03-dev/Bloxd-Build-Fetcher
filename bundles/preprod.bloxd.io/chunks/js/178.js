export const id = 178;
export const ids = [178];
export const modules = {
  43852: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      FORMER_BLOCK_IMAGE_NAMES: () => ei,
      textureAnimationData: () => Ri.x,
      textureNameToIndex: () => Ri.A
    });
    const ei = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((ii => [ii, `${ii}_block`])));
    var Ri = Ui(10003)
  },
  10132: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Ri,
      h: () => Wi
    });
    var ei = Ui(10042);
    const Ri = "Air",
      Wi = Object.freeze(new ei.f(Ri, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);