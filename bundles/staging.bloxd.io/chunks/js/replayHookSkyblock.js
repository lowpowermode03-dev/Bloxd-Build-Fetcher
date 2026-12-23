export const id = 68;
export const ids = [68];
export const modules = {
  65233: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      SkyblockEntityFacing: () => KV,
      needsSkyblockEntityFacing: () => fV
    });
    var kV = FV(463),
      iV = FV(3972),
      lV = FV(54019);

    function fV(VV, GV) {
      if (VV.metaInfo === kV.e || "Iron Guardian" === VV.type || "Gold Guardian" === VV.type) return !0;
      if ("Pig" === VV.type) return "sitting" === VV.pose;
      if ("Person" !== VV.meshKind || void 0 === VV.meshOpts) return !1;
      let FV = null === GV || void 0 === GV ? void 0 : GV.get(VV.meshOpts);
      if (void 0 === FV) {
        var lV, fV;
        const kV = (0, iV.c)(VV);
        FV = !1, "pig_napoleon" === (null === kV || void 0 === kV || null === (lV = kV.opts.textures) || void 0 === lV ? void 0 : lV.head) ? FV = !0 : "npc_pig_head" === (null === kV || void 0 === kV || null === (fV = kV.opts.textures) || void 0 === fV ? void 0 : fV.head) && (FV = "sitting" === kV.opts.pose || "sitting"), GV && (GV.size >= 256 && GV.clear(), GV.set(VV.meshOpts, FV))
      }
      return "sitting" === FV ? "sitting" === VV.pose : FV
    }(0, lV.h)("skyblock", ((VV, GV) => {
      GV.setFacingTolerance(fV(VV) ? 0 : null)
    }));
    class KV {
      constructor(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = VV, this.alsoVisit = GV, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = VV => {
          var GV;
          const FV = this.api.getEntityInfo(VV);
          FV && (fV(FV, this.meshFacingCache) && (this.api.setFacingTolerance(VV, 0), this.nextFacing.add(VV)), null === (GV = this.alsoVisit) || void 0 === GV || GV.call(this, VV, FV))
        }
      }
      PX() {
        const {
          api: VV
        } = this, GV = this.nextFacing;
        VV.forEachEntity(this.visit);
        for (const FV of this.facing) GV.has(FV) || VV.setFacingTolerance(FV, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = GV
      }
      dispose() {
        for (const VV of this.facing) this.api.setFacingTolerance(VV, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);