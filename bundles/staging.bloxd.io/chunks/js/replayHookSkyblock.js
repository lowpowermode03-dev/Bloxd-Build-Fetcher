export const id = 68;
export const ids = [68];
export const modules = {
  64451: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      SkyblockEntityFacing: () => UE,
      needsSkyblockEntityFacing: () => lE
    });
    var uE = XE(751),
      OE = XE(3930),
      pE = XE(53603);

    function lE(EE, mE) {
      if (EE.metaInfo === uE.b || "Iron Guardian" === EE.type || "Gold Guardian" === EE.type) return !0;
      if ("Pig" === EE.type) return "sitting" === EE.pose;
      if ("Person" !== EE.meshKind || void 0 === EE.meshOpts) return !1;
      let XE = null === mE || void 0 === mE ? void 0 : mE.get(EE.meshOpts);
      if (void 0 === XE) {
        var pE, lE;
        const uE = (0, OE.e)(EE);
        XE = !1, "pig_napoleon" === (null === uE || void 0 === uE || null === (pE = uE.opts.textures) || void 0 === pE ? void 0 : pE.head) ? XE = !0 : "npc_pig_head" === (null === uE || void 0 === uE || null === (lE = uE.opts.textures) || void 0 === lE ? void 0 : lE.head) && (XE = "sitting" === uE.opts.pose || "sitting"), mE && (mE.size >= 256 && mE.clear(), mE.set(EE.meshOpts, XE))
      }
      return "sitting" === XE ? "sitting" === EE.pose : XE
    }(0, pE.f)("skyblock", ((EE, mE) => {
      mE.setFacingTolerance(lE(EE) ? 0 : null)
    }));
    class UE {
      constructor(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = EE, this.alsoVisit = mE, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = EE => {
          var mE;
          const XE = this.api.getEntityInfo(EE);
          XE && (lE(XE, this.meshFacingCache) && (this.api.setFacingTolerance(EE, 0), this.nextFacing.add(EE)), null === (mE = this.alsoVisit) || void 0 === mE || mE.call(this, EE, XE))
        }
      }
      KI() {
        const {
          api: EE
        } = this, mE = this.nextFacing;
        EE.forEachEntity(this.visit);
        for (const XE of this.facing) mE.has(XE) || EE.setFacingTolerance(XE, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = mE
      }
      dispose() {
        for (const EE of this.facing) this.api.setFacingTolerance(EE, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);