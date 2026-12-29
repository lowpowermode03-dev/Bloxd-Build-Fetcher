export const id = 70;
export const ids = [70];
export const modules = {
  66040: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      SkyblockEntityFacing: () => vh,
      needsSkyblockEntityFacing: () => Oh
    });
    var xh = Bh(410),
      Vh = Bh(4609),
      kh = Bh(54807);

    function Oh(hh, bh) {
      if (hh.metaInfo === xh.e || "Iron Guardian" === hh.type || "Gold Guardian" === hh.type) return !0;
      if ("Pig" === hh.type) return "sitting" === hh.pose;
      if ("Person" !== hh.meshKind || void 0 === hh.meshOpts) return !1;
      let Bh = null === bh || void 0 === bh ? void 0 : bh.get(hh.meshOpts);
      if (void 0 === Bh) {
        var kh, Oh;
        const xh = (0, Vh.d)(hh);
        Bh = !1, "pig_napoleon" === (null === xh || void 0 === xh || null === (kh = xh.opts.textures) || void 0 === kh ? void 0 : kh.head) ? Bh = !0 : "npc_pig_head" === (null === xh || void 0 === xh || null === (Oh = xh.opts.textures) || void 0 === Oh ? void 0 : Oh.head) && (Bh = "sitting" === xh.opts.pose || "sitting"), bh && (bh.size >= 256 && bh.clear(), bh.set(hh.meshOpts, Bh))
      }
      return "sitting" === Bh ? "sitting" === hh.pose : Bh
    }(0, kh.f)("skyblock", ((hh, bh) => {
      bh.setFacingTolerance(Oh(hh) ? 0 : null)
    }));
    class vh {
      constructor(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = hh, this.alsoVisit = bh, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = hh => {
          var bh;
          const Bh = this.api.getEntityInfo(hh);
          Bh && (Oh(Bh, this.meshFacingCache) && (this.api.setFacingTolerance(hh, 0), this.nextFacing.add(hh)), null === (bh = this.alsoVisit) || void 0 === bh || bh.call(this, hh, Bh))
        }
      }
      pW() {
        const {
          api: hh
        } = this, bh = this.nextFacing;
        hh.forEachEntity(this.visit);
        for (const Bh of this.facing) bh.has(Bh) || hh.setFacingTolerance(Bh, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = bh
      }
      dispose() {
        for (const hh of this.facing) this.api.setFacingTolerance(hh, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);