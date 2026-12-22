export const id = 323;
export const ids = [323];
export const modules = {
  44116: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      reportLowDroppedToClassic: () => nk,
      reportShaderPackCouldntRun: () => jk,
      reportShaderPackFailedInGame: () => Mk,
      reportShaderPackSession: () => ek
    });
    var Qk = Gk(730),
      hk = Gk(902),
      ck = Gk(1946),
      xk = Gk(2349),
      Hk = Gk(1958),
      Jk = Gk(42077),
      dk = Gk(1164),
      Zk = Gk(42072);

    function jk(kk) {
      (0, xk.reportClientError)("matchmake_failed", kk, Qk.i[Qk.i.SHADER_PACK])
    }

    function Mk() {
      jk("shaderPack:failedToCompile"), Zk.shaderPackPage.loadActivePreset().then((async kk => {
        if (null !== kk && void 0 !== kk && kk.presetCopy) {
          const {
            turnOffFailedPreset: mk
          } = await Gk.e(197).then((() => Gk(10381)));
          await mk(kk.presetCopy)
        } else if (null !== kk && void 0 !== kk && kk.fromTestArm) {
          const {
            noteShaderPackPresetV2LowFailed: kk
          } = await Promise.resolve().then((() => Gk(5869)));
          kk()
        }
      })).catch((kk => {
        console.error("Failed to turn off the shader pack preset", kk)
      }))
    }

    function nk() {
      jk("shaderPack:lowDroppedToClassic"), Zk.shaderPackPage.loadActivePreset().then((async kk => {
        if (null !== kk && void 0 !== kk && kk.presetCopy) {
          const {
            turnOffFailedPreset: mk
          } = await Gk.e(197).then((() => Gk(10381)));
          await mk(kk.presetCopy)
        } else if (null !== kk && void 0 !== kk && kk.fromTestArm) {
          const {
            noteShaderPackPresetV2LowDroppedOnGl: kk
          } = await Promise.resolve().then((() => Gk(5869)));
          kk()
        }
      })).catch((kk => {
        console.error("Failed to turn off the Low WebGL2 dropped", kk)
      }))
    }
    async function ek(kk, mk) {
      var Gk;
      const Qk = null === (Gk = await Zk.shaderPackPage.preload()) || void 0 === Gk ? void 0 : Gk.listing,
        xk = (0, Jk.d)();
      Qk && null !== xk && await Hk.b.reportShaderPackSession(kk, {
        packId: Qk.packId,
        sourceHash: Qk.sourceHash,
        game: (0, ck.e)(mk, hk.D, "other"),
        playSessionId: xk,
        visitSessionId: (0, dk.getVisitSessionId)()
      })
    }
  },
  42077: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Mk,
      h: () => Zk,
      k: () => nk,
      n: () => jk
    });
    var Qk = Gk(450),
      hk = Gk(1098),
      ck = Gk(1173),
      xk = Gk(39);
    const Hk = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      Jk = "playSessionGameNameWithVariation",
      dk = "wasMatchmakePlayer";

    function Zk() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xk.l;
      (0, ck.h)(kk, Hk)
    }

    function jk() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xk.l).setItem(dk, !0)
    }

    function Mk() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xk.l;
      return (0, ck.c)(kk, Hk)
    }

    function nk(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xk.l;
      const Gk = (0, ck.c)(mk, Hk),
        Zk = function(kk) {
          const mk = kk.getItem(Jk);
          return "string" !== typeof mk ? null : mk
        }(mk),
        jk = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xk.l).getItem(dk)
        }(mk);
      let Mk;
      return Mk = null !== Gk && null !== Zk && (0, ck.d)(mk, Hk) && function(kk, mk, Gk) {
          const hk = (0, Qk.Cb)(kk),
            ck = (0, Qk.Cb)(mk),
            xk = (0, Qk.wb)(kk),
            Hk = (0, Qk.wb)(mk);
          return !(hk !== ck || !Gk) || hk === ck && xk === Hk
        }(Zk, kk, jk) ? Gk : (0, hk.h)(), (0, ck.j)(mk, Hk, Mk), mk.setItem(Jk, kk),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xk.l).removeItem(dk)
        }(mk), Mk
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);