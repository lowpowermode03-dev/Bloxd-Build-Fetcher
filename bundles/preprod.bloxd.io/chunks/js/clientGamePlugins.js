export const id = 36;
export const ids = [36];
export const modules = {
  42365: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => KV,
      e: () => yV
    });
    var kV = FV(76),
      iV = FV(27),
      lV = FV(1966);
    const fV = "crouchKeyHint";

    function KV(VV) {
      iV.i.wX(fV, VV)
    }

    function yV() {
      const [VV, GV] = (0, kV.useState)(!1), FV = (0, kV.useRef)(null);
      return (0, lV.d)("crouchKeyHint", (VV => {
        null !== FV.current && clearTimeout(FV.current), GV(VV > 0), FV.current = VV > 0 ? setTimeout((() => {
          GV(!1)
        }), VV) : null
      })), (0, kV.useEffect)((() => () => {
        null !== FV.current && clearTimeout(FV.current)
      }), []), VV
    }
  },
  65215: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => IV,
      f: () => kV,
      g: () => KV,
      k: () => iV,
      o: () => fV
    });
    const kV = 1.001,
      iV = .501,
      lV = .025,
      fV = .75;
    const KV = .08,
      yV = 4;

    function IV() {
      const VV = iV,
        GV = lV,
        FV = VV - GV / 2,
        kV = (2 * VV - 2 * GV) / (2 * yV - 1),
        fV = [];
      for (const iV of [-FV, FV])
        for (const lV of [-FV, FV])
          for (let FV = 0; FV < yV; FV++) {
            const KV = -VV + GV + kV * (2 * FV + .5);
            fV.push([kV, GV, GV, KV, iV, lV]), fV.push([GV, kV, GV, iV, KV, lV]), fV.push([GV, GV, kV, iV, lV, KV])
          }
      for (const iV of [-FV, FV])
        for (const VV of [-FV, FV])
          for (const kV of [-FV, FV]) fV.push([GV, GV, GV, iV, VV, kV]);
      return fV
    }
  },
  54424: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => lV,
      g: () => fV
    });
    var kV = FV(3972);

    function iV(VV) {
      return void 0 === VV ? void 0 : [VV[0], VV[1], VV[2]]
    }

    function lV(VV) {
      const GV = VV.particles;
      return {
        opts: {
          texture: GV.texture,
          capacity: GV.capacity,
          minLifeTime: GV.minLifeTime,
          maxLifeTime: GV.maxLifeTime,
          minSize: GV.minSize,
          maxSize: GV.maxSize,
          minEmitPower: GV.minEmitPower,
          maxEmitPower: GV.maxEmitPower,
          emitRate: GV.emitRate,
          gravity: iV(GV.gravity),
          dir1: iV(GV.dir1),
          dir2: iV(GV.dir2),
          colorGradients: GV.colorGradients,
          blendMode: GV.blendMode
        },
        half: [GV.width / 2, GV.height / 2, GV.depth / 2]
      }
    }

    function fV(VV, GV) {
      const FV = FV => {
        switch (VV.blendMode) {
          case kV.b.OneOne:
            return [FV[0] * GV, FV[1] * GV, FV[2] * GV, FV[3]];
          case kV.b.Multiply:
            return [255 - (255 - FV[0]) * GV, 255 - (255 - FV[1]) * GV, 255 - (255 - FV[2]) * GV, FV[3]];
          default:
            return [FV[0], FV[1], FV[2], FV[3] * GV]
        }
      };
      return {
        ...VV,
        colorGradients: VV.colorGradients.map((VV => ({
          ...VV,
          minColor: FV(VV.minColor),
          ...VV.maxColor && {
            maxColor: FV(VV.maxColor)
          }
        })))
      }
    }
  },
  7938: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => dV,
      g: () => XV
    });
    var kV = FV(7941),
      iV = FV(21);
    const lV = .25,
      fV = .85,
      KV = .02,
      yV = .01;

    function IV(VV, GV, FV, kV, iV, lV, KV) {
      const {
        waveform: yV,
        pitchHz: IV,
        attackMs: dV,
        releaseMs: XV,
        lowpassHz: MV
      } = FV, LV = iV + kV.durationMs / 1e3, jV = IV * 2 ** (kV.semitones / 12), RV = VV.createOscillator();
      RV.type = yV, RV.frequency.setValueAtTime(jV, iV), RV.frequency.exponentialRampToValueAtTime(jV * 2 ** (kV.glideSemitones / 12), LV);
      const eV = iV + Math.min(dV, kV.durationMs) / 1e3,
        gV = VV.createGain();
      gV.gain.setValueAtTime(0, iV), gV.gain.linearRampToValueAtTime(lV, eV), gV.gain.linearRampToValueAtTime(lV * fV, Math.max(eV, LV - XV / 1e3)), gV.gain.linearRampToValueAtTime(0, LV);
      const YV = [RV];
      if (null !== MV) {
        const GV = VV.createBiquadFilter();
        GV.type = "lowpass", GV.frequency.value = MV, YV.push(GV)
      }
      YV.push(gV, GV);
      for (let fV = 1; fV < YV.length; fV++) YV[fV - 1].connect(YV[fV]);
      return RV.onended = () => {
        for (const VV of YV.slice(0, -1)) VV.disconnect();
        KV()
      }, RV.start(iV), RV.stop(LV), RV
    }

    function dV(VV, GV, FV, kV, iV, fV) {
      if (0 === kV.length) return fV(), () => {};
      const dV = lV * FV.volume * iV,
        XV = VV.createGain();
      XV.connect(GV);
      const MV = VV.currentTime + KV,
        LV = new Set;
      for (const lV of kV) {
        const GV = IV(VV, XV, FV, lV, MV + lV.atMs / 1e3, dV * lV.level, (() => {
          LV.delete(GV), 0 === LV.size && (XV.disconnect(), fV())
        }));
        LV.add(GV)
      }
      return () => {
        const GV = VV.currentTime;
        XV.gain.setTargetAtTime(0, GV, yV);
        for (const VV of LV) try {
          VV.stop(GV + 5 * yV)
        } catch {}
      }
    }

    function XV(VV, GV) {
      var FV;
      const lV = kV.Howler.ctx,
        fV = kV.Howler.masterGain;
      if (!lV || !fV || !iV.e.get("soundOnFromAd")) return () => {};
      const KV = kV.Howler;
      return null === (FV = KV._autoResume) || void 0 === FV || FV.call(KV), dV(lV, fV, VV, GV, iV.e.get("soundVolume"), (() => {
        var VV;
        null === (VV = KV._autoSuspend) || void 0 === VV || VV.call(KV)
      }))
    }
  },
  65186: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      closeClientGame: () => gF,
      createDefaultClientPlugins: () => eF
    });
    var kV = FV(169);

    function iV() {
      let VV;
      return {
        onCreate(GV) {
          VV = GV
        },
        altVetoBlocks: ["Iron Chest"],
        onPlayerAttemptAltAction(GV, FV, iV, lV, fV, KV) {
          var yV, IV;
          if ("Iron Chest" !== VV.getMetaInfo(fV).rootName) return;
          if (!VV.hasEffect(GV, "Thief")) return;
          const dV = VV.getBlockData(FV, iV, lV);
          return VV.getPlayerDbId(GV) !== (null === dV || void 0 === dV || null === (yV = dV.persisted) || void 0 === yV || null === (IV = yV.shared) || void 0 === IV ? void 0 : IV.ownerDbId) ? (VV.sendMessage(GV, [{
            str: {
              translationKey: "ironChest:thievesCannotOpen"
            },
            style: {
              color: kV.s.redUiText
            }
          }]), "preventAction") : void 0
        }
      }
    }
    var lV = FV(3972),
      fV = FV(799);
    const KV = 8.4,
      yV = 1e-4,
      IV = .15,
      dV = .04,
      XV = [.12, .04, .12],
      MV = 26,
      LV = {
        texture: "fishingFishSilhouette",
        mipmaps: !1,
        capacity: 1,
        minLifeTime: yV,
        maxLifeTime: yV,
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
        blendMode: lV.b.Standard
      },
      jV = {
        texture: "bubble",
        mipmaps: !1,
        capacity: 96,
        minLifeTime: .3,
        maxLifeTime: .65,
        minSize: .08,
        maxSize: .19,
        minEmitPower: .2,
        maxEmitPower: .55,
        emitRate: MV,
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
        blendMode: lV.b.Standard
      },
      RV = [0, 0, 0],
      eV = [0, 0, 0];

    function gV(VV) {
      const GV = new Map;
      let FV = null;

      function kV(VV) {
        var GV, FV;
        null === (GV = VV.bubbles) || void 0 === GV || GV.stop(), null === (FV = VV.fish) || void 0 === FV || FV.stop()
      }

      function iV(FV) {
        if (!FV.readDrawnPosition(VV, eV)) {
          for (const VV of GV.values()) {
            var kV;
            null === (kV = VV.bubbles) || void 0 === kV || kV.setEmitRate(0)
          }
          return
        }
        const iV = performance.now();
        for (const [VV, fV] of GV) {
          var lV;
          if (null === (lV = fV.bubbles) || void 0 === lV || lV.setEmitRate(0), !FV.readDrawnPosition(VV, RV)) continue;
          if (!((RV[0] - eV[0]) ** 2 + (RV[1] - eV[1]) ** 2 + (RV[2] - eV[2]) ** 2 < 900)) continue;
          const GV = Math.max(0, fV.biteAt - iV),
            kV = fV.approachDurationMs > 0 ? Math.min(1, 1 - GV / fV.approachDurationMs) : 1,
            yV = (fV.approachDurationMs - GV) / 1e3,
            gV = fV.phase + .25 * Math.sin(1.7 * yV + fV.phase),
            YV = Math.min(fV.approachDurationMs / 3e3 * 2.8, KV) * (1 - kV) * (1 + .15 * Math.sin(2.1 * yV + fV.phase)),
            wV = Math.min(1, 4 * (1 - kV)),
            oV = (.45 * Math.sin(4.1 * yV + fV.phase) + .18 * Math.sin(9.7 * yV + 2 * fV.phase)) * wV,
            OV = RV[0] + Math.cos(gV) * YV - Math.sin(gV) * oV,
            tV = Math.ceil(fV.surfaceY),
            qV = RV[2] + Math.sin(gV) * YV + Math.cos(gV) * oV,
            {
              fishAt: AV,
              bubblesAt: TV
            } = fV;
          AV[0] = TV[0] = OV, AV[1] = tV + IV, TV[1] = tV + dV, AV[2] = TV[2] = qV, fV.fish ??= FV.createParticles(LV, {
            pos: AV
          }), fV.fish.moveTo(AV), fV.fish.emit(1), fV.bubbles ??= FV.createParticles(jV, {
            pos: TV,
            half: XV
          }), fV.bubbles.moveTo(TV), fV.bubbles.setEmitRate(MV + 32 * (.5 + .5 * Math.sin(9 * yV + fV.phase)) ** 4 + 13 * kV)
        }
      }
      return {
        onCreate(VV) {
          FV = VV
        },
        onAfterRender() {
          FV && iV(FV)
        },
        onClose() {
          for (const VV of GV.values()) kV(VV);
          GV.clear(), FV = null
        },
        onReceivedMessageFromServer(VV, FV) {
          if (VV !== fV.x) return;
          const {
            hookId: iV,
            waiting: lV
          } = FV;
          if (lV) GV.has(iV) || GV.set(iV, {
            bubbles: null,
            fish: null,
            fishAt: [0, 0, 0],
            bubblesAt: [0, 0, 0],
            biteAt: performance.now() + lV.remainingMs,
            approachDurationMs: lV.durationMs,
            surfaceY: lV.surfaceY,
            phase: Math.random() * Math.PI * 2
          });
          else {
            const VV = GV.get(iV);
            VV && kV(VV), GV.delete(iV)
          }
        }
      }
    }
    var YV = FV(7938),
      wV = FV(7931);

    function oV(VV) {
      let GV, FV = null,
        kV = null;
      const iV = () => {
        var VV;
        null === (VV = kV) || void 0 === VV || VV(), kV = null
      };
      return {
        onCreate(kV) {
          GV = kV, FV = GV.getClientOption(VV, "dialogue")
        },
        onAfterRender() {
          if (!GV) return;
          const lV = GV.getClientOption(VV, "dialogue");
          if (lV === FV) return;
          if (FV = lV, iV(), !lV || !1 === lV.animateIn) return;
          const {
            plan: fV,
            synth: KV
          } = (0, wV.e)(lV);
          KV && (kV = (0, YV.g)(KV, fV.blips))
        },
        onClose: iV
      }
    }
    var OV = FV(9907),
      tV = FV(65188);
    const qV = [
        [-.3125, -.25],
        [.3125, -.25],
        [.3125, .25],
        [-.3125, .25]
      ],
      AV = [0, 1 / 3, 1, 1 / 3, 1, 0, 0, 0],
      TV = [0, 1, 2, 0, 2, 3];

    function cV(VV, GV, FV) {
      var kV;
      let [iV, lV, fV] = GV;
      if (VV.hasPackModel("Furnace")) return null;
      const KV = ((null !== (kV = VV.getMetaInfo(FV).rot) && void 0 !== kV ? kV : 1) - 1) * Math.PI / 2,
        yV = Math.PI + KV,
        IV = Math.cos(yV),
        dV = Math.sin(yV),
        XV = [];
      for (const [jV, RV] of qV) XV.push(jV * IV, RV, -jV * dV);
      const MV = {
          positions: XV,
          indices: TV,
          uvs: AV
        },
        LV = [iV + .5 + .51 * Math.sin(KV), lV + .375, fV + .5 + .51 * Math.cos(KV)];
      return VV.createGameMesh(MV, {
        kind: "furnaceFire"
      }, LV)
    }

    function pV(VV) {
      return Math.floor(VV / 200) % 3
    }

    function aV(VV, GV, FV) {
      VV.setGameMesh(GV, {
        uvOffset: [0, FV / 3]
      })
    }
    const BV = [.12, .025, .12],
      mV = OV.d,
      DV = [{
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
          blendMode: lV.b.Standard,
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
          blendMode: lV.b.Add,
          soft: !1
        },
        perSecond: 6
      }];

    function CV(VV, GV) {
      var FV;
      const kV = VV.getMetaInfo(GV);
      return "Furnace" === kV.rootName ? null !== (FV = kV.rot) && void 0 !== FV ? FV : 1 : null
    }
    class UV {
      constructor() {
        this.puffers = null, this.smokes = [], this.renderFrame = 0, this.shownFireFrame = -1, this.centre = [0, 0, 0]
      }
      start(VV, GV) {
        const FV = VV.getBlockId(GV[0], GV[1], GV[2]),
          kV = CV(VV, FV);
        if (null === kV) return;
        const iV = performance.now();
        let lV = this.smokes.find((VV => VV.pos[0] === GV[0] && VV.pos[1] === GV[1] && VV.pos[2] === GV[2] && VV.rot === kV));
        if (lV || (lV = {
            pos: [GV[0], GV[1], GV[2]],
            rot: kV,
            endMs: iV,
            lastBurstMs: -1 / 0,
            pending: new Array(DV.length).fill(0),
            fire: cV(VV, GV, FV)
          }, this.smokes.push(lV), null !== lV.fire && (aV(VV, lV.fire, pV(iV)), this.shownFireFrame = -1)), lV.endMs = iV + mV, this.smokes.length > 4) {
          const GV = this.smokes.reduce(((VV, GV) => GV.endMs < VV.endMs ? GV : VV));
          JV(VV, GV), this.smokes.splice(this.smokes.indexOf(GV), 1)
        }
        iV - lV.lastBurstMs >= 300 && (lV.lastBurstMs = iV, DV.forEach(((VV, GV) => {
          lV.pending[GV] += VV.style.count
        })))
      }
      onAfterRender(VV, GV) {
        if (0 === this.smokes.length) return;
        this.renderFrame++;
        const FV = performance.now();
        this.smokes = this.smokes.filter((GV => {
          const [kV, iV, lV] = GV.pos, fV = FV < GV.endMs && CV(VV, VV.getBlockId(kV, iV, lV)) === GV.rot;
          return fV || JV(VV, GV), fV
        }));
        const kV = pV(FV);
        if (kV !== this.shownFireFrame) {
          this.shownFireFrame = kV;
          for (const GV of this.smokes) null !== GV.fire && aV(VV, GV.fire, kV)
        }
        if (!VV.particlesEnabled()) {
          for (const VV of this.smokes) VV.pending.fill(0);
          return
        }
        const iV = Math.min(GV, 250) / 1e3;
        for (const lV of this.smokes) {
          const [GV, kV, fV] = lV.pos;
          if (0 !== VV.getBlockId(GV, kV + 1, fV)) {
            lV.pending.fill(0);
            continue
          }
          const KV = (lV.endMs - FV) / mV,
            yV = this.centre;
          yV[0] = GV + .5, yV[1] = kV + 1.275, yV[2] = fV + .5, DV.forEach(((GV, FV) => {
            lV.pending[FV] += GV.perSecond * KV * iV;
            const kV = Math.floor(lV.pending[FV]);
            kV > 0 && this.emit(VV, FV, yV, kV) && (lV.pending[FV] -= kV)
          }))
        }
      }
      dispose(VV) {
        for (const FV of this.smokes) JV(VV, FV);
        this.smokes = [];
        for (const FV of null !== (GV = this.puffers) && void 0 !== GV ? GV : []) {
          var GV;
          FV.dispose()
        }
        this.puffers = null
      }
      emit(VV, GV, FV, kV) {
        return this.puffers ??= DV.map((VV => {
          let {
            style: GV,
            perSecond: FV
          } = VV;
          const kV = (GV.count / .3 + FV) * GV.life[1];
          return new tV.h(GV, Math.ceil(4 * kV), BV)
        })), this.puffers[GV].emit(VV, FV, this.renderFrame, kV)
      }
    }

    function JV(VV, GV) {
      null !== GV.fire && (VV.disposeGameMesh(GV.fire), GV.fire = null)
    }

    function EV() {
      let VV;
      const GV = new UV;
      return {
        onCreate(GV) {
          VV = GV
        },
        onReceivedMessageFromServer(FV, kV) {
          FV === fV.B && GV.start(VV, kV)
        },
        onAfterRender(FV) {
          GV.onAfterRender(VV, FV)
        },
        onClose() {
          GV.dispose(VV)
        }
      }
    }
    var uV = FV(948),
      rV = FV(54032),
      ZV = FV(39330),
      WV = FV(162),
      vV = FV(3315),
      SV = FV(4570);
    const PV = {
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
      HV = ["hat", "head"];
    class nV {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        this.random = VV, this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          moving: !1,
          clip: void 0
        }, this.eC = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
      }
      step(VV) {
        var GV;
        const {
          feet: FV,
          heading: kV,
          tuning: iV
        } = VV, lV = Math.min(Math.max(VV.dt, 0), .1), {
          pose: fV,
          eC: KV,
          target: yV
        } = this;
        if (this.started && lV > 0) {
          const VV = Math.hypot(FV[0] - this.lastFeet[0], FV[1] - this.lastFeet[1], FV[2] - this.lastFeet[2]);
          this.speed += (VV / lV - this.speed) * Math.min(lV / .15, 1)
        }
        this.lastFeet[0] = FV[0], this.lastFeet[1] = FV[1], this.lastFeet[2] = FV[2];
        const IV = this.speed > .3;
        this.stillS = IV ? 0 : this.stillS + lV;
        const dV = this.stillS >= .6 && !this.tricking(iV) ? "perched" : "flying";
        "flying" === dV && "perched" === fV.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += lV, this.stepTrick(iV, "flying" === dV && IV && this.sinceTakeOffS >= .4, lV), fV.mode = dV, fV.moving = IV;
        const XV = Math.sin(kV),
          MV = Math.cos(kV);
        "perched" === dV ? (NV(yV, FV, iV.perchOffset, XV, MV), yV[1] += VV.headTopY - FV[1]) : (NV(yV, FV, iV.followOffset, XV, MV), yV[1] += function(VV, GV) {
          return VV.bobAmplitude * Math.sin(2 * Math.PI * VV.bobHz * GV)
        }(iV, VV.timeS));
        const {
          pos: LV
        } = fV, jV = Math.hypot(yV[0] - LV[0], yV[1] - LV[1], yV[2] - LV[2]);
        if (!this.started || jV > 8 || "perched" === dV && (this.perchLocked || jV < .05)) this.perchLocked = this.started && "perched" === dV, LV[0] = yV[0], LV[1] = yV[1], LV[2] = yV[2], KV[0] = KV[1] = KV[2] = 0;
        else {
          const VV = iV.followStiffness;
          for (let GV = 0; GV < 3; GV++) KV[GV] += (VV * VV * (yV[GV] - LV[GV]) - 2 * VV * KV[GV]) * lV, LV[GV] += KV[GV] * lV
        }
        const RV = kV + iV.yawOffset;
        var eV;
        return this.started ? fV.yaw += ((eV = RV - fV.yaw) - 2 * Math.PI * Math.round(eV / (2 * Math.PI))) * Math.min(8 * lV, 1) : fV.yaw = RV, this.started = !0, fV.seated = "perched" === dV && this.perchLocked, fV.clip = null === (GV = iV.clips) || void 0 === GV ? void 0 : GV[this.rV(dV, iV)], fV
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
      }
      tricking(VV) {
        return void 0 !== VV.trick && this.trickS < VV.trick.lengthS
      }
      stepTrick(VV, GV, FV) {
        var kV;
        this.trickS += FV;
        const {
          trick: iV
        } = VV;
        iV && void 0 !== (null === (kV = VV.clips) || void 0 === kV ? void 0 : kV.trick) && GV && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(iV)), this.untilTrickS -= FV, this.untilTrickS <= 0 && !this.tricking(VV) && (this.trickS = 0, this.untilTrickS = this.trickGap(iV)))
      }
      trickGap(VV) {
        let {
          minGapS: GV,
          maxGapS: FV
        } = VV;
        return GV + (FV - GV) * this.random()
      }
      rV(VV, GV) {
        return "perched" === VV ? this.perchLocked ? "perch" : "land" : this.tricking(GV) ? "trick" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function xV(VV, GV) {
      let FV = SV.f;
      for (const kV of HV) {
        const iV = VV[kV];
        if (void 0 === iV) continue;
        const lV = (0, WV.d)(PV[kV], iV);
        void 0 !== lV && lV > FV && !sV((0, WV.d)(vV.d[kV], iV), GV) && (FV = lV)
      }
      return (FV - SV.f) / 64
    }

    function sV(VV, GV) {
      var FV;
      const kV = null !== (FV = null === VV || void 0 === VV ? void 0 : VV.attachments) && void 0 !== FV ? FV : [];
      return kV.length > 0 && kV.every((VV => {
        var FV, kV;
        return null !== (FV = null === (kV = VV.hideOnArmourPartsEquip) || void 0 === kV ? void 0 : kV.some(GV)) && void 0 !== FV && FV
      }))
    }

    function NV(VV, GV, FV, kV, iV) {
      const [lV, fV, KV] = FV;
      VV[0] = GV[0] + lV * iV + KV * kV, VV[1] = GV[1] + fV, VV[2] = GV[2] - lV * kV + KV * iV
    }
    var zV = FV(54424);
    class bV {
      constructor(VV, GV, FV) {
        this.api = VV, this.wearer = GV, this.name = FV, this.model = null, this.madeFrom = null, this.perchedWith = null, this.motion = new nV, this.trail = void 0, this.trailAllowed = !1, this.shown = !1, this.raised = 0, this.rise = 0, this.trail = new VG(VV, {
          local: !1
        })
      }
      update(VV) {
        var GV;
        const FV = (0, ZV.h)(this.name);
        if (!FV) return void this.dispose();
        if (!this.madeFrom || this.madeFrom.model === FV.model && this.madeFrom.scale === FV.scale || this.freeModel(), !this.model && (this.model = this.api.createCosmeticModel(FV.model, FV.scale), this.madeFrom = FV, !this.model)) return this.trail.stop(), void this.raiseNametag(0);
        if (this.model.setOpacity(VV.opacity), !VV.petShown) return this.trail.update(this.trailOf(FV, VV.opacity), null, 0), this.setShown(!1), this.raiseNametag(0), void this.motion.reset();
        const kV = this.motion.step({
          dt: VV.dt,
          feet: VV.feet,
          heading: VV.heading,
          headTopY: VV.headTopY + this.rise,
          tuning: FV,
          timeS: VV.timeS
        });
        this.model.setPose(kV.pos, kV.yaw + Math.PI), this.model.setClip(null !== (GV = kV.clip) && void 0 !== GV ? GV : null);
        const iV = kV.seated && VV.onDrawnHead ? FV : null;
        iV !== this.perchedWith && (this.perchedWith = iV, this.setPerch()), this.setShown(!0), this.raiseNametag(FV.nametagRaise + this.rise), this.trail.update(this.trailOf(FV, VV.opacity), "flying" === kV.mode && kV.moving ? kV.pos : null, kV.yaw)
      }
      allowTrail(VV) {
        this.trailAllowed = VV
      }
      wearOver(VV) {
        VV !== this.rise && (this.rise = VV, this.setPerch())
      }
      refreshNametag() {
        0 !== this.raised && this.api.setNametagOffset(this.wearer, this.raised)
      }
      dispose() {
        this.freeModel(), this.trail.stop(), this.raiseNametag(0)
      }
      trailOf(VV, GV) {
        return this.trailAllowed && VV.trail ? QV(VV.trail, GV) : null
      }
      raiseNametag(VV) {
        VV !== this.raised && (this.raised = VV, this.api.setNametagOffset(this.wearer, VV))
      }
      freeModel() {
        var VV;
        null === (VV = this.model) || void 0 === VV || VV.dispose(), this.model = null, this.madeFrom = null, this.perchedWith = null, this.shown = !1, this.motion.reset()
      }
      setPerch() {
        var VV;
        const GV = this.perchedWith;
        var FV;
        if (!GV) return void(null === (FV = this.model) || void 0 === FV || FV.setPerch(null));
        const [kV, iV, lV] = GV.perchOffset;
        null === (VV = this.model) || void 0 === VV || VV.setPerch({
          CV: this.wearer,
          offset: [kV, iV + this.rise, lV],
          yaw: GV.yawOffset
        })
      }
      setShown(VV) {
        this.model && VV !== this.shown && (this.shown = VV, this.model.setVisible(VV))
      }
    }
    const hV = new WeakMap;

    function QV(VV, GV) {
      if (GV >= 1) return VV;
      let FV = hV.get(VV);
      FV || (FV = new Map, hV.set(VV, FV));
      let kV = FV.get(GV);
      return kV || (kV = {
        particles: (0, zV.g)(VV.particles, GV),
        offset: VV.offset
      }, FV.set(GV, kV)), kV
    }
    class VG {
      constructor(VV, GV) {
        this.api = VV, this.opts = GV, this.particles = null, this.madeFrom = null, this.half = [0, 0, 0], this.emitting = !1, this.centre = [0, 0, 0]
      }
      update(VV, GV, FV) {
        let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== GV;
        if (VV !== this.madeFrom && this.stop(), !VV) return;
        const iV = kV && null !== GV;
        if (GV) {
          const {
            centre: kV
          } = this;
          if (NV(kV, GV, VV.offset, Math.sin(FV), Math.cos(FV)), this.particles) this.particles.moveTo(kV, this.half);
          else if (iV) {
            const GV = (0, zV.e)(VV);
            this.half = GV.half, this.particles = this.api.createParticles({
              ...GV.opts,
              isLocal: this.opts.local
            }, {
              pos: kV,
              half: GV.half
            }), this.madeFrom = VV, this.emitting = !0
          }
        }
        this.particles && iV !== this.emitting && (this.emitting = iV, this.particles.setEmitRate(iV ? VV.particles.emitRate : 0))
      }
      stop() {
        var VV;
        null === (VV = this.particles) || void 0 === VV || VV.stop(), this.particles = null, this.madeFrom = null
      }
    }
    class GG {
      constructor(VV, GV) {
        this.name = GV, this.particles = void 0, this.particles = new VG(VV, {
          local: !0
        })
      }
      update(VV) {
        const GV = (0, ZV.g)(this.name),
          FV = null !== GV && VV.auraShown;
        this.particles.update(GV && QV(GV, VV.opacity), VV.placed ? VV.feet : null, VV.heading, FV)
      }
      stop() {
        this.particles.stop()
      }
    }
    const FG = .25,
      kG = 48,
      iG = 4,
      lG = 24,
      fG = 12,
      KG = 12,
      yG = .6,
      IG = 1 / uV.h.playerEyeToHeightRatio;

    function dG(VV, GV, FV) {
      const kV = VV.filter((VV => VV[GV] <= kG));
      return kV.sort(((VV, FV) => VV[GV] - FV[GV])), new Set(kV.slice(0, FV).map((VV => VV.id)))
    }

    function XG() {
      let VV;
      const GV = new Map;
      let FV = 0,
        kV = 0;
      const iV = [0, 0, 0],
        lV = (0, rV.i)();
      let fV = !1,
        KV = 0;
      const yV = {
        feet: iV,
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

      function IV(VV) {
        var GV, FV;
        null === (GV = VV.pet) || void 0 === GV || GV.dispose(), null === (FV = VV.aura) || void 0 === FV || FV.stop()
      }

      function dV(GV, FV) {
        var kV, lV;
        const {
          id: fV
        } = GV, IV = VV.readDrawnPosition(fV, iV) ? VV.getDrawnHeading(fV) : null, dV = null === IV ? null : VV.getDrawnEyeHeight(fV);
        yV.placed = null !== IV && null !== dV, yV.petShown = !1, yV.auraShown = !1;
        let XV = !1;
        if (null !== IV && null !== dV) {
          const kV = FV.cameraPosition;
          yV.heading = IV, yV.headTopY = iV[1] + dV * IG;
          const lV = VV.isAlive(fV);
          if (XV = lV && VV.isLocalPlayer(fV) && Math.hypot(kV[0] - iV[0], kV[1] - iV[1] - dV, kV[2] - iV[2]) < yG, yV.onDrawnHead = !XV, XV) yV.heading = FV.cameraHeading, yV.petShown = null !== GV.pet && VV.showOwnInFirstPerson(GV.pet.name), yV.auraShown = null !== GV.aura && VV.showOwnInFirstPerson(GV.aura.name);
          else {
            const FV = lV && VV.isEntityDrawn(fV);
            yV.petShown = FV, yV.auraShown = FV, FV && (GV.opacity = VV.getServerOpacity(fV))
          }
        }
        yV.opacity = XV ? 1 : GV.opacity, null === (kV = GV.pet) || void 0 === kV || kV.update(yV), null === (lV = GV.aura) || void 0 === lV || lV.update(yV), KV += (GV.pet && yV.petShown ? 1 : 0) + (GV.aura && yV.auraShown ? 1 : 0)
      }
      return {
        onCreate(GV) {
          VV = GV
        },
        onAfterRender(XV, MV) {
          const LV = XV / 1e3;
          kV += LV, FV -= LV, FV <= 0 && (FV = FG, function(FV) {
            const kV = [];
            (0, rV.e)(lV);
            for (const fV of VV.getPlayerIds()) {
              const KV = VV.getPlayerCosmetics(fV);
              if (!KV || !VV.readDrawnPosition(fV, iV)) continue;
              const yV = (0, ZV.e)(KV, "pet"),
                IV = (0, ZV.e)(KV, "aura"),
                dV = Math.hypot(iV[0] - FV[0], iV[1] - FV[1], iV[2] - FV[2]);
              if (dV <= kG && VV.isAlive(fV) && (VV.isLocalPlayer(fV) || VV.isEntityDrawn(fV)) && (0, rV.l)(lV, KV, null !== IV, null !== yV), null === yV && null === IV) continue;
              const XV = GV.get(fV);
              kV.push({
                id: fV,
                pet: yV,
                aura: IV,
                rise: null === yV ? 0 : xV(KV, (GV => VV.isArmourPartWorn(fV, GV))),
                petDist: null === yV ? 1 / 0 : dV - (null !== XV && void 0 !== XV && XV.pet ? iG : 0),
                auraDist: null === IV ? 1 / 0 : dV - (null !== XV && void 0 !== XV && XV.aura ? iG : 0)
              })
            }
            const KV = dG(kV, "petDist", lG),
              yV = VV.particlesEnabled(),
              dV = yV ? dG(kV, "auraDist", fG) : new Set,
              XV = yV ? dG(kV.filter((VV => {
                var GV;
                return null !== VV.pet && KV.has(VV.id) && void 0 !== (null === (GV = (0, ZV.h)(VV.pet)) || void 0 === GV ? void 0 : GV.trail)
              })), "petDist", KG) : new Set,
              MV = new Set;
            for (const {
                id: iV,
                pet: lV,
                aura: fV,
                rise: IV
              }
              of kV) {
              var LV, jV, RV, eV, gV;
              const FV = null !== (LV = GV.get(iV)) && void 0 !== LV ? LV : {
                  id: iV,
                  pet: null,
                  aura: null,
                  opacity: 1
                },
                kV = KV.has(iV) ? lV : null,
                yV = dV.has(iV) ? fV : null;
              var YV, wV, oV;
              (null === (jV = FV.pet) || void 0 === jV ? void 0 : jV.name) !== kV ? (null === (YV = FV.pet) || void 0 === YV || YV.dispose(), FV.pet = null === kV ? null : new bV(VV, iV, kV)) : null === (wV = FV.pet) || void 0 === wV || wV.refreshNametag(), null === (RV = FV.pet) || void 0 === RV || RV.wearOver(IV), null === (eV = FV.pet) || void 0 === eV || eV.allowTrail(XV.has(iV)), (null === (gV = FV.aura) || void 0 === gV ? void 0 : gV.name) !== yV && (null === (oV = FV.aura) || void 0 === oV || oV.stop(), FV.aura = null === yV ? null : new GG(VV, yV)), (FV.pet || FV.aura) && (GV.set(iV, FV), MV.add(iV))
            }
            for (const [VV, iV] of GV) MV.has(VV) || (IV(iV), GV.delete(VV));
            fV = !0
          }(MV.cameraPosition)), yV.dt = LV, yV.timeS = kV, KV = 0;
          for (const VV of GV.values()) dV(VV, MV);
          fV && (fV = !1, (0, rV.j)(lV, KV))
        },
        onClose() {
          for (const VV of GV.values()) IV(VV);
          GV.clear()
        }
      }
    }
    var MG = FV(12833),
      LG = FV(9799),
      jG = FV(65193),
      RG = FV(9886),
      eG = FV(1828),
      gG = FV(2626),
      YG = FV(21),
      wG = FV(2674),
      oG = FV(1909),
      OG = FV(42365),
      tG = FV(2619),
      qG = FV(1795),
      AG = FV(27),
      TG = FV(36);
    const cG = 10,
      pG = "glassJoinCount",
      aG = "glassCrouchTipSeen",
      BG = 5e3,
      mG = 2e3,
      DG = 3,
      CG = 3e5;
    let UG = !1,
      JG = null,
      EG = !1,
      uG = 0;

    function rG() {
      return UG || !0 !== TG.j.getItem(aG) || (UG = !0), UG
    }

    function ZG() {
      UG = !0, TG.j.setItem(aG, !0)
    }

    function WG(VV) {
      rG() || ("separate" !== VV ? (JG ??= Number(TG.j.getItem(pG)) || 0, JG < cG && (JG++, TG.j.setItem(pG, JG)), JG < cG || EG || !1 === wG.b.values.canCrouch || vG() || (EG = !0, (0, qG.o)(eG.w, {
        maxAgeMs: CG
      }).then((VV => {
        !0 !== VV || rG() || vG() ? EG = !1 : function() {
          if (function() {
              if (YG.e.get("isTouchScreen")) return AG.i.wX("showBottomMessage", {
                message: [{
                  translationKey: "glassTip:crouchTouch"
                }],
                timeoutLength: BG,
                type: "Warning",
                raised: !0
              }), (0, OG.d)(BG), !0;
              const VV = function() {
                var VV;
                if ((0, oG.k)()) return "";
                const GV = null === (VV = tG.y.crouch) || void 0 === VV ? void 0 : VV.find((VV => !(0, gG.g)(VV) && "ControlLeft" !== VV && "ControlRight" !== VV));
                return (0, tG.n)(null !== GV && void 0 !== GV ? GV : (0, tG.p)("crouch"))
              }();
              return AG.i.wX("showBottomMessage", {
                message: [VV ? {
                  translationKey: "glassTip:crouchKey",
                  params: {
                    key: VV
                  }
                } : {
                  translationKey: "glassTip:crouch"
                }],
                timeoutLength: BG,
                type: "Warning"
              }), !1
            }()) {
            const VV = (0, AG.m)("showBottomMessage", (() => {
                clearTimeout(GV), VV(), (0, OG.d)(0)
              })),
              GV = setTimeout(VV, BG)
          }
          const VV = (0, AG.m)("showBottomMessage", (() => {
              clearTimeout(GV), VV(), uG++, uG >= DG && ZG(), EG = !1
            })),
            GV = setTimeout((() => {
              VV(), vG() || ZG(), EG = !1
            }), mG)
        }()
      })))) : ZG())
    }

    function vG() {
      return YG.e.get("isUiHiddenByCamera") || YG.e.get("isUiHiddenByPostMatch")
    }

    function SG(VV) {
      let GV;
      return {
        onCreate(VV) {
          GV = VV
        },
        onPlayerChangeBlock(FV, kV, iV, lV, fV, KV) {
          if (FV !== VV || !(KV in LG.l)) return;
          const yV = (0, LG.n)(KV);
          if (void 0 === (0, jG.D)(yV) || 0 !== (0, jG.p)(yV)) return;
          const IV = (0, jG.i)(yV),
            dV = (0, jG.m)(yV);
          if (0 === (IV & dV)) return void WG("separate");
          RG.h.some(((VV, FV) => {
            let [fV, KV, XV] = VV;
            const MV = GV.getBlockId(kV + fV, iV + KV, lV + XV);
            return 0 !== (IV & dV & 1 << FV) && (0, jG.I)(yV, MV) && 0 !== ((0, jG.i)(MV) & 1 << (0, RG.p)(FV))
          })) && WG("joined")
        }
      }
    }
    const PG = "skyblockLoot",
      HG = "autoPickupClick";
    var nG = FV(2316);

    function xG(VV, GV) {
      return [{
        timeFraction: 0,
        minColor: [255 * VV[0], 255 * VV[1], 255 * VV[2], 1],
        maxColor: [255 * GV[0], 255 * GV[1], 255 * GV[2], 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }]
    }
    const sG = [0, 0, 0],
      NG = {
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
        dir1: sG,
        dir2: sG,
        blendMode: lV.b.OneOne
      },
      zG = {
        ...NG,
        colorGradients: xG([1, .88, .38], [1, .65, .15])
      },
      bG = {
        ...NG,
        colorGradients: xG([.55, .95, 1], [.9, 1, 1])
      },
      hG = [.5, .5, .5],
      QG = {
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
        colorGradients: xG([1, .12, .12], [1, .35, .2]),
        blendMode: lV.b.OneOne
      };
    class VF {
      constructor() {
        this.drops = new Map
      }
      WX(VV, GV) {
        if ("overflowFlash" === GV.kind) {
          const [FV, kV, iV] = GV.position, lV = VV.createParticles(QG, {
            pos: [FV, kV, iV],
            half: hG
          });
          return lV.emit(18), void lV.stop()
        }
        this.drops.has(GV.itemId) || this.drops.set(GV.itemId, {
          owner: GV.owner,
          cosmetic: GV.cosmetic,
          pickupDelayCleared: !1,
          seen: !1,
          markedAt: performance.now(),
          lastMovingAt: 0,
          lastPosition: [0, 0, 0],
          particles: null
        })
      }
      PX(VV) {
        if (0 === this.drops.size) return;
        const GV = performance.now(),
          FV = VV.getCameraPosition();
        let kV = 0;
        for (const lV of this.drops.values()) null !== lV.particles && kV++;
        for (const [lV, fV] of this.drops) {
          const KV = VV.getPositionView(lV);
          if (null === KV) {
            var iV;
            if (fV.seen || GV - fV.markedAt > 5e3) null !== fV.particles && kV--, null === (iV = fV.particles) || void 0 === iV || iV.stop(), this.drops.delete(lV);
            continue
          }
          fV.cosmetic || !VV.isLocalPlayer(fV.owner) || fV.pickupDelayCleared || (VV.clearPickupDelay(lV), fV.pickupDelayCleared = !0);
          const yV = fV.lastPosition,
            IV = fV.seen && (KV[0] - yV[0]) ** 2 + (KV[1] - yV[1]) ** 2 + (KV[2] - yV[2]) ** 2 > 4e-4,
            dV = (KV[0] - FV[0]) ** 2 + (KV[1] - FV[1]) ** 2 + (KV[2] - FV[2]) ** 2 < 2025;
          fV.seen = !0, yV[0] = KV[0], yV[1] = KV[1], yV[2] = KV[2], IV && (fV.lastMovingAt = GV), null !== fV.particles && (!dV || GV - fV.lastMovingAt > 500) && (fV.particles.stop(), fV.particles = null, kV--), IV && dV && null === fV.particles && kV < 32 && (fV.particles = VV.createParticles(fV.cosmetic ? bG : zG, {
            pos: KV
          }), kV++), null !== fV.particles && (fV.particles.moveTo(KV), fV.particles.setEmitRate(IV ? 12 : 0)), !IV && null === fV.particles && GV - Math.max(fV.lastMovingAt, fV.markedAt) > 2e3 && this.drops.delete(lV)
        }
      }
      dispose() {
        for (const GV of this.drops.values()) {
          var VV;
          null === (VV = GV.particles) || void 0 === VV || VV.stop()
        }
        this.drops.clear()
      }
    }
    const GF = new Set;

    function FF() {
      let VV;
      const GV = new VF;
      return {
        onCreate(GV) {
          VV = GV
        },
        onReceivedMessageFromServer(FV, kV) {
          if (FV === PG) GV.WX(VV, kV);
          else if (FV === HG) {
            const VV = kV,
              GV = `${VV.id}|${VV.value}`;
            GF.has(GV) || (GF.add(GV), (0, nG.f)({
              id: VV.id,
              value: VV.value
            }))
          }
        },
        PX() {
          GV.PX(VV)
        },
        onClose() {
          GV.dispose()
        }
      }
    }
    var kF = FV(65199),
      iF = FV(42579);
    const lF = "worldBuilderSelection";
    var fF = FV(65215),
      KF = FV(65217);
    const yF = .06,
      IF = .02,
      dF = {
        rgb: [1, 1, 1],
        alpha: .8,
        onTop: !0
      },
      XF = {
        rgb: [1, 1, 1],
        alpha: .06
      },
      MF = (fF.k + IF) / fF.k,
      LF = (0, fF.b)().map((VV => {
        let [GV, FV, kV, iV, lV, fV] = VV;
        return [GV * MF, FV * MF, kV * MF, iV * MF, lV * MF, fV * MF]
      })),
      jF = [{
        rgb: [1, .45, .35],
        alpha: fF.o
      }, {
        rgb: [.35, .65, 1],
        alpha: fF.o
      }];

    function RF() {
      let VV, GV = [];
      const FV = [null, null];

      function iV(GV, kV) {
        const iV = FV[GV];
        null !== iV ? VV.setGameMesh(iV, kV ? {
          anchor: kV,
          visible: !0
        } : {
          visible: !1
        }) : kV && (FV[GV] = (0, KF.p)(VV, LF, jF[GV], kV))
      }
      return {
        onCreate(GV) {
          VV = GV
        },
        onReceivedMessageFromServer(FV, lV) {
          FV === lF && function(FV) {
            let [lV, fV] = FV;
            for (const kV of GV) VV.disposeGameMesh(kV);
            if (GV = [], lV && fV) {
              const {
                low: FV,
                high: iV
              } = (0, kV.Gb)(lV, fV), KV = [iV[0] + 1, iV[1] + 1, iV[2] + 1], yV = [(FV[0] + KV[0]) / 2, (FV[1] + KV[1]) / 2, (FV[2] + KV[2]) / 2], IV = [KV[0] - FV[0] + 2 * IF, KV[1] - FV[1] + 2 * IF, KV[2] - FV[2] + 2 * IF];
              GV = [(0, KF.m)(VV, [
                [yV, IV]
              ], XF), (0, KF.m)(VV, (0, KF.r)(FV, KV, yF), dF)]
            }
            iV(0, lV), iV(1, (0, iF.f)(lV, fV) ? null : fV)
          }(lV)
        }
      }
    }

    function eF(VV, GV, FV, kV) {
      return {
        cosmeticCompanions: XG(),
        dialogue: oV(kV.localPlayerId),
        fishing: gV(kV.localPlayerId),
        furnaceSmoke: EV(),
        glassCrouchTip: SG(kV.localPlayerId),
        ironChest: iV(),
        lavaParticles: (0, kF.d)(kV.localPlayerId),
        localBlockBroken: (0, MG.b)(),
        magnetLoot: FF(),
        worldBuilderSelection: RF()
      }
    }

    function gF(VV, GV) {
      for (const iV of [VV, ...null !== GV && void 0 !== GV ? GV : []]) try {
        var FV;
        null === iV || void 0 === iV || null === (FV = iV.onClose) || void 0 === FV || FV.call(iV)
      } catch (kV) {
        console.error("Error in client onClose callback", kV)
      }
    }
  },
  65217: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => yV,
      g: () => fV,
      j: () => KV,
      l: () => IV,
      m: () => XV,
      p: () => MV,
      r: () => dV
    });
    const kV = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      iV = [0, 1, 2, 0, 2, 3],
      lV = [4, 5];

    function fV(VV, GV, FV, kV, iV) {
      for (let fV = 0; fV < 6; fV++) lV.includes(fV) === iV && LV(VV, GV, FV, kV, fV)
    }

    function KV(VV, GV, FV, kV) {
      for (let iV = 0; iV < 6; iV++) LV(VV, GV, FV, kV, iV)
    }

    function yV(VV, GV, FV, kV, iV) {
      for (let lV = 0; lV < 3; lV++) {
        const [fV, yV] = [(lV + 1) % 3, (lV + 2) % 3];
        for (const IV of [-1, 1])
          for (const dV of [-1, 1]) {
            const XV = [FV[0], FV[1], FV[2]];
            XV[fV] += IV * kV[fV] / 2, XV[yV] += dV * kV[yV] / 2;
            const MV = [iV, iV, iV];
            MV[lV] = kV[lV] + iV, KV(VV, GV, XV, MV)
          }
      }
    }

    function IV(VV, GV, FV, lV, fV) {
      for (let KV = 0; KV < 6; KV++)
        for (const yV of [0, 1]) {
          const [IV, dV, XV] = [yV + 2, yV + 1, (yV + 3) % 4], MV = VV.length / 3;
          for (const [GV, iV] of [
              [yV, dV],
              [IV, dV],
              [IV, XV],
              [yV, XV]
            ])
            for (let yV = 0; yV < 3; yV++) {
              const IV = kV[3 * (4 * KV + GV) + yV],
                dV = kV[3 * (4 * KV + iV) + yV];
              VV.push((IV + (dV - IV) * fV) * lV / 2 + FV[yV])
            }
          for (const VV of iV) GV.push(MV + VV)
        }
    }

    function dV(VV, GV, FV) {
      const kV = [GV[0] - VV[0], GV[1] - VV[1], GV[2] - VV[2]],
        iV = [(VV[0] + GV[0]) / 2, (VV[1] + GV[1]) / 2, (VV[2] + GV[2]) / 2],
        lV = [];
      for (let fV = 0; fV < 3; fV++) {
        const KV = (fV + 1) % 3,
          yV = (fV + 2) % 3;
        for (const IV of [VV[KV], GV[KV]])
          for (const dV of [VV[yV], GV[yV]]) {
            const VV = [0, 0, 0],
              GV = [FV, FV, FV];
            VV[fV] = iV[fV], GV[fV] = kV[fV] + FV, VV[KV] = IV, VV[yV] = dV, lV.push([VV, GV])
          }
      }
      return lV
    }

    function XV(VV, GV, FV) {
      const kV = GV[0][0],
        iV = [],
        lV = [];
      for (const [fV, yV] of GV) KV(iV, lV, [fV[0] - kV[0], fV[1] - kV[1], fV[2] - kV[2]], yV);
      return VV.createGameMesh({
        positions: iV,
        indices: lV
      }, FV, kV)
    }

    function MV(VV, GV, FV, kV) {
      const iV = [],
        lV = [];
      for (const [fV, yV, IV, dV, XV, MV] of GV) KV(iV, lV, [dV + .5, XV + .5, MV + .5], [fV, yV, IV]);
      return VV.createGameMesh({
        positions: iV,
        indices: lV
      }, FV, kV)
    }

    function LV(VV, GV, FV, lV, fV) {
      let [KV, yV, IV] = FV, [dV, XV, MV] = lV;
      const LV = VV.length / 3;
      for (let iV = 4 * fV; iV < 4 * fV + 4; iV++) VV.push(kV[3 * iV] * dV / 2 + KV, kV[3 * iV + 1] * XV / 2 + yV, kV[3 * iV + 2] * MV / 2 + IV);
      for (const kV of iV) GV.push(LV + kV)
    }
  },
  12833: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => lV,
      c: () => iV
    });
    var kV = FV(27);
    const iV = "localBlockBroken";

    function lV() {
      return {
        onPlayerChangeBlock(VV, GV, FV, lV, fV, KV) {
          "Air" === KV && kV.i.wX(iV)
        }
      }
    }
  },
  42579: (VV, GV, FV) => {
    function kV(VV, GV) {
      return null === VV || null === GV ? VV === GV : VV[0] === GV[0] && VV[1] === GV[1] && VV[2] === GV[2]
    }

    function iV(VV) {
      return [VV[0] + .5, VV[1] + .5, VV[2] + .5]
    }
    FV.d(GV, {
      e: () => iV,
      f: () => kV
    })
  },
  65193: (VV, GV, FV) => {
    FV.d(GV, {
      B: () => YV,
      D: () => dV,
      G: () => wV,
      I: () => oV,
      e: () => LV,
      i: () => XV,
      m: () => MV,
      p: () => jV,
      q: () => eV,
      u: () => RV,
      y: () => gV
    });
    var kV = FV(9799),
      iV = FV(9886),
      lV = FV(9895),
      fV = FV(9904);
    let KV;

    function yV(VV, GV, FV) {
      return 64 * (VV - 1 + Number(VV === lV.m && void 0 !== FV && (0, lV.V)(GV, FV))) + GV
    }

    function IV() {
      if (KV) return KV;
      let VV = 0;
      for (const iV of Object.keys(kV.l)) VV = Math.max(VV, kV.l[iV].id);
      const GV = {
          rootOf: new Uint16Array(VV + 1),
          maskOf: new Int8Array(VV + 1).fill(-1),
          variants: new Map,
          joinableOf: new Uint8Array(VV + 1),
          fixedOf: new Uint8Array(VV + 1),
          paneAxisOf: new Uint8Array(VV + 1),
          paneRootOf: new Uint16Array(VV + 1),
          paneArmsOf: new Uint8Array(VV + 1),
          paneSheetOf: new Uint8Array(VV + 1),
          paneVariants: new Map,
          lookOf: new Uint16Array(VV + 1)
        },
        FV = (VV, FV, iV, fV, KV, IV, dV) => {
          const XV = (0, kV.n)(KV);
          GV.paneAxisOf[XV] = iV, GV.paneRootOf[XV] = VV, iV === lV.m && (GV.paneArmsOf[XV] = fV & lV.c), GV.paneSheetOf[XV] = null !== dV && void 0 !== dV ? dV : 0, GV.lookOf[XV] = FV, IV && (GV.rootOf[XV] = VV, GV.maskOf[XV] = fV, GV.joinableOf[XV] = iV === lV.m ? 0 : (0, lV.I)(iV));
          let MV = GV.paneVariants.get(VV);
          MV || (MV = [], GV.paneVariants.set(VV, MV)), MV[yV(iV, fV, dV)] = XV
        },
        IV = (VV, GV, kV, iV, fV) => {
          const KV = (0, lV.K)(kV);
          for (const yV of (0, lV.Y)(kV) ? [KV, (0, lV._)(KV)] : [(0, lV.F)(kV)]) FV(VV, GV, lV.m, kV, (0, lV.R)(iV, lV.m, kV, yV), fV, yV)
        };
      for (const fV of Object.keys(kV.l)) {
        const VV = kV.l[fV];
        if (Number.isNaN(Number(fV)) && "" === VV.meta.metaStr)
          if ((0, iV.u)(fV, kV.l)) {
            const KV = [];
            for (let FV = 0; FV <= iV.e; FV++) {
              const lV = (0, kV.n)((0, iV.t)(fV, FV));
              KV.push(lV), GV.rootOf[lV] = VV.id, GV.maskOf[lV] = FV, GV.joinableOf[lV] = iV.e, lV !== VV.id && 0 !== FV && (GV.lookOf[lV] = VV.id)
            }
            GV.variants.set(VV.id, KV);
            const yV = (0, kV.n)((0, lV.N)(fV), !0);
            if (null !== yV) {
              for (const GV of [lV.i, lV.f])
                for (const kV of (0, lV.M)(GV)) FV(yV, VV.id, GV, kV, (0, lV.R)((0, lV.N)(fV), GV, kV), !0, GV);
              for (const GV of lV.l)
                for (const FV of lV.s) IV(yV, VV.id, GV | FV, (0, lV.N)(fV), !0)
            }
          } else if ((0, lV.Z)(fV)) {
          const GV = (0, lV.N)(fV),
            iV = (0, kV.n)(GV, !0);
          if (null !== iV) {
            for (const kV of [lV.i, lV.f]) FV(iV, VV.id, kV, 0, (0, lV.ab)(GV, kV), !1, kV);
            for (const FV of lV.l) IV(iV, VV.id, FV, GV, !1)
          }
        }
      }
      for (const lV of Object.keys(kV.l)) {
        var dV;
        const VV = kV.l[lV];
        if (!Number.isNaN(Number(lV)) || !0 !== VV.connectedTexture || !((0, fV.v)(lV) in kV.l)) continue;
        const FV = (0, fV.p)(null !== (dV = VV.texturePerSide) && void 0 !== dV ? dV : []),
          KV = [];
        for (let yV = 0; yV < 16; yV++) {
          const IV = (0, fV.s)(FV, yV),
            dV = (0, kV.n)((0, fV.y)(lV, IV, FV));
          KV[IV] = dV, GV.rootOf[dV] = VV.id, GV.maskOf[dV] = IV, GV.joinableOf[dV] = iV.e & ~FV, GV.fixedOf[dV] = FV
        }
        GV.variants.set(VV.id, KV)
      }
      return KV = GV, GV
    }

    function dV(VV) {
      return IV().rootOf[VV] || void 0
    }

    function XV(VV) {
      var GV;
      return null !== (GV = IV().maskOf[VV]) && void 0 !== GV ? GV : -1
    }

    function MV(VV) {
      var GV;
      return null !== (GV = IV().joinableOf[VV]) && void 0 !== GV ? GV : 0
    }

    function LV(VV) {
      var GV;
      return null !== (GV = IV().fixedOf[VV]) && void 0 !== GV ? GV : 0
    }

    function jV(VV) {
      var GV;
      return null !== (GV = IV().paneAxisOf[VV]) && void 0 !== GV ? GV : 0
    }

    function RV(VV) {
      return IV().paneRootOf[VV] || void 0
    }

    function eV(VV) {
      var GV;
      return null !== (GV = IV().paneArmsOf[VV]) && void 0 !== GV ? GV : 0
    }

    function gV(VV) {
      return IV().paneSheetOf[VV] || void 0
    }

    function YV(VV, GV, FV, kV) {
      var iV;
      if (GV === lV.m && (0, lV.Y)(FV) && void 0 === kV) throw new Error(`The L of ${VV} with joins ${FV} needs its sheet`);
      const fV = 0 === (FV & ~(GV === lV.m ? 63 : (0, lV.I)(GV))) ? null === (iV = IV().paneVariants.get(VV)) || void 0 === iV ? void 0 : iV[yV(GV, FV, kV)] : void 0;
      if (void 0 === fV) throw new Error(`No glass pane variant of ${VV} across ${GV} with joins ${FV}`);
      return fV
    }

    function wV(VV, GV) {
      const FV = dV(VV),
        kV = jV(VV);
      if (void 0 === FV) throw new Error(`${VV} is no connected glass`);
      return 0 === kV ? function(VV, GV) {
        var FV;
        const kV = null === (FV = IV().variants.get(VV)) || void 0 === FV ? void 0 : FV[GV];
        if (void 0 === kV) throw new Error(`No connected glass variant of ${VV} with joins ${GV}`);
        return kV
      }(FV, GV) : YV(FV, kV, GV, gV(VV))
    }

    function oV(VV, GV) {
      const FV = dV(VV),
        kV = jV(VV);
      return void 0 !== FV && kV !== lV.m && dV(GV) === FV && jV(GV) === kV
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);