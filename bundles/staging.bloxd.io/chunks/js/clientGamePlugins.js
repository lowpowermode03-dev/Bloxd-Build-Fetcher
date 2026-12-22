export const id = 36;
export const ids = [36];
export const modules = {
  42374: (II, LI, eI) => {
    eI.d(LI, {
      e: () => SI,
      i: () => fI
    });
    var AI = eI(73),
      XI = eI(29),
      aI = eI(1840);
    const KI = "crouchKeyHint";

    function SI(II) {
      XI.i.zy(KI, II)
    }

    function fI() {
      const [II, LI] = (0, AI.useState)(!1), eI = (0, AI.useRef)(null);
      return (0, aI.i)("crouchKeyHint", (II => {
        null !== eI.current && clearTimeout(eI.current), LI(II > 0), eI.current = II > 0 ? setTimeout((() => {
          LI(!1)
        }), II) : null
      })), (0, AI.useEffect)((() => () => {
        null !== eI.current && clearTimeout(eI.current)
      }), []), II
    }
  },
  65367: (II, LI, eI) => {
    eI.d(LI, {
      c: () => GI,
      f: () => AI,
      g: () => SI,
      i: () => XI,
      l: () => KI
    });
    const AI = 1.001,
      XI = .501,
      aI = .025,
      KI = .75;
    const SI = .08,
      fI = 4;

    function GI() {
      const II = XI,
        LI = aI,
        eI = II - LI / 2,
        AI = (2 * II - 2 * LI) / (2 * fI - 1),
        KI = [];
      for (const XI of [-eI, eI])
        for (const aI of [-eI, eI])
          for (let eI = 0; eI < fI; eI++) {
            const SI = -II + LI + AI * (2 * eI + .5);
            KI.push([AI, LI, LI, SI, XI, aI]), KI.push([LI, AI, LI, XI, SI, aI]), KI.push([LI, LI, AI, XI, aI, SI])
          }
      for (const XI of [-eI, eI])
        for (const II of [-eI, eI])
          for (const AI of [-eI, eI]) KI.push([LI, LI, LI, XI, II, AI]);
      return KI
    }
  },
  54652: (II, LI, eI) => {
    eI.d(LI, {
      e: () => aI,
      h: () => KI
    });
    var AI = eI(3831);

    function XI(II) {
      return void 0 === II ? void 0 : [II[0], II[1], II[2]]
    }

    function aI(II) {
      const LI = II.particles;
      return {
        opts: {
          texture: LI.texture,
          capacity: LI.capacity,
          minLifeTime: LI.minLifeTime,
          maxLifeTime: LI.maxLifeTime,
          minSize: LI.minSize,
          maxSize: LI.maxSize,
          minEmitPower: LI.minEmitPower,
          maxEmitPower: LI.maxEmitPower,
          emitRate: LI.emitRate,
          gravity: XI(LI.gravity),
          dir1: XI(LI.dir1),
          dir2: XI(LI.dir2),
          colorGradients: LI.colorGradients,
          blendMode: LI.blendMode
        },
        half: [LI.width / 2, LI.height / 2, LI.depth / 2]
      }
    }

    function KI(II, LI) {
      const eI = eI => {
        switch (II.blendMode) {
          case AI.d.OneOne:
            return [eI[0] * LI, eI[1] * LI, eI[2] * LI, eI[3]];
          case AI.d.Multiply:
            return [255 - (255 - eI[0]) * LI, 255 - (255 - eI[1]) * LI, 255 - (255 - eI[2]) * LI, eI[3]];
          default:
            return [eI[0], eI[1], eI[2], eI[3] * LI]
        }
      };
      return {
        ...II,
        colorGradients: II.colorGradients.map((II => ({
          ...II,
          minColor: eI(II.minColor),
          ...II.maxColor && {
            maxColor: eI(II.maxColor)
          }
        })))
      }
    }
  },
  7732: (II, LI, eI) => {
    eI.d(LI, {
      d: () => uI,
      h: () => yI
    });
    var AI = eI(7735),
      XI = eI(26);
    const aI = .25,
      KI = .85,
      SI = .02,
      fI = .01;

    function GI(II, LI, eI, AI, XI, aI, SI) {
      const {
        waveform: fI,
        pitchHz: GI,
        attackMs: uI,
        releaseMs: yI,
        lowpassHz: TI
      } = eI, HI = XI + AI.durationMs / 1e3, vI = GI * 2 ** (AI.semitones / 12), cI = II.createOscillator();
      cI.type = fI, cI.frequency.setValueAtTime(vI, XI), cI.frequency.exponentialRampToValueAtTime(vI * 2 ** (AI.glideSemitones / 12), HI);
      const JI = XI + Math.min(uI, AI.durationMs) / 1e3,
        BI = II.createGain();
      BI.gain.setValueAtTime(0, XI), BI.gain.linearRampToValueAtTime(aI, JI), BI.gain.linearRampToValueAtTime(aI * KI, Math.max(JI, HI - yI / 1e3)), BI.gain.linearRampToValueAtTime(0, HI);
      const hI = [cI];
      if (null !== TI) {
        const LI = II.createBiquadFilter();
        LI.type = "lowpass", LI.frequency.value = TI, hI.push(LI)
      }
      hI.push(BI, LI);
      for (let KI = 1; KI < hI.length; KI++) hI[KI - 1].connect(hI[KI]);
      return cI.onended = () => {
        for (const II of hI.slice(0, -1)) II.disconnect();
        SI()
      }, cI.start(XI), cI.stop(HI), cI
    }

    function uI(II, LI, eI, AI, XI, KI) {
      if (0 === AI.length) return KI(), () => {};
      const uI = aI * eI.volume * XI,
        yI = II.createGain();
      yI.connect(LI);
      const TI = II.currentTime + SI,
        HI = new Set;
      for (const aI of AI) {
        const LI = GI(II, yI, eI, aI, TI + aI.atMs / 1e3, uI * aI.level, (() => {
          HI.delete(LI), 0 === HI.size && (yI.disconnect(), KI())
        }));
        HI.add(LI)
      }
      return () => {
        const LI = II.currentTime;
        yI.gain.setTargetAtTime(0, LI, fI);
        for (const II of HI) try {
          II.stop(LI + 5 * fI)
        } catch {}
      }
    }

    function yI(II, LI) {
      var eI;
      const aI = AI.Howler.ctx,
        KI = AI.Howler.masterGain;
      if (!aI || !KI || !XI.e.get("soundOnFromAd")) return () => {};
      const SI = AI.Howler;
      return null === (eI = SI._autoResume) || void 0 === eI || eI.call(SI), uI(aI, KI, II, LI, XI.e.get("soundVolume"), (() => {
        var II;
        null === (II = SI._autoSuspend) || void 0 === II || II.call(SI)
      }))
    }
  },
  65335: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      closeClientGame: () => Be,
      createDefaultClientPlugins: () => Je
    });
    var AI = eI(441);

    function XI() {
      let II;
      return {
        onCreate(LI) {
          II = LI
        },
        altVetoBlocks: ["Iron Chest"],
        onPlayerAttemptAltAction(LI, eI, XI, aI, KI, SI) {
          var fI, GI;
          if ("Iron Chest" !== II.getMetaInfo(KI).rootName) return;
          if (!II.hasEffect(LI, "Thief")) return;
          const uI = II.getBlockData(eI, XI, aI);
          return II.getPlayerDbId(LI) !== (null === uI || void 0 === uI || null === (fI = uI.persisted) || void 0 === fI || null === (GI = fI.shared) || void 0 === GI ? void 0 : GI.ownerDbId) ? (II.sendMessage(LI, [{
            str: {
              translationKey: "ironChest:thievesCannotOpen"
            },
            style: {
              color: AI.x.redUiText
            }
          }]), "preventAction") : void 0
        }
      }
    }
    var aI = eI(3831),
      KI = eI(757);
    const SI = 8.4,
      fI = 1e-4,
      GI = .15,
      uI = .04,
      yI = [.12, .04, .12],
      TI = 26,
      HI = {
        texture: "fishingFishSilhouette",
        mipmaps: !1,
        capacity: 1,
        minLifeTime: fI,
        maxLifeTime: fI,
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
        blendMode: aI.d.Standard
      },
      vI = {
        texture: "bubble",
        mipmaps: !1,
        capacity: 96,
        minLifeTime: .3,
        maxLifeTime: .65,
        minSize: .08,
        maxSize: .19,
        minEmitPower: .2,
        maxEmitPower: .55,
        emitRate: TI,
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
        blendMode: aI.d.Standard
      },
      cI = [0, 0, 0],
      JI = [0, 0, 0];

    function BI(II) {
      const LI = new Map;
      let eI = null;

      function AI(II) {
        var LI, eI;
        null === (LI = II.bubbles) || void 0 === LI || LI.stop(), null === (eI = II.fish) || void 0 === eI || eI.stop()
      }

      function XI(eI) {
        if (!eI.readDrawnPosition(II, JI)) {
          for (const II of LI.values()) {
            var AI;
            null === (AI = II.bubbles) || void 0 === AI || AI.setEmitRate(0)
          }
          return
        }
        const XI = performance.now();
        for (const [II, KI] of LI) {
          var aI;
          if (null === (aI = KI.bubbles) || void 0 === aI || aI.setEmitRate(0), !eI.readDrawnPosition(II, cI)) continue;
          if (!((cI[0] - JI[0]) ** 2 + (cI[1] - JI[1]) ** 2 + (cI[2] - JI[2]) ** 2 < 900)) continue;
          const LI = Math.max(0, KI.biteAt - XI),
            AI = KI.approachDurationMs > 0 ? Math.min(1, 1 - LI / KI.approachDurationMs) : 1,
            fI = (KI.approachDurationMs - LI) / 1e3,
            BI = KI.phase + .25 * Math.sin(1.7 * fI + KI.phase),
            hI = Math.min(KI.approachDurationMs / 3e3 * 2.8, SI) * (1 - AI) * (1 + .15 * Math.sin(2.1 * fI + KI.phase)),
            pI = Math.min(1, 4 * (1 - AI)),
            zI = (.45 * Math.sin(4.1 * fI + KI.phase) + .18 * Math.sin(9.7 * fI + 2 * KI.phase)) * pI,
            dI = cI[0] + Math.cos(BI) * hI - Math.sin(BI) * zI,
            CI = Math.ceil(KI.surfaceY),
            wI = cI[2] + Math.sin(BI) * hI + Math.cos(BI) * zI,
            {
              fishAt: mI,
              bubblesAt: UI
            } = KI;
          mI[0] = UI[0] = dI, mI[1] = CI + GI, UI[1] = CI + uI, mI[2] = UI[2] = wI, KI.fish ??= eI.createParticles(HI, {
            pos: mI
          }), KI.fish.moveTo(mI), KI.fish.emit(1), KI.bubbles ??= eI.createParticles(vI, {
            pos: UI,
            half: yI
          }), KI.bubbles.moveTo(UI), KI.bubbles.setEmitRate(TI + 32 * (.5 + .5 * Math.sin(9 * fI + KI.phase)) ** 4 + 13 * AI)
        }
      }
      return {
        onCreate(II) {
          eI = II
        },
        onAfterRender() {
          eI && XI(eI)
        },
        onClose() {
          for (const II of LI.values()) AI(II);
          LI.clear(), eI = null
        },
        onReceivedMessageFromServer(II, eI) {
          if (II !== KI.y) return;
          const {
            hookId: XI,
            waiting: aI
          } = eI;
          if (aI) LI.has(XI) || LI.set(XI, {
            bubbles: null,
            fish: null,
            fishAt: [0, 0, 0],
            bubblesAt: [0, 0, 0],
            biteAt: performance.now() + aI.remainingMs,
            approachDurationMs: aI.durationMs,
            surfaceY: aI.surfaceY,
            phase: Math.random() * Math.PI * 2
          });
          else {
            const II = LI.get(XI);
            II && AI(II), LI.delete(XI)
          }
        }
      }
    }
    var hI = eI(7732),
      pI = eI(7726);

    function zI(II) {
      let LI, eI = null,
        AI = null;
      const XI = () => {
        var II;
        null === (II = AI) || void 0 === II || II(), AI = null
      };
      return {
        onCreate(AI) {
          LI = AI, eI = LI.getClientOption(II, "dialogue")
        },
        onAfterRender() {
          if (!LI) return;
          const aI = LI.getClientOption(II, "dialogue");
          if (aI === eI) return;
          if (eI = aI, XI(), !aI || !1 === aI.animateIn) return;
          const {
            plan: KI,
            synth: SI
          } = (0, pI.e)(aI);
          SI && (AI = (0, hI.h)(SI, KI.blips))
        },
        onClose: XI
      }
    }
    var dI = eI(9659),
      CI = eI(65343);
    const wI = [
        [-.3125, -.25],
        [.3125, -.25],
        [.3125, .25],
        [-.3125, .25]
      ],
      mI = [0, 1 / 3, 1, 1 / 3, 1, 0, 0, 0],
      UI = [0, 1, 2, 0, 2, 3];

    function sI(II, LI, eI) {
      var AI;
      let [XI, aI, KI] = LI;
      if (II.hasPackModel("Furnace")) return null;
      const SI = ((null !== (AI = II.getMetaInfo(eI).rot) && void 0 !== AI ? AI : 1) - 1) * Math.PI / 2,
        fI = Math.PI + SI,
        GI = Math.cos(fI),
        uI = Math.sin(fI),
        yI = [];
      for (const [vI, cI] of wI) yI.push(vI * GI, cI, -vI * uI);
      const TI = {
          positions: yI,
          indices: UI,
          uvs: mI
        },
        HI = [XI + .5 + .51 * Math.sin(SI), aI + .375, KI + .5 + .51 * Math.cos(SI)];
      return II.createGameMesh(TI, {
        kind: "furnaceFire"
      }, HI)
    }

    function WI(II) {
      return Math.floor(II / 200) % 3
    }

    function FI(II, LI, eI) {
      II.setGameMesh(LI, {
        uvOffset: [0, eI / 3]
      })
    }
    const lI = [.12, .025, .12],
      nI = dI.e,
      DI = [{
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
          blendMode: aI.d.Standard,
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
          blendMode: aI.d.Add,
          soft: !1
        },
        perSecond: 6
      }];

    function OI(II, LI) {
      var eI;
      const AI = II.getMetaInfo(LI);
      return "Furnace" === AI.rootName ? null !== (eI = AI.rot) && void 0 !== eI ? eI : 1 : null
    }
    class MI {
      constructor() {
        this.puffers = null, this.smokes = [], this.renderFrame = 0, this.shownFireFrame = -1, this.centre = [0, 0, 0]
      }
      start(II, LI) {
        const eI = II.getBlockId(LI[0], LI[1], LI[2]),
          AI = OI(II, eI);
        if (null === AI) return;
        const XI = performance.now();
        let aI = this.smokes.find((II => II.pos[0] === LI[0] && II.pos[1] === LI[1] && II.pos[2] === LI[2] && II.rot === AI));
        if (aI || (aI = {
            pos: [LI[0], LI[1], LI[2]],
            rot: AI,
            endMs: XI,
            lastBurstMs: -1 / 0,
            pending: new Array(DI.length).fill(0),
            fire: sI(II, LI, eI)
          }, this.smokes.push(aI), null !== aI.fire && (FI(II, aI.fire, WI(XI)), this.shownFireFrame = -1)), aI.endMs = XI + nI, this.smokes.length > 4) {
          const LI = this.smokes.reduce(((II, LI) => LI.endMs < II.endMs ? LI : II));
          NI(II, LI), this.smokes.splice(this.smokes.indexOf(LI), 1)
        }
        XI - aI.lastBurstMs >= 300 && (aI.lastBurstMs = XI, DI.forEach(((II, LI) => {
          aI.pending[LI] += II.style.count
        })))
      }
      onAfterRender(II, LI) {
        if (0 === this.smokes.length) return;
        this.renderFrame++;
        const eI = performance.now();
        this.smokes = this.smokes.filter((LI => {
          const [AI, XI, aI] = LI.pos, KI = eI < LI.endMs && OI(II, II.getBlockId(AI, XI, aI)) === LI.rot;
          return KI || NI(II, LI), KI
        }));
        const AI = WI(eI);
        if (AI !== this.shownFireFrame) {
          this.shownFireFrame = AI;
          for (const LI of this.smokes) null !== LI.fire && FI(II, LI.fire, AI)
        }
        if (!II.particlesEnabled()) {
          for (const II of this.smokes) II.pending.fill(0);
          return
        }
        const XI = Math.min(LI, 250) / 1e3;
        for (const aI of this.smokes) {
          const [LI, AI, KI] = aI.pos;
          if (0 !== II.getBlockId(LI, AI + 1, KI)) {
            aI.pending.fill(0);
            continue
          }
          const SI = (aI.endMs - eI) / nI,
            fI = this.centre;
          fI[0] = LI + .5, fI[1] = AI + 1.275, fI[2] = KI + .5, DI.forEach(((LI, eI) => {
            aI.pending[eI] += LI.perSecond * SI * XI;
            const AI = Math.floor(aI.pending[eI]);
            AI > 0 && this.emit(II, eI, fI, AI) && (aI.pending[eI] -= AI)
          }))
        }
      }
      dispose(II) {
        for (const eI of this.smokes) NI(II, eI);
        this.smokes = [];
        for (const eI of null !== (LI = this.puffers) && void 0 !== LI ? LI : []) {
          var LI;
          eI.dispose()
        }
        this.puffers = null
      }
      emit(II, LI, eI, AI) {
        return this.puffers ??= DI.map((II => {
          let {
            style: LI,
            perSecond: eI
          } = II;
          const AI = (LI.count / .3 + eI) * LI.life[1];
          return new CI.e(LI, Math.ceil(4 * AI), lI)
        })), this.puffers[LI].emit(II, eI, this.renderFrame, AI)
      }
    }

    function NI(II, LI) {
      null !== LI.fire && (II.disposeGameMesh(LI.fire), LI.fire = null)
    }

    function ZI() {
      let II;
      const LI = new MI;
      return {
        onCreate(LI) {
          II = LI
        },
        onReceivedMessageFromServer(eI, AI) {
          eI === KI.C && LI.start(II, AI)
        },
        onAfterRender(eI) {
          LI.onAfterRender(II, eI)
        },
        onClose() {
          LI.dispose(II)
        }
      }
    }
    var jI = eI(896),
      QI = eI(54266),
      iI = eI(39243),
      VI = eI(162),
      EI = eI(3200),
      xI = eI(4403);
    const YI = {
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
      rI = ["hat", "head"];
    class RI {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        this.random = II, this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          moving: !1,
          clip: void 0
        }, this.mF = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
      }
      step(II) {
        var LI;
        const {
          feet: eI,
          heading: AI,
          tuning: XI
        } = II, aI = Math.min(Math.max(II.dt, 0), .1), {
          pose: KI,
          mF: SI,
          target: fI
        } = this;
        if (this.started && aI > 0) {
          const II = Math.hypot(eI[0] - this.lastFeet[0], eI[1] - this.lastFeet[1], eI[2] - this.lastFeet[2]);
          this.speed += (II / aI - this.speed) * Math.min(aI / .15, 1)
        }
        this.lastFeet[0] = eI[0], this.lastFeet[1] = eI[1], this.lastFeet[2] = eI[2];
        const GI = this.speed > .3;
        this.stillS = GI ? 0 : this.stillS + aI;
        const uI = this.stillS >= .6 && !this.tricking(XI) ? "perched" : "flying";
        "flying" === uI && "perched" === KI.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += aI, this.stepTrick(XI, "flying" === uI && GI && this.sinceTakeOffS >= .4, aI), KI.mode = uI, KI.moving = GI;
        const yI = Math.sin(AI),
          TI = Math.cos(AI);
        "perched" === uI ? (gI(fI, eI, XI.perchOffset, yI, TI), fI[1] += II.headTopY - eI[1]) : (gI(fI, eI, XI.followOffset, yI, TI), fI[1] += function(II, LI) {
          return II.bobAmplitude * Math.sin(2 * Math.PI * II.bobHz * LI)
        }(XI, II.timeS));
        const {
          pos: HI
        } = KI, vI = Math.hypot(fI[0] - HI[0], fI[1] - HI[1], fI[2] - HI[2]);
        if (!this.started || vI > 8 || "perched" === uI && (this.perchLocked || vI < .05)) this.perchLocked = this.started && "perched" === uI, HI[0] = fI[0], HI[1] = fI[1], HI[2] = fI[2], SI[0] = SI[1] = SI[2] = 0;
        else {
          const II = XI.followStiffness;
          for (let LI = 0; LI < 3; LI++) SI[LI] += (II * II * (fI[LI] - HI[LI]) - 2 * II * SI[LI]) * aI, HI[LI] += SI[LI] * aI
        }
        const cI = AI + XI.yawOffset;
        var JI;
        return this.started ? KI.yaw += ((JI = cI - KI.yaw) - 2 * Math.PI * Math.round(JI / (2 * Math.PI))) * Math.min(8 * aI, 1) : KI.yaw = cI, this.started = !0, KI.seated = "perched" === uI && this.perchLocked, KI.clip = null === (LI = XI.clips) || void 0 === LI ? void 0 : LI[this.wa(uI, XI)], KI
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
      }
      tricking(II) {
        return void 0 !== II.trick && this.trickS < II.trick.lengthS
      }
      stepTrick(II, LI, eI) {
        var AI;
        this.trickS += eI;
        const {
          trick: XI
        } = II;
        XI && void 0 !== (null === (AI = II.clips) || void 0 === AI ? void 0 : AI.trick) && LI && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(XI)), this.untilTrickS -= eI, this.untilTrickS <= 0 && !this.tricking(II) && (this.trickS = 0, this.untilTrickS = this.trickGap(XI)))
      }
      trickGap(II) {
        let {
          minGapS: LI,
          maxGapS: eI
        } = II;
        return LI + (eI - LI) * this.random()
      }
      wa(II, LI) {
        return "perched" === II ? this.perchLocked ? "perch" : "land" : this.tricking(LI) ? "trick" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function qI(II, LI) {
      let eI = xI.d;
      for (const AI of rI) {
        const XI = II[AI];
        if (void 0 === XI) continue;
        const aI = (0, VI.b)(YI[AI], XI);
        void 0 !== aI && aI > eI && !tI((0, VI.b)(EI.b[AI], XI), LI) && (eI = aI)
      }
      return (eI - xI.d) / 64
    }

    function tI(II, LI) {
      var eI;
      const AI = null !== (eI = null === II || void 0 === II ? void 0 : II.attachments) && void 0 !== eI ? eI : [];
      return AI.length > 0 && AI.every((II => {
        var eI, AI;
        return null !== (eI = null === (AI = II.hideOnArmourPartsEquip) || void 0 === AI ? void 0 : AI.some(LI)) && void 0 !== eI && eI
      }))
    }

    function gI(II, LI, eI, AI, XI) {
      const [aI, KI, SI] = eI;
      II[0] = LI[0] + aI * XI + SI * AI, II[1] = LI[1] + KI, II[2] = LI[2] - aI * AI + SI * XI
    }
    var PI = eI(54652);
    class bI {
      constructor(II, LI, eI) {
        this.api = II, this.wearer = LI, this.name = eI, this.model = null, this.madeFrom = null, this.perchedWith = null, this.motion = new RI, this.trail = void 0, this.trailAllowed = !1, this.shown = !1, this.raised = 0, this.rise = 0, this.trail = new IL(II, {
          local: !1
        })
      }
      update(II) {
        var LI;
        const eI = (0, iI.h)(this.name);
        if (!eI) return void this.dispose();
        if (!this.madeFrom || this.madeFrom.model === eI.model && this.madeFrom.scale === eI.scale || this.freeModel(), !this.model && (this.model = this.api.createCosmeticModel(eI.model, eI.scale), this.madeFrom = eI, !this.model)) return this.trail.stop(), void this.raiseNametag(0);
        if (this.model.setOpacity(II.opacity), !II.petShown) return this.trail.update(this.trailOf(eI, II.opacity), null, 0), this.setShown(!1), this.raiseNametag(0), void this.motion.reset();
        const AI = this.motion.step({
          dt: II.dt,
          feet: II.feet,
          heading: II.heading,
          headTopY: II.headTopY + this.rise,
          tuning: eI,
          timeS: II.timeS
        });
        this.model.setPose(AI.pos, AI.yaw + Math.PI), this.model.setClip(null !== (LI = AI.clip) && void 0 !== LI ? LI : null);
        const XI = AI.seated && II.onDrawnHead ? eI : null;
        XI !== this.perchedWith && (this.perchedWith = XI, this.setPerch()), this.setShown(!0), this.raiseNametag(eI.nametagRaise + this.rise), this.trail.update(this.trailOf(eI, II.opacity), "flying" === AI.mode && AI.moving ? AI.pos : null, AI.yaw)
      }
      allowTrail(II) {
        this.trailAllowed = II
      }
      wearOver(II) {
        II !== this.rise && (this.rise = II, this.setPerch())
      }
      refreshNametag() {
        0 !== this.raised && this.api.setNametagOffset(this.wearer, this.raised)
      }
      dispose() {
        this.freeModel(), this.trail.stop(), this.raiseNametag(0)
      }
      trailOf(II, LI) {
        return this.trailAllowed && II.trail ? oI(II.trail, LI) : null
      }
      raiseNametag(II) {
        II !== this.raised && (this.raised = II, this.api.setNametagOffset(this.wearer, II))
      }
      freeModel() {
        var II;
        null === (II = this.model) || void 0 === II || II.dispose(), this.model = null, this.madeFrom = null, this.perchedWith = null, this.shown = !1, this.motion.reset()
      }
      setPerch() {
        var II;
        const LI = this.perchedWith;
        var eI;
        if (!LI) return void(null === (eI = this.model) || void 0 === eI || eI.setPerch(null));
        const [AI, XI, aI] = LI.perchOffset;
        null === (II = this.model) || void 0 === II || II.setPerch({
          pa: this.wearer,
          offset: [AI, XI + this.rise, aI],
          yaw: LI.yawOffset
        })
      }
      setShown(II) {
        this.model && II !== this.shown && (this.shown = II, this.model.setVisible(II))
      }
    }
    const kI = new WeakMap;

    function oI(II, LI) {
      if (LI >= 1) return II;
      let eI = kI.get(II);
      eI || (eI = new Map, kI.set(II, eI));
      let AI = eI.get(LI);
      return AI || (AI = {
        particles: (0, PI.h)(II.particles, LI),
        offset: II.offset
      }, eI.set(LI, AI)), AI
    }
    class IL {
      constructor(II, LI) {
        this.api = II, this.opts = LI, this.particles = null, this.madeFrom = null, this.half = [0, 0, 0], this.emitting = !1, this.centre = [0, 0, 0]
      }
      update(II, LI, eI) {
        let AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== LI;
        if (II !== this.madeFrom && this.stop(), !II) return;
        const XI = AI && null !== LI;
        if (LI) {
          const {
            centre: AI
          } = this;
          if (gI(AI, LI, II.offset, Math.sin(eI), Math.cos(eI)), this.particles) this.particles.moveTo(AI, this.half);
          else if (XI) {
            const LI = (0, PI.e)(II);
            this.half = LI.half, this.particles = this.api.createParticles({
              ...LI.opts,
              isLocal: this.opts.local
            }, {
              pos: AI,
              half: LI.half
            }), this.madeFrom = II, this.emitting = !0
          }
        }
        this.particles && XI !== this.emitting && (this.emitting = XI, this.particles.setEmitRate(XI ? II.particles.emitRate : 0))
      }
      stop() {
        var II;
        null === (II = this.particles) || void 0 === II || II.stop(), this.particles = null, this.madeFrom = null
      }
    }
    class LL {
      constructor(II, LI) {
        this.name = LI, this.particles = void 0, this.particles = new IL(II, {
          local: !0
        })
      }
      update(II) {
        const LI = (0, iI.f)(this.name),
          eI = null !== LI && II.auraShown;
        this.particles.update(LI && oI(LI, II.opacity), II.placed ? II.feet : null, II.heading, eI)
      }
      stop() {
        this.particles.stop()
      }
    }
    const eL = .25,
      AL = 48,
      XL = 4,
      aL = 24,
      KL = 12,
      SL = 12,
      fL = .6,
      GL = 1 / jI.i.playerEyeToHeightRatio;

    function uL(II, LI, eI) {
      const AI = II.filter((II => II[LI] <= AL));
      return AI.sort(((II, eI) => II[LI] - eI[LI])), new Set(AI.slice(0, eI).map((II => II.id)))
    }

    function yL() {
      let II;
      const LI = new Map;
      let eI = 0,
        AI = 0;
      const XI = [0, 0, 0],
        aI = (0, QI.d)();
      let KI = !1,
        SI = 0;
      const fI = {
        feet: XI,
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

      function GI(II) {
        var LI, eI;
        null === (LI = II.pet) || void 0 === LI || LI.dispose(), null === (eI = II.aura) || void 0 === eI || eI.stop()
      }

      function uI(LI, eI) {
        var AI, aI;
        const {
          id: KI
        } = LI, GI = II.readDrawnPosition(KI, XI) ? II.getDrawnHeading(KI) : null, uI = null === GI ? null : II.getDrawnEyeHeight(KI);
        fI.placed = null !== GI && null !== uI, fI.petShown = !1, fI.auraShown = !1;
        let yI = !1;
        if (null !== GI && null !== uI) {
          const AI = eI.cameraPosition;
          fI.heading = GI, fI.headTopY = XI[1] + uI * GL;
          const aI = II.isAlive(KI);
          if (yI = aI && II.isLocalPlayer(KI) && Math.hypot(AI[0] - XI[0], AI[1] - XI[1] - uI, AI[2] - XI[2]) < fL, fI.onDrawnHead = !yI, yI) fI.heading = eI.cameraHeading, fI.petShown = null !== LI.pet && II.showOwnInFirstPerson(LI.pet.name), fI.auraShown = null !== LI.aura && II.showOwnInFirstPerson(LI.aura.name);
          else {
            const eI = aI && II.isEntityDrawn(KI);
            fI.petShown = eI, fI.auraShown = eI, eI && (LI.opacity = II.getServerOpacity(KI))
          }
        }
        fI.opacity = yI ? 1 : LI.opacity, null === (AI = LI.pet) || void 0 === AI || AI.update(fI), null === (aI = LI.aura) || void 0 === aI || aI.update(fI), SI += (LI.pet && fI.petShown ? 1 : 0) + (LI.aura && fI.auraShown ? 1 : 0)
      }
      return {
        onCreate(LI) {
          II = LI
        },
        onAfterRender(yI, TI) {
          const HI = yI / 1e3;
          AI += HI, eI -= HI, eI <= 0 && (eI = eL, function(eI) {
            const AI = [];
            (0, QI.b)(aI);
            for (const KI of II.getPlayerIds()) {
              const SI = II.getPlayerCosmetics(KI);
              if (!SI || !II.readDrawnPosition(KI, XI)) continue;
              const fI = (0, iI.c)(SI, "pet"),
                GI = (0, iI.c)(SI, "aura"),
                uI = Math.hypot(XI[0] - eI[0], XI[1] - eI[1], XI[2] - eI[2]);
              if (uI <= AL && II.isAlive(KI) && (II.isLocalPlayer(KI) || II.isEntityDrawn(KI)) && (0, QI.n)(aI, SI, null !== GI, null !== fI), null === fI && null === GI) continue;
              const yI = LI.get(KI);
              AI.push({
                id: KI,
                pet: fI,
                aura: GI,
                rise: null === fI ? 0 : qI(SI, (LI => II.isArmourPartWorn(KI, LI))),
                petDist: null === fI ? 1 / 0 : uI - (null !== yI && void 0 !== yI && yI.pet ? XL : 0),
                auraDist: null === GI ? 1 / 0 : uI - (null !== yI && void 0 !== yI && yI.aura ? XL : 0)
              })
            }
            const SI = uL(AI, "petDist", aL),
              fI = II.particlesEnabled(),
              uI = fI ? uL(AI, "auraDist", KL) : new Set,
              yI = fI ? uL(AI.filter((II => {
                var LI;
                return null !== II.pet && SI.has(II.id) && void 0 !== (null === (LI = (0, iI.h)(II.pet)) || void 0 === LI ? void 0 : LI.trail)
              })), "petDist", SL) : new Set,
              TI = new Set;
            for (const {
                id: XI,
                pet: aI,
                aura: KI,
                rise: GI
              }
              of AI) {
              var HI, vI, cI, JI, BI;
              const eI = null !== (HI = LI.get(XI)) && void 0 !== HI ? HI : {
                  id: XI,
                  pet: null,
                  aura: null,
                  opacity: 1
                },
                AI = SI.has(XI) ? aI : null,
                fI = uI.has(XI) ? KI : null;
              var hI, pI, zI;
              (null === (vI = eI.pet) || void 0 === vI ? void 0 : vI.name) !== AI ? (null === (hI = eI.pet) || void 0 === hI || hI.dispose(), eI.pet = null === AI ? null : new bI(II, XI, AI)) : null === (pI = eI.pet) || void 0 === pI || pI.refreshNametag(), null === (cI = eI.pet) || void 0 === cI || cI.wearOver(GI), null === (JI = eI.pet) || void 0 === JI || JI.allowTrail(yI.has(XI)), (null === (BI = eI.aura) || void 0 === BI ? void 0 : BI.name) !== fI && (null === (zI = eI.aura) || void 0 === zI || zI.stop(), eI.aura = null === fI ? null : new LL(II, fI)), (eI.pet || eI.aura) && (LI.set(XI, eI), TI.add(XI))
            }
            for (const [II, XI] of LI) TI.has(II) || (GI(XI), LI.delete(II));
            KI = !0
          }(TI.cameraPosition)), fI.dt = HI, fI.timeS = AI, SI = 0;
          for (const II of LI.values()) uI(II, TI);
          KI && (KI = !1, (0, QI.f)(aI, SI))
        },
        onClose() {
          for (const II of LI.values()) GI(II);
          LI.clear()
        }
      }
    }
    var TL = eI(12607),
      HL = eI(9539),
      vL = eI(9647),
      cL = eI(65345),
      JL = eI(1698),
      BL = eI(2510),
      hL = eI(26),
      pL = eI(2562),
      zL = eI(1784),
      dL = eI(42374),
      CL = eI(2502),
      wL = eI(1665),
      mL = eI(29),
      UL = eI(42);
    const sL = 10,
      WL = "glassJoinCount",
      FL = "glassCrouchTipSeen",
      lL = 5e3,
      nL = 2e3,
      DL = 3,
      OL = 3e5;
    let ML = !1,
      NL = null,
      ZL = !1,
      jL = 0;

    function QL() {
      return ML || !0 !== UL.g.getItem(FL) || (ML = !0), ML
    }

    function iL() {
      ML = !0, UL.g.setItem(FL, !0)
    }

    function VL(II) {
      QL() || ("separate" !== II ? (NL ??= Number(UL.g.getItem(WL)) || 0, NL < sL && (NL++, UL.g.setItem(WL, NL)), NL < sL || ZL || !1 === pL.c.values.canCrouch || EL() || (ZL = !0, (0, wL.l)(JL.x, {
        maxAgeMs: OL
      }).then((II => {
        !0 !== II || QL() || EL() ? ZL = !1 : function() {
          if (function() {
              if (hL.e.get("isTouchScreen")) return mL.i.zy("showBottomMessage", {
                message: [{
                  translationKey: "glassTip:crouchTouch"
                }],
                timeoutLength: lL,
                type: "Warning",
                raised: !0
              }), (0, dL.e)(lL), !0;
              const II = function() {
                var II;
                if ((0, zL.j)()) return "";
                const LI = null === (II = CL.y.crouch) || void 0 === II ? void 0 : II.find((II => !(0, BL.h)(II) && "ControlLeft" !== II && "ControlRight" !== II));
                return (0, CL.o)(null !== LI && void 0 !== LI ? LI : (0, CL.p)("crouch"))
              }();
              return mL.i.zy("showBottomMessage", {
                message: [II ? {
                  translationKey: "glassTip:crouchKey",
                  params: {
                    key: II
                  }
                } : {
                  translationKey: "glassTip:crouch"
                }],
                timeoutLength: lL,
                type: "Warning"
              }), !1
            }()) {
            const II = (0, mL.j)("showBottomMessage", (() => {
                clearTimeout(LI), II(), (0, dL.e)(0)
              })),
              LI = setTimeout(II, lL)
          }
          const II = (0, mL.j)("showBottomMessage", (() => {
              clearTimeout(LI), II(), jL++, jL >= DL && iL(), ZL = !1
            })),
            LI = setTimeout((() => {
              II(), EL() || iL(), ZL = !1
            }), nL)
        }()
      })))) : iL())
    }

    function EL() {
      return hL.e.get("isUiHiddenByCamera") || hL.e.get("isUiHiddenByPostMatch")
    }

    function xL(II) {
      let LI;
      return {
        onCreate(II) {
          LI = II
        },
        onPlayerChangeBlock(eI, AI, XI, aI, KI, SI) {
          var fI, GI;
          if (eI !== II) return;
          const uI = null === (fI = HL.j[SI]) || void 0 === fI || null === (GI = fI.meta) || void 0 === GI ? void 0 : GI.rootName;
          if (void 0 === uI || !(0, vL.l)(uI, HL.j)) return;
          if (SI === (0, vL.m)(uI)) return void VL("separate");
          const yI = (0, HL.k)(SI),
            TI = (0, cL.c)(yI);
          vL.e.some(((II, eI) => {
            let [KI, SI, fI] = II;
            const GI = LI.getBlockId(AI + KI, XI + SI, aI + fI);
            return 0 !== (TI & 1 << eI) && (0, cL.u)(yI, GI) && 0 !== ((0, cL.c)(GI) & 1 << (0, vL.j)(eI))
          })) && VL("joined")
        }
      }
    }
    const YL = "skyblockLoot",
      rL = "autoPickupClick";
    var RL = eI(2183);

    function qL(II, LI) {
      return [{
        timeFraction: 0,
        minColor: [255 * II[0], 255 * II[1], 255 * II[2], 1],
        maxColor: [255 * LI[0], 255 * LI[1], 255 * LI[2], 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }]
    }
    const tL = [0, 0, 0],
      gL = {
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
        dir1: tL,
        dir2: tL,
        blendMode: aI.d.OneOne
      },
      PL = {
        ...gL,
        colorGradients: qL([1, .88, .38], [1, .65, .15])
      },
      bL = {
        ...gL,
        colorGradients: qL([.55, .95, 1], [.9, 1, 1])
      },
      kL = [.5, .5, .5],
      oL = {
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
        colorGradients: qL([1, .12, .12], [1, .35, .2]),
        blendMode: aI.d.OneOne
      };
    class Ie {
      constructor() {
        this.drops = new Map
      }
      Ry(II, LI) {
        if ("overflowFlash" === LI.kind) {
          const [eI, AI, XI] = LI.position, aI = II.createParticles(oL, {
            pos: [eI, AI, XI],
            half: kL
          });
          return aI.emit(18), void aI.stop()
        }
        this.drops.has(LI.itemId) || this.drops.set(LI.itemId, {
          owner: LI.owner,
          cosmetic: LI.cosmetic,
          pickupDelayCleared: !1,
          seen: !1,
          markedAt: performance.now(),
          lastMovingAt: 0,
          lastPosition: [0, 0, 0],
          particles: null
        })
      }
      gy(II) {
        if (0 === this.drops.size) return;
        const LI = performance.now(),
          eI = II.getCameraPosition();
        let AI = 0;
        for (const aI of this.drops.values()) null !== aI.particles && AI++;
        for (const [aI, KI] of this.drops) {
          const SI = II.getPositionView(aI);
          if (null === SI) {
            var XI;
            if (KI.seen || LI - KI.markedAt > 5e3) null !== KI.particles && AI--, null === (XI = KI.particles) || void 0 === XI || XI.stop(), this.drops.delete(aI);
            continue
          }
          KI.cosmetic || !II.isLocalPlayer(KI.owner) || KI.pickupDelayCleared || (II.clearPickupDelay(aI), KI.pickupDelayCleared = !0);
          const fI = KI.lastPosition,
            GI = KI.seen && (SI[0] - fI[0]) ** 2 + (SI[1] - fI[1]) ** 2 + (SI[2] - fI[2]) ** 2 > 4e-4,
            uI = (SI[0] - eI[0]) ** 2 + (SI[1] - eI[1]) ** 2 + (SI[2] - eI[2]) ** 2 < 2025;
          KI.seen = !0, fI[0] = SI[0], fI[1] = SI[1], fI[2] = SI[2], GI && (KI.lastMovingAt = LI), null !== KI.particles && (!uI || LI - KI.lastMovingAt > 500) && (KI.particles.stop(), KI.particles = null, AI--), GI && uI && null === KI.particles && AI < 32 && (KI.particles = II.createParticles(KI.cosmetic ? bL : PL, {
            pos: SI
          }), AI++), null !== KI.particles && (KI.particles.moveTo(SI), KI.particles.setEmitRate(GI ? 12 : 0)), !GI && null === KI.particles && LI - Math.max(KI.lastMovingAt, KI.markedAt) > 2e3 && this.drops.delete(aI)
        }
      }
      dispose() {
        for (const LI of this.drops.values()) {
          var II;
          null === (II = LI.particles) || void 0 === II || II.stop()
        }
        this.drops.clear()
      }
    }
    const Le = new Set;

    function ee() {
      let II;
      const LI = new Ie;
      return {
        onCreate(LI) {
          II = LI
        },
        onReceivedMessageFromServer(eI, AI) {
          if (eI === YL) LI.Ry(II, AI);
          else if (eI === rL) {
            const II = AI,
              LI = `${II.id}|${II.value}`;
            Le.has(LI) || (Le.add(LI), (0, RL.f)({
              id: II.id,
              value: II.value
            }))
          }
        },
        gy() {
          LI.gy(II)
        },
        onClose() {
          LI.dispose()
        }
      }
    }
    var Ae = eI(65354),
      Xe = eI(42591);
    const ae = "worldBuilderSelection";
    var Ke = eI(65367),
      Se = eI(65373);
    const fe = .06,
      Ge = .02,
      ue = {
        rgb: [1, 1, 1],
        alpha: .8,
        onTop: !0
      },
      ye = {
        rgb: [1, 1, 1],
        alpha: .06
      },
      Te = (Ke.i + Ge) / Ke.i,
      He = (0, Ke.c)().map((II => {
        let [LI, eI, AI, XI, aI, KI] = II;
        return [LI * Te, eI * Te, AI * Te, XI * Te, aI * Te, KI * Te]
      })),
      ve = [{
        rgb: [1, .45, .35],
        alpha: Ke.l
      }, {
        rgb: [.35, .65, 1],
        alpha: Ke.l
      }];

    function ce() {
      let II, LI = [];
      const eI = [null, null];

      function XI(LI, AI) {
        const XI = eI[LI];
        null !== XI ? II.setGameMesh(XI, AI ? {
          anchor: AI,
          visible: !0
        } : {
          visible: !1
        }) : AI && (eI[LI] = (0, Se.p)(II, He, ve[LI], AI))
      }
      return {
        onCreate(LI) {
          II = LI
        },
        onReceivedMessageFromServer(eI, aI) {
          eI === ae && function(eI) {
            let [aI, KI] = eI;
            for (const AI of LI) II.disposeGameMesh(AI);
            if (LI = [], aI && KI) {
              const {
                low: eI,
                high: XI
              } = (0, AI.Ob)(aI, KI), SI = [XI[0] + 1, XI[1] + 1, XI[2] + 1], fI = [(eI[0] + SI[0]) / 2, (eI[1] + SI[1]) / 2, (eI[2] + SI[2]) / 2], GI = [SI[0] - eI[0] + 2 * Ge, SI[1] - eI[1] + 2 * Ge, SI[2] - eI[2] + 2 * Ge];
              LI = [(0, Se.n)(II, [
                [fI, GI]
              ], ye), (0, Se.n)(II, (0, Se.q)(eI, SI, fe), ue)]
            }
            XI(0, aI), XI(1, (0, Xe.g)(aI, KI) ? null : KI)
          }(aI)
        }
      }
    }

    function Je(II, LI, eI, AI) {
      return {
        cosmeticCompanions: yL(),
        dialogue: zI(AI.localPlayerId),
        fishing: BI(AI.localPlayerId),
        furnaceSmoke: ZI(),
        glassCrouchTip: xL(AI.localPlayerId),
        ironChest: XI(),
        lavaParticles: (0, Ae.c)(AI.localPlayerId),
        localBlockBroken: (0, TL.d)(),
        magnetLoot: ee(),
        worldBuilderSelection: ce()
      }
    }

    function Be(II, LI) {
      for (const XI of [II, ...null !== LI && void 0 !== LI ? LI : []]) try {
        var eI;
        null === XI || void 0 === XI || null === (eI = XI.onClose) || void 0 === eI || eI.call(XI)
      } catch (AI) {
        console.error("Error in client onClose callback", AI)
      }
    }
  },
  65373: (II, LI, eI) => {
    eI.d(LI, {
      d: () => fI,
      g: () => KI,
      j: () => SI,
      l: () => GI,
      n: () => yI,
      p: () => TI,
      q: () => uI
    });
    const AI = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      XI = [0, 1, 2, 0, 2, 3],
      aI = [4, 5];

    function KI(II, LI, eI, AI, XI) {
      for (let KI = 0; KI < 6; KI++) aI.includes(KI) === XI && HI(II, LI, eI, AI, KI)
    }

    function SI(II, LI, eI, AI) {
      for (let XI = 0; XI < 6; XI++) HI(II, LI, eI, AI, XI)
    }

    function fI(II, LI, eI, AI, XI) {
      for (let aI = 0; aI < 3; aI++) {
        const [KI, fI] = [(aI + 1) % 3, (aI + 2) % 3];
        for (const GI of [-1, 1])
          for (const uI of [-1, 1]) {
            const yI = [eI[0], eI[1], eI[2]];
            yI[KI] += GI * AI[KI] / 2, yI[fI] += uI * AI[fI] / 2;
            const TI = [XI, XI, XI];
            TI[aI] = AI[aI] + XI, SI(II, LI, yI, TI)
          }
      }
    }

    function GI(II, LI, eI, aI, KI) {
      for (let SI = 0; SI < 6; SI++)
        for (const fI of [0, 1]) {
          const [GI, uI, yI] = [fI + 2, fI + 1, (fI + 3) % 4], TI = II.length / 3;
          for (const [LI, XI] of [
              [fI, uI],
              [GI, uI],
              [GI, yI],
              [fI, yI]
            ])
            for (let fI = 0; fI < 3; fI++) {
              const GI = AI[3 * (4 * SI + LI) + fI],
                uI = AI[3 * (4 * SI + XI) + fI];
              II.push((GI + (uI - GI) * KI) * aI / 2 + eI[fI])
            }
          for (const II of XI) LI.push(TI + II)
        }
    }

    function uI(II, LI, eI) {
      const AI = [LI[0] - II[0], LI[1] - II[1], LI[2] - II[2]],
        XI = [(II[0] + LI[0]) / 2, (II[1] + LI[1]) / 2, (II[2] + LI[2]) / 2],
        aI = [];
      for (let KI = 0; KI < 3; KI++) {
        const SI = (KI + 1) % 3,
          fI = (KI + 2) % 3;
        for (const GI of [II[SI], LI[SI]])
          for (const uI of [II[fI], LI[fI]]) {
            const II = [0, 0, 0],
              LI = [eI, eI, eI];
            II[KI] = XI[KI], LI[KI] = AI[KI] + eI, II[SI] = GI, II[fI] = uI, aI.push([II, LI])
          }
      }
      return aI
    }

    function yI(II, LI, eI) {
      const AI = LI[0][0],
        XI = [],
        aI = [];
      for (const [KI, fI] of LI) SI(XI, aI, [KI[0] - AI[0], KI[1] - AI[1], KI[2] - AI[2]], fI);
      return II.createGameMesh({
        positions: XI,
        indices: aI
      }, eI, AI)
    }

    function TI(II, LI, eI, AI) {
      const XI = [],
        aI = [];
      for (const [KI, fI, GI, uI, yI, TI] of LI) SI(XI, aI, [uI + .5, yI + .5, TI + .5], [KI, fI, GI]);
      return II.createGameMesh({
        positions: XI,
        indices: aI
      }, eI, AI)
    }

    function HI(II, LI, eI, aI, KI) {
      let [SI, fI, GI] = eI, [uI, yI, TI] = aI;
      const HI = II.length / 3;
      for (let XI = 4 * KI; XI < 4 * KI + 4; XI++) II.push(AI[3 * XI] * uI / 2 + SI, AI[3 * XI + 1] * yI / 2 + fI, AI[3 * XI + 2] * TI / 2 + GI);
      for (const AI of XI) LI.push(HI + AI)
    }
  },
  12607: (II, LI, eI) => {
    eI.d(LI, {
      d: () => aI,
      f: () => XI
    });
    var AI = eI(29);
    const XI = "localBlockBroken";

    function aI() {
      return {
        onPlayerChangeBlock(II, LI, eI, aI, KI, SI) {
          "Air" === SI && AI.i.zy(XI)
        }
      }
    }
  },
  42591: (II, LI, eI) => {
    function AI(II, LI) {
      return null === II || null === LI ? II === LI : II[0] === LI[0] && II[1] === LI[1] && II[2] === LI[2]
    }

    function XI(II) {
      return [II[0] + .5, II[1] + .5, II[2] + .5]
    }
    eI.d(LI, {
      e: () => XI,
      g: () => AI
    })
  },
  65345: (II, LI, eI) => {
    eI.d(LI, {
      c: () => GI,
      f: () => uI,
      h: () => TI,
      i: () => yI,
      m: () => HI,
      p: () => fI,
      r: () => vI,
      u: () => cI
    });
    var AI = eI(9539),
      XI = eI(9647),
      aI = eI(9651);
    let KI;

    function SI() {
      if (KI) return KI;
      let II = 0;
      for (const XI of Object.keys(AI.j)) II = Math.max(II, AI.j[XI].id);
      const LI = {
          rootOf: new Uint16Array(II + 1),
          maskOf: new Int8Array(II + 1).fill(-1),
          variants: new Map,
          paneAxisOf: new Uint8Array(II + 1),
          paneRootOf: new Uint16Array(II + 1),
          paneArmsOf: new Uint8Array(II + 1),
          paneVariants: new Map,
          lookOf: new Uint16Array(II + 1)
        },
        eI = (II, eI, XI, KI, SI, fI) => {
          const GI = (0, AI.k)(SI);
          LI.paneAxisOf[GI] = XI, LI.paneRootOf[GI] = II, XI === aI.n && (LI.paneArmsOf[GI] = KI & aI.d), LI.lookOf[GI] = eI, fI && (LI.rootOf[GI] = II, LI.maskOf[GI] = KI);
          let uI = LI.paneVariants.get(II);
          uI || (uI = [], LI.paneVariants.set(II, uI)), uI[64 * (XI - 1) + KI] = GI
        };
      for (const KI of Object.keys(AI.j)) {
        const II = AI.j[KI];
        if (Number.isNaN(Number(KI)) && "" === II.meta.metaStr)
          if ((0, XI.l)(KI, AI.j)) {
            const SI = [];
            for (let eI = 0; eI <= XI.c; eI++) {
              const aI = (0, AI.k)((0, XI.k)(KI, eI));
              SI.push(aI), LI.rootOf[aI] = II.id, LI.maskOf[aI] = eI, aI !== II.id && 0 !== eI && (LI.lookOf[aI] = II.id)
            }
            LI.variants.set(II.id, SI);
            const fI = (0, AI.k)((0, aI.O)(KI), !0);
            if (null !== fI) {
              for (const LI of [aI.i, aI.f])
                for (const AI of (0, aI.K)(LI)) eI(fI, II.id, LI, AI, (0, aI.T)((0, aI.O)(KI), LI, AI), !0);
              for (const LI of aI.l)
                for (const AI of aI.r) {
                  const XI = LI | AI;
                  eI(fI, II.id, aI.n, XI, (0, aI.T)((0, aI.O)(KI), aI.n, XI), !0)
                }
            }
          } else if ((0, aI.V)(KI)) {
          const LI = (0, aI.O)(KI),
            XI = (0, AI.k)(LI, !0);
          if (null !== XI) {
            for (const AI of [aI.i, aI.f]) eI(XI, II.id, AI, 0, (0, aI.Z)(LI, AI), !1);
            for (const AI of aI.l) {
              const KI = (0, aI.Z)(LI, aI.n, AI);
              eI(XI, II.id, aI.n, AI, KI, !1)
            }
          }
        }
      }
      return KI = LI, LI
    }

    function fI(II) {
      return SI().rootOf[II] || void 0
    }

    function GI(II) {
      var LI;
      return null !== (LI = SI().maskOf[II]) && void 0 !== LI ? LI : -1
    }

    function uI(II) {
      var LI;
      return null !== (LI = SI().paneAxisOf[II]) && void 0 !== LI ? LI : 0
    }

    function yI(II) {
      return SI().paneRootOf[II] || void 0
    }

    function TI(II) {
      var LI;
      return null !== (LI = SI().paneArmsOf[II]) && void 0 !== LI ? LI : 0
    }

    function HI(II, LI, eI) {
      var AI;
      const XI = 0 === (eI & ~(LI === aI.n ? 63 : (0, aI.I)(LI))) ? null === (AI = SI().paneVariants.get(II)) || void 0 === AI ? void 0 : AI[64 * (LI - 1) + eI] : void 0;
      if (void 0 === XI) throw new Error(`No glass pane variant of ${II} across ${LI} with joins ${eI}`);
      return XI
    }

    function vI(II, LI) {
      const eI = fI(II),
        AI = uI(II);
      if (void 0 === eI) throw new Error(`${II} is no connected glass`);
      return 0 === AI ? function(II, LI) {
        var eI;
        const AI = null === (eI = SI().variants.get(II)) || void 0 === eI ? void 0 : eI[LI];
        if (void 0 === AI) throw new Error(`No connected glass variant of ${II} with joins ${LI}`);
        return AI
      }(eI, LI) : HI(eI, AI, LI)
    }

    function cI(II, LI) {
      const eI = fI(II),
        AI = uI(II);
      return void 0 !== eI && AI !== aI.n && fI(LI) === eI && uI(LI) === AI
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);