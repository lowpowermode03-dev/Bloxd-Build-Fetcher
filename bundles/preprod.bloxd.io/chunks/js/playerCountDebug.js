export const id = 65;
export const ids = [65];
export const modules = {
  55937: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      startPlayerCountDebug: () => yZ
    });
    var aZ = QZ(44857),
      sZ = QZ(2275);
    let GZ = 0,
      pZ = !1;

    function yZ() {
      pZ || (pZ = !0, (0, aZ.b)((ZZ => {
        "reset" !== ZZ.kind || ZZ.resume || (GZ = 0), rZ()
      })), rZ())
    }

    function rZ() {
      const ZZ = aZ.f.ids().length;
      0 !== ZZ && ZZ !== GZ && (GZ = ZZ, (0, sZ.i)("playercount", `players ${ZZ}`))
    }
  },
  44857: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => CZ,
      f: () => rZ,
      g: () => gZ
    });
    var aZ = QZ(2645),
      sZ = QZ(1610),
      GZ = QZ(44476),
      pZ = QZ(44481),
      yZ = QZ(44501);
    const rZ = new class {
      constructor() {
        this.members = new Map
      }
      apply(ZZ) {
        const fZ = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const aZ of ZZ.Ms) {
          let ZZ = this.members.get(aZ.Xs);
          if (ZZ || (ZZ = {
              name: null,
              settings: {}
            }, this.members.set(aZ.Xs, ZZ), fZ.added.push(aZ.Xs)), null !== aZ.ds && (ZZ.name = aZ.ds), null !== aZ.Es || aZ.Hs.length > 0) {
            const QZ = null === aZ.Es ? {} : JSON.parse(aZ.Es);
            Object.assign(ZZ.settings, QZ);
            for (const fZ of aZ.Hs) delete ZZ.settings[fZ], QZ[fZ] = void 0;
            fZ.settingChanges.push({
              playerId: aZ.Xs,
              settings: QZ
            })
          }
        }
        for (const aZ of ZZ.Ps) {
          const ZZ = this.members.get(aZ);
          var QZ;
          if (ZZ) this.members.delete(aZ), fZ.removed.push({
            playerId: aZ,
            name: null !== (QZ = ZZ.name) && void 0 !== QZ ? QZ : void 0
          })
        }
        return fZ
      }
      has(ZZ) {
        return this.members.has(ZZ)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(ZZ) {
        var fZ, QZ;
        return null !== (fZ = null === (QZ = this.members.get(ZZ)) || void 0 === QZ ? void 0 : QZ.name) && void 0 !== fZ ? fZ : void 0
      }
      getSettings(ZZ) {
        var fZ;
        return null === (fZ = this.members.get(ZZ)) || void 0 === fZ ? void 0 : fZ.settings
      }
      getSetting(ZZ, fZ) {
        var QZ;
        return null === (QZ = this.members.get(ZZ)) || void 0 === QZ ? void 0 : QZ.settings[fZ]
      }
      clear() {
        this.members.clear()
      }
    };
    let NZ = {};

    function gZ(ZZ) {
      return NZ[ZZ]
    }
    const IZ = new sZ.b;

    function CZ(ZZ) {
      return IZ.add(ZZ)
    }

    function KZ(ZZ) {
      IZ.callEach(ZZ, "a roster listener")
    }(0, yZ.n)(GZ.Z, (ZZ => {
      const fZ = (0, pZ.g)(GZ.Z, ZZ);
      if (void 0 === fZ) return;
      const QZ = fZ.Ms.some((ZZ => {
          let {
            Xs: fZ,
            ds: QZ
          } = ZZ;
          return null !== QZ && rZ.has(fZ) && rZ.getName(fZ) !== QZ
        })),
        {
          added: sZ,
          removed: yZ,
          settingChanges: NZ
        } = rZ.apply(fZ),
        gZ = new Set;
      for (const aZ of NZ)
        for (const ZZ in aZ.settings) gZ.add(ZZ);
      const IZ = QZ || sZ.length > 0 || yZ.length > 0;
      (IZ || gZ.has("hideNameSeed")) && function() {
        const ZZ = new Map;
        for (const fZ of rZ.ids()) {
          const QZ = rZ.getName(fZ),
            aZ = rZ.getSetting(fZ, "hideNameSeed");
          void 0 !== QZ && void 0 !== aZ && null !== aZ && ZZ.set(QZ, aZ)
        }
        aZ.b.replaceAll(ZZ)
      }(), KZ({
        kind: "roster",
        members: IZ,
        settings: gZ
      })
    })), (0, yZ.n)(GZ.L, (ZZ => {
      const fZ = (0, pZ.g)(GZ.L, ZZ);
      if (void 0 !== fZ) {
        for (const {
            nZ: ZZ,
            JZ: QZ,
            cZ: aZ
          }
          of fZ) NZ[ZZ] = {
          ...NZ[ZZ],
          [QZ]: aZ
        };
        KZ({
          kind: "cosmetics",
          updates: fZ
        })
      }
    })), (0, yZ.g)((() => {
      rZ.clear(), NZ = {}, aZ.b.clear(), KZ({
        kind: "reset",
        resume: !1
      })
    })), (0, yZ.k)((() => {
      rZ.clear(), KZ({
        kind: "reset",
        resume: !0
      })
    }))
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);