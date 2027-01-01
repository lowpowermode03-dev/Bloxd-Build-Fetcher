export const id = 65;
export const ids = [65];
export const modules = {
  45137: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => kC,
      h: () => cC,
      l: () => wC
    });
    const IC = 6e3;

    function wC(CC, FC) {
      return [Math.floor(CC[0] / FC) * FC, Math.floor(CC[1] / FC) * FC, Math.floor(CC[2] / FC) * FC]
    }

    function cC(CC) {
      const FC = (null !== CC && void 0 !== CC ? CC : "").match(/-?\d+(?:\.\d+)?/g);
      return FC && FC.length >= 3 ? [Number(FC[0]), Number(FC[1]), Number(FC[2])] : null
    }

    function gC(CC, FC) {
      return CC === FC ? String(CC) : `${CC}-${FC}`
    }

    function yC(CC, FC, zC, IC) {
      const wC = [];
      let cC = new Map;
      for (let gC = CC[2]; gC < CC[2] + FC; gC++) {
        const yC = new Map;
        let kC = CC[0];
        for (; kC < CC[0] + FC;) {
          const wC = IC(kC, zC, gC);
          let GC = kC;
          for (; GC + 1 < CC[0] + FC && IC(GC + 1, zC, gC) === wC;) GC++;
          if (null !== wC) {
            const CC = `${kC} ${GC} ${wC}`,
              FC = cC.get(CC);
            FC ? (FC.z1 = gC, cC.delete(CC), yC.set(CC, FC)) : yC.set(CC, {
              x0: kC,
              x1: GC,
              z0: gC,
              z1: gC,
              name: wC
            })
          }
          kC = GC + 1
        }
        wC.push(...cC.values()), cC = yC
      }
      return wC.push(...cC.values()), wC.sort(((CC, FC) => CC.z0 - FC.z0 || CC.x0 - FC.x0)).map((CC => `x${gC(CC.x0,CC.x1)} z${gC(CC.z0,CC.z1)} ${CC.name}`))
    }

    function kC(CC, FC, zC, wC) {
      let cC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : IC;
      const kC = [CC[0] + FC - 1, CC[1] + FC - 1, CC[2] + FC - 1],
        GC = null !== wC && wC.every(((FC, zC) => Math.floor(FC) >= CC[zC] && Math.floor(FC) <= kC[zC])),
        vC = [`The chunk from ${CC.join(" ")} to ${kC.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
      null !== wC && vC.push(`The player's feet are at ${wC.map(Math.floor).join(" ")}, ${GC?"in this chunk":"outside this chunk"}.`);
      const pC = [];
      for (let IC = CC[1]; IC <= kC[1]; IC++) {
        const wC = yC(CC, FC, IC, zC).join("; "),
          cC = pC[pC.length - 1];
        (null === cC || void 0 === cC ? void 0 : cC.boxes) === wC ? cC.to = IC : pC.push({
          from: IC,
          to: IC,
          boxes: wC
        })
      }
      const nC = pC.filter((CC => "" !== CC.boxes));
      0 === nC.length && vC.push("It is all air.");
      let MC = vC.join("\n").length;
      for (const IC of nC) {
        const CC = `y${gC(IC.from,IC.to)}: ${IC.boxes}`;
        if (MC += CC.length + 1, MC > cC) {
          vC.push(`Cut short: the layers from y${IC.from} up aren't shown, as there are too many blocks.`);
          break
        }
        vC.push(CC)
      }
      return vC.join("\n")
    }
  },
  13889: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => wC
    });
    var IC = zC(29);

    function wC() {
      return !IC.b.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  43403: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => gC,
      e: () => cC,
      g: () => wC
    });
    const IC = [.25, .5, 1, 2, 4, 8, 16];

    function wC(CC, FC) {
      const zC = IC;
      let wC = zC.indexOf(CC);
      return -1 === wC && (wC = zC.findIndex((FC => FC >= CC)), -1 === wC && (wC = zC.length - 1)), "up" === FC ? zC[Math.min(wC + 1, zC.length - 1)] : zC[Math.max(wC - 1, 0)]
    }

    function cC(CC) {
      return CC <= IC[0]
    }

    function gC(CC) {
      return CC >= IC[IC.length - 1]
    }
  },
  13803: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => yC,
      d: () => vC,
      f: () => gC,
      h: () => kC,
      k: () => GC,
      o: () => pC
    });
    var IC = zC(37),
      wC = zC(2778);

    function cC() {
      var CC, FC;
      return null !== (CC = null === (FC = wC.d.get("_spectatorHud")) || void 0 === FC ? void 0 : FC.watchingId) && void 0 !== CC ? CC : null
    }

    function gC() {
      return null !== cC()
    }

    function yC() {
      var CC;
      return null !== (null !== (CC = wC.d.get("_spectatorHud")) && void 0 !== CC ? CC : null)
    }

    function kC(CC) {
      return function() {
        gC() || CC(...arguments)
      }
    }

    function GC(CC) {
      const FC = kC(CC),
        zC = [(0, IC.o)("yourAttackHit", FC), (0, IC.o)("damagedByOtherPlayer", FC), (0, IC.o)("localGunHitmarker", CC)];
      return () => {
        for (const CC of zC) CC()
      }
    }

    function vC(CC, FC) {
      if (null === CC || void 0 === CC) return !1;
      const zC = cC();
      return null === zC ? FC(CC) : `${CC}` === `${zC}`
    }

    function pC(CC) {
      let FC = cC();
      return wC.d.subscribe("_spectatorHud", (() => {
        const zC = cC();
        zC !== FC && (FC = zC, CC(zC))
      }))
    }
  },
  42436: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => GC,
      c: () => kC
    });
    var IC = zC(7106),
      wC = zC(7109);
    let cC = null,
      gC = null;

    function yC(CC) {
      const FC = CC.startsWith(wC.l),
        zC = CC.startsWith(wC.o),
        [IC, cC = IC, gC = IC] = (FC ? CC.slice(wC.l.length) : zC ? CC.slice(wC.o.length) : CC).split(wC.i);
      return {
        top: IC,
        left: cC,
        right: gC,
        half: FC,
        pane: zC
      }
    }

    function kC() {
      return gC ??= zC.e(0).then((() => zC(45340))).then((CC => {
        let {
          BLOCK_FACE_RUNS: FC,
          BLOCK_FACES: zC,
          MAX_FACE_ITEM_ID: IC
        } = CC;
        cC = {
          codes: (0, wC.I)(FC, IC + 1),
          pool: zC.split(wC.z).map(yC)
        }
      }), (CC => {
        throw gC = null, CC
      })), gC
    }

    function GC(CC) {
      const FC = null === cC ? void 0 : (0, IC.e)(CC),
        zC = void 0 === FC ? 0 : cC.codes[FC];
      return 0 === zC ? void 0 : cC.pool[zC - 1]
    }
  },
  42468: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => kC,
      e: () => yC
    });
    var IC = zC(7109);
    let wC = null,
      cC = null;

    function gC(CC, FC, zC) {
      const wC = new Set,
        cC = (0, IC.H)(FC);
      let gC = 0;
      for (const [IC, yC] of CC.entries()) IC === cC[gC] ? gC++ : wC.add(yC);
      if ("" !== zC)
        for (const yC of zC.split(IC.z)) wC.add(yC);
      return wC
    }

    function yC() {
      return cC ??= zC.e(312).then((() => zC(42299))).then((CC => {
        let {
          ITEM_SPRITES: FC,
          ITEM_SPRITES_WITHOUT_FILE: zC,
          ITEM_FILES_WITHOUT_SPRITE: cC
        } = CC;
        wC = gC(FC.split(IC.z), zC, cC)
      }), (CC => {
        throw cC = null, CC
      })), cC
    }

    function kC(CC) {
      var FC, zC;
      return null !== (FC = null === (zC = wC) || void 0 === zC ? void 0 : zC.has(CC)) && void 0 !== FC && FC
    }
  },
  8690: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => SC,
      g: () => JC
    });
    var IC = zC(1803),
      wC = zC(37);
    var cC = zC(169);
    var gC = zC(467);
    var yC = zC(5071),
      kC = zC(8695),
      GC = zC(8717),
      vC = zC(8506);
    class pC {
      constructor(CC, FC, zC, IC, wC, cC) {
        this.id = CC, this.type = FC, this.parameters = zC, this.tearDownNotification = IC, this.onDonePromise = wC, this.resolveRequest = cC
      }
    }
    const nC = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class MC {
      constructor(CC, FC, zC, IC, wC, cC) {
        this.id = CC, this.type = FC, this.parameters = zC, this.resolveRequest = IC, this.onDonePromise = wC, this.tearDownNotification = cC, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const gC = JC[FC];
        if (!gC) throw console.error(`No QTE implementation registered for type: ${FC}`), new Error(`No QTE implementation registered for type: ${FC}`);
        this.implementation = new gC(zC, (CC => {
          this.isCompleted = !0, this.resolveRequest(CC)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = wC.k.subscribe("QTEMouseState", (CC => {
          let {
            isDown: FC
          } = CC;
          this.isCompleted || this.implementation.handleMouseInput(FC)
        })), this.stopInputActions = (0, GC.h)((CC => {
          this.isCompleted || !nC.has(CC.action) && !(0, GC.d)(CC) || this.implementation.handleMouseInput(CC.down)
        })), this.tickSub = wC.k.subscribe("noaTick", (CC => {
          if (this.isCompleted) return;
          const FC = CC / 1e3;
          this.implementation.handleTick(FC)
        })), this.stopShellTicks = (0, kC.w)((() => {
          this.isCompleted || this.implementation.handleTick(yC.u / 1e3)
        }))
      }
      cleanup() {
        var CC, FC;
        this.mouseSub && (wC.k.unsubscribe(this.mouseSub), this.mouseSub = null), null === (CC = this.stopInputActions) || void 0 === CC || CC.call(this), this.stopInputActions = null, null === (FC = this.stopShellTicks) || void 0 === FC || FC.call(this), this.stopShellTicks = null, this.tickSub && (wC.k.unsubscribe(this.tickSub), this.tickSub = null)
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
    const NC = new IC.b,
      iC = new Map;
    let tC = null;
    const JC = {
      progressBar: class {
        constructor(CC, FC, zC) {
          var IC, wC, cC, gC;
          this.resolveRequest = FC, this.tearDownNotification = zC, this.progress = 0, this.xc = void 0, this.Zc = void 0, this.Ec = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const yC = CC;
          this.xc = null !== (IC = yC.xc) && void 0 !== IC ? IC : .075, this.Zc = null !== (wC = yC.Zc) && void 0 !== wC ? wC : 1, this.progress = null !== (cC = yC.bc) && void 0 !== cC ? cC : 30, this.Ec = null !== (gC = yC.Ec) && void 0 !== gC && gC, this.parameters = yC
        }
        handleMouseInput(CC) {
          CC && !this.isCompleted && (this.clickCount++, this.progress += this.Zc, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.xc, this.Ec && this.progress <= 0) this.complete(!1);
            else if (this.progress <= 0) this.progress = 0;
          else if (this.progress >= 100) return void this.complete(!0)
        }
        complete(CC) {
          this.isCompleted = !0, this.resolveRequest(CC)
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
        constructor(CC, FC, zC) {
          var IC;
          this.resolveRequest = FC, this.tearDownNotification = zC, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = CC, this.timeWindowMs = null !== (IC = this.parameters.uc) && void 0 !== IC ? IC : 3e3, this.startTime = Date.now()
        }
        handleMouseInput(CC) {
          if (!CC || this.isCompleted) return;
          Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
        }
        handleTick() {
          if (this.isCompleted) return;
          Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
        }
        complete(CC) {
          this.isCompleted = !0, this.resolveRequest(CC)
        }
        getState() {
          const CC = Date.now() - this.startTime,
            FC = Math.max(0, this.timeWindowMs - CC);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: FC,
              uc: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(CC, FC, zC) {
          var IC;
          this.resolveRequest = FC, this.tearDownNotification = zC, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const wC = CC;
          this.parameters = {
            ...wC,
            Tc: cC.e.clamp(wC.Tc, .05, 1)
          }, this.progress = null !== (IC = wC.bc) && void 0 !== IC ? IC : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        handleMouseInput(CC) {
          this.isMouseDown = CC
        }
        handleTick(CC) {
          this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(CC))
        }
        updateMover() {
          this.ticksUntilDirectionChange--, (this.ticksUntilDirectionChange <= 0 || Math.abs(this.moverPosition - this.moverTarget) < .02) && this.pickNewMoverTarget();
          const CC = Math.sign(this.moverTarget - this.moverPosition);
          this.moverPosition += CC * this.parameters.Bc * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const CC = cC.e.clamp(1 - .7 * this.parameters.Xc, 0, 1.4);
          return Math.floor(60 * CC + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.mc : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = cC.e.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const CC = this.parameters.Tc / 2,
            FC = CC,
            zC = 1 - CC;
          this.catchZonePosition <= FC ? (this.catchZonePosition = FC, this.catchZoneVelocity = 0) : this.catchZonePosition >= zC && (this.catchZonePosition = zC, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const CC = this.parameters.Tc / 2;
          return this.moverPosition >= this.catchZonePosition - CC && this.moverPosition <= this.catchZonePosition + CC
        }
        updateProgress(CC) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.Lc * CC : this.progress -= this.parameters.lc * CC, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.Ec && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
        }
        complete(CC) {
          this.isCompleted = !0, this.resolveRequest(CC)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              catchZonePosition: this.catchZonePosition,
              Tc: this.parameters.Tc,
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
        constructor(CC, FC, zC) {
          var IC, wC, gC, yC, kC;
          this.resolveRequest = FC, this.tearDownNotification = zC, this.startTime = void 0, this.speed = void 0, this.jc = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const GC = CC;
          this.parameters = {
            ...GC,
            speed: null !== (IC = GC.speed) && void 0 !== IC ? IC : .5,
            jc: cC.e.clamp(GC.jc, .05, 1),
            label: null !== (wC = GC.label) && void 0 !== wC ? wC : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (gC = GC.icon) && void 0 !== gC ? gC : null,
            scale: null !== (yC = GC.scale) && void 0 !== yC ? yC : 1,
            rotation: null !== (kC = GC.rotation) && void 0 !== kC ? kC : 0
          }, this.speed = this.parameters.speed, this.jc = this.parameters.jc, this.startTime = Date.now()
        }
        handleMouseInput(CC) {
          if (CC) {
            this.updateMarkerPosition();
            const CC = Math.abs(this.markerPosition - .5) <= this.jc / 2;
            this.complete(CC)
          }
        }
        handleTick() {
          this.isCompleted || this.updateMarkerPosition()
        }
        updateMarkerPosition() {
          const CC = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
          this.markerPosition = CC <= .5 ? 2 * CC : 2 - 2 * CC
        }
        complete(CC) {
          this.isCompleted = !0, this.resolveRequest(CC)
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
        constructor(CC, FC, zC) {
          this.resolveRequest = FC, this.tearDownNotification = zC, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = CC, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(CC) {
          if (!CC || this.isCompleted) return;
          const FC = this.getOuterCircleProgress();
          if (FC <= this.parameters.Ac && FC >= -this.parameters.Ac) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.Yc) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, gC.C)(this.parameters.oc) && this.misses > this.parameters.oc ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.Ac && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.rc
        }
        complete(CC) {
          this.isCompleted = !0, this.resolveRequest(CC)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              outerCircleProgress: this.getOuterCircleProgress(),
              successes: this.successes,
              Yc: this.parameters.Yc,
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

    function fC() {
      (0, vC.g)(yC.z.Qte, tC ? yC.z.Qte : 0), tC ? wC.k.sp("qteStateUpdated", tC.getState()) : wC.k.sp("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class UC {
      constructor(CC, FC) {
        this.resultPromise = CC, this.tearDownQTE = FC
      }
      static create(CC, FC, zC) {
        const IC = Promise.race([CC, FC]);
        return new UC(IC, zC)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class SC {
      static queueQTE(CC, FC, zC) {
        let IC, wC;
        const cC = new Promise((CC => {
            IC = CC
          })),
          gC = new Promise((CC => {
            wC = () => {
              CC("qteTornDown")
            }
          })),
          yC = Promise.race([cC, gC]).then((() => {})),
          kC = new pC(CC, FC, zC, wC, yC, IC);
        return iC.set(CC, kC), NC.enqueue(kC), tC || this.processNextQTE(), UC.create(cC, gC, wC)
      }
      static async processNextQTE() {
        if (tC || NC.isEmpty()) return void(NC.isEmpty() && tC && (tC = null, fC()));
        const CC = await NC.dequeue();
        if (!iC.has(CC.id)) return void await this.processNextQTE();
        iC.delete(CC.id);
        const FC = new MC(CC.id, CC.type, CC.parameters, CC.resolveRequest, CC.onDonePromise, CC.tearDownNotification);
        tC = FC, fC();
        try {
          await FC.waitUntilDone()
        } catch (zC) {
          console.error("Error while waiting for QTE to resolve:", zC.stack)
        }
        tC === FC && (tC.cleanup(), tC = null, fC()), await this.processNextQTE()
      }
      static cancelQTE(CC) {
        if (tC && tC.id === CC) return tC.tearDown(), tC = null, fC(), void this.processNextQTE();
        const FC = iC.get(CC);
        FC && (iC.delete(CC), FC.tearDownNotification())
      }
      static getCurrentState() {
        return tC ? tC.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        tC && (tC.tearDown(), tC = null), iC.forEach(((CC, FC) => {
          this.cancelQTE(FC)
        })), NC.emptyQueue(), iC.clear(), fC()
      }
    }
  },
  44986: (CC, FC, zC) => {
    function IC(CC) {
      return "string" === typeof CC ? CC : CC.key
    }
    zC.d(FC, {
      b: () => wC,
      c: () => IC
    });
    class wC {
      constructor(CC, FC) {
        this.layout = FC, this.layers = new Map;
        const zC = CC.split("\n"),
          IC = FC.imagesPerAtlas.reduce(((CC, FC) => CC + FC), 0);
        zC.length === IC && FC.blockAtlasUrls.length === FC.imagesPerAtlas.length ? zC.forEach(((CC, FC) => {
          this.layers.set(CC, FC)
        })) : console.warn(`[blockIcon] icons draw from texture files: ${zC.length} texture names for the built atlas's ${IC} layers`)
      }
      cell(CC, FC) {
        const zC = this.layers.get(CC);
        if (void 0 === zC) return null;
        const {
          blockAtlasUrls: IC,
          imagesPerAtlas: wC,
          blockAtlasWidth: cC
        } = this.layout;
        let gC = 0,
          yC = zC;
        for (; yC >= wC[gC];) yC -= wC[gC], gC++;
        return {
          key: `atlas:${zC}`,
          sheetUrl: IC[gC],
          top: yC * cC,
          size: cC,
          fileUrl: FC
        }
      }
    }
  },
  14256: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => cC
    });
    let IC = null,
      wC = null;

    function cC() {
      return IC ??= Promise.all([zC.e(315), zC.e(1)]).then((() => zC(45243))).then((CC => (wC = CC, CC)), (CC => {
        throw IC = null, CC
      })), IC
    }
  },
  13794: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => wC
    });
    var IC = zC(1626);

    function wC(CC, FC) {
      var zC, wC;
      try {
        const zC = (0, IC.d)();
        if ("function" === typeof zC) {
          const IC = new zC(CC, FC);
          if (IC.type === CC) return IC
        }
      } catch {}
      const cC = document.createEvent("Event");
      return cC.initEvent(CC, null !== (zC = null === FC || void 0 === FC ? void 0 : FC.bubbles) && void 0 !== zC && zC, null !== (wC = null === FC || void 0 === FC ? void 0 : FC.cancelable) && void 0 !== wC && wC), cC
    }
  },
  45122: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => BC,
      g: () => oC,
      wasmIconQueries: () => AC
    });
    var IC = zC(10672),
      wC = zC(10805),
      cC = zC(8752);
    const gC = "particle-",
      yC = new Set(cC.b);

    function kC(CC) {
      return yC.has(CC)
    }
    var GC = zC(45131),
      vC = zC(2757),
      pC = zC(2744),
      nC = zC(42436),
      MC = zC(7106),
      NC = zC(7099),
      iC = zC(14256);
    let tC = null,
      JC = null;

    function fC(CC) {
      return null !== JC && JC.hasBlockModelIcon(CC)
    }

    function UC(CC) {
      var FC, zC;
      return null !== (FC = null === (zC = JC) || void 0 === zC ? void 0 : zC.blockModelIconModels(CC)) && void 0 !== FC ? FC : [CC]
    }

    function SC(CC, FC, zC) {
      return null !== JC && JC.hasBlockModelIcon(CC) ? JC.getBlockModelIconUrl(CC, FC, zC) : null
    }

    function PC(CC) {
      var FC, zC;
      return null !== (FC = null === (zC = JC) || void 0 === zC ? void 0 : zC.drawnBlockModelIconUrl(CC)) && void 0 !== FC ? FC : null
    }
    var WC = zC(44863),
      VC = zC(44986);
    let aC = null,
      HC = !1,
      RC = null,
      OC = null,
      bC = null;

    function xC() {
      return aC ??= zC.e(9).then((() => zC(40297))).then((CC => (HC && (HC = !1, (0, vC.e)()), {
        rotated: CC.rotatedBlockTextures,
        animated: CC.animatedBlockTextures,
        layout: CC
      })), (CC => (aC = null, HC = !0, console.warn("[bloxd-wasm-client] the built block atlas did not load, so block icons with no file of their own stay blank", CC), null))), aC
    }
    async function ZC() {
      try {
        const [CC, FC] = await Promise.all([xC(), (0, WC.b)()]);
        null !== CC && (RC = new VC.b(FC, CC.layout))
      } catch (CC) {
        console.warn("[blockIcon] icons draw from texture files: the built atlas's texture names did not load", CC)
      }
    }
    async function EC() {
      if (null === RC) {
        OC ??= ZC();
        const CC = OC;
        bC ??= new Promise((FC => {
          const zC = setTimeout(FC, 250);
          CC.then((() => {
            clearTimeout(zC), FC()
          }))
        })), await bC
      }
      return RC
    }
    var QC = zC(42445),
      DC = zC(42459);
    const uC = "item:";
    let qC = null,
      dC = null,
      hC = null,
      TC = !1;

    function BC() {
      return TC || (TC = !0, (tC ??= Promise.all([zC.e(315), zC.e(3)]).then((() => zC(65877))).then((CC => (JC = CC, !0)), (CC => (console.warn("Block model icons failed to load, so model blocks show their flat sprite", CC), !1))), tC).then((CC => {
        CC && (0, vC.e)()
      }))), hC ??= Promise.all([(0, NC.g)(), (0, nC.c)(), (0, DC.f)(), zC.e(294).then((() => zC(40069)))]).then((CC => {
        let [, , FC, zC] = CC;
        FC.followBundledTextures(), qC = FC, dC = zC, (0, vC.e)()
      }), (CC => {
        hC = null, console.warn("[bloxd-wasm-client] the item icon tables did not load, so item icons stay blank", CC)
      })), hC
    }

    function XC(CC) {
      var FC, zC;
      return null !== (FC = null === (zC = (0, QC.f)()) || void 0 === zC ? void 0 : zC.textureUrl(CC)) && void 0 !== FC ? FC : qC.itemSpriteUrl(CC)
    }

    function mC(CC) {
      var FC, zC;
      return null !== (FC = null === (zC = (0, QC.f)()) || void 0 === zC ? void 0 : zC.textureUrl(CC)) && void 0 !== FC ? FC : null
    }

    function LC(CC) {
      var FC;
      return null !== (FC = mC(CC)) && void 0 !== FC ? FC : qC.blockTextureUrl(CC)
    }

    function lC(CC) {
      var FC;
      return null !== (FC = (0, NC.e)(CC)) && void 0 !== FC ? FC : CC
    }

    function eC(CC) {
      const FC = (0, QC.f)();
      return null !== FC && (null !== FC.textureUrl(lC(CC)) || UC(CC).some((CC => null !== FC.modelUrl(CC))))
    }

    function sC(CC, FC) {
      var zC, IC, wC;
      return null !== (zC = null !== (IC = null !== (wC = LC(CC)) && void 0 !== wC ? wC : null === FC || void 0 === FC ? void 0 : FC.rotated[CC]) && void 0 !== IC ? IC : null === FC || void 0 === FC ? void 0 : FC.animated[CC]) && void 0 !== zC ? zC : qC.notFoundUrl()
    }

    function jC(CC) {
      return void 0 !== (0, MC.e)(CC) ? CC : /^[1-9][0-9]*$/.test(CC) ? (0, MC.h)(Number(CC)) : void 0
    }

    function KC(CC) {
      var FC;
      if (CC.startsWith(uC)) {
        var zC;
        const FC = (0, NC.e)(CC.slice(5));
        return null !== (zC = void 0 === FC ? null : XC(FC)) && void 0 !== zC ? zC : qC.notFoundUrl()
      }
      return null !== (FC = qC.particleUrl(CC)) && void 0 !== FC ? FC : qC.notFoundUrl()
    }

    function YC(CC) {
      var FC;
      return null !== (FC = XC(lC(CC))) && void 0 !== FC ? FC : qC.notFoundUrl()
    }

    function rC(CC, FC, zC) {
      let {
        half: IC,
        pane: cC
      } = zC;
      return cC ? (0, wC.ab)(CC) ? "PatternedPaneBlock" : "PaneBlock" : "StairsBlock" === FC ? FC : IC ? "SlabBlock" : "CubeBlock"
    }
    const AC = {
        async blockIcon(CC) {
          var FC;
          let {
            name: zC,
            size: IC,
            lineWidth: wC
          } = CC;
          await BC();
          const cC = null !== (FC = jC(zC)) && void 0 !== FC ? FC : zC,
            gC = SC(cC, IC, wC);
          if (null !== gC) return gC;
          const yC = (0, nC.b)(cC),
            kC = (0, MC.e)(cC),
            GC = void 0 === kC || null === dC ? void 0 : dC.itemTypeNameOf(kC);
          if (null === qC || void 0 === yC) return "";
          const vC = await EC(),
            pC = [yC.top, yC.left, yC.right].some((CC => null === LC(CC))),
            NC = pC ? await xC() : null;
          if (pC && null === NC) return "";
          const tC = CC => {
              var FC;
              const zC = mC(CC);
              if (null !== zC) return zC;
              const IC = sC(CC, NC);
              return null !== (FC = null === vC || void 0 === vC ? void 0 : vC.cell(CC, IC)) && void 0 !== FC ? FC : IC
            },
            JC = {
              top: tC(yC.top),
              left: tC(yC.left),
              right: tC(yC.right),
              itemType: rC(cC, GC, yC)
            },
            fC = (0, QC.e)(),
            UC = 0 === fC ? cC : `${cC}#${fC}`;
          return (await (0, iC.e)()).drawBlockIconUrl(UC, IC, wC, (() => JC))
        }
      },
      oC = {
        itemIcon: function(CC) {
          var FC, zC, wC, cC;
          if (null === qC) return BC(), pC.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(CC);
          if (kC(CC)) return {
            kind: "icon",
            url: null !== (zC = null !== (wC = null === (cC = (0, QC.f)()) || void 0 === cC ? void 0 : cC.textureUrl(CC)) && void 0 !== wC ? wC : qC.ingameIconUrl(CC)) && void 0 !== zC ? zC : qC.notFoundUrl()
          };
          if (CC.startsWith(gC)) return {
            kind: "icon",
            url: KC(CC.slice(9))
          };
          if (0 === (0, MC.i)()) return (0, GC.c)(), pC.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(CC);
          const yC = null !== (FC = jC(CC)) && void 0 !== FC ? FC : CC,
            vC = (0, MC.e)(yC),
            NC = void 0 === vC ? void 0 : dC.itemTypeNameOf(vC);
          if (void 0 !== (0, nC.b)(yC)) return {
            kind: "drawnBlock"
          };
          const iC = YC(yC);
          if (fC(yC) && !eC(yC)) return {
            kind: "model",
            url: iC,
            drawn: PC(yC)
          };
          if ("Gun" === NC) return {
            kind: "gun",
            url: iC
          };
          if (void 0 !== vC && "GrayscaleArmour" === dC.itemTypeOf(vC) || Object.hasOwn(IC.b, yC)) {
            var tC;
            const FC = null !== (tC = (0, IC.e)(CC)) && void 0 !== tC ? tC : (0, IC.e)(yC);
            if (FC) return {
              kind: "item",
              url: iC,
              tint: FC
            }
          }
          return {
            kind: "item",
            url: iC
          }
        },
        hasIcon: function(CC) {
          return void 0 !== jC(CC) || kC(CC) || CC.startsWith(gC)
        },
        isItemName: function(CC) {
          return void 0 !== jC(CC)
        }
      }
  },
  45075: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      attachPlayGameSources: () => vw,
      playGameSources: () => Gw
    });
    var IC = zC(2744),
      wC = zC(43602),
      cC = zC(8695),
      gC = zC(42653),
      yC = zC(45054),
      kC = zC(5107),
      GC = zC(2778);

    function vC(CC) {
      return (0, kC.f)(GC.d.get("_spectatorHud"), CC, GC.d.get(CC))
    }
    var pC = zC(37),
      nC = zC(2794);
    const MC = (0, nC.m)((function() {
        var CC, FC, zC, IC;
        return {
          health: null !== (CC = vC("_health")) && void 0 !== CC ? CC : null,
          maxHealth: null !== (FC = vC("_totalMaxHealth")) && void 0 !== FC ? FC : null,
          shield: null !== (zC = vC("_shield")) && void 0 !== zC ? zC : null,
          maxShield: null !== (IC = vC("maxShield")) && void 0 !== IC ? IC : null
        }
      }), [], (0, nC.i)("_health", "_totalMaxHealth", "_shield", "maxShield", "_spectatorHud")),
      NC = [{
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

    function iC(CC, FC) {
      return NC[(CC ? 2 : 0) + (FC ? 1 : 0)]
    }
    const tC = (0, nC.m)((function() {
      var CC;
      return null !== (CC = vC("_aura")) && void 0 !== CC ? CC : null
    }), [], (0, nC.i)("_aura", "_spectatorHud"));
    const JC = (0, nC.d)("chatRemoved");
    class fC {
      constructor() {
        this.shown = null, this.needed = null, this.neededSince = 0
      }
      update(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const zC = this.shown;
        return CC !== this.needed && (this.needed = CC, this.neededSince = FC, null === CC && (this.shown = null)), this.shown !== this.needed && FC - this.neededSince > 200 && (this.shown = this.needed), this.shown !== zC
      }
    }

    function UC(CC) {
      return [{
        translationKey: `touchKeys:${CC}`
      }]
    }
    const SC = {
      open: UC("open"),
      close: UC("close"),
      milk: UC("milk"),
      shear: UC("shear"),
      tame: UC("tame"),
      feed: UC("feed"),
      ride: UC("ride")
    };
    var PC = zC(8710),
      WC = zC(8707),
      VC = zC(44712),
      aC = zC(44733),
      HC = zC(45083),
      RC = zC(44725);

    function OC(CC) {
      if (null === CC || "object" !== typeof CC || !("content" in CC)) return null;
      const {
        chatMsgId: FC,
        worldCodeLineId: zC,
        content: IC,
        chatterEId: wC,
        chatterObjectsToReplay: cC,
        worldCodeOutput: gC
      } = CC;
      return {
        serverChatMsgId: null !== FC && void 0 !== FC ? FC : void 0,
        worldCodeLineId: null !== zC && void 0 !== zC ? zC : void 0,
        content: IC,
        chatterEId: void 0 === wC || null === wC ? void 0 : String(wC),
        chatterObjectsToReplay: cC,
        worldCodeOutput: null !== gC && void 0 !== gC ? gC : void 0
      }
    }(0, RC.j)(PC.Lc.Chat, (CC => {
      if (CC.payloadKind !== WC.Ec.Msgpack) return;
      const FC = OC((0, VC.b)(CC.payload));
      null !== FC && pC.k.sp("chat", FC, !0)
    })), (0, RC.j)(PC.Lc.ChatRemoved, (CC => {
      if (CC.payloadKind === WC.Ec.Msgpack) {
        const {
          chatMsgId: FC
        } = (0, VC.b)(CC.payload);
        pC.k.sp("chatRemoved", FC, !0)
      }
    }));
    const bC = {
      chatReceived: (xC = function(CC) {
        var FC, zC, IC;
        return {
          id: CC,
          name: null !== (FC = HC.c.getName(CC)) && void 0 !== FC ? FC : null,
          local: (0, aC.g)() === CC,
          profileEffect: null !== (zC = null === (IC = (0, HC.e)(CC)) || void 0 === IC ? void 0 : IC.profileEffect) && void 0 !== zC ? zC : null
        }
      }, {
        watch: CC => (0, pC.o)("chat", (FC => {
          let {
            serverChatMsgId: zC,
            worldCodeLineId: IC,
            content: wC,
            chatterEId: cC,
            chatterObjectsToReplay: gC,
            worldCodeOutput: yC
          } = FC;
          null !== yC && void 0 !== yC && yC.consoleOnly || CC({
            serverChatMsgId: null !== zC && void 0 !== zC ? zC : null,
            worldCodeLineId: null !== IC && void 0 !== IC ? IC : null,
            content: wC,
            author: cC ? xC(cC) : null,
            hiddenFromReplay: !0 === gC
          })
        }))
      }),
      chatRemoved: JC
    };
    var xC;
    const ZC = {
      sendChatMessage(CC) {
        var FC, zC;
        let {
          ty: IC,
          channelName: wC
        } = CC;
        return null !== (FC = null === (zC = (0, gC.h)()) || void 0 === zC ? void 0 : zC.clientApi.sendChat(IC, wC)) && void 0 !== FC && FC
      }
    };
    var EC = zC(990),
      QC = zC(44675),
      DC = zC(2707);

    function uC(CC, FC, zC) {
      return (0, DC.h)(CC, FC) < zC
    }
    const qC = [0, 0, 0],
      dC = {
        codeBlockClickable(CC) {
          var FC;
          const zC = (0, gC.h)();
          if (null === zC || void 0 === zC || !zC.isSessionLive) return !1;
          const IC = zC.api;
          if (0 !== (QC.B.playerFlags(IC.apiView, 0) & QC._d.Crouching)) return !1;
          const wC = IC.queries.directorEntity(IC.localId) >= QC.zb.BYTES ? IC.memoryData(IC.scratch(), QC.zb.BYTES, 8, "the local player's DirectorEntity") : null;
          if (null === wC) return !1;
          for (let cC = 0; cC < 3; cC++) qC[cC] = QC.zb.feet(wC, 0, cC);
          return qC[1] += QC.zb.eyeHeight(wC, 0), uC(qC, CC, null !== (FC = GC.d.get("blockReach")) && void 0 !== FC ? FC : EC.j.oN)
        }
      },
      hC = {
        clickCodeBlock(CC) {
          var FC;
          null === (FC = (0, gC.h)()) || void 0 === FC || FC.clickCodeBlock(CC)
        }
      };
    var TC = zC(44691),
      BC = zC(45091),
      XC = zC(162);
    const mC = ["description", "label"];

    function LC(CC) {
      const FC = CC.type;
      return {
        type: FC,
        params: CC[FC]
      }
    }
    var lC = zC(8690),
      eC = zC(44700),
      sC = zC(44684),
      jC = zC(44704);

    function KC(CC) {
      if (null === CC) return null;
      const FC = [];
      for (const zC of CC) {
        const CC = Object.keys(zC)[0];
        if ("yF" === CC) {
          const {
            str: CC,
            style: IC,
            clickableUrl: wC
          } = zC.yF, cC = Object.keys(CC)[0], gC = CC[cC];
          "string" !== cC && "styledEntityName" !== cC && "styledTranslatedText" !== cC || FC.push({
            str: gC,
            style: IC,
            clickableUrl: wC
          })
        } else FC.push(zC[CC])
      }
      return FC
    }
    const YC = {
      screenPos(CC) {
        var FC, zC;
        return null !== (FC = null === (zC = (0, gC.h)()) || void 0 === zC ? void 0 : zC.renderFrame.projectWorldPosToScreenPos(CC)) && void 0 !== FC ? FC : {
          x: 0,
          y: 0
        }
      }
    };
    let rC = !1;

    function AC(CC, FC) {
      const {
        type: zC,
        params: IC
      } = LC(FC), wC = {
        ...IC
      };
      for (const cC of mC) wC[cC] && (wC[cC] = KC(wC[cC]));
      lC.e.queueQTE(CC, zC, wC).getResult().then((FC => {
        var zC;
        "boolean" === typeof FC && (null === (zC = (0, gC.h)()) || void 0 === zC || zC.send(sC.d.QteResponse, {
          qteId: CC,
          qteResponse: FC
        }))
      }))
    }
    var oC = zC(29);
    const CF = [{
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

    function FF(CC) {
      return QC.B.playerFlags(CC.api.apiView, 0)
    }
    const zF = {
        freeCamera: (0, aC.d)((CC => () => {
          const FC = CC.isSessionLive && 0 !== (FF(CC) & QC._d.FreeCamMoves),
            zC = CC.freeCameraAllowed() && null === oC.b.get("scriptedCameraFacing");
          return CF[(zC ? 2 : 0) + (FC ? 1 : 0)]
        }), CF[0], (CC => (0, cC.t)(CC)))
      },
      IF = {
        setFreeCameraMovesFly: CC => {
          var FC;
          null === (FC = (0, gC.h)()) || void 0 === FC || FC.setFreeCameraMovesFly(CC)
        }
      },
      wF = {
        freeCameraPos: () => {
          const CC = (0, gC.h)();
          return null !== CC && void 0 !== CC && CC.isSessionLive && CC.renderFrame.hasView && 0 !== (FF(CC) & QC._d.FreeCam) ? CC.renderFrame.cameraPosition : null
        }
      };
    var cF = zC(2722);

    function gF(CC) {
      var FC, zC;
      const IC = (0, cF.n)(null !== (FC = null === (zC = cF.B.toggleFreeCam) || void 0 === zC ? void 0 : zC[0]) && void 0 !== FC ? FC : null);
      pC.k.sp("showBottomMessage", {
        message: `Free Camera ${CC?"Enabled":"Disabled"}${IC?` - Press ${IC} to toggle`:""}`,
        timeoutLength: 2e3,
        type: "Warning"
      })
    }
    let yF = !1,
      kF = !1;

    function GF() {
      const CC = (0, gC.h)();
      if (null === CC || void 0 === CC || !CC.isSessionLive) return void(yF = !1);
      const FC = 0 !== (QC.B.playerFlags(CC.api.apiView, 0) & QC._d.FreeCam);
      FC !== yF && (yF = FC, gF(FC))
    }
    var vF = zC(169),
      pF = zC(10675);

    function nF(CC) {
      const FC = () => 0 !== (QC.B.playerFlags(CC.apiView, 0) & QC._d.Crouching);
      return {
        current: FC,
        watch(CC) {
          let zC = FC();
          return (0, cC.t)((() => {
            const IC = FC();
            IC !== zC && (zC = IC, CC(IC))
          }))
        }
      }
    }

    function MF(CC) {
      const FC = QC.B.playerFlags(CC.apiView, 0);
      return iC(0 !== (FC & QC._d.CanFly), 0 !== (FC & QC._d.Flying))
    }
    var NF = zC(45101),
      iF = zC(44730);

    function tF(CC, FC) {
      var zC, IC, wC;
      if (0 === (QC.B.playerFlags(CC.api.apiView, 0) & QC._d.Breaking) || FC === QC.rd || 0 === FC) return null;
      const {
        tables: cC
      } = CC;
      if (!0 === cC.getClientOption("creative")) return null;
      const gC = cC.nameOfId(FC),
        yC = null === (zC = CC.items.held()) || void 0 === zC ? void 0 : zC.name,
        kC = null !== (IC = cC.getItemStat(gC, "harvestLevel")) && void 0 !== IC ? IC : 0;
      return (0, vF.mc)({
        blockHarvestType: cC.getDefaultItemStat(gC, "harvestType"),
        blockHarvestLevel: cC.getDefaultItemStat(gC, "harvestLevel"),
        harvestLevel: kC,
        heldToolType: void 0 === yC ? void 0 : cC.getDefaultItemStat(yC, "harvests"),
        heldToolLevel: void 0 === yC ? void 0 : cC.getDefaultItemStat(yC, "level")
      }) && null !== (wC = pF.h[kC]) && void 0 !== wC ? wC : null
    }
    const JF = {
      interactPrompt: null,
      blockText: null,
      neededTool: null
    };
    let fF = "off";

    function UF(CC) {
      var FC;
      return null === CC ? null : {
        label: null !== (FC = (0, NF.c)(CC, "interactionPrompt")) && void 0 !== FC ? FC : null
      }
    }
    const SF = new Map([
      [QC.Ic.Open, {
        label: SC.open
      }],
      [QC.Ic.Close, {
        label: SC.close
      }],
      [QC.Ic.Milk, {
        label: SC.milk
      }],
      [QC.Ic.Shear, {
        label: SC.shear
      }],
      [QC.Ic.Tame, {
        label: SC.tame
      }],
      [QC.Ic.Feed, {
        label: SC.feed
      }],
      [QC.Ic.Ride, {
        label: SC.ride
      }]
    ]);

    function PF(CC) {
      var FC;
      const zC = CC.interactLabel;
      return zC === QC.Ic.Entity ? UF(CC.promptEntity) : zC === QC.Ic.TameWith ? {
        label: (IC = CC.tables.nameOfId(CC.interactIcon), [{
          translationKey: "touchKeys:tameWith"
        }, " ", {
          icon: IC
        }])
      } : null !== (FC = SF.get(zC)) && void 0 !== FC ? FC : null;
      var IC
    }
    class WF {
      constructor() {
        this.target = JF, this.Vy = QC.rd, this.optionName = null, this.pickaxe = new fC
      }
      read(CC) {
        var FC;
        const zC = QC.B.targetBlockId(CC.api.apiView, 0);
        zC !== this.Vy && (this.Vy = zC, this.optionName = zC === QC.rd ? null : `${CC.tables.getMetaInfo(zC).rootName}CrosshairText`);
        const IC = null === this.optionName ? null : null !== (FC = CC.tables.getClientOption(this.optionName)) && void 0 !== FC ? FC : null;
        this.pickaxe.update(tF(CC, zC)), CC.watchPromptPick(fF);
        const wC = "touch" === fF ? PF(CC) : UF(CC.promptEntity);
        return this.target = (0, nC.n)(this.target, {
          interactPrompt: wC,
          blockText: IC,
          neededTool: this.pickaxe.shown
        }), this.target
      }
    }
    let VF = null;
    const aF = {
        current: () => {
          var CC, FC;
          return null !== (CC = null === (FC = VF) || void 0 === FC ? void 0 : FC.target) && void 0 !== CC ? CC : JF
        },
        watch: CC => {
          let FC = null;
          const zC = (0, aC.j)((zC => {
            const IC = new WF;
            FC = IC, VF = IC;
            let wC = IC.read(zC);
            CC(wC);
            const gC = (0, cC.w)((() => {
              const FC = IC.read(zC);
              FC !== wC && (wC = FC, CC(FC))
            }));
            return () => {
              gC(), zC.watchPromptPick("off")
            }
          }));
          return () => {
            zC(), VF === FC && (VF = null)
          }
        }
      },
      HF = new class {
        constructor() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          this.shown = 0, this.lastReadAt = 0, this.breakingSince = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY, this.settleMs = void 0, this.settleMs = CC
        }
        read(CC, FC, zC) {
          const IC = Math.max(this.lastReadAt, this.lastBreakingAt + 200),
            wC = Math.max(0, this.shown - Math.max(0, CC - IC) / 1500);
          if (FC) {
            CC - this.lastBreakingAt > 200 && (this.breakingSince = CC), this.lastBreakingAt = CC;
            const FC = Math.min(1, Math.max(0, zC));
            this.shown = CC - this.breakingSince < this.settleMs ? Math.min(wC, FC) : FC
          } else this.shown = wC;
          return this.lastReadAt = CC, this.shown
        }
        reset() {
          this.shown = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY
        }
      }(100);
    const RF = {
        health: MC,
        aura: tC,
        hotbar: iF.e.states.hotbar,
        heldItemAim: iF.e.states.heldItemAim,
        crouching: (0, aC.d)((CC => nF(CC.api).current), !1, (CC => (0, cC.t)(CC))),
        flight: (0, aC.d)((CC => () => MF(CC.api)), iC(!1, !1), (CC => (0, cC.t)(CC))),
        gliderBoostFuel: (0, aC.d)((CC => () => QC.B.gliderBoostFuel(CC.api.apiView, 0)), 0, (CC => (0, cC.t)(CC))),
        crosshairTarget: aF
      },
      OF = {
        hotbarSlotRequested: iF.e.events.hotbarSlotRequested,
        hotbarScrolled: iF.e.events.hotbarScrolled,
        numberKeyPressed: iF.e.events.numberKeyPressed,
        shotDamageToShow: (bF = CC => !0 === (0, NF.c)(CC, "showDamageAmounts"), {
          watch: CC => (0, pC.o)("shotPlayer", (FC => {
            let {
              playerId: zC,
              damage: IC,
              wasCrit: wC,
              distance: cC
            } = FC;
            bF(zC) && CC({
              damage: IC,
              wasCrit: wC,
              distance: cC
            })
          }))
        })
      };
    var bF;
    const xF = {
        selectHotbarSlot: iF.e.commands.selectHotbarSlot,
        setCrosshairInteractPrompt: CC => {
          fF = CC
        }
      },
      ZF = {
        momentumFrac: function() {
          var CC, FC, zC;
          const IC = (0, gC.h)(),
            wC = null === IC || void 0 === IC || null === (CC = IC.items.held()) || void 0 === CC || null === (FC = CC.attributes) || void 0 === FC || null === (zC = FC.customAttributes) || void 0 === zC ? void 0 : zC.enchantments;
          if (null === IC || null === wC || void 0 === wC || !wC.Momentum) return HF.reset(), 0;
          const cC = IC.api.apiView,
            yC = 0 !== (QC.B.playerFlags(cC, 0) & QC._d.Breaking);
          return HF.read(performance.now(), yC, QC.B.momentumFrac(cC, 0))
        }
      };
    var EF = zC(44679);
    const QF = {
      lobbyManage(CC) {
        var FC;
        null === (FC = (0, gC.h)()) || void 0 === FC || FC.send(sC.d.LobbyManage, CC)
      }
    };
    var DF = zC(830),
      uF = zC(42990),
      qF = zC(13889),
      dF = zC(2229),
      hF = zC(5071),
      TF = zC(8717);
    let BF = !1;

    function XF(CC) {
      BF = CC
    }

    function mF() {
      "inGame" !== oC.b.get("gameState") || (0, dF.q)() || pC.k.sp("ctrlCrouchWithoutFullscreen")
    }
    let LF = !1;
    const lF = {
        OpenEmoteWheel: () => {
          XF(!0), LF = !0, queueMicrotask((() => {
            LF && (LF = !1, pC.k.sp("requestEmoteWheelHoldOpen"))
          }))
        },
        ToggleFullCoordinateOverlay: () => {
          pC.k.sp("toggleFullCoordinateOverlay")
        },
        KeyYPressed: () => {
          (0, uF.b)() || pC.k.sp("YKeyPressed")
        },
        KeyXPressed: () => {
          (0, uF.b)() || pC.k.sp("XKeyPressed")
        },
        CtrlCrouch: mF,
        "primary-fire": () => {
          pC.k.sp("mouseState", {
            wk: DF.e.DownFirePrimary,
            isDown: !0
          })
        },
        "alt-fire": () => {
          pC.k.sp("mouseState", {
            wk: DF.e.DownFireSecondary,
            isDown: !0
          })
        },
        TouchHold: () => {
          pC.k.sp("mouseState", {
            wk: DF.e.TouchDownLong,
            isDown: !0
          })
        }
      },
      eF = {
        OpenEmoteWheel: () => {
          XF(!1), LF ? (LF = !1, (0, qF.b)() || pC.k.sp("requestEmoteWheelHoldOpen")) : pC.k.sp("requestEmoteWheelHoldRelease")
        },
        CtrlCrouch: mF,
        "primary-fire": () => {
          pC.k.sp("mouseState", {
            wk: DF.e.UpFirePrimary,
            isDown: !1
          })
        },
        "alt-fire": () => {
          pC.k.sp("mouseState", {
            wk: DF.e.UpFireSecondary,
            isDown: !1
          })
        },
        TouchDig: () => {
          pC.k.sp("mouseState", {
            wk: DF.e.UpFirePrimary,
            isDown: !1
          })
        }
      };
    let sF = !1;
    var jF = zC(481),
      KF = zC(1426),
      YF = zC(119),
      rF = zC(53),
      AF = zC(44868),
      oF = zC(45104),
      Cz = zC(1817),
      Fz = zC(5089);
    let zz = !1;
    const Iz = {
      sendCodeCollab(CC) {
        var FC;
        null === (FC = (0, gC.h)()) || void 0 === FC || FC.send(sC.d.CodeCollab, (0, sC.t)(CC), (0, Fz.h)(CC))
      }
    };

    function wz(CC) {
      const FC = (0, gC.h)(),
        zC = null !== FC && void 0 !== FC && FC.isSessionLive ? FC.api : null,
        IC = zC ? zC.wW(zC.localId) : null;
      (0, dF.U)(CC, null !== IC && (0, Fz.g)((0, Cz.b)()), (() => {
        (0, Fz.o)(IC, "key")
      }))
    }
    var cz = zC(5171),
      gz = zC(13794);
    let yz = null,
      kz = !1,
      Gz = null;

    function vz(CC) {
      var FC;
      if (0 === CC || (null === (FC = Gz) || void 0 === FC ? void 0 : FC.press) !== CC) {
        const FC = {
          press: CC,
          event: (0, gz.d)("inputAction")
        };
        Gz = FC, queueMicrotask((() => {
          Gz === FC && (Gz = null)
        }))
      }
      return Gz.event
    }

    function pz() {
      return "inGame" === oC.b.get("gameState") && !(0, uF.b)()
    }
    const nz = {
        OpenInventory: CC => {
          (0, dF.H)(CC, "inventory", (0, EF.n)())
        },
        OpenShop: CC => {
          yz && pz() && (0, dF.M)(CC, jF.v.SHOP, !yz.shopIsEmpty(GC.d.get("shopInfo")))
        },
        OpenLobbyLeaderboard: CC => {
          var FC, zC;
          pz() && (0, dF.O)(CC, (0, cz.d)({
            lobbyLeaderboardInfo: GC.d.get("lobbyLeaderboardInfo"),
            lobbyManage: GC.d.get("lobbyManage")
          }), null !== (FC = null === (zC = yz) || void 0 === zC ? void 0 : zC.getClientGameLeaderboardKey()) && void 0 !== FC ? FC : null)
        },
        OpenTasksAndLeaderboard: CC => {
          var FC;
          const zC = null === (FC = yz) || void 0 === FC ? void 0 : FC.getClientGameMapKey();
          zC ? (0, dF.Q)(CC, !0, zC) : (0, dF.H)(CC, "retentionFeatures", !(!GC.d.get("_tasks") && !GC.d.get("_availableLeaderboards")))
        },
        OpenInviteLink: CC => {
          var FC;
          null === (FC = yz) || void 0 === FC || FC.openInviteFromKey(CC)
        },
        OpenCodeEditor: CC => {
          pz() && wz(CC)
        },
        HideUi: () => {
          pC.k.sp("showUi", !1)
        }
      },
      Mz = {
        HideUi: () => {
          pC.k.sp("showUi", !0)
        }
      };

    function Nz(CC) {
      let {
        taskId: FC,
        progress: zC
      } = CC;
      const IC = GC.d.get("_tasks");
      null !== IC && void 0 !== IC && IC[FC] && GC.d.apply({
        _tasks: {
          ...IC,
          [FC]: {
            ...IC[FC],
            progress: zC
          }
        }
      })
    }
    pC.k.subscribe("clientTaskProgress", (CC => {
      Nz(CC)
    }));
    var iz = zC(810),
      tz = zC(134),
      Jz = zC(1812),
      fz = zC(2068),
      Uz = zC(42964);

    function Sz(CC) {
      let {
        JI: FC,
        fI: zC
      } = CC;
      const IC = null !== FC && void 0 !== FC ? FC : (0, Cz.b)().gameNameWithVariation;
      (0, iz.x)(IC) && ((0, Uz.p)(), (0, Jz.kb)((() => {
        console.log("Received matchmaking order from game server to game", FC), (0, oC.m)("inGameReplay"), (0, fz.navigatePreserveSearch)((0, tz.c)(IC, null !== zC && void 0 !== zC ? zC : void 0))
      }), "video_start"))
    }
    var Pz = zC(1874),
      Wz = zC(1628);
    const Vz = new Map;

    function az(CC, FC) {
      pC.k.sp("newUiRequest", {
        id: CC,
        clientParameters: FC
      }, !0)
    }

    function Hz(CC) {
      pC.k.sp("removeUiRequest", CC, !0);
      const FC = Vz.get(CC);
      FC && (FC.tearDownNotification(), Vz.delete(CC))
    }

    function Rz() {
      pC.k.sp("clearUiRequests");
      for (const CC of Vz.values()) CC.tearDownNotification();
      Vz.clear()
    }

    function Oz(CC, FC, zC, wC) {
      const cC = "string" === typeof FC ? {
          translationKey: FC
        } : FC,
        gC = Pz.NotificationProvider.showPromptPopup({
          title: cC.translationKey,
          textOpts: {
            title: (0, Wz.j)(cC.params, IC.gameBridge.latest("hiddenPlayerNames"))
          },
          confirmText: "general:yes",
          cancelText: "general:no",
          tone: zC ? "destructive" : "default",
          unlockPointerKey: "uiRequestPopup"
        });
      Vz.set(CC, gC), gC.getResult().then((FC => {
        Vz.delete(CC), "notificationTornDown" !== FC && wC(FC)
      }))
    }
    const bz = {
      completeTask(CC) {
        var FC;
        null === (FC = (0, gC.h)()) || void 0 === FC || FC.send(sC.d.CompleteTask, (0, sC.w)(CC))
      },
      setServerCookie(CC) {
        var FC;
        let {
          key: zC,
          value: IC
        } = CC;
        null === (FC = (0, gC.h)()) || void 0 === FC || FC.send(sC.d.GeneralCookieSet, (0, sC.D)({
          Tg: zC,
          Bg: IC
        }))
      },
      achievementRequest(CC) {
        var FC;
        null === (FC = (0, gC.h)()) || void 0 === FC || FC.send(sC.d.AchievementRequest, (0, sC.g)(JSON.stringify(CC)))
      },
      answerUiRequest(CC) {
        var FC;
        let {
          id: zC,
          accepted: IC
        } = CC;
        null === (FC = (0, gC.h)()) || void 0 === FC || FC.send(sC.d.UiRequestResp, (0, sC._)({
          og: zC,
          Cy: IC,
          Fy: 5
        }))
      },
      chooseRewardedAd(CC) {
        var FC;
        let {
          id: zC,
          accepted: IC
        } = CC;
        null === (FC = (0, gC.h)()) || void 0 === FC || FC.send(sC.d.UiRequestResponded, (0, sC.Z)({
          id: zC,
          accepted: IC
        }))
      },
      answerCreatorPurchase(CC) {
        var FC;
        null === (FC = (0, gC.h)()) || void 0 === FC || FC.send(sC.d.CreatorPurchaseAnswer, (0, sC.x)(CC))
      },
      requestLeaderboard(CC) {
        var FC;
        let {
          category: zC,
          timeframe: IC,
          seeTop: wC
        } = CC;
        null === (FC = (0, gC.h)()) || void 0 === FC || FC.send(sC.d.LeaderboardRequest, {
          category: zC,
          timeframe: IC,
          seeTop: wC
        })
      }
    };
    let xz = !1;
    const Zz = EC.j.YN / 2,
      Ez = [Zz, -Zz, -Zz, -Zz, Zz, Zz, -Zz, Zz],
      Qz = [0, 0, 0];

    function Dz(CC, FC, zC) {
      for (let IC = 0; IC < CC.length; IC += 2)
        if (CC[IC] === FC && CC[IC + 1] === zC) return !0;
      return !1
    }
    const uz = {
      blocksStandingOn: function() {
        const CC = (0, gC.h)();
        if (null === CC) return [];
        const {
          api: FC,
          chunks: zC,
          tables: IC
        } = CC;
        if (!FC.readPosition(FC.localId, Qz)) return [];
        const [wC, cC, yC] = Qz, kC = Math.ceil(cC) - 1, GC = [], vC = [];
        for (let gC = 0; gC < Ez.length; gC += 2) {
          const CC = wC + Ez[gC],
            FC = yC + Ez[gC + 1];
          if (Number.isInteger(CC) || Number.isInteger(FC)) continue;
          const cC = Math.floor(CC),
            pC = Math.floor(FC);
          if (Dz(vC, cC, pC)) continue;
          const nC = zC.Vy(cC, kC, pC);
          IC.isSolidBlockId(nC) && (vC.push(cC, pC), GC.push(IC.nameOfId(nC)))
        }
        return GC
      },
      dropAhead: function() {
        const CC = (0, gC.h)();
        return null !== CC && 0 !== (QC.B.playerFlags(CC.api.apiView, 0) & QC._d.DropAhead)
      }
    };
    var qz = zC(43403),
      dz = zC(44825),
      hz = zC(11172),
      Tz = zC(44737);
    const Bz = new Set(["replayLoad", "replaySave", "replaySaveAs", "replayTimelineZoomIn", "replayTimelineZoomOut"]),
      Xz = new Set(["replaySkipBack", "replaySkipForward", "replaySpeedUp", "replaySpeedDown", "replayRecordKeyframe"]);

    function mz(CC) {
      zC.e(166).then((() => zC(42955))).then((FC => {
        let {
          shaderPackPage: zC
        } = FC;
        zC.block(CC)
      })).catch((CC => {
        console.warn("[bloxd-wasm-client] the shader pack could not be blocked", CC)
      }))
    }

    function Lz() {
      const CC = new Set;
      return {
        add: FC => (CC.add(FC), () => {
          CC.delete(FC)
        }),
        fire() {
          for (const FC of CC) FC()
        }
      }
    }
    const lz = Object.freeze([]);

    function ez(CC, FC) {
      let zC, {
        rereads: IC,
        followLocalId: wC
      } = FC;
      const gC = () => (zC = (0, nC.n)(zC, CC()), zC);
      return {
        current: gC,
        watch(CC) {
          const FC = (0, HC.b)((FC => {
            IC(FC) && CC(gC())
          }));
          if (!wC) return FC;
          let zC = (0, aC.g)();
          const yC = (0, cC.w)((() => {
            const FC = (0, aC.g)();
            FC !== zC && (zC = FC, CC(gC()))
          }));
          return () => {
            FC(), yC()
          }
        }
      }
    }
    const sz = {
        players: ez((function() {
          const CC = HC.c.ids(),
            FC = {};
          for (const cC of CC) {
            var zC, IC, wC;
            FC[cC] = {
              name: null !== (zC = HC.c.getName(cC)) && void 0 !== zC ? zC : null,
              ranks: null !== (IC = HC.c.getSetting(cC, "ranks")) && void 0 !== IC ? IC : lz,
              cosmetics: null !== (wC = (0, HC.e)(cC)) && void 0 !== wC ? wC : null
            }
          }
          return {
            ids: CC,
            byId: FC,
            localId: (0, aC.g)()
          }
        }), {
          rereads: CC => "roster" !== CC.kind || CC.members || CC.settings.has("ranks"),
          followLocalId: !0
        }),
        lobbyLeaderboardRows: ez((function() {
          const CC = {};
          for (const wC of HC.c.ids()) {
            var FC, zC, IC;
            CC[wC] = {
              colour: null !== (FC = HC.c.getSetting(wC, "colorInLobbyLeaderboard")) && void 0 !== FC ? FC : null,
              values: null !== (zC = HC.c.getSetting(wC, "lobbyLeaderboardValues")) && void 0 !== zC ? zC : null,
              tags: null !== (IC = HC.c.getSetting(wC, "lobbyLeaderboardTags")) && void 0 !== IC ? IC : null
            }
          }
          return CC
        }), {
          rereads: function(CC) {
            if ("roster" !== CC.kind) return "reset" === CC.kind;
            const {
              members: FC,
              settings: zC
            } = CC;
            return FC || zC.has("colorInLobbyLeaderboard") || zC.has("lobbyLeaderboardValues") || zC.has("lobbyLeaderboardTags")
          },
          followLocalId: !1
        })
      },
      jz = {
        cosmeticsUpdated: {
          watch: CC => (0, HC.b)((FC => {
            if ("cosmetics" !== FC.kind) return;
            const zC = (0, aC.g)();
            CC(FC.updates.map((CC => {
              let {
                Sc: FC,
                Pc: IC,
                Wc: wC
              } = CC;
              return {
                local: FC === zC,
                Pc: IC,
                Wc: wC
              }
            })))
          }))
        }
      };
    var Kz = zC(6526),
      Yz = zC(2470),
      rz = zC(1312),
      Az = zC(44945);
    let oz = !1,
      CI = null;
    var FI = zC(40079),
      zI = zC(43246);
    const II = {
      setShopOpen(CC) {
        var FC;
        null === (FC = (0, gC.h)()) || void 0 === FC || FC.send(sC.d.ShopMenuChanged, (0, sC.T)(CC))
      },
      buyShopItem(CC) {
        var FC;
        let {
          categoryKey: zC,
          itemKey: IC,
          userInput: wC
        } = CC;
        null === (FC = (0, gC.h)()) || void 0 === FC || FC.send(sC.d.ItemBought, {
          categoryKey: zC,
          itemKey: IC,
          shopVersion: GC.d.get("_shopVersion"),
          userInput: wC
        })
      },
      saveBedwarsQuickBuy(CC) {
        var FC;
        let {
          pins: zC
        } = CC;
        null === (FC = (0, gC.h)()) || void 0 === FC || FC.clientApi.sendMessageToServer(FI.e, {
          bedwarsQuickBuyPins: zC
        })
      },
      setLobbyPromoShown(CC) {
        var FC;
        null === (FC = (0, gC.h)()) || void 0 === FC || FC.clientApi.sendMessageToServer(zI.i, {
          shown: CC
        })
      }
    };
    let wI = !1;
    var cI = zC(8506);
    const gI = hF.z.LookFrozen | hF.z.ClicksSuppressed;

    function yI(CC, FC) {
      var zC;
      null !== (zC = (0, gC.h)()) && void 0 !== zC && zC.send(CC, FC) || console.warn(`[bloxd-wasm-client] message ${CC} not sent: no live game or the core's command ring is full`)
    }(0, RC.j)(eC.mb, (CC => {
      const FC = (0, jC.g)(eC.mb, CC);
      void 0 !== FC && pC.k.sp("setDiscordReportKey", FC)
    }));
    const kI = {
      ignorePlayer(CC) {
        yI(sC.d.IgnoreUser, (0, sC.F)({
          Gk: CC
        }))
      },
      reportPlayer(CC) {
        let {
          playerId: FC,
          chatMsgId: zC,
          contextChatMsgIds: IC,
          policy: wC,
          details: cC
        } = CC;
        yI(sC.d.UserReport, (0, sC.gb)({
          Ry: FC,
          Oy: zC,
          policy: wC,
          Hy: cC,
          xy: IC
        }))
      },
      reportWorldCodeChat(CC) {
        let {
          chatMsgId: FC,
          policy: zC,
          details: IC
        } = CC;
        yI(sC.d.UserReport, (0, sC.gb)({
          Ry: "",
          Oy: FC,
          policy: zC,
          Hy: IC,
          xy: []
        }))
      },
      requestDiscordReportKey(CC) {
        yI(sC.d.ReqDiscordReportKey, (0, sC.O)(CC))
      },
      reportLobbyOrGame(CC) {
        let {
          target: FC,
          policy: zC,
          details: IC
        } = CC;
        "customGame" === FC ? yI(sC.d.CustomGameReport, (0, sC.z)({
          policy: zC,
          Hy: IC
        })) : yI(sC.d.LobbyReport, (0, sC.I)({
          policy: zC,
          Hy: IC
        }))
      },
      updateMyCosmetic(CC) {
        yI(sC.d.UpdateMyCosmetic, (0, sC.fb)(CC))
      },
      holdEmoteWheel(CC) {
        !CC || BF ? (0, cI.g)(gI, CC ? gI : 0) : pC.k.sp("requestEmoteWheelHoldRelease")
      }
    };
    var GI = zC(45106),
      vI = zC(10683);

    function pI(CC, FC, zC, IC) {
      const wC = 2 * FC - 1,
        cC = 1 - 2 * zC,
        gC = CC(0) - wC * CC(3),
        yC = CC(4) - wC * CC(7),
        kC = CC(8) - wC * CC(11),
        GC = CC(1) - cC * CC(3),
        vC = CC(5) - cC * CC(7),
        pC = CC(9) - cC * CC(11);
      IC[0] = yC * pC - kC * vC, IC[1] = kC * GC - gC * pC, IC[2] = gC * vC - yC * GC;
      const nC = IC[0] * CC(3) + IC[1] * CC(7) + IC[2] * CC(11) < 0 ? -1 : 1,
        MC = Math.hypot(IC[0], IC[1], IC[2]) * nC;
      return IC[0] /= MC, IC[1] /= MC, IC[2] /= MC, IC
    }

    function nI(CC, FC, zC, IC, wC, cC) {
      const gC = [Math.floor(FC[0]), Math.floor(FC[1]), Math.floor(FC[2])],
        yC = [0, 0, 0],
        kC = [1 / 0, 1 / 0, 1 / 0],
        GC = [1 / 0, 1 / 0, 1 / 0];
      for (let nC = 0; nC < 3; nC++) yC[nC] = Math.sign(zC[nC]), 0 !== yC[nC] && (GC[nC] = Math.abs(1 / zC[nC]), kC[nC] = (gC[nC] + (yC[nC] > 0 ? 1 : 0) - FC[nC]) / zC[nC]);
      let vC = 0,
        pC = Math.abs(zC[0]) > Math.abs(zC[1]) ? 0 : 1;
      for (Math.abs(zC[2]) > Math.abs(zC[pC]) && (pC = 2); vC <= IC;) {
        if (CC(gC[0], gC[1], gC[2])) return wC[0] = gC[0], wC[1] = gC[1], wC[2] = gC[2], cC[0] = 0, cC[1] = 0, cC[2] = 0, cC[pC] = -yC[pC], !0;
        pC = kC[0] < kC[1] ? 0 : 1, kC[2] < kC[pC] && (pC = 2), vC = kC[pC], gC[pC] += yC[pC], kC[pC] += GC[pC]
      }
      return !1
    }
    const MI = [0, 0, 0],
      NI = [0, 0, 0],
      iI = [0, 0, 0],
      tI = {
        blockAtViewPoint(CC) {
          let {
            x: FC,
            y: zC
          } = CC;
          const IC = (0, gC.h)();
          if (null === IC || void 0 === IC || !IC.renderFrame.hasView) return null;
          const {
            renderFrame: wC,
            clientApi: cC,
            api: yC
          } = IC;
          let kC = 0;
          return nI(((CC, FC, zC) => (kC = cC.getBlockId(CC, FC, zC), 0 !== kC)), wC.cameraPosition, pI((CC => QC.B.viewProj(yC.apiView, 0, CC)), FC, zC, MI), 128, NI, iI) ? {
            pos: [NI[0], NI[1], NI[2]],
            normal: [iI[0], iI[1], iI[2]],
            name: (0, vI.g)(kC)
          } : null
        }
      },
      JI = {
        setBlockHighlight(CC) {
          var FC;
          null === (FC = (0, gC.h)()) || void 0 === FC || FC.setBlockHighlight(CC)
        }
      };
    var fI = zC(2757),
      UI = zC(44978),
      SI = zC(44926),
      PI = zC(45115),
      WI = zC(2937),
      VI = zC(1021);
    const aI = {
        icon: ".EntireInventoryWrapper .InvenBodyRight .InvenItem .DrawnBlockIcon",
        fallbackRem: 4,
        asked: new Set
      },
      HI = {
        icon: ".EntireInventoryWrapper .LazyLoadedItemWrapper .InvenItem .DrawnBlockIcon",
        fallbackRem: .9 * aI.fallbackRem,
        asked: new Set
      },
      RI = 2e3,
      OI = 4;
    let bI = [],
      xI = !1,
      ZI = !1,
      EI = !1;
    const QI = new Set,
      DI = [];
    let uI = 0,
      qI = null;

    function dI() {
      return xI && (0, UI.n)()
    }

    function hI() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : IC.gameBridge.latest("inventory");
      if (EI && !ZI) {
        for (const zC of CC.player) {
          var FC;
          if (null !== zC) TI(null !== (FC = zC.icon) && void 0 !== FC ? FC : zC.name, aI)
        }
        for (const CC of [...QC.N, ...bI]) TI(CC, HI);
        XI()
      }
    }

    function TI(CC, FC) {
      FC.asked.has(CC) || QI.has(CC) || ("model" === IC.gameBridge.lookup("itemIcon", CC).kind ? (FC.asked.add(CC), DI.push({
        name: CC,
        slot: FC
      })) : QI.add(CC))
    }

    function BI(CC) {
      bI = CC, hI()
    }

    function XI() {
      !EI || ZI || null !== qI || 0 === DI.length || uI >= OI || (qI = (0, VI.g)((() => {
        qI = null;
        const CC = DI.shift();
        void 0 !== CC && EI && (uI++, mI(CC.name, CC.slot).finally((() => {
          uI--, XI()
        })), XI())
      }), {
        timeoutMs: RI
      }))
    }
    async function mI(CC, FC) {
      var zC, wC;
      if (await (0, UI.t)(), !EI) return void FC.asked.delete(CC);
      if (!(0, UI.n)()) return void(ZI = !0);
      const cC = window.devicePixelRatio,
        gC = null !== (zC = null === (wC = document.querySelector(FC.icon)) || void 0 === wC ? void 0 : wC.getBoundingClientRect().width) && void 0 !== zC ? zC : 0,
        yC = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
        kC = Math.round((gC > 0 ? gC : FC.fallbackRem * yC) * cC);
      try {
        await IC.gameBridge.query("blockIcon", {
          name: CC,
          size: kC,
          lineWidth: (0, WI.b)(cC)
        }) || FC.asked.delete(CC)
      } catch {
        FC.asked.delete(CC)
      }
    }
    var LI = zC(45122),
      lI = zC(3230),
      eI = zC(42459);
    let sI = !1,
      jI = null;
    async function KI() {
      const CC = "static/media/itemsprites.517792f38297d544.bin";
      if (!sI && null === (0, lI.n)()) {
        sI = !0;
        try {
          const [FC, {
            readItemSpriteSheet: IC
          }, {
            PacedItemSprites: wC
          }, {
            gunzipped: cC
          }, gC] = await Promise.all([YI(`${zC.p}${CC}`), zC.e(52).then((() => zC(65889))), zC.e(52).then((() => zC(65893))), zC.e(365).then((() => zC(55298))), (0, eI.f)()]);
          jI = new wC(IC(await cC(FC))), gC.answerFromItemSpriteSheet(jI), (0, oC.i)(oC.b.get("gameState")) || jI.resume()
        } catch (FC) {
          sI = !1, console.warn("[bloxd-wasm-client] the item sprite sheet did not load (the next join fetches it again)", FC)
        }
      }
    }
    async function YI(CC) {
      const FC = await fetch(CC);
      if (!FC.ok) throw new Error(`HTTP ${FC.status}`);
      return new Uint8Array(await FC.arrayBuffer())
    }
    var rI = zC(460),
      AI = zC(45137);

    function oI(CC) {
      return CC.map(Math.floor).join(" ")
    }

    function Cw(CC) {
      return null === CC.amount || 1 === CC.amount ? CC.name : `${CC.amount} ${CC.name}`
    }

    function Fw(CC) {
      const FC = [];
      null !== CC.game && FC.push(`Game: ${CC.game}.`);
      const zC = null === CC.health ? "" : `, health ${Math.round(CC.health)}${null===CC.maxHealth?"":` of ${Math.round(CC.maxHealth)}`}`;
      FC.push(`The player (the creator) stands at ${oI(CC.position)}${zC}, ${CC.creative?"in":"not in"} creative mode.`);
      const IC = CC.slots[CC.heldSlot];
      FC.push(IC ? `Holding (slot ${CC.heldSlot}): ${Cw(IC)}.` : `Holding nothing (slot ${CC.heldSlot} is empty).`);
      const wC = CC.slots.flatMap(((CC, FC) => CC ? [`slot ${FC}: ${Cw(CC)}`] : []));
      FC.push(wC.length > 0 ? `Inventory: ${wC.join(", ")}.` : "Inventory: empty.");
      const cC = FC => Math.hypot(FC.position[0] - CC.position[0], FC.position[1] - CC.position[1], FC.position[2] - CC.position[2]),
        gC = [...CC.nearby].sort(((CC, FC) => cC(CC) - cC(FC)));
      if (0 === gC.length) FC.push("No other players or mobs are near enough to see.");
      else {
        FC.push("Near them, nearest first:");
        for (const CC of gC.slice(0, 20)) {
          const zC = "player" === CC.kind ? `player "${CC.name||"?"}"` : CC.name && CC.name !== CC.kind ? `${CC.kind} "${CC.name}"` : CC.kind,
            IC = Math.round(cC(CC));
          FC.push(`- ${zC} at ${oI(CC.position)}, ${IC} block${1===IC?"":"s"} away`)
        }
        gC.length > 20 && FC.push(`- and ${gC.length-20} more further away`)
      }
      return CC.droppedItems > 0 && FC.push(`${CC.droppedItems} dropped item${1===CC.droppedItems?" is":"s are"} on the ground nearby.`), FC.join("\n")
    }
    var zw = zC(44744);

    function Iw(CC, FC) {
      if (!CC) return zw.c;
      const zC = CC.playerFeet();
      if (!zC) return "The player isn't in the world yet, so no blocks can be seen.";
      const IC = EC.j.yn,
        wC = (0, AI.l)(null !== FC && void 0 !== FC ? FC : zC, IC),
        cC = CC.chunkBlocks(wC);
      return cC ? (0, AI.e)(wC, IC, ((FC, zC, IC) => {
        const wC = cC(FC, zC, IC);
        return 0 === wC ? null : CC.blockName(wC).split("|")[0]
      }), zC) : `The chunk from ${wC.join(" ")} isn't loaded: only chunks near the player are. The player's feet are at ${zC.map(Math.floor).join(" ")}.`
    }

    function ww(CC) {
      var FC, zC, IC;
      if (!CC) return zw.g;
      const wC = CC.playerFeet();
      if (!wC) return "The player isn't in the world yet, so nothing in it can be seen.";
      const {
        slots: cC,
        heldSlot: gC
      } = CC.inventory();
      return Fw({
        game: null !== (FC = (0, Cz.b)().gameNameWithVariation) && void 0 !== FC ? FC : null,
        position: wC,
        health: null !== (zC = GC.d.get("_health")) && void 0 !== zC ? zC : null,
        maxHealth: null !== (IC = GC.d.get("_totalMaxHealth")) && void 0 !== IC ? IC : null,
        creative: !0 === GC.d.get("creative"),
        heldSlot: gC,
        slots: cC,
        nearby: CC.nearby(),
        droppedItems: CC.droppedItems()
      })
    }

    function gw(CC) {
      if (null === CC || void 0 === CC || !CC.isCoreRunning) return null;
      const {
        api: FC,
        chunks: zC,
        items: IC,
        tables: wC
      } = CC;
      return {
        playerFeet() {
          const CC = FC.wW(FC.localId);
          return null !== CC && void 0 !== CC && CC.every(Number.isFinite) ? CC : null
        },
        chunkBlocks: CC => zC.isLoaded(CC[0], CC[1], CC[2]) ? (CC, FC, IC) => zC.Vy(CC, FC, IC) : null,
        blockName: CC => wC.nameOfId(CC),
        inventory: () => ({
          slots: IC.playerItems().map((CC => CC ? {
            name: CC.name,
            amount: CC.amount
          } : null)),
          heldSlot: IC.selectedSlot
        }),
        nearby() {
          const zC = [];
          for (let wC = 0; wC < FC.idStr.length; wC++) {
            var IC;
            const cC = FC.idStr[wC],
              gC = FC.serverIds[wC],
              yC = FC.kinds[wC];
            if (null === cC || FC.isLocal(gC) || yC >>> QC.e !== QC.x.Lifeform) continue;
            const kC = FC.wW(gC),
              GC = rI.h[yC & QC.h];
            kC && void 0 !== GC && zC.push({
              kind: "Player" === GC ? "player" : GC,
              name: null !== (IC = CC.clientApi.getEntityName(cC)) && void 0 !== IC ? IC : null,
              position: kC
            })
          }
          return zC
        },
        droppedItems() {
          let CC = 0;
          for (let zC = 0; zC < FC.idStr.length; zC++) null !== FC.idStr[zC] && FC.kinds[zC] >>> QC.e === QC.x.Item && CC++;
          return CC
        }
      }
    }
    const yw = {
        worldCodeAiChunk: CC => Promise.resolve(Iw(gw((0, gC.h)()), CC)),
        worldCodeAiGameState: () => Promise.resolve(ww(gw((0, gC.h)())))
      },
      kw = function(CC) {
        const FC = Lz(),
          IC = Lz(),
          wC = new Set,
          cC = new Set,
          gC = () => {
            var FC, zC;
            return null !== (FC = null === (zC = CC.runtime()) || void 0 === zC ? void 0 : zC.currentViewer) && void 0 !== FC ? FC : null
          };
        let yC = null,
          kC = null;
        const GC = (CC, FC) => ({
            current: CC,
            watch(zC) {
              let IC = CC();
              return FC.add((() => {
                const FC = CC();
                FC !== IC && (IC = FC, zC(FC))
              }))
            }
          }),
          vC = CC => ({
            watch: FC => (CC.add(FC), () => {
              CC.delete(FC)
            })
          }),
          MC = CC => {
            const FC = gC(),
              zC = null === FC || void 0 === FC ? void 0 : FC.view;
            FC && zC && FC.seek(Math.max(0, Math.min(zC.totalTicks - 1, zC.tn + CC * WC.Md)))
          },
          NC = {
            replay: GC((() => {
              var CC;
              const FC = gC(),
                zC = null !== (CC = null === FC || void 0 === FC ? void 0 : FC.view) && void 0 !== CC ? CC : null;
              return null === FC || null === zC || zC.state === WC.sd.None ? (yC = null, null) : (yC = (0, nC.n)(yC, {
                id: FC.id,
                tn: zC.tn,
                totalTicks: zC.totalTicks,
                sn: WC.Md,
                playing: zC.state === WC.sd.Playing,
                speed: zC.speed,
                cameraMode: zC.cameraMode,
                freecam: "freecam" === zC.cameraMode
              }), yC)
            }), FC),
            replayEdits: GC((() => {
              var CC;
              const FC = gC(),
                zC = null !== (CC = null === FC || void 0 === FC ? void 0 : FC.view) && void 0 !== CC ? CC : null;
              return null === FC || null === zC || zC.state === WC.sd.None ? (kC = null, null) : (kC = (0, nC.n)(kC, {
                cameraKeyframes: [...FC.keyframes],
                playbackMark: zC.mark,
                fileName: FC.fileName,
                unsavedChanges: FC.unsavedChanges,
                suggestSaveAs: FC.suggestSaveAs
              }), kC)
            }), FC),
            replayRecorder: GC((() => {
              var FC, zC;
              return null !== (FC = null === (zC = CC.runtime()) || void 0 === zC ? void 0 : zC.recorder.current) && void 0 !== FC ? FC : Tz.e.states.replayRecorder.current()
            }), IC),
            replayVideoExporting: {
              current: dz.e,
              watch: CC => (0, pC.o)("replayViewer|videoExportChanged", (() => {
                CC((0, dz.e)())
              }))
            }
          },
          iC = {
            replayUiActionRequested: vC(cC),
            replayViewerRequested: vC(wC)
          },
          tC = CC => {
            for (const FC of wC) FC(CC)
          },
          JC = CC => {
            for (const FC of cC) FC(CC)
          },
          fC = () => {
            var IC;
            !0 === (null === (IC = gC()) || void 0 === IC ? void 0 : IC.isOpen) && Promise.all([zC.e(140), zC.e(293), zC.e(193), zC.e(94)]).then((() => zC(65865))).then((zC => {
              let {
                startWasmReplayVideoExport: IC
              } = zC;
              return IC({
                viewer: gC,
                canvas: () => {
                  var FC, zC;
                  return null !== (FC = null === (zC = CC.canvas) || void 0 === zC ? void 0 : zC.call(CC)) && void 0 !== FC ? FC : null
                },
                captureHost: () => {
                  var FC, zC;
                  return null !== (FC = null === (zC = CC.captureHost) || void 0 === zC ? void 0 : zC.call(CC)) && void 0 !== FC ? FC : null
                },
                watchViewer: FC.add,
                requestViewer: tC
              })
            }), (CC => {
              console.error("Couldn't load the video export", CC), Pz.NotificationProvider.showAlertPopup({
                title: "Video export failed",
                subtitle: "Check your connection, then try again."
              })
            })).catch((CC => {
              console.error("The video export failed", CC)
            }))
          },
          UC = {
            replayAction(CC) {
              if ((0, dz.e)()) return;
              const FC = gC();
              switch (CC) {
                case "replaySkipBack":
                  MC(-1);
                  break;
                case "replaySkipForward":
                  MC(1);
                  break;
                case "replaySpeedUp":
                case "replaySpeedDown":
                  null !== FC && void 0 !== FC && FC.view && FC.setSpeed((0, qz.g)(FC.view.speed, "replaySpeedUp" === CC ? "up" : "down"));
                  break;
                case "replayRecordKeyframe":
                  null === FC || void 0 === FC || FC.addKeyframe()
              }
            },
            setReplayPlaying(CC) {
              var FC, zC;
              (0, dz.e)() || (CC ? null === (FC = gC()) || void 0 === FC || FC.play() : null === (zC = gC()) || void 0 === zC || zC.pause())
            },
            seekReplay(CC) {
              var FC;
              let {
                tn: zC,
                ignorePlaybackMark: IC
              } = CC;
              null === (FC = gC()) || void 0 === FC || FC.seek(zC, null !== IC && void 0 !== IC && IC)
            },
            setReplayCameraMode(CC) {
              var FC;
              null === (FC = gC()) || void 0 === FC || FC.setCameraMode(CC)
            },
            syncReplayCameraMode() {},
            setReplayCameraKeyframe(CC) {
              var FC;
              null === (FC = gC()) || void 0 === FC || FC.setKeyframe(CC)
            },
            moveReplayCameraKeyframe(CC) {
              var FC;
              let {
                from: zC,
                to: IC
              } = CC;
              null === (FC = gC()) || void 0 === FC || FC.moveKeyframe(zC, IC)
            },
            deleteReplayCameraKeyframes(CC) {
              var FC;
              let {
                start: zC,
                end: IC
              } = CC;
              null === (FC = gC()) || void 0 === FC || FC.deleteKeyframes(zC, IC)
            },
            setReplayPlaybackMark(CC) {
              var FC;
              null === (FC = gC()) || void 0 === FC || FC.setMark(CC)
            },
            playReplayFromStart() {
              var CC;
              null === (CC = gC()) || void 0 === CC || CC.playFromStart()
            },
            cropReplay(CC) {
              var FC, zC;
              let {
                start: IC,
                end: wC
              } = CC;
              return !(0, dz.e)() && (null !== (FC = null === (zC = gC()) || void 0 === zC ? void 0 : zC.crop(IC, wC)) && void 0 !== FC && FC)
            },
            holdReplayForShaderPackFailure(CC) {
              const FC = gC();
              FC && (FC.holdForShaderPackFailure(), mz(CC))
            },
            exportReplayVideo() {
              fC()
            },
            toggleRecording() {
              var FC;
              null === (FC = CC.runtime()) || void 0 === FC || FC.recorder.toggleRecording()
            },
            saveClip() {
              var FC;
              null === (FC = CC.runtime()) || void 0 === FC || FC.recorder.saveClip()
            },
            setReplayViewerOpen(FC) {
              var zC;
              (0, uF.c)(FC) && (null === (zC = CC.runtime()) || void 0 === zC || zC.recorder.viewerShown(FC))
            },
            recordFlyingMiddleText(FC) {
              var zC;
              let {
                content: IC,
                GF: wC,
                angle: cC,
                vF: gC
              } = FC;
              null === (zC = CC.runtime()) || void 0 === zC || zC.recorder.recordFlyingText(JSON.stringify(IC), wC, cC, gC)
            },
            dragReplayCamera(FC) {
              var zC;
              let {
                dx: IC,
                dy: wC
              } = FC;
              null === (zC = CC.freecam()) || void 0 === zC || zC.drag(IC, wC)
            },
            moveReplayFreecam(FC) {
              var zC;
              null === (zC = CC.freecam()) || void 0 === zC || zC.move(FC)
            },
            holdReplayFreecamVertical(FC) {
              var zC;
              let {
                action: IC,
                held: wC
              } = FC;
              null === (zC = CC.freecam()) || void 0 === zC || zC.holdVertical(IC, wC)
            }
          },
          SC = CC => {
            var FC;
            const zC = gC(),
              IC = null !== (FC = null === zC || void 0 === zC ? void 0 : zC.view) && void 0 !== FC ? FC : null;
            Bz.has(CC) ? JC(CC) : Xz.has(CC) ? UC.replayAction(CC) : "replayPlayPause" === CC ? zC && IC && IC.state !== WC.sd.None && UC.setReplayPlaying(IC.state !== WC.sd.Playing) : "replayChangeCameraMode" === CC ? null === zC || void 0 === zC || zC.cycleCameraMode() : "replayExit" === CC ? !0 === (null === zC || void 0 === zC ? void 0 : zC.inPlayback) && (0, Cz.n)((0, hz.g)()) : "replayExportVideo" === CC && fC()
          };
        let PC = !1;
        return {
          states: NC,
          events: iC,
          commands: UC,
          lookups: {
            replayCamera() {
              var FC, zC, IC;
              return !0 !== (null === (FC = gC()) || void 0 === FC ? void 0 : FC.isOpen) ? null : null !== (zC = null === (IC = CC.cameraView) || void 0 === IC ? void 0 : IC.call(CC)) && void 0 !== zC ? zC : null
            },
            leaveGameReloadsPage() {
              var CC;
              return !0 === (null === (CC = gC()) || void 0 === CC ? void 0 : CC.inPlayback)
            }
          },
          feed: {
            viewerChanged: () => {
              var CC;
              const zC = !0 === (null === (CC = gC()) || void 0 === CC ? void 0 : CC.inPlayback);
              zC !== PC && (PC = zC, pC.k.sp("connectedGameChanged")), FC.fire()
            },
            recorderChanged: IC.fire,
            keyDown: CC => {
              var FC;
              const zC = (0, uF.b)() || !0 === (null === (FC = gC()) || void 0 === FC ? void 0 : FC.inPlayback);
              if (!cF.A.has(CC) || oC.b.get("clientEscMenuOptions").enableReplayMode || zC && "replayViewerOpen" === CC) {
                switch (CC) {
                  case "recordGame":
                    return void UC.toggleRecording();
                  case "recordClip":
                    return void((0, uF.b)() || UC.saveClip())
                }(0, dz.e)() || ("replayViewerOpen" !== CC ? CC.startsWith("replay") && zC && SC(CC) : tC("toggle"))
              }
            }
          }
        }
      }({
        runtime: wC.t,
        cameraView: () => {
          var CC;
          const FC = null === (CC = (0, gC.h)()) || void 0 === CC ? void 0 : CC.renderFrame;
          if (!FC) return null;
          const [zC, IC, wC] = FC.cameraPosition, [cC, yC, kC] = FC.cameraDirection;
          return {
            position: [zC, IC, wC],
            direction: [cC, yC, kC]
          }
        },
        canvas: () => {
          var CC, FC, zC;
          return null !== (CC = null === (FC = (zC = (0, cC.J)()).canvas) || void 0 === FC ? void 0 : FC.call(zC)) && void 0 !== CC ? CC : null
        },
        captureHost: () => {
          var CC, FC, zC;
          return null !== (CC = null === (FC = (zC = (0, cC.J)()).captureHost) || void 0 === FC ? void 0 : FC.call(zC)) && void 0 !== CC ? CC : null
        },
        freecam: wC.q
      }),
      Gw = {
        states: {
          ...RF,
          ...EF.k,
          ...kw.states,
          ...sz,
          ...zF
        },
        events: {
          ...OF,
          ...bC,
          ...EF.f,
          ...BC.e,
          ...GI.l,
          ...kw.events,
          ...jz,
          ...TC.h
        },
        commands: {
          ...hC,
          ...xF,
          ...ZC,
          ...EF.d,
          ...bz,
          ...kI,
          ...TC.e,
          ...Iz,
          ...kw.commands,
          ...II,
          ...IF,
          ...JI,
          ...QF
        },
        queries: {
          ...EF.g,
          ...yw
        },
        lookups: {
          ...ZF,
          ...YC,
          ...GI.m,
          ...kw.lookups,
          ...dC,
          ...uz,
          ...tI,
          ...wF
        }
      };

    function vw() {
      (0, yC.c)(RC.m), (0, wC.v)(kw.feed), (0, BC.h)(), xz || (xz = !0, (0, RC.j)(eC.o, (CC => {
        const FC = (0, jC.g)(eC.o, CC);
        "string" === typeof FC && Promise.resolve().then((() => zC(5417))).then((CC => {
          let {
            onCosmeticPackGranted: zC
          } = CC;
          zC(FC)
        }))
      })), (0, RC.j)(eC.hb, (CC => {
        const FC = (0, jC.g)(eC.hb, CC);
        "number" === typeof FC && pC.k.sp("serverUpdating", Date.now() + FC, !0)
      })), (0, RC.j)(eC.K, (CC => {
        const FC = (0, jC.g)(eC.K, CC);
        if ((0, jC.c)(FC)) {
          const {
            JI: CC,
            fI: zC
          } = FC;
          Sz({
            JI: "string" === typeof CC ? CC : null,
            fI: "string" === typeof zC ? zC : null
          })
        }
      })), (0, RC.j)(PC.Lc.NewUiRequest, (CC => {
        const FC = (0, jC.k)(CC);
        (0, jC.c)(FC) && "number" === typeof FC.id && (0, jC.c)(FC.clientParameters) && az(FC.id, FC.clientParameters)
      })), (0, RC.j)(eC.ab, (CC => {
        const FC = (0, jC.g)(eC.ab, CC);
        "number" === typeof FC && Hz(FC)
      })), (0, RC.g)(Rz), (0, RC.j)(PC.Lc.UiRequestPopup, (CC => {
        const FC = (0, jC.k)(CC);
        if ((0, jC.c)(FC) && "number" === typeof FC.id && ("string" === typeof FC.text || (0, jC.c)(FC.text) && "string" === typeof FC.text.translationKey)) {
          const CC = FC.id;
          Oz(CC, FC.text, !0 === FC.destructive, (FC => {
            bz.answerUiRequest({
              id: CC,
              accepted: FC
            })
          }))
        }
      })), (0, RC.j)(PC.Lc.TopRightHelper, (CC => {
        const FC = (0, jC.k)(CC);
        void 0 !== FC && pC.k.sp("TopRightHelper", FC, !0)
      })), (0, RC.j)(PC.Lc.TaskProgress, (CC => {
        const FC = (0, jC.k)(CC);
        (0, jC.c)(FC) && "string" === typeof FC.taskId && "number" === typeof FC.progress && Nz({
          taskId: FC.taskId,
          progress: FC.progress
        })
      }))), wI || (wI = !0, (0, RC.j)(eC.v, (CC => {
        const FC = (0, jC.g)(eC.v, CC);
        (0, jC.c)(FC) && pC.k.sp("showShopFromServer", {
          toggle: FC.fF,
          UF: FC.UF
        }, !0)
      })), (0, RC.j)(PC.Lc.OverShopInfo, (CC => {
        const FC = (0, jC.k)(CC);
        (0, jC.c)(FC) && pC.k.sp("overShopInfo", FC.info, !0)
      })), (0, RC.j)(PC.Lc.ShowShopTutorial, (() => {
        pC.k.sp("showShopTutorial", null, !0)
      }))), oz || (oz = !0, (0, RC.e)((() => {
        var CC;
        (0, Kz.resetLeaveEvents)(), null === (CC = CI) || void 0 === CC || CC(), CI = (0, RC.c)() ? (0, rz.q)(RC.c) : null, (0, RC.c)() || pC.k.QJ()
      })), (0, RC.j)(PC.Lc.SetCookie, (CC => {
        const FC = (0, jC.k)(CC),
          zC = (0, Cz.b)().gameNameWithVariation;
        (0, jC.c)(FC) && "string" === typeof FC.key && null !== zC && (0, Yz.setCookie)(zC, FC.key, FC.value)
      })), (0, RC.j)(PC.Lc.LeaveValues, (CC => {
        const FC = (0, jC.k)(CC);
        if ((0, jC.c)(FC) && "string" === typeof FC.leaveEventType) {
          const {
            leaveEventType: CC,
            category: zC,
            subCategory: IC,
            value: wC
          } = FC;
          (0, Kz.updateLeaveValue)({
            leaveEventType: CC,
            category: zC,
            subCategory: IC,
            value: wC
          })
        }
      })), (0, RC.j)(PC.Lc.CustomAnalyticsEvent, (CC => {
        const FC = (0, jC.k)(CC);
        if ((0, jC.c)(FC) && "string" === typeof FC.cat1) {
          const {
            cat1: CC,
            cat2: zC,
            cat3: IC,
            value: wC
          } = FC;
          (0, Kz.logCustomAnalyticsEvent)({
            cat1: CC,
            cat2: zC,
            cat3: IC,
            value: wC
          })
        }
      })), (0, RC.j)(PC.Lc.ProgressionEvent, (CC => {
        const FC = (0, jC.k)(CC);
        if ((0, jC.c)(FC)) {
          const {
            type: CC,
            location1: zC,
            location2: IC,
            location3: wC,
            score: cC
          } = FC;
          (0, Kz.logProgressionEvent)({
            type: CC,
            location1: zC,
            location2: IC,
            location3: wC,
            score: cC
          })
        }
      })), (0, RC.j)(PC.Lc.ResourceEvent, (CC => {
        const FC = (0, jC.k)(CC);
        if ((0, jC.c)(FC)) {
          const {
            type: CC,
            resourceType: zC,
            amount: IC,
            category: wC,
            itemName: cC
          } = FC;
          (0, Kz.logResourceEvent)({
            type: CC,
            resourceType: zC,
            amount: IC,
            category: wC,
            itemName: cC
          })
        }
      })), (0, RC.j)(PC.Lc.LeaderboardResponse, (CC => {
        const FC = (0, jC.k)(CC);
        if ((0, jC.c)(FC)) {
          const {
            category: CC,
            timeframe: zC,
            seeTop: IC,
            data: wC
          } = FC;
          pC.k.sp("leaderboardResponse", {
            category: CC,
            timeframe: zC,
            seeTop: IC,
            data: wC
          })
        }
      })), (0, RC.j)(eC.B, (CC => {
        const FC = (0, jC.g)(eC.B, CC);
        "string" === typeof FC && (0, Az.d)(CC.conn, FC)
      })), (0, RC.j)(eC.C, (CC => {
        const FC = (0, jC.g)(eC.C, CC);
        "string" === typeof FC && console.error(`[logErrorToConsole]: ${FC}`)
      }))), rC || (rC = !0, (0, RC.j)(PC.Lc.ProgressBarUpdate, (CC => {
        const FC = (0, jC.k)(CC);
        (0, jC.c)(FC) && pC.k.sp("progressBarUpdate", FC, !0)
      })), (0, RC.j)(eC.z, (CC => {
        const FC = (0, jC.g)(eC.z, CC);
        FC && pC.k.sp("middleScreenBarInitiate", {
          duration: FC.Lz,
          lz: FC.lz,
          horizBarRemOffset: FC.ez
        }, !0)
      })), (0, RC.j)(PC.Lc.RemoveMiddleScreenBar, (() => {
        pC.k.sp("middleScreenBarRemove")
      })), (0, RC.j)(eC.eb, (CC => {
        const FC = (0, jC.g)(eC.eb, CC);
        if (FC) {
          var zC;
          const CC = FC.yC ? null === (zC = (0, gC.h)()) || void 0 === zC ? void 0 : zC.renderFrame.projectDirectionToScreenPos(FC.yC) : void 0;
          pC.k.sp("sendHitmarker", {
            gC: FC.gC,
            screenPos: CC
          }, !0)
        }
      })), (0, RC.j)(eC.ib, (CC => {
        const FC = (0, jC.g)(eC.ib, CC);
        if (FC) {
          const {
            id: CC,
            position: zC,
            style: IC,
            sz: wC,
            Kz: cC
          } = FC;
          pC.k.sp("setDirectionArrow", {
            id: CC,
            position: zC,
            style: IC,
            text: KC(wC),
            Kz: cC
          }, !0)
        }
      })), (0, RC.j)(eC.i, (CC => {
        const FC = (0, jC.g)(eC.i, CC);
        FC && pC.k.sp("clearDirectionArrow", {
          id: FC.id
        }, !0)
      })), (0, RC.j)(eC.u, (CC => {
        const FC = (0, jC.g)(eC.u, CC);
        FC && pC.k.sp("flyingMiddleMessage", {
          content: KC(FC.gF),
          GF: FC.GF,
          vF: FC.vF
        }, !0)
      })), (0, RC.j)(PC.Lc.WorldVariation, (CC => {
        const FC = (0, jC.k)(CC);
        if ("string" === typeof FC) {
          const CC = FC === XC.f ? null : {
            message: `Currently loaded as variation: ${FC}`,
            type: "Warning"
          };
          pC.k.sp("showPermanentBottomMessage", CC, !0)
        }
      })), (0, RC.j)(eC.L, (CC => {
        const FC = (0, jC.g)(eC.L, CC);
        FC && AC(FC.id, FC.Vc)
      })), (0, RC.j)(eC.Z, (CC => {
        const FC = (0, jC.g)(eC.Z, CC);
        "number" === typeof FC && lC.e.cancelQTE(FC)
      })), (0, RC.e)((() => {
        lC.e.reset()
      })), (0, RC.g)((() => {
        lC.e.reset()
      })), (0, RC.j)(PC.Lc.EditItemCraftingRecipes, (CC => {
        const FC = (0, jC.k)(CC);
        (0, jC.c)(FC) && pC.k.sp("craftingRecipesEdited", {
          itemName: FC.craftingRecipeItemName,
          recipesForItem: FC.recipesForItem
        })
      })), (0, RC.j)(eC.X, (CC => {
        const FC = (0, jC.g)(eC.X, CC);
        FC && pC.k.sp("craftingRecipesEdited", {
          itemName: FC.aI,
          recipesForItem: []
        })
      }))), (0, GI.e)(), zz || (zz = !0, (0, RC.j)(eC.m, (CC => {
        const FC = (0, jC.g)(eC.m, CC);
        void 0 !== FC && (0, Fz.r)(FC)
      }))), kz || (kz = !0, zC.e(234).then((() => zC(65860))).then((CC => {
        yz = CC
      }), (CC => {
        console.error("[bloxd-wasm-client] the menu keys' checks did not load", CC)
      })), (0, AF.N)((CC => {
        CC || !(0, AF.h)() || (0, YF.isMobile)() || !rF.k.getItem("disableFullscreen") || (0, dF.q)() || (KF.f.openEscMenu(), (0, oF.j)())
      })), (0, TF.h)((CC => {
        let {
          action: FC,
          down: zC,
          press: IC
        } = CC;
        var cC, gC;
        (0, wC.c)() || (zC ? null === (cC = nz[FC]) || void 0 === cC || cC.call(nz, vz(IC)) : null === (gC = Mz[FC]) || void 0 === gC || gC.call(Mz))
      }))), sF || (sF = !0, (0, TF.h)((CC => {
        if ((0, wC.c)()) return;
        const FC = (0, TF.d)(CC) ? "primary-fire" : CC.action;
        var zC;
        if (CC.down) {
          if (0 === (CC.flags & hF.e.Synthetic)) {
            var IC;
            null === (IC = lF[FC]) || void 0 === IC || IC.call(lF)
          }
        } else null === (zC = eF[FC]) || void 0 === zC || zC.call(eF)
      }))), kF || (kF = !0, (0, cC.t)(GF)), IC.gameBridge.attach(Gw), (0, IC.installPageSources)({
        commands: {
          ...IC.DEFAULT_CLIENT_PAGE_SOURCES.commands,
          setChunkAddDistance: SI.l,
          prewarmCreativeIcons: BI
        },
        queries: LI.wasmIconQueries,
        lookups: {
          ...IC.DEFAULT_CLIENT_PAGE_SOURCES.lookups,
          ...LI.g,
          xW: SI.f,
          drawCallStats: PI.i,
          iconsDrawAhead: dI
        }
      }), (0, fI.e)(), (0, LI.c)(), (0, YF.isWebKit)() || (0, UI.t)(), xI || (xI = !0, pC.k.subscribe("gameJoined", (() => {
        var CC;
        EI = !1, null === (CC = qI) || void 0 === CC || CC(), qI = null;
        for (const {
            name: FC,
            slot: zC
          }
          of DI.splice(0)) zC.asked.delete(FC)
      })), pC.k.subscribe("gamePlayable", (() => {
        EI = !0, hI()
      })), IC.gameBridge.subscribe("inventory", hI), IC.gameBridge.subscribe("itemIconsVersion", (() => {
        QI.clear(), hI()
      }))), pC.k.subscribe("gamePlayable", (() => {
        KI()
      })), pC.k.subscribe("appManagerUpdated|gameState", (CC => {
        var FC, zC;
        (0, oC.i)(CC) ? null === (FC = jI) || void 0 === FC || FC.pause(): null === (zC = jI) || void 0 === zC || zC.resume()
      }))
    }
  },
  42459: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => gC,
      f: () => yC
    });
    var IC = zC(42468);
    let wC = null,
      cC = null;

    function gC() {
      return wC ??= zC.e(87).then((() => zC(45344))).catch((CC => {
        throw wC = null, CC
      })), wC
    }

    function yC() {
      return cC ??= Promise.all([gC(), (0, IC.e)()]).then((CC => {
        let [FC] = CC;
        return FC
      }), (CC => {
        throw cC = null, CC
      })), cC
    }
  },
  10672: (CC, FC, zC) => {
    function IC(CC) {
      let FC = cC[CC];
      const zC = CC.split(" ");
      if (zC.splice(zC.length - 2, 2), zC.length > 0) {
        const CC = zC.join(" "),
          IC = wC[CC];
        IC && (FC = IC)
      }
      return FC
    }
    zC.d(FC, {
      b: () => cC,
      e: () => IC
    });
    const wC = {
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
      cC = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  43246: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => gC,
      c: () => wC,
      e: () => cC,
      i: () => yC,
      j: () => kC
    });
    var IC = zC(830);
    const wC = "Plugin|LobbyPromo|Offer",
      cC = "Plugin|LobbyPromo|Open",
      gC = "Plugin|LobbyPromo|Close",
      yC = "lobbyPromoShown";

    function kC(CC) {
      if (null === CC || "object" !== typeof CC) return null;
      const FC = CC.pack;
      return (0, IC.x)(FC) ? {
        pack: FC
      } : null
    }
  },
  10852: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => IC
    });
    const IC = {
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
  40079: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => IC,
      i: () => wC
    });
    const IC = "bedwarsQuickBuy",
      wC = ["damage", "protection", "generator"]
  },
  8752: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => IC
    });
    const IC = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);