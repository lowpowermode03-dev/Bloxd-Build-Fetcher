export const id = 83;
export const ids = [83];
export const modules = {
  10143: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Hh,
      h: () => wh,
      l: () => Xh,
      m: () => Kh,
      n: () => fh
    });
    var xh = Bh(10152),
      Vh = Bh(1736),
      kh = Bh(34),
      Oh = Bh(810),
      vh = Bh(1493),
      Zh = Bh(2329),
      Rh = Bh(10149),
      nh = Bh(2458),
      oh = Bh(1729),
      Wh = Bh(1710);
    const Th = 216e5,
      Hh = new Set(["seat_lost", "socket_unopened", "socket_timeout_unopened"]),
      th = "gameServerRoute";

    function fh(hh, bh) {
      return hh.replace(/\/\/[^/:?]+/, `//${bh}`)
    }

    function Xh(hh) {
      return new URL(hh).hostname
    }
    async function Kh(hh, bh) {
      const Bh = performance.now(),
        xh = await (0, vh.q)(hh, {
          cache: "no-store"
        }, bh, (async hh => {
          const bh = Math.round(performance.now() - Bh);
          return {
            answer: await mh(hh),
            ms: bh
          }
        }));
      return null !== xh && void 0 !== xh ? xh : {
        answer: "none",
        ms: 0
      }
    }
    async function mh(hh) {
      if (!hh.ok) {
        const bh = await hh.text().catch((() => ""));
        return 403 === hh.status && bh === xh.e ? "ipv6Refused" : "other"
      }
      const bh = await hh.json().catch((() => null));
      return "object" === typeof bh && null !== bh && Number.isFinite(bh.version) ? "ours" : "other"
    }
    const wh = new class {
      constructor(hh) {
        this.deps = hh, this.autoRetriesLeft = 1, this.aliasFailedAt = null, this.directRttTimed = !1
      }
      hostFor(hh) {
        return (0, xh.o)(hh) && this.holdsAlias() ? (0, xh.f)(hh) : hh
      }
      async afterJoinFailed(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        if (!this.deps.enabled) return null;
        const Vh = Xh(hh);
        return (0, xh.k)(Vh) ? await this.afterAliasJoinFailed(Vh, bh, Bh) : void 0 !== bh.gameServerUnreachable && this.checksJoinsTo(Vh) && this.settle(await this.check(Vh)) ? "reroute" : null
      }
      afterAttemptFailed(hh, bh) {
        let {
          joinFailure: Bh
        } = bh;
        this.deps.enabled && void 0 !== Bh && "refused" !== Bh.at && (0, xh.o)(Xh(hh)) && this.deps.report("game_server_route", `direct_join_failed:${Bh.at}`, Bh.code)
      }
      async afterEarlySilence(hh, bh) {
        const Bh = Xh(hh),
          Vh = this.stored();
        if ((0, xh.k)(Bh) && "cloudflare" === (null === Vh || void 0 === Vh ? void 0 : Vh.route) && Vh.until - this.deps.now() <= Th && this.deps.storage.removeItem(th), !this.deps.enabled || !(0, xh.o)(Bh)) return null;
        const kh = (0, xh.f)(Bh),
          Oh = this.probeHost(kh, 4e3);
        if (await this.deps.silenceSwitchOff()) return null;
        const {
          answer: vh
        } = await Oh;
        return "ours" !== vh ? "none" === vh ? "unanswered" : null : (this.deps.report("game_server_route", "early_silence", bh), fh(hh, kh))
      }
      afterCarried(hh) {
        this.deps.report("game_server_route", "early_silence_carried", hh), "cloudflare" !== this.heldRoute() && this.store({
          route: "cloudflare",
          until: this.deps.now() + Th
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
      async waitToRetry(hh) {
        const bh = 1e3 + 2e3 * this.deps.random();
        return await this.deps.sleep(bh, hh).then((() => !0), (() => !1))
      }
      afterAutoRetryJoined(hh) {
        this.deps.enabled && this.deps.report("game_server_route", "cf_retry_joined", hh)
      }
      afterAutoRetryFailed(hh) {
        if (!this.deps.enabled) return;
        if (null === hh) return void this.deps.report("game_server_route", "cf_retry_failed:matchmake", 0);
        const {
          joinFailure: bh
        } = hh;
        void 0 === bh ? this.deps.report("game_server_route", "cf_retry_failed:other", 0) : "refused" === bh.at ? this.deps.report("game_server_route", "cf_retry_failed:refused", bh.code) : this.deps.report("game_server_route", `cf_retry_failed:${bh.at}`, bh.code)
      }
      afterMatchmade(hh) {
        if (!this.deps.enabled || null === this.aliasFailedAt) return;
        const bh = (0, xh.k)(Xh(hh));
        this.deps.report("game_server_route", bh ? "manual_retry_cf" : "manual_retry_direct", this.deps.now() - this.aliasFailedAt), this.aliasFailedAt = null
      }
      async checkStalledJoin(hh, bh, Bh) {
        const xh = Xh(hh);
        if (!this.deps.enabled || !this.checksJoinsTo(xh) || !await this.deps.seatLegs.whenSlow(bh)) return null;
        const Vh = this.deps.seatLegs.answered,
          kh = await this.check(xh);
        return Bh() ? this.settle(kh) ? "blocked" : "reported" : "blocked" !== kh.outcome || bh.aborted || this.deps.seatLegs.answered !== Vh ? null : (this.settle(kh), "blocked")
      }
      afterAliasJoinLeft(hh) {
        this.deps.enabled && this.deps.report("game_server_route", "cf_join_left", hh)
      }
      afterJoined(hh) {
        if (!this.deps.enabled) return;
        this.aliasFailedAt = null;
        const bh = Xh(hh),
          Bh = (0, xh.k)(bh);
        if (!Bh && !(0, xh.o)(bh)) return;
        Bh && this.deps.report("game_server_route", "cf_join", 0);
        const Vh = Bh || this.deps.random() < .01,
          kh = this.deps.sampledPage && !this.directRttTimed;
        if (!Vh && !kh) return;
        this.directRttTimed = !0;
        const Oh = Bh ? (0, xh.i)(bh) : bh;
        this.deps.delay(2e4).then((async () => {
          await this.reportRtt(Oh, "direct", "direct_failed"), Vh && await this.reportRtt((0, xh.f)(Oh), "cf", "cf_failed")
        }))
      }
      async afterAliasJoinFailed(hh, bh, Bh) {
        var xh;
        let {
          gameServerUnreachable: Vh,
          joinFailure: kh
        } = bh;
        return void 0 === kh ? null : "refused" === kh.at ? (this.deps.report("game_server_route", "cf_join_refused", kh.code), null) : (this.deps.report("game_server_route", `cf_join_failed:${kh.at}`, kh.code), null !== Bh && this.deps.report("game_server_route", "cf_failed_since_route", Bh), this.aliasFailedAt = this.deps.now(), void 0 === Vh ? null : "cloudflare" === (null === (xh = this.stored()) || void 0 === xh ? void 0 : xh.route) && "ours" === (await this.probeHost(hh)).answer ? "cloudflare" === this.heldRoute() && Hh.has(kh.at) ? "retry" : null : (this.deps.report("game_server_route", "cf_unreachable", 0), this.store({
          route: "direct",
          until: this.deps.now() + 36e5
        }), null))
      }
      checksJoinsTo(hh) {
        return (0, xh.o)(hh) && "direct" !== this.heldRoute()
      }
      settle(hh) {
        let {
          outcome: bh,
          cfMs: Bh
        } = hh;
        return this.deps.report("game_server_route", bh, Bh), "blocked" === bh && (this.store({
          route: "cloudflare",
          until: this.deps.now() + 1728e5
        }), !0)
      }
      async check(hh) {
        const bh = this.probeHost((0, xh.f)(hh));
        if ("none" !== (await this.probeHost(hh)).answer) return {
          outcome: "direct_reachable",
          cfMs: 0
        };
        const {
          answer: Bh,
          ms: Vh
        } = await bh;
        return "ours" !== Bh && "ipv6Refused" !== Bh ? {
          outcome: "cf_unreachable",
          cfMs: 0
        } : "none" !== (await this.probeHost(hh)).answer ? {
          outcome: "direct_reachable",
          cfMs: Vh
        } : {
          outcome: "ipv6Refused" === Bh ? "blocked_ipv6" : "blocked",
          cfMs: Vh
        }
      }
      async reportRtt(hh, bh, Bh) {
        const xh = "ours" === (await this.probeHost(hh)).answer ? await this.probeHost(hh) : null;
        "ours" === (null === xh || void 0 === xh ? void 0 : xh.answer) ? this.deps.report("game_server_rtt", bh, xh.ms): this.deps.report("game_server_rtt", Bh, 0)
      }
      probeHost(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 8e3;
        return this.deps.probe(`https://${hh}/version`, bh)
      }
      stored() {
        return function(hh) {
          if ("object" !== typeof hh || null === hh) return null;
          const {
            route: bh,
            until: Bh
          } = hh;
          return "cloudflare" !== bh && "direct" !== bh || "number" !== typeof Bh ? null : {
            route: bh,
            until: Bh
          }
        }(this.deps.storage.getItem(th))
      }
      heldRoute() {
        const hh = this.stored();
        return null !== hh && hh.until > this.deps.now() ? hh.route : null
      }
      store(hh) {
        this.deps.storage.setItem(th, hh)
      }
    }({
      storage: kh.e,
      silenceSwitchOff: () => (0, Wh.c)(Vh.k, {
        maxAgeMs: 0,
        timeoutMs: 4e3
      }),
      probe: Kh,
      report: nh.U,
      sampledPage: oh.d,
      enabled: !(0, Oh.isDiscordClient)(),
      now: Date.now,
      random: Math.random,
      delay: hh => new Promise((bh => {
        setTimeout(bh, hh)
      })),
      sleep: Zh.e,
      seatLegs: Rh.g
    })
  },
  44417: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Vh,
      i: () => nh
    });
    const xh = new TextDecoder;

    function Vh(hh) {
      const bh = new kh(hh),
        Bh = bh.value();
      if (bh.at !== hh.length) throw new Error(`msgpack: ${hh.length-bh.at} bytes after the value`);
      return Bh
    }
    class kh {
      constructor(hh) {
        this.bytes = hh, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(hh.buffer, hh.byteOffset, hh.byteLength)
      }
      value() {
        const hh = this.u8();
        if (hh <= 127) return hh;
        if (hh >= 224) return hh - 256;
        if (hh >= 128 && hh <= 143) return this.map(15 & hh);
        if (hh >= 144 && hh <= 159) return this.array(15 & hh);
        if (hh >= 160 && hh <= 191) return this.str(31 & hh);
        switch (hh) {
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
            throw new Error(`msgpack: unknown byte 0x${hh.toString(16)} at ${this.at-1}`)
        }
      }
      take(hh) {
        const bh = this.at;
        if (bh + hh > this.bytes.length) throw new Error(`msgpack: ${hh} bytes past the end at ${bh}`);
        return this.at = bh + hh, bh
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
      int64(hh) {
        const bh = this.take(8);
        return hh ? this.view.getBigInt64(bh, !1) : this.view.getBigUint64(bh, !1)
      }
      str(hh) {
        const bh = this.take(hh),
          Bh = this.bytes;
        if (hh < 16) {
          let Vh = "";
          for (let kh = bh; kh < bh + hh; kh++) {
            const Oh = Bh[kh];
            if (Oh >= 128) return xh.decode(Bh.subarray(bh, bh + hh));
            Vh += String.fromCharCode(Oh)
          }
          return Vh
        }
        return xh.decode(Bh.subarray(bh, bh + hh))
      }
      bin(hh) {
        const bh = this.take(hh);
        return this.bytes.subarray(bh, bh + hh)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(hh) {
        this.enter();
        const bh = [];
        for (let Bh = 0; Bh < hh; Bh++) bh.push(this.value());
        return this.depth--, bh
      }
      map(hh) {
        this.enter();
        const bh = {};
        for (let Bh = 0; Bh < hh; Bh++) {
          const hh = this.value(),
            Bh = this.value();
          bh["__proto__" === hh ? "__proto_" : String(hh)] = Bh
        }
        return this.depth--, bh
      }
      ext(hh) {
        const bh = this.view.getInt8(this.take(1)),
          Bh = this.take(hh);
        if (0 !== bh) {
          if (-1 === bh) {
            if (1 === hh) return new Date(NaN);
            if (4 === hh) return new Date(1e3 * this.view.getUint32(Bh, !1));
            if (8 === hh) {
              const hh = this.view.getUint32(Bh, !1),
                bh = hh >>> 2,
                xh = 4294967296 * (3 & hh) + this.view.getUint32(Bh + 4, !1);
              return new Date(1e3 * xh + bh / 1e6)
            }
            if (12 === hh) {
              const hh = this.view.getUint32(Bh, !1),
                bh = 4294967296 * this.view.getInt32(Bh + 4, !1) + this.view.getUint32(Bh + 8, !1);
              return new Date(1e3 * bh + hh / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${bh} of ${hh} bytes`)
        }
      }
    }
    const Oh = new TextEncoder,
      vh = -(2n ** 63n),
      Zh = 2n ** 63n - 1n,
      Rh = 2n ** 64n - 1n;

    function nh(hh) {
      const bh = new oh;
      return bh.value(hh, 0), bh.bytes()
    }
    class oh {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(hh, bh) {
        if (bh > 512) throw new Error("msgpack: nested too deep");
        switch (typeof hh) {
          case "undefined":
            return this.u8(212), this.u8(0), void this.u8(0);
          case "boolean":
            return void this.u8(hh ? 195 : 194);
          case "number":
            return void this.number(hh);
          case "bigint":
            return void this.bigint(hh);
          case "string":
            return void this.string(hh);
          case "object":
            if (null === hh) this.u8(192);
            else if (hh instanceof Uint8Array) this.head(hh.length, 196, -1, 197, 198), this.room(hh.length), this.buf.set(hh, this.at), this.at += hh.length;
            else if (Array.isArray(hh)) {
              this.head(hh.length, 220, 144, 220, 221);
              for (const Bh of hh) this.value(Bh, bh + 1)
            } else {
              var Bh, xh;
              if (Object.getPrototypeOf(hh) !== Object.prototype && null !== Object.getPrototypeOf(hh)) throw new Error(`msgpack: can't encode a ${null!==(Bh=null===(xh=hh.constructor)||void 0===xh?void 0:xh.name)&&void 0!==Bh?Bh:"object"}`);
              {
                const Bh = Object.keys(hh);
                this.head(Bh.length, 222, 128, 222, 223);
                for (const xh of Bh) this.string(xh), this.value(hh[xh], bh + 1)
              }
            }
            return;
          default:
            throw new Error("msgpack: can't encode a " + typeof hh)
        }
      }
      number(hh) {
        Number.isInteger(hh) && hh >= -2147483648 && hh <= 4294967295 ? hh >= 0 ? hh < 128 ? this.u8(hh) : hh < 256 ? (this.u8(204), this.u8(hh)) : hh < 65536 ? (this.u8(205), this.u16(hh)) : (this.u8(206), this.u32(hh)) : hh >= -32 ? this.u8(hh + 256) : hh >= -128 ? (this.u8(208), this.u8(hh + 256)) : hh >= -32768 ? (this.u8(209), this.u16(hh + 65536)) : (this.u8(210), this.u32(hh >>> 0)) : (this.u8(203), this.room(8), this.view.setFloat64(this.at, hh, !1), this.at += 8)
      }
      bigint(hh) {
        const bh = hh >= vh && hh <= Zh;
        if (!bh && (hh < 0n || hh > Rh)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(bh ? 211 : 207), this.room(8), bh ? this.view.setBigInt64(this.at, hh, !1) : this.view.setBigUint64(this.at, hh, !1), this.at += 8
      }
      string(hh) {
        const bh = Oh.encode(hh);
        this.head(bh.length, 217, 160, 218, 219), this.room(bh.length), this.buf.set(bh, this.at), this.at += bh.length
      }
      head(hh, bh, Bh, xh, Vh) {
        Bh >= 0 && hh < (160 === Bh ? 32 : 16) ? this.u8(Bh | hh) : bh !== xh && hh < 256 ? (this.u8(bh), this.u8(hh)) : hh < 65536 ? (this.u8(xh), this.u16(hh)) : (this.u8(Vh), this.u32(hh))
      }
      room(hh) {
        if (this.at + hh <= this.buf.length) return;
        let bh = 2 * this.buf.length;
        for (; bh < this.at + hh;) bh *= 2;
        const Bh = new Uint8Array(bh);
        Bh.set(this.buf.subarray(0, this.at)), this.buf = Bh, this.view = new DataView(Bh.buffer)
      }
      u8(hh) {
        this.room(1), this.buf[this.at++] = hh
      }
      u16(hh) {
        this.room(2), this.view.setUint16(this.at, hh, !1), this.at += 2
      }
      u32(hh) {
        this.room(4), this.view.setUint32(this.at, hh, !1), this.at += 4
      }
    }
  },
  56023: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      gameServerRoute: () => mh.h,
      joinRoom: () => Wh,
      leaveHeldSeat: () => Kh,
      reconnectBothWays: () => ph,
      resumeRoom: () => Hh
    });
    var xh = Bh(395),
      Vh = Bh(1594),
      kh = Bh(1493),
      Oh = Bh(10149),
      vh = Bh(44417),
      Zh = Bh(8389),
      Rh = Bh(42398),
      nh = Bh(44633);
    const oh = Uint8Array.of(13, ...(0, vh.i)(xh.f));
    async function Wh(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      try {
        return await Th(hh, bh, Bh)
      } catch (Vh) {
        var xh;
        const kh = await (null === (xh = bh.optionsAfterRefusal) || void 0 === xh ? void 0 : xh.call(bh, Vh));
        if (!kh) throw Vh;
        return Th(hh, {
          ...bh,
          joinOptions: kh
        }, {
          ...Bh,
          early: void 0
        })
      }
    }
    async function Th(hh, bh, Bh) {
      var xh, Vh;
      const {
        signal: Oh
      } = Bh, vh = () => (0, nh.k)(bh.endpoint, bh.roomName, bh.joinOptions, Bh), {
        early: Zh
      } = Bh, Rh = Zh ? null !== (xh = await Zh.take(Oh)) && void 0 !== xh ? xh : await Zh.reserveInstead(vh, Oh) : await vh();
      return (0, kh.w)(Oh), null === (Vh = hh.seatTaken) || void 0 === Vh || Vh.call(hh, Rh), Xh(hh, bh.endpoint, Rh, Bh, !1)
    }
    async function Hh(hh, bh, Bh, xh) {
      let Vh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const Oh = await (0, nh.j)(bh, Bh, xh, Vh);
      return (0, kh.w)(Vh.signal), Xh(hh, bh, Oh, Vh, !0)
    }

    function th(hh, bh, Bh) {
      const xh = (0, nh.n)(hh, bh);
      return Bh.createSocket ? Bh.createSocket(xh) : new WebSocket(xh)
    }

    function fh(hh, bh, Bh) {
      var xh;
      let Vh = !1;
      return (null !== (xh = hh.setTimer) && void 0 !== xh ? xh : (hh, bh) => {
        setTimeout(hh, bh)
      })((() => {
        Vh || bh()
      }), Bh), () => {
        Vh = !0
      }
    }
    async function Xh(hh, bh, Bh, xh, vh) {
      const {
        signal: nh
      } = xh;
      vh || (0, Vh.rb)("wasm_socket_asked", performance.now());
      const Wh = th(bh, Bh, xh);
      let Th = !1,
        Hh = null,
        Xh = null;
      const Kh = [];
      let mh = !1,
        wh = !1;
      const lh = hh => {
        var bh;
        wh = !0, null === (bh = Xh) || void 0 === bh || bh.reject(new Rh.d("the room socket closed before the resume", "closed", hh.code))
      };
      vh && Wh.addEventListener("close", lh);
      const Ch = (hh, bh) => {
          var Bh;
          if (hh === (vh ? Zh.T.Resumed : Zh.T.Activated)) mh = !0, null === (Bh = Xh) || void 0 === Bh || Bh.resolve();
          else if (!vh || hh !== Zh.T.ResumeRefused && hh !== Zh.T.Activated)
            if (hh === Zh.T.Error) {
              var xh;
              null === (xh = Xh) || void 0 === xh || xh.reject(new Rh.d(`the room refused the join (code ${bh})`, "roomError", bh))
            } else {
              var Vh;
              null === (Vh = Xh) || void 0 === Vh || Vh.reject(new Rh.d("the room socket closed before the join", "closed", bh, null, Th))
            }
          else {
            var kh;
            null === (kh = Xh) || void 0 === kh || kh.reject(new Rh.t("the core refused the resume: it held no game"))
          }
        },
        ih = hh.onConnection(((hh, bh, Bh) => {
          null === Hh ? Kh.push([hh, bh, Bh]) : hh === Hh && Ch(bh, Bh)
        })),
        Yh = hh.attachSocket(Wh);
      if (null === Yh) throw ih(), new Rh.d("the core could not take the room socket", "attach");
      var Qh;
      (Hh = Yh, vh) && (null === (Qh = xh.onAttached) || void 0 === Qh || Qh.call(xh));
      const Lh = vh ? null : new Oh.c((() => {
        var bh, Bh;
        null === (bh = hh.flushNet) || void 0 === bh || bh.call(hh), null === (Bh = Xh) || void 0 === Bh || Bh.reject(new Oh.d(Th ? "socket" : "socket_unopened"))
      }));
      Wh.addEventListener("open", (() => {
        Th = !0, null === Lh || void 0 === Lh || Lh.socketOpened()
      }), {
        once: !0
      });
      let ph = !1;
      const dh = () => {
        if (ph) return;
        if (ph = !0, ih(), vh && (Wh.removeEventListener("close", lh), !mh && !(null !== nh && void 0 !== nh && nh.aborted && (0, kh.i)(nh) instanceof Rh.u))) return void(wh || hh.closeSocket(Yh));
        mh && hh.leaveRoom(Yh) || hh.sendRaw(Yh, Rh.n) ? fh(xh, (() => {
          hh.closeSocket(Yh)
        }), Rh.h) : hh.closeSocket(Yh)
      };
      try {
        await new Promise(((bh, Bh) => {
          const xh = () => {
            var bh;
            vh && (null === (bh = hh.flushNet) || void 0 === bh || bh.call(hh));
            Bh((0, kh.i)(nh))
          };
          null === nh || void 0 === nh || nh.addEventListener("abort", xh, {
            once: !0
          }), Xh = {
            resolve: () => {
              null === nh || void 0 === nh || nh.removeEventListener("abort", xh), bh()
            },
            reject: hh => {
              null === nh || void 0 === nh || nh.removeEventListener("abort", xh), Bh(hh)
            }
          };
          for (const [hh, Vh, kh] of Kh.splice(0)) hh === Hh && Ch(Vh, kh)
        })), null === Lh || void 0 === Lh || Lh.answered()
      } catch (Ih) {
        throw dh(), Ih
      } finally {
        null === Lh || void 0 === Lh || Lh.stop()
      }
      vh && Wh.removeEventListener("close", lh);
      return {
        conn: Yh,
        seat: Bh,
        leave: dh,
        detach: () => {
          ph = !0, ih()
        },
        endJoinAd: () => !ph && hh.sendRaw(Yh, oh)
      }
    }
    async function Kh(hh, bh, Bh) {
      let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      try {
        const Vh = th(hh, await (0, nh.j)(hh, bh, Bh, xh), xh);
        Vh.binaryType = "arraybuffer", await new Promise((hh => {
          const bh = fh(xh, (() => {
            Vh.close(), hh()
          }), Rh.h);
          Vh.addEventListener("open", (() => {
            Vh.send(Rh.n)
          })), Vh.addEventListener("close", (() => {
            bh(), hh()
          }))
        }))
      } catch (Vh) {
        console.warn("[bloxd-wasm-client] the held seat of a game left while it reconnected couldn't be released", Vh)
      }
    }
    var mh = Bh(10143),
      wh = Bh(10152),
      lh = Bh(1736),
      Ch = Bh(2458),
      ih = Bh(2329),
      Yh = Bh(810),
      Qh = Bh(790),
      Lh = Bh(1710);
    const ph = new class {
      constructor(hh) {
        this.deps = hh
      }
      onDropped(hh) {
        null !== this.bucketFor(hh) && this.deps.markExposed()
      }
      report(hh, bh, Bh) {
        null !== this.bucketFor(hh) && this.deps.report("game_server_route", bh, Bh)
      }
      async firstToAnswer(hh, bh, Bh) {
        var xh, Vh;
        if ("both" !== this.bucketFor(hh)) return "off";
        const Oh = {
            own: hh,
            cf: (0, mh.n)(hh, (0, wh.f)((0, mh.l)(hh)))
          },
          vh = new kh.e(Bh),
          Zh = new Set,
          Rh = async hh => {
            Zh.add(hh);
            const bh = `https://${(0,mh.l)(Oh[hh])}/version`;
            if ("own" === hh) {
              const Bh = this.deps.sleep(4e3).then((() => null)),
                xh = await Promise.race([this.deps.probe(bh, 2e4), Bh]);
              return "ours" === (null === xh || void 0 === xh ? void 0 : xh.answer) ? hh : null
            }
            const Bh = this.deps.probe(bh, 4e3);
            return await this.deps.isOnNow() ? "ours" === (await Bh).answer ? hh : null : "off"
          }, nh = null !== (xh = null === bh || void 0 === bh ? void 0 : bh.way) && void 0 !== xh ? xh : "own", oh = "headStart" === (null === bh || void 0 === bh ? void 0 : bh.by), Wh = Rh(nh), Th = (async () => {
            const hh = this.deps.sleep((oh ? 2e3 : 0) + 1e3 * this.deps.random(), vh.signal).then((() => !0));
            return await Promise.race(oh ? [hh, Wh.then((() => !1))] : [hh]) ? await Rh("own" === nh ? "cf" : "own") : null
          })().catch((() => null)), Hh = "preference" === (null === bh || void 0 === bh ? void 0 : bh.by) ? null !== (Vh = await Wh) && void 0 !== Vh ? Vh : await Th : await (th = [Wh, Th], new Promise((hh => {
            let bh = th.length;
            for (const Bh of th) Bh.then((Bh => {
              bh--, null === Bh && 0 !== bh || hh(Bh)
            }))
          })));
        var th;
        if (vh.unfollow(), vh.controller.abort(), null === Hh || "off" === Hh) return "unanswered";
        const fh = ("own" === nh ? Wh : Th).then((hh => Zh.has("own") && null === hh));
        return {
          way: Hh,
          endpoint: Oh[Hh],
          ownFailed: fh
        }
      }
      bucketFor(hh) {
        return this.deps.enabled && (0, wh.o)((0, mh.l)(hh)) ? this.deps.bucket() : null
      }
    }({
      enabled: !(0, Yh.isDiscordClient)(),
      bucket: () => !0 === (0, Lh.d)(lh.eb) ? Qh.d.reconnect_both_ways_v1 : null,
      isOnNow: async () => !0 === await (0, Lh.p)(lh.eb, {
        maxAgeMs: 3e4,
        timeoutMs: 1e3
      }),
      markExposed: () => {
        (0, Qh.h)("reconnect_both_ways_v1")
      },
      probe: mh.m,
      report: Ch.U,
      sleep: ih.e,
      random: Math.random
    })
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);