export const id = 111;
export const ids = [111];
export const modules = {
  7728: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      reportCarriedGlLossWait: () => OE
    });
    var uE = XE(6897);

    function OE(EE) {
      try {
        (0, uE.b)(EE.message, EE.code, void 0, {}, {})
      } catch (mE) {
        console.warn("Couldn't report the last page's WebGL context wait", mE)
      }
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);