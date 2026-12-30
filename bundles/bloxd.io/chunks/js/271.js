export const id = 271;
export const ids = [271, 272];
export const modules = {
  39534: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      logProfilePictureLayerFailure: () => ow
    });
    var sw = xw(1696),
      Kw = xw(39540);

    function ow(ww, dw, xw, ow) {
      (0, sw.logClientLineFromEveryPage)("profile picture layer failed to load", {
        site: "profilePicture",
        layer: ww,
        src: dw,
        outcome: xw,
        failures: String(ow),
        ...(0, Kw.deviceLogFields)()
      })
    }
  },
  39540: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      deviceLogFields: () => vw
    });
    var sw = xw(3322),
      Kw = xw(1005);

    function ow(ww) {
      return "number" === typeof ww && Number.isFinite(ww) && ww > 0 ? String(ww) : "unknown"
    }

    function vw() {
      var ww;
      return {
        gpu: null !== (ww = (0, Kw.B)()) && void 0 !== ww ? ww : "unknown",
        deviceMemory: ow((0, sw.t)()),
        cores: ow(navigator.hardwareConcurrency)
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);