export const id = 70;
export const ids = [70];
export const modules = {
  66059: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      SkyblockEntityFacing: () => VK,
      needsSkyblockEntityFacing: () => XK
    });
    var pK = iK(425),
      aK = iK(4738),
      AK = iK(54842);

    function XK(KK, wK) {
      if (KK.metaInfo === pK.b || "Iron Guardian" === KK.type || "Gold Guardian" === KK.type) return !0;
      if ("Pig" === KK.type) return "sitting" === KK.pose;
      if ("Person" !== KK.meshKind || void 0 === KK.meshOpts) return !1;
      let iK = null === wK || void 0 === wK ? void 0 : wK.get(KK.meshOpts);
      if (void 0 === iK) {
        var AK, XK;
        const pK = (0, aK.g)(KK);
        iK = !1, "pig_napoleon" === (null === pK || void 0 === pK || null === (AK = pK.opts.textures) || void 0 === AK ? void 0 : AK.head) ? iK = !0 : "npc_pig_head" === (null === pK || void 0 === pK || null === (XK = pK.opts.textures) || void 0 === XK ? void 0 : XK.head) && (iK = "sitting" === pK.opts.pose || "sitting"), wK && (wK.size >= 256 && wK.clear(), wK.set(KK.meshOpts, iK))
      }
      return "sitting" === iK ? "sitting" === KK.pose : iK
    }(0, AK.f)("skyblock", ((KK, wK) => {
      wK.setFacingTolerance(XK(KK) ? 0 : null)
    }));
    class VK {
      constructor(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = KK, this.alsoVisit = wK, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = KK => {
          var wK;
          const iK = this.api.getEntityInfo(KK);
          iK && (XK(iK, this.meshFacingCache) && (this.api.setFacingTolerance(KK, 0), this.nextFacing.add(KK)), null === (wK = this.alsoVisit) || void 0 === wK || wK.call(this, KK, iK))
        }
      }
      wv() {
        const {
          api: KK
        } = this, wK = this.nextFacing;
        KK.forEachEntity(this.visit);
        for (const iK of this.facing) wK.has(iK) || KK.setFacingTolerance(iK, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = wK
      }
      dispose() {
        for (const KK of this.facing) this.api.setFacingTolerance(KK, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);