export const id = 83;
export const ids = [83];
export const modules = {
  10407: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => jK,
      g: () => YK,
      h: () => cK,
      j: () => PK,
      k: () => RK
    });
    var pK = iK(10422),
      aK = iK(1774),
      AK = iK(36),
      XK = iK(775),
      VK = iK(1517),
      rK = iK(2434),
      QK = iK(10413),
      WK = iK(2544),
      UK = iK(1756),
      vK = iK(1736);
    const sK = 216e5,
      jK = new Set(["seat_lost", "socket_unopened", "socket_timeout_unopened"]),
      tK = "gameServerRoute";

    function RK(KK, wK) {
      return KK.replace(/\/\/[^/:?]+/, `//${wK}`)
    }

    function cK(KK) {
      return new URL(KK).hostname
    }
    async function PK(KK, wK) {
      const iK = performance.now(),
        pK = await (0, VK.p)(KK, {
          cache: "no-store"
        }, wK, (async KK => {
          const wK = Math.round(performance.now() - iK);
          return {
            answer: await uK(KK),
            ms: wK
          }
        }));
      return null !== pK && void 0 !== pK ? pK : {
        answer: "none",
        ms: 0
      }
    }
    async function uK(KK) {
      if (!KK.ok) {
        const wK = await KK.text().catch((() => ""));
        return 403 === KK.status && wK === pK.e ? "ipv6Refused" : "other"
      }
      const wK = await KK.json().catch((() => null));
      return "object" === typeof wK && null !== wK && Number.isFinite(wK.version) ? "ours" : "other"
    }
    const YK = new class {
      constructor(KK) {
        this.deps = KK, this.autoRetriesLeft = 1, this.aliasFailedAt = null, this.directRttTimed = !1
      }
      hostFor(KK) {
        return (0, pK.m)(KK) && this.holdsAlias() ? (0, pK.f)(KK) : KK
      }
      async afterJoinFailed(KK, wK) {
        let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        if (!this.deps.enabled) return null;
        const aK = cK(KK);
        return (0, pK.j)(aK) ? await this.afterAliasJoinFailed(aK, wK, iK) : void 0 !== wK.gameServerUnreachable && this.checksJoinsTo(aK) && this.settle(await this.check(aK)) ? "reroute" : null
      }
      afterAttemptFailed(KK, wK) {
        let {
          joinFailure: iK
        } = wK;
        this.deps.enabled && void 0 !== iK && "refused" !== iK.at && (0, pK.m)(cK(KK)) && this.deps.report("game_server_route", `direct_join_failed:${iK.at}`, iK.code)
      }
      async afterEarlySilence(KK, wK) {
        const iK = cK(KK),
          aK = this.stored();
        if ((0, pK.j)(iK) && "cloudflare" === (null === aK || void 0 === aK ? void 0 : aK.route) && aK.until - this.deps.now() <= sK && this.deps.storage.removeItem(tK), !this.deps.enabled || !(0, pK.m)(iK)) return null;
        const AK = (0, pK.f)(iK),
          XK = this.probeHost(AK, 4e3);
        if (await this.deps.silenceSwitchOff()) return null;
        const {
          answer: VK
        } = await XK;
        return "ours" !== VK ? "none" === VK ? "unanswered" : null : (this.deps.report("game_server_route", "early_silence", wK), RK(KK, AK))
      }
      afterCarried(KK) {
        this.deps.report("game_server_route", "early_silence_carried", KK), "cloudflare" !== this.heldRoute() && this.store({
          route: "cloudflare",
          until: this.deps.now() + sK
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
      async waitToRetry(KK) {
        const wK = 1e3 + 2e3 * this.deps.random();
        return await this.deps.sleep(wK, KK).then((() => !0), (() => !1))
      }
      afterAutoRetryJoined(KK) {
        this.deps.enabled && this.deps.report("game_server_route", "cf_retry_joined", KK)
      }
      afterAutoRetryFailed(KK) {
        if (!this.deps.enabled) return;
        if (null === KK) return void this.deps.report("game_server_route", "cf_retry_failed:matchmake", 0);
        const {
          joinFailure: wK
        } = KK;
        void 0 === wK ? this.deps.report("game_server_route", "cf_retry_failed:other", 0) : "refused" === wK.at ? this.deps.report("game_server_route", "cf_retry_failed:refused", wK.code) : this.deps.report("game_server_route", `cf_retry_failed:${wK.at}`, wK.code)
      }
      afterMatchmade(KK) {
        if (!this.deps.enabled || null === this.aliasFailedAt) return;
        const wK = (0, pK.j)(cK(KK));
        this.deps.report("game_server_route", wK ? "manual_retry_cf" : "manual_retry_direct", this.deps.now() - this.aliasFailedAt), this.aliasFailedAt = null
      }
      async checkStalledJoin(KK, wK, iK) {
        const pK = cK(KK);
        if (!this.deps.enabled || !this.checksJoinsTo(pK) || !await this.deps.seatLegs.whenSlow(wK)) return null;
        const aK = this.deps.seatLegs.answered,
          AK = await this.check(pK);
        return iK() ? this.settle(AK) ? "blocked" : "reported" : "blocked" !== AK.outcome || wK.aborted || this.deps.seatLegs.answered !== aK ? null : (this.settle(AK), "blocked")
      }
      afterAliasJoinLeft(KK) {
        this.deps.enabled && this.deps.report("game_server_route", "cf_join_left", KK)
      }
      afterJoined(KK) {
        if (!this.deps.enabled) return;
        this.aliasFailedAt = null;
        const wK = cK(KK),
          iK = (0, pK.j)(wK);
        if (!iK && !(0, pK.m)(wK)) return;
        iK && this.deps.report("game_server_route", "cf_join", 0);
        const aK = iK || this.deps.random() < .01,
          AK = this.deps.sampledPage && !this.directRttTimed;
        if (!aK && !AK) return;
        this.directRttTimed = !0;
        const XK = iK ? (0, pK.g)(wK) : wK;
        this.deps.delay(2e4).then((async () => {
          await this.reportRtt(XK, "direct", "direct_failed"), aK && await this.reportRtt((0, pK.f)(XK), "cf", "cf_failed")
        }))
      }
      async afterAliasJoinFailed(KK, wK, iK) {
        var pK;
        let {
          gameServerUnreachable: aK,
          joinFailure: AK
        } = wK;
        return void 0 === AK ? null : "refused" === AK.at ? (this.deps.report("game_server_route", "cf_join_refused", AK.code), null) : (this.deps.report("game_server_route", `cf_join_failed:${AK.at}`, AK.code), null !== iK && this.deps.report("game_server_route", "cf_failed_since_route", iK), this.aliasFailedAt = this.deps.now(), void 0 === aK ? null : "cloudflare" === (null === (pK = this.stored()) || void 0 === pK ? void 0 : pK.route) && "ours" === (await this.probeHost(KK)).answer ? "cloudflare" === this.heldRoute() && jK.has(AK.at) ? "retry" : null : (this.deps.report("game_server_route", "cf_unreachable", 0), this.store({
          route: "direct",
          until: this.deps.now() + 36e5
        }), null))
      }
      checksJoinsTo(KK) {
        return (0, pK.m)(KK) && "direct" !== this.heldRoute()
      }
      settle(KK) {
        let {
          outcome: wK,
          cfMs: iK
        } = KK;
        return this.deps.report("game_server_route", wK, iK), "blocked" === wK && (this.store({
          route: "cloudflare",
          until: this.deps.now() + 1728e5
        }), !0)
      }
      async check(KK) {
        const wK = this.probeHost((0, pK.f)(KK));
        if ("none" !== (await this.probeHost(KK)).answer) return {
          outcome: "direct_reachable",
          cfMs: 0
        };
        const {
          answer: iK,
          ms: aK
        } = await wK;
        return "ours" !== iK && "ipv6Refused" !== iK ? {
          outcome: "cf_unreachable",
          cfMs: 0
        } : "none" !== (await this.probeHost(KK)).answer ? {
          outcome: "direct_reachable",
          cfMs: aK
        } : {
          outcome: "ipv6Refused" === iK ? "blocked_ipv6" : "blocked",
          cfMs: aK
        }
      }
      async reportRtt(KK, wK, iK) {
        const pK = "ours" === (await this.probeHost(KK)).answer ? await this.probeHost(KK) : null;
        "ours" === (null === pK || void 0 === pK ? void 0 : pK.answer) ? this.deps.report("game_server_rtt", wK, pK.ms): this.deps.report("game_server_rtt", iK, 0)
      }
      probeHost(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 8e3;
        return this.deps.probe(`https://${KK}/version`, wK)
      }
      stored() {
        return function(KK) {
          if ("object" !== typeof KK || null === KK) return null;
          const {
            route: wK,
            until: iK
          } = KK;
          return "cloudflare" !== wK && "direct" !== wK || "number" !== typeof iK ? null : {
            route: wK,
            until: iK
          }
        }(this.deps.storage.getItem(tK))
      }
      heldRoute() {
        const KK = this.stored();
        return null !== KK && KK.until > this.deps.now() ? KK.route : null
      }
      store(KK) {
        this.deps.storage.setItem(tK, KK)
      }
    }({
      storage: AK.f,
      silenceSwitchOff: () => (0, vK.c)(aK.i, {
        maxAgeMs: 0,
        timeoutMs: 4e3
      }),
      probe: PK,
      report: WK.O,
      sampledPage: UK.d,
      enabled: !(0, XK.isDiscordClient)(),
      now: Date.now,
      random: Math.random,
      delay: KK => new Promise((wK => {
        setTimeout(wK, KK)
      })),
      sleep: rK.e,
      seatLegs: QK.d
    })
  },
  44443: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => aK,
      h: () => WK
    });
    const pK = new TextDecoder;

    function aK(KK) {
      const wK = new AK(KK),
        iK = wK.value();
      if (wK.at !== KK.length) throw new Error(`msgpack: ${KK.length-wK.at} bytes after the value`);
      return iK
    }
    class AK {
      constructor(KK) {
        this.bytes = KK, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(KK.buffer, KK.byteOffset, KK.byteLength)
      }
      value() {
        const KK = this.u8();
        if (KK <= 127) return KK;
        if (KK >= 224) return KK - 256;
        if (KK >= 128 && KK <= 143) return this.map(15 & KK);
        if (KK >= 144 && KK <= 159) return this.array(15 & KK);
        if (KK >= 160 && KK <= 191) return this.str(31 & KK);
        switch (KK) {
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
            throw new Error(`msgpack: unknown byte 0x${KK.toString(16)} at ${this.at-1}`)
        }
      }
      take(KK) {
        const wK = this.at;
        if (wK + KK > this.bytes.length) throw new Error(`msgpack: ${KK} bytes past the end at ${wK}`);
        return this.at = wK + KK, wK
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
      int64(KK) {
        const wK = this.take(8);
        return KK ? this.view.getBigInt64(wK, !1) : this.view.getBigUint64(wK, !1)
      }
      str(KK) {
        const wK = this.take(KK),
          iK = this.bytes;
        if (KK < 16) {
          let aK = "";
          for (let AK = wK; AK < wK + KK; AK++) {
            const XK = iK[AK];
            if (XK >= 128) return pK.decode(iK.subarray(wK, wK + KK));
            aK += String.fromCharCode(XK)
          }
          return aK
        }
        return pK.decode(iK.subarray(wK, wK + KK))
      }
      bin(KK) {
        const wK = this.take(KK);
        return this.bytes.subarray(wK, wK + KK)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(KK) {
        this.enter();
        const wK = [];
        for (let iK = 0; iK < KK; iK++) wK.push(this.value());
        return this.depth--, wK
      }
      map(KK) {
        this.enter();
        const wK = {};
        for (let iK = 0; iK < KK; iK++) {
          const KK = this.value(),
            iK = this.value();
          wK["__proto__" === KK ? "__proto_" : String(KK)] = iK
        }
        return this.depth--, wK
      }
      ext(KK) {
        const wK = this.view.getInt8(this.take(1)),
          iK = this.take(KK);
        if (0 !== wK) {
          if (-1 === wK) {
            if (1 === KK) return new Date(NaN);
            if (4 === KK) return new Date(1e3 * this.view.getUint32(iK, !1));
            if (8 === KK) {
              const KK = this.view.getUint32(iK, !1),
                wK = KK >>> 2,
                pK = 4294967296 * (3 & KK) + this.view.getUint32(iK + 4, !1);
              return new Date(1e3 * pK + wK / 1e6)
            }
            if (12 === KK) {
              const KK = this.view.getUint32(iK, !1),
                wK = 4294967296 * this.view.getInt32(iK + 4, !1) + this.view.getUint32(iK + 8, !1);
              return new Date(1e3 * wK + KK / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${wK} of ${KK} bytes`)
        }
      }
    }
    const XK = new TextEncoder,
      VK = -(2n ** 63n),
      rK = 2n ** 63n - 1n,
      QK = 2n ** 64n - 1n;

    function WK(KK) {
      const wK = new UK;
      return wK.value(KK, 0), wK.bytes()
    }
    class UK {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(KK, wK) {
        if (wK > 512) throw new Error("msgpack: nested too deep");
        switch (typeof KK) {
          case "undefined":
            return this.u8(212), this.u8(0), void this.u8(0);
          case "boolean":
            return void this.u8(KK ? 195 : 194);
          case "number":
            return void this.number(KK);
          case "bigint":
            return void this.bigint(KK);
          case "string":
            return void this.string(KK);
          case "object":
            if (null === KK) this.u8(192);
            else if (KK instanceof Uint8Array) this.head(KK.length, 196, -1, 197, 198), this.room(KK.length), this.buf.set(KK, this.at), this.at += KK.length;
            else if (Array.isArray(KK)) {
              this.head(KK.length, 220, 144, 220, 221);
              for (const iK of KK) this.value(iK, wK + 1)
            } else {
              var iK, pK;
              if (Object.getPrototypeOf(KK) !== Object.prototype && null !== Object.getPrototypeOf(KK)) throw new Error(`msgpack: can't encode a ${null!==(iK=null===(pK=KK.constructor)||void 0===pK?void 0:pK.name)&&void 0!==iK?iK:"object"}`);
              {
                const iK = Object.keys(KK);
                this.head(iK.length, 222, 128, 222, 223);
                for (const pK of iK) this.string(pK), this.value(KK[pK], wK + 1)
              }
            }
            return;
          default:
            throw new Error("msgpack: can't encode a " + typeof KK)
        }
      }
      number(KK) {
        Number.isInteger(KK) && KK >= -2147483648 && KK <= 4294967295 ? KK >= 0 ? KK < 128 ? this.u8(KK) : KK < 256 ? (this.u8(204), this.u8(KK)) : KK < 65536 ? (this.u8(205), this.u16(KK)) : (this.u8(206), this.u32(KK)) : KK >= -32 ? this.u8(KK + 256) : KK >= -128 ? (this.u8(208), this.u8(KK + 256)) : KK >= -32768 ? (this.u8(209), this.u16(KK + 65536)) : (this.u8(210), this.u32(KK >>> 0)) : (this.u8(203), this.room(8), this.view.setFloat64(this.at, KK, !1), this.at += 8)
      }
      bigint(KK) {
        const wK = KK >= VK && KK <= rK;
        if (!wK && (KK < 0n || KK > QK)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(wK ? 211 : 207), this.room(8), wK ? this.view.setBigInt64(this.at, KK, !1) : this.view.setBigUint64(this.at, KK, !1), this.at += 8
      }
      string(KK) {
        const wK = XK.encode(KK);
        this.head(wK.length, 217, 160, 218, 219), this.room(wK.length), this.buf.set(wK, this.at), this.at += wK.length
      }
      head(KK, wK, iK, pK, aK) {
        iK >= 0 && KK < (160 === iK ? 32 : 16) ? this.u8(iK | KK) : wK !== pK && KK < 256 ? (this.u8(wK), this.u8(KK)) : KK < 65536 ? (this.u8(pK), this.u16(KK)) : (this.u8(aK), this.u32(KK))
      }
      room(KK) {
        if (this.at + KK <= this.buf.length) return;
        let wK = 2 * this.buf.length;
        for (; wK < this.at + KK;) wK *= 2;
        const iK = new Uint8Array(wK);
        iK.set(this.buf.subarray(0, this.at)), this.buf = iK, this.view = new DataView(iK.buffer)
      }
      u8(KK) {
        this.room(1), this.buf[this.at++] = KK
      }
      u16(KK) {
        this.room(2), this.view.setUint16(this.at, KK, !1), this.at += 2
      }
      u32(KK) {
        this.room(4), this.view.setUint32(this.at, KK, !1), this.at += 4
      }
    }
  },
  56083: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      gameServerRoute: () => uK.g,
      joinRoom: () => vK,
      leaveHeldSeat: () => PK,
      reconnectBothWays: () => NK,
      resumeRoom: () => jK
    });
    var pK = iK(414),
      aK = iK(1616),
      AK = iK(1517),
      XK = iK(10413),
      VK = iK(44443),
      rK = iK(8638),
      QK = iK(42395),
      WK = iK(44660);
    const UK = Uint8Array.of(13, ...(0, VK.h)(pK.e));
    async function vK(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      try {
        return await sK(KK, wK, iK)
      } catch (aK) {
        var pK;
        const AK = await (null === (pK = wK.optionsAfterRefusal) || void 0 === pK ? void 0 : pK.call(wK, aK));
        if (!AK) throw aK;
        return sK(KK, {
          ...wK,
          joinOptions: AK
        }, {
          ...iK,
          early: void 0
        })
      }
    }
    async function sK(KK, wK, iK) {
      var pK, aK;
      const {
        signal: XK
      } = iK, VK = () => (0, WK.n)(wK.endpoint, wK.roomName, wK.joinOptions, iK), {
        early: rK
      } = iK, QK = rK ? null !== (pK = await rK.take(XK)) && void 0 !== pK ? pK : await rK.reserveInstead(VK, XK) : await VK();
      return (0, AK.t)(XK), null === (aK = KK.seatTaken) || void 0 === aK || aK.call(KK, QK), cK(KK, wK.endpoint, QK, iK, !1)
    }
    async function jK(KK, wK, iK, pK) {
      let aK = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const XK = await (0, WK.k)(wK, iK, pK, aK);
      return (0, AK.t)(aK.signal), cK(KK, wK, XK, aK, !0)
    }

    function tK(KK, wK, iK) {
      const pK = (0, WK.q)(KK, wK);
      return iK.createSocket ? iK.createSocket(pK) : new WebSocket(pK)
    }

    function RK(KK, wK, iK) {
      var pK;
      let aK = !1;
      return (null !== (pK = KK.setTimer) && void 0 !== pK ? pK : (KK, wK) => {
        setTimeout(KK, wK)
      })((() => {
        aK || wK()
      }), iK), () => {
        aK = !0
      }
    }
    async function cK(KK, wK, iK, pK, VK) {
      const {
        signal: WK
      } = pK;
      VK || (0, aK._)("wasm_socket_asked", performance.now());
      const vK = tK(wK, iK, pK);
      let sK = !1,
        jK = null,
        cK = null;
      const PK = [];
      let uK = !1,
        YK = !1;
      const qK = KK => {
        var wK;
        YK = !0, null === (wK = cK) || void 0 === wK || wK.reject(new QK.e("the room socket closed before the resume", "closed", KK.code))
      };
      VK && vK.addEventListener("close", qK);
      const gK = (KK, wK) => {
          var iK;
          if (KK === (VK ? rK.K.Resumed : rK.K.Activated)) uK = !0, null === (iK = cK) || void 0 === iK || iK.resolve();
          else if (!VK || KK !== rK.K.ResumeRefused && KK !== rK.K.Activated)
            if (KK === rK.K.Error) {
              var pK;
              null === (pK = cK) || void 0 === pK || pK.reject(new QK.e(`the room refused the join (code ${wK})`, "roomError", wK))
            } else {
              var aK;
              null === (aK = cK) || void 0 === aK || aK.reject(new QK.e("the room socket closed before the join", "closed", wK, null, sK))
            }
          else {
            var AK;
            null === (AK = cK) || void 0 === AK || AK.reject(new QK.u("the core refused the resume: it held no game"))
          }
        },
        IK = KK.onConnection(((KK, wK, iK) => {
          null === jK ? PK.push([KK, wK, iK]) : KK === jK && gK(wK, iK)
        })),
        LK = KK.attachSocket(vK);
      if (null === LK) throw IK(), new QK.e("the core could not take the room socket", "attach");
      var HK;
      (jK = LK, VK) && (null === (HK = pK.onAttached) || void 0 === HK || HK.call(pK));
      const hK = VK ? null : new XK.b((() => {
        var wK, iK;
        null === (wK = KK.flushNet) || void 0 === wK || wK.call(KK), null === (iK = cK) || void 0 === iK || iK.reject(new XK.c(sK ? "socket" : "socket_unopened"))
      }));
      vK.addEventListener("open", (() => {
        sK = !0, null === hK || void 0 === hK || hK.socketOpened()
      }), {
        once: !0
      });
      let NK = !1;
      const bK = () => {
        if (NK) return;
        if (NK = !0, IK(), VK && (vK.removeEventListener("close", qK), !uK && !(null !== WK && void 0 !== WK && WK.aborted && (0, AK.g)(WK) instanceof QK.y))) return void(YK || KK.closeSocket(LK));
        uK && KK.leaveRoom(LK) || KK.sendRaw(LK, QK.n) ? RK(pK, (() => {
          KK.closeSocket(LK)
        }), QK.i) : KK.closeSocket(LK)
      };
      try {
        await new Promise(((wK, iK) => {
          const pK = () => {
            var wK;
            VK && (null === (wK = KK.flushNet) || void 0 === wK || wK.call(KK));
            iK((0, AK.g)(WK))
          };
          null === WK || void 0 === WK || WK.addEventListener("abort", pK, {
            once: !0
          }), cK = {
            resolve: () => {
              null === WK || void 0 === WK || WK.removeEventListener("abort", pK), wK()
            },
            reject: KK => {
              null === WK || void 0 === WK || WK.removeEventListener("abort", pK), iK(KK)
            }
          };
          for (const [KK, aK, AK] of PK.splice(0)) KK === jK && gK(aK, AK)
        })), null === hK || void 0 === hK || hK.answered()
      } catch (CK) {
        throw bK(), CK
      } finally {
        null === hK || void 0 === hK || hK.stop()
      }
      VK && vK.removeEventListener("close", qK);
      return {
        conn: LK,
        seat: iK,
        leave: bK,
        detach: () => {
          NK = !0, IK()
        },
        endJoinAd: () => !NK && KK.sendRaw(LK, UK)
      }
    }
    async function PK(KK, wK, iK) {
      let pK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      try {
        const aK = tK(KK, await (0, WK.k)(KK, wK, iK, pK), pK);
        aK.binaryType = "arraybuffer", await new Promise((KK => {
          const wK = RK(pK, (() => {
            aK.close(), KK()
          }), QK.i);
          aK.addEventListener("open", (() => {
            aK.send(QK.n)
          })), aK.addEventListener("close", (() => {
            wK(), KK()
          }))
        }))
      } catch (aK) {
        console.warn("[bloxd-wasm-client] the held seat of a game left while it reconnected couldn't be released", aK)
      }
    }
    var uK = iK(10407),
      YK = iK(10422),
      qK = iK(1774),
      gK = iK(2544),
      IK = iK(2434),
      LK = iK(775),
      HK = iK(755),
      hK = iK(1736);
    const NK = new class {
      constructor(KK) {
        this.deps = KK
      }
      onDropped(KK) {
        null !== this.bucketFor(KK) && this.deps.markExposed()
      }
      report(KK, wK, iK) {
        null !== this.bucketFor(KK) && this.deps.report("game_server_route", wK, iK)
      }
      async firstToAnswer(KK, wK, iK) {
        var pK, aK;
        if ("both" !== this.bucketFor(KK)) return "off";
        const XK = {
            own: KK,
            cf: (0, uK.k)(KK, (0, YK.f)((0, uK.h)(KK)))
          },
          VK = new AK.e(iK),
          rK = new Set,
          QK = async KK => {
            rK.add(KK);
            const wK = `https://${(0,uK.h)(XK[KK])}/version`;
            if ("own" === KK) {
              const iK = this.deps.sleep(4e3).then((() => null)),
                pK = await Promise.race([this.deps.probe(wK, 2e4), iK]);
              return "ours" === (null === pK || void 0 === pK ? void 0 : pK.answer) ? KK : null
            }
            const iK = this.deps.probe(wK, 4e3);
            return await this.deps.isOnNow() ? "ours" === (await iK).answer ? KK : null : "off"
          }, WK = null !== (pK = null === wK || void 0 === wK ? void 0 : wK.way) && void 0 !== pK ? pK : "own", UK = "headStart" === (null === wK || void 0 === wK ? void 0 : wK.by), vK = QK(WK), sK = (async () => {
            const KK = this.deps.sleep((UK ? 2e3 : 0) + 1e3 * this.deps.random(), VK.signal).then((() => !0));
            return await Promise.race(UK ? [KK, vK.then((() => !1))] : [KK]) ? await QK("own" === WK ? "cf" : "own") : null
          })().catch((() => null)), jK = "preference" === (null === wK || void 0 === wK ? void 0 : wK.by) ? null !== (aK = await vK) && void 0 !== aK ? aK : await sK : await (tK = [vK, sK], new Promise((KK => {
            let wK = tK.length;
            for (const iK of tK) iK.then((iK => {
              wK--, null === iK && 0 !== wK || KK(iK)
            }))
          })));
        var tK;
        if (VK.unfollow(), VK.controller.abort(), null === jK || "off" === jK) return "unanswered";
        const RK = ("own" === WK ? vK : sK).then((KK => rK.has("own") && null === KK));
        return {
          way: jK,
          endpoint: XK[jK],
          ownFailed: RK
        }
      }
      bucketFor(KK) {
        return this.deps.enabled && (0, YK.m)((0, uK.h)(KK)) ? this.deps.bucket() : null
      }
    }({
      enabled: !(0, LK.isDiscordClient)(),
      bucket: () => !0 === (0, hK.d)(qK.cb) ? HK.c.reconnect_both_ways_v1 : null,
      isOnNow: async () => !0 === await (0, hK.p)(qK.cb, {
        maxAgeMs: 3e4,
        timeoutMs: 1e3
      }),
      markExposed: () => {
        (0, HK.h)("reconnect_both_ways_v1")
      },
      probe: uK.j,
      report: gK.O,
      sleep: IK.e,
      random: Math.random
    })
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);