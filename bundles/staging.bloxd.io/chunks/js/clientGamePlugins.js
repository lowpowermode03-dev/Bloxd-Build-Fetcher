export const id = 36;
export const ids = [36];
export const modules = {
  43361: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => HU,
      f: () => sU
    });
    var EU = aU(76),
      cU = aU(31),
      XU = aU(2010);
    const dU = "crouchKeyHint";

    function HU(UU) {
      cU.n.Ov(dU, UU)
    }

    function sU() {
      const [UU, pU] = (0, EU.useState)(!1), aU = (0, EU.useRef)(null);
      return (0, XU.c)("crouchKeyHint", (UU => {
        null !== aU.current && clearTimeout(aU.current), pU(UU > 0), aU.current = UU > 0 ? setTimeout((() => {
          pU(!1)
        }), UU) : null
      })), (0, EU.useEffect)((() => () => {
        null !== aU.current && clearTimeout(aU.current)
      }), []), UU
    }
  },
  66599: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => hU,
      g: () => EU,
      k: () => HU,
      l: () => cU,
      n: () => dU
    });
    const EU = 1.001,
      cU = .501,
      XU = .025,
      dU = .75;
    const HU = .08,
      sU = 4;

    function hU() {
      const UU = cU,
        pU = XU,
        aU = UU - pU / 2,
        EU = (2 * UU - 2 * pU) / (2 * sU - 1),
        dU = [];
      for (const cU of [-aU, aU])
        for (const XU of [-aU, aU])
          for (let aU = 0; aU < sU; aU++) {
            const HU = -UU + pU + EU * (2 * aU + .5);
            dU.push([EU, pU, pU, HU, cU, XU]), dU.push([pU, EU, pU, cU, HU, XU]), dU.push([pU, pU, EU, cU, XU, HU])
          }
      for (const cU of [-aU, aU])
        for (const UU of [-aU, aU])
          for (const EU of [-aU, aU]) dU.push([pU, pU, pU, cU, UU, EU]);
      return dU
    }
  },
  55682: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => XU,
      g: () => dU
    });
    var EU = aU(4816);

    function cU(UU) {
      return void 0 === UU ? void 0 : [UU[0], UU[1], UU[2]]
    }

    function XU(UU) {
      const pU = UU.particles;
      return {
        opts: {
          texture: pU.texture,
          capacity: pU.capacity,
          minLifeTime: pU.minLifeTime,
          maxLifeTime: pU.maxLifeTime,
          minSize: pU.minSize,
          maxSize: pU.maxSize,
          minEmitPower: pU.minEmitPower,
          maxEmitPower: pU.maxEmitPower,
          emitRate: pU.emitRate,
          gravity: cU(pU.gravity),
          dir1: cU(pU.dir1),
          dir2: cU(pU.dir2),
          colorGradients: pU.colorGradients,
          blendMode: pU.blendMode
        },
        half: [pU.width / 2, pU.height / 2, pU.depth / 2]
      }
    }

    function dU(UU, pU) {
      const aU = aU => {
        switch (UU.blendMode) {
          case EU.e.OneOne:
            return [aU[0] * pU, aU[1] * pU, aU[2] * pU, aU[3]];
          case EU.e.Multiply:
            return [255 - (255 - aU[0]) * pU, 255 - (255 - aU[1]) * pU, 255 - (255 - aU[2]) * pU, aU[3]];
          default:
            return [aU[0], aU[1], aU[2], aU[3] * pU]
        }
      };
      return {
        ...UU,
        colorGradients: UU.colorGradients.map((UU => ({
          ...UU,
          minColor: aU(UU.minColor),
          ...UU.maxColor && {
            maxColor: aU(UU.maxColor)
          }
        })))
      }
    }
  },
  8730: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => DU,
      h: () => vU
    });
    var EU = aU(8734),
      cU = aU(28);
    const XU = .25,
      dU = .85,
      HU = .02,
      sU = .01;

    function hU(UU, pU, aU, EU, cU, XU, HU) {
      const {
        waveform: sU,
        pitchHz: hU,
        attackMs: DU,
        releaseMs: vU,
        lowpassHz: AU
      } = aU, nU = cU + EU.durationMs / 1e3, MU = hU * 2 ** (EU.semitones / 12), KU = UU.createOscillator();
      KU.type = sU, KU.frequency.setValueAtTime(MU, cU), KU.frequency.exponentialRampToValueAtTime(MU * 2 ** (EU.glideSemitones / 12), nU);
      const VU = cU + Math.min(DU, EU.durationMs) / 1e3,
        bU = UU.createGain();
      bU.gain.setValueAtTime(0, cU), bU.gain.linearRampToValueAtTime(XU, VU), bU.gain.linearRampToValueAtTime(XU * dU, Math.max(VU, nU - vU / 1e3)), bU.gain.linearRampToValueAtTime(0, nU);
      const CU = [KU];
      if (null !== AU) {
        const pU = UU.createBiquadFilter();
        pU.type = "lowpass", pU.frequency.value = AU, CU.push(pU)
      }
      CU.push(bU, pU);
      for (let dU = 1; dU < CU.length; dU++) CU[dU - 1].connect(CU[dU]);
      return KU.onended = () => {
        for (const UU of CU.slice(0, -1)) UU.disconnect();
        HU()
      }, KU.start(cU), KU.stop(nU), KU
    }

    function DU(UU, pU, aU, EU, cU, dU) {
      if (0 === EU.length) return dU(), () => {};
      const DU = XU * aU.volume * cU,
        vU = UU.createGain();
      vU.connect(pU);
      const AU = UU.currentTime + HU,
        nU = new Set;
      for (const XU of EU) {
        const pU = hU(UU, vU, aU, XU, AU + XU.atMs / 1e3, DU * XU.level, (() => {
          nU.delete(pU), 0 === nU.size && (vU.disconnect(), dU())
        }));
        nU.add(pU)
      }
      return () => {
        const pU = UU.currentTime;
        vU.gain.setTargetAtTime(0, pU, sU);
        for (const UU of nU) try {
          UU.stop(pU + 5 * sU)
        } catch {}
      }
    }

    function vU(UU, pU) {
      var aU;
      const XU = EU.Howler.ctx,
        dU = EU.Howler.masterGain;
      if (!XU || !dU || !cU.e.get("soundOnFromAd")) return () => {};
      const HU = EU.Howler;
      return null === (aU = HU._autoResume) || void 0 === aU || aU.call(HU), DU(XU, dU, UU, pU, cU.e.get("soundVolume"), (() => {
        var UU;
        null === (UU = HU._autoSuspend) || void 0 === UU || UU.call(HU)
      }))
    }
  },
  66556: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      closeClientGame: () => Da,
      createDefaultClientPlugins: () => ha
    });
    var EU = aU(153);

    function cU() {
      let UU;
      return {
        onCreate(pU) {
          UU = pU
        },
        altVetoBlocks: ["Iron Chest"],
        onPlayerAttemptAltAction(pU, aU, cU, XU, dU, HU) {
          var sU, hU;
          if ("Iron Chest" !== UU.getMetaInfo(dU).rootName) return;
          if (!UU.hasEffect(pU, "Thief")) return;
          const DU = UU.getBlockData(aU, cU, XU);
          return UU.getPlayerDbId(pU) !== (null === DU || void 0 === DU || null === (sU = DU.persisted) || void 0 === sU || null === (hU = sU.shared) || void 0 === hU ? void 0 : hU.ownerDbId) ? (UU.sendMessage(pU, [{
            str: {
              translationKey: "ironChest:thievesCannotOpen"
            },
            style: {
              color: EU.y.redUiText
            }
          }]), "preventAction") : void 0
        }
      }
    }
    var XU = aU(4816),
      dU = aU(789);
    const HU = 8.4,
      sU = 1e-4,
      hU = .15,
      DU = .04,
      vU = [.12, .04, .12],
      AU = 26,
      nU = {
        texture: "fishingFishSilhouette",
        mipmaps: !1,
        capacity: 1,
        minLifeTime: sU,
        maxLifeTime: sU,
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
        blendMode: XU.e.Standard
      },
      MU = {
        texture: "bubble",
        mipmaps: !1,
        capacity: 96,
        minLifeTime: .3,
        maxLifeTime: .65,
        minSize: .08,
        maxSize: .19,
        minEmitPower: .2,
        maxEmitPower: .55,
        emitRate: AU,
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
        blendMode: XU.e.Standard
      },
      KU = [0, 0, 0],
      VU = [0, 0, 0];

    function bU(UU) {
      const pU = new Map;
      let aU = null;

      function EU(UU) {
        var pU, aU;
        null === (pU = UU.bubbles) || void 0 === pU || pU.stop(), null === (aU = UU.fish) || void 0 === aU || aU.stop()
      }

      function cU(aU) {
        if (!aU.readDrawnPosition(UU, VU)) {
          for (const UU of pU.values()) {
            var EU;
            null === (EU = UU.bubbles) || void 0 === EU || EU.setEmitRate(0)
          }
          return
        }
        const cU = performance.now();
        for (const [UU, dU] of pU) {
          var XU;
          if (null === (XU = dU.bubbles) || void 0 === XU || XU.setEmitRate(0), !aU.readDrawnPosition(UU, KU)) continue;
          if (!((KU[0] - VU[0]) ** 2 + (KU[1] - VU[1]) ** 2 + (KU[2] - VU[2]) ** 2 < 900)) continue;
          const pU = Math.max(0, dU.biteAt - cU),
            EU = dU.approachDurationMs > 0 ? Math.min(1, 1 - pU / dU.approachDurationMs) : 1,
            sU = (dU.approachDurationMs - pU) / 1e3,
            bU = dU.phase + .25 * Math.sin(1.7 * sU + dU.phase),
            CU = Math.min(dU.approachDurationMs / 3e3 * 2.8, HU) * (1 - EU) * (1 + .15 * Math.sin(2.1 * sU + dU.phase)),
            rU = Math.min(1, 4 * (1 - EU)),
            TU = (.45 * Math.sin(4.1 * sU + dU.phase) + .18 * Math.sin(9.7 * sU + 2 * dU.phase)) * rU,
            fU = KU[0] + Math.cos(bU) * CU - Math.sin(bU) * TU,
            WU = Math.ceil(dU.surfaceY),
            qU = KU[2] + Math.sin(bU) * CU + Math.cos(bU) * TU,
            {
              fishAt: lU,
              bubblesAt: RU
            } = dU;
          lU[0] = RU[0] = fU, lU[1] = WU + hU, RU[1] = WU + DU, lU[2] = RU[2] = qU, dU.fish ??= aU.createParticles(nU, {
            pos: lU
          }), dU.fish.moveTo(lU), dU.fish.emit(1), dU.bubbles ??= aU.createParticles(MU, {
            pos: RU,
            half: vU
          }), dU.bubbles.moveTo(RU), dU.bubbles.setEmitRate(AU + 32 * (.5 + .5 * Math.sin(9 * sU + dU.phase)) ** 4 + 13 * EU)
        }
      }
      return {
        onCreate(UU) {
          aU = UU
        },
        onAfterRender() {
          aU && cU(aU)
        },
        onClose() {
          for (const UU of pU.values()) EU(UU);
          pU.clear(), aU = null
        },
        onReceivedMessageFromServer(UU, aU) {
          if (UU !== dU.q) return;
          const {
            hookId: cU,
            waiting: XU
          } = aU;
          if (XU) pU.has(cU) || pU.set(cU, {
            bubbles: null,
            fish: null,
            fishAt: [0, 0, 0],
            bubblesAt: [0, 0, 0],
            biteAt: performance.now() + XU.remainingMs,
            approachDurationMs: XU.durationMs,
            surfaceY: XU.surfaceY,
            phase: Math.random() * Math.PI * 2
          });
          else {
            const UU = pU.get(cU);
            UU && EU(UU), pU.delete(cU)
          }
        }
      }
    }
    var CU = aU(8730),
      rU = aU(8721);

    function TU(UU) {
      let pU, aU = null,
        EU = null;
      const cU = () => {
        var UU;
        null === (UU = EU) || void 0 === UU || UU(), EU = null
      };
      return {
        onCreate(EU) {
          pU = EU, aU = pU.getClientOption(UU, "dialogue")
        },
        onAfterRender() {
          if (!pU) return;
          const XU = pU.getClientOption(UU, "dialogue");
          if (XU === aU) return;
          if (aU = XU, cU(), !XU || !1 === XU.animateIn) return;
          const {
            plan: dU,
            synth: HU
          } = (0, rU.d)(XU);
          HU && (EU = (0, CU.h)(HU, dU.blips))
        },
        onClose: cU
      }
    }
    var fU = aU(10736),
      WU = aU(66559);
    const qU = [
        [-.3125, -.25],
        [.3125, -.25],
        [.3125, .25],
        [-.3125, .25]
      ],
      lU = [0, 1 / 3, 1, 1 / 3, 1, 0, 0, 0],
      RU = [0, 1, 2, 0, 2, 3];

    function FU(UU, pU, aU) {
      var EU;
      let [cU, XU, dU] = pU;
      if (UU.hasPackModel("Furnace")) return null;
      const HU = ((null !== (EU = UU.getMetaInfo(aU).rot) && void 0 !== EU ? EU : 1) - 1) * Math.PI / 2,
        sU = Math.PI + HU,
        hU = Math.cos(sU),
        DU = Math.sin(sU),
        vU = [];
      for (const [MU, KU] of qU) vU.push(MU * hU, KU, -MU * DU);
      const AU = {
          positions: vU,
          indices: RU,
          uvs: lU
        },
        nU = [cU + .5 + .51 * Math.sin(HU), XU + .375, dU + .5 + .51 * Math.cos(HU)];
      return UU.createGameMesh(AU, {
        kind: "furnaceFire"
      }, nU)
    }

    function PU(UU) {
      return Math.floor(UU / 200) % 3
    }

    function IU(UU, pU, aU) {
      UU.setGameMesh(pU, {
        uvOffset: [0, aU / 3]
      })
    }
    const ZU = [.12, .025, .12],
      xU = fU.d,
      zU = [{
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
          blendMode: XU.e.Standard,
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
          blendMode: XU.e.Add,
          soft: !1
        },
        perSecond: 6
      }];

    function BU(UU, pU) {
      var aU;
      const EU = UU.getMetaInfo(pU);
      return "Furnace" === EU.rootName ? null !== (aU = EU.rot) && void 0 !== aU ? aU : 1 : null
    }
    class uU {
      constructor() {
        this.puffers = null, this.smokes = [], this.renderFrame = 0, this.shownFireFrame = -1, this.centre = [0, 0, 0]
      }
      start(UU, pU) {
        const aU = UU.getBlockId(pU[0], pU[1], pU[2]),
          EU = BU(UU, aU);
        if (null === EU) return;
        const cU = performance.now();
        let XU = this.smokes.find((UU => UU.pos[0] === pU[0] && UU.pos[1] === pU[1] && UU.pos[2] === pU[2] && UU.rot === EU));
        if (XU || (XU = {
            pos: [pU[0], pU[1], pU[2]],
            rot: EU,
            endMs: cU,
            lastBurstMs: -1 / 0,
            pending: new Array(zU.length).fill(0),
            fire: FU(UU, pU, aU)
          }, this.smokes.push(XU), null !== XU.fire && (IU(UU, XU.fire, PU(cU)), this.shownFireFrame = -1)), XU.endMs = cU + xU, this.smokes.length > 4) {
          const pU = this.smokes.reduce(((UU, pU) => pU.endMs < UU.endMs ? pU : UU));
          YU(UU, pU), this.smokes.splice(this.smokes.indexOf(pU), 1)
        }
        cU - XU.lastBurstMs >= 300 && (XU.lastBurstMs = cU, zU.forEach(((UU, pU) => {
          XU.pending[pU] += UU.style.count
        })))
      }
      onAfterRender(UU, pU) {
        if (0 === this.smokes.length) return;
        this.renderFrame++;
        const aU = performance.now();
        this.smokes = this.smokes.filter((pU => {
          const [EU, cU, XU] = pU.pos, dU = aU < pU.endMs && BU(UU, UU.getBlockId(EU, cU, XU)) === pU.rot;
          return dU || YU(UU, pU), dU
        }));
        const EU = PU(aU);
        if (EU !== this.shownFireFrame) {
          this.shownFireFrame = EU;
          for (const pU of this.smokes) null !== pU.fire && IU(UU, pU.fire, EU)
        }
        if (!UU.particlesEnabled()) {
          for (const UU of this.smokes) UU.pending.fill(0);
          return
        }
        const cU = Math.min(pU, 250) / 1e3;
        for (const XU of this.smokes) {
          const [pU, EU, dU] = XU.pos;
          if (0 !== UU.getBlockId(pU, EU + 1, dU)) {
            XU.pending.fill(0);
            continue
          }
          const HU = (XU.endMs - aU) / xU,
            sU = this.centre;
          sU[0] = pU + .5, sU[1] = EU + 1.275, sU[2] = dU + .5, zU.forEach(((pU, aU) => {
            XU.pending[aU] += pU.perSecond * HU * cU;
            const EU = Math.floor(XU.pending[aU]);
            EU > 0 && this.emit(UU, aU, sU, EU) && (XU.pending[aU] -= EU)
          }))
        }
      }
      dispose(UU) {
        for (const aU of this.smokes) YU(UU, aU);
        this.smokes = [];
        for (const aU of null !== (pU = this.puffers) && void 0 !== pU ? pU : []) {
          var pU;
          aU.dispose()
        }
        this.puffers = null
      }
      emit(UU, pU, aU, EU) {
        return this.puffers ??= zU.map((UU => {
          let {
            style: pU,
            perSecond: aU
          } = UU;
          const EU = (pU.count / .3 + aU) * pU.life[1];
          return new WU.f(pU, Math.ceil(4 * EU), ZU)
        })), this.puffers[pU].emit(UU, aU, this.renderFrame, EU)
      }
    }

    function YU(UU, pU) {
      null !== pU.fire && (UU.disposeGameMesh(pU.fire), pU.fire = null)
    }

    function NU() {
      let UU;
      const pU = new uU;
      return {
        onCreate(pU) {
          UU = pU
        },
        onReceivedMessageFromServer(aU, EU) {
          aU === dU.u && pU.start(UU, EU)
        },
        onAfterRender(aU) {
          pU.onAfterRender(UU, aU)
        },
        onClose() {
          pU.dispose(UU)
        }
      }
    }
    var LU = aU(951),
      GU = aU(55285),
      SU = aU(40413),
      iU = aU(139),
      jU = aU(3791),
      eU = aU(3838);
    const QU = {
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
      tU = ["hat", "head"];
    class JU {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        this.random = UU, this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          moving: !1,
          clip: void 0
        }, this.wR = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
      }
      step(UU) {
        var pU;
        const {
          feet: aU,
          heading: EU,
          tuning: cU
        } = UU, XU = Math.min(Math.max(UU.dt, 0), .1), {
          pose: dU,
          wR: HU,
          target: sU
        } = this;
        if (this.started && XU > 0) {
          const UU = Math.hypot(aU[0] - this.lastFeet[0], aU[1] - this.lastFeet[1], aU[2] - this.lastFeet[2]);
          this.speed += (UU / XU - this.speed) * Math.min(XU / .15, 1)
        }
        this.lastFeet[0] = aU[0], this.lastFeet[1] = aU[1], this.lastFeet[2] = aU[2];
        const hU = this.speed > .3;
        this.stillS = hU ? 0 : this.stillS + XU;
        const DU = this.stillS >= .6 && !this.tricking(cU) ? "perched" : "flying";
        "flying" === DU && "perched" === dU.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += XU, this.stepTrick(cU, "flying" === DU && hU && this.sinceTakeOffS >= .4, XU), dU.mode = DU, dU.moving = hU;
        const vU = Math.sin(EU),
          AU = Math.cos(EU);
        "perched" === DU ? (gU(sU, aU, cU.perchOffset, vU, AU), sU[1] += UU.headTopY - aU[1]) : (gU(sU, aU, cU.followOffset, vU, AU), sU[1] += yU(cU, UU.timeS));
        const {
          pos: nU
        } = dU, MU = Math.hypot(sU[0] - nU[0], sU[1] - nU[1], sU[2] - nU[2]);
        if (!this.started || MU > 8 || "perched" === DU && (this.perchLocked || MU < .05)) this.perchLocked = this.started && "perched" === DU, nU[0] = sU[0], nU[1] = sU[1], nU[2] = sU[2], HU[0] = HU[1] = HU[2] = 0;
        else {
          const UU = cU.followStiffness;
          for (let pU = 0; pU < 3; pU++) HU[pU] += (UU * UU * (sU[pU] - nU[pU]) - 2 * UU * HU[pU]) * XU, nU[pU] += HU[pU] * XU
        }
        const KU = EU + cU.yawOffset;
        var VU;
        return this.started ? dU.yaw += ((VU = KU - dU.yaw) - 2 * Math.PI * Math.round(VU / (2 * Math.PI))) * Math.min(8 * XU, 1) : dU.yaw = KU, this.started = !0, dU.seated = "perched" === DU && this.perchLocked, dU.clip = null === (pU = cU.clips) || void 0 === pU ? void 0 : pU[this.Hc(DU, cU)], dU
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
      }
      tricking(UU) {
        return void 0 !== UU.trick && this.trickS < UU.trick.lengthS
      }
      stepTrick(UU, pU, aU) {
        var EU;
        this.trickS += aU;
        const {
          trick: cU
        } = UU;
        cU && void 0 !== (null === (EU = UU.clips) || void 0 === EU ? void 0 : EU.trick) && pU && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(cU)), this.untilTrickS -= aU, this.untilTrickS <= 0 && !this.tricking(UU) && (this.trickS = 0, this.untilTrickS = this.trickGap(cU)))
      }
      trickGap(UU) {
        let {
          minGapS: pU,
          maxGapS: aU
        } = UU;
        return pU + (aU - pU) * this.random()
      }
      Hc(UU, pU) {
        return "perched" === UU ? this.perchLocked ? "perch" : "land" : this.tricking(pU) ? "trick" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function yU(UU, pU) {
      return UU.bobAmplitude * Math.sin(2 * Math.PI * UU.bobHz * pU)
    }

    function kU(UU, pU) {
      let aU = eU.g;
      for (const EU of tU) {
        const cU = UU[EU];
        if (void 0 === cU) continue;
        const XU = (0, iU.c)(QU[EU], cU);
        void 0 !== XU && XU > aU && !oU((0, iU.c)(jU.e[EU], cU), pU) && (aU = XU)
      }
      return (aU - eU.g) / 64
    }

    function oU(UU, pU) {
      var aU;
      const EU = null !== (aU = null === UU || void 0 === UU ? void 0 : UU.attachments) && void 0 !== aU ? aU : [];
      return EU.length > 0 && EU.every((UU => {
        var aU, EU;
        return null !== (aU = null === (EU = UU.hideOnArmourPartsEquip) || void 0 === EU ? void 0 : EU.some(pU)) && void 0 !== aU && aU
      }))
    }

    function gU(UU, pU, aU, EU, cU) {
      const [XU, dU, HU] = aU;
      UU[0] = pU[0] + XU * cU + HU * EU, UU[1] = pU[1] + dU, UU[2] = pU[2] - XU * EU + HU * cU
    }
    var mU = aU(55682);
    class wU {
      constructor(UU, pU, aU) {
        this.api = UU, this.wearer = pU, this.name = aU, this.model = null, this.madeFrom = null, this.perchedWith = null, this.motion = new JU, this.trail = void 0, this.trailAllowed = !1, this.shown = !1, this.raised = 0, this.rise = 0, this.trail = new pp(UU, {
          local: !1
        })
      }
      update(UU) {
        var pU;
        const aU = (0, SU.k)(this.name);
        if (!aU) return void this.dispose();
        if (!this.madeFrom || this.madeFrom.model === aU.model && this.madeFrom.scale === aU.scale || this.freeModel(), !this.model && (this.model = this.api.createCosmeticModel(aU.model, aU.scale), this.madeFrom = aU, !this.model)) return this.trail.stop(), void this.raiseNametag(0);
        if (this.model.setOpacity(UU.opacity), !UU.petShown) return this.trail.update(this.trailOf(aU, UU.opacity), null, 0), this.setShown(!1), this.raiseNametag(0), void this.motion.reset();
        const EU = this.motion.step({
          dt: UU.dt,
          feet: UU.feet,
          heading: UU.heading,
          headTopY: UU.headTopY + this.rise,
          tuning: aU,
          timeS: UU.timeS
        });
        this.model.setPose(EU.pos, EU.yaw + Math.PI), this.model.setClip(null !== (pU = EU.clip) && void 0 !== pU ? pU : null);
        const cU = EU.seated && UU.onDrawnHead ? aU : null;
        cU !== this.perchedWith && (this.perchedWith = cU, this.setPerch()), this.setShown(!0), this.raiseNametag(aU.nametagRaise + this.rise), this.trail.update(this.trailOf(aU, UU.opacity), "flying" === EU.mode && EU.moving ? EU.pos : null, EU.yaw)
      }
      allowTrail(UU) {
        this.trailAllowed = UU
      }
      wearOver(UU) {
        UU !== this.rise && (this.rise = UU, this.setPerch())
      }
      refreshNametag() {
        0 !== this.raised && this.api.setNametagOffset(this.wearer, this.raised)
      }
      dispose() {
        this.freeModel(), this.trail.stop(), this.raiseNametag(0)
      }
      trailOf(UU, pU) {
        return this.trailAllowed && UU.trail ? Up(UU.trail, pU) : null
      }
      raiseNametag(UU) {
        UU !== this.raised && (this.raised = UU, this.api.setNametagOffset(this.wearer, UU))
      }
      freeModel() {
        var UU;
        null === (UU = this.model) || void 0 === UU || UU.dispose(), this.model = null, this.madeFrom = null, this.perchedWith = null, this.shown = !1, this.motion.reset()
      }
      setPerch() {
        var UU;
        const pU = this.perchedWith;
        var aU;
        if (!pU) return void(null === (aU = this.model) || void 0 === aU || aU.setPerch(null));
        const [EU, cU, XU] = pU.perchOffset;
        null === (UU = this.model) || void 0 === UU || UU.setPerch({
          Uc: this.wearer,
          offset: [EU, cU + this.rise, XU],
          yaw: pU.yawOffset
        })
      }
      setShown(UU) {
        this.model && UU !== this.shown && (this.shown = UU, this.model.setVisible(UU))
      }
    }
    const OU = new WeakMap;

    function Up(UU, pU) {
      if (pU >= 1) return UU;
      let aU = OU.get(UU);
      aU || (aU = new Map, OU.set(UU, aU));
      let EU = aU.get(pU);
      return EU || (EU = {
        particles: (0, mU.g)(UU.particles, pU),
        offset: UU.offset
      }, aU.set(pU, EU)), EU
    }
    class pp {
      constructor(UU, pU) {
        this.api = UU, this.opts = pU, this.particles = null, this.madeFrom = null, this.half = [0, 0, 0], this.emitting = !1, this.centre = [0, 0, 0]
      }
      update(UU, pU, aU) {
        let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== pU;
        if (UU !== this.madeFrom && this.stop(), !UU) return;
        const cU = EU && null !== pU;
        if (pU) {
          const {
            centre: EU
          } = this;
          if (gU(EU, pU, UU.offset, Math.sin(aU), Math.cos(aU)), this.particles) this.particles.moveTo(EU, this.half);
          else if (cU) {
            const pU = (0, mU.e)(UU);
            this.half = pU.half, this.particles = this.api.createParticles({
              ...pU.opts,
              isLocal: this.opts.local
            }, {
              pos: EU,
              half: pU.half
            }), this.madeFrom = UU, this.emitting = !0
          }
        }
        this.particles && cU !== this.emitting && (this.emitting = cU, this.particles.setEmitRate(cU ? UU.particles.emitRate : 0))
      }
      stop() {
        var UU;
        null === (UU = this.particles) || void 0 === UU || UU.stop(), this.particles = null, this.madeFrom = null
      }
    }
    class ap {
      constructor(UU, pU) {
        this.name = pU, this.particles = void 0, this.particles = new pp(UU, {
          local: !0
        })
      }
      update(UU) {
        const pU = (0, SU.h)(this.name),
          aU = null !== pU && UU.auraShown;
        this.particles.update(pU && Up(pU, UU.opacity), UU.placed ? UU.feet : null, UU.heading, aU)
      }
      stop() {
        this.particles.stop()
      }
    }
    const Ep = .25,
      cp = 48,
      Xp = 4,
      dp = 24,
      Hp = 12,
      sp = 12,
      hp = .6,
      Dp = 1 / LU.f.playerEyeToHeightRatio;

    function vp(UU, pU, aU) {
      const EU = UU.filter((UU => UU[pU] <= cp));
      return EU.sort(((UU, aU) => UU[pU] - aU[pU])), new Set(EU.slice(0, aU).map((UU => UU.id)))
    }

    function Ap() {
      let UU;
      const pU = new Map;
      let aU = 0,
        EU = 0;
      const cU = [0, 0, 0],
        XU = (0, GU.e)();
      let dU = !1,
        HU = 0;
      const sU = {
        feet: cU,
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

      function hU(aU) {
        const EU = [];
        (0, GU.b)(XU);
        for (const dU of UU.getPlayerIds()) {
          const HU = UU.getPlayerCosmetics(dU);
          if (!HU || !UU.readDrawnPosition(dU, cU)) continue;
          const sU = (0, SU.d)(HU, "pet"),
            hU = (0, SU.d)(HU, "aura"),
            DU = Math.hypot(cU[0] - aU[0], cU[1] - aU[1], cU[2] - aU[2]);
          if (DU <= cp && UU.isAlive(dU) && (UU.isLocalPlayer(dU) || UU.isEntityDrawn(dU)) && (0, GU.l)(XU, HU, null !== hU, null !== sU), null === sU && null === hU) continue;
          const vU = pU.get(dU);
          EU.push({
            id: dU,
            pet: sU,
            aura: hU,
            rise: null === sU ? 0 : kU(HU, (pU => UU.isArmourPartWorn(dU, pU))),
            petDist: null === sU ? 1 / 0 : DU - (null !== vU && void 0 !== vU && vU.pet ? Xp : 0),
            auraDist: null === hU ? 1 / 0 : DU - (null !== vU && void 0 !== vU && vU.aura ? Xp : 0)
          })
        }
        const HU = vp(EU, "petDist", dp),
          sU = UU.particlesEnabled(),
          hU = sU ? vp(EU, "auraDist", Hp) : new Set,
          vU = sU ? vp(EU.filter((UU => {
            var pU;
            return null !== UU.pet && HU.has(UU.id) && void 0 !== (null === (pU = (0, SU.k)(UU.pet)) || void 0 === pU ? void 0 : pU.trail)
          })), "petDist", sp) : new Set,
          AU = new Set;
        for (const {
            id: cU,
            pet: XU,
            aura: dU,
            rise: DU
          }
          of EU) {
          var nU, MU, KU, VU, bU;
          const aU = null !== (nU = pU.get(cU)) && void 0 !== nU ? nU : {
              id: cU,
              pet: null,
              aura: null,
              opacity: 1
            },
            EU = HU.has(cU) ? XU : null,
            sU = hU.has(cU) ? dU : null;
          var CU, rU, TU;
          if ((null === (MU = aU.pet) || void 0 === MU ? void 0 : MU.name) !== EU) null === (CU = aU.pet) || void 0 === CU || CU.dispose(), aU.pet = null === EU ? null : new wU(UU, cU, EU);
          else null === (rU = aU.pet) || void 0 === rU || rU.refreshNametag();
          if (null === (KU = aU.pet) || void 0 === KU || KU.wearOver(DU), null === (VU = aU.pet) || void 0 === VU || VU.allowTrail(vU.has(cU)), (null === (bU = aU.aura) || void 0 === bU ? void 0 : bU.name) !== sU) null === (TU = aU.aura) || void 0 === TU || TU.stop(), aU.aura = null === sU ? null : new ap(UU, sU);
          (aU.pet || aU.aura) && (pU.set(cU, aU), AU.add(cU))
        }
        for (const [UU, cU] of pU) AU.has(UU) || (DU(cU), pU.delete(UU));
        dU = !0
      }

      function DU(UU) {
        var pU, aU;
        null === (pU = UU.pet) || void 0 === pU || pU.dispose(), null === (aU = UU.aura) || void 0 === aU || aU.stop()
      }

      function vU(pU, aU) {
        var EU, XU;
        const {
          id: dU
        } = pU, hU = UU.readDrawnPosition(dU, cU) ? UU.getDrawnHeading(dU) : null, DU = null === hU ? null : UU.getDrawnEyeHeight(dU);
        sU.placed = null !== hU && null !== DU, sU.petShown = !1, sU.auraShown = !1;
        let vU = !1;
        if (null !== hU && null !== DU) {
          const EU = aU.cameraPosition;
          sU.heading = hU, sU.headTopY = cU[1] + DU * Dp;
          const XU = UU.isAlive(dU);
          if (vU = XU && UU.isLocalPlayer(dU) && Math.hypot(EU[0] - cU[0], EU[1] - cU[1] - DU, EU[2] - cU[2]) < hp, sU.onDrawnHead = !vU, vU) sU.heading = aU.cameraHeading, sU.petShown = null !== pU.pet && UU.showOwnInFirstPerson(pU.pet.name), sU.auraShown = null !== pU.aura && UU.showOwnInFirstPerson(pU.aura.name);
          else {
            const aU = XU && UU.isEntityDrawn(dU);
            sU.petShown = aU, sU.auraShown = aU, aU && (pU.opacity = UU.getServerOpacity(dU))
          }
        }
        sU.opacity = vU ? 1 : pU.opacity, null === (EU = pU.pet) || void 0 === EU || EU.update(sU), null === (XU = pU.aura) || void 0 === XU || XU.update(sU), HU += (pU.pet && sU.petShown ? 1 : 0) + (pU.aura && sU.auraShown ? 1 : 0)
      }
      return {
        onCreate(pU) {
          UU = pU
        },
        onAfterRender(UU, cU) {
          const DU = UU / 1e3;
          EU += DU, aU -= DU, aU <= 0 && (aU = Ep, hU(cU.cameraPosition)), sU.dt = DU, sU.timeS = EU, HU = 0;
          for (const aU of pU.values()) vU(aU, cU);
          dU && (dU = !1, (0, GU.g)(XU, HU))
        },
        onClose() {
          for (const UU of pU.values()) DU(UU);
          pU.clear()
        }
      }
    }
    var np = aU(13802),
      Mp = aU(10610),
      Kp = aU(66568),
      Vp = aU(10713),
      bp = aU(1690),
      Cp = aU(2733),
      rp = aU(28),
      Tp = aU(2791),
      fp = aU(1944),
      Wp = aU(43361),
      qp = aU(2728),
      lp = aU(1566),
      Rp = aU(31),
      Fp = aU(43);
    const Pp = 10,
      Ip = "glassJoinCount",
      Zp = "glassCrouchTipSeen",
      xp = 5e3,
      zp = 2e3,
      Bp = 3,
      Yp = 3e5;
    let Np = !1,
      Lp = null,
      Gp = !1,
      Sp = 0;

    function ip() {
      return Np || !0 !== Fp.g.getItem(Zp) || (Np = !0), Np
    }

    function jp() {
      Np = !0, Fp.g.setItem(Zp, !0)
    }

    function ep(UU) {
      ip() || ("separate" !== UU ? (Lp ??= Number(Fp.g.getItem(Ip)) || 0, Lp < Pp && (Lp++, Fp.g.setItem(Ip, Lp)), Lp < Pp || Gp || !1 === Tp.e.values.canCrouch || yp() || (Gp = !0, (0, lp.v)(bp.y, {
        maxAgeMs: Yp
      }).then((UU => {
        !0 !== UU || ip() || yp() ? Gp = !1 : Jp()
      })))) : jp())
    }

    function Qp() {
      var UU;
      if ((0, fp.m)()) return "";
      const pU = null === (UU = qp.D.crouch) || void 0 === UU ? void 0 : UU.find((UU => !(0, Cp.d)(UU) && "ControlLeft" !== UU && "ControlRight" !== UU));
      return (0, qp.q)(null !== pU && void 0 !== pU ? pU : (0, qp.t)("crouch"))
    }

    function tp() {
      if (rp.e.get("isTouchScreen")) return Rp.n.Ov("showBottomMessage", {
        message: [{
          translationKey: "glassTip:crouchTouch"
        }],
        timeoutLength: xp,
        type: "Warning",
        raised: !0
      }), (0, Wp.b)(xp), !0;
      const UU = Qp();
      return Rp.n.Ov("showBottomMessage", {
        message: [UU ? {
          translationKey: "glassTip:crouchKey",
          params: {
            key: UU
          }
        } : {
          translationKey: "glassTip:crouch"
        }],
        timeoutLength: xp,
        type: "Warning"
      }), !1
    }

    function Jp() {
      if (tp()) {
        const UU = (0, Rp.o)("showBottomMessage", (() => {
            clearTimeout(pU), UU(), (0, Wp.b)(0)
          })),
          pU = setTimeout(UU, xp)
      }
      const UU = (0, Rp.o)("showBottomMessage", (() => {
          clearTimeout(pU), UU(), Sp++, Sp >= Bp && jp(), Gp = !1
        })),
        pU = setTimeout((() => {
          UU(), yp() || jp(), Gp = !1
        }), zp)
    }

    function yp() {
      return rp.e.get("isUiHiddenByCamera") || rp.e.get("isUiHiddenByPostMatch")
    }

    function kp(UU) {
      let pU;
      return {
        onCreate(UU) {
          pU = UU
        },
        onPlayerChangeBlock(aU, EU, cU, XU, dU, HU) {
          if (aU !== UU || !(HU in Mp.l)) return;
          const sU = (0, Mp.n)(HU);
          if (void 0 === (0, Kp.w)(sU) || 0 !== (0, Kp.l)(sU)) return;
          const hU = (0, Kp.f)(sU),
            DU = (0, Kp.h)(sU);
          if (0 === (hU & DU)) return void ep("separate");
          Vp.h.some(((UU, aU) => {
            let [dU, HU, vU] = UU;
            const AU = pU.getBlockId(EU + dU, cU + HU, XU + vU);
            return 0 !== (hU & DU & 1 << aU) && (0, Kp.B)(sU, AU) && 0 !== ((0, Kp.f)(AU) & 1 << (0, Vp.q)(aU))
          })) && ep("joined")
        }
      }
    }
    var op = aU(66573),
      gp = aU(66581),
      mp = aU(43585);
    const wp = "worldBuilderSelection";
    var Op = aU(66599),
      Ua = aU(66608);
    const pa = .06,
      aa = .02,
      Ea = {
        rgb: [1, 1, 1],
        alpha: .8,
        onTop: !0
      },
      ca = {
        rgb: [1, 1, 1],
        alpha: .06
      },
      Xa = (Op.l + aa) / Op.l,
      da = (0, Op.c)().map((UU => {
        let [pU, aU, EU, cU, XU, dU] = UU;
        return [pU * Xa, aU * Xa, EU * Xa, cU * Xa, XU * Xa, dU * Xa]
      })),
      Ha = [{
        rgb: [1, .45, .35],
        alpha: Op.n
      }, {
        rgb: [.35, .65, 1],
        alpha: Op.n
      }];

    function sa() {
      let UU, pU = [];
      const aU = [null, null];

      function cU(pU, EU) {
        const cU = aU[pU];
        null !== cU ? UU.setGameMesh(cU, EU ? {
          anchor: EU,
          visible: !0
        } : {
          visible: !1
        }) : EU && (aU[pU] = (0, Ua.j)(UU, da, Ha[pU], EU))
      }

      function XU(aU) {
        let [XU, dU] = aU;
        for (const EU of pU) UU.disposeGameMesh(EU);
        if (pU = [], XU && dU) {
          const {
            low: aU,
            high: cU
          } = (0, EU.Rb)(XU, dU), HU = [cU[0] + 1, cU[1] + 1, cU[2] + 1], sU = [(aU[0] + HU[0]) / 2, (aU[1] + HU[1]) / 2, (aU[2] + HU[2]) / 2], hU = [HU[0] - aU[0] + 2 * aa, HU[1] - aU[1] + 2 * aa, HU[2] - aU[2] + 2 * aa];
          pU = [(0, Ua.i)(UU, [
            [sU, hU]
          ], ca), (0, Ua.i)(UU, (0, Ua.l)(aU, HU, pa), Ea)]
        }
        cU(0, XU), cU(1, (0, mp.e)(XU, dU) ? null : dU)
      }
      return {
        onCreate(pU) {
          UU = pU
        },
        onReceivedMessageFromServer(UU, pU) {
          UU === wp && XU(pU)
        }
      }
    }

    function ha(UU, pU, aU, EU) {
      return {
        cosmeticCompanions: Ap(),
        dialogue: TU(EU.localPlayerId),
        fishing: bU(EU.localPlayerId),
        furnaceSmoke: NU(),
        glassCrouchTip: kp(EU.localPlayerId),
        ironChest: cU(),
        lavaParticles: (0, gp.b)(EU.localPlayerId),
        localBlockBroken: (0, np.c)(),
        magnetLoot: (0, op.e)(),
        worldBuilderSelection: sa()
      }
    }

    function Da(UU, pU) {
      for (const cU of [UU, ...null !== pU && void 0 !== pU ? pU : []]) try {
        var aU;
        null === cU || void 0 === cU || null === (aU = cU.onClose) || void 0 === aU || aU.call(cU)
      } catch (EU) {
        console.error("Error in client onClose callback", EU)
      }
    }
  },
  66608: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => sU,
      e: () => dU,
      f: () => HU,
      g: () => hU,
      i: () => vU,
      j: () => AU,
      l: () => DU
    });
    const EU = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      cU = [0, 1, 2, 0, 2, 3],
      XU = [4, 5];

    function dU(UU, pU, aU, EU, cU) {
      for (let dU = 0; dU < 6; dU++) XU.includes(dU) === cU && nU(UU, pU, aU, EU, dU)
    }

    function HU(UU, pU, aU, EU) {
      for (let cU = 0; cU < 6; cU++) nU(UU, pU, aU, EU, cU)
    }

    function sU(UU, pU, aU, EU, cU) {
      for (let XU = 0; XU < 3; XU++) {
        const [dU, sU] = [(XU + 1) % 3, (XU + 2) % 3];
        for (const hU of [-1, 1])
          for (const DU of [-1, 1]) {
            const vU = [aU[0], aU[1], aU[2]];
            vU[dU] += hU * EU[dU] / 2, vU[sU] += DU * EU[sU] / 2;
            const AU = [cU, cU, cU];
            AU[XU] = EU[XU] + cU, HU(UU, pU, vU, AU)
          }
      }
    }

    function hU(UU, pU, aU, XU, dU) {
      for (let HU = 0; HU < 6; HU++)
        for (const sU of [0, 1]) {
          const [hU, DU, vU] = [sU + 2, sU + 1, (sU + 3) % 4], AU = UU.length / 3;
          for (const [pU, cU] of [
              [sU, DU],
              [hU, DU],
              [hU, vU],
              [sU, vU]
            ])
            for (let sU = 0; sU < 3; sU++) {
              const hU = EU[3 * (4 * HU + pU) + sU],
                DU = EU[3 * (4 * HU + cU) + sU];
              UU.push((hU + (DU - hU) * dU) * XU / 2 + aU[sU])
            }
          for (const UU of cU) pU.push(AU + UU)
        }
    }

    function DU(UU, pU, aU) {
      const EU = [pU[0] - UU[0], pU[1] - UU[1], pU[2] - UU[2]],
        cU = [(UU[0] + pU[0]) / 2, (UU[1] + pU[1]) / 2, (UU[2] + pU[2]) / 2],
        XU = [];
      for (let dU = 0; dU < 3; dU++) {
        const HU = (dU + 1) % 3,
          sU = (dU + 2) % 3;
        for (const hU of [UU[HU], pU[HU]])
          for (const DU of [UU[sU], pU[sU]]) {
            const UU = [0, 0, 0],
              pU = [aU, aU, aU];
            UU[dU] = cU[dU], pU[dU] = EU[dU] + aU, UU[HU] = hU, UU[sU] = DU, XU.push([UU, pU])
          }
      }
      return XU
    }

    function vU(UU, pU, aU) {
      const EU = pU[0][0],
        cU = [],
        XU = [];
      for (const [dU, sU] of pU) HU(cU, XU, [dU[0] - EU[0], dU[1] - EU[1], dU[2] - EU[2]], sU);
      return UU.createGameMesh({
        positions: cU,
        indices: XU
      }, aU, EU)
    }

    function AU(UU, pU, aU, EU) {
      const cU = [],
        XU = [];
      for (const [dU, sU, hU, DU, vU, AU] of pU) HU(cU, XU, [DU + .5, vU + .5, AU + .5], [dU, sU, hU]);
      return UU.createGameMesh({
        positions: cU,
        indices: XU
      }, aU, EU)
    }

    function nU(UU, pU, aU, XU, dU) {
      let [HU, sU, hU] = aU, [DU, vU, AU] = XU;
      const nU = UU.length / 3;
      for (let cU = 4 * dU; cU < 4 * dU + 4; cU++) UU.push(EU[3 * cU] * DU / 2 + HU, EU[3 * cU + 1] * vU / 2 + sU, EU[3 * cU + 2] * AU / 2 + hU);
      for (const EU of cU) pU.push(nU + EU)
    }
  },
  13802: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => XU,
      d: () => cU
    });
    var EU = aU(31);
    const cU = "localBlockBroken";

    function XU() {
      return {
        onPlayerChangeBlock(UU, pU, aU, XU, dU, HU) {
          "Air" === HU && EU.n.Ov(cU)
        }
      }
    }
  },
  43585: (UU, pU, aU) => {
    function EU(UU, pU) {
      return null === UU || null === pU ? UU === pU : UU[0] === pU[0] && UU[1] === pU[1] && UU[2] === pU[2]
    }

    function cU(UU) {
      return [UU[0] + .5, UU[1] + .5, UU[2] + .5]
    }
    aU.d(pU, {
      b: () => cU,
      e: () => EU
    })
  },
  66568: (UU, pU, aU) => {
    aU.d(pU, {
      B: () => fU,
      c: () => MU,
      f: () => vU,
      h: () => nU,
      l: () => KU,
      m: () => bU,
      n: () => VU,
      p: () => CU,
      s: () => rU,
      w: () => DU,
      x: () => TU
    });
    var EU = aU(10610),
      cU = aU(10713),
      XU = aU(10720),
      dU = aU(10728);
    let HU;

    function sU(UU, pU, aU) {
      return 64 * (UU - 1 + Number(UU === XU.l && void 0 !== aU && (0, XU.Z)(pU, aU))) + pU
    }

    function hU() {
      if (HU) return HU;
      let UU = 0;
      for (const cU of Object.keys(EU.l)) UU = Math.max(UU, EU.l[cU].id);
      const pU = {
          rootOf: new Uint16Array(UU + 1),
          maskOf: new Int8Array(UU + 1).fill(-1),
          variants: new Map,
          joinableOf: new Uint8Array(UU + 1),
          fixedOf: new Uint8Array(UU + 1),
          paneAxisOf: new Uint8Array(UU + 1),
          paneRootOf: new Uint16Array(UU + 1),
          paneArmsOf: new Uint8Array(UU + 1),
          paneSheetOf: new Uint8Array(UU + 1),
          paneVariants: new Map,
          lookOf: new Uint16Array(UU + 1)
        },
        aU = (UU, aU, cU, dU, HU, hU, DU) => {
          const vU = (0, EU.n)(HU);
          pU.paneAxisOf[vU] = cU, pU.paneRootOf[vU] = UU, cU === XU.l && (pU.paneArmsOf[vU] = dU & XU.b), pU.paneSheetOf[vU] = null !== DU && void 0 !== DU ? DU : 0, pU.lookOf[vU] = aU, hU && (pU.rootOf[vU] = UU, pU.maskOf[vU] = dU, pU.joinableOf[vU] = cU === XU.l ? 0 : (0, XU.M)(cU));
          let AU = pU.paneVariants.get(UU);
          AU || (AU = [], pU.paneVariants.set(UU, AU)), AU[sU(cU, dU, DU)] = vU
        },
        hU = (UU, pU, EU, cU, dU) => {
          const HU = (0, XU.Q)(EU);
          for (const sU of (0, XU._)(EU) ? [HU, (0, XU.eb)(HU)] : [(0, XU.I)(EU)]) aU(UU, pU, XU.l, EU, (0, XU.Y)(cU, XU.l, EU, sU), dU, sU)
        };
      for (const dU of Object.keys(EU.l)) {
        const UU = EU.l[dU];
        if (Number.isNaN(Number(dU)) && "" === UU.meta.metaStr)
          if ((0, cU.s)(dU, EU.l)) {
            const HU = [];
            for (let aU = 0; aU <= cU.b; aU++) {
              const XU = (0, EU.n)((0, cU.r)(dU, aU));
              HU.push(XU), pU.rootOf[XU] = UU.id, pU.maskOf[XU] = aU, pU.joinableOf[XU] = cU.b, XU !== UU.id && 0 !== aU && (pU.lookOf[XU] = UU.id)
            }
            pU.variants.set(UU.id, HU);
            const sU = (0, EU.n)((0, XU.U)(dU), !0);
            if (null !== sU) {
              for (const pU of [XU.f, XU.e])
                for (const EU of (0, XU.T)(pU)) aU(sU, UU.id, pU, EU, (0, XU.Y)((0, XU.U)(dU), pU, EU), !0, pU);
              for (const pU of XU.i)
                for (const aU of XU.s) hU(sU, UU.id, pU | aU, (0, XU.U)(dU), !0)
            }
          } else if ((0, XU.$)(dU)) {
          const pU = (0, XU.U)(dU),
            cU = (0, EU.n)(pU, !0);
          if (null !== cU) {
            for (const EU of [XU.f, XU.e]) aU(cU, UU.id, EU, 0, (0, XU.gb)(pU, EU), !1, EU);
            for (const aU of XU.i) hU(cU, UU.id, aU, pU, !1)
          }
        }
      }
      for (const XU of Object.keys(EU.l)) {
        var DU;
        const UU = EU.l[XU];
        if (!Number.isNaN(Number(XU)) || !0 !== UU.connectedTexture || !((0, dU.x)(XU) in EU.l)) continue;
        const aU = (0, dU.p)(null !== (DU = UU.texturePerSide) && void 0 !== DU ? DU : []),
          HU = [];
        for (let sU = 0; sU < 16; sU++) {
          const hU = (0, dU.t)(aU, sU),
            DU = (0, EU.n)((0, dU.z)(XU, hU, aU));
          HU[hU] = DU, pU.rootOf[DU] = UU.id, pU.maskOf[DU] = hU, pU.joinableOf[DU] = cU.b & ~aU, pU.fixedOf[DU] = aU
        }
        pU.variants.set(UU.id, HU)
      }
      return HU = pU, pU
    }

    function DU(UU) {
      return hU().rootOf[UU] || void 0
    }

    function vU(UU) {
      var pU;
      return null !== (pU = hU().maskOf[UU]) && void 0 !== pU ? pU : -1
    }

    function AU(UU, pU) {
      var aU;
      const EU = null === (aU = hU().variants.get(UU)) || void 0 === aU ? void 0 : aU[pU];
      if (void 0 === EU) throw new Error(`No connected glass variant of ${UU} with joins ${pU}`);
      return EU
    }

    function nU(UU) {
      var pU;
      return null !== (pU = hU().joinableOf[UU]) && void 0 !== pU ? pU : 0
    }

    function MU(UU) {
      var pU;
      return null !== (pU = hU().fixedOf[UU]) && void 0 !== pU ? pU : 0
    }

    function KU(UU) {
      var pU;
      return null !== (pU = hU().paneAxisOf[UU]) && void 0 !== pU ? pU : 0
    }

    function VU(UU) {
      return hU().paneRootOf[UU] || void 0
    }

    function bU(UU) {
      var pU;
      return null !== (pU = hU().paneArmsOf[UU]) && void 0 !== pU ? pU : 0
    }

    function CU(UU) {
      return hU().paneSheetOf[UU] || void 0
    }

    function rU(UU, pU, aU, EU) {
      var cU;
      if (pU === XU.l && (0, XU._)(aU) && void 0 === EU) throw new Error(`The L of ${UU} with joins ${aU} needs its sheet`);
      const dU = 0 === (aU & ~(pU === XU.l ? 63 : (0, XU.M)(pU))) ? null === (cU = hU().paneVariants.get(UU)) || void 0 === cU ? void 0 : cU[sU(pU, aU, EU)] : void 0;
      if (void 0 === dU) throw new Error(`No glass pane variant of ${UU} across ${pU} with joins ${aU}`);
      return dU
    }

    function TU(UU, pU) {
      const aU = DU(UU),
        EU = KU(UU);
      if (void 0 === aU) throw new Error(`${UU} is no connected glass`);
      return 0 === EU ? AU(aU, pU) : rU(aU, EU, pU, CU(UU))
    }

    function fU(UU, pU) {
      const aU = DU(UU),
        EU = KU(UU);
      return void 0 !== aU && EU !== XU.l && DU(pU) === aU && KU(pU) === EU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);