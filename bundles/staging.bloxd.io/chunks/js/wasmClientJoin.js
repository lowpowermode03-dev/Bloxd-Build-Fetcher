export const id = 83;
export const ids = [83];
export const modules = {
  10304: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => km,
      g: () => pm,
      j: () => Im,
      k: () => Nm,
      n: () => lm
    });
    var dm = Um(10313),
      xm = Um(1739),
      Am = Um(25),
      Dm = Um(843),
      Bm = Um(1493),
      Pm = Um(2400),
      Lm = Um(10306),
      Fm = Um(2512),
      hm = Um(1729),
      bm = Um(1712);
    const am = 216e5,
      km = new Set(["seat_lost", "socket_unopened", "socket_timeout_unopened"]),
      Rm = "gameServerRoute";

    function lm(mm, Hm) {
      return mm.replace(/\/\/[^/:?]+/, `//${Hm}`)
    }

    function Im(mm) {
      return new URL(mm).hostname
    }
    async function Nm(mm, Hm) {
      const Um = performance.now(),
        dm = await (0, Bm.t)(mm, {
          cache: "no-store"
        }, Hm, (async mm => {
          const Hm = Math.round(performance.now() - Um);
          return {
            answer: await sm(mm),
            ms: Hm
          }
        }));
      return null !== dm && void 0 !== dm ? dm : {
        answer: "none",
        ms: 0
      }
    }
    async function sm(mm) {
      if (!mm.ok) {
        const Hm = await mm.text().catch((() => ""));
        return 403 === mm.status && Hm === dm.e ? "ipv6Refused" : "other"
      }
      const Hm = await mm.json().catch((() => null));
      return "object" === typeof Hm && null !== Hm && Number.isFinite(Hm.version) ? "ours" : "other"
    }
    const pm = new class {
      constructor(mm) {
        this.deps = mm, this.autoRetriesLeft = 1, this.aliasFailedAt = null, this.directRttTimed = !1
      }
      hostFor(mm) {
        return (0, dm.r)(mm) && this.holdsAlias() ? (0, dm.i)(mm) : mm
      }
      async afterJoinFailed(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        if (!this.deps.enabled) return null;
        const xm = Im(mm);
        return (0, dm.n)(xm) ? await this.afterAliasJoinFailed(xm, Hm, Um) : void 0 !== Hm.gameServerUnreachable && this.checksJoinsTo(xm) && this.settle(await this.check(xm)) ? "reroute" : null
      }
      afterAttemptFailed(mm, Hm) {
        let {
          joinFailure: Um
        } = Hm;
        this.deps.enabled && void 0 !== Um && "refused" !== Um.at && (0, dm.r)(Im(mm)) && this.deps.report("game_server_route", `direct_join_failed:${Um.at}`, Um.code)
      }
      async afterEarlySilence(mm, Hm) {
        const Um = Im(mm),
          xm = this.stored();
        if ((0, dm.n)(Um) && "cloudflare" === (null === xm || void 0 === xm ? void 0 : xm.route) && xm.until - this.deps.now() <= am && this.deps.storage.removeItem(Rm), !this.deps.enabled || !(0, dm.r)(Um)) return null;
        const Am = (0, dm.i)(Um),
          Dm = this.probeHost(Am, 4e3);
        if (await this.deps.silenceSwitchOff()) return null;
        const {
          answer: Bm
        } = await Dm;
        return "ours" !== Bm ? "none" === Bm ? "unanswered" : null : (this.deps.report("game_server_route", "early_silence", Hm), lm(mm, Am))
      }
      afterCarried(mm) {
        this.deps.report("game_server_route", "early_silence_carried", mm), "cloudflare" !== this.heldRoute() && this.store({
          route: "cloudflare",
          until: this.deps.now() + am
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
        const Hm = 1e3 + 2e3 * this.deps.random();
        return await this.deps.sleep(Hm, mm).then((() => !0), (() => !1))
      }
      afterAutoRetryJoined(mm) {
        this.deps.enabled && this.deps.report("game_server_route", "cf_retry_joined", mm)
      }
      afterAutoRetryFailed(mm) {
        if (!this.deps.enabled) return;
        if (null === mm) return void this.deps.report("game_server_route", "cf_retry_failed:matchmake", 0);
        const {
          joinFailure: Hm
        } = mm;
        void 0 === Hm ? this.deps.report("game_server_route", "cf_retry_failed:other", 0) : "refused" === Hm.at ? this.deps.report("game_server_route", "cf_retry_failed:refused", Hm.code) : this.deps.report("game_server_route", `cf_retry_failed:${Hm.at}`, Hm.code)
      }
      afterMatchmade(mm) {
        if (!this.deps.enabled || null === this.aliasFailedAt) return;
        const Hm = (0, dm.n)(Im(mm));
        this.deps.report("game_server_route", Hm ? "manual_retry_cf" : "manual_retry_direct", this.deps.now() - this.aliasFailedAt), this.aliasFailedAt = null
      }
      async checkStalledJoin(mm, Hm, Um) {
        const dm = Im(mm);
        if (!this.deps.enabled || !this.checksJoinsTo(dm) || !await this.deps.seatLegs.whenSlow(Hm)) return null;
        const xm = this.deps.seatLegs.answered,
          Am = await this.check(dm);
        return Um() ? this.settle(Am) ? "blocked" : "reported" : "blocked" !== Am.outcome || Hm.aborted || this.deps.seatLegs.answered !== xm ? null : (this.settle(Am), "blocked")
      }
      afterAliasJoinLeft(mm) {
        this.deps.enabled && this.deps.report("game_server_route", "cf_join_left", mm)
      }
      afterJoined(mm) {
        if (!this.deps.enabled) return;
        this.aliasFailedAt = null;
        const Hm = Im(mm),
          Um = (0, dm.n)(Hm);
        if (!Um && !(0, dm.r)(Hm)) return;
        Um && this.deps.report("game_server_route", "cf_join", 0);
        const xm = Um || this.deps.random() < .01,
          Am = this.deps.sampledPage && !this.directRttTimed;
        if (!xm && !Am) return;
        this.directRttTimed = !0;
        const Dm = Um ? (0, dm.m)(Hm) : Hm;
        this.deps.delay(2e4).then((async () => {
          await this.reportRtt(Dm, "direct", "direct_failed"), xm && await this.reportRtt((0, dm.i)(Dm), "cf", "cf_failed")
        }))
      }
      async afterAliasJoinFailed(mm, Hm, Um) {
        var dm;
        let {
          gameServerUnreachable: xm,
          joinFailure: Am
        } = Hm;
        return void 0 === Am ? null : "refused" === Am.at ? (this.deps.report("game_server_route", "cf_join_refused", Am.code), null) : (this.deps.report("game_server_route", `cf_join_failed:${Am.at}`, Am.code), null !== Um && this.deps.report("game_server_route", "cf_failed_since_route", Um), this.aliasFailedAt = this.deps.now(), void 0 === xm ? null : "cloudflare" === (null === (dm = this.stored()) || void 0 === dm ? void 0 : dm.route) && "ours" === (await this.probeHost(mm)).answer ? "cloudflare" === this.heldRoute() && km.has(Am.at) ? "retry" : null : (this.deps.report("game_server_route", "cf_unreachable", 0), this.store({
          route: "direct",
          until: this.deps.now() + 36e5
        }), null))
      }
      checksJoinsTo(mm) {
        return (0, dm.r)(mm) && "direct" !== this.heldRoute()
      }
      settle(mm) {
        let {
          outcome: Hm,
          cfMs: Um
        } = mm;
        return this.deps.report("game_server_route", Hm, Um), "blocked" === Hm && (this.store({
          route: "cloudflare",
          until: this.deps.now() + 1728e5
        }), !0)
      }
      async check(mm) {
        const Hm = this.probeHost((0, dm.i)(mm));
        if ("none" !== (await this.probeHost(mm)).answer) return {
          outcome: "direct_reachable",
          cfMs: 0
        };
        const {
          answer: Um,
          ms: xm
        } = await Hm;
        return "ours" !== Um && "ipv6Refused" !== Um ? {
          outcome: "cf_unreachable",
          cfMs: 0
        } : "none" !== (await this.probeHost(mm)).answer ? {
          outcome: "direct_reachable",
          cfMs: xm
        } : {
          outcome: "ipv6Refused" === Um ? "blocked_ipv6" : "blocked",
          cfMs: xm
        }
      }
      async reportRtt(mm, Hm, Um) {
        const dm = "ours" === (await this.probeHost(mm)).answer ? await this.probeHost(mm) : null;
        "ours" === (null === dm || void 0 === dm ? void 0 : dm.answer) ? this.deps.report("game_server_rtt", Hm, dm.ms): this.deps.report("game_server_rtt", Um, 0)
      }
      probeHost(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 8e3;
        return this.deps.probe(`https://${mm}/version`, Hm)
      }
      stored() {
        return function(mm) {
          if ("object" !== typeof mm || null === mm) return null;
          const {
            route: Hm,
            until: Um
          } = mm;
          return "cloudflare" !== Hm && "direct" !== Hm || "number" !== typeof Um ? null : {
            route: Hm,
            until: Um
          }
        }(this.deps.storage.getItem(Rm))
      }
      heldRoute() {
        const mm = this.stored();
        return null !== mm && mm.until > this.deps.now() ? mm.route : null
      }
      store(mm) {
        this.deps.storage.setItem(Rm, mm)
      }
    }({
      storage: Am.f,
      silenceSwitchOff: () => (0, bm.e)(xm.i, {
        maxAgeMs: 0,
        timeoutMs: 4e3
      }),
      probe: Nm,
      report: Fm.V,
      sampledPage: hm.e,
      enabled: !(0, Dm.isDiscordClient)(),
      now: Date.now,
      random: Math.random,
      delay: mm => new Promise((Hm => {
        setTimeout(Hm, mm)
      })),
      sleep: Pm.c,
      seatLegs: Lm.f
    })
  },
  44766: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => xm,
      e: () => Fm
    });
    const dm = new TextDecoder;

    function xm(mm) {
      const Hm = new Am(mm),
        Um = Hm.value();
      if (Hm.at !== mm.length) throw new Error(`msgpack: ${mm.length-Hm.at} bytes after the value`);
      return Um
    }
    class Am {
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
        const Hm = this.at;
        if (Hm + mm > this.bytes.length) throw new Error(`msgpack: ${mm} bytes past the end at ${Hm}`);
        return this.at = Hm + mm, Hm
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
        const Hm = this.take(8);
        return mm ? this.view.getBigInt64(Hm, !1) : this.view.getBigUint64(Hm, !1)
      }
      str(mm) {
        const Hm = this.take(mm),
          Um = this.bytes;
        if (mm < 16) {
          let xm = "";
          for (let Am = Hm; Am < Hm + mm; Am++) {
            const Dm = Um[Am];
            if (Dm >= 128) return dm.decode(Um.subarray(Hm, Hm + mm));
            xm += String.fromCharCode(Dm)
          }
          return xm
        }
        return dm.decode(Um.subarray(Hm, Hm + mm))
      }
      bin(mm) {
        const Hm = this.take(mm);
        return this.bytes.subarray(Hm, Hm + mm)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(mm) {
        this.enter();
        const Hm = [];
        for (let Um = 0; Um < mm; Um++) Hm.push(this.value());
        return this.depth--, Hm
      }
      map(mm) {
        this.enter();
        const Hm = {};
        for (let Um = 0; Um < mm; Um++) {
          const mm = this.value(),
            Um = this.value();
          Hm["__proto__" === mm ? "__proto_" : String(mm)] = Um
        }
        return this.depth--, Hm
      }
      ext(mm) {
        const Hm = this.view.getInt8(this.take(1)),
          Um = this.take(mm);
        if (0 !== Hm) {
          if (-1 === Hm) {
            if (1 === mm) return new Date(NaN);
            if (4 === mm) return new Date(1e3 * this.view.getUint32(Um, !1));
            if (8 === mm) {
              const mm = this.view.getUint32(Um, !1),
                Hm = mm >>> 2,
                dm = 4294967296 * (3 & mm) + this.view.getUint32(Um + 4, !1);
              return new Date(1e3 * dm + Hm / 1e6)
            }
            if (12 === mm) {
              const mm = this.view.getUint32(Um, !1),
                Hm = 4294967296 * this.view.getInt32(Um + 4, !1) + this.view.getUint32(Um + 8, !1);
              return new Date(1e3 * Hm + mm / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${Hm} of ${mm} bytes`)
        }
      }
    }
    const Dm = new TextEncoder,
      Bm = -(2n ** 63n),
      Pm = 2n ** 63n - 1n,
      Lm = 2n ** 64n - 1n;

    function Fm(mm) {
      const Hm = new hm;
      return Hm.value(mm, 0), Hm.bytes()
    }
    class hm {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(mm, Hm) {
        if (Hm > 512) throw new Error("msgpack: nested too deep");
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
              for (const Um of mm) this.value(Um, Hm + 1)
            } else {
              var Um, dm;
              if (Object.getPrototypeOf(mm) !== Object.prototype && null !== Object.getPrototypeOf(mm)) throw new Error(`msgpack: can't encode a ${null!==(Um=null===(dm=mm.constructor)||void 0===dm?void 0:dm.name)&&void 0!==Um?Um:"object"}`);
              {
                const Um = Object.keys(mm);
                this.head(Um.length, 222, 128, 222, 223);
                for (const dm of Um) this.string(dm), this.value(mm[dm], Hm + 1)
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
        const Hm = mm >= Bm && mm <= Pm;
        if (!Hm && (mm < 0n || mm > Lm)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(Hm ? 211 : 207), this.room(8), Hm ? this.view.setBigInt64(this.at, mm, !1) : this.view.setBigUint64(this.at, mm, !1), this.at += 8
      }
      string(mm) {
        const Hm = Dm.encode(mm);
        this.head(Hm.length, 217, 160, 218, 219), this.room(Hm.length), this.buf.set(Hm, this.at), this.at += Hm.length
      }
      head(mm, Hm, Um, dm, xm) {
        Um >= 0 && mm < (160 === Um ? 32 : 16) ? this.u8(Um | mm) : Hm !== dm && mm < 256 ? (this.u8(Hm), this.u8(mm)) : mm < 65536 ? (this.u8(dm), this.u16(mm)) : (this.u8(xm), this.u32(mm))
      }
      room(mm) {
        if (this.at + mm <= this.buf.length) return;
        let Hm = 2 * this.buf.length;
        for (; Hm < this.at + mm;) Hm *= 2;
        const Um = new Uint8Array(Hm);
        Um.set(this.buf.subarray(0, this.at)), this.buf = Um, this.view = new DataView(Um.buffer)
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
  56146: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      gameServerRoute: () => sm.g,
      joinRoom: () => bm,
      leaveHeldSeat: () => Nm,
      reconnectBothWays: () => tm,
      resumeRoom: () => km
    });
    var dm = Um(454),
      xm = Um(1603),
      Am = Um(1493),
      Dm = Um(10306),
      Bm = Um(44766),
      Pm = Um(8570),
      Lm = Um(42729),
      Fm = Um(44964);
    const hm = Uint8Array.of(13, ...(0, Bm.e)(dm.e));
    async function bm(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      try {
        return await am(mm, Hm, Um)
      } catch (xm) {
        var dm;
        const Am = await (null === (dm = Hm.optionsAfterRefusal) || void 0 === dm ? void 0 : dm.call(Hm, xm));
        if (!Am) throw xm;
        return am(mm, {
          ...Hm,
          joinOptions: Am
        }, {
          ...Um,
          early: void 0
        })
      }
    }
    async function am(mm, Hm, Um) {
      var dm, xm;
      const {
        signal: Dm
      } = Um, Bm = () => (0, Fm.n)(Hm.endpoint, Hm.roomName, Hm.joinOptions, Um), {
        early: Pm
      } = Um, Lm = Pm ? null !== (dm = await Pm.take(Dm)) && void 0 !== dm ? dm : await Pm.reserveInstead(Bm, Dm) : await Bm();
      return (0, Am.A)(Dm), null === (xm = mm.seatTaken) || void 0 === xm || xm.call(mm, Lm), Im(mm, Hm.endpoint, Lm, Um, !1)
    }
    async function km(mm, Hm, Um, dm) {
      let xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const Dm = await (0, Fm.j)(Hm, Um, dm, xm);
      return (0, Am.A)(xm.signal), Im(mm, Hm, Dm, xm, !0)
    }

    function Rm(mm, Hm, Um) {
      const dm = (0, Fm.q)(mm, Hm);
      return Um.createSocket ? Um.createSocket(dm) : new WebSocket(dm)
    }

    function lm(mm, Hm, Um) {
      var dm;
      let xm = !1;
      return (null !== (dm = mm.setTimer) && void 0 !== dm ? dm : (mm, Hm) => {
        setTimeout(mm, Hm)
      })((() => {
        xm || Hm()
      }), Um), () => {
        xm = !0
      }
    }
    async function Im(mm, Hm, Um, dm, Bm) {
      const {
        signal: Fm
      } = dm;
      Bm || (0, xm.eb)("wasm_socket_asked", performance.now());
      const bm = Rm(Hm, Um, dm);
      let am = !1,
        km = null,
        Im = null;
      const Nm = [];
      let sm = !1,
        pm = !1;
      const Mm = mm => {
        var Hm;
        pm = !0, null === (Hm = Im) || void 0 === Hm || Hm.reject(new Lm.c("the room socket closed before the resume", "closed", mm.code))
      };
      Bm && bm.addEventListener("close", Mm);
      const Km = (mm, Hm) => {
          var Um;
          if (mm === (Bm ? Pm.I.Resumed : Pm.I.Activated)) sm = !0, null === (Um = Im) || void 0 === Um || Um.resolve();
          else if (!Bm || mm !== Pm.I.ResumeRefused && mm !== Pm.I.Activated)
            if (mm === Pm.I.Error) {
              var dm;
              null === (dm = Im) || void 0 === dm || dm.reject(new Lm.c(`the room refused the join (code ${Hm})`, "roomError", Hm))
            } else {
              var xm;
              null === (xm = Im) || void 0 === xm || xm.reject(new Lm.c("the room socket closed before the join", "closed", Hm, null, am))
            }
          else {
            var Am;
            null === (Am = Im) || void 0 === Am || Am.reject(new Lm.p("the core refused the resume: it held no game"))
          }
        },
        Qm = mm.onConnection(((mm, Hm, Um) => {
          null === km ? Nm.push([mm, Hm, Um]) : mm === km && Km(Hm, Um)
        })),
        qm = mm.attachSocket(bm);
      if (null === qm) throw Qm(), new Lm.c("the core could not take the room socket", "attach");
      var cm;
      (km = qm, Bm) && (null === (cm = dm.onAttached) || void 0 === cm || cm.call(dm));
      const Xm = Bm ? null : new Dm.c((() => {
        var Hm, Um;
        null === (Hm = mm.flushNet) || void 0 === Hm || Hm.call(mm), null === (Um = Im) || void 0 === Um || Um.reject(new Dm.d(am ? "socket" : "socket_unopened"))
      }));
      bm.addEventListener("open", (() => {
        am = !0, null === Xm || void 0 === Xm || Xm.socketOpened()
      }), {
        once: !0
      });
      let tm = !1;
      const jm = () => {
        if (tm) return;
        if (tm = !0, Qm(), Bm && (bm.removeEventListener("close", Mm), !sm && !(null !== Fm && void 0 !== Fm && Fm.aborted && (0, Am.i)(Fm) instanceof Lm.t))) return void(pm || mm.closeSocket(qm));
        sm && mm.leaveRoom(qm) || mm.sendRaw(qm, Lm.j) ? lm(dm, (() => {
          mm.closeSocket(qm)
        }), Lm.f) : mm.closeSocket(qm)
      };
      try {
        await new Promise(((Hm, Um) => {
          const dm = () => {
            var Hm;
            Bm && (null === (Hm = mm.flushNet) || void 0 === Hm || Hm.call(mm));
            Um((0, Am.i)(Fm))
          };
          null === Fm || void 0 === Fm || Fm.addEventListener("abort", dm, {
            once: !0
          }), Im = {
            resolve: () => {
              null === Fm || void 0 === Fm || Fm.removeEventListener("abort", dm), Hm()
            },
            reject: mm => {
              null === Fm || void 0 === Fm || Fm.removeEventListener("abort", dm), Um(mm)
            }
          };
          for (const [mm, xm, Am] of Nm.splice(0)) mm === km && Km(xm, Am)
        })), null === Xm || void 0 === Xm || Xm.answered()
      } catch (Zm) {
        throw jm(), Zm
      } finally {
        null === Xm || void 0 === Xm || Xm.stop()
      }
      Bm && bm.removeEventListener("close", Mm);
      return {
        conn: qm,
        seat: Um,
        leave: jm,
        detach: () => {
          tm = !0, Qm()
        },
        endJoinAd: () => !tm && mm.sendRaw(qm, hm)
      }
    }
    async function Nm(mm, Hm, Um) {
      let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      try {
        const xm = Rm(mm, await (0, Fm.j)(mm, Hm, Um, dm), dm);
        xm.binaryType = "arraybuffer", await new Promise((mm => {
          const Hm = lm(dm, (() => {
            xm.close(), mm()
          }), Lm.f);
          xm.addEventListener("open", (() => {
            xm.send(Lm.j)
          })), xm.addEventListener("close", (() => {
            Hm(), mm()
          }))
        }))
      } catch (xm) {
        console.warn("[bloxd-wasm-client] the held seat of a game left while it reconnected couldn't be released", xm)
      }
    }
    var sm = Um(10304),
      pm = Um(10313),
      Mm = Um(1739),
      Km = Um(2512),
      Qm = Um(2400),
      qm = Um(843),
      cm = Um(825),
      Xm = Um(1712);
    const tm = new class {
      constructor(mm) {
        this.deps = mm
      }
      onDropped(mm) {
        null !== this.bucketFor(mm) && this.deps.markExposed()
      }
      report(mm, Hm, Um) {
        null !== this.bucketFor(mm) && this.deps.report("game_server_route", Hm, Um)
      }
      async firstToAnswer(mm, Hm, Um) {
        var dm, xm;
        if ("both" !== this.bucketFor(mm)) return "off";
        const Dm = {
            own: mm,
            cf: (0, sm.n)(mm, (0, pm.i)((0, sm.j)(mm)))
          },
          Bm = new Am.e(Um),
          Pm = new Set,
          Lm = async mm => {
            Pm.add(mm);
            const Hm = `https://${(0,sm.j)(Dm[mm])}/version`;
            if ("own" === mm) {
              const Um = this.deps.sleep(4e3).then((() => null)),
                dm = await Promise.race([this.deps.probe(Hm, 2e4), Um]);
              return "ours" === (null === dm || void 0 === dm ? void 0 : dm.answer) ? mm : null
            }
            const Um = this.deps.probe(Hm, 4e3);
            return await this.deps.isOnNow() ? "ours" === (await Um).answer ? mm : null : "off"
          }, Fm = null !== (dm = null === Hm || void 0 === Hm ? void 0 : Hm.way) && void 0 !== dm ? dm : "own", hm = "headStart" === (null === Hm || void 0 === Hm ? void 0 : Hm.by), bm = Lm(Fm), am = (async () => {
            const mm = this.deps.sleep((hm ? 2e3 : 0) + 1e3 * this.deps.random(), Bm.signal).then((() => !0));
            return await Promise.race(hm ? [mm, bm.then((() => !1))] : [mm]) ? await Lm("own" === Fm ? "cf" : "own") : null
          })().catch((() => null)), km = "preference" === (null === Hm || void 0 === Hm ? void 0 : Hm.by) ? null !== (xm = await bm) && void 0 !== xm ? xm : await am : await (Rm = [bm, am], new Promise((mm => {
            let Hm = Rm.length;
            for (const Um of Rm) Um.then((Um => {
              Hm--, null === Um && 0 !== Hm || mm(Um)
            }))
          })));
        var Rm;
        if (Bm.unfollow(), Bm.controller.abort(), null === km || "off" === km) return "unanswered";
        const lm = ("own" === Fm ? bm : am).then((mm => Pm.has("own") && null === mm));
        return {
          way: km,
          endpoint: Dm[km],
          ownFailed: lm
        }
      }
      bucketFor(mm) {
        return this.deps.enabled && (0, pm.r)((0, sm.j)(mm)) ? this.deps.bucket() : null
      }
    }({
      enabled: !(0, qm.isDiscordClient)(),
      bucket: () => !0 === (0, Xm.i)(Mm.Y) ? cm.d.reconnect_both_ways_v1 : null,
      isOnNow: async () => !0 === await (0, Xm.w)(Mm.Y, {
        maxAgeMs: 3e4,
        timeoutMs: 1e3
      }),
      markExposed: () => {
        (0, cm.m)("reconnect_both_ways_v1")
      },
      probe: sm.k,
      report: Km.V,
      sleep: Qm.c,
      random: Math.random
    })
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);