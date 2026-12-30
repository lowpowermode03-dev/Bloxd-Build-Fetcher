export const id = 326;
export const ids = [326];
export const modules = {
  42625: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => aK,
      e: () => AK
    });
    const pK = new WeakMap;

    function aK(KK, wK) {
      return pK.set(KK, wK), KK
    }

    function AK(KK) {
      var wK;
      return null !== (wK = pK.get(KK)) && void 0 !== wK ? wK : null
    }
  },
  42627: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => VK
    });
    let pK = function(KK) {
        return KK[KK.Linear = 0] = "Linear", KK[KK.CatmullRomSpline = 1] = "CatmullRomSpline", KK
      }({}),
      aK = function(KK) {
        return KK[KK.NoLoop = 0] = "NoLoop", KK[KK.LoopOnLastFrame = 1] = "LoopOnLastFrame", KK[KK.HoldOnLastFrame = 2] = "HoldOnLastFrame", KK
      }({});
    var AK = iK(146),
      XK = iK(2708);

    function VK(KK) {
      if ("Jp" in KK) return LK.createAnimationScript(KK);
      return new QK(KK).createAnimationScript()
    }
    class rK {
      createAnimationScript(KK) {
        const {
          Jp: wK,
          loop: iK,
          Op: pK
        } = KK;
        return {
          Jp: Math.round(wK),
          Mp: this.createLoopMode(null !== iK && void 0 !== iK && iK),
          Op: this.createNodeSkeletonAnimationScript(null !== pK && void 0 !== pK ? pK : null)
        }
      }
      createLoopMode(KK) {
        switch (KK) {
          case !1:
            return aK.NoLoop;
          case !0:
            return aK.LoopOnLastFrame;
          case "hold-on-last-frame":
            return aK.HoldOnLastFrame
        }
        throw new Error(`Invalid loop mode schema: ${KK}`)
      }
      createNodeSkeletonAnimationScript(KK) {
        if (null === KK) return null;
        const wK = {};
        for (const iK in KK) {
          const pK = KK[iK];
          wK[iK] = this.createNodeAnimationScript(pK)
        }
        return wK
      }
      createNodeAnimationScript(KK) {
        const {
          timeline: wK
        } = KK, iK = wK.filter((KK => Number.isFinite(KK.timeFraction)));
        return iK.sort(((KK, wK) => KK.timeFraction - wK.timeFraction)), {
          rotation: this.createTimelineFromKeyframes(iK, "rotation", vK),
          position: this.createTimelineFromKeyframes(iK, "position", jK),
          scale: this.createTimelineFromKeyframes(iK, "scale", jK, RK)
        }
      }
      createTimelineFromKeyframes(KK, wK, iK) {
        let pK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : KK => KK;
        const aK = [];
        for (const QK of KK) {
          const KK = QK[wK];
          if (KK) {
            const wK = this.createAnimationFrameWithoutPrecomputes(QK.timeFraction, KK, pK);
            WK(wK) && aK.push(wK)
          }
        }
        const AK = [];
        for (let QK = 0; QK < aK.length; QK++) {
          var XK, VK, rK;
          const KK = aK[QK],
            wK = null !== (XK = aK[QK - 1]) && void 0 !== XK ? XK : KK,
            pK = null !== (VK = aK[QK + 1]) && void 0 !== VK ? VK : KK,
            WK = null !== (rK = aK[QK + 2]) && void 0 !== rK ? rK : pK;
          AK.push({
            ...KK,
            ...iK(wK.post, wK.timeFraction, KK.post, KK.timeFraction, pK.pre, pK.timeFraction, WK.pre, WK.timeFraction)
          })
        }
        return AK
      }
      createAnimationFrameWithoutPrecomputes(KK, wK, iK) {
        let pK, aK, AK = null;
        var XK;
        if ("object" === typeof wK && "point" in wK) AK = null !== (XK = wK.ep) && void 0 !== XK ? XK : null, pK = wK.point, aK = wK.point;
        else if ("object" === typeof wK && "pre" in wK) {
          var VK;
          AK = null !== (VK = wK.ep) && void 0 !== VK ? VK : null, pK = wK.pre, aK = wK.post
        } else pK = wK, aK = wK;
        return {
          timeFraction: KK,
          ep: this.createLerpMode(AK),
          pre: iK(pK),
          post: iK(aK)
        }
      }
      createLerpMode(KK) {
        return null === KK ? pK.Linear : rK.LERP_MODE_SCHEMA_MAPPING[KK]
      }
    }
    rK.LERP_MODE_SCHEMA_MAPPING = {
      linear: pK.Linear,
      "catmull-rom-spline": pK.CatmullRomSpline
    };
    class QK {
      constructor(KK) {
        this.animationSchema = KK
      }
      createAnimationScript() {
        const {
          animation_length: KK,
          loop: wK,
          bones: iK
        } = this.animationSchema;
        return {
          Jp: Math.round(1e3 * KK),
          Mp: this.createLoopMode(null !== wK && void 0 !== wK && wK),
          Op: this.createNodeSkeletonAnimationScript(null !== iK && void 0 !== iK ? iK : null)
        }
      }
      createLoopMode(KK) {
        switch (KK) {
          case !1:
            return aK.NoLoop;
          case !0:
            return aK.LoopOnLastFrame;
          case "hold_on_last_frame":
            return aK.HoldOnLastFrame
        }
        throw new Error(`Invalid Blockbench loop mode schema: ${KK}`)
      }
      createNodeSkeletonAnimationScript(KK) {
        if (null === KK) return null;
        const wK = {};
        for (const iK in KK) {
          const pK = KK[iK];
          wK[iK] = this.createNodeAnimationScript(pK)
        }
        return wK
      }
      createNodeAnimationScript(KK) {
        const {
          rotation: wK,
          position: iK,
          scale: pK
        } = KK;
        return {
          rotation: this.createAnimationTimeline(null !== wK && void 0 !== wK ? wK : null, PK, vK, !0),
          position: this.createAnimationTimeline(null !== iK && void 0 !== iK ? iK : null, YK, jK, !1),
          scale: this.createAnimationTimeline(null !== pK && void 0 !== pK ? pK : null, tK, jK, !1)
        }
      }
      createAnimationTimeline(KK, wK, iK, pK) {
        if (null === KK) return [];
        (Array.isArray(KK) || "number" === typeof KK) && (KK = {
          "0.0": KK
        });
        const aK = Object.entries(KK).map((KK => {
          let [iK, pK] = KK;
          const aK = Number(iK) / this.animationSchema.animation_length;
          return this.createAnimationFrameWithoutPrecomputes(aK, pK, wK)
        })).filter(WK);
        aK.sort(((KK, wK) => KK.timeFraction - wK.timeFraction)), pK && function(KK) {
          for (let wK = 1; wK < KK.length; wK++) {
            const iK = KK[wK - 1].post,
              pK = KK[wK],
              aK = qK(pK.pre),
              AK = qK(pK.post),
              XK = IK(iK, pK.pre);
            IK(iK, aK) < XK && (KK[wK] = {
              ...pK,
              pre: aK,
              post: AK
            })
          }
        }(aK);
        const AK = [];
        for (let QK = 0; QK < aK.length; QK++) {
          var XK, VK, rK;
          const KK = aK[QK],
            wK = null !== (XK = aK[QK - 1]) && void 0 !== XK ? XK : KK,
            pK = null !== (VK = aK[QK + 1]) && void 0 !== VK ? VK : KK,
            WK = null !== (rK = aK[QK + 2]) && void 0 !== rK ? rK : pK;
          AK.push({
            ...KK,
            ...iK(wK.post, wK.timeFraction, KK.post, KK.timeFraction, pK.pre, pK.timeFraction, WK.pre, WK.timeFraction)
          })
        }
        return AK
      }
      createAnimationFrameWithoutPrecomputes(KK, wK, iK) {
        let pK, aK, AK = null;
        if ("object" === typeof wK && "post" in wK) {
          var XK;
          AK = null !== (XK = wK.lerp_mode) && void 0 !== XK ? XK : null, aK = iK(wK.post), pK = void 0 !== wK.pre ? iK(wK.pre) : aK
        } else {
          const KK = iK(wK);
          aK = KK, pK = KK
        }
        return {
          timeFraction: KK,
          ep: this.createLerpMode(AK),
          pre: pK,
          post: aK
        }
      }
      createLerpMode(KK) {
        return null === KK ? pK.Linear : QK.LERP_MODE_SCHEMA_MAPPING[KK]
      }
    }

    function WK(KK) {
      return Number.isFinite(KK.timeFraction) && UK(KK.pre) && UK(KK.post)
    }

    function UK(KK) {
      return Number.isFinite(KK[0]) && Number.isFinite(KK[1]) && Number.isFinite(KK[2])
    }

    function vK(KK, wK, iK, pK, aK, AK, XK, VK) {
      const rK = AK - wK,
        QK = AK - pK,
        WK = VK - pK,
        UK = [null, null, null];
      for (let vK = 0; vK < UK.length; vK++) UK[vK] = sK(KK[vK], iK[vK], aK[vK], XK[vK], rK, WK);
      return {
        Fp: QK,
        Zp: UK
      }
    }

    function sK(KK, wK, iK, pK, aK, XK) {
      return {
        yp: AK.b.computeShortestRotation(KK, iK) / aK,
        zp: AK.b.computeShortestRotation(wK, pK) / XK,
        delta: AK.b.computeShortestRotation(wK, iK)
      }
    }

    function jK(KK, wK, iK, pK, aK, AK, XK, VK) {
      const rK = AK - wK,
        QK = AK - pK,
        WK = VK - pK,
        UK = [null, null, null];
      for (let vK = 0; vK < UK.length; vK++) UK[vK] = {
        yp: (aK[vK] - KK[vK]) / rK,
        zp: (XK[vK] - iK[vK]) / WK,
        delta: aK[vK] - iK[vK]
      };
      return {
        Fp: QK,
        Zp: UK
      }
    }

    function tK(KK) {
      return RK("number" === typeof KK ? [KK, KK, KK] : KK)
    }

    function RK(KK) {
      return [cK(KK[0]), cK(KK[1]), cK(KK[2])]
    }

    function cK(KK) {
      return Number.isFinite(KK) ? Math.min(16, Math.max(-16, KK)) : KK
    }

    function PK(KK) {
      const [wK, iK, pK] = KK, aK = -(0, XK.g)(wK), VK = -(0, XK.g)(iK), rK = (0, XK.g)(pK), QK = AK.b.quaternionFromEulerZYX(aK, VK, rK);
      return AK.b.eulerYXZFromQuaternion(QK)
    }
    QK.LERP_MODE_SCHEMA_MAPPING = {
      linear: pK.Linear,
      catmullrom: pK.CatmullRomSpline
    };
    const uK = 1 / 16;

    function YK(KK) {
      return [-KK[0] * uK, KK[1] * uK, KK[2] * uK]
    }

    function qK(KK) {
      const [wK, iK, pK] = KK;
      return [wK >= 0 ? Math.PI - wK : -Math.PI - wK, gK(iK + Math.PI), gK(pK + Math.PI)]
    }

    function gK(KK) {
      return AK.b.mod(KK + Math.PI, 2 * Math.PI) - Math.PI
    }

    function IK(KK, wK) {
      return Math.abs(AK.b.computeShortestRotation(KK[0], wK[0])) + Math.abs(AK.b.computeShortestRotation(KK[1], wK[1])) + Math.abs(AK.b.computeShortestRotation(KK[2], wK[2]))
    }
    const LK = new rK
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);