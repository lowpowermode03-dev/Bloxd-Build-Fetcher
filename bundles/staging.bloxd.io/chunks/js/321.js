export const id = 321;
export const ids = [321];
export const modules = {
  42047: (II, LI, eI) => {
    eI.d(LI, {
      d: () => XI,
      g: () => aI
    });
    const AI = new WeakMap;

    function XI(II, LI) {
      return AI.set(II, LI), II
    }

    function aI(II) {
      var LI;
      return null !== (LI = AI.get(II)) && void 0 !== LI ? LI : null
    }
  },
  42056: (II, LI, eI) => {
    eI.d(LI, {
      e: () => SI
    });
    let AI = function(II) {
        return II[II.Linear = 0] = "Linear", II[II.CatmullRomSpline = 1] = "CatmullRomSpline", II
      }({}),
      XI = function(II) {
        return II[II.NoLoop = 0] = "NoLoop", II[II.LoopOnLastFrame = 1] = "LoopOnLastFrame", II[II.HoldOnLastFrame = 2] = "HoldOnLastFrame", II
      }({});
    var aI = eI(441),
      KI = eI(2487);

    function SI(II) {
      if ("sa" in II) return mI.createAnimationScript(II);
      return new GI(II).createAnimationScript()
    }
    class fI {
      createAnimationScript(II) {
        const {
          sa: LI,
          loop: eI,
          Fa: AI
        } = II;
        return {
          sa: Math.round(LI),
          Wa: this.createLoopMode(null !== eI && void 0 !== eI && eI),
          Fa: this.createNodeSkeletonAnimationScript(null !== AI && void 0 !== AI ? AI : null)
        }
      }
      createLoopMode(II) {
        switch (II) {
          case !1:
            return XI.NoLoop;
          case !0:
            return XI.LoopOnLastFrame;
          case "hold-on-last-frame":
            return XI.HoldOnLastFrame
        }
        throw new Error(`Invalid loop mode schema: ${II}`)
      }
      createNodeSkeletonAnimationScript(II) {
        if (null === II) return null;
        const LI = {};
        for (const eI in II) {
          const AI = II[eI];
          LI[eI] = this.createNodeAnimationScript(AI)
        }
        return LI
      }
      createNodeAnimationScript(II) {
        const {
          timeline: LI
        } = II, eI = LI.filter((II => Number.isFinite(II.timeFraction)));
        return eI.sort(((II, LI) => II.timeFraction - LI.timeFraction)), {
          rotation: this.createTimelineFromKeyframes(eI, "rotation", TI),
          position: this.createTimelineFromKeyframes(eI, "position", vI),
          scale: this.createTimelineFromKeyframes(eI, "scale", vI, JI)
        }
      }
      createTimelineFromKeyframes(II, LI, eI) {
        let AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : II => II;
        const XI = [];
        for (const GI of II) {
          const II = GI[LI];
          if (II) {
            const LI = this.createAnimationFrameWithoutPrecomputes(GI.timeFraction, II, AI);
            uI(LI) && XI.push(LI)
          }
        }
        const aI = [];
        for (let GI = 0; GI < XI.length; GI++) {
          var KI, SI, fI;
          const II = XI[GI],
            LI = null !== (KI = XI[GI - 1]) && void 0 !== KI ? KI : II,
            AI = null !== (SI = XI[GI + 1]) && void 0 !== SI ? SI : II,
            uI = null !== (fI = XI[GI + 2]) && void 0 !== fI ? fI : AI;
          aI.push({
            ...II,
            ...eI(LI.post, LI.timeFraction, II.post, II.timeFraction, AI.pre, AI.timeFraction, uI.pre, uI.timeFraction)
          })
        }
        return aI
      }
      createAnimationFrameWithoutPrecomputes(II, LI, eI) {
        let AI, XI, aI = null;
        var KI;
        if ("object" === typeof LI && "point" in LI) aI = null !== (KI = LI.Da) && void 0 !== KI ? KI : null, AI = LI.point, XI = LI.point;
        else if ("object" === typeof LI && "pre" in LI) {
          var SI;
          aI = null !== (SI = LI.Da) && void 0 !== SI ? SI : null, AI = LI.pre, XI = LI.post
        } else AI = LI, XI = LI;
        return {
          timeFraction: II,
          Da: this.createLerpMode(aI),
          pre: eI(AI),
          post: eI(XI)
        }
      }
      createLerpMode(II) {
        return null === II ? AI.Linear : fI.LERP_MODE_SCHEMA_MAPPING[II]
      }
    }
    fI.LERP_MODE_SCHEMA_MAPPING = {
      linear: AI.Linear,
      "catmull-rom-spline": AI.CatmullRomSpline
    };
    class GI {
      constructor(II) {
        this.animationSchema = II
      }
      createAnimationScript() {
        const {
          animation_length: II,
          loop: LI,
          bones: eI
        } = this.animationSchema;
        return {
          sa: Math.round(1e3 * II),
          Wa: this.createLoopMode(null !== LI && void 0 !== LI && LI),
          Fa: this.createNodeSkeletonAnimationScript(null !== eI && void 0 !== eI ? eI : null)
        }
      }
      createLoopMode(II) {
        switch (II) {
          case !1:
            return XI.NoLoop;
          case !0:
            return XI.LoopOnLastFrame;
          case "hold_on_last_frame":
            return XI.HoldOnLastFrame
        }
        throw new Error(`Invalid Blockbench loop mode schema: ${II}`)
      }
      createNodeSkeletonAnimationScript(II) {
        if (null === II) return null;
        const LI = {};
        for (const eI in II) {
          const AI = II[eI];
          LI[eI] = this.createNodeAnimationScript(AI)
        }
        return LI
      }
      createNodeAnimationScript(II) {
        const {
          rotation: LI,
          position: eI,
          scale: AI
        } = II;
        return {
          rotation: this.createAnimationTimeline(null !== LI && void 0 !== LI ? LI : null, hI, TI, !0),
          position: this.createAnimationTimeline(null !== eI && void 0 !== eI ? eI : null, zI, vI, !1),
          scale: this.createAnimationTimeline(null !== AI && void 0 !== AI ? AI : null, cI, vI, !1)
        }
      }
      createAnimationTimeline(II, LI, eI, AI) {
        if (null === II) return [];
        (Array.isArray(II) || "number" === typeof II) && (II = {
          "0.0": II
        });
        const XI = Object.entries(II).map((II => {
          let [eI, AI] = II;
          const XI = Number(eI) / this.animationSchema.animation_length;
          return this.createAnimationFrameWithoutPrecomputes(XI, AI, LI)
        })).filter(uI);
        XI.sort(((II, LI) => II.timeFraction - LI.timeFraction)), AI && function(II) {
          for (let LI = 1; LI < II.length; LI++) {
            const eI = II[LI - 1].post,
              AI = II[LI],
              XI = dI(AI.pre),
              aI = dI(AI.post),
              KI = wI(eI, AI.pre);
            wI(eI, XI) < KI && (II[LI] = {
              ...AI,
              pre: XI,
              post: aI
            })
          }
        }(XI);
        const aI = [];
        for (let GI = 0; GI < XI.length; GI++) {
          var KI, SI, fI;
          const II = XI[GI],
            LI = null !== (KI = XI[GI - 1]) && void 0 !== KI ? KI : II,
            AI = null !== (SI = XI[GI + 1]) && void 0 !== SI ? SI : II,
            uI = null !== (fI = XI[GI + 2]) && void 0 !== fI ? fI : AI;
          aI.push({
            ...II,
            ...eI(LI.post, LI.timeFraction, II.post, II.timeFraction, AI.pre, AI.timeFraction, uI.pre, uI.timeFraction)
          })
        }
        return aI
      }
      createAnimationFrameWithoutPrecomputes(II, LI, eI) {
        let AI, XI, aI = null;
        if ("object" === typeof LI && "post" in LI) {
          var KI;
          aI = null !== (KI = LI.lerp_mode) && void 0 !== KI ? KI : null, XI = eI(LI.post), AI = void 0 !== LI.pre ? eI(LI.pre) : XI
        } else {
          const II = eI(LI);
          XI = II, AI = II
        }
        return {
          timeFraction: II,
          Da: this.createLerpMode(aI),
          pre: AI,
          post: XI
        }
      }
      createLerpMode(II) {
        return null === II ? AI.Linear : GI.LERP_MODE_SCHEMA_MAPPING[II]
      }
    }

    function uI(II) {
      return Number.isFinite(II.timeFraction) && yI(II.pre) && yI(II.post)
    }

    function yI(II) {
      return Number.isFinite(II[0]) && Number.isFinite(II[1]) && Number.isFinite(II[2])
    }

    function TI(II, LI, eI, AI, XI, aI, KI, SI) {
      const fI = aI - LI,
        GI = aI - AI,
        uI = SI - AI,
        yI = [null, null, null];
      for (let TI = 0; TI < yI.length; TI++) yI[TI] = HI(II[TI], eI[TI], XI[TI], KI[TI], fI, uI);
      return {
        Oa: GI,
        Ma: yI
      }
    }

    function HI(II, LI, eI, AI, XI, KI) {
      return {
        ja: aI.d.computeShortestRotation(II, eI) / XI,
        Qa: aI.d.computeShortestRotation(LI, AI) / KI,
        delta: aI.d.computeShortestRotation(LI, eI)
      }
    }

    function vI(II, LI, eI, AI, XI, aI, KI, SI) {
      const fI = aI - LI,
        GI = aI - AI,
        uI = SI - AI,
        yI = [null, null, null];
      for (let TI = 0; TI < yI.length; TI++) yI[TI] = {
        ja: (XI[TI] - II[TI]) / fI,
        Qa: (KI[TI] - eI[TI]) / uI,
        delta: XI[TI] - eI[TI]
      };
      return {
        Oa: GI,
        Ma: yI
      }
    }

    function cI(II) {
      return JI("number" === typeof II ? [II, II, II] : II)
    }

    function JI(II) {
      return [BI(II[0]), BI(II[1]), BI(II[2])]
    }

    function BI(II) {
      return Number.isFinite(II) ? Math.min(16, Math.max(-16, II)) : II
    }

    function hI(II) {
      const [LI, eI, AI] = II, XI = -(0, KI.f)(LI), SI = -(0, KI.f)(eI), fI = (0, KI.f)(AI), GI = aI.d.quaternionFromEulerZYX(XI, SI, fI);
      return aI.d.eulerYXZFromQuaternion(GI)
    }
    GI.LERP_MODE_SCHEMA_MAPPING = {
      linear: AI.Linear,
      catmullrom: AI.CatmullRomSpline
    };
    const pI = 1 / 16;

    function zI(II) {
      return [-II[0] * pI, II[1] * pI, II[2] * pI]
    }

    function dI(II) {
      const [LI, eI, AI] = II;
      return [LI >= 0 ? Math.PI - LI : -Math.PI - LI, CI(eI + Math.PI), CI(AI + Math.PI)]
    }

    function CI(II) {
      return aI.d.mod(II + Math.PI, 2 * Math.PI) - Math.PI
    }

    function wI(II, LI) {
      return Math.abs(aI.d.computeShortestRotation(II[0], LI[0])) + Math.abs(aI.d.computeShortestRotation(II[1], LI[1])) + Math.abs(aI.d.computeShortestRotation(II[2], LI[2]))
    }
    const mI = new fI
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);