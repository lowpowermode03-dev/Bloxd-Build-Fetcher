export const id = 36;
export const ids = [36];
export const modules = {
  42822: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => VK,
      c: () => rK
    });
    var pK = iK(59),
      aK = iK(29),
      AK = iK(1966);
    const XK = "crouchKeyHint";

    function VK(KK) {
      aK.m.OU(XK, KK)
    }

    function rK() {
      const [KK, wK] = (0, pK.useState)(!1), iK = (0, pK.useRef)(null);
      return (0, AK.f)("crouchKeyHint", (KK => {
        null !== iK.current && clearTimeout(iK.current), wK(KK > 0), iK.current = KK > 0 ? setTimeout((() => {
          wK(!1)
        }), KK) : null
      })), (0, pK.useEffect)((() => () => {
        null !== iK.current && clearTimeout(iK.current)
      }), []), KK
    }
  },
  66027: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => QK,
      h: () => pK,
      k: () => VK,
      o: () => aK,
      p: () => XK
    });
    const pK = 1.001,
      aK = .501,
      AK = .025,
      XK = .75;
    const VK = .08,
      rK = 4;

    function QK() {
      const KK = aK,
        wK = AK,
        iK = KK - wK / 2,
        pK = (2 * KK - 2 * wK) / (2 * rK - 1),
        XK = [];
      for (const aK of [-iK, iK])
        for (const AK of [-iK, iK])
          for (let iK = 0; iK < rK; iK++) {
            const VK = -KK + wK + pK * (2 * iK + .5);
            XK.push([pK, wK, wK, VK, aK, AK]), XK.push([wK, pK, wK, aK, VK, AK]), XK.push([wK, wK, pK, aK, AK, VK])
          }
      for (const aK of [-iK, iK])
        for (const KK of [-iK, iK])
          for (const pK of [-iK, iK]) XK.push([wK, wK, wK, aK, KK, pK]);
      return XK
    }
  },
  55241: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => AK,
      e: () => XK
    });
    var pK = iK(4738);

    function aK(KK) {
      return void 0 === KK ? void 0 : [KK[0], KK[1], KK[2]]
    }

    function AK(KK) {
      const wK = KK.particles;
      return {
        opts: {
          texture: wK.texture,
          capacity: wK.capacity,
          minLifeTime: wK.minLifeTime,
          maxLifeTime: wK.maxLifeTime,
          minSize: wK.minSize,
          maxSize: wK.maxSize,
          minEmitPower: wK.minEmitPower,
          maxEmitPower: wK.maxEmitPower,
          emitRate: wK.emitRate,
          gravity: aK(wK.gravity),
          dir1: aK(wK.dir1),
          dir2: aK(wK.dir2),
          colorGradients: wK.colorGradients,
          blendMode: wK.blendMode
        },
        half: [wK.width / 2, wK.height / 2, wK.depth / 2]
      }
    }

    function XK(KK, wK) {
      const iK = iK => {
        switch (KK.blendMode) {
          case pK.d.OneOne:
            return [iK[0] * wK, iK[1] * wK, iK[2] * wK, iK[3]];
          case pK.d.Multiply:
            return [255 - (255 - iK[0]) * wK, 255 - (255 - iK[1]) * wK, 255 - (255 - iK[2]) * wK, iK[3]];
          default:
            return [iK[0], iK[1], iK[2], iK[3] * wK]
        }
      };
      return {
        ...KK,
        colorGradients: KK.colorGradients.map((KK => ({
          ...KK,
          minColor: iK(KK.minColor),
          ...KK.maxColor && {
            maxColor: iK(KK.maxColor)
          }
        })))
      }
    }
  },
  8703: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => WK,
      d: () => UK
    });
    var pK = iK(8708),
      aK = iK(26);
    const AK = .25,
      XK = .85,
      VK = .02,
      rK = .01;

    function QK(KK, wK, iK, pK, aK, AK, VK) {
      const {
        waveform: rK,
        pitchHz: QK,
        attackMs: WK,
        releaseMs: UK,
        lowpassHz: vK
      } = iK, sK = aK + pK.durationMs / 1e3, jK = QK * 2 ** (pK.semitones / 12), tK = KK.createOscillator();
      tK.type = rK, tK.frequency.setValueAtTime(jK, aK), tK.frequency.exponentialRampToValueAtTime(jK * 2 ** (pK.glideSemitones / 12), sK);
      const RK = aK + Math.min(WK, pK.durationMs) / 1e3,
        cK = KK.createGain();
      cK.gain.setValueAtTime(0, aK), cK.gain.linearRampToValueAtTime(AK, RK), cK.gain.linearRampToValueAtTime(AK * XK, Math.max(RK, sK - UK / 1e3)), cK.gain.linearRampToValueAtTime(0, sK);
      const PK = [tK];
      if (null !== vK) {
        const wK = KK.createBiquadFilter();
        wK.type = "lowpass", wK.frequency.value = vK, PK.push(wK)
      }
      PK.push(cK, wK);
      for (let XK = 1; XK < PK.length; XK++) PK[XK - 1].connect(PK[XK]);
      return tK.onended = () => {
        for (const KK of PK.slice(0, -1)) KK.disconnect();
        VK()
      }, tK.start(aK), tK.stop(sK), tK
    }

    function WK(KK, wK, iK, pK, aK, XK) {
      if (0 === pK.length) return XK(), () => {};
      const WK = AK * iK.volume * aK,
        UK = KK.createGain();
      UK.connect(wK);
      const vK = KK.currentTime + VK,
        sK = new Set;
      for (const AK of pK) {
        const wK = QK(KK, UK, iK, AK, vK + AK.atMs / 1e3, WK * AK.level, (() => {
          sK.delete(wK), 0 === sK.size && (UK.disconnect(), XK())
        }));
        sK.add(wK)
      }
      return () => {
        const wK = KK.currentTime;
        UK.gain.setTargetAtTime(0, wK, rK);
        for (const KK of sK) try {
          KK.stop(wK + 5 * rK)
        } catch {}
      }
    }

    function UK(KK, wK) {
      var iK;
      const AK = pK.Howler.ctx,
        XK = pK.Howler.masterGain;
      if (!AK || !XK || !aK.e.get("soundOnFromAd")) return () => {};
      const VK = pK.Howler;
      return null === (iK = VK._autoResume) || void 0 === iK || iK.call(VK), WK(AK, XK, KK, wK, aK.e.get("soundVolume"), (() => {
        var KK;
        null === (KK = VK._autoSuspend) || void 0 === KK || KK.call(VK)
      }))
    }
  },
  66006: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      closeClientGame: () => ui,
      createDefaultClientPlugins: () => Pi
    });
    var pK = iK(146);

    function aK() {
      let KK;
      return {
        onCreate(wK) {
          KK = wK
        },
        altVetoBlocks: ["Iron Chest"],
        onPlayerAttemptAltAction(wK, iK, aK, AK, XK, VK) {
          var rK, QK;
          if ("Iron Chest" !== KK.getMetaInfo(XK).rootName) return;
          if (!KK.hasEffect(wK, "Thief")) return;
          const WK = KK.getBlockData(iK, aK, AK);
          return KK.getPlayerDbId(wK) !== (null === WK || void 0 === WK || null === (rK = WK.persisted) || void 0 === rK || null === (QK = rK.shared) || void 0 === QK ? void 0 : QK.ownerDbId) ? (KK.sendMessage(wK, [{
            str: {
              translationKey: "ironChest:thievesCannotOpen"
            },
            style: {
              color: pK.r.redUiText
            }
          }]), "preventAction") : void 0
        }
      }
    }
    var AK = iK(4738),
      XK = iK(722);
    const VK = 8.4,
      rK = 1e-4,
      QK = .15,
      WK = .04,
      UK = [.12, .04, .12],
      vK = 26,
      sK = {
        texture: "fishingFishSilhouette",
        mipmaps: !1,
        capacity: 1,
        minLifeTime: rK,
        maxLifeTime: rK,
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
        blendMode: AK.d.Standard
      },
      jK = {
        texture: "bubble",
        mipmaps: !1,
        capacity: 96,
        minLifeTime: .3,
        maxLifeTime: .65,
        minSize: .08,
        maxSize: .19,
        minEmitPower: .2,
        maxEmitPower: .55,
        emitRate: vK,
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
        blendMode: AK.d.Standard
      },
      tK = [0, 0, 0],
      RK = [0, 0, 0];

    function cK(KK) {
      const wK = new Map;
      let iK = null;

      function pK(KK) {
        var wK, iK;
        null === (wK = KK.bubbles) || void 0 === wK || wK.stop(), null === (iK = KK.fish) || void 0 === iK || iK.stop()
      }

      function aK(iK) {
        if (!iK.readDrawnPosition(KK, RK)) {
          for (const KK of wK.values()) {
            var pK;
            null === (pK = KK.bubbles) || void 0 === pK || pK.setEmitRate(0)
          }
          return
        }
        const aK = performance.now();
        for (const [KK, XK] of wK) {
          var AK;
          if (null === (AK = XK.bubbles) || void 0 === AK || AK.setEmitRate(0), !iK.readDrawnPosition(KK, tK)) continue;
          if (!((tK[0] - RK[0]) ** 2 + (tK[1] - RK[1]) ** 2 + (tK[2] - RK[2]) ** 2 < 900)) continue;
          const wK = Math.max(0, XK.biteAt - aK),
            pK = XK.approachDurationMs > 0 ? Math.min(1, 1 - wK / XK.approachDurationMs) : 1,
            rK = (XK.approachDurationMs - wK) / 1e3,
            cK = XK.phase + .25 * Math.sin(1.7 * rK + XK.phase),
            PK = Math.min(XK.approachDurationMs / 3e3 * 2.8, VK) * (1 - pK) * (1 + .15 * Math.sin(2.1 * rK + XK.phase)),
            uK = Math.min(1, 4 * (1 - pK)),
            YK = (.45 * Math.sin(4.1 * rK + XK.phase) + .18 * Math.sin(9.7 * rK + 2 * XK.phase)) * uK,
            qK = tK[0] + Math.cos(cK) * PK - Math.sin(cK) * YK,
            gK = Math.ceil(XK.surfaceY),
            IK = tK[2] + Math.sin(cK) * PK + Math.cos(cK) * YK,
            {
              fishAt: LK,
              bubblesAt: HK
            } = XK;
          LK[0] = HK[0] = qK, LK[1] = gK + QK, HK[1] = gK + WK, LK[2] = HK[2] = IK, XK.fish ??= iK.createParticles(sK, {
            pos: LK
          }), XK.fish.moveTo(LK), XK.fish.emit(1), XK.bubbles ??= iK.createParticles(jK, {
            pos: HK,
            half: UK
          }), XK.bubbles.moveTo(HK), XK.bubbles.setEmitRate(vK + 32 * (.5 + .5 * Math.sin(9 * rK + XK.phase)) ** 4 + 13 * pK)
        }
      }
      return {
        onCreate(KK) {
          iK = KK
        },
        onAfterRender() {
          iK && aK(iK)
        },
        onClose() {
          for (const KK of wK.values()) pK(KK);
          wK.clear(), iK = null
        },
        onReceivedMessageFromServer(KK, iK) {
          if (KK !== XK.B) return;
          const {
            hookId: aK,
            waiting: AK
          } = iK;
          if (AK) wK.has(aK) || wK.set(aK, {
            bubbles: null,
            fish: null,
            fishAt: [0, 0, 0],
            bubblesAt: [0, 0, 0],
            biteAt: performance.now() + AK.remainingMs,
            approachDurationMs: AK.durationMs,
            surfaceY: AK.surfaceY,
            phase: Math.random() * Math.PI * 2
          });
          else {
            const KK = wK.get(aK);
            KK && pK(KK), wK.delete(aK)
          }
        }
      }
    }
    var PK = iK(8703),
      uK = iK(8691);

    function YK(KK) {
      let wK, iK = null,
        pK = null;
      const aK = () => {
        var KK;
        null === (KK = pK) || void 0 === KK || KK(), pK = null
      };
      return {
        onCreate(pK) {
          wK = pK, iK = wK.getClientOption(KK, "dialogue")
        },
        onAfterRender() {
          if (!wK) return;
          const AK = wK.getClientOption(KK, "dialogue");
          if (AK === iK) return;
          if (iK = AK, aK(), !AK || !1 === AK.animateIn) return;
          const {
            plan: XK,
            synth: VK
          } = (0, uK.f)(AK);
          VK && (pK = (0, PK.d)(VK, XK.blips))
        },
        onClose: aK
      }
    }
    var qK = iK(10715),
      gK = iK(66010);
    const IK = [
        [-.3125, -.25],
        [.3125, -.25],
        [.3125, .25],
        [-.3125, .25]
      ],
      LK = [0, 1 / 3, 1, 1 / 3, 1, 0, 0, 0],
      HK = [0, 1, 2, 0, 2, 3];

    function hK(KK, wK, iK) {
      var pK;
      let [aK, AK, XK] = wK;
      if (KK.hasPackModel("Furnace")) return null;
      const VK = ((null !== (pK = KK.getMetaInfo(iK).rot) && void 0 !== pK ? pK : 1) - 1) * Math.PI / 2,
        rK = Math.PI + VK,
        QK = Math.cos(rK),
        WK = Math.sin(rK),
        UK = [];
      for (const [jK, tK] of IK) UK.push(jK * QK, tK, -jK * WK);
      const vK = {
          positions: UK,
          indices: HK,
          uvs: LK
        },
        sK = [aK + .5 + .51 * Math.sin(VK), AK + .375, XK + .5 + .51 * Math.cos(VK)];
      return KK.createGameMesh(vK, {
        kind: "furnaceFire"
      }, sK)
    }

    function NK(KK) {
      return Math.floor(KK / 200) % 3
    }

    function bK(KK, wK, iK) {
      KK.setGameMesh(wK, {
        uvOffset: [0, iK / 3]
      })
    }
    const CK = [.12, .025, .12],
      DK = qK.e,
      JK = [{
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
          blendMode: AK.d.Standard,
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
          blendMode: AK.d.Add,
          soft: !1
        },
        perSecond: 6
      }];

    function MK(KK, wK) {
      var iK;
      const pK = KK.getMetaInfo(wK);
      return "Furnace" === pK.rootName ? null !== (iK = pK.rot) && void 0 !== iK ? iK : 1 : null
    }
    class OK {
      constructor() {
        this.puffers = null, this.smokes = [], this.renderFrame = 0, this.shownFireFrame = -1, this.centre = [0, 0, 0]
      }
      start(KK, wK) {
        const iK = KK.getBlockId(wK[0], wK[1], wK[2]),
          pK = MK(KK, iK);
        if (null === pK) return;
        const aK = performance.now();
        let AK = this.smokes.find((KK => KK.pos[0] === wK[0] && KK.pos[1] === wK[1] && KK.pos[2] === wK[2] && KK.rot === pK));
        if (AK || (AK = {
            pos: [wK[0], wK[1], wK[2]],
            rot: pK,
            endMs: aK,
            lastBurstMs: -1 / 0,
            pending: new Array(JK.length).fill(0),
            fire: hK(KK, wK, iK)
          }, this.smokes.push(AK), null !== AK.fire && (bK(KK, AK.fire, NK(aK)), this.shownFireFrame = -1)), AK.endMs = aK + DK, this.smokes.length > 4) {
          const wK = this.smokes.reduce(((KK, wK) => wK.endMs < KK.endMs ? wK : KK));
          dK(KK, wK), this.smokes.splice(this.smokes.indexOf(wK), 1)
        }
        aK - AK.lastBurstMs >= 300 && (AK.lastBurstMs = aK, JK.forEach(((KK, wK) => {
          AK.pending[wK] += KK.style.count
        })))
      }
      onAfterRender(KK, wK) {
        if (0 === this.smokes.length) return;
        this.renderFrame++;
        const iK = performance.now();
        this.smokes = this.smokes.filter((wK => {
          const [pK, aK, AK] = wK.pos, XK = iK < wK.endMs && MK(KK, KK.getBlockId(pK, aK, AK)) === wK.rot;
          return XK || dK(KK, wK), XK
        }));
        const pK = NK(iK);
        if (pK !== this.shownFireFrame) {
          this.shownFireFrame = pK;
          for (const wK of this.smokes) null !== wK.fire && bK(KK, wK.fire, pK)
        }
        if (!KK.particlesEnabled()) {
          for (const KK of this.smokes) KK.pending.fill(0);
          return
        }
        const aK = Math.min(wK, 250) / 1e3;
        for (const AK of this.smokes) {
          const [wK, pK, XK] = AK.pos;
          if (0 !== KK.getBlockId(wK, pK + 1, XK)) {
            AK.pending.fill(0);
            continue
          }
          const VK = (AK.endMs - iK) / DK,
            rK = this.centre;
          rK[0] = wK + .5, rK[1] = pK + 1.275, rK[2] = XK + .5, JK.forEach(((wK, iK) => {
            AK.pending[iK] += wK.perSecond * VK * aK;
            const pK = Math.floor(AK.pending[iK]);
            pK > 0 && this.emit(KK, iK, rK, pK) && (AK.pending[iK] -= pK)
          }))
        }
      }
      dispose(KK) {
        for (const iK of this.smokes) dK(KK, iK);
        this.smokes = [];
        for (const iK of null !== (wK = this.puffers) && void 0 !== wK ? wK : []) {
          var wK;
          iK.dispose()
        }
        this.puffers = null
      }
      emit(KK, wK, iK, pK) {
        return this.puffers ??= JK.map((KK => {
          let {
            style: wK,
            perSecond: iK
          } = KK;
          const pK = (wK.count / .3 + iK) * wK.life[1];
          return new gK.f(wK, Math.ceil(4 * pK), CK)
        })), this.puffers[wK].emit(KK, iK, this.renderFrame, pK)
      }
    }

    function dK(KK, wK) {
      null !== wK.fire && (KK.disposeGameMesh(wK.fire), wK.fire = null)
    }

    function fK() {
      let KK;
      const wK = new OK;
      return {
        onCreate(wK) {
          KK = wK
        },
        onReceivedMessageFromServer(iK, pK) {
          iK === XK.F && wK.start(KK, pK)
        },
        onAfterRender(iK) {
          wK.onAfterRender(KK, iK)
        },
        onClose() {
          wK.dispose(KK)
        }
      }
    }
    var eK = iK(866),
      oK = iK(54857),
      FK = iK(39863),
      ZK = iK(137),
      xK = iK(3748),
      yK = iK(3806);
    const zK = {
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
      SK = ["hat", "head"];
    class mK {
      constructor() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        this.random = KK, this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          moving: !1,
          clip: void 0
        }, this.pD = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
      }
      step(KK) {
        var wK;
        const {
          feet: iK,
          heading: pK,
          tuning: aK
        } = KK, AK = Math.min(Math.max(KK.dt, 0), .1), {
          pose: XK,
          pD: VK,
          target: rK
        } = this;
        if (this.started && AK > 0) {
          const KK = Math.hypot(iK[0] - this.lastFeet[0], iK[1] - this.lastFeet[1], iK[2] - this.lastFeet[2]);
          this.speed += (KK / AK - this.speed) * Math.min(AK / .15, 1)
        }
        this.lastFeet[0] = iK[0], this.lastFeet[1] = iK[1], this.lastFeet[2] = iK[2];
        const QK = this.speed > .3;
        this.stillS = QK ? 0 : this.stillS + AK;
        const WK = this.stillS >= .6 && !this.tricking(aK) ? "perched" : "flying";
        "flying" === WK && "perched" === XK.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += AK, this.stepTrick(aK, "flying" === WK && QK && this.sinceTakeOffS >= .4, AK), XK.mode = WK, XK.moving = QK;
        const UK = Math.sin(pK),
          vK = Math.cos(pK);
        "perched" === WK ? (EK(rK, iK, aK.perchOffset, UK, vK), rK[1] += KK.headTopY - iK[1]) : (EK(rK, iK, aK.followOffset, UK, vK), rK[1] += function(KK, wK) {
          return KK.bobAmplitude * Math.sin(2 * Math.PI * KK.bobHz * wK)
        }(aK, KK.timeS));
        const {
          pos: sK
        } = XK, jK = Math.hypot(rK[0] - sK[0], rK[1] - sK[1], rK[2] - sK[2]);
        if (!this.started || jK > 8 || "perched" === WK && (this.perchLocked || jK < .05)) this.perchLocked = this.started && "perched" === WK, sK[0] = rK[0], sK[1] = rK[1], sK[2] = rK[2], VK[0] = VK[1] = VK[2] = 0;
        else {
          const KK = aK.followStiffness;
          for (let wK = 0; wK < 3; wK++) VK[wK] += (KK * KK * (rK[wK] - sK[wK]) - 2 * KK * VK[wK]) * AK, sK[wK] += VK[wK] * AK
        }
        const tK = pK + aK.yawOffset;
        var RK;
        return this.started ? XK.yaw += ((RK = tK - XK.yaw) - 2 * Math.PI * Math.round(RK / (2 * Math.PI))) * Math.min(8 * AK, 1) : XK.yaw = tK, this.started = !0, XK.seated = "perched" === WK && this.perchLocked, XK.clip = null === (wK = aK.clips) || void 0 === wK ? void 0 : wK[this.bp(WK, aK)], XK
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
      }
      tricking(KK) {
        return void 0 !== KK.trick && this.trickS < KK.trick.lengthS
      }
      stepTrick(KK, wK, iK) {
        var pK;
        this.trickS += iK;
        const {
          trick: aK
        } = KK;
        aK && void 0 !== (null === (pK = KK.clips) || void 0 === pK ? void 0 : pK.trick) && wK && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(aK)), this.untilTrickS -= iK, this.untilTrickS <= 0 && !this.tricking(KK) && (this.trickS = 0, this.untilTrickS = this.trickGap(aK)))
      }
      trickGap(KK) {
        let {
          minGapS: wK,
          maxGapS: iK
        } = KK;
        return wK + (iK - wK) * this.random()
      }
      bp(KK, wK) {
        return "perched" === KK ? this.perchLocked ? "perch" : "land" : this.tricking(wK) ? "trick" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function TK(KK, wK) {
      let iK = yK.f;
      for (const pK of SK) {
        const aK = KK[pK];
        if (void 0 === aK) continue;
        const AK = (0, ZK.b)(zK[pK], aK);
        void 0 !== AK && AK > iK && !GK((0, ZK.b)(xK.b[pK], aK), wK) && (iK = AK)
      }
      return (iK - yK.f) / 64
    }

    function GK(KK, wK) {
      var iK;
      const pK = null !== (iK = null === KK || void 0 === KK ? void 0 : KK.attachments) && void 0 !== iK ? iK : [];
      return pK.length > 0 && pK.every((KK => {
        var iK, pK;
        return null !== (iK = null === (pK = KK.hideOnArmourPartsEquip) || void 0 === pK ? void 0 : pK.some(wK)) && void 0 !== iK && iK
      }))
    }

    function EK(KK, wK, iK, pK, aK) {
      const [AK, XK, VK] = iK;
      KK[0] = wK[0] + AK * aK + VK * pK, KK[1] = wK[1] + XK, KK[2] = wK[2] - AK * pK + VK * aK
    }
    var kK = iK(55241);
    class lK {
      constructor(KK, wK, iK) {
        this.api = KK, this.wearer = wK, this.name = iK, this.model = null, this.madeFrom = null, this.perchedWith = null, this.motion = new mK, this.trail = void 0, this.trailAllowed = !1, this.shown = !1, this.raised = 0, this.rise = 0, this.trail = new Kw(KK, {
          local: !1
        })
      }
      update(KK) {
        var wK;
        const iK = (0, FK.g)(this.name);
        if (!iK) return void this.dispose();
        if (!this.madeFrom || this.madeFrom.model === iK.model && this.madeFrom.scale === iK.scale || this.freeModel(), !this.model && (this.model = this.api.createCosmeticModel(iK.model, iK.scale), this.madeFrom = iK, !this.model)) return this.trail.stop(), void this.raiseNametag(0);
        if (this.model.setOpacity(KK.opacity), !KK.petShown) return this.trail.update(this.trailOf(iK, KK.opacity), null, 0), this.setShown(!1), this.raiseNametag(0), void this.motion.reset();
        const pK = this.motion.step({
          dt: KK.dt,
          feet: KK.feet,
          heading: KK.heading,
          headTopY: KK.headTopY + this.rise,
          tuning: iK,
          timeS: KK.timeS
        });
        this.model.setPose(pK.pos, pK.yaw + Math.PI), this.model.setClip(null !== (wK = pK.clip) && void 0 !== wK ? wK : null);
        const aK = pK.seated && KK.onDrawnHead ? iK : null;
        aK !== this.perchedWith && (this.perchedWith = aK, this.setPerch()), this.setShown(!0), this.raiseNametag(iK.nametagRaise + this.rise), this.trail.update(this.trailOf(iK, KK.opacity), "flying" === pK.mode && pK.moving ? pK.pos : null, pK.yaw)
      }
      allowTrail(KK) {
        this.trailAllowed = KK
      }
      wearOver(KK) {
        KK !== this.rise && (this.rise = KK, this.setPerch())
      }
      refreshNametag() {
        0 !== this.raised && this.api.setNametagOffset(this.wearer, this.raised)
      }
      dispose() {
        this.freeModel(), this.trail.stop(), this.raiseNametag(0)
      }
      trailOf(KK, wK) {
        return this.trailAllowed && KK.trail ? BK(KK.trail, wK) : null
      }
      raiseNametag(KK) {
        KK !== this.raised && (this.raised = KK, this.api.setNametagOffset(this.wearer, KK))
      }
      freeModel() {
        var KK;
        null === (KK = this.model) || void 0 === KK || KK.dispose(), this.model = null, this.madeFrom = null, this.perchedWith = null, this.shown = !1, this.motion.reset()
      }
      setPerch() {
        var KK;
        const wK = this.perchedWith;
        var iK;
        if (!wK) return void(null === (iK = this.model) || void 0 === iK || iK.setPerch(null));
        const [pK, aK, AK] = wK.perchOffset;
        null === (KK = this.model) || void 0 === KK || KK.setPerch({
          Lp: this.wearer,
          offset: [pK, aK + this.rise, AK],
          yaw: wK.yawOffset
        })
      }
      setShown(KK) {
        this.model && KK !== this.shown && (this.shown = KK, this.model.setVisible(KK))
      }
    }
    const nK = new WeakMap;

    function BK(KK, wK) {
      if (wK >= 1) return KK;
      let iK = nK.get(KK);
      iK || (iK = new Map, nK.set(KK, iK));
      let pK = iK.get(wK);
      return pK || (pK = {
        particles: (0, kK.e)(KK.particles, wK),
        offset: KK.offset
      }, iK.set(wK, pK)), pK
    }
    class Kw {
      constructor(KK, wK) {
        this.api = KK, this.opts = wK, this.particles = null, this.madeFrom = null, this.half = [0, 0, 0], this.emitting = !1, this.centre = [0, 0, 0]
      }
      update(KK, wK, iK) {
        let pK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== wK;
        if (KK !== this.madeFrom && this.stop(), !KK) return;
        const aK = pK && null !== wK;
        if (wK) {
          const {
            centre: pK
          } = this;
          if (EK(pK, wK, KK.offset, Math.sin(iK), Math.cos(iK)), this.particles) this.particles.moveTo(pK, this.half);
          else if (aK) {
            const wK = (0, kK.c)(KK);
            this.half = wK.half, this.particles = this.api.createParticles({
              ...wK.opts,
              isLocal: this.opts.local
            }, {
              pos: pK,
              half: wK.half
            }), this.madeFrom = KK, this.emitting = !0
          }
        }
        this.particles && aK !== this.emitting && (this.emitting = aK, this.particles.setEmitRate(aK ? KK.particles.emitRate : 0))
      }
      stop() {
        var KK;
        null === (KK = this.particles) || void 0 === KK || KK.stop(), this.particles = null, this.madeFrom = null
      }
    }
    class ww {
      constructor(KK, wK) {
        this.name = wK, this.particles = void 0, this.particles = new Kw(KK, {
          local: !0
        })
      }
      update(KK) {
        const wK = (0, FK.e)(this.name),
          iK = null !== wK && KK.auraShown;
        this.particles.update(wK && BK(wK, KK.opacity), KK.placed ? KK.feet : null, KK.heading, iK)
      }
      stop() {
        this.particles.stop()
      }
    }
    const iw = .25,
      pw = 48,
      aw = 4,
      Aw = 24,
      Xw = 12,
      Vw = 12,
      rw = .6,
      Qw = 1 / eK.k.playerEyeToHeightRatio;

    function Ww(KK, wK, iK) {
      const pK = KK.filter((KK => KK[wK] <= pw));
      return pK.sort(((KK, iK) => KK[wK] - iK[wK])), new Set(pK.slice(0, iK).map((KK => KK.id)))
    }

    function Uw() {
      let KK;
      const wK = new Map;
      let iK = 0,
        pK = 0;
      const aK = [0, 0, 0],
        AK = (0, oK.g)();
      let XK = !1,
        VK = 0;
      const rK = {
        feet: aK,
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

      function QK(KK) {
        var wK, iK;
        null === (wK = KK.pet) || void 0 === wK || wK.dispose(), null === (iK = KK.aura) || void 0 === iK || iK.stop()
      }

      function WK(wK, iK) {
        var pK, AK;
        const {
          id: XK
        } = wK, QK = KK.readDrawnPosition(XK, aK) ? KK.getDrawnHeading(XK) : null, WK = null === QK ? null : KK.getDrawnEyeHeight(XK);
        rK.placed = null !== QK && null !== WK, rK.petShown = !1, rK.auraShown = !1;
        let UK = !1;
        if (null !== QK && null !== WK) {
          const pK = iK.cameraPosition;
          rK.heading = QK, rK.headTopY = aK[1] + WK * Qw;
          const AK = KK.isAlive(XK);
          if (UK = AK && KK.isLocalPlayer(XK) && Math.hypot(pK[0] - aK[0], pK[1] - aK[1] - WK, pK[2] - aK[2]) < rw, rK.onDrawnHead = !UK, UK) rK.heading = iK.cameraHeading, rK.petShown = null !== wK.pet && KK.showOwnInFirstPerson(wK.pet.name), rK.auraShown = null !== wK.aura && KK.showOwnInFirstPerson(wK.aura.name);
          else {
            const iK = AK && KK.isEntityDrawn(XK);
            rK.petShown = iK, rK.auraShown = iK, iK && (wK.opacity = KK.getServerOpacity(XK))
          }
        }
        rK.opacity = UK ? 1 : wK.opacity, null === (pK = wK.pet) || void 0 === pK || pK.update(rK), null === (AK = wK.aura) || void 0 === AK || AK.update(rK), VK += (wK.pet && rK.petShown ? 1 : 0) + (wK.aura && rK.auraShown ? 1 : 0)
      }
      return {
        onCreate(wK) {
          KK = wK
        },
        onAfterRender(UK, vK) {
          const sK = UK / 1e3;
          pK += sK, iK -= sK, iK <= 0 && (iK = iw, function(iK) {
            const pK = [];
            (0, oK.e)(AK);
            for (const XK of KK.getPlayerIds()) {
              const VK = KK.getPlayerCosmetics(XK);
              if (!VK || !KK.readDrawnPosition(XK, aK)) continue;
              const rK = (0, FK.c)(VK, "pet"),
                QK = (0, FK.c)(VK, "aura"),
                WK = Math.hypot(aK[0] - iK[0], aK[1] - iK[1], aK[2] - iK[2]);
              if (WK <= pw && KK.isAlive(XK) && (KK.isLocalPlayer(XK) || KK.isEntityDrawn(XK)) && (0, oK.m)(AK, VK, null !== QK, null !== rK), null === rK && null === QK) continue;
              const UK = wK.get(XK);
              pK.push({
                id: XK,
                pet: rK,
                aura: QK,
                rise: null === rK ? 0 : TK(VK, (wK => KK.isArmourPartWorn(XK, wK))),
                petDist: null === rK ? 1 / 0 : WK - (null !== UK && void 0 !== UK && UK.pet ? aw : 0),
                auraDist: null === QK ? 1 / 0 : WK - (null !== UK && void 0 !== UK && UK.aura ? aw : 0)
              })
            }
            const VK = Ww(pK, "petDist", Aw),
              rK = KK.particlesEnabled(),
              WK = rK ? Ww(pK, "auraDist", Xw) : new Set,
              UK = rK ? Ww(pK.filter((KK => {
                var wK;
                return null !== KK.pet && VK.has(KK.id) && void 0 !== (null === (wK = (0, FK.g)(KK.pet)) || void 0 === wK ? void 0 : wK.trail)
              })), "petDist", Vw) : new Set,
              vK = new Set;
            for (const {
                id: aK,
                pet: AK,
                aura: XK,
                rise: QK
              }
              of pK) {
              var sK, jK, tK, RK, cK;
              const iK = null !== (sK = wK.get(aK)) && void 0 !== sK ? sK : {
                  id: aK,
                  pet: null,
                  aura: null,
                  opacity: 1
                },
                pK = VK.has(aK) ? AK : null,
                rK = WK.has(aK) ? XK : null;
              var PK, uK, YK;
              (null === (jK = iK.pet) || void 0 === jK ? void 0 : jK.name) !== pK ? (null === (PK = iK.pet) || void 0 === PK || PK.dispose(), iK.pet = null === pK ? null : new lK(KK, aK, pK)) : null === (uK = iK.pet) || void 0 === uK || uK.refreshNametag(), null === (tK = iK.pet) || void 0 === tK || tK.wearOver(QK), null === (RK = iK.pet) || void 0 === RK || RK.allowTrail(UK.has(aK)), (null === (cK = iK.aura) || void 0 === cK ? void 0 : cK.name) !== rK && (null === (YK = iK.aura) || void 0 === YK || YK.stop(), iK.aura = null === rK ? null : new ww(KK, rK)), (iK.pet || iK.aura) && (wK.set(aK, iK), vK.add(aK))
            }
            for (const [KK, aK] of wK) vK.has(KK) || (QK(aK), wK.delete(KK));
            XK = !0
          }(vK.cameraPosition)), rK.dt = sK, rK.timeS = pK, VK = 0;
          for (const KK of wK.values()) WK(KK, vK);
          XK && (XK = !1, (0, oK.i)(AK, VK))
        },
        onClose() {
          for (const KK of wK.values()) QK(KK);
          wK.clear()
        }
      }
    }
    var vw = iK(13736),
      sw = iK(10591),
      jw = iK(66017),
      tw = iK(10703),
      Rw = iK(1774),
      Pw = iK(2727),
      uw = iK(26),
      Yw = iK(2765),
      qw = iK(1904),
      gw = iK(42822),
      Iw = iK(2722),
      Lw = iK(1736),
      Hw = iK(29),
      hw = iK(36);
    const Nw = 10,
      bw = "glassJoinCount",
      Cw = "glassCrouchTipSeen",
      Dw = 5e3,
      Jw = 2e3,
      Mw = 3,
      Ow = 3e5;
    let dw = !1,
      fw = null,
      ew = !1,
      ow = 0;

    function Fw() {
      return dw || !0 !== hw.f.getItem(Cw) || (dw = !0), dw
    }

    function Zw() {
      dw = !0, hw.f.setItem(Cw, !0)
    }

    function xw(KK) {
      Fw() || ("separate" !== KK ? (fw ??= Number(hw.f.getItem(bw)) || 0, fw < Nw && (fw++, hw.f.setItem(bw, fw)), fw < Nw || ew || !1 === Yw.e.values.canCrouch || yw() || (ew = !0, (0, Lw.p)(Rw.x, {
        maxAgeMs: Ow
      }).then((KK => {
        !0 !== KK || Fw() || yw() ? ew = !1 : function() {
          if (function() {
              if (uw.e.get("isTouchScreen")) return Hw.m.OU("showBottomMessage", {
                message: [{
                  translationKey: "glassTip:crouchTouch"
                }],
                timeoutLength: Dw,
                type: "Warning",
                raised: !0
              }), (0, gw.b)(Dw), !0;
              const KK = function() {
                var KK;
                if ((0, qw.p)()) return "";
                const wK = null === (KK = Iw.A.crouch) || void 0 === KK ? void 0 : KK.find((KK => !(0, Pw.h)(KK) && "ControlLeft" !== KK && "ControlRight" !== KK));
                return (0, Iw.n)(null !== wK && void 0 !== wK ? wK : (0, Iw.r)("crouch"))
              }();
              return Hw.m.OU("showBottomMessage", {
                message: [KK ? {
                  translationKey: "glassTip:crouchKey",
                  params: {
                    key: KK
                  }
                } : {
                  translationKey: "glassTip:crouch"
                }],
                timeoutLength: Dw,
                type: "Warning"
              }), !1
            }()) {
            const KK = (0, Hw.o)("showBottomMessage", (() => {
                clearTimeout(wK), KK(), (0, gw.b)(0)
              })),
              wK = setTimeout(KK, Dw)
          }
          const KK = (0, Hw.o)("showBottomMessage", (() => {
              clearTimeout(wK), KK(), ow++, ow >= Mw && Zw(), ew = !1
            })),
            wK = setTimeout((() => {
              KK(), yw() || Zw(), ew = !1
            }), Jw)
        }()
      })))) : Zw())
    }

    function yw() {
      return uw.e.get("isUiHiddenByCamera") || uw.e.get("isUiHiddenByPostMatch")
    }

    function zw(KK) {
      let wK;
      return {
        onCreate(KK) {
          wK = KK
        },
        onPlayerChangeBlock(iK, pK, aK, AK, XK, VK) {
          if (iK !== KK || !(VK in sw.k)) return;
          const rK = (0, sw.n)(VK);
          if (void 0 === (0, jw.v)(rK) || 0 !== (0, jw.k)(rK)) return;
          const QK = (0, jw.e)(rK),
            WK = (0, jw.h)(rK);
          if (0 === (QK & WK)) return void xw("separate");
          tw.i.some(((KK, iK) => {
            let [XK, VK, UK] = KK;
            const vK = wK.getBlockId(pK + XK, aK + VK, AK + UK);
            return 0 !== (QK & WK & 1 << iK) && (0, jw.A)(rK, vK) && 0 !== ((0, jw.e)(vK) & 1 << (0, tw.o)(iK))
          })) && xw("joined")
        }
      }
    }
    const Sw = "skyblockLoot",
      mw = "autoPickupClick";
    var Tw = iK(2305);

    function Gw(KK, wK) {
      return [{
        timeFraction: 0,
        minColor: [255 * KK[0], 255 * KK[1], 255 * KK[2], 1],
        maxColor: [255 * wK[0], 255 * wK[1], 255 * wK[2], 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }]
    }
    const Ew = [0, 0, 0],
      kw = {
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
        dir1: Ew,
        dir2: Ew,
        blendMode: AK.d.OneOne
      },
      lw = {
        ...kw,
        colorGradients: Gw([1, .88, .38], [1, .65, .15])
      },
      nw = {
        ...kw,
        colorGradients: Gw([.55, .95, 1], [.9, 1, 1])
      },
      Bw = [.5, .5, .5],
      Ki = {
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
        colorGradients: Gw([1, .12, .12], [1, .35, .2]),
        blendMode: AK.d.OneOne
      };
    class wi {
      constructor() {
        this.drops = new Map
      }
      BU(KK, wK) {
        if ("overflowFlash" === wK.kind) {
          const [iK, pK, aK] = wK.position, AK = KK.createParticles(Ki, {
            pos: [iK, pK, aK],
            half: Bw
          });
          return AK.emit(18), void AK.stop()
        }
        this.drops.has(wK.itemId) || this.drops.set(wK.itemId, {
          owner: wK.owner,
          cosmetic: wK.cosmetic,
          pickupDelayCleared: !1,
          seen: !1,
          markedAt: performance.now(),
          lastMovingAt: 0,
          lastPosition: [0, 0, 0],
          particles: null
        })
      }
      wv(KK) {
        if (0 === this.drops.size) return;
        const wK = performance.now(),
          iK = KK.getCameraPosition();
        let pK = 0;
        for (const AK of this.drops.values()) null !== AK.particles && pK++;
        for (const [AK, XK] of this.drops) {
          const VK = KK.getPositionView(AK);
          if (null === VK) {
            var aK;
            if (XK.seen || wK - XK.markedAt > 5e3) null !== XK.particles && pK--, null === (aK = XK.particles) || void 0 === aK || aK.stop(), this.drops.delete(AK);
            continue
          }
          XK.cosmetic || !KK.isLocalPlayer(XK.owner) || XK.pickupDelayCleared || (KK.clearPickupDelay(AK), XK.pickupDelayCleared = !0);
          const rK = XK.lastPosition,
            QK = XK.seen && (VK[0] - rK[0]) ** 2 + (VK[1] - rK[1]) ** 2 + (VK[2] - rK[2]) ** 2 > 4e-4,
            WK = (VK[0] - iK[0]) ** 2 + (VK[1] - iK[1]) ** 2 + (VK[2] - iK[2]) ** 2 < 2025;
          XK.seen = !0, rK[0] = VK[0], rK[1] = VK[1], rK[2] = VK[2], QK && (XK.lastMovingAt = wK), null !== XK.particles && (!WK || wK - XK.lastMovingAt > 500) && (XK.particles.stop(), XK.particles = null, pK--), QK && WK && null === XK.particles && pK < 32 && (XK.particles = KK.createParticles(XK.cosmetic ? nw : lw, {
            pos: VK
          }), pK++), null !== XK.particles && (XK.particles.moveTo(VK), XK.particles.setEmitRate(QK ? 12 : 0)), !QK && null === XK.particles && wK - Math.max(XK.lastMovingAt, XK.markedAt) > 2e3 && this.drops.delete(AK)
        }
      }
      dispose() {
        for (const wK of this.drops.values()) {
          var KK;
          null === (KK = wK.particles) || void 0 === KK || KK.stop()
        }
        this.drops.clear()
      }
    }
    const ii = new Set;

    function ai() {
      let KK;
      const wK = new wi;
      return {
        onCreate(wK) {
          KK = wK
        },
        onReceivedMessageFromServer(iK, pK) {
          if (iK === Sw) wK.BU(KK, pK);
          else if (iK === mw) {
            const KK = pK,
              wK = `${KK.id}|${KK.value}`;
            ii.has(wK) || (ii.add(wK), (0, Tw.d)({
              id: KK.id,
              value: KK.value
            }))
          }
        },
        wv() {
          wK.wv(KK)
        },
        onClose() {
          wK.dispose()
        }
      }
    }
    var Ai = iK(66020),
      Xi = iK(43034);
    const Vi = "worldBuilderSelection";
    var ri = iK(66027),
      Qi = iK(66034);
    const Wi = .06,
      Ui = .02,
      vi = {
        rgb: [1, 1, 1],
        alpha: .8,
        onTop: !0
      },
      si = {
        rgb: [1, 1, 1],
        alpha: .06
      },
      ji = (ri.o + Ui) / ri.o,
      ti = (0, ri.d)().map((KK => {
        let [wK, iK, pK, aK, AK, XK] = KK;
        return [wK * ji, iK * ji, pK * ji, aK * ji, AK * ji, XK * ji]
      })),
      Ri = [{
        rgb: [1, .45, .35],
        alpha: ri.p
      }, {
        rgb: [.35, .65, 1],
        alpha: ri.p
      }];

    function ci() {
      let KK, wK = [];
      const iK = [null, null];

      function aK(wK, pK) {
        const aK = iK[wK];
        null !== aK ? KK.setGameMesh(aK, pK ? {
          anchor: pK,
          visible: !0
        } : {
          visible: !1
        }) : pK && (iK[wK] = (0, Qi.m)(KK, ti, Ri[wK], pK))
      }
      return {
        onCreate(wK) {
          KK = wK
        },
        onReceivedMessageFromServer(iK, AK) {
          iK === Vi && function(iK) {
            let [AK, XK] = iK;
            for (const pK of wK) KK.disposeGameMesh(pK);
            if (wK = [], AK && XK) {
              const {
                low: iK,
                high: aK
              } = (0, pK.Db)(AK, XK), VK = [aK[0] + 1, aK[1] + 1, aK[2] + 1], rK = [(iK[0] + VK[0]) / 2, (iK[1] + VK[1]) / 2, (iK[2] + VK[2]) / 2], QK = [VK[0] - iK[0] + 2 * Ui, VK[1] - iK[1] + 2 * Ui, VK[2] - iK[2] + 2 * Ui];
              wK = [(0, Qi.l)(KK, [
                [rK, QK]
              ], si), (0, Qi.l)(KK, (0, Qi.p)(iK, VK, Wi), vi)]
            }
            aK(0, AK), aK(1, (0, Xi.h)(AK, XK) ? null : XK)
          }(AK)
        }
      }
    }

    function Pi(KK, wK, iK, pK) {
      return {
        cosmeticCompanions: Uw(),
        dialogue: YK(pK.localPlayerId),
        fishing: cK(pK.localPlayerId),
        furnaceSmoke: fK(),
        glassCrouchTip: zw(pK.localPlayerId),
        ironChest: aK(),
        lavaParticles: (0, Ai.e)(pK.localPlayerId),
        localBlockBroken: (0, vw.b)(),
        magnetLoot: ai(),
        worldBuilderSelection: ci()
      }
    }

    function ui(KK, wK) {
      for (const aK of [KK, ...null !== wK && void 0 !== wK ? wK : []]) try {
        var iK;
        null === aK || void 0 === aK || null === (iK = aK.onClose) || void 0 === iK || iK.call(aK)
      } catch (pK) {
        console.error("Error in client onClose callback", pK)
      }
    }
  },
  66034: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => rK,
      c: () => XK,
      g: () => VK,
      h: () => QK,
      l: () => UK,
      m: () => vK,
      p: () => WK
    });
    const pK = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      aK = [0, 1, 2, 0, 2, 3],
      AK = [4, 5];

    function XK(KK, wK, iK, pK, aK) {
      for (let XK = 0; XK < 6; XK++) AK.includes(XK) === aK && sK(KK, wK, iK, pK, XK)
    }

    function VK(KK, wK, iK, pK) {
      for (let aK = 0; aK < 6; aK++) sK(KK, wK, iK, pK, aK)
    }

    function rK(KK, wK, iK, pK, aK) {
      for (let AK = 0; AK < 3; AK++) {
        const [XK, rK] = [(AK + 1) % 3, (AK + 2) % 3];
        for (const QK of [-1, 1])
          for (const WK of [-1, 1]) {
            const UK = [iK[0], iK[1], iK[2]];
            UK[XK] += QK * pK[XK] / 2, UK[rK] += WK * pK[rK] / 2;
            const vK = [aK, aK, aK];
            vK[AK] = pK[AK] + aK, VK(KK, wK, UK, vK)
          }
      }
    }

    function QK(KK, wK, iK, AK, XK) {
      for (let VK = 0; VK < 6; VK++)
        for (const rK of [0, 1]) {
          const [QK, WK, UK] = [rK + 2, rK + 1, (rK + 3) % 4], vK = KK.length / 3;
          for (const [wK, aK] of [
              [rK, WK],
              [QK, WK],
              [QK, UK],
              [rK, UK]
            ])
            for (let rK = 0; rK < 3; rK++) {
              const QK = pK[3 * (4 * VK + wK) + rK],
                WK = pK[3 * (4 * VK + aK) + rK];
              KK.push((QK + (WK - QK) * XK) * AK / 2 + iK[rK])
            }
          for (const KK of aK) wK.push(vK + KK)
        }
    }

    function WK(KK, wK, iK) {
      const pK = [wK[0] - KK[0], wK[1] - KK[1], wK[2] - KK[2]],
        aK = [(KK[0] + wK[0]) / 2, (KK[1] + wK[1]) / 2, (KK[2] + wK[2]) / 2],
        AK = [];
      for (let XK = 0; XK < 3; XK++) {
        const VK = (XK + 1) % 3,
          rK = (XK + 2) % 3;
        for (const QK of [KK[VK], wK[VK]])
          for (const WK of [KK[rK], wK[rK]]) {
            const KK = [0, 0, 0],
              wK = [iK, iK, iK];
            KK[XK] = aK[XK], wK[XK] = pK[XK] + iK, KK[VK] = QK, KK[rK] = WK, AK.push([KK, wK])
          }
      }
      return AK
    }

    function UK(KK, wK, iK) {
      const pK = wK[0][0],
        aK = [],
        AK = [];
      for (const [XK, rK] of wK) VK(aK, AK, [XK[0] - pK[0], XK[1] - pK[1], XK[2] - pK[2]], rK);
      return KK.createGameMesh({
        positions: aK,
        indices: AK
      }, iK, pK)
    }

    function vK(KK, wK, iK, pK) {
      const aK = [],
        AK = [];
      for (const [XK, rK, QK, WK, UK, vK] of wK) VK(aK, AK, [WK + .5, UK + .5, vK + .5], [XK, rK, QK]);
      return KK.createGameMesh({
        positions: aK,
        indices: AK
      }, iK, pK)
    }

    function sK(KK, wK, iK, AK, XK) {
      let [VK, rK, QK] = iK, [WK, UK, vK] = AK;
      const sK = KK.length / 3;
      for (let aK = 4 * XK; aK < 4 * XK + 4; aK++) KK.push(pK[3 * aK] * WK / 2 + VK, pK[3 * aK + 1] * UK / 2 + rK, pK[3 * aK + 2] * vK / 2 + QK);
      for (const pK of aK) wK.push(sK + pK)
    }
  },
  13736: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => AK,
      e: () => aK
    });
    var pK = iK(29);
    const aK = "localBlockBroken";

    function AK() {
      return {
        onPlayerChangeBlock(KK, wK, iK, AK, XK, VK) {
          "Air" === VK && pK.m.OU(aK)
        }
      }
    }
  },
  43034: (KK, wK, iK) => {
    function pK(KK, wK) {
      return null === KK || null === wK ? KK === wK : KK[0] === wK[0] && KK[1] === wK[1] && KK[2] === wK[2]
    }

    function aK(KK) {
      return [KK[0] + .5, KK[1] + .5, KK[2] + .5]
    }
    iK.d(wK, {
      d: () => aK,
      h: () => pK
    })
  },
  66017: (KK, wK, iK) => {
    iK.d(wK, {
      A: () => YK,
      c: () => sK,
      e: () => UK,
      h: () => vK,
      k: () => jK,
      l: () => RK,
      n: () => tK,
      o: () => cK,
      r: () => PK,
      v: () => WK,
      y: () => uK
    });
    var pK = iK(10591),
      aK = iK(10703),
      AK = iK(10708),
      XK = iK(10711);
    let VK;

    function rK(KK, wK, iK) {
      return 64 * (KK - 1 + Number(KK === AK.j && void 0 !== iK && (0, AK.R)(wK, iK))) + wK
    }

    function QK() {
      if (VK) return VK;
      let KK = 0;
      for (const aK of Object.keys(pK.k)) KK = Math.max(KK, pK.k[aK].id);
      const wK = {
          rootOf: new Uint16Array(KK + 1),
          maskOf: new Int8Array(KK + 1).fill(-1),
          variants: new Map,
          joinableOf: new Uint8Array(KK + 1),
          fixedOf: new Uint8Array(KK + 1),
          paneAxisOf: new Uint8Array(KK + 1),
          paneRootOf: new Uint16Array(KK + 1),
          paneArmsOf: new Uint8Array(KK + 1),
          paneSheetOf: new Uint8Array(KK + 1),
          paneVariants: new Map,
          lookOf: new Uint16Array(KK + 1)
        },
        iK = (KK, iK, aK, XK, VK, QK, WK) => {
          const UK = (0, pK.n)(VK);
          wK.paneAxisOf[UK] = aK, wK.paneRootOf[UK] = KK, aK === AK.j && (wK.paneArmsOf[UK] = XK & AK.d), wK.paneSheetOf[UK] = null !== WK && void 0 !== WK ? WK : 0, wK.lookOf[UK] = iK, QK && (wK.rootOf[UK] = KK, wK.maskOf[UK] = XK, wK.joinableOf[UK] = aK === AK.j ? 0 : (0, AK.B)(aK));
          let vK = wK.paneVariants.get(KK);
          vK || (vK = [], wK.paneVariants.set(KK, vK)), vK[rK(aK, XK, WK)] = UK
        },
        QK = (KK, wK, pK, aK, XK) => {
          const VK = (0, AK.C)(pK);
          for (const rK of (0, AK.T)(pK) ? [VK, (0, AK.X)(VK)] : [(0, AK.z)(pK)]) iK(KK, wK, AK.j, pK, (0, AK.Q)(aK, AK.j, pK, rK), XK, rK)
        };
      for (const XK of Object.keys(pK.k)) {
        const KK = pK.k[XK];
        if (Number.isNaN(Number(XK)) && "" === KK.meta.metaStr)
          if ((0, aK.u)(XK, pK.k)) {
            const VK = [];
            for (let iK = 0; iK <= aK.d; iK++) {
              const AK = (0, pK.n)((0, aK.q)(XK, iK));
              VK.push(AK), wK.rootOf[AK] = KK.id, wK.maskOf[AK] = iK, wK.joinableOf[AK] = aK.d, AK !== KK.id && 0 !== iK && (wK.lookOf[AK] = KK.id)
            }
            wK.variants.set(KK.id, VK);
            const rK = (0, pK.n)((0, AK.J)(XK), !0);
            if (null !== rK) {
              for (const wK of [AK.f, AK.e])
                for (const pK of (0, AK.F)(wK)) iK(rK, KK.id, wK, pK, (0, AK.Q)((0, AK.J)(XK), wK, pK), !0, wK);
              for (const wK of AK.h)
                for (const iK of AK.l) QK(rK, KK.id, wK | iK, (0, AK.J)(XK), !0)
            }
          } else if ((0, AK.V)(XK)) {
          const wK = (0, AK.J)(XK),
            aK = (0, pK.n)(wK, !0);
          if (null !== aK) {
            for (const pK of [AK.f, AK.e]) iK(aK, KK.id, pK, 0, (0, AK.Z)(wK, pK), !1, pK);
            for (const iK of AK.h) QK(aK, KK.id, iK, wK, !1)
          }
        }
      }
      for (const AK of Object.keys(pK.k)) {
        var WK;
        const KK = pK.k[AK];
        if (!Number.isNaN(Number(AK)) || !0 !== KK.connectedTexture || !((0, XK.r)(AK) in pK.k)) continue;
        const iK = (0, XK.o)(null !== (WK = KK.texturePerSide) && void 0 !== WK ? WK : []),
          VK = [];
        for (let rK = 0; rK < 16; rK++) {
          const QK = (0, XK.p)(iK, rK),
            WK = (0, pK.n)((0, XK.u)(AK, QK, iK));
          VK[QK] = WK, wK.rootOf[WK] = KK.id, wK.maskOf[WK] = QK, wK.joinableOf[WK] = aK.d & ~iK, wK.fixedOf[WK] = iK
        }
        wK.variants.set(KK.id, VK)
      }
      return VK = wK, wK
    }

    function WK(KK) {
      return QK().rootOf[KK] || void 0
    }

    function UK(KK) {
      var wK;
      return null !== (wK = QK().maskOf[KK]) && void 0 !== wK ? wK : -1
    }

    function vK(KK) {
      var wK;
      return null !== (wK = QK().joinableOf[KK]) && void 0 !== wK ? wK : 0
    }

    function sK(KK) {
      var wK;
      return null !== (wK = QK().fixedOf[KK]) && void 0 !== wK ? wK : 0
    }

    function jK(KK) {
      var wK;
      return null !== (wK = QK().paneAxisOf[KK]) && void 0 !== wK ? wK : 0
    }

    function tK(KK) {
      return QK().paneRootOf[KK] || void 0
    }

    function RK(KK) {
      var wK;
      return null !== (wK = QK().paneArmsOf[KK]) && void 0 !== wK ? wK : 0
    }

    function cK(KK) {
      return QK().paneSheetOf[KK] || void 0
    }

    function PK(KK, wK, iK, pK) {
      var aK;
      if (wK === AK.j && (0, AK.T)(iK) && void 0 === pK) throw new Error(`The L of ${KK} with joins ${iK} needs its sheet`);
      const XK = 0 === (iK & ~(wK === AK.j ? 63 : (0, AK.B)(wK))) ? null === (aK = QK().paneVariants.get(KK)) || void 0 === aK ? void 0 : aK[rK(wK, iK, pK)] : void 0;
      if (void 0 === XK) throw new Error(`No glass pane variant of ${KK} across ${wK} with joins ${iK}`);
      return XK
    }

    function uK(KK, wK) {
      const iK = WK(KK),
        pK = jK(KK);
      if (void 0 === iK) throw new Error(`${KK} is no connected glass`);
      return 0 === pK ? function(KK, wK) {
        var iK;
        const pK = null === (iK = QK().variants.get(KK)) || void 0 === iK ? void 0 : iK[wK];
        if (void 0 === pK) throw new Error(`No connected glass variant of ${KK} with joins ${wK}`);
        return pK
      }(iK, wK) : PK(iK, pK, wK, cK(KK))
    }

    function YK(KK, wK) {
      const iK = WK(KK),
        pK = jK(KK);
      return void 0 !== iK && pK !== AK.j && WK(wK) === iK && jK(wK) === pK
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);