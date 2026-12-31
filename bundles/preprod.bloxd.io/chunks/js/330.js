export const id = 330;
export const ids = [330];
export const modules = {
  43185: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => cU,
      f: () => XU
    });
    const EU = new WeakMap;

    function cU(UU, pU) {
      return EU.set(UU, pU), UU
    }

    function XU(UU) {
      var pU;
      return null !== (pU = EU.get(UU)) && void 0 !== pU ? pU : null
    }
  },
  43191: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => HU
    });
    let EU = function(UU) {
        return UU[UU.Linear = 0] = "Linear", UU[UU.CatmullRomSpline = 1] = "CatmullRomSpline", UU
      }({}),
      cU = function(UU) {
        return UU[UU.NoLoop = 0] = "NoLoop", UU[UU.LoopOnLastFrame = 1] = "LoopOnLastFrame", UU[UU.HoldOnLastFrame = 2] = "HoldOnLastFrame", UU
      }({});
    var XU = aU(153),
      dU = aU(2708);

    function HU(UU) {
      if ("Dc" in UU) return RU.createAnimationScript(UU);
      return new hU(UU).createAnimationScript()
    }
    class sU {
      createAnimationScript(UU) {
        const {
          Dc: pU,
          loop: aU,
          Ac: EU
        } = UU;
        return {
          Dc: Math.round(pU),
          vc: this.createLoopMode(null !== aU && void 0 !== aU && aU),
          Ac: this.createNodeSkeletonAnimationScript(null !== EU && void 0 !== EU ? EU : null)
        }
      }
      createLoopMode(UU) {
        switch (UU) {
          case !1:
            return cU.NoLoop;
          case !0:
            return cU.LoopOnLastFrame;
          case "hold-on-last-frame":
            return cU.HoldOnLastFrame
        }
        throw new Error(`Invalid loop mode schema: ${UU}`)
      }
      createNodeSkeletonAnimationScript(UU) {
        if (null === UU) return null;
        const pU = {};
        for (const aU in UU) {
          const EU = UU[aU];
          pU[aU] = this.createNodeAnimationScript(EU)
        }
        return pU
      }
      createNodeAnimationScript(UU) {
        const {
          timeline: pU
        } = UU, aU = pU.filter((UU => Number.isFinite(UU.timeFraction)));
        return aU.sort(((UU, pU) => UU.timeFraction - pU.timeFraction)), {
          rotation: this.createTimelineFromKeyframes(aU, "rotation", AU),
          position: this.createTimelineFromKeyframes(aU, "position", MU),
          scale: this.createTimelineFromKeyframes(aU, "scale", MU, VU)
        }
      }
      createTimelineFromKeyframes(UU, pU, aU) {
        let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : UU => UU;
        const cU = [];
        for (const hU of UU) {
          const UU = hU[pU];
          if (UU) {
            const pU = this.createAnimationFrameWithoutPrecomputes(hU.timeFraction, UU, EU);
            DU(pU) && cU.push(pU)
          }
        }
        const XU = [];
        for (let hU = 0; hU < cU.length; hU++) {
          var dU, HU, sU;
          const UU = cU[hU],
            pU = null !== (dU = cU[hU - 1]) && void 0 !== dU ? dU : UU,
            EU = null !== (HU = cU[hU + 1]) && void 0 !== HU ? HU : UU,
            DU = null !== (sU = cU[hU + 2]) && void 0 !== sU ? sU : EU;
          XU.push({
            ...UU,
            ...aU(pU.post, pU.timeFraction, UU.post, UU.timeFraction, EU.pre, EU.timeFraction, DU.pre, DU.timeFraction)
          })
        }
        return XU
      }
      createAnimationFrameWithoutPrecomputes(UU, pU, aU) {
        let EU, cU, XU = null;
        var dU;
        if ("object" === typeof pU && "point" in pU) XU = null !== (dU = pU.Kc) && void 0 !== dU ? dU : null, EU = pU.point, cU = pU.point;
        else if ("object" === typeof pU && "pre" in pU) {
          var HU;
          XU = null !== (HU = pU.Kc) && void 0 !== HU ? HU : null, EU = pU.pre, cU = pU.post
        } else EU = pU, cU = pU;
        return {
          timeFraction: UU,
          Kc: this.createLerpMode(XU),
          pre: aU(EU),
          post: aU(cU)
        }
      }
      createLerpMode(UU) {
        return null === UU ? EU.Linear : sU.LERP_MODE_SCHEMA_MAPPING[UU]
      }
    }
    sU.LERP_MODE_SCHEMA_MAPPING = {
      linear: EU.Linear,
      "catmull-rom-spline": EU.CatmullRomSpline
    };
    class hU {
      constructor(UU) {
        this.animationSchema = UU
      }
      createAnimationScript() {
        const {
          animation_length: UU,
          loop: pU,
          bones: aU
        } = this.animationSchema;
        return {
          Dc: Math.round(1e3 * UU),
          vc: this.createLoopMode(null !== pU && void 0 !== pU && pU),
          Ac: this.createNodeSkeletonAnimationScript(null !== aU && void 0 !== aU ? aU : null)
        }
      }
      createLoopMode(UU) {
        switch (UU) {
          case !1:
            return cU.NoLoop;
          case !0:
            return cU.LoopOnLastFrame;
          case "hold_on_last_frame":
            return cU.HoldOnLastFrame
        }
        throw new Error(`Invalid Blockbench loop mode schema: ${UU}`)
      }
      createNodeSkeletonAnimationScript(UU) {
        if (null === UU) return null;
        const pU = {};
        for (const aU in UU) {
          const EU = UU[aU];
          pU[aU] = this.createNodeAnimationScript(EU)
        }
        return pU
      }
      createNodeAnimationScript(UU) {
        const {
          rotation: pU,
          position: aU,
          scale: EU
        } = UU;
        return {
          rotation: this.createAnimationTimeline(null !== pU && void 0 !== pU ? pU : null, CU, AU, !0),
          position: this.createAnimationTimeline(null !== aU && void 0 !== aU ? aU : null, TU, MU, !1),
          scale: this.createAnimationTimeline(null !== EU && void 0 !== EU ? EU : null, KU, MU, !1)
        }
      }
      createAnimationTimeline(UU, pU, aU, EU) {
        if (null === UU) return [];
        (Array.isArray(UU) || "number" === typeof UU) && (UU = {
          "0.0": UU
        });
        const cU = Object.entries(UU).map((UU => {
          let [aU, EU] = UU;
          const cU = Number(aU) / this.animationSchema.animation_length;
          return this.createAnimationFrameWithoutPrecomputes(cU, EU, pU)
        })).filter(DU);
        cU.sort(((UU, pU) => UU.timeFraction - pU.timeFraction)), EU && fU(cU);
        const XU = [];
        for (let hU = 0; hU < cU.length; hU++) {
          var dU, HU, sU;
          const UU = cU[hU],
            pU = null !== (dU = cU[hU - 1]) && void 0 !== dU ? dU : UU,
            EU = null !== (HU = cU[hU + 1]) && void 0 !== HU ? HU : UU,
            DU = null !== (sU = cU[hU + 2]) && void 0 !== sU ? sU : EU;
          XU.push({
            ...UU,
            ...aU(pU.post, pU.timeFraction, UU.post, UU.timeFraction, EU.pre, EU.timeFraction, DU.pre, DU.timeFraction)
          })
        }
        return XU
      }
      createAnimationFrameWithoutPrecomputes(UU, pU, aU) {
        let EU, cU, XU = null;
        if ("object" === typeof pU && "post" in pU) {
          var dU;
          XU = null !== (dU = pU.lerp_mode) && void 0 !== dU ? dU : null, cU = aU(pU.post), EU = void 0 !== pU.pre ? aU(pU.pre) : cU
        } else {
          const UU = aU(pU);
          cU = UU, EU = UU
        }
        return {
          timeFraction: UU,
          Kc: this.createLerpMode(XU),
          pre: EU,
          post: cU
        }
      }
      createLerpMode(UU) {
        return null === UU ? EU.Linear : hU.LERP_MODE_SCHEMA_MAPPING[UU]
      }
    }

    function DU(UU) {
      return Number.isFinite(UU.timeFraction) && vU(UU.pre) && vU(UU.post)
    }

    function vU(UU) {
      return Number.isFinite(UU[0]) && Number.isFinite(UU[1]) && Number.isFinite(UU[2])
    }

    function AU(UU, pU, aU, EU, cU, XU, dU, HU) {
      const sU = XU - pU,
        hU = XU - EU,
        DU = HU - EU,
        vU = [null, null, null];
      for (let AU = 0; AU < vU.length; AU++) vU[AU] = nU(UU[AU], aU[AU], cU[AU], dU[AU], sU, DU);
      return {
        Vc: hU,
        bc: vU
      }
    }

    function nU(UU, pU, aU, EU, cU, dU) {
      return {
        rc: XU.e.computeShortestRotation(UU, aU) / cU,
        Tc: XU.e.computeShortestRotation(pU, EU) / dU,
        delta: XU.e.computeShortestRotation(pU, aU)
      }
    }

    function MU(UU, pU, aU, EU, cU, XU, dU, HU) {
      const sU = XU - pU,
        hU = XU - EU,
        DU = HU - EU,
        vU = [null, null, null];
      for (let AU = 0; AU < vU.length; AU++) vU[AU] = {
        rc: (cU[AU] - UU[AU]) / sU,
        Tc: (dU[AU] - aU[AU]) / DU,
        delta: cU[AU] - aU[AU]
      };
      return {
        Vc: hU,
        bc: vU
      }
    }

    function KU(UU) {
      return VU("number" === typeof UU ? [UU, UU, UU] : UU)
    }

    function VU(UU) {
      return [bU(UU[0]), bU(UU[1]), bU(UU[2])]
    }

    function bU(UU) {
      return Number.isFinite(UU) ? Math.min(16, Math.max(-16, UU)) : UU
    }

    function CU(UU) {
      const [pU, aU, EU] = UU, cU = -(0, dU.m)(pU), HU = -(0, dU.m)(aU), sU = (0, dU.m)(EU), hU = XU.e.quaternionFromEulerZYX(cU, HU, sU);
      return XU.e.eulerYXZFromQuaternion(hU)
    }
    hU.LERP_MODE_SCHEMA_MAPPING = {
      linear: EU.Linear,
      catmullrom: EU.CatmullRomSpline
    };
    const rU = 1 / 16;

    function TU(UU) {
      return [-UU[0] * rU, UU[1] * rU, UU[2] * rU]
    }

    function fU(UU) {
      for (let pU = 1; pU < UU.length; pU++) {
        const aU = UU[pU - 1].post,
          EU = UU[pU],
          cU = WU(EU.pre),
          XU = WU(EU.post),
          dU = lU(aU, EU.pre);
        lU(aU, cU) < dU && (UU[pU] = {
          ...EU,
          pre: cU,
          post: XU
        })
      }
    }

    function WU(UU) {
      const [pU, aU, EU] = UU;
      return [pU >= 0 ? Math.PI - pU : -Math.PI - pU, qU(aU + Math.PI), qU(EU + Math.PI)]
    }

    function qU(UU) {
      return XU.e.mod(UU + Math.PI, 2 * Math.PI) - Math.PI
    }

    function lU(UU, pU) {
      return Math.abs(XU.e.computeShortestRotation(UU[0], pU[0])) + Math.abs(XU.e.computeShortestRotation(UU[1], pU[1])) + Math.abs(XU.e.computeShortestRotation(UU[2], pU[2]))
    }
    const RU = new sU
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);