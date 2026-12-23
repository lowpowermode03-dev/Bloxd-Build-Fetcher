export const id = 63;
export const ids = [63];
export const modules = {
  44338: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => yV,
      e: () => lV,
      i: () => iV
    });
    const kV = 6e3;

    function iV(VV, GV) {
      return [Math.floor(VV[0] / GV) * GV, Math.floor(VV[1] / GV) * GV, Math.floor(VV[2] / GV) * GV]
    }

    function lV(VV) {
      const GV = (null !== VV && void 0 !== VV ? VV : "").match(/-?\d+(?:\.\d+)?/g);
      return GV && GV.length >= 3 ? [Number(GV[0]), Number(GV[1]), Number(GV[2])] : null
    }

    function fV(VV, GV) {
      return VV === GV ? String(VV) : `${VV}-${GV}`
    }

    function KV(VV, GV, FV, kV) {
      const iV = [];
      let lV = new Map;
      for (let fV = VV[2]; fV < VV[2] + GV; fV++) {
        const KV = new Map;
        let yV = VV[0];
        for (; yV < VV[0] + GV;) {
          const iV = kV(yV, FV, fV);
          let IV = yV;
          for (; IV + 1 < VV[0] + GV && kV(IV + 1, FV, fV) === iV;) IV++;
          if (null !== iV) {
            const VV = `${yV} ${IV} ${iV}`,
              GV = lV.get(VV);
            GV ? (GV.z1 = fV, lV.delete(VV), KV.set(VV, GV)) : KV.set(VV, {
              x0: yV,
              x1: IV,
              z0: fV,
              z1: fV,
              name: iV
            })
          }
          yV = IV + 1
        }
        iV.push(...lV.values()), lV = KV
      }
      return iV.push(...lV.values()), iV.sort(((VV, GV) => VV.z0 - GV.z0 || VV.x0 - GV.x0)).map((VV => `x${fV(VV.x0,VV.x1)} z${fV(VV.z0,VV.z1)} ${VV.name}`))
    }

    function yV(VV, GV, FV, iV) {
      let lV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : kV;
      const yV = [VV[0] + GV - 1, VV[1] + GV - 1, VV[2] + GV - 1],
        IV = null !== iV && iV.every(((GV, FV) => Math.floor(GV) >= VV[FV] && Math.floor(GV) <= yV[FV])),
        dV = [`The chunk from ${VV.join(" ")} to ${yV.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
      null !== iV && dV.push(`The player's feet are at ${iV.map(Math.floor).join(" ")}, ${IV?"in this chunk":"outside this chunk"}.`);
      const XV = [];
      for (let kV = VV[1]; kV <= yV[1]; kV++) {
        const iV = KV(VV, GV, kV, FV).join("; "),
          lV = XV[XV.length - 1];
        (null === lV || void 0 === lV ? void 0 : lV.boxes) === iV ? lV.to = kV : XV.push({
          from: kV,
          to: kV,
          boxes: iV
        })
      }
      const MV = XV.filter((VV => "" !== VV.boxes));
      0 === MV.length && dV.push("It is all air.");
      let LV = dV.join("\n").length;
      for (const kV of MV) {
        const VV = `y${fV(kV.from,kV.to)}: ${kV.boxes}`;
        if (LV += VV.length + 1, LV > lV) {
          dV.push(`Cut short: the layers from y${kV.from} up aren't shown, as there are too many blocks.`);
          break
        }
        dV.push(VV)
      }
      return dV.join("\n")
    }
  },
  12912: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => iV
    });
    var kV = FV(21);

    function iV() {
      return !kV.e.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  42650: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => fV,
      h: () => lV,
      l: () => iV
    });
    const kV = [.25, .5, 1, 2, 4, 8, 16];

    function iV(VV, GV) {
      const FV = kV;
      let iV = FV.indexOf(VV);
      return -1 === iV && (iV = FV.findIndex((GV => GV >= VV)), -1 === iV && (iV = FV.length - 1)), "up" === GV ? FV[Math.min(iV + 1, FV.length - 1)] : FV[Math.max(iV - 1, 0)]
    }

    function lV(VV) {
      return VV <= kV[0]
    }

    function fV(VV) {
      return VV >= kV[kV.length - 1]
    }
  },
  12828: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => KV,
      i: () => lV,
      l: () => fV,
      m: () => yV
    });
    var kV = FV(2674);

    function iV() {
      var VV, GV;
      return null !== (VV = null === (GV = kV.b.get("_spectatorHud")) || void 0 === GV ? void 0 : GV.watchingId) && void 0 !== VV ? VV : null
    }

    function lV() {
      return null !== iV()
    }

    function fV(VV) {
      return function() {
        lV() || VV(...arguments)
      }
    }

    function KV(VV, GV) {
      if (null === VV || void 0 === VV) return !1;
      const FV = iV();
      return null === FV ? GV(VV) : `${VV}` === `${FV}`
    }

    function yV(VV) {
      let GV = iV();
      return kV.b.subscribe("_spectatorHud", (() => {
        const FV = iV();
        FV !== GV && (GV = FV, VV(FV))
      }))
    }
  },
  41633: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => KV,
      g: () => fV
    });
    var kV = FV(6319);
    let iV = null,
      lV = null;

    function fV() {
      return lV ??= FV.e(303).then((() => FV(41476))).then((VV => {
        let {
          ITEM_SPRITES: GV,
          ITEM_SPRITES_WITHOUT_FILE: FV,
          ITEM_FILES_WITHOUT_SPRITE: lV
        } = VV;
        iV = function(VV, GV, FV) {
          const iV = new Set,
            lV = (0, kV.B)(GV);
          let fV = 0;
          for (const [kV, KV] of VV.entries()) kV === lV[fV] ? fV++ : iV.add(KV);
          if ("" !== FV)
            for (const KV of FV.split(kV.w)) iV.add(KV);
          return iV
        }(GV.split(kV.w), FV, lV)
      }), (VV => {
        throw lV = null, VV
      })), lV
    }

    function KV(VV) {
      var GV, FV;
      return null !== (GV = null === (FV = iV) || void 0 === FV ? void 0 : FV.has(VV)) && void 0 !== GV && GV
    }
  },
  7840: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => oV,
      d: () => gV
    });
    var kV = FV(1821),
      iV = FV(27);
    var lV = FV(169);
    var fV = FV(472);
    var KV = FV(4268),
      yV = FV(7847),
      IV = FV(7876),
      dV = FV(7735);
    class XV {
      constructor(VV, GV, FV, kV, iV, lV) {
        this.id = VV, this.type = GV, this.parameters = FV, this.tearDownNotification = kV, this.onDonePromise = iV, this.resolveRequest = lV
      }
    }
    const MV = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class LV {
      constructor(VV, GV, FV, kV, iV, lV) {
        this.id = VV, this.type = GV, this.parameters = FV, this.resolveRequest = kV, this.onDonePromise = iV, this.tearDownNotification = lV, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const fV = gV[GV];
        if (!fV) throw console.error(`No QTE implementation registered for type: ${GV}`), new Error(`No QTE implementation registered for type: ${GV}`);
        this.implementation = new fV(FV, (VV => {
          this.isCompleted = !0, this.resolveRequest(VV)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = iV.i.subscribe("QTEMouseState", (VV => {
          let {
            isDown: GV
          } = VV;
          this.isCompleted || this.implementation.handleMouseInput(GV)
        })), this.stopInputActions = (0, IV.h)((VV => {
          this.isCompleted || !MV.has(VV.action) && !(0, IV.f)(VV) || this.implementation.handleMouseInput(VV.down)
        })), this.tickSub = iV.i.subscribe("noaTick", (VV => {
          if (this.isCompleted) return;
          const GV = VV / 1e3;
          this.implementation.handleTick(GV)
        })), this.stopShellTicks = (0, yV.t)((() => {
          this.isCompleted || this.implementation.handleTick(KV.q / 1e3)
        }))
      }
      cleanup() {
        var VV, GV;
        this.mouseSub && (iV.i.unsubscribe(this.mouseSub), this.mouseSub = null), null === (VV = this.stopInputActions) || void 0 === VV || VV.call(this), this.stopInputActions = null, null === (GV = this.stopShellTicks) || void 0 === GV || GV.call(this), this.stopShellTicks = null, this.tickSub && (iV.i.unsubscribe(this.tickSub), this.tickSub = null)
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
    const jV = new kV.b,
      RV = new Map;
    let eV = null;
    const gV = {
      progressBar: class {
        constructor(VV, GV, FV) {
          var kV, iV, lV, fV;
          this.resolveRequest = GV, this.tearDownNotification = FV, this.progress = 0, this.Qi = void 0, this.Vl = void 0, this.Gl = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const KV = VV;
          this.Qi = null !== (kV = KV.Qi) && void 0 !== kV ? kV : .075, this.Vl = null !== (iV = KV.Vl) && void 0 !== iV ? iV : 1, this.progress = null !== (lV = KV.bi) && void 0 !== lV ? lV : 30, this.Gl = null !== (fV = KV.Gl) && void 0 !== fV && fV, this.parameters = KV
        }
        handleMouseInput(VV) {
          VV && !this.isCompleted && (this.clickCount++, this.progress += this.Vl, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.Qi, this.Gl && this.progress <= 0) this.complete(!1);
            else if (this.progress <= 0) this.progress = 0;
          else if (this.progress >= 100) return void this.complete(!0)
        }
        complete(VV) {
          this.isCompleted = !0, this.resolveRequest(VV)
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
        constructor(VV, GV, FV) {
          var kV;
          this.resolveRequest = GV, this.tearDownNotification = FV, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = VV, this.timeWindowMs = null !== (kV = this.parameters.il) && void 0 !== kV ? kV : 3e3, this.startTime = Date.now()
        }
        handleMouseInput(VV) {
          if (!VV || this.isCompleted) return;
          Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
        }
        handleTick() {
          if (this.isCompleted) return;
          Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
        }
        complete(VV) {
          this.isCompleted = !0, this.resolveRequest(VV)
        }
        getState() {
          const VV = Date.now() - this.startTime,
            GV = Math.max(0, this.timeWindowMs - VV);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: GV,
              il: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(VV, GV, FV) {
          var kV;
          this.resolveRequest = GV, this.tearDownNotification = FV, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const iV = VV;
          this.parameters = {
            ...iV,
            Il: lV.b.clamp(iV.Il, .05, 1)
          }, this.progress = null !== (kV = iV.bi) && void 0 !== kV ? kV : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        handleMouseInput(VV) {
          this.isMouseDown = VV
        }
        handleTick(VV) {
          this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(VV))
        }
        updateMover() {
          this.ticksUntilDirectionChange--, (this.ticksUntilDirectionChange <= 0 || Math.abs(this.moverPosition - this.moverTarget) < .02) && this.pickNewMoverTarget();
          const VV = Math.sign(this.moverTarget - this.moverPosition);
          this.moverPosition += VV * this.parameters.dl * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const VV = lV.b.clamp(1 - .7 * this.parameters.Xl, 0, 1.4);
          return Math.floor(60 * VV + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.Ml : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = lV.b.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const VV = this.parameters.Il / 2,
            GV = VV,
            FV = 1 - VV;
          this.catchZonePosition <= GV ? (this.catchZonePosition = GV, this.catchZoneVelocity = 0) : this.catchZonePosition >= FV && (this.catchZonePosition = FV, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const VV = this.parameters.Il / 2;
          return this.moverPosition >= this.catchZonePosition - VV && this.moverPosition <= this.catchZonePosition + VV
        }
        updateProgress(VV) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.Ll * VV : this.progress -= this.parameters.jl * VV, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.Gl && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
        }
        complete(VV) {
          this.isCompleted = !0, this.resolveRequest(VV)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              catchZonePosition: this.catchZonePosition,
              Il: this.parameters.Il,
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
        constructor(VV, GV, FV) {
          var kV, iV, fV, KV, yV;
          this.resolveRequest = GV, this.tearDownNotification = FV, this.startTime = void 0, this.speed = void 0, this.el = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const IV = VV;
          this.parameters = {
            ...IV,
            speed: null !== (kV = IV.speed) && void 0 !== kV ? kV : .5,
            el: lV.b.clamp(IV.el, .05, 1),
            label: null !== (iV = IV.label) && void 0 !== iV ? iV : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (fV = IV.icon) && void 0 !== fV ? fV : null,
            scale: null !== (KV = IV.scale) && void 0 !== KV ? KV : 1,
            rotation: null !== (yV = IV.rotation) && void 0 !== yV ? yV : 0
          }, this.speed = this.parameters.speed, this.el = this.parameters.el, this.startTime = Date.now()
        }
        handleMouseInput(VV) {
          if (VV) {
            this.updateMarkerPosition();
            const VV = Math.abs(this.markerPosition - .5) <= this.el / 2;
            this.complete(VV)
          }
        }
        handleTick() {
          this.isCompleted || this.updateMarkerPosition()
        }
        updateMarkerPosition() {
          const VV = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
          this.markerPosition = VV <= .5 ? 2 * VV : 2 - 2 * VV
        }
        complete(VV) {
          this.isCompleted = !0, this.resolveRequest(VV)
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
        constructor(VV, GV, FV) {
          this.resolveRequest = GV, this.tearDownNotification = FV, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = VV, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(VV) {
          if (!VV || this.isCompleted) return;
          const GV = this.getOuterCircleProgress();
          if (GV <= this.parameters.ol && GV >= -this.parameters.ol) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.Yl) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, fV.E)(this.parameters.Ol) && this.misses > this.parameters.Ol ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.ol && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.wl
        }
        complete(VV) {
          this.isCompleted = !0, this.resolveRequest(VV)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              outerCircleProgress: this.getOuterCircleProgress(),
              successes: this.successes,
              Yl: this.parameters.Yl,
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

    function YV() {
      (0, dV.l)(KV.w.Qte, eV ? KV.w.Qte : 0), eV ? iV.i.wX("qteStateUpdated", eV.getState()) : iV.i.wX("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class wV {
      constructor(VV, GV) {
        this.resultPromise = VV, this.tearDownQTE = GV
      }
      static create(VV, GV, FV) {
        const kV = Promise.race([VV, GV]);
        return new wV(kV, FV)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class oV {
      static queueQTE(VV, GV, FV) {
        let kV, iV;
        const lV = new Promise((VV => {
            kV = VV
          })),
          fV = new Promise((VV => {
            iV = () => {
              VV("qteTornDown")
            }
          })),
          KV = Promise.race([lV, fV]).then((() => {})),
          yV = new XV(VV, GV, FV, iV, KV, kV);
        return RV.set(VV, yV), jV.enqueue(yV), eV || this.processNextQTE(), wV.create(lV, fV, iV)
      }
      static async processNextQTE() {
        if (eV || jV.isEmpty()) return void(jV.isEmpty() && eV && (eV = null, YV()));
        const VV = await jV.dequeue();
        if (!RV.has(VV.id)) return void await this.processNextQTE();
        RV.delete(VV.id);
        const GV = new LV(VV.id, VV.type, VV.parameters, VV.resolveRequest, VV.onDonePromise, VV.tearDownNotification);
        eV = GV, YV();
        try {
          await GV.waitUntilDone()
        } catch (FV) {
          console.error("Error while waiting for QTE to resolve:", FV.stack)
        }
        eV === GV && (eV.cleanup(), eV = null, YV()), await this.processNextQTE()
      }
      static cancelQTE(VV) {
        if (eV && eV.id === VV) return eV.tearDown(), eV = null, YV(), void this.processNextQTE();
        const GV = RV.get(VV);
        GV && (RV.delete(VV), GV.tearDownNotification())
      }
      static getCurrentState() {
        return eV ? eV.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        eV && (eV.tearDown(), eV = null), RV.forEach(((VV, GV) => {
          this.cancelQTE(GV)
        })), jV.emptyQueue(), RV.clear(), YV()
      }
    }
  },
  44317: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => jV,
      g: () => LV,
      h: () => dV,
      l: () => XV,
      m: () => yV,
      n: () => IV,
      r: () => KV
    });
    var kV = FV(1754),
      iV = FV(27);
    const lV = {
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

    function fV() {
      return (0, kV.o)("frame")
    }

    function KV(VV, GV) {
      if (!fV()) return GV();
      const FV = performance.now();
      try {
        return GV()
      } finally {
        const GV = performance.now() - FV;
        lV[VV] += GV, lV.maxMs = Math.max(lV.maxMs, GV)
      }
    }

    function yV(VV) {
      fV() && (VV ? lV.modelPageDraws++ : lV.pageDraws++)
    }

    function IV() {
      fV() && lV.workerDraws++
    }

    function dV() {
      fV() && lV.workerAskedMs < 0 && (lV.workerAskedMs = performance.now())
    }

    function XV() {
      fV() && lV.workerStartedMs < 0 && (lV.workerStartedMs = performance.now())
    }
    let MV = null;

    function LV() {
      return MV
    }

    function jV() {
      return {
        ...lV
      }
    }
    iV.i.subscribe("gameJoined", (() => {
      fV() && (lV.maxMs = 0, MV = {
        atJoin: jV(),
        joinedMs: performance.now()
      })
    }))
  },
  44312: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => aV,
      c: () => BV,
      e: () => tV,
      g: () => oV,
      i: () => qV
    });
    var kV = FV(838),
      iV = FV(116);
    const lV = new(FV(41513).d)(new URL(FV.p + FV.u(2), FV.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var fV = FV(1173),
      KV = FV(3040),
      yV = FV(44317);
    const IV = 1e4,
      dV = 3e4;
    let XV = null,
      MV = null,
      LV = null,
      jV = !1,
      RV = 0;
    const eV = new Map;
    let gV = null;
    const YV = new Map,
      wV = new Map;

    function oV(VV) {
      const GV = new Promise(((GV, FV) => {
        const kV = new Image;
        kV.crossOrigin = "anonymous", kV.fetchPriority = "high", kV.onload = () => {
          GV(kV)
        }, kV.onerror = () => {
          FV(new Error(`A block icon's texture did not load: ${VV.slice(0,100)}`))
        }, kV.src = VV
      }));
      return (0, KV.g)(GV)
    }

    function OV(VV) {
      var GV, FV;
      jV || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${VV}`), jV = !0, null === (GV = XV) || void 0 === GV || GV.terminate(), XV = null, MV = null, YV.clear(), wV.clear();
      for (const kV of eV.values()) kV(null);
      eV.clear(), null === (FV = gV) || void 0 === FV || FV()
    }

    function tV() {
      return null !== MV
    }

    function qV() {
      return (0, yV.h)(), LV ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === kV.e.ios_icon_worker_v1 && (0, iV.isWebKit)()) return;
        try {
          XV = await async function() {
            return await lV.ready(), lV.start()
          }()
        } catch (KV) {
          return void OV(`did not start (${String(KV)})`)
        }
        let VV = () => {};
        const GV = new Promise((GV => {
          VV = GV
        }));
        XV.onmessage = GV => {
          let {
            data: FV
          } = GV;
          if ("started" === FV.type) MV = XV, (0, yV.l)(), VV();
          else if ("failed" === FV.type) OV(`failed a draw (${FV.message})`);
          else {
            var kV;
            const VV = eV.get(FV.id);
            VV && ((0, yV.n)(), VV(FV.url), eV.delete(FV.id)), null === (kV = gV) || void 0 === kV || kV()
          }
        }, XV.onerror = GV => {
          GV.preventDefault(), OV(`stopped (${GV.message||"its script did not load or run"})`), VV()
        };
        const FV = `did not start in ${dV/1e3} s`;
        await (0, fV.l)(GV, dV, FV).catch((() => {
          OV(FV)
        }))
      }(), LV
    }

    function AV() {
      if (null !== gV || 0 === eV.size) return;
      const VV = new Promise((VV => {
          gV = VV
        })),
        GV = `did not answer in ${IV/1e3} s`;
      (0, fV.l)(VV, IV, GV).then((() => {
        gV = null, AV()
      }), (() => {
        gV = null, OV(GV)
      }))
    }

    function TV(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      VV.postMessage(GV, FV)
    }

    function cV(VV, GV, FV, kV) {
      let iV = GV.get(FV);
      return void 0 === iV && (iV = kV().then((async GV => {
        let {
          image: FV,
          request: kV
        } = GV;
        try {
          const GV = await createImageBitmap(FV);
          TV(VV, kV(GV), [GV])
        } catch (iV) {
          OV(`could not take an image (${String(iV)})`)
        }
      })), iV.catch((() => {
        GV.get(FV) === iV && GV.delete(FV)
      })), GV.set(FV, iV)), iV
    }
    async function pV(VV, GV) {
      qV();
      const FV = MV;
      if (null === FV) return null;
      if (await VV(FV), MV !== FV) return null;
      const kV = ++RV;
      return new Promise((VV => {
        eV.set(kV, VV), TV(FV, GV(kV)), AV()
      }))
    }

    function aV(VV, GV, FV) {
      return pV((GV => Promise.all([VV.top, VV.left, VV.right].map((VV => function(VV, GV) {
        return cV(VV, YV, GV, (async () => ({
          image: await oV(GV),
          request: VV => ({
            type: "texture",
            url: GV,
            bitmap: VV
          })
        })))
      }(GV, VV))))), (kV => ({
        type: "draw",
        id: kV,
        ...VV,
        size: GV,
        outlineWidth: FV
      })))
    }

    function BV(VV, GV, FV, kV) {
      return pV((FV => function(VV, GV, FV) {
        return cV(VV, wV, GV, (async () => {
          const {
            texture: VV,
            ...kV
          } = await FV();
          return {
            image: await oV(VV),
            request: VV => ({
              type: "model",
              name: GV,
              bitmap: VV,
              geometry: kV
            })
          }
        }))
      }(FV, VV, GV)), (GV => ({
        type: "drawModel",
        id: GV,
        name: VV,
        size: FV,
        outlineWidth: kV
      })))
    }
  },
  13317: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => lV
    });
    let kV = null,
      iV = null;

    function lV() {
      return kV ??= FV.e(1).then((() => FV(44467))).then((VV => (iV = VV, VV)), (VV => {
        throw kV = null, VV
      })), kV
    }
  },
  12816: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => iV
    });
    var kV = FV(1625);

    function iV(VV, GV) {
      var FV, iV;
      try {
        const FV = (0, kV.c)();
        if ("function" === typeof FV) {
          const kV = new FV(VV, GV);
          if (kV.type === VV) return kV
        }
      } catch {}
      const lV = document.createEvent("Event");
      return lV.initEvent(VV, null !== (FV = null === GV || void 0 === GV ? void 0 : GV.bubbles) && void 0 !== FV && FV, null !== (iV = null === GV || void 0 === GV ? void 0 : GV.cancelable) && void 0 !== iV && iV), lV
    }
  },
  44289: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      attachPlayGameSources: () => Ti,
      playGameSources: () => Ai
    });
    var kV = FV(2645),
      iV = FV(42815),
      lV = FV(7847),
      fV = FV(41823),
      KV = FV(44264),
      yV = FV(4309),
      IV = FV(2674);

    function dV(VV) {
      return (0, yV.e)(IV.b.get("_spectatorHud"), VV, IV.b.get(VV))
    }
    var XV = FV(27),
      MV = FV(2682);
    const LV = (0, MV.j)((function() {
        var VV, GV, FV, kV;
        return {
          health: null !== (VV = dV("_health")) && void 0 !== VV ? VV : null,
          maxHealth: null !== (GV = dV("_totalMaxHealth")) && void 0 !== GV ? GV : null,
          shield: null !== (FV = dV("_shield")) && void 0 !== FV ? FV : null,
          maxShield: null !== (kV = dV("maxShield")) && void 0 !== kV ? kV : null
        }
      }), [], (0, MV.h)("_health", "_totalMaxHealth", "_shield", "maxShield", "_spectatorHud")),
      jV = [{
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

    function RV(VV, GV) {
      return jV[(VV ? 2 : 0) + (GV ? 1 : 0)]
    }
    const eV = (0, MV.j)((function() {
      var VV;
      return null !== (VV = dV("_aura")) && void 0 !== VV ? VV : null
    }), [], (0, MV.h)("_aura", "_spectatorHud"));
    const gV = (0, MV.d)("chatRemoved");
    class YV {
      constructor() {
        this.shown = null, this.needed = null, this.neededSince = 0
      }
      update(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const FV = this.shown;
        return VV !== this.needed && (this.needed = VV, this.neededSince = GV, null === VV && (this.shown = null)), this.shown !== this.needed && GV - this.neededSince > 200 && (this.shown = this.needed), this.shown !== FV
      }
    }

    function wV(VV) {
      return [{
        translationKey: `touchKeys:${VV}`
      }]
    }
    const oV = {
      open: wV("open"),
      close: wV("close"),
      milk: wV("milk"),
      shear: wV("shear"),
      tame: wV("tame"),
      feed: wV("feed"),
      ride: wV("ride")
    };
    var OV = FV(7867),
      tV = FV(7861),
      qV = FV(43974),
      AV = FV(43996),
      TV = FV(44293),
      cV = FV(43980);
    (0, cV.o)(OV.zc.Chat, (VV => {
      if (VV.payloadKind !== tV.vc.Msgpack) return;
      const GV = function(VV) {
        if (null === VV || "object" !== typeof VV || !("content" in VV)) return null;
        const {
          chatMsgId: GV,
          worldCodeLineId: FV,
          content: kV,
          chatterEId: iV,
          chatterObjectsToReplay: lV,
          worldCodeOutput: fV
        } = VV;
        return {
          serverChatMsgId: null !== GV && void 0 !== GV ? GV : void 0,
          worldCodeLineId: null !== FV && void 0 !== FV ? FV : void 0,
          content: kV,
          chatterEId: void 0 === iV || null === iV ? void 0 : String(iV),
          chatterObjectsToReplay: lV,
          worldCodeOutput: null !== fV && void 0 !== fV ? fV : void 0
        }
      }((0, qV.e)(VV.payload));
      null !== GV && XV.i.wX("chat", GV, !0)
    })), (0, cV.o)(OV.zc.ChatRemoved, (VV => {
      if (VV.payloadKind === tV.vc.Msgpack) {
        const {
          chatMsgId: GV
        } = (0, qV.e)(VV.payload);
        XV.i.wX("chatRemoved", GV, !0)
      }
    }));
    const pV = {
      chatReceived: (aV = function(VV) {
        var GV, FV, kV;
        return {
          id: VV,
          name: null !== (GV = TV.g.getName(VV)) && void 0 !== GV ? GV : null,
          local: (0, AV.e)() === VV,
          profileEffect: null !== (FV = null === (kV = (0, TV.h)(VV)) || void 0 === kV ? void 0 : kV.profileEffect) && void 0 !== FV ? FV : null
        }
      }, {
        watch: VV => (0, XV.m)("chat", (GV => {
          let {
            serverChatMsgId: FV,
            worldCodeLineId: kV,
            content: iV,
            chatterEId: lV,
            chatterObjectsToReplay: fV,
            worldCodeOutput: KV
          } = GV;
          null !== KV && void 0 !== KV && KV.consoleOnly || VV({
            serverChatMsgId: null !== FV && void 0 !== FV ? FV : null,
            worldCodeLineId: null !== kV && void 0 !== kV ? kV : null,
            content: iV,
            author: lV ? aV(lV) : null,
            hiddenFromReplay: !0 === fV
          })
        }))
      }),
      chatRemoved: gV
    };
    var aV;
    const BV = {
      sendChatMessage(VV) {
        var GV, FV;
        let {
          Nd: kV,
          channelName: iV
        } = VV;
        return null !== (GV = null === (FV = (0, fV.g)()) || void 0 === FV ? void 0 : FV.clientApi.sendChat(kV, iV)) && void 0 !== GV && GV
      }
    };
    var mV = FV(948),
      DV = FV(43945),
      CV = FV(2603);
    const UV = [0, 0, 0],
      JV = {
        codeBlockClickable(VV) {
          var GV;
          const FV = (0, fV.g)();
          if (null === FV || void 0 === FV || !FV.isSessionLive) return !1;
          const kV = FV.api;
          if (0 !== (DV.w.playerFlags(kV.apiView, 0) & DV.ud.Crouching)) return !1;
          const iV = kV.queries.directorEntity(kV.localId) >= DV.yb.BYTES ? kV.memoryData(kV.scratch(), DV.yb.BYTES, 8, "the local player's DirectorEntity") : null;
          if (null === iV) return !1;
          for (let lV = 0; lV < 3; lV++) UV[lV] = DV.yb.feet(iV, 0, lV);
          return UV[1] += DV.yb.eyeHeight(iV, 0),
            function(VV, GV, FV) {
              return (0, CV.l)(VV, GV) < FV
            }(UV, VV, null !== (GV = IV.b.get("blockReach")) && void 0 !== GV ? GV : mV.h.Xj)
        }
      },
      EV = {
        clickCodeBlock(VV) {
          var GV;
          null === (GV = (0, fV.g)()) || void 0 === GV || GV.clickCodeBlock(VV)
        }
      };
    var uV = FV(43961),
      rV = FV(44296),
      ZV = FV(167);
    const WV = ["description", "label"];
    var vV = FV(7840),
      SV = FV(43966),
      PV = FV(43954),
      HV = FV(43970);

    function nV(VV) {
      if (null === VV) return null;
      const GV = [];
      for (const FV of VV) {
        const VV = Object.keys(FV)[0];
        if ("ui" === VV) {
          const {
            str: VV,
            style: kV,
            clickableUrl: iV
          } = FV.ui, lV = Object.keys(VV)[0], fV = VV[lV];
          "string" !== lV && "styledEntityName" !== lV && "styledTranslatedText" !== lV || GV.push({
            str: fV,
            style: kV,
            clickableUrl: iV
          })
        } else GV.push(FV[VV])
      }
      return GV
    }
    const xV = {
      screenPos(VV) {
        var GV, FV;
        return null !== (GV = null === (FV = (0, fV.g)()) || void 0 === FV ? void 0 : FV.renderFrame.projectWorldPosToScreenPos(VV)) && void 0 !== GV ? GV : {
          x: 0,
          y: 0
        }
      }
    };
    let sV = !1;

    function NV() {
      sV || (sV = !0, (0, cV.o)(OV.zc.ProgressBarUpdate, (VV => {
        const GV = (0, HV.i)(VV);
        (0, HV.d)(GV) && XV.i.wX("progressBarUpdate", GV, !0)
      })), (0, cV.o)(SV.w, (VV => {
        const GV = (0, HV.h)(SV.w, VV);
        GV && XV.i.wX("middleScreenBarInitiate", {
          duration: GV.IV,
          dV: GV.dV,
          horizBarRemOffset: GV.XV
        }, !0)
      })), (0, cV.o)(OV.zc.RemoveMiddleScreenBar, (() => {
        XV.i.wX("middleScreenBarRemove")
      })), (0, cV.o)(SV.W, (VV => {
        const GV = (0, HV.h)(SV.W, VV);
        if (GV) {
          var FV;
          const VV = GV.FV ? null === (FV = (0, fV.g)()) || void 0 === FV ? void 0 : FV.renderFrame.projectDirectionToScreenPos(GV.FV) : void 0;
          XV.i.wX("sendHitmarker", {
            GV: GV.GV,
            screenPos: VV
          }, !0)
        }
      })), (0, cV.o)(SV.Y, (VV => {
        const GV = (0, HV.h)(SV.Y, VV);
        if (GV) {
          const {
            id: VV,
            position: FV,
            style: kV,
            Ql: iV,
            Gf: lV
          } = GV;
          XV.i.wX("setDirectionArrow", {
            id: VV,
            position: FV,
            style: kV,
            text: nV(iV),
            Gf: lV
          }, !0)
        }
      })), (0, cV.o)(SV.g, (VV => {
        const GV = (0, HV.h)(SV.g, VV);
        GV && XV.i.wX("clearDirectionArrow", {
          id: GV.id
        }, !0)
      })), (0, cV.o)(SV.p, (VV => {
        const GV = (0, HV.h)(SV.p, VV);
        GV && XV.i.wX("flyingMiddleMessage", {
          content: nV(GV.Ei),
          Zi: GV.Zi,
          Wi: GV.Wi
        }, !0)
      })), (0, cV.o)(OV.zc.WorldVariation, (VV => {
        const GV = (0, HV.i)(VV);
        if ("string" === typeof GV) {
          const VV = GV === ZV.d ? null : {
            message: `Currently loaded as variation: ${GV}`,
            type: "Warning"
          };
          XV.i.wX("showPermanentBottomMessage", VV, !0)
        }
      })), (0, cV.o)(SV.F, (VV => {
        const GV = (0, HV.h)(SV.F, VV);
        GV && function(VV, GV) {
          const {
            type: FV,
            params: kV
          } = function(VV) {
            const GV = VV.type;
            return {
              type: GV,
              params: VV[GV]
            }
          }(GV), iV = {
            ...kV
          };
          for (const lV of WV) iV[lV] && (iV[lV] = nV(iV[lV]));
          vV.c.queueQTE(VV, FV, iV).getResult().then((GV => {
            var FV;
            "boolean" === typeof GV && (null === (FV = (0, fV.g)()) || void 0 === FV || FV.send(PV.e.QteResponse, {
              qteId: VV,
              qteResponse: GV
            }))
          }))
        }(GV.id, GV.xi)
      })), (0, cV.o)(SV.R, (VV => {
        const GV = (0, HV.h)(SV.R, VV);
        "number" === typeof GV && vV.c.cancelQTE(GV)
      })), (0, cV.i)((() => {
        vV.c.reset()
      })), (0, cV.l)((() => {
        vV.c.reset()
      })), (0, cV.o)(OV.zc.EditItemCraftingRecipes, (VV => {
        const GV = (0, HV.i)(VV);
        (0, HV.d)(GV) && XV.i.wX("craftingRecipesEdited", {
          itemName: GV.craftingRecipeItemName,
          recipesForItem: GV.recipesForItem
        })
      })), (0, cV.o)(SV.P, (VV => {
        const GV = (0, HV.h)(SV.P, VV);
        GV && XV.i.wX("craftingRecipesEdited", {
          itemName: GV.VV,
          recipesForItem: []
        })
      })))
    }
    var zV = FV(21);
    const bV = [{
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

    function hV(VV) {
      return DV.w.playerFlags(VV.api.apiView, 0)
    }
    const QV = {
        freeCamera: (0, AV.c)((VV => () => {
          const GV = VV.isSessionLive && 0 !== (hV(VV) & DV.ud.FreeCamMoves),
            FV = VV.freeCameraAllowed() && null === zV.e.get("scriptedCameraFacing");
          return bV[(FV ? 2 : 0) + (GV ? 1 : 0)]
        }), bV[0], (VV => (0, lV.s)(VV)))
      },
      VG = {
        setFreeCameraMovesFly: VV => {
          var GV;
          null === (GV = (0, fV.g)()) || void 0 === GV || GV.setFreeCameraMovesFly(VV)
        }
      },
      GG = {
        freeCameraPos: () => {
          const VV = (0, fV.g)();
          return null !== VV && void 0 !== VV && VV.isSessionLive && VV.renderFrame.hasView && 0 !== (hV(VV) & DV.ud.FreeCam) ? VV.renderFrame.cameraPosition : null
        }
      };
    var FG = FV(2619);
    let kG = !1,
      iG = !1;

    function lG() {
      const VV = (0, fV.g)();
      if (null === VV || void 0 === VV || !VV.isSessionLive) return void(kG = !1);
      const GV = 0 !== (DV.w.playerFlags(VV.api.apiView, 0) & DV.ud.FreeCam);
      GV !== kG && (kG = GV, function(VV) {
        var GV, FV;
        const kV = (0, FG.n)(null !== (GV = null === (FV = FG.y.toggleFreeCam) || void 0 === FV ? void 0 : FV[0]) && void 0 !== GV ? GV : null);
        XV.i.wX("showBottomMessage", {
          message: `Free Camera ${VV?"Enabled":"Disabled"}${kV?` - Press ${kV} to toggle`:""}`,
          timeoutLength: 2e3,
          type: "Warning"
        })
      }(GV))
    }
    var fG = FV(169),
      KG = FV(9791);
    var yG = FV(44299),
      IG = FV(43988);
    const dG = {
      interactPrompt: null,
      blockText: null,
      neededTool: null
    };
    let XG = "off";

    function MG(VV) {
      var GV;
      return null === VV ? null : {
        label: null !== (GV = (0, yG.e)(VV, "interactionPrompt")) && void 0 !== GV ? GV : null
      }
    }
    const LG = new Map([
      [DV.oc.Open, {
        label: oV.open
      }],
      [DV.oc.Close, {
        label: oV.close
      }],
      [DV.oc.Milk, {
        label: oV.milk
      }],
      [DV.oc.Shear, {
        label: oV.shear
      }],
      [DV.oc.Tame, {
        label: oV.tame
      }],
      [DV.oc.Feed, {
        label: oV.feed
      }],
      [DV.oc.Ride, {
        label: oV.ride
      }]
    ]);
    class jG {
      constructor() {
        this.target = dG, this.Af = DV.Vc, this.optionName = null, this.pickaxe = new YV
      }
      read(VV) {
        var GV;
        const FV = DV.w.targetBlockId(VV.api.apiView, 0);
        FV !== this.Af && (this.Af = FV, this.optionName = FV === DV.Vc ? null : `${VV.tables.getMetaInfo(FV).rootName}CrosshairText`);
        const kV = null === this.optionName ? null : null !== (GV = VV.tables.getClientOption(this.optionName)) && void 0 !== GV ? GV : null;
        this.pickaxe.update(function(VV, GV) {
          var FV, kV, iV;
          if (0 === (DV.w.playerFlags(VV.api.apiView, 0) & DV.ud.Breaking) || GV === DV.Vc || 0 === GV) return null;
          const {
            tables: lV
          } = VV;
          if (!0 === lV.getClientOption("creative")) return null;
          const fV = lV.nameOfId(GV),
            KV = null === (FV = VV.items.held()) || void 0 === FV ? void 0 : FV.name,
            yV = null !== (kV = lV.getItemStat(fV, "harvestLevel")) && void 0 !== kV ? kV : 0;
          return (0, fG.jc)({
            blockHarvestType: lV.getDefaultItemStat(fV, "harvestType"),
            blockHarvestLevel: lV.getDefaultItemStat(fV, "harvestLevel"),
            harvestLevel: yV,
            heldToolType: void 0 === KV ? void 0 : lV.getDefaultItemStat(KV, "harvests"),
            heldToolLevel: void 0 === KV ? void 0 : lV.getDefaultItemStat(KV, "level")
          }) && null !== (iV = KG.n[yV]) && void 0 !== iV ? iV : null
        }(VV, FV)), VV.watchPromptPick(XG);
        const iV = "touch" === XG ? function(VV) {
          var GV;
          const FV = VV.interactLabel;
          return FV === DV.oc.Entity ? MG(VV.promptEntity) : FV === DV.oc.TameWith ? {
            label: (kV = VV.tables.nameOfId(VV.interactIcon), [{
              translationKey: "touchKeys:tameWith"
            }, " ", {
              icon: kV
            }])
          } : null !== (GV = LG.get(FV)) && void 0 !== GV ? GV : null;
          var kV
        }(VV) : MG(VV.promptEntity);
        return this.target = (0, MV.m)(this.target, {
          interactPrompt: iV,
          blockText: kV,
          neededTool: this.pickaxe.shown
        }), this.target
      }
    }
    let RG = null;
    const eG = {
        current: () => {
          var VV, GV;
          return null !== (VV = null === (GV = RG) || void 0 === GV ? void 0 : GV.target) && void 0 !== VV ? VV : dG
        },
        watch: VV => {
          let GV = null;
          const FV = (0, AV.f)((FV => {
            const kV = new jG;
            GV = kV, RG = kV;
            let iV = kV.read(FV);
            VV(iV);
            const fV = (0, lV.t)((() => {
              const GV = kV.read(FV);
              GV !== iV && (iV = GV, VV(GV))
            }));
            return () => {
              fV(), FV.watchPromptPick("off")
            }
          }));
          return () => {
            FV(), RG === GV && (RG = null)
          }
        }
      },
      gG = new class {
        constructor() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          this.shown = 0, this.lastReadAt = 0, this.breakingSince = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY, this.settleMs = void 0, this.settleMs = VV
        }
        read(VV, GV, FV) {
          const kV = Math.max(this.lastReadAt, this.lastBreakingAt + 200),
            iV = Math.max(0, this.shown - Math.max(0, VV - kV) / 1500);
          if (GV) {
            VV - this.lastBreakingAt > 200 && (this.breakingSince = VV), this.lastBreakingAt = VV;
            const GV = Math.min(1, Math.max(0, FV));
            this.shown = VV - this.breakingSince < this.settleMs ? Math.min(iV, GV) : GV
          } else this.shown = iV;
          return this.lastReadAt = VV, this.shown
        }
        reset() {
          this.shown = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY
        }
      }(100);
    const YG = {
        health: LV,
        aura: eV,
        hotbar: IG.d.states.hotbar,
        heldItemAim: IG.d.states.heldItemAim,
        crouching: (0, AV.c)((VV => function(VV) {
          const GV = () => 0 !== (DV.w.playerFlags(VV.apiView, 0) & DV.ud.Crouching);
          return {
            current: GV,
            watch(VV) {
              let FV = GV();
              return (0, lV.s)((() => {
                const kV = GV();
                kV !== FV && (FV = kV, VV(kV))
              }))
            }
          }
        }(VV.api).current), !1, (VV => (0, lV.s)(VV))),
        flight: (0, AV.c)((VV => () => function(VV) {
          const GV = DV.w.playerFlags(VV.apiView, 0);
          return RV(0 !== (GV & DV.ud.CanFly), 0 !== (GV & DV.ud.Flying))
        }(VV.api)), RV(!1, !1), (VV => (0, lV.s)(VV))),
        gliderBoostFuel: (0, AV.c)((VV => () => DV.w.gliderBoostFuel(VV.api.apiView, 0)), 0, (VV => (0, lV.s)(VV))),
        crosshairTarget: eG
      },
      wG = {
        hotbarSlotRequested: IG.d.events.hotbarSlotRequested,
        hotbarScrolled: IG.d.events.hotbarScrolled,
        numberKeyPressed: IG.d.events.numberKeyPressed,
        shotDamageToShow: (oG = VV => !0 === (0, yG.e)(VV, "showDamageAmounts"), {
          watch: VV => (0, XV.m)("shotPlayer", (GV => {
            let {
              playerId: FV,
              damage: kV,
              wasCrit: iV,
              distance: lV
            } = GV;
            oG(FV) && VV({
              damage: kV,
              wasCrit: iV,
              distance: lV
            })
          }))
        })
      };
    var oG;
    const OG = {
        selectHotbarSlot: IG.d.commands.selectHotbarSlot,
        setCrosshairInteractPrompt: VV => {
          XG = VV
        }
      },
      tG = {
        momentumFrac: function() {
          var VV, GV, FV;
          const kV = (0, fV.g)(),
            iV = null === kV || void 0 === kV || null === (VV = kV.items.held()) || void 0 === VV || null === (GV = VV.attributes) || void 0 === GV || null === (FV = GV.customAttributes) || void 0 === FV ? void 0 : FV.enchantments;
          if (null === kV || null === iV || void 0 === iV || !iV.Momentum) return gG.reset(), 0;
          const lV = kV.api.apiView,
            KV = 0 !== (DV.w.playerFlags(lV, 0) & DV.ud.Breaking);
          return gG.read(performance.now(), KV, DV.w.momentumFrac(lV, 0))
        }
      };
    var qG = FV(43949);
    const AG = {
      lobbyManage(VV) {
        var GV;
        null === (GV = (0, fV.g)()) || void 0 === GV || GV.send(PV.e.LobbyManage, VV)
      }
    };
    var TG = FV(799),
      cG = FV(42131),
      pG = FV(12912),
      aG = FV(2208),
      BG = FV(4268),
      mG = FV(7876);
    let DG = !1;

    function CG(VV) {
      DG = VV
    }

    function UG() {
      "inGame" !== zV.e.get("gameState") || (0, aG.n)() || XV.i.wX("ctrlCrouchWithoutFullscreen")
    }
    let JG = !1;
    const EG = {
        OpenEmoteWheel: () => {
          CG(!0), JG = !0, queueMicrotask((() => {
            JG && (JG = !1, XV.i.wX("requestEmoteWheelHoldOpen"))
          }))
        },
        ToggleFullCoordinateOverlay: () => {
          XV.i.wX("toggleFullCoordinateOverlay")
        },
        KeyYPressed: () => {
          (0, cG.e)() || XV.i.wX("YKeyPressed")
        },
        KeyXPressed: () => {
          (0, cG.e)() || XV.i.wX("XKeyPressed")
        },
        CtrlCrouch: UG,
        "primary-fire": () => {
          XV.i.wX("mouseState", {
            MK: TG.b.DownFirePrimary,
            isDown: !0
          })
        },
        "alt-fire": () => {
          XV.i.wX("mouseState", {
            MK: TG.b.DownFireSecondary,
            isDown: !0
          })
        },
        TouchHold: () => {
          XV.i.wX("mouseState", {
            MK: TG.b.TouchDownLong,
            isDown: !0
          })
        }
      },
      uG = {
        OpenEmoteWheel: () => {
          CG(!1), JG ? (JG = !1, (0, pG.e)() || XV.i.wX("requestEmoteWheelHoldOpen")) : XV.i.wX("requestEmoteWheelHoldRelease")
        },
        CtrlCrouch: UG,
        "primary-fire": () => {
          XV.i.wX("mouseState", {
            MK: TG.b.UpFirePrimary,
            isDown: !1
          })
        },
        "alt-fire": () => {
          XV.i.wX("mouseState", {
            MK: TG.b.UpFireSecondary,
            isDown: !1
          })
        },
        TouchDig: () => {
          XV.i.wX("mouseState", {
            MK: TG.b.UpFirePrimary,
            isDown: !1
          })
        }
      };
    let rG = !1;

    function ZG() {
      rG || (rG = !0, (0, mG.h)((VV => {
        if ((0, iV.d)()) return;
        const GV = (0, mG.f)(VV) ? "primary-fire" : VV.action;
        var FV;
        if (VV.down) {
          if (0 === (VV.flags & BG.b.Synthetic)) {
            var kV;
            null === (kV = EG[GV]) || void 0 === kV || kV.call(EG)
          }
        } else null === (FV = uG[GV]) || void 0 === FV || FV.call(uG)
      })))
    }
    var WG = FV(481),
      vG = FV(1422),
      SG = FV(116),
      PG = FV(4341),
      HG = FV(36),
      nG = FV(44135),
      xG = FV(44304),
      sG = FV(1837),
      NG = FV(4295);
    let zG = !1;
    const bG = {
      sendCodeCollab(VV) {
        var GV;
        null === (GV = (0, fV.g)()) || void 0 === GV || GV.send(PV.e.CodeCollab, (0, PV.n)(VV), (0, NG.h)(VV))
      }
    };
    var hG = FV(4360),
      QG = FV(12816);
    let VF = null,
      GF = !1,
      FF = null;

    function kF() {
      return "inGame" === zV.e.get("gameState") && !(0, cG.e)()
    }
    const iF = {
        OpenInventory: VV => {
          (0, aG.K)(VV, "inventory", (0, qG.s)())
        },
        OpenShop: VV => {
          VF && kF() && (0, aG.N)(VV, WG.j.SHOP, !VF.shopIsEmpty(IV.b.get("shopInfo")))
        },
        OpenLobbyLeaderboard: VV => {
          var GV, FV;
          kF() && (0, aG.Q)(VV, (0, hG.b)({
            lobbyLeaderboardInfo: IV.b.get("lobbyLeaderboardInfo"),
            lobbyManage: IV.b.get("lobbyManage")
          }), null !== (GV = null === (FV = VF) || void 0 === FV ? void 0 : FV.getClientGameLeaderboardKey()) && void 0 !== GV ? GV : null)
        },
        OpenTasksAndLeaderboard: VV => {
          var GV;
          const FV = null === (GV = VF) || void 0 === GV ? void 0 : GV.getClientGameMapKey();
          FV ? (0, aG.T)(VV, !0, FV) : (0, aG.K)(VV, "retentionFeatures", !(!IV.b.get("_tasks") && !IV.b.get("_availableLeaderboards")))
        },
        OpenInviteLink: PG.g,
        OpenCodeEditor: VV => {
          kF() && function(VV) {
            const GV = (0, fV.g)(),
              FV = null !== GV && void 0 !== GV && GV.isSessionLive ? GV.api : null,
              kV = FV ? FV.Yq(FV.localId) : null;
            (0, aG.U)(VV, null !== kV && (0, NG.e)((0, sG.b)()), (() => {
              (0, NG.l)(kV, "key")
            }))
          }(VV)
        },
        HideUi: () => {
          XV.i.wX("showUi", !1)
        }
      },
      lF = {
        HideUi: () => {
          XV.i.wX("showUi", !0)
        }
      };

    function fF() {
      GF || (GF = !0, FV.e(227).then((() => FV(65160))).then((VV => {
        VF = VV
      }), (VV => {
        console.error("[bloxd-wasm-client] the menu keys' checks did not load", VV)
      })), (0, nG.K)((VV => {
        VV || !(0, nG.g)() || (0, SG.isMobile)() || !HG.j.getItem("disableFullscreen") || (0, aG.n)() || (vG.f.openEscMenu(), (0, xG.j)())
      })), (0, mG.h)((VV => {
        let {
          action: GV,
          down: FV,
          press: kV
        } = VV;
        var lV, fV;
        (0, iV.d)() || (FV ? null === (lV = iF[GV]) || void 0 === lV || lV.call(iF, function(VV) {
          var GV;
          if (0 === VV || (null === (GV = FF) || void 0 === GV ? void 0 : GV.press) !== VV) {
            const GV = {
              press: VV,
              event: (0, QG.e)("inputAction")
            };
            FF = GV, queueMicrotask((() => {
              FF === GV && (FF = null)
            }))
          }
          return FF.event
        }(kV)) : null === (fV = lF[GV]) || void 0 === fV || fV.call(lF))
      })))
    }

    function KF(VV) {
      let {
        taskId: GV,
        progress: FV
      } = VV;
      const kV = IV.b.get("_tasks");
      null !== kV && void 0 !== kV && kV[GV] && IV.b.apply({
        _tasks: {
          ...kV,
          [GV]: {
            ...kV[GV],
            progress: FV
          }
        }
      })
    }
    XV.i.subscribe("clientTaskProgress", (VV => {
      KF(VV)
    }));
    var yF = FV(786),
      IF = FV(138),
      dF = FV(1832),
      XF = FV(2043),
      MF = FV(42107);
    var LF = FV(1863),
      jF = FV(1628);
    const RF = new Map;

    function eF() {
      XV.i.wX("clearUiRequests");
      for (const VV of RF.values()) VV.tearDownNotification();
      RF.clear()
    }
    const gF = {
      completeTask(VV) {
        var GV;
        null === (GV = (0, fV.g)()) || void 0 === GV || GV.send(PV.e.CompleteTask, (0, PV.p)(VV))
      },
      setServerCookie(VV) {
        var GV;
        let {
          key: FV,
          value: kV
        } = VV;
        null === (GV = (0, fV.g)()) || void 0 === GV || GV.send(PV.e.GeneralCookieSet, (0, PV.z)({
          wy: FV,
          oy: kV
        }))
      },
      achievementRequest(VV) {
        var GV;
        null === (GV = (0, fV.g)()) || void 0 === GV || GV.send(PV.e.AchievementRequest, (0, PV.g)(JSON.stringify(VV)))
      },
      answerUiRequest(VV) {
        var GV;
        let {
          id: FV,
          accepted: kV
        } = VV;
        null === (GV = (0, fV.g)()) || void 0 === GV || GV.send(PV.e.UiRequestResp, (0, PV._)({
          sf: FV,
          Nf: kV,
          zf: 5
        }))
      },
      chooseRewardedAd(VV) {
        var GV;
        let {
          id: FV,
          accepted: kV
        } = VV;
        null === (GV = (0, fV.g)()) || void 0 === GV || GV.send(PV.e.UiRequestResponded, (0, PV.W)({
          id: FV,
          accepted: kV
        }))
      },
      answerCreatorPurchase(VV) {
        var GV;
        null === (GV = (0, fV.g)()) || void 0 === GV || GV.send(PV.e.CreatorPurchaseAnswer, (0, PV.s)(VV))
      },
      requestLeaderboard(VV) {
        var GV;
        let {
          category: FV,
          timeframe: kV,
          seeTop: iV
        } = VV;
        null === (GV = (0, fV.g)()) || void 0 === GV || GV.send(PV.e.LeaderboardRequest, {
          category: FV,
          timeframe: kV,
          seeTop: iV
        })
      }
    };
    let YF = !1;

    function wF() {
      YF || (YF = !0, (0, cV.o)(SV.m, (VV => {
        const GV = (0, HV.h)(SV.m, VV);
        "string" === typeof GV && Promise.resolve().then((() => FV(5372))).then((VV => {
          let {
            onCosmeticPackGranted: FV
          } = VV;
          FV(GV)
        }))
      })), (0, cV.o)(SV.X, (VV => {
        const GV = (0, HV.h)(SV.X, VV);
        "number" === typeof GV && XV.i.wX("serverUpdating", Date.now() + GV, !0)
      })), (0, cV.o)(SV.E, (VV => {
        const GV = (0, HV.h)(SV.E, VV);
        if ((0, HV.d)(GV)) {
          const {
            rG: VV,
            ZG: FV
          } = GV;
          ! function(VV) {
            let {
              rG: GV,
              ZG: FV
            } = VV;
            const kV = null !== GV && void 0 !== GV ? GV : (0, sG.b)().gameNameWithVariation;
            (0, yF.A)(kV) && ((0, MF.j)(), (0, dF.sb)((() => {
              console.log("Received matchmaking order from game server to game", GV), (0, zV.j)("inGameReplay"), (0, XF.navigatePreserveSearch)((0, IF.b)(kV, null !== FV && void 0 !== FV ? FV : void 0))
            }), "video_start"))
          }({
            rG: "string" === typeof VV ? VV : null,
            ZG: "string" === typeof FV ? FV : null
          })
        }
      })), (0, cV.o)(OV.zc.NewUiRequest, (VV => {
        const GV = (0, HV.i)(VV);
        (0, HV.d)(GV) && "number" === typeof GV.id && (0, HV.d)(GV.clientParameters) && function(VV, GV) {
          XV.i.wX("newUiRequest", {
            id: VV,
            clientParameters: GV
          }, !0)
        }(GV.id, GV.clientParameters)
      })), (0, cV.o)(SV.S, (VV => {
        const GV = (0, HV.h)(SV.S, VV);
        "number" === typeof GV && function(VV) {
          XV.i.wX("removeUiRequest", VV, !0);
          const GV = RF.get(VV);
          GV && (GV.tearDownNotification(), RF.delete(VV))
        }(GV)
      })), (0, cV.l)(eF), (0, cV.o)(OV.zc.UiRequestPopup, (VV => {
        const GV = (0, HV.i)(VV);
        if ((0, HV.d)(GV) && "number" === typeof GV.id && ("string" === typeof GV.text || (0, HV.d)(GV.text) && "string" === typeof GV.text.translationKey)) {
          const VV = GV.id;
          ! function(VV, GV, FV, iV) {
            const lV = "string" === typeof GV ? {
                translationKey: GV
              } : GV,
              fV = LF.NotificationProvider.showPromptPopup({
                title: lV.translationKey,
                textOpts: {
                  title: (0, jF.h)(lV.params, kV.gameBridge.latest("hiddenPlayerNames"))
                },
                confirmText: "general:yes",
                cancelText: "general:no",
                tone: FV ? "destructive" : "default",
                unlockPointerKey: "uiRequestPopup"
              });
            RF.set(VV, fV), fV.getResult().then((GV => {
              RF.delete(VV), "notificationTornDown" !== GV && iV(GV)
            }))
          }(VV, GV.text, !0 === GV.destructive, (GV => {
            gF.answerUiRequest({
              id: VV,
              accepted: GV
            })
          }))
        }
      })), (0, cV.o)(OV.zc.TopRightHelper, (VV => {
        const GV = (0, HV.i)(VV);
        void 0 !== GV && XV.i.wX("TopRightHelper", GV, !0)
      })), (0, cV.o)(OV.zc.TaskProgress, (VV => {
        const GV = (0, HV.i)(VV);
        (0, HV.d)(GV) && "string" === typeof GV.taskId && "number" === typeof GV.progress && KF({
          taskId: GV.taskId,
          progress: GV.progress
        })
      })))
    }
    const oF = mV.h.yj / 2,
      OF = [oF, -oF, -oF, -oF, oF, oF, -oF, oF],
      tF = [0, 0, 0];

    function qF(VV, GV, FV) {
      for (let kV = 0; kV < VV.length; kV += 2)
        if (VV[kV] === GV && VV[kV + 1] === FV) return !0;
      return !1
    }
    const AF = {
      blocksStandingOn: function() {
        const VV = (0, fV.g)();
        if (null === VV) return [];
        const {
          api: GV,
          chunks: FV,
          tables: kV
        } = VV;
        if (!GV.readPosition(GV.localId, tF)) return [];
        const [iV, lV, KV] = tF, yV = Math.ceil(lV) - 1, IV = [], dV = [];
        for (let fV = 0; fV < OF.length; fV += 2) {
          const VV = iV + OF[fV],
            GV = KV + OF[fV + 1];
          if (Number.isInteger(VV) || Number.isInteger(GV)) continue;
          const lV = Math.floor(VV),
            XV = Math.floor(GV);
          if (qF(dV, lV, XV)) continue;
          const MV = FV.Af(lV, yV, XV);
          kV.isSolidBlockId(MV) && (dV.push(lV, XV), IV.push(kV.nameOfId(MV)))
        }
        return IV
      },
      dropAhead: function() {
        const VV = (0, fV.g)();
        return null !== VV && 0 !== (DV.w.playerFlags(VV.api.apiView, 0) & DV.ud.DropAhead)
      }
    };
    var TF = FV(42650),
      cF = FV(44102),
      pF = FV(10234),
      aF = FV(44004);
    const BF = new Set(["replayLoad", "replaySave", "replaySaveAs", "replayTimelineZoomIn", "replayTimelineZoomOut"]),
      mF = new Set(["replaySkipBack", "replaySkipForward", "replaySpeedUp", "replaySpeedDown", "replayRecordKeyframe"]);

    function DF() {
      const VV = new Set;
      return {
        add: GV => (VV.add(GV), () => {
          VV.delete(GV)
        }),
        fire() {
          for (const GV of VV) GV()
        }
      }
    }
    const CF = Object.freeze([]);

    function UF(VV, GV) {
      let FV, {
        rereads: kV,
        followLocalId: iV
      } = GV;
      const fV = () => (FV = (0, MV.m)(FV, VV()), FV);
      return {
        current: fV,
        watch(VV) {
          const GV = (0, TV.c)((GV => {
            kV(GV) && VV(fV())
          }));
          if (!iV) return GV;
          let FV = (0, AV.e)();
          const KV = (0, lV.t)((() => {
            const GV = (0, AV.e)();
            GV !== FV && (FV = GV, VV(fV()))
          }));
          return () => {
            GV(), KV()
          }
        }
      }
    }
    const JF = {
        players: UF((function() {
          const VV = TV.g.ids(),
            GV = {};
          for (const lV of VV) {
            var FV, kV, iV;
            GV[lV] = {
              name: null !== (FV = TV.g.getName(lV)) && void 0 !== FV ? FV : null,
              ranks: null !== (kV = TV.g.getSetting(lV, "ranks")) && void 0 !== kV ? kV : CF,
              cosmetics: null !== (iV = (0, TV.h)(lV)) && void 0 !== iV ? iV : null
            }
          }
          return {
            ids: VV,
            byId: GV,
            localId: (0, AV.e)()
          }
        }), {
          rereads: VV => "roster" !== VV.kind || VV.members || VV.settings.has("ranks"),
          followLocalId: !0
        }),
        lobbyLeaderboardRows: UF((function() {
          const VV = {};
          for (const iV of TV.g.ids()) {
            var GV, FV, kV;
            VV[iV] = {
              colour: null !== (GV = TV.g.getSetting(iV, "colorInLobbyLeaderboard")) && void 0 !== GV ? GV : null,
              values: null !== (FV = TV.g.getSetting(iV, "lobbyLeaderboardValues")) && void 0 !== FV ? FV : null,
              tags: null !== (kV = TV.g.getSetting(iV, "lobbyLeaderboardTags")) && void 0 !== kV ? kV : null
            }
          }
          return VV
        }), {
          rereads: function(VV) {
            if ("roster" !== VV.kind) return "reset" === VV.kind;
            const {
              members: GV,
              settings: FV
            } = VV;
            return GV || FV.has("colorInLobbyLeaderboard") || FV.has("lobbyLeaderboardValues") || FV.has("lobbyLeaderboardTags")
          },
          followLocalId: !1
        })
      },
      EF = {
        cosmeticsUpdated: {
          watch: VV => (0, TV.c)((GV => {
            if ("cosmetics" !== GV.kind) return;
            const FV = (0, AV.e)();
            VV(GV.updates.map((VV => {
              let {
                yi: GV,
                Ii: kV,
                di: iV
              } = VV;
              return {
                local: GV === FV,
                Ii: kV,
                di: iV
              }
            })))
          }))
        }
      };
    var uF = FV(5778),
      rF = FV(2423),
      ZF = FV(1257),
      WF = FV(44188);
    let vF = !1,
      SF = null;
    var PF = FV(39280),
      HF = FV(42499);
    const nF = {
      setShopOpen(VV) {
        var GV;
        null === (GV = (0, fV.g)()) || void 0 === GV || GV.send(PV.e.ShopMenuChanged, (0, PV.R)(VV))
      },
      buyShopItem(VV) {
        var GV;
        let {
          categoryKey: FV,
          itemKey: kV,
          userInput: iV
        } = VV;
        null === (GV = (0, fV.g)()) || void 0 === GV || GV.send(PV.e.ItemBought, {
          categoryKey: FV,
          itemKey: kV,
          shopVersion: IV.b.get("_shopVersion"),
          userInput: iV
        })
      },
      saveBedwarsQuickBuy(VV) {
        var GV;
        let {
          pins: FV
        } = VV;
        null === (GV = (0, fV.g)()) || void 0 === GV || GV.clientApi.sendMessageToServer(PF.e, {
          bedwarsQuickBuyPins: FV
        })
      },
      setLobbyPromoShown(VV) {
        var GV;
        null === (GV = (0, fV.g)()) || void 0 === GV || GV.clientApi.sendMessageToServer(HF.o, {
          shown: VV
        })
      }
    };
    let xF = !1;
    var sF = FV(7735);
    const NF = BG.w.LookFrozen | BG.w.ClicksSuppressed;

    function zF(VV, GV) {
      var FV;
      null !== (FV = (0, fV.g)()) && void 0 !== FV && FV.send(VV, GV) || console.warn(`[bloxd-wasm-client] message ${VV} not sent: no live game or the core's command ring is full`)
    }(0, cV.o)(SV.$, (VV => {
      const GV = (0, HV.h)(SV.$, VV);
      void 0 !== GV && XV.i.wX("setDiscordReportKey", GV)
    }));
    const bF = {
      ignorePlayer(VV) {
        zF(PV.e.IgnoreUser, (0, PV.A)({
          Ff: VV
        }))
      },
      reportPlayer(VV) {
        let {
          playerId: GV,
          chatMsgId: FV,
          contextChatMsgIds: kV,
          policy: iV,
          details: lV
        } = VV;
        zF(PV.e.UserReport, (0, PV.hb)({
          GK: GV,
          FK: FV,
          policy: iV,
          Bf: lV,
          kK: kV
        }))
      },
      reportWorldCodeChat(VV) {
        let {
          chatMsgId: GV,
          policy: FV,
          details: kV
        } = VV;
        zF(PV.e.UserReport, (0, PV.hb)({
          GK: "",
          FK: GV,
          policy: FV,
          Bf: kV,
          kK: []
        }))
      },
      requestDiscordReportKey(VV) {
        zF(PV.e.ReqDiscordReportKey, (0, PV.M)(VV))
      },
      reportLobbyOrGame(VV) {
        let {
          target: GV,
          policy: FV,
          details: kV
        } = VV;
        "customGame" === GV ? zF(PV.e.CustomGameReport, (0, PV.v)({
          policy: FV,
          Bf: kV
        })) : zF(PV.e.LobbyReport, (0, PV.D)({
          policy: FV,
          Bf: kV
        }))
      },
      updateMyCosmetic(VV) {
        zF(PV.e.UpdateMyCosmetic, (0, PV.db)(VV))
      },
      holdEmoteWheel(VV) {
        !VV || DG ? (0, sF.l)(NF, VV ? NF : 0) : XV.i.wX("requestEmoteWheelHoldRelease")
      }
    };
    var hF = FV(44310),
      QF = FV(9799);
    const Vk = [0, 0, 0],
      Gk = [0, 0, 0],
      Fk = [0, 0, 0],
      kk = {
        blockAtViewPoint(VV) {
          let {
            x: GV,
            y: FV
          } = VV;
          const kV = (0, fV.g)();
          if (null === kV || void 0 === kV || !kV.renderFrame.hasView) return null;
          const {
            renderFrame: iV,
            clientApi: lV,
            api: KV
          } = kV;
          let yV = 0;
          return function(VV, GV, FV, kV, iV, lV) {
            const fV = [Math.floor(GV[0]), Math.floor(GV[1]), Math.floor(GV[2])],
              KV = [0, 0, 0],
              yV = [1 / 0, 1 / 0, 1 / 0],
              IV = [1 / 0, 1 / 0, 1 / 0];
            for (let MV = 0; MV < 3; MV++) KV[MV] = Math.sign(FV[MV]), 0 !== KV[MV] && (IV[MV] = Math.abs(1 / FV[MV]), yV[MV] = (fV[MV] + (KV[MV] > 0 ? 1 : 0) - GV[MV]) / FV[MV]);
            let dV = 0,
              XV = Math.abs(FV[0]) > Math.abs(FV[1]) ? 0 : 1;
            for (Math.abs(FV[2]) > Math.abs(FV[XV]) && (XV = 2); dV <= kV;) {
              if (VV(fV[0], fV[1], fV[2])) return iV[0] = fV[0], iV[1] = fV[1], iV[2] = fV[2], lV[0] = 0, lV[1] = 0, lV[2] = 0, lV[XV] = -KV[XV], !0;
              XV = yV[0] < yV[1] ? 0 : 1, yV[2] < yV[XV] && (XV = 2), dV = yV[XV], fV[XV] += KV[XV], yV[XV] += IV[XV]
            }
            return !1
          }(((VV, GV, FV) => (yV = lV.getBlockId(VV, GV, FV), 0 !== yV)), iV.cameraPosition, function(VV, GV, FV, kV) {
            const iV = 2 * GV - 1,
              lV = 1 - 2 * FV,
              fV = VV(0) - iV * VV(3),
              KV = VV(4) - iV * VV(7),
              yV = VV(8) - iV * VV(11),
              IV = VV(1) - lV * VV(3),
              dV = VV(5) - lV * VV(7),
              XV = VV(9) - lV * VV(11);
            kV[0] = KV * XV - yV * dV, kV[1] = yV * IV - fV * XV, kV[2] = fV * dV - KV * IV;
            const MV = kV[0] * VV(3) + kV[1] * VV(7) + kV[2] * VV(11) < 0 ? -1 : 1,
              LV = Math.hypot(kV[0], kV[1], kV[2]) * MV;
            return kV[0] /= LV, kV[1] /= LV, kV[2] /= LV, kV
          }((VV => DV.w.viewProj(KV.apiView, 0, VV)), GV, FV, Vk), 128, Gk, Fk) ? {
            pos: [Gk[0], Gk[1], Gk[2]],
            normal: [Fk[0], Fk[1], Fk[2]],
            name: (0, QF.j)(yV)
          } : null
        }
      },
      ik = {
        setBlockHighlight(VV) {
          var GV;
          null === (GV = (0, fV.g)()) || void 0 === GV || GV.setBlockHighlight(VV)
        }
      };
    var lk = FV(2657),
      fk = FV(44312),
      Kk = FV(44163),
      yk = FV(44326),
      Ik = FV(2822),
      dk = FV(971);
    const Xk = {
        icon: ".EntireInventoryWrapper .InvenBodyRight .InvenItem .DrawnBlockIcon",
        fallbackRem: 4,
        asked: new Set
      },
      Mk = {
        icon: ".EntireInventoryWrapper .LazyLoadedItemWrapper .InvenItem .DrawnBlockIcon",
        fallbackRem: .9 * Xk.fallbackRem,
        asked: new Set
      },
      Lk = 2e3,
      jk = 4;
    let Rk = [],
      ek = !1,
      gk = !1,
      Yk = !1;
    const wk = new Set,
      Ok = [];
    let tk = 0,
      qk = null;

    function Ak() {
      return ek && (0, fk.e)()
    }

    function Tk() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : kV.gameBridge.latest("inventory");
      if (Yk && !gk) {
        for (const FV of VV.player) {
          var GV;
          if (null !== FV) ck(null !== (GV = FV.icon) && void 0 !== GV ? GV : FV.name, Xk)
        }
        for (const VV of [...DV.N, ...Rk]) ck(VV, Mk);
        ak()
      }
    }

    function ck(VV, GV) {
      GV.asked.has(VV) || wk.has(VV) || ("model" === kV.gameBridge.lookup("itemIcon", VV).kind ? (GV.asked.add(VV), Ok.push({
        name: VV,
        slot: GV
      })) : wk.add(VV))
    }

    function pk(VV) {
      Rk = VV, Tk()
    }

    function ak() {
      !Yk || gk || null !== qk || 0 === Ok.length || tk >= jk || (qk = (0, dk.d)((() => {
        qk = null;
        const VV = Ok.shift();
        void 0 !== VV && Yk && (tk++, async function(VV, GV) {
          var FV, iV;
          if (await (0, fk.i)(), !Yk) return void GV.asked.delete(VV);
          if (!(0, fk.e)()) return void(gk = !0);
          const lV = window.devicePixelRatio,
            fV = null !== (FV = null === (iV = document.querySelector(GV.icon)) || void 0 === iV ? void 0 : iV.getBoundingClientRect().width) && void 0 !== FV ? FV : 0,
            KV = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
            yV = Math.round((fV > 0 ? fV : GV.fallbackRem * KV) * lV);
          try {
            await kV.gameBridge.query("blockIcon", {
              name: VV,
              size: yV,
              lineWidth: (0, Ik.e)(lV)
            }) || GV.asked.delete(VV)
          } catch {
            GV.asked.delete(VV)
          }
        }(VV.name, VV.slot).finally((() => {
          tk--, ak()
        })), ak())
      }), {
        timeoutMs: Lk
      }))
    }
    var Bk = FV(9784),
      mk = FV(7916);
    const Dk = "particle-",
      Ck = new Set(mk.e);

    function Uk(VV) {
      return Ck.has(VV)
    }
    var Jk = FV(44330),
      Ek = FV(6317),
      uk = FV(6319);
    let rk = null,
      Zk = null;

    function Wk(VV) {
      const GV = VV.startsWith(uk.l),
        FV = VV.startsWith(uk.n),
        [kV, iV = kV, lV = kV] = (GV ? VV.slice(uk.l.length) : FV ? VV.slice(uk.n.length) : VV).split(uk.i);
      return {
        top: kV,
        left: iV,
        right: lV,
        half: GV,
        pane: FV
      }
    }

    function vk(VV) {
      const GV = null === rk ? void 0 : (0, Ek.b)(VV),
        FV = void 0 === GV ? 0 : rk.codes[GV];
      return 0 === FV ? void 0 : rk.pool[FV - 1]
    }
    var Sk = FV(6310),
      Pk = FV(13317);
    let Hk = null,
      nk = null;

    function xk(VV) {
      var GV, FV;
      return null !== (GV = null === (FV = nk) || void 0 === FV ? void 0 : FV.drawnBlockModelIconUrl(VV)) && void 0 !== GV ? GV : null
    }
    var sk = FV(41607),
      Nk = FV(41630);
    const zk = "item:";
    let bk = null,
      hk = null,
      Qk = null,
      Vi = null,
      Gi = !1,
      Fi = !1;

    function ki() {
      return Fi || (Fi = !0, (Hk ??= FV.e(3).then((() => FV(65179))).then((VV => (nk = VV, !0)), (VV => (console.warn("Block model icons failed to load, so model blocks show their flat sprite", VV), !1))), Hk).then((VV => {
        VV && (0, lk.c)()
      }))), Qk ??= Promise.all([(0, Sk.f)(), (Zk ??= FV.e(0).then((() => FV(65174))).then((VV => {
        let {
          BLOCK_FACE_RUNS: GV,
          BLOCK_FACES: FV,
          MAX_FACE_ITEM_ID: kV
        } = VV;
        rk = {
          codes: (0, uk.F)(GV, kV + 1),
          pool: FV.split(uk.w).map(Wk)
        }
      }), (VV => {
        throw Zk = null, VV
      })), Zk), (0, Nk.f)(), FV.e(287).then((() => FV(39271)))]).then((VV => {
        let [, , GV, FV] = VV;
        GV.followBundledTextures(), bk = GV, hk = FV, (0, lk.c)()
      }), (VV => {
        Qk = null, console.warn("[bloxd-wasm-client] the item icon tables did not load, so item icons stay blank", VV)
      })), Qk
    }

    function ii(VV) {
      var GV, FV;
      return null !== (GV = null === (FV = (0, sk.g)()) || void 0 === FV ? void 0 : FV.textureUrl(VV)) && void 0 !== GV ? GV : bk.itemSpriteUrl(VV)
    }

    function li(VV) {
      var GV, FV;
      return null !== (GV = null === (FV = (0, sk.g)()) || void 0 === FV ? void 0 : FV.textureUrl(VV)) && void 0 !== GV ? GV : bk.blockTextureUrl(VV)
    }

    function fi(VV) {
      var GV;
      return null !== (GV = (0, Sk.c)(VV)) && void 0 !== GV ? GV : VV
    }

    function Ki(VV) {
      const GV = (0, sk.g)();
      return null !== GV && (null !== GV.textureUrl(fi(VV)) || function(VV) {
        var GV, FV;
        return null !== (GV = null === (FV = nk) || void 0 === FV ? void 0 : FV.blockModelIconModels(VV)) && void 0 !== GV ? GV : [VV]
      }(VV).some((VV => null !== GV.modelUrl(VV))))
    }

    function yi(VV, GV) {
      var FV, kV, iV;
      return null !== (FV = null !== (kV = null !== (iV = li(VV)) && void 0 !== iV ? iV : null === GV || void 0 === GV ? void 0 : GV.rotated[VV]) && void 0 !== kV ? kV : null === GV || void 0 === GV ? void 0 : GV.animated[VV]) && void 0 !== FV ? FV : bk.notFoundUrl()
    }

    function Ii(VV) {
      return void 0 !== (0, Ek.b)(VV) ? VV : /^[1-9][0-9]*$/.test(VV) ? (0, Ek.f)(Number(VV)) : void 0
    }

    function di(VV) {
      var GV;
      if (VV.startsWith(zk)) {
        var FV;
        const GV = (0, Sk.c)(VV.slice(5));
        return null !== (FV = void 0 === GV ? null : ii(GV)) && void 0 !== FV ? FV : bk.notFoundUrl()
      }
      return null !== (GV = bk.particleUrl(VV)) && void 0 !== GV ? GV : bk.notFoundUrl()
    }

    function Xi(VV, GV) {
      let {
        half: FV,
        pane: kV
      } = GV;
      return kV ? "PaneBlock" : "StairsBlock" === VV ? VV : FV ? "SlabBlock" : "CubeBlock"
    }
    const Mi = {
        async blockIcon(VV) {
          var GV;
          let {
            name: kV,
            size: iV,
            lineWidth: lV
          } = VV;
          await ki();
          const fV = null !== (GV = Ii(kV)) && void 0 !== GV ? GV : kV,
            KV = function(VV, GV, FV) {
              return null !== nk && nk.hasBlockModelIcon(VV) ? nk.getBlockModelIconUrl(VV, GV, FV) : null
            }(fV, iV, lV);
          if (null !== KV) return KV;
          const yV = vk(fV),
            IV = (0, Ek.b)(fV),
            dV = void 0 === IV || null === hk ? void 0 : hk.itemTypeNameOf(IV);
          if (null === bk || void 0 === yV) return "";
          const XV = [yV.top, yV.left, yV.right].some((VV => null === li(VV))),
            MV = XV ? await (Vi ??= FV.e(9).then((() => FV(39539))).then((VV => (Gi && (Gi = !1, (0, lk.c)()), {
              rotated: VV.rotatedBlockTextures,
              animated: VV.animatedBlockTextures
            })), (VV => (Vi = null, Gi = !0, console.warn("[bloxd-wasm-client] the built block atlas did not load, so some block icons stay blank", VV), null))), Vi) : null;
          if (XV && null === MV) return "";
          const LV = {
              top: yi(yV.top, MV),
              left: yi(yV.left, MV),
              right: yi(yV.right, MV),
              itemType: Xi(dV, yV)
            },
            jV = (0, sk.f)(),
            RV = 0 === jV ? fV : `${fV}#${jV}`;
          return (await (0, Pk.e)()).drawBlockIconUrl(RV, iV, lV, (() => LV))
        }
      },
      Li = {
        itemIcon: function(VV) {
          var GV, FV, iV, lV;
          if (null === bk) return ki(), kV.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(VV);
          if (Uk(VV)) return {
            kind: "icon",
            url: null !== (FV = null !== (iV = null === (lV = (0, sk.g)()) || void 0 === lV ? void 0 : lV.textureUrl(VV)) && void 0 !== iV ? iV : bk.ingameIconUrl(VV)) && void 0 !== FV ? FV : bk.notFoundUrl()
          };
          if (VV.startsWith(Dk)) return {
            kind: "icon",
            url: di(VV.slice(9))
          };
          if (0 === (0, Ek.i)()) return (0, Jk.b)(), kV.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(VV);
          const fV = null !== (GV = Ii(VV)) && void 0 !== GV ? GV : VV,
            KV = (0, Ek.b)(fV),
            yV = void 0 === KV ? void 0 : hk.itemTypeNameOf(KV);
          if (void 0 !== vk(fV)) return {
            kind: "drawnBlock"
          };
          const IV = function(VV) {
            var GV;
            return null !== (GV = ii(fi(VV))) && void 0 !== GV ? GV : bk.notFoundUrl()
          }(fV);
          if (function(VV) {
              return null !== nk && nk.hasBlockModelIcon(VV)
            }(fV) && !Ki(fV)) return {
            kind: "model",
            url: IV,
            drawn: xk(fV)
          };
          if ("Gun" === yV) return {
            kind: "gun",
            url: IV
          };
          if (void 0 !== KV && "GrayscaleArmour" === hk.itemTypeOf(KV) || Object.hasOwn(Bk.b, fV)) {
            var dV;
            const GV = null !== (dV = (0, Bk.d)(VV)) && void 0 !== dV ? dV : (0, Bk.d)(fV);
            if (GV) return {
              kind: "item",
              url: IV,
              tint: GV
            }
          }
          return {
            kind: "item",
            url: IV
          }
        },
        hasIcon: function(VV) {
          return void 0 !== Ii(VV) || Uk(VV) || VV.startsWith(Dk)
        },
        isItemName: function(VV) {
          return void 0 !== Ii(VV)
        }
      };

    function ji() {
      (0, kV.installPageSources)({
        commands: {
          ...kV.DEFAULT_CLIENT_PAGE_SOURCES.commands,
          setChunkAddDistance: Kk.m,
          prewarmCreativeIcons: pk
        },
        queries: Mi,
        lookups: {
          ...kV.DEFAULT_CLIENT_PAGE_SOURCES.lookups,
          ...Li,
          bq: Kk.e,
          drawCallStats: yk.j,
          iconsDrawAhead: Ak
        }
      }), (0, lk.c)(), ki(), (0, SG.isWebKit)() || (0, fk.i)(), ek || (ek = !0, XV.i.subscribe("gameJoined", (() => {
        var VV;
        Yk = !1, null === (VV = qk) || void 0 === VV || VV(), qk = null;
        for (const {
            name: GV,
            slot: FV
          }
          of Ok.splice(0)) FV.asked.delete(GV)
      })), XV.i.subscribe("gamePlayable", (() => {
        Yk = !0, Tk()
      })), kV.gameBridge.subscribe("inventory", Tk), kV.gameBridge.subscribe("itemIconsVersion", (() => {
        wk.clear(), Tk()
      })))
    }
    var Ri = FV(460),
      ei = FV(44338);

    function gi(VV) {
      return VV.map(Math.floor).join(" ")
    }

    function Yi(VV) {
      return null === VV.amount || 1 === VV.amount ? VV.name : `${VV.amount} ${VV.name}`
    }
    var wi = FV(44008);

    function oi(VV) {
      var GV, FV, kV;
      if (!VV) return wi.h;
      const iV = VV.playerFeet();
      if (!iV) return "The player isn't in the world yet, so nothing in it can be seen.";
      const {
        slots: lV,
        heldSlot: fV
      } = VV.inventory();
      return function(VV) {
        const GV = [];
        null !== VV.game && GV.push(`Game: ${VV.game}.`);
        const FV = null === VV.health ? "" : `, health ${Math.round(VV.health)}${null===VV.maxHealth?"":` of ${Math.round(VV.maxHealth)}`}`;
        GV.push(`The player (the creator) stands at ${gi(VV.position)}${FV}, ${VV.creative?"in":"not in"} creative mode.`);
        const kV = VV.slots[VV.heldSlot];
        GV.push(kV ? `Holding (slot ${VV.heldSlot}): ${Yi(kV)}.` : `Holding nothing (slot ${VV.heldSlot} is empty).`);
        const iV = VV.slots.flatMap(((VV, GV) => VV ? [`slot ${GV}: ${Yi(VV)}`] : []));
        GV.push(iV.length > 0 ? `Inventory: ${iV.join(", ")}.` : "Inventory: empty.");
        const lV = GV => Math.hypot(GV.position[0] - VV.position[0], GV.position[1] - VV.position[1], GV.position[2] - VV.position[2]),
          fV = [...VV.nearby].sort(((VV, GV) => lV(VV) - lV(GV)));
        if (0 === fV.length) GV.push("No other players or mobs are near enough to see.");
        else {
          GV.push("Near them, nearest first:");
          for (const VV of fV.slice(0, 20)) {
            const FV = "player" === VV.kind ? `player "${VV.name||"?"}"` : VV.name && VV.name !== VV.kind ? `${VV.kind} "${VV.name}"` : VV.kind,
              kV = Math.round(lV(VV));
            GV.push(`- ${FV} at ${gi(VV.position)}, ${kV} block${1===kV?"":"s"} away`)
          }
          fV.length > 20 && GV.push(`- and ${fV.length-20} more further away`)
        }
        return VV.droppedItems > 0 && GV.push(`${VV.droppedItems} dropped item${1===VV.droppedItems?" is":"s are"} on the ground nearby.`), GV.join("\n")
      }({
        game: null !== (GV = (0, sG.b)().gameNameWithVariation) && void 0 !== GV ? GV : null,
        position: iV,
        health: null !== (FV = IV.b.get("_health")) && void 0 !== FV ? FV : null,
        maxHealth: null !== (kV = IV.b.get("_totalMaxHealth")) && void 0 !== kV ? kV : null,
        creative: !0 === IV.b.get("creative"),
        heldSlot: fV,
        slots: lV,
        nearby: VV.nearby(),
        droppedItems: VV.droppedItems()
      })
    }

    function Oi(VV) {
      if (null === VV || void 0 === VV || !VV.isCoreRunning) return null;
      const {
        api: GV,
        chunks: FV,
        items: kV,
        tables: iV
      } = VV;
      return {
        playerFeet() {
          const VV = GV.Yq(GV.localId);
          return null !== VV && void 0 !== VV && VV.every(Number.isFinite) ? VV : null
        },
        chunkBlocks: VV => FV.isLoaded(VV[0], VV[1], VV[2]) ? (VV, GV, kV) => FV.Af(VV, GV, kV) : null,
        blockName: VV => iV.nameOfId(VV),
        inventory: () => ({
          slots: kV.playerItems().map((VV => VV ? {
            name: VV.name,
            amount: VV.amount
          } : null)),
          heldSlot: kV.selectedSlot
        }),
        nearby() {
          const FV = [];
          for (let iV = 0; iV < GV.idStr.length; iV++) {
            var kV;
            const lV = GV.idStr[iV],
              fV = GV.serverIds[iV],
              KV = GV.kinds[iV];
            if (null === lV || GV.isLocal(fV) || KV >>> DV.e !== DV.t.Lifeform) continue;
            const yV = GV.Yq(fV),
              IV = Ri.g[KV & DV.h];
            yV && void 0 !== IV && FV.push({
              kind: "Player" === IV ? "player" : IV,
              name: null !== (kV = VV.clientApi.getEntityName(lV)) && void 0 !== kV ? kV : null,
              position: yV
            })
          }
          return FV
        },
        droppedItems() {
          let VV = 0;
          for (let FV = 0; FV < GV.idStr.length; FV++) null !== GV.idStr[FV] && GV.kinds[FV] >>> DV.e === DV.t.Item && VV++;
          return VV
        }
      }
    }
    const ti = {
        worldCodeAiChunk: VV => Promise.resolve(function(VV, GV) {
          if (!VV) return wi.d;
          const FV = VV.playerFeet();
          if (!FV) return "The player isn't in the world yet, so no blocks can be seen.";
          const kV = mV.h.UX,
            iV = (0, ei.i)(null !== GV && void 0 !== GV ? GV : FV, kV),
            lV = VV.chunkBlocks(iV);
          return lV ? (0, ei.d)(iV, kV, ((GV, FV, kV) => {
            const iV = lV(GV, FV, kV);
            return 0 === iV ? null : VV.blockName(iV).split("|")[0]
          }), FV) : `The chunk from ${iV.join(" ")} isn't loaded: only chunks near the player are. The player's feet are at ${FV.map(Math.floor).join(" ")}.`
        }(Oi((0, fV.g)()), VV)),
        worldCodeAiGameState: () => Promise.resolve(oi(Oi((0, fV.g)())))
      },
      qi = function(VV) {
        const GV = DF(),
          kV = DF(),
          iV = new Set,
          lV = new Set,
          fV = () => {
            var GV, FV;
            return null !== (GV = null === (FV = VV.runtime()) || void 0 === FV ? void 0 : FV.currentViewer) && void 0 !== GV ? GV : null
          };
        let KV = null,
          yV = null;
        const IV = (VV, GV) => ({
            current: VV,
            watch(FV) {
              let kV = VV();
              return GV.add((() => {
                const GV = VV();
                GV !== kV && (kV = GV, FV(GV))
              }))
            }
          }),
          dV = VV => ({
            watch: GV => (VV.add(GV), () => {
              VV.delete(GV)
            })
          }),
          LV = VV => {
            const GV = fV(),
              FV = null === GV || void 0 === GV ? void 0 : GV.view;
            GV && FV && GV.seek(Math.max(0, Math.min(FV.totalTicks - 1, FV.PX + VV * tV.Jd)))
          },
          jV = {
            replay: IV((() => {
              var VV;
              const GV = fV(),
                FV = null !== (VV = null === GV || void 0 === GV ? void 0 : GV.view) && void 0 !== VV ? VV : null;
              return null === GV || null === FV || FV.state === tV.yd.None ? (KV = null, null) : (KV = (0, MV.m)(KV, {
                id: GV.id,
                PX: FV.PX,
                totalTicks: FV.totalTicks,
                qM: tV.Jd,
                playing: FV.state === tV.yd.Playing,
                speed: FV.speed,
                cameraMode: FV.cameraMode,
                freecam: "freecam" === FV.cameraMode
              }), KV)
            }), GV),
            replayEdits: IV((() => {
              var VV;
              const GV = fV(),
                FV = null !== (VV = null === GV || void 0 === GV ? void 0 : GV.view) && void 0 !== VV ? VV : null;
              return null === GV || null === FV || FV.state === tV.yd.None ? (yV = null, null) : (yV = (0, MV.m)(yV, {
                cameraKeyframes: [...GV.keyframes],
                playbackMark: FV.mark,
                fileName: GV.fileName,
                unsavedChanges: GV.unsavedChanges,
                suggestSaveAs: GV.suggestSaveAs
              }), yV)
            }), GV),
            replayRecorder: IV((() => {
              var GV, FV;
              return null !== (GV = null === (FV = VV.runtime()) || void 0 === FV ? void 0 : FV.recorder.current) && void 0 !== GV ? GV : aF.c.states.replayRecorder.current()
            }), kV),
            replayVideoExporting: {
              current: cF.e,
              watch: VV => (0, XV.m)("replayViewer|videoExportChanged", (() => {
                VV((0, cF.e)())
              }))
            }
          },
          RV = {
            replayUiActionRequested: dV(lV),
            replayViewerRequested: dV(iV)
          },
          eV = VV => {
            for (const GV of iV) GV(VV)
          },
          gV = () => {
            var kV;
            !0 === (null === (kV = fV()) || void 0 === kV ? void 0 : kV.isOpen) && Promise.all([FV.e(134), FV.e(92)]).then((() => FV(65167))).then((FV => {
              let {
                startWasmReplayVideoExport: kV
              } = FV;
              return kV({
                viewer: fV,
                canvas: () => {
                  var GV, FV;
                  return null !== (GV = null === (FV = VV.canvas) || void 0 === FV ? void 0 : FV.call(VV)) && void 0 !== GV ? GV : null
                },
                watchViewer: GV.add,
                requestViewer: eV
              })
            }), (VV => {
              console.error("Couldn't load the video export", VV), LF.NotificationProvider.showAlertPopup({
                title: "Video export failed",
                subtitle: "Check your connection, then try again."
              })
            })).catch((VV => {
              console.error("The video export failed", VV)
            }))
          },
          YV = {
            replayAction(VV) {
              if ((0, cF.e)()) return;
              const GV = fV();
              switch (VV) {
                case "replaySkipBack":
                  LV(-1);
                  break;
                case "replaySkipForward":
                  LV(1);
                  break;
                case "replaySpeedUp":
                case "replaySpeedDown":
                  null !== GV && void 0 !== GV && GV.view && GV.setSpeed((0, TF.l)(GV.view.speed, "replaySpeedUp" === VV ? "up" : "down"));
                  break;
                case "replayRecordKeyframe":
                  null === GV || void 0 === GV || GV.addKeyframe()
              }
            },
            setReplayPlaying(VV) {
              var GV, FV;
              (0, cF.e)() || (VV ? null === (GV = fV()) || void 0 === GV || GV.play() : null === (FV = fV()) || void 0 === FV || FV.pause())
            },
            seekReplay(VV) {
              var GV;
              let {
                PX: FV,
                ignorePlaybackMark: kV
              } = VV;
              null === (GV = fV()) || void 0 === GV || GV.seek(FV, null !== kV && void 0 !== kV && kV)
            },
            setReplayCameraMode(VV) {
              var GV;
              null === (GV = fV()) || void 0 === GV || GV.setCameraMode(VV)
            },
            syncReplayCameraMode() {},
            setReplayCameraKeyframe(VV) {
              var GV;
              null === (GV = fV()) || void 0 === GV || GV.setKeyframe(VV)
            },
            moveReplayCameraKeyframe(VV) {
              var GV;
              let {
                from: FV,
                to: kV
              } = VV;
              null === (GV = fV()) || void 0 === GV || GV.moveKeyframe(FV, kV)
            },
            deleteReplayCameraKeyframes(VV) {
              var GV;
              let {
                start: FV,
                end: kV
              } = VV;
              null === (GV = fV()) || void 0 === GV || GV.deleteKeyframes(FV, kV)
            },
            setReplayPlaybackMark(VV) {
              var GV;
              null === (GV = fV()) || void 0 === GV || GV.setMark(VV)
            },
            playReplayFromStart() {
              var VV, GV;
              null === (VV = fV()) || void 0 === VV || VV.setMark(null, {
                edit: !1
              }), null === (GV = fV()) || void 0 === GV || GV.seek(0, !0)
            },
            cropReplay(VV) {
              var GV, FV;
              let {
                start: kV,
                end: iV
              } = VV;
              return !(0, cF.e)() && (null !== (GV = null === (FV = fV()) || void 0 === FV ? void 0 : FV.crop(kV, iV)) && void 0 !== GV && GV)
            },
            holdReplayForShaderPackFailure(VV) {
              const GV = fV();
              GV && (GV.holdForShaderPackFailure(), function(VV) {
                FV.e(164).then((() => FV(42096))).then((GV => {
                  let {
                    shaderPackPage: FV
                  } = GV;
                  FV.block(VV)
                })).catch((VV => {
                  console.warn("[bloxd-wasm-client] the shader pack could not be blocked", VV)
                }))
              }(VV))
            },
            exportReplayVideo() {
              gV()
            },
            toggleRecording() {
              var GV;
              null === (GV = VV.runtime()) || void 0 === GV || GV.recorder.toggleRecording()
            },
            saveClip() {
              var GV;
              null === (GV = VV.runtime()) || void 0 === GV || GV.recorder.saveClip()
            },
            setRecorderPrefs(GV) {
              var FV;
              let {
                clipping: kV,
                clipSeconds: iV
              } = GV;
              null === (FV = VV.runtime()) || void 0 === FV || FV.recorder.setPrefs(kV, iV)
            },
            setReplayViewerOpen(GV) {
              var FV;
              (0, cG.h)(GV) && (null === (FV = VV.runtime()) || void 0 === FV || FV.recorder.viewerShown(GV))
            },
            recordFlyingMiddleText(GV) {
              var FV;
              let {
                content: kV,
                Zi: iV,
                angle: lV,
                Wi: fV
              } = GV;
              null === (FV = VV.runtime()) || void 0 === FV || FV.recorder.recordFlyingText(JSON.stringify(kV), iV, lV, fV)
            },
            dragReplayCamera(GV) {
              var FV;
              let {
                dx: kV,
                dy: iV
              } = GV;
              null === (FV = VV.freecam()) || void 0 === FV || FV.drag(kV, iV)
            },
            moveReplayFreecam(GV) {
              var FV;
              null === (FV = VV.freecam()) || void 0 === FV || FV.move(GV)
            },
            holdReplayFreecamVertical(GV) {
              var FV;
              let {
                action: kV,
                held: iV
              } = GV;
              null === (FV = VV.freecam()) || void 0 === FV || FV.holdVertical(kV, iV)
            }
          },
          wV = VV => {
            var GV;
            const FV = fV(),
              kV = null !== (GV = null === FV || void 0 === FV ? void 0 : FV.view) && void 0 !== GV ? GV : null;
            BF.has(VV) ? (VV => {
              for (const GV of lV) GV(VV)
            })(VV) : mF.has(VV) ? YV.replayAction(VV) : "replayPlayPause" === VV ? FV && kV && kV.state !== tV.yd.None && YV.setReplayPlaying(kV.state !== tV.yd.Playing) : "replayChangeCameraMode" === VV ? null === FV || void 0 === FV || FV.cycleCameraMode() : "replayExit" === VV ? !0 === (null === FV || void 0 === FV ? void 0 : FV.inPlayback) && (0, sG.l)((0, pF.f)()) : "replayExportVideo" === VV && gV()
          };
        let oV = !1;
        return {
          states: jV,
          events: RV,
          commands: YV,
          lookups: {
            replayCamera() {
              var GV, FV, kV;
              return !0 !== (null === (GV = fV()) || void 0 === GV ? void 0 : GV.isOpen) ? null : null !== (FV = null === (kV = VV.cameraView) || void 0 === kV ? void 0 : kV.call(VV)) && void 0 !== FV ? FV : null
            },
            leaveGameReloadsPage() {
              var VV;
              return !0 === (null === (VV = fV()) || void 0 === VV ? void 0 : VV.inPlayback)
            }
          },
          feed: {
            viewerChanged: () => {
              var VV;
              const FV = !0 === (null === (VV = fV()) || void 0 === VV ? void 0 : VV.inPlayback);
              FV !== oV && (oV = FV, XV.i.wX("connectedGameChanged")), GV.fire()
            },
            recorderChanged: kV.fire,
            keyDown: VV => {
              var GV;
              switch (VV) {
                case "recordGame":
                  return void YV.toggleRecording();
                case "recordClip":
                  return void((0, cG.e)() || YV.saveClip())
              }(0, cF.e)() || ("replayViewerOpen" !== VV ? VV.startsWith("replay") && ((0, cG.e)() || !0 === (null === (GV = fV()) || void 0 === GV ? void 0 : GV.inPlayback)) && wV(VV) : eV("toggle"))
            }
          }
        }
      }({
        runtime: iV.p,
        cameraView: () => {
          var VV;
          const GV = null === (VV = (0, fV.g)()) || void 0 === VV ? void 0 : VV.renderFrame;
          if (!GV) return null;
          const [FV, kV, iV] = GV.cameraPosition, [lV, KV, yV] = GV.cameraDirection;
          return {
            position: [FV, kV, iV],
            direction: [lV, KV, yV]
          }
        },
        canvas: () => {
          var VV, GV, FV;
          return null !== (VV = null === (GV = (FV = (0, lV.B)()).canvas) || void 0 === GV ? void 0 : GV.call(FV)) && void 0 !== VV ? VV : null
        },
        freecam: iV.o
      }),
      Ai = {
        states: {
          ...YG,
          ...qG.o,
          ...qi.states,
          ...JF,
          ...QV
        },
        events: {
          ...wG,
          ...pV,
          ...qG.g,
          ...rV.c,
          ...hF.g,
          ...qi.events,
          ...EF,
          ...uV.g
        },
        commands: {
          ...EV,
          ...OG,
          ...BV,
          ...qG.c,
          ...gF,
          ...bF,
          ...uV.e,
          ...bG,
          ...qi.commands,
          ...nF,
          ...VG,
          ...ik,
          ...AG
        },
        queries: {
          ...qG.k,
          ...ti
        },
        lookups: {
          ...tG,
          ...xV,
          ...hF.k,
          ...qi.lookups,
          ...JV,
          ...AF,
          ...kk,
          ...GG
        }
      };

    function Ti() {
      (0, KV.e)(cV.s), (0, iV.r)(qi.feed), (0, rV.g)(), wF(), xF || (xF = !0, (0, cV.o)(SV.r, (VV => {
        const GV = (0, HV.h)(SV.r, VV);
        (0, HV.d)(GV) && XV.i.wX("showShopFromServer", {
          toggle: GV.ml,
          Dl: GV.Dl
        }, !0)
      })), (0, cV.o)(OV.zc.OverShopInfo, (VV => {
        const GV = (0, HV.i)(VV);
        (0, HV.d)(GV) && XV.i.wX("overShopInfo", GV.info, !0)
      })), (0, cV.o)(OV.zc.ShowShopTutorial, (() => {
        XV.i.wX("showShopTutorial", null, !0)
      }))), vF || (vF = !0, (0, cV.i)((() => {
        var VV;
        (0, uF.resetLeaveEvents)(), null === (VV = SF) || void 0 === VV || VV(), SF = (0, cV.e)() ? (0, ZF.onVisitSessionGameServerConnected)(cV.e) : null, (0, cV.e)() || XV.i.wR()
      })), (0, cV.o)(OV.zc.SetCookie, (VV => {
        const GV = (0, HV.i)(VV),
          FV = (0, sG.b)().gameNameWithVariation;
        (0, HV.d)(GV) && "string" === typeof GV.key && null !== FV && (0, rF.setCookie)(FV, GV.key, GV.value)
      })), (0, cV.o)(OV.zc.LeaveValues, (VV => {
        const GV = (0, HV.i)(VV);
        if ((0, HV.d)(GV) && "string" === typeof GV.leaveEventType) {
          const {
            leaveEventType: VV,
            category: FV,
            subCategory: kV,
            value: iV
          } = GV;
          (0, uF.updateLeaveValue)({
            leaveEventType: VV,
            category: FV,
            subCategory: kV,
            value: iV
          })
        }
      })), (0, cV.o)(OV.zc.CustomAnalyticsEvent, (VV => {
        const GV = (0, HV.i)(VV);
        if ((0, HV.d)(GV) && "string" === typeof GV.cat1) {
          const {
            cat1: VV,
            cat2: FV,
            cat3: kV,
            value: iV
          } = GV;
          (0, uF.logCustomAnalyticsEvent)({
            cat1: VV,
            cat2: FV,
            cat3: kV,
            value: iV
          })
        }
      })), (0, cV.o)(OV.zc.ProgressionEvent, (VV => {
        const GV = (0, HV.i)(VV);
        if ((0, HV.d)(GV)) {
          const {
            type: VV,
            location1: FV,
            location2: kV,
            location3: iV,
            score: lV
          } = GV;
          (0, uF.logProgressionEvent)({
            type: VV,
            location1: FV,
            location2: kV,
            location3: iV,
            score: lV
          })
        }
      })), (0, cV.o)(OV.zc.ResourceEvent, (VV => {
        const GV = (0, HV.i)(VV);
        if ((0, HV.d)(GV)) {
          const {
            type: VV,
            resourceType: FV,
            amount: kV,
            category: iV,
            itemName: lV
          } = GV;
          (0, uF.logResourceEvent)({
            type: VV,
            resourceType: FV,
            amount: kV,
            category: iV,
            itemName: lV
          })
        }
      })), (0, cV.o)(OV.zc.LeaderboardResponse, (VV => {
        const GV = (0, HV.i)(VV);
        if ((0, HV.d)(GV)) {
          const {
            category: VV,
            timeframe: FV,
            seeTop: kV,
            data: iV
          } = GV;
          XV.i.wX("leaderboardResponse", {
            category: VV,
            timeframe: FV,
            seeTop: kV,
            data: iV
          })
        }
      })), (0, cV.o)(SV.x, (VV => {
        const GV = (0, HV.h)(SV.x, VV);
        "string" === typeof GV && (0, WF.b)(VV.conn, GV)
      })), (0, cV.o)(SV.z, (VV => {
        const GV = (0, HV.h)(SV.z, VV);
        "string" === typeof GV && console.error(`[logErrorToConsole]: ${GV}`)
      }))), NV(), (0, hF.b)(), zG || (zG = !0, (0, cV.o)(SV.k, (VV => {
        const GV = (0, HV.h)(SV.k, VV);
        void 0 !== GV && (0, NG.n)(GV)
      }))), fF(), ZG(), iG || (iG = !0, (0, lV.s)(lG)), kV.gameBridge.attach(Ai), ji()
    }
  },
  41630: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => fV,
      f: () => KV
    });
    var kV = FV(41633);
    let iV = null,
      lV = null;

    function fV() {
      return iV ??= FV.e(85).then((() => FV(44587))).catch((VV => {
        throw iV = null, VV
      })), iV
    }

    function KV() {
      return lV ??= Promise.all([fV(), (0, kV.g)()]).then((VV => {
        let [GV] = VV;
        return GV
      }), (VV => {
        throw lV = null, VV
      })), lV
    }
  },
  41513: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => iV
    });
    const kV = {
      wait: function(VV) {
        return new Promise((GV => {
          setTimeout(GV, VV)
        }))
      },
      stallMs: 2e4
    };
    class iV {
      constructor(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kV;
        this.url = VV, this.options = GV, this.timing = FV, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = VV
      }
      ready() {
        if (null === this.fetched) {
          const VV = new AbortController;
          this.fetchAbort = VV, this.fetched = this.fetchWithRetries(VV.signal).then((GV => (this.fetchAbort === VV && (this.fetchAbort = null), GV)))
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
      async fetchWithRetries(VV) {
        for (let GV = 0;; GV++) {
          const FV = new URL(this.url);
          if (GV > 0 && FV.searchParams.set("cache-bust", `${Date.now()}-${GV}`), await this.fetchWhole(FV, VV)) return this.scriptUrl = FV, !0;
          if (GV >= 3 || VV.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** GV), VV.aborted) return !1
        }
      }
      async fetchWhole(VV, GV) {
        const FV = new AbortController;
        let kV;
        const iV = () => {
            clearTimeout(kV), kV = setTimeout((() => {
              FV.abort()
            }), this.timing.stallMs)
          },
          lV = () => {
            FV.abort()
          };
        GV.addEventListener("abort", lV, {
          once: !0
        }), iV();
        try {
          var fV;
          const GV = await fetch(VV, {
            signal: FV.signal
          });
          if (!GV.ok) return !1;
          const kV = null === (fV = GV.body) || void 0 === fV ? void 0 : fV.getReader();
          if (!kV) return !1;
          for (;;) {
            const {
              done: VV
            } = await kV.read();
            if (VV) return !0;
            iV()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(kV), GV.removeEventListener("abort", lV)
        }
      }
    }
  },
  9784: (VV, GV, FV) => {
    function kV(VV) {
      let GV = lV[VV];
      const FV = VV.split(" ");
      if (FV.splice(FV.length - 2, 2), FV.length > 0) {
        const VV = FV.join(" "),
          kV = iV[VV];
        kV && (GV = kV)
      }
      return GV
    }
    FV.d(GV, {
      b: () => lV,
      d: () => kV
    });
    const iV = {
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
      lV = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  42499: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => fV,
      h: () => iV,
      l: () => lV,
      o: () => KV,
      q: () => yV
    });
    var kV = FV(799);
    const iV = "Plugin|LobbyPromo|Offer",
      lV = "Plugin|LobbyPromo|Open",
      fV = "Plugin|LobbyPromo|Close",
      KV = "lobbyPromoShown";

    function yV(VV) {
      if (null === VV || "object" !== typeof VV) return null;
      const GV = VV.pack;
      return (0, kV.F)(GV) ? {
        pack: GV
      } : null
    }
  },
  9951: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => kV
    });
    const kV = {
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
  39280: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => kV,
      f: () => iV
    });
    const kV = "bedwarsQuickBuy",
      iV = ["damage", "protection", "generator"]
  },
  7916: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => kV
    });
    const kV = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);