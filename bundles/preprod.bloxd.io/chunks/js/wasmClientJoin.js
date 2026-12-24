export const id = 82;
export const ids = [82];
export const modules = {
  43952: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Ri,
      d: () => vi
    });
    const ei = new TextDecoder;

    function Ri(ii) {
      const ui = new Wi(ii),
        Ui = ui.value();
      if (ui.at !== ii.length) throw new Error(`msgpack: ${ii.length-ui.at} bytes after the value`);
      return Ui
    }
    class Wi {
      constructor(ii) {
        this.bytes = ii, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(ii.buffer, ii.byteOffset, ii.byteLength)
      }
      value() {
        const ii = this.u8();
        if (ii <= 127) return ii;
        if (ii >= 224) return ii - 256;
        if (ii >= 128 && ii <= 143) return this.map(15 & ii);
        if (ii >= 144 && ii <= 159) return this.array(15 & ii);
        if (ii >= 160 && ii <= 191) return this.str(31 & ii);
        switch (ii) {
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
            throw new Error(`msgpack: unknown byte 0x${ii.toString(16)} at ${this.at-1}`)
        }
      }
      take(ii) {
        const ui = this.at;
        if (ui + ii > this.bytes.length) throw new Error(`msgpack: ${ii} bytes past the end at ${ui}`);
        return this.at = ui + ii, ui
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
      int64(ii) {
        const ui = this.take(8);
        return ii ? this.view.getBigInt64(ui, !1) : this.view.getBigUint64(ui, !1)
      }
      str(ii) {
        const ui = this.take(ii),
          Ui = this.bytes;
        if (ii < 16) {
          let Ri = "";
          for (let Wi = ui; Wi < ui + ii; Wi++) {
            const mi = Ui[Wi];
            if (mi >= 128) return ei.decode(Ui.subarray(ui, ui + ii));
            Ri += String.fromCharCode(mi)
          }
          return Ri
        }
        return ei.decode(Ui.subarray(ui, ui + ii))
      }
      bin(ii) {
        const ui = this.take(ii);
        return this.bytes.subarray(ui, ui + ii)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(ii) {
        this.enter();
        const ui = [];
        for (let Ui = 0; Ui < ii; Ui++) ui.push(this.value());
        return this.depth--, ui
      }
      map(ii) {
        this.enter();
        const ui = {};
        for (let Ui = 0; Ui < ii; Ui++) {
          const ii = this.value(),
            Ui = this.value();
          ui["__proto__" === ii ? "__proto_" : String(ii)] = Ui
        }
        return this.depth--, ui
      }
      ext(ii) {
        const ui = this.view.getInt8(this.take(1)),
          Ui = this.take(ii);
        if (0 !== ui) {
          if (-1 === ui) {
            if (1 === ii) return new Date(NaN);
            if (4 === ii) return new Date(1e3 * this.view.getUint32(Ui, !1));
            if (8 === ii) {
              const ii = this.view.getUint32(Ui, !1),
                ui = ii >>> 2,
                ei = 4294967296 * (3 & ii) + this.view.getUint32(Ui + 4, !1);
              return new Date(1e3 * ei + ui / 1e6)
            }
            if (12 === ii) {
              const ii = this.view.getUint32(Ui, !1),
                ui = 4294967296 * this.view.getInt32(Ui + 4, !1) + this.view.getUint32(Ui + 8, !1);
              return new Date(1e3 * ui + ii / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${ui} of ${ii} bytes`)
        }
      }
    }
    const mi = new TextEncoder,
      li = -(2n ** 63n),
      Gi = 2n ** 63n - 1n,
      Ii = 2n ** 64n - 1n;

    function vi(ii) {
      const ui = new Si;
      return ui.value(ii, 0), ui.bytes()
    }
    class Si {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(ii, ui) {
        if (ui > 512) throw new Error("msgpack: nested too deep");
        switch (typeof ii) {
          case "undefined":
            return this.u8(212), this.u8(0), void this.u8(0);
          case "boolean":
            return void this.u8(ii ? 195 : 194);
          case "number":
            return void this.number(ii);
          case "bigint":
            return void this.bigint(ii);
          case "string":
            return void this.string(ii);
          case "object":
            if (null === ii) this.u8(192);
            else if (ii instanceof Uint8Array) this.head(ii.length, 196, -1, 197, 198), this.room(ii.length), this.buf.set(ii, this.at), this.at += ii.length;
            else if (Array.isArray(ii)) {
              this.head(ii.length, 220, 144, 220, 221);
              for (const Ui of ii) this.value(Ui, ui + 1)
            } else {
              var Ui, ei;
              if (Object.getPrototypeOf(ii) !== Object.prototype && null !== Object.getPrototypeOf(ii)) throw new Error(`msgpack: can't encode a ${null!==(Ui=null===(ei=ii.constructor)||void 0===ei?void 0:ei.name)&&void 0!==Ui?Ui:"object"}`);
              {
                const Ui = Object.keys(ii);
                this.head(Ui.length, 222, 128, 222, 223);
                for (const ei of Ui) this.string(ei), this.value(ii[ei], ui + 1)
              }
            }
            return;
          default:
            throw new Error("msgpack: can't encode a " + typeof ii)
        }
      }
      number(ii) {
        Number.isInteger(ii) && ii >= -2147483648 && ii <= 4294967295 ? ii >= 0 ? ii < 128 ? this.u8(ii) : ii < 256 ? (this.u8(204), this.u8(ii)) : ii < 65536 ? (this.u8(205), this.u16(ii)) : (this.u8(206), this.u32(ii)) : ii >= -32 ? this.u8(ii + 256) : ii >= -128 ? (this.u8(208), this.u8(ii + 256)) : ii >= -32768 ? (this.u8(209), this.u16(ii + 65536)) : (this.u8(210), this.u32(ii >>> 0)) : (this.u8(203), this.room(8), this.view.setFloat64(this.at, ii, !1), this.at += 8)
      }
      bigint(ii) {
        const ui = ii >= li && ii <= Gi;
        if (!ui && (ii < 0n || ii > Ii)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(ui ? 211 : 207), this.room(8), ui ? this.view.setBigInt64(this.at, ii, !1) : this.view.setBigUint64(this.at, ii, !1), this.at += 8
      }
      string(ii) {
        const ui = mi.encode(ii);
        this.head(ui.length, 217, 160, 218, 219), this.room(ui.length), this.buf.set(ui, this.at), this.at += ui.length
      }
      head(ii, ui, Ui, ei, Ri) {
        Ui >= 0 && ii < (160 === Ui ? 32 : 16) ? this.u8(Ui | ii) : ui !== ei && ii < 256 ? (this.u8(ui), this.u8(ii)) : ii < 65536 ? (this.u8(ei), this.u16(ii)) : (this.u8(Ri), this.u32(ii))
      }
      room(ii) {
        if (this.at + ii <= this.buf.length) return;
        let ui = 2 * this.buf.length;
        for (; ui < this.at + ii;) ui *= 2;
        const Ui = new Uint8Array(ui);
        Ui.set(this.buf.subarray(0, this.at)), this.buf = Ui, this.view = new DataView(Ui.buffer)
      }
      u8(ii) {
        this.room(1), this.buf[this.at++] = ii
      }
      u16(ii) {
        this.room(2), this.view.setUint16(this.at, ii, !1), this.at += 2
      }
      u32(ii) {
        this.room(4), this.view.setUint32(this.at, ii, !1), this.at += 4
      }
    }
  },
  55508: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      joinRoom: () => Si,
      leaveHeldSeat: () => zi,
      resumeRoom: () => Di
    });
    var ei = Ui(433),
      Ri = Ui(1495),
      Wi = Ui(9859),
      mi = Ui(43952),
      li = Ui(8120),
      Gi = Ui(41921),
      Ii = Ui(44137);
    const vi = Uint8Array.of(13, ...(0, mi.d)(ei.e));
    async function Si(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      try {
        return await Pi(ii, ui, Ui)
      } catch (Ri) {
        var ei;
        const Wi = await (null === (ei = ui.optionsAfterRefusal) || void 0 === ei ? void 0 : ei.call(ui, Ri));
        if (!Wi) throw Ri;
        return Pi(ii, {
          ...ui,
          joinOptions: Wi
        }, {
          ...Ui,
          early: void 0
        })
      }
    }
    async function Pi(ii, ui, Ui) {
      var ei, Wi;
      const {
        signal: mi
      } = Ui, li = () => (0, Ii.j)(ui.endpoint, ui.roomName, ui.joinOptions, Ui), {
        early: Gi
      } = Ui, vi = Gi ? null !== (ei = await Gi.take(mi)) && void 0 !== ei ? ei : await Gi.reserveInstead(li, mi) : await li();
      return (0, Ri.n)(mi), null === (Wi = ii.seatTaken) || void 0 === Wi || Wi.call(ii, vi), Qi(ii, ui.endpoint, vi, Ui, !1)
    }
    async function Di(ii, ui, Ui, ei) {
      let Wi = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const mi = await (0, Ii.f)(ui, Ui, ei, Wi);
      return (0, Ri.n)(Wi.signal), Qi(ii, ui, mi, Wi, !0)
    }

    function Zi(ii, ui, Ui) {
      const ei = (0, Ii.l)(ii, ui);
      return Ui.createSocket ? Ui.createSocket(ei) : new WebSocket(ei)
    }

    function Xi(ii, ui, Ui) {
      var ei;
      let Ri = !1;
      return (null !== (ei = ii.setTimer) && void 0 !== ei ? ei : (ii, ui) => {
        setTimeout(ii, ui)
      })((() => {
        Ri || ui()
      }), Ui), () => {
        Ri = !0
      }
    }
    async function Qi(ii, ui, Ui, ei, mi) {
      const {
        signal: Ii
      } = ei, Si = Zi(ui, Ui, ei);
      let Pi = !1,
        Di = null,
        Qi = null;
      const zi = [];
      let Yi = !1,
        di = !1;
      const si = ii => {
        var ui;
        di = !0, null === (ui = Qi) || void 0 === ui || ui.reject(new Gi.d("the room socket closed before the resume", "closed", ii.code))
      };
      mi && Si.addEventListener("close", si);
      const Oi = (ii, ui) => {
          var Ui;
          if (ii === (mi ? li.W.Resumed : li.W.Activated)) Yi = !0, null === (Ui = Qi) || void 0 === Ui || Ui.resolve();
          else if (!mi || ii !== li.W.ResumeRefused && ii !== li.W.Activated)
            if (ii === li.W.Error) {
              var ei;
              null === (ei = Qi) || void 0 === ei || ei.reject(new Gi.d(`the room refused the join (code ${ui})`, "roomError", ui))
            } else {
              var Ri;
              null === (Ri = Qi) || void 0 === Ri || Ri.reject(new Gi.d("the room socket closed before the join", "closed", ui, null, Pi))
            }
          else {
            var Wi;
            null === (Wi = Qi) || void 0 === Wi || Wi.reject(new Gi.r("the core refused the resume: it held no game"))
          }
        },
        ti = ii.onConnection(((ii, ui, Ui) => {
          null === Di ? zi.push([ii, ui, Ui]) : ii === Di && Oi(ui, Ui)
        })),
        Ti = ii.attachSocket(Si);
      if (null === Ti) throw ti(), new Gi.d("the core could not take the room socket", "attach");
      var qi;
      (Di = Ti, mi) && (null === (qi = ei.onAttached) || void 0 === qi || qi.call(ei));
      const gi = mi ? null : new Wi.e((() => {
        var ui, Ui;
        null === (ui = ii.flushNet) || void 0 === ui || ui.call(ii), null === (Ui = Qi) || void 0 === Ui || Ui.reject(new Wi.g(Pi ? "socket" : "socket_unopened"))
      }));
      Si.addEventListener("open", (() => {
        Pi = !0, null === gi || void 0 === gi || gi.socketOpened()
      }), {
        once: !0
      });
      let ri = !1;
      const ki = () => {
        if (ri) return;
        if (ri = !0, ti(), mi && (Si.removeEventListener("close", si), !Yi && !(null !== Ii && void 0 !== Ii && Ii.aborted && (0, Ri.f)(Ii) instanceof Gi.t))) return void(di || ii.closeSocket(Ti));
        Yi && ii.leaveRoom(Ti) || ii.sendRaw(Ti, Gi.m) ? Xi(ei, (() => {
          ii.closeSocket(Ti)
        }), Gi.f) : ii.closeSocket(Ti)
      };
      try {
        await new Promise(((ui, Ui) => {
          const ei = () => {
            var ui;
            mi && (null === (ui = ii.flushNet) || void 0 === ui || ui.call(ii));
            Ui((0, Ri.f)(Ii))
          };
          null === Ii || void 0 === Ii || Ii.addEventListener("abort", ei, {
            once: !0
          }), Qi = {
            resolve: () => {
              null === Ii || void 0 === Ii || Ii.removeEventListener("abort", ei), ui()
            },
            reject: ii => {
              null === Ii || void 0 === Ii || Ii.removeEventListener("abort", ei), Ui(ii)
            }
          };
          for (const [ii, Ri, Wi] of zi.splice(0)) ii === Di && Oi(Ri, Wi)
        })), null === gi || void 0 === gi || gi.answered()
      } catch (ji) {
        throw ki(), ji
      } finally {
        null === gi || void 0 === gi || gi.stop()
      }
      mi && Si.removeEventListener("close", si);
      return {
        conn: Ti,
        seat: Ui,
        leave: ki,
        detach: () => {
          ri = !0, ti()
        },
        endJoinAd: () => !ri && ii.sendRaw(Ti, vi)
      }
    }
    async function zi(ii, ui, Ui) {
      let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      try {
        const Ri = Zi(ii, await (0, Ii.f)(ii, ui, Ui, ei), ei);
        Ri.binaryType = "arraybuffer", await new Promise((ii => {
          const ui = Xi(ei, (() => {
            Ri.close(), ii()
          }), Gi.f);
          Ri.addEventListener("open", (() => {
            Ri.send(Gi.m)
          })), Ri.addEventListener("close", (() => {
            ui(), ii()
          }))
        }))
      } catch (Ri) {
        console.warn("[bloxd-wasm-client] the held seat of a game left while it reconnected couldn't be released", Ri)
      }
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);