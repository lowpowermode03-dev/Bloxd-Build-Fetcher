export const id = 36;
export const ids = [36];
export const modules = {
  41928: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => UE,
      d: () => DE
    });
    var uE = XE(86),
      OE = XE(33),
      pE = XE(1979);
    const lE = "crouchKeyHint";

    function UE(EE) {
      OE.n.DI(lE, EE)
    }

    function DE() {
      const [EE, mE] = (0, uE.useState)(!1), XE = (0, uE.useRef)(null);
      return (0, pE.c)("crouchKeyHint", (EE => {
        null !== XE.current && clearTimeout(XE.current), mE(EE > 0), XE.current = EE > 0 ? setTimeout((() => {
          mE(!1)
        }), EE) : null
      })), (0, uE.useEffect)((() => () => {
        null !== XE.current && clearTimeout(XE.current)
      }), []), EE
    }
  },
  64415: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => qE,
      f: () => uE,
      g: () => UE,
      i: () => OE,
      k: () => lE
    });
    const uE = 1.001,
      OE = .501,
      pE = .025,
      lE = .75;
    const UE = .08,
      DE = 4;

    function qE() {
      const EE = OE,
        mE = pE,
        XE = EE - mE / 2,
        uE = (2 * EE - 2 * mE) / (2 * DE - 1),
        lE = [];
      for (const OE of [-XE, XE])
        for (const pE of [-XE, XE])
          for (let XE = 0; XE < DE; XE++) {
            const UE = -EE + mE + uE * (2 * XE + .5);
            lE.push([uE, mE, mE, UE, OE, pE]), lE.push([mE, uE, mE, OE, UE, pE]), lE.push([mE, mE, uE, OE, pE, UE])
          }
      for (const OE of [-XE, XE])
        for (const EE of [-XE, XE])
          for (const uE of [-XE, XE]) lE.push([mE, mE, mE, OE, EE, uE]);
      return lE
    }
  },
  53964: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => pE,
      d: () => lE
    });
    var uE = XE(3930);

    function OE(EE) {
      return void 0 === EE ? void 0 : [EE[0], EE[1], EE[2]]
    }

    function pE(EE) {
      const mE = EE.particles;
      return {
        opts: {
          texture: mE.texture,
          capacity: mE.capacity,
          minLifeTime: mE.minLifeTime,
          maxLifeTime: mE.maxLifeTime,
          minSize: mE.minSize,
          maxSize: mE.maxSize,
          minEmitPower: mE.minEmitPower,
          maxEmitPower: mE.maxEmitPower,
          emitRate: mE.emitRate,
          gravity: OE(mE.gravity),
          dir1: OE(mE.dir1),
          dir2: OE(mE.dir2),
          colorGradients: mE.colorGradients,
          blendMode: mE.blendMode
        },
        half: [mE.width / 2, mE.height / 2, mE.depth / 2]
      }
    }

    function lE(EE, mE) {
      const XE = XE => {
        switch (EE.blendMode) {
          case uE.c.OneOne:
            return [XE[0] * mE, XE[1] * mE, XE[2] * mE, XE[3]];
          case uE.c.Multiply:
            return [255 - (255 - XE[0]) * mE, 255 - (255 - XE[1]) * mE, 255 - (255 - XE[2]) * mE, XE[3]];
          default:
            return [XE[0], XE[1], XE[2], XE[3] * mE]
        }
      };
      return {
        ...EE,
        colorGradients: EE.colorGradients.map((EE => ({
          ...EE,
          minColor: XE(EE.minColor),
          ...EE.maxColor && {
            maxColor: XE(EE.maxColor)
          }
        })))
      }
    }
  },
  7915: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => CE,
      i: () => IE
    });
    var uE = XE(7917),
      OE = XE(25);
    const pE = .25,
      lE = .85,
      UE = .02,
      DE = .01;

    function qE(EE, mE, XE, uE, OE, pE, UE) {
      const {
        waveform: DE,
        pitchHz: qE,
        attackMs: CE,
        releaseMs: IE,
        lowpassHz: cE
      } = XE, LE = OE + uE.durationMs / 1e3, ME = qE * 2 ** (uE.semitones / 12), eE = EE.createOscillator();
      eE.type = DE, eE.frequency.setValueAtTime(ME, OE), eE.frequency.exponentialRampToValueAtTime(ME * 2 ** (uE.glideSemitones / 12), LE);
      const AE = OE + Math.min(CE, uE.durationMs) / 1e3,
        PE = EE.createGain();
      PE.gain.setValueAtTime(0, OE), PE.gain.linearRampToValueAtTime(pE, AE), PE.gain.linearRampToValueAtTime(pE * lE, Math.max(AE, LE - IE / 1e3)), PE.gain.linearRampToValueAtTime(0, LE);
      const oE = [eE];
      if (null !== cE) {
        const mE = EE.createBiquadFilter();
        mE.type = "lowpass", mE.frequency.value = cE, oE.push(mE)
      }
      oE.push(PE, mE);
      for (let lE = 1; lE < oE.length; lE++) oE[lE - 1].connect(oE[lE]);
      return eE.onended = () => {
        for (const EE of oE.slice(0, -1)) EE.disconnect();
        UE()
      }, eE.start(OE), eE.stop(LE), eE
    }

    function CE(EE, mE, XE, uE, OE, lE) {
      if (0 === uE.length) return lE(), () => {};
      const CE = pE * XE.volume * OE,
        IE = EE.createGain();
      IE.connect(mE);
      const cE = EE.currentTime + UE,
        LE = new Set;
      for (const pE of uE) {
        const mE = qE(EE, IE, XE, pE, cE + pE.atMs / 1e3, CE * pE.level, (() => {
          LE.delete(mE), 0 === LE.size && (IE.disconnect(), lE())
        }));
        LE.add(mE)
      }
      return () => {
        const mE = EE.currentTime;
        IE.gain.setTargetAtTime(0, mE, DE);
        for (const EE of LE) try {
          EE.stop(mE + 5 * DE)
        } catch {}
      }
    }

    function IE(EE, mE) {
      var XE;
      const pE = uE.Howler.ctx,
        lE = uE.Howler.masterGain;
      if (!pE || !lE || !OE.e.get("soundOnFromAd")) return () => {};
      const UE = uE.Howler;
      return null === (XE = UE._autoResume) || void 0 === XE || XE.call(UE), CE(pE, lE, EE, mE, OE.e.get("soundVolume"), (() => {
        var EE;
        null === (EE = UE._autoSuspend) || void 0 === EE || EE.call(UE)
      }))
    }
  },
  64386: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      closeClientGame: () => oX,
      createDefaultClientPlugins: () => PX
    });
    var uE = XE(460);

    function OE() {
      let EE;
      return {
        onCreate(mE) {
          EE = mE
        },
        altVetoBlocks: ["Iron Chest"],
        onPlayerAttemptAltAction(mE, XE, OE, pE, lE, UE) {
          var DE, qE;
          if ("Iron Chest" !== EE.getMetaInfo(lE).rootName) return;
          if (!EE.hasEffect(mE, "Thief")) return;
          const CE = EE.getBlockData(XE, OE, pE);
          return EE.getPlayerDbId(mE) !== (null === CE || void 0 === CE || null === (DE = CE.persisted) || void 0 === DE || null === (qE = DE.shared) || void 0 === qE ? void 0 : qE.ownerDbId) ? (EE.sendMessage(mE, [{
            str: {
              translationKey: "ironChest:thievesCannotOpen"
            },
            style: {
              color: uE.r.redUiText
            }
          }]), "preventAction") : void 0
        }
      }
    }
    var pE = XE(3930),
      lE = XE(787);
    const UE = 8.4,
      DE = 1e-4,
      qE = .15,
      CE = .04,
      IE = [.12, .04, .12],
      cE = 26,
      LE = {
        texture: "fishingFishSilhouette",
        mipmaps: !1,
        capacity: 1,
        minLifeTime: DE,
        maxLifeTime: DE,
        minSize: .55,
        maxSize: .55,
        minEmitPower: 0,
        maxEmitPower: 0,
        emitRate: 0,
        colorGradients: [{
          timeFraction: 0,
          minColor: [255, 255, 255, 1]
        }, {
          timeFraction: 1,
          minColor: [0, 0, 0, 1]
        }],
        blendMode: pE.c.Standard
      },
      ME = {
        texture: "bubble",
        mipmaps: !1,
        capacity: 96,
        minLifeTime: .3,
        maxLifeTime: .65,
        minSize: .08,
        maxSize: .19,
        minEmitPower: .2,
        maxEmitPower: .55,
        emitRate: cE,
        gravity: [0, .3, 0],
        dir1: [-.3, .3, -.3],
        dir2: [.3, .7, .3],
        colorGradients: [{
          timeFraction: 0,
          minColor: [216.75, 242.25, 255, 1]
        }, {
          timeFraction: .4,
          minColor: [216.75, 242.25, 255, .9]
        }, {
          timeFraction: 1,
          minColor: [178.5, 229.5, 255, 0]
        }],
        blendMode: pE.c.Standard
      },
      eE = [0, 0, 0],
      AE = [0, 0, 0];

    function PE(EE) {
      const mE = new Map;
      let XE = null;

      function uE(EE) {
        var mE, XE;
        null === (mE = EE.bubbles) || void 0 === mE || mE.stop(), null === (XE = EE.fish) || void 0 === XE || XE.stop()
      }

      function OE(XE) {
        if (!XE.readDrawnPosition(EE, AE)) {
          for (const EE of mE.values()) {
            var uE;
            null === (uE = EE.bubbles) || void 0 === uE || uE.setEmitRate(0)
          }
          return
        }
        const OE = performance.now();
        for (const [EE, lE] of mE) {
          var pE;
          if (null === (pE = lE.bubbles) || void 0 === pE || pE.setEmitRate(0), !XE.readDrawnPosition(EE, eE)) continue;
          if (!((eE[0] - AE[0]) ** 2 + (eE[1] - AE[1]) ** 2 + (eE[2] - AE[2]) ** 2 < 900)) continue;
          const mE = Math.max(0, lE.biteAt - OE),
            uE = lE.approachDurationMs > 0 ? Math.min(1, 1 - mE / lE.approachDurationMs) : 1,
            DE = (lE.approachDurationMs - mE) / 1e3,
            PE = lE.phase + .25 * Math.sin(1.7 * DE + lE.phase),
            oE = Math.min(lE.approachDurationMs / 3e3 * 2.8, UE) * (1 - uE) * (1 + .15 * Math.sin(2.1 * DE + lE.phase)),
            JE = Math.min(1, 4 * (1 - uE)),
            TE = (.45 * Math.sin(4.1 * DE + lE.phase) + .18 * Math.sin(9.7 * DE + 2 * lE.phase)) * JE,
            yE = eE[0] + Math.cos(PE) * oE - Math.sin(PE) * TE,
            bE = Math.ceil(lE.surfaceY),
            HE = eE[2] + Math.sin(PE) * oE + Math.cos(PE) * TE,
            {
              fishAt: hE,
              bubblesAt: jE
            } = lE;
          hE[0] = jE[0] = yE, hE[1] = bE + qE, jE[1] = bE + CE, hE[2] = jE[2] = HE, lE.fish ??= XE.createParticles(LE, {
            pos: hE
          }), lE.fish.moveTo(hE), lE.fish.emit(1), lE.bubbles ??= XE.createParticles(ME, {
            pos: jE,
            half: IE
          }), lE.bubbles.moveTo(jE), lE.bubbles.setEmitRate(cE + 32 * (.5 + .5 * Math.sin(9 * DE + lE.phase)) ** 4 + 13 * uE)
        }
      }
      return {
        onCreate(EE) {
          XE = EE
        },
        onAfterRender() {
          XE && OE(XE)
        },
        onClose() {
          for (const EE of mE.values()) uE(EE);
          mE.clear(), XE = null
        },
        onReceivedMessageFromServer(EE, XE) {
          if (EE !== lE.A) return;
          const {
            hookId: OE,
            waiting: pE
          } = XE;
          if (pE) mE.has(OE) || mE.set(OE, {
            bubbles: null,
            fish: null,
            fishAt: [0, 0, 0],
            bubblesAt: [0, 0, 0],
            biteAt: performance.now() + pE.remainingMs,
            approachDurationMs: pE.durationMs,
            surfaceY: pE.surfaceY,
            phase: Math.random() * Math.PI * 2
          });
          else {
            const EE = mE.get(OE);
            EE && uE(EE), mE.delete(OE)
          }
        }
      }
    }
    var oE = XE(7915),
      JE = XE(7904);

    function TE(EE) {
      let mE, XE = null,
        uE = null;
      const OE = () => {
        var EE;
        null === (EE = uE) || void 0 === EE || EE(), uE = null
      };
      return {
        onCreate(uE) {
          mE = uE, XE = mE.getClientOption(EE, "dialogue")
        },
        onAfterRender() {
          if (!mE) return;
          const pE = mE.getClientOption(EE, "dialogue");
          if (pE === XE) return;
          if (XE = pE, OE(), !pE || !1 === pE.animateIn) return;
          const {
            plan: lE,
            synth: UE
          } = (0, JE.f)(pE);
          UE && (uE = (0, oE.i)(UE, lE.blips))
        },
        onClose: OE
      }
    }
    var yE = XE(9806),
      bE = XE(64394);
    const HE = [
        [-.3125, -.25],
        [.3125, -.25],
        [.3125, .25],
        [-.3125, .25]
      ],
      hE = [0, 1 / 3, 1, 1 / 3, 1, 0, 0, 0],
      jE = [0, 1, 2, 0, 2, 3];

    function zE(EE, mE, XE) {
      var uE;
      let [OE, pE, lE] = mE;
      if (EE.hasPackModel("Furnace")) return null;
      const UE = ((null !== (uE = EE.getMetaInfo(XE).rot) && void 0 !== uE ? uE : 1) - 1) * Math.PI / 2,
        DE = Math.PI + UE,
        qE = Math.cos(DE),
        CE = Math.sin(DE),
        IE = [];
      for (const [ME, eE] of HE) IE.push(ME * qE, eE, -ME * CE);
      const cE = {
          positions: IE,
          indices: jE,
          uvs: hE
        },
        LE = [OE + .5 + .51 * Math.sin(UE), pE + .375, lE + .5 + .51 * Math.cos(UE)];
      return EE.createGameMesh(cE, {
        kind: "furnaceFire"
      }, LE)
    }

    function QE(EE) {
      return Math.floor(EE / 200) % 3
    }

    function SE(EE, mE, XE) {
      EE.setGameMesh(mE, {
        uvOffset: [0, XE / 3]
      })
    }
    const iE = [.12, .025, .12],
      sE = yE.b,
      RE = [{
        style: {
          colours: [
            [176, 176, 182],
            [128, 128, 134]
          ],
          alpha: .6,
          size: [.18, .32],
          life: [1.6, 2.6],
          power: [.5, .8],
          lift: .12,
          spread: .12,
          count: 6,
          blendMode: pE.c.Standard,
          soft: !0
        },
        perSecond: 7
      }, {
        style: {
          colours: [
            [255, 190, 80],
            [255, 110, 35]
          ],
          alpha: 1,
          size: [.04, .07],
          life: [.6, 1.1],
          power: [1, 1.8],
          lift: -.6,
          spread: .35,
          count: 10,
          blendMode: pE.c.Add,
          soft: !1
        },
        perSecond: 6
      }];

    function BE(EE, mE) {
      var XE;
      const uE = EE.getMetaInfo(mE);
      return "Furnace" === uE.rootName ? null !== (XE = uE.rot) && void 0 !== XE ? XE : 1 : null
    }
    class fE {
      constructor() {
        this.puffers = null, this.smokes = [], this.renderFrame = 0, this.shownFireFrame = -1, this.centre = [0, 0, 0]
      }
      start(EE, mE) {
        const XE = EE.getBlockId(mE[0], mE[1], mE[2]),
          uE = BE(EE, XE);
        if (null === uE) return;
        const OE = performance.now();
        let pE = this.smokes.find((EE => EE.pos[0] === mE[0] && EE.pos[1] === mE[1] && EE.pos[2] === mE[2] && EE.rot === uE));
        if (pE || (pE = {
            pos: [mE[0], mE[1], mE[2]],
            rot: uE,
            endMs: OE,
            lastBurstMs: -1 / 0,
            pending: new Array(RE.length).fill(0),
            fire: zE(EE, mE, XE)
          }, this.smokes.push(pE), null !== pE.fire && (SE(EE, pE.fire, QE(OE)), this.shownFireFrame = -1)), pE.endMs = OE + sE, this.smokes.length > 4) {
          const mE = this.smokes.reduce(((EE, mE) => mE.endMs < EE.endMs ? mE : EE));
          KE(EE, mE), this.smokes.splice(this.smokes.indexOf(mE), 1)
        }
        OE - pE.lastBurstMs >= 300 && (pE.lastBurstMs = OE, RE.forEach(((EE, mE) => {
          pE.pending[mE] += EE.style.count
        })))
      }
      onAfterRender(EE, mE) {
        if (0 === this.smokes.length) return;
        this.renderFrame++;
        const XE = performance.now();
        this.smokes = this.smokes.filter((mE => {
          const [uE, OE, pE] = mE.pos, lE = XE < mE.endMs && BE(EE, EE.getBlockId(uE, OE, pE)) === mE.rot;
          return lE || KE(EE, mE), lE
        }));
        const uE = QE(XE);
        if (uE !== this.shownFireFrame) {
          this.shownFireFrame = uE;
          for (const mE of this.smokes) null !== mE.fire && SE(EE, mE.fire, uE)
        }
        if (!EE.particlesEnabled()) {
          for (const EE of this.smokes) EE.pending.fill(0);
          return
        }
        const OE = Math.min(mE, 250) / 1e3;
        for (const pE of this.smokes) {
          const [mE, uE, lE] = pE.pos;
          if (0 !== EE.getBlockId(mE, uE + 1, lE)) {
            pE.pending.fill(0);
            continue
          }
          const UE = (pE.endMs - XE) / sE,
            DE = this.centre;
          DE[0] = mE + .5, DE[1] = uE + 1.275, DE[2] = lE + .5, RE.forEach(((mE, XE) => {
            pE.pending[XE] += mE.perSecond * UE * OE;
            const uE = Math.floor(pE.pending[XE]);
            uE > 0 && this.emit(EE, XE, DE, uE) && (pE.pending[XE] -= uE)
          }))
        }
      }
      dispose(EE) {
        for (const XE of this.smokes) KE(EE, XE);
        this.smokes = [];
        for (const XE of null !== (mE = this.puffers) && void 0 !== mE ? mE : []) {
          var mE;
          XE.dispose()
        }
        this.puffers = null
      }
      emit(EE, mE, XE, uE) {
        return this.puffers ??= RE.map((EE => {
          let {
            style: mE,
            perSecond: XE
          } = EE;
          const uE = (mE.count / .3 + XE) * mE.life[1];
          return new bE.e(mE, Math.ceil(4 * uE), iE)
        })), this.puffers[mE].emit(EE, XE, this.renderFrame, uE)
      }
    }

    function KE(EE, mE) {
      null !== mE.fire && (EE.disposeGameMesh(mE.fire), mE.fire = null)
    }

    function gE() {
      let EE;
      const mE = new fE;
      return {
        onCreate(mE) {
          EE = mE
        },
        onReceivedMessageFromServer(XE, uE) {
          XE === lE.E && mE.start(EE, uE)
        },
        onAfterRender(XE) {
          mE.onAfterRender(EE, XE)
        },
        onClose() {
          mE.dispose(EE)
        }
      }
    }
    var WE = XE(939),
      xE = XE(5815),
      NE = XE(38891),
      FE = XE(170),
      wE = XE(3285),
      GE = XE(4500);
    const vE = {
        hat: {
          hat_0_0: 132,
          hat_0_1: 132,
          hat_0_2: 132,
          hat_0_3: 132,
          hat_0_4: 132,
          hat_0_5: 132,
          hat_0_6: 132,
          hat_13_0: 147,
          hat_13_1: 147,
          hat_13_2: 147,
          hat_13_3: 147,
          hat_13_4: 147,
          hat_13_5: 147,
          hat_13_6: 147,
          hat_14_0: 170,
          hat_14_1: 170,
          hat_14_2: 170,
          hat_14_3: 170,
          hat_14_4: 170,
          hat_14_5: 170,
          hat_14_6: 170,
          hat_15_0: 135,
          hat_15_1: 135,
          hat_15_2: 135,
          hat_15_3: 135,
          hat_15_4: 135,
          hat_15_5: 135,
          hat_15_6: 135,
          hat_17_0: 148,
          hat_17_1: 148,
          hat_17_2: 148,
          hat_17_3: 148,
          hat_17_4: 148,
          hat_18_0: 131,
          hat_18_1: 131,
          hat_18_2: 131,
          hat_18_3: 131,
          hat_18_4: 131,
          hat_18_5: 131,
          hat_1_0: 133,
          hat_1_1: 133,
          hat_1_2: 133,
          hat_1_3: 133,
          hat_1_4: 133,
          hat_1_5: 133,
          hat_1_6: 133,
          hat_20_0: 132,
          hat_20_1: 132,
          hat_20_2: 132,
          hat_20_3: 132,
          hat_20_4: 132,
          hat_20_5: 132,
          hat_22_0: 138,
          hat_22_1: 138,
          hat_22_2: 138,
          hat_22_3: 138,
          hat_22_4: 138,
          hat_22_5: 138,
          hat_22_6: 138,
          hat_22_7: 138,
          hat_24_0: 136,
          hat_24_1: 136,
          hat_24_2: 136,
          hat_25_0: 136,
          hat_25_1: 136,
          hat_25_2: 136,
          hat_26_0: 140,
          hat_27_0: 183,
          hat_27_1: 183,
          hat_27_2: 183,
          hat_27_3: 183,
          hat_27_4: 183,
          hat_28_0: 161,
          hat_28_1: 161,
          hat_28_2: 161,
          hat_29_0: 155,
          hat_29_1: 155,
          hat_29_2: 155,
          hat_29_3: 155,
          hat_2_0: 133,
          hat_2_1: 133,
          hat_2_2: 133,
          hat_2_3: 133,
          hat_2_4: 133,
          hat_2_5: 133,
          hat_2_6: 133,
          hat_30_0: 172,
          hat_30_1: 172,
          hat_30_2: 172,
          hat_31: 132,
          hat_32: 142,
          hat_33: 147,
          hat_34: 135,
          hat_35: 151,
          hat_36: 170,
          hat_37: 150,
          hat_38: 168,
          hat_39: 164,
          hat_41: 144,
          hat_42: 162
        },
        head: {
          head_11_0: 140,
          head_11_1: 140,
          head_11_2: 140,
          head_11_3: 140,
          head_11_4: 140,
          head_11_5: 140,
          head_11_6: 140,
          head_15_0: 137,
          head_15_1: 137,
          head_15_2: 137,
          head_15_3: 137,
          head_15_4: 137,
          head_15_5: 137,
          head_21_0: 131,
          head_21_1: 131,
          head_21_2: 131,
          head_21_3: 131,
          head_21_4: 131
        }
      },
      nE = ["hat", "head"];
    class VE {
      constructor() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        this.random = EE, this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          moving: !1,
          clip: void 0
        }, this.sK = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
      }
      step(EE) {
        var mE;
        const {
          feet: XE,
          heading: uE,
          tuning: OE
        } = EE, pE = Math.min(Math.max(EE.dt, 0), .1), {
          pose: lE,
          sK: UE,
          target: DE
        } = this;
        if (this.started && pE > 0) {
          const EE = Math.hypot(XE[0] - this.lastFeet[0], XE[1] - this.lastFeet[1], XE[2] - this.lastFeet[2]);
          this.speed += (EE / pE - this.speed) * Math.min(pE / .15, 1)
        }
        this.lastFeet[0] = XE[0], this.lastFeet[1] = XE[1], this.lastFeet[2] = XE[2];
        const qE = this.speed > .3;
        this.stillS = qE ? 0 : this.stillS + pE;
        const CE = this.stillS >= .6 && !this.tricking(OE) ? "perched" : "flying";
        "flying" === CE && "perched" === lE.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += pE, this.stepTrick(OE, "flying" === CE && qE && this.sinceTakeOffS >= .4, pE), lE.mode = CE, lE.moving = qE;
        const IE = Math.sin(uE),
          cE = Math.cos(uE);
        "perched" === CE ? (rE(DE, XE, OE.perchOffset, IE, cE), DE[1] += EE.headTopY - XE[1]) : (rE(DE, XE, OE.followOffset, IE, cE), DE[1] += function(EE, mE) {
          return EE.bobAmplitude * Math.sin(2 * Math.PI * EE.bobHz * mE)
        }(OE, EE.timeS));
        const {
          pos: LE
        } = lE, ME = Math.hypot(DE[0] - LE[0], DE[1] - LE[1], DE[2] - LE[2]);
        if (!this.started || ME > 8 || "perched" === CE && (this.perchLocked || ME < .05)) this.perchLocked = this.started && "perched" === CE, LE[0] = DE[0], LE[1] = DE[1], LE[2] = DE[2], UE[0] = UE[1] = UE[2] = 0;
        else {
          const EE = OE.followStiffness;
          for (let mE = 0; mE < 3; mE++) UE[mE] += (EE * EE * (DE[mE] - LE[mE]) - 2 * EE * UE[mE]) * pE, LE[mE] += UE[mE] * pE
        }
        const eE = uE + OE.yawOffset;
        var AE;
        return this.started ? lE.yaw += ((AE = eE - lE.yaw) - 2 * Math.PI * Math.round(AE / (2 * Math.PI))) * Math.min(8 * pE, 1) : lE.yaw = eE, this.started = !0, lE.seated = "perched" === CE && this.perchLocked, lE.clip = null === (mE = OE.clips) || void 0 === mE ? void 0 : mE[this.VO(CE, OE)], lE
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
      }
      tricking(EE) {
        return void 0 !== EE.trick && this.trickS < EE.trick.lengthS
      }
      stepTrick(EE, mE, XE) {
        var uE;
        this.trickS += XE;
        const {
          trick: OE
        } = EE;
        OE && void 0 !== (null === (uE = EE.clips) || void 0 === uE ? void 0 : uE.trick) && mE && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(OE)), this.untilTrickS -= XE, this.untilTrickS <= 0 && !this.tricking(EE) && (this.trickS = 0, this.untilTrickS = this.trickGap(OE)))
      }
      trickGap(EE) {
        let {
          minGapS: mE,
          maxGapS: XE
        } = EE;
        return mE + (XE - mE) * this.random()
      }
      VO(EE, mE) {
        return "perched" === EE ? this.perchLocked ? "perch" : "land" : this.tricking(mE) ? "trick" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function YE(EE, mE) {
      let XE = GE.g;
      for (const uE of nE) {
        const OE = EE[uE];
        if (void 0 === OE) continue;
        const pE = (0, FE.e)(vE[uE], OE);
        void 0 !== pE && pE > XE && !kE((0, FE.e)(wE.e[uE], OE), mE) && (XE = pE)
      }
      return (XE - GE.g) / 64
    }

    function kE(EE, mE) {
      var XE;
      const uE = null !== (XE = null === EE || void 0 === EE ? void 0 : EE.attachments) && void 0 !== XE ? XE : [];
      return uE.length > 0 && uE.every((EE => {
        var XE, uE;
        return null !== (XE = null === (uE = EE.hideOnArmourPartsEquip) || void 0 === uE ? void 0 : uE.some(mE)) && void 0 !== XE && XE
      }))
    }

    function rE(EE, mE, XE, uE, OE) {
      const [pE, lE, UE] = XE;
      EE[0] = mE[0] + pE * OE + UE * uE, EE[1] = mE[1] + lE, EE[2] = mE[2] - pE * uE + UE * OE
    }
    var ZE = XE(53964);
    class dE {
      constructor(EE, mE, XE) {
        this.api = EE, this.wearer = mE, this.name = XE, this.model = null, this.madeFrom = null, this.perchedWith = null, this.motion = new VE, this.trail = void 0, this.trailAllowed = !1, this.shown = !1, this.raised = 0, this.rise = 0, this.trail = new Em(EE, {
          local: !1
        })
      }
      update(EE) {
        var mE;
        const XE = (0, NE.k)(this.name);
        if (!XE) return void this.dispose();
        if (!this.madeFrom || this.madeFrom.model === XE.model && this.madeFrom.scale === XE.scale || this.freeModel(), !this.model && (this.model = this.api.createCosmeticModel(XE.model, XE.scale), this.madeFrom = XE, !this.model)) return this.trail.stop(), void this.raiseNametag(0);
        if (this.model.setOpacity(EE.opacity), !EE.petShown) return this.trail.update(this.trailOf(XE, EE.opacity), null, 0), this.setShown(!1), this.raiseNametag(0), void this.motion.reset();
        const uE = this.motion.step({
          dt: EE.dt,
          feet: EE.feet,
          heading: EE.heading,
          headTopY: EE.headTopY + this.rise,
          tuning: XE,
          timeS: EE.timeS
        });
        this.model.setPose(uE.pos, uE.yaw + Math.PI), this.model.setClip(null !== (mE = uE.clip) && void 0 !== mE ? mE : null);
        const OE = uE.seated && EE.onDrawnHead ? XE : null;
        OE !== this.perchedWith && (this.perchedWith = OE, this.setPerch()), this.setShown(!0), this.raiseNametag(XE.nametagRaise + this.rise), this.trail.update(this.trailOf(XE, EE.opacity), "flying" === uE.mode && uE.moving ? uE.pos : null, uE.yaw)
      }
      allowTrail(EE) {
        this.trailAllowed = EE
      }
      wearOver(EE) {
        EE !== this.rise && (this.rise = EE, this.setPerch())
      }
      refreshNametag() {
        0 !== this.raised && this.api.setNametagOffset(this.wearer, this.raised)
      }
      dispose() {
        this.freeModel(), this.trail.stop(), this.raiseNametag(0)
      }
      trailOf(EE, mE) {
        return this.trailAllowed && EE.trail ? tE(EE.trail, mE) : null
      }
      raiseNametag(EE) {
        EE !== this.raised && (this.raised = EE, this.api.setNametagOffset(this.wearer, EE))
      }
      freeModel() {
        var EE;
        null === (EE = this.model) || void 0 === EE || EE.dispose(), this.model = null, this.madeFrom = null, this.perchedWith = null, this.shown = !1, this.motion.reset()
      }
      setPerch() {
        var EE;
        const mE = this.perchedWith;
        var XE;
        if (!mE) return void(null === (XE = this.model) || void 0 === XE || XE.setPerch(null));
        const [uE, OE, pE] = mE.perchOffset;
        null === (EE = this.model) || void 0 === EE || EE.setPerch({
          wO: this.wearer,
          offset: [uE, OE + this.rise, pE],
          yaw: mE.yawOffset
        })
      }
      setShown(EE) {
        this.model && EE !== this.shown && (this.shown = EE, this.model.setVisible(EE))
      }
    }
    const aE = new WeakMap;

    function tE(EE, mE) {
      if (mE >= 1) return EE;
      let XE = aE.get(EE);
      XE || (XE = new Map, aE.set(EE, XE));
      let uE = XE.get(mE);
      return uE || (uE = {
        particles: (0, ZE.d)(EE.particles, mE),
        offset: EE.offset
      }, XE.set(mE, uE)), uE
    }
    class Em {
      constructor(EE, mE) {
        this.api = EE, this.opts = mE, this.particles = null, this.madeFrom = null, this.half = [0, 0, 0], this.emitting = !1, this.centre = [0, 0, 0]
      }
      update(EE, mE, XE) {
        let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== mE;
        if (EE !== this.madeFrom && this.stop(), !EE) return;
        const OE = uE && null !== mE;
        if (mE) {
          const {
            centre: uE
          } = this;
          if (rE(uE, mE, EE.offset, Math.sin(XE), Math.cos(XE)), this.particles) this.particles.moveTo(uE, this.half);
          else if (OE) {
            const mE = (0, ZE.c)(EE);
            this.half = mE.half, this.particles = this.api.createParticles({
              ...mE.opts,
              isLocal: this.opts.local
            }, {
              pos: uE,
              half: mE.half
            }), this.madeFrom = EE, this.emitting = !0
          }
        }
        this.particles && OE !== this.emitting && (this.emitting = OE, this.particles.setEmitRate(OE ? EE.particles.emitRate : 0))
      }
      stop() {
        var EE;
        null === (EE = this.particles) || void 0 === EE || EE.stop(), this.particles = null, this.madeFrom = null
      }
    }
    class mm {
      constructor(EE, mE) {
        this.name = mE, this.particles = void 0, this.particles = new Em(EE, {
          local: !0
        })
      }
      update(EE) {
        const mE = (0, NE.g)(this.name),
          XE = null !== mE && EE.auraShown;
        this.particles.update(mE && tE(mE, EE.opacity), EE.placed ? EE.feet : null, EE.heading, XE)
      }
      stop() {
        this.particles.stop()
      }
    }
    const Xm = .25,
      um = 48,
      Om = 4,
      pm = 24,
      lm = 12,
      Um = 12,
      Dm = .6,
      qm = 1 / WE.f.playerEyeToHeightRatio;

    function Cm(EE, mE, XE) {
      const uE = EE.filter((EE => EE[mE] <= um));
      return uE.sort(((EE, XE) => EE[mE] - XE[mE])), new Set(uE.slice(0, XE).map((EE => EE.id)))
    }

    function Im() {
      let EE;
      const mE = new Map;
      let XE = 0,
        uE = 0;
      const OE = [0, 0, 0],
        pE = (0, xE.c)();
      let lE = !1,
        UE = 0;
      const DE = {
        feet: OE,
        placed: !1,
        heading: 0,
        headTopY: 0,
        petShown: !1,
        auraShown: !1,
        opacity: 1,
        onDrawnHead: !0,
        dt: 0,
        timeS: 0
      };

      function qE(EE) {
        var mE, XE;
        null === (mE = EE.pet) || void 0 === mE || mE.dispose(), null === (XE = EE.aura) || void 0 === XE || XE.stop()
      }

      function CE(mE, XE) {
        var uE, pE;
        const {
          id: lE
        } = mE, qE = EE.readDrawnPosition(lE, OE) ? EE.getDrawnHeading(lE) : null, CE = null === qE ? null : EE.getDrawnEyeHeight(lE);
        DE.placed = null !== qE && null !== CE, DE.petShown = !1, DE.auraShown = !1;
        let IE = !1;
        if (null !== qE && null !== CE) {
          const uE = XE.cameraPosition;
          DE.heading = qE, DE.headTopY = OE[1] + CE * qm;
          const pE = EE.isAlive(lE);
          if (IE = pE && EE.isLocalPlayer(lE) && Math.hypot(uE[0] - OE[0], uE[1] - OE[1] - CE, uE[2] - OE[2]) < Dm, DE.onDrawnHead = !IE, IE) DE.heading = XE.cameraHeading, DE.petShown = null !== mE.pet && EE.showOwnInFirstPerson(mE.pet.name), DE.auraShown = null !== mE.aura && EE.showOwnInFirstPerson(mE.aura.name);
          else {
            const XE = pE && EE.isEntityDrawn(lE);
            DE.petShown = XE, DE.auraShown = XE, XE && (mE.opacity = EE.getServerOpacity(lE))
          }
        }
        DE.opacity = IE ? 1 : mE.opacity, null === (uE = mE.pet) || void 0 === uE || uE.update(DE), null === (pE = mE.aura) || void 0 === pE || pE.update(DE), UE += (mE.pet && DE.petShown ? 1 : 0) + (mE.aura && DE.auraShown ? 1 : 0)
      }
      return {
        onCreate(mE) {
          EE = mE
        },
        onAfterRender(IE, cE) {
          const LE = IE / 1e3;
          uE += LE, XE -= LE, XE <= 0 && (XE = Xm, function(XE) {
            const uE = [];
            (0, xE.b)(pE);
            for (const lE of EE.getPlayerIds()) {
              const UE = EE.getPlayerCosmetics(lE);
              if (!UE || !EE.readDrawnPosition(lE, OE)) continue;
              const DE = (0, NE.d)(UE, "pet"),
                qE = (0, NE.d)(UE, "aura"),
                CE = Math.hypot(OE[0] - XE[0], OE[1] - XE[1], OE[2] - XE[2]);
              if (CE <= um && EE.isAlive(lE) && (EE.isLocalPlayer(lE) || EE.isEntityDrawn(lE)) && (0, xE.k)(pE, UE, null !== qE, null !== DE), null === DE && null === qE) continue;
              const IE = mE.get(lE);
              uE.push({
                id: lE,
                pet: DE,
                aura: qE,
                rise: null === DE ? 0 : YE(UE, (mE => EE.isArmourPartWorn(lE, mE))),
                petDist: null === DE ? 1 / 0 : CE - (null !== IE && void 0 !== IE && IE.pet ? Om : 0),
                auraDist: null === qE ? 1 / 0 : CE - (null !== IE && void 0 !== IE && IE.aura ? Om : 0)
              })
            }
            const UE = Cm(uE, "petDist", pm),
              DE = EE.particlesEnabled(),
              CE = DE ? Cm(uE, "auraDist", lm) : new Set,
              IE = DE ? Cm(uE.filter((EE => {
                var mE;
                return null !== EE.pet && UE.has(EE.id) && void 0 !== (null === (mE = (0, NE.k)(EE.pet)) || void 0 === mE ? void 0 : mE.trail)
              })), "petDist", Um) : new Set,
              cE = new Set;
            for (const {
                id: OE,
                pet: pE,
                aura: lE,
                rise: qE
              }
              of uE) {
              var LE, ME, eE, AE, PE;
              const XE = null !== (LE = mE.get(OE)) && void 0 !== LE ? LE : {
                  id: OE,
                  pet: null,
                  aura: null,
                  opacity: 1
                },
                uE = UE.has(OE) ? pE : null,
                DE = CE.has(OE) ? lE : null;
              var oE, JE, TE;
              (null === (ME = XE.pet) || void 0 === ME ? void 0 : ME.name) !== uE ? (null === (oE = XE.pet) || void 0 === oE || oE.dispose(), XE.pet = null === uE ? null : new dE(EE, OE, uE)) : null === (JE = XE.pet) || void 0 === JE || JE.refreshNametag(), null === (eE = XE.pet) || void 0 === eE || eE.wearOver(qE), null === (AE = XE.pet) || void 0 === AE || AE.allowTrail(IE.has(OE)), (null === (PE = XE.aura) || void 0 === PE ? void 0 : PE.name) !== DE && (null === (TE = XE.aura) || void 0 === TE || TE.stop(), XE.aura = null === DE ? null : new mm(EE, DE)), (XE.pet || XE.aura) && (mE.set(OE, XE), cE.add(OE))
            }
            for (const [EE, OE] of mE) cE.has(EE) || (qE(OE), mE.delete(EE));
            lE = !0
          }(cE.cameraPosition)), DE.dt = LE, DE.timeS = uE, UE = 0;
          for (const EE of mE.values()) CE(EE, cE);
          lE && (lE = !1, (0, xE.f)(pE, UE))
        },
        onClose() {
          for (const EE of mE.values()) qE(EE);
          mE.clear()
        }
      }
    }
    var cm = XE(12558),
      Lm = XE(9704),
      Mm = XE(9797),
      em = XE(1021),
      Am = XE(2614),
      Pm = XE(25),
      om = XE(2656),
      Jm = XE(1912),
      Tm = XE(41928),
      ym = XE(2605),
      bm = XE(1778),
      Hm = XE(33),
      hm = XE(51);
    const jm = 10,
      zm = "glassJoinCount",
      Qm = "glassCrouchTipSeen",
      Sm = 5e3,
      im = 2e3,
      sm = 3,
      Rm = 3e5;
    let Bm = !1,
      fm = null,
      Km = !1,
      gm = 0;

    function Wm() {
      return Bm || !0 !== hm.f.getItem(Qm) || (Bm = !0), Bm
    }

    function xm() {
      Bm = !0, hm.f.setItem(Qm, !0)
    }

    function Nm(EE) {
      Wm() || ("separate" !== EE ? (fm ??= Number(hm.f.getItem(zm)) || 0, fm < jm && (fm++, hm.f.setItem(zm, fm)), fm < jm || Km || !1 === om.d.values.canCrouch || Fm() || (Km = !0, (0, bm.m)(em.n, {
        maxAgeMs: Rm
      }).then((EE => {
        !0 !== EE || Wm() || Fm() ? Km = !1 : function() {
          if (function() {
              if (Pm.e.get("isTouchScreen")) return Hm.n.DI("showBottomMessage", {
                message: [{
                  translationKey: "glassTip:crouchTouch"
                }],
                timeoutLength: Sm,
                type: "Warning",
                raised: !0
              }), (0, Tm.c)(Sm), !0;
              const EE = function() {
                var EE;
                if ((0, Jm.k)()) return "";
                const mE = null === (EE = ym.v.crouch) || void 0 === EE ? void 0 : EE.find((EE => !(0, Am.d)(EE) && "ControlLeft" !== EE && "ControlRight" !== EE));
                return (0, ym.l)(null !== mE && void 0 !== mE ? mE : (0, ym.n)("crouch"))
              }();
              return Hm.n.DI("showBottomMessage", {
                message: [EE ? {
                  translationKey: "glassTip:crouchKey",
                  params: {
                    key: EE
                  }
                } : {
                  translationKey: "glassTip:crouch"
                }],
                timeoutLength: Sm,
                type: "Warning"
              }), !1
            }()) {
            const EE = (0, Hm.q)("showBottomMessage", (() => {
                clearTimeout(mE), EE(), (0, Tm.c)(0)
              })),
              mE = setTimeout(EE, Sm)
          }
          const EE = (0, Hm.q)("showBottomMessage", (() => {
              clearTimeout(mE), EE(), gm++, gm >= sm && xm(), Km = !1
            })),
            mE = setTimeout((() => {
              EE(), Fm() || xm(), Km = !1
            }), im)
        }()
      })))) : xm())
    }

    function Fm() {
      return Pm.e.get("isUiHiddenByCamera") || Pm.e.get("isUiHiddenByPostMatch")
    }
    const wm = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function Gm(EE) {
      let mE;
      return {
        onCreate(EE) {
          mE = EE
        },
        onPlayerChangeBlock(XE, uE, OE, pE, lE, UE) {
          var DE, qE;
          if (XE !== EE) return;
          const CE = null === (DE = Lm.f[UE]) || void 0 === DE || null === (qE = DE.meta) || void 0 === qE ? void 0 : qE.rootName;
          if (void 0 === CE || !(0, Mm.i)(CE, Lm.f)) return;
          if (UE === (0, Mm.m)(CE)) return void Nm("separate");
          const IE = (0, Lm.j)(UE);
          wm.some((EE => {
            let [XE, lE, UE] = EE;
            return mE.getBlockId(uE + XE, OE + lE, pE + UE) === IE
          })) && Nm("joined")
        }
      }
    }
    const nm = "skyblockLoot",
      Vm = "autoPickupClick";
    var Ym = XE(2280);

    function km(EE, mE) {
      return [{
        timeFraction: 0,
        minColor: [255 * EE[0], 255 * EE[1], 255 * EE[2], 1],
        maxColor: [255 * mE[0], 255 * mE[1], 255 * mE[2], 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }]
    }
    const rm = [0, 0, 0],
      Zm = {
        texture: "glint",
        mipmaps: !1,
        capacity: 24,
        minLifeTime: .18,
        maxLifeTime: .35,
        minSize: .07,
        maxSize: .14,
        minEmitPower: 0,
        maxEmitPower: 0,
        emitRate: 12,
        dir1: rm,
        dir2: rm,
        blendMode: pE.c.OneOne
      },
      dm = {
        ...Zm,
        colorGradients: km([1, .88, .38], [1, .65, .15])
      },
      am = {
        ...Zm,
        colorGradients: km([.55, .95, 1], [.9, 1, 1])
      },
      tm = [.5, .5, .5],
      EX = {
        texture: "glint",
        mipmaps: !1,
        capacity: 24,
        minLifeTime: .2,
        maxLifeTime: .4,
        minSize: .12,
        maxSize: .22,
        minEmitPower: .5,
        maxEmitPower: 1.5,
        emitRate: 0,
        colorGradients: km([1, .12, .12], [1, .35, .2]),
        blendMode: pE.c.OneOne
      };
    class mX {
      constructor() {
        this.drops = new Map
      }
      RI(EE, mE) {
        if ("overflowFlash" === mE.kind) {
          const [XE, uE, OE] = mE.position, pE = EE.createParticles(EX, {
            pos: [XE, uE, OE],
            half: tm
          });
          return pE.emit(18), void pE.stop()
        }
        this.drops.has(mE.itemId) || this.drops.set(mE.itemId, {
          owner: mE.owner,
          cosmetic: mE.cosmetic,
          pickupDelayCleared: !1,
          seen: !1,
          markedAt: performance.now(),
          lastMovingAt: 0,
          lastPosition: [0, 0, 0],
          particles: null
        })
      }
      KI(EE) {
        if (0 === this.drops.size) return;
        const mE = performance.now(),
          XE = EE.getCameraPosition();
        let uE = 0;
        for (const pE of this.drops.values()) null !== pE.particles && uE++;
        for (const [pE, lE] of this.drops) {
          const UE = EE.getPositionView(pE);
          if (null === UE) {
            var OE;
            if (lE.seen || mE - lE.markedAt > 5e3) null !== lE.particles && uE--, null === (OE = lE.particles) || void 0 === OE || OE.stop(), this.drops.delete(pE);
            continue
          }
          lE.cosmetic || !EE.isLocalPlayer(lE.owner) || lE.pickupDelayCleared || (EE.clearPickupDelay(pE), lE.pickupDelayCleared = !0);
          const DE = lE.lastPosition,
            qE = lE.seen && (UE[0] - DE[0]) ** 2 + (UE[1] - DE[1]) ** 2 + (UE[2] - DE[2]) ** 2 > 4e-4,
            CE = (UE[0] - XE[0]) ** 2 + (UE[1] - XE[1]) ** 2 + (UE[2] - XE[2]) ** 2 < 2025;
          lE.seen = !0, DE[0] = UE[0], DE[1] = UE[1], DE[2] = UE[2], qE && (lE.lastMovingAt = mE), null !== lE.particles && (!CE || mE - lE.lastMovingAt > 500) && (lE.particles.stop(), lE.particles = null, uE--), qE && CE && null === lE.particles && uE < 32 && (lE.particles = EE.createParticles(lE.cosmetic ? am : dm, {
            pos: UE
          }), uE++), null !== lE.particles && (lE.particles.moveTo(UE), lE.particles.setEmitRate(qE ? 12 : 0)), !qE && null === lE.particles && mE - Math.max(lE.lastMovingAt, lE.markedAt) > 2e3 && this.drops.delete(pE)
        }
      }
      dispose() {
        for (const mE of this.drops.values()) {
          var EE;
          null === (EE = mE.particles) || void 0 === EE || EE.stop()
        }
        this.drops.clear()
      }
    }
    const XX = new Set;

    function uX() {
      let EE;
      const mE = new mX;
      return {
        onCreate(mE) {
          EE = mE
        },
        onReceivedMessageFromServer(XE, uE) {
          if (XE === nm) mE.RI(EE, uE);
          else if (XE === Vm) {
            const EE = uE,
              mE = `${EE.id}|${EE.value}`;
            XX.has(mE) || (XX.add(mE), (0, Ym.g)({
              id: EE.id,
              value: EE.value
            }))
          }
        },
        KI() {
          mE.KI(EE)
        },
        onClose() {
          mE.dispose()
        }
      }
    }
    var OX = XE(64401),
      pX = XE(42179);
    const lX = "worldBuilderSelection";
    var UX = XE(64415),
      DX = XE(64422);
    const qX = .06,
      CX = .02,
      IX = {
        rgb: [1, 1, 1],
        alpha: .8,
        onTop: !0
      },
      cX = {
        rgb: [1, 1, 1],
        alpha: .06
      },
      LX = (UX.i + CX) / UX.i,
      MX = (0, UX.b)().map((EE => {
        let [mE, XE, uE, OE, pE, lE] = EE;
        return [mE * LX, XE * LX, uE * LX, OE * LX, pE * LX, lE * LX]
      })),
      eX = [{
        rgb: [1, .45, .35],
        alpha: UX.k
      }, {
        rgb: [.35, .65, 1],
        alpha: UX.k
      }];

    function AX() {
      let EE, mE = [];
      const XE = [null, null];

      function OE(mE, uE) {
        const OE = XE[mE];
        null !== OE ? EE.setGameMesh(OE, uE ? {
          anchor: uE,
          visible: !0
        } : {
          visible: !1
        }) : uE && (XE[mE] = (0, DX.p)(EE, MX, eX[mE], uE))
      }
      return {
        onCreate(mE) {
          EE = mE
        },
        onReceivedMessageFromServer(XE, pE) {
          XE === lX && function(XE) {
            let [pE, lE] = XE;
            for (const uE of mE) EE.disposeGameMesh(uE);
            if (mE = [], pE && lE) {
              const {
                low: XE,
                high: OE
              } = (0, uE.Eb)(pE, lE), UE = [OE[0] + 1, OE[1] + 1, OE[2] + 1], DE = [(XE[0] + UE[0]) / 2, (XE[1] + UE[1]) / 2, (XE[2] + UE[2]) / 2], qE = [UE[0] - XE[0] + 2 * CX, UE[1] - XE[1] + 2 * CX, UE[2] - XE[2] + 2 * CX];
              mE = [(0, DX.l)(EE, [
                [DE, qE]
              ], cX), (0, DX.l)(EE, (0, DX.s)(XE, UE, qX), IX)]
            }
            OE(0, pE), OE(1, (0, pX.f)(pE, lE) ? null : lE)
          }(pE)
        }
      }
    }

    function PX(EE, mE, XE, uE) {
      return {
        cosmeticCompanions: Im(),
        dialogue: TE(uE.localPlayerId),
        fishing: PE(uE.localPlayerId),
        furnaceSmoke: gE(),
        glassCrouchTip: Gm(uE.localPlayerId),
        ironChest: OE(),
        lavaParticles: (0, OX.e)(uE.localPlayerId),
        localBlockBroken: (0, cm.b)(),
        magnetLoot: uX(),
        worldBuilderSelection: AX()
      }
    }

    function oX(EE, mE) {
      for (const OE of [EE, ...null !== mE && void 0 !== mE ? mE : []]) try {
        var XE;
        null === OE || void 0 === OE || null === (XE = OE.onClose) || void 0 === XE || XE.call(OE)
      } catch (uE) {
        console.error("Error in client onClose callback", uE)
      }
    }
  },
  64422: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => DE,
      d: () => lE,
      h: () => UE,
      i: () => qE,
      l: () => IE,
      p: () => cE,
      s: () => CE
    });
    const uE = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      OE = [0, 1, 2, 0, 2, 3],
      pE = [4, 5];

    function lE(EE, mE, XE, uE, OE) {
      for (let lE = 0; lE < 6; lE++) pE.includes(lE) === OE && LE(EE, mE, XE, uE, lE)
    }

    function UE(EE, mE, XE, uE) {
      for (let OE = 0; OE < 6; OE++) LE(EE, mE, XE, uE, OE)
    }

    function DE(EE, mE, XE, uE, OE) {
      for (let pE = 0; pE < 3; pE++) {
        const [lE, DE] = [(pE + 1) % 3, (pE + 2) % 3];
        for (const qE of [-1, 1])
          for (const CE of [-1, 1]) {
            const IE = [XE[0], XE[1], XE[2]];
            IE[lE] += qE * uE[lE] / 2, IE[DE] += CE * uE[DE] / 2;
            const cE = [OE, OE, OE];
            cE[pE] = uE[pE] + OE, UE(EE, mE, IE, cE)
          }
      }
    }

    function qE(EE, mE, XE, pE, lE) {
      for (let UE = 0; UE < 6; UE++)
        for (const DE of [0, 1]) {
          const [qE, CE, IE] = [DE + 2, DE + 1, (DE + 3) % 4], cE = EE.length / 3;
          for (const [mE, OE] of [
              [DE, CE],
              [qE, CE],
              [qE, IE],
              [DE, IE]
            ])
            for (let DE = 0; DE < 3; DE++) {
              const qE = uE[3 * (4 * UE + mE) + DE],
                CE = uE[3 * (4 * UE + OE) + DE];
              EE.push((qE + (CE - qE) * lE) * pE / 2 + XE[DE])
            }
          for (const EE of OE) mE.push(cE + EE)
        }
    }

    function CE(EE, mE, XE) {
      const uE = [mE[0] - EE[0], mE[1] - EE[1], mE[2] - EE[2]],
        OE = [(EE[0] + mE[0]) / 2, (EE[1] + mE[1]) / 2, (EE[2] + mE[2]) / 2],
        pE = [];
      for (let lE = 0; lE < 3; lE++) {
        const UE = (lE + 1) % 3,
          DE = (lE + 2) % 3;
        for (const qE of [EE[UE], mE[UE]])
          for (const CE of [EE[DE], mE[DE]]) {
            const EE = [0, 0, 0],
              mE = [XE, XE, XE];
            EE[lE] = OE[lE], mE[lE] = uE[lE] + XE, EE[UE] = qE, EE[DE] = CE, pE.push([EE, mE])
          }
      }
      return pE
    }

    function IE(EE, mE, XE) {
      const uE = mE[0][0],
        OE = [],
        pE = [];
      for (const [lE, DE] of mE) UE(OE, pE, [lE[0] - uE[0], lE[1] - uE[1], lE[2] - uE[2]], DE);
      return EE.createGameMesh({
        positions: OE,
        indices: pE
      }, XE, uE)
    }

    function cE(EE, mE, XE, uE) {
      const OE = [],
        pE = [];
      for (const [lE, DE, qE, CE, IE, cE] of mE) UE(OE, pE, [CE + .5, IE + .5, cE + .5], [lE, DE, qE]);
      return EE.createGameMesh({
        positions: OE,
        indices: pE
      }, XE, uE)
    }

    function LE(EE, mE, XE, pE, lE) {
      let [UE, DE, qE] = XE, [CE, IE, cE] = pE;
      const LE = EE.length / 3;
      for (let OE = 4 * lE; OE < 4 * lE + 4; OE++) EE.push(uE[3 * OE] * CE / 2 + UE, uE[3 * OE + 1] * IE / 2 + DE, uE[3 * OE + 2] * cE / 2 + qE);
      for (const uE of OE) mE.push(LE + uE)
    }
  },
  12558: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => pE,
      d: () => OE
    });
    var uE = XE(33);
    const OE = "localBlockBroken";

    function pE() {
      return {
        onPlayerChangeBlock(EE, mE, XE, pE, lE, UE) {
          "Air" === UE && uE.n.DI(OE)
        }
      }
    }
  },
  42179: (EE, mE, XE) => {
    function uE(EE, mE) {
      return null === EE || null === mE ? EE === mE : EE[0] === mE[0] && EE[1] === mE[1] && EE[2] === mE[2]
    }

    function OE(EE) {
      return [EE[0] + .5, EE[1] + .5, EE[2] + .5]
    }
    XE.d(mE, {
      d: () => OE,
      f: () => uE
    })
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);