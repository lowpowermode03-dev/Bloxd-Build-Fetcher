export const id = 248;
export const ids = [248];
export const modules = {
  13247: (EE, mE, XE) => {
    XE.r(mE);
    var uE = XE(7917),
      OE = XE(13256),
      pE = XE(13259),
      lE = XE(2302);
    let UE = null;
    (0, lE.d)((EE => {
      UE ??= new uE.Howl({
        src: [...(0, pE.k)("uiClick").src]
      });
      const mE = UE.play(OE.b);
      (0, OE.f)(UE, .5 * EE, mE)
    }))
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);