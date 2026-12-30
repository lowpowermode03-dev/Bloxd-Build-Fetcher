export const id = 36;
export const ids = [36];
export const modules = {
  42883: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Ow,
      f: () => Ww
    });
    var sw = xw(66),
      Kw = xw(17),
      ow = xw(2038);
    const vw = "crouchKeyHint";

    function Ow(ww) {
      Kw.m.Mb(vw, ww)
    }

    function Ww() {
      const [ww, dw] = (0, sw.useState)(!1), xw = (0, sw.useRef)(null);
      return (0, ow.h)("crouchKeyHint", (ww => {
        null !== xw.current && clearTimeout(xw.current), dw(ww > 0), xw.current = ww > 0 ? setTimeout((() => {
          dw(!1)
        }), ww) : null
      })), (0, sw.useEffect)((() => () => {
        null !== xw.current && clearTimeout(xw.current)
      }), []), ww
    }
  },
  65608: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Sw,
      f: () => sw,
      i: () => Ow,
      l: () => Kw,
      m: () => vw
    });
    const sw = 1.001,
      Kw = .501,
      ow = .025,
      vw = .75;
    const Ow = .08,
      Ww = 4;

    function Sw() {
      const ww = Kw,
        dw = ow,
        xw = ww - dw / 2,
        sw = (2 * ww - 2 * dw) / (2 * Ww - 1),
        vw = [];
      for (const Kw of [-xw, xw])
        for (const ow of [-xw, xw])
          for (let xw = 0; xw < Ww; xw++) {
            const Ow = -ww + dw + sw * (2 * xw + .5);
            vw.push([sw, dw, dw, Ow, Kw, ow]), vw.push([dw, sw, dw, Kw, Ow, ow]), vw.push([dw, dw, sw, Kw, ow, Ow])
          }
      for (const Kw of [-xw, xw])
        for (const ww of [-xw, xw])
          for (const sw of [-xw, xw]) vw.push([dw, dw, dw, Kw, ww, sw]);
      return vw
    }
  },
  55106: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => ow,
      c: () => vw
    });
    var sw = xw(4770);

    function Kw(ww) {
      return void 0 === ww ? void 0 : [ww[0], ww[1], ww[2]]
    }

    function ow(ww) {
      const dw = ww.particles;
      return {
        opts: {
          texture: dw.texture,
          capacity: dw.capacity,
          minLifeTime: dw.minLifeTime,
          maxLifeTime: dw.maxLifeTime,
          minSize: dw.minSize,
          maxSize: dw.maxSize,
          minEmitPower: dw.minEmitPower,
          maxEmitPower: dw.maxEmitPower,
          emitRate: dw.emitRate,
          gravity: Kw(dw.gravity),
          dir1: Kw(dw.dir1),
          dir2: Kw(dw.dir2),
          colorGradients: dw.colorGradients,
          blendMode: dw.blendMode
        },
        half: [dw.width / 2, dw.height / 2, dw.depth / 2]
      }
    }

    function vw(ww, dw) {
      const xw = xw => {
        switch (ww.blendMode) {
          case sw.b.OneOne:
            return [xw[0] * dw, xw[1] * dw, xw[2] * dw, xw[3]];
          case sw.b.Multiply:
            return [255 - (255 - xw[0]) * dw, 255 - (255 - xw[1]) * dw, 255 - (255 - xw[2]) * dw, xw[3]];
          default:
            return [xw[0], xw[1], xw[2], xw[3] * dw]
        }
      };
      return {
        ...ww,
        colorGradients: ww.colorGradients.map((ww => ({
          ...ww,
          minColor: xw(ww.minColor),
          ...ww.maxColor && {
            maxColor: xw(ww.maxColor)
          }
        })))
      }
    }
  },
  8587: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Cw,
      h: () => Hw
    });
    var sw = xw(8592),
      Kw = xw(14);
    const ow = .25,
      vw = .85,
      Ow = .02,
      Ww = .01;

    function Sw(ww, dw, xw, sw, Kw, ow, Ow) {
      const {
        waveform: Ww,
        pitchHz: Sw,
        attackMs: Cw,
        releaseMs: Hw,
        lowpassHz: bw
      } = xw, mw = Kw + sw.durationMs / 1e3, Dw = Sw * 2 ** (sw.semitones / 12), Yw = ww.createOscillator();
      Yw.type = Ww, Yw.frequency.setValueAtTime(Dw, Kw), Yw.frequency.exponentialRampToValueAtTime(Dw * 2 ** (sw.glideSemitones / 12), mw);
      const tw = Kw + Math.min(Cw, sw.durationMs) / 1e3,
        Mw = ww.createGain();
      Mw.gain.setValueAtTime(0, Kw), Mw.gain.linearRampToValueAtTime(ow, tw), Mw.gain.linearRampToValueAtTime(ow * vw, Math.max(tw, mw - Hw / 1e3)), Mw.gain.linearRampToValueAtTime(0, mw);
      const nw = [Yw];
      if (null !== bw) {
        const dw = ww.createBiquadFilter();
        dw.type = "lowpass", dw.frequency.value = bw, nw.push(dw)
      }
      nw.push(Mw, dw);
      for (let vw = 1; vw < nw.length; vw++) nw[vw - 1].connect(nw[vw]);
      return Yw.onended = () => {
        for (const ww of nw.slice(0, -1)) ww.disconnect();
        Ow()
      }, Yw.start(Kw), Yw.stop(mw), Yw
    }

    function Cw(ww, dw, xw, sw, Kw, vw) {
      if (0 === sw.length) return vw(), () => {};
      const Cw = ow * xw.volume * Kw,
        Hw = ww.createGain();
      Hw.connect(dw);
      const bw = ww.currentTime + Ow,
        mw = new Set;
      for (const ow of sw) {
        const dw = Sw(ww, Hw, xw, ow, bw + ow.atMs / 1e3, Cw * ow.level, (() => {
          mw.delete(dw), 0 === mw.size && (Hw.disconnect(), vw())
        }));
        mw.add(dw)
      }
      return () => {
        const dw = ww.currentTime;
        Hw.gain.setTargetAtTime(0, dw, Ww);
        for (const ww of mw) try {
          ww.stop(dw + 5 * Ww)
        } catch {}
      }
    }

    function Hw(ww, dw) {
      var xw;
      const ow = sw.Howler.ctx,
        vw = sw.Howler.masterGain;
      if (!ow || !vw || !Kw.c.get("soundOnFromAd")) return () => {};
      const Ow = sw.Howler;
      return null === (xw = Ow._autoResume) || void 0 === xw || xw.call(Ow), Cw(ow, vw, ww, dw, Kw.c.get("soundVolume"), (() => {
        var ww;
        null === (ww = Ow._autoSuspend) || void 0 === ww || ww.call(Ow)
      }))
    }
  },
  65582: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      closeClientGame: () => Vx,
      createDefaultClientPlugins: () => nx
    });
    var sw = xw(161);

    function Kw() {
      let ww;
      return {
        onCreate(dw) {
          ww = dw
        },
        altVetoBlocks: ["Iron Chest"],
        onPlayerAttemptAltAction(dw, xw, Kw, ow, vw, Ow) {
          var Ww, Sw;
          if ("Iron Chest" !== ww.getMetaInfo(vw).rootName) return;
          if (!ww.hasEffect(dw, "Thief")) return;
          const Cw = ww.getBlockData(xw, Kw, ow);
          return ww.getPlayerDbId(dw) !== (null === Cw || void 0 === Cw || null === (Ww = Cw.persisted) || void 0 === Ww || null === (Sw = Ww.shared) || void 0 === Sw ? void 0 : Sw.ownerDbId) ? (ww.sendMessage(dw, [{
            str: {
              translationKey: "ironChest:thievesCannotOpen"
            },
            style: {
              color: sw.w.redUiText
            }
          }]), "preventAction") : void 0
        }
      }
    }
    var ow = xw(4770),
      vw = xw(821);
    const Ow = 8.4,
      Ww = 1e-4,
      Sw = .15,
      Cw = .04,
      Hw = [.12, .04, .12],
      bw = 26,
      mw = {
        texture: "fishingFishSilhouette",
        mipmaps: !1,
        capacity: 1,
        minLifeTime: Ww,
        maxLifeTime: Ww,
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
        blendMode: ow.b.Standard
      },
      Dw = {
        texture: "bubble",
        mipmaps: !1,
        capacity: 96,
        minLifeTime: .3,
        maxLifeTime: .65,
        minSize: .08,
        maxSize: .19,
        minEmitPower: .2,
        maxEmitPower: .55,
        emitRate: bw,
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
        blendMode: ow.b.Standard
      },
      Yw = [0, 0, 0],
      tw = [0, 0, 0];

    function Mw(ww) {
      const dw = new Map;
      let xw = null;

      function sw(ww) {
        var dw, xw;
        null === (dw = ww.bubbles) || void 0 === dw || dw.stop(), null === (xw = ww.fish) || void 0 === xw || xw.stop()
      }

      function Kw(xw) {
        if (!xw.readDrawnPosition(ww, tw)) {
          for (const ww of dw.values()) {
            var sw;
            null === (sw = ww.bubbles) || void 0 === sw || sw.setEmitRate(0)
          }
          return
        }
        const Kw = performance.now();
        for (const [ww, vw] of dw) {
          var ow;
          if (null === (ow = vw.bubbles) || void 0 === ow || ow.setEmitRate(0), !xw.readDrawnPosition(ww, Yw)) continue;
          if (!((Yw[0] - tw[0]) ** 2 + (Yw[1] - tw[1]) ** 2 + (Yw[2] - tw[2]) ** 2 < 900)) continue;
          const dw = Math.max(0, vw.biteAt - Kw),
            sw = vw.approachDurationMs > 0 ? Math.min(1, 1 - dw / vw.approachDurationMs) : 1,
            Ww = (vw.approachDurationMs - dw) / 1e3,
            Mw = vw.phase + .25 * Math.sin(1.7 * Ww + vw.phase),
            nw = Math.min(vw.approachDurationMs / 3e3 * 2.8, Ow) * (1 - sw) * (1 + .15 * Math.sin(2.1 * Ww + vw.phase)),
            Vw = Math.min(1, 4 * (1 - sw)),
            Iw = (.45 * Math.sin(4.1 * Ww + vw.phase) + .18 * Math.sin(9.7 * Ww + 2 * vw.phase)) * Vw,
            Nw = Yw[0] + Math.cos(Mw) * nw - Math.sin(Mw) * Iw,
            Pw = Math.ceil(vw.surfaceY),
            yw = Yw[2] + Math.sin(Mw) * nw + Math.cos(Mw) * Iw,
            {
              fishAt: Ew,
              bubblesAt: fw
            } = vw;
          Ew[0] = fw[0] = Nw, Ew[1] = Pw + Sw, fw[1] = Pw + Cw, Ew[2] = fw[2] = yw, vw.fish ??= xw.createParticles(mw, {
            pos: Ew
          }), vw.fish.moveTo(Ew), vw.fish.emit(1), vw.bubbles ??= xw.createParticles(Dw, {
            pos: fw,
            half: Hw
          }), vw.bubbles.moveTo(fw), vw.bubbles.setEmitRate(bw + 32 * (.5 + .5 * Math.sin(9 * Ww + vw.phase)) ** 4 + 13 * sw)
        }
      }
      return {
        onCreate(ww) {
          xw = ww
        },
        onAfterRender() {
          xw && Kw(xw)
        },
        onClose() {
          for (const ww of dw.values()) sw(ww);
          dw.clear(), xw = null
        },
        onReceivedMessageFromServer(ww, xw) {
          if (ww !== vw.E) return;
          const {
            hookId: Kw,
            waiting: ow
          } = xw;
          if (ow) dw.has(Kw) || dw.set(Kw, {
            bubbles: null,
            fish: null,
            fishAt: [0, 0, 0],
            bubblesAt: [0, 0, 0],
            biteAt: performance.now() + ow.remainingMs,
            approachDurationMs: ow.durationMs,
            surfaceY: ow.surfaceY,
            phase: Math.random() * Math.PI * 2
          });
          else {
            const ww = dw.get(Kw);
            ww && sw(ww), dw.delete(Kw)
          }
        }
      }
    }
    var nw = xw(8587),
      Vw = xw(8580);

    function Iw(ww) {
      let dw, xw = null,
        sw = null;
      const Kw = () => {
        var ww;
        null === (ww = sw) || void 0 === ww || ww(), sw = null
      };
      return {
        onCreate(sw) {
          dw = sw, xw = dw.getClientOption(ww, "dialogue")
        },
        onAfterRender() {
          if (!dw) return;
          const ow = dw.getClientOption(ww, "dialogue");
          if (ow === xw) return;
          if (xw = ow, Kw(), !ow || !1 === ow.animateIn) return;
          const {
            plan: vw,
            synth: Ow
          } = (0, Vw.e)(ow);
          Ow && (sw = (0, nw.h)(Ow, vw.blips))
        },
        onClose: Kw
      }
    }
    var Nw = xw(10497),
      Pw = xw(65590);
    const yw = [
        [-.3125, -.25],
        [.3125, -.25],
        [.3125, .25],
        [-.3125, .25]
      ],
      Ew = [0, 1 / 3, 1, 1 / 3, 1, 0, 0, 0],
      fw = [0, 1, 2, 0, 2, 3];

    function Jw(ww, dw, xw) {
      var sw;
      let [Kw, ow, vw] = dw;
      if (ww.hasPackModel("Furnace")) return null;
      const Ow = ((null !== (sw = ww.getMetaInfo(xw).rot) && void 0 !== sw ? sw : 1) - 1) * Math.PI / 2,
        Ww = Math.PI + Ow,
        Sw = Math.cos(Ww),
        Cw = Math.sin(Ww),
        Hw = [];
      for (const [Dw, Yw] of yw) Hw.push(Dw * Sw, Yw, -Dw * Cw);
      const bw = {
          positions: Hw,
          indices: fw,
          uvs: Ew
        },
        mw = [Kw + .5 + .51 * Math.sin(Ow), ow + .375, vw + .5 + .51 * Math.cos(Ow)];
      return ww.createGameMesh(bw, {
        kind: "furnaceFire"
      }, mw)
    }

    function pw(ww) {
      return Math.floor(ww / 200) % 3
    }

    function Tw(ww, dw, xw) {
      ww.setGameMesh(dw, {
        uvOffset: [0, xw / 3]
      })
    }
    const Uw = [.12, .025, .12],
      iw = Nw.e,
      aw = [{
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
          blendMode: ow.b.Standard,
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
          blendMode: ow.b.Add,
          soft: !1
        },
        perSecond: 6
      }];

    function Aw(ww, dw) {
      var xw;
      const sw = ww.getMetaInfo(dw);
      return "Furnace" === sw.rootName ? null !== (xw = sw.rot) && void 0 !== xw ? xw : 1 : null
    }
    class jw {
      constructor() {
        this.puffers = null, this.smokes = [], this.renderFrame = 0, this.shownFireFrame = -1, this.centre = [0, 0, 0]
      }
      start(ww, dw) {
        const xw = ww.getBlockId(dw[0], dw[1], dw[2]),
          sw = Aw(ww, xw);
        if (null === sw) return;
        const Kw = performance.now();
        let ow = this.smokes.find((ww => ww.pos[0] === dw[0] && ww.pos[1] === dw[1] && ww.pos[2] === dw[2] && ww.rot === sw));
        if (ow || (ow = {
            pos: [dw[0], dw[1], dw[2]],
            rot: sw,
            endMs: Kw,
            lastBurstMs: -1 / 0,
            pending: new Array(aw.length).fill(0),
            fire: Jw(ww, dw, xw)
          }, this.smokes.push(ow), null !== ow.fire && (Tw(ww, ow.fire, pw(Kw)), this.shownFireFrame = -1)), ow.endMs = Kw + iw, this.smokes.length > 4) {
          const dw = this.smokes.reduce(((ww, dw) => dw.endMs < ww.endMs ? dw : ww));
          hw(ww, dw), this.smokes.splice(this.smokes.indexOf(dw), 1)
        }
        Kw - ow.lastBurstMs >= 300 && (ow.lastBurstMs = Kw, aw.forEach(((ww, dw) => {
          ow.pending[dw] += ww.style.count
        })))
      }
      onAfterRender(ww, dw) {
        if (0 === this.smokes.length) return;
        this.renderFrame++;
        const xw = performance.now();
        this.smokes = this.smokes.filter((dw => {
          const [sw, Kw, ow] = dw.pos, vw = xw < dw.endMs && Aw(ww, ww.getBlockId(sw, Kw, ow)) === dw.rot;
          return vw || hw(ww, dw), vw
        }));
        const sw = pw(xw);
        if (sw !== this.shownFireFrame) {
          this.shownFireFrame = sw;
          for (const dw of this.smokes) null !== dw.fire && Tw(ww, dw.fire, sw)
        }
        if (!ww.particlesEnabled()) {
          for (const ww of this.smokes) ww.pending.fill(0);
          return
        }
        const Kw = Math.min(dw, 250) / 1e3;
        for (const ow of this.smokes) {
          const [dw, sw, vw] = ow.pos;
          if (0 !== ww.getBlockId(dw, sw + 1, vw)) {
            ow.pending.fill(0);
            continue
          }
          const Ow = (ow.endMs - xw) / iw,
            Ww = this.centre;
          Ww[0] = dw + .5, Ww[1] = sw + 1.275, Ww[2] = vw + .5, aw.forEach(((dw, xw) => {
            ow.pending[xw] += dw.perSecond * Ow * Kw;
            const sw = Math.floor(ow.pending[xw]);
            sw > 0 && this.emit(ww, xw, Ww, sw) && (ow.pending[xw] -= sw)
          }))
        }
      }
      dispose(ww) {
        for (const xw of this.smokes) hw(ww, xw);
        this.smokes = [];
        for (const xw of null !== (dw = this.puffers) && void 0 !== dw ? dw : []) {
          var dw;
          xw.dispose()
        }
        this.puffers = null
      }
      emit(ww, dw, xw, sw) {
        return this.puffers ??= aw.map((ww => {
          let {
            style: dw,
            perSecond: xw
          } = ww;
          const sw = (dw.count / .3 + xw) * dw.life[1];
          return new Pw.h(dw, Math.ceil(4 * sw), Uw)
        })), this.puffers[dw].emit(ww, xw, this.renderFrame, sw)
      }
    }

    function hw(ww, dw) {
      null !== dw.fire && (ww.disposeGameMesh(dw.fire), dw.fire = null)
    }

    function qw() {
      let ww;
      const dw = new jw;
      return {
        onCreate(dw) {
          ww = dw
        },
        onReceivedMessageFromServer(xw, sw) {
          xw === vw.I && dw.start(ww, sw)
        },
        onAfterRender(xw) {
          dw.onAfterRender(ww, xw)
        },
        onClose() {
          dw.dispose(ww)
        }
      }
    }
    var uw = xw(952),
      rw = xw(54745),
      lw = xw(39954),
      kw = xw(149),
      Qw = xw(3770),
      Rw = xw(3817);
    const zw = {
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
      ew = ["hat", "head"];
    class Gw {
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        this.random = ww, this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          moving: !1,
          clip: void 0
        }, this.RJ = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
      }
      step(ww) {
        var dw;
        const {
          feet: xw,
          heading: sw,
          tuning: Kw
        } = ww, ow = Math.min(Math.max(ww.dt, 0), .1), {
          pose: vw,
          RJ: Ow,
          target: Ww
        } = this;
        if (this.started && ow > 0) {
          const ww = Math.hypot(xw[0] - this.lastFeet[0], xw[1] - this.lastFeet[1], xw[2] - this.lastFeet[2]);
          this.speed += (ww / ow - this.speed) * Math.min(ow / .15, 1)
        }
        this.lastFeet[0] = xw[0], this.lastFeet[1] = xw[1], this.lastFeet[2] = xw[2];
        const Sw = this.speed > .3;
        this.stillS = Sw ? 0 : this.stillS + ow;
        const Cw = this.stillS >= .6 && !this.tricking(Kw) ? "perched" : "flying";
        "flying" === Cw && "perched" === vw.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += ow, this.stepTrick(Kw, "flying" === Cw && Sw && this.sinceTakeOffS >= .4, ow), vw.mode = Cw, vw.moving = Sw;
        const Hw = Math.sin(sw),
          bw = Math.cos(sw);
        "perched" === Cw ? (Xw(Ww, xw, Kw.perchOffset, Hw, bw), Ww[1] += ww.headTopY - xw[1]) : (Xw(Ww, xw, Kw.followOffset, Hw, bw), Ww[1] += function(ww, dw) {
          return ww.bobAmplitude * Math.sin(2 * Math.PI * ww.bobHz * dw)
        }(Kw, ww.timeS));
        const {
          pos: mw
        } = vw, Dw = Math.hypot(Ww[0] - mw[0], Ww[1] - mw[1], Ww[2] - mw[2]);
        if (!this.started || Dw > 8 || "perched" === Cw && (this.perchLocked || Dw < .05)) this.perchLocked = this.started && "perched" === Cw, mw[0] = Ww[0], mw[1] = Ww[1], mw[2] = Ww[2], Ow[0] = Ow[1] = Ow[2] = 0;
        else {
          const ww = Kw.followStiffness;
          for (let dw = 0; dw < 3; dw++) Ow[dw] += (ww * ww * (Ww[dw] - mw[dw]) - 2 * ww * Ow[dw]) * ow, mw[dw] += Ow[dw] * ow
        }
        const Yw = sw + Kw.yawOffset;
        var tw;
        return this.started ? vw.yaw += ((tw = Yw - vw.yaw) - 2 * Math.PI * Math.round(tw / (2 * Math.PI))) * Math.min(8 * ow, 1) : vw.yaw = Yw, this.started = !0, vw.seated = "perched" === Cw && this.perchLocked, vw.clip = null === (dw = Kw.clips) || void 0 === dw ? void 0 : dw[this.Fs(Cw, Kw)], vw
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
      }
      tricking(ww) {
        return void 0 !== ww.trick && this.trickS < ww.trick.lengthS
      }
      stepTrick(ww, dw, xw) {
        var sw;
        this.trickS += xw;
        const {
          trick: Kw
        } = ww;
        Kw && void 0 !== (null === (sw = ww.clips) || void 0 === sw ? void 0 : sw.trick) && dw && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(Kw)), this.untilTrickS -= xw, this.untilTrickS <= 0 && !this.tricking(ww) && (this.trickS = 0, this.untilTrickS = this.trickGap(Kw)))
      }
      trickGap(ww) {
        let {
          minGapS: dw,
          maxGapS: xw
        } = ww;
        return dw + (xw - dw) * this.random()
      }
      Fs(ww, dw) {
        return "perched" === ww ? this.perchLocked ? "perch" : "land" : this.tricking(dw) ? "trick" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function Fw(ww, dw) {
      let xw = Rw.e;
      for (const sw of ew) {
        const Kw = ww[sw];
        if (void 0 === Kw) continue;
        const ow = (0, kw.e)(zw[sw], Kw);
        void 0 !== ow && ow > xw && !Zw((0, kw.e)(Qw.d[sw], Kw), dw) && (xw = ow)
      }
      return (xw - Rw.e) / 64
    }

    function Zw(ww, dw) {
      var xw;
      const sw = null !== (xw = null === ww || void 0 === ww ? void 0 : ww.attachments) && void 0 !== xw ? xw : [];
      return sw.length > 0 && sw.every((ww => {
        var xw, sw;
        return null !== (xw = null === (sw = ww.hideOnArmourPartsEquip) || void 0 === sw ? void 0 : sw.some(dw)) && void 0 !== xw && xw
      }))
    }

    function Xw(ww, dw, xw, sw, Kw) {
      const [ow, vw, Ow] = xw;
      ww[0] = dw[0] + ow * Kw + Ow * sw, ww[1] = dw[1] + vw, ww[2] = dw[2] - ow * sw + Ow * Kw
    }
    var Bw = xw(55106);
    class Lw {
      constructor(ww, dw, xw) {
        this.api = ww, this.wearer = dw, this.name = xw, this.model = null, this.madeFrom = null, this.perchedWith = null, this.motion = new Gw, this.trail = void 0, this.trailAllowed = !1, this.shown = !1, this.raised = 0, this.rise = 0, this.trail = new dd(ww, {
          local: !1
        })
      }
      update(ww) {
        var dw;
        const xw = (0, lw.i)(this.name);
        if (!xw) return void this.dispose();
        if (!this.madeFrom || this.madeFrom.model === xw.model && this.madeFrom.scale === xw.scale || this.freeModel(), !this.model && (this.model = this.api.createCosmeticModel(xw.model, xw.scale), this.madeFrom = xw, !this.model)) return this.trail.stop(), void this.raiseNametag(0);
        if (this.model.setOpacity(ww.opacity), !ww.petShown) return this.trail.update(this.trailOf(xw, ww.opacity), null, 0), this.setShown(!1), this.raiseNametag(0), void this.motion.reset();
        const sw = this.motion.step({
          dt: ww.dt,
          feet: ww.feet,
          heading: ww.heading,
          headTopY: ww.headTopY + this.rise,
          tuning: xw,
          timeS: ww.timeS
        });
        this.model.setPose(sw.pos, sw.yaw + Math.PI), this.model.setClip(null !== (dw = sw.clip) && void 0 !== dw ? dw : null);
        const Kw = sw.seated && ww.onDrawnHead ? xw : null;
        Kw !== this.perchedWith && (this.perchedWith = Kw, this.setPerch()), this.setShown(!0), this.raiseNametag(xw.nametagRaise + this.rise), this.trail.update(this.trailOf(xw, ww.opacity), "flying" === sw.mode && sw.moving ? sw.pos : null, sw.yaw)
      }
      allowTrail(ww) {
        this.trailAllowed = ww
      }
      wearOver(ww) {
        ww !== this.rise && (this.rise = ww, this.setPerch())
      }
      refreshNametag() {
        0 !== this.raised && this.api.setNametagOffset(this.wearer, this.raised)
      }
      dispose() {
        this.freeModel(), this.trail.stop(), this.raiseNametag(0)
      }
      trailOf(ww, dw) {
        return this.trailAllowed && ww.trail ? wd(ww.trail, dw) : null
      }
      raiseNametag(ww) {
        ww !== this.raised && (this.raised = ww, this.api.setNametagOffset(this.wearer, ww))
      }
      freeModel() {
        var ww;
        null === (ww = this.model) || void 0 === ww || ww.dispose(), this.model = null, this.madeFrom = null, this.perchedWith = null, this.shown = !1, this.motion.reset()
      }
      setPerch() {
        var ww;
        const dw = this.perchedWith;
        var xw;
        if (!dw) return void(null === (xw = this.model) || void 0 === xw || xw.setPerch(null));
        const [sw, Kw, ow] = dw.perchOffset;
        null === (ww = this.model) || void 0 === ww || ww.setPerch({
          Rs: this.wearer,
          offset: [sw, Kw + this.rise, ow],
          yaw: dw.yawOffset
        })
      }
      setShown(ww) {
        this.model && ww !== this.shown && (this.shown = ww, this.model.setVisible(ww))
      }
    }
    const gw = new WeakMap;

    function wd(ww, dw) {
      if (dw >= 1) return ww;
      let xw = gw.get(ww);
      xw || (xw = new Map, gw.set(ww, xw));
      let sw = xw.get(dw);
      return sw || (sw = {
        particles: (0, Bw.c)(ww.particles, dw),
        offset: ww.offset
      }, xw.set(dw, sw)), sw
    }
    class dd {
      constructor(ww, dw) {
        this.api = ww, this.opts = dw, this.particles = null, this.madeFrom = null, this.half = [0, 0, 0], this.emitting = !1, this.centre = [0, 0, 0]
      }
      update(ww, dw, xw) {
        let sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== dw;
        if (ww !== this.madeFrom && this.stop(), !ww) return;
        const Kw = sw && null !== dw;
        if (dw) {
          const {
            centre: sw
          } = this;
          if (Xw(sw, dw, ww.offset, Math.sin(xw), Math.cos(xw)), this.particles) this.particles.moveTo(sw, this.half);
          else if (Kw) {
            const dw = (0, Bw.b)(ww);
            this.half = dw.half, this.particles = this.api.createParticles({
              ...dw.opts,
              isLocal: this.opts.local
            }, {
              pos: sw,
              half: dw.half
            }), this.madeFrom = ww, this.emitting = !0
          }
        }
        this.particles && Kw !== this.emitting && (this.emitting = Kw, this.particles.setEmitRate(Kw ? ww.particles.emitRate : 0))
      }
      stop() {
        var ww;
        null === (ww = this.particles) || void 0 === ww || ww.stop(), this.particles = null, this.madeFrom = null
      }
    }
    class xd {
      constructor(ww, dw) {
        this.name = dw, this.particles = void 0, this.particles = new dd(ww, {
          local: !0
        })
      }
      update(ww) {
        const dw = (0, lw.h)(this.name),
          xw = null !== dw && ww.auraShown;
        this.particles.update(dw && wd(dw, ww.opacity), ww.placed ? ww.feet : null, ww.heading, xw)
      }
      stop() {
        this.particles.stop()
      }
    }
    const sd = .25,
      Kd = 48,
      od = 4,
      vd = 24,
      Od = 12,
      Wd = 12,
      Sd = .6,
      Cd = 1 / uw.f.playerEyeToHeightRatio;

    function Hd(ww, dw, xw) {
      const sw = ww.filter((ww => ww[dw] <= Kd));
      return sw.sort(((ww, xw) => ww[dw] - xw[dw])), new Set(sw.slice(0, xw).map((ww => ww.id)))
    }

    function bd() {
      let ww;
      const dw = new Map;
      let xw = 0,
        sw = 0;
      const Kw = [0, 0, 0],
        ow = (0, rw.h)();
      let vw = !1,
        Ow = 0;
      const Ww = {
        feet: Kw,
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

      function Sw(ww) {
        var dw, xw;
        null === (dw = ww.pet) || void 0 === dw || dw.dispose(), null === (xw = ww.aura) || void 0 === xw || xw.stop()
      }

      function Cw(dw, xw) {
        var sw, ow;
        const {
          id: vw
        } = dw, Sw = ww.readDrawnPosition(vw, Kw) ? ww.getDrawnHeading(vw) : null, Cw = null === Sw ? null : ww.getDrawnEyeHeight(vw);
        Ww.placed = null !== Sw && null !== Cw, Ww.petShown = !1, Ww.auraShown = !1;
        let Hw = !1;
        if (null !== Sw && null !== Cw) {
          const sw = xw.cameraPosition;
          Ww.heading = Sw, Ww.headTopY = Kw[1] + Cw * Cd;
          const ow = ww.isAlive(vw);
          if (Hw = ow && ww.isLocalPlayer(vw) && Math.hypot(sw[0] - Kw[0], sw[1] - Kw[1] - Cw, sw[2] - Kw[2]) < Sd, Ww.onDrawnHead = !Hw, Hw) Ww.heading = xw.cameraHeading, Ww.petShown = null !== dw.pet && ww.showOwnInFirstPerson(dw.pet.name), Ww.auraShown = null !== dw.aura && ww.showOwnInFirstPerson(dw.aura.name);
          else {
            const xw = ow && ww.isEntityDrawn(vw);
            Ww.petShown = xw, Ww.auraShown = xw, xw && (dw.opacity = ww.getServerOpacity(vw))
          }
        }
        Ww.opacity = Hw ? 1 : dw.opacity, null === (sw = dw.pet) || void 0 === sw || sw.update(Ww), null === (ow = dw.aura) || void 0 === ow || ow.update(Ww), Ow += (dw.pet && Ww.petShown ? 1 : 0) + (dw.aura && Ww.auraShown ? 1 : 0)
      }
      return {
        onCreate(dw) {
          ww = dw
        },
        onAfterRender(Hw, bw) {
          const mw = Hw / 1e3;
          sw += mw, xw -= mw, xw <= 0 && (xw = sd, function(xw) {
            const sw = [];
            (0, rw.e)(ow);
            for (const vw of ww.getPlayerIds()) {
              const Ow = ww.getPlayerCosmetics(vw);
              if (!Ow || !ww.readDrawnPosition(vw, Kw)) continue;
              const Ww = (0, lw.d)(Ow, "pet"),
                Sw = (0, lw.d)(Ow, "aura"),
                Cw = Math.hypot(Kw[0] - xw[0], Kw[1] - xw[1], Kw[2] - xw[2]);
              if (Cw <= Kd && ww.isAlive(vw) && (ww.isLocalPlayer(vw) || ww.isEntityDrawn(vw)) && (0, rw.l)(ow, Ow, null !== Sw, null !== Ww), null === Ww && null === Sw) continue;
              const Hw = dw.get(vw);
              sw.push({
                id: vw,
                pet: Ww,
                aura: Sw,
                rise: null === Ww ? 0 : Fw(Ow, (dw => ww.isArmourPartWorn(vw, dw))),
                petDist: null === Ww ? 1 / 0 : Cw - (null !== Hw && void 0 !== Hw && Hw.pet ? od : 0),
                auraDist: null === Sw ? 1 / 0 : Cw - (null !== Hw && void 0 !== Hw && Hw.aura ? od : 0)
              })
            }
            const Ow = Hd(sw, "petDist", vd),
              Ww = ww.particlesEnabled(),
              Cw = Ww ? Hd(sw, "auraDist", Od) : new Set,
              Hw = Ww ? Hd(sw.filter((ww => {
                var dw;
                return null !== ww.pet && Ow.has(ww.id) && void 0 !== (null === (dw = (0, lw.i)(ww.pet)) || void 0 === dw ? void 0 : dw.trail)
              })), "petDist", Wd) : new Set,
              bw = new Set;
            for (const {
                id: Kw,
                pet: ow,
                aura: vw,
                rise: Sw
              }
              of sw) {
              var mw, Dw, Yw, tw, Mw;
              const xw = null !== (mw = dw.get(Kw)) && void 0 !== mw ? mw : {
                  id: Kw,
                  pet: null,
                  aura: null,
                  opacity: 1
                },
                sw = Ow.has(Kw) ? ow : null,
                Ww = Cw.has(Kw) ? vw : null;
              var nw, Vw, Iw;
              (null === (Dw = xw.pet) || void 0 === Dw ? void 0 : Dw.name) !== sw ? (null === (nw = xw.pet) || void 0 === nw || nw.dispose(), xw.pet = null === sw ? null : new Lw(ww, Kw, sw)) : null === (Vw = xw.pet) || void 0 === Vw || Vw.refreshNametag(), null === (Yw = xw.pet) || void 0 === Yw || Yw.wearOver(Sw), null === (tw = xw.pet) || void 0 === tw || tw.allowTrail(Hw.has(Kw)), (null === (Mw = xw.aura) || void 0 === Mw ? void 0 : Mw.name) !== Ww && (null === (Iw = xw.aura) || void 0 === Iw || Iw.stop(), xw.aura = null === Ww ? null : new xd(ww, Ww)), (xw.pet || xw.aura) && (dw.set(Kw, xw), bw.add(Kw))
            }
            for (const [ww, Kw] of dw) bw.has(ww) || (Sw(Kw), dw.delete(ww));
            vw = !0
          }(bw.cameraPosition)), Ww.dt = mw, Ww.timeS = sw, Ow = 0;
          for (const ww of dw.values()) Cw(ww, bw);
          vw && (vw = !1, (0, rw.i)(ow, Ow))
        },
        onClose() {
          for (const ww of dw.values()) Sw(ww);
          dw.clear()
        }
      }
    }
    var md = xw(13490),
      Dd = xw(10389),
      Yd = xw(65592),
      td = xw(10479),
      cd = xw(1829),
      Md = xw(2807),
      nd = xw(14),
      Vd = xw(2849),
      Id = xw(1963),
      Nd = xw(42883),
      Pd = xw(2805),
      yd = xw(1793),
      Ed = xw(17),
      fd = xw(30);
    const Jd = 10,
      pd = "glassJoinCount",
      Td = "glassCrouchTipSeen",
      Ud = 5e3,
      Ad = 2e3,
      jd = 3,
      hd = 3e5;
    let qd = !1,
      ud = null,
      rd = !1,
      ld = 0;

    function kd() {
      return qd || !0 !== fd.k.getItem(Td) || (qd = !0), qd
    }

    function Qd() {
      qd = !0, fd.k.setItem(Td, !0)
    }

    function Rd(ww) {
      kd() || ("separate" !== ww ? (ud ??= Number(fd.k.getItem(pd)) || 0, ud < Jd && (ud++, fd.k.setItem(pd, ud)), ud < Jd || rd || !1 === Vd.c.values.canCrouch || zd() || (rd = !0, (0, yd.s)(cd.z, {
        maxAgeMs: hd
      }).then((ww => {
        !0 !== ww || kd() || zd() ? rd = !1 : function() {
          if (function() {
              if (nd.c.get("isTouchScreen")) return Ed.m.Mb("showBottomMessage", {
                message: [{
                  translationKey: "glassTip:crouchTouch"
                }],
                timeoutLength: Ud,
                type: "Warning",
                raised: !0
              }), (0, Nd.c)(Ud), !0;
              const ww = function() {
                var ww;
                if ((0, Id.i)()) return "";
                const dw = null === (ww = Pd.v.crouch) || void 0 === ww ? void 0 : ww.find((ww => !(0, Md.g)(ww) && "ControlLeft" !== ww && "ControlRight" !== ww));
                return (0, Pd.l)(null !== dw && void 0 !== dw ? dw : (0, Pd.o)("crouch"))
              }();
              return Ed.m.Mb("showBottomMessage", {
                message: [ww ? {
                  translationKey: "glassTip:crouchKey",
                  params: {
                    key: ww
                  }
                } : {
                  translationKey: "glassTip:crouch"
                }],
                timeoutLength: Ud,
                type: "Warning"
              }), !1
            }()) {
            const ww = (0, Ed.q)("showBottomMessage", (() => {
                clearTimeout(dw), ww(), (0, Nd.c)(0)
              })),
              dw = setTimeout(ww, Ud)
          }
          const ww = (0, Ed.q)("showBottomMessage", (() => {
              clearTimeout(dw), ww(), ld++, ld >= jd && Qd(), rd = !1
            })),
            dw = setTimeout((() => {
              ww(), zd() || Qd(), rd = !1
            }), Ad)
        }()
      })))) : Qd())
    }

    function zd() {
      return nd.c.get("isUiHiddenByCamera") || nd.c.get("isUiHiddenByPostMatch")
    }

    function ed(ww) {
      let dw;
      return {
        onCreate(ww) {
          dw = ww
        },
        onPlayerChangeBlock(xw, sw, Kw, ow, vw, Ow) {
          if (xw !== ww || !(Ow in Dd.m)) return;
          const Ww = (0, Dd.o)(Ow);
          if (void 0 === (0, Yd.y)(Ww) || 0 !== (0, Yd.k)(Ww)) return;
          const Sw = (0, Yd.g)(Ww),
            Cw = (0, Yd.h)(Ww);
          if (0 === (Sw & Cw)) return void Rd("separate");
          td.h.some(((ww, xw) => {
            let [vw, Ow, Hw] = ww;
            const bw = dw.getBlockId(sw + vw, Kw + Ow, ow + Hw);
            return 0 !== (Sw & Cw & 1 << xw) && (0, Yd.C)(Ww, bw) && 0 !== ((0, Yd.g)(bw) & 1 << (0, td.r)(xw))
          })) && Rd("joined")
        }
      }
    }
    const Gd = "skyblockLoot",
      Fd = "autoPickupClick";
    var Zd = xw(2424);

    function Xd(ww, dw) {
      return [{
        timeFraction: 0,
        minColor: [255 * ww[0], 255 * ww[1], 255 * ww[2], 1],
        maxColor: [255 * dw[0], 255 * dw[1], 255 * dw[2], 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }]
    }
    const Bd = [0, 0, 0],
      Ld = {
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
        dir1: Bd,
        dir2: Bd,
        blendMode: ow.b.OneOne
      },
      gd = {
        ...Ld,
        colorGradients: Xd([1, .88, .38], [1, .65, .15])
      },
      wx = {
        ...Ld,
        colorGradients: Xd([.55, .95, 1], [.9, 1, 1])
      },
      dx = [.5, .5, .5],
      xx = {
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
        colorGradients: Xd([1, .12, .12], [1, .35, .2]),
        blendMode: ow.b.OneOne
      };
    class sx {
      constructor() {
        this.drops = new Map
      }
      qb(ww, dw) {
        if ("overflowFlash" === dw.kind) {
          const [xw, sw, Kw] = dw.position, ow = ww.createParticles(xx, {
            pos: [xw, sw, Kw],
            half: dx
          });
          return ow.emit(18), void ow.stop()
        }
        this.drops.has(dw.itemId) || this.drops.set(dw.itemId, {
          owner: dw.owner,
          cosmetic: dw.cosmetic,
          pickupDelayCleared: !1,
          seen: !1,
          markedAt: performance.now(),
          lastMovingAt: 0,
          lastPosition: [0, 0, 0],
          particles: null
        })
      }
      rb(ww) {
        if (0 === this.drops.size) return;
        const dw = performance.now(),
          xw = ww.getCameraPosition();
        let sw = 0;
        for (const ow of this.drops.values()) null !== ow.particles && sw++;
        for (const [ow, vw] of this.drops) {
          const Ow = ww.getPositionView(ow);
          if (null === Ow) {
            var Kw;
            if (vw.seen || dw - vw.markedAt > 5e3) null !== vw.particles && sw--, null === (Kw = vw.particles) || void 0 === Kw || Kw.stop(), this.drops.delete(ow);
            continue
          }
          vw.cosmetic || !ww.isLocalPlayer(vw.owner) || vw.pickupDelayCleared || (ww.clearPickupDelay(ow), vw.pickupDelayCleared = !0);
          const Ww = vw.lastPosition,
            Sw = vw.seen && (Ow[0] - Ww[0]) ** 2 + (Ow[1] - Ww[1]) ** 2 + (Ow[2] - Ww[2]) ** 2 > 4e-4,
            Cw = (Ow[0] - xw[0]) ** 2 + (Ow[1] - xw[1]) ** 2 + (Ow[2] - xw[2]) ** 2 < 2025;
          vw.seen = !0, Ww[0] = Ow[0], Ww[1] = Ow[1], Ww[2] = Ow[2], Sw && (vw.lastMovingAt = dw), null !== vw.particles && (!Cw || dw - vw.lastMovingAt > 500) && (vw.particles.stop(), vw.particles = null, sw--), Sw && Cw && null === vw.particles && sw < 32 && (vw.particles = ww.createParticles(vw.cosmetic ? wx : gd, {
            pos: Ow
          }), sw++), null !== vw.particles && (vw.particles.moveTo(Ow), vw.particles.setEmitRate(Sw ? 12 : 0)), !Sw && null === vw.particles && dw - Math.max(vw.lastMovingAt, vw.markedAt) > 2e3 && this.drops.delete(ow)
        }
      }
      dispose() {
        for (const dw of this.drops.values()) {
          var ww;
          null === (ww = dw.particles) || void 0 === ww || ww.stop()
        }
        this.drops.clear()
      }
    }
    const Kx = new Set;

    function ox() {
      let ww;
      const dw = new sx;
      return {
        onCreate(dw) {
          ww = dw
        },
        onReceivedMessageFromServer(xw, sw) {
          if (xw === Gd) dw.qb(ww, sw);
          else if (xw === Fd) {
            const ww = sw,
              dw = `${ww.id}|${ww.value}`;
            Kx.has(dw) || (Kx.add(dw), (0, Zd.h)({
              id: ww.id,
              value: ww.value
            }))
          }
        },
        rb() {
          dw.rb(ww)
        },
        onClose() {
          dw.dispose()
        }
      }
    }
    var vx = xw(65595),
      Ox = xw(43079);
    const Wx = "worldBuilderSelection";
    var Sx = xw(65608),
      Cx = xw(65617);
    const Hx = .06,
      bx = .02,
      mx = {
        rgb: [1, 1, 1],
        alpha: .8,
        onTop: !0
      },
      Dx = {
        rgb: [1, 1, 1],
        alpha: .06
      },
      Yx = (Sx.l + bx) / Sx.l,
      tx = (0, Sx.d)().map((ww => {
        let [dw, xw, sw, Kw, ow, vw] = ww;
        return [dw * Yx, xw * Yx, sw * Yx, Kw * Yx, ow * Yx, vw * Yx]
      })),
      cx = [{
        rgb: [1, .45, .35],
        alpha: Sx.m
      }, {
        rgb: [.35, .65, 1],
        alpha: Sx.m
      }];

    function Mx() {
      let ww, dw = [];
      const xw = [null, null];

      function Kw(dw, sw) {
        const Kw = xw[dw];
        null !== Kw ? ww.setGameMesh(Kw, sw ? {
          anchor: sw,
          visible: !0
        } : {
          visible: !1
        }) : sw && (xw[dw] = (0, Cx.q)(ww, tx, cx[dw], sw))
      }
      return {
        onCreate(dw) {
          ww = dw
        },
        onReceivedMessageFromServer(xw, ow) {
          xw === Wx && function(xw) {
            let [ow, vw] = xw;
            for (const sw of dw) ww.disposeGameMesh(sw);
            if (dw = [], ow && vw) {
              const {
                low: xw,
                high: Kw
              } = (0, sw.Lb)(ow, vw), Ow = [Kw[0] + 1, Kw[1] + 1, Kw[2] + 1], Ww = [(xw[0] + Ow[0]) / 2, (xw[1] + Ow[1]) / 2, (xw[2] + Ow[2]) / 2], Sw = [Ow[0] - xw[0] + 2 * bx, Ow[1] - xw[1] + 2 * bx, Ow[2] - xw[2] + 2 * bx];
              dw = [(0, Cx.n)(ww, [
                [Ww, Sw]
              ], Dx), (0, Cx.n)(ww, (0, Cx.s)(xw, Ow, Hx), mx)]
            }
            Kw(0, ow), Kw(1, (0, Ox.h)(ow, vw) ? null : vw)
          }(ow)
        }
      }
    }

    function nx(ww, dw, xw, sw) {
      return {
        cosmeticCompanions: bd(),
        dialogue: Iw(sw.localPlayerId),
        fishing: Mw(sw.localPlayerId),
        furnaceSmoke: qw(),
        glassCrouchTip: ed(sw.localPlayerId),
        ironChest: Kw(),
        lavaParticles: (0, vx.d)(sw.localPlayerId),
        localBlockBroken: (0, md.c)(),
        magnetLoot: ox(),
        worldBuilderSelection: Mx()
      }
    }

    function Vx(ww, dw) {
      for (const Kw of [ww, ...null !== dw && void 0 !== dw ? dw : []]) try {
        var xw;
        null === Kw || void 0 === Kw || null === (xw = Kw.onClose) || void 0 === xw || xw.call(Kw)
      } catch (sw) {
        console.error("Error in client onClose callback", sw)
      }
    }
  },
  65617: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Ww,
      e: () => vw,
      i: () => Ow,
      l: () => Sw,
      n: () => Hw,
      q: () => bw,
      s: () => Cw
    });
    const sw = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      Kw = [0, 1, 2, 0, 2, 3],
      ow = [4, 5];

    function vw(ww, dw, xw, sw, Kw) {
      for (let vw = 0; vw < 6; vw++) ow.includes(vw) === Kw && mw(ww, dw, xw, sw, vw)
    }

    function Ow(ww, dw, xw, sw) {
      for (let Kw = 0; Kw < 6; Kw++) mw(ww, dw, xw, sw, Kw)
    }

    function Ww(ww, dw, xw, sw, Kw) {
      for (let ow = 0; ow < 3; ow++) {
        const [vw, Ww] = [(ow + 1) % 3, (ow + 2) % 3];
        for (const Sw of [-1, 1])
          for (const Cw of [-1, 1]) {
            const Hw = [xw[0], xw[1], xw[2]];
            Hw[vw] += Sw * sw[vw] / 2, Hw[Ww] += Cw * sw[Ww] / 2;
            const bw = [Kw, Kw, Kw];
            bw[ow] = sw[ow] + Kw, Ow(ww, dw, Hw, bw)
          }
      }
    }

    function Sw(ww, dw, xw, ow, vw) {
      for (let Ow = 0; Ow < 6; Ow++)
        for (const Ww of [0, 1]) {
          const [Sw, Cw, Hw] = [Ww + 2, Ww + 1, (Ww + 3) % 4], bw = ww.length / 3;
          for (const [dw, Kw] of [
              [Ww, Cw],
              [Sw, Cw],
              [Sw, Hw],
              [Ww, Hw]
            ])
            for (let Ww = 0; Ww < 3; Ww++) {
              const Sw = sw[3 * (4 * Ow + dw) + Ww],
                Cw = sw[3 * (4 * Ow + Kw) + Ww];
              ww.push((Sw + (Cw - Sw) * vw) * ow / 2 + xw[Ww])
            }
          for (const ww of Kw) dw.push(bw + ww)
        }
    }

    function Cw(ww, dw, xw) {
      const sw = [dw[0] - ww[0], dw[1] - ww[1], dw[2] - ww[2]],
        Kw = [(ww[0] + dw[0]) / 2, (ww[1] + dw[1]) / 2, (ww[2] + dw[2]) / 2],
        ow = [];
      for (let vw = 0; vw < 3; vw++) {
        const Ow = (vw + 1) % 3,
          Ww = (vw + 2) % 3;
        for (const Sw of [ww[Ow], dw[Ow]])
          for (const Cw of [ww[Ww], dw[Ww]]) {
            const ww = [0, 0, 0],
              dw = [xw, xw, xw];
            ww[vw] = Kw[vw], dw[vw] = sw[vw] + xw, ww[Ow] = Sw, ww[Ww] = Cw, ow.push([ww, dw])
          }
      }
      return ow
    }

    function Hw(ww, dw, xw) {
      const sw = dw[0][0],
        Kw = [],
        ow = [];
      for (const [vw, Ww] of dw) Ow(Kw, ow, [vw[0] - sw[0], vw[1] - sw[1], vw[2] - sw[2]], Ww);
      return ww.createGameMesh({
        positions: Kw,
        indices: ow
      }, xw, sw)
    }

    function bw(ww, dw, xw, sw) {
      const Kw = [],
        ow = [];
      for (const [vw, Ww, Sw, Cw, Hw, bw] of dw) Ow(Kw, ow, [Cw + .5, Hw + .5, bw + .5], [vw, Ww, Sw]);
      return ww.createGameMesh({
        positions: Kw,
        indices: ow
      }, xw, sw)
    }

    function mw(ww, dw, xw, ow, vw) {
      let [Ow, Ww, Sw] = xw, [Cw, Hw, bw] = ow;
      const mw = ww.length / 3;
      for (let Kw = 4 * vw; Kw < 4 * vw + 4; Kw++) ww.push(sw[3 * Kw] * Cw / 2 + Ow, sw[3 * Kw + 1] * Hw / 2 + Ww, sw[3 * Kw + 2] * bw / 2 + Sw);
      for (const sw of Kw) dw.push(mw + sw)
    }
  },
  13490: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => ow,
      f: () => Kw
    });
    var sw = xw(17);
    const Kw = "localBlockBroken";

    function ow() {
      return {
        onPlayerChangeBlock(ww, dw, xw, ow, vw, Ow) {
          "Air" === Ow && sw.m.Mb(Kw)
        }
      }
    }
  },
  43079: (ww, dw, xw) => {
    function sw(ww, dw) {
      return null === ww || null === dw ? ww === dw : ww[0] === dw[0] && ww[1] === dw[1] && ww[2] === dw[2]
    }

    function Kw(ww) {
      return [ww[0] + .5, ww[1] + .5, ww[2] + .5]
    }
    xw.d(dw, {
      e: () => Kw,
      h: () => sw
    })
  },
  65592: (ww, dw, xw) => {
    xw.d(dw, {
      B: () => Vw,
      C: () => Iw,
      c: () => mw,
      g: () => Hw,
      h: () => bw,
      k: () => Dw,
      n: () => tw,
      r: () => Yw,
      u: () => Mw,
      w: () => nw,
      y: () => Cw
    });
    var sw = xw(10389),
      Kw = xw(10479),
      ow = xw(10482),
      vw = xw(10488);
    let Ow;

    function Ww(ww, dw, xw) {
      return 64 * (ww - 1 + Number(ww === ow.n && void 0 !== xw && (0, ow.W)(dw, xw))) + dw
    }

    function Sw() {
      if (Ow) return Ow;
      let ww = 0;
      for (const Kw of Object.keys(sw.m)) ww = Math.max(ww, sw.m[Kw].id);
      const dw = {
          rootOf: new Uint16Array(ww + 1),
          maskOf: new Int8Array(ww + 1).fill(-1),
          variants: new Map,
          joinableOf: new Uint8Array(ww + 1),
          fixedOf: new Uint8Array(ww + 1),
          paneAxisOf: new Uint8Array(ww + 1),
          paneRootOf: new Uint16Array(ww + 1),
          paneArmsOf: new Uint8Array(ww + 1),
          paneSheetOf: new Uint8Array(ww + 1),
          paneVariants: new Map,
          lookOf: new Uint16Array(ww + 1)
        },
        xw = (ww, xw, Kw, vw, Ow, Sw, Cw) => {
          const Hw = (0, sw.o)(Ow);
          dw.paneAxisOf[Hw] = Kw, dw.paneRootOf[Hw] = ww, Kw === ow.n && (dw.paneArmsOf[Hw] = vw & ow.e), dw.paneSheetOf[Hw] = null !== Cw && void 0 !== Cw ? Cw : 0, dw.lookOf[Hw] = xw, Sw && (dw.rootOf[Hw] = ww, dw.maskOf[Hw] = vw, dw.joinableOf[Hw] = Kw === ow.n ? 0 : (0, ow.E)(Kw));
          let bw = dw.paneVariants.get(ww);
          bw || (bw = [], dw.paneVariants.set(ww, bw)), bw[Ww(Kw, vw, Cw)] = Hw
        },
        Sw = (ww, dw, sw, Kw, vw) => {
          const Ow = (0, ow.H)(sw);
          for (const Ww of (0, ow.X)(sw) ? [Ow, (0, ow.db)(Ow)] : [(0, ow.C)(sw)]) xw(ww, dw, ow.n, sw, (0, ow.T)(Kw, ow.n, sw, Ww), vw, Ww)
        };
      for (const vw of Object.keys(sw.m)) {
        const ww = sw.m[vw];
        if (Number.isNaN(Number(vw)) && "" === ww.meta.metaStr)
          if ((0, Kw.y)(vw, sw.m)) {
            const Ow = [];
            for (let xw = 0; xw <= Kw.c; xw++) {
              const ow = (0, sw.o)((0, Kw.v)(vw, xw));
              Ow.push(ow), dw.rootOf[ow] = ww.id, dw.maskOf[ow] = xw, dw.joinableOf[ow] = Kw.c, ow !== ww.id && 0 !== xw && (dw.lookOf[ow] = ww.id)
            }
            dw.variants.set(ww.id, Ow);
            const Ww = (0, sw.o)((0, ow.L)(vw), !0);
            if (null !== Ww) {
              for (const dw of [ow.j, ow.g])
                for (const sw of (0, ow.J)(dw)) xw(Ww, ww.id, dw, sw, (0, ow.T)((0, ow.L)(vw), dw, sw), !0, dw);
              for (const dw of ow.l)
                for (const xw of ow.q) Sw(Ww, ww.id, dw | xw, (0, ow.L)(vw), !0)
            }
          } else if ((0, ow.$)(vw)) {
          const dw = (0, ow.L)(vw),
            Kw = (0, sw.o)(dw, !0);
          if (null !== Kw) {
            for (const sw of [ow.j, ow.g]) xw(Kw, ww.id, sw, 0, (0, ow.hb)(dw, sw), !1, sw);
            for (const xw of ow.l) Sw(Kw, ww.id, xw, dw, !1)
          }
        }
      }
      for (const ow of Object.keys(sw.m)) {
        var Cw;
        const ww = sw.m[ow];
        if (!Number.isNaN(Number(ow)) || !0 !== ww.connectedTexture || !((0, vw.v)(ow) in sw.m)) continue;
        const xw = (0, vw.r)(null !== (Cw = ww.texturePerSide) && void 0 !== Cw ? Cw : []),
          Ow = [];
        for (let Ww = 0; Ww < 16; Ww++) {
          const Sw = (0, vw.s)(xw, Ww),
            Cw = (0, sw.o)((0, vw.w)(ow, Sw, xw));
          Ow[Sw] = Cw, dw.rootOf[Cw] = ww.id, dw.maskOf[Cw] = Sw, dw.joinableOf[Cw] = Kw.c & ~xw, dw.fixedOf[Cw] = xw
        }
        dw.variants.set(ww.id, Ow)
      }
      return Ow = dw, dw
    }

    function Cw(ww) {
      return Sw().rootOf[ww] || void 0
    }

    function Hw(ww) {
      var dw;
      return null !== (dw = Sw().maskOf[ww]) && void 0 !== dw ? dw : -1
    }

    function bw(ww) {
      var dw;
      return null !== (dw = Sw().joinableOf[ww]) && void 0 !== dw ? dw : 0
    }

    function mw(ww) {
      var dw;
      return null !== (dw = Sw().fixedOf[ww]) && void 0 !== dw ? dw : 0
    }

    function Dw(ww) {
      var dw;
      return null !== (dw = Sw().paneAxisOf[ww]) && void 0 !== dw ? dw : 0
    }

    function Yw(ww) {
      return Sw().paneRootOf[ww] || void 0
    }

    function tw(ww) {
      var dw;
      return null !== (dw = Sw().paneArmsOf[ww]) && void 0 !== dw ? dw : 0
    }

    function Mw(ww) {
      return Sw().paneSheetOf[ww] || void 0
    }

    function nw(ww, dw, xw, sw) {
      var Kw;
      if (dw === ow.n && (0, ow.X)(xw) && void 0 === sw) throw new Error(`The L of ${ww} with joins ${xw} needs its sheet`);
      const vw = 0 === (xw & ~(dw === ow.n ? 63 : (0, ow.E)(dw))) ? null === (Kw = Sw().paneVariants.get(ww)) || void 0 === Kw ? void 0 : Kw[Ww(dw, xw, sw)] : void 0;
      if (void 0 === vw) throw new Error(`No glass pane variant of ${ww} across ${dw} with joins ${xw}`);
      return vw
    }

    function Vw(ww, dw) {
      const xw = Cw(ww),
        sw = Dw(ww);
      if (void 0 === xw) throw new Error(`${ww} is no connected glass`);
      return 0 === sw ? function(ww, dw) {
        var xw;
        const sw = null === (xw = Sw().variants.get(ww)) || void 0 === xw ? void 0 : xw[dw];
        if (void 0 === sw) throw new Error(`No connected glass variant of ${ww} with joins ${dw}`);
        return sw
      }(xw, dw) : nw(xw, sw, dw, Mw(ww))
    }

    function Iw(ww, dw) {
      const xw = Cw(ww),
        sw = Dw(ww);
      return void 0 !== xw && sw !== ow.n && Cw(dw) === xw && Dw(dw) === sw
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);