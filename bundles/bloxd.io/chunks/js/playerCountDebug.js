export const id = 66;
export const ids = [66];
export const modules = {
  56324: (DD, ED, aD) => {
    aD.d(ED, {
      startPlayerCountDebug: () => vD
    });
    var cD = aD(45166),
      mD = aD(2381);
    let kD = 0,
      TD = !1;

    function vD() {
      TD || (TD = !0, (0, cD.e)((DD => {
        "reset" !== DD.kind || DD.resume || (kD = 0), nD()
      })), nD())
    }

    function nD() {
      const DD = cD.f.ids().length;
      0 !== DD && DD !== kD && (kD = DD, (0, mD.k)("playercount", `players ${DD}`))
    }
  },
  45166: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => yD,
      f: () => nD,
      i: () => ID
    });
    var cD = aD(2775),
      mD = aD(1647),
      kD = aD(44781),
      TD = aD(44790),
      vD = aD(44804);
    const nD = new class {
      constructor() {
        this.members = new Map
      }
      apply(DD) {
        const ED = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const cD of DD.Tm) {
          let DD = this.members.get(cD.nm);
          if (DD || (DD = {
              name: null,
              settings: {}
            }, this.members.set(cD.nm, DD), ED.added.push(cD.nm)), null !== cD.sm && (DD.name = cD.sm), null !== cD.Im || cD.um.length > 0) {
            const aD = null === cD.Im ? {} : JSON.parse(cD.Im);
            Object.assign(DD.settings, aD);
            for (const ED of cD.um) delete DD.settings[ED], aD[ED] = void 0;
            ED.settingChanges.push({
              playerId: cD.nm,
              settings: aD
            })
          }
        }
        for (const cD of DD.ym) {
          const DD = this.members.get(cD);
          var aD;
          if (DD) this.members.delete(cD), ED.removed.push({
            playerId: cD,
            name: null !== (aD = DD.name) && void 0 !== aD ? aD : void 0
          })
        }
        return ED
      }
      has(DD) {
        return this.members.has(DD)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(DD) {
        var ED, aD;
        return null !== (ED = null === (aD = this.members.get(DD)) || void 0 === aD ? void 0 : aD.name) && void 0 !== ED ? ED : void 0
      }
      getSettings(DD) {
        var ED;
        return null === (ED = this.members.get(DD)) || void 0 === ED ? void 0 : ED.settings
      }
      getSetting(DD, ED) {
        var aD;
        return null === (aD = this.members.get(DD)) || void 0 === aD ? void 0 : aD.settings[ED]
      }
      clear() {
        this.members.clear()
      }
    };
    let sD = {};

    function ID(DD) {
      return sD[DD]
    }
    const uD = new mD.b;

    function yD(DD) {
      return uD.add(DD)
    }

    function SD(DD) {
      uD.callEach(DD, "a roster listener")
    }(0, vD.j)(kD.$, (DD => {
      const ED = (0, TD.f)(kD.$, DD);
      if (void 0 === ED) return;
      const aD = ED.Tm.some((DD => {
          let {
            nm: ED,
            sm: aD
          } = DD;
          return null !== aD && nD.has(ED) && nD.getName(ED) !== aD
        })),
        {
          added: mD,
          removed: vD,
          settingChanges: sD
        } = nD.apply(ED),
        ID = new Set;
      for (const cD of sD)
        for (const DD in cD.settings) ID.add(DD);
      const uD = aD || mD.length > 0 || vD.length > 0;
      (uD || ID.has("hideNameSeed")) && function() {
        const DD = new Map;
        for (const ED of nD.ids()) {
          const aD = nD.getName(ED),
            cD = nD.getSetting(ED, "hideNameSeed");
          void 0 !== aD && void 0 !== cD && null !== cD && DD.set(aD, cD)
        }
        cD.d.replaceAll(DD)
      }(), SD({
        kind: "roster",
        members: uD,
        settings: ID
      })
    })), (0, vD.j)(kD.P, (DD => {
      const ED = (0, TD.f)(kD.P, DD);
      if (void 0 !== ED) {
        for (const {
            oa: DD,
            La: aD,
            xa: cD
          }
          of ED) sD[DD] = {
          ...sD[DD],
          [aD]: cD
        };
        SD({
          kind: "cosmetics",
          updates: ED
        })
      }
    })), (0, vD.e)((() => {
      nD.clear(), sD = {}, cD.d.clear(), SD({
        kind: "reset",
        resume: !1
      })
    })), (0, vD.f)((() => {
      nD.clear(), SD({
        kind: "reset",
        resume: !0
      })
    }))
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);