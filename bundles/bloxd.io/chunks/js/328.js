export const id = 328;
export const ids = [328];
export const modules = {
  44609: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      reportLowDroppedToClassic: () => mw,
      reportShaderPackCouldntRun: () => Hw,
      reportShaderPackFailedInGame: () => bw,
      reportShaderPackSession: () => Dw
    });
    var sw = xw(456),
      Kw = xw(946),
      ow = xw(2083),
      vw = xw(2606),
      Ow = xw(2100),
      Ww = xw(42750),
      Sw = xw(1263),
      Cw = xw(42738);

    function Hw(ww) {
      (0, vw.reportClientError)("matchmake_failed", ww, sw.n[sw.n.SHADER_PACK])
    }

    function bw() {
      Hw("shaderPack:failedToCompile"), Cw.shaderPackPage.loadActivePreset().then((async ww => {
        if (null !== ww && void 0 !== ww && ww.presetCopy) {
          const {
            turnOffFailedPreset: dw
          } = await xw.e(202).then((() => xw(11018)));
          await dw(ww.presetCopy)
        } else if (null !== ww && void 0 !== ww && ww.fromTestArm) {
          const {
            noteShaderPackPresetV2LowFailed: ww
          } = await Promise.resolve().then((() => xw(6419)));
          ww()
        }
      })).catch((ww => {
        console.error("Failed to turn off the shader pack preset", ww)
      }))
    }

    function mw() {
      Hw("shaderPack:lowDroppedToClassic"), Cw.shaderPackPage.loadActivePreset().then((async ww => {
        if (null !== ww && void 0 !== ww && ww.presetCopy) {
          const {
            turnOffFailedPreset: dw
          } = await xw.e(202).then((() => xw(11018)));
          await dw(ww.presetCopy)
        } else if (null !== ww && void 0 !== ww && ww.fromTestArm) {
          const {
            noteShaderPackPresetV2LowDroppedOnGl: ww
          } = await Promise.resolve().then((() => xw(6419)));
          ww()
        }
      })).catch((ww => {
        console.error("Failed to turn off the Low WebGL2 dropped", ww)
      }))
    }
    async function Dw(ww, dw) {
      var xw;
      const sw = null === (xw = await Cw.shaderPackPage.preload()) || void 0 === xw ? void 0 : xw.listing,
        vw = (0, Ww.d)();
      sw && null !== vw && await Ow.d.reportShaderPackSession(ww, {
        packId: sw.packId,
        sourceHash: sw.sourceHash,
        game: (0, ow.f)(dw, Kw.L, "other"),
        playSessionId: vw,
        visitSessionId: (0, Sw.h)()
      })
    }
  },
  42750: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => bw,
      e: () => Cw,
      i: () => mw,
      m: () => Hw
    });
    var sw = xw(161),
      Kw = xw(1164),
      ow = xw(1267),
      vw = xw(30);
    const Ow = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      Ww = "playSessionGameNameWithVariation",
      Sw = "wasMatchmakePlayer";

    function Cw() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : vw.n;
      (0, ow.h)(ww, Ow)
    }

    function Hw() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : vw.n).setItem(Sw, !0)
    }

    function bw() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : vw.n;
      return (0, ow.b)(ww, Ow)
    }

    function mw(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vw.n;
      const xw = (0, ow.b)(dw, Ow),
        Cw = function(ww) {
          const dw = ww.getItem(Ww);
          return "string" !== typeof dw ? null : dw
        }(dw),
        Hw = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : vw.n).getItem(Sw)
        }(dw);
      let bw;
      return bw = null !== xw && null !== Cw && (0, ow.d)(dw, Ow) && function(ww, dw, xw) {
          const Kw = (0, sw.Ib)(ww),
            ow = (0, sw.Ib)(dw),
            vw = (0, sw.Bb)(ww),
            Ow = (0, sw.Bb)(dw);
          return !(Kw !== ow || !xw) || Kw === ow && vw === Ow
        }(Cw, ww, Hw) ? xw : (0, Kw.f)(), (0, ow.k)(dw, Ow, bw), dw.setItem(Ww, ww),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : vw.n).removeItem(Sw)
        }(dw), bw
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);