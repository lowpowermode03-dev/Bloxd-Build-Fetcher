export const id = 36;
export const ids = [36];
export const modules = {
  42832: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => vh,
      i: () => Zh
    });
    var xh = Bh(52),
      Vh = Bh(23),
      kh = Bh(1910);
    const Oh = "crouchKeyHint";

    function vh(hh) {
      Vh.i.OW(Oh, hh)
    }

    function Zh() {
      const [hh, bh] = (0, xh.useState)(!1), Bh = (0, xh.useRef)(null);
      return (0, kh.h)("crouchKeyHint", (hh => {
        null !== Bh.current && clearTimeout(Bh.current), bh(hh > 0), Bh.current = hh > 0 ? setTimeout((() => {
          bh(!1)
        }), hh) : null
      })), (0, xh.useEffect)((() => () => {
        null !== Bh.current && clearTimeout(Bh.current)
      }), []), hh
    }
  },
  65999: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Rh,
      f: () => xh,
      j: () => vh,
      l: () => Vh,
      p: () => Oh
    });
    const xh = 1.001,
      Vh = .501,
      kh = .025,
      Oh = .75;
    const vh = .08,
      Zh = 4;

    function Rh() {
      const hh = Vh,
        bh = kh,
        Bh = hh - bh / 2,
        xh = (2 * hh - 2 * bh) / (2 * Zh - 1),
        Oh = [];
      for (const Vh of [-Bh, Bh])
        for (const kh of [-Bh, Bh])
          for (let Bh = 0; Bh < Zh; Bh++) {
            const vh = -hh + bh + xh * (2 * Bh + .5);
            Oh.push([xh, bh, bh, vh, Vh, kh]), Oh.push([bh, xh, bh, Vh, vh, kh]), Oh.push([bh, bh, xh, Vh, kh, vh])
          }
      for (const Vh of [-Bh, Bh])
        for (const hh of [-Bh, Bh])
          for (const xh of [-Bh, Bh]) Oh.push([bh, bh, bh, Vh, hh, xh]);
      return Oh
    }
  },
  55222: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => kh,
      h: () => Oh
    });
    var xh = Bh(4609);

    function Vh(hh) {
      return void 0 === hh ? void 0 : [hh[0], hh[1], hh[2]]
    }

    function kh(hh) {
      const bh = hh.particles;
      return {
        opts: {
          texture: bh.texture,
          capacity: bh.capacity,
          minLifeTime: bh.minLifeTime,
          maxLifeTime: bh.maxLifeTime,
          minSize: bh.minSize,
          maxSize: bh.maxSize,
          minEmitPower: bh.minEmitPower,
          maxEmitPower: bh.maxEmitPower,
          emitRate: bh.emitRate,
          gravity: Vh(bh.gravity),
          dir1: Vh(bh.dir1),
          dir2: Vh(bh.dir2),
          colorGradients: bh.colorGradients,
          blendMode: bh.blendMode
        },
        half: [bh.width / 2, bh.height / 2, bh.depth / 2]
      }
    }

    function Oh(hh, bh) {
      const Bh = Bh => {
        switch (hh.blendMode) {
          case xh.b.OneOne:
            return [Bh[0] * bh, Bh[1] * bh, Bh[2] * bh, Bh[3]];
          case xh.b.Multiply:
            return [255 - (255 - Bh[0]) * bh, 255 - (255 - Bh[1]) * bh, 255 - (255 - Bh[2]) * bh, Bh[3]];
          default:
            return [Bh[0], Bh[1], Bh[2], Bh[3] * bh]
        }
      };
      return {
        ...hh,
        colorGradients: hh.colorGradients.map((hh => ({
          ...hh,
          minColor: Bh(hh.minColor),
          ...hh.maxColor && {
            maxColor: Bh(hh.maxColor)
          }
        })))
      }
    }
  },
  8463: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => nh,
      f: () => oh
    });
    var xh = Bh(8465),
      Vh = Bh(19);
    const kh = .25,
      Oh = .85,
      vh = .02,
      Zh = .01;

    function Rh(hh, bh, Bh, xh, Vh, kh, vh) {
      const {
        waveform: Zh,
        pitchHz: Rh,
        attackMs: nh,
        releaseMs: oh,
        lowpassHz: Wh
      } = Bh, Th = Vh + xh.durationMs / 1e3, Hh = Rh * 2 ** (xh.semitones / 12), th = hh.createOscillator();
      th.type = Zh, th.frequency.setValueAtTime(Hh, Vh), th.frequency.exponentialRampToValueAtTime(Hh * 2 ** (xh.glideSemitones / 12), Th);
      const fh = Vh + Math.min(nh, xh.durationMs) / 1e3,
        Xh = hh.createGain();
      Xh.gain.setValueAtTime(0, Vh), Xh.gain.linearRampToValueAtTime(kh, fh), Xh.gain.linearRampToValueAtTime(kh * Oh, Math.max(fh, Th - oh / 1e3)), Xh.gain.linearRampToValueAtTime(0, Th);
      const Kh = [th];
      if (null !== Wh) {
        const bh = hh.createBiquadFilter();
        bh.type = "lowpass", bh.frequency.value = Wh, Kh.push(bh)
      }
      Kh.push(Xh, bh);
      for (let Oh = 1; Oh < Kh.length; Oh++) Kh[Oh - 1].connect(Kh[Oh]);
      return th.onended = () => {
        for (const hh of Kh.slice(0, -1)) hh.disconnect();
        vh()
      }, th.start(Vh), th.stop(Th), th
    }

    function nh(hh, bh, Bh, xh, Vh, Oh) {
      if (0 === xh.length) return Oh(), () => {};
      const nh = kh * Bh.volume * Vh,
        oh = hh.createGain();
      oh.connect(bh);
      const Wh = hh.currentTime + vh,
        Th = new Set;
      for (const kh of xh) {
        const bh = Rh(hh, oh, Bh, kh, Wh + kh.atMs / 1e3, nh * kh.level, (() => {
          Th.delete(bh), 0 === Th.size && (oh.disconnect(), Oh())
        }));
        Th.add(bh)
      }
      return () => {
        const bh = hh.currentTime;
        oh.gain.setTargetAtTime(0, bh, Zh);
        for (const hh of Th) try {
          hh.stop(bh + 5 * Zh)
        } catch {}
      }
    }

    function oh(hh, bh) {
      var Bh;
      const kh = xh.Howler.ctx,
        Oh = xh.Howler.masterGain;
      if (!kh || !Oh || !Vh.d.get("soundOnFromAd")) return () => {};
      const vh = xh.Howler;
      return null === (Bh = vh._autoResume) || void 0 === Bh || Bh.call(vh), nh(kh, Oh, hh, bh, Vh.d.get("soundVolume"), (() => {
        var hh;
        null === (hh = vh._autoSuspend) || void 0 === hh || hh.call(vh)
      }))
    }
  },
  65981: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      closeClientGame: () => XB,
      createDefaultClientPlugins: () => fB
    });
    var xh = Bh(133);

    function Vh() {
      let hh;
      return {
        onCreate(bh) {
          hh = bh
        },
        altVetoBlocks: ["Iron Chest"],
        onPlayerAttemptAltAction(bh, Bh, Vh, kh, Oh, vh) {
          var Zh, Rh;
          if ("Iron Chest" !== hh.getMetaInfo(Oh).rootName) return;
          if (!hh.hasEffect(bh, "Thief")) return;
          const nh = hh.getBlockData(Bh, Vh, kh);
          return hh.getPlayerDbId(bh) !== (null === nh || void 0 === nh || null === (Zh = nh.persisted) || void 0 === Zh || null === (Rh = Zh.shared) || void 0 === Rh ? void 0 : Rh.ownerDbId) ? (hh.sendMessage(bh, [{
            str: {
              translationKey: "ironChest:thievesCannotOpen"
            },
            style: {
              color: xh.q.redUiText
            }
          }]), "preventAction") : void 0
        }
      }
    }
    var kh = Bh(4609),
      Oh = Bh(747);
    const vh = 8.4,
      Zh = 1e-4,
      Rh = .15,
      nh = .04,
      oh = [.12, .04, .12],
      Wh = 26,
      Th = {
        texture: "fishingFishSilhouette",
        mipmaps: !1,
        capacity: 1,
        minLifeTime: Zh,
        maxLifeTime: Zh,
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
        blendMode: kh.b.Standard
      },
      Hh = {
        texture: "bubble",
        mipmaps: !1,
        capacity: 96,
        minLifeTime: .3,
        maxLifeTime: .65,
        minSize: .08,
        maxSize: .19,
        minEmitPower: .2,
        maxEmitPower: .55,
        emitRate: Wh,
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
        blendMode: kh.b.Standard
      },
      th = [0, 0, 0],
      fh = [0, 0, 0];

    function Xh(hh) {
      const bh = new Map;
      let Bh = null;

      function xh(hh) {
        var bh, Bh;
        null === (bh = hh.bubbles) || void 0 === bh || bh.stop(), null === (Bh = hh.fish) || void 0 === Bh || Bh.stop()
      }

      function Vh(Bh) {
        if (!Bh.readDrawnPosition(hh, fh)) {
          for (const hh of bh.values()) {
            var xh;
            null === (xh = hh.bubbles) || void 0 === xh || xh.setEmitRate(0)
          }
          return
        }
        const Vh = performance.now();
        for (const [hh, Oh] of bh) {
          var kh;
          if (null === (kh = Oh.bubbles) || void 0 === kh || kh.setEmitRate(0), !Bh.readDrawnPosition(hh, th)) continue;
          if (!((th[0] - fh[0]) ** 2 + (th[1] - fh[1]) ** 2 + (th[2] - fh[2]) ** 2 < 900)) continue;
          const bh = Math.max(0, Oh.biteAt - Vh),
            xh = Oh.approachDurationMs > 0 ? Math.min(1, 1 - bh / Oh.approachDurationMs) : 1,
            Zh = (Oh.approachDurationMs - bh) / 1e3,
            Xh = Oh.phase + .25 * Math.sin(1.7 * Zh + Oh.phase),
            Kh = Math.min(Oh.approachDurationMs / 3e3 * 2.8, vh) * (1 - xh) * (1 + .15 * Math.sin(2.1 * Zh + Oh.phase)),
            mh = Math.min(1, 4 * (1 - xh)),
            wh = (.45 * Math.sin(4.1 * Zh + Oh.phase) + .18 * Math.sin(9.7 * Zh + 2 * Oh.phase)) * mh,
            lh = th[0] + Math.cos(Xh) * Kh - Math.sin(Xh) * wh,
            Ch = Math.ceil(Oh.surfaceY),
            ih = th[2] + Math.sin(Xh) * Kh + Math.cos(Xh) * wh,
            {
              fishAt: Yh,
              bubblesAt: Qh
            } = Oh;
          Yh[0] = Qh[0] = lh, Yh[1] = Ch + Rh, Qh[1] = Ch + nh, Yh[2] = Qh[2] = ih, Oh.fish ??= Bh.createParticles(Th, {
            pos: Yh
          }), Oh.fish.moveTo(Yh), Oh.fish.emit(1), Oh.bubbles ??= Bh.createParticles(Hh, {
            pos: Qh,
            half: oh
          }), Oh.bubbles.moveTo(Qh), Oh.bubbles.setEmitRate(Wh + 32 * (.5 + .5 * Math.sin(9 * Zh + Oh.phase)) ** 4 + 13 * xh)
        }
      }
      return {
        onCreate(hh) {
          Bh = hh
        },
        onAfterRender() {
          Bh && Vh(Bh)
        },
        onClose() {
          for (const hh of bh.values()) xh(hh);
          bh.clear(), Bh = null
        },
        onReceivedMessageFromServer(hh, Bh) {
          if (hh !== Oh.C) return;
          const {
            hookId: Vh,
            waiting: kh
          } = Bh;
          if (kh) bh.has(Vh) || bh.set(Vh, {
            bubbles: null,
            fish: null,
            fishAt: [0, 0, 0],
            bubblesAt: [0, 0, 0],
            biteAt: performance.now() + kh.remainingMs,
            approachDurationMs: kh.durationMs,
            surfaceY: kh.surfaceY,
            phase: Math.random() * Math.PI * 2
          });
          else {
            const hh = bh.get(Vh);
            hh && xh(hh), bh.delete(Vh)
          }
        }
      }
    }
    var Kh = Bh(8463),
      mh = Bh(8451);

    function wh(hh) {
      let bh, Bh = null,
        xh = null;
      const Vh = () => {
        var hh;
        null === (hh = xh) || void 0 === hh || hh(), xh = null
      };
      return {
        onCreate(xh) {
          bh = xh, Bh = bh.getClientOption(hh, "dialogue")
        },
        onAfterRender() {
          if (!bh) return;
          const kh = bh.getClientOption(hh, "dialogue");
          if (kh === Bh) return;
          if (Bh = kh, Vh(), !kh || !1 === kh.animateIn) return;
          const {
            plan: Oh,
            synth: vh
          } = (0, mh.e)(kh);
          vh && (xh = (0, Kh.f)(vh, Oh.blips))
        },
        onClose: Vh
      }
    }
    var lh = Bh(10404),
      Ch = Bh(65985);
    const ih = [
        [-.3125, -.25],
        [.3125, -.25],
        [.3125, .25],
        [-.3125, .25]
      ],
      Yh = [0, 1 / 3, 1, 1 / 3, 1, 0, 0, 0],
      Qh = [0, 1, 2, 0, 2, 3];

    function Lh(hh, bh, Bh) {
      var xh;
      let [Vh, kh, Oh] = bh;
      if (hh.hasPackModel("Furnace")) return null;
      const vh = ((null !== (xh = hh.getMetaInfo(Bh).rot) && void 0 !== xh ? xh : 1) - 1) * Math.PI / 2,
        Zh = Math.PI + vh,
        Rh = Math.cos(Zh),
        nh = Math.sin(Zh),
        oh = [];
      for (const [Hh, th] of ih) oh.push(Hh * Rh, th, -Hh * nh);
      const Wh = {
          positions: oh,
          indices: Qh,
          uvs: Yh
        },
        Th = [Vh + .5 + .51 * Math.sin(vh), kh + .375, Oh + .5 + .51 * Math.cos(vh)];
      return hh.createGameMesh(Wh, {
        kind: "furnaceFire"
      }, Th)
    }

    function ph(hh) {
      return Math.floor(hh / 200) % 3
    }

    function dh(hh, bh, Bh) {
      hh.setGameMesh(bh, {
        uvOffset: [0, Bh / 3]
      })
    }
    const Ih = [.12, .025, .12],
      Jh = lh.c,
      Sh = [{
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
          blendMode: kh.b.Standard,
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
          blendMode: kh.b.Add,
          soft: !1
        },
        perSecond: 6
      }];

    function ah(hh, bh) {
      var Bh;
      const xh = hh.getMetaInfo(bh);
      return "Furnace" === xh.rootName ? null !== (Bh = xh.rot) && void 0 !== Bh ? Bh : 1 : null
    }
    class Nh {
      constructor() {
        this.puffers = null, this.smokes = [], this.renderFrame = 0, this.shownFireFrame = -1, this.centre = [0, 0, 0]
      }
      start(hh, bh) {
        const Bh = hh.getBlockId(bh[0], bh[1], bh[2]),
          xh = ah(hh, Bh);
        if (null === xh) return;
        const Vh = performance.now();
        let kh = this.smokes.find((hh => hh.pos[0] === bh[0] && hh.pos[1] === bh[1] && hh.pos[2] === bh[2] && hh.rot === xh));
        if (kh || (kh = {
            pos: [bh[0], bh[1], bh[2]],
            rot: xh,
            endMs: Vh,
            lastBurstMs: -1 / 0,
            pending: new Array(Sh.length).fill(0),
            fire: Lh(hh, bh, Bh)
          }, this.smokes.push(kh), null !== kh.fire && (dh(hh, kh.fire, ph(Vh)), this.shownFireFrame = -1)), kh.endMs = Vh + Jh, this.smokes.length > 4) {
          const bh = this.smokes.reduce(((hh, bh) => bh.endMs < hh.endMs ? bh : hh));
          gh(hh, bh), this.smokes.splice(this.smokes.indexOf(bh), 1)
        }
        Vh - kh.lastBurstMs >= 300 && (kh.lastBurstMs = Vh, Sh.forEach(((hh, bh) => {
          kh.pending[bh] += hh.style.count
        })))
      }
      onAfterRender(hh, bh) {
        if (0 === this.smokes.length) return;
        this.renderFrame++;
        const Bh = performance.now();
        this.smokes = this.smokes.filter((bh => {
          const [xh, Vh, kh] = bh.pos, Oh = Bh < bh.endMs && ah(hh, hh.getBlockId(xh, Vh, kh)) === bh.rot;
          return Oh || gh(hh, bh), Oh
        }));
        const xh = ph(Bh);
        if (xh !== this.shownFireFrame) {
          this.shownFireFrame = xh;
          for (const bh of this.smokes) null !== bh.fire && dh(hh, bh.fire, xh)
        }
        if (!hh.particlesEnabled()) {
          for (const hh of this.smokes) hh.pending.fill(0);
          return
        }
        const Vh = Math.min(bh, 250) / 1e3;
        for (const kh of this.smokes) {
          const [bh, xh, Oh] = kh.pos;
          if (0 !== hh.getBlockId(bh, xh + 1, Oh)) {
            kh.pending.fill(0);
            continue
          }
          const vh = (kh.endMs - Bh) / Jh,
            Zh = this.centre;
          Zh[0] = bh + .5, Zh[1] = xh + 1.275, Zh[2] = Oh + .5, Sh.forEach(((bh, Bh) => {
            kh.pending[Bh] += bh.perSecond * vh * Vh;
            const xh = Math.floor(kh.pending[Bh]);
            xh > 0 && this.emit(hh, Bh, Zh, xh) && (kh.pending[Bh] -= xh)
          }))
        }
      }
      dispose(hh) {
        for (const Bh of this.smokes) gh(hh, Bh);
        this.smokes = [];
        for (const Bh of null !== (bh = this.puffers) && void 0 !== bh ? bh : []) {
          var bh;
          Bh.dispose()
        }
        this.puffers = null
      }
      emit(hh, bh, Bh, xh) {
        return this.puffers ??= Sh.map((hh => {
          let {
            style: bh,
            perSecond: Bh
          } = hh;
          const xh = (bh.count / .3 + Bh) * bh.life[1];
          return new Ch.i(bh, Math.ceil(4 * xh), Ih)
        })), this.puffers[bh].emit(hh, Bh, this.renderFrame, xh)
      }
    }

    function gh(hh, bh) {
      null !== bh.fire && (hh.disposeGameMesh(bh.fire), bh.fire = null)
    }

    function Fh() {
      let hh;
      const bh = new Nh;
      return {
        onCreate(bh) {
          hh = bh
        },
        onReceivedMessageFromServer(Bh, xh) {
          Bh === Oh.G && bh.start(hh, xh)
        },
        onAfterRender(Bh) {
          bh.onAfterRender(hh, Bh)
        },
        onClose() {
          bh.dispose(hh)
        }
      }
    }
    var sh = Bh(889),
      qh = Bh(54817),
      zh = Bh(39837),
      ch = Bh(119),
      Dh = Bh(3643),
      jh = Bh(3685);
    const eh = {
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
      Gh = ["hat", "head"];
    class yh {
      constructor() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        this.random = hh, this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          moving: !1,
          clip: void 0
        }, this.gJ = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
      }
      step(hh) {
        var bh;
        const {
          feet: Bh,
          heading: xh,
          tuning: Vh
        } = hh, kh = Math.min(Math.max(hh.dt, 0), .1), {
          pose: Oh,
          gJ: vh,
          target: Zh
        } = this;
        if (this.started && kh > 0) {
          const hh = Math.hypot(Bh[0] - this.lastFeet[0], Bh[1] - this.lastFeet[1], Bh[2] - this.lastFeet[2]);
          this.speed += (hh / kh - this.speed) * Math.min(kh / .15, 1)
        }
        this.lastFeet[0] = Bh[0], this.lastFeet[1] = Bh[1], this.lastFeet[2] = Bh[2];
        const Rh = this.speed > .3;
        this.stillS = Rh ? 0 : this.stillS + kh;
        const nh = this.stillS >= .6 && !this.tricking(Vh) ? "perched" : "flying";
        "flying" === nh && "perched" === Oh.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += kh, this.stepTrick(Vh, "flying" === nh && Rh && this.sinceTakeOffS >= .4, kh), Oh.mode = nh, Oh.moving = Rh;
        const oh = Math.sin(xh),
          Wh = Math.cos(xh);
        "perched" === nh ? (Uh(Zh, Bh, Vh.perchOffset, oh, Wh), Zh[1] += hh.headTopY - Bh[1]) : (Uh(Zh, Bh, Vh.followOffset, oh, Wh), Zh[1] += function(hh, bh) {
          return hh.bobAmplitude * Math.sin(2 * Math.PI * hh.bobHz * bh)
        }(Vh, hh.timeS));
        const {
          pos: Th
        } = Oh, Hh = Math.hypot(Zh[0] - Th[0], Zh[1] - Th[1], Zh[2] - Th[2]);
        if (!this.started || Hh > 8 || "perched" === nh && (this.perchLocked || Hh < .05)) this.perchLocked = this.started && "perched" === nh, Th[0] = Zh[0], Th[1] = Zh[1], Th[2] = Zh[2], vh[0] = vh[1] = vh[2] = 0;
        else {
          const hh = Vh.followStiffness;
          for (let bh = 0; bh < 3; bh++) vh[bh] += (hh * hh * (Zh[bh] - Th[bh]) - 2 * hh * vh[bh]) * kh, Th[bh] += vh[bh] * kh
        }
        const th = xh + Vh.yawOffset;
        var fh;
        return this.started ? Oh.yaw += ((fh = th - Oh.yaw) - 2 * Math.PI * Math.round(fh / (2 * Math.PI))) * Math.min(8 * kh, 1) : Oh.yaw = th, this.started = !0, Oh.seated = "perched" === nh && this.perchLocked, Oh.clip = null === (bh = Vh.clips) || void 0 === bh ? void 0 : bh[this.Nx(nh, Vh)], Oh
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
      }
      tricking(hh) {
        return void 0 !== hh.trick && this.trickS < hh.trick.lengthS
      }
      stepTrick(hh, bh, Bh) {
        var xh;
        this.trickS += Bh;
        const {
          trick: Vh
        } = hh;
        Vh && void 0 !== (null === (xh = hh.clips) || void 0 === xh ? void 0 : xh.trick) && bh && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(Vh)), this.untilTrickS -= Bh, this.untilTrickS <= 0 && !this.tricking(hh) && (this.trickS = 0, this.untilTrickS = this.trickGap(Vh)))
      }
      trickGap(hh) {
        let {
          minGapS: bh,
          maxGapS: Bh
        } = hh;
        return bh + (Bh - bh) * this.random()
      }
      Nx(hh, bh) {
        return "perched" === hh ? this.perchLocked ? "perch" : "land" : this.tricking(bh) ? "trick" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function Ph(hh, bh) {
      let Bh = jh.d;
      for (const xh of Gh) {
        const Vh = hh[xh];
        if (void 0 === Vh) continue;
        const kh = (0, ch.c)(eh[xh], Vh);
        void 0 !== kh && kh > Bh && !rh((0, ch.c)(Dh.c[xh], Vh), bh) && (Bh = kh)
      }
      return (Bh - jh.d) / 64
    }

    function rh(hh, bh) {
      var Bh;
      const xh = null !== (Bh = null === hh || void 0 === hh ? void 0 : hh.attachments) && void 0 !== Bh ? Bh : [];
      return xh.length > 0 && xh.every((hh => {
        var Bh, xh;
        return null !== (Bh = null === (xh = hh.hideOnArmourPartsEquip) || void 0 === xh ? void 0 : xh.some(bh)) && void 0 !== Bh && Bh
      }))
    }

    function Uh(hh, bh, Bh, xh, Vh) {
      const [kh, Oh, vh] = Bh;
      hh[0] = bh[0] + kh * Vh + vh * xh, hh[1] = bh[1] + Oh, hh[2] = bh[2] - kh * xh + vh * Vh
    }
    var Ah = Bh(55222);
    class Mh {
      constructor(hh, bh, Bh) {
        this.api = hh, this.wearer = bh, this.name = Bh, this.model = null, this.madeFrom = null, this.perchedWith = null, this.motion = new yh, this.trail = void 0, this.trailAllowed = !1, this.shown = !1, this.raised = 0, this.rise = 0, this.trail = new hb(hh, {
          local: !1
        })
      }
      update(hh) {
        var bh;
        const Bh = (0, zh.h)(this.name);
        if (!Bh) return void this.dispose();
        if (!this.madeFrom || this.madeFrom.model === Bh.model && this.madeFrom.scale === Bh.scale || this.freeModel(), !this.model && (this.model = this.api.createCosmeticModel(Bh.model, Bh.scale), this.madeFrom = Bh, !this.model)) return this.trail.stop(), void this.raiseNametag(0);
        if (this.model.setOpacity(hh.opacity), !hh.petShown) return this.trail.update(this.trailOf(Bh, hh.opacity), null, 0), this.setShown(!1), this.raiseNametag(0), void this.motion.reset();
        const xh = this.motion.step({
          dt: hh.dt,
          feet: hh.feet,
          heading: hh.heading,
          headTopY: hh.headTopY + this.rise,
          tuning: Bh,
          timeS: hh.timeS
        });
        this.model.setPose(xh.pos, xh.yaw + Math.PI), this.model.setClip(null !== (bh = xh.clip) && void 0 !== bh ? bh : null);
        const Vh = xh.seated && hh.onDrawnHead ? Bh : null;
        Vh !== this.perchedWith && (this.perchedWith = Vh, this.setPerch()), this.setShown(!0), this.raiseNametag(Bh.nametagRaise + this.rise), this.trail.update(this.trailOf(Bh, hh.opacity), "flying" === xh.mode && xh.moving ? xh.pos : null, xh.yaw)
      }
      allowTrail(hh) {
        this.trailAllowed = hh
      }
      wearOver(hh) {
        hh !== this.rise && (this.rise = hh, this.setPerch())
      }
      refreshNametag() {
        0 !== this.raised && this.api.setNametagOffset(this.wearer, this.raised)
      }
      dispose() {
        this.freeModel(), this.trail.stop(), this.raiseNametag(0)
      }
      trailOf(hh, bh) {
        return this.trailAllowed && hh.trail ? uh(hh.trail, bh) : null
      }
      raiseNametag(hh) {
        hh !== this.raised && (this.raised = hh, this.api.setNametagOffset(this.wearer, hh))
      }
      freeModel() {
        var hh;
        null === (hh = this.model) || void 0 === hh || hh.dispose(), this.model = null, this.madeFrom = null, this.perchedWith = null, this.shown = !1, this.motion.reset()
      }
      setPerch() {
        var hh;
        const bh = this.perchedWith;
        var Bh;
        if (!bh) return void(null === (Bh = this.model) || void 0 === Bh || Bh.setPerch(null));
        const [xh, Vh, kh] = bh.perchOffset;
        null === (hh = this.model) || void 0 === hh || hh.setPerch({
          Lx: this.wearer,
          offset: [xh, Vh + this.rise, kh],
          yaw: bh.yawOffset
        })
      }
      setShown(hh) {
        this.model && hh !== this.shown && (this.shown = hh, this.model.setVisible(hh))
      }
    }
    const Eh = new WeakMap;

    function uh(hh, bh) {
      if (bh >= 1) return hh;
      let Bh = Eh.get(hh);
      Bh || (Bh = new Map, Eh.set(hh, Bh));
      let xh = Bh.get(bh);
      return xh || (xh = {
        particles: (0, Ah.h)(hh.particles, bh),
        offset: hh.offset
      }, Bh.set(bh, xh)), xh
    }
    class hb {
      constructor(hh, bh) {
        this.api = hh, this.opts = bh, this.particles = null, this.madeFrom = null, this.half = [0, 0, 0], this.emitting = !1, this.centre = [0, 0, 0]
      }
      update(hh, bh, Bh) {
        let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== bh;
        if (hh !== this.madeFrom && this.stop(), !hh) return;
        const Vh = xh && null !== bh;
        if (bh) {
          const {
            centre: xh
          } = this;
          if (Uh(xh, bh, hh.offset, Math.sin(Bh), Math.cos(Bh)), this.particles) this.particles.moveTo(xh, this.half);
          else if (Vh) {
            const bh = (0, Ah.e)(hh);
            this.half = bh.half, this.particles = this.api.createParticles({
              ...bh.opts,
              isLocal: this.opts.local
            }, {
              pos: xh,
              half: bh.half
            }), this.madeFrom = hh, this.emitting = !0
          }
        }
        this.particles && Vh !== this.emitting && (this.emitting = Vh, this.particles.setEmitRate(Vh ? hh.particles.emitRate : 0))
      }
      stop() {
        var hh;
        null === (hh = this.particles) || void 0 === hh || hh.stop(), this.particles = null, this.madeFrom = null
      }
    }
    class bb {
      constructor(hh, bh) {
        this.name = bh, this.particles = void 0, this.particles = new hb(hh, {
          local: !0
        })
      }
      update(hh) {
        const bh = (0, zh.g)(this.name),
          Bh = null !== bh && hh.auraShown;
        this.particles.update(bh && uh(bh, hh.opacity), hh.placed ? hh.feet : null, hh.heading, Bh)
      }
      stop() {
        this.particles.stop()
      }
    }
    const Bb = .25,
      xb = 48,
      Vb = 4,
      kb = 24,
      Ob = 12,
      vb = 12,
      Zb = .6,
      Rb = 1 / sh.l.playerEyeToHeightRatio;

    function nb(hh, bh, Bh) {
      const xh = hh.filter((hh => hh[bh] <= xb));
      return xh.sort(((hh, Bh) => hh[bh] - Bh[bh])), new Set(xh.slice(0, Bh).map((hh => hh.id)))
    }

    function ob() {
      let hh;
      const bh = new Map;
      let Bh = 0,
        xh = 0;
      const Vh = [0, 0, 0],
        kh = (0, qh.f)();
      let Oh = !1,
        vh = 0;
      const Zh = {
        feet: Vh,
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

      function Rh(hh) {
        var bh, Bh;
        null === (bh = hh.pet) || void 0 === bh || bh.dispose(), null === (Bh = hh.aura) || void 0 === Bh || Bh.stop()
      }

      function nh(bh, Bh) {
        var xh, kh;
        const {
          id: Oh
        } = bh, Rh = hh.readDrawnPosition(Oh, Vh) ? hh.getDrawnHeading(Oh) : null, nh = null === Rh ? null : hh.getDrawnEyeHeight(Oh);
        Zh.placed = null !== Rh && null !== nh, Zh.petShown = !1, Zh.auraShown = !1;
        let oh = !1;
        if (null !== Rh && null !== nh) {
          const xh = Bh.cameraPosition;
          Zh.heading = Rh, Zh.headTopY = Vh[1] + nh * Rb;
          const kh = hh.isAlive(Oh);
          if (oh = kh && hh.isLocalPlayer(Oh) && Math.hypot(xh[0] - Vh[0], xh[1] - Vh[1] - nh, xh[2] - Vh[2]) < Zb, Zh.onDrawnHead = !oh, oh) Zh.heading = Bh.cameraHeading, Zh.petShown = null !== bh.pet && hh.showOwnInFirstPerson(bh.pet.name), Zh.auraShown = null !== bh.aura && hh.showOwnInFirstPerson(bh.aura.name);
          else {
            const Bh = kh && hh.isEntityDrawn(Oh);
            Zh.petShown = Bh, Zh.auraShown = Bh, Bh && (bh.opacity = hh.getServerOpacity(Oh))
          }
        }
        Zh.opacity = oh ? 1 : bh.opacity, null === (xh = bh.pet) || void 0 === xh || xh.update(Zh), null === (kh = bh.aura) || void 0 === kh || kh.update(Zh), vh += (bh.pet && Zh.petShown ? 1 : 0) + (bh.aura && Zh.auraShown ? 1 : 0)
      }
      return {
        onCreate(bh) {
          hh = bh
        },
        onAfterRender(oh, Wh) {
          const Th = oh / 1e3;
          xh += Th, Bh -= Th, Bh <= 0 && (Bh = Bb, function(Bh) {
            const xh = [];
            (0, qh.c)(kh);
            for (const Oh of hh.getPlayerIds()) {
              const vh = hh.getPlayerCosmetics(Oh);
              if (!vh || !hh.readDrawnPosition(Oh, Vh)) continue;
              const Zh = (0, zh.e)(vh, "pet"),
                Rh = (0, zh.e)(vh, "aura"),
                nh = Math.hypot(Vh[0] - Bh[0], Vh[1] - Bh[1], Vh[2] - Bh[2]);
              if (nh <= xb && hh.isAlive(Oh) && (hh.isLocalPlayer(Oh) || hh.isEntityDrawn(Oh)) && (0, qh.n)(kh, vh, null !== Rh, null !== Zh), null === Zh && null === Rh) continue;
              const oh = bh.get(Oh);
              xh.push({
                id: Oh,
                pet: Zh,
                aura: Rh,
                rise: null === Zh ? 0 : Ph(vh, (bh => hh.isArmourPartWorn(Oh, bh))),
                petDist: null === Zh ? 1 / 0 : nh - (null !== oh && void 0 !== oh && oh.pet ? Vb : 0),
                auraDist: null === Rh ? 1 / 0 : nh - (null !== oh && void 0 !== oh && oh.aura ? Vb : 0)
              })
            }
            const vh = nb(xh, "petDist", kb),
              Zh = hh.particlesEnabled(),
              nh = Zh ? nb(xh, "auraDist", Ob) : new Set,
              oh = Zh ? nb(xh.filter((hh => {
                var bh;
                return null !== hh.pet && vh.has(hh.id) && void 0 !== (null === (bh = (0, zh.h)(hh.pet)) || void 0 === bh ? void 0 : bh.trail)
              })), "petDist", vb) : new Set,
              Wh = new Set;
            for (const {
                id: Vh,
                pet: kh,
                aura: Oh,
                rise: Rh
              }
              of xh) {
              var Th, Hh, th, fh, Xh;
              const Bh = null !== (Th = bh.get(Vh)) && void 0 !== Th ? Th : {
                  id: Vh,
                  pet: null,
                  aura: null,
                  opacity: 1
                },
                xh = vh.has(Vh) ? kh : null,
                Zh = nh.has(Vh) ? Oh : null;
              var Kh, mh, wh;
              (null === (Hh = Bh.pet) || void 0 === Hh ? void 0 : Hh.name) !== xh ? (null === (Kh = Bh.pet) || void 0 === Kh || Kh.dispose(), Bh.pet = null === xh ? null : new Mh(hh, Vh, xh)) : null === (mh = Bh.pet) || void 0 === mh || mh.refreshNametag(), null === (th = Bh.pet) || void 0 === th || th.wearOver(Rh), null === (fh = Bh.pet) || void 0 === fh || fh.allowTrail(oh.has(Vh)), (null === (Xh = Bh.aura) || void 0 === Xh ? void 0 : Xh.name) !== Zh && (null === (wh = Bh.aura) || void 0 === wh || wh.stop(), Bh.aura = null === Zh ? null : new bb(hh, Zh)), (Bh.pet || Bh.aura) && (bh.set(Vh, Bh), Wh.add(Vh))
            }
            for (const [hh, Vh] of bh) Wh.has(hh) || (Rh(Vh), bh.delete(hh));
            Oh = !0
          }(Wh.cameraPosition)), Zh.dt = Th, Zh.timeS = xh, vh = 0;
          for (const hh of bh.values()) nh(hh, Wh);
          Oh && (Oh = !1, (0, qh.j)(kh, vh))
        },
        onClose() {
          for (const hh of bh.values()) Rh(hh);
          bh.clear()
        }
      }
    }
    var Wb = Bh(13471),
      Tb = Bh(10287),
      Hb = Bh(65987),
      tb = Bh(10384),
      fb = Bh(1736),
      Xb = Bh(2613),
      Kb = Bh(19),
      mb = Bh(2678),
      wb = Bh(1851),
      lb = Bh(42832),
      Cb = Bh(2610),
      ib = Bh(1710),
      Yb = Bh(23),
      Qb = Bh(34);
    const Lb = 10,
      pb = "glassJoinCount",
      db = "glassCrouchTipSeen",
      Ib = 5e3,
      Jb = 2e3,
      Sb = 3,
      ab = 3e5;
    let Nb = !1,
      gb = null,
      Fb = !1,
      sb = 0;

    function qb() {
      return Nb || !0 !== Qb.e.getItem(db) || (Nb = !0), Nb
    }

    function zb() {
      Nb = !0, Qb.e.setItem(db, !0)
    }

    function cb(hh) {
      qb() || ("separate" !== hh ? (gb ??= Number(Qb.e.getItem(pb)) || 0, gb < Lb && (gb++, Qb.e.setItem(pb, gb)), gb < Lb || Fb || !1 === mb.c.values.canCrouch || Db() || (Fb = !0, (0, ib.p)(fb.y, {
        maxAgeMs: ab
      }).then((hh => {
        !0 !== hh || qb() || Db() ? Fb = !1 : function() {
          if (function() {
              if (Kb.d.get("isTouchScreen")) return Yb.i.OW("showBottomMessage", {
                message: [{
                  translationKey: "glassTip:crouchTouch"
                }],
                timeoutLength: Ib,
                type: "Warning",
                raised: !0
              }), (0, lb.e)(Ib), !0;
              const hh = function() {
                var hh;
                if ((0, wb.i)()) return "";
                const bh = null === (hh = Cb.A.crouch) || void 0 === hh ? void 0 : hh.find((hh => !(0, Xb.e)(hh) && "ControlLeft" !== hh && "ControlRight" !== hh));
                return (0, Cb.n)(null !== bh && void 0 !== bh ? bh : (0, Cb.r)("crouch"))
              }();
              return Yb.i.OW("showBottomMessage", {
                message: [hh ? {
                  translationKey: "glassTip:crouchKey",
                  params: {
                    key: hh
                  }
                } : {
                  translationKey: "glassTip:crouch"
                }],
                timeoutLength: Ib,
                type: "Warning"
              }), !1
            }()) {
            const hh = (0, Yb.m)("showBottomMessage", (() => {
                clearTimeout(bh), hh(), (0, lb.e)(0)
              })),
              bh = setTimeout(hh, Ib)
          }
          const hh = (0, Yb.m)("showBottomMessage", (() => {
              clearTimeout(bh), hh(), sb++, sb >= Sb && zb(), Fb = !1
            })),
            bh = setTimeout((() => {
              hh(), Db() || zb(), Fb = !1
            }), Jb)
        }()
      })))) : zb())
    }

    function Db() {
      return Kb.d.get("isUiHiddenByCamera") || Kb.d.get("isUiHiddenByPostMatch")
    }

    function jb(hh) {
      let bh;
      return {
        onCreate(hh) {
          bh = hh
        },
        onPlayerChangeBlock(Bh, xh, Vh, kh, Oh, vh) {
          if (Bh !== hh || !(vh in Tb.l)) return;
          const Zh = (0, Tb.o)(vh);
          if (void 0 === (0, Hb.u)(Zh) || 0 !== (0, Hb.l)(Zh)) return;
          const Rh = (0, Hb.g)(Zh),
            nh = (0, Hb.k)(Zh);
          if (0 === (Rh & nh)) return void cb("separate");
          tb.g.some(((hh, Bh) => {
            let [Oh, vh, oh] = hh;
            const Wh = bh.getBlockId(xh + Oh, Vh + vh, kh + oh);
            return 0 !== (Rh & nh & 1 << Bh) && (0, Hb.y)(Zh, Wh) && 0 !== ((0, Hb.g)(Wh) & 1 << (0, tb.o)(Bh))
          })) && cb("joined")
        }
      }
    }
    const eb = "skyblockLoot",
      Gb = "autoPickupClick";
    var yb = Bh(2218);

    function Pb(hh, bh) {
      return [{
        timeFraction: 0,
        minColor: [255 * hh[0], 255 * hh[1], 255 * hh[2], 1],
        maxColor: [255 * bh[0], 255 * bh[1], 255 * bh[2], 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }]
    }
    const rb = [0, 0, 0],
      Ub = {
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
        dir1: rb,
        dir2: rb,
        blendMode: kh.b.OneOne
      },
      Ab = {
        ...Ub,
        colorGradients: Pb([1, .88, .38], [1, .65, .15])
      },
      Mb = {
        ...Ub,
        colorGradients: Pb([.55, .95, 1], [.9, 1, 1])
      },
      Eb = [.5, .5, .5],
      ub = {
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
        colorGradients: Pb([1, .12, .12], [1, .35, .2]),
        blendMode: kh.b.OneOne
      };
    class hB {
      constructor() {
        this.drops = new Map
      }
      QW(hh, bh) {
        if ("overflowFlash" === bh.kind) {
          const [Bh, xh, Vh] = bh.position, kh = hh.createParticles(ub, {
            pos: [Bh, xh, Vh],
            half: Eb
          });
          return kh.emit(18), void kh.stop()
        }
        this.drops.has(bh.itemId) || this.drops.set(bh.itemId, {
          owner: bh.owner,
          cosmetic: bh.cosmetic,
          pickupDelayCleared: !1,
          seen: !1,
          markedAt: performance.now(),
          lastMovingAt: 0,
          lastPosition: [0, 0, 0],
          particles: null
        })
      }
      pW(hh) {
        if (0 === this.drops.size) return;
        const bh = performance.now(),
          Bh = hh.getCameraPosition();
        let xh = 0;
        for (const kh of this.drops.values()) null !== kh.particles && xh++;
        for (const [kh, Oh] of this.drops) {
          const vh = hh.getPositionView(kh);
          if (null === vh) {
            var Vh;
            if (Oh.seen || bh - Oh.markedAt > 5e3) null !== Oh.particles && xh--, null === (Vh = Oh.particles) || void 0 === Vh || Vh.stop(), this.drops.delete(kh);
            continue
          }
          Oh.cosmetic || !hh.isLocalPlayer(Oh.owner) || Oh.pickupDelayCleared || (hh.clearPickupDelay(kh), Oh.pickupDelayCleared = !0);
          const Zh = Oh.lastPosition,
            Rh = Oh.seen && (vh[0] - Zh[0]) ** 2 + (vh[1] - Zh[1]) ** 2 + (vh[2] - Zh[2]) ** 2 > 4e-4,
            nh = (vh[0] - Bh[0]) ** 2 + (vh[1] - Bh[1]) ** 2 + (vh[2] - Bh[2]) ** 2 < 2025;
          Oh.seen = !0, Zh[0] = vh[0], Zh[1] = vh[1], Zh[2] = vh[2], Rh && (Oh.lastMovingAt = bh), null !== Oh.particles && (!nh || bh - Oh.lastMovingAt > 500) && (Oh.particles.stop(), Oh.particles = null, xh--), Rh && nh && null === Oh.particles && xh < 32 && (Oh.particles = hh.createParticles(Oh.cosmetic ? Mb : Ab, {
            pos: vh
          }), xh++), null !== Oh.particles && (Oh.particles.moveTo(vh), Oh.particles.setEmitRate(Rh ? 12 : 0)), !Rh && null === Oh.particles && bh - Math.max(Oh.lastMovingAt, Oh.markedAt) > 2e3 && this.drops.delete(kh)
        }
      }
      dispose() {
        for (const bh of this.drops.values()) {
          var hh;
          null === (hh = bh.particles) || void 0 === hh || hh.stop()
        }
        this.drops.clear()
      }
    }
    const bB = new Set;

    function BB() {
      let hh;
      const bh = new hB;
      return {
        onCreate(bh) {
          hh = bh
        },
        onReceivedMessageFromServer(Bh, xh) {
          if (Bh === eb) bh.QW(hh, xh);
          else if (Bh === Gb) {
            const hh = xh,
              bh = `${hh.id}|${hh.value}`;
            bB.has(bh) || (bB.add(bh), (0, yb.h)({
              id: hh.id,
              value: hh.value
            }))
          }
        },
        pW() {
          bh.pW(hh)
        },
        onClose() {
          bh.dispose()
        }
      }
    }
    var xB = Bh(65989),
      VB = Bh(43039);
    const kB = "worldBuilderSelection";
    var OB = Bh(65999),
      vB = Bh(66008);
    const ZB = .06,
      RB = .02,
      nB = {
        rgb: [1, 1, 1],
        alpha: .8,
        onTop: !0
      },
      oB = {
        rgb: [1, 1, 1],
        alpha: .06
      },
      WB = (OB.l + RB) / OB.l,
      TB = (0, OB.e)().map((hh => {
        let [bh, Bh, xh, Vh, kh, Oh] = hh;
        return [bh * WB, Bh * WB, xh * WB, Vh * WB, kh * WB, Oh * WB]
      })),
      HB = [{
        rgb: [1, .45, .35],
        alpha: OB.p
      }, {
        rgb: [.35, .65, 1],
        alpha: OB.p
      }];

    function tB() {
      let hh, bh = [];
      const Bh = [null, null];

      function Vh(bh, xh) {
        const Vh = Bh[bh];
        null !== Vh ? hh.setGameMesh(Vh, xh ? {
          anchor: xh,
          visible: !0
        } : {
          visible: !1
        }) : xh && (Bh[bh] = (0, vB.p)(hh, TB, HB[bh], xh))
      }
      return {
        onCreate(bh) {
          hh = bh
        },
        onReceivedMessageFromServer(Bh, kh) {
          Bh === kB && function(Bh) {
            let [kh, Oh] = Bh;
            for (const xh of bh) hh.disposeGameMesh(xh);
            if (bh = [], kh && Oh) {
              const {
                low: Bh,
                high: Vh
              } = (0, xh.Ab)(kh, Oh), vh = [Vh[0] + 1, Vh[1] + 1, Vh[2] + 1], Zh = [(Bh[0] + vh[0]) / 2, (Bh[1] + vh[1]) / 2, (Bh[2] + vh[2]) / 2], Rh = [vh[0] - Bh[0] + 2 * RB, vh[1] - Bh[1] + 2 * RB, vh[2] - Bh[2] + 2 * RB];
              bh = [(0, vB.l)(hh, [
                [Zh, Rh]
              ], oB), (0, vB.l)(hh, (0, vB.t)(Bh, vh, ZB), nB)]
            }
            Vh(0, kh), Vh(1, (0, VB.i)(kh, Oh) ? null : Oh)
          }(kh)
        }
      }
    }

    function fB(hh, bh, Bh, xh) {
      return {
        cosmeticCompanions: ob(),
        dialogue: wh(xh.localPlayerId),
        fishing: Xh(xh.localPlayerId),
        furnaceSmoke: Fh(),
        glassCrouchTip: jb(xh.localPlayerId),
        ironChest: Vh(),
        lavaParticles: (0, xB.c)(xh.localPlayerId),
        localBlockBroken: (0, Wb.c)(),
        magnetLoot: BB(),
        worldBuilderSelection: tB()
      }
    }

    function XB(hh, bh) {
      for (const Vh of [hh, ...null !== bh && void 0 !== bh ? bh : []]) try {
        var Bh;
        null === Vh || void 0 === Vh || null === (Bh = Vh.onClose) || void 0 === Bh || Bh.call(Vh)
      } catch (xh) {
        console.error("Error in client onClose callback", xh)
      }
    }
  },
  66008: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Zh,
      d: () => Oh,
      f: () => vh,
      i: () => Rh,
      l: () => oh,
      p: () => Wh,
      t: () => nh
    });
    const xh = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      Vh = [0, 1, 2, 0, 2, 3],
      kh = [4, 5];

    function Oh(hh, bh, Bh, xh, Vh) {
      for (let Oh = 0; Oh < 6; Oh++) kh.includes(Oh) === Vh && Th(hh, bh, Bh, xh, Oh)
    }

    function vh(hh, bh, Bh, xh) {
      for (let Vh = 0; Vh < 6; Vh++) Th(hh, bh, Bh, xh, Vh)
    }

    function Zh(hh, bh, Bh, xh, Vh) {
      for (let kh = 0; kh < 3; kh++) {
        const [Oh, Zh] = [(kh + 1) % 3, (kh + 2) % 3];
        for (const Rh of [-1, 1])
          for (const nh of [-1, 1]) {
            const oh = [Bh[0], Bh[1], Bh[2]];
            oh[Oh] += Rh * xh[Oh] / 2, oh[Zh] += nh * xh[Zh] / 2;
            const Wh = [Vh, Vh, Vh];
            Wh[kh] = xh[kh] + Vh, vh(hh, bh, oh, Wh)
          }
      }
    }

    function Rh(hh, bh, Bh, kh, Oh) {
      for (let vh = 0; vh < 6; vh++)
        for (const Zh of [0, 1]) {
          const [Rh, nh, oh] = [Zh + 2, Zh + 1, (Zh + 3) % 4], Wh = hh.length / 3;
          for (const [bh, Vh] of [
              [Zh, nh],
              [Rh, nh],
              [Rh, oh],
              [Zh, oh]
            ])
            for (let Zh = 0; Zh < 3; Zh++) {
              const Rh = xh[3 * (4 * vh + bh) + Zh],
                nh = xh[3 * (4 * vh + Vh) + Zh];
              hh.push((Rh + (nh - Rh) * Oh) * kh / 2 + Bh[Zh])
            }
          for (const hh of Vh) bh.push(Wh + hh)
        }
    }

    function nh(hh, bh, Bh) {
      const xh = [bh[0] - hh[0], bh[1] - hh[1], bh[2] - hh[2]],
        Vh = [(hh[0] + bh[0]) / 2, (hh[1] + bh[1]) / 2, (hh[2] + bh[2]) / 2],
        kh = [];
      for (let Oh = 0; Oh < 3; Oh++) {
        const vh = (Oh + 1) % 3,
          Zh = (Oh + 2) % 3;
        for (const Rh of [hh[vh], bh[vh]])
          for (const nh of [hh[Zh], bh[Zh]]) {
            const hh = [0, 0, 0],
              bh = [Bh, Bh, Bh];
            hh[Oh] = Vh[Oh], bh[Oh] = xh[Oh] + Bh, hh[vh] = Rh, hh[Zh] = nh, kh.push([hh, bh])
          }
      }
      return kh
    }

    function oh(hh, bh, Bh) {
      const xh = bh[0][0],
        Vh = [],
        kh = [];
      for (const [Oh, Zh] of bh) vh(Vh, kh, [Oh[0] - xh[0], Oh[1] - xh[1], Oh[2] - xh[2]], Zh);
      return hh.createGameMesh({
        positions: Vh,
        indices: kh
      }, Bh, xh)
    }

    function Wh(hh, bh, Bh, xh) {
      const Vh = [],
        kh = [];
      for (const [Oh, Zh, Rh, nh, oh, Wh] of bh) vh(Vh, kh, [nh + .5, oh + .5, Wh + .5], [Oh, Zh, Rh]);
      return hh.createGameMesh({
        positions: Vh,
        indices: kh
      }, Bh, xh)
    }

    function Th(hh, bh, Bh, kh, Oh) {
      let [vh, Zh, Rh] = Bh, [nh, oh, Wh] = kh;
      const Th = hh.length / 3;
      for (let Vh = 4 * Oh; Vh < 4 * Oh + 4; Vh++) hh.push(xh[3 * Vh] * nh / 2 + vh, xh[3 * Vh + 1] * oh / 2 + Zh, xh[3 * Vh + 2] * Wh / 2 + Rh);
      for (const xh of Vh) bh.push(Th + xh)
    }
  },
  13471: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => kh,
      d: () => Vh
    });
    var xh = Bh(23);
    const Vh = "localBlockBroken";

    function kh() {
      return {
        onPlayerChangeBlock(hh, bh, Bh, kh, Oh, vh) {
          "Air" === vh && xh.i.OW(Vh)
        }
      }
    }
  },
  43039: (hh, bh, Bh) => {
    function xh(hh, bh) {
      return null === hh || null === bh ? hh === bh : hh[0] === bh[0] && hh[1] === bh[1] && hh[2] === bh[2]
    }

    function Vh(hh) {
      return [hh[0] + .5, hh[1] + .5, hh[2] + .5]
    }
    Bh.d(bh, {
      e: () => Vh,
      i: () => xh
    })
  },
  65987: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Th,
      g: () => oh,
      k: () => Wh,
      l: () => Hh,
      m: () => fh,
      n: () => th,
      q: () => Xh,
      s: () => Kh,
      u: () => nh,
      v: () => mh,
      y: () => wh
    });
    var xh = Bh(10287),
      Vh = Bh(10384),
      kh = Bh(10393),
      Oh = Bh(10399);
    let vh;

    function Zh(hh, bh, Bh) {
      return 64 * (hh - 1 + Number(hh === kh.j && void 0 !== Bh && (0, kh.bb)(bh, Bh))) + bh
    }

    function Rh() {
      if (vh) return vh;
      let hh = 0;
      for (const Vh of Object.keys(xh.l)) hh = Math.max(hh, xh.l[Vh].id);
      const bh = {
          rootOf: new Uint16Array(hh + 1),
          maskOf: new Int8Array(hh + 1).fill(-1),
          variants: new Map,
          joinableOf: new Uint8Array(hh + 1),
          fixedOf: new Uint8Array(hh + 1),
          paneAxisOf: new Uint8Array(hh + 1),
          paneRootOf: new Uint16Array(hh + 1),
          paneArmsOf: new Uint8Array(hh + 1),
          paneSheetOf: new Uint8Array(hh + 1),
          paneVariants: new Map,
          lookOf: new Uint16Array(hh + 1)
        },
        Bh = (hh, Bh, Vh, Oh, vh, Rh, nh) => {
          const oh = (0, xh.o)(vh);
          bh.paneAxisOf[oh] = Vh, bh.paneRootOf[oh] = hh, Vh === kh.j && (bh.paneArmsOf[oh] = Oh & kh.d), bh.paneSheetOf[oh] = null !== nh && void 0 !== nh ? nh : 0, bh.lookOf[oh] = Bh, Rh && (bh.rootOf[oh] = hh, bh.maskOf[oh] = Oh, bh.joinableOf[oh] = Vh === kh.j ? 0 : (0, kh.N)(Vh));
          let Wh = bh.paneVariants.get(hh);
          Wh || (Wh = [], bh.paneVariants.set(hh, Wh)), Wh[Zh(Vh, Oh, nh)] = oh
        },
        Rh = (hh, bh, xh, Vh, Oh) => {
          const vh = (0, kh.O)(xh);
          for (const Zh of (0, kh.cb)(xh) ? [vh, (0, kh.kb)(vh)] : [(0, kh.K)(xh)]) Bh(hh, bh, kh.j, xh, (0, kh.$)(Vh, kh.j, xh, Zh), Oh, Zh)
        };
      for (const Oh of Object.keys(xh.l)) {
        const hh = xh.l[Oh];
        if (Number.isNaN(Number(Oh)) && "" === hh.meta.metaStr)
          if ((0, Vh.t)(Oh, xh.l)) {
            const vh = [];
            for (let Bh = 0; Bh <= Vh.c; Bh++) {
              const kh = (0, xh.o)((0, Vh.s)(Oh, Bh));
              vh.push(kh), bh.rootOf[kh] = hh.id, bh.maskOf[kh] = Bh, bh.joinableOf[kh] = Vh.c, kh !== hh.id && 0 !== Bh && (bh.lookOf[kh] = hh.id)
            }
            bh.variants.set(hh.id, vh);
            const Zh = (0, xh.o)((0, kh.W)(Oh), !0);
            if (null !== Zh) {
              for (const bh of [kh.g, kh.e])
                for (const xh of (0, kh.S)(bh)) Bh(Zh, hh.id, bh, xh, (0, kh.$)((0, kh.W)(Oh), bh, xh), !0, bh);
              for (const bh of kh.i)
                for (const Bh of kh.r) Rh(Zh, hh.id, bh | Bh, (0, kh.W)(Oh), !0)
            }
          } else if ((0, kh.gb)(Oh)) {
          const bh = (0, kh.W)(Oh),
            Vh = (0, xh.o)(bh, !0);
          if (null !== Vh) {
            for (const xh of [kh.g, kh.e]) Bh(Vh, hh.id, xh, 0, (0, kh.lb)(bh, xh), !1, xh);
            for (const Bh of kh.i) Rh(Vh, hh.id, Bh, bh, !1)
          }
        }
      }
      for (const kh of Object.keys(xh.l)) {
        var nh;
        const hh = xh.l[kh];
        if (!Number.isNaN(Number(kh)) || !0 !== hh.connectedTexture || !((0, Oh.q)(kh) in xh.l)) continue;
        const Bh = (0, Oh.j)(null !== (nh = hh.texturePerSide) && void 0 !== nh ? nh : []),
          vh = [];
        for (let Zh = 0; Zh < 16; Zh++) {
          const Rh = (0, Oh.m)(Bh, Zh),
            nh = (0, xh.o)((0, Oh.u)(kh, Rh, Bh));
          vh[Rh] = nh, bh.rootOf[nh] = hh.id, bh.maskOf[nh] = Rh, bh.joinableOf[nh] = Vh.c & ~Bh, bh.fixedOf[nh] = Bh
        }
        bh.variants.set(hh.id, vh)
      }
      return vh = bh, bh
    }

    function nh(hh) {
      return Rh().rootOf[hh] || void 0
    }

    function oh(hh) {
      var bh;
      return null !== (bh = Rh().maskOf[hh]) && void 0 !== bh ? bh : -1
    }

    function Wh(hh) {
      var bh;
      return null !== (bh = Rh().joinableOf[hh]) && void 0 !== bh ? bh : 0
    }

    function Th(hh) {
      var bh;
      return null !== (bh = Rh().fixedOf[hh]) && void 0 !== bh ? bh : 0
    }

    function Hh(hh) {
      var bh;
      return null !== (bh = Rh().paneAxisOf[hh]) && void 0 !== bh ? bh : 0
    }

    function th(hh) {
      return Rh().paneRootOf[hh] || void 0
    }

    function fh(hh) {
      var bh;
      return null !== (bh = Rh().paneArmsOf[hh]) && void 0 !== bh ? bh : 0
    }

    function Xh(hh) {
      return Rh().paneSheetOf[hh] || void 0
    }

    function Kh(hh, bh, Bh, xh) {
      var Vh;
      if (bh === kh.j && (0, kh.cb)(Bh) && void 0 === xh) throw new Error(`The L of ${hh} with joins ${Bh} needs its sheet`);
      const Oh = 0 === (Bh & ~(bh === kh.j ? 63 : (0, kh.N)(bh))) ? null === (Vh = Rh().paneVariants.get(hh)) || void 0 === Vh ? void 0 : Vh[Zh(bh, Bh, xh)] : void 0;
      if (void 0 === Oh) throw new Error(`No glass pane variant of ${hh} across ${bh} with joins ${Bh}`);
      return Oh
    }

    function mh(hh, bh) {
      const Bh = nh(hh),
        xh = Hh(hh);
      if (void 0 === Bh) throw new Error(`${hh} is no connected glass`);
      return 0 === xh ? function(hh, bh) {
        var Bh;
        const xh = null === (Bh = Rh().variants.get(hh)) || void 0 === Bh ? void 0 : Bh[bh];
        if (void 0 === xh) throw new Error(`No connected glass variant of ${hh} with joins ${bh}`);
        return xh
      }(Bh, bh) : Kh(Bh, xh, bh, Xh(hh))
    }

    function wh(hh, bh) {
      const Bh = nh(hh),
        xh = Hh(hh);
      return void 0 !== Bh && xh !== kh.j && nh(bh) === Bh && Hh(bh) === xh
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);