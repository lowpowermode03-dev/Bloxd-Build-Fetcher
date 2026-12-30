export const id = 326;
export const ids = [326];
export const modules = {
  42975: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => xm,
      g: () => Am
    });
    const dm = new WeakMap;

    function xm(mm, Hm) {
      return dm.set(mm, Hm), mm
    }

    function Am(mm) {
      var Hm;
      return null !== (Hm = dm.get(mm)) && void 0 !== Hm ? Hm : null
    }
  },
  42983: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Bm
    });
    let dm = function(mm) {
        return mm[mm.Linear = 0] = "Linear", mm[mm.CatmullRomSpline = 1] = "CatmullRomSpline", mm
      }({}),
      xm = function(mm) {
        return mm[mm.NoLoop = 0] = "NoLoop", mm[mm.LoopOnLastFrame = 1] = "LoopOnLastFrame", mm[mm.HoldOnLastFrame = 2] = "HoldOnLastFrame", mm
      }({});
    var Am = Um(151),
      Dm = Um(2658);

    function Bm(mm) {
      if ("Cd" in mm) return qm.createAnimationScript(mm);
      return new Lm(mm).createAnimationScript()
    }
    class Pm {
      createAnimationScript(mm) {
        const {
          Cd: Hm,
          loop: Um,
          od: dm
        } = mm;
        return {
          Cd: Math.round(Hm),
          nd: this.createLoopMode(null !== Um && void 0 !== Um && Um),
          od: this.createNodeSkeletonAnimationScript(null !== dm && void 0 !== dm ? dm : null)
        }
      }
      createLoopMode(mm) {
        switch (mm) {
          case !1:
            return xm.NoLoop;
          case !0:
            return xm.LoopOnLastFrame;
          case "hold-on-last-frame":
            return xm.HoldOnLastFrame
        }
        throw new Error(`Invalid loop mode schema: ${mm}`)
      }
      createNodeSkeletonAnimationScript(mm) {
        if (null === mm) return null;
        const Hm = {};
        for (const Um in mm) {
          const dm = mm[Um];
          Hm[Um] = this.createNodeAnimationScript(dm)
        }
        return Hm
      }
      createNodeAnimationScript(mm) {
        const {
          timeline: Hm
        } = mm, Um = Hm.filter((mm => Number.isFinite(mm.timeFraction)));
        return Um.sort(((mm, Hm) => mm.timeFraction - Hm.timeFraction)), {
          rotation: this.createTimelineFromKeyframes(Um, "rotation", bm),
          position: this.createTimelineFromKeyframes(Um, "position", km),
          scale: this.createTimelineFromKeyframes(Um, "scale", km, lm)
        }
      }
      createTimelineFromKeyframes(mm, Hm, Um) {
        let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : mm => mm;
        const xm = [];
        for (const Lm of mm) {
          const mm = Lm[Hm];
          if (mm) {
            const Hm = this.createAnimationFrameWithoutPrecomputes(Lm.timeFraction, mm, dm);
            Fm(Hm) && xm.push(Hm)
          }
        }
        const Am = [];
        for (let Lm = 0; Lm < xm.length; Lm++) {
          var Dm, Bm, Pm;
          const mm = xm[Lm],
            Hm = null !== (Dm = xm[Lm - 1]) && void 0 !== Dm ? Dm : mm,
            dm = null !== (Bm = xm[Lm + 1]) && void 0 !== Bm ? Bm : mm,
            Fm = null !== (Pm = xm[Lm + 2]) && void 0 !== Pm ? Pm : dm;
          Am.push({
            ...mm,
            ...Um(Hm.post, Hm.timeFraction, mm.post, mm.timeFraction, dm.pre, dm.timeFraction, Fm.pre, Fm.timeFraction)
          })
        }
        return Am
      }
      createAnimationFrameWithoutPrecomputes(mm, Hm, Um) {
        let dm, xm, Am = null;
        var Dm;
        if ("object" === typeof Hm && "point" in Hm) Am = null !== (Dm = Hm.ud) && void 0 !== Dm ? Dm : null, dm = Hm.point, xm = Hm.point;
        else if ("object" === typeof Hm && "pre" in Hm) {
          var Bm;
          Am = null !== (Bm = Hm.ud) && void 0 !== Bm ? Bm : null, dm = Hm.pre, xm = Hm.post
        } else dm = Hm, xm = Hm;
        return {
          timeFraction: mm,
          ud: this.createLerpMode(Am),
          pre: Um(dm),
          post: Um(xm)
        }
      }
      createLerpMode(mm) {
        return null === mm ? dm.Linear : Pm.LERP_MODE_SCHEMA_MAPPING[mm]
      }
    }
    Pm.LERP_MODE_SCHEMA_MAPPING = {
      linear: dm.Linear,
      "catmull-rom-spline": dm.CatmullRomSpline
    };
    class Lm {
      constructor(mm) {
        this.animationSchema = mm
      }
      createAnimationScript() {
        const {
          animation_length: mm,
          loop: Hm,
          bones: Um
        } = this.animationSchema;
        return {
          Cd: Math.round(1e3 * mm),
          nd: this.createLoopMode(null !== Hm && void 0 !== Hm && Hm),
          od: this.createNodeSkeletonAnimationScript(null !== Um && void 0 !== Um ? Um : null)
        }
      }
      createLoopMode(mm) {
        switch (mm) {
          case !1:
            return xm.NoLoop;
          case !0:
            return xm.LoopOnLastFrame;
          case "hold_on_last_frame":
            return xm.HoldOnLastFrame
        }
        throw new Error(`Invalid Blockbench loop mode schema: ${mm}`)
      }
      createNodeSkeletonAnimationScript(mm) {
        if (null === mm) return null;
        const Hm = {};
        for (const Um in mm) {
          const dm = mm[Um];
          Hm[Um] = this.createNodeAnimationScript(dm)
        }
        return Hm
      }
      createNodeAnimationScript(mm) {
        const {
          rotation: Hm,
          position: Um,
          scale: dm
        } = mm;
        return {
          rotation: this.createAnimationTimeline(null !== Hm && void 0 !== Hm ? Hm : null, Nm, bm, !0),
          position: this.createAnimationTimeline(null !== Um && void 0 !== Um ? Um : null, pm, km, !1),
          scale: this.createAnimationTimeline(null !== dm && void 0 !== dm ? dm : null, Rm, km, !1)
        }
      }
      createAnimationTimeline(mm, Hm, Um, dm) {
        if (null === mm) return [];
        (Array.isArray(mm) || "number" === typeof mm) && (mm = {
          "0.0": mm
        });
        const xm = Object.entries(mm).map((mm => {
          let [Um, dm] = mm;
          const xm = Number(Um) / this.animationSchema.animation_length;
          return this.createAnimationFrameWithoutPrecomputes(xm, dm, Hm)
        })).filter(Fm);
        xm.sort(((mm, Hm) => mm.timeFraction - Hm.timeFraction)), dm && function(mm) {
          for (let Hm = 1; Hm < mm.length; Hm++) {
            const Um = mm[Hm - 1].post,
              dm = mm[Hm],
              xm = Mm(dm.pre),
              Am = Mm(dm.post),
              Dm = Qm(Um, dm.pre);
            Qm(Um, xm) < Dm && (mm[Hm] = {
              ...dm,
              pre: xm,
              post: Am
            })
          }
        }(xm);
        const Am = [];
        for (let Lm = 0; Lm < xm.length; Lm++) {
          var Dm, Bm, Pm;
          const mm = xm[Lm],
            Hm = null !== (Dm = xm[Lm - 1]) && void 0 !== Dm ? Dm : mm,
            dm = null !== (Bm = xm[Lm + 1]) && void 0 !== Bm ? Bm : mm,
            Fm = null !== (Pm = xm[Lm + 2]) && void 0 !== Pm ? Pm : dm;
          Am.push({
            ...mm,
            ...Um(Hm.post, Hm.timeFraction, mm.post, mm.timeFraction, dm.pre, dm.timeFraction, Fm.pre, Fm.timeFraction)
          })
        }
        return Am
      }
      createAnimationFrameWithoutPrecomputes(mm, Hm, Um) {
        let dm, xm, Am = null;
        if ("object" === typeof Hm && "post" in Hm) {
          var Dm;
          Am = null !== (Dm = Hm.lerp_mode) && void 0 !== Dm ? Dm : null, xm = Um(Hm.post), dm = void 0 !== Hm.pre ? Um(Hm.pre) : xm
        } else {
          const mm = Um(Hm);
          xm = mm, dm = mm
        }
        return {
          timeFraction: mm,
          ud: this.createLerpMode(Am),
          pre: dm,
          post: xm
        }
      }
      createLerpMode(mm) {
        return null === mm ? dm.Linear : Lm.LERP_MODE_SCHEMA_MAPPING[mm]
      }
    }

    function Fm(mm) {
      return Number.isFinite(mm.timeFraction) && hm(mm.pre) && hm(mm.post)
    }

    function hm(mm) {
      return Number.isFinite(mm[0]) && Number.isFinite(mm[1]) && Number.isFinite(mm[2])
    }

    function bm(mm, Hm, Um, dm, xm, Am, Dm, Bm) {
      const Pm = Am - Hm,
        Lm = Am - dm,
        Fm = Bm - dm,
        hm = [null, null, null];
      for (let bm = 0; bm < hm.length; bm++) hm[bm] = am(mm[bm], Um[bm], xm[bm], Dm[bm], Pm, Fm);
      return {
        Td: Lm,
        ed: hm
      }
    }

    function am(mm, Hm, Um, dm, xm, Dm) {
      return {
        rd: Am.d.computeShortestRotation(mm, Um) / xm,
        gd: Am.d.computeShortestRotation(Hm, dm) / Dm,
        delta: Am.d.computeShortestRotation(Hm, Um)
      }
    }

    function km(mm, Hm, Um, dm, xm, Am, Dm, Bm) {
      const Pm = Am - Hm,
        Lm = Am - dm,
        Fm = Bm - dm,
        hm = [null, null, null];
      for (let bm = 0; bm < hm.length; bm++) hm[bm] = {
        rd: (xm[bm] - mm[bm]) / Pm,
        gd: (Dm[bm] - Um[bm]) / Fm,
        delta: xm[bm] - Um[bm]
      };
      return {
        Td: Lm,
        ed: hm
      }
    }

    function Rm(mm) {
      return lm("number" === typeof mm ? [mm, mm, mm] : mm)
    }

    function lm(mm) {
      return [Im(mm[0]), Im(mm[1]), Im(mm[2])]
    }

    function Im(mm) {
      return Number.isFinite(mm) ? Math.min(16, Math.max(-16, mm)) : mm
    }

    function Nm(mm) {
      const [Hm, Um, dm] = mm, xm = -(0, Dm.i)(Hm), Bm = -(0, Dm.i)(Um), Pm = (0, Dm.i)(dm), Lm = Am.d.quaternionFromEulerZYX(xm, Bm, Pm);
      return Am.d.eulerYXZFromQuaternion(Lm)
    }
    Lm.LERP_MODE_SCHEMA_MAPPING = {
      linear: dm.Linear,
      catmullrom: dm.CatmullRomSpline
    };
    const sm = 1 / 16;

    function pm(mm) {
      return [-mm[0] * sm, mm[1] * sm, mm[2] * sm]
    }

    function Mm(mm) {
      const [Hm, Um, dm] = mm;
      return [Hm >= 0 ? Math.PI - Hm : -Math.PI - Hm, Km(Um + Math.PI), Km(dm + Math.PI)]
    }

    function Km(mm) {
      return Am.d.mod(mm + Math.PI, 2 * Math.PI) - Math.PI
    }

    function Qm(mm, Hm) {
      return Math.abs(Am.d.computeShortestRotation(mm[0], Hm[0])) + Math.abs(Am.d.computeShortestRotation(mm[1], Hm[1])) + Math.abs(Am.d.computeShortestRotation(mm[2], Hm[2]))
    }
    const qm = new Pm
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);