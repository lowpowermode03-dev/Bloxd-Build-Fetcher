export const id = 65;
export const ids = [65];
export const modules = {
  44867: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => rK,
      f: () => AK,
      h: () => aK
    });
    const pK = 6e3;

    function aK(KK, wK) {
      return [Math.floor(KK[0] / wK) * wK, Math.floor(KK[1] / wK) * wK, Math.floor(KK[2] / wK) * wK]
    }

    function AK(KK) {
      const wK = (null !== KK && void 0 !== KK ? KK : "").match(/-?\d+(?:\.\d+)?/g);
      return wK && wK.length >= 3 ? [Number(wK[0]), Number(wK[1]), Number(wK[2])] : null
    }

    function XK(KK, wK) {
      return KK === wK ? String(KK) : `${KK}-${wK}`
    }

    function VK(KK, wK, iK, pK) {
      const aK = [];
      let AK = new Map;
      for (let XK = KK[2]; XK < KK[2] + wK; XK++) {
        const VK = new Map;
        let rK = KK[0];
        for (; rK < KK[0] + wK;) {
          const aK = pK(rK, iK, XK);
          let QK = rK;
          for (; QK + 1 < KK[0] + wK && pK(QK + 1, iK, XK) === aK;) QK++;
          if (null !== aK) {
            const KK = `${rK} ${QK} ${aK}`,
              wK = AK.get(KK);
            wK ? (wK.z1 = XK, AK.delete(KK), VK.set(KK, wK)) : VK.set(KK, {
              x0: rK,
              x1: QK,
              z0: XK,
              z1: XK,
              name: aK
            })
          }
          rK = QK + 1
        }
        aK.push(...AK.values()), AK = VK
      }
      return aK.push(...AK.values()), aK.sort(((KK, wK) => KK.z0 - wK.z0 || KK.x0 - wK.x0)).map((KK => `x${XK(KK.x0,KK.x1)} z${XK(KK.z0,KK.z1)} ${KK.name}`))
    }

    function rK(KK, wK, iK, aK) {
      let AK = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : pK;
      const rK = [KK[0] + wK - 1, KK[1] + wK - 1, KK[2] + wK - 1],
        QK = null !== aK && aK.every(((wK, iK) => Math.floor(wK) >= KK[iK] && Math.floor(wK) <= rK[iK])),
        WK = [`The chunk from ${KK.join(" ")} to ${rK.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
      null !== aK && WK.push(`The player's feet are at ${aK.map(Math.floor).join(" ")}, ${QK?"in this chunk":"outside this chunk"}.`);
      const UK = [];
      for (let pK = KK[1]; pK <= rK[1]; pK++) {
        const aK = VK(KK, wK, pK, iK).join("; "),
          AK = UK[UK.length - 1];
        (null === AK || void 0 === AK ? void 0 : AK.boxes) === aK ? AK.to = pK : UK.push({
          from: pK,
          to: pK,
          boxes: aK
        })
      }
      const vK = UK.filter((KK => "" !== KK.boxes));
      0 === vK.length && WK.push("It is all air.");
      let sK = WK.join("\n").length;
      for (const pK of vK) {
        const KK = `y${XK(pK.from,pK.to)}: ${pK.boxes}`;
        if (sK += KK.length + 1, sK > AK) {
          WK.push(`Cut short: the layers from y${pK.from} up aren't shown, as there are too many blocks.`);
          break
        }
        WK.push(KK)
      }
      return WK.join("\n")
    }
  },
  13815: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => aK
    });
    var pK = iK(26);

    function aK() {
      return !pK.e.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  43097: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => XK,
      d: () => AK,
      g: () => aK
    });
    const pK = [.25, .5, 1, 2, 4, 8, 16];

    function aK(KK, wK) {
      const iK = pK;
      let aK = iK.indexOf(KK);
      return -1 === aK && (aK = iK.findIndex((wK => wK >= KK)), -1 === aK && (aK = iK.length - 1)), "up" === wK ? iK[Math.min(aK + 1, iK.length - 1)] : iK[Math.max(aK - 1, 0)]
    }

    function AK(KK) {
      return KK <= pK[0]
    }

    function XK(KK) {
      return KK >= pK[pK.length - 1]
    }
  },
  13733: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => VK,
      d: () => WK,
      e: () => XK,
      g: () => rK,
      h: () => QK,
      j: () => UK
    });
    var pK = iK(29),
      aK = iK(2765);

    function AK() {
      var KK, wK;
      return null !== (KK = null === (wK = aK.e.get("_spectatorHud")) || void 0 === wK ? void 0 : wK.watchingId) && void 0 !== KK ? KK : null
    }

    function XK() {
      return null !== AK()
    }

    function VK() {
      var KK;
      return null !== (null !== (KK = aK.e.get("_spectatorHud")) && void 0 !== KK ? KK : null)
    }

    function rK(KK) {
      return function() {
        XK() || KK(...arguments)
      }
    }

    function QK(KK) {
      const wK = rK(KK),
        iK = [(0, pK.o)("yourAttackHit", wK), (0, pK.o)("damagedByOtherPlayer", wK), (0, pK.o)("localGunHitmarker", KK)];
      return () => {
        for (const KK of iK) KK()
      }
    }

    function WK(KK, wK) {
      if (null === KK || void 0 === KK) return !1;
      const iK = AK();
      return null === iK ? wK(KK) : `${KK}` === `${iK}`
    }

    function UK(KK) {
      let wK = AK();
      return aK.e.subscribe("_spectatorHud", (() => {
        const iK = AK();
        iK !== wK && (wK = iK, KK(iK))
      }))
    }
  },
  42192: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => VK,
      g: () => XK
    });
    var pK = iK(6927);
    let aK = null,
      AK = null;

    function XK() {
      return AK ??= iK.e(309).then((() => iK(42044))).then((KK => {
        let {
          ITEM_SPRITES: wK,
          ITEM_SPRITES_WITHOUT_FILE: iK,
          ITEM_FILES_WITHOUT_SPRITE: AK
        } = KK;
        aK = function(KK, wK, iK) {
          const aK = new Set,
            AK = (0, pK.w)(wK);
          let XK = 0;
          for (const [pK, VK] of KK.entries()) pK === AK[XK] ? XK++ : aK.add(VK);
          if ("" !== iK)
            for (const VK of iK.split(pK.u)) aK.add(VK);
          return aK
        }(wK.split(pK.u), iK, AK)
      }), (KK => {
        throw AK = null, KK
      })), AK
    }

    function VK(KK) {
      var wK, iK;
      return null !== (wK = null === (iK = aK) || void 0 === iK ? void 0 : iK.has(KK)) && void 0 !== wK && wK
    }
  },
  8622: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => YK,
      g: () => cK
    });
    var pK = iK(1765),
      aK = iK(29);
    var AK = iK(146);
    var XK = iK(430);
    var VK = iK(4964),
      rK = iK(8627),
      QK = iK(8654),
      WK = iK(8414);
    class UK {
      constructor(KK, wK, iK, pK, aK, AK) {
        this.id = KK, this.type = wK, this.parameters = iK, this.tearDownNotification = pK, this.onDonePromise = aK, this.resolveRequest = AK
      }
    }
    const vK = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class sK {
      constructor(KK, wK, iK, pK, aK, AK) {
        this.id = KK, this.type = wK, this.parameters = iK, this.resolveRequest = pK, this.onDonePromise = aK, this.tearDownNotification = AK, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const XK = cK[wK];
        if (!XK) throw console.error(`No QTE implementation registered for type: ${wK}`), new Error(`No QTE implementation registered for type: ${wK}`);
        this.implementation = new XK(iK, (KK => {
          this.isCompleted = !0, this.resolveRequest(KK)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = aK.m.subscribe("QTEMouseState", (KK => {
          let {
            isDown: wK
          } = KK;
          this.isCompleted || this.implementation.handleMouseInput(wK)
        })), this.stopInputActions = (0, QK.i)((KK => {
          this.isCompleted || !vK.has(KK.action) && !(0, QK.e)(KK) || this.implementation.handleMouseInput(KK.down)
        })), this.tickSub = aK.m.subscribe("noaTick", (KK => {
          if (this.isCompleted) return;
          const wK = KK / 1e3;
          this.implementation.handleTick(wK)
        })), this.stopShellTicks = (0, rK.r)((() => {
          this.isCompleted || this.implementation.handleTick(VK.s / 1e3)
        }))
      }
      cleanup() {
        var KK, wK;
        this.mouseSub && (aK.m.unsubscribe(this.mouseSub), this.mouseSub = null), null === (KK = this.stopInputActions) || void 0 === KK || KK.call(this), this.stopInputActions = null, null === (wK = this.stopShellTicks) || void 0 === wK || wK.call(this), this.stopShellTicks = null, this.tickSub && (aK.m.unsubscribe(this.tickSub), this.tickSub = null)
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
    const jK = new pK.e,
      tK = new Map;
    let RK = null;
    const cK = {
      progressBar: class {
        constructor(KK, wK, iK) {
          var pK, aK, AK, XK;
          this.resolveRequest = wK, this.tearDownNotification = iK, this.progress = 0, this.ga = void 0, this.Ia = void 0, this.La = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const VK = KK;
          this.ga = null !== (pK = VK.ga) && void 0 !== pK ? pK : .075, this.Ia = null !== (aK = VK.Ia) && void 0 !== aK ? aK : 1, this.progress = null !== (AK = VK.qa) && void 0 !== AK ? AK : 30, this.La = null !== (XK = VK.La) && void 0 !== XK && XK, this.parameters = VK
        }
        handleMouseInput(KK) {
          KK && !this.isCompleted && (this.clickCount++, this.progress += this.Ia, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.ga, this.La && this.progress <= 0) this.complete(!1);
            else if (this.progress <= 0) this.progress = 0;
          else if (this.progress >= 100) return void this.complete(!0)
        }
        complete(KK) {
          this.isCompleted = !0, this.resolveRequest(KK)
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
        constructor(KK, wK, iK) {
          var pK;
          this.resolveRequest = wK, this.tearDownNotification = iK, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = KK, this.timeWindowMs = null !== (pK = this.parameters.Na) && void 0 !== pK ? pK : 3e3, this.startTime = Date.now()
        }
        handleMouseInput(KK) {
          if (!KK || this.isCompleted) return;
          Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
        }
        handleTick() {
          if (this.isCompleted) return;
          Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
        }
        complete(KK) {
          this.isCompleted = !0, this.resolveRequest(KK)
        }
        getState() {
          const KK = Date.now() - this.startTime,
            wK = Math.max(0, this.timeWindowMs - KK);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: wK,
              Na: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(KK, wK, iK) {
          var pK;
          this.resolveRequest = wK, this.tearDownNotification = iK, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const aK = KK;
          this.parameters = {
            ...aK,
            Ja: AK.b.clamp(aK.Ja, .05, 1)
          }, this.progress = null !== (pK = aK.qa) && void 0 !== pK ? pK : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        handleMouseInput(KK) {
          this.isMouseDown = KK
        }
        handleTick(KK) {
          this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(KK))
        }
        updateMover() {
          this.ticksUntilDirectionChange--, (this.ticksUntilDirectionChange <= 0 || Math.abs(this.moverPosition - this.moverTarget) < .02) && this.pickNewMoverTarget();
          const KK = Math.sign(this.moverTarget - this.moverPosition);
          this.moverPosition += KK * this.parameters.Ma * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const KK = AK.b.clamp(1 - .7 * this.parameters.Oa, 0, 1.4);
          return Math.floor(60 * KK + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.da : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = AK.b.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const KK = this.parameters.Ja / 2,
            wK = KK,
            iK = 1 - KK;
          this.catchZonePosition <= wK ? (this.catchZonePosition = wK, this.catchZoneVelocity = 0) : this.catchZonePosition >= iK && (this.catchZonePosition = iK, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const KK = this.parameters.Ja / 2;
          return this.moverPosition >= this.catchZonePosition - KK && this.moverPosition <= this.catchZonePosition + KK
        }
        updateProgress(KK) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.fa * KK : this.progress -= this.parameters.ea * KK, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.La && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
        }
        complete(KK) {
          this.isCompleted = !0, this.resolveRequest(KK)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              catchZonePosition: this.catchZonePosition,
              Ja: this.parameters.Ja,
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
        constructor(KK, wK, iK) {
          var pK, aK, XK, VK, rK;
          this.resolveRequest = wK, this.tearDownNotification = iK, this.startTime = void 0, this.speed = void 0, this.Fa = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const QK = KK;
          this.parameters = {
            ...QK,
            speed: null !== (pK = QK.speed) && void 0 !== pK ? pK : .5,
            Fa: AK.b.clamp(QK.Fa, .05, 1),
            label: null !== (aK = QK.label) && void 0 !== aK ? aK : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (XK = QK.icon) && void 0 !== XK ? XK : null,
            scale: null !== (VK = QK.scale) && void 0 !== VK ? VK : 1,
            rotation: null !== (rK = QK.rotation) && void 0 !== rK ? rK : 0
          }, this.speed = this.parameters.speed, this.Fa = this.parameters.Fa, this.startTime = Date.now()
        }
        handleMouseInput(KK) {
          if (KK) {
            this.updateMarkerPosition();
            const KK = Math.abs(this.markerPosition - .5) <= this.Fa / 2;
            this.complete(KK)
          }
        }
        handleTick() {
          this.isCompleted || this.updateMarkerPosition()
        }
        updateMarkerPosition() {
          const KK = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
          this.markerPosition = KK <= .5 ? 2 * KK : 2 - 2 * KK
        }
        complete(KK) {
          this.isCompleted = !0, this.resolveRequest(KK)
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
        constructor(KK, wK, iK) {
          this.resolveRequest = wK, this.tearDownNotification = iK, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = KK, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(KK) {
          if (!KK || this.isCompleted) return;
          const wK = this.getOuterCircleProgress();
          if (wK <= this.parameters.Sa && wK >= -this.parameters.Sa) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.ya) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, XK.K)(this.parameters.ma) && this.misses > this.parameters.ma ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.Sa && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.za
        }
        complete(KK) {
          this.isCompleted = !0, this.resolveRequest(KK)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              outerCircleProgress: this.getOuterCircleProgress(),
              successes: this.successes,
              ya: this.parameters.ya,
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

    function PK() {
      (0, WK.g)(VK.u.Qte, RK ? VK.u.Qte : 0), RK ? aK.m.OU("qteStateUpdated", RK.getState()) : aK.m.OU("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class uK {
      constructor(KK, wK) {
        this.resultPromise = KK, this.tearDownQTE = wK
      }
      static create(KK, wK, iK) {
        const pK = Promise.race([KK, wK]);
        return new uK(pK, iK)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class YK {
      static queueQTE(KK, wK, iK) {
        let pK, aK;
        const AK = new Promise((KK => {
            pK = KK
          })),
          XK = new Promise((KK => {
            aK = () => {
              KK("qteTornDown")
            }
          })),
          VK = Promise.race([AK, XK]).then((() => {})),
          rK = new UK(KK, wK, iK, aK, VK, pK);
        return tK.set(KK, rK), jK.enqueue(rK), RK || this.processNextQTE(), uK.create(AK, XK, aK)
      }
      static async processNextQTE() {
        if (RK || jK.isEmpty()) return void(jK.isEmpty() && RK && (RK = null, PK()));
        const KK = await jK.dequeue();
        if (!tK.has(KK.id)) return void await this.processNextQTE();
        tK.delete(KK.id);
        const wK = new sK(KK.id, KK.type, KK.parameters, KK.resolveRequest, KK.onDonePromise, KK.tearDownNotification);
        RK = wK, PK();
        try {
          await wK.waitUntilDone()
        } catch (iK) {
          console.error("Error while waiting for QTE to resolve:", iK.stack)
        }
        RK === wK && (RK.cleanup(), RK = null, PK()), await this.processNextQTE()
      }
      static cancelQTE(KK) {
        if (RK && RK.id === KK) return RK.tearDown(), RK = null, PK(), void this.processNextQTE();
        const wK = tK.get(KK);
        wK && (tK.delete(KK), wK.tearDownNotification())
      }
      static getCurrentState() {
        return RK ? RK.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        RK && (RK.tearDown(), RK = null), tK.forEach(((KK, wK) => {
          this.cancelQTE(wK)
        })), jK.emptyQueue(), tK.clear(), PK()
      }
    }
  },
  14166: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => AK
    });
    let pK = null,
      aK = null;

    function AK() {
      return pK ??= Promise.all([iK.e(312), iK.e(1)]).then((() => iK(44964))).then((KK => (aK = KK, KK)), (KK => {
        throw pK = null, KK
      })), pK
    }
  },
  13721: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => aK
    });
    var pK = iK(1545);

    function aK(KK, wK) {
      var iK, aK;
      try {
        const iK = (0, pK.d)();
        if ("function" === typeof iK) {
          const pK = new iK(KK, wK);
          if (pK.type === KK) return pK
        }
      } catch {}
      const AK = document.createEvent("Event");
      return AK.initEvent(KK, null !== (iK = null === wK || void 0 === wK ? void 0 : wK.bubbles) && void 0 !== iK && iK, null !== (aK = null === wK || void 0 === wK ? void 0 : wK.cancelable) && void 0 !== aK && aK), AK
    }
  },
  44820: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      attachPlayGameSources: () => xa,
      playGameSources: () => Za
    });
    var pK = iK(2742),
      aK = iK(43284),
      AK = iK(8627),
      XK = iK(42387),
      VK = iK(44796),
      rK = iK(5008),
      QK = iK(2765);

    function WK(KK) {
      return (0, rK.f)(QK.e.get("_spectatorHud"), KK, QK.e.get(KK))
    }
    var UK = iK(29),
      vK = iK(2778);
    const sK = (0, vK.m)((function() {
        var KK, wK, iK, pK;
        return {
          health: null !== (KK = WK("_health")) && void 0 !== KK ? KK : null,
          maxHealth: null !== (wK = WK("_totalMaxHealth")) && void 0 !== wK ? wK : null,
          shield: null !== (iK = WK("_shield")) && void 0 !== iK ? iK : null,
          maxShield: null !== (pK = WK("maxShield")) && void 0 !== pK ? pK : null
        }
      }), [], (0, vK.i)("_health", "_totalMaxHealth", "_shield", "maxShield", "_spectatorHud")),
      jK = [{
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

    function tK(KK, wK) {
      return jK[(KK ? 2 : 0) + (wK ? 1 : 0)]
    }
    const RK = (0, vK.m)((function() {
      var KK;
      return null !== (KK = WK("_aura")) && void 0 !== KK ? KK : null
    }), [], (0, vK.i)("_aura", "_spectatorHud"));
    const cK = (0, vK.b)("chatRemoved");
    class PK {
      constructor() {
        this.shown = null, this.needed = null, this.neededSince = 0
      }
      update(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const iK = this.shown;
        return KK !== this.needed && (this.needed = KK, this.neededSince = wK, null === KK && (this.shown = null)), this.shown !== this.needed && wK - this.neededSince > 200 && (this.shown = this.needed), this.shown !== iK
      }
    }

    function uK(KK) {
      return [{
        translationKey: `touchKeys:${KK}`
      }]
    }
    const YK = {
      open: uK("open"),
      close: uK("close"),
      milk: uK("milk"),
      shear: uK("shear"),
      tame: uK("tame"),
      feed: uK("feed"),
      ride: uK("ride")
    };
    var qK = iK(8645),
      gK = iK(8638),
      IK = iK(44443),
      LK = iK(44458),
      HK = iK(44826),
      hK = iK(44453);
    (0, hK.g)(qK.Qc.Chat, (KK => {
      if (KK.payloadKind !== gK.Gc.Msgpack) return;
      const wK = function(KK) {
        if (null === KK || "object" !== typeof KK || !("content" in KK)) return null;
        const {
          chatMsgId: wK,
          worldCodeLineId: iK,
          content: pK,
          chatterEId: aK,
          chatterObjectsToReplay: AK,
          worldCodeOutput: XK
        } = KK;
        return {
          serverChatMsgId: null !== wK && void 0 !== wK ? wK : void 0,
          worldCodeLineId: null !== iK && void 0 !== iK ? iK : void 0,
          content: pK,
          chatterEId: void 0 === aK || null === aK ? void 0 : String(aK),
          chatterObjectsToReplay: AK,
          worldCodeOutput: null !== XK && void 0 !== XK ? XK : void 0
        }
      }((0, IK.e)(KK.payload));
      null !== wK && UK.m.OU("chat", wK, !0)
    })), (0, hK.g)(qK.Qc.ChatRemoved, (KK => {
      if (KK.payloadKind === gK.Gc.Msgpack) {
        const {
          chatMsgId: wK
        } = (0, IK.e)(KK.payload);
        UK.m.OU("chatRemoved", wK, !0)
      }
    }));
    const NK = {
      chatReceived: (bK = function(KK) {
        var wK, iK, pK;
        return {
          id: KK,
          name: null !== (wK = HK.f.getName(KK)) && void 0 !== wK ? wK : null,
          local: (0, LK.d)() === KK,
          profileEffect: null !== (iK = null === (pK = (0, HK.j)(KK)) || void 0 === pK ? void 0 : pK.profileEffect) && void 0 !== iK ? iK : null
        }
      }, {
        watch: KK => (0, UK.o)("chat", (wK => {
          let {
            serverChatMsgId: iK,
            worldCodeLineId: pK,
            content: aK,
            chatterEId: AK,
            chatterObjectsToReplay: XK,
            worldCodeOutput: VK
          } = wK;
          null !== VK && void 0 !== VK && VK.consoleOnly || KK({
            serverChatMsgId: null !== iK && void 0 !== iK ? iK : null,
            worldCodeLineId: null !== pK && void 0 !== pK ? pK : null,
            content: aK,
            author: AK ? bK(AK) : null,
            hiddenFromReplay: !0 === XK
          })
        }))
      }),
      chatRemoved: cK
    };
    var bK;
    const CK = {
      sendChatMessage(KK) {
        var wK, iK;
        let {
          EX: pK,
          channelName: aK
        } = KK;
        return null !== (wK = null === (iK = (0, XK.j)()) || void 0 === iK ? void 0 : iK.clientApi.sendChat(pK, aK)) && void 0 !== wK && wK
      }
    };
    var DK = iK(866),
      JK = iK(44404),
      MK = iK(2708);
    const OK = [0, 0, 0],
      dK = {
        codeBlockClickable(KK) {
          var wK;
          const iK = (0, XK.j)();
          if (null === iK || void 0 === iK || !iK.isSessionLive) return !1;
          const pK = iK.api;
          if (0 !== (JK.r.playerFlags(pK.apiView, 0) & JK.rd.Crouching)) return !1;
          const aK = pK.queries.directorEntity(pK.localId) >= JK.pb.BYTES ? pK.memoryData(pK.scratch(), JK.pb.BYTES, 8, "the local player's DirectorEntity") : null;
          if (null === aK) return !1;
          for (let AK = 0; AK < 3; AK++) OK[AK] = JK.pb.feet(aK, 0, AK);
          return OK[1] += JK.pb.eyeHeight(aK, 0),
            function(KK, wK, iK) {
              return (0, MK.i)(KK, wK) < iK
            }(OK, KK, null !== (wK = QK.e.get("blockReach")) && void 0 !== wK ? wK : DK.k.Yj)
        }
      },
      fK = {
        clickCodeBlock(KK) {
          var wK;
          null === (wK = (0, XK.j)()) || void 0 === wK || wK.clickCodeBlock(KK)
        }
      };
    var eK = iK(44422),
      oK = iK(44829),
      FK = iK(140);
    const ZK = ["description", "label"];
    var xK = iK(8622),
      yK = iK(44434),
      zK = iK(44417),
      SK = iK(44436);

    function mK(KK) {
      if (null === KK) return null;
      const wK = [];
      for (const iK of KK) {
        const KK = Object.keys(iK)[0];
        if ("Kp" === KK) {
          const {
            str: KK,
            style: pK,
            clickableUrl: aK
          } = iK.Kp, AK = Object.keys(KK)[0], XK = KK[AK];
          "string" !== AK && "styledEntityName" !== AK && "styledTranslatedText" !== AK || wK.push({
            str: XK,
            style: pK,
            clickableUrl: aK
          })
        } else wK.push(iK[KK])
      }
      return wK
    }
    const TK = {
      screenPos(KK) {
        var wK, iK;
        return null !== (wK = null === (iK = (0, XK.j)()) || void 0 === iK ? void 0 : iK.renderFrame.projectWorldPosToScreenPos(KK)) && void 0 !== wK ? wK : {
          x: 0,
          y: 0
        }
      }
    };
    let GK = !1;

    function EK() {
      GK || (GK = !0, (0, hK.g)(qK.Qc.ProgressBarUpdate, (KK => {
        const wK = (0, SK.i)(KK);
        (0, SK.e)(wK) && UK.m.OU("progressBarUpdate", wK, !0)
      })), (0, hK.g)(yK.x, (KK => {
        const wK = (0, SK.g)(yK.x, KK);
        wK && UK.m.OU("middleScreenBarInitiate", {
          duration: wK.qX,
          gX: wK.gX,
          horizBarRemOffset: wK.IX
        }, !0)
      })), (0, hK.g)(qK.Qc.RemoveMiddleScreenBar, (() => {
        UK.m.OU("middleScreenBarRemove")
      })), (0, hK.g)(yK.jb, (KK => {
        const wK = (0, SK.g)(yK.jb, KK);
        if (wK) {
          var iK;
          const KK = wK.JA ? null === (iK = (0, XK.j)()) || void 0 === iK ? void 0 : iK.renderFrame.projectDirectionToScreenPos(wK.JA) : void 0;
          UK.m.OU("sendHitmarker", {
            DA: wK.DA,
            screenPos: KK
          }, !0)
        }
      })), (0, hK.g)(yK.ob, (KK => {
        const wK = (0, SK.g)(yK.ob, KK);
        if (wK) {
          const {
            id: KK,
            position: iK,
            style: pK,
            ja: aK,
            Ra: AK
          } = wK;
          UK.m.OU("setDirectionArrow", {
            id: KK,
            position: iK,
            style: pK,
            text: mK(aK),
            Ra: AK
          }, !0)
        }
      })), (0, hK.g)(yK.e, (KK => {
        const wK = (0, SK.g)(yK.e, KK);
        wK && UK.m.OU("clearDirectionArrow", {
          id: wK.id
        }, !0)
      })), (0, hK.g)(yK.p, (KK => {
        const wK = (0, SK.g)(yK.p, KK);
        wK && UK.m.OU("flyingMiddleMessage", {
          content: mK(wK.Bi),
          pp: wK.pp,
          ap: wK.ap
        }, !0)
      })), (0, hK.g)(qK.Qc.WorldVariation, (KK => {
        const wK = (0, SK.i)(KK);
        if ("string" === typeof wK) {
          const KK = wK === FK.f ? null : {
            message: `Currently loaded as variation: ${wK}`,
            type: "Warning"
          };
          UK.m.OU("showPermanentBottomMessage", KK, !0)
        }
      })), (0, hK.g)(yK.O, (KK => {
        const wK = (0, SK.g)(yK.O, KK);
        wK && function(KK, wK) {
          const {
            type: iK,
            params: pK
          } = function(KK) {
            const wK = KK.type;
            return {
              type: wK,
              params: KK[wK]
            }
          }(wK), aK = {
            ...pK
          };
          for (const AK of ZK) aK[AK] && (aK[AK] = mK(aK[AK]));
          xK.e.queueQTE(KK, iK, aK).getResult().then((wK => {
            var iK;
            "boolean" === typeof wK && (null === (iK = (0, XK.j)()) || void 0 === iK || iK.send(zK.c.QteResponse, {
              qteId: KK,
              qteResponse: wK
            }))
          }))
        }(wK.id, wK.ca)
      })), (0, hK.g)(yK.Z, (KK => {
        const wK = (0, SK.g)(yK.Z, KK);
        "number" === typeof wK && xK.e.cancelQTE(wK)
      })), (0, hK.c)((() => {
        xK.e.reset()
      })), (0, hK.f)((() => {
        xK.e.reset()
      })), (0, hK.g)(qK.Qc.EditItemCraftingRecipes, (KK => {
        const wK = (0, SK.i)(KK);
        (0, SK.e)(wK) && UK.m.OU("craftingRecipesEdited", {
          itemName: wK.craftingRecipeItemName,
          recipesForItem: wK.recipesForItem
        })
      })), (0, hK.g)(yK.X, (KK => {
        const wK = (0, SK.g)(yK.X, KK);
        wK && UK.m.OU("craftingRecipesEdited", {
          itemName: wK.rK,
          recipesForItem: []
        })
      })))
    }
    var kK = iK(26);
    const lK = [{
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

    function nK(KK) {
      return JK.r.playerFlags(KK.api.apiView, 0)
    }
    const BK = {
        freeCamera: (0, LK.b)((KK => () => {
          const wK = KK.isSessionLive && 0 !== (nK(KK) & JK.rd.FreeCamMoves),
            iK = KK.freeCameraAllowed() && null === kK.e.get("scriptedCameraFacing");
          return lK[(iK ? 2 : 0) + (wK ? 1 : 0)]
        }), lK[0], (KK => (0, AK.p)(KK)))
      },
      Kw = {
        setFreeCameraMovesFly: KK => {
          var wK;
          null === (wK = (0, XK.j)()) || void 0 === wK || wK.setFreeCameraMovesFly(KK)
        }
      },
      ww = {
        freeCameraPos: () => {
          const KK = (0, XK.j)();
          return null !== KK && void 0 !== KK && KK.isSessionLive && KK.renderFrame.hasView && 0 !== (nK(KK) & JK.rd.FreeCam) ? KK.renderFrame.cameraPosition : null
        }
      };
    var iw = iK(2722);
    let pw = !1,
      aw = !1;

    function Aw() {
      const KK = (0, XK.j)();
      if (null === KK || void 0 === KK || !KK.isSessionLive) return void(pw = !1);
      const wK = 0 !== (JK.r.playerFlags(KK.api.apiView, 0) & JK.rd.FreeCam);
      wK !== pw && (pw = wK, function(KK) {
        var wK, iK;
        const pK = (0, iw.n)(null !== (wK = null === (iK = iw.A.toggleFreeCam) || void 0 === iK ? void 0 : iK[0]) && void 0 !== wK ? wK : null);
        UK.m.OU("showBottomMessage", {
          message: `Free Camera ${KK?"Enabled":"Disabled"}${pK?` - Press ${pK} to toggle`:""}`,
          timeoutLength: 2e3,
          type: "Warning"
        })
      }(wK))
    }
    var Xw = iK(146),
      Vw = iK(10583);
    var rw = iK(44837),
      Qw = iK(44455);
    const Ww = {
      interactPrompt: null,
      blockText: null,
      neededTool: null
    };
    let Uw = "off";

    function vw(KK) {
      var wK;
      return null === KK ? null : {
        label: null !== (wK = (0, rw.b)(KK, "interactionPrompt")) && void 0 !== wK ? wK : null
      }
    }
    const sw = new Map([
      [JK.lc.Open, {
        label: YK.open
      }],
      [JK.lc.Close, {
        label: YK.close
      }],
      [JK.lc.Milk, {
        label: YK.milk
      }],
      [JK.lc.Shear, {
        label: YK.shear
      }],
      [JK.lc.Tame, {
        label: YK.tame
      }],
      [JK.lc.Feed, {
        label: YK.feed
      }],
      [JK.lc.Ride, {
        label: YK.ride
      }]
    ]);
    class jw {
      constructor() {
        this.target = Ww, this.jr = JK.Qc, this.optionName = null, this.pickaxe = new PK
      }
      read(KK) {
        var wK;
        const iK = JK.r.targetBlockId(KK.api.apiView, 0);
        iK !== this.jr && (this.jr = iK, this.optionName = iK === JK.Qc ? null : `${KK.tables.getMetaInfo(iK).rootName}CrosshairText`);
        const pK = null === this.optionName ? null : null !== (wK = KK.tables.getClientOption(this.optionName)) && void 0 !== wK ? wK : null;
        this.pickaxe.update(function(KK, wK) {
          var iK, pK, aK;
          if (0 === (JK.r.playerFlags(KK.api.apiView, 0) & JK.rd.Breaking) || wK === JK.Qc || 0 === wK) return null;
          const {
            tables: AK
          } = KK;
          if (!0 === AK.getClientOption("creative")) return null;
          const XK = AK.nameOfId(wK),
            VK = null === (iK = KK.items.held()) || void 0 === iK ? void 0 : iK.name,
            rK = null !== (pK = AK.getItemStat(XK, "harvestLevel")) && void 0 !== pK ? pK : 0;
          return (0, Xw.jc)({
            blockHarvestType: AK.getDefaultItemStat(XK, "harvestType"),
            blockHarvestLevel: AK.getDefaultItemStat(XK, "harvestLevel"),
            harvestLevel: rK,
            heldToolType: void 0 === VK ? void 0 : AK.getDefaultItemStat(VK, "harvests"),
            heldToolLevel: void 0 === VK ? void 0 : AK.getDefaultItemStat(VK, "level")
          }) && null !== (aK = Vw.i[rK]) && void 0 !== aK ? aK : null
        }(KK, iK)), KK.watchPromptPick(Uw);
        const aK = "touch" === Uw ? function(KK) {
          var wK;
          const iK = KK.interactLabel;
          return iK === JK.lc.Entity ? vw(KK.promptEntity) : iK === JK.lc.TameWith ? {
            label: (pK = KK.tables.nameOfId(KK.interactIcon), [{
              translationKey: "touchKeys:tameWith"
            }, " ", {
              icon: pK
            }])
          } : null !== (wK = sw.get(iK)) && void 0 !== wK ? wK : null;
          var pK
        }(KK) : vw(KK.promptEntity);
        return this.target = (0, vK.o)(this.target, {
          interactPrompt: aK,
          blockText: pK,
          neededTool: this.pickaxe.shown
        }), this.target
      }
    }
    let tw = null;
    const Rw = {
        current: () => {
          var KK, wK;
          return null !== (KK = null === (wK = tw) || void 0 === wK ? void 0 : wK.target) && void 0 !== KK ? KK : Ww
        },
        watch: KK => {
          let wK = null;
          const iK = (0, LK.g)((iK => {
            const pK = new jw;
            wK = pK, tw = pK;
            let aK = pK.read(iK);
            KK(aK);
            const XK = (0, AK.r)((() => {
              const wK = pK.read(iK);
              wK !== aK && (aK = wK, KK(wK))
            }));
            return () => {
              XK(), iK.watchPromptPick("off")
            }
          }));
          return () => {
            iK(), tw === wK && (tw = null)
          }
        }
      },
      Pw = new class {
        constructor() {
          let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          this.shown = 0, this.lastReadAt = 0, this.breakingSince = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY, this.settleMs = void 0, this.settleMs = KK
        }
        read(KK, wK, iK) {
          const pK = Math.max(this.lastReadAt, this.lastBreakingAt + 200),
            aK = Math.max(0, this.shown - Math.max(0, KK - pK) / 1500);
          if (wK) {
            KK - this.lastBreakingAt > 200 && (this.breakingSince = KK), this.lastBreakingAt = KK;
            const wK = Math.min(1, Math.max(0, iK));
            this.shown = KK - this.breakingSince < this.settleMs ? Math.min(aK, wK) : wK
          } else this.shown = aK;
          return this.lastReadAt = KK, this.shown
        }
        reset() {
          this.shown = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY
        }
      }(100);
    const uw = {
        health: sK,
        aura: RK,
        hotbar: Qw.b.states.hotbar,
        heldItemAim: Qw.b.states.heldItemAim,
        crouching: (0, LK.b)((KK => function(KK) {
          const wK = () => 0 !== (JK.r.playerFlags(KK.apiView, 0) & JK.rd.Crouching);
          return {
            current: wK,
            watch(KK) {
              let iK = wK();
              return (0, AK.p)((() => {
                const pK = wK();
                pK !== iK && (iK = pK, KK(pK))
              }))
            }
          }
        }(KK.api).current), !1, (KK => (0, AK.p)(KK))),
        flight: (0, LK.b)((KK => () => function(KK) {
          const wK = JK.r.playerFlags(KK.apiView, 0);
          return tK(0 !== (wK & JK.rd.CanFly), 0 !== (wK & JK.rd.Flying))
        }(KK.api)), tK(!1, !1), (KK => (0, AK.p)(KK))),
        gliderBoostFuel: (0, LK.b)((KK => () => JK.r.gliderBoostFuel(KK.api.apiView, 0)), 0, (KK => (0, AK.p)(KK))),
        crosshairTarget: Rw
      },
      Yw = {
        hotbarSlotRequested: Qw.b.events.hotbarSlotRequested,
        hotbarScrolled: Qw.b.events.hotbarScrolled,
        numberKeyPressed: Qw.b.events.numberKeyPressed,
        shotDamageToShow: (qw = KK => !0 === (0, rw.b)(KK, "showDamageAmounts"), {
          watch: KK => (0, UK.o)("shotPlayer", (wK => {
            let {
              playerId: iK,
              damage: pK,
              wasCrit: aK,
              distance: AK
            } = wK;
            qw(iK) && KK({
              damage: pK,
              wasCrit: aK,
              distance: AK
            })
          }))
        })
      };
    var qw;
    const gw = {
        selectHotbarSlot: Qw.b.commands.selectHotbarSlot,
        setCrosshairInteractPrompt: KK => {
          Uw = KK
        }
      },
      Iw = {
        momentumFrac: function() {
          var KK, wK, iK;
          const pK = (0, XK.j)(),
            aK = null === pK || void 0 === pK || null === (KK = pK.items.held()) || void 0 === KK || null === (wK = KK.attributes) || void 0 === wK || null === (iK = wK.customAttributes) || void 0 === iK ? void 0 : iK.enchantments;
          if (null === pK || null === aK || void 0 === aK || !aK.Momentum) return Pw.reset(), 0;
          const AK = pK.api.apiView,
            VK = 0 !== (JK.r.playerFlags(AK, 0) & JK.rd.Breaking);
          return Pw.read(performance.now(), VK, JK.r.momentumFrac(AK, 0))
        }
      };
    var Lw = iK(44410);
    const Hw = {
      lobbyManage(KK) {
        var wK;
        null === (wK = (0, XK.j)()) || void 0 === wK || wK.send(zK.c.LobbyManage, KK)
      }
    };
    var hw = iK(722),
      Nw = iK(42693),
      bw = iK(13815),
      Cw = iK(2190),
      Dw = iK(4964),
      Jw = iK(8654);
    let Mw = !1;

    function Ow(KK) {
      Mw = KK
    }

    function dw() {
      "inGame" !== kK.e.get("gameState") || (0, Cw.s)() || UK.m.OU("ctrlCrouchWithoutFullscreen")
    }
    let fw = !1;
    const ew = {
        OpenEmoteWheel: () => {
          Ow(!0), fw = !0, queueMicrotask((() => {
            fw && (fw = !1, UK.m.OU("requestEmoteWheelHoldOpen"))
          }))
        },
        ToggleFullCoordinateOverlay: () => {
          UK.m.OU("toggleFullCoordinateOverlay")
        },
        KeyYPressed: () => {
          (0, Nw.b)() || UK.m.OU("YKeyPressed")
        },
        KeyXPressed: () => {
          (0, Nw.b)() || UK.m.OU("XKeyPressed")
        },
        CtrlCrouch: dw,
        "primary-fire": () => {
          UK.m.OU("mouseState", {
            Zr: hw.c.DownFirePrimary,
            isDown: !0
          })
        },
        "alt-fire": () => {
          UK.m.OU("mouseState", {
            Zr: hw.c.DownFireSecondary,
            isDown: !0
          })
        },
        TouchHold: () => {
          UK.m.OU("mouseState", {
            Zr: hw.c.TouchDownLong,
            isDown: !0
          })
        }
      },
      ow = {
        OpenEmoteWheel: () => {
          Ow(!1), fw ? (fw = !1, (0, bw.e)() || UK.m.OU("requestEmoteWheelHoldOpen")) : UK.m.OU("requestEmoteWheelHoldRelease")
        },
        CtrlCrouch: dw,
        "primary-fire": () => {
          UK.m.OU("mouseState", {
            Zr: hw.c.UpFirePrimary,
            isDown: !1
          })
        },
        "alt-fire": () => {
          UK.m.OU("mouseState", {
            Zr: hw.c.UpFireSecondary,
            isDown: !1
          })
        },
        TouchDig: () => {
          UK.m.OU("mouseState", {
            Zr: hw.c.UpFirePrimary,
            isDown: !1
          })
        }
      };
    let Fw = !1;

    function Zw() {
      Fw || (Fw = !0, (0, Jw.i)((KK => {
        if ((0, aK.d)()) return;
        const wK = (0, Jw.e)(KK) ? "primary-fire" : KK.action;
        var iK;
        if (KK.down) {
          if (0 === (KK.flags & Dw.c.Synthetic)) {
            var pK;
            null === (pK = ew[wK]) || void 0 === pK || pK.call(ew)
          }
        } else null === (iK = ow[wK]) || void 0 === iK || iK.call(ow)
      })))
    }
    var xw = iK(438),
      yw = iK(1342),
      zw = iK(96),
      Sw = iK(5043),
      mw = iK(36),
      Tw = iK(44618),
      Gw = iK(44845),
      Ew = iK(1787),
      kw = iK(4986);
    let lw = !1;
    const nw = {
      sendCodeCollab(KK) {
        var wK;
        null === (wK = (0, XK.j)()) || void 0 === wK || wK.send(zK.c.CodeCollab, (0, zK.q)(KK), (0, kw.m)(KK))
      }
    };
    var Bw = iK(5063),
      Ki = iK(13721);
    let wi = null,
      ii = !1,
      ai = null;

    function Ai() {
      return "inGame" === kK.e.get("gameState") && !(0, Nw.b)()
    }
    const Xi = {
        OpenInventory: KK => {
          (0, Cw.O)(KK, "inventory", (0, Lw.l)())
        },
        OpenShop: KK => {
          wi && Ai() && (0, Cw.T)(KK, xw.q.SHOP, !wi.shopIsEmpty(QK.e.get("shopInfo")))
        },
        OpenLobbyLeaderboard: KK => {
          var wK, iK;
          Ai() && (0, Cw.U)(KK, (0, Bw.d)({
            lobbyLeaderboardInfo: QK.e.get("lobbyLeaderboardInfo"),
            lobbyManage: QK.e.get("lobbyManage")
          }), null !== (wK = null === (iK = wi) || void 0 === iK ? void 0 : iK.getClientGameLeaderboardKey()) && void 0 !== wK ? wK : null)
        },
        OpenTasksAndLeaderboard: KK => {
          var wK;
          const iK = null === (wK = wi) || void 0 === wK ? void 0 : wK.getClientGameMapKey();
          iK ? (0, Cw.Y)(KK, !0, iK) : (0, Cw.O)(KK, "retentionFeatures", !(!QK.e.get("_tasks") && !QK.e.get("_availableLeaderboards")))
        },
        OpenInviteLink: Sw.f,
        OpenCodeEditor: KK => {
          Ai() && function(KK) {
            const wK = (0, XK.j)(),
              iK = null !== wK && void 0 !== wK && wK.isSessionLive ? wK.api : null,
              pK = iK ? iK.yI(iK.localId) : null;
            (0, Cw._)(KK, null !== pK && (0, kw.i)((0, Ew.b)()), (() => {
              (0, kw.v)(pK, "key")
            }))
          }(KK)
        },
        HideUi: () => {
          UK.m.OU("showUi", !1)
        }
      },
      Vi = {
        HideUi: () => {
          UK.m.OU("showUi", !0)
        }
      };

    function ri() {
      ii || (ii = !0, iK.e(232).then((() => iK(65970))).then((KK => {
        wi = KK
      }), (KK => {
        console.error("[bloxd-wasm-client] the menu keys' checks did not load", KK)
      })), (0, Tw.K)((KK => {
        KK || !(0, Tw.h)() || (0, zw.isMobile)() || !mw.f.getItem("disableFullscreen") || (0, Cw.s)() || (yw.h.openEscMenu(), (0, Gw.g)())
      })), (0, Jw.i)((KK => {
        let {
          action: wK,
          down: iK,
          press: pK
        } = KK;
        var AK, XK;
        (0, aK.d)() || (iK ? null === (AK = Xi[wK]) || void 0 === AK || AK.call(Xi, function(KK) {
          var wK;
          if (0 === KK || (null === (wK = ai) || void 0 === wK ? void 0 : wK.press) !== KK) {
            const wK = {
              press: KK,
              event: (0, Ki.c)("inputAction")
            };
            ai = wK, queueMicrotask((() => {
              ai === wK && (ai = null)
            }))
          }
          return ai.event
        }(pK)) : null === (XK = Vi[wK]) || void 0 === XK || XK.call(Vi))
      })))
    }

    function Qi(KK) {
      let {
        taskId: wK,
        progress: iK
      } = KK;
      const pK = QK.e.get("_tasks");
      null !== pK && void 0 !== pK && pK[wK] && QK.e.apply({
        _tasks: {
          ...pK,
          [wK]: {
            ...pK[wK],
            progress: iK
          }
        }
      })
    }
    UK.m.subscribe("clientTaskProgress", (KK => {
      Qi(KK)
    }));
    var Wi = iK(710),
      Ui = iK(110),
      vi = iK(1777),
      si = iK(2029),
      ji = iK(42668);
    var ti = iK(1854),
      Ri = iK(1552);
    const ci = new Map;

    function Pi() {
      UK.m.OU("clearUiRequests");
      for (const KK of ci.values()) KK.tearDownNotification();
      ci.clear()
    }
    const ui = {
      completeTask(KK) {
        var wK;
        null === (wK = (0, XK.j)()) || void 0 === wK || wK.send(zK.c.CompleteTask, (0, zK.u)(KK))
      },
      setServerCookie(KK) {
        var wK;
        let {
          key: iK,
          value: pK
        } = KK;
        null === (wK = (0, XK.j)()) || void 0 === wK || wK.send(zK.c.GeneralCookieSet, (0, zK.E)({
          qr: iK,
          gr: pK
        }))
      },
      achievementRequest(KK) {
        var wK;
        null === (wK = (0, XK.j)()) || void 0 === wK || wK.send(zK.c.AchievementRequest, (0, zK.g)(JSON.stringify(KK)))
      },
      answerUiRequest(KK) {
        var wK;
        let {
          id: iK,
          accepted: pK
        } = KK;
        null === (wK = (0, XK.j)()) || void 0 === wK || wK.send(zK.c.UiRequestResp, (0, zK.X)({
          pV: iK,
          aV: pK,
          AV: 5
        }))
      },
      chooseRewardedAd(KK) {
        var wK;
        let {
          id: iK,
          accepted: pK
        } = KK;
        null === (wK = (0, XK.j)()) || void 0 === wK || wK.send(zK.c.UiRequestResponded, (0, zK.T)({
          id: iK,
          accepted: pK
        }))
      },
      answerCreatorPurchase(KK) {
        var wK;
        null === (wK = (0, XK.j)()) || void 0 === wK || wK.send(zK.c.CreatorPurchaseAnswer, (0, zK.y)(KK))
      },
      requestLeaderboard(KK) {
        var wK;
        let {
          category: iK,
          timeframe: pK,
          seeTop: aK
        } = KK;
        null === (wK = (0, XK.j)()) || void 0 === wK || wK.send(zK.c.LeaderboardRequest, {
          category: iK,
          timeframe: pK,
          seeTop: aK
        })
      }
    };
    let Yi = !1;

    function qi() {
      Yi || (Yi = !0, (0, hK.g)(yK.j, (KK => {
        const wK = (0, SK.g)(yK.j, KK);
        "string" === typeof wK && Promise.resolve().then((() => iK(5317))).then((KK => {
          let {
            onCosmeticPackGranted: iK
          } = KK;
          iK(wK)
        }))
      })), (0, hK.g)(yK.lb, (KK => {
        const wK = (0, SK.g)(yK.lb, KK);
        "number" === typeof wK && UK.m.OU("serverUpdating", Date.now() + wK, !0)
      })), (0, hK.g)(yK.L, (KK => {
        const wK = (0, SK.g)(yK.L, KK);
        if ((0, SK.e)(wK)) {
          const {
            Qa: KK,
            Wa: iK
          } = wK;
          ! function(KK) {
            let {
              Qa: wK,
              Wa: iK
            } = KK;
            const pK = null !== wK && void 0 !== wK ? wK : (0, Ew.b)().gameNameWithVariation;
            (0, Wi.y)(pK) && ((0, ji.h)(), (0, vi.kb)((() => {
              console.log("Received matchmaking order from game server to game", wK), (0, kK.p)("inGameReplay"), (0, si.navigatePreserveSearch)((0, Ui.d)(pK, null !== iK && void 0 !== iK ? iK : void 0))
            }), "video_start"))
          }({
            Qa: "string" === typeof KK ? KK : null,
            Wa: "string" === typeof iK ? iK : null
          })
        }
      })), (0, hK.g)(qK.Qc.NewUiRequest, (KK => {
        const wK = (0, SK.i)(KK);
        (0, SK.e)(wK) && "number" === typeof wK.id && (0, SK.e)(wK.clientParameters) && function(KK, wK) {
          UK.m.OU("newUiRequest", {
            id: KK,
            clientParameters: wK
          }, !0)
        }(wK.id, wK.clientParameters)
      })), (0, hK.g)(yK.bb, (KK => {
        const wK = (0, SK.g)(yK.bb, KK);
        "number" === typeof wK && function(KK) {
          UK.m.OU("removeUiRequest", KK, !0);
          const wK = ci.get(KK);
          wK && (wK.tearDownNotification(), ci.delete(KK))
        }(wK)
      })), (0, hK.f)(Pi), (0, hK.g)(qK.Qc.UiRequestPopup, (KK => {
        const wK = (0, SK.i)(KK);
        if ((0, SK.e)(wK) && "number" === typeof wK.id && ("string" === typeof wK.text || (0, SK.e)(wK.text) && "string" === typeof wK.text.translationKey)) {
          const KK = wK.id;
          ! function(KK, wK, iK, aK) {
            const AK = "string" === typeof wK ? {
                translationKey: wK
              } : wK,
              XK = ti.NotificationProvider.showPromptPopup({
                title: AK.translationKey,
                textOpts: {
                  title: (0, Ri.k)(AK.params, pK.gameBridge.latest("hiddenPlayerNames"))
                },
                confirmText: "general:yes",
                cancelText: "general:no",
                tone: iK ? "destructive" : "default",
                unlockPointerKey: "uiRequestPopup"
              });
            ci.set(KK, XK), XK.getResult().then((wK => {
              ci.delete(KK), "notificationTornDown" !== wK && aK(wK)
            }))
          }(KK, wK.text, !0 === wK.destructive, (wK => {
            ui.answerUiRequest({
              id: KK,
              accepted: wK
            })
          }))
        }
      })), (0, hK.g)(qK.Qc.TopRightHelper, (KK => {
        const wK = (0, SK.i)(KK);
        void 0 !== wK && UK.m.OU("TopRightHelper", wK, !0)
      })), (0, hK.g)(qK.Qc.TaskProgress, (KK => {
        const wK = (0, SK.i)(KK);
        (0, SK.e)(wK) && "string" === typeof wK.taskId && "number" === typeof wK.progress && Qi({
          taskId: wK.taskId,
          progress: wK.progress
        })
      })))
    }
    const gi = DK.k.cj / 2,
      Ii = [gi, -gi, -gi, -gi, gi, gi, -gi, gi],
      Li = [0, 0, 0];

    function Hi(KK, wK, iK) {
      for (let pK = 0; pK < KK.length; pK += 2)
        if (KK[pK] === wK && KK[pK + 1] === iK) return !0;
      return !1
    }
    const Ni = {
      blocksStandingOn: function() {
        const KK = (0, XK.j)();
        if (null === KK) return [];
        const {
          api: wK,
          chunks: iK,
          tables: pK
        } = KK;
        if (!wK.readPosition(wK.localId, Li)) return [];
        const [aK, AK, VK] = Li, rK = Math.ceil(AK) - 1, QK = [], WK = [];
        for (let XK = 0; XK < Ii.length; XK += 2) {
          const KK = aK + Ii[XK],
            wK = VK + Ii[XK + 1];
          if (Number.isInteger(KK) || Number.isInteger(wK)) continue;
          const AK = Math.floor(KK),
            UK = Math.floor(wK);
          if (Hi(WK, AK, UK)) continue;
          const vK = iK.jr(AK, rK, UK);
          pK.isSolidBlockId(vK) && (WK.push(AK, UK), QK.push(pK.nameOfId(vK)))
        }
        return QK
      },
      dropAhead: function() {
        const KK = (0, XK.j)();
        return null !== KK && 0 !== (JK.r.playerFlags(KK.api.apiView, 0) & JK.rd.DropAhead)
      }
    };
    var bi = iK(43097),
      Ci = iK(44573),
      Di = iK(11045),
      Ji = iK(44467);
    const Mi = new Set(["replayLoad", "replaySave", "replaySaveAs", "replayTimelineZoomIn", "replayTimelineZoomOut"]),
      Oi = new Set(["replaySkipBack", "replaySkipForward", "replaySpeedUp", "replaySpeedDown", "replayRecordKeyframe"]);

    function di() {
      const KK = new Set;
      return {
        add: wK => (KK.add(wK), () => {
          KK.delete(wK)
        }),
        fire() {
          for (const wK of KK) wK()
        }
      }
    }
    const fi = Object.freeze([]);

    function ei(KK, wK) {
      let iK, {
        rereads: pK,
        followLocalId: aK
      } = wK;
      const XK = () => (iK = (0, vK.o)(iK, KK()), iK);
      return {
        current: XK,
        watch(KK) {
          const wK = (0, HK.c)((wK => {
            pK(wK) && KK(XK())
          }));
          if (!aK) return wK;
          let iK = (0, LK.d)();
          const VK = (0, AK.r)((() => {
            const wK = (0, LK.d)();
            wK !== iK && (iK = wK, KK(XK()))
          }));
          return () => {
            wK(), VK()
          }
        }
      }
    }
    const oi = {
        players: ei((function() {
          const KK = HK.f.ids(),
            wK = {};
          for (const AK of KK) {
            var iK, pK, aK;
            wK[AK] = {
              name: null !== (iK = HK.f.getName(AK)) && void 0 !== iK ? iK : null,
              ranks: null !== (pK = HK.f.getSetting(AK, "ranks")) && void 0 !== pK ? pK : fi,
              cosmetics: null !== (aK = (0, HK.j)(AK)) && void 0 !== aK ? aK : null
            }
          }
          return {
            ids: KK,
            byId: wK,
            localId: (0, LK.d)()
          }
        }), {
          rereads: KK => "roster" !== KK.kind || KK.members || KK.settings.has("ranks"),
          followLocalId: !0
        }),
        lobbyLeaderboardRows: ei((function() {
          const KK = {};
          for (const aK of HK.f.ids()) {
            var wK, iK, pK;
            KK[aK] = {
              colour: null !== (wK = HK.f.getSetting(aK, "colorInLobbyLeaderboard")) && void 0 !== wK ? wK : null,
              values: null !== (iK = HK.f.getSetting(aK, "lobbyLeaderboardValues")) && void 0 !== iK ? iK : null,
              tags: null !== (pK = HK.f.getSetting(aK, "lobbyLeaderboardTags")) && void 0 !== pK ? pK : null
            }
          }
          return KK
        }), {
          rereads: function(KK) {
            if ("roster" !== KK.kind) return "reset" === KK.kind;
            const {
              members: wK,
              settings: iK
            } = KK;
            return wK || iK.has("colorInLobbyLeaderboard") || iK.has("lobbyLeaderboardValues") || iK.has("lobbyLeaderboardTags")
          },
          followLocalId: !1
        })
      },
      Fi = {
        cosmeticsUpdated: {
          watch: KK => (0, HK.c)((wK => {
            if ("cosmetics" !== wK.kind) return;
            const iK = (0, LK.d)();
            KK(wK.updates.map((KK => {
              let {
                Ka: wK,
                wa: pK,
                ia: aK
              } = KK;
              return {
                local: wK === iK,
                wa: pK,
                ia: aK
              }
            })))
          }))
        }
      };
    var Zi = iK(6393),
      xi = iK(2477),
      yi = iK(1193),
      zi = iK(44685);
    let Si = !1,
      mi = null;
    var Ti = iK(39829),
      Gi = iK(42947);
    const Ei = {
      setShopOpen(KK) {
        var wK;
        null === (wK = (0, XK.j)()) || void 0 === wK || wK.send(zK.c.ShopMenuChanged, (0, zK.Q)(KK))
      },
      buyShopItem(KK) {
        var wK;
        let {
          categoryKey: iK,
          itemKey: pK,
          userInput: aK
        } = KK;
        null === (wK = (0, XK.j)()) || void 0 === wK || wK.send(zK.c.ItemBought, {
          categoryKey: iK,
          itemKey: pK,
          shopVersion: QK.e.get("_shopVersion"),
          userInput: aK
        })
      },
      saveBedwarsQuickBuy(KK) {
        var wK;
        let {
          pins: iK
        } = KK;
        null === (wK = (0, XK.j)()) || void 0 === wK || wK.clientApi.sendMessageToServer(Ti.d, {
          bedwarsQuickBuyPins: iK
        })
      },
      setLobbyPromoShown(KK) {
        var wK;
        null === (wK = (0, XK.j)()) || void 0 === wK || wK.clientApi.sendMessageToServer(Gi.i, {
          shown: KK
        })
      }
    };
    let ki = !1;
    var li = iK(8414);
    const ni = Dw.u.LookFrozen | Dw.u.ClicksSuppressed;

    function Bi(KK, wK) {
      var iK;
      null !== (iK = (0, XK.j)()) && void 0 !== iK && iK.send(KK, wK) || console.warn(`[bloxd-wasm-client] message ${KK} not sent: no live game or the core's command ring is full`)
    }(0, hK.g)(yK.sb, (KK => {
      const wK = (0, SK.g)(yK.sb, KK);
      void 0 !== wK && UK.m.OU("setDiscordReportKey", wK)
    }));
    const Kp = {
      ignorePlayer(KK) {
        Bi(zK.c.IgnoreUser, (0, zK.F)({
          lX: KK
        }))
      },
      reportPlayer(KK) {
        let {
          playerId: wK,
          chatMsgId: iK,
          contextChatMsgIds: pK,
          policy: aK,
          details: AK
        } = KK;
        Bi(zK.c.UserReport, (0, zK.gb)({
          Pr: wK,
          ur: iK,
          policy: aK,
          vr: AK,
          Yr: pK
        }))
      },
      reportWorldCodeChat(KK) {
        let {
          chatMsgId: wK,
          policy: iK,
          details: pK
        } = KK;
        Bi(zK.c.UserReport, (0, zK.gb)({
          Pr: "",
          ur: wK,
          policy: iK,
          vr: pK,
          Yr: []
        }))
      },
      requestDiscordReportKey(KK) {
        Bi(zK.c.ReqDiscordReportKey, (0, zK.N)(KK))
      },
      reportLobbyOrGame(KK) {
        let {
          target: wK,
          policy: iK,
          details: pK
        } = KK;
        "customGame" === wK ? Bi(zK.c.CustomGameReport, (0, zK.A)({
          policy: iK,
          vr: pK
        })) : Bi(zK.c.LobbyReport, (0, zK.G)({
          policy: iK,
          vr: pK
        }))
      },
      updateMyCosmetic(KK) {
        Bi(zK.c.UpdateMyCosmetic, (0, zK.fb)(KK))
      },
      holdEmoteWheel(KK) {
        !KK || Mw ? (0, li.g)(ni, KK ? ni : 0) : UK.m.OU("requestEmoteWheelHoldRelease")
      }
    };
    var wp = iK(44853),
      ip = iK(10591);
    const pp = [0, 0, 0],
      ap = [0, 0, 0],
      Ap = [0, 0, 0],
      Xp = {
        blockAtViewPoint(KK) {
          let {
            x: wK,
            y: iK
          } = KK;
          const pK = (0, XK.j)();
          if (null === pK || void 0 === pK || !pK.renderFrame.hasView) return null;
          const {
            renderFrame: aK,
            clientApi: AK,
            api: VK
          } = pK;
          let rK = 0;
          return function(KK, wK, iK, pK, aK, AK) {
            const XK = [Math.floor(wK[0]), Math.floor(wK[1]), Math.floor(wK[2])],
              VK = [0, 0, 0],
              rK = [1 / 0, 1 / 0, 1 / 0],
              QK = [1 / 0, 1 / 0, 1 / 0];
            for (let vK = 0; vK < 3; vK++) VK[vK] = Math.sign(iK[vK]), 0 !== VK[vK] && (QK[vK] = Math.abs(1 / iK[vK]), rK[vK] = (XK[vK] + (VK[vK] > 0 ? 1 : 0) - wK[vK]) / iK[vK]);
            let WK = 0,
              UK = Math.abs(iK[0]) > Math.abs(iK[1]) ? 0 : 1;
            for (Math.abs(iK[2]) > Math.abs(iK[UK]) && (UK = 2); WK <= pK;) {
              if (KK(XK[0], XK[1], XK[2])) return aK[0] = XK[0], aK[1] = XK[1], aK[2] = XK[2], AK[0] = 0, AK[1] = 0, AK[2] = 0, AK[UK] = -VK[UK], !0;
              UK = rK[0] < rK[1] ? 0 : 1, rK[2] < rK[UK] && (UK = 2), WK = rK[UK], XK[UK] += VK[UK], rK[UK] += QK[UK]
            }
            return !1
          }(((KK, wK, iK) => (rK = AK.getBlockId(KK, wK, iK), 0 !== rK)), aK.cameraPosition, function(KK, wK, iK, pK) {
            const aK = 2 * wK - 1,
              AK = 1 - 2 * iK,
              XK = KK(0) - aK * KK(3),
              VK = KK(4) - aK * KK(7),
              rK = KK(8) - aK * KK(11),
              QK = KK(1) - AK * KK(3),
              WK = KK(5) - AK * KK(7),
              UK = KK(9) - AK * KK(11);
            pK[0] = VK * UK - rK * WK, pK[1] = rK * QK - XK * UK, pK[2] = XK * WK - VK * QK;
            const vK = pK[0] * KK(3) + pK[1] * KK(7) + pK[2] * KK(11) < 0 ? -1 : 1,
              sK = Math.hypot(pK[0], pK[1], pK[2]) * vK;
            return pK[0] /= sK, pK[1] /= sK, pK[2] /= sK, pK
          }((KK => JK.r.viewProj(VK.apiView, 0, KK)), wK, iK, pp), 128, ap, Ap) ? {
            pos: [ap[0], ap[1], ap[2]],
            normal: [Ap[0], Ap[1], Ap[2]],
            name: (0, ip.h)(rK)
          } : null
        }
      },
      Vp = {
        setBlockHighlight(KK) {
          var wK;
          null === (wK = (0, XK.j)()) || void 0 === wK || wK.setBlockHighlight(KK)
        }
      };
    var rp = iK(2751),
      Qp = iK(44706),
      Wp = iK(44665),
      Up = iK(44858),
      vp = iK(2921),
      sp = iK(896);
    const jp = {
        icon: ".EntireInventoryWrapper .InvenBodyRight .InvenItem .DrawnBlockIcon",
        fallbackRem: 4,
        asked: new Set
      },
      tp = {
        icon: ".EntireInventoryWrapper .LazyLoadedItemWrapper .InvenItem .DrawnBlockIcon",
        fallbackRem: .9 * jp.fallbackRem,
        asked: new Set
      },
      Rp = 2e3,
      cp = 4;
    let Pp = [],
      Yp = !1,
      qp = !1,
      gp = !1;
    const Ip = new Set,
      Lp = [];
    let Hp = 0,
      hp = null;

    function Np() {
      return Yp && (0, Qp.l)()
    }

    function bp() {
      let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pK.gameBridge.latest("inventory");
      if (gp && !qp) {
        for (const iK of KK.player) {
          var wK;
          if (null !== iK) Cp(null !== (wK = iK.icon) && void 0 !== wK ? wK : iK.name, jp)
        }
        for (const KK of [...JK.I, ...Pp]) Cp(KK, tp);
        Jp()
      }
    }

    function Cp(KK, wK) {
      wK.asked.has(KK) || Ip.has(KK) || ("model" === pK.gameBridge.lookup("itemIcon", KK).kind ? (wK.asked.add(KK), Lp.push({
        name: KK,
        slot: wK
      })) : Ip.add(KK))
    }

    function Dp(KK) {
      Pp = KK, bp()
    }

    function Jp() {
      !gp || qp || null !== hp || 0 === Lp.length || Hp >= cp || (hp = (0, sp.f)((() => {
        hp = null;
        const KK = Lp.shift();
        void 0 !== KK && gp && (Hp++, async function(KK, wK) {
          var iK, aK;
          if (await (0, Qp.t)(), !gp) return void wK.asked.delete(KK);
          if (!(0, Qp.l)()) return void(qp = !0);
          const AK = window.devicePixelRatio,
            XK = null !== (iK = null === (aK = document.querySelector(wK.icon)) || void 0 === aK ? void 0 : aK.getBoundingClientRect().width) && void 0 !== iK ? iK : 0,
            VK = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
            rK = Math.round((XK > 0 ? XK : wK.fallbackRem * VK) * AK);
          try {
            await pK.gameBridge.query("blockIcon", {
              name: KK,
              size: rK,
              lineWidth: (0, vp.e)(AK)
            }) || wK.asked.delete(KK)
          } catch {
            wK.asked.delete(KK)
          }
        }(KK.name, KK.slot).finally((() => {
          Hp--, Jp()
        })), Jp())
      }), {
        timeoutMs: Rp
      }))
    }
    var Mp = iK(10580),
      Op = iK(8681);
    const dp = "particle-",
      fp = new Set(Op.d);

    function ep(KK) {
      return fp.has(KK)
    }
    var op = iK(44862),
      Fp = iK(6918),
      Zp = iK(6927);
    let xp = null,
      yp = null;

    function zp(KK) {
      const wK = KK.startsWith(Zp.i),
        iK = KK.startsWith(Zp.j),
        [pK, aK = pK, AK = pK] = (wK ? KK.slice(Zp.i.length) : iK ? KK.slice(Zp.j.length) : KK).split(Zp.g);
      return {
        top: pK,
        left: aK,
        right: AK,
        half: wK,
        pane: iK
      }
    }

    function Sp(KK) {
      const wK = null === xp ? void 0 : (0, Fp.b)(KK),
        iK = void 0 === wK ? 0 : xp.codes[wK];
      return 0 === iK ? void 0 : xp.pool[iK - 1]
    }
    var mp = iK(6916),
      Tp = iK(14166);
    let Gp = null,
      Ep = null;

    function kp(KK) {
      var wK, iK;
      return null !== (wK = null === (iK = Ep) || void 0 === iK ? void 0 : iK.drawnBlockModelIconUrl(KK)) && void 0 !== wK ? wK : null
    }
    var lp = iK(44613),
      np = iK(44729);
    let Bp = null,
      Ka = !1,
      wa = null,
      ia = null,
      pa = null;

    function aa() {
      return Bp ??= iK.e(9).then((() => iK(40069))).then((KK => (Ka && (Ka = !1, (0, rp.b)()), {
        rotated: KK.rotatedBlockTextures,
        animated: KK.animatedBlockTextures,
        layout: KK
      })), (KK => (Bp = null, Ka = !0, console.warn("[bloxd-wasm-client] the built block atlas did not load, so block icons with no file of their own stay blank", KK), null))), Bp
    }
    async function Aa() {
      if (null === wa) {
        ia ??= async function() {
          try {
            const [KK, wK] = await Promise.all([aa(), (0, lp.b)()]);
            null !== KK && (wa = new np.b(wK, KK.layout))
          } catch (KK) {
            console.warn("[blockIcon] icons draw from texture files: the built atlas's texture names did not load", KK)
          }
        }();
        const KK = ia;
        pa ??= new Promise((wK => {
          const iK = setTimeout(wK, 250);
          KK.then((() => {
            clearTimeout(iK), wK()
          }))
        })), await pa
      }
      return wa
    }
    var Xa = iK(42161),
      Va = iK(42187);
    const ra = "item:";
    let Qa = null,
      Wa = null,
      Ua = null,
      va = !1;

    function sa() {
      return va || (va = !0, (Gp ??= iK.e(3).then((() => iK(65987))).then((KK => (Ep = KK, !0)), (KK => (console.warn("Block model icons failed to load, so model blocks show their flat sprite", KK), !1))), Gp).then((KK => {
        KK && (0, rp.b)()
      }))), Ua ??= Promise.all([(0, mp.e)(), (yp ??= iK.e(0).then((() => iK(65982))).then((KK => {
        let {
          BLOCK_FACE_RUNS: wK,
          BLOCK_FACES: iK,
          MAX_FACE_ITEM_ID: pK
        } = KK;
        xp = {
          codes: (0, Zp.y)(wK, pK + 1),
          pool: iK.split(Zp.u).map(zp)
        }
      }), (KK => {
        throw yp = null, KK
      })), yp), (0, Va.d)(), iK.e(291).then((() => iK(39822)))]).then((KK => {
        let [, , wK, iK] = KK;
        wK.followBundledTextures(), Qa = wK, Wa = iK, (0, rp.b)()
      }), (KK => {
        Ua = null, console.warn("[bloxd-wasm-client] the item icon tables did not load, so item icons stay blank", KK)
      })), Ua
    }

    function ja(KK) {
      var wK, iK;
      return null !== (wK = null === (iK = (0, Xa.l)()) || void 0 === iK ? void 0 : iK.textureUrl(KK)) && void 0 !== wK ? wK : Qa.itemSpriteUrl(KK)
    }

    function ta(KK) {
      var wK, iK;
      return null !== (wK = null === (iK = (0, Xa.l)()) || void 0 === iK ? void 0 : iK.textureUrl(KK)) && void 0 !== wK ? wK : null
    }

    function Ra(KK) {
      var wK;
      return null !== (wK = ta(KK)) && void 0 !== wK ? wK : Qa.blockTextureUrl(KK)
    }

    function ca(KK) {
      var wK;
      return null !== (wK = (0, mp.c)(KK)) && void 0 !== wK ? wK : KK
    }

    function Pa(KK) {
      const wK = (0, Xa.l)();
      return null !== wK && (null !== wK.textureUrl(ca(KK)) || function(KK) {
        var wK, iK;
        return null !== (wK = null === (iK = Ep) || void 0 === iK ? void 0 : iK.blockModelIconModels(KK)) && void 0 !== wK ? wK : [KK]
      }(KK).some((KK => null !== wK.modelUrl(KK))))
    }

    function ua(KK) {
      return void 0 !== (0, Fp.b)(KK) ? KK : /^[1-9][0-9]*$/.test(KK) ? (0, Fp.f)(Number(KK)) : void 0
    }

    function Ya(KK) {
      var wK;
      if (KK.startsWith(ra)) {
        var iK;
        const wK = (0, mp.c)(KK.slice(5));
        return null !== (iK = void 0 === wK ? null : ja(wK)) && void 0 !== iK ? iK : Qa.notFoundUrl()
      }
      return null !== (wK = Qa.particleUrl(KK)) && void 0 !== wK ? wK : Qa.notFoundUrl()
    }

    function qa(KK, wK) {
      let {
        half: iK,
        pane: pK
      } = wK;
      return pK ? "PaneBlock" : "StairsBlock" === KK ? KK : iK ? "SlabBlock" : "CubeBlock"
    }
    const ga = {
        async blockIcon(KK) {
          var wK;
          let {
            name: iK,
            size: pK,
            lineWidth: aK
          } = KK;
          await sa();
          const AK = null !== (wK = ua(iK)) && void 0 !== wK ? wK : iK,
            XK = function(KK, wK, iK) {
              return null !== Ep && Ep.hasBlockModelIcon(KK) ? Ep.getBlockModelIconUrl(KK, wK, iK) : null
            }(AK, pK, aK);
          if (null !== XK) return XK;
          const VK = Sp(AK),
            rK = (0, Fp.b)(AK),
            QK = void 0 === rK || null === Wa ? void 0 : Wa.itemTypeNameOf(rK);
          if (null === Qa || void 0 === VK) return "";
          const WK = await Aa(),
            UK = [VK.top, VK.left, VK.right].some((KK => null === Ra(KK))),
            vK = UK ? await aa() : null;
          if (UK && null === vK) return "";
          const sK = KK => {
              var wK;
              const iK = ta(KK);
              if (null !== iK) return iK;
              const pK = function(KK, wK) {
                var iK, pK, aK;
                return null !== (iK = null !== (pK = null !== (aK = Ra(KK)) && void 0 !== aK ? aK : null === wK || void 0 === wK ? void 0 : wK.rotated[KK]) && void 0 !== pK ? pK : null === wK || void 0 === wK ? void 0 : wK.animated[KK]) && void 0 !== iK ? iK : Qa.notFoundUrl()
              }(KK, vK);
              return null !== (wK = null === WK || void 0 === WK ? void 0 : WK.cell(KK, pK)) && void 0 !== wK ? wK : pK
            },
            jK = {
              top: sK(VK.top),
              left: sK(VK.left),
              right: sK(VK.right),
              itemType: qa(QK, VK)
            },
            tK = (0, Xa.h)(),
            RK = 0 === tK ? AK : `${AK}#${tK}`;
          return (await (0, Tp.b)()).drawBlockIconUrl(RK, pK, aK, (() => jK))
        }
      },
      Ia = {
        itemIcon: function(KK) {
          var wK, iK, aK, AK;
          if (null === Qa) return sa(), pK.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(KK);
          if (ep(KK)) return {
            kind: "icon",
            url: null !== (iK = null !== (aK = null === (AK = (0, Xa.l)()) || void 0 === AK ? void 0 : AK.textureUrl(KK)) && void 0 !== aK ? aK : Qa.ingameIconUrl(KK)) && void 0 !== iK ? iK : Qa.notFoundUrl()
          };
          if (KK.startsWith(dp)) return {
            kind: "icon",
            url: Ya(KK.slice(9))
          };
          if (0 === (0, Fp.i)()) return (0, op.c)(), pK.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(KK);
          const XK = null !== (wK = ua(KK)) && void 0 !== wK ? wK : KK,
            VK = (0, Fp.b)(XK),
            rK = void 0 === VK ? void 0 : Wa.itemTypeNameOf(VK);
          if (void 0 !== Sp(XK)) return {
            kind: "drawnBlock"
          };
          const QK = function(KK) {
            var wK;
            return null !== (wK = ja(ca(KK))) && void 0 !== wK ? wK : Qa.notFoundUrl()
          }(XK);
          if (function(KK) {
              return null !== Ep && Ep.hasBlockModelIcon(KK)
            }(XK) && !Pa(XK)) return {
            kind: "model",
            url: QK,
            drawn: kp(XK)
          };
          if ("Gun" === rK) return {
            kind: "gun",
            url: QK
          };
          if (void 0 !== VK && "GrayscaleArmour" === Wa.itemTypeOf(VK) || Object.hasOwn(Mp.c, XK)) {
            var WK;
            const wK = null !== (WK = (0, Mp.d)(KK)) && void 0 !== WK ? WK : (0, Mp.d)(XK);
            if (wK) return {
              kind: "item",
              url: QK,
              tint: wK
            }
          }
          return {
            kind: "item",
            url: QK
          }
        },
        hasIcon: function(KK) {
          return void 0 !== ua(KK) || ep(KK) || KK.startsWith(dp)
        },
        isItemName: function(KK) {
          return void 0 !== ua(KK)
        }
      };
    var La = iK(3178);
    let Ha = !1,
      ha = null;

    function Na() {
      UK.m.subscribe("gamePlayable", (() => {
        !async function() {
          const KK = "static/media/itemsprites.517792f38297d544.bin";
          if (void 0 === KK || Ha || null !== (0, La.l)()) return;
          Ha = !0;
          try {
            const [wK, {
              readItemSpriteSheet: pK
            }, {
              PacedItemSprites: aK
            }, {
              gunzipped: AK
            }, XK] = await Promise.all([ba(`${iK.p}${KK}`), iK.e(52).then((() => iK(65996))), iK.e(52).then((() => iK(66002))), iK.e(361).then((() => iK(55226))), (0, Va.d)()]);
            ha = new aK(pK(await AK(wK))), XK.answerFromItemSpriteSheet(ha), (0, kK.l)(kK.e.get("gameState")) || ha.resume()
          } catch (wK) {
            Ha = !1, console.warn("[bloxd-wasm-client] the item sprite sheet did not load (the next join fetches it again)", wK)
          }
        }()
      })), UK.m.subscribe("appManagerUpdated|gameState", (KK => {
        var wK, iK;
        (0, kK.l)(KK) ? null === (wK = ha) || void 0 === wK || wK.pause(): null === (iK = ha) || void 0 === iK || iK.resume()
      }))
    }
    async function ba(KK) {
      const wK = await fetch(KK);
      if (!wK.ok) throw new Error(`HTTP ${wK.status}`);
      return new Uint8Array(await wK.arrayBuffer())
    }

    function Ca() {
      (0, pK.installPageSources)({
        commands: {
          ...pK.DEFAULT_CLIENT_PAGE_SOURCES.commands,
          setChunkAddDistance: Wp.m,
          prewarmCreativeIcons: Dp
        },
        queries: ga,
        lookups: {
          ...pK.DEFAULT_CLIENT_PAGE_SOURCES.lookups,
          ...Ia,
          uL: Wp.h,
          drawCallStats: Up.j,
          iconsDrawAhead: Np
        }
      }), (0, rp.b)(), sa(), (0, zw.isWebKit)() || (0, Qp.t)(), Yp || (Yp = !0, UK.m.subscribe("gameJoined", (() => {
        var KK;
        gp = !1, null === (KK = hp) || void 0 === KK || KK(), hp = null;
        for (const {
            name: wK,
            slot: iK
          }
          of Lp.splice(0)) iK.asked.delete(wK)
      })), UK.m.subscribe("gamePlayable", (() => {
        gp = !0, bp()
      })), pK.gameBridge.subscribe("inventory", bp), pK.gameBridge.subscribe("itemIconsVersion", (() => {
        Ip.clear(), bp()
      }))), Na()
    }
    var Da = iK(420),
      Ja = iK(44867);

    function Ma(KK) {
      return KK.map(Math.floor).join(" ")
    }

    function Oa(KK) {
      return null === KK.amount || 1 === KK.amount ? KK.name : `${KK.amount} ${KK.name}`
    }
    var da = iK(44474);

    function fa(KK) {
      var wK, iK, pK;
      if (!KK) return da.h;
      const aK = KK.playerFeet();
      if (!aK) return "The player isn't in the world yet, so nothing in it can be seen.";
      const {
        slots: AK,
        heldSlot: XK
      } = KK.inventory();
      return function(KK) {
        const wK = [];
        null !== KK.game && wK.push(`Game: ${KK.game}.`);
        const iK = null === KK.health ? "" : `, health ${Math.round(KK.health)}${null===KK.maxHealth?"":` of ${Math.round(KK.maxHealth)}`}`;
        wK.push(`The player (the creator) stands at ${Ma(KK.position)}${iK}, ${KK.creative?"in":"not in"} creative mode.`);
        const pK = KK.slots[KK.heldSlot];
        wK.push(pK ? `Holding (slot ${KK.heldSlot}): ${Oa(pK)}.` : `Holding nothing (slot ${KK.heldSlot} is empty).`);
        const aK = KK.slots.flatMap(((KK, wK) => KK ? [`slot ${wK}: ${Oa(KK)}`] : []));
        wK.push(aK.length > 0 ? `Inventory: ${aK.join(", ")}.` : "Inventory: empty.");
        const AK = wK => Math.hypot(wK.position[0] - KK.position[0], wK.position[1] - KK.position[1], wK.position[2] - KK.position[2]),
          XK = [...KK.nearby].sort(((KK, wK) => AK(KK) - AK(wK)));
        if (0 === XK.length) wK.push("No other players or mobs are near enough to see.");
        else {
          wK.push("Near them, nearest first:");
          for (const KK of XK.slice(0, 20)) {
            const iK = "player" === KK.kind ? `player "${KK.name||"?"}"` : KK.name && KK.name !== KK.kind ? `${KK.kind} "${KK.name}"` : KK.kind,
              pK = Math.round(AK(KK));
            wK.push(`- ${iK} at ${Ma(KK.position)}, ${pK} block${1===pK?"":"s"} away`)
          }
          XK.length > 20 && wK.push(`- and ${XK.length-20} more further away`)
        }
        return KK.droppedItems > 0 && wK.push(`${KK.droppedItems} dropped item${1===KK.droppedItems?" is":"s are"} on the ground nearby.`), wK.join("\n")
      }({
        game: null !== (wK = (0, Ew.b)().gameNameWithVariation) && void 0 !== wK ? wK : null,
        position: aK,
        health: null !== (iK = QK.e.get("_health")) && void 0 !== iK ? iK : null,
        maxHealth: null !== (pK = QK.e.get("_totalMaxHealth")) && void 0 !== pK ? pK : null,
        creative: !0 === QK.e.get("creative"),
        heldSlot: XK,
        slots: AK,
        nearby: KK.nearby(),
        droppedItems: KK.droppedItems()
      })
    }

    function ea(KK) {
      if (null === KK || void 0 === KK || !KK.isCoreRunning) return null;
      const {
        api: wK,
        chunks: iK,
        items: pK,
        tables: aK
      } = KK;
      return {
        playerFeet() {
          const KK = wK.yI(wK.localId);
          return null !== KK && void 0 !== KK && KK.every(Number.isFinite) ? KK : null
        },
        chunkBlocks: KK => iK.isLoaded(KK[0], KK[1], KK[2]) ? (KK, wK, pK) => iK.jr(KK, wK, pK) : null,
        blockName: KK => aK.nameOfId(KK),
        inventory: () => ({
          slots: pK.playerItems().map((KK => KK ? {
            name: KK.name,
            amount: KK.amount
          } : null)),
          heldSlot: pK.selectedSlot
        }),
        nearby() {
          const iK = [];
          for (let aK = 0; aK < wK.idStr.length; aK++) {
            var pK;
            const AK = wK.idStr[aK],
              XK = wK.serverIds[aK],
              VK = wK.kinds[aK];
            if (null === AK || wK.isLocal(XK) || VK >>> JK.c !== JK.n.Lifeform) continue;
            const rK = wK.yI(XK),
              QK = Da.j[VK & JK.e];
            rK && void 0 !== QK && iK.push({
              kind: "Player" === QK ? "player" : QK,
              name: null !== (pK = KK.clientApi.getEntityName(AK)) && void 0 !== pK ? pK : null,
              position: rK
            })
          }
          return iK
        },
        droppedItems() {
          let KK = 0;
          for (let iK = 0; iK < wK.idStr.length; iK++) null !== wK.idStr[iK] && wK.kinds[iK] >>> JK.c === JK.n.Item && KK++;
          return KK
        }
      }
    }
    const oa = {
        worldCodeAiChunk: KK => Promise.resolve(function(KK, wK) {
          if (!KK) return da.d;
          const iK = KK.playerFeet();
          if (!iK) return "The player isn't in the world yet, so no blocks can be seen.";
          const pK = DK.k.TU,
            aK = (0, Ja.h)(null !== wK && void 0 !== wK ? wK : iK, pK),
            AK = KK.chunkBlocks(aK);
          return AK ? (0, Ja.b)(aK, pK, ((wK, iK, pK) => {
            const aK = AK(wK, iK, pK);
            return 0 === aK ? null : KK.blockName(aK).split("|")[0]
          }), iK) : `The chunk from ${aK.join(" ")} isn't loaded: only chunks near the player are. The player's feet are at ${iK.map(Math.floor).join(" ")}.`
        }(ea((0, XK.j)()), KK)),
        worldCodeAiGameState: () => Promise.resolve(fa(ea((0, XK.j)())))
      },
      Fa = function(KK) {
        const wK = di(),
          pK = di(),
          aK = new Set,
          AK = new Set,
          XK = () => {
            var wK, iK;
            return null !== (wK = null === (iK = KK.runtime()) || void 0 === iK ? void 0 : iK.currentViewer) && void 0 !== wK ? wK : null
          };
        let VK = null,
          rK = null;
        const QK = (KK, wK) => ({
            current: KK,
            watch(iK) {
              let pK = KK();
              return wK.add((() => {
                const wK = KK();
                wK !== pK && (pK = wK, iK(wK))
              }))
            }
          }),
          WK = KK => ({
            watch: wK => (KK.add(wK), () => {
              KK.delete(wK)
            })
          }),
          sK = KK => {
            const wK = XK(),
              iK = null === wK || void 0 === wK ? void 0 : wK.view;
            wK && iK && wK.seek(Math.max(0, Math.min(iK.totalTicks - 1, iK.wv + KK * gK.Vd)))
          },
          jK = {
            replay: QK((() => {
              var KK;
              const wK = XK(),
                iK = null !== (KK = null === wK || void 0 === wK ? void 0 : wK.view) && void 0 !== KK ? KK : null;
              return null === wK || null === iK || iK.state === gK.Fd.None ? (VK = null, null) : (VK = (0, vK.o)(VK, {
                id: wK.id,
                wv: iK.wv,
                totalTicks: iK.totalTicks,
                Ov: gK.Vd,
                playing: iK.state === gK.Fd.Playing,
                speed: iK.speed,
                cameraMode: iK.cameraMode,
                freecam: "freecam" === iK.cameraMode
              }), VK)
            }), wK),
            replayEdits: QK((() => {
              var KK;
              const wK = XK(),
                iK = null !== (KK = null === wK || void 0 === wK ? void 0 : wK.view) && void 0 !== KK ? KK : null;
              return null === wK || null === iK || iK.state === gK.Fd.None ? (rK = null, null) : (rK = (0, vK.o)(rK, {
                cameraKeyframes: [...wK.keyframes],
                playbackMark: iK.mark,
                fileName: wK.fileName,
                unsavedChanges: wK.unsavedChanges,
                suggestSaveAs: wK.suggestSaveAs
              }), rK)
            }), wK),
            replayRecorder: QK((() => {
              var wK, iK;
              return null !== (wK = null === (iK = KK.runtime()) || void 0 === iK ? void 0 : iK.recorder.current) && void 0 !== wK ? wK : Ji.e.states.replayRecorder.current()
            }), pK),
            replayVideoExporting: {
              current: Ci.b,
              watch: KK => (0, UK.o)("replayViewer|videoExportChanged", (() => {
                KK((0, Ci.b)())
              }))
            }
          },
          tK = {
            replayUiActionRequested: WK(AK),
            replayViewerRequested: WK(aK)
          },
          RK = KK => {
            for (const wK of aK) wK(KK)
          },
          cK = () => {
            var pK;
            !0 === (null === (pK = XK()) || void 0 === pK ? void 0 : pK.isOpen) && Promise.all([iK.e(139), iK.e(94)]).then((() => iK(65973))).then((iK => {
              let {
                startWasmReplayVideoExport: pK
              } = iK;
              return pK({
                viewer: XK,
                canvas: () => {
                  var wK, iK;
                  return null !== (wK = null === (iK = KK.canvas) || void 0 === iK ? void 0 : iK.call(KK)) && void 0 !== wK ? wK : null
                },
                watchViewer: wK.add,
                requestViewer: RK
              })
            }), (KK => {
              console.error("Couldn't load the video export", KK), ti.NotificationProvider.showAlertPopup({
                title: "Video export failed",
                subtitle: "Check your connection, then try again."
              })
            })).catch((KK => {
              console.error("The video export failed", KK)
            }))
          },
          PK = {
            replayAction(KK) {
              if ((0, Ci.b)()) return;
              const wK = XK();
              switch (KK) {
                case "replaySkipBack":
                  sK(-1);
                  break;
                case "replaySkipForward":
                  sK(1);
                  break;
                case "replaySpeedUp":
                case "replaySpeedDown":
                  null !== wK && void 0 !== wK && wK.view && wK.setSpeed((0, bi.g)(wK.view.speed, "replaySpeedUp" === KK ? "up" : "down"));
                  break;
                case "replayRecordKeyframe":
                  null === wK || void 0 === wK || wK.addKeyframe()
              }
            },
            setReplayPlaying(KK) {
              var wK, iK;
              (0, Ci.b)() || (KK ? null === (wK = XK()) || void 0 === wK || wK.play() : null === (iK = XK()) || void 0 === iK || iK.pause())
            },
            seekReplay(KK) {
              var wK;
              let {
                wv: iK,
                ignorePlaybackMark: pK
              } = KK;
              null === (wK = XK()) || void 0 === wK || wK.seek(iK, null !== pK && void 0 !== pK && pK)
            },
            setReplayCameraMode(KK) {
              var wK;
              null === (wK = XK()) || void 0 === wK || wK.setCameraMode(KK)
            },
            syncReplayCameraMode() {},
            setReplayCameraKeyframe(KK) {
              var wK;
              null === (wK = XK()) || void 0 === wK || wK.setKeyframe(KK)
            },
            moveReplayCameraKeyframe(KK) {
              var wK;
              let {
                from: iK,
                to: pK
              } = KK;
              null === (wK = XK()) || void 0 === wK || wK.moveKeyframe(iK, pK)
            },
            deleteReplayCameraKeyframes(KK) {
              var wK;
              let {
                start: iK,
                end: pK
              } = KK;
              null === (wK = XK()) || void 0 === wK || wK.deleteKeyframes(iK, pK)
            },
            setReplayPlaybackMark(KK) {
              var wK;
              null === (wK = XK()) || void 0 === wK || wK.setMark(KK)
            },
            playReplayFromStart() {
              var KK;
              null === (KK = XK()) || void 0 === KK || KK.playFromStart()
            },
            cropReplay(KK) {
              var wK, iK;
              let {
                start: pK,
                end: aK
              } = KK;
              return !(0, Ci.b)() && (null !== (wK = null === (iK = XK()) || void 0 === iK ? void 0 : iK.crop(pK, aK)) && void 0 !== wK && wK)
            },
            holdReplayForShaderPackFailure(KK) {
              const wK = XK();
              wK && (wK.holdForShaderPackFailure(), function(KK) {
                iK.e(166).then((() => iK(42657))).then((wK => {
                  let {
                    shaderPackPage: iK
                  } = wK;
                  iK.block(KK)
                })).catch((KK => {
                  console.warn("[bloxd-wasm-client] the shader pack could not be blocked", KK)
                }))
              }(KK))
            },
            exportReplayVideo() {
              cK()
            },
            toggleRecording() {
              var wK;
              null === (wK = KK.runtime()) || void 0 === wK || wK.recorder.toggleRecording()
            },
            saveClip() {
              var wK;
              null === (wK = KK.runtime()) || void 0 === wK || wK.recorder.saveClip()
            },
            setRecorderPrefs(wK) {
              var iK;
              let {
                clipping: pK,
                clipSeconds: aK
              } = wK;
              null === (iK = KK.runtime()) || void 0 === iK || iK.recorder.setPrefs(pK, aK)
            },
            setReplayViewerOpen(wK) {
              var iK;
              (0, Nw.c)(wK) && (null === (iK = KK.runtime()) || void 0 === iK || iK.recorder.viewerShown(wK))
            },
            recordFlyingMiddleText(wK) {
              var iK;
              let {
                content: pK,
                pp: aK,
                angle: AK,
                ap: XK
              } = wK;
              null === (iK = KK.runtime()) || void 0 === iK || iK.recorder.recordFlyingText(JSON.stringify(pK), aK, AK, XK)
            },
            dragReplayCamera(wK) {
              var iK;
              let {
                dx: pK,
                dy: aK
              } = wK;
              null === (iK = KK.freecam()) || void 0 === iK || iK.drag(pK, aK)
            },
            moveReplayFreecam(wK) {
              var iK;
              null === (iK = KK.freecam()) || void 0 === iK || iK.move(wK)
            },
            holdReplayFreecamVertical(wK) {
              var iK;
              let {
                action: pK,
                held: aK
              } = wK;
              null === (iK = KK.freecam()) || void 0 === iK || iK.holdVertical(pK, aK)
            }
          },
          uK = KK => {
            var wK;
            const iK = XK(),
              pK = null !== (wK = null === iK || void 0 === iK ? void 0 : iK.view) && void 0 !== wK ? wK : null;
            Mi.has(KK) ? (KK => {
              for (const wK of AK) wK(KK)
            })(KK) : Oi.has(KK) ? PK.replayAction(KK) : "replayPlayPause" === KK ? iK && pK && pK.state !== gK.Fd.None && PK.setReplayPlaying(pK.state !== gK.Fd.Playing) : "replayChangeCameraMode" === KK ? null === iK || void 0 === iK || iK.cycleCameraMode() : "replayExit" === KK ? !0 === (null === iK || void 0 === iK ? void 0 : iK.inPlayback) && (0, Ew.p)((0, Di.e)()) : "replayExportVideo" === KK && cK()
          };
        let YK = !1;
        return {
          states: jK,
          events: tK,
          commands: PK,
          lookups: {
            replayCamera() {
              var wK, iK, pK;
              return !0 !== (null === (wK = XK()) || void 0 === wK ? void 0 : wK.isOpen) ? null : null !== (iK = null === (pK = KK.cameraView) || void 0 === pK ? void 0 : pK.call(KK)) && void 0 !== iK ? iK : null
            },
            leaveGameReloadsPage() {
              var KK;
              return !0 === (null === (KK = XK()) || void 0 === KK ? void 0 : KK.inPlayback)
            }
          },
          feed: {
            viewerChanged: () => {
              var KK;
              const iK = !0 === (null === (KK = XK()) || void 0 === KK ? void 0 : KK.inPlayback);
              iK !== YK && (YK = iK, UK.m.OU("connectedGameChanged")), wK.fire()
            },
            recorderChanged: pK.fire,
            keyDown: KK => {
              var wK;
              switch (KK) {
                case "recordGame":
                  return void PK.toggleRecording();
                case "recordClip":
                  return void((0, Nw.b)() || PK.saveClip())
              }(0, Ci.b)() || ("replayViewerOpen" !== KK ? KK.startsWith("replay") && ((0, Nw.b)() || !0 === (null === (wK = XK()) || void 0 === wK ? void 0 : wK.inPlayback)) && uK(KK) : RK("toggle"))
            }
          }
        }
      }({
        runtime: aK.p,
        cameraView: () => {
          var KK;
          const wK = null === (KK = (0, XK.j)()) || void 0 === KK ? void 0 : KK.renderFrame;
          if (!wK) return null;
          const [iK, pK, aK] = wK.cameraPosition, [AK, VK, rK] = wK.cameraDirection;
          return {
            position: [iK, pK, aK],
            direction: [AK, VK, rK]
          }
        },
        canvas: () => {
          var KK, wK, iK;
          return null !== (KK = null === (wK = (iK = (0, AK.E)()).canvas) || void 0 === wK ? void 0 : wK.call(iK)) && void 0 !== KK ? KK : null
        },
        freecam: aK.o
      }),
      Za = {
        states: {
          ...uw,
          ...Lw.k,
          ...Fa.states,
          ...oi,
          ...BK
        },
        events: {
          ...Yw,
          ...NK,
          ...Lw.d,
          ...oK.b,
          ...wp.g,
          ...Fa.events,
          ...Fi,
          ...eK.h
        },
        commands: {
          ...fK,
          ...gw,
          ...CK,
          ...Lw.b,
          ...ui,
          ...Kp,
          ...eK.e,
          ...nw,
          ...Fa.commands,
          ...Ei,
          ...Kw,
          ...Vp,
          ...Hw
        },
        queries: {
          ...Lw.g,
          ...oa
        },
        lookups: {
          ...Iw,
          ...TK,
          ...wp.i,
          ...Fa.lookups,
          ...dK,
          ...Ni,
          ...Xp,
          ...ww
        }
      };

    function xa() {
      (0, VK.i)(hK.k), (0, aK.s)(Fa.feed), (0, oK.e)(), qi(), ki || (ki = !0, (0, hK.g)(yK.s, (KK => {
        const wK = (0, SK.g)(yK.s, KK);
        (0, SK.e)(wK) && UK.m.OU("showShopFromServer", {
          toggle: wK.QK,
          WK: wK.WK
        }, !0)
      })), (0, hK.g)(qK.Qc.OverShopInfo, (KK => {
        const wK = (0, SK.i)(KK);
        (0, SK.e)(wK) && UK.m.OU("overShopInfo", wK.info, !0)
      })), (0, hK.g)(qK.Qc.ShowShopTutorial, (() => {
        UK.m.OU("showShopTutorial", null, !0)
      }))), Si || (Si = !0, (0, hK.c)((() => {
        var KK;
        (0, Zi.resetLeaveEvents)(), null === (KK = mi) || void 0 === KK || KK(), mi = (0, hK.b)() ? (0, yi.r)(hK.b) : null, (0, hK.b)() || UK.m.aY()
      })), (0, hK.g)(qK.Qc.SetCookie, (KK => {
        const wK = (0, SK.i)(KK),
          iK = (0, Ew.b)().gameNameWithVariation;
        (0, SK.e)(wK) && "string" === typeof wK.key && null !== iK && (0, xi.setCookie)(iK, wK.key, wK.value)
      })), (0, hK.g)(qK.Qc.LeaveValues, (KK => {
        const wK = (0, SK.i)(KK);
        if ((0, SK.e)(wK) && "string" === typeof wK.leaveEventType) {
          const {
            leaveEventType: KK,
            category: iK,
            subCategory: pK,
            value: aK
          } = wK;
          (0, Zi.updateLeaveValue)({
            leaveEventType: KK,
            category: iK,
            subCategory: pK,
            value: aK
          })
        }
      })), (0, hK.g)(qK.Qc.CustomAnalyticsEvent, (KK => {
        const wK = (0, SK.i)(KK);
        if ((0, SK.e)(wK) && "string" === typeof wK.cat1) {
          const {
            cat1: KK,
            cat2: iK,
            cat3: pK,
            value: aK
          } = wK;
          (0, Zi.logCustomAnalyticsEvent)({
            cat1: KK,
            cat2: iK,
            cat3: pK,
            value: aK
          })
        }
      })), (0, hK.g)(qK.Qc.ProgressionEvent, (KK => {
        const wK = (0, SK.i)(KK);
        if ((0, SK.e)(wK)) {
          const {
            type: KK,
            location1: iK,
            location2: pK,
            location3: aK,
            score: AK
          } = wK;
          (0, Zi.logProgressionEvent)({
            type: KK,
            location1: iK,
            location2: pK,
            location3: aK,
            score: AK
          })
        }
      })), (0, hK.g)(qK.Qc.ResourceEvent, (KK => {
        const wK = (0, SK.i)(KK);
        if ((0, SK.e)(wK)) {
          const {
            type: KK,
            resourceType: iK,
            amount: pK,
            category: aK,
            itemName: AK
          } = wK;
          (0, Zi.logResourceEvent)({
            type: KK,
            resourceType: iK,
            amount: pK,
            category: aK,
            itemName: AK
          })
        }
      })), (0, hK.g)(qK.Qc.LeaderboardResponse, (KK => {
        const wK = (0, SK.i)(KK);
        if ((0, SK.e)(wK)) {
          const {
            category: KK,
            timeframe: iK,
            seeTop: pK,
            data: aK
          } = wK;
          UK.m.OU("leaderboardResponse", {
            category: KK,
            timeframe: iK,
            seeTop: pK,
            data: aK
          })
        }
      })), (0, hK.g)(yK.B, (KK => {
        const wK = (0, SK.g)(yK.B, KK);
        "string" === typeof wK && (0, zi.d)(KK.conn, wK)
      })), (0, hK.g)(yK.F, (KK => {
        const wK = (0, SK.g)(yK.F, KK);
        "string" === typeof wK && console.error(`[logErrorToConsole]: ${wK}`)
      }))), EK(), (0, wp.c)(), lw || (lw = !0, (0, hK.g)(yK.f, (KK => {
        const wK = (0, SK.g)(yK.f, KK);
        void 0 !== wK && (0, kw.w)(wK)
      }))), ri(), Zw(), aw || (aw = !0, (0, AK.p)(Aw)), pK.gameBridge.attach(Za), Ca()
    }
  },
  42187: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => XK,
      d: () => VK
    });
    var pK = iK(42192);
    let aK = null,
      AK = null;

    function XK() {
      return aK ??= iK.e(87).then((() => iK(45065))).catch((KK => {
        throw aK = null, KK
      })), aK
    }

    function VK() {
      return AK ??= Promise.all([XK(), (0, pK.g)()]).then((KK => {
        let [wK] = KK;
        return wK
      }), (KK => {
        throw AK = null, KK
      })), AK
    }
  },
  10580: (KK, wK, iK) => {
    function pK(KK) {
      let wK = AK[KK];
      const iK = KK.split(" ");
      if (iK.splice(iK.length - 2, 2), iK.length > 0) {
        const KK = iK.join(" "),
          pK = aK[KK];
        pK && (wK = pK)
      }
      return wK
    }
    iK.d(wK, {
      c: () => AK,
      d: () => pK
    });
    const aK = {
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
      AK = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  42947: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => XK,
      c: () => aK,
      f: () => AK,
      i: () => VK,
      k: () => rK
    });
    var pK = iK(722);
    const aK = "Plugin|LobbyPromo|Offer",
      AK = "Plugin|LobbyPromo|Open",
      XK = "Plugin|LobbyPromo|Close",
      VK = "lobbyPromoShown";

    function rK(KK) {
      if (null === KK || "object" !== typeof KK) return null;
      const wK = KK.pack;
      return (0, pK.J)(wK) ? {
        pack: wK
      } : null
    }
  },
  10752: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => pK
    });
    const pK = {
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
  39829: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => pK,
      g: () => aK
    });
    const pK = "bedwarsQuickBuy",
      aK = ["damage", "protection", "generator"]
  },
  8681: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => pK
    });
    const pK = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);