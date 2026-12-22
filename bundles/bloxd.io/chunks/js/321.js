export const id = 321;
export const ids = [321];
export const modules = {
  42037: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => hk,
      d: () => ck
    });
    const Qk = new WeakMap;

    function hk(kk, mk) {
      return Qk.set(kk, mk), kk
    }

    function ck(kk) {
      var mk;
      return null !== (mk = Qk.get(kk)) && void 0 !== mk ? mk : null
    }
  },
  42040: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Hk
    });
    let Qk = function(kk) {
        return kk[kk.Linear = 0] = "Linear", kk[kk.CatmullRomSpline = 1] = "CatmullRomSpline", kk
      }({}),
      hk = function(kk) {
        return kk[kk.NoLoop = 0] = "NoLoop", kk[kk.LoopOnLastFrame = 1] = "LoopOnLastFrame", kk[kk.HoldOnLastFrame = 2] = "HoldOnLastFrame", kk
      }({});
    var ck = Gk(450),
      xk = Gk(2542);

    function Hk(kk) {
      if ("Oc" in kk) return Lk.createAnimationScript(kk);
      return new dk(kk).createAnimationScript()
    }
    class Jk {
      createAnimationScript(kk) {
        const {
          Oc: mk,
          loop: Gk,
          bc: Qk
        } = kk;
        return {
          Oc: Math.round(mk),
          Kc: this.createLoopMode(null !== Gk && void 0 !== Gk && Gk),
          bc: this.createNodeSkeletonAnimationScript(null !== Qk && void 0 !== Qk ? Qk : null)
        }
      }
      createLoopMode(kk) {
        switch (kk) {
          case !1:
            return hk.NoLoop;
          case !0:
            return hk.LoopOnLastFrame;
          case "hold-on-last-frame":
            return hk.HoldOnLastFrame
        }
        throw new Error(`Invalid loop mode schema: ${kk}`)
      }
      createNodeSkeletonAnimationScript(kk) {
        if (null === kk) return null;
        const mk = {};
        for (const Gk in kk) {
          const Qk = kk[Gk];
          mk[Gk] = this.createNodeAnimationScript(Qk)
        }
        return mk
      }
      createNodeAnimationScript(kk) {
        const {
          timeline: mk
        } = kk, Gk = mk.filter((kk => Number.isFinite(kk.timeFraction)));
        return Gk.sort(((kk, mk) => kk.timeFraction - mk.timeFraction)), {
          rotation: this.createTimelineFromKeyframes(Gk, "rotation", Mk),
          position: this.createTimelineFromKeyframes(Gk, "position", ek),
          scale: this.createTimelineFromKeyframes(Gk, "scale", ek, Uk)
        }
      }
      createTimelineFromKeyframes(kk, mk, Gk) {
        let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : kk => kk;
        const hk = [];
        for (const dk of kk) {
          const kk = dk[mk];
          if (kk) {
            const mk = this.createAnimationFrameWithoutPrecomputes(dk.timeFraction, kk, Qk);
            Zk(mk) && hk.push(mk)
          }
        }
        const ck = [];
        for (let dk = 0; dk < hk.length; dk++) {
          var xk, Hk, Jk;
          const kk = hk[dk],
            mk = null !== (xk = hk[dk - 1]) && void 0 !== xk ? xk : kk,
            Qk = null !== (Hk = hk[dk + 1]) && void 0 !== Hk ? Hk : kk,
            Zk = null !== (Jk = hk[dk + 2]) && void 0 !== Jk ? Jk : Qk;
          ck.push({
            ...kk,
            ...Gk(mk.post, mk.timeFraction, kk.post, kk.timeFraction, Qk.pre, Qk.timeFraction, Zk.pre, Zk.timeFraction)
          })
        }
        return ck
      }
      createAnimationFrameWithoutPrecomputes(kk, mk, Gk) {
        let Qk, hk, ck = null;
        var xk;
        if ("object" === typeof mk && "point" in mk) ck = null !== (xk = mk.Nc) && void 0 !== xk ? xk : null, Qk = mk.point, hk = mk.point;
        else if ("object" === typeof mk && "pre" in mk) {
          var Hk;
          ck = null !== (Hk = mk.Nc) && void 0 !== Hk ? Hk : null, Qk = mk.pre, hk = mk.post
        } else Qk = mk, hk = mk;
        return {
          timeFraction: kk,
          Nc: this.createLerpMode(ck),
          pre: Gk(Qk),
          post: Gk(hk)
        }
      }
      createLerpMode(kk) {
        return null === kk ? Qk.Linear : Jk.LERP_MODE_SCHEMA_MAPPING[kk]
      }
    }
    Jk.LERP_MODE_SCHEMA_MAPPING = {
      linear: Qk.Linear,
      "catmull-rom-spline": Qk.CatmullRomSpline
    };
    class dk {
      constructor(kk) {
        this.animationSchema = kk
      }
      createAnimationScript() {
        const {
          animation_length: kk,
          loop: mk,
          bones: Gk
        } = this.animationSchema;
        return {
          Oc: Math.round(1e3 * kk),
          Kc: this.createLoopMode(null !== mk && void 0 !== mk && mk),
          bc: this.createNodeSkeletonAnimationScript(null !== Gk && void 0 !== Gk ? Gk : null)
        }
      }
      createLoopMode(kk) {
        switch (kk) {
          case !1:
            return hk.NoLoop;
          case !0:
            return hk.LoopOnLastFrame;
          case "hold_on_last_frame":
            return hk.HoldOnLastFrame
        }
        throw new Error(`Invalid Blockbench loop mode schema: ${kk}`)
      }
      createNodeSkeletonAnimationScript(kk) {
        if (null === kk) return null;
        const mk = {};
        for (const Gk in kk) {
          const Qk = kk[Gk];
          mk[Gk] = this.createNodeAnimationScript(Qk)
        }
        return mk
      }
      createNodeAnimationScript(kk) {
        const {
          rotation: mk,
          position: Gk,
          scale: Qk
        } = kk;
        return {
          rotation: this.createAnimationTimeline(null !== mk && void 0 !== mk ? mk : null, lk, Mk, !0),
          position: this.createAnimationTimeline(null !== Gk && void 0 !== Gk ? Gk : null, qk, ek, !1),
          scale: this.createAnimationTimeline(null !== Qk && void 0 !== Qk ? Qk : null, Xk, ek, !1)
        }
      }
      createAnimationTimeline(kk, mk, Gk, Qk) {
        if (null === kk) return [];
        (Array.isArray(kk) || "number" === typeof kk) && (kk = {
          "0.0": kk
        });
        const hk = Object.entries(kk).map((kk => {
          let [Gk, Qk] = kk;
          const hk = Number(Gk) / this.animationSchema.animation_length;
          return this.createAnimationFrameWithoutPrecomputes(hk, Qk, mk)
        })).filter(Zk);
        hk.sort(((kk, mk) => kk.timeFraction - mk.timeFraction)), Qk && function(kk) {
          for (let mk = 1; mk < kk.length; mk++) {
            const Gk = kk[mk - 1].post,
              Qk = kk[mk],
              hk = Ck(Qk.pre),
              ck = Ck(Qk.post),
              xk = Pk(Gk, Qk.pre);
            Pk(Gk, hk) < xk && (kk[mk] = {
              ...Qk,
              pre: hk,
              post: ck
            })
          }
        }(hk);
        const ck = [];
        for (let dk = 0; dk < hk.length; dk++) {
          var xk, Hk, Jk;
          const kk = hk[dk],
            mk = null !== (xk = hk[dk - 1]) && void 0 !== xk ? xk : kk,
            Qk = null !== (Hk = hk[dk + 1]) && void 0 !== Hk ? Hk : kk,
            Zk = null !== (Jk = hk[dk + 2]) && void 0 !== Jk ? Jk : Qk;
          ck.push({
            ...kk,
            ...Gk(mk.post, mk.timeFraction, kk.post, kk.timeFraction, Qk.pre, Qk.timeFraction, Zk.pre, Zk.timeFraction)
          })
        }
        return ck
      }
      createAnimationFrameWithoutPrecomputes(kk, mk, Gk) {
        let Qk, hk, ck = null;
        if ("object" === typeof mk && "post" in mk) {
          var xk;
          ck = null !== (xk = mk.lerp_mode) && void 0 !== xk ? xk : null, hk = Gk(mk.post), Qk = void 0 !== mk.pre ? Gk(mk.pre) : hk
        } else {
          const kk = Gk(mk);
          hk = kk, Qk = kk
        }
        return {
          timeFraction: kk,
          Nc: this.createLerpMode(ck),
          pre: Qk,
          post: hk
        }
      }
      createLerpMode(kk) {
        return null === kk ? Qk.Linear : dk.LERP_MODE_SCHEMA_MAPPING[kk]
      }
    }

    function Zk(kk) {
      return Number.isFinite(kk.timeFraction) && jk(kk.pre) && jk(kk.post)
    }

    function jk(kk) {
      return Number.isFinite(kk[0]) && Number.isFinite(kk[1]) && Number.isFinite(kk[2])
    }

    function Mk(kk, mk, Gk, Qk, hk, ck, xk, Hk) {
      const Jk = ck - mk,
        dk = ck - Qk,
        Zk = Hk - Qk,
        jk = [null, null, null];
      for (let Mk = 0; Mk < jk.length; Mk++) jk[Mk] = nk(kk[Mk], Gk[Mk], hk[Mk], xk[Mk], Jk, Zk);
      return {
        Wc: dk,
        Vc: jk
      }
    }

    function nk(kk, mk, Gk, Qk, hk, xk) {
      return {
        Ac: ck.d.computeShortestRotation(kk, Gk) / hk,
        yc: ck.d.computeShortestRotation(mk, Qk) / xk,
        delta: ck.d.computeShortestRotation(mk, Gk)
      }
    }

    function ek(kk, mk, Gk, Qk, hk, ck, xk, Hk) {
      const Jk = ck - mk,
        dk = ck - Qk,
        Zk = Hk - Qk,
        jk = [null, null, null];
      for (let Mk = 0; Mk < jk.length; Mk++) jk[Mk] = {
        Ac: (hk[Mk] - kk[Mk]) / Jk,
        yc: (xk[Mk] - Gk[Mk]) / Zk,
        delta: hk[Mk] - Gk[Mk]
      };
      return {
        Wc: dk,
        Vc: jk
      }
    }

    function Xk(kk) {
      return Uk("number" === typeof kk ? [kk, kk, kk] : kk)
    }

    function Uk(kk) {
      return [gk(kk[0]), gk(kk[1]), gk(kk[2])]
    }

    function gk(kk) {
      return Number.isFinite(kk) ? Math.min(16, Math.max(-16, kk)) : kk
    }

    function lk(kk) {
      const [mk, Gk, Qk] = kk, hk = -(0, xk.j)(mk), Hk = -(0, xk.j)(Gk), Jk = (0, xk.j)(Qk), dk = ck.d.quaternionFromEulerZYX(hk, Hk, Jk);
      return ck.d.eulerYXZFromQuaternion(dk)
    }
    dk.LERP_MODE_SCHEMA_MAPPING = {
      linear: Qk.Linear,
      catmullrom: Qk.CatmullRomSpline
    };
    const pk = 1 / 16;

    function qk(kk) {
      return [-kk[0] * pk, kk[1] * pk, kk[2] * pk]
    }

    function Ck(kk) {
      const [mk, Gk, Qk] = kk;
      return [mk >= 0 ? Math.PI - mk : -Math.PI - mk, Rk(Gk + Math.PI), Rk(Qk + Math.PI)]
    }

    function Rk(kk) {
      return ck.d.mod(kk + Math.PI, 2 * Math.PI) - Math.PI
    }

    function Pk(kk, mk) {
      return Math.abs(ck.d.computeShortestRotation(kk[0], mk[0])) + Math.abs(ck.d.computeShortestRotation(kk[1], mk[1])) + Math.abs(ck.d.computeShortestRotation(kk[2], mk[2]))
    }
    const Lk = new Jk
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);