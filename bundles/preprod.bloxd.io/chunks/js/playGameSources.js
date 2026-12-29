export const id = 65;
export const ids = [65];
export const modules = {
  44842: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Zh,
      e: () => kh,
      f: () => Vh
    });
    const xh = 6e3;

    function Vh(hh, bh) {
      return [Math.floor(hh[0] / bh) * bh, Math.floor(hh[1] / bh) * bh, Math.floor(hh[2] / bh) * bh]
    }

    function kh(hh) {
      const bh = (null !== hh && void 0 !== hh ? hh : "").match(/-?\d+(?:\.\d+)?/g);
      return bh && bh.length >= 3 ? [Number(bh[0]), Number(bh[1]), Number(bh[2])] : null
    }

    function Oh(hh, bh) {
      return hh === bh ? String(hh) : `${hh}-${bh}`
    }

    function vh(hh, bh, Bh, xh) {
      const Vh = [];
      let kh = new Map;
      for (let Oh = hh[2]; Oh < hh[2] + bh; Oh++) {
        const vh = new Map;
        let Zh = hh[0];
        for (; Zh < hh[0] + bh;) {
          const Vh = xh(Zh, Bh, Oh);
          let Rh = Zh;
          for (; Rh + 1 < hh[0] + bh && xh(Rh + 1, Bh, Oh) === Vh;) Rh++;
          if (null !== Vh) {
            const hh = `${Zh} ${Rh} ${Vh}`,
              bh = kh.get(hh);
            bh ? (bh.z1 = Oh, kh.delete(hh), vh.set(hh, bh)) : vh.set(hh, {
              x0: Zh,
              x1: Rh,
              z0: Oh,
              z1: Oh,
              name: Vh
            })
          }
          Zh = Rh + 1
        }
        Vh.push(...kh.values()), kh = vh
      }
      return Vh.push(...kh.values()), Vh.sort(((hh, bh) => hh.z0 - bh.z0 || hh.x0 - bh.x0)).map((hh => `x${Oh(hh.x0,hh.x1)} z${Oh(hh.z0,hh.z1)} ${hh.name}`))
    }

    function Zh(hh, bh, Bh, Vh) {
      let kh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : xh;
      const Zh = [hh[0] + bh - 1, hh[1] + bh - 1, hh[2] + bh - 1],
        Rh = null !== Vh && Vh.every(((bh, Bh) => Math.floor(bh) >= hh[Bh] && Math.floor(bh) <= Zh[Bh])),
        nh = [`The chunk from ${hh.join(" ")} to ${Zh.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
      null !== Vh && nh.push(`The player's feet are at ${Vh.map(Math.floor).join(" ")}, ${Rh?"in this chunk":"outside this chunk"}.`);
      const oh = [];
      for (let xh = hh[1]; xh <= Zh[1]; xh++) {
        const Vh = vh(hh, bh, xh, Bh).join("; "),
          kh = oh[oh.length - 1];
        (null === kh || void 0 === kh ? void 0 : kh.boxes) === Vh ? kh.to = xh : oh.push({
          from: xh,
          to: xh,
          boxes: Vh
        })
      }
      const Wh = oh.filter((hh => "" !== hh.boxes));
      0 === Wh.length && nh.push("It is all air.");
      let Th = nh.join("\n").length;
      for (const xh of Wh) {
        const hh = `y${Oh(xh.from,xh.to)}: ${xh.boxes}`;
        if (Th += hh.length + 1, Th > kh) {
          nh.push(`Cut short: the layers from y${xh.from} up aren't shown, as there are too many blocks.`);
          break
        }
        nh.push(hh)
      }
      return nh.join("\n")
    }
  },
  13542: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Vh
    });
    var xh = Bh(19);

    function Vh() {
      return !xh.d.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  43110: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Oh,
      h: () => kh,
      i: () => Vh
    });
    const xh = [.25, .5, 1, 2, 4, 8, 16];

    function Vh(hh, bh) {
      const Bh = xh;
      let Vh = Bh.indexOf(hh);
      return -1 === Vh && (Vh = Bh.findIndex((bh => bh >= hh)), -1 === Vh && (Vh = Bh.length - 1)), "up" === bh ? Bh[Math.min(Vh + 1, Bh.length - 1)] : Bh[Math.max(Vh - 1, 0)]
    }

    function kh(hh) {
      return hh <= xh[0]
    }

    function Oh(hh) {
      return hh >= xh[xh.length - 1]
    }
  },
  13467: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => vh,
      h: () => nh,
      k: () => Oh,
      m: () => Zh,
      o: () => Rh,
      s: () => oh
    });
    var xh = Bh(23),
      Vh = Bh(2678);

    function kh() {
      var hh, bh;
      return null !== (hh = null === (bh = Vh.c.get("_spectatorHud")) || void 0 === bh ? void 0 : bh.watchingId) && void 0 !== hh ? hh : null
    }

    function Oh() {
      return null !== kh()
    }

    function vh() {
      var hh;
      return null !== (null !== (hh = Vh.c.get("_spectatorHud")) && void 0 !== hh ? hh : null)
    }

    function Zh(hh) {
      return function() {
        Oh() || hh(...arguments)
      }
    }

    function Rh(hh) {
      const bh = Zh(hh),
        Bh = [(0, xh.m)("yourAttackHit", bh), (0, xh.m)("damagedByOtherPlayer", bh), (0, xh.m)("localGunHitmarker", hh)];
      return () => {
        for (const hh of Bh) hh()
      }
    }

    function nh(hh, bh) {
      if (null === hh || void 0 === hh) return !1;
      const Bh = kh();
      return null === Bh ? bh(hh) : `${hh}` === `${Bh}`
    }

    function oh(hh) {
      let bh = kh();
      return Vh.c.subscribe("_spectatorHud", (() => {
        const Bh = kh();
        Bh !== bh && (bh = Bh, hh(Bh))
      }))
    }
  },
  42191: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => vh,
      f: () => Oh
    });
    var xh = Bh(6806);
    let Vh = null,
      kh = null;

    function Oh() {
      return kh ??= Bh.e(309).then((() => Bh(42019))).then((hh => {
        let {
          ITEM_SPRITES: bh,
          ITEM_SPRITES_WITHOUT_FILE: Bh,
          ITEM_FILES_WITHOUT_SPRITE: kh
        } = hh;
        Vh = function(hh, bh, Bh) {
          const Vh = new Set,
            kh = (0, xh.y)(bh);
          let Oh = 0;
          for (const [xh, vh] of hh.entries()) xh === kh[Oh] ? Oh++ : Vh.add(vh);
          if ("" !== Bh)
            for (const vh of Bh.split(xh.t)) Vh.add(vh);
          return Vh
        }(bh.split(xh.t), Bh, kh)
      }), (hh => {
        throw kh = null, hh
      })), kh
    }

    function vh(hh) {
      var bh, Bh;
      return null !== (bh = null === (Bh = Vh) || void 0 === Bh ? void 0 : Bh.has(hh)) && void 0 !== bh && bh
    }
  },
  8375: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => wh,
      e: () => Xh
    });
    var xh = Bh(1731),
      Vh = Bh(23);
    var kh = Bh(133);
    var Oh = Bh(419);
    var vh = Bh(4835),
      Zh = Bh(8378),
      Rh = Bh(8399),
      nh = Bh(8185);
    class oh {
      constructor(hh, bh, Bh, xh, Vh, kh) {
        this.id = hh, this.type = bh, this.parameters = Bh, this.tearDownNotification = xh, this.onDonePromise = Vh, this.resolveRequest = kh
      }
    }
    const Wh = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class Th {
      constructor(hh, bh, Bh, xh, Vh, kh) {
        this.id = hh, this.type = bh, this.parameters = Bh, this.resolveRequest = xh, this.onDonePromise = Vh, this.tearDownNotification = kh, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const Oh = Xh[bh];
        if (!Oh) throw console.error(`No QTE implementation registered for type: ${bh}`), new Error(`No QTE implementation registered for type: ${bh}`);
        this.implementation = new Oh(Bh, (hh => {
          this.isCompleted = !0, this.resolveRequest(hh)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = Vh.i.subscribe("QTEMouseState", (hh => {
          let {
            isDown: bh
          } = hh;
          this.isCompleted || this.implementation.handleMouseInput(bh)
        })), this.stopInputActions = (0, Rh.i)((hh => {
          this.isCompleted || !Wh.has(hh.action) && !(0, Rh.f)(hh) || this.implementation.handleMouseInput(hh.down)
        })), this.tickSub = Vh.i.subscribe("noaTick", (hh => {
          if (this.isCompleted) return;
          const bh = hh / 1e3;
          this.implementation.handleTick(bh)
        })), this.stopShellTicks = (0, Zh.r)((() => {
          this.isCompleted || this.implementation.handleTick(vh.s / 1e3)
        }))
      }
      cleanup() {
        var hh, bh;
        this.mouseSub && (Vh.i.unsubscribe(this.mouseSub), this.mouseSub = null), null === (hh = this.stopInputActions) || void 0 === hh || hh.call(this), this.stopInputActions = null, null === (bh = this.stopShellTicks) || void 0 === bh || bh.call(this), this.stopShellTicks = null, this.tickSub && (Vh.i.unsubscribe(this.tickSub), this.tickSub = null)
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
    const Hh = new xh.e,
      th = new Map;
    let fh = null;
    const Xh = {
      progressBar: class {
        constructor(hh, bh, Bh) {
          var xh, Vh, kh, Oh;
          this.resolveRequest = bh, this.tearDownNotification = Bh, this.progress = 0, this.JV = void 0, this.SV = void 0, this.aV = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const vh = hh;
          this.JV = null !== (xh = vh.JV) && void 0 !== xh ? xh : .075, this.SV = null !== (Vh = vh.SV) && void 0 !== Vh ? Vh : 1, this.progress = null !== (kh = vh.IV) && void 0 !== kh ? kh : 30, this.aV = null !== (Oh = vh.aV) && void 0 !== Oh && Oh, this.parameters = vh
        }
        handleMouseInput(hh) {
          hh && !this.isCompleted && (this.clickCount++, this.progress += this.SV, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.JV, this.aV && this.progress <= 0) this.complete(!1);
            else if (this.progress <= 0) this.progress = 0;
          else if (this.progress >= 100) return void this.complete(!0)
        }
        complete(hh) {
          this.isCompleted = !0, this.resolveRequest(hh)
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
        constructor(hh, bh, Bh) {
          var xh;
          this.resolveRequest = bh, this.tearDownNotification = Bh, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = hh, this.timeWindowMs = null !== (xh = this.parameters.FV) && void 0 !== xh ? xh : 3e3, this.startTime = Date.now()
        }
        handleMouseInput(hh) {
          if (!hh || this.isCompleted) return;
          Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
        }
        handleTick() {
          if (this.isCompleted) return;
          Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
        }
        complete(hh) {
          this.isCompleted = !0, this.resolveRequest(hh)
        }
        getState() {
          const hh = Date.now() - this.startTime,
            bh = Math.max(0, this.timeWindowMs - hh);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: bh,
              FV: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(hh, bh, Bh) {
          var xh;
          this.resolveRequest = bh, this.tearDownNotification = Bh, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const Vh = hh;
          this.parameters = {
            ...Vh,
            cV: kh.e.clamp(Vh.cV, .05, 1)
          }, this.progress = null !== (xh = Vh.IV) && void 0 !== xh ? xh : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        handleMouseInput(hh) {
          this.isMouseDown = hh
        }
        handleTick(hh) {
          this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(hh))
        }
        updateMover() {
          this.ticksUntilDirectionChange--, (this.ticksUntilDirectionChange <= 0 || Math.abs(this.moverPosition - this.moverTarget) < .02) && this.pickNewMoverTarget();
          const hh = Math.sign(this.moverTarget - this.moverPosition);
          this.moverPosition += hh * this.parameters.DV * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const hh = kh.e.clamp(1 - .7 * this.parameters.jV, 0, 1.4);
          return Math.floor(60 * hh + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.eV : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = kh.e.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const hh = this.parameters.cV / 2,
            bh = hh,
            Bh = 1 - hh;
          this.catchZonePosition <= bh ? (this.catchZonePosition = bh, this.catchZoneVelocity = 0) : this.catchZonePosition >= Bh && (this.catchZonePosition = Bh, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const hh = this.parameters.cV / 2;
          return this.moverPosition >= this.catchZonePosition - hh && this.moverPosition <= this.catchZonePosition + hh
        }
        updateProgress(hh) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.GV * hh : this.progress -= this.parameters.yV * hh, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.aV && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
        }
        complete(hh) {
          this.isCompleted = !0, this.resolveRequest(hh)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              catchZonePosition: this.catchZonePosition,
              cV: this.parameters.cV,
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
        constructor(hh, bh, Bh) {
          var xh, Vh, Oh, vh, Zh;
          this.resolveRequest = bh, this.tearDownNotification = Bh, this.startTime = void 0, this.speed = void 0, this.rV = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const Rh = hh;
          this.parameters = {
            ...Rh,
            speed: null !== (xh = Rh.speed) && void 0 !== xh ? xh : .5,
            rV: kh.e.clamp(Rh.rV, .05, 1),
            label: null !== (Vh = Rh.label) && void 0 !== Vh ? Vh : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (Oh = Rh.icon) && void 0 !== Oh ? Oh : null,
            scale: null !== (vh = Rh.scale) && void 0 !== vh ? vh : 1,
            rotation: null !== (Zh = Rh.rotation) && void 0 !== Zh ? Zh : 0
          }, this.speed = this.parameters.speed, this.rV = this.parameters.rV, this.startTime = Date.now()
        }
        handleMouseInput(hh) {
          if (hh) {
            this.updateMarkerPosition();
            const hh = Math.abs(this.markerPosition - .5) <= this.rV / 2;
            this.complete(hh)
          }
        }
        handleTick() {
          this.isCompleted || this.updateMarkerPosition()
        }
        updateMarkerPosition() {
          const hh = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
          this.markerPosition = hh <= .5 ? 2 * hh : 2 - 2 * hh
        }
        complete(hh) {
          this.isCompleted = !0, this.resolveRequest(hh)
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
        constructor(hh, bh, Bh) {
          this.resolveRequest = bh, this.tearDownNotification = Bh, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = hh, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(hh) {
          if (!hh || this.isCompleted) return;
          const bh = this.getOuterCircleProgress();
          if (bh <= this.parameters.uV && bh >= -this.parameters.uV) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.MV) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, Oh.K)(this.parameters.hk) && this.misses > this.parameters.hk ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.uV && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.EV
        }
        complete(hh) {
          this.isCompleted = !0, this.resolveRequest(hh)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              outerCircleProgress: this.getOuterCircleProgress(),
              successes: this.successes,
              MV: this.parameters.MV,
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

    function Kh() {
      (0, nh.e)(vh.z.Qte, fh ? vh.z.Qte : 0), fh ? Vh.i.OW("qteStateUpdated", fh.getState()) : Vh.i.OW("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class mh {
      constructor(hh, bh) {
        this.resultPromise = hh, this.tearDownQTE = bh
      }
      static create(hh, bh, Bh) {
        const xh = Promise.race([hh, bh]);
        return new mh(xh, Bh)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class wh {
      static queueQTE(hh, bh, Bh) {
        let xh, Vh;
        const kh = new Promise((hh => {
            xh = hh
          })),
          Oh = new Promise((hh => {
            Vh = () => {
              hh("qteTornDown")
            }
          })),
          vh = Promise.race([kh, Oh]).then((() => {})),
          Zh = new oh(hh, bh, Bh, Vh, vh, xh);
        return th.set(hh, Zh), Hh.enqueue(Zh), fh || this.processNextQTE(), mh.create(kh, Oh, Vh)
      }
      static async processNextQTE() {
        if (fh || Hh.isEmpty()) return void(Hh.isEmpty() && fh && (fh = null, Kh()));
        const hh = await Hh.dequeue();
        if (!th.has(hh.id)) return void await this.processNextQTE();
        th.delete(hh.id);
        const bh = new Th(hh.id, hh.type, hh.parameters, hh.resolveRequest, hh.onDonePromise, hh.tearDownNotification);
        fh = bh, Kh();
        try {
          await bh.waitUntilDone()
        } catch (Bh) {
          console.error("Error while waiting for QTE to resolve:", Bh.stack)
        }
        fh === bh && (fh.cleanup(), fh = null, Kh()), await this.processNextQTE()
      }
      static cancelQTE(hh) {
        if (fh && fh.id === hh) return fh.tearDown(), fh = null, Kh(), void this.processNextQTE();
        const bh = th.get(hh);
        bh && (th.delete(hh), bh.tearDownNotification())
      }
      static getCurrentState() {
        return fh ? fh.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        fh && (fh.tearDown(), fh = null), th.forEach(((hh, bh) => {
          this.cancelQTE(bh)
        })), Hh.emptyQueue(), th.clear(), Kh()
      }
    }
  },
  13929: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => kh
    });
    let xh = null,
      Vh = null;

    function kh() {
      return xh ??= Promise.all([Bh.e(312), Bh.e(1)]).then((() => Bh(44935))).then((hh => (Vh = hh, hh)), (hh => {
        throw xh = null, hh
      })), xh
    }
  },
  13452: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Vh
    });
    var xh = Bh(1519);

    function Vh(hh, bh) {
      var Bh, Vh;
      try {
        const Bh = (0, xh.d)();
        if ("function" === typeof Bh) {
          const xh = new Bh(hh, bh);
          if (xh.type === hh) return xh
        }
      } catch {}
      const kh = document.createEvent("Event");
      return kh.initEvent(hh, null !== (Bh = null === bh || void 0 === bh ? void 0 : bh.bubbles) && void 0 !== Bh && Bh, null !== (Vh = null === bh || void 0 === bh ? void 0 : bh.cancelable) && void 0 !== Vh && Vh), kh
    }
  },
  44797: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      attachPlayGameSources: () => sV,
      playGameSources: () => FV
    });
    var xh = Bh(2639),
      Vh = Bh(43273),
      kh = Bh(8378),
      Oh = Bh(42390),
      vh = Bh(44768),
      Zh = Bh(4882),
      Rh = Bh(2678);

    function nh(hh) {
      return (0, Zh.f)(Rh.c.get("_spectatorHud"), hh, Rh.c.get(hh))
    }
    var oh = Bh(23),
      Wh = Bh(2692);
    const Th = (0, Wh.h)((function() {
        var hh, bh, Bh, xh;
        return {
          health: null !== (hh = nh("_health")) && void 0 !== hh ? hh : null,
          maxHealth: null !== (bh = nh("_totalMaxHealth")) && void 0 !== bh ? bh : null,
          shield: null !== (Bh = nh("_shield")) && void 0 !== Bh ? Bh : null,
          maxShield: null !== (xh = nh("maxShield")) && void 0 !== xh ? xh : null
        }
      }), [], (0, Wh.f)("_health", "_totalMaxHealth", "_shield", "maxShield", "_spectatorHud")),
      Hh = [{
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

    function th(hh, bh) {
      return Hh[(hh ? 2 : 0) + (bh ? 1 : 0)]
    }
    const fh = (0, Wh.h)((function() {
      var hh;
      return null !== (hh = nh("_aura")) && void 0 !== hh ? hh : null
    }), [], (0, Wh.f)("_aura", "_spectatorHud"));
    const Xh = (0, Wh.b)("chatRemoved");
    class Kh {
      constructor() {
        this.shown = null, this.needed = null, this.neededSince = 0
      }
      update(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const Bh = this.shown;
        return hh !== this.needed && (this.needed = hh, this.neededSince = bh, null === hh && (this.shown = null)), this.shown !== this.needed && bh - this.neededSince > 200 && (this.shown = this.needed), this.shown !== Bh
      }
    }

    function mh(hh) {
      return [{
        translationKey: `touchKeys:${hh}`
      }]
    }
    const wh = {
      open: mh("open"),
      close: mh("close"),
      milk: mh("milk"),
      shear: mh("shear"),
      tame: mh("tame"),
      feed: mh("feed"),
      ride: mh("ride")
    };
    var lh = Bh(8393),
      Ch = Bh(8389),
      ih = Bh(44417),
      Yh = Bh(44438),
      Qh = Bh(44799),
      Lh = Bh(44431);
    (0, Lh.f)(lh.Mc.Chat, (hh => {
      if (hh.payloadKind !== Ch.Bc.Msgpack) return;
      const bh = function(hh) {
        if (null === hh || "object" !== typeof hh || !("content" in hh)) return null;
        const {
          chatMsgId: bh,
          worldCodeLineId: Bh,
          content: xh,
          chatterEId: Vh,
          chatterObjectsToReplay: kh,
          worldCodeOutput: Oh
        } = hh;
        return {
          serverChatMsgId: null !== bh && void 0 !== bh ? bh : void 0,
          worldCodeLineId: null !== Bh && void 0 !== Bh ? Bh : void 0,
          content: xh,
          chatterEId: void 0 === Vh || null === Vh ? void 0 : String(Vh),
          chatterObjectsToReplay: kh,
          worldCodeOutput: null !== Oh && void 0 !== Oh ? Oh : void 0
        }
      }((0, ih.e)(hh.payload));
      null !== bh && oh.i.OW("chat", bh, !0)
    })), (0, Lh.f)(lh.Mc.ChatRemoved, (hh => {
      if (hh.payloadKind === Ch.Bc.Msgpack) {
        const {
          chatMsgId: bh
        } = (0, ih.e)(hh.payload);
        oh.i.OW("chatRemoved", bh, !0)
      }
    }));
    const ph = {
      chatReceived: (dh = function(hh) {
        var bh, Bh, xh;
        return {
          id: hh,
          name: null !== (bh = Qh.f.getName(hh)) && void 0 !== bh ? bh : null,
          local: (0, Yh.e)() === hh,
          profileEffect: null !== (Bh = null === (xh = (0, Qh.h)(hh)) || void 0 === xh ? void 0 : xh.profileEffect) && void 0 !== Bh ? Bh : null
        }
      }, {
        watch: hh => (0, oh.m)("chat", (bh => {
          let {
            serverChatMsgId: Bh,
            worldCodeLineId: xh,
            content: Vh,
            chatterEId: kh,
            chatterObjectsToReplay: Oh,
            worldCodeOutput: vh
          } = bh;
          null !== vh && void 0 !== vh && vh.consoleOnly || hh({
            serverChatMsgId: null !== Bh && void 0 !== Bh ? Bh : null,
            worldCodeLineId: null !== xh && void 0 !== xh ? xh : null,
            content: Vh,
            author: kh ? dh(kh) : null,
            hiddenFromReplay: !0 === Oh
          })
        }))
      }),
      chatRemoved: Xh
    };
    var dh;
    const Ih = {
      sendChatMessage(hh) {
        var bh, Bh;
        let {
          kv: xh,
          channelName: Vh
        } = hh;
        return null !== (bh = null === (Bh = (0, Oh.h)()) || void 0 === Bh ? void 0 : Bh.clientApi.sendChat(xh, Vh)) && void 0 !== bh && bh
      }
    };
    var Jh = Bh(889),
      Sh = Bh(44382),
      ah = Bh(2598);
    const Nh = [0, 0, 0],
      gh = {
        codeBlockClickable(hh) {
          var bh;
          const Bh = (0, Oh.h)();
          if (null === Bh || void 0 === Bh || !Bh.isSessionLive) return !1;
          const xh = Bh.api;
          if (0 !== (Sh.r.playerFlags(xh.apiView, 0) & Sh.Ld.Crouching)) return !1;
          const Vh = xh.queries.directorEntity(xh.localId) >= Sh.hb.BYTES ? xh.memoryData(xh.scratch(), Sh.hb.BYTES, 8, "the local player's DirectorEntity") : null;
          if (null === Vh) return !1;
          for (let kh = 0; kh < 3; kh++) Nh[kh] = Sh.hb.feet(Vh, 0, kh);
          return Nh[1] += Sh.hb.eyeHeight(Vh, 0),
            function(hh, bh, Bh) {
              return (0, ah.i)(hh, bh) < Bh
            }(Nh, hh, null !== (bh = Rh.c.get("blockReach")) && void 0 !== bh ? bh : Jh.l.eH)
        }
      },
      Fh = {
        clickCodeBlock(hh) {
          var bh;
          null === (bh = (0, Oh.h)()) || void 0 === bh || bh.clickCodeBlock(hh)
        }
      };
    var sh = Bh(44396),
      qh = Bh(44801),
      zh = Bh(128);
    const ch = ["description", "label"];
    var Dh = Bh(8375),
      jh = Bh(44411),
      eh = Bh(44393),
      Gh = Bh(44414);

    function yh(hh) {
      if (null === hh) return null;
      const bh = [];
      for (const Bh of hh) {
        const hh = Object.keys(Bh)[0];
        if ("bx" === hh) {
          const {
            str: hh,
            style: xh,
            clickableUrl: Vh
          } = Bh.bx, kh = Object.keys(hh)[0], Oh = hh[kh];
          "string" !== kh && "styledEntityName" !== kh && "styledTranslatedText" !== kh || bh.push({
            str: Oh,
            style: xh,
            clickableUrl: Vh
          })
        } else bh.push(Bh[hh])
      }
      return bh
    }
    const Ph = {
      screenPos(hh) {
        var bh, Bh;
        return null !== (bh = null === (Bh = (0, Oh.h)()) || void 0 === Bh ? void 0 : Bh.renderFrame.projectWorldPosToScreenPos(hh)) && void 0 !== bh ? bh : {
          x: 0,
          y: 0
        }
      }
    };
    let rh = !1;

    function Uh() {
      rh || (rh = !0, (0, Lh.f)(lh.Mc.ProgressBarUpdate, (hh => {
        const bh = (0, Gh.f)(hh);
        (0, Gh.b)(bh) && oh.i.OW("progressBarUpdate", bh, !0)
      })), (0, Lh.f)(jh.w, (hh => {
        const bh = (0, Gh.c)(jh.w, hh);
        bh && oh.i.OW("middleScreenBarInitiate", {
          duration: bh.JO,
          SO: bh.SO,
          horizBarRemOffset: bh.aO
        }, !0)
      })), (0, Lh.f)(lh.Mc.RemoveMiddleScreenBar, (() => {
        oh.i.OW("middleScreenBarRemove")
      })), (0, Lh.f)(jh.db, (hh => {
        const bh = (0, Gh.c)(jh.db, hh);
        if (bh) {
          var Bh;
          const hh = bh.Dk ? null === (Bh = (0, Oh.h)()) || void 0 === Bh ? void 0 : Bh.renderFrame.projectDirectionToScreenPos(bh.Dk) : void 0;
          oh.i.OW("sendHitmarker", {
            ck: bh.ck,
            screenPos: hh
          }, !0)
        }
      })), (0, Lh.f)(jh.fb, (hh => {
        const bh = (0, Gh.c)(jh.fb, hh);
        if (bh) {
          const {
            id: hh,
            position: Bh,
            style: xh,
            CV: Vh,
            YV: kh
          } = bh;
          oh.i.OW("setDirectionArrow", {
            id: hh,
            position: Bh,
            style: xh,
            text: yh(Vh),
            YV: kh
          }, !0)
        }
      })), (0, Lh.f)(jh.f, (hh => {
        const bh = (0, Gh.c)(jh.f, hh);
        bh && oh.i.OW("clearDirectionArrow", {
          id: bh.id
        }, !0)
      })), (0, Lh.f)(jh.l, (hh => {
        const bh = (0, Gh.c)(jh.l, hh);
        bh && oh.i.OW("flyingMiddleMessage", {
          content: yh(bh.hx),
          Vx: bh.Vx,
          kx: bh.kx
        }, !0)
      })), (0, Lh.f)(lh.Mc.WorldVariation, (hh => {
        const bh = (0, Gh.f)(hh);
        if ("string" === typeof bh) {
          const hh = bh === zh.f ? null : {
            message: `Currently loaded as variation: ${bh}`,
            type: "Warning"
          };
          oh.i.OW("showPermanentBottomMessage", hh, !0)
        }
      })), (0, Lh.f)(jh.H, (hh => {
        const bh = (0, Gh.c)(jh.H, hh);
        bh && function(hh, bh) {
          const {
            type: Bh,
            params: xh
          } = function(hh) {
            const bh = hh.type;
            return {
              type: bh,
              params: hh[bh]
            }
          }(bh), Vh = {
            ...xh
          };
          for (const kh of ch) Vh[kh] && (Vh[kh] = yh(Vh[kh]));
          Dh.d.queueQTE(hh, Bh, Vh).getResult().then((bh => {
            var Bh;
            "boolean" === typeof bh && (null === (Bh = (0, Oh.h)()) || void 0 === Bh || Bh.send(eh.c.QteResponse, {
              qteId: hh,
              qteResponse: bh
            }))
          }))
        }(bh.id, bh.QV)
      })), (0, Lh.f)(jh.X, (hh => {
        const bh = (0, Gh.c)(jh.X, hh);
        "number" === typeof bh && Dh.d.cancelQTE(bh)
      })), (0, Lh.d)((() => {
        Dh.d.reset()
      })), (0, Lh.e)((() => {
        Dh.d.reset()
      })), (0, Lh.f)(lh.Mc.EditItemCraftingRecipes, (hh => {
        const bh = (0, Gh.f)(hh);
        (0, Gh.b)(bh) && oh.i.OW("craftingRecipesEdited", {
          itemName: bh.craftingRecipeItemName,
          recipesForItem: bh.recipesForItem
        })
      })), (0, Lh.f)(jh.T, (hh => {
        const bh = (0, Gh.c)(jh.T, hh);
        bh && oh.i.OW("craftingRecipesEdited", {
          itemName: bh.Rh,
          recipesForItem: []
        })
      })))
    }
    var Ah = Bh(19);
    const Mh = [{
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

    function Eh(hh) {
      return Sh.r.playerFlags(hh.api.apiView, 0)
    }
    const uh = {
        freeCamera: (0, Yh.d)((hh => () => {
          const bh = hh.isSessionLive && 0 !== (Eh(hh) & Sh.Ld.FreeCamMoves),
            Bh = hh.freeCameraAllowed() && null === Ah.d.get("scriptedCameraFacing");
          return Mh[(Bh ? 2 : 0) + (bh ? 1 : 0)]
        }), Mh[0], (hh => (0, kh.p)(hh)))
      },
      hb = {
        setFreeCameraMovesFly: hh => {
          var bh;
          null === (bh = (0, Oh.h)()) || void 0 === bh || bh.setFreeCameraMovesFly(hh)
        }
      },
      bb = {
        freeCameraPos: () => {
          const hh = (0, Oh.h)();
          return null !== hh && void 0 !== hh && hh.isSessionLive && hh.renderFrame.hasView && 0 !== (Eh(hh) & Sh.Ld.FreeCam) ? hh.renderFrame.cameraPosition : null
        }
      };
    var Bb = Bh(2610);
    let xb = !1,
      Vb = !1;

    function kb() {
      const hh = (0, Oh.h)();
      if (null === hh || void 0 === hh || !hh.isSessionLive) return void(xb = !1);
      const bh = 0 !== (Sh.r.playerFlags(hh.api.apiView, 0) & Sh.Ld.FreeCam);
      bh !== xb && (xb = bh, function(hh) {
        var bh, Bh;
        const xh = (0, Bb.n)(null !== (bh = null === (Bh = Bb.A.toggleFreeCam) || void 0 === Bh ? void 0 : Bh[0]) && void 0 !== bh ? bh : null);
        oh.i.OW("showBottomMessage", {
          message: `Free Camera ${hh?"Enabled":"Disabled"}${xh?` - Press ${xh} to toggle`:""}`,
          timeoutLength: 2e3,
          type: "Warning"
        })
      }(bh))
    }
    var Ob = Bh(133),
      vb = Bh(10283);
    var Zb = Bh(44816),
      Rb = Bh(44435);
    const nb = {
      interactPrompt: null,
      blockText: null,
      neededTool: null
    };
    let ob = "off";

    function Wb(hh) {
      var bh;
      return null === hh ? null : {
        label: null !== (bh = (0, Zb.d)(hh, "interactionPrompt")) && void 0 !== bh ? bh : null
      }
    }
    const Tb = new Map([
      [Sh.sc.Open, {
        label: wh.open
      }],
      [Sh.sc.Close, {
        label: wh.close
      }],
      [Sh.sc.Milk, {
        label: wh.milk
      }],
      [Sh.sc.Shear, {
        label: wh.shear
      }],
      [Sh.sc.Tame, {
        label: wh.tame
      }],
      [Sh.sc.Feed, {
        label: wh.feed
      }],
      [Sh.sc.Ride, {
        label: wh.ride
      }]
    ]);
    class Hb {
      constructor() {
        this.target = nb, this.iZ = Sh.ed, this.optionName = null, this.pickaxe = new Kh
      }
      read(hh) {
        var bh;
        const Bh = Sh.r.targetBlockId(hh.api.apiView, 0);
        Bh !== this.iZ && (this.iZ = Bh, this.optionName = Bh === Sh.ed ? null : `${hh.tables.getMetaInfo(Bh).rootName}CrosshairText`);
        const xh = null === this.optionName ? null : null !== (bh = hh.tables.getClientOption(this.optionName)) && void 0 !== bh ? bh : null;
        this.pickaxe.update(function(hh, bh) {
          var Bh, xh, Vh;
          if (0 === (Sh.r.playerFlags(hh.api.apiView, 0) & Sh.Ld.Breaking) || bh === Sh.ed || 0 === bh) return null;
          const {
            tables: kh
          } = hh;
          if (!0 === kh.getClientOption("creative")) return null;
          const Oh = kh.nameOfId(bh),
            vh = null === (Bh = hh.items.held()) || void 0 === Bh ? void 0 : Bh.name,
            Zh = null !== (xh = kh.getItemStat(Oh, "harvestLevel")) && void 0 !== xh ? xh : 0;
          return (0, Ob.cc)({
            blockHarvestType: kh.getDefaultItemStat(Oh, "harvestType"),
            blockHarvestLevel: kh.getDefaultItemStat(Oh, "harvestLevel"),
            harvestLevel: Zh,
            heldToolType: void 0 === vh ? void 0 : kh.getDefaultItemStat(vh, "harvests"),
            heldToolLevel: void 0 === vh ? void 0 : kh.getDefaultItemStat(vh, "level")
          }) && null !== (Vh = vb.i[Zh]) && void 0 !== Vh ? Vh : null
        }(hh, Bh)), hh.watchPromptPick(ob);
        const Vh = "touch" === ob ? function(hh) {
          var bh;
          const Bh = hh.interactLabel;
          return Bh === Sh.sc.Entity ? Wb(hh.promptEntity) : Bh === Sh.sc.TameWith ? {
            label: (xh = hh.tables.nameOfId(hh.interactIcon), [{
              translationKey: "touchKeys:tameWith"
            }, " ", {
              icon: xh
            }])
          } : null !== (bh = Tb.get(Bh)) && void 0 !== bh ? bh : null;
          var xh
        }(hh) : Wb(hh.promptEntity);
        return this.target = (0, Wh.k)(this.target, {
          interactPrompt: Vh,
          blockText: xh,
          neededTool: this.pickaxe.shown
        }), this.target
      }
    }
    let tb = null;
    const fb = {
        current: () => {
          var hh, bh;
          return null !== (hh = null === (bh = tb) || void 0 === bh ? void 0 : bh.target) && void 0 !== hh ? hh : nb
        },
        watch: hh => {
          let bh = null;
          const Bh = (0, Yh.f)((Bh => {
            const xh = new Hb;
            bh = xh, tb = xh;
            let Vh = xh.read(Bh);
            hh(Vh);
            const Oh = (0, kh.r)((() => {
              const bh = xh.read(Bh);
              bh !== Vh && (Vh = bh, hh(bh))
            }));
            return () => {
              Oh(), Bh.watchPromptPick("off")
            }
          }));
          return () => {
            Bh(), tb === bh && (tb = null)
          }
        }
      },
      Xb = new class {
        constructor() {
          let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          this.shown = 0, this.lastReadAt = 0, this.breakingSince = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY, this.settleMs = void 0, this.settleMs = hh
        }
        read(hh, bh, Bh) {
          const xh = Math.max(this.lastReadAt, this.lastBreakingAt + 200),
            Vh = Math.max(0, this.shown - Math.max(0, hh - xh) / 1500);
          if (bh) {
            hh - this.lastBreakingAt > 200 && (this.breakingSince = hh), this.lastBreakingAt = hh;
            const bh = Math.min(1, Math.max(0, Bh));
            this.shown = hh - this.breakingSince < this.settleMs ? Math.min(Vh, bh) : bh
          } else this.shown = Vh;
          return this.lastReadAt = hh, this.shown
        }
        reset() {
          this.shown = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY
        }
      }(100);
    const Kb = {
        health: Th,
        aura: fh,
        hotbar: Rb.b.states.hotbar,
        heldItemAim: Rb.b.states.heldItemAim,
        crouching: (0, Yh.d)((hh => function(hh) {
          const bh = () => 0 !== (Sh.r.playerFlags(hh.apiView, 0) & Sh.Ld.Crouching);
          return {
            current: bh,
            watch(hh) {
              let Bh = bh();
              return (0, kh.p)((() => {
                const xh = bh();
                xh !== Bh && (Bh = xh, hh(xh))
              }))
            }
          }
        }(hh.api).current), !1, (hh => (0, kh.p)(hh))),
        flight: (0, Yh.d)((hh => () => function(hh) {
          const bh = Sh.r.playerFlags(hh.apiView, 0);
          return th(0 !== (bh & Sh.Ld.CanFly), 0 !== (bh & Sh.Ld.Flying))
        }(hh.api)), th(!1, !1), (hh => (0, kh.p)(hh))),
        gliderBoostFuel: (0, Yh.d)((hh => () => Sh.r.gliderBoostFuel(hh.api.apiView, 0)), 0, (hh => (0, kh.p)(hh))),
        crosshairTarget: fb
      },
      mb = {
        hotbarSlotRequested: Rb.b.events.hotbarSlotRequested,
        hotbarScrolled: Rb.b.events.hotbarScrolled,
        numberKeyPressed: Rb.b.events.numberKeyPressed,
        shotDamageToShow: (wb = hh => !0 === (0, Zb.d)(hh, "showDamageAmounts"), {
          watch: hh => (0, oh.m)("shotPlayer", (bh => {
            let {
              playerId: Bh,
              damage: xh,
              wasCrit: Vh,
              distance: kh
            } = bh;
            wb(Bh) && hh({
              damage: xh,
              wasCrit: Vh,
              distance: kh
            })
          }))
        })
      };
    var wb;
    const lb = {
        selectHotbarSlot: Rb.b.commands.selectHotbarSlot,
        setCrosshairInteractPrompt: hh => {
          ob = hh
        }
      },
      Cb = {
        momentumFrac: function() {
          var hh, bh, Bh;
          const xh = (0, Oh.h)(),
            Vh = null === xh || void 0 === xh || null === (hh = xh.items.held()) || void 0 === hh || null === (bh = hh.attributes) || void 0 === bh || null === (Bh = bh.customAttributes) || void 0 === Bh ? void 0 : Bh.enchantments;
          if (null === xh || null === Vh || void 0 === Vh || !Vh.Momentum) return Xb.reset(), 0;
          const kh = xh.api.apiView,
            vh = 0 !== (Sh.r.playerFlags(kh, 0) & Sh.Ld.Breaking);
          return Xb.read(performance.now(), vh, Sh.r.momentumFrac(kh, 0))
        }
      };
    var ib = Bh(44385);
    const Yb = {
      lobbyManage(hh) {
        var bh;
        null === (bh = (0, Oh.h)()) || void 0 === bh || bh.send(eh.c.LobbyManage, hh)
      }
    };
    var Qb = Bh(747),
      Lb = Bh(42727),
      pb = Bh(13542),
      db = Bh(2129),
      Ib = Bh(4835),
      Jb = Bh(8399);
    let Sb = !1;

    function ab(hh) {
      Sb = hh
    }

    function Nb() {
      "inGame" !== Ah.d.get("gameState") || (0, db.t)() || oh.i.OW("ctrlCrouchWithoutFullscreen")
    }
    let gb = !1;
    const Fb = {
        OpenEmoteWheel: () => {
          ab(!0), gb = !0, queueMicrotask((() => {
            gb && (gb = !1, oh.i.OW("requestEmoteWheelHoldOpen"))
          }))
        },
        ToggleFullCoordinateOverlay: () => {
          oh.i.OW("toggleFullCoordinateOverlay")
        },
        KeyYPressed: () => {
          (0, Lb.c)() || oh.i.OW("YKeyPressed")
        },
        KeyXPressed: () => {
          (0, Lb.c)() || oh.i.OW("XKeyPressed")
        },
        CtrlCrouch: Nb,
        "primary-fire": () => {
          oh.i.OW("mouseState", {
            PZ: Qb.e.DownFirePrimary,
            isDown: !0
          })
        },
        "alt-fire": () => {
          oh.i.OW("mouseState", {
            PZ: Qb.e.DownFireSecondary,
            isDown: !0
          })
        },
        TouchHold: () => {
          oh.i.OW("mouseState", {
            PZ: Qb.e.TouchDownLong,
            isDown: !0
          })
        }
      },
      sb = {
        OpenEmoteWheel: () => {
          ab(!1), gb ? (gb = !1, (0, pb.b)() || oh.i.OW("requestEmoteWheelHoldOpen")) : oh.i.OW("requestEmoteWheelHoldRelease")
        },
        CtrlCrouch: Nb,
        "primary-fire": () => {
          oh.i.OW("mouseState", {
            PZ: Qb.e.UpFirePrimary,
            isDown: !1
          })
        },
        "alt-fire": () => {
          oh.i.OW("mouseState", {
            PZ: Qb.e.UpFireSecondary,
            isDown: !1
          })
        },
        TouchDig: () => {
          oh.i.OW("mouseState", {
            PZ: Qb.e.UpFirePrimary,
            isDown: !1
          })
        }
      };
    let qb = !1;

    function zb() {
      qb || (qb = !0, (0, Jb.i)((hh => {
        if ((0, Vh.e)()) return;
        const bh = (0, Jb.f)(hh) ? "primary-fire" : hh.action;
        var Bh;
        if (hh.down) {
          if (0 === (hh.flags & Ib.b.Synthetic)) {
            var xh;
            null === (xh = Fb[bh]) || void 0 === xh || xh.call(Fb)
          }
        } else null === (Bh = sb[bh]) || void 0 === Bh || Bh.call(sb)
      })))
    }
    var cb = Bh(429),
      Db = Bh(1334),
      jb = Bh(87),
      eb = Bh(4909),
      Gb = Bh(34),
      yb = Bh(44587),
      Pb = Bh(44824),
      rb = Bh(1748),
      Ub = Bh(4858);
    let Ab = !1;
    const Mb = {
      sendCodeCollab(hh) {
        var bh;
        null === (bh = (0, Oh.h)()) || void 0 === bh || bh.send(eh.c.CodeCollab, (0, eh.o)(hh), (0, Ub.m)(hh))
      }
    };
    var Eb = Bh(4922),
      ub = Bh(13452);
    let hB = null,
      bB = !1,
      BB = null;

    function xB() {
      return "inGame" === Ah.d.get("gameState") && !(0, Lb.c)()
    }
    const VB = {
        OpenInventory: hh => {
          (0, db.M)(hh, "inventory", (0, ib.l)())
        },
        OpenShop: hh => {
          hB && xB() && (0, db.R)(hh, cb.o.SHOP, !hB.shopIsEmpty(Rh.c.get("shopInfo")))
        },
        OpenLobbyLeaderboard: hh => {
          var bh, Bh;
          xB() && (0, db.S)(hh, (0, Eb.c)({
            lobbyLeaderboardInfo: Rh.c.get("lobbyLeaderboardInfo"),
            lobbyManage: Rh.c.get("lobbyManage")
          }), null !== (bh = null === (Bh = hB) || void 0 === Bh ? void 0 : Bh.getClientGameLeaderboardKey()) && void 0 !== bh ? bh : null)
        },
        OpenTasksAndLeaderboard: hh => {
          var bh;
          const Bh = null === (bh = hB) || void 0 === bh ? void 0 : bh.getClientGameMapKey();
          Bh ? (0, db.T)(hh, !0, Bh) : (0, db.M)(hh, "retentionFeatures", !(!Rh.c.get("_tasks") && !Rh.c.get("_availableLeaderboards")))
        },
        OpenInviteLink: eb.e,
        OpenCodeEditor: hh => {
          xB() && function(hh) {
            const bh = (0, Oh.h)(),
              Bh = null !== bh && void 0 !== bh && bh.isSessionLive ? bh.api : null,
              xh = Bh ? Bh.mC(Bh.localId) : null;
            (0, db.W)(hh, null !== xh && (0, Ub.i)((0, rb.c)()), (() => {
              (0, Ub.t)(xh, "key")
            }))
          }(hh)
        },
        HideUi: () => {
          oh.i.OW("showUi", !1)
        }
      },
      kB = {
        HideUi: () => {
          oh.i.OW("showUi", !0)
        }
      };

    function OB() {
      bB || (bB = !0, Bh.e(232).then((() => Bh(65944))).then((hh => {
        hB = hh
      }), (hh => {
        console.error("[bloxd-wasm-client] the menu keys' checks did not load", hh)
      })), (0, yb.C)((hh => {
        hh || !(0, yb.f)() || (0, jb.isMobile)() || !Gb.e.getItem("disableFullscreen") || (0, db.t)() || (Db.f.openEscMenu(), (0, Pb.i)())
      })), (0, Jb.i)((hh => {
        let {
          action: bh,
          down: Bh,
          press: xh
        } = hh;
        var kh, Oh;
        (0, Vh.e)() || (Bh ? null === (kh = VB[bh]) || void 0 === kh || kh.call(VB, function(hh) {
          var bh;
          if (0 === hh || (null === (bh = BB) || void 0 === bh ? void 0 : bh.press) !== hh) {
            const bh = {
              press: hh,
              event: (0, ub.c)("inputAction")
            };
            BB = bh, queueMicrotask((() => {
              BB === bh && (BB = null)
            }))
          }
          return BB.event
        }(xh)) : null === (Oh = kB[bh]) || void 0 === Oh || Oh.call(kB))
      })))
    }

    function vB(hh) {
      let {
        taskId: bh,
        progress: Bh
      } = hh;
      const xh = Rh.c.get("_tasks");
      null !== xh && void 0 !== xh && xh[bh] && Rh.c.apply({
        _tasks: {
          ...xh,
          [bh]: {
            ...xh[bh],
            progress: Bh
          }
        }
      })
    }
    oh.i.subscribe("clientTaskProgress", (hh => {
      vB(hh)
    }));
    var ZB = Bh(734),
      RB = Bh(101),
      nB = Bh(1738),
      oB = Bh(1974),
      WB = Bh(42704);
    var TB = Bh(1804),
      HB = Bh(1526);
    const tB = new Map;

    function fB() {
      oh.i.OW("clearUiRequests");
      for (const hh of tB.values()) hh.tearDownNotification();
      tB.clear()
    }
    const XB = {
      completeTask(hh) {
        var bh;
        null === (bh = (0, Oh.h)()) || void 0 === bh || bh.send(eh.c.CompleteTask, (0, eh.q)(hh))
      },
      setServerCookie(hh) {
        var bh;
        let {
          key: Bh,
          value: xh
        } = hh;
        null === (bh = (0, Oh.h)()) || void 0 === bh || bh.send(eh.c.GeneralCookieSet, (0, eh.z)({
          JZ: Bh,
          SZ: xh
        }))
      },
      achievementRequest(hh) {
        var bh;
        null === (bh = (0, Oh.h)()) || void 0 === bh || bh.send(eh.c.AchievementRequest, (0, eh.d)(JSON.stringify(hh)))
      },
      answerUiRequest(hh) {
        var bh;
        let {
          id: Bh,
          accepted: xh
        } = hh;
        null === (bh = (0, Oh.h)()) || void 0 === bh || bh.send(eh.c.UiRequestResp, (0, eh._)({
          Tv: Bh,
          Hv: xh,
          tv: 5
        }))
      },
      chooseRewardedAd(hh) {
        var bh;
        let {
          id: Bh,
          accepted: xh
        } = hh;
        null === (bh = (0, Oh.h)()) || void 0 === bh || bh.send(eh.c.UiRequestResponded, (0, eh.W)({
          id: Bh,
          accepted: xh
        }))
      },
      answerCreatorPurchase(hh) {
        var bh;
        null === (bh = (0, Oh.h)()) || void 0 === bh || bh.send(eh.c.CreatorPurchaseAnswer, (0, eh.s)(hh))
      },
      requestLeaderboard(hh) {
        var bh;
        let {
          category: Bh,
          timeframe: xh,
          seeTop: Vh
        } = hh;
        null === (bh = (0, Oh.h)()) || void 0 === bh || bh.send(eh.c.LeaderboardRequest, {
          category: Bh,
          timeframe: xh,
          seeTop: Vh
        })
      }
    };
    let KB = !1;

    function mB() {
      KB || (KB = !0, (0, Lh.f)(jh.j, (hh => {
        const bh = (0, Gh.c)(jh.j, hh);
        "string" === typeof bh && Promise.resolve().then((() => Bh(5171))).then((hh => {
          let {
            onCosmeticPackGranted: Bh
          } = hh;
          Bh(bh)
        }))
      })), (0, Lh.f)(jh.eb, (hh => {
        const bh = (0, Gh.c)(jh.eb, hh);
        "number" === typeof bh && oh.i.OW("serverUpdating", Date.now() + bh, !0)
      })), (0, Lh.f)(jh.D, (hh => {
        const bh = (0, Gh.c)(jh.D, hh);
        if ((0, Gh.b)(bh)) {
          const {
            XV: hh,
            KV: Bh
          } = bh;
          ! function(hh) {
            let {
              XV: bh,
              KV: Bh
            } = hh;
            const xh = null !== bh && void 0 !== bh ? bh : (0, rb.c)().gameNameWithVariation;
            (0, ZB.r)(xh) && ((0, WB.i)(), (0, nB.bb)((() => {
              console.log("Received matchmaking order from game server to game", bh), (0, Ah.l)("inGameReplay"), (0, oB.navigatePreserveSearch)((0, RB.d)(xh, null !== Bh && void 0 !== Bh ? Bh : void 0))
            }), "video_start"))
          }({
            XV: "string" === typeof hh ? hh : null,
            KV: "string" === typeof Bh ? Bh : null
          })
        }
      })), (0, Lh.f)(lh.Mc.NewUiRequest, (hh => {
        const bh = (0, Gh.f)(hh);
        (0, Gh.b)(bh) && "number" === typeof bh.id && (0, Gh.b)(bh.clientParameters) && function(hh, bh) {
          oh.i.OW("newUiRequest", {
            id: hh,
            clientParameters: bh
          }, !0)
        }(bh.id, bh.clientParameters)
      })), (0, Lh.f)(jh.Z, (hh => {
        const bh = (0, Gh.c)(jh.Z, hh);
        "number" === typeof bh && function(hh) {
          oh.i.OW("removeUiRequest", hh, !0);
          const bh = tB.get(hh);
          bh && (bh.tearDownNotification(), tB.delete(hh))
        }(bh)
      })), (0, Lh.e)(fB), (0, Lh.f)(lh.Mc.UiRequestPopup, (hh => {
        const bh = (0, Gh.f)(hh);
        if ((0, Gh.b)(bh) && "number" === typeof bh.id && ("string" === typeof bh.text || (0, Gh.b)(bh.text) && "string" === typeof bh.text.translationKey)) {
          const hh = bh.id;
          ! function(hh, bh, Bh, Vh) {
            const kh = "string" === typeof bh ? {
                translationKey: bh
              } : bh,
              Oh = TB.NotificationProvider.showPromptPopup({
                title: kh.translationKey,
                textOpts: {
                  title: (0, HB.i)(kh.params, xh.gameBridge.latest("hiddenPlayerNames"))
                },
                confirmText: "general:yes",
                cancelText: "general:no",
                tone: Bh ? "destructive" : "default",
                unlockPointerKey: "uiRequestPopup"
              });
            tB.set(hh, Oh), Oh.getResult().then((bh => {
              tB.delete(hh), "notificationTornDown" !== bh && Vh(bh)
            }))
          }(hh, bh.text, !0 === bh.destructive, (bh => {
            XB.answerUiRequest({
              id: hh,
              accepted: bh
            })
          }))
        }
      })), (0, Lh.f)(lh.Mc.TopRightHelper, (hh => {
        const bh = (0, Gh.f)(hh);
        void 0 !== bh && oh.i.OW("TopRightHelper", bh, !0)
      })), (0, Lh.f)(lh.Mc.TaskProgress, (hh => {
        const bh = (0, Gh.f)(hh);
        (0, Gh.b)(bh) && "string" === typeof bh.taskId && "number" === typeof bh.progress && vB({
          taskId: bh.taskId,
          progress: bh.progress
        })
      })))
    }
    const wB = Jh.l.cH / 2,
      lB = [wB, -wB, -wB, -wB, wB, wB, -wB, wB],
      CB = [0, 0, 0];

    function iB(hh, bh, Bh) {
      for (let xh = 0; xh < hh.length; xh += 2)
        if (hh[xh] === bh && hh[xh + 1] === Bh) return !0;
      return !1
    }
    const YB = {
      blocksStandingOn: function() {
        const hh = (0, Oh.h)();
        if (null === hh) return [];
        const {
          api: bh,
          chunks: Bh,
          tables: xh
        } = hh;
        if (!bh.readPosition(bh.localId, CB)) return [];
        const [Vh, kh, vh] = CB, Zh = Math.ceil(kh) - 1, Rh = [], nh = [];
        for (let Oh = 0; Oh < lB.length; Oh += 2) {
          const hh = Vh + lB[Oh],
            bh = vh + lB[Oh + 1];
          if (Number.isInteger(hh) || Number.isInteger(bh)) continue;
          const kh = Math.floor(hh),
            oh = Math.floor(bh);
          if (iB(nh, kh, oh)) continue;
          const Wh = Bh.iZ(kh, Zh, oh);
          xh.isSolidBlockId(Wh) && (nh.push(kh, oh), Rh.push(xh.nameOfId(Wh)))
        }
        return Rh
      },
      dropAhead: function() {
        const hh = (0, Oh.h)();
        return null !== hh && 0 !== (Sh.r.playerFlags(hh.api.apiView, 0) & Sh.Ld.DropAhead)
      }
    };
    var QB = Bh(43110),
      LB = Bh(44536),
      pB = Bh(10731),
      dB = Bh(44440);
    const IB = new Set(["replayLoad", "replaySave", "replaySaveAs", "replayTimelineZoomIn", "replayTimelineZoomOut"]),
      JB = new Set(["replaySkipBack", "replaySkipForward", "replaySpeedUp", "replaySpeedDown", "replayRecordKeyframe"]);

    function SB() {
      const hh = new Set;
      return {
        add: bh => (hh.add(bh), () => {
          hh.delete(bh)
        }),
        fire() {
          for (const bh of hh) bh()
        }
      }
    }
    const aB = Object.freeze([]);

    function NB(hh, bh) {
      let Bh, {
        rereads: xh,
        followLocalId: Vh
      } = bh;
      const Oh = () => (Bh = (0, Wh.k)(Bh, hh()), Bh);
      return {
        current: Oh,
        watch(hh) {
          const bh = (0, Qh.d)((bh => {
            xh(bh) && hh(Oh())
          }));
          if (!Vh) return bh;
          let Bh = (0, Yh.e)();
          const vh = (0, kh.r)((() => {
            const bh = (0, Yh.e)();
            bh !== Bh && (Bh = bh, hh(Oh()))
          }));
          return () => {
            bh(), vh()
          }
        }
      }
    }
    const gB = {
        players: NB((function() {
          const hh = Qh.f.ids(),
            bh = {};
          for (const kh of hh) {
            var Bh, xh, Vh;
            bh[kh] = {
              name: null !== (Bh = Qh.f.getName(kh)) && void 0 !== Bh ? Bh : null,
              ranks: null !== (xh = Qh.f.getSetting(kh, "ranks")) && void 0 !== xh ? xh : aB,
              cosmetics: null !== (Vh = (0, Qh.h)(kh)) && void 0 !== Vh ? Vh : null
            }
          }
          return {
            ids: hh,
            byId: bh,
            localId: (0, Yh.e)()
          }
        }), {
          rereads: hh => "roster" !== hh.kind || hh.members || hh.settings.has("ranks"),
          followLocalId: !0
        }),
        lobbyLeaderboardRows: NB((function() {
          const hh = {};
          for (const Vh of Qh.f.ids()) {
            var bh, Bh, xh;
            hh[Vh] = {
              colour: null !== (bh = Qh.f.getSetting(Vh, "colorInLobbyLeaderboard")) && void 0 !== bh ? bh : null,
              values: null !== (Bh = Qh.f.getSetting(Vh, "lobbyLeaderboardValues")) && void 0 !== Bh ? Bh : null,
              tags: null !== (xh = Qh.f.getSetting(Vh, "lobbyLeaderboardTags")) && void 0 !== xh ? xh : null
            }
          }
          return hh
        }), {
          rereads: function(hh) {
            if ("roster" !== hh.kind) return "reset" === hh.kind;
            const {
              members: bh,
              settings: Bh
            } = hh;
            return bh || Bh.has("colorInLobbyLeaderboard") || Bh.has("lobbyLeaderboardValues") || Bh.has("lobbyLeaderboardTags")
          },
          followLocalId: !1
        })
      },
      FB = {
        cosmeticsUpdated: {
          watch: hh => (0, Qh.d)((bh => {
            if ("cosmetics" !== bh.kind) return;
            const Bh = (0, Yh.e)();
            hh(bh.updates.map((hh => {
              let {
                ZV: bh,
                RV: xh,
                nV: Vh
              } = hh;
              return {
                local: bh === Bh,
                RV: xh,
                nV: Vh
              }
            })))
          }))
        }
      };
    var sB = Bh(6229),
      qB = Bh(2374),
      zB = Bh(1189),
      cB = Bh(44665);
    let DB = !1,
      jB = null;
    var eB = Bh(39803),
      GB = Bh(42960);
    const yB = {
      setShopOpen(hh) {
        var bh;
        null === (bh = (0, Oh.h)()) || void 0 === bh || bh.send(eh.c.ShopMenuChanged, (0, eh.R)(hh))
      },
      buyShopItem(hh) {
        var bh;
        let {
          categoryKey: Bh,
          itemKey: xh,
          userInput: Vh
        } = hh;
        null === (bh = (0, Oh.h)()) || void 0 === bh || bh.send(eh.c.ItemBought, {
          categoryKey: Bh,
          itemKey: xh,
          shopVersion: Rh.c.get("_shopVersion"),
          userInput: Vh
        })
      },
      saveBedwarsQuickBuy(hh) {
        var bh;
        let {
          pins: Bh
        } = hh;
        null === (bh = (0, Oh.h)()) || void 0 === bh || bh.clientApi.sendMessageToServer(eB.c, {
          bedwarsQuickBuyPins: Bh
        })
      },
      setLobbyPromoShown(hh) {
        var bh;
        null === (bh = (0, Oh.h)()) || void 0 === bh || bh.clientApi.sendMessageToServer(GB.g, {
          shown: hh
        })
      }
    };
    let PB = !1;
    var rB = Bh(8185);
    const UB = Ib.z.LookFrozen | Ib.z.ClicksSuppressed;

    function AB(hh, bh) {
      var Bh;
      null !== (Bh = (0, Oh.h)()) && void 0 !== Bh && Bh.send(hh, bh) || console.warn(`[bloxd-wasm-client] message ${hh} not sent: no live game or the core's command ring is full`)
    }(0, Lh.f)(jh.ib, (hh => {
      const bh = (0, Gh.c)(jh.ib, hh);
      void 0 !== bh && oh.i.OW("setDiscordReportKey", bh)
    }));
    const MB = {
      ignorePlayer(hh) {
        AB(eh.c.IgnoreUser, (0, eh.B)({
          vv: hh
        }))
      },
      reportPlayer(hh) {
        let {
          playerId: bh,
          chatMsgId: Bh,
          contextChatMsgIds: xh,
          policy: Vh,
          details: kh
        } = hh;
        AB(eh.c.UserReport, (0, eh.nb)({
          pZ: bh,
          dZ: Bh,
          policy: Vh,
          lZ: kh,
          IZ: xh
        }))
      },
      reportWorldCodeChat(hh) {
        let {
          chatMsgId: bh,
          policy: Bh,
          details: xh
        } = hh;
        AB(eh.c.UserReport, (0, eh.nb)({
          pZ: "",
          dZ: bh,
          policy: Bh,
          lZ: xh,
          IZ: []
        }))
      },
      requestDiscordReportKey(hh) {
        AB(eh.c.ReqDiscordReportKey, (0, eh.N)(hh))
      },
      reportLobbyOrGame(hh) {
        let {
          target: bh,
          policy: Bh,
          details: xh
        } = hh;
        "customGame" === bh ? AB(eh.c.CustomGameReport, (0, eh.v)({
          policy: Bh,
          lZ: xh
        })) : AB(eh.c.LobbyReport, (0, eh.E)({
          policy: Bh,
          lZ: xh
        }))
      },
      updateMyCosmetic(hh) {
        AB(eh.c.UpdateMyCosmetic, (0, eh.jb)(hh))
      },
      holdEmoteWheel(hh) {
        !hh || Sb ? (0, rB.e)(UB, hh ? UB : 0) : oh.i.OW("requestEmoteWheelHoldRelease")
      }
    };
    var EB = Bh(44833),
      uB = Bh(10287);
    const hx = [0, 0, 0],
      bx = [0, 0, 0],
      Bx = [0, 0, 0],
      xx = {
        blockAtViewPoint(hh) {
          let {
            x: bh,
            y: Bh
          } = hh;
          const xh = (0, Oh.h)();
          if (null === xh || void 0 === xh || !xh.renderFrame.hasView) return null;
          const {
            renderFrame: Vh,
            clientApi: kh,
            api: vh
          } = xh;
          let Zh = 0;
          return function(hh, bh, Bh, xh, Vh, kh) {
            const Oh = [Math.floor(bh[0]), Math.floor(bh[1]), Math.floor(bh[2])],
              vh = [0, 0, 0],
              Zh = [1 / 0, 1 / 0, 1 / 0],
              Rh = [1 / 0, 1 / 0, 1 / 0];
            for (let Wh = 0; Wh < 3; Wh++) vh[Wh] = Math.sign(Bh[Wh]), 0 !== vh[Wh] && (Rh[Wh] = Math.abs(1 / Bh[Wh]), Zh[Wh] = (Oh[Wh] + (vh[Wh] > 0 ? 1 : 0) - bh[Wh]) / Bh[Wh]);
            let nh = 0,
              oh = Math.abs(Bh[0]) > Math.abs(Bh[1]) ? 0 : 1;
            for (Math.abs(Bh[2]) > Math.abs(Bh[oh]) && (oh = 2); nh <= xh;) {
              if (hh(Oh[0], Oh[1], Oh[2])) return Vh[0] = Oh[0], Vh[1] = Oh[1], Vh[2] = Oh[2], kh[0] = 0, kh[1] = 0, kh[2] = 0, kh[oh] = -vh[oh], !0;
              oh = Zh[0] < Zh[1] ? 0 : 1, Zh[2] < Zh[oh] && (oh = 2), nh = Zh[oh], Oh[oh] += vh[oh], Zh[oh] += Rh[oh]
            }
            return !1
          }(((hh, bh, Bh) => (Zh = kh.getBlockId(hh, bh, Bh), 0 !== Zh)), Vh.cameraPosition, function(hh, bh, Bh, xh) {
            const Vh = 2 * bh - 1,
              kh = 1 - 2 * Bh,
              Oh = hh(0) - Vh * hh(3),
              vh = hh(4) - Vh * hh(7),
              Zh = hh(8) - Vh * hh(11),
              Rh = hh(1) - kh * hh(3),
              nh = hh(5) - kh * hh(7),
              oh = hh(9) - kh * hh(11);
            xh[0] = vh * oh - Zh * nh, xh[1] = Zh * Rh - Oh * oh, xh[2] = Oh * nh - vh * Rh;
            const Wh = xh[0] * hh(3) + xh[1] * hh(7) + xh[2] * hh(11) < 0 ? -1 : 1,
              Th = Math.hypot(xh[0], xh[1], xh[2]) * Wh;
            return xh[0] /= Th, xh[1] /= Th, xh[2] /= Th, xh
          }((hh => Sh.r.viewProj(vh.apiView, 0, hh)), bh, Bh, hx), 128, bx, Bx) ? {
            pos: [bx[0], bx[1], bx[2]],
            normal: [Bx[0], Bx[1], Bx[2]],
            name: (0, uB.i)(Zh)
          } : null
        }
      },
      Vx = {
        setBlockHighlight(hh) {
          var bh;
          null === (bh = (0, Oh.h)()) || void 0 === bh || bh.setBlockHighlight(hh)
        }
      };
    var kx = Bh(2653),
      Ox = Bh(44691),
      vx = Bh(44639),
      Zx = Bh(44836),
      Rx = Bh(2807),
      nx = Bh(913);
    const ox = {
        icon: ".EntireInventoryWrapper .InvenBodyRight .InvenItem .DrawnBlockIcon",
        fallbackRem: 4,
        asked: new Set
      },
      Wx = {
        icon: ".EntireInventoryWrapper .LazyLoadedItemWrapper .InvenItem .DrawnBlockIcon",
        fallbackRem: .9 * ox.fallbackRem,
        asked: new Set
      },
      Tx = 2e3,
      Hx = 4;
    let tx = [],
      fx = !1,
      Xx = !1,
      Kx = !1;
    const mx = new Set,
      wx = [];
    let lx = 0,
      Cx = null;

    function ix() {
      return fx && (0, Ox.k)()
    }

    function Yx() {
      let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xh.gameBridge.latest("inventory");
      if (Kx && !Xx) {
        for (const Bh of hh.player) {
          var bh;
          if (null !== Bh) Qx(null !== (bh = Bh.icon) && void 0 !== bh ? bh : Bh.name, ox)
        }
        for (const hh of [...Sh.z, ...tx]) Qx(hh, Wx);
        px()
      }
    }

    function Qx(hh, bh) {
      bh.asked.has(hh) || mx.has(hh) || ("model" === xh.gameBridge.lookup("itemIcon", hh).kind ? (bh.asked.add(hh), wx.push({
        name: hh,
        slot: bh
      })) : mx.add(hh))
    }

    function Lx(hh) {
      tx = hh, Yx()
    }

    function px() {
      !Kx || Xx || null !== Cx || 0 === wx.length || lx >= Hx || (Cx = (0, nx.h)((() => {
        Cx = null;
        const hh = wx.shift();
        void 0 !== hh && Kx && (lx++, async function(hh, bh) {
          var Bh, Vh;
          if (await (0, Ox.w)(), !Kx) return void bh.asked.delete(hh);
          if (!(0, Ox.k)()) return void(Xx = !0);
          const kh = window.devicePixelRatio,
            Oh = null !== (Bh = null === (Vh = document.querySelector(bh.icon)) || void 0 === Vh ? void 0 : Vh.getBoundingClientRect().width) && void 0 !== Bh ? Bh : 0,
            vh = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
            Zh = Math.round((Oh > 0 ? Oh : bh.fallbackRem * vh) * kh);
          try {
            await xh.gameBridge.query("blockIcon", {
              name: hh,
              size: Zh,
              lineWidth: (0, Rx.b)(kh)
            }) || bh.asked.delete(hh)
          } catch {
            bh.asked.delete(hh)
          }
        }(hh.name, hh.slot).finally((() => {
          lx--, px()
        })), px())
      }), {
        timeoutMs: Tx
      }))
    }
    var dx = Bh(10281),
      Ix = Bh(8430);
    const Jx = "particle-",
      Sx = new Set(Ix.e);

    function ax(hh) {
      return Sx.has(hh)
    }
    var Nx = Bh(44839),
      gx = Bh(6797),
      Fx = Bh(6806);
    let sx = null,
      qx = null;

    function zx(hh) {
      const bh = hh.startsWith(Fx.i),
        Bh = hh.startsWith(Fx.m),
        [xh, Vh = xh, kh = xh] = (bh ? hh.slice(Fx.i.length) : Bh ? hh.slice(Fx.m.length) : hh).split(Fx.e);
      return {
        top: xh,
        left: Vh,
        right: kh,
        half: bh,
        pane: Bh
      }
    }

    function cx(hh) {
      const bh = null === sx ? void 0 : (0, gx.b)(hh),
        Bh = void 0 === bh ? 0 : sx.codes[bh];
      return 0 === Bh ? void 0 : sx.pool[Bh - 1]
    }
    var Dx = Bh(6794),
      jx = Bh(13929);
    let ex = null,
      Gx = null;

    function yx(hh) {
      var bh, Bh;
      return null !== (bh = null === (Bh = Gx) || void 0 === Bh ? void 0 : Bh.drawnBlockModelIconUrl(hh)) && void 0 !== bh ? bh : null
    }
    var Px = Bh(44582),
      rx = Bh(44698);
    let Ux = null,
      Ax = !1,
      Mx = null,
      Ex = null,
      ux = null;

    function hV() {
      return Ux ??= Bh.e(9).then((() => Bh(40021))).then((hh => (Ax && (Ax = !1, (0, kx.e)()), {
        rotated: hh.rotatedBlockTextures,
        animated: hh.animatedBlockTextures,
        layout: hh
      })), (hh => (Ux = null, Ax = !0, console.warn("[bloxd-wasm-client] the built block atlas did not load, so block icons with no file of their own stay blank", hh), null))), Ux
    }
    async function bV() {
      if (null === Mx) {
        Ex ??= async function() {
          try {
            const [hh, bh] = await Promise.all([hV(), (0, Px.c)()]);
            null !== hh && (Mx = new rx.c(bh, hh.layout))
          } catch (hh) {
            console.warn("[blockIcon] icons draw from texture files: the built atlas's texture names did not load", hh)
          }
        }();
        const hh = Ex;
        ux ??= new Promise((bh => {
          const Bh = setTimeout(bh, 250);
          hh.then((() => {
            clearTimeout(Bh), bh()
          }))
        })), await ux
      }
      return Mx
    }
    var BV = Bh(42170),
      xV = Bh(42189);
    const VV = "item:";
    let kV = null,
      OV = null,
      vV = null,
      ZV = !1;

    function RV() {
      return ZV || (ZV = !0, (ex ??= Bh.e(3).then((() => Bh(65965))).then((hh => (Gx = hh, !0)), (hh => (console.warn("Block model icons failed to load, so model blocks show their flat sprite", hh), !1))), ex).then((hh => {
        hh && (0, kx.e)()
      }))), vV ??= Promise.all([(0, Dx.e)(), (qx ??= Bh.e(0).then((() => Bh(65959))).then((hh => {
        let {
          BLOCK_FACE_RUNS: bh,
          BLOCK_FACES: Bh,
          MAX_FACE_ITEM_ID: xh
        } = hh;
        sx = {
          codes: (0, Fx.z)(bh, xh + 1),
          pool: Bh.split(Fx.t).map(zx)
        }
      }), (hh => {
        throw qx = null, hh
      })), qx), (0, xV.g)(), Bh.e(291).then((() => Bh(39790)))]).then((hh => {
        let [, , bh, Bh] = hh;
        bh.followBundledTextures(), kV = bh, OV = Bh, (0, kx.e)()
      }), (hh => {
        vV = null, console.warn("[bloxd-wasm-client] the item icon tables did not load, so item icons stay blank", hh)
      })), vV
    }

    function nV(hh) {
      var bh, Bh;
      return null !== (bh = null === (Bh = (0, BV.j)()) || void 0 === Bh ? void 0 : Bh.textureUrl(hh)) && void 0 !== bh ? bh : kV.itemSpriteUrl(hh)
    }

    function oV(hh) {
      var bh, Bh;
      return null !== (bh = null === (Bh = (0, BV.j)()) || void 0 === Bh ? void 0 : Bh.textureUrl(hh)) && void 0 !== bh ? bh : null
    }

    function WV(hh) {
      var bh;
      return null !== (bh = oV(hh)) && void 0 !== bh ? bh : kV.blockTextureUrl(hh)
    }

    function TV(hh) {
      var bh;
      return null !== (bh = (0, Dx.b)(hh)) && void 0 !== bh ? bh : hh
    }

    function HV(hh) {
      const bh = (0, BV.j)();
      return null !== bh && (null !== bh.textureUrl(TV(hh)) || function(hh) {
        var bh, Bh;
        return null !== (bh = null === (Bh = Gx) || void 0 === Bh ? void 0 : Bh.blockModelIconModels(hh)) && void 0 !== bh ? bh : [hh]
      }(hh).some((hh => null !== bh.modelUrl(hh))))
    }

    function tV(hh) {
      return void 0 !== (0, gx.b)(hh) ? hh : /^[1-9][0-9]*$/.test(hh) ? (0, gx.d)(Number(hh)) : void 0
    }

    function fV(hh) {
      var bh;
      if (hh.startsWith(VV)) {
        var Bh;
        const bh = (0, Dx.b)(hh.slice(5));
        return null !== (Bh = void 0 === bh ? null : nV(bh)) && void 0 !== Bh ? Bh : kV.notFoundUrl()
      }
      return null !== (bh = kV.particleUrl(hh)) && void 0 !== bh ? bh : kV.notFoundUrl()
    }

    function XV(hh, bh) {
      let {
        half: Bh,
        pane: xh
      } = bh;
      return xh ? "PaneBlock" : "StairsBlock" === hh ? hh : Bh ? "SlabBlock" : "CubeBlock"
    }
    const KV = {
        async blockIcon(hh) {
          var bh;
          let {
            name: Bh,
            size: xh,
            lineWidth: Vh
          } = hh;
          await RV();
          const kh = null !== (bh = tV(Bh)) && void 0 !== bh ? bh : Bh,
            Oh = function(hh, bh, Bh) {
              return null !== Gx && Gx.hasBlockModelIcon(hh) ? Gx.getBlockModelIconUrl(hh, bh, Bh) : null
            }(kh, xh, Vh);
          if (null !== Oh) return Oh;
          const vh = cx(kh),
            Zh = (0, gx.b)(kh),
            Rh = void 0 === Zh || null === OV ? void 0 : OV.itemTypeNameOf(Zh);
          if (null === kV || void 0 === vh) return "";
          const nh = await bV(),
            oh = [vh.top, vh.left, vh.right].some((hh => null === WV(hh))),
            Wh = oh ? await hV() : null;
          if (oh && null === Wh) return "";
          const Th = hh => {
              var bh;
              const Bh = oV(hh);
              if (null !== Bh) return Bh;
              const xh = function(hh, bh) {
                var Bh, xh, Vh;
                return null !== (Bh = null !== (xh = null !== (Vh = WV(hh)) && void 0 !== Vh ? Vh : null === bh || void 0 === bh ? void 0 : bh.rotated[hh]) && void 0 !== xh ? xh : null === bh || void 0 === bh ? void 0 : bh.animated[hh]) && void 0 !== Bh ? Bh : kV.notFoundUrl()
              }(hh, Wh);
              return null !== (bh = null === nh || void 0 === nh ? void 0 : nh.cell(hh, xh)) && void 0 !== bh ? bh : xh
            },
            Hh = {
              top: Th(vh.top),
              left: Th(vh.left),
              right: Th(vh.right),
              itemType: XV(Rh, vh)
            },
            th = (0, BV.i)(),
            fh = 0 === th ? kh : `${kh}#${th}`;
          return (await (0, jx.d)()).drawBlockIconUrl(fh, xh, Vh, (() => Hh))
        }
      },
      mV = {
        itemIcon: function(hh) {
          var bh, Bh, Vh, kh;
          if (null === kV) return RV(), xh.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(hh);
          if (ax(hh)) return {
            kind: "icon",
            url: null !== (Bh = null !== (Vh = null === (kh = (0, BV.j)()) || void 0 === kh ? void 0 : kh.textureUrl(hh)) && void 0 !== Vh ? Vh : kV.ingameIconUrl(hh)) && void 0 !== Bh ? Bh : kV.notFoundUrl()
          };
          if (hh.startsWith(Jx)) return {
            kind: "icon",
            url: fV(hh.slice(9))
          };
          if (0 === (0, gx.e)()) return (0, Nx.b)(), xh.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(hh);
          const Oh = null !== (bh = tV(hh)) && void 0 !== bh ? bh : hh,
            vh = (0, gx.b)(Oh),
            Zh = void 0 === vh ? void 0 : OV.itemTypeNameOf(vh);
          if (void 0 !== cx(Oh)) return {
            kind: "drawnBlock"
          };
          const Rh = function(hh) {
            var bh;
            return null !== (bh = nV(TV(hh))) && void 0 !== bh ? bh : kV.notFoundUrl()
          }(Oh);
          if (function(hh) {
              return null !== Gx && Gx.hasBlockModelIcon(hh)
            }(Oh) && !HV(Oh)) return {
            kind: "model",
            url: Rh,
            drawn: yx(Oh)
          };
          if ("Gun" === Zh) return {
            kind: "gun",
            url: Rh
          };
          if (void 0 !== vh && "GrayscaleArmour" === OV.itemTypeOf(vh) || Object.hasOwn(dx.e, Oh)) {
            var nh;
            const bh = null !== (nh = (0, dx.g)(hh)) && void 0 !== nh ? nh : (0, dx.g)(Oh);
            if (bh) return {
              kind: "item",
              url: Rh,
              tint: bh
            }
          }
          return {
            kind: "item",
            url: Rh
          }
        },
        hasIcon: function(hh) {
          return void 0 !== tV(hh) || ax(hh) || hh.startsWith(Jx)
        },
        isItemName: function(hh) {
          return void 0 !== tV(hh)
        }
      };
    var wV = Bh(3052);
    let lV = !1,
      CV = null;

    function iV() {
      oh.i.subscribe("gamePlayable", (() => {
        !async function() {
          const hh = "static/media/itemsprites.517792f38297d544.bin";
          if (void 0 === hh || lV || null !== (0, wV.l)()) return;
          lV = !0;
          try {
            const [bh, {
              readItemSpriteSheet: xh
            }, {
              PacedItemSprites: Vh
            }, {
              gunzipped: kh
            }, Oh] = await Promise.all([YV(`${Bh.p}${hh}`), Bh.e(52).then((() => Bh(65975))), Bh.e(52).then((() => Bh(65977))), Bh.e(361).then((() => Bh(55206))), (0, xV.g)()]);
            CV = new Vh(xh(await kh(bh))), Oh.answerFromItemSpriteSheet(CV), (0, Ah.i)(Ah.d.get("gameState")) || CV.resume()
          } catch (bh) {
            lV = !1, console.warn("[bloxd-wasm-client] the item sprite sheet did not load (the next join fetches it again)", bh)
          }
        }()
      })), oh.i.subscribe("appManagerUpdated|gameState", (hh => {
        var bh, Bh;
        (0, Ah.i)(hh) ? null === (bh = CV) || void 0 === bh || bh.pause(): null === (Bh = CV) || void 0 === Bh || Bh.resume()
      }))
    }
    async function YV(hh) {
      const bh = await fetch(hh);
      if (!bh.ok) throw new Error(`HTTP ${bh.status}`);
      return new Uint8Array(await bh.arrayBuffer())
    }

    function QV() {
      (0, xh.installPageSources)({
        commands: {
          ...xh.DEFAULT_CLIENT_PAGE_SOURCES.commands,
          setChunkAddDistance: vx.j,
          prewarmCreativeIcons: Lx
        },
        queries: KV,
        lookups: {
          ...xh.DEFAULT_CLIENT_PAGE_SOURCES.lookups,
          ...mV,
          eC: vx.g,
          drawCallStats: Zx.h,
          iconsDrawAhead: ix
        }
      }), (0, kx.e)(), RV(), (0, jb.isWebKit)() || (0, Ox.w)(), fx || (fx = !0, oh.i.subscribe("gameJoined", (() => {
        var hh;
        Kx = !1, null === (hh = Cx) || void 0 === hh || hh(), Cx = null;
        for (const {
            name: bh,
            slot: Bh
          }
          of wx.splice(0)) Bh.asked.delete(bh)
      })), oh.i.subscribe("gamePlayable", (() => {
        Kx = !0, Yx()
      })), xh.gameBridge.subscribe("inventory", Yx), xh.gameBridge.subscribe("itemIconsVersion", (() => {
        mx.clear(), Yx()
      }))), iV()
    }
    var LV = Bh(402),
      pV = Bh(44842);

    function dV(hh) {
      return hh.map(Math.floor).join(" ")
    }

    function IV(hh) {
      return null === hh.amount || 1 === hh.amount ? hh.name : `${hh.amount} ${hh.name}`
    }
    var JV = Bh(44446);

    function SV(hh) {
      var bh, Bh, xh;
      if (!hh) return JV.i;
      const Vh = hh.playerFeet();
      if (!Vh) return "The player isn't in the world yet, so nothing in it can be seen.";
      const {
        slots: kh,
        heldSlot: Oh
      } = hh.inventory();
      return function(hh) {
        const bh = [];
        null !== hh.game && bh.push(`Game: ${hh.game}.`);
        const Bh = null === hh.health ? "" : `, health ${Math.round(hh.health)}${null===hh.maxHealth?"":` of ${Math.round(hh.maxHealth)}`}`;
        bh.push(`The player (the creator) stands at ${dV(hh.position)}${Bh}, ${hh.creative?"in":"not in"} creative mode.`);
        const xh = hh.slots[hh.heldSlot];
        bh.push(xh ? `Holding (slot ${hh.heldSlot}): ${IV(xh)}.` : `Holding nothing (slot ${hh.heldSlot} is empty).`);
        const Vh = hh.slots.flatMap(((hh, bh) => hh ? [`slot ${bh}: ${IV(hh)}`] : []));
        bh.push(Vh.length > 0 ? `Inventory: ${Vh.join(", ")}.` : "Inventory: empty.");
        const kh = bh => Math.hypot(bh.position[0] - hh.position[0], bh.position[1] - hh.position[1], bh.position[2] - hh.position[2]),
          Oh = [...hh.nearby].sort(((hh, bh) => kh(hh) - kh(bh)));
        if (0 === Oh.length) bh.push("No other players or mobs are near enough to see.");
        else {
          bh.push("Near them, nearest first:");
          for (const hh of Oh.slice(0, 20)) {
            const Bh = "player" === hh.kind ? `player "${hh.name||"?"}"` : hh.name && hh.name !== hh.kind ? `${hh.kind} "${hh.name}"` : hh.kind,
              xh = Math.round(kh(hh));
            bh.push(`- ${Bh} at ${dV(hh.position)}, ${xh} block${1===xh?"":"s"} away`)
          }
          Oh.length > 20 && bh.push(`- and ${Oh.length-20} more further away`)
        }
        return hh.droppedItems > 0 && bh.push(`${hh.droppedItems} dropped item${1===hh.droppedItems?" is":"s are"} on the ground nearby.`), bh.join("\n")
      }({
        game: null !== (bh = (0, rb.c)().gameNameWithVariation) && void 0 !== bh ? bh : null,
        position: Vh,
        health: null !== (Bh = Rh.c.get("_health")) && void 0 !== Bh ? Bh : null,
        maxHealth: null !== (xh = Rh.c.get("_totalMaxHealth")) && void 0 !== xh ? xh : null,
        creative: !0 === Rh.c.get("creative"),
        heldSlot: Oh,
        slots: kh,
        nearby: hh.nearby(),
        droppedItems: hh.droppedItems()
      })
    }

    function aV(hh) {
      if (null === hh || void 0 === hh || !hh.isCoreRunning) return null;
      const {
        api: bh,
        chunks: Bh,
        items: xh,
        tables: Vh
      } = hh;
      return {
        playerFeet() {
          const hh = bh.mC(bh.localId);
          return null !== hh && void 0 !== hh && hh.every(Number.isFinite) ? hh : null
        },
        chunkBlocks: hh => Bh.isLoaded(hh[0], hh[1], hh[2]) ? (hh, bh, xh) => Bh.iZ(hh, bh, xh) : null,
        blockName: hh => Vh.nameOfId(hh),
        inventory: () => ({
          slots: xh.playerItems().map((hh => hh ? {
            name: hh.name,
            amount: hh.amount
          } : null)),
          heldSlot: xh.selectedSlot
        }),
        nearby() {
          const Bh = [];
          for (let Vh = 0; Vh < bh.idStr.length; Vh++) {
            var xh;
            const kh = bh.idStr[Vh],
              Oh = bh.serverIds[Vh],
              vh = bh.kinds[Vh];
            if (null === kh || bh.isLocal(Oh) || vh >>> Sh.c !== Sh.o.Lifeform) continue;
            const Zh = bh.mC(Oh),
              Rh = LV.h[vh & Sh.f];
            Zh && void 0 !== Rh && Bh.push({
              kind: "Player" === Rh ? "player" : Rh,
              name: null !== (xh = hh.clientApi.getEntityName(kh)) && void 0 !== xh ? xh : null,
              position: Zh
            })
          }
          return Bh
        },
        droppedItems() {
          let hh = 0;
          for (let Bh = 0; Bh < bh.idStr.length; Bh++) null !== bh.idStr[Bh] && bh.kinds[Bh] >>> Sh.c === Sh.o.Item && hh++;
          return hh
        }
      }
    }
    const NV = {
        worldCodeAiChunk: hh => Promise.resolve(function(hh, bh) {
          if (!hh) return JV.e;
          const Bh = hh.playerFeet();
          if (!Bh) return "The player isn't in the world yet, so no blocks can be seen.";
          const xh = Jh.l.KW,
            Vh = (0, pV.f)(null !== bh && void 0 !== bh ? bh : Bh, xh),
            kh = hh.chunkBlocks(Vh);
          return kh ? (0, pV.b)(Vh, xh, ((bh, Bh, xh) => {
            const Vh = kh(bh, Bh, xh);
            return 0 === Vh ? null : hh.blockName(Vh).split("|")[0]
          }), Bh) : `The chunk from ${Vh.join(" ")} isn't loaded: only chunks near the player are. The player's feet are at ${Bh.map(Math.floor).join(" ")}.`
        }(aV((0, Oh.h)()), hh)),
        worldCodeAiGameState: () => Promise.resolve(SV(aV((0, Oh.h)())))
      },
      gV = function(hh) {
        const bh = SB(),
          xh = SB(),
          Vh = new Set,
          kh = new Set,
          Oh = () => {
            var bh, Bh;
            return null !== (bh = null === (Bh = hh.runtime()) || void 0 === Bh ? void 0 : Bh.currentViewer) && void 0 !== bh ? bh : null
          };
        let vh = null,
          Zh = null;
        const Rh = (hh, bh) => ({
            current: hh,
            watch(Bh) {
              let xh = hh();
              return bh.add((() => {
                const bh = hh();
                bh !== xh && (xh = bh, Bh(bh))
              }))
            }
          }),
          nh = hh => ({
            watch: bh => (hh.add(bh), () => {
              hh.delete(bh)
            })
          }),
          Th = hh => {
            const bh = Oh(),
              Bh = null === bh || void 0 === bh ? void 0 : bh.view;
            bh && Bh && bh.seek(Math.max(0, Math.min(Bh.totalTicks - 1, Bh.pW + hh * Ch.Id)))
          },
          Hh = {
            replay: Rh((() => {
              var hh;
              const bh = Oh(),
                Bh = null !== (hh = null === bh || void 0 === bh ? void 0 : bh.view) && void 0 !== hh ? hh : null;
              return null === bh || null === Bh || Bh.state === Ch.yd.None ? (vh = null, null) : (vh = (0, Wh.k)(vh, {
                id: bh.id,
                pW: Bh.pW,
                totalTicks: Bh.totalTicks,
                UW: Ch.Id,
                playing: Bh.state === Ch.yd.Playing,
                speed: Bh.speed,
                cameraMode: Bh.cameraMode,
                freecam: "freecam" === Bh.cameraMode
              }), vh)
            }), bh),
            replayEdits: Rh((() => {
              var hh;
              const bh = Oh(),
                Bh = null !== (hh = null === bh || void 0 === bh ? void 0 : bh.view) && void 0 !== hh ? hh : null;
              return null === bh || null === Bh || Bh.state === Ch.yd.None ? (Zh = null, null) : (Zh = (0, Wh.k)(Zh, {
                cameraKeyframes: [...bh.keyframes],
                playbackMark: Bh.mark,
                fileName: bh.fileName,
                unsavedChanges: bh.unsavedChanges,
                suggestSaveAs: bh.suggestSaveAs
              }), Zh)
            }), bh),
            replayRecorder: Rh((() => {
              var bh, Bh;
              return null !== (bh = null === (Bh = hh.runtime()) || void 0 === Bh ? void 0 : Bh.recorder.current) && void 0 !== bh ? bh : dB.e.states.replayRecorder.current()
            }), xh),
            replayVideoExporting: {
              current: LB.d,
              watch: hh => (0, oh.m)("replayViewer|videoExportChanged", (() => {
                hh((0, LB.d)())
              }))
            }
          },
          th = {
            replayUiActionRequested: nh(kh),
            replayViewerRequested: nh(Vh)
          },
          fh = hh => {
            for (const bh of Vh) bh(hh)
          },
          Xh = () => {
            var xh;
            !0 === (null === (xh = Oh()) || void 0 === xh ? void 0 : xh.isOpen) && Promise.all([Bh.e(139), Bh.e(94)]).then((() => Bh(65947))).then((Bh => {
              let {
                startWasmReplayVideoExport: xh
              } = Bh;
              return xh({
                viewer: Oh,
                canvas: () => {
                  var bh, Bh;
                  return null !== (bh = null === (Bh = hh.canvas) || void 0 === Bh ? void 0 : Bh.call(hh)) && void 0 !== bh ? bh : null
                },
                watchViewer: bh.add,
                requestViewer: fh
              })
            }), (hh => {
              console.error("Couldn't load the video export", hh), TB.NotificationProvider.showAlertPopup({
                title: "Video export failed",
                subtitle: "Check your connection, then try again."
              })
            })).catch((hh => {
              console.error("The video export failed", hh)
            }))
          },
          Kh = {
            replayAction(hh) {
              if ((0, LB.d)()) return;
              const bh = Oh();
              switch (hh) {
                case "replaySkipBack":
                  Th(-1);
                  break;
                case "replaySkipForward":
                  Th(1);
                  break;
                case "replaySpeedUp":
                case "replaySpeedDown":
                  null !== bh && void 0 !== bh && bh.view && bh.setSpeed((0, QB.i)(bh.view.speed, "replaySpeedUp" === hh ? "up" : "down"));
                  break;
                case "replayRecordKeyframe":
                  null === bh || void 0 === bh || bh.addKeyframe()
              }
            },
            setReplayPlaying(hh) {
              var bh, Bh;
              (0, LB.d)() || (hh ? null === (bh = Oh()) || void 0 === bh || bh.play() : null === (Bh = Oh()) || void 0 === Bh || Bh.pause())
            },
            seekReplay(hh) {
              var bh;
              let {
                pW: Bh,
                ignorePlaybackMark: xh
              } = hh;
              null === (bh = Oh()) || void 0 === bh || bh.seek(Bh, null !== xh && void 0 !== xh && xh)
            },
            setReplayCameraMode(hh) {
              var bh;
              null === (bh = Oh()) || void 0 === bh || bh.setCameraMode(hh)
            },
            syncReplayCameraMode() {},
            setReplayCameraKeyframe(hh) {
              var bh;
              null === (bh = Oh()) || void 0 === bh || bh.setKeyframe(hh)
            },
            moveReplayCameraKeyframe(hh) {
              var bh;
              let {
                from: Bh,
                to: xh
              } = hh;
              null === (bh = Oh()) || void 0 === bh || bh.moveKeyframe(Bh, xh)
            },
            deleteReplayCameraKeyframes(hh) {
              var bh;
              let {
                start: Bh,
                end: xh
              } = hh;
              null === (bh = Oh()) || void 0 === bh || bh.deleteKeyframes(Bh, xh)
            },
            setReplayPlaybackMark(hh) {
              var bh;
              null === (bh = Oh()) || void 0 === bh || bh.setMark(hh)
            },
            playReplayFromStart() {
              var hh;
              null === (hh = Oh()) || void 0 === hh || hh.playFromStart()
            },
            cropReplay(hh) {
              var bh, Bh;
              let {
                start: xh,
                end: Vh
              } = hh;
              return !(0, LB.d)() && (null !== (bh = null === (Bh = Oh()) || void 0 === Bh ? void 0 : Bh.crop(xh, Vh)) && void 0 !== bh && bh)
            },
            holdReplayForShaderPackFailure(hh) {
              const bh = Oh();
              bh && (bh.holdForShaderPackFailure(), function(hh) {
                Bh.e(166).then((() => Bh(42699))).then((bh => {
                  let {
                    shaderPackPage: Bh
                  } = bh;
                  Bh.block(hh)
                })).catch((hh => {
                  console.warn("[bloxd-wasm-client] the shader pack could not be blocked", hh)
                }))
              }(hh))
            },
            exportReplayVideo() {
              Xh()
            },
            toggleRecording() {
              var bh;
              null === (bh = hh.runtime()) || void 0 === bh || bh.recorder.toggleRecording()
            },
            saveClip() {
              var bh;
              null === (bh = hh.runtime()) || void 0 === bh || bh.recorder.saveClip()
            },
            setRecorderPrefs(bh) {
              var Bh;
              let {
                clipping: xh,
                clipSeconds: Vh
              } = bh;
              null === (Bh = hh.runtime()) || void 0 === Bh || Bh.recorder.setPrefs(xh, Vh)
            },
            setReplayViewerOpen(bh) {
              var Bh;
              (0, Lb.e)(bh) && (null === (Bh = hh.runtime()) || void 0 === Bh || Bh.recorder.viewerShown(bh))
            },
            recordFlyingMiddleText(bh) {
              var Bh;
              let {
                content: xh,
                Vx: Vh,
                angle: kh,
                kx: Oh
              } = bh;
              null === (Bh = hh.runtime()) || void 0 === Bh || Bh.recorder.recordFlyingText(JSON.stringify(xh), Vh, kh, Oh)
            },
            dragReplayCamera(bh) {
              var Bh;
              let {
                dx: xh,
                dy: Vh
              } = bh;
              null === (Bh = hh.freecam()) || void 0 === Bh || Bh.drag(xh, Vh)
            },
            moveReplayFreecam(bh) {
              var Bh;
              null === (Bh = hh.freecam()) || void 0 === Bh || Bh.move(bh)
            },
            holdReplayFreecamVertical(bh) {
              var Bh;
              let {
                action: xh,
                held: Vh
              } = bh;
              null === (Bh = hh.freecam()) || void 0 === Bh || Bh.holdVertical(xh, Vh)
            }
          },
          mh = hh => {
            var bh;
            const Bh = Oh(),
              xh = null !== (bh = null === Bh || void 0 === Bh ? void 0 : Bh.view) && void 0 !== bh ? bh : null;
            IB.has(hh) ? (hh => {
              for (const bh of kh) bh(hh)
            })(hh) : JB.has(hh) ? Kh.replayAction(hh) : "replayPlayPause" === hh ? Bh && xh && xh.state !== Ch.yd.None && Kh.setReplayPlaying(xh.state !== Ch.yd.Playing) : "replayChangeCameraMode" === hh ? null === Bh || void 0 === Bh || Bh.cycleCameraMode() : "replayExit" === hh ? !0 === (null === Bh || void 0 === Bh ? void 0 : Bh.inPlayback) && (0, rb.k)((0, pB.h)()) : "replayExportVideo" === hh && Xh()
          };
        let wh = !1;
        return {
          states: Hh,
          events: th,
          commands: Kh,
          lookups: {
            replayCamera() {
              var bh, Bh, xh;
              return !0 !== (null === (bh = Oh()) || void 0 === bh ? void 0 : bh.isOpen) ? null : null !== (Bh = null === (xh = hh.cameraView) || void 0 === xh ? void 0 : xh.call(hh)) && void 0 !== Bh ? Bh : null
            },
            leaveGameReloadsPage() {
              var hh;
              return !0 === (null === (hh = Oh()) || void 0 === hh ? void 0 : hh.inPlayback)
            }
          },
          feed: {
            viewerChanged: () => {
              var hh;
              const Bh = !0 === (null === (hh = Oh()) || void 0 === hh ? void 0 : hh.inPlayback);
              Bh !== wh && (wh = Bh, oh.i.OW("connectedGameChanged")), bh.fire()
            },
            recorderChanged: xh.fire,
            keyDown: hh => {
              var bh;
              switch (hh) {
                case "recordGame":
                  return void Kh.toggleRecording();
                case "recordClip":
                  return void((0, Lb.c)() || Kh.saveClip())
              }(0, LB.d)() || ("replayViewerOpen" !== hh ? hh.startsWith("replay") && ((0, Lb.c)() || !0 === (null === (bh = Oh()) || void 0 === bh ? void 0 : bh.inPlayback)) && mh(hh) : fh("toggle"))
            }
          }
        }
      }({
        runtime: Vh.s,
        cameraView: () => {
          var hh;
          const bh = null === (hh = (0, Oh.h)()) || void 0 === hh ? void 0 : hh.renderFrame;
          if (!bh) return null;
          const [Bh, xh, Vh] = bh.cameraPosition, [kh, vh, Zh] = bh.cameraDirection;
          return {
            position: [Bh, xh, Vh],
            direction: [kh, vh, Zh]
          }
        },
        canvas: () => {
          var hh, bh, Bh;
          return null !== (hh = null === (bh = (Bh = (0, kh.B)()).canvas) || void 0 === bh ? void 0 : bh.call(Bh)) && void 0 !== hh ? hh : null
        },
        freecam: Vh.p
      }),
      FV = {
        states: {
          ...Kb,
          ...ib.k,
          ...gV.states,
          ...gB,
          ...uh
        },
        events: {
          ...mb,
          ...ph,
          ...ib.g,
          ...qh.d,
          ...EB.g,
          ...gV.events,
          ...FB,
          ...sh.g
        },
        commands: {
          ...Fh,
          ...lb,
          ...Ih,
          ...ib.d,
          ...XB,
          ...MB,
          ...sh.f,
          ...Mb,
          ...gV.commands,
          ...yB,
          ...hb,
          ...Vx,
          ...Yb
        },
        queries: {
          ...ib.j,
          ...NV
        },
        lookups: {
          ...Cb,
          ...Ph,
          ...EB.j,
          ...gV.lookups,
          ...gh,
          ...YB,
          ...xx,
          ...bb
        }
      };

    function sV() {
      (0, vh.d)(Lh.j), (0, Vh.v)(gV.feed), (0, qh.h)(), mB(), PB || (PB = !0, (0, Lh.f)(jh.o, (hh => {
        const bh = (0, Gh.c)(jh.o, hh);
        (0, Gh.b)(bh) && oh.i.OW("showShopFromServer", {
          toggle: bh.nh,
          Wh: bh.Wh
        }, !0)
      })), (0, Lh.f)(lh.Mc.OverShopInfo, (hh => {
        const bh = (0, Gh.f)(hh);
        (0, Gh.b)(bh) && oh.i.OW("overShopInfo", bh.info, !0)
      })), (0, Lh.f)(lh.Mc.ShowShopTutorial, (() => {
        oh.i.OW("showShopTutorial", null, !0)
      }))), DB || (DB = !0, (0, Lh.d)((() => {
        var hh;
        (0, sB.resetLeaveEvents)(), null === (hh = jB) || void 0 === hh || hh(), jB = (0, Lh.b)() ? (0, zB.u)(Lh.b) : null, (0, Lh.b)() || oh.i.iK()
      })), (0, Lh.f)(lh.Mc.SetCookie, (hh => {
        const bh = (0, Gh.f)(hh),
          Bh = (0, rb.c)().gameNameWithVariation;
        (0, Gh.b)(bh) && "string" === typeof bh.key && null !== Bh && (0, qB.setCookie)(Bh, bh.key, bh.value)
      })), (0, Lh.f)(lh.Mc.LeaveValues, (hh => {
        const bh = (0, Gh.f)(hh);
        if ((0, Gh.b)(bh) && "string" === typeof bh.leaveEventType) {
          const {
            leaveEventType: hh,
            category: Bh,
            subCategory: xh,
            value: Vh
          } = bh;
          (0, sB.updateLeaveValue)({
            leaveEventType: hh,
            category: Bh,
            subCategory: xh,
            value: Vh
          })
        }
      })), (0, Lh.f)(lh.Mc.CustomAnalyticsEvent, (hh => {
        const bh = (0, Gh.f)(hh);
        if ((0, Gh.b)(bh) && "string" === typeof bh.cat1) {
          const {
            cat1: hh,
            cat2: Bh,
            cat3: xh,
            value: Vh
          } = bh;
          (0, sB.logCustomAnalyticsEvent)({
            cat1: hh,
            cat2: Bh,
            cat3: xh,
            value: Vh
          })
        }
      })), (0, Lh.f)(lh.Mc.ProgressionEvent, (hh => {
        const bh = (0, Gh.f)(hh);
        if ((0, Gh.b)(bh)) {
          const {
            type: hh,
            location1: Bh,
            location2: xh,
            location3: Vh,
            score: kh
          } = bh;
          (0, sB.logProgressionEvent)({
            type: hh,
            location1: Bh,
            location2: xh,
            location3: Vh,
            score: kh
          })
        }
      })), (0, Lh.f)(lh.Mc.ResourceEvent, (hh => {
        const bh = (0, Gh.f)(hh);
        if ((0, Gh.b)(bh)) {
          const {
            type: hh,
            resourceType: Bh,
            amount: xh,
            category: Vh,
            itemName: kh
          } = bh;
          (0, sB.logResourceEvent)({
            type: hh,
            resourceType: Bh,
            amount: xh,
            category: Vh,
            itemName: kh
          })
        }
      })), (0, Lh.f)(lh.Mc.LeaderboardResponse, (hh => {
        const bh = (0, Gh.f)(hh);
        if ((0, Gh.b)(bh)) {
          const {
            category: hh,
            timeframe: Bh,
            seeTop: xh,
            data: Vh
          } = bh;
          oh.i.OW("leaderboardResponse", {
            category: hh,
            timeframe: Bh,
            seeTop: xh,
            data: Vh
          })
        }
      })), (0, Lh.f)(jh.x, (hh => {
        const bh = (0, Gh.c)(jh.x, hh);
        "string" === typeof bh && (0, cB.b)(hh.conn, bh)
      })), (0, Lh.f)(jh.y, (hh => {
        const bh = (0, Gh.c)(jh.y, hh);
        "string" === typeof bh && console.error(`[logErrorToConsole]: ${bh}`)
      }))), Uh(), (0, EB.d)(), Ab || (Ab = !0, (0, Lh.f)(jh.i, (hh => {
        const bh = (0, Gh.c)(jh.i, hh);
        void 0 !== bh && (0, Ub.w)(bh)
      }))), OB(), zb(), Vb || (Vb = !0, (0, kh.p)(kb)), xh.gameBridge.attach(FV), QV()
    }
  },
  42189: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Oh,
      g: () => vh
    });
    var xh = Bh(42191);
    let Vh = null,
      kh = null;

    function Oh() {
      return Vh ??= Bh.e(87).then((() => Bh(45051))).catch((hh => {
        throw Vh = null, hh
      })), Vh
    }

    function vh() {
      return kh ??= Promise.all([Oh(), (0, xh.f)()]).then((hh => {
        let [bh] = hh;
        return bh
      }), (hh => {
        throw kh = null, hh
      })), kh
    }
  },
  10281: (hh, bh, Bh) => {
    function xh(hh) {
      let bh = kh[hh];
      const Bh = hh.split(" ");
      if (Bh.splice(Bh.length - 2, 2), Bh.length > 0) {
        const hh = Bh.join(" "),
          xh = Vh[hh];
        xh && (bh = xh)
      }
      return bh
    }
    Bh.d(bh, {
      e: () => kh,
      g: () => xh
    });
    const Vh = {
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
      kh = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  42960: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Oh,
      d: () => Vh,
      e: () => kh,
      g: () => vh,
      i: () => Zh
    });
    var xh = Bh(747);
    const Vh = "Plugin|LobbyPromo|Offer",
      kh = "Plugin|LobbyPromo|Open",
      Oh = "Plugin|LobbyPromo|Close",
      vh = "lobbyPromoShown";

    function Zh(hh) {
      if (null === hh || "object" !== typeof hh) return null;
      const bh = hh.pack;
      return (0, xh.I)(bh) ? {
        pack: bh
      } : null
    }
  },
  10438: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => xh
    });
    const xh = {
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
  39803: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => xh,
      f: () => Vh
    });
    const xh = "bedwarsQuickBuy",
      Vh = ["damage", "protection", "generator"]
  },
  8430: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => xh
    });
    const xh = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);