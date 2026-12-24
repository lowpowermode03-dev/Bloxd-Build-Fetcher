export const id = 69;
export const ids = [69];
export const modules = {
  65307: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      SkyblockEntityFacing: () => li,
      needsSkyblockEntityFacing: () => mi
    });
    var ei = Ui(451),
      Ri = Ui(3983),
      Wi = Ui(54316);

    function mi(ii, ui) {
      if (ii.metaInfo === ei.e || "Iron Guardian" === ii.type || "Gold Guardian" === ii.type) return !0;
      if ("Pig" === ii.type) return "sitting" === ii.pose;
      if ("Person" !== ii.meshKind || void 0 === ii.meshOpts) return !1;
      let Ui = null === ui || void 0 === ui ? void 0 : ui.get(ii.meshOpts);
      if (void 0 === Ui) {
        var Wi, mi;
        const ei = (0, Ri.f)(ii);
        Ui = !1, "pig_napoleon" === (null === ei || void 0 === ei || null === (Wi = ei.opts.textures) || void 0 === Wi ? void 0 : Wi.head) ? Ui = !0 : "npc_pig_head" === (null === ei || void 0 === ei || null === (mi = ei.opts.textures) || void 0 === mi ? void 0 : mi.head) && (Ui = "sitting" === ei.opts.pose || "sitting"), ui && (ui.size >= 256 && ui.clear(), ui.set(ii.meshOpts, Ui))
      }
      return "sitting" === Ui ? "sitting" === ii.pose : Ui
    }(0, Wi.e)("skyblock", ((ii, ui) => {
      ui.setFacingTolerance(mi(ii) ? 0 : null)
    }));
    class li {
      constructor(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = ii, this.alsoVisit = ui, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = ii => {
          var ui;
          const Ui = this.api.getEntityInfo(ii);
          Ui && (mi(Ui, this.meshFacingCache) && (this.api.setFacingTolerance(ii, 0), this.nextFacing.add(ii)), null === (ui = this.alsoVisit) || void 0 === ui || ui.call(this, ii, Ui))
        }
      }
      xS() {
        const {
          api: ii
        } = this, ui = this.nextFacing;
        ii.forEachEntity(this.visit);
        for (const Ui of this.facing) ui.has(Ui) || ii.setFacingTolerance(Ui, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = ui
      }
      dispose() {
        for (const ii of this.facing) this.api.setFacingTolerance(ii, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);