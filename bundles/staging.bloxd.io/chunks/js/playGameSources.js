export const id = 65;
export const ids = [65];
export const modules = {
  44787: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Ym,
      h: () => Om,
      l: () => Xm
    });
    const am = 6e3;

    function Xm(mm, xm) {
      return [Math.floor(mm[0] / xm) * xm, Math.floor(mm[1] / xm) * xm, Math.floor(mm[2] / xm) * xm]
    }

    function Om(mm) {
      const xm = (null !== mm && void 0 !== mm ? mm : "").match(/-?\d+(?:\.\d+)?/g);
      return xm && xm.length >= 3 ? [Number(xm[0]), Number(xm[1]), Number(xm[2])] : null
    }

    function nm(mm, xm) {
      return mm === xm ? String(mm) : `${mm}-${xm}`
    }

    function gm(mm, xm, Qm, am) {
      const Xm = [];
      let Om = new Map;
      for (let nm = mm[2]; nm < mm[2] + xm; nm++) {
        const gm = new Map;
        let Ym = mm[0];
        for (; Ym < mm[0] + xm;) {
          const Xm = am(Ym, Qm, nm);
          let cm = Ym;
          for (; cm + 1 < mm[0] + xm && am(cm + 1, Qm, nm) === Xm;) cm++;
          if (null !== Xm) {
            const mm = `${Ym} ${cm} ${Xm}`,
              xm = Om.get(mm);
            xm ? (xm.z1 = nm, Om.delete(mm), gm.set(mm, xm)) : gm.set(mm, {
              x0: Ym,
              x1: cm,
              z0: nm,
              z1: nm,
              name: Xm
            })
          }
          Ym = cm + 1
        }
        Xm.push(...Om.values()), Om = gm
      }
      return Xm.push(...Om.values()), Xm.sort(((mm, xm) => mm.z0 - xm.z0 || mm.x0 - xm.x0)).map((mm => `x${nm(mm.x0,mm.x1)} z${nm(mm.z0,mm.z1)} ${mm.name}`))
    }

    function Ym(mm, xm, Qm, Xm) {
      let Om = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : am;
      const Ym = [mm[0] + xm - 1, mm[1] + xm - 1, mm[2] + xm - 1],
        cm = null !== Xm && Xm.every(((xm, Qm) => Math.floor(xm) >= mm[Qm] && Math.floor(xm) <= Ym[Qm])),
        Km = [`The chunk from ${mm.join(" ")} to ${Ym.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
      null !== Xm && Km.push(`The player's feet are at ${Xm.map(Math.floor).join(" ")}, ${cm?"in this chunk":"outside this chunk"}.`);
      const ym = [];
      for (let am = mm[1]; am <= Ym[1]; am++) {
        const Xm = gm(mm, xm, am, Qm).join("; "),
          Om = ym[ym.length - 1];
        (null === Om || void 0 === Om ? void 0 : Om.boxes) === Xm ? Om.to = am : ym.push({
          from: am,
          to: am,
          boxes: Xm
        })
      }
      const em = ym.filter((mm => "" !== mm.boxes));
      0 === em.length && Km.push("It is all air.");
      let Fm = Km.join("\n").length;
      for (const am of em) {
        const mm = `y${nm(am.from,am.to)}: ${am.boxes}`;
        if (Fm += mm.length + 1, Fm > Om) {
          Km.push(`Cut short: the layers from y${am.from} up aren't shown, as there are too many blocks.`);
          break
        }
        Km.push(mm)
      }
      return Km.join("\n")
    }
  },
  13583: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Xm
    });
    var am = Qm(16);

    function Xm() {
      return !am.e.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  43060: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => nm,
      h: () => Om,
      k: () => Xm
    });
    const am = [.25, .5, 1, 2, 4, 8, 16];

    function Xm(mm, xm) {
      const Qm = am;
      let Xm = Qm.indexOf(mm);
      return -1 === Xm && (Xm = Qm.findIndex((xm => xm >= mm)), -1 === Xm && (Xm = Qm.length - 1)), "up" === xm ? Qm[Math.min(Xm + 1, Qm.length - 1)] : Qm[Math.max(Xm - 1, 0)]
    }

    function Om(mm) {
      return mm <= am[0]
    }

    function nm(mm) {
      return mm >= am[am.length - 1]
    }
  },
  13502: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => gm,
      g: () => Km,
      h: () => nm,
      k: () => Ym,
      m: () => cm,
      o: () => ym
    });
    var am = Qm(23),
      Xm = Qm(2724);

    function Om() {
      var mm, xm;
      return null !== (mm = null === (xm = Xm.d.get("_spectatorHud")) || void 0 === xm ? void 0 : xm.watchingId) && void 0 !== mm ? mm : null
    }

    function nm() {
      return null !== Om()
    }

    function gm() {
      var mm;
      return null !== (null !== (mm = Xm.d.get("_spectatorHud")) && void 0 !== mm ? mm : null)
    }

    function Ym(mm) {
      return function() {
        nm() || mm(...arguments)
      }
    }

    function cm(mm) {
      const xm = Ym(mm),
        Qm = [(0, am.n)("yourAttackHit", xm), (0, am.n)("damagedByOtherPlayer", xm), (0, am.n)("localGunHitmarker", mm)];
      return () => {
        for (const mm of Qm) mm()
      }
    }

    function Km(mm, xm) {
      if (null === mm || void 0 === mm) return !1;
      const Qm = Om();
      return null === Qm ? xm(mm) : `${mm}` === `${Qm}`
    }

    function ym(mm) {
      let xm = Om();
      return Xm.d.subscribe("_spectatorHud", (() => {
        const Qm = Om();
        Qm !== xm && (xm = Qm, mm(Qm))
      }))
    }
  },
  42094: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => cm,
      d: () => Ym
    });
    var am = Qm(6955),
      Xm = Qm(6959);
    let Om = null,
      nm = null;

    function gm(mm) {
      const xm = mm.startsWith(Xm.h),
        Qm = mm.startsWith(Xm.k),
        [am, Om = am, nm = am] = (xm ? mm.slice(Xm.h.length) : Qm ? mm.slice(Xm.k.length) : mm).split(Xm.g);
      return {
        top: am,
        left: Om,
        right: nm,
        half: xm,
        pane: Qm
      }
    }

    function Ym() {
      return nm ??= Qm.e(0).then((() => Qm(45005))).then((mm => {
        let {
          BLOCK_FACE_RUNS: xm,
          BLOCK_FACES: Qm,
          MAX_FACE_ITEM_ID: am
        } = mm;
        Om = {
          codes: (0, Xm.D)(xm, am + 1),
          pool: Qm.split(Xm.v).map(gm)
        }
      }), (mm => {
        throw nm = null, mm
      })), nm
    }

    function cm(mm) {
      const xm = null === Om ? void 0 : (0, am.e)(mm),
        Qm = void 0 === xm ? 0 : Om.codes[xm];
      return 0 === Qm ? void 0 : Om.pool[Qm - 1]
    }
  },
  42122: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => gm,
      c: () => nm
    });
    var am = Qm(6959);
    let Xm = null,
      Om = null;

    function nm() {
      return Om ??= Qm.e(311).then((() => Qm(41952))).then((mm => {
        let {
          ITEM_SPRITES: xm,
          ITEM_SPRITES_WITHOUT_FILE: Qm,
          ITEM_FILES_WITHOUT_SPRITE: Om
        } = mm;
        Xm = function(mm, xm, Qm) {
          const Xm = new Set,
            Om = (0, am.C)(xm);
          let nm = 0;
          for (const [am, gm] of mm.entries()) am === Om[nm] ? nm++ : Xm.add(gm);
          if ("" !== Qm)
            for (const gm of Qm.split(am.v)) Xm.add(gm);
          return Xm
        }(xm.split(am.v), Qm, Om)
      }), (mm => {
        throw Om = null, mm
      })), Om
    }

    function gm(mm) {
      var xm, Qm;
      return null !== (xm = null === (Qm = Xm) || void 0 === Qm ? void 0 : Qm.has(mm)) && void 0 !== xm && xm
    }
  },
  8510: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Jm,
      d: () => um
    });
    var am = Qm(1724),
      Xm = Qm(23);
    var Om = Qm(135);
    var nm = Qm(447);
    var gm = Qm(5031),
      Ym = Qm(8514),
      cm = Qm(8541),
      Km = Qm(8336);
    class ym {
      constructor(mm, xm, Qm, am, Xm, Om) {
        this.id = mm, this.type = xm, this.parameters = Qm, this.tearDownNotification = am, this.onDonePromise = Xm, this.resolveRequest = Om
      }
    }
    const em = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class Fm {
      constructor(mm, xm, Qm, am, Xm, Om) {
        this.id = mm, this.type = xm, this.parameters = Qm, this.resolveRequest = am, this.onDonePromise = Xm, this.tearDownNotification = Om, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const nm = um[xm];
        if (!nm) throw console.error(`No QTE implementation registered for type: ${xm}`), new Error(`No QTE implementation registered for type: ${xm}`);
        this.implementation = new nm(Qm, (mm => {
          this.isCompleted = !0, this.resolveRequest(mm)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = Xm.k.subscribe("QTEMouseState", (mm => {
          let {
            isDown: xm
          } = mm;
          this.isCompleted || this.implementation.handleMouseInput(xm)
        })), this.stopInputActions = (0, cm.f)((mm => {
          this.isCompleted || !em.has(mm.action) && !(0, cm.d)(mm) || this.implementation.handleMouseInput(mm.down)
        })), this.tickSub = Xm.k.subscribe("noaTick", (mm => {
          if (this.isCompleted) return;
          const xm = mm / 1e3;
          this.implementation.handleTick(xm)
        })), this.stopShellTicks = (0, Ym.q)((() => {
          this.isCompleted || this.implementation.handleTick(gm.p / 1e3)
        }))
      }
      cleanup() {
        var mm, xm;
        this.mouseSub && (Xm.k.unsubscribe(this.mouseSub), this.mouseSub = null), null === (mm = this.stopInputActions) || void 0 === mm || mm.call(this), this.stopInputActions = null, null === (xm = this.stopShellTicks) || void 0 === xm || xm.call(this), this.stopShellTicks = null, this.tickSub && (Xm.k.unsubscribe(this.tickSub), this.tickSub = null)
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
    const bm = new am.b,
      Vm = new Map;
    let Dm = null;
    const um = {
      progressBar: class {
        constructor(mm, xm, Qm) {
          var am, Xm, Om, nm;
          this.resolveRequest = xm, this.tearDownNotification = Qm, this.progress = 0, this.zO = void 0, this.LO = void 0, this.CO = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const gm = mm;
          this.zO = null !== (am = gm.zO) && void 0 !== am ? am : .075, this.LO = null !== (Xm = gm.LO) && void 0 !== Xm ? Xm : 1, this.progress = null !== (Om = gm.qO) && void 0 !== Om ? Om : 30, this.CO = null !== (nm = gm.CO) && void 0 !== nm && nm, this.parameters = gm
        }
        handleMouseInput(mm) {
          mm && !this.isCompleted && (this.clickCount++, this.progress += this.LO, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.zO, this.CO && this.progress <= 0) this.complete(!1);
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
        constructor(mm, xm, Qm) {
          var am;
          this.resolveRequest = xm, this.tearDownNotification = Qm, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = mm, this.timeWindowMs = null !== (am = this.parameters.mn) && void 0 !== am ? am : 3e3, this.startTime = Date.now()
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
            xm = Math.max(0, this.timeWindowMs - mm);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: xm,
              mn: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(mm, xm, Qm) {
          var am;
          this.resolveRequest = xm, this.tearDownNotification = Qm, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const Xm = mm;
          this.parameters = {
            ...Xm,
            nn: Om.c.clamp(Xm.nn, .05, 1)
          }, this.progress = null !== (am = Xm.qO) && void 0 !== am ? am : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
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
          this.moverPosition += mm * this.parameters.gn * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const mm = Om.c.clamp(1 - .7 * this.parameters.Yn, 0, 1.4);
          return Math.floor(60 * mm + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.vn : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = Om.c.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const mm = this.parameters.nn / 2,
            xm = mm,
            Qm = 1 - mm;
          this.catchZonePosition <= xm ? (this.catchZonePosition = xm, this.catchZoneVelocity = 0) : this.catchZonePosition >= Qm && (this.catchZonePosition = Qm, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const mm = this.parameters.nn / 2;
          return this.moverPosition >= this.catchZonePosition - mm && this.moverPosition <= this.catchZonePosition + mm
        }
        updateProgress(mm) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.cn * mm : this.progress -= this.parameters.Kn * mm, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.CO && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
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
              nn: this.parameters.nn,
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
        constructor(mm, xm, Qm) {
          var am, Xm, nm, gm, Ym;
          this.resolveRequest = xm, this.tearDownNotification = Qm, this.startTime = void 0, this.speed = void 0, this.Fn = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const cm = mm;
          this.parameters = {
            ...cm,
            speed: null !== (am = cm.speed) && void 0 !== am ? am : .5,
            Fn: Om.c.clamp(cm.Fn, .05, 1),
            label: null !== (Xm = cm.label) && void 0 !== Xm ? Xm : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (nm = cm.icon) && void 0 !== nm ? nm : null,
            scale: null !== (gm = cm.scale) && void 0 !== gm ? gm : 1,
            rotation: null !== (Ym = cm.rotation) && void 0 !== Ym ? Ym : 0
          }, this.speed = this.parameters.speed, this.Fn = this.parameters.Fn, this.startTime = Date.now()
        }
        handleMouseInput(mm) {
          if (mm) {
            this.updateMarkerPosition();
            const mm = Math.abs(this.markerPosition - .5) <= this.Fn / 2;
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
        constructor(mm, xm, Qm) {
          this.resolveRequest = xm, this.tearDownNotification = Qm, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = mm, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(mm) {
          if (!mm || this.isCompleted) return;
          const xm = this.getOuterCircleProgress();
          if (xm <= this.parameters.un && xm >= -this.parameters.un) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.Vn) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, nm.F)(this.parameters.Pn) && this.misses > this.parameters.Pn ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.un && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.Dn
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
              Vn: this.parameters.Vn,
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

    function Pm() {
      (0, Km.e)(gm.t.Qte, Dm ? gm.t.Qte : 0), Dm ? Xm.k.LK("qteStateUpdated", Dm.getState()) : Xm.k.LK("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class tm {
      constructor(mm, xm) {
        this.resultPromise = mm, this.tearDownQTE = xm
      }
      static create(mm, xm, Qm) {
        const am = Promise.race([mm, xm]);
        return new tm(am, Qm)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class Jm {
      static queueQTE(mm, xm, Qm) {
        let am, Xm;
        const Om = new Promise((mm => {
            am = mm
          })),
          nm = new Promise((mm => {
            Xm = () => {
              mm("qteTornDown")
            }
          })),
          gm = Promise.race([Om, nm]).then((() => {})),
          Ym = new ym(mm, xm, Qm, Xm, gm, am);
        return Vm.set(mm, Ym), bm.enqueue(Ym), Dm || this.processNextQTE(), tm.create(Om, nm, Xm)
      }
      static async processNextQTE() {
        if (Dm || bm.isEmpty()) return void(bm.isEmpty() && Dm && (Dm = null, Pm()));
        const mm = await bm.dequeue();
        if (!Vm.has(mm.id)) return void await this.processNextQTE();
        Vm.delete(mm.id);
        const xm = new Fm(mm.id, mm.type, mm.parameters, mm.resolveRequest, mm.onDonePromise, mm.tearDownNotification);
        Dm = xm, Pm();
        try {
          await xm.waitUntilDone()
        } catch (Qm) {
          console.error("Error while waiting for QTE to resolve:", Qm.stack)
        }
        Dm === xm && (Dm.cleanup(), Dm = null, Pm()), await this.processNextQTE()
      }
      static cancelQTE(mm) {
        if (Dm && Dm.id === mm) return Dm.tearDown(), Dm = null, Pm(), void this.processNextQTE();
        const xm = Vm.get(mm);
        xm && (Vm.delete(mm), xm.tearDownNotification())
      }
      static getCurrentState() {
        return Dm ? Dm.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        Dm && (Dm.tearDown(), Dm = null), Vm.forEach(((mm, xm) => {
          this.cancelQTE(xm)
        })), bm.emptyQueue(), Vm.clear(), Pm()
      }
    }
  },
  44659: (mm, xm, Qm) => {
    function am(mm) {
      return "string" === typeof mm ? mm : mm.key
    }
    Qm.d(xm, {
      c: () => Xm,
      e: () => am
    });
    class Xm {
      constructor(mm, xm) {
        this.layout = xm, this.layers = new Map;
        const Qm = mm.split("\n"),
          am = xm.imagesPerAtlas.reduce(((mm, xm) => mm + xm), 0);
        Qm.length === am && xm.blockAtlasUrls.length === xm.imagesPerAtlas.length ? Qm.forEach(((mm, xm) => {
          this.layers.set(mm, xm)
        })) : console.warn(`[blockIcon] icons draw from texture files: ${Qm.length} texture names for the built atlas's ${am} layers`)
      }
      cell(mm, xm) {
        const Qm = this.layers.get(mm);
        if (void 0 === Qm) return null;
        const {
          blockAtlasUrls: am,
          imagesPerAtlas: Xm,
          blockAtlasWidth: Om
        } = this.layout;
        let nm = 0,
          gm = Qm;
        for (; gm >= Xm[nm];) gm -= Xm[nm], nm++;
        return {
          key: `atlas:${Qm}`,
          sheetUrl: am[nm],
          top: gm * Om,
          size: Om,
          fileUrl: xm
        }
      }
    }
  },
  13911: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Om
    });
    let am = null,
      Xm = null;

    function Om() {
      return am ??= Promise.all([Qm.e(314), Qm.e(1)]).then((() => Qm(44898))).then((mm => (Xm = mm, mm)), (mm => {
        throw am = null, mm
      })), am
    }
  },
  13486: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Xm
    });
    var am = Qm(1508);

    function Xm(mm, xm) {
      var Qm, Xm;
      try {
        const Qm = (0, am.c)();
        if ("function" === typeof Qm) {
          const am = new Qm(mm, xm);
          if (am.type === mm) return am
        }
      } catch {}
      const Om = document.createEvent("Event");
      return Om.initEvent(mm, null !== (Qm = null === xm || void 0 === xm ? void 0 : xm.bubbles) && void 0 !== Qm && Qm, null !== (Xm = null === xm || void 0 === xm ? void 0 : xm.cancelable) && void 0 !== Xm && Xm), Om
    }
  },
  44779: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => wm,
      c: () => qm,
      wasmIconQueries: () => jm
    });
    var am = Qm(10431),
      Xm = Qm(10546),
      Om = Qm(8568);
    const nm = "particle-",
      gm = new Set(Om.c);

    function Ym(mm) {
      return gm.has(mm)
    }
    var cm = Qm(44782),
      Km = Qm(2705),
      ym = Qm(2695),
      em = Qm(42094),
      Fm = Qm(6955),
      bm = Qm(6953),
      Vm = Qm(13911);
    let Dm = null,
      um = null;

    function Pm(mm) {
      var xm, Qm;
      return null !== (xm = null === (Qm = um) || void 0 === Qm ? void 0 : Qm.drawnBlockModelIconUrl(mm)) && void 0 !== xm ? xm : null
    }
    var tm = Qm(44544),
      Jm = Qm(44659);
    let Am = null,
      Zm = !1,
      km = null,
      om = null,
      Sm = null;

    function Tm() {
      return Am ??= Qm.e(9).then((() => Qm(40004))).then((mm => (Zm && (Zm = !1, (0, Km.e)()), {
        rotated: mm.rotatedBlockTextures,
        animated: mm.animatedBlockTextures,
        layout: mm
      })), (mm => (Am = null, Zm = !0, console.warn("[bloxd-wasm-client] the built block atlas did not load, so block icons with no file of their own stay blank", mm), null))), Am
    }
    async function rm() {
      if (null === km) {
        om ??= async function() {
          try {
            const [mm, xm] = await Promise.all([Tm(), (0, tm.e)()]);
            null !== mm && (km = new Jm.c(xm, mm.layout))
          } catch (mm) {
            console.warn("[blockIcon] icons draw from texture files: the built atlas's texture names did not load", mm)
          }
        }();
        const mm = om;
        Sm ??= new Promise((xm => {
          const Qm = setTimeout(xm, 250);
          mm.then((() => {
            clearTimeout(Qm), xm()
          }))
        })), await Sm
      }
      return km
    }
    var dm = Qm(42097),
      sm = Qm(42114);
    const Gm = "item:";
    let fm = null,
      hm = null,
      Um = null,
      Nm = !1;

    function wm() {
      return Nm || (Nm = !0, (Dm ??= Promise.all([Qm.e(314), Qm.e(3)]).then((() => Qm(65722))).then((mm => (um = mm, !0)), (mm => (console.warn("Block model icons failed to load, so model blocks show their flat sprite", mm), !1))), Dm).then((mm => {
        mm && (0, Km.e)()
      }))), Um ??= Promise.all([(0, bm.e)(), (0, em.d)(), (0, sm.c)(), Qm.e(293).then((() => Qm(39771)))]).then((mm => {
        let [, , xm, Qm] = mm;
        xm.followBundledTextures(), fm = xm, hm = Qm, (0, Km.e)()
      }), (mm => {
        Um = null, console.warn("[bloxd-wasm-client] the item icon tables did not load, so item icons stay blank", mm)
      })), Um
    }

    function Im(mm) {
      var xm, Qm;
      return null !== (xm = null === (Qm = (0, dm.h)()) || void 0 === Qm ? void 0 : Qm.textureUrl(mm)) && void 0 !== xm ? xm : fm.itemSpriteUrl(mm)
    }

    function Em(mm) {
      var xm, Qm;
      return null !== (xm = null === (Qm = (0, dm.h)()) || void 0 === Qm ? void 0 : Qm.textureUrl(mm)) && void 0 !== xm ? xm : null
    }

    function Bm(mm) {
      var xm;
      return null !== (xm = Em(mm)) && void 0 !== xm ? xm : fm.blockTextureUrl(mm)
    }

    function pm(mm) {
      var xm;
      return null !== (xm = (0, bm.d)(mm)) && void 0 !== xm ? xm : mm
    }

    function lm(mm) {
      const xm = (0, dm.h)();
      return null !== xm && (null !== xm.textureUrl(pm(mm)) || function(mm) {
        var xm, Qm;
        return null !== (xm = null === (Qm = um) || void 0 === Qm ? void 0 : Qm.blockModelIconModels(mm)) && void 0 !== xm ? xm : [mm]
      }(mm).some((mm => null !== xm.modelUrl(mm))))
    }

    function Mm(mm) {
      return void 0 !== (0, Fm.e)(mm) ? mm : /^[1-9][0-9]*$/.test(mm) ? (0, Fm.f)(Number(mm)) : void 0
    }

    function im(mm) {
      var xm;
      if (mm.startsWith(Gm)) {
        var Qm;
        const xm = (0, bm.d)(mm.slice(5));
        return null !== (Qm = void 0 === xm ? null : Im(xm)) && void 0 !== Qm ? Qm : fm.notFoundUrl()
      }
      return null !== (xm = fm.particleUrl(mm)) && void 0 !== xm ? xm : fm.notFoundUrl()
    }

    function Wm(mm, xm, Qm) {
      let {
        half: am,
        pane: Om
      } = Qm;
      return Om ? (0, Xm.eb)(mm) ? "PatternedPaneBlock" : "PaneBlock" : "StairsBlock" === xm ? xm : am ? "SlabBlock" : "CubeBlock"
    }
    const jm = {
        async blockIcon(mm) {
          var xm;
          let {
            name: Qm,
            size: am,
            lineWidth: Xm
          } = mm;
          await wm();
          const Om = null !== (xm = Mm(Qm)) && void 0 !== xm ? xm : Qm,
            nm = function(mm, xm, Qm) {
              return null !== um && um.hasBlockModelIcon(mm) ? um.getBlockModelIconUrl(mm, xm, Qm) : null
            }(Om, am, Xm);
          if (null !== nm) return nm;
          const gm = (0, em.b)(Om),
            Ym = (0, Fm.e)(Om),
            cm = void 0 === Ym || null === hm ? void 0 : hm.itemTypeNameOf(Ym);
          if (null === fm || void 0 === gm) return "";
          const Km = await rm(),
            ym = [gm.top, gm.left, gm.right].some((mm => null === Bm(mm))),
            bm = ym ? await Tm() : null;
          if (ym && null === bm) return "";
          const Dm = mm => {
              var xm;
              const Qm = Em(mm);
              if (null !== Qm) return Qm;
              const am = function(mm, xm) {
                var Qm, am, Xm;
                return null !== (Qm = null !== (am = null !== (Xm = Bm(mm)) && void 0 !== Xm ? Xm : null === xm || void 0 === xm ? void 0 : xm.rotated[mm]) && void 0 !== am ? am : null === xm || void 0 === xm ? void 0 : xm.animated[mm]) && void 0 !== Qm ? Qm : fm.notFoundUrl()
              }(mm, bm);
              return null !== (xm = null === Km || void 0 === Km ? void 0 : Km.cell(mm, am)) && void 0 !== xm ? xm : am
            },
            Pm = {
              top: Dm(gm.top),
              left: Dm(gm.left),
              right: Dm(gm.right),
              itemType: Wm(Om, cm, gm)
            },
            tm = (0, dm.f)(),
            Jm = 0 === tm ? Om : `${Om}#${tm}`;
          return (await (0, Vm.e)()).drawBlockIconUrl(Jm, am, Xm, (() => Pm))
        }
      },
      qm = {
        itemIcon: function(mm) {
          var xm, Qm, Xm, Om;
          if (null === fm) return wm(), ym.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(mm);
          if (Ym(mm)) return {
            kind: "icon",
            url: null !== (Qm = null !== (Xm = null === (Om = (0, dm.h)()) || void 0 === Om ? void 0 : Om.textureUrl(mm)) && void 0 !== Xm ? Xm : fm.ingameIconUrl(mm)) && void 0 !== Qm ? Qm : fm.notFoundUrl()
          };
          if (mm.startsWith(nm)) return {
            kind: "icon",
            url: im(mm.slice(9))
          };
          if (0 === (0, Fm.j)()) return (0, cm.c)(), ym.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(mm);
          const gm = null !== (xm = Mm(mm)) && void 0 !== xm ? xm : mm,
            Km = (0, Fm.e)(gm),
            bm = void 0 === Km ? void 0 : hm.itemTypeNameOf(Km);
          if (void 0 !== (0, em.b)(gm)) return {
            kind: "drawnBlock"
          };
          const Vm = function(mm) {
            var xm;
            return null !== (xm = Im(pm(mm))) && void 0 !== xm ? xm : fm.notFoundUrl()
          }(gm);
          if (function(mm) {
              return null !== um && um.hasBlockModelIcon(mm)
            }(gm) && !lm(gm)) return {
            kind: "model",
            url: Vm,
            drawn: Pm(gm)
          };
          if ("Gun" === bm) return {
            kind: "gun",
            url: Vm
          };
          if (void 0 !== Km && "GrayscaleArmour" === hm.itemTypeOf(Km) || Object.hasOwn(am.e, gm)) {
            var Dm;
            const xm = null !== (Dm = (0, am.f)(mm)) && void 0 !== Dm ? Dm : (0, am.f)(gm);
            if (xm) return {
              kind: "item",
              url: Vm,
              tint: xm
            }
          }
          return {
            kind: "item",
            url: Vm
          }
        },
        hasIcon: function(mm) {
          return void 0 !== Mm(mm) || Ym(mm) || mm.startsWith(nm)
        },
        isItemName: function(mm) {
          return void 0 !== Mm(mm)
        }
      }
  },
  44744: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      attachPlayGameSources: () => qa,
      playGameSources: () => ja
    });
    var am = Qm(2695),
      Xm = Qm(43273),
      Om = Qm(8514),
      nm = Qm(42310),
      gm = Qm(44723),
      Ym = Qm(5078),
      cm = Qm(2724);

    function Km(mm) {
      return (0, Ym.h)(cm.d.get("_spectatorHud"), mm, cm.d.get(mm))
    }
    var ym = Qm(23),
      em = Qm(2742);
    const Fm = (0, em.f)((function() {
        var mm, xm, Qm, am;
        return {
          health: null !== (mm = Km("_health")) && void 0 !== mm ? mm : null,
          maxHealth: null !== (xm = Km("_totalMaxHealth")) && void 0 !== xm ? xm : null,
          shield: null !== (Qm = Km("_shield")) && void 0 !== Qm ? Qm : null,
          maxShield: null !== (am = Km("maxShield")) && void 0 !== am ? am : null
        }
      }), [], (0, em.d)("_health", "_totalMaxHealth", "_shield", "maxShield", "_spectatorHud")),
      bm = [{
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

    function Vm(mm, xm) {
      return bm[(mm ? 2 : 0) + (xm ? 1 : 0)]
    }
    const Dm = (0, em.f)((function() {
      var mm;
      return null !== (mm = Km("_aura")) && void 0 !== mm ? mm : null
    }), [], (0, em.d)("_aura", "_spectatorHud"));
    const um = (0, em.b)("chatRemoved");
    class Pm {
      constructor() {
        this.shown = null, this.needed = null, this.neededSince = 0
      }
      update(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const Qm = this.shown;
        return mm !== this.needed && (this.needed = mm, this.neededSince = xm, null === mm && (this.shown = null)), this.shown !== this.needed && xm - this.neededSince > 200 && (this.shown = this.needed), this.shown !== Qm
      }
    }

    function tm(mm) {
      return [{
        translationKey: `touchKeys:${mm}`
      }]
    }
    const Jm = {
      open: tm("open"),
      close: tm("close"),
      milk: tm("milk"),
      shear: tm("shear"),
      tame: tm("tame"),
      feed: tm("feed"),
      ride: tm("ride")
    };
    var Am = Qm(8532),
      Zm = Qm(8528),
      km = Qm(44412),
      om = Qm(44433),
      Sm = Qm(44746),
      Tm = Qm(44428);
    (0, Tm.k)(Am.Wc.Chat, (mm => {
      if (mm.payloadKind !== Zm.oc.Msgpack) return;
      const xm = function(mm) {
        if (null === mm || "object" !== typeof mm || !("content" in mm)) return null;
        const {
          chatMsgId: xm,
          worldCodeLineId: Qm,
          content: am,
          chatterEId: Xm,
          chatterObjectsToReplay: Om,
          worldCodeOutput: nm
        } = mm;
        return {
          serverChatMsgId: null !== xm && void 0 !== xm ? xm : void 0,
          worldCodeLineId: null !== Qm && void 0 !== Qm ? Qm : void 0,
          content: am,
          chatterEId: void 0 === Xm || null === Xm ? void 0 : String(Xm),
          chatterObjectsToReplay: Om,
          worldCodeOutput: null !== nm && void 0 !== nm ? nm : void 0
        }
      }((0, km.d)(mm.payload));
      null !== xm && ym.k.LK("chat", xm, !0)
    })), (0, Tm.k)(Am.Wc.ChatRemoved, (mm => {
      if (mm.payloadKind === Zm.oc.Msgpack) {
        const {
          chatMsgId: xm
        } = (0, km.d)(mm.payload);
        ym.k.LK("chatRemoved", xm, !0)
      }
    }));
    const rm = {
      chatReceived: (dm = function(mm) {
        var xm, Qm, am;
        return {
          id: mm,
          name: null !== (xm = Sm.e.getName(mm)) && void 0 !== xm ? xm : null,
          local: (0, om.h)() === mm,
          profileEffect: null !== (Qm = null === (am = (0, Sm.h)(mm)) || void 0 === am ? void 0 : am.profileEffect) && void 0 !== Qm ? Qm : null
        }
      }, {
        watch: mm => (0, ym.n)("chat", (xm => {
          let {
            serverChatMsgId: Qm,
            worldCodeLineId: am,
            content: Xm,
            chatterEId: Om,
            chatterObjectsToReplay: nm,
            worldCodeOutput: gm
          } = xm;
          null !== gm && void 0 !== gm && gm.consoleOnly || mm({
            serverChatMsgId: null !== Qm && void 0 !== Qm ? Qm : null,
            worldCodeLineId: null !== am && void 0 !== am ? am : null,
            content: Xm,
            author: Om ? dm(Om) : null,
            hiddenFromReplay: !0 === nm
          })
        }))
      }),
      chatRemoved: um
    };
    var dm;
    const sm = {
      sendChatMessage(mm) {
        var xm, Qm;
        let {
          DK: am,
          channelName: Xm
        } = mm;
        return null !== (xm = null === (Qm = (0, nm.g)()) || void 0 === Qm ? void 0 : Qm.clientApi.sendChat(am, Xm)) && void 0 !== xm && xm
      }
    };
    var Gm = Qm(898),
      fm = Qm(44376),
      hm = Qm(2651);
    const Um = [0, 0, 0],
      Nm = {
        codeBlockClickable(mm) {
          var xm;
          const Qm = (0, nm.g)();
          if (null === Qm || void 0 === Qm || !Qm.isSessionLive) return !1;
          const am = Qm.api;
          if (0 !== (fm.u.playerFlags(am.apiView, 0) & fm.Nd.Crouching)) return !1;
          const Xm = am.queries.directorEntity(am.localId) >= fm.xb.BYTES ? am.memoryData(am.scratch(), fm.xb.BYTES, 8, "the local player's DirectorEntity") : null;
          if (null === Xm) return !1;
          for (let Om = 0; Om < 3; Om++) Um[Om] = fm.xb.feet(Xm, 0, Om);
          return Um[1] += fm.xb.eyeHeight(Xm, 0),
            function(mm, xm, Qm) {
              return (0, hm.k)(mm, xm) < Qm
            }(Um, mm, null !== (xm = cm.d.get("blockReach")) && void 0 !== xm ? xm : Gm.g.sF)
        }
      },
      wm = {
        clickCodeBlock(mm) {
          var xm;
          null === (xm = (0, nm.g)()) || void 0 === xm || xm.clickCodeBlock(mm)
        }
      };
    var Im = Qm(44394),
      Em = Qm(44748),
      Bm = Qm(127);
    const pm = ["description", "label"];
    var lm = Qm(8510),
      Mm = Qm(44401),
      im = Qm(44387),
      Wm = Qm(44409);

    function jm(mm) {
      if (null === mm) return null;
      const xm = [];
      for (const Qm of mm) {
        const mm = Object.keys(Qm)[0];
        if ("Zm" === mm) {
          const {
            str: mm,
            style: am,
            clickableUrl: Xm
          } = Qm.Zm, Om = Object.keys(mm)[0], nm = mm[Om];
          "string" !== Om && "styledEntityName" !== Om && "styledTranslatedText" !== Om || xm.push({
            str: nm,
            style: am,
            clickableUrl: Xm
          })
        } else xm.push(Qm[mm])
      }
      return xm
    }
    const qm = {
      screenPos(mm) {
        var xm, Qm;
        return null !== (xm = null === (Qm = (0, nm.g)()) || void 0 === Qm ? void 0 : Qm.renderFrame.projectWorldPosToScreenPos(mm)) && void 0 !== xm ? xm : {
          x: 0,
          y: 0
        }
      }
    };
    let zm = !1;

    function Lm() {
      zm || (zm = !0, (0, Tm.k)(Am.Wc.ProgressBarUpdate, (mm => {
        const xm = (0, Wm.j)(mm);
        (0, Wm.b)(xm) && ym.k.LK("progressBarUpdate", xm, !0)
      })), (0, Tm.k)(Mm.s, (mm => {
        const xm = (0, Wm.f)(Mm.s, mm);
        xm && ym.k.LK("middleScreenBarInitiate", {
          duration: xm.Xm,
          Om: xm.Om,
          horizBarRemOffset: xm.nm
        }, !0)
      })), (0, Tm.k)(Am.Wc.RemoveMiddleScreenBar, (() => {
        ym.k.LK("middleScreenBarRemove")
      })), (0, Tm.k)(Mm.U, (mm => {
        const xm = (0, Wm.f)(Mm.U, mm);
        if (xm) {
          var Qm;
          const mm = xm.Jm ? null === (Qm = (0, nm.g)()) || void 0 === Qm ? void 0 : Qm.renderFrame.projectDirectionToScreenPos(xm.Jm) : void 0;
          ym.k.LK("sendHitmarker", {
            tm: xm.tm,
            screenPos: mm
          }, !0)
        }
      })), (0, Tm.k)(Mm.Y, (mm => {
        const xm = (0, Wm.f)(Mm.Y, mm);
        if (xm) {
          const {
            id: mm,
            position: Qm,
            style: am,
            Am: Xm,
            Sm: Om
          } = xm;
          ym.k.LK("setDirectionArrow", {
            id: mm,
            position: Qm,
            style: am,
            text: jm(Xm),
            Sm: Om
          }, !0)
        }
      })), (0, Tm.k)(Mm.e, (mm => {
        const xm = (0, Wm.f)(Mm.e, mm);
        xm && ym.k.LK("clearDirectionArrow", {
          id: xm.id
        }, !0)
      })), (0, Tm.k)(Mm.m, (mm => {
        const xm = (0, Wm.f)(Mm.m, mm);
        xm && ym.k.LK("flyingMiddleMessage", {
          content: jm(xm.EQ),
          BQ: xm.BQ,
          pQ: xm.pQ
        }, !0)
      })), (0, Tm.k)(Am.Wc.WorldVariation, (mm => {
        const xm = (0, Wm.j)(mm);
        if ("string" === typeof xm) {
          const mm = xm === Bm.c ? null : {
            message: `Currently loaded as variation: ${xm}`,
            type: "Warning"
          };
          ym.k.LK("showPermanentBottomMessage", mm, !0)
        }
      })), (0, Tm.k)(Mm.z, (mm => {
        const xm = (0, Wm.f)(Mm.z, mm);
        xm && function(mm, xm) {
          const {
            type: Qm,
            params: am
          } = function(mm) {
            const xm = mm.type;
            return {
              type: xm,
              params: mm[xm]
            }
          }(xm), Xm = {
            ...am
          };
          for (const Om of pm) Xm[Om] && (Xm[Om] = jm(Xm[Om]));
          lm.c.queueQTE(mm, Qm, Xm).getResult().then((xm => {
            var Qm;
            "boolean" === typeof xm && (null === (Qm = (0, nm.g)()) || void 0 === Qm || Qm.send(im.e.QteResponse, {
              qteId: mm,
              qteResponse: xm
            }))
          }))
        }(xm.id, xm.MO)
      })), (0, Tm.k)(Mm.L, (mm => {
        const xm = (0, Wm.f)(Mm.L, mm);
        "number" === typeof xm && lm.c.cancelQTE(xm)
      })), (0, Tm.e)((() => {
        lm.c.reset()
      })), (0, Tm.i)((() => {
        lm.c.reset()
      })), (0, Tm.k)(Am.Wc.EditItemCraftingRecipes, (mm => {
        const xm = (0, Wm.j)(mm);
        (0, Wm.b)(xm) && ym.k.LK("craftingRecipesEdited", {
          itemName: xm.craftingRecipeItemName,
          recipesForItem: xm.recipesForItem
        })
      })), (0, Tm.k)(Mm.J, (mm => {
        const xm = (0, Wm.f)(Mm.J, mm);
        xm && ym.k.LK("craftingRecipesEdited", {
          itemName: xm.sO,
          recipesForItem: []
        })
      })))
    }
    var Cm = Qm(16);
    const Rm = [{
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

    function Hm(mm) {
      return fm.u.playerFlags(mm.api.apiView, 0)
    }
    const mx = {
        freeCamera: (0, om.e)((mm => () => {
          const xm = mm.isSessionLive && 0 !== (Hm(mm) & fm.Nd.FreeCamMoves),
            Qm = mm.freeCameraAllowed() && null === Cm.e.get("scriptedCameraFacing");
          return Rm[(Qm ? 2 : 0) + (xm ? 1 : 0)]
        }), Rm[0], (mm => (0, Om.m)(mm)))
      },
      xx = {
        setFreeCameraMovesFly: mm => {
          var xm;
          null === (xm = (0, nm.g)()) || void 0 === xm || xm.setFreeCameraMovesFly(mm)
        }
      },
      Qx = {
        freeCameraPos: () => {
          const mm = (0, nm.g)();
          return null !== mm && void 0 !== mm && mm.isSessionLive && mm.renderFrame.hasView && 0 !== (Hm(mm) & fm.Nd.FreeCam) ? mm.renderFrame.cameraPosition : null
        }
      };
    var ax = Qm(2662);
    let Xx = !1,
      Ox = !1;

    function nx() {
      const mm = (0, nm.g)();
      if (null === mm || void 0 === mm || !mm.isSessionLive) return void(Xx = !1);
      const xm = 0 !== (fm.u.playerFlags(mm.api.apiView, 0) & fm.Nd.FreeCam);
      xm !== Xx && (Xx = xm, function(mm) {
        var xm, Qm;
        const am = (0, ax.k)(null !== (xm = null === (Qm = ax.t.toggleFreeCam) || void 0 === Qm ? void 0 : Qm[0]) && void 0 !== xm ? xm : null);
        ym.k.LK("showBottomMessage", {
          message: `Free Camera ${mm?"Enabled":"Disabled"}${am?` - Press ${am} to toggle`:""}`,
          timeoutLength: 2e3,
          type: "Warning"
        })
      }(xm))
    }
    var gx = Qm(135),
      Yx = Qm(10439);
    var vx = Qm(44757),
      cx = Qm(44430);
    const Kx = {
      interactPrompt: null,
      blockText: null,
      neededTool: null
    };
    let yx = "off";

    function ex(mm) {
      var xm;
      return null === mm ? null : {
        label: null !== (xm = (0, vx.e)(mm, "interactionPrompt")) && void 0 !== xm ? xm : null
      }
    }
    const Fx = new Map([
      [fm.zc.Open, {
        label: Jm.open
      }],
      [fm.zc.Close, {
        label: Jm.close
      }],
      [fm.zc.Milk, {
        label: Jm.milk
      }],
      [fm.zc.Shear, {
        label: Jm.shear
      }],
      [fm.zc.Tame, {
        label: Jm.tame
      }],
      [fm.zc.Feed, {
        label: Jm.feed
      }],
      [fm.zc.Ride, {
        label: Jm.ride
      }]
    ]);
    class bx {
      constructor() {
        this.target = Kx, this.qY = fm.hd, this.optionName = null, this.pickaxe = new Pm
      }
      read(mm) {
        var xm;
        const Qm = fm.u.targetBlockId(mm.api.apiView, 0);
        Qm !== this.qY && (this.qY = Qm, this.optionName = Qm === fm.hd ? null : `${mm.tables.getMetaInfo(Qm).rootName}CrosshairText`);
        const am = null === this.optionName ? null : null !== (xm = mm.tables.getClientOption(this.optionName)) && void 0 !== xm ? xm : null;
        this.pickaxe.update(function(mm, xm) {
          var Qm, am, Xm;
          if (0 === (fm.u.playerFlags(mm.api.apiView, 0) & fm.Nd.Breaking) || xm === fm.hd || 0 === xm) return null;
          const {
            tables: Om
          } = mm;
          if (!0 === Om.getClientOption("creative")) return null;
          const nm = Om.nameOfId(xm),
            gm = null === (Qm = mm.items.held()) || void 0 === Qm ? void 0 : Qm.name,
            Ym = null !== (am = Om.getItemStat(nm, "harvestLevel")) && void 0 !== am ? am : 0;
          return (0, gx.dc)({
            blockHarvestType: Om.getDefaultItemStat(nm, "harvestType"),
            blockHarvestLevel: Om.getDefaultItemStat(nm, "harvestLevel"),
            harvestLevel: Ym,
            heldToolType: void 0 === gm ? void 0 : Om.getDefaultItemStat(gm, "harvests"),
            heldToolLevel: void 0 === gm ? void 0 : Om.getDefaultItemStat(gm, "level")
          }) && null !== (Xm = Yx.j[Ym]) && void 0 !== Xm ? Xm : null
        }(mm, Qm)), mm.watchPromptPick(yx);
        const Xm = "touch" === yx ? function(mm) {
          var xm;
          const Qm = mm.interactLabel;
          return Qm === fm.zc.Entity ? ex(mm.promptEntity) : Qm === fm.zc.TameWith ? {
            label: (am = mm.tables.nameOfId(mm.interactIcon), [{
              translationKey: "touchKeys:tameWith"
            }, " ", {
              icon: am
            }])
          } : null !== (xm = Fx.get(Qm)) && void 0 !== xm ? xm : null;
          var am
        }(mm) : ex(mm.promptEntity);
        return this.target = (0, em.h)(this.target, {
          interactPrompt: Xm,
          blockText: am,
          neededTool: this.pickaxe.shown
        }), this.target
      }
    }
    let Vx = null;
    const Dx = {
        current: () => {
          var mm, xm;
          return null !== (mm = null === (xm = Vx) || void 0 === xm ? void 0 : xm.target) && void 0 !== mm ? mm : Kx
        },
        watch: mm => {
          let xm = null;
          const Qm = (0, om.l)((Qm => {
            const am = new bx;
            xm = am, Vx = am;
            let Xm = am.read(Qm);
            mm(Xm);
            const nm = (0, Om.q)((() => {
              const xm = am.read(Qm);
              xm !== Xm && (Xm = xm, mm(xm))
            }));
            return () => {
              nm(), Qm.watchPromptPick("off")
            }
          }));
          return () => {
            Qm(), Vx === xm && (Vx = null)
          }
        }
      },
      ux = new class {
        constructor() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          this.shown = 0, this.lastReadAt = 0, this.breakingSince = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY, this.settleMs = void 0, this.settleMs = mm
        }
        read(mm, xm, Qm) {
          const am = Math.max(this.lastReadAt, this.lastBreakingAt + 200),
            Xm = Math.max(0, this.shown - Math.max(0, mm - am) / 1500);
          if (xm) {
            mm - this.lastBreakingAt > 200 && (this.breakingSince = mm), this.lastBreakingAt = mm;
            const xm = Math.min(1, Math.max(0, Qm));
            this.shown = mm - this.breakingSince < this.settleMs ? Math.min(Xm, xm) : xm
          } else this.shown = Xm;
          return this.lastReadAt = mm, this.shown
        }
        reset() {
          this.shown = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY
        }
      }(100);
    const Px = {
        health: Fm,
        aura: Dm,
        hotbar: cx.d.states.hotbar,
        heldItemAim: cx.d.states.heldItemAim,
        crouching: (0, om.e)((mm => function(mm) {
          const xm = () => 0 !== (fm.u.playerFlags(mm.apiView, 0) & fm.Nd.Crouching);
          return {
            current: xm,
            watch(mm) {
              let Qm = xm();
              return (0, Om.m)((() => {
                const am = xm();
                am !== Qm && (Qm = am, mm(am))
              }))
            }
          }
        }(mm.api).current), !1, (mm => (0, Om.m)(mm))),
        flight: (0, om.e)((mm => () => function(mm) {
          const xm = fm.u.playerFlags(mm.apiView, 0);
          return Vm(0 !== (xm & fm.Nd.CanFly), 0 !== (xm & fm.Nd.Flying))
        }(mm.api)), Vm(!1, !1), (mm => (0, Om.m)(mm))),
        gliderBoostFuel: (0, om.e)((mm => () => fm.u.gliderBoostFuel(mm.api.apiView, 0)), 0, (mm => (0, Om.m)(mm))),
        crosshairTarget: Dx
      },
      tx = {
        hotbarSlotRequested: cx.d.events.hotbarSlotRequested,
        hotbarScrolled: cx.d.events.hotbarScrolled,
        numberKeyPressed: cx.d.events.numberKeyPressed,
        shotDamageToShow: (Jx = mm => !0 === (0, vx.e)(mm, "showDamageAmounts"), {
          watch: mm => (0, ym.n)("shotPlayer", (xm => {
            let {
              playerId: Qm,
              damage: am,
              wasCrit: Xm,
              distance: Om
            } = xm;
            Jx(Qm) && mm({
              damage: am,
              wasCrit: Xm,
              distance: Om
            })
          }))
        })
      };
    var Jx;
    const Ax = {
        selectHotbarSlot: cx.d.commands.selectHotbarSlot,
        setCrosshairInteractPrompt: mm => {
          yx = mm
        }
      },
      Zx = {
        momentumFrac: function() {
          var mm, xm, Qm;
          const am = (0, nm.g)(),
            Xm = null === am || void 0 === am || null === (mm = am.items.held()) || void 0 === mm || null === (xm = mm.attributes) || void 0 === xm || null === (Qm = xm.customAttributes) || void 0 === Qm ? void 0 : Qm.enchantments;
          if (null === am || null === Xm || void 0 === Xm || !Xm.Momentum) return ux.reset(), 0;
          const Om = am.api.apiView,
            gm = 0 !== (fm.u.playerFlags(Om, 0) & fm.Nd.Breaking);
          return ux.read(performance.now(), gm, fm.u.momentumFrac(Om, 0))
        }
      };
    var kx = Qm(44379);
    const ox = {
      lobbyManage(mm) {
        var xm;
        null === (xm = (0, nm.g)()) || void 0 === xm || xm.send(im.e.LobbyManage, mm)
      }
    };
    var Sx = Qm(729),
      Tx = Qm(42624),
      rx = Qm(13583),
      dx = Qm(2162),
      sx = Qm(5031),
      Gx = Qm(8541);
    let fx = !1;

    function hx(mm) {
      fx = mm
    }

    function Ux() {
      "inGame" !== Cm.e.get("gameState") || (0, dx.s)() || ym.k.LK("ctrlCrouchWithoutFullscreen")
    }
    let Nx = !1;
    const wx = {
        OpenEmoteWheel: () => {
          hx(!0), Nx = !0, queueMicrotask((() => {
            Nx && (Nx = !1, ym.k.LK("requestEmoteWheelHoldOpen"))
          }))
        },
        ToggleFullCoordinateOverlay: () => {
          ym.k.LK("toggleFullCoordinateOverlay")
        },
        KeyYPressed: () => {
          (0, Tx.b)() || ym.k.LK("YKeyPressed")
        },
        KeyXPressed: () => {
          (0, Tx.b)() || ym.k.LK("XKeyPressed")
        },
        CtrlCrouch: Ux,
        "primary-fire": () => {
          ym.k.LK("mouseState", {
            SY: Sx.b.DownFirePrimary,
            isDown: !0
          })
        },
        "alt-fire": () => {
          ym.k.LK("mouseState", {
            SY: Sx.b.DownFireSecondary,
            isDown: !0
          })
        },
        TouchHold: () => {
          ym.k.LK("mouseState", {
            SY: Sx.b.TouchDownLong,
            isDown: !0
          })
        }
      },
      Ix = {
        OpenEmoteWheel: () => {
          hx(!1), Nx ? (Nx = !1, (0, rx.e)() || ym.k.LK("requestEmoteWheelHoldOpen")) : ym.k.LK("requestEmoteWheelHoldRelease")
        },
        CtrlCrouch: Ux,
        "primary-fire": () => {
          ym.k.LK("mouseState", {
            SY: Sx.b.UpFirePrimary,
            isDown: !1
          })
        },
        "alt-fire": () => {
          ym.k.LK("mouseState", {
            SY: Sx.b.UpFireSecondary,
            isDown: !1
          })
        },
        TouchDig: () => {
          ym.k.LK("mouseState", {
            SY: Sx.b.UpFirePrimary,
            isDown: !1
          })
        }
      };
    let Ex = !1;

    function Bx() {
      Ex || (Ex = !0, (0, Gx.f)((mm => {
        if ((0, Xm.e)()) return;
        const xm = (0, Gx.d)(mm) ? "primary-fire" : mm.action;
        var Qm;
        if (mm.down) {
          if (0 === (mm.flags & sx.c.Synthetic)) {
            var am;
            null === (am = wx[xm]) || void 0 === am || am.call(wx)
          }
        } else null === (Qm = Ix[xm]) || void 0 === Qm || Qm.call(Ix)
      })))
    }
    var px = Qm(454),
      lx = Qm(1351),
      Mx = Qm(89),
      ix = Qm(32),
      Wx = Qm(44548),
      jx = Qm(44760),
      qx = Qm(1747),
      zx = Qm(5053);
    let Lx = !1;
    const Cx = {
      sendCodeCollab(mm) {
        var xm;
        null === (xm = (0, nm.g)()) || void 0 === xm || xm.send(im.e.CodeCollab, (0, im.q)(mm), (0, zx.g)(mm))
      }
    };
    var Rx = Qm(5140),
      Hx = Qm(13486);
    let mQ = null,
      xQ = !1,
      QQ = null;

    function aQ() {
      return "inGame" === Cm.e.get("gameState") && !(0, Tx.b)()
    }
    const XQ = {
        OpenInventory: mm => {
          (0, dx.J)(mm, "inventory", (0, kx.q)())
        },
        OpenShop: mm => {
          mQ && aQ() && (0, dx.M)(mm, px.r.SHOP, !mQ.shopIsEmpty(cm.d.get("shopInfo")))
        },
        OpenLobbyLeaderboard: mm => {
          var xm, Qm;
          aQ() && (0, dx.O)(mm, (0, Rx.d)({
            lobbyLeaderboardInfo: cm.d.get("lobbyLeaderboardInfo"),
            lobbyManage: cm.d.get("lobbyManage")
          }), null !== (xm = null === (Qm = mQ) || void 0 === Qm ? void 0 : Qm.getClientGameLeaderboardKey()) && void 0 !== xm ? xm : null)
        },
        OpenTasksAndLeaderboard: mm => {
          var xm;
          const Qm = null === (xm = mQ) || void 0 === xm ? void 0 : xm.getClientGameMapKey();
          Qm ? (0, dx.S)(mm, !0, Qm) : (0, dx.J)(mm, "retentionFeatures", !(!cm.d.get("_tasks") && !cm.d.get("_availableLeaderboards")))
        },
        OpenInviteLink: mm => {
          var xm;
          null === (xm = mQ) || void 0 === xm || xm.openInviteFromKey(mm)
        },
        OpenCodeEditor: mm => {
          aQ() && function(mm) {
            const xm = (0, nm.g)(),
              Qm = null !== xm && void 0 !== xm && xm.isSessionLive ? xm.api : null,
              am = Qm ? Qm.gJ(Qm.localId) : null;
            (0, dx.V)(mm, null !== am && (0, zx.c)((0, qx.e)()), (() => {
              (0, zx.n)(am, "key")
            }))
          }(mm)
        },
        HideUi: () => {
          ym.k.LK("showUi", !1)
        }
      },
      OQ = {
        HideUi: () => {
          ym.k.LK("showUi", !0)
        }
      };

    function nQ() {
      xQ || (xQ = !0, Qm.e(233).then((() => Qm(65698))).then((mm => {
        mQ = mm
      }), (mm => {
        console.error("[bloxd-wasm-client] the menu keys' checks did not load", mm)
      })), (0, Wx.L)((mm => {
        mm || !(0, Wx.l)() || (0, Mx.isMobile)() || !ix.f.getItem("disableFullscreen") || (0, dx.s)() || (lx.d.openEscMenu(), (0, jx.g)())
      })), (0, Gx.f)((mm => {
        let {
          action: xm,
          down: Qm,
          press: am
        } = mm;
        var Om, nm;
        (0, Xm.e)() || (Qm ? null === (Om = XQ[xm]) || void 0 === Om || Om.call(XQ, function(mm) {
          var xm;
          if (0 === mm || (null === (xm = QQ) || void 0 === xm ? void 0 : xm.press) !== mm) {
            const xm = {
              press: mm,
              event: (0, Hx.b)("inputAction")
            };
            QQ = xm, queueMicrotask((() => {
              QQ === xm && (QQ = null)
            }))
          }
          return QQ.event
        }(am)) : null === (nm = OQ[xm]) || void 0 === nm || nm.call(OQ))
      })))
    }

    function gQ(mm) {
      let {
        taskId: xm,
        progress: Qm
      } = mm;
      const am = cm.d.get("_tasks");
      null !== am && void 0 !== am && am[xm] && cm.d.apply({
        _tasks: {
          ...am,
          [xm]: {
            ...am[xm],
            progress: Qm
          }
        }
      })
    }
    ym.k.subscribe("clientTaskProgress", (mm => {
      gQ(mm)
    }));
    var YQ = Qm(715),
      vQ = Qm(104),
      cQ = Qm(1733),
      KQ = Qm(2007),
      yQ = Qm(42596);
    var eQ = Qm(1805),
      FQ = Qm(1513);
    const bQ = new Map;

    function VQ() {
      ym.k.LK("clearUiRequests");
      for (const mm of bQ.values()) mm.tearDownNotification();
      bQ.clear()
    }
    const DQ = {
      completeTask(mm) {
        var xm;
        null === (xm = (0, nm.g)()) || void 0 === xm || xm.send(im.e.CompleteTask, (0, im.s)(mm))
      },
      setServerCookie(mm) {
        var xm;
        let {
          key: Qm,
          value: am
        } = mm;
        null === (xm = (0, nm.g)()) || void 0 === xm || xm.send(im.e.GeneralCookieSet, (0, im.F)({
          vY: Qm,
          cY: am
        }))
      },
      achievementRequest(mm) {
        var xm;
        null === (xm = (0, nm.g)()) || void 0 === xm || xm.send(im.e.AchievementRequest, (0, im.f)(JSON.stringify(mm)))
      },
      answerUiRequest(mm) {
        var xm;
        let {
          id: Qm,
          accepted: am
        } = mm;
        null === (xm = (0, nm.g)()) || void 0 === xm || xm.send(im.e.UiRequestResp, (0, im.ib)({
          PK: Qm,
          tK: am,
          JK: 5
        }))
      },
      chooseRewardedAd(mm) {
        var xm;
        let {
          id: Qm,
          accepted: am
        } = mm;
        null === (xm = (0, nm.g)()) || void 0 === xm || xm.send(im.e.UiRequestResponded, (0, im.eb)({
          id: Qm,
          accepted: am
        }))
      },
      answerCreatorPurchase(mm) {
        var xm;
        null === (xm = (0, nm.g)()) || void 0 === xm || xm.send(im.e.CreatorPurchaseAnswer, (0, im.w)(mm))
      },
      requestLeaderboard(mm) {
        var xm;
        let {
          category: Qm,
          timeframe: am,
          seeTop: Xm
        } = mm;
        null === (xm = (0, nm.g)()) || void 0 === xm || xm.send(im.e.LeaderboardRequest, {
          category: Qm,
          timeframe: am,
          seeTop: Xm
        })
      }
    };
    let uQ = !1;

    function PQ() {
      uQ || (uQ = !0, (0, Tm.k)(Mm.k, (mm => {
        const xm = (0, Wm.f)(Mm.k, mm);
        "string" === typeof xm && Promise.resolve().then((() => Qm(5375))).then((mm => {
          let {
            onCosmeticPackGranted: Qm
          } = mm;
          Qm(xm)
        }))
      })), (0, Tm.k)(Mm.W, (mm => {
        const xm = (0, Wm.f)(Mm.W, mm);
        "number" === typeof xm && ym.k.LK("serverUpdating", Date.now() + xm, !0)
      })), (0, Tm.k)(Mm.y, (mm => {
        const xm = (0, Wm.f)(Mm.y, mm);
        if ((0, Wm.b)(xm)) {
          const {
            Ca: mm,
            Ra: Qm
          } = xm;
          ! function(mm) {
            let {
              Ca: xm,
              Ra: Qm
            } = mm;
            const am = null !== xm && void 0 !== xm ? xm : (0, qx.e)().gameNameWithVariation;
            (0, YQ.t)(am) && ((0, yQ.m)(), (0, cQ.kb)((() => {
              console.log("Received matchmaking order from game server to game", xm), (0, Cm.o)("inGameReplay"), (0, KQ.navigatePreserveSearch)((0, vQ.d)(am, null !== Qm && void 0 !== Qm ? Qm : void 0))
            }), "video_start"))
          }({
            Ca: "string" === typeof mm ? mm : null,
            Ra: "string" === typeof Qm ? Qm : null
          })
        }
      })), (0, Tm.k)(Am.Wc.NewUiRequest, (mm => {
        const xm = (0, Wm.j)(mm);
        (0, Wm.b)(xm) && "number" === typeof xm.id && (0, Wm.b)(xm.clientParameters) && function(mm, xm) {
          ym.k.LK("newUiRequest", {
            id: mm,
            clientParameters: xm
          }, !0)
        }(xm.id, xm.clientParameters)
      })), (0, Tm.k)(Mm.M, (mm => {
        const xm = (0, Wm.f)(Mm.M, mm);
        "number" === typeof xm && function(mm) {
          ym.k.LK("removeUiRequest", mm, !0);
          const xm = bQ.get(mm);
          xm && (xm.tearDownNotification(), bQ.delete(mm))
        }(xm)
      })), (0, Tm.i)(VQ), (0, Tm.k)(Am.Wc.UiRequestPopup, (mm => {
        const xm = (0, Wm.j)(mm);
        if ((0, Wm.b)(xm) && "number" === typeof xm.id && ("string" === typeof xm.text || (0, Wm.b)(xm.text) && "string" === typeof xm.text.translationKey)) {
          const mm = xm.id;
          ! function(mm, xm, Qm, Xm) {
            const Om = "string" === typeof xm ? {
                translationKey: xm
              } : xm,
              nm = eQ.NotificationProvider.showPromptPopup({
                title: Om.translationKey,
                textOpts: {
                  title: (0, FQ.k)(Om.params, am.gameBridge.latest("hiddenPlayerNames"))
                },
                confirmText: "general:yes",
                cancelText: "general:no",
                tone: Qm ? "destructive" : "default",
                unlockPointerKey: "uiRequestPopup"
              });
            bQ.set(mm, nm), nm.getResult().then((xm => {
              bQ.delete(mm), "notificationTornDown" !== xm && Xm(xm)
            }))
          }(mm, xm.text, !0 === xm.destructive, (xm => {
            DQ.answerUiRequest({
              id: mm,
              accepted: xm
            })
          }))
        }
      })), (0, Tm.k)(Am.Wc.TopRightHelper, (mm => {
        const xm = (0, Wm.j)(mm);
        void 0 !== xm && ym.k.LK("TopRightHelper", xm, !0)
      })), (0, Tm.k)(Am.Wc.TaskProgress, (mm => {
        const xm = (0, Wm.j)(mm);
        (0, Wm.b)(xm) && "string" === typeof xm.taskId && "number" === typeof xm.progress && gQ({
          taskId: xm.taskId,
          progress: xm.progress
        })
      })))
    }
    const tQ = Gm.g.SF / 2,
      JQ = [tQ, -tQ, -tQ, -tQ, tQ, tQ, -tQ, tQ],
      AQ = [0, 0, 0];

    function ZQ(mm, xm, Qm) {
      for (let am = 0; am < mm.length; am += 2)
        if (mm[am] === xm && mm[am + 1] === Qm) return !0;
      return !1
    }
    const kQ = {
      blocksStandingOn: function() {
        const mm = (0, nm.g)();
        if (null === mm) return [];
        const {
          api: xm,
          chunks: Qm,
          tables: am
        } = mm;
        if (!xm.readPosition(xm.localId, AQ)) return [];
        const [Xm, Om, gm] = AQ, Ym = Math.ceil(Om) - 1, cm = [], Km = [];
        for (let nm = 0; nm < JQ.length; nm += 2) {
          const mm = Xm + JQ[nm],
            xm = gm + JQ[nm + 1];
          if (Number.isInteger(mm) || Number.isInteger(xm)) continue;
          const Om = Math.floor(mm),
            ym = Math.floor(xm);
          if (ZQ(Km, Om, ym)) continue;
          const em = Qm.qY(Om, Ym, ym);
          am.isSolidBlockId(em) && (Km.push(Om, ym), cm.push(am.nameOfId(em)))
        }
        return cm
      },
      dropAhead: function() {
        const mm = (0, nm.g)();
        return null !== mm && 0 !== (fm.u.playerFlags(mm.api.apiView, 0) & fm.Nd.DropAhead)
      }
    };
    var oQ = Qm(43060),
      SQ = Qm(44517),
      TQ = Qm(10917),
      rQ = Qm(44439);
    const dQ = new Set(["replayLoad", "replaySave", "replaySaveAs", "replayTimelineZoomIn", "replayTimelineZoomOut"]),
      sQ = new Set(["replaySkipBack", "replaySkipForward", "replaySpeedUp", "replaySpeedDown", "replayRecordKeyframe"]);

    function GQ() {
      const mm = new Set;
      return {
        add: xm => (mm.add(xm), () => {
          mm.delete(xm)
        }),
        fire() {
          for (const xm of mm) xm()
        }
      }
    }
    const fQ = Object.freeze([]);

    function hQ(mm, xm) {
      let Qm, {
        rereads: am,
        followLocalId: Xm
      } = xm;
      const nm = () => (Qm = (0, em.h)(Qm, mm()), Qm);
      return {
        current: nm,
        watch(mm) {
          const xm = (0, Sm.b)((xm => {
            am(xm) && mm(nm())
          }));
          if (!Xm) return xm;
          let Qm = (0, om.h)();
          const gm = (0, Om.q)((() => {
            const xm = (0, om.h)();
            xm !== Qm && (Qm = xm, mm(nm()))
          }));
          return () => {
            xm(), gm()
          }
        }
      }
    }
    const UQ = {
        players: hQ((function() {
          const mm = Sm.e.ids(),
            xm = {};
          for (const Om of mm) {
            var Qm, am, Xm;
            xm[Om] = {
              name: null !== (Qm = Sm.e.getName(Om)) && void 0 !== Qm ? Qm : null,
              ranks: null !== (am = Sm.e.getSetting(Om, "ranks")) && void 0 !== am ? am : fQ,
              cosmetics: null !== (Xm = (0, Sm.h)(Om)) && void 0 !== Xm ? Xm : null
            }
          }
          return {
            ids: mm,
            byId: xm,
            localId: (0, om.h)()
          }
        }), {
          rereads: mm => "roster" !== mm.kind || mm.members || mm.settings.has("ranks"),
          followLocalId: !0
        }),
        lobbyLeaderboardRows: hQ((function() {
          const mm = {};
          for (const Xm of Sm.e.ids()) {
            var xm, Qm, am;
            mm[Xm] = {
              colour: null !== (xm = Sm.e.getSetting(Xm, "colorInLobbyLeaderboard")) && void 0 !== xm ? xm : null,
              values: null !== (Qm = Sm.e.getSetting(Xm, "lobbyLeaderboardValues")) && void 0 !== Qm ? Qm : null,
              tags: null !== (am = Sm.e.getSetting(Xm, "lobbyLeaderboardTags")) && void 0 !== am ? am : null
            }
          }
          return mm
        }), {
          rereads: function(mm) {
            if ("roster" !== mm.kind) return "reset" === mm.kind;
            const {
              members: xm,
              settings: Qm
            } = mm;
            return xm || Qm.has("colorInLobbyLeaderboard") || Qm.has("lobbyLeaderboardValues") || Qm.has("lobbyLeaderboardTags")
          },
          followLocalId: !1
        })
      },
      NQ = {
        cosmeticsUpdated: {
          watch: mm => (0, Sm.b)((xm => {
            if ("cosmetics" !== xm.kind) return;
            const Qm = (0, om.h)();
            mm(xm.updates.map((mm => {
              let {
                LQ: xm,
                CQ: am,
                RQ: Xm
              } = mm;
              return {
                local: xm === Qm,
                CQ: am,
                RQ: Xm
              }
            })))
          }))
        }
      };
    var wQ = Qm(6423),
      IQ = Qm(2403),
      EQ = Qm(1189),
      BQ = Qm(44618);
    let pQ = !1,
      lQ = null;
    var MQ = Qm(39788),
      iQ = Qm(42914);
    const WQ = {
      setShopOpen(mm) {
        var xm;
        null === (xm = (0, nm.g)()) || void 0 === xm || xm.send(im.e.ShopMenuChanged, (0, im.Z)(mm))
      },
      buyShopItem(mm) {
        var xm;
        let {
          categoryKey: Qm,
          itemKey: am,
          userInput: Xm
        } = mm;
        null === (xm = (0, nm.g)()) || void 0 === xm || xm.send(im.e.ItemBought, {
          categoryKey: Qm,
          itemKey: am,
          shopVersion: cm.d.get("_shopVersion"),
          userInput: Xm
        })
      },
      saveBedwarsQuickBuy(mm) {
        var xm;
        let {
          pins: Qm
        } = mm;
        null === (xm = (0, nm.g)()) || void 0 === xm || xm.clientApi.sendMessageToServer(MQ.c, {
          bedwarsQuickBuyPins: Qm
        })
      },
      setLobbyPromoShown(mm) {
        var xm;
        null === (xm = (0, nm.g)()) || void 0 === xm || xm.clientApi.sendMessageToServer(iQ.h, {
          shown: mm
        })
      }
    };
    let jQ = !1;
    var qQ = Qm(8336);
    const zQ = sx.t.LookFrozen | sx.t.ClicksSuppressed;

    function LQ(mm, xm) {
      var Qm;
      null !== (Qm = (0, nm.g)()) && void 0 !== Qm && Qm.send(mm, xm) || console.warn(`[bloxd-wasm-client] message ${mm} not sent: no live game or the core's command ring is full`)
    }(0, Tm.k)(Mm.$, (mm => {
      const xm = (0, Wm.f)(Mm.$, mm);
      void 0 !== xm && ym.k.LK("setDiscordReportKey", xm)
    }));
    const CQ = {
      ignorePlayer(mm) {
        LQ(im.e.IgnoreUser, (0, im.J)({
          AK: mm
        }))
      },
      reportPlayer(mm) {
        let {
          playerId: xm,
          chatMsgId: Qm,
          contextChatMsgIds: am,
          policy: Xm,
          details: Om
        } = mm;
        LQ(im.e.UserReport, (0, im.xb)({
          aK: xm,
          XK: Qm,
          policy: Xm,
          dg: Om,
          nK: am
        }))
      },
      reportWorldCodeChat(mm) {
        let {
          chatMsgId: xm,
          policy: Qm,
          details: am
        } = mm;
        LQ(im.e.UserReport, (0, im.xb)({
          aK: "",
          XK: xm,
          policy: Qm,
          dg: am,
          nK: []
        }))
      },
      requestDiscordReportKey(mm) {
        LQ(im.e.ReqDiscordReportKey, (0, im.V)(mm))
      },
      reportLobbyOrGame(mm) {
        let {
          target: xm,
          policy: Qm,
          details: am
        } = mm;
        "customGame" === xm ? LQ(im.e.CustomGameReport, (0, im.y)({
          policy: Qm,
          dg: am
        })) : LQ(im.e.LobbyReport, (0, im.N)({
          policy: Qm,
          dg: am
        }))
      },
      updateMyCosmetic(mm) {
        LQ(im.e.UpdateMyCosmetic, (0, im.tb)(mm))
      },
      holdEmoteWheel(mm) {
        !mm || fx ? (0, qQ.e)(zQ, mm ? zQ : 0) : ym.k.LK("requestEmoteWheelHoldRelease")
      }
    };
    var RQ = Qm(44768),
      HQ = Qm(10442);
    const ma = [0, 0, 0],
      xa = [0, 0, 0],
      Qa = [0, 0, 0],
      aa = {
        blockAtViewPoint(mm) {
          let {
            x: xm,
            y: Qm
          } = mm;
          const am = (0, nm.g)();
          if (null === am || void 0 === am || !am.renderFrame.hasView) return null;
          const {
            renderFrame: Xm,
            clientApi: Om,
            api: gm
          } = am;
          let Ym = 0;
          return function(mm, xm, Qm, am, Xm, Om) {
            const nm = [Math.floor(xm[0]), Math.floor(xm[1]), Math.floor(xm[2])],
              gm = [0, 0, 0],
              Ym = [1 / 0, 1 / 0, 1 / 0],
              cm = [1 / 0, 1 / 0, 1 / 0];
            for (let em = 0; em < 3; em++) gm[em] = Math.sign(Qm[em]), 0 !== gm[em] && (cm[em] = Math.abs(1 / Qm[em]), Ym[em] = (nm[em] + (gm[em] > 0 ? 1 : 0) - xm[em]) / Qm[em]);
            let Km = 0,
              ym = Math.abs(Qm[0]) > Math.abs(Qm[1]) ? 0 : 1;
            for (Math.abs(Qm[2]) > Math.abs(Qm[ym]) && (ym = 2); Km <= am;) {
              if (mm(nm[0], nm[1], nm[2])) return Xm[0] = nm[0], Xm[1] = nm[1], Xm[2] = nm[2], Om[0] = 0, Om[1] = 0, Om[2] = 0, Om[ym] = -gm[ym], !0;
              ym = Ym[0] < Ym[1] ? 0 : 1, Ym[2] < Ym[ym] && (ym = 2), Km = Ym[ym], nm[ym] += gm[ym], Ym[ym] += cm[ym]
            }
            return !1
          }(((mm, xm, Qm) => (Ym = Om.getBlockId(mm, xm, Qm), 0 !== Ym)), Xm.cameraPosition, function(mm, xm, Qm, am) {
            const Xm = 2 * xm - 1,
              Om = 1 - 2 * Qm,
              nm = mm(0) - Xm * mm(3),
              gm = mm(4) - Xm * mm(7),
              Ym = mm(8) - Xm * mm(11),
              cm = mm(1) - Om * mm(3),
              Km = mm(5) - Om * mm(7),
              ym = mm(9) - Om * mm(11);
            am[0] = gm * ym - Ym * Km, am[1] = Ym * cm - nm * ym, am[2] = nm * Km - gm * cm;
            const em = am[0] * mm(3) + am[1] * mm(7) + am[2] * mm(11) < 0 ? -1 : 1,
              Fm = Math.hypot(am[0], am[1], am[2]) * em;
            return am[0] /= Fm, am[1] /= Fm, am[2] /= Fm, am
          }((mm => fm.u.viewProj(gm.apiView, 0, mm)), xm, Qm, ma), 128, xa, Qa) ? {
            pos: [xa[0], xa[1], xa[2]],
            normal: [Qa[0], Qa[1], Qa[2]],
            name: (0, HQ.j)(Ym)
          } : null
        }
      },
      Xa = {
        setBlockHighlight(mm) {
          var xm;
          null === (xm = (0, nm.g)()) || void 0 === xm || xm.setBlockHighlight(mm)
        }
      };
    var Oa = Qm(2705),
      na = Qm(44642),
      ga = Qm(44594),
      Ya = Qm(44772),
      va = Qm(2881),
      ca = Qm(922);
    const Ka = {
        icon: ".EntireInventoryWrapper .InvenBodyRight .InvenItem .DrawnBlockIcon",
        fallbackRem: 4,
        asked: new Set
      },
      ya = {
        icon: ".EntireInventoryWrapper .LazyLoadedItemWrapper .InvenItem .DrawnBlockIcon",
        fallbackRem: .9 * Ka.fallbackRem,
        asked: new Set
      },
      ea = 2e3,
      Fa = 4;
    let ba = [],
      Va = !1,
      Da = !1,
      ua = !1;
    const Pa = new Set,
      ta = [];
    let Ja = 0,
      Aa = null;

    function Za() {
      return Va && (0, na.n)()
    }

    function ka() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : am.gameBridge.latest("inventory");
      if (ua && !Da) {
        for (const Qm of mm.player) {
          var xm;
          if (null !== Qm) oa(null !== (xm = Qm.icon) && void 0 !== xm ? xm : Qm.name, Ka)
        }
        for (const mm of [...fm.N, ...ba]) oa(mm, ya);
        Ta()
      }
    }

    function oa(mm, xm) {
      xm.asked.has(mm) || Pa.has(mm) || ("model" === am.gameBridge.lookup("itemIcon", mm).kind ? (xm.asked.add(mm), ta.push({
        name: mm,
        slot: xm
      })) : Pa.add(mm))
    }

    function Sa(mm) {
      ba = mm, ka()
    }

    function Ta() {
      !ua || Da || null !== Aa || 0 === ta.length || Ja >= Fa || (Aa = (0, ca.d)((() => {
        Aa = null;
        const mm = ta.shift();
        void 0 !== mm && ua && (Ja++, async function(mm, xm) {
          var Qm, Xm;
          if (await (0, na.A)(), !ua) return void xm.asked.delete(mm);
          if (!(0, na.n)()) return void(Da = !0);
          const Om = window.devicePixelRatio,
            nm = null !== (Qm = null === (Xm = document.querySelector(xm.icon)) || void 0 === Xm ? void 0 : Xm.getBoundingClientRect().width) && void 0 !== Qm ? Qm : 0,
            gm = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
            Ym = Math.round((nm > 0 ? nm : xm.fallbackRem * gm) * Om);
          try {
            await am.gameBridge.query("blockIcon", {
              name: mm,
              size: Ym,
              lineWidth: (0, va.c)(Om)
            }) || xm.asked.delete(mm)
          } catch {
            xm.asked.delete(mm)
          }
        }(mm.name, mm.slot).finally((() => {
          Ja--, Ta()
        })), Ta())
      }), {
        timeoutMs: ea
      }))
    }
    var ra = Qm(44779),
      da = Qm(3132),
      sa = Qm(42114);
    let Ga = !1,
      fa = null;

    function ha() {
      ym.k.subscribe("gamePlayable", (() => {
        !async function() {
          const mm = "static/media/itemsprites.517792f38297d544.bin";
          if (void 0 === mm || Ga || null !== (0, da.o)()) return;
          Ga = !0;
          try {
            const [xm, {
              readItemSpriteSheet: am
            }, {
              PacedItemSprites: Xm
            }, {
              gunzipped: Om
            }, nm] = await Promise.all([Ua(`${Qm.p}${mm}`), Qm.e(52).then((() => Qm(65732))), Qm.e(52).then((() => Qm(65734))), Qm.e(363).then((() => Qm(55031))), (0, sa.c)()]);
            fa = new Xm(am(await Om(xm))), nm.answerFromItemSpriteSheet(fa), (0, Cm.k)(Cm.e.get("gameState")) || fa.resume()
          } catch (xm) {
            Ga = !1, console.warn("[bloxd-wasm-client] the item sprite sheet did not load (the next join fetches it again)", xm)
          }
        }()
      })), ym.k.subscribe("appManagerUpdated|gameState", (mm => {
        var xm, Qm;
        (0, Cm.k)(mm) ? null === (xm = fa) || void 0 === xm || xm.pause(): null === (Qm = fa) || void 0 === Qm || Qm.resume()
      }))
    }
    async function Ua(mm) {
      const xm = await fetch(mm);
      if (!xm.ok) throw new Error(`HTTP ${xm.status}`);
      return new Uint8Array(await xm.arrayBuffer())
    }

    function Na() {
      (0, am.installPageSources)({
        commands: {
          ...am.DEFAULT_CLIENT_PAGE_SOURCES.commands,
          setChunkAddDistance: ga.i,
          prewarmCreativeIcons: Sa
        },
        queries: ra.wasmIconQueries,
        lookups: {
          ...am.DEFAULT_CLIENT_PAGE_SOURCES.lookups,
          ...ra.c,
          ZJ: ga.c,
          drawCallStats: Ya.i,
          iconsDrawAhead: Za
        }
      }), (0, Oa.e)(), (0, ra.b)(), (0, Mx.isWebKit)() || (0, na.A)(), Va || (Va = !0, ym.k.subscribe("gameJoined", (() => {
        var mm;
        ua = !1, null === (mm = Aa) || void 0 === mm || mm(), Aa = null;
        for (const {
            name: xm,
            slot: Qm
          }
          of ta.splice(0)) Qm.asked.delete(xm)
      })), ym.k.subscribe("gamePlayable", (() => {
        ua = !0, ka()
      })), am.gameBridge.subscribe("inventory", ka), am.gameBridge.subscribe("itemIconsVersion", (() => {
        Pa.clear(), ka()
      }))), ha()
    }
    var wa = Qm(436),
      Ia = Qm(44787);

    function Ea(mm) {
      return mm.map(Math.floor).join(" ")
    }

    function Ba(mm) {
      return null === mm.amount || 1 === mm.amount ? mm.name : `${mm.amount} ${mm.name}`
    }
    var pa = Qm(44448);

    function la(mm) {
      var xm, Qm, am;
      if (!mm) return pa.f;
      const Xm = mm.playerFeet();
      if (!Xm) return "The player isn't in the world yet, so nothing in it can be seen.";
      const {
        slots: Om,
        heldSlot: nm
      } = mm.inventory();
      return function(mm) {
        const xm = [];
        null !== mm.game && xm.push(`Game: ${mm.game}.`);
        const Qm = null === mm.health ? "" : `, health ${Math.round(mm.health)}${null===mm.maxHealth?"":` of ${Math.round(mm.maxHealth)}`}`;
        xm.push(`The player (the creator) stands at ${Ea(mm.position)}${Qm}, ${mm.creative?"in":"not in"} creative mode.`);
        const am = mm.slots[mm.heldSlot];
        xm.push(am ? `Holding (slot ${mm.heldSlot}): ${Ba(am)}.` : `Holding nothing (slot ${mm.heldSlot} is empty).`);
        const Xm = mm.slots.flatMap(((mm, xm) => mm ? [`slot ${xm}: ${Ba(mm)}`] : []));
        xm.push(Xm.length > 0 ? `Inventory: ${Xm.join(", ")}.` : "Inventory: empty.");
        const Om = xm => Math.hypot(xm.position[0] - mm.position[0], xm.position[1] - mm.position[1], xm.position[2] - mm.position[2]),
          nm = [...mm.nearby].sort(((mm, xm) => Om(mm) - Om(xm)));
        if (0 === nm.length) xm.push("No other players or mobs are near enough to see.");
        else {
          xm.push("Near them, nearest first:");
          for (const mm of nm.slice(0, 20)) {
            const Qm = "player" === mm.kind ? `player "${mm.name||"?"}"` : mm.name && mm.name !== mm.kind ? `${mm.kind} "${mm.name}"` : mm.kind,
              am = Math.round(Om(mm));
            xm.push(`- ${Qm} at ${Ea(mm.position)}, ${am} block${1===am?"":"s"} away`)
          }
          nm.length > 20 && xm.push(`- and ${nm.length-20} more further away`)
        }
        return mm.droppedItems > 0 && xm.push(`${mm.droppedItems} dropped item${1===mm.droppedItems?" is":"s are"} on the ground nearby.`), xm.join("\n")
      }({
        game: null !== (xm = (0, qx.e)().gameNameWithVariation) && void 0 !== xm ? xm : null,
        position: Xm,
        health: null !== (Qm = cm.d.get("_health")) && void 0 !== Qm ? Qm : null,
        maxHealth: null !== (am = cm.d.get("_totalMaxHealth")) && void 0 !== am ? am : null,
        creative: !0 === cm.d.get("creative"),
        heldSlot: nm,
        slots: Om,
        nearby: mm.nearby(),
        droppedItems: mm.droppedItems()
      })
    }

    function Ma(mm) {
      if (null === mm || void 0 === mm || !mm.isCoreRunning) return null;
      const {
        api: xm,
        chunks: Qm,
        items: am,
        tables: Xm
      } = mm;
      return {
        playerFeet() {
          const mm = xm.gJ(xm.localId);
          return null !== mm && void 0 !== mm && mm.every(Number.isFinite) ? mm : null
        },
        chunkBlocks: mm => Qm.isLoaded(mm[0], mm[1], mm[2]) ? (mm, xm, am) => Qm.qY(mm, xm, am) : null,
        blockName: mm => Xm.nameOfId(mm),
        inventory: () => ({
          slots: am.playerItems().map((mm => mm ? {
            name: mm.name,
            amount: mm.amount
          } : null)),
          heldSlot: am.selectedSlot
        }),
        nearby() {
          const Qm = [];
          for (let Xm = 0; Xm < xm.idStr.length; Xm++) {
            var am;
            const Om = xm.idStr[Xm],
              nm = xm.serverIds[Xm],
              gm = xm.kinds[Xm];
            if (null === Om || xm.isLocal(nm) || gm >>> fm.c !== fm.q.Lifeform) continue;
            const Ym = xm.gJ(nm),
              cm = wa.f[gm & fm.e];
            Ym && void 0 !== cm && Qm.push({
              kind: "Player" === cm ? "player" : cm,
              name: null !== (am = mm.clientApi.getEntityName(Om)) && void 0 !== am ? am : null,
              position: Ym
            })
          }
          return Qm
        },
        droppedItems() {
          let mm = 0;
          for (let Qm = 0; Qm < xm.idStr.length; Qm++) null !== xm.idStr[Qm] && xm.kinds[Qm] >>> fm.c === fm.q.Item && mm++;
          return mm
        }
      }
    }
    const ia = {
        worldCodeAiChunk: mm => Promise.resolve(function(mm, xm) {
          if (!mm) return pa.c;
          const Qm = mm.playerFeet();
          if (!Qm) return "The player isn't in the world yet, so no blocks can be seen.";
          const am = Gm.g.vy,
            Xm = (0, Ia.l)(null !== xm && void 0 !== xm ? xm : Qm, am),
            Om = mm.chunkBlocks(Xm);
          return Om ? (0, Ia.e)(Xm, am, ((xm, Qm, am) => {
            const Xm = Om(xm, Qm, am);
            return 0 === Xm ? null : mm.blockName(Xm).split("|")[0]
          }), Qm) : `The chunk from ${Xm.join(" ")} isn't loaded: only chunks near the player are. The player's feet are at ${Qm.map(Math.floor).join(" ")}.`
        }(Ma((0, nm.g)()), mm)),
        worldCodeAiGameState: () => Promise.resolve(la(Ma((0, nm.g)())))
      },
      Wa = function(mm) {
        const xm = GQ(),
          am = GQ(),
          Xm = new Set,
          Om = new Set,
          nm = () => {
            var xm, Qm;
            return null !== (xm = null === (Qm = mm.runtime()) || void 0 === Qm ? void 0 : Qm.currentViewer) && void 0 !== xm ? xm : null
          };
        let gm = null,
          Ym = null;
        const cm = (mm, xm) => ({
            current: mm,
            watch(Qm) {
              let am = mm();
              return xm.add((() => {
                const xm = mm();
                xm !== am && (am = xm, Qm(xm))
              }))
            }
          }),
          Km = mm => ({
            watch: xm => (mm.add(xm), () => {
              mm.delete(xm)
            })
          }),
          Fm = mm => {
            const xm = nm(),
              Qm = null === xm || void 0 === xm ? void 0 : xm.view;
            xm && Qm && xm.seek(Math.max(0, Math.min(Qm.totalTicks - 1, Qm.Py + mm * Zm.Od)))
          },
          bm = {
            replay: cm((() => {
              var mm;
              const xm = nm(),
                Qm = null !== (mm = null === xm || void 0 === xm ? void 0 : xm.view) && void 0 !== mm ? mm : null;
              return null === xm || null === Qm || Qm.state === Zm.sd.None ? (gm = null, null) : (gm = (0, em.h)(gm, {
                id: xm.id,
                Py: Qm.Py,
                totalTicks: Qm.totalTicks,
                Ly: Zm.Od,
                playing: Qm.state === Zm.sd.Playing,
                speed: Qm.speed,
                cameraMode: Qm.cameraMode,
                freecam: "freecam" === Qm.cameraMode
              }), gm)
            }), xm),
            replayEdits: cm((() => {
              var mm;
              const xm = nm(),
                Qm = null !== (mm = null === xm || void 0 === xm ? void 0 : xm.view) && void 0 !== mm ? mm : null;
              return null === xm || null === Qm || Qm.state === Zm.sd.None ? (Ym = null, null) : (Ym = (0, em.h)(Ym, {
                cameraKeyframes: [...xm.keyframes],
                playbackMark: Qm.mark,
                fileName: xm.fileName,
                unsavedChanges: xm.unsavedChanges,
                suggestSaveAs: xm.suggestSaveAs
              }), Ym)
            }), xm),
            replayRecorder: cm((() => {
              var xm, Qm;
              return null !== (xm = null === (Qm = mm.runtime()) || void 0 === Qm ? void 0 : Qm.recorder.current) && void 0 !== xm ? xm : rQ.d.states.replayRecorder.current()
            }), am),
            replayVideoExporting: {
              current: SQ.c,
              watch: mm => (0, ym.n)("replayViewer|videoExportChanged", (() => {
                mm((0, SQ.c)())
              }))
            }
          },
          Vm = {
            replayUiActionRequested: Km(Om),
            replayViewerRequested: Km(Xm)
          },
          Dm = mm => {
            for (const xm of Xm) xm(mm)
          },
          um = () => {
            var am;
            !0 === (null === (am = nm()) || void 0 === am ? void 0 : am.isOpen) && Promise.all([Qm.e(140), Qm.e(94)]).then((() => Qm(65704))).then((Qm => {
              let {
                startWasmReplayVideoExport: am
              } = Qm;
              return am({
                viewer: nm,
                canvas: () => {
                  var xm, Qm;
                  return null !== (xm = null === (Qm = mm.canvas) || void 0 === Qm ? void 0 : Qm.call(mm)) && void 0 !== xm ? xm : null
                },
                watchViewer: xm.add,
                requestViewer: Dm
              })
            }), (mm => {
              console.error("Couldn't load the video export", mm), eQ.NotificationProvider.showAlertPopup({
                title: "Video export failed",
                subtitle: "Check your connection, then try again."
              })
            })).catch((mm => {
              console.error("The video export failed", mm)
            }))
          },
          Pm = {
            replayAction(mm) {
              if ((0, SQ.c)()) return;
              const xm = nm();
              switch (mm) {
                case "replaySkipBack":
                  Fm(-1);
                  break;
                case "replaySkipForward":
                  Fm(1);
                  break;
                case "replaySpeedUp":
                case "replaySpeedDown":
                  null !== xm && void 0 !== xm && xm.view && xm.setSpeed((0, oQ.k)(xm.view.speed, "replaySpeedUp" === mm ? "up" : "down"));
                  break;
                case "replayRecordKeyframe":
                  null === xm || void 0 === xm || xm.addKeyframe()
              }
            },
            setReplayPlaying(mm) {
              var xm, Qm;
              (0, SQ.c)() || (mm ? null === (xm = nm()) || void 0 === xm || xm.play() : null === (Qm = nm()) || void 0 === Qm || Qm.pause())
            },
            seekReplay(mm) {
              var xm;
              let {
                Py: Qm,
                ignorePlaybackMark: am
              } = mm;
              null === (xm = nm()) || void 0 === xm || xm.seek(Qm, null !== am && void 0 !== am && am)
            },
            setReplayCameraMode(mm) {
              var xm;
              null === (xm = nm()) || void 0 === xm || xm.setCameraMode(mm)
            },
            syncReplayCameraMode() {},
            setReplayCameraKeyframe(mm) {
              var xm;
              null === (xm = nm()) || void 0 === xm || xm.setKeyframe(mm)
            },
            moveReplayCameraKeyframe(mm) {
              var xm;
              let {
                from: Qm,
                to: am
              } = mm;
              null === (xm = nm()) || void 0 === xm || xm.moveKeyframe(Qm, am)
            },
            deleteReplayCameraKeyframes(mm) {
              var xm;
              let {
                start: Qm,
                end: am
              } = mm;
              null === (xm = nm()) || void 0 === xm || xm.deleteKeyframes(Qm, am)
            },
            setReplayPlaybackMark(mm) {
              var xm;
              null === (xm = nm()) || void 0 === xm || xm.setMark(mm)
            },
            playReplayFromStart() {
              var mm;
              null === (mm = nm()) || void 0 === mm || mm.playFromStart()
            },
            cropReplay(mm) {
              var xm, Qm;
              let {
                start: am,
                end: Xm
              } = mm;
              return !(0, SQ.c)() && (null !== (xm = null === (Qm = nm()) || void 0 === Qm ? void 0 : Qm.crop(am, Xm)) && void 0 !== xm && xm)
            },
            holdReplayForShaderPackFailure(mm) {
              const xm = nm();
              xm && (xm.holdForShaderPackFailure(), function(mm) {
                Qm.e(167).then((() => Qm(42585))).then((xm => {
                  let {
                    shaderPackPage: Qm
                  } = xm;
                  Qm.block(mm)
                })).catch((mm => {
                  console.warn("[bloxd-wasm-client] the shader pack could not be blocked", mm)
                }))
              }(mm))
            },
            exportReplayVideo() {
              um()
            },
            toggleRecording() {
              var xm;
              null === (xm = mm.runtime()) || void 0 === xm || xm.recorder.toggleRecording()
            },
            saveClip() {
              var xm;
              null === (xm = mm.runtime()) || void 0 === xm || xm.recorder.saveClip()
            },
            setRecorderPrefs(xm) {
              var Qm;
              let {
                clipping: am,
                clipSeconds: Xm
              } = xm;
              null === (Qm = mm.runtime()) || void 0 === Qm || Qm.recorder.setPrefs(am, Xm)
            },
            setReplayViewerOpen(xm) {
              var Qm;
              (0, Tx.d)(xm) && (null === (Qm = mm.runtime()) || void 0 === Qm || Qm.recorder.viewerShown(xm))
            },
            recordFlyingMiddleText(xm) {
              var Qm;
              let {
                content: am,
                BQ: Xm,
                angle: Om,
                pQ: nm
              } = xm;
              null === (Qm = mm.runtime()) || void 0 === Qm || Qm.recorder.recordFlyingText(JSON.stringify(am), Xm, Om, nm)
            },
            dragReplayCamera(xm) {
              var Qm;
              let {
                dx: am,
                dy: Xm
              } = xm;
              null === (Qm = mm.freecam()) || void 0 === Qm || Qm.drag(am, Xm)
            },
            moveReplayFreecam(xm) {
              var Qm;
              null === (Qm = mm.freecam()) || void 0 === Qm || Qm.move(xm)
            },
            holdReplayFreecamVertical(xm) {
              var Qm;
              let {
                action: am,
                held: Xm
              } = xm;
              null === (Qm = mm.freecam()) || void 0 === Qm || Qm.holdVertical(am, Xm)
            }
          },
          tm = mm => {
            var xm;
            const Qm = nm(),
              am = null !== (xm = null === Qm || void 0 === Qm ? void 0 : Qm.view) && void 0 !== xm ? xm : null;
            dQ.has(mm) ? (mm => {
              for (const xm of Om) xm(mm)
            })(mm) : sQ.has(mm) ? Pm.replayAction(mm) : "replayPlayPause" === mm ? Qm && am && am.state !== Zm.sd.None && Pm.setReplayPlaying(am.state !== Zm.sd.Playing) : "replayChangeCameraMode" === mm ? null === Qm || void 0 === Qm || Qm.cycleCameraMode() : "replayExit" === mm ? !0 === (null === Qm || void 0 === Qm ? void 0 : Qm.inPlayback) && (0, qx.m)((0, TQ.f)()) : "replayExportVideo" === mm && um()
          };
        let Jm = !1;
        return {
          states: bm,
          events: Vm,
          commands: Pm,
          lookups: {
            replayCamera() {
              var xm, Qm, am;
              return !0 !== (null === (xm = nm()) || void 0 === xm ? void 0 : xm.isOpen) ? null : null !== (Qm = null === (am = mm.cameraView) || void 0 === am ? void 0 : am.call(mm)) && void 0 !== Qm ? Qm : null
            },
            leaveGameReloadsPage() {
              var mm;
              return !0 === (null === (mm = nm()) || void 0 === mm ? void 0 : mm.inPlayback)
            }
          },
          feed: {
            viewerChanged: () => {
              var mm;
              const Qm = !0 === (null === (mm = nm()) || void 0 === mm ? void 0 : mm.inPlayback);
              Qm !== Jm && (Jm = Qm, ym.k.LK("connectedGameChanged")), xm.fire()
            },
            recorderChanged: am.fire,
            keyDown: mm => {
              var xm;
              switch (mm) {
                case "recordGame":
                  return void Pm.toggleRecording();
                case "recordClip":
                  return void((0, Tx.b)() || Pm.saveClip())
              }(0, SQ.c)() || ("replayViewerOpen" !== mm ? mm.startsWith("replay") && ((0, Tx.b)() || !0 === (null === (xm = nm()) || void 0 === xm ? void 0 : xm.inPlayback)) && tm(mm) : Dm("toggle"))
            }
          }
        }
      }({
        runtime: Xm.o,
        cameraView: () => {
          var mm;
          const xm = null === (mm = (0, nm.g)()) || void 0 === mm ? void 0 : mm.renderFrame;
          if (!xm) return null;
          const [Qm, am, Xm] = xm.cameraPosition, [Om, gm, Ym] = xm.cameraDirection;
          return {
            position: [Qm, am, Xm],
            direction: [Om, gm, Ym]
          }
        },
        canvas: () => {
          var mm, xm, Qm;
          return null !== (mm = null === (xm = (Qm = (0, Om.z)()).canvas) || void 0 === xm ? void 0 : xm.call(Qm)) && void 0 !== mm ? mm : null
        },
        freecam: Xm.l
      }),
      ja = {
        states: {
          ...Px,
          ...kx.m,
          ...Wa.states,
          ...UQ,
          ...mx
        },
        events: {
          ...tx,
          ...rm,
          ...kx.h,
          ...Em.b,
          ...RQ.g,
          ...Wa.events,
          ...NQ,
          ...Im.l
        },
        commands: {
          ...wm,
          ...Ax,
          ...sm,
          ...kx.e,
          ...DQ,
          ...CQ,
          ...Im.h,
          ...Cx,
          ...Wa.commands,
          ...WQ,
          ...xx,
          ...Xa,
          ...ox
        },
        queries: {
          ...kx.k,
          ...ia
        },
        lookups: {
          ...Zx,
          ...qm,
          ...RQ.i,
          ...Wa.lookups,
          ...Nm,
          ...kQ,
          ...aa,
          ...Qx
        }
      };

    function qa() {
      (0, gm.d)(Tm.l), (0, Xm.p)(Wa.feed), (0, Em.d)(), PQ(), jQ || (jQ = !0, (0, Tm.k)(Mm.n, (mm => {
        const xm = (0, Wm.f)(Mm.n, mm);
        (0, Wm.b)(xm) && ym.k.LK("showShopFromServer", {
          toggle: xm.Ha,
          mX: xm.mX
        }, !0)
      })), (0, Tm.k)(Am.Wc.OverShopInfo, (mm => {
        const xm = (0, Wm.j)(mm);
        (0, Wm.b)(xm) && ym.k.LK("overShopInfo", xm.info, !0)
      })), (0, Tm.k)(Am.Wc.ShowShopTutorial, (() => {
        ym.k.LK("showShopTutorial", null, !0)
      }))), pQ || (pQ = !0, (0, Tm.e)((() => {
        var mm;
        (0, wQ.resetLeaveEvents)(), null === (mm = lQ) || void 0 === mm || mm(), lQ = (0, Tm.c)() ? (0, EQ.m)(Tm.c) : null, (0, Tm.c)() || ym.k.GV()
      })), (0, Tm.k)(Am.Wc.SetCookie, (mm => {
        const xm = (0, Wm.j)(mm),
          Qm = (0, qx.e)().gameNameWithVariation;
        (0, Wm.b)(xm) && "string" === typeof xm.key && null !== Qm && (0, IQ.setCookie)(Qm, xm.key, xm.value)
      })), (0, Tm.k)(Am.Wc.LeaveValues, (mm => {
        const xm = (0, Wm.j)(mm);
        if ((0, Wm.b)(xm) && "string" === typeof xm.leaveEventType) {
          const {
            leaveEventType: mm,
            category: Qm,
            subCategory: am,
            value: Xm
          } = xm;
          (0, wQ.updateLeaveValue)({
            leaveEventType: mm,
            category: Qm,
            subCategory: am,
            value: Xm
          })
        }
      })), (0, Tm.k)(Am.Wc.CustomAnalyticsEvent, (mm => {
        const xm = (0, Wm.j)(mm);
        if ((0, Wm.b)(xm) && "string" === typeof xm.cat1) {
          const {
            cat1: mm,
            cat2: Qm,
            cat3: am,
            value: Xm
          } = xm;
          (0, wQ.logCustomAnalyticsEvent)({
            cat1: mm,
            cat2: Qm,
            cat3: am,
            value: Xm
          })
        }
      })), (0, Tm.k)(Am.Wc.ProgressionEvent, (mm => {
        const xm = (0, Wm.j)(mm);
        if ((0, Wm.b)(xm)) {
          const {
            type: mm,
            location1: Qm,
            location2: am,
            location3: Xm,
            score: Om
          } = xm;
          (0, wQ.logProgressionEvent)({
            type: mm,
            location1: Qm,
            location2: am,
            location3: Xm,
            score: Om
          })
        }
      })), (0, Tm.k)(Am.Wc.ResourceEvent, (mm => {
        const xm = (0, Wm.j)(mm);
        if ((0, Wm.b)(xm)) {
          const {
            type: mm,
            resourceType: Qm,
            amount: am,
            category: Xm,
            itemName: Om
          } = xm;
          (0, wQ.logResourceEvent)({
            type: mm,
            resourceType: Qm,
            amount: am,
            category: Xm,
            itemName: Om
          })
        }
      })), (0, Tm.k)(Am.Wc.LeaderboardResponse, (mm => {
        const xm = (0, Wm.j)(mm);
        if ((0, Wm.b)(xm)) {
          const {
            category: mm,
            timeframe: Qm,
            seeTop: am,
            data: Xm
          } = xm;
          ym.k.LK("leaderboardResponse", {
            category: mm,
            timeframe: Qm,
            seeTop: am,
            data: Xm
          })
        }
      })), (0, Tm.k)(Mm.t, (mm => {
        const xm = (0, Wm.f)(Mm.t, mm);
        "string" === typeof xm && (0, BQ.d)(mm.conn, xm)
      })), (0, Tm.k)(Mm.w, (mm => {
        const xm = (0, Wm.f)(Mm.w, mm);
        "string" === typeof xm && console.error(`[logErrorToConsole]: ${xm}`)
      }))), Lm(), (0, RQ.e)(), Lx || (Lx = !0, (0, Tm.k)(Mm.i, (mm => {
        const xm = (0, Wm.f)(Mm.i, mm);
        void 0 !== xm && (0, zx.p)(xm)
      }))), nQ(), Bx(), Ox || (Ox = !0, (0, Om.m)(nx)), am.gameBridge.attach(ja), Na()
    }
  },
  42114: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => nm,
      c: () => gm
    });
    var am = Qm(42122);
    let Xm = null,
      Om = null;

    function nm() {
      return Xm ??= Qm.e(87).then((() => Qm(45011))).catch((mm => {
        throw Xm = null, mm
      })), Xm
    }

    function gm() {
      return Om ??= Promise.all([nm(), (0, am.c)()]).then((mm => {
        let [xm] = mm;
        return xm
      }), (mm => {
        throw Om = null, mm
      })), Om
    }
  },
  10431: (mm, xm, Qm) => {
    function am(mm) {
      let xm = Om[mm];
      const Qm = mm.split(" ");
      if (Qm.splice(Qm.length - 2, 2), Qm.length > 0) {
        const mm = Qm.join(" "),
          am = Xm[mm];
        am && (xm = am)
      }
      return xm
    }
    Qm.d(xm, {
      e: () => Om,
      f: () => am
    });
    const Xm = {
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
      Om = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  42914: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => nm,
      d: () => Xm,
      g: () => Om,
      h: () => gm,
      i: () => Ym
    });
    var am = Qm(729);
    const Xm = "Plugin|LobbyPromo|Offer",
      Om = "Plugin|LobbyPromo|Open",
      nm = "Plugin|LobbyPromo|Close",
      gm = "lobbyPromoShown";

    function Ym(mm) {
      if (null === mm || "object" !== typeof mm) return null;
      const xm = mm.pack;
      return (0, am.x)(xm) ? {
        pack: xm
      } : null
    }
  },
  10594: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => am
    });
    const am = {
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
  39788: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => am,
      e: () => Xm
    });
    const am = "bedwarsQuickBuy",
      Xm = ["damage", "protection", "generator"]
  },
  8568: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => am
    });
    const am = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);