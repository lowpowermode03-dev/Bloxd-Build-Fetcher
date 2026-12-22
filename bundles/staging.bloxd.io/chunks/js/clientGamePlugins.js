export const id = 36;
export const ids = [36];
export const modules = {
  42347: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Hk,
      h: () => Jk
    });
    var Qk = Gk(68),
      hk = Gk(27),
      ck = Gk(1905);
    const xk = "crouchKeyHint";

    function Hk(kk) {
      hk.l.Ij(xk, kk)
    }

    function Jk() {
      const [kk, mk] = (0, Qk.useState)(!1), Gk = (0, Qk.useRef)(null);
      return (0, ck.h)("crouchKeyHint", (kk => {
        null !== Gk.current && clearTimeout(Gk.current), mk(kk > 0), Gk.current = kk > 0 ? setTimeout((() => {
          mk(!1)
        }), kk) : null
      })), (0, Qk.useEffect)((() => () => {
        null !== Gk.current && clearTimeout(Gk.current)
      }), []), kk
    }
  },
  65314: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => dk,
      f: () => Qk,
      g: () => Hk,
      k: () => hk,
      n: () => xk
    });
    const Qk = 1.001,
      hk = .501,
      ck = .025,
      xk = .75;
    const Hk = .08,
      Jk = 4;

    function dk() {
      const kk = hk,
        mk = ck,
        Gk = kk - mk / 2,
        Qk = (2 * kk - 2 * mk) / (2 * Jk - 1),
        xk = [];
      for (const hk of [-Gk, Gk])
        for (const ck of [-Gk, Gk])
          for (let Gk = 0; Gk < Jk; Gk++) {
            const Hk = -kk + mk + Qk * (2 * Gk + .5);
            xk.push([Qk, mk, mk, Hk, hk, ck]), xk.push([mk, Qk, mk, hk, Hk, ck]), xk.push([mk, mk, Qk, hk, ck, Hk])
          }
      for (const hk of [-Gk, Gk])
        for (const kk of [-Gk, Gk])
          for (const Qk of [-Gk, Gk]) xk.push([mk, mk, mk, hk, kk, Qk]);
      return xk
    }
  },
  54557: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => ck,
      d: () => xk
    });
    var Qk = Gk(3922);

    function hk(kk) {
      return void 0 === kk ? void 0 : [kk[0], kk[1], kk[2]]
    }

    function ck(kk) {
      const mk = kk.particles;
      return {
        opts: {
          texture: mk.texture,
          capacity: mk.capacity,
          minLifeTime: mk.minLifeTime,
          maxLifeTime: mk.maxLifeTime,
          minSize: mk.minSize,
          maxSize: mk.maxSize,
          minEmitPower: mk.minEmitPower,
          maxEmitPower: mk.maxEmitPower,
          emitRate: mk.emitRate,
          gravity: hk(mk.gravity),
          dir1: hk(mk.dir1),
          dir2: hk(mk.dir2),
          colorGradients: mk.colorGradients,
          blendMode: mk.blendMode
        },
        half: [mk.width / 2, mk.height / 2, mk.depth / 2]
      }
    }

    function xk(kk, mk) {
      const Gk = Gk => {
        switch (kk.blendMode) {
          case Qk.e.OneOne:
            return [Gk[0] * mk, Gk[1] * mk, Gk[2] * mk, Gk[3]];
          case Qk.e.Multiply:
            return [255 - (255 - Gk[0]) * mk, 255 - (255 - Gk[1]) * mk, 255 - (255 - Gk[2]) * mk, Gk[3]];
          default:
            return [Gk[0], Gk[1], Gk[2], Gk[3] * mk]
        }
      };
      return {
        ...kk,
        colorGradients: kk.colorGradients.map((kk => ({
          ...kk,
          minColor: Gk(kk.minColor),
          ...kk.maxColor && {
            maxColor: Gk(kk.maxColor)
          }
        })))
      }
    }
  },
  7844: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Zk,
      h: () => jk
    });
    var Qk = Gk(7847),
      hk = Gk(19);
    const ck = .25,
      xk = .85,
      Hk = .02,
      Jk = .01;

    function dk(kk, mk, Gk, Qk, hk, ck, Hk) {
      const {
        waveform: Jk,
        pitchHz: dk,
        attackMs: Zk,
        releaseMs: jk,
        lowpassHz: Mk
      } = Gk, nk = hk + Qk.durationMs / 1e3, ek = dk * 2 ** (Qk.semitones / 12), Xk = kk.createOscillator();
      Xk.type = Jk, Xk.frequency.setValueAtTime(ek, hk), Xk.frequency.exponentialRampToValueAtTime(ek * 2 ** (Qk.glideSemitones / 12), nk);
      const Uk = hk + Math.min(Zk, Qk.durationMs) / 1e3,
        gk = kk.createGain();
      gk.gain.setValueAtTime(0, hk), gk.gain.linearRampToValueAtTime(ck, Uk), gk.gain.linearRampToValueAtTime(ck * xk, Math.max(Uk, nk - jk / 1e3)), gk.gain.linearRampToValueAtTime(0, nk);
      const lk = [Xk];
      if (null !== Mk) {
        const mk = kk.createBiquadFilter();
        mk.type = "lowpass", mk.frequency.value = Mk, lk.push(mk)
      }
      lk.push(gk, mk);
      for (let xk = 1; xk < lk.length; xk++) lk[xk - 1].connect(lk[xk]);
      return Xk.onended = () => {
        for (const kk of lk.slice(0, -1)) kk.disconnect();
        Hk()
      }, Xk.start(hk), Xk.stop(nk), Xk
    }

    function Zk(kk, mk, Gk, Qk, hk, xk) {
      if (0 === Qk.length) return xk(), () => {};
      const Zk = ck * Gk.volume * hk,
        jk = kk.createGain();
      jk.connect(mk);
      const Mk = kk.currentTime + Hk,
        nk = new Set;
      for (const ck of Qk) {
        const mk = dk(kk, jk, Gk, ck, Mk + ck.atMs / 1e3, Zk * ck.level, (() => {
          nk.delete(mk), 0 === nk.size && (jk.disconnect(), xk())
        }));
        nk.add(mk)
      }
      return () => {
        const mk = kk.currentTime;
        jk.gain.setTargetAtTime(0, mk, Jk);
        for (const kk of nk) try {
          kk.stop(mk + 5 * Jk)
        } catch {}
      }
    }

    function jk(kk, mk) {
      var Gk;
      const ck = Qk.Howler.ctx,
        xk = Qk.Howler.masterGain;
      if (!ck || !xk || !hk.b.get("soundOnFromAd")) return () => {};
      const Hk = Qk.Howler;
      return null === (Gk = Hk._autoResume) || void 0 === Gk || Gk.call(Hk), Zk(ck, xk, kk, mk, hk.b.get("soundVolume"), (() => {
        var kk;
        null === (kk = Hk._autoSuspend) || void 0 === kk || kk.call(Hk)
      }))
    }
  },
  65287: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      closeClientGame: () => pG,
      createDefaultClientPlugins: () => lG
    });
    var Qk = Gk(450);

    function hk() {
      let kk;
      return {
        onCreate(mk) {
          kk = mk
        },
        altVetoBlocks: ["Iron Chest"],
        onPlayerAttemptAltAction(mk, Gk, hk, ck, xk, Hk) {
          var Jk, dk;
          if ("Iron Chest" !== kk.getMetaInfo(xk).rootName) return;
          if (!kk.hasEffect(mk, "Thief")) return;
          const Zk = kk.getBlockData(Gk, hk, ck);
          return kk.getPlayerDbId(mk) !== (null === Zk || void 0 === Zk || null === (Jk = Zk.persisted) || void 0 === Jk || null === (dk = Jk.shared) || void 0 === dk ? void 0 : dk.ownerDbId) ? (kk.sendMessage(mk, [{
            str: {
              translationKey: "ironChest:thievesCannotOpen"
            },
            style: {
              color: Qk.t.redUiText
            }
          }]), "preventAction") : void 0
        }
      }
    }
    var ck = Gk(3922),
      xk = Gk(767);
    const Hk = 8.4,
      Jk = 1e-4,
      dk = .15,
      Zk = .04,
      jk = [.12, .04, .12],
      Mk = 26,
      nk = {
        texture: "fishingFishSilhouette",
        mipmaps: !1,
        capacity: 1,
        minLifeTime: Jk,
        maxLifeTime: Jk,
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
        blendMode: ck.e.Standard
      },
      ek = {
        texture: "bubble",
        mipmaps: !1,
        capacity: 96,
        minLifeTime: .3,
        maxLifeTime: .65,
        minSize: .08,
        maxSize: .19,
        minEmitPower: .2,
        maxEmitPower: .55,
        emitRate: Mk,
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
        blendMode: ck.e.Standard
      },
      Xk = [0, 0, 0],
      Uk = [0, 0, 0];

    function gk(kk) {
      const mk = new Map;
      let Gk = null;

      function Qk(kk) {
        var mk, Gk;
        null === (mk = kk.bubbles) || void 0 === mk || mk.stop(), null === (Gk = kk.fish) || void 0 === Gk || Gk.stop()
      }

      function hk(Gk) {
        if (!Gk.readDrawnPosition(kk, Uk)) {
          for (const kk of mk.values()) {
            var Qk;
            null === (Qk = kk.bubbles) || void 0 === Qk || Qk.setEmitRate(0)
          }
          return
        }
        const hk = performance.now();
        for (const [kk, xk] of mk) {
          var ck;
          if (null === (ck = xk.bubbles) || void 0 === ck || ck.setEmitRate(0), !Gk.readDrawnPosition(kk, Xk)) continue;
          if (!((Xk[0] - Uk[0]) ** 2 + (Xk[1] - Uk[1]) ** 2 + (Xk[2] - Uk[2]) ** 2 < 900)) continue;
          const mk = Math.max(0, xk.biteAt - hk),
            Qk = xk.approachDurationMs > 0 ? Math.min(1, 1 - mk / xk.approachDurationMs) : 1,
            Jk = (xk.approachDurationMs - mk) / 1e3,
            gk = xk.phase + .25 * Math.sin(1.7 * Jk + xk.phase),
            lk = Math.min(xk.approachDurationMs / 3e3 * 2.8, Hk) * (1 - Qk) * (1 + .15 * Math.sin(2.1 * Jk + xk.phase)),
            pk = Math.min(1, 4 * (1 - Qk)),
            qk = (.45 * Math.sin(4.1 * Jk + xk.phase) + .18 * Math.sin(9.7 * Jk + 2 * xk.phase)) * pk,
            Ck = Xk[0] + Math.cos(gk) * lk - Math.sin(gk) * qk,
            Rk = Math.ceil(xk.surfaceY),
            Pk = Xk[2] + Math.sin(gk) * lk + Math.cos(gk) * qk,
            {
              fishAt: Lk,
              bubblesAt: ik
            } = xk;
          Lk[0] = ik[0] = Ck, Lk[1] = Rk + dk, ik[1] = Rk + Zk, Lk[2] = ik[2] = Pk, xk.fish ??= Gk.createParticles(nk, {
            pos: Lk
          }), xk.fish.moveTo(Lk), xk.fish.emit(1), xk.bubbles ??= Gk.createParticles(ek, {
            pos: ik,
            half: jk
          }), xk.bubbles.moveTo(ik), xk.bubbles.setEmitRate(Mk + 32 * (.5 + .5 * Math.sin(9 * Jk + xk.phase)) ** 4 + 13 * Qk)
        }
      }
      return {
        onCreate(kk) {
          Gk = kk
        },
        onAfterRender() {
          Gk && hk(Gk)
        },
        onClose() {
          for (const kk of mk.values()) Qk(kk);
          mk.clear(), Gk = null
        },
        onReceivedMessageFromServer(kk, Gk) {
          if (kk !== xk.z) return;
          const {
            hookId: hk,
            waiting: ck
          } = Gk;
          if (ck) mk.has(hk) || mk.set(hk, {
            bubbles: null,
            fish: null,
            fishAt: [0, 0, 0],
            bubblesAt: [0, 0, 0],
            biteAt: performance.now() + ck.remainingMs,
            approachDurationMs: ck.durationMs,
            surfaceY: ck.surfaceY,
            phase: Math.random() * Math.PI * 2
          });
          else {
            const kk = mk.get(hk);
            kk && Qk(kk), mk.delete(hk)
          }
        }
      }
    }
    var lk = Gk(7844),
      pk = Gk(7837);

    function qk(kk) {
      let mk, Gk = null,
        Qk = null;
      const hk = () => {
        var kk;
        null === (kk = Qk) || void 0 === kk || kk(), Qk = null
      };
      return {
        onCreate(Qk) {
          mk = Qk, Gk = mk.getClientOption(kk, "dialogue")
        },
        onAfterRender() {
          if (!mk) return;
          const ck = mk.getClientOption(kk, "dialogue");
          if (ck === Gk) return;
          if (Gk = ck, hk(), !ck || !1 === ck.animateIn) return;
          const {
            plan: xk,
            synth: Hk
          } = (0, pk.c)(ck);
          Hk && (Qk = (0, lk.h)(Hk, xk.blips))
        },
        onClose: hk
      }
    }
    var Ck = Gk(9882),
      Rk = Gk(65289);
    const Pk = [
        [-.3125, -.25],
        [.3125, -.25],
        [.3125, .25],
        [-.3125, .25]
      ],
      Lk = [0, 1 / 3, 1, 1 / 3, 1, 0, 0, 0],
      ik = [0, 1, 2, 0, 2, 3];

    function Ik(kk, mk, Gk) {
      var Qk;
      let [hk, ck, xk] = mk;
      if (kk.hasPackModel("Furnace")) return null;
      const Hk = ((null !== (Qk = kk.getMetaInfo(Gk).rot) && void 0 !== Qk ? Qk : 1) - 1) * Math.PI / 2,
        Jk = Math.PI + Hk,
        dk = Math.cos(Jk),
        Zk = Math.sin(Jk),
        jk = [];
      for (const [ek, Xk] of Pk) jk.push(ek * dk, Xk, -ek * Zk);
      const Mk = {
          positions: jk,
          indices: ik,
          uvs: Lk
        },
        nk = [hk + .5 + .51 * Math.sin(Hk), ck + .375, xk + .5 + .51 * Math.cos(Hk)];
      return kk.createGameMesh(Mk, {
        kind: "furnaceFire"
      }, nk)
    }

    function Tk(kk) {
      return Math.floor(kk / 200) % 3
    }

    function vk(kk, mk, Gk) {
      kk.setGameMesh(mk, {
        uvOffset: [0, Gk / 3]
      })
    }
    const Sk = [.12, .025, .12],
      uk = Ck.c,
      Dk = [{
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
          blendMode: ck.e.Standard,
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
          blendMode: ck.e.Add,
          soft: !1
        },
        perSecond: 6
      }];

    function ak(kk, mk) {
      var Gk;
      const Qk = kk.getMetaInfo(mk);
      return "Furnace" === Qk.rootName ? null !== (Gk = Qk.rot) && void 0 !== Gk ? Gk : 1 : null
    }
    class wk {
      constructor() {
        this.puffers = null, this.smokes = [], this.renderFrame = 0, this.shownFireFrame = -1, this.centre = [0, 0, 0]
      }
      start(kk, mk) {
        const Gk = kk.getBlockId(mk[0], mk[1], mk[2]),
          Qk = ak(kk, Gk);
        if (null === Qk) return;
        const hk = performance.now();
        let ck = this.smokes.find((kk => kk.pos[0] === mk[0] && kk.pos[1] === mk[1] && kk.pos[2] === mk[2] && kk.rot === Qk));
        if (ck || (ck = {
            pos: [mk[0], mk[1], mk[2]],
            rot: Qk,
            endMs: hk,
            lastBurstMs: -1 / 0,
            pending: new Array(Dk.length).fill(0),
            fire: Ik(kk, mk, Gk)
          }, this.smokes.push(ck), null !== ck.fire && (vk(kk, ck.fire, Tk(hk)), this.shownFireFrame = -1)), ck.endMs = hk + uk, this.smokes.length > 4) {
          const mk = this.smokes.reduce(((kk, mk) => mk.endMs < kk.endMs ? mk : kk));
          Ek(kk, mk), this.smokes.splice(this.smokes.indexOf(mk), 1)
        }
        hk - ck.lastBurstMs >= 300 && (ck.lastBurstMs = hk, Dk.forEach(((kk, mk) => {
          ck.pending[mk] += kk.style.count
        })))
      }
      onAfterRender(kk, mk) {
        if (0 === this.smokes.length) return;
        this.renderFrame++;
        const Gk = performance.now();
        this.smokes = this.smokes.filter((mk => {
          const [Qk, hk, ck] = mk.pos, xk = Gk < mk.endMs && ak(kk, kk.getBlockId(Qk, hk, ck)) === mk.rot;
          return xk || Ek(kk, mk), xk
        }));
        const Qk = Tk(Gk);
        if (Qk !== this.shownFireFrame) {
          this.shownFireFrame = Qk;
          for (const mk of this.smokes) null !== mk.fire && vk(kk, mk.fire, Qk)
        }
        if (!kk.particlesEnabled()) {
          for (const kk of this.smokes) kk.pending.fill(0);
          return
        }
        const hk = Math.min(mk, 250) / 1e3;
        for (const ck of this.smokes) {
          const [mk, Qk, xk] = ck.pos;
          if (0 !== kk.getBlockId(mk, Qk + 1, xk)) {
            ck.pending.fill(0);
            continue
          }
          const Hk = (ck.endMs - Gk) / uk,
            Jk = this.centre;
          Jk[0] = mk + .5, Jk[1] = Qk + 1.275, Jk[2] = xk + .5, Dk.forEach(((mk, Gk) => {
            ck.pending[Gk] += mk.perSecond * Hk * hk;
            const Qk = Math.floor(ck.pending[Gk]);
            Qk > 0 && this.emit(kk, Gk, Jk, Qk) && (ck.pending[Gk] -= Qk)
          }))
        }
      }
      dispose(kk) {
        for (const Gk of this.smokes) Ek(kk, Gk);
        this.smokes = [];
        for (const Gk of null !== (mk = this.puffers) && void 0 !== mk ? mk : []) {
          var mk;
          Gk.dispose()
        }
        this.puffers = null
      }
      emit(kk, mk, Gk, Qk) {
        return this.puffers ??= Dk.map((kk => {
          let {
            style: mk,
            perSecond: Gk
          } = kk;
          const Qk = (mk.count / .3 + Gk) * mk.life[1];
          return new Rk.h(mk, Math.ceil(4 * Qk), Sk)
        })), this.puffers[mk].emit(kk, Gk, this.renderFrame, Qk)
      }
    }

    function Ek(kk, mk) {
      null !== mk.fire && (kk.disposeGameMesh(mk.fire), mk.fire = null)
    }

    function Yk() {
      let kk;
      const mk = new wk;
      return {
        onCreate(mk) {
          kk = mk
        },
        onReceivedMessageFromServer(Gk, Qk) {
          Gk === xk.D && mk.start(kk, Qk)
        },
        onAfterRender(Gk) {
          mk.onAfterRender(kk, Gk)
        },
        onClose() {
          mk.dispose(kk)
        }
      }
    }
    var Ok = Gk(906),
      Kk = Gk(54224),
      bk = Gk(39186),
      tk = Gk(151),
      Bk = Gk(3305),
      Nk = Gk(4509);
    const Wk = {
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
      Vk = ["hat", "head"];
    class zk {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        this.random = kk, this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          moving: !1,
          clip: void 0
        }, this.qD = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
      }
      step(kk) {
        var mk;
        const {
          feet: Gk,
          heading: Qk,
          tuning: hk
        } = kk, ck = Math.min(Math.max(kk.dt, 0), .1), {
          pose: xk,
          qD: Hk,
          target: Jk
        } = this;
        if (this.started && ck > 0) {
          const kk = Math.hypot(Gk[0] - this.lastFeet[0], Gk[1] - this.lastFeet[1], Gk[2] - this.lastFeet[2]);
          this.speed += (kk / ck - this.speed) * Math.min(ck / .15, 1)
        }
        this.lastFeet[0] = Gk[0], this.lastFeet[1] = Gk[1], this.lastFeet[2] = Gk[2];
        const dk = this.speed > .3;
        this.stillS = dk ? 0 : this.stillS + ck;
        const Zk = this.stillS >= .6 && !this.tricking(hk) ? "perched" : "flying";
        "flying" === Zk && "perched" === xk.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += ck, this.stepTrick(hk, "flying" === Zk && dk && this.sinceTakeOffS >= .4, ck), xk.mode = Zk, xk.moving = dk;
        const jk = Math.sin(Qk),
          Mk = Math.cos(Qk);
        "perched" === Zk ? (Fk(Jk, Gk, hk.perchOffset, jk, Mk), Jk[1] += kk.headTopY - Gk[1]) : (Fk(Jk, Gk, hk.followOffset, jk, Mk), Jk[1] += function(kk, mk) {
          return kk.bobAmplitude * Math.sin(2 * Math.PI * kk.bobHz * mk)
        }(hk, kk.timeS));
        const {
          pos: nk
        } = xk, ek = Math.hypot(Jk[0] - nk[0], Jk[1] - nk[1], Jk[2] - nk[2]);
        if (!this.started || ek > 8 || "perched" === Zk && (this.perchLocked || ek < .05)) this.perchLocked = this.started && "perched" === Zk, nk[0] = Jk[0], nk[1] = Jk[1], nk[2] = Jk[2], Hk[0] = Hk[1] = Hk[2] = 0;
        else {
          const kk = hk.followStiffness;
          for (let mk = 0; mk < 3; mk++) Hk[mk] += (kk * kk * (Jk[mk] - nk[mk]) - 2 * kk * Hk[mk]) * ck, nk[mk] += Hk[mk] * ck
        }
        const Xk = Qk + hk.yawOffset;
        var Uk;
        return this.started ? xk.yaw += ((Uk = Xk - xk.yaw) - 2 * Math.PI * Math.round(Uk / (2 * Math.PI))) * Math.min(8 * ck, 1) : xk.yaw = Xk, this.started = !0, xk.seated = "perched" === Zk && this.perchLocked, xk.clip = null === (mk = hk.clips) || void 0 === mk ? void 0 : mk[this.wc(Zk, hk)], xk
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
      }
      tricking(kk) {
        return void 0 !== kk.trick && this.trickS < kk.trick.lengthS
      }
      stepTrick(kk, mk, Gk) {
        var Qk;
        this.trickS += Gk;
        const {
          trick: hk
        } = kk;
        hk && void 0 !== (null === (Qk = kk.clips) || void 0 === Qk ? void 0 : Qk.trick) && mk && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(hk)), this.untilTrickS -= Gk, this.untilTrickS <= 0 && !this.tricking(kk) && (this.trickS = 0, this.untilTrickS = this.trickGap(hk)))
      }
      trickGap(kk) {
        let {
          minGapS: mk,
          maxGapS: Gk
        } = kk;
        return mk + (Gk - mk) * this.random()
      }
      wc(kk, mk) {
        return "perched" === kk ? this.perchLocked ? "perch" : "land" : this.tricking(mk) ? "trick" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function Ak(kk, mk) {
      let Gk = Nk.d;
      for (const Qk of Vk) {
        const hk = kk[Qk];
        if (void 0 === hk) continue;
        const ck = (0, tk.e)(Wk[Qk], hk);
        void 0 !== ck && ck > Gk && !yk((0, tk.e)(Bk.c[Qk], hk), mk) && (Gk = ck)
      }
      return (Gk - Nk.d) / 64
    }

    function yk(kk, mk) {
      var Gk;
      const Qk = null !== (Gk = null === kk || void 0 === kk ? void 0 : kk.attachments) && void 0 !== Gk ? Gk : [];
      return Qk.length > 0 && Qk.every((kk => {
        var Gk, Qk;
        return null !== (Gk = null === (Qk = kk.hideOnArmourPartsEquip) || void 0 === Qk ? void 0 : Qk.some(mk)) && void 0 !== Gk && Gk
      }))
    }

    function Fk(kk, mk, Gk, Qk, hk) {
      const [ck, xk, Hk] = Gk;
      kk[0] = mk[0] + ck * hk + Hk * Qk, kk[1] = mk[1] + xk, kk[2] = mk[2] - ck * Qk + Hk * hk
    }
    var fk = Gk(54557);
    class rk {
      constructor(kk, mk, Gk) {
        this.api = kk, this.wearer = mk, this.name = Gk, this.model = null, this.madeFrom = null, this.perchedWith = null, this.motion = new zk, this.trail = void 0, this.trailAllowed = !1, this.shown = !1, this.raised = 0, this.rise = 0, this.trail = new mm(kk, {
          local: !1
        })
      }
      update(kk) {
        var mk;
        const Gk = (0, bk.h)(this.name);
        if (!Gk) return void this.dispose();
        if (!this.madeFrom || this.madeFrom.model === Gk.model && this.madeFrom.scale === Gk.scale || this.freeModel(), !this.model && (this.model = this.api.createCosmeticModel(Gk.model, Gk.scale), this.madeFrom = Gk, !this.model)) return this.trail.stop(), void this.raiseNametag(0);
        if (this.model.setOpacity(kk.opacity), !kk.petShown) return this.trail.update(this.trailOf(Gk, kk.opacity), null, 0), this.setShown(!1), this.raiseNametag(0), void this.motion.reset();
        const Qk = this.motion.step({
          dt: kk.dt,
          feet: kk.feet,
          heading: kk.heading,
          headTopY: kk.headTopY + this.rise,
          tuning: Gk,
          timeS: kk.timeS
        });
        this.model.setPose(Qk.pos, Qk.yaw + Math.PI), this.model.setClip(null !== (mk = Qk.clip) && void 0 !== mk ? mk : null);
        const hk = Qk.seated && kk.onDrawnHead ? Gk : null;
        hk !== this.perchedWith && (this.perchedWith = hk, this.setPerch()), this.setShown(!0), this.raiseNametag(Gk.nametagRaise + this.rise), this.trail.update(this.trailOf(Gk, kk.opacity), "flying" === Qk.mode && Qk.moving ? Qk.pos : null, Qk.yaw)
      }
      allowTrail(kk) {
        this.trailAllowed = kk
      }
      wearOver(kk) {
        kk !== this.rise && (this.rise = kk, this.setPerch())
      }
      refreshNametag() {
        0 !== this.raised && this.api.setNametagOffset(this.wearer, this.raised)
      }
      dispose() {
        this.freeModel(), this.trail.stop(), this.raiseNametag(0)
      }
      trailOf(kk, mk) {
        return this.trailAllowed && kk.trail ? km(kk.trail, mk) : null
      }
      raiseNametag(kk) {
        kk !== this.raised && (this.raised = kk, this.api.setNametagOffset(this.wearer, kk))
      }
      freeModel() {
        var kk;
        null === (kk = this.model) || void 0 === kk || kk.dispose(), this.model = null, this.madeFrom = null, this.perchedWith = null, this.shown = !1, this.motion.reset()
      }
      setPerch() {
        var kk;
        const mk = this.perchedWith;
        var Gk;
        if (!mk) return void(null === (Gk = this.model) || void 0 === Gk || Gk.setPerch(null));
        const [Qk, hk, ck] = mk.perchOffset;
        null === (kk = this.model) || void 0 === kk || kk.setPerch({
          vc: this.wearer,
          offset: [Qk, hk + this.rise, ck],
          yaw: mk.yawOffset
        })
      }
      setShown(kk) {
        this.model && kk !== this.shown && (this.shown = kk, this.model.setVisible(kk))
      }
    }
    const sk = new WeakMap;

    function km(kk, mk) {
      if (mk >= 1) return kk;
      let Gk = sk.get(kk);
      Gk || (Gk = new Map, sk.set(kk, Gk));
      let Qk = Gk.get(mk);
      return Qk || (Qk = {
        particles: (0, fk.d)(kk.particles, mk),
        offset: kk.offset
      }, Gk.set(mk, Qk)), Qk
    }
    class mm {
      constructor(kk, mk) {
        this.api = kk, this.opts = mk, this.particles = null, this.madeFrom = null, this.half = [0, 0, 0], this.emitting = !1, this.centre = [0, 0, 0]
      }
      update(kk, mk, Gk) {
        let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== mk;
        if (kk !== this.madeFrom && this.stop(), !kk) return;
        const hk = Qk && null !== mk;
        if (mk) {
          const {
            centre: Qk
          } = this;
          if (Fk(Qk, mk, kk.offset, Math.sin(Gk), Math.cos(Gk)), this.particles) this.particles.moveTo(Qk, this.half);
          else if (hk) {
            const mk = (0, fk.b)(kk);
            this.half = mk.half, this.particles = this.api.createParticles({
              ...mk.opts,
              isLocal: this.opts.local
            }, {
              pos: Qk,
              half: mk.half
            }), this.madeFrom = kk, this.emitting = !0
          }
        }
        this.particles && hk !== this.emitting && (this.emitting = hk, this.particles.setEmitRate(hk ? kk.particles.emitRate : 0))
      }
      stop() {
        var kk;
        null === (kk = this.particles) || void 0 === kk || kk.stop(), this.particles = null, this.madeFrom = null
      }
    }
    class Gm {
      constructor(kk, mk) {
        this.name = mk, this.particles = void 0, this.particles = new mm(kk, {
          local: !0
        })
      }
      update(kk) {
        const mk = (0, bk.d)(this.name),
          Gk = null !== mk && kk.auraShown;
        this.particles.update(mk && km(mk, kk.opacity), kk.placed ? kk.feet : null, kk.heading, Gk)
      }
      stop() {
        this.particles.stop()
      }
    }
    const Qm = .25,
      hm = 48,
      cm = 4,
      xm = 24,
      Hm = 12,
      Jm = 12,
      dm = .6,
      Zm = 1 / Ok.f.playerEyeToHeightRatio;

    function jm(kk, mk, Gk) {
      const Qk = kk.filter((kk => kk[mk] <= hm));
      return Qk.sort(((kk, Gk) => kk[mk] - Gk[mk])), new Set(Qk.slice(0, Gk).map((kk => kk.id)))
    }

    function Mm() {
      let kk;
      const mk = new Map;
      let Gk = 0,
        Qk = 0;
      const hk = [0, 0, 0],
        ck = (0, Kk.d)();
      let xk = !1,
        Hk = 0;
      const Jk = {
        feet: hk,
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

      function dk(kk) {
        var mk, Gk;
        null === (mk = kk.pet) || void 0 === mk || mk.dispose(), null === (Gk = kk.aura) || void 0 === Gk || Gk.stop()
      }

      function Zk(mk, Gk) {
        var Qk, ck;
        const {
          id: xk
        } = mk, dk = kk.readDrawnPosition(xk, hk) ? kk.getDrawnHeading(xk) : null, Zk = null === dk ? null : kk.getDrawnEyeHeight(xk);
        Jk.placed = null !== dk && null !== Zk, Jk.petShown = !1, Jk.auraShown = !1;
        let jk = !1;
        if (null !== dk && null !== Zk) {
          const Qk = Gk.cameraPosition;
          Jk.heading = dk, Jk.headTopY = hk[1] + Zk * Zm;
          const ck = kk.isAlive(xk);
          if (jk = ck && kk.isLocalPlayer(xk) && Math.hypot(Qk[0] - hk[0], Qk[1] - hk[1] - Zk, Qk[2] - hk[2]) < dm, Jk.onDrawnHead = !jk, jk) Jk.heading = Gk.cameraHeading, Jk.petShown = null !== mk.pet && kk.showOwnInFirstPerson(mk.pet.name), Jk.auraShown = null !== mk.aura && kk.showOwnInFirstPerson(mk.aura.name);
          else {
            const Gk = ck && kk.isEntityDrawn(xk);
            Jk.petShown = Gk, Jk.auraShown = Gk, Gk && (mk.opacity = kk.getServerOpacity(xk))
          }
        }
        Jk.opacity = jk ? 1 : mk.opacity, null === (Qk = mk.pet) || void 0 === Qk || Qk.update(Jk), null === (ck = mk.aura) || void 0 === ck || ck.update(Jk), Hk += (mk.pet && Jk.petShown ? 1 : 0) + (mk.aura && Jk.auraShown ? 1 : 0)
      }
      return {
        onCreate(mk) {
          kk = mk
        },
        onAfterRender(jk, Mk) {
          const nk = jk / 1e3;
          Qk += nk, Gk -= nk, Gk <= 0 && (Gk = Qm, function(Gk) {
            const Qk = [];
            (0, Kk.b)(ck);
            for (const xk of kk.getPlayerIds()) {
              const Hk = kk.getPlayerCosmetics(xk);
              if (!Hk || !kk.readDrawnPosition(xk, hk)) continue;
              const Jk = (0, bk.c)(Hk, "pet"),
                dk = (0, bk.c)(Hk, "aura"),
                Zk = Math.hypot(hk[0] - Gk[0], hk[1] - Gk[1], hk[2] - Gk[2]);
              if (Zk <= hm && kk.isAlive(xk) && (kk.isLocalPlayer(xk) || kk.isEntityDrawn(xk)) && (0, Kk.m)(ck, Hk, null !== dk, null !== Jk), null === Jk && null === dk) continue;
              const jk = mk.get(xk);
              Qk.push({
                id: xk,
                pet: Jk,
                aura: dk,
                rise: null === Jk ? 0 : Ak(Hk, (mk => kk.isArmourPartWorn(xk, mk))),
                petDist: null === Jk ? 1 / 0 : Zk - (null !== jk && void 0 !== jk && jk.pet ? cm : 0),
                auraDist: null === dk ? 1 / 0 : Zk - (null !== jk && void 0 !== jk && jk.aura ? cm : 0)
              })
            }
            const Hk = jm(Qk, "petDist", xm),
              Jk = kk.particlesEnabled(),
              Zk = Jk ? jm(Qk, "auraDist", Hm) : new Set,
              jk = Jk ? jm(Qk.filter((kk => {
                var mk;
                return null !== kk.pet && Hk.has(kk.id) && void 0 !== (null === (mk = (0, bk.h)(kk.pet)) || void 0 === mk ? void 0 : mk.trail)
              })), "petDist", Jm) : new Set,
              Mk = new Set;
            for (const {
                id: hk,
                pet: ck,
                aura: xk,
                rise: dk
              }
              of Qk) {
              var nk, ek, Xk, Uk, gk;
              const Gk = null !== (nk = mk.get(hk)) && void 0 !== nk ? nk : {
                  id: hk,
                  pet: null,
                  aura: null,
                  opacity: 1
                },
                Qk = Hk.has(hk) ? ck : null,
                Jk = Zk.has(hk) ? xk : null;
              var lk, pk, qk;
              (null === (ek = Gk.pet) || void 0 === ek ? void 0 : ek.name) !== Qk ? (null === (lk = Gk.pet) || void 0 === lk || lk.dispose(), Gk.pet = null === Qk ? null : new rk(kk, hk, Qk)) : null === (pk = Gk.pet) || void 0 === pk || pk.refreshNametag(), null === (Xk = Gk.pet) || void 0 === Xk || Xk.wearOver(dk), null === (Uk = Gk.pet) || void 0 === Uk || Uk.allowTrail(jk.has(hk)), (null === (gk = Gk.aura) || void 0 === gk ? void 0 : gk.name) !== Jk && (null === (qk = Gk.aura) || void 0 === qk || qk.stop(), Gk.aura = null === Jk ? null : new Gm(kk, Jk)), (Gk.pet || Gk.aura) && (mk.set(hk, Gk), Mk.add(hk))
            }
            for (const [kk, hk] of mk) Mk.has(kk) || (dk(hk), mk.delete(kk));
            xk = !0
          }(Mk.cameraPosition)), Jk.dt = nk, Jk.timeS = Qk, Hk = 0;
          for (const kk of mk.values()) Zk(kk, Mk);
          xk && (xk = !1, (0, Kk.g)(ck, Hk))
        },
        onClose() {
          for (const kk of mk.values()) dk(kk);
          mk.clear()
        }
      }
    }
    var nm = Gk(12790),
      em = Gk(9761),
      Xm = Gk(9876),
      Um = Gk(65295),
      gm = Gk(1698),
      lm = Gk(2563),
      pm = Gk(19),
      qm = Gk(2600),
      Cm = Gk(1830),
      om = Gk(42347),
      Rm = Gk(2560),
      Pm = Gk(1655),
      Lm = Gk(27),
      im = Gk(39);
    const Im = 10,
      Tm = "glassJoinCount",
      Sm = "glassCrouchTipSeen",
      um = 5e3,
      Dm = 2e3,
      am = 3,
      wm = 3e5;
    let Em = !1,
      Ym = null,
      Om = !1,
      Km = 0;

    function bm() {
      return Em || !0 !== im.j.getItem(Sm) || (Em = !0), Em
    }

    function tm() {
      Em = !0, im.j.setItem(Sm, !0)
    }

    function Bm(kk) {
      bm() || ("separate" !== kk ? (Ym ??= Number(im.j.getItem(Tm)) || 0, Ym < Im && (Ym++, im.j.setItem(Tm, Ym)), Ym < Im || Om || !1 === qm.c.values.canCrouch || Nm() || (Om = !0, (0, Pm.o)(gm.r, {
        maxAgeMs: wm
      }).then((kk => {
        !0 !== kk || bm() || Nm() ? Om = !1 : function() {
          if (function() {
              if (pm.b.get("isTouchScreen")) return Lm.l.Ij("showBottomMessage", {
                message: [{
                  translationKey: "glassTip:crouchTouch"
                }],
                timeoutLength: um,
                type: "Warning",
                raised: !0
              }), (0, om.e)(um), !0;
              const kk = function() {
                var kk;
                if ((0, Cm.j)()) return "";
                const mk = null === (kk = Rm.A.crouch) || void 0 === kk ? void 0 : kk.find((kk => !(0, lm.g)(kk) && "ControlLeft" !== kk && "ControlRight" !== kk));
                return (0, Rm.o)(null !== mk && void 0 !== mk ? mk : (0, Rm.s)("crouch"))
              }();
              return Lm.l.Ij("showBottomMessage", {
                message: [kk ? {
                  translationKey: "glassTip:crouchKey",
                  params: {
                    key: kk
                  }
                } : {
                  translationKey: "glassTip:crouch"
                }],
                timeoutLength: um,
                type: "Warning"
              }), !1
            }()) {
            const kk = (0, Lm.n)("showBottomMessage", (() => {
                clearTimeout(mk), kk(), (0, om.e)(0)
              })),
              mk = setTimeout(kk, um)
          }
          const kk = (0, Lm.n)("showBottomMessage", (() => {
              clearTimeout(mk), kk(), Km++, Km >= am && tm(), Om = !1
            })),
            mk = setTimeout((() => {
              kk(), Nm() || tm(), Om = !1
            }), Dm)
        }()
      })))) : tm())
    }

    function Nm() {
      return pm.b.get("isUiHiddenByCamera") || pm.b.get("isUiHiddenByPostMatch")
    }

    function Wm(kk) {
      let mk;
      return {
        onCreate(kk) {
          mk = kk
        },
        onPlayerChangeBlock(Gk, Qk, hk, ck, xk, Hk) {
          var Jk, dk;
          if (Gk !== kk) return;
          const Zk = null === (Jk = em.g[Hk]) || void 0 === Jk || null === (dk = Jk.meta) || void 0 === dk ? void 0 : dk.rootName;
          if (void 0 === Zk || !(0, Xm.q)(Zk, em.g)) return;
          if (Hk === (0, Xm.r)(Zk)) return void Bm("separate");
          const jk = (0, em.h)(Hk),
            Mk = (0, Um.e)(jk);
          Xm.e.some(((kk, Gk) => {
            let [xk, Hk, Jk] = kk;
            const dk = mk.getBlockId(Qk + xk, hk + Hk, ck + Jk);
            return 0 !== (Mk & 1 << Gk) && (0, Um.v)(jk, dk) && 0 !== ((0, Um.e)(dk) & 1 << (0, Xm.n)(Gk))
          })) && Bm("joined")
        }
      }
    }
    const Vm = "skyblockLoot",
      zm = "autoPickupClick";
    var Am = Gk(2194);

    function ym(kk, mk) {
      return [{
        timeFraction: 0,
        minColor: [255 * kk[0], 255 * kk[1], 255 * kk[2], 1],
        maxColor: [255 * mk[0], 255 * mk[1], 255 * mk[2], 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }]
    }
    const Fm = [0, 0, 0],
      fm = {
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
        dir1: Fm,
        dir2: Fm,
        blendMode: ck.e.OneOne
      },
      rm = {
        ...fm,
        colorGradients: ym([1, .88, .38], [1, .65, .15])
      },
      sm = {
        ...fm,
        colorGradients: ym([.55, .95, 1], [.9, 1, 1])
      },
      kG = [.5, .5, .5],
      mG = {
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
        colorGradients: ym([1, .12, .12], [1, .35, .2]),
        blendMode: ck.e.OneOne
      };
    class GG {
      constructor() {
        this.drops = new Map
      }
      fj(kk, mk) {
        if ("overflowFlash" === mk.kind) {
          const [Gk, Qk, hk] = mk.position, ck = kk.createParticles(mG, {
            pos: [Gk, Qk, hk],
            half: kG
          });
          return ck.emit(18), void ck.stop()
        }
        this.drops.has(mk.itemId) || this.drops.set(mk.itemId, {
          owner: mk.owner,
          cosmetic: mk.cosmetic,
          pickupDelayCleared: !1,
          seen: !1,
          markedAt: performance.now(),
          lastMovingAt: 0,
          lastPosition: [0, 0, 0],
          particles: null
        })
      }
      kM(kk) {
        if (0 === this.drops.size) return;
        const mk = performance.now(),
          Gk = kk.getCameraPosition();
        let Qk = 0;
        for (const ck of this.drops.values()) null !== ck.particles && Qk++;
        for (const [ck, xk] of this.drops) {
          const Hk = kk.getPositionView(ck);
          if (null === Hk) {
            var hk;
            if (xk.seen || mk - xk.markedAt > 5e3) null !== xk.particles && Qk--, null === (hk = xk.particles) || void 0 === hk || hk.stop(), this.drops.delete(ck);
            continue
          }
          xk.cosmetic || !kk.isLocalPlayer(xk.owner) || xk.pickupDelayCleared || (kk.clearPickupDelay(ck), xk.pickupDelayCleared = !0);
          const Jk = xk.lastPosition,
            dk = xk.seen && (Hk[0] - Jk[0]) ** 2 + (Hk[1] - Jk[1]) ** 2 + (Hk[2] - Jk[2]) ** 2 > 4e-4,
            Zk = (Hk[0] - Gk[0]) ** 2 + (Hk[1] - Gk[1]) ** 2 + (Hk[2] - Gk[2]) ** 2 < 2025;
          xk.seen = !0, Jk[0] = Hk[0], Jk[1] = Hk[1], Jk[2] = Hk[2], dk && (xk.lastMovingAt = mk), null !== xk.particles && (!Zk || mk - xk.lastMovingAt > 500) && (xk.particles.stop(), xk.particles = null, Qk--), dk && Zk && null === xk.particles && Qk < 32 && (xk.particles = kk.createParticles(xk.cosmetic ? sm : rm, {
            pos: Hk
          }), Qk++), null !== xk.particles && (xk.particles.moveTo(Hk), xk.particles.setEmitRate(dk ? 12 : 0)), !dk && null === xk.particles && mk - Math.max(xk.lastMovingAt, xk.markedAt) > 2e3 && this.drops.delete(ck)
        }
      }
      dispose() {
        for (const mk of this.drops.values()) {
          var kk;
          null === (kk = mk.particles) || void 0 === kk || kk.stop()
        }
        this.drops.clear()
      }
    }
    const QG = new Set;

    function hG() {
      let kk;
      const mk = new GG;
      return {
        onCreate(mk) {
          kk = mk
        },
        onReceivedMessageFromServer(Gk, Qk) {
          if (Gk === Vm) mk.fj(kk, Qk);
          else if (Gk === zm) {
            const kk = Qk,
              mk = `${kk.id}|${kk.value}`;
            QG.has(mk) || (QG.add(mk), (0, Am.h)({
              id: kk.id,
              value: kk.value
            }))
          }
        },
        kM() {
          mk.kM(kk)
        },
        onClose() {
          mk.dispose()
        }
      }
    }
    var cG = Gk(65300),
      xG = Gk(42598);
    const HG = "worldBuilderSelection";
    var JG = Gk(65314),
      dG = Gk(65323);
    const ZG = .06,
      jG = .02,
      MG = {
        rgb: [1, 1, 1],
        alpha: .8,
        onTop: !0
      },
      nG = {
        rgb: [1, 1, 1],
        alpha: .06
      },
      eG = (JG.k + jG) / JG.k,
      XG = (0, JG.b)().map((kk => {
        let [mk, Gk, Qk, hk, ck, xk] = kk;
        return [mk * eG, Gk * eG, Qk * eG, hk * eG, ck * eG, xk * eG]
      })),
      UG = [{
        rgb: [1, .45, .35],
        alpha: JG.n
      }, {
        rgb: [.35, .65, 1],
        alpha: JG.n
      }];

    function gG() {
      let kk, mk = [];
      const Gk = [null, null];

      function hk(mk, Qk) {
        const hk = Gk[mk];
        null !== hk ? kk.setGameMesh(hk, Qk ? {
          anchor: Qk,
          visible: !0
        } : {
          visible: !1
        }) : Qk && (Gk[mk] = (0, dG.p)(kk, XG, UG[mk], Qk))
      }
      return {
        onCreate(mk) {
          kk = mk
        },
        onReceivedMessageFromServer(Gk, ck) {
          Gk === HG && function(Gk) {
            let [ck, xk] = Gk;
            for (const Qk of mk) kk.disposeGameMesh(Qk);
            if (mk = [], ck && xk) {
              const {
                low: Gk,
                high: hk
              } = (0, Qk.Hb)(ck, xk), Hk = [hk[0] + 1, hk[1] + 1, hk[2] + 1], Jk = [(Gk[0] + Hk[0]) / 2, (Gk[1] + Hk[1]) / 2, (Gk[2] + Hk[2]) / 2], dk = [Hk[0] - Gk[0] + 2 * jG, Hk[1] - Gk[1] + 2 * jG, Hk[2] - Gk[2] + 2 * jG];
              mk = [(0, dG.n)(kk, [
                [Jk, dk]
              ], nG), (0, dG.n)(kk, (0, dG.r)(Gk, Hk, ZG), MG)]
            }
            hk(0, ck), hk(1, (0, xG.h)(ck, xk) ? null : xk)
          }(ck)
        }
      }
    }

    function lG(kk, mk, Gk, Qk) {
      return {
        cosmeticCompanions: Mm(),
        dialogue: qk(Qk.localPlayerId),
        fishing: gk(Qk.localPlayerId),
        furnaceSmoke: Yk(),
        glassCrouchTip: Wm(Qk.localPlayerId),
        ironChest: hk(),
        lavaParticles: (0, cG.c)(Qk.localPlayerId),
        localBlockBroken: (0, nm.c)(),
        magnetLoot: hG(),
        worldBuilderSelection: gG()
      }
    }

    function pG(kk, mk) {
      for (const hk of [kk, ...null !== mk && void 0 !== mk ? mk : []]) try {
        var Gk;
        null === hk || void 0 === hk || null === (Gk = hk.onClose) || void 0 === Gk || Gk.call(hk)
      } catch (Qk) {
        console.error("Error in client onClose callback", Qk)
      }
    }
  },
  65323: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Jk,
      h: () => xk,
      j: () => Hk,
      m: () => dk,
      n: () => jk,
      p: () => Mk,
      r: () => Zk
    });
    const Qk = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      hk = [0, 1, 2, 0, 2, 3],
      ck = [4, 5];

    function xk(kk, mk, Gk, Qk, hk) {
      for (let xk = 0; xk < 6; xk++) ck.includes(xk) === hk && nk(kk, mk, Gk, Qk, xk)
    }

    function Hk(kk, mk, Gk, Qk) {
      for (let hk = 0; hk < 6; hk++) nk(kk, mk, Gk, Qk, hk)
    }

    function Jk(kk, mk, Gk, Qk, hk) {
      for (let ck = 0; ck < 3; ck++) {
        const [xk, Jk] = [(ck + 1) % 3, (ck + 2) % 3];
        for (const dk of [-1, 1])
          for (const Zk of [-1, 1]) {
            const jk = [Gk[0], Gk[1], Gk[2]];
            jk[xk] += dk * Qk[xk] / 2, jk[Jk] += Zk * Qk[Jk] / 2;
            const Mk = [hk, hk, hk];
            Mk[ck] = Qk[ck] + hk, Hk(kk, mk, jk, Mk)
          }
      }
    }

    function dk(kk, mk, Gk, ck, xk) {
      for (let Hk = 0; Hk < 6; Hk++)
        for (const Jk of [0, 1]) {
          const [dk, Zk, jk] = [Jk + 2, Jk + 1, (Jk + 3) % 4], Mk = kk.length / 3;
          for (const [mk, hk] of [
              [Jk, Zk],
              [dk, Zk],
              [dk, jk],
              [Jk, jk]
            ])
            for (let Jk = 0; Jk < 3; Jk++) {
              const dk = Qk[3 * (4 * Hk + mk) + Jk],
                Zk = Qk[3 * (4 * Hk + hk) + Jk];
              kk.push((dk + (Zk - dk) * xk) * ck / 2 + Gk[Jk])
            }
          for (const kk of hk) mk.push(Mk + kk)
        }
    }

    function Zk(kk, mk, Gk) {
      const Qk = [mk[0] - kk[0], mk[1] - kk[1], mk[2] - kk[2]],
        hk = [(kk[0] + mk[0]) / 2, (kk[1] + mk[1]) / 2, (kk[2] + mk[2]) / 2],
        ck = [];
      for (let xk = 0; xk < 3; xk++) {
        const Hk = (xk + 1) % 3,
          Jk = (xk + 2) % 3;
        for (const dk of [kk[Hk], mk[Hk]])
          for (const Zk of [kk[Jk], mk[Jk]]) {
            const kk = [0, 0, 0],
              mk = [Gk, Gk, Gk];
            kk[xk] = hk[xk], mk[xk] = Qk[xk] + Gk, kk[Hk] = dk, kk[Jk] = Zk, ck.push([kk, mk])
          }
      }
      return ck
    }

    function jk(kk, mk, Gk) {
      const Qk = mk[0][0],
        hk = [],
        ck = [];
      for (const [xk, Jk] of mk) Hk(hk, ck, [xk[0] - Qk[0], xk[1] - Qk[1], xk[2] - Qk[2]], Jk);
      return kk.createGameMesh({
        positions: hk,
        indices: ck
      }, Gk, Qk)
    }

    function Mk(kk, mk, Gk, Qk) {
      const hk = [],
        ck = [];
      for (const [xk, Jk, dk, Zk, jk, Mk] of mk) Hk(hk, ck, [Zk + .5, jk + .5, Mk + .5], [xk, Jk, dk]);
      return kk.createGameMesh({
        positions: hk,
        indices: ck
      }, Gk, Qk)
    }

    function nk(kk, mk, Gk, ck, xk) {
      let [Hk, Jk, dk] = Gk, [Zk, jk, Mk] = ck;
      const nk = kk.length / 3;
      for (let hk = 4 * xk; hk < 4 * xk + 4; hk++) kk.push(Qk[3 * hk] * Zk / 2 + Hk, Qk[3 * hk + 1] * jk / 2 + Jk, Qk[3 * hk + 2] * Mk / 2 + dk);
      for (const Qk of hk) mk.push(nk + Qk)
    }
  },
  12790: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => ck,
      g: () => hk
    });
    var Qk = Gk(27);
    const hk = "localBlockBroken";

    function ck() {
      return {
        onPlayerChangeBlock(kk, mk, Gk, ck, xk, Hk) {
          "Air" === Hk && Qk.l.Ij(hk)
        }
      }
    }
  },
  42598: (kk, mk, Gk) => {
    function Qk(kk, mk) {
      return null === kk || null === mk ? kk === mk : kk[0] === mk[0] && kk[1] === mk[1] && kk[2] === mk[2]
    }

    function hk(kk) {
      return [kk[0] + .5, kk[1] + .5, kk[2] + .5]
    }
    Gk.d(mk, {
      d: () => hk,
      h: () => Qk
    })
  },
  65295: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => dk,
      i: () => Zk,
      k: () => Mk,
      m: () => jk,
      q: () => nk,
      s: () => Jk,
      u: () => ek,
      v: () => Xk
    });
    var Qk = Gk(9761),
      hk = Gk(9876),
      ck = Gk(9880);
    let xk;

    function Hk() {
      if (xk) return xk;
      let kk = 0;
      for (const hk of Object.keys(Qk.g)) kk = Math.max(kk, Qk.g[hk].id);
      const mk = {
          rootOf: new Uint16Array(kk + 1),
          maskOf: new Int8Array(kk + 1).fill(-1),
          variants: new Map,
          paneAxisOf: new Uint8Array(kk + 1),
          paneRootOf: new Uint16Array(kk + 1),
          paneArmsOf: new Uint8Array(kk + 1),
          paneVariants: new Map,
          lookOf: new Uint16Array(kk + 1)
        },
        Gk = (kk, Gk, hk, xk, Hk, Jk) => {
          const dk = (0, Qk.h)(Hk);
          mk.paneAxisOf[dk] = hk, mk.paneRootOf[dk] = kk, hk === ck.n && (mk.paneArmsOf[dk] = xk & ck.e), mk.lookOf[dk] = Gk, Jk && (mk.rootOf[dk] = kk, mk.maskOf[dk] = xk);
          let Zk = mk.paneVariants.get(kk);
          Zk || (Zk = [], mk.paneVariants.set(kk, Zk)), Zk[64 * (hk - 1) + xk] = dk
        };
      for (const xk of Object.keys(Qk.g)) {
        const kk = Qk.g[xk];
        if (Number.isNaN(Number(xk)) && "" === kk.meta.metaStr)
          if ((0, hk.q)(xk, Qk.g)) {
            const Hk = [];
            for (let Gk = 0; Gk <= hk.c; Gk++) {
              const ck = (0, Qk.h)((0, hk.o)(xk, Gk));
              Hk.push(ck), mk.rootOf[ck] = kk.id, mk.maskOf[ck] = Gk, ck !== kk.id && 0 !== Gk && (mk.lookOf[ck] = kk.id)
            }
            mk.variants.set(kk.id, Hk);
            const Jk = (0, Qk.h)((0, ck.H)(xk), !0);
            if (null !== Jk) {
              for (const mk of [ck.k, ck.h])
                for (const Qk of (0, ck.G)(mk)) Gk(Jk, kk.id, mk, Qk, (0, ck.O)((0, ck.H)(xk), mk, Qk), !0);
              for (const mk of ck.l)
                for (const Qk of ck.s) {
                  const hk = mk | Qk;
                  Gk(Jk, kk.id, ck.n, hk, (0, ck.O)((0, ck.H)(xk), ck.n, hk), !0)
                }
            }
          } else if ((0, ck.R)(xk)) {
          const mk = (0, ck.H)(xk),
            hk = (0, Qk.h)(mk, !0);
          if (null !== hk) {
            for (const Qk of [ck.k, ck.h]) Gk(hk, kk.id, Qk, 0, (0, ck.S)(mk, Qk), !1);
            for (const Qk of ck.l) {
              const xk = (0, ck.S)(mk, ck.n, Qk);
              Gk(hk, kk.id, ck.n, Qk, xk, !1)
            }
          }
        }
      }
      return xk = mk, mk
    }

    function Jk(kk) {
      return Hk().rootOf[kk] || void 0
    }

    function dk(kk) {
      var mk;
      return null !== (mk = Hk().maskOf[kk]) && void 0 !== mk ? mk : -1
    }

    function Zk(kk) {
      var mk;
      return null !== (mk = Hk().paneAxisOf[kk]) && void 0 !== mk ? mk : 0
    }

    function jk(kk) {
      return Hk().paneRootOf[kk] || void 0
    }

    function Mk(kk) {
      var mk;
      return null !== (mk = Hk().paneArmsOf[kk]) && void 0 !== mk ? mk : 0
    }

    function nk(kk, mk, Gk) {
      var Qk;
      const hk = 0 === (Gk & ~(mk === ck.n ? 63 : (0, ck.F)(mk))) ? null === (Qk = Hk().paneVariants.get(kk)) || void 0 === Qk ? void 0 : Qk[64 * (mk - 1) + Gk] : void 0;
      if (void 0 === hk) throw new Error(`No glass pane variant of ${kk} across ${mk} with joins ${Gk}`);
      return hk
    }

    function ek(kk, mk) {
      const Gk = Jk(kk),
        Qk = Zk(kk);
      if (void 0 === Gk) throw new Error(`${kk} is no connected glass`);
      return 0 === Qk ? function(kk, mk) {
        var Gk;
        const Qk = null === (Gk = Hk().variants.get(kk)) || void 0 === Gk ? void 0 : Gk[mk];
        if (void 0 === Qk) throw new Error(`No connected glass variant of ${kk} with joins ${mk}`);
        return Qk
      }(Gk, mk) : nk(Gk, Qk, mk)
    }

    function Xk(kk, mk) {
      const Gk = Jk(kk),
        Qk = Zk(kk);
      return void 0 !== Gk && Qk !== ck.n && Jk(mk) === Gk && Zk(mk) === Qk
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);