export const id = 322;
export const ids = [322];
export const modules = {
  42239: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => St,
      e: () => Nt
    });
    const kt = new WeakMap;

    function St(tt, rt) {
      return kt.set(tt, rt), tt
    }

    function Nt(tt) {
      var rt;
      return null !== (rt = kt.get(tt)) && void 0 !== rt ? rt : null
    }
  },
  42243: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Lt
    });
    let kt = function(tt) {
        return tt[tt.Linear = 0] = "Linear", tt[tt.CatmullRomSpline = 1] = "CatmullRomSpline", tt
      }({}),
      St = function(tt) {
        return tt[tt.NoLoop = 0] = "NoLoop", tt[tt.LoopOnLastFrame = 1] = "LoopOnLastFrame", tt[tt.HoldOnLastFrame = 2] = "HoldOnLastFrame", tt
      }({});
    var Nt = Bt(155),
      gt = Bt(2525);

    function Lt(tt) {
      if ("uk" in tt) return Ot.createAnimationScript(tt);
      return new Dt(tt).createAnimationScript()
    }
    class Yt {
      createAnimationScript(tt) {
        const {
          uk: rt,
          loop: Bt,
          Ak: kt
        } = tt;
        return {
          uk: Math.round(rt),
          Jk: this.createLoopMode(null !== Bt && void 0 !== Bt && Bt),
          Ak: this.createNodeSkeletonAnimationScript(null !== kt && void 0 !== kt ? kt : null)
        }
      }
      createLoopMode(tt) {
        switch (tt) {
          case !1:
            return St.NoLoop;
          case !0:
            return St.LoopOnLastFrame;
          case "hold-on-last-frame":
            return St.HoldOnLastFrame
        }
        throw new Error(`Invalid loop mode schema: ${tt}`)
      }
      createNodeSkeletonAnimationScript(tt) {
        if (null === tt) return null;
        const rt = {};
        for (const Bt in tt) {
          const kt = tt[Bt];
          rt[Bt] = this.createNodeAnimationScript(kt)
        }
        return rt
      }
      createNodeAnimationScript(tt) {
        const {
          timeline: rt
        } = tt, Bt = rt.filter((tt => Number.isFinite(tt.timeFraction)));
        return Bt.sort(((tt, rt) => tt.timeFraction - rt.timeFraction)), {
          rotation: this.createTimelineFromKeyframes(Bt, "rotation", nt),
          position: this.createTimelineFromKeyframes(Bt, "position", Mt),
          scale: this.createTimelineFromKeyframes(Bt, "scale", Mt, Wt)
        }
      }
      createTimelineFromKeyframes(tt, rt, Bt) {
        let kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : tt => tt;
        const St = [];
        for (const Dt of tt) {
          const tt = Dt[rt];
          if (tt) {
            const rt = this.createAnimationFrameWithoutPrecomputes(Dt.timeFraction, tt, kt);
            dt(rt) && St.push(rt)
          }
        }
        const Nt = [];
        for (let Dt = 0; Dt < St.length; Dt++) {
          var gt, Lt, Yt;
          const tt = St[Dt],
            rt = null !== (gt = St[Dt - 1]) && void 0 !== gt ? gt : tt,
            kt = null !== (Lt = St[Dt + 1]) && void 0 !== Lt ? Lt : tt,
            dt = null !== (Yt = St[Dt + 2]) && void 0 !== Yt ? Yt : kt;
          Nt.push({
            ...tt,
            ...Bt(rt.post, rt.timeFraction, tt.post, tt.timeFraction, kt.pre, kt.timeFraction, dt.pre, dt.timeFraction)
          })
        }
        return Nt
      }
      createAnimationFrameWithoutPrecomputes(tt, rt, Bt) {
        let kt, St, Nt = null;
        var gt;
        if ("object" === typeof rt && "point" in rt) Nt = null !== (gt = rt.lk) && void 0 !== gt ? gt : null, kt = rt.point, St = rt.point;
        else if ("object" === typeof rt && "pre" in rt) {
          var Lt;
          Nt = null !== (Lt = rt.lk) && void 0 !== Lt ? Lt : null, kt = rt.pre, St = rt.post
        } else kt = rt, St = rt;
        return {
          timeFraction: tt,
          lk: this.createLerpMode(Nt),
          pre: Bt(kt),
          post: Bt(St)
        }
      }
      createLerpMode(tt) {
        return null === tt ? kt.Linear : Yt.LERP_MODE_SCHEMA_MAPPING[tt]
      }
    }
    Yt.LERP_MODE_SCHEMA_MAPPING = {
      linear: kt.Linear,
      "catmull-rom-spline": kt.CatmullRomSpline
    };
    class Dt {
      constructor(tt) {
        this.animationSchema = tt
      }
      createAnimationScript() {
        const {
          animation_length: tt,
          loop: rt,
          bones: Bt
        } = this.animationSchema;
        return {
          uk: Math.round(1e3 * tt),
          Jk: this.createLoopMode(null !== rt && void 0 !== rt && rt),
          Ak: this.createNodeSkeletonAnimationScript(null !== Bt && void 0 !== Bt ? Bt : null)
        }
      }
      createLoopMode(tt) {
        switch (tt) {
          case !1:
            return St.NoLoop;
          case !0:
            return St.LoopOnLastFrame;
          case "hold_on_last_frame":
            return St.HoldOnLastFrame
        }
        throw new Error(`Invalid Blockbench loop mode schema: ${tt}`)
      }
      createNodeSkeletonAnimationScript(tt) {
        if (null === tt) return null;
        const rt = {};
        for (const Bt in tt) {
          const kt = tt[Bt];
          rt[Bt] = this.createNodeAnimationScript(kt)
        }
        return rt
      }
      createNodeAnimationScript(tt) {
        const {
          rotation: rt,
          position: Bt,
          scale: kt
        } = tt;
        return {
          rotation: this.createAnimationTimeline(null !== rt && void 0 !== rt ? rt : null, Kt, nt, !0),
          position: this.createAnimationTimeline(null !== Bt && void 0 !== Bt ? Bt : null, Xt, Mt, !1),
          scale: this.createAnimationTimeline(null !== kt && void 0 !== kt ? kt : null, it, Mt, !1)
        }
      }
      createAnimationTimeline(tt, rt, Bt, kt) {
        if (null === tt) return [];
        (Array.isArray(tt) || "number" === typeof tt) && (tt = {
          "0.0": tt
        });
        const St = Object.entries(tt).map((tt => {
          let [Bt, kt] = tt;
          const St = Number(Bt) / this.animationSchema.animation_length;
          return this.createAnimationFrameWithoutPrecomputes(St, kt, rt)
        })).filter(dt);
        St.sort(((tt, rt) => tt.timeFraction - rt.timeFraction)), kt && function(tt) {
          for (let rt = 1; rt < tt.length; rt++) {
            const Bt = tt[rt - 1].post,
              kt = tt[rt],
              St = Qt(kt.pre),
              Nt = Qt(kt.post),
              gt = ht(Bt, kt.pre);
            ht(Bt, St) < gt && (tt[rt] = {
              ...kt,
              pre: St,
              post: Nt
            })
          }
        }(St);
        const Nt = [];
        for (let Dt = 0; Dt < St.length; Dt++) {
          var gt, Lt, Yt;
          const tt = St[Dt],
            rt = null !== (gt = St[Dt - 1]) && void 0 !== gt ? gt : tt,
            kt = null !== (Lt = St[Dt + 1]) && void 0 !== Lt ? Lt : tt,
            dt = null !== (Yt = St[Dt + 2]) && void 0 !== Yt ? Yt : kt;
          Nt.push({
            ...tt,
            ...Bt(rt.post, rt.timeFraction, tt.post, tt.timeFraction, kt.pre, kt.timeFraction, dt.pre, dt.timeFraction)
          })
        }
        return Nt
      }
      createAnimationFrameWithoutPrecomputes(tt, rt, Bt) {
        let kt, St, Nt = null;
        if ("object" === typeof rt && "post" in rt) {
          var gt;
          Nt = null !== (gt = rt.lerp_mode) && void 0 !== gt ? gt : null, St = Bt(rt.post), kt = void 0 !== rt.pre ? Bt(rt.pre) : St
        } else {
          const tt = Bt(rt);
          St = tt, kt = tt
        }
        return {
          timeFraction: tt,
          lk: this.createLerpMode(Nt),
          pre: kt,
          post: St
        }
      }
      createLerpMode(tt) {
        return null === tt ? kt.Linear : Dt.LERP_MODE_SCHEMA_MAPPING[tt]
      }
    }

    function dt(tt) {
      return Number.isFinite(tt.timeFraction) && xt(tt.pre) && xt(tt.post)
    }

    function xt(tt) {
      return Number.isFinite(tt[0]) && Number.isFinite(tt[1]) && Number.isFinite(tt[2])
    }

    function nt(tt, rt, Bt, kt, St, Nt, gt, Lt) {
      const Yt = Nt - rt,
        Dt = Nt - kt,
        dt = Lt - kt,
        xt = [null, null, null];
      for (let nt = 0; nt < xt.length; nt++) xt[nt] = Ut(tt[nt], Bt[nt], St[nt], gt[nt], Yt, dt);
      return {
        ek: Dt,
        Hk: xt
      }
    }

    function Ut(tt, rt, Bt, kt, St, gt) {
      return {
        Ik: Nt.c.computeShortestRotation(tt, Bt) / St,
        Gk: Nt.c.computeShortestRotation(rt, kt) / gt,
        delta: Nt.c.computeShortestRotation(rt, Bt)
      }
    }

    function Mt(tt, rt, Bt, kt, St, Nt, gt, Lt) {
      const Yt = Nt - rt,
        Dt = Nt - kt,
        dt = Lt - kt,
        xt = [null, null, null];
      for (let nt = 0; nt < xt.length; nt++) xt[nt] = {
        Ik: (St[nt] - tt[nt]) / Yt,
        Gk: (gt[nt] - Bt[nt]) / dt,
        delta: St[nt] - Bt[nt]
      };
      return {
        ek: Dt,
        Hk: xt
      }
    }

    function it(tt) {
      return Wt("number" === typeof tt ? [tt, tt, tt] : tt)
    }

    function Wt(tt) {
      return [ft(tt[0]), ft(tt[1]), ft(tt[2])]
    }

    function ft(tt) {
      return Number.isFinite(tt) ? Math.min(16, Math.max(-16, tt)) : tt
    }

    function Kt(tt) {
      const [rt, Bt, kt] = tt, St = -(0, gt.h)(rt), Lt = -(0, gt.h)(Bt), Yt = (0, gt.h)(kt), Dt = Nt.c.quaternionFromEulerZYX(St, Lt, Yt);
      return Nt.c.eulerYXZFromQuaternion(Dt)
    }
    Dt.LERP_MODE_SCHEMA_MAPPING = {
      linear: kt.Linear,
      catmullrom: kt.CatmullRomSpline
    };
    const Zt = 1 / 16;

    function Xt(tt) {
      return [-tt[0] * Zt, tt[1] * Zt, tt[2] * Zt]
    }

    function Qt(tt) {
      const [rt, Bt, kt] = tt;
      return [rt >= 0 ? Math.PI - rt : -Math.PI - rt, wt(Bt + Math.PI), wt(kt + Math.PI)]
    }

    function wt(tt) {
      return Nt.c.mod(tt + Math.PI, 2 * Math.PI) - Math.PI
    }

    function ht(tt, rt) {
      return Math.abs(Nt.c.computeShortestRotation(tt[0], rt[0])) + Math.abs(Nt.c.computeShortestRotation(tt[1], rt[1])) + Math.abs(Nt.c.computeShortestRotation(tt[2], rt[2]))
    }
    const Ot = new Yt
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);