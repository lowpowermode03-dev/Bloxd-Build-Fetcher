export const id = 70;
export const ids = [70];
export const modules = {
  66253: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      SkyblockEntityFacing: () => vD,
      needsSkyblockEntityFacing: () => TD
    });
    var cD = aD(428),
      mD = aD(4700),
      kD = aD(55094);

    function TD(DD, ED) {
      if (DD.metaInfo === cD.b || "Iron Guardian" === DD.type || "Gold Guardian" === DD.type) return !0;
      if ("Pig" === DD.type) return "sitting" === DD.pose;
      if ("Person" !== DD.meshKind || void 0 === DD.meshOpts) return !1;
      let aD = null === ED || void 0 === ED ? void 0 : ED.get(DD.meshOpts);
      if (void 0 === aD) {
        var kD, TD;
        const cD = (0, mD.e)(DD);
        aD = !1, "pig_napoleon" === (null === cD || void 0 === cD || null === (kD = cD.opts.textures) || void 0 === kD ? void 0 : kD.head) ? aD = !0 : "npc_pig_head" === (null === cD || void 0 === cD || null === (TD = cD.opts.textures) || void 0 === TD ? void 0 : TD.head) && (aD = "sitting" === cD.opts.pose || "sitting"), ED && (ED.size >= 256 && ED.clear(), ED.set(DD.meshOpts, aD))
      }
      return "sitting" === aD ? "sitting" === DD.pose : aD
    }(0, kD.h)("skyblock", ((DD, ED) => {
      ED.setFacingTolerance(TD(DD) ? 0 : null)
    }));
    class vD {
      constructor(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = DD, this.alsoVisit = ED, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = DD => {
          var ED;
          const aD = this.api.getEntityInfo(DD);
          aD && (TD(aD, this.meshFacingCache) && (this.api.setFacingTolerance(DD, 0), this.nextFacing.add(DD)), null === (ED = this.alsoVisit) || void 0 === ED || ED.call(this, DD, aD))
        }
      }
      My() {
        const {
          api: DD
        } = this, ED = this.nextFacing;
        DD.forEachEntity(this.visit);
        for (const aD of this.facing) ED.has(aD) || DD.setFacingTolerance(aD, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = ED
      }
      dispose() {
        for (const DD of this.facing) this.api.setFacingTolerance(DD, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);