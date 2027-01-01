export const id = 70;
export const ids = [70];
export const modules = {
  65967: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      SkyblockEntityFacing: () => yC,
      needsSkyblockEntityFacing: () => gC
    });
    var IC = zC(462),
      wC = zC(4830),
      cC = zC(54923);

    function gC(CC, FC) {
      if (CC.metaInfo === IC.c || "Iron Guardian" === CC.type || "Gold Guardian" === CC.type) return !0;
      if ("Pig" === CC.type) return "sitting" === CC.pose;
      if ("Person" !== CC.meshKind || void 0 === CC.meshOpts) return !1;
      let zC = null === FC || void 0 === FC ? void 0 : FC.get(CC.meshOpts);
      if (void 0 === zC) {
        var cC, gC;
        const IC = (0, wC.g)(CC);
        zC = !1, "pig_napoleon" === (null === IC || void 0 === IC || null === (cC = IC.opts.textures) || void 0 === cC ? void 0 : cC.head) ? zC = !0 : "npc_pig_head" === (null === IC || void 0 === IC || null === (gC = IC.opts.textures) || void 0 === gC ? void 0 : gC.head) && (zC = "sitting" === IC.opts.pose || "sitting"), FC && (FC.size >= 256 && FC.clear(), FC.set(CC.meshOpts, zC))
      }
      return "sitting" === zC ? "sitting" === CC.pose : zC
    }(0, cC.h)("skyblock", ((CC, FC) => {
      FC.setFacingTolerance(gC(CC) ? 0 : null)
    }));
    class yC {
      constructor(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = CC, this.alsoVisit = FC, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = CC => {
          var FC;
          const zC = this.api.getEntityInfo(CC);
          zC && (gC(zC, this.meshFacingCache) && (this.api.setFacingTolerance(CC, 0), this.nextFacing.add(CC)), null === (FC = this.alsoVisit) || void 0 === FC || FC.call(this, CC, zC))
        }
      }
      tn() {
        const {
          api: CC
        } = this, FC = this.nextFacing;
        CC.forEachEntity(this.visit);
        for (const zC of this.facing) FC.has(zC) || CC.setFacingTolerance(zC, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = FC
      }
      dispose() {
        for (const CC of this.facing) this.api.setFacingTolerance(CC, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);