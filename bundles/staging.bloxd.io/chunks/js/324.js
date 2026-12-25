export const id = 324;
export const ids = [324];
export const modules = {
  44130: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      reportLowDroppedToClassic: () => Ut,
      reportShaderPackCouldntRun: () => xt,
      reportShaderPackFailedInGame: () => nt,
      reportShaderPackSession: () => Mt
    });
    var kt = Bt(459),
      St = Bt(928),
      Nt = Bt(1951),
      gt = Bt(2362),
      Lt = Bt(1960),
      Yt = Bt(42292),
      Dt = Bt(1187),
      dt = Bt(42281);

    function xt(tt) {
      (0, gt.reportClientError)("matchmake_failed", tt, kt.n[kt.n.SHADER_PACK])
    }

    function nt() {
      xt("shaderPack:failedToCompile"), dt.shaderPackPage.loadActivePreset().then((async tt => {
        if (null !== tt && void 0 !== tt && tt.presetCopy) {
          const {
            turnOffFailedPreset: rt
          } = await Bt.e(200).then((() => Bt(10649)));
          await rt(tt.presetCopy)
        } else if (null !== tt && void 0 !== tt && tt.fromTestArm) {
          const {
            noteShaderPackPresetV2LowFailed: tt
          } = await Promise.resolve().then((() => Bt(6027)));
          tt()
        }
      })).catch((tt => {
        console.error("Failed to turn off the shader pack preset", tt)
      }))
    }

    function Ut() {
      xt("shaderPack:lowDroppedToClassic"), dt.shaderPackPage.loadActivePreset().then((async tt => {
        if (null !== tt && void 0 !== tt && tt.presetCopy) {
          const {
            turnOffFailedPreset: rt
          } = await Bt.e(200).then((() => Bt(10649)));
          await rt(tt.presetCopy)
        } else if (null !== tt && void 0 !== tt && tt.fromTestArm) {
          const {
            noteShaderPackPresetV2LowDroppedOnGl: tt
          } = await Promise.resolve().then((() => Bt(6027)));
          tt()
        }
      })).catch((tt => {
        console.error("Failed to turn off the Low WebGL2 dropped", tt)
      }))
    }
    async function Mt(tt, rt) {
      var Bt;
      const kt = null === (Bt = await dt.shaderPackPage.preload()) || void 0 === Bt ? void 0 : Bt.listing,
        gt = (0, Yt.c)();
      kt && null !== gt && await Lt.e.reportShaderPackSession(tt, {
        packId: kt.packId,
        sourceHash: kt.sourceHash,
        game: (0, Nt.f)(rt, St.D, "other"),
        playSessionId: gt,
        visitSessionId: (0, Dt.getVisitSessionId)()
      })
    }
  },
  42292: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => nt,
      f: () => dt,
      g: () => Ut,
      k: () => xt
    });
    var kt = Bt(155),
      St = Bt(1108),
      Nt = Bt(1196),
      gt = Bt(31);
    const Lt = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      Yt = "playSessionGameNameWithVariation",
      Dt = "wasMatchmakePlayer";

    function dt() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : gt.m;
      (0, Nt.g)(tt, Lt)
    }

    function xt() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : gt.m).setItem(Dt, !0)
    }

    function nt() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : gt.m;
      return (0, Nt.d)(tt, Lt)
    }

    function Ut(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gt.m;
      const Bt = (0, Nt.d)(rt, Lt),
        dt = function(tt) {
          const rt = tt.getItem(Yt);
          return "string" !== typeof rt ? null : rt
        }(rt),
        xt = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : gt.m).getItem(Dt)
        }(rt);
      let nt;
      return nt = null !== Bt && null !== dt && (0, Nt.f)(rt, Lt) && function(tt, rt, Bt) {
          const St = (0, kt.Ab)(tt),
            Nt = (0, kt.Ab)(rt),
            gt = (0, kt.ub)(tt),
            Lt = (0, kt.ub)(rt);
          return !(St !== Nt || !Bt) || St === Nt && gt === Lt
        }(dt, tt, xt) ? Bt : (0, St.e)(), (0, Nt.j)(rt, Lt, nt), rt.setItem(Yt, tt),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : gt.m).removeItem(Dt)
        }(rt), nt
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);