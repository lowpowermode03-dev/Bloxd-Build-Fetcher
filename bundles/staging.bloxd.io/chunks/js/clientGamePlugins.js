export const id = 36;
export const ids = [36];
export const modules = {
  42442: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Lt,
      i: () => Yt
    });
    var kt = Bt(69),
      St = Bt(19),
      Nt = Bt(1895);
    const gt = "crouchKeyHint";

    function Lt(tt) {
      St.g.Fx(gt, tt)
    }

    function Yt() {
      const [tt, rt] = (0, kt.useState)(!1), Bt = (0, kt.useRef)(null);
      return (0, Nt.e)("crouchKeyHint", (tt => {
        null !== Bt.current && clearTimeout(Bt.current), rt(tt > 0), Bt.current = tt > 0 ? setTimeout((() => {
          rt(!1)
        }), tt) : null
      })), (0, kt.useEffect)((() => () => {
        null !== Bt.current && clearTimeout(Bt.current)
      }), []), tt
    }
  },
  65153: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Dt,
      f: () => kt,
      h: () => Lt,
      j: () => St,
      k: () => gt
    });
    const kt = 1.001,
      St = .501,
      Nt = .025,
      gt = .75;
    const Lt = .08,
      Yt = 4;

    function Dt() {
      const tt = St,
        rt = Nt,
        Bt = tt - rt / 2,
        kt = (2 * tt - 2 * rt) / (2 * Yt - 1),
        gt = [];
      for (const St of [-Bt, Bt])
        for (const Nt of [-Bt, Bt])
          for (let Bt = 0; Bt < Yt; Bt++) {
            const Lt = -tt + rt + kt * (2 * Bt + .5);
            gt.push([kt, rt, rt, Lt, St, Nt]), gt.push([rt, kt, rt, St, Lt, Nt]), gt.push([rt, rt, kt, St, Nt, Lt])
          }
      for (const St of [-Bt, Bt])
        for (const tt of [-Bt, Bt])
          for (const kt of [-Bt, Bt]) gt.push([rt, rt, rt, St, tt, kt]);
      return gt
    }
  },
  54562: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Nt,
      f: () => gt
    });
    var kt = Bt(3846);

    function St(tt) {
      return void 0 === tt ? void 0 : [tt[0], tt[1], tt[2]]
    }

    function Nt(tt) {
      const rt = tt.particles;
      return {
        opts: {
          texture: rt.texture,
          capacity: rt.capacity,
          minLifeTime: rt.minLifeTime,
          maxLifeTime: rt.maxLifeTime,
          minSize: rt.minSize,
          maxSize: rt.maxSize,
          minEmitPower: rt.minEmitPower,
          maxEmitPower: rt.maxEmitPower,
          emitRate: rt.emitRate,
          gravity: St(rt.gravity),
          dir1: St(rt.dir1),
          dir2: St(rt.dir2),
          colorGradients: rt.colorGradients,
          blendMode: rt.blendMode
        },
        half: [rt.width / 2, rt.height / 2, rt.depth / 2]
      }
    }

    function gt(tt, rt) {
      const Bt = Bt => {
        switch (tt.blendMode) {
          case kt.b.OneOne:
            return [Bt[0] * rt, Bt[1] * rt, Bt[2] * rt, Bt[3]];
          case kt.b.Multiply:
            return [255 - (255 - Bt[0]) * rt, 255 - (255 - Bt[1]) * rt, 255 - (255 - Bt[2]) * rt, Bt[3]];
          default:
            return [Bt[0], Bt[1], Bt[2], Bt[3] * rt]
        }
      };
      return {
        ...tt,
        colorGradients: tt.colorGradients.map((tt => ({
          ...tt,
          minColor: Bt(tt.minColor),
          ...tt.maxColor && {
            maxColor: Bt(tt.maxColor)
          }
        })))
      }
    }
  },
  8154: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => dt,
      e: () => xt
    });
    var kt = Bt(8159),
      St = Bt(13);
    const Nt = .25,
      gt = .85,
      Lt = .02,
      Yt = .01;

    function Dt(tt, rt, Bt, kt, St, Nt, Lt) {
      const {
        waveform: Yt,
        pitchHz: Dt,
        attackMs: dt,
        releaseMs: xt,
        lowpassHz: nt
      } = Bt, Ut = St + kt.durationMs / 1e3, Mt = Dt * 2 ** (kt.semitones / 12), it = tt.createOscillator();
      it.type = Yt, it.frequency.setValueAtTime(Mt, St), it.frequency.exponentialRampToValueAtTime(Mt * 2 ** (kt.glideSemitones / 12), Ut);
      const Wt = St + Math.min(dt, kt.durationMs) / 1e3,
        ft = tt.createGain();
      ft.gain.setValueAtTime(0, St), ft.gain.linearRampToValueAtTime(Nt, Wt), ft.gain.linearRampToValueAtTime(Nt * gt, Math.max(Wt, Ut - xt / 1e3)), ft.gain.linearRampToValueAtTime(0, Ut);
      const Kt = [it];
      if (null !== nt) {
        const rt = tt.createBiquadFilter();
        rt.type = "lowpass", rt.frequency.value = nt, Kt.push(rt)
      }
      Kt.push(ft, rt);
      for (let gt = 1; gt < Kt.length; gt++) Kt[gt - 1].connect(Kt[gt]);
      return it.onended = () => {
        for (const tt of Kt.slice(0, -1)) tt.disconnect();
        Lt()
      }, it.start(St), it.stop(Ut), it
    }

    function dt(tt, rt, Bt, kt, St, gt) {
      if (0 === kt.length) return gt(), () => {};
      const dt = Nt * Bt.volume * St,
        xt = tt.createGain();
      xt.connect(rt);
      const nt = tt.currentTime + Lt,
        Ut = new Set;
      for (const Nt of kt) {
        const rt = Dt(tt, xt, Bt, Nt, nt + Nt.atMs / 1e3, dt * Nt.level, (() => {
          Ut.delete(rt), 0 === Ut.size && (xt.disconnect(), gt())
        }));
        Ut.add(rt)
      }
      return () => {
        const rt = tt.currentTime;
        xt.gain.setTargetAtTime(0, rt, Yt);
        for (const tt of Ut) try {
          tt.stop(rt + 5 * Yt)
        } catch {}
      }
    }

    function xt(tt, rt) {
      var Bt;
      const Nt = kt.Howler.ctx,
        gt = kt.Howler.masterGain;
      if (!Nt || !gt || !St.e.get("soundOnFromAd")) return () => {};
      const Lt = kt.Howler;
      return null === (Bt = Lt._autoResume) || void 0 === Bt || Bt.call(Lt), dt(Nt, gt, tt, rt, St.e.get("soundVolume"), (() => {
        var tt;
        null === (tt = Lt._autoSuspend) || void 0 === tt || tt.call(Lt)
      }))
    }
  },
  65127: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      closeClientGame: () => KB,
      createDefaultClientPlugins: () => fB
    });
    var kt = Bt(155);

    function St() {
      let tt;
      return {
        onCreate(rt) {
          tt = rt
        },
        altVetoBlocks: ["Iron Chest"],
        onPlayerAttemptAltAction(rt, Bt, St, Nt, gt, Lt) {
          var Yt, Dt;
          if ("Iron Chest" !== tt.getMetaInfo(gt).rootName) return;
          if (!tt.hasEffect(rt, "Thief")) return;
          const dt = tt.getBlockData(Bt, St, Nt);
          return tt.getPlayerDbId(rt) !== (null === dt || void 0 === dt || null === (Yt = dt.persisted) || void 0 === Yt || null === (Dt = Yt.shared) || void 0 === Dt ? void 0 : Dt.ownerDbId) ? (tt.sendMessage(rt, [{
            str: {
              translationKey: "ironChest:thievesCannotOpen"
            },
            style: {
              color: kt.w.redUiText
            }
          }]), "preventAction") : void 0
        }
      }
    }
    var Nt = Bt(3846),
      gt = Bt(799);
    const Lt = 8.4,
      Yt = 1e-4,
      Dt = .15,
      dt = .04,
      xt = [.12, .04, .12],
      nt = 26,
      Ut = {
        texture: "fishingFishSilhouette",
        mipmaps: !1,
        capacity: 1,
        minLifeTime: Yt,
        maxLifeTime: Yt,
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
        blendMode: Nt.b.Standard
      },
      Mt = {
        texture: "bubble",
        mipmaps: !1,
        capacity: 96,
        minLifeTime: .3,
        maxLifeTime: .65,
        minSize: .08,
        maxSize: .19,
        minEmitPower: .2,
        maxEmitPower: .55,
        emitRate: nt,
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
        blendMode: Nt.b.Standard
      },
      it = [0, 0, 0],
      Wt = [0, 0, 0];

    function ft(tt) {
      const rt = new Map;
      let Bt = null;

      function kt(tt) {
        var rt, Bt;
        null === (rt = tt.bubbles) || void 0 === rt || rt.stop(), null === (Bt = tt.fish) || void 0 === Bt || Bt.stop()
      }

      function St(Bt) {
        if (!Bt.readDrawnPosition(tt, Wt)) {
          for (const tt of rt.values()) {
            var kt;
            null === (kt = tt.bubbles) || void 0 === kt || kt.setEmitRate(0)
          }
          return
        }
        const St = performance.now();
        for (const [tt, gt] of rt) {
          var Nt;
          if (null === (Nt = gt.bubbles) || void 0 === Nt || Nt.setEmitRate(0), !Bt.readDrawnPosition(tt, it)) continue;
          if (!((it[0] - Wt[0]) ** 2 + (it[1] - Wt[1]) ** 2 + (it[2] - Wt[2]) ** 2 < 900)) continue;
          const rt = Math.max(0, gt.biteAt - St),
            kt = gt.approachDurationMs > 0 ? Math.min(1, 1 - rt / gt.approachDurationMs) : 1,
            Yt = (gt.approachDurationMs - rt) / 1e3,
            ft = gt.phase + .25 * Math.sin(1.7 * Yt + gt.phase),
            Kt = Math.min(gt.approachDurationMs / 3e3 * 2.8, Lt) * (1 - kt) * (1 + .15 * Math.sin(2.1 * Yt + gt.phase)),
            Zt = Math.min(1, 4 * (1 - kt)),
            Xt = (.45 * Math.sin(4.1 * Yt + gt.phase) + .18 * Math.sin(9.7 * Yt + 2 * gt.phase)) * Zt,
            Qt = it[0] + Math.cos(ft) * Kt - Math.sin(ft) * Xt,
            wt = Math.ceil(gt.surfaceY),
            ht = it[2] + Math.sin(ft) * Kt + Math.cos(ft) * Xt,
            {
              fishAt: Ot,
              bubblesAt: jt
            } = gt;
          Ot[0] = jt[0] = Qt, Ot[1] = wt + Dt, jt[1] = wt + dt, Ot[2] = jt[2] = ht, gt.fish ??= Bt.createParticles(Ut, {
            pos: Ot
          }), gt.fish.moveTo(Ot), gt.fish.emit(1), gt.bubbles ??= Bt.createParticles(Mt, {
            pos: jt,
            half: xt
          }), gt.bubbles.moveTo(jt), gt.bubbles.setEmitRate(nt + 32 * (.5 + .5 * Math.sin(9 * Yt + gt.phase)) ** 4 + 13 * kt)
        }
      }
      return {
        onCreate(tt) {
          Bt = tt
        },
        onAfterRender() {
          Bt && St(Bt)
        },
        onClose() {
          for (const tt of rt.values()) kt(tt);
          rt.clear(), Bt = null
        },
        onReceivedMessageFromServer(tt, Bt) {
          if (tt !== gt.x) return;
          const {
            hookId: St,
            waiting: Nt
          } = Bt;
          if (Nt) rt.has(St) || rt.set(St, {
            bubbles: null,
            fish: null,
            fishAt: [0, 0, 0],
            bubblesAt: [0, 0, 0],
            biteAt: performance.now() + Nt.remainingMs,
            approachDurationMs: Nt.durationMs,
            surfaceY: Nt.surfaceY,
            phase: Math.random() * Math.PI * 2
          });
          else {
            const tt = rt.get(St);
            tt && kt(tt), rt.delete(St)
          }
        }
      }
    }
    var Kt = Bt(8154),
      Zt = Bt(8145);

    function Xt(tt) {
      let rt, Bt = null,
        kt = null;
      const St = () => {
        var tt;
        null === (tt = kt) || void 0 === tt || tt(), kt = null
      };
      return {
        onCreate(kt) {
          rt = kt, Bt = rt.getClientOption(tt, "dialogue")
        },
        onAfterRender() {
          if (!rt) return;
          const Nt = rt.getClientOption(tt, "dialogue");
          if (Nt === Bt) return;
          if (Bt = Nt, St(), !Nt || !1 === Nt.animateIn) return;
          const {
            plan: gt,
            synth: Lt
          } = (0, Zt.g)(Nt);
          Lt && (kt = (0, Kt.e)(Lt, gt.blips))
        },
        onClose: St
      }
    }
    var Qt = Bt(10103),
      wt = Bt(65131);
    const ht = [
        [-.3125, -.25],
        [.3125, -.25],
        [.3125, .25],
        [-.3125, .25]
      ],
      Ot = [0, 1 / 3, 1, 1 / 3, 1, 0, 0, 0],
      jt = [0, 1, 2, 0, 2, 3];

    function Pt(tt, rt, Bt) {
      var kt;
      let [St, Nt, gt] = rt;
      if (tt.hasPackModel("Furnace")) return null;
      const Lt = ((null !== (kt = tt.getMetaInfo(Bt).rot) && void 0 !== kt ? kt : 1) - 1) * Math.PI / 2,
        Yt = Math.PI + Lt,
        Dt = Math.cos(Yt),
        dt = Math.sin(Yt),
        xt = [];
      for (const [Mt, it] of ht) xt.push(Mt * Dt, it, -Mt * dt);
      const nt = {
          positions: xt,
          indices: jt,
          uvs: Ot
        },
        Ut = [St + .5 + .51 * Math.sin(Lt), Nt + .375, gt + .5 + .51 * Math.cos(Lt)];
      return tt.createGameMesh(nt, {
        kind: "furnaceFire"
      }, Ut)
    }

    function ct(tt) {
      return Math.floor(tt / 200) % 3
    }

    function bt(tt, rt, Bt) {
      tt.setGameMesh(rt, {
        uvOffset: [0, Bt / 3]
      })
    }
    const mt = [.12, .025, .12],
      yt = Qt.e,
      Ft = [{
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
          blendMode: Nt.b.Standard,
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
          blendMode: Nt.b.Add,
          soft: !1
        },
        perSecond: 6
      }];

    function pt(tt, rt) {
      var Bt;
      const kt = tt.getMetaInfo(rt);
      return "Furnace" === kt.rootName ? null !== (Bt = kt.rot) && void 0 !== Bt ? Bt : 1 : null
    }
    class st {
      constructor() {
        this.puffers = null, this.smokes = [], this.renderFrame = 0, this.shownFireFrame = -1, this.centre = [0, 0, 0]
      }
      start(tt, rt) {
        const Bt = tt.getBlockId(rt[0], rt[1], rt[2]),
          kt = pt(tt, Bt);
        if (null === kt) return;
        const St = performance.now();
        let Nt = this.smokes.find((tt => tt.pos[0] === rt[0] && tt.pos[1] === rt[1] && tt.pos[2] === rt[2] && tt.rot === kt));
        if (Nt || (Nt = {
            pos: [rt[0], rt[1], rt[2]],
            rot: kt,
            endMs: St,
            lastBurstMs: -1 / 0,
            pending: new Array(Ft.length).fill(0),
            fire: Pt(tt, rt, Bt)
          }, this.smokes.push(Nt), null !== Nt.fire && (bt(tt, Nt.fire, ct(St)), this.shownFireFrame = -1)), Nt.endMs = St + yt, this.smokes.length > 4) {
          const rt = this.smokes.reduce(((tt, rt) => rt.endMs < tt.endMs ? rt : tt));
          Ct(tt, rt), this.smokes.splice(this.smokes.indexOf(rt), 1)
        }
        St - Nt.lastBurstMs >= 300 && (Nt.lastBurstMs = St, Ft.forEach(((tt, rt) => {
          Nt.pending[rt] += tt.style.count
        })))
      }
      onAfterRender(tt, rt) {
        if (0 === this.smokes.length) return;
        this.renderFrame++;
        const Bt = performance.now();
        this.smokes = this.smokes.filter((rt => {
          const [kt, St, Nt] = rt.pos, gt = Bt < rt.endMs && pt(tt, tt.getBlockId(kt, St, Nt)) === rt.rot;
          return gt || Ct(tt, rt), gt
        }));
        const kt = ct(Bt);
        if (kt !== this.shownFireFrame) {
          this.shownFireFrame = kt;
          for (const rt of this.smokes) null !== rt.fire && bt(tt, rt.fire, kt)
        }
        if (!tt.particlesEnabled()) {
          for (const tt of this.smokes) tt.pending.fill(0);
          return
        }
        const St = Math.min(rt, 250) / 1e3;
        for (const Nt of this.smokes) {
          const [rt, kt, gt] = Nt.pos;
          if (0 !== tt.getBlockId(rt, kt + 1, gt)) {
            Nt.pending.fill(0);
            continue
          }
          const Lt = (Nt.endMs - Bt) / yt,
            Yt = this.centre;
          Yt[0] = rt + .5, Yt[1] = kt + 1.275, Yt[2] = gt + .5, Ft.forEach(((rt, Bt) => {
            Nt.pending[Bt] += rt.perSecond * Lt * St;
            const kt = Math.floor(Nt.pending[Bt]);
            kt > 0 && this.emit(tt, Bt, Yt, kt) && (Nt.pending[Bt] -= kt)
          }))
        }
      }
      dispose(tt) {
        for (const Bt of this.smokes) Ct(tt, Bt);
        this.smokes = [];
        for (const Bt of null !== (rt = this.puffers) && void 0 !== rt ? rt : []) {
          var rt;
          Bt.dispose()
        }
        this.puffers = null
      }
      emit(tt, rt, Bt, kt) {
        return this.puffers ??= Ft.map((tt => {
          let {
            style: rt,
            perSecond: Bt
          } = tt;
          const kt = (rt.count / .3 + Bt) * rt.life[1];
          return new wt.i(rt, Math.ceil(4 * kt), mt)
        })), this.puffers[rt].emit(tt, Bt, this.renderFrame, kt)
      }
    }

    function Ct(tt, rt) {
      null !== rt.fire && (tt.disposeGameMesh(rt.fire), rt.fire = null)
    }

    function Vt() {
      let tt;
      const rt = new st;
      return {
        onCreate(rt) {
          tt = rt
        },
        onReceivedMessageFromServer(Bt, kt) {
          Bt === gt.B && rt.start(tt, kt)
        },
        onAfterRender(Bt) {
          rt.onAfterRender(tt, Bt)
        },
        onClose() {
          rt.dispose(tt)
        }
      }
    }
    var Tt = Bt(931),
      ut = Bt(54180),
      Jt = Bt(39409),
      At = Bt(147),
      qt = Bt(3240),
      zt = Bt(4684);
    const lt = {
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
      ot = ["hat", "head"];
    class et {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        this.random = tt, this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          moving: !1,
          clip: void 0
        }, this.mF = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
      }
      step(tt) {
        var rt;
        const {
          feet: Bt,
          heading: kt,
          tuning: St
        } = tt, Nt = Math.min(Math.max(tt.dt, 0), .1), {
          pose: gt,
          mF: Lt,
          target: Yt
        } = this;
        if (this.started && Nt > 0) {
          const tt = Math.hypot(Bt[0] - this.lastFeet[0], Bt[1] - this.lastFeet[1], Bt[2] - this.lastFeet[2]);
          this.speed += (tt / Nt - this.speed) * Math.min(Nt / .15, 1)
        }
        this.lastFeet[0] = Bt[0], this.lastFeet[1] = Bt[1], this.lastFeet[2] = Bt[2];
        const Dt = this.speed > .3;
        this.stillS = Dt ? 0 : this.stillS + Nt;
        const dt = this.stillS >= .6 && !this.tricking(St) ? "perched" : "flying";
        "flying" === dt && "perched" === gt.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += Nt, this.stepTrick(St, "flying" === dt && Dt && this.sinceTakeOffS >= .4, Nt), gt.mode = dt, gt.moving = Dt;
        const xt = Math.sin(kt),
          nt = Math.cos(kt);
        "perched" === dt ? (It(Yt, Bt, St.perchOffset, xt, nt), Yt[1] += tt.headTopY - Bt[1]) : (It(Yt, Bt, St.followOffset, xt, nt), Yt[1] += function(tt, rt) {
          return tt.bobAmplitude * Math.sin(2 * Math.PI * tt.bobHz * rt)
        }(St, tt.timeS));
        const {
          pos: Ut
        } = gt, Mt = Math.hypot(Yt[0] - Ut[0], Yt[1] - Ut[1], Yt[2] - Ut[2]);
        if (!this.started || Mt > 8 || "perched" === dt && (this.perchLocked || Mt < .05)) this.perchLocked = this.started && "perched" === dt, Ut[0] = Yt[0], Ut[1] = Yt[1], Ut[2] = Yt[2], Lt[0] = Lt[1] = Lt[2] = 0;
        else {
          const tt = St.followStiffness;
          for (let rt = 0; rt < 3; rt++) Lt[rt] += (tt * tt * (Yt[rt] - Ut[rt]) - 2 * tt * Lt[rt]) * Nt, Ut[rt] += Lt[rt] * Nt
        }
        const it = kt + St.yawOffset;
        var Wt;
        return this.started ? gt.yaw += ((Wt = it - gt.yaw) - 2 * Math.PI * Math.round(Wt / (2 * Math.PI))) * Math.min(8 * Nt, 1) : gt.yaw = it, this.started = !0, gt.seated = "perched" === dt && this.perchLocked, gt.clip = null === (rt = St.clips) || void 0 === rt ? void 0 : rt[this.Ck(dt, St)], gt
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
      }
      tricking(tt) {
        return void 0 !== tt.trick && this.trickS < tt.trick.lengthS
      }
      stepTrick(tt, rt, Bt) {
        var kt;
        this.trickS += Bt;
        const {
          trick: St
        } = tt;
        St && void 0 !== (null === (kt = tt.clips) || void 0 === kt ? void 0 : kt.trick) && rt && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(St)), this.untilTrickS -= Bt, this.untilTrickS <= 0 && !this.tricking(tt) && (this.trickS = 0, this.untilTrickS = this.trickGap(St)))
      }
      trickGap(tt) {
        let {
          minGapS: rt,
          maxGapS: Bt
        } = tt;
        return rt + (Bt - rt) * this.random()
      }
      Ck(tt, rt) {
        return "perched" === tt ? this.perchLocked ? "perch" : "land" : this.tricking(rt) ? "trick" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function Ht(tt, rt) {
      let Bt = zt.d;
      for (const kt of ot) {
        const St = tt[kt];
        if (void 0 === St) continue;
        const Nt = (0, At.c)(lt[kt], St);
        void 0 !== Nt && Nt > Bt && !vt((0, At.c)(qt.c[kt], St), rt) && (Bt = Nt)
      }
      return (Bt - zt.d) / 64
    }

    function vt(tt, rt) {
      var Bt;
      const kt = null !== (Bt = null === tt || void 0 === tt ? void 0 : tt.attachments) && void 0 !== Bt ? Bt : [];
      return kt.length > 0 && kt.every((tt => {
        var Bt, kt;
        return null !== (Bt = null === (kt = tt.hideOnArmourPartsEquip) || void 0 === kt ? void 0 : kt.some(rt)) && void 0 !== Bt && Bt
      }))
    }

    function It(tt, rt, Bt, kt, St) {
      const [Nt, gt, Lt] = Bt;
      tt[0] = rt[0] + Nt * St + Lt * kt, tt[1] = rt[1] + gt, tt[2] = rt[2] - Nt * kt + Lt * St
    }
    var Gt = Bt(54562);
    class Rt {
      constructor(tt, rt, Bt) {
        this.api = tt, this.wearer = rt, this.name = Bt, this.model = null, this.madeFrom = null, this.perchedWith = null, this.motion = new et, this.trail = void 0, this.trailAllowed = !1, this.shown = !1, this.raised = 0, this.rise = 0, this.trail = new rr(tt, {
          local: !1
        })
      }
      update(tt) {
        var rt;
        const Bt = (0, Jt.j)(this.name);
        if (!Bt) return void this.dispose();
        if (!this.madeFrom || this.madeFrom.model === Bt.model && this.madeFrom.scale === Bt.scale || this.freeModel(), !this.model && (this.model = this.api.createCosmeticModel(Bt.model, Bt.scale), this.madeFrom = Bt, !this.model)) return this.trail.stop(), void this.raiseNametag(0);
        if (this.model.setOpacity(tt.opacity), !tt.petShown) return this.trail.update(this.trailOf(Bt, tt.opacity), null, 0), this.setShown(!1), this.raiseNametag(0), void this.motion.reset();
        const kt = this.motion.step({
          dt: tt.dt,
          feet: tt.feet,
          heading: tt.heading,
          headTopY: tt.headTopY + this.rise,
          tuning: Bt,
          timeS: tt.timeS
        });
        this.model.setPose(kt.pos, kt.yaw + Math.PI), this.model.setClip(null !== (rt = kt.clip) && void 0 !== rt ? rt : null);
        const St = kt.seated && tt.onDrawnHead ? Bt : null;
        St !== this.perchedWith && (this.perchedWith = St, this.setPerch()), this.setShown(!0), this.raiseNametag(Bt.nametagRaise + this.rise), this.trail.update(this.trailOf(Bt, tt.opacity), "flying" === kt.mode && kt.moving ? kt.pos : null, kt.yaw)
      }
      allowTrail(tt) {
        this.trailAllowed = tt
      }
      wearOver(tt) {
        tt !== this.rise && (this.rise = tt, this.setPerch())
      }
      refreshNametag() {
        0 !== this.raised && this.api.setNametagOffset(this.wearer, this.raised)
      }
      dispose() {
        this.freeModel(), this.trail.stop(), this.raiseNametag(0)
      }
      trailOf(tt, rt) {
        return this.trailAllowed && tt.trail ? tr(tt.trail, rt) : null
      }
      raiseNametag(tt) {
        tt !== this.raised && (this.raised = tt, this.api.setNametagOffset(this.wearer, tt))
      }
      freeModel() {
        var tt;
        null === (tt = this.model) || void 0 === tt || tt.dispose(), this.model = null, this.madeFrom = null, this.perchedWith = null, this.shown = !1, this.motion.reset()
      }
      setPerch() {
        var tt;
        const rt = this.perchedWith;
        var Bt;
        if (!rt) return void(null === (Bt = this.model) || void 0 === Bt || Bt.setPerch(null));
        const [kt, St, Nt] = rt.perchOffset;
        null === (tt = this.model) || void 0 === tt || tt.setPerch({
          Fk: this.wearer,
          offset: [kt, St + this.rise, Nt],
          yaw: rt.yawOffset
        })
      }
      setShown(tt) {
        this.model && tt !== this.shown && (this.shown = tt, this.model.setVisible(tt))
      }
    }
    const Et = new WeakMap;

    function tr(tt, rt) {
      if (rt >= 1) return tt;
      let Bt = Et.get(tt);
      Bt || (Bt = new Map, Et.set(tt, Bt));
      let kt = Bt.get(rt);
      return kt || (kt = {
        particles: (0, Gt.f)(tt.particles, rt),
        offset: tt.offset
      }, Bt.set(rt, kt)), kt
    }
    class rr {
      constructor(tt, rt) {
        this.api = tt, this.opts = rt, this.particles = null, this.madeFrom = null, this.half = [0, 0, 0], this.emitting = !1, this.centre = [0, 0, 0]
      }
      update(tt, rt, Bt) {
        let kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== rt;
        if (tt !== this.madeFrom && this.stop(), !tt) return;
        const St = kt && null !== rt;
        if (rt) {
          const {
            centre: kt
          } = this;
          if (It(kt, rt, tt.offset, Math.sin(Bt), Math.cos(Bt)), this.particles) this.particles.moveTo(kt, this.half);
          else if (St) {
            const rt = (0, Gt.d)(tt);
            this.half = rt.half, this.particles = this.api.createParticles({
              ...rt.opts,
              isLocal: this.opts.local
            }, {
              pos: kt,
              half: rt.half
            }), this.madeFrom = tt, this.emitting = !0
          }
        }
        this.particles && St !== this.emitting && (this.emitting = St, this.particles.setEmitRate(St ? tt.particles.emitRate : 0))
      }
      stop() {
        var tt;
        null === (tt = this.particles) || void 0 === tt || tt.stop(), this.particles = null, this.madeFrom = null
      }
    }
    class Br {
      constructor(tt, rt) {
        this.name = rt, this.particles = void 0, this.particles = new rr(tt, {
          local: !0
        })
      }
      update(tt) {
        const rt = (0, Jt.g)(this.name),
          Bt = null !== rt && tt.auraShown;
        this.particles.update(rt && tr(rt, tt.opacity), tt.placed ? tt.feet : null, tt.heading, Bt)
      }
      stop() {
        this.particles.stop()
      }
    }
    const kr = .25,
      Sr = 48,
      Nr = 4,
      gr = 24,
      Lr = 12,
      Yr = 12,
      Dr = .6,
      dr = 1 / Tt.h.playerEyeToHeightRatio;

    function xr(tt, rt, Bt) {
      const kt = tt.filter((tt => tt[rt] <= Sr));
      return kt.sort(((tt, Bt) => tt[rt] - Bt[rt])), new Set(kt.slice(0, Bt).map((tt => tt.id)))
    }

    function nr() {
      let tt;
      const rt = new Map;
      let Bt = 0,
        kt = 0;
      const St = [0, 0, 0],
        Nt = (0, ut.i)();
      let gt = !1,
        Lt = 0;
      const Yt = {
        feet: St,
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

      function Dt(tt) {
        var rt, Bt;
        null === (rt = tt.pet) || void 0 === rt || rt.dispose(), null === (Bt = tt.aura) || void 0 === Bt || Bt.stop()
      }

      function dt(rt, Bt) {
        var kt, Nt;
        const {
          id: gt
        } = rt, Dt = tt.readDrawnPosition(gt, St) ? tt.getDrawnHeading(gt) : null, dt = null === Dt ? null : tt.getDrawnEyeHeight(gt);
        Yt.placed = null !== Dt && null !== dt, Yt.petShown = !1, Yt.auraShown = !1;
        let xt = !1;
        if (null !== Dt && null !== dt) {
          const kt = Bt.cameraPosition;
          Yt.heading = Dt, Yt.headTopY = St[1] + dt * dr;
          const Nt = tt.isAlive(gt);
          if (xt = Nt && tt.isLocalPlayer(gt) && Math.hypot(kt[0] - St[0], kt[1] - St[1] - dt, kt[2] - St[2]) < Dr, Yt.onDrawnHead = !xt, xt) Yt.heading = Bt.cameraHeading, Yt.petShown = null !== rt.pet && tt.showOwnInFirstPerson(rt.pet.name), Yt.auraShown = null !== rt.aura && tt.showOwnInFirstPerson(rt.aura.name);
          else {
            const Bt = Nt && tt.isEntityDrawn(gt);
            Yt.petShown = Bt, Yt.auraShown = Bt, Bt && (rt.opacity = tt.getServerOpacity(gt))
          }
        }
        Yt.opacity = xt ? 1 : rt.opacity, null === (kt = rt.pet) || void 0 === kt || kt.update(Yt), null === (Nt = rt.aura) || void 0 === Nt || Nt.update(Yt), Lt += (rt.pet && Yt.petShown ? 1 : 0) + (rt.aura && Yt.auraShown ? 1 : 0)
      }
      return {
        onCreate(rt) {
          tt = rt
        },
        onAfterRender(xt, nt) {
          const Ut = xt / 1e3;
          kt += Ut, Bt -= Ut, Bt <= 0 && (Bt = kr, function(Bt) {
            const kt = [];
            (0, ut.e)(Nt);
            for (const gt of tt.getPlayerIds()) {
              const Lt = tt.getPlayerCosmetics(gt);
              if (!Lt || !tt.readDrawnPosition(gt, St)) continue;
              const Yt = (0, Jt.e)(Lt, "pet"),
                Dt = (0, Jt.e)(Lt, "aura"),
                dt = Math.hypot(St[0] - Bt[0], St[1] - Bt[1], St[2] - Bt[2]);
              if (dt <= Sr && tt.isAlive(gt) && (tt.isLocalPlayer(gt) || tt.isEntityDrawn(gt)) && (0, ut.s)(Nt, Lt, null !== Dt, null !== Yt), null === Yt && null === Dt) continue;
              const xt = rt.get(gt);
              kt.push({
                id: gt,
                pet: Yt,
                aura: Dt,
                rise: null === Yt ? 0 : Ht(Lt, (rt => tt.isArmourPartWorn(gt, rt))),
                petDist: null === Yt ? 1 / 0 : dt - (null !== xt && void 0 !== xt && xt.pet ? Nr : 0),
                auraDist: null === Dt ? 1 / 0 : dt - (null !== xt && void 0 !== xt && xt.aura ? Nr : 0)
              })
            }
            const Lt = xr(kt, "petDist", gr),
              Yt = tt.particlesEnabled(),
              dt = Yt ? xr(kt, "auraDist", Lr) : new Set,
              xt = Yt ? xr(kt.filter((tt => {
                var rt;
                return null !== tt.pet && Lt.has(tt.id) && void 0 !== (null === (rt = (0, Jt.j)(tt.pet)) || void 0 === rt ? void 0 : rt.trail)
              })), "petDist", Yr) : new Set,
              nt = new Set;
            for (const {
                id: St,
                pet: Nt,
                aura: gt,
                rise: Dt
              }
              of kt) {
              var Ut, Mt, it, Wt, ft;
              const Bt = null !== (Ut = rt.get(St)) && void 0 !== Ut ? Ut : {
                  id: St,
                  pet: null,
                  aura: null,
                  opacity: 1
                },
                kt = Lt.has(St) ? Nt : null,
                Yt = dt.has(St) ? gt : null;
              var Kt, Zt, Xt;
              (null === (Mt = Bt.pet) || void 0 === Mt ? void 0 : Mt.name) !== kt ? (null === (Kt = Bt.pet) || void 0 === Kt || Kt.dispose(), Bt.pet = null === kt ? null : new Rt(tt, St, kt)) : null === (Zt = Bt.pet) || void 0 === Zt || Zt.refreshNametag(), null === (it = Bt.pet) || void 0 === it || it.wearOver(Dt), null === (Wt = Bt.pet) || void 0 === Wt || Wt.allowTrail(xt.has(St)), (null === (ft = Bt.aura) || void 0 === ft ? void 0 : ft.name) !== Yt && (null === (Xt = Bt.aura) || void 0 === Xt || Xt.stop(), Bt.aura = null === Yt ? null : new Br(tt, Yt)), (Bt.pet || Bt.aura) && (rt.set(St, Bt), nt.add(St))
            }
            for (const [tt, St] of rt) nt.has(tt) || (Dt(St), rt.delete(tt));
            gt = !0
          }(nt.cameraPosition)), Yt.dt = Ut, Yt.timeS = kt, Lt = 0;
          for (const tt of rt.values()) dt(tt, nt);
          gt && (gt = !1, (0, ut.k)(Nt, Lt))
        },
        onClose() {
          for (const tt of rt.values()) Dt(tt);
          rt.clear()
        }
      }
    }
    var Ur = Bt(13091),
      Mr = Bt(9997),
      ir = Bt(65135),
      Wr = Bt(10088),
      fr = Bt(1739),
      Kr = Bt(2544),
      Zr = Bt(13),
      Xr = Bt(2600),
      Qr = Bt(1825),
      wr = Bt(42442),
      hr = Bt(2542),
      Or = Bt(1704),
      jr = Bt(19),
      Pr = Bt(31);
    const cr = 10,
      br = "glassJoinCount",
      mr = "glassCrouchTipSeen",
      yr = 5e3,
      Fr = 2e3,
      pr = 3,
      ar = 3e5;
    let sr = !1,
      Cr = null,
      Vr = !1,
      Tr = 0;

    function ur() {
      return sr || !0 !== Pr.i.getItem(mr) || (sr = !0), sr
    }

    function Jr() {
      sr = !0, Pr.i.setItem(mr, !0)
    }

    function Ar(tt) {
      ur() || ("separate" !== tt ? (Cr ??= Number(Pr.i.getItem(br)) || 0, Cr < cr && (Cr++, Pr.i.setItem(br, Cr)), Cr < cr || Vr || !1 === Xr.c.values.canCrouch || qr() || (Vr = !0, (0, Or.o)(fr.u, {
        maxAgeMs: ar
      }).then((tt => {
        !0 !== tt || ur() || qr() ? Vr = !1 : function() {
          if (function() {
              if (Zr.e.get("isTouchScreen")) return jr.g.Fx("showBottomMessage", {
                message: [{
                  translationKey: "glassTip:crouchTouch"
                }],
                timeoutLength: yr,
                type: "Warning",
                raised: !0
              }), (0, wr.e)(yr), !0;
              const tt = function() {
                var tt;
                if ((0, Qr.j)()) return "";
                const rt = null === (tt = hr.t.crouch) || void 0 === tt ? void 0 : tt.find((tt => !(0, Kr.c)(tt) && "ControlLeft" !== tt && "ControlRight" !== tt));
                return (0, hr.j)(null !== rt && void 0 !== rt ? rt : (0, hr.n)("crouch"))
              }();
              return jr.g.Fx("showBottomMessage", {
                message: [tt ? {
                  translationKey: "glassTip:crouchKey",
                  params: {
                    key: tt
                  }
                } : {
                  translationKey: "glassTip:crouch"
                }],
                timeoutLength: yr,
                type: "Warning"
              }), !1
            }()) {
            const tt = (0, jr.j)("showBottomMessage", (() => {
                clearTimeout(rt), tt(), (0, wr.e)(0)
              })),
              rt = setTimeout(tt, yr)
          }
          const tt = (0, jr.j)("showBottomMessage", (() => {
              clearTimeout(rt), tt(), Tr++, Tr >= pr && Jr(), Vr = !1
            })),
            rt = setTimeout((() => {
              tt(), qr() || Jr(), Vr = !1
            }), Fr)
        }()
      })))) : Jr())
    }

    function qr() {
      return Zr.e.get("isUiHiddenByCamera") || Zr.e.get("isUiHiddenByPostMatch")
    }

    function zr(tt) {
      let rt;
      return {
        onCreate(tt) {
          rt = tt
        },
        onPlayerChangeBlock(Bt, kt, St, Nt, gt, Lt) {
          if (Bt !== tt || !(Lt in Mr.k)) return;
          const Yt = (0, Mr.o)(Lt);
          if (void 0 === (0, ir.v)(Yt) || 0 !== (0, ir.i)(Yt)) return;
          const Dt = (0, ir.e)(Yt),
            dt = (0, ir.h)(Yt);
          if (0 === (Dt & dt)) return void Ar("separate");
          Wr.i.some(((tt, Bt) => {
            let [gt, Lt, xt] = tt;
            const nt = rt.getBlockId(kt + gt, St + Lt, Nt + xt);
            return 0 !== (Dt & dt & 1 << Bt) && (0, ir.A)(Yt, nt) && 0 !== ((0, ir.e)(nt) & 1 << (0, Wr.r)(Bt))
          })) && Ar("joined")
        }
      }
    }
    const lr = "skyblockLoot",
      or = "autoPickupClick";
    var er = Bt(2227);

    function Hr(tt, rt) {
      return [{
        timeFraction: 0,
        minColor: [255 * tt[0], 255 * tt[1], 255 * tt[2], 1],
        maxColor: [255 * rt[0], 255 * rt[1], 255 * rt[2], 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }]
    }
    const vr = [0, 0, 0],
      Ir = {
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
        dir1: vr,
        dir2: vr,
        blendMode: Nt.b.OneOne
      },
      Gr = {
        ...Ir,
        colorGradients: Hr([1, .88, .38], [1, .65, .15])
      },
      Rr = {
        ...Ir,
        colorGradients: Hr([.55, .95, 1], [.9, 1, 1])
      },
      Er = [.5, .5, .5],
      tB = {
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
        colorGradients: Hr([1, .12, .12], [1, .35, .2]),
        blendMode: Nt.b.OneOne
      };
    class rB {
      constructor() {
        this.drops = new Map
      }
      rn(tt, rt) {
        if ("overflowFlash" === rt.kind) {
          const [Bt, kt, St] = rt.position, Nt = tt.createParticles(tB, {
            pos: [Bt, kt, St],
            half: Er
          });
          return Nt.emit(18), void Nt.stop()
        }
        this.drops.has(rt.itemId) || this.drops.set(rt.itemId, {
          owner: rt.owner,
          cosmetic: rt.cosmetic,
          pickupDelayCleared: !1,
          seen: !1,
          markedAt: performance.now(),
          lastMovingAt: 0,
          lastPosition: [0, 0, 0],
          particles: null
        })
      }
      kn(tt) {
        if (0 === this.drops.size) return;
        const rt = performance.now(),
          Bt = tt.getCameraPosition();
        let kt = 0;
        for (const Nt of this.drops.values()) null !== Nt.particles && kt++;
        for (const [Nt, gt] of this.drops) {
          const Lt = tt.getPositionView(Nt);
          if (null === Lt) {
            var St;
            if (gt.seen || rt - gt.markedAt > 5e3) null !== gt.particles && kt--, null === (St = gt.particles) || void 0 === St || St.stop(), this.drops.delete(Nt);
            continue
          }
          gt.cosmetic || !tt.isLocalPlayer(gt.owner) || gt.pickupDelayCleared || (tt.clearPickupDelay(Nt), gt.pickupDelayCleared = !0);
          const Yt = gt.lastPosition,
            Dt = gt.seen && (Lt[0] - Yt[0]) ** 2 + (Lt[1] - Yt[1]) ** 2 + (Lt[2] - Yt[2]) ** 2 > 4e-4,
            dt = (Lt[0] - Bt[0]) ** 2 + (Lt[1] - Bt[1]) ** 2 + (Lt[2] - Bt[2]) ** 2 < 2025;
          gt.seen = !0, Yt[0] = Lt[0], Yt[1] = Lt[1], Yt[2] = Lt[2], Dt && (gt.lastMovingAt = rt), null !== gt.particles && (!dt || rt - gt.lastMovingAt > 500) && (gt.particles.stop(), gt.particles = null, kt--), Dt && dt && null === gt.particles && kt < 32 && (gt.particles = tt.createParticles(gt.cosmetic ? Rr : Gr, {
            pos: Lt
          }), kt++), null !== gt.particles && (gt.particles.moveTo(Lt), gt.particles.setEmitRate(Dt ? 12 : 0)), !Dt && null === gt.particles && rt - Math.max(gt.lastMovingAt, gt.markedAt) > 2e3 && this.drops.delete(Nt)
        }
      }
      dispose() {
        for (const rt of this.drops.values()) {
          var tt;
          null === (tt = rt.particles) || void 0 === tt || tt.stop()
        }
        this.drops.clear()
      }
    }
    const BB = new Set;

    function kB() {
      let tt;
      const rt = new rB;
      return {
        onCreate(rt) {
          tt = rt
        },
        onReceivedMessageFromServer(Bt, kt) {
          if (Bt === lr) rt.rn(tt, kt);
          else if (Bt === or) {
            const tt = kt,
              rt = `${tt.id}|${tt.value}`;
            BB.has(rt) || (BB.add(rt), (0, er.g)({
              id: tt.id,
              value: tt.value
            }))
          }
        },
        kn() {
          rt.kn(tt)
        },
        onClose() {
          rt.dispose()
        }
      }
    }
    var SB = Bt(65144),
      NB = Bt(42665);
    const gB = "worldBuilderSelection";
    var LB = Bt(65153),
      YB = Bt(65157);
    const DB = .06,
      dB = .02,
      xB = {
        rgb: [1, 1, 1],
        alpha: .8,
        onTop: !0
      },
      nB = {
        rgb: [1, 1, 1],
        alpha: .06
      },
      UB = (LB.j + dB) / LB.j,
      MB = (0, LB.e)().map((tt => {
        let [rt, Bt, kt, St, Nt, gt] = tt;
        return [rt * UB, Bt * UB, kt * UB, St * UB, Nt * UB, gt * UB]
      })),
      iB = [{
        rgb: [1, .45, .35],
        alpha: LB.k
      }, {
        rgb: [.35, .65, 1],
        alpha: LB.k
      }];

    function WB() {
      let tt, rt = [];
      const Bt = [null, null];

      function St(rt, kt) {
        const St = Bt[rt];
        null !== St ? tt.setGameMesh(St, kt ? {
          anchor: kt,
          visible: !0
        } : {
          visible: !1
        }) : kt && (Bt[rt] = (0, YB.q)(tt, MB, iB[rt], kt))
      }
      return {
        onCreate(rt) {
          tt = rt
        },
        onReceivedMessageFromServer(Bt, Nt) {
          Bt === gB && function(Bt) {
            let [Nt, gt] = Bt;
            for (const kt of rt) tt.disposeGameMesh(kt);
            if (rt = [], Nt && gt) {
              const {
                low: Bt,
                high: St
              } = (0, kt.Fb)(Nt, gt), Lt = [St[0] + 1, St[1] + 1, St[2] + 1], Yt = [(Bt[0] + Lt[0]) / 2, (Bt[1] + Lt[1]) / 2, (Bt[2] + Lt[2]) / 2], Dt = [Lt[0] - Bt[0] + 2 * dB, Lt[1] - Bt[1] + 2 * dB, Lt[2] - Bt[2] + 2 * dB];
              rt = [(0, YB.o)(tt, [
                [Yt, Dt]
              ], nB), (0, YB.o)(tt, (0, YB.r)(Bt, Lt, DB), xB)]
            }
            St(0, Nt), St(1, (0, NB.c)(Nt, gt) ? null : gt)
          }(Nt)
        }
      }
    }

    function fB(tt, rt, Bt, kt) {
      return {
        cosmeticCompanions: nr(),
        dialogue: Xt(kt.localPlayerId),
        fishing: ft(kt.localPlayerId),
        furnaceSmoke: Vt(),
        glassCrouchTip: zr(kt.localPlayerId),
        ironChest: St(),
        lavaParticles: (0, SB.b)(kt.localPlayerId),
        localBlockBroken: (0, Ur.d)(),
        magnetLoot: kB(),
        worldBuilderSelection: WB()
      }
    }

    function KB(tt, rt) {
      for (const St of [tt, ...null !== rt && void 0 !== rt ? rt : []]) try {
        var Bt;
        null === St || void 0 === St || null === (Bt = St.onClose) || void 0 === Bt || Bt.call(St)
      } catch (kt) {
        console.error("Error in client onClose callback", kt)
      }
    }
  },
  65157: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Yt,
      f: () => gt,
      j: () => Lt,
      m: () => Dt,
      o: () => xt,
      q: () => nt,
      r: () => dt
    });
    const kt = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      St = [0, 1, 2, 0, 2, 3],
      Nt = [4, 5];

    function gt(tt, rt, Bt, kt, St) {
      for (let gt = 0; gt < 6; gt++) Nt.includes(gt) === St && Ut(tt, rt, Bt, kt, gt)
    }

    function Lt(tt, rt, Bt, kt) {
      for (let St = 0; St < 6; St++) Ut(tt, rt, Bt, kt, St)
    }

    function Yt(tt, rt, Bt, kt, St) {
      for (let Nt = 0; Nt < 3; Nt++) {
        const [gt, Yt] = [(Nt + 1) % 3, (Nt + 2) % 3];
        for (const Dt of [-1, 1])
          for (const dt of [-1, 1]) {
            const xt = [Bt[0], Bt[1], Bt[2]];
            xt[gt] += Dt * kt[gt] / 2, xt[Yt] += dt * kt[Yt] / 2;
            const nt = [St, St, St];
            nt[Nt] = kt[Nt] + St, Lt(tt, rt, xt, nt)
          }
      }
    }

    function Dt(tt, rt, Bt, Nt, gt) {
      for (let Lt = 0; Lt < 6; Lt++)
        for (const Yt of [0, 1]) {
          const [Dt, dt, xt] = [Yt + 2, Yt + 1, (Yt + 3) % 4], nt = tt.length / 3;
          for (const [rt, St] of [
              [Yt, dt],
              [Dt, dt],
              [Dt, xt],
              [Yt, xt]
            ])
            for (let Yt = 0; Yt < 3; Yt++) {
              const Dt = kt[3 * (4 * Lt + rt) + Yt],
                dt = kt[3 * (4 * Lt + St) + Yt];
              tt.push((Dt + (dt - Dt) * gt) * Nt / 2 + Bt[Yt])
            }
          for (const tt of St) rt.push(nt + tt)
        }
    }

    function dt(tt, rt, Bt) {
      const kt = [rt[0] - tt[0], rt[1] - tt[1], rt[2] - tt[2]],
        St = [(tt[0] + rt[0]) / 2, (tt[1] + rt[1]) / 2, (tt[2] + rt[2]) / 2],
        Nt = [];
      for (let gt = 0; gt < 3; gt++) {
        const Lt = (gt + 1) % 3,
          Yt = (gt + 2) % 3;
        for (const Dt of [tt[Lt], rt[Lt]])
          for (const dt of [tt[Yt], rt[Yt]]) {
            const tt = [0, 0, 0],
              rt = [Bt, Bt, Bt];
            tt[gt] = St[gt], rt[gt] = kt[gt] + Bt, tt[Lt] = Dt, tt[Yt] = dt, Nt.push([tt, rt])
          }
      }
      return Nt
    }

    function xt(tt, rt, Bt) {
      const kt = rt[0][0],
        St = [],
        Nt = [];
      for (const [gt, Yt] of rt) Lt(St, Nt, [gt[0] - kt[0], gt[1] - kt[1], gt[2] - kt[2]], Yt);
      return tt.createGameMesh({
        positions: St,
        indices: Nt
      }, Bt, kt)
    }

    function nt(tt, rt, Bt, kt) {
      const St = [],
        Nt = [];
      for (const [gt, Yt, Dt, dt, xt, nt] of rt) Lt(St, Nt, [dt + .5, xt + .5, nt + .5], [gt, Yt, Dt]);
      return tt.createGameMesh({
        positions: St,
        indices: Nt
      }, Bt, kt)
    }

    function Ut(tt, rt, Bt, Nt, gt) {
      let [Lt, Yt, Dt] = Bt, [dt, xt, nt] = Nt;
      const Ut = tt.length / 3;
      for (let St = 4 * gt; St < 4 * gt + 4; St++) tt.push(kt[3 * St] * dt / 2 + Lt, kt[3 * St + 1] * xt / 2 + Yt, kt[3 * St + 2] * nt / 2 + Dt);
      for (const kt of St) rt.push(Ut + kt)
    }
  },
  13091: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Nt,
      e: () => St
    });
    var kt = Bt(19);
    const St = "localBlockBroken";

    function Nt() {
      return {
        onPlayerChangeBlock(tt, rt, Bt, Nt, gt, Lt) {
          "Air" === Lt && kt.g.Fx(St)
        }
      }
    }
  },
  42665: (tt, rt, Bt) => {
    function kt(tt, rt) {
      return null === tt || null === rt ? tt === rt : tt[0] === rt[0] && tt[1] === rt[1] && tt[2] === rt[2]
    }

    function St(tt) {
      return [tt[0] + .5, tt[1] + .5, tt[2] + .5]
    }
    Bt.d(rt, {
      b: () => St,
      c: () => kt
    })
  },
  65135: (tt, rt, Bt) => {
    Bt.d(rt, {
      A: () => Xt,
      b: () => Ut,
      e: () => xt,
      h: () => nt,
      i: () => Mt,
      j: () => Wt,
      k: () => it,
      n: () => ft,
      r: () => Kt,
      v: () => dt,
      w: () => Zt
    });
    var kt = Bt(9997),
      St = Bt(10088),
      Nt = Bt(10094),
      gt = Bt(10097);
    let Lt;

    function Yt(tt, rt, Bt) {
      return 64 * (tt - 1 + Number(tt === Nt.k && void 0 !== Bt && (0, Nt.V)(rt, Bt))) + rt
    }

    function Dt() {
      if (Lt) return Lt;
      let tt = 0;
      for (const St of Object.keys(kt.k)) tt = Math.max(tt, kt.k[St].id);
      const rt = {
          rootOf: new Uint16Array(tt + 1),
          maskOf: new Int8Array(tt + 1).fill(-1),
          variants: new Map,
          joinableOf: new Uint8Array(tt + 1),
          fixedOf: new Uint8Array(tt + 1),
          paneAxisOf: new Uint8Array(tt + 1),
          paneRootOf: new Uint16Array(tt + 1),
          paneArmsOf: new Uint8Array(tt + 1),
          paneSheetOf: new Uint8Array(tt + 1),
          paneVariants: new Map,
          lookOf: new Uint16Array(tt + 1)
        },
        Bt = (tt, Bt, St, gt, Lt, Dt, dt) => {
          const xt = (0, kt.o)(Lt);
          rt.paneAxisOf[xt] = St, rt.paneRootOf[xt] = tt, St === Nt.k && (rt.paneArmsOf[xt] = gt & Nt.c), rt.paneSheetOf[xt] = null !== dt && void 0 !== dt ? dt : 0, rt.lookOf[xt] = Bt, Dt && (rt.rootOf[xt] = tt, rt.maskOf[xt] = gt, rt.joinableOf[xt] = St === Nt.k ? 0 : (0, Nt.I)(St));
          let nt = rt.paneVariants.get(tt);
          nt || (nt = [], rt.paneVariants.set(tt, nt)), nt[Yt(St, gt, dt)] = xt
        },
        Dt = (tt, rt, kt, St, gt) => {
          const Lt = (0, Nt.J)(kt);
          for (const Yt of (0, Nt.W)(kt) ? [Lt, (0, Nt.$)(Lt)] : [(0, Nt.G)(kt)]) Bt(tt, rt, Nt.k, kt, (0, Nt.T)(St, Nt.k, kt, Yt), gt, Yt)
        };
      for (const gt of Object.keys(kt.k)) {
        const tt = kt.k[gt];
        if (Number.isNaN(Number(gt)) && "" === tt.meta.metaStr)
          if ((0, St.v)(gt, kt.k)) {
            const Lt = [];
            for (let Bt = 0; Bt <= St.d; Bt++) {
              const Nt = (0, kt.o)((0, St.u)(gt, Bt));
              Lt.push(Nt), rt.rootOf[Nt] = tt.id, rt.maskOf[Nt] = Bt, rt.joinableOf[Nt] = St.d, Nt !== tt.id && 0 !== Bt && (rt.lookOf[Nt] = tt.id)
            }
            rt.variants.set(tt.id, Lt);
            const Yt = (0, kt.o)((0, Nt.O)(gt), !0);
            if (null !== Yt) {
              for (const rt of [Nt.h, Nt.d])
                for (const kt of (0, Nt.L)(rt)) Bt(Yt, tt.id, rt, kt, (0, Nt.T)((0, Nt.O)(gt), rt, kt), !0, rt);
              for (const rt of Nt.i)
                for (const Bt of Nt.o) Dt(Yt, tt.id, rt | Bt, (0, Nt.O)(gt), !0)
            }
          } else if ((0, Nt.Y)(gt)) {
          const rt = (0, Nt.O)(gt),
            St = (0, kt.o)(rt, !0);
          if (null !== St) {
            for (const kt of [Nt.h, Nt.d]) Bt(St, tt.id, kt, 0, (0, Nt.cb)(rt, kt), !1, kt);
            for (const Bt of Nt.i) Dt(St, tt.id, Bt, rt, !1)
          }
        }
      }
      for (const Nt of Object.keys(kt.k)) {
        var dt;
        const tt = kt.k[Nt];
        if (!Number.isNaN(Number(Nt)) || !0 !== tt.connectedTexture || !((0, gt.s)(Nt) in kt.k)) continue;
        const Bt = (0, gt.q)(null !== (dt = tt.texturePerSide) && void 0 !== dt ? dt : []),
          Lt = [];
        for (let Yt = 0; Yt < 16; Yt++) {
          const Dt = (0, gt.r)(Bt, Yt),
            dt = (0, kt.o)((0, gt.w)(Nt, Dt, Bt));
          Lt[Dt] = dt, rt.rootOf[dt] = tt.id, rt.maskOf[dt] = Dt, rt.joinableOf[dt] = St.d & ~Bt, rt.fixedOf[dt] = Bt
        }
        rt.variants.set(tt.id, Lt)
      }
      return Lt = rt, rt
    }

    function dt(tt) {
      return Dt().rootOf[tt] || void 0
    }

    function xt(tt) {
      var rt;
      return null !== (rt = Dt().maskOf[tt]) && void 0 !== rt ? rt : -1
    }

    function nt(tt) {
      var rt;
      return null !== (rt = Dt().joinableOf[tt]) && void 0 !== rt ? rt : 0
    }

    function Ut(tt) {
      var rt;
      return null !== (rt = Dt().fixedOf[tt]) && void 0 !== rt ? rt : 0
    }

    function Mt(tt) {
      var rt;
      return null !== (rt = Dt().paneAxisOf[tt]) && void 0 !== rt ? rt : 0
    }

    function it(tt) {
      return Dt().paneRootOf[tt] || void 0
    }

    function Wt(tt) {
      var rt;
      return null !== (rt = Dt().paneArmsOf[tt]) && void 0 !== rt ? rt : 0
    }

    function ft(tt) {
      return Dt().paneSheetOf[tt] || void 0
    }

    function Kt(tt, rt, Bt, kt) {
      var St;
      if (rt === Nt.k && (0, Nt.W)(Bt) && void 0 === kt) throw new Error(`The L of ${tt} with joins ${Bt} needs its sheet`);
      const gt = 0 === (Bt & ~(rt === Nt.k ? 63 : (0, Nt.I)(rt))) ? null === (St = Dt().paneVariants.get(tt)) || void 0 === St ? void 0 : St[Yt(rt, Bt, kt)] : void 0;
      if (void 0 === gt) throw new Error(`No glass pane variant of ${tt} across ${rt} with joins ${Bt}`);
      return gt
    }

    function Zt(tt, rt) {
      const Bt = dt(tt),
        kt = Mt(tt);
      if (void 0 === Bt) throw new Error(`${tt} is no connected glass`);
      return 0 === kt ? function(tt, rt) {
        var Bt;
        const kt = null === (Bt = Dt().variants.get(tt)) || void 0 === Bt ? void 0 : Bt[rt];
        if (void 0 === kt) throw new Error(`No connected glass variant of ${tt} with joins ${rt}`);
        return kt
      }(Bt, rt) : Kt(Bt, kt, rt, ft(tt))
    }

    function Xt(tt, rt) {
      const Bt = dt(tt),
        kt = Mt(tt);
      return void 0 !== Bt && kt !== Nt.k && dt(rt) === Bt && Mt(rt) === kt
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);