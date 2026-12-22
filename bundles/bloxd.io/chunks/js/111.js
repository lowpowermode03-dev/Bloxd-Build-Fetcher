export const id = 111;
export const ids = [111];
export const modules = {
  7673: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      reportCarriedGlLossWait: () => hk
    });
    var Qk = Gk(6840);

    function hk(kk) {
      try {
        (0, Qk.c)(kk.message, kk.code, void 0, {}, {})
      } catch (mk) {
        console.warn("Couldn't report the last page's WebGL context wait", mk)
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);