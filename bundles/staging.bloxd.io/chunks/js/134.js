export const id = 134;
export const ids = [134];
export const modules = {
  8774: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => uC,
      d: () => DC
    });
    var IC = zC(8778),
      wC = zC(481);
    const cC = 120,
      gC = 260,
      yC = 1.15,
      kC = 1.2,
      GC = 2,
      vC = 1.08,
      pC = .8,
      nC = .95,
      MC = 8,
      NC = "[\"')\\]\u300d\u300f\uff09]*",
      iC = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${NC}$`),
      tC = new RegExp(`[?\uff1f]${NC}$`),
      JC = new RegExp(`[!\uff01]${NC}$`),
      fC = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      UC = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      SC = new RegExp(`[${UC}]`),
      PC = new RegExp(`[${UC}]|[^${UC}]+`, "g"),
      WC = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function VC(CC) {
      let FC = 2166136261;
      for (let zC = 0; zC < CC.length; zC++) FC ^= CC.charCodeAt(zC), FC = Math.imul(FC, 16777619);
      return (FC >>> 0) / 4294967295 * 2 - 1
    }

    function aC(CC) {
      var FC;
      if (SC.test(CC)) return 1;
      const zC = CC.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        IC = zC.replace(/[^0-9]/g, "");
      if (IC.length > 0 && !/\p{L}/u.test(zC)) return Math.min(IC.length, 4);
      const wC = null !== (FC = zC.match(WC)) && void 0 !== FC ? FC : [];
      if (0 === wC.length) {
        var cC, gC;
        const CC = null !== (cC = null === (gC = zC.match(/\p{L}/gu)) || void 0 === gC ? void 0 : gC.length) && void 0 !== cC ? cC : 0;
        return 0 === CC ? 0 : Math.min(Math.max(1, Math.round(CC / 2.5)), MC)
      }
      const yC = zC.replace(/[^\p{L}]/gu, ""),
        kC = wC.length > 1 && "e" === wC.at(-1) && yC.endsWith("e") && !yC.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(CC.replace(/[^\p{L}]/gu, ""));
      return Math.min(wC.length - (kC ? 1 : 0), MC)
    }

    function HC(CC) {
      return CC.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function RC(CC) {
      const FC = CC.replace(/[^\p{L}]/gu, "");
      return FC.length >= 2 && FC === FC.toUpperCase() && FC !== FC.toLowerCase()
    }

    function OC(CC) {
      const FC = [];
      for (const IC of (0, wC.Gc)(CC))
        if ("string" === typeof IC)
          for (const CC of IC.split(/(\s+)/)) {
            if ("" === CC) continue;
            if (/^\s+$/.test(CC)) {
              FC.push({
                kind: "space",
                text: CC
              });
              continue
            }
            if (!SC.test(CC)) {
              FC.push({
                kind: "word",
                text: CC,
                delayMs: 0
              });
              continue
            }
            let IC = !0;
            for (const wC of null !== (zC = CC.match(PC)) && void 0 !== zC ? zC : []) {
              var zC;
              const CC = FC.at(-1);
              IC || "word" !== (null === CC || void 0 === CC ? void 0 : CC.kind) || SC.test(wC) || /[\p{L}\p{N}]/u.test(wC) ? (IC || FC.push({
                kind: "space",
                text: "\u200b"
              }), FC.push({
                kind: "word",
                text: wC,
                delayMs: 0
              }), IC = !1) : CC.text += wC
            }
          } else FC.push({
            kind: "icon",
            text: IC.icon,
            delayMs: 0
          });
      return FC
    }

    function bC(CC, FC) {
      var zC;
      const wC = FC && (0, IC.m)(FC),
        MC = null !== (zC = null === wC || void 0 === wC ? void 0 : wC.syllableMs) && void 0 !== zC ? zC : IC.d,
        NC = OC(CC),
        UC = [];
      let SC = [];
      for (const IC of NC) "space" !== IC.kind && (SC.push(IC), iC.test(IC.text) && (UC.push(SC), SC = []));
      UC.push(SC);
      const PC = [];
      let WC = 0;
      for (const IC of UC) {
        var bC, xC;
        const CC = null !== (bC = null === (xC = IC.at(-1)) || void 0 === xC ? void 0 : xC.text) && void 0 !== bC ? bC : "",
          FC = tC.test(CC),
          zC = JC.test(CC),
          NC = IC.map((CC => "word" === CC.kind ? aC(CC.text) : 1)),
          UC = NC.findLastIndex((CC => CC > 0));
        for (const [tC, JC] of IC.entries()) {
          const CC = "word" === JC.kind,
            IC = NC[tC];
          JC.delayMs = WC;
          for (let cC = 0; wC && cC < IC; cC++) {
            const {
              intonation: gC
            } = wC;
            let NC = UC > 0 ? -gC.declineSemitones * (tC / UC) : 0;
            NC += VC(`${HC(JC.text)}|${cC}`) * gC.variationSemitones;
            const iC = Math.min(1, gC.variationSemitones);
            let fC = wC.glideSemitones,
              SC = 1;
            zC && (NC += gC.exclaimLiftSemitones, SC *= yC), FC && tC === UC && (NC += gC.questionRiseSemitones * (IC > 1 ? .5 + .5 * cC / (IC - 1) : 1), cC === IC - 1 && (fC = Math.abs(fC) + gC.questionRiseSemitones / 2)), CC && RC(JC.text) && (NC += GC * iC, SC *= kC), IC > 1 && 0 === cC && (NC += pC * iC, SC *= vC), PC.push({
              atMs: WC + cC * MC,
              semitones: NC,
              glideSemitones: fC,
              durationMs: cC < IC - 1 ? Math.min(wC.durationMs, MC * nC) : wC.durationMs,
              level: SC
            })
          }
          WC += IC * MC + (iC.test(JC.text) ? gC : fC.test(JC.text) ? cC : 0)
        }
      }
      return {
        pieces: NC.map((CC => "space" === CC.kind ? CC : "icon" === CC.kind ? {
          kind: "icon",
          icon: CC.text,
          delayMs: CC.delayMs
        } : {
          kind: "word",
          text: CC.text,
          delayMs: CC.delayMs
        })),
        blips: PC
      }
    }
    var xC = zC(1598),
      ZC = zC(1623),
      EC = zC(2753);

    function QC(CC) {
      if ("string" === typeof CC) return CC;
      const FC = ZC.e.get().getCurrentLanguageCode();
      return (0, xC.s)(FC, CC.translationKey, (0, xC.r)(CC.params, EC.d.shown))
    }

    function DC(CC) {
      const FC = void 0 === CC.voice ? null : (0, IC.o)(CC.voice),
        zC = FC && (0, IC.m)(FC);
      return {
        plan: bC(QC(CC.line), zC),
        synth: zC
      }
    }

    function uC(CC) {
      const FC = [];
      let zC = [];
      for (const [wC, cC] of CC.entries()) {
        var IC;
        "space" === cC.kind && (" " !== cC.text || "icon" !== (null === (IC = CC[wC + 1]) || void 0 === IC ? void 0 : IC.kind)) ? (zC.length > 0 && FC.push(zC), FC.push([cC]), zC = []) : zC.push(cC)
      }
      return zC.length > 0 && FC.push(zC), FC
    }
  },
  65920: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => QF
    });
    var IC = zC(44935),
      wC = zC(4830),
      cC = zC(10792),
      gC = zC(10683);
    const yC = cC.t.map((CC => {
        const FC = (0, cC.l)(CC.source, CC.reach).map((CC => gC.h[CC].id)),
          zC = "water" === CC.family;
        return Object.freeze({
          name: CC.kind,
          family: CC.family,
          reach: CC.reach,
          stepTicks: zC ? 5 : 10,
          slopeDistance: zC ? 4 : 2,
          sourceId: gC.h[CC.source].id,
          fallingId: gC.h[(0, cC.k)(CC.source)].id,
          flowingIds: Object.freeze(FC),
          makesSources: "placedWater" === CC.kind,
          stillId: gC.h[CC.still].id
        })
      })),
      kC = new Map;
    for (const DF of yC) kC.set(DF.sourceId, Object.freeze({
      kind: DF,
      state: "source",
      distance: 0
    })), kC.set(DF.fallingId, Object.freeze({
      kind: DF,
      state: "falling",
      distance: 0
    })), DF.flowingIds.forEach(((CC, FC) => {
      kC.set(CC, Object.freeze({
        kind: DF,
        state: "flowing",
        distance: FC + 1
      }))
    }));
    const GC = new Uint8Array(65536);
    for (const [DF, uF] of kC) GC[DF] = "source" === uF.state ? 1 : 2;
    const vC = new Map;
    for (const DF of yC) vC.set(DF.stillId, DF.family);
    gC.h.Obsidian.id, gC.h["Messy Stone"].id;

    function pC(CC, FC) {
      return FC && "water" === CC ? 2 : 0
    }

    function nC() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : MC() + 1,
        FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cC.i,
        zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : cC.e;
      const IC = new Uint8Array(CC);
      for (const cC of yC) {
        const gC = ("water" === cC.family ? 1 : 2) << 4,
          yC = FC && "water" === cC.family ? 128 : 0,
          GC = gC | yC | pC(cC.family, FC);
        for (const FC of [cC.stillId, cC.sourceId]) FC < CC && (IC[FC] = GC);
        for (const FC of [cC.fallingId, ...cC.flowingIds]) FC < CC && (IC[FC] = zC ? gC | yC | 64 | ("flowing" !== (wC = kC.get(FC)).state ? 0 : 2 + Math.round(12 * wC.distance / wC.kind.reach)) : GC)
      }
      var wC;
      return IC
    }

    function MC() {
      let CC = 0;
      for (const FC of yC) CC = Math.max(CC, FC.stillId, FC.sourceId, FC.fallingId, ...FC.flowingIds);
      return CC
    }
    var NC = zC(65908),
      iC = zC(46016);
    class tC {
      constructor() {
        this.bounds = new Int32Array(6 * iC.i), this.next = new Float64Array(4 * iC.i), this.sent = new Float64Array(4 * iC.i), this.zD = 0, this.midX = 0, this.midY = 0, this.midZ = 0
      }
      Gn(CC, FC, zC, IC, wC) {
        this.midX = CC + IC / 2, this.midY = FC + wC / 2, this.midZ = zC + IC / 2;
        const cC = this.bounds;
        for (let gC = 0; gC < cC.length; gC += 6) cC[gC] = cC[gC + 1] = cC[gC + 2] = 2147483647, cC[gC + 3] = cC[gC + 4] = cC[gC + 5] = -2147483648
      }
      add(CC, FC, zC, IC) {
        const wC = (CC >= this.midX ? 1 : 0) | (zC >= this.midY ? 2 : 0) | (IC >= this.midZ ? 4 : 0),
          cC = this.bounds,
          gC = 6 * wC;
        cC[gC] = Math.min(cC[gC], CC), cC[gC + 1] = Math.min(cC[gC + 1], FC), cC[gC + 2] = Math.min(cC[gC + 2], IC), cC[gC + 3] = Math.max(cC[gC + 3], CC), cC[gC + 4] = Math.max(cC[gC + 4], zC), cC[gC + 5] = Math.max(cC[gC + 5], IC)
      }
      finish(CC) {
        const FC = this.bounds,
          zC = this.next;
        zC.fill(0);
        let IC = 0;
        for (let wC = 0; wC < FC.length; wC += 6) {
          if (FC[wC] > FC[wC + 3]) continue;
          const CC = FC[wC + 3] + 1 - FC[wC],
            cC = FC[wC + 4] + 1 - FC[wC + 1],
            gC = FC[wC + 5] + 1 - FC[wC + 2],
            yC = 4 * IC;
          zC[yC] = FC[wC] + CC / 2, zC[yC + 1] = FC[wC + 1] + cC / 2, zC[yC + 2] = FC[wC + 2] + gC / 2, zC[yC + 3] = Math.sqrt(CC * CC + cC * cC + gC * gC) / 2 + 8, IC++
        }
        this.send(CC, IC)
      }
      clear(CC) {
        this.next.fill(0), this.send(CC, 0)
      }
      send(CC, FC) {
        const {
          next: zC,
          sent: IC
        } = this;
        let wC = FC === this.zD;
        for (let cC = 0; wC && cC < zC.length; cC++) wC = zC[cC] === IC[cC];
        wC || (IC.set(zC), this.zD = FC, CC.setLavaLights(IC, FC))
      }
    }
    var JC = zC(65926);
    const fC = 16,
      UC = Math.sqrt(16 / 24),
      SC = .05,
      PC = [
        [240, 110, 32],
        [232, 98, 26]
      ],
      WC = {
        power: [0, 0],
        lift: 0,
        spread: 0,
        count: 1,
        blendMode: wC.e.Standard,
        soft: !1
      },
      VC = {
        colours: PC,
        alpha: 1,
        size: [.08, .09],
        life: [2, 2],
        ...WC,
        hold: .95
      },
      aC = {
        ...VC,
        life: [UC, UC],
        lift: -24,
        hold: .7
      };

    function HC(CC) {
      return Math.sqrt(2 * (CC / 4 - SC) / 24)
    }

    function RC(CC) {
      if (0 === CC) return aC;
      const FC = HC(CC) + .05;
      return {
        ...aC,
        life: [FC, FC],
        hold: .9
      }
    }

    function OC(CC) {
      const FC = gC.h[CC];
      return 0 !== CC && !FC.model && !FC.dn && !FC.transTex
    }
    const bC = [(0, NC.g)(0, ...PC), (0, NC.g)(.35, [228, 92, 24], [220, 84, 22]), (0, NC.g)(.85, [206, 70, 18], [198, 64, 16]), (0, NC.g)(1, [196, 62, 16], [188, 56, 14])],
      xC = {
        ...WC,
        ramp: bC,
        size: [.09, .12],
        life: [.8, 1.4],
        shrinkFrom: .82
      },
      ZC = [0, 0, 0];
    var EC = function(CC) {
      return CC[CC.Free = 0] = "Free", CC[CC.Hanging = 1] = "Hanging", CC[CC.Falling = 2] = "Falling", CC
    }(EC || {});

    function QC() {
      return {
        xs: new Int32Array(fC),
        ys: new Int32Array(fC),
        zs: new Int32Array(fC),
        ceilings: new Uint16Array(fC)
      }
    }
    class DC {
      constructor(CC, FC) {
        this.lava = CC, this.fluidColumn = FC, this.hang = new NC.e(VC, 4, ZC), this.land = new NC.e(xC, 4, ZC), this.falls = Array.from({
          length: 33
        }, ((CC, FC) => new NC.e(RC(FC), 4, ZC))), this.live = QC(), this.count = 0, this.next = QC(), this.seen = 0, this.budget = 0, this.drips = Array.from({
          length: 4
        }, (() => ({
          phase: EC.Free,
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
      consider(CC, FC, zC, IC) {
        let wC = zC;
        for (; wC > zC - 2 + 1 && this.lava[CC.getBlockId(FC, wC - 1, IC)];) wC--;
        const cC = wC - 1,
          gC = CC.getBlockId(FC, cC, IC);
        if (!(0, JC.d)(gC) || !this.dripsUnder(CC, FC, cC, IC)) return;
        this.seen++;
        const yC = this.seen <= fC ? this.seen - 1 : Math.floor(Math.random() * this.seen);
        if (yC < fC) {
          const CC = this.next;
          CC.xs[yC] = FC, CC.ys[yC] = cC, CC.zs[yC] = IC, CC.ceilings[yC] = gC
        }
      }
      endSweep() {
        this.count = Math.min(this.seen, fC);
        const CC = this.next;
        this.next = this.live, this.live = CC
      }
      update(CC, FC, zC) {
        this.active > 0 && this.step(CC, FC, zC), 0 !== this.count ? (this.budget = Math.min(this.budget + Math.min(this.count / 20, 1) * FC, 1), this.budget >= 1 && this.active < 4 && this.start(CC, zC) && this.budget--) : this.budget = 0
      }
      reset() {
        this.count = 0, this.budget = 0;
        for (const CC of this.drips) CC.phase = EC.Free;
        this.active = 0, this.hang.dispose(), this.land.dispose();
        for (const CC of this.falls) CC.dispose()
      }
      dripsUnder(CC, FC, zC, IC) {
        return 0 === CC.getBlockId(FC, zC - 1, IC) && CC.isBlockInLoadedChunk(FC, zC - 1, IC)
      }
      start(CC, FC) {
        const zC = Math.floor(Math.random() * this.count),
          IC = this.live,
          wC = IC.xs[zC],
          cC = IC.ys[zC],
          yC = IC.zs[zC];
        if (CC.getBlockId(wC, cC, yC) !== IC.ceilings[zC] || !this.lava[CC.getBlockId(wC, cC + 1, yC)] || !this.dripsUnder(CC, wC, cC, yC)) return !1;
        const kC = this.drips.find((CC => CC.phase === EC.Free)),
          GC = kC.at;
        if (GC[0] = wC + .5 + .35 * (2 * Math.random() - 1), GC[1] = cC - SC, GC[2] = yC + .5 + .35 * (2 * Math.random() - 1), !this.hang.emit(CC, GC, FC)) return !1;
        kC.phase = EC.Hanging, kC.timer = 2, kC.drop = 0, kC.speck = !1;
        let vC = 0;
        for (let pC = cC - 2; pC > cC - 1 - 8; pC--) {
          const FC = CC.getBlockId(wC, pC, yC);
          if (0 !== FC) {
            if (gC.h[FC].dn) {
              const zC = !OC(vC) && FC < this.fluidColumn.length && CC.drawsLoweredFluidTops() ? 15 & this.fluidColumn[FC] : 0;
              kC.drop = Math.ceil((16 * (cC - pC - 1) + zC) / 4);
              break
            }
            if (CC.isSolidToPlayerBlockId(FC)) {
              kC.speck = (0, JC.d)(FC), kC.drop = 4 * (cC - pC - (kC.speck ? 1 : 0));
              break
            }
            vC = FC
          } else vC = FC
        }
        return this.active++, !0
      }
      step(CC, FC, zC) {
        for (const IC of this.drips) {
          if (IC.phase === EC.Free) continue;
          if (IC.timer -= FC, IC.timer > 0) continue;
          if (IC.phase === EC.Hanging) {
            this.falls[IC.drop].emit(CC, IC.at, zC) && (IC.phase = EC.Falling, IC.timer = IC.drop ? HC(IC.drop) + .05 : UC);
            continue
          }
          const wC = this.at;
          wC[0] = IC.at[0], wC[1] = IC.at[1] + SC - IC.drop / 4 + .03, wC[2] = IC.at[2], IC.speck && !this.land.emit(CC, wC, zC) || (IC.phase = EC.Free, this.active--)
        }
      }
    }
    class uC {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
        this.marginMs = CC, this.dryMs = FC, this.in = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.fresh = !1
      }
      get isIn() {
        return this.in
      }
      update(CC, FC, zC) {
        if (CC === this.in) return !1;
        if (this.in = CC, CC) {
          const CC = zC - this.outSinceMs;
          return this.fresh = Number.isNaN(CC) || CC >= this.dryMs - this.marginMs, this.inSinceMs = zC, !1
        }
        const IC = zC - this.inSinceMs;
        this.outSinceMs = zC;
        const wC = this.marginMs;
        return FC && IC >= 250 - wC && (this.fresh || IC >= 1500 - wC)
      }
      reset() {
        this.in = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.fresh = !1
      }
    }
    class qC {
      constructor() {
        this.held = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.redip = !1, this.dryFromMs = 1 / 0
      }
      get isIn() {
        return this.held
      }
      get busy() {
        return this.held || this.inSinceMs !== 1 / 0
      }
      update(CC, FC, zC) {
        return CC ? (this.outSinceMs = -1 / 0, this.redip && zC - this.dryFromMs >= 1e3 && (this.redip = !1), this.dryFromMs = 1 / 0, !this.held && (this.inSinceMs === 1 / 0 && (this.inSinceMs = zC), zC - this.inSinceMs >= (this.redip ? 1e3 : 200) && (this.held = !0, this.redip = !1, !0))) : (this.inSinceMs = 1 / 0, this.held ? (this.outSinceMs === -1 / 0 && (this.outSinceMs = zC), zC - this.outSinceMs >= (FC ? 1e3 : 150) && (this.held = !1, !0)) : (this.dryFromMs === 1 / 0 && (this.dryFromMs = zC), !1))
      }
      lift(CC) {
        this.reset(), this.redip = !0, this.dryFromMs = CC
      }
      reset() {
        this.held = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.redip = !1, this.dryFromMs = 1 / 0
      }
    }
    class dC {
      constructor(CC, FC) {
        this.localPlayerId = CC, this.lava = FC, this.hold = new qC, this.surface = new uC(100, 800)
      }
      get isInside() {
        return this.hold.isIn
      }
      get busy() {
        return this.hold.busy
      }
      update(CC, FC) {
        const zC = this.inLava(CC);
        if (this.surface.update(zC, !0, FC) && this.hold.isIn) return this.hold.lift(FC), CC.setLavaMuffle(!1), !0;
        const IC = !zC && this.hold.isIn && CC.isAlive(this.localPlayerId) && this.bodyInLava(CC);
        return !!this.hold.update(zC, IC, FC) && (CC.setLavaMuffle(this.hold.isIn), !0)
      }
      reset(CC) {
        this.hold.isIn && CC.setLavaMuffle(!1), this.hold.reset(), this.surface.reset()
      }
      inLava(CC) {
        const FC = CC.getCameraPosition(),
          zC = Math.floor(FC[0]),
          IC = Math.floor(FC[1]),
          wC = Math.floor(FC[2]);
        return !!(Number.isFinite(zC) && Number.isFinite(IC) && Number.isFinite(wC)) && (0 !== this.lava[CC.getBlockId(zC, IC, wC)] && CC.isAlive(this.localPlayerId))
      }
      bodyInLava(CC) {
        const FC = CC.getPositionView(this.localPlayerId);
        if (!FC) return !1;
        const zC = Math.floor(FC[0]),
          IC = Math.floor(FC[1]),
          wC = Math.floor(FC[2]);
        return 0 !== this.lava[CC.getBlockId(zC, IC, wC)] || 0 !== this.lava[CC.getBlockId(zC, IC + 1, wC)]
      }
    }
    var hC = zC(169),
      TC = zC(990);
    const BC = 20,
      XC = 400,
      mC = 17 / 7,
      LC = 17 / 3,
      lC = 64,
      eC = Math.ceil(5) + 1,
      sC = Math.ceil(2) + 1,
      jC = eC * sC * eC;

    function KC(CC, FC, zC, IC) {
      const wC = FC - CC[0],
        cC = YC(zC - CC[1]),
        gC = IC - CC[2];
      return wC * wC + cC * cC + gC * gC
    }

    function YC(CC) {
      const FC = Math.abs(CC);
      return FC <= 3 ? FC : 3 + (FC - 3) * (CC > 0 ? LC : mC)
    }
    const rC = new Uint8Array(65536);
    for (const DF of function(CC) {
        return yC.filter((FC => FC.family === CC)).flatMap((CC => [CC.stillId, CC.sourceId, CC.fallingId, ...CC.flowingIds]))
      }("lava")) rC[DF] = 1;
    class AC {
      constructor(CC) {
        this.ear = CC, this.cubes = new Int32Array(3 * jC).fill(2147483647), this.versions = new Float64Array(jC).fill(-1), this.readAt = new Float64Array(jC).fill(-1 / 0), this.counts = new Uint8Array(jC), this.tops = new Int8Array(jC * lC).fill(-1), this.ids = new Uint16Array(lC), this.heights = new Int32Array(lC), this.next = jC, this.roundMs = -1 / 0, this.hasReread = !1, this.bestSlot = -1, this.bestColumn = 0, this.bestSq = 0
      }
      beginSweep() {
        this.hasReread = !1
      }
      step(CC, FC) {
        if (this.next === jC) {
          if (FC - this.roundMs < 500) return;
          this.next = 0, this.roundMs = FC
        }
        const {
          ear: zC
        } = this, IC = Math.floor((zC[0] - BC) / 8), wC = Math.floor((zC[1] - 10 - 1) / 8), cC = Math.floor((zC[2] - BC) / 8);
        for (let gC = 0; gC < 12 && this.next < jC; gC++) {
          const zC = this.next++,
            gC = IC + zC % eC,
            yC = cC + Math.floor(zC / eC) % eC,
            kC = wC + Math.floor(zC / (eC * eC));
          if (this.cubeSq(gC, kC, yC) < XC && this.refresh(CC, gC, kC, yC, FC)) return
        }
      }
      nearest(CC, FC, zC, IC, wC) {
        for (let cC = 0; cC < 6; cC++) {
          this.bestSlot = -1, this.bestSq = FC;
          let cC = -1,
            gC = FC;
          for (let CC = 0; CC < jC; CC++) {
            const FC = 0 === this.counts[CC] ? 1 / 0 : this.slotSq(CC);
            FC < gC && (gC = FC, cC = CC)
          }
          if (cC < 0) return FC;
          this.searchCube(cC, zC, IC);
          for (let CC = 0; CC < jC; CC++) CC !== cC && 0 !== this.counts[CC] && this.slotSq(CC) < this.bestSq && this.searchCube(CC, zC, IC);
          const yC = this.bestSlot;
          if (yC < 0) return FC;
          const kC = yC * lC + this.bestColumn,
            GC = 8 * this.cubes[3 * yC] + this.bestColumn % 8,
            vC = 8 * this.cubes[3 * yC + 1] + this.tops[kC],
            pC = 8 * this.cubes[3 * yC + 2] + Math.floor(this.bestColumn / 8);
          if (wC.id = CC.getBlockId(GC, vC, pC), 0 !== rC[wC.id] && 0 === CC.getBlockId(GC, vC + 1, pC)) return wC.cell[0] = GC, wC.cell[1] = vC, wC.cell[2] = pC, this.bestSq;
          this.markUnread(yC), this.hasReread ? (this.tops[kC] = -1, this.counts[yC]--) : (this.hasReread = !0, this.refresh(CC, this.cubes[3 * yC], this.cubes[3 * yC + 1], this.cubes[3 * yC + 2], performance.now()))
        }
        return FC
      }
      reset() {
        this.roundMs !== -1 / 0 && (this.versions.fill(-1), this.readAt.fill(-1 / 0), this.counts.fill(0), this.next = jC, this.roundMs = -1 / 0)
      }
      searchCube(CC, FC, zC) {
        const IC = 8 * this.cubes[3 * CC],
          wC = 8 * this.cubes[3 * CC + 1],
          cC = 8 * this.cubes[3 * CC + 2];
        for (let gC = 0; gC < lC; gC++) {
          const yC = this.tops[CC * lC + gC];
          if (yC < 0) continue;
          const kC = IC + gC % 8,
            GC = wC + yC,
            vC = cC + Math.floor(gC / 8),
            pC = KC(this.ear, kC + .5, GC + 1, vC + .5);
          pC < this.bestSq && (kC + .5 - FC[0]) ** 2 + (GC + 1 - FC[1]) ** 2 + (vC + .5 - FC[2]) ** 2 >= zC * zC && (this.bestSq = pC, this.bestSlot = CC, this.bestColumn = gC)
        }
      }
      refresh(CC, FC, zC, IC, wC) {
        var cC;
        const gC = hC.e.mod(FC, eC) + eC * (hC.e.mod(IC, eC) + eC * hC.e.mod(zC, sC)),
          yC = this.cubes[3 * gC] === FC && this.cubes[3 * gC + 1] === zC && this.cubes[3 * gC + 2] === IC,
          kC = TC.j.yn / 8,
          GC = Math.floor(FC / kC),
          vC = Math.floor(zC / kC),
          pC = Math.floor(IC / kC),
          nC = CC.getChunkVersion(GC, vC, pC);
        if (null === nC) return this.counts[gC] = 0, this.markUnread(gC), !1;
        const MC = hC.e.mod(zC, kC) === kC - 1 ? nC + (null !== (cC = CC.getChunkVersion(GC, vC + 1, pC)) && void 0 !== cC ? cC : 0) : nC;
        if (yC && (this.versions[gC] === MC || wC - this.readAt[gC] < 5e3)) return !1;
        this.cubes[3 * gC] = FC, this.cubes[3 * gC + 1] = zC, this.cubes[3 * gC + 2] = IC, this.versions[gC] = MC, this.readAt[gC] = wC;
        const NC = 8 * FC,
          iC = 8 * zC,
          tC = 8 * IC,
          {
            ids: JC,
            heights: fC,
            tops: UC
          } = this;
        CC.readColumnTops(NC, tC, NC + 8, tC + 8, iC, iC + 8, rC, JC, fC);
        let SC = 0;
        for (let PC = 0; PC < lC; PC++) {
          let FC = -1;
          if (0 !== JC[PC]) {
            const zC = NC + PC % 8,
              IC = fC[PC],
              wC = tC + Math.floor(PC / 8);
            CC.isBlockInLoadedChunk(zC, IC + 1, wC) && 0 === CC.getBlockId(zC, IC + 1, wC) && (FC = IC - iC, SC++)
          }
          UC[gC * lC + PC] = FC
        }
        return this.counts[gC] = SC, !0
      }
      markUnread(CC) {
        this.versions[CC] = -1, this.readAt[CC] = -1 / 0
      }
      slotSq(CC) {
        return this.cubeSq(this.cubes[3 * CC], this.cubes[3 * CC + 1], this.cubes[3 * CC + 2])
      }
      cubeSq(CC, FC, zC) {
        const {
          ear: IC
        } = this;
        return KC(IC, hC.e.clamp(IC[0], 8 * CC + .5, 8 * (CC + 1) - .5), hC.e.clamp(IC[1], 8 * FC + 1, 8 * (FC + 1)), hC.e.clamp(IC[2], 8 * zC + .5, 8 * (zC + 1) - .5))
      }
    }
    var oC = zC(14459);
    const CF = [.5, .75],
      FF = [.9, 1.1],
      zF = TC.j.rN * TC.j.playerEyeToHeightRatio;
    class IF {
      constructor(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cF;
        this.localPlayerId = CC, this.ambientLoops = FC, this.loops = [null, null], this.levels = [0, 0], this.quietAt = [1 / 0, 1 / 0], this.placed = [
          [0, 0, 0],
          [0, 0, 0]
        ], this.ear = [0, 0, 0], this.far = new AC(this.ear), this.nearest = [0, 0, 0], this.nearestSq = XC, this.nearestCell = [0, 0, 0], this.nearestId = 0, this.firstCell = [0, 0, 0], this.firstId = 0, this.secondCell = [0, 0, 0], this.secondId = 0, this.second = [0, 0, 0], this.found = {
          cell: [0, 0, 0],
          id: 0
        }, this.popAt = [0, 0, 0], this.popSettings = {
          iF: this.popAt,
          maxHearDist: 6,
          refDistance: 2
        }, this.loopsOn = !0
      }
      readAhead(CC, FC) {
        this.loopsOn && this.far.step(CC, FC)
      }
      beginSweep(CC) {
        GF(this.ear, CC[0], CC[1] + zF, CC[2]), this.far.beginSweep(), this.nearestSq = XC, this.loopsOn = this.ambientLoops()
      }
      offer(CC, FC, zC, IC) {
        if (!this.loopsOn) return;
        const wC = KC(this.ear, CC + .5, FC + 1, zC + .5);
        wC < this.nearestSq && (this.nearestSq = wC, GF(this.nearestCell, CC, FC, zC), kF(this.nearest, this.nearestCell), this.nearestId = IC)
      }
      endSweep(CC, FC, zC, IC) {
        const wC = this.loopsOn ? this.far.nearest(CC, this.nearestSq, this.ear, 0, this.found) : this.nearestSq;
        wC < this.nearestSq && (this.nearestSq = wC, yF(this.nearestCell, this.found.cell), kF(this.nearest, this.nearestCell), this.nearestId = this.found.id);
        const cC = this.nearestSq < XC;
        if (!this.loopsOn || !cC && !IC) return this.quieten(0), void this.quieten(1);
        cC || (GF(this.nearest, this.ear[0], this.ear[1] - zF, this.ear[2]), this.nearestId = -1), this.loops[1] && gF(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[1]) < gF(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[0]) && (this.loops.reverse(), this.placed.reverse(), this.levels.reverse(), this.quietAt.reverse(), yF(this.secondCell, this.firstCell), this.secondId = this.firstId, yF(this.second, this.placed[1])), this.place(CC, 0, this.nearest, IC ? .5 : 0), yF(this.firstCell, this.nearestCell), this.firstId = this.nearestId, this.pickSecond(CC, FC, zC) ? this.place(CC, 1, this.second) : this.quieten(1)
      }
      pop(CC, FC) {
        var zC;
        if (gF(FC[0], FC[1], FC[2], this.ear) > 36) return;
        const IC = (0, oC.c)("lavaPop");
        IC && (yF(this.popAt, FC), null === (zC = CC.playSound(this.localPlayerId, IC, vF(CF), vF(FF), this.popSettings)) || void 0 === zC || zC.setPannerAttr(wF))
      }
      loopAt(CC) {
        return this.loops[CC] ? this.placed[CC] : null
      }
      stop() {
        this.stopLoop(0), this.stopLoop(1), this.far.reset()
      }
      pickSecond(CC, FC, zC) {
        let {
          xs: IC,
          ys: wC,
          zs: cC,
          blockIds: gC
        } = FC, yC = -1, kC = XC;
        for (let JC = 0; JC < zC; JC++) {
          const CC = IC[JC] + .5,
            FC = wC[JC] + 1,
            zC = cC[JC] + .5;
          if (gF(CC, FC, zC, this.nearest) < 25) continue;
          const gC = KC(this.ear, CC, FC, zC);
          gC < kC && (kC = gC, yC = JC)
        }
        const GC = this.far.nearest(CC, kC, this.nearest, 5, this.found),
          vC = GC < kC;
        kC = GC;
        const [pC, nC, MC] = this.secondCell, [NC, iC, tC] = this.second;
        if (this.loops[1] && CC.getBlockId(pC, nC, MC) === this.secondId && 0 === CC.getBlockId(pC, nC + 1, MC) && gF(NC, iC, tC, this.nearest) >= 25 && Math.sqrt(KC(this.ear, NC, iC, tC)) < Math.min(BC, Math.sqrt(kC) + 2)) return !0;
        if (vC) yF(this.secondCell, this.found.cell), this.secondId = this.found.id;
        else {
          if (!(yC >= 0)) return !1;
          GF(this.secondCell, IC[yC], wC[yC], cC[yC]), this.secondId = gC[yC]
        }
        return kF(this.second, this.secondCell), !0
      }
      place(CC, FC, zC) {
        let IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const wC = Math.sqrt(KC(this.ear, zC[0], zC[1], zC[2])),
          cC = Math.max(IC, .5 * Math.max(0, 1 - wC / BC) ** 1.5);
        yF(this.placed[FC], zC), this.quietAt[FC] = 1 / 0;
        let gC = this.loops[FC];
        var yC;
        (gC || (gC = this.loops[FC] = CC.playSound(this.localPlayerId, "lavaNear", 0, 1, void 0, !0), this.levels[FC] = 0), Math.abs(cC - this.levels[FC]) > .002) && (this.levels[FC] = cC, null === (yC = gC) || void 0 === yC || yC.fadeRelativeVolume(cC, 550))
      }
      quieten(CC) {
        const FC = this.loops[CC];
        if (!FC) return;
        const zC = performance.now();
        this.quietAt[CC] === 1 / 0 ? (this.quietAt[CC] = zC, this.levels[CC] = 0, FC.fadeRelativeVolume(0, 550)) : zC - this.quietAt[CC] >= 550 && this.stopLoop(CC)
      }
      stopLoop(CC) {
        var FC;
        null === (FC = this.loops[CC]) || void 0 === FC || FC.stop(), this.loops[CC] = null, this.levels[CC] = 0, this.quietAt[CC] = 1 / 0
      }
    }
    const wF = {
      panningModel: "equalpower",
      refDistance: 2
    };

    function cF() {
      return !0
    }

    function gF(CC, FC, zC, IC) {
      return (CC - IC[0]) ** 2 + (FC - IC[1]) ** 2 + (zC - IC[2]) ** 2
    }

    function yF(CC, FC) {
      CC[0] = FC[0], CC[1] = FC[1], CC[2] = FC[2]
    }

    function kF(CC, FC) {
      GF(CC, FC[0] + .5, FC[1] + 1, FC[2] + .5)
    }

    function GF(CC, FC, zC, IC) {
      CC[0] = FC, CC[1] = zC, CC[2] = IC
    }

    function vF(CC) {
      let [FC, zC] = CC;
      return FC + Math.random() * (zC - FC)
    }
    const pF = 17,
      nF = Math.ceil(4.25),
      MF = 64,
      NF = 6 - .3 * Math.SQRT2,
      iF = {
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
        blendMode: wC.e.Add,
        soft: !1
      },
      tF = {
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
        blendMode: wC.e.Add,
        soft: !1
      },
      JF = {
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
        blendMode: wC.e.Standard,
        soft: !1,
        texture: "pixel_puff_6"
      },
      fF = {
        ...JF,
        size: [.165, .3],
        life: [2.2, 3.4],
        power: [.3, .5],
        lift: .08,
        spread: .12
      },
      UF = [.45, 0, .45],
      SF = [.04, 0, .04],
      PF = [.08, 0, .08],
      WF = [.35, 0, .35];

    function VF(CC, FC) {
      return Math.ceil((FC * CC.life[1] + 1) * CC.count)
    }
    const aF = VF(iF, 4),
      HF = VF(tF, .5),
      RF = VF(JF, .5),
      OF = VF(fF, .6);

    function bF(CC, FC, zC, IC, wC, cC, gC) {
      CC.xs[FC] = zC, CC.ys[FC] = IC, CC.zs[FC] = wC, CC.blockIds[FC] = cC, CC.surfaceYs[FC] = gC
    }

    function xF() {
      return {
        xs: new Int32Array(MF),
        ys: new Int32Array(MF),
        zs: new Int32Array(MF),
        blockIds: new Uint16Array(MF),
        surfaceYs: new Float32Array(MF)
      }
    }
    class ZF {
      constructor(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.localPlayerId = CC, this.sounds = FC, this.lava = rC, this.fluidColumn = nC(), this.embers = new NC.e(iF, aF, UF), this.pops = new NC.e(tF, HF, SF), this.popSmoke = new NC.e(JF, RF, PF), this.smoke = new NC.e(fF, OF, WF), this.drips = new DC(this.lava, this.fluidColumn), this.dripping = !1, this.drawsParticles = !0, this.live = xF(), this.count = 0, this.next = xF(), this.seen = 0, this.nearLive = xF(), this.nearCount = 0, this.nearNext = xF(), this.nearSeen = 0, this.lavaNear = !1, this.lavaSeen = !1, this.eye = void 0, this.ear = [0, 0, 0], this.feetY = 0, this.band = 4, this.x0 = 0, this.y0 = 0, this.z0 = 0, this.lastSweepMs = -1 / 0, this.ids = new Uint16Array(nF * pF), this.heights = new Int32Array(nF * pF), this.emberBudget = 0, this.popBudget = 0, this.smokeBudget = 0, this.frame = 0, this.centre = [0, 0, 0], this.lights = new tC, this.eye = FC ? new dC(CC, this.lava) : null
      }
      get sourceCount() {
        return this.count
      }
      drawNoParticles() {
        this.embers.hide(), this.pops.hide(), this.popSmoke.hide(), this.drawsParticles = !1, this.drips.reset(), this.smoke.hide()
      }
      onAfterRender(CC, FC) {
        this.frame++;
        const zC = CC.particlesEnabled();
        if (!zC && !this.sounds) return void this.reset(CC);
        const IC = this.eye;
        IC && (this.lavaNear || IC.busy) && IC.update(CC, performance.now()) && (this.lastSweepMs = -1 / 0);
        const wC = zC && this.drawsParticles;
        if (this.dripping && !wC && this.drips.reset(), this.dripping = wC, this.band < 4) {
          var cC;
          if (this.sweepBand(CC), FC >= 50) null === (cC = this.sounds) || void 0 === cC || cC.readAhead(CC, performance.now())
        } else {
          const FC = performance.now();
          if (FC - this.lastSweepMs >= 500) {
            const zC = CC.getPositionView(this.localPlayerId);
            if (!zC) return void this.reset(CC);
            this.lastSweepMs = FC, this.startSweep(zC), this.sweepBand(CC)
          } else {
            var gC;
            null === (gC = this.sounds) || void 0 === gC || gC.readAhead(CC, FC)
          }
        }
        const yC = Math.min(FC, 250) / 1e3;
        this.emit(CC, yC, zC), wC && this.drips.update(CC, yC, this.frame)
      }
      dispose(CC) {
        this.embers.dispose(), this.pops.dispose(), this.popSmoke.dispose(), this.smoke.dispose(), this.reset(CC)
      }
      reset(CC) {
        var FC, zC;
        this.lights.clear(CC), this.count = 0, this.nearCount = 0, this.band = 4, this.lastSweepMs = -1 / 0, this.emberBudget = 0, this.popBudget = 0, this.drips.reset(), this.smokeBudget = 0, this.lavaNear = !1, this.lavaSeen = !1, null === (FC = this.eye) || void 0 === FC || FC.reset(CC), null === (zC = this.sounds) || void 0 === zC || zC.stop()
      }
      startSweep(CC) {
        var FC;
        this.x0 = Math.floor(CC[0]) - 8, this.y0 = Math.floor(CC[1]) - 5, this.z0 = Math.floor(CC[2]) - 8, this.seen = 0, this.nearSeen = 0, this.lavaSeen = !1, this.ear[0] = CC[0], this.ear[1] = CC[1] + zF, this.ear[2] = CC[2], this.feetY = CC[1], this.band = 0, this.lights.Gn(this.x0, this.y0, this.z0, pF, 9), this.drips.beginSweep(), null === (FC = this.sounds) || void 0 === FC || FC.beginSweep(CC)
      }
      sweepBand(CC) {
        const {
          ids: FC,
          heights: zC,
          next: IC,
          nearNext: wC,
          ear: cC,
          x0: gC,
          y0: yC
        } = this, kC = this.z0 + this.band * nF, GC = Math.min(kC + nF, this.z0 + pF), vC = (GC - kC) * pF;
        CC.readColumnTops(gC, kC, gC + pF, GC, yC, yC + 9, this.lava, FC, zC);
        const pC = CC.drawsLoweredFluidTops();
        for (let tC = 0; tC < vC; tC++) {
          var nC;
          const GC = FC[tC];
          if (0 === GC) continue;
          this.lavaSeen = !0;
          const vC = gC + tC % pF,
            MC = zC[tC],
            NC = kC + Math.floor(tC / pF);
          if (this.lights.add(vC, yC, MC, NC), this.dripping && this.drips.consider(CC, vC, MC, NC), !CC.isBlockInLoadedChunk(vC, MC + 1, NC) || 0 !== CC.getBlockId(vC, MC + 1, NC)) continue;
          null === (nC = this.sounds) || void 0 === nC || nC.offer(vC, MC, NC, GC), this.seen++;
          const iC = this.seen <= MF ? this.seen - 1 : Math.floor(Math.random() * this.seen),
            JC = MC + 1 - (pC ? (15 & this.fluidColumn[GC]) / 16 : 0);
          iC < MF && bF(IC, iC, vC, MC, NC, GC, JC);
          const fC = vC + .5 - cC[0],
            UC = NC + .5 - cC[2],
            SC = Math.max(Math.abs(JC - cC[1]), Math.abs(JC - this.feetY));
          if (fC * fC + SC * SC + UC * UC <= NF * NF) {
            this.nearSeen++;
            const CC = this.nearSeen <= MF ? this.nearSeen - 1 : Math.floor(Math.random() * this.nearSeen);
            CC < MF && bF(wC, CC, vC, MC, NC, GC, JC)
          }
        }
        var MC, NC, iC;
        (this.band++, 4 === this.band) && (this.lights.finish(CC), this.lavaNear = this.lavaSeen, this.count = Math.min(this.seen, MF), this.next = this.live, this.live = IC, this.nearCount = Math.min(this.nearSeen, MF), this.nearNext = this.nearLive, this.nearLive = wC, this.drips.endSweep(), null === (MC = this.sounds) || void 0 === MC || MC.endSweep(CC, IC, this.count, null !== (NC = null === (iC = this.eye) || void 0 === iC ? void 0 : iC.isInside) && void 0 !== NC && NC))
      }
      emit(CC, FC, zC) {
        const IC = this.count;
        if (0 === IC) return this.emberBudget = 0, this.popBudget = 0, void(this.smokeBudget = 0);
        var wC;
        (this.emberBudget = EF(this.emberBudget, IC, 3, 4, FC), this.popBudget = EF(this.popBudget, this.nearCount, 14, .5, FC), this.smokeBudget = EF(this.smokeBudget, IC, 6, .6, FC), zC && this.emberBudget >= 1 && this.pickCell(CC, this.live, IC, 0) && this.embers.emit(CC, this.centre, this.frame) && this.emberBudget--, zC && this.smokeBudget >= 1 && this.pickCell(CC, this.live, IC, 0) && this.smoke.emit(CC, this.centre, this.frame) && this.smokeBudget--, this.popBudget >= 1 && this.nearCount > 0 && this.pickCell(CC, this.nearLive, this.nearCount, .3) && (!zC || this.pops.emit(CC, this.centre, this.frame))) && (zC && this.popSmoke.emit(CC, this.centre, this.frame), null === (wC = this.sounds) || void 0 === wC || wC.pop(CC, this.centre), this.popBudget--)
      }
      pickCell(CC, FC, zC, IC) {
        const wC = Math.floor(Math.random() * zC),
          cC = FC.xs[wC],
          gC = FC.ys[wC],
          yC = FC.zs[wC];
        if (CC.getBlockId(cC, gC, yC) !== FC.blockIds[wC] || 0 !== CC.getBlockId(cC, gC + 1, yC)) return !1;
        const kC = this.centre;
        return kC[0] = cC + .5 + IC * (2 * Math.random() - 1), kC[1] = FC.surfaceYs[wC], kC[2] = yC + .5 + IC * (2 * Math.random() - 1), !0
      }
    }

    function EF(CC, FC, zC, IC, wC) {
      return Math.min(CC + Math.min(FC / zC, IC) * wC, 2)
    }

    function QF(CC, FC) {
      let zC;
      const wC = new ZF(CC, new IF(CC, FC));
      return {
        onCreate(CC) {
          zC = CC, (0, IC.d)() && wC.drawNoParticles()
        },
        onAfterRender(CC) {
          wC.onAfterRender(zC, CC)
        },
        onClose() {
          wC.dispose(zC)
        }
      }
    }
  },
  65916: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => NC
    });
    const IC = "skyblockLoot";
    var wC = zC(3348),
      cC = zC(4830);

    function gC(CC, FC) {
      return [{
        timeFraction: 0,
        minColor: [255 * CC[0], 255 * CC[1], 255 * CC[2], 1],
        maxColor: [255 * FC[0], 255 * FC[1], 255 * FC[2], 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }]
    }
    const yC = [0, 0, 0],
      kC = {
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
        dir1: yC,
        dir2: yC,
        blendMode: cC.e.OneOne
      },
      GC = {
        ...kC,
        colorGradients: gC([1, .88, .38], [1, .65, .15])
      },
      vC = {
        ...kC,
        colorGradients: gC([.55, .95, 1], [.9, 1, 1])
      },
      pC = [.5, .5, .5],
      nC = {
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
        colorGradients: gC([1, .12, .12], [1, .35, .2]),
        blendMode: cC.e.OneOne
      };
    class MC {
      constructor(CC) {
        this.onlyOwn = CC, this.drops = new Map
      }
      Mn(CC, FC) {
        if ("overflowFlash" === FC.kind) {
          const [zC, IC, wC] = FC.position, cC = CC.createParticles(nC, {
            pos: [zC, IC, wC],
            half: pC
          });
          return cC.emit(18), void cC.stop()
        }
        this.drops.has(FC.itemId) || !CC.isLocalPlayer(FC.owner) && this.onlyOwn() || this.drops.set(FC.itemId, {
          owner: FC.owner,
          cosmetic: FC.cosmetic,
          pickupDelayCleared: !1,
          seen: !1,
          markedAt: performance.now(),
          lastMovingAt: 0,
          lastPosition: [0, 0, 0],
          particles: null
        })
      }
      tn(CC) {
        if (0 === this.drops.size) return;
        const FC = performance.now(),
          zC = CC.getCameraPosition();
        let IC = 0;
        for (const cC of this.drops.values()) null !== cC.particles && IC++;
        for (const [cC, gC] of this.drops) {
          const yC = CC.getPositionView(cC);
          if (null === yC) {
            var wC;
            if (gC.seen || FC - gC.markedAt > 5e3) null !== gC.particles && IC--, null === (wC = gC.particles) || void 0 === wC || wC.stop(), this.drops.delete(cC);
            continue
          }
          gC.cosmetic || !CC.isLocalPlayer(gC.owner) || gC.pickupDelayCleared || (CC.clearPickupDelay(cC), gC.pickupDelayCleared = !0);
          const kC = gC.lastPosition,
            pC = gC.seen && (yC[0] - kC[0]) ** 2 + (yC[1] - kC[1]) ** 2 + (yC[2] - kC[2]) ** 2 > 4e-4,
            nC = (yC[0] - zC[0]) ** 2 + (yC[1] - zC[1]) ** 2 + (yC[2] - zC[2]) ** 2 < 2025;
          gC.seen = !0, kC[0] = yC[0], kC[1] = yC[1], kC[2] = yC[2], pC && (gC.lastMovingAt = FC), null !== gC.particles && (!nC || FC - gC.lastMovingAt > 500) && (gC.particles.stop(), gC.particles = null, IC--), pC && nC && null === gC.particles && IC < 32 && (gC.particles = CC.createParticles(gC.cosmetic ? vC : GC, {
            pos: yC
          }), IC++), null !== gC.particles && (gC.particles.moveTo(yC), gC.particles.setEmitRate(pC ? 12 : 0)), !pC && null === gC.particles && FC - Math.max(gC.lastMovingAt, gC.markedAt) > 2e3 && this.drops.delete(cC)
        }
      }
      dispose() {
        for (const FC of this.drops.values()) {
          var CC;
          null === (CC = FC.particles) || void 0 === CC || CC.stop()
        }
        this.drops.clear()
      }
    }

    function NC() {
      let CC, FC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wC.e;
      const zC = new MC(FC);
      return {
        onCreate(FC) {
          CC = FC
        },
        onReceivedMessageFromServer(FC, wC) {
          FC === IC && zC.Mn(CC, wC)
        },
        tn() {
          zC.tn(CC)
        },
        onClose() {
          zC.dispose()
        }
      }
    }
  },
  65908: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => IC,
      e: () => kC,
      g: () => wC
    });
    const IC = 1 / .6;

    function wC(CC, FC, zC) {
      return {
        at: CC,
        colours: [FC, zC],
        alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
      }
    }
    const cC = {
      kind: "smokePuff"
    };

    function gC(CC, FC) {
      var zC, wC;
      return {
        texture: null !== (zC = CC.texture) && void 0 !== zC ? zC : CC.soft ? cC : "square_particle",
        capacity: FC,
        minLifeTime: CC.life[0] / IC,
        maxLifeTime: CC.life[1] / IC,
        minEmitPower: CC.power[0] * IC,
        maxEmitPower: CC.power[1] * IC,
        minSize: CC.size[0],
        maxSize: CC.size[1],
        emitRate: 0,
        gravity: [0, CC.lift * IC * IC, 0],
        dir1: [-CC.spread, 1, -CC.spread],
        dir2: [CC.spread, 1, CC.spread],
        colorGradients: CC.ramp ? (wC = CC.ramp, wC.map((CC => {
          let {
            at: FC,
            colours: [
              [zC, IC, wC],
              [cC, gC, yC]
            ],
            alpha: kC
          } = CC;
          return {
            timeFraction: FC,
            minColor: [zC, IC, wC, kC],
            maxColor: [cC, gC, yC, kC]
          }
        }))) : yC(CC),
        blendMode: CC.blendMode,
        shrinkFrom: CC.shrinkFrom
      }
    }

    function yC(CC) {
      const [
        [FC, zC, IC],
        [wC, cC, gC]
      ] = CC.colours, [yC, kC] = "number" === typeof CC.alpha ? [CC.alpha, CC.alpha] : CC.alpha, GC = {
        minColor: [FC, zC, IC, yC],
        maxColor: [wC, cC, gC, kC]
      }, vC = [{
        timeFraction: 0,
        ...GC
      }];
      return CC.hold && vC.push({
        timeFraction: CC.hold,
        ...GC
      }), vC.push({
        timeFraction: 1,
        minColor: [FC, zC, IC, 0],
        maxColor: [wC, cC, gC, 0]
      }), vC
    }
    class kC {
      constructor(CC, FC, zC) {
        this.style = CC, this.capacity = FC, this.half = zC, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(CC, FC, zC) {
        var IC;
        let wC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (zC === this.lastFrame) return !1;
        if (this.lastFrame = zC, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const cC = null !== (IC = this.particles) && void 0 !== IC ? IC : this.make(CC, FC, zC);
        return cC && (cC.moveTo(FC, this.half), cC.emit(wC)), !0
      }
      make(CC, FC, zC) {
        if (zC - this.failedFrame < this.retryFrames && zC >= this.failedFrame) return null;
        const IC = CC.createParticles(gC(this.style, this.capacity), {
          pos: FC,
          half: this.half
        });
        return IC.isLive() ? (this.retryFrames = 0, this.particles = IC, IC) : (IC.dispose(), this.failedFrame = zC, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var CC;
        null === (CC = this.particles) || void 0 === CC || CC.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  44935: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => gC
    });
    var IC = zC(1031),
      wC = zC(119);
    const cC = new Set(["mali_midgard", "powervr_rogue", "adreno_3_5"]);

    function gC() {
      return "undefined" !== typeof window && (CC = (0, wC.isMobile)(), FC = (0, IC.b)(), CC && null !== FC && cC.has(FC));
      var CC, FC
    }
  },
  65926: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => GC,
      d: () => yC
    });
    var IC = zC(10683),
      wC = zC(10731),
      cC = zC(10738);
    const gC = wC.o.map((CC => {
      let {
        dx: FC,
        dz: zC
      } = CC;
      return [FC, 0, zC]
    }));

    function yC(CC) {
      const FC = IC.h[CC];
      return !!FC && CC !== IC.e && !FC.model && !FC.dn && !1 !== FC.solid && !FC.CB
    }

    function kC(CC, FC) {
      const zC = IC.h[CC];
      return (0, cC.l)(zC) && (0, cC.i)(zC.meta.rot) === (0 !== wC.o[FC].dx)
    }
    class GC {
      constructor(CC) {
        this.model = CC, this.reshapeOffsets = [...gC, [0, -1, 0]]
      }
      handles(CC) {
        const FC = IC.h[CC];
        return (null === FC || void 0 === FC ? void 0 : FC.model) === this.model && void 0 !== FC.attachedTop
      }
      affects(CC) {
        return this.handles(CC) || yC(CC) || (0, cC.l)(IC.h[CC])
      }
      shape(CC, FC, zC, cC, gC) {
        let GC = this.handles(CC(FC, zC + 1, cC)) ? wC.k : 0;
        return wC.o.forEach(((IC, wC) => {
          let {
            dx: gC,
            dz: vC
          } = IC;
          const pC = CC(FC + gC, zC, cC + vC);
          (this.handles(pC) || yC(pC) || kC(pC, wC)) && (GC |= 1 << wC)
        })), (0, IC.j)((0, wC.l)(IC.h[gC].meta.rootName, GC))
      }
    }
  },
  8778: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => wC,
      f: () => IC,
      j: () => cC,
      m: () => kC,
      o: () => gC
    });
    const IC = ["sine", "triangle", "square", "sawtooth"],
      wC = 55,
      cC = {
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

    function gC(CC) {
      return "string" !== typeof CC ? CC : Object.hasOwn(cC, CC) ? cC[CC] : null
    }

    function yC(CC, FC, zC) {
      return Math.min(zC, Math.max(FC, CC))
    }

    function kC(CC) {
      const FC = yC(CC.durationMs, 10, 500),
        zC = yC(CC.attackMs, 0, FC),
        {
          intonation: wC
        } = CC;
      return {
        waveform: IC.includes(CC.waveform) ? CC.waveform : "sine",
        pitchHz: yC(CC.pitchHz, 20, 4e3),
        glideSemitones: yC(CC.glideSemitones, -24, 24),
        durationMs: FC,
        attackMs: zC,
        releaseMs: yC(CC.releaseMs, 0, FC - zC),
        lowpassHz: null === CC.lowpassHz ? null : yC(CC.lowpassHz, 20, 2e4),
        volume: yC(CC.volume, 0, 2),
        intonation: {
          variationSemitones: yC(wC.variationSemitones, 0, 6),
          declineSemitones: yC(wC.declineSemitones, 0, 12),
          questionRiseSemitones: yC(wC.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: yC(wC.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: yC(CC.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);