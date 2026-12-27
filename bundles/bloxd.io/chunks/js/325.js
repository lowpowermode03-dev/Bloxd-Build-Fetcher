export const id = 325;
export const ids = [325];
export const modules = {
  44609: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      reportLowDroppedToClassic: () => KZ,
      reportShaderPackCouldntRun: () => IZ,
      reportShaderPackFailedInGame: () => CZ,
      reportShaderPackSession: () => vZ
    });
    var aZ = QZ(459),
      sZ = QZ(904),
      GZ = QZ(1946),
      pZ = QZ(2379),
      yZ = QZ(1957),
      rZ = QZ(42741),
      NZ = QZ(1230),
      gZ = QZ(42725);

    function IZ(ZZ) {
      (0, pZ.reportClientError)("matchmake_failed", ZZ, aZ.n[aZ.n.SHADER_PACK])
    }

    function CZ() {
      IZ("shaderPack:failedToCompile"), gZ.shaderPackPage.loadActivePreset().then((async ZZ => {
        if (null !== ZZ && void 0 !== ZZ && ZZ.presetCopy) {
          const {
            turnOffFailedPreset: fZ
          } = await QZ.e(201).then((() => QZ(10884)));
          await fZ(ZZ.presetCopy)
        } else if (null !== ZZ && void 0 !== ZZ && ZZ.fromTestArm) {
          const {
            noteShaderPackPresetV2LowFailed: ZZ
          } = await Promise.resolve().then((() => QZ(6261)));
          ZZ()
        }
      })).catch((ZZ => {
        console.error("Failed to turn off the shader pack preset", ZZ)
      }))
    }

    function KZ() {
      IZ("shaderPack:lowDroppedToClassic"), gZ.shaderPackPage.loadActivePreset().then((async ZZ => {
        if (null !== ZZ && void 0 !== ZZ && ZZ.presetCopy) {
          const {
            turnOffFailedPreset: fZ
          } = await QZ.e(201).then((() => QZ(10884)));
          await fZ(ZZ.presetCopy)
        } else if (null !== ZZ && void 0 !== ZZ && ZZ.fromTestArm) {
          const {
            noteShaderPackPresetV2LowDroppedOnGl: ZZ
          } = await Promise.resolve().then((() => QZ(6261)));
          ZZ()
        }
      })).catch((ZZ => {
        console.error("Failed to turn off the Low WebGL2 dropped", ZZ)
      }))
    }
    async function vZ(ZZ, fZ) {
      var QZ;
      const aZ = null === (QZ = await gZ.shaderPackPage.preload()) || void 0 === QZ ? void 0 : QZ.listing,
        pZ = (0, rZ.e)();
      aZ && null !== pZ && await yZ.c.reportShaderPackSession(ZZ, {
        packId: aZ.packId,
        sourceHash: aZ.sourceHash,
        game: (0, GZ.e)(fZ, sZ.G, "other"),
        playSessionId: pZ,
        visitSessionId: (0, NZ.getVisitSessionId)()
      })
    }
  },
  42741: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => CZ,
      h: () => gZ,
      l: () => KZ,
      m: () => IZ
    });
    var aZ = QZ(167),
      sZ = QZ(1144),
      GZ = QZ(1235),
      pZ = QZ(34);
    const yZ = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      rZ = "playSessionGameNameWithVariation",
      NZ = "wasMatchmakePlayer";

    function gZ() {
      let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pZ.m;
      (0, GZ.e)(ZZ, yZ)
    }

    function IZ() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pZ.m).setItem(NZ, !0)
    }

    function CZ() {
      let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pZ.m;
      return (0, GZ.b)(ZZ, yZ)
    }

    function KZ(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pZ.m;
      const QZ = (0, GZ.b)(fZ, yZ),
        gZ = function(ZZ) {
          const fZ = ZZ.getItem(rZ);
          return "string" !== typeof fZ ? null : fZ
        }(fZ),
        IZ = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pZ.m).getItem(NZ)
        }(fZ);
      let CZ;
      return CZ = null !== QZ && null !== gZ && (0, GZ.c)(fZ, yZ) && function(ZZ, fZ, QZ) {
          const sZ = (0, aZ.Lb)(ZZ),
            GZ = (0, aZ.Lb)(fZ),
            pZ = (0, aZ.Fb)(ZZ),
            yZ = (0, aZ.Fb)(fZ);
          return !(sZ !== GZ || !QZ) || sZ === GZ && pZ === yZ
        }(gZ, ZZ, IZ) ? QZ : (0, sZ.d)(), (0, GZ.h)(fZ, yZ, CZ), fZ.setItem(rZ, ZZ),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pZ.m).removeItem(NZ)
        }(fZ), CZ
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);