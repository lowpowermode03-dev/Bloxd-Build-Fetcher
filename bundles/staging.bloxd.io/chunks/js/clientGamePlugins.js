export const id = 36;
export const ids = [36];
export const modules = {
  43097: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => yC,
      h: () => kC
    });
    var IC = zC(81),
      wC = zC(37),
      cC = zC(1981);
    const gC = "crouchKeyHint";

    function yC(CC) {
      wC.k.sp(gC, CC)
    }

    function kC() {
      const [CC, FC] = (0, IC.useState)(!1), zC = (0, IC.useRef)(null);
      return (0, cC.d)("crouchKeyHint", (CC => {
        null !== zC.current && clearTimeout(zC.current), FC(CC > 0), zC.current = CC > 0 ? setTimeout((() => {
          FC(!1)
        }), CC) : null
      })), (0, IC.useEffect)((() => () => {
        null !== zC.current && clearTimeout(zC.current)
      }), []), CC
    }
  },
  65934: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => GC,
      f: () => IC,
      j: () => yC,
      n: () => wC,
      r: () => gC
    });
    const IC = 1.001,
      wC = .501,
      cC = .025,
      gC = .75;
    const yC = .08,
      kC = 4;

    function GC() {
      const CC = wC,
        FC = cC,
        zC = CC - FC / 2,
        IC = (2 * CC - 2 * FC) / (2 * kC - 1),
        gC = [];
      for (const wC of [-zC, zC])
        for (const cC of [-zC, zC])
          for (let zC = 0; zC < kC; zC++) {
            const yC = -CC + FC + IC * (2 * zC + .5);
            gC.push([IC, FC, FC, yC, wC, cC]), gC.push([FC, IC, FC, wC, yC, cC]), gC.push([FC, FC, IC, wC, cC, yC])
          }
      for (const wC of [-zC, zC])
        for (const CC of [-zC, zC])
          for (const IC of [-zC, zC]) gC.push([FC, FC, FC, wC, CC, IC]);
      return gC
    }
  },
  55314: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => cC,
      f: () => gC
    });
    var IC = zC(4830);

    function wC(CC) {
      return void 0 === CC ? void 0 : [CC[0], CC[1], CC[2]]
    }

    function cC(CC) {
      const FC = CC.particles;
      return {
        opts: {
          texture: FC.texture,
          capacity: FC.capacity,
          minLifeTime: FC.minLifeTime,
          maxLifeTime: FC.maxLifeTime,
          minSize: FC.minSize,
          maxSize: FC.maxSize,
          minEmitPower: FC.minEmitPower,
          maxEmitPower: FC.maxEmitPower,
          emitRate: FC.emitRate,
          gravity: wC(FC.gravity),
          dir1: wC(FC.dir1),
          dir2: wC(FC.dir2),
          colorGradients: FC.colorGradients,
          blendMode: FC.blendMode
        },
        half: [FC.width / 2, FC.height / 2, FC.depth / 2]
      }
    }

    function gC(CC, FC) {
      const zC = zC => {
        switch (CC.blendMode) {
          case IC.e.OneOne:
            return [zC[0] * FC, zC[1] * FC, zC[2] * FC, zC[3]];
          case IC.e.Multiply:
            return [255 - (255 - zC[0]) * FC, 255 - (255 - zC[1]) * FC, 255 - (255 - zC[2]) * FC, zC[3]];
          default:
            return [zC[0], zC[1], zC[2], zC[3] * FC]
        }
      };
      return {
        ...CC,
        colorGradients: CC.colorGradients.map((CC => ({
          ...CC,
          minColor: zC(CC.minColor),
          ...CC.maxColor && {
            maxColor: zC(CC.maxColor)
          }
        })))
      }
    }
  },
  8783: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => vC,
      f: () => pC
    });
    var IC = zC(8789),
      wC = zC(29);
    const cC = .25,
      gC = .85,
      yC = .02,
      kC = .01;

    function GC(CC, FC, zC, IC, wC, cC, yC) {
      const {
        waveform: kC,
        pitchHz: GC,
        attackMs: vC,
        releaseMs: pC,
        lowpassHz: nC
      } = zC, MC = wC + IC.durationMs / 1e3, NC = GC * 2 ** (IC.semitones / 12), iC = CC.createOscillator();
      iC.type = kC, iC.frequency.setValueAtTime(NC, wC), iC.frequency.exponentialRampToValueAtTime(NC * 2 ** (IC.glideSemitones / 12), MC);
      const tC = wC + Math.min(vC, IC.durationMs) / 1e3,
        JC = CC.createGain();
      JC.gain.setValueAtTime(0, wC), JC.gain.linearRampToValueAtTime(cC, tC), JC.gain.linearRampToValueAtTime(cC * gC, Math.max(tC, MC - pC / 1e3)), JC.gain.linearRampToValueAtTime(0, MC);
      const fC = [iC];
      if (null !== nC) {
        const FC = CC.createBiquadFilter();
        FC.type = "lowpass", FC.frequency.value = nC, fC.push(FC)
      }
      fC.push(JC, FC);
      for (let gC = 1; gC < fC.length; gC++) fC[gC - 1].connect(fC[gC]);
      return iC.onended = () => {
        for (const CC of fC.slice(0, -1)) CC.disconnect();
        yC()
      }, iC.start(wC), iC.stop(MC), iC
    }

    function vC(CC, FC, zC, IC, wC, gC) {
      if (0 === IC.length) return gC(), () => {};
      const vC = cC * zC.volume * wC,
        pC = CC.createGain();
      pC.connect(FC);
      const nC = CC.currentTime + yC,
        MC = new Set;
      for (const cC of IC) {
        const FC = GC(CC, pC, zC, cC, nC + cC.atMs / 1e3, vC * cC.level, (() => {
          MC.delete(FC), 0 === MC.size && (pC.disconnect(), gC())
        }));
        MC.add(FC)
      }
      return () => {
        const FC = CC.currentTime;
        pC.gain.setTargetAtTime(0, FC, kC);
        for (const CC of MC) try {
          CC.stop(FC + 5 * kC)
        } catch {}
      }
    }

    function pC(CC, FC) {
      var zC;
      const cC = IC.Howler.ctx,
        gC = IC.Howler.masterGain;
      if (!cC || !gC || !wC.b.get("soundOnFromAd")) return () => {};
      const yC = IC.Howler;
      return null === (zC = yC._autoResume) || void 0 === zC || zC.call(yC), vC(cC, gC, CC, FC, wC.b.get("soundVolume"), (() => {
        var CC;
        null === (CC = yC._autoSuspend) || void 0 === CC || CC.call(yC)
      }))
    }
  },
  65902: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      closeClientGame: () => Gz,
      createDefaultClientPlugins: () => kz
    });
    var IC = zC(169);

    function wC() {
      let CC;
      return {
        onCreate(FC) {
          CC = FC
        },
        altVetoBlocks: ["Iron Chest"],
        onPlayerAttemptAltAction(FC, zC, wC, cC, gC, yC) {
          var kC, GC;
          if ("Iron Chest" !== CC.getMetaInfo(gC).rootName) return;
          if (!CC.hasEffect(FC, "Thief")) return;
          const vC = CC.getBlockData(zC, wC, cC);
          return CC.getPlayerDbId(FC) !== (null === vC || void 0 === vC || null === (kC = vC.persisted) || void 0 === kC || null === (GC = kC.shared) || void 0 === GC ? void 0 : GC.ownerDbId) ? (CC.sendMessage(FC, [{
            str: {
              translationKey: "ironChest:thievesCannotOpen"
            },
            style: {
              color: IC.x.redUiText
            }
          }]), "preventAction") : void 0
        }
      }
    }
    var cC = zC(4830),
      gC = zC(830);
    const yC = 8.4,
      kC = 1e-4,
      GC = .15,
      vC = .04,
      pC = [.12, .04, .12],
      nC = 26,
      MC = {
        texture: "fishingFishSilhouette",
        mipmaps: !1,
        capacity: 1,
        minLifeTime: kC,
        maxLifeTime: kC,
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
        blendMode: cC.e.Standard
      },
      NC = {
        texture: "bubble",
        mipmaps: !1,
        capacity: 96,
        minLifeTime: .3,
        maxLifeTime: .65,
        minSize: .08,
        maxSize: .19,
        minEmitPower: .2,
        maxEmitPower: .55,
        emitRate: nC,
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
        blendMode: cC.e.Standard
      },
      iC = [0, 0, 0],
      tC = [0, 0, 0];

    function JC(CC) {
      const FC = new Map;
      let zC = null;

      function IC(CC) {
        var FC, zC;
        null === (FC = CC.bubbles) || void 0 === FC || FC.stop(), null === (zC = CC.fish) || void 0 === zC || zC.stop()
      }

      function wC(zC) {
        if (!zC.readDrawnPosition(CC, tC)) {
          for (const CC of FC.values()) {
            var IC;
            null === (IC = CC.bubbles) || void 0 === IC || IC.setEmitRate(0)
          }
          return
        }
        const wC = performance.now();
        for (const [CC, gC] of FC) {
          var cC;
          if (null === (cC = gC.bubbles) || void 0 === cC || cC.setEmitRate(0), !zC.readDrawnPosition(CC, iC)) continue;
          if (!((iC[0] - tC[0]) ** 2 + (iC[1] - tC[1]) ** 2 + (iC[2] - tC[2]) ** 2 < 900)) continue;
          const FC = Math.max(0, gC.biteAt - wC),
            IC = gC.approachDurationMs > 0 ? Math.min(1, 1 - FC / gC.approachDurationMs) : 1,
            kC = (gC.approachDurationMs - FC) / 1e3,
            JC = gC.phase + .25 * Math.sin(1.7 * kC + gC.phase),
            fC = Math.min(gC.approachDurationMs / 3e3 * 2.8, yC) * (1 - IC) * (1 + .15 * Math.sin(2.1 * kC + gC.phase)),
            UC = Math.min(1, 4 * (1 - IC)),
            SC = (.45 * Math.sin(4.1 * kC + gC.phase) + .18 * Math.sin(9.7 * kC + 2 * gC.phase)) * UC,
            PC = iC[0] + Math.cos(JC) * fC - Math.sin(JC) * SC,
            WC = Math.ceil(gC.surfaceY),
            VC = iC[2] + Math.sin(JC) * fC + Math.cos(JC) * SC,
            {
              fishAt: aC,
              bubblesAt: HC
            } = gC;
          aC[0] = HC[0] = PC, aC[1] = WC + GC, HC[1] = WC + vC, aC[2] = HC[2] = VC, gC.fish ??= zC.createParticles(MC, {
            pos: aC
          }), gC.fish.moveTo(aC), gC.fish.emit(1), gC.bubbles ??= zC.createParticles(NC, {
            pos: HC,
            half: pC
          }), gC.bubbles.moveTo(HC), gC.bubbles.setEmitRate(nC + 32 * (.5 + .5 * Math.sin(9 * kC + gC.phase)) ** 4 + 13 * IC)
        }
      }
      return {
        onCreate(CC) {
          zC = CC
        },
        onAfterRender() {
          zC && wC(zC)
        },
        onClose() {
          for (const CC of FC.values()) IC(CC);
          FC.clear(), zC = null
        },
        onReceivedMessageFromServer(CC, zC) {
          if (CC !== gC.t) return;
          const {
            hookId: wC,
            waiting: cC
          } = zC;
          if (cC) FC.has(wC) || FC.set(wC, {
            bubbles: null,
            fish: null,
            fishAt: [0, 0, 0],
            bubblesAt: [0, 0, 0],
            biteAt: performance.now() + cC.remainingMs,
            approachDurationMs: cC.durationMs,
            surfaceY: cC.surfaceY,
            phase: Math.random() * Math.PI * 2
          });
          else {
            const CC = FC.get(wC);
            CC && IC(CC), FC.delete(wC)
          }
        }
      }
    }
    var fC = zC(8783),
      UC = zC(8774);

    function SC(CC) {
      let FC, zC = null,
        IC = null;
      const wC = () => {
        var CC;
        null === (CC = IC) || void 0 === CC || CC(), IC = null
      };
      return {
        onCreate(IC) {
          FC = IC, zC = FC.getClientOption(CC, "dialogue")
        },
        onAfterRender() {
          if (!FC) return;
          const cC = FC.getClientOption(CC, "dialogue");
          if (cC === zC) return;
          if (zC = cC, wC(), !cC || !1 === cC.animateIn) return;
          const {
            plan: gC,
            synth: yC
          } = (0, UC.d)(cC);
          yC && (IC = (0, fC.f)(yC, gC.blips))
        },
        onClose: wC
      }
    }
    var PC = zC(10817),
      WC = zC(65908);
    const VC = [
        [-.3125, -.25],
        [.3125, -.25],
        [.3125, .25],
        [-.3125, .25]
      ],
      aC = [0, 1 / 3, 1, 1 / 3, 1, 0, 0, 0],
      HC = [0, 1, 2, 0, 2, 3];

    function RC(CC, FC, zC) {
      var IC;
      let [wC, cC, gC] = FC;
      if (CC.hasPackModel("Furnace")) return null;
      const yC = ((null !== (IC = CC.getMetaInfo(zC).rot) && void 0 !== IC ? IC : 1) - 1) * Math.PI / 2,
        kC = Math.PI + yC,
        GC = Math.cos(kC),
        vC = Math.sin(kC),
        pC = [];
      for (const [NC, iC] of VC) pC.push(NC * GC, iC, -NC * vC);
      const nC = {
          positions: pC,
          indices: HC,
          uvs: aC
        },
        MC = [wC + .5 + .51 * Math.sin(yC), cC + .375, gC + .5 + .51 * Math.cos(yC)];
      return CC.createGameMesh(nC, {
        kind: "furnaceFire"
      }, MC)
    }

    function OC(CC) {
      return Math.floor(CC / 200) % 3
    }

    function bC(CC, FC, zC) {
      CC.setGameMesh(FC, {
        uvOffset: [0, zC / 3]
      })
    }
    const xC = [.12, .025, .12],
      ZC = PC.e,
      EC = [{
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
          blendMode: cC.e.Standard,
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
          blendMode: cC.e.Add,
          soft: !1
        },
        perSecond: 6
      }];

    function QC(CC, FC) {
      var zC;
      const IC = CC.getMetaInfo(FC);
      return "Furnace" === IC.rootName ? null !== (zC = IC.rot) && void 0 !== zC ? zC : 1 : null
    }
    class DC {
      constructor() {
        this.puffers = null, this.smokes = [], this.renderFrame = 0, this.shownFireFrame = -1, this.centre = [0, 0, 0]
      }
      start(CC, FC) {
        const zC = CC.getBlockId(FC[0], FC[1], FC[2]),
          IC = QC(CC, zC);
        if (null === IC) return;
        const wC = performance.now();
        let cC = this.smokes.find((CC => CC.pos[0] === FC[0] && CC.pos[1] === FC[1] && CC.pos[2] === FC[2] && CC.rot === IC));
        if (cC || (cC = {
            pos: [FC[0], FC[1], FC[2]],
            rot: IC,
            endMs: wC,
            lastBurstMs: -1 / 0,
            pending: new Array(EC.length).fill(0),
            fire: RC(CC, FC, zC)
          }, this.smokes.push(cC), null !== cC.fire && (bC(CC, cC.fire, OC(wC)), this.shownFireFrame = -1)), cC.endMs = wC + ZC, this.smokes.length > 4) {
          const FC = this.smokes.reduce(((CC, FC) => FC.endMs < CC.endMs ? FC : CC));
          uC(CC, FC), this.smokes.splice(this.smokes.indexOf(FC), 1)
        }
        wC - cC.lastBurstMs >= 300 && (cC.lastBurstMs = wC, EC.forEach(((CC, FC) => {
          cC.pending[FC] += CC.style.count
        })))
      }
      onAfterRender(CC, FC) {
        if (0 === this.smokes.length) return;
        this.renderFrame++;
        const zC = performance.now();
        this.smokes = this.smokes.filter((FC => {
          const [IC, wC, cC] = FC.pos, gC = zC < FC.endMs && QC(CC, CC.getBlockId(IC, wC, cC)) === FC.rot;
          return gC || uC(CC, FC), gC
        }));
        const IC = OC(zC);
        if (IC !== this.shownFireFrame) {
          this.shownFireFrame = IC;
          for (const FC of this.smokes) null !== FC.fire && bC(CC, FC.fire, IC)
        }
        if (!CC.particlesEnabled()) {
          for (const CC of this.smokes) CC.pending.fill(0);
          return
        }
        const wC = Math.min(FC, 250) / 1e3;
        for (const cC of this.smokes) {
          const [FC, IC, gC] = cC.pos;
          if (0 !== CC.getBlockId(FC, IC + 1, gC)) {
            cC.pending.fill(0);
            continue
          }
          const yC = (cC.endMs - zC) / ZC,
            kC = this.centre;
          kC[0] = FC + .5, kC[1] = IC + 1.275, kC[2] = gC + .5, EC.forEach(((FC, zC) => {
            cC.pending[zC] += FC.perSecond * yC * wC;
            const IC = Math.floor(cC.pending[zC]);
            IC > 0 && this.emit(CC, zC, kC, IC) && (cC.pending[zC] -= IC)
          }))
        }
      }
      dispose(CC) {
        for (const zC of this.smokes) uC(CC, zC);
        this.smokes = [];
        for (const zC of null !== (FC = this.puffers) && void 0 !== FC ? FC : []) {
          var FC;
          zC.dispose()
        }
        this.puffers = null
      }
      emit(CC, FC, zC, IC) {
        return this.puffers ??= EC.map((CC => {
          let {
            style: FC,
            perSecond: zC
          } = CC;
          const IC = (FC.count / .3 + zC) * FC.life[1];
          return new WC.e(FC, Math.ceil(4 * IC), xC)
        })), this.puffers[FC].emit(CC, zC, this.renderFrame, IC)
      }
    }

    function uC(CC, FC) {
      null !== FC.fire && (CC.disposeGameMesh(FC.fire), FC.fire = null)
    }

    function qC() {
      let CC;
      const FC = new DC;
      return {
        onCreate(FC) {
          CC = FC
        },
        onReceivedMessageFromServer(zC, IC) {
          zC === gC.u && FC.start(CC, IC)
        },
        onAfterRender(zC) {
          FC.onAfterRender(CC, zC)
        },
        onClose() {
          FC.dispose(CC)
        }
      }
    }
    var dC = zC(990),
      hC = zC(54935),
      TC = zC(40106),
      BC = zC(156),
      XC = zC(3822),
      mC = zC(3865);
    const LC = {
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
      lC = ["hat", "head"];
    class eC {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        this.random = CC, this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          moving: !1,
          clip: void 0
        }, this.Ix = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
      }
      step(CC) {
        var FC;
        const {
          feet: zC,
          heading: IC,
          tuning: wC
        } = CC, cC = Math.min(Math.max(CC.dt, 0), .1), {
          pose: gC,
          Ix: yC,
          target: kC
        } = this;
        if (this.started && cC > 0) {
          const CC = Math.hypot(zC[0] - this.lastFeet[0], zC[1] - this.lastFeet[1], zC[2] - this.lastFeet[2]);
          this.speed += (CC / cC - this.speed) * Math.min(cC / .15, 1)
        }
        this.lastFeet[0] = zC[0], this.lastFeet[1] = zC[1], this.lastFeet[2] = zC[2];
        const GC = this.speed > .3;
        this.stillS = GC ? 0 : this.stillS + cC;
        const vC = this.stillS >= .6 && !this.tricking(wC) ? "perched" : "flying";
        "flying" === vC && "perched" === gC.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += cC, this.stepTrick(wC, "flying" === vC && GC && this.sinceTakeOffS >= .4, cC), gC.mode = vC, gC.moving = GC;
        const pC = Math.sin(IC),
          nC = Math.cos(IC);
        "perched" === vC ? (YC(kC, zC, wC.perchOffset, pC, nC), kC[1] += CC.headTopY - zC[1]) : (YC(kC, zC, wC.followOffset, pC, nC), kC[1] += sC(wC, CC.timeS));
        const {
          pos: MC
        } = gC, NC = Math.hypot(kC[0] - MC[0], kC[1] - MC[1], kC[2] - MC[2]);
        if (!this.started || NC > 8 || "perched" === vC && (this.perchLocked || NC < .05)) this.perchLocked = this.started && "perched" === vC, MC[0] = kC[0], MC[1] = kC[1], MC[2] = kC[2], yC[0] = yC[1] = yC[2] = 0;
        else {
          const CC = wC.followStiffness;
          for (let FC = 0; FC < 3; FC++) yC[FC] += (CC * CC * (kC[FC] - MC[FC]) - 2 * CC * yC[FC]) * cC, MC[FC] += yC[FC] * cC
        }
        const iC = IC + wC.yawOffset;
        var tC;
        return this.started ? gC.yaw += ((tC = iC - gC.yaw) - 2 * Math.PI * Math.round(tC / (2 * Math.PI))) * Math.min(8 * cC, 1) : gC.yaw = iC, this.started = !0, gC.seated = "perched" === vC && this.perchLocked, gC.clip = null === (FC = wC.clips) || void 0 === FC ? void 0 : FC[this.gw(vC, wC)], gC
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
      }
      tricking(CC) {
        return void 0 !== CC.trick && this.trickS < CC.trick.lengthS
      }
      stepTrick(CC, FC, zC) {
        var IC;
        this.trickS += zC;
        const {
          trick: wC
        } = CC;
        wC && void 0 !== (null === (IC = CC.clips) || void 0 === IC ? void 0 : IC.trick) && FC && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(wC)), this.untilTrickS -= zC, this.untilTrickS <= 0 && !this.tricking(CC) && (this.trickS = 0, this.untilTrickS = this.trickGap(wC)))
      }
      trickGap(CC) {
        let {
          minGapS: FC,
          maxGapS: zC
        } = CC;
        return FC + (zC - FC) * this.random()
      }
      gw(CC, FC) {
        return "perched" === CC ? this.perchLocked ? "perch" : "land" : this.tricking(FC) ? "trick" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function sC(CC, FC) {
      return CC.bobAmplitude * Math.sin(2 * Math.PI * CC.bobHz * FC)
    }

    function jC(CC, FC) {
      let zC = mC.f;
      for (const IC of lC) {
        const wC = CC[IC];
        if (void 0 === wC) continue;
        const cC = (0, BC.b)(LC[IC], wC);
        void 0 !== cC && cC > zC && !KC((0, BC.b)(XC.d[IC], wC), FC) && (zC = cC)
      }
      return (zC - mC.f) / 64
    }

    function KC(CC, FC) {
      var zC;
      const IC = null !== (zC = null === CC || void 0 === CC ? void 0 : CC.attachments) && void 0 !== zC ? zC : [];
      return IC.length > 0 && IC.every((CC => {
        var zC, IC;
        return null !== (zC = null === (IC = CC.hideOnArmourPartsEquip) || void 0 === IC ? void 0 : IC.some(FC)) && void 0 !== zC && zC
      }))
    }

    function YC(CC, FC, zC, IC, wC) {
      const [cC, gC, yC] = zC;
      CC[0] = FC[0] + cC * wC + yC * IC, CC[1] = FC[1] + gC, CC[2] = FC[2] - cC * IC + yC * wC
    }
    var rC = zC(55314);
    class AC {
      constructor(CC, FC, zC) {
        this.api = CC, this.wearer = FC, this.name = zC, this.model = null, this.madeFrom = null, this.perchedWith = null, this.motion = new eC, this.trail = void 0, this.trailAllowed = !1, this.shown = !1, this.raised = 0, this.rise = 0, this.trail = new FF(CC, {
          local: !1
        })
      }
      update(CC) {
        var FC;
        const zC = (0, TC.j)(this.name);
        if (!zC) return void this.dispose();
        if (!this.madeFrom || this.madeFrom.model === zC.model && this.madeFrom.scale === zC.scale || this.freeModel(), !this.model && (this.model = this.api.createCosmeticModel(zC.model, zC.scale), this.madeFrom = zC, !this.model)) return this.trail.stop(), void this.raiseNametag(0);
        if (this.model.setOpacity(CC.opacity), !CC.petShown) return this.trail.update(this.trailOf(zC, CC.opacity), null, 0), this.setShown(!1), this.raiseNametag(0), void this.motion.reset();
        const IC = this.motion.step({
          dt: CC.dt,
          feet: CC.feet,
          heading: CC.heading,
          headTopY: CC.headTopY + this.rise,
          tuning: zC,
          timeS: CC.timeS
        });
        this.model.setPose(IC.pos, IC.yaw + Math.PI), this.model.setClip(null !== (FC = IC.clip) && void 0 !== FC ? FC : null);
        const wC = IC.seated && CC.onDrawnHead ? zC : null;
        wC !== this.perchedWith && (this.perchedWith = wC, this.setPerch()), this.setShown(!0), this.raiseNametag(zC.nametagRaise + this.rise), this.trail.update(this.trailOf(zC, CC.opacity), "flying" === IC.mode && IC.moving ? IC.pos : null, IC.yaw)
      }
      allowTrail(CC) {
        this.trailAllowed = CC
      }
      wearOver(CC) {
        CC !== this.rise && (this.rise = CC, this.setPerch())
      }
      refreshNametag() {
        0 !== this.raised && this.api.setNametagOffset(this.wearer, this.raised)
      }
      dispose() {
        this.freeModel(), this.trail.stop(), this.raiseNametag(0)
      }
      trailOf(CC, FC) {
        return this.trailAllowed && CC.trail ? CF(CC.trail, FC) : null
      }
      raiseNametag(CC) {
        CC !== this.raised && (this.raised = CC, this.api.setNametagOffset(this.wearer, CC))
      }
      freeModel() {
        var CC;
        null === (CC = this.model) || void 0 === CC || CC.dispose(), this.model = null, this.madeFrom = null, this.perchedWith = null, this.shown = !1, this.motion.reset()
      }
      setPerch() {
        var CC;
        const FC = this.perchedWith;
        var zC;
        if (!FC) return void(null === (zC = this.model) || void 0 === zC || zC.setPerch(null));
        const [IC, wC, cC] = FC.perchOffset;
        null === (CC = this.model) || void 0 === CC || CC.setPerch({
          Fw: this.wearer,
          offset: [IC, wC + this.rise, cC],
          yaw: FC.yawOffset
        })
      }
      setShown(CC) {
        this.model && CC !== this.shown && (this.shown = CC, this.model.setVisible(CC))
      }
    }
    const oC = new WeakMap;

    function CF(CC, FC) {
      if (FC >= 1) return CC;
      let zC = oC.get(CC);
      zC || (zC = new Map, oC.set(CC, zC));
      let IC = zC.get(FC);
      return IC || (IC = {
        particles: (0, rC.f)(CC.particles, FC),
        offset: CC.offset
      }, zC.set(FC, IC)), IC
    }
    class FF {
      constructor(CC, FC) {
        this.api = CC, this.opts = FC, this.particles = null, this.madeFrom = null, this.half = [0, 0, 0], this.emitting = !1, this.centre = [0, 0, 0]
      }
      update(CC, FC, zC) {
        let IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== FC;
        if (CC !== this.madeFrom && this.stop(), !CC) return;
        const wC = IC && null !== FC;
        if (FC) {
          const {
            centre: IC
          } = this;
          if (YC(IC, FC, CC.offset, Math.sin(zC), Math.cos(zC)), this.particles) this.particles.moveTo(IC, this.half);
          else if (wC) {
            const FC = (0, rC.e)(CC);
            this.half = FC.half, this.particles = this.api.createParticles({
              ...FC.opts,
              isLocal: this.opts.local
            }, {
              pos: IC,
              half: FC.half
            }), this.madeFrom = CC, this.emitting = !0
          }
        }
        this.particles && wC !== this.emitting && (this.emitting = wC, this.particles.setEmitRate(wC ? CC.particles.emitRate : 0))
      }
      stop() {
        var CC;
        null === (CC = this.particles) || void 0 === CC || CC.stop(), this.particles = null, this.madeFrom = null
      }
    }
    class zF {
      constructor(CC, FC) {
        this.name = FC, this.particles = void 0, this.particles = new FF(CC, {
          local: !0
        })
      }
      update(CC) {
        const FC = (0, TC.i)(this.name),
          zC = null !== FC && CC.auraShown;
        this.particles.update(FC && CF(FC, CC.opacity), CC.placed ? CC.feet : null, CC.heading, zC)
      }
      stop() {
        this.particles.stop()
      }
    }
    const IF = .25,
      wF = 48,
      cF = 4,
      gF = 24,
      yF = 12,
      kF = 12,
      GF = .6,
      vF = 1 / dC.j.playerEyeToHeightRatio;

    function pF(CC, FC, zC) {
      const IC = CC.filter((CC => CC[FC] <= wF));
      return IC.sort(((CC, zC) => CC[FC] - zC[FC])), new Set(IC.slice(0, zC).map((CC => CC.id)))
    }

    function nF() {
      let CC;
      const FC = new Map;
      let zC = 0,
        IC = 0;
      const wC = [0, 0, 0],
        cC = (0, hC.g)();
      let gC = !1,
        yC = 0;
      const kC = {
        feet: wC,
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

      function GC(zC) {
        const IC = [];
        (0, hC.c)(cC);
        for (const gC of CC.getPlayerIds()) {
          const yC = CC.getPlayerCosmetics(gC);
          if (!yC || !CC.readDrawnPosition(gC, wC)) continue;
          const kC = (0, TC.e)(yC, "pet"),
            GC = (0, TC.e)(yC, "aura"),
            vC = Math.hypot(wC[0] - zC[0], wC[1] - zC[1], wC[2] - zC[2]);
          if (vC <= wF && CC.isAlive(gC) && (CC.isLocalPlayer(gC) || CC.isEntityDrawn(gC)) && (0, hC.o)(cC, yC, null !== GC, null !== kC), null === kC && null === GC) continue;
          const pC = FC.get(gC);
          IC.push({
            id: gC,
            pet: kC,
            aura: GC,
            rise: null === kC ? 0 : jC(yC, (FC => CC.isArmourPartWorn(gC, FC))),
            petDist: null === kC ? 1 / 0 : vC - (null !== pC && void 0 !== pC && pC.pet ? cF : 0),
            auraDist: null === GC ? 1 / 0 : vC - (null !== pC && void 0 !== pC && pC.aura ? cF : 0)
          })
        }
        const yC = pF(IC, "petDist", gF),
          kC = CC.particlesEnabled(),
          GC = kC ? pF(IC, "auraDist", yF) : new Set,
          pC = kC ? pF(IC.filter((CC => {
            var FC;
            return null !== CC.pet && yC.has(CC.id) && void 0 !== (null === (FC = (0, TC.j)(CC.pet)) || void 0 === FC ? void 0 : FC.trail)
          })), "petDist", kF) : new Set,
          nC = new Set;
        for (const {
            id: wC,
            pet: cC,
            aura: gC,
            rise: vC
          }
          of IC) {
          var MC, NC, iC, tC, JC;
          const zC = null !== (MC = FC.get(wC)) && void 0 !== MC ? MC : {
              id: wC,
              pet: null,
              aura: null,
              opacity: 1
            },
            IC = yC.has(wC) ? cC : null,
            kC = GC.has(wC) ? gC : null;
          var fC, UC, SC;
          if ((null === (NC = zC.pet) || void 0 === NC ? void 0 : NC.name) !== IC) null === (fC = zC.pet) || void 0 === fC || fC.dispose(), zC.pet = null === IC ? null : new AC(CC, wC, IC);
          else null === (UC = zC.pet) || void 0 === UC || UC.refreshNametag();
          if (null === (iC = zC.pet) || void 0 === iC || iC.wearOver(vC), null === (tC = zC.pet) || void 0 === tC || tC.allowTrail(pC.has(wC)), (null === (JC = zC.aura) || void 0 === JC ? void 0 : JC.name) !== kC) null === (SC = zC.aura) || void 0 === SC || SC.stop(), zC.aura = null === kC ? null : new zF(CC, kC);
          (zC.pet || zC.aura) && (FC.set(wC, zC), nC.add(wC))
        }
        for (const [CC, wC] of FC) nC.has(CC) || (vC(wC), FC.delete(CC));
        gC = !0
      }

      function vC(CC) {
        var FC, zC;
        null === (FC = CC.pet) || void 0 === FC || FC.dispose(), null === (zC = CC.aura) || void 0 === zC || zC.stop()
      }

      function pC(FC, zC) {
        var IC, cC;
        const {
          id: gC
        } = FC, GC = CC.readDrawnPosition(gC, wC) ? CC.getDrawnHeading(gC) : null, vC = null === GC ? null : CC.getDrawnEyeHeight(gC);
        kC.placed = null !== GC && null !== vC, kC.petShown = !1, kC.auraShown = !1;
        let pC = !1;
        if (null !== GC && null !== vC) {
          const IC = zC.cameraPosition;
          kC.heading = GC, kC.headTopY = wC[1] + vC * vF;
          const cC = CC.isAlive(gC);
          if (pC = cC && CC.isLocalPlayer(gC) && Math.hypot(IC[0] - wC[0], IC[1] - wC[1] - vC, IC[2] - wC[2]) < GF, kC.onDrawnHead = !pC, pC) kC.heading = zC.cameraHeading, kC.petShown = null !== FC.pet && CC.showOwnInFirstPerson(FC.pet.name), kC.auraShown = null !== FC.aura && CC.showOwnInFirstPerson(FC.aura.name);
          else {
            const zC = cC && CC.isEntityDrawn(gC);
            kC.petShown = zC, kC.auraShown = zC, zC && (FC.opacity = CC.getServerOpacity(gC))
          }
        }
        kC.opacity = pC ? 1 : FC.opacity, null === (IC = FC.pet) || void 0 === IC || IC.update(kC), null === (cC = FC.aura) || void 0 === cC || cC.update(kC), yC += (FC.pet && kC.petShown ? 1 : 0) + (FC.aura && kC.auraShown ? 1 : 0)
      }
      return {
        onCreate(FC) {
          CC = FC
        },
        onAfterRender(CC, wC) {
          const vC = CC / 1e3;
          IC += vC, zC -= vC, zC <= 0 && (zC = IF, GC(wC.cameraPosition)), kC.dt = vC, kC.timeS = IC, yC = 0;
          for (const zC of FC.values()) pC(zC, wC);
          gC && (gC = !1, (0, hC.h)(cC, yC))
        },
        onClose() {
          for (const CC of FC.values()) vC(CC);
          FC.clear()
        }
      }
    }
    var MF = zC(13810),
      NF = zC(10683),
      iF = zC(65912),
      tF = zC(10798),
      JF = zC(1684),
      fF = zC(2726),
      UF = zC(29),
      SF = zC(2778),
      PF = zC(1930),
      WF = zC(43097),
      VF = zC(2722),
      aF = zC(1546),
      HF = zC(37),
      RF = zC(53);
    const OF = 10,
      bF = "glassJoinCount",
      xF = "glassCrouchTipSeen",
      ZF = 5e3,
      EF = 2e3,
      QF = 3,
      DF = 3e5;
    let uF = !1,
      qF = null,
      dF = !1,
      hF = 0;

    function TF() {
      return uF || !0 !== RF.k.getItem(xF) || (uF = !0), uF
    }

    function BF() {
      uF = !0, RF.k.setItem(xF, !0)
    }

    function XF(CC) {
      TF() || ("separate" !== CC ? (qF ??= Number(RF.k.getItem(bF)) || 0, qF < OF && (qF++, RF.k.setItem(bF, qF)), qF < OF || dF || !1 === SF.d.values.canCrouch || eF() || (dF = !0, (0, aF.p)(JF.z, {
        maxAgeMs: DF
      }).then((CC => {
        !0 !== CC || TF() || eF() ? dF = !1 : lF()
      })))) : BF())
    }

    function mF() {
      var CC;
      if ((0, PF.n)()) return "";
      const FC = null === (CC = VF.B.crouch) || void 0 === CC ? void 0 : CC.find((CC => !(0, fF.e)(CC) && "ControlLeft" !== CC && "ControlRight" !== CC));
      return (0, VF.n)(null !== FC && void 0 !== FC ? FC : (0, VF.p)("crouch"))
    }

    function LF() {
      if (UF.b.get("isTouchScreen")) return HF.k.sp("showBottomMessage", {
        message: [{
          translationKey: "glassTip:crouchTouch"
        }],
        timeoutLength: ZF,
        type: "Warning",
        raised: !0
      }), (0, WF.d)(ZF), !0;
      const CC = mF();
      return HF.k.sp("showBottomMessage", {
        message: [CC ? {
          translationKey: "glassTip:crouchKey",
          params: {
            key: CC
          }
        } : {
          translationKey: "glassTip:crouch"
        }],
        timeoutLength: ZF,
        type: "Warning"
      }), !1
    }

    function lF() {
      if (LF()) {
        const CC = (0, HF.o)("showBottomMessage", (() => {
            clearTimeout(FC), CC(), (0, WF.d)(0)
          })),
          FC = setTimeout(CC, ZF)
      }
      const CC = (0, HF.o)("showBottomMessage", (() => {
          clearTimeout(FC), CC(), hF++, hF >= QF && BF(), dF = !1
        })),
        FC = setTimeout((() => {
          CC(), eF() || BF(), dF = !1
        }), EF)
    }

    function eF() {
      return UF.b.get("isUiHiddenByCamera") || UF.b.get("isUiHiddenByPostMatch")
    }

    function sF(CC) {
      let FC;
      return {
        onCreate(CC) {
          FC = CC
        },
        onPlayerChangeBlock(zC, IC, wC, cC, gC, yC) {
          if (zC !== CC || !(yC in NF.h)) return;
          const kC = (0, NF.j)(yC);
          if (void 0 === (0, iF.B)(kC) || 0 !== (0, iF.n)(kC)) return;
          const GC = (0, iF.i)(kC),
            vC = (0, iF.j)(kC);
          if (0 === (GC & vC)) return void XF("separate");
          tF.d.some(((CC, zC) => {
            let [gC, yC, pC] = CC;
            const nC = FC.getBlockId(IC + gC, wC + yC, cC + pC);
            return 0 !== (GC & vC & 1 << zC) && (0, iF.F)(kC, nC) && 0 !== ((0, iF.i)(nC) & 1 << (0, tF.m)(zC))
          })) && XF("joined")
        }
      }
    }
    var jF = zC(65916),
      KF = zC(65920),
      YF = zC(43319);
    const rF = "worldBuilderSelection";
    var AF = zC(65934),
      oF = zC(65940);
    const Cz = .06,
      Fz = .02,
      zz = {
        rgb: [1, 1, 1],
        alpha: .8,
        onTop: !0
      },
      Iz = {
        rgb: [1, 1, 1],
        alpha: .06
      },
      wz = (AF.n + Fz) / AF.n,
      cz = (0, AF.c)().map((CC => {
        let [FC, zC, IC, wC, cC, gC] = CC;
        return [FC * wz, zC * wz, IC * wz, wC * wz, cC * wz, gC * wz]
      })),
      gz = [{
        rgb: [1, .45, .35],
        alpha: AF.r
      }, {
        rgb: [.35, .65, 1],
        alpha: AF.r
      }];

    function yz() {
      let CC, FC = [];
      const zC = [null, null];

      function wC(FC, IC) {
        const wC = zC[FC];
        null !== wC ? CC.setGameMesh(wC, IC ? {
          anchor: IC,
          visible: !0
        } : {
          visible: !1
        }) : IC && (zC[FC] = (0, oF.s)(CC, cz, gz[FC], IC))
      }

      function cC(zC) {
        let [cC, gC] = zC;
        for (const IC of FC) CC.disposeGameMesh(IC);
        if (FC = [], cC && gC) {
          const {
            low: zC,
            high: wC
          } = (0, IC.Cb)(cC, gC), yC = [wC[0] + 1, wC[1] + 1, wC[2] + 1], kC = [(zC[0] + yC[0]) / 2, (zC[1] + yC[1]) / 2, (zC[2] + yC[2]) / 2], GC = [yC[0] - zC[0] + 2 * Fz, yC[1] - zC[1] + 2 * Fz, yC[2] - zC[2] + 2 * Fz];
          FC = [(0, oF.o)(CC, [
            [kC, GC]
          ], Iz), (0, oF.o)(CC, (0, oF.u)(zC, yC, Cz), zz)]
        }
        wC(0, cC), wC(1, (0, YF.i)(cC, gC) ? null : gC)
      }
      return {
        onCreate(FC) {
          CC = FC
        },
        onReceivedMessageFromServer(CC, FC) {
          CC === rF && cC(FC)
        }
      }
    }

    function kz(CC, FC, zC, IC) {
      return {
        cosmeticCompanions: nF(),
        dialogue: SC(IC.localPlayerId),
        fishing: JC(IC.localPlayerId),
        furnaceSmoke: qC(),
        glassCrouchTip: sF(IC.localPlayerId),
        ironChest: wC(),
        lavaParticles: (0, KF.d)(IC.localPlayerId),
        localBlockBroken: (0, MF.e)(),
        magnetLoot: (0, jF.d)(),
        worldBuilderSelection: yz()
      }
    }

    function Gz(CC, FC) {
      for (const wC of [CC, ...null !== FC && void 0 !== FC ? FC : []]) try {
        var zC;
        null === wC || void 0 === wC || null === (zC = wC.onClose) || void 0 === zC || zC.call(wC)
      } catch (IC) {
        console.error("Error in client onClose callback", IC)
      }
    }
  },
  65940: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => kC,
      f: () => gC,
      h: () => yC,
      l: () => GC,
      o: () => pC,
      s: () => nC,
      u: () => vC
    });
    const IC = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      wC = [0, 1, 2, 0, 2, 3],
      cC = [4, 5];

    function gC(CC, FC, zC, IC, wC) {
      for (let gC = 0; gC < 6; gC++) cC.includes(gC) === wC && MC(CC, FC, zC, IC, gC)
    }

    function yC(CC, FC, zC, IC) {
      for (let wC = 0; wC < 6; wC++) MC(CC, FC, zC, IC, wC)
    }

    function kC(CC, FC, zC, IC, wC) {
      for (let cC = 0; cC < 3; cC++) {
        const [gC, kC] = [(cC + 1) % 3, (cC + 2) % 3];
        for (const GC of [-1, 1])
          for (const vC of [-1, 1]) {
            const pC = [zC[0], zC[1], zC[2]];
            pC[gC] += GC * IC[gC] / 2, pC[kC] += vC * IC[kC] / 2;
            const nC = [wC, wC, wC];
            nC[cC] = IC[cC] + wC, yC(CC, FC, pC, nC)
          }
      }
    }

    function GC(CC, FC, zC, cC, gC) {
      for (let yC = 0; yC < 6; yC++)
        for (const kC of [0, 1]) {
          const [GC, vC, pC] = [kC + 2, kC + 1, (kC + 3) % 4], nC = CC.length / 3;
          for (const [FC, wC] of [
              [kC, vC],
              [GC, vC],
              [GC, pC],
              [kC, pC]
            ])
            for (let kC = 0; kC < 3; kC++) {
              const GC = IC[3 * (4 * yC + FC) + kC],
                vC = IC[3 * (4 * yC + wC) + kC];
              CC.push((GC + (vC - GC) * gC) * cC / 2 + zC[kC])
            }
          for (const CC of wC) FC.push(nC + CC)
        }
    }

    function vC(CC, FC, zC) {
      const IC = [FC[0] - CC[0], FC[1] - CC[1], FC[2] - CC[2]],
        wC = [(CC[0] + FC[0]) / 2, (CC[1] + FC[1]) / 2, (CC[2] + FC[2]) / 2],
        cC = [];
      for (let gC = 0; gC < 3; gC++) {
        const yC = (gC + 1) % 3,
          kC = (gC + 2) % 3;
        for (const GC of [CC[yC], FC[yC]])
          for (const vC of [CC[kC], FC[kC]]) {
            const CC = [0, 0, 0],
              FC = [zC, zC, zC];
            CC[gC] = wC[gC], FC[gC] = IC[gC] + zC, CC[yC] = GC, CC[kC] = vC, cC.push([CC, FC])
          }
      }
      return cC
    }

    function pC(CC, FC, zC) {
      const IC = FC[0][0],
        wC = [],
        cC = [];
      for (const [gC, kC] of FC) yC(wC, cC, [gC[0] - IC[0], gC[1] - IC[1], gC[2] - IC[2]], kC);
      return CC.createGameMesh({
        positions: wC,
        indices: cC
      }, zC, IC)
    }

    function nC(CC, FC, zC, IC) {
      const wC = [],
        cC = [];
      for (const [gC, kC, GC, vC, pC, nC] of FC) yC(wC, cC, [vC + .5, pC + .5, nC + .5], [gC, kC, GC]);
      return CC.createGameMesh({
        positions: wC,
        indices: cC
      }, zC, IC)
    }

    function MC(CC, FC, zC, cC, gC) {
      let [yC, kC, GC] = zC, [vC, pC, nC] = cC;
      const MC = CC.length / 3;
      for (let wC = 4 * gC; wC < 4 * gC + 4; wC++) CC.push(IC[3 * wC] * vC / 2 + yC, IC[3 * wC + 1] * pC / 2 + kC, IC[3 * wC + 2] * nC / 2 + GC);
      for (const IC of wC) FC.push(MC + IC)
    }
  },
  13810: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => cC,
      f: () => wC
    });
    var IC = zC(37);
    const wC = "localBlockBroken";

    function cC() {
      return {
        onPlayerChangeBlock(CC, FC, zC, cC, gC, yC) {
          "Air" === yC && IC.k.sp(wC)
        }
      }
    }
  },
  43319: (CC, FC, zC) => {
    function IC(CC, FC) {
      return null === CC || null === FC ? CC === FC : CC[0] === FC[0] && CC[1] === FC[1] && CC[2] === FC[2]
    }

    function wC(CC) {
      return [CC[0] + .5, CC[1] + .5, CC[2] + .5]
    }
    zC.d(FC, {
      e: () => wC,
      i: () => IC
    })
  },
  65912: (CC, FC, zC) => {
    zC.d(FC, {
      B: () => vC,
      D: () => SC,
      F: () => PC,
      e: () => NC,
      i: () => pC,
      j: () => MC,
      n: () => iC,
      r: () => JC,
      u: () => tC,
      y: () => fC,
      z: () => UC
    });
    var IC = zC(10683),
      wC = zC(10798),
      cC = zC(10805),
      gC = zC(10809);
    let yC;

    function kC(CC, FC, zC) {
      return 64 * (CC - 1 + Number(CC === cC.m && void 0 !== zC && (0, cC.V)(FC, zC))) + FC
    }

    function GC() {
      if (yC) return yC;
      let CC = 0;
      for (const wC of Object.keys(IC.h)) CC = Math.max(CC, IC.h[wC].id);
      const FC = {
          rootOf: new Uint16Array(CC + 1),
          maskOf: new Int8Array(CC + 1).fill(-1),
          variants: new Map,
          joinableOf: new Uint8Array(CC + 1),
          fixedOf: new Uint8Array(CC + 1),
          paneAxisOf: new Uint8Array(CC + 1),
          paneRootOf: new Uint16Array(CC + 1),
          paneArmsOf: new Uint8Array(CC + 1),
          paneSheetOf: new Uint8Array(CC + 1),
          paneVariants: new Map,
          lookOf: new Uint16Array(CC + 1)
        },
        zC = (CC, zC, wC, gC, yC, GC, vC) => {
          const pC = (0, IC.j)(yC);
          FC.paneAxisOf[pC] = wC, FC.paneRootOf[pC] = CC, wC === cC.m && (FC.paneArmsOf[pC] = gC & cC.d), FC.paneSheetOf[pC] = null !== vC && void 0 !== vC ? vC : 0, FC.lookOf[pC] = zC, GC && (FC.rootOf[pC] = CC, FC.maskOf[pC] = gC, FC.joinableOf[pC] = wC === cC.m ? 0 : (0, cC.H)(wC));
          let nC = FC.paneVariants.get(CC);
          nC || (nC = [], FC.paneVariants.set(CC, nC)), nC[kC(wC, gC, vC)] = pC
        },
        GC = (CC, FC, IC, wC, gC) => {
          const yC = (0, cC.I)(IC);
          for (const kC of (0, cC.X)(IC) ? [yC, (0, cC.cb)(yC)] : [(0, cC.F)(IC)]) zC(CC, FC, cC.m, IC, (0, cC.U)(wC, cC.m, IC, kC), gC, kC)
        };
      for (const gC of Object.keys(IC.h)) {
        const CC = IC.h[gC];
        if (Number.isNaN(Number(gC)) && "" === CC.meta.metaStr)
          if ((0, wC.t)(gC, IC.h)) {
            const yC = [];
            for (let zC = 0; zC <= wC.b; zC++) {
              const cC = (0, IC.j)((0, wC.p)(gC, zC));
              yC.push(cC), FC.rootOf[cC] = CC.id, FC.maskOf[cC] = zC, FC.joinableOf[cC] = wC.b, cC !== CC.id && 0 !== zC && (FC.lookOf[cC] = CC.id)
            }
            FC.variants.set(CC.id, yC);
            const kC = (0, IC.j)((0, cC.P)(gC), !0);
            if (null !== kC) {
              for (const FC of [cC.h, cC.e])
                for (const IC of (0, cC.M)(FC)) zC(kC, CC.id, FC, IC, (0, cC.U)((0, cC.P)(gC), FC, IC), !0, FC);
              for (const FC of cC.i)
                for (const zC of cC.s) GC(kC, CC.id, FC | zC, (0, cC.P)(gC), !0)
            }
          } else if ((0, cC._)(gC)) {
          const FC = (0, cC.P)(gC),
            wC = (0, IC.j)(FC, !0);
          if (null !== wC) {
            for (const IC of [cC.h, cC.e]) zC(wC, CC.id, IC, 0, (0, cC.gb)(FC, IC), !1, IC);
            for (const zC of cC.i) GC(wC, CC.id, zC, FC, !1)
          }
        }
      }
      for (const cC of Object.keys(IC.h)) {
        var vC;
        const CC = IC.h[cC];
        if (!Number.isNaN(Number(cC)) || !0 !== CC.connectedTexture || !((0, gC.A)(cC) in IC.h)) continue;
        const zC = (0, gC.v)(null !== (vC = CC.texturePerSide) && void 0 !== vC ? vC : []),
          yC = [];
        for (let kC = 0; kC < 16; kC++) {
          const GC = (0, gC.w)(zC, kC),
            vC = (0, IC.j)((0, gC.B)(cC, GC, zC));
          yC[GC] = vC, FC.rootOf[vC] = CC.id, FC.maskOf[vC] = GC, FC.joinableOf[vC] = wC.b & ~zC, FC.fixedOf[vC] = zC
        }
        FC.variants.set(CC.id, yC)
      }
      return yC = FC, FC
    }

    function vC(CC) {
      return GC().rootOf[CC] || void 0
    }

    function pC(CC) {
      var FC;
      return null !== (FC = GC().maskOf[CC]) && void 0 !== FC ? FC : -1
    }

    function nC(CC, FC) {
      var zC;
      const IC = null === (zC = GC().variants.get(CC)) || void 0 === zC ? void 0 : zC[FC];
      if (void 0 === IC) throw new Error(`No connected glass variant of ${CC} with joins ${FC}`);
      return IC
    }

    function MC(CC) {
      var FC;
      return null !== (FC = GC().joinableOf[CC]) && void 0 !== FC ? FC : 0
    }

    function NC(CC) {
      var FC;
      return null !== (FC = GC().fixedOf[CC]) && void 0 !== FC ? FC : 0
    }

    function iC(CC) {
      var FC;
      return null !== (FC = GC().paneAxisOf[CC]) && void 0 !== FC ? FC : 0
    }

    function tC(CC) {
      return GC().paneRootOf[CC] || void 0
    }

    function JC(CC) {
      var FC;
      return null !== (FC = GC().paneArmsOf[CC]) && void 0 !== FC ? FC : 0
    }

    function fC(CC) {
      return GC().paneSheetOf[CC] || void 0
    }

    function UC(CC, FC, zC, IC) {
      var wC;
      if (FC === cC.m && (0, cC.X)(zC) && void 0 === IC) throw new Error(`The L of ${CC} with joins ${zC} needs its sheet`);
      const gC = 0 === (zC & ~(FC === cC.m ? 63 : (0, cC.H)(FC))) ? null === (wC = GC().paneVariants.get(CC)) || void 0 === wC ? void 0 : wC[kC(FC, zC, IC)] : void 0;
      if (void 0 === gC) throw new Error(`No glass pane variant of ${CC} across ${FC} with joins ${zC}`);
      return gC
    }

    function SC(CC, FC) {
      const zC = vC(CC),
        IC = iC(CC);
      if (void 0 === zC) throw new Error(`${CC} is no connected glass`);
      return 0 === IC ? nC(zC, FC) : UC(zC, IC, FC, fC(CC))
    }

    function PC(CC, FC) {
      const zC = vC(CC),
        IC = iC(CC);
      return void 0 !== zC && IC !== cC.m && vC(FC) === zC && iC(FC) === IC
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);