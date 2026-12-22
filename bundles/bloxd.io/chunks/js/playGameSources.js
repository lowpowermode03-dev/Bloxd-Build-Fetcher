export const id = 63;
export const ids = [63];
export const modules = {
  44453: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => uF,
      g: () => UF,
      h: () => VF
    });
    const EF = 6e3;

    function VF(FF, LF) {
      return [Math.floor(FF[0] / LF) * LF, Math.floor(FF[1] / LF) * LF, Math.floor(FF[2] / LF) * LF]
    }

    function UF(FF) {
      const LF = (null !== FF && void 0 !== FF ? FF : "").match(/-?\d+(?:\.\d+)?/g);
      return LF && LF.length >= 3 ? [Number(LF[0]), Number(LF[1]), Number(LF[2])] : null
    }

    function ZF(FF, LF) {
      return FF === LF ? String(FF) : `${FF}-${LF}`
    }

    function pF(FF, LF, yF, EF) {
      const VF = [];
      let UF = new Map;
      for (let ZF = FF[2]; ZF < FF[2] + LF; ZF++) {
        const pF = new Map;
        let uF = FF[0];
        for (; uF < FF[0] + LF;) {
          const VF = EF(uF, yF, ZF);
          let HF = uF;
          for (; HF + 1 < FF[0] + LF && EF(HF + 1, yF, ZF) === VF;) HF++;
          if (null !== VF) {
            const FF = `${uF} ${HF} ${VF}`,
              LF = UF.get(FF);
            LF ? (LF.z1 = ZF, UF.delete(FF), pF.set(FF, LF)) : pF.set(FF, {
              x0: uF,
              x1: HF,
              z0: ZF,
              z1: ZF,
              name: VF
            })
          }
          uF = HF + 1
        }
        VF.push(...UF.values()), UF = pF
      }
      return VF.push(...UF.values()), VF.sort(((FF, LF) => FF.z0 - LF.z0 || FF.x0 - LF.x0)).map((FF => `x${ZF(FF.x0,FF.x1)} z${ZF(FF.z0,FF.z1)} ${FF.name}`))
    }

    function uF(FF, LF, yF, VF) {
      let UF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : EF;
      const uF = [FF[0] + LF - 1, FF[1] + LF - 1, FF[2] + LF - 1],
        HF = null !== VF && VF.every(((LF, yF) => Math.floor(LF) >= FF[yF] && Math.floor(LF) <= uF[yF])),
        NF = [`The chunk from ${FF.join(" ")} to ${uF.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
      null !== VF && NF.push(`The player's feet are at ${VF.map(Math.floor).join(" ")}, ${HF?"in this chunk":"outside this chunk"}.`);
      const rF = [];
      for (let EF = FF[1]; EF <= uF[1]; EF++) {
        const VF = pF(FF, LF, EF, yF).join("; "),
          UF = rF[rF.length - 1];
        (null === UF || void 0 === UF ? void 0 : UF.boxes) === VF ? UF.to = EF : rF.push({
          from: EF,
          to: EF,
          boxes: VF
        })
      }
      const AF = rF.filter((FF => "" !== FF.boxes));
      0 === AF.length && NF.push("It is all air.");
      let CF = NF.join("\n").length;
      for (const EF of AF) {
        const FF = `y${ZF(EF.from,EF.to)}: ${EF.boxes}`;
        if (CF += FF.length + 1, CF > UF) {
          NF.push(`Cut short: the layers from y${EF.from} up aren't shown, as there are too many blocks.`);
          break
        }
        NF.push(FF)
      }
      return NF.join("\n")
    }
  },
  12861: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => VF
    });
    var EF = yF(15);

    function VF() {
      return !EF.b.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  42766: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => ZF,
      d: () => UF,
      e: () => VF
    });
    const EF = [.25, .5, 1, 2, 4, 8, 16];

    function VF(FF, LF) {
      const yF = EF;
      let VF = yF.indexOf(FF);
      return -1 === VF && (VF = yF.findIndex((LF => LF >= FF)), -1 === VF && (VF = yF.length - 1)), "up" === LF ? yF[Math.min(VF + 1, yF.length - 1)] : yF[Math.max(VF - 1, 0)]
    }

    function UF(FF) {
      return FF <= EF[0]
    }

    function ZF(FF) {
      return FF >= EF[EF.length - 1]
    }
  },
  12761: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => pF,
      h: () => UF,
      i: () => ZF,
      m: () => uF
    });
    var EF = yF(2669);

    function VF() {
      var FF, LF;
      return null !== (FF = null === (LF = EF.c.get("_spectatorHud")) || void 0 === LF ? void 0 : LF.watchingId) && void 0 !== FF ? FF : null
    }

    function UF() {
      return null !== VF()
    }

    function ZF(FF) {
      return function() {
        UF() || FF(...arguments)
      }
    }

    function pF(FF, LF) {
      if (null === FF || void 0 === FF) return !1;
      const yF = VF();
      return null === yF ? LF(FF) : `${FF}` === `${yF}`
    }

    function uF(FF) {
      let LF = VF();
      return EF.c.subscribe("_spectatorHud", (() => {
        const yF = VF();
        yF !== LF && (LF = yF, FF(yF))
      }))
    }
  },
  41735: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => pF,
      f: () => ZF
    });
    var EF = yF(6290);
    let VF = null,
      UF = null;

    function ZF() {
      return UF ??= yF.e(304).then((() => yF(41578))).then((FF => {
        let {
          ITEM_SPRITES: LF,
          ITEM_SPRITES_WITHOUT_FILE: yF,
          ITEM_FILES_WITHOUT_SPRITE: UF
        } = FF;
        VF = function(FF, LF, yF) {
          const VF = new Set,
            UF = (0, EF.B)(LF);
          let ZF = 0;
          for (const [EF, pF] of FF.entries()) EF === UF[ZF] ? ZF++ : VF.add(pF);
          if ("" !== yF)
            for (const pF of yF.split(EF.v)) VF.add(pF);
          return VF
        }(LF.split(EF.v), yF, UF)
      }), (FF => {
        throw UF = null, FF
      })), UF
    }

    function pF(FF) {
      var LF, yF;
      return null !== (LF = null === (yF = VF) || void 0 === yF ? void 0 : yF.has(FF)) && void 0 !== LF && LF
    }
  },
  7734: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => MF,
      h: () => bF
    });
    var EF = yF(1738),
      VF = yF(22);
    var UF = yF(439);
    var ZF = yF(698);
    var pF = yF(4195),
      uF = yF(7739),
      HF = yF(7766),
      NF = yF(7639);
    class rF {
      constructor(FF, LF, yF, EF, VF, UF) {
        this.id = FF, this.type = LF, this.parameters = yF, this.tearDownNotification = EF, this.onDonePromise = VF, this.resolveRequest = UF
      }
    }
    const AF = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class CF {
      constructor(FF, LF, yF, EF, VF, UF) {
        this.id = FF, this.type = LF, this.parameters = yF, this.resolveRequest = EF, this.onDonePromise = VF, this.tearDownNotification = UF, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const ZF = bF[LF];
        if (!ZF) throw console.error(`No QTE implementation registered for type: ${LF}`), new Error(`No QTE implementation registered for type: ${LF}`);
        this.implementation = new ZF(yF, (FF => {
          this.isCompleted = !0, this.resolveRequest(FF)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = VF.j.subscribe("QTEMouseState", (FF => {
          let {
            isDown: LF
          } = FF;
          this.isCompleted || this.implementation.handleMouseInput(LF)
        })), this.stopInputActions = (0, HF.k)((FF => {
          this.isCompleted || !AF.has(FF.action) && !(0, HF.g)(FF) || this.implementation.handleMouseInput(FF.down)
        })), this.tickSub = VF.j.subscribe("noaTick", (FF => {
          if (this.isCompleted) return;
          const LF = FF / 1e3;
          this.implementation.handleTick(LF)
        })), this.stopShellTicks = (0, uF.C)((() => {
          this.isCompleted || this.implementation.handleTick(pF.q / 1e3)
        }))
      }
      cleanup() {
        var FF, LF;
        this.mouseSub && (VF.j.unsubscribe(this.mouseSub), this.mouseSub = null), null === (FF = this.stopInputActions) || void 0 === FF || FF.call(this), this.stopInputActions = null, null === (LF = this.stopShellTicks) || void 0 === LF || LF.call(this), this.stopShellTicks = null, this.tickSub && (VF.j.unsubscribe(this.tickSub), this.tickSub = null)
      }
      async waitUntilDone() {
        await this.onDonePromise
      }
      getState() {
        return this.implementation.getState()
      }
      tearDown() {
        this.isCompleted = !0, this.cleanup(), this.implementation.tearDown()
      }
    }
    const JF = new EF.b,
      GF = new Map;
    let eF = null;
    const bF = {
      progressBar: class {
        constructor(FF, LF, yF) {
          var EF, VF, UF, ZF;
          this.resolveRequest = LF, this.tearDownNotification = yF, this.progress = 0, this.zV = void 0, this.BV = void 0, this.oV = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const pF = FF;
          this.zV = null !== (EF = pF.zV) && void 0 !== EF ? EF : .075, this.BV = null !== (VF = pF.BV) && void 0 !== VF ? VF : 1, this.progress = null !== (UF = pF.hV) && void 0 !== UF ? UF : 30, this.oV = null !== (ZF = pF.oV) && void 0 !== ZF && ZF, this.parameters = pF
        }
        handleMouseInput(FF) {
          FF && !this.isCompleted && (this.clickCount++, this.progress += this.BV, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.zV, this.oV && this.progress <= 0) this.complete(!1);
            else if (this.progress <= 0) this.progress = 0;
          else if (this.progress >= 100) return void this.complete(!0)
        }
        complete(FF) {
          this.isCompleted = !0, this.resolveRequest(FF)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              progress: this.progress,
              clickCount: this.clickCount
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      timedClick: class {
        constructor(FF, LF, yF) {
          var EF;
          this.resolveRequest = LF, this.tearDownNotification = yF, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = FF, this.timeWindowMs = null !== (EF = this.parameters.lV) && void 0 !== EF ? EF : 3e3, this.startTime = Date.now()
        }
        handleMouseInput(FF) {
          if (!FF || this.isCompleted) return;
          Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
        }
        handleTick() {
          if (this.isCompleted) return;
          Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
        }
        complete(FF) {
          this.isCompleted = !0, this.resolveRequest(FF)
        }
        getState() {
          const FF = Date.now() - this.startTime,
            LF = Math.max(0, this.timeWindowMs - FF);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: LF,
              lV: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(FF, LF, yF) {
          var EF;
          this.resolveRequest = LF, this.tearDownNotification = yF, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const VF = FF;
          this.parameters = {
            ...VF,
            xV: UF.b.clamp(VF.xV, .05, 1)
          }, this.progress = null !== (EF = VF.hV) && void 0 !== EF ? EF : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        handleMouseInput(FF) {
          this.isMouseDown = FF
        }
        handleTick(FF) {
          this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(FF))
        }
        updateMover() {
          this.ticksUntilDirectionChange--, (this.ticksUntilDirectionChange <= 0 || Math.abs(this.moverPosition - this.moverTarget) < .02) && this.pickNewMoverTarget();
          const FF = Math.sign(this.moverTarget - this.moverPosition);
          this.moverPosition += FF * this.parameters.TV * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const FF = UF.b.clamp(1 - .7 * this.parameters.iV, 0, 1.4);
          return Math.floor(60 * FF + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.dV : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = UF.b.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const FF = this.parameters.xV / 2,
            LF = FF,
            yF = 1 - FF;
          this.catchZonePosition <= LF ? (this.catchZonePosition = LF, this.catchZoneVelocity = 0) : this.catchZonePosition >= yF && (this.catchZonePosition = yF, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const FF = this.parameters.xV / 2;
          return this.moverPosition >= this.catchZonePosition - FF && this.moverPosition <= this.catchZonePosition + FF
        }
        updateProgress(FF) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.FU * FF : this.progress -= this.parameters.LU * FF, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.oV && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
        }
        complete(FF) {
          this.isCompleted = !0, this.resolveRequest(FF)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              catchZonePosition: this.catchZonePosition,
              xV: this.parameters.xV,
              moverPosition: this.moverPosition,
              progress: this.progress,
              isCatching: this.isMoverInCatchZone()
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      precisionBar: class {
        constructor(FF, LF, yF) {
          var EF, VF, ZF, pF, uF;
          this.resolveRequest = LF, this.tearDownNotification = yF, this.startTime = void 0, this.speed = void 0, this.EU = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const HF = FF;
          this.parameters = {
            ...HF,
            speed: null !== (EF = HF.speed) && void 0 !== EF ? EF : .5,
            EU: UF.b.clamp(HF.EU, .05, 1),
            label: null !== (VF = HF.label) && void 0 !== VF ? VF : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (ZF = HF.icon) && void 0 !== ZF ? ZF : null,
            scale: null !== (pF = HF.scale) && void 0 !== pF ? pF : 1,
            rotation: null !== (uF = HF.rotation) && void 0 !== uF ? uF : 0
          }, this.speed = this.parameters.speed, this.EU = this.parameters.EU, this.startTime = Date.now()
        }
        handleMouseInput(FF) {
          if (FF) {
            this.updateMarkerPosition();
            const FF = Math.abs(this.markerPosition - .5) <= this.EU / 2;
            this.complete(FF)
          }
        }
        handleTick() {
          this.isCompleted || this.updateMarkerPosition()
        }
        updateMarkerPosition() {
          const FF = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
          this.markerPosition = FF <= .5 ? 2 * FF : 2 - 2 * FF
        }
        complete(FF) {
          this.isCompleted = !0, this.resolveRequest(FF)
        }
        getState() {
          return this.updateMarkerPosition(), {
            type: this.type,
            parameters: this.parameters,
            state: {
              markerPosition: this.markerPosition
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      rhythmClick: class {
        constructor(FF, LF, yF) {
          this.resolveRequest = LF, this.tearDownNotification = yF, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = FF, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(FF) {
          if (!FF || this.isCompleted) return;
          const LF = this.getOuterCircleProgress();
          if (LF <= this.parameters.pU && LF >= -this.parameters.pU) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.UU) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, ZF.J)(this.parameters.uU) && this.misses > this.parameters.uU ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.pU && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.ZU
        }
        complete(FF) {
          this.isCompleted = !0, this.resolveRequest(FF)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              outerCircleProgress: this.getOuterCircleProgress(),
              successes: this.successes,
              UU: this.parameters.UU,
              misses: this.misses,
              lastClickResult: this.lastClickResult
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      }
    };

    function vF() {
      (0, NF.e)(pF.s.Qte, eF ? pF.s.Qte : 0), eF ? VF.j.Hr("qteStateUpdated", eF.getState()) : VF.j.Hr("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class QF {
      constructor(FF, LF) {
        this.resultPromise = FF, this.tearDownQTE = LF
      }
      static create(FF, LF, yF) {
        const EF = Promise.race([FF, LF]);
        return new QF(EF, yF)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class MF {
      static queueQTE(FF, LF, yF) {
        let EF, VF;
        const UF = new Promise((FF => {
            EF = FF
          })),
          ZF = new Promise((FF => {
            VF = () => {
              FF("qteTornDown")
            }
          })),
          pF = Promise.race([UF, ZF]).then((() => {})),
          uF = new rF(FF, LF, yF, VF, pF, EF);
        return GF.set(FF, uF), JF.enqueue(uF), eF || this.processNextQTE(), QF.create(UF, ZF, VF)
      }
      static async processNextQTE() {
        if (eF || JF.isEmpty()) return void(JF.isEmpty() && eF && (eF = null, vF()));
        const FF = await JF.dequeue();
        if (!GF.has(FF.id)) return void await this.processNextQTE();
        GF.delete(FF.id);
        const LF = new CF(FF.id, FF.type, FF.parameters, FF.resolveRequest, FF.onDonePromise, FF.tearDownNotification);
        eF = LF, vF();
        try {
          await LF.waitUntilDone()
        } catch (yF) {
          console.error("Error while waiting for QTE to resolve:", yF.stack)
        }
        eF === LF && (eF.cleanup(), eF = null, vF()), await this.processNextQTE()
      }
      static cancelQTE(FF) {
        if (eF && eF.id === FF) return eF.tearDown(), eF = null, vF(), void this.processNextQTE();
        const LF = GF.get(FF);
        LF && (GF.delete(FF), LF.tearDownNotification())
      }
      static getCurrentState() {
        return eF ? eF.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        eF && (eF.tearDown(), eF = null), GF.forEach(((FF, LF) => {
          this.cancelQTE(LF)
        })), JF.emptyQueue(), GF.clear(), vF()
      }
    }
  },
  44436: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => JF,
      g: () => CF,
      j: () => NF,
      n: () => rF,
      p: () => uF,
      r: () => HF,
      v: () => pF
    });
    var EF = yF(1669),
      VF = yF(22);
    const UF = {
      pageDraws: 0,
      modelPageDraws: 0,
      textureMs: 0,
      rasterMs: 0,
      encodeMs: 0,
      modelMs: 0,
      maxMs: 0,
      workerDraws: 0,
      workerAskedMs: -1,
      workerStartedMs: -1
    };

    function ZF() {
      return (0, EF.o)("frame")
    }

    function pF(FF, LF) {
      if (!ZF()) return LF();
      const yF = performance.now();
      try {
        return LF()
      } finally {
        const LF = performance.now() - yF;
        UF[FF] += LF, UF.maxMs = Math.max(UF.maxMs, LF)
      }
    }

    function uF(FF) {
      ZF() && (FF ? UF.modelPageDraws++ : UF.pageDraws++)
    }

    function HF() {
      ZF() && UF.workerDraws++
    }

    function NF() {
      ZF() && UF.workerAskedMs < 0 && (UF.workerAskedMs = performance.now())
    }

    function rF() {
      ZF() && UF.workerStartedMs < 0 && (UF.workerStartedMs = performance.now())
    }
    let AF = null;

    function CF() {
      return AF
    }

    function JF() {
      return {
        ...UF
      }
    }
    VF.j.subscribe("gameJoined", (() => {
      ZF() && (UF.maxMs = 0, AF = {
        atJoin: JF(),
        joinedMs: performance.now()
      })
    }))
  },
  44432: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => XF,
      e: () => kF,
      h: () => aF,
      j: () => MF,
      k: () => RF
    });
    var EF = yF(761),
      VF = yF(104);
    const UF = new(yF(41620).d)(new URL(yF.p + yF.u(2), yF.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var ZF = yF(1059),
      pF = yF(3019),
      uF = yF(44436);
    const HF = 1e4,
      NF = 3e4;
    let rF = null,
      AF = null,
      CF = null,
      JF = !1,
      GF = 0;
    const eF = new Map;
    let bF = null;
    const vF = new Map,
      QF = new Map;

    function MF(FF) {
      const LF = new Promise(((LF, yF) => {
        const EF = new Image;
        EF.crossOrigin = "anonymous", EF.fetchPriority = "high", EF.onload = () => {
          LF(EF)
        }, EF.onerror = () => {
          yF(new Error(`A block icon's texture did not load: ${FF.slice(0,100)}`))
        }, EF.src = FF
      }));
      return (0, pF.h)(LF)
    }

    function wF(FF) {
      var LF, yF;
      JF || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${FF}`), JF = !0, null === (LF = rF) || void 0 === LF || LF.terminate(), rF = null, AF = null, vF.clear(), QF.clear();
      for (const EF of eF.values()) EF(null);
      eF.clear(), null === (yF = bF) || void 0 === yF || yF()
    }

    function aF() {
      return null !== AF
    }

    function RF() {
      return (0, uF.j)(), CF ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === EF.e.ios_icon_worker_v1 && (0, VF.isWebKit)()) return;
        try {
          rF = await async function() {
            return await UF.ready(), UF.start()
          }()
        } catch (pF) {
          return void wF(`did not start (${String(pF)})`)
        }
        let FF = () => {};
        const LF = new Promise((LF => {
          FF = LF
        }));
        rF.onmessage = LF => {
          let {
            data: yF
          } = LF;
          if ("started" === yF.type) AF = rF, (0, uF.n)(), FF();
          else if ("failed" === yF.type) wF(`failed a draw (${yF.message})`);
          else {
            var EF;
            const FF = eF.get(yF.id);
            FF && ((0, uF.r)(), FF(yF.url), eF.delete(yF.id)), null === (EF = bF) || void 0 === EF || EF()
          }
        }, rF.onerror = LF => {
          LF.preventDefault(), wF(`stopped (${LF.message||"its script did not load or run"})`), FF()
        };
        const yF = `did not start in ${NF/1e3} s`;
        await (0, ZF.f)(LF, NF, yF).catch((() => {
          wF(yF)
        }))
      }(), CF
    }

    function qF() {
      if (null !== bF || 0 === eF.size) return;
      const FF = new Promise((FF => {
          bF = FF
        })),
        LF = `did not answer in ${HF/1e3} s`;
      (0, ZF.f)(FF, HF, LF).then((() => {
        bF = null, qF()
      }), (() => {
        bF = null, wF(LF)
      }))
    }

    function gF(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      FF.postMessage(LF, yF)
    }

    function fF(FF, LF, yF, EF) {
      let VF = LF.get(yF);
      return void 0 === VF && (VF = EF().then((async LF => {
        let {
          image: yF,
          request: EF
        } = LF;
        try {
          const LF = await createImageBitmap(yF);
          gF(FF, EF(LF), [LF])
        } catch (VF) {
          wF(`could not take an image (${String(VF)})`)
        }
      })), VF.catch((() => {
        LF.get(yF) === VF && LF.delete(yF)
      })), LF.set(yF, VF)), VF
    }
    async function tF(FF, LF) {
      RF();
      const yF = AF;
      if (null === yF) return null;
      if (await FF(yF), AF !== yF) return null;
      const EF = ++GF;
      return new Promise((FF => {
        eF.set(EF, FF), gF(yF, LF(EF)), qF()
      }))
    }

    function XF(FF, LF, yF) {
      return tF((LF => Promise.all([FF.top, FF.left, FF.right].map((FF => function(FF, LF) {
        return fF(FF, vF, LF, (async () => ({
          image: await MF(LF),
          request: FF => ({
            type: "texture",
            url: LF,
            bitmap: FF
          })
        })))
      }(LF, FF))))), (EF => ({
        type: "draw",
        id: EF,
        ...FF,
        size: LF,
        outlineWidth: yF
      })))
    }

    function kF(FF, LF, yF, EF) {
      return tF((yF => function(FF, LF, yF) {
        return fF(FF, QF, LF, (async () => {
          const {
            texture: FF,
            ...EF
          } = await yF();
          return {
            image: await MF(FF),
            request: FF => ({
              type: "model",
              name: LF,
              bitmap: FF,
              geometry: EF
            })
          }
        }))
      }(yF, FF, LF)), (LF => ({
        type: "drawModel",
        id: LF,
        name: FF,
        size: yF,
        outlineWidth: EF
      })))
    }
  },
  12751: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => VF
    });
    var EF = yF(1521);

    function VF(FF, LF) {
      var yF, VF;
      try {
        const yF = (0, EF.c)();
        if ("function" === typeof yF) {
          const EF = new yF(FF, LF);
          if (EF.type === FF) return EF
        }
      } catch {}
      const UF = document.createEvent("Event");
      return UF.initEvent(FF, null !== (yF = null === LF || void 0 === LF ? void 0 : LF.bubbles) && void 0 !== yF && yF, null !== (VF = null === LF || void 0 === LF ? void 0 : LF.cancelable) && void 0 !== VF && VF), UF
    }
  },
  44397: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      attachPlayGameSources: () => gV,
      playGameSources: () => qV
    });
    var EF = yF(2639),
      VF = yF(42962),
      UF = yF(7739),
      ZF = yF(41917),
      pF = yF(44378),
      uF = yF(4238),
      HF = yF(2669);

    function NF(FF) {
      return (0, uF.d)(HF.c.get("_spectatorHud"), FF, HF.c.get(FF))
    }
    var rF = yF(22),
      AF = yF(2679);
    const CF = (0, AF.l)((function() {
        var FF, LF, yF, EF;
        return {
          health: null !== (FF = NF("_health")) && void 0 !== FF ? FF : null,
          maxHealth: null !== (LF = NF("_totalMaxHealth")) && void 0 !== LF ? LF : null,
          shield: null !== (yF = NF("_shield")) && void 0 !== yF ? yF : null,
          maxShield: null !== (EF = NF("maxShield")) && void 0 !== EF ? EF : null
        }
      }), [], (0, AF.i)("_health", "_totalMaxHealth", "_shield", "maxShield", "_spectatorHud")),
      JF = [{
        canFly: !1,
        flying: !1
      }, {
        canFly: !1,
        flying: !0
      }, {
        canFly: !0,
        flying: !1
      }, {
        canFly: !0,
        flying: !0
      }];

    function GF(FF, LF) {
      return JF[(FF ? 2 : 0) + (LF ? 1 : 0)]
    }
    const eF = (0, AF.l)((function() {
      var FF;
      return null !== (FF = NF("_aura")) && void 0 !== FF ? FF : null
    }), [], (0, AF.i)("_aura", "_spectatorHud"));
    const bF = (0, AF.c)("chatRemoved");
    class vF {
      constructor() {
        this.shown = null, this.needed = null, this.neededSince = 0
      }
      update(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const yF = this.shown;
        return FF !== this.needed && (this.needed = FF, this.neededSince = LF, null === FF && (this.shown = null)), this.shown !== this.needed && LF - this.neededSince > 200 && (this.shown = this.needed), this.shown !== yF
      }
    }

    function QF(FF) {
      return [{
        translationKey: `touchKeys:${FF}`
      }]
    }
    const MF = {
      open: QF("open"),
      close: QF("close"),
      milk: QF("milk"),
      shear: QF("shear"),
      tame: QF("tame"),
      feed: QF("feed"),
      ride: QF("ride")
    };
    var wF = yF(7760),
      aF = yF(7751),
      RF = yF(44086),
      qF = yF(44106),
      gF = yF(44399),
      fF = yF(44092);
    (0, fF.l)(wF.sc.Chat, (FF => {
      if (FF.payloadKind !== aF.Lc.Msgpack) return;
      const LF = function(FF) {
        if (null === FF || "object" !== typeof FF || !("content" in FF)) return null;
        const {
          chatMsgId: LF,
          worldCodeLineId: yF,
          content: EF,
          chatterEId: VF,
          chatterObjectsToReplay: UF,
          worldCodeOutput: ZF
        } = FF;
        return {
          serverChatMsgId: null !== LF && void 0 !== LF ? LF : void 0,
          worldCodeLineId: null !== yF && void 0 !== yF ? yF : void 0,
          content: EF,
          chatterEId: void 0 === VF || null === VF ? void 0 : String(VF),
          chatterObjectsToReplay: UF,
          worldCodeOutput: null !== ZF && void 0 !== ZF ? ZF : void 0
        }
      }((0, RF.d)(FF.payload));
      null !== LF && rF.j.Hr("chat", LF, !0)
    })), (0, fF.l)(wF.sc.ChatRemoved, (FF => {
      if (FF.payloadKind === aF.Lc.Msgpack) {
        const {
          chatMsgId: LF
        } = (0, RF.d)(FF.payload);
        rF.j.Hr("chatRemoved", LF, !0)
      }
    }));
    const tF = {
      chatReceived: (XF = function(FF) {
        var LF, yF, EF;
        return {
          id: FF,
          name: null !== (LF = gF.g.getName(FF)) && void 0 !== LF ? LF : null,
          local: (0, qF.f)() === FF,
          profileEffect: null !== (yF = null === (EF = (0, gF.h)(FF)) || void 0 === EF ? void 0 : EF.profileEffect) && void 0 !== yF ? yF : null
        }
      }, {
        watch: FF => (0, rF.l)("chat", (LF => {
          let {
            serverChatMsgId: yF,
            worldCodeLineId: EF,
            content: VF,
            chatterEId: UF,
            chatterObjectsToReplay: ZF,
            worldCodeOutput: pF
          } = LF;
          null !== pF && void 0 !== pF && pF.consoleOnly || FF({
            serverChatMsgId: null !== yF && void 0 !== yF ? yF : null,
            worldCodeLineId: null !== EF && void 0 !== EF ? EF : null,
            content: VF,
            author: UF ? XF(UF) : null,
            hiddenFromReplay: !0 === ZF
          })
        }))
      }),
      chatRemoved: bF
    };
    var XF;
    const kF = {
      sendChatMessage(FF) {
        var LF, yF;
        let {
          xN: EF,
          channelName: VF
        } = FF;
        return null !== (LF = null === (yF = (0, ZF.h)()) || void 0 === yF ? void 0 : yF.clientApi.sendChat(EF, VF)) && void 0 !== LF && LF
      }
    };
    var PF = yF(870),
      nF = yF(44048),
      IF = yF(2589);
    const DF = [0, 0, 0],
      WF = {
        codeBlockClickable(FF) {
          var LF;
          const yF = (0, ZF.h)();
          if (null === yF || void 0 === yF || !yF.isSessionLive) return !1;
          const EF = yF.api;
          if (0 !== (nF.v.playerFlags(EF.apiView, 0) & nF.xd.Crouching)) return !1;
          const VF = EF.queries.directorEntity(EF.localId) >= nF.mb.BYTES ? EF.memoryData(EF.scratch(), nF.mb.BYTES, 8, "the local player's DirectorEntity") : null;
          if (null === VF) return !1;
          for (let UF = 0; UF < 3; UF++) DF[UF] = nF.mb.feet(VF, 0, UF);
          return DF[1] += nF.mb.eyeHeight(VF, 0),
            function(FF, LF, yF) {
              return (0, IF.i)(FF, LF) < yF
            }(DF, FF, null !== (LF = HF.c.get("blockReach")) && void 0 !== LF ? LF : PF.g.iC)
        }
      },
      KF = {
        clickCodeBlock(FF) {
          var LF;
          null === (LF = (0, ZF.h)()) || void 0 === LF || LF.clickCodeBlock(FF)
        }
      };
    var cF = yF(44063),
      mF = yF(44407),
      hF = yF(713);
    const zF = ["description", "label"];
    var BF = yF(7734),
      oF = yF(44074),
      sF = yF(44061),
      SF = yF(44080);

    function lF(FF) {
      if (null === FF) return null;
      const LF = [];
      for (const yF of FF) {
        const FF = Object.keys(yF)[0];
        if ("wE" === FF) {
          const {
            str: FF,
            style: EF,
            clickableUrl: VF
          } = yF.wE, UF = Object.keys(FF)[0], ZF = FF[UF];
          "string" !== UF && "styledEntityName" !== UF && "styledTranslatedText" !== UF || LF.push({
            str: ZF,
            style: EF,
            clickableUrl: VF
          })
        } else LF.push(yF[FF])
      }
      return LF
    }
    const OF = {
      screenPos(FF) {
        var LF, yF;
        return null !== (LF = null === (yF = (0, ZF.h)()) || void 0 === yF ? void 0 : yF.renderFrame.projectWorldPosToScreenPos(FF)) && void 0 !== LF ? LF : {
          x: 0,
          y: 0
        }
      }
    };
    let jF = !1;

    function YF() {
      jF || (jF = !0, (0, fF.l)(wF.sc.ProgressBarUpdate, (FF => {
        const LF = (0, SF.i)(FF);
        (0, SF.c)(LF) && rF.j.Hr("progressBarUpdate", LF, !0)
      })), (0, fF.l)(oF.s, (FF => {
        const LF = (0, SF.g)(oF.s, FF);
        LF && rF.j.Hr("middleScreenBarInitiate", {
          duration: LF.gE,
          fE: LF.fE,
          horizBarRemOffset: LF.tE
        }, !0)
      })), (0, fF.l)(wF.sc.RemoveMiddleScreenBar, (() => {
        rF.j.Hr("middleScreenBarRemove")
      })), (0, fF.l)(oF.bb, (FF => {
        const LF = (0, SF.g)(oF.bb, FF);
        if (LF) {
          var yF;
          const FF = LF.gL ? null === (yF = (0, ZF.h)()) || void 0 === yF ? void 0 : yF.renderFrame.projectDirectionToScreenPos(LF.gL) : void 0;
          rF.j.Hr("sendHitmarker", {
            qL: LF.qL,
            screenPos: FF
          }, !0)
        }
      })), (0, fF.l)(oF.fb, (FF => {
        const LF = (0, SF.g)(oF.fb, FF);
        if (LF) {
          const {
            id: FF,
            position: yF,
            style: EF,
            ME: VF,
            qE: UF
          } = LF;
          rF.j.Hr("setDirectionArrow", {
            id: FF,
            position: yF,
            style: EF,
            text: lF(VF),
            qE: UF
          }, !0)
        }
      })), (0, fF.l)(oF.f, (FF => {
        const LF = (0, SF.g)(oF.f, FF);
        LF && rF.j.Hr("clearDirectionArrow", {
          id: LF.id
        }, !0)
      })), (0, fF.l)(oF.m, (FF => {
        const LF = (0, SF.g)(oF.m, FF);
        LF && rF.j.Hr("flyingMiddleMessage", {
          content: lF(LF.JU),
          GU: LF.GU,
          eU: LF.eU
        }, !0)
      })), (0, fF.l)(wF.sc.WorldVariation, (FF => {
        const LF = (0, SF.i)(FF);
        if ("string" === typeof LF) {
          const FF = LF === hF.c ? null : {
            message: `Currently loaded as variation: ${LF}`,
            type: "Warning"
          };
          rF.j.Hr("showPermanentBottomMessage", FF, !0)
        }
      })), (0, fF.l)(oF.G, (FF => {
        const LF = (0, SF.g)(oF.G, FF);
        LF && function(FF, LF) {
          const {
            type: yF,
            params: EF
          } = function(FF) {
            const LF = FF.type;
            return {
              type: LF,
              params: FF[LF]
            }
          }(LF), VF = {
            ...EF
          };
          for (const UF of zF) VF[UF] && (VF[UF] = lF(VF[UF]));
          BF.e.queueQTE(FF, yF, VF).getResult().then((LF => {
            var yF;
            "boolean" === typeof LF && (null === (yF = (0, ZF.h)()) || void 0 === yF || yF.send(sF.d.QteResponse, {
              qteId: FF,
              qteResponse: LF
            }))
          }))
        }(LF.id, LF.WV)
      })), (0, fF.l)(oF.W, (FF => {
        const LF = (0, SF.g)(oF.W, FF);
        "number" === typeof LF && BF.e.cancelQTE(LF)
      })), (0, fF.h)((() => {
        BF.e.reset()
      })), (0, fF.k)((() => {
        BF.e.reset()
      })), (0, fF.l)(wF.sc.EditItemCraftingRecipes, (FF => {
        const LF = (0, SF.i)(FF);
        (0, SF.c)(LF) && rF.j.Hr("craftingRecipesEdited", {
          itemName: LF.craftingRecipeItemName,
          recipesForItem: LF.recipesForItem
        })
      })), (0, fF.l)(oF.S, (FF => {
        const LF = (0, SF.g)(oF.S, FF);
        LF && rF.j.Hr("craftingRecipesEdited", {
          itemName: LF.FF,
          recipesForItem: []
        })
      })))
    }
    var xF = yF(15);
    const TF = [{
      allowed: !1,
      movesFly: !1
    }, {
      allowed: !1,
      movesFly: !0
    }, {
      allowed: !0,
      movesFly: !1
    }, {
      allowed: !0,
      movesFly: !0
    }];

    function iF(FF) {
      return nF.v.playerFlags(FF.api.apiView, 0)
    }
    const dF = {
        freeCamera: (0, qF.d)((FF => () => {
          const LF = FF.isSessionLive && 0 !== (iF(FF) & nF.xd.FreeCamMoves),
            yF = FF.freeCameraAllowed() && null === xF.b.get("scriptedCameraFacing");
          return TF[(yF ? 2 : 0) + (LF ? 1 : 0)]
        }), TF[0], (FF => (0, UF.y)(FF)))
      },
      FL = {
        setFreeCameraMovesFly: FF => {
          var LF;
          null === (LF = (0, ZF.h)()) || void 0 === LF || LF.setFreeCameraMovesFly(FF)
        }
      },
      LL = {
        freeCameraPos: () => {
          const FF = (0, ZF.h)();
          return null !== FF && void 0 !== FF && FF.isSessionLive && FF.renderFrame.hasView && 0 !== (iF(FF) & nF.xd.FreeCam) ? FF.renderFrame.cameraPosition : null
        }
      };
    var yL = yF(2611);
    let EL = !1,
      VL = !1;

    function UL() {
      const FF = (0, ZF.h)();
      if (null === FF || void 0 === FF || !FF.isSessionLive) return void(EL = !1);
      const LF = 0 !== (nF.v.playerFlags(FF.api.apiView, 0) & nF.xd.FreeCam);
      LF !== EL && (EL = LF, function(FF) {
        var LF, yF;
        const EF = (0, yL.n)(null !== (LF = null === (yF = yL.x.toggleFreeCam) || void 0 === yF ? void 0 : yF[0]) && void 0 !== LF ? LF : null);
        rF.j.Hr("showBottomMessage", {
          message: `Free Camera ${FF?"Enabled":"Disabled"}${EF?` - Press ${EF} to toggle`:""}`,
          timeoutLength: 2e3,
          type: "Warning"
        })
      }(LF))
    }
    var ZL = yF(439),
      pL = yF(9686);
    var uL = yF(44413),
      HL = yF(44097);
    const NL = {
      interactPrompt: null,
      blockText: null,
      neededTool: null
    };
    let rL = "off";

    function AL(FF) {
      var LF;
      return null === FF ? null : {
        label: null !== (LF = (0, uL.d)(FF, "interactionPrompt")) && void 0 !== LF ? LF : null
      }
    }
    const CL = new Map([
      [nF.mc.Open, {
        label: MF.open
      }],
      [nF.mc.Close, {
        label: MF.close
      }],
      [nF.mc.Milk, {
        label: MF.milk
      }],
      [nF.mc.Shear, {
        label: MF.shear
      }],
      [nF.mc.Tame, {
        label: MF.tame
      }],
      [nF.mc.Feed, {
        label: MF.feed
      }],
      [nF.mc.Ride, {
        label: MF.ride
      }]
    ]);
    class JL {
      constructor() {
        this.target = NL, this.Hp = nF.Xc, this.optionName = null, this.pickaxe = new vF
      }
      read(FF) {
        var LF;
        const yF = nF.v.targetBlockId(FF.api.apiView, 0);
        yF !== this.Hp && (this.Hp = yF, this.optionName = yF === nF.Xc ? null : `${FF.tables.getMetaInfo(yF).rootName}CrosshairText`);
        const EF = null === this.optionName ? null : null !== (LF = FF.tables.getClientOption(this.optionName)) && void 0 !== LF ? LF : null;
        this.pickaxe.update(function(FF, LF) {
          var yF, EF, VF;
          if (0 === (nF.v.playerFlags(FF.api.apiView, 0) & nF.xd.Breaking) || LF === nF.Xc || 0 === LF) return null;
          const {
            tables: UF
          } = FF;
          if (!0 === UF.getClientOption("creative")) return null;
          const ZF = UF.nameOfId(LF),
            pF = null === (yF = FF.items.held()) || void 0 === yF ? void 0 : yF.name,
            uF = null !== (EF = UF.getItemStat(ZF, "harvestLevel")) && void 0 !== EF ? EF : 0;
          return (0, ZL.qc)({
            blockHarvestType: UF.getDefaultItemStat(ZF, "harvestType"),
            blockHarvestLevel: UF.getDefaultItemStat(ZF, "harvestLevel"),
            harvestLevel: uF,
            heldToolType: void 0 === pF ? void 0 : UF.getDefaultItemStat(pF, "harvests"),
            heldToolLevel: void 0 === pF ? void 0 : UF.getDefaultItemStat(pF, "level")
          }) && null !== (VF = pL.h[uF]) && void 0 !== VF ? VF : null
        }(FF, yF)), FF.watchPromptPick(rL);
        const VF = "touch" === rL ? function(FF) {
          var LF;
          const yF = FF.interactLabel;
          return yF === nF.mc.Entity ? AL(FF.promptEntity) : yF === nF.mc.TameWith ? {
            label: (EF = FF.tables.nameOfId(FF.interactIcon), [{
              translationKey: "touchKeys:tameWith"
            }, " ", {
              icon: EF
            }])
          } : null !== (LF = CL.get(yF)) && void 0 !== LF ? LF : null;
          var EF
        }(FF) : AL(FF.promptEntity);
        return this.target = (0, AF.p)(this.target, {
          interactPrompt: VF,
          blockText: EF,
          neededTool: this.pickaxe.shown
        }), this.target
      }
    }
    let GL = null;
    const eL = {
        current: () => {
          var FF, LF;
          return null !== (FF = null === (LF = GL) || void 0 === LF ? void 0 : LF.target) && void 0 !== FF ? FF : NL
        },
        watch: FF => {
          let LF = null;
          const yF = (0, qF.i)((yF => {
            const EF = new JL;
            LF = EF, GL = EF;
            let VF = EF.read(yF);
            FF(VF);
            const ZF = (0, UF.C)((() => {
              const LF = EF.read(yF);
              LF !== VF && (VF = LF, FF(LF))
            }));
            return () => {
              ZF(), yF.watchPromptPick("off")
            }
          }));
          return () => {
            yF(), GL === LF && (GL = null)
          }
        }
      },
      bL = new class {
        constructor() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          this.shown = 0, this.lastReadAt = 0, this.breakingSince = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY, this.settleMs = void 0, this.settleMs = FF
        }
        read(FF, LF, yF) {
          const EF = Math.max(this.lastReadAt, this.lastBreakingAt + 200),
            VF = Math.max(0, this.shown - Math.max(0, FF - EF) / 1500);
          if (LF) {
            FF - this.lastBreakingAt > 200 && (this.breakingSince = FF), this.lastBreakingAt = FF;
            const LF = Math.min(1, Math.max(0, yF));
            this.shown = FF - this.breakingSince < this.settleMs ? Math.min(VF, LF) : LF
          } else this.shown = VF;
          return this.lastReadAt = FF, this.shown
        }
        reset() {
          this.shown = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY
        }
      }(100);
    const vL = {
        health: CF,
        aura: eF,
        hotbar: HL.e.states.hotbar,
        heldItemAim: HL.e.states.heldItemAim,
        crouching: (0, qF.d)((FF => function(FF) {
          const LF = () => 0 !== (nF.v.playerFlags(FF.apiView, 0) & nF.xd.Crouching);
          return {
            current: LF,
            watch(FF) {
              let yF = LF();
              return (0, UF.y)((() => {
                const EF = LF();
                EF !== yF && (yF = EF, FF(EF))
              }))
            }
          }
        }(FF.api).current), !1, (FF => (0, UF.y)(FF))),
        flight: (0, qF.d)((FF => () => function(FF) {
          const LF = nF.v.playerFlags(FF.apiView, 0);
          return GF(0 !== (LF & nF.xd.CanFly), 0 !== (LF & nF.xd.Flying))
        }(FF.api)), GF(!1, !1), (FF => (0, UF.y)(FF))),
        gliderBoostFuel: (0, qF.d)((FF => () => nF.v.gliderBoostFuel(FF.api.apiView, 0)), 0, (FF => (0, UF.y)(FF))),
        crosshairTarget: eL
      },
      QL = {
        hotbarSlotRequested: HL.e.events.hotbarSlotRequested,
        hotbarScrolled: HL.e.events.hotbarScrolled,
        numberKeyPressed: HL.e.events.numberKeyPressed,
        shotDamageToShow: (ML = FF => !0 === (0, uL.d)(FF, "showDamageAmounts"), {
          watch: FF => (0, rF.l)("shotPlayer", (LF => {
            let {
              playerId: yF,
              damage: EF,
              wasCrit: VF,
              distance: UF
            } = LF;
            ML(yF) && FF({
              damage: EF,
              wasCrit: VF,
              distance: UF
            })
          }))
        })
      };
    var ML;
    const wL = {
        selectHotbarSlot: HL.e.commands.selectHotbarSlot,
        setCrosshairInteractPrompt: FF => {
          rL = FF
        }
      },
      aL = {
        momentumFrac: function() {
          var FF, LF, yF;
          const EF = (0, ZF.h)(),
            VF = null === EF || void 0 === EF || null === (FF = EF.items.held()) || void 0 === FF || null === (LF = FF.attributes) || void 0 === LF || null === (yF = LF.customAttributes) || void 0 === yF ? void 0 : yF.enchantments;
          if (null === EF || null === VF || void 0 === VF || !VF.Momentum) return bL.reset(), 0;
          const UF = EF.api.apiView,
            pF = 0 !== (nF.v.playerFlags(UF, 0) & nF.xd.Breaking);
          return bL.read(performance.now(), pF, nF.v.momentumFrac(UF, 0))
        }
      };
    var RL = yF(44053);
    const qL = {
      lobbyManage(FF) {
        var LF;
        null === (LF = (0, ZF.h)()) || void 0 === LF || LF.send(sF.d.LobbyManage, FF)
      }
    };
    var gL = yF(727),
      fL = yF(42225),
      tL = yF(12861),
      XL = yF(2172),
      kL = yF(4195),
      PL = yF(7766);
    let nL = !1;

    function IL(FF) {
      nL = FF
    }

    function DL() {
      "inGame" !== xF.b.get("gameState") || (0, XL.p)() || rF.j.Hr("ctrlCrouchWithoutFullscreen")
    }
    let WL = !1;
    const KL = {
        OpenEmoteWheel: () => {
          IL(!0), WL = !0, queueMicrotask((() => {
            WL && (WL = !1, rF.j.Hr("requestEmoteWheelHoldOpen"))
          }))
        },
        ToggleFullCoordinateOverlay: () => {
          rF.j.Hr("toggleFullCoordinateOverlay")
        },
        KeyYPressed: () => {
          (0, fL.b)() || rF.j.Hr("YKeyPressed")
        },
        KeyXPressed: () => {
          (0, fL.b)() || rF.j.Hr("XKeyPressed")
        },
        CtrlCrouch: DL,
        "primary-fire": () => {
          rF.j.Hr("mouseState", {
            tp: gL.d.DownFirePrimary,
            isDown: !0
          })
        },
        "alt-fire": () => {
          rF.j.Hr("mouseState", {
            tp: gL.d.DownFireSecondary,
            isDown: !0
          })
        },
        TouchHold: () => {
          rF.j.Hr("mouseState", {
            tp: gL.d.TouchDownLong,
            isDown: !0
          })
        }
      },
      cL = {
        OpenEmoteWheel: () => {
          IL(!1), WL ? (WL = !1, (0, tL.d)() || rF.j.Hr("requestEmoteWheelHoldOpen")) : rF.j.Hr("requestEmoteWheelHoldRelease")
        },
        CtrlCrouch: DL,
        "primary-fire": () => {
          rF.j.Hr("mouseState", {
            tp: gL.d.UpFirePrimary,
            isDown: !1
          })
        },
        "alt-fire": () => {
          rF.j.Hr("mouseState", {
            tp: gL.d.UpFireSecondary,
            isDown: !1
          })
        },
        TouchDig: () => {
          rF.j.Hr("mouseState", {
            tp: gL.d.UpFirePrimary,
            isDown: !1
          })
        }
      };
    let mL = !1;

    function hL() {
      mL || (mL = !0, (0, PL.k)((FF => {
        if ((0, VF.b)()) return;
        const LF = (0, PL.g)(FF) ? "primary-fire" : FF.action;
        var yF;
        if (FF.down) {
          if (0 === (FF.flags & kL.c.Synthetic)) {
            var EF;
            null === (EF = KL[LF]) || void 0 === EF || EF.call(KL)
          }
        } else null === (yF = cL[LF]) || void 0 === yF || yF.call(cL)
      })))
    }
    var zL = yF(430),
      BL = yF(1309),
      oL = yF(104),
      sL = yF(4276),
      SL = yF(36),
      lL = yF(44224),
      OL = yF(44419),
      jL = yF(1765),
      YL = yF(4213);
    let xL = !1;
    const TL = {
      sendCodeCollab(FF) {
        var LF;
        null === (LF = (0, ZF.h)()) || void 0 === LF || LF.send(sF.d.CodeCollab, (0, sF.r)(FF), (0, YL.i)(FF))
      }
    };
    var iL = yF(4293),
      dL = yF(12751);
    let Fy = null,
      Ly = !1,
      yy = null;

    function Ey() {
      return "inGame" === xF.b.get("gameState") && !(0, fL.b)()
    }
    const Vy = {
        OpenInventory: FF => {
          (0, XL.I)(FF, "inventory", (0, RL.k)())
        },
        OpenShop: FF => {
          Fy && Ey() && (0, XL.N)(FF, zL.m.SHOP, !Fy.shopIsEmpty(HF.c.get("shopInfo")))
        },
        OpenLobbyLeaderboard: FF => {
          var LF, yF;
          Ey() && (0, XL.R)(FF, (0, iL.e)({
            lobbyLeaderboardInfo: HF.c.get("lobbyLeaderboardInfo"),
            lobbyManage: HF.c.get("lobbyManage")
          }), null !== (LF = null === (yF = Fy) || void 0 === yF ? void 0 : yF.getClientGameLeaderboardKey()) && void 0 !== LF ? LF : null)
        },
        OpenTasksAndLeaderboard: FF => {
          var LF;
          const yF = null === (LF = Fy) || void 0 === LF ? void 0 : LF.getClientGameMapKey();
          yF ? (0, XL.V)(FF, !0, yF) : (0, XL.I)(FF, "retentionFeatures", !(!HF.c.get("_tasks") && !HF.c.get("_availableLeaderboards")))
        },
        OpenInviteLink: sL.g,
        OpenCodeEditor: FF => {
          Ey() && function(FF) {
            const LF = (0, ZF.h)(),
              yF = null !== LF && void 0 !== LF && LF.isSessionLive ? LF.api : null,
              EF = yF ? yF.YM(yF.localId) : null;
            (0, XL.X)(FF, null !== EF && (0, YL.f)((0, jL.b)()), (() => {
              (0, YL.n)(EF, "key")
            }))
          }(FF)
        },
        HideUi: () => {
          rF.j.Hr("showUi", !1)
        }
      },
      Uy = {
        HideUi: () => {
          rF.j.Hr("showUi", !0)
        }
      };

    function Zy() {
      Ly || (Ly = !0, yF.e(226).then((() => yF(65208))).then((FF => {
        Fy = FF
      }), (FF => {
        console.error("[bloxd-wasm-client] the menu keys' checks did not load", FF)
      })), (0, lL.E)((FF => {
        FF || !(0, lL.k)() || (0, oL.isMobile)() || !SL.g.getItem("disableFullscreen") || (0, XL.p)() || (BL.e.openEscMenu(), (0, OL.h)())
      })), (0, PL.k)((FF => {
        let {
          action: LF,
          down: yF,
          press: EF
        } = FF;
        var UF, ZF;
        (0, VF.b)() || (yF ? null === (UF = Vy[LF]) || void 0 === UF || UF.call(Vy, function(FF) {
          var LF;
          if (0 === FF || (null === (LF = yy) || void 0 === LF ? void 0 : LF.press) !== FF) {
            const LF = {
              press: FF,
              event: (0, dL.d)("inputAction")
            };
            yy = LF, queueMicrotask((() => {
              yy === LF && (yy = null)
            }))
          }
          return yy.event
        }(EF)) : null === (ZF = Uy[LF]) || void 0 === ZF || ZF.call(Uy))
      })))
    }

    function py(FF) {
      let {
        taskId: LF,
        progress: yF
      } = FF;
      const EF = HF.c.get("_tasks");
      null !== EF && void 0 !== EF && EF[LF] && HF.c.apply({
        _tasks: {
          ...EF,
          [LF]: {
            ...EF[LF],
            progress: yF
          }
        }
      })
    }
    rF.j.subscribe("clientTaskProgress", (FF => {
      py(FF)
    }));
    var uy = yF(419),
      Hy = yF(120),
      Ny = yF(1750),
      ry = yF(2001),
      Ay = yF(42209);
    var Cy = yF(1789),
      Jy = yF(1527);
    const Gy = new Map;

    function ey() {
      rF.j.Hr("clearUiRequests");
      for (const FF of Gy.values()) FF.tearDownNotification();
      Gy.clear()
    }
    const by = {
      completeTask(FF) {
        var LF;
        null === (LF = (0, ZF.h)()) || void 0 === LF || LF.send(sF.d.CompleteTask, (0, sF.u)(FF))
      },
      setServerCookie(FF) {
        var LF;
        let {
          key: yF,
          value: EF
        } = FF;
        null === (LF = (0, ZF.h)()) || void 0 === LF || LF.send(sF.d.GeneralCookieSet, (0, sF.E)({
          SZ: yF,
          lZ: EF
        }))
      },
      achievementRequest(FF) {
        var LF;
        null === (LF = (0, ZF.h)()) || void 0 === LF || LF.send(sF.d.AchievementRequest, (0, sF.f)(JSON.stringify(FF)))
      },
      answerUiRequest(FF) {
        var LF;
        let {
          id: yF,
          accepted: EF
        } = FF;
        null === (LF = (0, ZF.h)()) || void 0 === LF || LF.send(sF.d.UiRequestResp, (0, sF.Z)({
          Ep: yF,
          Vp: EF,
          Up: 5
        }))
      },
      chooseRewardedAd(FF) {
        var LF;
        let {
          id: yF,
          accepted: EF
        } = FF;
        null === (LF = (0, ZF.h)()) || void 0 === LF || LF.send(sF.d.UiRequestResponded, (0, sF.Y)({
          id: yF,
          accepted: EF
        }))
      },
      answerCreatorPurchase(FF) {
        var LF;
        null === (LF = (0, ZF.h)()) || void 0 === LF || LF.send(sF.d.CreatorPurchaseAnswer, (0, sF.x)(FF))
      },
      requestLeaderboard(FF) {
        var LF;
        let {
          category: yF,
          timeframe: EF,
          seeTop: VF
        } = FF;
        null === (LF = (0, ZF.h)()) || void 0 === LF || LF.send(sF.d.LeaderboardRequest, {
          category: yF,
          timeframe: EF,
          seeTop: VF
        })
      }
    };
    let vy = !1;

    function Qy() {
      vy || (vy = !0, (0, fF.l)(oF.h, (FF => {
        const LF = (0, SF.g)(oF.h, FF);
        "string" === typeof LF && Promise.resolve().then((() => yF(5338))).then((FF => {
          let {
            onCosmeticPackGranted: yF
          } = FF;
          yF(LF)
        }))
      })), (0, fF.l)(oF.eb, (FF => {
        const LF = (0, SF.g)(oF.eb, FF);
        "number" === typeof LF && rF.j.Hr("serverUpdating", Date.now() + LF, !0)
      })), (0, fF.l)(oF.D, (FF => {
        const LF = (0, SF.g)(oF.D, FF);
        if ((0, SF.c)(LF)) {
          const {
            bU: FF,
            vU: yF
          } = LF;
          ! function(FF) {
            let {
              bU: LF,
              vU: yF
            } = FF;
            const EF = null !== LF && void 0 !== LF ? LF : (0, jL.b)().gameNameWithVariation;
            (0, uy.u)(EF) && ((0, Ay.k)(), (0, Ny.lb)((() => {
              console.log("Received matchmaking order from game server to game", LF), (0, xF.h)("inGameReplay"), (0, ry.navigatePreserveSearch)((0, Hy.e)(EF, null !== yF && void 0 !== yF ? yF : void 0))
            }), "video_start"))
          }({
            bU: "string" === typeof FF ? FF : null,
            vU: "string" === typeof yF ? yF : null
          })
        }
      })), (0, fF.l)(wF.sc.NewUiRequest, (FF => {
        const LF = (0, SF.i)(FF);
        (0, SF.c)(LF) && "number" === typeof LF.id && (0, SF.c)(LF.clientParameters) && function(FF, LF) {
          rF.j.Hr("newUiRequest", {
            id: FF,
            clientParameters: LF
          }, !0)
        }(LF.id, LF.clientParameters)
      })), (0, fF.l)(oF.Z, (FF => {
        const LF = (0, SF.g)(oF.Z, FF);
        "number" === typeof LF && function(FF) {
          rF.j.Hr("removeUiRequest", FF, !0);
          const LF = Gy.get(FF);
          LF && (LF.tearDownNotification(), Gy.delete(FF))
        }(LF)
      })), (0, fF.k)(ey), (0, fF.l)(wF.sc.UiRequestPopup, (FF => {
        const LF = (0, SF.i)(FF);
        if ((0, SF.c)(LF) && "number" === typeof LF.id && ("string" === typeof LF.text || (0, SF.c)(LF.text) && "string" === typeof LF.text.translationKey)) {
          const FF = LF.id;
          ! function(FF, LF, yF, VF) {
            const UF = "string" === typeof LF ? {
                translationKey: LF
              } : LF,
              ZF = Cy.NotificationProvider.showPromptPopup({
                title: UF.translationKey,
                textOpts: {
                  title: (0, Jy.h)(UF.params, EF.gameBridge.latest("hiddenPlayerNames"))
                },
                confirmText: "general:yes",
                cancelText: "general:no",
                tone: yF ? "destructive" : "default",
                unlockPointerKey: "uiRequestPopup"
              });
            Gy.set(FF, ZF), ZF.getResult().then((LF => {
              Gy.delete(FF), "notificationTornDown" !== LF && VF(LF)
            }))
          }(FF, LF.text, !0 === LF.destructive, (LF => {
            by.answerUiRequest({
              id: FF,
              accepted: LF
            })
          }))
        }
      })), (0, fF.l)(wF.sc.TopRightHelper, (FF => {
        const LF = (0, SF.i)(FF);
        void 0 !== LF && rF.j.Hr("TopRightHelper", LF, !0)
      })), (0, fF.l)(wF.sc.TaskProgress, (FF => {
        const LF = (0, SF.i)(FF);
        (0, SF.c)(LF) && "string" === typeof LF.taskId && "number" === typeof LF.progress && py({
          taskId: LF.taskId,
          progress: LF.progress
        })
      })))
    }
    const My = PF.g.jC / 2,
      wy = [My, -My, -My, -My, My, My, -My, My],
      ay = [0, 0, 0];

    function Ry(FF, LF, yF) {
      for (let EF = 0; EF < FF.length; EF += 2)
        if (FF[EF] === LF && FF[EF + 1] === yF) return !0;
      return !1
    }
    const qy = {
      blocksStandingOn: function() {
        const FF = (0, ZF.h)();
        if (null === FF) return [];
        const {
          api: LF,
          chunks: yF,
          tables: EF
        } = FF;
        if (!LF.readPosition(LF.localId, ay)) return [];
        const [VF, UF, pF] = ay, uF = Math.ceil(UF) - 1, HF = [], NF = [];
        for (let ZF = 0; ZF < wy.length; ZF += 2) {
          const FF = VF + wy[ZF],
            LF = pF + wy[ZF + 1];
          if (Number.isInteger(FF) || Number.isInteger(LF)) continue;
          const UF = Math.floor(FF),
            rF = Math.floor(LF);
          if (Ry(NF, UF, rF)) continue;
          const AF = yF.Hp(UF, uF, rF);
          EF.isSolidBlockId(AF) && (NF.push(UF, rF), HF.push(EF.nameOfId(AF)))
        }
        return HF
      },
      dropAhead: function() {
        const FF = (0, ZF.h)();
        return null !== FF && 0 !== (nF.v.playerFlags(FF.api.apiView, 0) & nF.xd.DropAhead)
      }
    };
    var gy = yF(42766),
      fy = yF(44193),
      ty = yF(10157),
      Xy = yF(44113);
    const ky = new Set(["replayLoad", "replaySave", "replaySaveAs", "replayTimelineZoomIn", "replayTimelineZoomOut"]),
      Py = new Set(["replaySkipBack", "replaySkipForward", "replaySpeedUp", "replaySpeedDown", "replayRecordKeyframe"]);

    function ny() {
      const FF = new Set;
      return {
        add: LF => (FF.add(LF), () => {
          FF.delete(LF)
        }),
        fire() {
          for (const LF of FF) LF()
        }
      }
    }
    const Iy = Object.freeze([]);

    function Dy(FF, LF) {
      let yF, {
        rereads: EF,
        followLocalId: VF
      } = LF;
      const ZF = () => (yF = (0, AF.p)(yF, FF()), yF);
      return {
        current: ZF,
        watch(FF) {
          const LF = (0, gF.d)((LF => {
            EF(LF) && FF(ZF())
          }));
          if (!VF) return LF;
          let yF = (0, qF.f)();
          const pF = (0, UF.C)((() => {
            const LF = (0, qF.f)();
            LF !== yF && (yF = LF, FF(ZF()))
          }));
          return () => {
            LF(), pF()
          }
        }
      }
    }
    const Wy = {
        players: Dy((function() {
          const FF = gF.g.ids(),
            LF = {};
          for (const UF of FF) {
            var yF, EF, VF;
            LF[UF] = {
              name: null !== (yF = gF.g.getName(UF)) && void 0 !== yF ? yF : null,
              ranks: null !== (EF = gF.g.getSetting(UF, "ranks")) && void 0 !== EF ? EF : Iy,
              cosmetics: null !== (VF = (0, gF.h)(UF)) && void 0 !== VF ? VF : null
            }
          }
          return {
            ids: FF,
            byId: LF,
            localId: (0, qF.f)()
          }
        }), {
          rereads: FF => "roster" !== FF.kind || FF.members || FF.settings.has("ranks"),
          followLocalId: !0
        }),
        lobbyLeaderboardRows: Dy((function() {
          const FF = {};
          for (const VF of gF.g.ids()) {
            var LF, yF, EF;
            FF[VF] = {
              colour: null !== (LF = gF.g.getSetting(VF, "colorInLobbyLeaderboard")) && void 0 !== LF ? LF : null,
              values: null !== (yF = gF.g.getSetting(VF, "lobbyLeaderboardValues")) && void 0 !== yF ? yF : null,
              tags: null !== (EF = gF.g.getSetting(VF, "lobbyLeaderboardTags")) && void 0 !== EF ? EF : null
            }
          }
          return FF
        }), {
          rereads: function(FF) {
            if ("roster" !== FF.kind) return "reset" === FF.kind;
            const {
              members: LF,
              settings: yF
            } = FF;
            return LF || yF.has("colorInLobbyLeaderboard") || yF.has("lobbyLeaderboardValues") || yF.has("lobbyLeaderboardTags")
          },
          followLocalId: !1
        })
      },
      Ky = {
        cosmeticsUpdated: {
          watch: FF => (0, gF.d)((LF => {
            if ("cosmetics" !== LF.kind) return;
            const yF = (0, qF.f)();
            FF(LF.updates.map((FF => {
              let {
                sF: LF,
                SF: EF,
                lF: VF
              } = FF;
              return {
                local: LF === yF,
                SF: EF,
                lF: VF
              }
            })))
          }))
        }
      };
    var cy = yF(5763),
      my = yF(2378),
      hy = yF(1153),
      zy = yF(44285);
    let By = !1,
      oy = null;
    var sy = yF(39324),
      Sy = yF(42592);
    const ly = {
      setShopOpen(FF) {
        var LF;
        null === (LF = (0, ZF.h)()) || void 0 === LF || LF.send(sF.d.ShopMenuChanged, (0, sF.V)(FF))
      },
      buyShopItem(FF) {
        var LF;
        let {
          categoryKey: yF,
          itemKey: EF,
          userInput: VF
        } = FF;
        null === (LF = (0, ZF.h)()) || void 0 === LF || LF.send(sF.d.ItemBought, {
          categoryKey: yF,
          itemKey: EF,
          shopVersion: HF.c.get("_shopVersion"),
          userInput: VF
        })
      },
      saveBedwarsQuickBuy(FF) {
        var LF;
        let {
          pins: yF
        } = FF;
        null === (LF = (0, ZF.h)()) || void 0 === LF || LF.clientApi.sendMessageToServer(sy.c, {
          bedwarsQuickBuyPins: yF
        })
      },
      setLobbyPromoShown(FF) {
        var LF;
        null === (LF = (0, ZF.h)()) || void 0 === LF || LF.clientApi.sendMessageToServer(Sy.j, {
          shown: FF
        })
      }
    };
    let Oy = !1;
    var jy = yF(7639);
    const Yy = kL.s.LookFrozen | kL.s.ClicksSuppressed;

    function xy(FF, LF) {
      var yF;
      null !== (yF = (0, ZF.h)()) && void 0 !== yF && yF.send(FF, LF) || console.warn(`[bloxd-wasm-client] message ${FF} not sent: no live game or the core's command ring is full`)
    }(0, fF.l)(oF.gb, (FF => {
      const LF = (0, SF.g)(oF.gb, FF);
      void 0 !== LF && rF.j.Hr("setDiscordReportKey", LF)
    }));
    const Ty = {
      ignorePlayer(FF) {
        xy(sF.d.IgnoreUser, (0, sF.G)({
          wZ: FF
        }))
      },
      reportPlayer(FF) {
        let {
          playerId: LF,
          chatMsgId: yF,
          contextChatMsgIds: EF,
          policy: VF,
          details: UF
        } = FF;
        xy(sF.d.UserReport, (0, sF.db)({
          Pp: LF,
          np: yF,
          policy: VF,
          kp: UF,
          Ip: EF
        }))
      },
      reportWorldCodeChat(FF) {
        let {
          chatMsgId: LF,
          policy: yF,
          details: EF
        } = FF;
        xy(sF.d.UserReport, (0, sF.db)({
          Pp: "",
          np: LF,
          policy: yF,
          kp: EF,
          Ip: []
        }))
      },
      requestDiscordReportKey(FF) {
        xy(sF.d.ReqDiscordReportKey, (0, sF.O)(FF))
      },
      reportLobbyOrGame(FF) {
        let {
          target: LF,
          policy: yF,
          details: EF
        } = FF;
        "customGame" === LF ? xy(sF.d.CustomGameReport, (0, sF.z)({
          policy: yF,
          kp: EF
        })) : xy(sF.d.LobbyReport, (0, sF.I)({
          policy: yF,
          kp: EF
        }))
      },
      updateMyCosmetic(FF) {
        xy(sF.d.UpdateMyCosmetic, (0, sF.cb)(FF))
      },
      holdEmoteWheel(FF) {
        !FF || nL ? (0, jy.e)(Yy, FF ? Yy : 0) : rF.j.Hr("requestEmoteWheelHoldRelease")
      }
    };
    var iy = yF(44423),
      dy = yF(9693);
    const FE = [0, 0, 0],
      LE = [0, 0, 0],
      yE = [0, 0, 0],
      EE = {
        blockAtViewPoint(FF) {
          let {
            x: LF,
            y: yF
          } = FF;
          const EF = (0, ZF.h)();
          if (null === EF || void 0 === EF || !EF.renderFrame.hasView) return null;
          const {
            renderFrame: VF,
            clientApi: UF,
            api: pF
          } = EF;
          let uF = 0;
          return function(FF, LF, yF, EF, VF, UF) {
            const ZF = [Math.floor(LF[0]), Math.floor(LF[1]), Math.floor(LF[2])],
              pF = [0, 0, 0],
              uF = [1 / 0, 1 / 0, 1 / 0],
              HF = [1 / 0, 1 / 0, 1 / 0];
            for (let AF = 0; AF < 3; AF++) pF[AF] = Math.sign(yF[AF]), 0 !== pF[AF] && (HF[AF] = Math.abs(1 / yF[AF]), uF[AF] = (ZF[AF] + (pF[AF] > 0 ? 1 : 0) - LF[AF]) / yF[AF]);
            let NF = 0,
              rF = Math.abs(yF[0]) > Math.abs(yF[1]) ? 0 : 1;
            for (Math.abs(yF[2]) > Math.abs(yF[rF]) && (rF = 2); NF <= EF;) {
              if (FF(ZF[0], ZF[1], ZF[2])) return VF[0] = ZF[0], VF[1] = ZF[1], VF[2] = ZF[2], UF[0] = 0, UF[1] = 0, UF[2] = 0, UF[rF] = -pF[rF], !0;
              rF = uF[0] < uF[1] ? 0 : 1, uF[2] < uF[rF] && (rF = 2), NF = uF[rF], ZF[rF] += pF[rF], uF[rF] += HF[rF]
            }
            return !1
          }(((FF, LF, yF) => (uF = UF.getBlockId(FF, LF, yF), 0 !== uF)), VF.cameraPosition, function(FF, LF, yF, EF) {
            const VF = 2 * LF - 1,
              UF = 1 - 2 * yF,
              ZF = FF(0) - VF * FF(3),
              pF = FF(4) - VF * FF(7),
              uF = FF(8) - VF * FF(11),
              HF = FF(1) - UF * FF(3),
              NF = FF(5) - UF * FF(7),
              rF = FF(9) - UF * FF(11);
            EF[0] = pF * rF - uF * NF, EF[1] = uF * HF - ZF * rF, EF[2] = ZF * NF - pF * HF;
            const AF = EF[0] * FF(3) + EF[1] * FF(7) + EF[2] * FF(11) < 0 ? -1 : 1,
              CF = Math.hypot(EF[0], EF[1], EF[2]) * AF;
            return EF[0] /= CF, EF[1] /= CF, EF[2] /= CF, EF
          }((FF => nF.v.viewProj(pF.apiView, 0, FF)), LF, yF, FE), 128, LE, yE) ? {
            pos: [LE[0], LE[1], LE[2]],
            normal: [yE[0], yE[1], yE[2]],
            name: (0, dy.c)(uF)
          } : null
        }
      },
      VE = {
        setBlockHighlight(FF) {
          var LF;
          null === (LF = (0, ZF.h)()) || void 0 === LF || LF.setBlockHighlight(FF)
        }
      };
    var UE = yF(2651),
      ZE = yF(44432),
      pE = yF(44258),
      uE = yF(44443),
      HE = yF(2793),
      NE = yF(894);
    const rE = {
        icon: ".EntireInventoryWrapper .InvenBodyRight .InvenItem .DrawnBlockIcon",
        fallbackRem: 4,
        asked: new Set
      },
      AE = {
        icon: ".EntireInventoryWrapper .LazyLoadedItemWrapper .InvenItem .DrawnBlockIcon",
        fallbackRem: .9 * rE.fallbackRem,
        asked: new Set
      },
      CE = 2e3,
      JE = 4;
    let GE = [],
      eE = !1,
      bE = !1,
      vE = !1;
    const QE = new Set,
      ME = [];
    let wE = 0,
      aE = null;

    function RE() {
      return eE && (0, ZE.h)()
    }

    function qE() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : EF.gameBridge.latest("inventory");
      if (vE && !bE) {
        for (const yF of FF.player) {
          var LF;
          if (null !== yF) gE(null !== (LF = yF.icon) && void 0 !== LF ? LF : yF.name, rE)
        }
        for (const FF of [...nF.K, ...GE]) gE(FF, AE);
        tE()
      }
    }

    function gE(FF, LF) {
      LF.asked.has(FF) || QE.has(FF) || ("model" === EF.gameBridge.lookup("itemIcon", FF).kind ? (LF.asked.add(FF), ME.push({
        name: FF,
        slot: LF
      })) : QE.add(FF))
    }

    function fE(FF) {
      GE = FF, qE()
    }

    function tE() {
      !vE || bE || null !== aE || 0 === ME.length || wE >= JE || (aE = (0, NE.i)((() => {
        aE = null;
        const FF = ME.shift();
        void 0 !== FF && vE && (wE++, async function(FF, LF) {
          var yF, VF;
          if (await (0, ZE.k)(), !vE) return void LF.asked.delete(FF);
          if (!(0, ZE.h)()) return void(bE = !0);
          const UF = window.devicePixelRatio,
            ZF = null !== (yF = null === (VF = document.querySelector(LF.icon)) || void 0 === VF ? void 0 : VF.getBoundingClientRect().width) && void 0 !== yF ? yF : 0,
            pF = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
            uF = Math.round((ZF > 0 ? ZF : LF.fallbackRem * pF) * UF);
          try {
            await EF.gameBridge.query("blockIcon", {
              name: FF,
              size: uF,
              lineWidth: (0, HE.c)(UF)
            }) || LF.asked.delete(FF)
          } catch {
            LF.asked.delete(FF)
          }
        }(FF.name, FF.slot).finally((() => {
          wE--, tE()
        })), tE())
      }), {
        timeoutMs: CE
      }))
    }
    var XE = yF(9684),
      kE = yF(7795);
    const PE = "particle-",
      nE = new Set(kE.d);

    function IE(FF) {
      return nE.has(FF)
    }
    var DE = yF(44450),
      WE = yF(6283),
      KE = yF(6290);
    let cE = null,
      mE = null;

    function hE(FF) {
      const LF = FF.startsWith(KE.o),
        yF = FF.startsWith(KE.p),
        [EF, VF = EF, UF = EF] = (LF ? FF.slice(KE.o.length) : yF ? FF.slice(KE.p.length) : FF).split(KE.k);
      return {
        top: EF,
        left: VF,
        right: UF,
        half: LF,
        pane: yF
      }
    }

    function zE(FF) {
      const LF = null === cE ? void 0 : (0, WE.e)(FF),
        yF = void 0 === LF ? 0 : cE.codes[LF];
      return 0 === yF ? void 0 : cE.pool[yF - 1]
    }
    var BE = yF(6279);
    let oE = null,
      sE = null;
    let SE = null,
      lE = null;

    function OE(FF) {
      var LF, yF;
      return null !== (LF = null === (yF = lE) || void 0 === yF ? void 0 : yF.drawnBlockModelIconUrl(FF)) && void 0 !== LF ? LF : null
    }
    var jE = yF(41706),
      YE = yF(41727);
    const xE = "item:";
    let TE = null,
      iE = null,
      dE = null,
      FV = null,
      LV = !1,
      yV = !1;

    function EV() {
      return yV || (yV = !0, (SE ??= yF.e(3).then((() => yF(65236))).then((FF => (lE = FF, !0)), (FF => (console.warn("Block model icons failed to load, so model blocks show their flat sprite", FF), !1))), SE).then((FF => {
        FF && (0, UE.c)()
      }))), dE ??= Promise.all([(0, BE.e)(), (mE ??= yF.e(0).then((() => yF(65224))).then((FF => {
        let {
          BLOCK_FACE_RUNS: LF,
          BLOCK_FACES: yF,
          MAX_FACE_ITEM_ID: EF
        } = FF;
        cE = {
          codes: (0, KE.F)(LF, EF + 1),
          pool: yF.split(KE.v).map(hE)
        }
      }), (FF => {
        throw mE = null, FF
      })), mE), (0, YE.e)(), yF.e(288).then((() => yF(39312)))]).then((FF => {
        let [, , LF, yF] = FF;
        LF.followBundledTextures(), TE = LF, iE = yF, (0, UE.c)()
      }), (FF => {
        dE = null, console.warn("[bloxd-wasm-client] the item icon tables did not load, so item icons stay blank", FF)
      })), dE
    }

    function VV(FF) {
      var LF, yF;
      return null !== (LF = null === (yF = (0, jE.g)()) || void 0 === yF ? void 0 : yF.textureUrl(FF)) && void 0 !== LF ? LF : TE.itemSpriteUrl(FF)
    }

    function UV(FF) {
      var LF, yF;
      return null !== (LF = null === (yF = (0, jE.g)()) || void 0 === yF ? void 0 : yF.textureUrl(FF)) && void 0 !== LF ? LF : TE.blockTextureUrl(FF)
    }

    function ZV(FF) {
      var LF;
      return null !== (LF = (0, BE.c)(FF)) && void 0 !== LF ? LF : FF
    }

    function pV(FF) {
      const LF = (0, jE.g)();
      return null !== LF && (null !== LF.textureUrl(ZV(FF)) || function(FF) {
        var LF, yF;
        return null !== (LF = null === (yF = lE) || void 0 === yF ? void 0 : yF.blockModelIconModels(FF)) && void 0 !== LF ? LF : [FF]
      }(FF).some((FF => null !== LF.modelUrl(FF))))
    }

    function uV(FF, LF) {
      var yF, EF, VF;
      return null !== (yF = null !== (EF = null !== (VF = UV(FF)) && void 0 !== VF ? VF : null === LF || void 0 === LF ? void 0 : LF.rotated[FF]) && void 0 !== EF ? EF : null === LF || void 0 === LF ? void 0 : LF.animated[FF]) && void 0 !== yF ? yF : TE.notFoundUrl()
    }

    function HV(FF) {
      return void 0 !== (0, WE.e)(FF) ? FF : /^[1-9][0-9]*$/.test(FF) ? (0, WE.h)(Number(FF)) : void 0
    }

    function NV(FF) {
      var LF;
      if (FF.startsWith(xE)) {
        var yF;
        const LF = (0, BE.c)(FF.slice(5));
        return null !== (yF = void 0 === LF ? null : VV(LF)) && void 0 !== yF ? yF : TE.notFoundUrl()
      }
      return null !== (LF = TE.particleUrl(FF)) && void 0 !== LF ? LF : TE.notFoundUrl()
    }

    function rV(FF, LF) {
      let {
        half: yF,
        pane: EF
      } = LF;
      return EF ? "PaneBlock" : "StairsBlock" === FF ? FF : yF ? "SlabBlock" : "CubeBlock"
    }
    const AV = {
        async blockIcon(FF) {
          var LF;
          let {
            name: EF,
            size: VF,
            lineWidth: UF
          } = FF;
          await EV();
          const ZF = null !== (LF = HV(EF)) && void 0 !== LF ? LF : EF,
            pF = function(FF, LF, yF) {
              return null !== lE && lE.hasBlockModelIcon(FF) ? lE.getBlockModelIconUrl(FF, LF, yF) : null
            }(ZF, VF, UF);
          if (null !== pF) return pF;
          const uF = zE(ZF),
            HF = (0, WE.e)(ZF),
            NF = void 0 === HF || null === iE ? void 0 : iE.itemTypeNameOf(HF);
          if (null === TE || void 0 === uF) return "";
          const rF = [uF.top, uF.left, uF.right].some((FF => null === UV(FF))),
            AF = rF ? await (FV ??= yF.e(9).then((() => yF(39554))).then((FF => (LV && (LV = !1, (0, UE.c)()), {
              rotated: FF.rotatedBlockTextures,
              animated: FF.animatedBlockTextures
            })), (FF => (FV = null, LV = !0, console.warn("[bloxd-wasm-client] the built block atlas did not load, so some block icons stay blank", FF), null))), FV) : null;
          if (rF && null === AF) return "";
          const CF = {
              top: uV(uF.top, AF),
              left: uV(uF.left, AF),
              right: uV(uF.right, AF),
              itemType: rV(NF, uF)
            },
            JF = (0, jE.c)(),
            GF = 0 === JF ? ZF : `${ZF}#${JF}`;
          return (await (oE ??= yF.e(1).then((() => yF(65228))).then((FF => (sE = FF, FF)), (FF => {
            throw oE = null, FF
          })), oE)).drawBlockIconUrl(GF, VF, UF, (() => CF))
        }
      },
      CV = {
        itemIcon: function(FF) {
          var LF, yF, VF, UF;
          if (null === TE) return EV(), EF.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(FF);
          if (IE(FF)) return {
            kind: "icon",
            url: null !== (yF = null !== (VF = null === (UF = (0, jE.g)()) || void 0 === UF ? void 0 : UF.textureUrl(FF)) && void 0 !== VF ? VF : TE.ingameIconUrl(FF)) && void 0 !== yF ? yF : TE.notFoundUrl()
          };
          if (FF.startsWith(PE)) return {
            kind: "icon",
            url: NV(FF.slice(9))
          };
          if (0 === (0, WE.l)()) return (0, DE.d)(), EF.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(FF);
          const ZF = null !== (LF = HV(FF)) && void 0 !== LF ? LF : FF,
            pF = (0, WE.e)(ZF),
            uF = void 0 === pF ? void 0 : iE.itemTypeNameOf(pF);
          if (void 0 !== zE(ZF)) return {
            kind: "drawnBlock"
          };
          const HF = function(FF) {
            var LF;
            return null !== (LF = VV(ZV(FF))) && void 0 !== LF ? LF : TE.notFoundUrl()
          }(ZF);
          if (function(FF) {
              return null !== lE && lE.hasBlockModelIcon(FF)
            }(ZF) && !pV(ZF)) return {
            kind: "model",
            url: HF,
            drawn: OE(ZF)
          };
          if ("Gun" === uF) return {
            kind: "gun",
            url: HF
          };
          if (void 0 !== pF && "GrayscaleArmour" === iE.itemTypeOf(pF) || Object.hasOwn(XE.e, ZF)) {
            var NF;
            const LF = null !== (NF = (0, XE.f)(FF)) && void 0 !== NF ? NF : (0, XE.f)(ZF);
            if (LF) return {
              kind: "item",
              url: HF,
              tint: LF
            }
          }
          return {
            kind: "item",
            url: HF
          }
        },
        hasIcon: function(FF) {
          return void 0 !== HV(FF) || IE(FF) || FF.startsWith(PE)
        },
        isItemName: function(FF) {
          return void 0 !== HV(FF)
        }
      };

    function JV() {
      (0, EF.installPageSources)({
        commands: {
          ...EF.DEFAULT_CLIENT_PAGE_SOURCES.commands,
          setChunkAddDistance: pE.l,
          prewarmCreativeIcons: fE
        },
        queries: AV,
        lookups: {
          ...EF.DEFAULT_CLIENT_PAGE_SOURCES.lookups,
          ...CV,
          bR: pE.f,
          drawCallStats: uE.k,
          iconsDrawAhead: RE
        }
      }), (0, UE.c)(), EV(), (0, oL.isWebKit)() || (0, ZE.k)(), eE || (eE = !0, rF.j.subscribe("gameJoined", (() => {
        var FF;
        vE = !1, null === (FF = aE) || void 0 === FF || FF(), aE = null;
        for (const {
            name: LF,
            slot: yF
          }
          of ME.splice(0)) yF.asked.delete(LF)
      })), rF.j.subscribe("gamePlayable", (() => {
        vE = !0, qE()
      })), EF.gameBridge.subscribe("inventory", qE), EF.gameBridge.subscribe("itemIconsVersion", (() => {
        QE.clear(), qE()
      })))
    }
    var GV = yF(691),
      eV = yF(44453);

    function bV(FF) {
      return FF.map(Math.floor).join(" ")
    }

    function vV(FF) {
      return null === FF.amount || 1 === FF.amount ? FF.name : `${FF.amount} ${FF.name}`
    }
    var QV = yF(44116);

    function MV(FF) {
      var LF, yF, EF;
      if (!FF) return QV.e;
      const VF = FF.playerFeet();
      if (!VF) return "The player isn't in the world yet, so nothing in it can be seen.";
      const {
        slots: UF,
        heldSlot: ZF
      } = FF.inventory();
      return function(FF) {
        const LF = [];
        null !== FF.game && LF.push(`Game: ${FF.game}.`);
        const yF = null === FF.health ? "" : `, health ${Math.round(FF.health)}${null===FF.maxHealth?"":` of ${Math.round(FF.maxHealth)}`}`;
        LF.push(`The player (the creator) stands at ${bV(FF.position)}${yF}, ${FF.creative?"in":"not in"} creative mode.`);
        const EF = FF.slots[FF.heldSlot];
        LF.push(EF ? `Holding (slot ${FF.heldSlot}): ${vV(EF)}.` : `Holding nothing (slot ${FF.heldSlot} is empty).`);
        const VF = FF.slots.flatMap(((FF, LF) => FF ? [`slot ${LF}: ${vV(FF)}`] : []));
        LF.push(VF.length > 0 ? `Inventory: ${VF.join(", ")}.` : "Inventory: empty.");
        const UF = LF => Math.hypot(LF.position[0] - FF.position[0], LF.position[1] - FF.position[1], LF.position[2] - FF.position[2]),
          ZF = [...FF.nearby].sort(((FF, LF) => UF(FF) - UF(LF)));
        if (0 === ZF.length) LF.push("No other players or mobs are near enough to see.");
        else {
          LF.push("Near them, nearest first:");
          for (const FF of ZF.slice(0, 20)) {
            const yF = "player" === FF.kind ? `player "${FF.name||"?"}"` : FF.name && FF.name !== FF.kind ? `${FF.kind} "${FF.name}"` : FF.kind,
              EF = Math.round(UF(FF));
            LF.push(`- ${yF} at ${bV(FF.position)}, ${EF} block${1===EF?"":"s"} away`)
          }
          ZF.length > 20 && LF.push(`- and ${ZF.length-20} more further away`)
        }
        return FF.droppedItems > 0 && LF.push(`${FF.droppedItems} dropped item${1===FF.droppedItems?" is":"s are"} on the ground nearby.`), LF.join("\n")
      }({
        game: null !== (LF = (0, jL.b)().gameNameWithVariation) && void 0 !== LF ? LF : null,
        position: VF,
        health: null !== (yF = HF.c.get("_health")) && void 0 !== yF ? yF : null,
        maxHealth: null !== (EF = HF.c.get("_totalMaxHealth")) && void 0 !== EF ? EF : null,
        creative: !0 === HF.c.get("creative"),
        heldSlot: ZF,
        slots: UF,
        nearby: FF.nearby(),
        droppedItems: FF.droppedItems()
      })
    }

    function wV(FF) {
      if (null === FF || void 0 === FF || !FF.isCoreRunning) return null;
      const {
        api: LF,
        chunks: yF,
        items: EF,
        tables: VF
      } = FF;
      return {
        playerFeet() {
          const FF = LF.YM(LF.localId);
          return null !== FF && void 0 !== FF && FF.every(Number.isFinite) ? FF : null
        },
        chunkBlocks: FF => yF.isLoaded(FF[0], FF[1], FF[2]) ? (FF, LF, EF) => yF.Hp(FF, LF, EF) : null,
        blockName: FF => VF.nameOfId(FF),
        inventory: () => ({
          slots: EF.playerItems().map((FF => FF ? {
            name: FF.name,
            amount: FF.amount
          } : null)),
          heldSlot: EF.selectedSlot
        }),
        nearby() {
          const yF = [];
          for (let VF = 0; VF < LF.idStr.length; VF++) {
            var EF;
            const UF = LF.idStr[VF],
              ZF = LF.serverIds[VF],
              pF = LF.kinds[VF];
            if (null === UF || LF.isLocal(ZF) || pF >>> nF.d !== nF.t.Lifeform) continue;
            const uF = LF.YM(ZF),
              HF = GV.e[pF & nF.g];
            uF && void 0 !== HF && yF.push({
              kind: "Player" === HF ? "player" : HF,
              name: null !== (EF = FF.clientApi.getEntityName(UF)) && void 0 !== EF ? EF : null,
              position: uF
            })
          }
          return yF
        },
        droppedItems() {
          let FF = 0;
          for (let yF = 0; yF < LF.idStr.length; yF++) null !== LF.idStr[yF] && LF.kinds[yF] >>> nF.d === nF.t.Item && FF++;
          return FF
        }
      }
    }
    const aV = {
        worldCodeAiChunk: FF => Promise.resolve(function(FF, LF) {
          if (!FF) return QV.b;
          const yF = FF.playerFeet();
          if (!yF) return "The player isn't in the world yet, so no blocks can be seen.";
          const EF = PF.g.qr,
            VF = (0, eV.h)(null !== LF && void 0 !== LF ? LF : yF, EF),
            UF = FF.chunkBlocks(VF);
          return UF ? (0, eV.c)(VF, EF, ((LF, yF, EF) => {
            const VF = UF(LF, yF, EF);
            return 0 === VF ? null : FF.blockName(VF).split("|")[0]
          }), yF) : `The chunk from ${VF.join(" ")} isn't loaded: only chunks near the player are. The player's feet are at ${yF.map(Math.floor).join(" ")}.`
        }(wV((0, ZF.h)()), FF)),
        worldCodeAiGameState: () => Promise.resolve(MV(wV((0, ZF.h)())))
      },
      RV = function(FF) {
        const LF = ny(),
          EF = ny(),
          VF = new Set,
          UF = new Set,
          ZF = () => {
            var LF, yF;
            return null !== (LF = null === (yF = FF.runtime()) || void 0 === yF ? void 0 : yF.currentViewer) && void 0 !== LF ? LF : null
          };
        let pF = null,
          uF = null;
        const HF = (FF, LF) => ({
            current: FF,
            watch(yF) {
              let EF = FF();
              return LF.add((() => {
                const LF = FF();
                LF !== EF && (EF = LF, yF(LF))
              }))
            }
          }),
          NF = FF => ({
            watch: LF => (FF.add(LF), () => {
              FF.delete(LF)
            })
          }),
          CF = FF => {
            const LF = ZF(),
              yF = null === LF || void 0 === LF ? void 0 : LF.view;
            LF && yF && LF.seek(Math.max(0, Math.min(yF.totalTicks - 1, yF.Kr + FF * aF._d)))
          },
          JF = {
            replay: HF((() => {
              var FF;
              const LF = ZF(),
                yF = null !== (FF = null === LF || void 0 === LF ? void 0 : LF.view) && void 0 !== FF ? FF : null;
              return null === LF || null === yF || yF.state === aF.Kd.None ? (pF = null, null) : (pF = (0, AF.p)(pF, {
                id: LF.id,
                Kr: yF.Kr,
                totalTicks: yF.totalTicks,
                bA: aF._d,
                playing: yF.state === aF.Kd.Playing,
                speed: yF.speed,
                cameraMode: yF.cameraMode,
                freecam: "freecam" === yF.cameraMode
              }), pF)
            }), LF),
            replayEdits: HF((() => {
              var FF;
              const LF = ZF(),
                yF = null !== (FF = null === LF || void 0 === LF ? void 0 : LF.view) && void 0 !== FF ? FF : null;
              return null === LF || null === yF || yF.state === aF.Kd.None ? (uF = null, null) : (uF = (0, AF.p)(uF, {
                cameraKeyframes: [...LF.keyframes],
                playbackMark: yF.mark,
                fileName: LF.fileName,
                unsavedChanges: LF.unsavedChanges,
                suggestSaveAs: LF.suggestSaveAs
              }), uF)
            }), LF),
            replayRecorder: HF((() => {
              var LF, yF;
              return null !== (LF = null === (yF = FF.runtime()) || void 0 === yF ? void 0 : yF.recorder.current) && void 0 !== LF ? LF : Xy.b.states.replayRecorder.current()
            }), EF),
            replayVideoExporting: {
              current: fy.b,
              watch: FF => (0, rF.l)("replayViewer|videoExportChanged", (() => {
                FF((0, fy.b)())
              }))
            }
          },
          GF = {
            replayUiActionRequested: NF(UF),
            replayViewerRequested: NF(VF)
          },
          eF = FF => {
            for (const LF of VF) LF(FF)
          },
          bF = () => {
            var EF;
            !0 === (null === (EF = ZF()) || void 0 === EF ? void 0 : EF.isOpen) && Promise.all([yF.e(133), yF.e(92)]).then((() => yF(65216))).then((yF => {
              let {
                startWasmReplayVideoExport: EF
              } = yF;
              return EF({
                viewer: ZF,
                canvas: () => {
                  var LF, yF;
                  return null !== (LF = null === (yF = FF.canvas) || void 0 === yF ? void 0 : yF.call(FF)) && void 0 !== LF ? LF : null
                },
                watchViewer: LF.add,
                requestViewer: eF
              })
            }), (FF => {
              console.error("Couldn't load the video export", FF), Cy.NotificationProvider.showAlertPopup({
                title: "Video export failed",
                subtitle: "Check your connection, then try again."
              })
            })).catch((FF => {
              console.error("The video export failed", FF)
            }))
          },
          vF = {
            replayAction(FF) {
              if ((0, fy.b)()) return;
              const LF = ZF();
              switch (FF) {
                case "replaySkipBack":
                  CF(-1);
                  break;
                case "replaySkipForward":
                  CF(1);
                  break;
                case "replaySpeedUp":
                case "replaySpeedDown":
                  null !== LF && void 0 !== LF && LF.view && LF.setSpeed((0, gy.e)(LF.view.speed, "replaySpeedUp" === FF ? "up" : "down"));
                  break;
                case "replayRecordKeyframe":
                  null === LF || void 0 === LF || LF.addKeyframe()
              }
            },
            setReplayPlaying(FF) {
              var LF, yF;
              (0, fy.b)() || (FF ? null === (LF = ZF()) || void 0 === LF || LF.play() : null === (yF = ZF()) || void 0 === yF || yF.pause())
            },
            seekReplay(FF) {
              var LF;
              let {
                Kr: yF,
                ignorePlaybackMark: EF
              } = FF;
              null === (LF = ZF()) || void 0 === LF || LF.seek(yF, null !== EF && void 0 !== EF && EF)
            },
            setReplayCameraMode(FF) {
              var LF;
              null === (LF = ZF()) || void 0 === LF || LF.setCameraMode(FF)
            },
            syncReplayCameraMode() {},
            setReplayCameraKeyframe(FF) {
              var LF;
              null === (LF = ZF()) || void 0 === LF || LF.setKeyframe(FF)
            },
            moveReplayCameraKeyframe(FF) {
              var LF;
              let {
                from: yF,
                to: EF
              } = FF;
              null === (LF = ZF()) || void 0 === LF || LF.moveKeyframe(yF, EF)
            },
            deleteReplayCameraKeyframes(FF) {
              var LF;
              let {
                start: yF,
                end: EF
              } = FF;
              null === (LF = ZF()) || void 0 === LF || LF.deleteKeyframes(yF, EF)
            },
            setReplayPlaybackMark(FF) {
              var LF;
              null === (LF = ZF()) || void 0 === LF || LF.setMark(FF)
            },
            playReplayFromStart() {
              var FF, LF;
              null === (FF = ZF()) || void 0 === FF || FF.setMark(null, {
                edit: !1
              }), null === (LF = ZF()) || void 0 === LF || LF.seek(0, !0)
            },
            cropReplay(FF) {
              var LF, yF;
              let {
                start: EF,
                end: VF
              } = FF;
              return !(0, fy.b)() && (null !== (LF = null === (yF = ZF()) || void 0 === yF ? void 0 : yF.crop(EF, VF)) && void 0 !== LF && LF)
            },
            holdReplayForShaderPackFailure(FF) {
              const LF = ZF();
              LF && (LF.holdForShaderPackFailure(), function(FF) {
                yF.e(162).then((() => yF(42202))).then((LF => {
                  let {
                    shaderPackPage: yF
                  } = LF;
                  yF.block(FF)
                })).catch((FF => {
                  console.warn("[bloxd-wasm-client] the shader pack could not be blocked", FF)
                }))
              }(FF))
            },
            exportReplayVideo() {
              bF()
            },
            toggleRecording() {
              var LF;
              null === (LF = FF.runtime()) || void 0 === LF || LF.recorder.toggleRecording()
            },
            saveClip() {
              var LF;
              null === (LF = FF.runtime()) || void 0 === LF || LF.recorder.saveClip()
            },
            setRecorderPrefs(LF) {
              var yF;
              let {
                clipping: EF,
                clipSeconds: VF
              } = LF;
              null === (yF = FF.runtime()) || void 0 === yF || yF.recorder.setPrefs(EF, VF)
            },
            setReplayViewerOpen(LF) {
              var yF;
              (0, fL.c)(LF) && (null === (yF = FF.runtime()) || void 0 === yF || yF.recorder.viewerShown(LF))
            },
            recordFlyingMiddleText(LF) {
              var yF;
              let {
                content: EF,
                GU: VF,
                angle: UF,
                eU: ZF
              } = LF;
              null === (yF = FF.runtime()) || void 0 === yF || yF.recorder.recordFlyingText(JSON.stringify(EF), VF, UF, ZF)
            },
            dragReplayCamera(LF) {
              var yF;
              let {
                dx: EF,
                dy: VF
              } = LF;
              null === (yF = FF.freecam()) || void 0 === yF || yF.drag(EF, VF)
            },
            moveReplayFreecam(LF) {
              var yF;
              null === (yF = FF.freecam()) || void 0 === yF || yF.move(LF)
            },
            holdReplayFreecamVertical(LF) {
              var yF;
              let {
                action: EF,
                held: VF
              } = LF;
              null === (yF = FF.freecam()) || void 0 === yF || yF.holdVertical(EF, VF)
            }
          },
          QF = FF => {
            var LF;
            const yF = ZF(),
              EF = null !== (LF = null === yF || void 0 === yF ? void 0 : yF.view) && void 0 !== LF ? LF : null;
            ky.has(FF) ? (FF => {
              for (const LF of UF) LF(FF)
            })(FF) : Py.has(FF) ? vF.replayAction(FF) : "replayPlayPause" === FF ? yF && EF && EF.state !== aF.Kd.None && vF.setReplayPlaying(EF.state !== aF.Kd.Playing) : "replayChangeCameraMode" === FF ? null === yF || void 0 === yF || yF.cycleCameraMode() : "replayExit" === FF ? !0 === (null === yF || void 0 === yF ? void 0 : yF.inPlayback) && (0, jL.p)((0, ty.f)()) : "replayExportVideo" === FF && bF()
          };
        let MF = !1;
        return {
          states: JF,
          events: GF,
          commands: vF,
          lookups: {
            replayCamera() {
              var LF, yF, EF;
              return !0 !== (null === (LF = ZF()) || void 0 === LF ? void 0 : LF.isOpen) ? null : null !== (yF = null === (EF = FF.cameraView) || void 0 === EF ? void 0 : EF.call(FF)) && void 0 !== yF ? yF : null
            },
            leaveGameReloadsPage() {
              var FF;
              return !0 === (null === (FF = ZF()) || void 0 === FF ? void 0 : FF.inPlayback)
            }
          },
          feed: {
            viewerChanged: () => {
              var FF;
              const yF = !0 === (null === (FF = ZF()) || void 0 === FF ? void 0 : FF.inPlayback);
              yF !== MF && (MF = yF, rF.j.Hr("connectedGameChanged")), LF.fire()
            },
            recorderChanged: EF.fire,
            keyDown: FF => {
              var LF;
              switch (FF) {
                case "recordGame":
                  return void vF.toggleRecording();
                case "recordClip":
                  return void((0, fL.b)() || vF.saveClip())
              }(0, fy.b)() || ("replayViewerOpen" !== FF ? FF.startsWith("replay") && ((0, fL.b)() || !0 === (null === (LF = ZF()) || void 0 === LF ? void 0 : LF.inPlayback)) && QF(FF) : eF("toggle"))
            }
          }
        }
      }({
        runtime: VF.p,
        cameraView: () => {
          var FF;
          const LF = null === (FF = (0, ZF.h)()) || void 0 === FF ? void 0 : FF.renderFrame;
          if (!LF) return null;
          const [yF, EF, VF] = LF.cameraPosition, [UF, pF, uF] = LF.cameraDirection;
          return {
            position: [yF, EF, VF],
            direction: [UF, pF, uF]
          }
        },
        canvas: () => {
          var FF, LF, yF;
          return null !== (FF = null === (LF = (yF = (0, UF.N)()).canvas) || void 0 === LF ? void 0 : LF.call(yF)) && void 0 !== FF ? FF : null
        },
        freecam: VF.n
      }),
      qV = {
        states: {
          ...vL,
          ...RL.i,
          ...RV.states,
          ...Wy,
          ...dF
        },
        events: {
          ...QL,
          ...tF,
          ...RL.g,
          ...mF.b,
          ...iy.l,
          ...RV.events,
          ...Ky,
          ...cF.e
        },
        commands: {
          ...KF,
          ...wL,
          ...kF,
          ...RL.e,
          ...by,
          ...Ty,
          ...cF.d,
          ...TL,
          ...RV.commands,
          ...ly,
          ...FL,
          ...VE,
          ...qL
        },
        queries: {
          ...RL.h,
          ...aV
        },
        lookups: {
          ...aL,
          ...OF,
          ...iy.o,
          ...RV.lookups,
          ...WF,
          ...qy,
          ...EE,
          ...LL
        }
      };

    function gV() {
      (0, pF.e)(fF.p), (0, VF.t)(RV.feed), (0, mF.e)(), Qy(), Oy || (Oy = !0, (0, fF.l)(oF.n, (FF => {
        const LF = (0, SF.g)(oF.n, FF);
        (0, SF.c)(LF) && rF.j.Hr("showShopFromServer", {
          toggle: LF.xF,
          TF: LF.TF
        }, !0)
      })), (0, fF.l)(wF.sc.OverShopInfo, (FF => {
        const LF = (0, SF.i)(FF);
        (0, SF.c)(LF) && rF.j.Hr("overShopInfo", LF.info, !0)
      })), (0, fF.l)(wF.sc.ShowShopTutorial, (() => {
        rF.j.Hr("showShopTutorial", null, !0)
      }))), By || (By = !0, (0, fF.h)((() => {
        var FF;
        (0, cy.resetLeaveEvents)(), null === (FF = oy) || void 0 === FF || FF(), oy = (0, fF.d)() ? (0, hy.onVisitSessionGameServerConnected)(fF.d) : null, (0, fF.d)() || rF.j.PJ()
      })), (0, fF.l)(wF.sc.SetCookie, (FF => {
        const LF = (0, SF.i)(FF),
          yF = (0, jL.b)().gameNameWithVariation;
        (0, SF.c)(LF) && "string" === typeof LF.key && null !== yF && (0, my.setCookie)(yF, LF.key, LF.value)
      })), (0, fF.l)(wF.sc.LeaveValues, (FF => {
        const LF = (0, SF.i)(FF);
        if ((0, SF.c)(LF) && "string" === typeof LF.leaveEventType) {
          const {
            leaveEventType: FF,
            category: yF,
            subCategory: EF,
            value: VF
          } = LF;
          (0, cy.updateLeaveValue)({
            leaveEventType: FF,
            category: yF,
            subCategory: EF,
            value: VF
          })
        }
      })), (0, fF.l)(wF.sc.CustomAnalyticsEvent, (FF => {
        const LF = (0, SF.i)(FF);
        if ((0, SF.c)(LF) && "string" === typeof LF.cat1) {
          const {
            cat1: FF,
            cat2: yF,
            cat3: EF,
            value: VF
          } = LF;
          (0, cy.logCustomAnalyticsEvent)({
            cat1: FF,
            cat2: yF,
            cat3: EF,
            value: VF
          })
        }
      })), (0, fF.l)(wF.sc.ProgressionEvent, (FF => {
        const LF = (0, SF.i)(FF);
        if ((0, SF.c)(LF)) {
          const {
            type: FF,
            location1: yF,
            location2: EF,
            location3: VF,
            score: UF
          } = LF;
          (0, cy.logProgressionEvent)({
            type: FF,
            location1: yF,
            location2: EF,
            location3: VF,
            score: UF
          })
        }
      })), (0, fF.l)(wF.sc.ResourceEvent, (FF => {
        const LF = (0, SF.i)(FF);
        if ((0, SF.c)(LF)) {
          const {
            type: FF,
            resourceType: yF,
            amount: EF,
            category: VF,
            itemName: UF
          } = LF;
          (0, cy.logResourceEvent)({
            type: FF,
            resourceType: yF,
            amount: EF,
            category: VF,
            itemName: UF
          })
        }
      })), (0, fF.l)(wF.sc.LeaderboardResponse, (FF => {
        const LF = (0, SF.i)(FF);
        if ((0, SF.c)(LF)) {
          const {
            category: FF,
            timeframe: yF,
            seeTop: EF,
            data: VF
          } = LF;
          rF.j.Hr("leaderboardResponse", {
            category: FF,
            timeframe: yF,
            seeTop: EF,
            data: VF
          })
        }
      })), (0, fF.l)(oF.w, (FF => {
        const LF = (0, SF.g)(oF.w, FF);
        "string" === typeof LF && (0, zy.c)(FF.conn, LF)
      })), (0, fF.l)(oF.z, (FF => {
        const LF = (0, SF.g)(oF.z, FF);
        "string" === typeof LF && console.error(`[logErrorToConsole]: ${LF}`)
      }))), YF(), (0, iy.e)(), xL || (xL = !0, (0, fF.l)(oF.g, (FF => {
        const LF = (0, SF.g)(oF.g, FF);
        void 0 !== LF && (0, YL.r)(LF)
      }))), Zy(), hL(), VL || (VL = !0, (0, UF.y)(UL)), EF.gameBridge.attach(qV), JV()
    }
  },
  41727: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => ZF,
      e: () => pF
    });
    var EF = yF(41735);
    let VF = null,
      UF = null;

    function ZF() {
      return VF ??= yF.e(85).then((() => yF(44671))).catch((FF => {
        throw VF = null, FF
      })), VF
    }

    function pF() {
      return UF ??= Promise.all([ZF(), (0, EF.f)()]).then((FF => {
        let [LF] = FF;
        return LF
      }), (FF => {
        throw UF = null, FF
      })), UF
    }
  },
  41620: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => VF
    });
    const EF = {
      wait: function(FF) {
        return new Promise((LF => {
          setTimeout(LF, FF)
        }))
      },
      stallMs: 2e4
    };
    class VF {
      constructor(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : EF;
        this.url = FF, this.options = LF, this.timing = yF, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = FF
      }
      ready() {
        if (null === this.fetched) {
          const FF = new AbortController;
          this.fetchAbort = FF, this.fetched = this.fetchWithRetries(FF.signal).then((LF => (this.fetchAbort === FF && (this.fetchAbort = null), LF)))
        }
        return this.fetched
      }
      cancel() {
        null !== this.fetchAbort && (this.fetchAbort.abort(), this.fetchAbort = null, this.fetched = null)
      }
      forgetFailedFetch() {
        this.fetched = null
      }
      get href() {
        return this.url.href
      }
      start() {
        return new Worker(this.scriptUrl, this.options)
      }
      async fetchWithRetries(FF) {
        for (let LF = 0;; LF++) {
          const yF = new URL(this.url);
          if (LF > 0 && yF.searchParams.set("cache-bust", `${Date.now()}-${LF}`), await this.fetchWhole(yF, FF)) return this.scriptUrl = yF, !0;
          if (LF >= 3 || FF.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** LF), FF.aborted) return !1
        }
      }
      async fetchWhole(FF, LF) {
        const yF = new AbortController;
        let EF;
        const VF = () => {
            clearTimeout(EF), EF = setTimeout((() => {
              yF.abort()
            }), this.timing.stallMs)
          },
          UF = () => {
            yF.abort()
          };
        LF.addEventListener("abort", UF, {
          once: !0
        }), VF();
        try {
          var ZF;
          const LF = await fetch(FF, {
            signal: yF.signal
          });
          if (!LF.ok) return !1;
          const EF = null === (ZF = LF.body) || void 0 === ZF ? void 0 : ZF.getReader();
          if (!EF) return !1;
          for (;;) {
            const {
              done: FF
            } = await EF.read();
            if (FF) return !0;
            VF()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(EF), LF.removeEventListener("abort", UF)
        }
      }
    }
  },
  9684: (FF, LF, yF) => {
    function EF(FF) {
      let LF = UF[FF];
      const yF = FF.split(" ");
      if (yF.splice(yF.length - 2, 2), yF.length > 0) {
        const FF = yF.join(" "),
          EF = VF[FF];
        EF && (LF = EF)
      }
      return LF
    }
    yF.d(LF, {
      e: () => UF,
      f: () => EF
    });
    const VF = {
        Black: [29, 29, 33],
        Red: [176, 46, 38],
        Green: [94, 124, 22],
        Brown: [131, 84, 50],
        Blue: [60, 68, 170],
        Purple: [137, 50, 184],
        Cyan: [22, 156, 156],
        "Light Gray": [157, 157, 151],
        Gray: [71, 79, 82],
        Pink: [243, 139, 170],
        Lime: [128, 199, 31],
        Yellow: [254, 216, 61],
        "Light Blue": [58, 179, 218],
        Magenta: [199, 78, 189],
        Orange: [249, 128, 29],
        White: [249, 255, 254]
      },
      UF = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  42592: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => ZF,
      d: () => VF,
      h: () => UF,
      j: () => pF,
      n: () => uF
    });
    var EF = yF(727);
    const VF = "Plugin|LobbyPromo|Offer",
      UF = "Plugin|LobbyPromo|Open",
      ZF = "Plugin|LobbyPromo|Close",
      pF = "lobbyPromoShown";

    function uF(FF) {
      if (null === FF || "object" !== typeof FF) return null;
      const LF = FF.pack;
      return (0, EF.C)(LF) ? {
        pack: LF
      } : null
    }
  },
  9838: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => EF
    });
    const EF = {
      "skyblock:forged:astral-astral-astral": {
        name: "Heart of the Cosmos",
        lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
        damageMultiplier: 1.8,
        cooldownMultiplier: .8,
        ability: "starfall"
      },
      "skyblock:forged:astral-moonstone-sanguine": {
        name: "Eclipse Edge",
        lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
        damageMultiplier: 1.7,
        cooldownMultiplier: .81,
        ability: "eclipseField"
      },
      "skyblock:forged:astral-diamond-moonstone": {
        name: "Starcutter",
        lore: "A blade so sharp the Forge Mother swears it once cut a falling star in two.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:astral-sanguine-magmasteel": {
        name: "Triune Flame",
        lore: "Each of Lord Vulcan's three faces, bound into one burning edge.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-magmasteel-magmasteel": {
        name: "Vulcan's Bane",
        lore: "Forged in the heat of his own rift. It remembers the way down.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-astral-sanguine": {
        name: "Comet's Wake",
        lore: "It leaves a trail of fire through the air, like something falling from very far up.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:magmasteel-sanguine-astral": {
        name: "Vulcan's Ruin",
        lore: "The Forge Mother made only one, then sat down for a long while.",
        damageMultiplier: 1.6,
        cooldownMultiplier: .83,
        ability: "warcry"
      },
      "skyblock:forged:magmasteel-iron-stone": {
        name: "Forgehand",
        lore: "A smith's sword: plain to look at, and it hits like a hammer.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .9,
        ability: "quake"
      },
      "skyblock:forged:sanguine-sanguine-sanguine": {
        name: "Crimson Covenant",
        lore: "It drinks, and so do you.",
        damageMultiplier: 1.53,
        cooldownMultiplier: .83,
        ability: "bloodPact"
      },
      "skyblock:forged:sanguine-astral-moonstone": {
        name: "Nightbloom",
        lore: "A red flower that only opens after dark.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "eclipseField"
      },
      "skyblock:forged:sanguine-iron-wood": {
        name: "Butcher's Oath",
        lore: "Heavy, honest and always hungry.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .95,
        ability: "bloodPact"
      },
      "skyblock:forged:moonstone-moonstone-moonstone": {
        name: "Lunar Requiem",
        lore: "Swung, it leaves a pale arc that lingers like a second moon.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .85,
        ability: "moonDash"
      },
      "skyblock:forged:moonstone-astral-moonstone": {
        name: "Silver Tide",
        lore: "Pulled by the same moon that pulls the sea.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .84,
        ability: "moonDash"
      },
      "skyblock:forged:diamond-diamond-diamond": {
        name: "Prism Fang",
        lore: "Every facet catches a different light, and every strike finds a different weakness.",
        damageMultiplier: 1.29,
        cooldownMultiplier: .88,
        ability: "gildedEdge",
        traits: {
          crit: 1.8
        }
      },
      "skyblock:forged:diamond-moonstone-gold": {
        name: "Jeweller's Pride",
        lore: "Too pretty to fight with. Fight with it anyway.",
        damageMultiplier: 1.24,
        cooldownMultiplier: .91,
        ability: "gildedEdge"
      },
      "skyblock:forged:gold-gold-gold": {
        name: "King's Ransom",
        lore: "Worth more than the treasure it guards.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .91,
        ability: "gildedEdge",
        traits: {
          coins: 2.5
        }
      },
      "skyblock:forged:gold-moonstone-gold": {
        name: "Midas Moon",
        lore: "Mobs it fells seem to rattle with coins.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .92,
        ability: "gildedEdge",
        traits: {
          coins: 2,
          bossBane: .6
        }
      },
      "skyblock:forged:iron-iron-iron": {
        name: "Old Faithful",
        lore: "It has never let anyone down. It never will.",
        damageMultiplier: 1.15,
        cooldownMultiplier: .94,
        ability: "warcry"
      },
      "skyblock:forged:iron-wood-wood": {
        name: "Militia Blade",
        lore: "Handed out at the outpost gate when the rift first opened.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "warcry"
      },
      "skyblock:forged:stone-stone-stone": {
        name: "Quarryman's Cleaver",
        lore: "Chipped from one block of stone, handle and all.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "quake"
      },
      "skyblock:forged:wood-wood-wood": {
        name: "Lorenzo's Lesson",
        lore: "Courage matters more than the blade. This one is mostly courage.",
        damageMultiplier: 1.06,
        cooldownMultiplier: .97,
        ability: "warcry"
      }
    }
  },
  39324: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => EF,
      e: () => VF
    });
    const EF = "bedwarsQuickBuy",
      VF = ["damage", "protection", "generator"]
  },
  7795: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => EF
    });
    const EF = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);