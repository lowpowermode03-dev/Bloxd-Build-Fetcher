export const id = 70;
export const ids = [70];
export const modules = {
  66641: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      SkyblockEntityFacing: () => HU,
      needsSkyblockEntityFacing: () => dU
    });
    var EU = aU(447),
      cU = aU(4816),
      XU = aU(55280);

    function dU(UU, pU) {
      if (UU.metaInfo === EU.b || "Iron Guardian" === UU.type || "Gold Guardian" === UU.type) return !0;
      if ("Pig" === UU.type) return "sitting" === UU.pose;
      if ("Person" !== UU.meshKind || void 0 === UU.meshOpts) return !1;
      let aU = null === pU || void 0 === pU ? void 0 : pU.get(UU.meshOpts);
      if (void 0 === aU) {
        var XU, dU;
        const EU = (0, cU.f)(UU);
        aU = !1, "pig_napoleon" === (null === EU || void 0 === EU || null === (XU = EU.opts.textures) || void 0 === XU ? void 0 : XU.head) ? aU = !0 : "npc_pig_head" === (null === EU || void 0 === EU || null === (dU = EU.opts.textures) || void 0 === dU ? void 0 : dU.head) && (aU = "sitting" === EU.opts.pose || "sitting"), pU && (pU.size >= 256 && pU.clear(), pU.set(UU.meshOpts, aU))
      }
      return "sitting" === aU ? "sitting" === UU.pose : aU
    }(0, XU.h)("skyblock", ((UU, pU) => {
      pU.setFacingTolerance(dU(UU) ? 0 : null)
    }));
    class HU {
      constructor(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = UU, this.alsoVisit = pU, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = UU => {
          var pU;
          const aU = this.api.getEntityInfo(UU);
          aU && (dU(aU, this.meshFacingCache) && (this.api.setFacingTolerance(UU, 0), this.nextFacing.add(UU)), null === (pU = this.alsoVisit) || void 0 === pU || pU.call(this, UU, aU))
        }
      }
      rA() {
        const {
          api: UU
        } = this, pU = this.nextFacing;
        UU.forEachEntity(this.visit);
        for (const aU of this.facing) pU.has(aU) || UU.setFacingTolerance(aU, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = pU
      }
      dispose() {
        for (const UU of this.facing) this.api.setFacingTolerance(UU, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);