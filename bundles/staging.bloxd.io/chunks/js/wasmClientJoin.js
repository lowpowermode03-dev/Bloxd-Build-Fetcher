export const id = 83;
export const ids = [83];
export const modules = {
  10334: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => CD,
      g: () => WD,
      i: () => VD,
      m: () => eD,
      o: () => jD
    });
    var cD = aD(10349),
      mD = aD(1632),
      kD = aD(44),
      TD = aD(806),
      vD = aD(1546),
      nD = aD(2438),
      sD = aD(10341),
      ID = aD(2571),
      uD = aD(1790),
      yD = aD(1762);
    const SD = 216e5,
      CD = new Set(["seat_lost", "socket_unopened", "socket_timeout_unopened"]),
      FD = "gameServerRoute";

    function jD(DD, ED) {
      return DD.replace(/\/\/[^/:?]+/, `//${ED}`)
    }

    function VD(DD) {
      return new URL(DD).hostname
    }
    async function eD(DD, ED) {
      const aD = performance.now(),
        cD = await (0, vD.u)(DD, {
          cache: "no-store"
        }, ED, (async DD => {
          const ED = Math.round(performance.now() - aD);
          return {
            answer: await bD(DD),
            ms: ED
          }
        }));
      return null !== cD && void 0 !== cD ? cD : {
        answer: "none",
        ms: 0
      }
    }
    async function bD(DD) {
      if (!DD.ok) {
        const ED = await DD.text().catch((() => ""));
        return 403 === DD.status && ED === cD.c ? "ipv6Refused" : "other"
      }
      const ED = await DD.json().catch((() => null));
      return "object" === typeof ED && null !== ED && Number.isFinite(ED.version) ? "ours" : "other"
    }
    const WD = new class {
      constructor(DD) {
        this.deps = DD, this.autoRetriesLeft = 1, this.aliasFailedAt = null, this.directRttTimed = !1
      }
      hostFor(DD) {
        return (0, cD.l)(DD) && this.holdsAlias() ? (0, cD.e)(DD) : DD
      }
      async afterJoinFailed(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        if (!this.deps.enabled) return null;
        const mD = VD(DD);
        return (0, cD.k)(mD) ? await this.afterAliasJoinFailed(mD, ED, aD) : void 0 !== ED.gameServerUnreachable && this.checksJoinsTo(mD) && this.settle(await this.check(mD)) ? "reroute" : null
      }
      afterAttemptFailed(DD, ED) {
        let {
          joinFailure: aD
        } = ED;
        this.deps.enabled && void 0 !== aD && "refused" !== aD.at && (0, cD.l)(VD(DD)) && this.deps.report("game_server_route", `direct_join_failed:${aD.at}`, aD.code)
      }
      async afterEarlySilence(DD, ED) {
        const aD = VD(DD),
          mD = this.stored();
        if ((0, cD.k)(aD) && "cloudflare" === (null === mD || void 0 === mD ? void 0 : mD.route) && mD.until - this.deps.now() <= SD && this.deps.storage.removeItem(FD), !this.deps.enabled || !(0, cD.l)(aD)) return null;
        const kD = (0, cD.e)(aD),
          TD = this.probeHost(kD, 4e3);
        if (await this.deps.silenceSwitchOff()) return null;
        const {
          answer: vD
        } = await TD;
        return "ours" !== vD ? "none" === vD ? "unanswered" : null : (this.deps.report("game_server_route", "early_silence", ED), jD(DD, kD))
      }
      afterCarried(DD) {
        this.deps.report("game_server_route", "early_silence_carried", DD), "cloudflare" !== this.heldRoute() && this.store({
          route: "cloudflare",
          until: this.deps.now() + SD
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
      async waitToRetry(DD) {
        const ED = 1e3 + 2e3 * this.deps.random();
        return await this.deps.sleep(ED, DD).then((() => !0), (() => !1))
      }
      afterAutoRetryJoined(DD) {
        this.deps.enabled && this.deps.report("game_server_route", "cf_retry_joined", DD)
      }
      afterAutoRetryFailed(DD) {
        if (!this.deps.enabled) return;
        if (null === DD) return void this.deps.report("game_server_route", "cf_retry_failed:matchmake", 0);
        const {
          joinFailure: ED
        } = DD;
        void 0 === ED ? this.deps.report("game_server_route", "cf_retry_failed:other", 0) : "refused" === ED.at ? this.deps.report("game_server_route", "cf_retry_failed:refused", ED.code) : this.deps.report("game_server_route", `cf_retry_failed:${ED.at}`, ED.code)
      }
      afterMatchmade(DD) {
        if (!this.deps.enabled || null === this.aliasFailedAt) return;
        const ED = (0, cD.k)(VD(DD));
        this.deps.report("game_server_route", ED ? "manual_retry_cf" : "manual_retry_direct", this.deps.now() - this.aliasFailedAt), this.aliasFailedAt = null
      }
      async checkStalledJoin(DD, ED, aD) {
        const cD = VD(DD);
        if (!this.deps.enabled || !this.checksJoinsTo(cD) || !await this.deps.seatLegs.whenSlow(ED)) return null;
        const mD = this.deps.seatLegs.answered,
          kD = await this.check(cD);
        return aD() ? this.settle(kD) ? "blocked" : "reported" : "blocked" !== kD.outcome || ED.aborted || this.deps.seatLegs.answered !== mD ? null : (this.settle(kD), "blocked")
      }
      afterAliasJoinLeft(DD) {
        this.deps.enabled && this.deps.report("game_server_route", "cf_join_left", DD)
      }
      afterJoined(DD) {
        if (!this.deps.enabled) return;
        this.aliasFailedAt = null;
        const ED = VD(DD),
          aD = (0, cD.k)(ED);
        if (!aD && !(0, cD.l)(ED)) return;
        aD && this.deps.report("game_server_route", "cf_join", 0);
        const mD = aD || this.deps.random() < .01,
          kD = this.deps.sampledPage && !this.directRttTimed;
        if (!mD && !kD) return;
        this.directRttTimed = !0;
        const TD = aD ? (0, cD.g)(ED) : ED;
        this.deps.delay(2e4).then((async () => {
          await this.reportRtt(TD, "direct", "direct_failed"), mD && await this.reportRtt((0, cD.e)(TD), "cf", "cf_failed")
        }))
      }
      async afterAliasJoinFailed(DD, ED, aD) {
        var cD;
        let {
          gameServerUnreachable: mD,
          joinFailure: kD
        } = ED;
        return void 0 === kD ? null : "refused" === kD.at ? (this.deps.report("game_server_route", "cf_join_refused", kD.code), null) : (this.deps.report("game_server_route", `cf_join_failed:${kD.at}`, kD.code), null !== aD && this.deps.report("game_server_route", "cf_failed_since_route", aD), this.aliasFailedAt = this.deps.now(), void 0 === mD ? null : "cloudflare" === (null === (cD = this.stored()) || void 0 === cD ? void 0 : cD.route) && "ours" === (await this.probeHost(DD)).answer ? "cloudflare" === this.heldRoute() && CD.has(kD.at) ? "retry" : null : (this.deps.report("game_server_route", "cf_unreachable", 0), this.store({
          route: "direct",
          until: this.deps.now() + 36e5
        }), null))
      }
      checksJoinsTo(DD) {
        return (0, cD.l)(DD) && "direct" !== this.heldRoute()
      }
      settle(DD) {
        let {
          outcome: ED,
          cfMs: aD
        } = DD;
        return this.deps.report("game_server_route", ED, aD), "blocked" === ED && (this.store({
          route: "cloudflare",
          until: this.deps.now() + 1728e5
        }), !0)
      }
      async check(DD) {
        const ED = this.probeHost((0, cD.e)(DD));
        if ("none" !== (await this.probeHost(DD)).answer) return {
          outcome: "direct_reachable",
          cfMs: 0
        };
        const {
          answer: aD,
          ms: mD
        } = await ED;
        return "ours" !== aD && "ipv6Refused" !== aD ? {
          outcome: "cf_unreachable",
          cfMs: 0
        } : "none" !== (await this.probeHost(DD)).answer ? {
          outcome: "direct_reachable",
          cfMs: mD
        } : {
          outcome: "ipv6Refused" === aD ? "blocked_ipv6" : "blocked",
          cfMs: mD
        }
      }
      async reportRtt(DD, ED, aD) {
        const cD = "ours" === (await this.probeHost(DD)).answer ? await this.probeHost(DD) : null;
        "ours" === (null === cD || void 0 === cD ? void 0 : cD.answer) ? this.deps.report("game_server_rtt", ED, cD.ms): this.deps.report("game_server_rtt", aD, 0)
      }
      probeHost(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 8e3;
        return this.deps.probe(`https://${DD}/version`, ED)
      }
      stored() {
        return function(DD) {
          if ("object" !== typeof DD || null === DD) return null;
          const {
            route: ED,
            until: aD
          } = DD;
          return "cloudflare" !== ED && "direct" !== ED || "number" !== typeof aD ? null : {
            route: ED,
            until: aD
          }
        }(this.deps.storage.getItem(FD))
      }
      heldRoute() {
        const DD = this.stored();
        return null !== DD && DD.until > this.deps.now() ? DD.route : null
      }
      store(DD) {
        this.deps.storage.setItem(FD, DD)
      }
    }({
      storage: kD.h,
      silenceSwitchOff: () => (0, yD.b)(mD.j, {
        maxAgeMs: 0,
        timeoutMs: 4e3
      }),
      probe: eD,
      report: ID.O,
      sampledPage: uD.e,
      enabled: !(0, TD.isDiscordClient)(),
      now: Date.now,
      random: Math.random,
      delay: DD => new Promise((ED => {
        setTimeout(ED, DD)
      })),
      sleep: nD.e,
      seatLegs: sD.k
    })
  },
  44792: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => mD,
      d: () => ID
    });
    const cD = new TextDecoder;

    function mD(DD) {
      const ED = new kD(DD),
        aD = ED.value();
      if (ED.at !== DD.length) throw new Error(`msgpack: ${DD.length-ED.at} bytes after the value`);
      return aD
    }
    class kD {
      constructor(DD) {
        this.bytes = DD, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(DD.buffer, DD.byteOffset, DD.byteLength)
      }
      value() {
        const DD = this.u8();
        if (DD <= 127) return DD;
        if (DD >= 224) return DD - 256;
        if (DD >= 128 && DD <= 143) return this.map(15 & DD);
        if (DD >= 144 && DD <= 159) return this.array(15 & DD);
        if (DD >= 160 && DD <= 191) return this.str(31 & DD);
        switch (DD) {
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
            throw new Error(`msgpack: unknown byte 0x${DD.toString(16)} at ${this.at-1}`)
        }
      }
      take(DD) {
        const ED = this.at;
        if (ED + DD > this.bytes.length) throw new Error(`msgpack: ${DD} bytes past the end at ${ED}`);
        return this.at = ED + DD, ED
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
      int64(DD) {
        const ED = this.take(8);
        return DD ? this.view.getBigInt64(ED, !1) : this.view.getBigUint64(ED, !1)
      }
      str(DD) {
        const ED = this.take(DD),
          aD = this.bytes;
        if (DD < 16) {
          let mD = "";
          for (let kD = ED; kD < ED + DD; kD++) {
            const TD = aD[kD];
            if (TD >= 128) return cD.decode(aD.subarray(ED, ED + DD));
            mD += String.fromCharCode(TD)
          }
          return mD
        }
        return cD.decode(aD.subarray(ED, ED + DD))
      }
      bin(DD) {
        const ED = this.take(DD);
        return this.bytes.subarray(ED, ED + DD)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(DD) {
        this.enter();
        const ED = [];
        for (let aD = 0; aD < DD; aD++) ED.push(this.value());
        return this.depth--, ED
      }
      map(DD) {
        this.enter();
        const ED = {};
        for (let aD = 0; aD < DD; aD++) {
          const DD = this.value(),
            aD = this.value();
          ED["__proto__" === DD ? "__proto_" : String(DD)] = aD
        }
        return this.depth--, ED
      }
      ext(DD) {
        const ED = this.view.getInt8(this.take(1)),
          aD = this.take(DD);
        if (0 !== ED) {
          if (-1 === ED) {
            if (1 === DD) return new Date(NaN);
            if (4 === DD) return new Date(1e3 * this.view.getUint32(aD, !1));
            if (8 === DD) {
              const DD = this.view.getUint32(aD, !1),
                ED = DD >>> 2,
                cD = 4294967296 * (3 & DD) + this.view.getUint32(aD + 4, !1);
              return new Date(1e3 * cD + ED / 1e6)
            }
            if (12 === DD) {
              const DD = this.view.getUint32(aD, !1),
                ED = 4294967296 * this.view.getInt32(aD + 4, !1) + this.view.getUint32(aD + 8, !1);
              return new Date(1e3 * ED + DD / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${ED} of ${DD} bytes`)
        }
      }
    }
    const TD = new TextEncoder,
      vD = -(2n ** 63n),
      nD = 2n ** 63n - 1n,
      sD = 2n ** 64n - 1n;

    function ID(DD) {
      const ED = new uD;
      return ED.value(DD, 0), ED.bytes()
    }
    class uD {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(DD, ED) {
        if (ED > 512) throw new Error("msgpack: nested too deep");
        switch (typeof DD) {
          case "undefined":
            return this.u8(212), this.u8(0), void this.u8(0);
          case "boolean":
            return void this.u8(DD ? 195 : 194);
          case "number":
            return void this.number(DD);
          case "bigint":
            return void this.bigint(DD);
          case "string":
            return void this.string(DD);
          case "object":
            if (null === DD) this.u8(192);
            else if (DD instanceof Uint8Array) this.head(DD.length, 196, -1, 197, 198), this.room(DD.length), this.buf.set(DD, this.at), this.at += DD.length;
            else if (Array.isArray(DD)) {
              this.head(DD.length, 220, 144, 220, 221);
              for (const aD of DD) this.value(aD, ED + 1)
            } else {
              var aD, cD;
              if (Object.getPrototypeOf(DD) !== Object.prototype && null !== Object.getPrototypeOf(DD)) throw new Error(`msgpack: can't encode a ${null!==(aD=null===(cD=DD.constructor)||void 0===cD?void 0:cD.name)&&void 0!==aD?aD:"object"}`);
              {
                const aD = Object.keys(DD);
                this.head(aD.length, 222, 128, 222, 223);
                for (const cD of aD) this.string(cD), this.value(DD[cD], ED + 1)
              }
            }
            return;
          default:
            throw new Error("msgpack: can't encode a " + typeof DD)
        }
      }
      number(DD) {
        Number.isInteger(DD) && DD >= -2147483648 && DD <= 4294967295 ? DD >= 0 ? DD < 128 ? this.u8(DD) : DD < 256 ? (this.u8(204), this.u8(DD)) : DD < 65536 ? (this.u8(205), this.u16(DD)) : (this.u8(206), this.u32(DD)) : DD >= -32 ? this.u8(DD + 256) : DD >= -128 ? (this.u8(208), this.u8(DD + 256)) : DD >= -32768 ? (this.u8(209), this.u16(DD + 65536)) : (this.u8(210), this.u32(DD >>> 0)) : (this.u8(203), this.room(8), this.view.setFloat64(this.at, DD, !1), this.at += 8)
      }
      bigint(DD) {
        const ED = DD >= vD && DD <= nD;
        if (!ED && (DD < 0n || DD > sD)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(ED ? 211 : 207), this.room(8), ED ? this.view.setBigInt64(this.at, DD, !1) : this.view.setBigUint64(this.at, DD, !1), this.at += 8
      }
      string(DD) {
        const ED = TD.encode(DD);
        this.head(ED.length, 217, 160, 218, 219), this.room(ED.length), this.buf.set(ED, this.at), this.at += ED.length
      }
      head(DD, ED, aD, cD, mD) {
        aD >= 0 && DD < (160 === aD ? 32 : 16) ? this.u8(aD | DD) : ED !== cD && DD < 256 ? (this.u8(ED), this.u8(DD)) : DD < 65536 ? (this.u8(cD), this.u16(DD)) : (this.u8(mD), this.u32(DD))
      }
      room(DD) {
        if (this.at + DD <= this.buf.length) return;
        let ED = 2 * this.buf.length;
        for (; ED < this.at + DD;) ED *= 2;
        const aD = new Uint8Array(ED);
        aD.set(this.buf.subarray(0, this.at)), this.buf = aD, this.view = new DataView(aD.buffer)
      }
      u8(DD) {
        this.room(1), this.buf[this.at++] = DD
      }
      u16(DD) {
        this.room(2), this.view.setUint16(this.at, DD, !1), this.at += 2
      }
      u32(DD) {
        this.room(4), this.view.setUint32(this.at, DD, !1), this.at += 4
      }
    }
  },
  56292: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      gameServerRoute: () => bD.g,
      joinRoom: () => yD,
      leaveHeldSeat: () => eD,
      reconnectBothWays: () => tD,
      resumeRoom: () => CD
    });
    var cD = aD(412),
      mD = aD(1656),
      kD = aD(1546),
      TD = aD(10341),
      vD = aD(44792),
      nD = aD(8576),
      sD = aD(42694),
      ID = aD(45006);
    const uD = Uint8Array.of(13, ...(0, vD.d)(cD.g));
    async function yD(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      try {
        return await SD(DD, ED, aD)
      } catch (mD) {
        var cD;
        const kD = await (null === (cD = ED.optionsAfterRefusal) || void 0 === cD ? void 0 : cD.call(ED, mD));
        if (!kD) throw mD;
        return SD(DD, {
          ...ED,
          joinOptions: kD
        }, {
          ...aD,
          early: void 0
        })
      }
    }
    async function SD(DD, ED, aD) {
      var cD, mD;
      const {
        signal: TD
      } = aD, vD = () => (0, ID.j)(ED.endpoint, ED.roomName, ED.joinOptions, aD), {
        early: nD
      } = aD, sD = nD ? null !== (cD = await nD.take(TD)) && void 0 !== cD ? cD : await nD.reserveInstead(vD, TD) : await vD();
      return (0, kD.C)(TD), null === (mD = DD.seatTaken) || void 0 === mD || mD.call(DD, sD), VD(DD, ED.endpoint, sD, aD, !1)
    }
    async function CD(DD, ED, aD, cD) {
      let mD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const TD = await (0, ID.h)(ED, aD, cD, mD);
      return (0, kD.C)(mD.signal), VD(DD, ED, TD, mD, !0)
    }

    function FD(DD, ED, aD) {
      const cD = (0, ID.l)(DD, ED);
      return aD.createSocket ? aD.createSocket(cD) : new WebSocket(cD)
    }

    function jD(DD, ED, aD) {
      var cD;
      let mD = !1;
      return (null !== (cD = DD.setTimer) && void 0 !== cD ? cD : (DD, ED) => {
        setTimeout(DD, ED)
      })((() => {
        mD || ED()
      }), aD), () => {
        mD = !0
      }
    }
    async function VD(DD, ED, aD, cD, vD) {
      const {
        signal: ID
      } = cD;
      vD || (0, mD.hb)("wasm_socket_asked", performance.now());
      const yD = FD(ED, aD, cD);
      let SD = !1,
        CD = null,
        VD = null;
      const eD = [];
      let bD = !1,
        WD = !1;
      const wD = DD => {
        var ED;
        WD = !0, null === (ED = VD) || void 0 === ED || ED.reject(new sD.d("the room socket closed before the resume", "closed", DD.code))
      };
      vD && yD.addEventListener("close", wD);
      const MD = (DD, ED) => {
          var aD;
          if (DD === (vD ? nD.S.Resumed : nD.S.Activated)) bD = !0, null === (aD = VD) || void 0 === aD || aD.resolve();
          else if (!vD || DD !== nD.S.ResumeRefused && DD !== nD.S.Activated)
            if (DD === nD.S.Error) {
              var cD;
              null === (cD = VD) || void 0 === cD || cD.reject(new sD.d(`the room refused the join (code ${ED})`, "roomError", ED))
            } else {
              var mD;
              null === (mD = VD) || void 0 === mD || mD.reject(new sD.d("the room socket closed before the join", "closed", ED, null, SD))
            }
          else {
            var kD;
            null === (kD = VD) || void 0 === kD || kD.reject(new sD.o("the core refused the resume: it held no game"))
          }
        },
        AD = DD.onConnection(((DD, ED, aD) => {
          null === CD ? eD.push([DD, ED, aD]) : DD === CD && MD(ED, aD)
        })),
        PD = DD.attachSocket(yD);
      if (null === PD) throw AD(), new sD.d("the core could not take the room socket", "attach");
      var ND;
      (CD = PD, vD) && (null === (ND = cD.onAttached) || void 0 === ND || ND.call(cD));
      const GD = vD ? null : new TD.d((() => {
        var ED, aD;
        null === (ED = DD.flushNet) || void 0 === ED || ED.call(DD), null === (aD = VD) || void 0 === aD || aD.reject(new TD.g(SD ? "socket" : "socket_unopened"))
      }));
      yD.addEventListener("open", (() => {
        SD = !0, null === GD || void 0 === GD || GD.socketOpened()
      }), {
        once: !0
      });
      let tD = !1;
      const KD = () => {
        if (tD) return;
        if (tD = !0, AD(), vD && (yD.removeEventListener("close", wD), !bD && !(null !== ID && void 0 !== ID && ID.aborted && (0, kD.g)(ID) instanceof sD.s))) return void(WD || DD.closeSocket(PD));
        bD && DD.leaveRoom(PD) || DD.sendRaw(PD, sD.i) ? jD(cD, (() => {
          DD.closeSocket(PD)
        }), sD.g) : DD.closeSocket(PD)
      };
      try {
        await new Promise(((ED, aD) => {
          const cD = () => {
            var ED;
            vD && (null === (ED = DD.flushNet) || void 0 === ED || ED.call(DD));
            aD((0, kD.g)(ID))
          };
          null === ID || void 0 === ID || ID.addEventListener("abort", cD, {
            once: !0
          }), VD = {
            resolve: () => {
              null === ID || void 0 === ID || ID.removeEventListener("abort", cD), ED()
            },
            reject: DD => {
              null === ID || void 0 === ID || ID.removeEventListener("abort", cD), aD(DD)
            }
          };
          for (const [DD, mD, kD] of eD.splice(0)) DD === CD && MD(mD, kD)
        })), null === GD || void 0 === GD || GD.answered()
      } catch (HD) {
        throw KD(), HD
      } finally {
        null === GD || void 0 === GD || GD.stop()
      }
      vD && yD.removeEventListener("close", wD);
      return {
        conn: PD,
        seat: aD,
        leave: KD,
        detach: () => {
          tD = !0, AD()
        },
        endJoinAd: () => !tD && DD.sendRaw(PD, uD)
      }
    }
    async function eD(DD, ED, aD) {
      let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      try {
        const mD = FD(DD, await (0, ID.h)(DD, ED, aD, cD), cD);
        mD.binaryType = "arraybuffer", await new Promise((DD => {
          const ED = jD(cD, (() => {
            mD.close(), DD()
          }), sD.g);
          mD.addEventListener("open", (() => {
            mD.send(sD.i)
          })), mD.addEventListener("close", (() => {
            ED(), DD()
          }))
        }))
      } catch (mD) {
        console.warn("[bloxd-wasm-client] the held seat of a game left while it reconnected couldn't be released", mD)
      }
    }
    var bD = aD(10334),
      WD = aD(10349),
      wD = aD(1632),
      MD = aD(2571),
      AD = aD(2438),
      PD = aD(806),
      ND = aD(785),
      GD = aD(1762);
    const tD = new class {
      constructor(DD) {
        this.deps = DD
      }
      onDropped(DD) {
        null !== this.bucketFor(DD) && this.deps.markExposed()
      }
      report(DD, ED, aD) {
        null !== this.bucketFor(DD) && this.deps.report("game_server_route", ED, aD)
      }
      async firstToAnswer(DD, ED, aD) {
        var cD, mD;
        if ("both" !== this.bucketFor(DD)) return "off";
        const TD = {
            own: DD,
            cf: (0, bD.o)(DD, (0, WD.e)((0, bD.i)(DD)))
          },
          vD = new kD.d(aD),
          nD = new Set,
          sD = async DD => {
            nD.add(DD);
            const ED = `https://${(0,bD.i)(TD[DD])}/version`;
            if ("own" === DD) {
              const aD = this.deps.sleep(4e3).then((() => null)),
                cD = await Promise.race([this.deps.probe(ED, 2e4), aD]);
              return "ours" === (null === cD || void 0 === cD ? void 0 : cD.answer) ? DD : null
            }
            const aD = this.deps.probe(ED, 4e3);
            return await this.deps.isOnNow() ? "ours" === (await aD).answer ? DD : null : "off"
          }, ID = null !== (cD = null === ED || void 0 === ED ? void 0 : ED.way) && void 0 !== cD ? cD : "own", uD = "headStart" === (null === ED || void 0 === ED ? void 0 : ED.by), yD = sD(ID), SD = (async () => {
            const DD = this.deps.sleep((uD ? 2e3 : 0) + 1e3 * this.deps.random(), vD.signal).then((() => !0));
            return await Promise.race(uD ? [DD, yD.then((() => !1))] : [DD]) ? await sD("own" === ID ? "cf" : "own") : null
          })().catch((() => null)), CD = "preference" === (null === ED || void 0 === ED ? void 0 : ED.by) ? null !== (mD = await yD) && void 0 !== mD ? mD : await SD : await (FD = [yD, SD], new Promise((DD => {
            let ED = FD.length;
            for (const aD of FD) aD.then((aD => {
              ED--, null === aD && 0 !== ED || DD(aD)
            }))
          })));
        var FD;
        if (vD.unfollow(), vD.controller.abort(), null === CD || "off" === CD) return "unanswered";
        const jD = ("own" === ID ? yD : SD).then((DD => nD.has("own") && null === DD));
        return {
          way: CD,
          endpoint: TD[CD],
          ownFailed: jD
        }
      }
      bucketFor(DD) {
        return this.deps.enabled && (0, WD.l)((0, bD.i)(DD)) ? this.deps.bucket() : null
      }
    }({
      enabled: !(0, PD.isDiscordClient)(),
      bucket: () => !0 === (0, GD.f)(wD.Z) ? ND.b.reconnect_both_ways_v1 : null,
      isOnNow: async () => !0 === await (0, GD.r)(wD.Z, {
        maxAgeMs: 3e4,
        timeoutMs: 1e3
      }),
      markExposed: () => {
        (0, ND.g)("reconnect_both_ways_v1")
      },
      probe: bD.m,
      report: MD.O,
      sleep: AD.e,
      random: Math.random
    })
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);