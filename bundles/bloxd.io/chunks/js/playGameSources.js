export const id = 63;
export const ids = [63];
export const modules = {
  44313: (II, LI, eI) => {
    eI.d(LI, {
      b: () => fI,
      f: () => aI,
      j: () => XI
    });
    const AI = 6e3;

    function XI(II, LI) {
      return [Math.floor(II[0] / LI) * LI, Math.floor(II[1] / LI) * LI, Math.floor(II[2] / LI) * LI]
    }

    function aI(II) {
      const LI = (null !== II && void 0 !== II ? II : "").match(/-?\d+(?:\.\d+)?/g);
      return LI && LI.length >= 3 ? [Number(LI[0]), Number(LI[1]), Number(LI[2])] : null
    }

    function KI(II, LI) {
      return II === LI ? String(II) : `${II}-${LI}`
    }

    function SI(II, LI, eI, AI) {
      const XI = [];
      let aI = new Map;
      for (let KI = II[2]; KI < II[2] + LI; KI++) {
        const SI = new Map;
        let fI = II[0];
        for (; fI < II[0] + LI;) {
          const XI = AI(fI, eI, KI);
          let GI = fI;
          for (; GI + 1 < II[0] + LI && AI(GI + 1, eI, KI) === XI;) GI++;
          if (null !== XI) {
            const II = `${fI} ${GI} ${XI}`,
              LI = aI.get(II);
            LI ? (LI.z1 = KI, aI.delete(II), SI.set(II, LI)) : SI.set(II, {
              x0: fI,
              x1: GI,
              z0: KI,
              z1: KI,
              name: XI
            })
          }
          fI = GI + 1
        }
        XI.push(...aI.values()), aI = SI
      }
      return XI.push(...aI.values()), XI.sort(((II, LI) => II.z0 - LI.z0 || II.x0 - LI.x0)).map((II => `x${KI(II.x0,II.x1)} z${KI(II.z0,II.z1)} ${II.name}`))
    }

    function fI(II, LI, eI, XI) {
      let aI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : AI;
      const fI = [II[0] + LI - 1, II[1] + LI - 1, II[2] + LI - 1],
        GI = null !== XI && XI.every(((LI, eI) => Math.floor(LI) >= II[eI] && Math.floor(LI) <= fI[eI])),
        uI = [`The chunk from ${II.join(" ")} to ${fI.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
      null !== XI && uI.push(`The player's feet are at ${XI.map(Math.floor).join(" ")}, ${GI?"in this chunk":"outside this chunk"}.`);
      const yI = [];
      for (let AI = II[1]; AI <= fI[1]; AI++) {
        const XI = SI(II, LI, AI, eI).join("; "),
          aI = yI[yI.length - 1];
        (null === aI || void 0 === aI ? void 0 : aI.boxes) === XI ? aI.to = AI : yI.push({
          from: AI,
          to: AI,
          boxes: XI
        })
      }
      const TI = yI.filter((II => "" !== II.boxes));
      0 === TI.length && uI.push("It is all air.");
      let HI = uI.join("\n").length;
      for (const AI of TI) {
        const II = `y${KI(AI.from,AI.to)}: ${AI.boxes}`;
        if (HI += II.length + 1, HI > aI) {
          uI.push(`Cut short: the layers from y${AI.from} up aren't shown, as there are too many blocks.`);
          break
        }
        uI.push(II)
      }
      return uI.join("\n")
    }
  },
  12694: (II, LI, eI) => {
    eI.d(LI, {
      c: () => XI
    });
    var AI = eI(26);

    function XI() {
      return !AI.e.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  42661: (II, LI, eI) => {
    eI.d(LI, {
      b: () => KI,
      d: () => aI,
      h: () => XI
    });
    const AI = [.25, .5, 1, 2, 4, 8, 16];

    function XI(II, LI) {
      const eI = AI;
      let XI = eI.indexOf(II);
      return -1 === XI && (XI = eI.findIndex((LI => LI >= II)), -1 === XI && (XI = eI.length - 1)), "up" === LI ? eI[Math.min(XI + 1, eI.length - 1)] : eI[Math.max(XI - 1, 0)]
    }

    function aI(II) {
      return II <= AI[0]
    }

    function KI(II) {
      return II >= AI[AI.length - 1]
    }
  },
  12602: (II, LI, eI) => {
    eI.d(LI, {
      d: () => SI,
      g: () => aI,
      h: () => KI,
      l: () => fI
    });
    var AI = eI(2562);

    function XI() {
      var II, LI;
      return null !== (II = null === (LI = AI.c.get("_spectatorHud")) || void 0 === LI ? void 0 : LI.watchingId) && void 0 !== II ? II : null
    }

    function aI() {
      return null !== XI()
    }

    function KI(II) {
      return function() {
        aI() || II(...arguments)
      }
    }

    function SI(II, LI) {
      if (null === II || void 0 === II) return !1;
      const eI = XI();
      return null === eI ? LI(II) : `${II}` === `${eI}`
    }

    function fI(II) {
      let LI = XI();
      return AI.c.subscribe("_spectatorHud", (() => {
        const eI = XI();
        eI !== LI && (LI = eI, II(eI))
      }))
    }
  },
  41634: (II, LI, eI) => {
    eI.d(LI, {
      d: () => SI,
      g: () => KI
    });
    var AI = eI(6126);
    let XI = null,
      aI = null;

    function KI() {
      return aI ??= eI.e(304).then((() => eI(41466))).then((II => {
        let {
          ITEM_SPRITES: LI,
          ITEM_SPRITES_WITHOUT_FILE: eI,
          ITEM_FILES_WITHOUT_SPRITE: aI
        } = II;
        XI = function(II, LI, eI) {
          const XI = new Set,
            aI = (0, AI.u)(LI);
          let KI = 0;
          for (const [AI, SI] of II.entries()) AI === aI[KI] ? KI++ : XI.add(SI);
          if ("" !== eI)
            for (const SI of eI.split(AI.p)) XI.add(SI);
          return XI
        }(LI.split(AI.p), eI, aI)
      }), (II => {
        throw aI = null, II
      })), aI
    }

    function SI(II) {
      var LI, eI;
      return null !== (LI = null === (eI = XI) || void 0 === eI ? void 0 : eI.has(II)) && void 0 !== LI && LI
    }
  },
  7660: (II, LI, eI) => {
    eI.d(LI, {
      b: () => zI,
      d: () => BI
    });
    var AI = eI(1691),
      XI = eI(29);
    var aI = eI(441);
    var KI = eI(725);
    var SI = eI(4100),
      fI = eI(7662),
      GI = eI(7681),
      uI = eI(7548);
    class yI {
      constructor(II, LI, eI, AI, XI, aI) {
        this.id = II, this.type = LI, this.parameters = eI, this.tearDownNotification = AI, this.onDonePromise = XI, this.resolveRequest = aI
      }
    }
    const TI = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class HI {
      constructor(II, LI, eI, AI, XI, aI) {
        this.id = II, this.type = LI, this.parameters = eI, this.resolveRequest = AI, this.onDonePromise = XI, this.tearDownNotification = aI, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const KI = BI[LI];
        if (!KI) throw console.error(`No QTE implementation registered for type: ${LI}`), new Error(`No QTE implementation registered for type: ${LI}`);
        this.implementation = new KI(eI, (II => {
          this.isCompleted = !0, this.resolveRequest(II)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = XI.i.subscribe("QTEMouseState", (II => {
          let {
            isDown: LI
          } = II;
          this.isCompleted || this.implementation.handleMouseInput(LI)
        })), this.stopInputActions = (0, GI.i)((II => {
          this.isCompleted || !TI.has(II.action) && !(0, GI.h)(II) || this.implementation.handleMouseInput(II.down)
        })), this.tickSub = XI.i.subscribe("noaTick", (II => {
          if (this.isCompleted) return;
          const LI = II / 1e3;
          this.implementation.handleTick(LI)
        })), this.stopShellTicks = (0, fI.B)((() => {
          this.isCompleted || this.implementation.handleTick(SI.t / 1e3)
        }))
      }
      cleanup() {
        var II, LI;
        this.mouseSub && (XI.i.unsubscribe(this.mouseSub), this.mouseSub = null), null === (II = this.stopInputActions) || void 0 === II || II.call(this), this.stopInputActions = null, null === (LI = this.stopShellTicks) || void 0 === LI || LI.call(this), this.stopShellTicks = null, this.tickSub && (XI.i.unsubscribe(this.tickSub), this.tickSub = null)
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
    const vI = new AI.b,
      cI = new Map;
    let JI = null;
    const BI = {
      progressBar: class {
        constructor(II, LI, eI) {
          var AI, XI, aI, KI;
          this.resolveRequest = LI, this.tearDownNotification = eI, this.progress = 0, this.QX = void 0, this.iX = void 0, this.VX = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const SI = II;
          this.QX = null !== (AI = SI.QX) && void 0 !== AI ? AI : .075, this.iX = null !== (XI = SI.iX) && void 0 !== XI ? XI : 1, this.progress = null !== (aI = SI.jX) && void 0 !== aI ? aI : 30, this.VX = null !== (KI = SI.VX) && void 0 !== KI && KI, this.parameters = SI
        }
        handleMouseInput(II) {
          II && !this.isCompleted && (this.clickCount++, this.progress += this.iX, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.QX, this.VX && this.progress <= 0) this.complete(!1);
            else if (this.progress <= 0) this.progress = 0;
          else if (this.progress >= 100) return void this.complete(!0)
        }
        complete(II) {
          this.isCompleted = !0, this.resolveRequest(II)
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
        constructor(II, LI, eI) {
          var AI;
          this.resolveRequest = LI, this.tearDownNotification = eI, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = II, this.timeWindowMs = null !== (AI = this.parameters.YX) && void 0 !== AI ? AI : 3e3, this.startTime = Date.now()
        }
        handleMouseInput(II) {
          if (!II || this.isCompleted) return;
          Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
        }
        handleTick() {
          if (this.isCompleted) return;
          Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
        }
        complete(II) {
          this.isCompleted = !0, this.resolveRequest(II)
        }
        getState() {
          const II = Date.now() - this.startTime,
            LI = Math.max(0, this.timeWindowMs - II);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: LI,
              YX: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(II, LI, eI) {
          var AI;
          this.resolveRequest = LI, this.tearDownNotification = eI, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const XI = II;
          this.parameters = {
            ...XI,
            tX: aI.d.clamp(XI.tX, .05, 1)
          }, this.progress = null !== (AI = XI.jX) && void 0 !== AI ? AI : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        handleMouseInput(II) {
          this.isMouseDown = II
        }
        handleTick(II) {
          this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(II))
        }
        updateMover() {
          this.ticksUntilDirectionChange--, (this.ticksUntilDirectionChange <= 0 || Math.abs(this.moverPosition - this.moverTarget) < .02) && this.pickNewMoverTarget();
          const II = Math.sign(this.moverTarget - this.moverPosition);
          this.moverPosition += II * this.parameters.gX * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const II = aI.d.clamp(1 - .7 * this.parameters.PX, 0, 1.4);
          return Math.floor(60 * II + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.bX : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = aI.d.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const II = this.parameters.tX / 2,
            LI = II,
            eI = 1 - II;
          this.catchZonePosition <= LI ? (this.catchZonePosition = LI, this.catchZoneVelocity = 0) : this.catchZonePosition >= eI && (this.catchZonePosition = eI, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const II = this.parameters.tX / 2;
          return this.moverPosition >= this.catchZonePosition - II && this.moverPosition <= this.catchZonePosition + II
        }
        updateProgress(II) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.kX * II : this.progress -= this.parameters.oX * II, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.VX && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
        }
        complete(II) {
          this.isCompleted = !0, this.resolveRequest(II)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              catchZonePosition: this.catchZonePosition,
              tX: this.parameters.tX,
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
        constructor(II, LI, eI) {
          var AI, XI, KI, SI, fI;
          this.resolveRequest = LI, this.tearDownNotification = eI, this.startTime = void 0, this.speed = void 0, this.La = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const GI = II;
          this.parameters = {
            ...GI,
            speed: null !== (AI = GI.speed) && void 0 !== AI ? AI : .5,
            La: aI.d.clamp(GI.La, .05, 1),
            label: null !== (XI = GI.label) && void 0 !== XI ? XI : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (KI = GI.icon) && void 0 !== KI ? KI : null,
            scale: null !== (SI = GI.scale) && void 0 !== SI ? SI : 1,
            rotation: null !== (fI = GI.rotation) && void 0 !== fI ? fI : 0
          }, this.speed = this.parameters.speed, this.La = this.parameters.La, this.startTime = Date.now()
        }
        handleMouseInput(II) {
          if (II) {
            this.updateMarkerPosition();
            const II = Math.abs(this.markerPosition - .5) <= this.La / 2;
            this.complete(II)
          }
        }
        handleTick() {
          this.isCompleted || this.updateMarkerPosition()
        }
        updateMarkerPosition() {
          const II = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
          this.markerPosition = II <= .5 ? 2 * II : 2 - 2 * II
        }
        complete(II) {
          this.isCompleted = !0, this.resolveRequest(II)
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
        constructor(II, LI, eI) {
          this.resolveRequest = LI, this.tearDownNotification = eI, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = II, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(II) {
          if (!II || this.isCompleted) return;
          const LI = this.getOuterCircleProgress();
          if (LI <= this.parameters.aa && LI >= -this.parameters.aa) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.Aa) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, KI.G)(this.parameters.Ka) && this.misses > this.parameters.Ka ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.aa && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.Xa
        }
        complete(II) {
          this.isCompleted = !0, this.resolveRequest(II)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              outerCircleProgress: this.getOuterCircleProgress(),
              successes: this.successes,
              Aa: this.parameters.Aa,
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

    function hI() {
      (0, uI.j)(SI.x.Qte, JI ? SI.x.Qte : 0), JI ? XI.i.zy("qteStateUpdated", JI.getState()) : XI.i.zy("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class pI {
      constructor(II, LI) {
        this.resultPromise = II, this.tearDownQTE = LI
      }
      static create(II, LI, eI) {
        const AI = Promise.race([II, LI]);
        return new pI(AI, eI)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class zI {
      static queueQTE(II, LI, eI) {
        let AI, XI;
        const aI = new Promise((II => {
            AI = II
          })),
          KI = new Promise((II => {
            XI = () => {
              II("qteTornDown")
            }
          })),
          SI = Promise.race([aI, KI]).then((() => {})),
          fI = new yI(II, LI, eI, XI, SI, AI);
        return cI.set(II, fI), vI.enqueue(fI), JI || this.processNextQTE(), pI.create(aI, KI, XI)
      }
      static async processNextQTE() {
        if (JI || vI.isEmpty()) return void(vI.isEmpty() && JI && (JI = null, hI()));
        const II = await vI.dequeue();
        if (!cI.has(II.id)) return void await this.processNextQTE();
        cI.delete(II.id);
        const LI = new HI(II.id, II.type, II.parameters, II.resolveRequest, II.onDonePromise, II.tearDownNotification);
        JI = LI, hI();
        try {
          await LI.waitUntilDone()
        } catch (eI) {
          console.error("Error while waiting for QTE to resolve:", eI.stack)
        }
        JI === LI && (JI.cleanup(), JI = null, hI()), await this.processNextQTE()
      }
      static cancelQTE(II) {
        if (JI && JI.id === II) return JI.tearDown(), JI = null, hI(), void this.processNextQTE();
        const LI = cI.get(II);
        LI && (cI.delete(II), LI.tearDownNotification())
      }
      static getCurrentState() {
        return JI ? JI.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        JI && (JI.tearDown(), JI = null), cI.forEach(((II, LI) => {
          this.cancelQTE(LI)
        })), vI.emptyQueue(), cI.clear(), hI()
      }
    }
  },
  44303: (II, LI, eI) => {
    eI.d(LI, {
      c: () => vI,
      d: () => HI,
      f: () => uI,
      h: () => yI,
      l: () => fI,
      n: () => GI,
      p: () => SI
    });
    var AI = eI(1615),
      XI = eI(29);
    const aI = {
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

    function KI() {
      return (0, AI.q)("frame")
    }

    function SI(II, LI) {
      if (!KI()) return LI();
      const eI = performance.now();
      try {
        return LI()
      } finally {
        const LI = performance.now() - eI;
        aI[II] += LI, aI.maxMs = Math.max(aI.maxMs, LI)
      }
    }

    function fI(II) {
      KI() && (II ? aI.modelPageDraws++ : aI.pageDraws++)
    }

    function GI() {
      KI() && aI.workerDraws++
    }

    function uI() {
      KI() && aI.workerAskedMs < 0 && (aI.workerAskedMs = performance.now())
    }

    function yI() {
      KI() && aI.workerStartedMs < 0 && (aI.workerStartedMs = performance.now())
    }
    let TI = null;

    function HI() {
      return TI
    }

    function vI() {
      return {
        ...aI
      }
    }
    XI.i.subscribe("gameJoined", (() => {
      KI() && (aI.maxMs = 0, TI = {
        atJoin: vI(),
        joinedMs: performance.now()
      })
    }))
  },
  44296: (II, LI, eI) => {
    eI.d(LI, {
      b: () => FI,
      c: () => lI,
      f: () => CI,
      i: () => zI,
      k: () => wI
    });
    var AI = eI(791),
      XI = eI(121);
    const aI = new(eI(41488).c)(new URL(eI.p + eI.u(2), eI.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var KI = eI(1097),
      SI = eI(2967),
      fI = eI(44303);
    const GI = 1e4,
      uI = 3e4;
    let yI = null,
      TI = null,
      HI = null,
      vI = !1,
      cI = 0;
    const JI = new Map;
    let BI = null;
    const hI = new Map,
      pI = new Map;

    function zI(II) {
      const LI = new Promise(((LI, eI) => {
        const AI = new Image;
        AI.crossOrigin = "anonymous", AI.fetchPriority = "high", AI.onload = () => {
          LI(AI)
        }, AI.onerror = () => {
          eI(new Error(`A block icon's texture did not load: ${II.slice(0,100)}`))
        }, AI.src = II
      }));
      return (0, SI.i)(LI)
    }

    function dI(II) {
      var LI, eI;
      vI || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${II}`), vI = !0, null === (LI = yI) || void 0 === LI || LI.terminate(), yI = null, TI = null, hI.clear(), pI.clear();
      for (const AI of JI.values()) AI(null);
      JI.clear(), null === (eI = BI) || void 0 === eI || eI()
    }

    function CI() {
      return null !== TI
    }

    function wI() {
      return (0, fI.f)(), HI ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === AI.b.ios_icon_worker_v1 && (0, XI.isWebKit)()) return;
        try {
          yI = await async function() {
            return await aI.ready(), aI.start()
          }()
        } catch (SI) {
          return void dI(`did not start (${String(SI)})`)
        }
        let II = () => {};
        const LI = new Promise((LI => {
          II = LI
        }));
        yI.onmessage = LI => {
          let {
            data: eI
          } = LI;
          if ("started" === eI.type) TI = yI, (0, fI.h)(), II();
          else if ("failed" === eI.type) dI(`failed a draw (${eI.message})`);
          else {
            var AI;
            const II = JI.get(eI.id);
            II && ((0, fI.n)(), II(eI.url), JI.delete(eI.id)), null === (AI = BI) || void 0 === AI || AI()
          }
        }, yI.onerror = LI => {
          LI.preventDefault(), dI(`stopped (${LI.message||"its script did not load or run"})`), II()
        };
        const eI = `did not start in ${uI/1e3} s`;
        await (0, KI.i)(LI, uI, eI).catch((() => {
          dI(eI)
        }))
      }(), HI
    }

    function mI() {
      if (null !== BI || 0 === JI.size) return;
      const II = new Promise((II => {
          BI = II
        })),
        LI = `did not answer in ${GI/1e3} s`;
      (0, KI.i)(II, GI, LI).then((() => {
        BI = null, mI()
      }), (() => {
        BI = null, dI(LI)
      }))
    }

    function UI(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      II.postMessage(LI, eI)
    }

    function sI(II, LI, eI, AI) {
      let XI = LI.get(eI);
      return void 0 === XI && (XI = AI().then((async LI => {
        let {
          image: eI,
          request: AI
        } = LI;
        try {
          const LI = await createImageBitmap(eI);
          UI(II, AI(LI), [LI])
        } catch (XI) {
          dI(`could not take an image (${String(XI)})`)
        }
      })), XI.catch((() => {
        LI.get(eI) === XI && LI.delete(eI)
      })), LI.set(eI, XI)), XI
    }
    async function WI(II, LI) {
      wI();
      const eI = TI;
      if (null === eI) return null;
      if (await II(eI), TI !== eI) return null;
      const AI = ++cI;
      return new Promise((II => {
        JI.set(AI, II), UI(eI, LI(AI)), mI()
      }))
    }

    function FI(II, LI, eI) {
      return WI((LI => Promise.all([II.top, II.left, II.right].map((II => function(II, LI) {
        return sI(II, hI, LI, (async () => ({
          image: await zI(LI),
          request: II => ({
            type: "texture",
            url: LI,
            bitmap: II
          })
        })))
      }(LI, II))))), (AI => ({
        type: "draw",
        id: AI,
        ...II,
        size: LI,
        outlineWidth: eI
      })))
    }

    function lI(II, LI, eI, AI) {
      return WI((eI => function(II, LI, eI) {
        return sI(II, pI, LI, (async () => {
          const {
            texture: II,
            ...AI
          } = await eI();
          return {
            image: await zI(II),
            request: II => ({
              type: "model",
              name: LI,
              bitmap: II,
              geometry: AI
            })
          }
        }))
      }(eI, II, LI)), (LI => ({
        type: "drawModel",
        id: LI,
        name: II,
        size: eI,
        outlineWidth: AI
      })))
    }
  },
  12587: (II, LI, eI) => {
    eI.d(LI, {
      b: () => XI
    });
    var AI = eI(1500);

    function XI(II, LI) {
      var eI, XI;
      try {
        const eI = (0, AI.c)();
        if ("function" === typeof eI) {
          const AI = new eI(II, LI);
          if (AI.type === II) return AI
        }
      } catch {}
      const aI = document.createEvent("Event");
      return aI.initEvent(II, null !== (eI = null === LI || void 0 === LI ? void 0 : LI.bubbles) && void 0 !== eI && eI, null !== (XI = null === LI || void 0 === LI ? void 0 : LI.cancelable) && void 0 !== XI && XI), aI
    }
  },
  44269: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      attachPlayGameSources: () => UX,
      playGameSources: () => mX
    });
    var AI = eI(2532),
      XI = eI(42845),
      aI = eI(7662),
      KI = eI(41814),
      SI = eI(44238),
      fI = eI(4132),
      GI = eI(2562);

    function uI(II) {
      return (0, fI.g)(GI.c.get("_spectatorHud"), II, GI.c.get(II))
    }
    var yI = eI(29),
      TI = eI(2567);
    const HI = (0, TI.n)((function() {
        var II, LI, eI, AI;
        return {
          health: null !== (II = uI("_health")) && void 0 !== II ? II : null,
          maxHealth: null !== (LI = uI("_totalMaxHealth")) && void 0 !== LI ? LI : null,
          shield: null !== (eI = uI("_shield")) && void 0 !== eI ? eI : null,
          maxShield: null !== (AI = uI("maxShield")) && void 0 !== AI ? AI : null
        }
      }), [], (0, TI.j)("_health", "_totalMaxHealth", "_shield", "maxShield", "_spectatorHud")),
      vI = [{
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

    function cI(II, LI) {
      return vI[(II ? 2 : 0) + (LI ? 1 : 0)]
    }
    const JI = (0, TI.n)((function() {
      var II;
      return null !== (II = uI("_aura")) && void 0 !== II ? II : null
    }), [], (0, TI.j)("_aura", "_spectatorHud"));
    const BI = (0, TI.c)("chatRemoved");
    class hI {
      constructor() {
        this.shown = null, this.needed = null, this.neededSince = 0
      }
      update(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const eI = this.shown;
        return II !== this.needed && (this.needed = II, this.neededSince = LI, null === II && (this.shown = null)), this.shown !== this.needed && LI - this.neededSince > 200 && (this.shown = this.needed), this.shown !== eI
      }
    }

    function pI(II) {
      return [{
        translationKey: `touchKeys:${II}`
      }]
    }
    const zI = {
      open: pI("open"),
      close: pI("close"),
      milk: pI("milk"),
      shear: pI("shear"),
      tame: pI("tame"),
      feed: pI("feed"),
      ride: pI("ride")
    };
    var dI = eI(7679),
      CI = eI(7670),
      wI = eI(43934),
      mI = eI(43953),
      UI = eI(44271),
      sI = eI(43942);
    (0, sI.n)(dI.Bc.Chat, (II => {
      if (II.payloadKind !== CI.oc.Msgpack) return;
      const LI = function(II) {
        if (null === II || "object" !== typeof II || !("content" in II)) return null;
        const {
          chatMsgId: LI,
          worldCodeLineId: eI,
          content: AI,
          chatterEId: XI,
          chatterObjectsToReplay: aI,
          worldCodeOutput: KI
        } = II;
        return {
          serverChatMsgId: null !== LI && void 0 !== LI ? LI : void 0,
          worldCodeLineId: null !== eI && void 0 !== eI ? eI : void 0,
          content: AI,
          chatterEId: void 0 === XI || null === XI ? void 0 : String(XI),
          chatterObjectsToReplay: aI,
          worldCodeOutput: null !== KI && void 0 !== KI ? KI : void 0
        }
      }((0, wI.b)(II.payload));
      null !== LI && yI.i.zy("chat", LI, !0)
    })), (0, sI.n)(dI.Bc.ChatRemoved, (II => {
      if (II.payloadKind === CI.oc.Msgpack) {
        const {
          chatMsgId: LI
        } = (0, wI.b)(II.payload);
        yI.i.zy("chatRemoved", LI, !0)
      }
    }));
    const WI = {
      chatReceived: (FI = function(II) {
        var LI, eI, AI;
        return {
          id: II,
          name: null !== (LI = UI.c.getName(II)) && void 0 !== LI ? LI : null,
          local: (0, mI.f)() === II,
          profileEffect: null !== (eI = null === (AI = (0, UI.d)(II)) || void 0 === AI ? void 0 : AI.profileEffect) && void 0 !== eI ? eI : null
        }
      }, {
        watch: II => (0, yI.j)("chat", (LI => {
          let {
            serverChatMsgId: eI,
            worldCodeLineId: AI,
            content: XI,
            chatterEId: aI,
            chatterObjectsToReplay: KI,
            worldCodeOutput: SI
          } = LI;
          null !== SI && void 0 !== SI && SI.consoleOnly || II({
            serverChatMsgId: null !== eI && void 0 !== eI ? eI : null,
            worldCodeLineId: null !== AI && void 0 !== AI ? AI : null,
            content: XI,
            author: aI ? FI(aI) : null,
            hiddenFromReplay: !0 === KI
          })
        }))
      }),
      chatRemoved: BI
    };
    var FI;
    const lI = {
      sendChatMessage(II) {
        var LI, eI;
        let {
          Xy: AI,
          channelName: XI
        } = II;
        return null !== (LI = null === (eI = (0, KI.l)()) || void 0 === eI ? void 0 : eI.clientApi.sendChat(AI, XI)) && void 0 !== LI && LI
      }
    };
    var nI = eI(896),
      DI = eI(43890),
      OI = eI(2487);
    const MI = [0, 0, 0],
      NI = {
        codeBlockClickable(II) {
          var LI;
          const eI = (0, KI.l)();
          if (null === eI || void 0 === eI || !eI.isSessionLive) return !1;
          const AI = eI.api;
          if (0 !== (DI.u.playerFlags(AI.apiView, 0) & DI.Td.Crouching)) return !1;
          const XI = AI.queries.directorEntity(AI.localId) >= DI.ub.BYTES ? AI.memoryData(AI.scratch(), DI.ub.BYTES, 8, "the local player's DirectorEntity") : null;
          if (null === XI) return !1;
          for (let aI = 0; aI < 3; aI++) MI[aI] = DI.ub.feet(XI, 0, aI);
          return MI[1] += DI.ub.eyeHeight(XI, 0),
            function(II, LI, eI) {
              return (0, OI.i)(II, LI) < eI
            }(MI, II, null !== (LI = GI.c.get("blockReach")) && void 0 !== LI ? LI : nI.i.Iv)
        }
      },
      ZI = {
        clickCodeBlock(II) {
          var LI;
          null === (LI = (0, KI.l)()) || void 0 === LI || LI.clickCodeBlock(II)
        }
      };
    var jI = eI(43907),
      QI = eI(44273),
      iI = eI(733);
    const VI = ["description", "label"];
    var EI = eI(7660),
      xI = eI(43921),
      YI = eI(43901),
      rI = eI(43926);

    function RI(II) {
      if (null === II) return null;
      const LI = [];
      for (const eI of II) {
        const II = Object.keys(eI)[0];
        if ("dA" === II) {
          const {
            str: II,
            style: AI,
            clickableUrl: XI
          } = eI.dA, aI = Object.keys(II)[0], KI = II[aI];
          "string" !== aI && "styledEntityName" !== aI && "styledTranslatedText" !== aI || LI.push({
            str: KI,
            style: AI,
            clickableUrl: XI
          })
        } else LI.push(eI[II])
      }
      return LI
    }
    const qI = {
      screenPos(II) {
        var LI, eI;
        return null !== (LI = null === (eI = (0, KI.l)()) || void 0 === eI ? void 0 : eI.renderFrame.projectWorldPosToScreenPos(II)) && void 0 !== LI ? LI : {
          x: 0,
          y: 0
        }
      }
    };
    let tI = !1;

    function gI() {
      tI || (tI = !0, (0, sI.n)(dI.Bc.ProgressBarUpdate, (II => {
        const LI = (0, rI.e)(II);
        (0, rI.b)(LI) && yI.i.zy("progressBarUpdate", LI, !0)
      })), (0, sI.n)(xI.u, (II => {
        const LI = (0, rI.c)(xI.u, II);
        LI && yI.i.zy("middleScreenBarInitiate", {
          duration: LI.UA,
          sA: LI.sA,
          horizBarRemOffset: LI.WA
        }, !0)
      })), (0, sI.n)(dI.Bc.RemoveMiddleScreenBar, (() => {
        yI.i.zy("middleScreenBarRemove")
      })), (0, sI.n)(xI.ab, (II => {
        const LI = (0, rI.c)(xI.ab, II);
        if (LI) {
          var eI;
          const II = LI.sL ? null === (eI = (0, KI.l)()) || void 0 === eI ? void 0 : eI.renderFrame.projectDirectionToScreenPos(LI.sL) : void 0;
          yI.i.zy("sendHitmarker", {
            UL: LI.UL,
            screenPos: II
          }, !0)
        }
      })), (0, sI.n)(xI.fb, (II => {
        const LI = (0, rI.c)(xI.fb, II);
        if (LI) {
          const {
            id: II,
            position: eI,
            style: AI,
            zA: XI,
            mA: aI
          } = LI;
          yI.i.zy("setDirectionArrow", {
            id: II,
            position: eI,
            style: AI,
            text: RI(XI),
            mA: aI
          }, !0)
        }
      })), (0, sI.n)(xI.e, (II => {
        const LI = (0, rI.c)(xI.e, II);
        LI && yI.i.zy("clearDirectionArrow", {
          id: LI.id
        }, !0)
      })), (0, sI.n)(xI.o, (II => {
        const LI = (0, rI.c)(xI.o, II);
        LI && yI.i.zy("flyingMiddleMessage", {
          content: RI(LI.Ta),
          Ha: LI.Ha,
          va: LI.va
        }, !0)
      })), (0, sI.n)(dI.Bc.WorldVariation, (II => {
        const LI = (0, rI.e)(II);
        if ("string" === typeof LI) {
          const II = LI === iI.g ? null : {
            message: `Currently loaded as variation: ${LI}`,
            type: "Warning"
          };
          yI.i.zy("showPermanentBottomMessage", II, !0)
        }
      })), (0, sI.n)(xI.F, (II => {
        const LI = (0, rI.c)(xI.F, II);
        LI && function(II, LI) {
          const {
            type: eI,
            params: AI
          } = function(II) {
            const LI = II.type;
            return {
              type: LI,
              params: II[LI]
            }
          }(LI), XI = {
            ...AI
          };
          for (const aI of VI) XI[aI] && (XI[aI] = RI(XI[aI]));
          EI.b.queueQTE(II, eI, XI).getResult().then((LI => {
            var eI;
            "boolean" === typeof LI && (null === (eI = (0, KI.l)()) || void 0 === eI || eI.send(YI.e.QteResponse, {
              qteId: II,
              qteResponse: LI
            }))
          }))
        }(LI.id, LI.OX)
      })), (0, sI.n)(xI.V, (II => {
        const LI = (0, rI.c)(xI.V, II);
        "number" === typeof LI && EI.b.cancelQTE(LI)
      })), (0, sI.i)((() => {
        EI.b.reset()
      })), (0, sI.j)((() => {
        EI.b.reset()
      })), (0, sI.n)(dI.Bc.EditItemCraftingRecipes, (II => {
        const LI = (0, rI.e)(II);
        (0, rI.b)(LI) && yI.i.zy("craftingRecipesEdited", {
          itemName: LI.craftingRecipeItemName,
          recipesForItem: LI.recipesForItem
        })
      })), (0, sI.n)(xI.T, (II => {
        const LI = (0, rI.c)(xI.T, II);
        LI && yI.i.zy("craftingRecipesEdited", {
          itemName: LI.II,
          recipesForItem: []
        })
      })))
    }
    var PI = eI(26);
    const bI = [{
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

    function kI(II) {
      return DI.u.playerFlags(II.api.apiView, 0)
    }
    const oI = {
        freeCamera: (0, mI.b)((II => () => {
          const LI = II.isSessionLive && 0 !== (kI(II) & DI.Td.FreeCamMoves),
            eI = II.freeCameraAllowed() && null === PI.e.get("scriptedCameraFacing");
          return bI[(eI ? 2 : 0) + (LI ? 1 : 0)]
        }), bI[0], (II => (0, aI.x)(II)))
      },
      IL = {
        setFreeCameraMovesFly: II => {
          var LI;
          null === (LI = (0, KI.l)()) || void 0 === LI || LI.setFreeCameraMovesFly(II)
        }
      },
      LL = {
        freeCameraPos: () => {
          const II = (0, KI.l)();
          return null !== II && void 0 !== II && II.isSessionLive && II.renderFrame.hasView && 0 !== (kI(II) & DI.Td.FreeCam) ? II.renderFrame.cameraPosition : null
        }
      };
    var eL = eI(2502);
    let AL = !1,
      XL = !1;

    function aL() {
      const II = (0, KI.l)();
      if (null === II || void 0 === II || !II.isSessionLive) return void(AL = !1);
      const LI = 0 !== (DI.u.playerFlags(II.api.apiView, 0) & DI.Td.FreeCam);
      LI !== AL && (AL = LI, function(II) {
        var LI, eI;
        const AI = (0, eL.o)(null !== (LI = null === (eI = eL.y.toggleFreeCam) || void 0 === eI ? void 0 : eI[0]) && void 0 !== LI ? LI : null);
        yI.i.zy("showBottomMessage", {
          message: `Free Camera ${II?"Enabled":"Disabled"}${AI?` - Press ${AI} to toggle`:""}`,
          timeoutLength: 2e3,
          type: "Warning"
        })
      }(LI))
    }
    var KL = eI(441),
      SL = eI(9537);
    var fL = eI(44277),
      GL = eI(43945);
    const uL = {
      interactPrompt: null,
      blockText: null,
      neededTool: null
    };
    let yL = "off";

    function TL(II) {
      var LI;
      return null === II ? null : {
        label: null !== (LI = (0, fL.e)(II, "interactionPrompt")) && void 0 !== LI ? LI : null
      }
    }
    const HL = new Map([
      [DI.zc.Open, {
        label: zI.open
      }],
      [DI.zc.Close, {
        label: zI.close
      }],
      [DI.zc.Milk, {
        label: zI.milk
      }],
      [DI.zc.Shear, {
        label: zI.shear
      }],
      [DI.zc.Tame, {
        label: zI.tame
      }],
      [DI.zc.Feed, {
        label: zI.feed
      }],
      [DI.zc.Ride, {
        label: zI.ride
      }]
    ]);
    class vL {
      constructor() {
        this.target = uL, this.uS = DI.md, this.optionName = null, this.pickaxe = new hI
      }
      read(II) {
        var LI;
        const eI = DI.u.targetBlockId(II.api.apiView, 0);
        eI !== this.uS && (this.uS = eI, this.optionName = eI === DI.md ? null : `${II.tables.getMetaInfo(eI).rootName}CrosshairText`);
        const AI = null === this.optionName ? null : null !== (LI = II.tables.getClientOption(this.optionName)) && void 0 !== LI ? LI : null;
        this.pickaxe.update(function(II, LI) {
          var eI, AI, XI;
          if (0 === (DI.u.playerFlags(II.api.apiView, 0) & DI.Td.Breaking) || LI === DI.md || 0 === LI) return null;
          const {
            tables: aI
          } = II;
          if (!0 === aI.getClientOption("creative")) return null;
          const KI = aI.nameOfId(LI),
            SI = null === (eI = II.items.held()) || void 0 === eI ? void 0 : eI.name,
            fI = null !== (AI = aI.getItemStat(KI, "harvestLevel")) && void 0 !== AI ? AI : 0;
          return (0, KL.wc)({
            blockHarvestType: aI.getDefaultItemStat(KI, "harvestType"),
            blockHarvestLevel: aI.getDefaultItemStat(KI, "harvestLevel"),
            harvestLevel: fI,
            heldToolType: void 0 === SI ? void 0 : aI.getDefaultItemStat(SI, "harvests"),
            heldToolLevel: void 0 === SI ? void 0 : aI.getDefaultItemStat(SI, "level")
          }) && null !== (XI = SL.l[fI]) && void 0 !== XI ? XI : null
        }(II, eI)), II.watchPromptPick(yL);
        const XI = "touch" === yL ? function(II) {
          var LI;
          const eI = II.interactLabel;
          return eI === DI.zc.Entity ? TL(II.promptEntity) : eI === DI.zc.TameWith ? {
            label: (AI = II.tables.nameOfId(II.interactIcon), [{
              translationKey: "touchKeys:tameWith"
            }, " ", {
              icon: AI
            }])
          } : null !== (LI = HL.get(eI)) && void 0 !== LI ? LI : null;
          var AI
        }(II) : TL(II.promptEntity);
        return this.target = (0, TI.q)(this.target, {
          interactPrompt: XI,
          blockText: AI,
          neededTool: this.pickaxe.shown
        }), this.target
      }
    }
    let cL = null;
    const JL = {
        current: () => {
          var II, LI;
          return null !== (II = null === (LI = cL) || void 0 === LI ? void 0 : LI.target) && void 0 !== II ? II : uL
        },
        watch: II => {
          let LI = null;
          const eI = (0, mI.g)((eI => {
            const AI = new vL;
            LI = AI, cL = AI;
            let XI = AI.read(eI);
            II(XI);
            const KI = (0, aI.B)((() => {
              const LI = AI.read(eI);
              LI !== XI && (XI = LI, II(LI))
            }));
            return () => {
              KI(), eI.watchPromptPick("off")
            }
          }));
          return () => {
            eI(), cL === LI && (cL = null)
          }
        }
      },
      BL = new class {
        constructor() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          this.shown = 0, this.lastReadAt = 0, this.breakingSince = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY, this.settleMs = void 0, this.settleMs = II
        }
        read(II, LI, eI) {
          const AI = Math.max(this.lastReadAt, this.lastBreakingAt + 200),
            XI = Math.max(0, this.shown - Math.max(0, II - AI) / 1500);
          if (LI) {
            II - this.lastBreakingAt > 200 && (this.breakingSince = II), this.lastBreakingAt = II;
            const LI = Math.min(1, Math.max(0, eI));
            this.shown = II - this.breakingSince < this.settleMs ? Math.min(XI, LI) : LI
          } else this.shown = XI;
          return this.lastReadAt = II, this.shown
        }
        reset() {
          this.shown = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY
        }
      }(100);
    const hL = {
        health: HI,
        aura: JI,
        hotbar: GL.c.states.hotbar,
        heldItemAim: GL.c.states.heldItemAim,
        crouching: (0, mI.b)((II => function(II) {
          const LI = () => 0 !== (DI.u.playerFlags(II.apiView, 0) & DI.Td.Crouching);
          return {
            current: LI,
            watch(II) {
              let eI = LI();
              return (0, aI.x)((() => {
                const AI = LI();
                AI !== eI && (eI = AI, II(AI))
              }))
            }
          }
        }(II.api).current), !1, (II => (0, aI.x)(II))),
        flight: (0, mI.b)((II => () => function(II) {
          const LI = DI.u.playerFlags(II.apiView, 0);
          return cI(0 !== (LI & DI.Td.CanFly), 0 !== (LI & DI.Td.Flying))
        }(II.api)), cI(!1, !1), (II => (0, aI.x)(II))),
        gliderBoostFuel: (0, mI.b)((II => () => DI.u.gliderBoostFuel(II.api.apiView, 0)), 0, (II => (0, aI.x)(II))),
        crosshairTarget: JL
      },
      pL = {
        hotbarSlotRequested: GL.c.events.hotbarSlotRequested,
        hotbarScrolled: GL.c.events.hotbarScrolled,
        numberKeyPressed: GL.c.events.numberKeyPressed,
        shotDamageToShow: (zL = II => !0 === (0, fL.e)(II, "showDamageAmounts"), {
          watch: II => (0, yI.j)("shotPlayer", (LI => {
            let {
              playerId: eI,
              damage: AI,
              wasCrit: XI,
              distance: aI
            } = LI;
            zL(eI) && II({
              damage: AI,
              wasCrit: XI,
              distance: aI
            })
          }))
        })
      };
    var zL;
    const dL = {
        selectHotbarSlot: GL.c.commands.selectHotbarSlot,
        setCrosshairInteractPrompt: II => {
          yL = II
        }
      },
      CL = {
        momentumFrac: function() {
          var II, LI, eI;
          const AI = (0, KI.l)(),
            XI = null === AI || void 0 === AI || null === (II = AI.items.held()) || void 0 === II || null === (LI = II.attributes) || void 0 === LI || null === (eI = LI.customAttributes) || void 0 === eI ? void 0 : eI.enchantments;
          if (null === AI || null === XI || void 0 === XI || !XI.Momentum) return BL.reset(), 0;
          const aI = AI.api.apiView,
            SI = 0 !== (DI.u.playerFlags(aI, 0) & DI.Td.Breaking);
          return BL.read(performance.now(), SI, DI.u.momentumFrac(aI, 0))
        }
      };
    var wL = eI(43894);
    const mL = {
      lobbyManage(II) {
        var LI;
        null === (LI = (0, KI.l)()) || void 0 === LI || LI.send(YI.e.LobbyManage, II)
      }
    };
    var UL = eI(757),
      sL = eI(42105),
      WL = eI(12694),
      FL = eI(2089),
      lL = eI(4100),
      nL = eI(7681);
    let DL = !1;

    function OL(II) {
      DL = II
    }

    function ML() {
      "inGame" !== PI.e.get("gameState") || (0, FL.x)() || yI.i.zy("ctrlCrouchWithoutFullscreen")
    }
    let NL = !1;
    const ZL = {
        OpenEmoteWheel: () => {
          OL(!0), NL = !0, queueMicrotask((() => {
            NL && (NL = !1, yI.i.zy("requestEmoteWheelHoldOpen"))
          }))
        },
        ToggleFullCoordinateOverlay: () => {
          yI.i.zy("toggleFullCoordinateOverlay")
        },
        KeyYPressed: () => {
          (0, sL.d)() || yI.i.zy("YKeyPressed")
        },
        KeyXPressed: () => {
          (0, sL.d)() || yI.i.zy("XKeyPressed")
        },
        CtrlCrouch: ML,
        "primary-fire": () => {
          yI.i.zy("mouseState", {
            DS: UL.b.DownFirePrimary,
            isDown: !0
          })
        },
        "alt-fire": () => {
          yI.i.zy("mouseState", {
            DS: UL.b.DownFireSecondary,
            isDown: !0
          })
        },
        TouchHold: () => {
          yI.i.zy("mouseState", {
            DS: UL.b.TouchDownLong,
            isDown: !0
          })
        }
      },
      jL = {
        OpenEmoteWheel: () => {
          OL(!1), NL ? (NL = !1, (0, WL.c)() || yI.i.zy("requestEmoteWheelHoldOpen")) : yI.i.zy("requestEmoteWheelHoldRelease")
        },
        CtrlCrouch: ML,
        "primary-fire": () => {
          yI.i.zy("mouseState", {
            DS: UL.b.UpFirePrimary,
            isDown: !1
          })
        },
        "alt-fire": () => {
          yI.i.zy("mouseState", {
            DS: UL.b.UpFireSecondary,
            isDown: !1
          })
        },
        TouchDig: () => {
          yI.i.zy("mouseState", {
            DS: UL.b.UpFirePrimary,
            isDown: !1
          })
        }
      };
    let QL = !1;

    function iL() {
      QL || (QL = !0, (0, nL.i)((II => {
        if ((0, XI.c)()) return;
        const LI = (0, nL.h)(II) ? "primary-fire" : II.action;
        var eI;
        if (II.down) {
          if (0 === (II.flags & lL.c.Synthetic)) {
            var AI;
            null === (AI = ZL[LI]) || void 0 === AI || AI.call(ZL)
          }
        } else null === (eI = jL[LI]) || void 0 === eI || eI.call(jL)
      })))
    }
    var VL = eI(435),
      EL = eI(1315),
      xL = eI(121),
      YL = eI(4166),
      rL = eI(42),
      RL = eI(44082),
      qL = eI(44286),
      tL = eI(1713),
      gL = eI(4116);
    let PL = !1;
    const bL = {
      sendCodeCollab(II) {
        var LI;
        null === (LI = (0, KI.l)()) || void 0 === LI || LI.send(YI.e.CodeCollab, (0, YI.t)(II), (0, gL.g)(II))
      }
    };
    var kL = eI(4183),
      oL = eI(12587);
    let Ie = null,
      Le = !1,
      ee = null;

    function Ae() {
      return "inGame" === PI.e.get("gameState") && !(0, sL.d)()
    }
    const Xe = {
        OpenInventory: II => {
          (0, FL.T)(II, "inventory", (0, wL.j)())
        },
        OpenShop: II => {
          Ie && Ae() && (0, FL.Z)(II, VL.r.SHOP, !Ie.shopIsEmpty(GI.c.get("shopInfo")))
        },
        OpenLobbyLeaderboard: II => {
          var LI, eI;
          Ae() && (0, FL.bb)(II, (0, kL.d)({
            lobbyLeaderboardInfo: GI.c.get("lobbyLeaderboardInfo"),
            lobbyManage: GI.c.get("lobbyManage")
          }), null !== (LI = null === (eI = Ie) || void 0 === eI ? void 0 : eI.getClientGameLeaderboardKey()) && void 0 !== LI ? LI : null)
        },
        OpenTasksAndLeaderboard: II => {
          var LI;
          const eI = null === (LI = Ie) || void 0 === LI ? void 0 : LI.getClientGameMapKey();
          eI ? (0, FL.eb)(II, !0, eI) : (0, FL.T)(II, "retentionFeatures", !(!GI.c.get("_tasks") && !GI.c.get("_availableLeaderboards")))
        },
        OpenInviteLink: YL.e,
        OpenCodeEditor: II => {
          Ae() && function(II) {
            const LI = (0, KI.l)(),
              eI = null !== LI && void 0 !== LI && LI.isSessionLive ? LI.api : null,
              AI = eI ? eI.uC(eI.localId) : null;
            (0, FL.hb)(II, null !== AI && (0, gL.e)((0, tL.d)()), (() => {
              (0, gL.k)(AI, "key")
            }))
          }(II)
        },
        HideUi: () => {
          yI.i.zy("showUi", !1)
        }
      },
      ae = {
        HideUi: () => {
          yI.i.zy("showUi", !0)
        }
      };

    function Ke() {
      Le || (Le = !0, eI.e(226).then((() => eI(65300))).then((II => {
        Ie = II
      }), (II => {
        console.error("[bloxd-wasm-client] the menu keys' checks did not load", II)
      })), (0, RL.C)((II => {
        II || !(0, RL.g)() || (0, xL.isMobile)() || !rL.g.getItem("disableFullscreen") || (0, FL.x)() || (EL.h.openEscMenu(), (0, qL.i)())
      })), (0, nL.i)((II => {
        let {
          action: LI,
          down: eI,
          press: AI
        } = II;
        var aI, KI;
        (0, XI.c)() || (eI ? null === (aI = Xe[LI]) || void 0 === aI || aI.call(Xe, function(II) {
          var LI;
          if (0 === II || (null === (LI = ee) || void 0 === LI ? void 0 : LI.press) !== II) {
            const LI = {
              press: II,
              event: (0, oL.b)("inputAction")
            };
            ee = LI, queueMicrotask((() => {
              ee === LI && (ee = null)
            }))
          }
          return ee.event
        }(AI)) : null === (KI = ae[LI]) || void 0 === KI || KI.call(ae))
      })))
    }

    function Se(II) {
      let {
        taskId: LI,
        progress: eI
      } = II;
      const AI = GI.c.get("_tasks");
      null !== AI && void 0 !== AI && AI[LI] && GI.c.apply({
        _tasks: {
          ...AI,
          [LI]: {
            ...AI[LI],
            progress: eI
          }
        }
      })
    }
    yI.i.subscribe("clientTaskProgress", (II => {
      Se(II)
    }));
    var fe = eI(424),
      Ge = eI(139),
      ue = eI(1702),
      ye = eI(1921),
      Te = eI(42087);
    var He = eI(1736),
      ve = eI(1509);
    const ce = new Map;

    function Je() {
      yI.i.zy("clearUiRequests");
      for (const II of ce.values()) II.tearDownNotification();
      ce.clear()
    }
    const Be = {
      completeTask(II) {
        var LI;
        null === (LI = (0, KI.l)()) || void 0 === LI || LI.send(YI.e.CompleteTask, (0, YI.v)(II))
      },
      setServerCookie(II) {
        var LI;
        let {
          key: eI,
          value: AI
        } = II;
        null === (LI = (0, KI.l)()) || void 0 === LI || LI.send(YI.e.GeneralCookieSet, (0, YI.F)({
          rK: eI,
          RK: AI
        }))
      },
      achievementRequest(II) {
        var LI;
        null === (LI = (0, KI.l)()) || void 0 === LI || LI.send(YI.e.AchievementRequest, (0, YI.i)(JSON.stringify(II)))
      },
      answerUiRequest(II) {
        var LI;
        let {
          id: eI,
          accepted: AI
        } = II;
        null === (LI = (0, KI.l)()) || void 0 === LI || LI.send(YI.e.UiRequestResp, (0, YI.bb)({
          aS: eI,
          KS: AI,
          SS: 5
        }))
      },
      chooseRewardedAd(II) {
        var LI;
        let {
          id: eI,
          accepted: AI
        } = II;
        null === (LI = (0, KI.l)()) || void 0 === LI || LI.send(YI.e.UiRequestResponded, (0, YI.$)({
          id: eI,
          accepted: AI
        }))
      },
      answerCreatorPurchase(II) {
        var LI;
        null === (LI = (0, KI.l)()) || void 0 === LI || LI.send(YI.e.CreatorPurchaseAnswer, (0, YI.y)(II))
      },
      requestLeaderboard(II) {
        var LI;
        let {
          category: eI,
          timeframe: AI,
          seeTop: XI
        } = II;
        null === (LI = (0, KI.l)()) || void 0 === LI || LI.send(YI.e.LeaderboardRequest, {
          category: eI,
          timeframe: AI,
          seeTop: XI
        })
      }
    };
    let he = !1;

    function pe() {
      he || (he = !0, (0, sI.n)(xI.j, (II => {
        const LI = (0, rI.c)(xI.j, II);
        "string" === typeof LI && Promise.resolve().then((() => eI(5219))).then((II => {
          let {
            onCosmeticPackGranted: eI
          } = II;
          eI(LI)
        }))
      })), (0, sI.n)(xI.cb, (II => {
        const LI = (0, rI.c)(xI.cb, II);
        "number" === typeof LI && yI.i.zy("serverUpdating", Date.now() + LI, !0)
      })), (0, sI.n)(xI.C, (II => {
        const LI = (0, rI.c)(xI.C, II);
        if ((0, rI.b)(LI)) {
          const {
            ca: II,
            Ja: eI
          } = LI;
          ! function(II) {
            let {
              ca: LI,
              Ja: eI
            } = II;
            const AI = null !== LI && void 0 !== LI ? LI : (0, tL.d)().gameNameWithVariation;
            (0, fe.s)(AI) && ((0, Te.i)(), (0, ue.qb)((() => {
              console.log("Received matchmaking order from game server to game", LI), (0, PI.m)("inGameReplay"), (0, ye.navigatePreserveSearch)((0, Ge.d)(AI, null !== eI && void 0 !== eI ? eI : void 0))
            }), "video_start"))
          }({
            ca: "string" === typeof II ? II : null,
            Ja: "string" === typeof eI ? eI : null
          })
        }
      })), (0, sI.n)(dI.Bc.NewUiRequest, (II => {
        const LI = (0, rI.e)(II);
        (0, rI.b)(LI) && "number" === typeof LI.id && (0, rI.b)(LI.clientParameters) && function(II, LI) {
          yI.i.zy("newUiRequest", {
            id: II,
            clientParameters: LI
          }, !0)
        }(LI.id, LI.clientParameters)
      })), (0, sI.n)(xI.W, (II => {
        const LI = (0, rI.c)(xI.W, II);
        "number" === typeof LI && function(II) {
          yI.i.zy("removeUiRequest", II, !0);
          const LI = ce.get(II);
          LI && (LI.tearDownNotification(), ce.delete(II))
        }(LI)
      })), (0, sI.j)(Je), (0, sI.n)(dI.Bc.UiRequestPopup, (II => {
        const LI = (0, rI.e)(II);
        if ((0, rI.b)(LI) && "number" === typeof LI.id && ("string" === typeof LI.text || (0, rI.b)(LI.text) && "string" === typeof LI.text.translationKey)) {
          const II = LI.id;
          ! function(II, LI, eI, XI) {
            const aI = "string" === typeof LI ? {
                translationKey: LI
              } : LI,
              KI = He.NotificationProvider.showPromptPopup({
                title: aI.translationKey,
                textOpts: {
                  title: (0, ve.f)(aI.params, AI.gameBridge.latest("hiddenPlayerNames"))
                },
                confirmText: "general:yes",
                cancelText: "general:no",
                tone: eI ? "destructive" : "default",
                unlockPointerKey: "uiRequestPopup"
              });
            ce.set(II, KI), KI.getResult().then((LI => {
              ce.delete(II), "notificationTornDown" !== LI && XI(LI)
            }))
          }(II, LI.text, !0 === LI.destructive, (LI => {
            Be.answerUiRequest({
              id: II,
              accepted: LI
            })
          }))
        }
      })), (0, sI.n)(dI.Bc.TopRightHelper, (II => {
        const LI = (0, rI.e)(II);
        void 0 !== LI && yI.i.zy("TopRightHelper", LI, !0)
      })), (0, sI.n)(dI.Bc.TaskProgress, (II => {
        const LI = (0, rI.e)(II);
        (0, rI.b)(LI) && "string" === typeof LI.taskId && "number" === typeof LI.progress && Se({
          taskId: LI.taskId,
          progress: LI.progress
        })
      })))
    }
    const ze = nI.i.bH / 2,
      de = [ze, -ze, -ze, -ze, ze, ze, -ze, ze],
      Ce = [0, 0, 0];

    function we(II, LI, eI) {
      for (let AI = 0; AI < II.length; AI += 2)
        if (II[AI] === LI && II[AI + 1] === eI) return !0;
      return !1
    }
    const me = {
      blocksStandingOn: function() {
        const II = (0, KI.l)();
        if (null === II) return [];
        const {
          api: LI,
          chunks: eI,
          tables: AI
        } = II;
        if (!LI.readPosition(LI.localId, Ce)) return [];
        const [XI, aI, SI] = Ce, fI = Math.ceil(aI) - 1, GI = [], uI = [];
        for (let KI = 0; KI < de.length; KI += 2) {
          const II = XI + de[KI],
            LI = SI + de[KI + 1];
          if (Number.isInteger(II) || Number.isInteger(LI)) continue;
          const aI = Math.floor(II),
            yI = Math.floor(LI);
          if (we(uI, aI, yI)) continue;
          const TI = eI.uS(aI, fI, yI);
          AI.isSolidBlockId(TI) && (uI.push(aI, yI), GI.push(AI.nameOfId(TI)))
        }
        return GI
      },
      dropAhead: function() {
        const II = (0, KI.l)();
        return null !== II && 0 !== (DI.u.playerFlags(II.api.apiView, 0) & DI.Td.DropAhead)
      }
    };
    var Ue = eI(42661),
      se = eI(44046),
      We = eI(9971),
      Fe = eI(43961);
    const le = new Set(["replayLoad", "replaySave", "replaySaveAs", "replayTimelineZoomIn", "replayTimelineZoomOut"]),
      ne = new Set(["replaySkipBack", "replaySkipForward", "replaySpeedUp", "replaySpeedDown", "replayRecordKeyframe"]);

    function De() {
      const II = new Set;
      return {
        add: LI => (II.add(LI), () => {
          II.delete(LI)
        }),
        fire() {
          for (const LI of II) LI()
        }
      }
    }
    const Oe = Object.freeze([]);

    function Me(II, LI) {
      let eI, {
        rereads: AI,
        followLocalId: XI
      } = LI;
      const KI = () => (eI = (0, TI.q)(eI, II()), eI);
      return {
        current: KI,
        watch(II) {
          const LI = (0, UI.b)((LI => {
            AI(LI) && II(KI())
          }));
          if (!XI) return LI;
          let eI = (0, mI.f)();
          const SI = (0, aI.B)((() => {
            const LI = (0, mI.f)();
            LI !== eI && (eI = LI, II(KI()))
          }));
          return () => {
            LI(), SI()
          }
        }
      }
    }
    const Ne = {
        players: Me((function() {
          const II = UI.c.ids(),
            LI = {};
          for (const aI of II) {
            var eI, AI, XI;
            LI[aI] = {
              name: null !== (eI = UI.c.getName(aI)) && void 0 !== eI ? eI : null,
              ranks: null !== (AI = UI.c.getSetting(aI, "ranks")) && void 0 !== AI ? AI : Oe,
              cosmetics: null !== (XI = (0, UI.d)(aI)) && void 0 !== XI ? XI : null
            }
          }
          return {
            ids: II,
            byId: LI,
            localId: (0, mI.f)()
          }
        }), {
          rereads: II => "roster" !== II.kind || II.members || II.settings.has("ranks"),
          followLocalId: !0
        }),
        lobbyLeaderboardRows: Me((function() {
          const II = {};
          for (const XI of UI.c.ids()) {
            var LI, eI, AI;
            II[XI] = {
              colour: null !== (LI = UI.c.getSetting(XI, "colorInLobbyLeaderboard")) && void 0 !== LI ? LI : null,
              values: null !== (eI = UI.c.getSetting(XI, "lobbyLeaderboardValues")) && void 0 !== eI ? eI : null,
              tags: null !== (AI = UI.c.getSetting(XI, "lobbyLeaderboardTags")) && void 0 !== AI ? AI : null
            }
          }
          return II
        }), {
          rereads: function(II) {
            if ("roster" !== II.kind) return "reset" === II.kind;
            const {
              members: LI,
              settings: eI
            } = II;
            return LI || eI.has("colorInLobbyLeaderboard") || eI.has("lobbyLeaderboardValues") || eI.has("lobbyLeaderboardTags")
          },
          followLocalId: !1
        })
      },
      Ze = {
        cosmeticsUpdated: {
          watch: II => (0, UI.b)((LI => {
            if ("cosmetics" !== LI.kind) return;
            const eI = (0, mI.f)();
            II(LI.updates.map((II => {
              let {
                YI: LI,
                rI: AI,
                RI: XI
              } = II;
              return {
                local: LI === eI,
                rI: AI,
                RI: XI
              }
            })))
          }))
        }
      };
    var je = eI(5639),
      Qe = eI(2294),
      ie = eI(1187),
      Ve = eI(44149);
    let Ee = !1,
      xe = null;
    var Ye = eI(39216),
      re = eI(42521);
    const Re = {
      setShopOpen(II) {
        var LI;
        null === (LI = (0, KI.l)()) || void 0 === LI || LI.send(YI.e.ShopMenuChanged, (0, YI.W)(II))
      },
      buyShopItem(II) {
        var LI;
        let {
          categoryKey: eI,
          itemKey: AI,
          userInput: XI
        } = II;
        null === (LI = (0, KI.l)()) || void 0 === LI || LI.send(YI.e.ItemBought, {
          categoryKey: eI,
          itemKey: AI,
          shopVersion: GI.c.get("_shopVersion"),
          userInput: XI
        })
      },
      saveBedwarsQuickBuy(II) {
        var LI;
        let {
          pins: eI
        } = II;
        null === (LI = (0, KI.l)()) || void 0 === LI || LI.clientApi.sendMessageToServer(Ye.c, {
          bedwarsQuickBuyPins: eI
        })
      },
      setLobbyPromoShown(II) {
        var LI;
        null === (LI = (0, KI.l)()) || void 0 === LI || LI.clientApi.sendMessageToServer(re.k, {
          shown: II
        })
      }
    };
    let qe = !1;
    var te = eI(7548);
    const ge = lL.x.LookFrozen | lL.x.ClicksSuppressed;

    function Pe(II, LI) {
      var eI;
      null !== (eI = (0, KI.l)()) && void 0 !== eI && eI.send(II, LI) || console.warn(`[bloxd-wasm-client] message ${II} not sent: no live game or the core's command ring is full`)
    }(0, sI.n)(xI.ib, (II => {
      const LI = (0, rI.c)(xI.ib, II);
      void 0 !== LI && yI.i.zy("setDiscordReportKey", LI)
    }));
    const be = {
      ignorePlayer(II) {
        Pe(YI.e.IgnoreUser, (0, YI.I)({
          zK: II
        }))
      },
      reportPlayer(II) {
        let {
          playerId: LI,
          chatMsgId: eI,
          contextChatMsgIds: AI,
          policy: XI,
          details: aI
        } = II;
        Pe(YI.e.UserReport, (0, YI.mb)({
          NS: LI,
          ZS: eI,
          policy: XI,
          MS: aI,
          jS: AI
        }))
      },
      reportWorldCodeChat(II) {
        let {
          chatMsgId: LI,
          policy: eI,
          details: AI
        } = II;
        Pe(YI.e.UserReport, (0, YI.mb)({
          NS: "",
          ZS: LI,
          policy: eI,
          MS: AI,
          jS: []
        }))
      },
      requestDiscordReportKey(II) {
        Pe(YI.e.ReqDiscordReportKey, (0, YI.S)(II))
      },
      reportLobbyOrGame(II) {
        let {
          target: LI,
          policy: eI,
          details: AI
        } = II;
        "customGame" === LI ? Pe(YI.e.CustomGameReport, (0, YI.A)({
          policy: eI,
          MS: AI
        })) : Pe(YI.e.LobbyReport, (0, YI.L)({
          policy: eI,
          MS: AI
        }))
      },
      updateMyCosmetic(II) {
        Pe(YI.e.UpdateMyCosmetic, (0, YI.ib)(II))
      },
      holdEmoteWheel(II) {
        !II || DL ? (0, te.j)(ge, II ? ge : 0) : yI.i.zy("requestEmoteWheelHoldRelease")
      }
    };
    var ke = eI(44288),
      oe = eI(9539);
    const IA = [0, 0, 0],
      LA = [0, 0, 0],
      eA = [0, 0, 0],
      AA = {
        blockAtViewPoint(II) {
          let {
            x: LI,
            y: eI
          } = II;
          const AI = (0, KI.l)();
          if (null === AI || void 0 === AI || !AI.renderFrame.hasView) return null;
          const {
            renderFrame: XI,
            clientApi: aI,
            api: SI
          } = AI;
          let fI = 0;
          return function(II, LI, eI, AI, XI, aI) {
            const KI = [Math.floor(LI[0]), Math.floor(LI[1]), Math.floor(LI[2])],
              SI = [0, 0, 0],
              fI = [1 / 0, 1 / 0, 1 / 0],
              GI = [1 / 0, 1 / 0, 1 / 0];
            for (let TI = 0; TI < 3; TI++) SI[TI] = Math.sign(eI[TI]), 0 !== SI[TI] && (GI[TI] = Math.abs(1 / eI[TI]), fI[TI] = (KI[TI] + (SI[TI] > 0 ? 1 : 0) - LI[TI]) / eI[TI]);
            let uI = 0,
              yI = Math.abs(eI[0]) > Math.abs(eI[1]) ? 0 : 1;
            for (Math.abs(eI[2]) > Math.abs(eI[yI]) && (yI = 2); uI <= AI;) {
              if (II(KI[0], KI[1], KI[2])) return XI[0] = KI[0], XI[1] = KI[1], XI[2] = KI[2], aI[0] = 0, aI[1] = 0, aI[2] = 0, aI[yI] = -SI[yI], !0;
              yI = fI[0] < fI[1] ? 0 : 1, fI[2] < fI[yI] && (yI = 2), uI = fI[yI], KI[yI] += SI[yI], fI[yI] += GI[yI]
            }
            return !1
          }(((II, LI, eI) => (fI = aI.getBlockId(II, LI, eI), 0 !== fI)), XI.cameraPosition, function(II, LI, eI, AI) {
            const XI = 2 * LI - 1,
              aI = 1 - 2 * eI,
              KI = II(0) - XI * II(3),
              SI = II(4) - XI * II(7),
              fI = II(8) - XI * II(11),
              GI = II(1) - aI * II(3),
              uI = II(5) - aI * II(7),
              yI = II(9) - aI * II(11);
            AI[0] = SI * yI - fI * uI, AI[1] = fI * GI - KI * yI, AI[2] = KI * uI - SI * GI;
            const TI = AI[0] * II(3) + AI[1] * II(7) + AI[2] * II(11) < 0 ? -1 : 1,
              HI = Math.hypot(AI[0], AI[1], AI[2]) * TI;
            return AI[0] /= HI, AI[1] /= HI, AI[2] /= HI, AI
          }((II => DI.u.viewProj(SI.apiView, 0, II)), LI, eI, IA), 128, LA, eA) ? {
            pos: [LA[0], LA[1], LA[2]],
            normal: [eA[0], eA[1], eA[2]],
            name: (0, oe.g)(fI)
          } : null
        }
      },
      XA = {
        setBlockHighlight(II) {
          var LI;
          null === (LI = (0, KI.l)()) || void 0 === LI || LI.setBlockHighlight(II)
        }
      };
    var aA = eI(2544),
      KA = eI(44296),
      SA = eI(44127),
      fA = eI(44307),
      GA = eI(2721),
      uA = eI(915);
    const yA = {
        icon: ".EntireInventoryWrapper .InvenBodyRight .InvenItem .DrawnBlockIcon",
        fallbackRem: 4,
        asked: new Set
      },
      TA = {
        icon: ".EntireInventoryWrapper .LazyLoadedItemWrapper .InvenItem .DrawnBlockIcon",
        fallbackRem: .9 * yA.fallbackRem,
        asked: new Set
      },
      HA = 2e3,
      vA = 4;
    let cA = [],
      JA = !1,
      BA = !1,
      hA = !1;
    const pA = new Set,
      zA = [];
    let dA = 0,
      CA = null;

    function wA() {
      return JA && (0, KA.f)()
    }

    function mA() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : AI.gameBridge.latest("inventory");
      if (hA && !BA) {
        for (const eI of II.player) {
          var LI;
          if (null !== eI) UA(null !== (LI = eI.icon) && void 0 !== LI ? LI : eI.name, yA)
        }
        for (const II of [...DI.L, ...cA]) UA(II, TA);
        WA()
      }
    }

    function UA(II, LI) {
      LI.asked.has(II) || pA.has(II) || ("model" === AI.gameBridge.lookup("itemIcon", II).kind ? (LI.asked.add(II), zA.push({
        name: II,
        slot: LI
      })) : pA.add(II))
    }

    function sA(II) {
      cA = II, mA()
    }

    function WA() {
      !hA || BA || null !== CA || 0 === zA.length || dA >= vA || (CA = (0, uA.f)((() => {
        CA = null;
        const II = zA.shift();
        void 0 !== II && hA && (dA++, async function(II, LI) {
          var eI, XI;
          if (await (0, KA.k)(), !hA) return void LI.asked.delete(II);
          if (!(0, KA.f)()) return void(BA = !0);
          const aI = window.devicePixelRatio,
            KI = null !== (eI = null === (XI = document.querySelector(LI.icon)) || void 0 === XI ? void 0 : XI.getBoundingClientRect().width) && void 0 !== eI ? eI : 0,
            SI = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
            fI = Math.round((KI > 0 ? KI : LI.fallbackRem * SI) * aI);
          try {
            await AI.gameBridge.query("blockIcon", {
              name: II,
              size: fI,
              lineWidth: (0, GA.b)(aI)
            }) || LI.asked.delete(II)
          } catch {
            LI.asked.delete(II)
          }
        }(II.name, II.slot).finally((() => {
          dA--, WA()
        })), WA())
      }), {
        timeoutMs: HA
      }))
    }
    var FA = eI(9533),
      lA = eI(7716);
    const nA = "particle-",
      DA = new Set(lA.e);

    function OA(II) {
      return DA.has(II)
    }
    var MA = eI(44310),
      NA = eI(6120),
      ZA = eI(6126);
    let jA = null,
      QA = null;

    function iA(II) {
      const LI = II.startsWith(ZA.g),
        eI = II.startsWith(ZA.h),
        [AI, XI = AI, aI = AI] = (LI ? II.slice(ZA.g.length) : eI ? II.slice(ZA.h.length) : II).split(ZA.f);
      return {
        top: AI,
        left: XI,
        right: aI,
        half: LI,
        pane: eI
      }
    }

    function VA(II) {
      const LI = null === jA ? void 0 : (0, NA.d)(II),
        eI = void 0 === LI ? 0 : jA.codes[LI];
      return 0 === eI ? void 0 : jA.pool[eI - 1]
    }
    var EA = eI(6112);
    let xA = null,
      YA = null;
    let rA = null,
      RA = null;

    function qA(II) {
      var LI, eI;
      return null !== (LI = null === (eI = RA) || void 0 === eI ? void 0 : eI.drawnBlockModelIconUrl(II)) && void 0 !== LI ? LI : null
    }
    var tA = eI(41602),
      gA = eI(41629);
    const PA = "item:";
    let bA = null,
      kA = null,
      oA = null,
      IX = null,
      LX = !1,
      eX = !1;

    function AX() {
      return eX || (eX = !0, (rA ??= eI.e(3).then((() => eI(65328))).then((II => (RA = II, !0)), (II => (console.warn("Block model icons failed to load, so model blocks show their flat sprite", II), !1))), rA).then((II => {
        II && (0, aA.c)()
      }))), oA ??= Promise.all([(0, EA.c)(), (QA ??= eI.e(0).then((() => eI(65315))).then((II => {
        let {
          BLOCK_FACE_RUNS: LI,
          BLOCK_FACES: eI,
          MAX_FACE_ITEM_ID: AI
        } = II;
        jA = {
          codes: (0, ZA.y)(LI, AI + 1),
          pool: eI.split(ZA.p).map(iA)
        }
      }), (II => {
        throw QA = null, II
      })), QA), (0, gA.e)(), eI.e(288).then((() => eI(39211)))]).then((II => {
        let [, , LI, eI] = II;
        LI.followBundledTextures(), bA = LI, kA = eI, (0, aA.c)()
      }), (II => {
        oA = null, console.warn("[bloxd-wasm-client] the item icon tables did not load, so item icons stay blank", II)
      })), oA
    }

    function XX(II) {
      var LI, eI;
      return null !== (LI = null === (eI = (0, tA.j)()) || void 0 === eI ? void 0 : eI.textureUrl(II)) && void 0 !== LI ? LI : bA.itemSpriteUrl(II)
    }

    function aX(II) {
      var LI, eI;
      return null !== (LI = null === (eI = (0, tA.j)()) || void 0 === eI ? void 0 : eI.textureUrl(II)) && void 0 !== LI ? LI : bA.blockTextureUrl(II)
    }

    function KX(II) {
      var LI;
      return null !== (LI = (0, EA.b)(II)) && void 0 !== LI ? LI : II
    }

    function SX(II) {
      const LI = (0, tA.j)();
      return null !== LI && (null !== LI.textureUrl(KX(II)) || function(II) {
        var LI, eI;
        return null !== (LI = null === (eI = RA) || void 0 === eI ? void 0 : eI.blockModelIconModels(II)) && void 0 !== LI ? LI : [II]
      }(II).some((II => null !== LI.modelUrl(II))))
    }

    function fX(II, LI) {
      var eI, AI, XI;
      return null !== (eI = null !== (AI = null !== (XI = aX(II)) && void 0 !== XI ? XI : null === LI || void 0 === LI ? void 0 : LI.rotated[II]) && void 0 !== AI ? AI : null === LI || void 0 === LI ? void 0 : LI.animated[II]) && void 0 !== eI ? eI : bA.notFoundUrl()
    }

    function GX(II) {
      return void 0 !== (0, NA.d)(II) ? II : /^[1-9][0-9]*$/.test(II) ? (0, NA.f)(Number(II)) : void 0
    }

    function uX(II) {
      var LI;
      if (II.startsWith(PA)) {
        var eI;
        const LI = (0, EA.b)(II.slice(5));
        return null !== (eI = void 0 === LI ? null : XX(LI)) && void 0 !== eI ? eI : bA.notFoundUrl()
      }
      return null !== (LI = bA.particleUrl(II)) && void 0 !== LI ? LI : bA.notFoundUrl()
    }

    function yX(II, LI) {
      let {
        half: eI,
        pane: AI
      } = LI;
      return AI ? "PaneBlock" : "StairsBlock" === II ? II : eI ? "SlabBlock" : "CubeBlock"
    }
    const TX = {
        async blockIcon(II) {
          var LI;
          let {
            name: AI,
            size: XI,
            lineWidth: aI
          } = II;
          await AX();
          const KI = null !== (LI = GX(AI)) && void 0 !== LI ? LI : AI,
            SI = function(II, LI, eI) {
              return null !== RA && RA.hasBlockModelIcon(II) ? RA.getBlockModelIconUrl(II, LI, eI) : null
            }(KI, XI, aI);
          if (null !== SI) return SI;
          const fI = VA(KI),
            GI = (0, NA.d)(KI),
            uI = void 0 === GI || null === kA ? void 0 : kA.itemTypeNameOf(GI);
          if (null === bA || void 0 === fI) return "";
          const yI = [fI.top, fI.left, fI.right].some((II => null === aX(II))),
            TI = yI ? await (IX ??= eI.e(9).then((() => eI(39434))).then((II => (LX && (LX = !1, (0, aA.c)()), {
              rotated: II.rotatedBlockTextures,
              animated: II.animatedBlockTextures
            })), (II => (IX = null, LX = !0, console.warn("[bloxd-wasm-client] the built block atlas did not load, so some block icons stay blank", II), null))), IX) : null;
          if (yI && null === TI) return "";
          const HI = {
              top: fX(fI.top, TI),
              left: fX(fI.left, TI),
              right: fX(fI.right, TI),
              itemType: yX(uI, fI)
            },
            vI = (0, tA.g)(),
            cI = 0 === vI ? KI : `${KI}#${vI}`;
          return (await (xA ??= eI.e(1).then((() => eI(65319))).then((II => (YA = II, II)), (II => {
            throw xA = null, II
          })), xA)).drawBlockIconUrl(cI, XI, aI, (() => HI))
        }
      },
      HX = {
        itemIcon: function(II) {
          var LI, eI, XI, aI;
          if (null === bA) return AX(), AI.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(II);
          if (OA(II)) return {
            kind: "icon",
            url: null !== (eI = null !== (XI = null === (aI = (0, tA.j)()) || void 0 === aI ? void 0 : aI.textureUrl(II)) && void 0 !== XI ? XI : bA.ingameIconUrl(II)) && void 0 !== eI ? eI : bA.notFoundUrl()
          };
          if (II.startsWith(nA)) return {
            kind: "icon",
            url: uX(II.slice(9))
          };
          if (0 === (0, NA.j)()) return (0, MA.b)(), AI.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(II);
          const KI = null !== (LI = GX(II)) && void 0 !== LI ? LI : II,
            SI = (0, NA.d)(KI),
            fI = void 0 === SI ? void 0 : kA.itemTypeNameOf(SI);
          if (void 0 !== VA(KI)) return {
            kind: "drawnBlock"
          };
          const GI = function(II) {
            var LI;
            return null !== (LI = XX(KX(II))) && void 0 !== LI ? LI : bA.notFoundUrl()
          }(KI);
          if (function(II) {
              return null !== RA && RA.hasBlockModelIcon(II)
            }(KI) && !SX(KI)) return {
            kind: "model",
            url: GI,
            drawn: qA(KI)
          };
          if ("Gun" === fI) return {
            kind: "gun",
            url: GI
          };
          if (void 0 !== SI && "GrayscaleArmour" === kA.itemTypeOf(SI) || Object.hasOwn(FA.b, KI)) {
            var uI;
            const LI = null !== (uI = (0, FA.f)(II)) && void 0 !== uI ? uI : (0, FA.f)(KI);
            if (LI) return {
              kind: "item",
              url: GI,
              tint: LI
            }
          }
          return {
            kind: "item",
            url: GI
          }
        },
        hasIcon: function(II) {
          return void 0 !== GX(II) || OA(II) || II.startsWith(nA)
        },
        isItemName: function(II) {
          return void 0 !== GX(II)
        }
      };

    function vX() {
      (0, AI.installPageSources)({
        commands: {
          ...AI.DEFAULT_CLIENT_PAGE_SOURCES.commands,
          setChunkAddDistance: SA.n,
          prewarmCreativeIcons: sA
        },
        queries: TX,
        lookups: {
          ...AI.DEFAULT_CLIENT_PAGE_SOURCES.lookups,
          ...HX,
          YC: SA.d,
          drawCallStats: fA.h,
          iconsDrawAhead: wA
        }
      }), (0, aA.c)(), AX(), (0, xL.isWebKit)() || (0, KA.k)(), JA || (JA = !0, yI.i.subscribe("gameJoined", (() => {
        var II;
        hA = !1, null === (II = CA) || void 0 === II || II(), CA = null;
        for (const {
            name: LI,
            slot: eI
          }
          of zA.splice(0)) eI.asked.delete(LI)
      })), yI.i.subscribe("gamePlayable", (() => {
        hA = !0, mA()
      })), AI.gameBridge.subscribe("inventory", mA), AI.gameBridge.subscribe("itemIconsVersion", (() => {
        pA.clear(), mA()
      })))
    }
    var cX = eI(716),
      JX = eI(44313);

    function BX(II) {
      return II.map(Math.floor).join(" ")
    }

    function hX(II) {
      return null === II.amount || 1 === II.amount ? II.name : `${II.amount} ${II.name}`
    }
    var pX = eI(43970);

    function zX(II) {
      var LI, eI, AI;
      if (!II) return pX.h;
      const XI = II.playerFeet();
      if (!XI) return "The player isn't in the world yet, so nothing in it can be seen.";
      const {
        slots: aI,
        heldSlot: KI
      } = II.inventory();
      return function(II) {
        const LI = [];
        null !== II.game && LI.push(`Game: ${II.game}.`);
        const eI = null === II.health ? "" : `, health ${Math.round(II.health)}${null===II.maxHealth?"":` of ${Math.round(II.maxHealth)}`}`;
        LI.push(`The player (the creator) stands at ${BX(II.position)}${eI}, ${II.creative?"in":"not in"} creative mode.`);
        const AI = II.slots[II.heldSlot];
        LI.push(AI ? `Holding (slot ${II.heldSlot}): ${hX(AI)}.` : `Holding nothing (slot ${II.heldSlot} is empty).`);
        const XI = II.slots.flatMap(((II, LI) => II ? [`slot ${LI}: ${hX(II)}`] : []));
        LI.push(XI.length > 0 ? `Inventory: ${XI.join(", ")}.` : "Inventory: empty.");
        const aI = LI => Math.hypot(LI.position[0] - II.position[0], LI.position[1] - II.position[1], LI.position[2] - II.position[2]),
          KI = [...II.nearby].sort(((II, LI) => aI(II) - aI(LI)));
        if (0 === KI.length) LI.push("No other players or mobs are near enough to see.");
        else {
          LI.push("Near them, nearest first:");
          for (const II of KI.slice(0, 20)) {
            const eI = "player" === II.kind ? `player "${II.name||"?"}"` : II.name && II.name !== II.kind ? `${II.kind} "${II.name}"` : II.kind,
              AI = Math.round(aI(II));
            LI.push(`- ${eI} at ${BX(II.position)}, ${AI} block${1===AI?"":"s"} away`)
          }
          KI.length > 20 && LI.push(`- and ${KI.length-20} more further away`)
        }
        return II.droppedItems > 0 && LI.push(`${II.droppedItems} dropped item${1===II.droppedItems?" is":"s are"} on the ground nearby.`), LI.join("\n")
      }({
        game: null !== (LI = (0, tL.d)().gameNameWithVariation) && void 0 !== LI ? LI : null,
        position: XI,
        health: null !== (eI = GI.c.get("_health")) && void 0 !== eI ? eI : null,
        maxHealth: null !== (AI = GI.c.get("_totalMaxHealth")) && void 0 !== AI ? AI : null,
        creative: !0 === GI.c.get("creative"),
        heldSlot: KI,
        slots: aI,
        nearby: II.nearby(),
        droppedItems: II.droppedItems()
      })
    }

    function dX(II) {
      if (null === II || void 0 === II || !II.isCoreRunning) return null;
      const {
        api: LI,
        chunks: eI,
        items: AI,
        tables: XI
      } = II;
      return {
        playerFeet() {
          const II = LI.uC(LI.localId);
          return null !== II && void 0 !== II && II.every(Number.isFinite) ? II : null
        },
        chunkBlocks: II => eI.isLoaded(II[0], II[1], II[2]) ? (II, LI, AI) => eI.uS(II, LI, AI) : null,
        blockName: II => XI.nameOfId(II),
        inventory: () => ({
          slots: AI.playerItems().map((II => II ? {
            name: II.name,
            amount: II.amount
          } : null)),
          heldSlot: AI.selectedSlot
        }),
        nearby() {
          const eI = [];
          for (let XI = 0; XI < LI.idStr.length; XI++) {
            var AI;
            const aI = LI.idStr[XI],
              KI = LI.serverIds[XI],
              SI = LI.kinds[XI];
            if (null === aI || LI.isLocal(KI) || SI >>> DI.c !== DI.s.Lifeform) continue;
            const fI = LI.uC(KI),
              GI = cX.i[SI & DI.g];
            fI && void 0 !== GI && eI.push({
              kind: "Player" === GI ? "player" : GI,
              name: null !== (AI = II.clientApi.getEntityName(aI)) && void 0 !== AI ? AI : null,
              position: fI
            })
          }
          return eI
        },
        droppedItems() {
          let II = 0;
          for (let eI = 0; eI < LI.idStr.length; eI++) null !== LI.idStr[eI] && LI.kinds[eI] >>> DI.c === DI.s.Item && II++;
          return II
        }
      }
    }
    const CX = {
        worldCodeAiChunk: II => Promise.resolve(function(II, LI) {
          if (!II) return pX.e;
          const eI = II.playerFeet();
          if (!eI) return "The player isn't in the world yet, so no blocks can be seen.";
          const AI = nI.i.jy,
            XI = (0, JX.j)(null !== LI && void 0 !== LI ? LI : eI, AI),
            aI = II.chunkBlocks(XI);
          return aI ? (0, JX.b)(XI, AI, ((LI, eI, AI) => {
            const XI = aI(LI, eI, AI);
            return 0 === XI ? null : II.blockName(XI).split("|")[0]
          }), eI) : `The chunk from ${XI.join(" ")} isn't loaded: only chunks near the player are. The player's feet are at ${eI.map(Math.floor).join(" ")}.`
        }(dX((0, KI.l)()), II)),
        worldCodeAiGameState: () => Promise.resolve(zX(dX((0, KI.l)())))
      },
      wX = function(II) {
        const LI = De(),
          AI = De(),
          XI = new Set,
          aI = new Set,
          KI = () => {
            var LI, eI;
            return null !== (LI = null === (eI = II.runtime()) || void 0 === eI ? void 0 : eI.currentViewer) && void 0 !== LI ? LI : null
          };
        let SI = null,
          fI = null;
        const GI = (II, LI) => ({
            current: II,
            watch(eI) {
              let AI = II();
              return LI.add((() => {
                const LI = II();
                LI !== AI && (AI = LI, eI(LI))
              }))
            }
          }),
          uI = II => ({
            watch: LI => (II.add(LI), () => {
              II.delete(LI)
            })
          }),
          HI = II => {
            const LI = KI(),
              eI = null === LI || void 0 === LI ? void 0 : LI.view;
            LI && eI && LI.seek(Math.max(0, Math.min(eI.totalTicks - 1, eI.gy + II * CI.ud)))
          },
          vI = {
            replay: GI((() => {
              var II;
              const LI = KI(),
                eI = null !== (II = null === LI || void 0 === LI ? void 0 : LI.view) && void 0 !== II ? II : null;
              return null === LI || null === eI || eI.state === CI.fd.None ? (SI = null, null) : (SI = (0, TI.q)(SI, {
                id: LI.id,
                gy: eI.gy,
                totalTicks: eI.totalTicks,
                zT: CI.ud,
                playing: eI.state === CI.fd.Playing,
                speed: eI.speed,
                cameraMode: eI.cameraMode,
                freecam: "freecam" === eI.cameraMode
              }), SI)
            }), LI),
            replayEdits: GI((() => {
              var II;
              const LI = KI(),
                eI = null !== (II = null === LI || void 0 === LI ? void 0 : LI.view) && void 0 !== II ? II : null;
              return null === LI || null === eI || eI.state === CI.fd.None ? (fI = null, null) : (fI = (0, TI.q)(fI, {
                cameraKeyframes: [...LI.keyframes],
                playbackMark: eI.mark,
                fileName: LI.fileName,
                unsavedChanges: LI.unsavedChanges,
                suggestSaveAs: LI.suggestSaveAs
              }), fI)
            }), LI),
            replayRecorder: GI((() => {
              var LI, eI;
              return null !== (LI = null === (eI = II.runtime()) || void 0 === eI ? void 0 : eI.recorder.current) && void 0 !== LI ? LI : Fe.d.states.replayRecorder.current()
            }), AI),
            replayVideoExporting: {
              current: se.c,
              watch: II => (0, yI.j)("replayViewer|videoExportChanged", (() => {
                II((0, se.c)())
              }))
            }
          },
          cI = {
            replayUiActionRequested: uI(aI),
            replayViewerRequested: uI(XI)
          },
          JI = II => {
            for (const LI of XI) LI(II)
          },
          BI = () => {
            var AI;
            !0 === (null === (AI = KI()) || void 0 === AI ? void 0 : AI.isOpen) && Promise.all([eI.e(133), eI.e(92)]).then((() => eI(65303))).then((eI => {
              let {
                startWasmReplayVideoExport: AI
              } = eI;
              return AI({
                viewer: KI,
                canvas: () => {
                  var LI, eI;
                  return null !== (LI = null === (eI = II.canvas) || void 0 === eI ? void 0 : eI.call(II)) && void 0 !== LI ? LI : null
                },
                watchViewer: LI.add,
                requestViewer: JI
              })
            }), (II => {
              console.error("Couldn't load the video export", II), He.NotificationProvider.showAlertPopup({
                title: "Video export failed",
                subtitle: "Check your connection, then try again."
              })
            })).catch((II => {
              console.error("The video export failed", II)
            }))
          },
          hI = {
            replayAction(II) {
              if ((0, se.c)()) return;
              const LI = KI();
              switch (II) {
                case "replaySkipBack":
                  HI(-1);
                  break;
                case "replaySkipForward":
                  HI(1);
                  break;
                case "replaySpeedUp":
                case "replaySpeedDown":
                  null !== LI && void 0 !== LI && LI.view && LI.setSpeed((0, Ue.h)(LI.view.speed, "replaySpeedUp" === II ? "up" : "down"));
                  break;
                case "replayRecordKeyframe":
                  null === LI || void 0 === LI || LI.addKeyframe()
              }
            },
            setReplayPlaying(II) {
              var LI, eI;
              (0, se.c)() || (II ? null === (LI = KI()) || void 0 === LI || LI.play() : null === (eI = KI()) || void 0 === eI || eI.pause())
            },
            seekReplay(II) {
              var LI;
              let {
                gy: eI,
                ignorePlaybackMark: AI
              } = II;
              null === (LI = KI()) || void 0 === LI || LI.seek(eI, null !== AI && void 0 !== AI && AI)
            },
            setReplayCameraMode(II) {
              var LI;
              null === (LI = KI()) || void 0 === LI || LI.setCameraMode(II)
            },
            syncReplayCameraMode() {},
            setReplayCameraKeyframe(II) {
              var LI;
              null === (LI = KI()) || void 0 === LI || LI.setKeyframe(II)
            },
            moveReplayCameraKeyframe(II) {
              var LI;
              let {
                from: eI,
                to: AI
              } = II;
              null === (LI = KI()) || void 0 === LI || LI.moveKeyframe(eI, AI)
            },
            deleteReplayCameraKeyframes(II) {
              var LI;
              let {
                start: eI,
                end: AI
              } = II;
              null === (LI = KI()) || void 0 === LI || LI.deleteKeyframes(eI, AI)
            },
            setReplayPlaybackMark(II) {
              var LI;
              null === (LI = KI()) || void 0 === LI || LI.setMark(II)
            },
            playReplayFromStart() {
              var II, LI;
              null === (II = KI()) || void 0 === II || II.setMark(null, {
                edit: !1
              }), null === (LI = KI()) || void 0 === LI || LI.seek(0, !0)
            },
            cropReplay(II) {
              var LI, eI;
              let {
                start: AI,
                end: XI
              } = II;
              return !(0, se.c)() && (null !== (LI = null === (eI = KI()) || void 0 === eI ? void 0 : eI.crop(AI, XI)) && void 0 !== LI && LI)
            },
            holdReplayForShaderPackFailure(II) {
              const LI = KI();
              LI && (LI.holdForShaderPackFailure(), function(II) {
                eI.e(162).then((() => eI(42080))).then((LI => {
                  let {
                    shaderPackPage: eI
                  } = LI;
                  eI.block(II)
                })).catch((II => {
                  console.warn("[bloxd-wasm-client] the shader pack could not be blocked", II)
                }))
              }(II))
            },
            exportReplayVideo() {
              BI()
            },
            toggleRecording() {
              var LI;
              null === (LI = II.runtime()) || void 0 === LI || LI.recorder.toggleRecording()
            },
            saveClip() {
              var LI;
              null === (LI = II.runtime()) || void 0 === LI || LI.recorder.saveClip()
            },
            setRecorderPrefs(LI) {
              var eI;
              let {
                clipping: AI,
                clipSeconds: XI
              } = LI;
              null === (eI = II.runtime()) || void 0 === eI || eI.recorder.setPrefs(AI, XI)
            },
            setReplayViewerOpen(LI) {
              var eI;
              (0, sL.f)(LI) && (null === (eI = II.runtime()) || void 0 === eI || eI.recorder.viewerShown(LI))
            },
            recordFlyingMiddleText(LI) {
              var eI;
              let {
                content: AI,
                Ha: XI,
                angle: aI,
                va: KI
              } = LI;
              null === (eI = II.runtime()) || void 0 === eI || eI.recorder.recordFlyingText(JSON.stringify(AI), XI, aI, KI)
            },
            dragReplayCamera(LI) {
              var eI;
              let {
                dx: AI,
                dy: XI
              } = LI;
              null === (eI = II.freecam()) || void 0 === eI || eI.drag(AI, XI)
            },
            moveReplayFreecam(LI) {
              var eI;
              null === (eI = II.freecam()) || void 0 === eI || eI.move(LI)
            },
            holdReplayFreecamVertical(LI) {
              var eI;
              let {
                action: AI,
                held: XI
              } = LI;
              null === (eI = II.freecam()) || void 0 === eI || eI.holdVertical(AI, XI)
            }
          },
          pI = II => {
            var LI;
            const eI = KI(),
              AI = null !== (LI = null === eI || void 0 === eI ? void 0 : eI.view) && void 0 !== LI ? LI : null;
            le.has(II) ? (II => {
              for (const LI of aI) LI(II)
            })(II) : ne.has(II) ? hI.replayAction(II) : "replayPlayPause" === II ? eI && AI && AI.state !== CI.fd.None && hI.setReplayPlaying(AI.state !== CI.fd.Playing) : "replayChangeCameraMode" === II ? null === eI || void 0 === eI || eI.cycleCameraMode() : "replayExit" === II ? !0 === (null === eI || void 0 === eI ? void 0 : eI.inPlayback) && (0, tL.m)((0, We.f)()) : "replayExportVideo" === II && BI()
          };
        let zI = !1;
        return {
          states: vI,
          events: cI,
          commands: hI,
          lookups: {
            replayCamera() {
              var LI, eI, AI;
              return !0 !== (null === (LI = KI()) || void 0 === LI ? void 0 : LI.isOpen) ? null : null !== (eI = null === (AI = II.cameraView) || void 0 === AI ? void 0 : AI.call(II)) && void 0 !== eI ? eI : null
            },
            leaveGameReloadsPage() {
              var II;
              return !0 === (null === (II = KI()) || void 0 === II ? void 0 : II.inPlayback)
            }
          },
          feed: {
            viewerChanged: () => {
              var II;
              const eI = !0 === (null === (II = KI()) || void 0 === II ? void 0 : II.inPlayback);
              eI !== zI && (zI = eI, yI.i.zy("connectedGameChanged")), LI.fire()
            },
            recorderChanged: AI.fire,
            keyDown: II => {
              var LI;
              switch (II) {
                case "recordGame":
                  return void hI.toggleRecording();
                case "recordClip":
                  return void((0, sL.d)() || hI.saveClip())
              }(0, se.c)() || ("replayViewerOpen" !== II ? II.startsWith("replay") && ((0, sL.d)() || !0 === (null === (LI = KI()) || void 0 === LI ? void 0 : LI.inPlayback)) && pI(II) : JI("toggle"))
            }
          }
        }
      }({
        runtime: XI.o,
        cameraView: () => {
          var II;
          const LI = null === (II = (0, KI.l)()) || void 0 === II ? void 0 : II.renderFrame;
          if (!LI) return null;
          const [eI, AI, XI] = LI.cameraPosition, [aI, SI, fI] = LI.cameraDirection;
          return {
            position: [eI, AI, XI],
            direction: [aI, SI, fI]
          }
        },
        canvas: () => {
          var II, LI, eI;
          return null !== (II = null === (LI = (eI = (0, aI.L)()).canvas) || void 0 === LI ? void 0 : LI.call(eI)) && void 0 !== II ? II : null
        },
        freecam: XI.m
      }),
      mX = {
        states: {
          ...hL,
          ...wL.i,
          ...wX.states,
          ...Ne,
          ...oI
        },
        events: {
          ...pL,
          ...WI,
          ...wL.g,
          ...QI.b,
          ...ke.g,
          ...wX.events,
          ...Ze,
          ...jI.k
        },
        commands: {
          ...ZI,
          ...dL,
          ...lI,
          ...wL.d,
          ...Be,
          ...be,
          ...jI.h,
          ...bL,
          ...wX.commands,
          ...Re,
          ...IL,
          ...XA,
          ...mL
        },
        queries: {
          ...wL.h,
          ...CX
        },
        lookups: {
          ...CL,
          ...qI,
          ...ke.k,
          ...wX.lookups,
          ...NI,
          ...me,
          ...AA,
          ...LL
        }
      };

    function UX() {
      (0, SI.f)(sI.r), (0, XI.q)(wX.feed), (0, QI.e)(), pe(), qe || (qe = !0, (0, sI.n)(xI.p, (II => {
        const LI = (0, rI.c)(xI.p, II);
        (0, rI.b)(LI) && yI.i.zy("showShopFromServer", {
          toggle: LI.gI,
          bI: LI.bI
        }, !0)
      })), (0, sI.n)(dI.Bc.OverShopInfo, (II => {
        const LI = (0, rI.e)(II);
        (0, rI.b)(LI) && yI.i.zy("overShopInfo", LI.info, !0)
      })), (0, sI.n)(dI.Bc.ShowShopTutorial, (() => {
        yI.i.zy("showShopTutorial", null, !0)
      }))), Ee || (Ee = !0, (0, sI.i)((() => {
        var II;
        (0, je.resetLeaveEvents)(), null === (II = xe) || void 0 === II || II(), xe = (0, sI.e)() ? (0, ie.onVisitSessionGameServerConnected)(sI.e) : null, (0, sI.e)() || yI.i.mJ()
      })), (0, sI.n)(dI.Bc.SetCookie, (II => {
        const LI = (0, rI.e)(II),
          eI = (0, tL.d)().gameNameWithVariation;
        (0, rI.b)(LI) && "string" === typeof LI.key && null !== eI && (0, Qe.setCookie)(eI, LI.key, LI.value)
      })), (0, sI.n)(dI.Bc.LeaveValues, (II => {
        const LI = (0, rI.e)(II);
        if ((0, rI.b)(LI) && "string" === typeof LI.leaveEventType) {
          const {
            leaveEventType: II,
            category: eI,
            subCategory: AI,
            value: XI
          } = LI;
          (0, je.updateLeaveValue)({
            leaveEventType: II,
            category: eI,
            subCategory: AI,
            value: XI
          })
        }
      })), (0, sI.n)(dI.Bc.CustomAnalyticsEvent, (II => {
        const LI = (0, rI.e)(II);
        if ((0, rI.b)(LI) && "string" === typeof LI.cat1) {
          const {
            cat1: II,
            cat2: eI,
            cat3: AI,
            value: XI
          } = LI;
          (0, je.logCustomAnalyticsEvent)({
            cat1: II,
            cat2: eI,
            cat3: AI,
            value: XI
          })
        }
      })), (0, sI.n)(dI.Bc.ProgressionEvent, (II => {
        const LI = (0, rI.e)(II);
        if ((0, rI.b)(LI)) {
          const {
            type: II,
            location1: eI,
            location2: AI,
            location3: XI,
            score: aI
          } = LI;
          (0, je.logProgressionEvent)({
            type: II,
            location1: eI,
            location2: AI,
            location3: XI,
            score: aI
          })
        }
      })), (0, sI.n)(dI.Bc.ResourceEvent, (II => {
        const LI = (0, rI.e)(II);
        if ((0, rI.b)(LI)) {
          const {
            type: II,
            resourceType: eI,
            amount: AI,
            category: XI,
            itemName: aI
          } = LI;
          (0, je.logResourceEvent)({
            type: II,
            resourceType: eI,
            amount: AI,
            category: XI,
            itemName: aI
          })
        }
      })), (0, sI.n)(dI.Bc.LeaderboardResponse, (II => {
        const LI = (0, rI.e)(II);
        if ((0, rI.b)(LI)) {
          const {
            category: II,
            timeframe: eI,
            seeTop: AI,
            data: XI
          } = LI;
          yI.i.zy("leaderboardResponse", {
            category: II,
            timeframe: eI,
            seeTop: AI,
            data: XI
          })
        }
      })), (0, sI.n)(xI.v, (II => {
        const LI = (0, rI.c)(xI.v, II);
        "string" === typeof LI && (0, Ve.c)(II.conn, LI)
      })), (0, sI.n)(xI.x, (II => {
        const LI = (0, rI.c)(xI.x, II);
        "string" === typeof LI && console.error(`[logErrorToConsole]: ${LI}`)
      }))), gI(), (0, ke.d)(), PL || (PL = !0, (0, sI.n)(xI.i, (II => {
        const LI = (0, rI.c)(xI.i, II);
        void 0 !== LI && (0, gL.l)(LI)
      }))), Ke(), iL(), XL || (XL = !0, (0, aI.x)(aL)), AI.gameBridge.attach(mX), vX()
    }
  },
  41629: (II, LI, eI) => {
    eI.d(LI, {
      b: () => KI,
      e: () => SI
    });
    var AI = eI(41634);
    let XI = null,
      aI = null;

    function KI() {
      return XI ??= eI.e(85).then((() => eI(44516))).catch((II => {
        throw XI = null, II
      })), XI
    }

    function SI() {
      return aI ??= Promise.all([KI(), (0, AI.g)()]).then((II => {
        let [LI] = II;
        return LI
      }), (II => {
        throw aI = null, II
      })), aI
    }
  },
  41488: (II, LI, eI) => {
    eI.d(LI, {
      c: () => XI
    });
    const AI = {
      wait: function(II) {
        return new Promise((LI => {
          setTimeout(LI, II)
        }))
      },
      stallMs: 2e4
    };
    class XI {
      constructor(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : AI;
        this.url = II, this.options = LI, this.timing = eI, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = II
      }
      ready() {
        if (null === this.fetched) {
          const II = new AbortController;
          this.fetchAbort = II, this.fetched = this.fetchWithRetries(II.signal).then((LI => (this.fetchAbort === II && (this.fetchAbort = null), LI)))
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
      async fetchWithRetries(II) {
        for (let LI = 0;; LI++) {
          const eI = new URL(this.url);
          if (LI > 0 && eI.searchParams.set("cache-bust", `${Date.now()}-${LI}`), await this.fetchWhole(eI, II)) return this.scriptUrl = eI, !0;
          if (LI >= 3 || II.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** LI), II.aborted) return !1
        }
      }
      async fetchWhole(II, LI) {
        const eI = new AbortController;
        let AI;
        const XI = () => {
            clearTimeout(AI), AI = setTimeout((() => {
              eI.abort()
            }), this.timing.stallMs)
          },
          aI = () => {
            eI.abort()
          };
        LI.addEventListener("abort", aI, {
          once: !0
        }), XI();
        try {
          var KI;
          const LI = await fetch(II, {
            signal: eI.signal
          });
          if (!LI.ok) return !1;
          const AI = null === (KI = LI.body) || void 0 === KI ? void 0 : KI.getReader();
          if (!AI) return !1;
          for (;;) {
            const {
              done: II
            } = await AI.read();
            if (II) return !0;
            XI()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(AI), LI.removeEventListener("abort", aI)
        }
      }
    }
  },
  9533: (II, LI, eI) => {
    function AI(II) {
      let LI = aI[II];
      const eI = II.split(" ");
      if (eI.splice(eI.length - 2, 2), eI.length > 0) {
        const II = eI.join(" "),
          AI = XI[II];
        AI && (LI = AI)
      }
      return LI
    }
    eI.d(LI, {
      b: () => aI,
      f: () => AI
    });
    const XI = {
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
      aI = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  42521: (II, LI, eI) => {
    eI.d(LI, {
      c: () => KI,
      g: () => XI,
      j: () => aI,
      k: () => SI,
      o: () => fI
    });
    var AI = eI(757);
    const XI = "Plugin|LobbyPromo|Offer",
      aI = "Plugin|LobbyPromo|Open",
      KI = "Plugin|LobbyPromo|Close",
      SI = "lobbyPromoShown";

    function fI(II) {
      if (null === II || "object" !== typeof II) return null;
      const LI = II.pack;
      return (0, AI.G)(LI) ? {
        pack: LI
      } : null
    }
  },
  9678: (II, LI, eI) => {
    eI.d(LI, {
      e: () => AI
    });
    const AI = {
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
  39216: (II, LI, eI) => {
    eI.d(LI, {
      c: () => AI,
      d: () => XI
    });
    const AI = "bedwarsQuickBuy",
      XI = ["damage", "protection", "generator"]
  },
  7716: (II, LI, eI) => {
    eI.d(LI, {
      e: () => AI
    });
    const AI = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);