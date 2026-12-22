export const id = 321;
export const ids = [321];
export const modules = {
  42168: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => VF,
      e: () => UF
    });
    const EF = new WeakMap;

    function VF(FF, LF) {
      return EF.set(FF, LF), FF
    }

    function UF(FF) {
      var LF;
      return null !== (LF = EF.get(FF)) && void 0 !== LF ? LF : null
    }
  },
  42172: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => pF
    });
    let EF = function(FF) {
        return FF[FF.Linear = 0] = "Linear", FF[FF.CatmullRomSpline = 1] = "CatmullRomSpline", FF
      }({}),
      VF = function(FF) {
        return FF[FF.NoLoop = 0] = "NoLoop", FF[FF.LoopOnLastFrame = 1] = "LoopOnLastFrame", FF[FF.HoldOnLastFrame = 2] = "HoldOnLastFrame", FF
      }({});
    var UF = yF(439),
      ZF = yF(2589);

    function pF(FF) {
      if ("XU" in FF) return qF.createAnimationScript(FF);
      return new HF(FF).createAnimationScript()
    }
    class uF {
      createAnimationScript(FF) {
        const {
          XU: LF,
          loop: yF,
          PU: EF
        } = FF;
        return {
          XU: Math.round(LF),
          kU: this.createLoopMode(null !== yF && void 0 !== yF && yF),
          PU: this.createNodeSkeletonAnimationScript(null !== EF && void 0 !== EF ? EF : null)
        }
      }
      createLoopMode(FF) {
        switch (FF) {
          case !1:
            return VF.NoLoop;
          case !0:
            return VF.LoopOnLastFrame;
          case "hold-on-last-frame":
            return VF.HoldOnLastFrame
        }
        throw new Error(`Invalid loop mode schema: ${FF}`)
      }
      createNodeSkeletonAnimationScript(FF) {
        if (null === FF) return null;
        const LF = {};
        for (const yF in FF) {
          const EF = FF[yF];
          LF[yF] = this.createNodeAnimationScript(EF)
        }
        return LF
      }
      createNodeAnimationScript(FF) {
        const {
          timeline: LF
        } = FF, yF = LF.filter((FF => Number.isFinite(FF.timeFraction)));
        return yF.sort(((FF, LF) => FF.timeFraction - LF.timeFraction)), {
          rotation: this.createTimelineFromKeyframes(yF, "rotation", AF),
          position: this.createTimelineFromKeyframes(yF, "position", JF),
          scale: this.createTimelineFromKeyframes(yF, "scale", JF, eF)
        }
      }
      createTimelineFromKeyframes(FF, LF, yF) {
        let EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : FF => FF;
        const VF = [];
        for (const HF of FF) {
          const FF = HF[LF];
          if (FF) {
            const LF = this.createAnimationFrameWithoutPrecomputes(HF.timeFraction, FF, EF);
            NF(LF) && VF.push(LF)
          }
        }
        const UF = [];
        for (let HF = 0; HF < VF.length; HF++) {
          var ZF, pF, uF;
          const FF = VF[HF],
            LF = null !== (ZF = VF[HF - 1]) && void 0 !== ZF ? ZF : FF,
            EF = null !== (pF = VF[HF + 1]) && void 0 !== pF ? pF : FF,
            NF = null !== (uF = VF[HF + 2]) && void 0 !== uF ? uF : EF;
          UF.push({
            ...FF,
            ...yF(LF.post, LF.timeFraction, FF.post, FF.timeFraction, EF.pre, EF.timeFraction, NF.pre, NF.timeFraction)
          })
        }
        return UF
      }
      createAnimationFrameWithoutPrecomputes(FF, LF, yF) {
        let EF, VF, UF = null;
        var ZF;
        if ("object" === typeof LF && "point" in LF) UF = null !== (ZF = LF.DU) && void 0 !== ZF ? ZF : null, EF = LF.point, VF = LF.point;
        else if ("object" === typeof LF && "pre" in LF) {
          var pF;
          UF = null !== (pF = LF.DU) && void 0 !== pF ? pF : null, EF = LF.pre, VF = LF.post
        } else EF = LF, VF = LF;
        return {
          timeFraction: FF,
          DU: this.createLerpMode(UF),
          pre: yF(EF),
          post: yF(VF)
        }
      }
      createLerpMode(FF) {
        return null === FF ? EF.Linear : uF.LERP_MODE_SCHEMA_MAPPING[FF]
      }
    }
    uF.LERP_MODE_SCHEMA_MAPPING = {
      linear: EF.Linear,
      "catmull-rom-spline": EF.CatmullRomSpline
    };
    class HF {
      constructor(FF) {
        this.animationSchema = FF
      }
      createAnimationScript() {
        const {
          animation_length: FF,
          loop: LF,
          bones: yF
        } = this.animationSchema;
        return {
          XU: Math.round(1e3 * FF),
          kU: this.createLoopMode(null !== LF && void 0 !== LF && LF),
          PU: this.createNodeSkeletonAnimationScript(null !== yF && void 0 !== yF ? yF : null)
        }
      }
      createLoopMode(FF) {
        switch (FF) {
          case !1:
            return VF.NoLoop;
          case !0:
            return VF.LoopOnLastFrame;
          case "hold_on_last_frame":
            return VF.HoldOnLastFrame
        }
        throw new Error(`Invalid Blockbench loop mode schema: ${FF}`)
      }
      createNodeSkeletonAnimationScript(FF) {
        if (null === FF) return null;
        const LF = {};
        for (const yF in FF) {
          const EF = FF[yF];
          LF[yF] = this.createNodeAnimationScript(EF)
        }
        return LF
      }
      createNodeAnimationScript(FF) {
        const {
          rotation: LF,
          position: yF,
          scale: EF
        } = FF;
        return {
          rotation: this.createAnimationTimeline(null !== LF && void 0 !== LF ? LF : null, vF, AF, !0),
          position: this.createAnimationTimeline(null !== yF && void 0 !== yF ? yF : null, MF, JF, !1),
          scale: this.createAnimationTimeline(null !== EF && void 0 !== EF ? EF : null, GF, JF, !1)
        }
      }
      createAnimationTimeline(FF, LF, yF, EF) {
        if (null === FF) return [];
        (Array.isArray(FF) || "number" === typeof FF) && (FF = {
          "0.0": FF
        });
        const VF = Object.entries(FF).map((FF => {
          let [yF, EF] = FF;
          const VF = Number(yF) / this.animationSchema.animation_length;
          return this.createAnimationFrameWithoutPrecomputes(VF, EF, LF)
        })).filter(NF);
        VF.sort(((FF, LF) => FF.timeFraction - LF.timeFraction)), EF && function(FF) {
          for (let LF = 1; LF < FF.length; LF++) {
            const yF = FF[LF - 1].post,
              EF = FF[LF],
              VF = wF(EF.pre),
              UF = wF(EF.post),
              ZF = RF(yF, EF.pre);
            RF(yF, VF) < ZF && (FF[LF] = {
              ...EF,
              pre: VF,
              post: UF
            })
          }
        }(VF);
        const UF = [];
        for (let HF = 0; HF < VF.length; HF++) {
          var ZF, pF, uF;
          const FF = VF[HF],
            LF = null !== (ZF = VF[HF - 1]) && void 0 !== ZF ? ZF : FF,
            EF = null !== (pF = VF[HF + 1]) && void 0 !== pF ? pF : FF,
            NF = null !== (uF = VF[HF + 2]) && void 0 !== uF ? uF : EF;
          UF.push({
            ...FF,
            ...yF(LF.post, LF.timeFraction, FF.post, FF.timeFraction, EF.pre, EF.timeFraction, NF.pre, NF.timeFraction)
          })
        }
        return UF
      }
      createAnimationFrameWithoutPrecomputes(FF, LF, yF) {
        let EF, VF, UF = null;
        if ("object" === typeof LF && "post" in LF) {
          var ZF;
          UF = null !== (ZF = LF.lerp_mode) && void 0 !== ZF ? ZF : null, VF = yF(LF.post), EF = void 0 !== LF.pre ? yF(LF.pre) : VF
        } else {
          const FF = yF(LF);
          VF = FF, EF = FF
        }
        return {
          timeFraction: FF,
          DU: this.createLerpMode(UF),
          pre: EF,
          post: VF
        }
      }
      createLerpMode(FF) {
        return null === FF ? EF.Linear : HF.LERP_MODE_SCHEMA_MAPPING[FF]
      }
    }

    function NF(FF) {
      return Number.isFinite(FF.timeFraction) && rF(FF.pre) && rF(FF.post)
    }

    function rF(FF) {
      return Number.isFinite(FF[0]) && Number.isFinite(FF[1]) && Number.isFinite(FF[2])
    }

    function AF(FF, LF, yF, EF, VF, UF, ZF, pF) {
      const uF = UF - LF,
        HF = UF - EF,
        NF = pF - EF,
        rF = [null, null, null];
      for (let AF = 0; AF < rF.length; AF++) rF[AF] = CF(FF[AF], yF[AF], VF[AF], ZF[AF], uF, NF);
      return {
        WU: HF,
        KU: rF
      }
    }

    function CF(FF, LF, yF, EF, VF, ZF) {
      return {
        mU: UF.b.computeShortestRotation(FF, yF) / VF,
        hU: UF.b.computeShortestRotation(LF, EF) / ZF,
        delta: UF.b.computeShortestRotation(LF, yF)
      }
    }

    function JF(FF, LF, yF, EF, VF, UF, ZF, pF) {
      const uF = UF - LF,
        HF = UF - EF,
        NF = pF - EF,
        rF = [null, null, null];
      for (let AF = 0; AF < rF.length; AF++) rF[AF] = {
        mU: (VF[AF] - FF[AF]) / uF,
        hU: (ZF[AF] - yF[AF]) / NF,
        delta: VF[AF] - yF[AF]
      };
      return {
        WU: HF,
        KU: rF
      }
    }

    function GF(FF) {
      return eF("number" === typeof FF ? [FF, FF, FF] : FF)
    }

    function eF(FF) {
      return [bF(FF[0]), bF(FF[1]), bF(FF[2])]
    }

    function bF(FF) {
      return Number.isFinite(FF) ? Math.min(16, Math.max(-16, FF)) : FF
    }

    function vF(FF) {
      const [LF, yF, EF] = FF, VF = -(0, ZF.h)(LF), pF = -(0, ZF.h)(yF), uF = (0, ZF.h)(EF), HF = UF.b.quaternionFromEulerZYX(VF, pF, uF);
      return UF.b.eulerYXZFromQuaternion(HF)
    }
    HF.LERP_MODE_SCHEMA_MAPPING = {
      linear: EF.Linear,
      catmullrom: EF.CatmullRomSpline
    };
    const QF = 1 / 16;

    function MF(FF) {
      return [-FF[0] * QF, FF[1] * QF, FF[2] * QF]
    }

    function wF(FF) {
      const [LF, yF, EF] = FF;
      return [LF >= 0 ? Math.PI - LF : -Math.PI - LF, aF(yF + Math.PI), aF(EF + Math.PI)]
    }

    function aF(FF) {
      return UF.b.mod(FF + Math.PI, 2 * Math.PI) - Math.PI
    }

    function RF(FF, LF) {
      return Math.abs(UF.b.computeShortestRotation(FF[0], LF[0])) + Math.abs(UF.b.computeShortestRotation(FF[1], LF[1])) + Math.abs(UF.b.computeShortestRotation(FF[2], LF[2]))
    }
    const qF = new uF
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);