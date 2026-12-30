export const id = 70;
export const ids = [70];
export const modules = {
  65649: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      SkyblockEntityFacing: () => Ow,
      needsSkyblockEntityFacing: () => vw
    });
    var sw = xw(469),
      Kw = xw(4770),
      ow = xw(54737);

    function vw(ww, dw) {
      if (ww.metaInfo === sw.b || "Iron Guardian" === ww.type || "Gold Guardian" === ww.type) return !0;
      if ("Pig" === ww.type) return "sitting" === ww.pose;
      if ("Person" !== ww.meshKind || void 0 === ww.meshOpts) return !1;
      let xw = null === dw || void 0 === dw ? void 0 : dw.get(ww.meshOpts);
      if (void 0 === xw) {
        var ow, vw;
        const sw = (0, Kw.e)(ww);
        xw = !1, "pig_napoleon" === (null === sw || void 0 === sw || null === (ow = sw.opts.textures) || void 0 === ow ? void 0 : ow.head) ? xw = !0 : "npc_pig_head" === (null === sw || void 0 === sw || null === (vw = sw.opts.textures) || void 0 === vw ? void 0 : vw.head) && (xw = "sitting" === sw.opts.pose || "sitting"), dw && (dw.size >= 256 && dw.clear(), dw.set(ww.meshOpts, xw))
      }
      return "sitting" === xw ? "sitting" === ww.pose : xw
    }(0, ow.g)("skyblock", ((ww, dw) => {
      dw.setFacingTolerance(vw(ww) ? 0 : null)
    }));
    class Ow {
      constructor(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = ww, this.alsoVisit = dw, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = ww => {
          var dw;
          const xw = this.api.getEntityInfo(ww);
          xw && (vw(xw, this.meshFacingCache) && (this.api.setFacingTolerance(ww, 0), this.nextFacing.add(ww)), null === (dw = this.alsoVisit) || void 0 === dw || dw.call(this, ww, xw))
        }
      }
      rb() {
        const {
          api: ww
        } = this, dw = this.nextFacing;
        ww.forEachEntity(this.visit);
        for (const xw of this.facing) dw.has(xw) || ww.setFacingTolerance(xw, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = dw
      }
      dispose() {
        for (const ww of this.facing) this.api.setFacingTolerance(ww, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);