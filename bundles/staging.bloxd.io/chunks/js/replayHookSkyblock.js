export const id = 70;
export const ids = [70];
export const modules = {
  66094: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      SkyblockEntityFacing: () => Bm,
      needsSkyblockEntityFacing: () => Dm
    });
    var dm = Um(462),
      xm = Um(4714),
      Am = Um(54914);

    function Dm(mm, Hm) {
      if (mm.metaInfo === dm.c || "Iron Guardian" === mm.type || "Gold Guardian" === mm.type) return !0;
      if ("Pig" === mm.type) return "sitting" === mm.pose;
      if ("Person" !== mm.meshKind || void 0 === mm.meshOpts) return !1;
      let Um = null === Hm || void 0 === Hm ? void 0 : Hm.get(mm.meshOpts);
      if (void 0 === Um) {
        var Am, Dm;
        const dm = (0, xm.e)(mm);
        Um = !1, "pig_napoleon" === (null === dm || void 0 === dm || null === (Am = dm.opts.textures) || void 0 === Am ? void 0 : Am.head) ? Um = !0 : "npc_pig_head" === (null === dm || void 0 === dm || null === (Dm = dm.opts.textures) || void 0 === Dm ? void 0 : Dm.head) && (Um = "sitting" === dm.opts.pose || "sitting"), Hm && (Hm.size >= 256 && Hm.clear(), Hm.set(mm.meshOpts, Um))
      }
      return "sitting" === Um ? "sitting" === mm.pose : Um
    }(0, Am.g)("skyblock", ((mm, Hm) => {
      Hm.setFacingTolerance(Dm(mm) ? 0 : null)
    }));
    class Bm {
      constructor(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = mm, this.alsoVisit = Hm, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = mm => {
          var Hm;
          const Um = this.api.getEntityInfo(mm);
          Um && (Dm(Um, this.meshFacingCache) && (this.api.setFacingTolerance(mm, 0), this.nextFacing.add(mm)), null === (Hm = this.alsoVisit) || void 0 === Hm || Hm.call(this, mm, Um))
        }
      }
      Rb() {
        const {
          api: mm
        } = this, Hm = this.nextFacing;
        mm.forEachEntity(this.visit);
        for (const Um of this.facing) Hm.has(Um) || mm.setFacingTolerance(Um, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = Hm
      }
      dispose() {
        for (const mm of this.facing) this.api.setFacingTolerance(mm, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);