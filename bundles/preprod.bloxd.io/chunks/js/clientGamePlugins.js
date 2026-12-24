export const id = 36;
export const ids = [36];
export const modules = {
  42344: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => li,
      e: () => Gi
    });
    var ei = Ui(80),
      Ri = Ui(31),
      Wi = Ui(1928);
    const mi = "crouchKeyHint";

    function li(ii) {
      Ri.h.dS(mi, ii)
    }

    function Gi() {
      const [ii, ui] = (0, ei.useState)(!1), Ui = (0, ei.useRef)(null);
      return (0, Wi.h)("crouchKeyHint", (ii => {
        null !== Ui.current && clearTimeout(Ui.current), ui(ii > 0), Ui.current = ii > 0 ? setTimeout((() => {
          ui(!1)
        }), ii) : null
      })), (0, ei.useEffect)((() => () => {
        null !== Ui.current && clearTimeout(Ui.current)
      }), []), ii
    }
  },
  65265: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Ii,
      e: () => ei,
      f: () => li,
      j: () => Ri,
      m: () => mi
    });
    const ei = 1.001,
      Ri = .501,
      Wi = .025,
      mi = .75;
    const li = .08,
      Gi = 4;

    function Ii() {
      const ii = Ri,
        ui = Wi,
        Ui = ii - ui / 2,
        ei = (2 * ii - 2 * ui) / (2 * Gi - 1),
        mi = [];
      for (const Ri of [-Ui, Ui])
        for (const Wi of [-Ui, Ui])
          for (let Ui = 0; Ui < Gi; Ui++) {
            const li = -ii + ui + ei * (2 * Ui + .5);
            mi.push([ei, ui, ui, li, Ri, Wi]), mi.push([ui, ei, ui, Ri, li, Wi]), mi.push([ui, ui, ei, Ri, Wi, li])
          }
      for (const Ri of [-Ui, Ui])
        for (const ii of [-Ui, Ui])
          for (const ei of [-Ui, Ui]) mi.push([ui, ui, ui, Ri, ii, ei]);
      return mi
    }
  },
  54722: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Wi,
      c: () => mi
    });
    var ei = Ui(3983);

    function Ri(ii) {
      return void 0 === ii ? void 0 : [ii[0], ii[1], ii[2]]
    }

    function Wi(ii) {
      const ui = ii.particles;
      return {
        opts: {
          texture: ui.texture,
          capacity: ui.capacity,
          minLifeTime: ui.minLifeTime,
          maxLifeTime: ui.maxLifeTime,
          minSize: ui.minSize,
          maxSize: ui.maxSize,
          minEmitPower: ui.minEmitPower,
          maxEmitPower: ui.maxEmitPower,
          emitRate: ui.emitRate,
          gravity: Ri(ui.gravity),
          dir1: Ri(ui.dir1),
          dir2: Ri(ui.dir2),
          colorGradients: ui.colorGradients,
          blendMode: ui.blendMode
        },
        half: [ui.width / 2, ui.height / 2, ui.depth / 2]
      }
    }

    function mi(ii, ui) {
      const Ui = Ui => {
        switch (ii.blendMode) {
          case ei.d.OneOne:
            return [Ui[0] * ui, Ui[1] * ui, Ui[2] * ui, Ui[3]];
          case ei.d.Multiply:
            return [255 - (255 - Ui[0]) * ui, 255 - (255 - Ui[1]) * ui, 255 - (255 - Ui[2]) * ui, Ui[3]];
          default:
            return [Ui[0], Ui[1], Ui[2], Ui[3] * ui]
        }
      };
      return {
        ...ii,
        colorGradients: ii.colorGradients.map((ii => ({
          ...ii,
          minColor: Ui(ii.minColor),
          ...ii.maxColor && {
            maxColor: Ui(ii.maxColor)
          }
        })))
      }
    }
  },
  8190: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => vi,
      g: () => Si
    });
    var ei = Ui(8195),
      Ri = Ui(22);
    const Wi = .25,
      mi = .85,
      li = .02,
      Gi = .01;

    function Ii(ii, ui, Ui, ei, Ri, Wi, li) {
      const {
        waveform: Gi,
        pitchHz: Ii,
        attackMs: vi,
        releaseMs: Si,
        lowpassHz: Pi
      } = Ui, Di = Ri + ei.durationMs / 1e3, Zi = Ii * 2 ** (ei.semitones / 12), Xi = ii.createOscillator();
      Xi.type = Gi, Xi.frequency.setValueAtTime(Zi, Ri), Xi.frequency.exponentialRampToValueAtTime(Zi * 2 ** (ei.glideSemitones / 12), Di);
      const Qi = Ri + Math.min(vi, ei.durationMs) / 1e3,
        zi = ii.createGain();
      zi.gain.setValueAtTime(0, Ri), zi.gain.linearRampToValueAtTime(Wi, Qi), zi.gain.linearRampToValueAtTime(Wi * mi, Math.max(Qi, Di - Si / 1e3)), zi.gain.linearRampToValueAtTime(0, Di);
      const Yi = [Xi];
      if (null !== Pi) {
        const ui = ii.createBiquadFilter();
        ui.type = "lowpass", ui.frequency.value = Pi, Yi.push(ui)
      }
      Yi.push(zi, ui);
      for (let mi = 1; mi < Yi.length; mi++) Yi[mi - 1].connect(Yi[mi]);
      return Xi.onended = () => {
        for (const ii of Yi.slice(0, -1)) ii.disconnect();
        li()
      }, Xi.start(Ri), Xi.stop(Di), Xi
    }

    function vi(ii, ui, Ui, ei, Ri, mi) {
      if (0 === ei.length) return mi(), () => {};
      const vi = Wi * Ui.volume * Ri,
        Si = ii.createGain();
      Si.connect(ui);
      const Pi = ii.currentTime + li,
        Di = new Set;
      for (const Wi of ei) {
        const ui = Ii(ii, Si, Ui, Wi, Pi + Wi.atMs / 1e3, vi * Wi.level, (() => {
          Di.delete(ui), 0 === Di.size && (Si.disconnect(), mi())
        }));
        Di.add(ui)
      }
      return () => {
        const ui = ii.currentTime;
        Si.gain.setTargetAtTime(0, ui, Gi);
        for (const ii of Di) try {
          ii.stop(ui + 5 * Gi)
        } catch {}
      }
    }

    function Si(ii, ui) {
      var Ui;
      const Wi = ei.Howler.ctx,
        mi = ei.Howler.masterGain;
      if (!Wi || !mi || !Ri.c.get("soundOnFromAd")) return () => {};
      const li = ei.Howler;
      return null === (Ui = li._autoResume) || void 0 === Ui || Ui.call(li), vi(Wi, mi, ii, ui, Ri.c.get("soundVolume"), (() => {
        var ii;
        null === (ii = li._autoSuspend) || void 0 === ii || ii.call(li)
      }))
    }
  },
  65243: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      closeClientGame: () => dU,
      createDefaultClientPlugins: () => YU
    });
    var ei = Ui(171);

    function Ri() {
      let ii;
      return {
        onCreate(ui) {
          ii = ui
        },
        altVetoBlocks: ["Iron Chest"],
        onPlayerAttemptAltAction(ui, Ui, Ri, Wi, mi, li) {
          var Gi, Ii;
          if ("Iron Chest" !== ii.getMetaInfo(mi).rootName) return;
          if (!ii.hasEffect(ui, "Thief")) return;
          const vi = ii.getBlockData(Ui, Ri, Wi);
          return ii.getPlayerDbId(ui) !== (null === vi || void 0 === vi || null === (Gi = vi.persisted) || void 0 === Gi || null === (Ii = Gi.shared) || void 0 === Ii ? void 0 : Ii.ownerDbId) ? (ii.sendMessage(ui, [{
            str: {
              translationKey: "ironChest:thievesCannotOpen"
            },
            style: {
              color: ei.v.redUiText
            }
          }]), "preventAction") : void 0
        }
      }
    }
    var Wi = Ui(3983),
      mi = Ui(780);
    const li = 8.4,
      Gi = 1e-4,
      Ii = .15,
      vi = .04,
      Si = [.12, .04, .12],
      Pi = 26,
      Di = {
        texture: "fishingFishSilhouette",
        mipmaps: !1,
        capacity: 1,
        minLifeTime: Gi,
        maxLifeTime: Gi,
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
        blendMode: Wi.d.Standard
      },
      Zi = {
        texture: "bubble",
        mipmaps: !1,
        capacity: 96,
        minLifeTime: .3,
        maxLifeTime: .65,
        minSize: .08,
        maxSize: .19,
        minEmitPower: .2,
        maxEmitPower: .55,
        emitRate: Pi,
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
        blendMode: Wi.d.Standard
      },
      Xi = [0, 0, 0],
      Qi = [0, 0, 0];

    function zi(ii) {
      const ui = new Map;
      let Ui = null;

      function ei(ii) {
        var ui, Ui;
        null === (ui = ii.bubbles) || void 0 === ui || ui.stop(), null === (Ui = ii.fish) || void 0 === Ui || Ui.stop()
      }

      function Ri(Ui) {
        if (!Ui.readDrawnPosition(ii, Qi)) {
          for (const ii of ui.values()) {
            var ei;
            null === (ei = ii.bubbles) || void 0 === ei || ei.setEmitRate(0)
          }
          return
        }
        const Ri = performance.now();
        for (const [ii, mi] of ui) {
          var Wi;
          if (null === (Wi = mi.bubbles) || void 0 === Wi || Wi.setEmitRate(0), !Ui.readDrawnPosition(ii, Xi)) continue;
          if (!((Xi[0] - Qi[0]) ** 2 + (Xi[1] - Qi[1]) ** 2 + (Xi[2] - Qi[2]) ** 2 < 900)) continue;
          const ui = Math.max(0, mi.biteAt - Ri),
            ei = mi.approachDurationMs > 0 ? Math.min(1, 1 - ui / mi.approachDurationMs) : 1,
            Gi = (mi.approachDurationMs - ui) / 1e3,
            zi = mi.phase + .25 * Math.sin(1.7 * Gi + mi.phase),
            Yi = Math.min(mi.approachDurationMs / 3e3 * 2.8, li) * (1 - ei) * (1 + .15 * Math.sin(2.1 * Gi + mi.phase)),
            di = Math.min(1, 4 * (1 - ei)),
            si = (.45 * Math.sin(4.1 * Gi + mi.phase) + .18 * Math.sin(9.7 * Gi + 2 * mi.phase)) * di,
            Oi = Xi[0] + Math.cos(zi) * Yi - Math.sin(zi) * si,
            ti = Math.ceil(mi.surfaceY),
            Ti = Xi[2] + Math.sin(zi) * Yi + Math.cos(zi) * si,
            {
              fishAt: qi,
              bubblesAt: gi
            } = mi;
          qi[0] = gi[0] = Oi, qi[1] = ti + Ii, gi[1] = ti + vi, qi[2] = gi[2] = Ti, mi.fish ??= Ui.createParticles(Di, {
            pos: qi
          }), mi.fish.moveTo(qi), mi.fish.emit(1), mi.bubbles ??= Ui.createParticles(Zi, {
            pos: gi,
            half: Si
          }), mi.bubbles.moveTo(gi), mi.bubbles.setEmitRate(Pi + 32 * (.5 + .5 * Math.sin(9 * Gi + mi.phase)) ** 4 + 13 * ei)
        }
      }
      return {
        onCreate(ii) {
          Ui = ii
        },
        onAfterRender() {
          Ui && Ri(Ui)
        },
        onClose() {
          for (const ii of ui.values()) ei(ii);
          ui.clear(), Ui = null
        },
        onReceivedMessageFromServer(ii, Ui) {
          if (ii !== mi.C) return;
          const {
            hookId: Ri,
            waiting: Wi
          } = Ui;
          if (Wi) ui.has(Ri) || ui.set(Ri, {
            bubbles: null,
            fish: null,
            fishAt: [0, 0, 0],
            bubblesAt: [0, 0, 0],
            biteAt: performance.now() + Wi.remainingMs,
            approachDurationMs: Wi.durationMs,
            surfaceY: Wi.surfaceY,
            phase: Math.random() * Math.PI * 2
          });
          else {
            const ii = ui.get(Ri);
            ii && ei(ii), ui.delete(Ri)
          }
        }
      }
    }
    var Yi = Ui(8190),
      di = Ui(8176);

    function si(ii) {
      let ui, Ui = null,
        ei = null;
      const Ri = () => {
        var ii;
        null === (ii = ei) || void 0 === ii || ii(), ei = null
      };
      return {
        onCreate(ei) {
          ui = ei, Ui = ui.getClientOption(ii, "dialogue")
        },
        onAfterRender() {
          if (!ui) return;
          const Wi = ui.getClientOption(ii, "dialogue");
          if (Wi === Ui) return;
          if (Ui = Wi, Ri(), !Wi || !1 === Wi.animateIn) return;
          const {
            plan: mi,
            synth: li
          } = (0, di.c)(Wi);
          li && (ei = (0, Yi.g)(li, mi.blips))
        },
        onClose: Ri
      }
    }
    var Oi = Ui(10123),
      ti = Ui(65245);
    const Ti = [
        [-.3125, -.25],
        [.3125, -.25],
        [.3125, .25],
        [-.3125, .25]
      ],
      qi = [0, 1 / 3, 1, 1 / 3, 1, 0, 0, 0],
      gi = [0, 1, 2, 0, 2, 3];

    function ri(ii, ui, Ui) {
      var ei;
      let [Ri, Wi, mi] = ui;
      if (ii.hasPackModel("Furnace")) return null;
      const li = ((null !== (ei = ii.getMetaInfo(Ui).rot) && void 0 !== ei ? ei : 1) - 1) * Math.PI / 2,
        Gi = Math.PI + li,
        Ii = Math.cos(Gi),
        vi = Math.sin(Gi),
        Si = [];
      for (const [Zi, Xi] of Ti) Si.push(Zi * Ii, Xi, -Zi * vi);
      const Pi = {
          positions: Si,
          indices: gi,
          uvs: qi
        },
        Di = [Ri + .5 + .51 * Math.sin(li), Wi + .375, mi + .5 + .51 * Math.cos(li)];
      return ii.createGameMesh(Pi, {
        kind: "furnaceFire"
      }, Di)
    }

    function ki(ii) {
      return Math.floor(ii / 200) % 3
    }

    function ji(ii, ui, Ui) {
      ii.setGameMesh(ui, {
        uvOffset: [0, Ui / 3]
      })
    }
    const ni = [.12, .025, .12],
      Vi = Oi.b,
      Hi = [{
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
          blendMode: Wi.d.Standard,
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
          blendMode: Wi.d.Add,
          soft: !1
        },
        perSecond: 6
      }];

    function Ei(ii, ui) {
      var Ui;
      const ei = ii.getMetaInfo(ui);
      return "Furnace" === ei.rootName ? null !== (Ui = ei.rot) && void 0 !== Ui ? Ui : 1 : null
    }
    class fi {
      constructor() {
        this.puffers = null, this.smokes = [], this.renderFrame = 0, this.shownFireFrame = -1, this.centre = [0, 0, 0]
      }
      start(ii, ui) {
        const Ui = ii.getBlockId(ui[0], ui[1], ui[2]),
          ei = Ei(ii, Ui);
        if (null === ei) return;
        const Ri = performance.now();
        let Wi = this.smokes.find((ii => ii.pos[0] === ui[0] && ii.pos[1] === ui[1] && ii.pos[2] === ui[2] && ii.rot === ei));
        if (Wi || (Wi = {
            pos: [ui[0], ui[1], ui[2]],
            rot: ei,
            endMs: Ri,
            lastBurstMs: -1 / 0,
            pending: new Array(Hi.length).fill(0),
            fire: ri(ii, ui, Ui)
          }, this.smokes.push(Wi), null !== Wi.fire && (ji(ii, Wi.fire, ki(Ri)), this.shownFireFrame = -1)), Wi.endMs = Ri + Vi, this.smokes.length > 4) {
          const ui = this.smokes.reduce(((ii, ui) => ui.endMs < ii.endMs ? ui : ii));
          Ni(ii, ui), this.smokes.splice(this.smokes.indexOf(ui), 1)
        }
        Ri - Wi.lastBurstMs >= 300 && (Wi.lastBurstMs = Ri, Hi.forEach(((ii, ui) => {
          Wi.pending[ui] += ii.style.count
        })))
      }
      onAfterRender(ii, ui) {
        if (0 === this.smokes.length) return;
        this.renderFrame++;
        const Ui = performance.now();
        this.smokes = this.smokes.filter((ui => {
          const [ei, Ri, Wi] = ui.pos, mi = Ui < ui.endMs && Ei(ii, ii.getBlockId(ei, Ri, Wi)) === ui.rot;
          return mi || Ni(ii, ui), mi
        }));
        const ei = ki(Ui);
        if (ei !== this.shownFireFrame) {
          this.shownFireFrame = ei;
          for (const ui of this.smokes) null !== ui.fire && ji(ii, ui.fire, ei)
        }
        if (!ii.particlesEnabled()) {
          for (const ii of this.smokes) ii.pending.fill(0);
          return
        }
        const Ri = Math.min(ui, 250) / 1e3;
        for (const Wi of this.smokes) {
          const [ui, ei, mi] = Wi.pos;
          if (0 !== ii.getBlockId(ui, ei + 1, mi)) {
            Wi.pending.fill(0);
            continue
          }
          const li = (Wi.endMs - Ui) / Vi,
            Gi = this.centre;
          Gi[0] = ui + .5, Gi[1] = ei + 1.275, Gi[2] = mi + .5, Hi.forEach(((ui, Ui) => {
            Wi.pending[Ui] += ui.perSecond * li * Ri;
            const ei = Math.floor(Wi.pending[Ui]);
            ei > 0 && this.emit(ii, Ui, Gi, ei) && (Wi.pending[Ui] -= ei)
          }))
        }
      }
      dispose(ii) {
        for (const Ui of this.smokes) Ni(ii, Ui);
        this.smokes = [];
        for (const Ui of null !== (ui = this.puffers) && void 0 !== ui ? ui : []) {
          var ui;
          Ui.dispose()
        }
        this.puffers = null
      }
      emit(ii, ui, Ui, ei) {
        return this.puffers ??= Hi.map((ii => {
          let {
            style: ui,
            perSecond: Ui
          } = ii;
          const ei = (ui.count / .3 + Ui) * ui.life[1];
          return new ti.e(ui, Math.ceil(4 * ei), ni)
        })), this.puffers[ui].emit(ii, Ui, this.renderFrame, ei)
      }
    }

    function Ni(ii, ui) {
      null !== ui.fire && (ii.disposeGameMesh(ui.fire), ui.fire = null)
    }

    function yi() {
      let ii;
      const ui = new fi;
      return {
        onCreate(ui) {
          ii = ui
        },
        onReceivedMessageFromServer(Ui, ei) {
          Ui === mi.D && ui.start(ii, ei)
        },
        onAfterRender(Ui) {
          ui.onAfterRender(ii, Ui)
        },
        onClose() {
          ui.dispose(ii)
        }
      }
    }
    var Ki = Ui(914),
      ci = Ui(54330),
      oi = Ui(39371),
      Fi = Ui(159),
      xi = Ui(3307),
      ai = Ui(4793);
    const Ai = {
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
      Mi = ["hat", "head"];
    class bi {
      constructor() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        this.random = ii, this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          moving: !1,
          clip: void 0
        }, this.jH = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
      }
      step(ii) {
        var ui;
        const {
          feet: Ui,
          heading: ei,
          tuning: Ri
        } = ii, Wi = Math.min(Math.max(ii.dt, 0), .1), {
          pose: mi,
          jH: li,
          target: Gi
        } = this;
        if (this.started && Wi > 0) {
          const ii = Math.hypot(Ui[0] - this.lastFeet[0], Ui[1] - this.lastFeet[1], Ui[2] - this.lastFeet[2]);
          this.speed += (ii / Wi - this.speed) * Math.min(Wi / .15, 1)
        }
        this.lastFeet[0] = Ui[0], this.lastFeet[1] = Ui[1], this.lastFeet[2] = Ui[2];
        const Ii = this.speed > .3;
        this.stillS = Ii ? 0 : this.stillS + Wi;
        const vi = this.stillS >= .6 && !this.tricking(Ri) ? "perched" : "flying";
        "flying" === vi && "perched" === mi.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += Wi, this.stepTrick(Ri, "flying" === vi && Ii && this.sinceTakeOffS >= .4, Wi), mi.mode = vi, mi.moving = Ii;
        const Si = Math.sin(ei),
          Pi = Math.cos(ei);
        "perched" === vi ? (Bi(Gi, Ui, Ri.perchOffset, Si, Pi), Gi[1] += ii.headTopY - Ui[1]) : (Bi(Gi, Ui, Ri.followOffset, Si, Pi), Gi[1] += function(ii, ui) {
          return ii.bobAmplitude * Math.sin(2 * Math.PI * ii.bobHz * ui)
        }(Ri, ii.timeS));
        const {
          pos: Di
        } = mi, Zi = Math.hypot(Gi[0] - Di[0], Gi[1] - Di[1], Gi[2] - Di[2]);
        if (!this.started || Zi > 8 || "perched" === vi && (this.perchLocked || Zi < .05)) this.perchLocked = this.started && "perched" === vi, Di[0] = Gi[0], Di[1] = Gi[1], Di[2] = Gi[2], li[0] = li[1] = li[2] = 0;
        else {
          const ii = Ri.followStiffness;
          for (let ui = 0; ui < 3; ui++) li[ui] += (ii * ii * (Gi[ui] - Di[ui]) - 2 * ii * li[ui]) * Wi, Di[ui] += li[ui] * Wi
        }
        const Xi = ei + Ri.yawOffset;
        var Qi;
        return this.started ? mi.yaw += ((Qi = Xi - mi.yaw) - 2 * Math.PI * Math.round(Qi / (2 * Math.PI))) * Math.min(8 * Wi, 1) : mi.yaw = Xi, this.started = !0, mi.seated = "perched" === vi && this.perchLocked, mi.clip = null === (ui = Ri.clips) || void 0 === ui ? void 0 : ui[this.He(vi, Ri)], mi
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
      }
      tricking(ii) {
        return void 0 !== ii.trick && this.trickS < ii.trick.lengthS
      }
      stepTrick(ii, ui, Ui) {
        var ei;
        this.trickS += Ui;
        const {
          trick: Ri
        } = ii;
        Ri && void 0 !== (null === (ei = ii.clips) || void 0 === ei ? void 0 : ei.trick) && ui && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(Ri)), this.untilTrickS -= Ui, this.untilTrickS <= 0 && !this.tricking(ii) && (this.trickS = 0, this.untilTrickS = this.trickGap(Ri)))
      }
      trickGap(ii) {
        let {
          minGapS: ui,
          maxGapS: Ui
        } = ii;
        return ui + (Ui - ui) * this.random()
      }
      He(ii, ui) {
        return "perched" === ii ? this.perchLocked ? "perch" : "land" : this.tricking(ui) ? "trick" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function Ji(ii, ui) {
      let Ui = ai.f;
      for (const ei of Mi) {
        const Ri = ii[ei];
        if (void 0 === Ri) continue;
        const Wi = (0, Fi.e)(Ai[ei], Ri);
        void 0 !== Wi && Wi > Ui && !wi((0, Fi.e)(xi.d[ei], Ri), ui) && (Ui = Wi)
      }
      return (Ui - ai.f) / 64
    }

    function wi(ii, ui) {
      var Ui;
      const ei = null !== (Ui = null === ii || void 0 === ii ? void 0 : ii.attachments) && void 0 !== Ui ? Ui : [];
      return ei.length > 0 && ei.every((ii => {
        var Ui, ei;
        return null !== (Ui = null === (ei = ii.hideOnArmourPartsEquip) || void 0 === ei ? void 0 : ei.some(ui)) && void 0 !== Ui && Ui
      }))
    }

    function Bi(ii, ui, Ui, ei, Ri) {
      const [Wi, mi, li] = Ui;
      ii[0] = ui[0] + Wi * Ri + li * ei, ii[1] = ui[1] + mi, ii[2] = ui[2] - Wi * ei + li * Ri
    }
    var Li = Ui(54722);
    class Ci {
      constructor(ii, ui, Ui) {
        this.api = ii, this.wearer = ui, this.name = Ui, this.model = null, this.madeFrom = null, this.perchedWith = null, this.motion = new bi, this.trail = void 0, this.trailAllowed = !1, this.shown = !1, this.raised = 0, this.rise = 0, this.trail = new Uu(ii, {
          local: !1
        })
      }
      update(ii) {
        var ui;
        const Ui = (0, oi.i)(this.name);
        if (!Ui) return void this.dispose();
        if (!this.madeFrom || this.madeFrom.model === Ui.model && this.madeFrom.scale === Ui.scale || this.freeModel(), !this.model && (this.model = this.api.createCosmeticModel(Ui.model, Ui.scale), this.madeFrom = Ui, !this.model)) return this.trail.stop(), void this.raiseNametag(0);
        if (this.model.setOpacity(ii.opacity), !ii.petShown) return this.trail.update(this.trailOf(Ui, ii.opacity), null, 0), this.setShown(!1), this.raiseNametag(0), void this.motion.reset();
        const ei = this.motion.step({
          dt: ii.dt,
          feet: ii.feet,
          heading: ii.heading,
          headTopY: ii.headTopY + this.rise,
          tuning: Ui,
          timeS: ii.timeS
        });
        this.model.setPose(ei.pos, ei.yaw + Math.PI), this.model.setClip(null !== (ui = ei.clip) && void 0 !== ui ? ui : null);
        const Ri = ei.seated && ii.onDrawnHead ? Ui : null;
        Ri !== this.perchedWith && (this.perchedWith = Ri, this.setPerch()), this.setShown(!0), this.raiseNametag(Ui.nametagRaise + this.rise), this.trail.update(this.trailOf(Ui, ii.opacity), "flying" === ei.mode && ei.moving ? ei.pos : null, ei.yaw)
      }
      allowTrail(ii) {
        this.trailAllowed = ii
      }
      wearOver(ii) {
        ii !== this.rise && (this.rise = ii, this.setPerch())
      }
      refreshNametag() {
        0 !== this.raised && this.api.setNametagOffset(this.wearer, this.raised)
      }
      dispose() {
        this.freeModel(), this.trail.stop(), this.raiseNametag(0)
      }
      trailOf(ii, ui) {
        return this.trailAllowed && ii.trail ? uu(ii.trail, ui) : null
      }
      raiseNametag(ii) {
        ii !== this.raised && (this.raised = ii, this.api.setNametagOffset(this.wearer, ii))
      }
      freeModel() {
        var ii;
        null === (ii = this.model) || void 0 === ii || ii.dispose(), this.model = null, this.madeFrom = null, this.perchedWith = null, this.shown = !1, this.motion.reset()
      }
      setPerch() {
        var ii;
        const ui = this.perchedWith;
        var Ui;
        if (!ui) return void(null === (Ui = this.model) || void 0 === Ui || Ui.setPerch(null));
        const [ei, Ri, Wi] = ui.perchOffset;
        null === (ii = this.model) || void 0 === ii || ii.setPerch({
          ke: this.wearer,
          offset: [ei, Ri + this.rise, Wi],
          yaw: ui.yawOffset
        })
      }
      setShown(ii) {
        this.model && ii !== this.shown && (this.shown = ii, this.model.setVisible(ii))
      }
    }
    const iu = new WeakMap;

    function uu(ii, ui) {
      if (ui >= 1) return ii;
      let Ui = iu.get(ii);
      Ui || (Ui = new Map, iu.set(ii, Ui));
      let ei = Ui.get(ui);
      return ei || (ei = {
        particles: (0, Li.c)(ii.particles, ui),
        offset: ii.offset
      }, Ui.set(ui, ei)), ei
    }
    class Uu {
      constructor(ii, ui) {
        this.api = ii, this.opts = ui, this.particles = null, this.madeFrom = null, this.half = [0, 0, 0], this.emitting = !1, this.centre = [0, 0, 0]
      }
      update(ii, ui, Ui) {
        let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== ui;
        if (ii !== this.madeFrom && this.stop(), !ii) return;
        const Ri = ei && null !== ui;
        if (ui) {
          const {
            centre: ei
          } = this;
          if (Bi(ei, ui, ii.offset, Math.sin(Ui), Math.cos(Ui)), this.particles) this.particles.moveTo(ei, this.half);
          else if (Ri) {
            const ui = (0, Li.b)(ii);
            this.half = ui.half, this.particles = this.api.createParticles({
              ...ui.opts,
              isLocal: this.opts.local
            }, {
              pos: ei,
              half: ui.half
            }), this.madeFrom = ii, this.emitting = !0
          }
        }
        this.particles && Ri !== this.emitting && (this.emitting = Ri, this.particles.setEmitRate(Ri ? ii.particles.emitRate : 0))
      }
      stop() {
        var ii;
        null === (ii = this.particles) || void 0 === ii || ii.stop(), this.particles = null, this.madeFrom = null
      }
    }
    class eu {
      constructor(ii, ui) {
        this.name = ui, this.particles = void 0, this.particles = new Uu(ii, {
          local: !0
        })
      }
      update(ii) {
        const ui = (0, oi.h)(this.name),
          Ui = null !== ui && ii.auraShown;
        this.particles.update(ui && uu(ui, ii.opacity), ii.placed ? ii.feet : null, ii.heading, Ui)
      }
      stop() {
        this.particles.stop()
      }
    }
    const Ru = .25,
      Wu = 48,
      mu = 4,
      lu = 24,
      Gu = 12,
      Iu = 12,
      vu = .6,
      Su = 1 / Ki.e.playerEyeToHeightRatio;

    function Pu(ii, ui, Ui) {
      const ei = ii.filter((ii => ii[ui] <= Wu));
      return ei.sort(((ii, Ui) => ii[ui] - Ui[ui])), new Set(ei.slice(0, Ui).map((ii => ii.id)))
    }

    function Du() {
      let ii;
      const ui = new Map;
      let Ui = 0,
        ei = 0;
      const Ri = [0, 0, 0],
        Wi = (0, ci.f)();
      let mi = !1,
        li = 0;
      const Gi = {
        feet: Ri,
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

      function Ii(ii) {
        var ui, Ui;
        null === (ui = ii.pet) || void 0 === ui || ui.dispose(), null === (Ui = ii.aura) || void 0 === Ui || Ui.stop()
      }

      function vi(ui, Ui) {
        var ei, Wi;
        const {
          id: mi
        } = ui, Ii = ii.readDrawnPosition(mi, Ri) ? ii.getDrawnHeading(mi) : null, vi = null === Ii ? null : ii.getDrawnEyeHeight(mi);
        Gi.placed = null !== Ii && null !== vi, Gi.petShown = !1, Gi.auraShown = !1;
        let Si = !1;
        if (null !== Ii && null !== vi) {
          const ei = Ui.cameraPosition;
          Gi.heading = Ii, Gi.headTopY = Ri[1] + vi * Su;
          const Wi = ii.isAlive(mi);
          if (Si = Wi && ii.isLocalPlayer(mi) && Math.hypot(ei[0] - Ri[0], ei[1] - Ri[1] - vi, ei[2] - Ri[2]) < vu, Gi.onDrawnHead = !Si, Si) Gi.heading = Ui.cameraHeading, Gi.petShown = null !== ui.pet && ii.showOwnInFirstPerson(ui.pet.name), Gi.auraShown = null !== ui.aura && ii.showOwnInFirstPerson(ui.aura.name);
          else {
            const Ui = Wi && ii.isEntityDrawn(mi);
            Gi.petShown = Ui, Gi.auraShown = Ui, Ui && (ui.opacity = ii.getServerOpacity(mi))
          }
        }
        Gi.opacity = Si ? 1 : ui.opacity, null === (ei = ui.pet) || void 0 === ei || ei.update(Gi), null === (Wi = ui.aura) || void 0 === Wi || Wi.update(Gi), li += (ui.pet && Gi.petShown ? 1 : 0) + (ui.aura && Gi.auraShown ? 1 : 0)
      }
      return {
        onCreate(ui) {
          ii = ui
        },
        onAfterRender(Si, Pi) {
          const Di = Si / 1e3;
          ei += Di, Ui -= Di, Ui <= 0 && (Ui = Ru, function(Ui) {
            const ei = [];
            (0, ci.c)(Wi);
            for (const mi of ii.getPlayerIds()) {
              const li = ii.getPlayerCosmetics(mi);
              if (!li || !ii.readDrawnPosition(mi, Ri)) continue;
              const Gi = (0, oi.e)(li, "pet"),
                Ii = (0, oi.e)(li, "aura"),
                vi = Math.hypot(Ri[0] - Ui[0], Ri[1] - Ui[1], Ri[2] - Ui[2]);
              if (vi <= Wu && ii.isAlive(mi) && (ii.isLocalPlayer(mi) || ii.isEntityDrawn(mi)) && (0, ci.o)(Wi, li, null !== Ii, null !== Gi), null === Gi && null === Ii) continue;
              const Si = ui.get(mi);
              ei.push({
                id: mi,
                pet: Gi,
                aura: Ii,
                rise: null === Gi ? 0 : Ji(li, (ui => ii.isArmourPartWorn(mi, ui))),
                petDist: null === Gi ? 1 / 0 : vi - (null !== Si && void 0 !== Si && Si.pet ? mu : 0),
                auraDist: null === Ii ? 1 / 0 : vi - (null !== Si && void 0 !== Si && Si.aura ? mu : 0)
              })
            }
            const li = Pu(ei, "petDist", lu),
              Gi = ii.particlesEnabled(),
              vi = Gi ? Pu(ei, "auraDist", Gu) : new Set,
              Si = Gi ? Pu(ei.filter((ii => {
                var ui;
                return null !== ii.pet && li.has(ii.id) && void 0 !== (null === (ui = (0, oi.i)(ii.pet)) || void 0 === ui ? void 0 : ui.trail)
              })), "petDist", Iu) : new Set,
              Pi = new Set;
            for (const {
                id: Ri,
                pet: Wi,
                aura: mi,
                rise: Ii
              }
              of ei) {
              var Di, Zi, Xi, Qi, zi;
              const Ui = null !== (Di = ui.get(Ri)) && void 0 !== Di ? Di : {
                  id: Ri,
                  pet: null,
                  aura: null,
                  opacity: 1
                },
                ei = li.has(Ri) ? Wi : null,
                Gi = vi.has(Ri) ? mi : null;
              var Yi, di, si;
              (null === (Zi = Ui.pet) || void 0 === Zi ? void 0 : Zi.name) !== ei ? (null === (Yi = Ui.pet) || void 0 === Yi || Yi.dispose(), Ui.pet = null === ei ? null : new Ci(ii, Ri, ei)) : null === (di = Ui.pet) || void 0 === di || di.refreshNametag(), null === (Xi = Ui.pet) || void 0 === Xi || Xi.wearOver(Ii), null === (Qi = Ui.pet) || void 0 === Qi || Qi.allowTrail(Si.has(Ri)), (null === (zi = Ui.aura) || void 0 === zi ? void 0 : zi.name) !== Gi && (null === (si = Ui.aura) || void 0 === si || si.stop(), Ui.aura = null === Gi ? null : new eu(ii, Gi)), (Ui.pet || Ui.aura) && (ui.set(Ri, Ui), Pi.add(Ri))
            }
            for (const [ii, Ri] of ui) Pi.has(ii) || (Ii(Ri), ui.delete(ii));
            mi = !0
          }(Pi.cameraPosition)), Gi.dt = Di, Gi.timeS = ei, li = 0;
          for (const ii of ui.values()) vi(ii, Pi);
          mi && (mi = !1, (0, ci.i)(Wi, li))
        },
        onClose() {
          for (const ii of ui.values()) Ii(ii);
          ui.clear()
        }
      }
    }
    var Zu = Ui(13199),
      Xu = Ui(10003),
      Qu = Ui(65248),
      zu = Ui(10103),
      Yu = Ui(1746),
      du = Ui(2593),
      su = Ui(22),
      Ou = Ui(2633),
      tu = Ui(1859),
      Tu = Ui(42344),
      qu = Ui(2591),
      hu = Ui(1708),
      gu = Ui(31),
      ru = Ui(45);
    const ku = 10,
      ju = "glassJoinCount",
      nu = "glassCrouchTipSeen",
      Vu = 5e3,
      Hu = 2e3,
      Eu = 3,
      fu = 3e5;
    let Nu = !1,
      yu = null,
      Ku = !1,
      cu = 0;

    function ou() {
      return Nu || !0 !== ru.i.getItem(nu) || (Nu = !0), Nu
    }

    function Fu() {
      Nu = !0, ru.i.setItem(nu, !0)
    }

    function xu(ii) {
      ou() || ("separate" !== ii ? (yu ??= Number(ru.i.getItem(ju)) || 0, yu < ku && (yu++, ru.i.setItem(ju, yu)), yu < ku || Ku || !1 === Ou.e.values.canCrouch || au() || (Ku = !0, (0, hu.l)(Yu.v, {
        maxAgeMs: fu
      }).then((ii => {
        !0 !== ii || ou() || au() ? Ku = !1 : function() {
          if (function() {
              if (su.c.get("isTouchScreen")) return gu.h.dS("showBottomMessage", {
                message: [{
                  translationKey: "glassTip:crouchTouch"
                }],
                timeoutLength: Vu,
                type: "Warning",
                raised: !0
              }), (0, Tu.c)(Vu), !0;
              const ii = function() {
                var ii;
                if ((0, tu.l)()) return "";
                const ui = null === (ii = qu.x.crouch) || void 0 === ii ? void 0 : ii.find((ii => !(0, du.g)(ii) && "ControlLeft" !== ii && "ControlRight" !== ii));
                return (0, qu.m)(null !== ui && void 0 !== ui ? ui : (0, qu.q)("crouch"))
              }();
              return gu.h.dS("showBottomMessage", {
                message: [ii ? {
                  translationKey: "glassTip:crouchKey",
                  params: {
                    key: ii
                  }
                } : {
                  translationKey: "glassTip:crouch"
                }],
                timeoutLength: Vu,
                type: "Warning"
              }), !1
            }()) {
            const ii = (0, gu.k)("showBottomMessage", (() => {
                clearTimeout(ui), ii(), (0, Tu.c)(0)
              })),
              ui = setTimeout(ii, Vu)
          }
          const ii = (0, gu.k)("showBottomMessage", (() => {
              clearTimeout(ui), ii(), cu++, cu >= Eu && Fu(), Ku = !1
            })),
            ui = setTimeout((() => {
              ii(), au() || Fu(), Ku = !1
            }), Hu)
        }()
      })))) : Fu())
    }

    function au() {
      return su.c.get("isUiHiddenByCamera") || su.c.get("isUiHiddenByPostMatch")
    }

    function Au(ii) {
      let ui;
      return {
        onCreate(ii) {
          ui = ii
        },
        onPlayerChangeBlock(Ui, ei, Ri, Wi, mi, li) {
          if (Ui !== ii || !(li in Xu.n)) return;
          const Gi = (0, Xu.q)(li);
          if (void 0 === (0, Qu.C)(Gi) || 0 !== (0, Qu.m)(Gi)) return;
          const Ii = (0, Qu.g)(Gi),
            vi = (0, Qu.j)(Gi);
          if (0 === (Ii & vi)) return void xu("separate");
          zu.j.some(((ii, Ui) => {
            let [mi, li, Si] = ii;
            const Pi = ui.getBlockId(ei + mi, Ri + li, Wi + Si);
            return 0 !== (Ii & vi & 1 << Ui) && (0, Qu.J)(Gi, Pi) && 0 !== ((0, Qu.g)(Pi) & 1 << (0, zu.q)(Ui))
          })) && xu("joined")
        }
      }
    }
    const Mu = "skyblockLoot",
      bu = "autoPickupClick";
    var Ju = Ui(2277);

    function wu(ii, ui) {
      return [{
        timeFraction: 0,
        minColor: [255 * ii[0], 255 * ii[1], 255 * ii[2], 1],
        maxColor: [255 * ui[0], 255 * ui[1], 255 * ui[2], 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }]
    }
    const Bu = [0, 0, 0],
      pu = {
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
        dir1: Bu,
        dir2: Bu,
        blendMode: Wi.d.OneOne
      },
      Lu = {
        ...pu,
        colorGradients: wu([1, .88, .38], [1, .65, .15])
      },
      Cu = {
        ...pu,
        colorGradients: wu([.55, .95, 1], [.9, 1, 1])
      },
      iU = [.5, .5, .5],
      uU = {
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
        colorGradients: wu([1, .12, .12], [1, .35, .2]),
        blendMode: Wi.d.OneOne
      };
    class UU {
      constructor() {
        this.drops = new Map
      }
      oS(ii, ui) {
        if ("overflowFlash" === ui.kind) {
          const [Ui, ei, Ri] = ui.position, Wi = ii.createParticles(uU, {
            pos: [Ui, ei, Ri],
            half: iU
          });
          return Wi.emit(18), void Wi.stop()
        }
        this.drops.has(ui.itemId) || this.drops.set(ui.itemId, {
          owner: ui.owner,
          cosmetic: ui.cosmetic,
          pickupDelayCleared: !1,
          seen: !1,
          markedAt: performance.now(),
          lastMovingAt: 0,
          lastPosition: [0, 0, 0],
          particles: null
        })
      }
      xS(ii) {
        if (0 === this.drops.size) return;
        const ui = performance.now(),
          Ui = ii.getCameraPosition();
        let ei = 0;
        for (const Wi of this.drops.values()) null !== Wi.particles && ei++;
        for (const [Wi, mi] of this.drops) {
          const li = ii.getPositionView(Wi);
          if (null === li) {
            var Ri;
            if (mi.seen || ui - mi.markedAt > 5e3) null !== mi.particles && ei--, null === (Ri = mi.particles) || void 0 === Ri || Ri.stop(), this.drops.delete(Wi);
            continue
          }
          mi.cosmetic || !ii.isLocalPlayer(mi.owner) || mi.pickupDelayCleared || (ii.clearPickupDelay(Wi), mi.pickupDelayCleared = !0);
          const Gi = mi.lastPosition,
            Ii = mi.seen && (li[0] - Gi[0]) ** 2 + (li[1] - Gi[1]) ** 2 + (li[2] - Gi[2]) ** 2 > 4e-4,
            vi = (li[0] - Ui[0]) ** 2 + (li[1] - Ui[1]) ** 2 + (li[2] - Ui[2]) ** 2 < 2025;
          mi.seen = !0, Gi[0] = li[0], Gi[1] = li[1], Gi[2] = li[2], Ii && (mi.lastMovingAt = ui), null !== mi.particles && (!vi || ui - mi.lastMovingAt > 500) && (mi.particles.stop(), mi.particles = null, ei--), Ii && vi && null === mi.particles && ei < 32 && (mi.particles = ii.createParticles(mi.cosmetic ? Cu : Lu, {
            pos: li
          }), ei++), null !== mi.particles && (mi.particles.moveTo(li), mi.particles.setEmitRate(Ii ? 12 : 0)), !Ii && null === mi.particles && ui - Math.max(mi.lastMovingAt, mi.markedAt) > 2e3 && this.drops.delete(Wi)
        }
      }
      dispose() {
        for (const ui of this.drops.values()) {
          var ii;
          null === (ii = ui.particles) || void 0 === ii || ii.stop()
        }
        this.drops.clear()
      }
    }
    const eU = new Set;

    function RU() {
      let ii;
      const ui = new UU;
      return {
        onCreate(ui) {
          ii = ui
        },
        onReceivedMessageFromServer(Ui, ei) {
          if (Ui === Mu) ui.oS(ii, ei);
          else if (Ui === bu) {
            const ii = ei,
              ui = `${ii.id}|${ii.value}`;
            eU.has(ui) || (eU.add(ui), (0, Ju.g)({
              id: ii.id,
              value: ii.value
            }))
          }
        },
        xS() {
          ui.xS(ii)
        },
        onClose() {
          ui.dispose()
        }
      }
    }
    var WU = Ui(65253),
      mU = Ui(42545);
    const lU = "worldBuilderSelection";
    var GU = Ui(65265),
      IU = Ui(65270);
    const vU = .06,
      SU = .02,
      PU = {
        rgb: [1, 1, 1],
        alpha: .8,
        onTop: !0
      },
      DU = {
        rgb: [1, 1, 1],
        alpha: .06
      },
      ZU = (GU.j + SU) / GU.j,
      XU = (0, GU.b)().map((ii => {
        let [ui, Ui, ei, Ri, Wi, mi] = ii;
        return [ui * ZU, Ui * ZU, ei * ZU, Ri * ZU, Wi * ZU, mi * ZU]
      })),
      QU = [{
        rgb: [1, .45, .35],
        alpha: GU.m
      }, {
        rgb: [.35, .65, 1],
        alpha: GU.m
      }];

    function zU() {
      let ii, ui = [];
      const Ui = [null, null];

      function Ri(ui, ei) {
        const Ri = Ui[ui];
        null !== Ri ? ii.setGameMesh(Ri, ei ? {
          anchor: ei,
          visible: !0
        } : {
          visible: !1
        }) : ei && (Ui[ui] = (0, IU.p)(ii, XU, QU[ui], ei))
      }
      return {
        onCreate(ui) {
          ii = ui
        },
        onReceivedMessageFromServer(Ui, Wi) {
          Ui === lU && function(Ui) {
            let [Wi, mi] = Ui;
            for (const ei of ui) ii.disposeGameMesh(ei);
            if (ui = [], Wi && mi) {
              const {
                low: Ui,
                high: Ri
              } = (0, ei.Pb)(Wi, mi), li = [Ri[0] + 1, Ri[1] + 1, Ri[2] + 1], Gi = [(Ui[0] + li[0]) / 2, (Ui[1] + li[1]) / 2, (Ui[2] + li[2]) / 2], Ii = [li[0] - Ui[0] + 2 * SU, li[1] - Ui[1] + 2 * SU, li[2] - Ui[2] + 2 * SU];
              ui = [(0, IU.m)(ii, [
                [Gi, Ii]
              ], DU), (0, IU.m)(ii, (0, IU.s)(Ui, li, vU), PU)]
            }
            Ri(0, Wi), Ri(1, (0, mU.g)(Wi, mi) ? null : mi)
          }(Wi)
        }
      }
    }

    function YU(ii, ui, Ui, ei) {
      return {
        cosmeticCompanions: Du(),
        dialogue: si(ei.localPlayerId),
        fishing: zi(ei.localPlayerId),
        furnaceSmoke: yi(),
        glassCrouchTip: Au(ei.localPlayerId),
        ironChest: Ri(),
        lavaParticles: (0, WU.b)(ei.localPlayerId),
        localBlockBroken: (0, Zu.c)(),
        magnetLoot: RU(),
        worldBuilderSelection: zU()
      }
    }

    function dU(ii, ui) {
      for (const Ri of [ii, ...null !== ui && void 0 !== ui ? ui : []]) try {
        var Ui;
        null === Ri || void 0 === Ri || null === (Ui = Ri.onClose) || void 0 === Ui || Ui.call(Ri)
      } catch (ei) {
        console.error("Error in client onClose callback", ei)
      }
    }
  },
  65270: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Gi,
      g: () => mi,
      h: () => li,
      k: () => Ii,
      m: () => Si,
      p: () => Pi,
      s: () => vi
    });
    const ei = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      Ri = [0, 1, 2, 0, 2, 3],
      Wi = [4, 5];

    function mi(ii, ui, Ui, ei, Ri) {
      for (let mi = 0; mi < 6; mi++) Wi.includes(mi) === Ri && Di(ii, ui, Ui, ei, mi)
    }

    function li(ii, ui, Ui, ei) {
      for (let Ri = 0; Ri < 6; Ri++) Di(ii, ui, Ui, ei, Ri)
    }

    function Gi(ii, ui, Ui, ei, Ri) {
      for (let Wi = 0; Wi < 3; Wi++) {
        const [mi, Gi] = [(Wi + 1) % 3, (Wi + 2) % 3];
        for (const Ii of [-1, 1])
          for (const vi of [-1, 1]) {
            const Si = [Ui[0], Ui[1], Ui[2]];
            Si[mi] += Ii * ei[mi] / 2, Si[Gi] += vi * ei[Gi] / 2;
            const Pi = [Ri, Ri, Ri];
            Pi[Wi] = ei[Wi] + Ri, li(ii, ui, Si, Pi)
          }
      }
    }

    function Ii(ii, ui, Ui, Wi, mi) {
      for (let li = 0; li < 6; li++)
        for (const Gi of [0, 1]) {
          const [Ii, vi, Si] = [Gi + 2, Gi + 1, (Gi + 3) % 4], Pi = ii.length / 3;
          for (const [ui, Ri] of [
              [Gi, vi],
              [Ii, vi],
              [Ii, Si],
              [Gi, Si]
            ])
            for (let Gi = 0; Gi < 3; Gi++) {
              const Ii = ei[3 * (4 * li + ui) + Gi],
                vi = ei[3 * (4 * li + Ri) + Gi];
              ii.push((Ii + (vi - Ii) * mi) * Wi / 2 + Ui[Gi])
            }
          for (const ii of Ri) ui.push(Pi + ii)
        }
    }

    function vi(ii, ui, Ui) {
      const ei = [ui[0] - ii[0], ui[1] - ii[1], ui[2] - ii[2]],
        Ri = [(ii[0] + ui[0]) / 2, (ii[1] + ui[1]) / 2, (ii[2] + ui[2]) / 2],
        Wi = [];
      for (let mi = 0; mi < 3; mi++) {
        const li = (mi + 1) % 3,
          Gi = (mi + 2) % 3;
        for (const Ii of [ii[li], ui[li]])
          for (const vi of [ii[Gi], ui[Gi]]) {
            const ii = [0, 0, 0],
              ui = [Ui, Ui, Ui];
            ii[mi] = Ri[mi], ui[mi] = ei[mi] + Ui, ii[li] = Ii, ii[Gi] = vi, Wi.push([ii, ui])
          }
      }
      return Wi
    }

    function Si(ii, ui, Ui) {
      const ei = ui[0][0],
        Ri = [],
        Wi = [];
      for (const [mi, Gi] of ui) li(Ri, Wi, [mi[0] - ei[0], mi[1] - ei[1], mi[2] - ei[2]], Gi);
      return ii.createGameMesh({
        positions: Ri,
        indices: Wi
      }, Ui, ei)
    }

    function Pi(ii, ui, Ui, ei) {
      const Ri = [],
        Wi = [];
      for (const [mi, Gi, Ii, vi, Si, Pi] of ui) li(Ri, Wi, [vi + .5, Si + .5, Pi + .5], [mi, Gi, Ii]);
      return ii.createGameMesh({
        positions: Ri,
        indices: Wi
      }, Ui, ei)
    }

    function Di(ii, ui, Ui, Wi, mi) {
      let [li, Gi, Ii] = Ui, [vi, Si, Pi] = Wi;
      const Di = ii.length / 3;
      for (let Ri = 4 * mi; Ri < 4 * mi + 4; Ri++) ii.push(ei[3 * Ri] * vi / 2 + li, ei[3 * Ri + 1] * Si / 2 + Gi, ei[3 * Ri + 2] * Pi / 2 + Ii);
      for (const ei of Ri) ui.push(Di + ei)
    }
  },
  13199: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Wi,
      e: () => Ri
    });
    var ei = Ui(31);
    const Ri = "localBlockBroken";

    function Wi() {
      return {
        onPlayerChangeBlock(ii, ui, Ui, Wi, mi, li) {
          "Air" === li && ei.h.dS(Ri)
        }
      }
    }
  },
  42545: (ii, ui, Ui) => {
    function ei(ii, ui) {
      return null === ii || null === ui ? ii === ui : ii[0] === ui[0] && ii[1] === ui[1] && ii[2] === ui[2]
    }

    function Ri(ii) {
      return [ii[0] + .5, ii[1] + .5, ii[2] + .5]
    }
    Ui.d(ui, {
      c: () => Ri,
      g: () => ei
    })
  },
  65248: (ii, ui, Ui) => {
    Ui.d(ui, {
      A: () => Yi,
      C: () => vi,
      G: () => di,
      J: () => si,
      c: () => Di,
      g: () => Si,
      j: () => Pi,
      m: () => Zi,
      p: () => Qi,
      t: () => Xi,
      w: () => zi
    });
    var ei = Ui(10003),
      Ri = Ui(10103),
      Wi = Ui(10108),
      mi = Ui(10115);
    let li;

    function Gi(ii, ui, Ui) {
      return 64 * (ii - 1 + Number(ii === Wi.m && void 0 !== Ui && (0, Wi.db)(ui, Ui))) + ui
    }

    function Ii() {
      if (li) return li;
      let ii = 0;
      for (const Ri of Object.keys(ei.n)) ii = Math.max(ii, ei.n[Ri].id);
      const ui = {
          rootOf: new Uint16Array(ii + 1),
          maskOf: new Int8Array(ii + 1).fill(-1),
          variants: new Map,
          joinableOf: new Uint8Array(ii + 1),
          fixedOf: new Uint8Array(ii + 1),
          paneAxisOf: new Uint8Array(ii + 1),
          paneRootOf: new Uint16Array(ii + 1),
          paneArmsOf: new Uint8Array(ii + 1),
          paneSheetOf: new Uint8Array(ii + 1),
          paneVariants: new Map,
          lookOf: new Uint16Array(ii + 1)
        },
        Ui = (ii, Ui, Ri, mi, li, Ii, vi) => {
          const Si = (0, ei.q)(li);
          ui.paneAxisOf[Si] = Ri, ui.paneRootOf[Si] = ii, Ri === Wi.m && (ui.paneArmsOf[Si] = mi & Wi.c), ui.paneSheetOf[Si] = null !== vi && void 0 !== vi ? vi : 0, ui.lookOf[Si] = Ui, Ii && (ui.rootOf[Si] = ii, ui.maskOf[Si] = mi, ui.joinableOf[Si] = Ri === Wi.m ? 0 : (0, Wi.K)(Ri));
          let Pi = ui.paneVariants.get(ii);
          Pi || (Pi = [], ui.paneVariants.set(ii, Pi)), Pi[Gi(Ri, mi, vi)] = Si
        },
        Ii = (ii, ui, ei, Ri, mi) => {
          const li = (0, Wi.O)(ei);
          for (const Gi of (0, Wi.hb)(ei) ? [li, (0, Wi.mb)(li)] : [(0, Wi.I)(ei)]) Ui(ii, ui, Wi.m, ei, (0, Wi.$)(Ri, Wi.m, ei, Gi), mi, Gi)
        };
      for (const mi of Object.keys(ei.n)) {
        const ii = ei.n[mi];
        if (Number.isNaN(Number(mi)) && "" === ii.meta.metaStr)
          if ((0, Ri.t)(mi, ei.n)) {
            const li = [];
            for (let Ui = 0; Ui <= Ri.b; Ui++) {
              const Wi = (0, ei.q)((0, Ri.s)(mi, Ui));
              li.push(Wi), ui.rootOf[Wi] = ii.id, ui.maskOf[Wi] = Ui, ui.joinableOf[Wi] = Ri.b, Wi !== ii.id && 0 !== Ui && (ui.lookOf[Wi] = ii.id)
            }
            ui.variants.set(ii.id, li);
            const Gi = (0, ei.q)((0, Wi.W)(mi), !0);
            if (null !== Gi) {
              for (const ui of [Wi.h, Wi.g])
                for (const ei of (0, Wi.S)(ui)) Ui(Gi, ii.id, ui, ei, (0, Wi.$)((0, Wi.W)(mi), ui, ei), !0, ui);
              for (const ui of Wi.l)
                for (const Ui of Wi.r) Ii(Gi, ii.id, ui | Ui, (0, Wi.W)(mi), !0)
            }
          } else if ((0, Wi.jb)(mi)) {
          const ui = (0, Wi.W)(mi),
            Ri = (0, ei.q)(ui, !0);
          if (null !== Ri) {
            for (const ei of [Wi.h, Wi.g]) Ui(Ri, ii.id, ei, 0, (0, Wi.pb)(ui, ei), !1, ei);
            for (const Ui of Wi.l) Ii(Ri, ii.id, Ui, ui, !1)
          }
        }
      }
      for (const Wi of Object.keys(ei.n)) {
        var vi;
        const ii = ei.n[Wi];
        if (!Number.isNaN(Number(Wi)) || !0 !== ii.connectedTexture || !((0, mi.u)(Wi) in ei.n)) continue;
        const Ui = (0, mi.r)(null !== (vi = ii.texturePerSide) && void 0 !== vi ? vi : []),
          li = [];
        for (let Gi = 0; Gi < 16; Gi++) {
          const Ii = (0, mi.t)(Ui, Gi),
            vi = (0, ei.q)((0, mi.v)(Wi, Ii, Ui));
          li[Ii] = vi, ui.rootOf[vi] = ii.id, ui.maskOf[vi] = Ii, ui.joinableOf[vi] = Ri.b & ~Ui, ui.fixedOf[vi] = Ui
        }
        ui.variants.set(ii.id, li)
      }
      return li = ui, ui
    }

    function vi(ii) {
      return Ii().rootOf[ii] || void 0
    }

    function Si(ii) {
      var ui;
      return null !== (ui = Ii().maskOf[ii]) && void 0 !== ui ? ui : -1
    }

    function Pi(ii) {
      var ui;
      return null !== (ui = Ii().joinableOf[ii]) && void 0 !== ui ? ui : 0
    }

    function Di(ii) {
      var ui;
      return null !== (ui = Ii().fixedOf[ii]) && void 0 !== ui ? ui : 0
    }

    function Zi(ii) {
      var ui;
      return null !== (ui = Ii().paneAxisOf[ii]) && void 0 !== ui ? ui : 0
    }

    function Xi(ii) {
      return Ii().paneRootOf[ii] || void 0
    }

    function Qi(ii) {
      var ui;
      return null !== (ui = Ii().paneArmsOf[ii]) && void 0 !== ui ? ui : 0
    }

    function zi(ii) {
      return Ii().paneSheetOf[ii] || void 0
    }

    function Yi(ii, ui, Ui, ei) {
      var Ri;
      if (ui === Wi.m && (0, Wi.hb)(Ui) && void 0 === ei) throw new Error(`The L of ${ii} with joins ${Ui} needs its sheet`);
      const mi = 0 === (Ui & ~(ui === Wi.m ? 63 : (0, Wi.K)(ui))) ? null === (Ri = Ii().paneVariants.get(ii)) || void 0 === Ri ? void 0 : Ri[Gi(ui, Ui, ei)] : void 0;
      if (void 0 === mi) throw new Error(`No glass pane variant of ${ii} across ${ui} with joins ${Ui}`);
      return mi
    }

    function di(ii, ui) {
      const Ui = vi(ii),
        ei = Zi(ii);
      if (void 0 === Ui) throw new Error(`${ii} is no connected glass`);
      return 0 === ei ? function(ii, ui) {
        var Ui;
        const ei = null === (Ui = Ii().variants.get(ii)) || void 0 === Ui ? void 0 : Ui[ui];
        if (void 0 === ei) throw new Error(`No connected glass variant of ${ii} with joins ${ui}`);
        return ei
      }(Ui, ui) : Yi(Ui, ei, ui, zi(ii))
    }

    function si(ii, ui) {
      const Ui = vi(ii),
        ei = Zi(ii);
      return void 0 !== Ui && ei !== Wi.m && vi(ui) === Ui && Zi(ui) === ei
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);