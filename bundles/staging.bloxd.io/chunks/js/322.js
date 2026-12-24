export const id = 322;
export const ids = [322];
export const modules = {
  42154: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Ri,
      f: () => Wi
    });
    const ei = new WeakMap;

    function Ri(ii, ui) {
      return ei.set(ii, ui), ii
    }

    function Wi(ii) {
      var ui;
      return null !== (ui = ei.get(ii)) && void 0 !== ui ? ui : null
    }
  },
  42159: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => li
    });
    let ei = function(ii) {
        return ii[ii.Linear = 0] = "Linear", ii[ii.CatmullRomSpline = 1] = "CatmullRomSpline", ii
      }({}),
      Ri = function(ii) {
        return ii[ii.NoLoop = 0] = "NoLoop", ii[ii.LoopOnLastFrame = 1] = "LoopOnLastFrame", ii[ii.HoldOnLastFrame = 2] = "HoldOnLastFrame", ii
      }({});
    var Wi = Ui(171),
      mi = Ui(2573);

    function li(ii) {
      if ("Ne" in ii) return qi.createAnimationScript(ii);
      return new Ii(ii).createAnimationScript()
    }
    class Gi {
      createAnimationScript(ii) {
        const {
          Ne: ui,
          loop: Ui,
          Ke: ei
        } = ii;
        return {
          Ne: Math.round(ui),
          ye: this.createLoopMode(null !== Ui && void 0 !== Ui && Ui),
          Ke: this.createNodeSkeletonAnimationScript(null !== ei && void 0 !== ei ? ei : null)
        }
      }
      createLoopMode(ii) {
        switch (ii) {
          case !1:
            return Ri.NoLoop;
          case !0:
            return Ri.LoopOnLastFrame;
          case "hold-on-last-frame":
            return Ri.HoldOnLastFrame
        }
        throw new Error(`Invalid loop mode schema: ${ii}`)
      }
      createNodeSkeletonAnimationScript(ii) {
        if (null === ii) return null;
        const ui = {};
        for (const Ui in ii) {
          const ei = ii[Ui];
          ui[Ui] = this.createNodeAnimationScript(ei)
        }
        return ui
      }
      createNodeAnimationScript(ii) {
        const {
          timeline: ui
        } = ii, Ui = ui.filter((ii => Number.isFinite(ii.timeFraction)));
        return Ui.sort(((ii, ui) => ii.timeFraction - ui.timeFraction)), {
          rotation: this.createTimelineFromKeyframes(Ui, "rotation", Pi),
          position: this.createTimelineFromKeyframes(Ui, "position", Zi),
          scale: this.createTimelineFromKeyframes(Ui, "scale", Zi, Qi)
        }
      }
      createTimelineFromKeyframes(ii, ui, Ui) {
        let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ii => ii;
        const Ri = [];
        for (const Ii of ii) {
          const ii = Ii[ui];
          if (ii) {
            const ui = this.createAnimationFrameWithoutPrecomputes(Ii.timeFraction, ii, ei);
            vi(ui) && Ri.push(ui)
          }
        }
        const Wi = [];
        for (let Ii = 0; Ii < Ri.length; Ii++) {
          var mi, li, Gi;
          const ii = Ri[Ii],
            ui = null !== (mi = Ri[Ii - 1]) && void 0 !== mi ? mi : ii,
            ei = null !== (li = Ri[Ii + 1]) && void 0 !== li ? li : ii,
            vi = null !== (Gi = Ri[Ii + 2]) && void 0 !== Gi ? Gi : ei;
          Wi.push({
            ...ii,
            ...Ui(ui.post, ui.timeFraction, ii.post, ii.timeFraction, ei.pre, ei.timeFraction, vi.pre, vi.timeFraction)
          })
        }
        return Wi
      }
      createAnimationFrameWithoutPrecomputes(ii, ui, Ui) {
        let ei, Ri, Wi = null;
        var mi;
        if ("object" === typeof ui && "point" in ui) Wi = null !== (mi = ui.Fe) && void 0 !== mi ? mi : null, ei = ui.point, Ri = ui.point;
        else if ("object" === typeof ui && "pre" in ui) {
          var li;
          Wi = null !== (li = ui.Fe) && void 0 !== li ? li : null, ei = ui.pre, Ri = ui.post
        } else ei = ui, Ri = ui;
        return {
          timeFraction: ii,
          Fe: this.createLerpMode(Wi),
          pre: Ui(ei),
          post: Ui(Ri)
        }
      }
      createLerpMode(ii) {
        return null === ii ? ei.Linear : Gi.LERP_MODE_SCHEMA_MAPPING[ii]
      }
    }
    Gi.LERP_MODE_SCHEMA_MAPPING = {
      linear: ei.Linear,
      "catmull-rom-spline": ei.CatmullRomSpline
    };
    class Ii {
      constructor(ii) {
        this.animationSchema = ii
      }
      createAnimationScript() {
        const {
          animation_length: ii,
          loop: ui,
          bones: Ui
        } = this.animationSchema;
        return {
          Ne: Math.round(1e3 * ii),
          ye: this.createLoopMode(null !== ui && void 0 !== ui && ui),
          Ke: this.createNodeSkeletonAnimationScript(null !== Ui && void 0 !== Ui ? Ui : null)
        }
      }
      createLoopMode(ii) {
        switch (ii) {
          case !1:
            return Ri.NoLoop;
          case !0:
            return Ri.LoopOnLastFrame;
          case "hold_on_last_frame":
            return Ri.HoldOnLastFrame
        }
        throw new Error(`Invalid Blockbench loop mode schema: ${ii}`)
      }
      createNodeSkeletonAnimationScript(ii) {
        if (null === ii) return null;
        const ui = {};
        for (const Ui in ii) {
          const ei = ii[Ui];
          ui[Ui] = this.createNodeAnimationScript(ei)
        }
        return ui
      }
      createNodeAnimationScript(ii) {
        const {
          rotation: ui,
          position: Ui,
          scale: ei
        } = ii;
        return {
          rotation: this.createAnimationTimeline(null !== ui && void 0 !== ui ? ui : null, Yi, Pi, !0),
          position: this.createAnimationTimeline(null !== Ui && void 0 !== Ui ? Ui : null, si, Zi, !1),
          scale: this.createAnimationTimeline(null !== ei && void 0 !== ei ? ei : null, Xi, Zi, !1)
        }
      }
      createAnimationTimeline(ii, ui, Ui, ei) {
        if (null === ii) return [];
        (Array.isArray(ii) || "number" === typeof ii) && (ii = {
          "0.0": ii
        });
        const Ri = Object.entries(ii).map((ii => {
          let [Ui, ei] = ii;
          const Ri = Number(Ui) / this.animationSchema.animation_length;
          return this.createAnimationFrameWithoutPrecomputes(Ri, ei, ui)
        })).filter(vi);
        Ri.sort(((ii, ui) => ii.timeFraction - ui.timeFraction)), ei && function(ii) {
          for (let ui = 1; ui < ii.length; ui++) {
            const Ui = ii[ui - 1].post,
              ei = ii[ui],
              Ri = Oi(ei.pre),
              Wi = Oi(ei.post),
              mi = Ti(Ui, ei.pre);
            Ti(Ui, Ri) < mi && (ii[ui] = {
              ...ei,
              pre: Ri,
              post: Wi
            })
          }
        }(Ri);
        const Wi = [];
        for (let Ii = 0; Ii < Ri.length; Ii++) {
          var mi, li, Gi;
          const ii = Ri[Ii],
            ui = null !== (mi = Ri[Ii - 1]) && void 0 !== mi ? mi : ii,
            ei = null !== (li = Ri[Ii + 1]) && void 0 !== li ? li : ii,
            vi = null !== (Gi = Ri[Ii + 2]) && void 0 !== Gi ? Gi : ei;
          Wi.push({
            ...ii,
            ...Ui(ui.post, ui.timeFraction, ii.post, ii.timeFraction, ei.pre, ei.timeFraction, vi.pre, vi.timeFraction)
          })
        }
        return Wi
      }
      createAnimationFrameWithoutPrecomputes(ii, ui, Ui) {
        let ei, Ri, Wi = null;
        if ("object" === typeof ui && "post" in ui) {
          var mi;
          Wi = null !== (mi = ui.lerp_mode) && void 0 !== mi ? mi : null, Ri = Ui(ui.post), ei = void 0 !== ui.pre ? Ui(ui.pre) : Ri
        } else {
          const ii = Ui(ui);
          Ri = ii, ei = ii
        }
        return {
          timeFraction: ii,
          Fe: this.createLerpMode(Wi),
          pre: ei,
          post: Ri
        }
      }
      createLerpMode(ii) {
        return null === ii ? ei.Linear : Ii.LERP_MODE_SCHEMA_MAPPING[ii]
      }
    }

    function vi(ii) {
      return Number.isFinite(ii.timeFraction) && Si(ii.pre) && Si(ii.post)
    }

    function Si(ii) {
      return Number.isFinite(ii[0]) && Number.isFinite(ii[1]) && Number.isFinite(ii[2])
    }

    function Pi(ii, ui, Ui, ei, Ri, Wi, mi, li) {
      const Gi = Wi - ui,
        Ii = Wi - ei,
        vi = li - ei,
        Si = [null, null, null];
      for (let Pi = 0; Pi < Si.length; Pi++) Si[Pi] = Di(ii[Pi], Ui[Pi], Ri[Pi], mi[Pi], Gi, vi);
      return {
        xe: Ii,
        ae: Si
      }
    }

    function Di(ii, ui, Ui, ei, Ri, mi) {
      return {
        Me: Wi.c.computeShortestRotation(ii, Ui) / Ri,
        Je: Wi.c.computeShortestRotation(ui, ei) / mi,
        delta: Wi.c.computeShortestRotation(ui, Ui)
      }
    }

    function Zi(ii, ui, Ui, ei, Ri, Wi, mi, li) {
      const Gi = Wi - ui,
        Ii = Wi - ei,
        vi = li - ei,
        Si = [null, null, null];
      for (let Pi = 0; Pi < Si.length; Pi++) Si[Pi] = {
        Me: (Ri[Pi] - ii[Pi]) / Gi,
        Je: (mi[Pi] - Ui[Pi]) / vi,
        delta: Ri[Pi] - Ui[Pi]
      };
      return {
        xe: Ii,
        ae: Si
      }
    }

    function Xi(ii) {
      return Qi("number" === typeof ii ? [ii, ii, ii] : ii)
    }

    function Qi(ii) {
      return [zi(ii[0]), zi(ii[1]), zi(ii[2])]
    }

    function zi(ii) {
      return Number.isFinite(ii) ? Math.min(16, Math.max(-16, ii)) : ii
    }

    function Yi(ii) {
      const [ui, Ui, ei] = ii, Ri = -(0, mi.j)(ui), li = -(0, mi.j)(Ui), Gi = (0, mi.j)(ei), Ii = Wi.c.quaternionFromEulerZYX(Ri, li, Gi);
      return Wi.c.eulerYXZFromQuaternion(Ii)
    }
    Ii.LERP_MODE_SCHEMA_MAPPING = {
      linear: ei.Linear,
      catmullrom: ei.CatmullRomSpline
    };
    const di = 1 / 16;

    function si(ii) {
      return [-ii[0] * di, ii[1] * di, ii[2] * di]
    }

    function Oi(ii) {
      const [ui, Ui, ei] = ii;
      return [ui >= 0 ? Math.PI - ui : -Math.PI - ui, ti(Ui + Math.PI), ti(ei + Math.PI)]
    }

    function ti(ii) {
      return Wi.c.mod(ii + Math.PI, 2 * Math.PI) - Math.PI
    }

    function Ti(ii, ui) {
      return Math.abs(Wi.c.computeShortestRotation(ii[0], ui[0])) + Math.abs(Wi.c.computeShortestRotation(ii[1], ui[1])) + Math.abs(Wi.c.computeShortestRotation(ii[2], ui[2]))
    }
    const qi = new Gi
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);