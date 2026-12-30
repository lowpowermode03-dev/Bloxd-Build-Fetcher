export const id = 65;
export const ids = [65];
export const modules = {
  45178: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Pm,
      e: () => Am,
      h: () => xm
    });
    const dm = 6e3;

    function xm(mm, Hm) {
      return [Math.floor(mm[0] / Hm) * Hm, Math.floor(mm[1] / Hm) * Hm, Math.floor(mm[2] / Hm) * Hm]
    }

    function Am(mm) {
      const Hm = (null !== mm && void 0 !== mm ? mm : "").match(/-?\d+(?:\.\d+)?/g);
      return Hm && Hm.length >= 3 ? [Number(Hm[0]), Number(Hm[1]), Number(Hm[2])] : null
    }

    function Dm(mm, Hm) {
      return mm === Hm ? String(mm) : `${mm}-${Hm}`
    }

    function Bm(mm, Hm, Um, dm) {
      const xm = [];
      let Am = new Map;
      for (let Dm = mm[2]; Dm < mm[2] + Hm; Dm++) {
        const Bm = new Map;
        let Pm = mm[0];
        for (; Pm < mm[0] + Hm;) {
          const xm = dm(Pm, Um, Dm);
          let Lm = Pm;
          for (; Lm + 1 < mm[0] + Hm && dm(Lm + 1, Um, Dm) === xm;) Lm++;
          if (null !== xm) {
            const mm = `${Pm} ${Lm} ${xm}`,
              Hm = Am.get(mm);
            Hm ? (Hm.z1 = Dm, Am.delete(mm), Bm.set(mm, Hm)) : Bm.set(mm, {
              x0: Pm,
              x1: Lm,
              z0: Dm,
              z1: Dm,
              name: xm
            })
          }
          Pm = Lm + 1
        }
        xm.push(...Am.values()), Am = Bm
      }
      return xm.push(...Am.values()), xm.sort(((mm, Hm) => mm.z0 - Hm.z0 || mm.x0 - Hm.x0)).map((mm => `x${Dm(mm.x0,mm.x1)} z${Dm(mm.z0,mm.z1)} ${mm.name}`))
    }

    function Pm(mm, Hm, Um, xm) {
      let Am = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : dm;
      const Pm = [mm[0] + Hm - 1, mm[1] + Hm - 1, mm[2] + Hm - 1],
        Lm = null !== xm && xm.every(((Hm, Um) => Math.floor(Hm) >= mm[Um] && Math.floor(Hm) <= Pm[Um])),
        Fm = [`The chunk from ${mm.join(" ")} to ${Pm.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
      null !== xm && Fm.push(`The player's feet are at ${xm.map(Math.floor).join(" ")}, ${Lm?"in this chunk":"outside this chunk"}.`);
      const hm = [];
      for (let dm = mm[1]; dm <= Pm[1]; dm++) {
        const xm = Bm(mm, Hm, dm, Um).join("; "),
          Am = hm[hm.length - 1];
        (null === Am || void 0 === Am ? void 0 : Am.boxes) === xm ? Am.to = dm : hm.push({
          from: dm,
          to: dm,
          boxes: xm
        })
      }
      const bm = hm.filter((mm => "" !== mm.boxes));
      0 === bm.length && Fm.push("It is all air.");
      let am = Fm.join("\n").length;
      for (const dm of bm) {
        const mm = `y${Dm(dm.from,dm.to)}: ${dm.boxes}`;
        if (am += mm.length + 1, am > Am) {
          Fm.push(`Cut short: the layers from y${dm.from} up aren't shown, as there are too many blocks.`);
          break
        }
        Fm.push(mm)
      }
      return Fm.join("\n")
    }
  },
  13670: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => xm
    });
    var dm = Um(14);

    function xm() {
      return !dm.d.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  43442: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Dm,
      i: () => Am,
      k: () => xm
    });
    const dm = [.25, .5, 1, 2, 4, 8, 16];

    function xm(mm, Hm) {
      const Um = dm;
      let xm = Um.indexOf(mm);
      return -1 === xm && (xm = Um.findIndex((Hm => Hm >= mm)), -1 === xm && (xm = Um.length - 1)), "up" === Hm ? Um[Math.min(xm + 1, Um.length - 1)] : Um[Math.max(xm - 1, 0)]
    }

    function Am(mm) {
      return mm <= dm[0]
    }

    function Dm(mm) {
      return mm >= dm[dm.length - 1]
    }
  },
  13597: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Bm,
      h: () => Fm,
      k: () => Dm,
      n: () => Pm,
      o: () => Lm,
      r: () => hm
    });
    var dm = Um(17),
      xm = Um(2727);

    function Am() {
      var mm, Hm;
      return null !== (mm = null === (Hm = xm.c.get("_spectatorHud")) || void 0 === Hm ? void 0 : Hm.watchingId) && void 0 !== mm ? mm : null
    }

    function Dm() {
      return null !== Am()
    }

    function Bm() {
      var mm;
      return null !== (null !== (mm = xm.c.get("_spectatorHud")) && void 0 !== mm ? mm : null)
    }

    function Pm(mm) {
      return function() {
        Dm() || mm(...arguments)
      }
    }

    function Lm(mm) {
      const Hm = Pm(mm),
        Um = [(0, dm.p)("yourAttackHit", Hm), (0, dm.p)("damagedByOtherPlayer", Hm), (0, dm.p)("localGunHitmarker", mm)];
      return () => {
        for (const mm of Um) mm()
      }
    }

    function Fm(mm, Hm) {
      if (null === mm || void 0 === mm) return !1;
      const Um = Am();
      return null === Um ? Hm(mm) : `${mm}` === `${Um}`
    }

    function hm(mm) {
      let Hm = Am();
      return xm.c.subscribe("_spectatorHud", (() => {
        const Um = Am();
        Um !== Hm && (Hm = Um, mm(Um))
      }))
    }
  },
  42515: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Bm,
      f: () => Dm
    });
    var dm = Um(6904);
    let xm = null,
      Am = null;

    function Dm() {
      return Am ??= Um.e(309).then((() => Um(42346))).then((mm => {
        let {
          ITEM_SPRITES: Hm,
          ITEM_SPRITES_WITHOUT_FILE: Um,
          ITEM_FILES_WITHOUT_SPRITE: Am
        } = mm;
        xm = function(mm, Hm, Um) {
          const xm = new Set,
            Am = (0, dm.x)(Hm);
          let Dm = 0;
          for (const [dm, Bm] of mm.entries()) dm === Am[Dm] ? Dm++ : xm.add(Bm);
          if ("" !== Um)
            for (const Bm of Um.split(dm.q)) xm.add(Bm);
          return xm
        }(Hm.split(dm.q), Um, Am)
      }), (mm => {
        throw Am = null, mm
      })), Am
    }

    function Bm(mm) {
      var Hm, Um;
      return null !== (Hm = null === (Um = xm) || void 0 === Um ? void 0 : Um.has(mm)) && void 0 !== Hm && Hm
    }
  },
  8550: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => pm,
      g: () => Im
    });
    var dm = Um(1731),
      xm = Um(17);
    var Am = Um(151);
    var Dm = Um(469);
    var Bm = Um(4938),
      Pm = Um(8555),
      Lm = Um(8582),
      Fm = Um(8343);
    class hm {
      constructor(mm, Hm, Um, dm, xm, Am) {
        this.id = mm, this.type = Hm, this.parameters = Um, this.tearDownNotification = dm, this.onDonePromise = xm, this.resolveRequest = Am
      }
    }
    const bm = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class am {
      constructor(mm, Hm, Um, dm, xm, Am) {
        this.id = mm, this.type = Hm, this.parameters = Um, this.resolveRequest = dm, this.onDonePromise = xm, this.tearDownNotification = Am, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const Dm = Im[Hm];
        if (!Dm) throw console.error(`No QTE implementation registered for type: ${Hm}`), new Error(`No QTE implementation registered for type: ${Hm}`);
        this.implementation = new Dm(Um, (mm => {
          this.isCompleted = !0, this.resolveRequest(mm)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = xm.l.subscribe("QTEMouseState", (mm => {
          let {
            isDown: Hm
          } = mm;
          this.isCompleted || this.implementation.handleMouseInput(Hm)
        })), this.stopInputActions = (0, Lm.f)((mm => {
          this.isCompleted || !bm.has(mm.action) && !(0, Lm.e)(mm) || this.implementation.handleMouseInput(mm.down)
        })), this.tickSub = xm.l.subscribe("noaTick", (mm => {
          if (this.isCompleted) return;
          const Hm = mm / 1e3;
          this.implementation.handleTick(Hm)
        })), this.stopShellTicks = (0, Pm.z)((() => {
          this.isCompleted || this.implementation.handleTick(Bm.s / 1e3)
        }))
      }
      cleanup() {
        var mm, Hm;
        this.mouseSub && (xm.l.unsubscribe(this.mouseSub), this.mouseSub = null), null === (mm = this.stopInputActions) || void 0 === mm || mm.call(this), this.stopInputActions = null, null === (Hm = this.stopShellTicks) || void 0 === Hm || Hm.call(this), this.stopShellTicks = null, this.tickSub && (xm.l.unsubscribe(this.tickSub), this.tickSub = null)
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
    const km = new dm.e,
      Rm = new Map;
    let lm = null;
    const Im = {
      progressBar: class {
        constructor(mm, Hm, Um) {
          var dm, xm, Am, Dm;
          this.resolveRequest = Hm, this.tearDownNotification = Um, this.progress = 0, this.jx = void 0, this.Zx = void 0, this.Cx = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const Bm = mm;
          this.jx = null !== (dm = Bm.jx) && void 0 !== dm ? dm : .075, this.Zx = null !== (xm = Bm.Zx) && void 0 !== xm ? xm : 1, this.progress = null !== (Am = Bm.Xx) && void 0 !== Am ? Am : 30, this.Cx = null !== (Dm = Bm.Cx) && void 0 !== Dm && Dm, this.parameters = Bm
        }
        handleMouseInput(mm) {
          mm && !this.isCompleted && (this.clickCount++, this.progress += this.Zx, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.jx, this.Cx && this.progress <= 0) this.complete(!1);
            else if (this.progress <= 0) this.progress = 0;
          else if (this.progress >= 100) return void this.complete(!0)
        }
        complete(mm) {
          this.isCompleted = !0, this.resolveRequest(mm)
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
        constructor(mm, Hm, Um) {
          var dm;
          this.resolveRequest = Hm, this.tearDownNotification = Um, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = mm, this.timeWindowMs = null !== (dm = this.parameters.zx) && void 0 !== dm ? dm : 3e3, this.startTime = Date.now()
        }
        handleMouseInput(mm) {
          if (!mm || this.isCompleted) return;
          Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
        }
        handleTick() {
          if (this.isCompleted) return;
          Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
        }
        complete(mm) {
          this.isCompleted = !0, this.resolveRequest(mm)
        }
        getState() {
          const mm = Date.now() - this.startTime,
            Hm = Math.max(0, this.timeWindowMs - mm);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: Hm,
              zx: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(mm, Hm, Um) {
          var dm;
          this.resolveRequest = Hm, this.tearDownNotification = Um, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const xm = mm;
          this.parameters = {
            ...xm,
            Sx: Am.d.clamp(xm.Sx, .05, 1)
          }, this.progress = null !== (dm = xm.Xx) && void 0 !== dm ? dm : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        handleMouseInput(mm) {
          this.isMouseDown = mm
        }
        handleTick(mm) {
          this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(mm))
        }
        updateMover() {
          this.ticksUntilDirectionChange--, (this.ticksUntilDirectionChange <= 0 || Math.abs(this.moverPosition - this.moverTarget) < .02) && this.pickNewMoverTarget();
          const mm = Math.sign(this.moverTarget - this.moverPosition);
          this.moverPosition += mm * this.parameters.gx * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const mm = Am.d.clamp(1 - .7 * this.parameters.yx, 0, 1.4);
          return Math.floor(60 * mm + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.Ex : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = Am.d.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const mm = this.parameters.Sx / 2,
            Hm = mm,
            Um = 1 - mm;
          this.catchZonePosition <= Hm ? (this.catchZonePosition = Hm, this.catchZoneVelocity = 0) : this.catchZonePosition >= Um && (this.catchZonePosition = Um, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const mm = this.parameters.Sx / 2;
          return this.moverPosition >= this.catchZonePosition - mm && this.moverPosition <= this.catchZonePosition + mm
        }
        updateProgress(mm) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.Vx * mm : this.progress -= this.parameters.Wx * mm, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.Cx && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
        }
        complete(mm) {
          this.isCompleted = !0, this.resolveRequest(mm)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              catchZonePosition: this.catchZonePosition,
              Sx: this.parameters.Sx,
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
        constructor(mm, Hm, Um) {
          var dm, xm, Dm, Bm, Pm;
          this.resolveRequest = Hm, this.tearDownNotification = Um, this.startTime = void 0, this.speed = void 0, this.Gx = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const Lm = mm;
          this.parameters = {
            ...Lm,
            speed: null !== (dm = Lm.speed) && void 0 !== dm ? dm : .5,
            Gx: Am.d.clamp(Lm.Gx, .05, 1),
            label: null !== (xm = Lm.label) && void 0 !== xm ? xm : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (Dm = Lm.icon) && void 0 !== Dm ? Dm : null,
            scale: null !== (Bm = Lm.scale) && void 0 !== Bm ? Bm : 1,
            rotation: null !== (Pm = Lm.rotation) && void 0 !== Pm ? Pm : 0
          }, this.speed = this.parameters.speed, this.Gx = this.parameters.Gx, this.startTime = Date.now()
        }
        handleMouseInput(mm) {
          if (mm) {
            this.updateMarkerPosition();
            const mm = Math.abs(this.markerPosition - .5) <= this.Gx / 2;
            this.complete(mm)
          }
        }
        handleTick() {
          this.isCompleted || this.updateMarkerPosition()
        }
        updateMarkerPosition() {
          const mm = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
          this.markerPosition = mm <= .5 ? 2 * mm : 2 - 2 * mm
        }
        complete(mm) {
          this.isCompleted = !0, this.resolveRequest(mm)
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
        constructor(mm, Hm, Um) {
          this.resolveRequest = Hm, this.tearDownNotification = Um, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = mm, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(mm) {
          if (!mm || this.isCompleted) return;
          const Hm = this.getOuterCircleProgress();
          if (Hm <= this.parameters.mA && Hm >= -this.parameters.mA) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.Yx) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, Dm.L)(this.parameters.HA) && this.misses > this.parameters.HA ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.mA && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.ix
        }
        complete(mm) {
          this.isCompleted = !0, this.resolveRequest(mm)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              outerCircleProgress: this.getOuterCircleProgress(),
              successes: this.successes,
              Yx: this.parameters.Yx,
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

    function Nm() {
      (0, Fm.j)(Bm.z.Qte, lm ? Bm.z.Qte : 0), lm ? xm.l.Oh("qteStateUpdated", lm.getState()) : xm.l.Oh("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class sm {
      constructor(mm, Hm) {
        this.resultPromise = mm, this.tearDownQTE = Hm
      }
      static create(mm, Hm, Um) {
        const dm = Promise.race([mm, Hm]);
        return new sm(dm, Um)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class pm {
      static queueQTE(mm, Hm, Um) {
        let dm, xm;
        const Am = new Promise((mm => {
            dm = mm
          })),
          Dm = new Promise((mm => {
            xm = () => {
              mm("qteTornDown")
            }
          })),
          Bm = Promise.race([Am, Dm]).then((() => {})),
          Pm = new hm(mm, Hm, Um, xm, Bm, dm);
        return Rm.set(mm, Pm), km.enqueue(Pm), lm || this.processNextQTE(), sm.create(Am, Dm, xm)
      }
      static async processNextQTE() {
        if (lm || km.isEmpty()) return void(km.isEmpty() && lm && (lm = null, Nm()));
        const mm = await km.dequeue();
        if (!Rm.has(mm.id)) return void await this.processNextQTE();
        Rm.delete(mm.id);
        const Hm = new am(mm.id, mm.type, mm.parameters, mm.resolveRequest, mm.onDonePromise, mm.tearDownNotification);
        lm = Hm, Nm();
        try {
          await Hm.waitUntilDone()
        } catch (Um) {
          console.error("Error while waiting for QTE to resolve:", Um.stack)
        }
        lm === Hm && (lm.cleanup(), lm = null, Nm()), await this.processNextQTE()
      }
      static cancelQTE(mm) {
        if (lm && lm.id === mm) return lm.tearDown(), lm = null, Nm(), void this.processNextQTE();
        const Hm = Rm.get(mm);
        Hm && (Rm.delete(mm), Hm.tearDownNotification())
      }
      static getCurrentState() {
        return lm ? lm.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        lm && (lm.tearDown(), lm = null), Rm.forEach(((mm, Hm) => {
          this.cancelQTE(Hm)
        })), km.emptyQueue(), Rm.clear(), Nm()
      }
    }
  },
  14027: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Am
    });
    let dm = null,
      xm = null;

    function Am() {
      return dm ??= Promise.all([Um.e(312), Um.e(1)]).then((() => Um(45298))).then((mm => (xm = mm, mm)), (mm => {
        throw dm = null, mm
      })), dm
    }
  },
  13592: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => xm
    });
    var dm = Um(1520);

    function xm(mm, Hm) {
      var Um, xm;
      try {
        const Um = (0, dm.c)();
        if ("function" === typeof Um) {
          const dm = new Um(mm, Hm);
          if (dm.type === mm) return dm
        }
      } catch {}
      const Am = document.createEvent("Event");
      return Am.initEvent(mm, null !== (Um = null === Hm || void 0 === Hm ? void 0 : Hm.bubbles) && void 0 !== Um && Um, null !== (xm = null === Hm || void 0 === Hm ? void 0 : Hm.cancelable) && void 0 !== xm && xm), Am
    }
  },
  45124: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      attachPlayGameSources: () => Sx,
      playGameSources: () => ex
    });
    var dm = Um(2704),
      xm = Um(43633),
      Am = Um(8555),
      Dm = Um(42722),
      Bm = Um(45104),
      Pm = Um(4980),
      Lm = Um(2727);

    function Fm(mm) {
      return (0, Pm.d)(Lm.c.get("_spectatorHud"), mm, Lm.c.get(mm))
    }
    var hm = Um(17),
      bm = Um(2739);
    const am = (0, bm.l)((function() {
        var mm, Hm, Um, dm;
        return {
          health: null !== (mm = Fm("_health")) && void 0 !== mm ? mm : null,
          maxHealth: null !== (Hm = Fm("_totalMaxHealth")) && void 0 !== Hm ? Hm : null,
          shield: null !== (Um = Fm("_shield")) && void 0 !== Um ? Um : null,
          maxShield: null !== (dm = Fm("maxShield")) && void 0 !== dm ? dm : null
        }
      }), [], (0, bm.k)("_health", "_totalMaxHealth", "_shield", "maxShield", "_spectatorHud")),
      km = [{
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

    function Rm(mm, Hm) {
      return km[(mm ? 2 : 0) + (Hm ? 1 : 0)]
    }
    const lm = (0, bm.l)((function() {
      var mm;
      return null !== (mm = Fm("_aura")) && void 0 !== mm ? mm : null
    }), [], (0, bm.k)("_aura", "_spectatorHud"));
    const Im = (0, bm.c)("chatRemoved");
    class Nm {
      constructor() {
        this.shown = null, this.needed = null, this.neededSince = 0
      }
      update(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const Um = this.shown;
        return mm !== this.needed && (this.needed = mm, this.neededSince = Hm, null === mm && (this.shown = null)), this.shown !== this.needed && Hm - this.neededSince > 200 && (this.shown = this.needed), this.shown !== Um
      }
    }

    function sm(mm) {
      return [{
        translationKey: `touchKeys:${mm}`
      }]
    }
    const pm = {
      open: sm("open"),
      close: sm("close"),
      milk: sm("milk"),
      shear: sm("shear"),
      tame: sm("tame"),
      feed: sm("feed"),
      ride: sm("ride")
    };
    var Mm = Um(8576),
      Km = Um(8570),
      Qm = Um(44766),
      qm = Um(44790),
      cm = Um(45128),
      Xm = Um(44779);
    (0, Xm.h)(Mm.Nc.Chat, (mm => {
      if (mm.payloadKind !== Km.xc.Msgpack) return;
      const Hm = function(mm) {
        if (null === mm || "object" !== typeof mm || !("content" in mm)) return null;
        const {
          chatMsgId: Hm,
          worldCodeLineId: Um,
          content: dm,
          chatterEId: xm,
          chatterObjectsToReplay: Am,
          worldCodeOutput: Dm
        } = mm;
        return {
          serverChatMsgId: null !== Hm && void 0 !== Hm ? Hm : void 0,
          worldCodeLineId: null !== Um && void 0 !== Um ? Um : void 0,
          content: dm,
          chatterEId: void 0 === xm || null === xm ? void 0 : String(xm),
          chatterObjectsToReplay: Am,
          worldCodeOutput: null !== Dm && void 0 !== Dm ? Dm : void 0
        }
      }((0, Qm.d)(mm.payload));
      null !== Hm && hm.l.Oh("chat", Hm, !0)
    })), (0, Xm.h)(Mm.Nc.ChatRemoved, (mm => {
      if (mm.payloadKind === Km.xc.Msgpack) {
        const {
          chatMsgId: Hm
        } = (0, Qm.d)(mm.payload);
        hm.l.Oh("chatRemoved", Hm, !0)
      }
    }));
    const tm = {
      chatReceived: (jm = function(mm) {
        var Hm, Um, dm;
        return {
          id: mm,
          name: null !== (Hm = cm.d.getName(mm)) && void 0 !== Hm ? Hm : null,
          local: (0, qm.g)() === mm,
          profileEffect: null !== (Um = null === (dm = (0, cm.h)(mm)) || void 0 === dm ? void 0 : dm.profileEffect) && void 0 !== Um ? Um : null
        }
      }, {
        watch: mm => (0, hm.p)("chat", (Hm => {
          let {
            serverChatMsgId: Um,
            worldCodeLineId: dm,
            content: xm,
            chatterEId: Am,
            chatterObjectsToReplay: Dm,
            worldCodeOutput: Bm
          } = Hm;
          null !== Bm && void 0 !== Bm && Bm.consoleOnly || mm({
            serverChatMsgId: null !== Um && void 0 !== Um ? Um : null,
            worldCodeLineId: null !== dm && void 0 !== dm ? dm : null,
            content: xm,
            author: Am ? jm(Am) : null,
            hiddenFromReplay: !0 === Dm
          })
        }))
      }),
      chatRemoved: Im
    };
    var jm;
    const Zm = {
      sendChatMessage(mm) {
        var Hm, Um;
        let {
          BB: dm,
          channelName: xm
        } = mm;
        return null !== (Hm = null === (Um = (0, Dm.h)()) || void 0 === Um ? void 0 : Um.clientApi.sendChat(dm, xm)) && void 0 !== Hm && Hm
      }
    };
    var Cm = Um(911),
      nm = Um(44727),
      om = Um(2658);
    const zm = [0, 0, 0],
      Jm = {
        codeBlockClickable(mm) {
          var Hm;
          const Um = (0, Dm.h)();
          if (null === Um || void 0 === Um || !Um.isSessionLive) return !1;
          const dm = Um.api;
          if (0 !== (nm.x.playerFlags(dm.apiView, 0) & nm.sd.Crouching)) return !1;
          const xm = dm.queries.directorEntity(dm.localId) >= nm.wb.BYTES ? dm.memoryData(dm.scratch(), nm.wb.BYTES, 8, "the local player's DirectorEntity") : null;
          if (null === xm) return !1;
          for (let Am = 0; Am < 3; Am++) zm[Am] = nm.wb.feet(xm, 0, Am);
          return zm[1] += nm.wb.eyeHeight(xm, 0),
            function(mm, Hm, Um) {
              return (0, om.j)(mm, Hm) < Um
            }(zm, mm, null !== (Hm = Lm.c.get("blockReach")) && void 0 !== Hm ? Hm : Cm.h.Ik)
        }
      },
      um = {
        clickCodeBlock(mm) {
          var Hm;
          null === (Hm = (0, Dm.h)()) || void 0 === Hm || Hm.clickCodeBlock(mm)
        }
      };
    var Tm = Um(44745),
      em = Um(45136),
      Sm = Um(144);
    const rm = ["description", "label"];
    var gm = Um(8550),
      ym = Um(44753),
      Em = Um(44736),
      Vm = Um(44758);

    function Wm(mm) {
      if (null === mm) return null;
      const Hm = [];
      for (const Um of mm) {
        const mm = Object.keys(Um)[0];
        if ("YU" === mm) {
          const {
            str: mm,
            style: dm,
            clickableUrl: xm
          } = Um.YU, Am = Object.keys(mm)[0], Dm = mm[Am];
          "string" !== Am && "styledEntityName" !== Am && "styledTranslatedText" !== Am || Hm.push({
            str: Dm,
            style: dm,
            clickableUrl: xm
          })
        } else Hm.push(Um[mm])
      }
      return Hm
    }
    const Om = {
      screenPos(mm) {
        var Hm, Um;
        return null !== (Hm = null === (Um = (0, Dm.h)()) || void 0 === Um ? void 0 : Um.renderFrame.projectWorldPosToScreenPos(mm)) && void 0 !== Hm ? Hm : {
          x: 0,
          y: 0
        }
      }
    };
    let fm = !1;

    function Gm() {
      fm || (fm = !0, (0, Xm.h)(Mm.Nc.ProgressBarUpdate, (mm => {
        const Hm = (0, Vm.m)(mm);
        (0, Vm.e)(Hm) && hm.l.Oh("progressBarUpdate", Hm, !0)
      })), (0, Xm.h)(ym.z, (mm => {
        const Hm = (0, Vm.i)(ym.z, mm);
        Hm && hm.l.Oh("middleScreenBarInitiate", {
          duration: Hm.oD,
          zD: Hm.zD,
          horizBarRemOffset: Hm.JD
        }, !0)
      })), (0, Xm.h)(Mm.Nc.RemoveMiddleScreenBar, (() => {
        hm.l.Oh("middleScreenBarRemove")
      })), (0, Xm.h)(ym._, (mm => {
        const Hm = (0, Vm.i)(ym._, mm);
        if (Hm) {
          var Um;
          const mm = Hm.rA ? null === (Um = (0, Dm.h)()) || void 0 === Um ? void 0 : Um.renderFrame.projectDirectionToScreenPos(Hm.rA) : void 0;
          hm.l.Oh("sendHitmarker", {
            SA: Hm.SA,
            screenPos: mm
          }, !0)
        }
      })), (0, Xm.h)(ym.gb, (mm => {
        const Hm = (0, Vm.i)(ym.gb, mm);
        if (Hm) {
          const {
            id: mm,
            position: Um,
            style: dm,
            Ix: xm,
            Mx: Am
          } = Hm;
          hm.l.Oh("setDirectionArrow", {
            id: mm,
            position: Um,
            style: dm,
            text: Wm(xm),
            Mx: Am
          }, !0)
        }
      })), (0, Xm.h)(ym.g, (mm => {
        const Hm = (0, Vm.i)(ym.g, mm);
        Hm && hm.l.Oh("clearDirectionArrow", {
          id: Hm.id
        }, !0)
      })), (0, Xm.h)(ym.p, (mm => {
        const Hm = (0, Vm.i)(ym.p, mm);
        Hm && hm.l.Oh("flyingMiddleMessage", {
          content: Wm(Hm.wU),
          Hd: Hm.Hd,
          Ud: Hm.Ud
        }, !0)
      })), (0, Xm.h)(Mm.Nc.WorldVariation, (mm => {
        const Hm = (0, Vm.m)(mm);
        if ("string" === typeof Hm) {
          const mm = Hm === Sm.e ? null : {
            message: `Currently loaded as variation: ${Hm}`,
            type: "Warning"
          };
          hm.l.Oh("showPermanentBottomMessage", mm, !0)
        }
      })), (0, Xm.h)(ym.H, (mm => {
        const Hm = (0, Vm.i)(ym.H, mm);
        Hm && function(mm, Hm) {
          const {
            type: Um,
            params: dm
          } = function(mm) {
            const Hm = mm.type;
            return {
              type: Hm,
              params: mm[Hm]
            }
          }(Hm), xm = {
            ...dm
          };
          for (const Am of rm) xm[Am] && (xm[Am] = Wm(xm[Am]));
          gm.e.queueQTE(mm, Um, xm).getResult().then((Hm => {
            var Um;
            "boolean" === typeof Hm && (null === (Um = (0, Dm.h)()) || void 0 === Um || Um.send(Em.c.QteResponse, {
              qteId: mm,
              qteResponse: Hm
            }))
          }))
        }(Hm.id, Hm.Kx)
      })), (0, Xm.h)(ym.U, (mm => {
        const Hm = (0, Vm.i)(ym.U, mm);
        "number" === typeof Hm && gm.e.cancelQTE(Hm)
      })), (0, Xm.e)((() => {
        gm.e.reset()
      })), (0, Xm.g)((() => {
        gm.e.reset()
      })), (0, Xm.h)(Mm.Nc.EditItemCraftingRecipes, (mm => {
        const Hm = (0, Vm.m)(mm);
        (0, Vm.e)(Hm) && hm.l.Oh("craftingRecipesEdited", {
          itemName: Hm.craftingRecipeItemName,
          recipesForItem: Hm.recipesForItem
        })
      })), (0, Xm.h)(ym.T, (mm => {
        const Hm = (0, Vm.i)(ym.T, mm);
        Hm && hm.l.Oh("craftingRecipesEdited", {
          itemName: Hm.Lm,
          recipesForItem: []
        })
      })))
    }
    var wm = Um(14);
    const Ym = [{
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

    function im(mm) {
      return nm.x.playerFlags(mm.api.apiView, 0)
    }
    const mH = {
        freeCamera: (0, qm.d)((mm => () => {
          const Hm = mm.isSessionLive && 0 !== (im(mm) & nm.sd.FreeCamMoves),
            Um = mm.freeCameraAllowed() && null === wm.d.get("scriptedCameraFacing");
          return Ym[(Um ? 2 : 0) + (Hm ? 1 : 0)]
        }), Ym[0], (mm => (0, Am.v)(mm)))
      },
      HH = {
        setFreeCameraMovesFly: mm => {
          var Hm;
          null === (Hm = (0, Dm.h)()) || void 0 === Hm || Hm.setFreeCameraMovesFly(mm)
        }
      },
      UH = {
        freeCameraPos: () => {
          const mm = (0, Dm.h)();
          return null !== mm && void 0 !== mm && mm.isSessionLive && mm.renderFrame.hasView && 0 !== (im(mm) & nm.sd.FreeCam) ? mm.renderFrame.cameraPosition : null
        }
      };
    var dH = Um(2672);
    let xH = !1,
      AH = !1;

    function DH() {
      const mm = (0, Dm.h)();
      if (null === mm || void 0 === mm || !mm.isSessionLive) return void(xH = !1);
      const Hm = 0 !== (nm.x.playerFlags(mm.api.apiView, 0) & nm.sd.FreeCam);
      Hm !== xH && (xH = Hm, function(mm) {
        var Hm, Um;
        const dm = (0, dH.m)(null !== (Hm = null === (Um = dH.A.toggleFreeCam) || void 0 === Um ? void 0 : Um[0]) && void 0 !== Hm ? Hm : null);
        hm.l.Oh("showBottomMessage", {
          message: `Free Camera ${mm?"Enabled":"Disabled"}${dm?` - Press ${dm} to toggle`:""}`,
          timeoutLength: 2e3,
          type: "Warning"
        })
      }(Hm))
    }
    var BH = Um(151),
      PH = Um(10461);
    var LH = Um(45153),
      FH = Um(44785);
    const hH = {
      interactPrompt: null,
      blockText: null,
      neededTool: null
    };
    let bH = "off";

    function aH(mm) {
      var Hm;
      return null === mm ? null : {
        label: null !== (Hm = (0, LH.b)(mm, "interactionPrompt")) && void 0 !== Hm ? Hm : null
      }
    }
    const kH = new Map([
      [nm.rc.Open, {
        label: pm.open
      }],
      [nm.rc.Close, {
        label: pm.close
      }],
      [nm.rc.Milk, {
        label: pm.milk
      }],
      [nm.rc.Shear, {
        label: pm.shear
      }],
      [nm.rc.Tame, {
        label: pm.tame
      }],
      [nm.rc.Feed, {
        label: pm.feed
      }],
      [nm.rc.Ride, {
        label: pm.ride
      }]
    ]);
    class RH {
      constructor() {
        this.target = hH, this.XP = nm.Sc, this.optionName = null, this.pickaxe = new Nm
      }
      read(mm) {
        var Hm;
        const Um = nm.x.targetBlockId(mm.api.apiView, 0);
        Um !== this.XP && (this.XP = Um, this.optionName = Um === nm.Sc ? null : `${mm.tables.getMetaInfo(Um).rootName}CrosshairText`);
        const dm = null === this.optionName ? null : null !== (Hm = mm.tables.getClientOption(this.optionName)) && void 0 !== Hm ? Hm : null;
        this.pickaxe.update(function(mm, Hm) {
          var Um, dm, xm;
          if (0 === (nm.x.playerFlags(mm.api.apiView, 0) & nm.sd.Breaking) || Hm === nm.Sc || 0 === Hm) return null;
          const {
            tables: Am
          } = mm;
          if (!0 === Am.getClientOption("creative")) return null;
          const Dm = Am.nameOfId(Hm),
            Bm = null === (Um = mm.items.held()) || void 0 === Um ? void 0 : Um.name,
            Pm = null !== (dm = Am.getItemStat(Dm, "harvestLevel")) && void 0 !== dm ? dm : 0;
          return (0, BH.nc)({
            blockHarvestType: Am.getDefaultItemStat(Dm, "harvestType"),
            blockHarvestLevel: Am.getDefaultItemStat(Dm, "harvestLevel"),
            harvestLevel: Pm,
            heldToolType: void 0 === Bm ? void 0 : Am.getDefaultItemStat(Bm, "harvests"),
            heldToolLevel: void 0 === Bm ? void 0 : Am.getDefaultItemStat(Bm, "level")
          }) && null !== (xm = PH.f[Pm]) && void 0 !== xm ? xm : null
        }(mm, Um)), mm.watchPromptPick(bH);
        const xm = "touch" === bH ? function(mm) {
          var Hm;
          const Um = mm.interactLabel;
          return Um === nm.rc.Entity ? aH(mm.promptEntity) : Um === nm.rc.TameWith ? {
            label: (dm = mm.tables.nameOfId(mm.interactIcon), [{
              translationKey: "touchKeys:tameWith"
            }, " ", {
              icon: dm
            }])
          } : null !== (Hm = kH.get(Um)) && void 0 !== Hm ? Hm : null;
          var dm
        }(mm) : aH(mm.promptEntity);
        return this.target = (0, bm.n)(this.target, {
          interactPrompt: xm,
          blockText: dm,
          neededTool: this.pickaxe.shown
        }), this.target
      }
    }
    let lH = null;
    const IH = {
        current: () => {
          var mm, Hm;
          return null !== (mm = null === (Hm = lH) || void 0 === Hm ? void 0 : Hm.target) && void 0 !== mm ? mm : hH
        },
        watch: mm => {
          let Hm = null;
          const Um = (0, qm.h)((Um => {
            const dm = new RH;
            Hm = dm, lH = dm;
            let xm = dm.read(Um);
            mm(xm);
            const Dm = (0, Am.z)((() => {
              const Hm = dm.read(Um);
              Hm !== xm && (xm = Hm, mm(Hm))
            }));
            return () => {
              Dm(), Um.watchPromptPick("off")
            }
          }));
          return () => {
            Um(), lH === Hm && (lH = null)
          }
        }
      },
      NH = new class {
        constructor() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          this.shown = 0, this.lastReadAt = 0, this.breakingSince = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY, this.settleMs = void 0, this.settleMs = mm
        }
        read(mm, Hm, Um) {
          const dm = Math.max(this.lastReadAt, this.lastBreakingAt + 200),
            xm = Math.max(0, this.shown - Math.max(0, mm - dm) / 1500);
          if (Hm) {
            mm - this.lastBreakingAt > 200 && (this.breakingSince = mm), this.lastBreakingAt = mm;
            const Hm = Math.min(1, Math.max(0, Um));
            this.shown = mm - this.breakingSince < this.settleMs ? Math.min(xm, Hm) : Hm
          } else this.shown = xm;
          return this.lastReadAt = mm, this.shown
        }
        reset() {
          this.shown = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY
        }
      }(100);
    const sH = {
        health: am,
        aura: lm,
        hotbar: FH.e.states.hotbar,
        heldItemAim: FH.e.states.heldItemAim,
        crouching: (0, qm.d)((mm => function(mm) {
          const Hm = () => 0 !== (nm.x.playerFlags(mm.apiView, 0) & nm.sd.Crouching);
          return {
            current: Hm,
            watch(mm) {
              let Um = Hm();
              return (0, Am.v)((() => {
                const dm = Hm();
                dm !== Um && (Um = dm, mm(dm))
              }))
            }
          }
        }(mm.api).current), !1, (mm => (0, Am.v)(mm))),
        flight: (0, qm.d)((mm => () => function(mm) {
          const Hm = nm.x.playerFlags(mm.apiView, 0);
          return Rm(0 !== (Hm & nm.sd.CanFly), 0 !== (Hm & nm.sd.Flying))
        }(mm.api)), Rm(!1, !1), (mm => (0, Am.v)(mm))),
        gliderBoostFuel: (0, qm.d)((mm => () => nm.x.gliderBoostFuel(mm.api.apiView, 0)), 0, (mm => (0, Am.v)(mm))),
        crosshairTarget: IH
      },
      pH = {
        hotbarSlotRequested: FH.e.events.hotbarSlotRequested,
        hotbarScrolled: FH.e.events.hotbarScrolled,
        numberKeyPressed: FH.e.events.numberKeyPressed,
        shotDamageToShow: (MH = mm => !0 === (0, LH.b)(mm, "showDamageAmounts"), {
          watch: mm => (0, hm.p)("shotPlayer", (Hm => {
            let {
              playerId: Um,
              damage: dm,
              wasCrit: xm,
              distance: Am
            } = Hm;
            MH(Um) && mm({
              damage: dm,
              wasCrit: xm,
              distance: Am
            })
          }))
        })
      };
    var MH;
    const KH = {
        selectHotbarSlot: FH.e.commands.selectHotbarSlot,
        setCrosshairInteractPrompt: mm => {
          bH = mm
        }
      },
      QH = {
        momentumFrac: function() {
          var mm, Hm, Um;
          const dm = (0, Dm.h)(),
            xm = null === dm || void 0 === dm || null === (mm = dm.items.held()) || void 0 === mm || null === (Hm = mm.attributes) || void 0 === Hm || null === (Um = Hm.customAttributes) || void 0 === Um ? void 0 : Um.enchantments;
          if (null === dm || null === xm || void 0 === xm || !xm.Momentum) return NH.reset(), 0;
          const Am = dm.api.apiView,
            Bm = 0 !== (nm.x.playerFlags(Am, 0) & nm.sd.Breaking);
          return NH.read(performance.now(), Bm, nm.x.momentumFrac(Am, 0))
        }
      };
    var qH = Um(44729);
    const cH = {
      lobbyManage(mm) {
        var Hm;
        null === (Hm = (0, Dm.h)()) || void 0 === Hm || Hm.send(Em.c.LobbyManage, mm)
      }
    };
    var vH = Um(793),
      XH = Um(43050),
      tH = Um(13670),
      jH = Um(2179),
      ZH = Um(4938),
      CH = Um(8582);
    let nH = !1;

    function oH(mm) {
      nH = mm
    }

    function zH() {
      "inGame" !== wm.d.get("gameState") || (0, jH.o)() || hm.l.Oh("ctrlCrouchWithoutFullscreen")
    }
    let JH = !1;
    const uH = {
        OpenEmoteWheel: () => {
          oH(!0), JH = !0, queueMicrotask((() => {
            JH && (JH = !1, hm.l.Oh("requestEmoteWheelHoldOpen"))
          }))
        },
        ToggleFullCoordinateOverlay: () => {
          hm.l.Oh("toggleFullCoordinateOverlay")
        },
        KeyYPressed: () => {
          (0, XH.c)() || hm.l.Oh("YKeyPressed")
        },
        KeyXPressed: () => {
          (0, XH.c)() || hm.l.Oh("XKeyPressed")
        },
        CtrlCrouch: zH,
        "primary-fire": () => {
          hm.l.Oh("mouseState", {
            YP: vH.d.DownFirePrimary,
            isDown: !0
          })
        },
        "alt-fire": () => {
          hm.l.Oh("mouseState", {
            YP: vH.d.DownFireSecondary,
            isDown: !0
          })
        },
        TouchHold: () => {
          hm.l.Oh("mouseState", {
            YP: vH.d.TouchDownLong,
            isDown: !0
          })
        }
      },
      TH = {
        OpenEmoteWheel: () => {
          oH(!1), JH ? (JH = !1, (0, tH.d)() || hm.l.Oh("requestEmoteWheelHoldOpen")) : hm.l.Oh("requestEmoteWheelHoldRelease")
        },
        CtrlCrouch: zH,
        "primary-fire": () => {
          hm.l.Oh("mouseState", {
            YP: vH.d.UpFirePrimary,
            isDown: !1
          })
        },
        "alt-fire": () => {
          hm.l.Oh("mouseState", {
            YP: vH.d.UpFireSecondary,
            isDown: !1
          })
        },
        TouchDig: () => {
          hm.l.Oh("mouseState", {
            YP: vH.d.UpFirePrimary,
            isDown: !1
          })
        }
      };
    let eH = !1;

    function SH() {
      eH || (eH = !0, (0, CH.f)((mm => {
        if ((0, xm.e)()) return;
        const Hm = (0, CH.e)(mm) ? "primary-fire" : mm.action;
        var Um;
        if (mm.down) {
          if (0 === (mm.flags & ZH.d.Synthetic)) {
            var dm;
            null === (dm = uH[Hm]) || void 0 === dm || dm.call(uH)
          }
        } else null === (Um = TH[Hm]) || void 0 === Um || Um.call(TH)
      })))
    }
    var rH = Um(483),
      gH = Um(1321),
      yH = Um(92),
      EH = Um(5004),
      VH = Um(25),
      WH = Um(44914),
      OH = Um(45162),
      fH = Um(1762),
      GH = Um(4959);
    let wH = !1;
    const YH = {
      sendCodeCollab(mm) {
        var Hm;
        null === (Hm = (0, Dm.h)()) || void 0 === Hm || Hm.send(Em.c.CodeCollab, (0, Em.n)(mm), (0, GH.e)(mm))
      }
    };
    var iH = Um(5021),
      mU = Um(13592);
    let HU = null,
      UU = !1,
      dU = null;

    function xU() {
      return "inGame" === wm.d.get("gameState") && !(0, XH.c)()
    }
    const AU = {
        OpenInventory: mm => {
          (0, jH.K)(mm, "inventory", (0, qH.i)())
        },
        OpenShop: mm => {
          HU && xU() && (0, jH.R)(mm, rH.q.SHOP, !HU.shopIsEmpty(Lm.c.get("shopInfo")))
        },
        OpenLobbyLeaderboard: mm => {
          var Hm, Um;
          xU() && (0, jH.T)(mm, (0, iH.b)({
            lobbyLeaderboardInfo: Lm.c.get("lobbyLeaderboardInfo"),
            lobbyManage: Lm.c.get("lobbyManage")
          }), null !== (Hm = null === (Um = HU) || void 0 === Um ? void 0 : Um.getClientGameLeaderboardKey()) && void 0 !== Hm ? Hm : null)
        },
        OpenTasksAndLeaderboard: mm => {
          var Hm;
          const Um = null === (Hm = HU) || void 0 === Hm ? void 0 : Hm.getClientGameMapKey();
          Um ? (0, jH.V)(mm, !0, Um) : (0, jH.K)(mm, "retentionFeatures", !(!Lm.c.get("_tasks") && !Lm.c.get("_availableLeaderboards")))
        },
        OpenInviteLink: EH.g,
        OpenCodeEditor: mm => {
          xU() && function(mm) {
            const Hm = (0, Dm.h)(),
              Um = null !== Hm && void 0 !== Hm && Hm.isSessionLive ? Hm.api : null,
              dm = Um ? Um.zN(Um.localId) : null;
            (0, jH.Z)(mm, null !== dm && (0, GH.d)((0, fH.b)()), (() => {
              (0, GH.j)(dm, "key")
            }))
          }(mm)
        },
        HideUi: () => {
          hm.l.Oh("showUi", !1)
        }
      },
      DU = {
        HideUi: () => {
          hm.l.Oh("showUi", !0)
        }
      };

    function BU() {
      UU || (UU = !0, Um.e(232).then((() => Um(65997))).then((mm => {
        HU = mm
      }), (mm => {
        console.error("[bloxd-wasm-client] the menu keys' checks did not load", mm)
      })), (0, WH.K)((mm => {
        mm || !(0, WH.h)() || (0, yH.isMobile)() || !VH.f.getItem("disableFullscreen") || (0, jH.o)() || (gH.d.openEscMenu(), (0, OH.i)())
      })), (0, CH.f)((mm => {
        let {
          action: Hm,
          down: Um,
          press: dm
        } = mm;
        var Am, Dm;
        (0, xm.e)() || (Um ? null === (Am = AU[Hm]) || void 0 === Am || Am.call(AU, function(mm) {
          var Hm;
          if (0 === mm || (null === (Hm = dU) || void 0 === Hm ? void 0 : Hm.press) !== mm) {
            const Hm = {
              press: mm,
              event: (0, mU.c)("inputAction")
            };
            dU = Hm, queueMicrotask((() => {
              dU === Hm && (dU = null)
            }))
          }
          return dU.event
        }(dm)) : null === (Dm = DU[Hm]) || void 0 === Dm || Dm.call(DU))
      })))
    }

    function PU(mm) {
      let {
        taskId: Hm,
        progress: Um
      } = mm;
      const dm = Lm.c.get("_tasks");
      null !== dm && void 0 !== dm && dm[Hm] && Lm.c.apply({
        _tasks: {
          ...dm,
          [Hm]: {
            ...dm[Hm],
            progress: Um
          }
        }
      })
    }
    hm.l.subscribe("clientTaskProgress", (mm => {
      PU(mm)
    }));
    var LU = Um(780),
      FU = Um(115),
      hU = Um(1748),
      bU = Um(1997),
      aU = Um(43027);
    var kU = Um(1814),
      RU = Um(1526);
    const lU = new Map;

    function IU() {
      hm.l.Oh("clearUiRequests");
      for (const mm of lU.values()) mm.tearDownNotification();
      lU.clear()
    }
    const NU = {
      completeTask(mm) {
        var Hm;
        null === (Hm = (0, Dm.h)()) || void 0 === Hm || Hm.send(Em.c.CompleteTask, (0, Em.p)(mm))
      },
      setServerCookie(mm) {
        var Hm;
        let {
          key: Um,
          value: dm
        } = mm;
        null === (Hm = (0, Dm.h)()) || void 0 === Hm || Hm.send(Em.c.GeneralCookieSet, (0, Em.B)({
          zP: Um,
          JP: dm
        }))
      },
      achievementRequest(mm) {
        var Hm;
        null === (Hm = (0, Dm.h)()) || void 0 === Hm || Hm.send(Em.c.AchievementRequest, (0, Em.f)(JSON.stringify(mm)))
      },
      answerUiRequest(mm) {
        var Hm;
        let {
          id: Um,
          accepted: dm
        } = mm;
        null === (Hm = (0, Dm.h)()) || void 0 === Hm || Hm.send(Em.c.UiRequestResp, (0, Em.bb)({
          RB: Um,
          lB: dm,
          IB: 5
        }))
      },
      chooseRewardedAd(mm) {
        var Hm;
        let {
          id: Um,
          accepted: dm
        } = mm;
        null === (Hm = (0, Dm.h)()) || void 0 === Hm || Hm.send(Em.c.UiRequestResponded, (0, Em.$)({
          id: Um,
          accepted: dm
        }))
      },
      answerCreatorPurchase(mm) {
        var Hm;
        null === (Hm = (0, Dm.h)()) || void 0 === Hm || Hm.send(Em.c.CreatorPurchaseAnswer, (0, Em.q)(mm))
      },
      requestLeaderboard(mm) {
        var Hm;
        let {
          category: Um,
          timeframe: dm,
          seeTop: xm
        } = mm;
        null === (Hm = (0, Dm.h)()) || void 0 === Hm || Hm.send(Em.c.LeaderboardRequest, {
          category: Um,
          timeframe: dm,
          seeTop: xm
        })
      }
    };
    let sU = !1;

    function pU() {
      sU || (sU = !0, (0, Xm.h)(ym.l, (mm => {
        const Hm = (0, Vm.i)(ym.l, mm);
        "string" === typeof Hm && Promise.resolve().then((() => Um(5229))).then((mm => {
          let {
            onCosmeticPackGranted: Um
          } = mm;
          Um(Hm)
        }))
      })), (0, Xm.h)(ym.cb, (mm => {
        const Hm = (0, Vm.i)(ym.cb, mm);
        "number" === typeof Hm && hm.l.Oh("serverUpdating", Date.now() + Hm, !0)
      })), (0, Xm.h)(ym.G, (mm => {
        const Hm = (0, Vm.i)(ym.G, mm);
        if ((0, Vm.e)(Hm)) {
          const {
            hx: mm,
            bx: Um
          } = Hm;
          ! function(mm) {
            let {
              hx: Hm,
              bx: Um
            } = mm;
            const dm = null !== Hm && void 0 !== Hm ? Hm : (0, fH.b)().gameNameWithVariation;
            (0, LU.B)(dm) && ((0, aU.k)(), (0, hU.ob)((() => {
              console.log("Received matchmaking order from game server to game", Hm), (0, wm.j)("inGameReplay"), (0, bU.navigatePreserveSearch)((0, FU.c)(dm, null !== Um && void 0 !== Um ? Um : void 0))
            }), "video_start"))
          }({
            hx: "string" === typeof mm ? mm : null,
            bx: "string" === typeof Um ? Um : null
          })
        }
      })), (0, Xm.h)(Mm.Nc.NewUiRequest, (mm => {
        const Hm = (0, Vm.m)(mm);
        (0, Vm.e)(Hm) && "number" === typeof Hm.id && (0, Vm.e)(Hm.clientParameters) && function(mm, Hm) {
          hm.l.Oh("newUiRequest", {
            id: mm,
            clientParameters: Hm
          }, !0)
        }(Hm.id, Hm.clientParameters)
      })), (0, Xm.h)(ym.X, (mm => {
        const Hm = (0, Vm.i)(ym.X, mm);
        "number" === typeof Hm && function(mm) {
          hm.l.Oh("removeUiRequest", mm, !0);
          const Hm = lU.get(mm);
          Hm && (Hm.tearDownNotification(), lU.delete(mm))
        }(Hm)
      })), (0, Xm.g)(IU), (0, Xm.h)(Mm.Nc.UiRequestPopup, (mm => {
        const Hm = (0, Vm.m)(mm);
        if ((0, Vm.e)(Hm) && "number" === typeof Hm.id && ("string" === typeof Hm.text || (0, Vm.e)(Hm.text) && "string" === typeof Hm.text.translationKey)) {
          const mm = Hm.id;
          ! function(mm, Hm, Um, xm) {
            const Am = "string" === typeof Hm ? {
                translationKey: Hm
              } : Hm,
              Dm = kU.NotificationProvider.showPromptPopup({
                title: Am.translationKey,
                textOpts: {
                  title: (0, RU.g)(Am.params, dm.gameBridge.latest("hiddenPlayerNames"))
                },
                confirmText: "general:yes",
                cancelText: "general:no",
                tone: Um ? "destructive" : "default",
                unlockPointerKey: "uiRequestPopup"
              });
            lU.set(mm, Dm), Dm.getResult().then((Hm => {
              lU.delete(mm), "notificationTornDown" !== Hm && xm(Hm)
            }))
          }(mm, Hm.text, !0 === Hm.destructive, (Hm => {
            NU.answerUiRequest({
              id: mm,
              accepted: Hm
            })
          }))
        }
      })), (0, Xm.h)(Mm.Nc.TopRightHelper, (mm => {
        const Hm = (0, Vm.m)(mm);
        void 0 !== Hm && hm.l.Oh("TopRightHelper", Hm, !0)
      })), (0, Xm.h)(Mm.Nc.TaskProgress, (mm => {
        const Hm = (0, Vm.m)(mm);
        (0, Vm.e)(Hm) && "string" === typeof Hm.taskId && "number" === typeof Hm.progress && PU({
          taskId: Hm.taskId,
          progress: Hm.progress
        })
      })))
    }
    const MU = Cm.h.kk / 2,
      KU = [MU, -MU, -MU, -MU, MU, MU, -MU, MU],
      QU = [0, 0, 0];

    function qU(mm, Hm, Um) {
      for (let dm = 0; dm < mm.length; dm += 2)
        if (mm[dm] === Hm && mm[dm + 1] === Um) return !0;
      return !1
    }
    const cU = {
      blocksStandingOn: function() {
        const mm = (0, Dm.h)();
        if (null === mm) return [];
        const {
          api: Hm,
          chunks: Um,
          tables: dm
        } = mm;
        if (!Hm.readPosition(Hm.localId, QU)) return [];
        const [xm, Am, Bm] = QU, Pm = Math.ceil(Am) - 1, Lm = [], Fm = [];
        for (let Dm = 0; Dm < KU.length; Dm += 2) {
          const mm = xm + KU[Dm],
            Hm = Bm + KU[Dm + 1];
          if (Number.isInteger(mm) || Number.isInteger(Hm)) continue;
          const Am = Math.floor(mm),
            hm = Math.floor(Hm);
          if (qU(Fm, Am, hm)) continue;
          const bm = Um.XP(Am, Pm, hm);
          dm.isSolidBlockId(bm) && (Fm.push(Am, hm), Lm.push(dm.nameOfId(bm)))
        }
        return Lm
      },
      dropAhead: function() {
        const mm = (0, Dm.h)();
        return null !== mm && 0 !== (nm.x.playerFlags(mm.api.apiView, 0) & nm.sd.DropAhead)
      }
    };
    var vU = Um(43442),
      XU = Um(44879),
      tU = Um(10930),
      jU = Um(44792);
    const ZU = new Set(["replayLoad", "replaySave", "replaySaveAs", "replayTimelineZoomIn", "replayTimelineZoomOut"]),
      CU = new Set(["replaySkipBack", "replaySkipForward", "replaySpeedUp", "replaySpeedDown", "replayRecordKeyframe"]);

    function nU() {
      const mm = new Set;
      return {
        add: Hm => (mm.add(Hm), () => {
          mm.delete(Hm)
        }),
        fire() {
          for (const Hm of mm) Hm()
        }
      }
    }
    const oU = Object.freeze([]);

    function zU(mm, Hm) {
      let Um, {
        rereads: dm,
        followLocalId: xm
      } = Hm;
      const Dm = () => (Um = (0, bm.n)(Um, mm()), Um);
      return {
        current: Dm,
        watch(mm) {
          const Hm = (0, cm.c)((Hm => {
            dm(Hm) && mm(Dm())
          }));
          if (!xm) return Hm;
          let Um = (0, qm.g)();
          const Bm = (0, Am.z)((() => {
            const Hm = (0, qm.g)();
            Hm !== Um && (Um = Hm, mm(Dm()))
          }));
          return () => {
            Hm(), Bm()
          }
        }
      }
    }
    const JU = {
        players: zU((function() {
          const mm = cm.d.ids(),
            Hm = {};
          for (const Am of mm) {
            var Um, dm, xm;
            Hm[Am] = {
              name: null !== (Um = cm.d.getName(Am)) && void 0 !== Um ? Um : null,
              ranks: null !== (dm = cm.d.getSetting(Am, "ranks")) && void 0 !== dm ? dm : oU,
              cosmetics: null !== (xm = (0, cm.h)(Am)) && void 0 !== xm ? xm : null
            }
          }
          return {
            ids: mm,
            byId: Hm,
            localId: (0, qm.g)()
          }
        }), {
          rereads: mm => "roster" !== mm.kind || mm.members || mm.settings.has("ranks"),
          followLocalId: !0
        }),
        lobbyLeaderboardRows: zU((function() {
          const mm = {};
          for (const xm of cm.d.ids()) {
            var Hm, Um, dm;
            mm[xm] = {
              colour: null !== (Hm = cm.d.getSetting(xm, "colorInLobbyLeaderboard")) && void 0 !== Hm ? Hm : null,
              values: null !== (Um = cm.d.getSetting(xm, "lobbyLeaderboardValues")) && void 0 !== Um ? Um : null,
              tags: null !== (dm = cm.d.getSetting(xm, "lobbyLeaderboardTags")) && void 0 !== dm ? dm : null
            }
          }
          return mm
        }), {
          rereads: function(mm) {
            if ("roster" !== mm.kind) return "reset" === mm.kind;
            const {
              members: Hm,
              settings: Um
            } = mm;
            return Hm || Um.has("colorInLobbyLeaderboard") || Um.has("lobbyLeaderboardValues") || Um.has("lobbyLeaderboardTags")
          },
          followLocalId: !1
        })
      },
      uU = {
        cosmeticsUpdated: {
          watch: mm => (0, cm.c)((Hm => {
            if ("cosmetics" !== Hm.kind) return;
            const Um = (0, qm.g)();
            mm(Hm.updates.map((mm => {
              let {
                mx: Hm,
                Hx: dm,
                Ux: xm
              } = mm;
              return {
                local: Hm === Um,
                Hx: dm,
                Ux: xm
              }
            })))
          }))
        }
      };
    var TU = Um(6337),
      eU = Um(2438),
      SU = Um(1197),
      rU = Um(45e3);
    let gU = !1,
      yU = null;
    var EU = Um(40065),
      VU = Um(43289);
    const WU = {
      setShopOpen(mm) {
        var Hm;
        null === (Hm = (0, Dm.h)()) || void 0 === Hm || Hm.send(Em.c.ShopMenuChanged, (0, Em.T)(mm))
      },
      buyShopItem(mm) {
        var Hm;
        let {
          categoryKey: Um,
          itemKey: dm,
          userInput: xm
        } = mm;
        null === (Hm = (0, Dm.h)()) || void 0 === Hm || Hm.send(Em.c.ItemBought, {
          categoryKey: Um,
          itemKey: dm,
          shopVersion: Lm.c.get("_shopVersion"),
          userInput: xm
        })
      },
      saveBedwarsQuickBuy(mm) {
        var Hm;
        let {
          pins: Um
        } = mm;
        null === (Hm = (0, Dm.h)()) || void 0 === Hm || Hm.clientApi.sendMessageToServer(EU.e, {
          bedwarsQuickBuyPins: Um
        })
      },
      setLobbyPromoShown(mm) {
        var Hm;
        null === (Hm = (0, Dm.h)()) || void 0 === Hm || Hm.clientApi.sendMessageToServer(VU.i, {
          shown: mm
        })
      }
    };
    let OU = !1;
    var fU = Um(8343);
    const GU = ZH.z.LookFrozen | ZH.z.ClicksSuppressed;

    function wU(mm, Hm) {
      var Um;
      null !== (Um = (0, Dm.h)()) && void 0 !== Um && Um.send(mm, Hm) || console.warn(`[bloxd-wasm-client] message ${mm} not sent: no live game or the core's command ring is full`)
    }(0, Xm.h)(ym.jb, (mm => {
      const Hm = (0, Vm.i)(ym.jb, mm);
      void 0 !== Hm && hm.l.Oh("setDiscordReportKey", Hm)
    }));
    const YU = {
      ignorePlayer(mm) {
        wU(Em.c.IgnoreUser, (0, Em.D)({
          LB: mm
        }))
      },
      reportPlayer(mm) {
        let {
          playerId: Hm,
          chatMsgId: Um,
          contextChatMsgIds: dm,
          policy: xm,
          details: Am
        } = mm;
        wU(Em.c.UserReport, (0, Em.kb)({
          CP: Hm,
          nP: Um,
          policy: xm,
          cP: Am,
          oP: dm
        }))
      },
      reportWorldCodeChat(mm) {
        let {
          chatMsgId: Hm,
          policy: Um,
          details: dm
        } = mm;
        wU(Em.c.UserReport, (0, Em.kb)({
          CP: "",
          nP: Hm,
          policy: Um,
          cP: dm,
          oP: []
        }))
      },
      requestDiscordReportKey(mm) {
        wU(Em.c.ReqDiscordReportKey, (0, Em.N)(mm))
      },
      reportLobbyOrGame(mm) {
        let {
          target: Hm,
          policy: Um,
          details: dm
        } = mm;
        "customGame" === Hm ? wU(Em.c.CustomGameReport, (0, Em.u)({
          policy: Um,
          cP: dm
        })) : wU(Em.c.LobbyReport, (0, Em.G)({
          policy: Um,
          cP: dm
        }))
      },
      updateMyCosmetic(mm) {
        wU(Em.c.UpdateMyCosmetic, (0, Em.hb)(mm))
      },
      holdEmoteWheel(mm) {
        !mm || nH ? (0, fU.j)(GU, mm ? GU : 0) : hm.l.Oh("requestEmoteWheelHoldRelease")
      }
    };
    var iU = Um(45164),
      md = Um(10466);
    const Hd = [0, 0, 0],
      Ud = [0, 0, 0],
      dd = [0, 0, 0],
      xd = {
        blockAtViewPoint(mm) {
          let {
            x: Hm,
            y: Um
          } = mm;
          const dm = (0, Dm.h)();
          if (null === dm || void 0 === dm || !dm.renderFrame.hasView) return null;
          const {
            renderFrame: xm,
            clientApi: Am,
            api: Bm
          } = dm;
          let Pm = 0;
          return function(mm, Hm, Um, dm, xm, Am) {
            const Dm = [Math.floor(Hm[0]), Math.floor(Hm[1]), Math.floor(Hm[2])],
              Bm = [0, 0, 0],
              Pm = [1 / 0, 1 / 0, 1 / 0],
              Lm = [1 / 0, 1 / 0, 1 / 0];
            for (let bm = 0; bm < 3; bm++) Bm[bm] = Math.sign(Um[bm]), 0 !== Bm[bm] && (Lm[bm] = Math.abs(1 / Um[bm]), Pm[bm] = (Dm[bm] + (Bm[bm] > 0 ? 1 : 0) - Hm[bm]) / Um[bm]);
            let Fm = 0,
              hm = Math.abs(Um[0]) > Math.abs(Um[1]) ? 0 : 1;
            for (Math.abs(Um[2]) > Math.abs(Um[hm]) && (hm = 2); Fm <= dm;) {
              if (mm(Dm[0], Dm[1], Dm[2])) return xm[0] = Dm[0], xm[1] = Dm[1], xm[2] = Dm[2], Am[0] = 0, Am[1] = 0, Am[2] = 0, Am[hm] = -Bm[hm], !0;
              hm = Pm[0] < Pm[1] ? 0 : 1, Pm[2] < Pm[hm] && (hm = 2), Fm = Pm[hm], Dm[hm] += Bm[hm], Pm[hm] += Lm[hm]
            }
            return !1
          }(((mm, Hm, Um) => (Pm = Am.getBlockId(mm, Hm, Um), 0 !== Pm)), xm.cameraPosition, function(mm, Hm, Um, dm) {
            const xm = 2 * Hm - 1,
              Am = 1 - 2 * Um,
              Dm = mm(0) - xm * mm(3),
              Bm = mm(4) - xm * mm(7),
              Pm = mm(8) - xm * mm(11),
              Lm = mm(1) - Am * mm(3),
              Fm = mm(5) - Am * mm(7),
              hm = mm(9) - Am * mm(11);
            dm[0] = Bm * hm - Pm * Fm, dm[1] = Pm * Lm - Dm * hm, dm[2] = Dm * Fm - Bm * Lm;
            const bm = dm[0] * mm(3) + dm[1] * mm(7) + dm[2] * mm(11) < 0 ? -1 : 1,
              am = Math.hypot(dm[0], dm[1], dm[2]) * bm;
            return dm[0] /= am, dm[1] /= am, dm[2] /= am, dm
          }((mm => nm.x.viewProj(Bm.apiView, 0, mm)), Hm, Um, Hd), 128, Ud, dd) ? {
            pos: [Ud[0], Ud[1], Ud[2]],
            normal: [dd[0], dd[1], dd[2]],
            name: (0, md.i)(Pm)
          } : null
        }
      },
      Ad = {
        setBlockHighlight(mm) {
          var Hm;
          null === (Hm = (0, Dm.h)()) || void 0 === Hm || Hm.setBlockHighlight(mm)
        }
      };
    var Dd = Um(2714),
      Bd = Um(45022),
      Pd = Um(44969),
      Ld = Um(45170),
      Fd = Um(2904),
      hd = Um(930);
    const bd = {
        icon: ".EntireInventoryWrapper .InvenBodyRight .InvenItem .DrawnBlockIcon",
        fallbackRem: 4,
        asked: new Set
      },
      kd = {
        icon: ".EntireInventoryWrapper .LazyLoadedItemWrapper .InvenItem .DrawnBlockIcon",
        fallbackRem: .9 * bd.fallbackRem,
        asked: new Set
      },
      Rd = 2e3,
      ld = 4;
    let Id = [],
      Nd = !1,
      sd = !1,
      pd = !1;
    const Md = new Set,
      Kd = [];
    let Qd = 0,
      qd = null;

    function cd() {
      return Nd && (0, Bd.i)()
    }

    function vd() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : dm.gameBridge.latest("inventory");
      if (pd && !sd) {
        for (const Um of mm.player) {
          var Hm;
          if (null !== Um) Xd(null !== (Hm = Um.icon) && void 0 !== Hm ? Hm : Um.name, bd)
        }
        for (const mm of [...nm.R, ...Id]) Xd(mm, kd);
        jd()
      }
    }

    function Xd(mm, Hm) {
      Hm.asked.has(mm) || Md.has(mm) || ("model" === dm.gameBridge.lookup("itemIcon", mm).kind ? (Hm.asked.add(mm), Kd.push({
        name: mm,
        slot: Hm
      })) : Md.add(mm))
    }

    function td(mm) {
      Id = mm, vd()
    }

    function jd() {
      !pd || sd || null !== qd || 0 === Kd.length || Qd >= ld || (qd = (0, hd.e)((() => {
        qd = null;
        const mm = Kd.shift();
        void 0 !== mm && pd && (Qd++, async function(mm, Hm) {
          var Um, xm;
          if (await (0, Bd.t)(), !pd) return void Hm.asked.delete(mm);
          if (!(0, Bd.i)()) return void(sd = !0);
          const Am = window.devicePixelRatio,
            Dm = null !== (Um = null === (xm = document.querySelector(Hm.icon)) || void 0 === xm ? void 0 : xm.getBoundingClientRect().width) && void 0 !== Um ? Um : 0,
            Bm = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
            Pm = Math.round((Dm > 0 ? Dm : Hm.fallbackRem * Bm) * Am);
          try {
            await dm.gameBridge.query("blockIcon", {
              name: mm,
              size: Pm,
              lineWidth: (0, Fd.b)(Am)
            }) || Hm.asked.delete(mm)
          } catch {
            Hm.asked.delete(mm)
          }
        }(mm.name, mm.slot).finally((() => {
          Qd--, jd()
        })), jd())
      }), {
        timeoutMs: Rd
      }))
    }
    var Zd = Um(10457),
      Cd = Um(8615);
    const nd = "particle-",
      od = new Set(Cd.b);

    function zd(mm) {
      return od.has(mm)
    }
    var Jd = Um(45175),
      ud = Um(6897),
      Td = Um(6904);
    let ed = null,
      Sd = null;

    function rd(mm) {
      const Hm = mm.startsWith(Td.i),
        Um = mm.startsWith(Td.m),
        [dm, xm = dm, Am = dm] = (Hm ? mm.slice(Td.i.length) : Um ? mm.slice(Td.m.length) : mm).split(Td.e);
      return {
        top: dm,
        left: xm,
        right: Am,
        half: Hm,
        pane: Um
      }
    }

    function gd(mm) {
      const Hm = null === ed ? void 0 : (0, ud.e)(mm),
        Um = void 0 === Hm ? 0 : ed.codes[Hm];
      return 0 === Um ? void 0 : ed.pool[Um - 1]
    }
    var yd = Um(6894),
      Ed = Um(14027);
    let Vd = null,
      Wd = null;

    function Od(mm) {
      var Hm, Um;
      return null !== (Hm = null === (Um = Wd) || void 0 === Um ? void 0 : Um.drawnBlockModelIconUrl(mm)) && void 0 !== Hm ? Hm : null
    }
    var fd = Um(44909),
      Gd = Um(45036);
    let wd = null,
      Yd = !1,
      mx = null,
      Hx = null,
      Ux = null;

    function dx() {
      return wd ??= Um.e(9).then((() => Um(40298))).then((mm => (Yd && (Yd = !1, (0, Dd.d)()), {
        rotated: mm.rotatedBlockTextures,
        animated: mm.animatedBlockTextures,
        layout: mm
      })), (mm => (wd = null, Yd = !0, console.warn("[bloxd-wasm-client] the built block atlas did not load, so block icons with no file of their own stay blank", mm), null))), wd
    }
    async function xx() {
      if (null === mx) {
        Hx ??= async function() {
          try {
            const [mm, Hm] = await Promise.all([dx(), (0, fd.c)()]);
            null !== mm && (mx = new Gd.c(Hm, mm.layout))
          } catch (mm) {
            console.warn("[blockIcon] icons draw from texture files: the built atlas's texture names did not load", mm)
          }
        }();
        const mm = Hx;
        Ux ??= new Promise((Hm => {
          const Um = setTimeout(Hm, 250);
          mm.then((() => {
            clearTimeout(Um), Hm()
          }))
        })), await Ux
      }
      return mx
    }
    var Ax = Um(42483),
      Dx = Um(42512);
    const Bx = "item:";
    let Px = null,
      Lx = null,
      Fx = null,
      hx = !1;

    function bx() {
      return hx || (hx = !0, (Vd ??= Um.e(3).then((() => Um(66011))).then((mm => (Wd = mm, !0)), (mm => (console.warn("Block model icons failed to load, so model blocks show their flat sprite", mm), !1))), Vd).then((mm => {
        mm && (0, Dd.d)()
      }))), Fx ??= Promise.all([(0, yd.e)(), (Sd ??= Um.e(0).then((() => Um(66008))).then((mm => {
        let {
          BLOCK_FACE_RUNS: Hm,
          BLOCK_FACES: Um,
          MAX_FACE_ITEM_ID: dm
        } = mm;
        ed = {
          codes: (0, Td.B)(Hm, dm + 1),
          pool: Um.split(Td.q).map(rd)
        }
      }), (mm => {
        throw Sd = null, mm
      })), Sd), (0, Dx.f)(), Um.e(291).then((() => Um(40051)))]).then((mm => {
        let [, , Hm, Um] = mm;
        Hm.followBundledTextures(), Px = Hm, Lx = Um, (0, Dd.d)()
      }), (mm => {
        Fx = null, console.warn("[bloxd-wasm-client] the item icon tables did not load, so item icons stay blank", mm)
      })), Fx
    }

    function ax(mm) {
      var Hm, Um;
      return null !== (Hm = null === (Um = (0, Ax.f)()) || void 0 === Um ? void 0 : Um.textureUrl(mm)) && void 0 !== Hm ? Hm : Px.itemSpriteUrl(mm)
    }

    function kx(mm) {
      var Hm, Um;
      return null !== (Hm = null === (Um = (0, Ax.f)()) || void 0 === Um ? void 0 : Um.textureUrl(mm)) && void 0 !== Hm ? Hm : null
    }

    function Rx(mm) {
      var Hm;
      return null !== (Hm = kx(mm)) && void 0 !== Hm ? Hm : Px.blockTextureUrl(mm)
    }

    function lx(mm) {
      var Hm;
      return null !== (Hm = (0, yd.d)(mm)) && void 0 !== Hm ? Hm : mm
    }

    function Ix(mm) {
      const Hm = (0, Ax.f)();
      return null !== Hm && (null !== Hm.textureUrl(lx(mm)) || function(mm) {
        var Hm, Um;
        return null !== (Hm = null === (Um = Wd) || void 0 === Um ? void 0 : Um.blockModelIconModels(mm)) && void 0 !== Hm ? Hm : [mm]
      }(mm).some((mm => null !== Hm.modelUrl(mm))))
    }

    function Nx(mm) {
      return void 0 !== (0, ud.e)(mm) ? mm : /^[1-9][0-9]*$/.test(mm) ? (0, ud.i)(Number(mm)) : void 0
    }

    function sx(mm) {
      var Hm;
      if (mm.startsWith(Bx)) {
        var Um;
        const Hm = (0, yd.d)(mm.slice(5));
        return null !== (Um = void 0 === Hm ? null : ax(Hm)) && void 0 !== Um ? Um : Px.notFoundUrl()
      }
      return null !== (Hm = Px.particleUrl(mm)) && void 0 !== Hm ? Hm : Px.notFoundUrl()
    }

    function px(mm, Hm) {
      let {
        half: Um,
        pane: dm
      } = Hm;
      return dm ? "PaneBlock" : "StairsBlock" === mm ? mm : Um ? "SlabBlock" : "CubeBlock"
    }
    const Mx = {
        async blockIcon(mm) {
          var Hm;
          let {
            name: Um,
            size: dm,
            lineWidth: xm
          } = mm;
          await bx();
          const Am = null !== (Hm = Nx(Um)) && void 0 !== Hm ? Hm : Um,
            Dm = function(mm, Hm, Um) {
              return null !== Wd && Wd.hasBlockModelIcon(mm) ? Wd.getBlockModelIconUrl(mm, Hm, Um) : null
            }(Am, dm, xm);
          if (null !== Dm) return Dm;
          const Bm = gd(Am),
            Pm = (0, ud.e)(Am),
            Lm = void 0 === Pm || null === Lx ? void 0 : Lx.itemTypeNameOf(Pm);
          if (null === Px || void 0 === Bm) return "";
          const Fm = await xx(),
            hm = [Bm.top, Bm.left, Bm.right].some((mm => null === Rx(mm))),
            bm = hm ? await dx() : null;
          if (hm && null === bm) return "";
          const am = mm => {
              var Hm;
              const Um = kx(mm);
              if (null !== Um) return Um;
              const dm = function(mm, Hm) {
                var Um, dm, xm;
                return null !== (Um = null !== (dm = null !== (xm = Rx(mm)) && void 0 !== xm ? xm : null === Hm || void 0 === Hm ? void 0 : Hm.rotated[mm]) && void 0 !== dm ? dm : null === Hm || void 0 === Hm ? void 0 : Hm.animated[mm]) && void 0 !== Um ? Um : Px.notFoundUrl()
              }(mm, bm);
              return null !== (Hm = null === Fm || void 0 === Fm ? void 0 : Fm.cell(mm, dm)) && void 0 !== Hm ? Hm : dm
            },
            km = {
              top: am(Bm.top),
              left: am(Bm.left),
              right: am(Bm.right),
              itemType: px(Lm, Bm)
            },
            Rm = (0, Ax.d)(),
            lm = 0 === Rm ? Am : `${Am}#${Rm}`;
          return (await (0, Ed.c)()).drawBlockIconUrl(lm, dm, xm, (() => km))
        }
      },
      Kx = {
        itemIcon: function(mm) {
          var Hm, Um, xm, Am;
          if (null === Px) return bx(), dm.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(mm);
          if (zd(mm)) return {
            kind: "icon",
            url: null !== (Um = null !== (xm = null === (Am = (0, Ax.f)()) || void 0 === Am ? void 0 : Am.textureUrl(mm)) && void 0 !== xm ? xm : Px.ingameIconUrl(mm)) && void 0 !== Um ? Um : Px.notFoundUrl()
          };
          if (mm.startsWith(nd)) return {
            kind: "icon",
            url: sx(mm.slice(9))
          };
          if (0 === (0, ud.k)()) return (0, Jd.d)(), dm.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(mm);
          const Dm = null !== (Hm = Nx(mm)) && void 0 !== Hm ? Hm : mm,
            Bm = (0, ud.e)(Dm),
            Pm = void 0 === Bm ? void 0 : Lx.itemTypeNameOf(Bm);
          if (void 0 !== gd(Dm)) return {
            kind: "drawnBlock"
          };
          const Lm = function(mm) {
            var Hm;
            return null !== (Hm = ax(lx(mm))) && void 0 !== Hm ? Hm : Px.notFoundUrl()
          }(Dm);
          if (function(mm) {
              return null !== Wd && Wd.hasBlockModelIcon(mm)
            }(Dm) && !Ix(Dm)) return {
            kind: "model",
            url: Lm,
            drawn: Od(Dm)
          };
          if ("Gun" === Pm) return {
            kind: "gun",
            url: Lm
          };
          if (void 0 !== Bm && "GrayscaleArmour" === Lx.itemTypeOf(Bm) || Object.hasOwn(Zd.d, Dm)) {
            var Fm;
            const Hm = null !== (Fm = (0, Zd.g)(mm)) && void 0 !== Fm ? Fm : (0, Zd.g)(Dm);
            if (Hm) return {
              kind: "item",
              url: Lm,
              tint: Hm
            }
          }
          return {
            kind: "item",
            url: Lm
          }
        },
        hasIcon: function(mm) {
          return void 0 !== Nx(mm) || zd(mm) || mm.startsWith(nd)
        },
        isItemName: function(mm) {
          return void 0 !== Nx(mm)
        }
      };
    var Qx = Um(3166);
    let qx = !1,
      cx = null;

    function vx() {
      hm.l.subscribe("gamePlayable", (() => {
        !async function() {
          const mm = "static/media/itemsprites.517792f38297d544.bin";
          if (void 0 === mm || qx || null !== (0, Qx.q)()) return;
          qx = !0;
          try {
            const [Hm, {
              readItemSpriteSheet: dm
            }, {
              PacedItemSprites: xm
            }, {
              gunzipped: Am
            }, Dm] = await Promise.all([Xx(`${Um.p}${mm}`), Um.e(52).then((() => Um(66025))), Um.e(52).then((() => Um(66028))), Um.e(361).then((() => Um(55333))), (0, Dx.f)()]);
            cx = new xm(dm(await Am(Hm))), Dm.answerFromItemSpriteSheet(cx), (0, wm.i)(wm.d.get("gameState")) || cx.resume()
          } catch (Hm) {
            qx = !1, console.warn("[bloxd-wasm-client] the item sprite sheet did not load (the next join fetches it again)", Hm)
          }
        }()
      })), hm.l.subscribe("appManagerUpdated|gameState", (mm => {
        var Hm, Um;
        (0, wm.i)(mm) ? null === (Hm = cx) || void 0 === Hm || Hm.pause(): null === (Um = cx) || void 0 === Um || Um.resume()
      }))
    }
    async function Xx(mm) {
      const Hm = await fetch(mm);
      if (!Hm.ok) throw new Error(`HTTP ${Hm.status}`);
      return new Uint8Array(await Hm.arrayBuffer())
    }

    function tx() {
      (0, dm.installPageSources)({
        commands: {
          ...dm.DEFAULT_CLIENT_PAGE_SOURCES.commands,
          setChunkAddDistance: Pd.m,
          prewarmCreativeIcons: td
        },
        queries: Mx,
        lookups: {
          ...dm.DEFAULT_CLIENT_PAGE_SOURCES.lookups,
          ...Kx,
          kp: Pd.f,
          drawCallStats: Ld.k,
          iconsDrawAhead: cd
        }
      }), (0, Dd.d)(), bx(), (0, yH.isWebKit)() || (0, Bd.t)(), Nd || (Nd = !0, hm.l.subscribe("gameJoined", (() => {
        var mm;
        pd = !1, null === (mm = qd) || void 0 === mm || mm(), qd = null;
        for (const {
            name: Hm,
            slot: Um
          }
          of Kd.splice(0)) Um.asked.delete(Hm)
      })), hm.l.subscribe("gamePlayable", (() => {
        pd = !0, vd()
      })), dm.gameBridge.subscribe("inventory", vd), dm.gameBridge.subscribe("itemIconsVersion", (() => {
        Md.clear(), vd()
      }))), vx()
    }
    var jx = Um(456),
      Zx = Um(45178);

    function Cx(mm) {
      return mm.map(Math.floor).join(" ")
    }

    function nx(mm) {
      return null === mm.amount || 1 === mm.amount ? mm.name : `${mm.amount} ${mm.name}`
    }
    var ox = Um(44798);

    function zx(mm) {
      var Hm, Um, dm;
      if (!mm) return ox.d;
      const xm = mm.playerFeet();
      if (!xm) return "The player isn't in the world yet, so nothing in it can be seen.";
      const {
        slots: Am,
        heldSlot: Dm
      } = mm.inventory();
      return function(mm) {
        const Hm = [];
        null !== mm.game && Hm.push(`Game: ${mm.game}.`);
        const Um = null === mm.health ? "" : `, health ${Math.round(mm.health)}${null===mm.maxHealth?"":` of ${Math.round(mm.maxHealth)}`}`;
        Hm.push(`The player (the creator) stands at ${Cx(mm.position)}${Um}, ${mm.creative?"in":"not in"} creative mode.`);
        const dm = mm.slots[mm.heldSlot];
        Hm.push(dm ? `Holding (slot ${mm.heldSlot}): ${nx(dm)}.` : `Holding nothing (slot ${mm.heldSlot} is empty).`);
        const xm = mm.slots.flatMap(((mm, Hm) => mm ? [`slot ${Hm}: ${nx(mm)}`] : []));
        Hm.push(xm.length > 0 ? `Inventory: ${xm.join(", ")}.` : "Inventory: empty.");
        const Am = Hm => Math.hypot(Hm.position[0] - mm.position[0], Hm.position[1] - mm.position[1], Hm.position[2] - mm.position[2]),
          Dm = [...mm.nearby].sort(((mm, Hm) => Am(mm) - Am(Hm)));
        if (0 === Dm.length) Hm.push("No other players or mobs are near enough to see.");
        else {
          Hm.push("Near them, nearest first:");
          for (const mm of Dm.slice(0, 20)) {
            const Um = "player" === mm.kind ? `player "${mm.name||"?"}"` : mm.name && mm.name !== mm.kind ? `${mm.kind} "${mm.name}"` : mm.kind,
              dm = Math.round(Am(mm));
            Hm.push(`- ${Um} at ${Cx(mm.position)}, ${dm} block${1===dm?"":"s"} away`)
          }
          Dm.length > 20 && Hm.push(`- and ${Dm.length-20} more further away`)
        }
        return mm.droppedItems > 0 && Hm.push(`${mm.droppedItems} dropped item${1===mm.droppedItems?" is":"s are"} on the ground nearby.`), Hm.join("\n")
      }({
        game: null !== (Hm = (0, fH.b)().gameNameWithVariation) && void 0 !== Hm ? Hm : null,
        position: xm,
        health: null !== (Um = Lm.c.get("_health")) && void 0 !== Um ? Um : null,
        maxHealth: null !== (dm = Lm.c.get("_totalMaxHealth")) && void 0 !== dm ? dm : null,
        creative: !0 === Lm.c.get("creative"),
        heldSlot: Dm,
        slots: Am,
        nearby: mm.nearby(),
        droppedItems: mm.droppedItems()
      })
    }

    function Jx(mm) {
      if (null === mm || void 0 === mm || !mm.isCoreRunning) return null;
      const {
        api: Hm,
        chunks: Um,
        items: dm,
        tables: xm
      } = mm;
      return {
        playerFeet() {
          const mm = Hm.zN(Hm.localId);
          return null !== mm && void 0 !== mm && mm.every(Number.isFinite) ? mm : null
        },
        chunkBlocks: mm => Um.isLoaded(mm[0], mm[1], mm[2]) ? (mm, Hm, dm) => Um.XP(mm, Hm, dm) : null,
        blockName: mm => xm.nameOfId(mm),
        inventory: () => ({
          slots: dm.playerItems().map((mm => mm ? {
            name: mm.name,
            amount: mm.amount
          } : null)),
          heldSlot: dm.selectedSlot
        }),
        nearby() {
          const Um = [];
          for (let xm = 0; xm < Hm.idStr.length; xm++) {
            var dm;
            const Am = Hm.idStr[xm],
              Dm = Hm.serverIds[xm],
              Bm = Hm.kinds[xm];
            if (null === Am || Hm.isLocal(Dm) || Bm >>> nm.e !== nm.t.Lifeform) continue;
            const Pm = Hm.zN(Dm),
              Lm = jx.j[Bm & nm.f];
            Pm && void 0 !== Lm && Um.push({
              kind: "Player" === Lm ? "player" : Lm,
              name: null !== (dm = mm.clientApi.getEntityName(Am)) && void 0 !== dm ? dm : null,
              position: Pm
            })
          }
          return Um
        },
        droppedItems() {
          let mm = 0;
          for (let Um = 0; Um < Hm.idStr.length; Um++) null !== Hm.idStr[Um] && Hm.kinds[Um] >>> nm.e === nm.t.Item && mm++;
          return mm
        }
      }
    }
    const ux = {
        worldCodeAiChunk: mm => Promise.resolve(function(mm, Hm) {
          if (!mm) return ox.c;
          const Um = mm.playerFeet();
          if (!Um) return "The player isn't in the world yet, so no blocks can be seen.";
          const dm = Cm.h.Bb,
            xm = (0, Zx.h)(null !== Hm && void 0 !== Hm ? Hm : Um, dm),
            Am = mm.chunkBlocks(xm);
          return Am ? (0, Zx.b)(xm, dm, ((Hm, Um, dm) => {
            const xm = Am(Hm, Um, dm);
            return 0 === xm ? null : mm.blockName(xm).split("|")[0]
          }), Um) : `The chunk from ${xm.join(" ")} isn't loaded: only chunks near the player are. The player's feet are at ${Um.map(Math.floor).join(" ")}.`
        }(Jx((0, Dm.h)()), mm)),
        worldCodeAiGameState: () => Promise.resolve(zx(Jx((0, Dm.h)())))
      },
      Tx = function(mm) {
        const Hm = nU(),
          dm = nU(),
          xm = new Set,
          Am = new Set,
          Dm = () => {
            var Hm, Um;
            return null !== (Hm = null === (Um = mm.runtime()) || void 0 === Um ? void 0 : Um.currentViewer) && void 0 !== Hm ? Hm : null
          };
        let Bm = null,
          Pm = null;
        const Lm = (mm, Hm) => ({
            current: mm,
            watch(Um) {
              let dm = mm();
              return Hm.add((() => {
                const Hm = mm();
                Hm !== dm && (dm = Hm, Um(Hm))
              }))
            }
          }),
          Fm = mm => ({
            watch: Hm => (mm.add(Hm), () => {
              mm.delete(Hm)
            })
          }),
          am = mm => {
            const Hm = Dm(),
              Um = null === Hm || void 0 === Hm ? void 0 : Hm.view;
            Hm && Um && Hm.seek(Math.max(0, Math.min(Um.totalTicks - 1, Um.Rb + mm * Km.Rd)))
          },
          km = {
            replay: Lm((() => {
              var mm;
              const Hm = Dm(),
                Um = null !== (mm = null === Hm || void 0 === Hm ? void 0 : Hm.view) && void 0 !== mm ? mm : null;
              return null === Hm || null === Um || Um.state === Km.yd.None ? (Bm = null, null) : (Bm = (0, bm.n)(Bm, {
                id: Hm.id,
                Rb: Um.Rb,
                totalTicks: Um.totalTicks,
                gb: Km.Rd,
                playing: Um.state === Km.yd.Playing,
                speed: Um.speed,
                cameraMode: Um.cameraMode,
                freecam: "freecam" === Um.cameraMode
              }), Bm)
            }), Hm),
            replayEdits: Lm((() => {
              var mm;
              const Hm = Dm(),
                Um = null !== (mm = null === Hm || void 0 === Hm ? void 0 : Hm.view) && void 0 !== mm ? mm : null;
              return null === Hm || null === Um || Um.state === Km.yd.None ? (Pm = null, null) : (Pm = (0, bm.n)(Pm, {
                cameraKeyframes: [...Hm.keyframes],
                playbackMark: Um.mark,
                fileName: Hm.fileName,
                unsavedChanges: Hm.unsavedChanges,
                suggestSaveAs: Hm.suggestSaveAs
              }), Pm)
            }), Hm),
            replayRecorder: Lm((() => {
              var Hm, Um;
              return null !== (Hm = null === (Um = mm.runtime()) || void 0 === Um ? void 0 : Um.recorder.current) && void 0 !== Hm ? Hm : jU.e.states.replayRecorder.current()
            }), dm),
            replayVideoExporting: {
              current: XU.d,
              watch: mm => (0, hm.p)("replayViewer|videoExportChanged", (() => {
                mm((0, XU.d)())
              }))
            }
          },
          Rm = {
            replayUiActionRequested: Fm(Am),
            replayViewerRequested: Fm(xm)
          },
          lm = mm => {
            for (const Hm of xm) Hm(mm)
          },
          Im = () => {
            var dm;
            !0 === (null === (dm = Dm()) || void 0 === dm ? void 0 : dm.isOpen) && Promise.all([Um.e(139), Um.e(94)]).then((() => Um(66001))).then((Um => {
              let {
                startWasmReplayVideoExport: dm
              } = Um;
              return dm({
                viewer: Dm,
                canvas: () => {
                  var Hm, Um;
                  return null !== (Hm = null === (Um = mm.canvas) || void 0 === Um ? void 0 : Um.call(mm)) && void 0 !== Hm ? Hm : null
                },
                watchViewer: Hm.add,
                requestViewer: lm
              })
            }), (mm => {
              console.error("Couldn't load the video export", mm), kU.NotificationProvider.showAlertPopup({
                title: "Video export failed",
                subtitle: "Check your connection, then try again."
              })
            })).catch((mm => {
              console.error("The video export failed", mm)
            }))
          },
          Nm = {
            replayAction(mm) {
              if ((0, XU.d)()) return;
              const Hm = Dm();
              switch (mm) {
                case "replaySkipBack":
                  am(-1);
                  break;
                case "replaySkipForward":
                  am(1);
                  break;
                case "replaySpeedUp":
                case "replaySpeedDown":
                  null !== Hm && void 0 !== Hm && Hm.view && Hm.setSpeed((0, vU.k)(Hm.view.speed, "replaySpeedUp" === mm ? "up" : "down"));
                  break;
                case "replayRecordKeyframe":
                  null === Hm || void 0 === Hm || Hm.addKeyframe()
              }
            },
            setReplayPlaying(mm) {
              var Hm, Um;
              (0, XU.d)() || (mm ? null === (Hm = Dm()) || void 0 === Hm || Hm.play() : null === (Um = Dm()) || void 0 === Um || Um.pause())
            },
            seekReplay(mm) {
              var Hm;
              let {
                Rb: Um,
                ignorePlaybackMark: dm
              } = mm;
              null === (Hm = Dm()) || void 0 === Hm || Hm.seek(Um, null !== dm && void 0 !== dm && dm)
            },
            setReplayCameraMode(mm) {
              var Hm;
              null === (Hm = Dm()) || void 0 === Hm || Hm.setCameraMode(mm)
            },
            syncReplayCameraMode() {},
            setReplayCameraKeyframe(mm) {
              var Hm;
              null === (Hm = Dm()) || void 0 === Hm || Hm.setKeyframe(mm)
            },
            moveReplayCameraKeyframe(mm) {
              var Hm;
              let {
                from: Um,
                to: dm
              } = mm;
              null === (Hm = Dm()) || void 0 === Hm || Hm.moveKeyframe(Um, dm)
            },
            deleteReplayCameraKeyframes(mm) {
              var Hm;
              let {
                start: Um,
                end: dm
              } = mm;
              null === (Hm = Dm()) || void 0 === Hm || Hm.deleteKeyframes(Um, dm)
            },
            setReplayPlaybackMark(mm) {
              var Hm;
              null === (Hm = Dm()) || void 0 === Hm || Hm.setMark(mm)
            },
            playReplayFromStart() {
              var mm;
              null === (mm = Dm()) || void 0 === mm || mm.playFromStart()
            },
            cropReplay(mm) {
              var Hm, Um;
              let {
                start: dm,
                end: xm
              } = mm;
              return !(0, XU.d)() && (null !== (Hm = null === (Um = Dm()) || void 0 === Um ? void 0 : Um.crop(dm, xm)) && void 0 !== Hm && Hm)
            },
            holdReplayForShaderPackFailure(mm) {
              const Hm = Dm();
              Hm && (Hm.holdForShaderPackFailure(), function(mm) {
                Um.e(166).then((() => Um(43023))).then((Hm => {
                  let {
                    shaderPackPage: Um
                  } = Hm;
                  Um.block(mm)
                })).catch((mm => {
                  console.warn("[bloxd-wasm-client] the shader pack could not be blocked", mm)
                }))
              }(mm))
            },
            exportReplayVideo() {
              Im()
            },
            toggleRecording() {
              var Hm;
              null === (Hm = mm.runtime()) || void 0 === Hm || Hm.recorder.toggleRecording()
            },
            saveClip() {
              var Hm;
              null === (Hm = mm.runtime()) || void 0 === Hm || Hm.recorder.saveClip()
            },
            setRecorderPrefs(Hm) {
              var Um;
              let {
                clipping: dm,
                clipSeconds: xm
              } = Hm;
              null === (Um = mm.runtime()) || void 0 === Um || Um.recorder.setPrefs(dm, xm)
            },
            setReplayViewerOpen(Hm) {
              var Um;
              (0, XH.f)(Hm) && (null === (Um = mm.runtime()) || void 0 === Um || Um.recorder.viewerShown(Hm))
            },
            recordFlyingMiddleText(Hm) {
              var Um;
              let {
                content: dm,
                Hd: xm,
                angle: Am,
                Ud: Dm
              } = Hm;
              null === (Um = mm.runtime()) || void 0 === Um || Um.recorder.recordFlyingText(JSON.stringify(dm), xm, Am, Dm)
            },
            dragReplayCamera(Hm) {
              var Um;
              let {
                dx: dm,
                dy: xm
              } = Hm;
              null === (Um = mm.freecam()) || void 0 === Um || Um.drag(dm, xm)
            },
            moveReplayFreecam(Hm) {
              var Um;
              null === (Um = mm.freecam()) || void 0 === Um || Um.move(Hm)
            },
            holdReplayFreecamVertical(Hm) {
              var Um;
              let {
                action: dm,
                held: xm
              } = Hm;
              null === (Um = mm.freecam()) || void 0 === Um || Um.holdVertical(dm, xm)
            }
          },
          sm = mm => {
            var Hm;
            const Um = Dm(),
              dm = null !== (Hm = null === Um || void 0 === Um ? void 0 : Um.view) && void 0 !== Hm ? Hm : null;
            ZU.has(mm) ? (mm => {
              for (const Hm of Am) Hm(mm)
            })(mm) : CU.has(mm) ? Nm.replayAction(mm) : "replayPlayPause" === mm ? Um && dm && dm.state !== Km.yd.None && Nm.setReplayPlaying(dm.state !== Km.yd.Playing) : "replayChangeCameraMode" === mm ? null === Um || void 0 === Um || Um.cycleCameraMode() : "replayExit" === mm ? !0 === (null === Um || void 0 === Um ? void 0 : Um.inPlayback) && (0, fH.n)((0, tU.i)()) : "replayExportVideo" === mm && Im()
          };
        let pm = !1;
        return {
          states: km,
          events: Rm,
          commands: Nm,
          lookups: {
            replayCamera() {
              var Hm, Um, dm;
              return !0 !== (null === (Hm = Dm()) || void 0 === Hm ? void 0 : Hm.isOpen) ? null : null !== (Um = null === (dm = mm.cameraView) || void 0 === dm ? void 0 : dm.call(mm)) && void 0 !== Um ? Um : null
            },
            leaveGameReloadsPage() {
              var mm;
              return !0 === (null === (mm = Dm()) || void 0 === mm ? void 0 : mm.inPlayback)
            }
          },
          feed: {
            viewerChanged: () => {
              var mm;
              const Um = !0 === (null === (mm = Dm()) || void 0 === mm ? void 0 : mm.inPlayback);
              Um !== pm && (pm = Um, hm.l.Oh("connectedGameChanged")), Hm.fire()
            },
            recorderChanged: dm.fire,
            keyDown: mm => {
              var Hm;
              switch (mm) {
                case "recordGame":
                  return void Nm.toggleRecording();
                case "recordClip":
                  return void((0, XH.c)() || Nm.saveClip())
              }(0, XU.d)() || ("replayViewerOpen" !== mm ? mm.startsWith("replay") && ((0, XH.c)() || !0 === (null === (Hm = Dm()) || void 0 === Hm ? void 0 : Hm.inPlayback)) && sm(mm) : lm("toggle"))
            }
          }
        }
      }({
        runtime: xm.p,
        cameraView: () => {
          var mm;
          const Hm = null === (mm = (0, Dm.h)()) || void 0 === mm ? void 0 : mm.renderFrame;
          if (!Hm) return null;
          const [Um, dm, xm] = Hm.cameraPosition, [Am, Bm, Pm] = Hm.cameraDirection;
          return {
            position: [Um, dm, xm],
            direction: [Am, Bm, Pm]
          }
        },
        canvas: () => {
          var mm, Hm, Um;
          return null !== (mm = null === (Hm = (Um = (0, Am.K)()).canvas) || void 0 === Hm ? void 0 : Hm.call(Um)) && void 0 !== mm ? mm : null
        },
        freecam: xm.m
      }),
      ex = {
        states: {
          ...sH,
          ...qH.h,
          ...Tx.states,
          ...JU,
          ...mH
        },
        events: {
          ...pH,
          ...tm,
          ...qH.f,
          ...em.b,
          ...iU.h,
          ...Tx.events,
          ...uU,
          ...Tm.i
        },
        commands: {
          ...um,
          ...KH,
          ...Zm,
          ...qH.b,
          ...NU,
          ...YU,
          ...Tm.e,
          ...YH,
          ...Tx.commands,
          ...WU,
          ...HH,
          ...Ad,
          ...cH
        },
        queries: {
          ...qH.g,
          ...ux
        },
        lookups: {
          ...QH,
          ...Om,
          ...iU.k,
          ...Tx.lookups,
          ...Jm,
          ...cU,
          ...xd,
          ...UH
        }
      };

    function Sx() {
      (0, Bm.f)(Xm.j), (0, xm.r)(Tx.feed), (0, em.c)(), pU(), OU || (OU = !0, (0, Xm.h)(ym.t, (mm => {
        const Hm = (0, Vm.i)(ym.t, mm);
        (0, Vm.e)(Hm) && hm.l.Oh("showShopFromServer", {
          toggle: Hm.Fm,
          hm: Hm.hm
        }, !0)
      })), (0, Xm.h)(Mm.Nc.OverShopInfo, (mm => {
        const Hm = (0, Vm.m)(mm);
        (0, Vm.e)(Hm) && hm.l.Oh("overShopInfo", Hm.info, !0)
      })), (0, Xm.h)(Mm.Nc.ShowShopTutorial, (() => {
        hm.l.Oh("showShopTutorial", null, !0)
      }))), gU || (gU = !0, (0, Xm.e)((() => {
        var mm;
        (0, TU.resetLeaveEvents)(), null === (mm = yU) || void 0 === mm || mm(), yU = (0, Xm.b)() ? (0, SU.n)(Xm.b) : null, (0, Xm.b)() || hm.l.kR()
      })), (0, Xm.h)(Mm.Nc.SetCookie, (mm => {
        const Hm = (0, Vm.m)(mm),
          Um = (0, fH.b)().gameNameWithVariation;
        (0, Vm.e)(Hm) && "string" === typeof Hm.key && null !== Um && (0, eU.setCookie)(Um, Hm.key, Hm.value)
      })), (0, Xm.h)(Mm.Nc.LeaveValues, (mm => {
        const Hm = (0, Vm.m)(mm);
        if ((0, Vm.e)(Hm) && "string" === typeof Hm.leaveEventType) {
          const {
            leaveEventType: mm,
            category: Um,
            subCategory: dm,
            value: xm
          } = Hm;
          (0, TU.updateLeaveValue)({
            leaveEventType: mm,
            category: Um,
            subCategory: dm,
            value: xm
          })
        }
      })), (0, Xm.h)(Mm.Nc.CustomAnalyticsEvent, (mm => {
        const Hm = (0, Vm.m)(mm);
        if ((0, Vm.e)(Hm) && "string" === typeof Hm.cat1) {
          const {
            cat1: mm,
            cat2: Um,
            cat3: dm,
            value: xm
          } = Hm;
          (0, TU.logCustomAnalyticsEvent)({
            cat1: mm,
            cat2: Um,
            cat3: dm,
            value: xm
          })
        }
      })), (0, Xm.h)(Mm.Nc.ProgressionEvent, (mm => {
        const Hm = (0, Vm.m)(mm);
        if ((0, Vm.e)(Hm)) {
          const {
            type: mm,
            location1: Um,
            location2: dm,
            location3: xm,
            score: Am
          } = Hm;
          (0, TU.logProgressionEvent)({
            type: mm,
            location1: Um,
            location2: dm,
            location3: xm,
            score: Am
          })
        }
      })), (0, Xm.h)(Mm.Nc.ResourceEvent, (mm => {
        const Hm = (0, Vm.m)(mm);
        if ((0, Vm.e)(Hm)) {
          const {
            type: mm,
            resourceType: Um,
            amount: dm,
            category: xm,
            itemName: Am
          } = Hm;
          (0, TU.logResourceEvent)({
            type: mm,
            resourceType: Um,
            amount: dm,
            category: xm,
            itemName: Am
          })
        }
      })), (0, Xm.h)(Mm.Nc.LeaderboardResponse, (mm => {
        const Hm = (0, Vm.m)(mm);
        if ((0, Vm.e)(Hm)) {
          const {
            category: mm,
            timeframe: Um,
            seeTop: dm,
            data: xm
          } = Hm;
          hm.l.Oh("leaderboardResponse", {
            category: mm,
            timeframe: Um,
            seeTop: dm,
            data: xm
          })
        }
      })), (0, Xm.h)(ym.A, (mm => {
        const Hm = (0, Vm.i)(ym.A, mm);
        "string" === typeof Hm && (0, rU.b)(mm.conn, Hm)
      })), (0, Xm.h)(ym.B, (mm => {
        const Hm = (0, Vm.i)(ym.B, mm);
        "string" === typeof Hm && console.error(`[logErrorToConsole]: ${Hm}`)
      }))), Gm(), (0, iU.b)(), wH || (wH = !0, (0, Xm.h)(ym.k, (mm => {
        const Hm = (0, Vm.i)(ym.k, mm);
        void 0 !== Hm && (0, GH.k)(Hm)
      }))), BU(), SH(), AH || (AH = !0, (0, Am.v)(DH)), dm.gameBridge.attach(ex), tx()
    }
  },
  42512: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Dm,
      f: () => Bm
    });
    var dm = Um(42515);
    let xm = null,
      Am = null;

    function Dm() {
      return xm ??= Um.e(87).then((() => Um(45405))).catch((mm => {
        throw xm = null, mm
      })), xm
    }

    function Bm() {
      return Am ??= Promise.all([Dm(), (0, dm.f)()]).then((mm => {
        let [Hm] = mm;
        return Hm
      }), (mm => {
        throw Am = null, mm
      })), Am
    }
  },
  10457: (mm, Hm, Um) => {
    function dm(mm) {
      let Hm = Am[mm];
      const Um = mm.split(" ");
      if (Um.splice(Um.length - 2, 2), Um.length > 0) {
        const mm = Um.join(" "),
          dm = xm[mm];
        dm && (Hm = dm)
      }
      return Hm
    }
    Um.d(Hm, {
      d: () => Am,
      g: () => dm
    });
    const xm = {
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
      Am = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  43289: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Dm,
      f: () => xm,
      h: () => Am,
      i: () => Bm,
      k: () => Pm
    });
    var dm = Um(793);
    const xm = "Plugin|LobbyPromo|Offer",
      Am = "Plugin|LobbyPromo|Open",
      Dm = "Plugin|LobbyPromo|Close",
      Bm = "lobbyPromoShown";

    function Pm(mm) {
      if (null === mm || "object" !== typeof mm) return null;
      const Hm = mm.pack;
      return (0, dm.A)(Hm) ? {
        pack: Hm
      } : null
    }
  },
  10612: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => dm
    });
    const dm = {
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
  40065: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => dm,
      h: () => xm
    });
    const dm = "bedwarsQuickBuy",
      xm = ["damage", "protection", "generator"]
  },
  8615: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => dm
    });
    const dm = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);