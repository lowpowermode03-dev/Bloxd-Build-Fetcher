export const id = 65;
export const ids = [65];
export const modules = {
  45374: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => sU,
      h: () => XU,
      j: () => cU
    });
    const EU = 6e3;

    function cU(UU, pU) {
      return [Math.floor(UU[0] / pU) * pU, Math.floor(UU[1] / pU) * pU, Math.floor(UU[2] / pU) * pU]
    }

    function XU(UU) {
      const pU = (null !== UU && void 0 !== UU ? UU : "").match(/-?\d+(?:\.\d+)?/g);
      return pU && pU.length >= 3 ? [Number(pU[0]), Number(pU[1]), Number(pU[2])] : null
    }

    function dU(UU, pU) {
      return UU === pU ? String(UU) : `${UU}-${pU}`
    }

    function HU(UU, pU, aU, EU) {
      const cU = [];
      let XU = new Map;
      for (let dU = UU[2]; dU < UU[2] + pU; dU++) {
        const HU = new Map;
        let sU = UU[0];
        for (; sU < UU[0] + pU;) {
          const cU = EU(sU, aU, dU);
          let hU = sU;
          for (; hU + 1 < UU[0] + pU && EU(hU + 1, aU, dU) === cU;) hU++;
          if (null !== cU) {
            const UU = `${sU} ${hU} ${cU}`,
              pU = XU.get(UU);
            pU ? (pU.z1 = dU, XU.delete(UU), HU.set(UU, pU)) : HU.set(UU, {
              x0: sU,
              x1: hU,
              z0: dU,
              z1: dU,
              name: cU
            })
          }
          sU = hU + 1
        }
        cU.push(...XU.values()), XU = HU
      }
      return cU.push(...XU.values()), cU.sort(((UU, pU) => UU.z0 - pU.z0 || UU.x0 - pU.x0)).map((UU => `x${dU(UU.x0,UU.x1)} z${dU(UU.z0,UU.z1)} ${UU.name}`))
    }

    function sU(UU, pU, aU, cU) {
      let XU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : EU;
      const sU = [UU[0] + pU - 1, UU[1] + pU - 1, UU[2] + pU - 1],
        hU = null !== cU && cU.every(((pU, aU) => Math.floor(pU) >= UU[aU] && Math.floor(pU) <= sU[aU])),
        DU = [`The chunk from ${UU.join(" ")} to ${sU.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
      null !== cU && DU.push(`The player's feet are at ${cU.map(Math.floor).join(" ")}, ${hU?"in this chunk":"outside this chunk"}.`);
      const vU = [];
      for (let EU = UU[1]; EU <= sU[1]; EU++) {
        const cU = HU(UU, pU, EU, aU).join("; "),
          XU = vU[vU.length - 1];
        (null === XU || void 0 === XU ? void 0 : XU.boxes) === cU ? XU.to = EU : vU.push({
          from: EU,
          to: EU,
          boxes: cU
        })
      }
      const AU = vU.filter((UU => "" !== UU.boxes));
      0 === AU.length && DU.push("It is all air.");
      let nU = DU.join("\n").length;
      for (const EU of AU) {
        const UU = `y${dU(EU.from,EU.to)}: ${EU.boxes}`;
        if (nU += UU.length + 1, nU > XU) {
          DU.push(`Cut short: the layers from y${EU.from} up aren't shown, as there are too many blocks.`);
          break
        }
        DU.push(UU)
      }
      return DU.join("\n")
    }
  },
  13890: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => cU
    });
    var EU = aU(28);

    function cU() {
      return !EU.e.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  43654: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => dU,
      f: () => XU,
      h: () => cU
    });
    const EU = [.25, .5, 1, 2, 4, 8, 16];

    function cU(UU, pU) {
      const aU = EU;
      let cU = aU.indexOf(UU);
      return -1 === cU && (cU = aU.findIndex((pU => pU >= UU)), -1 === cU && (cU = aU.length - 1)), "up" === pU ? aU[Math.min(cU + 1, aU.length - 1)] : aU[Math.max(cU - 1, 0)]
    }

    function XU(UU) {
      return UU <= EU[0]
    }

    function dU(UU) {
      return UU >= EU[EU.length - 1]
    }
  },
  13798: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => HU,
      e: () => DU,
      g: () => dU,
      h: () => sU,
      j: () => hU,
      l: () => vU
    });
    var EU = aU(31),
      cU = aU(2791);

    function XU() {
      var UU, pU;
      return null !== (UU = null === (pU = cU.e.get("_spectatorHud")) || void 0 === pU ? void 0 : pU.watchingId) && void 0 !== UU ? UU : null
    }

    function dU() {
      return null !== XU()
    }

    function HU() {
      var UU;
      return null !== (null !== (UU = cU.e.get("_spectatorHud")) && void 0 !== UU ? UU : null)
    }

    function sU(UU) {
      return function() {
        dU() || UU(...arguments)
      }
    }

    function hU(UU) {
      const pU = sU(UU),
        aU = [(0, EU.o)("yourAttackHit", pU), (0, EU.o)("damagedByOtherPlayer", pU), (0, EU.o)("localGunHitmarker", UU)];
      return () => {
        for (const UU of aU) UU()
      }
    }

    function DU(UU, pU) {
      if (null === UU || void 0 === UU) return !1;
      const aU = XU();
      return null === aU ? pU(UU) : `${UU}` === `${aU}`
    }

    function vU(UU) {
      let pU = XU();
      return cU.e.subscribe("_spectatorHud", (() => {
        const aU = XU();
        aU !== pU && (pU = aU, UU(aU))
      }))
    }
  },
  42673: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => hU,
      g: () => sU
    });
    var EU = aU(7096),
      cU = aU(7104);
    let XU = null,
      dU = null;

    function HU(UU) {
      const pU = UU.startsWith(cU.o),
        aU = UU.startsWith(cU.q),
        [EU, XU = EU, dU = EU] = (pU ? UU.slice(cU.o.length) : aU ? UU.slice(cU.q.length) : UU).split(cU.l);
      return {
        top: EU,
        left: XU,
        right: dU,
        half: pU,
        pane: aU
      }
    }

    function sU() {
      return dU ??= aU.e(0).then((() => aU(45597))).then((UU => {
        let {
          BLOCK_FACE_RUNS: pU,
          BLOCK_FACES: aU,
          MAX_FACE_ITEM_ID: EU
        } = UU;
        XU = {
          codes: (0, cU.H)(pU, EU + 1),
          pool: aU.split(cU.y).map(HU)
        }
      }), (UU => {
        throw dU = null, UU
      })), dU
    }

    function hU(UU) {
      const pU = null === XU ? void 0 : (0, EU.e)(UU),
        aU = void 0 === pU ? 0 : XU.codes[pU];
      return 0 === aU ? void 0 : XU.pool[aU - 1]
    }
  },
  42707: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => sU,
      h: () => HU
    });
    var EU = aU(7104);
    let cU = null,
      XU = null;

    function dU(UU, pU, aU) {
      const cU = new Set,
        XU = (0, EU.D)(pU);
      let dU = 0;
      for (const [EU, HU] of UU.entries()) EU === XU[dU] ? dU++ : cU.add(HU);
      if ("" !== aU)
        for (const HU of aU.split(EU.y)) cU.add(HU);
      return cU
    }

    function HU() {
      return XU ??= aU.e(312).then((() => aU(42538))).then((UU => {
        let {
          ITEM_SPRITES: pU,
          ITEM_SPRITES_WITHOUT_FILE: aU,
          ITEM_FILES_WITHOUT_SPRITE: XU
        } = UU;
        cU = dU(pU.split(EU.y), aU, XU)
      }), (UU => {
        throw XU = null, UU
      })), XU
    }

    function sU(UU) {
      var pU, aU;
      return null !== (pU = null === (aU = cU) || void 0 === aU ? void 0 : aU.has(UU)) && void 0 !== pU && pU
    }
  },
  8658: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => TU,
      i: () => bU
    });
    var EU = aU(1824),
      cU = aU(31);
    var XU = aU(153);
    var dU = aU(455);
    var HU = aU(5061),
      sU = aU(8660),
      hU = aU(8678),
      DU = aU(8477);
    class vU {
      constructor(UU, pU, aU, EU, cU, XU) {
        this.id = UU, this.type = pU, this.parameters = aU, this.tearDownNotification = EU, this.onDonePromise = cU, this.resolveRequest = XU
      }
    }
    const AU = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class nU {
      constructor(UU, pU, aU, EU, cU, XU) {
        this.id = UU, this.type = pU, this.parameters = aU, this.resolveRequest = EU, this.onDonePromise = cU, this.tearDownNotification = XU, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const dU = bU[pU];
        if (!dU) throw console.error(`No QTE implementation registered for type: ${pU}`), new Error(`No QTE implementation registered for type: ${pU}`);
        this.implementation = new dU(aU, (UU => {
          this.isCompleted = !0, this.resolveRequest(UU)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = cU.n.subscribe("QTEMouseState", (UU => {
          let {
            isDown: pU
          } = UU;
          this.isCompleted || this.implementation.handleMouseInput(pU)
        })), this.stopInputActions = (0, hU.i)((UU => {
          this.isCompleted || !AU.has(UU.action) && !(0, hU.f)(UU) || this.implementation.handleMouseInput(UU.down)
        })), this.tickSub = cU.n.subscribe("noaTick", (UU => {
          if (this.isCompleted) return;
          const pU = UU / 1e3;
          this.implementation.handleTick(pU)
        })), this.stopShellTicks = (0, sU.C)((() => {
          this.isCompleted || this.implementation.handleTick(HU.o / 1e3)
        }))
      }
      cleanup() {
        var UU, pU;
        this.mouseSub && (cU.n.unsubscribe(this.mouseSub), this.mouseSub = null), null === (UU = this.stopInputActions) || void 0 === UU || UU.call(this), this.stopInputActions = null, null === (pU = this.stopShellTicks) || void 0 === pU || pU.call(this), this.stopShellTicks = null, this.tickSub && (cU.n.unsubscribe(this.tickSub), this.tickSub = null)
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
    const MU = new EU.d,
      KU = new Map;
    let VU = null;
    const bU = {
      progressBar: class {
        constructor(UU, pU, aU) {
          var EU, cU, XU, dU;
          this.resolveRequest = pU, this.tearDownNotification = aU, this.progress = 0, this.FX = void 0, this.PX = void 0, this.IX = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const HU = UU;
          this.FX = null !== (EU = HU.FX) && void 0 !== EU ? EU : .075, this.PX = null !== (cU = HU.PX) && void 0 !== cU ? cU : 1, this.progress = null !== (XU = HU.RX) && void 0 !== XU ? XU : 30, this.IX = null !== (dU = HU.IX) && void 0 !== dU && dU, this.parameters = HU
        }
        handleMouseInput(UU) {
          UU && !this.isCompleted && (this.clickCount++, this.progress += this.PX, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.FX, this.IX && this.progress <= 0) this.complete(!1);
            else if (this.progress <= 0) this.progress = 0;
          else if (this.progress >= 100) return void this.complete(!0)
        }
        complete(UU) {
          this.isCompleted = !0, this.resolveRequest(UU)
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
        constructor(UU, pU, aU) {
          var EU;
          this.resolveRequest = pU, this.tearDownNotification = aU, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = UU, this.timeWindowMs = null !== (EU = this.parameters.zX) && void 0 !== EU ? EU : 3e3, this.startTime = Date.now()
        }
        handleMouseInput(UU) {
          if (!UU || this.isCompleted) return;
          Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
        }
        handleTick() {
          if (this.isCompleted) return;
          Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
        }
        complete(UU) {
          this.isCompleted = !0, this.resolveRequest(UU)
        }
        getState() {
          const UU = Date.now() - this.startTime,
            pU = Math.max(0, this.timeWindowMs - UU);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: pU,
              zX: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(UU, pU, aU) {
          var EU;
          this.resolveRequest = pU, this.tearDownNotification = aU, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const cU = UU;
          this.parameters = {
            ...cU,
            NX: XU.e.clamp(cU.NX, .05, 1)
          }, this.progress = null !== (EU = cU.RX) && void 0 !== EU ? EU : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        handleMouseInput(UU) {
          this.isMouseDown = UU
        }
        handleTick(UU) {
          this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(UU))
        }
        updateMover() {
          this.ticksUntilDirectionChange--, (this.ticksUntilDirectionChange <= 0 || Math.abs(this.moverPosition - this.moverTarget) < .02) && this.pickNewMoverTarget();
          const UU = Math.sign(this.moverTarget - this.moverPosition);
          this.moverPosition += UU * this.parameters.LX * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const UU = XU.e.clamp(1 - .7 * this.parameters.GX, 0, 1.4);
          return Math.floor(60 * UU + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.SX : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = XU.e.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const UU = this.parameters.NX / 2,
            pU = UU,
            aU = 1 - UU;
          this.catchZonePosition <= pU ? (this.catchZonePosition = pU, this.catchZoneVelocity = 0) : this.catchZonePosition >= aU && (this.catchZonePosition = aU, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const UU = this.parameters.NX / 2;
          return this.moverPosition >= this.catchZonePosition - UU && this.moverPosition <= this.catchZonePosition + UU
        }
        updateProgress(UU) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.iX * UU : this.progress -= this.parameters.jX * UU, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.IX && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
        }
        complete(UU) {
          this.isCompleted = !0, this.resolveRequest(UU)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              catchZonePosition: this.catchZonePosition,
              NX: this.parameters.NX,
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
        constructor(UU, pU, aU) {
          var EU, cU, dU, HU, sU;
          this.resolveRequest = pU, this.tearDownNotification = aU, this.startTime = void 0, this.speed = void 0, this.QX = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const hU = UU;
          this.parameters = {
            ...hU,
            speed: null !== (EU = hU.speed) && void 0 !== EU ? EU : .5,
            QX: XU.e.clamp(hU.QX, .05, 1),
            label: null !== (cU = hU.label) && void 0 !== cU ? cU : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (dU = hU.icon) && void 0 !== dU ? dU : null,
            scale: null !== (HU = hU.scale) && void 0 !== HU ? HU : 1,
            rotation: null !== (sU = hU.rotation) && void 0 !== sU ? sU : 0
          }, this.speed = this.parameters.speed, this.QX = this.parameters.QX, this.startTime = Date.now()
        }
        handleMouseInput(UU) {
          if (UU) {
            this.updateMarkerPosition();
            const UU = Math.abs(this.markerPosition - .5) <= this.QX / 2;
            this.complete(UU)
          }
        }
        handleTick() {
          this.isCompleted || this.updateMarkerPosition()
        }
        updateMarkerPosition() {
          const UU = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
          this.markerPosition = UU <= .5 ? 2 * UU : 2 - 2 * UU
        }
        complete(UU) {
          this.isCompleted = !0, this.resolveRequest(UU)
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
        constructor(UU, pU, aU) {
          this.resolveRequest = pU, this.tearDownNotification = aU, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = UU, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(UU) {
          if (!UU || this.isCompleted) return;
          const pU = this.getOuterCircleProgress();
          if (pU <= this.parameters.kX && pU >= -this.parameters.kX) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.JX) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, dU.I)(this.parameters.oX) && this.misses > this.parameters.oX ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.kX && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.yX
        }
        complete(UU) {
          this.isCompleted = !0, this.resolveRequest(UU)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              outerCircleProgress: this.getOuterCircleProgress(),
              successes: this.successes,
              JX: this.parameters.JX,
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

    function CU() {
      (0, DU.i)(HU.s.Qte, VU ? HU.s.Qte : 0), VU ? cU.n.Ov("qteStateUpdated", VU.getState()) : cU.n.Ov("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class rU {
      constructor(UU, pU) {
        this.resultPromise = UU, this.tearDownQTE = pU
      }
      static create(UU, pU, aU) {
        const EU = Promise.race([UU, pU]);
        return new rU(EU, aU)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class TU {
      static queueQTE(UU, pU, aU) {
        let EU, cU;
        const XU = new Promise((UU => {
            EU = UU
          })),
          dU = new Promise((UU => {
            cU = () => {
              UU("qteTornDown")
            }
          })),
          HU = Promise.race([XU, dU]).then((() => {})),
          sU = new vU(UU, pU, aU, cU, HU, EU);
        return KU.set(UU, sU), MU.enqueue(sU), VU || this.processNextQTE(), rU.create(XU, dU, cU)
      }
      static async processNextQTE() {
        if (VU || MU.isEmpty()) return void(MU.isEmpty() && VU && (VU = null, CU()));
        const UU = await MU.dequeue();
        if (!KU.has(UU.id)) return void await this.processNextQTE();
        KU.delete(UU.id);
        const pU = new nU(UU.id, UU.type, UU.parameters, UU.resolveRequest, UU.onDonePromise, UU.tearDownNotification);
        VU = pU, CU();
        try {
          await pU.waitUntilDone()
        } catch (aU) {
          console.error("Error while waiting for QTE to resolve:", aU.stack)
        }
        VU === pU && (VU.cleanup(), VU = null, CU()), await this.processNextQTE()
      }
      static cancelQTE(UU) {
        if (VU && VU.id === UU) return VU.tearDown(), VU = null, CU(), void this.processNextQTE();
        const pU = KU.get(UU);
        pU && (KU.delete(UU), pU.tearDownNotification())
      }
      static getCurrentState() {
        return VU ? VU.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        VU && (VU.tearDown(), VU = null), KU.forEach(((UU, pU) => {
          this.cancelQTE(pU)
        })), MU.emptyQueue(), KU.clear(), CU()
      }
    }
  },
  45237: (UU, pU, aU) => {
    function EU(UU) {
      return "string" === typeof UU ? UU : UU.key
    }
    aU.d(pU, {
      d: () => cU,
      e: () => EU
    });
    class cU {
      constructor(UU, pU) {
        this.layout = pU, this.layers = new Map;
        const aU = UU.split("\n"),
          EU = pU.imagesPerAtlas.reduce(((UU, pU) => UU + pU), 0);
        aU.length === EU && pU.blockAtlasUrls.length === pU.imagesPerAtlas.length ? aU.forEach(((UU, pU) => {
          this.layers.set(UU, pU)
        })) : console.warn(`[blockIcon] icons draw from texture files: ${aU.length} texture names for the built atlas's ${EU} layers`)
      }
      cell(UU, pU) {
        const aU = this.layers.get(UU);
        if (void 0 === aU) return null;
        const {
          blockAtlasUrls: EU,
          imagesPerAtlas: cU,
          blockAtlasWidth: XU
        } = this.layout;
        let dU = 0,
          HU = aU;
        for (; HU >= cU[dU];) HU -= cU[dU], dU++;
        return {
          key: `atlas:${aU}`,
          sheetUrl: EU[dU],
          top: HU * XU,
          size: XU,
          fileUrl: pU
        }
      }
    }
  },
  14201: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => XU
    });
    let EU = null,
      cU = null;

    function XU() {
      return EU ??= Promise.all([aU.e(315), aU.e(1)]).then((() => aU(45477))).then((UU => (cU = UU, UU)), (UU => {
        throw EU = null, UU
      })), EU
    }
  },
  13787: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => cU
    });
    var EU = aU(1637);

    function cU(UU, pU) {
      var aU, cU;
      try {
        const aU = (0, EU.d)();
        if ("function" === typeof aU) {
          const EU = new aU(UU, pU);
          if (EU.type === UU) return EU
        }
      } catch {}
      const XU = document.createEvent("Event");
      return XU.initEvent(UU, null !== (aU = null === pU || void 0 === pU ? void 0 : pU.bubbles) && void 0 !== aU && aU, null !== (cU = null === pU || void 0 === pU ? void 0 : pU.cancelable) && void 0 !== cU && cU), XU
    }
  },
  45360: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => iU,
      d: () => OU,
      wasmIconQueries: () => wU
    });
    var EU = aU(10594),
      cU = aU(10720),
      XU = aU(8705);
    const dU = "particle-",
      HU = new Set(XU.c);

    function sU(UU) {
      return HU.has(UU)
    }
    var hU = aU(45367),
      DU = aU(2770),
      vU = aU(2760),
      AU = aU(42673),
      nU = aU(7096),
      MU = aU(7092),
      KU = aU(14201);
    let VU = null,
      bU = null;

    function CU(UU) {
      return null !== bU && bU.hasBlockModelIcon(UU)
    }

    function rU(UU) {
      var pU, aU;
      return null !== (pU = null === (aU = bU) || void 0 === aU ? void 0 : aU.blockModelIconModels(UU)) && void 0 !== pU ? pU : [UU]
    }

    function TU(UU, pU, aU) {
      return null !== bU && bU.hasBlockModelIcon(UU) ? bU.getBlockModelIconUrl(UU, pU, aU) : null
    }

    function fU(UU) {
      var pU, aU;
      return null !== (pU = null === (aU = bU) || void 0 === aU ? void 0 : aU.drawnBlockModelIconUrl(UU)) && void 0 !== pU ? pU : null
    }
    var WU = aU(45114),
      qU = aU(45237);
    let lU = null,
      RU = !1,
      FU = null,
      PU = null,
      IU = null;

    function ZU() {
      return lU ??= aU.e(9).then((() => aU(40599))).then((UU => (RU && (RU = !1, (0, DU.c)()), {
        rotated: UU.rotatedBlockTextures,
        animated: UU.animatedBlockTextures,
        layout: UU
      })), (UU => (lU = null, RU = !0, console.warn("[bloxd-wasm-client] the built block atlas did not load, so block icons with no file of their own stay blank", UU), null))), lU
    }
    async function xU() {
      try {
        const [UU, pU] = await Promise.all([ZU(), (0, WU.b)()]);
        null !== UU && (FU = new qU.d(pU, UU.layout))
      } catch (UU) {
        console.warn("[blockIcon] icons draw from texture files: the built atlas's texture names did not load", UU)
      }
    }
    async function zU() {
      if (null === FU) {
        PU ??= xU();
        const UU = PU;
        IU ??= new Promise((pU => {
          const aU = setTimeout(pU, 250);
          UU.then((() => {
            clearTimeout(aU), pU()
          }))
        })), await IU
      }
      return FU
    }
    var BU = aU(42680),
      uU = aU(42700);
    const YU = "item:";
    let NU = null,
      LU = null,
      GU = null,
      SU = !1;

    function iU() {
      return SU || (SU = !0, (VU ??= Promise.all([aU.e(315), aU.e(3)]).then((() => aU(66530))).then((UU => (bU = UU, !0)), (UU => (console.warn("Block model icons failed to load, so model blocks show their flat sprite", UU), !1))), VU).then((UU => {
        UU && (0, DU.c)()
      }))), GU ??= Promise.all([(0, MU.d)(), (0, AU.g)(), (0, uU.c)(), aU.e(294).then((() => aU(40373)))]).then((UU => {
        let [, , pU, aU] = UU;
        pU.followBundledTextures(), NU = pU, LU = aU, (0, DU.c)()
      }), (UU => {
        GU = null, console.warn("[bloxd-wasm-client] the item icon tables did not load, so item icons stay blank", UU)
      })), GU
    }

    function jU(UU) {
      var pU, aU;
      return null !== (pU = null === (aU = (0, BU.h)()) || void 0 === aU ? void 0 : aU.textureUrl(UU)) && void 0 !== pU ? pU : NU.itemSpriteUrl(UU)
    }

    function eU(UU) {
      var pU, aU;
      return null !== (pU = null === (aU = (0, BU.h)()) || void 0 === aU ? void 0 : aU.textureUrl(UU)) && void 0 !== pU ? pU : null
    }

    function QU(UU) {
      var pU;
      return null !== (pU = eU(UU)) && void 0 !== pU ? pU : NU.blockTextureUrl(UU)
    }

    function tU(UU) {
      var pU;
      return null !== (pU = (0, MU.c)(UU)) && void 0 !== pU ? pU : UU
    }

    function JU(UU) {
      const pU = (0, BU.h)();
      return null !== pU && (null !== pU.textureUrl(tU(UU)) || rU(UU).some((UU => null !== pU.modelUrl(UU))))
    }

    function yU(UU, pU) {
      var aU, EU, cU;
      return null !== (aU = null !== (EU = null !== (cU = QU(UU)) && void 0 !== cU ? cU : null === pU || void 0 === pU ? void 0 : pU.rotated[UU]) && void 0 !== EU ? EU : null === pU || void 0 === pU ? void 0 : pU.animated[UU]) && void 0 !== aU ? aU : NU.notFoundUrl()
    }

    function kU(UU) {
      return void 0 !== (0, nU.e)(UU) ? UU : /^[1-9][0-9]*$/.test(UU) ? (0, nU.h)(Number(UU)) : void 0
    }

    function oU(UU) {
      var pU;
      if (UU.startsWith(YU)) {
        var aU;
        const pU = (0, MU.c)(UU.slice(5));
        return null !== (aU = void 0 === pU ? null : jU(pU)) && void 0 !== aU ? aU : NU.notFoundUrl()
      }
      return null !== (pU = NU.particleUrl(UU)) && void 0 !== pU ? pU : NU.notFoundUrl()
    }

    function gU(UU) {
      var pU;
      return null !== (pU = jU(tU(UU))) && void 0 !== pU ? pU : NU.notFoundUrl()
    }

    function mU(UU, pU, aU) {
      let {
        half: EU,
        pane: XU
      } = aU;
      return XU ? (0, cU.db)(UU) ? "PatternedPaneBlock" : "PaneBlock" : "StairsBlock" === pU ? pU : EU ? "SlabBlock" : "CubeBlock"
    }
    const wU = {
        async blockIcon(UU) {
          var pU;
          let {
            name: aU,
            size: EU,
            lineWidth: cU
          } = UU;
          await iU();
          const XU = null !== (pU = kU(aU)) && void 0 !== pU ? pU : aU,
            dU = TU(XU, EU, cU);
          if (null !== dU) return dU;
          const HU = (0, AU.e)(XU),
            sU = (0, nU.e)(XU),
            hU = void 0 === sU || null === LU ? void 0 : LU.itemTypeNameOf(sU);
          if (null === NU || void 0 === HU) return "";
          const DU = await zU(),
            vU = [HU.top, HU.left, HU.right].some((UU => null === QU(UU))),
            MU = vU ? await ZU() : null;
          if (vU && null === MU) return "";
          const VU = UU => {
              var pU;
              const aU = eU(UU);
              if (null !== aU) return aU;
              const EU = yU(UU, MU);
              return null !== (pU = null === DU || void 0 === DU ? void 0 : DU.cell(UU, EU)) && void 0 !== pU ? pU : EU
            },
            bU = {
              top: VU(HU.top),
              left: VU(HU.left),
              right: VU(HU.right),
              itemType: mU(XU, hU, HU)
            },
            CU = (0, BU.g)(),
            rU = 0 === CU ? XU : `${XU}#${CU}`;
          return (await (0, KU.b)()).drawBlockIconUrl(rU, EU, cU, (() => bU))
        }
      },
      OU = {
        itemIcon: function(UU) {
          var pU, aU, cU, XU;
          if (null === NU) return iU(), vU.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(UU);
          if (sU(UU)) return {
            kind: "icon",
            url: null !== (aU = null !== (cU = null === (XU = (0, BU.h)()) || void 0 === XU ? void 0 : XU.textureUrl(UU)) && void 0 !== cU ? cU : NU.ingameIconUrl(UU)) && void 0 !== aU ? aU : NU.notFoundUrl()
          };
          if (UU.startsWith(dU)) return {
            kind: "icon",
            url: oU(UU.slice(9))
          };
          if (0 === (0, nU.k)()) return (0, hU.c)(), vU.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(UU);
          const HU = null !== (pU = kU(UU)) && void 0 !== pU ? pU : UU,
            DU = (0, nU.e)(HU),
            MU = void 0 === DU ? void 0 : LU.itemTypeNameOf(DU);
          if (void 0 !== (0, AU.e)(HU)) return {
            kind: "drawnBlock"
          };
          const KU = gU(HU);
          if (CU(HU) && !JU(HU)) return {
            kind: "model",
            url: KU,
            drawn: fU(HU)
          };
          if ("Gun" === MU) return {
            kind: "gun",
            url: KU
          };
          if (void 0 !== DU && "GrayscaleArmour" === LU.itemTypeOf(DU) || Object.hasOwn(EU.b, HU)) {
            var VU;
            const pU = null !== (VU = (0, EU.c)(UU)) && void 0 !== VU ? VU : (0, EU.c)(HU);
            if (pU) return {
              kind: "item",
              url: KU,
              tint: pU
            }
          }
          return {
            kind: "item",
            url: KU
          }
        },
        hasIcon: function(UU) {
          return void 0 !== kU(UU) || sU(UU) || UU.startsWith(dU)
        },
        isItemName: function(UU) {
          return void 0 !== kU(UU)
        }
      }
  },
  45317: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      attachPlayGameSources: () => Dc,
      playGameSources: () => hc
    });
    var EU = aU(2760),
      cU = aU(43811),
      XU = aU(8660),
      dU = aU(42927),
      HU = aU(45298),
      sU = aU(5105),
      hU = aU(2791);

    function DU(UU) {
      return (0, sU.e)(hU.e.get("_spectatorHud"), UU, hU.e.get(UU))
    }
    var vU = aU(31),
      AU = aU(2801);
    const nU = (0, AU.m)((function() {
        var UU, pU, aU, EU;
        return {
          health: null !== (UU = DU("_health")) && void 0 !== UU ? UU : null,
          maxHealth: null !== (pU = DU("_totalMaxHealth")) && void 0 !== pU ? pU : null,
          shield: null !== (aU = DU("_shield")) && void 0 !== aU ? aU : null,
          maxShield: null !== (EU = DU("maxShield")) && void 0 !== EU ? EU : null
        }
      }), [], (0, AU.j)("_health", "_totalMaxHealth", "_shield", "maxShield", "_spectatorHud")),
      MU = [{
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

    function KU(UU, pU) {
      return MU[(UU ? 2 : 0) + (pU ? 1 : 0)]
    }
    const VU = (0, AU.m)((function() {
      var UU;
      return null !== (UU = DU("_aura")) && void 0 !== UU ? UU : null
    }), [], (0, AU.j)("_aura", "_spectatorHud"));
    const bU = (0, AU.d)("chatRemoved");
    class CU {
      constructor() {
        this.shown = null, this.needed = null, this.neededSince = 0
      }
      update(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const aU = this.shown;
        return UU !== this.needed && (this.needed = UU, this.neededSince = pU, null === UU && (this.shown = null)), this.shown !== this.needed && pU - this.neededSince > 200 && (this.shown = this.needed), this.shown !== aU
      }
    }

    function rU(UU) {
      return [{
        translationKey: `touchKeys:${UU}`
      }]
    }
    const TU = {
      open: rU("open"),
      close: rU("close"),
      milk: rU("milk"),
      shear: rU("shear"),
      tame: rU("tame"),
      feed: rU("feed"),
      ride: rU("ride")
    };
    var fU = aU(8673),
      WU = aU(8668),
      qU = aU(44951),
      lU = aU(44976),
      RU = aU(45322),
      FU = aU(44963);

    function PU(UU) {
      if (null === UU || "object" !== typeof UU || !("content" in UU)) return null;
      const {
        chatMsgId: pU,
        worldCodeLineId: aU,
        content: EU,
        chatterEId: cU,
        chatterObjectsToReplay: XU,
        worldCodeOutput: dU
      } = UU;
      return {
        serverChatMsgId: null !== pU && void 0 !== pU ? pU : void 0,
        worldCodeLineId: null !== aU && void 0 !== aU ? aU : void 0,
        content: EU,
        chatterEId: void 0 === cU || null === cU ? void 0 : String(cU),
        chatterObjectsToReplay: XU,
        worldCodeOutput: null !== dU && void 0 !== dU ? dU : void 0
      }
    }(0, FU.p)(fU.Tc.Chat, (UU => {
      if (UU.payloadKind !== WU.Fc.Msgpack) return;
      const pU = PU((0, qU.e)(UU.payload));
      null !== pU && vU.n.Ov("chat", pU, !0)
    })), (0, FU.p)(fU.Tc.ChatRemoved, (UU => {
      if (UU.payloadKind === WU.Fc.Msgpack) {
        const {
          chatMsgId: pU
        } = (0, qU.e)(UU.payload);
        vU.n.Ov("chatRemoved", pU, !0)
      }
    }));
    const IU = {
      chatReceived: (ZU = function(UU) {
        var pU, aU, EU;
        return {
          id: UU,
          name: null !== (pU = RU.f.getName(UU)) && void 0 !== pU ? pU : null,
          local: (0, lU.e)() === UU,
          profileEffect: null !== (aU = null === (EU = (0, RU.j)(UU)) || void 0 === EU ? void 0 : EU.profileEffect) && void 0 !== aU ? aU : null
        }
      }, {
        watch: UU => (0, vU.o)("chat", (pU => {
          let {
            serverChatMsgId: aU,
            worldCodeLineId: EU,
            content: cU,
            chatterEId: XU,
            chatterObjectsToReplay: dU,
            worldCodeOutput: HU
          } = pU;
          null !== HU && void 0 !== HU && HU.consoleOnly || UU({
            serverChatMsgId: null !== aU && void 0 !== aU ? aU : null,
            worldCodeLineId: null !== EU && void 0 !== EU ? EU : null,
            content: cU,
            author: XU ? ZU(XU) : null,
            hiddenFromReplay: !0 === dU
          })
        }))
      }),
      chatRemoved: bU
    };
    var ZU;
    const xU = {
      sendChatMessage(UU) {
        var pU, aU;
        let {
          KH: EU,
          channelName: cU
        } = UU;
        return null !== (pU = null === (aU = (0, dU.j)()) || void 0 === aU ? void 0 : aU.clientApi.sendChat(EU, cU)) && void 0 !== pU && pU
      }
    };
    var zU = aU(951),
      BU = aU(44920),
      uU = aU(2708);

    function YU(UU, pU, aU) {
      return (0, uU.p)(UU, pU) < aU
    }
    const NU = [0, 0, 0],
      LU = {
        codeBlockClickable(UU) {
          var pU;
          const aU = (0, dU.j)();
          if (null === aU || void 0 === aU || !aU.isSessionLive) return !1;
          const EU = aU.api;
          if (0 !== (BU.x.playerFlags(EU.apiView, 0) & BU.Wd.Crouching)) return !1;
          const cU = EU.queries.directorEntity(EU.localId) >= BU.sb.BYTES ? EU.memoryData(EU.scratch(), BU.sb.BYTES, 8, "the local player's DirectorEntity") : null;
          if (null === cU) return !1;
          for (let XU = 0; XU < 3; XU++) NU[XU] = BU.sb.feet(cU, 0, XU);
          return NU[1] += BU.sb.eyeHeight(cU, 0), YU(NU, UU, null !== (pU = hU.e.get("blockReach")) && void 0 !== pU ? pU : zU.f.yM)
        }
      },
      GU = {
        clickCodeBlock(UU) {
          var pU;
          null === (pU = (0, dU.j)()) || void 0 === pU || pU.clickCodeBlock(UU)
        }
      };
    var SU = aU(44932),
      iU = aU(45324),
      jU = aU(144);
    const eU = ["description", "label"];

    function QU(UU) {
      const pU = UU.type;
      return {
        type: pU,
        params: UU[pU]
      }
    }
    var tU = aU(8658),
      JU = aU(44940),
      yU = aU(44930),
      kU = aU(44945);

    function oU(UU) {
      if (null === UU) return null;
      const pU = [];
      for (const aU of UU) {
        const UU = Object.keys(aU)[0];
        if ("Ep" === UU) {
          const {
            str: UU,
            style: EU,
            clickableUrl: cU
          } = aU.Ep, XU = Object.keys(UU)[0], dU = UU[XU];
          "string" !== XU && "styledEntityName" !== XU && "styledTranslatedText" !== XU || pU.push({
            str: dU,
            style: EU,
            clickableUrl: cU
          })
        } else pU.push(aU[UU])
      }
      return pU
    }
    const gU = {
      screenPos(UU) {
        var pU, aU;
        return null !== (pU = null === (aU = (0, dU.j)()) || void 0 === aU ? void 0 : aU.renderFrame.projectWorldPosToScreenPos(UU)) && void 0 !== pU ? pU : {
          x: 0,
          y: 0
        }
      }
    };
    let mU = !1;

    function wU(UU, pU) {
      const {
        type: aU,
        params: EU
      } = QU(pU), cU = {
        ...EU
      };
      for (const XU of eU) cU[XU] && (cU[XU] = oU(cU[XU]));
      tU.e.queueQTE(UU, aU, cU).getResult().then((pU => {
        var aU;
        "boolean" === typeof pU && (null === (aU = (0, dU.j)()) || void 0 === aU || aU.send(yU.c.QteResponse, {
          qteId: UU,
          qteResponse: pU
        }))
      }))
    }
    var OU = aU(28);
    const Up = [{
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

    function pp(UU) {
      return BU.x.playerFlags(UU.api.apiView, 0)
    }
    const ap = {
        freeCamera: (0, lU.c)((UU => () => {
          const pU = UU.isSessionLive && 0 !== (pp(UU) & BU.Wd.FreeCamMoves),
            aU = UU.freeCameraAllowed() && null === OU.e.get("scriptedCameraFacing");
          return Up[(aU ? 2 : 0) + (pU ? 1 : 0)]
        }), Up[0], (UU => (0, XU.A)(UU)))
      },
      Ep = {
        setFreeCameraMovesFly: UU => {
          var pU;
          null === (pU = (0, dU.j)()) || void 0 === pU || pU.setFreeCameraMovesFly(UU)
        }
      },
      cp = {
        freeCameraPos: () => {
          const UU = (0, dU.j)();
          return null !== UU && void 0 !== UU && UU.isSessionLive && UU.renderFrame.hasView && 0 !== (pp(UU) & BU.Wd.FreeCam) ? UU.renderFrame.cameraPosition : null
        }
      };
    var Xp = aU(2728);

    function dp(UU) {
      var pU, aU;
      const EU = (0, Xp.q)(null !== (pU = null === (aU = Xp.D.toggleFreeCam) || void 0 === aU ? void 0 : aU[0]) && void 0 !== pU ? pU : null);
      vU.n.Ov("showBottomMessage", {
        message: `Free Camera ${UU?"Enabled":"Disabled"}${EU?` - Press ${EU} to toggle`:""}`,
        timeoutLength: 2e3,
        type: "Warning"
      })
    }
    let Hp = !1,
      sp = !1;

    function hp() {
      const UU = (0, dU.j)();
      if (null === UU || void 0 === UU || !UU.isSessionLive) return void(Hp = !1);
      const pU = 0 !== (BU.x.playerFlags(UU.api.apiView, 0) & BU.Wd.FreeCam);
      pU !== Hp && (Hp = pU, dp(pU))
    }
    var Dp = aU(153),
      vp = aU(10602);

    function Ap(UU) {
      const pU = () => 0 !== (BU.x.playerFlags(UU.apiView, 0) & BU.Wd.Crouching);
      return {
        current: pU,
        watch(UU) {
          let aU = pU();
          return (0, XU.A)((() => {
            const EU = pU();
            EU !== aU && (aU = EU, UU(EU))
          }))
        }
      }
    }

    function np(UU) {
      const pU = BU.x.playerFlags(UU.apiView, 0);
      return KU(0 !== (pU & BU.Wd.CanFly), 0 !== (pU & BU.Wd.Flying))
    }
    var Mp = aU(45338),
      Kp = aU(44967);

    function Vp(UU, pU) {
      var aU, EU, cU;
      if (0 === (BU.x.playerFlags(UU.api.apiView, 0) & BU.Wd.Breaking) || pU === BU.ld || 0 === pU) return null;
      const {
        tables: XU
      } = UU;
      if (!0 === XU.getClientOption("creative")) return null;
      const dU = XU.nameOfId(pU),
        HU = null === (aU = UU.items.held()) || void 0 === aU ? void 0 : aU.name,
        sU = null !== (EU = XU.getItemStat(dU, "harvestLevel")) && void 0 !== EU ? EU : 0;
      return (0, Dp.Fc)({
        blockHarvestType: XU.getDefaultItemStat(dU, "harvestType"),
        blockHarvestLevel: XU.getDefaultItemStat(dU, "harvestLevel"),
        harvestLevel: sU,
        heldToolType: void 0 === HU ? void 0 : XU.getDefaultItemStat(HU, "harvests"),
        heldToolLevel: void 0 === HU ? void 0 : XU.getDefaultItemStat(HU, "level")
      }) && null !== (cU = vp.k[sU]) && void 0 !== cU ? cU : null
    }
    const bp = {
      interactPrompt: null,
      blockText: null,
      neededTool: null
    };
    let Cp = "off";

    function rp(UU) {
      var pU;
      return null === UU ? null : {
        label: null !== (pU = (0, Mp.e)(UU, "interactionPrompt")) && void 0 !== pU ? pU : null
      }
    }
    const Tp = new Map([
      [BU.Ac.Open, {
        label: TU.open
      }],
      [BU.Ac.Close, {
        label: TU.close
      }],
      [BU.Ac.Milk, {
        label: TU.milk
      }],
      [BU.Ac.Shear, {
        label: TU.shear
      }],
      [BU.Ac.Tame, {
        label: TU.tame
      }],
      [BU.Ac.Feed, {
        label: TU.feed
      }],
      [BU.Ac.Ride, {
        label: TU.ride
      }]
    ]);

    function fp(UU) {
      var pU;
      const aU = UU.interactLabel;
      return aU === BU.Ac.Entity ? rp(UU.promptEntity) : aU === BU.Ac.TameWith ? {
        label: (EU = UU.tables.nameOfId(UU.interactIcon), [{
          translationKey: "touchKeys:tameWith"
        }, " ", {
          icon: EU
        }])
      } : null !== (pU = Tp.get(aU)) && void 0 !== pU ? pU : null;
      var EU
    }
    class Wp {
      constructor() {
        this.target = bp, this.fH = BU.ld, this.optionName = null, this.pickaxe = new CU
      }
      read(UU) {
        var pU;
        const aU = BU.x.targetBlockId(UU.api.apiView, 0);
        aU !== this.fH && (this.fH = aU, this.optionName = aU === BU.ld ? null : `${UU.tables.getMetaInfo(aU).rootName}CrosshairText`);
        const EU = null === this.optionName ? null : null !== (pU = UU.tables.getClientOption(this.optionName)) && void 0 !== pU ? pU : null;
        this.pickaxe.update(Vp(UU, aU)), UU.watchPromptPick(Cp);
        const cU = "touch" === Cp ? fp(UU) : rp(UU.promptEntity);
        return this.target = (0, AU.n)(this.target, {
          interactPrompt: cU,
          blockText: EU,
          neededTool: this.pickaxe.shown
        }), this.target
      }
    }
    let qp = null;
    const lp = {
        current: () => {
          var UU, pU;
          return null !== (UU = null === (pU = qp) || void 0 === pU ? void 0 : pU.target) && void 0 !== UU ? UU : bp
        },
        watch: UU => {
          let pU = null;
          const aU = (0, lU.h)((aU => {
            const EU = new Wp;
            pU = EU, qp = EU;
            let cU = EU.read(aU);
            UU(cU);
            const dU = (0, XU.C)((() => {
              const pU = EU.read(aU);
              pU !== cU && (cU = pU, UU(pU))
            }));
            return () => {
              dU(), aU.watchPromptPick("off")
            }
          }));
          return () => {
            aU(), qp === pU && (qp = null)
          }
        }
      },
      Rp = new class {
        constructor() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          this.shown = 0, this.lastReadAt = 0, this.breakingSince = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY, this.settleMs = void 0, this.settleMs = UU
        }
        read(UU, pU, aU) {
          const EU = Math.max(this.lastReadAt, this.lastBreakingAt + 200),
            cU = Math.max(0, this.shown - Math.max(0, UU - EU) / 1500);
          if (pU) {
            UU - this.lastBreakingAt > 200 && (this.breakingSince = UU), this.lastBreakingAt = UU;
            const pU = Math.min(1, Math.max(0, aU));
            this.shown = UU - this.breakingSince < this.settleMs ? Math.min(cU, pU) : pU
          } else this.shown = cU;
          return this.lastReadAt = UU, this.shown
        }
        reset() {
          this.shown = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY
        }
      }(100);
    const Fp = {
        health: nU,
        aura: VU,
        hotbar: Kp.e.states.hotbar,
        heldItemAim: Kp.e.states.heldItemAim,
        crouching: (0, lU.c)((UU => Ap(UU.api).current), !1, (UU => (0, XU.A)(UU))),
        flight: (0, lU.c)((UU => () => np(UU.api)), KU(!1, !1), (UU => (0, XU.A)(UU))),
        gliderBoostFuel: (0, lU.c)((UU => () => BU.x.gliderBoostFuel(UU.api.apiView, 0)), 0, (UU => (0, XU.A)(UU))),
        crosshairTarget: lp
      },
      Pp = {
        hotbarSlotRequested: Kp.e.events.hotbarSlotRequested,
        hotbarScrolled: Kp.e.events.hotbarScrolled,
        numberKeyPressed: Kp.e.events.numberKeyPressed,
        shotDamageToShow: (Ip = UU => !0 === (0, Mp.e)(UU, "showDamageAmounts"), {
          watch: UU => (0, vU.o)("shotPlayer", (pU => {
            let {
              playerId: aU,
              damage: EU,
              wasCrit: cU,
              distance: XU
            } = pU;
            Ip(aU) && UU({
              damage: EU,
              wasCrit: cU,
              distance: XU
            })
          }))
        })
      };
    var Ip;
    const Zp = {
        selectHotbarSlot: Kp.e.commands.selectHotbarSlot,
        setCrosshairInteractPrompt: UU => {
          Cp = UU
        }
      },
      xp = {
        momentumFrac: function() {
          var UU, pU, aU;
          const EU = (0, dU.j)(),
            cU = null === EU || void 0 === EU || null === (UU = EU.items.held()) || void 0 === UU || null === (pU = UU.attributes) || void 0 === pU || null === (aU = pU.customAttributes) || void 0 === aU ? void 0 : aU.enchantments;
          if (null === EU || null === cU || void 0 === cU || !cU.Momentum) return Rp.reset(), 0;
          const XU = EU.api.apiView,
            HU = 0 !== (BU.x.playerFlags(XU, 0) & BU.Wd.Breaking);
          return Rp.read(performance.now(), HU, BU.x.momentumFrac(XU, 0))
        }
      };
    var zp = aU(44928);
    const Bp = {
      lobbyManage(UU) {
        var pU;
        null === (pU = (0, dU.j)()) || void 0 === pU || pU.send(yU.c.LobbyManage, UU)
      }
    };
    var Yp = aU(789),
      Np = aU(43256),
      Lp = aU(13890),
      Gp = aU(2231),
      Sp = aU(5061),
      ip = aU(8678);
    let jp = !1;

    function ep(UU) {
      jp = UU
    }

    function Qp() {
      "inGame" !== OU.e.get("gameState") || (0, Gp.s)() || vU.n.Ov("ctrlCrouchWithoutFullscreen")
    }
    let tp = !1;
    const Jp = {
        OpenEmoteWheel: () => {
          ep(!0), tp = !0, queueMicrotask((() => {
            tp && (tp = !1, vU.n.Ov("requestEmoteWheelHoldOpen"))
          }))
        },
        ToggleFullCoordinateOverlay: () => {
          vU.n.Ov("toggleFullCoordinateOverlay")
        },
        KeyYPressed: () => {
          (0, Np.d)() || vU.n.Ov("YKeyPressed")
        },
        KeyXPressed: () => {
          (0, Np.d)() || vU.n.Ov("XKeyPressed")
        },
        CtrlCrouch: Qp,
        "primary-fire": () => {
          vU.n.Ov("mouseState", {
            wH: Yp.d.DownFirePrimary,
            isDown: !0
          })
        },
        "alt-fire": () => {
          vU.n.Ov("mouseState", {
            wH: Yp.d.DownFireSecondary,
            isDown: !0
          })
        },
        TouchHold: () => {
          vU.n.Ov("mouseState", {
            wH: Yp.d.TouchDownLong,
            isDown: !0
          })
        }
      },
      yp = {
        OpenEmoteWheel: () => {
          ep(!1), tp ? (tp = !1, (0, Lp.d)() || vU.n.Ov("requestEmoteWheelHoldOpen")) : vU.n.Ov("requestEmoteWheelHoldRelease")
        },
        CtrlCrouch: Qp,
        "primary-fire": () => {
          vU.n.Ov("mouseState", {
            wH: Yp.d.UpFirePrimary,
            isDown: !1
          })
        },
        "alt-fire": () => {
          vU.n.Ov("mouseState", {
            wH: Yp.d.UpFireSecondary,
            isDown: !1
          })
        },
        TouchDig: () => {
          vU.n.Ov("mouseState", {
            wH: Yp.d.UpFirePrimary,
            isDown: !1
          })
        }
      };
    let kp = !1;
    var op = aU(467),
      gp = aU(1428),
      mp = aU(106),
      wp = aU(43),
      Op = aU(45120),
      Ua = aU(45345),
      pa = aU(1846),
      aa = aU(5086);
    let Ea = !1;
    const ca = {
      sendCodeCollab(UU) {
        var pU;
        null === (pU = (0, dU.j)()) || void 0 === pU || pU.send(yU.c.CodeCollab, (0, yU.r)(UU), (0, aa.h)(UU))
      }
    };

    function Xa(UU) {
      const pU = (0, dU.j)(),
        aU = null !== pU && void 0 !== pU && pU.isSessionLive ? pU.api : null,
        EU = aU ? aU.uC(aU.localId) : null;
      (0, Gp.ab)(UU, null !== EU && (0, aa.d)((0, pa.b)()), (() => {
        (0, aa.q)(EU, "key")
      }))
    }
    var da = aU(5174),
      Ha = aU(13787);
    let sa = null,
      ha = !1,
      Da = null;

    function va(UU) {
      var pU;
      if (0 === UU || (null === (pU = Da) || void 0 === pU ? void 0 : pU.press) !== UU) {
        const pU = {
          press: UU,
          event: (0, Ha.b)("inputAction")
        };
        Da = pU, queueMicrotask((() => {
          Da === pU && (Da = null)
        }))
      }
      return Da.event
    }

    function Aa() {
      return "inGame" === OU.e.get("gameState") && !(0, Np.d)()
    }
    const na = {
        OpenInventory: UU => {
          (0, Gp.N)(UU, "inventory", (0, zp.l)())
        },
        OpenShop: UU => {
          sa && Aa() && (0, Gp.V)(UU, op.t.SHOP, !sa.shopIsEmpty(hU.e.get("shopInfo")))
        },
        OpenLobbyLeaderboard: UU => {
          var pU, aU;
          Aa() && (0, Gp.W)(UU, (0, da.e)({
            lobbyLeaderboardInfo: hU.e.get("lobbyLeaderboardInfo"),
            lobbyManage: hU.e.get("lobbyManage")
          }), null !== (pU = null === (aU = sa) || void 0 === aU ? void 0 : aU.getClientGameLeaderboardKey()) && void 0 !== pU ? pU : null)
        },
        OpenTasksAndLeaderboard: UU => {
          var pU;
          const aU = null === (pU = sa) || void 0 === pU ? void 0 : pU.getClientGameMapKey();
          aU ? (0, Gp.Z)(UU, !0, aU) : (0, Gp.N)(UU, "retentionFeatures", !(!hU.e.get("_tasks") && !hU.e.get("_availableLeaderboards")))
        },
        OpenInviteLink: UU => {
          var pU;
          null === (pU = sa) || void 0 === pU || pU.openInviteFromKey(UU)
        },
        OpenCodeEditor: UU => {
          Aa() && Xa(UU)
        },
        HideUi: () => {
          vU.n.Ov("showUi", !1)
        }
      },
      Ma = {
        HideUi: () => {
          vU.n.Ov("showUi", !0)
        }
      };

    function Ka(UU) {
      let {
        taskId: pU,
        progress: aU
      } = UU;
      const EU = hU.e.get("_tasks");
      null !== EU && void 0 !== EU && EU[pU] && hU.e.apply({
        _tasks: {
          ...EU,
          [pU]: {
            ...EU[pU],
            progress: aU
          }
        }
      })
    }
    vU.n.subscribe("clientTaskProgress", (UU => {
      Ka(UU)
    }));
    var Va = aU(768),
      ba = aU(118),
      Ca = aU(1832),
      ra = aU(2071),
      Ta = aU(43231);

    function fa(UU) {
      let {
        VE: pU,
        bE: aU
      } = UU;
      const EU = null !== pU && void 0 !== pU ? pU : (0, pa.b)().gameNameWithVariation;
      (0, Va.v)(EU) && ((0, Ta.k)(), (0, Ca.hb)((() => {
        console.log("Received matchmaking order from game server to game", pU), (0, OU.m)("inGameReplay"), (0, ra.navigatePreserveSearch)((0, ba.e)(EU, null !== aU && void 0 !== aU ? aU : void 0))
      }), "video_start"))
    }
    var Wa = aU(1897),
      qa = aU(1639);
    const la = new Map;

    function Ra(UU, pU) {
      vU.n.Ov("newUiRequest", {
        id: UU,
        clientParameters: pU
      }, !0)
    }

    function Fa(UU) {
      vU.n.Ov("removeUiRequest", UU, !0);
      const pU = la.get(UU);
      pU && (pU.tearDownNotification(), la.delete(UU))
    }

    function Pa() {
      vU.n.Ov("clearUiRequests");
      for (const UU of la.values()) UU.tearDownNotification();
      la.clear()
    }

    function Ia(UU, pU, aU, cU) {
      const XU = "string" === typeof pU ? {
          translationKey: pU
        } : pU,
        dU = Wa.NotificationProvider.showPromptPopup({
          title: XU.translationKey,
          textOpts: {
            title: (0, qa.g)(XU.params, EU.gameBridge.latest("hiddenPlayerNames"))
          },
          confirmText: "general:yes",
          cancelText: "general:no",
          tone: aU ? "destructive" : "default",
          unlockPointerKey: "uiRequestPopup"
        });
      la.set(UU, dU), dU.getResult().then((pU => {
        la.delete(UU), "notificationTornDown" !== pU && cU(pU)
      }))
    }
    const Za = {
      completeTask(UU) {
        var pU;
        null === (pU = (0, dU.j)()) || void 0 === pU || pU.send(yU.c.CompleteTask, (0, yU.u)(UU))
      },
      setServerCookie(UU) {
        var pU;
        let {
          key: aU,
          value: EU
        } = UU;
        null === (pU = (0, dU.j)()) || void 0 === pU || pU.send(yU.c.GeneralCookieSet, (0, yU.F)({
          Nd: aU,
          Ld: EU
        }))
      },
      achievementRequest(UU) {
        var pU;
        null === (pU = (0, dU.j)()) || void 0 === pU || pU.send(yU.c.AchievementRequest, (0, yU.g)(JSON.stringify(UU)))
      },
      answerUiRequest(UU) {
        var pU;
        let {
          id: aU,
          accepted: EU
        } = UU;
        null === (pU = (0, dU.j)()) || void 0 === pU || pU.send(yU.c.UiRequestResp, (0, yU.fb)({
          wd: aU,
          Od: EU,
          UH: 5
        }))
      },
      chooseRewardedAd(UU) {
        var pU;
        let {
          id: aU,
          accepted: EU
        } = UU;
        null === (pU = (0, dU.j)()) || void 0 === pU || pU.send(yU.c.UiRequestResponded, (0, yU.db)({
          id: aU,
          accepted: EU
        }))
      },
      answerCreatorPurchase(UU) {
        var pU;
        null === (pU = (0, dU.j)()) || void 0 === pU || pU.send(yU.c.CreatorPurchaseAnswer, (0, yU.y)(UU))
      },
      requestLeaderboard(UU) {
        var pU;
        let {
          category: aU,
          timeframe: EU,
          seeTop: cU
        } = UU;
        null === (pU = (0, dU.j)()) || void 0 === pU || pU.send(yU.c.LeaderboardRequest, {
          category: aU,
          timeframe: EU,
          seeTop: cU
        })
      }
    };
    let xa = !1;
    const za = zU.f.eM / 2,
      Ba = [za, -za, -za, -za, za, za, -za, za],
      ua = [0, 0, 0];

    function Ya(UU, pU, aU) {
      for (let EU = 0; EU < UU.length; EU += 2)
        if (UU[EU] === pU && UU[EU + 1] === aU) return !0;
      return !1
    }
    const Na = {
      blocksStandingOn: function() {
        const UU = (0, dU.j)();
        if (null === UU) return [];
        const {
          api: pU,
          chunks: aU,
          tables: EU
        } = UU;
        if (!pU.readPosition(pU.localId, ua)) return [];
        const [cU, XU, HU] = ua, sU = Math.ceil(XU) - 1, hU = [], DU = [];
        for (let dU = 0; dU < Ba.length; dU += 2) {
          const UU = cU + Ba[dU],
            pU = HU + Ba[dU + 1];
          if (Number.isInteger(UU) || Number.isInteger(pU)) continue;
          const XU = Math.floor(UU),
            vU = Math.floor(pU);
          if (Ya(DU, XU, vU)) continue;
          const AU = aU.fH(XU, sU, vU);
          EU.isSolidBlockId(AU) && (DU.push(XU, vU), hU.push(EU.nameOfId(AU)))
        }
        return hU
      },
      dropAhead: function() {
        const UU = (0, dU.j)();
        return null !== UU && 0 !== (BU.x.playerFlags(UU.api.apiView, 0) & BU.Wd.DropAhead)
      }
    };
    var La = aU(43654),
      Ga = aU(45082),
      Sa = aU(11066),
      ia = aU(44984);
    const ja = new Set(["replayLoad", "replaySave", "replaySaveAs", "replayTimelineZoomIn", "replayTimelineZoomOut"]),
      ea = new Set(["replaySkipBack", "replaySkipForward", "replaySpeedUp", "replaySpeedDown", "replayRecordKeyframe"]);

    function Qa(UU) {
      aU.e(166).then((() => aU(43220))).then((pU => {
        let {
          shaderPackPage: aU
        } = pU;
        aU.block(UU)
      })).catch((UU => {
        console.warn("[bloxd-wasm-client] the shader pack could not be blocked", UU)
      }))
    }

    function ta() {
      const UU = new Set;
      return {
        add: pU => (UU.add(pU), () => {
          UU.delete(pU)
        }),
        fire() {
          for (const pU of UU) pU()
        }
      }
    }
    const Ja = Object.freeze([]);

    function ya(UU, pU) {
      let aU, {
        rereads: EU,
        followLocalId: cU
      } = pU;
      const dU = () => (aU = (0, AU.n)(aU, UU()), aU);
      return {
        current: dU,
        watch(UU) {
          const pU = (0, RU.e)((pU => {
            EU(pU) && UU(dU())
          }));
          if (!cU) return pU;
          let aU = (0, lU.e)();
          const HU = (0, XU.C)((() => {
            const pU = (0, lU.e)();
            pU !== aU && (aU = pU, UU(dU()))
          }));
          return () => {
            pU(), HU()
          }
        }
      }
    }
    const ka = {
        players: ya((function() {
          const UU = RU.f.ids(),
            pU = {};
          for (const XU of UU) {
            var aU, EU, cU;
            pU[XU] = {
              name: null !== (aU = RU.f.getName(XU)) && void 0 !== aU ? aU : null,
              ranks: null !== (EU = RU.f.getSetting(XU, "ranks")) && void 0 !== EU ? EU : Ja,
              cosmetics: null !== (cU = (0, RU.j)(XU)) && void 0 !== cU ? cU : null
            }
          }
          return {
            ids: UU,
            byId: pU,
            localId: (0, lU.e)()
          }
        }), {
          rereads: UU => "roster" !== UU.kind || UU.members || UU.settings.has("ranks"),
          followLocalId: !0
        }),
        lobbyLeaderboardRows: ya((function() {
          const UU = {};
          for (const cU of RU.f.ids()) {
            var pU, aU, EU;
            UU[cU] = {
              colour: null !== (pU = RU.f.getSetting(cU, "colorInLobbyLeaderboard")) && void 0 !== pU ? pU : null,
              values: null !== (aU = RU.f.getSetting(cU, "lobbyLeaderboardValues")) && void 0 !== aU ? aU : null,
              tags: null !== (EU = RU.f.getSetting(cU, "lobbyLeaderboardTags")) && void 0 !== EU ? EU : null
            }
          }
          return UU
        }), {
          rereads: function(UU) {
            if ("roster" !== UU.kind) return "reset" === UU.kind;
            const {
              members: pU,
              settings: aU
            } = UU;
            return pU || aU.has("colorInLobbyLeaderboard") || aU.has("lobbyLeaderboardValues") || aU.has("lobbyLeaderboardTags")
          },
          followLocalId: !1
        })
      },
      oa = {
        cosmeticsUpdated: {
          watch: UU => (0, RU.e)((pU => {
            if ("cosmetics" !== pU.kind) return;
            const aU = (0, lU.e)();
            UU(pU.updates.map((UU => {
              let {
                CX: pU,
                rX: EU,
                TX: cU
              } = UU;
              return {
                local: pU === aU,
                rX: EU,
                TX: cU
              }
            })))
          }))
        }
      };
    var ga = aU(6545),
      ma = aU(2485),
      wa = aU(1274),
      Oa = aU(45185);
    let UE = !1,
      pE = null;
    var aE = aU(40382),
      EE = aU(43509);
    const cE = {
      setShopOpen(UU) {
        var pU;
        null === (pU = (0, dU.j)()) || void 0 === pU || pU.send(yU.c.ShopMenuChanged, (0, yU._)(UU))
      },
      buyShopItem(UU) {
        var pU;
        let {
          categoryKey: aU,
          itemKey: EU,
          userInput: cU
        } = UU;
        null === (pU = (0, dU.j)()) || void 0 === pU || pU.send(yU.c.ItemBought, {
          categoryKey: aU,
          itemKey: EU,
          shopVersion: hU.e.get("_shopVersion"),
          userInput: cU
        })
      },
      saveBedwarsQuickBuy(UU) {
        var pU;
        let {
          pins: aU
        } = UU;
        null === (pU = (0, dU.j)()) || void 0 === pU || pU.clientApi.sendMessageToServer(aE.c, {
          bedwarsQuickBuyPins: aU
        })
      },
      setLobbyPromoShown(UU) {
        var pU;
        null === (pU = (0, dU.j)()) || void 0 === pU || pU.clientApi.sendMessageToServer(EE.i, {
          shown: UU
        })
      }
    };
    let XE = !1;
    var dE = aU(8477);
    const HE = Sp.s.LookFrozen | Sp.s.ClicksSuppressed;

    function sE(UU, pU) {
      var aU;
      null !== (aU = (0, dU.j)()) && void 0 !== aU && aU.send(UU, pU) || console.warn(`[bloxd-wasm-client] message ${UU} not sent: no live game or the core's command ring is full`)
    }(0, FU.p)(JU.lb, (UU => {
      const pU = (0, kU.f)(JU.lb, UU);
      void 0 !== pU && vU.n.Ov("setDiscordReportKey", pU)
    }));
    const hE = {
      ignorePlayer(UU) {
        sE(yU.c.IgnoreUser, (0, yU.H)({
          cs: UU
        }))
      },
      reportPlayer(UU) {
        let {
          playerId: pU,
          chatMsgId: aU,
          contextChatMsgIds: EU,
          policy: cU,
          details: XU
        } = UU;
        sE(yU.c.UserReport, (0, yU.jb)({
          qH: pU,
          lH: aU,
          policy: cU,
          WH: XU,
          RH: EU
        }))
      },
      reportWorldCodeChat(UU) {
        let {
          chatMsgId: pU,
          policy: aU,
          details: EU
        } = UU;
        sE(yU.c.UserReport, (0, yU.jb)({
          qH: "",
          lH: pU,
          policy: aU,
          WH: EU,
          RH: []
        }))
      },
      requestDiscordReportKey(UU) {
        sE(yU.c.ReqDiscordReportKey, (0, yU.T)(UU))
      },
      reportLobbyOrGame(UU) {
        let {
          target: pU,
          policy: aU,
          details: EU
        } = UU;
        "customGame" === pU ? sE(yU.c.CustomGameReport, (0, yU.A)({
          policy: aU,
          WH: EU
        })) : sE(yU.c.LobbyReport, (0, yU.L)({
          policy: aU,
          WH: EU
        }))
      },
      updateMyCosmetic(UU) {
        sE(yU.c.UpdateMyCosmetic, (0, yU.ib)(UU))
      },
      holdEmoteWheel(UU) {
        !UU || jp ? (0, dE.i)(HE, UU ? HE : 0) : vU.n.Ov("requestEmoteWheelHoldRelease")
      }
    };
    var DE = aU(45350),
      vE = aU(10610);

    function AE(UU, pU, aU, EU) {
      const cU = 2 * pU - 1,
        XU = 1 - 2 * aU,
        dU = UU(0) - cU * UU(3),
        HU = UU(4) - cU * UU(7),
        sU = UU(8) - cU * UU(11),
        hU = UU(1) - XU * UU(3),
        DU = UU(5) - XU * UU(7),
        vU = UU(9) - XU * UU(11);
      EU[0] = HU * vU - sU * DU, EU[1] = sU * hU - dU * vU, EU[2] = dU * DU - HU * hU;
      const AU = EU[0] * UU(3) + EU[1] * UU(7) + EU[2] * UU(11) < 0 ? -1 : 1,
        nU = Math.hypot(EU[0], EU[1], EU[2]) * AU;
      return EU[0] /= nU, EU[1] /= nU, EU[2] /= nU, EU
    }

    function nE(UU, pU, aU, EU, cU, XU) {
      const dU = [Math.floor(pU[0]), Math.floor(pU[1]), Math.floor(pU[2])],
        HU = [0, 0, 0],
        sU = [1 / 0, 1 / 0, 1 / 0],
        hU = [1 / 0, 1 / 0, 1 / 0];
      for (let AU = 0; AU < 3; AU++) HU[AU] = Math.sign(aU[AU]), 0 !== HU[AU] && (hU[AU] = Math.abs(1 / aU[AU]), sU[AU] = (dU[AU] + (HU[AU] > 0 ? 1 : 0) - pU[AU]) / aU[AU]);
      let DU = 0,
        vU = Math.abs(aU[0]) > Math.abs(aU[1]) ? 0 : 1;
      for (Math.abs(aU[2]) > Math.abs(aU[vU]) && (vU = 2); DU <= EU;) {
        if (UU(dU[0], dU[1], dU[2])) return cU[0] = dU[0], cU[1] = dU[1], cU[2] = dU[2], XU[0] = 0, XU[1] = 0, XU[2] = 0, XU[vU] = -HU[vU], !0;
        vU = sU[0] < sU[1] ? 0 : 1, sU[2] < sU[vU] && (vU = 2), DU = sU[vU], dU[vU] += HU[vU], sU[vU] += hU[vU]
      }
      return !1
    }
    const ME = [0, 0, 0],
      KE = [0, 0, 0],
      VE = [0, 0, 0],
      bE = {
        blockAtViewPoint(UU) {
          let {
            x: pU,
            y: aU
          } = UU;
          const EU = (0, dU.j)();
          if (null === EU || void 0 === EU || !EU.renderFrame.hasView) return null;
          const {
            renderFrame: cU,
            clientApi: XU,
            api: HU
          } = EU;
          let sU = 0;
          return nE(((UU, pU, aU) => (sU = XU.getBlockId(UU, pU, aU), 0 !== sU)), cU.cameraPosition, AE((UU => BU.x.viewProj(HU.apiView, 0, UU)), pU, aU, ME), 128, KE, VE) ? {
            pos: [KE[0], KE[1], KE[2]],
            normal: [VE[0], VE[1], VE[2]],
            name: (0, vE.i)(sU)
          } : null
        }
      },
      CE = {
        setBlockHighlight(UU) {
          var pU;
          null === (pU = (0, dU.j)()) || void 0 === pU || pU.setBlockHighlight(UU)
        }
      };
    var rE = aU(2770),
      TE = aU(45215),
      fE = aU(45168),
      WE = aU(45358),
      qE = aU(2933),
      lE = aU(979);
    const RE = {
        icon: ".EntireInventoryWrapper .InvenBodyRight .InvenItem .DrawnBlockIcon",
        fallbackRem: 4,
        asked: new Set
      },
      FE = {
        icon: ".EntireInventoryWrapper .LazyLoadedItemWrapper .InvenItem .DrawnBlockIcon",
        fallbackRem: .9 * RE.fallbackRem,
        asked: new Set
      },
      PE = 2e3,
      IE = 4;
    let ZE = [],
      xE = !1,
      zE = !1,
      BE = !1;
    const uE = new Set,
      YE = [];
    let NE = 0,
      LE = null;

    function GE() {
      return xE && (0, TE.k)()
    }

    function SE() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : EU.gameBridge.latest("inventory");
      if (BE && !zE) {
        for (const aU of UU.player) {
          var pU;
          if (null !== aU) iE(null !== (pU = aU.icon) && void 0 !== pU ? pU : aU.name, RE)
        }
        for (const UU of [...BU.N, ...ZE]) iE(UU, FE);
        eE()
      }
    }

    function iE(UU, pU) {
      pU.asked.has(UU) || uE.has(UU) || ("model" === EU.gameBridge.lookup("itemIcon", UU).kind ? (pU.asked.add(UU), YE.push({
        name: UU,
        slot: pU
      })) : uE.add(UU))
    }

    function jE(UU) {
      ZE = UU, SE()
    }

    function eE() {
      !BE || zE || null !== LE || 0 === YE.length || NE >= IE || (LE = (0, lE.i)((() => {
        LE = null;
        const UU = YE.shift();
        void 0 !== UU && BE && (NE++, QE(UU.name, UU.slot).finally((() => {
          NE--, eE()
        })), eE())
      }), {
        timeoutMs: PE
      }))
    }
    async function QE(UU, pU) {
      var aU, cU;
      if (await (0, TE.w)(), !BE) return void pU.asked.delete(UU);
      if (!(0, TE.k)()) return void(zE = !0);
      const XU = window.devicePixelRatio,
        dU = null !== (aU = null === (cU = document.querySelector(pU.icon)) || void 0 === cU ? void 0 : cU.getBoundingClientRect().width) && void 0 !== aU ? aU : 0,
        HU = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
        sU = Math.round((dU > 0 ? dU : pU.fallbackRem * HU) * XU);
      try {
        await EU.gameBridge.query("blockIcon", {
          name: UU,
          size: sU,
          lineWidth: (0, qE.d)(XU)
        }) || pU.asked.delete(UU)
      } catch {
        pU.asked.delete(UU)
      }
    }
    var tE = aU(45360),
      JE = aU(3241),
      yE = aU(42700);
    let kE = !1,
      oE = null;
    async function gE() {
      const UU = "static/media/itemsprites.517792f38297d544.bin";
      if (!kE && null === (0, JE.r)()) {
        kE = !0;
        try {
          const [pU, {
            readItemSpriteSheet: EU
          }, {
            PacedItemSprites: cU
          }, {
            gunzipped: XU
          }, dU] = await Promise.all([mE(`${aU.p}${UU}`), aU.e(52).then((() => aU(66544))), aU.e(52).then((() => aU(66550))), aU.e(365).then((() => aU(55657))), (0, yE.c)()]);
          oE = new cU(EU(await XU(pU))), dU.answerFromItemSpriteSheet(oE), (0, OU.j)(OU.e.get("gameState")) || oE.resume()
        } catch (pU) {
          kE = !1, console.warn("[bloxd-wasm-client] the item sprite sheet did not load (the next join fetches it again)", pU)
        }
      }
    }
    async function mE(UU) {
      const pU = await fetch(UU);
      if (!pU.ok) throw new Error(`HTTP ${pU.status}`);
      return new Uint8Array(await pU.arrayBuffer())
    }
    var wE = aU(438),
      OE = aU(45374);

    function Uc(UU) {
      return UU.map(Math.floor).join(" ")
    }

    function pc(UU) {
      return null === UU.amount || 1 === UU.amount ? UU.name : `${UU.amount} ${UU.name}`
    }

    function ac(UU) {
      const pU = [];
      null !== UU.game && pU.push(`Game: ${UU.game}.`);
      const aU = null === UU.health ? "" : `, health ${Math.round(UU.health)}${null===UU.maxHealth?"":` of ${Math.round(UU.maxHealth)}`}`;
      pU.push(`The player (the creator) stands at ${Uc(UU.position)}${aU}, ${UU.creative?"in":"not in"} creative mode.`);
      const EU = UU.slots[UU.heldSlot];
      pU.push(EU ? `Holding (slot ${UU.heldSlot}): ${pc(EU)}.` : `Holding nothing (slot ${UU.heldSlot} is empty).`);
      const cU = UU.slots.flatMap(((UU, pU) => UU ? [`slot ${pU}: ${pc(UU)}`] : []));
      pU.push(cU.length > 0 ? `Inventory: ${cU.join(", ")}.` : "Inventory: empty.");
      const XU = pU => Math.hypot(pU.position[0] - UU.position[0], pU.position[1] - UU.position[1], pU.position[2] - UU.position[2]),
        dU = [...UU.nearby].sort(((UU, pU) => XU(UU) - XU(pU)));
      if (0 === dU.length) pU.push("No other players or mobs are near enough to see.");
      else {
        pU.push("Near them, nearest first:");
        for (const UU of dU.slice(0, 20)) {
          const aU = "player" === UU.kind ? `player "${UU.name||"?"}"` : UU.name && UU.name !== UU.kind ? `${UU.kind} "${UU.name}"` : UU.kind,
            EU = Math.round(XU(UU));
          pU.push(`- ${aU} at ${Uc(UU.position)}, ${EU} block${1===EU?"":"s"} away`)
        }
        dU.length > 20 && pU.push(`- and ${dU.length-20} more further away`)
      }
      return UU.droppedItems > 0 && pU.push(`${UU.droppedItems} dropped item${1===UU.droppedItems?" is":"s are"} on the ground nearby.`), pU.join("\n")
    }
    var Ec = aU(44990);

    function cc(UU, pU) {
      if (!UU) return Ec.c;
      const aU = UU.playerFeet();
      if (!aU) return "The player isn't in the world yet, so no blocks can be seen.";
      const EU = zU.f.vA,
        cU = (0, OE.j)(null !== pU && void 0 !== pU ? pU : aU, EU),
        XU = UU.chunkBlocks(cU);
      return XU ? (0, OE.d)(cU, EU, ((pU, aU, EU) => {
        const cU = XU(pU, aU, EU);
        return 0 === cU ? null : UU.blockName(cU).split("|")[0]
      }), aU) : `The chunk from ${cU.join(" ")} isn't loaded: only chunks near the player are. The player's feet are at ${aU.map(Math.floor).join(" ")}.`
    }

    function Xc(UU) {
      var pU, aU, EU;
      if (!UU) return Ec.d;
      const cU = UU.playerFeet();
      if (!cU) return "The player isn't in the world yet, so nothing in it can be seen.";
      const {
        slots: XU,
        heldSlot: dU
      } = UU.inventory();
      return ac({
        game: null !== (pU = (0, pa.b)().gameNameWithVariation) && void 0 !== pU ? pU : null,
        position: cU,
        health: null !== (aU = hU.e.get("_health")) && void 0 !== aU ? aU : null,
        maxHealth: null !== (EU = hU.e.get("_totalMaxHealth")) && void 0 !== EU ? EU : null,
        creative: !0 === hU.e.get("creative"),
        heldSlot: dU,
        slots: XU,
        nearby: UU.nearby(),
        droppedItems: UU.droppedItems()
      })
    }

    function dc(UU) {
      if (null === UU || void 0 === UU || !UU.isCoreRunning) return null;
      const {
        api: pU,
        chunks: aU,
        items: EU,
        tables: cU
      } = UU;
      return {
        playerFeet() {
          const UU = pU.uC(pU.localId);
          return null !== UU && void 0 !== UU && UU.every(Number.isFinite) ? UU : null
        },
        chunkBlocks: UU => aU.isLoaded(UU[0], UU[1], UU[2]) ? (UU, pU, EU) => aU.fH(UU, pU, EU) : null,
        blockName: UU => cU.nameOfId(UU),
        inventory: () => ({
          slots: EU.playerItems().map((UU => UU ? {
            name: UU.name,
            amount: UU.amount
          } : null)),
          heldSlot: EU.selectedSlot
        }),
        nearby() {
          const aU = [];
          for (let cU = 0; cU < pU.idStr.length; cU++) {
            var EU;
            const XU = pU.idStr[cU],
              dU = pU.serverIds[cU],
              HU = pU.kinds[cU];
            if (null === XU || pU.isLocal(dU) || HU >>> BU.b !== BU.v.Lifeform) continue;
            const sU = pU.uC(dU),
              hU = wE.d[HU & BU.f];
            sU && void 0 !== hU && aU.push({
              kind: "Player" === hU ? "player" : hU,
              name: null !== (EU = UU.clientApi.getEntityName(XU)) && void 0 !== EU ? EU : null,
              position: sU
            })
          }
          return aU
        },
        droppedItems() {
          let UU = 0;
          for (let aU = 0; aU < pU.idStr.length; aU++) null !== pU.idStr[aU] && pU.kinds[aU] >>> BU.b === BU.v.Item && UU++;
          return UU
        }
      }
    }
    const Hc = {
        worldCodeAiChunk: UU => Promise.resolve(cc(dc((0, dU.j)()), UU)),
        worldCodeAiGameState: () => Promise.resolve(Xc(dc((0, dU.j)())))
      },
      sc = function(UU) {
        const pU = ta(),
          EU = ta(),
          cU = new Set,
          XU = new Set,
          dU = () => {
            var pU, aU;
            return null !== (pU = null === (aU = UU.runtime()) || void 0 === aU ? void 0 : aU.currentViewer) && void 0 !== pU ? pU : null
          };
        let HU = null,
          sU = null;
        const hU = (UU, pU) => ({
            current: UU,
            watch(aU) {
              let EU = UU();
              return pU.add((() => {
                const pU = UU();
                pU !== EU && (EU = pU, aU(pU))
              }))
            }
          }),
          DU = UU => ({
            watch: pU => (UU.add(pU), () => {
              UU.delete(pU)
            })
          }),
          nU = UU => {
            const pU = dU(),
              aU = null === pU || void 0 === pU ? void 0 : pU.view;
            pU && aU && pU.seek(Math.max(0, Math.min(aU.totalTicks - 1, aU.rA + UU * WU.de)))
          },
          MU = {
            replay: hU((() => {
              var UU;
              const pU = dU(),
                aU = null !== (UU = null === pU || void 0 === pU ? void 0 : pU.view) && void 0 !== UU ? UU : null;
              return null === pU || null === aU || aU.state === WU.Md.None ? (HU = null, null) : (HU = (0, AU.n)(HU, {
                id: pU.id,
                rA: aU.rA,
                totalTicks: aU.totalTicks,
                eA: WU.de,
                playing: aU.state === WU.Md.Playing,
                speed: aU.speed,
                cameraMode: aU.cameraMode,
                freecam: "freecam" === aU.cameraMode
              }), HU)
            }), pU),
            replayEdits: hU((() => {
              var UU;
              const pU = dU(),
                aU = null !== (UU = null === pU || void 0 === pU ? void 0 : pU.view) && void 0 !== UU ? UU : null;
              return null === pU || null === aU || aU.state === WU.Md.None ? (sU = null, null) : (sU = (0, AU.n)(sU, {
                cameraKeyframes: [...pU.keyframes],
                playbackMark: aU.mark,
                fileName: pU.fileName,
                unsavedChanges: pU.unsavedChanges,
                suggestSaveAs: pU.suggestSaveAs
              }), sU)
            }), pU),
            replayRecorder: hU((() => {
              var pU, aU;
              return null !== (pU = null === (aU = UU.runtime()) || void 0 === aU ? void 0 : aU.recorder.current) && void 0 !== pU ? pU : ia.e.states.replayRecorder.current()
            }), EU),
            replayVideoExporting: {
              current: Ga.e,
              watch: UU => (0, vU.o)("replayViewer|videoExportChanged", (() => {
                UU((0, Ga.e)())
              }))
            }
          },
          KU = {
            replayUiActionRequested: DU(XU),
            replayViewerRequested: DU(cU)
          },
          VU = UU => {
            for (const pU of cU) pU(UU)
          },
          bU = UU => {
            for (const pU of XU) pU(UU)
          },
          CU = () => {
            var EU;
            !0 === (null === (EU = dU()) || void 0 === EU ? void 0 : EU.isOpen) && Promise.all([aU.e(140), aU.e(293), aU.e(193), aU.e(94)]).then((() => aU(66520))).then((aU => {
              let {
                startWasmReplayVideoExport: EU
              } = aU;
              return EU({
                viewer: dU,
                canvas: () => {
                  var pU, aU;
                  return null !== (pU = null === (aU = UU.canvas) || void 0 === aU ? void 0 : aU.call(UU)) && void 0 !== pU ? pU : null
                },
                captureHost: () => {
                  var pU, aU;
                  return null !== (pU = null === (aU = UU.captureHost) || void 0 === aU ? void 0 : aU.call(UU)) && void 0 !== pU ? pU : null
                },
                watchViewer: pU.add,
                requestViewer: VU
              })
            }), (UU => {
              console.error("Couldn't load the video export", UU), Wa.NotificationProvider.showAlertPopup({
                title: "Video export failed",
                subtitle: "Check your connection, then try again."
              })
            })).catch((UU => {
              console.error("The video export failed", UU)
            }))
          },
          rU = {
            replayAction(UU) {
              if ((0, Ga.e)()) return;
              const pU = dU();
              switch (UU) {
                case "replaySkipBack":
                  nU(-1);
                  break;
                case "replaySkipForward":
                  nU(1);
                  break;
                case "replaySpeedUp":
                case "replaySpeedDown":
                  null !== pU && void 0 !== pU && pU.view && pU.setSpeed((0, La.h)(pU.view.speed, "replaySpeedUp" === UU ? "up" : "down"));
                  break;
                case "replayRecordKeyframe":
                  null === pU || void 0 === pU || pU.addKeyframe()
              }
            },
            setReplayPlaying(UU) {
              var pU, aU;
              (0, Ga.e)() || (UU ? null === (pU = dU()) || void 0 === pU || pU.play() : null === (aU = dU()) || void 0 === aU || aU.pause())
            },
            seekReplay(UU) {
              var pU;
              let {
                rA: aU,
                ignorePlaybackMark: EU
              } = UU;
              null === (pU = dU()) || void 0 === pU || pU.seek(aU, null !== EU && void 0 !== EU && EU)
            },
            setReplayCameraMode(UU) {
              var pU;
              null === (pU = dU()) || void 0 === pU || pU.setCameraMode(UU)
            },
            syncReplayCameraMode() {},
            setReplayCameraKeyframe(UU) {
              var pU;
              null === (pU = dU()) || void 0 === pU || pU.setKeyframe(UU)
            },
            moveReplayCameraKeyframe(UU) {
              var pU;
              let {
                from: aU,
                to: EU
              } = UU;
              null === (pU = dU()) || void 0 === pU || pU.moveKeyframe(aU, EU)
            },
            deleteReplayCameraKeyframes(UU) {
              var pU;
              let {
                start: aU,
                end: EU
              } = UU;
              null === (pU = dU()) || void 0 === pU || pU.deleteKeyframes(aU, EU)
            },
            setReplayPlaybackMark(UU) {
              var pU;
              null === (pU = dU()) || void 0 === pU || pU.setMark(UU)
            },
            playReplayFromStart() {
              var UU;
              null === (UU = dU()) || void 0 === UU || UU.playFromStart()
            },
            cropReplay(UU) {
              var pU, aU;
              let {
                start: EU,
                end: cU
              } = UU;
              return !(0, Ga.e)() && (null !== (pU = null === (aU = dU()) || void 0 === aU ? void 0 : aU.crop(EU, cU)) && void 0 !== pU && pU)
            },
            holdReplayForShaderPackFailure(UU) {
              const pU = dU();
              pU && (pU.holdForShaderPackFailure(), Qa(UU))
            },
            exportReplayVideo() {
              CU()
            },
            toggleRecording() {
              var pU;
              null === (pU = UU.runtime()) || void 0 === pU || pU.recorder.toggleRecording()
            },
            saveClip() {
              var pU;
              null === (pU = UU.runtime()) || void 0 === pU || pU.recorder.saveClip()
            },
            setReplayViewerOpen(pU) {
              var aU;
              (0, Np.f)(pU) && (null === (aU = UU.runtime()) || void 0 === aU || aU.recorder.viewerShown(pU))
            },
            recordFlyingMiddleText(pU) {
              var aU;
              let {
                content: EU,
                Xp: cU,
                angle: XU,
                dp: dU
              } = pU;
              null === (aU = UU.runtime()) || void 0 === aU || aU.recorder.recordFlyingText(JSON.stringify(EU), cU, XU, dU)
            },
            dragReplayCamera(pU) {
              var aU;
              let {
                dx: EU,
                dy: cU
              } = pU;
              null === (aU = UU.freecam()) || void 0 === aU || aU.drag(EU, cU)
            },
            moveReplayFreecam(pU) {
              var aU;
              null === (aU = UU.freecam()) || void 0 === aU || aU.move(pU)
            },
            holdReplayFreecamVertical(pU) {
              var aU;
              let {
                action: EU,
                held: cU
              } = pU;
              null === (aU = UU.freecam()) || void 0 === aU || aU.holdVertical(EU, cU)
            }
          },
          TU = UU => {
            var pU;
            const aU = dU(),
              EU = null !== (pU = null === aU || void 0 === aU ? void 0 : aU.view) && void 0 !== pU ? pU : null;
            ja.has(UU) ? bU(UU) : ea.has(UU) ? rU.replayAction(UU) : "replayPlayPause" === UU ? aU && EU && EU.state !== WU.Md.None && rU.setReplayPlaying(EU.state !== WU.Md.Playing) : "replayChangeCameraMode" === UU ? null === aU || void 0 === aU || aU.cycleCameraMode() : "replayExit" === UU ? !0 === (null === aU || void 0 === aU ? void 0 : aU.inPlayback) && (0, pa.o)((0, Sa.g)()) : "replayExportVideo" === UU && CU()
          };
        let fU = !1;
        return {
          states: MU,
          events: KU,
          commands: rU,
          lookups: {
            replayCamera() {
              var pU, aU, EU;
              return !0 !== (null === (pU = dU()) || void 0 === pU ? void 0 : pU.isOpen) ? null : null !== (aU = null === (EU = UU.cameraView) || void 0 === EU ? void 0 : EU.call(UU)) && void 0 !== aU ? aU : null
            },
            leaveGameReloadsPage() {
              var UU;
              return !0 === (null === (UU = dU()) || void 0 === UU ? void 0 : UU.inPlayback)
            }
          },
          feed: {
            viewerChanged: () => {
              var UU;
              const aU = !0 === (null === (UU = dU()) || void 0 === UU ? void 0 : UU.inPlayback);
              aU !== fU && (fU = aU, vU.n.Ov("connectedGameChanged")), pU.fire()
            },
            recorderChanged: EU.fire,
            keyDown: UU => {
              var pU;
              const aU = (0, Np.d)() || !0 === (null === (pU = dU()) || void 0 === pU ? void 0 : pU.inPlayback);
              if (!Xp.C.has(UU) || OU.e.get("clientEscMenuOptions").enableReplayMode || aU && "replayViewerOpen" === UU) {
                switch (UU) {
                  case "recordGame":
                    return void rU.toggleRecording();
                  case "recordClip":
                    return void((0, Np.d)() || rU.saveClip())
                }(0, Ga.e)() || ("replayViewerOpen" !== UU ? UU.startsWith("replay") && aU && TU(UU) : VU("toggle"))
              }
            }
          }
        }
      }({
        runtime: cU.o,
        cameraView: () => {
          var UU;
          const pU = null === (UU = (0, dU.j)()) || void 0 === UU ? void 0 : UU.renderFrame;
          if (!pU) return null;
          const [aU, EU, cU] = pU.cameraPosition, [XU, HU, sU] = pU.cameraDirection;
          return {
            position: [aU, EU, cU],
            direction: [XU, HU, sU]
          }
        },
        canvas: () => {
          var UU, pU, aU;
          return null !== (UU = null === (pU = (aU = (0, XU.Q)()).canvas) || void 0 === pU ? void 0 : pU.call(aU)) && void 0 !== UU ? UU : null
        },
        captureHost: () => {
          var UU, pU, aU;
          return null !== (UU = null === (pU = (aU = (0, XU.Q)()).captureHost) || void 0 === pU ? void 0 : pU.call(aU)) && void 0 !== UU ? UU : null
        },
        freecam: cU.i
      }),
      hc = {
        states: {
          ...Fp,
          ...zp.i,
          ...sc.states,
          ...ka,
          ...ap
        },
        events: {
          ...Pp,
          ...IU,
          ...zp.d,
          ...iU.d,
          ...DE.h,
          ...sc.events,
          ...oa,
          ...SU.g
        },
        commands: {
          ...GU,
          ...Zp,
          ...xU,
          ...zp.c,
          ...Za,
          ...hE,
          ...SU.d,
          ...ca,
          ...sc.commands,
          ...cE,
          ...Ep,
          ...CE,
          ...Bp
        },
        queries: {
          ...zp.h,
          ...Hc
        },
        lookups: {
          ...xp,
          ...gU,
          ...DE.i,
          ...sc.lookups,
          ...LU,
          ...Na,
          ...bE,
          ...cp
        }
      };

    function Dc() {
      (0, HU.g)(FU.r), (0, cU.p)(sc.feed), (0, iU.g)(), xa || (xa = !0, (0, FU.p)(JU.i, (UU => {
        const pU = (0, kU.f)(JU.i, UU);
        "string" === typeof pU && Promise.resolve().then((() => aU(5427))).then((UU => {
          let {
            onCosmeticPackGranted: aU
          } = UU;
          aU(pU)
        }))
      })), (0, FU.p)(JU.gb, (UU => {
        const pU = (0, kU.f)(JU.gb, UU);
        "number" === typeof pU && vU.n.Ov("serverUpdating", Date.now() + pU, !0)
      })), (0, FU.p)(JU.I, (UU => {
        const pU = (0, kU.f)(JU.I, UU);
        if ((0, kU.e)(pU)) {
          const {
            VE: UU,
            bE: aU
          } = pU;
          fa({
            VE: "string" === typeof UU ? UU : null,
            bE: "string" === typeof aU ? aU : null
          })
        }
      })), (0, FU.p)(fU.Tc.NewUiRequest, (UU => {
        const pU = (0, kU.h)(UU);
        (0, kU.e)(pU) && "number" === typeof pU.id && (0, kU.e)(pU.clientParameters) && Ra(pU.id, pU.clientParameters)
      })), (0, FU.p)(JU.db, (UU => {
        const pU = (0, kU.f)(JU.db, UU);
        "number" === typeof pU && Fa(pU)
      })), (0, FU.l)(Pa), (0, FU.p)(fU.Tc.UiRequestPopup, (UU => {
        const pU = (0, kU.h)(UU);
        if ((0, kU.e)(pU) && "number" === typeof pU.id && ("string" === typeof pU.text || (0, kU.e)(pU.text) && "string" === typeof pU.text.translationKey)) {
          const UU = pU.id;
          Ia(UU, pU.text, !0 === pU.destructive, (pU => {
            Za.answerUiRequest({
              id: UU,
              accepted: pU
            })
          }))
        }
      })), (0, FU.p)(fU.Tc.TopRightHelper, (UU => {
        const pU = (0, kU.h)(UU);
        void 0 !== pU && vU.n.Ov("TopRightHelper", pU, !0)
      })), (0, FU.p)(fU.Tc.TaskProgress, (UU => {
        const pU = (0, kU.h)(UU);
        (0, kU.e)(pU) && "string" === typeof pU.taskId && "number" === typeof pU.progress && Ka({
          taskId: pU.taskId,
          progress: pU.progress
        })
      }))), XE || (XE = !0, (0, FU.p)(JU.r, (UU => {
        const pU = (0, kU.f)(JU.r, UU);
        (0, kU.e)(pU) && vU.n.Ov("showShopFromServer", {
          toggle: pU.Mp,
          Kp: pU.Kp
        }, !0)
      })), (0, FU.p)(fU.Tc.OverShopInfo, (UU => {
        const pU = (0, kU.h)(UU);
        (0, kU.e)(pU) && vU.n.Ov("overShopInfo", pU.info, !0)
      })), (0, FU.p)(fU.Tc.ShowShopTutorial, (() => {
        vU.n.Ov("showShopTutorial", null, !0)
      }))), UE || (UE = !0, (0, FU.i)((() => {
        var UU;
        (0, ga.resetLeaveEvents)(), null === (UU = pE) || void 0 === UU || UU(), pE = (0, FU.e)() ? (0, wa.s)(FU.e) : null, (0, FU.e)() || vU.n.NK()
      })), (0, FU.p)(fU.Tc.SetCookie, (UU => {
        const pU = (0, kU.h)(UU),
          aU = (0, pa.b)().gameNameWithVariation;
        (0, kU.e)(pU) && "string" === typeof pU.key && null !== aU && (0, ma.setCookie)(aU, pU.key, pU.value)
      })), (0, FU.p)(fU.Tc.LeaveValues, (UU => {
        const pU = (0, kU.h)(UU);
        if ((0, kU.e)(pU) && "string" === typeof pU.leaveEventType) {
          const {
            leaveEventType: UU,
            category: aU,
            subCategory: EU,
            value: cU
          } = pU;
          (0, ga.updateLeaveValue)({
            leaveEventType: UU,
            category: aU,
            subCategory: EU,
            value: cU
          })
        }
      })), (0, FU.p)(fU.Tc.CustomAnalyticsEvent, (UU => {
        const pU = (0, kU.h)(UU);
        if ((0, kU.e)(pU) && "string" === typeof pU.cat1) {
          const {
            cat1: UU,
            cat2: aU,
            cat3: EU,
            value: cU
          } = pU;
          (0, ga.logCustomAnalyticsEvent)({
            cat1: UU,
            cat2: aU,
            cat3: EU,
            value: cU
          })
        }
      })), (0, FU.p)(fU.Tc.ProgressionEvent, (UU => {
        const pU = (0, kU.h)(UU);
        if ((0, kU.e)(pU)) {
          const {
            type: UU,
            location1: aU,
            location2: EU,
            location3: cU,
            score: XU
          } = pU;
          (0, ga.logProgressionEvent)({
            type: UU,
            location1: aU,
            location2: EU,
            location3: cU,
            score: XU
          })
        }
      })), (0, FU.p)(fU.Tc.ResourceEvent, (UU => {
        const pU = (0, kU.h)(UU);
        if ((0, kU.e)(pU)) {
          const {
            type: UU,
            resourceType: aU,
            amount: EU,
            category: cU,
            itemName: XU
          } = pU;
          (0, ga.logResourceEvent)({
            type: UU,
            resourceType: aU,
            amount: EU,
            category: cU,
            itemName: XU
          })
        }
      })), (0, FU.p)(fU.Tc.LeaderboardResponse, (UU => {
        const pU = (0, kU.h)(UU);
        if ((0, kU.e)(pU)) {
          const {
            category: UU,
            timeframe: aU,
            seeTop: EU,
            data: cU
          } = pU;
          vU.n.Ov("leaderboardResponse", {
            category: UU,
            timeframe: aU,
            seeTop: EU,
            data: cU
          })
        }
      })), (0, FU.p)(JU.z, (UU => {
        const pU = (0, kU.f)(JU.z, UU);
        "string" === typeof pU && (0, Oa.b)(UU.conn, pU)
      })), (0, FU.p)(JU.C, (UU => {
        const pU = (0, kU.f)(JU.C, UU);
        "string" === typeof pU && console.error(`[logErrorToConsole]: ${pU}`)
      }))), mU || (mU = !0, (0, FU.p)(fU.Tc.ProgressBarUpdate, (UU => {
        const pU = (0, kU.h)(UU);
        (0, kU.e)(pU) && vU.n.Ov("progressBarUpdate", pU, !0)
      })), (0, FU.p)(JU.v, (UU => {
        const pU = (0, kU.f)(JU.v, UU);
        pU && vU.n.Ov("middleScreenBarInitiate", {
          duration: pU.ja,
          ea: pU.ea,
          horizBarRemOffset: pU.Qa
        }, !0)
      })), (0, FU.p)(fU.Tc.RemoveMiddleScreenBar, (() => {
        vU.n.Ov("middleScreenBarRemove")
      })), (0, FU.p)(JU.fb, (UU => {
        const pU = (0, kU.f)(JU.fb, UU);
        if (pU) {
          var aU;
          const UU = pU.HU ? null === (aU = (0, dU.j)()) || void 0 === aU ? void 0 : aU.renderFrame.projectDirectionToScreenPos(pU.HU) : void 0;
          vU.n.Ov("sendHitmarker", {
            dU: pU.dU,
            screenPos: UU
          }, !0)
        }
      })), (0, FU.p)(JU.kb, (UU => {
        const pU = (0, kU.f)(JU.kb, UU);
        if (pU) {
          const {
            id: UU,
            position: aU,
            style: EU,
            ta: cU,
            ya: XU
          } = pU;
          vU.n.Ov("setDirectionArrow", {
            id: UU,
            position: aU,
            style: EU,
            text: oU(cU),
            ya: XU
          }, !0)
        }
      })), (0, FU.p)(JU.c, (UU => {
        const pU = (0, kU.f)(JU.c, UU);
        pU && vU.n.Ov("clearDirectionArrow", {
          id: pU.id
        }, !0)
      })), (0, FU.p)(JU.n, (UU => {
        const pU = (0, kU.f)(JU.n, UU);
        pU && vU.n.Ov("flyingMiddleMessage", {
          content: oU(pU.ap),
          Xp: pU.Xp,
          dp: pU.dp
        }, !0)
      })), (0, FU.p)(fU.Tc.WorldVariation, (UU => {
        const pU = (0, kU.h)(UU);
        if ("string" === typeof pU) {
          const UU = pU === jU.d ? null : {
            message: `Currently loaded as variation: ${pU}`,
            type: "Warning"
          };
          vU.n.Ov("showPermanentBottomMessage", UU, !0)
        }
      })), (0, FU.p)(JU.L, (UU => {
        const pU = (0, kU.f)(JU.L, UU);
        pU && wU(pU.id, pU.fX)
      })), (0, FU.p)(JU.bb, (UU => {
        const pU = (0, kU.f)(JU.bb, UU);
        "number" === typeof pU && tU.e.cancelQTE(pU)
      })), (0, FU.i)((() => {
        tU.e.reset()
      })), (0, FU.l)((() => {
        tU.e.reset()
      })), (0, FU.p)(fU.Tc.EditItemCraftingRecipes, (UU => {
        const pU = (0, kU.h)(UU);
        (0, kU.e)(pU) && vU.n.Ov("craftingRecipesEdited", {
          itemName: pU.craftingRecipeItemName,
          recipesForItem: pU.recipesForItem
        })
      })), (0, FU.p)(JU.Z, (UU => {
        const pU = (0, kU.f)(JU.Z, UU);
        pU && vU.n.Ov("craftingRecipesEdited", {
          itemName: pU.WE,
          recipesForItem: []
        })
      }))), (0, DE.b)(), Ea || (Ea = !0, (0, FU.p)(JU.f, (UU => {
        const pU = (0, kU.f)(JU.f, UU);
        void 0 !== pU && (0, aa.t)(pU)
      }))), ha || (ha = !0, aU.e(234).then((() => aU(66517))).then((UU => {
        sa = UU
      }), (UU => {
        console.error("[bloxd-wasm-client] the menu keys' checks did not load", UU)
      })), (0, Op.D)((UU => {
        UU || !(0, Op.h)() || (0, mp.isMobile)() || !wp.g.getItem("disableFullscreen") || (0, Gp.s)() || (gp.d.openEscMenu(), (0, Ua.i)())
      })), (0, ip.i)((UU => {
        let {
          action: pU,
          down: aU,
          press: EU
        } = UU;
        var XU, dU;
        (0, cU.b)() || (aU ? null === (XU = na[pU]) || void 0 === XU || XU.call(na, va(EU)) : null === (dU = Ma[pU]) || void 0 === dU || dU.call(Ma))
      }))), kp || (kp = !0, (0, ip.i)((UU => {
        if ((0, cU.b)()) return;
        const pU = (0, ip.f)(UU) ? "primary-fire" : UU.action;
        var aU;
        if (UU.down) {
          if (0 === (UU.flags & Sp.d.Synthetic)) {
            var EU;
            null === (EU = Jp[pU]) || void 0 === EU || EU.call(Jp)
          }
        } else null === (aU = yp[pU]) || void 0 === aU || aU.call(yp)
      }))), sp || (sp = !0, (0, XU.A)(hp)), EU.gameBridge.attach(hc), (0, EU.installPageSources)({
        commands: {
          ...EU.DEFAULT_CLIENT_PAGE_SOURCES.commands,
          setChunkAddDistance: fE.n,
          prewarmCreativeIcons: jE
        },
        queries: tE.wasmIconQueries,
        lookups: {
          ...EU.DEFAULT_CLIENT_PAGE_SOURCES.lookups,
          ...tE.d,
          mC: fE.f,
          drawCallStats: WE.k,
          iconsDrawAhead: GE
        }
      }), (0, rE.c)(), (0, tE.b)(), (0, mp.isWebKit)() || (0, TE.w)(), xE || (xE = !0, vU.n.subscribe("gameJoined", (() => {
        var UU;
        BE = !1, null === (UU = LE) || void 0 === UU || UU(), LE = null;
        for (const {
            name: pU,
            slot: aU
          }
          of YE.splice(0)) aU.asked.delete(pU)
      })), vU.n.subscribe("gamePlayable", (() => {
        BE = !0, SE()
      })), EU.gameBridge.subscribe("inventory", SE), EU.gameBridge.subscribe("itemIconsVersion", (() => {
        uE.clear(), SE()
      }))), vU.n.subscribe("gamePlayable", (() => {
        gE()
      })), vU.n.subscribe("appManagerUpdated|gameState", (UU => {
        var pU, aU;
        (0, OU.j)(UU) ? null === (pU = oE) || void 0 === pU || pU.pause(): null === (aU = oE) || void 0 === aU || aU.resume()
      }))
    }
  },
  42700: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => dU,
      c: () => HU
    });
    var EU = aU(42707);
    let cU = null,
      XU = null;

    function dU() {
      return cU ??= aU.e(87).then((() => aU(45602))).catch((UU => {
        throw cU = null, UU
      })), cU
    }

    function HU() {
      return XU ??= Promise.all([dU(), (0, EU.h)()]).then((UU => {
        let [pU] = UU;
        return pU
      }), (UU => {
        throw XU = null, UU
      })), XU
    }
  },
  10594: (UU, pU, aU) => {
    function EU(UU) {
      let pU = XU[UU];
      const aU = UU.split(" ");
      if (aU.splice(aU.length - 2, 2), aU.length > 0) {
        const UU = aU.join(" "),
          EU = cU[UU];
        EU && (pU = EU)
      }
      return pU
    }
    aU.d(pU, {
      b: () => XU,
      c: () => EU
    });
    const cU = {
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
      XU = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  43509: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => dU,
      g: () => cU,
      h: () => XU,
      i: () => HU,
      m: () => sU
    });
    var EU = aU(789);
    const cU = "Plugin|LobbyPromo|Offer",
      XU = "Plugin|LobbyPromo|Open",
      dU = "Plugin|LobbyPromo|Close",
      HU = "lobbyPromoShown";

    function sU(UU) {
      if (null === UU || "object" !== typeof UU) return null;
      const pU = UU.pack;
      return (0, EU.w)(pU) ? {
        pack: pU
      } : null
    }
  },
  10776: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => EU
    });
    const EU = {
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
  40382: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => EU,
      g: () => cU
    });
    const EU = "bedwarsQuickBuy",
      cU = ["damage", "protection", "generator"]
  },
  8705: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => EU
    });
    const EU = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);