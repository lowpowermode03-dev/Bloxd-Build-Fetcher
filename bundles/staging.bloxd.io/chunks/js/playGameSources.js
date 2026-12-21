export const id = 63;
export const ids = [63];
export const modules = {
  43917: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => DE,
      f: () => pE,
      g: () => OE
    });
    const uE = 6e3;

    function OE(EE, mE) {
      return [Math.floor(EE[0] / mE) * mE, Math.floor(EE[1] / mE) * mE, Math.floor(EE[2] / mE) * mE]
    }

    function pE(EE) {
      const mE = (null !== EE && void 0 !== EE ? EE : "").match(/-?\d+(?:\.\d+)?/g);
      return mE && mE.length >= 3 ? [Number(mE[0]), Number(mE[1]), Number(mE[2])] : null
    }

    function lE(EE, mE) {
      return EE === mE ? String(EE) : `${EE}-${mE}`
    }

    function UE(EE, mE, XE, uE) {
      const OE = [];
      let pE = new Map;
      for (let lE = EE[2]; lE < EE[2] + mE; lE++) {
        const UE = new Map;
        let DE = EE[0];
        for (; DE < EE[0] + mE;) {
          const OE = uE(DE, XE, lE);
          let qE = DE;
          for (; qE + 1 < EE[0] + mE && uE(qE + 1, XE, lE) === OE;) qE++;
          if (null !== OE) {
            const EE = `${DE} ${qE} ${OE}`,
              mE = pE.get(EE);
            mE ? (mE.z1 = lE, pE.delete(EE), UE.set(EE, mE)) : UE.set(EE, {
              x0: DE,
              x1: qE,
              z0: lE,
              z1: lE,
              name: OE
            })
          }
          DE = qE + 1
        }
        OE.push(...pE.values()), pE = UE
      }
      return OE.push(...pE.values()), OE.sort(((EE, mE) => EE.z0 - mE.z0 || EE.x0 - mE.x0)).map((EE => `x${lE(EE.x0,EE.x1)} z${lE(EE.z0,EE.z1)} ${EE.name}`))
    }

    function DE(EE, mE, XE, OE) {
      let pE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : uE;
      const DE = [EE[0] + mE - 1, EE[1] + mE - 1, EE[2] + mE - 1],
        qE = null !== OE && OE.every(((mE, XE) => Math.floor(mE) >= EE[XE] && Math.floor(mE) <= DE[XE])),
        CE = [`The chunk from ${EE.join(" ")} to ${DE.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
      null !== OE && CE.push(`The player's feet are at ${OE.map(Math.floor).join(" ")}, ${qE?"in this chunk":"outside this chunk"}.`);
      const IE = [];
      for (let uE = EE[1]; uE <= DE[1]; uE++) {
        const OE = UE(EE, mE, uE, XE).join("; "),
          pE = IE[IE.length - 1];
        (null === pE || void 0 === pE ? void 0 : pE.boxes) === OE ? pE.to = uE : IE.push({
          from: uE,
          to: uE,
          boxes: OE
        })
      }
      const cE = IE.filter((EE => "" !== EE.boxes));
      0 === cE.length && CE.push("It is all air.");
      let LE = CE.join("\n").length;
      for (const uE of cE) {
        const EE = `y${lE(uE.from,uE.to)}: ${uE.boxes}`;
        if (LE += EE.length + 1, LE > pE) {
          CE.push(`Cut short: the layers from y${uE.from} up aren't shown, as there are too many blocks.`);
          break
        }
        CE.push(EE)
      }
      return CE.join("\n")
    }
  },
  12650: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => OE
    });
    var uE = XE(25);

    function OE() {
      return !uE.e.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  42264: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => lE,
      h: () => pE,
      i: () => OE
    });
    const uE = [.25, .5, 1, 2, 4, 8, 16];

    function OE(EE, mE) {
      const XE = uE;
      let OE = XE.indexOf(EE);
      return -1 === OE && (OE = XE.findIndex((mE => mE >= EE)), -1 === OE && (OE = XE.length - 1)), "up" === mE ? XE[Math.min(OE + 1, XE.length - 1)] : XE[Math.max(OE - 1, 0)]
    }

    function pE(EE) {
      return EE <= uE[0]
    }

    function lE(EE) {
      return EE >= uE[uE.length - 1]
    }
  },
  12553: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => UE,
      d: () => pE,
      f: () => lE,
      i: () => DE
    });
    var uE = XE(2656);

    function OE() {
      var EE, mE;
      return null !== (EE = null === (mE = uE.d.get("_spectatorHud")) || void 0 === mE ? void 0 : mE.watchingId) && void 0 !== EE ? EE : null
    }

    function pE() {
      return null !== OE()
    }

    function lE(EE) {
      return function() {
        pE() || EE(...arguments)
      }
    }

    function UE(EE, mE) {
      if (null === EE || void 0 === EE) return !1;
      const XE = OE();
      return null === XE ? mE(EE) : `${EE}` === `${XE}`
    }

    function DE(EE) {
      let mE = OE();
      return uE.d.subscribe("_spectatorHud", (() => {
        const XE = OE();
        XE !== mE && (mE = XE, EE(XE))
      }))
    }
  },
  41255: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => UE,
      f: () => lE
    });
    var uE = XE(6343);
    let OE = null,
      pE = null;

    function lE() {
      return pE ??= XE.e(297).then((() => XE(41107))).then((EE => {
        let {
          ITEM_SPRITES: mE,
          ITEM_SPRITES_WITHOUT_FILE: XE,
          ITEM_FILES_WITHOUT_SPRITE: pE
        } = EE;
        OE = function(EE, mE, XE) {
          const OE = new Set,
            pE = (0, uE.p)(mE);
          let lE = 0;
          for (const [uE, UE] of EE.entries()) uE === pE[lE] ? lE++ : OE.add(UE);
          if ("" !== XE)
            for (const UE of XE.split(uE.m)) OE.add(UE);
          return OE
        }(mE.split(uE.m), XE, pE)
      }), (EE => {
        throw pE = null, EE
      })), pE
    }

    function UE(EE) {
      var mE, XE;
      return null !== (mE = null === (XE = OE) || void 0 === XE ? void 0 : XE.has(EE)) && void 0 !== mE && mE
    }
  },
  7828: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => TE,
      f: () => PE
    });
    var uE = XE(1801),
      OE = XE(33);
    var pE = XE(460);
    var lE = XE(756);
    var UE = XE(4218),
      DE = XE(7832),
      qE = XE(7858),
      CE = XE(7710);
    class IE {
      constructor(EE, mE, XE, uE, OE, pE) {
        this.id = EE, this.type = mE, this.parameters = XE, this.tearDownNotification = uE, this.onDonePromise = OE, this.resolveRequest = pE
      }
    }
    const cE = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class LE {
      constructor(EE, mE, XE, uE, OE, pE) {
        this.id = EE, this.type = mE, this.parameters = XE, this.resolveRequest = uE, this.onDonePromise = OE, this.tearDownNotification = pE, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const lE = PE[mE];
        if (!lE) throw console.error(`No QTE implementation registered for type: ${mE}`), new Error(`No QTE implementation registered for type: ${mE}`);
        this.implementation = new lE(XE, (EE => {
          this.isCompleted = !0, this.resolveRequest(EE)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = OE.n.subscribe("QTEMouseState", (EE => {
          let {
            isDown: mE
          } = EE;
          this.isCompleted || this.implementation.handleMouseInput(mE)
        })), this.stopInputActions = (0, qE.i)((EE => {
          this.isCompleted || !cE.has(EE.action) && !(0, qE.f)(EE) || this.implementation.handleMouseInput(EE.down)
        })), this.tickSub = OE.n.subscribe("noaTick", (EE => {
          if (this.isCompleted) return;
          const mE = EE / 1e3;
          this.implementation.handleTick(mE)
        })), this.stopShellTicks = (0, DE.x)((() => {
          this.isCompleted || this.implementation.handleTick(UE.u / 1e3)
        }))
      }
      cleanup() {
        var EE, mE;
        this.mouseSub && (OE.n.unsubscribe(this.mouseSub), this.mouseSub = null), null === (EE = this.stopInputActions) || void 0 === EE || EE.call(this), this.stopInputActions = null, null === (mE = this.stopShellTicks) || void 0 === mE || mE.call(this), this.stopShellTicks = null, this.tickSub && (OE.n.unsubscribe(this.tickSub), this.tickSub = null)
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
    const ME = new uE.c,
      eE = new Map;
    let AE = null;
    const PE = {
      progressBar: class {
        constructor(EE, mE, XE) {
          var uE, OE, pE, lE;
          this.resolveRequest = mE, this.tearDownNotification = XE, this.progress = 0, this.nu = void 0, this.Vu = void 0, this.Yu = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const UE = EE;
          this.nu = null !== (uE = UE.nu) && void 0 !== uE ? uE : .075, this.Vu = null !== (OE = UE.Vu) && void 0 !== OE ? OE : 1, this.progress = null !== (pE = UE.vu) && void 0 !== pE ? pE : 30, this.Yu = null !== (lE = UE.Yu) && void 0 !== lE && lE, this.parameters = UE
        }
        handleMouseInput(EE) {
          EE && !this.isCompleted && (this.clickCount++, this.progress += this.Vu, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.nu, this.Yu && this.progress <= 0) this.complete(!1);
            else if (this.progress <= 0) this.progress = 0;
          else if (this.progress >= 100) return void this.complete(!0)
        }
        complete(EE) {
          this.isCompleted = !0, this.resolveRequest(EE)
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
        constructor(EE, mE, XE) {
          var uE;
          this.resolveRequest = mE, this.tearDownNotification = XE, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = EE, this.timeWindowMs = null !== (uE = this.parameters.Zu) && void 0 !== uE ? uE : 3e3, this.startTime = Date.now()
        }
        handleMouseInput(EE) {
          if (!EE || this.isCompleted) return;
          Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
        }
        handleTick() {
          if (this.isCompleted) return;
          Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
        }
        complete(EE) {
          this.isCompleted = !0, this.resolveRequest(EE)
        }
        getState() {
          const EE = Date.now() - this.startTime,
            mE = Math.max(0, this.timeWindowMs - EE);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: mE,
              Zu: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(EE, mE, XE) {
          var uE;
          this.resolveRequest = mE, this.tearDownNotification = XE, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const OE = EE;
          this.parameters = {
            ...OE,
            EO: pE.c.clamp(OE.EO, .05, 1)
          }, this.progress = null !== (uE = OE.vu) && void 0 !== uE ? uE : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        handleMouseInput(EE) {
          this.isMouseDown = EE
        }
        handleTick(EE) {
          this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(EE))
        }
        updateMover() {
          this.ticksUntilDirectionChange--, (this.ticksUntilDirectionChange <= 0 || Math.abs(this.moverPosition - this.moverTarget) < .02) && this.pickNewMoverTarget();
          const EE = Math.sign(this.moverTarget - this.moverPosition);
          this.moverPosition += EE * this.parameters.mO * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const EE = pE.c.clamp(1 - .7 * this.parameters.XO, 0, 1.4);
          return Math.floor(60 * EE + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.uO : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = pE.c.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const EE = this.parameters.EO / 2,
            mE = EE,
            XE = 1 - EE;
          this.catchZonePosition <= mE ? (this.catchZonePosition = mE, this.catchZoneVelocity = 0) : this.catchZonePosition >= XE && (this.catchZonePosition = XE, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const EE = this.parameters.EO / 2;
          return this.moverPosition >= this.catchZonePosition - EE && this.moverPosition <= this.catchZonePosition + EE
        }
        updateProgress(EE) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.OO * EE : this.progress -= this.parameters.pO * EE, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.Yu && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
        }
        complete(EE) {
          this.isCompleted = !0, this.resolveRequest(EE)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              catchZonePosition: this.catchZonePosition,
              EO: this.parameters.EO,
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
        constructor(EE, mE, XE) {
          var uE, OE, lE, UE, DE;
          this.resolveRequest = mE, this.tearDownNotification = XE, this.startTime = void 0, this.speed = void 0, this.UO = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const qE = EE;
          this.parameters = {
            ...qE,
            speed: null !== (uE = qE.speed) && void 0 !== uE ? uE : .5,
            UO: pE.c.clamp(qE.UO, .05, 1),
            label: null !== (OE = qE.label) && void 0 !== OE ? OE : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (lE = qE.icon) && void 0 !== lE ? lE : null,
            scale: null !== (UE = qE.scale) && void 0 !== UE ? UE : 1,
            rotation: null !== (DE = qE.rotation) && void 0 !== DE ? DE : 0
          }, this.speed = this.parameters.speed, this.UO = this.parameters.UO, this.startTime = Date.now()
        }
        handleMouseInput(EE) {
          if (EE) {
            this.updateMarkerPosition();
            const EE = Math.abs(this.markerPosition - .5) <= this.UO / 2;
            this.complete(EE)
          }
        }
        handleTick() {
          this.isCompleted || this.updateMarkerPosition()
        }
        updateMarkerPosition() {
          const EE = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
          this.markerPosition = EE <= .5 ? 2 * EE : 2 - 2 * EE
        }
        complete(EE) {
          this.isCompleted = !0, this.resolveRequest(EE)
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
        constructor(EE, mE, XE) {
          this.resolveRequest = mE, this.tearDownNotification = XE, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = EE, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(EE) {
          if (!EE || this.isCompleted) return;
          const mE = this.getOuterCircleProgress();
          if (mE <= this.parameters.IO && mE >= -this.parameters.IO) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.qO) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, lE.H)(this.parameters.cO) && this.misses > this.parameters.cO ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.IO && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.CO
        }
        complete(EE) {
          this.isCompleted = !0, this.resolveRequest(EE)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              outerCircleProgress: this.getOuterCircleProgress(),
              successes: this.successes,
              qO: this.parameters.qO,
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

    function oE() {
      (0, CE.j)(UE.A.Qte, AE ? UE.A.Qte : 0), AE ? OE.n.DI("qteStateUpdated", AE.getState()) : OE.n.DI("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class JE {
      constructor(EE, mE) {
        this.resultPromise = EE, this.tearDownQTE = mE
      }
      static create(EE, mE, XE) {
        const uE = Promise.race([EE, mE]);
        return new JE(uE, XE)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class TE {
      static queueQTE(EE, mE, XE) {
        let uE, OE;
        const pE = new Promise((EE => {
            uE = EE
          })),
          lE = new Promise((EE => {
            OE = () => {
              EE("qteTornDown")
            }
          })),
          UE = Promise.race([pE, lE]).then((() => {})),
          DE = new IE(EE, mE, XE, OE, UE, uE);
        return eE.set(EE, DE), ME.enqueue(DE), AE || this.processNextQTE(), JE.create(pE, lE, OE)
      }
      static async processNextQTE() {
        if (AE || ME.isEmpty()) return void(ME.isEmpty() && AE && (AE = null, oE()));
        const EE = await ME.dequeue();
        if (!eE.has(EE.id)) return void await this.processNextQTE();
        eE.delete(EE.id);
        const mE = new LE(EE.id, EE.type, EE.parameters, EE.resolveRequest, EE.onDonePromise, EE.tearDownNotification);
        AE = mE, oE();
        try {
          await mE.waitUntilDone()
        } catch (XE) {
          console.error("Error while waiting for QTE to resolve:", XE.stack)
        }
        AE === mE && (AE.cleanup(), AE = null, oE()), await this.processNextQTE()
      }
      static cancelQTE(EE) {
        if (AE && AE.id === EE) return AE.tearDown(), AE = null, oE(), void this.processNextQTE();
        const mE = eE.get(EE);
        mE && (eE.delete(EE), mE.tearDownNotification())
      }
      static getCurrentState() {
        return AE ? AE.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        AE && (AE.tearDown(), AE = null), eE.forEach(((EE, mE) => {
          this.cancelQTE(mE)
        })), ME.emptyQueue(), eE.clear(), oE()
      }
    }
  },
  38544: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => ME,
      f: () => LE,
      g: () => CE,
      j: () => IE,
      m: () => DE,
      q: () => qE,
      s: () => UE
    });
    var uE = XE(1726),
      OE = XE(33);
    const pE = {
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

    function lE() {
      return (0, uE.k)("frame")
    }

    function UE(EE, mE) {
      if (!lE()) return mE();
      const XE = performance.now();
      try {
        return mE()
      } finally {
        const mE = performance.now() - XE;
        pE[EE] += mE, pE.maxMs = Math.max(pE.maxMs, mE)
      }
    }

    function DE(EE) {
      lE() && (EE ? pE.modelPageDraws++ : pE.pageDraws++)
    }

    function qE() {
      lE() && pE.workerDraws++
    }

    function CE() {
      lE() && pE.workerAskedMs < 0 && (pE.workerAskedMs = performance.now())
    }

    function IE() {
      lE() && pE.workerStartedMs < 0 && (pE.workerStartedMs = performance.now())
    }
    let cE = null;

    function LE() {
      return cE
    }

    function ME() {
      return {
        ...pE
      }
    }
    OE.n.subscribe("gameJoined", (() => {
      lE() && (pE.maxMs = 0, cE = {
        atJoin: ME(),
        joinedMs: performance.now()
      })
    }))
  },
  43900: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => SE,
      e: () => iE,
      g: () => bE,
      j: () => TE,
      n: () => HE
    });
    var uE = XE(831),
      OE = XE(129);
    const pE = new(XE(41141).c)(new URL(XE.p + XE.u(2), XE.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var lE = XE(1168),
      UE = XE(2998),
      DE = XE(38544);
    const qE = 1e4,
      CE = 3e4;
    let IE = null,
      cE = null,
      LE = null,
      ME = !1,
      eE = 0;
    const AE = new Map;
    let PE = null;
    const oE = new Map,
      JE = new Map;

    function TE(EE) {
      const mE = new Promise(((mE, XE) => {
        const uE = new Image;
        uE.crossOrigin = "anonymous", uE.fetchPriority = "high", uE.onload = () => {
          mE(uE)
        }, uE.onerror = () => {
          XE(new Error(`A block icon's texture did not load: ${EE.slice(0,100)}`))
        }, uE.src = EE
      }));
      return (0, UE.f)(mE)
    }

    function yE(EE) {
      var mE, XE;
      ME || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${EE}`), ME = !0, null === (mE = IE) || void 0 === mE || mE.terminate(), IE = null, cE = null, oE.clear(), JE.clear();
      for (const uE of AE.values()) uE(null);
      AE.clear(), null === (XE = PE) || void 0 === XE || XE()
    }

    function bE() {
      return null !== cE
    }

    function HE() {
      return (0, DE.g)(), LE ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === uE.b.ios_icon_worker_v1 && (0, OE.isWebKit)()) return;
        try {
          IE = await async function() {
            return await pE.ready(), pE.start()
          }()
        } catch (UE) {
          return void yE(`did not start (${String(UE)})`)
        }
        let EE = () => {};
        const mE = new Promise((mE => {
          EE = mE
        }));
        IE.onmessage = mE => {
          let {
            data: XE
          } = mE;
          if ("started" === XE.type) cE = IE, (0, DE.j)(), EE();
          else if ("failed" === XE.type) yE(`failed a draw (${XE.message})`);
          else {
            var uE;
            const EE = AE.get(XE.id);
            EE && ((0, DE.q)(), EE(XE.url), AE.delete(XE.id)), null === (uE = PE) || void 0 === uE || uE()
          }
        }, IE.onerror = mE => {
          mE.preventDefault(), yE(`stopped (${mE.message||"its script did not load or run"})`), EE()
        };
        const XE = `did not start in ${CE/1e3} s`;
        await (0, lE.j)(mE, CE, XE).catch((() => {
          yE(XE)
        }))
      }(), LE
    }

    function hE() {
      if (null !== PE || 0 === AE.size) return;
      const EE = new Promise((EE => {
          PE = EE
        })),
        mE = `did not answer in ${qE/1e3} s`;
      (0, lE.j)(EE, qE, mE).then((() => {
        PE = null, hE()
      }), (() => {
        PE = null, yE(mE)
      }))
    }

    function jE(EE, mE) {
      let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      EE.postMessage(mE, XE)
    }

    function zE(EE, mE, XE, uE) {
      let OE = mE.get(XE);
      return void 0 === OE && (OE = uE().then((async mE => {
        let {
          image: XE,
          request: uE
        } = mE;
        try {
          const mE = await createImageBitmap(XE);
          jE(EE, uE(mE), [mE])
        } catch (OE) {
          yE(`could not take an image (${String(OE)})`)
        }
      })), OE.catch((() => {
        mE.get(XE) === OE && mE.delete(XE)
      })), mE.set(XE, OE)), OE
    }
    async function QE(EE, mE) {
      HE();
      const XE = cE;
      if (null === XE) return null;
      if (await EE(XE), cE !== XE) return null;
      const uE = ++eE;
      return new Promise((EE => {
        AE.set(uE, EE), jE(XE, mE(uE)), hE()
      }))
    }

    function SE(EE, mE, XE) {
      return QE((mE => Promise.all([EE.top, EE.left, EE.right].map((EE => function(EE, mE) {
        return zE(EE, oE, mE, (async () => ({
          image: await TE(mE),
          request: EE => ({
            type: "texture",
            url: mE,
            bitmap: EE
          })
        })))
      }(mE, EE))))), (uE => ({
        type: "draw",
        id: uE,
        ...EE,
        size: mE,
        outlineWidth: XE
      })))
    }

    function iE(EE, mE, XE, uE) {
      return QE((XE => function(EE, mE, XE) {
        return zE(EE, JE, mE, (async () => {
          const {
            texture: EE,
            ...uE
          } = await XE();
          return {
            image: await TE(EE),
            request: EE => ({
              type: "model",
              name: mE,
              bitmap: EE,
              geometry: uE
            })
          }
        }))
      }(XE, EE, mE)), (mE => ({
        type: "drawModel",
        id: mE,
        name: EE,
        size: XE,
        outlineWidth: uE
      })))
    }
  },
  12535: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => OE
    });
    var uE = XE(1588);

    function OE(EE, mE) {
      var XE, OE;
      try {
        const XE = (0, uE.d)();
        if ("function" === typeof XE) {
          const uE = new XE(EE, mE);
          if (uE.type === EE) return uE
        }
      } catch {}
      const pE = document.createEvent("Event");
      return pE.initEvent(EE, null !== (XE = null === mE || void 0 === mE ? void 0 : mE.bubbles) && void 0 !== XE && XE, null !== (OE = null === mE || void 0 === mE ? void 0 : mE.cancelable) && void 0 !== OE && OE), pE
    }
  },
  43872: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      attachPlayGameSources: () => zO,
      playGameSources: () => jO
    });
    var uE = XE(2630),
      OE = XE(42423),
      pE = XE(7832),
      lE = XE(41428),
      UE = XE(43856),
      DE = XE(4260),
      qE = XE(2656);

    function CE(EE) {
      return (0, DE.e)(qE.d.get("_spectatorHud"), EE, qE.d.get(EE))
    }
    var IE = XE(33),
      cE = XE(2669);
    const LE = (0, cE.i)((function() {
        var EE, mE, XE, uE;
        return {
          health: null !== (EE = CE("_health")) && void 0 !== EE ? EE : null,
          maxHealth: null !== (mE = CE("_totalMaxHealth")) && void 0 !== mE ? mE : null,
          shield: null !== (XE = CE("_shield")) && void 0 !== XE ? XE : null,
          maxShield: null !== (uE = CE("maxShield")) && void 0 !== uE ? uE : null
        }
      }), [], (0, cE.f)("_health", "_totalMaxHealth", "_shield", "maxShield", "_spectatorHud")),
      ME = [{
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

    function eE(EE, mE) {
      return ME[(EE ? 2 : 0) + (mE ? 1 : 0)]
    }
    const AE = (0, cE.i)((function() {
      var EE;
      return null !== (EE = CE("_aura")) && void 0 !== EE ? EE : null
    }), [], (0, cE.f)("_aura", "_spectatorHud"));
    const PE = (0, cE.c)("chatRemoved");
    class oE {
      constructor() {
        this.shown = null, this.needed = null, this.neededSince = 0
      }
      update(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const XE = this.shown;
        return EE !== this.needed && (this.needed = EE, this.neededSince = mE, null === EE && (this.shown = null)), this.shown !== this.needed && mE - this.neededSince > 200 && (this.shown = this.needed), this.shown !== XE
      }
    }

    function JE(EE) {
      return [{
        translationKey: `touchKeys:${EE}`
      }]
    }
    const TE = {
      open: JE("open"),
      close: JE("close"),
      milk: JE("milk"),
      shear: JE("shear"),
      tame: JE("tame"),
      feed: JE("feed"),
      ride: JE("ride")
    };
    var yE = XE(7849),
      bE = XE(7843),
      HE = XE(43559),
      hE = XE(43584),
      jE = XE(43876),
      zE = XE(43571);
    (0, zE.o)(yE.Fc.Chat, (EE => {
      if (EE.payloadKind !== bE.xc.Msgpack) return;
      const mE = function(EE) {
        if (null === EE || "object" !== typeof EE || !("content" in EE)) return null;
        const {
          chatMsgId: mE,
          worldCodeLineId: XE,
          content: uE,
          chatterEId: OE,
          chatterObjectsToReplay: pE,
          worldCodeOutput: lE
        } = EE;
        return {
          serverChatMsgId: null !== mE && void 0 !== mE ? mE : void 0,
          worldCodeLineId: null !== XE && void 0 !== XE ? XE : void 0,
          content: uE,
          chatterEId: void 0 === OE || null === OE ? void 0 : String(OE),
          chatterObjectsToReplay: pE,
          worldCodeOutput: null !== lE && void 0 !== lE ? lE : void 0
        }
      }((0, HE.e)(EE.payload));
      null !== mE && IE.n.DI("chat", mE, !0)
    })), (0, zE.o)(yE.Fc.ChatRemoved, (EE => {
      if (EE.payloadKind === bE.xc.Msgpack) {
        const {
          chatMsgId: mE
        } = (0, HE.e)(EE.payload);
        IE.n.DI("chatRemoved", mE, !0)
      }
    }));
    const QE = {
      chatReceived: (SE = function(EE) {
        var mE, XE, uE;
        return {
          id: EE,
          name: null !== (mE = jE.h.getName(EE)) && void 0 !== mE ? mE : null,
          local: (0, hE.d)() === EE,
          profileEffect: null !== (XE = null === (uE = (0, jE.l)(EE)) || void 0 === uE ? void 0 : uE.profileEffect) && void 0 !== XE ? XE : null
        }
      }, {
        watch: EE => (0, IE.q)("chat", (mE => {
          let {
            serverChatMsgId: XE,
            worldCodeLineId: uE,
            content: OE,
            chatterEId: pE,
            chatterObjectsToReplay: lE,
            worldCodeOutput: UE
          } = mE;
          null !== UE && void 0 !== UE && UE.consoleOnly || EE({
            serverChatMsgId: null !== XE && void 0 !== XE ? XE : null,
            worldCodeLineId: null !== uE && void 0 !== uE ? uE : null,
            content: OE,
            author: pE ? SE(pE) : null,
            hiddenFromReplay: !0 === lE
          })
        }))
      }),
      chatRemoved: PE
    };
    var SE;
    const iE = {
      sendChatMessage(EE) {
        var mE, XE;
        let {
          iD: uE,
          channelName: OE
        } = EE;
        return null !== (mE = null === (XE = (0, lE.f)()) || void 0 === XE ? void 0 : XE.clientApi.sendChat(uE, OE)) && void 0 !== mE && mE
      }
    };
    var sE = XE(939),
      RE = XE(43524),
      BE = XE(2595);
    const fE = [0, 0, 0],
      KE = {
        codeBlockClickable(EE) {
          var mE;
          const XE = (0, lE.f)();
          if (null === XE || void 0 === XE || !XE.isSessionLive) return !1;
          const uE = XE.api;
          if (0 !== (RE.s.playerFlags(uE.apiView, 0) & RE.Qd.Crouching)) return !1;
          const OE = uE.queries.directorEntity(uE.localId) >= RE.pb.BYTES ? uE.memoryData(uE.scratch(), RE.pb.BYTES, 8, "the local player's DirectorEntity") : null;
          if (null === OE) return !1;
          for (let pE = 0; pE < 3; pE++) fE[pE] = RE.pb.feet(OE, 0, pE);
          return fE[1] += RE.pb.eyeHeight(OE, 0),
            function(EE, mE, XE) {
              return (0, BE.m)(EE, mE) < XE
            }(fE, EE, null !== (mE = qE.d.get("blockReach")) && void 0 !== mE ? mE : sE.f.sL)
        }
      },
      gE = {
        clickCodeBlock(EE) {
          var mE;
          null === (mE = (0, lE.f)()) || void 0 === mE || mE.clickCodeBlock(EE)
        }
      };
    var WE = XE(43540),
      xE = XE(43883),
      NE = XE(769);
    const FE = ["description", "label"];
    var wE = XE(7828),
      GE = XE(43546),
      vE = XE(43536),
      nE = XE(43553);

    function VE(EE) {
      if (null === EE) return null;
      const mE = [];
      for (const XE of EE) {
        const EE = Object.keys(XE)[0];
        if ("xE" === EE) {
          const {
            str: EE,
            style: uE,
            clickableUrl: OE
          } = XE.xE, pE = Object.keys(EE)[0], lE = EE[pE];
          "string" !== pE && "styledEntityName" !== pE && "styledTranslatedText" !== pE || mE.push({
            str: lE,
            style: uE,
            clickableUrl: OE
          })
        } else mE.push(XE[EE])
      }
      return mE
    }
    const YE = {
      screenPos(EE) {
        var mE, XE;
        return null !== (mE = null === (XE = (0, lE.f)()) || void 0 === XE ? void 0 : XE.renderFrame.projectWorldPosToScreenPos(EE)) && void 0 !== mE ? mE : {
          x: 0,
          y: 0
        }
      }
    };
    let kE = !1;

    function rE() {
      kE || (kE = !0, (0, zE.o)(yE.Fc.ProgressBarUpdate, (EE => {
        const mE = (0, nE.g)(EE);
        (0, nE.b)(mE) && IE.n.DI("progressBarUpdate", mE, !0)
      })), (0, zE.o)(GE.y, (EE => {
        const mE = (0, nE.f)(GE.y, EE);
        mE && IE.n.DI("middleScreenBarInitiate", {
          duration: mE.dE,
          aE: mE.aE,
          horizBarRemOffset: mE.tE
        }, !0)
      })), (0, zE.o)(yE.Fc.RemoveMiddleScreenBar, (() => {
        IE.n.DI("middleScreenBarRemove")
      })), (0, zE.o)(GE.gb, (EE => {
        const mE = (0, nE.f)(GE.gb, EE);
        if (mE) {
          var XE;
          const EE = mE.Mp ? null === (XE = (0, lE.f)()) || void 0 === XE ? void 0 : XE.renderFrame.projectDirectionToScreenPos(mE.Mp) : void 0;
          IE.n.DI("sendHitmarker", {
            Lp: mE.Lp,
            screenPos: EE
          }, !0)
        }
      })), (0, zE.o)(GE.lb, (EE => {
        const mE = (0, nE.f)(GE.lb, EE);
        if (mE) {
          const {
            id: EE,
            position: XE,
            style: uE,
            np: OE,
            Yp: pE
          } = mE;
          IE.n.DI("setDirectionArrow", {
            id: EE,
            position: XE,
            style: uE,
            text: VE(OE),
            Yp: pE
          }, !0)
        }
      })), (0, zE.o)(GE.e, (EE => {
        const mE = (0, nE.f)(GE.e, EE);
        mE && IE.n.DI("clearDirectionArrow", {
          id: mE.id
        }, !0)
      })), (0, zE.o)(GE.q, (EE => {
        const mE = (0, nE.f)(GE.q, EE);
        mE && IE.n.DI("flyingMiddleMessage", {
          content: VE(mE.WE),
          FE: mE.FE,
          wE: mE.wE
        }, !0)
      })), (0, zE.o)(yE.Fc.WorldVariation, (EE => {
        const mE = (0, nE.g)(EE);
        if ("string" === typeof mE) {
          const EE = mE === NE.e ? null : {
            message: `Currently loaded as variation: ${mE}`,
            type: "Warning"
          };
          IE.n.DI("showPermanentBottomMessage", EE, !0)
        }
      })), (0, zE.o)(GE.K, (EE => {
        const mE = (0, nE.f)(GE.K, EE);
        mE && function(EE, mE) {
          const {
            type: XE,
            params: uE
          } = function(EE) {
            const mE = EE.type;
            return {
              type: mE,
              params: EE[mE]
            }
          }(mE), OE = {
            ...uE
          };
          for (const pE of FE) OE[pE] && (OE[pE] = VE(OE[pE]));
          wE.b.queueQTE(EE, XE, OE).getResult().then((mE => {
            var XE;
            "boolean" === typeof mE && (null === (XE = (0, lE.f)()) || void 0 === XE || XE.send(vE.d.QteResponse, {
              qteId: EE,
              qteResponse: mE
            }))
          }))
        }(mE.id, mE.xu)
      })), (0, zE.o)(GE.Z, (EE => {
        const mE = (0, nE.f)(GE.Z, EE);
        "number" === typeof mE && wE.b.cancelQTE(mE)
      })), (0, zE.g)((() => {
        wE.b.reset()
      })), (0, zE.k)((() => {
        wE.b.reset()
      })), (0, zE.o)(yE.Fc.EditItemCraftingRecipes, (EE => {
        const mE = (0, nE.g)(EE);
        (0, nE.b)(mE) && IE.n.DI("craftingRecipesEdited", {
          itemName: mE.craftingRecipeItemName,
          recipesForItem: mE.recipesForItem
        })
      })), (0, zE.o)(GE.W, (EE => {
        const mE = (0, nE.f)(GE.W, EE);
        mE && IE.n.DI("craftingRecipesEdited", {
          itemName: mE.fO,
          recipesForItem: []
        })
      })))
    }
    var ZE = XE(25);
    const dE = [{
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

    function aE(EE) {
      return RE.s.playerFlags(EE.api.apiView, 0)
    }
    const tE = {
        freeCamera: (0, hE.b)((EE => () => {
          const mE = EE.isSessionLive && 0 !== (aE(EE) & RE.Qd.FreeCamMoves),
            XE = EE.freeCameraAllowed() && null === ZE.e.get("scriptedCameraFacing");
          return dE[(XE ? 2 : 0) + (mE ? 1 : 0)]
        }), dE[0], (EE => (0, pE.v)(EE)))
      },
      Em = {
        setFreeCameraMovesFly: EE => {
          var mE;
          null === (mE = (0, lE.f)()) || void 0 === mE || mE.setFreeCameraMovesFly(EE)
        }
      },
      mm = {
        freeCameraPos: () => {
          const EE = (0, lE.f)();
          return null !== EE && void 0 !== EE && EE.isSessionLive && EE.renderFrame.hasView && 0 !== (aE(EE) & RE.Qd.FreeCam) ? EE.renderFrame.cameraPosition : null
        }
      };
    var Xm = XE(2605);
    let um = !1,
      Om = !1;

    function pm() {
      const EE = (0, lE.f)();
      if (null === EE || void 0 === EE || !EE.isSessionLive) return void(um = !1);
      const mE = 0 !== (RE.s.playerFlags(EE.api.apiView, 0) & RE.Qd.FreeCam);
      mE !== um && (um = mE, function(EE) {
        var mE, XE;
        const uE = (0, Xm.l)(null !== (mE = null === (XE = Xm.v.toggleFreeCam) || void 0 === XE ? void 0 : XE[0]) && void 0 !== mE ? mE : null);
        IE.n.DI("showBottomMessage", {
          message: `Free Camera ${EE?"Enabled":"Disabled"}${uE?` - Press ${uE} to toggle`:""}`,
          timeoutLength: 2e3,
          type: "Warning"
        })
      }(mE))
    }
    var lm = XE(460),
      Um = XE(9701);
    var Dm = XE(43887),
      qm = XE(43580);
    const Cm = {
      interactPrompt: null,
      blockText: null,
      neededTool: null
    };
    let Im = "off";

    function cm(EE) {
      var mE;
      return null === EE ? null : {
        label: null !== (mE = (0, Dm.c)(EE, "interactionPrompt")) && void 0 !== mE ? mE : null
      }
    }
    const Lm = new Map([
      [RE.yc.Open, {
        label: TE.open
      }],
      [RE.yc.Close, {
        label: TE.close
      }],
      [RE.yc.Milk, {
        label: TE.milk
      }],
      [RE.yc.Shear, {
        label: TE.shear
      }],
      [RE.yc.Tame, {
        label: TE.tame
      }],
      [RE.yc.Feed, {
        label: TE.feed
      }],
      [RE.yc.Ride, {
        label: TE.ride
      }]
    ]);
    class Mm {
      constructor() {
        this.target = Cm, this.TD = RE.jd, this.optionName = null, this.pickaxe = new oE
      }
      read(EE) {
        var mE;
        const XE = RE.s.targetBlockId(EE.api.apiView, 0);
        XE !== this.TD && (this.TD = XE, this.optionName = XE === RE.jd ? null : `${EE.tables.getMetaInfo(XE).rootName}CrosshairText`);
        const uE = null === this.optionName ? null : null !== (mE = EE.tables.getClientOption(this.optionName)) && void 0 !== mE ? mE : null;
        this.pickaxe.update(function(EE, mE) {
          var XE, uE, OE;
          if (0 === (RE.s.playerFlags(EE.api.apiView, 0) & RE.Qd.Breaking) || mE === RE.jd || 0 === mE) return null;
          const {
            tables: pE
          } = EE;
          if (!0 === pE.getClientOption("creative")) return null;
          const lE = pE.nameOfId(mE),
            UE = null === (XE = EE.items.held()) || void 0 === XE ? void 0 : XE.name,
            DE = null !== (uE = pE.getItemStat(lE, "harvestLevel")) && void 0 !== uE ? uE : 0;
          return (0, lm.ic)({
            blockHarvestType: pE.getDefaultItemStat(lE, "harvestType"),
            blockHarvestLevel: pE.getDefaultItemStat(lE, "harvestLevel"),
            harvestLevel: DE,
            heldToolType: void 0 === UE ? void 0 : pE.getDefaultItemStat(UE, "harvests"),
            heldToolLevel: void 0 === UE ? void 0 : pE.getDefaultItemStat(UE, "level")
          }) && null !== (OE = Um.g[DE]) && void 0 !== OE ? OE : null
        }(EE, XE)), EE.watchPromptPick(Im);
        const OE = "touch" === Im ? function(EE) {
          var mE;
          const XE = EE.interactLabel;
          return XE === RE.yc.Entity ? cm(EE.promptEntity) : XE === RE.yc.TameWith ? {
            label: (uE = EE.tables.nameOfId(EE.interactIcon), [{
              translationKey: "touchKeys:tameWith"
            }, " ", {
              icon: uE
            }])
          } : null !== (mE = Lm.get(XE)) && void 0 !== mE ? mE : null;
          var uE
        }(EE) : cm(EE.promptEntity);
        return this.target = (0, cE.k)(this.target, {
          interactPrompt: OE,
          blockText: uE,
          neededTool: this.pickaxe.shown
        }), this.target
      }
    }
    let em = null;
    const Am = {
        current: () => {
          var EE, mE;
          return null !== (EE = null === (mE = em) || void 0 === mE ? void 0 : mE.target) && void 0 !== EE ? EE : Cm
        },
        watch: EE => {
          let mE = null;
          const XE = (0, hE.e)((XE => {
            const uE = new Mm;
            mE = uE, em = uE;
            let OE = uE.read(XE);
            EE(OE);
            const lE = (0, pE.x)((() => {
              const mE = uE.read(XE);
              mE !== OE && (OE = mE, EE(mE))
            }));
            return () => {
              lE(), XE.watchPromptPick("off")
            }
          }));
          return () => {
            XE(), em === mE && (em = null)
          }
        }
      },
      Pm = new class {
        constructor() {
          let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          this.shown = 0, this.lastReadAt = 0, this.breakingSince = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY, this.settleMs = void 0, this.settleMs = EE
        }
        read(EE, mE, XE) {
          const uE = Math.max(this.lastReadAt, this.lastBreakingAt + 200),
            OE = Math.max(0, this.shown - Math.max(0, EE - uE) / 1500);
          if (mE) {
            EE - this.lastBreakingAt > 200 && (this.breakingSince = EE), this.lastBreakingAt = EE;
            const mE = Math.min(1, Math.max(0, XE));
            this.shown = EE - this.breakingSince < this.settleMs ? Math.min(OE, mE) : mE
          } else this.shown = OE;
          return this.lastReadAt = EE, this.shown
        }
        reset() {
          this.shown = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY
        }
      }(100);
    const om = {
        health: LE,
        aura: AE,
        hotbar: qm.b.states.hotbar,
        heldItemAim: qm.b.states.heldItemAim,
        crouching: (0, hE.b)((EE => function(EE) {
          const mE = () => 0 !== (RE.s.playerFlags(EE.apiView, 0) & RE.Qd.Crouching);
          return {
            current: mE,
            watch(EE) {
              let XE = mE();
              return (0, pE.v)((() => {
                const uE = mE();
                uE !== XE && (XE = uE, EE(uE))
              }))
            }
          }
        }(EE.api).current), !1, (EE => (0, pE.v)(EE))),
        flight: (0, hE.b)((EE => () => function(EE) {
          const mE = RE.s.playerFlags(EE.apiView, 0);
          return eE(0 !== (mE & RE.Qd.CanFly), 0 !== (mE & RE.Qd.Flying))
        }(EE.api)), eE(!1, !1), (EE => (0, pE.v)(EE))),
        gliderBoostFuel: (0, hE.b)((EE => () => RE.s.gliderBoostFuel(EE.api.apiView, 0)), 0, (EE => (0, pE.v)(EE))),
        crosshairTarget: Am
      },
      Jm = {
        hotbarSlotRequested: qm.b.events.hotbarSlotRequested,
        hotbarScrolled: qm.b.events.hotbarScrolled,
        numberKeyPressed: qm.b.events.numberKeyPressed,
        shotDamageToShow: (Tm = EE => !0 === (0, Dm.c)(EE, "showDamageAmounts"), {
          watch: EE => (0, IE.q)("shotPlayer", (mE => {
            let {
              playerId: XE,
              damage: uE,
              wasCrit: OE,
              distance: pE
            } = mE;
            Tm(XE) && EE({
              damage: uE,
              wasCrit: OE,
              distance: pE
            })
          }))
        })
      };
    var Tm;
    const ym = {
        selectHotbarSlot: qm.b.commands.selectHotbarSlot,
        setCrosshairInteractPrompt: EE => {
          Im = EE
        }
      },
      bm = {
        momentumFrac: function() {
          var EE, mE, XE;
          const uE = (0, lE.f)(),
            OE = null === uE || void 0 === uE || null === (EE = uE.items.held()) || void 0 === EE || null === (mE = EE.attributes) || void 0 === mE || null === (XE = mE.customAttributes) || void 0 === XE ? void 0 : XE.enchantments;
          if (null === uE || null === OE || void 0 === OE || !OE.Momentum) return Pm.reset(), 0;
          const pE = uE.api.apiView,
            UE = 0 !== (RE.s.playerFlags(pE, 0) & RE.Qd.Breaking);
          return Pm.read(performance.now(), UE, RE.s.momentumFrac(pE, 0))
        }
      };
    var Hm = XE(43531);
    const hm = {
      lobbyManage(EE) {
        var mE;
        null === (mE = (0, lE.f)()) || void 0 === mE || mE.send(vE.d.LobbyManage, EE)
      }
    };
    var jm = XE(787),
      zm = XE(41715),
      Qm = XE(12650),
      Sm = XE(2200),
      im = XE(4218),
      sm = XE(7858);
    let Rm = !1;

    function Bm(EE) {
      Rm = EE
    }

    function fm() {
      "inGame" !== ZE.e.get("gameState") || (0, Sm.v)() || IE.n.DI("ctrlCrouchWithoutFullscreen")
    }
    let Km = !1;
    const gm = {
        OpenEmoteWheel: () => {
          Bm(!0), Km = !0, queueMicrotask((() => {
            Km && (Km = !1, IE.n.DI("requestEmoteWheelHoldOpen"))
          }))
        },
        ToggleFullCoordinateOverlay: () => {
          IE.n.DI("toggleFullCoordinateOverlay")
        },
        KeyYPressed: () => {
          (0, zm.e)() || IE.n.DI("YKeyPressed")
        },
        KeyXPressed: () => {
          (0, zm.e)() || IE.n.DI("XKeyPressed")
        },
        CtrlCrouch: fm,
        "primary-fire": () => {
          IE.n.DI("mouseState", {
            aq: jm.e.DownFirePrimary,
            isDown: !0
          })
        },
        "alt-fire": () => {
          IE.n.DI("mouseState", {
            aq: jm.e.DownFireSecondary,
            isDown: !0
          })
        },
        TouchHold: () => {
          IE.n.DI("mouseState", {
            aq: jm.e.TouchDownLong,
            isDown: !0
          })
        }
      },
      Wm = {
        OpenEmoteWheel: () => {
          Bm(!1), Km ? (Km = !1, (0, Qm.c)() || IE.n.DI("requestEmoteWheelHoldOpen")) : IE.n.DI("requestEmoteWheelHoldRelease")
        },
        CtrlCrouch: fm,
        "primary-fire": () => {
          IE.n.DI("mouseState", {
            aq: jm.e.UpFirePrimary,
            isDown: !1
          })
        },
        "alt-fire": () => {
          IE.n.DI("mouseState", {
            aq: jm.e.UpFireSecondary,
            isDown: !1
          })
        },
        TouchDig: () => {
          IE.n.DI("mouseState", {
            aq: jm.e.UpFirePrimary,
            isDown: !1
          })
        }
      };
    let xm = !1;

    function Nm() {
      xm || (xm = !0, (0, sm.i)((EE => {
        if ((0, OE.b)()) return;
        const mE = (0, sm.f)(EE) ? "primary-fire" : EE.action;
        var XE;
        if (EE.down) {
          if (0 === (EE.flags & im.e.Synthetic)) {
            var uE;
            null === (uE = gm[mE]) || void 0 === uE || uE.call(gm)
          }
        } else null === (XE = Wm[mE]) || void 0 === XE || XE.call(Wm)
      })))
    }
    var Fm = XE(452),
      wm = XE(1394),
      Gm = XE(129),
      nm = XE(4282),
      Vm = XE(51),
      Ym = XE(43704),
      km = XE(43889),
      rm = XE(1817),
      Zm = XE(4241);
    let dm = !1;
    const am = {
      sendCodeCollab(EE) {
        var mE;
        null === (mE = (0, lE.f)()) || void 0 === mE || mE.send(vE.d.CodeCollab, (0, vE.p)(EE), (0, Zm.i)(EE))
      }
    };
    var tm = XE(4300),
      EX = XE(12535);
    let mX = null,
      XX = !1,
      uX = null;

    function OX() {
      return "inGame" === ZE.e.get("gameState") && !(0, zm.e)()
    }
    const pX = {
        OpenInventory: EE => {
          (0, Sm.O)(EE, "inventory", (0, Hm.l)())
        },
        OpenShop: EE => {
          mX && OX() && (0, Sm.T)(EE, Fm.o.SHOP, !mX.shopIsEmpty(qE.d.get("shopInfo")))
        },
        OpenLobbyLeaderboard: EE => {
          var mE, XE;
          OX() && (0, Sm.W)(EE, (0, tm.c)({
            lobbyLeaderboardInfo: qE.d.get("lobbyLeaderboardInfo"),
            lobbyManage: qE.d.get("lobbyManage")
          }), null !== (mE = null === (XE = mX) || void 0 === XE ? void 0 : XE.getClientGameLeaderboardKey()) && void 0 !== mE ? mE : null)
        },
        OpenTasksAndLeaderboard: EE => {
          var mE;
          const XE = null === (mE = mX) || void 0 === mE ? void 0 : mE.getClientGameMapKey();
          XE ? (0, Sm.Z)(EE, !0, XE) : (0, Sm.O)(EE, "retentionFeatures", !(!qE.d.get("_tasks") && !qE.d.get("_availableLeaderboards")))
        },
        OpenInviteLink: nm.f,
        OpenCodeEditor: EE => {
          OX() && function(EE) {
            const mE = (0, lE.f)(),
              XE = null !== mE && void 0 !== mE && mE.isSessionLive ? mE.api : null,
              uE = XE ? XE.Fy(XE.localId) : null;
            (0, Sm.bb)(EE, null !== uE && (0, Zm.g)((0, rm.d)()), (() => {
              (0, Zm.l)(uE, "key")
            }))
          }(EE)
        },
        HideUi: () => {
          IE.n.DI("showUi", !1)
        }
      },
      lX = {
        HideUi: () => {
          IE.n.DI("showUi", !0)
        }
      };

    function UX() {
      XX || (XX = !0, XE.e(214).then((() => XE(64337))).then((EE => {
        mX = EE
      }), (EE => {
        console.error("[bloxd-wasm-client] the menu keys' checks did not load", EE)
      })), (0, Ym.z)((EE => {
        EE || !(0, Ym.k)() || (0, Gm.isMobile)() || !Vm.f.getItem("disableFullscreen") || (0, Sm.v)() || (wm.f.openEscMenu(), (0, km.j)())
      })), (0, sm.i)((EE => {
        let {
          action: mE,
          down: XE,
          press: uE
        } = EE;
        var pE, lE;
        (0, OE.b)() || (XE ? null === (pE = pX[mE]) || void 0 === pE || pE.call(pX, function(EE) {
          var mE;
          if (0 === EE || (null === (mE = uX) || void 0 === mE ? void 0 : mE.press) !== EE) {
            const mE = {
              press: EE,
              event: (0, EX.c)("inputAction")
            };
            uX = mE, queueMicrotask((() => {
              uX === mE && (uX = null)
            }))
          }
          return uX.event
        }(uE)) : null === (lE = lX[mE]) || void 0 === lE || lE.call(lX))
      })))
    }

    function DX(EE) {
      let {
        taskId: mE,
        progress: XE
      } = EE;
      const uE = qE.d.get("_tasks");
      null !== uE && void 0 !== uE && uE[mE] && qE.d.apply({
        _tasks: {
          ...uE,
          [mE]: {
            ...uE[mE],
            progress: XE
          }
        }
      })
    }
    IE.n.subscribe("clientTaskProgress", (EE => {
      DX(EE)
    }));
    var qX = XE(441),
      CX = XE(146),
      IX = XE(1806),
      cX = XE(2050),
      LX = XE(41697);
    var MX = XE(1850),
      eX = XE(1593);
    const AX = new Map;

    function PX() {
      IE.n.DI("clearUiRequests");
      for (const EE of AX.values()) EE.tearDownNotification();
      AX.clear()
    }
    const oX = {
      completeTask(EE) {
        var mE;
        null === (mE = (0, lE.f)()) || void 0 === mE || mE.send(vE.d.CompleteTask, (0, vE.t)(EE))
      },
      setServerCookie(EE) {
        var mE;
        let {
          key: XE,
          value: uE
        } = EE;
        null === (mE = (0, lE.f)()) || void 0 === mE || mE.send(vE.d.GeneralCookieSet, (0, vE.E)({
          Cl: XE,
          Il: uE
        }))
      },
      achievementRequest(EE) {
        var mE;
        null === (mE = (0, lE.f)()) || void 0 === mE || mE.send(vE.d.AchievementRequest, (0, vE.g)(JSON.stringify(EE)))
      },
      answerUiRequest(EE) {
        var mE;
        let {
          id: XE,
          accepted: uE
        } = EE;
        null === (mE = (0, lE.f)()) || void 0 === mE || mE.send(vE.d.UiRequestResp, (0, vE.hb)({
          fC: XE,
          KC: uE,
          gC: 5
        }))
      },
      chooseRewardedAd(EE) {
        var mE;
        let {
          id: XE,
          accepted: uE
        } = EE;
        null === (mE = (0, lE.f)()) || void 0 === mE || mE.send(vE.d.UiRequestResponded, (0, vE.db)({
          id: XE,
          accepted: uE
        }))
      },
      answerCreatorPurchase(EE) {
        var mE;
        null === (mE = (0, lE.f)()) || void 0 === mE || mE.send(vE.d.CreatorPurchaseAnswer, (0, vE.w)(EE))
      },
      requestLeaderboard(EE) {
        var mE;
        let {
          category: XE,
          timeframe: uE,
          seeTop: OE
        } = EE;
        null === (mE = (0, lE.f)()) || void 0 === mE || mE.send(vE.d.LeaderboardRequest, {
          category: XE,
          timeframe: uE,
          seeTop: OE
        })
      }
    };
    let JX = !1;

    function TX() {
      JX || (JX = !0, (0, zE.o)(GE.l, (EE => {
        const mE = (0, nE.f)(GE.l, EE);
        "string" === typeof mE && Promise.resolve().then((() => XE(5328))).then((EE => {
          let {
            onCosmeticPackGranted: XE
          } = EE;
          XE(mE)
        }))
      })), (0, zE.o)(GE.jb, (EE => {
        const mE = (0, nE.f)(GE.jb, EE);
        "number" === typeof mE && IE.n.DI("serverUpdating", Date.now() + mE, !0)
      })), (0, zE.o)(GE.I, (EE => {
        const mE = (0, nE.f)(GE.I, EE);
        if ((0, nE.b)(mE)) {
          const {
            rE: EE,
            ZE: XE
          } = mE;
          ! function(EE) {
            let {
              rE: mE,
              ZE: XE
            } = EE;
            const uE = null !== mE && void 0 !== mE ? mE : (0, rm.d)().gameNameWithVariation;
            (0, qX.v)(uE) && ((0, LX.n)(), (0, IX.jb)((() => {
              console.log("Received matchmaking order from game server to game", mE), (0, ZE.l)("inGameReplay"), (0, cX.navigatePreserveSearch)((0, CX.c)(uE, null !== XE && void 0 !== XE ? XE : void 0))
            }), "video_start"))
          }({
            rE: "string" === typeof EE ? EE : null,
            ZE: "string" === typeof XE ? XE : null
          })
        }
      })), (0, zE.o)(yE.Fc.NewUiRequest, (EE => {
        const mE = (0, nE.g)(EE);
        (0, nE.b)(mE) && "number" === typeof mE.id && (0, nE.b)(mE.clientParameters) && function(EE, mE) {
          IE.n.DI("newUiRequest", {
            id: EE,
            clientParameters: mE
          }, !0)
        }(mE.id, mE.clientParameters)
      })), (0, zE.o)(GE.bb, (EE => {
        const mE = (0, nE.f)(GE.bb, EE);
        "number" === typeof mE && function(EE) {
          IE.n.DI("removeUiRequest", EE, !0);
          const mE = AX.get(EE);
          mE && (mE.tearDownNotification(), AX.delete(EE))
        }(mE)
      })), (0, zE.k)(PX), (0, zE.o)(yE.Fc.UiRequestPopup, (EE => {
        const mE = (0, nE.g)(EE);
        if ((0, nE.b)(mE) && "number" === typeof mE.id && ("string" === typeof mE.text || (0, nE.b)(mE.text) && "string" === typeof mE.text.translationKey)) {
          const EE = mE.id;
          ! function(EE, mE, XE, OE) {
            const pE = "string" === typeof mE ? {
                translationKey: mE
              } : mE,
              lE = MX.NotificationProvider.showPromptPopup({
                title: pE.translationKey,
                textOpts: {
                  title: (0, eX.h)(pE.params, uE.gameBridge.latest("hiddenPlayerNames"))
                },
                confirmText: "general:yes",
                cancelText: "general:no",
                tone: XE ? "destructive" : "default",
                unlockPointerKey: "uiRequestPopup"
              });
            AX.set(EE, lE), lE.getResult().then((mE => {
              AX.delete(EE), "notificationTornDown" !== mE && OE(mE)
            }))
          }(EE, mE.text, !0 === mE.destructive, (mE => {
            oX.answerUiRequest({
              id: EE,
              accepted: mE
            })
          }))
        }
      })), (0, zE.o)(yE.Fc.TopRightHelper, (EE => {
        const mE = (0, nE.g)(EE);
        void 0 !== mE && IE.n.DI("TopRightHelper", mE, !0)
      })), (0, zE.o)(yE.Fc.TaskProgress, (EE => {
        const mE = (0, nE.g)(EE);
        (0, nE.b)(mE) && "string" === typeof mE.taskId && "number" === typeof mE.progress && DX({
          taskId: mE.taskId,
          progress: mE.progress
        })
      })))
    }
    const yX = sE.f.zL / 2,
      bX = [yX, -yX, -yX, -yX, yX, yX, -yX, yX],
      HX = [0, 0, 0];

    function hX(EE, mE, XE) {
      for (let uE = 0; uE < EE.length; uE += 2)
        if (EE[uE] === mE && EE[uE + 1] === XE) return !0;
      return !1
    }
    const jX = {
      blocksStandingOn: function() {
        const EE = (0, lE.f)();
        if (null === EE) return [];
        const {
          api: mE,
          chunks: XE,
          tables: uE
        } = EE;
        if (!mE.readPosition(mE.localId, HX)) return [];
        const [OE, pE, UE] = HX, DE = Math.ceil(pE) - 1, qE = [], CE = [];
        for (let lE = 0; lE < bX.length; lE += 2) {
          const EE = OE + bX[lE],
            mE = UE + bX[lE + 1];
          if (Number.isInteger(EE) || Number.isInteger(mE)) continue;
          const pE = Math.floor(EE),
            IE = Math.floor(mE);
          if (hX(CE, pE, IE)) continue;
          const cE = XE.TD(pE, DE, IE);
          uE.isSolidBlockId(cE) && (CE.push(pE, IE), qE.push(uE.nameOfId(cE)))
        }
        return qE
      },
      dropAhead: function() {
        const EE = (0, lE.f)();
        return null !== EE && 0 !== (RE.s.playerFlags(EE.api.apiView, 0) & RE.Qd.DropAhead)
      }
    };
    var zX = XE(42264),
      QX = XE(43682),
      SX = XE(39070),
      iX = XE(43589);
    const sX = new Set(["replayLoad", "replaySave", "replaySaveAs", "replayTimelineZoomIn", "replayTimelineZoomOut"]),
      RX = new Set(["replaySkipBack", "replaySkipForward", "replaySpeedUp", "replaySpeedDown", "replayRecordKeyframe"]);

    function BX() {
      const EE = new Set;
      return {
        add: mE => (EE.add(mE), () => {
          EE.delete(mE)
        }),
        fire() {
          for (const mE of EE) mE()
        }
      }
    }
    const fX = Object.freeze([]);

    function KX(EE, mE) {
      let XE, {
        rereads: uE,
        followLocalId: OE
      } = mE;
      const lE = () => (XE = (0, cE.k)(XE, EE()), XE);
      return {
        current: lE,
        watch(EE) {
          const mE = (0, jE.e)((mE => {
            uE(mE) && EE(lE())
          }));
          if (!OE) return mE;
          let XE = (0, hE.d)();
          const UE = (0, pE.x)((() => {
            const mE = (0, hE.d)();
            mE !== XE && (XE = mE, EE(lE()))
          }));
          return () => {
            mE(), UE()
          }
        }
      }
    }
    const gX = {
        players: KX((function() {
          const EE = jE.h.ids(),
            mE = {};
          for (const pE of EE) {
            var XE, uE, OE;
            mE[pE] = {
              name: null !== (XE = jE.h.getName(pE)) && void 0 !== XE ? XE : null,
              ranks: null !== (uE = jE.h.getSetting(pE, "ranks")) && void 0 !== uE ? uE : fX,
              cosmetics: null !== (OE = (0, jE.l)(pE)) && void 0 !== OE ? OE : null
            }
          }
          return {
            ids: EE,
            byId: mE,
            localId: (0, hE.d)()
          }
        }), {
          rereads: EE => "roster" !== EE.kind || EE.members || EE.settings.has("ranks"),
          followLocalId: !0
        }),
        lobbyLeaderboardRows: KX((function() {
          const EE = {};
          for (const OE of jE.h.ids()) {
            var mE, XE, uE;
            EE[OE] = {
              colour: null !== (mE = jE.h.getSetting(OE, "colorInLobbyLeaderboard")) && void 0 !== mE ? mE : null,
              values: null !== (XE = jE.h.getSetting(OE, "lobbyLeaderboardValues")) && void 0 !== XE ? XE : null,
              tags: null !== (uE = jE.h.getSetting(OE, "lobbyLeaderboardTags")) && void 0 !== uE ? uE : null
            }
          }
          return EE
        }), {
          rereads: function(EE) {
            if ("roster" !== EE.kind) return "reset" === EE.kind;
            const {
              members: mE,
              settings: XE
            } = EE;
            return mE || XE.has("colorInLobbyLeaderboard") || XE.has("lobbyLeaderboardValues") || XE.has("lobbyLeaderboardTags")
          },
          followLocalId: !1
        })
      },
      WX = {
        cosmeticsUpdated: {
          watch: EE => (0, jE.e)((mE => {
            if ("cosmetics" !== mE.kind) return;
            const XE = (0, hE.d)();
            EE(mE.updates.map((EE => {
              let {
                nm: mE,
                Vm: uE,
                Ym: OE
              } = EE;
              return {
                local: mE === XE,
                Vm: uE,
                Ym: OE
              }
            })))
          }))
        }
      };
    var xX = XE(5875),
      NX = XE(2391),
      FX = XE(1246),
      wX = XE(43767);
    let GX = !1,
      vX = null;
    var nX = XE(38853),
      VX = XE(42093);
    const YX = {
      setShopOpen(EE) {
        var mE;
        null === (mE = (0, lE.f)()) || void 0 === mE || mE.send(vE.d.ShopMenuChanged, (0, vE._)(EE))
      },
      buyShopItem(EE) {
        var mE;
        let {
          categoryKey: XE,
          itemKey: uE,
          userInput: OE
        } = EE;
        null === (mE = (0, lE.f)()) || void 0 === mE || mE.send(vE.d.ItemBought, {
          categoryKey: XE,
          itemKey: uE,
          shopVersion: qE.d.get("_shopVersion"),
          userInput: OE
        })
      },
      saveBedwarsQuickBuy(EE) {
        var mE;
        let {
          pins: XE
        } = EE;
        null === (mE = (0, lE.f)()) || void 0 === mE || mE.clientApi.sendMessageToServer(nX.d, {
          bedwarsQuickBuyPins: XE
        })
      },
      setLobbyPromoShown(EE) {
        var mE;
        null === (mE = (0, lE.f)()) || void 0 === mE || mE.clientApi.sendMessageToServer(VX.g, {
          shown: EE
        })
      }
    };
    let kX = !1;
    var rX = XE(7710);
    const ZX = im.A.LookFrozen | im.A.ClicksSuppressed;

    function dX(EE, mE) {
      var XE;
      null !== (XE = (0, lE.f)()) && void 0 !== XE && XE.send(EE, mE) || console.warn(`[bloxd-wasm-client] message ${EE} not sent: no live game or the core's command ring is full`)
    }(0, zE.o)(GE.ob, (EE => {
      const mE = (0, nE.f)(GE.ob, EE);
      void 0 !== mE && IE.n.DI("setDiscordReportKey", mE)
    }));
    const aX = {
      ignorePlayer(EE) {
        dX(vE.d.IgnoreUser, (0, vE.I)({
          bC: EE
        }))
      },
      reportPlayer(EE) {
        let {
          playerId: mE,
          chatMsgId: XE,
          contextChatMsgIds: uE,
          policy: OE,
          details: pE
        } = EE;
        dX(vE.d.UserReport, (0, vE.tb)({
          rD: mE,
          ZD: XE,
          policy: OE,
          dD: pE,
          aD: uE
        }))
      },
      reportWorldCodeChat(EE) {
        let {
          chatMsgId: mE,
          policy: XE,
          details: uE
        } = EE;
        dX(vE.d.UserReport, (0, vE.tb)({
          rD: "",
          ZD: mE,
          policy: XE,
          dD: uE,
          aD: []
        }))
      },
      requestDiscordReportKey(EE) {
        dX(vE.d.ReqDiscordReportKey, (0, vE.U)(EE))
      },
      reportLobbyOrGame(EE) {
        let {
          target: mE,
          policy: XE,
          details: uE
        } = EE;
        "customGame" === mE ? dX(vE.d.CustomGameReport, (0, vE.x)({
          policy: XE,
          dD: uE
        })) : dX(vE.d.LobbyReport, (0, vE.M)({
          policy: XE,
          dD: uE
        }))
      },
      updateMyCosmetic(EE) {
        dX(vE.d.UpdateMyCosmetic, (0, vE.rb)(EE))
      },
      holdEmoteWheel(EE) {
        !EE || Rm ? (0, rX.j)(ZX, EE ? ZX : 0) : IE.n.DI("requestEmoteWheelHoldRelease")
      }
    };
    var tX = XE(43894),
      Eu = XE(9704);
    const mu = [0, 0, 0],
      Xu = [0, 0, 0],
      uu = [0, 0, 0],
      Ou = {
        blockAtViewPoint(EE) {
          let {
            x: mE,
            y: XE
          } = EE;
          const uE = (0, lE.f)();
          if (null === uE || void 0 === uE || !uE.renderFrame.hasView) return null;
          const {
            renderFrame: OE,
            clientApi: pE,
            api: UE
          } = uE;
          let DE = 0;
          return function(EE, mE, XE, uE, OE, pE) {
            const lE = [Math.floor(mE[0]), Math.floor(mE[1]), Math.floor(mE[2])],
              UE = [0, 0, 0],
              DE = [1 / 0, 1 / 0, 1 / 0],
              qE = [1 / 0, 1 / 0, 1 / 0];
            for (let cE = 0; cE < 3; cE++) UE[cE] = Math.sign(XE[cE]), 0 !== UE[cE] && (qE[cE] = Math.abs(1 / XE[cE]), DE[cE] = (lE[cE] + (UE[cE] > 0 ? 1 : 0) - mE[cE]) / XE[cE]);
            let CE = 0,
              IE = Math.abs(XE[0]) > Math.abs(XE[1]) ? 0 : 1;
            for (Math.abs(XE[2]) > Math.abs(XE[IE]) && (IE = 2); CE <= uE;) {
              if (EE(lE[0], lE[1], lE[2])) return OE[0] = lE[0], OE[1] = lE[1], OE[2] = lE[2], pE[0] = 0, pE[1] = 0, pE[2] = 0, pE[IE] = -UE[IE], !0;
              IE = DE[0] < DE[1] ? 0 : 1, DE[2] < DE[IE] && (IE = 2), CE = DE[IE], lE[IE] += UE[IE], DE[IE] += qE[IE]
            }
            return !1
          }(((EE, mE, XE) => (DE = pE.getBlockId(EE, mE, XE), 0 !== DE)), OE.cameraPosition, function(EE, mE, XE, uE) {
            const OE = 2 * mE - 1,
              pE = 1 - 2 * XE,
              lE = EE(0) - OE * EE(3),
              UE = EE(4) - OE * EE(7),
              DE = EE(8) - OE * EE(11),
              qE = EE(1) - pE * EE(3),
              CE = EE(5) - pE * EE(7),
              IE = EE(9) - pE * EE(11);
            uE[0] = UE * IE - DE * CE, uE[1] = DE * qE - lE * IE, uE[2] = lE * CE - UE * qE;
            const cE = uE[0] * EE(3) + uE[1] * EE(7) + uE[2] * EE(11) < 0 ? -1 : 1,
              LE = Math.hypot(uE[0], uE[1], uE[2]) * cE;
            return uE[0] /= LE, uE[1] /= LE, uE[2] /= LE, uE
          }((EE => RE.s.viewProj(UE.apiView, 0, EE)), mE, XE, mu), 128, Xu, uu) ? {
            pos: [Xu[0], Xu[1], Xu[2]],
            normal: [uu[0], uu[1], uu[2]],
            name: (0, Eu.d)(DE)
          } : null
        }
      },
      pu = {
        setBlockHighlight(EE) {
          var mE;
          null === (mE = (0, lE.f)()) || void 0 === mE || mE.setBlockHighlight(EE)
        }
      };
    var lu = XE(2642),
      Uu = XE(43900),
      Du = XE(43741),
      qu = XE(43906),
      Cu = XE(2788),
      Iu = XE(962);
    const cu = {
        icon: ".EntireInventoryWrapper .InvenBodyRight .InvenItem .DrawnBlockIcon",
        fallbackRem: 4,
        asked: new Set
      },
      Lu = {
        icon: ".EntireInventoryWrapper .LazyLoadedItemWrapper .InvenItem .DrawnBlockIcon",
        fallbackRem: .9 * cu.fallbackRem,
        asked: new Set
      },
      Mu = 2e3,
      eu = 4;
    let Au = [],
      Pu = !1,
      ou = !1,
      Ju = !1;
    const Tu = new Set,
      yu = [];
    let bu = 0,
      Hu = null;

    function hu() {
      return Pu && (0, Uu.g)()
    }

    function ju() {
      let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uE.gameBridge.latest("inventory");
      if (Ju && !ou) {
        for (const XE of EE.player) {
          var mE;
          if (null !== XE) zu(null !== (mE = XE.icon) && void 0 !== mE ? mE : XE.name, cu)
        }
        for (const EE of [...RE.J, ...Au]) zu(EE, Lu);
        Su()
      }
    }

    function zu(EE, mE) {
      mE.asked.has(EE) || Tu.has(EE) || ("model" === uE.gameBridge.lookup("itemIcon", EE).kind ? (mE.asked.add(EE), yu.push({
        name: EE,
        slot: mE
      })) : Tu.add(EE))
    }

    function Qu(EE) {
      Au = EE, ju()
    }

    function Su() {
      !Ju || ou || null !== Hu || 0 === yu.length || bu >= eu || (Hu = (0, Iu.g)((() => {
        Hu = null;
        const EE = yu.shift();
        void 0 !== EE && Ju && (bu++, async function(EE, mE) {
          var XE, OE;
          if (await (0, Uu.n)(), !Ju) return void mE.asked.delete(EE);
          if (!(0, Uu.g)()) return void(ou = !0);
          const pE = window.devicePixelRatio,
            lE = null !== (XE = null === (OE = document.querySelector(mE.icon)) || void 0 === OE ? void 0 : OE.getBoundingClientRect().width) && void 0 !== XE ? XE : 0,
            UE = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
            DE = Math.round((lE > 0 ? lE : mE.fallbackRem * UE) * pE);
          try {
            await uE.gameBridge.query("blockIcon", {
              name: EE,
              size: DE,
              lineWidth: (0, Cu.b)(pE)
            }) || mE.asked.delete(EE)
          } catch {
            mE.asked.delete(EE)
          }
        }(EE.name, EE.slot).finally((() => {
          bu--, Su()
        })), Su())
      }), {
        timeoutMs: Mu
      }))
    }
    var iu = XE(9696),
      su = XE(7889);
    const Ru = "particle-",
      Bu = new Set(su.e);

    function fu(EE) {
      return Bu.has(EE)
    }
    var Ku = XE(43914),
      gu = XE(6334),
      Wu = XE(6343);
    let xu = null,
      Nu = null;

    function Fu(EE) {
      const mE = EE.startsWith(Wu.g),
        [XE, uE = XE, OE = XE] = (mE ? EE.slice(Wu.g.length) : EE).split(Wu.d);
      return {
        top: XE,
        left: uE,
        right: OE,
        half: mE
      }
    }

    function wu(EE) {
      const mE = null === xu ? void 0 : (0, gu.c)(EE),
        XE = void 0 === mE ? 0 : xu.codes[mE];
      return 0 === XE ? void 0 : xu.pool[XE - 1]
    }
    var Gu = XE(6328);
    let vu = null,
      nu = null;
    let Vu = null,
      Yu = null;

    function ku(EE) {
      var mE, XE;
      return null !== (mE = null === (XE = Yu) || void 0 === XE ? void 0 : XE.drawnBlockModelIconUrl(EE)) && void 0 !== mE ? mE : null
    }
    var ru = XE(41223),
      Zu = XE(41249);
    const du = "item:";
    let au = null,
      tu = null,
      EO = null,
      mO = null,
      XO = !1,
      uO = !1;

    function OO() {
      return uO || (uO = !0, (Vu ??= XE.e(3).then((() => XE(64370))).then((EE => (Yu = EE, !0)), (EE => (console.warn("Block model icons failed to load, so model blocks show their flat sprite", EE), !1))), Vu).then((EE => {
        EE && (0, lu.d)()
      }))), EO ??= Promise.all([(0, Gu.d)(), (Nu ??= XE.e(0).then((() => XE(64356))).then((EE => {
        let {
          BLOCK_FACE_RUNS: mE,
          BLOCK_FACES: XE,
          MAX_FACE_ITEM_ID: uE
        } = EE;
        xu = {
          codes: (0, Wu.r)(mE, uE + 1),
          pool: XE.split(Wu.m).map(Fu)
        }
      }), (EE => {
        throw Nu = null, EE
      })), Nu), (0, Zu.g)(), XE.e(281).then((() => XE(38848)))]).then((EE => {
        let [, , mE, XE] = EE;
        mE.followBundledTextures(), au = mE, tu = XE, (0, lu.d)()
      }), (EE => {
        EO = null, console.warn("[bloxd-wasm-client] the item icon tables did not load, so item icons stay blank", EE)
      })), EO
    }

    function pO(EE) {
      var mE, XE;
      return null !== (mE = null === (XE = (0, ru.h)()) || void 0 === XE ? void 0 : XE.textureUrl(EE)) && void 0 !== mE ? mE : au.itemSpriteUrl(EE)
    }

    function lO(EE) {
      var mE, XE;
      return null !== (mE = null === (XE = (0, ru.h)()) || void 0 === XE ? void 0 : XE.textureUrl(EE)) && void 0 !== mE ? mE : au.blockTextureUrl(EE)
    }

    function UO(EE) {
      var mE;
      return null !== (mE = (0, Gu.c)(EE)) && void 0 !== mE ? mE : EE
    }

    function DO(EE) {
      const mE = (0, ru.h)();
      return null !== mE && (null !== mE.textureUrl(UO(EE)) || function(EE) {
        var mE, XE;
        return null !== (mE = null === (XE = Yu) || void 0 === XE ? void 0 : XE.blockModelIconModels(EE)) && void 0 !== mE ? mE : [EE]
      }(EE).some((EE => null !== mE.modelUrl(EE))))
    }

    function qO(EE, mE) {
      var XE, uE, OE;
      return null !== (XE = null !== (uE = null !== (OE = lO(EE)) && void 0 !== OE ? OE : null === mE || void 0 === mE ? void 0 : mE.rotated[EE]) && void 0 !== uE ? uE : null === mE || void 0 === mE ? void 0 : mE.animated[EE]) && void 0 !== XE ? XE : au.notFoundUrl()
    }

    function CO(EE) {
      return void 0 !== (0, gu.c)(EE) ? EE : /^[1-9][0-9]*$/.test(EE) ? (0, gu.d)(Number(EE)) : void 0
    }

    function IO(EE) {
      var mE;
      if (EE.startsWith(du)) {
        var XE;
        const mE = (0, Gu.c)(EE.slice(5));
        return null !== (XE = void 0 === mE ? null : pO(mE)) && void 0 !== XE ? XE : au.notFoundUrl()
      }
      return null !== (mE = au.particleUrl(EE)) && void 0 !== mE ? mE : au.notFoundUrl()
    }

    function cO(EE, mE) {
      return "StairsBlock" === EE ? EE : mE ? "SlabBlock" : "CubeBlock"
    }
    const LO = {
        async blockIcon(EE) {
          var mE;
          let {
            name: uE,
            size: OE,
            lineWidth: pE
          } = EE;
          await OO();
          const lE = null !== (mE = CO(uE)) && void 0 !== mE ? mE : uE,
            UE = function(EE, mE, XE) {
              return null !== Yu && Yu.hasBlockModelIcon(EE) ? Yu.getBlockModelIconUrl(EE, mE, XE) : null
            }(lE, OE, pE);
          if (null !== UE) return UE;
          const DE = wu(lE),
            qE = (0, gu.c)(lE),
            CE = void 0 === qE || null === tu ? void 0 : tu.itemTypeNameOf(qE);
          if (null === au || void 0 === DE) return "";
          const IE = [DE.top, DE.left, DE.right].some((EE => null === lO(EE))),
            cE = IE ? await (mO ??= XE.e(9).then((() => XE(39106))).then((EE => (XO && (XO = !1, (0, lu.d)()), {
              rotated: EE.rotatedBlockTextures,
              animated: EE.animatedBlockTextures
            })), (EE => (mO = null, XO = !0, console.warn("[bloxd-wasm-client] the built block atlas did not load, so some block icons stay blank", EE), null))), mO) : null;
          if (IE && null === cE) return "";
          const LE = {
              top: qO(DE.top, cE),
              left: qO(DE.left, cE),
              right: qO(DE.right, cE),
              itemType: cO(CE, DE.half)
            },
            ME = (0, ru.g)(),
            eE = 0 === ME ? lE : `${lE}#${ME}`;
          return (await (vu ??= XE.e(1).then((() => XE(64362))).then((EE => (nu = EE, EE)), (EE => {
            throw vu = null, EE
          })), vu)).drawBlockIconUrl(eE, OE, pE, (() => LE))
        }
      },
      MO = {
        itemIcon: function(EE) {
          var mE, XE, OE, pE;
          if (null === au) return OO(), uE.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(EE);
          if (fu(EE)) return {
            kind: "icon",
            url: null !== (XE = null !== (OE = null === (pE = (0, ru.h)()) || void 0 === pE ? void 0 : pE.textureUrl(EE)) && void 0 !== OE ? OE : au.ingameIconUrl(EE)) && void 0 !== XE ? XE : au.notFoundUrl()
          };
          if (EE.startsWith(Ru)) return {
            kind: "icon",
            url: IO(EE.slice(9))
          };
          if (0 === (0, gu.g)()) return (0, Ku.c)(), uE.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(EE);
          const lE = null !== (mE = CO(EE)) && void 0 !== mE ? mE : EE,
            UE = (0, gu.c)(lE),
            DE = void 0 === UE ? void 0 : tu.itemTypeNameOf(UE);
          if (void 0 !== wu(lE)) return {
            kind: "drawnBlock"
          };
          const qE = function(EE) {
            var mE;
            return null !== (mE = pO(UO(EE))) && void 0 !== mE ? mE : au.notFoundUrl()
          }(lE);
          if (function(EE) {
              return null !== Yu && Yu.hasBlockModelIcon(EE)
            }(lE) && !DO(lE)) return {
            kind: "model",
            url: qE,
            drawn: ku(lE)
          };
          if ("Gun" === DE) return {
            kind: "gun",
            url: qE
          };
          if (void 0 !== UE && "GrayscaleArmour" === tu.itemTypeOf(UE) || Object.hasOwn(iu.d, lE)) {
            var CE;
            const mE = null !== (CE = (0, iu.f)(EE)) && void 0 !== CE ? CE : (0, iu.f)(lE);
            if (mE) return {
              kind: "item",
              url: qE,
              tint: mE
            }
          }
          return {
            kind: "item",
            url: qE
          }
        },
        hasIcon: function(EE) {
          return void 0 !== CO(EE) || fu(EE) || EE.startsWith(Ru)
        },
        isItemName: function(EE) {
          return void 0 !== CO(EE)
        }
      };

    function eO() {
      (0, uE.installPageSources)({
        commands: {
          ...uE.DEFAULT_CLIENT_PAGE_SOURCES.commands,
          setChunkAddDistance: Du.l,
          prewarmCreativeIcons: Qu
        },
        queries: LO,
        lookups: {
          ...uE.DEFAULT_CLIENT_PAGE_SOURCES.lookups,
          ...MO,
          DH: Du.e,
          drawCallStats: qu.k,
          iconsDrawAhead: hu
        }
      }), (0, lu.d)(), OO(), (0, Gm.isWebKit)() || (0, Uu.n)(), Pu || (Pu = !0, IE.n.subscribe("gameJoined", (() => {
        var EE;
        Ju = !1, null === (EE = Hu) || void 0 === EE || EE(), Hu = null;
        for (const {
            name: mE,
            slot: XE
          }
          of yu.splice(0)) XE.asked.delete(mE)
      })), IE.n.subscribe("gamePlayable", (() => {
        Ju = !0, ju()
      })), uE.gameBridge.subscribe("inventory", ju), uE.gameBridge.subscribe("itemIconsVersion", (() => {
        Tu.clear(), ju()
      })))
    }
    var AO = XE(743),
      PO = XE(43917);

    function oO(EE) {
      return EE.map(Math.floor).join(" ")
    }

    function JO(EE) {
      return null === EE.amount || 1 === EE.amount ? EE.name : `${EE.amount} ${EE.name}`
    }
    var TO = XE(43592);

    function yO(EE) {
      var mE, XE, uE;
      if (!EE) return TO.g;
      const OE = EE.playerFeet();
      if (!OE) return "The player isn't in the world yet, so nothing in it can be seen.";
      const {
        slots: pE,
        heldSlot: lE
      } = EE.inventory();
      return function(EE) {
        const mE = [];
        null !== EE.game && mE.push(`Game: ${EE.game}.`);
        const XE = null === EE.health ? "" : `, health ${Math.round(EE.health)}${null===EE.maxHealth?"":` of ${Math.round(EE.maxHealth)}`}`;
        mE.push(`The player (the creator) stands at ${oO(EE.position)}${XE}, ${EE.creative?"in":"not in"} creative mode.`);
        const uE = EE.slots[EE.heldSlot];
        mE.push(uE ? `Holding (slot ${EE.heldSlot}): ${JO(uE)}.` : `Holding nothing (slot ${EE.heldSlot} is empty).`);
        const OE = EE.slots.flatMap(((EE, mE) => EE ? [`slot ${mE}: ${JO(EE)}`] : []));
        mE.push(OE.length > 0 ? `Inventory: ${OE.join(", ")}.` : "Inventory: empty.");
        const pE = mE => Math.hypot(mE.position[0] - EE.position[0], mE.position[1] - EE.position[1], mE.position[2] - EE.position[2]),
          lE = [...EE.nearby].sort(((EE, mE) => pE(EE) - pE(mE)));
        if (0 === lE.length) mE.push("No other players or mobs are near enough to see.");
        else {
          mE.push("Near them, nearest first:");
          for (const EE of lE.slice(0, 20)) {
            const XE = "player" === EE.kind ? `player "${EE.name||"?"}"` : EE.name && EE.name !== EE.kind ? `${EE.kind} "${EE.name}"` : EE.kind,
              uE = Math.round(pE(EE));
            mE.push(`- ${XE} at ${oO(EE.position)}, ${uE} block${1===uE?"":"s"} away`)
          }
          lE.length > 20 && mE.push(`- and ${lE.length-20} more further away`)
        }
        return EE.droppedItems > 0 && mE.push(`${EE.droppedItems} dropped item${1===EE.droppedItems?" is":"s are"} on the ground nearby.`), mE.join("\n")
      }({
        game: null !== (mE = (0, rm.d)().gameNameWithVariation) && void 0 !== mE ? mE : null,
        position: OE,
        health: null !== (XE = qE.d.get("_health")) && void 0 !== XE ? XE : null,
        maxHealth: null !== (uE = qE.d.get("_totalMaxHealth")) && void 0 !== uE ? uE : null,
        creative: !0 === qE.d.get("creative"),
        heldSlot: lE,
        slots: pE,
        nearby: EE.nearby(),
        droppedItems: EE.droppedItems()
      })
    }

    function bO(EE) {
      if (null === EE || void 0 === EE || !EE.isCoreRunning) return null;
      const {
        api: mE,
        chunks: XE,
        items: uE,
        tables: OE
      } = EE;
      return {
        playerFeet() {
          const EE = mE.Fy(mE.localId);
          return null !== EE && void 0 !== EE && EE.every(Number.isFinite) ? EE : null
        },
        chunkBlocks: EE => XE.isLoaded(EE[0], EE[1], EE[2]) ? (EE, mE, uE) => XE.TD(EE, mE, uE) : null,
        blockName: EE => OE.nameOfId(EE),
        inventory: () => ({
          slots: uE.playerItems().map((EE => EE ? {
            name: EE.name,
            amount: EE.amount
          } : null)),
          heldSlot: uE.selectedSlot
        }),
        nearby() {
          const XE = [];
          for (let OE = 0; OE < mE.idStr.length; OE++) {
            var uE;
            const pE = mE.idStr[OE],
              lE = mE.serverIds[OE],
              UE = mE.kinds[OE];
            if (null === pE || mE.isLocal(lE) || UE >>> RE.d !== RE.o.Lifeform) continue;
            const DE = mE.Fy(lE),
              qE = AO.g[UE & RE.e];
            DE && void 0 !== qE && XE.push({
              kind: "Player" === qE ? "player" : qE,
              name: null !== (uE = EE.clientApi.getEntityName(pE)) && void 0 !== uE ? uE : null,
              position: DE
            })
          }
          return XE
        },
        droppedItems() {
          let EE = 0;
          for (let XE = 0; XE < mE.idStr.length; XE++) null !== mE.idStr[XE] && mE.kinds[XE] >>> RE.d === RE.o.Item && EE++;
          return EE
        }
      }
    }
    const HO = {
        worldCodeAiChunk: EE => Promise.resolve(function(EE, mE) {
          if (!EE) return TO.c;
          const XE = EE.playerFeet();
          if (!XE) return "The player isn't in the world yet, so no blocks can be seen.";
          const uE = sE.f.hI,
            OE = (0, PO.g)(null !== mE && void 0 !== mE ? mE : XE, uE),
            pE = EE.chunkBlocks(OE);
          return pE ? (0, PO.e)(OE, uE, ((mE, XE, uE) => {
            const OE = pE(mE, XE, uE);
            return 0 === OE ? null : EE.blockName(OE).split("|")[0]
          }), XE) : `The chunk from ${OE.join(" ")} isn't loaded: only chunks near the player are. The player's feet are at ${XE.map(Math.floor).join(" ")}.`
        }(bO((0, lE.f)()), EE)),
        worldCodeAiGameState: () => Promise.resolve(yO(bO((0, lE.f)())))
      },
      hO = function(EE) {
        const mE = BX(),
          uE = BX(),
          OE = new Set,
          pE = new Set,
          lE = () => {
            var mE, XE;
            return null !== (mE = null === (XE = EE.runtime()) || void 0 === XE ? void 0 : XE.currentViewer) && void 0 !== mE ? mE : null
          };
        let UE = null,
          DE = null;
        const qE = (EE, mE) => ({
            current: EE,
            watch(XE) {
              let uE = EE();
              return mE.add((() => {
                const mE = EE();
                mE !== uE && (uE = mE, XE(mE))
              }))
            }
          }),
          CE = EE => ({
            watch: mE => (EE.add(mE), () => {
              EE.delete(mE)
            })
          }),
          LE = EE => {
            const mE = lE(),
              XE = null === mE || void 0 === mE ? void 0 : mE.view;
            mE && XE && mE.seek(Math.max(0, Math.min(XE.totalTicks - 1, XE.KI + EE * bE.Nd)))
          },
          ME = {
            replay: qE((() => {
              var EE;
              const mE = lE(),
                XE = null !== (EE = null === mE || void 0 === mE ? void 0 : mE.view) && void 0 !== EE ? EE : null;
              return null === mE || null === XE || XE.state === bE.Ad.None ? (UE = null, null) : (UE = (0, cE.k)(UE, {
                id: mE.id,
                KI: XE.KI,
                totalTicks: XE.totalTicks,
                Lc: bE.Nd,
                playing: XE.state === bE.Ad.Playing,
                speed: XE.speed,
                cameraMode: XE.cameraMode,
                freecam: "freecam" === XE.cameraMode
              }), UE)
            }), mE),
            replayEdits: qE((() => {
              var EE;
              const mE = lE(),
                XE = null !== (EE = null === mE || void 0 === mE ? void 0 : mE.view) && void 0 !== EE ? EE : null;
              return null === mE || null === XE || XE.state === bE.Ad.None ? (DE = null, null) : (DE = (0, cE.k)(DE, {
                cameraKeyframes: [...mE.keyframes],
                playbackMark: XE.mark,
                fileName: mE.fileName,
                unsavedChanges: mE.unsavedChanges,
                suggestSaveAs: mE.suggestSaveAs
              }), DE)
            }), mE),
            replayRecorder: qE((() => {
              var mE, XE;
              return null !== (mE = null === (XE = EE.runtime()) || void 0 === XE ? void 0 : XE.recorder.current) && void 0 !== mE ? mE : iX.e.states.replayRecorder.current()
            }), uE),
            replayVideoExporting: {
              current: QX.b,
              watch: EE => (0, IE.q)("replayViewer|videoExportChanged", (() => {
                EE((0, QX.b)())
              }))
            }
          },
          eE = {
            replayUiActionRequested: CE(pE),
            replayViewerRequested: CE(OE)
          },
          AE = EE => {
            for (const mE of OE) mE(EE)
          },
          PE = () => {
            var uE;
            !0 === (null === (uE = lE()) || void 0 === uE ? void 0 : uE.isOpen) && Promise.all([XE.e(131), XE.e(92)]).then((() => XE(64346))).then((XE => {
              let {
                startWasmReplayVideoExport: uE
              } = XE;
              return uE({
                viewer: lE,
                canvas: () => {
                  var mE, XE;
                  return null !== (mE = null === (XE = EE.canvas) || void 0 === XE ? void 0 : XE.call(EE)) && void 0 !== mE ? mE : null
                },
                watchViewer: mE.add,
                requestViewer: AE
              })
            }), (EE => {
              console.error("Couldn't load the video export", EE), MX.NotificationProvider.showAlertPopup({
                title: "Video export failed",
                subtitle: "Check your connection, then try again."
              })
            })).catch((EE => {
              console.error("The video export failed", EE)
            }))
          },
          oE = {
            replayAction(EE) {
              if ((0, QX.b)()) return;
              const mE = lE();
              switch (EE) {
                case "replaySkipBack":
                  LE(-1);
                  break;
                case "replaySkipForward":
                  LE(1);
                  break;
                case "replaySpeedUp":
                case "replaySpeedDown":
                  null !== mE && void 0 !== mE && mE.view && mE.setSpeed((0, zX.i)(mE.view.speed, "replaySpeedUp" === EE ? "up" : "down"));
                  break;
                case "replayRecordKeyframe":
                  null === mE || void 0 === mE || mE.addKeyframe()
              }
            },
            setReplayPlaying(EE) {
              var mE, XE;
              (0, QX.b)() || (EE ? null === (mE = lE()) || void 0 === mE || mE.play() : null === (XE = lE()) || void 0 === XE || XE.pause())
            },
            seekReplay(EE) {
              var mE;
              let {
                KI: XE,
                ignorePlaybackMark: uE
              } = EE;
              null === (mE = lE()) || void 0 === mE || mE.seek(XE, null !== uE && void 0 !== uE && uE)
            },
            setReplayCameraMode(EE) {
              var mE;
              null === (mE = lE()) || void 0 === mE || mE.setCameraMode(EE)
            },
            syncReplayCameraMode() {},
            setReplayCameraKeyframe(EE) {
              var mE;
              null === (mE = lE()) || void 0 === mE || mE.setKeyframe(EE)
            },
            moveReplayCameraKeyframe(EE) {
              var mE;
              let {
                from: XE,
                to: uE
              } = EE;
              null === (mE = lE()) || void 0 === mE || mE.moveKeyframe(XE, uE)
            },
            deleteReplayCameraKeyframes(EE) {
              var mE;
              let {
                start: XE,
                end: uE
              } = EE;
              null === (mE = lE()) || void 0 === mE || mE.deleteKeyframes(XE, uE)
            },
            setReplayPlaybackMark(EE) {
              var mE;
              null === (mE = lE()) || void 0 === mE || mE.setMark(EE)
            },
            cropReplay(EE) {
              var mE, XE;
              let {
                start: uE,
                end: OE
              } = EE;
              return !(0, QX.b)() && (null !== (mE = null === (XE = lE()) || void 0 === XE ? void 0 : XE.crop(uE, OE)) && void 0 !== mE && mE)
            },
            holdReplayForShaderPackFailure(EE) {
              const mE = lE();
              mE && (mE.holdForShaderPackFailure(), function(EE) {
                Promise.resolve().then((() => XE(5726))).then((mE => {
                  let {
                    shaderPackPage: XE
                  } = mE;
                  XE.block(EE)
                })).catch((EE => {
                  console.warn("[bloxd-wasm-client] the shader pack could not be blocked", EE)
                }))
              }(EE))
            },
            exportReplayVideo() {
              PE()
            },
            toggleRecording() {
              var mE;
              null === (mE = EE.runtime()) || void 0 === mE || mE.recorder.toggleRecording()
            },
            saveClip() {
              var mE;
              null === (mE = EE.runtime()) || void 0 === mE || mE.recorder.saveClip()
            },
            setRecorderPrefs(mE) {
              var XE;
              let {
                clipping: uE,
                clipSeconds: OE
              } = mE;
              null === (XE = EE.runtime()) || void 0 === XE || XE.recorder.setPrefs(uE, OE)
            },
            setReplayViewerOpen(mE) {
              var XE;
              (0, zm.f)(mE) && (null === (XE = EE.runtime()) || void 0 === XE || XE.recorder.viewerShown(mE))
            },
            recordFlyingMiddleText(mE) {
              var XE;
              let {
                content: uE,
                FE: OE,
                angle: pE,
                wE: lE
              } = mE;
              null === (XE = EE.runtime()) || void 0 === XE || XE.recorder.recordFlyingText(JSON.stringify(uE), OE, pE, lE)
            },
            dragReplayCamera(mE) {
              var XE;
              let {
                dx: uE,
                dy: OE
              } = mE;
              null === (XE = EE.freecam()) || void 0 === XE || XE.drag(uE, OE)
            },
            moveReplayFreecam(mE) {
              var XE;
              null === (XE = EE.freecam()) || void 0 === XE || XE.move(mE)
            },
            holdReplayFreecamVertical(mE) {
              var XE;
              let {
                action: uE,
                held: OE
              } = mE;
              null === (XE = EE.freecam()) || void 0 === XE || XE.holdVertical(uE, OE)
            }
          },
          JE = EE => {
            var mE;
            const XE = lE(),
              uE = null !== (mE = null === XE || void 0 === XE ? void 0 : XE.view) && void 0 !== mE ? mE : null;
            sX.has(EE) ? (EE => {
              for (const mE of pE) mE(EE)
            })(EE) : RX.has(EE) ? oE.replayAction(EE) : "replayPlayPause" === EE ? XE && uE && uE.state !== bE.Ad.None && oE.setReplayPlaying(uE.state !== bE.Ad.Playing) : "replayChangeCameraMode" === EE ? null === XE || void 0 === XE || XE.cycleCameraMode() : "replayExit" === EE ? !0 === (null === XE || void 0 === XE ? void 0 : XE.inPlayback) && (0, rm.m)((0, SX.g)()) : "replayExportVideo" === EE && PE()
          };
        let TE = !1;
        return {
          states: ME,
          events: eE,
          commands: oE,
          lookups: {
            replayCamera() {
              var mE, XE, uE;
              return !0 !== (null === (mE = lE()) || void 0 === mE ? void 0 : mE.isOpen) ? null : null !== (XE = null === (uE = EE.cameraView) || void 0 === uE ? void 0 : uE.call(EE)) && void 0 !== XE ? XE : null
            },
            leaveGameReloadsPage() {
              var EE;
              return !0 === (null === (EE = lE()) || void 0 === EE ? void 0 : EE.inPlayback)
            }
          },
          feed: {
            viewerChanged: () => {
              var EE;
              const XE = !0 === (null === (EE = lE()) || void 0 === EE ? void 0 : EE.inPlayback);
              XE !== TE && (TE = XE, IE.n.DI("connectedGameChanged")), mE.fire()
            },
            recorderChanged: uE.fire,
            keyDown: EE => {
              var mE;
              switch (EE) {
                case "recordGame":
                  return void oE.toggleRecording();
                case "recordClip":
                  return void((0, zm.e)() || oE.saveClip())
              }(0, QX.b)() || ("replayViewerOpen" !== EE ? EE.startsWith("replay") && ((0, zm.e)() || !0 === (null === (mE = lE()) || void 0 === mE ? void 0 : mE.inPlayback)) && JE(EE) : AE("toggle"))
            }
          }
        }
      }({
        runtime: OE.m,
        cameraView: () => {
          var EE;
          const mE = null === (EE = (0, lE.f)()) || void 0 === EE ? void 0 : EE.renderFrame;
          if (!mE) return null;
          const [XE, uE, OE] = mE.cameraPosition, [pE, UE, DE] = mE.cameraDirection;
          return {
            position: [XE, uE, OE],
            direction: [pE, UE, DE]
          }
        },
        canvas: () => {
          var EE, mE, XE;
          return null !== (EE = null === (mE = (XE = (0, pE.H)()).canvas) || void 0 === mE ? void 0 : mE.call(XE)) && void 0 !== EE ? EE : null
        },
        freecam: OE.i
      }),
      jO = {
        states: {
          ...om,
          ...Hm.j,
          ...hO.states,
          ...gX,
          ...tE
        },
        events: {
          ...Jm,
          ...QE,
          ...Hm.c,
          ...xE.c,
          ...tX.k,
          ...hO.events,
          ...WX,
          ...WE.g
        },
        commands: {
          ...gE,
          ...ym,
          ...iE,
          ...Hm.b,
          ...oX,
          ...aX,
          ...WE.d,
          ...am,
          ...hO.commands,
          ...YX,
          ...Em,
          ...pu,
          ...hm
        },
        queries: {
          ...Hm.f,
          ...HO
        },
        lookups: {
          ...bm,
          ...YE,
          ...tX.m,
          ...hO.lookups,
          ...KE,
          ...jX,
          ...Ou,
          ...mm
        }
      };

    function zO() {
      (0, UE.e)(zE.q), (0, OE.n)(hO.feed), (0, xE.e)(), TX(), kX || (kX = !0, (0, zE.o)(GE.t, (EE => {
        const mE = (0, nE.f)(GE.t, EE);
        (0, nE.b)(mE) && IE.n.DI("showShopFromServer", {
          toggle: mE.kp,
          rp: mE.rp
        }, !0)
      })), (0, zE.o)(yE.Fc.OverShopInfo, (EE => {
        const mE = (0, nE.g)(EE);
        (0, nE.b)(mE) && IE.n.DI("overShopInfo", mE.info, !0)
      })), (0, zE.o)(yE.Fc.ShowShopTutorial, (() => {
        IE.n.DI("showShopTutorial", null, !0)
      }))), GX || (GX = !0, (0, zE.g)((() => {
        var EE;
        (0, xX.resetLeaveEvents)(), null === (EE = vX) || void 0 === EE || EE(), vX = (0, zE.d)() ? (0, FX.onVisitSessionGameServerConnected)(zE.d) : null, (0, zE.d)() || IE.n.RP()
      })), (0, zE.o)(yE.Fc.SetCookie, (EE => {
        const mE = (0, nE.g)(EE),
          XE = (0, rm.d)().gameNameWithVariation;
        (0, nE.b)(mE) && "string" === typeof mE.key && null !== XE && (0, NX.setCookie)(XE, mE.key, mE.value)
      })), (0, zE.o)(yE.Fc.LeaveValues, (EE => {
        const mE = (0, nE.g)(EE);
        if ((0, nE.b)(mE) && "string" === typeof mE.leaveEventType) {
          const {
            leaveEventType: EE,
            category: XE,
            subCategory: uE,
            value: OE
          } = mE;
          (0, xX.updateLeaveValue)({
            leaveEventType: EE,
            category: XE,
            subCategory: uE,
            value: OE
          })
        }
      })), (0, zE.o)(yE.Fc.CustomAnalyticsEvent, (EE => {
        const mE = (0, nE.g)(EE);
        if ((0, nE.b)(mE) && "string" === typeof mE.cat1) {
          const {
            cat1: EE,
            cat2: XE,
            cat3: uE,
            value: OE
          } = mE;
          (0, xX.logCustomAnalyticsEvent)({
            cat1: EE,
            cat2: XE,
            cat3: uE,
            value: OE
          })
        }
      })), (0, zE.o)(yE.Fc.ProgressionEvent, (EE => {
        const mE = (0, nE.g)(EE);
        if ((0, nE.b)(mE)) {
          const {
            type: EE,
            location1: XE,
            location2: uE,
            location3: OE,
            score: pE
          } = mE;
          (0, xX.logProgressionEvent)({
            type: EE,
            location1: XE,
            location2: uE,
            location3: OE,
            score: pE
          })
        }
      })), (0, zE.o)(yE.Fc.ResourceEvent, (EE => {
        const mE = (0, nE.g)(EE);
        if ((0, nE.b)(mE)) {
          const {
            type: EE,
            resourceType: XE,
            amount: uE,
            category: OE,
            itemName: pE
          } = mE;
          (0, xX.logResourceEvent)({
            type: EE,
            resourceType: XE,
            amount: uE,
            category: OE,
            itemName: pE
          })
        }
      })), (0, zE.o)(yE.Fc.LeaderboardResponse, (EE => {
        const mE = (0, nE.g)(EE);
        if ((0, nE.b)(mE)) {
          const {
            category: EE,
            timeframe: XE,
            seeTop: uE,
            data: OE
          } = mE;
          IE.n.DI("leaderboardResponse", {
            category: EE,
            timeframe: XE,
            seeTop: uE,
            data: OE
          })
        }
      })), (0, zE.o)(GE.z, (EE => {
        const mE = (0, nE.f)(GE.z, EE);
        "string" === typeof mE && (0, wX.b)(EE.conn, mE)
      })), (0, zE.o)(GE.D, (EE => {
        const mE = (0, nE.f)(GE.D, EE);
        "string" === typeof mE && console.error(`[logErrorToConsole]: ${mE}`)
      }))), rE(), (0, tX.d)(), dm || (dm = !0, (0, zE.o)(GE.h, (EE => {
        const mE = (0, nE.f)(GE.h, EE);
        void 0 !== mE && (0, Zm.n)(mE)
      }))), UX(), Nm(), Om || (Om = !0, (0, pE.v)(pm)), uE.gameBridge.attach(jO), eO()
    }
  },
  41249: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => lE,
      g: () => UE
    });
    var uE = XE(41255);
    let OE = null,
      pE = null;

    function lE() {
      return OE ??= XE.e(85).then((() => XE(44127))).catch((EE => {
        throw OE = null, EE
      })), OE
    }

    function UE() {
      return pE ??= Promise.all([lE(), (0, uE.f)()]).then((EE => {
        let [mE] = EE;
        return mE
      }), (EE => {
        throw pE = null, EE
      })), pE
    }
  },
  41141: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => OE
    });
    const uE = {
      wait: function(EE) {
        return new Promise((mE => {
          setTimeout(mE, EE)
        }))
      },
      stallMs: 2e4
    };
    class OE {
      constructor(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : uE;
        this.url = EE, this.options = mE, this.timing = XE, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = EE
      }
      ready() {
        if (null === this.fetched) {
          const EE = new AbortController;
          this.fetchAbort = EE, this.fetched = this.fetchWithRetries(EE.signal).then((mE => (this.fetchAbort === EE && (this.fetchAbort = null), mE)))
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
      async fetchWithRetries(EE) {
        for (let mE = 0;; mE++) {
          const XE = new URL(this.url);
          if (mE > 0 && XE.searchParams.set("cache-bust", `${Date.now()}-${mE}`), await this.fetchWhole(XE, EE)) return this.scriptUrl = XE, !0;
          if (mE >= 3 || EE.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** mE), EE.aborted) return !1
        }
      }
      async fetchWhole(EE, mE) {
        const XE = new AbortController;
        let uE;
        const OE = () => {
            clearTimeout(uE), uE = setTimeout((() => {
              XE.abort()
            }), this.timing.stallMs)
          },
          pE = () => {
            XE.abort()
          };
        mE.addEventListener("abort", pE, {
          once: !0
        }), OE();
        try {
          var lE;
          const mE = await fetch(EE, {
            signal: XE.signal
          });
          if (!mE.ok) return !1;
          const uE = null === (lE = mE.body) || void 0 === lE ? void 0 : lE.getReader();
          if (!uE) return !1;
          for (;;) {
            const {
              done: EE
            } = await uE.read();
            if (EE) return !0;
            OE()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(uE), mE.removeEventListener("abort", pE)
        }
      }
    }
  },
  9696: (EE, mE, XE) => {
    function uE(EE) {
      let mE = pE[EE];
      const XE = EE.split(" ");
      if (XE.splice(XE.length - 2, 2), XE.length > 0) {
        const EE = XE.join(" "),
          uE = OE[EE];
        uE && (mE = uE)
      }
      return mE
    }
    XE.d(mE, {
      d: () => pE,
      f: () => uE
    });
    const OE = {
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
      pE = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  42093: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => lE,
      c: () => OE,
      f: () => pE,
      g: () => UE,
      k: () => DE
    });
    var uE = XE(787);
    const OE = "Plugin|LobbyPromo|Offer",
      pE = "Plugin|LobbyPromo|Open",
      lE = "Plugin|LobbyPromo|Close",
      UE = "lobbyPromoShown";

    function DE(EE) {
      if (null === EE || "object" !== typeof EE) return null;
      const mE = EE.pack;
      return (0, uE.H)(mE) ? {
        pack: mE
      } : null
    }
  },
  9835: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => uE
    });
    const uE = {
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
  38853: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => uE,
      g: () => OE
    });
    const uE = "bedwarsQuickBuy",
      OE = ["damage", "protection", "generator"]
  },
  7889: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => uE
    });
    const uE = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);