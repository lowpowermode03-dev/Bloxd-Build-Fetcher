export const id = 36;
export const ids = [36];
export const modules = {
  43157: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Bm,
      i: () => Pm
    });
    var dm = Um(50),
      xm = Um(17),
      Am = Um(1934);
    const Dm = "crouchKeyHint";

    function Bm(mm) {
      xm.l.Oh(Dm, mm)
    }

    function Pm() {
      const [mm, Hm] = (0, dm.useState)(!1), Um = (0, dm.useRef)(null);
      return (0, Am.e)("crouchKeyHint", (mm => {
        null !== Um.current && clearTimeout(Um.current), Hm(mm > 0), Um.current = mm > 0 ? setTimeout((() => {
          Hm(!1)
        }), mm) : null
      })), (0, dm.useEffect)((() => () => {
        null !== Um.current && clearTimeout(Um.current)
      }), []), mm
    }
  },
  66060: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Lm,
      e: () => dm,
      f: () => Bm,
      g: () => xm,
      k: () => Dm
    });
    const dm = 1.001,
      xm = .501,
      Am = .025,
      Dm = .75;
    const Bm = .08,
      Pm = 4;

    function Lm() {
      const mm = xm,
        Hm = Am,
        Um = mm - Hm / 2,
        dm = (2 * mm - 2 * Hm) / (2 * Pm - 1),
        Dm = [];
      for (const xm of [-Um, Um])
        for (const Am of [-Um, Um])
          for (let Um = 0; Um < Pm; Um++) {
            const Bm = -mm + Hm + dm * (2 * Um + .5);
            Dm.push([dm, Hm, Hm, Bm, xm, Am]), Dm.push([Hm, dm, Hm, xm, Bm, Am]), Dm.push([Hm, Hm, dm, xm, Am, Bm])
          }
      for (const xm of [-Um, Um])
        for (const mm of [-Um, Um])
          for (const dm of [-Um, Um]) Dm.push([Hm, Hm, Hm, xm, mm, dm]);
      return Dm
    }
  },
  55350: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Am,
      f: () => Dm
    });
    var dm = Um(4714);

    function xm(mm) {
      return void 0 === mm ? void 0 : [mm[0], mm[1], mm[2]]
    }

    function Am(mm) {
      const Hm = mm.particles;
      return {
        opts: {
          texture: Hm.texture,
          capacity: Hm.capacity,
          minLifeTime: Hm.minLifeTime,
          maxLifeTime: Hm.maxLifeTime,
          minSize: Hm.minSize,
          maxSize: Hm.maxSize,
          minEmitPower: Hm.minEmitPower,
          maxEmitPower: Hm.maxEmitPower,
          emitRate: Hm.emitRate,
          gravity: xm(Hm.gravity),
          dir1: xm(Hm.dir1),
          dir2: xm(Hm.dir2),
          colorGradients: Hm.colorGradients,
          blendMode: Hm.blendMode
        },
        half: [Hm.width / 2, Hm.height / 2, Hm.depth / 2]
      }
    }

    function Dm(mm, Hm) {
      const Um = Um => {
        switch (mm.blendMode) {
          case dm.d.OneOne:
            return [Um[0] * Hm, Um[1] * Hm, Um[2] * Hm, Um[3]];
          case dm.d.Multiply:
            return [255 - (255 - Um[0]) * Hm, 255 - (255 - Um[1]) * Hm, 255 - (255 - Um[2]) * Hm, Um[3]];
          default:
            return [Um[0], Um[1], Um[2], Um[3] * Hm]
        }
      };
      return {
        ...mm,
        colorGradients: mm.colorGradients.map((mm => ({
          ...mm,
          minColor: Um(mm.minColor),
          ...mm.maxColor && {
            maxColor: Um(mm.maxColor)
          }
        })))
      }
    }
  },
  8647: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Fm,
      c: () => hm
    });
    var dm = Um(8652),
      xm = Um(14);
    const Am = .25,
      Dm = .85,
      Bm = .02,
      Pm = .01;

    function Lm(mm, Hm, Um, dm, xm, Am, Bm) {
      const {
        waveform: Pm,
        pitchHz: Lm,
        attackMs: Fm,
        releaseMs: hm,
        lowpassHz: bm
      } = Um, am = xm + dm.durationMs / 1e3, km = Lm * 2 ** (dm.semitones / 12), Rm = mm.createOscillator();
      Rm.type = Pm, Rm.frequency.setValueAtTime(km, xm), Rm.frequency.exponentialRampToValueAtTime(km * 2 ** (dm.glideSemitones / 12), am);
      const lm = xm + Math.min(Fm, dm.durationMs) / 1e3,
        Im = mm.createGain();
      Im.gain.setValueAtTime(0, xm), Im.gain.linearRampToValueAtTime(Am, lm), Im.gain.linearRampToValueAtTime(Am * Dm, Math.max(lm, am - hm / 1e3)), Im.gain.linearRampToValueAtTime(0, am);
      const Nm = [Rm];
      if (null !== bm) {
        const Hm = mm.createBiquadFilter();
        Hm.type = "lowpass", Hm.frequency.value = bm, Nm.push(Hm)
      }
      Nm.push(Im, Hm);
      for (let Dm = 1; Dm < Nm.length; Dm++) Nm[Dm - 1].connect(Nm[Dm]);
      return Rm.onended = () => {
        for (const mm of Nm.slice(0, -1)) mm.disconnect();
        Bm()
      }, Rm.start(xm), Rm.stop(am), Rm
    }

    function Fm(mm, Hm, Um, dm, xm, Dm) {
      if (0 === dm.length) return Dm(), () => {};
      const Fm = Am * Um.volume * xm,
        hm = mm.createGain();
      hm.connect(Hm);
      const bm = mm.currentTime + Bm,
        am = new Set;
      for (const Am of dm) {
        const Hm = Lm(mm, hm, Um, Am, bm + Am.atMs / 1e3, Fm * Am.level, (() => {
          am.delete(Hm), 0 === am.size && (hm.disconnect(), Dm())
        }));
        am.add(Hm)
      }
      return () => {
        const Hm = mm.currentTime;
        hm.gain.setTargetAtTime(0, Hm, Pm);
        for (const mm of am) try {
          mm.stop(Hm + 5 * Pm)
        } catch {}
      }
    }

    function hm(mm, Hm) {
      var Um;
      const Am = dm.Howler.ctx,
        Dm = dm.Howler.masterGain;
      if (!Am || !Dm || !xm.d.get("soundOnFromAd")) return () => {};
      const Bm = dm.Howler;
      return null === (Um = Bm._autoResume) || void 0 === Um || Um.call(Bm), Fm(Am, Dm, mm, Hm, xm.d.get("soundVolume"), (() => {
        var mm;
        null === (mm = Bm._autoSuspend) || void 0 === mm || mm.call(Bm)
      }))
    }
  },
  66037: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      closeClientGame: () => NU,
      createDefaultClientPlugins: () => IU
    });
    var dm = Um(151);

    function xm() {
      let mm;
      return {
        onCreate(Hm) {
          mm = Hm
        },
        altVetoBlocks: ["Iron Chest"],
        onPlayerAttemptAltAction(Hm, Um, xm, Am, Dm, Bm) {
          var Pm, Lm;
          if ("Iron Chest" !== mm.getMetaInfo(Dm).rootName) return;
          if (!mm.hasEffect(Hm, "Thief")) return;
          const Fm = mm.getBlockData(Um, xm, Am);
          return mm.getPlayerDbId(Hm) !== (null === Fm || void 0 === Fm || null === (Pm = Fm.persisted) || void 0 === Pm || null === (Lm = Pm.shared) || void 0 === Lm ? void 0 : Lm.ownerDbId) ? (mm.sendMessage(Hm, [{
            str: {
              translationKey: "ironChest:thievesCannotOpen"
            },
            style: {
              color: dm.q.redUiText
            }
          }]), "preventAction") : void 0
        }
      }
    }
    var Am = Um(4714),
      Dm = Um(793);
    const Bm = 8.4,
      Pm = 1e-4,
      Lm = .15,
      Fm = .04,
      hm = [.12, .04, .12],
      bm = 26,
      am = {
        texture: "fishingFishSilhouette",
        mipmaps: !1,
        capacity: 1,
        minLifeTime: Pm,
        maxLifeTime: Pm,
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
        blendMode: Am.d.Standard
      },
      km = {
        texture: "bubble",
        mipmaps: !1,
        capacity: 96,
        minLifeTime: .3,
        maxLifeTime: .65,
        minSize: .08,
        maxSize: .19,
        minEmitPower: .2,
        maxEmitPower: .55,
        emitRate: bm,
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
        blendMode: Am.d.Standard
      },
      Rm = [0, 0, 0],
      lm = [0, 0, 0];

    function Im(mm) {
      const Hm = new Map;
      let Um = null;

      function dm(mm) {
        var Hm, Um;
        null === (Hm = mm.bubbles) || void 0 === Hm || Hm.stop(), null === (Um = mm.fish) || void 0 === Um || Um.stop()
      }

      function xm(Um) {
        if (!Um.readDrawnPosition(mm, lm)) {
          for (const mm of Hm.values()) {
            var dm;
            null === (dm = mm.bubbles) || void 0 === dm || dm.setEmitRate(0)
          }
          return
        }
        const xm = performance.now();
        for (const [mm, Dm] of Hm) {
          var Am;
          if (null === (Am = Dm.bubbles) || void 0 === Am || Am.setEmitRate(0), !Um.readDrawnPosition(mm, Rm)) continue;
          if (!((Rm[0] - lm[0]) ** 2 + (Rm[1] - lm[1]) ** 2 + (Rm[2] - lm[2]) ** 2 < 900)) continue;
          const Hm = Math.max(0, Dm.biteAt - xm),
            dm = Dm.approachDurationMs > 0 ? Math.min(1, 1 - Hm / Dm.approachDurationMs) : 1,
            Pm = (Dm.approachDurationMs - Hm) / 1e3,
            Im = Dm.phase + .25 * Math.sin(1.7 * Pm + Dm.phase),
            Nm = Math.min(Dm.approachDurationMs / 3e3 * 2.8, Bm) * (1 - dm) * (1 + .15 * Math.sin(2.1 * Pm + Dm.phase)),
            sm = Math.min(1, 4 * (1 - dm)),
            pm = (.45 * Math.sin(4.1 * Pm + Dm.phase) + .18 * Math.sin(9.7 * Pm + 2 * Dm.phase)) * sm,
            Mm = Rm[0] + Math.cos(Im) * Nm - Math.sin(Im) * pm,
            Km = Math.ceil(Dm.surfaceY),
            Qm = Rm[2] + Math.sin(Im) * Nm + Math.cos(Im) * pm,
            {
              fishAt: qm,
              bubblesAt: cm
            } = Dm;
          qm[0] = cm[0] = Mm, qm[1] = Km + Lm, cm[1] = Km + Fm, qm[2] = cm[2] = Qm, Dm.fish ??= Um.createParticles(am, {
            pos: qm
          }), Dm.fish.moveTo(qm), Dm.fish.emit(1), Dm.bubbles ??= Um.createParticles(km, {
            pos: cm,
            half: hm
          }), Dm.bubbles.moveTo(cm), Dm.bubbles.setEmitRate(bm + 32 * (.5 + .5 * Math.sin(9 * Pm + Dm.phase)) ** 4 + 13 * dm)
        }
      }
      return {
        onCreate(mm) {
          Um = mm
        },
        onAfterRender() {
          Um && xm(Um)
        },
        onClose() {
          for (const mm of Hm.values()) dm(mm);
          Hm.clear(), Um = null
        },
        onReceivedMessageFromServer(mm, Um) {
          if (mm !== Dm.w) return;
          const {
            hookId: xm,
            waiting: Am
          } = Um;
          if (Am) Hm.has(xm) || Hm.set(xm, {
            bubbles: null,
            fish: null,
            fishAt: [0, 0, 0],
            bubblesAt: [0, 0, 0],
            biteAt: performance.now() + Am.remainingMs,
            approachDurationMs: Am.durationMs,
            surfaceY: Am.surfaceY,
            phase: Math.random() * Math.PI * 2
          });
          else {
            const mm = Hm.get(xm);
            mm && dm(mm), Hm.delete(xm)
          }
        }
      }
    }
    var Nm = Um(8647),
      sm = Um(8635);

    function pm(mm) {
      let Hm, Um = null,
        dm = null;
      const xm = () => {
        var mm;
        null === (mm = dm) || void 0 === mm || mm(), dm = null
      };
      return {
        onCreate(dm) {
          Hm = dm, Um = Hm.getClientOption(mm, "dialogue")
        },
        onAfterRender() {
          if (!Hm) return;
          const Am = Hm.getClientOption(mm, "dialogue");
          if (Am === Um) return;
          if (Um = Am, xm(), !Am || !1 === Am.animateIn) return;
          const {
            plan: Dm,
            synth: Bm
          } = (0, sm.g)(Am);
          Bm && (dm = (0, Nm.c)(Bm, Dm.blips))
        },
        onClose: xm
      }
    }
    var Mm = Um(10587),
      Km = Um(66039);
    const Qm = [
        [-.3125, -.25],
        [.3125, -.25],
        [.3125, .25],
        [-.3125, .25]
      ],
      qm = [0, 1 / 3, 1, 1 / 3, 1, 0, 0, 0],
      cm = [0, 1, 2, 0, 2, 3];

    function Xm(mm, Hm, Um) {
      var dm;
      let [xm, Am, Dm] = Hm;
      if (mm.hasPackModel("Furnace")) return null;
      const Bm = ((null !== (dm = mm.getMetaInfo(Um).rot) && void 0 !== dm ? dm : 1) - 1) * Math.PI / 2,
        Pm = Math.PI + Bm,
        Lm = Math.cos(Pm),
        Fm = Math.sin(Pm),
        hm = [];
      for (const [km, Rm] of Qm) hm.push(km * Lm, Rm, -km * Fm);
      const bm = {
          positions: hm,
          indices: cm,
          uvs: qm
        },
        am = [xm + .5 + .51 * Math.sin(Bm), Am + .375, Dm + .5 + .51 * Math.cos(Bm)];
      return mm.createGameMesh(bm, {
        kind: "furnaceFire"
      }, am)
    }

    function tm(mm) {
      return Math.floor(mm / 200) % 3
    }

    function jm(mm, Hm, Um) {
      mm.setGameMesh(Hm, {
        uvOffset: [0, Um / 3]
      })
    }
    const Zm = [.12, .025, .12],
      Cm = Mm.e,
      nm = [{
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
          blendMode: Am.d.Standard,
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
          blendMode: Am.d.Add,
          soft: !1
        },
        perSecond: 6
      }];

    function om(mm, Hm) {
      var Um;
      const dm = mm.getMetaInfo(Hm);
      return "Furnace" === dm.rootName ? null !== (Um = dm.rot) && void 0 !== Um ? Um : 1 : null
    }
    class zm {
      constructor() {
        this.puffers = null, this.smokes = [], this.renderFrame = 0, this.shownFireFrame = -1, this.centre = [0, 0, 0]
      }
      start(mm, Hm) {
        const Um = mm.getBlockId(Hm[0], Hm[1], Hm[2]),
          dm = om(mm, Um);
        if (null === dm) return;
        const xm = performance.now();
        let Am = this.smokes.find((mm => mm.pos[0] === Hm[0] && mm.pos[1] === Hm[1] && mm.pos[2] === Hm[2] && mm.rot === dm));
        if (Am || (Am = {
            pos: [Hm[0], Hm[1], Hm[2]],
            rot: dm,
            endMs: xm,
            lastBurstMs: -1 / 0,
            pending: new Array(nm.length).fill(0),
            fire: Xm(mm, Hm, Um)
          }, this.smokes.push(Am), null !== Am.fire && (jm(mm, Am.fire, tm(xm)), this.shownFireFrame = -1)), Am.endMs = xm + Cm, this.smokes.length > 4) {
          const Hm = this.smokes.reduce(((mm, Hm) => Hm.endMs < mm.endMs ? Hm : mm));
          Jm(mm, Hm), this.smokes.splice(this.smokes.indexOf(Hm), 1)
        }
        xm - Am.lastBurstMs >= 300 && (Am.lastBurstMs = xm, nm.forEach(((mm, Hm) => {
          Am.pending[Hm] += mm.style.count
        })))
      }
      onAfterRender(mm, Hm) {
        if (0 === this.smokes.length) return;
        this.renderFrame++;
        const Um = performance.now();
        this.smokes = this.smokes.filter((Hm => {
          const [dm, xm, Am] = Hm.pos, Dm = Um < Hm.endMs && om(mm, mm.getBlockId(dm, xm, Am)) === Hm.rot;
          return Dm || Jm(mm, Hm), Dm
        }));
        const dm = tm(Um);
        if (dm !== this.shownFireFrame) {
          this.shownFireFrame = dm;
          for (const Hm of this.smokes) null !== Hm.fire && jm(mm, Hm.fire, dm)
        }
        if (!mm.particlesEnabled()) {
          for (const mm of this.smokes) mm.pending.fill(0);
          return
        }
        const xm = Math.min(Hm, 250) / 1e3;
        for (const Am of this.smokes) {
          const [Hm, dm, Dm] = Am.pos;
          if (0 !== mm.getBlockId(Hm, dm + 1, Dm)) {
            Am.pending.fill(0);
            continue
          }
          const Bm = (Am.endMs - Um) / Cm,
            Pm = this.centre;
          Pm[0] = Hm + .5, Pm[1] = dm + 1.275, Pm[2] = Dm + .5, nm.forEach(((Hm, Um) => {
            Am.pending[Um] += Hm.perSecond * Bm * xm;
            const dm = Math.floor(Am.pending[Um]);
            dm > 0 && this.emit(mm, Um, Pm, dm) && (Am.pending[Um] -= dm)
          }))
        }
      }
      dispose(mm) {
        for (const Um of this.smokes) Jm(mm, Um);
        this.smokes = [];
        for (const Um of null !== (Hm = this.puffers) && void 0 !== Hm ? Hm : []) {
          var Hm;
          Um.dispose()
        }
        this.puffers = null
      }
      emit(mm, Hm, Um, dm) {
        return this.puffers ??= nm.map((mm => {
          let {
            style: Hm,
            perSecond: Um
          } = mm;
          const dm = (Hm.count / .3 + Um) * Hm.life[1];
          return new Km.h(Hm, Math.ceil(4 * dm), Zm)
        })), this.puffers[Hm].emit(mm, Um, this.renderFrame, dm)
      }
    }

    function Jm(mm, Hm) {
      null !== Hm.fire && (mm.disposeGameMesh(Hm.fire), Hm.fire = null)
    }

    function um() {
      let mm;
      const Hm = new zm;
      return {
        onCreate(Hm) {
          mm = Hm
        },
        onReceivedMessageFromServer(Um, dm) {
          Um === Dm.y && Hm.start(mm, dm)
        },
        onAfterRender(Um) {
          Hm.onAfterRender(mm, Um)
        },
        onClose() {
          Hm.dispose(mm)
        }
      }
    }
    var Tm = Um(911),
      em = Um(54927),
      Sm = Um(40100),
      rm = Um(135),
      gm = Um(3741),
      ym = Um(3799);
    const Em = {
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
      Vm = ["hat", "head"];
    class Wm {
      constructor() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        this.random = mm, this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          moving: !1,
          clip: void 0
        }, this.wZ = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
      }
      step(mm) {
        var Hm;
        const {
          feet: Um,
          heading: dm,
          tuning: xm
        } = mm, Am = Math.min(Math.max(mm.dt, 0), .1), {
          pose: Dm,
          wZ: Bm,
          target: Pm
        } = this;
        if (this.started && Am > 0) {
          const mm = Math.hypot(Um[0] - this.lastFeet[0], Um[1] - this.lastFeet[1], Um[2] - this.lastFeet[2]);
          this.speed += (mm / Am - this.speed) * Math.min(Am / .15, 1)
        }
        this.lastFeet[0] = Um[0], this.lastFeet[1] = Um[1], this.lastFeet[2] = Um[2];
        const Lm = this.speed > .3;
        this.stillS = Lm ? 0 : this.stillS + Am;
        const Fm = this.stillS >= .6 && !this.tricking(xm) ? "perched" : "flying";
        "flying" === Fm && "perched" === Dm.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += Am, this.stepTrick(xm, "flying" === Fm && Lm && this.sinceTakeOffS >= .4, Am), Dm.mode = Fm, Dm.moving = Lm;
        const hm = Math.sin(dm),
          bm = Math.cos(dm);
        "perched" === Fm ? (Gm(Pm, Um, xm.perchOffset, hm, bm), Pm[1] += mm.headTopY - Um[1]) : (Gm(Pm, Um, xm.followOffset, hm, bm), Pm[1] += function(mm, Hm) {
          return mm.bobAmplitude * Math.sin(2 * Math.PI * mm.bobHz * Hm)
        }(xm, mm.timeS));
        const {
          pos: am
        } = Dm, km = Math.hypot(Pm[0] - am[0], Pm[1] - am[1], Pm[2] - am[2]);
        if (!this.started || km > 8 || "perched" === Fm && (this.perchLocked || km < .05)) this.perchLocked = this.started && "perched" === Fm, am[0] = Pm[0], am[1] = Pm[1], am[2] = Pm[2], Bm[0] = Bm[1] = Bm[2] = 0;
        else {
          const mm = xm.followStiffness;
          for (let Hm = 0; Hm < 3; Hm++) Bm[Hm] += (mm * mm * (Pm[Hm] - am[Hm]) - 2 * mm * Bm[Hm]) * Am, am[Hm] += Bm[Hm] * Am
        }
        const Rm = dm + xm.yawOffset;
        var lm;
        return this.started ? Dm.yaw += ((lm = Rm - Dm.yaw) - 2 * Math.PI * Math.round(lm / (2 * Math.PI))) * Math.min(8 * Am, 1) : Dm.yaw = Rm, this.started = !0, Dm.seated = "perched" === Fm && this.perchLocked, Dm.clip = null === (Hm = xm.clips) || void 0 === Hm ? void 0 : Hm[this.Xd(Fm, xm)], Dm
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
      }
      tricking(mm) {
        return void 0 !== mm.trick && this.trickS < mm.trick.lengthS
      }
      stepTrick(mm, Hm, Um) {
        var dm;
        this.trickS += Um;
        const {
          trick: xm
        } = mm;
        xm && void 0 !== (null === (dm = mm.clips) || void 0 === dm ? void 0 : dm.trick) && Hm && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(xm)), this.untilTrickS -= Um, this.untilTrickS <= 0 && !this.tricking(mm) && (this.trickS = 0, this.untilTrickS = this.trickGap(xm)))
      }
      trickGap(mm) {
        let {
          minGapS: Hm,
          maxGapS: Um
        } = mm;
        return Hm + (Um - Hm) * this.random()
      }
      Xd(mm, Hm) {
        return "perched" === mm ? this.perchLocked ? "perch" : "land" : this.tricking(Hm) ? "trick" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function Om(mm, Hm) {
      let Um = ym.g;
      for (const dm of Vm) {
        const xm = mm[dm];
        if (void 0 === xm) continue;
        const Am = (0, rm.c)(Em[dm], xm);
        void 0 !== Am && Am > Um && !fm((0, rm.c)(gm.b[dm], xm), Hm) && (Um = Am)
      }
      return (Um - ym.g) / 64
    }

    function fm(mm, Hm) {
      var Um;
      const dm = null !== (Um = null === mm || void 0 === mm ? void 0 : mm.attachments) && void 0 !== Um ? Um : [];
      return dm.length > 0 && dm.every((mm => {
        var Um, dm;
        return null !== (Um = null === (dm = mm.hideOnArmourPartsEquip) || void 0 === dm ? void 0 : dm.some(Hm)) && void 0 !== Um && Um
      }))
    }

    function Gm(mm, Hm, Um, dm, xm) {
      const [Am, Dm, Bm] = Um;
      mm[0] = Hm[0] + Am * xm + Bm * dm, mm[1] = Hm[1] + Dm, mm[2] = Hm[2] - Am * dm + Bm * xm
    }
    var wm = Um(55350);
    class Ym {
      constructor(mm, Hm, Um) {
        this.api = mm, this.wearer = Hm, this.name = Um, this.model = null, this.madeFrom = null, this.perchedWith = null, this.motion = new Wm, this.trail = void 0, this.trailAllowed = !1, this.shown = !1, this.raised = 0, this.rise = 0, this.trail = new HH(mm, {
          local: !1
        })
      }
      update(mm) {
        var Hm;
        const Um = (0, Sm.k)(this.name);
        if (!Um) return void this.dispose();
        if (!this.madeFrom || this.madeFrom.model === Um.model && this.madeFrom.scale === Um.scale || this.freeModel(), !this.model && (this.model = this.api.createCosmeticModel(Um.model, Um.scale), this.madeFrom = Um, !this.model)) return this.trail.stop(), void this.raiseNametag(0);
        if (this.model.setOpacity(mm.opacity), !mm.petShown) return this.trail.update(this.trailOf(Um, mm.opacity), null, 0), this.setShown(!1), this.raiseNametag(0), void this.motion.reset();
        const dm = this.motion.step({
          dt: mm.dt,
          feet: mm.feet,
          heading: mm.heading,
          headTopY: mm.headTopY + this.rise,
          tuning: Um,
          timeS: mm.timeS
        });
        this.model.setPose(dm.pos, dm.yaw + Math.PI), this.model.setClip(null !== (Hm = dm.clip) && void 0 !== Hm ? Hm : null);
        const xm = dm.seated && mm.onDrawnHead ? Um : null;
        xm !== this.perchedWith && (this.perchedWith = xm, this.setPerch()), this.setShown(!0), this.raiseNametag(Um.nametagRaise + this.rise), this.trail.update(this.trailOf(Um, mm.opacity), "flying" === dm.mode && dm.moving ? dm.pos : null, dm.yaw)
      }
      allowTrail(mm) {
        this.trailAllowed = mm
      }
      wearOver(mm) {
        mm !== this.rise && (this.rise = mm, this.setPerch())
      }
      refreshNametag() {
        0 !== this.raised && this.api.setNametagOffset(this.wearer, this.raised)
      }
      dispose() {
        this.freeModel(), this.trail.stop(), this.raiseNametag(0)
      }
      trailOf(mm, Hm) {
        return this.trailAllowed && mm.trail ? mH(mm.trail, Hm) : null
      }
      raiseNametag(mm) {
        mm !== this.raised && (this.raised = mm, this.api.setNametagOffset(this.wearer, mm))
      }
      freeModel() {
        var mm;
        null === (mm = this.model) || void 0 === mm || mm.dispose(), this.model = null, this.madeFrom = null, this.perchedWith = null, this.shown = !1, this.motion.reset()
      }
      setPerch() {
        var mm;
        const Hm = this.perchedWith;
        var Um;
        if (!Hm) return void(null === (Um = this.model) || void 0 === Um || Um.setPerch(null));
        const [dm, xm, Am] = Hm.perchOffset;
        null === (mm = this.model) || void 0 === mm || mm.setPerch({
          Kd: this.wearer,
          offset: [dm, xm + this.rise, Am],
          yaw: Hm.yawOffset
        })
      }
      setShown(mm) {
        this.model && mm !== this.shown && (this.shown = mm, this.model.setVisible(mm))
      }
    }
    const im = new WeakMap;

    function mH(mm, Hm) {
      if (Hm >= 1) return mm;
      let Um = im.get(mm);
      Um || (Um = new Map, im.set(mm, Um));
      let dm = Um.get(Hm);
      return dm || (dm = {
        particles: (0, wm.f)(mm.particles, Hm),
        offset: mm.offset
      }, Um.set(Hm, dm)), dm
    }
    class HH {
      constructor(mm, Hm) {
        this.api = mm, this.opts = Hm, this.particles = null, this.madeFrom = null, this.half = [0, 0, 0], this.emitting = !1, this.centre = [0, 0, 0]
      }
      update(mm, Hm, Um) {
        let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== Hm;
        if (mm !== this.madeFrom && this.stop(), !mm) return;
        const xm = dm && null !== Hm;
        if (Hm) {
          const {
            centre: dm
          } = this;
          if (Gm(dm, Hm, mm.offset, Math.sin(Um), Math.cos(Um)), this.particles) this.particles.moveTo(dm, this.half);
          else if (xm) {
            const Hm = (0, wm.c)(mm);
            this.half = Hm.half, this.particles = this.api.createParticles({
              ...Hm.opts,
              isLocal: this.opts.local
            }, {
              pos: dm,
              half: Hm.half
            }), this.madeFrom = mm, this.emitting = !0
          }
        }
        this.particles && xm !== this.emitting && (this.emitting = xm, this.particles.setEmitRate(xm ? mm.particles.emitRate : 0))
      }
      stop() {
        var mm;
        null === (mm = this.particles) || void 0 === mm || mm.stop(), this.particles = null, this.madeFrom = null
      }
    }
    class UH {
      constructor(mm, Hm) {
        this.name = Hm, this.particles = void 0, this.particles = new HH(mm, {
          local: !0
        })
      }
      update(mm) {
        const Hm = (0, Sm.g)(this.name),
          Um = null !== Hm && mm.auraShown;
        this.particles.update(Hm && mH(Hm, mm.opacity), mm.placed ? mm.feet : null, mm.heading, Um)
      }
      stop() {
        this.particles.stop()
      }
    }
    const dH = .25,
      xH = 48,
      AH = 4,
      DH = 24,
      BH = 12,
      PH = 12,
      LH = .6,
      FH = 1 / Tm.h.playerEyeToHeightRatio;

    function hH(mm, Hm, Um) {
      const dm = mm.filter((mm => mm[Hm] <= xH));
      return dm.sort(((mm, Um) => mm[Hm] - Um[Hm])), new Set(dm.slice(0, Um).map((mm => mm.id)))
    }

    function bH() {
      let mm;
      const Hm = new Map;
      let Um = 0,
        dm = 0;
      const xm = [0, 0, 0],
        Am = (0, em.f)();
      let Dm = !1,
        Bm = 0;
      const Pm = {
        feet: xm,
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

      function Lm(mm) {
        var Hm, Um;
        null === (Hm = mm.pet) || void 0 === Hm || Hm.dispose(), null === (Um = mm.aura) || void 0 === Um || Um.stop()
      }

      function Fm(Hm, Um) {
        var dm, Am;
        const {
          id: Dm
        } = Hm, Lm = mm.readDrawnPosition(Dm, xm) ? mm.getDrawnHeading(Dm) : null, Fm = null === Lm ? null : mm.getDrawnEyeHeight(Dm);
        Pm.placed = null !== Lm && null !== Fm, Pm.petShown = !1, Pm.auraShown = !1;
        let hm = !1;
        if (null !== Lm && null !== Fm) {
          const dm = Um.cameraPosition;
          Pm.heading = Lm, Pm.headTopY = xm[1] + Fm * FH;
          const Am = mm.isAlive(Dm);
          if (hm = Am && mm.isLocalPlayer(Dm) && Math.hypot(dm[0] - xm[0], dm[1] - xm[1] - Fm, dm[2] - xm[2]) < LH, Pm.onDrawnHead = !hm, hm) Pm.heading = Um.cameraHeading, Pm.petShown = null !== Hm.pet && mm.showOwnInFirstPerson(Hm.pet.name), Pm.auraShown = null !== Hm.aura && mm.showOwnInFirstPerson(Hm.aura.name);
          else {
            const Um = Am && mm.isEntityDrawn(Dm);
            Pm.petShown = Um, Pm.auraShown = Um, Um && (Hm.opacity = mm.getServerOpacity(Dm))
          }
        }
        Pm.opacity = hm ? 1 : Hm.opacity, null === (dm = Hm.pet) || void 0 === dm || dm.update(Pm), null === (Am = Hm.aura) || void 0 === Am || Am.update(Pm), Bm += (Hm.pet && Pm.petShown ? 1 : 0) + (Hm.aura && Pm.auraShown ? 1 : 0)
      }
      return {
        onCreate(Hm) {
          mm = Hm
        },
        onAfterRender(hm, bm) {
          const am = hm / 1e3;
          dm += am, Um -= am, Um <= 0 && (Um = dH, function(Um) {
            const dm = [];
            (0, em.b)(Am);
            for (const Dm of mm.getPlayerIds()) {
              const Bm = mm.getPlayerCosmetics(Dm);
              if (!Bm || !mm.readDrawnPosition(Dm, xm)) continue;
              const Pm = (0, Sm.e)(Bm, "pet"),
                Lm = (0, Sm.e)(Bm, "aura"),
                Fm = Math.hypot(xm[0] - Um[0], xm[1] - Um[1], xm[2] - Um[2]);
              if (Fm <= xH && mm.isAlive(Dm) && (mm.isLocalPlayer(Dm) || mm.isEntityDrawn(Dm)) && (0, em.m)(Am, Bm, null !== Lm, null !== Pm), null === Pm && null === Lm) continue;
              const hm = Hm.get(Dm);
              dm.push({
                id: Dm,
                pet: Pm,
                aura: Lm,
                rise: null === Pm ? 0 : Om(Bm, (Hm => mm.isArmourPartWorn(Dm, Hm))),
                petDist: null === Pm ? 1 / 0 : Fm - (null !== hm && void 0 !== hm && hm.pet ? AH : 0),
                auraDist: null === Lm ? 1 / 0 : Fm - (null !== hm && void 0 !== hm && hm.aura ? AH : 0)
              })
            }
            const Bm = hH(dm, "petDist", DH),
              Pm = mm.particlesEnabled(),
              Fm = Pm ? hH(dm, "auraDist", BH) : new Set,
              hm = Pm ? hH(dm.filter((mm => {
                var Hm;
                return null !== mm.pet && Bm.has(mm.id) && void 0 !== (null === (Hm = (0, Sm.k)(mm.pet)) || void 0 === Hm ? void 0 : Hm.trail)
              })), "petDist", PH) : new Set,
              bm = new Set;
            for (const {
                id: xm,
                pet: Am,
                aura: Dm,
                rise: Lm
              }
              of dm) {
              var am, km, Rm, lm, Im;
              const Um = null !== (am = Hm.get(xm)) && void 0 !== am ? am : {
                  id: xm,
                  pet: null,
                  aura: null,
                  opacity: 1
                },
                dm = Bm.has(xm) ? Am : null,
                Pm = Fm.has(xm) ? Dm : null;
              var Nm, sm, pm;
              (null === (km = Um.pet) || void 0 === km ? void 0 : km.name) !== dm ? (null === (Nm = Um.pet) || void 0 === Nm || Nm.dispose(), Um.pet = null === dm ? null : new Ym(mm, xm, dm)) : null === (sm = Um.pet) || void 0 === sm || sm.refreshNametag(), null === (Rm = Um.pet) || void 0 === Rm || Rm.wearOver(Lm), null === (lm = Um.pet) || void 0 === lm || lm.allowTrail(hm.has(xm)), (null === (Im = Um.aura) || void 0 === Im ? void 0 : Im.name) !== Pm && (null === (pm = Um.aura) || void 0 === pm || pm.stop(), Um.aura = null === Pm ? null : new UH(mm, Pm)), (Um.pet || Um.aura) && (Hm.set(xm, Um), bm.add(xm))
            }
            for (const [mm, xm] of Hm) bm.has(mm) || (Lm(xm), Hm.delete(mm));
            Dm = !0
          }(bm.cameraPosition)), Pm.dt = am, Pm.timeS = dm, Bm = 0;
          for (const mm of Hm.values()) Fm(mm, bm);
          Dm && (Dm = !1, (0, em.i)(Am, Bm))
        },
        onClose() {
          for (const mm of Hm.values()) Lm(mm);
          Hm.clear()
        }
      }
    }
    var aH = Um(13600),
      kH = Um(10466),
      RH = Um(66043),
      lH = Um(10568),
      IH = Um(1739),
      NH = Um(2678),
      sH = Um(14),
      pH = Um(2727),
      MH = Um(1867),
      KH = Um(43157),
      QH = Um(2672),
      qH = Um(1712),
      cH = Um(17),
      vH = Um(25);
    const XH = 10,
      tH = "glassJoinCount",
      jH = "glassCrouchTipSeen",
      ZH = 5e3,
      CH = 2e3,
      nH = 3,
      oH = 3e5;
    let zH = !1,
      JH = null,
      uH = !1,
      TH = 0;

    function eH() {
      return zH || !0 !== vH.f.getItem(jH) || (zH = !0), zH
    }

    function SH() {
      zH = !0, vH.f.setItem(jH, !0)
    }

    function rH(mm) {
      eH() || ("separate" !== mm ? (JH ??= Number(vH.f.getItem(tH)) || 0, JH < XH && (JH++, vH.f.setItem(tH, JH)), JH < XH || uH || !1 === pH.c.values.canCrouch || gH() || (uH = !0, (0, qH.w)(IH.v, {
        maxAgeMs: oH
      }).then((mm => {
        !0 !== mm || eH() || gH() ? uH = !1 : function() {
          if (function() {
              if (sH.d.get("isTouchScreen")) return cH.l.Oh("showBottomMessage", {
                message: [{
                  translationKey: "glassTip:crouchTouch"
                }],
                timeoutLength: ZH,
                type: "Warning",
                raised: !0
              }), (0, KH.e)(ZH), !0;
              const mm = function() {
                var mm;
                if ((0, MH.n)()) return "";
                const Hm = null === (mm = QH.A.crouch) || void 0 === mm ? void 0 : mm.find((mm => !(0, NH.d)(mm) && "ControlLeft" !== mm && "ControlRight" !== mm));
                return (0, QH.m)(null !== Hm && void 0 !== Hm ? Hm : (0, QH.p)("crouch"))
              }();
              return cH.l.Oh("showBottomMessage", {
                message: [mm ? {
                  translationKey: "glassTip:crouchKey",
                  params: {
                    key: mm
                  }
                } : {
                  translationKey: "glassTip:crouch"
                }],
                timeoutLength: ZH,
                type: "Warning"
              }), !1
            }()) {
            const mm = (0, cH.p)("showBottomMessage", (() => {
                clearTimeout(Hm), mm(), (0, KH.e)(0)
              })),
              Hm = setTimeout(mm, ZH)
          }
          const mm = (0, cH.p)("showBottomMessage", (() => {
              clearTimeout(Hm), mm(), TH++, TH >= nH && SH(), uH = !1
            })),
            Hm = setTimeout((() => {
              mm(), gH() || SH(), uH = !1
            }), CH)
        }()
      })))) : SH())
    }

    function gH() {
      return sH.d.get("isUiHiddenByCamera") || sH.d.get("isUiHiddenByPostMatch")
    }

    function yH(mm) {
      let Hm;
      return {
        onCreate(mm) {
          Hm = mm
        },
        onPlayerChangeBlock(Um, dm, xm, Am, Dm, Bm) {
          if (Um !== mm || !(Bm in kH.k)) return;
          const Pm = (0, kH.m)(Bm);
          if (void 0 === (0, RH.r)(Pm) || 0 !== (0, RH.h)(Pm)) return;
          const Lm = (0, RH.d)(Pm),
            Fm = (0, RH.f)(Pm);
          if (0 === (Lm & Fm)) return void rH("separate");
          lH.e.some(((mm, Um) => {
            let [Dm, Bm, hm] = mm;
            const bm = Hm.getBlockId(dm + Dm, xm + Bm, Am + hm);
            return 0 !== (Lm & Fm & 1 << Um) && (0, RH.u)(Pm, bm) && 0 !== ((0, RH.d)(bm) & 1 << (0, lH.o)(Um))
          })) && rH("joined")
        }
      }
    }
    const EH = "skyblockLoot",
      VH = "autoPickupClick";
    var WH = Um(2291);

    function OH(mm, Hm) {
      return [{
        timeFraction: 0,
        minColor: [255 * mm[0], 255 * mm[1], 255 * mm[2], 1],
        maxColor: [255 * Hm[0], 255 * Hm[1], 255 * Hm[2], 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }]
    }
    const fH = [0, 0, 0],
      GH = {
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
        dir1: fH,
        dir2: fH,
        blendMode: Am.d.OneOne
      },
      wH = {
        ...GH,
        colorGradients: OH([1, .88, .38], [1, .65, .15])
      },
      YH = {
        ...GH,
        colorGradients: OH([.55, .95, 1], [.9, 1, 1])
      },
      iH = [.5, .5, .5],
      mU = {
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
        colorGradients: OH([1, .12, .12], [1, .35, .2]),
        blendMode: Am.d.OneOne
      };
    class HU {
      constructor() {
        this.drops = new Map
      }
      ab(mm, Hm) {
        if ("overflowFlash" === Hm.kind) {
          const [Um, dm, xm] = Hm.position, Am = mm.createParticles(mU, {
            pos: [Um, dm, xm],
            half: iH
          });
          return Am.emit(18), void Am.stop()
        }
        this.drops.has(Hm.itemId) || this.drops.set(Hm.itemId, {
          owner: Hm.owner,
          cosmetic: Hm.cosmetic,
          pickupDelayCleared: !1,
          seen: !1,
          markedAt: performance.now(),
          lastMovingAt: 0,
          lastPosition: [0, 0, 0],
          particles: null
        })
      }
      Rb(mm) {
        if (0 === this.drops.size) return;
        const Hm = performance.now(),
          Um = mm.getCameraPosition();
        let dm = 0;
        for (const Am of this.drops.values()) null !== Am.particles && dm++;
        for (const [Am, Dm] of this.drops) {
          const Bm = mm.getPositionView(Am);
          if (null === Bm) {
            var xm;
            if (Dm.seen || Hm - Dm.markedAt > 5e3) null !== Dm.particles && dm--, null === (xm = Dm.particles) || void 0 === xm || xm.stop(), this.drops.delete(Am);
            continue
          }
          Dm.cosmetic || !mm.isLocalPlayer(Dm.owner) || Dm.pickupDelayCleared || (mm.clearPickupDelay(Am), Dm.pickupDelayCleared = !0);
          const Pm = Dm.lastPosition,
            Lm = Dm.seen && (Bm[0] - Pm[0]) ** 2 + (Bm[1] - Pm[1]) ** 2 + (Bm[2] - Pm[2]) ** 2 > 4e-4,
            Fm = (Bm[0] - Um[0]) ** 2 + (Bm[1] - Um[1]) ** 2 + (Bm[2] - Um[2]) ** 2 < 2025;
          Dm.seen = !0, Pm[0] = Bm[0], Pm[1] = Bm[1], Pm[2] = Bm[2], Lm && (Dm.lastMovingAt = Hm), null !== Dm.particles && (!Fm || Hm - Dm.lastMovingAt > 500) && (Dm.particles.stop(), Dm.particles = null, dm--), Lm && Fm && null === Dm.particles && dm < 32 && (Dm.particles = mm.createParticles(Dm.cosmetic ? YH : wH, {
            pos: Bm
          }), dm++), null !== Dm.particles && (Dm.particles.moveTo(Bm), Dm.particles.setEmitRate(Lm ? 12 : 0)), !Lm && null === Dm.particles && Hm - Math.max(Dm.lastMovingAt, Dm.markedAt) > 2e3 && this.drops.delete(Am)
        }
      }
      dispose() {
        for (const Hm of this.drops.values()) {
          var mm;
          null === (mm = Hm.particles) || void 0 === mm || mm.stop()
        }
        this.drops.clear()
      }
    }
    const UU = new Set;

    function dU() {
      let mm;
      const Hm = new HU;
      return {
        onCreate(Hm) {
          mm = Hm
        },
        onReceivedMessageFromServer(Um, dm) {
          if (Um === EH) Hm.ab(mm, dm);
          else if (Um === VH) {
            const mm = dm,
              Hm = `${mm.id}|${mm.value}`;
            UU.has(Hm) || (UU.add(Hm), (0, WH.e)({
              id: mm.id,
              value: mm.value
            }))
          }
        },
        Rb() {
          Hm.Rb(mm)
        },
        onClose() {
          Hm.dispose()
        }
      }
    }
    var xU = Um(66051),
      AU = Um(43365);
    const DU = "worldBuilderSelection";
    var BU = Um(66060),
      PU = Um(66069);
    const LU = .06,
      FU = .02,
      hU = {
        rgb: [1, 1, 1],
        alpha: .8,
        onTop: !0
      },
      bU = {
        rgb: [1, 1, 1],
        alpha: .06
      },
      aU = (BU.g + FU) / BU.g,
      kU = (0, BU.d)().map((mm => {
        let [Hm, Um, dm, xm, Am, Dm] = mm;
        return [Hm * aU, Um * aU, dm * aU, xm * aU, Am * aU, Dm * aU]
      })),
      RU = [{
        rgb: [1, .45, .35],
        alpha: BU.k
      }, {
        rgb: [.35, .65, 1],
        alpha: BU.k
      }];

    function lU() {
      let mm, Hm = [];
      const Um = [null, null];

      function xm(Hm, dm) {
        const xm = Um[Hm];
        null !== xm ? mm.setGameMesh(xm, dm ? {
          anchor: dm,
          visible: !0
        } : {
          visible: !1
        }) : dm && (Um[Hm] = (0, PU.l)(mm, kU, RU[Hm], dm))
      }
      return {
        onCreate(Hm) {
          mm = Hm
        },
        onReceivedMessageFromServer(Um, Am) {
          Um === DU && function(Um) {
            let [Am, Dm] = Um;
            for (const dm of Hm) mm.disposeGameMesh(dm);
            if (Hm = [], Am && Dm) {
              const {
                low: Um,
                high: xm
              } = (0, dm.Jb)(Am, Dm), Bm = [xm[0] + 1, xm[1] + 1, xm[2] + 1], Pm = [(Um[0] + Bm[0]) / 2, (Um[1] + Bm[1]) / 2, (Um[2] + Bm[2]) / 2], Lm = [Bm[0] - Um[0] + 2 * FU, Bm[1] - Um[1] + 2 * FU, Bm[2] - Um[2] + 2 * FU];
              Hm = [(0, PU.k)(mm, [
                [Pm, Lm]
              ], bU), (0, PU.k)(mm, (0, PU.m)(Um, Bm, LU), hU)]
            }
            xm(0, Am), xm(1, (0, AU.d)(Am, Dm) ? null : Dm)
          }(Am)
        }
      }
    }

    function IU(mm, Hm, Um, dm) {
      return {
        cosmeticCompanions: bH(),
        dialogue: pm(dm.localPlayerId),
        fishing: Im(dm.localPlayerId),
        furnaceSmoke: um(),
        glassCrouchTip: yH(dm.localPlayerId),
        ironChest: xm(),
        lavaParticles: (0, xU.b)(dm.localPlayerId),
        localBlockBroken: (0, aH.e)(),
        magnetLoot: dU(),
        worldBuilderSelection: lU()
      }
    }

    function NU(mm, Hm) {
      for (const xm of [mm, ...null !== Hm && void 0 !== Hm ? Hm : []]) try {
        var Um;
        null === xm || void 0 === xm || null === (Um = xm.onClose) || void 0 === Um || Um.call(xm)
      } catch (dm) {
        console.error("Error in client onClose callback", dm)
      }
    }
  },
  66069: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Pm,
      h: () => Dm,
      i: () => Bm,
      j: () => Lm,
      k: () => hm,
      l: () => bm,
      m: () => Fm
    });
    const dm = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      xm = [0, 1, 2, 0, 2, 3],
      Am = [4, 5];

    function Dm(mm, Hm, Um, dm, xm) {
      for (let Dm = 0; Dm < 6; Dm++) Am.includes(Dm) === xm && am(mm, Hm, Um, dm, Dm)
    }

    function Bm(mm, Hm, Um, dm) {
      for (let xm = 0; xm < 6; xm++) am(mm, Hm, Um, dm, xm)
    }

    function Pm(mm, Hm, Um, dm, xm) {
      for (let Am = 0; Am < 3; Am++) {
        const [Dm, Pm] = [(Am + 1) % 3, (Am + 2) % 3];
        for (const Lm of [-1, 1])
          for (const Fm of [-1, 1]) {
            const hm = [Um[0], Um[1], Um[2]];
            hm[Dm] += Lm * dm[Dm] / 2, hm[Pm] += Fm * dm[Pm] / 2;
            const bm = [xm, xm, xm];
            bm[Am] = dm[Am] + xm, Bm(mm, Hm, hm, bm)
          }
      }
    }

    function Lm(mm, Hm, Um, Am, Dm) {
      for (let Bm = 0; Bm < 6; Bm++)
        for (const Pm of [0, 1]) {
          const [Lm, Fm, hm] = [Pm + 2, Pm + 1, (Pm + 3) % 4], bm = mm.length / 3;
          for (const [Hm, xm] of [
              [Pm, Fm],
              [Lm, Fm],
              [Lm, hm],
              [Pm, hm]
            ])
            for (let Pm = 0; Pm < 3; Pm++) {
              const Lm = dm[3 * (4 * Bm + Hm) + Pm],
                Fm = dm[3 * (4 * Bm + xm) + Pm];
              mm.push((Lm + (Fm - Lm) * Dm) * Am / 2 + Um[Pm])
            }
          for (const mm of xm) Hm.push(bm + mm)
        }
    }

    function Fm(mm, Hm, Um) {
      const dm = [Hm[0] - mm[0], Hm[1] - mm[1], Hm[2] - mm[2]],
        xm = [(mm[0] + Hm[0]) / 2, (mm[1] + Hm[1]) / 2, (mm[2] + Hm[2]) / 2],
        Am = [];
      for (let Dm = 0; Dm < 3; Dm++) {
        const Bm = (Dm + 1) % 3,
          Pm = (Dm + 2) % 3;
        for (const Lm of [mm[Bm], Hm[Bm]])
          for (const Fm of [mm[Pm], Hm[Pm]]) {
            const mm = [0, 0, 0],
              Hm = [Um, Um, Um];
            mm[Dm] = xm[Dm], Hm[Dm] = dm[Dm] + Um, mm[Bm] = Lm, mm[Pm] = Fm, Am.push([mm, Hm])
          }
      }
      return Am
    }

    function hm(mm, Hm, Um) {
      const dm = Hm[0][0],
        xm = [],
        Am = [];
      for (const [Dm, Pm] of Hm) Bm(xm, Am, [Dm[0] - dm[0], Dm[1] - dm[1], Dm[2] - dm[2]], Pm);
      return mm.createGameMesh({
        positions: xm,
        indices: Am
      }, Um, dm)
    }

    function bm(mm, Hm, Um, dm) {
      const xm = [],
        Am = [];
      for (const [Dm, Pm, Lm, Fm, hm, bm] of Hm) Bm(xm, Am, [Fm + .5, hm + .5, bm + .5], [Dm, Pm, Lm]);
      return mm.createGameMesh({
        positions: xm,
        indices: Am
      }, Um, dm)
    }

    function am(mm, Hm, Um, Am, Dm) {
      let [Bm, Pm, Lm] = Um, [Fm, hm, bm] = Am;
      const am = mm.length / 3;
      for (let xm = 4 * Dm; xm < 4 * Dm + 4; xm++) mm.push(dm[3 * xm] * Fm / 2 + Bm, dm[3 * xm + 1] * hm / 2 + Pm, dm[3 * xm + 2] * bm / 2 + Lm);
      for (const dm of xm) Hm.push(am + dm)
    }
  },
  13600: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Am,
      g: () => xm
    });
    var dm = Um(17);
    const xm = "localBlockBroken";

    function Am() {
      return {
        onPlayerChangeBlock(mm, Hm, Um, Am, Dm, Bm) {
          "Air" === Bm && dm.l.Oh(xm)
        }
      }
    }
  },
  43365: (mm, Hm, Um) => {
    function dm(mm, Hm) {
      return null === mm || null === Hm ? mm === Hm : mm[0] === Hm[0] && mm[1] === Hm[1] && mm[2] === Hm[2]
    }

    function xm(mm) {
      return [mm[0] + .5, mm[1] + .5, mm[2] + .5]
    }
    Um.d(Hm, {
      c: () => xm,
      d: () => dm
    })
  },
  66043: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => am,
      d: () => hm,
      f: () => bm,
      h: () => km,
      i: () => lm,
      k: () => Rm,
      m: () => Im,
      n: () => Nm,
      r: () => Fm,
      s: () => sm,
      u: () => pm
    });
    var dm = Um(10466),
      xm = Um(10568),
      Am = Um(10576),
      Dm = Um(10583);
    let Bm;

    function Pm(mm, Hm, Um) {
      return 64 * (mm - 1 + Number(mm === Am.o && void 0 !== Um && (0, Am.X)(Hm, Um))) + Hm
    }

    function Lm() {
      if (Bm) return Bm;
      let mm = 0;
      for (const xm of Object.keys(dm.k)) mm = Math.max(mm, dm.k[xm].id);
      const Hm = {
          rootOf: new Uint16Array(mm + 1),
          maskOf: new Int8Array(mm + 1).fill(-1),
          variants: new Map,
          joinableOf: new Uint8Array(mm + 1),
          fixedOf: new Uint8Array(mm + 1),
          paneAxisOf: new Uint8Array(mm + 1),
          paneRootOf: new Uint16Array(mm + 1),
          paneArmsOf: new Uint8Array(mm + 1),
          paneSheetOf: new Uint8Array(mm + 1),
          paneVariants: new Map,
          lookOf: new Uint16Array(mm + 1)
        },
        Um = (mm, Um, xm, Dm, Bm, Lm, Fm) => {
          const hm = (0, dm.m)(Bm);
          Hm.paneAxisOf[hm] = xm, Hm.paneRootOf[hm] = mm, xm === Am.o && (Hm.paneArmsOf[hm] = Dm & Am.c), Hm.paneSheetOf[hm] = null !== Fm && void 0 !== Fm ? Fm : 0, Hm.lookOf[hm] = Um, Lm && (Hm.rootOf[hm] = mm, Hm.maskOf[hm] = Dm, Hm.joinableOf[hm] = xm === Am.o ? 0 : (0, Am.L)(xm));
          let bm = Hm.paneVariants.get(mm);
          bm || (bm = [], Hm.paneVariants.set(mm, bm)), bm[Pm(xm, Dm, Fm)] = hm
        },
        Lm = (mm, Hm, dm, xm, Dm) => {
          const Bm = (0, Am.N)(dm);
          for (const Pm of (0, Am.Y)(dm) ? [Bm, (0, Am.ab)(Bm)] : [(0, Am.H)(dm)]) Um(mm, Hm, Am.o, dm, (0, Am.W)(xm, Am.o, dm, Pm), Dm, Pm)
        };
      for (const Dm of Object.keys(dm.k)) {
        const mm = dm.k[Dm];
        if (Number.isNaN(Number(Dm)) && "" === mm.meta.metaStr)
          if ((0, xm.s)(Dm, dm.k)) {
            const Bm = [];
            for (let Um = 0; Um <= xm.c; Um++) {
              const Am = (0, dm.m)((0, xm.r)(Dm, Um));
              Bm.push(Am), Hm.rootOf[Am] = mm.id, Hm.maskOf[Am] = Um, Hm.joinableOf[Am] = xm.c, Am !== mm.id && 0 !== Um && (Hm.lookOf[Am] = mm.id)
            }
            Hm.variants.set(mm.id, Bm);
            const Pm = (0, dm.m)((0, Am.R)(Dm), !0);
            if (null !== Pm) {
              for (const Hm of [Am.g, Am.d])
                for (const dm of (0, Am.Q)(Hm)) Um(Pm, mm.id, Hm, dm, (0, Am.W)((0, Am.R)(Dm), Hm, dm), !0, Hm);
              for (const Hm of Am.k)
                for (const Um of Am.s) Lm(Pm, mm.id, Hm | Um, (0, Am.R)(Dm), !0)
            }
          } else if ((0, Am.$)(Dm)) {
          const Hm = (0, Am.R)(Dm),
            xm = (0, dm.m)(Hm, !0);
          if (null !== xm) {
            for (const dm of [Am.g, Am.d]) Um(xm, mm.id, dm, 0, (0, Am.db)(Hm, dm), !1, dm);
            for (const Um of Am.k) Lm(xm, mm.id, Um, Hm, !1)
          }
        }
      }
      for (const Am of Object.keys(dm.k)) {
        var Fm;
        const mm = dm.k[Am];
        if (!Number.isNaN(Number(Am)) || !0 !== mm.connectedTexture || !((0, Dm.C)(Am) in dm.k)) continue;
        const Um = (0, Dm.x)(null !== (Fm = mm.texturePerSide) && void 0 !== Fm ? Fm : []),
          Bm = [];
        for (let Pm = 0; Pm < 16; Pm++) {
          const Lm = (0, Dm.y)(Um, Pm),
            Fm = (0, dm.m)((0, Dm.E)(Am, Lm, Um));
          Bm[Lm] = Fm, Hm.rootOf[Fm] = mm.id, Hm.maskOf[Fm] = Lm, Hm.joinableOf[Fm] = xm.c & ~Um, Hm.fixedOf[Fm] = Um
        }
        Hm.variants.set(mm.id, Bm)
      }
      return Bm = Hm, Hm
    }

    function Fm(mm) {
      return Lm().rootOf[mm] || void 0
    }

    function hm(mm) {
      var Hm;
      return null !== (Hm = Lm().maskOf[mm]) && void 0 !== Hm ? Hm : -1
    }

    function bm(mm) {
      var Hm;
      return null !== (Hm = Lm().joinableOf[mm]) && void 0 !== Hm ? Hm : 0
    }

    function am(mm) {
      var Hm;
      return null !== (Hm = Lm().fixedOf[mm]) && void 0 !== Hm ? Hm : 0
    }

    function km(mm) {
      var Hm;
      return null !== (Hm = Lm().paneAxisOf[mm]) && void 0 !== Hm ? Hm : 0
    }

    function Rm(mm) {
      return Lm().paneRootOf[mm] || void 0
    }

    function lm(mm) {
      var Hm;
      return null !== (Hm = Lm().paneArmsOf[mm]) && void 0 !== Hm ? Hm : 0
    }

    function Im(mm) {
      return Lm().paneSheetOf[mm] || void 0
    }

    function Nm(mm, Hm, Um, dm) {
      var xm;
      if (Hm === Am.o && (0, Am.Y)(Um) && void 0 === dm) throw new Error(`The L of ${mm} with joins ${Um} needs its sheet`);
      const Dm = 0 === (Um & ~(Hm === Am.o ? 63 : (0, Am.L)(Hm))) ? null === (xm = Lm().paneVariants.get(mm)) || void 0 === xm ? void 0 : xm[Pm(Hm, Um, dm)] : void 0;
      if (void 0 === Dm) throw new Error(`No glass pane variant of ${mm} across ${Hm} with joins ${Um}`);
      return Dm
    }

    function sm(mm, Hm) {
      const Um = Fm(mm),
        dm = km(mm);
      if (void 0 === Um) throw new Error(`${mm} is no connected glass`);
      return 0 === dm ? function(mm, Hm) {
        var Um;
        const dm = null === (Um = Lm().variants.get(mm)) || void 0 === Um ? void 0 : Um[Hm];
        if (void 0 === dm) throw new Error(`No connected glass variant of ${mm} with joins ${Hm}`);
        return dm
      }(Um, Hm) : Nm(Um, dm, Hm, Im(mm))
    }

    function pm(mm, Hm) {
      const Um = Fm(mm),
        dm = km(mm);
      return void 0 !== Um && dm !== Am.o && Fm(Hm) === Um && km(Hm) === dm
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);