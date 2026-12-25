export const id = 261;
export const ids = [261];
export const modules = {
  13661: (tt, rt, Bt) => {
    Bt.r(rt);
    var kt = Bt(8159),
      St = Bt(13665),
      Nt = Bt(13672),
      gt = Bt(2235);
    let Lt = null;
    (0, gt.b)((tt => {
      Lt ??= new kt.Howl({
        src: [...(0, Nt.v)("uiClick").src]
      });
      const rt = Lt.play(St.e);
      (0, St.f)(Lt, .5 * tt, rt)
    }))
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);