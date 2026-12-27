export const id = 317;
export const ids = [317];
export const modules = {
  42612: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      getPlayerAchievementsRequest: () => JZ,
      invalidatePlayerAchievements: () => uZ,
      prefetchPlayerAchievements: () => cZ,
      usePlayerAchievements: () => bZ
    });
    var aZ = QZ(74),
      sZ = QZ(2174),
      GZ = QZ.n(sZ),
      pZ = QZ(459),
      yZ = QZ(472),
      rZ = QZ(2379),
      NZ = QZ(1957),
      gZ = QZ(2195),
      IZ = QZ(2188),
      CZ = QZ(1422);
    const KZ = new(GZ())({
        ttl: 6e4,
        max: 100
      }),
      vZ = new Set;

    function uZ() {
      KZ.clear();
      for (const ZZ of vZ) ZZ()
    }

    function qZ(ZZ) {
      var fZ, QZ, aZ;
      return `${null!==(fZ=ZZ.playerUrlId)&&void 0!==fZ?fZ:""}|${null!==(QZ=ZZ.playerLowerCaseName)&&void 0!==QZ?QZ:""}|${null!==(aZ=ZZ.achScope)&&void 0!==aZ?aZ:""}|${!0===ZZ.achAll}`
    }
    const zZ = new Set([420, 435]),
      hZ = new WeakSet;
    const oZ = 1500;

    function nZ(ZZ, fZ) {
      const QZ = qZ(fZ),
        aZ = KZ.get(QZ);
      if ((null === aZ || void 0 === aZ ? void 0 : aZ.userContext) === ZZ) return aZ.response;
      const sZ = async function(ZZ, fZ) {
        try {
          return await ZZ()
        } catch (aZ) {
          var QZ;
          if (!(aZ instanceof pZ.e) || 429 !== aZ.httpCode) throw aZ;
          if (await (0, yZ.N)((0, gZ.k)(Math.max(oZ, null !== (QZ = aZ.retryAfterMs) && void 0 !== QZ ? QZ : 0))), !fZ()) throw hZ.add(aZ), aZ;
          return ZZ()
        }
      }((() => NZ.c.makeSocialApiRequest("/social/get-player-achievements", ZZ, fZ)), (() => {
        var ZZ;
        return (null === (ZZ = KZ.get(QZ)) || void 0 === ZZ ? void 0 : ZZ.response) === sZ
      })).then((ZZ => function(ZZ) {
        var fZ, QZ;
        return null === ZZ.achView ? ZZ : {
          ...ZZ,
          achReleasedScopes: null !== (fZ = ZZ.achReleasedScopes) && void 0 !== fZ ? fZ : [],
          achOwnAll: null !== (QZ = ZZ.achOwnAll) && void 0 !== QZ ? QZ : null
        }
      }(ZZ)));
      return KZ.set(QZ, {
        userContext: ZZ,
        response: sZ
      }), sZ.catch((ZZ => {
        var fZ;
        ! function(ZZ) {
          ZZ instanceof pZ.e && zZ.has(ZZ.httpCode) || ZZ instanceof Error && hZ.has(ZZ) || (0, rZ.reportClientError)("uncaught", ZZ, `achievements_${(0,IZ.i)(ZZ)}`)
        }(ZZ), (null === (fZ = KZ.get(QZ)) || void 0 === fZ ? void 0 : fZ.response) === sZ && KZ.delete(QZ)
      })), sZ
    }

    function JZ(ZZ) {
      return ZZ.urlId ? {
        playerUrlId: ZZ.urlId
      } : {
        playerLowerCaseName: ZZ.name.toLowerCase()
      }
    }

    function cZ(ZZ, fZ) {
      nZ(ZZ, JZ(fZ))
    }

    function bZ(ZZ) {
      const {
        userContext: fZ,
        isUserContextUpdating: QZ
      } = (0, CZ.d)(), sZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.playerUrlId, GZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.playerLowerCaseName, pZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.achScope, yZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.achAll, rZ = ZZ && qZ(ZZ), [NZ, gZ] = (0, aZ.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [IZ, KZ] = (0, aZ.useState)(0);
      return (0, aZ.useEffect)((() => {
        const ZZ = () => {
          KZ((ZZ => ZZ + 1))
        };
        return vZ.add(ZZ), () => {
          vZ.delete(ZZ)
        }
      }), []), (0, aZ.useEffect)((() => {
        if (null === rZ || QZ) return;
        let ZZ = !0;
        return gZ((ZZ => ZZ.key === rZ && ZZ.userContext === fZ && "loaded" === ZZ.state.status ? ZZ : {
          key: rZ,
          userContext: fZ,
          state: {
            status: "loading"
          }
        })), nZ(fZ, {
          playerUrlId: sZ,
          playerLowerCaseName: GZ,
          achScope: pZ,
          achAll: yZ
        }).then((QZ => {
          ZZ && gZ({
            key: rZ,
            userContext: fZ,
            state: {
              status: "loaded",
              response: QZ
            }
          })
        })).catch((QZ => {
          console.error("Failed to load player achievements", QZ), ZZ && gZ({
            key: rZ,
            userContext: fZ,
            state: {
              status: "failed"
            }
          })
        })), () => {
          ZZ = !1
        }
      }), [rZ, QZ, fZ, IZ]), NZ.key === rZ ? NZ.state : {
        status: "loading"
      }
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);