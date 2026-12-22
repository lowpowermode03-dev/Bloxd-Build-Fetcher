export const id = 63;
export const ids = [63];
export const modules = {
  44364: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Jk,
      d: () => ck,
      f: () => hk
    });
    const Qk = 6e3;

    function hk(kk, mk) {
      return [Math.floor(kk[0] / mk) * mk, Math.floor(kk[1] / mk) * mk, Math.floor(kk[2] / mk) * mk]
    }

    function ck(kk) {
      const mk = (null !== kk && void 0 !== kk ? kk : "").match(/-?\d+(?:\.\d+)?/g);
      return mk && mk.length >= 3 ? [Number(mk[0]), Number(mk[1]), Number(mk[2])] : null
    }

    function xk(kk, mk) {
      return kk === mk ? String(kk) : `${kk}-${mk}`
    }

    function Hk(kk, mk, Gk, Qk) {
      const hk = [];
      let ck = new Map;
      for (let xk = kk[2]; xk < kk[2] + mk; xk++) {
        const Hk = new Map;
        let Jk = kk[0];
        for (; Jk < kk[0] + mk;) {
          const hk = Qk(Jk, Gk, xk);
          let dk = Jk;
          for (; dk + 1 < kk[0] + mk && Qk(dk + 1, Gk, xk) === hk;) dk++;
          if (null !== hk) {
            const kk = `${Jk} ${dk} ${hk}`,
              mk = ck.get(kk);
            mk ? (mk.z1 = xk, ck.delete(kk), Hk.set(kk, mk)) : Hk.set(kk, {
              x0: Jk,
              x1: dk,
              z0: xk,
              z1: xk,
              name: hk
            })
          }
          Jk = dk + 1
        }
        hk.push(...ck.values()), ck = Hk
      }
      return hk.push(...ck.values()), hk.sort(((kk, mk) => kk.z0 - mk.z0 || kk.x0 - mk.x0)).map((kk => `x${xk(kk.x0,kk.x1)} z${xk(kk.z0,kk.z1)} ${kk.name}`))
    }

    function Jk(kk, mk, Gk, hk) {
      let ck = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Qk;
      const Jk = [kk[0] + mk - 1, kk[1] + mk - 1, kk[2] + mk - 1],
        dk = null !== hk && hk.every(((mk, Gk) => Math.floor(mk) >= kk[Gk] && Math.floor(mk) <= Jk[Gk])),
        Zk = [`The chunk from ${kk.join(" ")} to ${Jk.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
      null !== hk && Zk.push(`The player's feet are at ${hk.map(Math.floor).join(" ")}, ${dk?"in this chunk":"outside this chunk"}.`);
      const jk = [];
      for (let Qk = kk[1]; Qk <= Jk[1]; Qk++) {
        const hk = Hk(kk, mk, Qk, Gk).join("; "),
          ck = jk[jk.length - 1];
        (null === ck || void 0 === ck ? void 0 : ck.boxes) === hk ? ck.to = Qk : jk.push({
          from: Qk,
          to: Qk,
          boxes: hk
        })
      }
      const Mk = jk.filter((kk => "" !== kk.boxes));
      0 === Mk.length && Zk.push("It is all air.");
      let nk = Zk.join("\n").length;
      for (const Qk of Mk) {
        const kk = `y${xk(Qk.from,Qk.to)}: ${Qk.boxes}`;
        if (nk += kk.length + 1, nk > ck) {
          Zk.push(`Cut short: the layers from y${Qk.from} up aren't shown, as there are too many blocks.`);
          break
        }
        Zk.push(kk)
      }
      return Zk.join("\n")
    }
  },
  12876: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => hk
    });
    var Qk = Gk(19);

    function hk() {
      return !Qk.b.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  42677: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => xk,
      e: () => ck,
      i: () => hk
    });
    const Qk = [.25, .5, 1, 2, 4, 8, 16];

    function hk(kk, mk) {
      const Gk = Qk;
      let hk = Gk.indexOf(kk);
      return -1 === hk && (hk = Gk.findIndex((mk => mk >= kk)), -1 === hk && (hk = Gk.length - 1)), "up" === mk ? Gk[Math.min(hk + 1, Gk.length - 1)] : Gk[Math.max(hk - 1, 0)]
    }

    function ck(kk) {
      return kk <= Qk[0]
    }

    function xk(kk) {
      return kk >= Qk[Qk.length - 1]
    }
  },
  12781: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Hk,
      g: () => ck,
      i: () => xk,
      m: () => Jk
    });
    var Qk = Gk(2600);

    function hk() {
      var kk, mk;
      return null !== (kk = null === (mk = Qk.c.get("_spectatorHud")) || void 0 === mk ? void 0 : mk.watchingId) && void 0 !== kk ? kk : null
    }

    function ck() {
      return null !== hk()
    }

    function xk(kk) {
      return function() {
        ck() || kk(...arguments)
      }
    }

    function Hk(kk, mk) {
      if (null === kk || void 0 === kk) return !1;
      const Gk = hk();
      return null === Gk ? mk(kk) : `${kk}` === `${Gk}`
    }

    function Jk(kk) {
      let mk = hk();
      return Qk.c.subscribe("_spectatorHud", (() => {
        const Gk = hk();
        Gk !== mk && (mk = Gk, kk(Gk))
      }))
    }
  },
  41619: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Hk,
      e: () => xk
    });
    var Qk = Gk(6294);
    let hk = null,
      ck = null;

    function xk() {
      return ck ??= Gk.e(304).then((() => Gk(41435))).then((kk => {
        let {
          ITEM_SPRITES: mk,
          ITEM_SPRITES_WITHOUT_FILE: Gk,
          ITEM_FILES_WITHOUT_SPRITE: ck
        } = kk;
        hk = function(kk, mk, Gk) {
          const hk = new Set,
            ck = (0, Qk.A)(mk);
          let xk = 0;
          for (const [Qk, Hk] of kk.entries()) Qk === ck[xk] ? xk++ : hk.add(Hk);
          if ("" !== Gk)
            for (const Hk of Gk.split(Qk.u)) hk.add(Hk);
          return hk
        }(mk.split(Qk.u), Gk, ck)
      }), (kk => {
        throw ck = null, kk
      })), ck
    }

    function Hk(kk) {
      var mk, Gk;
      return null !== (mk = null === (Gk = hk) || void 0 === Gk ? void 0 : Gk.has(kk)) && void 0 !== mk && mk
    }
  },
  7768: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => qk,
      e: () => gk
    });
    var Qk = Gk(1689),
      hk = Gk(27);
    var ck = Gk(450);
    var xk = Gk(745);
    var Hk = Gk(4210),
      Jk = Gk(7773),
      dk = Gk(7799),
      Zk = Gk(7637);
    class jk {
      constructor(kk, mk, Gk, Qk, hk, ck) {
        this.id = kk, this.type = mk, this.parameters = Gk, this.tearDownNotification = Qk, this.onDonePromise = hk, this.resolveRequest = ck
      }
    }
    const Mk = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class nk {
      constructor(kk, mk, Gk, Qk, hk, ck) {
        this.id = kk, this.type = mk, this.parameters = Gk, this.resolveRequest = Qk, this.onDonePromise = hk, this.tearDownNotification = ck, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const xk = gk[mk];
        if (!xk) throw console.error(`No QTE implementation registered for type: ${mk}`), new Error(`No QTE implementation registered for type: ${mk}`);
        this.implementation = new xk(Gk, (kk => {
          this.isCompleted = !0, this.resolveRequest(kk)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = hk.l.subscribe("QTEMouseState", (kk => {
          let {
            isDown: mk
          } = kk;
          this.isCompleted || this.implementation.handleMouseInput(mk)
        })), this.stopInputActions = (0, dk.h)((kk => {
          this.isCompleted || !Mk.has(kk.action) && !(0, dk.e)(kk) || this.implementation.handleMouseInput(kk.down)
        })), this.tickSub = hk.l.subscribe("noaTick", (kk => {
          if (this.isCompleted) return;
          const mk = kk / 1e3;
          this.implementation.handleTick(mk)
        })), this.stopShellTicks = (0, Jk.x)((() => {
          this.isCompleted || this.implementation.handleTick(Hk.v / 1e3)
        }))
      }
      cleanup() {
        var kk, mk;
        this.mouseSub && (hk.l.unsubscribe(this.mouseSub), this.mouseSub = null), null === (kk = this.stopInputActions) || void 0 === kk || kk.call(this), this.stopInputActions = null, null === (mk = this.stopShellTicks) || void 0 === mk || mk.call(this), this.stopShellTicks = null, this.tickSub && (hk.l.unsubscribe(this.tickSub), this.tickSub = null)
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
    const ek = new Qk.c,
      Xk = new Map;
    let Uk = null;
    const gk = {
      progressBar: class {
        constructor(kk, mk, Gk) {
          var Qk, hk, ck, xk;
          this.resolveRequest = mk, this.tearDownNotification = Gk, this.progress = 0, this.Wh = void 0, this.Vh = void 0, this.zh = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const Hk = kk;
          this.Wh = null !== (Qk = Hk.Wh) && void 0 !== Qk ? Qk : .075, this.Vh = null !== (hk = Hk.Vh) && void 0 !== hk ? hk : 1, this.progress = null !== (ck = Hk.Nh) && void 0 !== ck ? ck : 30, this.zh = null !== (xk = Hk.zh) && void 0 !== xk && xk, this.parameters = Hk
        }
        handleMouseInput(kk) {
          kk && !this.isCompleted && (this.clickCount++, this.progress += this.Vh, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.Wh, this.zh && this.progress <= 0) this.complete(!1);
            else if (this.progress <= 0) this.progress = 0;
          else if (this.progress >= 100) return void this.complete(!0)
        }
        complete(kk) {
          this.isCompleted = !0, this.resolveRequest(kk)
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
        constructor(kk, mk, Gk) {
          var Qk;
          this.resolveRequest = mk, this.tearDownNotification = Gk, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = kk, this.timeWindowMs = null !== (Qk = this.parameters.Fh) && void 0 !== Qk ? Qk : 3e3, this.startTime = Date.now()
        }
        handleMouseInput(kk) {
          if (!kk || this.isCompleted) return;
          Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
        }
        handleTick() {
          if (this.isCompleted) return;
          Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
        }
        complete(kk) {
          this.isCompleted = !0, this.resolveRequest(kk)
        }
        getState() {
          const kk = Date.now() - this.startTime,
            mk = Math.max(0, this.timeWindowMs - kk);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: mk,
              Fh: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(kk, mk, Gk) {
          var Qk;
          this.resolveRequest = mk, this.tearDownNotification = Gk, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const hk = kk;
          this.parameters = {
            ...hk,
            kc: ck.d.clamp(hk.kc, .05, 1)
          }, this.progress = null !== (Qk = hk.Nh) && void 0 !== Qk ? Qk : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        handleMouseInput(kk) {
          this.isMouseDown = kk
        }
        handleTick(kk) {
          this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(kk))
        }
        updateMover() {
          this.ticksUntilDirectionChange--, (this.ticksUntilDirectionChange <= 0 || Math.abs(this.moverPosition - this.moverTarget) < .02) && this.pickNewMoverTarget();
          const kk = Math.sign(this.moverTarget - this.moverPosition);
          this.moverPosition += kk * this.parameters.mc * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const kk = ck.d.clamp(1 - .7 * this.parameters.Gc, 0, 1.4);
          return Math.floor(60 * kk + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.Qc : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = ck.d.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const kk = this.parameters.kc / 2,
            mk = kk,
            Gk = 1 - kk;
          this.catchZonePosition <= mk ? (this.catchZonePosition = mk, this.catchZoneVelocity = 0) : this.catchZonePosition >= Gk && (this.catchZonePosition = Gk, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const kk = this.parameters.kc / 2;
          return this.moverPosition >= this.catchZonePosition - kk && this.moverPosition <= this.catchZonePosition + kk
        }
        updateProgress(kk) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.hc * kk : this.progress -= this.parameters.xc * kk, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.zh && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
        }
        complete(kk) {
          this.isCompleted = !0, this.resolveRequest(kk)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              catchZonePosition: this.catchZonePosition,
              kc: this.parameters.kc,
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
        constructor(kk, mk, Gk) {
          var Qk, hk, xk, Hk, Jk;
          this.resolveRequest = mk, this.tearDownNotification = Gk, this.startTime = void 0, this.speed = void 0, this.Jc = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const dk = kk;
          this.parameters = {
            ...dk,
            speed: null !== (Qk = dk.speed) && void 0 !== Qk ? Qk : .5,
            Jc: ck.d.clamp(dk.Jc, .05, 1),
            label: null !== (hk = dk.label) && void 0 !== hk ? hk : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (xk = dk.icon) && void 0 !== xk ? xk : null,
            scale: null !== (Hk = dk.scale) && void 0 !== Hk ? Hk : 1,
            rotation: null !== (Jk = dk.rotation) && void 0 !== Jk ? Jk : 0
          }, this.speed = this.parameters.speed, this.Jc = this.parameters.Jc, this.startTime = Date.now()
        }
        handleMouseInput(kk) {
          if (kk) {
            this.updateMarkerPosition();
            const kk = Math.abs(this.markerPosition - .5) <= this.Jc / 2;
            this.complete(kk)
          }
        }
        handleTick() {
          this.isCompleted || this.updateMarkerPosition()
        }
        updateMarkerPosition() {
          const kk = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
          this.markerPosition = kk <= .5 ? 2 * kk : 2 - 2 * kk
        }
        complete(kk) {
          this.isCompleted = !0, this.resolveRequest(kk)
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
        constructor(kk, mk, Gk) {
          this.resolveRequest = mk, this.tearDownNotification = Gk, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = kk, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(kk) {
          if (!kk || this.isCompleted) return;
          const mk = this.getOuterCircleProgress();
          if (mk <= this.parameters.Mc && mk >= -this.parameters.Mc) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.Zc) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, xk.F)(this.parameters.nc) && this.misses > this.parameters.nc ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.Mc && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.jc
        }
        complete(kk) {
          this.isCompleted = !0, this.resolveRequest(kk)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              outerCircleProgress: this.getOuterCircleProgress(),
              successes: this.successes,
              Zc: this.parameters.Zc,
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

    function lk() {
      (0, Zk.j)(Hk.z.Qte, Uk ? Hk.z.Qte : 0), Uk ? hk.l.Ij("qteStateUpdated", Uk.getState()) : hk.l.Ij("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class pk {
      constructor(kk, mk) {
        this.resultPromise = kk, this.tearDownQTE = mk
      }
      static create(kk, mk, Gk) {
        const Qk = Promise.race([kk, mk]);
        return new pk(Qk, Gk)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class qk {
      static queueQTE(kk, mk, Gk) {
        let Qk, hk;
        const ck = new Promise((kk => {
            Qk = kk
          })),
          xk = new Promise((kk => {
            hk = () => {
              kk("qteTornDown")
            }
          })),
          Hk = Promise.race([ck, xk]).then((() => {})),
          Jk = new jk(kk, mk, Gk, hk, Hk, Qk);
        return Xk.set(kk, Jk), ek.enqueue(Jk), Uk || this.processNextQTE(), pk.create(ck, xk, hk)
      }
      static async processNextQTE() {
        if (Uk || ek.isEmpty()) return void(ek.isEmpty() && Uk && (Uk = null, lk()));
        const kk = await ek.dequeue();
        if (!Xk.has(kk.id)) return void await this.processNextQTE();
        Xk.delete(kk.id);
        const mk = new nk(kk.id, kk.type, kk.parameters, kk.resolveRequest, kk.onDonePromise, kk.tearDownNotification);
        Uk = mk, lk();
        try {
          await mk.waitUntilDone()
        } catch (Gk) {
          console.error("Error while waiting for QTE to resolve:", Gk.stack)
        }
        Uk === mk && (Uk.cleanup(), Uk = null, lk()), await this.processNextQTE()
      }
      static cancelQTE(kk) {
        if (Uk && Uk.id === kk) return Uk.tearDown(), Uk = null, lk(), void this.processNextQTE();
        const mk = Xk.get(kk);
        mk && (Xk.delete(kk), mk.tearDownNotification())
      }
      static getCurrentState() {
        return Uk ? Uk.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        Uk && (Uk.tearDown(), Uk = null), Xk.forEach(((kk, mk) => {
          this.cancelQTE(mk)
        })), ek.emptyQueue(), Xk.clear(), lk()
      }
    }
  },
  44350: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => ek,
      e: () => nk,
      f: () => Zk,
      i: () => jk,
      m: () => Jk,
      p: () => dk,
      s: () => Hk
    });
    var Qk = Gk(1612),
      hk = Gk(27);
    const ck = {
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

    function xk() {
      return (0, Qk.u)("frame")
    }

    function Hk(kk, mk) {
      if (!xk()) return mk();
      const Gk = performance.now();
      try {
        return mk()
      } finally {
        const mk = performance.now() - Gk;
        ck[kk] += mk, ck.maxMs = Math.max(ck.maxMs, mk)
      }
    }

    function Jk(kk) {
      xk() && (kk ? ck.modelPageDraws++ : ck.pageDraws++)
    }

    function dk() {
      xk() && ck.workerDraws++
    }

    function Zk() {
      xk() && ck.workerAskedMs < 0 && (ck.workerAskedMs = performance.now())
    }

    function jk() {
      xk() && ck.workerStartedMs < 0 && (ck.workerStartedMs = performance.now())
    }
    let Mk = null;

    function nk() {
      return Mk
    }

    function ek() {
      return {
        ...ck
      }
    }
    hk.l.subscribe("gameJoined", (() => {
      xk() && (ck.maxMs = 0, Mk = {
        atJoin: ek(),
        joinedMs: performance.now()
      })
    }))
  },
  44348: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => vk,
      g: () => Sk,
      h: () => Rk,
      i: () => qk,
      k: () => Pk
    });
    var Qk = Gk(808),
      hk = Gk(110);
    const ck = new(Gk(41477).b)(new URL(Gk.p + Gk.u(2), Gk.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var xk = Gk(1104),
      Hk = Gk(3006),
      Jk = Gk(44350);
    const dk = 1e4,
      Zk = 3e4;
    let jk = null,
      Mk = null,
      nk = null,
      ek = !1,
      Xk = 0;
    const Uk = new Map;
    let gk = null;
    const lk = new Map,
      pk = new Map;

    function qk(kk) {
      const mk = new Promise(((mk, Gk) => {
        const Qk = new Image;
        Qk.crossOrigin = "anonymous", Qk.fetchPriority = "high", Qk.onload = () => {
          mk(Qk)
        }, Qk.onerror = () => {
          Gk(new Error(`A block icon's texture did not load: ${kk.slice(0,100)}`))
        }, Qk.src = kk
      }));
      return (0, Hk.e)(mk)
    }

    function Ck(kk) {
      var mk, Gk;
      ek || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${kk}`), ek = !0, null === (mk = jk) || void 0 === mk || mk.terminate(), jk = null, Mk = null, lk.clear(), pk.clear();
      for (const Qk of Uk.values()) Qk(null);
      Uk.clear(), null === (Gk = gk) || void 0 === Gk || Gk()
    }

    function Rk() {
      return null !== Mk
    }

    function Pk() {
      return (0, Jk.f)(), nk ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === Qk.d.ios_icon_worker_v1 && (0, hk.isWebKit)()) return;
        try {
          jk = await async function() {
            return await ck.ready(), ck.start()
          }()
        } catch (Hk) {
          return void Ck(`did not start (${String(Hk)})`)
        }
        let kk = () => {};
        const mk = new Promise((mk => {
          kk = mk
        }));
        jk.onmessage = mk => {
          let {
            data: Gk
          } = mk;
          if ("started" === Gk.type) Mk = jk, (0, Jk.i)(), kk();
          else if ("failed" === Gk.type) Ck(`failed a draw (${Gk.message})`);
          else {
            var Qk;
            const kk = Uk.get(Gk.id);
            kk && ((0, Jk.p)(), kk(Gk.url), Uk.delete(Gk.id)), null === (Qk = gk) || void 0 === Qk || Qk()
          }
        }, jk.onerror = mk => {
          mk.preventDefault(), Ck(`stopped (${mk.message||"its script did not load or run"})`), kk()
        };
        const Gk = `did not start in ${Zk/1e3} s`;
        await (0, xk.o)(mk, Zk, Gk).catch((() => {
          Ck(Gk)
        }))
      }(), nk
    }

    function Lk() {
      if (null !== gk || 0 === Uk.size) return;
      const kk = new Promise((kk => {
          gk = kk
        })),
        mk = `did not answer in ${dk/1e3} s`;
      (0, xk.o)(kk, dk, mk).then((() => {
        gk = null, Lk()
      }), (() => {
        gk = null, Ck(mk)
      }))
    }

    function ik(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      kk.postMessage(mk, Gk)
    }

    function Ik(kk, mk, Gk, Qk) {
      let hk = mk.get(Gk);
      return void 0 === hk && (hk = Qk().then((async mk => {
        let {
          image: Gk,
          request: Qk
        } = mk;
        try {
          const mk = await createImageBitmap(Gk);
          ik(kk, Qk(mk), [mk])
        } catch (hk) {
          Ck(`could not take an image (${String(hk)})`)
        }
      })), hk.catch((() => {
        mk.get(Gk) === hk && mk.delete(Gk)
      })), mk.set(Gk, hk)), hk
    }
    async function Tk(kk, mk) {
      Pk();
      const Gk = Mk;
      if (null === Gk) return null;
      if (await kk(Gk), Mk !== Gk) return null;
      const Qk = ++Xk;
      return new Promise((kk => {
        Uk.set(Qk, kk), ik(Gk, mk(Qk)), Lk()
      }))
    }

    function vk(kk, mk, Gk) {
      return Tk((mk => Promise.all([kk.top, kk.left, kk.right].map((kk => function(kk, mk) {
        return Ik(kk, lk, mk, (async () => ({
          image: await qk(mk),
          request: kk => ({
            type: "texture",
            url: mk,
            bitmap: kk
          })
        })))
      }(mk, kk))))), (Qk => ({
        type: "draw",
        id: Qk,
        ...kk,
        size: mk,
        outlineWidth: Gk
      })))
    }

    function Sk(kk, mk, Gk, Qk) {
      return Tk((Gk => function(kk, mk, Gk) {
        return Ik(kk, pk, mk, (async () => {
          const {
            texture: kk,
            ...Qk
          } = await Gk();
          return {
            image: await qk(kk),
            request: kk => ({
              type: "model",
              name: mk,
              bitmap: kk,
              geometry: Qk
            })
          }
        }))
      }(Gk, kk, mk)), (mk => ({
        type: "drawModel",
        id: mk,
        name: kk,
        size: Gk,
        outlineWidth: Qk
      })))
    }
  },
  12772: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => hk
    });
    var Qk = Gk(1484);

    function hk(kk, mk) {
      var Gk, hk;
      try {
        const Gk = (0, Qk.e)();
        if ("function" === typeof Gk) {
          const Qk = new Gk(kk, mk);
          if (Qk.type === kk) return Qk
        }
      } catch {}
      const ck = document.createEvent("Event");
      return ck.initEvent(kk, null !== (Gk = null === mk || void 0 === mk ? void 0 : mk.bubbles) && void 0 !== Gk && Gk, null !== (hk = null === mk || void 0 === mk ? void 0 : mk.cancelable) && void 0 !== hk && hk), ck
    }
  },
  44313: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      attachPlayGameSources: () => Ih,
      playGameSources: () => ih
    });
    var Qk = Gk(2579),
      hk = Gk(42860),
      ck = Gk(7773),
      xk = Gk(41787),
      Hk = Gk(44289),
      Jk = Gk(4260),
      dk = Gk(2600);

    function Zk(kk) {
      return (0, Jk.d)(dk.c.get("_spectatorHud"), kk, dk.c.get(kk))
    }
    var jk = Gk(27),
      Mk = Gk(2612);
    const nk = (0, Mk.l)((function() {
        var kk, mk, Gk, Qk;
        return {
          health: null !== (kk = Zk("_health")) && void 0 !== kk ? kk : null,
          maxHealth: null !== (mk = Zk("_totalMaxHealth")) && void 0 !== mk ? mk : null,
          shield: null !== (Gk = Zk("_shield")) && void 0 !== Gk ? Gk : null,
          maxShield: null !== (Qk = Zk("maxShield")) && void 0 !== Qk ? Qk : null
        }
      }), [], (0, Mk.k)("_health", "_totalMaxHealth", "_shield", "maxShield", "_spectatorHud")),
      ek = [{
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

    function Xk(kk, mk) {
      return ek[(kk ? 2 : 0) + (mk ? 1 : 0)]
    }
    const Uk = (0, Mk.l)((function() {
      var kk;
      return null !== (kk = Zk("_aura")) && void 0 !== kk ? kk : null
    }), [], (0, Mk.k)("_aura", "_spectatorHud"));
    const gk = (0, Mk.d)("chatRemoved");
    class lk {
      constructor() {
        this.shown = null, this.needed = null, this.neededSince = 0
      }
      update(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const Gk = this.shown;
        return kk !== this.needed && (this.needed = kk, this.neededSince = mk, null === kk && (this.shown = null)), this.shown !== this.needed && mk - this.neededSince > 200 && (this.shown = this.needed), this.shown !== Gk
      }
    }

    function pk(kk) {
      return [{
        translationKey: `touchKeys:${kk}`
      }]
    }
    const qk = {
      open: pk("open"),
      close: pk("close"),
      milk: pk("milk"),
      shear: pk("shear"),
      tame: pk("tame"),
      feed: pk("feed"),
      ride: pk("ride")
    };
    var Ck = Gk(7791),
      Rk = Gk(7786),
      Pk = Gk(44004),
      Lk = Gk(44026),
      ik = Gk(44317),
      Ik = Gk(44010);
    (0, Ik.p)(Ck.rc.Chat, (kk => {
      if (kk.payloadKind !== Rk.Dc.Msgpack) return;
      const mk = function(kk) {
        if (null === kk || "object" !== typeof kk || !("content" in kk)) return null;
        const {
          chatMsgId: mk,
          worldCodeLineId: Gk,
          content: Qk,
          chatterEId: hk,
          chatterObjectsToReplay: ck,
          worldCodeOutput: xk
        } = kk;
        return {
          serverChatMsgId: null !== mk && void 0 !== mk ? mk : void 0,
          worldCodeLineId: null !== Gk && void 0 !== Gk ? Gk : void 0,
          content: Qk,
          chatterEId: void 0 === hk || null === hk ? void 0 : String(hk),
          chatterObjectsToReplay: ck,
          worldCodeOutput: null !== xk && void 0 !== xk ? xk : void 0
        }
      }((0, Pk.e)(kk.payload));
      null !== mk && jk.l.Ij("chat", mk, !0)
    })), (0, Ik.p)(Ck.rc.ChatRemoved, (kk => {
      if (kk.payloadKind === Rk.Dc.Msgpack) {
        const {
          chatMsgId: mk
        } = (0, Pk.e)(kk.payload);
        jk.l.Ij("chatRemoved", mk, !0)
      }
    }));
    const Tk = {
      chatReceived: (vk = function(kk) {
        var mk, Gk, Qk;
        return {
          id: kk,
          name: null !== (mk = ik.h.getName(kk)) && void 0 !== mk ? mk : null,
          local: (0, Lk.e)() === kk,
          profileEffect: null !== (Gk = null === (Qk = (0, ik.i)(kk)) || void 0 === Qk ? void 0 : Qk.profileEffect) && void 0 !== Gk ? Gk : null
        }
      }, {
        watch: kk => (0, jk.n)("chat", (mk => {
          let {
            serverChatMsgId: Gk,
            worldCodeLineId: Qk,
            content: hk,
            chatterEId: ck,
            chatterObjectsToReplay: xk,
            worldCodeOutput: Hk
          } = mk;
          null !== Hk && void 0 !== Hk && Hk.consoleOnly || kk({
            serverChatMsgId: null !== Gk && void 0 !== Gk ? Gk : null,
            worldCodeLineId: null !== Qk && void 0 !== Qk ? Qk : null,
            content: hk,
            author: ck ? vk(ck) : null,
            hiddenFromReplay: !0 === xk
          })
        }))
      }),
      chatRemoved: gk
    };
    var vk;
    const Sk = {
      sendChatMessage(kk) {
        var mk, Gk;
        let {
          ej: Qk,
          channelName: hk
        } = kk;
        return null !== (mk = null === (Gk = (0, xk.i)()) || void 0 === Gk ? void 0 : Gk.clientApi.sendChat(Qk, hk)) && void 0 !== mk && mk
      }
    };
    var uk = Gk(906),
      Dk = Gk(43969),
      ak = Gk(2542);
    const wk = [0, 0, 0],
      Ek = {
        codeBlockClickable(kk) {
          var mk;
          const Gk = (0, xk.i)();
          if (null === Gk || void 0 === Gk || !Gk.isSessionLive) return !1;
          const Qk = Gk.api;
          if (0 !== (Dk.r.playerFlags(Qk.apiView, 0) & Dk.Dd.Crouching)) return !1;
          const hk = Qk.queries.directorEntity(Qk.localId) >= Dk.vb.BYTES ? Qk.memoryData(Qk.scratch(), Dk.vb.BYTES, 8, "the local player's DirectorEntity") : null;
          if (null === hk) return !1;
          for (let ck = 0; ck < 3; ck++) wk[ck] = Dk.vb.feet(hk, 0, ck);
          return wk[1] += Dk.vb.eyeHeight(hk, 0),
            function(kk, mk, Gk) {
              return (0, ak.k)(kk, mk) < Gk
            }(wk, kk, null !== (mk = dk.c.get("blockReach")) && void 0 !== mk ? mk : uk.f.Me)
        }
      },
      Yk = {
        clickCodeBlock(kk) {
          var mk;
          null === (mk = (0, xk.i)()) || void 0 === mk || mk.clickCodeBlock(kk)
        }
      };
    var Ok = Gk(43981),
      Kk = Gk(44323),
      bk = Gk(757);
    const tk = ["description", "label"];
    var Bk = Gk(7768),
      Nk = Gk(43995),
      Wk = Gk(43975),
      Vk = Gk(44002);

    function zk(kk) {
      if (null === kk) return null;
      const mk = [];
      for (const Gk of kk) {
        const kk = Object.keys(Gk)[0];
        if ("CQ" === kk) {
          const {
            str: kk,
            style: Qk,
            clickableUrl: hk
          } = Gk.CQ, ck = Object.keys(kk)[0], xk = kk[ck];
          "string" !== ck && "styledEntityName" !== ck && "styledTranslatedText" !== ck || mk.push({
            str: xk,
            style: Qk,
            clickableUrl: hk
          })
        } else mk.push(Gk[kk])
      }
      return mk
    }
    const Ak = {
      screenPos(kk) {
        var mk, Gk;
        return null !== (mk = null === (Gk = (0, xk.i)()) || void 0 === Gk ? void 0 : Gk.renderFrame.projectWorldPosToScreenPos(kk)) && void 0 !== mk ? mk : {
          x: 0,
          y: 0
        }
      }
    };
    let yk = !1;

    function Fk() {
      yk || (yk = !0, (0, Ik.p)(Ck.rc.ProgressBarUpdate, (kk => {
        const mk = (0, Vk.h)(kk);
        (0, Vk.b)(mk) && jk.l.Ij("progressBarUpdate", mk, !0)
      })), (0, Ik.p)(Nk.v, (kk => {
        const mk = (0, Vk.d)(Nk.v, kk);
        mk && jk.l.Ij("middleScreenBarInitiate", {
          duration: mk.iQ,
          IQ: mk.IQ,
          horizBarRemOffset: mk.TQ
        }, !0)
      })), (0, Ik.p)(Ck.rc.RemoveMiddleScreenBar, (() => {
        jk.l.Ij("middleScreenBarRemove")
      })), (0, Ik.p)(Nk.Y, (kk => {
        const mk = (0, Vk.d)(Nk.Y, kk);
        if (mk) {
          var Gk;
          const kk = mk.Tm ? null === (Gk = (0, xk.i)()) || void 0 === Gk ? void 0 : Gk.renderFrame.projectDirectionToScreenPos(mk.Tm) : void 0;
          jk.l.Ij("sendHitmarker", {
            Im: mk.Im,
            screenPos: kk
          }, !0)
        }
      })), (0, Ik.p)(Nk.ab, (kk => {
        const mk = (0, Vk.d)(Nk.ab, kk);
        if (mk) {
          const {
            id: kk,
            position: Gk,
            style: Qk,
            qQ: hk,
            LQ: ck
          } = mk;
          jk.l.Ij("setDirectionArrow", {
            id: kk,
            position: Gk,
            style: Qk,
            text: zk(hk),
            LQ: ck
          }, !0)
        }
      })), (0, Ik.p)(Nk.g, (kk => {
        const mk = (0, Vk.d)(Nk.g, kk);
        mk && jk.l.Ij("clearDirectionArrow", {
          id: mk.id
        }, !0)
      })), (0, Ik.p)(Nk.n, (kk => {
        const mk = (0, Vk.d)(Nk.n, kk);
        mk && jk.l.Ij("flyingMiddleMessage", {
          content: zk(mk.Cc),
          oc: mk.oc,
          Rc: mk.Rc
        }, !0)
      })), (0, Ik.p)(Ck.rc.WorldVariation, (kk => {
        const mk = (0, Vk.h)(kk);
        if ("string" === typeof mk) {
          const kk = mk === bk.g ? null : {
            message: `Currently loaded as variation: ${mk}`,
            type: "Warning"
          };
          jk.l.Ij("showPermanentBottomMessage", kk, !0)
        }
      })), (0, Ik.p)(Nk.H, (kk => {
        const mk = (0, Vk.d)(Nk.H, kk);
        mk && function(kk, mk) {
          const {
            type: Gk,
            params: Qk
          } = function(kk) {
            const mk = kk.type;
            return {
              type: mk,
              params: kk[mk]
            }
          }(mk), hk = {
            ...Qk
          };
          for (const ck of tk) hk[ck] && (hk[ck] = zk(hk[ck]));
          Bk.c.queueQTE(kk, Gk, hk).getResult().then((mk => {
            var Gk;
            "boolean" === typeof mk && (null === (Gk = (0, xk.i)()) || void 0 === Gk || Gk.send(Wk.b.QteResponse, {
              qteId: kk,
              qteResponse: mk
            }))
          }))
        }(mk.id, mk.Oh)
      })), (0, Ik.p)(Nk.Q, (kk => {
        const mk = (0, Vk.d)(Nk.Q, kk);
        "number" === typeof mk && Bk.c.cancelQTE(mk)
      })), (0, Ik.h)((() => {
        Bk.c.reset()
      })), (0, Ik.l)((() => {
        Bk.c.reset()
      })), (0, Ik.p)(Ck.rc.EditItemCraftingRecipes, (kk => {
        const mk = (0, Vk.h)(kk);
        (0, Vk.b)(mk) && jk.l.Ij("craftingRecipesEdited", {
          itemName: mk.craftingRecipeItemName,
          recipesForItem: mk.recipesForItem
        })
      })), (0, Ik.p)(Nk.P, (kk => {
        const mk = (0, Vk.d)(Nk.P, kk);
        mk && jk.l.Ij("craftingRecipesEdited", {
          itemName: mk.kk,
          recipesForItem: []
        })
      })))
    }
    var fk = Gk(19);
    const rk = [{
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

    function sk(kk) {
      return Dk.r.playerFlags(kk.api.apiView, 0)
    }
    const km = {
        freeCamera: (0, Lk.b)((kk => () => {
          const mk = kk.isSessionLive && 0 !== (sk(kk) & Dk.Dd.FreeCamMoves),
            Gk = kk.freeCameraAllowed() && null === fk.b.get("scriptedCameraFacing");
          return rk[(Gk ? 2 : 0) + (mk ? 1 : 0)]
        }), rk[0], (kk => (0, ck.u)(kk)))
      },
      mm = {
        setFreeCameraMovesFly: kk => {
          var mk;
          null === (mk = (0, xk.i)()) || void 0 === mk || mk.setFreeCameraMovesFly(kk)
        }
      },
      Gm = {
        freeCameraPos: () => {
          const kk = (0, xk.i)();
          return null !== kk && void 0 !== kk && kk.isSessionLive && kk.renderFrame.hasView && 0 !== (sk(kk) & Dk.Dd.FreeCam) ? kk.renderFrame.cameraPosition : null
        }
      };
    var Qm = Gk(2560);
    let hm = !1,
      cm = !1;

    function xm() {
      const kk = (0, xk.i)();
      if (null === kk || void 0 === kk || !kk.isSessionLive) return void(hm = !1);
      const mk = 0 !== (Dk.r.playerFlags(kk.api.apiView, 0) & Dk.Dd.FreeCam);
      mk !== hm && (hm = mk, function(kk) {
        var mk, Gk;
        const Qk = (0, Qm.o)(null !== (mk = null === (Gk = Qm.A.toggleFreeCam) || void 0 === Gk ? void 0 : Gk[0]) && void 0 !== mk ? mk : null);
        jk.l.Ij("showBottomMessage", {
          message: `Free Camera ${kk?"Enabled":"Disabled"}${Qk?` - Press ${Qk} to toggle`:""}`,
          timeoutLength: 2e3,
          type: "Warning"
        })
      }(mk))
    }
    var Hm = Gk(450),
      Jm = Gk(9752);
    var dm = Gk(44330),
      Zm = Gk(44019);
    const jm = {
      interactPrompt: null,
      blockText: null,
      neededTool: null
    };
    let Mm = "off";

    function nm(kk) {
      var mk;
      return null === kk ? null : {
        label: null !== (mk = (0, dm.e)(kk, "interactionPrompt")) && void 0 !== mk ? mk : null
      }
    }
    const em = new Map([
      [Dk.yc.Open, {
        label: qk.open
      }],
      [Dk.yc.Close, {
        label: qk.close
      }],
      [Dk.yc.Milk, {
        label: qk.milk
      }],
      [Dk.yc.Shear, {
        label: qk.shear
      }],
      [Dk.yc.Tame, {
        label: qk.tame
      }],
      [Dk.yc.Feed, {
        label: qk.feed
      }],
      [Dk.yc.Ride, {
        label: qk.ride
      }]
    ]);
    class Xm {
      constructor() {
        this.target = jm, this.vH = Dk.bd, this.optionName = null, this.pickaxe = new lk
      }
      read(kk) {
        var mk;
        const Gk = Dk.r.targetBlockId(kk.api.apiView, 0);
        Gk !== this.vH && (this.vH = Gk, this.optionName = Gk === Dk.bd ? null : `${kk.tables.getMetaInfo(Gk).rootName}CrosshairText`);
        const Qk = null === this.optionName ? null : null !== (mk = kk.tables.getClientOption(this.optionName)) && void 0 !== mk ? mk : null;
        this.pickaxe.update(function(kk, mk) {
          var Gk, Qk, hk;
          if (0 === (Dk.r.playerFlags(kk.api.apiView, 0) & Dk.Dd.Breaking) || mk === Dk.bd || 0 === mk) return null;
          const {
            tables: ck
          } = kk;
          if (!0 === ck.getClientOption("creative")) return null;
          const xk = ck.nameOfId(mk),
            Hk = null === (Gk = kk.items.held()) || void 0 === Gk ? void 0 : Gk.name,
            Jk = null !== (Qk = ck.getItemStat(xk, "harvestLevel")) && void 0 !== Qk ? Qk : 0;
          return (0, Hm.oc)({
            blockHarvestType: ck.getDefaultItemStat(xk, "harvestType"),
            blockHarvestLevel: ck.getDefaultItemStat(xk, "harvestLevel"),
            harvestLevel: Jk,
            heldToolType: void 0 === Hk ? void 0 : ck.getDefaultItemStat(Hk, "harvests"),
            heldToolLevel: void 0 === Hk ? void 0 : ck.getDefaultItemStat(Hk, "level")
          }) && null !== (hk = Jm.g[Jk]) && void 0 !== hk ? hk : null
        }(kk, Gk)), kk.watchPromptPick(Mm);
        const hk = "touch" === Mm ? function(kk) {
          var mk;
          const Gk = kk.interactLabel;
          return Gk === Dk.yc.Entity ? nm(kk.promptEntity) : Gk === Dk.yc.TameWith ? {
            label: (Qk = kk.tables.nameOfId(kk.interactIcon), [{
              translationKey: "touchKeys:tameWith"
            }, " ", {
              icon: Qk
            }])
          } : null !== (mk = em.get(Gk)) && void 0 !== mk ? mk : null;
          var Qk
        }(kk) : nm(kk.promptEntity);
        return this.target = (0, Mk.p)(this.target, {
          interactPrompt: hk,
          blockText: Qk,
          neededTool: this.pickaxe.shown
        }), this.target
      }
    }
    let Um = null;
    const gm = {
        current: () => {
          var kk, mk;
          return null !== (kk = null === (mk = Um) || void 0 === mk ? void 0 : mk.target) && void 0 !== kk ? kk : jm
        },
        watch: kk => {
          let mk = null;
          const Gk = (0, Lk.h)((Gk => {
            const Qk = new Xm;
            mk = Qk, Um = Qk;
            let hk = Qk.read(Gk);
            kk(hk);
            const xk = (0, ck.x)((() => {
              const mk = Qk.read(Gk);
              mk !== hk && (hk = mk, kk(mk))
            }));
            return () => {
              xk(), Gk.watchPromptPick("off")
            }
          }));
          return () => {
            Gk(), Um === mk && (Um = null)
          }
        }
      },
      lm = new class {
        constructor() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          this.shown = 0, this.lastReadAt = 0, this.breakingSince = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY, this.settleMs = void 0, this.settleMs = kk
        }
        read(kk, mk, Gk) {
          const Qk = Math.max(this.lastReadAt, this.lastBreakingAt + 200),
            hk = Math.max(0, this.shown - Math.max(0, kk - Qk) / 1500);
          if (mk) {
            kk - this.lastBreakingAt > 200 && (this.breakingSince = kk), this.lastBreakingAt = kk;
            const mk = Math.min(1, Math.max(0, Gk));
            this.shown = kk - this.breakingSince < this.settleMs ? Math.min(hk, mk) : mk
          } else this.shown = hk;
          return this.lastReadAt = kk, this.shown
        }
        reset() {
          this.shown = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY
        }
      }(100);
    const pm = {
        health: nk,
        aura: Uk,
        hotbar: Zm.b.states.hotbar,
        heldItemAim: Zm.b.states.heldItemAim,
        crouching: (0, Lk.b)((kk => function(kk) {
          const mk = () => 0 !== (Dk.r.playerFlags(kk.apiView, 0) & Dk.Dd.Crouching);
          return {
            current: mk,
            watch(kk) {
              let Gk = mk();
              return (0, ck.u)((() => {
                const Qk = mk();
                Qk !== Gk && (Gk = Qk, kk(Qk))
              }))
            }
          }
        }(kk.api).current), !1, (kk => (0, ck.u)(kk))),
        flight: (0, Lk.b)((kk => () => function(kk) {
          const mk = Dk.r.playerFlags(kk.apiView, 0);
          return Xk(0 !== (mk & Dk.Dd.CanFly), 0 !== (mk & Dk.Dd.Flying))
        }(kk.api)), Xk(!1, !1), (kk => (0, ck.u)(kk))),
        gliderBoostFuel: (0, Lk.b)((kk => () => Dk.r.gliderBoostFuel(kk.api.apiView, 0)), 0, (kk => (0, ck.u)(kk))),
        crosshairTarget: gm
      },
      qm = {
        hotbarSlotRequested: Zm.b.events.hotbarSlotRequested,
        hotbarScrolled: Zm.b.events.hotbarScrolled,
        numberKeyPressed: Zm.b.events.numberKeyPressed,
        shotDamageToShow: (Cm = kk => !0 === (0, dm.e)(kk, "showDamageAmounts"), {
          watch: kk => (0, jk.n)("shotPlayer", (mk => {
            let {
              playerId: Gk,
              damage: Qk,
              wasCrit: hk,
              distance: ck
            } = mk;
            Cm(Gk) && kk({
              damage: Qk,
              wasCrit: hk,
              distance: ck
            })
          }))
        })
      };
    var Cm;
    const om = {
        selectHotbarSlot: Zm.b.commands.selectHotbarSlot,
        setCrosshairInteractPrompt: kk => {
          Mm = kk
        }
      },
      Rm = {
        momentumFrac: function() {
          var kk, mk, Gk;
          const Qk = (0, xk.i)(),
            hk = null === Qk || void 0 === Qk || null === (kk = Qk.items.held()) || void 0 === kk || null === (mk = kk.attributes) || void 0 === mk || null === (Gk = mk.customAttributes) || void 0 === Gk ? void 0 : Gk.enchantments;
          if (null === Qk || null === hk || void 0 === hk || !hk.Momentum) return lm.reset(), 0;
          const ck = Qk.api.apiView,
            Hk = 0 !== (Dk.r.playerFlags(ck, 0) & Dk.Dd.Breaking);
          return lm.read(performance.now(), Hk, Dk.r.momentumFrac(ck, 0))
        }
      };
    var Pm = Gk(43971);
    const Lm = {
      lobbyManage(kk) {
        var mk;
        null === (mk = (0, xk.i)()) || void 0 === mk || mk.send(Wk.b.LobbyManage, kk)
      }
    };
    var im = Gk(767),
      Im = Gk(42099),
      Tm = Gk(12876),
      Sm = Gk(2113),
      um = Gk(4210),
      Dm = Gk(7799);
    let am = !1;

    function wm(kk) {
      am = kk
    }

    function Em() {
      "inGame" !== fk.b.get("gameState") || (0, Sm.p)() || jk.l.Ij("ctrlCrouchWithoutFullscreen")
    }
    let Ym = !1;
    const Om = {
        OpenEmoteWheel: () => {
          wm(!0), Ym = !0, queueMicrotask((() => {
            Ym && (Ym = !1, jk.l.Ij("requestEmoteWheelHoldOpen"))
          }))
        },
        ToggleFullCoordinateOverlay: () => {
          jk.l.Ij("toggleFullCoordinateOverlay")
        },
        KeyYPressed: () => {
          (0, Im.d)() || jk.l.Ij("YKeyPressed")
        },
        KeyXPressed: () => {
          (0, Im.d)() || jk.l.Ij("XKeyPressed")
        },
        CtrlCrouch: Em,
        "primary-fire": () => {
          jk.l.Ij("mouseState", {
            yH: im.d.DownFirePrimary,
            isDown: !0
          })
        },
        "alt-fire": () => {
          jk.l.Ij("mouseState", {
            yH: im.d.DownFireSecondary,
            isDown: !0
          })
        },
        TouchHold: () => {
          jk.l.Ij("mouseState", {
            yH: im.d.TouchDownLong,
            isDown: !0
          })
        }
      },
      Km = {
        OpenEmoteWheel: () => {
          wm(!1), Ym ? (Ym = !1, (0, Tm.d)() || jk.l.Ij("requestEmoteWheelHoldOpen")) : jk.l.Ij("requestEmoteWheelHoldRelease")
        },
        CtrlCrouch: Em,
        "primary-fire": () => {
          jk.l.Ij("mouseState", {
            yH: im.d.UpFirePrimary,
            isDown: !1
          })
        },
        "alt-fire": () => {
          jk.l.Ij("mouseState", {
            yH: im.d.UpFireSecondary,
            isDown: !1
          })
        },
        TouchDig: () => {
          jk.l.Ij("mouseState", {
            yH: im.d.UpFirePrimary,
            isDown: !1
          })
        }
      };
    let bm = !1;

    function tm() {
      bm || (bm = !0, (0, Dm.h)((kk => {
        if ((0, hk.b)()) return;
        const mk = (0, Dm.e)(kk) ? "primary-fire" : kk.action;
        var Gk;
        if (kk.down) {
          if (0 === (kk.flags & um.d.Synthetic)) {
            var Qk;
            null === (Qk = Om[mk]) || void 0 === Qk || Qk.call(Om)
          }
        } else null === (Gk = Km[mk]) || void 0 === Gk || Gk.call(Km)
      })))
    }
    var Bm = Gk(439),
      Nm = Gk(1298),
      Wm = Gk(110),
      Vm = Gk(4299),
      zm = Gk(39),
      Am = Gk(44150),
      ym = Gk(44338),
      Fm = Gk(1724),
      fm = Gk(4236);
    let rm = !1;
    const sm = {
      sendCodeCollab(kk) {
        var mk;
        null === (mk = (0, xk.i)()) || void 0 === mk || mk.send(Wk.b.CodeCollab, (0, Wk.k)(kk), (0, fm.e)(kk))
      }
    };
    var kG = Gk(4316),
      mG = Gk(12772);
    let GG = null,
      QG = !1,
      hG = null;

    function cG() {
      return "inGame" === fk.b.get("gameState") && !(0, Im.d)()
    }
    const xG = {
        OpenInventory: kk => {
          (0, Sm.J)(kk, "inventory", (0, Pm.f)())
        },
        OpenShop: kk => {
          GG && cG() && (0, Sm.M)(kk, Bm.p.SHOP, !GG.shopIsEmpty(dk.c.get("shopInfo")))
        },
        OpenLobbyLeaderboard: kk => {
          var mk, Gk;
          cG() && (0, Sm.P)(kk, (0, kG.c)({
            lobbyLeaderboardInfo: dk.c.get("lobbyLeaderboardInfo"),
            lobbyManage: dk.c.get("lobbyManage")
          }), null !== (mk = null === (Gk = GG) || void 0 === Gk ? void 0 : Gk.getClientGameLeaderboardKey()) && void 0 !== mk ? mk : null)
        },
        OpenTasksAndLeaderboard: kk => {
          var mk;
          const Gk = null === (mk = GG) || void 0 === mk ? void 0 : mk.getClientGameMapKey();
          Gk ? (0, Sm.T)(kk, !0, Gk) : (0, Sm.J)(kk, "retentionFeatures", !(!dk.c.get("_tasks") && !dk.c.get("_availableLeaderboards")))
        },
        OpenInviteLink: Vm.g,
        OpenCodeEditor: kk => {
          cG() && function(kk) {
            const mk = (0, xk.i)(),
              Gk = null !== mk && void 0 !== mk && mk.isSessionLive ? mk.api : null,
              Qk = Gk ? Gk.zC(Gk.localId) : null;
            (0, Sm.W)(kk, null !== Qk && (0, fm.c)((0, Fm.c)()), (() => {
              (0, fm.h)(Qk, "key")
            }))
          }(kk)
        },
        HideUi: () => {
          jk.l.Ij("showUi", !1)
        }
      },
      HG = {
        HideUi: () => {
          jk.l.Ij("showUi", !0)
        }
      };

    function JG() {
      QG || (QG = !0, Gk.e(226).then((() => Gk(65253))).then((kk => {
        GG = kk
      }), (kk => {
        console.error("[bloxd-wasm-client] the menu keys' checks did not load", kk)
      })), (0, Am.y)((kk => {
        kk || !(0, Am.h)() || (0, Wm.isMobile)() || !zm.j.getItem("disableFullscreen") || (0, Sm.p)() || (Nm.f.openEscMenu(), (0, ym.l)())
      })), (0, Dm.h)((kk => {
        let {
          action: mk,
          down: Gk,
          press: Qk
        } = kk;
        var ck, xk;
        (0, hk.b)() || (Gk ? null === (ck = xG[mk]) || void 0 === ck || ck.call(xG, function(kk) {
          var mk;
          if (0 === kk || (null === (mk = hG) || void 0 === mk ? void 0 : mk.press) !== kk) {
            const mk = {
              press: kk,
              event: (0, mG.d)("inputAction")
            };
            hG = mk, queueMicrotask((() => {
              hG === mk && (hG = null)
            }))
          }
          return hG.event
        }(Qk)) : null === (xk = HG[mk]) || void 0 === xk || xk.call(HG))
      })))
    }

    function dG(kk) {
      let {
        taskId: mk,
        progress: Gk
      } = kk;
      const Qk = dk.c.get("_tasks");
      null !== Qk && void 0 !== Qk && Qk[mk] && dk.c.apply({
        _tasks: {
          ...Qk,
          [mk]: {
            ...Qk[mk],
            progress: Gk
          }
        }
      })
    }
    jk.l.subscribe("clientTaskProgress", (kk => {
      dG(kk)
    }));
    var ZG = Gk(434),
      jG = Gk(128),
      MG = Gk(1707),
      nG = Gk(1976),
      eG = Gk(42077);
    var XG = Gk(1757),
      UG = Gk(1486);
    const gG = new Map;

    function lG() {
      jk.l.Ij("clearUiRequests");
      for (const kk of gG.values()) kk.tearDownNotification();
      gG.clear()
    }
    const pG = {
      completeTask(kk) {
        var mk;
        null === (mk = (0, xk.i)()) || void 0 === mk || mk.send(Wk.b.CompleteTask, (0, Wk.o)(kk))
      },
      setServerCookie(kk) {
        var mk;
        let {
          key: Gk,
          value: Qk
        } = kk;
        null === (mk = (0, xk.i)()) || void 0 === mk || mk.send(Wk.b.GeneralCookieSet, (0, Wk.v)({
          ZH: Gk,
          jH: Qk
        }))
      },
      achievementRequest(kk) {
        var mk;
        null === (mk = (0, xk.i)()) || void 0 === mk || mk.send(Wk.b.AchievementRequest, (0, Wk.d)(JSON.stringify(kk)))
      },
      answerUiRequest(kk) {
        var mk;
        let {
          id: Gk,
          accepted: Qk
        } = kk;
        null === (mk = (0, xk.i)()) || void 0 === mk || mk.send(Wk.b.UiRequestResp, (0, Wk.R)({
          RH: Gk,
          PH: Qk,
          iH: 5
        }))
      },
      chooseRewardedAd(kk) {
        var mk;
        let {
          id: Gk,
          accepted: Qk
        } = kk;
        null === (mk = (0, xk.i)()) || void 0 === mk || mk.send(Wk.b.UiRequestResponded, (0, Wk.P)({
          id: Gk,
          accepted: Qk
        }))
      },
      answerCreatorPurchase(kk) {
        var mk;
        null === (mk = (0, xk.i)()) || void 0 === mk || mk.send(Wk.b.CreatorPurchaseAnswer, (0, Wk.q)(kk))
      },
      requestLeaderboard(kk) {
        var mk;
        let {
          category: Gk,
          timeframe: Qk,
          seeTop: hk
        } = kk;
        null === (mk = (0, xk.i)()) || void 0 === mk || mk.send(Wk.b.LeaderboardRequest, {
          category: Gk,
          timeframe: Qk,
          seeTop: hk
        })
      }
    };
    let qG = !1;

    function CG() {
      qG || (qG = !0, (0, Ik.p)(Nk.j, (kk => {
        const mk = (0, Vk.d)(Nk.j, kk);
        "string" === typeof mk && Promise.resolve().then((() => Gk(5379))).then((kk => {
          let {
            onCosmeticPackGranted: Gk
          } = kk;
          Gk(mk)
        }))
      })), (0, Ik.p)(Nk.$, (kk => {
        const mk = (0, Vk.d)(Nk.$, kk);
        "number" === typeof mk && jk.l.Ij("serverUpdating", Date.now() + mk, !0)
      })), (0, Ik.p)(Nk.F, (kk => {
        const mk = (0, Vk.d)(Nk.F, kk);
        if ((0, Vk.b)(mk)) {
          const {
            Pc: kk,
            Lc: Gk
          } = mk;
          ! function(kk) {
            let {
              Pc: mk,
              Lc: Gk
            } = kk;
            const Qk = null !== mk && void 0 !== mk ? mk : (0, Fm.c)().gameNameWithVariation;
            (0, ZG.s)(Qk) && ((0, eG.n)(), (0, MG.vb)((() => {
              console.log("Received matchmaking order from game server to game", mk), (0, fk.l)("inGameReplay"), (0, nG.navigatePreserveSearch)((0, jG.b)(Qk, null !== Gk && void 0 !== Gk ? Gk : void 0))
            }), "video_start"))
          }({
            Pc: "string" === typeof kk ? kk : null,
            Lc: "string" === typeof Gk ? Gk : null
          })
        }
      })), (0, Ik.p)(Ck.rc.NewUiRequest, (kk => {
        const mk = (0, Vk.h)(kk);
        (0, Vk.b)(mk) && "number" === typeof mk.id && (0, Vk.b)(mk.clientParameters) && function(kk, mk) {
          jk.l.Ij("newUiRequest", {
            id: kk,
            clientParameters: mk
          }, !0)
        }(mk.id, mk.clientParameters)
      })), (0, Ik.p)(Nk.T, (kk => {
        const mk = (0, Vk.d)(Nk.T, kk);
        "number" === typeof mk && function(kk) {
          jk.l.Ij("removeUiRequest", kk, !0);
          const mk = gG.get(kk);
          mk && (mk.tearDownNotification(), gG.delete(kk))
        }(mk)
      })), (0, Ik.l)(lG), (0, Ik.p)(Ck.rc.UiRequestPopup, (kk => {
        const mk = (0, Vk.h)(kk);
        if ((0, Vk.b)(mk) && "number" === typeof mk.id && ("string" === typeof mk.text || (0, Vk.b)(mk.text) && "string" === typeof mk.text.translationKey)) {
          const kk = mk.id;
          ! function(kk, mk, Gk, hk) {
            const ck = "string" === typeof mk ? {
                translationKey: mk
              } : mk,
              xk = XG.NotificationProvider.showPromptPopup({
                title: ck.translationKey,
                textOpts: {
                  title: (0, UG.g)(ck.params, Qk.gameBridge.latest("hiddenPlayerNames"))
                },
                confirmText: "general:yes",
                cancelText: "general:no",
                tone: Gk ? "destructive" : "default",
                unlockPointerKey: "uiRequestPopup"
              });
            gG.set(kk, xk), xk.getResult().then((mk => {
              gG.delete(kk), "notificationTornDown" !== mk && hk(mk)
            }))
          }(kk, mk.text, !0 === mk.destructive, (mk => {
            pG.answerUiRequest({
              id: kk,
              accepted: mk
            })
          }))
        }
      })), (0, Ik.p)(Ck.rc.TopRightHelper, (kk => {
        const mk = (0, Vk.h)(kk);
        void 0 !== mk && jk.l.Ij("TopRightHelper", mk, !0)
      })), (0, Ik.p)(Ck.rc.TaskProgress, (kk => {
        const mk = (0, Vk.h)(kk);
        (0, Vk.b)(mk) && "string" === typeof mk.taskId && "number" === typeof mk.progress && dG({
          taskId: mk.taskId,
          progress: mk.progress
        })
      })))
    }
    const oG = uk.f.de / 2,
      RG = [oG, -oG, -oG, -oG, oG, oG, -oG, oG],
      PG = [0, 0, 0];

    function LG(kk, mk, Gk) {
      for (let Qk = 0; Qk < kk.length; Qk += 2)
        if (kk[Qk] === mk && kk[Qk + 1] === Gk) return !0;
      return !1
    }
    const iG = {
      blocksStandingOn: function() {
        const kk = (0, xk.i)();
        if (null === kk) return [];
        const {
          api: mk,
          chunks: Gk,
          tables: Qk
        } = kk;
        if (!mk.readPosition(mk.localId, PG)) return [];
        const [hk, ck, Hk] = PG, Jk = Math.ceil(ck) - 1, dk = [], Zk = [];
        for (let xk = 0; xk < RG.length; xk += 2) {
          const kk = hk + RG[xk],
            mk = Hk + RG[xk + 1];
          if (Number.isInteger(kk) || Number.isInteger(mk)) continue;
          const ck = Math.floor(kk),
            jk = Math.floor(mk);
          if (LG(Zk, ck, jk)) continue;
          const Mk = Gk.vH(ck, Jk, jk);
          Qk.isSolidBlockId(Mk) && (Zk.push(ck, jk), dk.push(Qk.nameOfId(Mk)))
        }
        return dk
      },
      dropAhead: function() {
        const kk = (0, xk.i)();
        return null !== kk && 0 !== (Dk.r.playerFlags(kk.api.apiView, 0) & Dk.Dd.DropAhead)
      }
    };
    var IG = Gk(42677),
      TG = Gk(44107),
      vG = Gk(10204),
      SG = Gk(44031);
    const uG = new Set(["replayLoad", "replaySave", "replaySaveAs", "replayTimelineZoomIn", "replayTimelineZoomOut"]),
      DG = new Set(["replaySkipBack", "replaySkipForward", "replaySpeedUp", "replaySpeedDown", "replayRecordKeyframe"]);

    function aG() {
      const kk = new Set;
      return {
        add: mk => (kk.add(mk), () => {
          kk.delete(mk)
        }),
        fire() {
          for (const mk of kk) mk()
        }
      }
    }
    const wG = Object.freeze([]);

    function EG(kk, mk) {
      let Gk, {
        rereads: Qk,
        followLocalId: hk
      } = mk;
      const xk = () => (Gk = (0, Mk.p)(Gk, kk()), Gk);
      return {
        current: xk,
        watch(kk) {
          const mk = (0, ik.d)((mk => {
            Qk(mk) && kk(xk())
          }));
          if (!hk) return mk;
          let Gk = (0, Lk.e)();
          const Hk = (0, ck.x)((() => {
            const mk = (0, Lk.e)();
            mk !== Gk && (Gk = mk, kk(xk()))
          }));
          return () => {
            mk(), Hk()
          }
        }
      }
    }
    const YG = {
        players: EG((function() {
          const kk = ik.h.ids(),
            mk = {};
          for (const ck of kk) {
            var Gk, Qk, hk;
            mk[ck] = {
              name: null !== (Gk = ik.h.getName(ck)) && void 0 !== Gk ? Gk : null,
              ranks: null !== (Qk = ik.h.getSetting(ck, "ranks")) && void 0 !== Qk ? Qk : wG,
              cosmetics: null !== (hk = (0, ik.i)(ck)) && void 0 !== hk ? hk : null
            }
          }
          return {
            ids: kk,
            byId: mk,
            localId: (0, Lk.e)()
          }
        }), {
          rereads: kk => "roster" !== kk.kind || kk.members || kk.settings.has("ranks"),
          followLocalId: !0
        }),
        lobbyLeaderboardRows: EG((function() {
          const kk = {};
          for (const hk of ik.h.ids()) {
            var mk, Gk, Qk;
            kk[hk] = {
              colour: null !== (mk = ik.h.getSetting(hk, "colorInLobbyLeaderboard")) && void 0 !== mk ? mk : null,
              values: null !== (Gk = ik.h.getSetting(hk, "lobbyLeaderboardValues")) && void 0 !== Gk ? Gk : null,
              tags: null !== (Qk = ik.h.getSetting(hk, "lobbyLeaderboardTags")) && void 0 !== Qk ? Qk : null
            }
          }
          return kk
        }), {
          rereads: function(kk) {
            if ("roster" !== kk.kind) return "reset" === kk.kind;
            const {
              members: mk,
              settings: Gk
            } = kk;
            return mk || Gk.has("colorInLobbyLeaderboard") || Gk.has("lobbyLeaderboardValues") || Gk.has("lobbyLeaderboardTags")
          },
          followLocalId: !1
        })
      },
      OG = {
        cosmeticsUpdated: {
          watch: kk => (0, ik.d)((mk => {
            if ("cosmetics" !== mk.kind) return;
            const Gk = (0, Lk.e)();
            kk(mk.updates.map((kk => {
              let {
                Wk: mk,
                Vk: Qk,
                zk: hk
              } = kk;
              return {
                local: mk === Gk,
                Vk: Qk,
                zk: hk
              }
            })))
          }))
        }
      };
    var KG = Gk(5800),
      bG = Gk(2300),
      tG = Gk(1164),
      BG = Gk(44207);
    let NG = !1,
      WG = null;
    var VG = Gk(39155),
      zG = Gk(42502);
    const AG = {
      setShopOpen(kk) {
        var mk;
        null === (mk = (0, xk.i)()) || void 0 === mk || mk.send(Wk.b.ShopMenuChanged, (0, Wk.L)(kk))
      },
      buyShopItem(kk) {
        var mk;
        let {
          categoryKey: Gk,
          itemKey: Qk,
          userInput: hk
        } = kk;
        null === (mk = (0, xk.i)()) || void 0 === mk || mk.send(Wk.b.ItemBought, {
          categoryKey: Gk,
          itemKey: Qk,
          shopVersion: dk.c.get("_shopVersion"),
          userInput: hk
        })
      },
      saveBedwarsQuickBuy(kk) {
        var mk;
        let {
          pins: Gk
        } = kk;
        null === (mk = (0, xk.i)()) || void 0 === mk || mk.clientApi.sendMessageToServer(VG.d, {
          bedwarsQuickBuyPins: Gk
        })
      },
      setLobbyPromoShown(kk) {
        var mk;
        null === (mk = (0, xk.i)()) || void 0 === mk || mk.clientApi.sendMessageToServer(zG.k, {
          shown: kk
        })
      }
    };
    let yG = !1;
    var FG = Gk(7637);
    const fG = um.z.LookFrozen | um.z.ClicksSuppressed;

    function rG(kk, mk) {
      var Gk;
      null !== (Gk = (0, xk.i)()) && void 0 !== Gk && Gk.send(kk, mk) || console.warn(`[bloxd-wasm-client] message ${kk} not sent: no live game or the core's command ring is full`)
    }(0, Ik.p)(Nk.cb, (kk => {
      const mk = (0, Vk.d)(Nk.cb, kk);
      void 0 !== mk && jk.l.Ij("setDiscordReportKey", mk)
    }));
    const sG = {
      ignorePlayer(kk) {
        rG(Wk.b.IgnoreUser, (0, Wk.x)({
          Yx: kk
        }))
      },
      reportPlayer(kk) {
        let {
          playerId: mk,
          chatMsgId: Gk,
          contextChatMsgIds: Qk,
          policy: hk,
          details: ck
        } = kk;
        rG(Wk.b.UserReport, (0, Wk.db)({
          rH: mk,
          sH: Gk,
          policy: hk,
          fH: ck,
          kJ: Qk
        }))
      },
      reportWorldCodeChat(kk) {
        let {
          chatMsgId: mk,
          policy: Gk,
          details: Qk
        } = kk;
        rG(Wk.b.UserReport, (0, Wk.db)({
          rH: "",
          sH: mk,
          policy: Gk,
          fH: Qk,
          kJ: []
        }))
      },
      requestDiscordReportKey(kk) {
        rG(Wk.b.ReqDiscordReportKey, (0, Wk.F)(kk))
      },
      reportLobbyOrGame(kk) {
        let {
          target: mk,
          policy: Gk,
          details: Qk
        } = kk;
        "customGame" === mk ? rG(Wk.b.CustomGameReport, (0, Wk.r)({
          policy: Gk,
          fH: Qk
        })) : rG(Wk.b.LobbyReport, (0, Wk.z)({
          policy: Gk,
          fH: Qk
        }))
      },
      updateMyCosmetic(kk) {
        rG(Wk.b.UpdateMyCosmetic, (0, Wk.bb)(kk))
      },
      holdEmoteWheel(kk) {
        !kk || am ? (0, FG.j)(fG, kk ? fG : 0) : jk.l.Ij("requestEmoteWheelHoldRelease")
      }
    };
    var kQ = Gk(44346),
      mQ = Gk(9761);
    const GQ = [0, 0, 0],
      QQ = [0, 0, 0],
      hQ = [0, 0, 0],
      cQ = {
        blockAtViewPoint(kk) {
          let {
            x: mk,
            y: Gk
          } = kk;
          const Qk = (0, xk.i)();
          if (null === Qk || void 0 === Qk || !Qk.renderFrame.hasView) return null;
          const {
            renderFrame: hk,
            clientApi: ck,
            api: Hk
          } = Qk;
          let Jk = 0;
          return function(kk, mk, Gk, Qk, hk, ck) {
            const xk = [Math.floor(mk[0]), Math.floor(mk[1]), Math.floor(mk[2])],
              Hk = [0, 0, 0],
              Jk = [1 / 0, 1 / 0, 1 / 0],
              dk = [1 / 0, 1 / 0, 1 / 0];
            for (let Mk = 0; Mk < 3; Mk++) Hk[Mk] = Math.sign(Gk[Mk]), 0 !== Hk[Mk] && (dk[Mk] = Math.abs(1 / Gk[Mk]), Jk[Mk] = (xk[Mk] + (Hk[Mk] > 0 ? 1 : 0) - mk[Mk]) / Gk[Mk]);
            let Zk = 0,
              jk = Math.abs(Gk[0]) > Math.abs(Gk[1]) ? 0 : 1;
            for (Math.abs(Gk[2]) > Math.abs(Gk[jk]) && (jk = 2); Zk <= Qk;) {
              if (kk(xk[0], xk[1], xk[2])) return hk[0] = xk[0], hk[1] = xk[1], hk[2] = xk[2], ck[0] = 0, ck[1] = 0, ck[2] = 0, ck[jk] = -Hk[jk], !0;
              jk = Jk[0] < Jk[1] ? 0 : 1, Jk[2] < Jk[jk] && (jk = 2), Zk = Jk[jk], xk[jk] += Hk[jk], Jk[jk] += dk[jk]
            }
            return !1
          }(((kk, mk, Gk) => (Jk = ck.getBlockId(kk, mk, Gk), 0 !== Jk)), hk.cameraPosition, function(kk, mk, Gk, Qk) {
            const hk = 2 * mk - 1,
              ck = 1 - 2 * Gk,
              xk = kk(0) - hk * kk(3),
              Hk = kk(4) - hk * kk(7),
              Jk = kk(8) - hk * kk(11),
              dk = kk(1) - ck * kk(3),
              Zk = kk(5) - ck * kk(7),
              jk = kk(9) - ck * kk(11);
            Qk[0] = Hk * jk - Jk * Zk, Qk[1] = Jk * dk - xk * jk, Qk[2] = xk * Zk - Hk * dk;
            const Mk = Qk[0] * kk(3) + Qk[1] * kk(7) + Qk[2] * kk(11) < 0 ? -1 : 1,
              nk = Math.hypot(Qk[0], Qk[1], Qk[2]) * Mk;
            return Qk[0] /= nk, Qk[1] /= nk, Qk[2] /= nk, Qk
          }((kk => Dk.r.viewProj(Hk.apiView, 0, kk)), mk, Gk, GQ), 128, QQ, hQ) ? {
            pos: [QQ[0], QQ[1], QQ[2]],
            normal: [hQ[0], hQ[1], hQ[2]],
            name: (0, mQ.f)(Jk)
          } : null
        }
      },
      xQ = {
        setBlockHighlight(kk) {
          var mk;
          null === (mk = (0, xk.i)()) || void 0 === mk || mk.setBlockHighlight(kk)
        }
      };
    var HQ = Gk(2586),
      JQ = Gk(44348),
      dQ = Gk(44183),
      ZQ = Gk(44352),
      jQ = Gk(2761),
      MQ = Gk(932);
    const nQ = {
        icon: ".EntireInventoryWrapper .InvenBodyRight .InvenItem .DrawnBlockIcon",
        fallbackRem: 4,
        asked: new Set
      },
      eQ = {
        icon: ".EntireInventoryWrapper .LazyLoadedItemWrapper .InvenItem .DrawnBlockIcon",
        fallbackRem: .9 * nQ.fallbackRem,
        asked: new Set
      },
      XQ = 2e3,
      UQ = 4;
    let gQ = [],
      lQ = !1,
      pQ = !1,
      qQ = !1;
    const CQ = new Set,
      oQ = [];
    let RQ = 0,
      PQ = null;

    function LQ() {
      return lQ && (0, JQ.h)()
    }

    function iQ() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Qk.gameBridge.latest("inventory");
      if (qQ && !pQ) {
        for (const Gk of kk.player) {
          var mk;
          if (null !== Gk) IQ(null !== (mk = Gk.icon) && void 0 !== mk ? mk : Gk.name, nQ)
        }
        for (const kk of [...Dk.J, ...gQ]) IQ(kk, eQ);
        vQ()
      }
    }

    function IQ(kk, mk) {
      mk.asked.has(kk) || CQ.has(kk) || ("model" === Qk.gameBridge.lookup("itemIcon", kk).kind ? (mk.asked.add(kk), oQ.push({
        name: kk,
        slot: mk
      })) : CQ.add(kk))
    }

    function TQ(kk) {
      gQ = kk, iQ()
    }

    function vQ() {
      !qQ || pQ || null !== PQ || 0 === oQ.length || RQ >= UQ || (PQ = (0, MQ.h)((() => {
        PQ = null;
        const kk = oQ.shift();
        void 0 !== kk && qQ && (RQ++, async function(kk, mk) {
          var Gk, hk;
          if (await (0, JQ.k)(), !qQ) return void mk.asked.delete(kk);
          if (!(0, JQ.h)()) return void(pQ = !0);
          const ck = window.devicePixelRatio,
            xk = null !== (Gk = null === (hk = document.querySelector(mk.icon)) || void 0 === hk ? void 0 : hk.getBoundingClientRect().width) && void 0 !== Gk ? Gk : 0,
            Hk = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
            Jk = Math.round((xk > 0 ? xk : mk.fallbackRem * Hk) * ck);
          try {
            await Qk.gameBridge.query("blockIcon", {
              name: kk,
              size: Jk,
              lineWidth: (0, jQ.c)(ck)
            }) || mk.asked.delete(kk)
          } catch {
            mk.asked.delete(kk)
          }
        }(kk.name, kk.slot).finally((() => {
          RQ--, vQ()
        })), vQ())
      }), {
        timeoutMs: XQ
      }))
    }
    var SQ = Gk(9745),
      uQ = Gk(7827);
    const DQ = "particle-",
      aQ = new Set(uQ.d);

    function wQ(kk) {
      return aQ.has(kk)
    }
    var EQ = Gk(44355),
      YQ = Gk(6291),
      OQ = Gk(6294);
    let KQ = null,
      bQ = null;

    function tQ(kk) {
      const mk = kk.startsWith(OQ.l),
        Gk = kk.startsWith(OQ.o),
        [Qk, hk = Qk, ck = Qk] = (mk ? kk.slice(OQ.l.length) : Gk ? kk.slice(OQ.o.length) : kk).split(OQ.i);
      return {
        top: Qk,
        left: hk,
        right: ck,
        half: mk,
        pane: Gk
      }
    }

    function BQ(kk) {
      const mk = null === KQ ? void 0 : (0, YQ.e)(kk),
        Gk = void 0 === mk ? 0 : KQ.codes[mk];
      return 0 === Gk ? void 0 : KQ.pool[Gk - 1]
    }
    var NQ = Gk(6284);
    let WQ = null,
      VQ = null;
    let zQ = null,
      AQ = null;

    function yQ(kk) {
      var mk, Gk;
      return null !== (mk = null === (Gk = AQ) || void 0 === Gk ? void 0 : Gk.drawnBlockModelIconUrl(kk)) && void 0 !== mk ? mk : null
    }
    var FQ = Gk(41587),
      fQ = Gk(41616);
    const rQ = "item:";
    let sQ = null,
      kh = null,
      mh = null,
      Gh = null,
      Qh = !1,
      hh = !1;

    function ch() {
      return hh || (hh = !0, (zQ ??= Gk.e(3).then((() => Gk(65274))).then((kk => (AQ = kk, !0)), (kk => (console.warn("Block model icons failed to load, so model blocks show their flat sprite", kk), !1))), zQ).then((kk => {
        kk && (0, HQ.b)()
      }))), mh ??= Promise.all([(0, NQ.h)(), (bQ ??= Gk.e(0).then((() => Gk(65266))).then((kk => {
        let {
          BLOCK_FACE_RUNS: mk,
          BLOCK_FACES: Gk,
          MAX_FACE_ITEM_ID: Qk
        } = kk;
        KQ = {
          codes: (0, OQ.E)(mk, Qk + 1),
          pool: Gk.split(OQ.u).map(tQ)
        }
      }), (kk => {
        throw bQ = null, kk
      })), bQ), (0, fQ.g)(), Gk.e(288).then((() => Gk(39146)))]).then((kk => {
        let [, , mk, Gk] = kk;
        mk.followBundledTextures(), sQ = mk, kh = Gk, (0, HQ.b)()
      }), (kk => {
        mh = null, console.warn("[bloxd-wasm-client] the item icon tables did not load, so item icons stay blank", kk)
      })), mh
    }

    function xh(kk) {
      var mk, Gk;
      return null !== (mk = null === (Gk = (0, FQ.i)()) || void 0 === Gk ? void 0 : Gk.textureUrl(kk)) && void 0 !== mk ? mk : sQ.itemSpriteUrl(kk)
    }

    function Hh(kk) {
      var mk, Gk;
      return null !== (mk = null === (Gk = (0, FQ.i)()) || void 0 === Gk ? void 0 : Gk.textureUrl(kk)) && void 0 !== mk ? mk : sQ.blockTextureUrl(kk)
    }

    function Jh(kk) {
      var mk;
      return null !== (mk = (0, NQ.e)(kk)) && void 0 !== mk ? mk : kk
    }

    function dh(kk) {
      const mk = (0, FQ.i)();
      return null !== mk && (null !== mk.textureUrl(Jh(kk)) || function(kk) {
        var mk, Gk;
        return null !== (mk = null === (Gk = AQ) || void 0 === Gk ? void 0 : Gk.blockModelIconModels(kk)) && void 0 !== mk ? mk : [kk]
      }(kk).some((kk => null !== mk.modelUrl(kk))))
    }

    function Zh(kk, mk) {
      var Gk, Qk, hk;
      return null !== (Gk = null !== (Qk = null !== (hk = Hh(kk)) && void 0 !== hk ? hk : null === mk || void 0 === mk ? void 0 : mk.rotated[kk]) && void 0 !== Qk ? Qk : null === mk || void 0 === mk ? void 0 : mk.animated[kk]) && void 0 !== Gk ? Gk : sQ.notFoundUrl()
    }

    function jh(kk) {
      return void 0 !== (0, YQ.e)(kk) ? kk : /^[1-9][0-9]*$/.test(kk) ? (0, YQ.f)(Number(kk)) : void 0
    }

    function Mh(kk) {
      var mk;
      if (kk.startsWith(rQ)) {
        var Gk;
        const mk = (0, NQ.e)(kk.slice(5));
        return null !== (Gk = void 0 === mk ? null : xh(mk)) && void 0 !== Gk ? Gk : sQ.notFoundUrl()
      }
      return null !== (mk = sQ.particleUrl(kk)) && void 0 !== mk ? mk : sQ.notFoundUrl()
    }

    function nh(kk, mk) {
      let {
        half: Gk,
        pane: Qk
      } = mk;
      return Qk ? "PaneBlock" : "StairsBlock" === kk ? kk : Gk ? "SlabBlock" : "CubeBlock"
    }
    const eh = {
        async blockIcon(kk) {
          var mk;
          let {
            name: Qk,
            size: hk,
            lineWidth: ck
          } = kk;
          await ch();
          const xk = null !== (mk = jh(Qk)) && void 0 !== mk ? mk : Qk,
            Hk = function(kk, mk, Gk) {
              return null !== AQ && AQ.hasBlockModelIcon(kk) ? AQ.getBlockModelIconUrl(kk, mk, Gk) : null
            }(xk, hk, ck);
          if (null !== Hk) return Hk;
          const Jk = BQ(xk),
            dk = (0, YQ.e)(xk),
            Zk = void 0 === dk || null === kh ? void 0 : kh.itemTypeNameOf(dk);
          if (null === sQ || void 0 === Jk) return "";
          const jk = [Jk.top, Jk.left, Jk.right].some((kk => null === Hh(kk))),
            Mk = jk ? await (Gh ??= Gk.e(9).then((() => Gk(39389))).then((kk => (Qh && (Qh = !1, (0, HQ.b)()), {
              rotated: kk.rotatedBlockTextures,
              animated: kk.animatedBlockTextures
            })), (kk => (Gh = null, Qh = !0, console.warn("[bloxd-wasm-client] the built block atlas did not load, so some block icons stay blank", kk), null))), Gh) : null;
          if (jk && null === Mk) return "";
          const nk = {
              top: Zh(Jk.top, Mk),
              left: Zh(Jk.left, Mk),
              right: Zh(Jk.right, Mk),
              itemType: nh(Zk, Jk)
            },
            ek = (0, FQ.e)(),
            Xk = 0 === ek ? xk : `${xk}#${ek}`;
          return (await (WQ ??= Gk.e(1).then((() => Gk(65269))).then((kk => (VQ = kk, kk)), (kk => {
            throw WQ = null, kk
          })), WQ)).drawBlockIconUrl(Xk, hk, ck, (() => nk))
        }
      },
      Xh = {
        itemIcon: function(kk) {
          var mk, Gk, hk, ck;
          if (null === sQ) return ch(), Qk.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(kk);
          if (wQ(kk)) return {
            kind: "icon",
            url: null !== (Gk = null !== (hk = null === (ck = (0, FQ.i)()) || void 0 === ck ? void 0 : ck.textureUrl(kk)) && void 0 !== hk ? hk : sQ.ingameIconUrl(kk)) && void 0 !== Gk ? Gk : sQ.notFoundUrl()
          };
          if (kk.startsWith(DQ)) return {
            kind: "icon",
            url: Mh(kk.slice(9))
          };
          if (0 === (0, YQ.j)()) return (0, EQ.e)(), Qk.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(kk);
          const xk = null !== (mk = jh(kk)) && void 0 !== mk ? mk : kk,
            Hk = (0, YQ.e)(xk),
            Jk = void 0 === Hk ? void 0 : kh.itemTypeNameOf(Hk);
          if (void 0 !== BQ(xk)) return {
            kind: "drawnBlock"
          };
          const dk = function(kk) {
            var mk;
            return null !== (mk = xh(Jh(kk))) && void 0 !== mk ? mk : sQ.notFoundUrl()
          }(xk);
          if (function(kk) {
              return null !== AQ && AQ.hasBlockModelIcon(kk)
            }(xk) && !dh(xk)) return {
            kind: "model",
            url: dk,
            drawn: yQ(xk)
          };
          if ("Gun" === Jk) return {
            kind: "gun",
            url: dk
          };
          if (void 0 !== Hk && "GrayscaleArmour" === kh.itemTypeOf(Hk) || Object.hasOwn(SQ.b, xk)) {
            var Zk;
            const mk = null !== (Zk = (0, SQ.f)(kk)) && void 0 !== Zk ? Zk : (0, SQ.f)(xk);
            if (mk) return {
              kind: "item",
              url: dk,
              tint: mk
            }
          }
          return {
            kind: "item",
            url: dk
          }
        },
        hasIcon: function(kk) {
          return void 0 !== jh(kk) || wQ(kk) || kk.startsWith(DQ)
        },
        isItemName: function(kk) {
          return void 0 !== jh(kk)
        }
      };

    function Uh() {
      (0, Qk.installPageSources)({
        commands: {
          ...Qk.DEFAULT_CLIENT_PAGE_SOURCES.commands,
          setChunkAddDistance: dQ.o,
          prewarmCreativeIcons: TQ
        },
        queries: eh,
        lookups: {
          ...Qk.DEFAULT_CLIENT_PAGE_SOURCES.lookups,
          ...Xh,
          pR: dQ.f,
          drawCallStats: ZQ.g,
          iconsDrawAhead: LQ
        }
      }), (0, HQ.b)(), ch(), (0, Wm.isWebKit)() || (0, JQ.k)(), lQ || (lQ = !0, jk.l.subscribe("gameJoined", (() => {
        var kk;
        qQ = !1, null === (kk = PQ) || void 0 === kk || kk(), PQ = null;
        for (const {
            name: mk,
            slot: Gk
          }
          of oQ.splice(0)) Gk.asked.delete(mk)
      })), jk.l.subscribe("gamePlayable", (() => {
        qQ = !0, iQ()
      })), Qk.gameBridge.subscribe("inventory", iQ), Qk.gameBridge.subscribe("itemIconsVersion", (() => {
        CQ.clear(), iQ()
      })))
    }
    var gh = Gk(732),
      lh = Gk(44364);

    function ph(kk) {
      return kk.map(Math.floor).join(" ")
    }

    function qh(kk) {
      return null === kk.amount || 1 === kk.amount ? kk.name : `${kk.amount} ${kk.name}`
    }
    var Ch = Gk(44035);

    function oh(kk) {
      var mk, Gk, Qk;
      if (!kk) return Ch.c;
      const hk = kk.playerFeet();
      if (!hk) return "The player isn't in the world yet, so nothing in it can be seen.";
      const {
        slots: ck,
        heldSlot: xk
      } = kk.inventory();
      return function(kk) {
        const mk = [];
        null !== kk.game && mk.push(`Game: ${kk.game}.`);
        const Gk = null === kk.health ? "" : `, health ${Math.round(kk.health)}${null===kk.maxHealth?"":` of ${Math.round(kk.maxHealth)}`}`;
        mk.push(`The player (the creator) stands at ${ph(kk.position)}${Gk}, ${kk.creative?"in":"not in"} creative mode.`);
        const Qk = kk.slots[kk.heldSlot];
        mk.push(Qk ? `Holding (slot ${kk.heldSlot}): ${qh(Qk)}.` : `Holding nothing (slot ${kk.heldSlot} is empty).`);
        const hk = kk.slots.flatMap(((kk, mk) => kk ? [`slot ${mk}: ${qh(kk)}`] : []));
        mk.push(hk.length > 0 ? `Inventory: ${hk.join(", ")}.` : "Inventory: empty.");
        const ck = mk => Math.hypot(mk.position[0] - kk.position[0], mk.position[1] - kk.position[1], mk.position[2] - kk.position[2]),
          xk = [...kk.nearby].sort(((kk, mk) => ck(kk) - ck(mk)));
        if (0 === xk.length) mk.push("No other players or mobs are near enough to see.");
        else {
          mk.push("Near them, nearest first:");
          for (const kk of xk.slice(0, 20)) {
            const Gk = "player" === kk.kind ? `player "${kk.name||"?"}"` : kk.name && kk.name !== kk.kind ? `${kk.kind} "${kk.name}"` : kk.kind,
              Qk = Math.round(ck(kk));
            mk.push(`- ${Gk} at ${ph(kk.position)}, ${Qk} block${1===Qk?"":"s"} away`)
          }
          xk.length > 20 && mk.push(`- and ${xk.length-20} more further away`)
        }
        return kk.droppedItems > 0 && mk.push(`${kk.droppedItems} dropped item${1===kk.droppedItems?" is":"s are"} on the ground nearby.`), mk.join("\n")
      }({
        game: null !== (mk = (0, Fm.c)().gameNameWithVariation) && void 0 !== mk ? mk : null,
        position: hk,
        health: null !== (Gk = dk.c.get("_health")) && void 0 !== Gk ? Gk : null,
        maxHealth: null !== (Qk = dk.c.get("_totalMaxHealth")) && void 0 !== Qk ? Qk : null,
        creative: !0 === dk.c.get("creative"),
        heldSlot: xk,
        slots: ck,
        nearby: kk.nearby(),
        droppedItems: kk.droppedItems()
      })
    }

    function Rh(kk) {
      if (null === kk || void 0 === kk || !kk.isCoreRunning) return null;
      const {
        api: mk,
        chunks: Gk,
        items: Qk,
        tables: hk
      } = kk;
      return {
        playerFeet() {
          const kk = mk.zC(mk.localId);
          return null !== kk && void 0 !== kk && kk.every(Number.isFinite) ? kk : null
        },
        chunkBlocks: kk => Gk.isLoaded(kk[0], kk[1], kk[2]) ? (kk, mk, Qk) => Gk.vH(kk, mk, Qk) : null,
        blockName: kk => hk.nameOfId(kk),
        inventory: () => ({
          slots: Qk.playerItems().map((kk => kk ? {
            name: kk.name,
            amount: kk.amount
          } : null)),
          heldSlot: Qk.selectedSlot
        }),
        nearby() {
          const Gk = [];
          for (let hk = 0; hk < mk.idStr.length; hk++) {
            var Qk;
            const ck = mk.idStr[hk],
              xk = mk.serverIds[hk],
              Hk = mk.kinds[hk];
            if (null === ck || mk.isLocal(xk) || Hk >>> Dk.d !== Dk.p.Lifeform) continue;
            const Jk = mk.zC(xk),
              dk = gh.g[Hk & Dk.e];
            Jk && void 0 !== dk && Gk.push({
              kind: "Player" === dk ? "player" : dk,
              name: null !== (Qk = kk.clientApi.getEntityName(ck)) && void 0 !== Qk ? Qk : null,
              position: Jk
            })
          }
          return Gk
        },
        droppedItems() {
          let kk = 0;
          for (let Gk = 0; Gk < mk.idStr.length; Gk++) null !== mk.idStr[Gk] && mk.kinds[Gk] >>> Dk.d === Dk.p.Item && kk++;
          return kk
        }
      }
    }
    const Ph = {
        worldCodeAiChunk: kk => Promise.resolve(function(kk, mk) {
          if (!kk) return Ch.b;
          const Gk = kk.playerFeet();
          if (!Gk) return "The player isn't in the world yet, so no blocks can be seen.";
          const Qk = uk.f.Nj,
            hk = (0, lh.f)(null !== mk && void 0 !== mk ? mk : Gk, Qk),
            ck = kk.chunkBlocks(hk);
          return ck ? (0, lh.b)(hk, Qk, ((mk, Gk, Qk) => {
            const hk = ck(mk, Gk, Qk);
            return 0 === hk ? null : kk.blockName(hk).split("|")[0]
          }), Gk) : `The chunk from ${hk.join(" ")} isn't loaded: only chunks near the player are. The player's feet are at ${Gk.map(Math.floor).join(" ")}.`
        }(Rh((0, xk.i)()), kk)),
        worldCodeAiGameState: () => Promise.resolve(oh(Rh((0, xk.i)())))
      },
      Lh = function(kk) {
        const mk = aG(),
          Qk = aG(),
          hk = new Set,
          ck = new Set,
          xk = () => {
            var mk, Gk;
            return null !== (mk = null === (Gk = kk.runtime()) || void 0 === Gk ? void 0 : Gk.currentViewer) && void 0 !== mk ? mk : null
          };
        let Hk = null,
          Jk = null;
        const dk = (kk, mk) => ({
            current: kk,
            watch(Gk) {
              let Qk = kk();
              return mk.add((() => {
                const mk = kk();
                mk !== Qk && (Qk = mk, Gk(mk))
              }))
            }
          }),
          Zk = kk => ({
            watch: mk => (kk.add(mk), () => {
              kk.delete(mk)
            })
          }),
          nk = kk => {
            const mk = xk(),
              Gk = null === mk || void 0 === mk ? void 0 : mk.view;
            mk && Gk && mk.seek(Math.max(0, Math.min(Gk.totalTicks - 1, Gk.kM + kk * Rk.Sd)))
          },
          ek = {
            replay: dk((() => {
              var kk;
              const mk = xk(),
                Gk = null !== (kk = null === mk || void 0 === mk ? void 0 : mk.view) && void 0 !== kk ? kk : null;
              return null === mk || null === Gk || Gk.state === Rk.Gd.None ? (Hk = null, null) : (Hk = (0, Mk.p)(Hk, {
                id: mk.id,
                kM: Gk.kM,
                totalTicks: Gk.totalTicks,
                TM: Rk.Sd,
                playing: Gk.state === Rk.Gd.Playing,
                speed: Gk.speed,
                cameraMode: Gk.cameraMode,
                freecam: "freecam" === Gk.cameraMode
              }), Hk)
            }), mk),
            replayEdits: dk((() => {
              var kk;
              const mk = xk(),
                Gk = null !== (kk = null === mk || void 0 === mk ? void 0 : mk.view) && void 0 !== kk ? kk : null;
              return null === mk || null === Gk || Gk.state === Rk.Gd.None ? (Jk = null, null) : (Jk = (0, Mk.p)(Jk, {
                cameraKeyframes: [...mk.keyframes],
                playbackMark: Gk.mark,
                fileName: mk.fileName,
                unsavedChanges: mk.unsavedChanges,
                suggestSaveAs: mk.suggestSaveAs
              }), Jk)
            }), mk),
            replayRecorder: dk((() => {
              var mk, Gk;
              return null !== (mk = null === (Gk = kk.runtime()) || void 0 === Gk ? void 0 : Gk.recorder.current) && void 0 !== mk ? mk : SG.b.states.replayRecorder.current()
            }), Qk),
            replayVideoExporting: {
              current: TG.b,
              watch: kk => (0, jk.n)("replayViewer|videoExportChanged", (() => {
                kk((0, TG.b)())
              }))
            }
          },
          Xk = {
            replayUiActionRequested: Zk(ck),
            replayViewerRequested: Zk(hk)
          },
          Uk = kk => {
            for (const mk of hk) mk(kk)
          },
          gk = () => {
            var Qk;
            !0 === (null === (Qk = xk()) || void 0 === Qk ? void 0 : Qk.isOpen) && Promise.all([Gk.e(133), Gk.e(92)]).then((() => Gk(65258))).then((Gk => {
              let {
                startWasmReplayVideoExport: Qk
              } = Gk;
              return Qk({
                viewer: xk,
                canvas: () => {
                  var mk, Gk;
                  return null !== (mk = null === (Gk = kk.canvas) || void 0 === Gk ? void 0 : Gk.call(kk)) && void 0 !== mk ? mk : null
                },
                watchViewer: mk.add,
                requestViewer: Uk
              })
            }), (kk => {
              console.error("Couldn't load the video export", kk), XG.NotificationProvider.showAlertPopup({
                title: "Video export failed",
                subtitle: "Check your connection, then try again."
              })
            })).catch((kk => {
              console.error("The video export failed", kk)
            }))
          },
          lk = {
            replayAction(kk) {
              if ((0, TG.b)()) return;
              const mk = xk();
              switch (kk) {
                case "replaySkipBack":
                  nk(-1);
                  break;
                case "replaySkipForward":
                  nk(1);
                  break;
                case "replaySpeedUp":
                case "replaySpeedDown":
                  null !== mk && void 0 !== mk && mk.view && mk.setSpeed((0, IG.i)(mk.view.speed, "replaySpeedUp" === kk ? "up" : "down"));
                  break;
                case "replayRecordKeyframe":
                  null === mk || void 0 === mk || mk.addKeyframe()
              }
            },
            setReplayPlaying(kk) {
              var mk, Gk;
              (0, TG.b)() || (kk ? null === (mk = xk()) || void 0 === mk || mk.play() : null === (Gk = xk()) || void 0 === Gk || Gk.pause())
            },
            seekReplay(kk) {
              var mk;
              let {
                kM: Gk,
                ignorePlaybackMark: Qk
              } = kk;
              null === (mk = xk()) || void 0 === mk || mk.seek(Gk, null !== Qk && void 0 !== Qk && Qk)
            },
            setReplayCameraMode(kk) {
              var mk;
              null === (mk = xk()) || void 0 === mk || mk.setCameraMode(kk)
            },
            syncReplayCameraMode() {},
            setReplayCameraKeyframe(kk) {
              var mk;
              null === (mk = xk()) || void 0 === mk || mk.setKeyframe(kk)
            },
            moveReplayCameraKeyframe(kk) {
              var mk;
              let {
                from: Gk,
                to: Qk
              } = kk;
              null === (mk = xk()) || void 0 === mk || mk.moveKeyframe(Gk, Qk)
            },
            deleteReplayCameraKeyframes(kk) {
              var mk;
              let {
                start: Gk,
                end: Qk
              } = kk;
              null === (mk = xk()) || void 0 === mk || mk.deleteKeyframes(Gk, Qk)
            },
            setReplayPlaybackMark(kk) {
              var mk;
              null === (mk = xk()) || void 0 === mk || mk.setMark(kk)
            },
            playReplayFromStart() {
              var kk, mk;
              null === (kk = xk()) || void 0 === kk || kk.setMark(null, {
                edit: !1
              }), null === (mk = xk()) || void 0 === mk || mk.seek(0, !0)
            },
            cropReplay(kk) {
              var mk, Gk;
              let {
                start: Qk,
                end: hk
              } = kk;
              return !(0, TG.b)() && (null !== (mk = null === (Gk = xk()) || void 0 === Gk ? void 0 : Gk.crop(Qk, hk)) && void 0 !== mk && mk)
            },
            holdReplayForShaderPackFailure(kk) {
              const mk = xk();
              mk && (mk.holdForShaderPackFailure(), function(kk) {
                Gk.e(162).then((() => Gk(42072))).then((mk => {
                  let {
                    shaderPackPage: Gk
                  } = mk;
                  Gk.block(kk)
                })).catch((kk => {
                  console.warn("[bloxd-wasm-client] the shader pack could not be blocked", kk)
                }))
              }(kk))
            },
            exportReplayVideo() {
              gk()
            },
            toggleRecording() {
              var mk;
              null === (mk = kk.runtime()) || void 0 === mk || mk.recorder.toggleRecording()
            },
            saveClip() {
              var mk;
              null === (mk = kk.runtime()) || void 0 === mk || mk.recorder.saveClip()
            },
            setRecorderPrefs(mk) {
              var Gk;
              let {
                clipping: Qk,
                clipSeconds: hk
              } = mk;
              null === (Gk = kk.runtime()) || void 0 === Gk || Gk.recorder.setPrefs(Qk, hk)
            },
            setReplayViewerOpen(mk) {
              var Gk;
              (0, Im.g)(mk) && (null === (Gk = kk.runtime()) || void 0 === Gk || Gk.recorder.viewerShown(mk))
            },
            recordFlyingMiddleText(mk) {
              var Gk;
              let {
                content: Qk,
                oc: hk,
                angle: ck,
                Rc: xk
              } = mk;
              null === (Gk = kk.runtime()) || void 0 === Gk || Gk.recorder.recordFlyingText(JSON.stringify(Qk), hk, ck, xk)
            },
            dragReplayCamera(mk) {
              var Gk;
              let {
                dx: Qk,
                dy: hk
              } = mk;
              null === (Gk = kk.freecam()) || void 0 === Gk || Gk.drag(Qk, hk)
            },
            moveReplayFreecam(mk) {
              var Gk;
              null === (Gk = kk.freecam()) || void 0 === Gk || Gk.move(mk)
            },
            holdReplayFreecamVertical(mk) {
              var Gk;
              let {
                action: Qk,
                held: hk
              } = mk;
              null === (Gk = kk.freecam()) || void 0 === Gk || Gk.holdVertical(Qk, hk)
            }
          },
          pk = kk => {
            var mk;
            const Gk = xk(),
              Qk = null !== (mk = null === Gk || void 0 === Gk ? void 0 : Gk.view) && void 0 !== mk ? mk : null;
            uG.has(kk) ? (kk => {
              for (const mk of ck) mk(kk)
            })(kk) : DG.has(kk) ? lk.replayAction(kk) : "replayPlayPause" === kk ? Gk && Qk && Qk.state !== Rk.Gd.None && lk.setReplayPlaying(Qk.state !== Rk.Gd.Playing) : "replayChangeCameraMode" === kk ? null === Gk || void 0 === Gk || Gk.cycleCameraMode() : "replayExit" === kk ? !0 === (null === Gk || void 0 === Gk ? void 0 : Gk.inPlayback) && (0, Fm.m)((0, vG.e)()) : "replayExportVideo" === kk && gk()
          };
        let qk = !1;
        return {
          states: ek,
          events: Xk,
          commands: lk,
          lookups: {
            replayCamera() {
              var mk, Gk, Qk;
              return !0 !== (null === (mk = xk()) || void 0 === mk ? void 0 : mk.isOpen) ? null : null !== (Gk = null === (Qk = kk.cameraView) || void 0 === Qk ? void 0 : Qk.call(kk)) && void 0 !== Gk ? Gk : null
            },
            leaveGameReloadsPage() {
              var kk;
              return !0 === (null === (kk = xk()) || void 0 === kk ? void 0 : kk.inPlayback)
            }
          },
          feed: {
            viewerChanged: () => {
              var kk;
              const Gk = !0 === (null === (kk = xk()) || void 0 === kk ? void 0 : kk.inPlayback);
              Gk !== qk && (qk = Gk, jk.l.Ij("connectedGameChanged")), mk.fire()
            },
            recorderChanged: Qk.fire,
            keyDown: kk => {
              var mk;
              switch (kk) {
                case "recordGame":
                  return void lk.toggleRecording();
                case "recordClip":
                  return void((0, Im.d)() || lk.saveClip())
              }(0, TG.b)() || ("replayViewerOpen" !== kk ? kk.startsWith("replay") && ((0, Im.d)() || !0 === (null === (mk = xk()) || void 0 === mk ? void 0 : mk.inPlayback)) && pk(kk) : Uk("toggle"))
            }
          }
        }
      }({
        runtime: hk.k,
        cameraView: () => {
          var kk;
          const mk = null === (kk = (0, xk.i)()) || void 0 === kk ? void 0 : kk.renderFrame;
          if (!mk) return null;
          const [Gk, Qk, hk] = mk.cameraPosition, [ck, Hk, Jk] = mk.cameraDirection;
          return {
            position: [Gk, Qk, hk],
            direction: [ck, Hk, Jk]
          }
        },
        canvas: () => {
          var kk, mk, Gk;
          return null !== (kk = null === (mk = (Gk = (0, ck.O)()).canvas) || void 0 === mk ? void 0 : mk.call(Gk)) && void 0 !== kk ? kk : null
        },
        freecam: hk.h
      }),
      ih = {
        states: {
          ...pm,
          ...Pm.e,
          ...Lh.states,
          ...YG,
          ...km
        },
        events: {
          ...qm,
          ...Tk,
          ...Pm.c,
          ...Kk.d,
          ...kQ.g,
          ...Lh.events,
          ...OG,
          ...Ok.i
        },
        commands: {
          ...Yk,
          ...om,
          ...Sk,
          ...Pm.b,
          ...pG,
          ...sG,
          ...Ok.h,
          ...sm,
          ...Lh.commands,
          ...AG,
          ...mm,
          ...xQ,
          ...Lm
        },
        queries: {
          ...Pm.d,
          ...Ph
        },
        lookups: {
          ...Rm,
          ...Ak,
          ...kQ.h,
          ...Lh.lookups,
          ...Ek,
          ...iG,
          ...cQ,
          ...Gm
        }
      };

    function Ih() {
      (0, Hk.f)(Ik.t), (0, hk.m)(Lh.feed), (0, Kk.h)(), CG(), yG || (yG = !0, (0, Ik.p)(Nk.o, (kk => {
        const mk = (0, Vk.d)(Nk.o, kk);
        (0, Vk.b)(mk) && jk.l.Ij("showShopFromServer", {
          toggle: mk.Fk,
          fk: mk.fk
        }, !0)
      })), (0, Ik.p)(Ck.rc.OverShopInfo, (kk => {
        const mk = (0, Vk.h)(kk);
        (0, Vk.b)(mk) && jk.l.Ij("overShopInfo", mk.info, !0)
      })), (0, Ik.p)(Ck.rc.ShowShopTutorial, (() => {
        jk.l.Ij("showShopTutorial", null, !0)
      }))), NG || (NG = !0, (0, Ik.h)((() => {
        var kk;
        (0, KG.resetLeaveEvents)(), null === (kk = WG) || void 0 === kk || kk(), WG = (0, Ik.e)() ? (0, tG.onVisitSessionGameServerConnected)(Ik.e) : null, (0, Ik.e)() || jk.l.aU()
      })), (0, Ik.p)(Ck.rc.SetCookie, (kk => {
        const mk = (0, Vk.h)(kk),
          Gk = (0, Fm.c)().gameNameWithVariation;
        (0, Vk.b)(mk) && "string" === typeof mk.key && null !== Gk && (0, bG.setCookie)(Gk, mk.key, mk.value)
      })), (0, Ik.p)(Ck.rc.LeaveValues, (kk => {
        const mk = (0, Vk.h)(kk);
        if ((0, Vk.b)(mk) && "string" === typeof mk.leaveEventType) {
          const {
            leaveEventType: kk,
            category: Gk,
            subCategory: Qk,
            value: hk
          } = mk;
          (0, KG.updateLeaveValue)({
            leaveEventType: kk,
            category: Gk,
            subCategory: Qk,
            value: hk
          })
        }
      })), (0, Ik.p)(Ck.rc.CustomAnalyticsEvent, (kk => {
        const mk = (0, Vk.h)(kk);
        if ((0, Vk.b)(mk) && "string" === typeof mk.cat1) {
          const {
            cat1: kk,
            cat2: Gk,
            cat3: Qk,
            value: hk
          } = mk;
          (0, KG.logCustomAnalyticsEvent)({
            cat1: kk,
            cat2: Gk,
            cat3: Qk,
            value: hk
          })
        }
      })), (0, Ik.p)(Ck.rc.ProgressionEvent, (kk => {
        const mk = (0, Vk.h)(kk);
        if ((0, Vk.b)(mk)) {
          const {
            type: kk,
            location1: Gk,
            location2: Qk,
            location3: hk,
            score: ck
          } = mk;
          (0, KG.logProgressionEvent)({
            type: kk,
            location1: Gk,
            location2: Qk,
            location3: hk,
            score: ck
          })
        }
      })), (0, Ik.p)(Ck.rc.ResourceEvent, (kk => {
        const mk = (0, Vk.h)(kk);
        if ((0, Vk.b)(mk)) {
          const {
            type: kk,
            resourceType: Gk,
            amount: Qk,
            category: hk,
            itemName: ck
          } = mk;
          (0, KG.logResourceEvent)({
            type: kk,
            resourceType: Gk,
            amount: Qk,
            category: hk,
            itemName: ck
          })
        }
      })), (0, Ik.p)(Ck.rc.LeaderboardResponse, (kk => {
        const mk = (0, Vk.h)(kk);
        if ((0, Vk.b)(mk)) {
          const {
            category: kk,
            timeframe: Gk,
            seeTop: Qk,
            data: hk
          } = mk;
          jk.l.Ij("leaderboardResponse", {
            category: kk,
            timeframe: Gk,
            seeTop: Qk,
            data: hk
          })
        }
      })), (0, Ik.p)(Nk.y, (kk => {
        const mk = (0, Vk.d)(Nk.y, kk);
        "string" === typeof mk && (0, BG.d)(kk.conn, mk)
      })), (0, Ik.p)(Nk.C, (kk => {
        const mk = (0, Vk.d)(Nk.C, kk);
        "string" === typeof mk && console.error(`[logErrorToConsole]: ${mk}`)
      }))), Fk(), (0, kQ.d)(), rm || (rm = !0, (0, Ik.p)(Nk.i, (kk => {
        const mk = (0, Vk.d)(Nk.i, kk);
        void 0 !== mk && (0, fm.k)(mk)
      }))), JG(), tm(), cm || (cm = !0, (0, ck.u)(xm)), Qk.gameBridge.attach(ih), Uh()
    }
  },
  41616: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => xk,
      g: () => Hk
    });
    var Qk = Gk(41619);
    let hk = null,
      ck = null;

    function xk() {
      return hk ??= Gk.e(85).then((() => Gk(44575))).catch((kk => {
        throw hk = null, kk
      })), hk
    }

    function Hk() {
      return ck ??= Promise.all([xk(), (0, Qk.e)()]).then((kk => {
        let [mk] = kk;
        return mk
      }), (kk => {
        throw ck = null, kk
      })), ck
    }
  },
  41477: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => hk
    });
    const Qk = {
      wait: function(kk) {
        return new Promise((mk => {
          setTimeout(mk, kk)
        }))
      },
      stallMs: 2e4
    };
    class hk {
      constructor(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Qk;
        this.url = kk, this.options = mk, this.timing = Gk, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = kk
      }
      ready() {
        if (null === this.fetched) {
          const kk = new AbortController;
          this.fetchAbort = kk, this.fetched = this.fetchWithRetries(kk.signal).then((mk => (this.fetchAbort === kk && (this.fetchAbort = null), mk)))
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
      async fetchWithRetries(kk) {
        for (let mk = 0;; mk++) {
          const Gk = new URL(this.url);
          if (mk > 0 && Gk.searchParams.set("cache-bust", `${Date.now()}-${mk}`), await this.fetchWhole(Gk, kk)) return this.scriptUrl = Gk, !0;
          if (mk >= 3 || kk.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** mk), kk.aborted) return !1
        }
      }
      async fetchWhole(kk, mk) {
        const Gk = new AbortController;
        let Qk;
        const hk = () => {
            clearTimeout(Qk), Qk = setTimeout((() => {
              Gk.abort()
            }), this.timing.stallMs)
          },
          ck = () => {
            Gk.abort()
          };
        mk.addEventListener("abort", ck, {
          once: !0
        }), hk();
        try {
          var xk;
          const mk = await fetch(kk, {
            signal: Gk.signal
          });
          if (!mk.ok) return !1;
          const Qk = null === (xk = mk.body) || void 0 === xk ? void 0 : xk.getReader();
          if (!Qk) return !1;
          for (;;) {
            const {
              done: kk
            } = await Qk.read();
            if (kk) return !0;
            hk()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(Qk), mk.removeEventListener("abort", ck)
        }
      }
    }
  },
  9745: (kk, mk, Gk) => {
    function Qk(kk) {
      let mk = ck[kk];
      const Gk = kk.split(" ");
      if (Gk.splice(Gk.length - 2, 2), Gk.length > 0) {
        const kk = Gk.join(" "),
          Qk = hk[kk];
        Qk && (mk = Qk)
      }
      return mk
    }
    Gk.d(mk, {
      b: () => ck,
      f: () => Qk
    });
    const hk = {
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
      ck = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  42502: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => xk,
      e: () => hk,
      i: () => ck,
      k: () => Hk,
      l: () => Jk
    });
    var Qk = Gk(767);
    const hk = "Plugin|LobbyPromo|Offer",
      ck = "Plugin|LobbyPromo|Open",
      xk = "Plugin|LobbyPromo|Close",
      Hk = "lobbyPromoShown";

    function Jk(kk) {
      if (null === kk || "object" !== typeof kk) return null;
      const mk = kk.pack;
      return (0, Qk.G)(mk) ? {
        pack: mk
      } : null
    }
  },
  9903: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Qk
    });
    const Qk = {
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
  39155: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Qk,
      g: () => hk
    });
    const Qk = "bedwarsQuickBuy",
      hk = ["damage", "protection", "generator"]
  },
  7827: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Qk
    });
    const Qk = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);