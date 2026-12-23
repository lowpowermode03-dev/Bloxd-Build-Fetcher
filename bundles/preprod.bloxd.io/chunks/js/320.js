export const id = 320;
export const ids = [320];
export const modules = {
  42055: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => iV,
      g: () => lV
    });
    const kV = new WeakMap;

    function iV(VV, GV) {
      return kV.set(VV, GV), VV
    }

    function lV(VV) {
      var GV;
      return null !== (GV = kV.get(VV)) && void 0 !== GV ? GV : null
    }
  },
  42060: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => KV
    });
    let kV = function(VV) {
        return VV[VV.Linear = 0] = "Linear", VV[VV.CatmullRomSpline = 1] = "CatmullRomSpline", VV
      }({}),
      iV = function(VV) {
        return VV[VV.NoLoop = 0] = "NoLoop", VV[VV.LoopOnLastFrame = 1] = "LoopOnLastFrame", VV[VV.HoldOnLastFrame = 2] = "HoldOnLastFrame", VV
      }({});
    var lV = FV(169),
      fV = FV(2603);

    function KV(VV) {
      if ("vV" in VV) return AV.createAnimationScript(VV);
      return new IV(VV).createAnimationScript()
    }
    class yV {
      createAnimationScript(VV) {
        const {
          vV: GV,
          loop: FV,
          PV: kV
        } = VV;
        return {
          vV: Math.round(GV),
          SV: this.createLoopMode(null !== FV && void 0 !== FV && FV),
          PV: this.createNodeSkeletonAnimationScript(null !== kV && void 0 !== kV ? kV : null)
        }
      }
      createLoopMode(VV) {
        switch (VV) {
          case !1:
            return iV.NoLoop;
          case !0:
            return iV.LoopOnLastFrame;
          case "hold-on-last-frame":
            return iV.HoldOnLastFrame
        }
        throw new Error(`Invalid loop mode schema: ${VV}`)
      }
      createNodeSkeletonAnimationScript(VV) {
        if (null === VV) return null;
        const GV = {};
        for (const FV in VV) {
          const kV = VV[FV];
          GV[FV] = this.createNodeAnimationScript(kV)
        }
        return GV
      }
      createNodeAnimationScript(VV) {
        const {
          timeline: GV
        } = VV, FV = GV.filter((VV => Number.isFinite(VV.timeFraction)));
        return FV.sort(((VV, GV) => VV.timeFraction - GV.timeFraction)), {
          rotation: this.createTimelineFromKeyframes(FV, "rotation", MV),
          position: this.createTimelineFromKeyframes(FV, "position", jV),
          scale: this.createTimelineFromKeyframes(FV, "scale", jV, eV)
        }
      }
      createTimelineFromKeyframes(VV, GV, FV) {
        let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : VV => VV;
        const iV = [];
        for (const IV of VV) {
          const VV = IV[GV];
          if (VV) {
            const GV = this.createAnimationFrameWithoutPrecomputes(IV.timeFraction, VV, kV);
            dV(GV) && iV.push(GV)
          }
        }
        const lV = [];
        for (let IV = 0; IV < iV.length; IV++) {
          var fV, KV, yV;
          const VV = iV[IV],
            GV = null !== (fV = iV[IV - 1]) && void 0 !== fV ? fV : VV,
            kV = null !== (KV = iV[IV + 1]) && void 0 !== KV ? KV : VV,
            dV = null !== (yV = iV[IV + 2]) && void 0 !== yV ? yV : kV;
          lV.push({
            ...VV,
            ...FV(GV.post, GV.timeFraction, VV.post, VV.timeFraction, kV.pre, kV.timeFraction, dV.pre, dV.timeFraction)
          })
        }
        return lV
      }
      createAnimationFrameWithoutPrecomputes(VV, GV, FV) {
        let kV, iV, lV = null;
        var fV;
        if ("object" === typeof GV && "point" in GV) lV = null !== (fV = GV.xV) && void 0 !== fV ? fV : null, kV = GV.point, iV = GV.point;
        else if ("object" === typeof GV && "pre" in GV) {
          var KV;
          lV = null !== (KV = GV.xV) && void 0 !== KV ? KV : null, kV = GV.pre, iV = GV.post
        } else kV = GV, iV = GV;
        return {
          timeFraction: VV,
          xV: this.createLerpMode(lV),
          pre: FV(kV),
          post: FV(iV)
        }
      }
      createLerpMode(VV) {
        return null === VV ? kV.Linear : yV.LERP_MODE_SCHEMA_MAPPING[VV]
      }
    }
    yV.LERP_MODE_SCHEMA_MAPPING = {
      linear: kV.Linear,
      "catmull-rom-spline": kV.CatmullRomSpline
    };
    class IV {
      constructor(VV) {
        this.animationSchema = VV
      }
      createAnimationScript() {
        const {
          animation_length: VV,
          loop: GV,
          bones: FV
        } = this.animationSchema;
        return {
          vV: Math.round(1e3 * VV),
          SV: this.createLoopMode(null !== GV && void 0 !== GV && GV),
          PV: this.createNodeSkeletonAnimationScript(null !== FV && void 0 !== FV ? FV : null)
        }
      }
      createLoopMode(VV) {
        switch (VV) {
          case !1:
            return iV.NoLoop;
          case !0:
            return iV.LoopOnLastFrame;
          case "hold_on_last_frame":
            return iV.HoldOnLastFrame
        }
        throw new Error(`Invalid Blockbench loop mode schema: ${VV}`)
      }
      createNodeSkeletonAnimationScript(VV) {
        if (null === VV) return null;
        const GV = {};
        for (const FV in VV) {
          const kV = VV[FV];
          GV[FV] = this.createNodeAnimationScript(kV)
        }
        return GV
      }
      createNodeAnimationScript(VV) {
        const {
          rotation: GV,
          position: FV,
          scale: kV
        } = VV;
        return {
          rotation: this.createAnimationTimeline(null !== GV && void 0 !== GV ? GV : null, YV, MV, !0),
          position: this.createAnimationTimeline(null !== FV && void 0 !== FV ? FV : null, oV, jV, !1),
          scale: this.createAnimationTimeline(null !== kV && void 0 !== kV ? kV : null, RV, jV, !1)
        }
      }
      createAnimationTimeline(VV, GV, FV, kV) {
        if (null === VV) return [];
        (Array.isArray(VV) || "number" === typeof VV) && (VV = {
          "0.0": VV
        });
        const iV = Object.entries(VV).map((VV => {
          let [FV, kV] = VV;
          const iV = Number(FV) / this.animationSchema.animation_length;
          return this.createAnimationFrameWithoutPrecomputes(iV, kV, GV)
        })).filter(dV);
        iV.sort(((VV, GV) => VV.timeFraction - GV.timeFraction)), kV && function(VV) {
          for (let GV = 1; GV < VV.length; GV++) {
            const FV = VV[GV - 1].post,
              kV = VV[GV],
              iV = OV(kV.pre),
              lV = OV(kV.post),
              fV = qV(FV, kV.pre);
            qV(FV, iV) < fV && (VV[GV] = {
              ...kV,
              pre: iV,
              post: lV
            })
          }
        }(iV);
        const lV = [];
        for (let IV = 0; IV < iV.length; IV++) {
          var fV, KV, yV;
          const VV = iV[IV],
            GV = null !== (fV = iV[IV - 1]) && void 0 !== fV ? fV : VV,
            kV = null !== (KV = iV[IV + 1]) && void 0 !== KV ? KV : VV,
            dV = null !== (yV = iV[IV + 2]) && void 0 !== yV ? yV : kV;
          lV.push({
            ...VV,
            ...FV(GV.post, GV.timeFraction, VV.post, VV.timeFraction, kV.pre, kV.timeFraction, dV.pre, dV.timeFraction)
          })
        }
        return lV
      }
      createAnimationFrameWithoutPrecomputes(VV, GV, FV) {
        let kV, iV, lV = null;
        if ("object" === typeof GV && "post" in GV) {
          var fV;
          lV = null !== (fV = GV.lerp_mode) && void 0 !== fV ? fV : null, iV = FV(GV.post), kV = void 0 !== GV.pre ? FV(GV.pre) : iV
        } else {
          const VV = FV(GV);
          iV = VV, kV = VV
        }
        return {
          timeFraction: VV,
          xV: this.createLerpMode(lV),
          pre: kV,
          post: iV
        }
      }
      createLerpMode(VV) {
        return null === VV ? kV.Linear : IV.LERP_MODE_SCHEMA_MAPPING[VV]
      }
    }

    function dV(VV) {
      return Number.isFinite(VV.timeFraction) && XV(VV.pre) && XV(VV.post)
    }

    function XV(VV) {
      return Number.isFinite(VV[0]) && Number.isFinite(VV[1]) && Number.isFinite(VV[2])
    }

    function MV(VV, GV, FV, kV, iV, lV, fV, KV) {
      const yV = lV - GV,
        IV = lV - kV,
        dV = KV - kV,
        XV = [null, null, null];
      for (let MV = 0; MV < XV.length; MV++) XV[MV] = LV(VV[MV], FV[MV], iV[MV], fV[MV], yV, dV);
      return {
        sV: IV,
        NV: XV
      }
    }

    function LV(VV, GV, FV, kV, iV, fV) {
      return {
        bV: lV.b.computeShortestRotation(VV, FV) / iV,
        hV: lV.b.computeShortestRotation(GV, kV) / fV,
        delta: lV.b.computeShortestRotation(GV, FV)
      }
    }

    function jV(VV, GV, FV, kV, iV, lV, fV, KV) {
      const yV = lV - GV,
        IV = lV - kV,
        dV = KV - kV,
        XV = [null, null, null];
      for (let MV = 0; MV < XV.length; MV++) XV[MV] = {
        bV: (iV[MV] - VV[MV]) / yV,
        hV: (fV[MV] - FV[MV]) / dV,
        delta: iV[MV] - FV[MV]
      };
      return {
        sV: IV,
        NV: XV
      }
    }

    function RV(VV) {
      return eV("number" === typeof VV ? [VV, VV, VV] : VV)
    }

    function eV(VV) {
      return [gV(VV[0]), gV(VV[1]), gV(VV[2])]
    }

    function gV(VV) {
      return Number.isFinite(VV) ? Math.min(16, Math.max(-16, VV)) : VV
    }

    function YV(VV) {
      const [GV, FV, kV] = VV, iV = -(0, fV.k)(GV), KV = -(0, fV.k)(FV), yV = (0, fV.k)(kV), IV = lV.b.quaternionFromEulerZYX(iV, KV, yV);
      return lV.b.eulerYXZFromQuaternion(IV)
    }
    IV.LERP_MODE_SCHEMA_MAPPING = {
      linear: kV.Linear,
      catmullrom: kV.CatmullRomSpline
    };
    const wV = 1 / 16;

    function oV(VV) {
      return [-VV[0] * wV, VV[1] * wV, VV[2] * wV]
    }

    function OV(VV) {
      const [GV, FV, kV] = VV;
      return [GV >= 0 ? Math.PI - GV : -Math.PI - GV, tV(FV + Math.PI), tV(kV + Math.PI)]
    }

    function tV(VV) {
      return lV.b.mod(VV + Math.PI, 2 * Math.PI) - Math.PI
    }

    function qV(VV, GV) {
      return Math.abs(lV.b.computeShortestRotation(VV[0], GV[0])) + Math.abs(lV.b.computeShortestRotation(VV[1], GV[1])) + Math.abs(lV.b.computeShortestRotation(VV[2], GV[2]))
    }
    const AV = new yV
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);