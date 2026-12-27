export const id = 36;
export const ids = [36];
export const modules = {
  42895: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => yZ,
      g: () => rZ
    });
    var aZ = QZ(74),
      sZ = QZ(23),
      GZ = QZ(1900);
    const pZ = "crouchKeyHint";

    function yZ(ZZ) {
      sZ.l.jI(pZ, ZZ)
    }

    function rZ() {
      const [ZZ, fZ] = (0, aZ.useState)(!1), QZ = (0, aZ.useRef)(null);
      return (0, GZ.i)("crouchKeyHint", (ZZ => {
        null !== QZ.current && clearTimeout(QZ.current), fZ(ZZ > 0), QZ.current = ZZ > 0 ? setTimeout((() => {
          fZ(!1)
        }), ZZ) : null
      })), (0, aZ.useEffect)((() => () => {
        null !== QZ.current && clearTimeout(QZ.current)
      }), []), ZZ
    }
  },
  65992: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => NZ,
      c: () => aZ,
      g: () => yZ,
      h: () => sZ,
      i: () => pZ
    });
    const aZ = 1.001,
      sZ = .501,
      GZ = .025,
      pZ = .75;
    const yZ = .08,
      rZ = 4;

    function NZ() {
      const ZZ = sZ,
        fZ = GZ,
        QZ = ZZ - fZ / 2,
        aZ = (2 * ZZ - 2 * fZ) / (2 * rZ - 1),
        pZ = [];
      for (const sZ of [-QZ, QZ])
        for (const GZ of [-QZ, QZ])
          for (let QZ = 0; QZ < rZ; QZ++) {
            const yZ = -ZZ + fZ + aZ * (2 * QZ + .5);
            pZ.push([aZ, fZ, fZ, yZ, sZ, GZ]), pZ.push([fZ, aZ, fZ, sZ, yZ, GZ]), pZ.push([fZ, fZ, aZ, sZ, GZ, yZ])
          }
      for (const sZ of [-QZ, QZ])
        for (const ZZ of [-QZ, QZ])
          for (const aZ of [-QZ, QZ]) pZ.push([fZ, fZ, fZ, sZ, ZZ, aZ]);
      return pZ
    }
  },
  55077: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => GZ,
      i: () => pZ
    });
    var aZ = QZ(3988);

    function sZ(ZZ) {
      return void 0 === ZZ ? void 0 : [ZZ[0], ZZ[1], ZZ[2]]
    }

    function GZ(ZZ) {
      const fZ = ZZ.particles;
      return {
        opts: {
          texture: fZ.texture,
          capacity: fZ.capacity,
          minLifeTime: fZ.minLifeTime,
          maxLifeTime: fZ.maxLifeTime,
          minSize: fZ.minSize,
          maxSize: fZ.maxSize,
          minEmitPower: fZ.minEmitPower,
          maxEmitPower: fZ.maxEmitPower,
          emitRate: fZ.emitRate,
          gravity: sZ(fZ.gravity),
          dir1: sZ(fZ.dir1),
          dir2: sZ(fZ.dir2),
          colorGradients: fZ.colorGradients,
          blendMode: fZ.blendMode
        },
        half: [fZ.width / 2, fZ.height / 2, fZ.depth / 2]
      }
    }

    function pZ(ZZ, fZ) {
      const QZ = QZ => {
        switch (ZZ.blendMode) {
          case aZ.d.OneOne:
            return [QZ[0] * fZ, QZ[1] * fZ, QZ[2] * fZ, QZ[3]];
          case aZ.d.Multiply:
            return [255 - (255 - QZ[0]) * fZ, 255 - (255 - QZ[1]) * fZ, 255 - (255 - QZ[2]) * fZ, QZ[3]];
          default:
            return [QZ[0], QZ[1], QZ[2], QZ[3] * fZ]
        }
      };
      return {
        ...ZZ,
        colorGradients: ZZ.colorGradients.map((ZZ => ({
          ...ZZ,
          minColor: QZ(ZZ.minColor),
          ...ZZ.maxColor && {
            maxColor: QZ(ZZ.maxColor)
          }
        })))
      }
    }
  },
  8443: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => gZ,
      f: () => IZ
    });
    var aZ = QZ(8451),
      sZ = QZ(20);
    const GZ = .25,
      pZ = .85,
      yZ = .02,
      rZ = .01;

    function NZ(ZZ, fZ, QZ, aZ, sZ, GZ, yZ) {
      const {
        waveform: rZ,
        pitchHz: NZ,
        attackMs: gZ,
        releaseMs: IZ,
        lowpassHz: CZ
      } = QZ, KZ = sZ + aZ.durationMs / 1e3, vZ = NZ * 2 ** (aZ.semitones / 12), uZ = ZZ.createOscillator();
      uZ.type = rZ, uZ.frequency.setValueAtTime(vZ, sZ), uZ.frequency.exponentialRampToValueAtTime(vZ * 2 ** (aZ.glideSemitones / 12), KZ);
      const qZ = sZ + Math.min(gZ, aZ.durationMs) / 1e3,
        zZ = ZZ.createGain();
      zZ.gain.setValueAtTime(0, sZ), zZ.gain.linearRampToValueAtTime(GZ, qZ), zZ.gain.linearRampToValueAtTime(GZ * pZ, Math.max(qZ, KZ - IZ / 1e3)), zZ.gain.linearRampToValueAtTime(0, KZ);
      const hZ = [uZ];
      if (null !== CZ) {
        const fZ = ZZ.createBiquadFilter();
        fZ.type = "lowpass", fZ.frequency.value = CZ, hZ.push(fZ)
      }
      hZ.push(zZ, fZ);
      for (let pZ = 1; pZ < hZ.length; pZ++) hZ[pZ - 1].connect(hZ[pZ]);
      return uZ.onended = () => {
        for (const ZZ of hZ.slice(0, -1)) ZZ.disconnect();
        yZ()
      }, uZ.start(sZ), uZ.stop(KZ), uZ
    }

    function gZ(ZZ, fZ, QZ, aZ, sZ, pZ) {
      if (0 === aZ.length) return pZ(), () => {};
      const gZ = GZ * QZ.volume * sZ,
        IZ = ZZ.createGain();
      IZ.connect(fZ);
      const CZ = ZZ.currentTime + yZ,
        KZ = new Set;
      for (const GZ of aZ) {
        const fZ = NZ(ZZ, IZ, QZ, GZ, CZ + GZ.atMs / 1e3, gZ * GZ.level, (() => {
          KZ.delete(fZ), 0 === KZ.size && (IZ.disconnect(), pZ())
        }));
        KZ.add(fZ)
      }
      return () => {
        const fZ = ZZ.currentTime;
        IZ.gain.setTargetAtTime(0, fZ, rZ);
        for (const ZZ of KZ) try {
          ZZ.stop(fZ + 5 * rZ)
        } catch {}
      }
    }

    function IZ(ZZ, fZ) {
      var QZ;
      const GZ = aZ.Howler.ctx,
        pZ = aZ.Howler.masterGain;
      if (!GZ || !pZ || !sZ.e.get("soundOnFromAd")) return () => {};
      const yZ = aZ.Howler;
      return null === (QZ = yZ._autoResume) || void 0 === QZ || QZ.call(yZ), gZ(GZ, pZ, ZZ, fZ, sZ.e.get("soundVolume"), (() => {
        var ZZ;
        null === (ZZ = yZ._autoSuspend) || void 0 === ZZ || ZZ.call(yZ)
      }))
    }
  },
  65971: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      closeClientGame: () => oQ,
      createDefaultClientPlugins: () => hQ
    });
    var aZ = QZ(167);

    function sZ() {
      let ZZ;
      return {
        onCreate(fZ) {
          ZZ = fZ
        },
        altVetoBlocks: ["Iron Chest"],
        onPlayerAttemptAltAction(fZ, QZ, sZ, GZ, pZ, yZ) {
          var rZ, NZ;
          if ("Iron Chest" !== ZZ.getMetaInfo(pZ).rootName) return;
          if (!ZZ.hasEffect(fZ, "Thief")) return;
          const gZ = ZZ.getBlockData(QZ, sZ, GZ);
          return ZZ.getPlayerDbId(fZ) !== (null === gZ || void 0 === gZ || null === (rZ = gZ.persisted) || void 0 === rZ || null === (NZ = rZ.shared) || void 0 === NZ ? void 0 : NZ.ownerDbId) ? (ZZ.sendMessage(fZ, [{
            str: {
              translationKey: "ironChest:thievesCannotOpen"
            },
            style: {
              color: aZ.t.redUiText
            }
          }]), "preventAction") : void 0
        }
      }
    }
    var GZ = QZ(3988),
      pZ = QZ(764);
    const yZ = 8.4,
      rZ = 1e-4,
      NZ = .15,
      gZ = .04,
      IZ = [.12, .04, .12],
      CZ = 26,
      KZ = {
        texture: "fishingFishSilhouette",
        mipmaps: !1,
        capacity: 1,
        minLifeTime: rZ,
        maxLifeTime: rZ,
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
        blendMode: GZ.d.Standard
      },
      vZ = {
        texture: "bubble",
        mipmaps: !1,
        capacity: 96,
        minLifeTime: .3,
        maxLifeTime: .65,
        minSize: .08,
        maxSize: .19,
        minEmitPower: .2,
        maxEmitPower: .55,
        emitRate: CZ,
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
        blendMode: GZ.d.Standard
      },
      uZ = [0, 0, 0],
      qZ = [0, 0, 0];

    function zZ(ZZ) {
      const fZ = new Map;
      let QZ = null;

      function aZ(ZZ) {
        var fZ, QZ;
        null === (fZ = ZZ.bubbles) || void 0 === fZ || fZ.stop(), null === (QZ = ZZ.fish) || void 0 === QZ || QZ.stop()
      }

      function sZ(QZ) {
        if (!QZ.readDrawnPosition(ZZ, qZ)) {
          for (const ZZ of fZ.values()) {
            var aZ;
            null === (aZ = ZZ.bubbles) || void 0 === aZ || aZ.setEmitRate(0)
          }
          return
        }
        const sZ = performance.now();
        for (const [ZZ, pZ] of fZ) {
          var GZ;
          if (null === (GZ = pZ.bubbles) || void 0 === GZ || GZ.setEmitRate(0), !QZ.readDrawnPosition(ZZ, uZ)) continue;
          if (!((uZ[0] - qZ[0]) ** 2 + (uZ[1] - qZ[1]) ** 2 + (uZ[2] - qZ[2]) ** 2 < 900)) continue;
          const fZ = Math.max(0, pZ.biteAt - sZ),
            aZ = pZ.approachDurationMs > 0 ? Math.min(1, 1 - fZ / pZ.approachDurationMs) : 1,
            rZ = (pZ.approachDurationMs - fZ) / 1e3,
            zZ = pZ.phase + .25 * Math.sin(1.7 * rZ + pZ.phase),
            hZ = Math.min(pZ.approachDurationMs / 3e3 * 2.8, yZ) * (1 - aZ) * (1 + .15 * Math.sin(2.1 * rZ + pZ.phase)),
            oZ = Math.min(1, 4 * (1 - aZ)),
            nZ = (.45 * Math.sin(4.1 * rZ + pZ.phase) + .18 * Math.sin(9.7 * rZ + 2 * pZ.phase)) * oZ,
            JZ = uZ[0] + Math.cos(zZ) * hZ - Math.sin(zZ) * nZ,
            cZ = Math.ceil(pZ.surfaceY),
            bZ = uZ[2] + Math.sin(zZ) * hZ + Math.cos(zZ) * nZ,
            {
              fishAt: AZ,
              bubblesAt: WZ
            } = pZ;
          AZ[0] = WZ[0] = JZ, AZ[1] = cZ + NZ, WZ[1] = cZ + gZ, AZ[2] = WZ[2] = bZ, pZ.fish ??= QZ.createParticles(KZ, {
            pos: AZ
          }), pZ.fish.moveTo(AZ), pZ.fish.emit(1), pZ.bubbles ??= QZ.createParticles(vZ, {
            pos: WZ,
            half: IZ
          }), pZ.bubbles.moveTo(WZ), pZ.bubbles.setEmitRate(CZ + 32 * (.5 + .5 * Math.sin(9 * rZ + pZ.phase)) ** 4 + 13 * aZ)
        }
      }
      return {
        onCreate(ZZ) {
          QZ = ZZ
        },
        onAfterRender() {
          QZ && sZ(QZ)
        },
        onClose() {
          for (const ZZ of fZ.values()) aZ(ZZ);
          fZ.clear(), QZ = null
        },
        onReceivedMessageFromServer(ZZ, QZ) {
          if (ZZ !== pZ.w) return;
          const {
            hookId: sZ,
            waiting: GZ
          } = QZ;
          if (GZ) fZ.has(sZ) || fZ.set(sZ, {
            bubbles: null,
            fish: null,
            fishAt: [0, 0, 0],
            bubblesAt: [0, 0, 0],
            biteAt: performance.now() + GZ.remainingMs,
            approachDurationMs: GZ.durationMs,
            surfaceY: GZ.surfaceY,
            phase: Math.random() * Math.PI * 2
          });
          else {
            const ZZ = fZ.get(sZ);
            ZZ && aZ(ZZ), fZ.delete(sZ)
          }
        }
      }
    }
    var hZ = QZ(8443),
      oZ = QZ(8425);

    function nZ(ZZ) {
      let fZ, QZ = null,
        aZ = null;
      const sZ = () => {
        var ZZ;
        null === (ZZ = aZ) || void 0 === ZZ || ZZ(), aZ = null
      };
      return {
        onCreate(aZ) {
          fZ = aZ, QZ = fZ.getClientOption(ZZ, "dialogue")
        },
        onAfterRender() {
          if (!fZ) return;
          const GZ = fZ.getClientOption(ZZ, "dialogue");
          if (GZ === QZ) return;
          if (QZ = GZ, sZ(), !GZ || !1 === GZ.animateIn) return;
          const {
            plan: pZ,
            synth: yZ
          } = (0, oZ.h)(GZ);
          yZ && (aZ = (0, hZ.f)(yZ, pZ.blips))
        },
        onClose: sZ
      }
    }
    var JZ = QZ(10367),
      cZ = QZ(65973);
    const bZ = [
        [-.3125, -.25],
        [.3125, -.25],
        [.3125, .25],
        [-.3125, .25]
      ],
      AZ = [0, 1 / 3, 1, 1 / 3, 1, 0, 0, 0],
      WZ = [0, 1, 2, 0, 2, 3];

    function SZ(ZZ, fZ, QZ) {
      var aZ;
      let [sZ, GZ, pZ] = fZ;
      if (ZZ.hasPackModel("Furnace")) return null;
      const yZ = ((null !== (aZ = ZZ.getMetaInfo(QZ).rot) && void 0 !== aZ ? aZ : 1) - 1) * Math.PI / 2,
        rZ = Math.PI + yZ,
        NZ = Math.cos(rZ),
        gZ = Math.sin(rZ),
        IZ = [];
      for (const [vZ, uZ] of bZ) IZ.push(vZ * NZ, uZ, -vZ * gZ);
      const CZ = {
          positions: IZ,
          indices: WZ,
          uvs: AZ
        },
        KZ = [sZ + .5 + .51 * Math.sin(yZ), GZ + .375, pZ + .5 + .51 * Math.cos(yZ)];
      return ZZ.createGameMesh(CZ, {
        kind: "furnaceFire"
      }, KZ)
    }

    function LZ(ZZ) {
      return Math.floor(ZZ / 200) % 3
    }

    function eZ(ZZ, fZ, QZ) {
      ZZ.setGameMesh(fZ, {
        uvOffset: [0, QZ / 3]
      })
    }
    const MZ = [.12, .025, .12],
      XZ = JZ.d,
      dZ = [{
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
          blendMode: GZ.d.Standard,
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
          blendMode: GZ.d.Add,
          soft: !1
        },
        perSecond: 6
      }];

    function EZ(ZZ, fZ) {
      var QZ;
      const aZ = ZZ.getMetaInfo(fZ);
      return "Furnace" === aZ.rootName ? null !== (QZ = aZ.rot) && void 0 !== QZ ? QZ : 1 : null
    }
    class tZ {
      constructor() {
        this.puffers = null, this.smokes = [], this.renderFrame = 0, this.shownFireFrame = -1, this.centre = [0, 0, 0]
      }
      start(ZZ, fZ) {
        const QZ = ZZ.getBlockId(fZ[0], fZ[1], fZ[2]),
          aZ = EZ(ZZ, QZ);
        if (null === aZ) return;
        const sZ = performance.now();
        let GZ = this.smokes.find((ZZ => ZZ.pos[0] === fZ[0] && ZZ.pos[1] === fZ[1] && ZZ.pos[2] === fZ[2] && ZZ.rot === aZ));
        if (GZ || (GZ = {
            pos: [fZ[0], fZ[1], fZ[2]],
            rot: aZ,
            endMs: sZ,
            lastBurstMs: -1 / 0,
            pending: new Array(dZ.length).fill(0),
            fire: SZ(ZZ, fZ, QZ)
          }, this.smokes.push(GZ), null !== GZ.fire && (eZ(ZZ, GZ.fire, LZ(sZ)), this.shownFireFrame = -1)), GZ.endMs = sZ + XZ, this.smokes.length > 4) {
          const fZ = this.smokes.reduce(((ZZ, fZ) => fZ.endMs < ZZ.endMs ? fZ : ZZ));
          iZ(ZZ, fZ), this.smokes.splice(this.smokes.indexOf(fZ), 1)
        }
        sZ - GZ.lastBurstMs >= 300 && (GZ.lastBurstMs = sZ, dZ.forEach(((ZZ, fZ) => {
          GZ.pending[fZ] += ZZ.style.count
        })))
      }
      onAfterRender(ZZ, fZ) {
        if (0 === this.smokes.length) return;
        this.renderFrame++;
        const QZ = performance.now();
        this.smokes = this.smokes.filter((fZ => {
          const [aZ, sZ, GZ] = fZ.pos, pZ = QZ < fZ.endMs && EZ(ZZ, ZZ.getBlockId(aZ, sZ, GZ)) === fZ.rot;
          return pZ || iZ(ZZ, fZ), pZ
        }));
        const aZ = LZ(QZ);
        if (aZ !== this.shownFireFrame) {
          this.shownFireFrame = aZ;
          for (const fZ of this.smokes) null !== fZ.fire && eZ(ZZ, fZ.fire, aZ)
        }
        if (!ZZ.particlesEnabled()) {
          for (const ZZ of this.smokes) ZZ.pending.fill(0);
          return
        }
        const sZ = Math.min(fZ, 250) / 1e3;
        for (const GZ of this.smokes) {
          const [fZ, aZ, pZ] = GZ.pos;
          if (0 !== ZZ.getBlockId(fZ, aZ + 1, pZ)) {
            GZ.pending.fill(0);
            continue
          }
          const yZ = (GZ.endMs - QZ) / XZ,
            rZ = this.centre;
          rZ[0] = fZ + .5, rZ[1] = aZ + 1.275, rZ[2] = pZ + .5, dZ.forEach(((fZ, QZ) => {
            GZ.pending[QZ] += fZ.perSecond * yZ * sZ;
            const aZ = Math.floor(GZ.pending[QZ]);
            aZ > 0 && this.emit(ZZ, QZ, rZ, aZ) && (GZ.pending[QZ] -= aZ)
          }))
        }
      }
      dispose(ZZ) {
        for (const QZ of this.smokes) iZ(ZZ, QZ);
        this.smokes = [];
        for (const QZ of null !== (fZ = this.puffers) && void 0 !== fZ ? fZ : []) {
          var fZ;
          QZ.dispose()
        }
        this.puffers = null
      }
      emit(ZZ, fZ, QZ, aZ) {
        return this.puffers ??= dZ.map((ZZ => {
          let {
            style: fZ,
            perSecond: QZ
          } = ZZ;
          const aZ = (fZ.count / .3 + QZ) * fZ.life[1];
          return new cZ.i(fZ, Math.ceil(4 * aZ), MZ)
        })), this.puffers[fZ].emit(ZZ, QZ, this.renderFrame, aZ)
      }
    }

    function iZ(ZZ, fZ) {
      null !== fZ.fire && (ZZ.disposeGameMesh(fZ.fire), fZ.fire = null)
    }

    function HZ() {
      let ZZ;
      const fZ = new tZ;
      return {
        onCreate(fZ) {
          ZZ = fZ
        },
        onReceivedMessageFromServer(QZ, aZ) {
          QZ === pZ.A && fZ.start(ZZ, aZ)
        },
        onAfterRender(QZ) {
          fZ.onAfterRender(ZZ, QZ)
        },
        onClose() {
          fZ.dispose(ZZ)
        }
      }
    }
    var PZ = QZ(913),
      UZ = QZ(54703),
      kZ = QZ(39872),
      VZ = QZ(155),
      DZ = QZ(3348),
      YZ = QZ(4836);
    const OZ = {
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
      FZ = ["hat", "head"];
    class TZ {
      constructor() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        this.random = ZZ, this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          moving: !1,
          clip: void 0
        }, this.DH = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
      }
      step(ZZ) {
        var fZ;
        const {
          feet: QZ,
          heading: aZ,
          tuning: sZ
        } = ZZ, GZ = Math.min(Math.max(ZZ.dt, 0), .1), {
          pose: pZ,
          DH: yZ,
          target: rZ
        } = this;
        if (this.started && GZ > 0) {
          const ZZ = Math.hypot(QZ[0] - this.lastFeet[0], QZ[1] - this.lastFeet[1], QZ[2] - this.lastFeet[2]);
          this.speed += (ZZ / GZ - this.speed) * Math.min(GZ / .15, 1)
        }
        this.lastFeet[0] = QZ[0], this.lastFeet[1] = QZ[1], this.lastFeet[2] = QZ[2];
        const NZ = this.speed > .3;
        this.stillS = NZ ? 0 : this.stillS + GZ;
        const gZ = this.stillS >= .6 && !this.tricking(sZ) ? "perched" : "flying";
        "flying" === gZ && "perched" === pZ.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += GZ, this.stepTrick(sZ, "flying" === gZ && NZ && this.sinceTakeOffS >= .4, GZ), pZ.mode = gZ, pZ.moving = NZ;
        const IZ = Math.sin(aZ),
          CZ = Math.cos(aZ);
        "perched" === gZ ? (lZ(rZ, QZ, sZ.perchOffset, IZ, CZ), rZ[1] += ZZ.headTopY - QZ[1]) : (lZ(rZ, QZ, sZ.followOffset, IZ, CZ), rZ[1] += function(ZZ, fZ) {
          return ZZ.bobAmplitude * Math.sin(2 * Math.PI * ZZ.bobHz * fZ)
        }(sZ, ZZ.timeS));
        const {
          pos: KZ
        } = pZ, vZ = Math.hypot(rZ[0] - KZ[0], rZ[1] - KZ[1], rZ[2] - KZ[2]);
        if (!this.started || vZ > 8 || "perched" === gZ && (this.perchLocked || vZ < .05)) this.perchLocked = this.started && "perched" === gZ, KZ[0] = rZ[0], KZ[1] = rZ[1], KZ[2] = rZ[2], yZ[0] = yZ[1] = yZ[2] = 0;
        else {
          const ZZ = sZ.followStiffness;
          for (let fZ = 0; fZ < 3; fZ++) yZ[fZ] += (ZZ * ZZ * (rZ[fZ] - KZ[fZ]) - 2 * ZZ * yZ[fZ]) * GZ, KZ[fZ] += yZ[fZ] * GZ
        }
        const uZ = aZ + sZ.yawOffset;
        var qZ;
        return this.started ? pZ.yaw += ((qZ = uZ - pZ.yaw) - 2 * Math.PI * Math.round(qZ / (2 * Math.PI))) * Math.min(8 * GZ, 1) : pZ.yaw = uZ, this.started = !0, pZ.seated = "perched" === gZ && this.perchLocked, pZ.clip = null === (fZ = sZ.clips) || void 0 === fZ ? void 0 : fZ[this.gG(gZ, sZ)], pZ
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
      }
      tricking(ZZ) {
        return void 0 !== ZZ.trick && this.trickS < ZZ.trick.lengthS
      }
      stepTrick(ZZ, fZ, QZ) {
        var aZ;
        this.trickS += QZ;
        const {
          trick: sZ
        } = ZZ;
        sZ && void 0 !== (null === (aZ = ZZ.clips) || void 0 === aZ ? void 0 : aZ.trick) && fZ && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(sZ)), this.untilTrickS -= QZ, this.untilTrickS <= 0 && !this.tricking(ZZ) && (this.trickS = 0, this.untilTrickS = this.trickGap(sZ)))
      }
      trickGap(ZZ) {
        let {
          minGapS: fZ,
          maxGapS: QZ
        } = ZZ;
        return fZ + (QZ - fZ) * this.random()
      }
      gG(ZZ, fZ) {
        return "perched" === ZZ ? this.perchLocked ? "perch" : "land" : this.tricking(fZ) ? "trick" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function RZ(ZZ, fZ) {
      let QZ = YZ.f;
      for (const aZ of FZ) {
        const sZ = ZZ[aZ];
        if (void 0 === sZ) continue;
        const GZ = (0, VZ.e)(OZ[aZ], sZ);
        void 0 !== GZ && GZ > QZ && !mZ((0, VZ.e)(DZ.b[aZ], sZ), fZ) && (QZ = GZ)
      }
      return (QZ - YZ.f) / 64
    }

    function mZ(ZZ, fZ) {
      var QZ;
      const aZ = null !== (QZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.attachments) && void 0 !== QZ ? QZ : [];
      return aZ.length > 0 && aZ.every((ZZ => {
        var QZ, aZ;
        return null !== (QZ = null === (aZ = ZZ.hideOnArmourPartsEquip) || void 0 === aZ ? void 0 : aZ.some(fZ)) && void 0 !== QZ && QZ
      }))
    }

    function lZ(ZZ, fZ, QZ, aZ, sZ) {
      const [GZ, pZ, yZ] = QZ;
      ZZ[0] = fZ[0] + GZ * sZ + yZ * aZ, ZZ[1] = fZ[1] + pZ, ZZ[2] = fZ[2] - GZ * aZ + yZ * sZ
    }
    var xZ = QZ(55077);
    class wZ {
      constructor(ZZ, fZ, QZ) {
        this.api = ZZ, this.wearer = fZ, this.name = QZ, this.model = null, this.madeFrom = null, this.perchedWith = null, this.motion = new TZ, this.trail = void 0, this.trailAllowed = !1, this.shown = !1, this.raised = 0, this.rise = 0, this.trail = new Zf(ZZ, {
          local: !1
        })
      }
      update(ZZ) {
        var fZ;
        const QZ = (0, kZ.i)(this.name);
        if (!QZ) return void this.dispose();
        if (!this.madeFrom || this.madeFrom.model === QZ.model && this.madeFrom.scale === QZ.scale || this.freeModel(), !this.model && (this.model = this.api.createCosmeticModel(QZ.model, QZ.scale), this.madeFrom = QZ, !this.model)) return this.trail.stop(), void this.raiseNametag(0);
        if (this.model.setOpacity(ZZ.opacity), !ZZ.petShown) return this.trail.update(this.trailOf(QZ, ZZ.opacity), null, 0), this.setShown(!1), this.raiseNametag(0), void this.motion.reset();
        const aZ = this.motion.step({
          dt: ZZ.dt,
          feet: ZZ.feet,
          heading: ZZ.heading,
          headTopY: ZZ.headTopY + this.rise,
          tuning: QZ,
          timeS: ZZ.timeS
        });
        this.model.setPose(aZ.pos, aZ.yaw + Math.PI), this.model.setClip(null !== (fZ = aZ.clip) && void 0 !== fZ ? fZ : null);
        const sZ = aZ.seated && ZZ.onDrawnHead ? QZ : null;
        sZ !== this.perchedWith && (this.perchedWith = sZ, this.setPerch()), this.setShown(!0), this.raiseNametag(QZ.nametagRaise + this.rise), this.trail.update(this.trailOf(QZ, ZZ.opacity), "flying" === aZ.mode && aZ.moving ? aZ.pos : null, aZ.yaw)
      }
      allowTrail(ZZ) {
        this.trailAllowed = ZZ
      }
      wearOver(ZZ) {
        ZZ !== this.rise && (this.rise = ZZ, this.setPerch())
      }
      refreshNametag() {
        0 !== this.raised && this.api.setNametagOffset(this.wearer, this.raised)
      }
      dispose() {
        this.freeModel(), this.trail.stop(), this.raiseNametag(0)
      }
      trailOf(ZZ, fZ) {
        return this.trailAllowed && ZZ.trail ? BZ(ZZ.trail, fZ) : null
      }
      raiseNametag(ZZ) {
        ZZ !== this.raised && (this.raised = ZZ, this.api.setNametagOffset(this.wearer, ZZ))
      }
      freeModel() {
        var ZZ;
        null === (ZZ = this.model) || void 0 === ZZ || ZZ.dispose(), this.model = null, this.madeFrom = null, this.perchedWith = null, this.shown = !1, this.motion.reset()
      }
      setPerch() {
        var ZZ;
        const fZ = this.perchedWith;
        var QZ;
        if (!fZ) return void(null === (QZ = this.model) || void 0 === QZ || QZ.setPerch(null));
        const [aZ, sZ, GZ] = fZ.perchOffset;
        null === (ZZ = this.model) || void 0 === ZZ || ZZ.setPerch({
          pG: this.wearer,
          offset: [aZ, sZ + this.rise, GZ],
          yaw: fZ.yawOffset
        })
      }
      setShown(ZZ) {
        this.model && ZZ !== this.shown && (this.shown = ZZ, this.model.setVisible(ZZ))
      }
    }
    const jZ = new WeakMap;

    function BZ(ZZ, fZ) {
      if (fZ >= 1) return ZZ;
      let QZ = jZ.get(ZZ);
      QZ || (QZ = new Map, jZ.set(ZZ, QZ));
      let aZ = QZ.get(fZ);
      return aZ || (aZ = {
        particles: (0, xZ.i)(ZZ.particles, fZ),
        offset: ZZ.offset
      }, QZ.set(fZ, aZ)), aZ
    }
    class Zf {
      constructor(ZZ, fZ) {
        this.api = ZZ, this.opts = fZ, this.particles = null, this.madeFrom = null, this.half = [0, 0, 0], this.emitting = !1, this.centre = [0, 0, 0]
      }
      update(ZZ, fZ, QZ) {
        let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== fZ;
        if (ZZ !== this.madeFrom && this.stop(), !ZZ) return;
        const sZ = aZ && null !== fZ;
        if (fZ) {
          const {
            centre: aZ
          } = this;
          if (lZ(aZ, fZ, ZZ.offset, Math.sin(QZ), Math.cos(QZ)), this.particles) this.particles.moveTo(aZ, this.half);
          else if (sZ) {
            const fZ = (0, xZ.e)(ZZ);
            this.half = fZ.half, this.particles = this.api.createParticles({
              ...fZ.opts,
              isLocal: this.opts.local
            }, {
              pos: aZ,
              half: fZ.half
            }), this.madeFrom = ZZ, this.emitting = !0
          }
        }
        this.particles && sZ !== this.emitting && (this.emitting = sZ, this.particles.setEmitRate(sZ ? ZZ.particles.emitRate : 0))
      }
      stop() {
        var ZZ;
        null === (ZZ = this.particles) || void 0 === ZZ || ZZ.stop(), this.particles = null, this.madeFrom = null
      }
    }
    class ff {
      constructor(ZZ, fZ) {
        this.name = fZ, this.particles = void 0, this.particles = new Zf(ZZ, {
          local: !0
        })
      }
      update(ZZ) {
        const fZ = (0, kZ.f)(this.name),
          QZ = null !== fZ && ZZ.auraShown;
        this.particles.update(fZ && BZ(fZ, ZZ.opacity), ZZ.placed ? ZZ.feet : null, ZZ.heading, QZ)
      }
      stop() {
        this.particles.stop()
      }
    }
    const Qf = .25,
      af = 48,
      sf = 4,
      Gf = 24,
      pf = 12,
      yf = 12,
      rf = .6,
      Nf = 1 / PZ.h.playerEyeToHeightRatio;

    function gf(ZZ, fZ, QZ) {
      const aZ = ZZ.filter((ZZ => ZZ[fZ] <= af));
      return aZ.sort(((ZZ, QZ) => ZZ[fZ] - QZ[fZ])), new Set(aZ.slice(0, QZ).map((ZZ => ZZ.id)))
    }

    function If() {
      let ZZ;
      const fZ = new Map;
      let QZ = 0,
        aZ = 0;
      const sZ = [0, 0, 0],
        GZ = (0, UZ.i)();
      let pZ = !1,
        yZ = 0;
      const rZ = {
        feet: sZ,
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

      function NZ(ZZ) {
        var fZ, QZ;
        null === (fZ = ZZ.pet) || void 0 === fZ || fZ.dispose(), null === (QZ = ZZ.aura) || void 0 === QZ || QZ.stop()
      }

      function gZ(fZ, QZ) {
        var aZ, GZ;
        const {
          id: pZ
        } = fZ, NZ = ZZ.readDrawnPosition(pZ, sZ) ? ZZ.getDrawnHeading(pZ) : null, gZ = null === NZ ? null : ZZ.getDrawnEyeHeight(pZ);
        rZ.placed = null !== NZ && null !== gZ, rZ.petShown = !1, rZ.auraShown = !1;
        let IZ = !1;
        if (null !== NZ && null !== gZ) {
          const aZ = QZ.cameraPosition;
          rZ.heading = NZ, rZ.headTopY = sZ[1] + gZ * Nf;
          const GZ = ZZ.isAlive(pZ);
          if (IZ = GZ && ZZ.isLocalPlayer(pZ) && Math.hypot(aZ[0] - sZ[0], aZ[1] - sZ[1] - gZ, aZ[2] - sZ[2]) < rf, rZ.onDrawnHead = !IZ, IZ) rZ.heading = QZ.cameraHeading, rZ.petShown = null !== fZ.pet && ZZ.showOwnInFirstPerson(fZ.pet.name), rZ.auraShown = null !== fZ.aura && ZZ.showOwnInFirstPerson(fZ.aura.name);
          else {
            const QZ = GZ && ZZ.isEntityDrawn(pZ);
            rZ.petShown = QZ, rZ.auraShown = QZ, QZ && (fZ.opacity = ZZ.getServerOpacity(pZ))
          }
        }
        rZ.opacity = IZ ? 1 : fZ.opacity, null === (aZ = fZ.pet) || void 0 === aZ || aZ.update(rZ), null === (GZ = fZ.aura) || void 0 === GZ || GZ.update(rZ), yZ += (fZ.pet && rZ.petShown ? 1 : 0) + (fZ.aura && rZ.auraShown ? 1 : 0)
      }
      return {
        onCreate(fZ) {
          ZZ = fZ
        },
        onAfterRender(IZ, CZ) {
          const KZ = IZ / 1e3;
          aZ += KZ, QZ -= KZ, QZ <= 0 && (QZ = Qf, function(QZ) {
            const aZ = [];
            (0, UZ.e)(GZ);
            for (const pZ of ZZ.getPlayerIds()) {
              const yZ = ZZ.getPlayerCosmetics(pZ);
              if (!yZ || !ZZ.readDrawnPosition(pZ, sZ)) continue;
              const rZ = (0, kZ.d)(yZ, "pet"),
                NZ = (0, kZ.d)(yZ, "aura"),
                gZ = Math.hypot(sZ[0] - QZ[0], sZ[1] - QZ[1], sZ[2] - QZ[2]);
              if (gZ <= af && ZZ.isAlive(pZ) && (ZZ.isLocalPlayer(pZ) || ZZ.isEntityDrawn(pZ)) && (0, UZ.t)(GZ, yZ, null !== NZ, null !== rZ), null === rZ && null === NZ) continue;
              const IZ = fZ.get(pZ);
              aZ.push({
                id: pZ,
                pet: rZ,
                aura: NZ,
                rise: null === rZ ? 0 : RZ(yZ, (fZ => ZZ.isArmourPartWorn(pZ, fZ))),
                petDist: null === rZ ? 1 / 0 : gZ - (null !== IZ && void 0 !== IZ && IZ.pet ? sf : 0),
                auraDist: null === NZ ? 1 / 0 : gZ - (null !== IZ && void 0 !== IZ && IZ.aura ? sf : 0)
              })
            }
            const yZ = gf(aZ, "petDist", Gf),
              rZ = ZZ.particlesEnabled(),
              gZ = rZ ? gf(aZ, "auraDist", pf) : new Set,
              IZ = rZ ? gf(aZ.filter((ZZ => {
                var fZ;
                return null !== ZZ.pet && yZ.has(ZZ.id) && void 0 !== (null === (fZ = (0, kZ.i)(ZZ.pet)) || void 0 === fZ ? void 0 : fZ.trail)
              })), "petDist", yf) : new Set,
              CZ = new Set;
            for (const {
                id: sZ,
                pet: GZ,
                aura: pZ,
                rise: NZ
              }
              of aZ) {
              var KZ, vZ, uZ, qZ, zZ;
              const QZ = null !== (KZ = fZ.get(sZ)) && void 0 !== KZ ? KZ : {
                  id: sZ,
                  pet: null,
                  aura: null,
                  opacity: 1
                },
                aZ = yZ.has(sZ) ? GZ : null,
                rZ = gZ.has(sZ) ? pZ : null;
              var hZ, oZ, nZ;
              (null === (vZ = QZ.pet) || void 0 === vZ ? void 0 : vZ.name) !== aZ ? (null === (hZ = QZ.pet) || void 0 === hZ || hZ.dispose(), QZ.pet = null === aZ ? null : new wZ(ZZ, sZ, aZ)) : null === (oZ = QZ.pet) || void 0 === oZ || oZ.refreshNametag(), null === (uZ = QZ.pet) || void 0 === uZ || uZ.wearOver(NZ), null === (qZ = QZ.pet) || void 0 === qZ || qZ.allowTrail(IZ.has(sZ)), (null === (zZ = QZ.aura) || void 0 === zZ ? void 0 : zZ.name) !== rZ && (null === (nZ = QZ.aura) || void 0 === nZ || nZ.stop(), QZ.aura = null === rZ ? null : new ff(ZZ, rZ)), (QZ.pet || QZ.aura) && (fZ.set(sZ, QZ), CZ.add(sZ))
            }
            for (const [ZZ, sZ] of fZ) CZ.has(ZZ) || (NZ(sZ), fZ.delete(ZZ));
            pZ = !0
          }(CZ.cameraPosition)), rZ.dt = KZ, rZ.timeS = aZ, yZ = 0;
          for (const ZZ of fZ.values()) gZ(ZZ, CZ);
          pZ && (pZ = !1, (0, UZ.m)(GZ, yZ))
        },
        onClose() {
          for (const ZZ of fZ.values()) NZ(ZZ);
          fZ.clear()
        }
      }
    }
    var Cf = QZ(13353),
      Kf = QZ(10264),
      vf = QZ(65976),
      uf = QZ(10352),
      qf = QZ(1736),
      zf = QZ(2619),
      hf = QZ(20),
      of = QZ(2671),
      nf = QZ(1845),
      Jf = QZ(42895),
      bf = QZ(2611),
      Af = QZ(1698),
      Wf = QZ(23),
      Sf = QZ(34);
    const Lf = 10,
      ef = "glassJoinCount",
      Mf = "glassCrouchTipSeen",
      Xf = 5e3,
      df = 2e3,
      Ef = 3,
      tf = 3e5;
    let Hf = !1,
      Pf = null,
      Uf = !1,
      kf = 0;

    function Vf() {
      return Hf || !0 !== Sf.j.getItem(Mf) || (Hf = !0), Hf
    }

    function Df() {
      Hf = !0, Sf.j.setItem(Mf, !0)
    }

    function Yf(ZZ) {
      Vf() || ("separate" !== ZZ ? (Pf ??= Number(Sf.j.getItem(ef)) || 0, Pf < Lf && (Pf++, Sf.j.setItem(ef, Pf)), Pf < Lf || Uf || !1 === of.c.values.canCrouch || Of() || (Uf = !0, (0, Af.q)(qf.z, {
        maxAgeMs: tf
      }).then((ZZ => {
        !0 !== ZZ || Vf() || Of() ? Uf = !1 : function() {
          if (function() {
              if (hf.e.get("isTouchScreen")) return Wf.l.jI("showBottomMessage", {
                message: [{
                  translationKey: "glassTip:crouchTouch"
                }],
                timeoutLength: Xf,
                type: "Warning",
                raised: !0
              }), (0, Jf.d)(Xf), !0;
              const ZZ = function() {
                var ZZ;
                if ((0, nf.k)()) return "";
                const fZ = null === (ZZ = bf.s.crouch) || void 0 === ZZ ? void 0 : ZZ.find((ZZ => !(0, zf.c)(ZZ) && "ControlLeft" !== ZZ && "ControlRight" !== ZZ));
                return (0, bf.l)(null !== fZ && void 0 !== fZ ? fZ : (0, bf.m)("crouch"))
              }();
              return Wf.l.jI("showBottomMessage", {
                message: [ZZ ? {
                  translationKey: "glassTip:crouchKey",
                  params: {
                    key: ZZ
                  }
                } : {
                  translationKey: "glassTip:crouch"
                }],
                timeoutLength: Xf,
                type: "Warning"
              }), !1
            }()) {
            const ZZ = (0, Wf.p)("showBottomMessage", (() => {
                clearTimeout(fZ), ZZ(), (0, Jf.d)(0)
              })),
              fZ = setTimeout(ZZ, Xf)
          }
          const ZZ = (0, Wf.p)("showBottomMessage", (() => {
              clearTimeout(fZ), ZZ(), kf++, kf >= Ef && Df(), Uf = !1
            })),
            fZ = setTimeout((() => {
              ZZ(), Of() || Df(), Uf = !1
            }), df)
        }()
      })))) : Df())
    }

    function Of() {
      return hf.e.get("isUiHiddenByCamera") || hf.e.get("isUiHiddenByPostMatch")
    }

    function Ff(ZZ) {
      let fZ;
      return {
        onCreate(ZZ) {
          fZ = ZZ
        },
        onPlayerChangeBlock(QZ, aZ, sZ, GZ, pZ, yZ) {
          if (QZ !== ZZ || !(yZ in Kf.j)) return;
          const rZ = (0, Kf.k)(yZ);
          if (void 0 === (0, vf.w)(rZ) || 0 !== (0, vf.k)(rZ)) return;
          const NZ = (0, vf.h)(rZ),
            gZ = (0, vf.j)(rZ);
          if (0 === (NZ & gZ)) return void Yf("separate");
          uf.j.some(((ZZ, QZ) => {
            let [pZ, yZ, IZ] = ZZ;
            const CZ = fZ.getBlockId(aZ + pZ, sZ + yZ, GZ + IZ);
            return 0 !== (NZ & gZ & 1 << QZ) && (0, vf.C)(rZ, CZ) && 0 !== ((0, vf.h)(CZ) & 1 << (0, uf.t)(QZ))
          })) && Yf("joined")
        }
      }
    }
    const Tf = "skyblockLoot",
      Rf = "autoPickupClick";
    var mf = QZ(2232);

    function lf(ZZ, fZ) {
      return [{
        timeFraction: 0,
        minColor: [255 * ZZ[0], 255 * ZZ[1], 255 * ZZ[2], 1],
        maxColor: [255 * fZ[0], 255 * fZ[1], 255 * fZ[2], 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }]
    }
    const xf = [0, 0, 0],
      wf = {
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
        dir1: xf,
        dir2: xf,
        blendMode: GZ.d.OneOne
      },
      jf = {
        ...wf,
        colorGradients: lf([1, .88, .38], [1, .65, .15])
      },
      Bf = {
        ...wf,
        colorGradients: lf([.55, .95, 1], [.9, 1, 1])
      },
      ZQ = [.5, .5, .5],
      fQ = {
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
        colorGradients: lf([1, .12, .12], [1, .35, .2]),
        blendMode: GZ.d.OneOne
      };
    class QQ {
      constructor() {
        this.drops = new Map
      }
      zC(ZZ, fZ) {
        if ("overflowFlash" === fZ.kind) {
          const [QZ, aZ, sZ] = fZ.position, GZ = ZZ.createParticles(fQ, {
            pos: [QZ, aZ, sZ],
            half: ZQ
          });
          return GZ.emit(18), void GZ.stop()
        }
        this.drops.has(fZ.itemId) || this.drops.set(fZ.itemId, {
          owner: fZ.owner,
          cosmetic: fZ.cosmetic,
          pickupDelayCleared: !1,
          seen: !1,
          markedAt: performance.now(),
          lastMovingAt: 0,
          lastPosition: [0, 0, 0],
          particles: null
        })
      }
      oC(ZZ) {
        if (0 === this.drops.size) return;
        const fZ = performance.now(),
          QZ = ZZ.getCameraPosition();
        let aZ = 0;
        for (const GZ of this.drops.values()) null !== GZ.particles && aZ++;
        for (const [GZ, pZ] of this.drops) {
          const yZ = ZZ.getPositionView(GZ);
          if (null === yZ) {
            var sZ;
            if (pZ.seen || fZ - pZ.markedAt > 5e3) null !== pZ.particles && aZ--, null === (sZ = pZ.particles) || void 0 === sZ || sZ.stop(), this.drops.delete(GZ);
            continue
          }
          pZ.cosmetic || !ZZ.isLocalPlayer(pZ.owner) || pZ.pickupDelayCleared || (ZZ.clearPickupDelay(GZ), pZ.pickupDelayCleared = !0);
          const rZ = pZ.lastPosition,
            NZ = pZ.seen && (yZ[0] - rZ[0]) ** 2 + (yZ[1] - rZ[1]) ** 2 + (yZ[2] - rZ[2]) ** 2 > 4e-4,
            gZ = (yZ[0] - QZ[0]) ** 2 + (yZ[1] - QZ[1]) ** 2 + (yZ[2] - QZ[2]) ** 2 < 2025;
          pZ.seen = !0, rZ[0] = yZ[0], rZ[1] = yZ[1], rZ[2] = yZ[2], NZ && (pZ.lastMovingAt = fZ), null !== pZ.particles && (!gZ || fZ - pZ.lastMovingAt > 500) && (pZ.particles.stop(), pZ.particles = null, aZ--), NZ && gZ && null === pZ.particles && aZ < 32 && (pZ.particles = ZZ.createParticles(pZ.cosmetic ? Bf : jf, {
            pos: yZ
          }), aZ++), null !== pZ.particles && (pZ.particles.moveTo(yZ), pZ.particles.setEmitRate(NZ ? 12 : 0)), !NZ && null === pZ.particles && fZ - Math.max(pZ.lastMovingAt, pZ.markedAt) > 2e3 && this.drops.delete(GZ)
        }
      }
      dispose() {
        for (const fZ of this.drops.values()) {
          var ZZ;
          null === (ZZ = fZ.particles) || void 0 === ZZ || ZZ.stop()
        }
        this.drops.clear()
      }
    }
    const aQ = new Set;

    function sQ() {
      let ZZ;
      const fZ = new QQ;
      return {
        onCreate(fZ) {
          ZZ = fZ
        },
        onReceivedMessageFromServer(QZ, aZ) {
          if (QZ === Tf) fZ.zC(ZZ, aZ);
          else if (QZ === Rf) {
            const ZZ = aZ,
              fZ = `${ZZ.id}|${ZZ.value}`;
            aQ.has(fZ) || (aQ.add(fZ), (0, mf.g)({
              id: ZZ.id,
              value: ZZ.value
            }))
          }
        },
        oC() {
          fZ.oC(ZZ)
        },
        onClose() {
          fZ.dispose()
        }
      }
    }
    var GQ = QZ(65982),
      pQ = QZ(43118);
    const yQ = "worldBuilderSelection";
    var rQ = QZ(65992),
      NQ = QZ(66001);
    const gQ = .06,
      IQ = .02,
      CQ = {
        rgb: [1, 1, 1],
        alpha: .8,
        onTop: !0
      },
      KQ = {
        rgb: [1, 1, 1],
        alpha: .06
      },
      vQ = (rQ.h + IQ) / rQ.h,
      uQ = (0, rQ.b)().map((ZZ => {
        let [fZ, QZ, aZ, sZ, GZ, pZ] = ZZ;
        return [fZ * vQ, QZ * vQ, aZ * vQ, sZ * vQ, GZ * vQ, pZ * vQ]
      })),
      qQ = [{
        rgb: [1, .45, .35],
        alpha: rQ.i
      }, {
        rgb: [.35, .65, 1],
        alpha: rQ.i
      }];

    function zQ() {
      let ZZ, fZ = [];
      const QZ = [null, null];

      function sZ(fZ, aZ) {
        const sZ = QZ[fZ];
        null !== sZ ? ZZ.setGameMesh(sZ, aZ ? {
          anchor: aZ,
          visible: !0
        } : {
          visible: !1
        }) : aZ && (QZ[fZ] = (0, NQ.s)(ZZ, uQ, qQ[fZ], aZ))
      }
      return {
        onCreate(fZ) {
          ZZ = fZ
        },
        onReceivedMessageFromServer(QZ, GZ) {
          QZ === yQ && function(QZ) {
            let [GZ, pZ] = QZ;
            for (const aZ of fZ) ZZ.disposeGameMesh(aZ);
            if (fZ = [], GZ && pZ) {
              const {
                low: QZ,
                high: sZ
              } = (0, aZ.Ob)(GZ, pZ), yZ = [sZ[0] + 1, sZ[1] + 1, sZ[2] + 1], rZ = [(QZ[0] + yZ[0]) / 2, (QZ[1] + yZ[1]) / 2, (QZ[2] + yZ[2]) / 2], NZ = [yZ[0] - QZ[0] + 2 * IQ, yZ[1] - QZ[1] + 2 * IQ, yZ[2] - QZ[2] + 2 * IQ];
              fZ = [(0, NQ.p)(ZZ, [
                [rZ, NZ]
              ], KQ), (0, NQ.p)(ZZ, (0, NQ.u)(QZ, yZ, gQ), CQ)]
            }
            sZ(0, GZ), sZ(1, (0, pQ.g)(GZ, pZ) ? null : pZ)
          }(GZ)
        }
      }
    }

    function hQ(ZZ, fZ, QZ, aZ) {
      return {
        cosmeticCompanions: If(),
        dialogue: nZ(aZ.localPlayerId),
        fishing: zZ(aZ.localPlayerId),
        furnaceSmoke: HZ(),
        glassCrouchTip: Ff(aZ.localPlayerId),
        ironChest: sZ(),
        lavaParticles: (0, GQ.d)(aZ.localPlayerId),
        localBlockBroken: (0, Cf.d)(),
        magnetLoot: sQ(),
        worldBuilderSelection: zQ()
      }
    }

    function oQ(ZZ, fZ) {
      for (const sZ of [ZZ, ...null !== fZ && void 0 !== fZ ? fZ : []]) try {
        var QZ;
        null === sZ || void 0 === sZ || null === (QZ = sZ.onClose) || void 0 === QZ || QZ.call(sZ)
      } catch (aZ) {
        console.error("Error in client onClose callback", aZ)
      }
    }
  },
  66001: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => rZ,
      f: () => pZ,
      h: () => yZ,
      l: () => NZ,
      p: () => IZ,
      s: () => CZ,
      u: () => gZ
    });
    const aZ = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      sZ = [0, 1, 2, 0, 2, 3],
      GZ = [4, 5];

    function pZ(ZZ, fZ, QZ, aZ, sZ) {
      for (let pZ = 0; pZ < 6; pZ++) GZ.includes(pZ) === sZ && KZ(ZZ, fZ, QZ, aZ, pZ)
    }

    function yZ(ZZ, fZ, QZ, aZ) {
      for (let sZ = 0; sZ < 6; sZ++) KZ(ZZ, fZ, QZ, aZ, sZ)
    }

    function rZ(ZZ, fZ, QZ, aZ, sZ) {
      for (let GZ = 0; GZ < 3; GZ++) {
        const [pZ, rZ] = [(GZ + 1) % 3, (GZ + 2) % 3];
        for (const NZ of [-1, 1])
          for (const gZ of [-1, 1]) {
            const IZ = [QZ[0], QZ[1], QZ[2]];
            IZ[pZ] += NZ * aZ[pZ] / 2, IZ[rZ] += gZ * aZ[rZ] / 2;
            const CZ = [sZ, sZ, sZ];
            CZ[GZ] = aZ[GZ] + sZ, yZ(ZZ, fZ, IZ, CZ)
          }
      }
    }

    function NZ(ZZ, fZ, QZ, GZ, pZ) {
      for (let yZ = 0; yZ < 6; yZ++)
        for (const rZ of [0, 1]) {
          const [NZ, gZ, IZ] = [rZ + 2, rZ + 1, (rZ + 3) % 4], CZ = ZZ.length / 3;
          for (const [fZ, sZ] of [
              [rZ, gZ],
              [NZ, gZ],
              [NZ, IZ],
              [rZ, IZ]
            ])
            for (let rZ = 0; rZ < 3; rZ++) {
              const NZ = aZ[3 * (4 * yZ + fZ) + rZ],
                gZ = aZ[3 * (4 * yZ + sZ) + rZ];
              ZZ.push((NZ + (gZ - NZ) * pZ) * GZ / 2 + QZ[rZ])
            }
          for (const ZZ of sZ) fZ.push(CZ + ZZ)
        }
    }

    function gZ(ZZ, fZ, QZ) {
      const aZ = [fZ[0] - ZZ[0], fZ[1] - ZZ[1], fZ[2] - ZZ[2]],
        sZ = [(ZZ[0] + fZ[0]) / 2, (ZZ[1] + fZ[1]) / 2, (ZZ[2] + fZ[2]) / 2],
        GZ = [];
      for (let pZ = 0; pZ < 3; pZ++) {
        const yZ = (pZ + 1) % 3,
          rZ = (pZ + 2) % 3;
        for (const NZ of [ZZ[yZ], fZ[yZ]])
          for (const gZ of [ZZ[rZ], fZ[rZ]]) {
            const ZZ = [0, 0, 0],
              fZ = [QZ, QZ, QZ];
            ZZ[pZ] = sZ[pZ], fZ[pZ] = aZ[pZ] + QZ, ZZ[yZ] = NZ, ZZ[rZ] = gZ, GZ.push([ZZ, fZ])
          }
      }
      return GZ
    }

    function IZ(ZZ, fZ, QZ) {
      const aZ = fZ[0][0],
        sZ = [],
        GZ = [];
      for (const [pZ, rZ] of fZ) yZ(sZ, GZ, [pZ[0] - aZ[0], pZ[1] - aZ[1], pZ[2] - aZ[2]], rZ);
      return ZZ.createGameMesh({
        positions: sZ,
        indices: GZ
      }, QZ, aZ)
    }

    function CZ(ZZ, fZ, QZ, aZ) {
      const sZ = [],
        GZ = [];
      for (const [pZ, rZ, NZ, gZ, IZ, CZ] of fZ) yZ(sZ, GZ, [gZ + .5, IZ + .5, CZ + .5], [pZ, rZ, NZ]);
      return ZZ.createGameMesh({
        positions: sZ,
        indices: GZ
      }, QZ, aZ)
    }

    function KZ(ZZ, fZ, QZ, GZ, pZ) {
      let [yZ, rZ, NZ] = QZ, [gZ, IZ, CZ] = GZ;
      const KZ = ZZ.length / 3;
      for (let sZ = 4 * pZ; sZ < 4 * pZ + 4; sZ++) ZZ.push(aZ[3 * sZ] * gZ / 2 + yZ, aZ[3 * sZ + 1] * IZ / 2 + rZ, aZ[3 * sZ + 2] * CZ / 2 + NZ);
      for (const aZ of sZ) fZ.push(KZ + aZ)
    }
  },
  13353: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => GZ,
      h: () => sZ
    });
    var aZ = QZ(23);
    const sZ = "localBlockBroken";

    function GZ() {
      return {
        onPlayerChangeBlock(ZZ, fZ, QZ, GZ, pZ, yZ) {
          "Air" === yZ && aZ.l.jI(sZ)
        }
      }
    }
  },
  43118: (ZZ, fZ, QZ) => {
    function aZ(ZZ, fZ) {
      return null === ZZ || null === fZ ? ZZ === fZ : ZZ[0] === fZ[0] && ZZ[1] === fZ[1] && ZZ[2] === fZ[2]
    }

    function sZ(ZZ) {
      return [ZZ[0] + .5, ZZ[1] + .5, ZZ[2] + .5]
    }
    QZ.d(fZ, {
      c: () => sZ,
      g: () => aZ
    })
  },
  65976: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      C: () => nZ,
      e: () => KZ,
      h: () => IZ,
      j: () => CZ,
      k: () => vZ,
      m: () => qZ,
      p: () => uZ,
      q: () => zZ,
      u: () => hZ,
      w: () => gZ,
      z: () => oZ
    });
    var aZ = QZ(10264),
      sZ = QZ(10352),
      GZ = QZ(10360),
      pZ = QZ(10365);
    let yZ;

    function rZ(ZZ, fZ, QZ) {
      return 64 * (ZZ - 1 + Number(ZZ === GZ.o && void 0 !== QZ && (0, GZ.Z)(fZ, QZ))) + fZ
    }

    function NZ() {
      if (yZ) return yZ;
      let ZZ = 0;
      for (const sZ of Object.keys(aZ.j)) ZZ = Math.max(ZZ, aZ.j[sZ].id);
      const fZ = {
          rootOf: new Uint16Array(ZZ + 1),
          maskOf: new Int8Array(ZZ + 1).fill(-1),
          variants: new Map,
          joinableOf: new Uint8Array(ZZ + 1),
          fixedOf: new Uint8Array(ZZ + 1),
          paneAxisOf: new Uint8Array(ZZ + 1),
          paneRootOf: new Uint16Array(ZZ + 1),
          paneArmsOf: new Uint8Array(ZZ + 1),
          paneSheetOf: new Uint8Array(ZZ + 1),
          paneVariants: new Map,
          lookOf: new Uint16Array(ZZ + 1)
        },
        QZ = (ZZ, QZ, sZ, pZ, yZ, NZ, gZ) => {
          const IZ = (0, aZ.k)(yZ);
          fZ.paneAxisOf[IZ] = sZ, fZ.paneRootOf[IZ] = ZZ, sZ === GZ.o && (fZ.paneArmsOf[IZ] = pZ & GZ.d), fZ.paneSheetOf[IZ] = null !== gZ && void 0 !== gZ ? gZ : 0, fZ.lookOf[IZ] = QZ, NZ && (fZ.rootOf[IZ] = ZZ, fZ.maskOf[IZ] = pZ, fZ.joinableOf[IZ] = sZ === GZ.o ? 0 : (0, GZ.I)(sZ));
          let CZ = fZ.paneVariants.get(ZZ);
          CZ || (CZ = [], fZ.paneVariants.set(ZZ, CZ)), CZ[rZ(sZ, pZ, gZ)] = IZ
        },
        NZ = (ZZ, fZ, aZ, sZ, pZ) => {
          const yZ = (0, GZ.K)(aZ);
          for (const rZ of (0, GZ.$)(aZ) ? [yZ, (0, GZ.db)(yZ)] : [(0, GZ.F)(aZ)]) QZ(ZZ, fZ, GZ.o, aZ, (0, GZ.W)(sZ, GZ.o, aZ, rZ), pZ, rZ)
        };
      for (const pZ of Object.keys(aZ.j)) {
        const ZZ = aZ.j[pZ];
        if (Number.isNaN(Number(pZ)) && "" === ZZ.meta.metaStr)
          if ((0, sZ.w)(pZ, aZ.j)) {
            const yZ = [];
            for (let QZ = 0; QZ <= sZ.e; QZ++) {
              const GZ = (0, aZ.k)((0, sZ.v)(pZ, QZ));
              yZ.push(GZ), fZ.rootOf[GZ] = ZZ.id, fZ.maskOf[GZ] = QZ, fZ.joinableOf[GZ] = sZ.e, GZ !== ZZ.id && 0 !== QZ && (fZ.lookOf[GZ] = ZZ.id)
            }
            fZ.variants.set(ZZ.id, yZ);
            const rZ = (0, aZ.k)((0, GZ.P)(pZ), !0);
            if (null !== rZ) {
              for (const fZ of [GZ.i, GZ.f])
                for (const aZ of (0, GZ.O)(fZ)) QZ(rZ, ZZ.id, fZ, aZ, (0, GZ.W)((0, GZ.P)(pZ), fZ, aZ), !0, fZ);
              for (const fZ of GZ.m)
                for (const QZ of GZ.t) NZ(rZ, ZZ.id, fZ | QZ, (0, GZ.P)(pZ), !0)
            }
          } else if ((0, GZ.cb)(pZ)) {
          const fZ = (0, GZ.P)(pZ),
            sZ = (0, aZ.k)(fZ, !0);
          if (null !== sZ) {
            for (const aZ of [GZ.i, GZ.f]) QZ(sZ, ZZ.id, aZ, 0, (0, GZ.hb)(fZ, aZ), !1, aZ);
            for (const QZ of GZ.m) NZ(sZ, ZZ.id, QZ, fZ, !1)
          }
        }
      }
      for (const GZ of Object.keys(aZ.j)) {
        var gZ;
        const ZZ = aZ.j[GZ];
        if (!Number.isNaN(Number(GZ)) || !0 !== ZZ.connectedTexture || !((0, pZ.w)(GZ) in aZ.j)) continue;
        const QZ = (0, pZ.p)(null !== (gZ = ZZ.texturePerSide) && void 0 !== gZ ? gZ : []),
          yZ = [];
        for (let rZ = 0; rZ < 16; rZ++) {
          const NZ = (0, pZ.s)(QZ, rZ),
            gZ = (0, aZ.k)((0, pZ.y)(GZ, NZ, QZ));
          yZ[NZ] = gZ, fZ.rootOf[gZ] = ZZ.id, fZ.maskOf[gZ] = NZ, fZ.joinableOf[gZ] = sZ.e & ~QZ, fZ.fixedOf[gZ] = QZ
        }
        fZ.variants.set(ZZ.id, yZ)
      }
      return yZ = fZ, fZ
    }

    function gZ(ZZ) {
      return NZ().rootOf[ZZ] || void 0
    }

    function IZ(ZZ) {
      var fZ;
      return null !== (fZ = NZ().maskOf[ZZ]) && void 0 !== fZ ? fZ : -1
    }

    function CZ(ZZ) {
      var fZ;
      return null !== (fZ = NZ().joinableOf[ZZ]) && void 0 !== fZ ? fZ : 0
    }

    function KZ(ZZ) {
      var fZ;
      return null !== (fZ = NZ().fixedOf[ZZ]) && void 0 !== fZ ? fZ : 0
    }

    function vZ(ZZ) {
      var fZ;
      return null !== (fZ = NZ().paneAxisOf[ZZ]) && void 0 !== fZ ? fZ : 0
    }

    function uZ(ZZ) {
      return NZ().paneRootOf[ZZ] || void 0
    }

    function qZ(ZZ) {
      var fZ;
      return null !== (fZ = NZ().paneArmsOf[ZZ]) && void 0 !== fZ ? fZ : 0
    }

    function zZ(ZZ) {
      return NZ().paneSheetOf[ZZ] || void 0
    }

    function hZ(ZZ, fZ, QZ, aZ) {
      var sZ;
      if (fZ === GZ.o && (0, GZ.$)(QZ) && void 0 === aZ) throw new Error(`The L of ${ZZ} with joins ${QZ} needs its sheet`);
      const pZ = 0 === (QZ & ~(fZ === GZ.o ? 63 : (0, GZ.I)(fZ))) ? null === (sZ = NZ().paneVariants.get(ZZ)) || void 0 === sZ ? void 0 : sZ[rZ(fZ, QZ, aZ)] : void 0;
      if (void 0 === pZ) throw new Error(`No glass pane variant of ${ZZ} across ${fZ} with joins ${QZ}`);
      return pZ
    }

    function oZ(ZZ, fZ) {
      const QZ = gZ(ZZ),
        aZ = vZ(ZZ);
      if (void 0 === QZ) throw new Error(`${ZZ} is no connected glass`);
      return 0 === aZ ? function(ZZ, fZ) {
        var QZ;
        const aZ = null === (QZ = NZ().variants.get(ZZ)) || void 0 === QZ ? void 0 : QZ[fZ];
        if (void 0 === aZ) throw new Error(`No connected glass variant of ${ZZ} with joins ${fZ}`);
        return aZ
      }(QZ, fZ) : hZ(QZ, aZ, fZ, zZ(ZZ))
    }

    function nZ(ZZ, fZ) {
      const QZ = gZ(ZZ),
        aZ = vZ(ZZ);
      return void 0 !== QZ && aZ !== GZ.o && gZ(fZ) === QZ && vZ(fZ) === aZ
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);