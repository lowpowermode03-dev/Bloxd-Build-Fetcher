export const id = 69;
export const ids = [69];
export const modules = {
  65192: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      SkyblockEntityFacing: () => Lt,
      needsSkyblockEntityFacing: () => gt
    });
    var kt = Bt(463),
      St = Bt(3846),
      Nt = Bt(54169);

    function gt(tt, rt) {
      if (tt.metaInfo === kt.b || "Iron Guardian" === tt.type || "Gold Guardian" === tt.type) return !0;
      if ("Pig" === tt.type) return "sitting" === tt.pose;
      if ("Person" !== tt.meshKind || void 0 === tt.meshOpts) return !1;
      let Bt = null === rt || void 0 === rt ? void 0 : rt.get(tt.meshOpts);
      if (void 0 === Bt) {
        var Nt, gt;
        const kt = (0, St.c)(tt);
        Bt = !1, "pig_napoleon" === (null === kt || void 0 === kt || null === (Nt = kt.opts.textures) || void 0 === Nt ? void 0 : Nt.head) ? Bt = !0 : "npc_pig_head" === (null === kt || void 0 === kt || null === (gt = kt.opts.textures) || void 0 === gt ? void 0 : gt.head) && (Bt = "sitting" === kt.opts.pose || "sitting"), rt && (rt.size >= 256 && rt.clear(), rt.set(tt.meshOpts, Bt))
      }
      return "sitting" === Bt ? "sitting" === tt.pose : Bt
    }(0, Nt.g)("skyblock", ((tt, rt) => {
      rt.setFacingTolerance(gt(tt) ? 0 : null)
    }));
    class Lt {
      constructor(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = tt, this.alsoVisit = rt, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = tt => {
          var rt;
          const Bt = this.api.getEntityInfo(tt);
          Bt && (gt(Bt, this.meshFacingCache) && (this.api.setFacingTolerance(tt, 0), this.nextFacing.add(tt)), null === (rt = this.alsoVisit) || void 0 === rt || rt.call(this, tt, Bt))
        }
      }
      kn() {
        const {
          api: tt
        } = this, rt = this.nextFacing;
        tt.forEachEntity(this.visit);
        for (const Bt of this.facing) rt.has(Bt) || tt.setFacingTolerance(Bt, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = rt
      }
      dispose() {
        for (const tt of this.facing) this.api.setFacingTolerance(tt, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);