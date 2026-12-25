export const id = 64;
export const ids = [64];
export const modules = {
  44369: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Yt,
      e: () => Nt,
      f: () => St
    });
    const kt = 6e3;

    function St(tt, rt) {
      return [Math.floor(tt[0] / rt) * rt, Math.floor(tt[1] / rt) * rt, Math.floor(tt[2] / rt) * rt]
    }

    function Nt(tt) {
      const rt = (null !== tt && void 0 !== tt ? tt : "").match(/-?\d+(?:\.\d+)?/g);
      return rt && rt.length >= 3 ? [Number(rt[0]), Number(rt[1]), Number(rt[2])] : null
    }

    function gt(tt, rt) {
      return tt === rt ? String(tt) : `${tt}-${rt}`
    }

    function Lt(tt, rt, Bt, kt) {
      const St = [];
      let Nt = new Map;
      for (let gt = tt[2]; gt < tt[2] + rt; gt++) {
        const Lt = new Map;
        let Yt = tt[0];
        for (; Yt < tt[0] + rt;) {
          const St = kt(Yt, Bt, gt);
          let Dt = Yt;
          for (; Dt + 1 < tt[0] + rt && kt(Dt + 1, Bt, gt) === St;) Dt++;
          if (null !== St) {
            const tt = `${Yt} ${Dt} ${St}`,
              rt = Nt.get(tt);
            rt ? (rt.z1 = gt, Nt.delete(tt), Lt.set(tt, rt)) : Lt.set(tt, {
              x0: Yt,
              x1: Dt,
              z0: gt,
              z1: gt,
              name: St
            })
          }
          Yt = Dt + 1
        }
        St.push(...Nt.values()), Nt = Lt
      }
      return St.push(...Nt.values()), St.sort(((tt, rt) => tt.z0 - rt.z0 || tt.x0 - rt.x0)).map((tt => `x${gt(tt.x0,tt.x1)} z${gt(tt.z0,tt.z1)} ${tt.name}`))
    }

    function Yt(tt, rt, Bt, St) {
      let Nt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : kt;
      const Yt = [tt[0] + rt - 1, tt[1] + rt - 1, tt[2] + rt - 1],
        Dt = null !== St && St.every(((rt, Bt) => Math.floor(rt) >= tt[Bt] && Math.floor(rt) <= Yt[Bt])),
        dt = [`The chunk from ${tt.join(" ")} to ${Yt.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
      null !== St && dt.push(`The player's feet are at ${St.map(Math.floor).join(" ")}, ${Dt?"in this chunk":"outside this chunk"}.`);
      const xt = [];
      for (let kt = tt[1]; kt <= Yt[1]; kt++) {
        const St = Lt(tt, rt, kt, Bt).join("; "),
          Nt = xt[xt.length - 1];
        (null === Nt || void 0 === Nt ? void 0 : Nt.boxes) === St ? Nt.to = kt : xt.push({
          from: kt,
          to: kt,
          boxes: St
        })
      }
      const nt = xt.filter((tt => "" !== tt.boxes));
      0 === nt.length && dt.push("It is all air.");
      let Ut = dt.join("\n").length;
      for (const kt of nt) {
        const tt = `y${gt(kt.from,kt.to)}: ${kt.boxes}`;
        if (Ut += tt.length + 1, Ut > Nt) {
          dt.push(`Cut short: the layers from y${kt.from} up aren't shown, as there are too many blocks.`);
          break
        }
        dt.push(tt)
      }
      return dt.join("\n")
    }
  },
  13192: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => St
    });
    var kt = Bt(13);

    function St() {
      return !kt.e.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  42726: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => gt,
      d: () => Nt,
      e: () => St
    });
    const kt = [.25, .5, 1, 2, 4, 8, 16];

    function St(tt, rt) {
      const Bt = kt;
      let St = Bt.indexOf(tt);
      return -1 === St && (St = Bt.findIndex((rt => rt >= tt)), -1 === St && (St = Bt.length - 1)), "up" === rt ? Bt[Math.min(St + 1, Bt.length - 1)] : Bt[Math.max(St - 1, 0)]
    }

    function Nt(tt) {
      return tt <= kt[0]
    }

    function gt(tt) {
      return tt >= kt[kt.length - 1]
    }
  },
  13083: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Lt,
      f: () => Nt,
      h: () => gt,
      i: () => Yt
    });
    var kt = Bt(2600);

    function St() {
      var tt, rt;
      return null !== (tt = null === (rt = kt.c.get("_spectatorHud")) || void 0 === rt ? void 0 : rt.watchingId) && void 0 !== tt ? tt : null
    }

    function Nt() {
      return null !== St()
    }

    function gt(tt) {
      return function() {
        Nt() || tt(...arguments)
      }
    }

    function Lt(tt, rt) {
      if (null === tt || void 0 === tt) return !1;
      const Bt = St();
      return null === Bt ? rt(tt) : `${tt}` === `${Bt}`
    }

    function Yt(tt) {
      let rt = St();
      return kt.c.subscribe("_spectatorHud", (() => {
        const Bt = St();
        Bt !== rt && (rt = Bt, tt(Bt))
      }))
    }
  },
  41799: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Lt,
      d: () => gt
    });
    var kt = Bt(6444);
    let St = null,
      Nt = null;

    function gt() {
      return Nt ??= Bt.e(304).then((() => Bt(41632))).then((tt => {
        let {
          ITEM_SPRITES: rt,
          ITEM_SPRITES_WITHOUT_FILE: Bt,
          ITEM_FILES_WITHOUT_SPRITE: Nt
        } = tt;
        St = function(tt, rt, Bt) {
          const St = new Set,
            Nt = (0, kt.z)(rt);
          let gt = 0;
          for (const [kt, Lt] of tt.entries()) kt === Nt[gt] ? gt++ : St.add(Lt);
          if ("" !== Bt)
            for (const Lt of Bt.split(kt.t)) St.add(Lt);
          return St
        }(rt.split(kt.t), Bt, Nt)
      }), (tt => {
        throw Nt = null, tt
      })), Nt
    }

    function Lt(tt) {
      var rt, Bt;
      return null !== (rt = null === (Bt = St) || void 0 === Bt ? void 0 : Bt.has(tt)) && void 0 !== rt && rt
    }
  },
  8070: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Xt,
      i: () => ft
    });
    var kt = Bt(1730),
      St = Bt(19);
    var Nt = Bt(155);
    var gt = Bt(467);
    var Lt = Bt(4381),
      Yt = Bt(8079),
      Dt = Bt(8100),
      dt = Bt(7870);
    class xt {
      constructor(tt, rt, Bt, kt, St, Nt) {
        this.id = tt, this.type = rt, this.parameters = Bt, this.tearDownNotification = kt, this.onDonePromise = St, this.resolveRequest = Nt
      }
    }
    const nt = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class Ut {
      constructor(tt, rt, Bt, kt, St, Nt) {
        this.id = tt, this.type = rt, this.parameters = Bt, this.resolveRequest = kt, this.onDonePromise = St, this.tearDownNotification = Nt, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const gt = ft[rt];
        if (!gt) throw console.error(`No QTE implementation registered for type: ${rt}`), new Error(`No QTE implementation registered for type: ${rt}`);
        this.implementation = new gt(Bt, (tt => {
          this.isCompleted = !0, this.resolveRequest(tt)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = St.g.subscribe("QTEMouseState", (tt => {
          let {
            isDown: rt
          } = tt;
          this.isCompleted || this.implementation.handleMouseInput(rt)
        })), this.stopInputActions = (0, Dt.g)((tt => {
          this.isCompleted || !nt.has(tt.action) && !(0, Dt.f)(tt) || this.implementation.handleMouseInput(tt.down)
        })), this.tickSub = St.g.subscribe("noaTick", (tt => {
          if (this.isCompleted) return;
          const rt = tt / 1e3;
          this.implementation.handleTick(rt)
        })), this.stopShellTicks = (0, Yt.u)((() => {
          this.isCompleted || this.implementation.handleTick(Lt.n / 1e3)
        }))
      }
      cleanup() {
        var tt, rt;
        this.mouseSub && (St.g.unsubscribe(this.mouseSub), this.mouseSub = null), null === (tt = this.stopInputActions) || void 0 === tt || tt.call(this), this.stopInputActions = null, null === (rt = this.stopShellTicks) || void 0 === rt || rt.call(this), this.stopShellTicks = null, this.tickSub && (St.g.unsubscribe(this.tickSub), this.tickSub = null)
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
    const Mt = new kt.c,
      it = new Map;
    let Wt = null;
    const ft = {
      progressBar: class {
        constructor(tt, rt, Bt) {
          var kt, St, Nt, gt;
          this.resolveRequest = rt, this.tearDownNotification = Bt, this.progress = 0, this.zN = void 0, this.lN = void 0, this.oN = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const Lt = tt;
          this.zN = null !== (kt = Lt.zN) && void 0 !== kt ? kt : .075, this.lN = null !== (St = Lt.lN) && void 0 !== St ? St : 1, this.progress = null !== (Nt = Lt.qN) && void 0 !== Nt ? Nt : 30, this.oN = null !== (gt = Lt.oN) && void 0 !== gt && gt, this.parameters = Lt
        }
        handleMouseInput(tt) {
          tt && !this.isCompleted && (this.clickCount++, this.progress += this.lN, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.zN, this.oN && this.progress <= 0) this.complete(!1);
            else if (this.progress <= 0) this.progress = 0;
          else if (this.progress >= 100) return void this.complete(!0)
        }
        complete(tt) {
          this.isCompleted = !0, this.resolveRequest(tt)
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
        constructor(tt, rt, Bt) {
          var kt;
          this.resolveRequest = rt, this.tearDownNotification = Bt, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = tt, this.timeWindowMs = null !== (kt = this.parameters.vN) && void 0 !== kt ? kt : 3e3, this.startTime = Date.now()
        }
        handleMouseInput(tt) {
          if (!tt || this.isCompleted) return;
          Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
        }
        handleTick() {
          if (this.isCompleted) return;
          Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
        }
        complete(tt) {
          this.isCompleted = !0, this.resolveRequest(tt)
        }
        getState() {
          const tt = Date.now() - this.startTime,
            rt = Math.max(0, this.timeWindowMs - tt);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: rt,
              vN: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(tt, rt, Bt) {
          var kt;
          this.resolveRequest = rt, this.tearDownNotification = Bt, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const St = tt;
          this.parameters = {
            ...St,
            tg: Nt.c.clamp(St.tg, .05, 1)
          }, this.progress = null !== (kt = St.qN) && void 0 !== kt ? kt : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        handleMouseInput(tt) {
          this.isMouseDown = tt
        }
        handleTick(tt) {
          this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(tt))
        }
        updateMover() {
          this.ticksUntilDirectionChange--, (this.ticksUntilDirectionChange <= 0 || Math.abs(this.moverPosition - this.moverTarget) < .02) && this.pickNewMoverTarget();
          const tt = Math.sign(this.moverTarget - this.moverPosition);
          this.moverPosition += tt * this.parameters.rg * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const tt = Nt.c.clamp(1 - .7 * this.parameters.Bg, 0, 1.4);
          return Math.floor(60 * tt + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.kg : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = Nt.c.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const tt = this.parameters.tg / 2,
            rt = tt,
            Bt = 1 - tt;
          this.catchZonePosition <= rt ? (this.catchZonePosition = rt, this.catchZoneVelocity = 0) : this.catchZonePosition >= Bt && (this.catchZonePosition = Bt, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const tt = this.parameters.tg / 2;
          return this.moverPosition >= this.catchZonePosition - tt && this.moverPosition <= this.catchZonePosition + tt
        }
        updateProgress(tt) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.Sg * tt : this.progress -= this.parameters.Ng * tt, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.oN && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
        }
        complete(tt) {
          this.isCompleted = !0, this.resolveRequest(tt)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              catchZonePosition: this.catchZonePosition,
              tg: this.parameters.tg,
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
        constructor(tt, rt, Bt) {
          var kt, St, gt, Lt, Yt;
          this.resolveRequest = rt, this.tearDownNotification = Bt, this.startTime = void 0, this.speed = void 0, this.Lg = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const Dt = tt;
          this.parameters = {
            ...Dt,
            speed: null !== (kt = Dt.speed) && void 0 !== kt ? kt : .5,
            Lg: Nt.c.clamp(Dt.Lg, .05, 1),
            label: null !== (St = Dt.label) && void 0 !== St ? St : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (gt = Dt.icon) && void 0 !== gt ? gt : null,
            scale: null !== (Lt = Dt.scale) && void 0 !== Lt ? Lt : 1,
            rotation: null !== (Yt = Dt.rotation) && void 0 !== Yt ? Yt : 0
          }, this.speed = this.parameters.speed, this.Lg = this.parameters.Lg, this.startTime = Date.now()
        }
        handleMouseInput(tt) {
          if (tt) {
            this.updateMarkerPosition();
            const tt = Math.abs(this.markerPosition - .5) <= this.Lg / 2;
            this.complete(tt)
          }
        }
        handleTick() {
          this.isCompleted || this.updateMarkerPosition()
        }
        updateMarkerPosition() {
          const tt = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
          this.markerPosition = tt <= .5 ? 2 * tt : 2 - 2 * tt
        }
        complete(tt) {
          this.isCompleted = !0, this.resolveRequest(tt)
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
        constructor(tt, rt, Bt) {
          this.resolveRequest = rt, this.tearDownNotification = Bt, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = tt, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(tt) {
          if (!tt || this.isCompleted) return;
          const rt = this.getOuterCircleProgress();
          if (rt <= this.parameters.xg && rt >= -this.parameters.xg) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.Dg) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, gt.D)(this.parameters.ng) && this.misses > this.parameters.ng ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.xg && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.dg
        }
        complete(tt) {
          this.isCompleted = !0, this.resolveRequest(tt)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              outerCircleProgress: this.getOuterCircleProgress(),
              successes: this.successes,
              Dg: this.parameters.Dg,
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

    function Kt() {
      (0, dt.g)(Lt.r.Qte, Wt ? Lt.r.Qte : 0), Wt ? St.g.Fx("qteStateUpdated", Wt.getState()) : St.g.Fx("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class Zt {
      constructor(tt, rt) {
        this.resultPromise = tt, this.tearDownQTE = rt
      }
      static create(tt, rt, Bt) {
        const kt = Promise.race([tt, rt]);
        return new Zt(kt, Bt)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class Xt {
      static queueQTE(tt, rt, Bt) {
        let kt, St;
        const Nt = new Promise((tt => {
            kt = tt
          })),
          gt = new Promise((tt => {
            St = () => {
              tt("qteTornDown")
            }
          })),
          Lt = Promise.race([Nt, gt]).then((() => {})),
          Yt = new xt(tt, rt, Bt, St, Lt, kt);
        return it.set(tt, Yt), Mt.enqueue(Yt), Wt || this.processNextQTE(), Zt.create(Nt, gt, St)
      }
      static async processNextQTE() {
        if (Wt || Mt.isEmpty()) return void(Mt.isEmpty() && Wt && (Wt = null, Kt()));
        const tt = await Mt.dequeue();
        if (!it.has(tt.id)) return void await this.processNextQTE();
        it.delete(tt.id);
        const rt = new Ut(tt.id, tt.type, tt.parameters, tt.resolveRequest, tt.onDonePromise, tt.tearDownNotification);
        Wt = rt, Kt();
        try {
          await rt.waitUntilDone()
        } catch (Bt) {
          console.error("Error while waiting for QTE to resolve:", Bt.stack)
        }
        Wt === rt && (Wt.cleanup(), Wt = null, Kt()), await this.processNextQTE()
      }
      static cancelQTE(tt) {
        if (Wt && Wt.id === tt) return Wt.tearDown(), Wt = null, Kt(), void this.processNextQTE();
        const rt = it.get(tt);
        rt && (it.delete(tt), rt.tearDownNotification())
      }
      static getCurrentState() {
        return Wt ? Wt.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        Wt && (Wt.tearDown(), Wt = null), it.forEach(((tt, rt) => {
          this.cancelQTE(rt)
        })), Mt.emptyQueue(), it.clear(), Kt()
      }
    }
  },
  13519: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Nt
    });
    let kt = null,
      St = null;

    function Nt() {
      return kt ??= Promise.all([Bt.e(307), Bt.e(1)]).then((() => Bt(44480))).then((tt => (St = tt, tt)), (tt => {
        throw kt = null, tt
      })), kt
    }
  },
  13071: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => St
    });
    var kt = Bt(1512);

    function St(tt, rt) {
      var Bt, St;
      try {
        const Bt = (0, kt.c)();
        if ("function" === typeof Bt) {
          const kt = new Bt(tt, rt);
          if (kt.type === tt) return kt
        }
      } catch {}
      const Nt = document.createEvent("Event");
      return Nt.initEvent(tt, null !== (Bt = null === rt || void 0 === rt ? void 0 : rt.bubbles) && void 0 !== Bt && Bt, null !== (St = null === rt || void 0 === rt ? void 0 : rt.cancelable) && void 0 !== St && St), Nt
    }
  },
  44347: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      attachPlayGameSources: () => aS,
      playGameSources: () => pS
    });
    var kt = Bt(2571),
      St = Bt(42907),
      Nt = Bt(8079),
      gt = Bt(41968),
      Lt = Bt(44326),
      Yt = Bt(4429),
      Dt = Bt(2600);

    function dt(tt) {
      return (0, Yt.e)(Dt.c.get("_spectatorHud"), tt, Dt.c.get(tt))
    }
    var xt = Bt(19),
      nt = Bt(2610);
    const Ut = (0, nt.n)((function() {
        var tt, rt, Bt, kt;
        return {
          health: null !== (tt = dt("_health")) && void 0 !== tt ? tt : null,
          maxHealth: null !== (rt = dt("_totalMaxHealth")) && void 0 !== rt ? rt : null,
          shield: null !== (Bt = dt("_shield")) && void 0 !== Bt ? Bt : null,
          maxShield: null !== (kt = dt("maxShield")) && void 0 !== kt ? kt : null
        }
      }), [], (0, nt.k)("_health", "_totalMaxHealth", "_shield", "maxShield", "_spectatorHud")),
      Mt = [{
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

    function it(tt, rt) {
      return Mt[(tt ? 2 : 0) + (rt ? 1 : 0)]
    }
    const Wt = (0, nt.n)((function() {
      var tt;
      return null !== (tt = dt("_aura")) && void 0 !== tt ? tt : null
    }), [], (0, nt.k)("_aura", "_spectatorHud"));
    const ft = (0, nt.e)("chatRemoved");
    class Kt {
      constructor() {
        this.shown = null, this.needed = null, this.neededSince = 0
      }
      update(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const Bt = this.shown;
        return tt !== this.needed && (this.needed = tt, this.neededSince = rt, null === tt && (this.shown = null)), this.shown !== this.needed && rt - this.neededSince > 200 && (this.shown = this.needed), this.shown !== Bt
      }
    }

    function Zt(tt) {
      return [{
        translationKey: `touchKeys:${tt}`
      }]
    }
    const Xt = {
      open: Zt("open"),
      close: Zt("close"),
      milk: Zt("milk"),
      shear: Zt("shear"),
      tame: Zt("tame"),
      feed: Zt("feed"),
      ride: Zt("ride")
    };
    var Qt = Bt(8095),
      wt = Bt(8087),
      ht = Bt(44007),
      Ot = Bt(44031),
      jt = Bt(44349),
      Pt = Bt(44019);
    (0, Pt.h)(Qt.Pc.Chat, (tt => {
      if (tt.payloadKind !== wt.oc.Msgpack) return;
      const rt = function(tt) {
        if (null === tt || "object" !== typeof tt || !("content" in tt)) return null;
        const {
          chatMsgId: rt,
          worldCodeLineId: Bt,
          content: kt,
          chatterEId: St,
          chatterObjectsToReplay: Nt,
          worldCodeOutput: gt
        } = tt;
        return {
          serverChatMsgId: null !== rt && void 0 !== rt ? rt : void 0,
          worldCodeLineId: null !== Bt && void 0 !== Bt ? Bt : void 0,
          content: kt,
          chatterEId: void 0 === St || null === St ? void 0 : String(St),
          chatterObjectsToReplay: Nt,
          worldCodeOutput: null !== gt && void 0 !== gt ? gt : void 0
        }
      }((0, ht.c)(tt.payload));
      null !== rt && xt.g.Fx("chat", rt, !0)
    })), (0, Pt.h)(Qt.Pc.ChatRemoved, (tt => {
      if (tt.payloadKind === wt.oc.Msgpack) {
        const {
          chatMsgId: rt
        } = (0, ht.c)(tt.payload);
        xt.g.Fx("chatRemoved", rt, !0)
      }
    }));
    const ct = {
      chatReceived: (bt = function(tt) {
        var rt, Bt, kt;
        return {
          id: tt,
          name: null !== (rt = jt.g.getName(tt)) && void 0 !== rt ? rt : null,
          local: (0, Ot.e)() === tt,
          profileEffect: null !== (Bt = null === (kt = (0, jt.j)(tt)) || void 0 === kt ? void 0 : kt.profileEffect) && void 0 !== Bt ? Bt : null
        }
      }, {
        watch: tt => (0, xt.j)("chat", (rt => {
          let {
            serverChatMsgId: Bt,
            worldCodeLineId: kt,
            content: St,
            chatterEId: Nt,
            chatterObjectsToReplay: gt,
            worldCodeOutput: Lt
          } = rt;
          null !== Lt && void 0 !== Lt && Lt.consoleOnly || tt({
            serverChatMsgId: null !== Bt && void 0 !== Bt ? Bt : null,
            worldCodeLineId: null !== kt && void 0 !== kt ? kt : null,
            content: St,
            author: Nt ? bt(Nt) : null,
            hiddenFromReplay: !0 === gt
          })
        }))
      }),
      chatRemoved: ft
    };
    var bt;
    const mt = {
      sendChatMessage(tt) {
        var rt, Bt;
        let {
          Lx: kt,
          channelName: St
        } = tt;
        return null !== (rt = null === (Bt = (0, gt.l)()) || void 0 === Bt ? void 0 : Bt.clientApi.sendChat(kt, St)) && void 0 !== rt && rt
      }
    };
    var yt = Bt(931),
      Ft = Bt(43977),
      pt = Bt(2525);
    const st = [0, 0, 0],
      Ct = {
        codeBlockClickable(tt) {
          var rt;
          const Bt = (0, gt.l)();
          if (null === Bt || void 0 === Bt || !Bt.isSessionLive) return !1;
          const kt = Bt.api;
          if (0 !== (Ft.u.playerFlags(kt.apiView, 0) & Ft.Hd.Crouching)) return !1;
          const St = kt.queries.directorEntity(kt.localId) >= Ft.sb.BYTES ? kt.memoryData(kt.scratch(), Ft.sb.BYTES, 8, "the local player's DirectorEntity") : null;
          if (null === St) return !1;
          for (let Nt = 0; Nt < 3; Nt++) st[Nt] = Ft.sb.feet(St, 0, Nt);
          return st[1] += Ft.sb.eyeHeight(St, 0),
            function(tt, rt, Bt) {
              return (0, pt.l)(tt, rt) < Bt
            }(st, tt, null !== (rt = Dt.c.get("blockReach")) && void 0 !== rt ? rt : yt.h.YM)
        }
      },
      Vt = {
        clickCodeBlock(tt) {
          var rt;
          null === (rt = (0, gt.l)()) || void 0 === rt || rt.clickCodeBlock(tt)
        }
      };
    var Tt = Bt(43988),
      ut = Bt(44352),
      Jt = Bt(153);
    const At = ["description", "label"];
    var qt = Bt(8070),
      zt = Bt(44e3),
      lt = Bt(43985),
      ot = Bt(44005);

    function et(tt) {
      if (null === tt) return null;
      const rt = [];
      for (const Bt of tt) {
        const tt = Object.keys(Bt)[0];
        if ("ck" === tt) {
          const {
            str: tt,
            style: kt,
            clickableUrl: St
          } = Bt.ck, Nt = Object.keys(tt)[0], gt = tt[Nt];
          "string" !== Nt && "styledEntityName" !== Nt && "styledTranslatedText" !== Nt || rt.push({
            str: gt,
            style: kt,
            clickableUrl: St
          })
        } else rt.push(Bt[tt])
      }
      return rt
    }
    const Ht = {
      screenPos(tt) {
        var rt, Bt;
        return null !== (rt = null === (Bt = (0, gt.l)()) || void 0 === Bt ? void 0 : Bt.renderFrame.projectWorldPosToScreenPos(tt)) && void 0 !== rt ? rt : {
          x: 0,
          y: 0
        }
      }
    };
    let vt = !1;

    function It() {
      vt || (vt = !0, (0, Pt.h)(Qt.Pc.ProgressBarUpdate, (tt => {
        const rt = (0, ot.f)(tt);
        (0, ot.c)(rt) && xt.g.Fx("progressBarUpdate", rt, !0)
      })), (0, Pt.h)(zt.A, (tt => {
        const rt = (0, ot.e)(zt.A, tt);
        rt && xt.g.Fx("middleScreenBarInitiate", {
          duration: rt.QS,
          wS: rt.wS,
          horizBarRemOffset: rt.hS
        }, !0)
      })), (0, Pt.h)(Qt.Pc.RemoveMiddleScreenBar, (() => {
        xt.g.Fx("middleScreenBarRemove")
      })), (0, Pt.h)(zt.fb, (tt => {
        const rt = (0, ot.e)(zt.fb, tt);
        if (rt) {
          var Bt;
          const tt = rt.Rr ? null === (Bt = (0, gt.l)()) || void 0 === Bt ? void 0 : Bt.renderFrame.projectDirectionToScreenPos(rt.Rr) : void 0;
          xt.g.Fx("sendHitmarker", {
            mS: rt.mS,
            screenPos: tt
          }, !0)
        }
      })), (0, Pt.h)(zt.nb, (tt => {
        const rt = (0, ot.e)(zt.nb, tt);
        if (rt) {
          const {
            id: tt,
            position: Bt,
            style: kt,
            Pk: St,
            yk: Nt
          } = rt;
          xt.g.Fx("setDirectionArrow", {
            id: tt,
            position: Bt,
            style: kt,
            text: et(St),
            yk: Nt
          }, !0)
        }
      })), (0, Pt.h)(zt.i, (tt => {
        const rt = (0, ot.e)(zt.i, tt);
        rt && xt.g.Fx("clearDirectionArrow", {
          id: rt.id
        }, !0)
      })), (0, Pt.h)(zt.s, (tt => {
        const rt = (0, ot.e)(zt.s, tt);
        rt && xt.g.Fx("flyingMiddleMessage", {
          content: et(rt.aS),
          sS: rt.sS,
          CS: rt.CS
        }, !0)
      })), (0, Pt.h)(Qt.Pc.WorldVariation, (tt => {
        const rt = (0, ot.f)(tt);
        if ("string" === typeof rt) {
          const tt = rt === Jt.f ? null : {
            message: `Currently loaded as variation: ${rt}`,
            type: "Warning"
          };
          xt.g.Fx("showPermanentBottomMessage", tt, !0)
        }
      })), (0, Pt.h)(zt.L, (tt => {
        const rt = (0, ot.e)(zt.L, tt);
        rt && function(tt, rt) {
          const {
            type: Bt,
            params: kt
          } = function(tt) {
            const rt = tt.type;
            return {
              type: rt,
              params: tt[rt]
            }
          }(rt), St = {
            ...kt
          };
          for (const Nt of At) St[Nt] && (St[Nt] = et(St[Nt]));
          qt.e.queueQTE(tt, Bt, St).getResult().then((rt => {
            var Bt;
            "boolean" === typeof rt && (null === (Bt = (0, gt.l)()) || void 0 === Bt || Bt.send(lt.e.QteResponse, {
              qteId: tt,
              qteResponse: rt
            }))
          }))
        }(rt.id, rt.VN)
      })), (0, Pt.h)(zt.bb, (tt => {
        const rt = (0, ot.e)(zt.bb, tt);
        "number" === typeof rt && qt.e.cancelQTE(rt)
      })), (0, Pt.c)((() => {
        qt.e.reset()
      })), (0, Pt.e)((() => {
        qt.e.reset()
      })), (0, Pt.h)(Qt.Pc.EditItemCraftingRecipes, (tt => {
        const rt = (0, ot.f)(tt);
        (0, ot.c)(rt) && xt.g.Fx("craftingRecipesEdited", {
          itemName: rt.craftingRecipeItemName,
          recipesForItem: rt.recipesForItem
        })
      })), (0, Pt.h)(zt._, (tt => {
        const rt = (0, ot.e)(zt._, tt);
        rt && xt.g.Fx("craftingRecipesEdited", {
          itemName: rt.Ug,
          recipesForItem: []
        })
      })))
    }
    var Gt = Bt(13);
    const Rt = [{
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

    function Et(tt) {
      return Ft.u.playerFlags(tt.api.apiView, 0)
    }
    const tr = {
        freeCamera: (0, Ot.d)((tt => () => {
          const rt = tt.isSessionLive && 0 !== (Et(tt) & Ft.Hd.FreeCamMoves),
            Bt = tt.freeCameraAllowed() && null === Gt.e.get("scriptedCameraFacing");
          return Rt[(Bt ? 2 : 0) + (rt ? 1 : 0)]
        }), Rt[0], (tt => (0, Nt.r)(tt)))
      },
      rr = {
        setFreeCameraMovesFly: tt => {
          var rt;
          null === (rt = (0, gt.l)()) || void 0 === rt || rt.setFreeCameraMovesFly(tt)
        }
      },
      Br = {
        freeCameraPos: () => {
          const tt = (0, gt.l)();
          return null !== tt && void 0 !== tt && tt.isSessionLive && tt.renderFrame.hasView && 0 !== (Et(tt) & Ft.Hd.FreeCam) ? tt.renderFrame.cameraPosition : null
        }
      };
    var kr = Bt(2542);
    let Sr = !1,
      Nr = !1;

    function gr() {
      const tt = (0, gt.l)();
      if (null === tt || void 0 === tt || !tt.isSessionLive) return void(Sr = !1);
      const rt = 0 !== (Ft.u.playerFlags(tt.api.apiView, 0) & Ft.Hd.FreeCam);
      rt !== Sr && (Sr = rt, function(tt) {
        var rt, Bt;
        const kt = (0, kr.j)(null !== (rt = null === (Bt = kr.t.toggleFreeCam) || void 0 === Bt ? void 0 : Bt[0]) && void 0 !== rt ? rt : null);
        xt.g.Fx("showBottomMessage", {
          message: `Free Camera ${tt?"Enabled":"Disabled"}${kt?` - Press ${kt} to toggle`:""}`,
          timeoutLength: 2e3,
          type: "Warning"
        })
      }(rt))
    }
    var Lr = Bt(155),
      Yr = Bt(9991);
    var Dr = Bt(44356),
      dr = Bt(44027);
    const xr = {
      interactPrompt: null,
      blockText: null,
      neededTool: null
    };
    let nr = "off";

    function Ur(tt) {
      var rt;
      return null === tt ? null : {
        label: null !== (rt = (0, Dr.e)(tt, "interactionPrompt")) && void 0 !== rt ? rt : null
      }
    }
    const Mr = new Map([
      [Ft.wc.Open, {
        label: Xt.open
      }],
      [Ft.wc.Close, {
        label: Xt.close
      }],
      [Ft.wc.Milk, {
        label: Xt.milk
      }],
      [Ft.wc.Shear, {
        label: Xt.shear
      }],
      [Ft.wc.Tame, {
        label: Xt.tame
      }],
      [Ft.wc.Feed, {
        label: Xt.feed
      }],
      [Ft.wc.Ride, {
        label: Xt.ride
      }]
    ]);
    class ir {
      constructor() {
        this.target = xr, this.Id = Ft.cd, this.optionName = null, this.pickaxe = new Kt
      }
      read(tt) {
        var rt;
        const Bt = Ft.u.targetBlockId(tt.api.apiView, 0);
        Bt !== this.Id && (this.Id = Bt, this.optionName = Bt === Ft.cd ? null : `${tt.tables.getMetaInfo(Bt).rootName}CrosshairText`);
        const kt = null === this.optionName ? null : null !== (rt = tt.tables.getClientOption(this.optionName)) && void 0 !== rt ? rt : null;
        this.pickaxe.update(function(tt, rt) {
          var Bt, kt, St;
          if (0 === (Ft.u.playerFlags(tt.api.apiView, 0) & Ft.Hd.Breaking) || rt === Ft.cd || 0 === rt) return null;
          const {
            tables: Nt
          } = tt;
          if (!0 === Nt.getClientOption("creative")) return null;
          const gt = Nt.nameOfId(rt),
            Lt = null === (Bt = tt.items.held()) || void 0 === Bt ? void 0 : Bt.name,
            Yt = null !== (kt = Nt.getItemStat(gt, "harvestLevel")) && void 0 !== kt ? kt : 0;
          return (0, Lr.mc)({
            blockHarvestType: Nt.getDefaultItemStat(gt, "harvestType"),
            blockHarvestLevel: Nt.getDefaultItemStat(gt, "harvestLevel"),
            harvestLevel: Yt,
            heldToolType: void 0 === Lt ? void 0 : Nt.getDefaultItemStat(Lt, "harvests"),
            heldToolLevel: void 0 === Lt ? void 0 : Nt.getDefaultItemStat(Lt, "level")
          }) && null !== (St = Yr.h[Yt]) && void 0 !== St ? St : null
        }(tt, Bt)), tt.watchPromptPick(nr);
        const St = "touch" === nr ? function(tt) {
          var rt;
          const Bt = tt.interactLabel;
          return Bt === Ft.wc.Entity ? Ur(tt.promptEntity) : Bt === Ft.wc.TameWith ? {
            label: (kt = tt.tables.nameOfId(tt.interactIcon), [{
              translationKey: "touchKeys:tameWith"
            }, " ", {
              icon: kt
            }])
          } : null !== (rt = Mr.get(Bt)) && void 0 !== rt ? rt : null;
          var kt
        }(tt) : Ur(tt.promptEntity);
        return this.target = (0, nt.q)(this.target, {
          interactPrompt: St,
          blockText: kt,
          neededTool: this.pickaxe.shown
        }), this.target
      }
    }
    let Wr = null;
    const fr = {
        current: () => {
          var tt, rt;
          return null !== (tt = null === (rt = Wr) || void 0 === rt ? void 0 : rt.target) && void 0 !== tt ? tt : xr
        },
        watch: tt => {
          let rt = null;
          const Bt = (0, Ot.g)((Bt => {
            const kt = new ir;
            rt = kt, Wr = kt;
            let St = kt.read(Bt);
            tt(St);
            const gt = (0, Nt.u)((() => {
              const rt = kt.read(Bt);
              rt !== St && (St = rt, tt(rt))
            }));
            return () => {
              gt(), Bt.watchPromptPick("off")
            }
          }));
          return () => {
            Bt(), Wr === rt && (Wr = null)
          }
        }
      },
      Kr = new class {
        constructor() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          this.shown = 0, this.lastReadAt = 0, this.breakingSince = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY, this.settleMs = void 0, this.settleMs = tt
        }
        read(tt, rt, Bt) {
          const kt = Math.max(this.lastReadAt, this.lastBreakingAt + 200),
            St = Math.max(0, this.shown - Math.max(0, tt - kt) / 1500);
          if (rt) {
            tt - this.lastBreakingAt > 200 && (this.breakingSince = tt), this.lastBreakingAt = tt;
            const rt = Math.min(1, Math.max(0, Bt));
            this.shown = tt - this.breakingSince < this.settleMs ? Math.min(St, rt) : rt
          } else this.shown = St;
          return this.lastReadAt = tt, this.shown
        }
        reset() {
          this.shown = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY
        }
      }(100);
    const Zr = {
        health: Ut,
        aura: Wt,
        hotbar: dr.d.states.hotbar,
        heldItemAim: dr.d.states.heldItemAim,
        crouching: (0, Ot.d)((tt => function(tt) {
          const rt = () => 0 !== (Ft.u.playerFlags(tt.apiView, 0) & Ft.Hd.Crouching);
          return {
            current: rt,
            watch(tt) {
              let Bt = rt();
              return (0, Nt.r)((() => {
                const kt = rt();
                kt !== Bt && (Bt = kt, tt(kt))
              }))
            }
          }
        }(tt.api).current), !1, (tt => (0, Nt.r)(tt))),
        flight: (0, Ot.d)((tt => () => function(tt) {
          const rt = Ft.u.playerFlags(tt.apiView, 0);
          return it(0 !== (rt & Ft.Hd.CanFly), 0 !== (rt & Ft.Hd.Flying))
        }(tt.api)), it(!1, !1), (tt => (0, Nt.r)(tt))),
        gliderBoostFuel: (0, Ot.d)((tt => () => Ft.u.gliderBoostFuel(tt.api.apiView, 0)), 0, (tt => (0, Nt.r)(tt))),
        crosshairTarget: fr
      },
      Xr = {
        hotbarSlotRequested: dr.d.events.hotbarSlotRequested,
        hotbarScrolled: dr.d.events.hotbarScrolled,
        numberKeyPressed: dr.d.events.numberKeyPressed,
        shotDamageToShow: (Qr = tt => !0 === (0, Dr.e)(tt, "showDamageAmounts"), {
          watch: tt => (0, xt.j)("shotPlayer", (rt => {
            let {
              playerId: Bt,
              damage: kt,
              wasCrit: St,
              distance: Nt
            } = rt;
            Qr(Bt) && tt({
              damage: kt,
              wasCrit: St,
              distance: Nt
            })
          }))
        })
      };
    var Qr;
    const wr = {
        selectHotbarSlot: dr.d.commands.selectHotbarSlot,
        setCrosshairInteractPrompt: tt => {
          nr = tt
        }
      },
      hr = {
        momentumFrac: function() {
          var tt, rt, Bt;
          const kt = (0, gt.l)(),
            St = null === kt || void 0 === kt || null === (tt = kt.items.held()) || void 0 === tt || null === (rt = tt.attributes) || void 0 === rt || null === (Bt = rt.customAttributes) || void 0 === Bt ? void 0 : Bt.enchantments;
          if (null === kt || null === St || void 0 === St || !St.Momentum) return Kr.reset(), 0;
          const Nt = kt.api.apiView,
            Lt = 0 !== (Ft.u.playerFlags(Nt, 0) & Ft.Hd.Breaking);
          return Kr.read(performance.now(), Lt, Ft.u.momentumFrac(Nt, 0))
        }
      };
    var Or = Bt(43982);
    const jr = {
      lobbyManage(tt) {
        var rt;
        null === (rt = (0, gt.l)()) || void 0 === rt || rt.send(lt.e.LobbyManage, tt)
      }
    };
    var Pr = Bt(799),
      cr = Bt(42306),
      br = Bt(13192),
      mr = Bt(2127),
      yr = Bt(4381),
      Fr = Bt(8100);
    let pr = !1;

    function ar(tt) {
      pr = tt
    }

    function sr() {
      "inGame" !== Gt.e.get("gameState") || (0, mr.s)() || xt.g.Fx("ctrlCrouchWithoutFullscreen")
    }
    let Cr = !1;
    const Vr = {
        OpenEmoteWheel: () => {
          ar(!0), Cr = !0, queueMicrotask((() => {
            Cr && (Cr = !1, xt.g.Fx("requestEmoteWheelHoldOpen"))
          }))
        },
        ToggleFullCoordinateOverlay: () => {
          xt.g.Fx("toggleFullCoordinateOverlay")
        },
        KeyYPressed: () => {
          (0, cr.c)() || xt.g.Fx("YKeyPressed")
        },
        KeyXPressed: () => {
          (0, cr.c)() || xt.g.Fx("XKeyPressed")
        },
        CtrlCrouch: sr,
        "primary-fire": () => {
          xt.g.Fx("mouseState", {
            nd: Pr.d.DownFirePrimary,
            isDown: !0
          })
        },
        "alt-fire": () => {
          xt.g.Fx("mouseState", {
            nd: Pr.d.DownFireSecondary,
            isDown: !0
          })
        },
        TouchHold: () => {
          xt.g.Fx("mouseState", {
            nd: Pr.d.TouchDownLong,
            isDown: !0
          })
        }
      },
      Tr = {
        OpenEmoteWheel: () => {
          ar(!1), Cr ? (Cr = !1, (0, br.c)() || xt.g.Fx("requestEmoteWheelHoldOpen")) : xt.g.Fx("requestEmoteWheelHoldRelease")
        },
        CtrlCrouch: sr,
        "primary-fire": () => {
          xt.g.Fx("mouseState", {
            nd: Pr.d.UpFirePrimary,
            isDown: !1
          })
        },
        "alt-fire": () => {
          xt.g.Fx("mouseState", {
            nd: Pr.d.UpFireSecondary,
            isDown: !1
          })
        },
        TouchDig: () => {
          xt.g.Fx("mouseState", {
            nd: Pr.d.UpFirePrimary,
            isDown: !1
          })
        }
      };
    let ur = !1;

    function Jr() {
      ur || (ur = !0, (0, Fr.g)((tt => {
        if ((0, St.d)()) return;
        const rt = (0, Fr.f)(tt) ? "primary-fire" : tt.action;
        var Bt;
        if (tt.down) {
          if (0 === (tt.flags & yr.e.Synthetic)) {
            var kt;
            null === (kt = Vr[rt]) || void 0 === kt || kt.call(Vr)
          }
        } else null === (Bt = Tr[rt]) || void 0 === Bt || Bt.call(Tr)
      })))
    }
    var Ar = Bt(471),
      qr = Bt(1316),
      zr = Bt(112),
      lr = Bt(4468),
      or = Bt(31),
      er = Bt(44170),
      Hr = Bt(44358),
      vr = Bt(1759),
      Ir = Bt(4403);
    let Gr = !1;
    const Rr = {
      sendCodeCollab(tt) {
        var rt;
        null === (rt = (0, gt.l)()) || void 0 === rt || rt.send(lt.e.CodeCollab, (0, lt.q)(tt), (0, Ir.h)(tt))
      }
    };
    var Er = Bt(4481),
      tB = Bt(13071);
    let rB = null,
      BB = !1,
      kB = null;

    function SB() {
      return "inGame" === Gt.e.get("gameState") && !(0, cr.c)()
    }
    const NB = {
        OpenInventory: tt => {
          (0, mr.H)(tt, "inventory", (0, Or.n)())
        },
        OpenShop: tt => {
          rB && SB() && (0, mr.O)(tt, Ar.j.SHOP, !rB.shopIsEmpty(Dt.c.get("shopInfo")))
        },
        OpenLobbyLeaderboard: tt => {
          var rt, Bt;
          SB() && (0, mr.S)(tt, (0, Er.e)({
            lobbyLeaderboardInfo: Dt.c.get("lobbyLeaderboardInfo"),
            lobbyManage: Dt.c.get("lobbyManage")
          }), null !== (rt = null === (Bt = rB) || void 0 === Bt ? void 0 : Bt.getClientGameLeaderboardKey()) && void 0 !== rt ? rt : null)
        },
        OpenTasksAndLeaderboard: tt => {
          var rt;
          const Bt = null === (rt = rB) || void 0 === rt ? void 0 : rt.getClientGameMapKey();
          Bt ? (0, mr.W)(tt, !0, Bt) : (0, mr.H)(tt, "retentionFeatures", !(!Dt.c.get("_tasks") && !Dt.c.get("_availableLeaderboards")))
        },
        OpenInviteLink: lr.f,
        OpenCodeEditor: tt => {
          SB() && function(tt) {
            const rt = (0, gt.l)(),
              Bt = null !== rt && void 0 !== rt && rt.isSessionLive ? rt.api : null,
              kt = Bt ? Bt.wZ(Bt.localId) : null;
            (0, mr.X)(tt, null !== kt && (0, Ir.f)((0, vr.b)()), (() => {
              (0, Ir.l)(kt, "key")
            }))
          }(tt)
        },
        HideUi: () => {
          xt.g.Fx("showUi", !1)
        }
      },
      gB = {
        HideUi: () => {
          xt.g.Fx("showUi", !0)
        }
      };

    function LB() {
      BB || (BB = !0, Bt.e(229).then((() => Bt(65081))).then((tt => {
        rB = tt
      }), (tt => {
        console.error("[bloxd-wasm-client] the menu keys' checks did not load", tt)
      })), (0, er.F)((tt => {
        tt || !(0, er.k)() || (0, zr.isMobile)() || !or.i.getItem("disableFullscreen") || (0, mr.s)() || (qr.g.openEscMenu(), (0, Hr.g)())
      })), (0, Fr.g)((tt => {
        let {
          action: rt,
          down: Bt,
          press: kt
        } = tt;
        var Nt, gt;
        (0, St.d)() || (Bt ? null === (Nt = NB[rt]) || void 0 === Nt || Nt.call(NB, function(tt) {
          var rt;
          if (0 === tt || (null === (rt = kB) || void 0 === rt ? void 0 : rt.press) !== tt) {
            const rt = {
              press: tt,
              event: (0, tB.b)("inputAction")
            };
            kB = rt, queueMicrotask((() => {
              kB === rt && (kB = null)
            }))
          }
          return kB.event
        }(kt)) : null === (gt = gB[rt]) || void 0 === gt || gt.call(gB))
      })))
    }

    function YB(tt) {
      let {
        taskId: rt,
        progress: Bt
      } = tt;
      const kt = Dt.c.get("_tasks");
      null !== kt && void 0 !== kt && kt[rt] && Dt.c.apply({
        _tasks: {
          ...kt,
          [rt]: {
            ...kt[rt],
            progress: Bt
          }
        }
      })
    }
    xt.g.subscribe("clientTaskProgress", (tt => {
      YB(tt)
    }));
    var DB = Bt(778),
      dB = Bt(131),
      xB = Bt(1745),
      nB = Bt(1977),
      UB = Bt(42292);
    var MB = Bt(1781),
      iB = Bt(1518);
    const WB = new Map;

    function fB() {
      xt.g.Fx("clearUiRequests");
      for (const tt of WB.values()) tt.tearDownNotification();
      WB.clear()
    }
    const KB = {
      completeTask(tt) {
        var rt;
        null === (rt = (0, gt.l)()) || void 0 === rt || rt.send(lt.e.CompleteTask, (0, lt.r)(tt))
      },
      setServerCookie(tt) {
        var rt;
        let {
          key: Bt,
          value: kt
        } = tt;
        null === (rt = (0, gt.l)()) || void 0 === rt || rt.send(lt.e.GeneralCookieSet, (0, lt.z)({
          RY: Bt,
          EY: kt
        }))
      },
      achievementRequest(tt) {
        var rt;
        null === (rt = (0, gt.l)()) || void 0 === rt || rt.send(lt.e.AchievementRequest, (0, lt.g)(JSON.stringify(tt)))
      },
      answerUiRequest(tt) {
        var rt;
        let {
          id: Bt,
          accepted: kt
        } = tt;
        null === (rt = (0, gt.l)()) || void 0 === rt || rt.send(lt.e.UiRequestResp, (0, lt.eb)({
          hd: Bt,
          Od: kt,
          jd: 5
        }))
      },
      chooseRewardedAd(tt) {
        var rt;
        let {
          id: Bt,
          accepted: kt
        } = tt;
        null === (rt = (0, gt.l)()) || void 0 === rt || rt.send(lt.e.UiRequestResponded, (0, lt.ab)({
          id: Bt,
          accepted: kt
        }))
      },
      answerCreatorPurchase(tt) {
        var rt;
        null === (rt = (0, gt.l)()) || void 0 === rt || rt.send(lt.e.CreatorPurchaseAnswer, (0, lt.t)(tt))
      },
      requestLeaderboard(tt) {
        var rt;
        let {
          category: Bt,
          timeframe: kt,
          seeTop: St
        } = tt;
        null === (rt = (0, gt.l)()) || void 0 === rt || rt.send(lt.e.LeaderboardRequest, {
          category: Bt,
          timeframe: kt,
          seeTop: St
        })
      }
    };
    let ZB = !1;

    function XB() {
      ZB || (ZB = !0, (0, Pt.h)(zt.q, (tt => {
        const rt = (0, ot.e)(zt.q, tt);
        "string" === typeof rt && Promise.resolve().then((() => Bt(5375))).then((tt => {
          let {
            onCosmeticPackGranted: Bt
          } = tt;
          Bt(rt)
        }))
      })), (0, Pt.h)(zt.jb, (tt => {
        const rt = (0, ot.e)(zt.jb, tt);
        "number" === typeof rt && xt.g.Fx("serverUpdating", Date.now() + rt, !0)
      })), (0, Pt.h)(zt.K, (tt => {
        const rt = (0, ot.e)(zt.K, tt);
        if ((0, ot.c)(rt)) {
          const {
            Ot: tt,
            jt: Bt
          } = rt;
          ! function(tt) {
            let {
              Ot: rt,
              jt: Bt
            } = tt;
            const kt = null !== rt && void 0 !== rt ? rt : (0, vr.b)().gameNameWithVariation;
            (0, DB.y)(kt) && ((0, UB.k)(), (0, xB.nb)((() => {
              console.log("Received matchmaking order from game server to game", rt), (0, Gt.i)("inGameReplay"), (0, nB.navigatePreserveSearch)((0, dB.c)(kt, null !== Bt && void 0 !== Bt ? Bt : void 0))
            }), "video_start"))
          }({
            Ot: "string" === typeof tt ? tt : null,
            jt: "string" === typeof Bt ? Bt : null
          })
        }
      })), (0, Pt.h)(Qt.Pc.NewUiRequest, (tt => {
        const rt = (0, ot.f)(tt);
        (0, ot.c)(rt) && "number" === typeof rt.id && (0, ot.c)(rt.clientParameters) && function(tt, rt) {
          xt.g.Fx("newUiRequest", {
            id: tt,
            clientParameters: rt
          }, !0)
        }(rt.id, rt.clientParameters)
      })), (0, Pt.h)(zt.cb, (tt => {
        const rt = (0, ot.e)(zt.cb, tt);
        "number" === typeof rt && function(tt) {
          xt.g.Fx("removeUiRequest", tt, !0);
          const rt = WB.get(tt);
          rt && (rt.tearDownNotification(), WB.delete(tt))
        }(rt)
      })), (0, Pt.e)(fB), (0, Pt.h)(Qt.Pc.UiRequestPopup, (tt => {
        const rt = (0, ot.f)(tt);
        if ((0, ot.c)(rt) && "number" === typeof rt.id && ("string" === typeof rt.text || (0, ot.c)(rt.text) && "string" === typeof rt.text.translationKey)) {
          const tt = rt.id;
          ! function(tt, rt, Bt, St) {
            const Nt = "string" === typeof rt ? {
                translationKey: rt
              } : rt,
              gt = MB.NotificationProvider.showPromptPopup({
                title: Nt.translationKey,
                textOpts: {
                  title: (0, iB.i)(Nt.params, kt.gameBridge.latest("hiddenPlayerNames"))
                },
                confirmText: "general:yes",
                cancelText: "general:no",
                tone: Bt ? "destructive" : "default",
                unlockPointerKey: "uiRequestPopup"
              });
            WB.set(tt, gt), gt.getResult().then((rt => {
              WB.delete(tt), "notificationTornDown" !== rt && St(rt)
            }))
          }(tt, rt.text, !0 === rt.destructive, (rt => {
            KB.answerUiRequest({
              id: tt,
              accepted: rt
            })
          }))
        }
      })), (0, Pt.h)(Qt.Pc.TopRightHelper, (tt => {
        const rt = (0, ot.f)(tt);
        void 0 !== rt && xt.g.Fx("TopRightHelper", rt, !0)
      })), (0, Pt.h)(Qt.Pc.TaskProgress, (tt => {
        const rt = (0, ot.f)(tt);
        (0, ot.c)(rt) && "string" === typeof rt.taskId && "number" === typeof rt.progress && YB({
          taskId: rt.taskId,
          progress: rt.progress
        })
      })))
    }
    const QB = yt.h.NM / 2,
      wB = [QB, -QB, -QB, -QB, QB, QB, -QB, QB],
      hB = [0, 0, 0];

    function OB(tt, rt, Bt) {
      for (let kt = 0; kt < tt.length; kt += 2)
        if (tt[kt] === rt && tt[kt + 1] === Bt) return !0;
      return !1
    }
    const jB = {
      blocksStandingOn: function() {
        const tt = (0, gt.l)();
        if (null === tt) return [];
        const {
          api: rt,
          chunks: Bt,
          tables: kt
        } = tt;
        if (!rt.readPosition(rt.localId, hB)) return [];
        const [St, Nt, Lt] = hB, Yt = Math.ceil(Nt) - 1, Dt = [], dt = [];
        for (let gt = 0; gt < wB.length; gt += 2) {
          const tt = St + wB[gt],
            rt = Lt + wB[gt + 1];
          if (Number.isInteger(tt) || Number.isInteger(rt)) continue;
          const Nt = Math.floor(tt),
            xt = Math.floor(rt);
          if (OB(dt, Nt, xt)) continue;
          const nt = Bt.Id(Nt, Yt, xt);
          kt.isSolidBlockId(nt) && (dt.push(Nt, xt), Dt.push(kt.nameOfId(nt)))
        }
        return Dt
      },
      dropAhead: function() {
        const tt = (0, gt.l)();
        return null !== tt && 0 !== (Ft.u.playerFlags(tt.api.apiView, 0) & Ft.Hd.DropAhead)
      }
    };
    var PB = Bt(42726),
      cB = Bt(44124),
      bB = Bt(10473),
      mB = Bt(44037);
    const yB = new Set(["replayLoad", "replaySave", "replaySaveAs", "replayTimelineZoomIn", "replayTimelineZoomOut"]),
      FB = new Set(["replaySkipBack", "replaySkipForward", "replaySpeedUp", "replaySpeedDown", "replayRecordKeyframe"]);

    function pB() {
      const tt = new Set;
      return {
        add: rt => (tt.add(rt), () => {
          tt.delete(rt)
        }),
        fire() {
          for (const rt of tt) rt()
        }
      }
    }
    const aB = Object.freeze([]);

    function sB(tt, rt) {
      let Bt, {
        rereads: kt,
        followLocalId: St
      } = rt;
      const gt = () => (Bt = (0, nt.q)(Bt, tt()), Bt);
      return {
        current: gt,
        watch(tt) {
          const rt = (0, jt.d)((rt => {
            kt(rt) && tt(gt())
          }));
          if (!St) return rt;
          let Bt = (0, Ot.e)();
          const Lt = (0, Nt.u)((() => {
            const rt = (0, Ot.e)();
            rt !== Bt && (Bt = rt, tt(gt()))
          }));
          return () => {
            rt(), Lt()
          }
        }
      }
    }
    const CB = {
        players: sB((function() {
          const tt = jt.g.ids(),
            rt = {};
          for (const Nt of tt) {
            var Bt, kt, St;
            rt[Nt] = {
              name: null !== (Bt = jt.g.getName(Nt)) && void 0 !== Bt ? Bt : null,
              ranks: null !== (kt = jt.g.getSetting(Nt, "ranks")) && void 0 !== kt ? kt : aB,
              cosmetics: null !== (St = (0, jt.j)(Nt)) && void 0 !== St ? St : null
            }
          }
          return {
            ids: tt,
            byId: rt,
            localId: (0, Ot.e)()
          }
        }), {
          rereads: tt => "roster" !== tt.kind || tt.members || tt.settings.has("ranks"),
          followLocalId: !0
        }),
        lobbyLeaderboardRows: sB((function() {
          const tt = {};
          for (const St of jt.g.ids()) {
            var rt, Bt, kt;
            tt[St] = {
              colour: null !== (rt = jt.g.getSetting(St, "colorInLobbyLeaderboard")) && void 0 !== rt ? rt : null,
              values: null !== (Bt = jt.g.getSetting(St, "lobbyLeaderboardValues")) && void 0 !== Bt ? Bt : null,
              tags: null !== (kt = jt.g.getSetting(St, "lobbyLeaderboardTags")) && void 0 !== kt ? kt : null
            }
          }
          return tt
        }), {
          rereads: function(tt) {
            if ("roster" !== tt.kind) return "reset" === tt.kind;
            const {
              members: rt,
              settings: Bt
            } = tt;
            return rt || Bt.has("colorInLobbyLeaderboard") || Bt.has("lobbyLeaderboardValues") || Bt.has("lobbyLeaderboardTags")
          },
          followLocalId: !1
        })
      },
      VB = {
        cosmeticsUpdated: {
          watch: tt => (0, jt.d)((rt => {
            if ("cosmetics" !== rt.kind) return;
            const Bt = (0, Ot.e)();
            tt(rt.updates.map((tt => {
              let {
                nB: rt,
                UB: kt,
                iB: St
              } = tt;
              return {
                local: rt === Bt,
                UB: kt,
                iB: St
              }
            })))
          }))
        }
      };
    var TB = Bt(5939),
      uB = Bt(2320),
      JB = Bt(1187),
      AB = Bt(44232);
    let qB = !1,
      zB = null;
    var lB = Bt(39383),
      oB = Bt(42590);
    const eB = {
      setShopOpen(tt) {
        var rt;
        null === (rt = (0, gt.l)()) || void 0 === rt || rt.send(lt.e.ShopMenuChanged, (0, lt.X)(tt))
      },
      buyShopItem(tt) {
        var rt;
        let {
          categoryKey: Bt,
          itemKey: kt,
          userInput: St
        } = tt;
        null === (rt = (0, gt.l)()) || void 0 === rt || rt.send(lt.e.ItemBought, {
          categoryKey: Bt,
          itemKey: kt,
          shopVersion: Dt.c.get("_shopVersion"),
          userInput: St
        })
      },
      saveBedwarsQuickBuy(tt) {
        var rt;
        let {
          pins: Bt
        } = tt;
        null === (rt = (0, gt.l)()) || void 0 === rt || rt.clientApi.sendMessageToServer(lB.b, {
          bedwarsQuickBuyPins: Bt
        })
      },
      setLobbyPromoShown(tt) {
        var rt;
        null === (rt = (0, gt.l)()) || void 0 === rt || rt.clientApi.sendMessageToServer(oB.k, {
          shown: tt
        })
      }
    };
    let HB = !1;
    var vB = Bt(7870);
    const IB = yr.r.LookFrozen | yr.r.ClicksSuppressed;

    function GB(tt, rt) {
      var Bt;
      null !== (Bt = (0, gt.l)()) && void 0 !== Bt && Bt.send(tt, rt) || console.warn(`[bloxd-wasm-client] message ${tt} not sent: no live game or the core's command ring is full`)
    }(0, Pt.h)(zt.qb, (tt => {
      const rt = (0, ot.e)(zt.qb, tt);
      void 0 !== rt && xt.g.Fx("setDiscordReportKey", rt)
    }));
    const RB = {
      ignorePlayer(tt) {
        GB(lt.e.IgnoreUser, (0, lt.C)({
          kD: tt
        }))
      },
      reportPlayer(tt) {
        let {
          playerId: rt,
          chatMsgId: Bt,
          contextChatMsgIds: kt,
          policy: St,
          details: Nt
        } = tt;
        GB(lt.e.UserReport, (0, lt.sb)({
          Rd: rt,
          Ed: Bt,
          policy: St,
          dD: Nt,
          Bx: kt
        }))
      },
      reportWorldCodeChat(tt) {
        let {
          chatMsgId: rt,
          policy: Bt,
          details: kt
        } = tt;
        GB(lt.e.UserReport, (0, lt.sb)({
          Rd: "",
          Ed: rt,
          policy: Bt,
          dD: kt,
          Bx: []
        }))
      },
      requestDiscordReportKey(tt) {
        GB(lt.e.ReqDiscordReportKey, (0, lt.Q)(tt))
      },
      reportLobbyOrGame(tt) {
        let {
          target: rt,
          policy: Bt,
          details: kt
        } = tt;
        "customGame" === rt ? GB(lt.e.CustomGameReport, (0, lt.u)({
          policy: Bt,
          dD: kt
        })) : GB(lt.e.LobbyReport, (0, lt.E)({
          policy: Bt,
          dD: kt
        }))
      },
      updateMyCosmetic(tt) {
        GB(lt.e.UpdateMyCosmetic, (0, lt.ob)(tt))
      },
      holdEmoteWheel(tt) {
        !tt || pr ? (0, vB.g)(IB, tt ? IB : 0) : xt.g.Fx("requestEmoteWheelHoldRelease")
      }
    };
    var EB = Bt(44360),
      tk = Bt(9997);
    const rk = [0, 0, 0],
      Bk = [0, 0, 0],
      kk = [0, 0, 0],
      Sk = {
        blockAtViewPoint(tt) {
          let {
            x: rt,
            y: Bt
          } = tt;
          const kt = (0, gt.l)();
          if (null === kt || void 0 === kt || !kt.renderFrame.hasView) return null;
          const {
            renderFrame: St,
            clientApi: Nt,
            api: Lt
          } = kt;
          let Yt = 0;
          return function(tt, rt, Bt, kt, St, Nt) {
            const gt = [Math.floor(rt[0]), Math.floor(rt[1]), Math.floor(rt[2])],
              Lt = [0, 0, 0],
              Yt = [1 / 0, 1 / 0, 1 / 0],
              Dt = [1 / 0, 1 / 0, 1 / 0];
            for (let nt = 0; nt < 3; nt++) Lt[nt] = Math.sign(Bt[nt]), 0 !== Lt[nt] && (Dt[nt] = Math.abs(1 / Bt[nt]), Yt[nt] = (gt[nt] + (Lt[nt] > 0 ? 1 : 0) - rt[nt]) / Bt[nt]);
            let dt = 0,
              xt = Math.abs(Bt[0]) > Math.abs(Bt[1]) ? 0 : 1;
            for (Math.abs(Bt[2]) > Math.abs(Bt[xt]) && (xt = 2); dt <= kt;) {
              if (tt(gt[0], gt[1], gt[2])) return St[0] = gt[0], St[1] = gt[1], St[2] = gt[2], Nt[0] = 0, Nt[1] = 0, Nt[2] = 0, Nt[xt] = -Lt[xt], !0;
              xt = Yt[0] < Yt[1] ? 0 : 1, Yt[2] < Yt[xt] && (xt = 2), dt = Yt[xt], gt[xt] += Lt[xt], Yt[xt] += Dt[xt]
            }
            return !1
          }(((tt, rt, Bt) => (Yt = Nt.getBlockId(tt, rt, Bt), 0 !== Yt)), St.cameraPosition, function(tt, rt, Bt, kt) {
            const St = 2 * rt - 1,
              Nt = 1 - 2 * Bt,
              gt = tt(0) - St * tt(3),
              Lt = tt(4) - St * tt(7),
              Yt = tt(8) - St * tt(11),
              Dt = tt(1) - Nt * tt(3),
              dt = tt(5) - Nt * tt(7),
              xt = tt(9) - Nt * tt(11);
            kt[0] = Lt * xt - Yt * dt, kt[1] = Yt * Dt - gt * xt, kt[2] = gt * dt - Lt * Dt;
            const nt = kt[0] * tt(3) + kt[1] * tt(7) + kt[2] * tt(11) < 0 ? -1 : 1,
              Ut = Math.hypot(kt[0], kt[1], kt[2]) * nt;
            return kt[0] /= Ut, kt[1] /= Ut, kt[2] /= Ut, kt
          }((tt => Ft.u.viewProj(Lt.apiView, 0, tt)), rt, Bt, rk), 128, Bk, kk) ? {
            pos: [Bk[0], Bk[1], Bk[2]],
            normal: [kk[0], kk[1], kk[2]],
            name: (0, tk.h)(Yt)
          } : null
        }
      },
      Nk = {
        setBlockHighlight(tt) {
          var rt;
          null === (rt = (0, gt.l)()) || void 0 === rt || rt.setBlockHighlight(tt)
        }
      };
    var gk = Bt(2582),
      Lk = Bt(44262),
      Yk = Bt(44209),
      Dk = Bt(44362),
      dk = Bt(2764),
      xk = Bt(956);
    const nk = {
        icon: ".EntireInventoryWrapper .InvenBodyRight .InvenItem .DrawnBlockIcon",
        fallbackRem: 4,
        asked: new Set
      },
      Uk = {
        icon: ".EntireInventoryWrapper .LazyLoadedItemWrapper .InvenItem .DrawnBlockIcon",
        fallbackRem: .9 * nk.fallbackRem,
        asked: new Set
      },
      Mk = 2e3,
      ik = 4;
    let Wk = [],
      fk = !1,
      Kk = !1,
      Zk = !1;
    const Xk = new Set,
      Qk = [];
    let wk = 0,
      hk = null;

    function Ok() {
      return fk && (0, Lk.j)()
    }

    function jk() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : kt.gameBridge.latest("inventory");
      if (Zk && !Kk) {
        for (const Bt of tt.player) {
          var rt;
          if (null !== Bt) Pk(null !== (rt = Bt.icon) && void 0 !== rt ? rt : Bt.name, nk)
        }
        for (const tt of [...Ft.I, ...Wk]) Pk(tt, Uk);
        bk()
      }
    }

    function Pk(tt, rt) {
      rt.asked.has(tt) || Xk.has(tt) || ("model" === kt.gameBridge.lookup("itemIcon", tt).kind ? (rt.asked.add(tt), Qk.push({
        name: tt,
        slot: rt
      })) : Xk.add(tt))
    }

    function ck(tt) {
      Wk = tt, jk()
    }

    function bk() {
      !Zk || Kk || null !== hk || 0 === Qk.length || wk >= ik || (hk = (0, xk.c)((() => {
        hk = null;
        const tt = Qk.shift();
        void 0 !== tt && Zk && (wk++, async function(tt, rt) {
          var Bt, St;
          if (await (0, Lk.w)(), !Zk) return void rt.asked.delete(tt);
          if (!(0, Lk.j)()) return void(Kk = !0);
          const Nt = window.devicePixelRatio,
            gt = null !== (Bt = null === (St = document.querySelector(rt.icon)) || void 0 === St ? void 0 : St.getBoundingClientRect().width) && void 0 !== Bt ? Bt : 0,
            Lt = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
            Yt = Math.round((gt > 0 ? gt : rt.fallbackRem * Lt) * Nt);
          try {
            await kt.gameBridge.query("blockIcon", {
              name: tt,
              size: Yt,
              lineWidth: (0, dk.b)(Nt)
            }) || rt.asked.delete(tt)
          } catch {
            rt.asked.delete(tt)
          }
        }(tt.name, tt.slot).finally((() => {
          wk--, bk()
        })), bk())
      }), {
        timeoutMs: Mk
      }))
    }
    var mk = Bt(9987),
      yk = Bt(8128);
    const Fk = "particle-",
      pk = new Set(yk.c);

    function ak(tt) {
      return pk.has(tt)
    }
    var sk = Bt(44365),
      Ck = Bt(6439),
      Vk = Bt(6444);
    let Tk = null,
      uk = null;

    function Jk(tt) {
      const rt = tt.startsWith(Vk.i),
        Bt = tt.startsWith(Vk.k),
        [kt, St = kt, Nt = kt] = (rt ? tt.slice(Vk.i.length) : Bt ? tt.slice(Vk.k.length) : tt).split(Vk.h);
      return {
        top: kt,
        left: St,
        right: Nt,
        half: rt,
        pane: Bt
      }
    }

    function Ak(tt) {
      const rt = null === Tk ? void 0 : (0, Ck.b)(tt),
        Bt = void 0 === rt ? 0 : Tk.codes[rt];
      return 0 === Bt ? void 0 : Tk.pool[Bt - 1]
    }
    var qk = Bt(6435),
      zk = Bt(13519);
    let lk = null,
      ek = null;

    function Hk(tt) {
      var rt, Bt;
      return null !== (rt = null === (Bt = ek) || void 0 === Bt ? void 0 : Bt.drawnBlockModelIconUrl(tt)) && void 0 !== rt ? rt : null
    }
    var vk = Bt(44164),
      Ik = Bt(44268);
    let Gk = null,
      Rk = !1,
      Ek = null,
      tS = null,
      rS = null;

    function BS() {
      return Gk ??= Bt.e(9).then((() => Bt(39609))).then((tt => (Rk && (Rk = !1, (0, gk.c)()), {
        rotated: tt.rotatedBlockTextures,
        animated: tt.animatedBlockTextures,
        layout: tt
      })), (tt => (Gk = null, Rk = !0, console.warn("[bloxd-wasm-client] the built block atlas did not load, so block icons with no file of their own stay blank", tt), null))), Gk
    }
    async function kS() {
      if (null === Ek) {
        tS ??= async function() {
          try {
            const [tt, rt] = await Promise.all([BS(), (0, vk.b)()]);
            null !== tt && (Ek = new Ik.b(rt, tt.layout))
          } catch (tt) {
            console.warn("[blockIcon] icons draw from texture files: the built atlas's texture names did not load", tt)
          }
        }();
        const tt = tS;
        rS ??= new Promise((rt => {
          const Bt = setTimeout(rt, 250);
          tt.then((() => {
            clearTimeout(Bt), rt()
          }))
        })), await rS
      }
      return Ek
    }
    var SS = Bt(41774),
      NS = Bt(41794);
    const gS = "item:";
    let LS = null,
      YS = null,
      DS = null,
      dS = !1;

    function xS() {
      return dS || (dS = !0, (lk ??= Bt.e(3).then((() => Bt(65114))).then((tt => (ek = tt, !0)), (tt => (console.warn("Block model icons failed to load, so model blocks show their flat sprite", tt), !1))), lk).then((tt => {
        tt && (0, gk.c)()
      }))), DS ??= Promise.all([(0, qk.g)(), (uk ??= Bt.e(0).then((() => Bt(65105))).then((tt => {
        let {
          BLOCK_FACE_RUNS: rt,
          BLOCK_FACES: Bt,
          MAX_FACE_ITEM_ID: kt
        } = tt;
        Tk = {
          codes: (0, Vk.A)(rt, kt + 1),
          pool: Bt.split(Vk.t).map(Jk)
        }
      }), (tt => {
        throw uk = null, tt
      })), uk), (0, NS.g)(), Bt.e(288).then((() => Bt(39372)))]).then((tt => {
        let [, , rt, Bt] = tt;
        rt.followBundledTextures(), LS = rt, YS = Bt, (0, gk.c)()
      }), (tt => {
        DS = null, console.warn("[bloxd-wasm-client] the item icon tables did not load, so item icons stay blank", tt)
      })), DS
    }

    function nS(tt) {
      var rt, Bt;
      return null !== (rt = null === (Bt = (0, SS.j)()) || void 0 === Bt ? void 0 : Bt.textureUrl(tt)) && void 0 !== rt ? rt : LS.itemSpriteUrl(tt)
    }

    function US(tt) {
      var rt, Bt;
      return null !== (rt = null === (Bt = (0, SS.j)()) || void 0 === Bt ? void 0 : Bt.textureUrl(tt)) && void 0 !== rt ? rt : null
    }

    function MS(tt) {
      var rt;
      return null !== (rt = US(tt)) && void 0 !== rt ? rt : LS.blockTextureUrl(tt)
    }

    function iS(tt) {
      var rt;
      return null !== (rt = (0, qk.d)(tt)) && void 0 !== rt ? rt : tt
    }

    function WS(tt) {
      const rt = (0, SS.j)();
      return null !== rt && (null !== rt.textureUrl(iS(tt)) || function(tt) {
        var rt, Bt;
        return null !== (rt = null === (Bt = ek) || void 0 === Bt ? void 0 : Bt.blockModelIconModels(tt)) && void 0 !== rt ? rt : [tt]
      }(tt).some((tt => null !== rt.modelUrl(tt))))
    }

    function fS(tt) {
      return void 0 !== (0, Ck.b)(tt) ? tt : /^[1-9][0-9]*$/.test(tt) ? (0, Ck.d)(Number(tt)) : void 0
    }

    function KS(tt) {
      var rt;
      if (tt.startsWith(gS)) {
        var Bt;
        const rt = (0, qk.d)(tt.slice(5));
        return null !== (Bt = void 0 === rt ? null : nS(rt)) && void 0 !== Bt ? Bt : LS.notFoundUrl()
      }
      return null !== (rt = LS.particleUrl(tt)) && void 0 !== rt ? rt : LS.notFoundUrl()
    }

    function ZS(tt, rt) {
      let {
        half: Bt,
        pane: kt
      } = rt;
      return kt ? "PaneBlock" : "StairsBlock" === tt ? tt : Bt ? "SlabBlock" : "CubeBlock"
    }
    const XS = {
        async blockIcon(tt) {
          var rt;
          let {
            name: Bt,
            size: kt,
            lineWidth: St
          } = tt;
          await xS();
          const Nt = null !== (rt = fS(Bt)) && void 0 !== rt ? rt : Bt,
            gt = function(tt, rt, Bt) {
              return null !== ek && ek.hasBlockModelIcon(tt) ? ek.getBlockModelIconUrl(tt, rt, Bt) : null
            }(Nt, kt, St);
          if (null !== gt) return gt;
          const Lt = Ak(Nt),
            Yt = (0, Ck.b)(Nt),
            Dt = void 0 === Yt || null === YS ? void 0 : YS.itemTypeNameOf(Yt);
          if (null === LS || void 0 === Lt) return "";
          const dt = await kS(),
            xt = [Lt.top, Lt.left, Lt.right].some((tt => null === MS(tt))),
            nt = xt ? await BS() : null;
          if (xt && null === nt) return "";
          const Ut = tt => {
              var rt;
              const Bt = US(tt);
              if (null !== Bt) return Bt;
              const kt = function(tt, rt) {
                var Bt, kt, St;
                return null !== (Bt = null !== (kt = null !== (St = MS(tt)) && void 0 !== St ? St : null === rt || void 0 === rt ? void 0 : rt.rotated[tt]) && void 0 !== kt ? kt : null === rt || void 0 === rt ? void 0 : rt.animated[tt]) && void 0 !== Bt ? Bt : LS.notFoundUrl()
              }(tt, nt);
              return null !== (rt = null === dt || void 0 === dt ? void 0 : dt.cell(tt, kt)) && void 0 !== rt ? rt : kt
            },
            Mt = {
              top: Ut(Lt.top),
              left: Ut(Lt.left),
              right: Ut(Lt.right),
              itemType: ZS(Dt, Lt)
            },
            it = (0, SS.f)(),
            Wt = 0 === it ? Nt : `${Nt}#${it}`;
          return (await (0, zk.d)()).drawBlockIconUrl(Wt, kt, St, (() => Mt))
        }
      },
      QS = {
        itemIcon: function(tt) {
          var rt, Bt, St, Nt;
          if (null === LS) return xS(), kt.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(tt);
          if (ak(tt)) return {
            kind: "icon",
            url: null !== (Bt = null !== (St = null === (Nt = (0, SS.j)()) || void 0 === Nt ? void 0 : Nt.textureUrl(tt)) && void 0 !== St ? St : LS.ingameIconUrl(tt)) && void 0 !== Bt ? Bt : LS.notFoundUrl()
          };
          if (tt.startsWith(Fk)) return {
            kind: "icon",
            url: KS(tt.slice(9))
          };
          if (0 === (0, Ck.e)()) return (0, sk.e)(), kt.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(tt);
          const gt = null !== (rt = fS(tt)) && void 0 !== rt ? rt : tt,
            Lt = (0, Ck.b)(gt),
            Yt = void 0 === Lt ? void 0 : YS.itemTypeNameOf(Lt);
          if (void 0 !== Ak(gt)) return {
            kind: "drawnBlock"
          };
          const Dt = function(tt) {
            var rt;
            return null !== (rt = nS(iS(tt))) && void 0 !== rt ? rt : LS.notFoundUrl()
          }(gt);
          if (function(tt) {
              return null !== ek && ek.hasBlockModelIcon(tt)
            }(gt) && !WS(gt)) return {
            kind: "model",
            url: Dt,
            drawn: Hk(gt)
          };
          if ("Gun" === Yt) return {
            kind: "gun",
            url: Dt
          };
          if (void 0 !== Lt && "GrayscaleArmour" === YS.itemTypeOf(Lt) || Object.hasOwn(mk.e, gt)) {
            var dt;
            const rt = null !== (dt = (0, mk.g)(tt)) && void 0 !== dt ? dt : (0, mk.g)(gt);
            if (rt) return {
              kind: "item",
              url: Dt,
              tint: rt
            }
          }
          return {
            kind: "item",
            url: Dt
          }
        },
        hasIcon: function(tt) {
          return void 0 !== fS(tt) || ak(tt) || tt.startsWith(Fk)
        },
        isItemName: function(tt) {
          return void 0 !== fS(tt)
        }
      };

    function wS() {
      (0, kt.installPageSources)({
        commands: {
          ...kt.DEFAULT_CLIENT_PAGE_SOURCES.commands,
          setChunkAddDistance: Yk.r,
          prewarmCreativeIcons: ck
        },
        queries: XS,
        lookups: {
          ...kt.DEFAULT_CLIENT_PAGE_SOURCES.lookups,
          ...QS,
          eZ: Yk.h,
          drawCallStats: Dk.g,
          iconsDrawAhead: Ok
        }
      }), (0, gk.c)(), xS(), (0, zr.isWebKit)() || (0, Lk.w)(), fk || (fk = !0, xt.g.subscribe("gameJoined", (() => {
        var tt;
        Zk = !1, null === (tt = hk) || void 0 === tt || tt(), hk = null;
        for (const {
            name: rt,
            slot: Bt
          }
          of Qk.splice(0)) Bt.asked.delete(rt)
      })), xt.g.subscribe("gamePlayable", (() => {
        Zk = !0, jk()
      })), kt.gameBridge.subscribe("inventory", jk), kt.gameBridge.subscribe("itemIconsVersion", (() => {
        Xk.clear(), jk()
      })))
    }
    var hS = Bt(461),
      OS = Bt(44369);

    function jS(tt) {
      return tt.map(Math.floor).join(" ")
    }

    function PS(tt) {
      return null === tt.amount || 1 === tt.amount ? tt.name : `${tt.amount} ${tt.name}`
    }
    var cS = Bt(44046);

    function bS(tt) {
      var rt, Bt, kt;
      if (!tt) return cS.e;
      const St = tt.playerFeet();
      if (!St) return "The player isn't in the world yet, so nothing in it can be seen.";
      const {
        slots: Nt,
        heldSlot: gt
      } = tt.inventory();
      return function(tt) {
        const rt = [];
        null !== tt.game && rt.push(`Game: ${tt.game}.`);
        const Bt = null === tt.health ? "" : `, health ${Math.round(tt.health)}${null===tt.maxHealth?"":` of ${Math.round(tt.maxHealth)}`}`;
        rt.push(`The player (the creator) stands at ${jS(tt.position)}${Bt}, ${tt.creative?"in":"not in"} creative mode.`);
        const kt = tt.slots[tt.heldSlot];
        rt.push(kt ? `Holding (slot ${tt.heldSlot}): ${PS(kt)}.` : `Holding nothing (slot ${tt.heldSlot} is empty).`);
        const St = tt.slots.flatMap(((tt, rt) => tt ? [`slot ${rt}: ${PS(tt)}`] : []));
        rt.push(St.length > 0 ? `Inventory: ${St.join(", ")}.` : "Inventory: empty.");
        const Nt = rt => Math.hypot(rt.position[0] - tt.position[0], rt.position[1] - tt.position[1], rt.position[2] - tt.position[2]),
          gt = [...tt.nearby].sort(((tt, rt) => Nt(tt) - Nt(rt)));
        if (0 === gt.length) rt.push("No other players or mobs are near enough to see.");
        else {
          rt.push("Near them, nearest first:");
          for (const tt of gt.slice(0, 20)) {
            const Bt = "player" === tt.kind ? `player "${tt.name||"?"}"` : tt.name && tt.name !== tt.kind ? `${tt.kind} "${tt.name}"` : tt.kind,
              kt = Math.round(Nt(tt));
            rt.push(`- ${Bt} at ${jS(tt.position)}, ${kt} block${1===kt?"":"s"} away`)
          }
          gt.length > 20 && rt.push(`- and ${gt.length-20} more further away`)
        }
        return tt.droppedItems > 0 && rt.push(`${tt.droppedItems} dropped item${1===tt.droppedItems?" is":"s are"} on the ground nearby.`), rt.join("\n")
      }({
        game: null !== (rt = (0, vr.b)().gameNameWithVariation) && void 0 !== rt ? rt : null,
        position: St,
        health: null !== (Bt = Dt.c.get("_health")) && void 0 !== Bt ? Bt : null,
        maxHealth: null !== (kt = Dt.c.get("_totalMaxHealth")) && void 0 !== kt ? kt : null,
        creative: !0 === Dt.c.get("creative"),
        heldSlot: gt,
        slots: Nt,
        nearby: tt.nearby(),
        droppedItems: tt.droppedItems()
      })
    }

    function mS(tt) {
      if (null === tt || void 0 === tt || !tt.isCoreRunning) return null;
      const {
        api: rt,
        chunks: Bt,
        items: kt,
        tables: St
      } = tt;
      return {
        playerFeet() {
          const tt = rt.wZ(rt.localId);
          return null !== tt && void 0 !== tt && tt.every(Number.isFinite) ? tt : null
        },
        chunkBlocks: tt => Bt.isLoaded(tt[0], tt[1], tt[2]) ? (tt, rt, kt) => Bt.Id(tt, rt, kt) : null,
        blockName: tt => St.nameOfId(tt),
        inventory: () => ({
          slots: kt.playerItems().map((tt => tt ? {
            name: tt.name,
            amount: tt.amount
          } : null)),
          heldSlot: kt.selectedSlot
        }),
        nearby() {
          const Bt = [];
          for (let St = 0; St < rt.idStr.length; St++) {
            var kt;
            const Nt = rt.idStr[St],
              gt = rt.serverIds[St],
              Lt = rt.kinds[St];
            if (null === Nt || rt.isLocal(gt) || Lt >>> Ft.d !== Ft.s.Lifeform) continue;
            const Yt = rt.wZ(gt),
              Dt = hS.g[Lt & Ft.e];
            Yt && void 0 !== Dt && Bt.push({
              kind: "Player" === Dt ? "player" : Dt,
              name: null !== (kt = tt.clientApi.getEntityName(Nt)) && void 0 !== kt ? kt : null,
              position: Yt
            })
          }
          return Bt
        },
        droppedItems() {
          let tt = 0;
          for (let Bt = 0; Bt < rt.idStr.length; Bt++) null !== rt.idStr[Bt] && rt.kinds[Bt] >>> Ft.d === Ft.s.Item && tt++;
          return tt
        }
      }
    }
    const yS = {
        worldCodeAiChunk: tt => Promise.resolve(function(tt, rt) {
          if (!tt) return cS.b;
          const Bt = tt.playerFeet();
          if (!Bt) return "The player isn't in the world yet, so no blocks can be seen.";
          const kt = yt.h.vx,
            St = (0, OS.f)(null !== rt && void 0 !== rt ? rt : Bt, kt),
            Nt = tt.chunkBlocks(St);
          return Nt ? (0, OS.c)(St, kt, ((rt, Bt, kt) => {
            const St = Nt(rt, Bt, kt);
            return 0 === St ? null : tt.blockName(St).split("|")[0]
          }), Bt) : `The chunk from ${St.join(" ")} isn't loaded: only chunks near the player are. The player's feet are at ${Bt.map(Math.floor).join(" ")}.`
        }(mS((0, gt.l)()), tt)),
        worldCodeAiGameState: () => Promise.resolve(bS(mS((0, gt.l)())))
      },
      FS = function(tt) {
        const rt = pB(),
          kt = pB(),
          St = new Set,
          Nt = new Set,
          gt = () => {
            var rt, Bt;
            return null !== (rt = null === (Bt = tt.runtime()) || void 0 === Bt ? void 0 : Bt.currentViewer) && void 0 !== rt ? rt : null
          };
        let Lt = null,
          Yt = null;
        const Dt = (tt, rt) => ({
            current: tt,
            watch(Bt) {
              let kt = tt();
              return rt.add((() => {
                const rt = tt();
                rt !== kt && (kt = rt, Bt(rt))
              }))
            }
          }),
          dt = tt => ({
            watch: rt => (tt.add(rt), () => {
              tt.delete(rt)
            })
          }),
          Ut = tt => {
            const rt = gt(),
              Bt = null === rt || void 0 === rt ? void 0 : rt.view;
            rt && Bt && rt.seek(Math.max(0, Math.min(Bt.totalTicks - 1, Bt.kn + tt * wt.Gd)))
          },
          Mt = {
            replay: Dt((() => {
              var tt;
              const rt = gt(),
                Bt = null !== (tt = null === rt || void 0 === rt ? void 0 : rt.view) && void 0 !== tt ? tt : null;
              return null === rt || null === Bt || Bt.state === wt.rd.None ? (Lt = null, null) : (Lt = (0, nt.q)(Lt, {
                id: rt.id,
                kn: Bt.kn,
                totalTicks: Bt.totalTicks,
                hn: wt.Gd,
                playing: Bt.state === wt.rd.Playing,
                speed: Bt.speed,
                cameraMode: Bt.cameraMode,
                freecam: "freecam" === Bt.cameraMode
              }), Lt)
            }), rt),
            replayEdits: Dt((() => {
              var tt;
              const rt = gt(),
                Bt = null !== (tt = null === rt || void 0 === rt ? void 0 : rt.view) && void 0 !== tt ? tt : null;
              return null === rt || null === Bt || Bt.state === wt.rd.None ? (Yt = null, null) : (Yt = (0, nt.q)(Yt, {
                cameraKeyframes: [...rt.keyframes],
                playbackMark: Bt.mark,
                fileName: rt.fileName,
                unsavedChanges: rt.unsavedChanges,
                suggestSaveAs: rt.suggestSaveAs
              }), Yt)
            }), rt),
            replayRecorder: Dt((() => {
              var rt, Bt;
              return null !== (rt = null === (Bt = tt.runtime()) || void 0 === Bt ? void 0 : Bt.recorder.current) && void 0 !== rt ? rt : mB.b.states.replayRecorder.current()
            }), kt),
            replayVideoExporting: {
              current: cB.b,
              watch: tt => (0, xt.j)("replayViewer|videoExportChanged", (() => {
                tt((0, cB.b)())
              }))
            }
          },
          it = {
            replayUiActionRequested: dt(Nt),
            replayViewerRequested: dt(St)
          },
          Wt = tt => {
            for (const rt of St) rt(tt)
          },
          ft = () => {
            var kt;
            !0 === (null === (kt = gt()) || void 0 === kt ? void 0 : kt.isOpen) && Promise.all([Bt.e(138), Bt.e(93)]).then((() => Bt(65090))).then((Bt => {
              let {
                startWasmReplayVideoExport: kt
              } = Bt;
              return kt({
                viewer: gt,
                canvas: () => {
                  var rt, Bt;
                  return null !== (rt = null === (Bt = tt.canvas) || void 0 === Bt ? void 0 : Bt.call(tt)) && void 0 !== rt ? rt : null
                },
                watchViewer: rt.add,
                requestViewer: Wt
              })
            }), (tt => {
              console.error("Couldn't load the video export", tt), MB.NotificationProvider.showAlertPopup({
                title: "Video export failed",
                subtitle: "Check your connection, then try again."
              })
            })).catch((tt => {
              console.error("The video export failed", tt)
            }))
          },
          Kt = {
            replayAction(tt) {
              if ((0, cB.b)()) return;
              const rt = gt();
              switch (tt) {
                case "replaySkipBack":
                  Ut(-1);
                  break;
                case "replaySkipForward":
                  Ut(1);
                  break;
                case "replaySpeedUp":
                case "replaySpeedDown":
                  null !== rt && void 0 !== rt && rt.view && rt.setSpeed((0, PB.e)(rt.view.speed, "replaySpeedUp" === tt ? "up" : "down"));
                  break;
                case "replayRecordKeyframe":
                  null === rt || void 0 === rt || rt.addKeyframe()
              }
            },
            setReplayPlaying(tt) {
              var rt, Bt;
              (0, cB.b)() || (tt ? null === (rt = gt()) || void 0 === rt || rt.play() : null === (Bt = gt()) || void 0 === Bt || Bt.pause())
            },
            seekReplay(tt) {
              var rt;
              let {
                kn: Bt,
                ignorePlaybackMark: kt
              } = tt;
              null === (rt = gt()) || void 0 === rt || rt.seek(Bt, null !== kt && void 0 !== kt && kt)
            },
            setReplayCameraMode(tt) {
              var rt;
              null === (rt = gt()) || void 0 === rt || rt.setCameraMode(tt)
            },
            syncReplayCameraMode() {},
            setReplayCameraKeyframe(tt) {
              var rt;
              null === (rt = gt()) || void 0 === rt || rt.setKeyframe(tt)
            },
            moveReplayCameraKeyframe(tt) {
              var rt;
              let {
                from: Bt,
                to: kt
              } = tt;
              null === (rt = gt()) || void 0 === rt || rt.moveKeyframe(Bt, kt)
            },
            deleteReplayCameraKeyframes(tt) {
              var rt;
              let {
                start: Bt,
                end: kt
              } = tt;
              null === (rt = gt()) || void 0 === rt || rt.deleteKeyframes(Bt, kt)
            },
            setReplayPlaybackMark(tt) {
              var rt;
              null === (rt = gt()) || void 0 === rt || rt.setMark(tt)
            },
            playReplayFromStart() {
              var tt;
              null === (tt = gt()) || void 0 === tt || tt.playFromStart()
            },
            cropReplay(tt) {
              var rt, Bt;
              let {
                start: kt,
                end: St
              } = tt;
              return !(0, cB.b)() && (null !== (rt = null === (Bt = gt()) || void 0 === Bt ? void 0 : Bt.crop(kt, St)) && void 0 !== rt && rt)
            },
            holdReplayForShaderPackFailure(tt) {
              const rt = gt();
              rt && (rt.holdForShaderPackFailure(), function(tt) {
                Bt.e(166).then((() => Bt(42281))).then((rt => {
                  let {
                    shaderPackPage: Bt
                  } = rt;
                  Bt.block(tt)
                })).catch((tt => {
                  console.warn("[bloxd-wasm-client] the shader pack could not be blocked", tt)
                }))
              }(tt))
            },
            exportReplayVideo() {
              ft()
            },
            toggleRecording() {
              var rt;
              null === (rt = tt.runtime()) || void 0 === rt || rt.recorder.toggleRecording()
            },
            saveClip() {
              var rt;
              null === (rt = tt.runtime()) || void 0 === rt || rt.recorder.saveClip()
            },
            setRecorderPrefs(rt) {
              var Bt;
              let {
                clipping: kt,
                clipSeconds: St
              } = rt;
              null === (Bt = tt.runtime()) || void 0 === Bt || Bt.recorder.setPrefs(kt, St)
            },
            setReplayViewerOpen(rt) {
              var Bt;
              (0, cr.g)(rt) && (null === (Bt = tt.runtime()) || void 0 === Bt || Bt.recorder.viewerShown(rt))
            },
            recordFlyingMiddleText(rt) {
              var Bt;
              let {
                content: kt,
                sS: St,
                angle: Nt,
                CS: gt
              } = rt;
              null === (Bt = tt.runtime()) || void 0 === Bt || Bt.recorder.recordFlyingText(JSON.stringify(kt), St, Nt, gt)
            },
            dragReplayCamera(rt) {
              var Bt;
              let {
                dx: kt,
                dy: St
              } = rt;
              null === (Bt = tt.freecam()) || void 0 === Bt || Bt.drag(kt, St)
            },
            moveReplayFreecam(rt) {
              var Bt;
              null === (Bt = tt.freecam()) || void 0 === Bt || Bt.move(rt)
            },
            holdReplayFreecamVertical(rt) {
              var Bt;
              let {
                action: kt,
                held: St
              } = rt;
              null === (Bt = tt.freecam()) || void 0 === Bt || Bt.holdVertical(kt, St)
            }
          },
          Zt = tt => {
            var rt;
            const Bt = gt(),
              kt = null !== (rt = null === Bt || void 0 === Bt ? void 0 : Bt.view) && void 0 !== rt ? rt : null;
            yB.has(tt) ? (tt => {
              for (const rt of Nt) rt(tt)
            })(tt) : FB.has(tt) ? Kt.replayAction(tt) : "replayPlayPause" === tt ? Bt && kt && kt.state !== wt.rd.None && Kt.setReplayPlaying(kt.state !== wt.rd.Playing) : "replayChangeCameraMode" === tt ? null === Bt || void 0 === Bt || Bt.cycleCameraMode() : "replayExit" === tt ? !0 === (null === Bt || void 0 === Bt ? void 0 : Bt.inPlayback) && (0, vr.m)((0, bB.e)()) : "replayExportVideo" === tt && ft()
          };
        let Xt = !1;
        return {
          states: Mt,
          events: it,
          commands: Kt,
          lookups: {
            replayCamera() {
              var rt, Bt, kt;
              return !0 !== (null === (rt = gt()) || void 0 === rt ? void 0 : rt.isOpen) ? null : null !== (Bt = null === (kt = tt.cameraView) || void 0 === kt ? void 0 : kt.call(tt)) && void 0 !== Bt ? Bt : null
            },
            leaveGameReloadsPage() {
              var tt;
              return !0 === (null === (tt = gt()) || void 0 === tt ? void 0 : tt.inPlayback)
            }
          },
          feed: {
            viewerChanged: () => {
              var tt;
              const Bt = !0 === (null === (tt = gt()) || void 0 === tt ? void 0 : tt.inPlayback);
              Bt !== Xt && (Xt = Bt, xt.g.Fx("connectedGameChanged")), rt.fire()
            },
            recorderChanged: kt.fire,
            keyDown: tt => {
              var rt;
              switch (tt) {
                case "recordGame":
                  return void Kt.toggleRecording();
                case "recordClip":
                  return void((0, cr.c)() || Kt.saveClip())
              }(0, cB.b)() || ("replayViewerOpen" !== tt ? tt.startsWith("replay") && ((0, cr.c)() || !0 === (null === (rt = gt()) || void 0 === rt ? void 0 : rt.inPlayback)) && Zt(tt) : Wt("toggle"))
            }
          }
        }
      }({
        runtime: St.o,
        cameraView: () => {
          var tt;
          const rt = null === (tt = (0, gt.l)()) || void 0 === tt ? void 0 : tt.renderFrame;
          if (!rt) return null;
          const [Bt, kt, St] = rt.cameraPosition, [Nt, Lt, Yt] = rt.cameraDirection;
          return {
            position: [Bt, kt, St],
            direction: [Nt, Lt, Yt]
          }
        },
        canvas: () => {
          var tt, rt, Bt;
          return null !== (tt = null === (rt = (Bt = (0, Nt.G)()).canvas) || void 0 === rt ? void 0 : rt.call(Bt)) && void 0 !== tt ? tt : null
        },
        freecam: St.l
      }),
      pS = {
        states: {
          ...Zr,
          ...Or.j,
          ...FS.states,
          ...CB,
          ...tr
        },
        events: {
          ...Xr,
          ...ct,
          ...Or.f,
          ...ut.e,
          ...EB.j,
          ...FS.events,
          ...VB,
          ...Tt.k
        },
        commands: {
          ...Vt,
          ...wr,
          ...mt,
          ...Or.c,
          ...KB,
          ...RB,
          ...Tt.i,
          ...Rr,
          ...FS.commands,
          ...eB,
          ...rr,
          ...Nk,
          ...jr
        },
        queries: {
          ...Or.h,
          ...yS
        },
        lookups: {
          ...hr,
          ...Ht,
          ...EB.k,
          ...FS.lookups,
          ...Ct,
          ...jB,
          ...Sk,
          ...Br
        }
      };

    function aS() {
      (0, Lt.f)(Pt.i), (0, St.s)(FS.feed), (0, ut.g)(), XB(), HB || (HB = !0, (0, Pt.h)(zt.w, (tt => {
        const rt = (0, ot.e)(zt.w, tt);
        (0, ot.c)(rt) && xt.g.Fx("showShopFromServer", {
          toggle: rt.sN,
          CN: rt.CN
        }, !0)
      })), (0, Pt.h)(Qt.Pc.OverShopInfo, (tt => {
        const rt = (0, ot.f)(tt);
        (0, ot.c)(rt) && xt.g.Fx("overShopInfo", rt.info, !0)
      })), (0, Pt.h)(Qt.Pc.ShowShopTutorial, (() => {
        xt.g.Fx("showShopTutorial", null, !0)
      }))), qB || (qB = !0, (0, Pt.c)((() => {
        var tt;
        (0, TB.resetLeaveEvents)(), null === (tt = zB) || void 0 === tt || tt(), zB = (0, Pt.b)() ? (0, JB.onVisitSessionGameServerConnected)(Pt.b) : null, (0, Pt.b)() || xt.g.jW()
      })), (0, Pt.h)(Qt.Pc.SetCookie, (tt => {
        const rt = (0, ot.f)(tt),
          Bt = (0, vr.b)().gameNameWithVariation;
        (0, ot.c)(rt) && "string" === typeof rt.key && null !== Bt && (0, uB.setCookie)(Bt, rt.key, rt.value)
      })), (0, Pt.h)(Qt.Pc.LeaveValues, (tt => {
        const rt = (0, ot.f)(tt);
        if ((0, ot.c)(rt) && "string" === typeof rt.leaveEventType) {
          const {
            leaveEventType: tt,
            category: Bt,
            subCategory: kt,
            value: St
          } = rt;
          (0, TB.updateLeaveValue)({
            leaveEventType: tt,
            category: Bt,
            subCategory: kt,
            value: St
          })
        }
      })), (0, Pt.h)(Qt.Pc.CustomAnalyticsEvent, (tt => {
        const rt = (0, ot.f)(tt);
        if ((0, ot.c)(rt) && "string" === typeof rt.cat1) {
          const {
            cat1: tt,
            cat2: Bt,
            cat3: kt,
            value: St
          } = rt;
          (0, TB.logCustomAnalyticsEvent)({
            cat1: tt,
            cat2: Bt,
            cat3: kt,
            value: St
          })
        }
      })), (0, Pt.h)(Qt.Pc.ProgressionEvent, (tt => {
        const rt = (0, ot.f)(tt);
        if ((0, ot.c)(rt)) {
          const {
            type: tt,
            location1: Bt,
            location2: kt,
            location3: St,
            score: Nt
          } = rt;
          (0, TB.logProgressionEvent)({
            type: tt,
            location1: Bt,
            location2: kt,
            location3: St,
            score: Nt
          })
        }
      })), (0, Pt.h)(Qt.Pc.ResourceEvent, (tt => {
        const rt = (0, ot.f)(tt);
        if ((0, ot.c)(rt)) {
          const {
            type: tt,
            resourceType: Bt,
            amount: kt,
            category: St,
            itemName: Nt
          } = rt;
          (0, TB.logResourceEvent)({
            type: tt,
            resourceType: Bt,
            amount: kt,
            category: St,
            itemName: Nt
          })
        }
      })), (0, Pt.h)(Qt.Pc.LeaderboardResponse, (tt => {
        const rt = (0, ot.f)(tt);
        if ((0, ot.c)(rt)) {
          const {
            category: tt,
            timeframe: Bt,
            seeTop: kt,
            data: St
          } = rt;
          xt.g.Fx("leaderboardResponse", {
            category: tt,
            timeframe: Bt,
            seeTop: kt,
            data: St
          })
        }
      })), (0, Pt.h)(zt.E, (tt => {
        const rt = (0, ot.e)(zt.E, tt);
        "string" === typeof rt && (0, AB.c)(tt.conn, rt)
      })), (0, Pt.h)(zt.F, (tt => {
        const rt = (0, ot.e)(zt.F, tt);
        "string" === typeof rt && console.error(`[logErrorToConsole]: ${rt}`)
      }))), It(), (0, EB.e)(), Gr || (Gr = !0, (0, Pt.h)(zt.m, (tt => {
        const rt = (0, ot.e)(zt.m, tt);
        void 0 !== rt && (0, Ir.n)(rt)
      }))), LB(), Jr(), Nr || (Nr = !0, (0, Nt.r)(gr)), kt.gameBridge.attach(pS), wS()
    }
  },
  41794: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => gt,
      g: () => Lt
    });
    var kt = Bt(41799);
    let St = null,
      Nt = null;

    function gt() {
      return St ??= Bt.e(86).then((() => Bt(44592))).catch((tt => {
        throw St = null, tt
      })), St
    }

    function Lt() {
      return Nt ??= Promise.all([gt(), (0, kt.d)()]).then((tt => {
        let [rt] = tt;
        return rt
      }), (tt => {
        throw Nt = null, tt
      })), Nt
    }
  },
  9987: (tt, rt, Bt) => {
    function kt(tt) {
      let rt = Nt[tt];
      const Bt = tt.split(" ");
      if (Bt.splice(Bt.length - 2, 2), Bt.length > 0) {
        const tt = Bt.join(" "),
          kt = St[tt];
        kt && (rt = kt)
      }
      return rt
    }
    Bt.d(rt, {
      e: () => Nt,
      g: () => kt
    });
    const St = {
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
      Nt = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  42590: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => gt,
      f: () => St,
      i: () => Nt,
      k: () => Lt,
      o: () => Yt
    });
    var kt = Bt(799);
    const St = "Plugin|LobbyPromo|Offer",
      Nt = "Plugin|LobbyPromo|Open",
      gt = "Plugin|LobbyPromo|Close",
      Lt = "lobbyPromoShown";

    function Yt(tt) {
      if (null === tt || "object" !== typeof tt) return null;
      const rt = tt.pack;
      return (0, kt.C)(rt) ? {
        pack: rt
      } : null
    }
  },
  10144: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => kt
    });
    const kt = {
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
  39383: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => kt,
      f: () => St
    });
    const kt = "bedwarsQuickBuy",
      St = ["damage", "protection", "generator"]
  },
  8128: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => kt
    });
    const kt = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);