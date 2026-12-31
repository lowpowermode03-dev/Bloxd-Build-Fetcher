export const id = 83;
export const ids = [83];
export const modules = {
  44951: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => cU,
      g: () => DU
    });
    const EU = new TextDecoder;

    function cU(UU) {
      const pU = new XU(UU),
        aU = pU.value();
      if (pU.at !== UU.length) throw new Error(`msgpack: ${UU.length-pU.at} bytes after the value`);
      return aU
    }
    class XU {
      constructor(UU) {
        this.bytes = UU, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(UU.buffer, UU.byteOffset, UU.byteLength)
      }
      value() {
        const UU = this.u8();
        if (UU <= 127) return UU;
        if (UU >= 224) return UU - 256;
        if (UU >= 128 && UU <= 143) return this.map(15 & UU);
        if (UU >= 144 && UU <= 159) return this.array(15 & UU);
        if (UU >= 160 && UU <= 191) return this.str(31 & UU);
        switch (UU) {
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
            throw new Error(`msgpack: unknown byte 0x${UU.toString(16)} at ${this.at-1}`)
        }
      }
      take(UU) {
        const pU = this.at;
        if (pU + UU > this.bytes.length) throw new Error(`msgpack: ${UU} bytes past the end at ${pU}`);
        return this.at = pU + UU, pU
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
      int64(UU) {
        const pU = this.take(8);
        return UU ? this.view.getBigInt64(pU, !1) : this.view.getBigUint64(pU, !1)
      }
      str(UU) {
        const pU = this.take(UU),
          aU = this.bytes;
        if (UU < 16) {
          let cU = "";
          for (let XU = pU; XU < pU + UU; XU++) {
            const dU = aU[XU];
            if (dU >= 128) return EU.decode(aU.subarray(pU, pU + UU));
            cU += String.fromCharCode(dU)
          }
          return cU
        }
        return EU.decode(aU.subarray(pU, pU + UU))
      }
      bin(UU) {
        const pU = this.take(UU);
        return this.bytes.subarray(pU, pU + UU)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(UU) {
        this.enter();
        const pU = [];
        for (let aU = 0; aU < UU; aU++) pU.push(this.value());
        return this.depth--, pU
      }
      map(UU) {
        this.enter();
        const pU = {};
        for (let aU = 0; aU < UU; aU++) {
          const UU = this.value(),
            aU = this.value();
          pU["__proto__" === UU ? "__proto_" : String(UU)] = aU
        }
        return this.depth--, pU
      }
      ext(UU) {
        const pU = this.view.getInt8(this.take(1)),
          aU = this.take(UU);
        if (0 !== pU) {
          if (-1 === pU) {
            if (1 === UU) return new Date(NaN);
            if (4 === UU) return new Date(1e3 * this.view.getUint32(aU, !1));
            if (8 === UU) {
              const UU = this.view.getUint32(aU, !1),
                pU = UU >>> 2,
                EU = 4294967296 * (3 & UU) + this.view.getUint32(aU + 4, !1);
              return new Date(1e3 * EU + pU / 1e6)
            }
            if (12 === UU) {
              const UU = this.view.getUint32(aU, !1),
                pU = 4294967296 * this.view.getInt32(aU + 4, !1) + this.view.getUint32(aU + 8, !1);
              return new Date(1e3 * pU + UU / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${pU} of ${UU} bytes`)
        }
      }
    }
    const dU = new TextEncoder,
      HU = -(2n ** 63n),
      sU = 2n ** 63n - 1n,
      hU = 2n ** 64n - 1n;

    function DU(UU) {
      const pU = new vU;
      return pU.value(UU, 0), pU.bytes()
    }
    class vU {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(UU, pU) {
        if (pU > 512) throw new Error("msgpack: nested too deep");
        switch (typeof UU) {
          case "undefined":
            return this.u8(212), this.u8(0), void this.u8(0);
          case "boolean":
            return void this.u8(UU ? 195 : 194);
          case "number":
            return void this.number(UU);
          case "bigint":
            return void this.bigint(UU);
          case "string":
            return void this.string(UU);
          case "object":
            if (null === UU) this.u8(192);
            else if (UU instanceof Uint8Array) this.head(UU.length, 196, -1, 197, 198), this.room(UU.length), this.buf.set(UU, this.at), this.at += UU.length;
            else if (Array.isArray(UU)) {
              this.head(UU.length, 220, 144, 220, 221);
              for (const aU of UU) this.value(aU, pU + 1)
            } else {
              var aU, EU;
              if (Object.getPrototypeOf(UU) !== Object.prototype && null !== Object.getPrototypeOf(UU)) throw new Error(`msgpack: can't encode a ${null!==(aU=null===(EU=UU.constructor)||void 0===EU?void 0:EU.name)&&void 0!==aU?aU:"object"}`);
              {
                const aU = Object.keys(UU);
                this.head(aU.length, 222, 128, 222, 223);
                for (const EU of aU) this.string(EU), this.value(UU[EU], pU + 1)
              }
            }
            return;
          default:
            throw new Error("msgpack: can't encode a " + typeof UU)
        }
      }
      number(UU) {
        Number.isInteger(UU) && UU >= -2147483648 && UU <= 4294967295 ? UU >= 0 ? UU < 128 ? this.u8(UU) : UU < 256 ? (this.u8(204), this.u8(UU)) : UU < 65536 ? (this.u8(205), this.u16(UU)) : (this.u8(206), this.u32(UU)) : UU >= -32 ? this.u8(UU + 256) : UU >= -128 ? (this.u8(208), this.u8(UU + 256)) : UU >= -32768 ? (this.u8(209), this.u16(UU + 65536)) : (this.u8(210), this.u32(UU >>> 0)) : (this.u8(203), this.room(8), this.view.setFloat64(this.at, UU, !1), this.at += 8)
      }
      bigint(UU) {
        const pU = UU >= HU && UU <= sU;
        if (!pU && (UU < 0n || UU > hU)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(pU ? 211 : 207), this.room(8), pU ? this.view.setBigInt64(this.at, UU, !1) : this.view.setBigUint64(this.at, UU, !1), this.at += 8
      }
      string(UU) {
        const pU = dU.encode(UU);
        this.head(pU.length, 217, 160, 218, 219), this.room(pU.length), this.buf.set(pU, this.at), this.at += pU.length
      }
      head(UU, pU, aU, EU, cU) {
        aU >= 0 && UU < (160 === aU ? 32 : 16) ? this.u8(aU | UU) : pU !== EU && UU < 256 ? (this.u8(pU), this.u8(UU)) : UU < 65536 ? (this.u8(EU), this.u16(UU)) : (this.u8(cU), this.u32(UU))
      }
      room(UU) {
        if (this.at + UU <= this.buf.length) return;
        let pU = 2 * this.buf.length;
        for (; pU < this.at + UU;) pU *= 2;
        const aU = new Uint8Array(pU);
        aU.set(this.buf.subarray(0, this.at)), this.buf = aU, this.view = new DataView(aU.buffer)
      }
      u8(UU) {
        this.room(1), this.buf[this.at++] = UU
      }
      u16(UU) {
        this.room(2), this.view.setUint16(this.at, UU, !1), this.at += 2
      }
      u32(UU) {
        this.room(4), this.view.setUint32(this.at, UU, !1), this.at += 4
      }
    }
  },
  56583: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      gameServerRoute: () => rU.f,
      joinRoom: () => AU,
      leaveHeldSeat: () => CU,
      reconnectBothWays: () => ZU,
      resumeRoom: () => MU
    });
    var EU = aU(434),
      cU = aU(1715),
      XU = aU(1572),
      dU = aU(10426),
      HU = aU(44951),
      sU = aU(8668),
      hU = aU(10439),
      DU = aU(45160);
    const vU = Uint8Array.of(13, ...(0, HU.g)(EU.g));
    async function AU(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      try {
        return await nU(UU, pU, aU)
      } catch (cU) {
        var EU;
        const XU = await (null === (EU = pU.optionsAfterRefusal) || void 0 === EU ? void 0 : EU.call(pU, cU));
        if (!XU) throw cU;
        return nU(UU, {
          ...pU,
          joinOptions: XU
        }, {
          ...aU,
          early: void 0
        })
      }
    }
    async function nU(UU, pU, aU) {
      var EU, cU;
      const {
        signal: dU
      } = aU, HU = () => (0, DU.l)(pU.endpoint, pU.roomName, pU.joinOptions, aU), {
        early: sU
      } = aU, hU = sU ? null !== (EU = await sU.take(dU)) && void 0 !== EU ? EU : await sU.reserveInstead(HU, dU) : await HU();
      return (0, XU.w)(dU), null === (cU = UU.seatTaken) || void 0 === cU || cU.call(UU, hU), bU(UU, pU.endpoint, hU, aU, !1)
    }
    async function MU(UU, pU, aU, EU) {
      let cU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const dU = await (0, DU.j)(pU, aU, EU, cU);
      return (0, XU.w)(cU.signal), bU(UU, pU, dU, cU, !0)
    }

    function KU(UU, pU, aU) {
      const EU = (0, DU.o)(UU, pU);
      return aU.createSocket ? aU.createSocket(EU) : new WebSocket(EU)
    }

    function VU(UU, pU, aU) {
      var EU;
      let cU = !1;
      return (null !== (EU = UU.setTimer) && void 0 !== EU ? EU : (UU, pU) => {
        setTimeout(UU, pU)
      })((() => {
        cU || pU()
      }), aU), () => {
        cU = !0
      }
    }
    async function bU(UU, pU, aU, EU, HU) {
      const {
        signal: DU
      } = EU;
      HU || (0, cU.kb)("wasm_socket_asked", performance.now());
      const AU = KU(pU, aU, EU);
      let nU = !1,
        MU = null,
        bU = null;
      const CU = [];
      let rU = !1,
        TU = !1;
      const fU = UU => {
        var pU;
        TU = !0, null === (pU = bU) || void 0 === pU || pU.reject(new hU.d("the room socket closed before the resume", "closed", UU.code))
      };
      HU && AU.addEventListener("close", fU);
      const WU = (UU, pU) => {
          var aU;
          if (UU === (HU ? sU.X.Resumed : sU.X.Activated)) rU = !0, null === (aU = bU) || void 0 === aU || aU.resolve();
          else if (!HU || UU !== sU.X.ResumeRefused && UU !== sU.X.Activated)
            if (UU === sU.X.Error) {
              var EU;
              null === (EU = bU) || void 0 === EU || EU.reject(new hU.d(`the room refused the join (code ${pU})`, "roomError", pU))
            } else {
              var cU;
              null === (cU = bU) || void 0 === cU || cU.reject(new hU.d("the room socket closed before the join", "closed", pU, null, nU))
            }
          else {
            var XU;
            null === (XU = bU) || void 0 === XU || XU.reject(new hU.t("the core refused the resume: it held no game"))
          }
        },
        qU = UU.onConnection(((UU, pU, aU) => {
          null === MU ? CU.push([UU, pU, aU]) : UU === MU && WU(pU, aU)
        })),
        lU = UU.attachSocket(AU);
      if (null === lU) throw qU(), new hU.d("the core could not take the room socket", "attach");
      var RU;
      (MU = lU, HU) && (null === (RU = EU.onAttached) || void 0 === RU || RU.call(EU));
      const FU = HU ? null : new dU.A((() => {
        var UU;
        null === (UU = bU) || void 0 === UU || UU.reject(new dU.D(nU ? "socket" : "socket_unopened"))
      }), "socket", (() => {
        var pU;
        null === (pU = UU.flushNet) || void 0 === pU || pU.call(UU)
      }));
      AU.addEventListener("open", (() => {
        nU = !0, null === FU || void 0 === FU || FU.socketOpened()
      }), {
        once: !0
      });
      let PU = !1;
      const IU = () => {
        if (PU) return;
        if (PU = !0, qU(), HU && (AU.removeEventListener("close", fU), !rU && !(null !== DU && void 0 !== DU && DU.aborted && (0, XU.f)(DU) instanceof hU.v))) return void(TU || UU.closeSocket(lU));
        rU && UU.leaveRoom(lU) || UU.sendRaw(lU, hU.m) ? VU(EU, (() => {
          UU.closeSocket(lU)
        }), hU.g) : UU.closeSocket(lU)
      };
      try {
        await new Promise(((pU, aU) => {
          const EU = () => {
            var pU;
            HU && (null === (pU = UU.flushNet) || void 0 === pU || pU.call(UU));
            aU((0, XU.f)(DU))
          };
          null === DU || void 0 === DU || DU.addEventListener("abort", EU, {
            once: !0
          }), bU = {
            resolve: () => {
              null === DU || void 0 === DU || DU.removeEventListener("abort", EU), pU()
            },
            reject: UU => {
              null === DU || void 0 === DU || DU.removeEventListener("abort", EU), aU(UU)
            }
          };
          for (const [UU, cU, XU] of CU.splice(0)) UU === MU && WU(cU, XU)
        })), null === FU || void 0 === FU || FU.answered()
      } catch (ZU) {
        throw IU(), ZU
      } finally {
        null === FU || void 0 === FU || FU.stop()
      }
      HU && AU.removeEventListener("close", fU);
      return {
        conn: lU,
        seat: aU,
        leave: IU,
        detach: () => {
          PU = !0, qU()
        },
        endJoinAd: () => !PU && UU.sendRaw(lU, vU)
      }
    }
    async function CU(UU, pU, aU) {
      let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      try {
        const cU = KU(UU, await (0, DU.j)(UU, pU, aU, EU), EU);
        cU.binaryType = "arraybuffer", await new Promise((UU => {
          const pU = VU(EU, (() => {
            cU.close(), UU()
          }), hU.g);
          cU.addEventListener("open", (() => {
            cU.send(hU.m)
          })), cU.addEventListener("close", (() => {
            pU(), UU()
          }))
        }))
      } catch (cU) {
        console.warn("[bloxd-wasm-client] the held seat of a game left while it reconnected couldn't be released", cU)
      }
    }
    var rU = aU(10419),
      TU = aU(10437),
      fU = aU(1690),
      WU = aU(2560),
      qU = aU(2437),
      lU = aU(871),
      RU = aU(851),
      FU = aU(10421),
      PU = aU(1566),
      IU = aU(10432);
    const ZU = new class {
      constructor(UU) {
        this.deps = UU
      }
      onDropped(UU) {
        null !== this.bucketFor(UU) && this.deps.markExposed()
      }
      report(UU, pU, aU) {
        null !== this.bucketFor(UU) && this.deps.report("game_server_route", pU, aU)
      }
      async firstToAnswer(UU, pU, aU) {
        var EU, cU;
        if ("both" !== this.bucketFor(UU)) return "off";
        const HU = {
            own: UU,
            cf: (0, rU.m)(UU, (0, TU.c)((0, rU.i)(UU)))
          },
          sU = new XU.d(aU),
          hU = new Set,
          DU = async UU => {
            hU.add(UU);
            const pU = (0, IU.h)((0, rU.i)(HU[UU]));
            if ("own" === UU) {
              const aU = this.deps.sleep(4e3).then((() => null)),
                EU = await Promise.race([this.deps.probe(pU, dU.x), aU]);
              return "ours" === (null === EU || void 0 === EU ? void 0 : EU.answer) ? UU : null
            }
            const aU = this.deps.probe(pU, 4e3);
            return await this.deps.isOnNow() ? "ours" === (await aU).answer ? UU : null : "off"
          }, vU = null !== (EU = null === pU || void 0 === pU ? void 0 : pU.way) && void 0 !== EU ? EU : "own", AU = "headStart" === (null === pU || void 0 === pU ? void 0 : pU.by), nU = DU(vU), MU = (async () => {
            const UU = this.deps.sleep((AU ? 2e3 : 0) + 1e3 * this.deps.random(), sU.signal).then((() => !0));
            return await Promise.race(AU ? [UU, nU.then((() => !1))] : [UU]) ? await DU("own" === vU ? "cf" : "own") : null
          })().catch((() => null)), KU = "preference" === (null === pU || void 0 === pU ? void 0 : pU.by) ? null !== (cU = await nU) && void 0 !== cU ? cU : await MU : await (0, FU.d)([nU, MU]);
        if (sU.unfollow(), sU.controller.abort(), null === KU || "off" === KU) return "unanswered";
        const VU = ("own" === vU ? nU : MU).then((UU => hU.has("own") && null === UU));
        return {
          way: KU,
          endpoint: HU[KU],
          ownFailed: VU
        }
      }
      bucketFor(UU) {
        return this.deps.enabled && (0, TU.j)((0, rU.i)(UU)) ? this.deps.bucket() : null
      }
    }({
      enabled: !(0, lU.isDiscordClient)(),
      bucket: () => !0 === (0, PU.j)(fU.kb) ? RU.b.reconnect_both_ways_v1 : null,
      isOnNow: async () => !0 === await (0, PU.v)(fU.kb, {
        maxAgeMs: 3e4,
        timeoutMs: 1e3
      }),
      markExposed: () => {
        (0, RU.k)("reconnect_both_ways_v1")
      },
      probe: IU.d,
      report: WU.N,
      sleep: qU.b,
      random: Math.random
    })
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);