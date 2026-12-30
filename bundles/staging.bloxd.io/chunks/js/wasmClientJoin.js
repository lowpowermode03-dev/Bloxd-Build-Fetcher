export const id = 83;
export const ids = [83];
export const modules = {
  10229: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Dw,
      e: () => Iw,
      g: () => Mw,
      j: () => nw,
      m: () => tw
    });
    var sw = xw(10241),
      Kw = xw(1829),
      ow = xw(30),
      vw = xw(879),
      Ow = xw(1600),
      Ww = xw(2536),
      Sw = xw(10236),
      Cw = xw(2637),
      Hw = xw(1817),
      bw = xw(1793);
    const mw = 216e5,
      Dw = new Set(["seat_lost", "socket_unopened", "socket_timeout_unopened"]),
      Yw = "gameServerRoute";

    function tw(ww, dw) {
      return ww.replace(/\/\/[^/:?]+/, `//${dw}`)
    }

    function Mw(ww) {
      return new URL(ww).hostname
    }
    async function nw(ww, dw) {
      const xw = performance.now(),
        sw = await (0, Ow.m)(ww, {
          cache: "no-store"
        }, dw, (async ww => {
          const dw = Math.round(performance.now() - xw);
          return {
            answer: await Vw(ww),
            ms: dw
          }
        }));
      return null !== sw && void 0 !== sw ? sw : {
        answer: "none",
        ms: 0
      }
    }
    async function Vw(ww) {
      if (!ww.ok) {
        const dw = await ww.text().catch((() => ""));
        return 403 === ww.status && dw === sw.d ? "ipv6Refused" : "other"
      }
      const dw = await ww.json().catch((() => null));
      return "object" === typeof dw && null !== dw && Number.isFinite(dw.version) ? "ours" : "other"
    }
    const Iw = new class {
      constructor(ww) {
        this.deps = ww, this.autoRetriesLeft = 1, this.aliasFailedAt = null, this.directRttTimed = !1
      }
      hostFor(ww) {
        return (0, sw.k)(ww) && this.holdsAlias() ? (0, sw.f)(ww) : ww
      }
      async afterJoinFailed(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        if (!this.deps.enabled) return null;
        const Kw = Mw(ww);
        return (0, sw.h)(Kw) ? await this.afterAliasJoinFailed(Kw, dw, xw) : void 0 !== dw.gameServerUnreachable && this.checksJoinsTo(Kw) && this.settle(await this.check(Kw)) ? "reroute" : null
      }
      afterAttemptFailed(ww, dw) {
        let {
          joinFailure: xw
        } = dw;
        this.deps.enabled && void 0 !== xw && "refused" !== xw.at && (0, sw.k)(Mw(ww)) && this.deps.report("game_server_route", `direct_join_failed:${xw.at}`, xw.code)
      }
      async afterEarlySilence(ww, dw) {
        const xw = Mw(ww),
          Kw = this.stored();
        if ((0, sw.h)(xw) && "cloudflare" === (null === Kw || void 0 === Kw ? void 0 : Kw.route) && Kw.until - this.deps.now() <= mw && this.deps.storage.removeItem(Yw), !this.deps.enabled || !(0, sw.k)(xw)) return null;
        const ow = (0, sw.f)(xw),
          vw = this.probeHost(ow, 4e3);
        if (await this.deps.silenceSwitchOff()) return null;
        const {
          answer: Ow
        } = await vw;
        return "ours" !== Ow ? "none" === Ow ? "unanswered" : null : (this.deps.report("game_server_route", "early_silence", dw), tw(ww, ow))
      }
      afterCarried(ww) {
        this.deps.report("game_server_route", "early_silence_carried", ww), "cloudflare" !== this.heldRoute() && this.store({
          route: "cloudflare",
          until: this.deps.now() + mw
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
      async waitToRetry(ww) {
        const dw = 1e3 + 2e3 * this.deps.random();
        return await this.deps.sleep(dw, ww).then((() => !0), (() => !1))
      }
      afterAutoRetryJoined(ww) {
        this.deps.enabled && this.deps.report("game_server_route", "cf_retry_joined", ww)
      }
      afterAutoRetryFailed(ww) {
        if (!this.deps.enabled) return;
        if (null === ww) return void this.deps.report("game_server_route", "cf_retry_failed:matchmake", 0);
        const {
          joinFailure: dw
        } = ww;
        void 0 === dw ? this.deps.report("game_server_route", "cf_retry_failed:other", 0) : "refused" === dw.at ? this.deps.report("game_server_route", "cf_retry_failed:refused", dw.code) : this.deps.report("game_server_route", `cf_retry_failed:${dw.at}`, dw.code)
      }
      afterMatchmade(ww) {
        if (!this.deps.enabled || null === this.aliasFailedAt) return;
        const dw = (0, sw.h)(Mw(ww));
        this.deps.report("game_server_route", dw ? "manual_retry_cf" : "manual_retry_direct", this.deps.now() - this.aliasFailedAt), this.aliasFailedAt = null
      }
      async checkStalledJoin(ww, dw, xw) {
        const sw = Mw(ww);
        if (!this.deps.enabled || !this.checksJoinsTo(sw) || !await this.deps.seatLegs.whenSlow(dw)) return null;
        const Kw = this.deps.seatLegs.answered,
          ow = await this.check(sw);
        return xw() ? this.settle(ow) ? "blocked" : "reported" : "blocked" !== ow.outcome || dw.aborted || this.deps.seatLegs.answered !== Kw ? null : (this.settle(ow), "blocked")
      }
      afterAliasJoinLeft(ww) {
        this.deps.enabled && this.deps.report("game_server_route", "cf_join_left", ww)
      }
      afterJoined(ww) {
        if (!this.deps.enabled) return;
        this.aliasFailedAt = null;
        const dw = Mw(ww),
          xw = (0, sw.h)(dw);
        if (!xw && !(0, sw.k)(dw)) return;
        xw && this.deps.report("game_server_route", "cf_join", 0);
        const Kw = xw || this.deps.random() < .01,
          ow = this.deps.sampledPage && !this.directRttTimed;
        if (!Kw && !ow) return;
        this.directRttTimed = !0;
        const vw = xw ? (0, sw.g)(dw) : dw;
        this.deps.delay(2e4).then((async () => {
          await this.reportRtt(vw, "direct", "direct_failed"), Kw && await this.reportRtt((0, sw.f)(vw), "cf", "cf_failed")
        }))
      }
      async afterAliasJoinFailed(ww, dw, xw) {
        var sw;
        let {
          gameServerUnreachable: Kw,
          joinFailure: ow
        } = dw;
        return void 0 === ow ? null : "refused" === ow.at ? (this.deps.report("game_server_route", "cf_join_refused", ow.code), null) : (this.deps.report("game_server_route", `cf_join_failed:${ow.at}`, ow.code), null !== xw && this.deps.report("game_server_route", "cf_failed_since_route", xw), this.aliasFailedAt = this.deps.now(), void 0 === Kw ? null : "cloudflare" === (null === (sw = this.stored()) || void 0 === sw ? void 0 : sw.route) && "ours" === (await this.probeHost(ww)).answer ? "cloudflare" === this.heldRoute() && Dw.has(ow.at) ? "retry" : null : (this.deps.report("game_server_route", "cf_unreachable", 0), this.store({
          route: "direct",
          until: this.deps.now() + 36e5
        }), null))
      }
      checksJoinsTo(ww) {
        return (0, sw.k)(ww) && "direct" !== this.heldRoute()
      }
      settle(ww) {
        let {
          outcome: dw,
          cfMs: xw
        } = ww;
        return this.deps.report("game_server_route", dw, xw), "blocked" === dw && (this.store({
          route: "cloudflare",
          until: this.deps.now() + 1728e5
        }), !0)
      }
      async check(ww) {
        const dw = this.probeHost((0, sw.f)(ww));
        if ("none" !== (await this.probeHost(ww)).answer) return {
          outcome: "direct_reachable",
          cfMs: 0
        };
        const {
          answer: xw,
          ms: Kw
        } = await dw;
        return "ours" !== xw && "ipv6Refused" !== xw ? {
          outcome: "cf_unreachable",
          cfMs: 0
        } : "none" !== (await this.probeHost(ww)).answer ? {
          outcome: "direct_reachable",
          cfMs: Kw
        } : {
          outcome: "ipv6Refused" === xw ? "blocked_ipv6" : "blocked",
          cfMs: Kw
        }
      }
      async reportRtt(ww, dw, xw) {
        const sw = "ours" === (await this.probeHost(ww)).answer ? await this.probeHost(ww) : null;
        "ours" === (null === sw || void 0 === sw ? void 0 : sw.answer) ? this.deps.report("game_server_rtt", dw, sw.ms): this.deps.report("game_server_rtt", xw, 0)
      }
      probeHost(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 8e3;
        return this.deps.probe(`https://${ww}/version`, dw)
      }
      stored() {
        return function(ww) {
          if ("object" !== typeof ww || null === ww) return null;
          const {
            route: dw,
            until: xw
          } = ww;
          return "cloudflare" !== dw && "direct" !== dw || "number" !== typeof xw ? null : {
            route: dw,
            until: xw
          }
        }(this.deps.storage.getItem(Yw))
      }
      heldRoute() {
        const ww = this.stored();
        return null !== ww && ww.until > this.deps.now() ? ww.route : null
      }
      store(ww) {
        this.deps.storage.setItem(Yw, ww)
      }
    }({
      storage: ow.k,
      silenceSwitchOff: () => (0, bw.c)(Kw.m, {
        maxAgeMs: 0,
        timeoutMs: 4e3
      }),
      probe: nw,
      report: Cw.P,
      sampledPage: Hw.b,
      enabled: !(0, vw.isDiscordClient)(),
      now: Date.now,
      random: Math.random,
      delay: ww => new Promise((dw => {
        setTimeout(dw, ww)
      })),
      sleep: Ww.e,
      seatLegs: Sw.k
    })
  },
  44478: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Kw,
      g: () => Cw
    });
    const sw = new TextDecoder;

    function Kw(ww) {
      const dw = new ow(ww),
        xw = dw.value();
      if (dw.at !== ww.length) throw new Error(`msgpack: ${ww.length-dw.at} bytes after the value`);
      return xw
    }
    class ow {
      constructor(ww) {
        this.bytes = ww, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(ww.buffer, ww.byteOffset, ww.byteLength)
      }
      value() {
        const ww = this.u8();
        if (ww <= 127) return ww;
        if (ww >= 224) return ww - 256;
        if (ww >= 128 && ww <= 143) return this.map(15 & ww);
        if (ww >= 144 && ww <= 159) return this.array(15 & ww);
        if (ww >= 160 && ww <= 191) return this.str(31 & ww);
        switch (ww) {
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
            throw new Error(`msgpack: unknown byte 0x${ww.toString(16)} at ${this.at-1}`)
        }
      }
      take(ww) {
        const dw = this.at;
        if (dw + ww > this.bytes.length) throw new Error(`msgpack: ${ww} bytes past the end at ${dw}`);
        return this.at = dw + ww, dw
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
      int64(ww) {
        const dw = this.take(8);
        return ww ? this.view.getBigInt64(dw, !1) : this.view.getBigUint64(dw, !1)
      }
      str(ww) {
        const dw = this.take(ww),
          xw = this.bytes;
        if (ww < 16) {
          let Kw = "";
          for (let ow = dw; ow < dw + ww; ow++) {
            const vw = xw[ow];
            if (vw >= 128) return sw.decode(xw.subarray(dw, dw + ww));
            Kw += String.fromCharCode(vw)
          }
          return Kw
        }
        return sw.decode(xw.subarray(dw, dw + ww))
      }
      bin(ww) {
        const dw = this.take(ww);
        return this.bytes.subarray(dw, dw + ww)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(ww) {
        this.enter();
        const dw = [];
        for (let xw = 0; xw < ww; xw++) dw.push(this.value());
        return this.depth--, dw
      }
      map(ww) {
        this.enter();
        const dw = {};
        for (let xw = 0; xw < ww; xw++) {
          const ww = this.value(),
            xw = this.value();
          dw["__proto__" === ww ? "__proto_" : String(ww)] = xw
        }
        return this.depth--, dw
      }
      ext(ww) {
        const dw = this.view.getInt8(this.take(1)),
          xw = this.take(ww);
        if (0 !== dw) {
          if (-1 === dw) {
            if (1 === ww) return new Date(NaN);
            if (4 === ww) return new Date(1e3 * this.view.getUint32(xw, !1));
            if (8 === ww) {
              const ww = this.view.getUint32(xw, !1),
                dw = ww >>> 2,
                sw = 4294967296 * (3 & ww) + this.view.getUint32(xw + 4, !1);
              return new Date(1e3 * sw + dw / 1e6)
            }
            if (12 === ww) {
              const ww = this.view.getUint32(xw, !1),
                dw = 4294967296 * this.view.getInt32(xw + 4, !1) + this.view.getUint32(xw + 8, !1);
              return new Date(1e3 * dw + ww / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${dw} of ${ww} bytes`)
        }
      }
    }
    const vw = new TextEncoder,
      Ow = -(2n ** 63n),
      Ww = 2n ** 63n - 1n,
      Sw = 2n ** 64n - 1n;

    function Cw(ww) {
      const dw = new Hw;
      return dw.value(ww, 0), dw.bytes()
    }
    class Hw {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(ww, dw) {
        if (dw > 512) throw new Error("msgpack: nested too deep");
        switch (typeof ww) {
          case "undefined":
            return this.u8(212), this.u8(0), void this.u8(0);
          case "boolean":
            return void this.u8(ww ? 195 : 194);
          case "number":
            return void this.number(ww);
          case "bigint":
            return void this.bigint(ww);
          case "string":
            return void this.string(ww);
          case "object":
            if (null === ww) this.u8(192);
            else if (ww instanceof Uint8Array) this.head(ww.length, 196, -1, 197, 198), this.room(ww.length), this.buf.set(ww, this.at), this.at += ww.length;
            else if (Array.isArray(ww)) {
              this.head(ww.length, 220, 144, 220, 221);
              for (const xw of ww) this.value(xw, dw + 1)
            } else {
              var xw, sw;
              if (Object.getPrototypeOf(ww) !== Object.prototype && null !== Object.getPrototypeOf(ww)) throw new Error(`msgpack: can't encode a ${null!==(xw=null===(sw=ww.constructor)||void 0===sw?void 0:sw.name)&&void 0!==xw?xw:"object"}`);
              {
                const xw = Object.keys(ww);
                this.head(xw.length, 222, 128, 222, 223);
                for (const sw of xw) this.string(sw), this.value(ww[sw], dw + 1)
              }
            }
            return;
          default:
            throw new Error("msgpack: can't encode a " + typeof ww)
        }
      }
      number(ww) {
        Number.isInteger(ww) && ww >= -2147483648 && ww <= 4294967295 ? ww >= 0 ? ww < 128 ? this.u8(ww) : ww < 256 ? (this.u8(204), this.u8(ww)) : ww < 65536 ? (this.u8(205), this.u16(ww)) : (this.u8(206), this.u32(ww)) : ww >= -32 ? this.u8(ww + 256) : ww >= -128 ? (this.u8(208), this.u8(ww + 256)) : ww >= -32768 ? (this.u8(209), this.u16(ww + 65536)) : (this.u8(210), this.u32(ww >>> 0)) : (this.u8(203), this.room(8), this.view.setFloat64(this.at, ww, !1), this.at += 8)
      }
      bigint(ww) {
        const dw = ww >= Ow && ww <= Ww;
        if (!dw && (ww < 0n || ww > Sw)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(dw ? 211 : 207), this.room(8), dw ? this.view.setBigInt64(this.at, ww, !1) : this.view.setBigUint64(this.at, ww, !1), this.at += 8
      }
      string(ww) {
        const dw = vw.encode(ww);
        this.head(dw.length, 217, 160, 218, 219), this.room(dw.length), this.buf.set(dw, this.at), this.at += dw.length
      }
      head(ww, dw, xw, sw, Kw) {
        xw >= 0 && ww < (160 === xw ? 32 : 16) ? this.u8(xw | ww) : dw !== sw && ww < 256 ? (this.u8(dw), this.u8(ww)) : ww < 65536 ? (this.u8(sw), this.u16(ww)) : (this.u8(Kw), this.u32(ww))
      }
      room(ww) {
        if (this.at + ww <= this.buf.length) return;
        let dw = 2 * this.buf.length;
        for (; dw < this.at + ww;) dw *= 2;
        const xw = new Uint8Array(dw);
        xw.set(this.buf.subarray(0, this.at)), this.buf = xw, this.view = new DataView(xw.buffer)
      }
      u8(ww) {
        this.room(1), this.buf[this.at++] = ww
      }
      u16(ww) {
        this.room(2), this.view.setUint16(this.at, ww, !1), this.at += 2
      }
      u32(ww) {
        this.room(4), this.view.setUint32(this.at, ww, !1), this.at += 4
      }
    }
  },
  55919: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      gameServerRoute: () => Vw.e,
      joinRoom: () => bw,
      leaveHeldSeat: () => nw,
      reconnectBothWays: () => pw,
      resumeRoom: () => Dw
    });
    var sw = xw(456),
      Kw = xw(1693),
      ow = xw(1600),
      vw = xw(10236),
      Ow = xw(44478),
      Ww = xw(8524),
      Sw = xw(42479),
      Cw = xw(44672);
    const Hw = Uint8Array.of(13, ...(0, Ow.g)(sw.g));
    async function bw(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      try {
        return await mw(ww, dw, xw)
      } catch (Kw) {
        var sw;
        const ow = await (null === (sw = dw.optionsAfterRefusal) || void 0 === sw ? void 0 : sw.call(dw, Kw));
        if (!ow) throw Kw;
        return mw(ww, {
          ...dw,
          joinOptions: ow
        }, {
          ...xw,
          early: void 0
        })
      }
    }
    async function mw(ww, dw, xw) {
      var sw, Kw;
      const {
        signal: vw
      } = xw, Ow = () => (0, Cw.n)(dw.endpoint, dw.roomName, dw.joinOptions, xw), {
        early: Ww
      } = xw, Sw = Ww ? null !== (sw = await Ww.take(vw)) && void 0 !== sw ? sw : await Ww.reserveInstead(Ow, vw) : await Ow();
      return (0, ow.p)(vw), null === (Kw = ww.seatTaken) || void 0 === Kw || Kw.call(ww, Sw), Mw(ww, dw.endpoint, Sw, xw, !1)
    }
    async function Dw(ww, dw, xw, sw) {
      let Kw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const vw = await (0, Cw.j)(dw, xw, sw, Kw);
      return (0, ow.p)(Kw.signal), Mw(ww, dw, vw, Kw, !0)
    }

    function Yw(ww, dw, xw) {
      const sw = (0, Cw.r)(ww, dw);
      return xw.createSocket ? xw.createSocket(sw) : new WebSocket(sw)
    }

    function tw(ww, dw, xw) {
      var sw;
      let Kw = !1;
      return (null !== (sw = ww.setTimer) && void 0 !== sw ? sw : (ww, dw) => {
        setTimeout(ww, dw)
      })((() => {
        Kw || dw()
      }), xw), () => {
        Kw = !0
      }
    }
    async function Mw(ww, dw, xw, sw, Ow) {
      const {
        signal: Cw
      } = sw;
      Ow || (0, Kw.bb)("wasm_socket_asked", performance.now());
      const bw = Yw(dw, xw, sw);
      let mw = !1,
        Dw = null,
        Mw = null;
      const nw = [];
      let Vw = !1,
        Iw = !1;
      const Nw = ww => {
        var dw;
        Iw = !0, null === (dw = Mw) || void 0 === dw || dw.reject(new Sw.d("the room socket closed before the resume", "closed", ww.code))
      };
      Ow && bw.addEventListener("close", Nw);
      const Pw = (ww, dw) => {
          var xw;
          if (ww === (Ow ? Ww.U.Resumed : Ww.U.Activated)) Vw = !0, null === (xw = Mw) || void 0 === xw || xw.resolve();
          else if (!Ow || ww !== Ww.U.ResumeRefused && ww !== Ww.U.Activated)
            if (ww === Ww.U.Error) {
              var sw;
              null === (sw = Mw) || void 0 === sw || sw.reject(new Sw.d(`the room refused the join (code ${dw})`, "roomError", dw))
            } else {
              var Kw;
              null === (Kw = Mw) || void 0 === Kw || Kw.reject(new Sw.d("the room socket closed before the join", "closed", dw, null, mw))
            }
          else {
            var ow;
            null === (ow = Mw) || void 0 === ow || ow.reject(new Sw.o("the core refused the resume: it held no game"))
          }
        },
        yw = ww.onConnection(((ww, dw, xw) => {
          null === Dw ? nw.push([ww, dw, xw]) : ww === Dw && Pw(dw, xw)
        })),
        Ew = ww.attachSocket(bw);
      if (null === Ew) throw yw(), new Sw.d("the core could not take the room socket", "attach");
      var fw;
      (Dw = Ew, Ow) && (null === (fw = sw.onAttached) || void 0 === fw || fw.call(sw));
      const Jw = Ow ? null : new vw.e((() => {
        var dw, xw;
        null === (dw = ww.flushNet) || void 0 === dw || dw.call(ww), null === (xw = Mw) || void 0 === xw || xw.reject(new vw.h(mw ? "socket" : "socket_unopened"))
      }));
      bw.addEventListener("open", (() => {
        mw = !0, null === Jw || void 0 === Jw || Jw.socketOpened()
      }), {
        once: !0
      });
      let pw = !1;
      const Tw = () => {
        if (pw) return;
        if (pw = !0, yw(), Ow && (bw.removeEventListener("close", Nw), !Vw && !(null !== Cw && void 0 !== Cw && Cw.aborted && (0, ow.g)(Cw) instanceof Sw.r))) return void(Iw || ww.closeSocket(Ew));
        Vw && ww.leaveRoom(Ew) || ww.sendRaw(Ew, Sw.l) ? tw(sw, (() => {
          ww.closeSocket(Ew)
        }), Sw.e) : ww.closeSocket(Ew)
      };
      try {
        await new Promise(((dw, xw) => {
          const sw = () => {
            var dw;
            Ow && (null === (dw = ww.flushNet) || void 0 === dw || dw.call(ww));
            xw((0, ow.g)(Cw))
          };
          null === Cw || void 0 === Cw || Cw.addEventListener("abort", sw, {
            once: !0
          }), Mw = {
            resolve: () => {
              null === Cw || void 0 === Cw || Cw.removeEventListener("abort", sw), dw()
            },
            reject: ww => {
              null === Cw || void 0 === Cw || Cw.removeEventListener("abort", sw), xw(ww)
            }
          };
          for (const [ww, Kw, ow] of nw.splice(0)) ww === Dw && Pw(Kw, ow)
        })), null === Jw || void 0 === Jw || Jw.answered()
      } catch (Uw) {
        throw Tw(), Uw
      } finally {
        null === Jw || void 0 === Jw || Jw.stop()
      }
      Ow && bw.removeEventListener("close", Nw);
      return {
        conn: Ew,
        seat: xw,
        leave: Tw,
        detach: () => {
          pw = !0, yw()
        },
        endJoinAd: () => !pw && ww.sendRaw(Ew, Hw)
      }
    }
    async function nw(ww, dw, xw) {
      let sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      try {
        const Kw = Yw(ww, await (0, Cw.j)(ww, dw, xw, sw), sw);
        Kw.binaryType = "arraybuffer", await new Promise((ww => {
          const dw = tw(sw, (() => {
            Kw.close(), ww()
          }), Sw.e);
          Kw.addEventListener("open", (() => {
            Kw.send(Sw.l)
          })), Kw.addEventListener("close", (() => {
            dw(), ww()
          }))
        }))
      } catch (Kw) {
        console.warn("[bloxd-wasm-client] the held seat of a game left while it reconnected couldn't be released", Kw)
      }
    }
    var Vw = xw(10229),
      Iw = xw(10241),
      Nw = xw(1829),
      Pw = xw(2637),
      yw = xw(2536),
      Ew = xw(879),
      fw = xw(858),
      Jw = xw(1793);
    const pw = new class {
      constructor(ww) {
        this.deps = ww
      }
      onDropped(ww) {
        null !== this.bucketFor(ww) && this.deps.markExposed()
      }
      report(ww, dw, xw) {
        null !== this.bucketFor(ww) && this.deps.report("game_server_route", dw, xw)
      }
      async firstToAnswer(ww, dw, xw) {
        var sw, Kw;
        if ("both" !== this.bucketFor(ww)) return "off";
        const vw = {
            own: ww,
            cf: (0, Vw.m)(ww, (0, Iw.f)((0, Vw.g)(ww)))
          },
          Ow = new ow.d(xw),
          Ww = new Set,
          Sw = async ww => {
            Ww.add(ww);
            const dw = `https://${(0,Vw.g)(vw[ww])}/version`;
            if ("own" === ww) {
              const xw = this.deps.sleep(4e3).then((() => null)),
                sw = await Promise.race([this.deps.probe(dw, 2e4), xw]);
              return "ours" === (null === sw || void 0 === sw ? void 0 : sw.answer) ? ww : null
            }
            const xw = this.deps.probe(dw, 4e3);
            return await this.deps.isOnNow() ? "ours" === (await xw).answer ? ww : null : "off"
          }, Cw = null !== (sw = null === dw || void 0 === dw ? void 0 : dw.way) && void 0 !== sw ? sw : "own", Hw = "headStart" === (null === dw || void 0 === dw ? void 0 : dw.by), bw = Sw(Cw), mw = (async () => {
            const ww = this.deps.sleep((Hw ? 2e3 : 0) + 1e3 * this.deps.random(), Ow.signal).then((() => !0));
            return await Promise.race(Hw ? [ww, bw.then((() => !1))] : [ww]) ? await Sw("own" === Cw ? "cf" : "own") : null
          })().catch((() => null)), Dw = "preference" === (null === dw || void 0 === dw ? void 0 : dw.by) ? null !== (Kw = await bw) && void 0 !== Kw ? Kw : await mw : await (Yw = [bw, mw], new Promise((ww => {
            let dw = Yw.length;
            for (const xw of Yw) xw.then((xw => {
              dw--, null === xw && 0 !== dw || ww(xw)
            }))
          })));
        var Yw;
        if (Ow.unfollow(), Ow.controller.abort(), null === Dw || "off" === Dw) return "unanswered";
        const tw = ("own" === Cw ? bw : mw).then((ww => Ww.has("own") && null === ww));
        return {
          way: Dw,
          endpoint: vw[Dw],
          ownFailed: tw
        }
      }
      bucketFor(ww) {
        return this.deps.enabled && (0, Iw.k)((0, Vw.g)(ww)) ? this.deps.bucket() : null
      }
    }({
      enabled: !(0, Ew.isDiscordClient)(),
      bucket: () => !0 === (0, Jw.g)(Nw.ib) ? fw.c.reconnect_both_ways_v1 : null,
      isOnNow: async () => !0 === await (0, Jw.s)(Nw.ib, {
        maxAgeMs: 3e4,
        timeoutMs: 1e3
      }),
      markExposed: () => {
        (0, fw.k)("reconnect_both_ways_v1")
      },
      probe: Vw.j,
      report: Pw.P,
      sleep: yw.e,
      random: Math.random
    })
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);