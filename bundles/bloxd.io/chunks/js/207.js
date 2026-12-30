export const id = 207;
export const ids = [206, 207, 210];
export const modules = {
  11021: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      forgetOwnShaderPack: () => Nw,
      forgetShaderPackActiveHint: () => jw,
      isOtherApiVersion: () => Uw,
      isShaderPackActive: () => pw,
      loadOwnShaderPack: () => Iw,
      pageShaderPackValidationVersion: () => iw,
      reconcileStoredShaderPackHint: () => Aw,
      removeShaderPack: () => fw,
      removeShaderPackIf: () => Jw,
      replaceShaderPack: () => Pw,
      restoreOwnShaderPack: () => Vw,
      saveShaderPack: () => Mw,
      shaderPackNeedsCheck: () => aw,
      storedPackOutcome: () => Tw,
      storedShaderPackFiles: () => Dw,
      switchShaderPack: () => nw,
      toStoredShaderPack: () => mw
    });
    var sw = xw(8748),
      Kw = xw(8742),
      ow = xw(30),
      vw = xw(6421),
      Ow = xw(1133),
      Ww = xw(6384),
      Sw = xw(11024),
      Cw = xw(11e3);
    const Hw = "shaderPackOwn";
    let bw = null;

    function mw(ww, dw, xw) {
      return {
        manifest: ww.manifest,
        files: (0, sw.w)(ww.files),
        validation: dw,
        ...xw && {
          listing: xw
        }
      }
    }

    function Dw(ww) {
      return Object.keys(ww.files).map((dw => ({
        path: dw,
        source: ww.files[dw]
      })))
    }
    let Yw = Promise.resolve();

    function tw(ww) {
      const dw = Yw.then(ww);
      return Yw = dw.catch((() => {})), dw
    }

    function Mw(ww, dw) {
      return tw((async () => {
        const xw = await yw(ww, dw);
        return xw && void 0 === ww.preset && await ow.h.removeItem(Hw), xw
      }))
    }

    function nw(ww, dw) {
      return tw((async () => {
        const xw = await (0, Sw.e)(!0);
        return !(null !== xw && void 0 === xw.preset && !await ow.h.setItem(Hw, xw)) && (null === ww ? (await Ew(), !0) : yw(ww, dw))
      }))
    }

    function Vw(ww) {
      return tw((async () => {
        var dw;
        const xw = null !== (dw = await ow.h.getItem(Hw)) && void 0 !== dw ? dw : null;
        return null !== xw && await yw(xw, ww) ? (await ow.h.removeItem(Hw), xw) : null
      }))
    }
    async function Iw() {
      var ww;
      return null !== (ww = await ow.h.getItem(Hw)) && void 0 !== ww ? ww : null
    }

    function Nw() {
      return tw((async () => {
        await ow.h.removeItem(Hw)
      }))
    }

    function Pw(ww, dw, xw) {
      return tw((async () => JSON.stringify(await (0, Sw.e)()) === JSON.stringify(ww) && (null === dw ? (await Ew(), !0) : yw(dw, xw))))
    }
    async function yw(ww, dw) {
      const xw = await ow.h.setItem(Sw.c, ww);
      return xw && hw(ww, dw), xw
    }
    async function Ew() {
      await ow.h.removeItem(Sw.c), (0, Ow.i)(null)
    }

    function fw() {
      return tw(Ew)
    }

    function Jw(ww) {
      return tw((async () => {
        const dw = await (0, Sw.e)(!0);
        return !(null === dw || !ww(dw)) && (await Ew(), !0)
      }))
    }

    function pw(ww, dw) {
      return "active" === Tw(ww, dw).kind
    }

    function Tw(ww, dw) {
      var xw;
      if (null === ww) return {
        kind: "none",
        reason: "nothingStored"
      };
      if ((0, vw.k)(ww)) return {
        kind: "active"
      };
      if (Uw(ww)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (xw = ww.validation) || void 0 === xw ? void 0 : xw.ok) && (ww.validation.failedInGame || !ww.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === dw) return {
        kind: "none",
        reason: "noCompiler"
      };
      const sw = aw(ww, dw);
      return !sw && ww.validation.ok ? {
        kind: "active"
      } : void 0 !== ww.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: sw ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function Uw(ww) {
      return !(0, Kw.l)(ww.manifest.apiVersion)
    }

    function iw(ww) {
      return bw ??= ww.Mq((0, Cw.shaderPackTextures)()), bw
    }

    function aw(ww, dw) {
      var xw;
      return (null === (xw = ww.validation) || void 0 === xw ? void 0 : xw.headerVersion) !== iw(dw)
    }

    function Aw(ww) {
      return tw((async () => {
        const dw = await (0, Sw.e)(!0);
        (null !== ww || null !== dw && null !== (0, vw.l)(dw)) && hw(dw, ww)
      }))
    }

    function jw() {
      return tw((async () => {
        (0, Ow.i)(null)
      }))
    }

    function hw(ww, dw) {
      null !== ww && pw(ww, dw) && !(0, Ww.shaderPackPresetTestStopsForcing)(ww) ? (0, Ow.i)(null !== (0, vw.l)(ww) ? "builtIn" : "active") : (0, Ow.i)(null)
    }
  },
  11e3: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => vw,
      shaderPackTextures: () => Ow
    });
    var sw = xw(8748);
    let Kw = null,
      ow = null;

    function vw() {
      return ow ??= Promise.all([xw.e(102), xw.e(178)]).then((() => xw(44371))).then((ww => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: dw,
          textureNameToIndex: xw,
          textureAnimationData: ow
        } = ww;
        return Kw ??= (0, sw.l)(xw, ow, dw), Kw
      })), ow
    }

    function Ow() {
      if (null === Kw) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return Kw
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);