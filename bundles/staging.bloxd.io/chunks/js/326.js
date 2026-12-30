export const id = 326;
export const ids = [326];
export const modules = {
  42702: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Kw,
      f: () => ow
    });
    const sw = new WeakMap;

    function Kw(ww, dw) {
      return sw.set(ww, dw), ww
    }

    function ow(ww) {
      var dw;
      return null !== (dw = sw.get(ww)) && void 0 !== dw ? dw : null
    }
  },
  42707: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Ow
    });
    let sw = function(ww) {
        return ww[ww.Linear = 0] = "Linear", ww[ww.CatmullRomSpline = 1] = "CatmullRomSpline", ww
      }({}),
      Kw = function(ww) {
        return ww[ww.NoLoop = 0] = "NoLoop", ww[ww.LoopOnLastFrame = 1] = "LoopOnLastFrame", ww[ww.HoldOnLastFrame = 2] = "HoldOnLastFrame", ww
      }({});
    var ow = xw(161),
      vw = xw(2792);

    function Ow(ww) {
      if ("Bs" in ww) return Ew.createAnimationScript(ww);
      return new Sw(ww).createAnimationScript()
    }
    class Ww {
      createAnimationScript(ww) {
        const {
          Bs: dw,
          loop: xw,
          gs: sw
        } = ww;
        return {
          Bs: Math.round(dw),
          Ls: this.createLoopMode(null !== xw && void 0 !== xw && xw),
          gs: this.createNodeSkeletonAnimationScript(null !== sw && void 0 !== sw ? sw : null)
        }
      }
      createLoopMode(ww) {
        switch (ww) {
          case !1:
            return Kw.NoLoop;
          case !0:
            return Kw.LoopOnLastFrame;
          case "hold-on-last-frame":
            return Kw.HoldOnLastFrame
        }
        throw new Error(`Invalid loop mode schema: ${ww}`)
      }
      createNodeSkeletonAnimationScript(ww) {
        if (null === ww) return null;
        const dw = {};
        for (const xw in ww) {
          const sw = ww[xw];
          dw[xw] = this.createNodeAnimationScript(sw)
        }
        return dw
      }
      createNodeAnimationScript(ww) {
        const {
          timeline: dw
        } = ww, xw = dw.filter((ww => Number.isFinite(ww.timeFraction)));
        return xw.sort(((ww, dw) => ww.timeFraction - dw.timeFraction)), {
          rotation: this.createTimelineFromKeyframes(xw, "rotation", bw),
          position: this.createTimelineFromKeyframes(xw, "position", Dw),
          scale: this.createTimelineFromKeyframes(xw, "scale", Dw, tw)
        }
      }
      createTimelineFromKeyframes(ww, dw, xw) {
        let sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ww => ww;
        const Kw = [];
        for (const Sw of ww) {
          const ww = Sw[dw];
          if (ww) {
            const dw = this.createAnimationFrameWithoutPrecomputes(Sw.timeFraction, ww, sw);
            Cw(dw) && Kw.push(dw)
          }
        }
        const ow = [];
        for (let Sw = 0; Sw < Kw.length; Sw++) {
          var vw, Ow, Ww;
          const ww = Kw[Sw],
            dw = null !== (vw = Kw[Sw - 1]) && void 0 !== vw ? vw : ww,
            sw = null !== (Ow = Kw[Sw + 1]) && void 0 !== Ow ? Ow : ww,
            Cw = null !== (Ww = Kw[Sw + 2]) && void 0 !== Ww ? Ww : sw;
          ow.push({
            ...ww,
            ...xw(dw.post, dw.timeFraction, ww.post, ww.timeFraction, sw.pre, sw.timeFraction, Cw.pre, Cw.timeFraction)
          })
        }
        return ow
      }
      createAnimationFrameWithoutPrecomputes(ww, dw, xw) {
        let sw, Kw, ow = null;
        var vw;
        if ("object" === typeof dw && "point" in dw) ow = null !== (vw = dw.xK) && void 0 !== vw ? vw : null, sw = dw.point, Kw = dw.point;
        else if ("object" === typeof dw && "pre" in dw) {
          var Ow;
          ow = null !== (Ow = dw.xK) && void 0 !== Ow ? Ow : null, sw = dw.pre, Kw = dw.post
        } else sw = dw, Kw = dw;
        return {
          timeFraction: ww,
          xK: this.createLerpMode(ow),
          pre: xw(sw),
          post: xw(Kw)
        }
      }
      createLerpMode(ww) {
        return null === ww ? sw.Linear : Ww.LERP_MODE_SCHEMA_MAPPING[ww]
      }
    }
    Ww.LERP_MODE_SCHEMA_MAPPING = {
      linear: sw.Linear,
      "catmull-rom-spline": sw.CatmullRomSpline
    };
    class Sw {
      constructor(ww) {
        this.animationSchema = ww
      }
      createAnimationScript() {
        const {
          animation_length: ww,
          loop: dw,
          bones: xw
        } = this.animationSchema;
        return {
          Bs: Math.round(1e3 * ww),
          Ls: this.createLoopMode(null !== dw && void 0 !== dw && dw),
          gs: this.createNodeSkeletonAnimationScript(null !== xw && void 0 !== xw ? xw : null)
        }
      }
      createLoopMode(ww) {
        switch (ww) {
          case !1:
            return Kw.NoLoop;
          case !0:
            return Kw.LoopOnLastFrame;
          case "hold_on_last_frame":
            return Kw.HoldOnLastFrame
        }
        throw new Error(`Invalid Blockbench loop mode schema: ${ww}`)
      }
      createNodeSkeletonAnimationScript(ww) {
        if (null === ww) return null;
        const dw = {};
        for (const xw in ww) {
          const sw = ww[xw];
          dw[xw] = this.createNodeAnimationScript(sw)
        }
        return dw
      }
      createNodeAnimationScript(ww) {
        const {
          rotation: dw,
          position: xw,
          scale: sw
        } = ww;
        return {
          rotation: this.createAnimationTimeline(null !== dw && void 0 !== dw ? dw : null, nw, bw, !0),
          position: this.createAnimationTimeline(null !== xw && void 0 !== xw ? xw : null, Iw, Dw, !1),
          scale: this.createAnimationTimeline(null !== sw && void 0 !== sw ? sw : null, Yw, Dw, !1)
        }
      }
      createAnimationTimeline(ww, dw, xw, sw) {
        if (null === ww) return [];
        (Array.isArray(ww) || "number" === typeof ww) && (ww = {
          "0.0": ww
        });
        const Kw = Object.entries(ww).map((ww => {
          let [xw, sw] = ww;
          const Kw = Number(xw) / this.animationSchema.animation_length;
          return this.createAnimationFrameWithoutPrecomputes(Kw, sw, dw)
        })).filter(Cw);
        Kw.sort(((ww, dw) => ww.timeFraction - dw.timeFraction)), sw && function(ww) {
          for (let dw = 1; dw < ww.length; dw++) {
            const xw = ww[dw - 1].post,
              sw = ww[dw],
              Kw = Nw(sw.pre),
              ow = Nw(sw.post),
              vw = yw(xw, sw.pre);
            yw(xw, Kw) < vw && (ww[dw] = {
              ...sw,
              pre: Kw,
              post: ow
            })
          }
        }(Kw);
        const ow = [];
        for (let Sw = 0; Sw < Kw.length; Sw++) {
          var vw, Ow, Ww;
          const ww = Kw[Sw],
            dw = null !== (vw = Kw[Sw - 1]) && void 0 !== vw ? vw : ww,
            sw = null !== (Ow = Kw[Sw + 1]) && void 0 !== Ow ? Ow : ww,
            Cw = null !== (Ww = Kw[Sw + 2]) && void 0 !== Ww ? Ww : sw;
          ow.push({
            ...ww,
            ...xw(dw.post, dw.timeFraction, ww.post, ww.timeFraction, sw.pre, sw.timeFraction, Cw.pre, Cw.timeFraction)
          })
        }
        return ow
      }
      createAnimationFrameWithoutPrecomputes(ww, dw, xw) {
        let sw, Kw, ow = null;
        if ("object" === typeof dw && "post" in dw) {
          var vw;
          ow = null !== (vw = dw.lerp_mode) && void 0 !== vw ? vw : null, Kw = xw(dw.post), sw = void 0 !== dw.pre ? xw(dw.pre) : Kw
        } else {
          const ww = xw(dw);
          Kw = ww, sw = ww
        }
        return {
          timeFraction: ww,
          xK: this.createLerpMode(ow),
          pre: sw,
          post: Kw
        }
      }
      createLerpMode(ww) {
        return null === ww ? sw.Linear : Sw.LERP_MODE_SCHEMA_MAPPING[ww]
      }
    }

    function Cw(ww) {
      return Number.isFinite(ww.timeFraction) && Hw(ww.pre) && Hw(ww.post)
    }

    function Hw(ww) {
      return Number.isFinite(ww[0]) && Number.isFinite(ww[1]) && Number.isFinite(ww[2])
    }

    function bw(ww, dw, xw, sw, Kw, ow, vw, Ow) {
      const Ww = ow - dw,
        Sw = ow - sw,
        Cw = Ow - sw,
        Hw = [null, null, null];
      for (let bw = 0; bw < Hw.length; bw++) Hw[bw] = mw(ww[bw], xw[bw], Kw[bw], vw[bw], Ww, Cw);
      return {
        sK: Sw,
        KK: Hw
      }
    }

    function mw(ww, dw, xw, sw, Kw, vw) {
      return {
        vK: ow.d.computeShortestRotation(ww, xw) / Kw,
        WK: ow.d.computeShortestRotation(dw, sw) / vw,
        delta: ow.d.computeShortestRotation(dw, xw)
      }
    }

    function Dw(ww, dw, xw, sw, Kw, ow, vw, Ow) {
      const Ww = ow - dw,
        Sw = ow - sw,
        Cw = Ow - sw,
        Hw = [null, null, null];
      for (let bw = 0; bw < Hw.length; bw++) Hw[bw] = {
        vK: (Kw[bw] - ww[bw]) / Ww,
        WK: (vw[bw] - xw[bw]) / Cw,
        delta: Kw[bw] - xw[bw]
      };
      return {
        sK: Sw,
        KK: Hw
      }
    }

    function Yw(ww) {
      return tw("number" === typeof ww ? [ww, ww, ww] : ww)
    }

    function tw(ww) {
      return [Mw(ww[0]), Mw(ww[1]), Mw(ww[2])]
    }

    function Mw(ww) {
      return Number.isFinite(ww) ? Math.min(16, Math.max(-16, ww)) : ww
    }

    function nw(ww) {
      const [dw, xw, sw] = ww, Kw = -(0, vw.l)(dw), Ow = -(0, vw.l)(xw), Ww = (0, vw.l)(sw), Sw = ow.d.quaternionFromEulerZYX(Kw, Ow, Ww);
      return ow.d.eulerYXZFromQuaternion(Sw)
    }
    Sw.LERP_MODE_SCHEMA_MAPPING = {
      linear: sw.Linear,
      catmullrom: sw.CatmullRomSpline
    };
    const Vw = 1 / 16;

    function Iw(ww) {
      return [-ww[0] * Vw, ww[1] * Vw, ww[2] * Vw]
    }

    function Nw(ww) {
      const [dw, xw, sw] = ww;
      return [dw >= 0 ? Math.PI - dw : -Math.PI - dw, Pw(xw + Math.PI), Pw(sw + Math.PI)]
    }

    function Pw(ww) {
      return ow.d.mod(ww + Math.PI, 2 * Math.PI) - Math.PI
    }

    function yw(ww, dw) {
      return Math.abs(ow.d.computeShortestRotation(ww[0], dw[0])) + Math.abs(ow.d.computeShortestRotation(ww[1], dw[1])) + Math.abs(ow.d.computeShortestRotation(ww[2], dw[2]))
    }
    const Ew = new Ww
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);