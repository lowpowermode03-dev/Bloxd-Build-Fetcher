export const id = 36;
export const ids = [36];
export const modules = {
  43123: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => vD,
      f: () => nD
    });
    var cD = aD(70),
      mD = aD(28),
      kD = aD(2e3);
    const TD = "crouchKeyHint";

    function vD(DD) {
      mD.l.Ou(TD, DD)
    }

    function nD() {
      const [DD, ED] = (0, cD.useState)(!1), aD = (0, cD.useRef)(null);
      return (0, kD.e)("crouchKeyHint", (DD => {
        null !== aD.current && clearTimeout(aD.current), ED(DD > 0), aD.current = DD > 0 ? setTimeout((() => {
          ED(!1)
        }), DD) : null
      })), (0, cD.useEffect)((() => () => {
        null !== aD.current && clearTimeout(aD.current)
      }), []), DD
    }
  },
  66227: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => sD,
      e: () => cD,
      h: () => vD,
      j: () => mD,
      l: () => TD
    });
    const cD = 1.001,
      mD = .501,
      kD = .025,
      TD = .75;
    const vD = .08,
      nD = 4;

    function sD() {
      const DD = mD,
        ED = kD,
        aD = DD - ED / 2,
        cD = (2 * DD - 2 * ED) / (2 * nD - 1),
        TD = [];
      for (const mD of [-aD, aD])
        for (const kD of [-aD, aD])
          for (let aD = 0; aD < nD; aD++) {
            const vD = -DD + ED + cD * (2 * aD + .5);
            TD.push([cD, ED, ED, vD, mD, kD]), TD.push([ED, cD, ED, mD, vD, kD]), TD.push([ED, ED, cD, mD, kD, vD])
          }
      for (const mD of [-aD, aD])
        for (const DD of [-aD, aD])
          for (const cD of [-aD, aD]) TD.push([ED, ED, ED, mD, DD, cD]);
      return TD
    }
  },
  55495: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => kD,
      e: () => TD
    });
    var cD = aD(4700);

    function mD(DD) {
      return void 0 === DD ? void 0 : [DD[0], DD[1], DD[2]]
    }

    function kD(DD) {
      const ED = DD.particles;
      return {
        opts: {
          texture: ED.texture,
          capacity: ED.capacity,
          minLifeTime: ED.minLifeTime,
          maxLifeTime: ED.maxLifeTime,
          minSize: ED.minSize,
          maxSize: ED.maxSize,
          minEmitPower: ED.minEmitPower,
          maxEmitPower: ED.maxEmitPower,
          emitRate: ED.emitRate,
          gravity: mD(ED.gravity),
          dir1: mD(ED.dir1),
          dir2: mD(ED.dir2),
          colorGradients: ED.colorGradients,
          blendMode: ED.blendMode
        },
        half: [ED.width / 2, ED.height / 2, ED.depth / 2]
      }
    }

    function TD(DD, ED) {
      const aD = aD => {
        switch (DD.blendMode) {
          case cD.d.OneOne:
            return [aD[0] * ED, aD[1] * ED, aD[2] * ED, aD[3]];
          case cD.d.Multiply:
            return [255 - (255 - aD[0]) * ED, 255 - (255 - aD[1]) * ED, 255 - (255 - aD[2]) * ED, aD[3]];
          default:
            return [aD[0], aD[1], aD[2], aD[3] * ED]
        }
      };
      return {
        ...DD,
        colorGradients: DD.colorGradients.map((DD => ({
          ...DD,
          minColor: aD(DD.minColor),
          ...DD.maxColor && {
            maxColor: aD(DD.maxColor)
          }
        })))
      }
    }
  },
  8649: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => ID,
      f: () => uD
    });
    var cD = aD(8652),
      mD = aD(25);
    const kD = .25,
      TD = .85,
      vD = .02,
      nD = .01;

    function sD(DD, ED, aD, cD, mD, kD, vD) {
      const {
        waveform: nD,
        pitchHz: sD,
        attackMs: ID,
        releaseMs: uD,
        lowpassHz: yD
      } = aD, SD = mD + cD.durationMs / 1e3, CD = sD * 2 ** (cD.semitones / 12), FD = DD.createOscillator();
      FD.type = nD, FD.frequency.setValueAtTime(CD, mD), FD.frequency.exponentialRampToValueAtTime(CD * 2 ** (cD.glideSemitones / 12), SD);
      const jD = mD + Math.min(ID, cD.durationMs) / 1e3,
        VD = DD.createGain();
      VD.gain.setValueAtTime(0, mD), VD.gain.linearRampToValueAtTime(kD, jD), VD.gain.linearRampToValueAtTime(kD * TD, Math.max(jD, SD - uD / 1e3)), VD.gain.linearRampToValueAtTime(0, SD);
      const eD = [FD];
      if (null !== yD) {
        const ED = DD.createBiquadFilter();
        ED.type = "lowpass", ED.frequency.value = yD, eD.push(ED)
      }
      eD.push(VD, ED);
      for (let TD = 1; TD < eD.length; TD++) eD[TD - 1].connect(eD[TD]);
      return FD.onended = () => {
        for (const DD of eD.slice(0, -1)) DD.disconnect();
        vD()
      }, FD.start(mD), FD.stop(SD), FD
    }

    function ID(DD, ED, aD, cD, mD, TD) {
      if (0 === cD.length) return TD(), () => {};
      const ID = kD * aD.volume * mD,
        uD = DD.createGain();
      uD.connect(ED);
      const yD = DD.currentTime + vD,
        SD = new Set;
      for (const kD of cD) {
        const ED = sD(DD, uD, aD, kD, yD + kD.atMs / 1e3, ID * kD.level, (() => {
          SD.delete(ED), 0 === SD.size && (uD.disconnect(), TD())
        }));
        SD.add(ED)
      }
      return () => {
        const ED = DD.currentTime;
        uD.gain.setTargetAtTime(0, ED, nD);
        for (const DD of SD) try {
          DD.stop(ED + 5 * nD)
        } catch {}
      }
    }

    function uD(DD, ED) {
      var aD;
      const kD = cD.Howler.ctx,
        TD = cD.Howler.masterGain;
      if (!kD || !TD || !mD.d.get("soundOnFromAd")) return () => {};
      const vD = cD.Howler;
      return null === (aD = vD._autoResume) || void 0 === aD || aD.call(vD), ID(kD, TD, DD, ED, mD.d.get("soundVolume"), (() => {
        var DD;
        null === (DD = vD._autoSuspend) || void 0 === DD || DD.call(vD)
      }))
    }
  },
  66193: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      closeClientGame: () => ka,
      createDefaultClientPlugins: () => ma
    });
    var cD = aD(148);

    function mD() {
      let DD;
      return {
        onCreate(ED) {
          DD = ED
        },
        altVetoBlocks: ["Iron Chest"],
        onPlayerAttemptAltAction(ED, aD, mD, kD, TD, vD) {
          var nD, sD;
          if ("Iron Chest" !== DD.getMetaInfo(TD).rootName) return;
          if (!DD.hasEffect(ED, "Thief")) return;
          const ID = DD.getBlockData(aD, mD, kD);
          return DD.getPlayerDbId(ED) !== (null === ID || void 0 === ID || null === (nD = ID.persisted) || void 0 === nD || null === (sD = nD.shared) || void 0 === sD ? void 0 : sD.ownerDbId) ? (DD.sendMessage(ED, [{
            str: {
              translationKey: "ironChest:thievesCannotOpen"
            },
            style: {
              color: cD.w.redUiText
            }
          }]), "preventAction") : void 0
        }
      }
    }
    var kD = aD(4700),
      TD = aD(727);
    const vD = 8.4,
      nD = 1e-4,
      sD = .15,
      ID = .04,
      uD = [.12, .04, .12],
      yD = 26,
      SD = {
        texture: "fishingFishSilhouette",
        mipmaps: !1,
        capacity: 1,
        minLifeTime: nD,
        maxLifeTime: nD,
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
        blendMode: kD.d.Standard
      },
      CD = {
        texture: "bubble",
        mipmaps: !1,
        capacity: 96,
        minLifeTime: .3,
        maxLifeTime: .65,
        minSize: .08,
        maxSize: .19,
        minEmitPower: .2,
        maxEmitPower: .55,
        emitRate: yD,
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
        blendMode: kD.d.Standard
      },
      FD = [0, 0, 0],
      jD = [0, 0, 0];

    function VD(DD) {
      const ED = new Map;
      let aD = null;

      function cD(DD) {
        var ED, aD;
        null === (ED = DD.bubbles) || void 0 === ED || ED.stop(), null === (aD = DD.fish) || void 0 === aD || aD.stop()
      }

      function mD(aD) {
        if (!aD.readDrawnPosition(DD, jD)) {
          for (const DD of ED.values()) {
            var cD;
            null === (cD = DD.bubbles) || void 0 === cD || cD.setEmitRate(0)
          }
          return
        }
        const mD = performance.now();
        for (const [DD, TD] of ED) {
          var kD;
          if (null === (kD = TD.bubbles) || void 0 === kD || kD.setEmitRate(0), !aD.readDrawnPosition(DD, FD)) continue;
          if (!((FD[0] - jD[0]) ** 2 + (FD[1] - jD[1]) ** 2 + (FD[2] - jD[2]) ** 2 < 900)) continue;
          const ED = Math.max(0, TD.biteAt - mD),
            cD = TD.approachDurationMs > 0 ? Math.min(1, 1 - ED / TD.approachDurationMs) : 1,
            nD = (TD.approachDurationMs - ED) / 1e3,
            VD = TD.phase + .25 * Math.sin(1.7 * nD + TD.phase),
            eD = Math.min(TD.approachDurationMs / 3e3 * 2.8, vD) * (1 - cD) * (1 + .15 * Math.sin(2.1 * nD + TD.phase)),
            bD = Math.min(1, 4 * (1 - cD)),
            WD = (.45 * Math.sin(4.1 * nD + TD.phase) + .18 * Math.sin(9.7 * nD + 2 * TD.phase)) * bD,
            wD = FD[0] + Math.cos(VD) * eD - Math.sin(VD) * WD,
            MD = Math.ceil(TD.surfaceY),
            AD = FD[2] + Math.sin(VD) * eD + Math.cos(VD) * WD,
            {
              fishAt: PD,
              bubblesAt: ND
            } = TD;
          PD[0] = ND[0] = wD, PD[1] = MD + sD, ND[1] = MD + ID, PD[2] = ND[2] = AD, TD.fish ??= aD.createParticles(SD, {
            pos: PD
          }), TD.fish.moveTo(PD), TD.fish.emit(1), TD.bubbles ??= aD.createParticles(CD, {
            pos: ND,
            half: uD
          }), TD.bubbles.moveTo(ND), TD.bubbles.setEmitRate(yD + 32 * (.5 + .5 * Math.sin(9 * nD + TD.phase)) ** 4 + 13 * cD)
        }
      }
      return {
        onCreate(DD) {
          aD = DD
        },
        onAfterRender() {
          aD && mD(aD)
        },
        onClose() {
          for (const DD of ED.values()) cD(DD);
          ED.clear(), aD = null
        },
        onReceivedMessageFromServer(DD, aD) {
          if (DD !== TD.y) return;
          const {
            hookId: mD,
            waiting: kD
          } = aD;
          if (kD) ED.has(mD) || ED.set(mD, {
            bubbles: null,
            fish: null,
            fishAt: [0, 0, 0],
            bubblesAt: [0, 0, 0],
            biteAt: performance.now() + kD.remainingMs,
            approachDurationMs: kD.durationMs,
            surfaceY: kD.surfaceY,
            phase: Math.random() * Math.PI * 2
          });
          else {
            const DD = ED.get(mD);
            DD && cD(DD), ED.delete(mD)
          }
        }
      }
    }
    var eD = aD(8649),
      bD = aD(8639);

    function WD(DD) {
      let ED, aD = null,
        cD = null;
      const mD = () => {
        var DD;
        null === (DD = cD) || void 0 === DD || DD(), cD = null
      };
      return {
        onCreate(cD) {
          ED = cD, aD = ED.getClientOption(DD, "dialogue")
        },
        onAfterRender() {
          if (!ED) return;
          const kD = ED.getClientOption(DD, "dialogue");
          if (kD === aD) return;
          if (aD = kD, mD(), !kD || !1 === kD.animateIn) return;
          const {
            plan: TD,
            synth: vD
          } = (0, bD.e)(kD);
          vD && (cD = (0, eD.f)(vD, TD.blips))
        },
        onClose: mD
      }
    }
    var wD = aD(10616),
      MD = aD(66197);
    const AD = [
        [-.3125, -.25],
        [.3125, -.25],
        [.3125, .25],
        [-.3125, .25]
      ],
      PD = [0, 1 / 3, 1, 1 / 3, 1, 0, 0, 0],
      ND = [0, 1, 2, 0, 2, 3];

    function GD(DD, ED, aD) {
      var cD;
      let [mD, kD, TD] = ED;
      if (DD.hasPackModel("Furnace")) return null;
      const vD = ((null !== (cD = DD.getMetaInfo(aD).rot) && void 0 !== cD ? cD : 1) - 1) * Math.PI / 2,
        nD = Math.PI + vD,
        sD = Math.cos(nD),
        ID = Math.sin(nD),
        uD = [];
      for (const [CD, FD] of AD) uD.push(CD * sD, FD, -CD * ID);
      const yD = {
          positions: uD,
          indices: ND,
          uvs: PD
        },
        SD = [mD + .5 + .51 * Math.sin(vD), kD + .375, TD + .5 + .51 * Math.cos(vD)];
      return DD.createGameMesh(yD, {
        kind: "furnaceFire"
      }, SD)
    }

    function tD(DD) {
      return Math.floor(DD / 200) % 3
    }

    function KD(DD, ED, aD) {
      DD.setGameMesh(ED, {
        uvOffset: [0, aD / 3]
      })
    }
    const HD = [.12, .025, .12],
      QD = wD.e,
      rD = [{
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
          blendMode: kD.d.Standard,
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
          blendMode: kD.d.Add,
          soft: !1
        },
        perSecond: 6
      }];

    function qD(DD, ED) {
      var aD;
      const cD = DD.getMetaInfo(ED);
      return "Furnace" === cD.rootName ? null !== (aD = cD.rot) && void 0 !== aD ? aD : 1 : null
    }
    class BD {
      constructor() {
        this.puffers = null, this.smokes = [], this.renderFrame = 0, this.shownFireFrame = -1, this.centre = [0, 0, 0]
      }
      start(DD, ED) {
        const aD = DD.getBlockId(ED[0], ED[1], ED[2]),
          cD = qD(DD, aD);
        if (null === cD) return;
        const mD = performance.now();
        let kD = this.smokes.find((DD => DD.pos[0] === ED[0] && DD.pos[1] === ED[1] && DD.pos[2] === ED[2] && DD.rot === cD));
        if (kD || (kD = {
            pos: [ED[0], ED[1], ED[2]],
            rot: cD,
            endMs: mD,
            lastBurstMs: -1 / 0,
            pending: new Array(rD.length).fill(0),
            fire: GD(DD, ED, aD)
          }, this.smokes.push(kD), null !== kD.fire && (KD(DD, kD.fire, tD(mD)), this.shownFireFrame = -1)), kD.endMs = mD + QD, this.smokes.length > 4) {
          const ED = this.smokes.reduce(((DD, ED) => ED.endMs < DD.endMs ? ED : DD));
          JD(DD, ED), this.smokes.splice(this.smokes.indexOf(ED), 1)
        }
        mD - kD.lastBurstMs >= 300 && (kD.lastBurstMs = mD, rD.forEach(((DD, ED) => {
          kD.pending[ED] += DD.style.count
        })))
      }
      onAfterRender(DD, ED) {
        if (0 === this.smokes.length) return;
        this.renderFrame++;
        const aD = performance.now();
        this.smokes = this.smokes.filter((ED => {
          const [cD, mD, kD] = ED.pos, TD = aD < ED.endMs && qD(DD, DD.getBlockId(cD, mD, kD)) === ED.rot;
          return TD || JD(DD, ED), TD
        }));
        const cD = tD(aD);
        if (cD !== this.shownFireFrame) {
          this.shownFireFrame = cD;
          for (const ED of this.smokes) null !== ED.fire && KD(DD, ED.fire, cD)
        }
        if (!DD.particlesEnabled()) {
          for (const DD of this.smokes) DD.pending.fill(0);
          return
        }
        const mD = Math.min(ED, 250) / 1e3;
        for (const kD of this.smokes) {
          const [ED, cD, TD] = kD.pos;
          if (0 !== DD.getBlockId(ED, cD + 1, TD)) {
            kD.pending.fill(0);
            continue
          }
          const vD = (kD.endMs - aD) / QD,
            nD = this.centre;
          nD[0] = ED + .5, nD[1] = cD + 1.275, nD[2] = TD + .5, rD.forEach(((ED, aD) => {
            kD.pending[aD] += ED.perSecond * vD * mD;
            const cD = Math.floor(kD.pending[aD]);
            cD > 0 && this.emit(DD, aD, nD, cD) && (kD.pending[aD] -= cD)
          }))
        }
      }
      dispose(DD) {
        for (const aD of this.smokes) JD(DD, aD);
        this.smokes = [];
        for (const aD of null !== (ED = this.puffers) && void 0 !== ED ? ED : []) {
          var ED;
          aD.dispose()
        }
        this.puffers = null
      }
      emit(DD, ED, aD, cD) {
        return this.puffers ??= rD.map((DD => {
          let {
            style: ED,
            perSecond: aD
          } = DD;
          const cD = (ED.count / .3 + aD) * ED.life[1];
          return new MD.h(ED, Math.ceil(4 * cD), HD)
        })), this.puffers[ED].emit(DD, aD, this.renderFrame, cD)
      }
    }

    function JD(DD, ED) {
      null !== ED.fire && (DD.disposeGameMesh(ED.fire), ED.fire = null)
    }

    function RD() {
      let DD;
      const ED = new BD;
      return {
        onCreate(ED) {
          DD = ED
        },
        onReceivedMessageFromServer(aD, cD) {
          aD === TD.A && ED.start(DD, cD)
        },
        onAfterRender(aD) {
          ED.onAfterRender(DD, aD)
        },
        onClose() {
          ED.dispose(DD)
        }
      }
    }
    var XD = aD(879),
      oD = aD(55102),
      LD = aD(40138),
      xD = aD(140),
      iD = aD(3777),
      zD = aD(3828);
    const fD = {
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
      lD = ["hat", "head"];
    class hD {
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        this.random = DD, this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          moving: !1,
          clip: void 0
        }, this.bK = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
      }
      step(DD) {
        var ED;
        const {
          feet: aD,
          heading: cD,
          tuning: mD
        } = DD, kD = Math.min(Math.max(DD.dt, 0), .1), {
          pose: TD,
          bK: vD,
          target: nD
        } = this;
        if (this.started && kD > 0) {
          const DD = Math.hypot(aD[0] - this.lastFeet[0], aD[1] - this.lastFeet[1], aD[2] - this.lastFeet[2]);
          this.speed += (DD / kD - this.speed) * Math.min(kD / .15, 1)
        }
        this.lastFeet[0] = aD[0], this.lastFeet[1] = aD[1], this.lastFeet[2] = aD[2];
        const sD = this.speed > .3;
        this.stillS = sD ? 0 : this.stillS + kD;
        const ID = this.stillS >= .6 && !this.tricking(mD) ? "perched" : "flying";
        "flying" === ID && "perched" === TD.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += kD, this.stepTrick(mD, "flying" === ID && sD && this.sinceTakeOffS >= .4, kD), TD.mode = ID, TD.moving = sD;
        const uD = Math.sin(cD),
          yD = Math.cos(cD);
        "perched" === ID ? (pD(nD, aD, mD.perchOffset, uD, yD), nD[1] += DD.headTopY - aD[1]) : (pD(nD, aD, mD.followOffset, uD, yD), nD[1] += function(DD, ED) {
          return DD.bobAmplitude * Math.sin(2 * Math.PI * DD.bobHz * ED)
        }(mD, DD.timeS));
        const {
          pos: SD
        } = TD, CD = Math.hypot(nD[0] - SD[0], nD[1] - SD[1], nD[2] - SD[2]);
        if (!this.started || CD > 8 || "perched" === ID && (this.perchLocked || CD < .05)) this.perchLocked = this.started && "perched" === ID, SD[0] = nD[0], SD[1] = nD[1], SD[2] = nD[2], vD[0] = vD[1] = vD[2] = 0;
        else {
          const DD = mD.followStiffness;
          for (let ED = 0; ED < 3; ED++) vD[ED] += (DD * DD * (nD[ED] - SD[ED]) - 2 * DD * vD[ED]) * kD, SD[ED] += vD[ED] * kD
        }
        const FD = cD + mD.yawOffset;
        var jD;
        return this.started ? TD.yaw += ((jD = FD - TD.yaw) - 2 * Math.PI * Math.round(jD / (2 * Math.PI))) * Math.min(8 * kD, 1) : TD.yaw = FD, this.started = !0, TD.seated = "perched" === ID && this.perchLocked, TD.clip = null === (ED = mD.clips) || void 0 === ED ? void 0 : ED[this.QD(ID, mD)], TD
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
      }
      tricking(DD) {
        return void 0 !== DD.trick && this.trickS < DD.trick.lengthS
      }
      stepTrick(DD, ED, aD) {
        var cD;
        this.trickS += aD;
        const {
          trick: mD
        } = DD;
        mD && void 0 !== (null === (cD = DD.clips) || void 0 === cD ? void 0 : cD.trick) && ED && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(mD)), this.untilTrickS -= aD, this.untilTrickS <= 0 && !this.tricking(DD) && (this.trickS = 0, this.untilTrickS = this.trickGap(mD)))
      }
      trickGap(DD) {
        let {
          minGapS: ED,
          maxGapS: aD
        } = DD;
        return ED + (aD - ED) * this.random()
      }
      QD(DD, ED) {
        return "perched" === DD ? this.perchLocked ? "perch" : "land" : this.tricking(ED) ? "trick" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function YD(DD, ED) {
      let aD = zD.e;
      for (const cD of lD) {
        const mD = DD[cD];
        if (void 0 === mD) continue;
        const kD = (0, xD.b)(fD[cD], mD);
        void 0 !== kD && kD > aD && !UD((0, xD.b)(iD.c[cD], mD), ED) && (aD = kD)
      }
      return (aD - zD.e) / 64
    }

    function UD(DD, ED) {
      var aD;
      const cD = null !== (aD = null === DD || void 0 === DD ? void 0 : DD.attachments) && void 0 !== aD ? aD : [];
      return cD.length > 0 && cD.every((DD => {
        var aD, cD;
        return null !== (aD = null === (cD = DD.hideOnArmourPartsEquip) || void 0 === cD ? void 0 : cD.some(ED)) && void 0 !== aD && aD
      }))
    }

    function pD(DD, ED, aD, cD, mD) {
      const [kD, TD, vD] = aD;
      DD[0] = ED[0] + kD * mD + vD * cD, DD[1] = ED[1] + TD, DD[2] = ED[2] - kD * cD + vD * mD
    }
    var gD = aD(55495);
    class ZD {
      constructor(DD, ED, aD) {
        this.api = DD, this.wearer = ED, this.name = aD, this.model = null, this.madeFrom = null, this.perchedWith = null, this.motion = new hD, this.trail = void 0, this.trailAllowed = !1, this.shown = !1, this.raised = 0, this.rise = 0, this.trail = new DE(DD, {
          local: !1
        })
      }
      update(DD) {
        var ED;
        const aD = (0, LD.g)(this.name);
        if (!aD) return void this.dispose();
        if (!this.madeFrom || this.madeFrom.model === aD.model && this.madeFrom.scale === aD.scale || this.freeModel(), !this.model && (this.model = this.api.createCosmeticModel(aD.model, aD.scale), this.madeFrom = aD, !this.model)) return this.trail.stop(), void this.raiseNametag(0);
        if (this.model.setOpacity(DD.opacity), !DD.petShown) return this.trail.update(this.trailOf(aD, DD.opacity), null, 0), this.setShown(!1), this.raiseNametag(0), void this.motion.reset();
        const cD = this.motion.step({
          dt: DD.dt,
          feet: DD.feet,
          heading: DD.heading,
          headTopY: DD.headTopY + this.rise,
          tuning: aD,
          timeS: DD.timeS
        });
        this.model.setPose(cD.pos, cD.yaw + Math.PI), this.model.setClip(null !== (ED = cD.clip) && void 0 !== ED ? ED : null);
        const mD = cD.seated && DD.onDrawnHead ? aD : null;
        mD !== this.perchedWith && (this.perchedWith = mD, this.setPerch()), this.setShown(!0), this.raiseNametag(aD.nametagRaise + this.rise), this.trail.update(this.trailOf(aD, DD.opacity), "flying" === cD.mode && cD.moving ? cD.pos : null, cD.yaw)
      }
      allowTrail(DD) {
        this.trailAllowed = DD
      }
      wearOver(DD) {
        DD !== this.rise && (this.rise = DD, this.setPerch())
      }
      refreshNametag() {
        0 !== this.raised && this.api.setNametagOffset(this.wearer, this.raised)
      }
      dispose() {
        this.freeModel(), this.trail.stop(), this.raiseNametag(0)
      }
      trailOf(DD, ED) {
        return this.trailAllowed && DD.trail ? dD(DD.trail, ED) : null
      }
      raiseNametag(DD) {
        DD !== this.raised && (this.raised = DD, this.api.setNametagOffset(this.wearer, DD))
      }
      freeModel() {
        var DD;
        null === (DD = this.model) || void 0 === DD || DD.dispose(), this.model = null, this.madeFrom = null, this.perchedWith = null, this.shown = !1, this.motion.reset()
      }
      setPerch() {
        var DD;
        const ED = this.perchedWith;
        var aD;
        if (!ED) return void(null === (aD = this.model) || void 0 === aD || aD.setPerch(null));
        const [cD, mD, kD] = ED.perchOffset;
        null === (DD = this.model) || void 0 === DD || DD.setPerch({
          ND: this.wearer,
          offset: [cD, mD + this.rise, kD],
          yaw: ED.yawOffset
        })
      }
      setShown(DD) {
        this.model && DD !== this.shown && (this.shown = DD, this.model.setVisible(DD))
      }
    }
    const OD = new WeakMap;

    function dD(DD, ED) {
      if (ED >= 1) return DD;
      let aD = OD.get(DD);
      aD || (aD = new Map, OD.set(DD, aD));
      let cD = aD.get(ED);
      return cD || (cD = {
        particles: (0, gD.e)(DD.particles, ED),
        offset: DD.offset
      }, aD.set(ED, cD)), cD
    }
    class DE {
      constructor(DD, ED) {
        this.api = DD, this.opts = ED, this.particles = null, this.madeFrom = null, this.half = [0, 0, 0], this.emitting = !1, this.centre = [0, 0, 0]
      }
      update(DD, ED, aD) {
        let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== ED;
        if (DD !== this.madeFrom && this.stop(), !DD) return;
        const mD = cD && null !== ED;
        if (ED) {
          const {
            centre: cD
          } = this;
          if (pD(cD, ED, DD.offset, Math.sin(aD), Math.cos(aD)), this.particles) this.particles.moveTo(cD, this.half);
          else if (mD) {
            const ED = (0, gD.d)(DD);
            this.half = ED.half, this.particles = this.api.createParticles({
              ...ED.opts,
              isLocal: this.opts.local
            }, {
              pos: cD,
              half: ED.half
            }), this.madeFrom = DD, this.emitting = !0
          }
        }
        this.particles && mD !== this.emitting && (this.emitting = mD, this.particles.setEmitRate(mD ? DD.particles.emitRate : 0))
      }
      stop() {
        var DD;
        null === (DD = this.particles) || void 0 === DD || DD.stop(), this.particles = null, this.madeFrom = null
      }
    }
    class EE {
      constructor(DD, ED) {
        this.name = ED, this.particles = void 0, this.particles = new DE(DD, {
          local: !0
        })
      }
      update(DD) {
        const ED = (0, LD.f)(this.name),
          aD = null !== ED && DD.auraShown;
        this.particles.update(ED && dD(ED, DD.opacity), DD.placed ? DD.feet : null, DD.heading, aD)
      }
      stop() {
        this.particles.stop()
      }
    }
    const aE = .25,
      cE = 48,
      mE = 4,
      kE = 24,
      TE = 12,
      vE = 12,
      nE = .6,
      sE = 1 / XD.f.playerEyeToHeightRatio;

    function IE(DD, ED, aD) {
      const cD = DD.filter((DD => DD[ED] <= cE));
      return cD.sort(((DD, aD) => DD[ED] - aD[ED])), new Set(cD.slice(0, aD).map((DD => DD.id)))
    }

    function uE() {
      let DD;
      const ED = new Map;
      let aD = 0,
        cD = 0;
      const mD = [0, 0, 0],
        kD = (0, oD.i)();
      let TD = !1,
        vD = 0;
      const nD = {
        feet: mD,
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

      function sD(DD) {
        var ED, aD;
        null === (ED = DD.pet) || void 0 === ED || ED.dispose(), null === (aD = DD.aura) || void 0 === aD || aD.stop()
      }

      function ID(ED, aD) {
        var cD, kD;
        const {
          id: TD
        } = ED, sD = DD.readDrawnPosition(TD, mD) ? DD.getDrawnHeading(TD) : null, ID = null === sD ? null : DD.getDrawnEyeHeight(TD);
        nD.placed = null !== sD && null !== ID, nD.petShown = !1, nD.auraShown = !1;
        let uD = !1;
        if (null !== sD && null !== ID) {
          const cD = aD.cameraPosition;
          nD.heading = sD, nD.headTopY = mD[1] + ID * sE;
          const kD = DD.isAlive(TD);
          if (uD = kD && DD.isLocalPlayer(TD) && Math.hypot(cD[0] - mD[0], cD[1] - mD[1] - ID, cD[2] - mD[2]) < nE, nD.onDrawnHead = !uD, uD) nD.heading = aD.cameraHeading, nD.petShown = null !== ED.pet && DD.showOwnInFirstPerson(ED.pet.name), nD.auraShown = null !== ED.aura && DD.showOwnInFirstPerson(ED.aura.name);
          else {
            const aD = kD && DD.isEntityDrawn(TD);
            nD.petShown = aD, nD.auraShown = aD, aD && (ED.opacity = DD.getServerOpacity(TD))
          }
        }
        nD.opacity = uD ? 1 : ED.opacity, null === (cD = ED.pet) || void 0 === cD || cD.update(nD), null === (kD = ED.aura) || void 0 === kD || kD.update(nD), vD += (ED.pet && nD.petShown ? 1 : 0) + (ED.aura && nD.auraShown ? 1 : 0)
      }
      return {
        onCreate(ED) {
          DD = ED
        },
        onAfterRender(uD, yD) {
          const SD = uD / 1e3;
          cD += SD, aD -= SD, aD <= 0 && (aD = aE, function(aD) {
            const cD = [];
            (0, oD.e)(kD);
            for (const TD of DD.getPlayerIds()) {
              const vD = DD.getPlayerCosmetics(TD);
              if (!vD || !DD.readDrawnPosition(TD, mD)) continue;
              const nD = (0, LD.b)(vD, "pet"),
                sD = (0, LD.b)(vD, "aura"),
                ID = Math.hypot(mD[0] - aD[0], mD[1] - aD[1], mD[2] - aD[2]);
              if (ID <= cE && DD.isAlive(TD) && (DD.isLocalPlayer(TD) || DD.isEntityDrawn(TD)) && (0, oD.q)(kD, vD, null !== sD, null !== nD), null === nD && null === sD) continue;
              const uD = ED.get(TD);
              cD.push({
                id: TD,
                pet: nD,
                aura: sD,
                rise: null === nD ? 0 : YD(vD, (ED => DD.isArmourPartWorn(TD, ED))),
                petDist: null === nD ? 1 / 0 : ID - (null !== uD && void 0 !== uD && uD.pet ? mE : 0),
                auraDist: null === sD ? 1 / 0 : ID - (null !== uD && void 0 !== uD && uD.aura ? mE : 0)
              })
            }
            const vD = IE(cD, "petDist", kE),
              nD = DD.particlesEnabled(),
              ID = nD ? IE(cD, "auraDist", TE) : new Set,
              uD = nD ? IE(cD.filter((DD => {
                var ED;
                return null !== DD.pet && vD.has(DD.id) && void 0 !== (null === (ED = (0, LD.g)(DD.pet)) || void 0 === ED ? void 0 : ED.trail)
              })), "petDist", vE) : new Set,
              yD = new Set;
            for (const {
                id: mD,
                pet: kD,
                aura: TD,
                rise: sD
              }
              of cD) {
              var SD, CD, FD, jD, VD;
              const aD = null !== (SD = ED.get(mD)) && void 0 !== SD ? SD : {
                  id: mD,
                  pet: null,
                  aura: null,
                  opacity: 1
                },
                cD = vD.has(mD) ? kD : null,
                nD = ID.has(mD) ? TD : null;
              var eD, bD, WD;
              (null === (CD = aD.pet) || void 0 === CD ? void 0 : CD.name) !== cD ? (null === (eD = aD.pet) || void 0 === eD || eD.dispose(), aD.pet = null === cD ? null : new ZD(DD, mD, cD)) : null === (bD = aD.pet) || void 0 === bD || bD.refreshNametag(), null === (FD = aD.pet) || void 0 === FD || FD.wearOver(sD), null === (jD = aD.pet) || void 0 === jD || jD.allowTrail(uD.has(mD)), (null === (VD = aD.aura) || void 0 === VD ? void 0 : VD.name) !== nD && (null === (WD = aD.aura) || void 0 === WD || WD.stop(), aD.aura = null === nD ? null : new EE(DD, nD)), (aD.pet || aD.aura) && (ED.set(mD, aD), yD.add(mD))
            }
            for (const [DD, mD] of ED) yD.has(DD) || (sD(mD), ED.delete(DD));
            TD = !0
          }(yD.cameraPosition)), nD.dt = SD, nD.timeS = cD, vD = 0;
          for (const DD of ED.values()) ID(DD, yD);
          TD && (TD = !1, (0, oD.l)(kD, vD))
        },
        onClose() {
          for (const DD of ED.values()) sD(DD);
          ED.clear()
        }
      }
    }
    var yE = aD(13628),
      SE = aD(10504),
      CE = aD(66204),
      FE = aD(10608),
      jE = aD(1632),
      VE = aD(2748),
      eE = aD(25),
      bE = aD(2797),
      WE = aD(1934),
      wE = aD(43123),
      ME = aD(2740),
      AE = aD(1762),
      PE = aD(28),
      NE = aD(44);
    const GE = 10,
      tE = "glassJoinCount",
      KE = "glassCrouchTipSeen",
      HE = 5e3,
      QE = 2e3,
      rE = 3,
      qE = 3e5;
    let BE = !1,
      JE = null,
      RE = !1,
      XE = 0;

    function oE() {
      return BE || !0 !== NE.h.getItem(KE) || (BE = !0), BE
    }

    function LE() {
      BE = !0, NE.h.setItem(KE, !0)
    }

    function xE(DD) {
      oE() || ("separate" !== DD ? (JE ??= Number(NE.h.getItem(tE)) || 0, JE < GE && (JE++, NE.h.setItem(tE, JE)), JE < GE || RE || !1 === bE.e.values.canCrouch || iE() || (RE = !0, (0, AE.r)(jE.z, {
        maxAgeMs: qE
      }).then((DD => {
        !0 !== DD || oE() || iE() ? RE = !1 : function() {
          if (function() {
              if (eE.d.get("isTouchScreen")) return PE.l.Ou("showBottomMessage", {
                message: [{
                  translationKey: "glassTip:crouchTouch"
                }],
                timeoutLength: HE,
                type: "Warning",
                raised: !0
              }), (0, wE.c)(HE), !0;
              const DD = function() {
                var DD;
                if ((0, WE.j)()) return "";
                const ED = null === (DD = ME.C.crouch) || void 0 === DD ? void 0 : DD.find((DD => !(0, VE.g)(DD) && "ControlLeft" !== DD && "ControlRight" !== DD));
                return (0, ME.r)(null !== ED && void 0 !== ED ? ED : (0, ME.s)("crouch"))
              }();
              return PE.l.Ou("showBottomMessage", {
                message: [DD ? {
                  translationKey: "glassTip:crouchKey",
                  params: {
                    key: DD
                  }
                } : {
                  translationKey: "glassTip:crouch"
                }],
                timeoutLength: HE,
                type: "Warning"
              }), !1
            }()) {
            const DD = (0, PE.m)("showBottomMessage", (() => {
                clearTimeout(ED), DD(), (0, wE.c)(0)
              })),
              ED = setTimeout(DD, HE)
          }
          const DD = (0, PE.m)("showBottomMessage", (() => {
              clearTimeout(ED), DD(), XE++, XE >= rE && LE(), RE = !1
            })),
            ED = setTimeout((() => {
              DD(), iE() || LE(), RE = !1
            }), QE)
        }()
      })))) : LE())
    }

    function iE() {
      return eE.d.get("isUiHiddenByCamera") || eE.d.get("isUiHiddenByPostMatch")
    }

    function zE(DD) {
      let ED;
      return {
        onCreate(DD) {
          ED = DD
        },
        onPlayerChangeBlock(aD, cD, mD, kD, TD, vD) {
          if (aD !== DD || !(vD in SE.m)) return;
          const nD = (0, SE.q)(vD);
          if (void 0 === (0, CE.u)(nD) || 0 !== (0, CE.n)(nD)) return;
          const sD = (0, CE.h)(nD),
            ID = (0, CE.k)(nD);
          if (0 === (sD & ID)) return void xE("separate");
          FE.g.some(((DD, aD) => {
            let [TD, vD, uD] = DD;
            const yD = ED.getBlockId(cD + TD, mD + vD, kD + uD);
            return 0 !== (sD & ID & 1 << aD) && (0, CE.C)(nD, yD) && 0 !== ((0, CE.h)(yD) & 1 << (0, FE.n)(aD))
          })) && xE("joined")
        }
      }
    }
    var fE = aD(66211),
      lE = aD(66217),
      hE = aD(43348);
    const YE = "worldBuilderSelection";
    var UE = aD(66227),
      pE = aD(66229);
    const gE = .06,
      ZE = .02,
      OE = {
        rgb: [1, 1, 1],
        alpha: .8,
        onTop: !0
      },
      dE = {
        rgb: [1, 1, 1],
        alpha: .06
      },
      Da = (UE.j + ZE) / UE.j,
      Ea = (0, UE.c)().map((DD => {
        let [ED, aD, cD, mD, kD, TD] = DD;
        return [ED * Da, aD * Da, cD * Da, mD * Da, kD * Da, TD * Da]
      })),
      aa = [{
        rgb: [1, .45, .35],
        alpha: UE.l
      }, {
        rgb: [.35, .65, 1],
        alpha: UE.l
      }];

    function ca() {
      let DD, ED = [];
      const aD = [null, null];

      function mD(ED, cD) {
        const mD = aD[ED];
        null !== mD ? DD.setGameMesh(mD, cD ? {
          anchor: cD,
          visible: !0
        } : {
          visible: !1
        }) : cD && (aD[ED] = (0, pE.q)(DD, Ea, aa[ED], cD))
      }
      return {
        onCreate(ED) {
          DD = ED
        },
        onReceivedMessageFromServer(aD, kD) {
          aD === YE && function(aD) {
            let [kD, TD] = aD;
            for (const cD of ED) DD.disposeGameMesh(cD);
            if (ED = [], kD && TD) {
              const {
                low: aD,
                high: mD
              } = (0, cD.Nb)(kD, TD), vD = [mD[0] + 1, mD[1] + 1, mD[2] + 1], nD = [(aD[0] + vD[0]) / 2, (aD[1] + vD[1]) / 2, (aD[2] + vD[2]) / 2], sD = [vD[0] - aD[0] + 2 * ZE, vD[1] - aD[1] + 2 * ZE, vD[2] - aD[2] + 2 * ZE];
              ED = [(0, pE.m)(DD, [
                [nD, sD]
              ], dE), (0, pE.m)(DD, (0, pE.s)(aD, vD, gE), OE)]
            }
            mD(0, kD), mD(1, (0, hE.d)(kD, TD) ? null : TD)
          }(kD)
        }
      }
    }

    function ma(DD, ED, aD, cD) {
      return {
        cosmeticCompanions: uE(),
        dialogue: WD(cD.localPlayerId),
        fishing: VD(cD.localPlayerId),
        furnaceSmoke: RD(),
        glassCrouchTip: zE(cD.localPlayerId),
        ironChest: mD(),
        lavaParticles: (0, lE.e)(cD.localPlayerId),
        localBlockBroken: (0, yE.b)(),
        magnetLoot: (0, fE.c)(),
        worldBuilderSelection: ca()
      }
    }

    function ka(DD, ED) {
      for (const mD of [DD, ...null !== ED && void 0 !== ED ? ED : []]) try {
        var aD;
        null === mD || void 0 === mD || null === (aD = mD.onClose) || void 0 === aD || aD.call(mD)
      } catch (cD) {
        console.error("Error in client onClose callback", cD)
      }
    }
  },
  66229: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => nD,
      g: () => TD,
      h: () => vD,
      j: () => sD,
      m: () => uD,
      q: () => yD,
      s: () => ID
    });
    const cD = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      mD = [0, 1, 2, 0, 2, 3],
      kD = [4, 5];

    function TD(DD, ED, aD, cD, mD) {
      for (let TD = 0; TD < 6; TD++) kD.includes(TD) === mD && SD(DD, ED, aD, cD, TD)
    }

    function vD(DD, ED, aD, cD) {
      for (let mD = 0; mD < 6; mD++) SD(DD, ED, aD, cD, mD)
    }

    function nD(DD, ED, aD, cD, mD) {
      for (let kD = 0; kD < 3; kD++) {
        const [TD, nD] = [(kD + 1) % 3, (kD + 2) % 3];
        for (const sD of [-1, 1])
          for (const ID of [-1, 1]) {
            const uD = [aD[0], aD[1], aD[2]];
            uD[TD] += sD * cD[TD] / 2, uD[nD] += ID * cD[nD] / 2;
            const yD = [mD, mD, mD];
            yD[kD] = cD[kD] + mD, vD(DD, ED, uD, yD)
          }
      }
    }

    function sD(DD, ED, aD, kD, TD) {
      for (let vD = 0; vD < 6; vD++)
        for (const nD of [0, 1]) {
          const [sD, ID, uD] = [nD + 2, nD + 1, (nD + 3) % 4], yD = DD.length / 3;
          for (const [ED, mD] of [
              [nD, ID],
              [sD, ID],
              [sD, uD],
              [nD, uD]
            ])
            for (let nD = 0; nD < 3; nD++) {
              const sD = cD[3 * (4 * vD + ED) + nD],
                ID = cD[3 * (4 * vD + mD) + nD];
              DD.push((sD + (ID - sD) * TD) * kD / 2 + aD[nD])
            }
          for (const DD of mD) ED.push(yD + DD)
        }
    }

    function ID(DD, ED, aD) {
      const cD = [ED[0] - DD[0], ED[1] - DD[1], ED[2] - DD[2]],
        mD = [(DD[0] + ED[0]) / 2, (DD[1] + ED[1]) / 2, (DD[2] + ED[2]) / 2],
        kD = [];
      for (let TD = 0; TD < 3; TD++) {
        const vD = (TD + 1) % 3,
          nD = (TD + 2) % 3;
        for (const sD of [DD[vD], ED[vD]])
          for (const ID of [DD[nD], ED[nD]]) {
            const DD = [0, 0, 0],
              ED = [aD, aD, aD];
            DD[TD] = mD[TD], ED[TD] = cD[TD] + aD, DD[vD] = sD, DD[nD] = ID, kD.push([DD, ED])
          }
      }
      return kD
    }

    function uD(DD, ED, aD) {
      const cD = ED[0][0],
        mD = [],
        kD = [];
      for (const [TD, nD] of ED) vD(mD, kD, [TD[0] - cD[0], TD[1] - cD[1], TD[2] - cD[2]], nD);
      return DD.createGameMesh({
        positions: mD,
        indices: kD
      }, aD, cD)
    }

    function yD(DD, ED, aD, cD) {
      const mD = [],
        kD = [];
      for (const [TD, nD, sD, ID, uD, yD] of ED) vD(mD, kD, [ID + .5, uD + .5, yD + .5], [TD, nD, sD]);
      return DD.createGameMesh({
        positions: mD,
        indices: kD
      }, aD, cD)
    }

    function SD(DD, ED, aD, kD, TD) {
      let [vD, nD, sD] = aD, [ID, uD, yD] = kD;
      const SD = DD.length / 3;
      for (let mD = 4 * TD; mD < 4 * TD + 4; mD++) DD.push(cD[3 * mD] * ID / 2 + vD, cD[3 * mD + 1] * uD / 2 + nD, cD[3 * mD + 2] * yD / 2 + sD);
      for (const cD of mD) ED.push(SD + cD)
    }
  },
  13628: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => kD,
      f: () => mD
    });
    var cD = aD(28);
    const mD = "localBlockBroken";

    function kD() {
      return {
        onPlayerChangeBlock(DD, ED, aD, kD, TD, vD) {
          "Air" === vD && cD.l.Ou(mD)
        }
      }
    }
  },
  43348: (DD, ED, aD) => {
    function cD(DD, ED) {
      return null === DD || null === ED ? DD === ED : DD[0] === ED[0] && DD[1] === ED[1] && DD[2] === ED[2]
    }

    function mD(DD) {
      return [DD[0] + .5, DD[1] + .5, DD[2] + .5]
    }
    aD.d(ED, {
      c: () => mD,
      d: () => cD
    })
  },
  66204: (DD, ED, aD) => {
    aD.d(ED, {
      C: () => WD,
      e: () => SD,
      h: () => uD,
      k: () => yD,
      n: () => CD,
      q: () => jD,
      r: () => FD,
      s: () => VD,
      t: () => eD,
      u: () => ID,
      y: () => bD
    });
    var cD = aD(10504),
      mD = aD(10608),
      kD = aD(10610),
      TD = aD(10612);
    let vD;

    function nD(DD, ED, aD) {
      return 64 * (DD - 1 + Number(DD === kD.o && void 0 !== aD && (0, kD.Z)(ED, aD))) + ED
    }

    function sD() {
      if (vD) return vD;
      let DD = 0;
      for (const mD of Object.keys(cD.m)) DD = Math.max(DD, cD.m[mD].id);
      const ED = {
          rootOf: new Uint16Array(DD + 1),
          maskOf: new Int8Array(DD + 1).fill(-1),
          variants: new Map,
          joinableOf: new Uint8Array(DD + 1),
          fixedOf: new Uint8Array(DD + 1),
          paneAxisOf: new Uint8Array(DD + 1),
          paneRootOf: new Uint16Array(DD + 1),
          paneArmsOf: new Uint8Array(DD + 1),
          paneSheetOf: new Uint8Array(DD + 1),
          paneVariants: new Map,
          lookOf: new Uint16Array(DD + 1)
        },
        aD = (DD, aD, mD, TD, vD, sD, ID) => {
          const uD = (0, cD.q)(vD);
          ED.paneAxisOf[uD] = mD, ED.paneRootOf[uD] = DD, mD === kD.o && (ED.paneArmsOf[uD] = TD & kD.d), ED.paneSheetOf[uD] = null !== ID && void 0 !== ID ? ID : 0, ED.lookOf[uD] = aD, sD && (ED.rootOf[uD] = DD, ED.maskOf[uD] = TD, ED.joinableOf[uD] = mD === kD.o ? 0 : (0, kD.L)(mD));
          let yD = ED.paneVariants.get(DD);
          yD || (yD = [], ED.paneVariants.set(DD, yD)), yD[nD(mD, TD, ID)] = uD
        },
        sD = (DD, ED, cD, mD, TD) => {
          const vD = (0, kD.O)(cD);
          for (const nD of (0, kD.ab)(cD) ? [vD, (0, kD.fb)(vD)] : [(0, kD.J)(cD)]) aD(DD, ED, kD.o, cD, (0, kD.V)(mD, kD.o, cD, nD), TD, nD)
        };
      for (const TD of Object.keys(cD.m)) {
        const DD = cD.m[TD];
        if (Number.isNaN(Number(TD)) && "" === DD.meta.metaStr)
          if ((0, mD.q)(TD, cD.m)) {
            const vD = [];
            for (let aD = 0; aD <= mD.b; aD++) {
              const kD = (0, cD.q)((0, mD.o)(TD, aD));
              vD.push(kD), ED.rootOf[kD] = DD.id, ED.maskOf[kD] = aD, ED.joinableOf[kD] = mD.b, kD !== DD.id && 0 !== aD && (ED.lookOf[kD] = DD.id)
            }
            ED.variants.set(DD.id, vD);
            const nD = (0, cD.q)((0, kD.S)(TD), !0);
            if (null !== nD) {
              for (const ED of [kD.g, kD.e])
                for (const cD of (0, kD.Q)(ED)) aD(nD, DD.id, ED, cD, (0, kD.V)((0, kD.S)(TD), ED, cD), !0, ED);
              for (const ED of kD.k)
                for (const aD of kD.u) sD(nD, DD.id, ED | aD, (0, kD.S)(TD), !0)
            }
          } else if ((0, kD.bb)(TD)) {
          const ED = (0, kD.S)(TD),
            mD = (0, cD.q)(ED, !0);
          if (null !== mD) {
            for (const cD of [kD.g, kD.e]) aD(mD, DD.id, cD, 0, (0, kD.hb)(ED, cD), !1, cD);
            for (const aD of kD.k) sD(mD, DD.id, aD, ED, !1)
          }
        }
      }
      for (const kD of Object.keys(cD.m)) {
        var ID;
        const DD = cD.m[kD];
        if (!Number.isNaN(Number(kD)) || !0 !== DD.connectedTexture || !((0, TD.t)(kD) in cD.m)) continue;
        const aD = (0, TD.o)(null !== (ID = DD.texturePerSide) && void 0 !== ID ? ID : []),
          vD = [];
        for (let nD = 0; nD < 16; nD++) {
          const sD = (0, TD.s)(aD, nD),
            ID = (0, cD.q)((0, TD.u)(kD, sD, aD));
          vD[sD] = ID, ED.rootOf[ID] = DD.id, ED.maskOf[ID] = sD, ED.joinableOf[ID] = mD.b & ~aD, ED.fixedOf[ID] = aD
        }
        ED.variants.set(DD.id, vD)
      }
      return vD = ED, ED
    }

    function ID(DD) {
      return sD().rootOf[DD] || void 0
    }

    function uD(DD) {
      var ED;
      return null !== (ED = sD().maskOf[DD]) && void 0 !== ED ? ED : -1
    }

    function yD(DD) {
      var ED;
      return null !== (ED = sD().joinableOf[DD]) && void 0 !== ED ? ED : 0
    }

    function SD(DD) {
      var ED;
      return null !== (ED = sD().fixedOf[DD]) && void 0 !== ED ? ED : 0
    }

    function CD(DD) {
      var ED;
      return null !== (ED = sD().paneAxisOf[DD]) && void 0 !== ED ? ED : 0
    }

    function FD(DD) {
      return sD().paneRootOf[DD] || void 0
    }

    function jD(DD) {
      var ED;
      return null !== (ED = sD().paneArmsOf[DD]) && void 0 !== ED ? ED : 0
    }

    function VD(DD) {
      return sD().paneSheetOf[DD] || void 0
    }

    function eD(DD, ED, aD, cD) {
      var mD;
      if (ED === kD.o && (0, kD.ab)(aD) && void 0 === cD) throw new Error(`The L of ${DD} with joins ${aD} needs its sheet`);
      const TD = 0 === (aD & ~(ED === kD.o ? 63 : (0, kD.L)(ED))) ? null === (mD = sD().paneVariants.get(DD)) || void 0 === mD ? void 0 : mD[nD(ED, aD, cD)] : void 0;
      if (void 0 === TD) throw new Error(`No glass pane variant of ${DD} across ${ED} with joins ${aD}`);
      return TD
    }

    function bD(DD, ED) {
      const aD = ID(DD),
        cD = CD(DD);
      if (void 0 === aD) throw new Error(`${DD} is no connected glass`);
      return 0 === cD ? function(DD, ED) {
        var aD;
        const cD = null === (aD = sD().variants.get(DD)) || void 0 === aD ? void 0 : aD[ED];
        if (void 0 === cD) throw new Error(`No connected glass variant of ${DD} with joins ${ED}`);
        return cD
      }(aD, ED) : eD(aD, cD, ED, VD(DD))
    }

    function WD(DD, ED) {
      const aD = ID(DD),
        cD = CD(DD);
      return void 0 !== aD && cD !== kD.o && ID(ED) === aD && CD(ED) === cD
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);