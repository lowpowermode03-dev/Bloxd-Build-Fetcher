export const id = 83;
export const ids = [83];
export const modules = {
  44712: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => wC,
      c: () => vC
    });
    const IC = new TextDecoder;

    function wC(CC) {
      const FC = new cC(CC),
        zC = FC.value();
      if (FC.at !== CC.length) throw new Error(`msgpack: ${CC.length-FC.at} bytes after the value`);
      return zC
    }
    class cC {
      constructor(CC) {
        this.bytes = CC, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(CC.buffer, CC.byteOffset, CC.byteLength)
      }
      value() {
        const CC = this.u8();
        if (CC <= 127) return CC;
        if (CC >= 224) return CC - 256;
        if (CC >= 128 && CC <= 143) return this.map(15 & CC);
        if (CC >= 144 && CC <= 159) return this.array(15 & CC);
        if (CC >= 160 && CC <= 191) return this.str(31 & CC);
        switch (CC) {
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
            throw new Error(`msgpack: unknown byte 0x${CC.toString(16)} at ${this.at-1}`)
        }
      }
      take(CC) {
        const FC = this.at;
        if (FC + CC > this.bytes.length) throw new Error(`msgpack: ${CC} bytes past the end at ${FC}`);
        return this.at = FC + CC, FC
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
      int64(CC) {
        const FC = this.take(8);
        return CC ? this.view.getBigInt64(FC, !1) : this.view.getBigUint64(FC, !1)
      }
      str(CC) {
        const FC = this.take(CC),
          zC = this.bytes;
        if (CC < 16) {
          let wC = "";
          for (let cC = FC; cC < FC + CC; cC++) {
            const gC = zC[cC];
            if (gC >= 128) return IC.decode(zC.subarray(FC, FC + CC));
            wC += String.fromCharCode(gC)
          }
          return wC
        }
        return IC.decode(zC.subarray(FC, FC + CC))
      }
      bin(CC) {
        const FC = this.take(CC);
        return this.bytes.subarray(FC, FC + CC)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(CC) {
        this.enter();
        const FC = [];
        for (let zC = 0; zC < CC; zC++) FC.push(this.value());
        return this.depth--, FC
      }
      map(CC) {
        this.enter();
        const FC = {};
        for (let zC = 0; zC < CC; zC++) {
          const CC = this.value(),
            zC = this.value();
          FC["__proto__" === CC ? "__proto_" : String(CC)] = zC
        }
        return this.depth--, FC
      }
      ext(CC) {
        const FC = this.view.getInt8(this.take(1)),
          zC = this.take(CC);
        if (0 !== FC) {
          if (-1 === FC) {
            if (1 === CC) return new Date(NaN);
            if (4 === CC) return new Date(1e3 * this.view.getUint32(zC, !1));
            if (8 === CC) {
              const CC = this.view.getUint32(zC, !1),
                FC = CC >>> 2,
                IC = 4294967296 * (3 & CC) + this.view.getUint32(zC + 4, !1);
              return new Date(1e3 * IC + FC / 1e6)
            }
            if (12 === CC) {
              const CC = this.view.getUint32(zC, !1),
                FC = 4294967296 * this.view.getInt32(zC + 4, !1) + this.view.getUint32(zC + 8, !1);
              return new Date(1e3 * FC + CC / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${FC} of ${CC} bytes`)
        }
      }
    }
    const gC = new TextEncoder,
      yC = -(2n ** 63n),
      kC = 2n ** 63n - 1n,
      GC = 2n ** 64n - 1n;

    function vC(CC) {
      const FC = new pC;
      return FC.value(CC, 0), FC.bytes()
    }
    class pC {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(CC, FC) {
        if (FC > 512) throw new Error("msgpack: nested too deep");
        switch (typeof CC) {
          case "undefined":
            return this.u8(212), this.u8(0), void this.u8(0);
          case "boolean":
            return void this.u8(CC ? 195 : 194);
          case "number":
            return void this.number(CC);
          case "bigint":
            return void this.bigint(CC);
          case "string":
            return void this.string(CC);
          case "object":
            if (null === CC) this.u8(192);
            else if (CC instanceof Uint8Array) this.head(CC.length, 196, -1, 197, 198), this.room(CC.length), this.buf.set(CC, this.at), this.at += CC.length;
            else if (Array.isArray(CC)) {
              this.head(CC.length, 220, 144, 220, 221);
              for (const zC of CC) this.value(zC, FC + 1)
            } else {
              var zC, IC;
              if (Object.getPrototypeOf(CC) !== Object.prototype && null !== Object.getPrototypeOf(CC)) throw new Error(`msgpack: can't encode a ${null!==(zC=null===(IC=CC.constructor)||void 0===IC?void 0:IC.name)&&void 0!==zC?zC:"object"}`);
              {
                const zC = Object.keys(CC);
                this.head(zC.length, 222, 128, 222, 223);
                for (const IC of zC) this.string(IC), this.value(CC[IC], FC + 1)
              }
            }
            return;
          default:
            throw new Error("msgpack: can't encode a " + typeof CC)
        }
      }
      number(CC) {
        Number.isInteger(CC) && CC >= -2147483648 && CC <= 4294967295 ? CC >= 0 ? CC < 128 ? this.u8(CC) : CC < 256 ? (this.u8(204), this.u8(CC)) : CC < 65536 ? (this.u8(205), this.u16(CC)) : (this.u8(206), this.u32(CC)) : CC >= -32 ? this.u8(CC + 256) : CC >= -128 ? (this.u8(208), this.u8(CC + 256)) : CC >= -32768 ? (this.u8(209), this.u16(CC + 65536)) : (this.u8(210), this.u32(CC >>> 0)) : (this.u8(203), this.room(8), this.view.setFloat64(this.at, CC, !1), this.at += 8)
      }
      bigint(CC) {
        const FC = CC >= yC && CC <= kC;
        if (!FC && (CC < 0n || CC > GC)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(FC ? 211 : 207), this.room(8), FC ? this.view.setBigInt64(this.at, CC, !1) : this.view.setBigUint64(this.at, CC, !1), this.at += 8
      }
      string(CC) {
        const FC = gC.encode(CC);
        this.head(FC.length, 217, 160, 218, 219), this.room(FC.length), this.buf.set(FC, this.at), this.at += FC.length
      }
      head(CC, FC, zC, IC, wC) {
        zC >= 0 && CC < (160 === zC ? 32 : 16) ? this.u8(zC | CC) : FC !== IC && CC < 256 ? (this.u8(FC), this.u8(CC)) : CC < 65536 ? (this.u8(IC), this.u16(CC)) : (this.u8(wC), this.u32(CC))
      }
      room(CC) {
        if (this.at + CC <= this.buf.length) return;
        let FC = 2 * this.buf.length;
        for (; FC < this.at + CC;) FC *= 2;
        const zC = new Uint8Array(FC);
        zC.set(this.buf.subarray(0, this.at)), this.buf = zC, this.view = new DataView(zC.buffer)
      }
      u8(CC) {
        this.room(1), this.buf[this.at++] = CC
      }
      u16(CC) {
        this.room(2), this.view.setUint16(this.at, CC, !1), this.at += 2
      }
      u32(CC) {
        this.room(4), this.view.setUint32(this.at, CC, !1), this.at += 4
      }
    }
  },
  56112: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      gameServerRoute: () => UC.g,
      joinRoom: () => nC,
      leaveHeldSeat: () => fC,
      reconnectBothWays: () => xC,
      resumeRoom: () => NC
    });
    var IC = zC(453),
      wC = zC(1701),
      cC = zC(1555),
      gC = zC(10489),
      yC = zC(44712),
      kC = zC(8707),
      GC = zC(10505),
      vC = zC(44919);
    const pC = Uint8Array.of(13, ...(0, yC.c)(IC.f));
    async function nC(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      try {
        return await MC(CC, FC, zC)
      } catch (wC) {
        var IC;
        const cC = await (null === (IC = FC.optionsAfterRefusal) || void 0 === IC ? void 0 : IC.call(FC, wC));
        if (!cC) throw wC;
        return MC(CC, {
          ...FC,
          joinOptions: cC
        }, {
          ...zC,
          early: void 0
        })
      }
    }
    async function MC(CC, FC, zC) {
      var IC, wC;
      const {
        signal: gC
      } = zC, yC = () => (0, vC.l)(FC.endpoint, FC.roomName, FC.joinOptions, zC), {
        early: kC
      } = zC, GC = kC ? null !== (IC = await kC.take(gC)) && void 0 !== IC ? IC : await kC.reserveInstead(yC, gC) : await yC();
      return (0, cC.m)(gC), null === (wC = CC.seatTaken) || void 0 === wC || wC.call(CC, GC), JC(CC, FC.endpoint, GC, zC, !1)
    }
    async function NC(CC, FC, zC, IC) {
      let wC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const gC = await (0, vC.k)(FC, zC, IC, wC);
      return (0, cC.m)(wC.signal), JC(CC, FC, gC, wC, !0)
    }

    function iC(CC, FC, zC) {
      const IC = (0, vC.m)(CC, FC);
      return zC.createSocket ? zC.createSocket(IC) : new WebSocket(IC)
    }

    function tC(CC, FC, zC) {
      var IC;
      let wC = !1;
      return (null !== (IC = CC.setTimer) && void 0 !== IC ? IC : (CC, FC) => {
        setTimeout(CC, FC)
      })((() => {
        wC || FC()
      }), zC), () => {
        wC = !0
      }
    }
    async function JC(CC, FC, zC, IC, yC) {
      const {
        signal: vC
      } = IC;
      yC || (0, wC.jb)("wasm_socket_asked", performance.now());
      const nC = iC(FC, zC, IC);
      let MC = !1,
        NC = null,
        JC = null;
      const fC = [];
      let UC = !1,
        SC = !1;
      const PC = CC => {
        var FC;
        SC = !0, null === (FC = JC) || void 0 === FC || FC.reject(new GC.b("the room socket closed before the resume", "closed", CC.code))
      };
      yC && nC.addEventListener("close", PC);
      const WC = (CC, FC) => {
          var zC;
          if (CC === (yC ? kC.S.Resumed : kC.S.Activated)) UC = !0, null === (zC = JC) || void 0 === zC || zC.resolve();
          else if (!yC || CC !== kC.S.ResumeRefused && CC !== kC.S.Activated)
            if (CC === kC.S.Error) {
              var IC;
              null === (IC = JC) || void 0 === IC || IC.reject(new GC.b(`the room refused the join (code ${FC})`, "roomError", FC))
            } else {
              var wC;
              null === (wC = JC) || void 0 === wC || wC.reject(new GC.b("the room socket closed before the join", "closed", FC, null, MC))
            }
          else {
            var cC;
            null === (cC = JC) || void 0 === cC || cC.reject(new GC.n("the core refused the resume: it held no game"))
          }
        },
        VC = CC.onConnection(((CC, FC, zC) => {
          null === NC ? fC.push([CC, FC, zC]) : CC === NC && WC(FC, zC)
        })),
        aC = CC.attachSocket(nC);
      if (null === aC) throw VC(), new GC.b("the core could not take the room socket", "attach");
      var HC;
      (NC = aC, yC) && (null === (HC = IC.onAttached) || void 0 === HC || HC.call(IC));
      const RC = yC ? null : new gC.A((() => {
        var CC;
        null === (CC = JC) || void 0 === CC || CC.reject(new gC.B(MC ? "socket" : "socket_unopened"))
      }), "socket", (() => {
        var FC;
        null === (FC = CC.flushNet) || void 0 === FC || FC.call(CC)
      }));
      nC.addEventListener("open", (() => {
        MC = !0, null === RC || void 0 === RC || RC.socketOpened()
      }), {
        once: !0
      });
      let OC = !1;
      const bC = () => {
        if (OC) return;
        if (OC = !0, VC(), yC && (nC.removeEventListener("close", PC), !UC && !(null !== vC && void 0 !== vC && vC.aborted && (0, cC.d)(vC) instanceof GC.o))) return void(SC || CC.closeSocket(aC));
        UC && CC.leaveRoom(aC) || CC.sendRaw(aC, GC.h) ? tC(IC, (() => {
          CC.closeSocket(aC)
        }), GC.c) : CC.closeSocket(aC)
      };
      try {
        await new Promise(((FC, zC) => {
          const IC = () => {
            var FC;
            yC && (null === (FC = CC.flushNet) || void 0 === FC || FC.call(CC));
            zC((0, cC.d)(vC))
          };
          null === vC || void 0 === vC || vC.addEventListener("abort", IC, {
            once: !0
          }), JC = {
            resolve: () => {
              null === vC || void 0 === vC || vC.removeEventListener("abort", IC), FC()
            },
            reject: CC => {
              null === vC || void 0 === vC || vC.removeEventListener("abort", IC), zC(CC)
            }
          };
          for (const [CC, wC, cC] of fC.splice(0)) CC === NC && WC(wC, cC)
        })), null === RC || void 0 === RC || RC.answered()
      } catch (xC) {
        throw bC(), xC
      } finally {
        null === RC || void 0 === RC || RC.stop()
      }
      yC && nC.removeEventListener("close", PC);
      return {
        conn: aC,
        seat: zC,
        leave: bC,
        detach: () => {
          OC = !0, VC()
        },
        endJoinAd: () => !OC && CC.sendRaw(aC, pC)
      }
    }
    async function fC(CC, FC, zC) {
      let IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      try {
        const wC = iC(CC, await (0, vC.k)(CC, FC, zC, IC), IC);
        wC.binaryType = "arraybuffer", await new Promise((CC => {
          const FC = tC(IC, (() => {
            wC.close(), CC()
          }), GC.c);
          wC.addEventListener("open", (() => {
            wC.send(GC.h)
          })), wC.addEventListener("close", (() => {
            FC(), CC()
          }))
        }))
      } catch (wC) {
        console.warn("[bloxd-wasm-client] the held seat of a game left while it reconnected couldn't be released", wC)
      }
    }
    var UC = zC(10472),
      SC = zC(10497),
      PC = zC(1684),
      WC = zC(2549),
      VC = zC(2418),
      aC = zC(921),
      HC = zC(895),
      RC = zC(10481),
      OC = zC(1546),
      bC = zC(10494);
    const xC = new class {
      constructor(CC) {
        this.deps = CC
      }
      onDropped(CC) {
        null !== this.bucketFor(CC) && this.deps.markExposed()
      }
      report(CC, FC, zC) {
        null !== this.bucketFor(CC) && this.deps.report("game_server_route", FC, zC)
      }
      async firstToAnswer(CC, FC, zC) {
        var IC, wC;
        if ("both" !== this.bucketFor(CC)) return "off";
        const yC = {
            own: CC,
            cf: (0, UC.j)(CC, (0, SC.g)((0, UC.h)(CC)))
          },
          kC = new cC.b(zC),
          GC = new Set,
          vC = async CC => {
            GC.add(CC);
            const FC = (0, bC.h)((0, UC.h)(yC[CC]));
            if ("own" === CC) {
              const zC = this.deps.sleep(4e3).then((() => null)),
                IC = await Promise.race([this.deps.probe(FC, gC.x), zC]);
              return "ours" === (null === IC || void 0 === IC ? void 0 : IC.answer) ? CC : null
            }
            const zC = this.deps.probe(FC, 4e3);
            return await this.deps.isOnNow() ? "ours" === (await zC).answer ? CC : null : "off"
          }, pC = null !== (IC = null === FC || void 0 === FC ? void 0 : FC.way) && void 0 !== IC ? IC : "own", nC = "headStart" === (null === FC || void 0 === FC ? void 0 : FC.by), MC = vC(pC), NC = (async () => {
            const CC = this.deps.sleep((nC ? 2e3 : 0) + 1e3 * this.deps.random(), kC.signal).then((() => !0));
            return await Promise.race(nC ? [CC, MC.then((() => !1))] : [CC]) ? await vC("own" === pC ? "cf" : "own") : null
          })().catch((() => null)), iC = "preference" === (null === FC || void 0 === FC ? void 0 : FC.by) ? null !== (wC = await MC) && void 0 !== wC ? wC : await NC : await (0, RC.e)([MC, NC]);
        if (kC.unfollow(), kC.controller.abort(), null === iC || "off" === iC) return "unanswered";
        const tC = ("own" === pC ? MC : NC).then((CC => GC.has("own") && null === CC));
        return {
          way: iC,
          endpoint: yC[iC],
          ownFailed: tC
        }
      }
      bucketFor(CC) {
        return this.deps.enabled && (0, SC.q)((0, UC.h)(CC)) ? this.deps.bucket() : null
      }
    }({
      enabled: !(0, aC.isDiscordClient)(),
      bucket: () => !0 === (0, OC.h)(PC.rb) ? HC.d.reconnect_both_ways_v1 : null,
      isOnNow: async () => !0 === await (0, OC.p)(PC.rb, {
        maxAgeMs: 3e4,
        timeoutMs: 1e3
      }),
      markExposed: () => {
        (0, HC.g)("reconnect_both_ways_v1")
      },
      probe: bC.d,
      report: WC.V,
      sleep: VC.e,
      random: Math.random
    })
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);