export const id = 65;
export const ids = [65];
export const modules = {
  44901: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Ww,
      e: () => ow,
      i: () => Kw
    });
    const sw = 6e3;

    function Kw(ww, dw) {
      return [Math.floor(ww[0] / dw) * dw, Math.floor(ww[1] / dw) * dw, Math.floor(ww[2] / dw) * dw]
    }

    function ow(ww) {
      const dw = (null !== ww && void 0 !== ww ? ww : "").match(/-?\d+(?:\.\d+)?/g);
      return dw && dw.length >= 3 ? [Number(dw[0]), Number(dw[1]), Number(dw[2])] : null
    }

    function vw(ww, dw) {
      return ww === dw ? String(ww) : `${ww}-${dw}`
    }

    function Ow(ww, dw, xw, sw) {
      const Kw = [];
      let ow = new Map;
      for (let vw = ww[2]; vw < ww[2] + dw; vw++) {
        const Ow = new Map;
        let Ww = ww[0];
        for (; Ww < ww[0] + dw;) {
          const Kw = sw(Ww, xw, vw);
          let Sw = Ww;
          for (; Sw + 1 < ww[0] + dw && sw(Sw + 1, xw, vw) === Kw;) Sw++;
          if (null !== Kw) {
            const ww = `${Ww} ${Sw} ${Kw}`,
              dw = ow.get(ww);
            dw ? (dw.z1 = vw, ow.delete(ww), Ow.set(ww, dw)) : Ow.set(ww, {
              x0: Ww,
              x1: Sw,
              z0: vw,
              z1: vw,
              name: Kw
            })
          }
          Ww = Sw + 1
        }
        Kw.push(...ow.values()), ow = Ow
      }
      return Kw.push(...ow.values()), Kw.sort(((ww, dw) => ww.z0 - dw.z0 || ww.x0 - dw.x0)).map((ww => `x${vw(ww.x0,ww.x1)} z${vw(ww.z0,ww.z1)} ${ww.name}`))
    }

    function Ww(ww, dw, xw, Kw) {
      let ow = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : sw;
      const Ww = [ww[0] + dw - 1, ww[1] + dw - 1, ww[2] + dw - 1],
        Sw = null !== Kw && Kw.every(((dw, xw) => Math.floor(dw) >= ww[xw] && Math.floor(dw) <= Ww[xw])),
        Cw = [`The chunk from ${ww.join(" ")} to ${Ww.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
      null !== Kw && Cw.push(`The player's feet are at ${Kw.map(Math.floor).join(" ")}, ${Sw?"in this chunk":"outside this chunk"}.`);
      const Hw = [];
      for (let sw = ww[1]; sw <= Ww[1]; sw++) {
        const Kw = Ow(ww, dw, sw, xw).join("; "),
          ow = Hw[Hw.length - 1];
        (null === ow || void 0 === ow ? void 0 : ow.boxes) === Kw ? ow.to = sw : Hw.push({
          from: sw,
          to: sw,
          boxes: Kw
        })
      }
      const bw = Hw.filter((ww => "" !== ww.boxes));
      0 === bw.length && Cw.push("It is all air.");
      let mw = Cw.join("\n").length;
      for (const sw of bw) {
        const ww = `y${vw(sw.from,sw.to)}: ${sw.boxes}`;
        if (mw += ww.length + 1, mw > ow) {
          Cw.push(`Cut short: the layers from y${sw.from} up aren't shown, as there are too many blocks.`);
          break
        }
        Cw.push(ww)
      }
      return Cw.join("\n")
    }
  },
  13565: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Kw
    });
    var sw = xw(14);

    function Kw() {
      return !sw.c.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  43146: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => vw,
      d: () => ow,
      f: () => Kw
    });
    const sw = [.25, .5, 1, 2, 4, 8, 16];

    function Kw(ww, dw) {
      const xw = sw;
      let Kw = xw.indexOf(ww);
      return -1 === Kw && (Kw = xw.findIndex((dw => dw >= ww)), -1 === Kw && (Kw = xw.length - 1)), "up" === dw ? xw[Math.min(Kw + 1, xw.length - 1)] : xw[Math.max(Kw - 1, 0)]
    }

    function ow(ww) {
      return ww <= sw[0]
    }

    function vw(ww) {
      return ww >= sw[sw.length - 1]
    }
  },
  13484: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Ow,
      e: () => Cw,
      f: () => vw,
      h: () => Ww,
      l: () => Sw,
      p: () => Hw
    });
    var sw = xw(17),
      Kw = xw(2849);

    function ow() {
      var ww, dw;
      return null !== (ww = null === (dw = Kw.c.get("_spectatorHud")) || void 0 === dw ? void 0 : dw.watchingId) && void 0 !== ww ? ww : null
    }

    function vw() {
      return null !== ow()
    }

    function Ow() {
      var ww;
      return null !== (null !== (ww = Kw.c.get("_spectatorHud")) && void 0 !== ww ? ww : null)
    }

    function Ww(ww) {
      return function() {
        vw() || ww(...arguments)
      }
    }

    function Sw(ww) {
      const dw = Ww(ww),
        xw = [(0, sw.q)("yourAttackHit", dw), (0, sw.q)("damagedByOtherPlayer", dw), (0, sw.q)("localGunHitmarker", ww)];
      return () => {
        for (const ww of xw) ww()
      }
    }

    function Cw(ww, dw) {
      if (null === ww || void 0 === ww) return !1;
      const xw = ow();
      return null === xw ? dw(ww) : `${ww}` === `${xw}`
    }

    function Hw(ww) {
      let dw = ow();
      return Kw.c.subscribe("_spectatorHud", (() => {
        const xw = ow();
        xw !== dw && (dw = xw, ww(xw))
      }))
    }
  },
  42284: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Ow,
      g: () => vw
    });
    var sw = xw(6871);
    let Kw = null,
      ow = null;

    function vw() {
      return ow ??= xw.e(309).then((() => xw(42112))).then((ww => {
        let {
          ITEM_SPRITES: dw,
          ITEM_SPRITES_WITHOUT_FILE: xw,
          ITEM_FILES_WITHOUT_SPRITE: ow
        } = ww;
        Kw = function(ww, dw, xw) {
          const Kw = new Set,
            ow = (0, sw.t)(dw);
          let vw = 0;
          for (const [sw, Ow] of ww.entries()) sw === ow[vw] ? vw++ : Kw.add(Ow);
          if ("" !== xw)
            for (const Ow of xw.split(sw.r)) Kw.add(Ow);
          return Kw
        }(dw.split(sw.r), xw, ow)
      }), (ww => {
        throw ow = null, ww
      })), ow
    }

    function Ow(ww) {
      var dw, xw;
      return null !== (dw = null === (xw = Kw) || void 0 === xw ? void 0 : xw.has(ww)) && void 0 !== dw && dw
    }
  },
  8500: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Iw,
      f: () => Mw
    });
    var sw = xw(1825),
      Kw = xw(17);
    var ow = xw(161);
    var vw = xw(476);
    var Ow = xw(4964),
      Ww = xw(8507),
      Sw = xw(8531),
      Cw = xw(8301);
    class Hw {
      constructor(ww, dw, xw, sw, Kw, ow) {
        this.id = ww, this.type = dw, this.parameters = xw, this.tearDownNotification = sw, this.onDonePromise = Kw, this.resolveRequest = ow
      }
    }
    const bw = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class mw {
      constructor(ww, dw, xw, sw, Kw, ow) {
        this.id = ww, this.type = dw, this.parameters = xw, this.resolveRequest = sw, this.onDonePromise = Kw, this.tearDownNotification = ow, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const vw = Mw[dw];
        if (!vw) throw console.error(`No QTE implementation registered for type: ${dw}`), new Error(`No QTE implementation registered for type: ${dw}`);
        this.implementation = new vw(xw, (ww => {
          this.isCompleted = !0, this.resolveRequest(ww)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = Kw.m.subscribe("QTEMouseState", (ww => {
          let {
            isDown: dw
          } = ww;
          this.isCompleted || this.implementation.handleMouseInput(dw)
        })), this.stopInputActions = (0, Sw.i)((ww => {
          this.isCompleted || !bw.has(ww.action) && !(0, Sw.e)(ww) || this.implementation.handleMouseInput(ww.down)
        })), this.tickSub = Kw.m.subscribe("noaTick", (ww => {
          if (this.isCompleted) return;
          const dw = ww / 1e3;
          this.implementation.handleTick(dw)
        })), this.stopShellTicks = (0, Ww.z)((() => {
          this.isCompleted || this.implementation.handleTick(Ow.r / 1e3)
        }))
      }
      cleanup() {
        var ww, dw;
        this.mouseSub && (Kw.m.unsubscribe(this.mouseSub), this.mouseSub = null), null === (ww = this.stopInputActions) || void 0 === ww || ww.call(this), this.stopInputActions = null, null === (dw = this.stopShellTicks) || void 0 === dw || dw.call(this), this.stopShellTicks = null, this.tickSub && (Kw.m.unsubscribe(this.tickSub), this.tickSub = null)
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
    const Dw = new sw.b,
      Yw = new Map;
    let tw = null;
    const Mw = {
      progressBar: class {
        constructor(ww, dw, xw) {
          var sw, Kw, ow, vw;
          this.resolveRequest = dw, this.tearDownNotification = xw, this.progress = 0, this.kK = void 0, this.QK = void 0, this.RK = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const Ow = ww;
          this.kK = null !== (sw = Ow.kK) && void 0 !== sw ? sw : .075, this.QK = null !== (Kw = Ow.QK) && void 0 !== Kw ? Kw : 1, this.progress = null !== (ow = Ow.lK) && void 0 !== ow ? ow : 30, this.RK = null !== (vw = Ow.RK) && void 0 !== vw && vw, this.parameters = Ow
        }
        handleMouseInput(ww) {
          ww && !this.isCompleted && (this.clickCount++, this.progress += this.QK, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.kK, this.RK && this.progress <= 0) this.complete(!1);
            else if (this.progress <= 0) this.progress = 0;
          else if (this.progress >= 100) return void this.complete(!0)
        }
        complete(ww) {
          this.isCompleted = !0, this.resolveRequest(ww)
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
        constructor(ww, dw, xw) {
          var sw;
          this.resolveRequest = dw, this.tearDownNotification = xw, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = ww, this.timeWindowMs = null !== (sw = this.parameters.GK) && void 0 !== sw ? sw : 3e3, this.startTime = Date.now()
        }
        handleMouseInput(ww) {
          if (!ww || this.isCompleted) return;
          Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
        }
        handleTick() {
          if (this.isCompleted) return;
          Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
        }
        complete(ww) {
          this.isCompleted = !0, this.resolveRequest(ww)
        }
        getState() {
          const ww = Date.now() - this.startTime,
            dw = Math.max(0, this.timeWindowMs - ww);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: dw,
              GK: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(ww, dw, xw) {
          var sw;
          this.resolveRequest = dw, this.tearDownNotification = xw, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const Kw = ww;
          this.parameters = {
            ...Kw,
            BK: ow.d.clamp(Kw.BK, .05, 1)
          }, this.progress = null !== (sw = Kw.lK) && void 0 !== sw ? sw : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        handleMouseInput(ww) {
          this.isMouseDown = ww
        }
        handleTick(ww) {
          this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(ww))
        }
        updateMover() {
          this.ticksUntilDirectionChange--, (this.ticksUntilDirectionChange <= 0 || Math.abs(this.moverPosition - this.moverTarget) < .02) && this.pickNewMoverTarget();
          const ww = Math.sign(this.moverTarget - this.moverPosition);
          this.moverPosition += ww * this.parameters.LK * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const ww = ow.d.clamp(1 - .7 * this.parameters.gK, 0, 1.4);
          return Math.floor(60 * ww + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.wo : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = ow.d.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const ww = this.parameters.BK / 2,
            dw = ww,
            xw = 1 - ww;
          this.catchZonePosition <= dw ? (this.catchZonePosition = dw, this.catchZoneVelocity = 0) : this.catchZonePosition >= xw && (this.catchZonePosition = xw, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const ww = this.parameters.BK / 2;
          return this.moverPosition >= this.catchZonePosition - ww && this.moverPosition <= this.catchZonePosition + ww
        }
        updateProgress(ww) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.xo * ww : this.progress -= this.parameters.Ko * ww, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.RK && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
        }
        complete(ww) {
          this.isCompleted = !0, this.resolveRequest(ww)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              catchZonePosition: this.catchZonePosition,
              BK: this.parameters.BK,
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
        constructor(ww, dw, xw) {
          var sw, Kw, vw, Ow, Ww;
          this.resolveRequest = dw, this.tearDownNotification = xw, this.startTime = void 0, this.speed = void 0, this.vo = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const Sw = ww;
          this.parameters = {
            ...Sw,
            speed: null !== (sw = Sw.speed) && void 0 !== sw ? sw : .5,
            vo: ow.d.clamp(Sw.vo, .05, 1),
            label: null !== (Kw = Sw.label) && void 0 !== Kw ? Kw : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (vw = Sw.icon) && void 0 !== vw ? vw : null,
            scale: null !== (Ow = Sw.scale) && void 0 !== Ow ? Ow : 1,
            rotation: null !== (Ww = Sw.rotation) && void 0 !== Ww ? Ww : 0
          }, this.speed = this.parameters.speed, this.vo = this.parameters.vo, this.startTime = Date.now()
        }
        handleMouseInput(ww) {
          if (ww) {
            this.updateMarkerPosition();
            const ww = Math.abs(this.markerPosition - .5) <= this.vo / 2;
            this.complete(ww)
          }
        }
        handleTick() {
          this.isCompleted || this.updateMarkerPosition()
        }
        updateMarkerPosition() {
          const ww = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
          this.markerPosition = ww <= .5 ? 2 * ww : 2 - 2 * ww
        }
        complete(ww) {
          this.isCompleted = !0, this.resolveRequest(ww)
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
        constructor(ww, dw, xw) {
          this.resolveRequest = dw, this.tearDownNotification = xw, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = ww, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(ww) {
          if (!ww || this.isCompleted) return;
          const dw = this.getOuterCircleProgress();
          if (dw <= this.parameters.Ho && dw >= -this.parameters.Ho) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.Wo) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, vw.J)(this.parameters.bo) && this.misses > this.parameters.bo ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.Ho && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.Co
        }
        complete(ww) {
          this.isCompleted = !0, this.resolveRequest(ww)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              outerCircleProgress: this.getOuterCircleProgress(),
              successes: this.successes,
              Wo: this.parameters.Wo,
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

    function nw() {
      (0, Cw.j)(Ow.v.Qte, tw ? Ow.v.Qte : 0), tw ? Kw.m.Mb("qteStateUpdated", tw.getState()) : Kw.m.Mb("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class Vw {
      constructor(ww, dw) {
        this.resultPromise = ww, this.tearDownQTE = dw
      }
      static create(ww, dw, xw) {
        const sw = Promise.race([ww, dw]);
        return new Vw(sw, xw)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class Iw {
      static queueQTE(ww, dw, xw) {
        let sw, Kw;
        const ow = new Promise((ww => {
            sw = ww
          })),
          vw = new Promise((ww => {
            Kw = () => {
              ww("qteTornDown")
            }
          })),
          Ow = Promise.race([ow, vw]).then((() => {})),
          Ww = new Hw(ww, dw, xw, Kw, Ow, sw);
        return Yw.set(ww, Ww), Dw.enqueue(Ww), tw || this.processNextQTE(), Vw.create(ow, vw, Kw)
      }
      static async processNextQTE() {
        if (tw || Dw.isEmpty()) return void(Dw.isEmpty() && tw && (tw = null, nw()));
        const ww = await Dw.dequeue();
        if (!Yw.has(ww.id)) return void await this.processNextQTE();
        Yw.delete(ww.id);
        const dw = new mw(ww.id, ww.type, ww.parameters, ww.resolveRequest, ww.onDonePromise, ww.tearDownNotification);
        tw = dw, nw();
        try {
          await dw.waitUntilDone()
        } catch (xw) {
          console.error("Error while waiting for QTE to resolve:", xw.stack)
        }
        tw === dw && (tw.cleanup(), tw = null, nw()), await this.processNextQTE()
      }
      static cancelQTE(ww) {
        if (tw && tw.id === ww) return tw.tearDown(), tw = null, nw(), void this.processNextQTE();
        const dw = Yw.get(ww);
        dw && (Yw.delete(ww), dw.tearDownNotification())
      }
      static getCurrentState() {
        return tw ? tw.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        tw && (tw.tearDown(), tw = null), Yw.forEach(((ww, dw) => {
          this.cancelQTE(dw)
        })), Dw.emptyQueue(), Yw.clear(), nw()
      }
    }
  },
  13918: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => ow
    });
    let sw = null,
      Kw = null;

    function ow() {
      return sw ??= Promise.all([xw.e(312), xw.e(1)]).then((() => xw(45021))).then((ww => (Kw = ww, ww)), (ww => {
        throw sw = null, ww
      })), sw
    }
  },
  13472: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Kw
    });
    var sw = xw(1622);

    function Kw(ww, dw) {
      var xw, Kw;
      try {
        const xw = (0, sw.b)();
        if ("function" === typeof xw) {
          const sw = new xw(ww, dw);
          if (sw.type === ww) return sw
        }
      } catch {}
      const ow = document.createEvent("Event");
      return ow.initEvent(ww, null !== (xw = null === dw || void 0 === dw ? void 0 : dw.bubbles) && void 0 !== xw && xw, null !== (Kw = null === dw || void 0 === dw ? void 0 : dw.cancelable) && void 0 !== Kw && Kw), ow
    }
  },
  44845: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      attachPlayGameSources: () => RK,
      playGameSources: () => QK
    });
    var sw = xw(2826),
      Kw = xw(43340),
      ow = xw(8507),
      vw = xw(42468),
      Ow = xw(44821),
      Ww = xw(5004),
      Sw = xw(2849);

    function Cw(ww) {
      return (0, Ww.e)(Sw.c.get("_spectatorHud"), ww, Sw.c.get(ww))
    }
    var Hw = xw(17),
      bw = xw(2864);
    const mw = (0, bw.l)((function() {
        var ww, dw, xw, sw;
        return {
          health: null !== (ww = Cw("_health")) && void 0 !== ww ? ww : null,
          maxHealth: null !== (dw = Cw("_totalMaxHealth")) && void 0 !== dw ? dw : null,
          shield: null !== (xw = Cw("_shield")) && void 0 !== xw ? xw : null,
          maxShield: null !== (sw = Cw("maxShield")) && void 0 !== sw ? sw : null
        }
      }), [], (0, bw.j)("_health", "_totalMaxHealth", "_shield", "maxShield", "_spectatorHud")),
      Dw = [{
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

    function Yw(ww, dw) {
      return Dw[(ww ? 2 : 0) + (dw ? 1 : 0)]
    }
    const tw = (0, bw.l)((function() {
      var ww;
      return null !== (ww = Cw("_aura")) && void 0 !== ww ? ww : null
    }), [], (0, bw.j)("_aura", "_spectatorHud"));
    const Mw = (0, bw.d)("chatRemoved");
    class nw {
      constructor() {
        this.shown = null, this.needed = null, this.neededSince = 0
      }
      update(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const xw = this.shown;
        return ww !== this.needed && (this.needed = ww, this.neededSince = dw, null === ww && (this.shown = null)), this.shown !== this.needed && dw - this.neededSince > 200 && (this.shown = this.needed), this.shown !== xw
      }
    }

    function Vw(ww) {
      return [{
        translationKey: `touchKeys:${ww}`
      }]
    }
    const Iw = {
      open: Vw("open"),
      close: Vw("close"),
      milk: Vw("milk"),
      shear: Vw("shear"),
      tame: Vw("tame"),
      feed: Vw("feed"),
      ride: Vw("ride")
    };
    var Nw = xw(8527),
      Pw = xw(8524),
      yw = xw(44478),
      Ew = xw(44498),
      fw = xw(44852),
      Jw = xw(44487);
    (0, Jw.l)(Nw.Wc.Chat, (ww => {
      if (ww.payloadKind !== Pw.Cc.Msgpack) return;
      const dw = function(ww) {
        if (null === ww || "object" !== typeof ww || !("content" in ww)) return null;
        const {
          chatMsgId: dw,
          worldCodeLineId: xw,
          content: sw,
          chatterEId: Kw,
          chatterObjectsToReplay: ow,
          worldCodeOutput: vw
        } = ww;
        return {
          serverChatMsgId: null !== dw && void 0 !== dw ? dw : void 0,
          worldCodeLineId: null !== xw && void 0 !== xw ? xw : void 0,
          content: sw,
          chatterEId: void 0 === Kw || null === Kw ? void 0 : String(Kw),
          chatterObjectsToReplay: ow,
          worldCodeOutput: null !== vw && void 0 !== vw ? vw : void 0
        }
      }((0, yw.c)(ww.payload));
      null !== dw && Hw.m.Mb("chat", dw, !0)
    })), (0, Jw.l)(Nw.Wc.ChatRemoved, (ww => {
      if (ww.payloadKind === Pw.Cc.Msgpack) {
        const {
          chatMsgId: dw
        } = (0, yw.c)(ww.payload);
        Hw.m.Mb("chatRemoved", dw, !0)
      }
    }));
    const pw = {
      chatReceived: (Tw = function(ww) {
        var dw, xw, sw;
        return {
          id: ww,
          name: null !== (dw = fw.g.getName(ww)) && void 0 !== dw ? dw : null,
          local: (0, Ew.c)() === ww,
          profileEffect: null !== (xw = null === (sw = (0, fw.h)(ww)) || void 0 === sw ? void 0 : sw.profileEffect) && void 0 !== xw ? xw : null
        }
      }, {
        watch: ww => (0, Hw.q)("chat", (dw => {
          let {
            serverChatMsgId: xw,
            worldCodeLineId: sw,
            content: Kw,
            chatterEId: ow,
            chatterObjectsToReplay: vw,
            worldCodeOutput: Ow
          } = dw;
          null !== Ow && void 0 !== Ow && Ow.consoleOnly || ww({
            serverChatMsgId: null !== xw && void 0 !== xw ? xw : null,
            worldCodeLineId: null !== sw && void 0 !== sw ? sw : null,
            content: Kw,
            author: ow ? Tw(ow) : null,
            hiddenFromReplay: !0 === vw
          })
        }))
      }),
      chatRemoved: Mw
    };
    var Tw;
    const Uw = {
      sendChatMessage(ww) {
        var dw, xw;
        let {
          yO: sw,
          channelName: Kw
        } = ww;
        return null !== (dw = null === (xw = (0, vw.i)()) || void 0 === xw ? void 0 : xw.clientApi.sendChat(sw, Kw)) && void 0 !== dw && dw
      }
    };
    var iw = xw(952),
      aw = xw(44435),
      Aw = xw(2792);
    const jw = [0, 0, 0],
      hw = {
        codeBlockClickable(ww) {
          var dw;
          const xw = (0, vw.i)();
          if (null === xw || void 0 === xw || !xw.isSessionLive) return !1;
          const sw = xw.api;
          if (0 !== (aw.u.playerFlags(sw.apiView, 0) & aw.Td.Crouching)) return !1;
          const Kw = sw.queries.directorEntity(sw.localId) >= aw.wb.BYTES ? sw.memoryData(sw.scratch(), aw.wb.BYTES, 8, "the local player's DirectorEntity") : null;
          if (null === Kw) return !1;
          for (let ow = 0; ow < 3; ow++) jw[ow] = aw.wb.feet(Kw, 0, ow);
          return jw[1] += aw.wb.eyeHeight(Kw, 0),
            function(ww, dw, xw) {
              return (0, Aw.o)(ww, dw) < xw
            }(jw, ww, null !== (dw = Sw.c.get("blockReach")) && void 0 !== dw ? dw : iw.f.uD)
        }
      },
      qw = {
        clickCodeBlock(ww) {
          var dw;
          null === (dw = (0, vw.i)()) || void 0 === dw || dw.clickCodeBlock(ww)
        }
      };
    var uw = xw(44455),
      rw = xw(44855),
      lw = xw(156);
    const kw = ["description", "label"];
    var Qw = xw(8500),
      Rw = xw(44466),
      zw = xw(44449),
      ew = xw(44471);

    function Gw(ww) {
      if (null === ww) return null;
      const dw = [];
      for (const xw of ww) {
        const ww = Object.keys(xw)[0];
        if ("Cs" === ww) {
          const {
            str: ww,
            style: sw,
            clickableUrl: Kw
          } = xw.Cs, ow = Object.keys(ww)[0], vw = ww[ow];
          "string" !== ow && "styledEntityName" !== ow && "styledTranslatedText" !== ow || dw.push({
            str: vw,
            style: sw,
            clickableUrl: Kw
          })
        } else dw.push(xw[ww])
      }
      return dw
    }
    const Fw = {
      screenPos(ww) {
        var dw, xw;
        return null !== (dw = null === (xw = (0, vw.i)()) || void 0 === xw ? void 0 : xw.renderFrame.projectWorldPosToScreenPos(ww)) && void 0 !== dw ? dw : {
          x: 0,
          y: 0
        }
      }
    };
    let Zw = !1;

    function Xw() {
      Zw || (Zw = !0, (0, Jw.l)(Nw.Wc.ProgressBarUpdate, (ww => {
        const dw = (0, ew.f)(ww);
        (0, ew.b)(dw) && Hw.m.Mb("progressBarUpdate", dw, !0)
      })), (0, Jw.l)(Rw.t, (ww => {
        const dw = (0, ew.d)(Rw.t, ww);
        dw && Hw.m.Mb("middleScreenBarInitiate", {
          duration: dw.Bv,
          Lv: dw.Lv,
          horizBarRemOffset: dw.gv
        }, !0)
      })), (0, Jw.l)(Nw.Wc.RemoveMiddleScreenBar, (() => {
        Hw.m.Mb("middleScreenBarRemove")
      })), (0, Jw.l)(Rw.ab, (ww => {
        const dw = (0, ew.d)(Rw.ab, ww);
        if (dw) {
          var xw;
          const ww = dw.Wv ? null === (xw = (0, vw.i)()) || void 0 === xw ? void 0 : xw.renderFrame.projectDirectionToScreenPos(dw.Wv) : void 0;
          Hw.m.Mb("sendHitmarker", {
            Ov: dw.Ov,
            screenPos: ww
          }, !0)
        }
      })), (0, Jw.l)(Rw.db, (ww => {
        const dw = (0, ew.d)(Rw.db, ww);
        if (dw) {
          const {
            id: ww,
            position: xw,
            style: sw,
            aK: Kw,
            jK: ow
          } = dw;
          Hw.m.Mb("setDirectionArrow", {
            id: ww,
            position: xw,
            style: sw,
            text: Gw(Kw),
            jK: ow
          }, !0)
        }
      })), (0, Jw.l)(Rw.d, (ww => {
        const dw = (0, ew.d)(Rw.d, ww);
        dw && Hw.m.Mb("clearDirectionArrow", {
          id: dw.id
        }, !0)
      })), (0, Jw.l)(Rw.m, (ww => {
        const dw = (0, ew.d)(Rw.m, ww);
        dw && Hw.m.Mb("flyingMiddleMessage", {
          content: Gw(dw.Ss),
          bs: dw.bs,
          Ds: dw.Ds
        }, !0)
      })), (0, Jw.l)(Nw.Wc.WorldVariation, (ww => {
        const dw = (0, ew.f)(ww);
        if ("string" === typeof dw) {
          const ww = dw === lw.f ? null : {
            message: `Currently loaded as variation: ${dw}`,
            type: "Warning"
          };
          Hw.m.Mb("showPermanentBottomMessage", ww, !0)
        }
      })), (0, Jw.l)(Rw.H, (ww => {
        const dw = (0, ew.d)(Rw.H, ww);
        dw && function(ww, dw) {
          const {
            type: xw,
            params: sw
          } = function(ww) {
            const dw = ww.type;
            return {
              type: dw,
              params: ww[dw]
            }
          }(dw), Kw = {
            ...sw
          };
          for (const ow of kw) Kw[ow] && (Kw[ow] = Gw(Kw[ow]));
          Qw.c.queueQTE(ww, xw, Kw).getResult().then((dw => {
            var xw;
            "boolean" === typeof dw && (null === (xw = (0, vw.i)()) || void 0 === xw || xw.send(zw.e.QteResponse, {
              qteId: ww,
              qteResponse: dw
            }))
          }))
        }(dw.id, dw.hK)
      })), (0, Jw.l)(Rw.S, (ww => {
        const dw = (0, ew.d)(Rw.S, ww);
        "number" === typeof dw && Qw.c.cancelQTE(dw)
      })), (0, Jw.h)((() => {
        Qw.c.reset()
      })), (0, Jw.j)((() => {
        Qw.c.reset()
      })), (0, Jw.l)(Nw.Wc.EditItemCraftingRecipes, (ww => {
        const dw = (0, ew.f)(ww);
        (0, ew.b)(dw) && Hw.m.Mb("craftingRecipesEdited", {
          itemName: dw.craftingRecipeItemName,
          recipesForItem: dw.recipesForItem
        })
      })), (0, Jw.l)(Rw.Q, (ww => {
        const dw = (0, ew.d)(Rw.Q, ww);
        dw && Hw.m.Mb("craftingRecipesEdited", {
          itemName: dw.Cw,
          recipesForItem: []
        })
      })))
    }
    var Bw = xw(14);
    const Lw = [{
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

    function gw(ww) {
      return aw.u.playerFlags(ww.api.apiView, 0)
    }
    const wd = {
        freeCamera: (0, Ew.b)((ww => () => {
          const dw = ww.isSessionLive && 0 !== (gw(ww) & aw.Td.FreeCamMoves),
            xw = ww.freeCameraAllowed() && null === Bw.c.get("scriptedCameraFacing");
          return Lw[(xw ? 2 : 0) + (dw ? 1 : 0)]
        }), Lw[0], (ww => (0, ow.v)(ww)))
      },
      dd = {
        setFreeCameraMovesFly: ww => {
          var dw;
          null === (dw = (0, vw.i)()) || void 0 === dw || dw.setFreeCameraMovesFly(ww)
        }
      },
      xd = {
        freeCameraPos: () => {
          const ww = (0, vw.i)();
          return null !== ww && void 0 !== ww && ww.isSessionLive && ww.renderFrame.hasView && 0 !== (gw(ww) & aw.Td.FreeCam) ? ww.renderFrame.cameraPosition : null
        }
      };
    var sd = xw(2805);
    let Kd = !1,
      od = !1;

    function vd() {
      const ww = (0, vw.i)();
      if (null === ww || void 0 === ww || !ww.isSessionLive) return void(Kd = !1);
      const dw = 0 !== (aw.u.playerFlags(ww.api.apiView, 0) & aw.Td.FreeCam);
      dw !== Kd && (Kd = dw, function(ww) {
        var dw, xw;
        const sw = (0, sd.l)(null !== (dw = null === (xw = sd.v.toggleFreeCam) || void 0 === xw ? void 0 : xw[0]) && void 0 !== dw ? dw : null);
        Hw.m.Mb("showBottomMessage", {
          message: `Free Camera ${ww?"Enabled":"Disabled"}${sw?` - Press ${sw} to toggle`:""}`,
          timeoutLength: 2e3,
          type: "Warning"
        })
      }(dw))
    }
    var Od = xw(161),
      Wd = xw(10386);
    var Sd = xw(44864),
      Cd = xw(44493);
    const Hd = {
      interactPrompt: null,
      blockText: null,
      neededTool: null
    };
    let bd = "off";

    function md(ww) {
      var dw;
      return null === ww ? null : {
        label: null !== (dw = (0, Sd.b)(ww, "interactionPrompt")) && void 0 !== dw ? dw : null
      }
    }
    const Dd = new Map([
      [aw.zc.Open, {
        label: Iw.open
      }],
      [aw.zc.Close, {
        label: Iw.close
      }],
      [aw.zc.Milk, {
        label: Iw.milk
      }],
      [aw.zc.Shear, {
        label: Iw.shear
      }],
      [aw.zc.Tame, {
        label: Iw.tame
      }],
      [aw.zc.Feed, {
        label: Iw.feed
      }],
      [aw.zc.Ride, {
        label: Iw.ride
      }]
    ]);
    class Yd {
      constructor() {
        this.target = Hd, this.eW = aw.qd, this.optionName = null, this.pickaxe = new nw
      }
      read(ww) {
        var dw;
        const xw = aw.u.targetBlockId(ww.api.apiView, 0);
        xw !== this.eW && (this.eW = xw, this.optionName = xw === aw.qd ? null : `${ww.tables.getMetaInfo(xw).rootName}CrosshairText`);
        const sw = null === this.optionName ? null : null !== (dw = ww.tables.getClientOption(this.optionName)) && void 0 !== dw ? dw : null;
        this.pickaxe.update(function(ww, dw) {
          var xw, sw, Kw;
          if (0 === (aw.u.playerFlags(ww.api.apiView, 0) & aw.Td.Breaking) || dw === aw.qd || 0 === dw) return null;
          const {
            tables: ow
          } = ww;
          if (!0 === ow.getClientOption("creative")) return null;
          const vw = ow.nameOfId(dw),
            Ow = null === (xw = ww.items.held()) || void 0 === xw ? void 0 : xw.name,
            Ww = null !== (sw = ow.getItemStat(vw, "harvestLevel")) && void 0 !== sw ? sw : 0;
          return (0, Od.kc)({
            blockHarvestType: ow.getDefaultItemStat(vw, "harvestType"),
            blockHarvestLevel: ow.getDefaultItemStat(vw, "harvestLevel"),
            harvestLevel: Ww,
            heldToolType: void 0 === Ow ? void 0 : ow.getDefaultItemStat(Ow, "harvests"),
            heldToolLevel: void 0 === Ow ? void 0 : ow.getDefaultItemStat(Ow, "level")
          }) && null !== (Kw = Wd.h[Ww]) && void 0 !== Kw ? Kw : null
        }(ww, xw)), ww.watchPromptPick(bd);
        const Kw = "touch" === bd ? function(ww) {
          var dw;
          const xw = ww.interactLabel;
          return xw === aw.zc.Entity ? md(ww.promptEntity) : xw === aw.zc.TameWith ? {
            label: (sw = ww.tables.nameOfId(ww.interactIcon), [{
              translationKey: "touchKeys:tameWith"
            }, " ", {
              icon: sw
            }])
          } : null !== (dw = Dd.get(xw)) && void 0 !== dw ? dw : null;
          var sw
        }(ww) : md(ww.promptEntity);
        return this.target = (0, bw.m)(this.target, {
          interactPrompt: Kw,
          blockText: sw,
          neededTool: this.pickaxe.shown
        }), this.target
      }
    }
    let td = null;
    const cd = {
        current: () => {
          var ww, dw;
          return null !== (ww = null === (dw = td) || void 0 === dw ? void 0 : dw.target) && void 0 !== ww ? ww : Hd
        },
        watch: ww => {
          let dw = null;
          const xw = (0, Ew.g)((xw => {
            const sw = new Yd;
            dw = sw, td = sw;
            let Kw = sw.read(xw);
            ww(Kw);
            const vw = (0, ow.z)((() => {
              const dw = sw.read(xw);
              dw !== Kw && (Kw = dw, ww(dw))
            }));
            return () => {
              vw(), xw.watchPromptPick("off")
            }
          }));
          return () => {
            xw(), td === dw && (td = null)
          }
        }
      },
      Md = new class {
        constructor() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          this.shown = 0, this.lastReadAt = 0, this.breakingSince = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY, this.settleMs = void 0, this.settleMs = ww
        }
        read(ww, dw, xw) {
          const sw = Math.max(this.lastReadAt, this.lastBreakingAt + 200),
            Kw = Math.max(0, this.shown - Math.max(0, ww - sw) / 1500);
          if (dw) {
            ww - this.lastBreakingAt > 200 && (this.breakingSince = ww), this.lastBreakingAt = ww;
            const dw = Math.min(1, Math.max(0, xw));
            this.shown = ww - this.breakingSince < this.settleMs ? Math.min(Kw, dw) : dw
          } else this.shown = Kw;
          return this.lastReadAt = ww, this.shown
        }
        reset() {
          this.shown = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY
        }
      }(100);
    const nd = {
        health: mw,
        aura: tw,
        hotbar: Cd.d.states.hotbar,
        heldItemAim: Cd.d.states.heldItemAim,
        crouching: (0, Ew.b)((ww => function(ww) {
          const dw = () => 0 !== (aw.u.playerFlags(ww.apiView, 0) & aw.Td.Crouching);
          return {
            current: dw,
            watch(ww) {
              let xw = dw();
              return (0, ow.v)((() => {
                const sw = dw();
                sw !== xw && (xw = sw, ww(sw))
              }))
            }
          }
        }(ww.api).current), !1, (ww => (0, ow.v)(ww))),
        flight: (0, Ew.b)((ww => () => function(ww) {
          const dw = aw.u.playerFlags(ww.apiView, 0);
          return Yw(0 !== (dw & aw.Td.CanFly), 0 !== (dw & aw.Td.Flying))
        }(ww.api)), Yw(!1, !1), (ww => (0, ow.v)(ww))),
        gliderBoostFuel: (0, Ew.b)((ww => () => aw.u.gliderBoostFuel(ww.api.apiView, 0)), 0, (ww => (0, ow.v)(ww))),
        crosshairTarget: cd
      },
      Vd = {
        hotbarSlotRequested: Cd.d.events.hotbarSlotRequested,
        hotbarScrolled: Cd.d.events.hotbarScrolled,
        numberKeyPressed: Cd.d.events.numberKeyPressed,
        shotDamageToShow: (Id = ww => !0 === (0, Sd.b)(ww, "showDamageAmounts"), {
          watch: ww => (0, Hw.q)("shotPlayer", (dw => {
            let {
              playerId: xw,
              damage: sw,
              wasCrit: Kw,
              distance: ow
            } = dw;
            Id(xw) && ww({
              damage: sw,
              wasCrit: Kw,
              distance: ow
            })
          }))
        })
      };
    var Id;
    const Nd = {
        selectHotbarSlot: Cd.d.commands.selectHotbarSlot,
        setCrosshairInteractPrompt: ww => {
          bd = ww
        }
      },
      Pd = {
        momentumFrac: function() {
          var ww, dw, xw;
          const sw = (0, vw.i)(),
            Kw = null === sw || void 0 === sw || null === (ww = sw.items.held()) || void 0 === ww || null === (dw = ww.attributes) || void 0 === dw || null === (xw = dw.customAttributes) || void 0 === xw ? void 0 : xw.enchantments;
          if (null === sw || null === Kw || void 0 === Kw || !Kw.Momentum) return Md.reset(), 0;
          const ow = sw.api.apiView,
            Ow = 0 !== (aw.u.playerFlags(ow, 0) & aw.Td.Breaking);
          return Md.read(performance.now(), Ow, aw.u.momentumFrac(ow, 0))
        }
      };
    var yd = xw(44441);
    const Ed = {
      lobbyManage(ww) {
        var dw;
        null === (dw = (0, vw.i)()) || void 0 === dw || dw.send(zw.e.LobbyManage, ww)
      }
    };
    var fd = xw(821),
      Jd = xw(42768),
      pd = xw(13565),
      Td = xw(2303),
      Ud = xw(4964),
      Ad = xw(8531);
    let jd = !1;

    function hd(ww) {
      jd = ww
    }

    function qd() {
      "inGame" !== Bw.c.get("gameState") || (0, Td.q)() || Hw.m.Mb("ctrlCrouchWithoutFullscreen")
    }
    let ud = !1;
    const rd = {
        OpenEmoteWheel: () => {
          hd(!0), ud = !0, queueMicrotask((() => {
            ud && (ud = !1, Hw.m.Mb("requestEmoteWheelHoldOpen"))
          }))
        },
        ToggleFullCoordinateOverlay: () => {
          Hw.m.Mb("toggleFullCoordinateOverlay")
        },
        KeyYPressed: () => {
          (0, Jd.e)() || Hw.m.Mb("YKeyPressed")
        },
        KeyXPressed: () => {
          (0, Jd.e)() || Hw.m.Mb("XKeyPressed")
        },
        CtrlCrouch: qd,
        "primary-fire": () => {
          Hw.m.Mb("mouseState", {
            DS: fd.b.DownFirePrimary,
            isDown: !0
          })
        },
        "alt-fire": () => {
          Hw.m.Mb("mouseState", {
            DS: fd.b.DownFireSecondary,
            isDown: !0
          })
        },
        TouchHold: () => {
          Hw.m.Mb("mouseState", {
            DS: fd.b.TouchDownLong,
            isDown: !0
          })
        }
      },
      ld = {
        OpenEmoteWheel: () => {
          hd(!1), ud ? (ud = !1, (0, pd.b)() || Hw.m.Mb("requestEmoteWheelHoldOpen")) : Hw.m.Mb("requestEmoteWheelHoldRelease")
        },
        CtrlCrouch: qd,
        "primary-fire": () => {
          Hw.m.Mb("mouseState", {
            DS: fd.b.UpFirePrimary,
            isDown: !1
          })
        },
        "alt-fire": () => {
          Hw.m.Mb("mouseState", {
            DS: fd.b.UpFireSecondary,
            isDown: !1
          })
        },
        TouchDig: () => {
          Hw.m.Mb("mouseState", {
            DS: fd.b.UpFirePrimary,
            isDown: !1
          })
        }
      };
    let kd = !1;

    function Qd() {
      kd || (kd = !0, (0, Ad.i)((ww => {
        if ((0, Kw.c)()) return;
        const dw = (0, Ad.e)(ww) ? "primary-fire" : ww.action;
        var xw;
        if (ww.down) {
          if (0 === (ww.flags & Ud.d.Synthetic)) {
            var sw;
            null === (sw = rd[dw]) || void 0 === sw || sw.call(rd)
          }
        } else null === (xw = ld[dw]) || void 0 === xw || xw.call(ld)
      })))
    }
    var Rd = xw(486),
      zd = xw(1417),
      ed = xw(106),
      Gd = xw(5041),
      Fd = xw(30),
      Zd = xw(44639),
      Xd = xw(44872),
      Bd = xw(1847),
      Ld = xw(4982);
    let gd = !1;
    const wx = {
      sendCodeCollab(ww) {
        var dw;
        null === (dw = (0, vw.i)()) || void 0 === dw || dw.send(zw.e.CodeCollab, (0, zw.p)(ww), (0, Ld.i)(ww))
      }
    };
    var dx = xw(5056),
      xx = xw(13472);
    let sx = null,
      Kx = !1,
      ox = null;

    function vx() {
      return "inGame" === Bw.c.get("gameState") && !(0, Jd.e)()
    }
    const Ox = {
        OpenInventory: ww => {
          (0, Td.H)(ww, "inventory", (0, yd.m)())
        },
        OpenShop: ww => {
          sx && vx() && (0, Td.M)(ww, Rd.r.SHOP, !sx.shopIsEmpty(Sw.c.get("shopInfo")))
        },
        OpenLobbyLeaderboard: ww => {
          var dw, xw;
          vx() && (0, Td.Q)(ww, (0, dx.e)({
            lobbyLeaderboardInfo: Sw.c.get("lobbyLeaderboardInfo"),
            lobbyManage: Sw.c.get("lobbyManage")
          }), null !== (dw = null === (xw = sx) || void 0 === xw ? void 0 : xw.getClientGameLeaderboardKey()) && void 0 !== dw ? dw : null)
        },
        OpenTasksAndLeaderboard: ww => {
          var dw;
          const xw = null === (dw = sx) || void 0 === dw ? void 0 : dw.getClientGameMapKey();
          xw ? (0, Td.T)(ww, !0, xw) : (0, Td.H)(ww, "retentionFeatures", !(!Sw.c.get("_tasks") && !Sw.c.get("_availableLeaderboards")))
        },
        OpenInviteLink: Gd.d,
        OpenCodeEditor: ww => {
          vx() && function(ww) {
            const dw = (0, vw.i)(),
              xw = null !== dw && void 0 !== dw && dw.isSessionLive ? dw.api : null,
              sw = xw ? xw.yI(xw.localId) : null;
            (0, Td.X)(ww, null !== sw && (0, Ld.e)((0, Bd.e)()), (() => {
              (0, Ld.o)(sw, "key")
            }))
          }(ww)
        },
        HideUi: () => {
          Hw.m.Mb("showUi", !1)
        }
      },
      Wx = {
        HideUi: () => {
          Hw.m.Mb("showUi", !0)
        }
      };

    function Sx() {
      Kx || (Kx = !0, xw.e(232).then((() => xw(65546))).then((ww => {
        sx = ww
      }), (ww => {
        console.error("[bloxd-wasm-client] the menu keys' checks did not load", ww)
      })), (0, Zd.z)((ww => {
        ww || !(0, Zd.f)() || (0, ed.isMobile)() || !Fd.k.getItem("disableFullscreen") || (0, Td.q)() || (zd.f.openEscMenu(), (0, Xd.k)())
      })), (0, Ad.i)((ww => {
        let {
          action: dw,
          down: xw,
          press: sw
        } = ww;
        var ow, vw;
        (0, Kw.c)() || (xw ? null === (ow = Ox[dw]) || void 0 === ow || ow.call(Ox, function(ww) {
          var dw;
          if (0 === ww || (null === (dw = ox) || void 0 === dw ? void 0 : dw.press) !== ww) {
            const dw = {
              press: ww,
              event: (0, xx.e)("inputAction")
            };
            ox = dw, queueMicrotask((() => {
              ox === dw && (ox = null)
            }))
          }
          return ox.event
        }(sw)) : null === (vw = Wx[dw]) || void 0 === vw || vw.call(Wx))
      })))
    }

    function Cx(ww) {
      let {
        taskId: dw,
        progress: xw
      } = ww;
      const sw = Sw.c.get("_tasks");
      null !== sw && void 0 !== sw && sw[dw] && Sw.c.apply({
        _tasks: {
          ...sw,
          [dw]: {
            ...sw[dw],
            progress: xw
          }
        }
      })
    }
    Hw.m.subscribe("clientTaskProgress", (ww => {
      Cx(ww)
    }));
    var Hx = xw(801),
      bx = xw(122),
      mx = xw(1838),
      Dx = xw(2125),
      Yx = xw(42750);
    var tx = xw(1897),
      cx = xw(1631);
    const Mx = new Map;

    function nx() {
      Hw.m.Mb("clearUiRequests");
      for (const ww of Mx.values()) ww.tearDownNotification();
      Mx.clear()
    }
    const Vx = {
      completeTask(ww) {
        var dw;
        null === (dw = (0, vw.i)()) || void 0 === dw || dw.send(zw.e.CompleteTask, (0, zw.q)(ww))
      },
      setServerCookie(ww) {
        var dw;
        let {
          key: xw,
          value: sw
        } = ww;
        null === (dw = (0, vw.i)()) || void 0 === dw || dw.send(zw.e.GeneralCookieSet, (0, zw.A)({
          gW: xw,
          wS: sw
        }))
      },
      achievementRequest(ww) {
        var dw;
        null === (dw = (0, vw.i)()) || void 0 === dw || dw.send(zw.e.AchievementRequest, (0, zw.f)(JSON.stringify(ww)))
      },
      answerUiRequest(ww) {
        var dw;
        let {
          id: xw,
          accepted: sw
        } = ww;
        null === (dw = (0, vw.i)()) || void 0 === dw || dw.send(zw.e.UiRequestResp, (0, zw.eb)({
          AO: xw,
          jO: sw,
          hO: 5
        }))
      },
      chooseRewardedAd(ww) {
        var dw;
        let {
          id: xw,
          accepted: sw
        } = ww;
        null === (dw = (0, vw.i)()) || void 0 === dw || dw.send(zw.e.UiRequestResponded, (0, zw.ab)({
          id: xw,
          accepted: sw
        }))
      },
      answerCreatorPurchase(ww) {
        var dw;
        null === (dw = (0, vw.i)()) || void 0 === dw || dw.send(zw.e.CreatorPurchaseAnswer, (0, zw.s)(ww))
      },
      requestLeaderboard(ww) {
        var dw;
        let {
          category: xw,
          timeframe: sw,
          seeTop: Kw
        } = ww;
        null === (dw = (0, vw.i)()) || void 0 === dw || dw.send(zw.e.LeaderboardRequest, {
          category: xw,
          timeframe: sw,
          seeTop: Kw
        })
      }
    };
    let Ix = !1;

    function Nx() {
      Ix || (Ix = !0, (0, Jw.l)(Rw.f, (ww => {
        const dw = (0, ew.d)(Rw.f, ww);
        "string" === typeof dw && Promise.resolve().then((() => xw(5284))).then((ww => {
          let {
            onCosmeticPackGranted: xw
          } = ww;
          xw(dw)
        }))
      })), (0, Jw.l)(Rw.bb, (ww => {
        const dw = (0, ew.d)(Rw.bb, ww);
        "number" === typeof dw && Hw.m.Mb("serverUpdating", Date.now() + dw, !0)
      })), (0, Jw.l)(Rw.E, (ww => {
        const dw = (0, ew.d)(Rw.E, ww);
        if ((0, ew.b)(dw)) {
          const {
            JK: ww,
            pK: xw
          } = dw;
          ! function(ww) {
            let {
              JK: dw,
              pK: xw
            } = ww;
            const sw = null !== dw && void 0 !== dw ? dw : (0, Bd.e)().gameNameWithVariation;
            (0, Hx.z)(sw) && ((0, Yx.m)(), (0, mx.nb)((() => {
              console.log("Received matchmaking order from game server to game", dw), (0, Bw.k)("inGameReplay"), (0, Dx.navigatePreserveSearch)((0, bx.c)(sw, null !== xw && void 0 !== xw ? xw : void 0))
            }), "video_start"))
          }({
            JK: "string" === typeof ww ? ww : null,
            pK: "string" === typeof xw ? xw : null
          })
        }
      })), (0, Jw.l)(Nw.Wc.NewUiRequest, (ww => {
        const dw = (0, ew.f)(ww);
        (0, ew.b)(dw) && "number" === typeof dw.id && (0, ew.b)(dw.clientParameters) && function(ww, dw) {
          Hw.m.Mb("newUiRequest", {
            id: ww,
            clientParameters: dw
          }, !0)
        }(dw.id, dw.clientParameters)
      })), (0, Jw.l)(Rw.V, (ww => {
        const dw = (0, ew.d)(Rw.V, ww);
        "number" === typeof dw && function(ww) {
          Hw.m.Mb("removeUiRequest", ww, !0);
          const dw = Mx.get(ww);
          dw && (dw.tearDownNotification(), Mx.delete(ww))
        }(dw)
      })), (0, Jw.j)(nx), (0, Jw.l)(Nw.Wc.UiRequestPopup, (ww => {
        const dw = (0, ew.f)(ww);
        if ((0, ew.b)(dw) && "number" === typeof dw.id && ("string" === typeof dw.text || (0, ew.b)(dw.text) && "string" === typeof dw.text.translationKey)) {
          const ww = dw.id;
          ! function(ww, dw, xw, Kw) {
            const ow = "string" === typeof dw ? {
                translationKey: dw
              } : dw,
              vw = tx.NotificationProvider.showPromptPopup({
                title: ow.translationKey,
                textOpts: {
                  title: (0, cx.k)(ow.params, sw.gameBridge.latest("hiddenPlayerNames"))
                },
                confirmText: "general:yes",
                cancelText: "general:no",
                tone: xw ? "destructive" : "default",
                unlockPointerKey: "uiRequestPopup"
              });
            Mx.set(ww, vw), vw.getResult().then((dw => {
              Mx.delete(ww), "notificationTornDown" !== dw && Kw(dw)
            }))
          }(ww, dw.text, !0 === dw.destructive, (dw => {
            Vx.answerUiRequest({
              id: ww,
              accepted: dw
            })
          }))
        }
      })), (0, Jw.l)(Nw.Wc.TopRightHelper, (ww => {
        const dw = (0, ew.f)(ww);
        void 0 !== dw && Hw.m.Mb("TopRightHelper", dw, !0)
      })), (0, Jw.l)(Nw.Wc.TaskProgress, (ww => {
        const dw = (0, ew.f)(ww);
        (0, ew.b)(dw) && "string" === typeof dw.taskId && "number" === typeof dw.progress && Cx({
          taskId: dw.taskId,
          progress: dw.progress
        })
      })))
    }
    const Px = iw.f.jD / 2,
      yx = [Px, -Px, -Px, -Px, Px, Px, -Px, Px],
      Ex = [0, 0, 0];

    function fx(ww, dw, xw) {
      for (let sw = 0; sw < ww.length; sw += 2)
        if (ww[sw] === dw && ww[sw + 1] === xw) return !0;
      return !1
    }
    const Jx = {
      blocksStandingOn: function() {
        const ww = (0, vw.i)();
        if (null === ww) return [];
        const {
          api: dw,
          chunks: xw,
          tables: sw
        } = ww;
        if (!dw.readPosition(dw.localId, Ex)) return [];
        const [Kw, ow, Ow] = Ex, Ww = Math.ceil(ow) - 1, Sw = [], Cw = [];
        for (let vw = 0; vw < yx.length; vw += 2) {
          const ww = Kw + yx[vw],
            dw = Ow + yx[vw + 1];
          if (Number.isInteger(ww) || Number.isInteger(dw)) continue;
          const ow = Math.floor(ww),
            Hw = Math.floor(dw);
          if (fx(Cw, ow, Hw)) continue;
          const bw = xw.eW(ow, Ww, Hw);
          sw.isSolidBlockId(bw) && (Cw.push(ow, Hw), Sw.push(sw.nameOfId(bw)))
        }
        return Sw
      },
      dropAhead: function() {
        const ww = (0, vw.i)();
        return null !== ww && 0 !== (aw.u.playerFlags(ww.api.apiView, 0) & aw.Td.DropAhead)
      }
    };
    var px = xw(43146),
      Tx = xw(44600),
      Ux = xw(10839),
      ix = xw(44507);
    const ax = new Set(["replayLoad", "replaySave", "replaySaveAs", "replayTimelineZoomIn", "replayTimelineZoomOut"]),
      Ax = new Set(["replaySkipBack", "replaySkipForward", "replaySpeedUp", "replaySpeedDown", "replayRecordKeyframe"]);

    function jx() {
      const ww = new Set;
      return {
        add: dw => (ww.add(dw), () => {
          ww.delete(dw)
        }),
        fire() {
          for (const dw of ww) dw()
        }
      }
    }
    const hx = Object.freeze([]);

    function qx(ww, dw) {
      let xw, {
        rereads: sw,
        followLocalId: Kw
      } = dw;
      const vw = () => (xw = (0, bw.m)(xw, ww()), xw);
      return {
        current: vw,
        watch(ww) {
          const dw = (0, fw.e)((dw => {
            sw(dw) && ww(vw())
          }));
          if (!Kw) return dw;
          let xw = (0, Ew.c)();
          const Ow = (0, ow.z)((() => {
            const dw = (0, Ew.c)();
            dw !== xw && (xw = dw, ww(vw()))
          }));
          return () => {
            dw(), Ow()
          }
        }
      }
    }
    const ux = {
        players: qx((function() {
          const ww = fw.g.ids(),
            dw = {};
          for (const ow of ww) {
            var xw, sw, Kw;
            dw[ow] = {
              name: null !== (xw = fw.g.getName(ow)) && void 0 !== xw ? xw : null,
              ranks: null !== (sw = fw.g.getSetting(ow, "ranks")) && void 0 !== sw ? sw : hx,
              cosmetics: null !== (Kw = (0, fw.h)(ow)) && void 0 !== Kw ? Kw : null
            }
          }
          return {
            ids: ww,
            byId: dw,
            localId: (0, Ew.c)()
          }
        }), {
          rereads: ww => "roster" !== ww.kind || ww.members || ww.settings.has("ranks"),
          followLocalId: !0
        }),
        lobbyLeaderboardRows: qx((function() {
          const ww = {};
          for (const Kw of fw.g.ids()) {
            var dw, xw, sw;
            ww[Kw] = {
              colour: null !== (dw = fw.g.getSetting(Kw, "colorInLobbyLeaderboard")) && void 0 !== dw ? dw : null,
              values: null !== (xw = fw.g.getSetting(Kw, "lobbyLeaderboardValues")) && void 0 !== xw ? xw : null,
              tags: null !== (sw = fw.g.getSetting(Kw, "lobbyLeaderboardTags")) && void 0 !== sw ? sw : null
            }
          }
          return ww
        }), {
          rereads: function(ww) {
            if ("roster" !== ww.kind) return "reset" === ww.kind;
            const {
              members: dw,
              settings: xw
            } = ww;
            return dw || xw.has("colorInLobbyLeaderboard") || xw.has("lobbyLeaderboardValues") || xw.has("lobbyLeaderboardTags")
          },
          followLocalId: !1
        })
      },
      rx = {
        cosmeticsUpdated: {
          watch: ww => (0, fw.e)((dw => {
            if ("cosmetics" !== dw.kind) return;
            const xw = (0, Ew.c)();
            ww(dw.updates.map((ww => {
              let {
                MK: dw,
                nK: sw,
                VK: Kw
              } = ww;
              return {
                local: dw === xw,
                nK: sw,
                VK: Kw
              }
            })))
          }))
        }
      };
    var lx = xw(6337),
      kx = xw(2579),
      Qx = xw(1263),
      Rx = xw(44704);
    let zx = !1,
      ex = null;
    var Gx = xw(39919),
      Fx = xw(43002);
    const Zx = {
      setShopOpen(ww) {
        var dw;
        null === (dw = (0, vw.i)()) || void 0 === dw || dw.send(zw.e.ShopMenuChanged, (0, zw.U)(ww))
      },
      buyShopItem(ww) {
        var dw;
        let {
          categoryKey: xw,
          itemKey: sw,
          userInput: Kw
        } = ww;
        null === (dw = (0, vw.i)()) || void 0 === dw || dw.send(zw.e.ItemBought, {
          categoryKey: xw,
          itemKey: sw,
          shopVersion: Sw.c.get("_shopVersion"),
          userInput: Kw
        })
      },
      saveBedwarsQuickBuy(ww) {
        var dw;
        let {
          pins: xw
        } = ww;
        null === (dw = (0, vw.i)()) || void 0 === dw || dw.clientApi.sendMessageToServer(Gx.c, {
          bedwarsQuickBuyPins: xw
        })
      },
      setLobbyPromoShown(ww) {
        var dw;
        null === (dw = (0, vw.i)()) || void 0 === dw || dw.clientApi.sendMessageToServer(Fx.l, {
          shown: ww
        })
      }
    };
    let Xx = !1;
    var Bx = xw(8301);
    const Lx = Ud.v.LookFrozen | Ud.v.ClicksSuppressed;

    function gx(ww, dw) {
      var xw;
      null !== (xw = (0, vw.i)()) && void 0 !== xw && xw.send(ww, dw) || console.warn(`[bloxd-wasm-client] message ${ww} not sent: no live game or the core's command ring is full`)
    }(0, Jw.l)(Rw.hb, (ww => {
      const dw = (0, ew.d)(Rw.hb, ww);
      void 0 !== dw && Hw.m.Mb("setDiscordReportKey", dw)
    }));
    const ws = {
      ignorePlayer(ww) {
        gx(zw.e.IgnoreUser, (0, zw.D)({
          fO: ww
        }))
      },
      reportPlayer(ww) {
        let {
          playerId: dw,
          chatMsgId: xw,
          contextChatMsgIds: sw,
          policy: Kw,
          details: ow
        } = ww;
        gx(zw.e.UserReport, (0, zw.pb)({
          XW: dw,
          BW: xw,
          policy: Kw,
          RW: ow,
          LW: sw
        }))
      },
      reportWorldCodeChat(ww) {
        let {
          chatMsgId: dw,
          policy: xw,
          details: sw
        } = ww;
        gx(zw.e.UserReport, (0, zw.pb)({
          XW: "",
          BW: dw,
          policy: xw,
          RW: sw,
          LW: []
        }))
      },
      requestDiscordReportKey(ww) {
        gx(zw.e.ReqDiscordReportKey, (0, zw.M)(ww))
      },
      reportLobbyOrGame(ww) {
        let {
          target: dw,
          policy: xw,
          details: sw
        } = ww;
        "customGame" === dw ? gx(zw.e.CustomGameReport, (0, zw.w)({
          policy: xw,
          RW: sw
        })) : gx(zw.e.LobbyReport, (0, zw.H)({
          policy: xw,
          RW: sw
        }))
      },
      updateMyCosmetic(ww) {
        gx(zw.e.UpdateMyCosmetic, (0, zw.ob)(ww))
      },
      holdEmoteWheel(ww) {
        !ww || jd ? (0, Bx.j)(Lx, ww ? Lx : 0) : Hw.m.Mb("requestEmoteWheelHoldRelease")
      }
    };
    var ds = xw(44876),
      xs = xw(10389);
    const ss = [0, 0, 0],
      Ks = [0, 0, 0],
      os = [0, 0, 0],
      vs = {
        blockAtViewPoint(ww) {
          let {
            x: dw,
            y: xw
          } = ww;
          const sw = (0, vw.i)();
          if (null === sw || void 0 === sw || !sw.renderFrame.hasView) return null;
          const {
            renderFrame: Kw,
            clientApi: ow,
            api: Ow
          } = sw;
          let Ww = 0;
          return function(ww, dw, xw, sw, Kw, ow) {
            const vw = [Math.floor(dw[0]), Math.floor(dw[1]), Math.floor(dw[2])],
              Ow = [0, 0, 0],
              Ww = [1 / 0, 1 / 0, 1 / 0],
              Sw = [1 / 0, 1 / 0, 1 / 0];
            for (let bw = 0; bw < 3; bw++) Ow[bw] = Math.sign(xw[bw]), 0 !== Ow[bw] && (Sw[bw] = Math.abs(1 / xw[bw]), Ww[bw] = (vw[bw] + (Ow[bw] > 0 ? 1 : 0) - dw[bw]) / xw[bw]);
            let Cw = 0,
              Hw = Math.abs(xw[0]) > Math.abs(xw[1]) ? 0 : 1;
            for (Math.abs(xw[2]) > Math.abs(xw[Hw]) && (Hw = 2); Cw <= sw;) {
              if (ww(vw[0], vw[1], vw[2])) return Kw[0] = vw[0], Kw[1] = vw[1], Kw[2] = vw[2], ow[0] = 0, ow[1] = 0, ow[2] = 0, ow[Hw] = -Ow[Hw], !0;
              Hw = Ww[0] < Ww[1] ? 0 : 1, Ww[2] < Ww[Hw] && (Hw = 2), Cw = Ww[Hw], vw[Hw] += Ow[Hw], Ww[Hw] += Sw[Hw]
            }
            return !1
          }(((ww, dw, xw) => (Ww = ow.getBlockId(ww, dw, xw), 0 !== Ww)), Kw.cameraPosition, function(ww, dw, xw, sw) {
            const Kw = 2 * dw - 1,
              ow = 1 - 2 * xw,
              vw = ww(0) - Kw * ww(3),
              Ow = ww(4) - Kw * ww(7),
              Ww = ww(8) - Kw * ww(11),
              Sw = ww(1) - ow * ww(3),
              Cw = ww(5) - ow * ww(7),
              Hw = ww(9) - ow * ww(11);
            sw[0] = Ow * Hw - Ww * Cw, sw[1] = Ww * Sw - vw * Hw, sw[2] = vw * Cw - Ow * Sw;
            const bw = sw[0] * ww(3) + sw[1] * ww(7) + sw[2] * ww(11) < 0 ? -1 : 1,
              mw = Math.hypot(sw[0], sw[1], sw[2]) * bw;
            return sw[0] /= mw, sw[1] /= mw, sw[2] /= mw, sw
          }((ww => aw.u.viewProj(Ow.apiView, 0, ww)), dw, xw, ss), 128, Ks, os) ? {
            pos: [Ks[0], Ks[1], Ks[2]],
            normal: [os[0], os[1], os[2]],
            name: (0, xs.j)(Ww)
          } : null
        }
      },
      Os = {
        setBlockHighlight(ww) {
          var dw;
          null === (dw = (0, vw.i)()) || void 0 === dw || dw.setBlockHighlight(ww)
        }
      };
    var Ws = xw(2838),
      Ss = xw(44728),
      Cs = xw(44674),
      Hs = xw(44885),
      bs = xw(3003),
      ms = xw(986);
    const Ds = {
        icon: ".EntireInventoryWrapper .InvenBodyRight .InvenItem .DrawnBlockIcon",
        fallbackRem: 4,
        asked: new Set
      },
      Ys = {
        icon: ".EntireInventoryWrapper .LazyLoadedItemWrapper .InvenItem .DrawnBlockIcon",
        fallbackRem: .9 * Ds.fallbackRem,
        asked: new Set
      },
      ts = 2e3,
      cs = 4;
    let Ms = [],
      ns = !1,
      Vs = !1,
      Is = !1;
    const Ns = new Set,
      Ps = [];
    let ys = 0,
      Es = null;

    function fs() {
      return ns && (0, Ss.f)()
    }

    function ps() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sw.gameBridge.latest("inventory");
      if (Is && !Vs) {
        for (const xw of ww.player) {
          var dw;
          if (null !== xw) Ts(null !== (dw = xw.icon) && void 0 !== dw ? dw : xw.name, Ds)
        }
        for (const ww of [...aw.P, ...Ms]) Ts(ww, Ys);
        as()
      }
    }

    function Ts(ww, dw) {
      dw.asked.has(ww) || Ns.has(ww) || ("model" === sw.gameBridge.lookup("itemIcon", ww).kind ? (dw.asked.add(ww), Ps.push({
        name: ww,
        slot: dw
      })) : Ns.add(ww))
    }

    function Us(ww) {
      Ms = ww, ps()
    }

    function as() {
      !Is || Vs || null !== Es || 0 === Ps.length || ys >= cs || (Es = (0, ms.e)((() => {
        Es = null;
        const ww = Ps.shift();
        void 0 !== ww && Is && (ys++, async function(ww, dw) {
          var xw, Kw;
          if (await (0, Ss.n)(), !Is) return void dw.asked.delete(ww);
          if (!(0, Ss.f)()) return void(Vs = !0);
          const ow = window.devicePixelRatio,
            vw = null !== (xw = null === (Kw = document.querySelector(dw.icon)) || void 0 === Kw ? void 0 : Kw.getBoundingClientRect().width) && void 0 !== xw ? xw : 0,
            Ow = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
            Ww = Math.round((vw > 0 ? vw : dw.fallbackRem * Ow) * ow);
          try {
            await sw.gameBridge.query("blockIcon", {
              name: ww,
              size: Ww,
              lineWidth: (0, bs.c)(ow)
            }) || dw.asked.delete(ww)
          } catch {
            dw.asked.delete(ww)
          }
        }(ww.name, ww.slot).finally((() => {
          ys--, as()
        })), as())
      }), {
        timeoutMs: ts
      }))
    }
    var As = xw(10384),
      hs = xw(8562);
    const qs = "particle-",
      us = new Set(hs.b);

    function rs(ww) {
      return us.has(ww)
    }
    var ls = xw(44894),
      ks = xw(6864),
      Qs = xw(6871);
    let Rs = null,
      zs = null;

    function es(ww) {
      const dw = ww.startsWith(Qs.i),
        xw = ww.startsWith(Qs.k),
        [sw, Kw = sw, ow = sw] = (dw ? ww.slice(Qs.i.length) : xw ? ww.slice(Qs.k.length) : ww).split(Qs.g);
      return {
        top: sw,
        left: Kw,
        right: ow,
        half: dw,
        pane: xw
      }
    }

    function Gs(ww) {
      const dw = null === Rs ? void 0 : (0, ks.d)(ww),
        xw = void 0 === dw ? 0 : Rs.codes[dw];
      return 0 === xw ? void 0 : Rs.pool[xw - 1]
    }
    var Fs = xw(6855),
      Zs = xw(13918);
    let Xs = null,
      Bs = null;

    function Ls(ww) {
      var dw, xw;
      return null !== (dw = null === (xw = Bs) || void 0 === xw ? void 0 : xw.drawnBlockModelIconUrl(ww)) && void 0 !== dw ? dw : null
    }
    var gs = xw(44635),
      wK = xw(44749);
    let dK = null,
      xK = !1,
      sK = null,
      KK = null,
      oK = null;

    function vK() {
      return dK ??= xw.e(9).then((() => xw(40154))).then((ww => (xK && (xK = !1, (0, Ws.d)()), {
        rotated: ww.rotatedBlockTextures,
        animated: ww.animatedBlockTextures,
        layout: ww
      })), (ww => (dK = null, xK = !0, console.warn("[bloxd-wasm-client] the built block atlas did not load, so block icons with no file of their own stay blank", ww), null))), dK
    }
    async function OK() {
      if (null === sK) {
        KK ??= async function() {
          try {
            const [ww, dw] = await Promise.all([vK(), (0, gs.b)()]);
            null !== ww && (sK = new wK.e(dw, ww.layout))
          } catch (ww) {
            console.warn("[blockIcon] icons draw from texture files: the built atlas's texture names did not load", ww)
          }
        }();
        const ww = KK;
        oK ??= new Promise((dw => {
          const xw = setTimeout(dw, 250);
          ww.then((() => {
            clearTimeout(xw), dw()
          }))
        })), await oK
      }
      return sK
    }
    var WK = xw(42255),
      SK = xw(42281);
    const CK = "item:";
    let HK = null,
      bK = null,
      mK = null,
      DK = !1;

    function YK() {
      return DK || (DK = !0, (Xs ??= xw.e(3).then((() => xw(65562))).then((ww => (Bs = ww, !0)), (ww => (console.warn("Block model icons failed to load, so model blocks show their flat sprite", ww), !1))), Xs).then((ww => {
        ww && (0, Ws.d)()
      }))), mK ??= Promise.all([(0, Fs.i)(), (zs ??= xw.e(0).then((() => xw(65554))).then((ww => {
        let {
          BLOCK_FACE_RUNS: dw,
          BLOCK_FACES: xw,
          MAX_FACE_ITEM_ID: sw
        } = ww;
        Rs = {
          codes: (0, Qs.w)(dw, sw + 1),
          pool: xw.split(Qs.r).map(es)
        }
      }), (ww => {
        throw zs = null, ww
      })), zs), (0, SK.i)(), xw.e(291).then((() => xw(39904)))]).then((ww => {
        let [, , dw, xw] = ww;
        dw.followBundledTextures(), HK = dw, bK = xw, (0, Ws.d)()
      }), (ww => {
        mK = null, console.warn("[bloxd-wasm-client] the item icon tables did not load, so item icons stay blank", ww)
      })), mK
    }

    function tK(ww) {
      var dw, xw;
      return null !== (dw = null === (xw = (0, WK.h)()) || void 0 === xw ? void 0 : xw.textureUrl(ww)) && void 0 !== dw ? dw : HK.itemSpriteUrl(ww)
    }

    function cK(ww) {
      var dw, xw;
      return null !== (dw = null === (xw = (0, WK.h)()) || void 0 === xw ? void 0 : xw.textureUrl(ww)) && void 0 !== dw ? dw : null
    }

    function MK(ww) {
      var dw;
      return null !== (dw = cK(ww)) && void 0 !== dw ? dw : HK.blockTextureUrl(ww)
    }

    function nK(ww) {
      var dw;
      return null !== (dw = (0, Fs.e)(ww)) && void 0 !== dw ? dw : ww
    }

    function VK(ww) {
      const dw = (0, WK.h)();
      return null !== dw && (null !== dw.textureUrl(nK(ww)) || function(ww) {
        var dw, xw;
        return null !== (dw = null === (xw = Bs) || void 0 === xw ? void 0 : xw.blockModelIconModels(ww)) && void 0 !== dw ? dw : [ww]
      }(ww).some((ww => null !== dw.modelUrl(ww))))
    }

    function IK(ww) {
      return void 0 !== (0, ks.d)(ww) ? ww : /^[1-9][0-9]*$/.test(ww) ? (0, ks.e)(Number(ww)) : void 0
    }

    function NK(ww) {
      var dw;
      if (ww.startsWith(CK)) {
        var xw;
        const dw = (0, Fs.e)(ww.slice(5));
        return null !== (xw = void 0 === dw ? null : tK(dw)) && void 0 !== xw ? xw : HK.notFoundUrl()
      }
      return null !== (dw = HK.particleUrl(ww)) && void 0 !== dw ? dw : HK.notFoundUrl()
    }

    function PK(ww, dw) {
      let {
        half: xw,
        pane: sw
      } = dw;
      return sw ? "PaneBlock" : "StairsBlock" === ww ? ww : xw ? "SlabBlock" : "CubeBlock"
    }
    const yK = {
        async blockIcon(ww) {
          var dw;
          let {
            name: xw,
            size: sw,
            lineWidth: Kw
          } = ww;
          await YK();
          const ow = null !== (dw = IK(xw)) && void 0 !== dw ? dw : xw,
            vw = function(ww, dw, xw) {
              return null !== Bs && Bs.hasBlockModelIcon(ww) ? Bs.getBlockModelIconUrl(ww, dw, xw) : null
            }(ow, sw, Kw);
          if (null !== vw) return vw;
          const Ow = Gs(ow),
            Ww = (0, ks.d)(ow),
            Sw = void 0 === Ww || null === bK ? void 0 : bK.itemTypeNameOf(Ww);
          if (null === HK || void 0 === Ow) return "";
          const Cw = await OK(),
            Hw = [Ow.top, Ow.left, Ow.right].some((ww => null === MK(ww))),
            bw = Hw ? await vK() : null;
          if (Hw && null === bw) return "";
          const mw = ww => {
              var dw;
              const xw = cK(ww);
              if (null !== xw) return xw;
              const sw = function(ww, dw) {
                var xw, sw, Kw;
                return null !== (xw = null !== (sw = null !== (Kw = MK(ww)) && void 0 !== Kw ? Kw : null === dw || void 0 === dw ? void 0 : dw.rotated[ww]) && void 0 !== sw ? sw : null === dw || void 0 === dw ? void 0 : dw.animated[ww]) && void 0 !== xw ? xw : HK.notFoundUrl()
              }(ww, bw);
              return null !== (dw = null === Cw || void 0 === Cw ? void 0 : Cw.cell(ww, sw)) && void 0 !== dw ? dw : sw
            },
            Dw = {
              top: mw(Ow.top),
              left: mw(Ow.left),
              right: mw(Ow.right),
              itemType: PK(Sw, Ow)
            },
            Yw = (0, WK.g)(),
            tw = 0 === Yw ? ow : `${ow}#${Yw}`;
          return (await (0, Zs.e)()).drawBlockIconUrl(tw, sw, Kw, (() => Dw))
        }
      },
      EK = {
        itemIcon: function(ww) {
          var dw, xw, Kw, ow;
          if (null === HK) return YK(), sw.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(ww);
          if (rs(ww)) return {
            kind: "icon",
            url: null !== (xw = null !== (Kw = null === (ow = (0, WK.h)()) || void 0 === ow ? void 0 : ow.textureUrl(ww)) && void 0 !== Kw ? Kw : HK.ingameIconUrl(ww)) && void 0 !== xw ? xw : HK.notFoundUrl()
          };
          if (ww.startsWith(qs)) return {
            kind: "icon",
            url: NK(ww.slice(9))
          };
          if (0 === (0, ks.f)()) return (0, ls.e)(), sw.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(ww);
          const vw = null !== (dw = IK(ww)) && void 0 !== dw ? dw : ww,
            Ow = (0, ks.d)(vw),
            Ww = void 0 === Ow ? void 0 : bK.itemTypeNameOf(Ow);
          if (void 0 !== Gs(vw)) return {
            kind: "drawnBlock"
          };
          const Sw = function(ww) {
            var dw;
            return null !== (dw = tK(nK(ww))) && void 0 !== dw ? dw : HK.notFoundUrl()
          }(vw);
          if (function(ww) {
              return null !== Bs && Bs.hasBlockModelIcon(ww)
            }(vw) && !VK(vw)) return {
            kind: "model",
            url: Sw,
            drawn: Ls(vw)
          };
          if ("Gun" === Ww) return {
            kind: "gun",
            url: Sw
          };
          if (void 0 !== Ow && "GrayscaleArmour" === bK.itemTypeOf(Ow) || Object.hasOwn(As.e, vw)) {
            var Cw;
            const dw = null !== (Cw = (0, As.h)(ww)) && void 0 !== Cw ? Cw : (0, As.h)(vw);
            if (dw) return {
              kind: "item",
              url: Sw,
              tint: dw
            }
          }
          return {
            kind: "item",
            url: Sw
          }
        },
        hasIcon: function(ww) {
          return void 0 !== IK(ww) || rs(ww) || ww.startsWith(qs)
        },
        isItemName: function(ww) {
          return void 0 !== IK(ww)
        }
      };
    var fK = xw(3236);
    let JK = !1,
      pK = null;

    function TK() {
      Hw.m.subscribe("gamePlayable", (() => {
        !async function() {
          const ww = "static/media/itemsprites.517792f38297d544.bin";
          if (void 0 === ww || JK || null !== (0, fK.k)()) return;
          JK = !0;
          try {
            const [dw, {
              readItemSpriteSheet: sw
            }, {
              PacedItemSprites: Kw
            }, {
              gunzipped: ow
            }, vw] = await Promise.all([UK(`${xw.p}${ww}`), xw.e(52).then((() => xw(65570))), xw.e(52).then((() => xw(65573))), xw.e(361).then((() => xw(55093))), (0, SK.i)()]);
            pK = new Kw(sw(await ow(dw))), vw.answerFromItemSpriteSheet(pK), (0, Bw.i)(Bw.c.get("gameState")) || pK.resume()
          } catch (dw) {
            JK = !1, console.warn("[bloxd-wasm-client] the item sprite sheet did not load (the next join fetches it again)", dw)
          }
        }()
      })), Hw.m.subscribe("appManagerUpdated|gameState", (ww => {
        var dw, xw;
        (0, Bw.i)(ww) ? null === (dw = pK) || void 0 === dw || dw.pause(): null === (xw = pK) || void 0 === xw || xw.resume()
      }))
    }
    async function UK(ww) {
      const dw = await fetch(ww);
      if (!dw.ok) throw new Error(`HTTP ${dw.status}`);
      return new Uint8Array(await dw.arrayBuffer())
    }

    function iK() {
      (0, sw.installPageSources)({
        commands: {
          ...sw.DEFAULT_CLIENT_PAGE_SOURCES.commands,
          setChunkAddDistance: Cs.q,
          prewarmCreativeIcons: Us
        },
        queries: yK,
        lookups: {
          ...sw.DEFAULT_CLIENT_PAGE_SOURCES.lookups,
          ...EK,
          oN: Cs.f,
          drawCallStats: Hs.h,
          iconsDrawAhead: fs
        }
      }), (0, Ws.d)(), YK(), (0, ed.isWebKit)() || (0, Ss.n)(), ns || (ns = !0, Hw.m.subscribe("gameJoined", (() => {
        var ww;
        Is = !1, null === (ww = Es) || void 0 === ww || ww(), Es = null;
        for (const {
            name: dw,
            slot: xw
          }
          of Ps.splice(0)) xw.asked.delete(dw)
      })), Hw.m.subscribe("gamePlayable", (() => {
        Is = !0, ps()
      })), sw.gameBridge.subscribe("inventory", ps), sw.gameBridge.subscribe("itemIconsVersion", (() => {
        Ns.clear(), ps()
      }))), TK()
    }
    var aK = xw(460),
      AK = xw(44901);

    function jK(ww) {
      return ww.map(Math.floor).join(" ")
    }

    function hK(ww) {
      return null === ww.amount || 1 === ww.amount ? ww.name : `${ww.amount} ${ww.name}`
    }
    var qK = xw(44512);

    function uK(ww) {
      var dw, xw, sw;
      if (!ww) return qK.e;
      const Kw = ww.playerFeet();
      if (!Kw) return "The player isn't in the world yet, so nothing in it can be seen.";
      const {
        slots: ow,
        heldSlot: vw
      } = ww.inventory();
      return function(ww) {
        const dw = [];
        null !== ww.game && dw.push(`Game: ${ww.game}.`);
        const xw = null === ww.health ? "" : `, health ${Math.round(ww.health)}${null===ww.maxHealth?"":` of ${Math.round(ww.maxHealth)}`}`;
        dw.push(`The player (the creator) stands at ${jK(ww.position)}${xw}, ${ww.creative?"in":"not in"} creative mode.`);
        const sw = ww.slots[ww.heldSlot];
        dw.push(sw ? `Holding (slot ${ww.heldSlot}): ${hK(sw)}.` : `Holding nothing (slot ${ww.heldSlot} is empty).`);
        const Kw = ww.slots.flatMap(((ww, dw) => ww ? [`slot ${dw}: ${hK(ww)}`] : []));
        dw.push(Kw.length > 0 ? `Inventory: ${Kw.join(", ")}.` : "Inventory: empty.");
        const ow = dw => Math.hypot(dw.position[0] - ww.position[0], dw.position[1] - ww.position[1], dw.position[2] - ww.position[2]),
          vw = [...ww.nearby].sort(((ww, dw) => ow(ww) - ow(dw)));
        if (0 === vw.length) dw.push("No other players or mobs are near enough to see.");
        else {
          dw.push("Near them, nearest first:");
          for (const ww of vw.slice(0, 20)) {
            const xw = "player" === ww.kind ? `player "${ww.name||"?"}"` : ww.name && ww.name !== ww.kind ? `${ww.kind} "${ww.name}"` : ww.kind,
              sw = Math.round(ow(ww));
            dw.push(`- ${xw} at ${jK(ww.position)}, ${sw} block${1===sw?"":"s"} away`)
          }
          vw.length > 20 && dw.push(`- and ${vw.length-20} more further away`)
        }
        return ww.droppedItems > 0 && dw.push(`${ww.droppedItems} dropped item${1===ww.droppedItems?" is":"s are"} on the ground nearby.`), dw.join("\n")
      }({
        game: null !== (dw = (0, Bd.e)().gameNameWithVariation) && void 0 !== dw ? dw : null,
        position: Kw,
        health: null !== (xw = Sw.c.get("_health")) && void 0 !== xw ? xw : null,
        maxHealth: null !== (sw = Sw.c.get("_totalMaxHealth")) && void 0 !== sw ? sw : null,
        creative: !0 === Sw.c.get("creative"),
        heldSlot: vw,
        slots: ow,
        nearby: ww.nearby(),
        droppedItems: ww.droppedItems()
      })
    }

    function rK(ww) {
      if (null === ww || void 0 === ww || !ww.isCoreRunning) return null;
      const {
        api: dw,
        chunks: xw,
        items: sw,
        tables: Kw
      } = ww;
      return {
        playerFeet() {
          const ww = dw.yI(dw.localId);
          return null !== ww && void 0 !== ww && ww.every(Number.isFinite) ? ww : null
        },
        chunkBlocks: ww => xw.isLoaded(ww[0], ww[1], ww[2]) ? (ww, dw, sw) => xw.eW(ww, dw, sw) : null,
        blockName: ww => Kw.nameOfId(ww),
        inventory: () => ({
          slots: sw.playerItems().map((ww => ww ? {
            name: ww.name,
            amount: ww.amount
          } : null)),
          heldSlot: sw.selectedSlot
        }),
        nearby() {
          const xw = [];
          for (let Kw = 0; Kw < dw.idStr.length; Kw++) {
            var sw;
            const ow = dw.idStr[Kw],
              vw = dw.serverIds[Kw],
              Ow = dw.kinds[Kw];
            if (null === ow || dw.isLocal(vw) || Ow >>> aw.d !== aw.r.Lifeform) continue;
            const Ww = dw.yI(vw),
              Sw = aK.i[Ow & aw.e];
            Ww && void 0 !== Sw && xw.push({
              kind: "Player" === Sw ? "player" : Sw,
              name: null !== (sw = ww.clientApi.getEntityName(ow)) && void 0 !== sw ? sw : null,
              position: Ww
            })
          }
          return xw
        },
        droppedItems() {
          let ww = 0;
          for (let xw = 0; xw < dw.idStr.length; xw++) null !== dw.idStr[xw] && dw.kinds[xw] >>> aw.d === aw.r.Item && ww++;
          return ww
        }
      }
    }
    const lK = {
        worldCodeAiChunk: ww => Promise.resolve(function(ww, dw) {
          if (!ww) return qK.b;
          const xw = ww.playerFeet();
          if (!xw) return "The player isn't in the world yet, so no blocks can be seen.";
          const sw = iw.f.Ub,
            Kw = (0, AK.i)(null !== dw && void 0 !== dw ? dw : xw, sw),
            ow = ww.chunkBlocks(Kw);
          return ow ? (0, AK.d)(Kw, sw, ((dw, xw, sw) => {
            const Kw = ow(dw, xw, sw);
            return 0 === Kw ? null : ww.blockName(Kw).split("|")[0]
          }), xw) : `The chunk from ${Kw.join(" ")} isn't loaded: only chunks near the player are. The player's feet are at ${xw.map(Math.floor).join(" ")}.`
        }(rK((0, vw.i)()), ww)),
        worldCodeAiGameState: () => Promise.resolve(uK(rK((0, vw.i)())))
      },
      kK = function(ww) {
        const dw = jx(),
          sw = jx(),
          Kw = new Set,
          ow = new Set,
          vw = () => {
            var dw, xw;
            return null !== (dw = null === (xw = ww.runtime()) || void 0 === xw ? void 0 : xw.currentViewer) && void 0 !== dw ? dw : null
          };
        let Ow = null,
          Ww = null;
        const Sw = (ww, dw) => ({
            current: ww,
            watch(xw) {
              let sw = ww();
              return dw.add((() => {
                const dw = ww();
                dw !== sw && (sw = dw, xw(dw))
              }))
            }
          }),
          Cw = ww => ({
            watch: dw => (ww.add(dw), () => {
              ww.delete(dw)
            })
          }),
          mw = ww => {
            const dw = vw(),
              xw = null === dw || void 0 === dw ? void 0 : dw.view;
            dw && xw && dw.seek(Math.max(0, Math.min(xw.totalTicks - 1, xw.rb + ww * Pw.$d)))
          },
          Dw = {
            replay: Sw((() => {
              var ww;
              const dw = vw(),
                xw = null !== (ww = null === dw || void 0 === dw ? void 0 : dw.view) && void 0 !== ww ? ww : null;
              return null === dw || null === xw || xw.state === Pw.Hd.None ? (Ow = null, null) : (Ow = (0, bw.m)(Ow, {
                id: dw.id,
                rb: xw.rb,
                totalTicks: xw.totalTicks,
                gb: Pw.$d,
                playing: xw.state === Pw.Hd.Playing,
                speed: xw.speed,
                cameraMode: xw.cameraMode,
                freecam: "freecam" === xw.cameraMode
              }), Ow)
            }), dw),
            replayEdits: Sw((() => {
              var ww;
              const dw = vw(),
                xw = null !== (ww = null === dw || void 0 === dw ? void 0 : dw.view) && void 0 !== ww ? ww : null;
              return null === dw || null === xw || xw.state === Pw.Hd.None ? (Ww = null, null) : (Ww = (0, bw.m)(Ww, {
                cameraKeyframes: [...dw.keyframes],
                playbackMark: xw.mark,
                fileName: dw.fileName,
                unsavedChanges: dw.unsavedChanges,
                suggestSaveAs: dw.suggestSaveAs
              }), Ww)
            }), dw),
            replayRecorder: Sw((() => {
              var dw, xw;
              return null !== (dw = null === (xw = ww.runtime()) || void 0 === xw ? void 0 : xw.recorder.current) && void 0 !== dw ? dw : ix.b.states.replayRecorder.current()
            }), sw),
            replayVideoExporting: {
              current: Tx.d,
              watch: ww => (0, Hw.q)("replayViewer|videoExportChanged", (() => {
                ww((0, Tx.d)())
              }))
            }
          },
          Yw = {
            replayUiActionRequested: Cw(ow),
            replayViewerRequested: Cw(Kw)
          },
          tw = ww => {
            for (const dw of Kw) dw(ww)
          },
          Mw = () => {
            var sw;
            !0 === (null === (sw = vw()) || void 0 === sw ? void 0 : sw.isOpen) && Promise.all([xw.e(139), xw.e(94)]).then((() => xw(65548))).then((xw => {
              let {
                startWasmReplayVideoExport: sw
              } = xw;
              return sw({
                viewer: vw,
                canvas: () => {
                  var dw, xw;
                  return null !== (dw = null === (xw = ww.canvas) || void 0 === xw ? void 0 : xw.call(ww)) && void 0 !== dw ? dw : null
                },
                watchViewer: dw.add,
                requestViewer: tw
              })
            }), (ww => {
              console.error("Couldn't load the video export", ww), tx.NotificationProvider.showAlertPopup({
                title: "Video export failed",
                subtitle: "Check your connection, then try again."
              })
            })).catch((ww => {
              console.error("The video export failed", ww)
            }))
          },
          nw = {
            replayAction(ww) {
              if ((0, Tx.d)()) return;
              const dw = vw();
              switch (ww) {
                case "replaySkipBack":
                  mw(-1);
                  break;
                case "replaySkipForward":
                  mw(1);
                  break;
                case "replaySpeedUp":
                case "replaySpeedDown":
                  null !== dw && void 0 !== dw && dw.view && dw.setSpeed((0, px.f)(dw.view.speed, "replaySpeedUp" === ww ? "up" : "down"));
                  break;
                case "replayRecordKeyframe":
                  null === dw || void 0 === dw || dw.addKeyframe()
              }
            },
            setReplayPlaying(ww) {
              var dw, xw;
              (0, Tx.d)() || (ww ? null === (dw = vw()) || void 0 === dw || dw.play() : null === (xw = vw()) || void 0 === xw || xw.pause())
            },
            seekReplay(ww) {
              var dw;
              let {
                rb: xw,
                ignorePlaybackMark: sw
              } = ww;
              null === (dw = vw()) || void 0 === dw || dw.seek(xw, null !== sw && void 0 !== sw && sw)
            },
            setReplayCameraMode(ww) {
              var dw;
              null === (dw = vw()) || void 0 === dw || dw.setCameraMode(ww)
            },
            syncReplayCameraMode() {},
            setReplayCameraKeyframe(ww) {
              var dw;
              null === (dw = vw()) || void 0 === dw || dw.setKeyframe(ww)
            },
            moveReplayCameraKeyframe(ww) {
              var dw;
              let {
                from: xw,
                to: sw
              } = ww;
              null === (dw = vw()) || void 0 === dw || dw.moveKeyframe(xw, sw)
            },
            deleteReplayCameraKeyframes(ww) {
              var dw;
              let {
                start: xw,
                end: sw
              } = ww;
              null === (dw = vw()) || void 0 === dw || dw.deleteKeyframes(xw, sw)
            },
            setReplayPlaybackMark(ww) {
              var dw;
              null === (dw = vw()) || void 0 === dw || dw.setMark(ww)
            },
            playReplayFromStart() {
              var ww;
              null === (ww = vw()) || void 0 === ww || ww.playFromStart()
            },
            cropReplay(ww) {
              var dw, xw;
              let {
                start: sw,
                end: Kw
              } = ww;
              return !(0, Tx.d)() && (null !== (dw = null === (xw = vw()) || void 0 === xw ? void 0 : xw.crop(sw, Kw)) && void 0 !== dw && dw)
            },
            holdReplayForShaderPackFailure(ww) {
              const dw = vw();
              dw && (dw.holdForShaderPackFailure(), function(ww) {
                xw.e(166).then((() => xw(42738))).then((dw => {
                  let {
                    shaderPackPage: xw
                  } = dw;
                  xw.block(ww)
                })).catch((ww => {
                  console.warn("[bloxd-wasm-client] the shader pack could not be blocked", ww)
                }))
              }(ww))
            },
            exportReplayVideo() {
              Mw()
            },
            toggleRecording() {
              var dw;
              null === (dw = ww.runtime()) || void 0 === dw || dw.recorder.toggleRecording()
            },
            saveClip() {
              var dw;
              null === (dw = ww.runtime()) || void 0 === dw || dw.recorder.saveClip()
            },
            setRecorderPrefs(dw) {
              var xw;
              let {
                clipping: sw,
                clipSeconds: Kw
              } = dw;
              null === (xw = ww.runtime()) || void 0 === xw || xw.recorder.setPrefs(sw, Kw)
            },
            setReplayViewerOpen(dw) {
              var xw;
              (0, Jd.h)(dw) && (null === (xw = ww.runtime()) || void 0 === xw || xw.recorder.viewerShown(dw))
            },
            recordFlyingMiddleText(dw) {
              var xw;
              let {
                content: sw,
                bs: Kw,
                angle: ow,
                Ds: vw
              } = dw;
              null === (xw = ww.runtime()) || void 0 === xw || xw.recorder.recordFlyingText(JSON.stringify(sw), Kw, ow, vw)
            },
            dragReplayCamera(dw) {
              var xw;
              let {
                dx: sw,
                dy: Kw
              } = dw;
              null === (xw = ww.freecam()) || void 0 === xw || xw.drag(sw, Kw)
            },
            moveReplayFreecam(dw) {
              var xw;
              null === (xw = ww.freecam()) || void 0 === xw || xw.move(dw)
            },
            holdReplayFreecamVertical(dw) {
              var xw;
              let {
                action: sw,
                held: Kw
              } = dw;
              null === (xw = ww.freecam()) || void 0 === xw || xw.holdVertical(sw, Kw)
            }
          },
          Vw = ww => {
            var dw;
            const xw = vw(),
              sw = null !== (dw = null === xw || void 0 === xw ? void 0 : xw.view) && void 0 !== dw ? dw : null;
            ax.has(ww) ? (ww => {
              for (const dw of ow) dw(ww)
            })(ww) : Ax.has(ww) ? nw.replayAction(ww) : "replayPlayPause" === ww ? xw && sw && sw.state !== Pw.Hd.None && nw.setReplayPlaying(sw.state !== Pw.Hd.Playing) : "replayChangeCameraMode" === ww ? null === xw || void 0 === xw || xw.cycleCameraMode() : "replayExit" === ww ? !0 === (null === xw || void 0 === xw ? void 0 : xw.inPlayback) && (0, Bd.p)((0, Ux.f)()) : "replayExportVideo" === ww && Mw()
          };
        let Iw = !1;
        return {
          states: Dw,
          events: Yw,
          commands: nw,
          lookups: {
            replayCamera() {
              var dw, xw, sw;
              return !0 !== (null === (dw = vw()) || void 0 === dw ? void 0 : dw.isOpen) ? null : null !== (xw = null === (sw = ww.cameraView) || void 0 === sw ? void 0 : sw.call(ww)) && void 0 !== xw ? xw : null
            },
            leaveGameReloadsPage() {
              var ww;
              return !0 === (null === (ww = vw()) || void 0 === ww ? void 0 : ww.inPlayback)
            }
          },
          feed: {
            viewerChanged: () => {
              var ww;
              const xw = !0 === (null === (ww = vw()) || void 0 === ww ? void 0 : ww.inPlayback);
              xw !== Iw && (Iw = xw, Hw.m.Mb("connectedGameChanged")), dw.fire()
            },
            recorderChanged: sw.fire,
            keyDown: ww => {
              var dw;
              switch (ww) {
                case "recordGame":
                  return void nw.toggleRecording();
                case "recordClip":
                  return void((0, Jd.e)() || nw.saveClip())
              }(0, Tx.d)() || ("replayViewerOpen" !== ww ? ww.startsWith("replay") && ((0, Jd.e)() || !0 === (null === (dw = vw()) || void 0 === dw ? void 0 : dw.inPlayback)) && Vw(ww) : tw("toggle"))
            }
          }
        }
      }({
        runtime: Kw.p,
        cameraView: () => {
          var ww;
          const dw = null === (ww = (0, vw.i)()) || void 0 === ww ? void 0 : ww.renderFrame;
          if (!dw) return null;
          const [xw, sw, Kw] = dw.cameraPosition, [ow, Ow, Ww] = dw.cameraDirection;
          return {
            position: [xw, sw, Kw],
            direction: [ow, Ow, Ww]
          }
        },
        canvas: () => {
          var ww, dw, xw;
          return null !== (ww = null === (dw = (xw = (0, ow.P)()).canvas) || void 0 === dw ? void 0 : dw.call(xw)) && void 0 !== ww ? ww : null
        },
        freecam: Kw.l
      }),
      QK = {
        states: {
          ...nd,
          ...yd.i,
          ...kK.states,
          ...ux,
          ...wd
        },
        events: {
          ...Vd,
          ...pw,
          ...yd.e,
          ...rw.b,
          ...ds.d,
          ...kK.events,
          ...rx,
          ...uw.g
        },
        commands: {
          ...qw,
          ...Nd,
          ...Uw,
          ...yd.d,
          ...Vx,
          ...ws,
          ...uw.e,
          ...wx,
          ...kK.commands,
          ...Zx,
          ...dd,
          ...Os,
          ...Ed
        },
        queries: {
          ...yd.h,
          ...lK
        },
        lookups: {
          ...Pd,
          ...Fw,
          ...ds.h,
          ...kK.lookups,
          ...hw,
          ...Jx,
          ...vs,
          ...xd
        }
      };

    function RK() {
      (0, Ow.e)(Jw.o), (0, Kw.t)(kK.feed), (0, rw.e)(), Nx(), Xx || (Xx = !0, (0, Jw.l)(Rw.o, (ww => {
        const dw = (0, ew.d)(Rw.o, ww);
        (0, ew.b)(dw) && Hw.m.Mb("showShopFromServer", {
          toggle: dw.Hw,
          bw: dw.bw
        }, !0)
      })), (0, Jw.l)(Nw.Wc.OverShopInfo, (ww => {
        const dw = (0, ew.f)(ww);
        (0, ew.b)(dw) && Hw.m.Mb("overShopInfo", dw.info, !0)
      })), (0, Jw.l)(Nw.Wc.ShowShopTutorial, (() => {
        Hw.m.Mb("showShopTutorial", null, !0)
      }))), zx || (zx = !0, (0, Jw.h)((() => {
        var ww;
        (0, lx.resetLeaveEvents)(), null === (ww = ex) || void 0 === ww || ww(), ex = (0, Jw.e)() ? (0, Qx.n)(Jw.e) : null, (0, Jw.e)() || Hw.m.TY()
      })), (0, Jw.l)(Nw.Wc.SetCookie, (ww => {
        const dw = (0, ew.f)(ww),
          xw = (0, Bd.e)().gameNameWithVariation;
        (0, ew.b)(dw) && "string" === typeof dw.key && null !== xw && (0, kx.setCookie)(xw, dw.key, dw.value)
      })), (0, Jw.l)(Nw.Wc.LeaveValues, (ww => {
        const dw = (0, ew.f)(ww);
        if ((0, ew.b)(dw) && "string" === typeof dw.leaveEventType) {
          const {
            leaveEventType: ww,
            category: xw,
            subCategory: sw,
            value: Kw
          } = dw;
          (0, lx.updateLeaveValue)({
            leaveEventType: ww,
            category: xw,
            subCategory: sw,
            value: Kw
          })
        }
      })), (0, Jw.l)(Nw.Wc.CustomAnalyticsEvent, (ww => {
        const dw = (0, ew.f)(ww);
        if ((0, ew.b)(dw) && "string" === typeof dw.cat1) {
          const {
            cat1: ww,
            cat2: xw,
            cat3: sw,
            value: Kw
          } = dw;
          (0, lx.logCustomAnalyticsEvent)({
            cat1: ww,
            cat2: xw,
            cat3: sw,
            value: Kw
          })
        }
      })), (0, Jw.l)(Nw.Wc.ProgressionEvent, (ww => {
        const dw = (0, ew.f)(ww);
        if ((0, ew.b)(dw)) {
          const {
            type: ww,
            location1: xw,
            location2: sw,
            location3: Kw,
            score: ow
          } = dw;
          (0, lx.logProgressionEvent)({
            type: ww,
            location1: xw,
            location2: sw,
            location3: Kw,
            score: ow
          })
        }
      })), (0, Jw.l)(Nw.Wc.ResourceEvent, (ww => {
        const dw = (0, ew.f)(ww);
        if ((0, ew.b)(dw)) {
          const {
            type: ww,
            resourceType: xw,
            amount: sw,
            category: Kw,
            itemName: ow
          } = dw;
          (0, lx.logResourceEvent)({
            type: ww,
            resourceType: xw,
            amount: sw,
            category: Kw,
            itemName: ow
          })
        }
      })), (0, Jw.l)(Nw.Wc.LeaderboardResponse, (ww => {
        const dw = (0, ew.f)(ww);
        if ((0, ew.b)(dw)) {
          const {
            category: ww,
            timeframe: xw,
            seeTop: sw,
            data: Kw
          } = dw;
          Hw.m.Mb("leaderboardResponse", {
            category: ww,
            timeframe: xw,
            seeTop: sw,
            data: Kw
          })
        }
      })), (0, Jw.l)(Rw.x, (ww => {
        const dw = (0, ew.d)(Rw.x, ww);
        "string" === typeof dw && (0, Rx.e)(ww.conn, dw)
      })), (0, Jw.l)(Rw.y, (ww => {
        const dw = (0, ew.d)(Rw.y, ww);
        "string" === typeof dw && console.error(`[logErrorToConsole]: ${dw}`)
      }))), Xw(), (0, ds.b)(), gd || (gd = !0, (0, Jw.l)(Rw.e, (ww => {
        const dw = (0, ew.d)(Rw.e, ww);
        void 0 !== dw && (0, Ld.r)(dw)
      }))), Sx(), Qd(), od || (od = !0, (0, ow.v)(vd)), sw.gameBridge.attach(QK), iK()
    }
  },
  42281: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => vw,
      i: () => Ow
    });
    var sw = xw(42284);
    let Kw = null,
      ow = null;

    function vw() {
      return Kw ??= xw.e(87).then((() => xw(45118))).catch((ww => {
        throw Kw = null, ww
      })), Kw
    }

    function Ow() {
      return ow ??= Promise.all([vw(), (0, sw.g)()]).then((ww => {
        let [dw] = ww;
        return dw
      }), (ww => {
        throw ow = null, ww
      })), ow
    }
  },
  10384: (ww, dw, xw) => {
    function sw(ww) {
      let dw = ow[ww];
      const xw = ww.split(" ");
      if (xw.splice(xw.length - 2, 2), xw.length > 0) {
        const ww = xw.join(" "),
          sw = Kw[ww];
        sw && (dw = sw)
      }
      return dw
    }
    xw.d(dw, {
      e: () => ow,
      h: () => sw
    });
    const Kw = {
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
      ow = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  43002: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => vw,
      e: () => Kw,
      i: () => ow,
      l: () => Ow,
      p: () => Ww
    });
    var sw = xw(821);
    const Kw = "Plugin|LobbyPromo|Offer",
      ow = "Plugin|LobbyPromo|Open",
      vw = "Plugin|LobbyPromo|Close",
      Ow = "lobbyPromoShown";

    function Ww(ww) {
      if (null === ww || "object" !== typeof ww) return null;
      const dw = ww.pack;
      return (0, sw.L)(dw) ? {
        pack: dw
      } : null
    }
  },
  10532: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => sw
    });
    const sw = {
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
  39919: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => sw,
      g: () => Kw
    });
    const sw = "bedwarsQuickBuy",
      Kw = ["damage", "protection", "generator"]
  },
  8562: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => sw
    });
    const sw = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);