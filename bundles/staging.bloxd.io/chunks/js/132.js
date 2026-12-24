export const id = 132;
export const ids = [132];
export const modules = {
  8176: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => fi,
      c: () => Ei
    });
    var ei = Ui(8182),
      Ri = Ui(476);
    const Wi = 120,
      mi = 260,
      li = 1.15,
      Gi = 1.2,
      Ii = 2,
      vi = 1.08,
      Si = .8,
      Pi = .95,
      Di = 8,
      Zi = "[\"')\\]\u300d\u300f\uff09]*",
      Xi = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${Zi}$`),
      Qi = new RegExp(`[?\uff1f]${Zi}$`),
      zi = new RegExp(`[!\uff01]${Zi}$`),
      Yi = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      di = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      si = new RegExp(`[${di}]`),
      Oi = new RegExp(`[${di}]|[^${di}]+`, "g"),
      ti = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function Ti(ii) {
      let ui = 2166136261;
      for (let Ui = 0; Ui < ii.length; Ui++) ui ^= ii.charCodeAt(Ui), ui = Math.imul(ui, 16777619);
      return (ui >>> 0) / 4294967295 * 2 - 1
    }

    function qi(ii) {
      var ui;
      if (si.test(ii)) return 1;
      const Ui = ii.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        ei = Ui.replace(/[^0-9]/g, "");
      if (ei.length > 0 && !/\p{L}/u.test(Ui)) return Math.min(ei.length, 4);
      const Ri = null !== (ui = Ui.match(ti)) && void 0 !== ui ? ui : [];
      if (0 === Ri.length) {
        var Wi, mi;
        const ii = null !== (Wi = null === (mi = Ui.match(/\p{L}/gu)) || void 0 === mi ? void 0 : mi.length) && void 0 !== Wi ? Wi : 0;
        return 0 === ii ? 0 : Math.min(Math.max(1, Math.round(ii / 2.5)), Di)
      }
      const li = Ui.replace(/[^\p{L}]/gu, ""),
        Gi = Ri.length > 1 && "e" === Ri.at(-1) && li.endsWith("e") && !li.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(ii.replace(/[^\p{L}]/gu, ""));
      return Math.min(Ri.length - (Gi ? 1 : 0), Di)
    }

    function gi(ii) {
      return ii.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function ri(ii) {
      const ui = ii.replace(/[^\p{L}]/gu, "");
      return ui.length >= 2 && ui === ui.toUpperCase() && ui !== ui.toLowerCase()
    }

    function ki(ii, ui) {
      var Ui;
      const Di = ui && (0, ei.m)(ui),
        Zi = null !== (Ui = null === Di || void 0 === Di ? void 0 : Di.syllableMs) && void 0 !== Ui ? Ui : ei.e,
        di = function(ii) {
          const ui = [];
          for (const ei of (0, Ri.Qc)(ii))
            if ("string" === typeof ei)
              for (const ii of ei.split(/(\s+)/)) {
                if ("" === ii) continue;
                if (/^\s+$/.test(ii)) {
                  ui.push({
                    kind: "space",
                    text: ii
                  });
                  continue
                }
                if (!si.test(ii)) {
                  ui.push({
                    kind: "word",
                    text: ii,
                    delayMs: 0
                  });
                  continue
                }
                let ei = !0;
                for (const Ri of null !== (Ui = ii.match(Oi)) && void 0 !== Ui ? Ui : []) {
                  var Ui;
                  const ii = ui.at(-1);
                  ei || "word" !== (null === ii || void 0 === ii ? void 0 : ii.kind) || si.test(Ri) || /[\p{L}\p{N}]/u.test(Ri) ? (ei || ui.push({
                    kind: "space",
                    text: "\u200b"
                  }), ui.push({
                    kind: "word",
                    text: Ri,
                    delayMs: 0
                  }), ei = !1) : ii.text += Ri
                }
              } else ui.push({
                kind: "icon",
                text: ei.icon,
                delayMs: 0
              });
          return ui
        }(ii),
        ti = [];
      let ki = [];
      for (const ei of di) "space" !== ei.kind && (ki.push(ei), Xi.test(ei.text) && (ti.push(ki), ki = []));
      ti.push(ki);
      const ji = [];
      let ni = 0;
      for (const ei of ti) {
        var Vi, Hi;
        const ii = null !== (Vi = null === (Hi = ei.at(-1)) || void 0 === Hi ? void 0 : Hi.text) && void 0 !== Vi ? Vi : "",
          ui = Qi.test(ii),
          Ui = zi.test(ii),
          Ri = ei.map((ii => "word" === ii.kind ? qi(ii.text) : 1)),
          di = Ri.findLastIndex((ii => ii > 0));
        for (const [Qi, zi] of ei.entries()) {
          const ii = "word" === zi.kind,
            ei = Ri[Qi];
          zi.delayMs = ni;
          for (let Ri = 0; Di && Ri < ei; Ri++) {
            const {
              intonation: Wi
            } = Di;
            let mi = di > 0 ? -Wi.declineSemitones * (Qi / di) : 0;
            mi += Ti(`${gi(zi.text)}|${Ri}`) * Wi.variationSemitones;
            const Xi = Math.min(1, Wi.variationSemitones);
            let Yi = Di.glideSemitones,
              si = 1;
            Ui && (mi += Wi.exclaimLiftSemitones, si *= li), ui && Qi === di && (mi += Wi.questionRiseSemitones * (ei > 1 ? .5 + .5 * Ri / (ei - 1) : 1), Ri === ei - 1 && (Yi = Math.abs(Yi) + Wi.questionRiseSemitones / 2)), ii && ri(zi.text) && (mi += Ii * Xi, si *= Gi), ei > 1 && 0 === Ri && (mi += Si * Xi, si *= vi), ji.push({
              atMs: ni + Ri * Zi,
              semitones: mi,
              glideSemitones: Yi,
              durationMs: Ri < ei - 1 ? Math.min(Di.durationMs, Zi * Pi) : Di.durationMs,
              level: si
            })
          }
          ni += ei * Zi + (Xi.test(zi.text) ? mi : Yi.test(zi.text) ? Wi : 0)
        }
      }
      return {
        pieces: di.map((ii => "space" === ii.kind ? ii : "icon" === ii.kind ? {
          kind: "icon",
          icon: ii.text,
          delayMs: ii.delayMs
        } : {
          kind: "word",
          text: ii.text,
          delayMs: ii.delayMs
        })),
        blips: ji
      }
    }
    var ji = Ui(1470),
      ni = Ui(1521),
      Vi = Ui(2618);

    function Hi(ii) {
      if ("string" === typeof ii) return ii;
      const ui = ni.d.get().getCurrentLanguageCode();
      return (0, ji.w)(ui, ii.translationKey, (0, ji.t)(ii.params, Vi.d.shown))
    }

    function Ei(ii) {
      const ui = void 0 === ii.voice ? null : (0, ei.n)(ii.voice),
        Ui = ui && (0, ei.m)(ui);
      return {
        plan: ki(Hi(ii.line), Ui),
        synth: Ui
      }
    }

    function fi(ii) {
      const ui = [];
      let Ui = [];
      for (const [Ri, Wi] of ii.entries()) {
        var ei;
        "space" === Wi.kind && (" " !== Wi.text || "icon" !== (null === (ei = ii[Ri + 1]) || void 0 === ei ? void 0 : ei.kind)) ? (Ui.length > 0 && ui.push(Ui), ui.push([Wi]), Ui = []) : Ui.push(Wi)
      }
      return Ui.length > 0 && ui.push(Ui), ui
    }
  },
  65253: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => su
    });
    var ei = Ui(44148),
      Ri = Ui(3983),
      Wi = Ui(10096),
      mi = Ui(10003);
    const li = Wi.j.map((ii => {
        const ui = (0, Wi.g)(ii.source, ii.reach).map((ii => mi.n[ii].id)),
          Ui = "water" === ii.family;
        return Object.freeze({
          name: ii.kind,
          family: ii.family,
          reach: ii.reach,
          stepTicks: Ui ? 5 : 10,
          slopeDistance: Ui ? 4 : 2,
          sourceId: mi.n[ii.source].id,
          fallingId: mi.n[(0, Wi.f)(ii.source)].id,
          flowingIds: Object.freeze(ui),
          makesSources: "placedWater" === ii.kind,
          stillId: mi.n[ii.still].id
        })
      })),
      Gi = new Map;
    for (const Ou of li) Gi.set(Ou.sourceId, Object.freeze({
      kind: Ou,
      state: "source",
      distance: 0
    })), Gi.set(Ou.fallingId, Object.freeze({
      kind: Ou,
      state: "falling",
      distance: 0
    })), Ou.flowingIds.forEach(((ii, ui) => {
      Gi.set(ii, Object.freeze({
        kind: Ou,
        state: "flowing",
        distance: ui + 1
      }))
    }));
    const Ii = new Uint8Array(65536);
    for (const [Ou, tu] of Gi) Ii[Ou] = "source" === tu.state ? 1 : 2;
    const vi = new Map;
    for (const Ou of li) vi.set(Ou.stillId, Ou.family);
    mi.n.Obsidian.id, mi.n["Messy Stone"].id;

    function Si(ii, ui) {
      return ui && "water" === ii ? 2 : 0
    }

    function Pi() {
      let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Di() + 1,
        ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Wi.e,
        Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Wi.c;
      const ei = new Uint8Array(ii);
      for (const Wi of li) {
        const mi = ("water" === Wi.family ? 1 : 2) << 4,
          li = ui && "water" === Wi.family ? 128 : 0,
          Ii = mi | li | Si(Wi.family, ui);
        for (const ui of [Wi.stillId, Wi.sourceId]) ui < ii && (ei[ui] = Ii);
        for (const ui of [Wi.fallingId, ...Wi.flowingIds]) ui < ii && (ei[ui] = Ui ? mi | li | 64 | ("flowing" !== (Ri = Gi.get(ui)).state ? 0 : 2 + Math.round(12 * Ri.distance / Ri.kind.reach)) : Ii)
      }
      var Ri;
      return ei
    }

    function Di() {
      let ii = 0;
      for (const ui of li) ii = Math.max(ii, ui.stillId, ui.sourceId, ui.fallingId, ...ui.flowingIds);
      return ii
    }
    var Zi = Ui(65245),
      Xi = Ui(45319);
    class Qi {
      constructor() {
        this.bounds = new Int32Array(6 * Xi.f), this.next = new Float64Array(4 * Xi.f), this.sent = new Float64Array(4 * Xi.f), this.Qy = 0, this.midX = 0, this.midY = 0, this.midZ = 0
      }
      NS(ii, ui, Ui, ei, Ri) {
        this.midX = ii + ei / 2, this.midY = ui + Ri / 2, this.midZ = Ui + ei / 2;
        const Wi = this.bounds;
        for (let mi = 0; mi < Wi.length; mi += 6) Wi[mi] = Wi[mi + 1] = Wi[mi + 2] = 2147483647, Wi[mi + 3] = Wi[mi + 4] = Wi[mi + 5] = -2147483648
      }
      add(ii, ui, Ui, ei) {
        const Ri = (ii >= this.midX ? 1 : 0) | (Ui >= this.midY ? 2 : 0) | (ei >= this.midZ ? 4 : 0),
          Wi = this.bounds,
          mi = 6 * Ri;
        Wi[mi] = Math.min(Wi[mi], ii), Wi[mi + 1] = Math.min(Wi[mi + 1], ui), Wi[mi + 2] = Math.min(Wi[mi + 2], ei), Wi[mi + 3] = Math.max(Wi[mi + 3], ii), Wi[mi + 4] = Math.max(Wi[mi + 4], Ui), Wi[mi + 5] = Math.max(Wi[mi + 5], ei)
      }
      finish(ii) {
        const ui = this.bounds,
          Ui = this.next;
        Ui.fill(0);
        let ei = 0;
        for (let Ri = 0; Ri < ui.length; Ri += 6) {
          if (ui[Ri] > ui[Ri + 3]) continue;
          const ii = ui[Ri + 3] + 1 - ui[Ri],
            Wi = ui[Ri + 4] + 1 - ui[Ri + 1],
            mi = ui[Ri + 5] + 1 - ui[Ri + 2],
            li = 4 * ei;
          Ui[li] = ui[Ri] + ii / 2, Ui[li + 1] = ui[Ri + 1] + Wi / 2, Ui[li + 2] = ui[Ri + 2] + mi / 2, Ui[li + 3] = Math.sqrt(ii * ii + Wi * Wi + mi * mi) / 2 + 8, ei++
        }
        this.send(ii, ei)
      }
      clear(ii) {
        this.next.fill(0), this.send(ii, 0)
      }
      send(ii, ui) {
        const {
          next: Ui,
          sent: ei
        } = this;
        let Ri = ui === this.Qy;
        for (let Wi = 0; Ri && Wi < Ui.length; Wi++) Ri = Ui[Wi] === ei[Wi];
        Ri || (ei.set(Ui), this.Qy = ui, ii.setLavaLights(ei, ui))
      }
    }
    var zi = Ui(65258);
    const Yi = 16,
      di = Math.sqrt(16 / 24),
      si = .05,
      Oi = [
        [240, 110, 32],
        [232, 98, 26]
      ],
      ti = {
        power: [0, 0],
        lift: 0,
        spread: 0,
        count: 1,
        blendMode: Ri.d.Standard,
        soft: !1
      },
      Ti = {
        colours: Oi,
        alpha: 1,
        size: [.08, .09],
        life: [2, 2],
        ...ti,
        hold: .95
      },
      qi = {
        ...Ti,
        life: [di, di],
        lift: -24,
        hold: .7
      };

    function gi(ii) {
      return Math.sqrt(2 * (ii / 4 - si) / 24)
    }

    function ri(ii) {
      const ui = mi.n[ii];
      return 0 !== ii && !ui.model && !ui.lP && !ui.transTex
    }
    const ki = [(0, Zi.f)(0, ...Oi), (0, Zi.f)(.35, [228, 92, 24], [220, 84, 22]), (0, Zi.f)(.85, [206, 70, 18], [198, 64, 16]), (0, Zi.f)(1, [196, 62, 16], [188, 56, 14])],
      ji = {
        ...ti,
        ramp: ki,
        size: [.09, .12],
        life: [.8, 1.4],
        shrinkFrom: .82
      },
      ni = [0, 0, 0];
    var Vi = function(ii) {
      return ii[ii.Free = 0] = "Free", ii[ii.Hanging = 1] = "Hanging", ii[ii.Falling = 2] = "Falling", ii
    }(Vi || {});

    function Hi() {
      return {
        xs: new Int32Array(Yi),
        ys: new Int32Array(Yi),
        zs: new Int32Array(Yi),
        ceilings: new Uint16Array(Yi)
      }
    }
    class Ei {
      constructor(ii, ui) {
        this.lava = ii, this.fluidColumn = ui, this.hang = new Zi.e(Ti, 4, ni), this.land = new Zi.e(ji, 4, ni), this.falls = Array.from({
          length: 33
        }, ((ii, ui) => new Zi.e(function(ii) {
          if (0 === ii) return qi;
          const ui = gi(ii) + .05;
          return {
            ...qi,
            life: [ui, ui],
            hold: .9
          }
        }(ui), 4, ni))), this.live = Hi(), this.count = 0, this.next = Hi(), this.seen = 0, this.budget = 0, this.drips = Array.from({
          length: 4
        }, (() => ({
          phase: Vi.Free,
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
      consider(ii, ui, Ui, ei) {
        let Ri = Ui;
        for (; Ri > Ui - 2 + 1 && this.lava[ii.getBlockId(ui, Ri - 1, ei)];) Ri--;
        const Wi = Ri - 1,
          mi = ii.getBlockId(ui, Wi, ei);
        if (!(0, zi.h)(mi) || !this.dripsUnder(ii, ui, Wi, ei)) return;
        this.seen++;
        const li = this.seen <= Yi ? this.seen - 1 : Math.floor(Math.random() * this.seen);
        if (li < Yi) {
          const ii = this.next;
          ii.xs[li] = ui, ii.ys[li] = Wi, ii.zs[li] = ei, ii.ceilings[li] = mi
        }
      }
      endSweep() {
        this.count = Math.min(this.seen, Yi);
        const ii = this.next;
        this.next = this.live, this.live = ii
      }
      update(ii, ui, Ui) {
        this.active > 0 && this.step(ii, ui, Ui), 0 !== this.count ? (this.budget = Math.min(this.budget + Math.min(this.count / 20, 1) * ui, 1), this.budget >= 1 && this.active < 4 && this.start(ii, Ui) && this.budget--) : this.budget = 0
      }
      reset() {
        this.count = 0, this.budget = 0;
        for (const ii of this.drips) ii.phase = Vi.Free;
        this.active = 0, this.hang.dispose(), this.land.dispose();
        for (const ii of this.falls) ii.dispose()
      }
      dripsUnder(ii, ui, Ui, ei) {
        return 0 === ii.getBlockId(ui, Ui - 1, ei) && ii.isBlockInLoadedChunk(ui, Ui - 1, ei)
      }
      start(ii, ui) {
        const Ui = Math.floor(Math.random() * this.count),
          ei = this.live,
          Ri = ei.xs[Ui],
          Wi = ei.ys[Ui],
          li = ei.zs[Ui];
        if (ii.getBlockId(Ri, Wi, li) !== ei.ceilings[Ui] || !this.lava[ii.getBlockId(Ri, Wi + 1, li)] || !this.dripsUnder(ii, Ri, Wi, li)) return !1;
        const Gi = this.drips.find((ii => ii.phase === Vi.Free)),
          Ii = Gi.at;
        if (Ii[0] = Ri + .5 + .35 * (2 * Math.random() - 1), Ii[1] = Wi - si, Ii[2] = li + .5 + .35 * (2 * Math.random() - 1), !this.hang.emit(ii, Ii, ui)) return !1;
        Gi.phase = Vi.Hanging, Gi.timer = 2, Gi.drop = 0, Gi.speck = !1;
        let vi = 0;
        for (let Si = Wi - 2; Si > Wi - 1 - 8; Si--) {
          const ui = ii.getBlockId(Ri, Si, li);
          if (0 !== ui) {
            if (mi.n[ui].lP) {
              const Ui = !ri(vi) && ui < this.fluidColumn.length && ii.drawsLoweredFluidTops() ? 15 & this.fluidColumn[ui] : 0;
              Gi.drop = Math.ceil((16 * (Wi - Si - 1) + Ui) / 4);
              break
            }
            if (ii.isSolidToPlayerBlockId(ui)) {
              Gi.speck = (0, zi.h)(ui), Gi.drop = 4 * (Wi - Si - (Gi.speck ? 1 : 0));
              break
            }
            vi = ui
          } else vi = ui
        }
        return this.active++, !0
      }
      step(ii, ui, Ui) {
        for (const ei of this.drips) {
          if (ei.phase === Vi.Free) continue;
          if (ei.timer -= ui, ei.timer > 0) continue;
          if (ei.phase === Vi.Hanging) {
            this.falls[ei.drop].emit(ii, ei.at, Ui) && (ei.phase = Vi.Falling, ei.timer = ei.drop ? gi(ei.drop) + .05 : di);
            continue
          }
          const Ri = this.at;
          Ri[0] = ei.at[0], Ri[1] = ei.at[1] + si - ei.drop / 4 + .03, Ri[2] = ei.at[2], ei.speck && !this.land.emit(ii, Ri, Ui) || (ei.phase = Vi.Free, this.active--)
        }
      }
    }
    class fi {
      constructor() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.marginMs = ii, this.in = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.fresh = !1
      }
      get isIn() {
        return this.in
      }
      update(ii, ui, Ui) {
        if (ii === this.in) return !1;
        if (this.in = ii, ii) {
          const ii = Ui - this.outSinceMs;
          return this.fresh = Number.isNaN(ii) || ii >= 1e3 - this.marginMs, this.inSinceMs = Ui, !1
        }
        const ei = Ui - this.inSinceMs;
        this.outSinceMs = Ui;
        const Ri = this.marginMs;
        return ui && ei >= 250 - Ri && (this.fresh || ei >= 1500 - Ri)
      }
      reset() {
        this.in = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.fresh = !1
      }
    }
    class Ni {
      constructor() {
        this.held = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.redip = !1, this.dryFromMs = 1 / 0
      }
      get isIn() {
        return this.held
      }
      get busy() {
        return this.held || this.inSinceMs !== 1 / 0
      }
      update(ii, ui, Ui) {
        return ii ? (this.outSinceMs = -1 / 0, this.redip && Ui - this.dryFromMs >= 1e3 && (this.redip = !1), this.dryFromMs = 1 / 0, !this.held && (this.inSinceMs === 1 / 0 && (this.inSinceMs = Ui), Ui - this.inSinceMs >= (this.redip ? 1e3 : 200) && (this.held = !0, this.redip = !1, !0))) : (this.inSinceMs = 1 / 0, this.held ? (this.outSinceMs === -1 / 0 && (this.outSinceMs = Ui), Ui - this.outSinceMs >= (ui ? 1e3 : 150) && (this.held = !1, !0)) : (this.dryFromMs === 1 / 0 && (this.dryFromMs = Ui), !1))
      }
      lift(ii) {
        this.reset(), this.redip = !0, this.dryFromMs = ii
      }
      reset() {
        this.held = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.redip = !1, this.dryFromMs = 1 / 0
      }
    }
    class yi {
      constructor(ii, ui) {
        this.localPlayerId = ii, this.lava = ui, this.hold = new Ni, this.surface = new fi(100)
      }
      get isInside() {
        return this.hold.isIn
      }
      get busy() {
        return this.hold.busy
      }
      update(ii, ui) {
        const Ui = this.inLava(ii);
        if (this.surface.update(Ui, !0, ui) && this.hold.isIn) return this.hold.lift(ui), ii.setLavaMuffle(!1), !0;
        const ei = !Ui && this.hold.isIn && ii.isAlive(this.localPlayerId) && this.bodyInLava(ii);
        return !!this.hold.update(Ui, ei, ui) && (ii.setLavaMuffle(this.hold.isIn), !0)
      }
      reset(ii) {
        this.hold.isIn && ii.setLavaMuffle(!1), this.hold.reset(), this.surface.reset()
      }
      inLava(ii) {
        const ui = ii.getCameraPosition(),
          Ui = Math.floor(ui[0]),
          ei = Math.floor(ui[1]),
          Ri = Math.floor(ui[2]);
        return !!(Number.isFinite(Ui) && Number.isFinite(ei) && Number.isFinite(Ri)) && (0 !== this.lava[ii.getBlockId(Ui, ei, Ri)] && ii.isAlive(this.localPlayerId))
      }
      bodyInLava(ii) {
        const ui = ii.getPositionView(this.localPlayerId);
        if (!ui) return !1;
        const Ui = Math.floor(ui[0]),
          ei = Math.floor(ui[1]),
          Ri = Math.floor(ui[2]);
        return 0 !== this.lava[ii.getBlockId(Ui, ei, Ri)] || 0 !== this.lava[ii.getBlockId(Ui, ei + 1, Ri)]
      }
    }
    var Ki = Ui(914),
      ci = Ui(13801),
      oi = Ui(31);
    const Fi = [.5, .75],
      xi = [.9, 1.1],
      ai = Ki.e.oD * Ki.e.playerEyeToHeightRatio;
    class Ai {
      constructor(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bi;
        this.localPlayerId = ii, this.ambientLoops = ui, this.loops = [null, null], this.levels = [0, 0], this.volumeWatch = null, this.adWatch = null, this.placed = [
          [0, 0, 0],
          [0, 0, 0]
        ], this.ear = [0, 0, 0], this.upStretch = 1, this.downStretch = 1, this.nearest = [0, 0, 0], this.nearestSq = 1 / 0, this.nearestCell = [0, 0, 0], this.nearestId = 0, this.firstCell = [0, 0, 0], this.firstId = 0, this.secondCell = [0, 0, 0], this.secondId = 0, this.second = [0, 0, 0], this.popAt = [0, 0, 0], this.popSettings = {
          Ki: this.popAt,
          maxHearDist: 6,
          refDistance: 2
        }, this.loopsOn = !0, this.relevel = () => {
          var ii, ui;
          null === (ii = this.loops[0]) || void 0 === ii || ii.setRelativeVolume(this.levels[0]), null === (ui = this.loops[1]) || void 0 === ui || ui.setRelativeVolume(this.levels[1])
        }
      }
      beginSweep(ii, ui, Ui) {
        Bi(this.ear, ii[0], ii[1] + ai, ii[2]), this.downStretch = Math.max(1, 9 / Math.max(this.ear[1] - ui, .001)), this.upStretch = Math.max(1, 9 / Math.max(Ui + 2 - this.ear[1], .001)), this.nearestSq = 1 / 0, this.loopsOn = this.ambientLoops()
      }
      offer(ii, ui, Ui, ei) {
        if (!this.loopsOn) return;
        const Ri = this.earSq(ii + .5, ui + 1, Ui + .5);
        Ri < this.nearestSq && (this.nearestSq = Ri, Bi(this.nearest, ii + .5, ui + 1, Ui + .5), Bi(this.nearestCell, ii, ui, Ui), this.nearestId = ei)
      }
      endSweep(ii, ui, Ui, ei) {
        const Ri = this.nearestSq < 81;
        this.loopsOn && (Ri || ei) ? (Ri || (Bi(this.nearest, this.ear[0], this.ear[1] - ai, this.ear[2]), this.nearestId = -1), this.loops[1] && Ji(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[1]) < Ji(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[0]) && (this.loops.reverse(), this.placed.reverse(), this.levels.reverse(), wi(this.secondCell, this.firstCell), this.secondId = this.firstId, wi(this.second, this.placed[1])), this.place(ii, 0, this.nearest, ei ? .6 : 0), wi(this.firstCell, this.nearestCell), this.firstId = this.nearestId, this.pickSecond(ii, ui, Ui) ? this.place(ii, 1, this.second) : this.stopLoop(1)) : this.stop()
      }
      pop(ii, ui) {
        var Ui;
        if (Ji(ui[0], ui[1], ui[2], this.ear) > 36) return;
        const ei = (0, ci.d)("lavaPop");
        ei && (wi(this.popAt, ui), null === (Ui = ii.playSound(this.localPlayerId, ei, Li(Fi), Li(xi), this.popSettings)) || void 0 === Ui || Ui.setPannerAttr(Mi))
      }
      loopAt(ii) {
        return this.loops[ii] ? this.placed[ii] : null
      }
      stop() {
        this.stopLoop(0), this.stopLoop(1), this.volumeWatch && (oi.h.unsubscribe(this.volumeWatch), this.volumeWatch = null), this.adWatch && (oi.h.unsubscribe(this.adWatch), this.adWatch = null)
      }
      pickSecond(ii, ui, Ui) {
        let {
          xs: ei,
          ys: Ri,
          zs: Wi,
          blockIds: mi
        } = ui, li = -1, Gi = 81;
        for (let Xi = 0; Xi < Ui; Xi++) {
          const ii = ei[Xi] + .5,
            ui = Ri[Xi] + 1,
            Ui = Wi[Xi] + .5;
          if (Ji(ii, ui, Ui, this.nearest) < 25) continue;
          const mi = this.earSq(ii, ui, Ui);
          mi < Gi && (Gi = mi, li = Xi)
        }
        const [Ii, vi, Si] = this.secondCell, [Pi, Di, Zi] = this.second;
        return !!(this.loops[1] && ii.getBlockId(Ii, vi, Si) === this.secondId && 0 === ii.getBlockId(Ii, vi + 1, Si) && Ji(Pi, Di, Zi, this.nearest) >= 25 && Math.sqrt(this.earSq(Pi, Di, Zi)) < Math.min(9, Math.sqrt(Gi) + 2)) || !(li < 0) && (Bi(this.secondCell, ei[li], Ri[li], Wi[li]), this.secondId = mi[li], Bi(this.second, ei[li] + .5, Ri[li] + 1, Wi[li] + .5), !0)
      }
      place(ii, ui, Ui) {
        let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const Ri = Math.sqrt(this.earSq(Ui[0], Ui[1], Ui[2])),
          Wi = Math.max(0, Math.min(1, (9 - Ri) / 5)),
          mi = Math.sqrt(Ji(Ui[0], Ui[1] + ai, Ui[2], this.ear)),
          li = Math.max(ei, .6 * Wi * Math.min(1, 4 / mi));
        wi(this.placed[ui], Ui);
        const Gi = this.loops[ui];
        Gi ? Math.abs(li - this.levels[ui]) > .002 && (this.levels[ui] = li, Gi.setRelativeVolume(li)) : (this.levels[ui] = li, this.loops[ui] = ii.playSound(this.localPlayerId, "lavaNear", li, 1, void 0, !0), this.volumeWatch ??= oi.h.subscribe("appManagerUpdated|soundVolume", this.relevel), this.adWatch ??= oi.h.subscribe("appManagerUpdated|soundOnFromAd", this.relevel))
      }
      earSq(ii, ui, Ui) {
        const ei = ui - this.ear[1];
        return (ii - this.ear[0]) ** 2 + (ei * (ei > 0 ? this.upStretch : this.downStretch)) ** 2 + (Ui - this.ear[2]) ** 2
      }
      stopLoop(ii) {
        var ui;
        null === (ui = this.loops[ii]) || void 0 === ui || ui.stop(), this.loops[ii] = null
      }
    }
    const Mi = {
      panningModel: "equalpower",
      refDistance: 2
    };

    function bi() {
      return !0
    }

    function Ji(ii, ui, Ui, ei) {
      return (ii - ei[0]) ** 2 + (ui - ei[1]) ** 2 + (Ui - ei[2]) ** 2
    }

    function wi(ii, ui) {
      ii[0] = ui[0], ii[1] = ui[1], ii[2] = ui[2]
    }

    function Bi(ii, ui, Ui, ei) {
      ii[0] = ui, ii[1] = Ui, ii[2] = ei
    }

    function Li(ii) {
      let [ui, Ui] = ii;
      return ui + Math.random() * (Ui - ui)
    }
    const Ci = 17,
      iu = Math.ceil(4.25),
      uu = 64,
      Uu = 6 - .3 * Math.SQRT2,
      eu = {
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
        blendMode: Ri.d.Add,
        soft: !1
      },
      Ru = {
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
        blendMode: Ri.d.Add,
        soft: !1
      },
      Wu = {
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
        blendMode: Ri.d.Standard,
        soft: !1,
        texture: "pixel_puff_6"
      },
      mu = {
        ...Wu,
        size: [.165, .3],
        life: [2.2, 3.4],
        power: [.3, .5],
        lift: .08,
        spread: .12
      },
      lu = [.45, 0, .45],
      Gu = [.04, 0, .04],
      Iu = [.08, 0, .08],
      vu = [.35, 0, .35];

    function Su(ii, ui) {
      return Math.ceil((ui * ii.life[1] + 1) * ii.count)
    }
    const Pu = Su(eu, 4),
      Du = Su(Ru, .5),
      Zu = Su(Wu, .5),
      Xu = Su(mu, .6);

    function Qu(ii, ui, Ui, ei, Ri, Wi, mi) {
      ii.xs[ui] = Ui, ii.ys[ui] = ei, ii.zs[ui] = Ri, ii.blockIds[ui] = Wi, ii.surfaceYs[ui] = mi
    }

    function zu() {
      return {
        xs: new Int32Array(uu),
        ys: new Int32Array(uu),
        zs: new Int32Array(uu),
        blockIds: new Uint16Array(uu),
        surfaceYs: new Float32Array(uu)
      }
    }
    class Yu {
      constructor(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.localPlayerId = ii, this.sounds = ui, this.lava = new Uint8Array(65536), this.fluidColumn = Pi(), this.embers = new Zi.e(eu, Pu, lu), this.pops = new Zi.e(Ru, Du, Gu), this.popSmoke = new Zi.e(Wu, Zu, Iu), this.smoke = new Zi.e(mu, Xu, vu), this.drips = new Ei(this.lava, this.fluidColumn), this.dripping = !1, this.drawsParticles = !0, this.live = zu(), this.count = 0, this.next = zu(), this.seen = 0, this.nearLive = zu(), this.nearCount = 0, this.nearNext = zu(), this.nearSeen = 0, this.lavaNear = !1, this.lavaSeen = !1, this.eye = void 0, this.ear = [0, 0, 0], this.feetY = 0, this.band = 4, this.x0 = 0, this.y0 = 0, this.z0 = 0, this.lastSweepMs = -1 / 0, this.ids = new Uint16Array(iu * Ci), this.heights = new Int32Array(iu * Ci), this.emberBudget = 0, this.popBudget = 0, this.smokeBudget = 0, this.frame = 0, this.centre = [0, 0, 0], this.lights = new Qi;
        for (const Ui of function(ii) {
            return li.filter((ui => ui.family === ii)).flatMap((ii => [ii.stillId, ii.sourceId, ii.fallingId, ...ii.flowingIds]))
          }("lava")) this.lava[Ui] = 1;
        this.eye = ui ? new yi(ii, this.lava) : null
      }
      get sourceCount() {
        return this.count
      }
      drawNoParticles() {
        this.embers.hide(), this.pops.hide(), this.popSmoke.hide(), this.drawsParticles = !1, this.drips.reset(), this.smoke.hide()
      }
      onAfterRender(ii, ui) {
        this.frame++;
        const Ui = ii.particlesEnabled();
        if (!Ui && !this.sounds) return void this.reset(ii);
        const ei = this.eye;
        ei && (this.lavaNear || ei.busy) && ei.update(ii, performance.now()) && (this.lastSweepMs = -1 / 0);
        const Ri = Ui && this.drawsParticles;
        if (this.dripping && !Ri && this.drips.reset(), this.dripping = Ri, this.band < 4) this.sweepBand(ii);
        else {
          const ui = performance.now();
          if (ui - this.lastSweepMs >= 500) {
            const Ui = ii.getPositionView(this.localPlayerId);
            if (!Ui) return void this.reset(ii);
            this.lastSweepMs = ui, this.startSweep(Ui), this.sweepBand(ii)
          }
        }
        const Wi = Math.min(ui, 250) / 1e3;
        this.emit(ii, Wi, Ui), Ri && this.drips.update(ii, Wi, this.frame)
      }
      dispose(ii) {
        this.embers.dispose(), this.pops.dispose(), this.popSmoke.dispose(), this.smoke.dispose(), this.reset(ii)
      }
      reset(ii) {
        var ui, Ui;
        this.lights.clear(ii), this.count = 0, this.nearCount = 0, this.band = 4, this.lastSweepMs = -1 / 0, this.emberBudget = 0, this.popBudget = 0, this.drips.reset(), this.smokeBudget = 0, this.lavaNear = !1, this.lavaSeen = !1, null === (ui = this.eye) || void 0 === ui || ui.reset(ii), null === (Ui = this.sounds) || void 0 === Ui || Ui.stop()
      }
      startSweep(ii) {
        var ui;
        this.x0 = Math.floor(ii[0]) - 8, this.y0 = Math.floor(ii[1]) - 5, this.z0 = Math.floor(ii[2]) - 8, this.seen = 0, this.nearSeen = 0, this.lavaSeen = !1, this.ear[0] = ii[0], this.ear[1] = ii[1] + ai, this.ear[2] = ii[2], this.feetY = ii[1], this.band = 0, this.lights.NS(this.x0, this.y0, this.z0, Ci, 9), this.drips.beginSweep(), null === (ui = this.sounds) || void 0 === ui || ui.beginSweep(ii, this.y0, this.y0 + 5 + 3)
      }
      sweepBand(ii) {
        const {
          ids: ui,
          heights: Ui,
          next: ei,
          nearNext: Ri,
          ear: Wi,
          x0: mi,
          y0: li
        } = this, Gi = this.z0 + this.band * iu, Ii = Math.min(Gi + iu, this.z0 + Ci), vi = (Ii - Gi) * Ci;
        ii.readColumnTops(mi, Gi, mi + Ci, Ii, li, li + 9, this.lava, ui, Ui);
        const Si = ii.drawsLoweredFluidTops();
        for (let Qi = 0; Qi < vi; Qi++) {
          var Pi;
          const Ii = ui[Qi];
          if (0 === Ii) continue;
          this.lavaSeen = !0;
          const vi = mi + Qi % Ci,
            Di = Ui[Qi],
            Zi = Gi + Math.floor(Qi / Ci);
          if (this.lights.add(vi, li, Di, Zi), this.dripping && this.drips.consider(ii, vi, Di, Zi), !ii.isBlockInLoadedChunk(vi, Di + 1, Zi) || 0 !== ii.getBlockId(vi, Di + 1, Zi)) continue;
          null === (Pi = this.sounds) || void 0 === Pi || Pi.offer(vi, Di, Zi, Ii), this.seen++;
          const Xi = this.seen <= uu ? this.seen - 1 : Math.floor(Math.random() * this.seen),
            zi = Di + 1 - (Si ? (15 & this.fluidColumn[Ii]) / 16 : 0);
          Xi < uu && Qu(ei, Xi, vi, Di, Zi, Ii, zi);
          const Yi = vi + .5 - Wi[0],
            di = Zi + .5 - Wi[2],
            si = Math.max(Math.abs(zi - Wi[1]), Math.abs(zi - this.feetY));
          if (Yi * Yi + si * si + di * di <= Uu * Uu) {
            this.nearSeen++;
            const ii = this.nearSeen <= uu ? this.nearSeen - 1 : Math.floor(Math.random() * this.nearSeen);
            ii < uu && Qu(Ri, ii, vi, Di, Zi, Ii, zi)
          }
        }
        var Di, Zi, Xi;
        (this.band++, 4 === this.band) && (this.lights.finish(ii), this.lavaNear = this.lavaSeen, this.count = Math.min(this.seen, uu), this.next = this.live, this.live = ei, this.nearCount = Math.min(this.nearSeen, uu), this.nearNext = this.nearLive, this.nearLive = Ri, this.drips.endSweep(), null === (Di = this.sounds) || void 0 === Di || Di.endSweep(ii, ei, this.count, null !== (Zi = null === (Xi = this.eye) || void 0 === Xi ? void 0 : Xi.isInside) && void 0 !== Zi && Zi))
      }
      emit(ii, ui, Ui) {
        const ei = this.count;
        if (0 === ei) return this.emberBudget = 0, this.popBudget = 0, void(this.smokeBudget = 0);
        var Ri;
        (this.emberBudget = du(this.emberBudget, ei, 3, 4, ui), this.popBudget = du(this.popBudget, this.nearCount, 14, .5, ui), this.smokeBudget = du(this.smokeBudget, ei, 6, .6, ui), Ui && this.emberBudget >= 1 && this.pickCell(ii, this.live, ei, 0) && this.embers.emit(ii, this.centre, this.frame) && this.emberBudget--, Ui && this.smokeBudget >= 1 && this.pickCell(ii, this.live, ei, 0) && this.smoke.emit(ii, this.centre, this.frame) && this.smokeBudget--, this.popBudget >= 1 && this.nearCount > 0 && this.pickCell(ii, this.nearLive, this.nearCount, .3) && (!Ui || this.pops.emit(ii, this.centre, this.frame))) && (Ui && this.popSmoke.emit(ii, this.centre, this.frame), null === (Ri = this.sounds) || void 0 === Ri || Ri.pop(ii, this.centre), this.popBudget--)
      }
      pickCell(ii, ui, Ui, ei) {
        const Ri = Math.floor(Math.random() * Ui),
          Wi = ui.xs[Ri],
          mi = ui.ys[Ri],
          li = ui.zs[Ri];
        if (ii.getBlockId(Wi, mi, li) !== ui.blockIds[Ri] || 0 !== ii.getBlockId(Wi, mi + 1, li)) return !1;
        const Gi = this.centre;
        return Gi[0] = Wi + .5 + ei * (2 * Math.random() - 1), Gi[1] = ui.surfaceYs[Ri], Gi[2] = li + .5 + ei * (2 * Math.random() - 1), !0
      }
    }

    function du(ii, ui, Ui, ei, Ri) {
      return Math.min(ii + Math.min(ui / Ui, ei) * Ri, 2)
    }

    function su(ii, ui) {
      let Ui;
      const Ri = new Yu(ii, new Ai(ii, ui));
      return {
        onCreate(ii) {
          Ui = ii, (0, ei.e)() && Ri.drawNoParticles()
        },
        onAfterRender(ii) {
          Ri.onAfterRender(Ui, ii)
        },
        onClose() {
          Ri.dispose(Ui)
        }
      }
    }
  },
  65245: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => ei,
      e: () => li,
      f: () => Ri
    });
    const ei = 1 / .6;

    function Ri(ii, ui, Ui) {
      return {
        at: ii,
        colours: [ui, Ui],
        alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
      }
    }
    const Wi = {
      kind: "smokePuff"
    };

    function mi(ii) {
      const [
        [ui, Ui, ei],
        [Ri, Wi, mi]
      ] = ii.colours, [li, Gi] = "number" === typeof ii.alpha ? [ii.alpha, ii.alpha] : ii.alpha, Ii = {
        minColor: [ui, Ui, ei, li],
        maxColor: [Ri, Wi, mi, Gi]
      }, vi = [{
        timeFraction: 0,
        ...Ii
      }];
      return ii.hold && vi.push({
        timeFraction: ii.hold,
        ...Ii
      }), vi.push({
        timeFraction: 1,
        minColor: [ui, Ui, ei, 0],
        maxColor: [Ri, Wi, mi, 0]
      }), vi
    }
    class li {
      constructor(ii, ui, Ui) {
        this.style = ii, this.capacity = ui, this.half = Ui, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(ii, ui, Ui) {
        var ei;
        let Ri = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (Ui === this.lastFrame) return !1;
        if (this.lastFrame = Ui, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const Wi = null !== (ei = this.particles) && void 0 !== ei ? ei : this.make(ii, ui, Ui);
        return Wi && (Wi.moveTo(ui, this.half), Wi.emit(Ri)), !0
      }
      make(ii, ui, Ui) {
        if (Ui - this.failedFrame < this.retryFrames && Ui >= this.failedFrame) return null;
        const Ri = ii.createParticles(function(ii, ui) {
          var Ui, Ri;
          return {
            texture: null !== (Ui = ii.texture) && void 0 !== Ui ? Ui : ii.soft ? Wi : "square_particle",
            capacity: ui,
            minLifeTime: ii.life[0] / ei,
            maxLifeTime: ii.life[1] / ei,
            minEmitPower: ii.power[0] * ei,
            maxEmitPower: ii.power[1] * ei,
            minSize: ii.size[0],
            maxSize: ii.size[1],
            emitRate: 0,
            gravity: [0, ii.lift * ei * ei, 0],
            dir1: [-ii.spread, 1, -ii.spread],
            dir2: [ii.spread, 1, ii.spread],
            colorGradients: ii.ramp ? (Ri = ii.ramp, Ri.map((ii => {
              let {
                at: ui,
                colours: [
                  [Ui, ei, Ri],
                  [Wi, mi, li]
                ],
                alpha: Gi
              } = ii;
              return {
                timeFraction: ui,
                minColor: [Ui, ei, Ri, Gi],
                maxColor: [Wi, mi, li, Gi]
              }
            }))) : mi(ii),
            blendMode: ii.blendMode,
            shrinkFrom: ii.shrinkFrom
          }
        }(this.style, this.capacity), {
          pos: ui,
          half: this.half
        });
        return Ri.isLive() ? (this.retryFrames = 0, this.particles = Ri, Ri) : (Ri.dispose(), this.failedFrame = Ui, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var ii;
        null === (ii = this.particles) || void 0 === ii || ii.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  44148: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => mi
    });
    var ei = Ui(966),
      Ri = Ui(121);
    const Wi = new Set(["mali_midgard", "powervr_rogue", "adreno_3_5"]);

    function mi() {
      return "undefined" !== typeof window && (ii = (0, Ri.isMobile)(), ui = (0, ei.b)(), ii && null !== ui && Wi.has(ui));
      var ii, ui
    }
  },
  65258: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Gi,
      h: () => li
    });
    var ei = Ui(10003),
      Ri = Ui(10045),
      Wi = Ui(10052);
    const mi = Ri.o.map((ii => {
      let {
        dx: ui,
        dz: Ui
      } = ii;
      return [ui, 0, Ui]
    }));

    function li(ii) {
      const ui = ei.n[ii];
      return !!ui && ii !== ei.e && !ui.model && !ui.lP && !1 !== ui.solid && !ui.dF
    }
    class Gi {
      constructor(ii) {
        this.model = ii, this.reshapeOffsets = [...mi, [0, -1, 0]]
      }
      handles(ii) {
        const ui = ei.n[ii];
        return (null === ui || void 0 === ui ? void 0 : ui.model) === this.model && void 0 !== ui.attachedTop
      }
      affects(ii) {
        return this.handles(ii) || li(ii) || (0, Wi.l)(ei.n[ii])
      }
      shape(ii, ui, Ui, mi, Gi) {
        let Ii = this.handles(ii(ui, Ui + 1, mi)) ? Ri.i : 0;
        return Ri.o.forEach(((Gi, vi) => {
          let {
            dx: Si,
            dz: Pi
          } = Gi;
          const Di = ii(ui + Si, Ui, mi + Pi);
          (this.handles(Di) || li(Di) || function(ii, ui) {
            const Ui = ei.n[ii];
            return (0, Wi.l)(Ui) && (0, Wi.j)(Ui.meta.rot) === (0 !== Ri.o[ui].dx)
          }(Di, vi)) && (Ii |= 1 << vi)
        })), (0, ei.q)((0, Ri.l)(ei.n[Gi].meta.rootName, Ii))
      }
    }
  },
  8182: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Ri,
      h: () => ei,
      l: () => Wi,
      m: () => Gi,
      n: () => mi
    });
    const ei = ["sine", "triangle", "square", "sawtooth"],
      Ri = 55,
      Wi = {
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

    function mi(ii) {
      return "string" !== typeof ii ? ii : Object.hasOwn(Wi, ii) ? Wi[ii] : null
    }

    function li(ii, ui, Ui) {
      return Math.min(Ui, Math.max(ui, ii))
    }

    function Gi(ii) {
      const ui = li(ii.durationMs, 10, 500),
        Ui = li(ii.attackMs, 0, ui),
        {
          intonation: Ri
        } = ii;
      return {
        waveform: ei.includes(ii.waveform) ? ii.waveform : "sine",
        pitchHz: li(ii.pitchHz, 20, 4e3),
        glideSemitones: li(ii.glideSemitones, -24, 24),
        durationMs: ui,
        attackMs: Ui,
        releaseMs: li(ii.releaseMs, 0, ui - Ui),
        lowpassHz: null === ii.lowpassHz ? null : li(ii.lowpassHz, 20, 2e4),
        volume: li(ii.volume, 0, 2),
        intonation: {
          variationSemitones: li(Ri.variationSemitones, 0, 6),
          declineSemitones: li(Ri.declineSemitones, 0, 12),
          questionRiseSemitones: li(Ri.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: li(Ri.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: li(ii.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);