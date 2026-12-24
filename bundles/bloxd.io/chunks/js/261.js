export const id = 261;
export const ids = [261];
export const modules = {
  13785: (ii, ui, Ui) => {
    Ui.r(ui);
    var ei = Ui(8195),
      Ri = Ui(13794),
      Wi = Ui(13801),
      mi = Ui(2298);
    let li = null;
    (0, mi.c)((ii => {
      li ??= new ei.Howl({
        src: [...(0, Wi.n)("uiClick").src]
      });
      const ui = li.play(Ri.b);
      (0, Ri.c)(li, .5 * ii, ui)
    }))
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);