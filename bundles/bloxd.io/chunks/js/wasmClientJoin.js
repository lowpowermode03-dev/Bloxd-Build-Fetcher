export const id = 82;
export const ids = [82];
export const modules = {
  44488: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => sZ,
      h: () => gZ
    });
    const aZ = new TextDecoder;

    function sZ(ZZ) {
      const fZ = new GZ(ZZ),
        QZ = fZ.value();
      if (fZ.at !== ZZ.length) throw new Error(`msgpack: ${ZZ.length-fZ.at} bytes after the value`);
      return QZ
    }
    class GZ {
      constructor(ZZ) {
        this.bytes = ZZ, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(ZZ.buffer, ZZ.byteOffset, ZZ.byteLength)
      }
      value() {
        const ZZ = this.u8();
        if (ZZ <= 127) return ZZ;
        if (ZZ >= 224) return ZZ - 256;
        if (ZZ >= 128 && ZZ <= 143) return this.map(15 & ZZ);
        if (ZZ >= 144 && ZZ <= 159) return this.array(15 & ZZ);
        if (ZZ >= 160 && ZZ <= 191) return this.str(31 & ZZ);
        switch (ZZ) {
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
            throw new Error(`msgpack: unknown byte 0x${ZZ.toString(16)} at ${this.at-1}`)
        }
      }
      take(ZZ) {
        const fZ = this.at;
        if (fZ + ZZ > this.bytes.length) throw new Error(`msgpack: ${ZZ} bytes past the end at ${fZ}`);
        return this.at = fZ + ZZ, fZ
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
      int64(ZZ) {
        const fZ = this.take(8);
        return ZZ ? this.view.getBigInt64(fZ, !1) : this.view.getBigUint64(fZ, !1)
      }
      str(ZZ) {
        const fZ = this.take(ZZ),
          QZ = this.bytes;
        if (ZZ < 16) {
          let sZ = "";
          for (let GZ = fZ; GZ < fZ + ZZ; GZ++) {
            const pZ = QZ[GZ];
            if (pZ >= 128) return aZ.decode(QZ.subarray(fZ, fZ + ZZ));
            sZ += String.fromCharCode(pZ)
          }
          return sZ
        }
        return aZ.decode(QZ.subarray(fZ, fZ + ZZ))
      }
      bin(ZZ) {
        const fZ = this.take(ZZ);
        return this.bytes.subarray(fZ, fZ + ZZ)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(ZZ) {
        this.enter();
        const fZ = [];
        for (let QZ = 0; QZ < ZZ; QZ++) fZ.push(this.value());
        return this.depth--, fZ
      }
      map(ZZ) {
        this.enter();
        const fZ = {};
        for (let QZ = 0; QZ < ZZ; QZ++) {
          const ZZ = this.value(),
            QZ = this.value();
          fZ["__proto__" === ZZ ? "__proto_" : String(ZZ)] = QZ
        }
        return this.depth--, fZ
      }
      ext(ZZ) {
        const fZ = this.view.getInt8(this.take(1)),
          QZ = this.take(ZZ);
        if (0 !== fZ) {
          if (-1 === fZ) {
            if (1 === ZZ) return new Date(NaN);
            if (4 === ZZ) return new Date(1e3 * this.view.getUint32(QZ, !1));
            if (8 === ZZ) {
              const ZZ = this.view.getUint32(QZ, !1),
                fZ = ZZ >>> 2,
                aZ = 4294967296 * (3 & ZZ) + this.view.getUint32(QZ + 4, !1);
              return new Date(1e3 * aZ + fZ / 1e6)
            }
            if (12 === ZZ) {
              const ZZ = this.view.getUint32(QZ, !1),
                fZ = 4294967296 * this.view.getInt32(QZ + 4, !1) + this.view.getUint32(QZ + 8, !1);
              return new Date(1e3 * fZ + ZZ / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${fZ} of ${ZZ} bytes`)
        }
      }
    }
    const pZ = new TextEncoder,
      yZ = -(2n ** 63n),
      rZ = 2n ** 63n - 1n,
      NZ = 2n ** 64n - 1n;

    function gZ(ZZ) {
      const fZ = new IZ;
      return fZ.value(ZZ, 0), fZ.bytes()
    }
    class IZ {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(ZZ, fZ) {
        if (fZ > 512) throw new Error("msgpack: nested too deep");
        switch (typeof ZZ) {
          case "undefined":
            return this.u8(212), this.u8(0), void this.u8(0);
          case "boolean":
            return void this.u8(ZZ ? 195 : 194);
          case "number":
            return void this.number(ZZ);
          case "bigint":
            return void this.bigint(ZZ);
          case "string":
            return void this.string(ZZ);
          case "object":
            if (null === ZZ) this.u8(192);
            else if (ZZ instanceof Uint8Array) this.head(ZZ.length, 196, -1, 197, 198), this.room(ZZ.length), this.buf.set(ZZ, this.at), this.at += ZZ.length;
            else if (Array.isArray(ZZ)) {
              this.head(ZZ.length, 220, 144, 220, 221);
              for (const QZ of ZZ) this.value(QZ, fZ + 1)
            } else {
              var QZ, aZ;
              if (Object.getPrototypeOf(ZZ) !== Object.prototype && null !== Object.getPrototypeOf(ZZ)) throw new Error(`msgpack: can't encode a ${null!==(QZ=null===(aZ=ZZ.constructor)||void 0===aZ?void 0:aZ.name)&&void 0!==QZ?QZ:"object"}`);
              {
                const QZ = Object.keys(ZZ);
                this.head(QZ.length, 222, 128, 222, 223);
                for (const aZ of QZ) this.string(aZ), this.value(ZZ[aZ], fZ + 1)
              }
            }
            return;
          default:
            throw new Error("msgpack: can't encode a " + typeof ZZ)
        }
      }
      number(ZZ) {
        Number.isInteger(ZZ) && ZZ >= -2147483648 && ZZ <= 4294967295 ? ZZ >= 0 ? ZZ < 128 ? this.u8(ZZ) : ZZ < 256 ? (this.u8(204), this.u8(ZZ)) : ZZ < 65536 ? (this.u8(205), this.u16(ZZ)) : (this.u8(206), this.u32(ZZ)) : ZZ >= -32 ? this.u8(ZZ + 256) : ZZ >= -128 ? (this.u8(208), this.u8(ZZ + 256)) : ZZ >= -32768 ? (this.u8(209), this.u16(ZZ + 65536)) : (this.u8(210), this.u32(ZZ >>> 0)) : (this.u8(203), this.room(8), this.view.setFloat64(this.at, ZZ, !1), this.at += 8)
      }
      bigint(ZZ) {
        const fZ = ZZ >= yZ && ZZ <= rZ;
        if (!fZ && (ZZ < 0n || ZZ > NZ)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(fZ ? 211 : 207), this.room(8), fZ ? this.view.setBigInt64(this.at, ZZ, !1) : this.view.setBigUint64(this.at, ZZ, !1), this.at += 8
      }
      string(ZZ) {
        const fZ = pZ.encode(ZZ);
        this.head(fZ.length, 217, 160, 218, 219), this.room(fZ.length), this.buf.set(fZ, this.at), this.at += fZ.length
      }
      head(ZZ, fZ, QZ, aZ, sZ) {
        QZ >= 0 && ZZ < (160 === QZ ? 32 : 16) ? this.u8(QZ | ZZ) : fZ !== aZ && ZZ < 256 ? (this.u8(fZ), this.u8(ZZ)) : ZZ < 65536 ? (this.u8(aZ), this.u16(ZZ)) : (this.u8(sZ), this.u32(ZZ))
      }
      room(ZZ) {
        if (this.at + ZZ <= this.buf.length) return;
        let fZ = 2 * this.buf.length;
        for (; fZ < this.at + ZZ;) fZ *= 2;
        const QZ = new Uint8Array(fZ);
        QZ.set(this.buf.subarray(0, this.at)), this.buf = QZ, this.view = new DataView(QZ.buffer)
      }
      u8(ZZ) {
        this.room(1), this.buf[this.at++] = ZZ
      }
      u16(ZZ) {
        this.room(2), this.view.setUint16(this.at, ZZ, !1), this.at += 2
      }
      u32(ZZ) {
        this.room(4), this.view.setUint32(this.at, ZZ, !1), this.at += 4
      }
    }
  },
  55901: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      joinRoom: () => IZ,
      leaveHeldSeat: () => zZ,
      resumeRoom: () => KZ
    });
    var aZ = QZ(459),
      sZ = QZ(1532),
      GZ = QZ(10131),
      pZ = QZ(44488),
      yZ = QZ(8383),
      rZ = QZ(42456),
      NZ = QZ(44697);
    const gZ = Uint8Array.of(13, ...(0, pZ.h)(aZ.g));
    async function IZ(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      try {
        return await CZ(ZZ, fZ, QZ)
      } catch (sZ) {
        var aZ;
        const GZ = await (null === (aZ = fZ.optionsAfterRefusal) || void 0 === aZ ? void 0 : aZ.call(fZ, sZ));
        if (!GZ) throw sZ;
        return CZ(ZZ, {
          ...fZ,
          joinOptions: GZ
        }, {
          ...QZ,
          early: void 0
        })
      }
    }
    async function CZ(ZZ, fZ, QZ) {
      var aZ, GZ;
      const {
        signal: pZ
      } = QZ, yZ = () => (0, NZ.h)(fZ.endpoint, fZ.roomName, fZ.joinOptions, QZ), {
        early: rZ
      } = QZ, gZ = rZ ? null !== (aZ = await rZ.take(pZ)) && void 0 !== aZ ? aZ : await rZ.reserveInstead(yZ, pZ) : await yZ();
      return (0, sZ.u)(pZ), null === (GZ = ZZ.seatTaken) || void 0 === GZ || GZ.call(ZZ, gZ), qZ(ZZ, fZ.endpoint, gZ, QZ, !1)
    }
    async function KZ(ZZ, fZ, QZ, aZ) {
      let GZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const pZ = await (0, NZ.e)(fZ, QZ, aZ, GZ);
      return (0, sZ.u)(GZ.signal), qZ(ZZ, fZ, pZ, GZ, !0)
    }

    function vZ(ZZ, fZ, QZ) {
      const aZ = (0, NZ.i)(ZZ, fZ);
      return QZ.createSocket ? QZ.createSocket(aZ) : new WebSocket(aZ)
    }

    function uZ(ZZ, fZ, QZ) {
      var aZ;
      let sZ = !1;
      return (null !== (aZ = ZZ.setTimer) && void 0 !== aZ ? aZ : (ZZ, fZ) => {
        setTimeout(ZZ, fZ)
      })((() => {
        sZ || fZ()
      }), QZ), () => {
        sZ = !0
      }
    }
    async function qZ(ZZ, fZ, QZ, aZ, pZ) {
      const {
        signal: NZ
      } = aZ, IZ = vZ(fZ, QZ, aZ);
      let CZ = !1,
        KZ = null,
        qZ = null;
      const zZ = [];
      let hZ = !1,
        oZ = !1;
      const nZ = ZZ => {
        var fZ;
        oZ = !0, null === (fZ = qZ) || void 0 === fZ || fZ.reject(new rZ.c("the room socket closed before the resume", "closed", ZZ.code))
      };
      pZ && IZ.addEventListener("close", nZ);
      const JZ = (ZZ, fZ) => {
          var QZ;
          if (ZZ === (pZ ? yZ.X.Resumed : yZ.X.Activated)) hZ = !0, null === (QZ = qZ) || void 0 === QZ || QZ.resolve();
          else if (!pZ || ZZ !== yZ.X.ResumeRefused && ZZ !== yZ.X.Activated)
            if (ZZ === yZ.X.Error) {
              var aZ;
              null === (aZ = qZ) || void 0 === aZ || aZ.reject(new rZ.c(`the room refused the join (code ${fZ})`, "roomError", fZ))
            } else {
              var sZ;
              null === (sZ = qZ) || void 0 === sZ || sZ.reject(new rZ.c("the room socket closed before the join", "closed", fZ, null, CZ))
            }
          else {
            var GZ;
            null === (GZ = qZ) || void 0 === GZ || GZ.reject(new rZ.l("the core refused the resume: it held no game"))
          }
        },
        cZ = ZZ.onConnection(((ZZ, fZ, QZ) => {
          null === KZ ? zZ.push([ZZ, fZ, QZ]) : ZZ === KZ && JZ(fZ, QZ)
        })),
        bZ = ZZ.attachSocket(IZ);
      if (null === bZ) throw cZ(), new rZ.c("the core could not take the room socket", "attach");
      var AZ;
      (KZ = bZ, pZ) && (null === (AZ = aZ.onAttached) || void 0 === AZ || AZ.call(aZ));
      const WZ = pZ ? null : new GZ.d((() => {
        var fZ, QZ;
        null === (fZ = ZZ.flushNet) || void 0 === fZ || fZ.call(ZZ), null === (QZ = qZ) || void 0 === QZ || QZ.reject(new GZ.e(CZ ? "socket" : "socket_unopened"))
      }));
      IZ.addEventListener("open", (() => {
        CZ = !0, null === WZ || void 0 === WZ || WZ.socketOpened()
      }), {
        once: !0
      });
      let SZ = !1;
      const LZ = () => {
        if (SZ) return;
        if (SZ = !0, cZ(), pZ && (IZ.removeEventListener("close", nZ), !hZ && !(null !== NZ && void 0 !== NZ && NZ.aborted && (0, sZ.h)(NZ) instanceof rZ.m))) return void(oZ || ZZ.closeSocket(bZ));
        hZ && ZZ.leaveRoom(bZ) || ZZ.sendRaw(bZ, rZ.g) ? uZ(aZ, (() => {
          ZZ.closeSocket(bZ)
        }), rZ.d) : ZZ.closeSocket(bZ)
      };
      try {
        await new Promise(((fZ, QZ) => {
          const aZ = () => {
            var fZ;
            pZ && (null === (fZ = ZZ.flushNet) || void 0 === fZ || fZ.call(ZZ));
            QZ((0, sZ.h)(NZ))
          };
          null === NZ || void 0 === NZ || NZ.addEventListener("abort", aZ, {
            once: !0
          }), qZ = {
            resolve: () => {
              null === NZ || void 0 === NZ || NZ.removeEventListener("abort", aZ), fZ()
            },
            reject: ZZ => {
              null === NZ || void 0 === NZ || NZ.removeEventListener("abort", aZ), QZ(ZZ)
            }
          };
          for (const [ZZ, sZ, GZ] of zZ.splice(0)) ZZ === KZ && JZ(sZ, GZ)
        })), null === WZ || void 0 === WZ || WZ.answered()
      } catch (eZ) {
        throw LZ(), eZ
      } finally {
        null === WZ || void 0 === WZ || WZ.stop()
      }
      pZ && IZ.removeEventListener("close", nZ);
      return {
        conn: bZ,
        seat: QZ,
        leave: LZ,
        detach: () => {
          SZ = !0, cZ()
        },
        endJoinAd: () => !SZ && ZZ.sendRaw(bZ, gZ)
      }
    }
    async function zZ(ZZ, fZ, QZ) {
      let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      try {
        const sZ = vZ(ZZ, await (0, NZ.e)(ZZ, fZ, QZ, aZ), aZ);
        sZ.binaryType = "arraybuffer", await new Promise((ZZ => {
          const fZ = uZ(aZ, (() => {
            sZ.close(), ZZ()
          }), rZ.d);
          sZ.addEventListener("open", (() => {
            sZ.send(rZ.g)
          })), sZ.addEventListener("close", (() => {
            fZ(), ZZ()
          }))
        }))
      } catch (sZ) {
        console.warn("[bloxd-wasm-client] the held seat of a game left while it reconnected couldn't be released", sZ)
      }
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);