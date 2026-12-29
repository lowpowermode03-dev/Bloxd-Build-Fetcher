export const id = 326;
export const ids = [326];
export const modules = {
  42648: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Vh,
      e: () => kh
    });
    const xh = new WeakMap;

    function Vh(hh, bh) {
      return xh.set(hh, bh), hh
    }

    function kh(hh) {
      var bh;
      return null !== (bh = xh.get(hh)) && void 0 !== bh ? bh : null
    }
  },
  42657: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => vh
    });
    let xh = function(hh) {
        return hh[hh.Linear = 0] = "Linear", hh[hh.CatmullRomSpline = 1] = "CatmullRomSpline", hh
      }({}),
      Vh = function(hh) {
        return hh[hh.NoLoop = 0] = "NoLoop", hh[hh.LoopOnLastFrame = 1] = "LoopOnLastFrame", hh[hh.HoldOnLastFrame = 2] = "HoldOnLastFrame", hh
      }({});
    var kh = Bh(133),
      Oh = Bh(2598);

    function vh(hh) {
      if ("qx" in hh) return Yh.createAnimationScript(hh);
      return new Rh(hh).createAnimationScript()
    }
    class Zh {
      createAnimationScript(hh) {
        const {
          qx: bh,
          loop: Bh,
          Dx: xh
        } = hh;
        return {
          qx: Math.round(bh),
          zx: this.createLoopMode(null !== Bh && void 0 !== Bh && Bh),
          Dx: this.createNodeSkeletonAnimationScript(null !== xh && void 0 !== xh ? xh : null)
        }
      }
      createLoopMode(hh) {
        switch (hh) {
          case !1:
            return Vh.NoLoop;
          case !0:
            return Vh.LoopOnLastFrame;
          case "hold-on-last-frame":
            return Vh.HoldOnLastFrame
        }
        throw new Error(`Invalid loop mode schema: ${hh}`)
      }
      createNodeSkeletonAnimationScript(hh) {
        if (null === hh) return null;
        const bh = {};
        for (const Bh in hh) {
          const xh = hh[Bh];
          bh[Bh] = this.createNodeAnimationScript(xh)
        }
        return bh
      }
      createNodeAnimationScript(hh) {
        const {
          timeline: bh
        } = hh, Bh = bh.filter((hh => Number.isFinite(hh.timeFraction)));
        return Bh.sort(((hh, bh) => hh.timeFraction - bh.timeFraction)), {
          rotation: this.createTimelineFromKeyframes(Bh, "rotation", Wh),
          position: this.createTimelineFromKeyframes(Bh, "position", Hh),
          scale: this.createTimelineFromKeyframes(Bh, "scale", Hh, fh)
        }
      }
      createTimelineFromKeyframes(hh, bh, Bh) {
        let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : hh => hh;
        const Vh = [];
        for (const Rh of hh) {
          const hh = Rh[bh];
          if (hh) {
            const bh = this.createAnimationFrameWithoutPrecomputes(Rh.timeFraction, hh, xh);
            nh(bh) && Vh.push(bh)
          }
        }
        const kh = [];
        for (let Rh = 0; Rh < Vh.length; Rh++) {
          var Oh, vh, Zh;
          const hh = Vh[Rh],
            bh = null !== (Oh = Vh[Rh - 1]) && void 0 !== Oh ? Oh : hh,
            xh = null !== (vh = Vh[Rh + 1]) && void 0 !== vh ? vh : hh,
            nh = null !== (Zh = Vh[Rh + 2]) && void 0 !== Zh ? Zh : xh;
          kh.push({
            ...hh,
            ...Bh(bh.post, bh.timeFraction, hh.post, hh.timeFraction, xh.pre, xh.timeFraction, nh.pre, nh.timeFraction)
          })
        }
        return kh
      }
      createAnimationFrameWithoutPrecomputes(hh, bh, Bh) {
        let xh, Vh, kh = null;
        var Oh;
        if ("object" === typeof bh && "point" in bh) kh = null !== (Oh = bh.yx) && void 0 !== Oh ? Oh : null, xh = bh.point, Vh = bh.point;
        else if ("object" === typeof bh && "pre" in bh) {
          var vh;
          kh = null !== (vh = bh.yx) && void 0 !== vh ? vh : null, xh = bh.pre, Vh = bh.post
        } else xh = bh, Vh = bh;
        return {
          timeFraction: hh,
          yx: this.createLerpMode(kh),
          pre: Bh(xh),
          post: Bh(Vh)
        }
      }
      createLerpMode(hh) {
        return null === hh ? xh.Linear : Zh.LERP_MODE_SCHEMA_MAPPING[hh]
      }
    }
    Zh.LERP_MODE_SCHEMA_MAPPING = {
      linear: xh.Linear,
      "catmull-rom-spline": xh.CatmullRomSpline
    };
    class Rh {
      constructor(hh) {
        this.animationSchema = hh
      }
      createAnimationScript() {
        const {
          animation_length: hh,
          loop: bh,
          bones: Bh
        } = this.animationSchema;
        return {
          qx: Math.round(1e3 * hh),
          zx: this.createLoopMode(null !== bh && void 0 !== bh && bh),
          Dx: this.createNodeSkeletonAnimationScript(null !== Bh && void 0 !== Bh ? Bh : null)
        }
      }
      createLoopMode(hh) {
        switch (hh) {
          case !1:
            return Vh.NoLoop;
          case !0:
            return Vh.LoopOnLastFrame;
          case "hold_on_last_frame":
            return Vh.HoldOnLastFrame
        }
        throw new Error(`Invalid Blockbench loop mode schema: ${hh}`)
      }
      createNodeSkeletonAnimationScript(hh) {
        if (null === hh) return null;
        const bh = {};
        for (const Bh in hh) {
          const xh = hh[Bh];
          bh[Bh] = this.createNodeAnimationScript(xh)
        }
        return bh
      }
      createNodeAnimationScript(hh) {
        const {
          rotation: bh,
          position: Bh,
          scale: xh
        } = hh;
        return {
          rotation: this.createAnimationTimeline(null !== bh && void 0 !== bh ? bh : null, Kh, Wh, !0),
          position: this.createAnimationTimeline(null !== Bh && void 0 !== Bh ? Bh : null, wh, Hh, !1),
          scale: this.createAnimationTimeline(null !== xh && void 0 !== xh ? xh : null, th, Hh, !1)
        }
      }
      createAnimationTimeline(hh, bh, Bh, xh) {
        if (null === hh) return [];
        (Array.isArray(hh) || "number" === typeof hh) && (hh = {
          "0.0": hh
        });
        const Vh = Object.entries(hh).map((hh => {
          let [Bh, xh] = hh;
          const Vh = Number(Bh) / this.animationSchema.animation_length;
          return this.createAnimationFrameWithoutPrecomputes(Vh, xh, bh)
        })).filter(nh);
        Vh.sort(((hh, bh) => hh.timeFraction - bh.timeFraction)), xh && function(hh) {
          for (let bh = 1; bh < hh.length; bh++) {
            const Bh = hh[bh - 1].post,
              xh = hh[bh],
              Vh = lh(xh.pre),
              kh = lh(xh.post),
              Oh = ih(Bh, xh.pre);
            ih(Bh, Vh) < Oh && (hh[bh] = {
              ...xh,
              pre: Vh,
              post: kh
            })
          }
        }(Vh);
        const kh = [];
        for (let Rh = 0; Rh < Vh.length; Rh++) {
          var Oh, vh, Zh;
          const hh = Vh[Rh],
            bh = null !== (Oh = Vh[Rh - 1]) && void 0 !== Oh ? Oh : hh,
            xh = null !== (vh = Vh[Rh + 1]) && void 0 !== vh ? vh : hh,
            nh = null !== (Zh = Vh[Rh + 2]) && void 0 !== Zh ? Zh : xh;
          kh.push({
            ...hh,
            ...Bh(bh.post, bh.timeFraction, hh.post, hh.timeFraction, xh.pre, xh.timeFraction, nh.pre, nh.timeFraction)
          })
        }
        return kh
      }
      createAnimationFrameWithoutPrecomputes(hh, bh, Bh) {
        let xh, Vh, kh = null;
        if ("object" === typeof bh && "post" in bh) {
          var Oh;
          kh = null !== (Oh = bh.lerp_mode) && void 0 !== Oh ? Oh : null, Vh = Bh(bh.post), xh = void 0 !== bh.pre ? Bh(bh.pre) : Vh
        } else {
          const hh = Bh(bh);
          Vh = hh, xh = hh
        }
        return {
          timeFraction: hh,
          yx: this.createLerpMode(kh),
          pre: xh,
          post: Vh
        }
      }
      createLerpMode(hh) {
        return null === hh ? xh.Linear : Rh.LERP_MODE_SCHEMA_MAPPING[hh]
      }
    }

    function nh(hh) {
      return Number.isFinite(hh.timeFraction) && oh(hh.pre) && oh(hh.post)
    }

    function oh(hh) {
      return Number.isFinite(hh[0]) && Number.isFinite(hh[1]) && Number.isFinite(hh[2])
    }

    function Wh(hh, bh, Bh, xh, Vh, kh, Oh, vh) {
      const Zh = kh - bh,
        Rh = kh - xh,
        nh = vh - xh,
        oh = [null, null, null];
      for (let Wh = 0; Wh < oh.length; Wh++) oh[Wh] = Th(hh[Wh], Bh[Wh], Vh[Wh], Oh[Wh], Zh, nh);
      return {
        Px: Rh,
        Ux: oh
      }
    }

    function Th(hh, bh, Bh, xh, Vh, Oh) {
      return {
        Mx: kh.e.computeShortestRotation(hh, Bh) / Vh,
        Ex: kh.e.computeShortestRotation(bh, xh) / Oh,
        delta: kh.e.computeShortestRotation(bh, Bh)
      }
    }

    function Hh(hh, bh, Bh, xh, Vh, kh, Oh, vh) {
      const Zh = kh - bh,
        Rh = kh - xh,
        nh = vh - xh,
        oh = [null, null, null];
      for (let Wh = 0; Wh < oh.length; Wh++) oh[Wh] = {
        Mx: (Vh[Wh] - hh[Wh]) / Zh,
        Ex: (Oh[Wh] - Bh[Wh]) / nh,
        delta: Vh[Wh] - Bh[Wh]
      };
      return {
        Px: Rh,
        Ux: oh
      }
    }

    function th(hh) {
      return fh("number" === typeof hh ? [hh, hh, hh] : hh)
    }

    function fh(hh) {
      return [Xh(hh[0]), Xh(hh[1]), Xh(hh[2])]
    }

    function Xh(hh) {
      return Number.isFinite(hh) ? Math.min(16, Math.max(-16, hh)) : hh
    }

    function Kh(hh) {
      const [bh, Bh, xh] = hh, Vh = -(0, Oh.e)(bh), vh = -(0, Oh.e)(Bh), Zh = (0, Oh.e)(xh), Rh = kh.e.quaternionFromEulerZYX(Vh, vh, Zh);
      return kh.e.eulerYXZFromQuaternion(Rh)
    }
    Rh.LERP_MODE_SCHEMA_MAPPING = {
      linear: xh.Linear,
      catmullrom: xh.CatmullRomSpline
    };
    const mh = 1 / 16;

    function wh(hh) {
      return [-hh[0] * mh, hh[1] * mh, hh[2] * mh]
    }

    function lh(hh) {
      const [bh, Bh, xh] = hh;
      return [bh >= 0 ? Math.PI - bh : -Math.PI - bh, Ch(Bh + Math.PI), Ch(xh + Math.PI)]
    }

    function Ch(hh) {
      return kh.e.mod(hh + Math.PI, 2 * Math.PI) - Math.PI
    }

    function ih(hh, bh) {
      return Math.abs(kh.e.computeShortestRotation(hh[0], bh[0])) + Math.abs(kh.e.computeShortestRotation(hh[1], bh[1])) + Math.abs(kh.e.computeShortestRotation(hh[2], bh[2]))
    }
    const Yh = new Zh
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);