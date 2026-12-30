export const id = 328;
export const ids = [328];
export const modules = {
  42552: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Xm,
      h: () => Om
    });
    const am = new WeakMap;

    function Xm(mm, xm) {
      return am.set(mm, xm), mm
    }

    function Om(mm) {
      var xm;
      return null !== (xm = am.get(mm)) && void 0 !== xm ? xm : null
    }
  },
  42556: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => gm
    });
    let am = function(mm) {
        return mm[mm.Linear = 0] = "Linear", mm[mm.CatmullRomSpline = 1] = "CatmullRomSpline", mm
      }({}),
      Xm = function(mm) {
        return mm[mm.NoLoop = 0] = "NoLoop", mm[mm.LoopOnLastFrame = 1] = "LoopOnLastFrame", mm[mm.HoldOnLastFrame = 2] = "HoldOnLastFrame", mm
      }({});
    var Om = Qm(135),
      nm = Qm(2651);

    function gm(mm) {
      if ("Um" in mm) return om.createAnimationScript(mm);
      return new cm(mm).createAnimationScript()
    }
    class Ym {
      createAnimationScript(mm) {
        const {
          Um: xm,
          loop: Qm,
          wm: am
        } = mm;
        return {
          Um: Math.round(xm),
          Nm: this.createLoopMode(null !== Qm && void 0 !== Qm && Qm),
          wm: this.createNodeSkeletonAnimationScript(null !== am && void 0 !== am ? am : null)
        }
      }
      createLoopMode(mm) {
        switch (mm) {
          case !1:
            return Xm.NoLoop;
          case !0:
            return Xm.LoopOnLastFrame;
          case "hold-on-last-frame":
            return Xm.HoldOnLastFrame
        }
        throw new Error(`Invalid loop mode schema: ${mm}`)
      }
      createNodeSkeletonAnimationScript(mm) {
        if (null === mm) return null;
        const xm = {};
        for (const Qm in mm) {
          const am = mm[Qm];
          xm[Qm] = this.createNodeAnimationScript(am)
        }
        return xm
      }
      createNodeAnimationScript(mm) {
        const {
          timeline: xm
        } = mm, Qm = xm.filter((mm => Number.isFinite(mm.timeFraction)));
        return Qm.sort(((mm, xm) => mm.timeFraction - xm.timeFraction)), {
          rotation: this.createTimelineFromKeyframes(Qm, "rotation", em),
          position: this.createTimelineFromKeyframes(Qm, "position", bm),
          scale: this.createTimelineFromKeyframes(Qm, "scale", bm, Dm)
        }
      }
      createTimelineFromKeyframes(mm, xm, Qm) {
        let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : mm => mm;
        const Xm = [];
        for (const cm of mm) {
          const mm = cm[xm];
          if (mm) {
            const xm = this.createAnimationFrameWithoutPrecomputes(cm.timeFraction, mm, am);
            Km(xm) && Xm.push(xm)
          }
        }
        const Om = [];
        for (let cm = 0; cm < Xm.length; cm++) {
          var nm, gm, Ym;
          const mm = Xm[cm],
            xm = null !== (nm = Xm[cm - 1]) && void 0 !== nm ? nm : mm,
            am = null !== (gm = Xm[cm + 1]) && void 0 !== gm ? gm : mm,
            Km = null !== (Ym = Xm[cm + 2]) && void 0 !== Ym ? Ym : am;
          Om.push({
            ...mm,
            ...Qm(xm.post, xm.timeFraction, mm.post, mm.timeFraction, am.pre, am.timeFraction, Km.pre, Km.timeFraction)
          })
        }
        return Om
      }
      createAnimationFrameWithoutPrecomputes(mm, xm, Qm) {
        let am, Xm, Om = null;
        var nm;
        if ("object" === typeof xm && "point" in xm) Om = null !== (nm = xm.Bm) && void 0 !== nm ? nm : null, am = xm.point, Xm = xm.point;
        else if ("object" === typeof xm && "pre" in xm) {
          var gm;
          Om = null !== (gm = xm.Bm) && void 0 !== gm ? gm : null, am = xm.pre, Xm = xm.post
        } else am = xm, Xm = xm;
        return {
          timeFraction: mm,
          Bm: this.createLerpMode(Om),
          pre: Qm(am),
          post: Qm(Xm)
        }
      }
      createLerpMode(mm) {
        return null === mm ? am.Linear : Ym.LERP_MODE_SCHEMA_MAPPING[mm]
      }
    }
    Ym.LERP_MODE_SCHEMA_MAPPING = {
      linear: am.Linear,
      "catmull-rom-spline": am.CatmullRomSpline
    };
    class cm {
      constructor(mm) {
        this.animationSchema = mm
      }
      createAnimationScript() {
        const {
          animation_length: mm,
          loop: xm,
          bones: Qm
        } = this.animationSchema;
        return {
          Um: Math.round(1e3 * mm),
          Nm: this.createLoopMode(null !== xm && void 0 !== xm && xm),
          wm: this.createNodeSkeletonAnimationScript(null !== Qm && void 0 !== Qm ? Qm : null)
        }
      }
      createLoopMode(mm) {
        switch (mm) {
          case !1:
            return Xm.NoLoop;
          case !0:
            return Xm.LoopOnLastFrame;
          case "hold_on_last_frame":
            return Xm.HoldOnLastFrame
        }
        throw new Error(`Invalid Blockbench loop mode schema: ${mm}`)
      }
      createNodeSkeletonAnimationScript(mm) {
        if (null === mm) return null;
        const xm = {};
        for (const Qm in mm) {
          const am = mm[Qm];
          xm[Qm] = this.createNodeAnimationScript(am)
        }
        return xm
      }
      createNodeAnimationScript(mm) {
        const {
          rotation: xm,
          position: Qm,
          scale: am
        } = mm;
        return {
          rotation: this.createAnimationTimeline(null !== xm && void 0 !== xm ? xm : null, Pm, em, !0),
          position: this.createAnimationTimeline(null !== Qm && void 0 !== Qm ? Qm : null, Jm, bm, !1),
          scale: this.createAnimationTimeline(null !== am && void 0 !== am ? am : null, Vm, bm, !1)
        }
      }
      createAnimationTimeline(mm, xm, Qm, am) {
        if (null === mm) return [];
        (Array.isArray(mm) || "number" === typeof mm) && (mm = {
          "0.0": mm
        });
        const Xm = Object.entries(mm).map((mm => {
          let [Qm, am] = mm;
          const Xm = Number(Qm) / this.animationSchema.animation_length;
          return this.createAnimationFrameWithoutPrecomputes(Xm, am, xm)
        })).filter(Km);
        Xm.sort(((mm, xm) => mm.timeFraction - xm.timeFraction)), am && function(mm) {
          for (let xm = 1; xm < mm.length; xm++) {
            const Qm = mm[xm - 1].post,
              am = mm[xm],
              Xm = Am(am.pre),
              Om = Am(am.post),
              nm = km(Qm, am.pre);
            km(Qm, Xm) < nm && (mm[xm] = {
              ...am,
              pre: Xm,
              post: Om
            })
          }
        }(Xm);
        const Om = [];
        for (let cm = 0; cm < Xm.length; cm++) {
          var nm, gm, Ym;
          const mm = Xm[cm],
            xm = null !== (nm = Xm[cm - 1]) && void 0 !== nm ? nm : mm,
            am = null !== (gm = Xm[cm + 1]) && void 0 !== gm ? gm : mm,
            Km = null !== (Ym = Xm[cm + 2]) && void 0 !== Ym ? Ym : am;
          Om.push({
            ...mm,
            ...Qm(xm.post, xm.timeFraction, mm.post, mm.timeFraction, am.pre, am.timeFraction, Km.pre, Km.timeFraction)
          })
        }
        return Om
      }
      createAnimationFrameWithoutPrecomputes(mm, xm, Qm) {
        let am, Xm, Om = null;
        if ("object" === typeof xm && "post" in xm) {
          var nm;
          Om = null !== (nm = xm.lerp_mode) && void 0 !== nm ? nm : null, Xm = Qm(xm.post), am = void 0 !== xm.pre ? Qm(xm.pre) : Xm
        } else {
          const mm = Qm(xm);
          Xm = mm, am = mm
        }
        return {
          timeFraction: mm,
          Bm: this.createLerpMode(Om),
          pre: am,
          post: Xm
        }
      }
      createLerpMode(mm) {
        return null === mm ? am.Linear : cm.LERP_MODE_SCHEMA_MAPPING[mm]
      }
    }

    function Km(mm) {
      return Number.isFinite(mm.timeFraction) && ym(mm.pre) && ym(mm.post)
    }

    function ym(mm) {
      return Number.isFinite(mm[0]) && Number.isFinite(mm[1]) && Number.isFinite(mm[2])
    }

    function em(mm, xm, Qm, am, Xm, Om, nm, gm) {
      const Ym = Om - xm,
        cm = Om - am,
        Km = gm - am,
        ym = [null, null, null];
      for (let em = 0; em < ym.length; em++) ym[em] = Fm(mm[em], Qm[em], Xm[em], nm[em], Ym, Km);
      return {
        pm: cm,
        lm: ym
      }
    }

    function Fm(mm, xm, Qm, am, Xm, nm) {
      return {
        im: Om.c.computeShortestRotation(mm, Qm) / Xm,
        Wm: Om.c.computeShortestRotation(xm, am) / nm,
        delta: Om.c.computeShortestRotation(xm, Qm)
      }
    }

    function bm(mm, xm, Qm, am, Xm, Om, nm, gm) {
      const Ym = Om - xm,
        cm = Om - am,
        Km = gm - am,
        ym = [null, null, null];
      for (let em = 0; em < ym.length; em++) ym[em] = {
        im: (Xm[em] - mm[em]) / Ym,
        Wm: (nm[em] - Qm[em]) / Km,
        delta: Xm[em] - Qm[em]
      };
      return {
        pm: cm,
        lm: ym
      }
    }

    function Vm(mm) {
      return Dm("number" === typeof mm ? [mm, mm, mm] : mm)
    }

    function Dm(mm) {
      return [um(mm[0]), um(mm[1]), um(mm[2])]
    }

    function um(mm) {
      return Number.isFinite(mm) ? Math.min(16, Math.max(-16, mm)) : mm
    }

    function Pm(mm) {
      const [xm, Qm, am] = mm, Xm = -(0, nm.g)(xm), gm = -(0, nm.g)(Qm), Ym = (0, nm.g)(am), cm = Om.c.quaternionFromEulerZYX(Xm, gm, Ym);
      return Om.c.eulerYXZFromQuaternion(cm)
    }
    cm.LERP_MODE_SCHEMA_MAPPING = {
      linear: am.Linear,
      catmullrom: am.CatmullRomSpline
    };
    const tm = 1 / 16;

    function Jm(mm) {
      return [-mm[0] * tm, mm[1] * tm, mm[2] * tm]
    }

    function Am(mm) {
      const [xm, Qm, am] = mm;
      return [xm >= 0 ? Math.PI - xm : -Math.PI - xm, Zm(Qm + Math.PI), Zm(am + Math.PI)]
    }

    function Zm(mm) {
      return Om.c.mod(mm + Math.PI, 2 * Math.PI) - Math.PI
    }

    function km(mm, xm) {
      return Math.abs(Om.c.computeShortestRotation(mm[0], xm[0])) + Math.abs(Om.c.computeShortestRotation(mm[1], xm[1])) + Math.abs(Om.c.computeShortestRotation(mm[2], xm[2]))
    }
    const om = new Ym
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);