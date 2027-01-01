export const id = 330;
export const ids = [330];
export const modules = {
  42922: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => wC,
      g: () => cC
    });
    const IC = new WeakMap;

    function wC(CC, FC) {
      return IC.set(CC, FC), CC
    }

    function cC(CC) {
      var FC;
      return null !== (FC = IC.get(CC)) && void 0 !== FC ? FC : null
    }
  },
  42926: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => yC
    });
    let IC = function(CC) {
        return CC[CC.Linear = 0] = "Linear", CC[CC.CatmullRomSpline = 1] = "CatmullRomSpline", CC
      }({}),
      wC = function(CC) {
        return CC[CC.NoLoop = 0] = "NoLoop", CC[CC.LoopOnLastFrame = 1] = "LoopOnLastFrame", CC[CC.HoldOnLastFrame = 2] = "HoldOnLastFrame", CC
      }({});
    var cC = zC(169),
      gC = zC(2707);

    function yC(CC) {
      if ("Gw" in CC) return HC.createAnimationScript(CC);
      return new GC(CC).createAnimationScript()
    }
    class kC {
      createAnimationScript(CC) {
        const {
          Gw: FC,
          loop: zC,
          nw: IC
        } = CC;
        return {
          Gw: Math.round(FC),
          pw: this.createLoopMode(null !== zC && void 0 !== zC && zC),
          nw: this.createNodeSkeletonAnimationScript(null !== IC && void 0 !== IC ? IC : null)
        }
      }
      createLoopMode(CC) {
        switch (CC) {
          case !1:
            return wC.NoLoop;
          case !0:
            return wC.LoopOnLastFrame;
          case "hold-on-last-frame":
            return wC.HoldOnLastFrame
        }
        throw new Error(`Invalid loop mode schema: ${CC}`)
      }
      createNodeSkeletonAnimationScript(CC) {
        if (null === CC) return null;
        const FC = {};
        for (const zC in CC) {
          const IC = CC[zC];
          FC[zC] = this.createNodeAnimationScript(IC)
        }
        return FC
      }
      createNodeAnimationScript(CC) {
        const {
          timeline: FC
        } = CC, zC = FC.filter((CC => Number.isFinite(CC.timeFraction)));
        return zC.sort(((CC, FC) => CC.timeFraction - FC.timeFraction)), {
          rotation: this.createTimelineFromKeyframes(zC, "rotation", nC),
          position: this.createTimelineFromKeyframes(zC, "position", NC),
          scale: this.createTimelineFromKeyframes(zC, "scale", NC, tC)
        }
      }
      createTimelineFromKeyframes(CC, FC, zC) {
        let IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : CC => CC;
        const wC = [];
        for (const GC of CC) {
          const CC = GC[FC];
          if (CC) {
            const FC = this.createAnimationFrameWithoutPrecomputes(GC.timeFraction, CC, IC);
            vC(FC) && wC.push(FC)
          }
        }
        const cC = [];
        for (let GC = 0; GC < wC.length; GC++) {
          var gC, yC, kC;
          const CC = wC[GC],
            FC = null !== (gC = wC[GC - 1]) && void 0 !== gC ? gC : CC,
            IC = null !== (yC = wC[GC + 1]) && void 0 !== yC ? yC : CC,
            vC = null !== (kC = wC[GC + 2]) && void 0 !== kC ? kC : IC;
          cC.push({
            ...CC,
            ...zC(FC.post, FC.timeFraction, CC.post, CC.timeFraction, IC.pre, IC.timeFraction, vC.pre, vC.timeFraction)
          })
        }
        return cC
      }
      createAnimationFrameWithoutPrecomputes(CC, FC, zC) {
        let IC, wC, cC = null;
        var gC;
        if ("object" === typeof FC && "point" in FC) cC = null !== (gC = FC.iw) && void 0 !== gC ? gC : null, IC = FC.point, wC = FC.point;
        else if ("object" === typeof FC && "pre" in FC) {
          var yC;
          cC = null !== (yC = FC.iw) && void 0 !== yC ? yC : null, IC = FC.pre, wC = FC.post
        } else IC = FC, wC = FC;
        return {
          timeFraction: CC,
          iw: this.createLerpMode(cC),
          pre: zC(IC),
          post: zC(wC)
        }
      }
      createLerpMode(CC) {
        return null === CC ? IC.Linear : kC.LERP_MODE_SCHEMA_MAPPING[CC]
      }
    }
    kC.LERP_MODE_SCHEMA_MAPPING = {
      linear: IC.Linear,
      "catmull-rom-spline": IC.CatmullRomSpline
    };
    class GC {
      constructor(CC) {
        this.animationSchema = CC
      }
      createAnimationScript() {
        const {
          animation_length: CC,
          loop: FC,
          bones: zC
        } = this.animationSchema;
        return {
          Gw: Math.round(1e3 * CC),
          pw: this.createLoopMode(null !== FC && void 0 !== FC && FC),
          nw: this.createNodeSkeletonAnimationScript(null !== zC && void 0 !== zC ? zC : null)
        }
      }
      createLoopMode(CC) {
        switch (CC) {
          case !1:
            return wC.NoLoop;
          case !0:
            return wC.LoopOnLastFrame;
          case "hold_on_last_frame":
            return wC.HoldOnLastFrame
        }
        throw new Error(`Invalid Blockbench loop mode schema: ${CC}`)
      }
      createNodeSkeletonAnimationScript(CC) {
        if (null === CC) return null;
        const FC = {};
        for (const zC in CC) {
          const IC = CC[zC];
          FC[zC] = this.createNodeAnimationScript(IC)
        }
        return FC
      }
      createNodeAnimationScript(CC) {
        const {
          rotation: FC,
          position: zC,
          scale: IC
        } = CC;
        return {
          rotation: this.createAnimationTimeline(null !== FC && void 0 !== FC ? FC : null, fC, nC, !0),
          position: this.createAnimationTimeline(null !== zC && void 0 !== zC ? zC : null, SC, NC, !1),
          scale: this.createAnimationTimeline(null !== IC && void 0 !== IC ? IC : null, iC, NC, !1)
        }
      }
      createAnimationTimeline(CC, FC, zC, IC) {
        if (null === CC) return [];
        (Array.isArray(CC) || "number" === typeof CC) && (CC = {
          "0.0": CC
        });
        const wC = Object.entries(CC).map((CC => {
          let [zC, IC] = CC;
          const wC = Number(zC) / this.animationSchema.animation_length;
          return this.createAnimationFrameWithoutPrecomputes(wC, IC, FC)
        })).filter(vC);
        wC.sort(((CC, FC) => CC.timeFraction - FC.timeFraction)), IC && PC(wC);
        const cC = [];
        for (let GC = 0; GC < wC.length; GC++) {
          var gC, yC, kC;
          const CC = wC[GC],
            FC = null !== (gC = wC[GC - 1]) && void 0 !== gC ? gC : CC,
            IC = null !== (yC = wC[GC + 1]) && void 0 !== yC ? yC : CC,
            vC = null !== (kC = wC[GC + 2]) && void 0 !== kC ? kC : IC;
          cC.push({
            ...CC,
            ...zC(FC.post, FC.timeFraction, CC.post, CC.timeFraction, IC.pre, IC.timeFraction, vC.pre, vC.timeFraction)
          })
        }
        return cC
      }
      createAnimationFrameWithoutPrecomputes(CC, FC, zC) {
        let IC, wC, cC = null;
        if ("object" === typeof FC && "post" in FC) {
          var gC;
          cC = null !== (gC = FC.lerp_mode) && void 0 !== gC ? gC : null, wC = zC(FC.post), IC = void 0 !== FC.pre ? zC(FC.pre) : wC
        } else {
          const CC = zC(FC);
          wC = CC, IC = CC
        }
        return {
          timeFraction: CC,
          iw: this.createLerpMode(cC),
          pre: IC,
          post: wC
        }
      }
      createLerpMode(CC) {
        return null === CC ? IC.Linear : GC.LERP_MODE_SCHEMA_MAPPING[CC]
      }
    }

    function vC(CC) {
      return Number.isFinite(CC.timeFraction) && pC(CC.pre) && pC(CC.post)
    }

    function pC(CC) {
      return Number.isFinite(CC[0]) && Number.isFinite(CC[1]) && Number.isFinite(CC[2])
    }

    function nC(CC, FC, zC, IC, wC, cC, gC, yC) {
      const kC = cC - FC,
        GC = cC - IC,
        vC = yC - IC,
        pC = [null, null, null];
      for (let nC = 0; nC < pC.length; nC++) pC[nC] = MC(CC[nC], zC[nC], wC[nC], gC[nC], kC, vC);
      return {
        tw: GC,
        Jw: pC
      }
    }

    function MC(CC, FC, zC, IC, wC, gC) {
      return {
        Uw: cC.e.computeShortestRotation(CC, zC) / wC,
        Sw: cC.e.computeShortestRotation(FC, IC) / gC,
        delta: cC.e.computeShortestRotation(FC, zC)
      }
    }

    function NC(CC, FC, zC, IC, wC, cC, gC, yC) {
      const kC = cC - FC,
        GC = cC - IC,
        vC = yC - IC,
        pC = [null, null, null];
      for (let nC = 0; nC < pC.length; nC++) pC[nC] = {
        Uw: (wC[nC] - CC[nC]) / kC,
        Sw: (gC[nC] - zC[nC]) / vC,
        delta: wC[nC] - zC[nC]
      };
      return {
        tw: GC,
        Jw: pC
      }
    }

    function iC(CC) {
      return tC("number" === typeof CC ? [CC, CC, CC] : CC)
    }

    function tC(CC) {
      return [JC(CC[0]), JC(CC[1]), JC(CC[2])]
    }

    function JC(CC) {
      return Number.isFinite(CC) ? Math.min(16, Math.max(-16, CC)) : CC
    }

    function fC(CC) {
      const [FC, zC, IC] = CC, wC = -(0, gC.g)(FC), yC = -(0, gC.g)(zC), kC = (0, gC.g)(IC), GC = cC.e.quaternionFromEulerZYX(wC, yC, kC);
      return cC.e.eulerYXZFromQuaternion(GC)
    }
    GC.LERP_MODE_SCHEMA_MAPPING = {
      linear: IC.Linear,
      catmullrom: IC.CatmullRomSpline
    };
    const UC = 1 / 16;

    function SC(CC) {
      return [-CC[0] * UC, CC[1] * UC, CC[2] * UC]
    }

    function PC(CC) {
      for (let FC = 1; FC < CC.length; FC++) {
        const zC = CC[FC - 1].post,
          IC = CC[FC],
          wC = WC(IC.pre),
          cC = WC(IC.post),
          gC = aC(zC, IC.pre);
        aC(zC, wC) < gC && (CC[FC] = {
          ...IC,
          pre: wC,
          post: cC
        })
      }
    }

    function WC(CC) {
      const [FC, zC, IC] = CC;
      return [FC >= 0 ? Math.PI - FC : -Math.PI - FC, VC(zC + Math.PI), VC(IC + Math.PI)]
    }

    function VC(CC) {
      return cC.e.mod(CC + Math.PI, 2 * Math.PI) - Math.PI
    }

    function aC(CC, FC) {
      return Math.abs(cC.e.computeShortestRotation(CC[0], FC[0])) + Math.abs(cC.e.computeShortestRotation(CC[1], FC[1])) + Math.abs(cC.e.computeShortestRotation(CC[2], FC[2]))
    }
    const HC = new kC
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);