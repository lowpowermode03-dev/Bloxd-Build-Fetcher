export const id = 36;
export const ids = [36];
export const modules = {
  42761: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => gm,
      g: () => Ym
    });
    var am = Qm(54),
      Xm = Qm(23),
      Om = Qm(1920);
    const nm = "crouchKeyHint";

    function gm(mm) {
      Xm.k.LK(nm, mm)
    }

    function Ym() {
      const [mm, xm] = (0, am.useState)(!1), Qm = (0, am.useRef)(null);
      return (0, Om.d)("crouchKeyHint", (mm => {
        null !== Qm.current && clearTimeout(Qm.current), xm(mm > 0), Qm.current = mm > 0 ? setTimeout((() => {
          xm(!1)
        }), mm) : null
      })), (0, am.useEffect)((() => () => {
        null !== Qm.current && clearTimeout(Qm.current)
      }), []), mm
    }
  },
  65780: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => cm,
      f: () => am,
      h: () => gm,
      i: () => Xm,
      m: () => nm
    });
    const am = 1.001,
      Xm = .501,
      Om = .025,
      nm = .75;
    const gm = .08,
      Ym = 4;

    function cm() {
      const mm = Xm,
        xm = Om,
        Qm = mm - xm / 2,
        am = (2 * mm - 2 * xm) / (2 * Ym - 1),
        nm = [];
      for (const Xm of [-Qm, Qm])
        for (const Om of [-Qm, Qm])
          for (let Qm = 0; Qm < Ym; Qm++) {
            const gm = -mm + xm + am * (2 * Qm + .5);
            nm.push([am, xm, xm, gm, Xm, Om]), nm.push([xm, am, xm, Xm, gm, Om]), nm.push([xm, xm, am, Xm, Om, gm])
          }
      for (const Xm of [-Qm, Qm])
        for (const mm of [-Qm, Qm])
          for (const am of [-Qm, Qm]) nm.push([xm, xm, xm, Xm, mm, am]);
      return nm
    }
  },
  55053: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Om,
      g: () => nm
    });
    var am = Qm(4797);

    function Xm(mm) {
      return void 0 === mm ? void 0 : [mm[0], mm[1], mm[2]]
    }

    function Om(mm) {
      const xm = mm.particles;
      return {
        opts: {
          texture: xm.texture,
          capacity: xm.capacity,
          minLifeTime: xm.minLifeTime,
          maxLifeTime: xm.maxLifeTime,
          minSize: xm.minSize,
          maxSize: xm.maxSize,
          minEmitPower: xm.minEmitPower,
          maxEmitPower: xm.maxEmitPower,
          emitRate: xm.emitRate,
          gravity: Xm(xm.gravity),
          dir1: Xm(xm.dir1),
          dir2: Xm(xm.dir2),
          colorGradients: xm.colorGradients,
          blendMode: xm.blendMode
        },
        half: [xm.width / 2, xm.height / 2, xm.depth / 2]
      }
    }

    function nm(mm, xm) {
      const Qm = Qm => {
        switch (mm.blendMode) {
          case am.d.OneOne:
            return [Qm[0] * xm, Qm[1] * xm, Qm[2] * xm, Qm[3]];
          case am.d.Multiply:
            return [255 - (255 - Qm[0]) * xm, 255 - (255 - Qm[1]) * xm, 255 - (255 - Qm[2]) * xm, Qm[3]];
          default:
            return [Qm[0], Qm[1], Qm[2], Qm[3] * xm]
        }
      };
      return {
        ...mm,
        colorGradients: mm.colorGradients.map((mm => ({
          ...mm,
          minColor: Qm(mm.minColor),
          ...mm.maxColor && {
            maxColor: Qm(mm.maxColor)
          }
        })))
      }
    }
  },
  8594: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Km,
      h: () => ym
    });
    var am = Qm(8598),
      Xm = Qm(16);
    const Om = .25,
      nm = .85,
      gm = .02,
      Ym = .01;

    function cm(mm, xm, Qm, am, Xm, Om, gm) {
      const {
        waveform: Ym,
        pitchHz: cm,
        attackMs: Km,
        releaseMs: ym,
        lowpassHz: em
      } = Qm, Fm = Xm + am.durationMs / 1e3, bm = cm * 2 ** (am.semitones / 12), Vm = mm.createOscillator();
      Vm.type = Ym, Vm.frequency.setValueAtTime(bm, Xm), Vm.frequency.exponentialRampToValueAtTime(bm * 2 ** (am.glideSemitones / 12), Fm);
      const Dm = Xm + Math.min(Km, am.durationMs) / 1e3,
        um = mm.createGain();
      um.gain.setValueAtTime(0, Xm), um.gain.linearRampToValueAtTime(Om, Dm), um.gain.linearRampToValueAtTime(Om * nm, Math.max(Dm, Fm - ym / 1e3)), um.gain.linearRampToValueAtTime(0, Fm);
      const Pm = [Vm];
      if (null !== em) {
        const xm = mm.createBiquadFilter();
        xm.type = "lowpass", xm.frequency.value = em, Pm.push(xm)
      }
      Pm.push(um, xm);
      for (let nm = 1; nm < Pm.length; nm++) Pm[nm - 1].connect(Pm[nm]);
      return Vm.onended = () => {
        for (const mm of Pm.slice(0, -1)) mm.disconnect();
        gm()
      }, Vm.start(Xm), Vm.stop(Fm), Vm
    }

    function Km(mm, xm, Qm, am, Xm, nm) {
      if (0 === am.length) return nm(), () => {};
      const Km = Om * Qm.volume * Xm,
        ym = mm.createGain();
      ym.connect(xm);
      const em = mm.currentTime + gm,
        Fm = new Set;
      for (const Om of am) {
        const xm = cm(mm, ym, Qm, Om, em + Om.atMs / 1e3, Km * Om.level, (() => {
          Fm.delete(xm), 0 === Fm.size && (ym.disconnect(), nm())
        }));
        Fm.add(xm)
      }
      return () => {
        const xm = mm.currentTime;
        ym.gain.setTargetAtTime(0, xm, Ym);
        for (const mm of Fm) try {
          mm.stop(xm + 5 * Ym)
        } catch {}
      }
    }

    function ym(mm, xm) {
      var Qm;
      const Om = am.Howler.ctx,
        nm = am.Howler.masterGain;
      if (!Om || !nm || !Xm.e.get("soundOnFromAd")) return () => {};
      const gm = am.Howler;
      return null === (Qm = gm._autoResume) || void 0 === Qm || Qm.call(gm), Km(Om, nm, mm, xm, Xm.e.get("soundVolume"), (() => {
        var mm;
        null === (mm = gm._autoSuspend) || void 0 === mm || mm.call(gm)
      }))
    }
  },
  65738: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      closeClientGame: () => nQ,
      createDefaultClientPlugins: () => OQ
    });
    var am = Qm(135);

    function Xm() {
      let mm;
      return {
        onCreate(xm) {
          mm = xm
        },
        altVetoBlocks: ["Iron Chest"],
        onPlayerAttemptAltAction(xm, Qm, Xm, Om, nm, gm) {
          var Ym, cm;
          if ("Iron Chest" !== mm.getMetaInfo(nm).rootName) return;
          if (!mm.hasEffect(xm, "Thief")) return;
          const Km = mm.getBlockData(Qm, Xm, Om);
          return mm.getPlayerDbId(xm) !== (null === Km || void 0 === Km || null === (Ym = Km.persisted) || void 0 === Ym || null === (cm = Ym.shared) || void 0 === cm ? void 0 : cm.ownerDbId) ? (mm.sendMessage(xm, [{
            str: {
              translationKey: "ironChest:thievesCannotOpen"
            },
            style: {
              color: am.s.redUiText
            }
          }]), "preventAction") : void 0
        }
      }
    }
    var Om = Qm(4797),
      nm = Qm(729);
    const gm = 8.4,
      Ym = 1e-4,
      cm = .15,
      Km = .04,
      ym = [.12, .04, .12],
      em = 26,
      Fm = {
        texture: "fishingFishSilhouette",
        mipmaps: !1,
        capacity: 1,
        minLifeTime: Ym,
        maxLifeTime: Ym,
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
        blendMode: Om.d.Standard
      },
      bm = {
        texture: "bubble",
        mipmaps: !1,
        capacity: 96,
        minLifeTime: .3,
        maxLifeTime: .65,
        minSize: .08,
        maxSize: .19,
        minEmitPower: .2,
        maxEmitPower: .55,
        emitRate: em,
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
        blendMode: Om.d.Standard
      },
      Vm = [0, 0, 0],
      Dm = [0, 0, 0];

    function um(mm) {
      const xm = new Map;
      let Qm = null;

      function am(mm) {
        var xm, Qm;
        null === (xm = mm.bubbles) || void 0 === xm || xm.stop(), null === (Qm = mm.fish) || void 0 === Qm || Qm.stop()
      }

      function Xm(Qm) {
        if (!Qm.readDrawnPosition(mm, Dm)) {
          for (const mm of xm.values()) {
            var am;
            null === (am = mm.bubbles) || void 0 === am || am.setEmitRate(0)
          }
          return
        }
        const Xm = performance.now();
        for (const [mm, nm] of xm) {
          var Om;
          if (null === (Om = nm.bubbles) || void 0 === Om || Om.setEmitRate(0), !Qm.readDrawnPosition(mm, Vm)) continue;
          if (!((Vm[0] - Dm[0]) ** 2 + (Vm[1] - Dm[1]) ** 2 + (Vm[2] - Dm[2]) ** 2 < 900)) continue;
          const xm = Math.max(0, nm.biteAt - Xm),
            am = nm.approachDurationMs > 0 ? Math.min(1, 1 - xm / nm.approachDurationMs) : 1,
            Ym = (nm.approachDurationMs - xm) / 1e3,
            um = nm.phase + .25 * Math.sin(1.7 * Ym + nm.phase),
            Pm = Math.min(nm.approachDurationMs / 3e3 * 2.8, gm) * (1 - am) * (1 + .15 * Math.sin(2.1 * Ym + nm.phase)),
            tm = Math.min(1, 4 * (1 - am)),
            Jm = (.45 * Math.sin(4.1 * Ym + nm.phase) + .18 * Math.sin(9.7 * Ym + 2 * nm.phase)) * tm,
            Am = Vm[0] + Math.cos(um) * Pm - Math.sin(um) * Jm,
            Zm = Math.ceil(nm.surfaceY),
            km = Vm[2] + Math.sin(um) * Pm + Math.cos(um) * Jm,
            {
              fishAt: om,
              bubblesAt: Sm
            } = nm;
          om[0] = Sm[0] = Am, om[1] = Zm + cm, Sm[1] = Zm + Km, om[2] = Sm[2] = km, nm.fish ??= Qm.createParticles(Fm, {
            pos: om
          }), nm.fish.moveTo(om), nm.fish.emit(1), nm.bubbles ??= Qm.createParticles(bm, {
            pos: Sm,
            half: ym
          }), nm.bubbles.moveTo(Sm), nm.bubbles.setEmitRate(em + 32 * (.5 + .5 * Math.sin(9 * Ym + nm.phase)) ** 4 + 13 * am)
        }
      }
      return {
        onCreate(mm) {
          Qm = mm
        },
        onAfterRender() {
          Qm && Xm(Qm)
        },
        onClose() {
          for (const mm of xm.values()) am(mm);
          xm.clear(), Qm = null
        },
        onReceivedMessageFromServer(mm, Qm) {
          if (mm !== nm.s) return;
          const {
            hookId: Xm,
            waiting: Om
          } = Qm;
          if (Om) xm.has(Xm) || xm.set(Xm, {
            bubbles: null,
            fish: null,
            fishAt: [0, 0, 0],
            bubblesAt: [0, 0, 0],
            biteAt: performance.now() + Om.remainingMs,
            approachDurationMs: Om.durationMs,
            surfaceY: Om.surfaceY,
            phase: Math.random() * Math.PI * 2
          });
          else {
            const mm = xm.get(Xm);
            mm && am(mm), xm.delete(Xm)
          }
        }
      }
    }
    var Pm = Qm(8594),
      tm = Qm(8583);

    function Jm(mm) {
      let xm, Qm = null,
        am = null;
      const Xm = () => {
        var mm;
        null === (mm = am) || void 0 === mm || mm(), am = null
      };
      return {
        onCreate(am) {
          xm = am, Qm = xm.getClientOption(mm, "dialogue")
        },
        onAfterRender() {
          if (!xm) return;
          const Om = xm.getClientOption(mm, "dialogue");
          if (Om === Qm) return;
          if (Qm = Om, Xm(), !Om || !1 === Om.animateIn) return;
          const {
            plan: nm,
            synth: gm
          } = (0, tm.i)(Om);
          gm && (am = (0, Pm.h)(gm, nm.blips))
        },
        onClose: Xm
      }
    }
    var Am = Qm(10562),
      Zm = Qm(65747);
    const km = [
        [-.3125, -.25],
        [.3125, -.25],
        [.3125, .25],
        [-.3125, .25]
      ],
      om = [0, 1 / 3, 1, 1 / 3, 1, 0, 0, 0],
      Sm = [0, 1, 2, 0, 2, 3];

    function Tm(mm, xm, Qm) {
      var am;
      let [Xm, Om, nm] = xm;
      if (mm.hasPackModel("Furnace")) return null;
      const gm = ((null !== (am = mm.getMetaInfo(Qm).rot) && void 0 !== am ? am : 1) - 1) * Math.PI / 2,
        Ym = Math.PI + gm,
        cm = Math.cos(Ym),
        Km = Math.sin(Ym),
        ym = [];
      for (const [bm, Vm] of km) ym.push(bm * cm, Vm, -bm * Km);
      const em = {
          positions: ym,
          indices: Sm,
          uvs: om
        },
        Fm = [Xm + .5 + .51 * Math.sin(gm), Om + .375, nm + .5 + .51 * Math.cos(gm)];
      return mm.createGameMesh(em, {
        kind: "furnaceFire"
      }, Fm)
    }

    function rm(mm) {
      return Math.floor(mm / 200) % 3
    }

    function dm(mm, xm, Qm) {
      mm.setGameMesh(xm, {
        uvOffset: [0, Qm / 3]
      })
    }
    const sm = [.12, .025, .12],
      Gm = Am.d,
      fm = [{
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
          blendMode: Om.d.Standard,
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
          blendMode: Om.d.Add,
          soft: !1
        },
        perSecond: 6
      }];

    function hm(mm, xm) {
      var Qm;
      const am = mm.getMetaInfo(xm);
      return "Furnace" === am.rootName ? null !== (Qm = am.rot) && void 0 !== Qm ? Qm : 1 : null
    }
    class Um {
      constructor() {
        this.puffers = null, this.smokes = [], this.renderFrame = 0, this.shownFireFrame = -1, this.centre = [0, 0, 0]
      }
      start(mm, xm) {
        const Qm = mm.getBlockId(xm[0], xm[1], xm[2]),
          am = hm(mm, Qm);
        if (null === am) return;
        const Xm = performance.now();
        let Om = this.smokes.find((mm => mm.pos[0] === xm[0] && mm.pos[1] === xm[1] && mm.pos[2] === xm[2] && mm.rot === am));
        if (Om || (Om = {
            pos: [xm[0], xm[1], xm[2]],
            rot: am,
            endMs: Xm,
            lastBurstMs: -1 / 0,
            pending: new Array(fm.length).fill(0),
            fire: Tm(mm, xm, Qm)
          }, this.smokes.push(Om), null !== Om.fire && (dm(mm, Om.fire, rm(Xm)), this.shownFireFrame = -1)), Om.endMs = Xm + Gm, this.smokes.length > 4) {
          const xm = this.smokes.reduce(((mm, xm) => xm.endMs < mm.endMs ? xm : mm));
          Nm(mm, xm), this.smokes.splice(this.smokes.indexOf(xm), 1)
        }
        Xm - Om.lastBurstMs >= 300 && (Om.lastBurstMs = Xm, fm.forEach(((mm, xm) => {
          Om.pending[xm] += mm.style.count
        })))
      }
      onAfterRender(mm, xm) {
        if (0 === this.smokes.length) return;
        this.renderFrame++;
        const Qm = performance.now();
        this.smokes = this.smokes.filter((xm => {
          const [am, Xm, Om] = xm.pos, nm = Qm < xm.endMs && hm(mm, mm.getBlockId(am, Xm, Om)) === xm.rot;
          return nm || Nm(mm, xm), nm
        }));
        const am = rm(Qm);
        if (am !== this.shownFireFrame) {
          this.shownFireFrame = am;
          for (const xm of this.smokes) null !== xm.fire && dm(mm, xm.fire, am)
        }
        if (!mm.particlesEnabled()) {
          for (const mm of this.smokes) mm.pending.fill(0);
          return
        }
        const Xm = Math.min(xm, 250) / 1e3;
        for (const Om of this.smokes) {
          const [xm, am, nm] = Om.pos;
          if (0 !== mm.getBlockId(xm, am + 1, nm)) {
            Om.pending.fill(0);
            continue
          }
          const gm = (Om.endMs - Qm) / Gm,
            Ym = this.centre;
          Ym[0] = xm + .5, Ym[1] = am + 1.275, Ym[2] = nm + .5, fm.forEach(((xm, Qm) => {
            Om.pending[Qm] += xm.perSecond * gm * Xm;
            const am = Math.floor(Om.pending[Qm]);
            am > 0 && this.emit(mm, Qm, Ym, am) && (Om.pending[Qm] -= am)
          }))
        }
      }
      dispose(mm) {
        for (const Qm of this.smokes) Nm(mm, Qm);
        this.smokes = [];
        for (const Qm of null !== (xm = this.puffers) && void 0 !== xm ? xm : []) {
          var xm;
          Qm.dispose()
        }
        this.puffers = null
      }
      emit(mm, xm, Qm, am) {
        return this.puffers ??= fm.map((mm => {
          let {
            style: xm,
            perSecond: Qm
          } = mm;
          const am = (xm.count / .3 + Qm) * xm.life[1];
          return new Zm.g(xm, Math.ceil(4 * am), sm)
        })), this.puffers[xm].emit(mm, Qm, this.renderFrame, am)
      }
    }

    function Nm(mm, xm) {
      null !== xm.fire && (mm.disposeGameMesh(xm.fire), xm.fire = null)
    }

    function wm() {
      let mm;
      const xm = new Um;
      return {
        onCreate(xm) {
          mm = xm
        },
        onReceivedMessageFromServer(Qm, am) {
          Qm === nm.v && xm.start(mm, am)
        },
        onAfterRender(Qm) {
          xm.onAfterRender(mm, Qm)
        },
        onClose() {
          xm.dispose(mm)
        }
      }
    }
    var Im = Qm(898),
      Em = Qm(54662),
      Bm = Qm(39816),
      pm = Qm(123),
      lm = Qm(3765),
      Mm = Qm(3816);
    const im = {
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
      Wm = ["hat", "head"];
    class jm {
      constructor() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        this.random = mm, this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          moving: !1,
          clip: void 0
        }, this.uG = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
      }
      step(mm) {
        var xm;
        const {
          feet: Qm,
          heading: am,
          tuning: Xm
        } = mm, Om = Math.min(Math.max(mm.dt, 0), .1), {
          pose: nm,
          uG: gm,
          target: Ym
        } = this;
        if (this.started && Om > 0) {
          const mm = Math.hypot(Qm[0] - this.lastFeet[0], Qm[1] - this.lastFeet[1], Qm[2] - this.lastFeet[2]);
          this.speed += (mm / Om - this.speed) * Math.min(Om / .15, 1)
        }
        this.lastFeet[0] = Qm[0], this.lastFeet[1] = Qm[1], this.lastFeet[2] = Qm[2];
        const cm = this.speed > .3;
        this.stillS = cm ? 0 : this.stillS + Om;
        const Km = this.stillS >= .6 && !this.tricking(Xm) ? "perched" : "flying";
        "flying" === Km && "perched" === nm.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += Om, this.stepTrick(Xm, "flying" === Km && cm && this.sinceTakeOffS >= .4, Om), nm.mode = Km, nm.moving = cm;
        const ym = Math.sin(am),
          em = Math.cos(am);
        "perched" === Km ? (Lm(Ym, Qm, Xm.perchOffset, ym, em), Ym[1] += mm.headTopY - Qm[1]) : (Lm(Ym, Qm, Xm.followOffset, ym, em), Ym[1] += function(mm, xm) {
          return mm.bobAmplitude * Math.sin(2 * Math.PI * mm.bobHz * xm)
        }(Xm, mm.timeS));
        const {
          pos: Fm
        } = nm, bm = Math.hypot(Ym[0] - Fm[0], Ym[1] - Fm[1], Ym[2] - Fm[2]);
        if (!this.started || bm > 8 || "perched" === Km && (this.perchLocked || bm < .05)) this.perchLocked = this.started && "perched" === Km, Fm[0] = Ym[0], Fm[1] = Ym[1], Fm[2] = Ym[2], gm[0] = gm[1] = gm[2] = 0;
        else {
          const mm = Xm.followStiffness;
          for (let xm = 0; xm < 3; xm++) gm[xm] += (mm * mm * (Ym[xm] - Fm[xm]) - 2 * mm * gm[xm]) * Om, Fm[xm] += gm[xm] * Om
        }
        const Vm = am + Xm.yawOffset;
        var Dm;
        return this.started ? nm.yaw += ((Dm = Vm - nm.yaw) - 2 * Math.PI * Math.round(Dm / (2 * Math.PI))) * Math.min(8 * Om, 1) : nm.yaw = Vm, this.started = !0, nm.seated = "perched" === Km && this.perchLocked, nm.clip = null === (xm = Xm.clips) || void 0 === xm ? void 0 : xm[this.Gm(Km, Xm)], nm
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
      }
      tricking(mm) {
        return void 0 !== mm.trick && this.trickS < mm.trick.lengthS
      }
      stepTrick(mm, xm, Qm) {
        var am;
        this.trickS += Qm;
        const {
          trick: Xm
        } = mm;
        Xm && void 0 !== (null === (am = mm.clips) || void 0 === am ? void 0 : am.trick) && xm && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(Xm)), this.untilTrickS -= Qm, this.untilTrickS <= 0 && !this.tricking(mm) && (this.trickS = 0, this.untilTrickS = this.trickGap(Xm)))
      }
      trickGap(mm) {
        let {
          minGapS: xm,
          maxGapS: Qm
        } = mm;
        return xm + (Qm - xm) * this.random()
      }
      Gm(mm, xm) {
        return "perched" === mm ? this.perchLocked ? "perch" : "land" : this.tricking(xm) ? "trick" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function qm(mm, xm) {
      let Qm = Mm.h;
      for (const am of Wm) {
        const Xm = mm[am];
        if (void 0 === Xm) continue;
        const Om = (0, pm.b)(im[am], Xm);
        void 0 !== Om && Om > Qm && !zm((0, pm.b)(lm.b[am], Xm), xm) && (Qm = Om)
      }
      return (Qm - Mm.h) / 64
    }

    function zm(mm, xm) {
      var Qm;
      const am = null !== (Qm = null === mm || void 0 === mm ? void 0 : mm.attachments) && void 0 !== Qm ? Qm : [];
      return am.length > 0 && am.every((mm => {
        var Qm, am;
        return null !== (Qm = null === (am = mm.hideOnArmourPartsEquip) || void 0 === am ? void 0 : am.some(xm)) && void 0 !== Qm && Qm
      }))
    }

    function Lm(mm, xm, Qm, am, Xm) {
      const [Om, nm, gm] = Qm;
      mm[0] = xm[0] + Om * Xm + gm * am, mm[1] = xm[1] + nm, mm[2] = xm[2] - Om * am + gm * Xm
    }
    var Cm = Qm(55053);
    class Rm {
      constructor(mm, xm, Qm) {
        this.api = mm, this.wearer = xm, this.name = Qm, this.model = null, this.madeFrom = null, this.perchedWith = null, this.motion = new jm, this.trail = void 0, this.trailAllowed = !1, this.shown = !1, this.raised = 0, this.rise = 0, this.trail = new xx(mm, {
          local: !1
        })
      }
      update(mm) {
        var xm;
        const Qm = (0, Bm.l)(this.name);
        if (!Qm) return void this.dispose();
        if (!this.madeFrom || this.madeFrom.model === Qm.model && this.madeFrom.scale === Qm.scale || this.freeModel(), !this.model && (this.model = this.api.createCosmeticModel(Qm.model, Qm.scale), this.madeFrom = Qm, !this.model)) return this.trail.stop(), void this.raiseNametag(0);
        if (this.model.setOpacity(mm.opacity), !mm.petShown) return this.trail.update(this.trailOf(Qm, mm.opacity), null, 0), this.setShown(!1), this.raiseNametag(0), void this.motion.reset();
        const am = this.motion.step({
          dt: mm.dt,
          feet: mm.feet,
          heading: mm.heading,
          headTopY: mm.headTopY + this.rise,
          tuning: Qm,
          timeS: mm.timeS
        });
        this.model.setPose(am.pos, am.yaw + Math.PI), this.model.setClip(null !== (xm = am.clip) && void 0 !== xm ? xm : null);
        const Xm = am.seated && mm.onDrawnHead ? Qm : null;
        Xm !== this.perchedWith && (this.perchedWith = Xm, this.setPerch()), this.setShown(!0), this.raiseNametag(Qm.nametagRaise + this.rise), this.trail.update(this.trailOf(Qm, mm.opacity), "flying" === am.mode && am.moving ? am.pos : null, am.yaw)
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
      trailOf(mm, xm) {
        return this.trailAllowed && mm.trail ? mx(mm.trail, xm) : null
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
        const xm = this.perchedWith;
        var Qm;
        if (!xm) return void(null === (Qm = this.model) || void 0 === Qm || Qm.setPerch(null));
        const [am, Xm, Om] = xm.perchOffset;
        null === (mm = this.model) || void 0 === mm || mm.setPerch({
          Tm: this.wearer,
          offset: [am, Xm + this.rise, Om],
          yaw: xm.yawOffset
        })
      }
      setShown(mm) {
        this.model && mm !== this.shown && (this.shown = mm, this.model.setVisible(mm))
      }
    }
    const Hm = new WeakMap;

    function mx(mm, xm) {
      if (xm >= 1) return mm;
      let Qm = Hm.get(mm);
      Qm || (Qm = new Map, Hm.set(mm, Qm));
      let am = Qm.get(xm);
      return am || (am = {
        particles: (0, Cm.g)(mm.particles, xm),
        offset: mm.offset
      }, Qm.set(xm, am)), am
    }
    class xx {
      constructor(mm, xm) {
        this.api = mm, this.opts = xm, this.particles = null, this.madeFrom = null, this.half = [0, 0, 0], this.emitting = !1, this.centre = [0, 0, 0]
      }
      update(mm, xm, Qm) {
        let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== xm;
        if (mm !== this.madeFrom && this.stop(), !mm) return;
        const Xm = am && null !== xm;
        if (xm) {
          const {
            centre: am
          } = this;
          if (Lm(am, xm, mm.offset, Math.sin(Qm), Math.cos(Qm)), this.particles) this.particles.moveTo(am, this.half);
          else if (Xm) {
            const xm = (0, Cm.d)(mm);
            this.half = xm.half, this.particles = this.api.createParticles({
              ...xm.opts,
              isLocal: this.opts.local
            }, {
              pos: am,
              half: xm.half
            }), this.madeFrom = mm, this.emitting = !0
          }
        }
        this.particles && Xm !== this.emitting && (this.emitting = Xm, this.particles.setEmitRate(Xm ? mm.particles.emitRate : 0))
      }
      stop() {
        var mm;
        null === (mm = this.particles) || void 0 === mm || mm.stop(), this.particles = null, this.madeFrom = null
      }
    }
    class Qx {
      constructor(mm, xm) {
        this.name = xm, this.particles = void 0, this.particles = new xx(mm, {
          local: !0
        })
      }
      update(mm) {
        const xm = (0, Bm.i)(this.name),
          Qm = null !== xm && mm.auraShown;
        this.particles.update(xm && mx(xm, mm.opacity), mm.placed ? mm.feet : null, mm.heading, Qm)
      }
      stop() {
        this.particles.stop()
      }
    }
    const ax = .25,
      Xx = 48,
      Ox = 4,
      nx = 24,
      gx = 12,
      Yx = 12,
      vx = .6,
      cx = 1 / Im.g.playerEyeToHeightRatio;

    function Kx(mm, xm, Qm) {
      const am = mm.filter((mm => mm[xm] <= Xx));
      return am.sort(((mm, Qm) => mm[xm] - Qm[xm])), new Set(am.slice(0, Qm).map((mm => mm.id)))
    }

    function yx() {
      let mm;
      const xm = new Map;
      let Qm = 0,
        am = 0;
      const Xm = [0, 0, 0],
        Om = (0, Em.f)();
      let nm = !1,
        gm = 0;
      const Ym = {
        feet: Xm,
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

      function cm(mm) {
        var xm, Qm;
        null === (xm = mm.pet) || void 0 === xm || xm.dispose(), null === (Qm = mm.aura) || void 0 === Qm || Qm.stop()
      }

      function Km(xm, Qm) {
        var am, Om;
        const {
          id: nm
        } = xm, cm = mm.readDrawnPosition(nm, Xm) ? mm.getDrawnHeading(nm) : null, Km = null === cm ? null : mm.getDrawnEyeHeight(nm);
        Ym.placed = null !== cm && null !== Km, Ym.petShown = !1, Ym.auraShown = !1;
        let ym = !1;
        if (null !== cm && null !== Km) {
          const am = Qm.cameraPosition;
          Ym.heading = cm, Ym.headTopY = Xm[1] + Km * cx;
          const Om = mm.isAlive(nm);
          if (ym = Om && mm.isLocalPlayer(nm) && Math.hypot(am[0] - Xm[0], am[1] - Xm[1] - Km, am[2] - Xm[2]) < vx, Ym.onDrawnHead = !ym, ym) Ym.heading = Qm.cameraHeading, Ym.petShown = null !== xm.pet && mm.showOwnInFirstPerson(xm.pet.name), Ym.auraShown = null !== xm.aura && mm.showOwnInFirstPerson(xm.aura.name);
          else {
            const Qm = Om && mm.isEntityDrawn(nm);
            Ym.petShown = Qm, Ym.auraShown = Qm, Qm && (xm.opacity = mm.getServerOpacity(nm))
          }
        }
        Ym.opacity = ym ? 1 : xm.opacity, null === (am = xm.pet) || void 0 === am || am.update(Ym), null === (Om = xm.aura) || void 0 === Om || Om.update(Ym), gm += (xm.pet && Ym.petShown ? 1 : 0) + (xm.aura && Ym.auraShown ? 1 : 0)
      }
      return {
        onCreate(xm) {
          mm = xm
        },
        onAfterRender(ym, em) {
          const Fm = ym / 1e3;
          am += Fm, Qm -= Fm, Qm <= 0 && (Qm = ax, function(Qm) {
            const am = [];
            (0, Em.e)(Om);
            for (const nm of mm.getPlayerIds()) {
              const gm = mm.getPlayerCosmetics(nm);
              if (!gm || !mm.readDrawnPosition(nm, Xm)) continue;
              const Ym = (0, Bm.e)(gm, "pet"),
                cm = (0, Bm.e)(gm, "aura"),
                Km = Math.hypot(Xm[0] - Qm[0], Xm[1] - Qm[1], Xm[2] - Qm[2]);
              if (Km <= Xx && mm.isAlive(nm) && (mm.isLocalPlayer(nm) || mm.isEntityDrawn(nm)) && (0, Em.m)(Om, gm, null !== cm, null !== Ym), null === Ym && null === cm) continue;
              const ym = xm.get(nm);
              am.push({
                id: nm,
                pet: Ym,
                aura: cm,
                rise: null === Ym ? 0 : qm(gm, (xm => mm.isArmourPartWorn(nm, xm))),
                petDist: null === Ym ? 1 / 0 : Km - (null !== ym && void 0 !== ym && ym.pet ? Ox : 0),
                auraDist: null === cm ? 1 / 0 : Km - (null !== ym && void 0 !== ym && ym.aura ? Ox : 0)
              })
            }
            const gm = Kx(am, "petDist", nx),
              Ym = mm.particlesEnabled(),
              Km = Ym ? Kx(am, "auraDist", gx) : new Set,
              ym = Ym ? Kx(am.filter((mm => {
                var xm;
                return null !== mm.pet && gm.has(mm.id) && void 0 !== (null === (xm = (0, Bm.l)(mm.pet)) || void 0 === xm ? void 0 : xm.trail)
              })), "petDist", Yx) : new Set,
              em = new Set;
            for (const {
                id: Xm,
                pet: Om,
                aura: nm,
                rise: cm
              }
              of am) {
              var Fm, bm, Vm, Dm, um;
              const Qm = null !== (Fm = xm.get(Xm)) && void 0 !== Fm ? Fm : {
                  id: Xm,
                  pet: null,
                  aura: null,
                  opacity: 1
                },
                am = gm.has(Xm) ? Om : null,
                Ym = Km.has(Xm) ? nm : null;
              var Pm, tm, Jm;
              (null === (bm = Qm.pet) || void 0 === bm ? void 0 : bm.name) !== am ? (null === (Pm = Qm.pet) || void 0 === Pm || Pm.dispose(), Qm.pet = null === am ? null : new Rm(mm, Xm, am)) : null === (tm = Qm.pet) || void 0 === tm || tm.refreshNametag(), null === (Vm = Qm.pet) || void 0 === Vm || Vm.wearOver(cm), null === (Dm = Qm.pet) || void 0 === Dm || Dm.allowTrail(ym.has(Xm)), (null === (um = Qm.aura) || void 0 === um ? void 0 : um.name) !== Ym && (null === (Jm = Qm.aura) || void 0 === Jm || Jm.stop(), Qm.aura = null === Ym ? null : new Qx(mm, Ym)), (Qm.pet || Qm.aura) && (xm.set(Xm, Qm), em.add(Xm))
            }
            for (const [mm, Xm] of xm) em.has(mm) || (cm(Xm), xm.delete(mm));
            nm = !0
          }(em.cameraPosition)), Ym.dt = Fm, Ym.timeS = am, gm = 0;
          for (const mm of xm.values()) Km(mm, em);
          nm && (nm = !1, (0, Em.j)(Om, gm))
        },
        onClose() {
          for (const mm of xm.values()) cm(mm);
          xm.clear()
        }
      }
    }
    var ex = Qm(13504),
      Fx = Qm(10442),
      bx = Qm(65755),
      Vx = Qm(10542),
      Dx = Qm(1567),
      ux = Qm(2670),
      Px = Qm(16),
      tx = Qm(2724),
      Jx = Qm(1851),
      Ax = Qm(42761),
      Zx = Qm(2662),
      kx = Qm(1700),
      ox = Qm(23),
      Sx = Qm(32);
    const Tx = 10,
      rx = "glassJoinCount",
      dx = "glassCrouchTipSeen",
      sx = 5e3,
      Gx = 2e3,
      fx = 3,
      hx = 3e5;
    let Ux = !1,
      Nx = null,
      wx = !1,
      Ix = 0;

    function Ex() {
      return Ux || !0 !== Sx.f.getItem(dx) || (Ux = !0), Ux
    }

    function Bx() {
      Ux = !0, Sx.f.setItem(dx, !0)
    }

    function px(mm) {
      Ex() || ("separate" !== mm ? (Nx ??= Number(Sx.f.getItem(rx)) || 0, Nx < Tx && (Nx++, Sx.f.setItem(rx, Nx)), Nx < Tx || wx || !1 === tx.d.values.canCrouch || lx() || (wx = !0, (0, kx.o)(Dx.D, {
        maxAgeMs: hx
      }).then((mm => {
        !0 !== mm || Ex() || lx() ? wx = !1 : function() {
          if (function() {
              if (Px.e.get("isTouchScreen")) return ox.k.LK("showBottomMessage", {
                message: [{
                  translationKey: "glassTip:crouchTouch"
                }],
                timeoutLength: sx,
                type: "Warning",
                raised: !0
              }), (0, Ax.c)(sx), !0;
              const mm = function() {
                var mm;
                if ((0, Jx.k)()) return "";
                const xm = null === (mm = Zx.t.crouch) || void 0 === mm ? void 0 : mm.find((mm => !(0, ux.h)(mm) && "ControlLeft" !== mm && "ControlRight" !== mm));
                return (0, Zx.k)(null !== xm && void 0 !== xm ? xm : (0, Zx.m)("crouch"))
              }();
              return ox.k.LK("showBottomMessage", {
                message: [mm ? {
                  translationKey: "glassTip:crouchKey",
                  params: {
                    key: mm
                  }
                } : {
                  translationKey: "glassTip:crouch"
                }],
                timeoutLength: sx,
                type: "Warning"
              }), !1
            }()) {
            const mm = (0, ox.n)("showBottomMessage", (() => {
                clearTimeout(xm), mm(), (0, Ax.c)(0)
              })),
              xm = setTimeout(mm, sx)
          }
          const mm = (0, ox.n)("showBottomMessage", (() => {
              clearTimeout(xm), mm(), Ix++, Ix >= fx && Bx(), wx = !1
            })),
            xm = setTimeout((() => {
              mm(), lx() || Bx(), wx = !1
            }), Gx)
        }()
      })))) : Bx())
    }

    function lx() {
      return Px.e.get("isUiHiddenByCamera") || Px.e.get("isUiHiddenByPostMatch")
    }

    function Mx(mm) {
      let xm;
      return {
        onCreate(mm) {
          xm = mm
        },
        onPlayerChangeBlock(Qm, am, Xm, Om, nm, gm) {
          if (Qm !== mm || !(gm in Fx.k)) return;
          const Ym = (0, Fx.l)(gm);
          if (void 0 === (0, bx.u)(Ym) || 0 !== (0, bx.h)(Ym)) return;
          const cm = (0, bx.c)(Ym),
            Km = (0, bx.g)(Ym);
          if (0 === (cm & Km)) return void px("separate");
          Vx.h.some(((mm, Qm) => {
            let [nm, gm, ym] = mm;
            const em = xm.getBlockId(am + nm, Xm + gm, Om + ym);
            return 0 !== (cm & Km & 1 << Qm) && (0, bx.y)(Ym, em) && 0 !== ((0, bx.c)(em) & 1 << (0, Vx.l)(Qm))
          })) && px("joined")
        }
      }
    }
    var ix = Qm(65763),
      Wx = Qm(65767),
      jx = Qm(42992);
    const qx = "worldBuilderSelection";
    var zx = Qm(65780),
      Lx = Qm(65784);
    const Cx = .06,
      Rx = .02,
      Hx = {
        rgb: [1, 1, 1],
        alpha: .8,
        onTop: !0
      },
      mQ = {
        rgb: [1, 1, 1],
        alpha: .06
      },
      xQ = (zx.i + Rx) / zx.i,
      QQ = (0, zx.c)().map((mm => {
        let [xm, Qm, am, Xm, Om, nm] = mm;
        return [xm * xQ, Qm * xQ, am * xQ, Xm * xQ, Om * xQ, nm * xQ]
      })),
      aQ = [{
        rgb: [1, .45, .35],
        alpha: zx.m
      }, {
        rgb: [.35, .65, 1],
        alpha: zx.m
      }];

    function XQ() {
      let mm, xm = [];
      const Qm = [null, null];

      function Xm(xm, am) {
        const Xm = Qm[xm];
        null !== Xm ? mm.setGameMesh(Xm, am ? {
          anchor: am,
          visible: !0
        } : {
          visible: !1
        }) : am && (Qm[xm] = (0, Lx.s)(mm, QQ, aQ[xm], am))
      }
      return {
        onCreate(xm) {
          mm = xm
        },
        onReceivedMessageFromServer(Qm, Om) {
          Qm === qx && function(Qm) {
            let [Om, nm] = Qm;
            for (const am of xm) mm.disposeGameMesh(am);
            if (xm = [], Om && nm) {
              const {
                low: Qm,
                high: Xm
              } = (0, am.xb)(Om, nm), gm = [Xm[0] + 1, Xm[1] + 1, Xm[2] + 1], Ym = [(Qm[0] + gm[0]) / 2, (Qm[1] + gm[1]) / 2, (Qm[2] + gm[2]) / 2], cm = [gm[0] - Qm[0] + 2 * Rx, gm[1] - Qm[1] + 2 * Rx, gm[2] - Qm[2] + 2 * Rx];
              xm = [(0, Lx.r)(mm, [
                [Ym, cm]
              ], mQ), (0, Lx.r)(mm, (0, Lx.u)(Qm, gm, Cx), Hx)]
            }
            Xm(0, Om), Xm(1, (0, jx.e)(Om, nm) ? null : nm)
          }(Om)
        }
      }
    }

    function OQ(mm, xm, Qm, am) {
      return {
        cosmeticCompanions: yx(),
        dialogue: Jm(am.localPlayerId),
        fishing: um(am.localPlayerId),
        furnaceSmoke: wm(),
        glassCrouchTip: Mx(am.localPlayerId),
        ironChest: Xm(),
        lavaParticles: (0, Wx.d)(am.localPlayerId),
        localBlockBroken: (0, ex.d)(),
        magnetLoot: (0, ix.c)(),
        worldBuilderSelection: XQ()
      }
    }

    function nQ(mm, xm) {
      for (const Xm of [mm, ...null !== xm && void 0 !== xm ? xm : []]) try {
        var Qm;
        null === Xm || void 0 === Xm || null === (Qm = Xm.onClose) || void 0 === Qm || Qm.call(Xm)
      } catch (am) {
        console.error("Error in client onClose callback", am)
      }
    }
  },
  65784: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Ym,
      i: () => nm,
      k: () => gm,
      o: () => cm,
      r: () => ym,
      s: () => em,
      u: () => Km
    });
    const am = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      Xm = [0, 1, 2, 0, 2, 3],
      Om = [4, 5];

    function nm(mm, xm, Qm, am, Xm) {
      for (let nm = 0; nm < 6; nm++) Om.includes(nm) === Xm && Fm(mm, xm, Qm, am, nm)
    }

    function gm(mm, xm, Qm, am) {
      for (let Xm = 0; Xm < 6; Xm++) Fm(mm, xm, Qm, am, Xm)
    }

    function Ym(mm, xm, Qm, am, Xm) {
      for (let Om = 0; Om < 3; Om++) {
        const [nm, Ym] = [(Om + 1) % 3, (Om + 2) % 3];
        for (const cm of [-1, 1])
          for (const Km of [-1, 1]) {
            const ym = [Qm[0], Qm[1], Qm[2]];
            ym[nm] += cm * am[nm] / 2, ym[Ym] += Km * am[Ym] / 2;
            const em = [Xm, Xm, Xm];
            em[Om] = am[Om] + Xm, gm(mm, xm, ym, em)
          }
      }
    }

    function cm(mm, xm, Qm, Om, nm) {
      for (let gm = 0; gm < 6; gm++)
        for (const Ym of [0, 1]) {
          const [cm, Km, ym] = [Ym + 2, Ym + 1, (Ym + 3) % 4], em = mm.length / 3;
          for (const [xm, Xm] of [
              [Ym, Km],
              [cm, Km],
              [cm, ym],
              [Ym, ym]
            ])
            for (let Ym = 0; Ym < 3; Ym++) {
              const cm = am[3 * (4 * gm + xm) + Ym],
                Km = am[3 * (4 * gm + Xm) + Ym];
              mm.push((cm + (Km - cm) * nm) * Om / 2 + Qm[Ym])
            }
          for (const mm of Xm) xm.push(em + mm)
        }
    }

    function Km(mm, xm, Qm) {
      const am = [xm[0] - mm[0], xm[1] - mm[1], xm[2] - mm[2]],
        Xm = [(mm[0] + xm[0]) / 2, (mm[1] + xm[1]) / 2, (mm[2] + xm[2]) / 2],
        Om = [];
      for (let nm = 0; nm < 3; nm++) {
        const gm = (nm + 1) % 3,
          Ym = (nm + 2) % 3;
        for (const cm of [mm[gm], xm[gm]])
          for (const Km of [mm[Ym], xm[Ym]]) {
            const mm = [0, 0, 0],
              xm = [Qm, Qm, Qm];
            mm[nm] = Xm[nm], xm[nm] = am[nm] + Qm, mm[gm] = cm, mm[Ym] = Km, Om.push([mm, xm])
          }
      }
      return Om
    }

    function ym(mm, xm, Qm) {
      const am = xm[0][0],
        Xm = [],
        Om = [];
      for (const [nm, Ym] of xm) gm(Xm, Om, [nm[0] - am[0], nm[1] - am[1], nm[2] - am[2]], Ym);
      return mm.createGameMesh({
        positions: Xm,
        indices: Om
      }, Qm, am)
    }

    function em(mm, xm, Qm, am) {
      const Xm = [],
        Om = [];
      for (const [nm, Ym, cm, Km, ym, em] of xm) gm(Xm, Om, [Km + .5, ym + .5, em + .5], [nm, Ym, cm]);
      return mm.createGameMesh({
        positions: Xm,
        indices: Om
      }, Qm, am)
    }

    function Fm(mm, xm, Qm, Om, nm) {
      let [gm, Ym, cm] = Qm, [Km, ym, em] = Om;
      const Fm = mm.length / 3;
      for (let Xm = 4 * nm; Xm < 4 * nm + 4; Xm++) mm.push(am[3 * Xm] * Km / 2 + gm, am[3 * Xm + 1] * ym / 2 + Ym, am[3 * Xm + 2] * em / 2 + cm);
      for (const am of Xm) xm.push(Fm + am)
    }
  },
  13504: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Om,
      e: () => Xm
    });
    var am = Qm(23);
    const Xm = "localBlockBroken";

    function Om() {
      return {
        onPlayerChangeBlock(mm, xm, Qm, Om, nm, gm) {
          "Air" === gm && am.k.LK(Xm)
        }
      }
    }
  },
  42992: (mm, xm, Qm) => {
    function am(mm, xm) {
      return null === mm || null === xm ? mm === xm : mm[0] === xm[0] && mm[1] === xm[1] && mm[2] === xm[2]
    }

    function Xm(mm) {
      return [mm[0] + .5, mm[1] + .5, mm[2] + .5]
    }
    Qm.d(xm, {
      c: () => Xm,
      e: () => am
    })
  },
  65755: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Fm,
      c: () => ym,
      g: () => em,
      h: () => bm,
      k: () => Dm,
      o: () => Vm,
      q: () => um,
      s: () => Pm,
      u: () => Km,
      v: () => tm,
      y: () => Jm
    });
    var am = Qm(10442),
      Xm = Qm(10542),
      Om = Qm(10546),
      nm = Qm(10555);
    let gm;

    function Ym(mm, xm, Qm) {
      return 64 * (mm - 1 + Number(mm === Om.n && void 0 !== Qm && (0, Om._)(xm, Qm))) + xm
    }

    function cm() {
      if (gm) return gm;
      let mm = 0;
      for (const Xm of Object.keys(am.k)) mm = Math.max(mm, am.k[Xm].id);
      const xm = {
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
        Qm = (mm, Qm, Xm, nm, gm, cm, Km) => {
          const ym = (0, am.l)(gm);
          xm.paneAxisOf[ym] = Xm, xm.paneRootOf[ym] = mm, Xm === Om.n && (xm.paneArmsOf[ym] = nm & Om.b), xm.paneSheetOf[ym] = null !== Km && void 0 !== Km ? Km : 0, xm.lookOf[ym] = Qm, cm && (xm.rootOf[ym] = mm, xm.maskOf[ym] = nm, xm.joinableOf[ym] = Xm === Om.n ? 0 : (0, Om.N)(Xm));
          let em = xm.paneVariants.get(mm);
          em || (em = [], xm.paneVariants.set(mm, em)), em[Ym(Xm, nm, Km)] = ym
        },
        cm = (mm, xm, am, Xm, nm) => {
          const gm = (0, Om.Q)(am);
          for (const Ym of (0, Om.$)(am) ? [gm, (0, Om.hb)(gm)] : [(0, Om.L)(am)]) Qm(mm, xm, Om.n, am, (0, Om.Y)(Xm, Om.n, am, Ym), nm, Ym)
        };
      for (const nm of Object.keys(am.k)) {
        const mm = am.k[nm];
        if (Number.isNaN(Number(nm)) && "" === mm.meta.metaStr)
          if ((0, Xm.s)(nm, am.k)) {
            const gm = [];
            for (let Qm = 0; Qm <= Xm.b; Qm++) {
              const Om = (0, am.l)((0, Xm.o)(nm, Qm));
              gm.push(Om), xm.rootOf[Om] = mm.id, xm.maskOf[Om] = Qm, xm.joinableOf[Om] = Xm.b, Om !== mm.id && 0 !== Qm && (xm.lookOf[Om] = mm.id)
            }
            xm.variants.set(mm.id, gm);
            const Ym = (0, am.l)((0, Om.U)(nm), !0);
            if (null !== Ym) {
              for (const xm of [Om.i, Om.f])
                for (const am of (0, Om.T)(xm)) Qm(Ym, mm.id, xm, am, (0, Om.Y)((0, Om.U)(nm), xm, am), !0, xm);
              for (const xm of Om.l)
                for (const Qm of Om.r) cm(Ym, mm.id, xm | Qm, (0, Om.U)(nm), !0)
            }
          } else if ((0, Om.bb)(nm)) {
          const xm = (0, Om.U)(nm),
            Xm = (0, am.l)(xm, !0);
          if (null !== Xm) {
            for (const am of [Om.i, Om.f]) Qm(Xm, mm.id, am, 0, (0, Om.kb)(xm, am), !1, am);
            for (const Qm of Om.l) cm(Xm, mm.id, Qm, xm, !1)
          }
        }
      }
      for (const Om of Object.keys(am.k)) {
        var Km;
        const mm = am.k[Om];
        if (!Number.isNaN(Number(Om)) || !0 !== mm.connectedTexture || !((0, nm.o)(Om) in am.k)) continue;
        const Qm = (0, nm.m)(null !== (Km = mm.texturePerSide) && void 0 !== Km ? Km : []),
          gm = [];
        for (let Ym = 0; Ym < 16; Ym++) {
          const cm = (0, nm.n)(Qm, Ym),
            Km = (0, am.l)((0, nm.p)(Om, cm, Qm));
          gm[cm] = Km, xm.rootOf[Km] = mm.id, xm.maskOf[Km] = cm, xm.joinableOf[Km] = Xm.b & ~Qm, xm.fixedOf[Km] = Qm
        }
        xm.variants.set(mm.id, gm)
      }
      return gm = xm, xm
    }

    function Km(mm) {
      return cm().rootOf[mm] || void 0
    }

    function ym(mm) {
      var xm;
      return null !== (xm = cm().maskOf[mm]) && void 0 !== xm ? xm : -1
    }

    function em(mm) {
      var xm;
      return null !== (xm = cm().joinableOf[mm]) && void 0 !== xm ? xm : 0
    }

    function Fm(mm) {
      var xm;
      return null !== (xm = cm().fixedOf[mm]) && void 0 !== xm ? xm : 0
    }

    function bm(mm) {
      var xm;
      return null !== (xm = cm().paneAxisOf[mm]) && void 0 !== xm ? xm : 0
    }

    function Vm(mm) {
      return cm().paneRootOf[mm] || void 0
    }

    function Dm(mm) {
      var xm;
      return null !== (xm = cm().paneArmsOf[mm]) && void 0 !== xm ? xm : 0
    }

    function um(mm) {
      return cm().paneSheetOf[mm] || void 0
    }

    function Pm(mm, xm, Qm, am) {
      var Xm;
      if (xm === Om.n && (0, Om.$)(Qm) && void 0 === am) throw new Error(`The L of ${mm} with joins ${Qm} needs its sheet`);
      const nm = 0 === (Qm & ~(xm === Om.n ? 63 : (0, Om.N)(xm))) ? null === (Xm = cm().paneVariants.get(mm)) || void 0 === Xm ? void 0 : Xm[Ym(xm, Qm, am)] : void 0;
      if (void 0 === nm) throw new Error(`No glass pane variant of ${mm} across ${xm} with joins ${Qm}`);
      return nm
    }

    function tm(mm, xm) {
      const Qm = Km(mm),
        am = bm(mm);
      if (void 0 === Qm) throw new Error(`${mm} is no connected glass`);
      return 0 === am ? function(mm, xm) {
        var Qm;
        const am = null === (Qm = cm().variants.get(mm)) || void 0 === Qm ? void 0 : Qm[xm];
        if (void 0 === am) throw new Error(`No connected glass variant of ${mm} with joins ${xm}`);
        return am
      }(Qm, xm) : Pm(Qm, am, xm, um(mm))
    }

    function Jm(mm, xm) {
      const Qm = Km(mm),
        am = bm(mm);
      return void 0 !== Qm && am !== Om.n && Km(xm) === Qm && bm(xm) === am
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);