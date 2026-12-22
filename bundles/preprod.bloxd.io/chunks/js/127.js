export const id = 127;
export const ids = [127];
export const modules = {
  7837: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => wk,
      c: () => ak
    });
    var Qk = Gk(7842),
      hk = Gk(439);
    const ck = 120,
      xk = 260,
      Hk = 1.15,
      Jk = 1.2,
      dk = 2,
      Zk = 1.08,
      jk = .8,
      Mk = .95,
      nk = 8,
      ek = "[\"')\\]\u300d\u300f\uff09]*",
      Xk = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${ek}$`),
      Uk = new RegExp(`[?\uff1f]${ek}$`),
      gk = new RegExp(`[!\uff01]${ek}$`),
      lk = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      pk = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      qk = new RegExp(`[${pk}]`),
      Ck = new RegExp(`[${pk}]|[^${pk}]+`, "g"),
      Rk = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function Pk(kk) {
      let mk = 2166136261;
      for (let Gk = 0; Gk < kk.length; Gk++) mk ^= kk.charCodeAt(Gk), mk = Math.imul(mk, 16777619);
      return (mk >>> 0) / 4294967295 * 2 - 1
    }

    function Lk(kk) {
      var mk;
      if (qk.test(kk)) return 1;
      const Gk = kk.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        Qk = Gk.replace(/[^0-9]/g, "");
      if (Qk.length > 0 && !/\p{L}/u.test(Gk)) return Math.min(Qk.length, 4);
      const hk = null !== (mk = Gk.match(Rk)) && void 0 !== mk ? mk : [];
      if (0 === hk.length) {
        var ck, xk;
        const kk = null !== (ck = null === (xk = Gk.match(/\p{L}/gu)) || void 0 === xk ? void 0 : xk.length) && void 0 !== ck ? ck : 0;
        return 0 === kk ? 0 : Math.min(Math.max(1, Math.round(kk / 2.5)), nk)
      }
      const Hk = Gk.replace(/[^\p{L}]/gu, ""),
        Jk = hk.length > 1 && "e" === hk.at(-1) && Hk.endsWith("e") && !Hk.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(kk.replace(/[^\p{L}]/gu, ""));
      return Math.min(hk.length - (Jk ? 1 : 0), nk)
    }

    function ik(kk) {
      return kk.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function Ik(kk) {
      const mk = kk.replace(/[^\p{L}]/gu, "");
      return mk.length >= 2 && mk === mk.toUpperCase() && mk !== mk.toLowerCase()
    }

    function Tk(kk, mk) {
      var Gk;
      const nk = mk && (0, Qk.k)(mk),
        ek = null !== (Gk = null === nk || void 0 === nk ? void 0 : nk.syllableMs) && void 0 !== Gk ? Gk : Qk.d,
        pk = function(kk) {
          const mk = [];
          for (const Qk of (0, hk.zc)(kk))
            if ("string" === typeof Qk)
              for (const kk of Qk.split(/(\s+)/)) {
                if ("" === kk) continue;
                if (/^\s+$/.test(kk)) {
                  mk.push({
                    kind: "space",
                    text: kk
                  });
                  continue
                }
                if (!qk.test(kk)) {
                  mk.push({
                    kind: "word",
                    text: kk,
                    delayMs: 0
                  });
                  continue
                }
                let Qk = !0;
                for (const hk of null !== (Gk = kk.match(Ck)) && void 0 !== Gk ? Gk : []) {
                  var Gk;
                  const kk = mk.at(-1);
                  Qk || "word" !== (null === kk || void 0 === kk ? void 0 : kk.kind) || qk.test(hk) || /[\p{L}\p{N}]/u.test(hk) ? (Qk || mk.push({
                    kind: "space",
                    text: "\u200b"
                  }), mk.push({
                    kind: "word",
                    text: hk,
                    delayMs: 0
                  }), Qk = !1) : kk.text += hk
                }
              } else mk.push({
                kind: "icon",
                text: Qk.icon,
                delayMs: 0
              });
          return mk
        }(kk),
        Rk = [];
      let Tk = [];
      for (const Qk of pk) "space" !== Qk.kind && (Tk.push(Qk), Xk.test(Qk.text) && (Rk.push(Tk), Tk = []));
      Rk.push(Tk);
      const vk = [];
      let Sk = 0;
      for (const Qk of Rk) {
        var uk, Dk;
        const kk = null !== (uk = null === (Dk = Qk.at(-1)) || void 0 === Dk ? void 0 : Dk.text) && void 0 !== uk ? uk : "",
          mk = Uk.test(kk),
          Gk = gk.test(kk),
          hk = Qk.map((kk => "word" === kk.kind ? Lk(kk.text) : 1)),
          pk = hk.findLastIndex((kk => kk > 0));
        for (const [Uk, gk] of Qk.entries()) {
          const kk = "word" === gk.kind,
            Qk = hk[Uk];
          gk.delayMs = Sk;
          for (let hk = 0; nk && hk < Qk; hk++) {
            const {
              intonation: ck
            } = nk;
            let xk = pk > 0 ? -ck.declineSemitones * (Uk / pk) : 0;
            xk += Pk(`${ik(gk.text)}|${hk}`) * ck.variationSemitones;
            const Xk = Math.min(1, ck.variationSemitones);
            let lk = nk.glideSemitones,
              qk = 1;
            Gk && (xk += ck.exclaimLiftSemitones, qk *= Hk), mk && Uk === pk && (xk += ck.questionRiseSemitones * (Qk > 1 ? .5 + .5 * hk / (Qk - 1) : 1), hk === Qk - 1 && (lk = Math.abs(lk) + ck.questionRiseSemitones / 2)), kk && Ik(gk.text) && (xk += dk * Xk, qk *= Jk), Qk > 1 && 0 === hk && (xk += jk * Xk, qk *= Zk), vk.push({
              atMs: Sk + hk * ek,
              semitones: xk,
              glideSemitones: lk,
              durationMs: hk < Qk - 1 ? Math.min(nk.durationMs, ek * Mk) : nk.durationMs,
              level: qk
            })
          }
          Sk += Qk * ek + (Xk.test(gk.text) ? xk : lk.test(gk.text) ? ck : 0)
        }
      }
      return {
        pieces: pk.map((kk => "space" === kk.kind ? kk : "icon" === kk.kind ? {
          kind: "icon",
          icon: kk.text,
          delayMs: kk.delayMs
        } : {
          kind: "word",
          text: kk.text,
          delayMs: kk.delayMs
        })),
        blips: vk
      }
    }
    var vk = Gk(1424),
      Sk = Gk(1480),
      uk = Gk(2581);

    function Dk(kk) {
      if ("string" === typeof kk) return kk;
      const mk = Sk.e.get().getCurrentLanguageCode();
      return (0, vk.t)(mk, kk.translationKey, (0, vk.q)(kk.params, uk.d.shown))
    }

    function ak(kk) {
      const mk = void 0 === kk.voice ? null : (0, Qk.l)(kk.voice),
        Gk = mk && (0, Qk.k)(mk);
      return {
        plan: Tk(Dk(kk.line), Gk),
        synth: Gk
      }
    }

    function wk(kk) {
      const mk = [];
      let Gk = [];
      for (const [hk, ck] of kk.entries()) {
        var Qk;
        "space" === ck.kind && (" " !== ck.text || "icon" !== (null === (Qk = kk[hk + 1]) || void 0 === Qk ? void 0 : Qk.kind)) ? (Gk.length > 0 && mk.push(Gk), mk.push([ck]), Gk = []) : Gk.push(ck)
      }
      return Gk.length > 0 && mk.push(Gk), mk
    }
  },
  65300: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => pm
    });
    var Qk = Gk(44186),
      hk = Gk(3922),
      ck = Gk(9868),
      xk = Gk(9761);
    const Hk = ck.l.map((kk => {
        const mk = (0, ck.k)(kk.source, kk.reach).map((kk => xk.g[kk].id)),
          Gk = "water" === kk.family;
        return Object.freeze({
          name: kk.kind,
          family: kk.family,
          reach: kk.reach,
          stepTicks: Gk ? 5 : 10,
          slopeDistance: Gk ? 4 : 2,
          sourceId: xk.g[kk.source].id,
          fallingId: xk.g[(0, ck.h)(kk.source)].id,
          flowingIds: Object.freeze(mk),
          makesSources: "placedWater" === kk.kind,
          stillId: xk.g[kk.still].id
        })
      })),
      Jk = new Map;
    for (const qm of Hk) Jk.set(qm.sourceId, Object.freeze({
      kind: qm,
      state: "source",
      distance: 0
    })), Jk.set(qm.fallingId, Object.freeze({
      kind: qm,
      state: "falling",
      distance: 0
    })), qm.flowingIds.forEach(((kk, mk) => {
      Jk.set(kk, Object.freeze({
        kind: qm,
        state: "flowing",
        distance: mk + 1
      }))
    }));
    const dk = new Uint8Array(65536);
    for (const [qm, Cm] of Jk) dk[qm] = "source" === Cm.state ? 1 : 2;
    const Zk = new Map;
    for (const qm of Hk) Zk.set(qm.stillId, qm.family);
    xk.g.Obsidian.id, xk.g["Messy Stone"].id;

    function jk(kk, mk) {
      return mk && "water" === kk ? 2 : 0
    }

    function Mk() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nk() + 1,
        mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ck.e,
        Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ck.b;
      const Qk = new Uint8Array(kk);
      for (const ck of Hk) {
        const xk = ("water" === ck.family ? 1 : 2) << 4,
          Hk = mk && "water" === ck.family ? 128 : 0,
          dk = xk | Hk | jk(ck.family, mk);
        for (const mk of [ck.stillId, ck.sourceId]) mk < kk && (Qk[mk] = dk);
        for (const mk of [ck.fallingId, ...ck.flowingIds]) mk < kk && (Qk[mk] = Gk ? xk | Hk | 64 | ("flowing" !== (hk = Jk.get(mk)).state ? 0 : 2 + Math.round(12 * hk.distance / hk.kind.reach)) : dk)
      }
      var hk;
      return Qk
    }

    function nk() {
      let kk = 0;
      for (const mk of Hk) kk = Math.max(kk, mk.stillId, mk.sourceId, mk.fallingId, ...mk.flowingIds);
      return kk
    }
    var ek = Gk(65289),
      Xk = Gk(45244);
    class Uk {
      constructor() {
        this.bounds = new Int32Array(6 * Xk.j), this.next = new Float64Array(4 * Xk.j), this.sent = new Float64Array(4 * Xk.j), this.VY = 0, this.midX = 0, this.midY = 0, this.midZ = 0
      }
      Vj(kk, mk, Gk, Qk, hk) {
        this.midX = kk + Qk / 2, this.midY = mk + hk / 2, this.midZ = Gk + Qk / 2;
        const ck = this.bounds;
        for (let xk = 0; xk < ck.length; xk += 6) ck[xk] = ck[xk + 1] = ck[xk + 2] = 2147483647, ck[xk + 3] = ck[xk + 4] = ck[xk + 5] = -2147483648
      }
      add(kk, mk, Gk, Qk) {
        const hk = (kk >= this.midX ? 1 : 0) | (Gk >= this.midY ? 2 : 0) | (Qk >= this.midZ ? 4 : 0),
          ck = this.bounds,
          xk = 6 * hk;
        ck[xk] = Math.min(ck[xk], kk), ck[xk + 1] = Math.min(ck[xk + 1], mk), ck[xk + 2] = Math.min(ck[xk + 2], Qk), ck[xk + 3] = Math.max(ck[xk + 3], kk), ck[xk + 4] = Math.max(ck[xk + 4], Gk), ck[xk + 5] = Math.max(ck[xk + 5], Qk)
      }
      finish(kk) {
        const mk = this.bounds,
          Gk = this.next;
        Gk.fill(0);
        let Qk = 0;
        for (let hk = 0; hk < mk.length; hk += 6) {
          if (mk[hk] > mk[hk + 3]) continue;
          const kk = mk[hk + 3] + 1 - mk[hk],
            ck = mk[hk + 4] + 1 - mk[hk + 1],
            xk = mk[hk + 5] + 1 - mk[hk + 2],
            Hk = 4 * Qk;
          Gk[Hk] = mk[hk] + kk / 2, Gk[Hk + 1] = mk[hk + 1] + ck / 2, Gk[Hk + 2] = mk[hk + 2] + xk / 2, Gk[Hk + 3] = Math.sqrt(kk * kk + ck * ck + xk * xk) / 2 + 8, Qk++
        }
        this.send(kk, Qk)
      }
      clear(kk) {
        this.next.fill(0), this.send(kk, 0)
      }
      send(kk, mk) {
        const {
          next: Gk,
          sent: Qk
        } = this;
        let hk = mk === this.VY;
        for (let ck = 0; hk && ck < Gk.length; ck++) hk = Gk[ck] === Qk[ck];
        hk || (Qk.set(Gk), this.VY = mk, kk.setLavaLights(Qk, mk))
      }
    }
    var gk = Gk(65305);
    const lk = 16,
      pk = Math.sqrt(16 / 24),
      qk = .05,
      Ck = [
        [240, 110, 32],
        [232, 98, 26]
      ],
      Rk = {
        power: [0, 0],
        lift: 0,
        spread: 0,
        count: 1,
        blendMode: hk.e.Standard,
        soft: !1
      },
      Pk = {
        colours: Ck,
        alpha: 1,
        size: [.08, .09],
        life: [2, 2],
        ...Rk,
        hold: .95
      },
      Lk = {
        ...Pk,
        life: [pk, pk],
        lift: -24,
        hold: .7
      };

    function ik(kk) {
      return Math.sqrt(2 * (kk / 4 - qk) / 24)
    }

    function Ik(kk) {
      const mk = xk.g[kk];
      return 0 !== kk && !mk.model && !mk.CM && !mk.transTex
    }
    const Tk = [(0, ek.j)(0, ...Ck), (0, ek.j)(.35, [228, 92, 24], [220, 84, 22]), (0, ek.j)(.85, [206, 70, 18], [198, 64, 16]), (0, ek.j)(1, [196, 62, 16], [188, 56, 14])],
      vk = {
        ...Rk,
        ramp: Tk,
        size: [.09, .12],
        life: [.8, 1.4],
        shrinkFrom: .82
      },
      Sk = [0, 0, 0];
    var uk = function(kk) {
      return kk[kk.Free = 0] = "Free", kk[kk.Hanging = 1] = "Hanging", kk[kk.Falling = 2] = "Falling", kk
    }(uk || {});

    function Dk() {
      return {
        xs: new Int32Array(lk),
        ys: new Int32Array(lk),
        zs: new Int32Array(lk),
        ceilings: new Uint16Array(lk)
      }
    }
    class ak {
      constructor(kk, mk) {
        this.lava = kk, this.fluidColumn = mk, this.hang = new ek.h(Pk, 4, Sk), this.land = new ek.h(vk, 4, Sk), this.falls = Array.from({
          length: 33
        }, ((kk, mk) => new ek.h(function(kk) {
          if (0 === kk) return Lk;
          const mk = ik(kk) + .05;
          return {
            ...Lk,
            life: [mk, mk],
            hold: .9
          }
        }(mk), 4, Sk))), this.live = Dk(), this.count = 0, this.next = Dk(), this.seen = 0, this.budget = 0, this.drips = Array.from({
          length: 4
        }, (() => ({
          phase: uk.Free,
          timer: 0,
          at: [0, 0, 0],
          drop: 0,
          speck: !1
        }))), this.active = 0, this.at = [0, 0, 0]
      }
      get spotCount() {
        return this.count
      }
      beginSweep() {
        this.seen = 0
      }
      consider(kk, mk, Gk, Qk) {
        let hk = Gk;
        for (; hk > Gk - 2 + 1 && this.lava[kk.getBlockId(mk, hk - 1, Qk)];) hk--;
        const ck = hk - 1,
          xk = kk.getBlockId(mk, ck, Qk);
        if (!(0, gk.e)(xk) || !this.dripsUnder(kk, mk, ck, Qk)) return;
        this.seen++;
        const Hk = this.seen <= lk ? this.seen - 1 : Math.floor(Math.random() * this.seen);
        if (Hk < lk) {
          const kk = this.next;
          kk.xs[Hk] = mk, kk.ys[Hk] = ck, kk.zs[Hk] = Qk, kk.ceilings[Hk] = xk
        }
      }
      endSweep() {
        this.count = Math.min(this.seen, lk);
        const kk = this.next;
        this.next = this.live, this.live = kk
      }
      update(kk, mk, Gk) {
        this.active > 0 && this.step(kk, mk, Gk), 0 !== this.count ? (this.budget = Math.min(this.budget + Math.min(this.count / 20, 1) * mk, 1), this.budget >= 1 && this.active < 4 && this.start(kk, Gk) && this.budget--) : this.budget = 0
      }
      reset() {
        this.count = 0, this.budget = 0;
        for (const kk of this.drips) kk.phase = uk.Free;
        this.active = 0, this.hang.dispose(), this.land.dispose();
        for (const kk of this.falls) kk.dispose()
      }
      dripsUnder(kk, mk, Gk, Qk) {
        return 0 === kk.getBlockId(mk, Gk - 1, Qk) && kk.isBlockInLoadedChunk(mk, Gk - 1, Qk)
      }
      start(kk, mk) {
        const Gk = Math.floor(Math.random() * this.count),
          Qk = this.live,
          hk = Qk.xs[Gk],
          ck = Qk.ys[Gk],
          Hk = Qk.zs[Gk];
        if (kk.getBlockId(hk, ck, Hk) !== Qk.ceilings[Gk] || !this.lava[kk.getBlockId(hk, ck + 1, Hk)] || !this.dripsUnder(kk, hk, ck, Hk)) return !1;
        const Jk = this.drips.find((kk => kk.phase === uk.Free)),
          dk = Jk.at;
        if (dk[0] = hk + .5 + .35 * (2 * Math.random() - 1), dk[1] = ck - qk, dk[2] = Hk + .5 + .35 * (2 * Math.random() - 1), !this.hang.emit(kk, dk, mk)) return !1;
        Jk.phase = uk.Hanging, Jk.timer = 2, Jk.drop = 0, Jk.speck = !1;
        let Zk = 0;
        for (let jk = ck - 2; jk > ck - 1 - 8; jk--) {
          const mk = kk.getBlockId(hk, jk, Hk);
          if (0 !== mk) {
            if (xk.g[mk].CM) {
              const Gk = !Ik(Zk) && mk < this.fluidColumn.length && kk.drawsLoweredFluidTops() ? 15 & this.fluidColumn[mk] : 0;
              Jk.drop = Math.ceil((16 * (ck - jk - 1) + Gk) / 4);
              break
            }
            if (kk.isSolidToPlayerBlockId(mk)) {
              Jk.speck = (0, gk.e)(mk), Jk.drop = 4 * (ck - jk - (Jk.speck ? 1 : 0));
              break
            }
            Zk = mk
          } else Zk = mk
        }
        return this.active++, !0
      }
      step(kk, mk, Gk) {
        for (const Qk of this.drips) {
          if (Qk.phase === uk.Free) continue;
          if (Qk.timer -= mk, Qk.timer > 0) continue;
          if (Qk.phase === uk.Hanging) {
            this.falls[Qk.drop].emit(kk, Qk.at, Gk) && (Qk.phase = uk.Falling, Qk.timer = Qk.drop ? ik(Qk.drop) + .05 : pk);
            continue
          }
          const hk = this.at;
          hk[0] = Qk.at[0], hk[1] = Qk.at[1] + qk - Qk.drop / 4 + .03, hk[2] = Qk.at[2], Qk.speck && !this.land.emit(kk, hk, Gk) || (Qk.phase = uk.Free, this.active--)
        }
      }
    }
    class wk {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.marginMs = kk, this.in = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.fresh = !1
      }
      get isIn() {
        return this.in
      }
      update(kk, mk, Gk) {
        if (kk === this.in) return !1;
        if (this.in = kk, kk) {
          const kk = Gk - this.outSinceMs;
          return this.fresh = Number.isNaN(kk) || kk >= 1e3 - this.marginMs, this.inSinceMs = Gk, !1
        }
        const Qk = Gk - this.inSinceMs;
        this.outSinceMs = Gk;
        const hk = this.marginMs;
        return mk && Qk >= 250 - hk && (this.fresh || Qk >= 1500 - hk)
      }
      reset() {
        this.in = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.fresh = !1
      }
    }
    class Ek {
      constructor() {
        this.held = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.redip = !1, this.dryFromMs = 1 / 0
      }
      get isIn() {
        return this.held
      }
      get busy() {
        return this.held || this.inSinceMs !== 1 / 0
      }
      update(kk, mk, Gk) {
        return kk ? (this.outSinceMs = -1 / 0, this.redip && Gk - this.dryFromMs >= 1e3 && (this.redip = !1), this.dryFromMs = 1 / 0, !this.held && (this.inSinceMs === 1 / 0 && (this.inSinceMs = Gk), Gk - this.inSinceMs >= (this.redip ? 1e3 : 200) && (this.held = !0, this.redip = !1, !0))) : (this.inSinceMs = 1 / 0, this.held ? (this.outSinceMs === -1 / 0 && (this.outSinceMs = Gk), Gk - this.outSinceMs >= (mk ? 1e3 : 150) && (this.held = !1, !0)) : (this.dryFromMs === 1 / 0 && (this.dryFromMs = Gk), !1))
      }
      lift(kk) {
        this.reset(), this.redip = !0, this.dryFromMs = kk
      }
      reset() {
        this.held = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.redip = !1, this.dryFromMs = 1 / 0
      }
    }
    class Yk {
      constructor(kk, mk) {
        this.localPlayerId = kk, this.lava = mk, this.hold = new Ek, this.surface = new wk(100)
      }
      get isInside() {
        return this.hold.isIn
      }
      get busy() {
        return this.hold.busy
      }
      update(kk, mk) {
        const Gk = this.inLava(kk);
        if (this.surface.update(Gk, !0, mk) && this.hold.isIn) return this.hold.lift(mk), kk.setLavaMuffle(!1), !0;
        const Qk = !Gk && this.hold.isIn && kk.isAlive(this.localPlayerId) && this.bodyInLava(kk);
        return !!this.hold.update(Gk, Qk, mk) && (kk.setLavaMuffle(this.hold.isIn), !0)
      }
      reset(kk) {
        this.hold.isIn && kk.setLavaMuffle(!1), this.hold.reset(), this.surface.reset()
      }
      inLava(kk) {
        const mk = kk.getCameraPosition(),
          Gk = Math.floor(mk[0]),
          Qk = Math.floor(mk[1]),
          hk = Math.floor(mk[2]);
        return !!(Number.isFinite(Gk) && Number.isFinite(Qk) && Number.isFinite(hk)) && (0 !== this.lava[kk.getBlockId(Gk, Qk, hk)] && kk.isAlive(this.localPlayerId))
      }
      bodyInLava(kk) {
        const mk = kk.getPositionView(this.localPlayerId);
        if (!mk) return !1;
        const Gk = Math.floor(mk[0]),
          Qk = Math.floor(mk[1]),
          hk = Math.floor(mk[2]);
        return 0 !== this.lava[kk.getBlockId(Gk, Qk, hk)] || 0 !== this.lava[kk.getBlockId(Gk, Qk + 1, hk)]
      }
    }
    var Ok = Gk(906),
      Kk = Gk(13480),
      bk = Gk(27);
    const tk = [.5, .75],
      Bk = [.9, 1.1],
      Nk = Ok.f.Ze * Ok.f.playerEyeToHeightRatio;
    class Wk {
      constructor(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : zk;
        this.localPlayerId = kk, this.ambientLoops = mk, this.loops = [null, null], this.levels = [0, 0], this.volumeWatch = null, this.adWatch = null, this.placed = [
          [0, 0, 0],
          [0, 0, 0]
        ], this.ear = [0, 0, 0], this.upStretch = 1, this.downStretch = 1, this.nearest = [0, 0, 0], this.nearestSq = 1 / 0, this.nearestCell = [0, 0, 0], this.nearestId = 0, this.firstCell = [0, 0, 0], this.firstId = 0, this.secondCell = [0, 0, 0], this.secondId = 0, this.second = [0, 0, 0], this.popAt = [0, 0, 0], this.popSettings = {
          Ek: this.popAt,
          maxHearDist: 6,
          refDistance: 2
        }, this.loopsOn = !0, this.relevel = () => {
          var kk, mk;
          null === (kk = this.loops[0]) || void 0 === kk || kk.setRelativeVolume(this.levels[0]), null === (mk = this.loops[1]) || void 0 === mk || mk.setRelativeVolume(this.levels[1])
        }
      }
      beginSweep(kk, mk, Gk) {
        Fk(this.ear, kk[0], kk[1] + Nk, kk[2]), this.downStretch = Math.max(1, 9 / Math.max(this.ear[1] - mk, .001)), this.upStretch = Math.max(1, 9 / Math.max(Gk + 2 - this.ear[1], .001)), this.nearestSq = 1 / 0, this.loopsOn = this.ambientLoops()
      }
      offer(kk, mk, Gk, Qk) {
        if (!this.loopsOn) return;
        const hk = this.earSq(kk + .5, mk + 1, Gk + .5);
        hk < this.nearestSq && (this.nearestSq = hk, Fk(this.nearest, kk + .5, mk + 1, Gk + .5), Fk(this.nearestCell, kk, mk, Gk), this.nearestId = Qk)
      }
      endSweep(kk, mk, Gk, Qk) {
        const hk = this.nearestSq < 81;
        this.loopsOn && (hk || Qk) ? (hk || (Fk(this.nearest, this.ear[0], this.ear[1] - Nk, this.ear[2]), this.nearestId = -1), this.loops[1] && Ak(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[1]) < Ak(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[0]) && (this.loops.reverse(), this.placed.reverse(), this.levels.reverse(), yk(this.secondCell, this.firstCell), this.secondId = this.firstId, yk(this.second, this.placed[1])), this.place(kk, 0, this.nearest, Qk ? .6 : 0), yk(this.firstCell, this.nearestCell), this.firstId = this.nearestId, this.pickSecond(kk, mk, Gk) ? this.place(kk, 1, this.second) : this.stopLoop(1)) : this.stop()
      }
      pop(kk, mk) {
        var Gk;
        if (Ak(mk[0], mk[1], mk[2], this.ear) > 36) return;
        const Qk = (0, Kk.f)("lavaPop");
        Qk && (yk(this.popAt, mk), null === (Gk = kk.playSound(this.localPlayerId, Qk, fk(tk), fk(Bk), this.popSettings)) || void 0 === Gk || Gk.setPannerAttr(Vk))
      }
      loopAt(kk) {
        return this.loops[kk] ? this.placed[kk] : null
      }
      stop() {
        this.stopLoop(0), this.stopLoop(1), this.volumeWatch && (bk.l.unsubscribe(this.volumeWatch), this.volumeWatch = null), this.adWatch && (bk.l.unsubscribe(this.adWatch), this.adWatch = null)
      }
      pickSecond(kk, mk, Gk) {
        let {
          xs: Qk,
          ys: hk,
          zs: ck,
          blockIds: xk
        } = mk, Hk = -1, Jk = 81;
        for (let Xk = 0; Xk < Gk; Xk++) {
          const kk = Qk[Xk] + .5,
            mk = hk[Xk] + 1,
            Gk = ck[Xk] + .5;
          if (Ak(kk, mk, Gk, this.nearest) < 25) continue;
          const xk = this.earSq(kk, mk, Gk);
          xk < Jk && (Jk = xk, Hk = Xk)
        }
        const [dk, Zk, jk] = this.secondCell, [Mk, nk, ek] = this.second;
        return !!(this.loops[1] && kk.getBlockId(dk, Zk, jk) === this.secondId && 0 === kk.getBlockId(dk, Zk + 1, jk) && Ak(Mk, nk, ek, this.nearest) >= 25 && Math.sqrt(this.earSq(Mk, nk, ek)) < Math.min(9, Math.sqrt(Jk) + 2)) || !(Hk < 0) && (Fk(this.secondCell, Qk[Hk], hk[Hk], ck[Hk]), this.secondId = xk[Hk], Fk(this.second, Qk[Hk] + .5, hk[Hk] + 1, ck[Hk] + .5), !0)
      }
      place(kk, mk, Gk) {
        let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const hk = Math.sqrt(this.earSq(Gk[0], Gk[1], Gk[2])),
          ck = Math.max(0, Math.min(1, (9 - hk) / 5)),
          xk = Math.sqrt(Ak(Gk[0], Gk[1] + Nk, Gk[2], this.ear)),
          Hk = Math.max(Qk, .6 * ck * Math.min(1, 4 / xk));
        yk(this.placed[mk], Gk);
        const Jk = this.loops[mk];
        Jk ? Math.abs(Hk - this.levels[mk]) > .002 && (this.levels[mk] = Hk, Jk.setRelativeVolume(Hk)) : (this.levels[mk] = Hk, this.loops[mk] = kk.playSound(this.localPlayerId, "lavaNear", Hk, 1, void 0, !0), this.volumeWatch ??= bk.l.subscribe("appManagerUpdated|soundVolume", this.relevel), this.adWatch ??= bk.l.subscribe("appManagerUpdated|soundOnFromAd", this.relevel))
      }
      earSq(kk, mk, Gk) {
        const Qk = mk - this.ear[1];
        return (kk - this.ear[0]) ** 2 + (Qk * (Qk > 0 ? this.upStretch : this.downStretch)) ** 2 + (Gk - this.ear[2]) ** 2
      }
      stopLoop(kk) {
        var mk;
        null === (mk = this.loops[kk]) || void 0 === mk || mk.stop(), this.loops[kk] = null
      }
    }
    const Vk = {
      panningModel: "equalpower",
      refDistance: 2
    };

    function zk() {
      return !0
    }

    function Ak(kk, mk, Gk, Qk) {
      return (kk - Qk[0]) ** 2 + (mk - Qk[1]) ** 2 + (Gk - Qk[2]) ** 2
    }

    function yk(kk, mk) {
      kk[0] = mk[0], kk[1] = mk[1], kk[2] = mk[2]
    }

    function Fk(kk, mk, Gk, Qk) {
      kk[0] = mk, kk[1] = Gk, kk[2] = Qk
    }

    function fk(kk) {
      let [mk, Gk] = kk;
      return mk + Math.random() * (Gk - mk)
    }
    const rk = 17,
      sk = Math.ceil(4.25),
      km = 64,
      mm = 6 - .3 * Math.SQRT2,
      Gm = {
        colours: [
          [255, 205, 95],
          [255, 120, 35]
        ],
        alpha: 1,
        size: [.05, .09],
        life: [1.2, 2.2],
        power: [.5, 1],
        lift: -.1,
        spread: .3,
        count: 1,
        blendMode: hk.e.Add,
        soft: !1
      },
      Qm = {
        colours: [
          [255, 185, 60],
          [255, 85, 20]
        ],
        alpha: 1,
        size: [.06, .11],
        life: [.45, .8],
        power: [1.6, 2.6],
        lift: -9,
        spread: .55,
        count: 6,
        blendMode: hk.e.Add,
        soft: !1
      },
      hm = {
        colours: [
          [72, 66, 64],
          [46, 43, 43]
        ],
        alpha: [.35, .5],
        size: [.18, .3],
        life: [1.4, 2.2],
        power: [.35, .6],
        lift: .1,
        spread: .15,
        count: 1,
        blendMode: hk.e.Standard,
        soft: !1,
        texture: "pixel_puff_6"
      },
      cm = {
        ...hm,
        size: [.165, .3],
        life: [2.2, 3.4],
        power: [.3, .5],
        lift: .08,
        spread: .12
      },
      xm = [.45, 0, .45],
      Hm = [.04, 0, .04],
      Jm = [.08, 0, .08],
      dm = [.35, 0, .35];

    function Zm(kk, mk) {
      return Math.ceil((mk * kk.life[1] + 1) * kk.count)
    }
    const jm = Zm(Gm, 4),
      Mm = Zm(Qm, .5),
      nm = Zm(hm, .5),
      em = Zm(cm, .6);

    function Xm(kk, mk, Gk, Qk, hk, ck, xk) {
      kk.xs[mk] = Gk, kk.ys[mk] = Qk, kk.zs[mk] = hk, kk.blockIds[mk] = ck, kk.surfaceYs[mk] = xk
    }

    function Um() {
      return {
        xs: new Int32Array(km),
        ys: new Int32Array(km),
        zs: new Int32Array(km),
        blockIds: new Uint16Array(km),
        surfaceYs: new Float32Array(km)
      }
    }
    class gm {
      constructor(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.localPlayerId = kk, this.sounds = mk, this.lava = new Uint8Array(65536), this.fluidColumn = Mk(), this.embers = new ek.h(Gm, jm, xm), this.pops = new ek.h(Qm, Mm, Hm), this.popSmoke = new ek.h(hm, nm, Jm), this.smoke = new ek.h(cm, em, dm), this.drips = new ak(this.lava, this.fluidColumn), this.dripping = !1, this.drawsParticles = !0, this.live = Um(), this.count = 0, this.next = Um(), this.seen = 0, this.nearLive = Um(), this.nearCount = 0, this.nearNext = Um(), this.nearSeen = 0, this.lavaNear = !1, this.lavaSeen = !1, this.eye = void 0, this.ear = [0, 0, 0], this.feetY = 0, this.band = 4, this.x0 = 0, this.y0 = 0, this.z0 = 0, this.lastSweepMs = -1 / 0, this.ids = new Uint16Array(sk * rk), this.heights = new Int32Array(sk * rk), this.emberBudget = 0, this.popBudget = 0, this.smokeBudget = 0, this.frame = 0, this.centre = [0, 0, 0], this.lights = new Uk;
        for (const Gk of function(kk) {
            return Hk.filter((mk => mk.family === kk)).flatMap((kk => [kk.stillId, kk.sourceId, kk.fallingId, ...kk.flowingIds]))
          }("lava")) this.lava[Gk] = 1;
        this.eye = mk ? new Yk(kk, this.lava) : null
      }
      get sourceCount() {
        return this.count
      }
      drawNoParticles() {
        this.embers.hide(), this.pops.hide(), this.popSmoke.hide(), this.drawsParticles = !1, this.drips.reset(), this.smoke.hide()
      }
      onAfterRender(kk, mk) {
        this.frame++;
        const Gk = kk.particlesEnabled();
        if (!Gk && !this.sounds) return void this.reset(kk);
        const Qk = this.eye;
        Qk && (this.lavaNear || Qk.busy) && Qk.update(kk, performance.now()) && (this.lastSweepMs = -1 / 0);
        const hk = Gk && this.drawsParticles;
        if (this.dripping && !hk && this.drips.reset(), this.dripping = hk, this.band < 4) this.sweepBand(kk);
        else {
          const mk = performance.now();
          if (mk - this.lastSweepMs >= 500) {
            const Gk = kk.getPositionView(this.localPlayerId);
            if (!Gk) return void this.reset(kk);
            this.lastSweepMs = mk, this.startSweep(Gk), this.sweepBand(kk)
          }
        }
        const ck = Math.min(mk, 250) / 1e3;
        this.emit(kk, ck, Gk), hk && this.drips.update(kk, ck, this.frame)
      }
      dispose(kk) {
        this.embers.dispose(), this.pops.dispose(), this.popSmoke.dispose(), this.smoke.dispose(), this.reset(kk)
      }
      reset(kk) {
        var mk, Gk;
        this.lights.clear(kk), this.count = 0, this.nearCount = 0, this.band = 4, this.lastSweepMs = -1 / 0, this.emberBudget = 0, this.popBudget = 0, this.drips.reset(), this.smokeBudget = 0, this.lavaNear = !1, this.lavaSeen = !1, null === (mk = this.eye) || void 0 === mk || mk.reset(kk), null === (Gk = this.sounds) || void 0 === Gk || Gk.stop()
      }
      startSweep(kk) {
        var mk;
        this.x0 = Math.floor(kk[0]) - 8, this.y0 = Math.floor(kk[1]) - 5, this.z0 = Math.floor(kk[2]) - 8, this.seen = 0, this.nearSeen = 0, this.lavaSeen = !1, this.ear[0] = kk[0], this.ear[1] = kk[1] + Nk, this.ear[2] = kk[2], this.feetY = kk[1], this.band = 0, this.lights.Vj(this.x0, this.y0, this.z0, rk, 9), this.drips.beginSweep(), null === (mk = this.sounds) || void 0 === mk || mk.beginSweep(kk, this.y0, this.y0 + 5 + 3)
      }
      sweepBand(kk) {
        const {
          ids: mk,
          heights: Gk,
          next: Qk,
          nearNext: hk,
          ear: ck,
          x0: xk,
          y0: Hk
        } = this, Jk = this.z0 + this.band * sk, dk = Math.min(Jk + sk, this.z0 + rk), Zk = (dk - Jk) * rk;
        kk.readColumnTops(xk, Jk, xk + rk, dk, Hk, Hk + 9, this.lava, mk, Gk);
        const jk = kk.drawsLoweredFluidTops();
        for (let Uk = 0; Uk < Zk; Uk++) {
          var Mk;
          const dk = mk[Uk];
          if (0 === dk) continue;
          this.lavaSeen = !0;
          const Zk = xk + Uk % rk,
            nk = Gk[Uk],
            ek = Jk + Math.floor(Uk / rk);
          if (this.lights.add(Zk, Hk, nk, ek), this.dripping && this.drips.consider(kk, Zk, nk, ek), !kk.isBlockInLoadedChunk(Zk, nk + 1, ek) || 0 !== kk.getBlockId(Zk, nk + 1, ek)) continue;
          null === (Mk = this.sounds) || void 0 === Mk || Mk.offer(Zk, nk, ek, dk), this.seen++;
          const Xk = this.seen <= km ? this.seen - 1 : Math.floor(Math.random() * this.seen),
            gk = nk + 1 - (jk ? (15 & this.fluidColumn[dk]) / 16 : 0);
          Xk < km && Xm(Qk, Xk, Zk, nk, ek, dk, gk);
          const lk = Zk + .5 - ck[0],
            pk = ek + .5 - ck[2],
            qk = Math.max(Math.abs(gk - ck[1]), Math.abs(gk - this.feetY));
          if (lk * lk + qk * qk + pk * pk <= mm * mm) {
            this.nearSeen++;
            const kk = this.nearSeen <= km ? this.nearSeen - 1 : Math.floor(Math.random() * this.nearSeen);
            kk < km && Xm(hk, kk, Zk, nk, ek, dk, gk)
          }
        }
        var nk, ek, Xk;
        (this.band++, 4 === this.band) && (this.lights.finish(kk), this.lavaNear = this.lavaSeen, this.count = Math.min(this.seen, km), this.next = this.live, this.live = Qk, this.nearCount = Math.min(this.nearSeen, km), this.nearNext = this.nearLive, this.nearLive = hk, this.drips.endSweep(), null === (nk = this.sounds) || void 0 === nk || nk.endSweep(kk, Qk, this.count, null !== (ek = null === (Xk = this.eye) || void 0 === Xk ? void 0 : Xk.isInside) && void 0 !== ek && ek))
      }
      emit(kk, mk, Gk) {
        const Qk = this.count;
        if (0 === Qk) return this.emberBudget = 0, this.popBudget = 0, void(this.smokeBudget = 0);
        var hk;
        (this.emberBudget = lm(this.emberBudget, Qk, 3, 4, mk), this.popBudget = lm(this.popBudget, this.nearCount, 14, .5, mk), this.smokeBudget = lm(this.smokeBudget, Qk, 6, .6, mk), Gk && this.emberBudget >= 1 && this.pickCell(kk, this.live, Qk, 0) && this.embers.emit(kk, this.centre, this.frame) && this.emberBudget--, Gk && this.smokeBudget >= 1 && this.pickCell(kk, this.live, Qk, 0) && this.smoke.emit(kk, this.centre, this.frame) && this.smokeBudget--, this.popBudget >= 1 && this.nearCount > 0 && this.pickCell(kk, this.nearLive, this.nearCount, .3) && (!Gk || this.pops.emit(kk, this.centre, this.frame))) && (Gk && this.popSmoke.emit(kk, this.centre, this.frame), null === (hk = this.sounds) || void 0 === hk || hk.pop(kk, this.centre), this.popBudget--)
      }
      pickCell(kk, mk, Gk, Qk) {
        const hk = Math.floor(Math.random() * Gk),
          ck = mk.xs[hk],
          xk = mk.ys[hk],
          Hk = mk.zs[hk];
        if (kk.getBlockId(ck, xk, Hk) !== mk.blockIds[hk] || 0 !== kk.getBlockId(ck, xk + 1, Hk)) return !1;
        const Jk = this.centre;
        return Jk[0] = ck + .5 + Qk * (2 * Math.random() - 1), Jk[1] = mk.surfaceYs[hk], Jk[2] = Hk + .5 + Qk * (2 * Math.random() - 1), !0
      }
    }

    function lm(kk, mk, Gk, Qk, hk) {
      return Math.min(kk + Math.min(mk / Gk, Qk) * hk, 2)
    }

    function pm(kk, mk) {
      let Gk;
      const hk = new gm(kk, new Wk(kk, mk));
      return {
        onCreate(kk) {
          Gk = kk, (0, Qk.c)() && hk.drawNoParticles()
        },
        onAfterRender(kk) {
          hk.onAfterRender(Gk, kk)
        },
        onClose() {
          hk.dispose(Gk)
        }
      }
    }
  },
  65289: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Qk,
      h: () => Hk,
      j: () => hk
    });
    const Qk = 1 / .6;

    function hk(kk, mk, Gk) {
      return {
        at: kk,
        colours: [mk, Gk],
        alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
      }
    }
    const ck = {
      kind: "smokePuff"
    };

    function xk(kk) {
      const [
        [mk, Gk, Qk],
        [hk, ck, xk]
      ] = kk.colours, [Hk, Jk] = "number" === typeof kk.alpha ? [kk.alpha, kk.alpha] : kk.alpha, dk = {
        minColor: [mk, Gk, Qk, Hk],
        maxColor: [hk, ck, xk, Jk]
      }, Zk = [{
        timeFraction: 0,
        ...dk
      }];
      return kk.hold && Zk.push({
        timeFraction: kk.hold,
        ...dk
      }), Zk.push({
        timeFraction: 1,
        minColor: [mk, Gk, Qk, 0],
        maxColor: [hk, ck, xk, 0]
      }), Zk
    }
    class Hk {
      constructor(kk, mk, Gk) {
        this.style = kk, this.capacity = mk, this.half = Gk, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(kk, mk, Gk) {
        var Qk;
        let hk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (Gk === this.lastFrame) return !1;
        if (this.lastFrame = Gk, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const ck = null !== (Qk = this.particles) && void 0 !== Qk ? Qk : this.make(kk, mk, Gk);
        return ck && (ck.moveTo(mk, this.half), ck.emit(hk)), !0
      }
      make(kk, mk, Gk) {
        if (Gk - this.failedFrame < this.retryFrames && Gk >= this.failedFrame) return null;
        const hk = kk.createParticles(function(kk, mk) {
          var Gk, hk;
          return {
            texture: null !== (Gk = kk.texture) && void 0 !== Gk ? Gk : kk.soft ? ck : "square_particle",
            capacity: mk,
            minLifeTime: kk.life[0] / Qk,
            maxLifeTime: kk.life[1] / Qk,
            minEmitPower: kk.power[0] * Qk,
            maxEmitPower: kk.power[1] * Qk,
            minSize: kk.size[0],
            maxSize: kk.size[1],
            emitRate: 0,
            gravity: [0, kk.lift * Qk * Qk, 0],
            dir1: [-kk.spread, 1, -kk.spread],
            dir2: [kk.spread, 1, kk.spread],
            colorGradients: kk.ramp ? (hk = kk.ramp, hk.map((kk => {
              let {
                at: mk,
                colours: [
                  [Gk, Qk, hk],
                  [ck, xk, Hk]
                ],
                alpha: Jk
              } = kk;
              return {
                timeFraction: mk,
                minColor: [Gk, Qk, hk, Jk],
                maxColor: [ck, xk, Hk, Jk]
              }
            }))) : xk(kk),
            blendMode: kk.blendMode,
            shrinkFrom: kk.shrinkFrom
          }
        }(this.style, this.capacity), {
          pos: mk,
          half: this.half
        });
        return hk.isLive() ? (this.retryFrames = 0, this.particles = hk, hk) : (hk.dispose(), this.failedFrame = Gk, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var kk;
        null === (kk = this.particles) || void 0 === kk || kk.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  44186: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => xk
    });
    var Qk = Gk(948),
      hk = Gk(110);
    const ck = new Set(["mali_midgard", "powervr_rogue", "adreno_3_5"]);

    function xk() {
      return "undefined" !== typeof window && (kk = (0, hk.isMobile)(), mk = (0, Qk.c)(), kk && null !== mk && ck.has(mk));
      var kk, mk
    }
  },
  65305: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Jk,
      e: () => Hk
    });
    var Qk = Gk(9761),
      hk = Gk(9807),
      ck = Gk(9816);
    const xk = hk.l.map((kk => {
      let {
        dx: mk,
        dz: Gk
      } = kk;
      return [mk, 0, Gk]
    }));

    function Hk(kk) {
      const mk = Qk.g[kk];
      return !!mk && kk !== Qk.e && !mk.model && !mk.CM && !1 !== mk.solid && !mk.kN
    }
    class Jk {
      constructor(kk) {
        this.model = kk, this.reshapeOffsets = [...xk, [0, -1, 0]]
      }
      handles(kk) {
        const mk = Qk.g[kk];
        return (null === mk || void 0 === mk ? void 0 : mk.model) === this.model && void 0 !== mk.attachedTop
      }
      affects(kk) {
        return this.handles(kk) || Hk(kk) || (0, ck.n)(Qk.g[kk])
      }
      shape(kk, mk, Gk, xk, Jk) {
        let dk = this.handles(kk(mk, Gk + 1, xk)) ? hk.f : 0;
        return hk.l.forEach(((Jk, Zk) => {
          let {
            dx: jk,
            dz: Mk
          } = Jk;
          const nk = kk(mk + jk, Gk, xk + Mk);
          (this.handles(nk) || Hk(nk) || function(kk, mk) {
            const Gk = Qk.g[kk];
            return (0, ck.n)(Gk) && (0, ck.i)(Gk.meta.rot) === (0 !== hk.l[mk].dx)
          }(nk, Zk)) && (dk |= 1 << Zk)
        })), (0, Qk.h)((0, hk.h)(Qk.g[Jk].meta.rootName, dk))
      }
    }
  },
  7842: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => hk,
      h: () => Qk,
      j: () => ck,
      k: () => Jk,
      l: () => xk
    });
    const Qk = ["sine", "triangle", "square", "sawtooth"],
      hk = 55,
      ck = {
        soft: {
          waveform: "sine",
          pitchHz: 300,
          glideSemitones: -.5,
          durationMs: 80,
          attackMs: 6,
          releaseMs: 18,
          lowpassHz: null,
          volume: .6,
          intonation: {
            variationSemitones: 1.2,
            declineSemitones: 1.5,
            questionRiseSemitones: 3.5,
            exclaimLiftSemitones: 1.5
          },
          syllableMs: 60
        },
        regular: {
          waveform: "triangle",
          pitchHz: 195,
          glideSemitones: -.6,
          durationMs: 70,
          attackMs: 2,
          releaseMs: 12,
          lowpassHz: null,
          volume: 1,
          intonation: {
            variationSemitones: 1.5,
            declineSemitones: 2,
            questionRiseSemitones: 4,
            exclaimLiftSemitones: 2
          },
          syllableMs: 52
        },
        dark: {
          waveform: "sawtooth",
          pitchHz: 80,
          glideSemitones: -.6,
          durationMs: 85,
          attackMs: 6,
          releaseMs: 16,
          lowpassHz: 420,
          volume: 1.05,
          intonation: {
            variationSemitones: 1,
            declineSemitones: 3.5,
            questionRiseSemitones: 2.5,
            exclaimLiftSemitones: 1
          },
          syllableMs: 64
        },
        "high-pitched": {
          waveform: "triangle",
          pitchHz: 300,
          glideSemitones: -.8,
          durationMs: 55,
          attackMs: 2,
          releaseMs: 10,
          lowpassHz: null,
          volume: .8,
          intonation: {
            variationSemitones: 2.2,
            declineSemitones: 2,
            questionRiseSemitones: 5,
            exclaimLiftSemitones: 3
          },
          syllableMs: 44
        },
        gruff: {
          waveform: "sawtooth",
          pitchHz: 105,
          glideSemitones: -.8,
          durationMs: 75,
          attackMs: 4,
          releaseMs: 14,
          lowpassHz: 900,
          volume: .85,
          intonation: {
            variationSemitones: 1.2,
            declineSemitones: 3,
            questionRiseSemitones: 3,
            exclaimLiftSemitones: 2
          },
          syllableMs: 58
        },
        lively: {
          waveform: "square",
          pitchHz: 230,
          glideSemitones: .6,
          durationMs: 55,
          attackMs: 2,
          releaseMs: 10,
          lowpassHz: 2400,
          volume: .5,
          intonation: {
            variationSemitones: 2.6,
            declineSemitones: 1.5,
            questionRiseSemitones: 5,
            exclaimLiftSemitones: 3.5
          },
          syllableMs: 44
        },
        posh: {
          waveform: "triangle",
          pitchHz: 175,
          glideSemitones: 1.2,
          durationMs: 90,
          attackMs: 6,
          releaseMs: 20,
          lowpassHz: 2e3,
          volume: 1,
          intonation: {
            variationSemitones: 2,
            declineSemitones: 4,
            questionRiseSemitones: 5,
            exclaimLiftSemitones: 2.5
          },
          syllableMs: 60
        },
        mechanical: {
          waveform: "square",
          pitchHz: 140,
          glideSemitones: 0,
          durationMs: 60,
          attackMs: 0,
          releaseMs: 4,
          lowpassHz: 1400,
          volume: .55,
          intonation: {
            variationSemitones: 0,
            declineSemitones: 0,
            questionRiseSemitones: 0,
            exclaimLiftSemitones: 0
          },
          syllableMs: 62
        }
      };

    function xk(kk) {
      return "string" !== typeof kk ? kk : Object.hasOwn(ck, kk) ? ck[kk] : null
    }

    function Hk(kk, mk, Gk) {
      return Math.min(Gk, Math.max(mk, kk))
    }

    function Jk(kk) {
      const mk = Hk(kk.durationMs, 10, 500),
        Gk = Hk(kk.attackMs, 0, mk),
        {
          intonation: hk
        } = kk;
      return {
        waveform: Qk.includes(kk.waveform) ? kk.waveform : "sine",
        pitchHz: Hk(kk.pitchHz, 20, 4e3),
        glideSemitones: Hk(kk.glideSemitones, -24, 24),
        durationMs: mk,
        attackMs: Gk,
        releaseMs: Hk(kk.releaseMs, 0, mk - Gk),
        lowpassHz: null === kk.lowpassHz ? null : Hk(kk.lowpassHz, 20, 2e4),
        volume: Hk(kk.volume, 0, 2),
        intonation: {
          variationSemitones: Hk(hk.variationSemitones, 0, 6),
          declineSemitones: Hk(hk.declineSemitones, 0, 12),
          questionRiseSemitones: Hk(hk.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: Hk(hk.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: Hk(kk.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);