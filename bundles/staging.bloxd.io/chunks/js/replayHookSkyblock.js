export const id = 68;
export const ids = [68];
export const modules = {
  65348: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      SkyblockEntityFacing: () => Hk,
      needsSkyblockEntityFacing: () => xk
    });
    var Qk = Gk(741),
      hk = Gk(3922),
      ck = Gk(54215);

    function xk(kk, mk) {
      if (kk.metaInfo === Qk.d || "Iron Guardian" === kk.type || "Gold Guardian" === kk.type) return !0;
      if ("Pig" === kk.type) return "sitting" === kk.pose;
      if ("Person" !== kk.meshKind || void 0 === kk.meshOpts) return !1;
      let Gk = null === mk || void 0 === mk ? void 0 : mk.get(kk.meshOpts);
      if (void 0 === Gk) {
        var ck, xk;
        const Qk = (0, hk.h)(kk);
        Gk = !1, "pig_napoleon" === (null === Qk || void 0 === Qk || null === (ck = Qk.opts.textures) || void 0 === ck ? void 0 : ck.head) ? Gk = !0 : "npc_pig_head" === (null === Qk || void 0 === Qk || null === (xk = Qk.opts.textures) || void 0 === xk ? void 0 : xk.head) && (Gk = "sitting" === Qk.opts.pose || "sitting"), mk && (mk.size >= 256 && mk.clear(), mk.set(kk.meshOpts, Gk))
      }
      return "sitting" === Gk ? "sitting" === kk.pose : Gk
    }(0, ck.g)("skyblock", ((kk, mk) => {
      mk.setFacingTolerance(xk(kk) ? 0 : null)
    }));
    class Hk {
      constructor(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = kk, this.alsoVisit = mk, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = kk => {
          var mk;
          const Gk = this.api.getEntityInfo(kk);
          Gk && (xk(Gk, this.meshFacingCache) && (this.api.setFacingTolerance(kk, 0), this.nextFacing.add(kk)), null === (mk = this.alsoVisit) || void 0 === mk || mk.call(this, kk, Gk))
        }
      }
      kM() {
        const {
          api: kk
        } = this, mk = this.nextFacing;
        kk.forEachEntity(this.visit);
        for (const Gk of this.facing) mk.has(Gk) || kk.setFacingTolerance(Gk, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = mk
      }
      dispose() {
        for (const kk of this.facing) this.api.setFacingTolerance(kk, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);