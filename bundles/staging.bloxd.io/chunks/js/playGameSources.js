export const id = 64;
export const ids = [64];
export const modules = {
  44325: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Gi,
      c: () => Wi,
      e: () => Ri
    });
    const ei = 6e3;

    function Ri(ii, ui) {
      return [Math.floor(ii[0] / ui) * ui, Math.floor(ii[1] / ui) * ui, Math.floor(ii[2] / ui) * ui]
    }

    function Wi(ii) {
      const ui = (null !== ii && void 0 !== ii ? ii : "").match(/-?\d+(?:\.\d+)?/g);
      return ui && ui.length >= 3 ? [Number(ui[0]), Number(ui[1]), Number(ui[2])] : null
    }

    function mi(ii, ui) {
      return ii === ui ? String(ii) : `${ii}-${ui}`
    }

    function li(ii, ui, Ui, ei) {
      const Ri = [];
      let Wi = new Map;
      for (let mi = ii[2]; mi < ii[2] + ui; mi++) {
        const li = new Map;
        let Gi = ii[0];
        for (; Gi < ii[0] + ui;) {
          const Ri = ei(Gi, Ui, mi);
          let Ii = Gi;
          for (; Ii + 1 < ii[0] + ui && ei(Ii + 1, Ui, mi) === Ri;) Ii++;
          if (null !== Ri) {
            const ii = `${Gi} ${Ii} ${Ri}`,
              ui = Wi.get(ii);
            ui ? (ui.z1 = mi, Wi.delete(ii), li.set(ii, ui)) : li.set(ii, {
              x0: Gi,
              x1: Ii,
              z0: mi,
              z1: mi,
              name: Ri
            })
          }
          Gi = Ii + 1
        }
        Ri.push(...Wi.values()), Wi = li
      }
      return Ri.push(...Wi.values()), Ri.sort(((ii, ui) => ii.z0 - ui.z0 || ii.x0 - ui.x0)).map((ii => `x${mi(ii.x0,ii.x1)} z${mi(ii.z0,ii.z1)} ${ii.name}`))
    }

    function Gi(ii, ui, Ui, Ri) {
      let Wi = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ei;
      const Gi = [ii[0] + ui - 1, ii[1] + ui - 1, ii[2] + ui - 1],
        Ii = null !== Ri && Ri.every(((ui, Ui) => Math.floor(ui) >= ii[Ui] && Math.floor(ui) <= Gi[Ui])),
        vi = [`The chunk from ${ii.join(" ")} to ${Gi.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
      null !== Ri && vi.push(`The player's feet are at ${Ri.map(Math.floor).join(" ")}, ${Ii?"in this chunk":"outside this chunk"}.`);
      const Si = [];
      for (let ei = ii[1]; ei <= Gi[1]; ei++) {
        const Ri = li(ii, ui, ei, Ui).join("; "),
          Wi = Si[Si.length - 1];
        (null === Wi || void 0 === Wi ? void 0 : Wi.boxes) === Ri ? Wi.to = ei : Si.push({
          from: ei,
          to: ei,
          boxes: Ri
        })
      }
      const Pi = Si.filter((ii => "" !== ii.boxes));
      0 === Pi.length && vi.push("It is all air.");
      let Di = vi.join("\n").length;
      for (const ei of Pi) {
        const ii = `y${mi(ei.from,ei.to)}: ${ei.boxes}`;
        if (Di += ii.length + 1, Di > Wi) {
          vi.push(`Cut short: the layers from y${ei.from} up aren't shown, as there are too many blocks.`);
          break
        }
        vi.push(ii)
      }
      return vi.join("\n")
    }
  },
  13291: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Ri
    });
    var ei = Ui(22);

    function Ri() {
      return !ei.c.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  42631: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => mi,
      e: () => Wi,
      g: () => Ri
    });
    const ei = [.25, .5, 1, 2, 4, 8, 16];

    function Ri(ii, ui) {
      const Ui = ei;
      let Ri = Ui.indexOf(ii);
      return -1 === Ri && (Ri = Ui.findIndex((ui => ui >= ii)), -1 === Ri && (Ri = Ui.length - 1)), "up" === ui ? Ui[Math.min(Ri + 1, Ui.length - 1)] : Ui[Math.max(Ri - 1, 0)]
    }

    function Wi(ii) {
      return ii <= ei[0]
    }

    function mi(ii) {
      return ii >= ei[ei.length - 1]
    }
  },
  13197: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => li,
      e: () => Wi,
      f: () => mi,
      j: () => Gi
    });
    var ei = Ui(2633);

    function Ri() {
      var ii, ui;
      return null !== (ii = null === (ui = ei.e.get("_spectatorHud")) || void 0 === ui ? void 0 : ui.watchingId) && void 0 !== ii ? ii : null
    }

    function Wi() {
      return null !== Ri()
    }

    function mi(ii) {
      return function() {
        Wi() || ii(...arguments)
      }
    }

    function li(ii, ui) {
      if (null === ii || void 0 === ii) return !1;
      const Ui = Ri();
      return null === Ui ? ui(ii) : `${ii}` === `${Ui}`
    }

    function Gi(ii) {
      let ui = Ri();
      return ei.e.subscribe("_spectatorHud", (() => {
        const Ui = Ri();
        Ui !== ui && (ui = Ui, ii(Ui))
      }))
    }
  },
  41748: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => li,
      g: () => mi
    });
    var ei = Ui(6602);
    let Ri = null,
      Wi = null;

    function mi() {
      return Wi ??= Ui.e(304).then((() => Ui(41578))).then((ii => {
        let {
          ITEM_SPRITES: ui,
          ITEM_SPRITES_WITHOUT_FILE: Ui,
          ITEM_FILES_WITHOUT_SPRITE: Wi
        } = ii;
        Ri = function(ii, ui, Ui) {
          const Ri = new Set,
            Wi = (0, ei.v)(ui);
          let mi = 0;
          for (const [ei, li] of ii.entries()) ei === Wi[mi] ? mi++ : Ri.add(li);
          if ("" !== Ui)
            for (const li of Ui.split(ei.r)) Ri.add(li);
          return Ri
        }(ui.split(ei.r), Ui, Wi)
      }), (ii => {
        throw Wi = null, ii
      })), Wi
    }

    function li(ii) {
      var ui, Ui;
      return null !== (ui = null === (Ui = Ri) || void 0 === Ui ? void 0 : Ui.has(ii)) && void 0 !== ui && ui
    }
  },
  8095: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => si,
      g: () => zi
    });
    var ei = Ui(1737),
      Ri = Ui(31);
    var Wi = Ui(171);
    var mi = Ui(458);
    var li = Ui(4500),
      Gi = Ui(8104),
      Ii = Ui(8131),
      vi = Ui(7912);
    class Si {
      constructor(ii, ui, Ui, ei, Ri, Wi) {
        this.id = ii, this.type = ui, this.parameters = Ui, this.tearDownNotification = ei, this.onDonePromise = Ri, this.resolveRequest = Wi
      }
    }
    const Pi = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class Di {
      constructor(ii, ui, Ui, ei, Ri, Wi) {
        this.id = ii, this.type = ui, this.parameters = Ui, this.resolveRequest = ei, this.onDonePromise = Ri, this.tearDownNotification = Wi, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const mi = zi[ui];
        if (!mi) throw console.error(`No QTE implementation registered for type: ${ui}`), new Error(`No QTE implementation registered for type: ${ui}`);
        this.implementation = new mi(Ui, (ii => {
          this.isCompleted = !0, this.resolveRequest(ii)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = Ri.h.subscribe("QTEMouseState", (ii => {
          let {
            isDown: ui
          } = ii;
          this.isCompleted || this.implementation.handleMouseInput(ui)
        })), this.stopInputActions = (0, Ii.f)((ii => {
          this.isCompleted || !Pi.has(ii.action) && !(0, Ii.c)(ii) || this.implementation.handleMouseInput(ii.down)
        })), this.tickSub = Ri.h.subscribe("noaTick", (ii => {
          if (this.isCompleted) return;
          const ui = ii / 1e3;
          this.implementation.handleTick(ui)
        })), this.stopShellTicks = (0, Gi.A)((() => {
          this.isCompleted || this.implementation.handleTick(li.r / 1e3)
        }))
      }
      cleanup() {
        var ii, ui;
        this.mouseSub && (Ri.h.unsubscribe(this.mouseSub), this.mouseSub = null), null === (ii = this.stopInputActions) || void 0 === ii || ii.call(this), this.stopInputActions = null, null === (ui = this.stopShellTicks) || void 0 === ui || ui.call(this), this.stopShellTicks = null, this.tickSub && (Ri.h.unsubscribe(this.tickSub), this.tickSub = null)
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
    const Zi = new ei.b,
      Xi = new Map;
    let Qi = null;
    const zi = {
      progressBar: class {
        constructor(ii, ui, Ui) {
          var ei, Ri, Wi, mi;
          this.resolveRequest = ui, this.tearDownNotification = Ui, this.progress = 0, this.NW = void 0, this.yW = void 0, this.KW = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const li = ii;
          this.NW = null !== (ei = li.NW) && void 0 !== ei ? ei : .075, this.yW = null !== (Ri = li.yW) && void 0 !== Ri ? Ri : 1, this.progress = null !== (Wi = li.fW) && void 0 !== Wi ? Wi : 30, this.KW = null !== (mi = li.KW) && void 0 !== mi && mi, this.parameters = li
        }
        handleMouseInput(ii) {
          ii && !this.isCompleted && (this.clickCount++, this.progress += this.yW, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.NW, this.KW && this.progress <= 0) this.complete(!1);
            else if (this.progress <= 0) this.progress = 0;
          else if (this.progress >= 100) return void this.complete(!0)
        }
        complete(ii) {
          this.isCompleted = !0, this.resolveRequest(ii)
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
        constructor(ii, ui, Ui) {
          var ei;
          this.resolveRequest = ui, this.tearDownNotification = Ui, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = ii, this.timeWindowMs = null !== (ei = this.parameters.FW) && void 0 !== ei ? ei : 3e3, this.startTime = Date.now()
        }
        handleMouseInput(ii) {
          if (!ii || this.isCompleted) return;
          Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
        }
        handleTick() {
          if (this.isCompleted) return;
          Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
        }
        complete(ii) {
          this.isCompleted = !0, this.resolveRequest(ii)
        }
        getState() {
          const ii = Date.now() - this.startTime,
            ui = Math.max(0, this.timeWindowMs - ii);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: ui,
              FW: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(ii, ui, Ui) {
          var ei;
          this.resolveRequest = ui, this.tearDownNotification = Ui, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const Ri = ii;
          this.parameters = {
            ...Ri,
            MW: Wi.c.clamp(Ri.MW, .05, 1)
          }, this.progress = null !== (ei = Ri.fW) && void 0 !== ei ? ei : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        handleMouseInput(ii) {
          this.isMouseDown = ii
        }
        handleTick(ii) {
          this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(ii))
        }
        updateMover() {
          this.ticksUntilDirectionChange--, (this.ticksUntilDirectionChange <= 0 || Math.abs(this.moverPosition - this.moverTarget) < .02) && this.pickNewMoverTarget();
          const ii = Math.sign(this.moverTarget - this.moverPosition);
          this.moverPosition += ii * this.parameters.bW * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const ii = Wi.c.clamp(1 - .7 * this.parameters.JW, 0, 1.4);
          return Math.floor(60 * ii + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.wW : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = Wi.c.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const ii = this.parameters.MW / 2,
            ui = ii,
            Ui = 1 - ii;
          this.catchZonePosition <= ui ? (this.catchZonePosition = ui, this.catchZoneVelocity = 0) : this.catchZonePosition >= Ui && (this.catchZonePosition = Ui, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const ii = this.parameters.MW / 2;
          return this.moverPosition >= this.catchZonePosition - ii && this.moverPosition <= this.catchZonePosition + ii
        }
        updateProgress(ii) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.BW * ii : this.progress -= this.parameters.pW * ii, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.KW && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
        }
        complete(ii) {
          this.isCompleted = !0, this.resolveRequest(ii)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              catchZonePosition: this.catchZonePosition,
              MW: this.parameters.MW,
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
        constructor(ii, ui, Ui) {
          var ei, Ri, mi, li, Gi;
          this.resolveRequest = ui, this.tearDownNotification = Ui, this.startTime = void 0, this.speed = void 0, this.im = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const Ii = ii;
          this.parameters = {
            ...Ii,
            speed: null !== (ei = Ii.speed) && void 0 !== ei ? ei : .5,
            im: Wi.c.clamp(Ii.im, .05, 1),
            label: null !== (Ri = Ii.label) && void 0 !== Ri ? Ri : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (mi = Ii.icon) && void 0 !== mi ? mi : null,
            scale: null !== (li = Ii.scale) && void 0 !== li ? li : 1,
            rotation: null !== (Gi = Ii.rotation) && void 0 !== Gi ? Gi : 0
          }, this.speed = this.parameters.speed, this.im = this.parameters.im, this.startTime = Date.now()
        }
        handleMouseInput(ii) {
          if (ii) {
            this.updateMarkerPosition();
            const ii = Math.abs(this.markerPosition - .5) <= this.im / 2;
            this.complete(ii)
          }
        }
        handleTick() {
          this.isCompleted || this.updateMarkerPosition()
        }
        updateMarkerPosition() {
          const ii = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
          this.markerPosition = ii <= .5 ? 2 * ii : 2 - 2 * ii
        }
        complete(ii) {
          this.isCompleted = !0, this.resolveRequest(ii)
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
        constructor(ii, ui, Ui) {
          this.resolveRequest = ui, this.tearDownNotification = Ui, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = ii, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(ii) {
          if (!ii || this.isCompleted) return;
          const ui = this.getOuterCircleProgress();
          if (ui <= this.parameters.Wm && ui >= -this.parameters.Wm) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.Um) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, mi.C)(this.parameters.lm) && this.misses > this.parameters.lm ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.Wm && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.Rm
        }
        complete(ii) {
          this.isCompleted = !0, this.resolveRequest(ii)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              outerCircleProgress: this.getOuterCircleProgress(),
              successes: this.successes,
              Um: this.parameters.Um,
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

    function Yi() {
      (0, vi.g)(li.x.Qte, Qi ? li.x.Qte : 0), Qi ? Ri.h.dS("qteStateUpdated", Qi.getState()) : Ri.h.dS("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class di {
      constructor(ii, ui) {
        this.resultPromise = ii, this.tearDownQTE = ui
      }
      static create(ii, ui, Ui) {
        const ei = Promise.race([ii, ui]);
        return new di(ei, Ui)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class si {
      static queueQTE(ii, ui, Ui) {
        let ei, Ri;
        const Wi = new Promise((ii => {
            ei = ii
          })),
          mi = new Promise((ii => {
            Ri = () => {
              ii("qteTornDown")
            }
          })),
          li = Promise.race([Wi, mi]).then((() => {})),
          Gi = new Si(ii, ui, Ui, Ri, li, ei);
        return Xi.set(ii, Gi), Zi.enqueue(Gi), Qi || this.processNextQTE(), di.create(Wi, mi, Ri)
      }
      static async processNextQTE() {
        if (Qi || Zi.isEmpty()) return void(Zi.isEmpty() && Qi && (Qi = null, Yi()));
        const ii = await Zi.dequeue();
        if (!Xi.has(ii.id)) return void await this.processNextQTE();
        Xi.delete(ii.id);
        const ui = new Di(ii.id, ii.type, ii.parameters, ii.resolveRequest, ii.onDonePromise, ii.tearDownNotification);
        Qi = ui, Yi();
        try {
          await ui.waitUntilDone()
        } catch (Ui) {
          console.error("Error while waiting for QTE to resolve:", Ui.stack)
        }
        Qi === ui && (Qi.cleanup(), Qi = null, Yi()), await this.processNextQTE()
      }
      static cancelQTE(ii) {
        if (Qi && Qi.id === ii) return Qi.tearDown(), Qi = null, Yi(), void this.processNextQTE();
        const ui = Xi.get(ii);
        ui && (Xi.delete(ii), ui.tearDownNotification())
      }
      static getCurrentState() {
        return Qi ? Qi.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        Qi && (Qi.tearDown(), Qi = null), Xi.forEach(((ii, ui) => {
          this.cancelQTE(ui)
        })), Zi.emptyQueue(), Xi.clear(), Yi()
      }
    }
  },
  13623: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Wi
    });
    let ei = null,
      Ri = null;

    function Wi() {
      return ei ??= Promise.all([Ui.e(307), Ui.e(1)]).then((() => Ui(44436))).then((ii => (Ri = ii, ii)), (ii => {
        throw ei = null, ii
      })), ei
    }
  },
  13180: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Ri
    });
    var ei = Ui(1529);

    function Ri(ii, ui) {
      var Ui, Ri;
      try {
        const Ui = (0, ei.c)();
        if ("function" === typeof Ui) {
          const ei = new Ui(ii, ui);
          if (ei.type === ii) return ei
        }
      } catch {}
      const Wi = document.createEvent("Event");
      return Wi.initEvent(ii, null !== (Ui = null === ui || void 0 === ui ? void 0 : ui.bubbles) && void 0 !== Ui && Ui, null !== (Ri = null === ui || void 0 === ui ? void 0 : ui.cancelable) && void 0 !== Ri && Ri), Wi
    }
  },
  44272: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      attachPlayGameSources: () => ER,
      playGameSources: () => HR
    });
    var ei = Ui(2616),
      Ri = Ui(42813),
      Wi = Ui(8104),
      mi = Ui(41913),
      li = Ui(44255),
      Gi = Ui(4547),
      Ii = Ui(2633);

    function vi(ii) {
      return (0, Gi.i)(Ii.e.get("_spectatorHud"), ii, Ii.e.get(ii))
    }
    var Si = Ui(31),
      Pi = Ui(2640);
    const Di = (0, Pi.m)((function() {
        var ii, ui, Ui, ei;
        return {
          health: null !== (ii = vi("_health")) && void 0 !== ii ? ii : null,
          maxHealth: null !== (ui = vi("_totalMaxHealth")) && void 0 !== ui ? ui : null,
          shield: null !== (Ui = vi("_shield")) && void 0 !== Ui ? Ui : null,
          maxShield: null !== (ei = vi("maxShield")) && void 0 !== ei ? ei : null
        }
      }), [], (0, Pi.k)("_health", "_totalMaxHealth", "_shield", "maxShield", "_spectatorHud")),
      Zi = [{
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

    function Xi(ii, ui) {
      return Zi[(ii ? 2 : 0) + (ui ? 1 : 0)]
    }
    const Qi = (0, Pi.m)((function() {
      var ii;
      return null !== (ii = vi("_aura")) && void 0 !== ii ? ii : null
    }), [], (0, Pi.k)("_aura", "_spectatorHud"));
    const zi = (0, Pi.d)("chatRemoved");
    class Yi {
      constructor() {
        this.shown = null, this.needed = null, this.neededSince = 0
      }
      update(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const Ui = this.shown;
        return ii !== this.needed && (this.needed = ii, this.neededSince = ui, null === ii && (this.shown = null)), this.shown !== this.needed && ui - this.neededSince > 200 && (this.shown = this.needed), this.shown !== Ui
      }
    }

    function di(ii) {
      return [{
        translationKey: `touchKeys:${ii}`
      }]
    }
    const si = {
      open: di("open"),
      close: di("close"),
      milk: di("milk"),
      shear: di("shear"),
      tame: di("tame"),
      feed: di("feed"),
      ride: di("ride")
    };
    var Oi = Ui(8128),
      ti = Ui(8120),
      Ti = Ui(43952),
      qi = Ui(43975),
      gi = Ui(44279),
      ri = Ui(43964);
    (0, ri.l)(Oi.Dc.Chat, (ii => {
      if (ii.payloadKind !== ti.Jc.Msgpack) return;
      const ui = function(ii) {
        if (null === ii || "object" !== typeof ii || !("content" in ii)) return null;
        const {
          chatMsgId: ui,
          worldCodeLineId: Ui,
          content: ei,
          chatterEId: Ri,
          chatterObjectsToReplay: Wi,
          worldCodeOutput: mi
        } = ii;
        return {
          serverChatMsgId: null !== ui && void 0 !== ui ? ui : void 0,
          worldCodeLineId: null !== Ui && void 0 !== Ui ? Ui : void 0,
          content: ei,
          chatterEId: void 0 === Ri || null === Ri ? void 0 : String(Ri),
          chatterObjectsToReplay: Wi,
          worldCodeOutput: null !== mi && void 0 !== mi ? mi : void 0
        }
      }((0, Ti.c)(ii.payload));
      null !== ui && Si.h.dS("chat", ui, !0)
    })), (0, ri.l)(Oi.Dc.ChatRemoved, (ii => {
      if (ii.payloadKind === ti.Jc.Msgpack) {
        const {
          chatMsgId: ui
        } = (0, Ti.c)(ii.payload);
        Si.h.dS("chatRemoved", ui, !0)
      }
    }));
    const ki = {
      chatReceived: (ji = function(ii) {
        var ui, Ui, ei;
        return {
          id: ii,
          name: null !== (ui = gi.f.getName(ii)) && void 0 !== ui ? ui : null,
          local: (0, qi.f)() === ii,
          profileEffect: null !== (Ui = null === (ei = (0, gi.i)(ii)) || void 0 === ei ? void 0 : ei.profileEffect) && void 0 !== Ui ? Ui : null
        }
      }, {
        watch: ii => (0, Si.k)("chat", (ui => {
          let {
            serverChatMsgId: Ui,
            worldCodeLineId: ei,
            content: Ri,
            chatterEId: Wi,
            chatterObjectsToReplay: mi,
            worldCodeOutput: li
          } = ui;
          null !== li && void 0 !== li && li.consoleOnly || ii({
            serverChatMsgId: null !== Ui && void 0 !== Ui ? Ui : null,
            worldCodeLineId: null !== ei && void 0 !== ei ? ei : null,
            content: Ri,
            author: Wi ? ji(Wi) : null,
            hiddenFromReplay: !0 === mi
          })
        }))
      }),
      chatRemoved: zi
    };
    var ji;
    const ni = {
      sendChatMessage(ii) {
        var ui, Ui;
        let {
          Bv: ei,
          channelName: Ri
        } = ii;
        return null !== (ui = null === (Ui = (0, mi.k)()) || void 0 === Ui ? void 0 : Ui.clientApi.sendChat(ei, Ri)) && void 0 !== ui && ui
      }
    };
    var Vi = Ui(914),
      Hi = Ui(43919),
      Ei = Ui(2573);
    const fi = [0, 0, 0],
      Ni = {
        codeBlockClickable(ii) {
          var ui;
          const Ui = (0, mi.k)();
          if (null === Ui || void 0 === Ui || !Ui.isSessionLive) return !1;
          const ei = Ui.api;
          if (0 !== (Hi.v.playerFlags(ei.apiView, 0) & Hi.yd.Crouching)) return !1;
          const Ri = ei.queries.directorEntity(ei.localId) >= Hi.Ab.BYTES ? ei.memoryData(ei.scratch(), Hi.Ab.BYTES, 8, "the local player's DirectorEntity") : null;
          if (null === Ri) return !1;
          for (let Wi = 0; Wi < 3; Wi++) fi[Wi] = Hi.Ab.feet(Ri, 0, Wi);
          return fi[1] += Hi.Ab.eyeHeight(Ri, 0),
            function(ii, ui, Ui) {
              return (0, Ei.m)(ii, ui) < Ui
            }(fi, ii, null !== (ui = Ii.e.get("blockReach")) && void 0 !== ui ? ui : Vi.e.xD)
        }
      },
      yi = {
        clickCodeBlock(ii) {
          var ui;
          null === (ui = (0, mi.k)()) || void 0 === ui || ui.clickCodeBlock(ii)
        }
      };
    var Ki = Ui(43935),
      ci = Ui(44288),
      oi = Ui(162);
    const Fi = ["description", "label"];
    var xi = Ui(8095),
      ai = Ui(43943),
      Ai = Ui(43931),
      Mi = Ui(43950);

    function bi(ii) {
      if (null === ii) return null;
      const ui = [];
      for (const Ui of ii) {
        const ii = Object.keys(Ui)[0];
        if ("Te" === ii) {
          const {
            str: ii,
            style: ei,
            clickableUrl: Ri
          } = Ui.Te, Wi = Object.keys(ii)[0], mi = ii[Wi];
          "string" !== Wi && "styledEntityName" !== Wi && "styledTranslatedText" !== Wi || ui.push({
            str: mi,
            style: ei,
            clickableUrl: Ri
          })
        } else ui.push(Ui[ii])
      }
      return ui
    }
    const Ji = {
      screenPos(ii) {
        var ui, Ui;
        return null !== (ui = null === (Ui = (0, mi.k)()) || void 0 === Ui ? void 0 : Ui.renderFrame.projectWorldPosToScreenPos(ii)) && void 0 !== ui ? ui : {
          x: 0,
          y: 0
        }
      }
    };
    let wi = !1;

    function Bi() {
      wi || (wi = !0, (0, ri.l)(Oi.Dc.ProgressBarUpdate, (ii => {
        const ui = (0, Mi.l)(ii);
        (0, Mi.e)(ui) && Si.h.dS("progressBarUpdate", ui, !0)
      })), (0, ri.l)(ai.u, (ii => {
        const ui = (0, Mi.h)(ai.u, ii);
        ui && Si.h.dS("middleScreenBarInitiate", {
          duration: ui.dR,
          sR: ui.sR,
          horizBarRemOffset: ui.tR
        }, !0)
      })), (0, ri.l)(Oi.Dc.RemoveMiddleScreenBar, (() => {
        Si.h.dS("middleScreenBarRemove")
      })), (0, ri.l)(ai.ab, (ii => {
        const ui = (0, Mi.h)(ai.ab, ii);
        if (ui) {
          var Ui;
          const ii = ui.Mu ? null === (Ui = (0, mi.k)()) || void 0 === Ui ? void 0 : Ui.renderFrame.projectDirectionToScreenPos(ui.Mu) : void 0;
          Si.h.dS("sendHitmarker", {
            kR: ui.kR,
            screenPos: ii
          }, !0)
        }
      })), (0, ri.l)(ai.fb, (ii => {
        const ui = (0, Mi.h)(ai.fb, ii);
        if (ui) {
          const {
            id: ii,
            position: Ui,
            style: ei,
            te: Ri,
            ge: Wi
          } = ui;
          Si.h.dS("setDirectionArrow", {
            id: ii,
            position: Ui,
            style: ei,
            text: bi(Ri),
            ge: Wi
          }, !0)
        }
      })), (0, ri.l)(ai.d, (ii => {
        const ui = (0, Mi.h)(ai.d, ii);
        ui && Si.h.dS("clearDirectionArrow", {
          id: ui.id
        }, !0)
      })), (0, ri.l)(ai.q, (ii => {
        const ui = (0, Mi.h)(ai.q, ii);
        ui && Si.h.dS("flyingMiddleMessage", {
          content: bi(ui.HR),
          ER: ui.ER,
          fR: ui.fR
        }, !0)
      })), (0, ri.l)(Oi.Dc.WorldVariation, (ii => {
        const ui = (0, Mi.l)(ii);
        if ("string" === typeof ui) {
          const ii = ui === oi.h ? null : {
            message: `Currently loaded as variation: ${ui}`,
            type: "Warning"
          };
          Si.h.dS("showPermanentBottomMessage", ii, !0)
        }
      })), (0, ri.l)(ai.G, (ii => {
        const ui = (0, Mi.h)(ai.G, ii);
        ui && function(ii, ui) {
          const {
            type: Ui,
            params: ei
          } = function(ii) {
            const ui = ii.type;
            return {
              type: ui,
              params: ii[ui]
            }
          }(ui), Ri = {
            ...ei
          };
          for (const Wi of Fi) Ri[Wi] && (Ri[Wi] = bi(Ri[Wi]));
          xi.c.queueQTE(ii, Ui, Ri).getResult().then((ui => {
            var Ui;
            "boolean" === typeof ui && (null === (Ui = (0, mi.k)()) || void 0 === Ui || Ui.send(Ai.e.QteResponse, {
              qteId: ii,
              qteResponse: ui
            }))
          }))
        }(ui.id, ui.nW)
      })), (0, ri.l)(ai.W, (ii => {
        const ui = (0, Mi.h)(ai.W, ii);
        "number" === typeof ui && xi.c.cancelQTE(ui)
      })), (0, ri.f)((() => {
        xi.c.reset()
      })), (0, ri.j)((() => {
        xi.c.reset()
      })), (0, ri.l)(Oi.Dc.EditItemCraftingRecipes, (ii => {
        const ui = (0, Mi.l)(ii);
        (0, Mi.e)(ui) && Si.h.dS("craftingRecipesEdited", {
          itemName: ui.craftingRecipeItemName,
          recipesForItem: ui.recipesForItem
        })
      })), (0, ri.l)(ai.S, (ii => {
        const ui = (0, Mi.h)(ai.S, ii);
        ui && Si.h.dS("craftingRecipesEdited", {
          itemName: ui.Gm,
          recipesForItem: []
        })
      })))
    }
    var Li = Ui(22);
    const Ci = [{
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

    function iu(ii) {
      return Hi.v.playerFlags(ii.api.apiView, 0)
    }
    const uu = {
        freeCamera: (0, qi.c)((ii => () => {
          const ui = ii.isSessionLive && 0 !== (iu(ii) & Hi.yd.FreeCamMoves),
            Ui = ii.freeCameraAllowed() && null === Li.c.get("scriptedCameraFacing");
          return Ci[(Ui ? 2 : 0) + (ui ? 1 : 0)]
        }), Ci[0], (ii => (0, Wi.w)(ii)))
      },
      Uu = {
        setFreeCameraMovesFly: ii => {
          var ui;
          null === (ui = (0, mi.k)()) || void 0 === ui || ui.setFreeCameraMovesFly(ii)
        }
      },
      eu = {
        freeCameraPos: () => {
          const ii = (0, mi.k)();
          return null !== ii && void 0 !== ii && ii.isSessionLive && ii.renderFrame.hasView && 0 !== (iu(ii) & Hi.yd.FreeCam) ? ii.renderFrame.cameraPosition : null
        }
      };
    var Ru = Ui(2591);
    let Wu = !1,
      mu = !1;

    function lu() {
      const ii = (0, mi.k)();
      if (null === ii || void 0 === ii || !ii.isSessionLive) return void(Wu = !1);
      const ui = 0 !== (Hi.v.playerFlags(ii.api.apiView, 0) & Hi.yd.FreeCam);
      ui !== Wu && (Wu = ui, function(ii) {
        var ui, Ui;
        const ei = (0, Ru.m)(null !== (ui = null === (Ui = Ru.x.toggleFreeCam) || void 0 === Ui ? void 0 : Ui[0]) && void 0 !== ui ? ui : null);
        Si.h.dS("showBottomMessage", {
          message: `Free Camera ${ii?"Enabled":"Disabled"}${ei?` - Press ${ei} to toggle`:""}`,
          timeoutLength: 2e3,
          type: "Warning"
        })
      }(ui))
    }
    var Gu = Ui(171),
      Iu = Ui(9997);
    var vu = Ui(44291),
      Su = Ui(43973);
    const Pu = {
      interactPrompt: null,
      blockText: null,
      neededTool: null
    };
    let Du = "off";

    function Zu(ii) {
      var ui;
      return null === ii ? null : {
        label: null !== (ui = (0, vu.e)(ii, "interactionPrompt")) && void 0 !== ui ? ui : null
      }
    }
    const Xu = new Map([
      [Hi.tc.Open, {
        label: si.open
      }],
      [Hi.tc.Close, {
        label: si.close
      }],
      [Hi.tc.Milk, {
        label: si.milk
      }],
      [Hi.tc.Shear, {
        label: si.shear
      }],
      [Hi.tc.Tame, {
        label: si.tame
      }],
      [Hi.tc.Feed, {
        label: si.feed
      }],
      [Hi.tc.Ride, {
        label: si.ride
      }]
    ]);
    class Qu {
      constructor() {
        this.target = Pu, this.ov = Hi.Wc, this.optionName = null, this.pickaxe = new Yi
      }
      read(ii) {
        var ui;
        const Ui = Hi.v.targetBlockId(ii.api.apiView, 0);
        Ui !== this.ov && (this.ov = Ui, this.optionName = Ui === Hi.Wc ? null : `${ii.tables.getMetaInfo(Ui).rootName}CrosshairText`);
        const ei = null === this.optionName ? null : null !== (ui = ii.tables.getClientOption(this.optionName)) && void 0 !== ui ? ui : null;
        this.pickaxe.update(function(ii, ui) {
          var Ui, ei, Ri;
          if (0 === (Hi.v.playerFlags(ii.api.apiView, 0) & Hi.yd.Breaking) || ui === Hi.Wc || 0 === ui) return null;
          const {
            tables: Wi
          } = ii;
          if (!0 === Wi.getClientOption("creative")) return null;
          const mi = Wi.nameOfId(ui),
            li = null === (Ui = ii.items.held()) || void 0 === Ui ? void 0 : Ui.name,
            Gi = null !== (ei = Wi.getItemStat(mi, "harvestLevel")) && void 0 !== ei ? ei : 0;
          return (0, Gu.vc)({
            blockHarvestType: Wi.getDefaultItemStat(mi, "harvestType"),
            blockHarvestLevel: Wi.getDefaultItemStat(mi, "harvestLevel"),
            harvestLevel: Gi,
            heldToolType: void 0 === li ? void 0 : Wi.getDefaultItemStat(li, "harvests"),
            heldToolLevel: void 0 === li ? void 0 : Wi.getDefaultItemStat(li, "level")
          }) && null !== (Ri = Iu.p[Gi]) && void 0 !== Ri ? Ri : null
        }(ii, Ui)), ii.watchPromptPick(Du);
        const Ri = "touch" === Du ? function(ii) {
          var ui;
          const Ui = ii.interactLabel;
          return Ui === Hi.tc.Entity ? Zu(ii.promptEntity) : Ui === Hi.tc.TameWith ? {
            label: (ei = ii.tables.nameOfId(ii.interactIcon), [{
              translationKey: "touchKeys:tameWith"
            }, " ", {
              icon: ei
            }])
          } : null !== (ui = Xu.get(Ui)) && void 0 !== ui ? ui : null;
          var ei
        }(ii) : Zu(ii.promptEntity);
        return this.target = (0, Pi.p)(this.target, {
          interactPrompt: Ri,
          blockText: ei,
          neededTool: this.pickaxe.shown
        }), this.target
      }
    }
    let zu = null;
    const Yu = {
        current: () => {
          var ii, ui;
          return null !== (ii = null === (ui = zu) || void 0 === ui ? void 0 : ui.target) && void 0 !== ii ? ii : Pu
        },
        watch: ii => {
          let ui = null;
          const Ui = (0, qi.j)((Ui => {
            const ei = new Qu;
            ui = ei, zu = ei;
            let Ri = ei.read(Ui);
            ii(Ri);
            const mi = (0, Wi.A)((() => {
              const ui = ei.read(Ui);
              ui !== Ri && (Ri = ui, ii(ui))
            }));
            return () => {
              mi(), Ui.watchPromptPick("off")
            }
          }));
          return () => {
            Ui(), zu === ui && (zu = null)
          }
        }
      },
      du = new class {
        constructor() {
          let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          this.shown = 0, this.lastReadAt = 0, this.breakingSince = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY, this.settleMs = void 0, this.settleMs = ii
        }
        read(ii, ui, Ui) {
          const ei = Math.max(this.lastReadAt, this.lastBreakingAt + 200),
            Ri = Math.max(0, this.shown - Math.max(0, ii - ei) / 1500);
          if (ui) {
            ii - this.lastBreakingAt > 200 && (this.breakingSince = ii), this.lastBreakingAt = ii;
            const ui = Math.min(1, Math.max(0, Ui));
            this.shown = ii - this.breakingSince < this.settleMs ? Math.min(Ri, ui) : ui
          } else this.shown = Ri;
          return this.lastReadAt = ii, this.shown
        }
        reset() {
          this.shown = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY
        }
      }(100);
    const su = {
        health: Di,
        aura: Qi,
        hotbar: Su.b.states.hotbar,
        heldItemAim: Su.b.states.heldItemAim,
        crouching: (0, qi.c)((ii => function(ii) {
          const ui = () => 0 !== (Hi.v.playerFlags(ii.apiView, 0) & Hi.yd.Crouching);
          return {
            current: ui,
            watch(ii) {
              let Ui = ui();
              return (0, Wi.w)((() => {
                const ei = ui();
                ei !== Ui && (Ui = ei, ii(ei))
              }))
            }
          }
        }(ii.api).current), !1, (ii => (0, Wi.w)(ii))),
        flight: (0, qi.c)((ii => () => function(ii) {
          const ui = Hi.v.playerFlags(ii.apiView, 0);
          return Xi(0 !== (ui & Hi.yd.CanFly), 0 !== (ui & Hi.yd.Flying))
        }(ii.api)), Xi(!1, !1), (ii => (0, Wi.w)(ii))),
        gliderBoostFuel: (0, qi.c)((ii => () => Hi.v.gliderBoostFuel(ii.api.apiView, 0)), 0, (ii => (0, Wi.w)(ii))),
        crosshairTarget: Yu
      },
      Ou = {
        hotbarSlotRequested: Su.b.events.hotbarSlotRequested,
        hotbarScrolled: Su.b.events.hotbarScrolled,
        numberKeyPressed: Su.b.events.numberKeyPressed,
        shotDamageToShow: (tu = ii => !0 === (0, vu.e)(ii, "showDamageAmounts"), {
          watch: ii => (0, Si.k)("shotPlayer", (ui => {
            let {
              playerId: Ui,
              damage: ei,
              wasCrit: Ri,
              distance: Wi
            } = ui;
            tu(Ui) && ii({
              damage: ei,
              wasCrit: Ri,
              distance: Wi
            })
          }))
        })
      };
    var tu;
    const Tu = {
        selectHotbarSlot: Su.b.commands.selectHotbarSlot,
        setCrosshairInteractPrompt: ii => {
          Du = ii
        }
      },
      qu = {
        momentumFrac: function() {
          var ii, ui, Ui;
          const ei = (0, mi.k)(),
            Ri = null === ei || void 0 === ei || null === (ii = ei.items.held()) || void 0 === ii || null === (ui = ii.attributes) || void 0 === ui || null === (Ui = ui.customAttributes) || void 0 === Ui ? void 0 : Ui.enchantments;
          if (null === ei || null === Ri || void 0 === Ri || !Ri.Momentum) return du.reset(), 0;
          const Wi = ei.api.apiView,
            li = 0 !== (Hi.v.playerFlags(Wi, 0) & Hi.yd.Breaking);
          return du.read(performance.now(), li, Hi.v.momentumFrac(Wi, 0))
        }
      };
    var hu = Ui(43924);
    const gu = {
      lobbyManage(ii) {
        var ui;
        null === (ui = (0, mi.k)()) || void 0 === ui || ui.send(Ai.e.LobbyManage, ii)
      }
    };
    var ru = Ui(780),
      ku = Ui(42232),
      ju = Ui(13291),
      nu = Ui(2190),
      Vu = Ui(4500),
      Hu = Ui(8131);
    let Eu = !1;

    function fu(ii) {
      Eu = ii
    }

    function Nu() {
      "inGame" !== Li.c.get("gameState") || (0, nu.q)() || Si.h.dS("ctrlCrouchWithoutFullscreen")
    }
    let yu = !1;
    const Ku = {
        OpenEmoteWheel: () => {
          fu(!0), yu = !0, queueMicrotask((() => {
            yu && (yu = !1, Si.h.dS("requestEmoteWheelHoldOpen"))
          }))
        },
        ToggleFullCoordinateOverlay: () => {
          Si.h.dS("toggleFullCoordinateOverlay")
        },
        KeyYPressed: () => {
          (0, ku.e)() || Si.h.dS("YKeyPressed")
        },
        KeyXPressed: () => {
          (0, ku.e)() || Si.h.dS("XKeyPressed")
        },
        CtrlCrouch: Nu,
        "primary-fire": () => {
          Si.h.dS("mouseState", {
            lv: ru.d.DownFirePrimary,
            isDown: !0
          })
        },
        "alt-fire": () => {
          Si.h.dS("mouseState", {
            lv: ru.d.DownFireSecondary,
            isDown: !0
          })
        },
        TouchHold: () => {
          Si.h.dS("mouseState", {
            lv: ru.d.TouchDownLong,
            isDown: !0
          })
        }
      },
      cu = {
        OpenEmoteWheel: () => {
          fu(!1), yu ? (yu = !1, (0, ju.e)() || Si.h.dS("requestEmoteWheelHoldOpen")) : Si.h.dS("requestEmoteWheelHoldRelease")
        },
        CtrlCrouch: Nu,
        "primary-fire": () => {
          Si.h.dS("mouseState", {
            lv: ru.d.UpFirePrimary,
            isDown: !1
          })
        },
        "alt-fire": () => {
          Si.h.dS("mouseState", {
            lv: ru.d.UpFireSecondary,
            isDown: !1
          })
        },
        TouchDig: () => {
          Si.h.dS("mouseState", {
            lv: ru.d.UpFirePrimary,
            isDown: !1
          })
        }
      };
    let ou = !1;

    function Fu() {
      ou || (ou = !0, (0, Hu.f)((ii => {
        if ((0, Ri.b)()) return;
        const ui = (0, Hu.c)(ii) ? "primary-fire" : ii.action;
        var Ui;
        if (ii.down) {
          if (0 === (ii.flags & Vu.b.Synthetic)) {
            var ei;
            null === (ei = Ku[ui]) || void 0 === ei || ei.call(Ku)
          }
        } else null === (Ui = cu[ui]) || void 0 === Ui || Ui.call(cu)
      })))
    }
    var xu = Ui(476),
      au = Ui(1329),
      Au = Ui(121),
      Mu = Ui(4578),
      bu = Ui(45),
      Ju = Ui(44098),
      wu = Ui(44294),
      Bu = Ui(1771),
      pu = Ui(4528);
    let Lu = !1;
    const Cu = {
      sendCodeCollab(ii) {
        var ui;
        null === (ui = (0, mi.k)()) || void 0 === ui || ui.send(Ai.e.CodeCollab, (0, Ai.r)(ii), (0, pu.j)(ii))
      }
    };
    var iU = Ui(4597),
      uU = Ui(13180);
    let UU = null,
      eU = !1,
      RU = null;

    function WU() {
      return "inGame" === Li.c.get("gameState") && !(0, ku.e)()
    }
    const mU = {
        OpenInventory: ii => {
          (0, nu.M)(ii, "inventory", (0, hu.m)())
        },
        OpenShop: ii => {
          UU && WU() && (0, nu.T)(ii, xu.r.SHOP, !UU.shopIsEmpty(Ii.e.get("shopInfo")))
        },
        OpenLobbyLeaderboard: ii => {
          var ui, Ui;
          WU() && (0, nu.W)(ii, (0, iU.c)({
            lobbyLeaderboardInfo: Ii.e.get("lobbyLeaderboardInfo"),
            lobbyManage: Ii.e.get("lobbyManage")
          }), null !== (ui = null === (Ui = UU) || void 0 === Ui ? void 0 : Ui.getClientGameLeaderboardKey()) && void 0 !== ui ? ui : null)
        },
        OpenTasksAndLeaderboard: ii => {
          var ui;
          const Ui = null === (ui = UU) || void 0 === ui ? void 0 : ui.getClientGameMapKey();
          Ui ? (0, nu._)(ii, !0, Ui) : (0, nu.M)(ii, "retentionFeatures", !(!Ii.e.get("_tasks") && !Ii.e.get("_availableLeaderboards")))
        },
        OpenInviteLink: Mu.c,
        OpenCodeEditor: ii => {
          WU() && function(ii) {
            const ui = (0, mi.k)(),
              Ui = null !== ui && void 0 !== ui && ui.isSessionLive ? ui.api : null,
              ei = Ui ? Ui.bY(Ui.localId) : null;
            (0, nu.$)(ii, null !== ei && (0, pu.f)((0, Bu.b)()), (() => {
              (0, pu.p)(ei, "key")
            }))
          }(ii)
        },
        HideUi: () => {
          Si.h.dS("showUi", !1)
        }
      },
      lU = {
        HideUi: () => {
          Si.h.dS("showUi", !0)
        }
      };

    function GU() {
      eU || (eU = !0, Ui.e(229).then((() => Ui(65220))).then((ii => {
        UU = ii
      }), (ii => {
        console.error("[bloxd-wasm-client] the menu keys' checks did not load", ii)
      })), (0, Ju.L)((ii => {
        ii || !(0, Ju.i)() || (0, Au.isMobile)() || !bu.i.getItem("disableFullscreen") || (0, nu.q)() || (au.h.openEscMenu(), (0, wu.f)())
      })), (0, Hu.f)((ii => {
        let {
          action: ui,
          down: Ui,
          press: ei
        } = ii;
        var Wi, mi;
        (0, Ri.b)() || (Ui ? null === (Wi = mU[ui]) || void 0 === Wi || Wi.call(mU, function(ii) {
          var ui;
          if (0 === ii || (null === (ui = RU) || void 0 === ui ? void 0 : ui.press) !== ii) {
            const ui = {
              press: ii,
              event: (0, uU.b)("inputAction")
            };
            RU = ui, queueMicrotask((() => {
              RU === ui && (RU = null)
            }))
          }
          return RU.event
        }(ei)) : null === (mi = lU[ui]) || void 0 === mi || mi.call(lU))
      })))
    }

    function IU(ii) {
      let {
        taskId: ui,
        progress: Ui
      } = ii;
      const ei = Ii.e.get("_tasks");
      null !== ei && void 0 !== ei && ei[ui] && Ii.e.apply({
        _tasks: {
          ...ei,
          [ui]: {
            ...ei[ui],
            progress: Ui
          }
        }
      })
    }
    Si.h.subscribe("clientTaskProgress", (ii => {
      IU(ii)
    }));
    var vU = Ui(764),
      SU = Ui(138),
      PU = Ui(1755),
      DU = Ui(2013),
      ZU = Ui(42208);
    var XU = Ui(1803),
      QU = Ui(1537);
    const zU = new Map;

    function YU() {
      Si.h.dS("clearUiRequests");
      for (const ii of zU.values()) ii.tearDownNotification();
      zU.clear()
    }
    const dU = {
      completeTask(ii) {
        var ui;
        null === (ui = (0, mi.k)()) || void 0 === ui || ui.send(Ai.e.CompleteTask, (0, Ai.t)(ii))
      },
      setServerCookie(ii) {
        var ui;
        let {
          key: Ui,
          value: ei
        } = ii;
        null === (ui = (0, mi.k)()) || void 0 === ui || ui.send(Ai.e.GeneralCookieSet, (0, Ai.C)({
          wG: Ui,
          pG: ei
        }))
      },
      achievementRequest(ii) {
        var ui;
        null === (ui = (0, mi.k)()) || void 0 === ui || ui.send(Ai.e.AchievementRequest, (0, Ai.g)(JSON.stringify(ii)))
      },
      answerUiRequest(ii) {
        var ui;
        let {
          id: Ui,
          accepted: ei
        } = ii;
        null === (ui = (0, mi.k)()) || void 0 === ui || ui.send(Ai.e.UiRequestResp, (0, Ai.hb)({
          zv: Ui,
          Yv: ei,
          dv: 5
        }))
      },
      chooseRewardedAd(ii) {
        var ui;
        let {
          id: Ui,
          accepted: ei
        } = ii;
        null === (ui = (0, mi.k)()) || void 0 === ui || ui.send(Ai.e.UiRequestResponded, (0, Ai.eb)({
          id: Ui,
          accepted: ei
        }))
      },
      answerCreatorPurchase(ii) {
        var ui;
        null === (ui = (0, mi.k)()) || void 0 === ui || ui.send(Ai.e.CreatorPurchaseAnswer, (0, Ai.v)(ii))
      },
      requestLeaderboard(ii) {
        var ui;
        let {
          category: Ui,
          timeframe: ei,
          seeTop: Ri
        } = ii;
        null === (ui = (0, mi.k)()) || void 0 === ui || ui.send(Ai.e.LeaderboardRequest, {
          category: Ui,
          timeframe: ei,
          seeTop: Ri
        })
      }
    };
    let sU = !1;

    function OU() {
      sU || (sU = !0, (0, ri.l)(ai.j, (ii => {
        const ui = (0, Mi.h)(ai.j, ii);
        "string" === typeof ui && Promise.resolve().then((() => Ui(5493))).then((ii => {
          let {
            onCosmeticPackGranted: Ui
          } = ii;
          Ui(ui)
        }))
      })), (0, ri.l)(ai.db, (ii => {
        const ui = (0, Mi.h)(ai.db, ii);
        "number" === typeof ui && Si.h.dS("serverUpdating", Date.now() + ui, !0)
      })), (0, ri.l)(ai.F, (ii => {
        const ui = (0, Mi.h)(ai.F, ii);
        if ((0, Mi.e)(ui)) {
          const {
            qi: ii,
            gi: Ui
          } = ui;
          ! function(ii) {
            let {
              qi: ui,
              gi: Ui
            } = ii;
            const ei = null !== ui && void 0 !== ui ? ui : (0, Bu.b)().gameNameWithVariation;
            (0, vU.D)(ei) && ((0, ZU.l)(), (0, PU.jb)((() => {
              console.log("Received matchmaking order from game server to game", ui), (0, Li.h)("inGameReplay"), (0, DU.navigatePreserveSearch)((0, SU.b)(ei, null !== Ui && void 0 !== Ui ? Ui : void 0))
            }), "video_start"))
          }({
            qi: "string" === typeof ii ? ii : null,
            gi: "string" === typeof Ui ? Ui : null
          })
        }
      })), (0, ri.l)(Oi.Dc.NewUiRequest, (ii => {
        const ui = (0, Mi.l)(ii);
        (0, Mi.e)(ui) && "number" === typeof ui.id && (0, Mi.e)(ui.clientParameters) && function(ii, ui) {
          Si.h.dS("newUiRequest", {
            id: ii,
            clientParameters: ui
          }, !0)
        }(ui.id, ui.clientParameters)
      })), (0, ri.l)(ai.Z, (ii => {
        const ui = (0, Mi.h)(ai.Z, ii);
        "number" === typeof ui && function(ii) {
          Si.h.dS("removeUiRequest", ii, !0);
          const ui = zU.get(ii);
          ui && (ui.tearDownNotification(), zU.delete(ii))
        }(ui)
      })), (0, ri.j)(YU), (0, ri.l)(Oi.Dc.UiRequestPopup, (ii => {
        const ui = (0, Mi.l)(ii);
        if ((0, Mi.e)(ui) && "number" === typeof ui.id && ("string" === typeof ui.text || (0, Mi.e)(ui.text) && "string" === typeof ui.text.translationKey)) {
          const ii = ui.id;
          ! function(ii, ui, Ui, Ri) {
            const Wi = "string" === typeof ui ? {
                translationKey: ui
              } : ui,
              mi = XU.NotificationProvider.showPromptPopup({
                title: Wi.translationKey,
                textOpts: {
                  title: (0, QU.m)(Wi.params, ei.gameBridge.latest("hiddenPlayerNames"))
                },
                confirmText: "general:yes",
                cancelText: "general:no",
                tone: Ui ? "destructive" : "default",
                unlockPointerKey: "uiRequestPopup"
              });
            zU.set(ii, mi), mi.getResult().then((ui => {
              zU.delete(ii), "notificationTornDown" !== ui && Ri(ui)
            }))
          }(ii, ui.text, !0 === ui.destructive, (ui => {
            dU.answerUiRequest({
              id: ii,
              accepted: ui
            })
          }))
        }
      })), (0, ri.l)(Oi.Dc.TopRightHelper, (ii => {
        const ui = (0, Mi.l)(ii);
        void 0 !== ui && Si.h.dS("TopRightHelper", ui, !0)
      })), (0, ri.l)(Oi.Dc.TaskProgress, (ii => {
        const ui = (0, Mi.l)(ii);
        (0, Mi.e)(ui) && "string" === typeof ui.taskId && "number" === typeof ui.progress && IU({
          taskId: ui.taskId,
          progress: ui.progress
        })
      })))
    }
    const tU = Vi.e.cD / 2,
      TU = [tU, -tU, -tU, -tU, tU, tU, -tU, tU],
      qU = [0, 0, 0];

    function hU(ii, ui, Ui) {
      for (let ei = 0; ei < ii.length; ei += 2)
        if (ii[ei] === ui && ii[ei + 1] === Ui) return !0;
      return !1
    }
    const gU = {
      blocksStandingOn: function() {
        const ii = (0, mi.k)();
        if (null === ii) return [];
        const {
          api: ui,
          chunks: Ui,
          tables: ei
        } = ii;
        if (!ui.readPosition(ui.localId, qU)) return [];
        const [Ri, Wi, li] = qU, Gi = Math.ceil(Wi) - 1, Ii = [], vi = [];
        for (let mi = 0; mi < TU.length; mi += 2) {
          const ii = Ri + TU[mi],
            ui = li + TU[mi + 1];
          if (Number.isInteger(ii) || Number.isInteger(ui)) continue;
          const Wi = Math.floor(ii),
            Si = Math.floor(ui);
          if (hU(vi, Wi, Si)) continue;
          const Pi = Ui.ov(Wi, Gi, Si);
          ei.isSolidBlockId(Pi) && (vi.push(Wi, Si), Ii.push(ei.nameOfId(Pi)))
        }
        return Ii
      },
      dropAhead: function() {
        const ii = (0, mi.k)();
        return null !== ii && 0 !== (Hi.v.playerFlags(ii.api.apiView, 0) & Hi.yd.DropAhead)
      }
    };
    var rU = Ui(42631),
      kU = Ui(44070),
      jU = Ui(10475),
      nU = Ui(43981);
    const VU = new Set(["replayLoad", "replaySave", "replaySaveAs", "replayTimelineZoomIn", "replayTimelineZoomOut"]),
      HU = new Set(["replaySkipBack", "replaySkipForward", "replaySpeedUp", "replaySpeedDown", "replayRecordKeyframe"]);

    function EU() {
      const ii = new Set;
      return {
        add: ui => (ii.add(ui), () => {
          ii.delete(ui)
        }),
        fire() {
          for (const ui of ii) ui()
        }
      }
    }
    const fU = Object.freeze([]);

    function NU(ii, ui) {
      let Ui, {
        rereads: ei,
        followLocalId: Ri
      } = ui;
      const mi = () => (Ui = (0, Pi.p)(Ui, ii()), Ui);
      return {
        current: mi,
        watch(ii) {
          const ui = (0, gi.c)((ui => {
            ei(ui) && ii(mi())
          }));
          if (!Ri) return ui;
          let Ui = (0, qi.f)();
          const li = (0, Wi.A)((() => {
            const ui = (0, qi.f)();
            ui !== Ui && (Ui = ui, ii(mi()))
          }));
          return () => {
            ui(), li()
          }
        }
      }
    }
    const yU = {
        players: NU((function() {
          const ii = gi.f.ids(),
            ui = {};
          for (const Wi of ii) {
            var Ui, ei, Ri;
            ui[Wi] = {
              name: null !== (Ui = gi.f.getName(Wi)) && void 0 !== Ui ? Ui : null,
              ranks: null !== (ei = gi.f.getSetting(Wi, "ranks")) && void 0 !== ei ? ei : fU,
              cosmetics: null !== (Ri = (0, gi.i)(Wi)) && void 0 !== Ri ? Ri : null
            }
          }
          return {
            ids: ii,
            byId: ui,
            localId: (0, qi.f)()
          }
        }), {
          rereads: ii => "roster" !== ii.kind || ii.members || ii.settings.has("ranks"),
          followLocalId: !0
        }),
        lobbyLeaderboardRows: NU((function() {
          const ii = {};
          for (const Ri of gi.f.ids()) {
            var ui, Ui, ei;
            ii[Ri] = {
              colour: null !== (ui = gi.f.getSetting(Ri, "colorInLobbyLeaderboard")) && void 0 !== ui ? ui : null,
              values: null !== (Ui = gi.f.getSetting(Ri, "lobbyLeaderboardValues")) && void 0 !== Ui ? Ui : null,
              tags: null !== (ei = gi.f.getSetting(Ri, "lobbyLeaderboardTags")) && void 0 !== ei ? ei : null
            }
          }
          return ii
        }), {
          rereads: function(ii) {
            if ("roster" !== ii.kind) return "reset" === ii.kind;
            const {
              members: ui,
              settings: Ui
            } = ii;
            return ui || Ui.has("colorInLobbyLeaderboard") || Ui.has("lobbyLeaderboardValues") || Ui.has("lobbyLeaderboardTags")
          },
          followLocalId: !1
        })
      },
      KU = {
        cosmeticsUpdated: {
          watch: ii => (0, gi.c)((ui => {
            if ("cosmetics" !== ui.kind) return;
            const Ui = (0, qi.f)();
            ii(ui.updates.map((ii => {
              let {
                mU: ui,
                lU: ei,
                GU: Ri
              } = ii;
              return {
                local: ui === Ui,
                lU: ei,
                GU: Ri
              }
            })))
          }))
        }
      };
    var cU = Ui(6083),
      oU = Ui(2365),
      FU = Ui(1198),
      xU = Ui(44161);
    let aU = !1,
      AU = null;
    var MU = Ui(39341),
      bU = Ui(42478);
    const JU = {
      setShopOpen(ii) {
        var ui;
        null === (ui = (0, mi.k)()) || void 0 === ui || ui.send(Ai.e.ShopMenuChanged, (0, Ai.Y)(ii))
      },
      buyShopItem(ii) {
        var ui;
        let {
          categoryKey: Ui,
          itemKey: ei,
          userInput: Ri
        } = ii;
        null === (ui = (0, mi.k)()) || void 0 === ui || ui.send(Ai.e.ItemBought, {
          categoryKey: Ui,
          itemKey: ei,
          shopVersion: Ii.e.get("_shopVersion"),
          userInput: Ri
        })
      },
      saveBedwarsQuickBuy(ii) {
        var ui;
        let {
          pins: Ui
        } = ii;
        null === (ui = (0, mi.k)()) || void 0 === ui || ui.clientApi.sendMessageToServer(MU.e, {
          bedwarsQuickBuyPins: Ui
        })
      },
      setLobbyPromoShown(ii) {
        var ui;
        null === (ui = (0, mi.k)()) || void 0 === ui || ui.clientApi.sendMessageToServer(bU.j, {
          shown: ii
        })
      }
    };
    let wU = !1;
    var BU = Ui(7912);
    const pU = Vu.x.LookFrozen | Vu.x.ClicksSuppressed;

    function LU(ii, ui) {
      var Ui;
      null !== (Ui = (0, mi.k)()) && void 0 !== Ui && Ui.send(ii, ui) || console.warn(`[bloxd-wasm-client] message ${ii} not sent: no live game or the core's command ring is full`)
    }(0, ri.l)(ai.gb, (ii => {
      const ui = (0, Mi.h)(ai.gb, ii);
      void 0 !== ui && Si.h.dS("setDiscordReportKey", ui)
    }));
    const CU = {
      ignorePlayer(ii) {
        LU(Ai.e.IgnoreUser, (0, Ai.G)({
          uI: ii
        }))
      },
      reportPlayer(ii) {
        let {
          playerId: ui,
          chatMsgId: Ui,
          contextChatMsgIds: ei,
          policy: Ri,
          details: Wi
        } = ii;
        LU(Ai.e.UserReport, (0, Ai.pb)({
          xv: ui,
          av: Ui,
          policy: Ri,
          GI: Wi,
          Av: ei
        }))
      },
      reportWorldCodeChat(ii) {
        let {
          chatMsgId: ui,
          policy: Ui,
          details: ei
        } = ii;
        LU(Ai.e.UserReport, (0, Ai.pb)({
          xv: "",
          av: ui,
          policy: Ui,
          GI: ei,
          Av: []
        }))
      },
      requestDiscordReportKey(ii) {
        LU(Ai.e.ReqDiscordReportKey, (0, Ai.S)(ii))
      },
      reportLobbyOrGame(ii) {
        let {
          target: ui,
          policy: Ui,
          details: ei
        } = ii;
        "customGame" === ui ? LU(Ai.e.CustomGameReport, (0, Ai.z)({
          policy: Ui,
          GI: ei
        })) : LU(Ai.e.LobbyReport, (0, Ai.K)({
          policy: Ui,
          GI: ei
        }))
      },
      updateMyCosmetic(ii) {
        LU(Ai.e.UpdateMyCosmetic, (0, Ai.nb)(ii))
      },
      holdEmoteWheel(ii) {
        !ii || Eu ? (0, BU.g)(pU, ii ? pU : 0) : Si.h.dS("requestEmoteWheelHoldRelease")
      }
    };
    var ie = Ui(44303),
      ue = Ui(10003);
    const Ue = [0, 0, 0],
      ee = [0, 0, 0],
      Re = [0, 0, 0],
      We = {
        blockAtViewPoint(ii) {
          let {
            x: ui,
            y: Ui
          } = ii;
          const ei = (0, mi.k)();
          if (null === ei || void 0 === ei || !ei.renderFrame.hasView) return null;
          const {
            renderFrame: Ri,
            clientApi: Wi,
            api: li
          } = ei;
          let Gi = 0;
          return function(ii, ui, Ui, ei, Ri, Wi) {
            const mi = [Math.floor(ui[0]), Math.floor(ui[1]), Math.floor(ui[2])],
              li = [0, 0, 0],
              Gi = [1 / 0, 1 / 0, 1 / 0],
              Ii = [1 / 0, 1 / 0, 1 / 0];
            for (let Pi = 0; Pi < 3; Pi++) li[Pi] = Math.sign(Ui[Pi]), 0 !== li[Pi] && (Ii[Pi] = Math.abs(1 / Ui[Pi]), Gi[Pi] = (mi[Pi] + (li[Pi] > 0 ? 1 : 0) - ui[Pi]) / Ui[Pi]);
            let vi = 0,
              Si = Math.abs(Ui[0]) > Math.abs(Ui[1]) ? 0 : 1;
            for (Math.abs(Ui[2]) > Math.abs(Ui[Si]) && (Si = 2); vi <= ei;) {
              if (ii(mi[0], mi[1], mi[2])) return Ri[0] = mi[0], Ri[1] = mi[1], Ri[2] = mi[2], Wi[0] = 0, Wi[1] = 0, Wi[2] = 0, Wi[Si] = -li[Si], !0;
              Si = Gi[0] < Gi[1] ? 0 : 1, Gi[2] < Gi[Si] && (Si = 2), vi = Gi[Si], mi[Si] += li[Si], Gi[Si] += Ii[Si]
            }
            return !1
          }(((ii, ui, Ui) => (Gi = Wi.getBlockId(ii, ui, Ui), 0 !== Gi)), Ri.cameraPosition, function(ii, ui, Ui, ei) {
            const Ri = 2 * ui - 1,
              Wi = 1 - 2 * Ui,
              mi = ii(0) - Ri * ii(3),
              li = ii(4) - Ri * ii(7),
              Gi = ii(8) - Ri * ii(11),
              Ii = ii(1) - Wi * ii(3),
              vi = ii(5) - Wi * ii(7),
              Si = ii(9) - Wi * ii(11);
            ei[0] = li * Si - Gi * vi, ei[1] = Gi * Ii - mi * Si, ei[2] = mi * vi - li * Ii;
            const Pi = ei[0] * ii(3) + ei[1] * ii(7) + ei[2] * ii(11) < 0 ? -1 : 1,
              Di = Math.hypot(ei[0], ei[1], ei[2]) * Pi;
            return ei[0] /= Di, ei[1] /= Di, ei[2] /= Di, ei
          }((ii => Hi.v.viewProj(li.apiView, 0, ii)), ui, Ui, Ue), 128, ee, Re) ? {
            pos: [ee[0], ee[1], ee[2]],
            normal: [Re[0], Re[1], Re[2]],
            name: (0, ue.j)(Gi)
          } : null
        }
      },
      me = {
        setBlockHighlight(ii) {
          var ui;
          null === (ui = (0, mi.k)()) || void 0 === ui || ui.setBlockHighlight(ii)
        }
      };
    var le = Ui(2622),
      Ge = Ui(44188),
      Ie = Ui(44143),
      ve = Ui(44311),
      Se = Ui(2789),
      Pe = Ui(952);
    const De = {
        icon: ".EntireInventoryWrapper .InvenBodyRight .InvenItem .DrawnBlockIcon",
        fallbackRem: 4,
        asked: new Set
      },
      Ze = {
        icon: ".EntireInventoryWrapper .LazyLoadedItemWrapper .InvenItem .DrawnBlockIcon",
        fallbackRem: .9 * De.fallbackRem,
        asked: new Set
      },
      Xe = 2e3,
      Qe = 4;
    let ze = [],
      Ye = !1,
      de = !1,
      se = !1;
    const Oe = new Set,
      te = [];
    let Te = 0,
      qe = null;

    function he() {
      return Ye && (0, Ge.i)()
    }

    function ge() {
      let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ei.gameBridge.latest("inventory");
      if (se && !de) {
        for (const Ui of ii.player) {
          var ui;
          if (null !== Ui) re(null !== (ui = Ui.icon) && void 0 !== ui ? ui : Ui.name, De)
        }
        for (const ii of [...Hi.L, ...ze]) re(ii, Ze);
        je()
      }
    }

    function re(ii, ui) {
      ui.asked.has(ii) || Oe.has(ii) || ("model" === ei.gameBridge.lookup("itemIcon", ii).kind ? (ui.asked.add(ii), te.push({
        name: ii,
        slot: ui
      })) : Oe.add(ii))
    }

    function ke(ii) {
      ze = ii, ge()
    }

    function je() {
      !se || de || null !== qe || 0 === te.length || Te >= Qe || (qe = (0, Pe.f)((() => {
        qe = null;
        const ii = te.shift();
        void 0 !== ii && se && (Te++, async function(ii, ui) {
          var Ui, Ri;
          if (await (0, Ge.t)(), !se) return void ui.asked.delete(ii);
          if (!(0, Ge.i)()) return void(de = !0);
          const Wi = window.devicePixelRatio,
            mi = null !== (Ui = null === (Ri = document.querySelector(ui.icon)) || void 0 === Ri ? void 0 : Ri.getBoundingClientRect().width) && void 0 !== Ui ? Ui : 0,
            li = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
            Gi = Math.round((mi > 0 ? mi : ui.fallbackRem * li) * Wi);
          try {
            await ei.gameBridge.query("blockIcon", {
              name: ii,
              size: Gi,
              lineWidth: (0, Se.b)(Wi)
            }) || ui.asked.delete(ii)
          } catch {
            ui.asked.delete(ii)
          }
        }(ii.name, ii.slot).finally((() => {
          Te--, je()
        })), je())
      }), {
        timeoutMs: Xe
      }))
    }
    var ne = Ui(9990),
      Ve = Ui(8158);
    const He = "particle-",
      Ee = new Set(Ve.d);

    function fe(ii) {
      return Ee.has(ii)
    }
    var Ne = Ui(44318),
      ye = Ui(6599),
      Ke = Ui(6602);
    let ce = null,
      oe = null;

    function Fe(ii) {
      const ui = ii.startsWith(Ke.i),
        Ui = ii.startsWith(Ke.k),
        [ei, Ri = ei, Wi = ei] = (ui ? ii.slice(Ke.i.length) : Ui ? ii.slice(Ke.k.length) : ii).split(Ke.g);
      return {
        top: ei,
        left: Ri,
        right: Wi,
        half: ui,
        pane: Ui
      }
    }

    function xe(ii) {
      const ui = null === ce ? void 0 : (0, ye.c)(ii),
        Ui = void 0 === ui ? 0 : ce.codes[ui];
      return 0 === Ui ? void 0 : ce.pool[Ui - 1]
    }
    var ae = Ui(6591),
      Ae = Ui(13623);
    let Me = null,
      be = null;

    function Je(ii) {
      var ui, Ui;
      return null !== (ui = null === (Ui = be) || void 0 === Ui ? void 0 : Ui.drawnBlockModelIconUrl(ii)) && void 0 !== ui ? ui : null
    }
    var we = Ui(44094),
      Be = Ui(44195);
    let pe = null,
      Le = !1,
      Ce = null,
      iR = null,
      uR = null;

    function UR() {
      return pe ??= Ui.e(9).then((() => Ui(39557))).then((ii => (Le && (Le = !1, (0, le.d)()), {
        rotated: ii.rotatedBlockTextures,
        animated: ii.animatedBlockTextures,
        layout: ii
      })), (ii => (pe = null, Le = !0, console.warn("[bloxd-wasm-client] the built block atlas did not load, so block icons with no file of their own stay blank", ii), null))), pe
    }
    async function eR() {
      if (null === Ce) {
        iR ??= async function() {
          try {
            const [ii, ui] = await Promise.all([UR(), (0, we.b)()]);
            null !== ii && (Ce = new Be.d(ui, ii.layout))
          } catch (ii) {
            console.warn("[blockIcon] icons draw from texture files: the built atlas's texture names did not load", ii)
          }
        }();
        const ii = iR;
        uR ??= new Promise((ui => {
          const Ui = setTimeout(ui, 250);
          ii.then((() => {
            clearTimeout(Ui), ui()
          }))
        })), await uR
      }
      return Ce
    }
    var RR = Ui(41723),
      WR = Ui(41744);
    const mR = "item:";
    let lR = null,
      GR = null,
      IR = null,
      vR = !1;

    function SR() {
      return vR || (vR = !0, (Me ??= Ui.e(3).then((() => Ui(65235))).then((ii => (be = ii, !0)), (ii => (console.warn("Block model icons failed to load, so model blocks show their flat sprite", ii), !1))), Me).then((ii => {
        ii && (0, le.d)()
      }))), IR ??= Promise.all([(0, ae.h)(), (oe ??= Ui.e(0).then((() => Ui(65233))).then((ii => {
        let {
          BLOCK_FACE_RUNS: ui,
          BLOCK_FACES: Ui,
          MAX_FACE_ITEM_ID: ei
        } = ii;
        ce = {
          codes: (0, Ke.y)(ui, ei + 1),
          pool: Ui.split(Ke.r).map(Fe)
        }
      }), (ii => {
        throw oe = null, ii
      })), oe), (0, WR.e)(), Ui.e(288).then((() => Ui(39328)))]).then((ii => {
        let [, , ui, Ui] = ii;
        ui.followBundledTextures(), lR = ui, GR = Ui, (0, le.d)()
      }), (ii => {
        IR = null, console.warn("[bloxd-wasm-client] the item icon tables did not load, so item icons stay blank", ii)
      })), IR
    }

    function PR(ii) {
      var ui, Ui;
      return null !== (ui = null === (Ui = (0, RR.k)()) || void 0 === Ui ? void 0 : Ui.textureUrl(ii)) && void 0 !== ui ? ui : lR.itemSpriteUrl(ii)
    }

    function DR(ii) {
      var ui, Ui;
      return null !== (ui = null === (Ui = (0, RR.k)()) || void 0 === Ui ? void 0 : Ui.textureUrl(ii)) && void 0 !== ui ? ui : null
    }

    function ZR(ii) {
      var ui;
      return null !== (ui = DR(ii)) && void 0 !== ui ? ui : lR.blockTextureUrl(ii)
    }

    function XR(ii) {
      var ui;
      return null !== (ui = (0, ae.e)(ii)) && void 0 !== ui ? ui : ii
    }

    function QR(ii) {
      const ui = (0, RR.k)();
      return null !== ui && (null !== ui.textureUrl(XR(ii)) || function(ii) {
        var ui, Ui;
        return null !== (ui = null === (Ui = be) || void 0 === Ui ? void 0 : Ui.blockModelIconModels(ii)) && void 0 !== ui ? ui : [ii]
      }(ii).some((ii => null !== ui.modelUrl(ii))))
    }

    function zR(ii) {
      return void 0 !== (0, ye.c)(ii) ? ii : /^[1-9][0-9]*$/.test(ii) ? (0, ye.d)(Number(ii)) : void 0
    }

    function YR(ii) {
      var ui;
      if (ii.startsWith(mR)) {
        var Ui;
        const ui = (0, ae.e)(ii.slice(5));
        return null !== (Ui = void 0 === ui ? null : PR(ui)) && void 0 !== Ui ? Ui : lR.notFoundUrl()
      }
      return null !== (ui = lR.particleUrl(ii)) && void 0 !== ui ? ui : lR.notFoundUrl()
    }

    function dR(ii, ui) {
      let {
        half: Ui,
        pane: ei
      } = ui;
      return ei ? "PaneBlock" : "StairsBlock" === ii ? ii : Ui ? "SlabBlock" : "CubeBlock"
    }
    const sR = {
        async blockIcon(ii) {
          var ui;
          let {
            name: Ui,
            size: ei,
            lineWidth: Ri
          } = ii;
          await SR();
          const Wi = null !== (ui = zR(Ui)) && void 0 !== ui ? ui : Ui,
            mi = function(ii, ui, Ui) {
              return null !== be && be.hasBlockModelIcon(ii) ? be.getBlockModelIconUrl(ii, ui, Ui) : null
            }(Wi, ei, Ri);
          if (null !== mi) return mi;
          const li = xe(Wi),
            Gi = (0, ye.c)(Wi),
            Ii = void 0 === Gi || null === GR ? void 0 : GR.itemTypeNameOf(Gi);
          if (null === lR || void 0 === li) return "";
          const vi = await eR(),
            Si = [li.top, li.left, li.right].some((ii => null === ZR(ii))),
            Pi = Si ? await UR() : null;
          if (Si && null === Pi) return "";
          const Di = ii => {
              var ui;
              const Ui = DR(ii);
              if (null !== Ui) return Ui;
              const ei = function(ii, ui) {
                var Ui, ei, Ri;
                return null !== (Ui = null !== (ei = null !== (Ri = ZR(ii)) && void 0 !== Ri ? Ri : null === ui || void 0 === ui ? void 0 : ui.rotated[ii]) && void 0 !== ei ? ei : null === ui || void 0 === ui ? void 0 : ui.animated[ii]) && void 0 !== Ui ? Ui : lR.notFoundUrl()
              }(ii, Pi);
              return null !== (ui = null === vi || void 0 === vi ? void 0 : vi.cell(ii, ei)) && void 0 !== ui ? ui : ei
            },
            Zi = {
              top: Di(li.top),
              left: Di(li.left),
              right: Di(li.right),
              itemType: dR(Ii, li)
            },
            Xi = (0, RR.i)(),
            Qi = 0 === Xi ? Wi : `${Wi}#${Xi}`;
          return (await (0, Ae.d)()).drawBlockIconUrl(Qi, ei, Ri, (() => Zi))
        }
      },
      OR = {
        itemIcon: function(ii) {
          var ui, Ui, Ri, Wi;
          if (null === lR) return SR(), ei.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(ii);
          if (fe(ii)) return {
            kind: "icon",
            url: null !== (Ui = null !== (Ri = null === (Wi = (0, RR.k)()) || void 0 === Wi ? void 0 : Wi.textureUrl(ii)) && void 0 !== Ri ? Ri : lR.ingameIconUrl(ii)) && void 0 !== Ui ? Ui : lR.notFoundUrl()
          };
          if (ii.startsWith(He)) return {
            kind: "icon",
            url: YR(ii.slice(9))
          };
          if (0 === (0, ye.h)()) return (0, Ne.d)(), ei.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(ii);
          const mi = null !== (ui = zR(ii)) && void 0 !== ui ? ui : ii,
            li = (0, ye.c)(mi),
            Gi = void 0 === li ? void 0 : GR.itemTypeNameOf(li);
          if (void 0 !== xe(mi)) return {
            kind: "drawnBlock"
          };
          const Ii = function(ii) {
            var ui;
            return null !== (ui = PR(XR(ii))) && void 0 !== ui ? ui : lR.notFoundUrl()
          }(mi);
          if (function(ii) {
              return null !== be && be.hasBlockModelIcon(ii)
            }(mi) && !QR(mi)) return {
            kind: "model",
            url: Ii,
            drawn: Je(mi)
          };
          if ("Gun" === Gi) return {
            kind: "gun",
            url: Ii
          };
          if (void 0 !== li && "GrayscaleArmour" === GR.itemTypeOf(li) || Object.hasOwn(ne.d, mi)) {
            var vi;
            const ui = null !== (vi = (0, ne.f)(ii)) && void 0 !== vi ? vi : (0, ne.f)(mi);
            if (ui) return {
              kind: "item",
              url: Ii,
              tint: ui
            }
          }
          return {
            kind: "item",
            url: Ii
          }
        },
        hasIcon: function(ii) {
          return void 0 !== zR(ii) || fe(ii) || ii.startsWith(He)
        },
        isItemName: function(ii) {
          return void 0 !== zR(ii)
        }
      };

    function tR() {
      (0, ei.installPageSources)({
        commands: {
          ...ei.DEFAULT_CLIENT_PAGE_SOURCES.commands,
          setChunkAddDistance: Ie.l,
          prewarmCreativeIcons: ke
        },
        queries: sR,
        lookups: {
          ...ei.DEFAULT_CLIENT_PAGE_SOURCES.lookups,
          ...OR,
          lT: Ie.e,
          drawCallStats: ve.g,
          iconsDrawAhead: he
        }
      }), (0, le.d)(), SR(), (0, Au.isWebKit)() || (0, Ge.t)(), Ye || (Ye = !0, Si.h.subscribe("gameJoined", (() => {
        var ii;
        se = !1, null === (ii = qe) || void 0 === ii || ii(), qe = null;
        for (const {
            name: ui,
            slot: Ui
          }
          of te.splice(0)) Ui.asked.delete(ui)
      })), Si.h.subscribe("gamePlayable", (() => {
        se = !0, ge()
      })), ei.gameBridge.subscribe("inventory", ge), ei.gameBridge.subscribe("itemIconsVersion", (() => {
        Oe.clear(), ge()
      })))
    }
    var TR = Ui(442),
      qR = Ui(44325);

    function hR(ii) {
      return ii.map(Math.floor).join(" ")
    }

    function gR(ii) {
      return null === ii.amount || 1 === ii.amount ? ii.name : `${ii.amount} ${ii.name}`
    }
    var rR = Ui(43984);

    function kR(ii) {
      var ui, Ui, ei;
      if (!ii) return rR.h;
      const Ri = ii.playerFeet();
      if (!Ri) return "The player isn't in the world yet, so nothing in it can be seen.";
      const {
        slots: Wi,
        heldSlot: mi
      } = ii.inventory();
      return function(ii) {
        const ui = [];
        null !== ii.game && ui.push(`Game: ${ii.game}.`);
        const Ui = null === ii.health ? "" : `, health ${Math.round(ii.health)}${null===ii.maxHealth?"":` of ${Math.round(ii.maxHealth)}`}`;
        ui.push(`The player (the creator) stands at ${hR(ii.position)}${Ui}, ${ii.creative?"in":"not in"} creative mode.`);
        const ei = ii.slots[ii.heldSlot];
        ui.push(ei ? `Holding (slot ${ii.heldSlot}): ${gR(ei)}.` : `Holding nothing (slot ${ii.heldSlot} is empty).`);
        const Ri = ii.slots.flatMap(((ii, ui) => ii ? [`slot ${ui}: ${gR(ii)}`] : []));
        ui.push(Ri.length > 0 ? `Inventory: ${Ri.join(", ")}.` : "Inventory: empty.");
        const Wi = ui => Math.hypot(ui.position[0] - ii.position[0], ui.position[1] - ii.position[1], ui.position[2] - ii.position[2]),
          mi = [...ii.nearby].sort(((ii, ui) => Wi(ii) - Wi(ui)));
        if (0 === mi.length) ui.push("No other players or mobs are near enough to see.");
        else {
          ui.push("Near them, nearest first:");
          for (const ii of mi.slice(0, 20)) {
            const Ui = "player" === ii.kind ? `player "${ii.name||"?"}"` : ii.name && ii.name !== ii.kind ? `${ii.kind} "${ii.name}"` : ii.kind,
              ei = Math.round(Wi(ii));
            ui.push(`- ${Ui} at ${hR(ii.position)}, ${ei} block${1===ei?"":"s"} away`)
          }
          mi.length > 20 && ui.push(`- and ${mi.length-20} more further away`)
        }
        return ii.droppedItems > 0 && ui.push(`${ii.droppedItems} dropped item${1===ii.droppedItems?" is":"s are"} on the ground nearby.`), ui.join("\n")
      }({
        game: null !== (ui = (0, Bu.b)().gameNameWithVariation) && void 0 !== ui ? ui : null,
        position: Ri,
        health: null !== (Ui = Ii.e.get("_health")) && void 0 !== Ui ? Ui : null,
        maxHealth: null !== (ei = Ii.e.get("_totalMaxHealth")) && void 0 !== ei ? ei : null,
        creative: !0 === Ii.e.get("creative"),
        heldSlot: mi,
        slots: Wi,
        nearby: ii.nearby(),
        droppedItems: ii.droppedItems()
      })
    }

    function jR(ii) {
      if (null === ii || void 0 === ii || !ii.isCoreRunning) return null;
      const {
        api: ui,
        chunks: Ui,
        items: ei,
        tables: Ri
      } = ii;
      return {
        playerFeet() {
          const ii = ui.bY(ui.localId);
          return null !== ii && void 0 !== ii && ii.every(Number.isFinite) ? ii : null
        },
        chunkBlocks: ii => Ui.isLoaded(ii[0], ii[1], ii[2]) ? (ii, ui, ei) => Ui.ov(ii, ui, ei) : null,
        blockName: ii => Ri.nameOfId(ii),
        inventory: () => ({
          slots: ei.playerItems().map((ii => ii ? {
            name: ii.name,
            amount: ii.amount
          } : null)),
          heldSlot: ei.selectedSlot
        }),
        nearby() {
          const Ui = [];
          for (let Ri = 0; Ri < ui.idStr.length; Ri++) {
            var ei;
            const Wi = ui.idStr[Ri],
              mi = ui.serverIds[Ri],
              li = ui.kinds[Ri];
            if (null === Wi || ui.isLocal(mi) || li >>> Hi.b !== Hi.r.Lifeform) continue;
            const Gi = ui.bY(mi),
              Ii = TR.f[li & Hi.f];
            Gi && void 0 !== Ii && Ui.push({
              kind: "Player" === Ii ? "player" : Ii,
              name: null !== (ei = ii.clientApi.getEntityName(Wi)) && void 0 !== ei ? ei : null,
              position: Gi
            })
          }
          return Ui
        },
        droppedItems() {
          let ii = 0;
          for (let Ui = 0; Ui < ui.idStr.length; Ui++) null !== ui.idStr[Ui] && ui.kinds[Ui] >>> Hi.b === Hi.r.Item && ii++;
          return ii
        }
      }
    }
    const nR = {
        worldCodeAiChunk: ii => Promise.resolve(function(ii, ui) {
          if (!ii) return rR.d;
          const Ui = ii.playerFeet();
          if (!Ui) return "The player isn't in the world yet, so no blocks can be seen.";
          const ei = Vi.e.HS,
            Ri = (0, qR.e)(null !== ui && void 0 !== ui ? ui : Ui, ei),
            Wi = ii.chunkBlocks(Ri);
          return Wi ? (0, qR.b)(Ri, ei, ((ui, Ui, ei) => {
            const Ri = Wi(ui, Ui, ei);
            return 0 === Ri ? null : ii.blockName(Ri).split("|")[0]
          }), Ui) : `The chunk from ${Ri.join(" ")} isn't loaded: only chunks near the player are. The player's feet are at ${Ui.map(Math.floor).join(" ")}.`
        }(jR((0, mi.k)()), ii)),
        worldCodeAiGameState: () => Promise.resolve(kR(jR((0, mi.k)())))
      },
      VR = function(ii) {
        const ui = EU(),
          ei = EU(),
          Ri = new Set,
          Wi = new Set,
          mi = () => {
            var ui, Ui;
            return null !== (ui = null === (Ui = ii.runtime()) || void 0 === Ui ? void 0 : Ui.currentViewer) && void 0 !== ui ? ui : null
          };
        let li = null,
          Gi = null;
        const Ii = (ii, ui) => ({
            current: ii,
            watch(Ui) {
              let ei = ii();
              return ui.add((() => {
                const ui = ii();
                ui !== ei && (ei = ui, Ui(ui))
              }))
            }
          }),
          vi = ii => ({
            watch: ui => (ii.add(ui), () => {
              ii.delete(ui)
            })
          }),
          Di = ii => {
            const ui = mi(),
              Ui = null === ui || void 0 === ui ? void 0 : ui.view;
            ui && Ui && ui.seek(Math.max(0, Math.min(Ui.totalTicks - 1, Ui.xS + ii * ti._d)))
          },
          Zi = {
            replay: Ii((() => {
              var ii;
              const ui = mi(),
                Ui = null !== (ii = null === ui || void 0 === ui ? void 0 : ui.view) && void 0 !== ii ? ii : null;
              return null === ui || null === Ui || Ui.state === ti.Jd.None ? (li = null, null) : (li = (0, Pi.p)(li, {
                id: ui.id,
                xS: Ui.xS,
                totalTicks: Ui.totalTicks,
                ZP: ti._d,
                playing: Ui.state === ti.Jd.Playing,
                speed: Ui.speed,
                cameraMode: Ui.cameraMode,
                freecam: "freecam" === Ui.cameraMode
              }), li)
            }), ui),
            replayEdits: Ii((() => {
              var ii;
              const ui = mi(),
                Ui = null !== (ii = null === ui || void 0 === ui ? void 0 : ui.view) && void 0 !== ii ? ii : null;
              return null === ui || null === Ui || Ui.state === ti.Jd.None ? (Gi = null, null) : (Gi = (0, Pi.p)(Gi, {
                cameraKeyframes: [...ui.keyframes],
                playbackMark: Ui.mark,
                fileName: ui.fileName,
                unsavedChanges: ui.unsavedChanges,
                suggestSaveAs: ui.suggestSaveAs
              }), Gi)
            }), ui),
            replayRecorder: Ii((() => {
              var ui, Ui;
              return null !== (ui = null === (Ui = ii.runtime()) || void 0 === Ui ? void 0 : Ui.recorder.current) && void 0 !== ui ? ui : nU.b.states.replayRecorder.current()
            }), ei),
            replayVideoExporting: {
              current: kU.c,
              watch: ii => (0, Si.k)("replayViewer|videoExportChanged", (() => {
                ii((0, kU.c)())
              }))
            }
          },
          Xi = {
            replayUiActionRequested: vi(Wi),
            replayViewerRequested: vi(Ri)
          },
          Qi = ii => {
            for (const ui of Ri) ui(ii)
          },
          zi = () => {
            var ei;
            !0 === (null === (ei = mi()) || void 0 === ei ? void 0 : ei.isOpen) && Promise.all([Ui.e(138), Ui.e(93)]).then((() => Ui(65224))).then((Ui => {
              let {
                startWasmReplayVideoExport: ei
              } = Ui;
              return ei({
                viewer: mi,
                canvas: () => {
                  var ui, Ui;
                  return null !== (ui = null === (Ui = ii.canvas) || void 0 === Ui ? void 0 : Ui.call(ii)) && void 0 !== ui ? ui : null
                },
                watchViewer: ui.add,
                requestViewer: Qi
              })
            }), (ii => {
              console.error("Couldn't load the video export", ii), XU.NotificationProvider.showAlertPopup({
                title: "Video export failed",
                subtitle: "Check your connection, then try again."
              })
            })).catch((ii => {
              console.error("The video export failed", ii)
            }))
          },
          Yi = {
            replayAction(ii) {
              if ((0, kU.c)()) return;
              const ui = mi();
              switch (ii) {
                case "replaySkipBack":
                  Di(-1);
                  break;
                case "replaySkipForward":
                  Di(1);
                  break;
                case "replaySpeedUp":
                case "replaySpeedDown":
                  null !== ui && void 0 !== ui && ui.view && ui.setSpeed((0, rU.g)(ui.view.speed, "replaySpeedUp" === ii ? "up" : "down"));
                  break;
                case "replayRecordKeyframe":
                  null === ui || void 0 === ui || ui.addKeyframe()
              }
            },
            setReplayPlaying(ii) {
              var ui, Ui;
              (0, kU.c)() || (ii ? null === (ui = mi()) || void 0 === ui || ui.play() : null === (Ui = mi()) || void 0 === Ui || Ui.pause())
            },
            seekReplay(ii) {
              var ui;
              let {
                xS: Ui,
                ignorePlaybackMark: ei
              } = ii;
              null === (ui = mi()) || void 0 === ui || ui.seek(Ui, null !== ei && void 0 !== ei && ei)
            },
            setReplayCameraMode(ii) {
              var ui;
              null === (ui = mi()) || void 0 === ui || ui.setCameraMode(ii)
            },
            syncReplayCameraMode() {},
            setReplayCameraKeyframe(ii) {
              var ui;
              null === (ui = mi()) || void 0 === ui || ui.setKeyframe(ii)
            },
            moveReplayCameraKeyframe(ii) {
              var ui;
              let {
                from: Ui,
                to: ei
              } = ii;
              null === (ui = mi()) || void 0 === ui || ui.moveKeyframe(Ui, ei)
            },
            deleteReplayCameraKeyframes(ii) {
              var ui;
              let {
                start: Ui,
                end: ei
              } = ii;
              null === (ui = mi()) || void 0 === ui || ui.deleteKeyframes(Ui, ei)
            },
            setReplayPlaybackMark(ii) {
              var ui;
              null === (ui = mi()) || void 0 === ui || ui.setMark(ii)
            },
            playReplayFromStart() {
              var ii;
              null === (ii = mi()) || void 0 === ii || ii.playFromStart()
            },
            cropReplay(ii) {
              var ui, Ui;
              let {
                start: ei,
                end: Ri
              } = ii;
              return !(0, kU.c)() && (null !== (ui = null === (Ui = mi()) || void 0 === Ui ? void 0 : Ui.crop(ei, Ri)) && void 0 !== ui && ui)
            },
            holdReplayForShaderPackFailure(ii) {
              const ui = mi();
              ui && (ui.holdForShaderPackFailure(), function(ii) {
                Ui.e(166).then((() => Ui(42198))).then((ui => {
                  let {
                    shaderPackPage: Ui
                  } = ui;
                  Ui.block(ii)
                })).catch((ii => {
                  console.warn("[bloxd-wasm-client] the shader pack could not be blocked", ii)
                }))
              }(ii))
            },
            exportReplayVideo() {
              zi()
            },
            toggleRecording() {
              var ui;
              null === (ui = ii.runtime()) || void 0 === ui || ui.recorder.toggleRecording()
            },
            saveClip() {
              var ui;
              null === (ui = ii.runtime()) || void 0 === ui || ui.recorder.saveClip()
            },
            setRecorderPrefs(ui) {
              var Ui;
              let {
                clipping: ei,
                clipSeconds: Ri
              } = ui;
              null === (Ui = ii.runtime()) || void 0 === Ui || Ui.recorder.setPrefs(ei, Ri)
            },
            setReplayViewerOpen(ui) {
              var Ui;
              (0, ku.h)(ui) && (null === (Ui = ii.runtime()) || void 0 === Ui || Ui.recorder.viewerShown(ui))
            },
            recordFlyingMiddleText(ui) {
              var Ui;
              let {
                content: ei,
                ER: Ri,
                angle: Wi,
                fR: mi
              } = ui;
              null === (Ui = ii.runtime()) || void 0 === Ui || Ui.recorder.recordFlyingText(JSON.stringify(ei), Ri, Wi, mi)
            },
            dragReplayCamera(ui) {
              var Ui;
              let {
                dx: ei,
                dy: Ri
              } = ui;
              null === (Ui = ii.freecam()) || void 0 === Ui || Ui.drag(ei, Ri)
            },
            moveReplayFreecam(ui) {
              var Ui;
              null === (Ui = ii.freecam()) || void 0 === Ui || Ui.move(ui)
            },
            holdReplayFreecamVertical(ui) {
              var Ui;
              let {
                action: ei,
                held: Ri
              } = ui;
              null === (Ui = ii.freecam()) || void 0 === Ui || Ui.holdVertical(ei, Ri)
            }
          },
          di = ii => {
            var ui;
            const Ui = mi(),
              ei = null !== (ui = null === Ui || void 0 === Ui ? void 0 : Ui.view) && void 0 !== ui ? ui : null;
            VU.has(ii) ? (ii => {
              for (const ui of Wi) ui(ii)
            })(ii) : HU.has(ii) ? Yi.replayAction(ii) : "replayPlayPause" === ii ? Ui && ei && ei.state !== ti.Jd.None && Yi.setReplayPlaying(ei.state !== ti.Jd.Playing) : "replayChangeCameraMode" === ii ? null === Ui || void 0 === Ui || Ui.cycleCameraMode() : "replayExit" === ii ? !0 === (null === Ui || void 0 === Ui ? void 0 : Ui.inPlayback) && (0, Bu.m)((0, jU.e)()) : "replayExportVideo" === ii && zi()
          };
        let si = !1;
        return {
          states: Zi,
          events: Xi,
          commands: Yi,
          lookups: {
            replayCamera() {
              var ui, Ui, ei;
              return !0 !== (null === (ui = mi()) || void 0 === ui ? void 0 : ui.isOpen) ? null : null !== (Ui = null === (ei = ii.cameraView) || void 0 === ei ? void 0 : ei.call(ii)) && void 0 !== Ui ? Ui : null
            },
            leaveGameReloadsPage() {
              var ii;
              return !0 === (null === (ii = mi()) || void 0 === ii ? void 0 : ii.inPlayback)
            }
          },
          feed: {
            viewerChanged: () => {
              var ii;
              const Ui = !0 === (null === (ii = mi()) || void 0 === ii ? void 0 : ii.inPlayback);
              Ui !== si && (si = Ui, Si.h.dS("connectedGameChanged")), ui.fire()
            },
            recorderChanged: ei.fire,
            keyDown: ii => {
              var ui;
              switch (ii) {
                case "recordGame":
                  return void Yi.toggleRecording();
                case "recordClip":
                  return void((0, ku.e)() || Yi.saveClip())
              }(0, kU.c)() || ("replayViewerOpen" !== ii ? ii.startsWith("replay") && ((0, ku.e)() || !0 === (null === (ui = mi()) || void 0 === ui ? void 0 : ui.inPlayback)) && di(ii) : Qi("toggle"))
            }
          }
        }
      }({
        runtime: Ri.p,
        cameraView: () => {
          var ii;
          const ui = null === (ii = (0, mi.k)()) || void 0 === ii ? void 0 : ii.renderFrame;
          if (!ui) return null;
          const [Ui, ei, Ri] = ui.cameraPosition, [Wi, li, Gi] = ui.cameraDirection;
          return {
            position: [Ui, ei, Ri],
            direction: [Wi, li, Gi]
          }
        },
        canvas: () => {
          var ii, ui, Ui;
          return null !== (ii = null === (ui = (Ui = (0, Wi.N)()).canvas) || void 0 === ui ? void 0 : ui.call(Ui)) && void 0 !== ii ? ii : null
        },
        freecam: Ri.l
      }),
      HR = {
        states: {
          ...su,
          ...hu.j,
          ...VR.states,
          ...yU,
          ...uu
        },
        events: {
          ...Ou,
          ...ki,
          ...hu.f,
          ...ci.c,
          ...ie.l,
          ...VR.events,
          ...KU,
          ...Ki.j
        },
        commands: {
          ...yi,
          ...Tu,
          ...ni,
          ...hu.d,
          ...dU,
          ...CU,
          ...Ki.h,
          ...Cu,
          ...VR.commands,
          ...JU,
          ...Uu,
          ...me,
          ...gu
        },
        queries: {
          ...hu.i,
          ...nR
        },
        lookups: {
          ...qu,
          ...Ji,
          ...ie.o,
          ...VR.lookups,
          ...Ni,
          ...gU,
          ...We,
          ...eu
        }
      };

    function ER() {
      (0, li.i)(ri.n), (0, Ri.r)(VR.feed), (0, ci.f)(), OU(), wU || (wU = !0, (0, ri.l)(ai.r, (ii => {
        const ui = (0, Mi.h)(ai.r, ii);
        (0, Mi.e)(ui) && Si.h.dS("showShopFromServer", {
          toggle: ui.kW,
          jW: ui.jW
        }, !0)
      })), (0, ri.l)(Oi.Dc.OverShopInfo, (ii => {
        const ui = (0, Mi.l)(ii);
        (0, Mi.e)(ui) && Si.h.dS("overShopInfo", ui.info, !0)
      })), (0, ri.l)(Oi.Dc.ShowShopTutorial, (() => {
        Si.h.dS("showShopTutorial", null, !0)
      }))), aU || (aU = !0, (0, ri.f)((() => {
        var ii;
        (0, cU.resetLeaveEvents)(), null === (ii = AU) || void 0 === ii || ii(), AU = (0, ri.c)() ? (0, FU.onVisitSessionGameServerConnected)(ri.c) : null, (0, ri.c)() || Si.h.wZ()
      })), (0, ri.l)(Oi.Dc.SetCookie, (ii => {
        const ui = (0, Mi.l)(ii),
          Ui = (0, Bu.b)().gameNameWithVariation;
        (0, Mi.e)(ui) && "string" === typeof ui.key && null !== Ui && (0, oU.setCookie)(Ui, ui.key, ui.value)
      })), (0, ri.l)(Oi.Dc.LeaveValues, (ii => {
        const ui = (0, Mi.l)(ii);
        if ((0, Mi.e)(ui) && "string" === typeof ui.leaveEventType) {
          const {
            leaveEventType: ii,
            category: Ui,
            subCategory: ei,
            value: Ri
          } = ui;
          (0, cU.updateLeaveValue)({
            leaveEventType: ii,
            category: Ui,
            subCategory: ei,
            value: Ri
          })
        }
      })), (0, ri.l)(Oi.Dc.CustomAnalyticsEvent, (ii => {
        const ui = (0, Mi.l)(ii);
        if ((0, Mi.e)(ui) && "string" === typeof ui.cat1) {
          const {
            cat1: ii,
            cat2: Ui,
            cat3: ei,
            value: Ri
          } = ui;
          (0, cU.logCustomAnalyticsEvent)({
            cat1: ii,
            cat2: Ui,
            cat3: ei,
            value: Ri
          })
        }
      })), (0, ri.l)(Oi.Dc.ProgressionEvent, (ii => {
        const ui = (0, Mi.l)(ii);
        if ((0, Mi.e)(ui)) {
          const {
            type: ii,
            location1: Ui,
            location2: ei,
            location3: Ri,
            score: Wi
          } = ui;
          (0, cU.logProgressionEvent)({
            type: ii,
            location1: Ui,
            location2: ei,
            location3: Ri,
            score: Wi
          })
        }
      })), (0, ri.l)(Oi.Dc.ResourceEvent, (ii => {
        const ui = (0, Mi.l)(ii);
        if ((0, Mi.e)(ui)) {
          const {
            type: ii,
            resourceType: Ui,
            amount: ei,
            category: Ri,
            itemName: Wi
          } = ui;
          (0, cU.logResourceEvent)({
            type: ii,
            resourceType: Ui,
            amount: ei,
            category: Ri,
            itemName: Wi
          })
        }
      })), (0, ri.l)(Oi.Dc.LeaderboardResponse, (ii => {
        const ui = (0, Mi.l)(ii);
        if ((0, Mi.e)(ui)) {
          const {
            category: ii,
            timeframe: Ui,
            seeTop: ei,
            data: Ri
          } = ui;
          Si.h.dS("leaderboardResponse", {
            category: ii,
            timeframe: Ui,
            seeTop: ei,
            data: Ri
          })
        }
      })), (0, ri.l)(ai.x, (ii => {
        const ui = (0, Mi.h)(ai.x, ii);
        "string" === typeof ui && (0, xU.d)(ii.conn, ui)
      })), (0, ri.l)(ai.A, (ii => {
        const ui = (0, Mi.h)(ai.A, ii);
        "string" === typeof ui && console.error(`[logErrorToConsole]: ${ui}`)
      }))), Bi(), (0, ie.d)(), Lu || (Lu = !0, (0, ri.l)(ai.h, (ii => {
        const ui = (0, Mi.h)(ai.h, ii);
        void 0 !== ui && (0, pu.q)(ui)
      }))), GU(), Fu(), mu || (mu = !0, (0, Wi.w)(lu)), ei.gameBridge.attach(HR), tR()
    }
  },
  41744: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => mi,
      e: () => li
    });
    var ei = Ui(41748);
    let Ri = null,
      Wi = null;

    function mi() {
      return Ri ??= Ui.e(86).then((() => Ui(44560))).catch((ii => {
        throw Ri = null, ii
      })), Ri
    }

    function li() {
      return Wi ??= Promise.all([mi(), (0, ei.g)()]).then((ii => {
        let [ui] = ii;
        return ui
      }), (ii => {
        throw Wi = null, ii
      })), Wi
    }
  },
  9990: (ii, ui, Ui) => {
    function ei(ii) {
      let ui = Wi[ii];
      const Ui = ii.split(" ");
      if (Ui.splice(Ui.length - 2, 2), Ui.length > 0) {
        const ii = Ui.join(" "),
          ei = Ri[ii];
        ei && (ui = ei)
      }
      return ui
    }
    Ui.d(ui, {
      d: () => Wi,
      f: () => ei
    });
    const Ri = {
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
      Wi = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  42478: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => mi,
      f: () => Ri,
      g: () => Wi,
      j: () => li,
      m: () => Gi
    });
    var ei = Ui(780);
    const Ri = "Plugin|LobbyPromo|Offer",
      Wi = "Plugin|LobbyPromo|Open",
      mi = "Plugin|LobbyPromo|Close",
      li = "lobbyPromoShown";

    function Gi(ii) {
      if (null === ii || "object" !== typeof ii) return null;
      const ui = ii.pack;
      return (0, ei.G)(ui) ? {
        pack: ui
      } : null
    }
  },
  10161: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => ei
    });
    const ei = {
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
  39341: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => ei,
      g: () => Ri
    });
    const ei = "bedwarsQuickBuy",
      Ri = ["damage", "protection", "generator"]
  },
  8158: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => ei
    });
    const ei = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);