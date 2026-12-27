export const id = 21;
export const ids = [21];
export const modules = {
  66459: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      default: () => sZ
    });
    const aZ = .4,
      sZ = function(ZZ, fZ, QZ, sZ) {
        let GZ, {
            localPlayerId: pZ
          } = sZ,
          yZ = !1,
          rZ = null,
          NZ = null,
          gZ = null,
          IZ = 1,
          CZ = null,
          KZ = 0,
          vZ = 0;

        function uZ() {
          if (CZ) {
            const ZZ = CZ;
            ZZ.fade(ZZ.getVolume(), 0, 500), setTimeout((() => {
              ZZ.stop()
            }), 500), CZ = null
          }
          vZ = 0
        }

        function qZ(ZZ) {
          var fZ;
          if (!rZ || yZ || null === NZ) return void(CZ && uZ());
          const QZ = Date.now();
          if (!CZ || QZ - KZ > 54e3) {
            if (CZ) {
              const ZZ = CZ;
              ZZ.fade(ZZ.getVolume(), 0, 2e3), setTimeout((() => {
                ZZ.stop()
              }), 2e3)
            }
            CZ = GZ.playSound(pZ, "crowdAmbience", aZ, 1), KZ = QZ, vZ = aZ
          }
          const sZ = function() {
              if (null === NZ || null === gZ || !rZ) return 0;
              const ZZ = GZ.getPositionView(rZ);
              if (!ZZ) return 0;
              const fZ = Math.abs(ZZ[2] - NZ),
                QZ = Math.abs(ZZ[2] - gZ),
                aZ = Math.min(fZ, QZ);
              return Math.max(0, 1 - aZ / IZ)
            }(),
            qZ = ZZ / 1e3;
          vZ += (aZ + .6 * sZ - vZ) * Math.min(1, 2 * qZ), null === (fZ = CZ) || void 0 === fZ || fZ.setRelativeVolume(vZ)
        }
        return {
          onCreate: ZZ => {
            GZ = ZZ
          },
          onReceivedMessageFromServer: (ZZ, fZ) => {
            var QZ;
            "ballState" === ZZ ? (rZ = null !== (QZ = fZ.eId) && void 0 !== QZ ? QZ : null, rZ || uZ()) : "frozen" === ZZ ? yZ = fZ.frozen : "pitchInfo" === ZZ && (NZ = fZ.goalZRed, gZ = fZ.goalZBlue, IZ = Math.abs(gZ - NZ) / 2)
          },
          oC: ZZ => {
            qZ(ZZ)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);