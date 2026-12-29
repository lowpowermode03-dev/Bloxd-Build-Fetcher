export const id = 328;
export const ids = [328];
export const modules = {
  44544: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      reportLowDroppedToClassic: () => Th,
      reportShaderPackCouldntRun: () => oh,
      reportShaderPackFailedInGame: () => Wh,
      reportShaderPackSession: () => Hh
    });
    var xh = Bh(395),
      Vh = Bh(886),
      kh = Bh(1958),
      Oh = Bh(2419),
      vh = Bh(1965),
      Zh = Bh(42704),
      Rh = Bh(1189),
      nh = Bh(42699);

    function oh(hh) {
      (0, Oh.reportClientError)("matchmake_failed", hh, xh.j[xh.j.SHADER_PACK])
    }

    function Wh() {
      oh("shaderPack:failedToCompile"), nh.shaderPackPage.loadActivePreset().then((async hh => {
        if (null !== hh && void 0 !== hh && hh.presetCopy) {
          const {
            turnOffFailedPreset: bh
          } = await Bh.e(202).then((() => Bh(10911)));
          await bh(hh.presetCopy)
        } else if (null !== hh && void 0 !== hh && hh.fromTestArm) {
          const {
            noteShaderPackPresetV2LowFailed: hh
          } = await Promise.resolve().then((() => Bh(6304)));
          hh()
        }
      })).catch((hh => {
        console.error("Failed to turn off the shader pack preset", hh)
      }))
    }

    function Th() {
      oh("shaderPack:lowDroppedToClassic"), nh.shaderPackPage.loadActivePreset().then((async hh => {
        if (null !== hh && void 0 !== hh && hh.presetCopy) {
          const {
            turnOffFailedPreset: bh
          } = await Bh.e(202).then((() => Bh(10911)));
          await bh(hh.presetCopy)
        } else if (null !== hh && void 0 !== hh && hh.fromTestArm) {
          const {
            noteShaderPackPresetV2LowDroppedOnGl: hh
          } = await Promise.resolve().then((() => Bh(6304)));
          hh()
        }
      })).catch((hh => {
        console.error("Failed to turn off the Low WebGL2 dropped", hh)
      }))
    }
    async function Hh(hh, bh) {
      var Bh;
      const xh = null === (Bh = await nh.shaderPackPage.preload()) || void 0 === Bh ? void 0 : Bh.listing,
        Oh = (0, Zh.c)();
      xh && null !== Oh && await vh.c.reportShaderPackSession(hh, {
        packId: xh.packId,
        sourceHash: xh.sourceHash,
        game: (0, kh.e)(bh, Vh.K, "other"),
        playSessionId: Oh,
        visitSessionId: (0, Rh.m)()
      })
    }
  },
  42704: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Wh,
      d: () => nh,
      f: () => Th,
      i: () => oh
    });
    var xh = Bh(133),
      Vh = Bh(1088),
      kh = Bh(1194),
      Oh = Bh(34);
    const vh = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      Zh = "playSessionGameNameWithVariation",
      Rh = "wasMatchmakePlayer";

    function nh() {
      let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Oh.g;
      (0, kh.i)(hh, vh)
    }

    function oh() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Oh.g).setItem(Rh, !0)
    }

    function Wh() {
      let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Oh.g;
      return (0, kh.d)(hh, vh)
    }

    function Th(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Oh.g;
      const Bh = (0, kh.d)(bh, vh),
        nh = function(hh) {
          const bh = hh.getItem(Zh);
          return "string" !== typeof bh ? null : bh
        }(bh),
        oh = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Oh.g).getItem(Rh)
        }(bh);
      let Wh;
      return Wh = null !== Bh && null !== nh && (0, kh.e)(bh, vh) && function(hh, bh, Bh) {
          const Vh = (0, xh.wb)(hh),
            kh = (0, xh.wb)(bh),
            Oh = (0, xh.ob)(hh),
            vh = (0, xh.ob)(bh);
          return !(Vh !== kh || !Bh) || Vh === kh && Oh === vh
        }(nh, hh, oh) ? Bh : (0, Vh.g)(), (0, kh.k)(bh, vh, Wh), bh.setItem(Zh, hh),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Oh.g).removeItem(Rh)
        }(bh), Wh
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);