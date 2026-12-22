export const id = 36;
export const ids = [36];
export const modules = {
  42444: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => pF,
      f: () => uF
    });
    var EF = yF(70),
      VF = yF(22),
      UF = yF(1920);
    const ZF = "crouchKeyHint";

    function pF(FF) {
      VF.j.Hr(ZF, FF)
    }

    function uF() {
      const [FF, LF] = (0, EF.useState)(!1), yF = (0, EF.useRef)(null);
      return (0, UF.f)("crouchKeyHint", (FF => {
        null !== yF.current && clearTimeout(yF.current), LF(FF > 0), yF.current = FF > 0 ? setTimeout((() => {
          LF(!1)
        }), FF) : null
      })), (0, EF.useEffect)((() => () => {
        null !== yF.current && clearTimeout(yF.current)
      }), []), FF
    }
  },
  65278: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => HF,
      f: () => EF,
      j: () => pF,
      k: () => VF,
      o: () => ZF
    });
    const EF = 1.001,
      VF = .501,
      UF = .025,
      ZF = .75;
    const pF = .08,
      uF = 4;

    function HF() {
      const FF = VF,
        LF = UF,
        yF = FF - LF / 2,
        EF = (2 * FF - 2 * LF) / (2 * uF - 1),
        ZF = [];
      for (const VF of [-yF, yF])
        for (const UF of [-yF, yF])
          for (let yF = 0; yF < uF; yF++) {
            const pF = -FF + LF + EF * (2 * yF + .5);
            ZF.push([EF, LF, LF, pF, VF, UF]), ZF.push([LF, EF, LF, VF, pF, UF]), ZF.push([LF, LF, EF, VF, UF, pF])
          }
      for (const VF of [-yF, yF])
        for (const FF of [-yF, yF])
          for (const EF of [-yF, yF]) ZF.push([LF, LF, LF, VF, FF, EF]);
      return ZF
    }
  },
  54573: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => UF,
      g: () => ZF
    });
    var EF = yF(3889);

    function VF(FF) {
      return void 0 === FF ? void 0 : [FF[0], FF[1], FF[2]]
    }

    function UF(FF) {
      const LF = FF.particles;
      return {
        opts: {
          texture: LF.texture,
          capacity: LF.capacity,
          minLifeTime: LF.minLifeTime,
          maxLifeTime: LF.maxLifeTime,
          minSize: LF.minSize,
          maxSize: LF.maxSize,
          minEmitPower: LF.minEmitPower,
          maxEmitPower: LF.maxEmitPower,
          emitRate: LF.emitRate,
          gravity: VF(LF.gravity),
          dir1: VF(LF.dir1),
          dir2: VF(LF.dir2),
          colorGradients: LF.colorGradients,
          blendMode: LF.blendMode
        },
        half: [LF.width / 2, LF.height / 2, LF.depth / 2]
      }
    }

    function ZF(FF, LF) {
      const yF = yF => {
        switch (FF.blendMode) {
          case EF.c.OneOne:
            return [yF[0] * LF, yF[1] * LF, yF[2] * LF, yF[3]];
          case EF.c.Multiply:
            return [255 - (255 - yF[0]) * LF, 255 - (255 - yF[1]) * LF, 255 - (255 - yF[2]) * LF, yF[3]];
          default:
            return [yF[0], yF[1], yF[2], yF[3] * LF]
        }
      };
      return {
        ...FF,
        colorGradients: FF.colorGradients.map((FF => ({
          ...FF,
          minColor: yF(FF.minColor),
          ...FF.maxColor && {
            maxColor: yF(FF.maxColor)
          }
        })))
      }
    }
  },
  7832: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => NF,
      d: () => rF
    });
    var EF = yF(7838),
      VF = yF(15);
    const UF = .25,
      ZF = .85,
      pF = .02,
      uF = .01;

    function HF(FF, LF, yF, EF, VF, UF, pF) {
      const {
        waveform: uF,
        pitchHz: HF,
        attackMs: NF,
        releaseMs: rF,
        lowpassHz: AF
      } = yF, CF = VF + EF.durationMs / 1e3, JF = HF * 2 ** (EF.semitones / 12), GF = FF.createOscillator();
      GF.type = uF, GF.frequency.setValueAtTime(JF, VF), GF.frequency.exponentialRampToValueAtTime(JF * 2 ** (EF.glideSemitones / 12), CF);
      const eF = VF + Math.min(NF, EF.durationMs) / 1e3,
        bF = FF.createGain();
      bF.gain.setValueAtTime(0, VF), bF.gain.linearRampToValueAtTime(UF, eF), bF.gain.linearRampToValueAtTime(UF * ZF, Math.max(eF, CF - rF / 1e3)), bF.gain.linearRampToValueAtTime(0, CF);
      const vF = [GF];
      if (null !== AF) {
        const LF = FF.createBiquadFilter();
        LF.type = "lowpass", LF.frequency.value = AF, vF.push(LF)
      }
      vF.push(bF, LF);
      for (let ZF = 1; ZF < vF.length; ZF++) vF[ZF - 1].connect(vF[ZF]);
      return GF.onended = () => {
        for (const FF of vF.slice(0, -1)) FF.disconnect();
        pF()
      }, GF.start(VF), GF.stop(CF), GF
    }

    function NF(FF, LF, yF, EF, VF, ZF) {
      if (0 === EF.length) return ZF(), () => {};
      const NF = UF * yF.volume * VF,
        rF = FF.createGain();
      rF.connect(LF);
      const AF = FF.currentTime + pF,
        CF = new Set;
      for (const UF of EF) {
        const LF = HF(FF, rF, yF, UF, AF + UF.atMs / 1e3, NF * UF.level, (() => {
          CF.delete(LF), 0 === CF.size && (rF.disconnect(), ZF())
        }));
        CF.add(LF)
      }
      return () => {
        const LF = FF.currentTime;
        rF.gain.setTargetAtTime(0, LF, uF);
        for (const FF of CF) try {
          FF.stop(LF + 5 * uF)
        } catch {}
      }
    }

    function rF(FF, LF) {
      var yF;
      const UF = EF.Howler.ctx,
        ZF = EF.Howler.masterGain;
      if (!UF || !ZF || !VF.b.get("soundOnFromAd")) return () => {};
      const pF = EF.Howler;
      return null === (yF = pF._autoResume) || void 0 === yF || yF.call(pF), NF(UF, ZF, FF, LF, VF.b.get("soundVolume"), (() => {
        var FF;
        null === (FF = pF._autoSuspend) || void 0 === FF || FF.call(pF)
      }))
    }
  },
  65252: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      closeClientGame: () => by,
      createDefaultClientPlugins: () => ey
    });
    var EF = yF(439);

    function VF() {
      let FF;
      return {
        onCreate(LF) {
          FF = LF
        },
        altVetoBlocks: ["Iron Chest"],
        onPlayerAttemptAltAction(LF, yF, VF, UF, ZF, pF) {
          var uF, HF;
          if ("Iron Chest" !== FF.getMetaInfo(ZF).rootName) return;
          if (!FF.hasEffect(LF, "Thief")) return;
          const NF = FF.getBlockData(yF, VF, UF);
          return FF.getPlayerDbId(LF) !== (null === NF || void 0 === NF || null === (uF = NF.persisted) || void 0 === uF || null === (HF = uF.shared) || void 0 === HF ? void 0 : HF.ownerDbId) ? (FF.sendMessage(LF, [{
            str: {
              translationKey: "ironChest:thievesCannotOpen"
            },
            style: {
              color: EF.u.redUiText
            }
          }]), "preventAction") : void 0
        }
      }
    }
    var UF = yF(3889),
      ZF = yF(727);
    const pF = 8.4,
      uF = 1e-4,
      HF = .15,
      NF = .04,
      rF = [.12, .04, .12],
      AF = 26,
      CF = {
        texture: "fishingFishSilhouette",
        mipmaps: !1,
        capacity: 1,
        minLifeTime: uF,
        maxLifeTime: uF,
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
        blendMode: UF.c.Standard
      },
      JF = {
        texture: "bubble",
        mipmaps: !1,
        capacity: 96,
        minLifeTime: .3,
        maxLifeTime: .65,
        minSize: .08,
        maxSize: .19,
        minEmitPower: .2,
        maxEmitPower: .55,
        emitRate: AF,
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
        blendMode: UF.c.Standard
      },
      GF = [0, 0, 0],
      eF = [0, 0, 0];

    function bF(FF) {
      const LF = new Map;
      let yF = null;

      function EF(FF) {
        var LF, yF;
        null === (LF = FF.bubbles) || void 0 === LF || LF.stop(), null === (yF = FF.fish) || void 0 === yF || yF.stop()
      }

      function VF(yF) {
        if (!yF.readDrawnPosition(FF, eF)) {
          for (const FF of LF.values()) {
            var EF;
            null === (EF = FF.bubbles) || void 0 === EF || EF.setEmitRate(0)
          }
          return
        }
        const VF = performance.now();
        for (const [FF, ZF] of LF) {
          var UF;
          if (null === (UF = ZF.bubbles) || void 0 === UF || UF.setEmitRate(0), !yF.readDrawnPosition(FF, GF)) continue;
          if (!((GF[0] - eF[0]) ** 2 + (GF[1] - eF[1]) ** 2 + (GF[2] - eF[2]) ** 2 < 900)) continue;
          const LF = Math.max(0, ZF.biteAt - VF),
            EF = ZF.approachDurationMs > 0 ? Math.min(1, 1 - LF / ZF.approachDurationMs) : 1,
            uF = (ZF.approachDurationMs - LF) / 1e3,
            bF = ZF.phase + .25 * Math.sin(1.7 * uF + ZF.phase),
            vF = Math.min(ZF.approachDurationMs / 3e3 * 2.8, pF) * (1 - EF) * (1 + .15 * Math.sin(2.1 * uF + ZF.phase)),
            QF = Math.min(1, 4 * (1 - EF)),
            MF = (.45 * Math.sin(4.1 * uF + ZF.phase) + .18 * Math.sin(9.7 * uF + 2 * ZF.phase)) * QF,
            wF = GF[0] + Math.cos(bF) * vF - Math.sin(bF) * MF,
            aF = Math.ceil(ZF.surfaceY),
            RF = GF[2] + Math.sin(bF) * vF + Math.cos(bF) * MF,
            {
              fishAt: qF,
              bubblesAt: gF
            } = ZF;
          qF[0] = gF[0] = wF, qF[1] = aF + HF, gF[1] = aF + NF, qF[2] = gF[2] = RF, ZF.fish ??= yF.createParticles(CF, {
            pos: qF
          }), ZF.fish.moveTo(qF), ZF.fish.emit(1), ZF.bubbles ??= yF.createParticles(JF, {
            pos: gF,
            half: rF
          }), ZF.bubbles.moveTo(gF), ZF.bubbles.setEmitRate(AF + 32 * (.5 + .5 * Math.sin(9 * uF + ZF.phase)) ** 4 + 13 * EF)
        }
      }
      return {
        onCreate(FF) {
          yF = FF
        },
        onAfterRender() {
          yF && VF(yF)
        },
        onClose() {
          for (const FF of LF.values()) EF(FF);
          LF.clear(), yF = null
        },
        onReceivedMessageFromServer(FF, yF) {
          if (FF !== ZF.w) return;
          const {
            hookId: VF,
            waiting: UF
          } = yF;
          if (UF) LF.has(VF) || LF.set(VF, {
            bubbles: null,
            fish: null,
            fishAt: [0, 0, 0],
            bubblesAt: [0, 0, 0],
            biteAt: performance.now() + UF.remainingMs,
            approachDurationMs: UF.durationMs,
            surfaceY: UF.surfaceY,
            phase: Math.random() * Math.PI * 2
          });
          else {
            const FF = LF.get(VF);
            FF && EF(FF), LF.delete(VF)
          }
        }
      }
    }
    var vF = yF(7832),
      QF = yF(7816);

    function MF(FF) {
      let LF, yF = null,
        EF = null;
      const VF = () => {
        var FF;
        null === (FF = EF) || void 0 === FF || FF(), EF = null
      };
      return {
        onCreate(EF) {
          LF = EF, yF = LF.getClientOption(FF, "dialogue")
        },
        onAfterRender() {
          if (!LF) return;
          const UF = LF.getClientOption(FF, "dialogue");
          if (UF === yF) return;
          if (yF = UF, VF(), !UF || !1 === UF.animateIn) return;
          const {
            plan: ZF,
            synth: pF
          } = (0, QF.f)(UF);
          pF && (EF = (0, vF.d)(pF, ZF.blips))
        },
        onClose: VF
      }
    }
    var wF = yF(9802),
      aF = yF(65258);
    const RF = [
        [-.3125, -.25],
        [.3125, -.25],
        [.3125, .25],
        [-.3125, .25]
      ],
      qF = [0, 1 / 3, 1, 1 / 3, 1, 0, 0, 0],
      gF = [0, 1, 2, 0, 2, 3];

    function fF(FF, LF, yF) {
      var EF;
      let [VF, UF, ZF] = LF;
      if (FF.hasPackModel("Furnace")) return null;
      const pF = ((null !== (EF = FF.getMetaInfo(yF).rot) && void 0 !== EF ? EF : 1) - 1) * Math.PI / 2,
        uF = Math.PI + pF,
        HF = Math.cos(uF),
        NF = Math.sin(uF),
        rF = [];
      for (const [JF, GF] of RF) rF.push(JF * HF, GF, -JF * NF);
      const AF = {
          positions: rF,
          indices: gF,
          uvs: qF
        },
        CF = [VF + .5 + .51 * Math.sin(pF), UF + .375, ZF + .5 + .51 * Math.cos(pF)];
      return FF.createGameMesh(AF, {
        kind: "furnaceFire"
      }, CF)
    }

    function tF(FF) {
      return Math.floor(FF / 200) % 3
    }

    function XF(FF, LF, yF) {
      FF.setGameMesh(LF, {
        uvOffset: [0, yF / 3]
      })
    }
    const kF = [.12, .025, .12],
      PF = wF.e,
      nF = [{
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
          blendMode: UF.c.Standard,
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
          blendMode: UF.c.Add,
          soft: !1
        },
        perSecond: 6
      }];

    function IF(FF, LF) {
      var yF;
      const EF = FF.getMetaInfo(LF);
      return "Furnace" === EF.rootName ? null !== (yF = EF.rot) && void 0 !== yF ? yF : 1 : null
    }
    class DF {
      constructor() {
        this.puffers = null, this.smokes = [], this.renderFrame = 0, this.shownFireFrame = -1, this.centre = [0, 0, 0]
      }
      start(FF, LF) {
        const yF = FF.getBlockId(LF[0], LF[1], LF[2]),
          EF = IF(FF, yF);
        if (null === EF) return;
        const VF = performance.now();
        let UF = this.smokes.find((FF => FF.pos[0] === LF[0] && FF.pos[1] === LF[1] && FF.pos[2] === LF[2] && FF.rot === EF));
        if (UF || (UF = {
            pos: [LF[0], LF[1], LF[2]],
            rot: EF,
            endMs: VF,
            lastBurstMs: -1 / 0,
            pending: new Array(nF.length).fill(0),
            fire: fF(FF, LF, yF)
          }, this.smokes.push(UF), null !== UF.fire && (XF(FF, UF.fire, tF(VF)), this.shownFireFrame = -1)), UF.endMs = VF + PF, this.smokes.length > 4) {
          const LF = this.smokes.reduce(((FF, LF) => LF.endMs < FF.endMs ? LF : FF));
          WF(FF, LF), this.smokes.splice(this.smokes.indexOf(LF), 1)
        }
        VF - UF.lastBurstMs >= 300 && (UF.lastBurstMs = VF, nF.forEach(((FF, LF) => {
          UF.pending[LF] += FF.style.count
        })))
      }
      onAfterRender(FF, LF) {
        if (0 === this.smokes.length) return;
        this.renderFrame++;
        const yF = performance.now();
        this.smokes = this.smokes.filter((LF => {
          const [EF, VF, UF] = LF.pos, ZF = yF < LF.endMs && IF(FF, FF.getBlockId(EF, VF, UF)) === LF.rot;
          return ZF || WF(FF, LF), ZF
        }));
        const EF = tF(yF);
        if (EF !== this.shownFireFrame) {
          this.shownFireFrame = EF;
          for (const LF of this.smokes) null !== LF.fire && XF(FF, LF.fire, EF)
        }
        if (!FF.particlesEnabled()) {
          for (const FF of this.smokes) FF.pending.fill(0);
          return
        }
        const VF = Math.min(LF, 250) / 1e3;
        for (const UF of this.smokes) {
          const [LF, EF, ZF] = UF.pos;
          if (0 !== FF.getBlockId(LF, EF + 1, ZF)) {
            UF.pending.fill(0);
            continue
          }
          const pF = (UF.endMs - yF) / PF,
            uF = this.centre;
          uF[0] = LF + .5, uF[1] = EF + 1.275, uF[2] = ZF + .5, nF.forEach(((LF, yF) => {
            UF.pending[yF] += LF.perSecond * pF * VF;
            const EF = Math.floor(UF.pending[yF]);
            EF > 0 && this.emit(FF, yF, uF, EF) && (UF.pending[yF] -= EF)
          }))
        }
      }
      dispose(FF) {
        for (const yF of this.smokes) WF(FF, yF);
        this.smokes = [];
        for (const yF of null !== (LF = this.puffers) && void 0 !== LF ? LF : []) {
          var LF;
          yF.dispose()
        }
        this.puffers = null
      }
      emit(FF, LF, yF, EF) {
        return this.puffers ??= nF.map((FF => {
          let {
            style: LF,
            perSecond: yF
          } = FF;
          const EF = (LF.count / .3 + yF) * LF.life[1];
          return new aF.f(LF, Math.ceil(4 * EF), kF)
        })), this.puffers[LF].emit(FF, yF, this.renderFrame, EF)
      }
    }

    function WF(FF, LF) {
      null !== LF.fire && (FF.disposeGameMesh(LF.fire), LF.fire = null)
    }

    function KF() {
      let FF;
      const LF = new DF;
      return {
        onCreate(LF) {
          FF = LF
        },
        onReceivedMessageFromServer(yF, EF) {
          yF === ZF.y && LF.start(FF, EF)
        },
        onAfterRender(yF) {
          LF.onAfterRender(FF, yF)
        },
        onClose() {
          LF.dispose(FF)
        }
      }
    }
    var cF = yF(870),
      mF = yF(54240),
      hF = yF(39353),
      zF = yF(144),
      BF = yF(3302),
      oF = yF(4488);
    const sF = {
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
      SF = ["hat", "head"];
    class lF {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        this.random = FF, this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          moving: !1,
          clip: void 0
        }, this.eD = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
      }
      step(FF) {
        var LF;
        const {
          feet: yF,
          heading: EF,
          tuning: VF
        } = FF, UF = Math.min(Math.max(FF.dt, 0), .1), {
          pose: ZF,
          eD: pF,
          target: uF
        } = this;
        if (this.started && UF > 0) {
          const FF = Math.hypot(yF[0] - this.lastFeet[0], yF[1] - this.lastFeet[1], yF[2] - this.lastFeet[2]);
          this.speed += (FF / UF - this.speed) * Math.min(UF / .15, 1)
        }
        this.lastFeet[0] = yF[0], this.lastFeet[1] = yF[1], this.lastFeet[2] = yF[2];
        const HF = this.speed > .3;
        this.stillS = HF ? 0 : this.stillS + UF;
        const NF = this.stillS >= .6 && !this.tricking(VF) ? "perched" : "flying";
        "flying" === NF && "perched" === ZF.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += UF, this.stepTrick(VF, "flying" === NF && HF && this.sinceTakeOffS >= .4, UF), ZF.mode = NF, ZF.moving = HF;
        const rF = Math.sin(EF),
          AF = Math.cos(EF);
        "perched" === NF ? (YF(uF, yF, VF.perchOffset, rF, AF), uF[1] += FF.headTopY - yF[1]) : (YF(uF, yF, VF.followOffset, rF, AF), uF[1] += function(FF, LF) {
          return FF.bobAmplitude * Math.sin(2 * Math.PI * FF.bobHz * LF)
        }(VF, FF.timeS));
        const {
          pos: CF
        } = ZF, JF = Math.hypot(uF[0] - CF[0], uF[1] - CF[1], uF[2] - CF[2]);
        if (!this.started || JF > 8 || "perched" === NF && (this.perchLocked || JF < .05)) this.perchLocked = this.started && "perched" === NF, CF[0] = uF[0], CF[1] = uF[1], CF[2] = uF[2], pF[0] = pF[1] = pF[2] = 0;
        else {
          const FF = VF.followStiffness;
          for (let LF = 0; LF < 3; LF++) pF[LF] += (FF * FF * (uF[LF] - CF[LF]) - 2 * FF * pF[LF]) * UF, CF[LF] += pF[LF] * UF
        }
        const GF = EF + VF.yawOffset;
        var eF;
        return this.started ? ZF.yaw += ((eF = GF - ZF.yaw) - 2 * Math.PI * Math.round(eF / (2 * Math.PI))) * Math.min(8 * UF, 1) : ZF.yaw = GF, this.started = !0, ZF.seated = "perched" === NF && this.perchLocked, ZF.clip = null === (LF = VF.clips) || void 0 === LF ? void 0 : LF[this.gU(NF, VF)], ZF
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
      }
      tricking(FF) {
        return void 0 !== FF.trick && this.trickS < FF.trick.lengthS
      }
      stepTrick(FF, LF, yF) {
        var EF;
        this.trickS += yF;
        const {
          trick: VF
        } = FF;
        VF && void 0 !== (null === (EF = FF.clips) || void 0 === EF ? void 0 : EF.trick) && LF && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(VF)), this.untilTrickS -= yF, this.untilTrickS <= 0 && !this.tricking(FF) && (this.trickS = 0, this.untilTrickS = this.trickGap(VF)))
      }
      trickGap(FF) {
        let {
          minGapS: LF,
          maxGapS: yF
        } = FF;
        return LF + (yF - LF) * this.random()
      }
      gU(FF, LF) {
        return "perched" === FF ? this.perchLocked ? "perch" : "land" : this.tricking(LF) ? "trick" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function OF(FF, LF) {
      let yF = oF.f;
      for (const EF of SF) {
        const VF = FF[EF];
        if (void 0 === VF) continue;
        const UF = (0, zF.b)(sF[EF], VF);
        void 0 !== UF && UF > yF && !jF((0, zF.b)(BF.e[EF], VF), LF) && (yF = UF)
      }
      return (yF - oF.f) / 64
    }

    function jF(FF, LF) {
      var yF;
      const EF = null !== (yF = null === FF || void 0 === FF ? void 0 : FF.attachments) && void 0 !== yF ? yF : [];
      return EF.length > 0 && EF.every((FF => {
        var yF, EF;
        return null !== (yF = null === (EF = FF.hideOnArmourPartsEquip) || void 0 === EF ? void 0 : EF.some(LF)) && void 0 !== yF && yF
      }))
    }

    function YF(FF, LF, yF, EF, VF) {
      const [UF, ZF, pF] = yF;
      FF[0] = LF[0] + UF * VF + pF * EF, FF[1] = LF[1] + ZF, FF[2] = LF[2] - UF * EF + pF * VF
    }
    var xF = yF(54573);
    class TF {
      constructor(FF, LF, yF) {
        this.api = FF, this.wearer = LF, this.name = yF, this.model = null, this.madeFrom = null, this.perchedWith = null, this.motion = new lF, this.trail = void 0, this.trailAllowed = !1, this.shown = !1, this.raised = 0, this.rise = 0, this.trail = new FL(FF, {
          local: !1
        })
      }
      update(FF) {
        var LF;
        const yF = (0, hF.i)(this.name);
        if (!yF) return void this.dispose();
        if (!this.madeFrom || this.madeFrom.model === yF.model && this.madeFrom.scale === yF.scale || this.freeModel(), !this.model && (this.model = this.api.createCosmeticModel(yF.model, yF.scale), this.madeFrom = yF, !this.model)) return this.trail.stop(), void this.raiseNametag(0);
        if (this.model.setOpacity(FF.opacity), !FF.petShown) return this.trail.update(this.trailOf(yF, FF.opacity), null, 0), this.setShown(!1), this.raiseNametag(0), void this.motion.reset();
        const EF = this.motion.step({
          dt: FF.dt,
          feet: FF.feet,
          heading: FF.heading,
          headTopY: FF.headTopY + this.rise,
          tuning: yF,
          timeS: FF.timeS
        });
        this.model.setPose(EF.pos, EF.yaw + Math.PI), this.model.setClip(null !== (LF = EF.clip) && void 0 !== LF ? LF : null);
        const VF = EF.seated && FF.onDrawnHead ? yF : null;
        VF !== this.perchedWith && (this.perchedWith = VF, this.setPerch()), this.setShown(!0), this.raiseNametag(yF.nametagRaise + this.rise), this.trail.update(this.trailOf(yF, FF.opacity), "flying" === EF.mode && EF.moving ? EF.pos : null, EF.yaw)
      }
      allowTrail(FF) {
        this.trailAllowed = FF
      }
      wearOver(FF) {
        FF !== this.rise && (this.rise = FF, this.setPerch())
      }
      refreshNametag() {
        0 !== this.raised && this.api.setNametagOffset(this.wearer, this.raised)
      }
      dispose() {
        this.freeModel(), this.trail.stop(), this.raiseNametag(0)
      }
      trailOf(FF, LF) {
        return this.trailAllowed && FF.trail ? dF(FF.trail, LF) : null
      }
      raiseNametag(FF) {
        FF !== this.raised && (this.raised = FF, this.api.setNametagOffset(this.wearer, FF))
      }
      freeModel() {
        var FF;
        null === (FF = this.model) || void 0 === FF || FF.dispose(), this.model = null, this.madeFrom = null, this.perchedWith = null, this.shown = !1, this.motion.reset()
      }
      setPerch() {
        var FF;
        const LF = this.perchedWith;
        var yF;
        if (!LF) return void(null === (yF = this.model) || void 0 === yF || yF.setPerch(null));
        const [EF, VF, UF] = LF.perchOffset;
        null === (FF = this.model) || void 0 === FF || FF.setPerch({
          wU: this.wearer,
          offset: [EF, VF + this.rise, UF],
          yaw: LF.yawOffset
        })
      }
      setShown(FF) {
        this.model && FF !== this.shown && (this.shown = FF, this.model.setVisible(FF))
      }
    }
    const iF = new WeakMap;

    function dF(FF, LF) {
      if (LF >= 1) return FF;
      let yF = iF.get(FF);
      yF || (yF = new Map, iF.set(FF, yF));
      let EF = yF.get(LF);
      return EF || (EF = {
        particles: (0, xF.g)(FF.particles, LF),
        offset: FF.offset
      }, yF.set(LF, EF)), EF
    }
    class FL {
      constructor(FF, LF) {
        this.api = FF, this.opts = LF, this.particles = null, this.madeFrom = null, this.half = [0, 0, 0], this.emitting = !1, this.centre = [0, 0, 0]
      }
      update(FF, LF, yF) {
        let EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== LF;
        if (FF !== this.madeFrom && this.stop(), !FF) return;
        const VF = EF && null !== LF;
        if (LF) {
          const {
            centre: EF
          } = this;
          if (YF(EF, LF, FF.offset, Math.sin(yF), Math.cos(yF)), this.particles) this.particles.moveTo(EF, this.half);
          else if (VF) {
            const LF = (0, xF.c)(FF);
            this.half = LF.half, this.particles = this.api.createParticles({
              ...LF.opts,
              isLocal: this.opts.local
            }, {
              pos: EF,
              half: LF.half
            }), this.madeFrom = FF, this.emitting = !0
          }
        }
        this.particles && VF !== this.emitting && (this.emitting = VF, this.particles.setEmitRate(VF ? FF.particles.emitRate : 0))
      }
      stop() {
        var FF;
        null === (FF = this.particles) || void 0 === FF || FF.stop(), this.particles = null, this.madeFrom = null
      }
    }
    class LL {
      constructor(FF, LF) {
        this.name = LF, this.particles = void 0, this.particles = new FL(FF, {
          local: !0
        })
      }
      update(FF) {
        const LF = (0, hF.f)(this.name),
          yF = null !== LF && FF.auraShown;
        this.particles.update(LF && dF(LF, FF.opacity), FF.placed ? FF.feet : null, FF.heading, yF)
      }
      stop() {
        this.particles.stop()
      }
    }
    const yL = .25,
      EL = 48,
      VL = 4,
      UL = 24,
      ZL = 12,
      pL = 12,
      uL = .6,
      HL = 1 / cF.g.playerEyeToHeightRatio;

    function NL(FF, LF, yF) {
      const EF = FF.filter((FF => FF[LF] <= EL));
      return EF.sort(((FF, yF) => FF[LF] - yF[LF])), new Set(EF.slice(0, yF).map((FF => FF.id)))
    }

    function rL() {
      let FF;
      const LF = new Map;
      let yF = 0,
        EF = 0;
      const VF = [0, 0, 0],
        UF = (0, mF.c)();
      let ZF = !1,
        pF = 0;
      const uF = {
        feet: VF,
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

      function HF(FF) {
        var LF, yF;
        null === (LF = FF.pet) || void 0 === LF || LF.dispose(), null === (yF = FF.aura) || void 0 === yF || yF.stop()
      }

      function NF(LF, yF) {
        var EF, UF;
        const {
          id: ZF
        } = LF, HF = FF.readDrawnPosition(ZF, VF) ? FF.getDrawnHeading(ZF) : null, NF = null === HF ? null : FF.getDrawnEyeHeight(ZF);
        uF.placed = null !== HF && null !== NF, uF.petShown = !1, uF.auraShown = !1;
        let rF = !1;
        if (null !== HF && null !== NF) {
          const EF = yF.cameraPosition;
          uF.heading = HF, uF.headTopY = VF[1] + NF * HL;
          const UF = FF.isAlive(ZF);
          if (rF = UF && FF.isLocalPlayer(ZF) && Math.hypot(EF[0] - VF[0], EF[1] - VF[1] - NF, EF[2] - VF[2]) < uL, uF.onDrawnHead = !rF, rF) uF.heading = yF.cameraHeading, uF.petShown = null !== LF.pet && FF.showOwnInFirstPerson(LF.pet.name), uF.auraShown = null !== LF.aura && FF.showOwnInFirstPerson(LF.aura.name);
          else {
            const yF = UF && FF.isEntityDrawn(ZF);
            uF.petShown = yF, uF.auraShown = yF, yF && (LF.opacity = FF.getServerOpacity(ZF))
          }
        }
        uF.opacity = rF ? 1 : LF.opacity, null === (EF = LF.pet) || void 0 === EF || EF.update(uF), null === (UF = LF.aura) || void 0 === UF || UF.update(uF), pF += (LF.pet && uF.petShown ? 1 : 0) + (LF.aura && uF.auraShown ? 1 : 0)
      }
      return {
        onCreate(LF) {
          FF = LF
        },
        onAfterRender(rF, AF) {
          const CF = rF / 1e3;
          EF += CF, yF -= CF, yF <= 0 && (yF = yL, function(yF) {
            const EF = [];
            (0, mF.b)(UF);
            for (const ZF of FF.getPlayerIds()) {
              const pF = FF.getPlayerCosmetics(ZF);
              if (!pF || !FF.readDrawnPosition(ZF, VF)) continue;
              const uF = (0, hF.e)(pF, "pet"),
                HF = (0, hF.e)(pF, "aura"),
                NF = Math.hypot(VF[0] - yF[0], VF[1] - yF[1], VF[2] - yF[2]);
              if (NF <= EL && FF.isAlive(ZF) && (FF.isLocalPlayer(ZF) || FF.isEntityDrawn(ZF)) && (0, mF.l)(UF, pF, null !== HF, null !== uF), null === uF && null === HF) continue;
              const rF = LF.get(ZF);
              EF.push({
                id: ZF,
                pet: uF,
                aura: HF,
                rise: null === uF ? 0 : OF(pF, (LF => FF.isArmourPartWorn(ZF, LF))),
                petDist: null === uF ? 1 / 0 : NF - (null !== rF && void 0 !== rF && rF.pet ? VL : 0),
                auraDist: null === HF ? 1 / 0 : NF - (null !== rF && void 0 !== rF && rF.aura ? VL : 0)
              })
            }
            const pF = NL(EF, "petDist", UL),
              uF = FF.particlesEnabled(),
              NF = uF ? NL(EF, "auraDist", ZL) : new Set,
              rF = uF ? NL(EF.filter((FF => {
                var LF;
                return null !== FF.pet && pF.has(FF.id) && void 0 !== (null === (LF = (0, hF.i)(FF.pet)) || void 0 === LF ? void 0 : LF.trail)
              })), "petDist", pL) : new Set,
              AF = new Set;
            for (const {
                id: VF,
                pet: UF,
                aura: ZF,
                rise: HF
              }
              of EF) {
              var CF, JF, GF, eF, bF;
              const yF = null !== (CF = LF.get(VF)) && void 0 !== CF ? CF : {
                  id: VF,
                  pet: null,
                  aura: null,
                  opacity: 1
                },
                EF = pF.has(VF) ? UF : null,
                uF = NF.has(VF) ? ZF : null;
              var vF, QF, MF;
              (null === (JF = yF.pet) || void 0 === JF ? void 0 : JF.name) !== EF ? (null === (vF = yF.pet) || void 0 === vF || vF.dispose(), yF.pet = null === EF ? null : new TF(FF, VF, EF)) : null === (QF = yF.pet) || void 0 === QF || QF.refreshNametag(), null === (GF = yF.pet) || void 0 === GF || GF.wearOver(HF), null === (eF = yF.pet) || void 0 === eF || eF.allowTrail(rF.has(VF)), (null === (bF = yF.aura) || void 0 === bF ? void 0 : bF.name) !== uF && (null === (MF = yF.aura) || void 0 === MF || MF.stop(), yF.aura = null === uF ? null : new LL(FF, uF)), (yF.pet || yF.aura) && (LF.set(VF, yF), AF.add(VF))
            }
            for (const [FF, VF] of LF) AF.has(FF) || (HF(VF), LF.delete(FF));
            ZF = !0
          }(AF.cameraPosition)), uF.dt = CF, uF.timeS = EF, pF = 0;
          for (const FF of LF.values()) NF(FF, AF);
          ZF && (ZF = !1, (0, mF.e)(UF, pF))
        },
        onClose() {
          for (const FF of LF.values()) HF(FF);
          LF.clear()
        }
      }
    }
    var AL = yF(12769),
      CL = yF(9693),
      JL = yF(9793),
      GL = yF(65262),
      eL = yF(1745),
      bL = yF(2618),
      vL = yF(15),
      QL = yF(2669),
      ML = yF(1842),
      wL = yF(42444),
      aL = yF(2611),
      RL = yF(1715),
      qL = yF(22),
      gL = yF(36);
    const fL = 10,
      tL = "glassJoinCount",
      XL = "glassCrouchTipSeen",
      kL = 5e3,
      PL = 2e3,
      nL = 3,
      IL = 3e5;
    let DL = !1,
      WL = null,
      KL = !1,
      cL = 0;

    function mL() {
      return DL || !0 !== gL.g.getItem(XL) || (DL = !0), DL
    }

    function hL() {
      DL = !0, gL.g.setItem(XL, !0)
    }

    function zL(FF) {
      mL() || ("separate" !== FF ? (WL ??= Number(gL.g.getItem(tL)) || 0, WL < fL && (WL++, gL.g.setItem(tL, WL)), WL < fL || KL || !1 === QL.c.values.canCrouch || BL() || (KL = !0, (0, RL.n)(eL.y, {
        maxAgeMs: IL
      }).then((FF => {
        !0 !== FF || mL() || BL() ? KL = !1 : function() {
          if (function() {
              if (vL.b.get("isTouchScreen")) return qL.j.Hr("showBottomMessage", {
                message: [{
                  translationKey: "glassTip:crouchTouch"
                }],
                timeoutLength: kL,
                type: "Warning",
                raised: !0
              }), (0, wL.d)(kL), !0;
              const FF = function() {
                var FF;
                if ((0, ML.m)()) return "";
                const LF = null === (FF = aL.x.crouch) || void 0 === FF ? void 0 : FF.find((FF => !(0, bL.d)(FF) && "ControlLeft" !== FF && "ControlRight" !== FF));
                return (0, aL.n)(null !== LF && void 0 !== LF ? LF : (0, aL.p)("crouch"))
              }();
              return qL.j.Hr("showBottomMessage", {
                message: [FF ? {
                  translationKey: "glassTip:crouchKey",
                  params: {
                    key: FF
                  }
                } : {
                  translationKey: "glassTip:crouch"
                }],
                timeoutLength: kL,
                type: "Warning"
              }), !1
            }()) {
            const FF = (0, qL.l)("showBottomMessage", (() => {
                clearTimeout(LF), FF(), (0, wL.d)(0)
              })),
              LF = setTimeout(FF, kL)
          }
          const FF = (0, qL.l)("showBottomMessage", (() => {
              clearTimeout(LF), FF(), cL++, cL >= nL && hL(), KL = !1
            })),
            LF = setTimeout((() => {
              FF(), BL() || hL(), KL = !1
            }), PL)
        }()
      })))) : hL())
    }

    function BL() {
      return vL.b.get("isUiHiddenByCamera") || vL.b.get("isUiHiddenByPostMatch")
    }

    function oL(FF) {
      let LF;
      return {
        onCreate(FF) {
          LF = FF
        },
        onPlayerChangeBlock(yF, EF, VF, UF, ZF, pF) {
          var uF, HF;
          if (yF !== FF) return;
          const NF = null === (uF = CL.f[pF]) || void 0 === uF || null === (HF = uF.meta) || void 0 === HF ? void 0 : HF.rootName;
          if (void 0 === NF || !(0, JL.t)(NF, CL.f)) return;
          if (pF === (0, JL.u)(NF)) return void zL("separate");
          const rF = (0, CL.i)(pF),
            AF = (0, GL.b)(rF);
          JL.g.some(((FF, yF) => {
            let [ZF, pF, uF] = FF;
            const HF = LF.getBlockId(EF + ZF, VF + pF, UF + uF);
            return 0 !== (AF & 1 << yF) && (0, GL.s)(rF, HF) && 0 !== ((0, GL.b)(HF) & 1 << (0, JL.m)(yF))
          })) && zL("joined")
        }
      }
    }
    const sL = "skyblockLoot",
      SL = "autoPickupClick";
    var lL = yF(2266);

    function OL(FF, LF) {
      return [{
        timeFraction: 0,
        minColor: [255 * FF[0], 255 * FF[1], 255 * FF[2], 1],
        maxColor: [255 * LF[0], 255 * LF[1], 255 * LF[2], 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }]
    }
    const jL = [0, 0, 0],
      YL = {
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
        dir1: jL,
        dir2: jL,
        blendMode: UF.c.OneOne
      },
      xL = {
        ...YL,
        colorGradients: OL([1, .88, .38], [1, .65, .15])
      },
      TL = {
        ...YL,
        colorGradients: OL([.55, .95, 1], [.9, 1, 1])
      },
      iL = [.5, .5, .5],
      dL = {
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
        colorGradients: OL([1, .12, .12], [1, .35, .2]),
        blendMode: UF.c.OneOne
      };
    class Fy {
      constructor() {
        this.drops = new Map
      }
      Ir(FF, LF) {
        if ("overflowFlash" === LF.kind) {
          const [yF, EF, VF] = LF.position, UF = FF.createParticles(dL, {
            pos: [yF, EF, VF],
            half: iL
          });
          return UF.emit(18), void UF.stop()
        }
        this.drops.has(LF.itemId) || this.drops.set(LF.itemId, {
          owner: LF.owner,
          cosmetic: LF.cosmetic,
          pickupDelayCleared: !1,
          seen: !1,
          markedAt: performance.now(),
          lastMovingAt: 0,
          lastPosition: [0, 0, 0],
          particles: null
        })
      }
      Kr(FF) {
        if (0 === this.drops.size) return;
        const LF = performance.now(),
          yF = FF.getCameraPosition();
        let EF = 0;
        for (const UF of this.drops.values()) null !== UF.particles && EF++;
        for (const [UF, ZF] of this.drops) {
          const pF = FF.getPositionView(UF);
          if (null === pF) {
            var VF;
            if (ZF.seen || LF - ZF.markedAt > 5e3) null !== ZF.particles && EF--, null === (VF = ZF.particles) || void 0 === VF || VF.stop(), this.drops.delete(UF);
            continue
          }
          ZF.cosmetic || !FF.isLocalPlayer(ZF.owner) || ZF.pickupDelayCleared || (FF.clearPickupDelay(UF), ZF.pickupDelayCleared = !0);
          const uF = ZF.lastPosition,
            HF = ZF.seen && (pF[0] - uF[0]) ** 2 + (pF[1] - uF[1]) ** 2 + (pF[2] - uF[2]) ** 2 > 4e-4,
            NF = (pF[0] - yF[0]) ** 2 + (pF[1] - yF[1]) ** 2 + (pF[2] - yF[2]) ** 2 < 2025;
          ZF.seen = !0, uF[0] = pF[0], uF[1] = pF[1], uF[2] = pF[2], HF && (ZF.lastMovingAt = LF), null !== ZF.particles && (!NF || LF - ZF.lastMovingAt > 500) && (ZF.particles.stop(), ZF.particles = null, EF--), HF && NF && null === ZF.particles && EF < 32 && (ZF.particles = FF.createParticles(ZF.cosmetic ? TL : xL, {
            pos: pF
          }), EF++), null !== ZF.particles && (ZF.particles.moveTo(pF), ZF.particles.setEmitRate(HF ? 12 : 0)), !HF && null === ZF.particles && LF - Math.max(ZF.lastMovingAt, ZF.markedAt) > 2e3 && this.drops.delete(UF)
        }
      }
      dispose() {
        for (const LF of this.drops.values()) {
          var FF;
          null === (FF = LF.particles) || void 0 === FF || FF.stop()
        }
        this.drops.clear()
      }
    }
    const Ly = new Set;

    function yy() {
      let FF;
      const LF = new Fy;
      return {
        onCreate(LF) {
          FF = LF
        },
        onReceivedMessageFromServer(yF, EF) {
          if (yF === sL) LF.Ir(FF, EF);
          else if (yF === SL) {
            const FF = EF,
              LF = `${FF.id}|${FF.value}`;
            Ly.has(LF) || (Ly.add(LF), (0, lL.d)({
              id: FF.id,
              value: FF.value
            }))
          }
        },
        Kr() {
          LF.Kr(FF)
        },
        onClose() {
          LF.dispose()
        }
      }
    }
    var Ey = yF(65265),
      Vy = yF(42690);
    const Uy = "worldBuilderSelection";
    var Zy = yF(65278),
      py = yF(65283);
    const uy = .06,
      Hy = .02,
      Ny = {
        rgb: [1, 1, 1],
        alpha: .8,
        onTop: !0
      },
      ry = {
        rgb: [1, 1, 1],
        alpha: .06
      },
      Ay = (Zy.k + Hy) / Zy.k,
      Cy = (0, Zy.c)().map((FF => {
        let [LF, yF, EF, VF, UF, ZF] = FF;
        return [LF * Ay, yF * Ay, EF * Ay, VF * Ay, UF * Ay, ZF * Ay]
      })),
      Jy = [{
        rgb: [1, .45, .35],
        alpha: Zy.o
      }, {
        rgb: [.35, .65, 1],
        alpha: Zy.o
      }];

    function Gy() {
      let FF, LF = [];
      const yF = [null, null];

      function VF(LF, EF) {
        const VF = yF[LF];
        null !== VF ? FF.setGameMesh(VF, EF ? {
          anchor: EF,
          visible: !0
        } : {
          visible: !1
        }) : EF && (yF[LF] = (0, py.q)(FF, Cy, Jy[LF], EF))
      }
      return {
        onCreate(LF) {
          FF = LF
        },
        onReceivedMessageFromServer(yF, UF) {
          yF === Uy && function(yF) {
            let [UF, ZF] = yF;
            for (const EF of LF) FF.disposeGameMesh(EF);
            if (LF = [], UF && ZF) {
              const {
                low: yF,
                high: VF
              } = (0, EF.Kb)(UF, ZF), pF = [VF[0] + 1, VF[1] + 1, VF[2] + 1], uF = [(yF[0] + pF[0]) / 2, (yF[1] + pF[1]) / 2, (yF[2] + pF[2]) / 2], HF = [pF[0] - yF[0] + 2 * Hy, pF[1] - yF[1] + 2 * Hy, pF[2] - yF[2] + 2 * Hy];
              LF = [(0, py.m)(FF, [
                [uF, HF]
              ], ry), (0, py.m)(FF, (0, py.r)(yF, pF, uy), Ny)]
            }
            VF(0, UF), VF(1, (0, Vy.d)(UF, ZF) ? null : ZF)
          }(UF)
        }
      }
    }

    function ey(FF, LF, yF, EF) {
      return {
        cosmeticCompanions: rL(),
        dialogue: MF(EF.localPlayerId),
        fishing: bF(EF.localPlayerId),
        furnaceSmoke: KF(),
        glassCrouchTip: oL(EF.localPlayerId),
        ironChest: VF(),
        lavaParticles: (0, Ey.e)(EF.localPlayerId),
        localBlockBroken: (0, AL.d)(),
        magnetLoot: yy(),
        worldBuilderSelection: Gy()
      }
    }

    function by(FF, LF) {
      for (const VF of [FF, ...null !== LF && void 0 !== LF ? LF : []]) try {
        var yF;
        null === VF || void 0 === VF || null === (yF = VF.onClose) || void 0 === yF || yF.call(VF)
      } catch (EF) {
        console.error("Error in client onClose callback", EF)
      }
    }
  },
  65283: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => uF,
      f: () => ZF,
      j: () => pF,
      l: () => HF,
      m: () => rF,
      q: () => AF,
      r: () => NF
    });
    const EF = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      VF = [0, 1, 2, 0, 2, 3],
      UF = [4, 5];

    function ZF(FF, LF, yF, EF, VF) {
      for (let ZF = 0; ZF < 6; ZF++) UF.includes(ZF) === VF && CF(FF, LF, yF, EF, ZF)
    }

    function pF(FF, LF, yF, EF) {
      for (let VF = 0; VF < 6; VF++) CF(FF, LF, yF, EF, VF)
    }

    function uF(FF, LF, yF, EF, VF) {
      for (let UF = 0; UF < 3; UF++) {
        const [ZF, uF] = [(UF + 1) % 3, (UF + 2) % 3];
        for (const HF of [-1, 1])
          for (const NF of [-1, 1]) {
            const rF = [yF[0], yF[1], yF[2]];
            rF[ZF] += HF * EF[ZF] / 2, rF[uF] += NF * EF[uF] / 2;
            const AF = [VF, VF, VF];
            AF[UF] = EF[UF] + VF, pF(FF, LF, rF, AF)
          }
      }
    }

    function HF(FF, LF, yF, UF, ZF) {
      for (let pF = 0; pF < 6; pF++)
        for (const uF of [0, 1]) {
          const [HF, NF, rF] = [uF + 2, uF + 1, (uF + 3) % 4], AF = FF.length / 3;
          for (const [LF, VF] of [
              [uF, NF],
              [HF, NF],
              [HF, rF],
              [uF, rF]
            ])
            for (let uF = 0; uF < 3; uF++) {
              const HF = EF[3 * (4 * pF + LF) + uF],
                NF = EF[3 * (4 * pF + VF) + uF];
              FF.push((HF + (NF - HF) * ZF) * UF / 2 + yF[uF])
            }
          for (const FF of VF) LF.push(AF + FF)
        }
    }

    function NF(FF, LF, yF) {
      const EF = [LF[0] - FF[0], LF[1] - FF[1], LF[2] - FF[2]],
        VF = [(FF[0] + LF[0]) / 2, (FF[1] + LF[1]) / 2, (FF[2] + LF[2]) / 2],
        UF = [];
      for (let ZF = 0; ZF < 3; ZF++) {
        const pF = (ZF + 1) % 3,
          uF = (ZF + 2) % 3;
        for (const HF of [FF[pF], LF[pF]])
          for (const NF of [FF[uF], LF[uF]]) {
            const FF = [0, 0, 0],
              LF = [yF, yF, yF];
            FF[ZF] = VF[ZF], LF[ZF] = EF[ZF] + yF, FF[pF] = HF, FF[uF] = NF, UF.push([FF, LF])
          }
      }
      return UF
    }

    function rF(FF, LF, yF) {
      const EF = LF[0][0],
        VF = [],
        UF = [];
      for (const [ZF, uF] of LF) pF(VF, UF, [ZF[0] - EF[0], ZF[1] - EF[1], ZF[2] - EF[2]], uF);
      return FF.createGameMesh({
        positions: VF,
        indices: UF
      }, yF, EF)
    }

    function AF(FF, LF, yF, EF) {
      const VF = [],
        UF = [];
      for (const [ZF, uF, HF, NF, rF, AF] of LF) pF(VF, UF, [NF + .5, rF + .5, AF + .5], [ZF, uF, HF]);
      return FF.createGameMesh({
        positions: VF,
        indices: UF
      }, yF, EF)
    }

    function CF(FF, LF, yF, UF, ZF) {
      let [pF, uF, HF] = yF, [NF, rF, AF] = UF;
      const CF = FF.length / 3;
      for (let VF = 4 * ZF; VF < 4 * ZF + 4; VF++) FF.push(EF[3 * VF] * NF / 2 + pF, EF[3 * VF + 1] * rF / 2 + uF, EF[3 * VF + 2] * AF / 2 + HF);
      for (const EF of VF) LF.push(CF + EF)
    }
  },
  12769: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => UF,
      e: () => VF
    });
    var EF = yF(22);
    const VF = "localBlockBroken";

    function UF() {
      return {
        onPlayerChangeBlock(FF, LF, yF, UF, ZF, pF) {
          "Air" === pF && EF.j.Hr(VF)
        }
      }
    }
  },
  42690: (FF, LF, yF) => {
    function EF(FF, LF) {
      return null === FF || null === LF ? FF === LF : FF[0] === LF[0] && FF[1] === LF[1] && FF[2] === LF[2]
    }

    function VF(FF) {
      return [FF[0] + .5, FF[1] + .5, FF[2] + .5]
    }
    yF.d(LF, {
      c: () => VF,
      d: () => EF
    })
  },
  65262: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => HF,
      c: () => NF,
      g: () => AF,
      j: () => rF,
      l: () => CF,
      n: () => uF,
      p: () => JF,
      s: () => GF
    });
    var EF = yF(9693),
      VF = yF(9793),
      UF = yF(9796);
    let ZF;

    function pF() {
      if (ZF) return ZF;
      let FF = 0;
      for (const VF of Object.keys(EF.f)) FF = Math.max(FF, EF.f[VF].id);
      const LF = {
          rootOf: new Uint16Array(FF + 1),
          maskOf: new Int8Array(FF + 1).fill(-1),
          variants: new Map,
          paneAxisOf: new Uint8Array(FF + 1),
          paneRootOf: new Uint16Array(FF + 1),
          paneArmsOf: new Uint8Array(FF + 1),
          paneVariants: new Map,
          lookOf: new Uint16Array(FF + 1)
        },
        yF = (FF, yF, VF, ZF, pF, uF) => {
          const HF = (0, EF.i)(pF);
          LF.paneAxisOf[HF] = VF, LF.paneRootOf[HF] = FF, VF === UF.k && (LF.paneArmsOf[HF] = ZF & UF.b), LF.lookOf[HF] = yF, uF && (LF.rootOf[HF] = FF, LF.maskOf[HF] = ZF);
          let NF = LF.paneVariants.get(FF);
          NF || (NF = [], LF.paneVariants.set(FF, NF)), NF[64 * (VF - 1) + ZF] = HF
        };
      for (const ZF of Object.keys(EF.f)) {
        const FF = EF.f[ZF];
        if (Number.isNaN(Number(ZF)) && "" === FF.meta.metaStr)
          if ((0, VF.t)(ZF, EF.f)) {
            const pF = [];
            for (let yF = 0; yF <= VF.c; yF++) {
              const UF = (0, EF.i)((0, VF.p)(ZF, yF));
              pF.push(UF), LF.rootOf[UF] = FF.id, LF.maskOf[UF] = yF, UF !== FF.id && 0 !== yF && (LF.lookOf[UF] = FF.id)
            }
            LF.variants.set(FF.id, pF);
            const uF = (0, EF.i)((0, UF.M)(ZF), !0);
            if (null !== uF) {
              for (const LF of [UF.f, UF.e])
                for (const EF of (0, UF.J)(LF)) yF(uF, FF.id, LF, EF, (0, UF.R)((0, UF.M)(ZF), LF, EF), !0);
              for (const LF of UF.i)
                for (const EF of UF.n) {
                  const VF = LF | EF;
                  yF(uF, FF.id, UF.k, VF, (0, UF.R)((0, UF.M)(ZF), UF.k, VF), !0)
                }
            }
          } else if ((0, UF.S)(ZF)) {
          const LF = (0, UF.M)(ZF),
            VF = (0, EF.i)(LF, !0);
          if (null !== VF) {
            for (const EF of [UF.f, UF.e]) yF(VF, FF.id, EF, 0, (0, UF.U)(LF, EF), !1);
            for (const EF of UF.i) {
              const ZF = (0, UF.U)(LF, UF.k, EF);
              yF(VF, FF.id, UF.k, EF, ZF, !1)
            }
          }
        }
      }
      return ZF = LF, LF
    }

    function uF(FF) {
      return pF().rootOf[FF] || void 0
    }

    function HF(FF) {
      var LF;
      return null !== (LF = pF().maskOf[FF]) && void 0 !== LF ? LF : -1
    }

    function NF(FF) {
      var LF;
      return null !== (LF = pF().paneAxisOf[FF]) && void 0 !== LF ? LF : 0
    }

    function rF(FF) {
      return pF().paneRootOf[FF] || void 0
    }

    function AF(FF) {
      var LF;
      return null !== (LF = pF().paneArmsOf[FF]) && void 0 !== LF ? LF : 0
    }

    function CF(FF, LF, yF) {
      var EF;
      const VF = 0 === (yF & ~(LF === UF.k ? 63 : (0, UF.H)(LF))) ? null === (EF = pF().paneVariants.get(FF)) || void 0 === EF ? void 0 : EF[64 * (LF - 1) + yF] : void 0;
      if (void 0 === VF) throw new Error(`No glass pane variant of ${FF} across ${LF} with joins ${yF}`);
      return VF
    }

    function JF(FF, LF) {
      const yF = uF(FF),
        EF = NF(FF);
      if (void 0 === yF) throw new Error(`${FF} is no connected glass`);
      return 0 === EF ? function(FF, LF) {
        var yF;
        const EF = null === (yF = pF().variants.get(FF)) || void 0 === yF ? void 0 : yF[LF];
        if (void 0 === EF) throw new Error(`No connected glass variant of ${FF} with joins ${LF}`);
        return EF
      }(yF, LF) : CF(yF, EF, LF)
    }

    function GF(FF, LF) {
      const yF = uF(FF),
        EF = NF(FF);
      return void 0 !== yF && EF !== UF.k && uF(LF) === yF && NF(LF) === EF
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);