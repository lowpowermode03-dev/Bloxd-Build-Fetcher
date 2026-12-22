export const id = 258;
export const ids = [258];
export const modules = {
  13448: (FF, LF, yF) => {
    yF.r(LF);
    var EF = yF(7838),
      VF = yF(13456),
      UF = yF(13462),
      ZF = yF(2283);
    let pF = null;
    (0, ZF.d)((FF => {
      pF ??= new EF.Howl({
        src: [...(0, UF.q)("uiClick").src]
      });
      const LF = pF.play(VF.c);
      (0, VF.d)(pF, .5 * FF, LF)
    }))
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);