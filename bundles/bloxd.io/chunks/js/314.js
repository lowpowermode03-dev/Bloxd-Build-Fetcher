export const id = 314;
export const ids = [314];
export const modules = {
  41649: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => OE,
      f: () => pE
    });
    const uE = new WeakMap;

    function OE(EE, mE) {
      return uE.set(EE, mE), EE
    }

    function pE(EE) {
      var mE;
      return null !== (mE = uE.get(EE)) && void 0 !== mE ? mE : null
    }
  },
  41651: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => UE
    });
    let uE = function(EE) {
        return EE[EE.Linear = 0] = "Linear", EE[EE.CatmullRomSpline = 1] = "CatmullRomSpline", EE
      }({}),
      OE = function(EE) {
        return EE[EE.NoLoop = 0] = "NoLoop", EE[EE.LoopOnLastFrame = 1] = "LoopOnLastFrame", EE[EE.HoldOnLastFrame = 2] = "HoldOnLastFrame", EE
      }({});
    var pE = XE(460),
      lE = XE(2595);

    function UE(EE) {
      if ("rO" in EE) return hE.createAnimationScript(EE);
      return new qE(EE).createAnimationScript()
    }
    class DE {
      createAnimationScript(EE) {
        const {
          rO: mE,
          loop: XE,
          dO: uE
        } = EE;
        return {
          rO: Math.round(mE),
          ZO: this.createLoopMode(null !== XE && void 0 !== XE && XE),
          dO: this.createNodeSkeletonAnimationScript(null !== uE && void 0 !== uE ? uE : null)
        }
      }
      createLoopMode(EE) {
        switch (EE) {
          case !1:
            return OE.NoLoop;
          case !0:
            return OE.LoopOnLastFrame;
          case "hold-on-last-frame":
            return OE.HoldOnLastFrame
        }
        throw new Error(`Invalid loop mode schema: ${EE}`)
      }
      createNodeSkeletonAnimationScript(EE) {
        if (null === EE) return null;
        const mE = {};
        for (const XE in EE) {
          const uE = EE[XE];
          mE[XE] = this.createNodeAnimationScript(uE)
        }
        return mE
      }
      createNodeAnimationScript(EE) {
        const {
          timeline: mE
        } = EE, XE = mE.filter((EE => Number.isFinite(EE.timeFraction)));
        return XE.sort(((EE, mE) => EE.timeFraction - mE.timeFraction)), {
          rotation: this.createTimelineFromKeyframes(XE, "rotation", cE),
          position: this.createTimelineFromKeyframes(XE, "position", ME),
          scale: this.createTimelineFromKeyframes(XE, "scale", ME, AE)
        }
      }
      createTimelineFromKeyframes(EE, mE, XE) {
        let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : EE => EE;
        const OE = [];
        for (const qE of EE) {
          const EE = qE[mE];
          if (EE) {
            const mE = this.createAnimationFrameWithoutPrecomputes(qE.timeFraction, EE, uE);
            CE(mE) && OE.push(mE)
          }
        }
        const pE = [];
        for (let qE = 0; qE < OE.length; qE++) {
          var lE, UE, DE;
          const EE = OE[qE],
            mE = null !== (lE = OE[qE - 1]) && void 0 !== lE ? lE : EE,
            uE = null !== (UE = OE[qE + 1]) && void 0 !== UE ? UE : EE,
            CE = null !== (DE = OE[qE + 2]) && void 0 !== DE ? DE : uE;
          pE.push({
            ...EE,
            ...XE(mE.post, mE.timeFraction, EE.post, EE.timeFraction, uE.pre, uE.timeFraction, CE.pre, CE.timeFraction)
          })
        }
        return pE
      }
      createAnimationFrameWithoutPrecomputes(EE, mE, XE) {
        let uE, OE, pE = null;
        var lE;
        if ("object" === typeof mE && "point" in mE) pE = null !== (lE = mE.Ep) && void 0 !== lE ? lE : null, uE = mE.point, OE = mE.point;
        else if ("object" === typeof mE && "pre" in mE) {
          var UE;
          pE = null !== (UE = mE.Ep) && void 0 !== UE ? UE : null, uE = mE.pre, OE = mE.post
        } else uE = mE, OE = mE;
        return {
          timeFraction: EE,
          Ep: this.createLerpMode(pE),
          pre: XE(uE),
          post: XE(OE)
        }
      }
      createLerpMode(EE) {
        return null === EE ? uE.Linear : DE.LERP_MODE_SCHEMA_MAPPING[EE]
      }
    }
    DE.LERP_MODE_SCHEMA_MAPPING = {
      linear: uE.Linear,
      "catmull-rom-spline": uE.CatmullRomSpline
    };
    class qE {
      constructor(EE) {
        this.animationSchema = EE
      }
      createAnimationScript() {
        const {
          animation_length: EE,
          loop: mE,
          bones: XE
        } = this.animationSchema;
        return {
          rO: Math.round(1e3 * EE),
          ZO: this.createLoopMode(null !== mE && void 0 !== mE && mE),
          dO: this.createNodeSkeletonAnimationScript(null !== XE && void 0 !== XE ? XE : null)
        }
      }
      createLoopMode(EE) {
        switch (EE) {
          case !1:
            return OE.NoLoop;
          case !0:
            return OE.LoopOnLastFrame;
          case "hold_on_last_frame":
            return OE.HoldOnLastFrame
        }
        throw new Error(`Invalid Blockbench loop mode schema: ${EE}`)
      }
      createNodeSkeletonAnimationScript(EE) {
        if (null === EE) return null;
        const mE = {};
        for (const XE in EE) {
          const uE = EE[XE];
          mE[XE] = this.createNodeAnimationScript(uE)
        }
        return mE
      }
      createNodeAnimationScript(EE) {
        const {
          rotation: mE,
          position: XE,
          scale: uE
        } = EE;
        return {
          rotation: this.createAnimationTimeline(null !== mE && void 0 !== mE ? mE : null, oE, cE, !0),
          position: this.createAnimationTimeline(null !== XE && void 0 !== XE ? XE : null, TE, ME, !1),
          scale: this.createAnimationTimeline(null !== uE && void 0 !== uE ? uE : null, eE, ME, !1)
        }
      }
      createAnimationTimeline(EE, mE, XE, uE) {
        if (null === EE) return [];
        (Array.isArray(EE) || "number" === typeof EE) && (EE = {
          "0.0": EE
        });
        const OE = Object.entries(EE).map((EE => {
          let [XE, uE] = EE;
          const OE = Number(XE) / this.animationSchema.animation_length;
          return this.createAnimationFrameWithoutPrecomputes(OE, uE, mE)
        })).filter(CE);
        OE.sort(((EE, mE) => EE.timeFraction - mE.timeFraction)), uE && function(EE) {
          for (let mE = 1; mE < EE.length; mE++) {
            const XE = EE[mE - 1].post,
              uE = EE[mE],
              OE = yE(uE.pre),
              pE = yE(uE.post),
              lE = HE(XE, uE.pre);
            HE(XE, OE) < lE && (EE[mE] = {
              ...uE,
              pre: OE,
              post: pE
            })
          }
        }(OE);
        const pE = [];
        for (let qE = 0; qE < OE.length; qE++) {
          var lE, UE, DE;
          const EE = OE[qE],
            mE = null !== (lE = OE[qE - 1]) && void 0 !== lE ? lE : EE,
            uE = null !== (UE = OE[qE + 1]) && void 0 !== UE ? UE : EE,
            CE = null !== (DE = OE[qE + 2]) && void 0 !== DE ? DE : uE;
          pE.push({
            ...EE,
            ...XE(mE.post, mE.timeFraction, EE.post, EE.timeFraction, uE.pre, uE.timeFraction, CE.pre, CE.timeFraction)
          })
        }
        return pE
      }
      createAnimationFrameWithoutPrecomputes(EE, mE, XE) {
        let uE, OE, pE = null;
        if ("object" === typeof mE && "post" in mE) {
          var lE;
          pE = null !== (lE = mE.lerp_mode) && void 0 !== lE ? lE : null, OE = XE(mE.post), uE = void 0 !== mE.pre ? XE(mE.pre) : OE
        } else {
          const EE = XE(mE);
          OE = EE, uE = EE
        }
        return {
          timeFraction: EE,
          Ep: this.createLerpMode(pE),
          pre: uE,
          post: OE
        }
      }
      createLerpMode(EE) {
        return null === EE ? uE.Linear : qE.LERP_MODE_SCHEMA_MAPPING[EE]
      }
    }

    function CE(EE) {
      return Number.isFinite(EE.timeFraction) && IE(EE.pre) && IE(EE.post)
    }

    function IE(EE) {
      return Number.isFinite(EE[0]) && Number.isFinite(EE[1]) && Number.isFinite(EE[2])
    }

    function cE(EE, mE, XE, uE, OE, pE, lE, UE) {
      const DE = pE - mE,
        qE = pE - uE,
        CE = UE - uE,
        IE = [null, null, null];
      for (let cE = 0; cE < IE.length; cE++) IE[cE] = LE(EE[cE], XE[cE], OE[cE], lE[cE], DE, CE);
      return {
        mp: qE,
        Xp: IE
      }
    }

    function LE(EE, mE, XE, uE, OE, lE) {
      return {
        pp: pE.c.computeShortestRotation(EE, XE) / OE,
        lp: pE.c.computeShortestRotation(mE, uE) / lE,
        delta: pE.c.computeShortestRotation(mE, XE)
      }
    }

    function ME(EE, mE, XE, uE, OE, pE, lE, UE) {
      const DE = pE - mE,
        qE = pE - uE,
        CE = UE - uE,
        IE = [null, null, null];
      for (let cE = 0; cE < IE.length; cE++) IE[cE] = {
        pp: (OE[cE] - EE[cE]) / DE,
        lp: (lE[cE] - XE[cE]) / CE,
        delta: OE[cE] - XE[cE]
      };
      return {
        mp: qE,
        Xp: IE
      }
    }

    function eE(EE) {
      return AE("number" === typeof EE ? [EE, EE, EE] : EE)
    }

    function AE(EE) {
      return [PE(EE[0]), PE(EE[1]), PE(EE[2])]
    }

    function PE(EE) {
      return Number.isFinite(EE) ? Math.min(16, Math.max(-16, EE)) : EE
    }

    function oE(EE) {
      const [mE, XE, uE] = EE, OE = -(0, lE.k)(mE), UE = -(0, lE.k)(XE), DE = (0, lE.k)(uE), qE = pE.c.quaternionFromEulerZYX(OE, UE, DE);
      return pE.c.eulerYXZFromQuaternion(qE)
    }
    qE.LERP_MODE_SCHEMA_MAPPING = {
      linear: uE.Linear,
      catmullrom: uE.CatmullRomSpline
    };
    const JE = 1 / 16;

    function TE(EE) {
      return [-EE[0] * JE, EE[1] * JE, EE[2] * JE]
    }

    function yE(EE) {
      const [mE, XE, uE] = EE;
      return [mE >= 0 ? Math.PI - mE : -Math.PI - mE, bE(XE + Math.PI), bE(uE + Math.PI)]
    }

    function bE(EE) {
      return pE.c.mod(EE + Math.PI, 2 * Math.PI) - Math.PI
    }

    function HE(EE, mE) {
      return Math.abs(pE.c.computeShortestRotation(EE[0], mE[0])) + Math.abs(pE.c.computeShortestRotation(EE[1], mE[1])) + Math.abs(pE.c.computeShortestRotation(EE[2], mE[2]))
    }
    const hE = new DE
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);