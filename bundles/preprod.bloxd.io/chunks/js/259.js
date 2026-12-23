export const id = 259;
export const ids = [259];
export const modules = {
  13498: (VV, GV, FV) => {
    FV.r(GV);
    var kV = FV(7941),
      iV = FV(13505),
      lV = FV(13507),
      fV = FV(2343);
    let KV = null;
    (0, fV.c)((VV => {
      KV ??= new kV.Howl({
        src: [...(0, lV.v)("uiClick").src]
      });
      const GV = KV.play(iV.d);
      (0, iV.f)(KV, .5 * VV, GV)
    }))
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);