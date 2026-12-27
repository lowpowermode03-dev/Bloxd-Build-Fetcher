export const id = 69;
export const ids = [69];
export const modules = {
  66022: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      SkyblockEntityFacing: () => yZ,
      needsSkyblockEntityFacing: () => pZ
    });
    var aZ = QZ(467),
      sZ = QZ(3988),
      GZ = QZ(54691);

    function pZ(ZZ, fZ) {
      if (ZZ.metaInfo === aZ.b || "Iron Guardian" === ZZ.type || "Gold Guardian" === ZZ.type) return !0;
      if ("Pig" === ZZ.type) return "sitting" === ZZ.pose;
      if ("Person" !== ZZ.meshKind || void 0 === ZZ.meshOpts) return !1;
      let QZ = null === fZ || void 0 === fZ ? void 0 : fZ.get(ZZ.meshOpts);
      if (void 0 === QZ) {
        var GZ, pZ;
        const aZ = (0, sZ.e)(ZZ);
        QZ = !1, "pig_napoleon" === (null === aZ || void 0 === aZ || null === (GZ = aZ.opts.textures) || void 0 === GZ ? void 0 : GZ.head) ? QZ = !0 : "npc_pig_head" === (null === aZ || void 0 === aZ || null === (pZ = aZ.opts.textures) || void 0 === pZ ? void 0 : pZ.head) && (QZ = "sitting" === aZ.opts.pose || "sitting"), fZ && (fZ.size >= 256 && fZ.clear(), fZ.set(ZZ.meshOpts, QZ))
      }
      return "sitting" === QZ ? "sitting" === ZZ.pose : QZ
    }(0, GZ.f)("skyblock", ((ZZ, fZ) => {
      fZ.setFacingTolerance(pZ(ZZ) ? 0 : null)
    }));
    class yZ {
      constructor(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = ZZ, this.alsoVisit = fZ, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = ZZ => {
          var fZ;
          const QZ = this.api.getEntityInfo(ZZ);
          QZ && (pZ(QZ, this.meshFacingCache) && (this.api.setFacingTolerance(ZZ, 0), this.nextFacing.add(ZZ)), null === (fZ = this.alsoVisit) || void 0 === fZ || fZ.call(this, ZZ, QZ))
        }
      }
      oC() {
        const {
          api: ZZ
        } = this, fZ = this.nextFacing;
        ZZ.forEachEntity(this.visit);
        for (const QZ of this.facing) fZ.has(QZ) || ZZ.setFacingTolerance(QZ, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = fZ
      }
      dispose() {
        for (const ZZ of this.facing) this.api.setFacingTolerance(ZZ, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);