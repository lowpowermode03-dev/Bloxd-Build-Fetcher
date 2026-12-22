export const id = 68;
export const ids = [68];
export const modules = {
  65310: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      SkyblockEntityFacing: () => pF,
      needsSkyblockEntityFacing: () => ZF
    });
    var EF = yF(693),
      VF = yF(3889),
      UF = yF(54229);

    function ZF(FF, LF) {
      if (FF.metaInfo === EF.d || "Iron Guardian" === FF.type || "Gold Guardian" === FF.type) return !0;
      if ("Pig" === FF.type) return "sitting" === FF.pose;
      if ("Person" !== FF.meshKind || void 0 === FF.meshOpts) return !1;
      let yF = null === LF || void 0 === LF ? void 0 : LF.get(FF.meshOpts);
      if (void 0 === yF) {
        var UF, ZF;
        const EF = (0, VF.e)(FF);
        yF = !1, "pig_napoleon" === (null === EF || void 0 === EF || null === (UF = EF.opts.textures) || void 0 === UF ? void 0 : UF.head) ? yF = !0 : "npc_pig_head" === (null === EF || void 0 === EF || null === (ZF = EF.opts.textures) || void 0 === ZF ? void 0 : ZF.head) && (yF = "sitting" === EF.opts.pose || "sitting"), LF && (LF.size >= 256 && LF.clear(), LF.set(FF.meshOpts, yF))
      }
      return "sitting" === yF ? "sitting" === FF.pose : yF
    }(0, UF.f)("skyblock", ((FF, LF) => {
      LF.setFacingTolerance(ZF(FF) ? 0 : null)
    }));
    class pF {
      constructor(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = FF, this.alsoVisit = LF, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = FF => {
          var LF;
          const yF = this.api.getEntityInfo(FF);
          yF && (ZF(yF, this.meshFacingCache) && (this.api.setFacingTolerance(FF, 0), this.nextFacing.add(FF)), null === (LF = this.alsoVisit) || void 0 === LF || LF.call(this, FF, yF))
        }
      }
      Kr() {
        const {
          api: FF
        } = this, LF = this.nextFacing;
        FF.forEachEntity(this.visit);
        for (const yF of this.facing) LF.has(yF) || FF.setFacingTolerance(yF, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = LF
      }
      dispose() {
        for (const FF of this.facing) this.api.setFacingTolerance(FF, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);