export const id = 328;
export const ids = [328];
export const modules = {
  42930: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => mD,
      h: () => kD
    });
    const cD = new WeakMap;

    function mD(DD, ED) {
      return cD.set(DD, ED), DD
    }

    function kD(DD) {
      var ED;
      return null !== (ED = cD.get(DD)) && void 0 !== ED ? ED : null
    }
  },
  42934: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => vD
    });
    let cD = function(DD) {
        return DD[DD.Linear = 0] = "Linear", DD[DD.CatmullRomSpline = 1] = "CatmullRomSpline", DD
      }({}),
      mD = function(DD) {
        return DD[DD.NoLoop = 0] = "NoLoop", DD[DD.LoopOnLastFrame = 1] = "LoopOnLastFrame", DD[DD.HoldOnLastFrame = 2] = "HoldOnLastFrame", DD
      }({});
    var kD = aD(148),
      TD = aD(2722);

    function vD(DD) {
      if ("BD" in DD) return PD.createAnimationScript(DD);
      return new sD(DD).createAnimationScript()
    }
    class nD {
      createAnimationScript(DD) {
        const {
          BD: ED,
          loop: aD,
          RD: cD
        } = DD;
        return {
          BD: Math.round(ED),
          JD: this.createLoopMode(null !== aD && void 0 !== aD && aD),
          RD: this.createNodeSkeletonAnimationScript(null !== cD && void 0 !== cD ? cD : null)
        }
      }
      createLoopMode(DD) {
        switch (DD) {
          case !1:
            return mD.NoLoop;
          case !0:
            return mD.LoopOnLastFrame;
          case "hold-on-last-frame":
            return mD.HoldOnLastFrame
        }
        throw new Error(`Invalid loop mode schema: ${DD}`)
      }
      createNodeSkeletonAnimationScript(DD) {
        if (null === DD) return null;
        const ED = {};
        for (const aD in DD) {
          const cD = DD[aD];
          ED[aD] = this.createNodeAnimationScript(cD)
        }
        return ED
      }
      createNodeAnimationScript(DD) {
        const {
          timeline: ED
        } = DD, aD = ED.filter((DD => Number.isFinite(DD.timeFraction)));
        return aD.sort(((DD, ED) => DD.timeFraction - ED.timeFraction)), {
          rotation: this.createTimelineFromKeyframes(aD, "rotation", yD),
          position: this.createTimelineFromKeyframes(aD, "position", CD),
          scale: this.createTimelineFromKeyframes(aD, "scale", CD, jD)
        }
      }
      createTimelineFromKeyframes(DD, ED, aD) {
        let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : DD => DD;
        const mD = [];
        for (const sD of DD) {
          const DD = sD[ED];
          if (DD) {
            const ED = this.createAnimationFrameWithoutPrecomputes(sD.timeFraction, DD, cD);
            ID(ED) && mD.push(ED)
          }
        }
        const kD = [];
        for (let sD = 0; sD < mD.length; sD++) {
          var TD, vD, nD;
          const DD = mD[sD],
            ED = null !== (TD = mD[sD - 1]) && void 0 !== TD ? TD : DD,
            cD = null !== (vD = mD[sD + 1]) && void 0 !== vD ? vD : DD,
            ID = null !== (nD = mD[sD + 2]) && void 0 !== nD ? nD : cD;
          kD.push({
            ...DD,
            ...aD(ED.post, ED.timeFraction, DD.post, DD.timeFraction, cD.pre, cD.timeFraction, ID.pre, ID.timeFraction)
          })
        }
        return kD
      }
      createAnimationFrameWithoutPrecomputes(DD, ED, aD) {
        let cD, mD, kD = null;
        var TD;
        if ("object" === typeof ED && "point" in ED) kD = null !== (TD = ED.LD) && void 0 !== TD ? TD : null, cD = ED.point, mD = ED.point;
        else if ("object" === typeof ED && "pre" in ED) {
          var vD;
          kD = null !== (vD = ED.LD) && void 0 !== vD ? vD : null, cD = ED.pre, mD = ED.post
        } else cD = ED, mD = ED;
        return {
          timeFraction: DD,
          LD: this.createLerpMode(kD),
          pre: aD(cD),
          post: aD(mD)
        }
      }
      createLerpMode(DD) {
        return null === DD ? cD.Linear : nD.LERP_MODE_SCHEMA_MAPPING[DD]
      }
    }
    nD.LERP_MODE_SCHEMA_MAPPING = {
      linear: cD.Linear,
      "catmull-rom-spline": cD.CatmullRomSpline
    };
    class sD {
      constructor(DD) {
        this.animationSchema = DD
      }
      createAnimationScript() {
        const {
          animation_length: DD,
          loop: ED,
          bones: aD
        } = this.animationSchema;
        return {
          BD: Math.round(1e3 * DD),
          JD: this.createLoopMode(null !== ED && void 0 !== ED && ED),
          RD: this.createNodeSkeletonAnimationScript(null !== aD && void 0 !== aD ? aD : null)
        }
      }
      createLoopMode(DD) {
        switch (DD) {
          case !1:
            return mD.NoLoop;
          case !0:
            return mD.LoopOnLastFrame;
          case "hold_on_last_frame":
            return mD.HoldOnLastFrame
        }
        throw new Error(`Invalid Blockbench loop mode schema: ${DD}`)
      }
      createNodeSkeletonAnimationScript(DD) {
        if (null === DD) return null;
        const ED = {};
        for (const aD in DD) {
          const cD = DD[aD];
          ED[aD] = this.createNodeAnimationScript(cD)
        }
        return ED
      }
      createNodeAnimationScript(DD) {
        const {
          rotation: ED,
          position: aD,
          scale: cD
        } = DD;
        return {
          rotation: this.createAnimationTimeline(null !== ED && void 0 !== ED ? ED : null, eD, yD, !0),
          position: this.createAnimationTimeline(null !== aD && void 0 !== aD ? aD : null, WD, CD, !1),
          scale: this.createAnimationTimeline(null !== cD && void 0 !== cD ? cD : null, FD, CD, !1)
        }
      }
      createAnimationTimeline(DD, ED, aD, cD) {
        if (null === DD) return [];
        (Array.isArray(DD) || "number" === typeof DD) && (DD = {
          "0.0": DD
        });
        const mD = Object.entries(DD).map((DD => {
          let [aD, cD] = DD;
          const mD = Number(aD) / this.animationSchema.animation_length;
          return this.createAnimationFrameWithoutPrecomputes(mD, cD, ED)
        })).filter(ID);
        mD.sort(((DD, ED) => DD.timeFraction - ED.timeFraction)), cD && function(DD) {
          for (let ED = 1; ED < DD.length; ED++) {
            const aD = DD[ED - 1].post,
              cD = DD[ED],
              mD = wD(cD.pre),
              kD = wD(cD.post),
              TD = AD(aD, cD.pre);
            AD(aD, mD) < TD && (DD[ED] = {
              ...cD,
              pre: mD,
              post: kD
            })
          }
        }(mD);
        const kD = [];
        for (let sD = 0; sD < mD.length; sD++) {
          var TD, vD, nD;
          const DD = mD[sD],
            ED = null !== (TD = mD[sD - 1]) && void 0 !== TD ? TD : DD,
            cD = null !== (vD = mD[sD + 1]) && void 0 !== vD ? vD : DD,
            ID = null !== (nD = mD[sD + 2]) && void 0 !== nD ? nD : cD;
          kD.push({
            ...DD,
            ...aD(ED.post, ED.timeFraction, DD.post, DD.timeFraction, cD.pre, cD.timeFraction, ID.pre, ID.timeFraction)
          })
        }
        return kD
      }
      createAnimationFrameWithoutPrecomputes(DD, ED, aD) {
        let cD, mD, kD = null;
        if ("object" === typeof ED && "post" in ED) {
          var TD;
          kD = null !== (TD = ED.lerp_mode) && void 0 !== TD ? TD : null, mD = aD(ED.post), cD = void 0 !== ED.pre ? aD(ED.pre) : mD
        } else {
          const DD = aD(ED);
          mD = DD, cD = DD
        }
        return {
          timeFraction: DD,
          LD: this.createLerpMode(kD),
          pre: cD,
          post: mD
        }
      }
      createLerpMode(DD) {
        return null === DD ? cD.Linear : sD.LERP_MODE_SCHEMA_MAPPING[DD]
      }
    }

    function ID(DD) {
      return Number.isFinite(DD.timeFraction) && uD(DD.pre) && uD(DD.post)
    }

    function uD(DD) {
      return Number.isFinite(DD[0]) && Number.isFinite(DD[1]) && Number.isFinite(DD[2])
    }

    function yD(DD, ED, aD, cD, mD, kD, TD, vD) {
      const nD = kD - ED,
        sD = kD - cD,
        ID = vD - cD,
        uD = [null, null, null];
      for (let yD = 0; yD < uD.length; yD++) uD[yD] = SD(DD[yD], aD[yD], mD[yD], TD[yD], nD, ID);
      return {
        xD: sD,
        iD: uD
      }
    }

    function SD(DD, ED, aD, cD, mD, TD) {
      return {
        fD: kD.c.computeShortestRotation(DD, aD) / mD,
        lD: kD.c.computeShortestRotation(ED, cD) / TD,
        delta: kD.c.computeShortestRotation(ED, aD)
      }
    }

    function CD(DD, ED, aD, cD, mD, kD, TD, vD) {
      const nD = kD - ED,
        sD = kD - cD,
        ID = vD - cD,
        uD = [null, null, null];
      for (let yD = 0; yD < uD.length; yD++) uD[yD] = {
        fD: (mD[yD] - DD[yD]) / nD,
        lD: (TD[yD] - aD[yD]) / ID,
        delta: mD[yD] - aD[yD]
      };
      return {
        xD: sD,
        iD: uD
      }
    }

    function FD(DD) {
      return jD("number" === typeof DD ? [DD, DD, DD] : DD)
    }

    function jD(DD) {
      return [VD(DD[0]), VD(DD[1]), VD(DD[2])]
    }

    function VD(DD) {
      return Number.isFinite(DD) ? Math.min(16, Math.max(-16, DD)) : DD
    }

    function eD(DD) {
      const [ED, aD, cD] = DD, mD = -(0, TD.h)(ED), vD = -(0, TD.h)(aD), nD = (0, TD.h)(cD), sD = kD.c.quaternionFromEulerZYX(mD, vD, nD);
      return kD.c.eulerYXZFromQuaternion(sD)
    }
    sD.LERP_MODE_SCHEMA_MAPPING = {
      linear: cD.Linear,
      catmullrom: cD.CatmullRomSpline
    };
    const bD = 1 / 16;

    function WD(DD) {
      return [-DD[0] * bD, DD[1] * bD, DD[2] * bD]
    }

    function wD(DD) {
      const [ED, aD, cD] = DD;
      return [ED >= 0 ? Math.PI - ED : -Math.PI - ED, MD(aD + Math.PI), MD(cD + Math.PI)]
    }

    function MD(DD) {
      return kD.c.mod(DD + Math.PI, 2 * Math.PI) - Math.PI
    }

    function AD(DD, ED) {
      return Math.abs(kD.c.computeShortestRotation(DD[0], ED[0])) + Math.abs(kD.c.computeShortestRotation(DD[1], ED[1])) + Math.abs(kD.c.computeShortestRotation(DD[2], ED[2]))
    }
    const PD = new nD
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);