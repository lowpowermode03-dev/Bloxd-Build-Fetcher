export const id = 65;
export const ids = [65];
export const modules = {
  45212: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => nD,
      f: () => kD,
      j: () => mD
    });
    const cD = 6e3;

    function mD(DD, ED) {
      return [Math.floor(DD[0] / ED) * ED, Math.floor(DD[1] / ED) * ED, Math.floor(DD[2] / ED) * ED]
    }

    function kD(DD) {
      const ED = (null !== DD && void 0 !== DD ? DD : "").match(/-?\d+(?:\.\d+)?/g);
      return ED && ED.length >= 3 ? [Number(ED[0]), Number(ED[1]), Number(ED[2])] : null
    }

    function TD(DD, ED) {
      return DD === ED ? String(DD) : `${DD}-${ED}`
    }

    function vD(DD, ED, aD, cD) {
      const mD = [];
      let kD = new Map;
      for (let TD = DD[2]; TD < DD[2] + ED; TD++) {
        const vD = new Map;
        let nD = DD[0];
        for (; nD < DD[0] + ED;) {
          const mD = cD(nD, aD, TD);
          let sD = nD;
          for (; sD + 1 < DD[0] + ED && cD(sD + 1, aD, TD) === mD;) sD++;
          if (null !== mD) {
            const DD = `${nD} ${sD} ${mD}`,
              ED = kD.get(DD);
            ED ? (ED.z1 = TD, kD.delete(DD), vD.set(DD, ED)) : vD.set(DD, {
              x0: nD,
              x1: sD,
              z0: TD,
              z1: TD,
              name: mD
            })
          }
          nD = sD + 1
        }
        mD.push(...kD.values()), kD = vD
      }
      return mD.push(...kD.values()), mD.sort(((DD, ED) => DD.z0 - ED.z0 || DD.x0 - ED.x0)).map((DD => `x${TD(DD.x0,DD.x1)} z${TD(DD.z0,DD.z1)} ${DD.name}`))
    }

    function nD(DD, ED, aD, mD) {
      let kD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : cD;
      const nD = [DD[0] + ED - 1, DD[1] + ED - 1, DD[2] + ED - 1],
        sD = null !== mD && mD.every(((ED, aD) => Math.floor(ED) >= DD[aD] && Math.floor(ED) <= nD[aD])),
        ID = [`The chunk from ${DD.join(" ")} to ${nD.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
      null !== mD && ID.push(`The player's feet are at ${mD.map(Math.floor).join(" ")}, ${sD?"in this chunk":"outside this chunk"}.`);
      const uD = [];
      for (let cD = DD[1]; cD <= nD[1]; cD++) {
        const mD = vD(DD, ED, cD, aD).join("; "),
          kD = uD[uD.length - 1];
        (null === kD || void 0 === kD ? void 0 : kD.boxes) === mD ? kD.to = cD : uD.push({
          from: cD,
          to: cD,
          boxes: mD
        })
      }
      const yD = uD.filter((DD => "" !== DD.boxes));
      0 === yD.length && ID.push("It is all air.");
      let SD = ID.join("\n").length;
      for (const cD of yD) {
        const DD = `y${TD(cD.from,cD.to)}: ${cD.boxes}`;
        if (SD += DD.length + 1, SD > kD) {
          ID.push(`Cut short: the layers from y${cD.from} up aren't shown, as there are too many blocks.`);
          break
        }
        ID.push(DD)
      }
      return ID.join("\n")
    }
  },
  13704: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => mD
    });
    var cD = aD(25);

    function mD() {
      return !cD.d.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  43428: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => TD,
      g: () => kD,
      i: () => mD
    });
    const cD = [.25, .5, 1, 2, 4, 8, 16];

    function mD(DD, ED) {
      const aD = cD;
      let mD = aD.indexOf(DD);
      return -1 === mD && (mD = aD.findIndex((ED => ED >= DD)), -1 === mD && (mD = aD.length - 1)), "up" === ED ? aD[Math.min(mD + 1, aD.length - 1)] : aD[Math.max(mD - 1, 0)]
    }

    function kD(DD) {
      return DD <= cD[0]
    }

    function TD(DD) {
      return DD >= cD[cD.length - 1]
    }
  },
  13624: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => vD,
      c: () => ID,
      e: () => TD,
      i: () => nD,
      k: () => sD,
      m: () => uD
    });
    var cD = aD(28),
      mD = aD(2797);

    function kD() {
      var DD, ED;
      return null !== (DD = null === (ED = mD.e.get("_spectatorHud")) || void 0 === ED ? void 0 : ED.watchingId) && void 0 !== DD ? DD : null
    }

    function TD() {
      return null !== kD()
    }

    function vD() {
      var DD;
      return null !== (null !== (DD = mD.e.get("_spectatorHud")) && void 0 !== DD ? DD : null)
    }

    function nD(DD) {
      return function() {
        TD() || DD(...arguments)
      }
    }

    function sD(DD) {
      const ED = nD(DD),
        aD = [(0, cD.m)("yourAttackHit", ED), (0, cD.m)("damagedByOtherPlayer", ED), (0, cD.m)("localGunHitmarker", DD)];
      return () => {
        for (const DD of aD) DD()
      }
    }

    function ID(DD, ED) {
      if (null === DD || void 0 === DD) return !1;
      const aD = kD();
      return null === aD ? ED(DD) : `${DD}` === `${aD}`
    }

    function uD(DD) {
      let ED = kD();
      return mD.e.subscribe("_spectatorHud", (() => {
        const aD = kD();
        aD !== ED && (ED = aD, DD(aD))
      }))
    }
  },
  42470: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => sD,
      f: () => nD
    });
    var cD = aD(6974),
      mD = aD(6978);
    let kD = null,
      TD = null;

    function vD(DD) {
      const ED = DD.startsWith(mD.l),
        aD = DD.startsWith(mD.n),
        [cD, kD = cD, TD = cD] = (ED ? DD.slice(mD.l.length) : aD ? DD.slice(mD.n.length) : DD).split(mD.k);
      return {
        top: cD,
        left: kD,
        right: TD,
        half: ED,
        pane: aD
      }
    }

    function nD() {
      return TD ??= aD.e(0).then((() => aD(45416))).then((DD => {
        let {
          BLOCK_FACE_RUNS: ED,
          BLOCK_FACES: aD,
          MAX_FACE_ITEM_ID: cD
        } = DD;
        kD = {
          codes: (0, mD.x)(ED, cD + 1),
          pool: aD.split(mD.q).map(vD)
        }
      }), (DD => {
        throw TD = null, DD
      })), TD
    }

    function sD(DD) {
      const ED = null === kD ? void 0 : (0, cD.d)(DD),
        aD = void 0 === ED ? 0 : kD.codes[ED];
      return 0 === aD ? void 0 : kD.pool[aD - 1]
    }
  },
  42492: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => vD,
      f: () => TD
    });
    var cD = aD(6978);
    let mD = null,
      kD = null;

    function TD() {
      return kD ??= aD.e(311).then((() => aD(42323))).then((DD => {
        let {
          ITEM_SPRITES: ED,
          ITEM_SPRITES_WITHOUT_FILE: aD,
          ITEM_FILES_WITHOUT_SPRITE: kD
        } = DD;
        mD = function(DD, ED, aD) {
          const mD = new Set,
            kD = (0, cD.w)(ED);
          let TD = 0;
          for (const [cD, vD] of DD.entries()) cD === kD[TD] ? TD++ : mD.add(vD);
          if ("" !== aD)
            for (const vD of aD.split(cD.q)) mD.add(vD);
          return mD
        }(ED.split(cD.q), aD, kD)
      }), (DD => {
        throw kD = null, DD
      })), kD
    }

    function vD(DD) {
      var ED, aD;
      return null !== (ED = null === (aD = mD) || void 0 === aD ? void 0 : aD.has(DD)) && void 0 !== ED && ED
    }
  },
  8550: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => WD,
      f: () => VD
    });
    var cD = aD(1796),
      mD = aD(28);
    var kD = aD(148);
    var TD = aD(433);
    var vD = aD(4936),
      nD = aD(8559),
      sD = aD(8582),
      ID = aD(8351);
    class uD {
      constructor(DD, ED, aD, cD, mD, kD) {
        this.id = DD, this.type = ED, this.parameters = aD, this.tearDownNotification = cD, this.onDonePromise = mD, this.resolveRequest = kD
      }
    }
    const yD = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class SD {
      constructor(DD, ED, aD, cD, mD, kD) {
        this.id = DD, this.type = ED, this.parameters = aD, this.resolveRequest = cD, this.onDonePromise = mD, this.tearDownNotification = kD, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const TD = VD[ED];
        if (!TD) throw console.error(`No QTE implementation registered for type: ${ED}`), new Error(`No QTE implementation registered for type: ${ED}`);
        this.implementation = new TD(aD, (DD => {
          this.isCompleted = !0, this.resolveRequest(DD)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = mD.l.subscribe("QTEMouseState", (DD => {
          let {
            isDown: ED
          } = DD;
          this.isCompleted || this.implementation.handleMouseInput(ED)
        })), this.stopInputActions = (0, sD.h)((DD => {
          this.isCompleted || !yD.has(DD.action) && !(0, sD.f)(DD) || this.implementation.handleMouseInput(DD.down)
        })), this.tickSub = mD.l.subscribe("noaTick", (DD => {
          if (this.isCompleted) return;
          const ED = DD / 1e3;
          this.implementation.handleTick(ED)
        })), this.stopShellTicks = (0, nD.A)((() => {
          this.isCompleted || this.implementation.handleTick(vD.q / 1e3)
        }))
      }
      cleanup() {
        var DD, ED;
        this.mouseSub && (mD.l.unsubscribe(this.mouseSub), this.mouseSub = null), null === (DD = this.stopInputActions) || void 0 === DD || DD.call(this), this.stopInputActions = null, null === (ED = this.stopShellTicks) || void 0 === ED || ED.call(this), this.stopShellTicks = null, this.tickSub && (mD.l.unsubscribe(this.tickSub), this.tickSub = null)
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
    const CD = new cD.d,
      FD = new Map;
    let jD = null;
    const VD = {
      progressBar: class {
        constructor(DD, ED, aD) {
          var cD, mD, kD, TD;
          this.resolveRequest = ED, this.tearDownNotification = aD, this.progress = 0, this.lk = void 0, this.hk = void 0, this.Yk = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const vD = DD;
          this.lk = null !== (cD = vD.lk) && void 0 !== cD ? cD : .075, this.hk = null !== (mD = vD.hk) && void 0 !== mD ? mD : 1, this.progress = null !== (kD = vD.fk) && void 0 !== kD ? kD : 30, this.Yk = null !== (TD = vD.Yk) && void 0 !== TD && TD, this.parameters = vD
        }
        handleMouseInput(DD) {
          DD && !this.isCompleted && (this.clickCount++, this.progress += this.hk, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.lk, this.Yk && this.progress <= 0) this.complete(!1);
            else if (this.progress <= 0) this.progress = 0;
          else if (this.progress >= 100) return void this.complete(!0)
        }
        complete(DD) {
          this.isCompleted = !0, this.resolveRequest(DD)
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
        constructor(DD, ED, aD) {
          var cD;
          this.resolveRequest = ED, this.tearDownNotification = aD, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = DD, this.timeWindowMs = null !== (cD = this.parameters.gk) && void 0 !== cD ? cD : 3e3, this.startTime = Date.now()
        }
        handleMouseInput(DD) {
          if (!DD || this.isCompleted) return;
          Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
        }
        handleTick() {
          if (this.isCompleted) return;
          Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
        }
        complete(DD) {
          this.isCompleted = !0, this.resolveRequest(DD)
        }
        getState() {
          const DD = Date.now() - this.startTime,
            ED = Math.max(0, this.timeWindowMs - DD);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: ED,
              gk: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(DD, ED, aD) {
          var cD;
          this.resolveRequest = ED, this.tearDownNotification = aD, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const mD = DD;
          this.parameters = {
            ...mD,
            DT: kD.c.clamp(mD.DT, .05, 1)
          }, this.progress = null !== (cD = mD.fk) && void 0 !== cD ? cD : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        handleMouseInput(DD) {
          this.isMouseDown = DD
        }
        handleTick(DD) {
          this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(DD))
        }
        updateMover() {
          this.ticksUntilDirectionChange--, (this.ticksUntilDirectionChange <= 0 || Math.abs(this.moverPosition - this.moverTarget) < .02) && this.pickNewMoverTarget();
          const DD = Math.sign(this.moverTarget - this.moverPosition);
          this.moverPosition += DD * this.parameters.ET * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const DD = kD.c.clamp(1 - .7 * this.parameters.aT, 0, 1.4);
          return Math.floor(60 * DD + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.cT : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = kD.c.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const DD = this.parameters.DT / 2,
            ED = DD,
            aD = 1 - DD;
          this.catchZonePosition <= ED ? (this.catchZonePosition = ED, this.catchZoneVelocity = 0) : this.catchZonePosition >= aD && (this.catchZonePosition = aD, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const DD = this.parameters.DT / 2;
          return this.moverPosition >= this.catchZonePosition - DD && this.moverPosition <= this.catchZonePosition + DD
        }
        updateProgress(DD) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.mT * DD : this.progress -= this.parameters.kT * DD, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.Yk && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
        }
        complete(DD) {
          this.isCompleted = !0, this.resolveRequest(DD)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              catchZonePosition: this.catchZonePosition,
              DT: this.parameters.DT,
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
        constructor(DD, ED, aD) {
          var cD, mD, TD, vD, nD;
          this.resolveRequest = ED, this.tearDownNotification = aD, this.startTime = void 0, this.speed = void 0, this.vT = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const sD = DD;
          this.parameters = {
            ...sD,
            speed: null !== (cD = sD.speed) && void 0 !== cD ? cD : .5,
            vT: kD.c.clamp(sD.vT, .05, 1),
            label: null !== (mD = sD.label) && void 0 !== mD ? mD : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (TD = sD.icon) && void 0 !== TD ? TD : null,
            scale: null !== (vD = sD.scale) && void 0 !== vD ? vD : 1,
            rotation: null !== (nD = sD.rotation) && void 0 !== nD ? nD : 0
          }, this.speed = this.parameters.speed, this.vT = this.parameters.vT, this.startTime = Date.now()
        }
        handleMouseInput(DD) {
          if (DD) {
            this.updateMarkerPosition();
            const DD = Math.abs(this.markerPosition - .5) <= this.vT / 2;
            this.complete(DD)
          }
        }
        handleTick() {
          this.isCompleted || this.updateMarkerPosition()
        }
        updateMarkerPosition() {
          const DD = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
          this.markerPosition = DD <= .5 ? 2 * DD : 2 - 2 * DD
        }
        complete(DD) {
          this.isCompleted = !0, this.resolveRequest(DD)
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
        constructor(DD, ED, aD) {
          this.resolveRequest = ED, this.tearDownNotification = aD, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = DD, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(DD) {
          if (!DD || this.isCompleted) return;
          const ED = this.getOuterCircleProgress();
          if (ED <= this.parameters.uT && ED >= -this.parameters.uT) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.sT) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, TD.L)(this.parameters.yT) && this.misses > this.parameters.yT ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.uT && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.IT
        }
        complete(DD) {
          this.isCompleted = !0, this.resolveRequest(DD)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              outerCircleProgress: this.getOuterCircleProgress(),
              successes: this.successes,
              sT: this.parameters.sT,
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

    function eD() {
      (0, ID.l)(vD.x.Qte, jD ? vD.x.Qte : 0), jD ? mD.l.Ou("qteStateUpdated", jD.getState()) : mD.l.Ou("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class bD {
      constructor(DD, ED) {
        this.resultPromise = DD, this.tearDownQTE = ED
      }
      static create(DD, ED, aD) {
        const cD = Promise.race([DD, ED]);
        return new bD(cD, aD)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class WD {
      static queueQTE(DD, ED, aD) {
        let cD, mD;
        const kD = new Promise((DD => {
            cD = DD
          })),
          TD = new Promise((DD => {
            mD = () => {
              DD("qteTornDown")
            }
          })),
          vD = Promise.race([kD, TD]).then((() => {})),
          nD = new uD(DD, ED, aD, mD, vD, cD);
        return FD.set(DD, nD), CD.enqueue(nD), jD || this.processNextQTE(), bD.create(kD, TD, mD)
      }
      static async processNextQTE() {
        if (jD || CD.isEmpty()) return void(CD.isEmpty() && jD && (jD = null, eD()));
        const DD = await CD.dequeue();
        if (!FD.has(DD.id)) return void await this.processNextQTE();
        FD.delete(DD.id);
        const ED = new SD(DD.id, DD.type, DD.parameters, DD.resolveRequest, DD.onDonePromise, DD.tearDownNotification);
        jD = ED, eD();
        try {
          await ED.waitUntilDone()
        } catch (aD) {
          console.error("Error while waiting for QTE to resolve:", aD.stack)
        }
        jD === ED && (jD.cleanup(), jD = null, eD()), await this.processNextQTE()
      }
      static cancelQTE(DD) {
        if (jD && jD.id === DD) return jD.tearDown(), jD = null, eD(), void this.processNextQTE();
        const ED = FD.get(DD);
        ED && (FD.delete(DD), ED.tearDownNotification())
      }
      static getCurrentState() {
        return jD ? jD.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        jD && (jD.tearDown(), jD = null), FD.forEach(((DD, ED) => {
          this.cancelQTE(ED)
        })), CD.emptyQueue(), FD.clear(), eD()
      }
    }
  },
  45089: (DD, ED, aD) => {
    function cD(DD) {
      return "string" === typeof DD ? DD : DD.key
    }
    aD.d(ED, {
      b: () => mD,
      c: () => cD
    });
    class mD {
      constructor(DD, ED) {
        this.layout = ED, this.layers = new Map;
        const aD = DD.split("\n"),
          cD = ED.imagesPerAtlas.reduce(((DD, ED) => DD + ED), 0);
        aD.length === cD && ED.blockAtlasUrls.length === ED.imagesPerAtlas.length ? aD.forEach(((DD, ED) => {
          this.layers.set(DD, ED)
        })) : console.warn(`[blockIcon] icons draw from texture files: ${aD.length} texture names for the built atlas's ${cD} layers`)
      }
      cell(DD, ED) {
        const aD = this.layers.get(DD);
        if (void 0 === aD) return null;
        const {
          blockAtlasUrls: cD,
          imagesPerAtlas: mD,
          blockAtlasWidth: kD
        } = this.layout;
        let TD = 0,
          vD = aD;
        for (; vD >= mD[TD];) vD -= mD[TD], TD++;
        return {
          key: `atlas:${aD}`,
          sheetUrl: cD[TD],
          top: vD * kD,
          size: kD,
          fileUrl: ED
        }
      }
    }
  },
  14060: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => kD
    });
    let cD = null,
      mD = null;

    function kD() {
      return cD ??= Promise.all([aD.e(314), aD.e(1)]).then((() => aD(45319))).then((DD => (mD = DD, DD)), (DD => {
        throw cD = null, DD
      })), cD
    }
  },
  13609: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => mD
    });
    var cD = aD(1564);

    function mD(DD, ED) {
      var aD, mD;
      try {
        const aD = (0, cD.c)();
        if ("function" === typeof aD) {
          const cD = new aD(DD, ED);
          if (cD.type === DD) return cD
        }
      } catch {}
      const kD = document.createEvent("Event");
      return kD.initEvent(DD, null !== (aD = null === ED || void 0 === ED ? void 0 : ED.bubbles) && void 0 !== aD && aD, null !== (mD = null === ED || void 0 === ED ? void 0 : ED.cancelable) && void 0 !== mD && mD), kD
    }
  },
  45201: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => RD,
      d: () => YD,
      wasmIconQueries: () => hD
    });
    var cD = aD(10494),
      mD = aD(10610),
      kD = aD(8619);
    const TD = "particle-",
      vD = new Set(kD.e);

    function nD(DD) {
      return vD.has(DD)
    }
    var sD = aD(45206),
      ID = aD(2779),
      uD = aD(2772),
      yD = aD(42470),
      SD = aD(6974),
      CD = aD(6970),
      FD = aD(14060);
    let jD = null,
      VD = null;

    function eD(DD) {
      var ED, aD;
      return null !== (ED = null === (aD = VD) || void 0 === aD ? void 0 : aD.drawnBlockModelIconUrl(DD)) && void 0 !== ED ? ED : null
    }
    var bD = aD(44959),
      WD = aD(45089);
    let wD = null,
      MD = !1,
      AD = null,
      PD = null,
      ND = null;

    function GD() {
      return wD ??= aD.e(9).then((() => aD(40331))).then((DD => (MD && (MD = !1, (0, ID.e)()), {
        rotated: DD.rotatedBlockTextures,
        animated: DD.animatedBlockTextures,
        layout: DD
      })), (DD => (wD = null, MD = !0, console.warn("[bloxd-wasm-client] the built block atlas did not load, so block icons with no file of their own stay blank", DD), null))), wD
    }
    async function tD() {
      if (null === AD) {
        PD ??= async function() {
          try {
            const [DD, ED] = await Promise.all([GD(), (0, bD.e)()]);
            null !== DD && (AD = new WD.b(ED, DD.layout))
          } catch (DD) {
            console.warn("[blockIcon] icons draw from texture files: the built atlas's texture names did not load", DD)
          }
        }();
        const DD = PD;
        ND ??= new Promise((ED => {
          const aD = setTimeout(ED, 250);
          DD.then((() => {
            clearTimeout(aD), ED()
          }))
        })), await ND
      }
      return AD
    }
    var KD = aD(42472),
      HD = aD(42490);
    const QD = "item:";
    let rD = null,
      qD = null,
      BD = null,
      JD = !1;

    function RD() {
      return JD || (JD = !0, (jD ??= Promise.all([aD.e(314), aD.e(3)]).then((() => aD(66172))).then((DD => (VD = DD, !0)), (DD => (console.warn("Block model icons failed to load, so model blocks show their flat sprite", DD), !1))), jD).then((DD => {
        DD && (0, ID.e)()
      }))), BD ??= Promise.all([(0, CD.f)(), (0, yD.f)(), (0, HD.f)(), aD.e(293).then((() => aD(40103)))]).then((DD => {
        let [, , ED, aD] = DD;
        ED.followBundledTextures(), rD = ED, qD = aD, (0, ID.e)()
      }), (DD => {
        BD = null, console.warn("[bloxd-wasm-client] the item icon tables did not load, so item icons stay blank", DD)
      })), BD
    }

    function XD(DD) {
      var ED, aD;
      return null !== (ED = null === (aD = (0, KD.h)()) || void 0 === aD ? void 0 : aD.textureUrl(DD)) && void 0 !== ED ? ED : rD.itemSpriteUrl(DD)
    }

    function oD(DD) {
      var ED, aD;
      return null !== (ED = null === (aD = (0, KD.h)()) || void 0 === aD ? void 0 : aD.textureUrl(DD)) && void 0 !== ED ? ED : null
    }

    function LD(DD) {
      var ED;
      return null !== (ED = oD(DD)) && void 0 !== ED ? ED : rD.blockTextureUrl(DD)
    }

    function xD(DD) {
      var ED;
      return null !== (ED = (0, CD.b)(DD)) && void 0 !== ED ? ED : DD
    }

    function iD(DD) {
      const ED = (0, KD.h)();
      return null !== ED && (null !== ED.textureUrl(xD(DD)) || function(DD) {
        var ED, aD;
        return null !== (ED = null === (aD = VD) || void 0 === aD ? void 0 : aD.blockModelIconModels(DD)) && void 0 !== ED ? ED : [DD]
      }(DD).some((DD => null !== ED.modelUrl(DD))))
    }

    function zD(DD) {
      return void 0 !== (0, SD.d)(DD) ? DD : /^[1-9][0-9]*$/.test(DD) ? (0, SD.e)(Number(DD)) : void 0
    }

    function fD(DD) {
      var ED;
      if (DD.startsWith(QD)) {
        var aD;
        const ED = (0, CD.b)(DD.slice(5));
        return null !== (aD = void 0 === ED ? null : XD(ED)) && void 0 !== aD ? aD : rD.notFoundUrl()
      }
      return null !== (ED = rD.particleUrl(DD)) && void 0 !== ED ? ED : rD.notFoundUrl()
    }

    function lD(DD, ED, aD) {
      let {
        half: cD,
        pane: kD
      } = aD;
      return kD ? (0, mD.db)(DD) ? "PatternedPaneBlock" : "PaneBlock" : "StairsBlock" === ED ? ED : cD ? "SlabBlock" : "CubeBlock"
    }
    const hD = {
        async blockIcon(DD) {
          var ED;
          let {
            name: aD,
            size: cD,
            lineWidth: mD
          } = DD;
          await RD();
          const kD = null !== (ED = zD(aD)) && void 0 !== ED ? ED : aD,
            TD = function(DD, ED, aD) {
              return null !== VD && VD.hasBlockModelIcon(DD) ? VD.getBlockModelIconUrl(DD, ED, aD) : null
            }(kD, cD, mD);
          if (null !== TD) return TD;
          const vD = (0, yD.b)(kD),
            nD = (0, SD.d)(kD),
            sD = void 0 === nD || null === qD ? void 0 : qD.itemTypeNameOf(nD);
          if (null === rD || void 0 === vD) return "";
          const ID = await tD(),
            uD = [vD.top, vD.left, vD.right].some((DD => null === LD(DD))),
            CD = uD ? await GD() : null;
          if (uD && null === CD) return "";
          const jD = DD => {
              var ED;
              const aD = oD(DD);
              if (null !== aD) return aD;
              const cD = function(DD, ED) {
                var aD, cD, mD;
                return null !== (aD = null !== (cD = null !== (mD = LD(DD)) && void 0 !== mD ? mD : null === ED || void 0 === ED ? void 0 : ED.rotated[DD]) && void 0 !== cD ? cD : null === ED || void 0 === ED ? void 0 : ED.animated[DD]) && void 0 !== aD ? aD : rD.notFoundUrl()
              }(DD, CD);
              return null !== (ED = null === ID || void 0 === ID ? void 0 : ID.cell(DD, cD)) && void 0 !== ED ? ED : cD
            },
            eD = {
              top: jD(vD.top),
              left: jD(vD.left),
              right: jD(vD.right),
              itemType: lD(kD, sD, vD)
            },
            bD = (0, KD.d)(),
            WD = 0 === bD ? kD : `${kD}#${bD}`;
          return (await (0, FD.e)()).drawBlockIconUrl(WD, cD, mD, (() => eD))
        }
      },
      YD = {
        itemIcon: function(DD) {
          var ED, aD, mD, kD;
          if (null === rD) return RD(), uD.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(DD);
          if (nD(DD)) return {
            kind: "icon",
            url: null !== (aD = null !== (mD = null === (kD = (0, KD.h)()) || void 0 === kD ? void 0 : kD.textureUrl(DD)) && void 0 !== mD ? mD : rD.ingameIconUrl(DD)) && void 0 !== aD ? aD : rD.notFoundUrl()
          };
          if (DD.startsWith(TD)) return {
            kind: "icon",
            url: fD(DD.slice(9))
          };
          if (0 === (0, SD.i)()) return (0, sD.c)(), uD.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(DD);
          const vD = null !== (ED = zD(DD)) && void 0 !== ED ? ED : DD,
            ID = (0, SD.d)(vD),
            CD = void 0 === ID ? void 0 : qD.itemTypeNameOf(ID);
          if (void 0 !== (0, yD.b)(vD)) return {
            kind: "drawnBlock"
          };
          const FD = function(DD) {
            var ED;
            return null !== (ED = XD(xD(DD))) && void 0 !== ED ? ED : rD.notFoundUrl()
          }(vD);
          if (function(DD) {
              return null !== VD && VD.hasBlockModelIcon(DD)
            }(vD) && !iD(vD)) return {
            kind: "model",
            url: FD,
            drawn: eD(vD)
          };
          if ("Gun" === CD) return {
            kind: "gun",
            url: FD
          };
          if (void 0 !== ID && "GrayscaleArmour" === qD.itemTypeOf(ID) || Object.hasOwn(cD.d, vD)) {
            var jD;
            const ED = null !== (jD = (0, cD.f)(DD)) && void 0 !== jD ? jD : (0, cD.f)(vD);
            if (ED) return {
              kind: "item",
              url: FD,
              tint: ED
            }
          }
          return {
            kind: "item",
            url: FD
          }
        },
        hasIcon: function(DD) {
          return void 0 !== zD(DD) || nD(DD) || DD.startsWith(TD)
        },
        isItemName: function(DD) {
          return void 0 !== zD(DD)
        }
      }
  },
  45164: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      attachPlayGameSources: () => Yc,
      playGameSources: () => hc
    });
    var cD = aD(2772),
      mD = aD(43610),
      kD = aD(8559),
      TD = aD(42683),
      vD = aD(45148),
      nD = aD(4976),
      sD = aD(2797);

    function ID(DD) {
      return (0, nD.i)(sD.e.get("_spectatorHud"), DD, sD.e.get(DD))
    }
    var uD = aD(28),
      yD = aD(2808);
    const SD = (0, yD.j)((function() {
        var DD, ED, aD, cD;
        return {
          health: null !== (DD = ID("_health")) && void 0 !== DD ? DD : null,
          maxHealth: null !== (ED = ID("_totalMaxHealth")) && void 0 !== ED ? ED : null,
          shield: null !== (aD = ID("_shield")) && void 0 !== aD ? aD : null,
          maxShield: null !== (cD = ID("maxShield")) && void 0 !== cD ? cD : null
        }
      }), [], (0, yD.f)("_health", "_totalMaxHealth", "_shield", "maxShield", "_spectatorHud")),
      CD = [{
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

    function FD(DD, ED) {
      return CD[(DD ? 2 : 0) + (ED ? 1 : 0)]
    }
    const jD = (0, yD.j)((function() {
      var DD;
      return null !== (DD = ID("_aura")) && void 0 !== DD ? DD : null
    }), [], (0, yD.f)("_aura", "_spectatorHud"));
    const VD = (0, yD.b)("chatRemoved");
    class eD {
      constructor() {
        this.shown = null, this.needed = null, this.neededSince = 0
      }
      update(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const aD = this.shown;
        return DD !== this.needed && (this.needed = DD, this.neededSince = ED, null === DD && (this.shown = null)), this.shown !== this.needed && ED - this.neededSince > 200 && (this.shown = this.needed), this.shown !== aD
      }
    }

    function bD(DD) {
      return [{
        translationKey: `touchKeys:${DD}`
      }]
    }
    const WD = {
      open: bD("open"),
      close: bD("close"),
      milk: bD("milk"),
      shear: bD("shear"),
      tame: bD("tame"),
      feed: bD("feed"),
      ride: bD("ride")
    };
    var wD = aD(8578),
      MD = aD(8576),
      AD = aD(44792),
      PD = aD(44811),
      ND = aD(45166),
      GD = aD(44804);
    (0, GD.j)(wD.bd.Chat, (DD => {
      if (DD.payloadKind !== MD.Jc.Msgpack) return;
      const ED = function(DD) {
        if (null === DD || "object" !== typeof DD || !("content" in DD)) return null;
        const {
          chatMsgId: ED,
          worldCodeLineId: aD,
          content: cD,
          chatterEId: mD,
          chatterObjectsToReplay: kD,
          worldCodeOutput: TD
        } = DD;
        return {
          serverChatMsgId: null !== ED && void 0 !== ED ? ED : void 0,
          worldCodeLineId: null !== aD && void 0 !== aD ? aD : void 0,
          content: cD,
          chatterEId: void 0 === mD || null === mD ? void 0 : String(mD),
          chatterObjectsToReplay: kD,
          worldCodeOutput: null !== TD && void 0 !== TD ? TD : void 0
        }
      }((0, AD.c)(DD.payload));
      null !== ED && uD.l.Ou("chat", ED, !0)
    })), (0, GD.j)(wD.bd.ChatRemoved, (DD => {
      if (DD.payloadKind === MD.Jc.Msgpack) {
        const {
          chatMsgId: ED
        } = (0, AD.c)(DD.payload);
        uD.l.Ou("chatRemoved", ED, !0)
      }
    }));
    const tD = {
      chatReceived: (KD = function(DD) {
        var ED, aD, cD;
        return {
          id: DD,
          name: null !== (ED = ND.f.getName(DD)) && void 0 !== ED ? ED : null,
          local: (0, PD.g)() === DD,
          profileEffect: null !== (aD = null === (cD = (0, ND.i)(DD)) || void 0 === cD ? void 0 : cD.profileEffect) && void 0 !== aD ? aD : null
        }
      }, {
        watch: DD => (0, uD.m)("chat", (ED => {
          let {
            serverChatMsgId: aD,
            worldCodeLineId: cD,
            content: mD,
            chatterEId: kD,
            chatterObjectsToReplay: TD,
            worldCodeOutput: vD
          } = ED;
          null !== vD && void 0 !== vD && vD.consoleOnly || DD({
            serverChatMsgId: null !== aD && void 0 !== aD ? aD : null,
            worldCodeLineId: null !== cD && void 0 !== cD ? cD : null,
            content: mD,
            author: kD ? KD(kD) : null,
            hiddenFromReplay: !0 === TD
          })
        }))
      }),
      chatRemoved: VD
    };
    var KD;
    const HD = {
      sendChatMessage(DD) {
        var ED, aD;
        let {
          eu: cD,
          channelName: mD
        } = DD;
        return null !== (ED = null === (aD = (0, TD.e)()) || void 0 === aD ? void 0 : aD.clientApi.sendChat(cD, mD)) && void 0 !== ED && ED
      }
    };
    var QD = aD(879),
      rD = aD(44745),
      qD = aD(2722);
    const BD = [0, 0, 0],
      JD = {
        codeBlockClickable(DD) {
          var ED;
          const aD = (0, TD.e)();
          if (null === aD || void 0 === aD || !aD.isSessionLive) return !1;
          const cD = aD.api;
          if (0 !== (rD.r.playerFlags(cD.apiView, 0) & rD.Bd.Crouching)) return !1;
          const mD = cD.queries.directorEntity(cD.localId) >= rD.lb.BYTES ? cD.memoryData(cD.scratch(), rD.lb.BYTES, 8, "the local player's DirectorEntity") : null;
          if (null === mD) return !1;
          for (let kD = 0; kD < 3; kD++) BD[kD] = rD.lb.feet(mD, 0, kD);
          return BD[1] += rD.lb.eyeHeight(mD, 0),
            function(DD, ED, aD) {
              return (0, qD.l)(DD, ED) < aD
            }(BD, DD, null !== (ED = sD.e.get("blockReach")) && void 0 !== ED ? ED : QD.f.UC)
        }
      },
      RD = {
        clickCodeBlock(DD) {
          var ED;
          null === (ED = (0, TD.e)()) || void 0 === ED || ED.clickCodeBlock(DD)
        }
      };
    var XD = aD(44766),
      oD = aD(45173),
      LD = aD(144);
    const xD = ["description", "label"];
    var iD = aD(8550),
      zD = aD(44781),
      fD = aD(44758),
      lD = aD(44790);

    function hD(DD) {
      if (null === DD) return null;
      const ED = [];
      for (const aD of DD) {
        const DD = Object.keys(aD)[0];
        if ("wD" === DD) {
          const {
            str: DD,
            style: cD,
            clickableUrl: mD
          } = aD.wD, kD = Object.keys(DD)[0], TD = DD[kD];
          "string" !== kD && "styledEntityName" !== kD && "styledTranslatedText" !== kD || ED.push({
            str: TD,
            style: cD,
            clickableUrl: mD
          })
        } else ED.push(aD[DD])
      }
      return ED
    }
    const YD = {
      screenPos(DD) {
        var ED, aD;
        return null !== (ED = null === (aD = (0, TD.e)()) || void 0 === aD ? void 0 : aD.renderFrame.projectWorldPosToScreenPos(DD)) && void 0 !== ED ? ED : {
          x: 0,
          y: 0
        }
      }
    };
    let UD = !1;

    function pD() {
      UD || (UD = !0, (0, GD.j)(wD.bd.ProgressBarUpdate, (DD => {
        const ED = (0, lD.j)(DD);
        (0, lD.d)(ED) && uD.l.Ou("progressBarUpdate", ED, !0)
      })), (0, GD.j)(zD.w, (DD => {
        const ED = (0, lD.f)(zD.w, DD);
        ED && uD.l.Ou("middleScreenBarInitiate", {
          duration: ED.cD,
          mD: ED.mD,
          horizBarRemOffset: ED.kD
        }, !0)
      })), (0, GD.j)(wD.bd.RemoveMiddleScreenBar, (() => {
        uD.l.Ou("middleScreenBarRemove")
      })), (0, GD.j)(zD.ab, (DD => {
        const ED = (0, lD.f)(zD.ab, DD);
        if (ED) {
          var aD;
          const DD = ED.bD ? null === (aD = (0, TD.e)()) || void 0 === aD ? void 0 : aD.renderFrame.projectDirectionToScreenPos(ED.bD) : void 0;
          uD.l.Ou("sendHitmarker", {
            eD: ED.eD,
            screenPos: DD
          }, !0)
        }
      })), (0, GD.j)(zD.fb, (DD => {
        const ED = (0, lD.f)(zD.fb, DD);
        if (ED) {
          const {
            id: DD,
            position: aD,
            style: cD,
            WD: mD,
            PD: kD
          } = ED;
          uD.l.Ou("setDirectionArrow", {
            id: DD,
            position: aD,
            style: cD,
            text: hD(mD),
            PD: kD
          }, !0)
        }
      })), (0, GD.j)(zD.d, (DD => {
        const ED = (0, lD.f)(zD.d, DD);
        ED && uD.l.Ou("clearDirectionArrow", {
          id: ED.id
        }, !0)
      })), (0, GD.j)(zD.s, (DD => {
        const ED = (0, lD.f)(zD.s, DD);
        ED && uD.l.Ou("flyingMiddleMessage", {
          content: hD(ED.ta),
          Ka: ED.Ka,
          Ha: ED.Ha
        }, !0)
      })), (0, GD.j)(wD.bd.WorldVariation, (DD => {
        const ED = (0, lD.j)(DD);
        if ("string" === typeof ED) {
          const DD = ED === LD.e ? null : {
            message: `Currently loaded as variation: ${ED}`,
            type: "Warning"
          };
          uD.l.Ou("showPermanentBottomMessage", DD, !0)
        }
      })), (0, GD.j)(zD.K, (DD => {
        const ED = (0, lD.f)(zD.K, DD);
        ED && function(DD, ED) {
          const {
            type: aD,
            params: cD
          } = function(DD) {
            const ED = DD.type;
            return {
              type: ED,
              params: DD[ED]
            }
          }(ED), mD = {
            ...cD
          };
          for (const kD of xD) mD[kD] && (mD[kD] = hD(mD[kD]));
          iD.d.queueQTE(DD, aD, mD).getResult().then((ED => {
            var aD;
            "boolean" === typeof ED && (null === (aD = (0, TD.e)()) || void 0 === aD || aD.send(fD.b.QteResponse, {
              qteId: DD,
              qteResponse: ED
            }))
          }))
        }(ED.id, ED.Lk)
      })), (0, GD.j)(zD.X, (DD => {
        const ED = (0, lD.f)(zD.X, DD);
        "number" === typeof ED && iD.d.cancelQTE(ED)
      })), (0, GD.e)((() => {
        iD.d.reset()
      })), (0, GD.f)((() => {
        iD.d.reset()
      })), (0, GD.j)(wD.bd.EditItemCraftingRecipes, (DD => {
        const ED = (0, lD.j)(DD);
        (0, lD.d)(ED) && uD.l.Ou("craftingRecipesEdited", {
          itemName: ED.craftingRecipeItemName,
          recipesForItem: ED.recipesForItem
        })
      })), (0, GD.j)(zD.W, (DD => {
        const ED = (0, lD.f)(zD.W, DD);
        ED && uD.l.Ou("craftingRecipesEdited", {
          itemName: ED.Gk,
          recipesForItem: []
        })
      })))
    }
    var gD = aD(25);
    const ZD = [{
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

    function OD(DD) {
      return rD.r.playerFlags(DD.api.apiView, 0)
    }
    const dD = {
        freeCamera: (0, PD.e)((DD => () => {
          const ED = DD.isSessionLive && 0 !== (OD(DD) & rD.Bd.FreeCamMoves),
            aD = DD.freeCameraAllowed() && null === gD.d.get("scriptedCameraFacing");
          return ZD[(aD ? 2 : 0) + (ED ? 1 : 0)]
        }), ZD[0], (DD => (0, kD.w)(DD)))
      },
      DE = {
        setFreeCameraMovesFly: DD => {
          var ED;
          null === (ED = (0, TD.e)()) || void 0 === ED || ED.setFreeCameraMovesFly(DD)
        }
      },
      EE = {
        freeCameraPos: () => {
          const DD = (0, TD.e)();
          return null !== DD && void 0 !== DD && DD.isSessionLive && DD.renderFrame.hasView && 0 !== (OD(DD) & rD.Bd.FreeCam) ? DD.renderFrame.cameraPosition : null
        }
      };
    var aE = aD(2740);
    let cE = !1,
      mE = !1;

    function kE() {
      const DD = (0, TD.e)();
      if (null === DD || void 0 === DD || !DD.isSessionLive) return void(cE = !1);
      const ED = 0 !== (rD.r.playerFlags(DD.api.apiView, 0) & rD.Bd.FreeCam);
      ED !== cE && (cE = ED, function(DD) {
        var ED, aD;
        const cD = (0, aE.r)(null !== (ED = null === (aD = aE.C.toggleFreeCam) || void 0 === aD ? void 0 : aD[0]) && void 0 !== ED ? ED : null);
        uD.l.Ou("showBottomMessage", {
          message: `Free Camera ${DD?"Enabled":"Disabled"}${cD?` - Press ${cD} to toggle`:""}`,
          timeoutLength: 2e3,
          type: "Warning"
        })
      }(ED))
    }
    var TE = aD(148),
      vE = aD(10498);
    var nE = aD(45182),
      sE = aD(44806);
    const IE = {
      interactPrompt: null,
      blockText: null,
      neededTool: null
    };
    let uE = "off";

    function yE(DD) {
      var ED;
      return null === DD ? null : {
        label: null !== (ED = (0, nE.b)(DD, "interactionPrompt")) && void 0 !== ED ? ED : null
      }
    }
    const SE = new Map([
      [rD.lc.Open, {
        label: WD.open
      }],
      [rD.lc.Close, {
        label: WD.close
      }],
      [rD.lc.Milk, {
        label: WD.milk
      }],
      [rD.lc.Shear, {
        label: WD.shear
      }],
      [rD.lc.Tame, {
        label: WD.tame
      }],
      [rD.lc.Feed, {
        label: WD.feed
      }],
      [rD.lc.Ride, {
        label: WD.ride
      }]
    ]);
    class CE {
      constructor() {
        this.target = IE, this.Ln = rD.Sc, this.optionName = null, this.pickaxe = new eD
      }
      read(DD) {
        var ED;
        const aD = rD.r.targetBlockId(DD.api.apiView, 0);
        aD !== this.Ln && (this.Ln = aD, this.optionName = aD === rD.Sc ? null : `${DD.tables.getMetaInfo(aD).rootName}CrosshairText`);
        const cD = null === this.optionName ? null : null !== (ED = DD.tables.getClientOption(this.optionName)) && void 0 !== ED ? ED : null;
        this.pickaxe.update(function(DD, ED) {
          var aD, cD, mD;
          if (0 === (rD.r.playerFlags(DD.api.apiView, 0) & rD.Bd.Breaking) || ED === rD.Sc || 0 === ED) return null;
          const {
            tables: kD
          } = DD;
          if (!0 === kD.getClientOption("creative")) return null;
          const TD = kD.nameOfId(ED),
            vD = null === (aD = DD.items.held()) || void 0 === aD ? void 0 : aD.name,
            nD = null !== (cD = kD.getItemStat(TD, "harvestLevel")) && void 0 !== cD ? cD : 0;
          return (0, TE.tc)({
            blockHarvestType: kD.getDefaultItemStat(TD, "harvestType"),
            blockHarvestLevel: kD.getDefaultItemStat(TD, "harvestLevel"),
            harvestLevel: nD,
            heldToolType: void 0 === vD ? void 0 : kD.getDefaultItemStat(vD, "harvests"),
            heldToolLevel: void 0 === vD ? void 0 : kD.getDefaultItemStat(vD, "level")
          }) && null !== (mD = vE.j[nD]) && void 0 !== mD ? mD : null
        }(DD, aD)), DD.watchPromptPick(uE);
        const mD = "touch" === uE ? function(DD) {
          var ED;
          const aD = DD.interactLabel;
          return aD === rD.lc.Entity ? yE(DD.promptEntity) : aD === rD.lc.TameWith ? {
            label: (cD = DD.tables.nameOfId(DD.interactIcon), [{
              translationKey: "touchKeys:tameWith"
            }, " ", {
              icon: cD
            }])
          } : null !== (ED = SE.get(aD)) && void 0 !== ED ? ED : null;
          var cD
        }(DD) : yE(DD.promptEntity);
        return this.target = (0, yD.n)(this.target, {
          interactPrompt: mD,
          blockText: cD,
          neededTool: this.pickaxe.shown
        }), this.target
      }
    }
    let FE = null;
    const jE = {
        current: () => {
          var DD, ED;
          return null !== (DD = null === (ED = FE) || void 0 === ED ? void 0 : ED.target) && void 0 !== DD ? DD : IE
        },
        watch: DD => {
          let ED = null;
          const aD = (0, PD.k)((aD => {
            const cD = new CE;
            ED = cD, FE = cD;
            let mD = cD.read(aD);
            DD(mD);
            const TD = (0, kD.A)((() => {
              const ED = cD.read(aD);
              ED !== mD && (mD = ED, DD(ED))
            }));
            return () => {
              TD(), aD.watchPromptPick("off")
            }
          }));
          return () => {
            aD(), FE === ED && (FE = null)
          }
        }
      },
      VE = new class {
        constructor() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          this.shown = 0, this.lastReadAt = 0, this.breakingSince = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY, this.settleMs = void 0, this.settleMs = DD
        }
        read(DD, ED, aD) {
          const cD = Math.max(this.lastReadAt, this.lastBreakingAt + 200),
            mD = Math.max(0, this.shown - Math.max(0, DD - cD) / 1500);
          if (ED) {
            DD - this.lastBreakingAt > 200 && (this.breakingSince = DD), this.lastBreakingAt = DD;
            const ED = Math.min(1, Math.max(0, aD));
            this.shown = DD - this.breakingSince < this.settleMs ? Math.min(mD, ED) : ED
          } else this.shown = mD;
          return this.lastReadAt = DD, this.shown
        }
        reset() {
          this.shown = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY
        }
      }(100);
    const eE = {
        health: SD,
        aura: jD,
        hotbar: sE.b.states.hotbar,
        heldItemAim: sE.b.states.heldItemAim,
        crouching: (0, PD.e)((DD => function(DD) {
          const ED = () => 0 !== (rD.r.playerFlags(DD.apiView, 0) & rD.Bd.Crouching);
          return {
            current: ED,
            watch(DD) {
              let aD = ED();
              return (0, kD.w)((() => {
                const cD = ED();
                cD !== aD && (aD = cD, DD(cD))
              }))
            }
          }
        }(DD.api).current), !1, (DD => (0, kD.w)(DD))),
        flight: (0, PD.e)((DD => () => function(DD) {
          const ED = rD.r.playerFlags(DD.apiView, 0);
          return FD(0 !== (ED & rD.Bd.CanFly), 0 !== (ED & rD.Bd.Flying))
        }(DD.api)), FD(!1, !1), (DD => (0, kD.w)(DD))),
        gliderBoostFuel: (0, PD.e)((DD => () => rD.r.gliderBoostFuel(DD.api.apiView, 0)), 0, (DD => (0, kD.w)(DD))),
        crosshairTarget: jE
      },
      bE = {
        hotbarSlotRequested: sE.b.events.hotbarSlotRequested,
        hotbarScrolled: sE.b.events.hotbarScrolled,
        numberKeyPressed: sE.b.events.numberKeyPressed,
        shotDamageToShow: (WE = DD => !0 === (0, nE.b)(DD, "showDamageAmounts"), {
          watch: DD => (0, uD.m)("shotPlayer", (ED => {
            let {
              playerId: aD,
              damage: cD,
              wasCrit: mD,
              distance: kD
            } = ED;
            WE(aD) && DD({
              damage: cD,
              wasCrit: mD,
              distance: kD
            })
          }))
        })
      };
    var WE;
    const wE = {
        selectHotbarSlot: sE.b.commands.selectHotbarSlot,
        setCrosshairInteractPrompt: DD => {
          uE = DD
        }
      },
      ME = {
        momentumFrac: function() {
          var DD, ED, aD;
          const cD = (0, TD.e)(),
            mD = null === cD || void 0 === cD || null === (DD = cD.items.held()) || void 0 === DD || null === (ED = DD.attributes) || void 0 === ED || null === (aD = ED.customAttributes) || void 0 === aD ? void 0 : aD.enchantments;
          if (null === cD || null === mD || void 0 === mD || !mD.Momentum) return VE.reset(), 0;
          const kD = cD.api.apiView,
            vD = 0 !== (rD.r.playerFlags(kD, 0) & rD.Bd.Breaking);
          return VE.read(performance.now(), vD, rD.r.momentumFrac(kD, 0))
        }
      };
    var AE = aD(44750);
    const PE = {
      lobbyManage(DD) {
        var ED;
        null === (ED = (0, TD.e)()) || void 0 === ED || ED.send(fD.b.LobbyManage, DD)
      }
    };
    var NE = aD(727),
      GE = aD(42997),
      tE = aD(13704),
      KE = aD(2238),
      HE = aD(4936),
      QE = aD(8582);
    let rE = !1;

    function qE(DD) {
      rE = DD
    }

    function BE() {
      "inGame" !== gD.d.get("gameState") || (0, KE.t)() || uD.l.Ou("ctrlCrouchWithoutFullscreen")
    }
    let JE = !1;
    const RE = {
        OpenEmoteWheel: () => {
          qE(!0), JE = !0, queueMicrotask((() => {
            JE && (JE = !1, uD.l.Ou("requestEmoteWheelHoldOpen"))
          }))
        },
        ToggleFullCoordinateOverlay: () => {
          uD.l.Ou("toggleFullCoordinateOverlay")
        },
        KeyYPressed: () => {
          (0, GE.d)() || uD.l.Ou("YKeyPressed")
        },
        KeyXPressed: () => {
          (0, GE.d)() || uD.l.Ou("XKeyPressed")
        },
        CtrlCrouch: BE,
        "primary-fire": () => {
          uD.l.Ou("mouseState", {
            Fn: NE.c.DownFirePrimary,
            isDown: !0
          })
        },
        "alt-fire": () => {
          uD.l.Ou("mouseState", {
            Fn: NE.c.DownFireSecondary,
            isDown: !0
          })
        },
        TouchHold: () => {
          uD.l.Ou("mouseState", {
            Fn: NE.c.TouchDownLong,
            isDown: !0
          })
        }
      },
      XE = {
        OpenEmoteWheel: () => {
          qE(!1), JE ? (JE = !1, (0, tE.e)() || uD.l.Ou("requestEmoteWheelHoldOpen")) : uD.l.Ou("requestEmoteWheelHoldRelease")
        },
        CtrlCrouch: BE,
        "primary-fire": () => {
          uD.l.Ou("mouseState", {
            Fn: NE.c.UpFirePrimary,
            isDown: !1
          })
        },
        "alt-fire": () => {
          uD.l.Ou("mouseState", {
            Fn: NE.c.UpFireSecondary,
            isDown: !1
          })
        },
        TouchDig: () => {
          uD.l.Ou("mouseState", {
            Fn: NE.c.UpFirePrimary,
            isDown: !1
          })
        }
      };
    let oE = !1;

    function LE() {
      oE || (oE = !0, (0, QE.h)((DD => {
        if ((0, mD.d)()) return;
        const ED = (0, QE.f)(DD) ? "primary-fire" : DD.action;
        var aD;
        if (DD.down) {
          if (0 === (DD.flags & HE.b.Synthetic)) {
            var cD;
            null === (cD = RE[ED]) || void 0 === cD || cD.call(RE)
          }
        } else null === (aD = XE[ED]) || void 0 === aD || aD.call(XE)
      })))
    }
    var xE = aD(442),
      iE = aD(1407),
      zE = aD(104),
      fE = aD(44),
      lE = aD(44964),
      hE = aD(45186),
      YE = aD(1815),
      UE = aD(4955);
    let pE = !1;
    const gE = {
      sendCodeCollab(DD) {
        var ED;
        null === (ED = (0, TD.e)()) || void 0 === ED || ED.send(fD.b.CodeCollab, (0, fD.o)(DD), (0, UE.j)(DD))
      }
    };
    var ZE = aD(5037),
      OE = aD(13609);
    let dE = null,
      Da = !1,
      Ea = null;

    function aa() {
      return "inGame" === gD.d.get("gameState") && !(0, GE.d)()
    }
    const ca = {
        OpenInventory: DD => {
          (0, KE.P)(DD, "inventory", (0, AE.m)())
        },
        OpenShop: DD => {
          dE && aa() && (0, KE.S)(DD, xE.p.SHOP, !dE.shopIsEmpty(sD.e.get("shopInfo")))
        },
        OpenLobbyLeaderboard: DD => {
          var ED, aD;
          aa() && (0, KE.V)(DD, (0, ZE.c)({
            lobbyLeaderboardInfo: sD.e.get("lobbyLeaderboardInfo"),
            lobbyManage: sD.e.get("lobbyManage")
          }), null !== (ED = null === (aD = dE) || void 0 === aD ? void 0 : aD.getClientGameLeaderboardKey()) && void 0 !== ED ? ED : null)
        },
        OpenTasksAndLeaderboard: DD => {
          var ED;
          const aD = null === (ED = dE) || void 0 === ED ? void 0 : ED.getClientGameMapKey();
          aD ? (0, KE.X)(DD, !0, aD) : (0, KE.P)(DD, "retentionFeatures", !(!sD.e.get("_tasks") && !sD.e.get("_availableLeaderboards")))
        },
        OpenInviteLink: DD => {
          var ED;
          null === (ED = dE) || void 0 === ED || ED.openInviteFromKey(DD)
        },
        OpenCodeEditor: DD => {
          aa() && function(DD) {
            const ED = (0, TD.e)(),
              aD = null !== ED && void 0 !== ED && ED.isSessionLive ? ED.api : null,
              cD = aD ? aD.xW(aD.localId) : null;
            (0, KE.$)(DD, null !== cD && (0, UE.h)((0, YE.e)()), (() => {
              (0, UE.q)(cD, "key")
            }))
          }(DD)
        },
        HideUi: () => {
          uD.l.Ou("showUi", !1)
        }
      },
      ma = {
        HideUi: () => {
          uD.l.Ou("showUi", !0)
        }
      };

    function ka() {
      Da || (Da = !0, aD.e(233).then((() => aD(66153))).then((DD => {
        dE = DD
      }), (DD => {
        console.error("[bloxd-wasm-client] the menu keys' checks did not load", DD)
      })), (0, lE.D)((DD => {
        DD || !(0, lE.i)() || (0, zE.isMobile)() || !fE.h.getItem("disableFullscreen") || (0, KE.t)() || (iE.f.openEscMenu(), (0, hE.j)())
      })), (0, QE.h)((DD => {
        let {
          action: ED,
          down: aD,
          press: cD
        } = DD;
        var kD, TD;
        (0, mD.d)() || (aD ? null === (kD = ca[ED]) || void 0 === kD || kD.call(ca, function(DD) {
          var ED;
          if (0 === DD || (null === (ED = Ea) || void 0 === ED ? void 0 : ED.press) !== DD) {
            const ED = {
              press: DD,
              event: (0, OE.d)("inputAction")
            };
            Ea = ED, queueMicrotask((() => {
              Ea === ED && (Ea = null)
            }))
          }
          return Ea.event
        }(cD)) : null === (TD = ma[ED]) || void 0 === TD || TD.call(ma))
      })))
    }

    function Ta(DD) {
      let {
        taskId: ED,
        progress: aD
      } = DD;
      const cD = sD.e.get("_tasks");
      null !== cD && void 0 !== cD && cD[ED] && sD.e.apply({
        _tasks: {
          ...cD,
          [ED]: {
            ...cD[ED],
            progress: aD
          }
        }
      })
    }
    uD.l.subscribe("clientTaskProgress", (DD => {
      Ta(DD)
    }));
    var va = aD(715),
      na = aD(120),
      sa = aD(1803),
      Ia = aD(2079),
      ua = aD(42972);
    var ya = aD(1870),
      Sa = aD(1572);
    const Ca = new Map;

    function Fa() {
      uD.l.Ou("clearUiRequests");
      for (const DD of Ca.values()) DD.tearDownNotification();
      Ca.clear()
    }
    const ja = {
      completeTask(DD) {
        var ED;
        null === (ED = (0, TD.e)()) || void 0 === ED || ED.send(fD.b.CompleteTask, (0, fD.p)(DD))
      },
      setServerCookie(DD) {
        var ED;
        let {
          key: aD,
          value: cD
        } = DD;
        null === (ED = (0, TD.e)()) || void 0 === ED || ED.send(fD.b.GeneralCookieSet, (0, fD.z)({
          gv: aD,
          Zv: cD
        }))
      },
      achievementRequest(DD) {
        var ED;
        null === (ED = (0, TD.e)()) || void 0 === ED || ED.send(fD.b.AchievementRequest, (0, fD.c)(JSON.stringify(DD)))
      },
      answerUiRequest(DD) {
        var ED;
        let {
          id: aD,
          accepted: cD
        } = DD;
        null === (ED = (0, TD.e)()) || void 0 === ED || ED.send(fD.b.UiRequestResp, (0, fD.X)({
          Wu: aD,
          wu: cD,
          Mu: 5
        }))
      },
      chooseRewardedAd(DD) {
        var ED;
        let {
          id: aD,
          accepted: cD
        } = DD;
        null === (ED = (0, TD.e)()) || void 0 === ED || ED.send(fD.b.UiRequestResponded, (0, fD.W)({
          id: aD,
          accepted: cD
        }))
      },
      answerCreatorPurchase(DD) {
        var ED;
        null === (ED = (0, TD.e)()) || void 0 === ED || ED.send(fD.b.CreatorPurchaseAnswer, (0, fD.r)(DD))
      },
      requestLeaderboard(DD) {
        var ED;
        let {
          category: aD,
          timeframe: cD,
          seeTop: mD
        } = DD;
        null === (ED = (0, TD.e)()) || void 0 === ED || ED.send(fD.b.LeaderboardRequest, {
          category: aD,
          timeframe: cD,
          seeTop: mD
        })
      }
    };
    let Va = !1;

    function ea() {
      Va || (Va = !0, (0, GD.j)(zD.k, (DD => {
        const ED = (0, lD.f)(zD.k, DD);
        "string" === typeof ED && Promise.resolve().then((() => aD(5304))).then((DD => {
          let {
            onCosmeticPackGranted: aD
          } = DD;
          aD(ED)
        }))
      })), (0, GD.j)(zD.db, (DD => {
        const ED = (0, lD.f)(zD.db, DD);
        "number" === typeof ED && uD.l.Ou("serverUpdating", Date.now() + ED, !0)
      })), (0, GD.j)(zD.I, (DD => {
        const ED = (0, lD.f)(zD.I, DD);
        if ((0, lD.d)(ED)) {
          const {
            zc: DD,
            fc: aD
          } = ED;
          ! function(DD) {
            let {
              zc: ED,
              fc: aD
            } = DD;
            const cD = null !== ED && void 0 !== ED ? ED : (0, YE.e)().gameNameWithVariation;
            (0, va.x)(cD) && ((0, ua.n)(), (0, sa.eb)((() => {
              console.log("Received matchmaking order from game server to game", ED), (0, gD.j)("inGameReplay"), (0, Ia.navigatePreserveSearch)((0, na.e)(cD, null !== aD && void 0 !== aD ? aD : void 0))
            }), "video_start"))
          }({
            zc: "string" === typeof DD ? DD : null,
            fc: "string" === typeof aD ? aD : null
          })
        }
      })), (0, GD.j)(wD.bd.NewUiRequest, (DD => {
        const ED = (0, lD.j)(DD);
        (0, lD.d)(ED) && "number" === typeof ED.id && (0, lD.d)(ED.clientParameters) && function(DD, ED) {
          uD.l.Ou("newUiRequest", {
            id: DD,
            clientParameters: ED
          }, !0)
        }(ED.id, ED.clientParameters)
      })), (0, GD.j)(zD.Z, (DD => {
        const ED = (0, lD.f)(zD.Z, DD);
        "number" === typeof ED && function(DD) {
          uD.l.Ou("removeUiRequest", DD, !0);
          const ED = Ca.get(DD);
          ED && (ED.tearDownNotification(), Ca.delete(DD))
        }(ED)
      })), (0, GD.f)(Fa), (0, GD.j)(wD.bd.UiRequestPopup, (DD => {
        const ED = (0, lD.j)(DD);
        if ((0, lD.d)(ED) && "number" === typeof ED.id && ("string" === typeof ED.text || (0, lD.d)(ED.text) && "string" === typeof ED.text.translationKey)) {
          const DD = ED.id;
          ! function(DD, ED, aD, mD) {
            const kD = "string" === typeof ED ? {
                translationKey: ED
              } : ED,
              TD = ya.NotificationProvider.showPromptPopup({
                title: kD.translationKey,
                textOpts: {
                  title: (0, Sa.i)(kD.params, cD.gameBridge.latest("hiddenPlayerNames"))
                },
                confirmText: "general:yes",
                cancelText: "general:no",
                tone: aD ? "destructive" : "default",
                unlockPointerKey: "uiRequestPopup"
              });
            Ca.set(DD, TD), TD.getResult().then((ED => {
              Ca.delete(DD), "notificationTornDown" !== ED && mD(ED)
            }))
          }(DD, ED.text, !0 === ED.destructive, (ED => {
            ja.answerUiRequest({
              id: DD,
              accepted: ED
            })
          }))
        }
      })), (0, GD.j)(wD.bd.TopRightHelper, (DD => {
        const ED = (0, lD.j)(DD);
        void 0 !== ED && uD.l.Ou("TopRightHelper", ED, !0)
      })), (0, GD.j)(wD.bd.TaskProgress, (DD => {
        const ED = (0, lD.j)(DD);
        (0, lD.d)(ED) && "string" === typeof ED.taskId && "number" === typeof ED.progress && Ta({
          taskId: ED.taskId,
          progress: ED.progress
        })
      })))
    }
    const ba = QD.f.lC / 2,
      Wa = [ba, -ba, -ba, -ba, ba, ba, -ba, ba],
      wa = [0, 0, 0];

    function Ma(DD, ED, aD) {
      for (let cD = 0; cD < DD.length; cD += 2)
        if (DD[cD] === ED && DD[cD + 1] === aD) return !0;
      return !1
    }
    const Aa = {
      blocksStandingOn: function() {
        const DD = (0, TD.e)();
        if (null === DD) return [];
        const {
          api: ED,
          chunks: aD,
          tables: cD
        } = DD;
        if (!ED.readPosition(ED.localId, wa)) return [];
        const [mD, kD, vD] = wa, nD = Math.ceil(kD) - 1, sD = [], ID = [];
        for (let TD = 0; TD < Wa.length; TD += 2) {
          const DD = mD + Wa[TD],
            ED = vD + Wa[TD + 1];
          if (Number.isInteger(DD) || Number.isInteger(ED)) continue;
          const kD = Math.floor(DD),
            uD = Math.floor(ED);
          if (Ma(ID, kD, uD)) continue;
          const yD = aD.Ln(kD, nD, uD);
          cD.isSolidBlockId(yD) && (ID.push(kD, uD), sD.push(cD.nameOfId(yD)))
        }
        return sD
      },
      dropAhead: function() {
        const DD = (0, TD.e)();
        return null !== DD && 0 !== (rD.r.playerFlags(DD.api.apiView, 0) & rD.Bd.DropAhead)
      }
    };
    var Pa = aD(43428),
      Na = aD(44927),
      Ga = aD(10939),
      ta = aD(44817);
    const Ka = new Set(["replayLoad", "replaySave", "replaySaveAs", "replayTimelineZoomIn", "replayTimelineZoomOut"]),
      Ha = new Set(["replaySkipBack", "replaySkipForward", "replaySpeedUp", "replaySpeedDown", "replayRecordKeyframe"]);

    function Qa() {
      const DD = new Set;
      return {
        add: ED => (DD.add(ED), () => {
          DD.delete(ED)
        }),
        fire() {
          for (const ED of DD) ED()
        }
      }
    }
    const ra = Object.freeze([]);

    function qa(DD, ED) {
      let aD, {
        rereads: cD,
        followLocalId: mD
      } = ED;
      const TD = () => (aD = (0, yD.n)(aD, DD()), aD);
      return {
        current: TD,
        watch(DD) {
          const ED = (0, ND.e)((ED => {
            cD(ED) && DD(TD())
          }));
          if (!mD) return ED;
          let aD = (0, PD.g)();
          const vD = (0, kD.A)((() => {
            const ED = (0, PD.g)();
            ED !== aD && (aD = ED, DD(TD()))
          }));
          return () => {
            ED(), vD()
          }
        }
      }
    }
    const Ba = {
        players: qa((function() {
          const DD = ND.f.ids(),
            ED = {};
          for (const kD of DD) {
            var aD, cD, mD;
            ED[kD] = {
              name: null !== (aD = ND.f.getName(kD)) && void 0 !== aD ? aD : null,
              ranks: null !== (cD = ND.f.getSetting(kD, "ranks")) && void 0 !== cD ? cD : ra,
              cosmetics: null !== (mD = (0, ND.i)(kD)) && void 0 !== mD ? mD : null
            }
          }
          return {
            ids: DD,
            byId: ED,
            localId: (0, PD.g)()
          }
        }), {
          rereads: DD => "roster" !== DD.kind || DD.members || DD.settings.has("ranks"),
          followLocalId: !0
        }),
        lobbyLeaderboardRows: qa((function() {
          const DD = {};
          for (const mD of ND.f.ids()) {
            var ED, aD, cD;
            DD[mD] = {
              colour: null !== (ED = ND.f.getSetting(mD, "colorInLobbyLeaderboard")) && void 0 !== ED ? ED : null,
              values: null !== (aD = ND.f.getSetting(mD, "lobbyLeaderboardValues")) && void 0 !== aD ? aD : null,
              tags: null !== (cD = ND.f.getSetting(mD, "lobbyLeaderboardTags")) && void 0 !== cD ? cD : null
            }
          }
          return DD
        }), {
          rereads: function(DD) {
            if ("roster" !== DD.kind) return "reset" === DD.kind;
            const {
              members: ED,
              settings: aD
            } = DD;
            return ED || aD.has("colorInLobbyLeaderboard") || aD.has("lobbyLeaderboardValues") || aD.has("lobbyLeaderboardTags")
          },
          followLocalId: !1
        })
      },
      Ja = {
        cosmeticsUpdated: {
          watch: DD => (0, ND.e)((ED => {
            if ("cosmetics" !== ED.kind) return;
            const aD = (0, PD.g)();
            DD(ED.updates.map((DD => {
              let {
                oa: ED,
                La: cD,
                xa: mD
              } = DD;
              return {
                local: ED === aD,
                La: cD,
                xa: mD
              }
            })))
          }))
        }
      };
    var Ra = aD(6422),
      Xa = aD(2478),
      oa = aD(1254),
      La = aD(45043);
    let xa = !1,
      ia = null;
    var za = aD(40113),
      fa = aD(43265);
    const la = {
      setShopOpen(DD) {
        var ED;
        null === (ED = (0, TD.e)()) || void 0 === ED || ED.send(fD.b.ShopMenuChanged, (0, fD.T)(DD))
      },
      buyShopItem(DD) {
        var ED;
        let {
          categoryKey: aD,
          itemKey: cD,
          userInput: mD
        } = DD;
        null === (ED = (0, TD.e)()) || void 0 === ED || ED.send(fD.b.ItemBought, {
          categoryKey: aD,
          itemKey: cD,
          shopVersion: sD.e.get("_shopVersion"),
          userInput: mD
        })
      },
      saveBedwarsQuickBuy(DD) {
        var ED;
        let {
          pins: aD
        } = DD;
        null === (ED = (0, TD.e)()) || void 0 === ED || ED.clientApi.sendMessageToServer(za.e, {
          bedwarsQuickBuyPins: aD
        })
      },
      setLobbyPromoShown(DD) {
        var ED;
        null === (ED = (0, TD.e)()) || void 0 === ED || ED.clientApi.sendMessageToServer(fa.j, {
          shown: DD
        })
      }
    };
    let ha = !1;
    var Ya = aD(8351);
    const Ua = HE.x.LookFrozen | HE.x.ClicksSuppressed;

    function pa(DD, ED) {
      var aD;
      null !== (aD = (0, TD.e)()) && void 0 !== aD && aD.send(DD, ED) || console.warn(`[bloxd-wasm-client] message ${DD} not sent: no live game or the core's command ring is full`)
    }(0, GD.j)(zD.ib, (DD => {
      const ED = (0, lD.f)(zD.ib, DD);
      void 0 !== ED && uD.l.Ou("setDiscordReportKey", ED)
    }));
    const ga = {
      ignorePlayer(DD) {
        pa(fD.b.IgnoreUser, (0, fD.A)({
          Au: DD
        }))
      },
      reportPlayer(DD) {
        let {
          playerId: ED,
          chatMsgId: aD,
          contextChatMsgIds: cD,
          policy: mD,
          details: kD
        } = DD;
        pa(fD.b.UserReport, (0, fD.gb)({
          ku: ED,
          Tu: aD,
          policy: mD,
          Vv: kD,
          vu: cD
        }))
      },
      reportWorldCodeChat(DD) {
        let {
          chatMsgId: ED,
          policy: aD,
          details: cD
        } = DD;
        pa(fD.b.UserReport, (0, fD.gb)({
          ku: "",
          Tu: ED,
          policy: aD,
          Vv: cD,
          vu: []
        }))
      },
      requestDiscordReportKey(DD) {
        pa(fD.b.ReqDiscordReportKey, (0, fD.L)(DD))
      },
      reportLobbyOrGame(DD) {
        let {
          target: ED,
          policy: aD,
          details: cD
        } = DD;
        "customGame" === ED ? pa(fD.b.CustomGameReport, (0, fD.u)({
          policy: aD,
          Vv: cD
        })) : pa(fD.b.LobbyReport, (0, fD.D)({
          policy: aD,
          Vv: cD
        }))
      },
      updateMyCosmetic(DD) {
        pa(fD.b.UpdateMyCosmetic, (0, fD.db)(DD))
      },
      holdEmoteWheel(DD) {
        !DD || rE ? (0, Ya.l)(Ua, DD ? Ua : 0) : uD.l.Ou("requestEmoteWheelHoldRelease")
      }
    };
    var Za = aD(45190),
      Oa = aD(10504);
    const da = [0, 0, 0],
      Dc = [0, 0, 0],
      Ec = [0, 0, 0],
      ac = {
        blockAtViewPoint(DD) {
          let {
            x: ED,
            y: aD
          } = DD;
          const cD = (0, TD.e)();
          if (null === cD || void 0 === cD || !cD.renderFrame.hasView) return null;
          const {
            renderFrame: mD,
            clientApi: kD,
            api: vD
          } = cD;
          let nD = 0;
          return function(DD, ED, aD, cD, mD, kD) {
            const TD = [Math.floor(ED[0]), Math.floor(ED[1]), Math.floor(ED[2])],
              vD = [0, 0, 0],
              nD = [1 / 0, 1 / 0, 1 / 0],
              sD = [1 / 0, 1 / 0, 1 / 0];
            for (let yD = 0; yD < 3; yD++) vD[yD] = Math.sign(aD[yD]), 0 !== vD[yD] && (sD[yD] = Math.abs(1 / aD[yD]), nD[yD] = (TD[yD] + (vD[yD] > 0 ? 1 : 0) - ED[yD]) / aD[yD]);
            let ID = 0,
              uD = Math.abs(aD[0]) > Math.abs(aD[1]) ? 0 : 1;
            for (Math.abs(aD[2]) > Math.abs(aD[uD]) && (uD = 2); ID <= cD;) {
              if (DD(TD[0], TD[1], TD[2])) return mD[0] = TD[0], mD[1] = TD[1], mD[2] = TD[2], kD[0] = 0, kD[1] = 0, kD[2] = 0, kD[uD] = -vD[uD], !0;
              uD = nD[0] < nD[1] ? 0 : 1, nD[2] < nD[uD] && (uD = 2), ID = nD[uD], TD[uD] += vD[uD], nD[uD] += sD[uD]
            }
            return !1
          }(((DD, ED, aD) => (nD = kD.getBlockId(DD, ED, aD), 0 !== nD)), mD.cameraPosition, function(DD, ED, aD, cD) {
            const mD = 2 * ED - 1,
              kD = 1 - 2 * aD,
              TD = DD(0) - mD * DD(3),
              vD = DD(4) - mD * DD(7),
              nD = DD(8) - mD * DD(11),
              sD = DD(1) - kD * DD(3),
              ID = DD(5) - kD * DD(7),
              uD = DD(9) - kD * DD(11);
            cD[0] = vD * uD - nD * ID, cD[1] = nD * sD - TD * uD, cD[2] = TD * ID - vD * sD;
            const yD = cD[0] * DD(3) + cD[1] * DD(7) + cD[2] * DD(11) < 0 ? -1 : 1,
              SD = Math.hypot(cD[0], cD[1], cD[2]) * yD;
            return cD[0] /= SD, cD[1] /= SD, cD[2] /= SD, cD
          }((DD => rD.r.viewProj(vD.apiView, 0, DD)), ED, aD, da), 128, Dc, Ec) ? {
            pos: [Dc[0], Dc[1], Dc[2]],
            normal: [Ec[0], Ec[1], Ec[2]],
            name: (0, Oa.i)(nD)
          } : null
        }
      },
      cc = {
        setBlockHighlight(DD) {
          var ED;
          null === (ED = (0, TD.e)()) || void 0 === ED || ED.setBlockHighlight(DD)
        }
      };
    var mc = aD(2779),
      kc = aD(45077),
      Tc = aD(45015),
      vc = aD(45198),
      nc = aD(2921),
      sc = aD(905);
    const Ic = {
        icon: ".EntireInventoryWrapper .InvenBodyRight .InvenItem .DrawnBlockIcon",
        fallbackRem: 4,
        asked: new Set
      },
      uc = {
        icon: ".EntireInventoryWrapper .LazyLoadedItemWrapper .InvenItem .DrawnBlockIcon",
        fallbackRem: .9 * Ic.fallbackRem,
        asked: new Set
      },
      yc = 2e3,
      Sc = 4;
    let Cc = [],
      Fc = !1,
      jc = !1,
      Vc = !1;
    const ec = new Set,
      bc = [];
    let Wc = 0,
      wc = null;

    function Mc() {
      return Fc && (0, kc.h)()
    }

    function Ac() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cD.gameBridge.latest("inventory");
      if (Vc && !jc) {
        for (const aD of DD.player) {
          var ED;
          if (null !== aD) Pc(null !== (ED = aD.icon) && void 0 !== ED ? ED : aD.name, Ic)
        }
        for (const DD of [...rD.J, ...Cc]) Pc(DD, uc);
        Gc()
      }
    }

    function Pc(DD, ED) {
      ED.asked.has(DD) || ec.has(DD) || ("model" === cD.gameBridge.lookup("itemIcon", DD).kind ? (ED.asked.add(DD), bc.push({
        name: DD,
        slot: ED
      })) : ec.add(DD))
    }

    function Nc(DD) {
      Cc = DD, Ac()
    }

    function Gc() {
      !Vc || jc || null !== wc || 0 === bc.length || Wc >= Sc || (wc = (0, sc.f)((() => {
        wc = null;
        const DD = bc.shift();
        void 0 !== DD && Vc && (Wc++, async function(DD, ED) {
          var aD, mD;
          if (await (0, kc.p)(), !Vc) return void ED.asked.delete(DD);
          if (!(0, kc.h)()) return void(jc = !0);
          const kD = window.devicePixelRatio,
            TD = null !== (aD = null === (mD = document.querySelector(ED.icon)) || void 0 === mD ? void 0 : mD.getBoundingClientRect().width) && void 0 !== aD ? aD : 0,
            vD = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
            nD = Math.round((TD > 0 ? TD : ED.fallbackRem * vD) * kD);
          try {
            await cD.gameBridge.query("blockIcon", {
              name: DD,
              size: nD,
              lineWidth: (0, nc.e)(kD)
            }) || ED.asked.delete(DD)
          } catch {
            ED.asked.delete(DD)
          }
        }(DD.name, DD.slot).finally((() => {
          Wc--, Gc()
        })), Gc())
      }), {
        timeoutMs: yc
      }))
    }
    var tc = aD(45201),
      Kc = aD(3186),
      Hc = aD(42490);
    let Qc = !1,
      rc = null;

    function qc() {
      uD.l.subscribe("gamePlayable", (() => {
        !async function() {
          const DD = "static/media/itemsprites.517792f38297d544.bin";
          if (void 0 === DD || Qc || null !== (0, Kc.m)()) return;
          Qc = !0;
          try {
            const [ED, {
              readItemSpriteSheet: cD
            }, {
              PacedItemSprites: mD
            }, {
              gunzipped: kD
            }, TD] = await Promise.all([Bc(`${aD.p}${DD}`), aD.e(52).then((() => aD(66180))), aD.e(52).then((() => aD(66189))), aD.e(363).then((() => aD(55482))), (0, Hc.f)()]);
            rc = new mD(cD(await kD(ED))), TD.answerFromItemSpriteSheet(rc), (0, gD.i)(gD.d.get("gameState")) || rc.resume()
          } catch (ED) {
            Qc = !1, console.warn("[bloxd-wasm-client] the item sprite sheet did not load (the next join fetches it again)", ED)
          }
        }()
      })), uD.l.subscribe("appManagerUpdated|gameState", (DD => {
        var ED, aD;
        (0, gD.i)(DD) ? null === (ED = rc) || void 0 === ED || ED.pause(): null === (aD = rc) || void 0 === aD || aD.resume()
      }))
    }
    async function Bc(DD) {
      const ED = await fetch(DD);
      if (!ED.ok) throw new Error(`HTTP ${ED.status}`);
      return new Uint8Array(await ED.arrayBuffer())
    }

    function Jc() {
      (0, cD.installPageSources)({
        commands: {
          ...cD.DEFAULT_CLIENT_PAGE_SOURCES.commands,
          setChunkAddDistance: Tc.o,
          prewarmCreativeIcons: Nc
        },
        queries: tc.wasmIconQueries,
        lookups: {
          ...cD.DEFAULT_CLIENT_PAGE_SOURCES.lookups,
          ...tc.d,
          dW: Tc.e,
          drawCallStats: vc.k,
          iconsDrawAhead: Mc
        }
      }), (0, mc.e)(), (0, tc.b)(), (0, zE.isWebKit)() || (0, kc.p)(), Fc || (Fc = !0, uD.l.subscribe("gameJoined", (() => {
        var DD;
        Vc = !1, null === (DD = wc) || void 0 === DD || DD(), wc = null;
        for (const {
            name: ED,
            slot: aD
          }
          of bc.splice(0)) aD.asked.delete(ED)
      })), uD.l.subscribe("gamePlayable", (() => {
        Vc = !0, Ac()
      })), cD.gameBridge.subscribe("inventory", Ac), cD.gameBridge.subscribe("itemIconsVersion", (() => {
        ec.clear(), Ac()
      }))), qc()
    }
    var Rc = aD(421),
      Xc = aD(45212);

    function oc(DD) {
      return DD.map(Math.floor).join(" ")
    }

    function Lc(DD) {
      return null === DD.amount || 1 === DD.amount ? DD.name : `${DD.amount} ${DD.name}`
    }
    var xc = aD(44826);

    function ic(DD) {
      var ED, aD, cD;
      if (!DD) return xc.f;
      const mD = DD.playerFeet();
      if (!mD) return "The player isn't in the world yet, so nothing in it can be seen.";
      const {
        slots: kD,
        heldSlot: TD
      } = DD.inventory();
      return function(DD) {
        const ED = [];
        null !== DD.game && ED.push(`Game: ${DD.game}.`);
        const aD = null === DD.health ? "" : `, health ${Math.round(DD.health)}${null===DD.maxHealth?"":` of ${Math.round(DD.maxHealth)}`}`;
        ED.push(`The player (the creator) stands at ${oc(DD.position)}${aD}, ${DD.creative?"in":"not in"} creative mode.`);
        const cD = DD.slots[DD.heldSlot];
        ED.push(cD ? `Holding (slot ${DD.heldSlot}): ${Lc(cD)}.` : `Holding nothing (slot ${DD.heldSlot} is empty).`);
        const mD = DD.slots.flatMap(((DD, ED) => DD ? [`slot ${ED}: ${Lc(DD)}`] : []));
        ED.push(mD.length > 0 ? `Inventory: ${mD.join(", ")}.` : "Inventory: empty.");
        const kD = ED => Math.hypot(ED.position[0] - DD.position[0], ED.position[1] - DD.position[1], ED.position[2] - DD.position[2]),
          TD = [...DD.nearby].sort(((DD, ED) => kD(DD) - kD(ED)));
        if (0 === TD.length) ED.push("No other players or mobs are near enough to see.");
        else {
          ED.push("Near them, nearest first:");
          for (const DD of TD.slice(0, 20)) {
            const aD = "player" === DD.kind ? `player "${DD.name||"?"}"` : DD.name && DD.name !== DD.kind ? `${DD.kind} "${DD.name}"` : DD.kind,
              cD = Math.round(kD(DD));
            ED.push(`- ${aD} at ${oc(DD.position)}, ${cD} block${1===cD?"":"s"} away`)
          }
          TD.length > 20 && ED.push(`- and ${TD.length-20} more further away`)
        }
        return DD.droppedItems > 0 && ED.push(`${DD.droppedItems} dropped item${1===DD.droppedItems?" is":"s are"} on the ground nearby.`), ED.join("\n")
      }({
        game: null !== (ED = (0, YE.e)().gameNameWithVariation) && void 0 !== ED ? ED : null,
        position: mD,
        health: null !== (aD = sD.e.get("_health")) && void 0 !== aD ? aD : null,
        maxHealth: null !== (cD = sD.e.get("_totalMaxHealth")) && void 0 !== cD ? cD : null,
        creative: !0 === sD.e.get("creative"),
        heldSlot: TD,
        slots: kD,
        nearby: DD.nearby(),
        droppedItems: DD.droppedItems()
      })
    }

    function zc(DD) {
      if (null === DD || void 0 === DD || !DD.isCoreRunning) return null;
      const {
        api: ED,
        chunks: aD,
        items: cD,
        tables: mD
      } = DD;
      return {
        playerFeet() {
          const DD = ED.xW(ED.localId);
          return null !== DD && void 0 !== DD && DD.every(Number.isFinite) ? DD : null
        },
        chunkBlocks: DD => aD.isLoaded(DD[0], DD[1], DD[2]) ? (DD, ED, cD) => aD.Ln(DD, ED, cD) : null,
        blockName: DD => mD.nameOfId(DD),
        inventory: () => ({
          slots: cD.playerItems().map((DD => DD ? {
            name: DD.name,
            amount: DD.amount
          } : null)),
          heldSlot: cD.selectedSlot
        }),
        nearby() {
          const aD = [];
          for (let mD = 0; mD < ED.idStr.length; mD++) {
            var cD;
            const kD = ED.idStr[mD],
              TD = ED.serverIds[mD],
              vD = ED.kinds[mD];
            if (null === kD || ED.isLocal(TD) || vD >>> rD.c !== rD.q.Lifeform) continue;
            const nD = ED.xW(TD),
              sD = Rc.k[vD & rD.e];
            nD && void 0 !== sD && aD.push({
              kind: "Player" === sD ? "player" : sD,
              name: null !== (cD = DD.clientApi.getEntityName(kD)) && void 0 !== cD ? cD : null,
              position: nD
            })
          }
          return aD
        },
        droppedItems() {
          let DD = 0;
          for (let aD = 0; aD < ED.idStr.length; aD++) null !== ED.idStr[aD] && ED.kinds[aD] >>> rD.c === rD.q.Item && DD++;
          return DD
        }
      }
    }
    const fc = {
        worldCodeAiChunk: DD => Promise.resolve(function(DD, ED) {
          if (!DD) return xc.e;
          const aD = DD.playerFeet();
          if (!aD) return "The player isn't in the world yet, so no blocks can be seen.";
          const cD = QD.f.Sy,
            mD = (0, Xc.j)(null !== ED && void 0 !== ED ? ED : aD, cD),
            kD = DD.chunkBlocks(mD);
          return kD ? (0, Xc.c)(mD, cD, ((ED, aD, cD) => {
            const mD = kD(ED, aD, cD);
            return 0 === mD ? null : DD.blockName(mD).split("|")[0]
          }), aD) : `The chunk from ${mD.join(" ")} isn't loaded: only chunks near the player are. The player's feet are at ${aD.map(Math.floor).join(" ")}.`
        }(zc((0, TD.e)()), DD)),
        worldCodeAiGameState: () => Promise.resolve(ic(zc((0, TD.e)())))
      },
      lc = function(DD) {
        const ED = Qa(),
          cD = Qa(),
          mD = new Set,
          kD = new Set,
          TD = () => {
            var ED, aD;
            return null !== (ED = null === (aD = DD.runtime()) || void 0 === aD ? void 0 : aD.currentViewer) && void 0 !== ED ? ED : null
          };
        let vD = null,
          nD = null;
        const sD = (DD, ED) => ({
            current: DD,
            watch(aD) {
              let cD = DD();
              return ED.add((() => {
                const ED = DD();
                ED !== cD && (cD = ED, aD(ED))
              }))
            }
          }),
          ID = DD => ({
            watch: ED => (DD.add(ED), () => {
              DD.delete(ED)
            })
          }),
          SD = DD => {
            const ED = TD(),
              aD = null === ED || void 0 === ED ? void 0 : ED.view;
            ED && aD && ED.seek(Math.max(0, Math.min(aD.totalTicks - 1, aD.My + DD * MD.be)))
          },
          CD = {
            replay: sD((() => {
              var DD;
              const ED = TD(),
                aD = null !== (DD = null === ED || void 0 === ED ? void 0 : ED.view) && void 0 !== DD ? DD : null;
              return null === ED || null === aD || aD.state === MD.Nd.None ? (vD = null, null) : (vD = (0, yD.n)(vD, {
                id: ED.id,
                My: aD.My,
                totalTicks: aD.totalTicks,
                py: MD.be,
                playing: aD.state === MD.Nd.Playing,
                speed: aD.speed,
                cameraMode: aD.cameraMode,
                freecam: "freecam" === aD.cameraMode
              }), vD)
            }), ED),
            replayEdits: sD((() => {
              var DD;
              const ED = TD(),
                aD = null !== (DD = null === ED || void 0 === ED ? void 0 : ED.view) && void 0 !== DD ? DD : null;
              return null === ED || null === aD || aD.state === MD.Nd.None ? (nD = null, null) : (nD = (0, yD.n)(nD, {
                cameraKeyframes: [...ED.keyframes],
                playbackMark: aD.mark,
                fileName: ED.fileName,
                unsavedChanges: ED.unsavedChanges,
                suggestSaveAs: ED.suggestSaveAs
              }), nD)
            }), ED),
            replayRecorder: sD((() => {
              var ED, aD;
              return null !== (ED = null === (aD = DD.runtime()) || void 0 === aD ? void 0 : aD.recorder.current) && void 0 !== ED ? ED : ta.b.states.replayRecorder.current()
            }), cD),
            replayVideoExporting: {
              current: Na.b,
              watch: DD => (0, uD.m)("replayViewer|videoExportChanged", (() => {
                DD((0, Na.b)())
              }))
            }
          },
          FD = {
            replayUiActionRequested: ID(kD),
            replayViewerRequested: ID(mD)
          },
          jD = DD => {
            for (const ED of mD) ED(DD)
          },
          VD = () => {
            var cD;
            !0 === (null === (cD = TD()) || void 0 === cD ? void 0 : cD.isOpen) && Promise.all([aD.e(140), aD.e(94)]).then((() => aD(66155))).then((aD => {
              let {
                startWasmReplayVideoExport: cD
              } = aD;
              return cD({
                viewer: TD,
                canvas: () => {
                  var ED, aD;
                  return null !== (ED = null === (aD = DD.canvas) || void 0 === aD ? void 0 : aD.call(DD)) && void 0 !== ED ? ED : null
                },
                watchViewer: ED.add,
                requestViewer: jD
              })
            }), (DD => {
              console.error("Couldn't load the video export", DD), ya.NotificationProvider.showAlertPopup({
                title: "Video export failed",
                subtitle: "Check your connection, then try again."
              })
            })).catch((DD => {
              console.error("The video export failed", DD)
            }))
          },
          eD = {
            replayAction(DD) {
              if ((0, Na.b)()) return;
              const ED = TD();
              switch (DD) {
                case "replaySkipBack":
                  SD(-1);
                  break;
                case "replaySkipForward":
                  SD(1);
                  break;
                case "replaySpeedUp":
                case "replaySpeedDown":
                  null !== ED && void 0 !== ED && ED.view && ED.setSpeed((0, Pa.i)(ED.view.speed, "replaySpeedUp" === DD ? "up" : "down"));
                  break;
                case "replayRecordKeyframe":
                  null === ED || void 0 === ED || ED.addKeyframe()
              }
            },
            setReplayPlaying(DD) {
              var ED, aD;
              (0, Na.b)() || (DD ? null === (ED = TD()) || void 0 === ED || ED.play() : null === (aD = TD()) || void 0 === aD || aD.pause())
            },
            seekReplay(DD) {
              var ED;
              let {
                My: aD,
                ignorePlaybackMark: cD
              } = DD;
              null === (ED = TD()) || void 0 === ED || ED.seek(aD, null !== cD && void 0 !== cD && cD)
            },
            setReplayCameraMode(DD) {
              var ED;
              null === (ED = TD()) || void 0 === ED || ED.setCameraMode(DD)
            },
            syncReplayCameraMode() {},
            setReplayCameraKeyframe(DD) {
              var ED;
              null === (ED = TD()) || void 0 === ED || ED.setKeyframe(DD)
            },
            moveReplayCameraKeyframe(DD) {
              var ED;
              let {
                from: aD,
                to: cD
              } = DD;
              null === (ED = TD()) || void 0 === ED || ED.moveKeyframe(aD, cD)
            },
            deleteReplayCameraKeyframes(DD) {
              var ED;
              let {
                start: aD,
                end: cD
              } = DD;
              null === (ED = TD()) || void 0 === ED || ED.deleteKeyframes(aD, cD)
            },
            setReplayPlaybackMark(DD) {
              var ED;
              null === (ED = TD()) || void 0 === ED || ED.setMark(DD)
            },
            playReplayFromStart() {
              var DD;
              null === (DD = TD()) || void 0 === DD || DD.playFromStart()
            },
            cropReplay(DD) {
              var ED, aD;
              let {
                start: cD,
                end: mD
              } = DD;
              return !(0, Na.b)() && (null !== (ED = null === (aD = TD()) || void 0 === aD ? void 0 : aD.crop(cD, mD)) && void 0 !== ED && ED)
            },
            holdReplayForShaderPackFailure(DD) {
              const ED = TD();
              ED && (ED.holdForShaderPackFailure(), function(DD) {
                aD.e(167).then((() => aD(42967))).then((ED => {
                  let {
                    shaderPackPage: aD
                  } = ED;
                  aD.block(DD)
                })).catch((DD => {
                  console.warn("[bloxd-wasm-client] the shader pack could not be blocked", DD)
                }))
              }(DD))
            },
            exportReplayVideo() {
              VD()
            },
            toggleRecording() {
              var ED;
              null === (ED = DD.runtime()) || void 0 === ED || ED.recorder.toggleRecording()
            },
            saveClip() {
              var ED;
              null === (ED = DD.runtime()) || void 0 === ED || ED.recorder.saveClip()
            },
            setRecorderPrefs(ED) {
              var aD;
              let {
                clipping: cD,
                clipSeconds: mD
              } = ED;
              null === (aD = DD.runtime()) || void 0 === aD || aD.recorder.setPrefs(cD, mD)
            },
            setReplayViewerOpen(ED) {
              var aD;
              (0, GE.f)(ED) && (null === (aD = DD.runtime()) || void 0 === aD || aD.recorder.viewerShown(ED))
            },
            recordFlyingMiddleText(ED) {
              var aD;
              let {
                content: cD,
                Ka: mD,
                angle: kD,
                Ha: TD
              } = ED;
              null === (aD = DD.runtime()) || void 0 === aD || aD.recorder.recordFlyingText(JSON.stringify(cD), mD, kD, TD)
            },
            dragReplayCamera(ED) {
              var aD;
              let {
                dx: cD,
                dy: mD
              } = ED;
              null === (aD = DD.freecam()) || void 0 === aD || aD.drag(cD, mD)
            },
            moveReplayFreecam(ED) {
              var aD;
              null === (aD = DD.freecam()) || void 0 === aD || aD.move(ED)
            },
            holdReplayFreecamVertical(ED) {
              var aD;
              let {
                action: cD,
                held: mD
              } = ED;
              null === (aD = DD.freecam()) || void 0 === aD || aD.holdVertical(cD, mD)
            }
          },
          bD = DD => {
            var ED;
            const aD = TD(),
              cD = null !== (ED = null === aD || void 0 === aD ? void 0 : aD.view) && void 0 !== ED ? ED : null;
            Ka.has(DD) ? (DD => {
              for (const ED of kD) ED(DD)
            })(DD) : Ha.has(DD) ? eD.replayAction(DD) : "replayPlayPause" === DD ? aD && cD && cD.state !== MD.Nd.None && eD.setReplayPlaying(cD.state !== MD.Nd.Playing) : "replayChangeCameraMode" === DD ? null === aD || void 0 === aD || aD.cycleCameraMode() : "replayExit" === DD ? !0 === (null === aD || void 0 === aD ? void 0 : aD.inPlayback) && (0, YE.n)((0, Ga.f)()) : "replayExportVideo" === DD && VD()
          };
        let WD = !1;
        return {
          states: CD,
          events: FD,
          commands: eD,
          lookups: {
            replayCamera() {
              var ED, aD, cD;
              return !0 !== (null === (ED = TD()) || void 0 === ED ? void 0 : ED.isOpen) ? null : null !== (aD = null === (cD = DD.cameraView) || void 0 === cD ? void 0 : cD.call(DD)) && void 0 !== aD ? aD : null
            },
            leaveGameReloadsPage() {
              var DD;
              return !0 === (null === (DD = TD()) || void 0 === DD ? void 0 : DD.inPlayback)
            }
          },
          feed: {
            viewerChanged: () => {
              var DD;
              const aD = !0 === (null === (DD = TD()) || void 0 === DD ? void 0 : DD.inPlayback);
              aD !== WD && (WD = aD, uD.l.Ou("connectedGameChanged")), ED.fire()
            },
            recorderChanged: cD.fire,
            keyDown: DD => {
              var ED;
              switch (DD) {
                case "recordGame":
                  return void eD.toggleRecording();
                case "recordClip":
                  return void((0, GE.d)() || eD.saveClip())
              }(0, Na.b)() || ("replayViewerOpen" !== DD ? DD.startsWith("replay") && ((0, GE.d)() || !0 === (null === (ED = TD()) || void 0 === ED ? void 0 : ED.inPlayback)) && bD(DD) : jD("toggle"))
            }
          }
        }
      }({
        runtime: mD.r,
        cameraView: () => {
          var DD;
          const ED = null === (DD = (0, TD.e)()) || void 0 === DD ? void 0 : DD.renderFrame;
          if (!ED) return null;
          const [aD, cD, mD] = ED.cameraPosition, [kD, vD, nD] = ED.cameraDirection;
          return {
            position: [aD, cD, mD],
            direction: [kD, vD, nD]
          }
        },
        canvas: () => {
          var DD, ED, aD;
          return null !== (DD = null === (ED = (aD = (0, kD.I)()).canvas) || void 0 === ED ? void 0 : ED.call(aD)) && void 0 !== DD ? DD : null
        },
        freecam: mD.n
      }),
      hc = {
        states: {
          ...eE,
          ...AE.k,
          ...lc.states,
          ...Ba,
          ...dD
        },
        events: {
          ...bE,
          ...tD,
          ...AE.f,
          ...oD.c,
          ...Za.i,
          ...lc.events,
          ...Ja,
          ...XD.g
        },
        commands: {
          ...RD,
          ...wE,
          ...HD,
          ...AE.b,
          ...ja,
          ...ga,
          ...XD.e,
          ...gE,
          ...lc.commands,
          ...la,
          ...DE,
          ...cc,
          ...PE
        },
        queries: {
          ...AE.h,
          ...fc
        },
        lookups: {
          ...ME,
          ...YD,
          ...Za.l,
          ...lc.lookups,
          ...JD,
          ...Aa,
          ...ac,
          ...EE
        }
      };

    function Yc() {
      (0, vD.h)(GD.m), (0, mD.v)(lc.feed), (0, oD.g)(), ea(), ha || (ha = !0, (0, GD.j)(zD.t, (DD => {
        const ED = (0, lD.f)(zD.t, DD);
        (0, lD.d)(ED) && uD.l.Ou("showShopFromServer", {
          toggle: ED.lc,
          hc: ED.hc
        }, !0)
      })), (0, GD.j)(wD.bd.OverShopInfo, (DD => {
        const ED = (0, lD.j)(DD);
        (0, lD.d)(ED) && uD.l.Ou("overShopInfo", ED.info, !0)
      })), (0, GD.j)(wD.bd.ShowShopTutorial, (() => {
        uD.l.Ou("showShopTutorial", null, !0)
      }))), xa || (xa = !0, (0, GD.e)((() => {
        var DD;
        (0, Ra.resetLeaveEvents)(), null === (DD = ia) || void 0 === DD || DD(), ia = (0, GD.c)() ? (0, oa.r)(GD.c) : null, (0, GD.c)() || uD.l.mV()
      })), (0, GD.j)(wD.bd.SetCookie, (DD => {
        const ED = (0, lD.j)(DD),
          aD = (0, YE.e)().gameNameWithVariation;
        (0, lD.d)(ED) && "string" === typeof ED.key && null !== aD && (0, Xa.setCookie)(aD, ED.key, ED.value)
      })), (0, GD.j)(wD.bd.LeaveValues, (DD => {
        const ED = (0, lD.j)(DD);
        if ((0, lD.d)(ED) && "string" === typeof ED.leaveEventType) {
          const {
            leaveEventType: DD,
            category: aD,
            subCategory: cD,
            value: mD
          } = ED;
          (0, Ra.updateLeaveValue)({
            leaveEventType: DD,
            category: aD,
            subCategory: cD,
            value: mD
          })
        }
      })), (0, GD.j)(wD.bd.CustomAnalyticsEvent, (DD => {
        const ED = (0, lD.j)(DD);
        if ((0, lD.d)(ED) && "string" === typeof ED.cat1) {
          const {
            cat1: DD,
            cat2: aD,
            cat3: cD,
            value: mD
          } = ED;
          (0, Ra.logCustomAnalyticsEvent)({
            cat1: DD,
            cat2: aD,
            cat3: cD,
            value: mD
          })
        }
      })), (0, GD.j)(wD.bd.ProgressionEvent, (DD => {
        const ED = (0, lD.j)(DD);
        if ((0, lD.d)(ED)) {
          const {
            type: DD,
            location1: aD,
            location2: cD,
            location3: mD,
            score: kD
          } = ED;
          (0, Ra.logProgressionEvent)({
            type: DD,
            location1: aD,
            location2: cD,
            location3: mD,
            score: kD
          })
        }
      })), (0, GD.j)(wD.bd.ResourceEvent, (DD => {
        const ED = (0, lD.j)(DD);
        if ((0, lD.d)(ED)) {
          const {
            type: DD,
            resourceType: aD,
            amount: cD,
            category: mD,
            itemName: kD
          } = ED;
          (0, Ra.logResourceEvent)({
            type: DD,
            resourceType: aD,
            amount: cD,
            category: mD,
            itemName: kD
          })
        }
      })), (0, GD.j)(wD.bd.LeaderboardResponse, (DD => {
        const ED = (0, lD.j)(DD);
        if ((0, lD.d)(ED)) {
          const {
            category: DD,
            timeframe: aD,
            seeTop: cD,
            data: mD
          } = ED;
          uD.l.Ou("leaderboardResponse", {
            category: DD,
            timeframe: aD,
            seeTop: cD,
            data: mD
          })
        }
      })), (0, GD.j)(zD.A, (DD => {
        const ED = (0, lD.f)(zD.A, DD);
        "string" === typeof ED && (0, La.d)(DD.conn, ED)
      })), (0, GD.j)(zD.D, (DD => {
        const ED = (0, lD.f)(zD.D, DD);
        "string" === typeof ED && console.error(`[logErrorToConsole]: ${ED}`)
      }))), pD(), (0, Za.b)(), pE || (pE = !0, (0, GD.j)(zD.g, (DD => {
        const ED = (0, lD.f)(zD.g, DD);
        void 0 !== ED && (0, UE.r)(ED)
      }))), ka(), LE(), mE || (mE = !0, (0, kD.w)(kE)), cD.gameBridge.attach(hc), Jc()
    }
  },
  42490: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => TD,
      f: () => vD
    });
    var cD = aD(42492);
    let mD = null,
      kD = null;

    function TD() {
      return mD ??= aD.e(87).then((() => aD(45422))).catch((DD => {
        throw mD = null, DD
      })), mD
    }

    function vD() {
      return kD ??= Promise.all([TD(), (0, cD.f)()]).then((DD => {
        let [ED] = DD;
        return ED
      }), (DD => {
        throw kD = null, DD
      })), kD
    }
  },
  10494: (DD, ED, aD) => {
    function cD(DD) {
      let ED = kD[DD];
      const aD = DD.split(" ");
      if (aD.splice(aD.length - 2, 2), aD.length > 0) {
        const DD = aD.join(" "),
          cD = mD[DD];
        cD && (ED = cD)
      }
      return ED
    }
    aD.d(ED, {
      d: () => kD,
      f: () => cD
    });
    const mD = {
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
      kD = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  43265: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => TD,
      d: () => mD,
      g: () => kD,
      j: () => vD,
      n: () => nD
    });
    var cD = aD(727);
    const mD = "Plugin|LobbyPromo|Offer",
      kD = "Plugin|LobbyPromo|Open",
      TD = "Plugin|LobbyPromo|Close",
      vD = "lobbyPromoShown";

    function nD(DD) {
      if (null === DD || "object" !== typeof DD) return null;
      const ED = DD.pack;
      return (0, cD.B)(ED) ? {
        pack: ED
      } : null
    }
  },
  10649: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => cD
    });
    const cD = {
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
  40113: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => cD,
      g: () => mD
    });
    const cD = "bedwarsQuickBuy",
      mD = ["damage", "protection", "generator"]
  },
  8619: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => cD
    });
    const cD = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);