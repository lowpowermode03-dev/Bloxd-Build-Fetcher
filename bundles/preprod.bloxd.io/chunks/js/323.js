export const id = 323;
export const ids = [323];
export const modules = {
  42688: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => sZ,
      g: () => GZ
    });
    const aZ = new WeakMap;

    function sZ(ZZ, fZ) {
      return aZ.set(ZZ, fZ), ZZ
    }

    function GZ(ZZ) {
      var fZ;
      return null !== (fZ = aZ.get(ZZ)) && void 0 !== fZ ? fZ : null
    }
  },
  42695: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => yZ
    });
    let aZ = function(ZZ) {
        return ZZ[ZZ.Linear = 0] = "Linear", ZZ[ZZ.CatmullRomSpline = 1] = "CatmullRomSpline", ZZ
      }({}),
      sZ = function(ZZ) {
        return ZZ[ZZ.NoLoop = 0] = "NoLoop", ZZ[ZZ.LoopOnLastFrame = 1] = "LoopOnLastFrame", ZZ[ZZ.HoldOnLastFrame = 2] = "HoldOnLastFrame", ZZ
      }({});
    var GZ = QZ(167),
      pZ = QZ(2586);

    function yZ(ZZ) {
      if ("KG" in ZZ) return AZ.createAnimationScript(ZZ);
      return new NZ(ZZ).createAnimationScript()
    }
    class rZ {
      createAnimationScript(ZZ) {
        const {
          KG: fZ,
          loop: QZ,
          uG: aZ
        } = ZZ;
        return {
          KG: Math.round(fZ),
          vG: this.createLoopMode(null !== QZ && void 0 !== QZ && QZ),
          uG: this.createNodeSkeletonAnimationScript(null !== aZ && void 0 !== aZ ? aZ : null)
        }
      }
      createLoopMode(ZZ) {
        switch (ZZ) {
          case !1:
            return sZ.NoLoop;
          case !0:
            return sZ.LoopOnLastFrame;
          case "hold-on-last-frame":
            return sZ.HoldOnLastFrame
        }
        throw new Error(`Invalid loop mode schema: ${ZZ}`)
      }
      createNodeSkeletonAnimationScript(ZZ) {
        if (null === ZZ) return null;
        const fZ = {};
        for (const QZ in ZZ) {
          const aZ = ZZ[QZ];
          fZ[QZ] = this.createNodeAnimationScript(aZ)
        }
        return fZ
      }
      createNodeAnimationScript(ZZ) {
        const {
          timeline: fZ
        } = ZZ, QZ = fZ.filter((ZZ => Number.isFinite(ZZ.timeFraction)));
        return QZ.sort(((ZZ, fZ) => ZZ.timeFraction - fZ.timeFraction)), {
          rotation: this.createTimelineFromKeyframes(QZ, "rotation", CZ),
          position: this.createTimelineFromKeyframes(QZ, "position", vZ),
          scale: this.createTimelineFromKeyframes(QZ, "scale", vZ, qZ)
        }
      }
      createTimelineFromKeyframes(ZZ, fZ, QZ) {
        let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ZZ => ZZ;
        const sZ = [];
        for (const NZ of ZZ) {
          const ZZ = NZ[fZ];
          if (ZZ) {
            const fZ = this.createAnimationFrameWithoutPrecomputes(NZ.timeFraction, ZZ, aZ);
            gZ(fZ) && sZ.push(fZ)
          }
        }
        const GZ = [];
        for (let NZ = 0; NZ < sZ.length; NZ++) {
          var pZ, yZ, rZ;
          const ZZ = sZ[NZ],
            fZ = null !== (pZ = sZ[NZ - 1]) && void 0 !== pZ ? pZ : ZZ,
            aZ = null !== (yZ = sZ[NZ + 1]) && void 0 !== yZ ? yZ : ZZ,
            gZ = null !== (rZ = sZ[NZ + 2]) && void 0 !== rZ ? rZ : aZ;
          GZ.push({
            ...ZZ,
            ...QZ(fZ.post, fZ.timeFraction, ZZ.post, ZZ.timeFraction, aZ.pre, aZ.timeFraction, gZ.pre, gZ.timeFraction)
          })
        }
        return GZ
      }
      createAnimationFrameWithoutPrecomputes(ZZ, fZ, QZ) {
        let aZ, sZ, GZ = null;
        var pZ;
        if ("object" === typeof fZ && "point" in fZ) GZ = null !== (pZ = fZ.hG) && void 0 !== pZ ? pZ : null, aZ = fZ.point, sZ = fZ.point;
        else if ("object" === typeof fZ && "pre" in fZ) {
          var yZ;
          GZ = null !== (yZ = fZ.hG) && void 0 !== yZ ? yZ : null, aZ = fZ.pre, sZ = fZ.post
        } else aZ = fZ, sZ = fZ;
        return {
          timeFraction: ZZ,
          hG: this.createLerpMode(GZ),
          pre: QZ(aZ),
          post: QZ(sZ)
        }
      }
      createLerpMode(ZZ) {
        return null === ZZ ? aZ.Linear : rZ.LERP_MODE_SCHEMA_MAPPING[ZZ]
      }
    }
    rZ.LERP_MODE_SCHEMA_MAPPING = {
      linear: aZ.Linear,
      "catmull-rom-spline": aZ.CatmullRomSpline
    };
    class NZ {
      constructor(ZZ) {
        this.animationSchema = ZZ
      }
      createAnimationScript() {
        const {
          animation_length: ZZ,
          loop: fZ,
          bones: QZ
        } = this.animationSchema;
        return {
          KG: Math.round(1e3 * ZZ),
          vG: this.createLoopMode(null !== fZ && void 0 !== fZ && fZ),
          uG: this.createNodeSkeletonAnimationScript(null !== QZ && void 0 !== QZ ? QZ : null)
        }
      }
      createLoopMode(ZZ) {
        switch (ZZ) {
          case !1:
            return sZ.NoLoop;
          case !0:
            return sZ.LoopOnLastFrame;
          case "hold_on_last_frame":
            return sZ.HoldOnLastFrame
        }
        throw new Error(`Invalid Blockbench loop mode schema: ${ZZ}`)
      }
      createNodeSkeletonAnimationScript(ZZ) {
        if (null === ZZ) return null;
        const fZ = {};
        for (const QZ in ZZ) {
          const aZ = ZZ[QZ];
          fZ[QZ] = this.createNodeAnimationScript(aZ)
        }
        return fZ
      }
      createNodeAnimationScript(ZZ) {
        const {
          rotation: fZ,
          position: QZ,
          scale: aZ
        } = ZZ;
        return {
          rotation: this.createAnimationTimeline(null !== fZ && void 0 !== fZ ? fZ : null, hZ, CZ, !0),
          position: this.createAnimationTimeline(null !== QZ && void 0 !== QZ ? QZ : null, nZ, vZ, !1),
          scale: this.createAnimationTimeline(null !== aZ && void 0 !== aZ ? aZ : null, uZ, vZ, !1)
        }
      }
      createAnimationTimeline(ZZ, fZ, QZ, aZ) {
        if (null === ZZ) return [];
        (Array.isArray(ZZ) || "number" === typeof ZZ) && (ZZ = {
          "0.0": ZZ
        });
        const sZ = Object.entries(ZZ).map((ZZ => {
          let [QZ, aZ] = ZZ;
          const sZ = Number(QZ) / this.animationSchema.animation_length;
          return this.createAnimationFrameWithoutPrecomputes(sZ, aZ, fZ)
        })).filter(gZ);
        sZ.sort(((ZZ, fZ) => ZZ.timeFraction - fZ.timeFraction)), aZ && function(ZZ) {
          for (let fZ = 1; fZ < ZZ.length; fZ++) {
            const QZ = ZZ[fZ - 1].post,
              aZ = ZZ[fZ],
              sZ = JZ(aZ.pre),
              GZ = JZ(aZ.post),
              pZ = bZ(QZ, aZ.pre);
            bZ(QZ, sZ) < pZ && (ZZ[fZ] = {
              ...aZ,
              pre: sZ,
              post: GZ
            })
          }
        }(sZ);
        const GZ = [];
        for (let NZ = 0; NZ < sZ.length; NZ++) {
          var pZ, yZ, rZ;
          const ZZ = sZ[NZ],
            fZ = null !== (pZ = sZ[NZ - 1]) && void 0 !== pZ ? pZ : ZZ,
            aZ = null !== (yZ = sZ[NZ + 1]) && void 0 !== yZ ? yZ : ZZ,
            gZ = null !== (rZ = sZ[NZ + 2]) && void 0 !== rZ ? rZ : aZ;
          GZ.push({
            ...ZZ,
            ...QZ(fZ.post, fZ.timeFraction, ZZ.post, ZZ.timeFraction, aZ.pre, aZ.timeFraction, gZ.pre, gZ.timeFraction)
          })
        }
        return GZ
      }
      createAnimationFrameWithoutPrecomputes(ZZ, fZ, QZ) {
        let aZ, sZ, GZ = null;
        if ("object" === typeof fZ && "post" in fZ) {
          var pZ;
          GZ = null !== (pZ = fZ.lerp_mode) && void 0 !== pZ ? pZ : null, sZ = QZ(fZ.post), aZ = void 0 !== fZ.pre ? QZ(fZ.pre) : sZ
        } else {
          const ZZ = QZ(fZ);
          sZ = ZZ, aZ = ZZ
        }
        return {
          timeFraction: ZZ,
          hG: this.createLerpMode(GZ),
          pre: aZ,
          post: sZ
        }
      }
      createLerpMode(ZZ) {
        return null === ZZ ? aZ.Linear : NZ.LERP_MODE_SCHEMA_MAPPING[ZZ]
      }
    }

    function gZ(ZZ) {
      return Number.isFinite(ZZ.timeFraction) && IZ(ZZ.pre) && IZ(ZZ.post)
    }

    function IZ(ZZ) {
      return Number.isFinite(ZZ[0]) && Number.isFinite(ZZ[1]) && Number.isFinite(ZZ[2])
    }

    function CZ(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ) {
      const rZ = GZ - fZ,
        NZ = GZ - aZ,
        gZ = yZ - aZ,
        IZ = [null, null, null];
      for (let CZ = 0; CZ < IZ.length; CZ++) IZ[CZ] = KZ(ZZ[CZ], QZ[CZ], sZ[CZ], pZ[CZ], rZ, gZ);
      return {
        oG: NZ,
        nG: IZ
      }
    }

    function KZ(ZZ, fZ, QZ, aZ, sZ, pZ) {
      return {
        cG: GZ.d.computeShortestRotation(ZZ, QZ) / sZ,
        bG: GZ.d.computeShortestRotation(fZ, aZ) / pZ,
        delta: GZ.d.computeShortestRotation(fZ, QZ)
      }
    }

    function vZ(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ) {
      const rZ = GZ - fZ,
        NZ = GZ - aZ,
        gZ = yZ - aZ,
        IZ = [null, null, null];
      for (let CZ = 0; CZ < IZ.length; CZ++) IZ[CZ] = {
        cG: (sZ[CZ] - ZZ[CZ]) / rZ,
        bG: (pZ[CZ] - QZ[CZ]) / gZ,
        delta: sZ[CZ] - QZ[CZ]
      };
      return {
        oG: NZ,
        nG: IZ
      }
    }

    function uZ(ZZ) {
      return qZ("number" === typeof ZZ ? [ZZ, ZZ, ZZ] : ZZ)
    }

    function qZ(ZZ) {
      return [zZ(ZZ[0]), zZ(ZZ[1]), zZ(ZZ[2])]
    }

    function zZ(ZZ) {
      return Number.isFinite(ZZ) ? Math.min(16, Math.max(-16, ZZ)) : ZZ
    }

    function hZ(ZZ) {
      const [fZ, QZ, aZ] = ZZ, sZ = -(0, pZ.k)(fZ), yZ = -(0, pZ.k)(QZ), rZ = (0, pZ.k)(aZ), NZ = GZ.d.quaternionFromEulerZYX(sZ, yZ, rZ);
      return GZ.d.eulerYXZFromQuaternion(NZ)
    }
    NZ.LERP_MODE_SCHEMA_MAPPING = {
      linear: aZ.Linear,
      catmullrom: aZ.CatmullRomSpline
    };
    const oZ = 1 / 16;

    function nZ(ZZ) {
      return [-ZZ[0] * oZ, ZZ[1] * oZ, ZZ[2] * oZ]
    }

    function JZ(ZZ) {
      const [fZ, QZ, aZ] = ZZ;
      return [fZ >= 0 ? Math.PI - fZ : -Math.PI - fZ, cZ(QZ + Math.PI), cZ(aZ + Math.PI)]
    }

    function cZ(ZZ) {
      return GZ.d.mod(ZZ + Math.PI, 2 * Math.PI) - Math.PI
    }

    function bZ(ZZ, fZ) {
      return Math.abs(GZ.d.computeShortestRotation(ZZ[0], fZ[0])) + Math.abs(GZ.d.computeShortestRotation(ZZ[1], fZ[1])) + Math.abs(GZ.d.computeShortestRotation(ZZ[2], fZ[2]))
    }
    const AZ = new rZ
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);