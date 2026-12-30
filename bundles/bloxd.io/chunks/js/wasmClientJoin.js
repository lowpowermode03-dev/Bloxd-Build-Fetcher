export const id = 83;
export const ids = [83];
export const modules = {
  10254: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => bm,
      c: () => Jm,
      f: () => um,
      h: () => Pm,
      l: () => Dm
    });
    var am = Qm(10263),
      Xm = Qm(1567),
      Om = Qm(32),
      nm = Qm(822),
      gm = Qm(1493),
      Ym = Qm(2365),
      cm = Qm(10258),
      Km = Qm(2507),
      ym = Qm(1717),
      em = Qm(1700);
    const Fm = 216e5,
      bm = new Set(["seat_lost", "socket_unopened", "socket_timeout_unopened"]),
      Vm = "gameServerRoute";

    function Dm(mm, xm) {
      return mm.replace(/\/\/[^/:?]+/, `//${xm}`)
    }

    function um(mm) {
      return new URL(mm).hostname
    }
    async function Pm(mm, xm) {
      const Qm = performance.now(),
        am = await (0, gm.p)(mm, {
          cache: "no-store"
        }, xm, (async mm => {
          const xm = Math.round(performance.now() - Qm);
          return {
            answer: await tm(mm),
            ms: xm
          }
        }));
      return null !== am && void 0 !== am ? am : {
        answer: "none",
        ms: 0
      }
    }
    async function tm(mm) {
      if (!mm.ok) {
        const xm = await mm.text().catch((() => ""));
        return 403 === mm.status && xm === am.e ? "ipv6Refused" : "other"
      }
      const xm = await mm.json().catch((() => null));
      return "object" === typeof xm && null !== xm && Number.isFinite(xm.version) ? "ours" : "other"
    }
    const Jm = new class {
      constructor(mm) {
        this.deps = mm, this.autoRetriesLeft = 1, this.aliasFailedAt = null, this.directRttTimed = !1
      }
      hostFor(mm) {
        return (0, am.p)(mm) && this.holdsAlias() ? (0, am.h)(mm) : mm
      }
      async afterJoinFailed(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        if (!this.deps.enabled) return null;
        const Xm = um(mm);
        return (0, am.n)(Xm) ? await this.afterAliasJoinFailed(Xm, xm, Qm) : void 0 !== xm.gameServerUnreachable && this.checksJoinsTo(Xm) && this.settle(await this.check(Xm)) ? "reroute" : null
      }
      afterAttemptFailed(mm, xm) {
        let {
          joinFailure: Qm
        } = xm;
        this.deps.enabled && void 0 !== Qm && "refused" !== Qm.at && (0, am.p)(um(mm)) && this.deps.report("game_server_route", `direct_join_failed:${Qm.at}`, Qm.code)
      }
      async afterEarlySilence(mm, xm) {
        const Qm = um(mm),
          Xm = this.stored();
        if ((0, am.n)(Qm) && "cloudflare" === (null === Xm || void 0 === Xm ? void 0 : Xm.route) && Xm.until - this.deps.now() <= Fm && this.deps.storage.removeItem(Vm), !this.deps.enabled || !(0, am.p)(Qm)) return null;
        const Om = (0, am.h)(Qm),
          nm = this.probeHost(Om, 4e3);
        if (await this.deps.silenceSwitchOff()) return null;
        const {
          answer: gm
        } = await nm;
        return "ours" !== gm ? "none" === gm ? "unanswered" : null : (this.deps.report("game_server_route", "early_silence", xm), Dm(mm, Om))
      }
      afterCarried(mm) {
        this.deps.report("game_server_route", "early_silence_carried", mm), "cloudflare" !== this.heldRoute() && this.store({
          route: "cloudflare",
          until: this.deps.now() + Fm
        })
      }
      holdsAlias() {
        return this.deps.enabled && "cloudflare" === this.heldRoute()
      }
      aliasFailurePending() {
        return null !== this.aliasFailedAt
      }
      hasAutoRetry() {
        return this.autoRetriesLeft > 0
      }
      takeAutoRetry() {
        return !(this.autoRetriesLeft <= 0) && (this.autoRetriesLeft--, !0)
      }
      async waitToRetry(mm) {
        const xm = 1e3 + 2e3 * this.deps.random();
        return await this.deps.sleep(xm, mm).then((() => !0), (() => !1))
      }
      afterAutoRetryJoined(mm) {
        this.deps.enabled && this.deps.report("game_server_route", "cf_retry_joined", mm)
      }
      afterAutoRetryFailed(mm) {
        if (!this.deps.enabled) return;
        if (null === mm) return void this.deps.report("game_server_route", "cf_retry_failed:matchmake", 0);
        const {
          joinFailure: xm
        } = mm;
        void 0 === xm ? this.deps.report("game_server_route", "cf_retry_failed:other", 0) : "refused" === xm.at ? this.deps.report("game_server_route", "cf_retry_failed:refused", xm.code) : this.deps.report("game_server_route", `cf_retry_failed:${xm.at}`, xm.code)
      }
      afterMatchmade(mm) {
        if (!this.deps.enabled || null === this.aliasFailedAt) return;
        const xm = (0, am.n)(um(mm));
        this.deps.report("game_server_route", xm ? "manual_retry_cf" : "manual_retry_direct", this.deps.now() - this.aliasFailedAt), this.aliasFailedAt = null
      }
      async checkStalledJoin(mm, xm, Qm) {
        const am = um(mm);
        if (!this.deps.enabled || !this.checksJoinsTo(am) || !await this.deps.seatLegs.whenSlow(xm)) return null;
        const Xm = this.deps.seatLegs.answered,
          Om = await this.check(am);
        return Qm() ? this.settle(Om) ? "blocked" : "reported" : "blocked" !== Om.outcome || xm.aborted || this.deps.seatLegs.answered !== Xm ? null : (this.settle(Om), "blocked")
      }
      afterAliasJoinLeft(mm) {
        this.deps.enabled && this.deps.report("game_server_route", "cf_join_left", mm)
      }
      afterJoined(mm) {
        if (!this.deps.enabled) return;
        this.aliasFailedAt = null;
        const xm = um(mm),
          Qm = (0, am.n)(xm);
        if (!Qm && !(0, am.p)(xm)) return;
        Qm && this.deps.report("game_server_route", "cf_join", 0);
        const Xm = Qm || this.deps.random() < .01,
          Om = this.deps.sampledPage && !this.directRttTimed;
        if (!Xm && !Om) return;
        this.directRttTimed = !0;
        const nm = Qm ? (0, am.k)(xm) : xm;
        this.deps.delay(2e4).then((async () => {
          await this.reportRtt(nm, "direct", "direct_failed"), Xm && await this.reportRtt((0, am.h)(nm), "cf", "cf_failed")
        }))
      }
      async afterAliasJoinFailed(mm, xm, Qm) {
        var am;
        let {
          gameServerUnreachable: Xm,
          joinFailure: Om
        } = xm;
        return void 0 === Om ? null : "refused" === Om.at ? (this.deps.report("game_server_route", "cf_join_refused", Om.code), null) : (this.deps.report("game_server_route", `cf_join_failed:${Om.at}`, Om.code), null !== Qm && this.deps.report("game_server_route", "cf_failed_since_route", Qm), this.aliasFailedAt = this.deps.now(), void 0 === Xm ? null : "cloudflare" === (null === (am = this.stored()) || void 0 === am ? void 0 : am.route) && "ours" === (await this.probeHost(mm)).answer ? "cloudflare" === this.heldRoute() && bm.has(Om.at) ? "retry" : null : (this.deps.report("game_server_route", "cf_unreachable", 0), this.store({
          route: "direct",
          until: this.deps.now() + 36e5
        }), null))
      }
      checksJoinsTo(mm) {
        return (0, am.p)(mm) && "direct" !== this.heldRoute()
      }
      settle(mm) {
        let {
          outcome: xm,
          cfMs: Qm
        } = mm;
        return this.deps.report("game_server_route", xm, Qm), "blocked" === xm && (this.store({
          route: "cloudflare",
          until: this.deps.now() + 1728e5
        }), !0)
      }
      async check(mm) {
        const xm = this.probeHost((0, am.h)(mm));
        if ("none" !== (await this.probeHost(mm)).answer) return {
          outcome: "direct_reachable",
          cfMs: 0
        };
        const {
          answer: Qm,
          ms: Xm
        } = await xm;
        return "ours" !== Qm && "ipv6Refused" !== Qm ? {
          outcome: "cf_unreachable",
          cfMs: 0
        } : "none" !== (await this.probeHost(mm)).answer ? {
          outcome: "direct_reachable",
          cfMs: Xm
        } : {
          outcome: "ipv6Refused" === Qm ? "blocked_ipv6" : "blocked",
          cfMs: Xm
        }
      }
      async reportRtt(mm, xm, Qm) {
        const am = "ours" === (await this.probeHost(mm)).answer ? await this.probeHost(mm) : null;
        "ours" === (null === am || void 0 === am ? void 0 : am.answer) ? this.deps.report("game_server_rtt", xm, am.ms): this.deps.report("game_server_rtt", Qm, 0)
      }
      probeHost(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 8e3;
        return this.deps.probe(`https://${mm}/version`, xm)
      }
      stored() {
        return function(mm) {
          if ("object" !== typeof mm || null === mm) return null;
          const {
            route: xm,
            until: Qm
          } = mm;
          return "cloudflare" !== xm && "direct" !== xm || "number" !== typeof Qm ? null : {
            route: xm,
            until: Qm
          }
        }(this.deps.storage.getItem(Vm))
      }
      heldRoute() {
        const mm = this.stored();
        return null !== mm && mm.until > this.deps.now() ? mm.route : null
      }
      store(mm) {
        this.deps.storage.setItem(Vm, mm)
      }
    }({
      storage: Om.f,
      silenceSwitchOff: () => (0, em.c)(Xm.m, {
        maxAgeMs: 0,
        timeoutMs: 4e3
      }),
      probe: Pm,
      report: Km.P,
      sampledPage: ym.e,
      enabled: !(0, nm.isDiscordClient)(),
      now: Date.now,
      random: Math.random,
      delay: mm => new Promise((xm => {
        setTimeout(xm, mm)
      })),
      sleep: Ym.d,
      seatLegs: cm.i
    })
  },
  44412: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Xm,
      h: () => Km
    });
    const am = new TextDecoder;

    function Xm(mm) {
      const xm = new Om(mm),
        Qm = xm.value();
      if (xm.at !== mm.length) throw new Error(`msgpack: ${mm.length-xm.at} bytes after the value`);
      return Qm
    }
    class Om {
      constructor(mm) {
        this.bytes = mm, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(mm.buffer, mm.byteOffset, mm.byteLength)
      }
      value() {
        const mm = this.u8();
        if (mm <= 127) return mm;
        if (mm >= 224) return mm - 256;
        if (mm >= 128 && mm <= 143) return this.map(15 & mm);
        if (mm >= 144 && mm <= 159) return this.array(15 & mm);
        if (mm >= 160 && mm <= 191) return this.str(31 & mm);
        switch (mm) {
          case 192:
            return null;
          case 194:
            return !1;
          case 195:
            return !0;
          case 196:
            return this.bin(this.u8());
          case 197:
            return this.bin(this.u16());
          case 198:
            return this.bin(this.u32());
          case 199:
            return this.ext(this.u8());
          case 200:
            return this.ext(this.u16());
          case 201:
            return this.ext(this.u32());
          case 202:
            return this.view.getFloat32(this.take(4), !1);
          case 203:
            return this.view.getFloat64(this.take(8), !1);
          case 204:
            return this.u8();
          case 205:
            return this.u16();
          case 206:
            return this.u32();
          case 207:
            return this.int64(!1);
          case 208:
            return this.view.getInt8(this.take(1));
          case 209:
            return this.view.getInt16(this.take(2), !1);
          case 210:
            return this.view.getInt32(this.take(4), !1);
          case 211:
            return this.int64(!0);
          case 212:
            return this.ext(1);
          case 213:
            return this.ext(2);
          case 214:
            return this.ext(4);
          case 215:
            return this.ext(8);
          case 216:
            return this.ext(16);
          case 217:
            return this.str(this.u8());
          case 218:
            return this.str(this.u16());
          case 219:
            return this.str(this.u32());
          case 220:
            return this.array(this.u16());
          case 221:
            return this.array(this.u32());
          case 222:
            return this.map(this.u16());
          case 223:
            return this.map(this.u32());
          default:
            throw new Error(`msgpack: unknown byte 0x${mm.toString(16)} at ${this.at-1}`)
        }
      }
      take(mm) {
        const xm = this.at;
        if (xm + mm > this.bytes.length) throw new Error(`msgpack: ${mm} bytes past the end at ${xm}`);
        return this.at = xm + mm, xm
      }
      u8() {
        return this.view.getUint8(this.take(1))
      }
      u16() {
        return this.view.getUint16(this.take(2), !1)
      }
      u32() {
        return this.view.getUint32(this.take(4), !1)
      }
      int64(mm) {
        const xm = this.take(8);
        return mm ? this.view.getBigInt64(xm, !1) : this.view.getBigUint64(xm, !1)
      }
      str(mm) {
        const xm = this.take(mm),
          Qm = this.bytes;
        if (mm < 16) {
          let Xm = "";
          for (let Om = xm; Om < xm + mm; Om++) {
            const nm = Qm[Om];
            if (nm >= 128) return am.decode(Qm.subarray(xm, xm + mm));
            Xm += String.fromCharCode(nm)
          }
          return Xm
        }
        return am.decode(Qm.subarray(xm, xm + mm))
      }
      bin(mm) {
        const xm = this.take(mm);
        return this.bytes.subarray(xm, xm + mm)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(mm) {
        this.enter();
        const xm = [];
        for (let Qm = 0; Qm < mm; Qm++) xm.push(this.value());
        return this.depth--, xm
      }
      map(mm) {
        this.enter();
        const xm = {};
        for (let Qm = 0; Qm < mm; Qm++) {
          const mm = this.value(),
            Qm = this.value();
          xm["__proto__" === mm ? "__proto_" : String(mm)] = Qm
        }
        return this.depth--, xm
      }
      ext(mm) {
        const xm = this.view.getInt8(this.take(1)),
          Qm = this.take(mm);
        if (0 !== xm) {
          if (-1 === xm) {
            if (1 === mm) return new Date(NaN);
            if (4 === mm) return new Date(1e3 * this.view.getUint32(Qm, !1));
            if (8 === mm) {
              const mm = this.view.getUint32(Qm, !1),
                xm = mm >>> 2,
                am = 4294967296 * (3 & mm) + this.view.getUint32(Qm + 4, !1);
              return new Date(1e3 * am + xm / 1e6)
            }
            if (12 === mm) {
              const mm = this.view.getUint32(Qm, !1),
                xm = 4294967296 * this.view.getInt32(Qm + 4, !1) + this.view.getUint32(Qm + 8, !1);
              return new Date(1e3 * xm + mm / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${xm} of ${mm} bytes`)
        }
      }
    }
    const nm = new TextEncoder,
      gm = -(2n ** 63n),
      Ym = 2n ** 63n - 1n,
      cm = 2n ** 64n - 1n;

    function Km(mm) {
      const xm = new ym;
      return xm.value(mm, 0), xm.bytes()
    }
    class ym {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(mm, xm) {
        if (xm > 512) throw new Error("msgpack: nested too deep");
        switch (typeof mm) {
          case "undefined":
            return this.u8(212), this.u8(0), void this.u8(0);
          case "boolean":
            return void this.u8(mm ? 195 : 194);
          case "number":
            return void this.number(mm);
          case "bigint":
            return void this.bigint(mm);
          case "string":
            return void this.string(mm);
          case "object":
            if (null === mm) this.u8(192);
            else if (mm instanceof Uint8Array) this.head(mm.length, 196, -1, 197, 198), this.room(mm.length), this.buf.set(mm, this.at), this.at += mm.length;
            else if (Array.isArray(mm)) {
              this.head(mm.length, 220, 144, 220, 221);
              for (const Qm of mm) this.value(Qm, xm + 1)
            } else {
              var Qm, am;
              if (Object.getPrototypeOf(mm) !== Object.prototype && null !== Object.getPrototypeOf(mm)) throw new Error(`msgpack: can't encode a ${null!==(Qm=null===(am=mm.constructor)||void 0===am?void 0:am.name)&&void 0!==Qm?Qm:"object"}`);
              {
                const Qm = Object.keys(mm);
                this.head(Qm.length, 222, 128, 222, 223);
                for (const am of Qm) this.string(am), this.value(mm[am], xm + 1)
              }
            }
            return;
          default:
            throw new Error("msgpack: can't encode a " + typeof mm)
        }
      }
      number(mm) {
        Number.isInteger(mm) && mm >= -2147483648 && mm <= 4294967295 ? mm >= 0 ? mm < 128 ? this.u8(mm) : mm < 256 ? (this.u8(204), this.u8(mm)) : mm < 65536 ? (this.u8(205), this.u16(mm)) : (this.u8(206), this.u32(mm)) : mm >= -32 ? this.u8(mm + 256) : mm >= -128 ? (this.u8(208), this.u8(mm + 256)) : mm >= -32768 ? (this.u8(209), this.u16(mm + 65536)) : (this.u8(210), this.u32(mm >>> 0)) : (this.u8(203), this.room(8), this.view.setFloat64(this.at, mm, !1), this.at += 8)
      }
      bigint(mm) {
        const xm = mm >= gm && mm <= Ym;
        if (!xm && (mm < 0n || mm > cm)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(xm ? 211 : 207), this.room(8), xm ? this.view.setBigInt64(this.at, mm, !1) : this.view.setBigUint64(this.at, mm, !1), this.at += 8
      }
      string(mm) {
        const xm = nm.encode(mm);
        this.head(xm.length, 217, 160, 218, 219), this.room(xm.length), this.buf.set(xm, this.at), this.at += xm.length
      }
      head(mm, xm, Qm, am, Xm) {
        Qm >= 0 && mm < (160 === Qm ? 32 : 16) ? this.u8(Qm | mm) : xm !== am && mm < 256 ? (this.u8(xm), this.u8(mm)) : mm < 65536 ? (this.u8(am), this.u16(mm)) : (this.u8(Xm), this.u32(mm))
      }
      room(mm) {
        if (this.at + mm <= this.buf.length) return;
        let xm = 2 * this.buf.length;
        for (; xm < this.at + mm;) xm *= 2;
        const Qm = new Uint8Array(xm);
        Qm.set(this.buf.subarray(0, this.at)), this.buf = Qm, this.view = new DataView(Qm.buffer)
      }
      u8(mm) {
        this.room(1), this.buf[this.at++] = mm
      }
      u16(mm) {
        this.room(2), this.view.setUint16(this.at, mm, !1), this.at += 2
      }
      u32(mm) {
        this.room(4), this.view.setUint32(this.at, mm, !1), this.at += 4
      }
    }
  },
  55893: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      gameServerRoute: () => tm.c,
      joinRoom: () => em,
      leaveHeldSeat: () => Pm,
      reconnectBothWays: () => rm,
      resumeRoom: () => bm
    });
    var am = Qm(433),
      Xm = Qm(1588),
      Om = Qm(1493),
      nm = Qm(10258),
      gm = Qm(44412),
      Ym = Qm(8528),
      cm = Qm(42317),
      Km = Qm(44590);
    const ym = Uint8Array.of(13, ...(0, gm.h)(am.f));
    async function em(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      try {
        return await Fm(mm, xm, Qm)
      } catch (Xm) {
        var am;
        const Om = await (null === (am = xm.optionsAfterRefusal) || void 0 === am ? void 0 : am.call(xm, Xm));
        if (!Om) throw Xm;
        return Fm(mm, {
          ...xm,
          joinOptions: Om
        }, {
          ...Qm,
          early: void 0
        })
      }
    }
    async function Fm(mm, xm, Qm) {
      var am, Xm;
      const {
        signal: nm
      } = Qm, gm = () => (0, Km.g)(xm.endpoint, xm.roomName, xm.joinOptions, Qm), {
        early: Ym
      } = Qm, cm = Ym ? null !== (am = await Ym.take(nm)) && void 0 !== am ? am : await Ym.reserveInstead(gm, nm) : await gm();
      return (0, Om.u)(nm), null === (Xm = mm.seatTaken) || void 0 === Xm || Xm.call(mm, cm), um(mm, xm.endpoint, cm, Qm, !1)
    }
    async function bm(mm, xm, Qm, am) {
      let Xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const nm = await (0, Km.f)(xm, Qm, am, Xm);
      return (0, Om.u)(Xm.signal), um(mm, xm, nm, Xm, !0)
    }

    function Vm(mm, xm, Qm) {
      const am = (0, Km.j)(mm, xm);
      return Qm.createSocket ? Qm.createSocket(am) : new WebSocket(am)
    }

    function Dm(mm, xm, Qm) {
      var am;
      let Xm = !1;
      return (null !== (am = mm.setTimer) && void 0 !== am ? am : (mm, xm) => {
        setTimeout(mm, xm)
      })((() => {
        Xm || xm()
      }), Qm), () => {
        Xm = !0
      }
    }
    async function um(mm, xm, Qm, am, gm) {
      const {
        signal: Km
      } = am;
      gm || (0, Xm.db)("wasm_socket_asked", performance.now());
      const em = Vm(xm, Qm, am);
      let Fm = !1,
        bm = null,
        um = null;
      const Pm = [];
      let tm = !1,
        Jm = !1;
      const Am = mm => {
        var xm;
        Jm = !0, null === (xm = um) || void 0 === xm || xm.reject(new cm.d("the room socket closed before the resume", "closed", mm.code))
      };
      gm && em.addEventListener("close", Am);
      const Zm = (mm, xm) => {
          var Qm;
          if (mm === (gm ? Ym.N.Resumed : Ym.N.Activated)) tm = !0, null === (Qm = um) || void 0 === Qm || Qm.resolve();
          else if (!gm || mm !== Ym.N.ResumeRefused && mm !== Ym.N.Activated)
            if (mm === Ym.N.Error) {
              var am;
              null === (am = um) || void 0 === am || am.reject(new cm.d(`the room refused the join (code ${xm})`, "roomError", xm))
            } else {
              var Xm;
              null === (Xm = um) || void 0 === Xm || Xm.reject(new cm.d("the room socket closed before the join", "closed", xm, null, Fm))
            }
          else {
            var Om;
            null === (Om = um) || void 0 === Om || Om.reject(new cm.q("the core refused the resume: it held no game"))
          }
        },
        km = mm.onConnection(((mm, xm, Qm) => {
          null === bm ? Pm.push([mm, xm, Qm]) : mm === bm && Zm(xm, Qm)
        })),
        om = mm.attachSocket(em);
      if (null === om) throw km(), new cm.d("the core could not take the room socket", "attach");
      var Sm;
      (bm = om, gm) && (null === (Sm = am.onAttached) || void 0 === Sm || Sm.call(am));
      const Tm = gm ? null : new nm.d((() => {
        var xm, Qm;
        null === (xm = mm.flushNet) || void 0 === xm || xm.call(mm), null === (Qm = um) || void 0 === Qm || Qm.reject(new nm.h(Fm ? "socket" : "socket_unopened"))
      }));
      em.addEventListener("open", (() => {
        Fm = !0, null === Tm || void 0 === Tm || Tm.socketOpened()
      }), {
        once: !0
      });
      let rm = !1;
      const dm = () => {
        if (rm) return;
        if (rm = !0, km(), gm && (em.removeEventListener("close", Am), !tm && !(null !== Km && void 0 !== Km && Km.aborted && (0, Om.h)(Km) instanceof cm.t))) return void(Jm || mm.closeSocket(om));
        tm && mm.leaveRoom(om) || mm.sendRaw(om, cm.k) ? Dm(am, (() => {
          mm.closeSocket(om)
        }), cm.e) : mm.closeSocket(om)
      };
      try {
        await new Promise(((xm, Qm) => {
          const am = () => {
            var xm;
            gm && (null === (xm = mm.flushNet) || void 0 === xm || xm.call(mm));
            Qm((0, Om.h)(Km))
          };
          null === Km || void 0 === Km || Km.addEventListener("abort", am, {
            once: !0
          }), um = {
            resolve: () => {
              null === Km || void 0 === Km || Km.removeEventListener("abort", am), xm()
            },
            reject: mm => {
              null === Km || void 0 === Km || Km.removeEventListener("abort", am), Qm(mm)
            }
          };
          for (const [mm, Xm, Om] of Pm.splice(0)) mm === bm && Zm(Xm, Om)
        })), null === Tm || void 0 === Tm || Tm.answered()
      } catch (sm) {
        throw dm(), sm
      } finally {
        null === Tm || void 0 === Tm || Tm.stop()
      }
      gm && em.removeEventListener("close", Am);
      return {
        conn: om,
        seat: Qm,
        leave: dm,
        detach: () => {
          rm = !0, km()
        },
        endJoinAd: () => !rm && mm.sendRaw(om, ym)
      }
    }
    async function Pm(mm, xm, Qm) {
      let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      try {
        const Xm = Vm(mm, await (0, Km.f)(mm, xm, Qm, am), am);
        Xm.binaryType = "arraybuffer", await new Promise((mm => {
          const xm = Dm(am, (() => {
            Xm.close(), mm()
          }), cm.e);
          Xm.addEventListener("open", (() => {
            Xm.send(cm.k)
          })), Xm.addEventListener("close", (() => {
            xm(), mm()
          }))
        }))
      } catch (Xm) {
        console.warn("[bloxd-wasm-client] the held seat of a game left while it reconnected couldn't be released", Xm)
      }
    }
    var tm = Qm(10254),
      Jm = Qm(10263),
      Am = Qm(1567),
      Zm = Qm(2507),
      km = Qm(2365),
      om = Qm(822),
      Sm = Qm(798),
      Tm = Qm(1700);
    const rm = new class {
      constructor(mm) {
        this.deps = mm
      }
      onDropped(mm) {
        null !== this.bucketFor(mm) && this.deps.markExposed()
      }
      report(mm, xm, Qm) {
        null !== this.bucketFor(mm) && this.deps.report("game_server_route", xm, Qm)
      }
      async firstToAnswer(mm, xm, Qm) {
        var am, Xm;
        if ("both" !== this.bucketFor(mm)) return "off";
        const nm = {
            own: mm,
            cf: (0, tm.l)(mm, (0, Jm.h)((0, tm.f)(mm)))
          },
          gm = new Om.e(Qm),
          Ym = new Set,
          cm = async mm => {
            Ym.add(mm);
            const xm = `https://${(0,tm.f)(nm[mm])}/version`;
            if ("own" === mm) {
              const Qm = this.deps.sleep(4e3).then((() => null)),
                am = await Promise.race([this.deps.probe(xm, 2e4), Qm]);
              return "ours" === (null === am || void 0 === am ? void 0 : am.answer) ? mm : null
            }
            const Qm = this.deps.probe(xm, 4e3);
            return await this.deps.isOnNow() ? "ours" === (await Qm).answer ? mm : null : "off"
          }, Km = null !== (am = null === xm || void 0 === xm ? void 0 : xm.way) && void 0 !== am ? am : "own", ym = "headStart" === (null === xm || void 0 === xm ? void 0 : xm.by), em = cm(Km), Fm = (async () => {
            const mm = this.deps.sleep((ym ? 2e3 : 0) + 1e3 * this.deps.random(), gm.signal).then((() => !0));
            return await Promise.race(ym ? [mm, em.then((() => !1))] : [mm]) ? await cm("own" === Km ? "cf" : "own") : null
          })().catch((() => null)), bm = "preference" === (null === xm || void 0 === xm ? void 0 : xm.by) ? null !== (Xm = await em) && void 0 !== Xm ? Xm : await Fm : await (Vm = [em, Fm], new Promise((mm => {
            let xm = Vm.length;
            for (const Qm of Vm) Qm.then((Qm => {
              xm--, null === Qm && 0 !== xm || mm(Qm)
            }))
          })));
        var Vm;
        if (gm.unfollow(), gm.controller.abort(), null === bm || "off" === bm) return "unanswered";
        const Dm = ("own" === Km ? em : Fm).then((mm => Ym.has("own") && null === mm));
        return {
          way: bm,
          endpoint: nm[bm],
          ownFailed: Dm
        }
      }
      bucketFor(mm) {
        return this.deps.enabled && (0, Jm.p)((0, tm.f)(mm)) ? this.deps.bucket() : null
      }
    }({
      enabled: !(0, om.isDiscordClient)(),
      bucket: () => !0 === (0, Tm.f)(Am.mb) ? Sm.e.reconnect_both_ways_v1 : null,
      isOnNow: async () => !0 === await (0, Tm.o)(Am.mb, {
        maxAgeMs: 3e4,
        timeoutMs: 1e3
      }),
      markExposed: () => {
        (0, Sm.n)("reconnect_both_ways_v1")
      },
      probe: tm.h,
      report: Zm.P,
      sleep: km.d,
      random: Math.random
    })
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);