export const id = 258;
export const ids = [258];
export const modules = {
  13265: (II, LI, eI) => {
    eI.r(LI);
    var AI = eI(7735),
      XI = eI(13274),
      aI = eI(13280),
      KI = eI(2199);
    let SI = null;
    (0, KI.c)((II => {
      SI ??= new AI.Howl({
        src: [...(0, aI.u)("uiClick").src]
      });
      const LI = SI.play(XI.c);
      (0, XI.d)(SI, .5 * II, LI)
    }))
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);