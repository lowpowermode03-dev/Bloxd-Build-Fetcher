export const id = 68;
export const ids = [68];
export const modules = {
  65402: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      SkyblockEntityFacing: () => SI,
      needsSkyblockEntityFacing: () => KI
    });
    var AI = eI(719),
      XI = eI(3831),
      aI = eI(54252);

    function KI(II, LI) {
      if (II.metaInfo === AI.b || "Iron Guardian" === II.type || "Gold Guardian" === II.type) return !0;
      if ("Pig" === II.type) return "sitting" === II.pose;
      if ("Person" !== II.meshKind || void 0 === II.meshOpts) return !1;
      let eI = null === LI || void 0 === LI ? void 0 : LI.get(II.meshOpts);
      if (void 0 === eI) {
        var aI, KI;
        const AI = (0, XI.g)(II);
        eI = !1, "pig_napoleon" === (null === AI || void 0 === AI || null === (aI = AI.opts.textures) || void 0 === aI ? void 0 : aI.head) ? eI = !0 : "npc_pig_head" === (null === AI || void 0 === AI || null === (KI = AI.opts.textures) || void 0 === KI ? void 0 : KI.head) && (eI = "sitting" === AI.opts.pose || "sitting"), LI && (LI.size >= 256 && LI.clear(), LI.set(II.meshOpts, eI))
      }
      return "sitting" === eI ? "sitting" === II.pose : eI
    }(0, aI.f)("skyblock", ((II, LI) => {
      LI.setFacingTolerance(KI(II) ? 0 : null)
    }));
    class SI {
      constructor(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = II, this.alsoVisit = LI, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = II => {
          var LI;
          const eI = this.api.getEntityInfo(II);
          eI && (KI(eI, this.meshFacingCache) && (this.api.setFacingTolerance(II, 0), this.nextFacing.add(II)), null === (LI = this.alsoVisit) || void 0 === LI || LI.call(this, II, eI))
        }
      }
      gy() {
        const {
          api: II
        } = this, LI = this.nextFacing;
        II.forEachEntity(this.visit);
        for (const eI of this.facing) LI.has(eI) || II.setFacingTolerance(eI, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = LI
      }
      dispose() {
        for (const II of this.facing) this.api.setFacingTolerance(II, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);