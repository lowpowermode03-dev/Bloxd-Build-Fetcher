export const id = 64;
export const ids = [64];
export const modules = {
  44904: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => rZ,
      g: () => GZ,
      k: () => sZ
    });
    const aZ = 6e3;

    function sZ(ZZ, fZ) {
      return [Math.floor(ZZ[0] / fZ) * fZ, Math.floor(ZZ[1] / fZ) * fZ, Math.floor(ZZ[2] / fZ) * fZ]
    }

    function GZ(ZZ) {
      const fZ = (null !== ZZ && void 0 !== ZZ ? ZZ : "").match(/-?\d+(?:\.\d+)?/g);
      return fZ && fZ.length >= 3 ? [Number(fZ[0]), Number(fZ[1]), Number(fZ[2])] : null
    }

    function pZ(ZZ, fZ) {
      return ZZ === fZ ? String(ZZ) : `${ZZ}-${fZ}`
    }

    function yZ(ZZ, fZ, QZ, aZ) {
      const sZ = [];
      let GZ = new Map;
      for (let pZ = ZZ[2]; pZ < ZZ[2] + fZ; pZ++) {
        const yZ = new Map;
        let rZ = ZZ[0];
        for (; rZ < ZZ[0] + fZ;) {
          const sZ = aZ(rZ, QZ, pZ);
          let NZ = rZ;
          for (; NZ + 1 < ZZ[0] + fZ && aZ(NZ + 1, QZ, pZ) === sZ;) NZ++;
          if (null !== sZ) {
            const ZZ = `${rZ} ${NZ} ${sZ}`,
              fZ = GZ.get(ZZ);
            fZ ? (fZ.z1 = pZ, GZ.delete(ZZ), yZ.set(ZZ, fZ)) : yZ.set(ZZ, {
              x0: rZ,
              x1: NZ,
              z0: pZ,
              z1: pZ,
              name: sZ
            })
          }
          rZ = NZ + 1
        }
        sZ.push(...GZ.values()), GZ = yZ
      }
      return sZ.push(...GZ.values()), sZ.sort(((ZZ, fZ) => ZZ.z0 - fZ.z0 || ZZ.x0 - fZ.x0)).map((ZZ => `x${pZ(ZZ.x0,ZZ.x1)} z${pZ(ZZ.z0,ZZ.z1)} ${ZZ.name}`))
    }

    function rZ(ZZ, fZ, QZ, sZ) {
      let GZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : aZ;
      const rZ = [ZZ[0] + fZ - 1, ZZ[1] + fZ - 1, ZZ[2] + fZ - 1],
        NZ = null !== sZ && sZ.every(((fZ, QZ) => Math.floor(fZ) >= ZZ[QZ] && Math.floor(fZ) <= rZ[QZ])),
        gZ = [`The chunk from ${ZZ.join(" ")} to ${rZ.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
      null !== sZ && gZ.push(`The player's feet are at ${sZ.map(Math.floor).join(" ")}, ${NZ?"in this chunk":"outside this chunk"}.`);
      const IZ = [];
      for (let aZ = ZZ[1]; aZ <= rZ[1]; aZ++) {
        const sZ = yZ(ZZ, fZ, aZ, QZ).join("; "),
          GZ = IZ[IZ.length - 1];
        (null === GZ || void 0 === GZ ? void 0 : GZ.boxes) === sZ ? GZ.to = aZ : IZ.push({
          from: aZ,
          to: aZ,
          boxes: sZ
        })
      }
      const CZ = IZ.filter((ZZ => "" !== ZZ.boxes));
      0 === CZ.length && gZ.push("It is all air.");
      let KZ = gZ.join("\n").length;
      for (const aZ of CZ) {
        const ZZ = `y${pZ(aZ.from,aZ.to)}: ${aZ.boxes}`;
        if (KZ += ZZ.length + 1, KZ > GZ) {
          gZ.push(`Cut short: the layers from y${aZ.from} up aren't shown, as there are too many blocks.`);
          break
        }
        gZ.push(ZZ)
      }
      return gZ.join("\n")
    }
  },
  13432: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => sZ
    });
    var aZ = QZ(20);

    function sZ() {
      return !aZ.e.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  43195: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => pZ,
      d: () => GZ,
      g: () => sZ
    });
    const aZ = [.25, .5, 1, 2, 4, 8, 16];

    function sZ(ZZ, fZ) {
      const QZ = aZ;
      let sZ = QZ.indexOf(ZZ);
      return -1 === sZ && (sZ = QZ.findIndex((fZ => fZ >= ZZ)), -1 === sZ && (sZ = QZ.length - 1)), "up" === fZ ? QZ[Math.min(sZ + 1, QZ.length - 1)] : QZ[Math.max(sZ - 1, 0)]
    }

    function GZ(ZZ) {
      return ZZ <= aZ[0]
    }

    function pZ(ZZ) {
      return ZZ >= aZ[aZ.length - 1]
    }
  },
  13345: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => yZ,
      i: () => gZ,
      m: () => pZ,
      q: () => rZ,
      u: () => NZ,
      x: () => IZ
    });
    var aZ = QZ(23),
      sZ = QZ(2671);

    function GZ() {
      var ZZ, fZ;
      return null !== (ZZ = null === (fZ = sZ.c.get("_spectatorHud")) || void 0 === fZ ? void 0 : fZ.watchingId) && void 0 !== ZZ ? ZZ : null
    }

    function pZ() {
      return null !== GZ()
    }

    function yZ() {
      var ZZ;
      return null !== (null !== (ZZ = sZ.c.get("_spectatorHud")) && void 0 !== ZZ ? ZZ : null)
    }

    function rZ(ZZ) {
      return function() {
        pZ() || ZZ(...arguments)
      }
    }

    function NZ(ZZ) {
      const fZ = rZ(ZZ),
        QZ = [(0, aZ.p)("yourAttackHit", fZ), (0, aZ.p)("damagedByOtherPlayer", fZ), (0, aZ.p)("localGunHitmarker", ZZ)];
      return () => {
        for (const ZZ of QZ) ZZ()
      }
    }

    function gZ(ZZ, fZ) {
      if (null === ZZ || void 0 === ZZ) return !1;
      const QZ = GZ();
      return null === QZ ? fZ(ZZ) : `${ZZ}` === `${QZ}`
    }

    function IZ(ZZ) {
      let fZ = GZ();
      return sZ.c.subscribe("_spectatorHud", (() => {
        const QZ = GZ();
        QZ !== fZ && (fZ = QZ, ZZ(QZ))
      }))
    }
  },
  42244: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => yZ,
      h: () => pZ
    });
    var aZ = QZ(6711);
    let sZ = null,
      GZ = null;

    function pZ() {
      return GZ ??= QZ.e(305).then((() => QZ(42071))).then((ZZ => {
        let {
          ITEM_SPRITES: fZ,
          ITEM_SPRITES_WITHOUT_FILE: QZ,
          ITEM_FILES_WITHOUT_SPRITE: GZ
        } = ZZ;
        sZ = function(ZZ, fZ, QZ) {
          const sZ = new Set,
            GZ = (0, aZ.z)(fZ);
          let pZ = 0;
          for (const [aZ, yZ] of ZZ.entries()) aZ === GZ[pZ] ? pZ++ : sZ.add(yZ);
          if ("" !== QZ)
            for (const yZ of QZ.split(aZ.t)) sZ.add(yZ);
          return sZ
        }(fZ.split(aZ.t), QZ, GZ)
      }), (ZZ => {
        throw GZ = null, ZZ
      })), GZ
    }

    function yZ(ZZ) {
      var fZ, QZ;
      return null !== (fZ = null === (QZ = sZ) || void 0 === QZ ? void 0 : QZ.has(ZZ)) && void 0 !== fZ && fZ
    }
  },
  8359: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => nZ,
      d: () => zZ
    });
    var aZ = QZ(1732),
      sZ = QZ(23);
    var GZ = QZ(167);
    var pZ = QZ(472);
    var yZ = QZ(4543),
      rZ = QZ(8367),
      NZ = QZ(8389),
      gZ = QZ(8169);
    class IZ {
      constructor(ZZ, fZ, QZ, aZ, sZ, GZ) {
        this.id = ZZ, this.type = fZ, this.parameters = QZ, this.tearDownNotification = aZ, this.onDonePromise = sZ, this.resolveRequest = GZ
      }
    }
    const CZ = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class KZ {
      constructor(ZZ, fZ, QZ, aZ, sZ, GZ) {
        this.id = ZZ, this.type = fZ, this.parameters = QZ, this.resolveRequest = aZ, this.onDonePromise = sZ, this.tearDownNotification = GZ, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const pZ = zZ[fZ];
        if (!pZ) throw console.error(`No QTE implementation registered for type: ${fZ}`), new Error(`No QTE implementation registered for type: ${fZ}`);
        this.implementation = new pZ(QZ, (ZZ => {
          this.isCompleted = !0, this.resolveRequest(ZZ)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = sZ.l.subscribe("QTEMouseState", (ZZ => {
          let {
            isDown: fZ
          } = ZZ;
          this.isCompleted || this.implementation.handleMouseInput(fZ)
        })), this.stopInputActions = (0, NZ.h)((ZZ => {
          this.isCompleted || !CZ.has(ZZ.action) && !(0, NZ.d)(ZZ) || this.implementation.handleMouseInput(ZZ.down)
        })), this.tickSub = sZ.l.subscribe("noaTick", (ZZ => {
          if (this.isCompleted) return;
          const fZ = ZZ / 1e3;
          this.implementation.handleTick(fZ)
        })), this.stopShellTicks = (0, rZ.x)((() => {
          this.isCompleted || this.implementation.handleTick(yZ.u / 1e3)
        }))
      }
      cleanup() {
        var ZZ, fZ;
        this.mouseSub && (sZ.l.unsubscribe(this.mouseSub), this.mouseSub = null), null === (ZZ = this.stopInputActions) || void 0 === ZZ || ZZ.call(this), this.stopInputActions = null, null === (fZ = this.stopShellTicks) || void 0 === fZ || fZ.call(this), this.stopShellTicks = null, this.tickSub && (sZ.l.unsubscribe(this.tickSub), this.tickSub = null)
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
    const vZ = new aZ.d,
      uZ = new Map;
    let qZ = null;
    const zZ = {
      progressBar: class {
        constructor(ZZ, fZ, QZ) {
          var aZ, sZ, GZ, pZ;
          this.resolveRequest = fZ, this.tearDownNotification = QZ, this.progress = 0, this.JQ = void 0, this.cQ = void 0, this.bQ = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const yZ = ZZ;
          this.JQ = null !== (aZ = yZ.JQ) && void 0 !== aZ ? aZ : .075, this.cQ = null !== (sZ = yZ.cQ) && void 0 !== sZ ? sZ : 1, this.progress = null !== (GZ = yZ.nQ) && void 0 !== GZ ? GZ : 30, this.bQ = null !== (pZ = yZ.bQ) && void 0 !== pZ && pZ, this.parameters = yZ
        }
        handleMouseInput(ZZ) {
          ZZ && !this.isCompleted && (this.clickCount++, this.progress += this.cQ, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.JQ, this.bQ && this.progress <= 0) this.complete(!1);
            else if (this.progress <= 0) this.progress = 0;
          else if (this.progress >= 100) return void this.complete(!0)
        }
        complete(ZZ) {
          this.isCompleted = !0, this.resolveRequest(ZZ)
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
        constructor(ZZ, fZ, QZ) {
          var aZ;
          this.resolveRequest = fZ, this.tearDownNotification = QZ, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = ZZ, this.timeWindowMs = null !== (aZ = this.parameters.SQ) && void 0 !== aZ ? aZ : 3e3, this.startTime = Date.now()
        }
        handleMouseInput(ZZ) {
          if (!ZZ || this.isCompleted) return;
          Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
        }
        handleTick() {
          if (this.isCompleted) return;
          Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
        }
        complete(ZZ) {
          this.isCompleted = !0, this.resolveRequest(ZZ)
        }
        getState() {
          const ZZ = Date.now() - this.startTime,
            fZ = Math.max(0, this.timeWindowMs - ZZ);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: fZ,
              SQ: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(ZZ, fZ, QZ) {
          var aZ;
          this.resolveRequest = fZ, this.tearDownNotification = QZ, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const sZ = ZZ;
          this.parameters = {
            ...sZ,
            dQ: GZ.d.clamp(sZ.dQ, .05, 1)
          }, this.progress = null !== (aZ = sZ.nQ) && void 0 !== aZ ? aZ : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        handleMouseInput(ZZ) {
          this.isMouseDown = ZZ
        }
        handleTick(ZZ) {
          this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(ZZ))
        }
        updateMover() {
          this.ticksUntilDirectionChange--, (this.ticksUntilDirectionChange <= 0 || Math.abs(this.moverPosition - this.moverTarget) < .02) && this.pickNewMoverTarget();
          const ZZ = Math.sign(this.moverTarget - this.moverPosition);
          this.moverPosition += ZZ * this.parameters.EQ * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const ZZ = GZ.d.clamp(1 - .7 * this.parameters.tQ, 0, 1.4);
          return Math.floor(60 * ZZ + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.iQ : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = GZ.d.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const ZZ = this.parameters.dQ / 2,
            fZ = ZZ,
            QZ = 1 - ZZ;
          this.catchZonePosition <= fZ ? (this.catchZonePosition = fZ, this.catchZoneVelocity = 0) : this.catchZonePosition >= QZ && (this.catchZonePosition = QZ, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const ZZ = this.parameters.dQ / 2;
          return this.moverPosition >= this.catchZonePosition - ZZ && this.moverPosition <= this.catchZonePosition + ZZ
        }
        updateProgress(ZZ) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.UQ * ZZ : this.progress -= this.parameters.kQ * ZZ, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.bQ && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
        }
        complete(ZZ) {
          this.isCompleted = !0, this.resolveRequest(ZZ)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              catchZonePosition: this.catchZonePosition,
              dQ: this.parameters.dQ,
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
        constructor(ZZ, fZ, QZ) {
          var aZ, sZ, pZ, yZ, rZ;
          this.resolveRequest = fZ, this.tearDownNotification = QZ, this.startTime = void 0, this.speed = void 0, this.DQ = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const NZ = ZZ;
          this.parameters = {
            ...NZ,
            speed: null !== (aZ = NZ.speed) && void 0 !== aZ ? aZ : .5,
            DQ: GZ.d.clamp(NZ.DQ, .05, 1),
            label: null !== (sZ = NZ.label) && void 0 !== sZ ? sZ : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (pZ = NZ.icon) && void 0 !== pZ ? pZ : null,
            scale: null !== (yZ = NZ.scale) && void 0 !== yZ ? yZ : 1,
            rotation: null !== (rZ = NZ.rotation) && void 0 !== rZ ? rZ : 0
          }, this.speed = this.parameters.speed, this.DQ = this.parameters.DQ, this.startTime = Date.now()
        }
        handleMouseInput(ZZ) {
          if (ZZ) {
            this.updateMarkerPosition();
            const ZZ = Math.abs(this.markerPosition - .5) <= this.DQ / 2;
            this.complete(ZZ)
          }
        }
        handleTick() {
          this.isCompleted || this.updateMarkerPosition()
        }
        updateMarkerPosition() {
          const ZZ = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
          this.markerPosition = ZZ <= .5 ? 2 * ZZ : 2 - 2 * ZZ
        }
        complete(ZZ) {
          this.isCompleted = !0, this.resolveRequest(ZZ)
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
        constructor(ZZ, fZ, QZ) {
          this.resolveRequest = fZ, this.tearDownNotification = QZ, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = ZZ, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(ZZ) {
          if (!ZZ || this.isCompleted) return;
          const fZ = this.getOuterCircleProgress();
          if (fZ <= this.parameters.TQ && fZ >= -this.parameters.TQ) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.OQ) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, pZ.I)(this.parameters.RQ) && this.misses > this.parameters.RQ ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.TQ && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.FQ
        }
        complete(ZZ) {
          this.isCompleted = !0, this.resolveRequest(ZZ)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              outerCircleProgress: this.getOuterCircleProgress(),
              successes: this.successes,
              OQ: this.parameters.OQ,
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

    function hZ() {
      (0, gZ.e)(yZ.B.Qte, qZ ? yZ.B.Qte : 0), qZ ? sZ.l.jI("qteStateUpdated", qZ.getState()) : sZ.l.jI("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class oZ {
      constructor(ZZ, fZ) {
        this.resultPromise = ZZ, this.tearDownQTE = fZ
      }
      static create(ZZ, fZ, QZ) {
        const aZ = Promise.race([ZZ, fZ]);
        return new oZ(aZ, QZ)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class nZ {
      static queueQTE(ZZ, fZ, QZ) {
        let aZ, sZ;
        const GZ = new Promise((ZZ => {
            aZ = ZZ
          })),
          pZ = new Promise((ZZ => {
            sZ = () => {
              ZZ("qteTornDown")
            }
          })),
          yZ = Promise.race([GZ, pZ]).then((() => {})),
          rZ = new IZ(ZZ, fZ, QZ, sZ, yZ, aZ);
        return uZ.set(ZZ, rZ), vZ.enqueue(rZ), qZ || this.processNextQTE(), oZ.create(GZ, pZ, sZ)
      }
      static async processNextQTE() {
        if (qZ || vZ.isEmpty()) return void(vZ.isEmpty() && qZ && (qZ = null, hZ()));
        const ZZ = await vZ.dequeue();
        if (!uZ.has(ZZ.id)) return void await this.processNextQTE();
        uZ.delete(ZZ.id);
        const fZ = new KZ(ZZ.id, ZZ.type, ZZ.parameters, ZZ.resolveRequest, ZZ.onDonePromise, ZZ.tearDownNotification);
        qZ = fZ, hZ();
        try {
          await fZ.waitUntilDone()
        } catch (QZ) {
          console.error("Error while waiting for QTE to resolve:", QZ.stack)
        }
        qZ === fZ && (qZ.cleanup(), qZ = null, hZ()), await this.processNextQTE()
      }
      static cancelQTE(ZZ) {
        if (qZ && qZ.id === ZZ) return qZ.tearDown(), qZ = null, hZ(), void this.processNextQTE();
        const fZ = uZ.get(ZZ);
        fZ && (uZ.delete(ZZ), fZ.tearDownNotification())
      }
      static getCurrentState() {
        return qZ ? qZ.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        qZ && (qZ.tearDown(), qZ = null), uZ.forEach(((ZZ, fZ) => {
          this.cancelQTE(fZ)
        })), vZ.emptyQueue(), uZ.clear(), hZ()
      }
    }
  },
  13785: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => GZ
    });
    let aZ = null,
      sZ = null;

    function GZ() {
      return aZ ??= Promise.all([QZ.e(308), QZ.e(1)]).then((() => QZ(45027))).then((ZZ => (sZ = ZZ, ZZ)), (ZZ => {
        throw aZ = null, ZZ
      })), aZ
    }
  },
  13329: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => sZ
    });
    var aZ = QZ(1565);

    function sZ(ZZ, fZ) {
      var QZ, sZ;
      try {
        const QZ = (0, aZ.d)();
        if ("function" === typeof QZ) {
          const aZ = new QZ(ZZ, fZ);
          if (aZ.type === ZZ) return aZ
        }
      } catch {}
      const GZ = document.createEvent("Event");
      return GZ.initEvent(ZZ, null !== (QZ = null === fZ || void 0 === fZ ? void 0 : fZ.bubbles) && void 0 !== QZ && QZ, null !== (sZ = null === fZ || void 0 === fZ ? void 0 : fZ.cancelable) && void 0 !== sZ && sZ), GZ
    }
  },
  44851: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      attachPlayGameSources: () => Hs,
      playGameSources: () => ts
    });
    var aZ = QZ(2637),
      sZ = QZ(43382),
      GZ = QZ(8367),
      pZ = QZ(42445),
      yZ = QZ(44822),
      rZ = QZ(4588),
      NZ = QZ(2671);

    function gZ(ZZ) {
      return (0, rZ.d)(NZ.c.get("_spectatorHud"), ZZ, NZ.c.get(ZZ))
    }
    var IZ = QZ(23),
      CZ = QZ(2683);
    const KZ = (0, CZ.l)((function() {
        var ZZ, fZ, QZ, aZ;
        return {
          health: null !== (ZZ = gZ("_health")) && void 0 !== ZZ ? ZZ : null,
          maxHealth: null !== (fZ = gZ("_totalMaxHealth")) && void 0 !== fZ ? fZ : null,
          shield: null !== (QZ = gZ("_shield")) && void 0 !== QZ ? QZ : null,
          maxShield: null !== (aZ = gZ("maxShield")) && void 0 !== aZ ? aZ : null
        }
      }), [], (0, CZ.i)("_health", "_totalMaxHealth", "_shield", "maxShield", "_spectatorHud")),
      vZ = [{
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

    function uZ(ZZ, fZ) {
      return vZ[(ZZ ? 2 : 0) + (fZ ? 1 : 0)]
    }
    const qZ = (0, CZ.l)((function() {
      var ZZ;
      return null !== (ZZ = gZ("_aura")) && void 0 !== ZZ ? ZZ : null
    }), [], (0, CZ.i)("_aura", "_spectatorHud"));
    const zZ = (0, CZ.c)("chatRemoved");
    class hZ {
      constructor() {
        this.shown = null, this.needed = null, this.neededSince = 0
      }
      update(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const QZ = this.shown;
        return ZZ !== this.needed && (this.needed = ZZ, this.neededSince = fZ, null === ZZ && (this.shown = null)), this.shown !== this.needed && fZ - this.neededSince > 200 && (this.shown = this.needed), this.shown !== QZ
      }
    }

    function oZ(ZZ) {
      return [{
        translationKey: `touchKeys:${ZZ}`
      }]
    }
    const nZ = {
      open: oZ("open"),
      close: oZ("close"),
      milk: oZ("milk"),
      shear: oZ("shear"),
      tame: oZ("tame"),
      feed: oZ("feed"),
      ride: oZ("ride")
    };
    var JZ = QZ(8385),
      cZ = QZ(8383),
      bZ = QZ(44488),
      AZ = QZ(44513),
      WZ = QZ(44857),
      SZ = QZ(44501);
    (0, SZ.n)(JZ.Nc.Chat, (ZZ => {
      if (ZZ.payloadKind !== cZ.Rc.Msgpack) return;
      const fZ = function(ZZ) {
        if (null === ZZ || "object" !== typeof ZZ || !("content" in ZZ)) return null;
        const {
          chatMsgId: fZ,
          worldCodeLineId: QZ,
          content: aZ,
          chatterEId: sZ,
          chatterObjectsToReplay: GZ,
          worldCodeOutput: pZ
        } = ZZ;
        return {
          serverChatMsgId: null !== fZ && void 0 !== fZ ? fZ : void 0,
          worldCodeLineId: null !== QZ && void 0 !== QZ ? QZ : void 0,
          content: aZ,
          chatterEId: void 0 === sZ || null === sZ ? void 0 : String(sZ),
          chatterObjectsToReplay: GZ,
          worldCodeOutput: null !== pZ && void 0 !== pZ ? pZ : void 0
        }
      }((0, bZ.d)(ZZ.payload));
      null !== fZ && IZ.l.jI("chat", fZ, !0)
    })), (0, SZ.n)(JZ.Nc.ChatRemoved, (ZZ => {
      if (ZZ.payloadKind === cZ.Rc.Msgpack) {
        const {
          chatMsgId: fZ
        } = (0, bZ.d)(ZZ.payload);
        IZ.l.jI("chatRemoved", fZ, !0)
      }
    }));
    const LZ = {
      chatReceived: (eZ = function(ZZ) {
        var fZ, QZ, aZ;
        return {
          id: ZZ,
          name: null !== (fZ = WZ.f.getName(ZZ)) && void 0 !== fZ ? fZ : null,
          local: (0, AZ.e)() === ZZ,
          profileEffect: null !== (QZ = null === (aZ = (0, WZ.g)(ZZ)) || void 0 === aZ ? void 0 : aZ.profileEffect) && void 0 !== QZ ? QZ : null
        }
      }, {
        watch: ZZ => (0, IZ.p)("chat", (fZ => {
          let {
            serverChatMsgId: QZ,
            worldCodeLineId: aZ,
            content: sZ,
            chatterEId: GZ,
            chatterObjectsToReplay: pZ,
            worldCodeOutput: yZ
          } = fZ;
          null !== yZ && void 0 !== yZ && yZ.consoleOnly || ZZ({
            serverChatMsgId: null !== QZ && void 0 !== QZ ? QZ : null,
            worldCodeLineId: null !== aZ && void 0 !== aZ ? aZ : null,
            content: sZ,
            author: GZ ? eZ(GZ) : null,
            hiddenFromReplay: !0 === pZ
          })
        }))
      }),
      chatRemoved: zZ
    };
    var eZ;
    const MZ = {
      sendChatMessage(ZZ) {
        var fZ, QZ;
        let {
          hg: aZ,
          channelName: sZ
        } = ZZ;
        return null !== (fZ = null === (QZ = (0, pZ.h)()) || void 0 === QZ ? void 0 : QZ.clientApi.sendChat(aZ, sZ)) && void 0 !== fZ && fZ
      }
    };
    var XZ = QZ(913),
      dZ = QZ(44456),
      EZ = QZ(2586);
    const tZ = [0, 0, 0],
      iZ = {
        codeBlockClickable(ZZ) {
          var fZ;
          const QZ = (0, pZ.h)();
          if (null === QZ || void 0 === QZ || !QZ.isSessionLive) return !1;
          const aZ = QZ.api;
          if (0 !== (dZ.t.playerFlags(aZ.apiView, 0) & dZ.Bd.Crouching)) return !1;
          const sZ = aZ.queries.directorEntity(aZ.localId) >= dZ.sb.BYTES ? aZ.memoryData(aZ.scratch(), dZ.sb.BYTES, 8, "the local player's DirectorEntity") : null;
          if (null === sZ) return !1;
          for (let GZ = 0; GZ < 3; GZ++) tZ[GZ] = dZ.sb.feet(sZ, 0, GZ);
          return tZ[1] += dZ.sb.eyeHeight(sZ, 0),
            function(ZZ, fZ, QZ) {
              return (0, EZ.n)(ZZ, fZ) < QZ
            }(tZ, ZZ, null !== (fZ = NZ.c.get("blockReach")) && void 0 !== fZ ? fZ : XZ.h.hv)
        }
      },
      HZ = {
        clickCodeBlock(ZZ) {
          var fZ;
          null === (fZ = (0, pZ.h)()) || void 0 === fZ || fZ.clickCodeBlock(ZZ)
        }
      };
    var PZ = QZ(44468),
      UZ = QZ(44864),
      kZ = QZ(164);
    const VZ = ["description", "label"];
    var DZ = QZ(8359),
      YZ = QZ(44476),
      OZ = QZ(44466),
      FZ = QZ(44481);

    function TZ(ZZ) {
      if (null === ZZ) return null;
      const fZ = [];
      for (const QZ of ZZ) {
        const ZZ = Object.keys(QZ)[0];
        if ("uf" === ZZ) {
          const {
            str: ZZ,
            style: aZ,
            clickableUrl: sZ
          } = QZ.uf, GZ = Object.keys(ZZ)[0], pZ = ZZ[GZ];
          "string" !== GZ && "styledEntityName" !== GZ && "styledTranslatedText" !== GZ || fZ.push({
            str: pZ,
            style: aZ,
            clickableUrl: sZ
          })
        } else fZ.push(QZ[ZZ])
      }
      return fZ
    }
    const RZ = {
      screenPos(ZZ) {
        var fZ, QZ;
        return null !== (fZ = null === (QZ = (0, pZ.h)()) || void 0 === QZ ? void 0 : QZ.renderFrame.projectWorldPosToScreenPos(ZZ)) && void 0 !== fZ ? fZ : {
          x: 0,
          y: 0
        }
      }
    };
    let mZ = !1;

    function lZ() {
      mZ || (mZ = !0, (0, SZ.n)(JZ.Nc.ProgressBarUpdate, (ZZ => {
        const fZ = (0, FZ.i)(ZZ);
        (0, FZ.d)(fZ) && IZ.l.jI("progressBarUpdate", fZ, !0)
      })), (0, SZ.n)(YZ.t, (ZZ => {
        const fZ = (0, FZ.g)(YZ.t, ZZ);
        fZ && IZ.l.jI("middleScreenBarInitiate", {
          duration: fZ.Qa,
          aa: fZ.aa,
          horizBarRemOffset: fZ.sa
        }, !0)
      })), (0, SZ.n)(JZ.Nc.RemoveMiddleScreenBar, (() => {
        IZ.l.jI("middleScreenBarRemove")
      })), (0, SZ.n)(YZ.ab, (ZZ => {
        const fZ = (0, FZ.g)(YZ.ab, ZZ);
        if (fZ) {
          var QZ;
          const ZZ = fZ.za ? null === (QZ = (0, pZ.h)()) || void 0 === QZ ? void 0 : QZ.renderFrame.projectDirectionToScreenPos(fZ.za) : void 0;
          IZ.l.jI("sendHitmarker", {
            qa: fZ.qa,
            screenPos: ZZ
          }, !0)
        }
      })), (0, SZ.n)(YZ.fb, (ZZ => {
        const fZ = (0, FZ.g)(YZ.fb, ZZ);
        if (fZ) {
          const {
            id: ZZ,
            position: QZ,
            style: aZ,
            vf: sZ,
            hf: GZ
          } = fZ;
          IZ.l.jI("setDirectionArrow", {
            id: ZZ,
            position: QZ,
            style: aZ,
            text: TZ(sZ),
            hf: GZ
          }, !0)
        }
      })), (0, SZ.n)(YZ.c, (ZZ => {
        const fZ = (0, FZ.g)(YZ.c, ZZ);
        fZ && IZ.l.jI("clearDirectionArrow", {
          id: fZ.id
        }, !0)
      })), (0, SZ.n)(YZ.m, (ZZ => {
        const fZ = (0, FZ.g)(YZ.m, ZZ);
        fZ && IZ.l.jI("flyingMiddleMessage", {
          content: TZ(fZ.mQ),
          lQ: fZ.lQ,
          xQ: fZ.xQ
        }, !0)
      })), (0, SZ.n)(JZ.Nc.WorldVariation, (ZZ => {
        const fZ = (0, FZ.i)(ZZ);
        if ("string" === typeof fZ) {
          const ZZ = fZ === kZ.f ? null : {
            message: `Currently loaded as variation: ${fZ}`,
            type: "Warning"
          };
          IZ.l.jI("showPermanentBottomMessage", ZZ, !0)
        }
      })), (0, SZ.n)(YZ.F, (ZZ => {
        const fZ = (0, FZ.g)(YZ.F, ZZ);
        fZ && function(ZZ, fZ) {
          const {
            type: QZ,
            params: aZ
          } = function(ZZ) {
            const fZ = ZZ.type;
            return {
              type: fZ,
              params: ZZ[fZ]
            }
          }(fZ), sZ = {
            ...aZ
          };
          for (const GZ of VZ) sZ[GZ] && (sZ[GZ] = TZ(sZ[GZ]));
          DZ.b.queueQTE(ZZ, QZ, sZ).getResult().then((fZ => {
            var QZ;
            "boolean" === typeof fZ && (null === (QZ = (0, pZ.h)()) || void 0 === QZ || QZ.send(OZ.b.QteResponse, {
              qteId: ZZ,
              qteResponse: fZ
            }))
          }))
        }(fZ.id, fZ.qQ)
      })), (0, SZ.n)(YZ.T, (ZZ => {
        const fZ = (0, FZ.g)(YZ.T, ZZ);
        "number" === typeof fZ && DZ.b.cancelQTE(fZ)
      })), (0, SZ.g)((() => {
        DZ.b.reset()
      })), (0, SZ.k)((() => {
        DZ.b.reset()
      })), (0, SZ.n)(JZ.Nc.EditItemCraftingRecipes, (ZZ => {
        const fZ = (0, FZ.i)(ZZ);
        (0, FZ.d)(fZ) && IZ.l.jI("craftingRecipesEdited", {
          itemName: fZ.craftingRecipeItemName,
          recipesForItem: fZ.recipesForItem
        })
      })), (0, SZ.n)(YZ.S, (ZZ => {
        const fZ = (0, FZ.g)(YZ.S, ZZ);
        fZ && IZ.l.jI("craftingRecipesEdited", {
          itemName: fZ.Ep,
          recipesForItem: []
        })
      })))
    }
    var xZ = QZ(20);
    const wZ = [{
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

    function jZ(ZZ) {
      return dZ.t.playerFlags(ZZ.api.apiView, 0)
    }
    const BZ = {
        freeCamera: (0, AZ.d)((ZZ => () => {
          const fZ = ZZ.isSessionLive && 0 !== (jZ(ZZ) & dZ.Bd.FreeCamMoves),
            QZ = ZZ.freeCameraAllowed() && null === xZ.e.get("scriptedCameraFacing");
          return wZ[(QZ ? 2 : 0) + (fZ ? 1 : 0)]
        }), wZ[0], (ZZ => (0, GZ.t)(ZZ)))
      },
      Zf = {
        setFreeCameraMovesFly: ZZ => {
          var fZ;
          null === (fZ = (0, pZ.h)()) || void 0 === fZ || fZ.setFreeCameraMovesFly(ZZ)
        }
      },
      ff = {
        freeCameraPos: () => {
          const ZZ = (0, pZ.h)();
          return null !== ZZ && void 0 !== ZZ && ZZ.isSessionLive && ZZ.renderFrame.hasView && 0 !== (jZ(ZZ) & dZ.Bd.FreeCam) ? ZZ.renderFrame.cameraPosition : null
        }
      };
    var Qf = QZ(2611);
    let af = !1,
      sf = !1;

    function Gf() {
      const ZZ = (0, pZ.h)();
      if (null === ZZ || void 0 === ZZ || !ZZ.isSessionLive) return void(af = !1);
      const fZ = 0 !== (dZ.t.playerFlags(ZZ.api.apiView, 0) & dZ.Bd.FreeCam);
      fZ !== af && (af = fZ, function(ZZ) {
        var fZ, QZ;
        const aZ = (0, Qf.l)(null !== (fZ = null === (QZ = Qf.s.toggleFreeCam) || void 0 === QZ ? void 0 : QZ[0]) && void 0 !== fZ ? fZ : null);
        IZ.l.jI("showBottomMessage", {
          message: `Free Camera ${ZZ?"Enabled":"Disabled"}${aZ?` - Press ${aZ} to toggle`:""}`,
          timeoutLength: 2e3,
          type: "Warning"
        })
      }(fZ))
    }
    var pf = QZ(167),
      yf = QZ(10260);
    var rf = QZ(44878),
      Nf = QZ(44504);
    const gf = {
      interactPrompt: null,
      blockText: null,
      neededTool: null
    };
    let If = "off";

    function Cf(ZZ) {
      var fZ;
      return null === ZZ ? null : {
        label: null !== (fZ = (0, rf.e)(ZZ, "interactionPrompt")) && void 0 !== fZ ? fZ : null
      }
    }
    const Kf = new Map([
      [dZ.nc.Open, {
        label: nZ.open
      }],
      [dZ.nc.Close, {
        label: nZ.close
      }],
      [dZ.nc.Milk, {
        label: nZ.milk
      }],
      [dZ.nc.Shear, {
        label: nZ.shear
      }],
      [dZ.nc.Tame, {
        label: nZ.tame
      }],
      [dZ.nc.Feed, {
        label: nZ.feed
      }],
      [dZ.nc.Ride, {
        label: nZ.ride
      }]
    ]);
    class vf {
      constructor() {
        this.target = gf, this.ZI = dZ.Xc, this.optionName = null, this.pickaxe = new hZ
      }
      read(ZZ) {
        var fZ;
        const QZ = dZ.t.targetBlockId(ZZ.api.apiView, 0);
        QZ !== this.ZI && (this.ZI = QZ, this.optionName = QZ === dZ.Xc ? null : `${ZZ.tables.getMetaInfo(QZ).rootName}CrosshairText`);
        const aZ = null === this.optionName ? null : null !== (fZ = ZZ.tables.getClientOption(this.optionName)) && void 0 !== fZ ? fZ : null;
        this.pickaxe.update(function(ZZ, fZ) {
          var QZ, aZ, sZ;
          if (0 === (dZ.t.playerFlags(ZZ.api.apiView, 0) & dZ.Bd.Breaking) || fZ === dZ.Xc || 0 === fZ) return null;
          const {
            tables: GZ
          } = ZZ;
          if (!0 === GZ.getClientOption("creative")) return null;
          const pZ = GZ.nameOfId(fZ),
            yZ = null === (QZ = ZZ.items.held()) || void 0 === QZ ? void 0 : QZ.name,
            rZ = null !== (aZ = GZ.getItemStat(pZ, "harvestLevel")) && void 0 !== aZ ? aZ : 0;
          return (0, pf.uc)({
            blockHarvestType: GZ.getDefaultItemStat(pZ, "harvestType"),
            blockHarvestLevel: GZ.getDefaultItemStat(pZ, "harvestLevel"),
            harvestLevel: rZ,
            heldToolType: void 0 === yZ ? void 0 : GZ.getDefaultItemStat(yZ, "harvests"),
            heldToolLevel: void 0 === yZ ? void 0 : GZ.getDefaultItemStat(yZ, "level")
          }) && null !== (sZ = yf.h[rZ]) && void 0 !== sZ ? sZ : null
        }(ZZ, QZ)), ZZ.watchPromptPick(If);
        const sZ = "touch" === If ? function(ZZ) {
          var fZ;
          const QZ = ZZ.interactLabel;
          return QZ === dZ.nc.Entity ? Cf(ZZ.promptEntity) : QZ === dZ.nc.TameWith ? {
            label: (aZ = ZZ.tables.nameOfId(ZZ.interactIcon), [{
              translationKey: "touchKeys:tameWith"
            }, " ", {
              icon: aZ
            }])
          } : null !== (fZ = Kf.get(QZ)) && void 0 !== fZ ? fZ : null;
          var aZ
        }(ZZ) : Cf(ZZ.promptEntity);
        return this.target = (0, CZ.o)(this.target, {
          interactPrompt: sZ,
          blockText: aZ,
          neededTool: this.pickaxe.shown
        }), this.target
      }
    }
    let uf = null;
    const qf = {
        current: () => {
          var ZZ, fZ;
          return null !== (ZZ = null === (fZ = uf) || void 0 === fZ ? void 0 : fZ.target) && void 0 !== ZZ ? ZZ : gf
        },
        watch: ZZ => {
          let fZ = null;
          const QZ = (0, AZ.g)((QZ => {
            const aZ = new vf;
            fZ = aZ, uf = aZ;
            let sZ = aZ.read(QZ);
            ZZ(sZ);
            const pZ = (0, GZ.x)((() => {
              const fZ = aZ.read(QZ);
              fZ !== sZ && (sZ = fZ, ZZ(fZ))
            }));
            return () => {
              pZ(), QZ.watchPromptPick("off")
            }
          }));
          return () => {
            QZ(), uf === fZ && (uf = null)
          }
        }
      },
      zf = new class {
        constructor() {
          let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          this.shown = 0, this.lastReadAt = 0, this.breakingSince = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY, this.settleMs = void 0, this.settleMs = ZZ
        }
        read(ZZ, fZ, QZ) {
          const aZ = Math.max(this.lastReadAt, this.lastBreakingAt + 200),
            sZ = Math.max(0, this.shown - Math.max(0, ZZ - aZ) / 1500);
          if (fZ) {
            ZZ - this.lastBreakingAt > 200 && (this.breakingSince = ZZ), this.lastBreakingAt = ZZ;
            const fZ = Math.min(1, Math.max(0, QZ));
            this.shown = ZZ - this.breakingSince < this.settleMs ? Math.min(sZ, fZ) : fZ
          } else this.shown = sZ;
          return this.lastReadAt = ZZ, this.shown
        }
        reset() {
          this.shown = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY
        }
      }(100);
    const hf = {
        health: KZ,
        aura: qZ,
        hotbar: Nf.c.states.hotbar,
        heldItemAim: Nf.c.states.heldItemAim,
        crouching: (0, AZ.d)((ZZ => function(ZZ) {
          const fZ = () => 0 !== (dZ.t.playerFlags(ZZ.apiView, 0) & dZ.Bd.Crouching);
          return {
            current: fZ,
            watch(ZZ) {
              let QZ = fZ();
              return (0, GZ.t)((() => {
                const aZ = fZ();
                aZ !== QZ && (QZ = aZ, ZZ(aZ))
              }))
            }
          }
        }(ZZ.api).current), !1, (ZZ => (0, GZ.t)(ZZ))),
        flight: (0, AZ.d)((ZZ => () => function(ZZ) {
          const fZ = dZ.t.playerFlags(ZZ.apiView, 0);
          return uZ(0 !== (fZ & dZ.Bd.CanFly), 0 !== (fZ & dZ.Bd.Flying))
        }(ZZ.api)), uZ(!1, !1), (ZZ => (0, GZ.t)(ZZ))),
        gliderBoostFuel: (0, AZ.d)((ZZ => () => dZ.t.gliderBoostFuel(ZZ.api.apiView, 0)), 0, (ZZ => (0, GZ.t)(ZZ))),
        crosshairTarget: qf
      },
      of = {
        hotbarSlotRequested: Nf.c.events.hotbarSlotRequested,
        hotbarScrolled: Nf.c.events.hotbarScrolled,
        numberKeyPressed: Nf.c.events.numberKeyPressed,
        shotDamageToShow: (nf = ZZ => !0 === (0, rf.e)(ZZ, "showDamageAmounts"), {
          watch: ZZ => (0, IZ.p)("shotPlayer", (fZ => {
            let {
              playerId: QZ,
              damage: aZ,
              wasCrit: sZ,
              distance: GZ
            } = fZ;
            nf(QZ) && ZZ({
              damage: aZ,
              wasCrit: sZ,
              distance: GZ
            })
          }))
        })
      };
    var nf;
    const Jf = {
        selectHotbarSlot: Nf.c.commands.selectHotbarSlot,
        setCrosshairInteractPrompt: ZZ => {
          If = ZZ
        }
      },
      bf = {
        momentumFrac: function() {
          var ZZ, fZ, QZ;
          const aZ = (0, pZ.h)(),
            sZ = null === aZ || void 0 === aZ || null === (ZZ = aZ.items.held()) || void 0 === ZZ || null === (fZ = ZZ.attributes) || void 0 === fZ || null === (QZ = fZ.customAttributes) || void 0 === QZ ? void 0 : QZ.enchantments;
          if (null === aZ || null === sZ || void 0 === sZ || !sZ.Momentum) return zf.reset(), 0;
          const GZ = aZ.api.apiView,
            yZ = 0 !== (dZ.t.playerFlags(GZ, 0) & dZ.Bd.Breaking);
          return zf.read(performance.now(), yZ, dZ.t.momentumFrac(GZ, 0))
        }
      };
    var Af = QZ(44460);
    const Wf = {
      lobbyManage(ZZ) {
        var fZ;
        null === (fZ = (0, pZ.h)()) || void 0 === fZ || fZ.send(OZ.b.LobbyManage, ZZ)
      }
    };
    var Sf = QZ(764),
      Lf = QZ(42760),
      ef = QZ(13432),
      Mf = QZ(2126),
      Xf = QZ(4543),
      df = QZ(8389);
    let Ef = !1;

    function tf(ZZ) {
      Ef = ZZ
    }

    function Hf() {
      "inGame" !== xZ.e.get("gameState") || (0, Mf.o)() || IZ.l.jI("ctrlCrouchWithoutFullscreen")
    }
    let Pf = !1;
    const Uf = {
        OpenEmoteWheel: () => {
          tf(!0), Pf = !0, queueMicrotask((() => {
            Pf && (Pf = !1, IZ.l.jI("requestEmoteWheelHoldOpen"))
          }))
        },
        ToggleFullCoordinateOverlay: () => {
          IZ.l.jI("toggleFullCoordinateOverlay")
        },
        KeyYPressed: () => {
          (0, Lf.d)() || IZ.l.jI("YKeyPressed")
        },
        KeyXPressed: () => {
          (0, Lf.d)() || IZ.l.jI("XKeyPressed")
        },
        CtrlCrouch: Hf,
        "primary-fire": () => {
          IZ.l.jI("mouseState", {
            UI: Sf.e.DownFirePrimary,
            isDown: !0
          })
        },
        "alt-fire": () => {
          IZ.l.jI("mouseState", {
            UI: Sf.e.DownFireSecondary,
            isDown: !0
          })
        },
        TouchHold: () => {
          IZ.l.jI("mouseState", {
            UI: Sf.e.TouchDownLong,
            isDown: !0
          })
        }
      },
      kf = {
        OpenEmoteWheel: () => {
          tf(!1), Pf ? (Pf = !1, (0, ef.e)() || IZ.l.jI("requestEmoteWheelHoldOpen")) : IZ.l.jI("requestEmoteWheelHoldRelease")
        },
        CtrlCrouch: Hf,
        "primary-fire": () => {
          IZ.l.jI("mouseState", {
            UI: Sf.e.UpFirePrimary,
            isDown: !1
          })
        },
        "alt-fire": () => {
          IZ.l.jI("mouseState", {
            UI: Sf.e.UpFireSecondary,
            isDown: !1
          })
        },
        TouchDig: () => {
          IZ.l.jI("mouseState", {
            UI: Sf.e.UpFirePrimary,
            isDown: !1
          })
        }
      };
    let Vf = !1;

    function Df() {
      Vf || (Vf = !0, (0, df.h)((ZZ => {
        if ((0, sZ.c)()) return;
        const fZ = (0, df.d)(ZZ) ? "primary-fire" : ZZ.action;
        var QZ;
        if (ZZ.down) {
          if (0 === (ZZ.flags & Xf.e.Synthetic)) {
            var aZ;
            null === (aZ = Uf[fZ]) || void 0 === aZ || aZ.call(Uf)
          }
        } else null === (QZ = kf[fZ]) || void 0 === QZ || QZ.call(kf)
      })))
    }
    var Yf = QZ(481),
      Of = QZ(1364),
      Ff = QZ(116),
      Tf = QZ(4618),
      Rf = QZ(34),
      mf = QZ(44646),
      lf = QZ(44882),
      xf = QZ(1756),
      wf = QZ(4565);
    let jf = !1;
    const Bf = {
      sendCodeCollab(ZZ) {
        var fZ;
        null === (fZ = (0, pZ.h)()) || void 0 === fZ || fZ.send(OZ.b.CodeCollab, (0, OZ.n)(ZZ), (0, wf.h)(ZZ))
      }
    };
    var ZQ = QZ(4636),
      fQ = QZ(13329);
    let QQ = null,
      aQ = !1,
      sQ = null;

    function GQ() {
      return "inGame" === xZ.e.get("gameState") && !(0, Lf.d)()
    }
    const pQ = {
        OpenInventory: ZZ => {
          (0, Mf.C)(ZZ, "inventory", (0, Af.k)())
        },
        OpenShop: ZZ => {
          QQ && GQ() && (0, Mf.H)(ZZ, Yf.s.SHOP, !QQ.shopIsEmpty(NZ.c.get("shopInfo")))
        },
        OpenLobbyLeaderboard: ZZ => {
          var fZ, QZ;
          GQ() && (0, Mf.K)(ZZ, (0, ZQ.b)({
            lobbyLeaderboardInfo: NZ.c.get("lobbyLeaderboardInfo"),
            lobbyManage: NZ.c.get("lobbyManage")
          }), null !== (fZ = null === (QZ = QQ) || void 0 === QZ ? void 0 : QZ.getClientGameLeaderboardKey()) && void 0 !== fZ ? fZ : null)
        },
        OpenTasksAndLeaderboard: ZZ => {
          var fZ;
          const QZ = null === (fZ = QQ) || void 0 === fZ ? void 0 : fZ.getClientGameMapKey();
          QZ ? (0, Mf.N)(ZZ, !0, QZ) : (0, Mf.C)(ZZ, "retentionFeatures", !(!NZ.c.get("_tasks") && !NZ.c.get("_availableLeaderboards")))
        },
        OpenInviteLink: Tf.d,
        OpenCodeEditor: ZZ => {
          GQ() && function(ZZ) {
            const fZ = (0, pZ.h)(),
              QZ = null !== fZ && void 0 !== fZ && fZ.isSessionLive ? fZ.api : null,
              aZ = QZ ? QZ.eW(QZ.localId) : null;
            (0, Mf.Q)(ZZ, null !== aZ && (0, wf.d)((0, xf.e)()), (() => {
              (0, wf.r)(aZ, "key")
            }))
          }(ZZ)
        },
        HideUi: () => {
          IZ.l.jI("showUi", !1)
        }
      },
      yQ = {
        HideUi: () => {
          IZ.l.jI("showUi", !0)
        }
      };

    function rQ() {
      aQ || (aQ = !0, QZ.e(230).then((() => QZ(65924))).then((ZZ => {
        QQ = ZZ
      }), (ZZ => {
        console.error("[bloxd-wasm-client] the menu keys' checks did not load", ZZ)
      })), (0, mf.L)((ZZ => {
        ZZ || !(0, mf.l)() || (0, Ff.isMobile)() || !Rf.j.getItem("disableFullscreen") || (0, Mf.o)() || (Of.f.openEscMenu(), (0, lf.i)())
      })), (0, df.h)((ZZ => {
        let {
          action: fZ,
          down: QZ,
          press: aZ
        } = ZZ;
        var GZ, pZ;
        (0, sZ.c)() || (QZ ? null === (GZ = pQ[fZ]) || void 0 === GZ || GZ.call(pQ, function(ZZ) {
          var fZ;
          if (0 === ZZ || (null === (fZ = sQ) || void 0 === fZ ? void 0 : fZ.press) !== ZZ) {
            const fZ = {
              press: ZZ,
              event: (0, fQ.e)("inputAction")
            };
            sQ = fZ, queueMicrotask((() => {
              sQ === fZ && (sQ = null)
            }))
          }
          return sQ.event
        }(aZ)) : null === (pZ = yQ[fZ]) || void 0 === pZ || pZ.call(yQ))
      })))
    }

    function NQ(ZZ) {
      let {
        taskId: fZ,
        progress: QZ
      } = ZZ;
      const aZ = NZ.c.get("_tasks");
      null !== aZ && void 0 !== aZ && aZ[fZ] && NZ.c.apply({
        _tasks: {
          ...aZ,
          [fZ]: {
            ...aZ[fZ],
            progress: QZ
          }
        }
      })
    }
    IZ.l.subscribe("clientTaskProgress", (ZZ => {
      NQ(ZZ)
    }));
    var gQ = QZ(746),
      IQ = QZ(137),
      CQ = QZ(1743),
      KQ = QZ(1970),
      vQ = QZ(42741);
    var uQ = QZ(1782),
      qQ = QZ(1571);
    const zQ = new Map;

    function hQ() {
      IZ.l.jI("clearUiRequests");
      for (const ZZ of zQ.values()) ZZ.tearDownNotification();
      zQ.clear()
    }
    const oQ = {
      completeTask(ZZ) {
        var fZ;
        null === (fZ = (0, pZ.h)()) || void 0 === fZ || fZ.send(OZ.b.CompleteTask, (0, OZ.r)(ZZ))
      },
      setServerCookie(ZZ) {
        var fZ;
        let {
          key: QZ,
          value: aZ
        } = ZZ;
        null === (fZ = (0, pZ.h)()) || void 0 === fZ || fZ.send(OZ.b.GeneralCookieSet, (0, OZ.C)({
          YI: QZ,
          OI: aZ
        }))
      },
      achievementRequest(ZZ) {
        var fZ;
        null === (fZ = (0, pZ.h)()) || void 0 === fZ || fZ.send(OZ.b.AchievementRequest, (0, OZ.c)(JSON.stringify(ZZ)))
      },
      answerUiRequest(ZZ) {
        var fZ;
        let {
          id: QZ,
          accepted: aZ
        } = ZZ;
        null === (fZ = (0, pZ.h)()) || void 0 === fZ || fZ.send(OZ.b.UiRequestResp, (0, OZ.X)({
          fI: QZ,
          QI: aZ,
          aI: 5
        }))
      },
      chooseRewardedAd(ZZ) {
        var fZ;
        let {
          id: QZ,
          accepted: aZ
        } = ZZ;
        null === (fZ = (0, pZ.h)()) || void 0 === fZ || fZ.send(OZ.b.UiRequestResponded, (0, OZ.V)({
          id: QZ,
          accepted: aZ
        }))
      },
      answerCreatorPurchase(ZZ) {
        var fZ;
        null === (fZ = (0, pZ.h)()) || void 0 === fZ || fZ.send(OZ.b.CreatorPurchaseAnswer, (0, OZ.t)(ZZ))
      },
      requestLeaderboard(ZZ) {
        var fZ;
        let {
          category: QZ,
          timeframe: aZ,
          seeTop: sZ
        } = ZZ;
        null === (fZ = (0, pZ.h)()) || void 0 === fZ || fZ.send(OZ.b.LeaderboardRequest, {
          category: QZ,
          timeframe: aZ,
          seeTop: sZ
        })
      }
    };
    let nQ = !1;

    function JQ() {
      nQ || (nQ = !0, (0, SZ.n)(YZ.g, (ZZ => {
        const fZ = (0, FZ.g)(YZ.g, ZZ);
        "string" === typeof fZ && Promise.resolve().then((() => QZ(5071))).then((ZZ => {
          let {
            onCosmeticPackGranted: QZ
          } = ZZ;
          QZ(fZ)
        }))
      })), (0, SZ.n)(YZ.eb, (ZZ => {
        const fZ = (0, FZ.g)(YZ.eb, ZZ);
        "number" === typeof fZ && IZ.l.jI("serverUpdating", Date.now() + fZ, !0)
      })), (0, SZ.n)(YZ.D, (ZZ => {
        const fZ = (0, FZ.g)(YZ.D, ZZ);
        if ((0, FZ.d)(fZ)) {
          const {
            HG: ZZ,
            PG: QZ
          } = fZ;
          ! function(ZZ) {
            let {
              HG: fZ,
              PG: QZ
            } = ZZ;
            const aZ = null !== fZ && void 0 !== fZ ? fZ : (0, xf.e)().gameNameWithVariation;
            (0, gQ.C)(aZ) && ((0, vQ.m)(), (0, CQ.db)((() => {
              console.log("Received matchmaking order from game server to game", fZ), (0, xZ.m)("inGameReplay"), (0, KQ.navigatePreserveSearch)((0, IQ.d)(aZ, null !== QZ && void 0 !== QZ ? QZ : void 0))
            }), "video_start"))
          }({
            HG: "string" === typeof ZZ ? ZZ : null,
            PG: "string" === typeof QZ ? QZ : null
          })
        }
      })), (0, SZ.n)(JZ.Nc.NewUiRequest, (ZZ => {
        const fZ = (0, FZ.i)(ZZ);
        (0, FZ.d)(fZ) && "number" === typeof fZ.id && (0, FZ.d)(fZ.clientParameters) && function(ZZ, fZ) {
          IZ.l.jI("newUiRequest", {
            id: ZZ,
            clientParameters: fZ
          }, !0)
        }(fZ.id, fZ.clientParameters)
      })), (0, SZ.n)(YZ.X, (ZZ => {
        const fZ = (0, FZ.g)(YZ.X, ZZ);
        "number" === typeof fZ && function(ZZ) {
          IZ.l.jI("removeUiRequest", ZZ, !0);
          const fZ = zQ.get(ZZ);
          fZ && (fZ.tearDownNotification(), zQ.delete(ZZ))
        }(fZ)
      })), (0, SZ.k)(hQ), (0, SZ.n)(JZ.Nc.UiRequestPopup, (ZZ => {
        const fZ = (0, FZ.i)(ZZ);
        if ((0, FZ.d)(fZ) && "number" === typeof fZ.id && ("string" === typeof fZ.text || (0, FZ.d)(fZ.text) && "string" === typeof fZ.text.translationKey)) {
          const ZZ = fZ.id;
          ! function(ZZ, fZ, QZ, sZ) {
            const GZ = "string" === typeof fZ ? {
                translationKey: fZ
              } : fZ,
              pZ = uQ.NotificationProvider.showPromptPopup({
                title: GZ.translationKey,
                textOpts: {
                  title: (0, qQ.k)(GZ.params, aZ.gameBridge.latest("hiddenPlayerNames"))
                },
                confirmText: "general:yes",
                cancelText: "general:no",
                tone: QZ ? "destructive" : "default",
                unlockPointerKey: "uiRequestPopup"
              });
            zQ.set(ZZ, pZ), pZ.getResult().then((fZ => {
              zQ.delete(ZZ), "notificationTornDown" !== fZ && sZ(fZ)
            }))
          }(ZZ, fZ.text, !0 === fZ.destructive, (fZ => {
            oQ.answerUiRequest({
              id: ZZ,
              accepted: fZ
            })
          }))
        }
      })), (0, SZ.n)(JZ.Nc.TopRightHelper, (ZZ => {
        const fZ = (0, FZ.i)(ZZ);
        void 0 !== fZ && IZ.l.jI("TopRightHelper", fZ, !0)
      })), (0, SZ.n)(JZ.Nc.TaskProgress, (ZZ => {
        const fZ = (0, FZ.i)(ZZ);
        (0, FZ.d)(fZ) && "string" === typeof fZ.taskId && "number" === typeof fZ.progress && NQ({
          taskId: fZ.taskId,
          progress: fZ.progress
        })
      })))
    }
    const cQ = XZ.h.uv / 2,
      bQ = [cQ, -cQ, -cQ, -cQ, cQ, cQ, -cQ, cQ],
      AQ = [0, 0, 0];

    function WQ(ZZ, fZ, QZ) {
      for (let aZ = 0; aZ < ZZ.length; aZ += 2)
        if (ZZ[aZ] === fZ && ZZ[aZ + 1] === QZ) return !0;
      return !1
    }
    const SQ = {
      blocksStandingOn: function() {
        const ZZ = (0, pZ.h)();
        if (null === ZZ) return [];
        const {
          api: fZ,
          chunks: QZ,
          tables: aZ
        } = ZZ;
        if (!fZ.readPosition(fZ.localId, AQ)) return [];
        const [sZ, GZ, yZ] = AQ, rZ = Math.ceil(GZ) - 1, NZ = [], gZ = [];
        for (let pZ = 0; pZ < bQ.length; pZ += 2) {
          const ZZ = sZ + bQ[pZ],
            fZ = yZ + bQ[pZ + 1];
          if (Number.isInteger(ZZ) || Number.isInteger(fZ)) continue;
          const GZ = Math.floor(ZZ),
            IZ = Math.floor(fZ);
          if (WQ(gZ, GZ, IZ)) continue;
          const CZ = QZ.ZI(GZ, rZ, IZ);
          aZ.isSolidBlockId(CZ) && (gZ.push(GZ, IZ), NZ.push(aZ.nameOfId(CZ)))
        }
        return NZ
      },
      dropAhead: function() {
        const ZZ = (0, pZ.h)();
        return null !== ZZ && 0 !== (dZ.t.playerFlags(ZZ.api.apiView, 0) & dZ.Bd.DropAhead)
      }
    };
    var LQ = QZ(43195),
      eQ = QZ(44601),
      MQ = QZ(10698),
      XQ = QZ(44516);
    const dQ = new Set(["replayLoad", "replaySave", "replaySaveAs", "replayTimelineZoomIn", "replayTimelineZoomOut"]),
      EQ = new Set(["replaySkipBack", "replaySkipForward", "replaySpeedUp", "replaySpeedDown", "replayRecordKeyframe"]);

    function tQ() {
      const ZZ = new Set;
      return {
        add: fZ => (ZZ.add(fZ), () => {
          ZZ.delete(fZ)
        }),
        fire() {
          for (const fZ of ZZ) fZ()
        }
      }
    }
    const iQ = Object.freeze([]);

    function HQ(ZZ, fZ) {
      let QZ, {
        rereads: aZ,
        followLocalId: sZ
      } = fZ;
      const pZ = () => (QZ = (0, CZ.o)(QZ, ZZ()), QZ);
      return {
        current: pZ,
        watch(ZZ) {
          const fZ = (0, WZ.b)((fZ => {
            aZ(fZ) && ZZ(pZ())
          }));
          if (!sZ) return fZ;
          let QZ = (0, AZ.e)();
          const yZ = (0, GZ.x)((() => {
            const fZ = (0, AZ.e)();
            fZ !== QZ && (QZ = fZ, ZZ(pZ()))
          }));
          return () => {
            fZ(), yZ()
          }
        }
      }
    }
    const PQ = {
        players: HQ((function() {
          const ZZ = WZ.f.ids(),
            fZ = {};
          for (const GZ of ZZ) {
            var QZ, aZ, sZ;
            fZ[GZ] = {
              name: null !== (QZ = WZ.f.getName(GZ)) && void 0 !== QZ ? QZ : null,
              ranks: null !== (aZ = WZ.f.getSetting(GZ, "ranks")) && void 0 !== aZ ? aZ : iQ,
              cosmetics: null !== (sZ = (0, WZ.g)(GZ)) && void 0 !== sZ ? sZ : null
            }
          }
          return {
            ids: ZZ,
            byId: fZ,
            localId: (0, AZ.e)()
          }
        }), {
          rereads: ZZ => "roster" !== ZZ.kind || ZZ.members || ZZ.settings.has("ranks"),
          followLocalId: !0
        }),
        lobbyLeaderboardRows: HQ((function() {
          const ZZ = {};
          for (const sZ of WZ.f.ids()) {
            var fZ, QZ, aZ;
            ZZ[sZ] = {
              colour: null !== (fZ = WZ.f.getSetting(sZ, "colorInLobbyLeaderboard")) && void 0 !== fZ ? fZ : null,
              values: null !== (QZ = WZ.f.getSetting(sZ, "lobbyLeaderboardValues")) && void 0 !== QZ ? QZ : null,
              tags: null !== (aZ = WZ.f.getSetting(sZ, "lobbyLeaderboardTags")) && void 0 !== aZ ? aZ : null
            }
          }
          return ZZ
        }), {
          rereads: function(ZZ) {
            if ("roster" !== ZZ.kind) return "reset" === ZZ.kind;
            const {
              members: fZ,
              settings: QZ
            } = ZZ;
            return fZ || QZ.has("colorInLobbyLeaderboard") || QZ.has("lobbyLeaderboardValues") || QZ.has("lobbyLeaderboardTags")
          },
          followLocalId: !1
        })
      },
      UQ = {
        cosmeticsUpdated: {
          watch: ZZ => (0, WZ.b)((fZ => {
            if ("cosmetics" !== fZ.kind) return;
            const QZ = (0, AZ.e)();
            ZZ(fZ.updates.map((ZZ => {
              let {
                nZ: fZ,
                JZ: aZ,
                cZ: sZ
              } = ZZ;
              return {
                local: fZ === QZ,
                JZ: aZ,
                cZ: sZ
              }
            })))
          }))
        }
      };
    var kQ = QZ(6186),
      VQ = QZ(2333),
      DQ = QZ(1230),
      YQ = QZ(44724);
    let OQ = !1,
      FQ = null;
    var TQ = QZ(39848),
      RQ = QZ(43037);
    const mQ = {
      setShopOpen(ZZ) {
        var fZ;
        null === (fZ = (0, pZ.h)()) || void 0 === fZ || fZ.send(OZ.b.ShopMenuChanged, (0, OZ.R)(ZZ))
      },
      buyShopItem(ZZ) {
        var fZ;
        let {
          categoryKey: QZ,
          itemKey: aZ,
          userInput: sZ
        } = ZZ;
        null === (fZ = (0, pZ.h)()) || void 0 === fZ || fZ.send(OZ.b.ItemBought, {
          categoryKey: QZ,
          itemKey: aZ,
          shopVersion: NZ.c.get("_shopVersion"),
          userInput: sZ
        })
      },
      saveBedwarsQuickBuy(ZZ) {
        var fZ;
        let {
          pins: QZ
        } = ZZ;
        null === (fZ = (0, pZ.h)()) || void 0 === fZ || fZ.clientApi.sendMessageToServer(TQ.d, {
          bedwarsQuickBuyPins: QZ
        })
      },
      setLobbyPromoShown(ZZ) {
        var fZ;
        null === (fZ = (0, pZ.h)()) || void 0 === fZ || fZ.clientApi.sendMessageToServer(RQ.j, {
          shown: ZZ
        })
      }
    };
    let lQ = !1;
    var xQ = QZ(8169);
    const wQ = Xf.B.LookFrozen | Xf.B.ClicksSuppressed;

    function jQ(ZZ, fZ) {
      var QZ;
      null !== (QZ = (0, pZ.h)()) && void 0 !== QZ && QZ.send(ZZ, fZ) || console.warn(`[bloxd-wasm-client] message ${ZZ} not sent: no live game or the core's command ring is full`)
    }(0, SZ.n)(YZ.jb, (ZZ => {
      const fZ = (0, FZ.g)(YZ.jb, ZZ);
      void 0 !== fZ && IZ.l.jI("setDiscordReportKey", fZ)
    }));
    const BQ = {
      ignorePlayer(ZZ) {
        jQ(OZ.b.IgnoreUser, (0, OZ.D)({
          wI: ZZ
        }))
      },
      reportPlayer(ZZ) {
        let {
          playerId: fZ,
          chatMsgId: QZ,
          contextChatMsgIds: aZ,
          policy: sZ,
          details: GZ
        } = ZZ;
        jQ(OZ.b.UserReport, (0, OZ.bb)({
          jp: fZ,
          Bp: QZ,
          policy: sZ,
          Fp: GZ,
          Zy: aZ
        }))
      },
      reportWorldCodeChat(ZZ) {
        let {
          chatMsgId: fZ,
          policy: QZ,
          details: aZ
        } = ZZ;
        jQ(OZ.b.UserReport, (0, OZ.bb)({
          jp: "",
          Bp: fZ,
          policy: QZ,
          Fp: aZ,
          Zy: []
        }))
      },
      requestDiscordReportKey(ZZ) {
        jQ(OZ.b.ReqDiscordReportKey, (0, OZ.L)(ZZ))
      },
      reportLobbyOrGame(ZZ) {
        let {
          target: fZ,
          policy: QZ,
          details: aZ
        } = ZZ;
        "customGame" === fZ ? jQ(OZ.b.CustomGameReport, (0, OZ.w)({
          policy: QZ,
          Fp: aZ
        })) : jQ(OZ.b.LobbyReport, (0, OZ.H)({
          policy: QZ,
          Fp: aZ
        }))
      },
      updateMyCosmetic(ZZ) {
        jQ(OZ.b.UpdateMyCosmetic, (0, OZ.$)(ZZ))
      },
      holdEmoteWheel(ZZ) {
        !ZZ || Ef ? (0, xQ.e)(wQ, ZZ ? wQ : 0) : IZ.l.jI("requestEmoteWheelHoldRelease")
      }
    };
    var Za = QZ(44886),
      fa = QZ(10264);
    const Qa = [0, 0, 0],
      aa = [0, 0, 0],
      sa = [0, 0, 0],
      Ga = {
        blockAtViewPoint(ZZ) {
          let {
            x: fZ,
            y: QZ
          } = ZZ;
          const aZ = (0, pZ.h)();
          if (null === aZ || void 0 === aZ || !aZ.renderFrame.hasView) return null;
          const {
            renderFrame: sZ,
            clientApi: GZ,
            api: yZ
          } = aZ;
          let rZ = 0;
          return function(ZZ, fZ, QZ, aZ, sZ, GZ) {
            const pZ = [Math.floor(fZ[0]), Math.floor(fZ[1]), Math.floor(fZ[2])],
              yZ = [0, 0, 0],
              rZ = [1 / 0, 1 / 0, 1 / 0],
              NZ = [1 / 0, 1 / 0, 1 / 0];
            for (let CZ = 0; CZ < 3; CZ++) yZ[CZ] = Math.sign(QZ[CZ]), 0 !== yZ[CZ] && (NZ[CZ] = Math.abs(1 / QZ[CZ]), rZ[CZ] = (pZ[CZ] + (yZ[CZ] > 0 ? 1 : 0) - fZ[CZ]) / QZ[CZ]);
            let gZ = 0,
              IZ = Math.abs(QZ[0]) > Math.abs(QZ[1]) ? 0 : 1;
            for (Math.abs(QZ[2]) > Math.abs(QZ[IZ]) && (IZ = 2); gZ <= aZ;) {
              if (ZZ(pZ[0], pZ[1], pZ[2])) return sZ[0] = pZ[0], sZ[1] = pZ[1], sZ[2] = pZ[2], GZ[0] = 0, GZ[1] = 0, GZ[2] = 0, GZ[IZ] = -yZ[IZ], !0;
              IZ = rZ[0] < rZ[1] ? 0 : 1, rZ[2] < rZ[IZ] && (IZ = 2), gZ = rZ[IZ], pZ[IZ] += yZ[IZ], rZ[IZ] += NZ[IZ]
            }
            return !1
          }(((ZZ, fZ, QZ) => (rZ = GZ.getBlockId(ZZ, fZ, QZ), 0 !== rZ)), sZ.cameraPosition, function(ZZ, fZ, QZ, aZ) {
            const sZ = 2 * fZ - 1,
              GZ = 1 - 2 * QZ,
              pZ = ZZ(0) - sZ * ZZ(3),
              yZ = ZZ(4) - sZ * ZZ(7),
              rZ = ZZ(8) - sZ * ZZ(11),
              NZ = ZZ(1) - GZ * ZZ(3),
              gZ = ZZ(5) - GZ * ZZ(7),
              IZ = ZZ(9) - GZ * ZZ(11);
            aZ[0] = yZ * IZ - rZ * gZ, aZ[1] = rZ * NZ - pZ * IZ, aZ[2] = pZ * gZ - yZ * NZ;
            const CZ = aZ[0] * ZZ(3) + aZ[1] * ZZ(7) + aZ[2] * ZZ(11) < 0 ? -1 : 1,
              KZ = Math.hypot(aZ[0], aZ[1], aZ[2]) * CZ;
            return aZ[0] /= KZ, aZ[1] /= KZ, aZ[2] /= KZ, aZ
          }((ZZ => dZ.t.viewProj(yZ.apiView, 0, ZZ)), fZ, QZ, Qa), 128, aa, sa) ? {
            pos: [aa[0], aa[1], aa[2]],
            normal: [sa[0], sa[1], sa[2]],
            name: (0, fa.g)(rZ)
          } : null
        }
      },
      pa = {
        setBlockHighlight(ZZ) {
          var fZ;
          null === (fZ = (0, pZ.h)()) || void 0 === fZ || fZ.setBlockHighlight(ZZ)
        }
      };
    var ya = QZ(2648),
      ra = QZ(44742),
      Na = QZ(44703),
      ga = QZ(44893),
      Ia = QZ(2824),
      Ca = QZ(944);
    const Ka = {
        icon: ".EntireInventoryWrapper .InvenBodyRight .InvenItem .DrawnBlockIcon",
        fallbackRem: 4,
        asked: new Set
      },
      va = {
        icon: ".EntireInventoryWrapper .LazyLoadedItemWrapper .InvenItem .DrawnBlockIcon",
        fallbackRem: .9 * Ka.fallbackRem,
        asked: new Set
      },
      ua = 2e3,
      qa = 4;
    let za = [],
      ha = !1,
      oa = !1,
      na = !1;
    const Ja = new Set,
      ca = [];
    let ba = 0,
      Aa = null;

    function Wa() {
      return ha && (0, ra.h)()
    }

    function Sa() {
      let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : aZ.gameBridge.latest("inventory");
      if (na && !oa) {
        for (const QZ of ZZ.player) {
          var fZ;
          if (null !== QZ) La(null !== (fZ = QZ.icon) && void 0 !== fZ ? fZ : QZ.name, Ka)
        }
        for (const ZZ of [...dZ.I, ...za]) La(ZZ, va);
        Ma()
      }
    }

    function La(ZZ, fZ) {
      fZ.asked.has(ZZ) || Ja.has(ZZ) || ("model" === aZ.gameBridge.lookup("itemIcon", ZZ).kind ? (fZ.asked.add(ZZ), ca.push({
        name: ZZ,
        slot: fZ
      })) : Ja.add(ZZ))
    }

    function ea(ZZ) {
      za = ZZ, Sa()
    }

    function Ma() {
      !na || oa || null !== Aa || 0 === ca.length || ba >= qa || (Aa = (0, Ca.i)((() => {
        Aa = null;
        const ZZ = ca.shift();
        void 0 !== ZZ && na && (ba++, async function(ZZ, fZ) {
          var QZ, sZ;
          if (await (0, ra.o)(), !na) return void fZ.asked.delete(ZZ);
          if (!(0, ra.h)()) return void(oa = !0);
          const GZ = window.devicePixelRatio,
            pZ = null !== (QZ = null === (sZ = document.querySelector(fZ.icon)) || void 0 === sZ ? void 0 : sZ.getBoundingClientRect().width) && void 0 !== QZ ? QZ : 0,
            yZ = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
            rZ = Math.round((pZ > 0 ? pZ : fZ.fallbackRem * yZ) * GZ);
          try {
            await aZ.gameBridge.query("blockIcon", {
              name: ZZ,
              size: rZ,
              lineWidth: (0, Ia.c)(GZ)
            }) || fZ.asked.delete(ZZ)
          } catch {
            fZ.asked.delete(ZZ)
          }
        }(ZZ.name, ZZ.slot).finally((() => {
          ba--, Ma()
        })), Ma())
      }), {
        timeoutMs: ua
      }))
    }
    var Xa = QZ(10258),
      da = QZ(8407);
    const Ea = "particle-",
      ta = new Set(da.b);

    function ia(ZZ) {
      return ta.has(ZZ)
    }
    var Ha = QZ(44896),
      Pa = QZ(6709),
      Ua = QZ(6711);
    let ka = null,
      Va = null;

    function Da(ZZ) {
      const fZ = ZZ.startsWith(Ua.j),
        QZ = ZZ.startsWith(Ua.l),
        [aZ, sZ = aZ, GZ = aZ] = (fZ ? ZZ.slice(Ua.j.length) : QZ ? ZZ.slice(Ua.l.length) : ZZ).split(Ua.g);
      return {
        top: aZ,
        left: sZ,
        right: GZ,
        half: fZ,
        pane: QZ
      }
    }

    function Ya(ZZ) {
      const fZ = null === ka ? void 0 : (0, Pa.d)(ZZ),
        QZ = void 0 === fZ ? 0 : ka.codes[fZ];
      return 0 === QZ ? void 0 : ka.pool[QZ - 1]
    }
    var Oa = QZ(6704),
      Fa = QZ(13785);
    let Ta = null,
      Ra = null;

    function ma(ZZ) {
      var fZ, QZ;
      return null !== (fZ = null === (QZ = Ra) || void 0 === QZ ? void 0 : QZ.drawnBlockModelIconUrl(ZZ)) && void 0 !== fZ ? fZ : null
    }
    var la = QZ(44638),
      xa = QZ(44747);
    let wa = null,
      ja = !1,
      Ba = null,
      Zs = null,
      fs = null;

    function Qs() {
      return wa ??= QZ.e(9).then((() => QZ(40079))).then((ZZ => (ja && (ja = !1, (0, ya.d)()), {
        rotated: ZZ.rotatedBlockTextures,
        animated: ZZ.animatedBlockTextures,
        layout: ZZ
      })), (ZZ => (wa = null, ja = !0, console.warn("[bloxd-wasm-client] the built block atlas did not load, so block icons with no file of their own stay blank", ZZ), null))), wa
    }
    async function as() {
      if (null === Ba) {
        Zs ??= async function() {
          try {
            const [ZZ, fZ] = await Promise.all([Qs(), (0, la.b)()]);
            null !== ZZ && (Ba = new xa.b(fZ, ZZ.layout))
          } catch (ZZ) {
            console.warn("[blockIcon] icons draw from texture files: the built atlas's texture names did not load", ZZ)
          }
        }();
        const ZZ = Zs;
        fs ??= new Promise((fZ => {
          const QZ = setTimeout(fZ, 250);
          ZZ.then((() => {
            clearTimeout(QZ), fZ()
          }))
        })), await fs
      }
      return Ba
    }
    var ss = QZ(42208),
      Gs = QZ(42237);
    const ps = "item:";
    let ys = null,
      rs = null,
      Ns = null,
      gs = !1;

    function Is() {
      return gs || (gs = !0, (Ta ??= QZ.e(3).then((() => QZ(65953))).then((ZZ => (Ra = ZZ, !0)), (ZZ => (console.warn("Block model icons failed to load, so model blocks show their flat sprite", ZZ), !1))), Ta).then((ZZ => {
        ZZ && (0, ya.d)()
      }))), Ns ??= Promise.all([(0, Oa.g)(), (Va ??= QZ.e(0).then((() => QZ(65946))).then((ZZ => {
        let {
          BLOCK_FACE_RUNS: fZ,
          BLOCK_FACES: QZ,
          MAX_FACE_ITEM_ID: aZ
        } = ZZ;
        ka = {
          codes: (0, Ua.D)(fZ, aZ + 1),
          pool: QZ.split(Ua.t).map(Da)
        }
      }), (ZZ => {
        throw Va = null, ZZ
      })), Va), (0, Gs.f)(), QZ.e(289).then((() => QZ(39836)))]).then((ZZ => {
        let [, , fZ, QZ] = ZZ;
        fZ.followBundledTextures(), ys = fZ, rs = QZ, (0, ya.d)()
      }), (ZZ => {
        Ns = null, console.warn("[bloxd-wasm-client] the item icon tables did not load, so item icons stay blank", ZZ)
      })), Ns
    }

    function Cs(ZZ) {
      var fZ, QZ;
      return null !== (fZ = null === (QZ = (0, ss.i)()) || void 0 === QZ ? void 0 : QZ.textureUrl(ZZ)) && void 0 !== fZ ? fZ : ys.itemSpriteUrl(ZZ)
    }

    function Ks(ZZ) {
      var fZ, QZ;
      return null !== (fZ = null === (QZ = (0, ss.i)()) || void 0 === QZ ? void 0 : QZ.textureUrl(ZZ)) && void 0 !== fZ ? fZ : null
    }

    function vs(ZZ) {
      var fZ;
      return null !== (fZ = Ks(ZZ)) && void 0 !== fZ ? fZ : ys.blockTextureUrl(ZZ)
    }

    function us(ZZ) {
      var fZ;
      return null !== (fZ = (0, Oa.e)(ZZ)) && void 0 !== fZ ? fZ : ZZ
    }

    function qs(ZZ) {
      const fZ = (0, ss.i)();
      return null !== fZ && (null !== fZ.textureUrl(us(ZZ)) || function(ZZ) {
        var fZ, QZ;
        return null !== (fZ = null === (QZ = Ra) || void 0 === QZ ? void 0 : QZ.blockModelIconModels(ZZ)) && void 0 !== fZ ? fZ : [ZZ]
      }(ZZ).some((ZZ => null !== fZ.modelUrl(ZZ))))
    }

    function zs(ZZ) {
      return void 0 !== (0, Pa.d)(ZZ) ? ZZ : /^[1-9][0-9]*$/.test(ZZ) ? (0, Pa.g)(Number(ZZ)) : void 0
    }

    function hs(ZZ) {
      var fZ;
      if (ZZ.startsWith(ps)) {
        var QZ;
        const fZ = (0, Oa.e)(ZZ.slice(5));
        return null !== (QZ = void 0 === fZ ? null : Cs(fZ)) && void 0 !== QZ ? QZ : ys.notFoundUrl()
      }
      return null !== (fZ = ys.particleUrl(ZZ)) && void 0 !== fZ ? fZ : ys.notFoundUrl()
    }

    function os(ZZ, fZ) {
      let {
        half: QZ,
        pane: aZ
      } = fZ;
      return aZ ? "PaneBlock" : "StairsBlock" === ZZ ? ZZ : QZ ? "SlabBlock" : "CubeBlock"
    }
    const ns = {
        async blockIcon(ZZ) {
          var fZ;
          let {
            name: QZ,
            size: aZ,
            lineWidth: sZ
          } = ZZ;
          await Is();
          const GZ = null !== (fZ = zs(QZ)) && void 0 !== fZ ? fZ : QZ,
            pZ = function(ZZ, fZ, QZ) {
              return null !== Ra && Ra.hasBlockModelIcon(ZZ) ? Ra.getBlockModelIconUrl(ZZ, fZ, QZ) : null
            }(GZ, aZ, sZ);
          if (null !== pZ) return pZ;
          const yZ = Ya(GZ),
            rZ = (0, Pa.d)(GZ),
            NZ = void 0 === rZ || null === rs ? void 0 : rs.itemTypeNameOf(rZ);
          if (null === ys || void 0 === yZ) return "";
          const gZ = await as(),
            IZ = [yZ.top, yZ.left, yZ.right].some((ZZ => null === vs(ZZ))),
            CZ = IZ ? await Qs() : null;
          if (IZ && null === CZ) return "";
          const KZ = ZZ => {
              var fZ;
              const QZ = Ks(ZZ);
              if (null !== QZ) return QZ;
              const aZ = function(ZZ, fZ) {
                var QZ, aZ, sZ;
                return null !== (QZ = null !== (aZ = null !== (sZ = vs(ZZ)) && void 0 !== sZ ? sZ : null === fZ || void 0 === fZ ? void 0 : fZ.rotated[ZZ]) && void 0 !== aZ ? aZ : null === fZ || void 0 === fZ ? void 0 : fZ.animated[ZZ]) && void 0 !== QZ ? QZ : ys.notFoundUrl()
              }(ZZ, CZ);
              return null !== (fZ = null === gZ || void 0 === gZ ? void 0 : gZ.cell(ZZ, aZ)) && void 0 !== fZ ? fZ : aZ
            },
            vZ = {
              top: KZ(yZ.top),
              left: KZ(yZ.left),
              right: KZ(yZ.right),
              itemType: os(NZ, yZ)
            },
            uZ = (0, ss.f)(),
            qZ = 0 === uZ ? GZ : `${GZ}#${uZ}`;
          return (await (0, Fa.e)()).drawBlockIconUrl(qZ, aZ, sZ, (() => vZ))
        }
      },
      cs = {
        itemIcon: function(ZZ) {
          var fZ, QZ, sZ, GZ;
          if (null === ys) return Is(), aZ.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(ZZ);
          if (ia(ZZ)) return {
            kind: "icon",
            url: null !== (QZ = null !== (sZ = null === (GZ = (0, ss.i)()) || void 0 === GZ ? void 0 : GZ.textureUrl(ZZ)) && void 0 !== sZ ? sZ : ys.ingameIconUrl(ZZ)) && void 0 !== QZ ? QZ : ys.notFoundUrl()
          };
          if (ZZ.startsWith(Ea)) return {
            kind: "icon",
            url: hs(ZZ.slice(9))
          };
          if (0 === (0, Pa.h)()) return (0, Ha.b)(), aZ.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(ZZ);
          const pZ = null !== (fZ = zs(ZZ)) && void 0 !== fZ ? fZ : ZZ,
            yZ = (0, Pa.d)(pZ),
            rZ = void 0 === yZ ? void 0 : rs.itemTypeNameOf(yZ);
          if (void 0 !== Ya(pZ)) return {
            kind: "drawnBlock"
          };
          const NZ = function(ZZ) {
            var fZ;
            return null !== (fZ = Cs(us(ZZ))) && void 0 !== fZ ? fZ : ys.notFoundUrl()
          }(pZ);
          if (function(ZZ) {
              return null !== Ra && Ra.hasBlockModelIcon(ZZ)
            }(pZ) && !qs(pZ)) return {
            kind: "model",
            url: NZ,
            drawn: ma(pZ)
          };
          if ("Gun" === rZ) return {
            kind: "gun",
            url: NZ
          };
          if (void 0 !== yZ && "GrayscaleArmour" === rs.itemTypeOf(yZ) || Object.hasOwn(Xa.e, pZ)) {
            var gZ;
            const fZ = null !== (gZ = (0, Xa.i)(ZZ)) && void 0 !== gZ ? gZ : (0, Xa.i)(pZ);
            if (fZ) return {
              kind: "item",
              url: NZ,
              tint: fZ
            }
          }
          return {
            kind: "item",
            url: NZ
          }
        },
        hasIcon: function(ZZ) {
          return void 0 !== zs(ZZ) || ia(ZZ) || ZZ.startsWith(Ea)
        },
        isItemName: function(ZZ) {
          return void 0 !== zs(ZZ)
        }
      };

    function bs() {
      (0, aZ.installPageSources)({
        commands: {
          ...aZ.DEFAULT_CLIENT_PAGE_SOURCES.commands,
          setChunkAddDistance: Na.m,
          prewarmCreativeIcons: ea
        },
        queries: ns,
        lookups: {
          ...aZ.DEFAULT_CLIENT_PAGE_SOURCES.lookups,
          ...cs,
          DW: Na.f,
          drawCallStats: ga.k,
          iconsDrawAhead: Wa
        }
      }), (0, ya.d)(), Is(), (0, Ff.isWebKit)() || (0, ra.o)(), ha || (ha = !0, IZ.l.subscribe("gameJoined", (() => {
        var ZZ;
        na = !1, null === (ZZ = Aa) || void 0 === ZZ || ZZ(), Aa = null;
        for (const {
            name: fZ,
            slot: QZ
          }
          of ca.splice(0)) QZ.asked.delete(fZ)
      })), IZ.l.subscribe("gamePlayable", (() => {
        na = !0, Sa()
      })), aZ.gameBridge.subscribe("inventory", Sa), aZ.gameBridge.subscribe("itemIconsVersion", (() => {
        Ja.clear(), Sa()
      })))
    }
    var As = QZ(461),
      Ws = QZ(44904);

    function Ss(ZZ) {
      return ZZ.map(Math.floor).join(" ")
    }

    function Ls(ZZ) {
      return null === ZZ.amount || 1 === ZZ.amount ? ZZ.name : `${ZZ.amount} ${ZZ.name}`
    }
    var es = QZ(44519);

    function Ms(ZZ) {
      var fZ, QZ, aZ;
      if (!ZZ) return es.g;
      const sZ = ZZ.playerFeet();
      if (!sZ) return "The player isn't in the world yet, so nothing in it can be seen.";
      const {
        slots: GZ,
        heldSlot: pZ
      } = ZZ.inventory();
      return function(ZZ) {
        const fZ = [];
        null !== ZZ.game && fZ.push(`Game: ${ZZ.game}.`);
        const QZ = null === ZZ.health ? "" : `, health ${Math.round(ZZ.health)}${null===ZZ.maxHealth?"":` of ${Math.round(ZZ.maxHealth)}`}`;
        fZ.push(`The player (the creator) stands at ${Ss(ZZ.position)}${QZ}, ${ZZ.creative?"in":"not in"} creative mode.`);
        const aZ = ZZ.slots[ZZ.heldSlot];
        fZ.push(aZ ? `Holding (slot ${ZZ.heldSlot}): ${Ls(aZ)}.` : `Holding nothing (slot ${ZZ.heldSlot} is empty).`);
        const sZ = ZZ.slots.flatMap(((ZZ, fZ) => ZZ ? [`slot ${fZ}: ${Ls(ZZ)}`] : []));
        fZ.push(sZ.length > 0 ? `Inventory: ${sZ.join(", ")}.` : "Inventory: empty.");
        const GZ = fZ => Math.hypot(fZ.position[0] - ZZ.position[0], fZ.position[1] - ZZ.position[1], fZ.position[2] - ZZ.position[2]),
          pZ = [...ZZ.nearby].sort(((ZZ, fZ) => GZ(ZZ) - GZ(fZ)));
        if (0 === pZ.length) fZ.push("No other players or mobs are near enough to see.");
        else {
          fZ.push("Near them, nearest first:");
          for (const ZZ of pZ.slice(0, 20)) {
            const QZ = "player" === ZZ.kind ? `player "${ZZ.name||"?"}"` : ZZ.name && ZZ.name !== ZZ.kind ? `${ZZ.kind} "${ZZ.name}"` : ZZ.kind,
              aZ = Math.round(GZ(ZZ));
            fZ.push(`- ${QZ} at ${Ss(ZZ.position)}, ${aZ} block${1===aZ?"":"s"} away`)
          }
          pZ.length > 20 && fZ.push(`- and ${pZ.length-20} more further away`)
        }
        return ZZ.droppedItems > 0 && fZ.push(`${ZZ.droppedItems} dropped item${1===ZZ.droppedItems?" is":"s are"} on the ground nearby.`), fZ.join("\n")
      }({
        game: null !== (fZ = (0, xf.e)().gameNameWithVariation) && void 0 !== fZ ? fZ : null,
        position: sZ,
        health: null !== (QZ = NZ.c.get("_health")) && void 0 !== QZ ? QZ : null,
        maxHealth: null !== (aZ = NZ.c.get("_totalMaxHealth")) && void 0 !== aZ ? aZ : null,
        creative: !0 === NZ.c.get("creative"),
        heldSlot: pZ,
        slots: GZ,
        nearby: ZZ.nearby(),
        droppedItems: ZZ.droppedItems()
      })
    }

    function Xs(ZZ) {
      if (null === ZZ || void 0 === ZZ || !ZZ.isCoreRunning) return null;
      const {
        api: fZ,
        chunks: QZ,
        items: aZ,
        tables: sZ
      } = ZZ;
      return {
        playerFeet() {
          const ZZ = fZ.eW(fZ.localId);
          return null !== ZZ && void 0 !== ZZ && ZZ.every(Number.isFinite) ? ZZ : null
        },
        chunkBlocks: ZZ => QZ.isLoaded(ZZ[0], ZZ[1], ZZ[2]) ? (ZZ, fZ, aZ) => QZ.ZI(ZZ, fZ, aZ) : null,
        blockName: ZZ => sZ.nameOfId(ZZ),
        inventory: () => ({
          slots: aZ.playerItems().map((ZZ => ZZ ? {
            name: ZZ.name,
            amount: ZZ.amount
          } : null)),
          heldSlot: aZ.selectedSlot
        }),
        nearby() {
          const QZ = [];
          for (let sZ = 0; sZ < fZ.idStr.length; sZ++) {
            var aZ;
            const GZ = fZ.idStr[sZ],
              pZ = fZ.serverIds[sZ],
              yZ = fZ.kinds[sZ];
            if (null === GZ || fZ.isLocal(pZ) || yZ >>> dZ.c !== dZ.q.Lifeform) continue;
            const rZ = fZ.eW(pZ),
              NZ = As.h[yZ & dZ.e];
            rZ && void 0 !== NZ && QZ.push({
              kind: "Player" === NZ ? "player" : NZ,
              name: null !== (aZ = ZZ.clientApi.getEntityName(GZ)) && void 0 !== aZ ? aZ : null,
              position: rZ
            })
          }
          return QZ
        },
        droppedItems() {
          let ZZ = 0;
          for (let QZ = 0; QZ < fZ.idStr.length; QZ++) null !== fZ.idStr[QZ] && fZ.kinds[QZ] >>> dZ.c === dZ.q.Item && ZZ++;
          return ZZ
        }
      }
    }
    const ds = {
        worldCodeAiChunk: ZZ => Promise.resolve(function(ZZ, fZ) {
          if (!ZZ) return es.e;
          const QZ = ZZ.playerFeet();
          if (!QZ) return "The player isn't in the world yet, so no blocks can be seen.";
          const aZ = XZ.h.IC,
            sZ = (0, Ws.k)(null !== fZ && void 0 !== fZ ? fZ : QZ, aZ),
            GZ = ZZ.chunkBlocks(sZ);
          return GZ ? (0, Ws.e)(sZ, aZ, ((fZ, QZ, aZ) => {
            const sZ = GZ(fZ, QZ, aZ);
            return 0 === sZ ? null : ZZ.blockName(sZ).split("|")[0]
          }), QZ) : `The chunk from ${sZ.join(" ")} isn't loaded: only chunks near the player are. The player's feet are at ${QZ.map(Math.floor).join(" ")}.`
        }(Xs((0, pZ.h)()), ZZ)),
        worldCodeAiGameState: () => Promise.resolve(Ms(Xs((0, pZ.h)())))
      },
      Es = function(ZZ) {
        const fZ = tQ(),
          aZ = tQ(),
          sZ = new Set,
          GZ = new Set,
          pZ = () => {
            var fZ, QZ;
            return null !== (fZ = null === (QZ = ZZ.runtime()) || void 0 === QZ ? void 0 : QZ.currentViewer) && void 0 !== fZ ? fZ : null
          };
        let yZ = null,
          rZ = null;
        const NZ = (ZZ, fZ) => ({
            current: ZZ,
            watch(QZ) {
              let aZ = ZZ();
              return fZ.add((() => {
                const fZ = ZZ();
                fZ !== aZ && (aZ = fZ, QZ(fZ))
              }))
            }
          }),
          gZ = ZZ => ({
            watch: fZ => (ZZ.add(fZ), () => {
              ZZ.delete(fZ)
            })
          }),
          KZ = ZZ => {
            const fZ = pZ(),
              QZ = null === fZ || void 0 === fZ ? void 0 : fZ.view;
            fZ && QZ && fZ.seek(Math.max(0, Math.min(QZ.totalTicks - 1, QZ.oC + ZZ * cZ.Ud)))
          },
          vZ = {
            replay: NZ((() => {
              var ZZ;
              const fZ = pZ(),
                QZ = null !== (ZZ = null === fZ || void 0 === fZ ? void 0 : fZ.view) && void 0 !== ZZ ? ZZ : null;
              return null === fZ || null === QZ || QZ.state === cZ.Hd.None ? (yZ = null, null) : (yZ = (0, CZ.o)(yZ, {
                id: fZ.id,
                oC: QZ.oC,
                totalTicks: QZ.totalTicks,
                YC: cZ.Ud,
                playing: QZ.state === cZ.Hd.Playing,
                speed: QZ.speed,
                cameraMode: QZ.cameraMode,
                freecam: "freecam" === QZ.cameraMode
              }), yZ)
            }), fZ),
            replayEdits: NZ((() => {
              var ZZ;
              const fZ = pZ(),
                QZ = null !== (ZZ = null === fZ || void 0 === fZ ? void 0 : fZ.view) && void 0 !== ZZ ? ZZ : null;
              return null === fZ || null === QZ || QZ.state === cZ.Hd.None ? (rZ = null, null) : (rZ = (0, CZ.o)(rZ, {
                cameraKeyframes: [...fZ.keyframes],
                playbackMark: QZ.mark,
                fileName: fZ.fileName,
                unsavedChanges: fZ.unsavedChanges,
                suggestSaveAs: fZ.suggestSaveAs
              }), rZ)
            }), fZ),
            replayRecorder: NZ((() => {
              var fZ, QZ;
              return null !== (fZ = null === (QZ = ZZ.runtime()) || void 0 === QZ ? void 0 : QZ.recorder.current) && void 0 !== fZ ? fZ : XQ.c.states.replayRecorder.current()
            }), aZ),
            replayVideoExporting: {
              current: eQ.d,
              watch: ZZ => (0, IZ.p)("replayViewer|videoExportChanged", (() => {
                ZZ((0, eQ.d)())
              }))
            }
          },
          uZ = {
            replayUiActionRequested: gZ(GZ),
            replayViewerRequested: gZ(sZ)
          },
          qZ = ZZ => {
            for (const fZ of sZ) fZ(ZZ)
          },
          zZ = () => {
            var aZ;
            !0 === (null === (aZ = pZ()) || void 0 === aZ ? void 0 : aZ.isOpen) && Promise.all([QZ.e(138), QZ.e(93)]).then((() => QZ(65932))).then((QZ => {
              let {
                startWasmReplayVideoExport: aZ
              } = QZ;
              return aZ({
                viewer: pZ,
                canvas: () => {
                  var fZ, QZ;
                  return null !== (fZ = null === (QZ = ZZ.canvas) || void 0 === QZ ? void 0 : QZ.call(ZZ)) && void 0 !== fZ ? fZ : null
                },
                watchViewer: fZ.add,
                requestViewer: qZ
              })
            }), (ZZ => {
              console.error("Couldn't load the video export", ZZ), uQ.NotificationProvider.showAlertPopup({
                title: "Video export failed",
                subtitle: "Check your connection, then try again."
              })
            })).catch((ZZ => {
              console.error("The video export failed", ZZ)
            }))
          },
          hZ = {
            replayAction(ZZ) {
              if ((0, eQ.d)()) return;
              const fZ = pZ();
              switch (ZZ) {
                case "replaySkipBack":
                  KZ(-1);
                  break;
                case "replaySkipForward":
                  KZ(1);
                  break;
                case "replaySpeedUp":
                case "replaySpeedDown":
                  null !== fZ && void 0 !== fZ && fZ.view && fZ.setSpeed((0, LQ.g)(fZ.view.speed, "replaySpeedUp" === ZZ ? "up" : "down"));
                  break;
                case "replayRecordKeyframe":
                  null === fZ || void 0 === fZ || fZ.addKeyframe()
              }
            },
            setReplayPlaying(ZZ) {
              var fZ, QZ;
              (0, eQ.d)() || (ZZ ? null === (fZ = pZ()) || void 0 === fZ || fZ.play() : null === (QZ = pZ()) || void 0 === QZ || QZ.pause())
            },
            seekReplay(ZZ) {
              var fZ;
              let {
                oC: QZ,
                ignorePlaybackMark: aZ
              } = ZZ;
              null === (fZ = pZ()) || void 0 === fZ || fZ.seek(QZ, null !== aZ && void 0 !== aZ && aZ)
            },
            setReplayCameraMode(ZZ) {
              var fZ;
              null === (fZ = pZ()) || void 0 === fZ || fZ.setCameraMode(ZZ)
            },
            syncReplayCameraMode() {},
            setReplayCameraKeyframe(ZZ) {
              var fZ;
              null === (fZ = pZ()) || void 0 === fZ || fZ.setKeyframe(ZZ)
            },
            moveReplayCameraKeyframe(ZZ) {
              var fZ;
              let {
                from: QZ,
                to: aZ
              } = ZZ;
              null === (fZ = pZ()) || void 0 === fZ || fZ.moveKeyframe(QZ, aZ)
            },
            deleteReplayCameraKeyframes(ZZ) {
              var fZ;
              let {
                start: QZ,
                end: aZ
              } = ZZ;
              null === (fZ = pZ()) || void 0 === fZ || fZ.deleteKeyframes(QZ, aZ)
            },
            setReplayPlaybackMark(ZZ) {
              var fZ;
              null === (fZ = pZ()) || void 0 === fZ || fZ.setMark(ZZ)
            },
            playReplayFromStart() {
              var ZZ;
              null === (ZZ = pZ()) || void 0 === ZZ || ZZ.playFromStart()
            },
            cropReplay(ZZ) {
              var fZ, QZ;
              let {
                start: aZ,
                end: sZ
              } = ZZ;
              return !(0, eQ.d)() && (null !== (fZ = null === (QZ = pZ()) || void 0 === QZ ? void 0 : QZ.crop(aZ, sZ)) && void 0 !== fZ && fZ)
            },
            holdReplayForShaderPackFailure(ZZ) {
              const fZ = pZ();
              fZ && (fZ.holdForShaderPackFailure(), function(ZZ) {
                QZ.e(165).then((() => QZ(42725))).then((fZ => {
                  let {
                    shaderPackPage: QZ
                  } = fZ;
                  QZ.block(ZZ)
                })).catch((ZZ => {
                  console.warn("[bloxd-wasm-client] the shader pack could not be blocked", ZZ)
                }))
              }(ZZ))
            },
            exportReplayVideo() {
              zZ()
            },
            toggleRecording() {
              var fZ;
              null === (fZ = ZZ.runtime()) || void 0 === fZ || fZ.recorder.toggleRecording()
            },
            saveClip() {
              var fZ;
              null === (fZ = ZZ.runtime()) || void 0 === fZ || fZ.recorder.saveClip()
            },
            setRecorderPrefs(fZ) {
              var QZ;
              let {
                clipping: aZ,
                clipSeconds: sZ
              } = fZ;
              null === (QZ = ZZ.runtime()) || void 0 === QZ || QZ.recorder.setPrefs(aZ, sZ)
            },
            setReplayViewerOpen(fZ) {
              var QZ;
              (0, Lf.h)(fZ) && (null === (QZ = ZZ.runtime()) || void 0 === QZ || QZ.recorder.viewerShown(fZ))
            },
            recordFlyingMiddleText(fZ) {
              var QZ;
              let {
                content: aZ,
                lQ: sZ,
                angle: GZ,
                xQ: pZ
              } = fZ;
              null === (QZ = ZZ.runtime()) || void 0 === QZ || QZ.recorder.recordFlyingText(JSON.stringify(aZ), sZ, GZ, pZ)
            },
            dragReplayCamera(fZ) {
              var QZ;
              let {
                dx: aZ,
                dy: sZ
              } = fZ;
              null === (QZ = ZZ.freecam()) || void 0 === QZ || QZ.drag(aZ, sZ)
            },
            moveReplayFreecam(fZ) {
              var QZ;
              null === (QZ = ZZ.freecam()) || void 0 === QZ || QZ.move(fZ)
            },
            holdReplayFreecamVertical(fZ) {
              var QZ;
              let {
                action: aZ,
                held: sZ
              } = fZ;
              null === (QZ = ZZ.freecam()) || void 0 === QZ || QZ.holdVertical(aZ, sZ)
            }
          },
          oZ = ZZ => {
            var fZ;
            const QZ = pZ(),
              aZ = null !== (fZ = null === QZ || void 0 === QZ ? void 0 : QZ.view) && void 0 !== fZ ? fZ : null;
            dQ.has(ZZ) ? (ZZ => {
              for (const fZ of GZ) fZ(ZZ)
            })(ZZ) : EQ.has(ZZ) ? hZ.replayAction(ZZ) : "replayPlayPause" === ZZ ? QZ && aZ && aZ.state !== cZ.Hd.None && hZ.setReplayPlaying(aZ.state !== cZ.Hd.Playing) : "replayChangeCameraMode" === ZZ ? null === QZ || void 0 === QZ || QZ.cycleCameraMode() : "replayExit" === ZZ ? !0 === (null === QZ || void 0 === QZ ? void 0 : QZ.inPlayback) && (0, xf.l)((0, MQ.c)()) : "replayExportVideo" === ZZ && zZ()
          };
        let nZ = !1;
        return {
          states: vZ,
          events: uZ,
          commands: hZ,
          lookups: {
            replayCamera() {
              var fZ, QZ, aZ;
              return !0 !== (null === (fZ = pZ()) || void 0 === fZ ? void 0 : fZ.isOpen) ? null : null !== (QZ = null === (aZ = ZZ.cameraView) || void 0 === aZ ? void 0 : aZ.call(ZZ)) && void 0 !== QZ ? QZ : null
            },
            leaveGameReloadsPage() {
              var ZZ;
              return !0 === (null === (ZZ = pZ()) || void 0 === ZZ ? void 0 : ZZ.inPlayback)
            }
          },
          feed: {
            viewerChanged: () => {
              var ZZ;
              const QZ = !0 === (null === (ZZ = pZ()) || void 0 === ZZ ? void 0 : ZZ.inPlayback);
              QZ !== nZ && (nZ = QZ, IZ.l.jI("connectedGameChanged")), fZ.fire()
            },
            recorderChanged: aZ.fire,
            keyDown: ZZ => {
              var fZ;
              switch (ZZ) {
                case "recordGame":
                  return void hZ.toggleRecording();
                case "recordClip":
                  return void((0, Lf.d)() || hZ.saveClip())
              }(0, eQ.d)() || ("replayViewerOpen" !== ZZ ? ZZ.startsWith("replay") && ((0, Lf.d)() || !0 === (null === (fZ = pZ()) || void 0 === fZ ? void 0 : fZ.inPlayback)) && oZ(ZZ) : qZ("toggle"))
            }
          }
        }
      }({
        runtime: sZ.r,
        cameraView: () => {
          var ZZ;
          const fZ = null === (ZZ = (0, pZ.h)()) || void 0 === ZZ ? void 0 : ZZ.renderFrame;
          if (!fZ) return null;
          const [QZ, aZ, sZ] = fZ.cameraPosition, [GZ, yZ, rZ] = fZ.cameraDirection;
          return {
            position: [QZ, aZ, sZ],
            direction: [GZ, yZ, rZ]
          }
        },
        canvas: () => {
          var ZZ, fZ, QZ;
          return null !== (ZZ = null === (fZ = (QZ = (0, GZ.N)()).canvas) || void 0 === fZ ? void 0 : fZ.call(QZ)) && void 0 !== ZZ ? ZZ : null
        },
        freecam: sZ.n
      }),
      ts = {
        states: {
          ...hf,
          ...Af.i,
          ...Es.states,
          ...PQ,
          ...BZ
        },
        events: {
          ...of,
          ...LZ,
          ...Af.e,
          ...UZ.e,
          ...Za.g,
          ...Es.events,
          ...UQ,
          ...PZ.j
        },
        commands: {
          ...HZ,
          ...Jf,
          ...MZ,
          ...Af.b,
          ...oQ,
          ...BQ,
          ...PZ.f,
          ...Bf,
          ...Es.commands,
          ...mQ,
          ...Zf,
          ...pa,
          ...Wf
        },
        queries: {
          ...Af.g,
          ...ds
        },
        lookups: {
          ...bf,
          ...RZ,
          ...Za.i,
          ...Es.lookups,
          ...iZ,
          ...SQ,
          ...Ga,
          ...ff
        }
      };

    function Hs() {
      (0, yZ.f)(SZ.o), (0, sZ.u)(Es.feed), (0, UZ.f)(), JQ(), lQ || (lQ = !0, (0, SZ.n)(YZ.n, (ZZ => {
        const fZ = (0, FZ.g)(YZ.n, ZZ);
        (0, FZ.d)(fZ) && IZ.l.jI("showShopFromServer", {
          toggle: fZ.yf,
          rf: fZ.rf
        }, !0)
      })), (0, SZ.n)(JZ.Nc.OverShopInfo, (ZZ => {
        const fZ = (0, FZ.i)(ZZ);
        (0, FZ.d)(fZ) && IZ.l.jI("overShopInfo", fZ.info, !0)
      })), (0, SZ.n)(JZ.Nc.ShowShopTutorial, (() => {
        IZ.l.jI("showShopTutorial", null, !0)
      }))), OQ || (OQ = !0, (0, SZ.g)((() => {
        var ZZ;
        (0, kQ.resetLeaveEvents)(), null === (ZZ = FQ) || void 0 === ZZ || ZZ(), FQ = (0, SZ.c)() ? (0, DQ.onVisitSessionGameServerConnected)(SZ.c) : null, (0, SZ.c)() || IZ.l.QJ()
      })), (0, SZ.n)(JZ.Nc.SetCookie, (ZZ => {
        const fZ = (0, FZ.i)(ZZ),
          QZ = (0, xf.e)().gameNameWithVariation;
        (0, FZ.d)(fZ) && "string" === typeof fZ.key && null !== QZ && (0, VQ.setCookie)(QZ, fZ.key, fZ.value)
      })), (0, SZ.n)(JZ.Nc.LeaveValues, (ZZ => {
        const fZ = (0, FZ.i)(ZZ);
        if ((0, FZ.d)(fZ) && "string" === typeof fZ.leaveEventType) {
          const {
            leaveEventType: ZZ,
            category: QZ,
            subCategory: aZ,
            value: sZ
          } = fZ;
          (0, kQ.updateLeaveValue)({
            leaveEventType: ZZ,
            category: QZ,
            subCategory: aZ,
            value: sZ
          })
        }
      })), (0, SZ.n)(JZ.Nc.CustomAnalyticsEvent, (ZZ => {
        const fZ = (0, FZ.i)(ZZ);
        if ((0, FZ.d)(fZ) && "string" === typeof fZ.cat1) {
          const {
            cat1: ZZ,
            cat2: QZ,
            cat3: aZ,
            value: sZ
          } = fZ;
          (0, kQ.logCustomAnalyticsEvent)({
            cat1: ZZ,
            cat2: QZ,
            cat3: aZ,
            value: sZ
          })
        }
      })), (0, SZ.n)(JZ.Nc.ProgressionEvent, (ZZ => {
        const fZ = (0, FZ.i)(ZZ);
        if ((0, FZ.d)(fZ)) {
          const {
            type: ZZ,
            location1: QZ,
            location2: aZ,
            location3: sZ,
            score: GZ
          } = fZ;
          (0, kQ.logProgressionEvent)({
            type: ZZ,
            location1: QZ,
            location2: aZ,
            location3: sZ,
            score: GZ
          })
        }
      })), (0, SZ.n)(JZ.Nc.ResourceEvent, (ZZ => {
        const fZ = (0, FZ.i)(ZZ);
        if ((0, FZ.d)(fZ)) {
          const {
            type: ZZ,
            resourceType: QZ,
            amount: aZ,
            category: sZ,
            itemName: GZ
          } = fZ;
          (0, kQ.logResourceEvent)({
            type: ZZ,
            resourceType: QZ,
            amount: aZ,
            category: sZ,
            itemName: GZ
          })
        }
      })), (0, SZ.n)(JZ.Nc.LeaderboardResponse, (ZZ => {
        const fZ = (0, FZ.i)(ZZ);
        if ((0, FZ.d)(fZ)) {
          const {
            category: ZZ,
            timeframe: QZ,
            seeTop: aZ,
            data: sZ
          } = fZ;
          IZ.l.jI("leaderboardResponse", {
            category: ZZ,
            timeframe: QZ,
            seeTop: aZ,
            data: sZ
          })
        }
      })), (0, SZ.n)(YZ.w, (ZZ => {
        const fZ = (0, FZ.g)(YZ.w, ZZ);
        "string" === typeof fZ && (0, YQ.d)(ZZ.conn, fZ)
      })), (0, SZ.n)(YZ.z, (ZZ => {
        const fZ = (0, FZ.g)(YZ.z, ZZ);
        "string" === typeof fZ && console.error(`[logErrorToConsole]: ${fZ}`)
      }))), lZ(), (0, Za.b)(), jf || (jf = !0, (0, SZ.n)(YZ.d, (ZZ => {
        const fZ = (0, FZ.g)(YZ.d, ZZ);
        void 0 !== fZ && (0, wf.v)(fZ)
      }))), rQ(), Df(), sf || (sf = !0, (0, GZ.t)(Gf)), aZ.gameBridge.attach(ts), bs()
    }
  },
  42237: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => pZ,
      f: () => yZ
    });
    var aZ = QZ(42244);
    let sZ = null,
      GZ = null;

    function pZ() {
      return sZ ??= QZ.e(86).then((() => QZ(45146))).catch((ZZ => {
        throw sZ = null, ZZ
      })), sZ
    }

    function yZ() {
      return GZ ??= Promise.all([pZ(), (0, aZ.h)()]).then((ZZ => {
        let [fZ] = ZZ;
        return fZ
      }), (ZZ => {
        throw GZ = null, ZZ
      })), GZ
    }
  },
  10258: (ZZ, fZ, QZ) => {
    function aZ(ZZ) {
      let fZ = GZ[ZZ];
      const QZ = ZZ.split(" ");
      if (QZ.splice(QZ.length - 2, 2), QZ.length > 0) {
        const ZZ = QZ.join(" "),
          aZ = sZ[ZZ];
        aZ && (fZ = aZ)
      }
      return fZ
    }
    QZ.d(fZ, {
      e: () => GZ,
      i: () => aZ
    });
    const sZ = {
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
      GZ = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  43037: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => pZ,
      f: () => sZ,
      g: () => GZ,
      j: () => yZ,
      l: () => rZ
    });
    var aZ = QZ(764);
    const sZ = "Plugin|LobbyPromo|Offer",
      GZ = "Plugin|LobbyPromo|Open",
      pZ = "Plugin|LobbyPromo|Close",
      yZ = "lobbyPromoShown";

    function rZ(ZZ) {
      if (null === ZZ || "object" !== typeof ZZ) return null;
      const fZ = ZZ.pack;
      return (0, aZ.B)(fZ) ? {
        pack: fZ
      } : null
    }
  },
  10393: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => aZ
    });
    const aZ = {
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
  39848: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => aZ,
      f: () => sZ
    });
    const aZ = "bedwarsQuickBuy",
      sZ = ["damage", "protection", "generator"]
  },
  8407: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => aZ
    });
    const aZ = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);