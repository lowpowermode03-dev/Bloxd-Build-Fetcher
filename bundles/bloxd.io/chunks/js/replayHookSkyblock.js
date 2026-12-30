export const id = 70;
export const ids = [70];
export const modules = {
  65804: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      SkyblockEntityFacing: () => gm,
      needsSkyblockEntityFacing: () => nm
    });
    var am = Qm(438),
      Xm = Qm(4797),
      Om = Qm(54650);

    function nm(mm, xm) {
      if (mm.metaInfo === am.b || "Iron Guardian" === mm.type || "Gold Guardian" === mm.type) return !0;
      if ("Pig" === mm.type) return "sitting" === mm.pose;
      if ("Person" !== mm.meshKind || void 0 === mm.meshOpts) return !1;
      let Qm = null === xm || void 0 === xm ? void 0 : xm.get(mm.meshOpts);
      if (void 0 === Qm) {
        var Om, nm;
        const am = (0, Xm.e)(mm);
        Qm = !1, "pig_napoleon" === (null === am || void 0 === am || null === (Om = am.opts.textures) || void 0 === Om ? void 0 : Om.head) ? Qm = !0 : "npc_pig_head" === (null === am || void 0 === am || null === (nm = am.opts.textures) || void 0 === nm ? void 0 : nm.head) && (Qm = "sitting" === am.opts.pose || "sitting"), xm && (xm.size >= 256 && xm.clear(), xm.set(mm.meshOpts, Qm))
      }
      return "sitting" === Qm ? "sitting" === mm.pose : Qm
    }(0, Om.f)("skyblock", ((mm, xm) => {
      xm.setFacingTolerance(nm(mm) ? 0 : null)
    }));
    class gm {
      constructor(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = mm, this.alsoVisit = xm, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = mm => {
          var xm;
          const Qm = this.api.getEntityInfo(mm);
          Qm && (nm(Qm, this.meshFacingCache) && (this.api.setFacingTolerance(mm, 0), this.nextFacing.add(mm)), null === (xm = this.alsoVisit) || void 0 === xm || xm.call(this, mm, Qm))
        }
      }
      Py() {
        const {
          api: mm
        } = this, xm = this.nextFacing;
        mm.forEachEntity(this.visit);
        for (const Qm of this.facing) xm.has(Qm) || mm.setFacingTolerance(Qm, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = xm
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