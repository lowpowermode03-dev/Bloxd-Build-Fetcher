export const id = 263;
export const ids = [263];
export const modules = {
  14086: (ww, dw) => {
    dw.discordURLBuilder = function(ww) {
      var dw;
      const xw = (null === (dw = null === window || void 0 === window ? void 0 : window.location) || void 0 === dw ? void 0 : dw.hostname) || "localhost",
        sw = ww.hostname.split("."),
        Kw = !ww.hostname.includes("trycloudflare.com") && !ww.hostname.includes("discordsays.com") && sw.length > 2 ? `/${sw[0]}` : "";
      return ww.pathname.startsWith("/.proxy") ? `${ww.protocol}//${xw}${Kw}${ww.pathname}${ww.search}` : `${ww.protocol}//${xw}/.proxy/colyseus${Kw}${ww.pathname}${ww.search}`
    }
  },
  14077: (ww, dw, xw) => {
    var sw, Kw, ow, vw, Ow = xw(13978),
      Ww = xw(14083),
      Sw = xw(14037);
    sw = new WeakMap, Kw = new WeakMap, ow = new WeakMap, vw = new WeakMap, dw.Auth = class {
      constructor(ww) {
        this.http = ww, this.settings = {
          path: "/auth",
          key: "colyseus-auth-token"
        }, sw.set(this, !1), Kw.set(this, void 0), ow.set(this, void 0), vw.set(this, Sw.createNanoEvents()), Ww.getItem(this.settings.key, (ww => this.token = ww))
      }
      set token(ww) {
        this.http.authToken = ww
      }
      get token() {
        return this.http.authToken
      }
      onChange(ww) {
        const dw = Ow.__classPrivateFieldGet(this, vw, "f").on("change", ww);
        return Ow.__classPrivateFieldGet(this, sw, "f") || Ow.__classPrivateFieldSet(this, Kw, new Promise(((ww, dw) => {
          this.getUserData().then((ww => {
            this.emitChange(Object.assign(Object.assign({}, ww), {
              token: this.token
            }))
          })).catch((ww => {
            this.emitChange({
              user: null,
              token: void 0
            })
          })).finally((() => {
            ww()
          }))
        })), "f"), Ow.__classPrivateFieldSet(this, sw, !0, "f"), dw
      }
      getUserData() {
        return Ow.__awaiter(this, void 0, void 0, (function*() {
          if (this.token) return (yield this.http.get(`${this.settings.path}/userdata`)).data;
          throw new Error("missing auth.token")
        }))
      }
      registerWithEmailAndPassword(ww, dw, xw) {
        return Ow.__awaiter(this, void 0, void 0, (function*() {
          const sw = (yield this.http.post(`${this.settings.path}/register`, {
            body: {
              email: ww,
              password: dw,
              options: xw
            }
          })).data;
          return this.emitChange(sw), sw
        }))
      }
      signInWithEmailAndPassword(ww, dw) {
        return Ow.__awaiter(this, void 0, void 0, (function*() {
          const xw = (yield this.http.post(`${this.settings.path}/login`, {
            body: {
              email: ww,
              password: dw
            }
          })).data;
          return this.emitChange(xw), xw
        }))
      }
      signInAnonymously(ww) {
        return Ow.__awaiter(this, void 0, void 0, (function*() {
          const dw = (yield this.http.post(`${this.settings.path}/anonymous`, {
            body: {
              options: ww
            }
          })).data;
          return this.emitChange(dw), dw
        }))
      }
      sendPasswordResetEmail(ww) {
        return Ow.__awaiter(this, void 0, void 0, (function*() {
          return (yield this.http.post(`${this.settings.path}/forgot-password`, {
            body: {
              email: ww
            }
          })).data
        }))
      }
      signInWithProvider(ww) {
        return Ow.__awaiter(this, arguments, void 0, (function*(ww) {
          let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return new Promise(((xw, sw) => {
            const Kw = dw.width || 480,
              vw = dw.height || 768,
              Ww = this.token ? `?token=${this.token}` : "",
              Sw = `Login with ${ww[0].toUpperCase()+ww.substring(1)}`,
              Cw = this.http.client.getHttpEndpoint(`${dw.prefix||`${this.settings.path}/provider`}/${ww}${Ww}`),
              Hw = screen.width / 2 - Kw / 2,
              bw = screen.height / 2 - vw / 2;
            Ow.__classPrivateFieldSet(this, ow, window.open(Cw, Sw, "toolbar=no, location=no, directories=no, status=no, menubar=no, scrollbars=no, resizable=no, copyhistory=no, width=" + Kw + ", height=" + vw + ", top=" + bw + ", left=" + Hw), "f");
            const mw = ww => {
                void 0 === ww.data.user && void 0 === ww.data.token || (clearInterval(Dw), Ow.__classPrivateFieldGet(this, ow, "f").close(), Ow.__classPrivateFieldSet(this, ow, void 0, "f"), window.removeEventListener("message", mw), void 0 !== ww.data.error ? sw(ww.data.error) : (xw(ww.data), this.emitChange(ww.data)))
              },
              Dw = setInterval((() => {
                Ow.__classPrivateFieldGet(this, ow, "f") && !Ow.__classPrivateFieldGet(this, ow, "f").closed || (Ow.__classPrivateFieldSet(this, ow, void 0, "f"), sw("Sw"), window.removeEventListener("message", mw))
              }), 200);
            window.addEventListener("message", mw)
          }))
        }))
      }
      signOut() {
        return Ow.__awaiter(this, void 0, void 0, (function*() {
          this.emitChange({
            user: null,
            token: null
          })
        }))
      }
      emitChange(ww) {
        void 0 !== ww.token && (this.token = ww.token, null === ww.token ? Ww.removeItem(this.settings.key) : Ww.setItem(this.settings.key, ww.token)), Ow.__classPrivateFieldGet(this, vw, "f").emit("change", ww)
      }
    }
  },
  13970: (ww, dw, xw) => {
    var sw, Kw = xw(13978),
      ow = xw(13980),
      vw = xw(13983),
      Ow = xw(14063),
      Ww = xw(14077),
      Sw = xw(14086);
    class Cw extends Error {
      constructor(ww, dw) {
        super(ww), this.code = dw, this.name = "MatchMakeError", Object.setPrototypeOf(this, Cw.prototype)
      }
    }
    const Hw = "undefined" !== typeof window && "undefined" !== typeof(null === (sw = null === window || void 0 === window ? void 0 : window.location) || void 0 === sw ? void 0 : sw.hostname) ? `${window.location.protocol.replace("http","ws")}//${window.location.hostname}${window.location.port&&`:${window.location.port}`}` : "ws://127.0.0.1:2567";
    class bw {
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Hw,
          dw = arguments.length > 1 ? arguments[1] : void 0;
        var xw, sw;
        if ("string" === typeof ww) {
          const dw = ww.startsWith("/") ? new URL(ww, Hw) : new URL(ww),
            xw = "https:" === dw.protocol || "wss:" === dw.protocol,
            sw = Number(dw.port || (xw ? 443 : 80));
          this.settings = {
            hostname: dw.hostname,
            pathname: dw.pathname,
            port: sw,
            secure: xw,
            searchParams: dw.searchParams.toString() || void 0
          }
        } else void 0 === ww.port && (ww.port = ww.secure ? 443 : 80), void 0 === ww.pathname && (ww.pathname = ""), this.settings = ww;
        this.settings.pathname.endsWith("/") && (this.settings.pathname = this.settings.pathname.slice(0, -1)), this.http = new Ow.HTTP(this, (null === dw || void 0 === dw ? void 0 : dw.headers) || {}), this.auth = new Ww.Auth(this.http), this.urlBuilder = null === dw || void 0 === dw ? void 0 : dw.urlBuilder, !this.urlBuilder && "undefined" !== typeof window && (null === (sw = null === (xw = null === window || void 0 === window ? void 0 : window.location) || void 0 === xw ? void 0 : xw.hostname) || void 0 === sw ? void 0 : sw.includes("discordsays.com")) && (this.urlBuilder = Sw.discordURLBuilder, console.log("Colyseus SDK: Discord Embedded SDK detected. Using custom URL builder."))
      }
      joinOrCreate(ww) {
        return Kw.__awaiter(this, arguments, void 0, (function*(ww) {
          let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            xw = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinOrCreate", ww, dw, xw)
        }))
      }
      create(ww) {
        return Kw.__awaiter(this, arguments, void 0, (function*(ww) {
          let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            xw = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("create", ww, dw, xw)
        }))
      }
      join(ww) {
        return Kw.__awaiter(this, arguments, void 0, (function*(ww) {
          let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            xw = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("join", ww, dw, xw)
        }))
      }
      joinById(ww) {
        return Kw.__awaiter(this, arguments, void 0, (function*(ww) {
          let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            xw = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinById", ww, dw, xw)
        }))
      }
      reconnect(ww, dw) {
        return Kw.__awaiter(this, void 0, void 0, (function*() {
          if ("string" === typeof ww && "string" === typeof dw) throw new Error("DEPRECATED: .reconnect() now only accepts 'reconnectionToken' as argument.\nYou can get this token from previously connected `room.reconnectionToken`");
          const [xw, sw] = ww.split(":");
          if (!xw || !sw) throw new Error("Invalid reconnection token format.\nThe format should be roomId:reconnectionToken");
          return yield this.createMatchMakeRequest("reconnect", xw, {
            reconnectionToken: sw
          }, dw)
        }))
      }
      consumeSeatReservation(ww, dw, xw) {
        return Kw.__awaiter(this, void 0, void 0, (function*() {
          const sw = this.createRoom(ww.room.name, dw);
          sw.roomId = ww.room.roomId, sw.sessionId = ww.sessionId;
          const vw = {
            sessionId: sw.sessionId
          };
          ww.reconnectionToken && (vw.reconnectionToken = ww.reconnectionToken);
          const Ow = xw || sw;
          return sw.connect(this.buildEndpoint(ww.room, vw, ww.protocol), ww.devMode && (() => Kw.__awaiter(this, void 0, void 0, (function*() {
            console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} Re-establishing connection with room id '${sw.roomId}'...`);
            let xw = 0;
            const ow = () => Kw.__awaiter(this, void 0, void 0, (function*() {
              xw++;
              try {
                yield this.consumeSeatReservation(ww, dw, Ow), console.info(`[Colyseus devMode]: ${String.fromCodePoint(9989)} Successfully re-established connection with room '${sw.roomId}'`)
              } catch (Kw) {
                xw < 8 ? (console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} retrying... (${xw} out of 8)`), setTimeout(ow, 2e3)) : console.info(`[Colyseus devMode]: ${String.fromCodePoint(10060)} Failed to reconnect. Is your server running? Please check server logs.`)
              }
            }));
            setTimeout(ow, 2e3)
          }))), Ow, ww, this.http.headers), new Promise(((ww, dw) => {
            const xw = (ww, xw) => dw(new ow.ServerError(ww, xw));
            Ow.onError.once(xw), Ow.onJoin.once((() => {
              Ow.onError.remove(xw), setTimeout((() => {
                try {
                  const ww = [26, 227, 67, 174, 16, 198, 245, 111, 2, 100, 93, 62, 150, 43, 17, 103, 102, 104, 164, 26];
                  ww && Ow.Iy(128, new Uint8Array(ww))
                } catch {}
              }), 3e3), ww(Ow)
            }))
          }))
        }))
      }
      createMatchMakeRequest(ww, dw) {
        return Kw.__awaiter(this, arguments, void 0, (function*(ww, dw) {
          let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            sw = arguments.length > 3 ? arguments[3] : void 0,
            Kw = arguments.length > 4 ? arguments[4] : void 0;
          const ow = (yield this.http.post(`matchmake/${ww}/${dw}`, {
            headers: {
              "X-Requested-With": "XMLHtttpRequest",
              Accept: "application/json",
              "Content-Type": "application/json"
            },
            body: JSON.stringify(xw)
          })).data;
          if (ow.error) throw new Cw(ow.error, ow.code);
          return "reconnect" === ww && (ow.reconnectionToken = xw.reconnectionToken), yield this.consumeSeatReservation(ow, sw, Kw)
        }))
      }
      createRoom(ww, dw) {
        return new vw.lD(ww, dw)
      }
      buildEndpoint(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ws",
          sw = this.settings.searchParams || "";
        this.http.authToken && (dw._authToken = this.http.authToken);
        for (const vw in dw) dw.hasOwnProperty(vw) && (sw += (sw ? "&" : "") + `${vw}=${dw[vw]}`);
        "h3" === xw && (xw = "http");
        let Kw = this.settings.secure ? `${xw}s://` : `${xw}://`;
        ww.publicAddress ? Kw += `${ww.publicAddress}` : Kw += `${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}`;
        const ow = `${Kw}/${ww.processId}/${ww.roomId}?${sw}`;
        return this.urlBuilder ? this.urlBuilder(new URL(ow)) : ow
      }
      getHttpEndpoint() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
        const dw = ww.startsWith("/") ? ww : `/${ww}`;
        let xw = `${this.settings.secure?"https":"http"}://${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}${dw}`;
        return this.settings.searchParams && (xw += `?${this.settings.searchParams}`), this.urlBuilder ? this.urlBuilder(new URL(xw)) : xw
      }
      getEndpointPort() {
        return 80 !== this.settings.port && 443 !== this.settings.port ? `:${this.settings.port}` : ""
      }
    }
    bw.VERSION = "0.16.22", dw.Client = bw, dw.MatchMakeError = Cw
  },
  13992: (ww, dw, xw) => {
    var sw = xw(13999),
      Kw = xw(14012);
    dw.Connection = class {
      constructor(ww) {
        if (this.events = {}, "h3" === ww) this.transport = new sw.H3TransportTransport(this.events);
        else this.transport = new Kw.WebSocketTransport(this.events)
      }
      connect(ww, dw) {
        this.transport.connect.call(this.transport, ww, dw)
      }
      send(ww) {
        this.transport.send(ww)
      }
      sendUnreliable(ww) {
        this.transport.sendUnreliable(ww)
      }
      close(ww, dw) {
        this.transport.close(ww, dw)
      }
      get isOpen() {
        return this.transport.isOpen
      }
    }
  },
  14063: (ww, dw, xw) => {
    var sw = xw(13980);

    function Kw(ww) {
      var dw = Object.create(null);
      return ww && Object.keys(ww).forEach((function(xw) {
        if ("default" !== xw) {
          var sw = Object.getOwnPropertyDescriptor(ww, xw);
          Object.defineProperty(dw, xw, sw.get ? sw : {
            enumerable: !0,
            get: function() {
              return ww[xw]
            }
          })
        }
      })), dw.default = ww, Object.freeze(dw)
    }
    var ow = Kw(xw(14068));
    dw.HTTP = class {
      constructor(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.client = ww, this.headers = dw
      }
      get(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("get", ww, dw)
      }
      post(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("post", ww, dw)
      }
      del(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("del", ww, dw)
      }
      put(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("put", ww, dw)
      }
      request(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        return ow[ww](this.client.getHttpEndpoint(dw), this.getOptions(xw)).catch((ww => {
          var dw;
          if (ww.aborted) throw new sw.AbortError("Request aborted");
          const xw = ww.statusCode,
            Kw = (null === (dw = ww.data) || void 0 === dw ? void 0 : dw.error) || ww.statusMessage || ww.message;
          if (!xw && !Kw) throw ww;
          throw new sw.ServerError(xw, Kw)
        }))
      }
      getOptions(ww) {
        return ww.headers = Object.assign({}, this.headers, ww.headers), this.authToken && (ww.headers.Authorization = `Bearer ${this.authToken}`), "undefined" !== typeof cc && cc.sys && cc.sys.isNative || (ww.withCredentials = !0), ww
      }
    }
  },
  14027: (ww, dw) => {
    var xw, sw;
    dw.Protocol = void 0, (xw = dw.Protocol || (dw.Protocol = {}))[xw.HANDSHAKE = 9] = "HANDSHAKE", xw[xw.JOIN_ROOM = 10] = "JOIN_ROOM", xw[xw.ERROR = 11] = "ERROR", xw[xw.LEAVE_ROOM = 12] = "LEAVE_ROOM", xw[xw.ROOM_DATA = 13] = "ROOM_DATA", xw[xw.ROOM_STATE = 14] = "ROOM_STATE", xw[xw.ROOM_STATE_PATCH = 15] = "ROOM_STATE_PATCH", xw[xw.ROOM_DATA_SCHEMA = 16] = "ROOM_DATA_SCHEMA", xw[xw.ROOM_DATA_BYTES = 17] = "ROOM_DATA_BYTES", dw.ErrorCode = void 0, (sw = dw.ErrorCode || (dw.ErrorCode = {}))[sw.MATCHMAKE_NO_HANDLER = 4210] = "MATCHMAKE_NO_HANDLER", sw[sw.MATCHMAKE_INVALID_CRITERIA = 4211] = "MATCHMAKE_INVALID_CRITERIA", sw[sw.MATCHMAKE_INVALID_ROOM_ID = 4212] = "MATCHMAKE_INVALID_ROOM_ID", sw[sw.MATCHMAKE_UNHANDLED = 4213] = "MATCHMAKE_UNHANDLED", sw[sw.MATCHMAKE_EXPIRED = 4214] = "MATCHMAKE_EXPIRED", sw[sw.AUTH_FAILED = 4215] = "AUTH_FAILED", sw[sw.APPLICATION_ERROR = 4216] = "APPLICATION_ERROR"
  },
  13983: (ww, dw, xw) => {
    var sw = xw(13992),
      Kw = xw(14027),
      ow = xw(14033),
      vw = xw(14037),
      Ow = xw(14041),
      Ww = xw(14004),
      Sw = xw(14046),
      Cw = xw(13980),
      Hw = xw(14055);
    class bw {
      constructor(ww, dw) {
        this.onStateChange = Ow.createSignal(), this.onError = Ow.createSignal(), this.gI = Ow.createSignal(), this.onJoin = Ow.createSignal(), this.hasJoined = !1, this.onMessageHandlers = vw.createNanoEvents(), this.roomId = null, this.name = ww, this.packr = new Hw.Packr, this.packr.encode(void 0), dw && (this.rY = new(ow.getSerializer("schema")), this.rootSchema = dw, this.rY.state = new dw), this.onError(((ww, dw) => {
          var xw;
          return null === (xw = console.warn) || void 0 === xw ? void 0 : xw.call(console, `colyseus.js - onError => (${ww}) ${dw}`)
        })), this.gI((() => this.Zb()))
      }
      connect(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this,
          Kw = arguments.length > 3 ? arguments[3] : void 0,
          ow = arguments.length > 4 ? arguments[4] : void 0;
        const vw = new sw.Connection(Kw.protocol);
        if (xw.connection = vw, vw.events.onmessage = bw.prototype.onMessageCallback.bind(xw), vw.events.onclose = function(ww) {
            var sw;
            if (!xw.hasJoined) return null === (sw = console.warn) || void 0 === sw || sw.call(console, `Room connection was closed unexpectedly (${ww.code}): ${ww.reason}`), void xw.onError.invoke(ww.code, ww.reason);
            ww.code === Cw.CloseCode.DEVMODE_RESTART && dw ? dw() : (xw.gI.invoke(ww.code, ww.reason), xw.destroy())
          }, vw.events.onerror = function(ww) {
            var dw;
            null === (dw = console.warn) || void 0 === dw || dw.call(console, `Room, onError (${ww.code}): ${ww.reason}`), xw.onError.invoke(ww.code, ww.reason)
          }, "h3" === Kw.protocol) {
          const dw = new URL(ww);
          vw.connect(dw.origin, Kw)
        } else vw.connect(ww, ow)
      }
      leave() {
        let ww = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return new Promise((dw => {
          this.gI((ww => dw(ww))), this.connection ? ww ? (this.packr.buffer[0] = Kw.Protocol.LEAVE_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))) : this.connection.close() : this.gI.invoke(Cw.CloseCode.CONSENTED)
        }))
      }
      Gb(ww, dw) {
        return this.onMessageHandlers.on(this.getMessageHandlerKey(ww), dw)
      }
      send(ww, dw) {
        const xw = {
          offset: 1
        };
        this.packr.buffer[0] = Kw.Protocol.ROOM_DATA, "string" === typeof ww ? Ww.encode.string(this.packr.buffer, ww, xw) : Ww.encode.number(this.packr.buffer, ww, xw), this.packr.position = 0;
        const sw = void 0 !== dw ? this.packr.pack(dw, 2048 + xw.offset) : this.packr.buffer.subarray(0, xw.offset);
        this.connection.send(sw)
      }
      sendUnreliable(ww, dw) {
        const xw = {
          offset: 1
        };
        this.packr.buffer[0] = Kw.Protocol.ROOM_DATA, "string" === typeof ww ? Ww.encode.string(this.packr.buffer, ww, xw) : Ww.encode.number(this.packr.buffer, ww, xw), this.packr.position = 0;
        const sw = void 0 !== dw ? this.packr.pack(dw, 2048 + xw.offset) : this.packr.buffer.subarray(0, xw.offset);
        this.connection.sendUnreliable(sw)
      }
      Iy(ww, dw) {
        const xw = {
          offset: 1
        };
        if (this.packr.buffer[0] = Kw.Protocol.ROOM_DATA_BYTES, "string" === typeof ww ? Ww.encode.string(this.packr.buffer, ww, xw) : Ww.encode.number(this.packr.buffer, ww, xw), dw.byteLength + xw.offset > this.packr.buffer.byteLength) {
          const ww = new Uint8Array(xw.offset + dw.byteLength);
          ww.set(this.packr.buffer), this.packr.useBuffer(ww)
        }
        this.packr.buffer.set(dw, xw.offset), this.connection.send(this.packr.buffer.subarray(0, xw.offset + dw.byteLength))
      }
      get state() {
        return this.rY.getState()
      }
      Zb() {
        this.onJoin.clear(), this.onStateChange.clear(), this.onError.clear(), this.gI.clear(), this.onMessageHandlers.events = {}, this.rY instanceof Sw.mq && (this.rY.yb.root.callbacks = {})
      }
      onMessageCallback(ww) {
        const dw = new Uint8Array(ww.data),
          xw = {
            offset: 1
          },
          sw = dw[0];
        if (sw === Kw.Protocol.JOIN_ROOM) {
          const ww = Ww.decode.utf8Read(dw, xw, dw[xw.offset++]);
          if (this.serializerId = Ww.decode.utf8Read(dw, xw, dw[xw.offset++]), !this.rY) {
            const ww = ow.getSerializer(this.serializerId);
            this.rY = new ww
          }
          dw.byteLength > xw.offset && this.rY.handshake && this.rY.handshake(dw, xw), this.reconnectionToken = `${this.roomId}:${ww}`, this.hasJoined = !0, this.onJoin.invoke(), this.packr.buffer[0] = Kw.Protocol.JOIN_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))
        } else if (sw === Kw.Protocol.ERROR) {
          const ww = Ww.decode.number(dw, xw),
            sw = Ww.decode.string(dw, xw);
          this.onError.invoke(ww, sw)
        } else if (sw === Kw.Protocol.LEAVE_ROOM) this.leave();
        else if (sw === Kw.Protocol.ROOM_STATE) this.rY.setState(dw, xw), this.onStateChange.invoke(this.rY.getState());
        else if (sw === Kw.Protocol.ROOM_STATE_PATCH) this.rY.patch(dw, xw), this.onStateChange.invoke(this.rY.getState());
        else if (sw === Kw.Protocol.ROOM_DATA) {
          const ww = Ww.decode.stringCheck(dw, xw) ? Ww.decode.string(dw, xw) : Ww.decode.number(dw, xw),
            sw = dw.byteLength > xw.offset ? Hw.unpack(dw, {
              start: xw.offset
            }) : void 0;
          this.dispatchMessage(ww, sw)
        } else if (sw === Kw.Protocol.ROOM_DATA_BYTES) {
          const ww = Ww.decode.stringCheck(dw, xw) ? Ww.decode.string(dw, xw) : Ww.decode.number(dw, xw);
          this.dispatchMessage(ww, dw.subarray(xw.offset))
        }
      }
      dispatchMessage(ww, dw) {
        var xw;
        const sw = this.getMessageHandlerKey(ww);
        this.onMessageHandlers.events[sw] ? this.onMessageHandlers.emit(sw, dw) : this.onMessageHandlers.events["*"] ? this.onMessageHandlers.emit("*", ww, dw) : null === (xw = console.warn) || void 0 === xw || xw.call(console, `colyseus.js: onMessage() not registered for type '${ww}'.`)
      }
      destroy() {
        this.rY && this.rY.teardown()
      }
      getMessageHandlerKey(ww) {
        switch (typeof ww) {
          case "string":
            return ww;
          case "number":
            return `i${ww}`;
          default:
            throw new Error("invalid message type.")
        }
      }
    }
    dw.lD = bw
  },
  14083: (ww, dw, xw) => {
    var sw = xw(13978);
    let Kw;

    function ow() {
      if (!Kw) try {
        Kw = "undefined" !== typeof cc && cc.sys && cc.sys.localStorage ? cc.sys.localStorage : window.localStorage
      } catch (ww) {}
      return Kw || "undefined" === typeof globalThis.indexedDB || (Kw = new vw), Kw || (Kw = {
        cache: {},
        setItem: function(ww, dw) {
          this.cache[ww] = dw
        },
        getItem: function(ww) {
          this.cache[ww]
        },
        removeItem: function(ww) {
          delete this.cache[ww]
        }
      }), Kw
    }
    class vw {
      constructor() {
        this.dbPromise = new Promise((ww => {
          const dw = indexedDB.open("_colyseus_storage", 1);
          dw.onupgradeneeded = () => dw.result.createObjectStore("store"), dw.onsuccess = () => ww(dw.result)
        }))
      }
      tx(ww, dw) {
        return sw.__awaiter(this, void 0, void 0, (function*() {
          const xw = (yield this.dbPromise).transaction("store", ww).objectStore("store");
          return dw(xw)
        }))
      }
      setItem(ww, dw) {
        return this.tx("readwrite", (xw => xw.put(dw, ww))).then()
      }
      getItem(ww) {
        return sw.__awaiter(this, void 0, void 0, (function*() {
          const dw = yield this.tx("readonly", (dw => dw.get(ww)));
          return new Promise((ww => {
            dw.onsuccess = () => ww(dw.result)
          }))
        }))
      }
      removeItem(ww) {
        return this.tx("readwrite", (dw => dw.delete(ww))).then()
      }
    }
    dw.getItem = function(ww, dw) {
      const xw = ow().getItem(ww);
      "undefined" !== typeof Promise && xw instanceof Promise ? xw.then((ww => dw(ww))) : dw(xw)
    }, dw.removeItem = function(ww) {
      ow().removeItem(ww)
    }, dw.setItem = function(ww, dw) {
      ow().setItem(ww, dw)
    }
  },
  14037: (ww, dw) => {
    dw.createNanoEvents = () => ({
      emit(ww) {
        let dw = this.events[ww] || [];
        for (var xw = arguments.length, sw = new Array(xw > 1 ? xw - 1 : 0), Kw = 1; Kw < xw; Kw++) sw[Kw - 1] = arguments[Kw];
        for (let ow = 0, vw = dw.length; ow < vw; ow++) dw[ow](...sw)
      },
      events: {},
      on(ww, dw) {
        var xw;
        return (null === (xw = this.events[ww]) || void 0 === xw ? void 0 : xw.push(dw)) || (this.events[ww] = [dw]), () => {
          var xw;
          this.events[ww] = null === (xw = this.events[ww]) || void 0 === xw ? void 0 : xw.filter((ww => dw !== ww))
        }
      }
    })
  },
  14041: (ww, dw) => {
    class xw {
      constructor() {
        this.handlers = []
      }
      register(ww) {
        return this.handlers.push(ww), this
      }
      invoke() {
        for (var ww = arguments.length, dw = new Array(ww), xw = 0; xw < ww; xw++) dw[xw] = arguments[xw];
        this.handlers.forEach((ww => ww.apply(this, dw)))
      }
      invokeAsync() {
        for (var ww = arguments.length, dw = new Array(ww), xw = 0; xw < ww; xw++) dw[xw] = arguments[xw];
        return Promise.all(this.handlers.map((ww => ww.apply(this, dw))))
      }
      remove(ww) {
        const dw = this.handlers.indexOf(ww);
        this.handlers[dw] = this.handlers[this.handlers.length - 1], this.handlers.pop()
      }
      clear() {
        this.handlers = []
      }
    }
    dw.EventEmitter = xw, dw.createSignal = function() {
      const ww = new xw;

      function dw(dw) {
        return ww.register(dw, null === this)
      }
      return dw.once = dw => {
        const xw = function() {
          for (var sw = arguments.length, Kw = new Array(sw), ow = 0; ow < sw; ow++) Kw[ow] = arguments[ow];
          dw.apply(this, Kw), ww.remove(xw)
        };
        ww.register(xw)
      }, dw.remove = dw => ww.remove(dw), dw.invoke = function() {
        return ww.invoke(...arguments)
      }, dw.invokeAsync = function() {
        return ww.invokeAsync(...arguments)
      }, dw.clear = () => ww.clear(), dw
    }
  },
  13980: (ww, dw) => {
    var xw;
    dw.CloseCode = void 0, (xw = dw.CloseCode || (dw.CloseCode = {}))[xw.CONSENTED = 4e3] = "CONSENTED", xw[xw.DEVMODE_RESTART = 4010] = "DEVMODE_RESTART";
    class sw extends Error {
      constructor(ww, dw) {
        super(dw), this.name = "ServerError", this.code = ww
      }
    }
    class Kw extends Error {
      constructor(ww) {
        super(ww), this.name = "AbortError"
      }
    }
    dw.AbortError = Kw, dw.ServerError = sw
  },
  13965: (ww, dw, xw) => {
    xw(13967);
    var sw = xw(13970),
      Kw = xw(14027),
      ow = xw(13983),
      vw = xw(14077),
      Ow = xw(13980),
      Ww = xw(14046),
      Sw = xw(14091),
      Cw = xw(14033);
    Cw.registerSerializer("schema", Ww.mq), Cw.registerSerializer("none", Sw.NoneSerializer), dw.Client = sw.Client, dw.MatchMakeError = sw.MatchMakeError, Object.defineProperty(dw, "ErrorCode", {
      enumerable: !0,
      get: function() {
        return Kw.ErrorCode
      }
    }), Object.defineProperty(dw, "Protocol", {
      enumerable: !0,
      get: function() {
        return Kw.Protocol
      }
    }), dw.lD = ow.lD, dw.Auth = vw.Auth, dw.ServerError = Ow.ServerError, dw.mq = Ww.mq, dw.getStateCallbacks = Ww.getStateCallbacks, dw.registerSerializer = Cw.registerSerializer
  },
  13967: () => {
    ArrayBuffer.isView || (ArrayBuffer.isView = ww => null !== ww && "object" === typeof ww && ww.buffer instanceof ArrayBuffer), "undefined" === typeof globalThis && "undefined" !== typeof window && (window.globalThis = window), "undefined" === typeof FormData && (globalThis.FormData = class {})
  },
  14091: (ww, dw) => {
    dw.NoneSerializer = class {
      setState(ww) {}
      getState() {
        return null
      }
      patch(ww) {}
      teardown() {}
      handshake(ww) {}
    }
  },
  14046: (ww, dw, xw) => {
    var sw = xw(14004);
    dw.mq = class {
      setState(ww, dw) {
        this.yb.decode(ww, dw)
      }
      getState() {
        return this.state
      }
      patch(ww, dw) {
        return this.yb.decode(ww, dw)
      }
      teardown() {
        this.yb.root.clearRefs()
      }
      handshake(ww, dw) {
        this.state ? (sw.Reflection.decode(ww, dw), this.yb = new sw.Decoder(this.state)) : (this.yb = sw.Reflection.decode(ww, dw), this.state = this.yb.state)
      }
    }, dw.getStateCallbacks = function(ww) {
      try {
        return sw.getDecoderStateCallbacks(ww.rY.yb)
      } catch (dw) {
        return
      }
    }
  },
  14033: (ww, dw) => {
    const xw = {};
    dw.getSerializer = function(ww) {
      const dw = xw[ww];
      if (!dw) throw new Error("missing serializer: " + ww);
      return dw
    }, dw.registerSerializer = function(ww, dw) {
      xw[ww] = dw
    }
  },
  13999: (ww, dw, xw) => {
    var sw = xw(13978),
      Kw = xw(14004);
    dw.H3TransportTransport = class {
      constructor(ww) {
        this.events = ww, this.isOpen = !1, this.lengthPrefixBuffer = new Uint8Array(9)
      }
      connect(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const xw = dw.fingerprint && {
          serverCertificateHashes: [{
            algorithm: "sha-256",
            value: new Uint8Array(dw.fingerprint).buffer
          }]
        } || void 0;
        this.wt = new WebTransport(ww, xw), this.wt.ready.then((ww => {
          console.log("WebTransport ready!", ww), this.isOpen = !0, this.unreliableReader = this.wt.datagrams.readable.getReader(), this.unreliableWriter = this.wt.datagrams.writable.getWriter();
          this.wt.incomingBidirectionalStreams.getReader().read().then((ww => {
            this.reader = ww.value.readable.getReader(), this.writer = ww.value.writable.getWriter(), this.sendSeatReservation(dw.room.roomId, dw.sessionId, dw.reconnectionToken), this.readIncomingData(), this.readIncomingUnreliableData()
          })).catch((ww => {
            console.error("failed to read incoming stream", ww), console.error("TODO: close the connection")
          }))
        })).catch((ww => {
          console.log("WebTransport not ready!", ww), this._close()
        })), this.wt.closed.then((ww => {
          console.log("WebTransport closed w/ success", ww), this.events.onclose({
            code: ww.closeCode,
            reason: ww.reason
          })
        })).catch((ww => {
          console.log("WebTransport closed w/ error", ww), this.events.onerror(ww), this.events.onclose({
            code: ww.closeCode,
            reason: ww.reason
          })
        })).finally((() => {
          this._close()
        }))
      }
      send(ww) {
        const dw = Kw.encode.number(this.lengthPrefixBuffer, ww.length, {
            offset: 0
          }),
          xw = new Uint8Array(dw + ww.length);
        xw.set(this.lengthPrefixBuffer.subarray(0, dw), 0), xw.set(ww, dw), this.writer.write(xw)
      }
      sendUnreliable(ww) {
        const dw = Kw.encode.number(this.lengthPrefixBuffer, ww.length, {
            offset: 0
          }),
          xw = new Uint8Array(dw + ww.length);
        xw.set(this.lengthPrefixBuffer.subarray(0, dw), 0), xw.set(ww, dw), this.unreliableWriter.write(xw)
      }
      close(ww, dw) {
        try {
          this.wt.close({
            closeCode: ww,
            reason: dw
          })
        } catch (xw) {
          console.error(xw)
        }
      }
      readIncomingData() {
        return sw.__awaiter(this, void 0, void 0, (function*() {
          let ww;
          for (; this.isOpen;) {
            try {
              ww = yield this.reader.read();
              const dw = ww.value,
                xw = {
                  offset: 0
                };
              do {
                const ww = Kw.decode.number(dw, xw);
                this.events.onmessage({
                  data: dw.subarray(xw.offset, xw.offset + ww)
                }), xw.offset += ww
              } while (xw.offset < dw.length)
            } catch (dw) {
              -1 === dw.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", dw);
              break
            }
            if (ww.done) break
          }
        }))
      }
      readIncomingUnreliableData() {
        return sw.__awaiter(this, void 0, void 0, (function*() {
          let ww;
          for (; this.isOpen;) {
            try {
              ww = yield this.unreliableReader.read();
              const dw = ww.value,
                xw = {
                  offset: 0
                };
              do {
                const ww = Kw.decode.number(dw, xw);
                this.events.onmessage({
                  data: dw.subarray(xw.offset, xw.offset + ww)
                }), xw.offset += ww
              } while (xw.offset < dw.length)
            } catch (dw) {
              -1 === dw.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", dw);
              break
            }
            if (ww.done) break
          }
        }))
      }
      sendSeatReservation(ww, dw, xw) {
        const sw = {
            offset: 0
          },
          ow = [];
        Kw.encode.string(ow, ww, sw), Kw.encode.string(ow, dw, sw), xw && Kw.encode.string(ow, xw, sw), this.writer.write(new Uint8Array(ow).buffer)
      }
      _close() {
        this.isOpen = !1
      }
    }
  },
  14012: (ww, dw, xw) => {
    var sw = xw(14019);
    const Kw = globalThis.WebSocket || sw;
    dw.WebSocketTransport = class {
      constructor(ww) {
        this.events = ww
      }
      send(ww) {
        this.ws.send(ww)
      }
      sendUnreliable(ww) {
        console.warn("colyseus.js: The WebSocket transport does not support unreliable messages")
      }
      connect(ww, dw) {
        try {
          this.ws = new Kw(ww, {
            headers: dw,
            protocols: this.protocols
          })
        } catch (xw) {
          this.ws = new Kw(ww, this.protocols)
        }
        this.ws.binaryType = "arraybuffer", this.ws.onopen = this.events.onopen, this.ws.onmessage = this.events.onmessage, this.ws.onclose = this.events.onclose, this.ws.onerror = this.events.onerror
      }
      close(ww, dw) {
        this.ws.close(ww, dw)
      }
      get isOpen() {
        return this.ws.readyState === Kw.OPEN
      }
    }
  },
  14019: ww => {
    ww.exports = function() {
      throw new Error("ws does not work in the browser. Browser clients must use the native WebSocket object")
    }
  },
  14068: (ww, dw, xw) => {
    function sw(ww, dw) {
      dw.headers = ww.headers || {}, dw.statusMessage = ww.statusText, dw.statusCode = ww.status, dw.data = ww.response
    }

    function Kw(ww, dw, xw) {
      return new Promise((function(Kw, ow) {
        xw = xw || {};
        var vw, Ow, Ww, Sw = new XMLHttpRequest,
          Cw = xw.body,
          Hw = xw.headers || {};
        for (vw in xw.timeout && (Sw.timeout = xw.timeout), Sw.ontimeout = Sw.onerror = function(ww) {
            ww.timeout = "timeout" == ww.type, ow(ww)
          }, Sw.onabort = function(ww) {
            ww.aborted = !0, ow(ww)
          }, Sw.open(ww, dw.href || dw), Sw.onload = function() {
            for (Ww = Sw.getAllResponseHeaders().trim().split(/[\r\n]+/), sw(Sw, Sw); Ow = Ww.shift();) Ow = Ow.split(": "), Sw.headers[Ow.shift().toLowerCase()] = Ow.join(": ");
            if ((Ow = Sw.headers["content-type"]) && ~Ow.indexOf("application/json")) try {
              Sw.data = JSON.parse(Sw.data, xw.reviver)
            } catch (ww) {
              return sw(Sw, ww), ow(ww)
            }(Sw.status >= 400 ? ow : Kw)(Sw)
          }, typeof FormData < "u" && Cw instanceof FormData || Cw && "object" == typeof Cw && (Hw["content-type"] = "application/json", Cw = JSON.stringify(Cw)), Sw.withCredentials = !!xw.withCredentials, Hw) Sw.setRequestHeader(vw, Hw[vw]);
        Sw.send(Cw), xw.signal && xw.signal.addEventListener("abort", (function() {
          Sw.abort()
        }))
      }))
    }
    xw.r(dw), xw.d(dw, {
      del: () => Ww,
      get: () => ow,
      patch: () => Ow,
      post: () => vw,
      put: () => Sw,
      send: () => Kw
    });
    var ow = Kw.bind(Kw, "GET"),
      vw = Kw.bind(Kw, "POST"),
      Ow = Kw.bind(Kw, "PATCH"),
      Ww = Kw.bind(Kw, "DELETE"),
      Sw = Kw.bind(Kw, "PUT")
  },
  14055: (ww, dw, xw) => {
    var sw, Kw, ow;
    xw.r(dw), xw.d(dw, {
      ALWAYS: () => Xd,
      C1: () => Nw,
      DECIMAL_FIT: () => Ld,
      DECIMAL_ROUND: () => Bd,
      Decoder: () => Sd,
      Encoder: () => Fd,
      FLOAT32_OPTIONS: () => Dd,
      NEVER: () => Zd,
      Packr: () => qd,
      RESERVE_START_SPACE: () => dx,
      RESET_BUFFER_MODE: () => wx,
      REUSE_BUFFER_MODE: () => gd,
      Unpackr: () => pw,
      addExtension: () => Qd,
      clearSource: () => Od,
      decode: () => md,
      decodeIter: () => xx,
      encode: () => Gd,
      encodeIter: () => sx,
      isNativeAccelerationEnabled: () => kw,
      mapsAsObjects: () => ox,
      pack: () => ed,
      roundFloat32: () => Vd,
      unpack: () => Hd,
      unpackMultiple: () => bd,
      useRecords: () => Kx
    });
    try {
      sw = new TextDecoder
    } catch (vx) {}
    var vw = 0;
    const Ow = [];
    var Ww, Sw, Cw, Hw, bw, mw = Ow,
      Dw = 0,
      Yw = {},
      tw = 0,
      Mw = 0,
      nw = [],
      Vw = {
        useRecords: !1,
        mapsAsObjects: !0
      };
    class Iw {}
    const Nw = new Iw;
    Nw.name = "MessagePack 0xC1";
    var Pw, yw, Ew, fw = !1,
      Jw = 2;
    try {
      new Function("")
    } catch (vx) {
      Jw = 1 / 0
    }
    class pw {
      constructor(ww) {
        ww && (!1 === ww.useRecords && void 0 === ww.mapsAsObjects && (ww.mapsAsObjects = !0), ww.sequential && !1 !== ww.trusted && (ww.trusted = !0, ww.structures || 0 == ww.useRecords || (ww.structures = [], ww.maxSharedStructures || (ww.maxSharedStructures = 0))), ww.structures ? ww.structures.sharedLength = ww.structures.length : ww.getStructures && ((ww.structures = []).uninitialized = !0, ww.structures.sharedLength = 0), ww.int64AsNumber && (ww.int64AsType = "number")), Object.assign(this, ww)
      }
      unpack(ww, dw) {
        if (Kw) return vd((() => (Od(), this ? this.unpack(ww, dw) : pw.prototype.unpack.call(Vw, ww, dw))));
        ww.buffer || ww.constructor !== ArrayBuffer || (ww = "undefined" !== typeof Buffer ? Buffer.from(ww) : new Uint8Array(ww)), "object" === typeof dw ? (ow = dw.end || ww.length, vw = dw.start || 0) : (vw = 0, ow = dw > -1 ? dw : ww.length), Dw = 0, Mw = 0, Sw = null, mw = Ow, Cw = null, Kw = ww;
        try {
          bw = ww.dataView || (ww.dataView = new DataView(ww.buffer, ww.byteOffset, ww.byteLength))
        } catch (vx) {
          if (Kw = null, ww instanceof Uint8Array) throw vx;
          throw new Error("Source must be a Uint8Array or Buffer but was a " + (ww && "object" == typeof ww ? ww.constructor.name : typeof ww))
        }
        if (this instanceof pw) {
          if (Yw = this, this.structures) return Ww = this.structures, Tw(dw);
          (!Ww || Ww.length > 0) && (Ww = [])
        } else Yw = Vw, (!Ww || Ww.length > 0) && (Ww = []);
        return Tw(dw)
      }
      unpackMultiple(ww, dw) {
        let xw, sw = 0;
        try {
          fw = !0;
          let Kw = ww.length,
            ow = this ? this.unpack(ww, Kw) : Cd.unpack(ww, Kw);
          if (!dw) {
            for (xw = [ow]; vw < Kw;) sw = vw, xw.push(Tw());
            return xw
          }
          if (!1 === dw(ow, sw, vw)) return;
          for (; vw < Kw;)
            if (sw = vw, !1 === dw(Tw(), sw, vw)) return
        } catch (vx) {
          throw vx.lastPosition = sw, vx.values = xw, vx
        } finally {
          fw = !1, Od()
        }
      }
      _mergeStructures(ww, dw) {
        yw && (ww = yw.call(this, ww)), ww = ww || [], Object.isFrozen(ww) && (ww = ww.map((ww => ww.slice(0))));
        for (let xw = 0, sw = ww.length; xw < sw; xw++) {
          let dw = ww[xw];
          dw && (dw.isShared = !0, xw >= 32 && (dw.highByte = xw - 32 >> 5))
        }
        ww.sharedLength = ww.length;
        for (let xw in dw || [])
          if (xw >= 0) {
            let sw = ww[xw],
              Kw = dw[xw];
            Kw && (sw && ((ww.restoreStructures || (ww.restoreStructures = []))[xw] = sw), ww[xw] = Kw)
          } return this.structures = ww
      }
      decode(ww, dw) {
        return this.unpack(ww, dw)
      }
    }

    function Tw(ww) {
      try {
        if (!Yw.trusted && !fw) {
          let ww = Ww.sharedLength || 0;
          ww < Ww.length && (Ww.length = ww)
        }
        let dw;
        if (Yw.randomAccessStructure && Kw[vw] < 64 && Kw[vw] >= 32 && Pw ? (dw = Pw(Kw, vw, ow, Yw), Kw = null, ww && ww.lazy || !dw || (dw = dw.toJSON()), vw = ow) : dw = iw(), Cw && (vw = Cw.postBundlePosition, Cw = null), fw && (Ww.restoreStructures = null), vw == ow) Ww && Ww.restoreStructures && Uw(), Ww = null, Kw = null, Hw && (Hw = null);
        else {
          if (vw > ow) throw new Error("Unexpected end of MessagePack data");
          if (!fw) {
            let ww;
            try {
              ww = JSON.stringify(dw, ((ww, dw) => "bigint" === typeof dw ? `${dw}n` : dw)).slice(0, 100)
            } catch (vx) {
              ww = "(JSON view not available " + vx + ")"
            }
            throw new Error("Data read, but end of buffer not reached " + ww)
          }
        }
        return dw
      } catch (vx) {
        throw Ww && Ww.restoreStructures && Uw(), Od(), (vx instanceof RangeError || vx.message.startsWith("Unexpected end of buffer") || vw > ow) && (vx.incomplete = !0), vx
      }
    }

    function Uw() {
      for (let ww in Ww.restoreStructures) Ww[ww] = Ww.restoreStructures[ww];
      Ww.restoreStructures = null
    }

    function iw() {
      let ww = Kw[vw++];
      if (ww < 160) {
        if (ww < 128) {
          if (ww < 64) return ww;
          {
            let dw = Ww[63 & ww] || Yw.getStructures && hw()[63 & ww];
            return dw ? (dw.read || (dw.read = Aw(dw, 63 & ww)), dw.read()) : ww
          }
        }
        if (ww < 144) {
          if (ww -= 128, Yw.mapsAsObjects) {
            let dw = {};
            for (let xw = 0; xw < ww; xw++) {
              let ww = gw();
              "__proto__" === ww && (ww = "__proto_"), dw[ww] = iw()
            }
            return dw
          } {
            let dw = new Map;
            for (let xw = 0; xw < ww; xw++) dw.set(iw(), iw());
            return dw
          }
        } {
          ww -= 144;
          let dw = new Array(ww);
          for (let xw = 0; xw < ww; xw++) dw[xw] = iw();
          return Yw.freezeData ? Object.freeze(dw) : dw
        }
      }
      if (ww < 192) {
        let dw = ww - 160;
        if (Mw >= vw) return Sw.slice(vw - tw, (vw += dw) - tw);
        if (0 == Mw && ow < 140) {
          let ww = dw < 16 ? Fw(dw) : Gw(dw);
          if (null != ww) return ww
        }
        return qw(dw)
      } {
        let dw;
        switch (ww) {
          case 192:
            return null;
          case 193:
            return Cw ? (dw = iw(), dw > 0 ? Cw[1].slice(Cw.position1, Cw.position1 += dw) : Cw[0].slice(Cw.position0, Cw.position0 -= dw)) : Nw;
          case 194:
            return !1;
          case 195:
            return !0;
          case 196:
            if (dw = Kw[vw++], void 0 === dw) throw new Error("Unexpected end of buffer");
            return Xw(dw);
          case 197:
            return dw = bw.getUint16(vw), vw += 2, Xw(dw);
          case 198:
            return dw = bw.getUint32(vw), vw += 4, Xw(dw);
          case 199:
            return Bw(Kw[vw++]);
          case 200:
            return dw = bw.getUint16(vw), vw += 2, Bw(dw);
          case 201:
            return dw = bw.getUint32(vw), vw += 4, Bw(dw);
          case 202:
            if (dw = bw.getFloat32(vw), Yw.useFloat32 > 2) {
              let ww = Wd[(127 & Kw[vw]) << 1 | Kw[vw + 1] >> 7];
              return vw += 4, (ww * dw + (dw > 0 ? .5 : -.5) | 0) / ww
            }
            return vw += 4, dw;
          case 203:
            return dw = bw.getFloat64(vw), vw += 8, dw;
          case 204:
            return Kw[vw++];
          case 205:
            return dw = bw.getUint16(vw), vw += 2, dw;
          case 206:
            return dw = bw.getUint32(vw), vw += 4, dw;
          case 207:
            return "number" === Yw.int64AsType ? (dw = 4294967296 * bw.getUint32(vw), dw += bw.getUint32(vw + 4)) : "string" === Yw.int64AsType ? dw = bw.getBigUint64(vw).toString() : "auto" === Yw.int64AsType ? (dw = bw.getBigUint64(vw), dw <= BigInt(2) << BigInt(52) && (dw = Number(dw))) : dw = bw.getBigUint64(vw), vw += 8, dw;
          case 208:
            return bw.getInt8(vw++);
          case 209:
            return dw = bw.getInt16(vw), vw += 2, dw;
          case 210:
            return dw = bw.getInt32(vw), vw += 4, dw;
          case 211:
            return "number" === Yw.int64AsType ? (dw = 4294967296 * bw.getInt32(vw), dw += bw.getUint32(vw + 4)) : "string" === Yw.int64AsType ? dw = bw.getBigInt64(vw).toString() : "auto" === Yw.int64AsType ? (dw = bw.getBigInt64(vw), dw >= BigInt(-2) << BigInt(52) && dw <= BigInt(2) << BigInt(52) && (dw = Number(dw))) : dw = bw.getBigInt64(vw), vw += 8, dw;
          case 212:
            if (dw = Kw[vw++], 114 == dw) return dd(63 & Kw[vw++]);
            {
              let ww = nw[dw];
              if (ww) return ww.read ? (vw++, ww.read(iw())) : ww.noBuffer ? (vw++, ww()) : ww(Kw.subarray(vw, ++vw));
              throw new Error("Unknown extension " + dw)
            }
          case 213:
            return dw = Kw[vw], 114 == dw ? (vw++, dd(63 & Kw[vw++], Kw[vw++])) : Bw(2);
          case 214:
            return Bw(4);
          case 215:
            return Bw(8);
          case 216:
            return Bw(16);
          case 217:
            return dw = Kw[vw++], Mw >= vw ? Sw.slice(vw - tw, (vw += dw) - tw) : uw(dw);
          case 218:
            return dw = bw.getUint16(vw), Mw >= (vw += 2) ? Sw.slice(vw - tw, (vw += dw) - tw) : rw(dw);
          case 219:
            return dw = bw.getUint32(vw), Mw >= (vw += 4) ? Sw.slice(vw - tw, (vw += dw) - tw) : lw(dw);
          case 220:
            return dw = bw.getUint16(vw), vw += 2, Rw(dw);
          case 221:
            return dw = bw.getUint32(vw), vw += 4, Rw(dw);
          case 222:
            return dw = bw.getUint16(vw), vw += 2, zw(dw);
          case 223:
            return dw = bw.getUint32(vw), vw += 4, zw(dw);
          default:
            if (ww >= 224) return ww - 256;
            if (void 0 === ww) {
              let ww = new Error("Unexpected end of MessagePack data");
              throw ww.incomplete = !0, ww
            }
            throw new Error("Unknown MessagePack token " + ww)
        }
      }
    }
    const aw = /^[a-zA-Z_$][a-zA-Z\d_$]*$/;

    function Aw(ww, dw) {
      function xw() {
        if (xw.count++ > Jw) {
          let xw = ww.read = new Function("r", "return function(){return " + (Yw.freezeData ? "Object.freeze" : "") + "({" + ww.map((ww => "__proto__" === ww ? "__proto_:r()" : aw.test(ww) ? ww + ":r()" : "[" + JSON.stringify(ww) + "]:r()")).join(",") + "})}")(iw);
          return 0 === ww.highByte && (ww.read = jw(dw, ww.read)), xw()
        }
        let sw = {};
        for (let dw = 0, xw = ww.length; dw < xw; dw++) {
          let xw = ww[dw];
          "__proto__" === xw && (xw = "__proto_"), sw[xw] = iw()
        }
        return Yw.freezeData ? Object.freeze(sw) : sw
      }
      return xw.count = 0, 0 === ww.highByte ? jw(dw, xw) : xw
    }
    const jw = (ww, dw) => function() {
      let xw = Kw[vw++];
      if (0 === xw) return dw();
      let sw = ww < 32 ? -(ww + (xw << 5)) : ww + (xw << 5),
        ow = Ww[sw] || hw()[sw];
      if (!ow) throw new Error("Record id is not defined for " + sw);
      return ow.read || (ow.read = Aw(ow, ww)), ow.read()
    };

    function hw() {
      let ww = vd((() => (Kw = null, Yw.getStructures())));
      return Ww = Yw._mergeStructures(ww, Ww)
    }
    var qw = Qw,
      uw = Qw,
      rw = Qw,
      lw = Qw;
    let kw = !1;

    function Qw(ww) {
      let dw;
      if (ww < 16 && (dw = Fw(ww))) return dw;
      if (ww > 64 && sw) return sw.decode(Kw.subarray(vw, vw += ww));
      const xw = vw + ww,
        ow = [];
      for (dw = ""; vw < xw;) {
        const ww = Kw[vw++];
        if (0 === (128 & ww)) ow.push(ww);
        else if (192 === (224 & ww)) {
          const dw = 63 & Kw[vw++];
          ow.push((31 & ww) << 6 | dw)
        } else if (224 === (240 & ww)) {
          const dw = 63 & Kw[vw++],
            xw = 63 & Kw[vw++];
          ow.push((31 & ww) << 12 | dw << 6 | xw)
        } else if (240 === (248 & ww)) {
          let dw = (7 & ww) << 18 | (63 & Kw[vw++]) << 12 | (63 & Kw[vw++]) << 6 | 63 & Kw[vw++];
          dw > 65535 && (dw -= 65536, ow.push(dw >>> 10 & 1023 | 55296), dw = 56320 | 1023 & dw), ow.push(dw)
        } else ow.push(ww);
        ow.length >= 4096 && (dw += ew.apply(String, ow), ow.length = 0)
      }
      return ow.length > 0 && (dw += ew.apply(String, ow)), dw
    }

    function Rw(ww) {
      let dw = new Array(ww);
      for (let xw = 0; xw < ww; xw++) dw[xw] = iw();
      return Yw.freezeData ? Object.freeze(dw) : dw
    }

    function zw(ww) {
      if (Yw.mapsAsObjects) {
        let dw = {};
        for (let xw = 0; xw < ww; xw++) {
          let ww = gw();
          "__proto__" === ww && (ww = "__proto_"), dw[ww] = iw()
        }
        return dw
      } {
        let dw = new Map;
        for (let xw = 0; xw < ww; xw++) dw.set(iw(), iw());
        return dw
      }
    }
    var ew = String.fromCharCode;

    function Gw(ww) {
      let dw = vw,
        xw = new Array(ww);
      for (let sw = 0; sw < ww; sw++) {
        const ww = Kw[vw++];
        if ((128 & ww) > 0) return void(vw = dw);
        xw[sw] = ww
      }
      return ew.apply(String, xw)
    }

    function Fw(ww) {
      if (ww < 4) {
        if (ww < 2) {
          if (0 === ww) return "";
          {
            let ww = Kw[vw++];
            return (128 & ww) > 1 ? void(vw -= 1) : ew(ww)
          }
        } {
          let dw = Kw[vw++],
            xw = Kw[vw++];
          if ((128 & dw) > 0 || (128 & xw) > 0) return void(vw -= 2);
          if (ww < 3) return ew(dw, xw);
          let sw = Kw[vw++];
          return (128 & sw) > 0 ? void(vw -= 3) : ew(dw, xw, sw)
        }
      } {
        let dw = Kw[vw++],
          xw = Kw[vw++],
          sw = Kw[vw++],
          ow = Kw[vw++];
        if ((128 & dw) > 0 || (128 & xw) > 0 || (128 & sw) > 0 || (128 & ow) > 0) return void(vw -= 4);
        if (ww < 6) {
          if (4 === ww) return ew(dw, xw, sw, ow);
          {
            let ww = Kw[vw++];
            return (128 & ww) > 0 ? void(vw -= 5) : ew(dw, xw, sw, ow, ww)
          }
        }
        if (ww < 8) {
          let Ow = Kw[vw++],
            Ww = Kw[vw++];
          if ((128 & Ow) > 0 || (128 & Ww) > 0) return void(vw -= 6);
          if (ww < 7) return ew(dw, xw, sw, ow, Ow, Ww);
          let Sw = Kw[vw++];
          return (128 & Sw) > 0 ? void(vw -= 7) : ew(dw, xw, sw, ow, Ow, Ww, Sw)
        } {
          let Ow = Kw[vw++],
            Ww = Kw[vw++],
            Sw = Kw[vw++],
            Cw = Kw[vw++];
          if ((128 & Ow) > 0 || (128 & Ww) > 0 || (128 & Sw) > 0 || (128 & Cw) > 0) return void(vw -= 8);
          if (ww < 10) {
            if (8 === ww) return ew(dw, xw, sw, ow, Ow, Ww, Sw, Cw);
            {
              let ww = Kw[vw++];
              return (128 & ww) > 0 ? void(vw -= 9) : ew(dw, xw, sw, ow, Ow, Ww, Sw, Cw, ww)
            }
          }
          if (ww < 12) {
            let Hw = Kw[vw++],
              bw = Kw[vw++];
            if ((128 & Hw) > 0 || (128 & bw) > 0) return void(vw -= 10);
            if (ww < 11) return ew(dw, xw, sw, ow, Ow, Ww, Sw, Cw, Hw, bw);
            let mw = Kw[vw++];
            return (128 & mw) > 0 ? void(vw -= 11) : ew(dw, xw, sw, ow, Ow, Ww, Sw, Cw, Hw, bw, mw)
          } {
            let Hw = Kw[vw++],
              bw = Kw[vw++],
              mw = Kw[vw++],
              Dw = Kw[vw++];
            if ((128 & Hw) > 0 || (128 & bw) > 0 || (128 & mw) > 0 || (128 & Dw) > 0) return void(vw -= 12);
            if (ww < 14) {
              if (12 === ww) return ew(dw, xw, sw, ow, Ow, Ww, Sw, Cw, Hw, bw, mw, Dw);
              {
                let ww = Kw[vw++];
                return (128 & ww) > 0 ? void(vw -= 13) : ew(dw, xw, sw, ow, Ow, Ww, Sw, Cw, Hw, bw, mw, Dw, ww)
              }
            } {
              let Yw = Kw[vw++],
                tw = Kw[vw++];
              if ((128 & Yw) > 0 || (128 & tw) > 0) return void(vw -= 14);
              if (ww < 15) return ew(dw, xw, sw, ow, Ow, Ww, Sw, Cw, Hw, bw, mw, Dw, Yw, tw);
              let Mw = Kw[vw++];
              return (128 & Mw) > 0 ? void(vw -= 15) : ew(dw, xw, sw, ow, Ow, Ww, Sw, Cw, Hw, bw, mw, Dw, Yw, tw, Mw)
            }
          }
        }
      }
    }

    function Zw() {
      let ww, dw = Kw[vw++];
      if (dw < 192) ww = dw - 160;
      else switch (dw) {
        case 217:
          ww = Kw[vw++];
          break;
        case 218:
          ww = bw.getUint16(vw), vw += 2;
          break;
        case 219:
          ww = bw.getUint32(vw), vw += 4;
          break;
        default:
          throw new Error("Expected string")
      }
      return Qw(ww)
    }

    function Xw(ww) {
      return Yw.copyBuffers ? Uint8Array.prototype.slice.call(Kw, vw, vw += ww) : Kw.subarray(vw, vw += ww)
    }

    function Bw(ww) {
      let dw = Kw[vw++];
      if (nw[dw]) {
        let xw;
        return nw[dw](Kw.subarray(vw, xw = vw += ww), (ww => {
          vw = ww;
          try {
            return iw()
          } finally {
            vw = xw
          }
        }))
      }
      throw new Error("Unknown extension type " + dw)
    }
    var Lw = new Array(4096);

    function gw() {
      let ww = Kw[vw++];
      if (!(ww >= 160 && ww < 192)) return vw--, wd(iw());
      if (ww -= 160, Mw >= vw) return Sw.slice(vw - tw, (vw += ww) - tw);
      if (!(0 == Mw && ow < 180)) return qw(ww);
      let dw, xw = 4095 & (ww << 5 ^ (ww > 1 ? bw.getUint16(vw) : ww > 0 ? Kw[vw] : 0)),
        sw = Lw[xw],
        Ow = vw,
        Ww = vw + ww - 3,
        Cw = 0;
      if (sw && sw.bytes == ww) {
        for (; Ow < Ww;) {
          if (dw = bw.getUint32(Ow), dw != sw[Cw++]) {
            Ow = 1879048192;
            break
          }
          Ow += 4
        }
        for (Ww += 3; Ow < Ww;)
          if (dw = Kw[Ow++], dw != sw[Cw++]) {
            Ow = 1879048192;
            break
          } if (Ow === Ww) return vw = Ow, sw.string;
        Ww -= 3, Ow = vw
      }
      for (sw = [], Lw[xw] = sw, sw.bytes = ww; Ow < Ww;) dw = bw.getUint32(Ow), sw.push(dw), Ow += 4;
      for (Ww += 3; Ow < Ww;) dw = Kw[Ow++], sw.push(dw);
      let Hw = ww < 16 ? Fw(ww) : Gw(ww);
      return sw.string = null != Hw ? Hw : qw(ww)
    }

    function wd(ww) {
      if ("string" === typeof ww) return ww;
      if ("number" === typeof ww || "boolean" === typeof ww || "bigint" === typeof ww) return ww.toString();
      if (null == ww) return ww + "";
      if (Yw.allowArraysInMapKeys && Array.isArray(ww) && ww.flat().every((ww => ["string", "number", "boolean", "bigint"].includes(typeof ww)))) return ww.flat().toString();
      throw new Error("Invalid property type for record: " + typeof ww)
    }
    const dd = (ww, dw) => {
      let xw = iw().map(wd),
        sw = ww;
      void 0 !== dw && (ww = ww < 32 ? -((dw << 5) + ww) : (dw << 5) + ww, xw.highByte = dw);
      let Kw = Ww[ww];
      return Kw && (Kw.isShared || fw) && ((Ww.restoreStructures || (Ww.restoreStructures = []))[ww] = Kw), Ww[ww] = xw, xw.read = Aw(xw, sw), xw.read()
    };
    nw[0] = () => {}, nw[0].noBuffer = !0, nw[66] = ww => {
      let dw = ww.length,
        xw = BigInt(128 & ww[0] ? ww[0] - 256 : ww[0]);
      for (let sw = 1; sw < dw; sw++) xw <<= BigInt(8), xw += BigInt(ww[sw]);
      return xw
    };
    let xd = {
      Error: Error,
      TypeError: TypeError,
      ReferenceError: ReferenceError
    };
    nw[101] = () => {
      let ww = iw();
      return (xd[ww[0]] || Error)(ww[1], {
        cause: ww[2]
      })
    }, nw[105] = ww => {
      if (!1 === Yw.structuredClone) throw new Error("Structured clone extension is disabled");
      let dw = bw.getUint32(vw - 4);
      Hw || (Hw = new Map);
      let xw, sw = Kw[vw];
      xw = sw >= 144 && sw < 160 || 220 == sw || 221 == sw ? [] : {};
      let ow = {
        target: xw
      };
      Hw.set(dw, ow);
      let Ow = iw();
      return ow.used ? Object.assign(xw, Ow) : (ow.target = Ow, Ow)
    }, nw[112] = ww => {
      if (!1 === Yw.structuredClone) throw new Error("Structured clone extension is disabled");
      let dw = bw.getUint32(vw - 4),
        xw = Hw.get(dw);
      return xw.used = !0, xw.target
    }, nw[115] = () => new Set(iw());
    const sd = ["Int8", "Uint8", "Uint8Clamped", "Int16", "Uint16", "Int32", "Uint32", "Float32", "Float64", "BigInt64", "BigUint64"].map((ww => ww + "Array"));
    let Kd = "object" === typeof globalThis ? globalThis : window;
    nw[116] = ww => {
      let dw = ww[0],
        xw = sd[dw];
      if (!xw) {
        if (16 === dw) {
          let dw = new ArrayBuffer(ww.length - 1);
          return new Uint8Array(dw).set(ww.subarray(1)), dw
        }
        throw new Error("Could not find typed array for code " + dw)
      }
      return new Kd[xw](Uint8Array.prototype.slice.call(ww, 1).buffer)
    }, nw[120] = () => {
      let ww = iw();
      return new RegExp(ww[0], ww[1])
    };
    const od = [];

    function vd(ww) {
      Ew && Ew();
      let dw = ow,
        xw = vw,
        sw = Dw,
        Ow = tw,
        nw = Mw,
        Vw = Sw,
        Iw = mw,
        Nw = Hw,
        Pw = Cw,
        yw = new Uint8Array(Kw.slice(0, ow)),
        Jw = Ww,
        pw = Ww.slice(0, Ww.length),
        Tw = Yw,
        Uw = fw,
        iw = ww();
      return ow = dw, vw = xw, Dw = sw, tw = Ow, Mw = nw, Sw = Vw, mw = Iw, Hw = Nw, Cw = Pw, Kw = yw, fw = Uw, (Ww = Jw).splice(0, Ww.length, ...pw), Yw = Tw, bw = new DataView(Kw.buffer, Kw.byteOffset, Kw.byteLength), iw
    }

    function Od() {
      Kw = null, Hw = null, Ww = null
    }
    nw[98] = ww => {
      let dw = (ww[0] << 24) + (ww[1] << 16) + (ww[2] << 8) + ww[3],
        xw = vw;
      return vw += dw - ww.length, Cw = od, (Cw = [Zw(), Zw()]).position0 = 0, Cw.position1 = 0, Cw.postBundlePosition = vw, vw = xw, iw()
    }, nw[255] = ww => 4 == ww.length ? new Date(1e3 * (16777216 * ww[0] + (ww[1] << 16) + (ww[2] << 8) + ww[3])) : 8 == ww.length ? new Date(((ww[0] << 22) + (ww[1] << 14) + (ww[2] << 6) + (ww[3] >> 2)) / 1e6 + 1e3 * (4294967296 * (3 & ww[3]) + 16777216 * ww[4] + (ww[5] << 16) + (ww[6] << 8) + ww[7])) : 12 == ww.length ? new Date(((ww[0] << 24) + (ww[1] << 16) + (ww[2] << 8) + ww[3]) / 1e6 + 1e3 * ((128 & ww[4] ? -281474976710656 : 0) + 1099511627776 * ww[6] + 4294967296 * ww[7] + 16777216 * ww[8] + (ww[9] << 16) + (ww[10] << 8) + ww[11])) : new Date("invalid");
    const Wd = new Array(147);
    for (let Ox = 0; Ox < 256; Ox++) Wd[Ox] = +("1e" + Math.floor(45.15 - .30103 * Ox));
    const Sd = pw;
    var Cd = new pw({
      useRecords: !1
    });
    const Hd = Cd.unpack,
      bd = Cd.unpackMultiple,
      md = Cd.unpack,
      Dd = {
        NEVER: 0,
        ALWAYS: 1,
        DECIMAL_ROUND: 3,
        DECIMAL_FIT: 4
      };
    let Yd, td, cd, Md = new Float32Array(1),
      nd = new Uint8Array(Md.buffer, 0, 4);

    function Vd(ww) {
      Md[0] = ww;
      let dw = Wd[(127 & nd[3]) << 1 | nd[2] >> 7];
      return (dw * ww + (ww > 0 ? .5 : -.5) | 0) / dw
    }
    try {
      Yd = new TextEncoder
    } catch (vx) {}
    const Id = "undefined" !== typeof Buffer,
      Nd = Id ? function(ww) {
        return Buffer.allocUnsafeSlow(ww)
      } : Uint8Array,
      Pd = Id ? Buffer : Uint8Array,
      yd = Id ? 4294967296 : 2144337920;
    let Ed, fd, Jd, pd, Td, Ud = 0,
      Ad = null;
    const jd = /[\u0080-\uFFFF]/,
      hd = Symbol("record-id");
    class qd extends pw {
      constructor(ww) {
        let dw, xw, sw, Kw;
        super(ww), this.offset = 0;
        let ow = Pd.prototype.utf8Write ? function(ww, dw) {
            return Ed.utf8Write(ww, dw, Ed.byteLength - dw)
          } : !(!Yd || !Yd.encodeInto) && function(ww, dw) {
            return Yd.encodeInto(ww, Ed.subarray(dw)).written
          },
          vw = this;
        ww || (ww = {});
        let Ow = ww && ww.sequential,
          Ww = ww.structures || ww.saveStructures,
          Sw = ww.maxSharedStructures;
        if (null == Sw && (Sw = Ww ? 32 : 0), Sw > 8160) throw new Error("Maximum maxSharedStructure is 8160");
        ww.structuredClone && void 0 == ww.moreTypes && (this.moreTypes = !0);
        let Cw = ww.maxOwnStructures;
        null == Cw && (Cw = Ww ? 32 : 64), this.structures || 0 == ww.useRecords || (this.structures = []);
        let Hw = Sw > 32 || Cw + Sw > 64,
          bw = Sw + 64,
          mw = Sw + Cw + 64;
        if (mw > 8256) throw new Error("Maximum maxSharedStructure + maxOwnStructure is 8192");
        let Dw = [],
          Yw = 0,
          tw = 0;
        this.pack = this.encode = function(ww, ow) {
          if (Ed || (Ed = new Nd(8192), Jd = Ed.dataView || (Ed.dataView = new DataView(Ed.buffer, 0, 8192)), Ud = 0), pd = Ed.length - 10, pd - Ud < 2048 ? (Ed = new Nd(Ed.length), Jd = Ed.dataView || (Ed.dataView = new DataView(Ed.buffer, 0, Ed.length)), pd = Ed.length - 10, Ud = 0) : Ud = Ud + 7 & 2147483640, dw = Ud, ow & dx && (Ud += 255 & ow), Kw = vw.structuredClone ? new Map : null, vw.bundleStrings && "string" !== typeof ww ? (Ad = [], Ad.size = 1 / 0) : Ad = null, sw = vw.structures, sw) {
            sw.uninitialized && (sw = vw._mergeStructures(vw.getStructures()));
            let ww = sw.sharedLength || 0;
            if (ww > Sw) throw new Error("Shared structures is larger than maximum shared structures, try increasing maxSharedStructures to " + sw.sharedLength);
            if (!sw.transitions) {
              sw.transitions = Object.create(null);
              for (let dw = 0; dw < ww; dw++) {
                let ww = sw[dw];
                if (!ww) continue;
                let xw, Kw = sw.transitions;
                for (let dw = 0, sw = ww.length; dw < sw; dw++) {
                  let sw = ww[dw];
                  xw = Kw[sw], xw || (xw = Kw[sw] = Object.create(null)), Kw = xw
                }
                Kw[hd] = dw + 64
              }
              this.lastNamedStructuresLength = ww
            }
            Ow || (sw.nextId = ww + 64)
          }
          let Ww;
          xw && (xw = !1);
          try {
            vw.randomAccessStructure && ww && ww.constructor && ww.constructor === Object ? pw(ww) : Vw(ww);
            let xw = Ad;
            if (Ad && kd(dw, Vw, 0), Kw && Kw.idsToInsert) {
              let ww = Kw.idsToInsert.sort(((ww, dw) => ww.offset > dw.offset ? 1 : -1)),
                sw = ww.length,
                ow = -1;
              for (; xw && sw > 0;) {
                let Kw = ww[--sw].offset + dw;
                Kw < xw.stringsPosition + dw && -1 === ow && (ow = 0), Kw > xw.position + dw ? ow >= 0 && (ow += 6) : (ow >= 0 && (Jd.setUint32(xw.position + dw, Jd.getUint32(xw.position + dw) + ow), ow = -1), xw = xw.previous, sw++)
              }
              ow >= 0 && xw && Jd.setUint32(xw.position + dw, Jd.getUint32(xw.position + dw) + ow), Ud += 6 * ww.length, Ud > pd && Ew(Ud), vw.offset = Ud;
              let Ow = function(ww, dw) {
                let xw, sw = 6 * dw.length,
                  Kw = ww.length - sw;
                for (; xw = dw.pop();) {
                  let dw = xw.offset,
                    ow = xw.id;
                  ww.copyWithin(dw + sw, dw, Kw), sw -= 6;
                  let vw = dw + sw;
                  ww[vw++] = 214, ww[vw++] = 105, ww[vw++] = ow >> 24, ww[vw++] = ow >> 16 & 255, ww[vw++] = ow >> 8 & 255, ww[vw++] = 255 & ow, Kw = dw
                }
                return ww
              }(Ed.subarray(dw, Ud), ww);
              return Kw = null, Ow
            }
            return vw.offset = Ud, ow & gd ? (Ed.start = dw, Ed.end = Ud, Ed) : Ed.subarray(dw, Ud)
          } catch (vx) {
            throw Ww = vx, vx
          } finally {
            if (sw && (Mw(), xw && vw.saveStructures)) {
              let xw = sw.sharedLength || 0,
                Kw = Ed.subarray(dw, Ud),
                Ow = Rd(sw, vw);
              if (!Ww) return !1 === vw.saveStructures(Ow, Ow.isCompatible) ? vw.pack(ww, ow) : (vw.lastNamedStructuresLength = xw, Ed.length > 1073741824 && (Ed = null), Kw)
            }
            Ed.length > 1073741824 && (Ed = null), ow & wx && (Ud = dw)
          }
        };
        const Mw = () => {
            tw < 10 && tw++;
            let ww = sw.sharedLength || 0;
            if (sw.length > ww && !Ow && (sw.length = ww), Yw > 1e4) sw.transitions = null, tw = 0, Yw = 0, Dw.length > 0 && (Dw = []);
            else if (Dw.length > 0 && !Ow) {
              for (let ww = 0, dw = Dw.length; ww < dw; ww++) Dw[ww][hd] = 0;
              Dw = []
            }
          },
          nw = ww => {
            var dw = ww.length;
            dw < 16 ? Ed[Ud++] = 144 | dw : dw < 65536 ? (Ed[Ud++] = 220, Ed[Ud++] = dw >> 8, Ed[Ud++] = 255 & dw) : (Ed[Ud++] = 221, Jd.setUint32(Ud, dw), Ud += 4);
            for (let xw = 0; xw < dw; xw++) Vw(ww[xw])
          },
          Vw = ww => {
            Ud > pd && (Ed = Ew(Ud));
            var xw, sw = typeof ww;
            if ("string" === sw) {
              let sw, Kw = ww.length;
              if (Ad && Kw >= 4 && Kw < 4096) {
                if ((Ad.size += Kw) > 21760) {
                  let ww, xw, sw = (Ad[0] ? 3 * Ad[0].length + Ad[1].length : 0) + 10;
                  Ud + sw > pd && (Ed = Ew(Ud + sw)), Ad.position ? (xw = Ad, Ed[Ud] = 200, Ud += 3, Ed[Ud++] = 98, ww = Ud - dw, Ud += 4, kd(dw, Vw, 0), Jd.setUint16(ww + dw - 3, Ud - dw - ww)) : (Ed[Ud++] = 214, Ed[Ud++] = 98, ww = Ud - dw, Ud += 4), Ad = ["", ""], Ad.previous = xw, Ad.size = 0, Ad.position = ww
                }
                let xw = jd.test(ww);
                return Ad[xw ? 0 : 1] += ww, Ed[Ud++] = 193, void Vw(xw ? -Kw : Kw)
              }
              sw = Kw < 32 ? 1 : Kw < 256 ? 2 : Kw < 65536 ? 3 : 5;
              let vw = 3 * Kw;
              if (Ud + vw > pd && (Ed = Ew(Ud + vw)), Kw < 64 || !ow) {
                let dw, ow, vw, Ow = Ud + sw;
                for (dw = 0; dw < Kw; dw++) ow = ww.charCodeAt(dw), ow < 128 ? Ed[Ow++] = ow : ow < 2048 ? (Ed[Ow++] = ow >> 6 | 192, Ed[Ow++] = 63 & ow | 128) : 55296 === (64512 & ow) && 56320 === (64512 & (vw = ww.charCodeAt(dw + 1))) ? (ow = 65536 + ((1023 & ow) << 10) + (1023 & vw), dw++, Ed[Ow++] = ow >> 18 | 240, Ed[Ow++] = ow >> 12 & 63 | 128, Ed[Ow++] = ow >> 6 & 63 | 128, Ed[Ow++] = 63 & ow | 128) : (Ed[Ow++] = ow >> 12 | 224, Ed[Ow++] = ow >> 6 & 63 | 128, Ed[Ow++] = 63 & ow | 128);
                xw = Ow - Ud - sw
              } else xw = ow(ww, Ud + sw);
              xw < 32 ? Ed[Ud++] = 160 | xw : xw < 256 ? (sw < 2 && Ed.copyWithin(Ud + 2, Ud + 1, Ud + 1 + xw), Ed[Ud++] = 217, Ed[Ud++] = xw) : xw < 65536 ? (sw < 3 && Ed.copyWithin(Ud + 3, Ud + 2, Ud + 2 + xw), Ed[Ud++] = 218, Ed[Ud++] = xw >> 8, Ed[Ud++] = 255 & xw) : (sw < 5 && Ed.copyWithin(Ud + 5, Ud + 3, Ud + 3 + xw), Ed[Ud++] = 219, Jd.setUint32(Ud, xw), Ud += 4), Ud += xw
            } else if ("number" === sw)
              if (ww >>> 0 === ww) ww < 32 || ww < 128 && !1 === this.useRecords || ww < 64 && !this.randomAccessStructure ? Ed[Ud++] = ww : ww < 256 ? (Ed[Ud++] = 204, Ed[Ud++] = ww) : ww < 65536 ? (Ed[Ud++] = 205, Ed[Ud++] = ww >> 8, Ed[Ud++] = 255 & ww) : (Ed[Ud++] = 206, Jd.setUint32(Ud, ww), Ud += 4);
              else if ((ww | 0) === ww) ww >= -32 ? Ed[Ud++] = 256 + ww : ww >= -128 ? (Ed[Ud++] = 208, Ed[Ud++] = ww + 256) : ww >= -32768 ? (Ed[Ud++] = 209, Jd.setInt16(Ud, ww), Ud += 2) : (Ed[Ud++] = 210, Jd.setInt32(Ud, ww), Ud += 4);
            else {
              let dw;
              if ((dw = this.useFloat32) > 0 && ww < 4294967296 && ww >= -2147483648) {
                let xw;
                if (Ed[Ud++] = 202, Jd.setFloat32(Ud, ww), dw < 4 || ((xw = ww * Wd[(127 & Ed[Ud]) << 1 | Ed[Ud + 1] >> 7]) | 0) === xw) return void(Ud += 4);
                Ud--
              }
              Ed[Ud++] = 203, Jd.setFloat64(Ud, ww), Ud += 8
            } else if ("object" === sw || "function" === sw)
              if (ww) {
                if (Kw) {
                  let xw = Kw.get(ww);
                  if (xw) {
                    if (!xw.id) {
                      let ww = Kw.idsToInsert || (Kw.idsToInsert = []);
                      xw.id = ww.push(xw)
                    }
                    return Ed[Ud++] = 214, Ed[Ud++] = 112, Jd.setUint32(Ud, xw.id), void(Ud += 4)
                  }
                  Kw.set(ww, {
                    offset: Ud - dw
                  })
                }
                let ow = ww.constructor;
                if (ow === Object) yw(ww);
                else if (ow === Array) nw(ww);
                else if (ow === Map)
                  if (this.mapAsEmptyObject) Ed[Ud++] = 128;
                  else {
                    (xw = ww.size) < 16 ? Ed[Ud++] = 128 | xw : xw < 65536 ? (Ed[Ud++] = 222, Ed[Ud++] = xw >> 8, Ed[Ud++] = 255 & xw) : (Ed[Ud++] = 223, Jd.setUint32(Ud, xw), Ud += 4);
                    for (let [dw, xw] of ww) Vw(dw), Vw(xw)
                  }
                else {
                  for (let dw = 0, xw = td.length; dw < xw; dw++) {
                    if (ww instanceof cd[dw]) {
                      let xw = td[dw];
                      if (xw.write) {
                        xw.type && (Ed[Ud++] = 212, Ed[Ud++] = xw.type, Ed[Ud++] = 0);
                        let dw = xw.write.call(this, ww);
                        return void(dw === ww ? Array.isArray(ww) ? nw(ww) : yw(ww) : Vw(dw))
                      }
                      let sw, Kw = Ed,
                        ow = Jd,
                        vw = Ud;
                      Ed = null;
                      try {
                        sw = xw.pack.call(this, ww, (ww => (Ed = Kw, Kw = null, Ud += ww, Ud > pd && Ew(Ud), {
                          target: Ed,
                          targetView: Jd,
                          position: Ud - ww
                        })), Vw)
                      } finally {
                        Kw && (Ed = Kw, Jd = ow, Ud = vw, pd = Ed.length - 10)
                      }
                      return void(sw && (sw.length + Ud > pd && Ew(sw.length + Ud), Ud = ld(sw, Ed, Ud, xw.type)))
                    }
                  }
                  if (Array.isArray(ww)) nw(ww);
                  else {
                    if (ww.toJSON) {
                      const dw = ww.toJSON();
                      if (dw !== ww) return Vw(dw)
                    }
                    if ("function" === sw) return Vw(this.writeFunction && this.writeFunction(ww));
                    yw(ww)
                  }
                }
              } else Ed[Ud++] = 192;
            else if ("boolean" === sw) Ed[Ud++] = ww ? 195 : 194;
            else if ("bigint" === sw) {
              if (ww < BigInt(1) << BigInt(63) && ww >= -(BigInt(1) << BigInt(63))) Ed[Ud++] = 211, Jd.setBigInt64(Ud, ww);
              else if (ww < BigInt(1) << BigInt(64) && ww > 0) Ed[Ud++] = 207, Jd.setBigUint64(Ud, ww);
              else {
                if (!this.largeBigIntToFloat) {
                  if (this.largeBigIntToString) return Vw(ww.toString());
                  if (this.useBigIntExtension && ww < BigInt(2) ** BigInt(1023) && ww > -(BigInt(2) ** BigInt(1023))) {
                    Ed[Ud++] = 199, Ud++, Ed[Ud++] = 66;
                    let dw, xw = [];
                    do {
                      let sw = ww & BigInt(255);
                      dw = (sw & BigInt(128)) === (ww < BigInt(0) ? BigInt(128) : BigInt(0)), xw.push(sw), ww >>= BigInt(8)
                    } while (ww !== BigInt(0) && ww !== BigInt(-1) || !dw);
                    Ed[Ud - 2] = xw.length;
                    for (let ww = xw.length; ww > 0;) Ed[Ud++] = Number(xw[--ww]);
                    return
                  }
                  throw new RangeError(ww + " was too large to fit in MessagePack 64-bit integer format, use useBigIntExtension, or set largeBigIntToFloat to convert to float-64, or set largeBigIntToString to convert to string")
                }
                Ed[Ud++] = 203, Jd.setFloat64(Ud, Number(ww))
              }
              Ud += 8
            } else {
              if ("undefined" !== sw) throw new Error("Unknown type: " + sw);
              this.encodeUndefinedAsNil ? Ed[Ud++] = 192 : (Ed[Ud++] = 212, Ed[Ud++] = 0, Ed[Ud++] = 0)
            }
          },
          Iw = this.variableMapSize || this.coercibleKeyAsNumber || this.skipValues ? ww => {
            let dw;
            if (this.skipValues) {
              dw = [];
              for (let xw in ww) "function" === typeof ww.hasOwnProperty && !ww.hasOwnProperty(xw) || this.skipValues.includes(ww[xw]) || dw.push(xw)
            } else dw = Object.keys(ww);
            let xw, sw = dw.length;
            if (sw < 16 ? Ed[Ud++] = 128 | sw : sw < 65536 ? (Ed[Ud++] = 222, Ed[Ud++] = sw >> 8, Ed[Ud++] = 255 & sw) : (Ed[Ud++] = 223, Jd.setUint32(Ud, sw), Ud += 4), this.coercibleKeyAsNumber)
              for (let Kw = 0; Kw < sw; Kw++) {
                xw = dw[Kw];
                let sw = Number(xw);
                Vw(isNaN(sw) ? xw : sw), Vw(ww[xw])
              } else
                for (let Kw = 0; Kw < sw; Kw++) Vw(xw = dw[Kw]), Vw(ww[xw])
          } : ww => {
            Ed[Ud++] = 222;
            let xw = Ud - dw;
            Ud += 2;
            let sw = 0;
            for (let dw in ww)("function" !== typeof ww.hasOwnProperty || ww.hasOwnProperty(dw)) && (Vw(dw), Vw(ww[dw]), sw++);
            if (sw > 65535) throw new Error('Object is too large to serialize with fast 16-bit map size, use the "variableMapSize" option to serialize this object');
            Ed[xw++ + dw] = sw >> 8, Ed[xw + dw] = 255 & sw
          },
          Nw = !1 === this.useRecords ? Iw : ww.progressiveRecords && !Hw ? ww => {
            let xw, Kw, ow = sw.transitions || (sw.transitions = Object.create(null)),
              vw = Ud++ - dw;
            for (let Ow in ww)
              if ("function" !== typeof ww.hasOwnProperty || ww.hasOwnProperty(Ow)) {
                if (xw = ow[Ow], xw) ow = xw;
                else {
                  let Ww = Object.keys(ww),
                    Sw = ow;
                  ow = sw.transitions;
                  let Cw = 0;
                  for (let ww = 0, dw = Ww.length; ww < dw; ww++) {
                    let dw = Ww[ww];
                    xw = ow[dw], xw || (xw = ow[dw] = Object.create(null), Cw++), ow = xw
                  }
                  vw + dw + 1 == Ud ? (Ud--, fw(ow, Ww, Cw)) : Jw(ow, Ww, vw, Cw), Kw = !0, ow = Sw[Ow]
                }
                Vw(ww[Ow])
              } if (!Kw) {
              let xw = ow[hd];
              xw ? Ed[vw + dw] = xw : Jw(ow, Object.keys(ww), vw, 0)
            }
          } : ww => {
            let dw, xw = sw.transitions || (sw.transitions = Object.create(null)),
              Kw = 0;
            for (let sw in ww)("function" !== typeof ww.hasOwnProperty || ww.hasOwnProperty(sw)) && (dw = xw[sw], dw || (dw = xw[sw] = Object.create(null), Kw++), xw = dw);
            let ow = xw[hd];
            ow ? ow >= 96 && Hw ? (Ed[Ud++] = 96 + (31 & (ow -= 96)), Ed[Ud++] = ow >> 5) : Ed[Ud++] = ow : fw(xw, xw.__keys__ || Object.keys(ww), Kw);
            for (let sw in ww)("function" !== typeof ww.hasOwnProperty || ww.hasOwnProperty(sw)) && Vw(ww[sw])
          },
          Pw = "function" == typeof this.useRecords && this.useRecords,
          yw = Pw ? ww => {
            Pw(ww) ? Nw(ww) : Iw(ww)
          } : Nw,
          Ew = ww => {
            let xw;
            if (ww > 16777216) {
              if (ww - dw > yd) throw new Error("Packed buffer would be larger than maximum buffer size");
              xw = Math.min(yd, 4096 * Math.round(Math.max((ww - dw) * (ww > 67108864 ? 1.25 : 2), 4194304) / 4096))
            } else xw = 1 + (Math.max(ww - dw << 2, Ed.length - 1) >> 12) << 12;
            let sw = new Nd(xw);
            return Jd = sw.dataView || (sw.dataView = new DataView(sw.buffer, 0, xw)), ww = Math.min(ww, Ed.length), Ed.copy ? Ed.copy(sw, 0, dw, ww) : sw.set(Ed.slice(dw, ww)), Ud -= dw, dw = 0, pd = sw.length - 10, Ed = sw
          },
          fw = (ww, dw, Kw) => {
            let ow = sw.nextId;
            ow || (ow = 64), ow < bw && this.shouldShareStructure && !this.shouldShareStructure(dw) ? (ow = sw.nextOwnId, ow < mw || (ow = bw), sw.nextOwnId = ow + 1) : (ow >= mw && (ow = bw), sw.nextId = ow + 1);
            let vw = dw.highByte = ow >= 96 && Hw ? ow - 96 >> 5 : -1;
            ww[hd] = ow, ww.__keys__ = dw, sw[ow - 64] = dw, ow < bw ? (dw.isShared = !0, sw.sharedLength = ow - 63, xw = !0, vw >= 0 ? (Ed[Ud++] = 96 + (31 & ow), Ed[Ud++] = vw) : Ed[Ud++] = ow) : (vw >= 0 ? (Ed[Ud++] = 213, Ed[Ud++] = 114, Ed[Ud++] = 96 + (31 & ow), Ed[Ud++] = vw) : (Ed[Ud++] = 212, Ed[Ud++] = 114, Ed[Ud++] = ow), Kw && (Yw += tw * Kw), Dw.length >= Cw && (Dw.shift()[hd] = 0), Dw.push(ww), Vw(dw))
          },
          Jw = (ww, xw, sw, Kw) => {
            let ow = Ed,
              vw = Ud,
              Ow = pd,
              Ww = dw;
            Ed = fd, Ud = 0, dw = 0, Ed || (fd = Ed = new Nd(8192)), pd = Ed.length - 10, fw(ww, xw, Kw), fd = Ed;
            let Sw = Ud;
            if (Ed = ow, Ud = vw, pd = Ow, dw = Ww, Sw > 1) {
              let ww = Ud + Sw - 1;
              ww > pd && Ew(ww);
              let xw = sw + dw;
              Ed.copyWithin(xw + Sw, xw + 1, Ud), Ed.set(fd.slice(0, Sw), xw), Ud = ww
            } else Ed[sw + dw] = fd[0]
          },
          pw = ww => {
            let Kw = Td(ww, Ed, dw, Ud, sw, Ew, ((ww, dw, sw) => {
              if (sw) return xw = !0;
              Ud = dw;
              let Kw = Ed;
              return Vw(ww), Mw(), Kw !== Ed ? {
                position: Ud,
                targetView: Jd,
                target: Ed
              } : Ud
            }), this);
            if (0 === Kw) return yw(ww);
            Ud = Kw
          }
      }
      useBuffer(ww) {
        Ed = ww, Jd = Ed.dataView || (Ed.dataView = new DataView(Ed.buffer, Ed.byteOffset, Ed.byteLength)), Ud = 0
      }
      set position(ww) {
        Ud = ww
      }
      get position() {
        return Ud
      }
      set buffer(ww) {
        Ed = ww
      }
      get buffer() {
        return Ed
      }
      clearSharedData() {
        this.structures && (this.structures = []), this.typedStructs && (this.typedStructs = [])
      }
    }

    function ud(ww, dw, xw, sw) {
      let Kw = ww.byteLength;
      if (Kw + 1 < 256) {
        var {
          target: ow,
          position: vw
        } = xw(4 + Kw);
        ow[vw++] = 199, ow[vw++] = Kw + 1
      } else if (Kw + 1 < 65536) {
        var {
          target: ow,
          position: vw
        } = xw(5 + Kw);
        ow[vw++] = 200, ow[vw++] = Kw + 1 >> 8, ow[vw++] = Kw + 1 & 255
      } else {
        var {
          target: ow,
          position: vw,
          targetView: Ow
        } = xw(7 + Kw);
        ow[vw++] = 201, Ow.setUint32(vw, Kw + 1), vw += 4
      }
      ow[vw++] = 116, ow[vw++] = dw, ww.buffer || (ww = new Uint8Array(ww)), ow.set(new Uint8Array(ww.buffer, ww.byteOffset, ww.byteLength), vw)
    }

    function rd(ww, dw) {
      let xw = ww.byteLength;
      var sw, Kw;
      if (xw < 256) {
        var {
          target: sw,
          position: Kw
        } = dw(xw + 2);
        sw[Kw++] = 196, sw[Kw++] = xw
      } else if (xw < 65536) {
        var {
          target: sw,
          position: Kw
        } = dw(xw + 3);
        sw[Kw++] = 197, sw[Kw++] = xw >> 8, sw[Kw++] = 255 & xw
      } else {
        var {
          target: sw,
          position: Kw,
          targetView: ow
        } = dw(xw + 5);
        sw[Kw++] = 198, ow.setUint32(Kw, xw), Kw += 4
      }
      sw.set(ww, Kw)
    }

    function ld(ww, dw, xw, sw) {
      let Kw = ww.length;
      switch (Kw) {
        case 1:
          dw[xw++] = 212;
          break;
        case 2:
          dw[xw++] = 213;
          break;
        case 4:
          dw[xw++] = 214;
          break;
        case 8:
          dw[xw++] = 215;
          break;
        case 16:
          dw[xw++] = 216;
          break;
        default:
          Kw < 256 ? (dw[xw++] = 199, dw[xw++] = Kw) : Kw < 65536 ? (dw[xw++] = 200, dw[xw++] = Kw >> 8, dw[xw++] = 255 & Kw) : (dw[xw++] = 201, dw[xw++] = Kw >> 24, dw[xw++] = Kw >> 16 & 255, dw[xw++] = Kw >> 8 & 255, dw[xw++] = 255 & Kw)
      }
      return dw[xw++] = sw, dw.set(ww, xw), xw += Kw
    }

    function kd(ww, dw, xw) {
      if (Ad.length > 0) {
        Jd.setUint32(Ad.position + ww, Ud + xw - Ad.position - ww), Ad.stringsPosition = Ud - ww;
        let sw = Ad;
        Ad = null, dw(sw[0]), dw(sw[1])
      }
    }

    function Qd(ww) {
      if (ww.Class) {
        if (!ww.pack && !ww.write) throw new Error("Extension has no pack or write function");
        if (ww.pack && !ww.type) throw new Error("Extension has no type (numeric code to identify the extension)");
        cd.unshift(ww.Class), td.unshift(ww)
      }! function(ww) {
        ww.unpack ? nw[ww.type] = ww.unpack : nw[ww.type] = ww
      }(ww)
    }

    function Rd(ww, dw) {
      return ww.isCompatible = ww => {
        let xw = !ww || (dw.lastNamedStructuresLength || 0) === ww.length;
        return xw || dw._mergeStructures(ww), xw
      }, ww
    }
    cd = [Date, Set, Error, RegExp, ArrayBuffer, Object.getPrototypeOf(Uint8Array.prototype).constructor, Iw], td = [{
      pack(ww, dw, xw) {
        let sw = ww.getTime() / 1e3;
        if ((this.useTimestamp32 || 0 === ww.getMilliseconds()) && sw >= 0 && sw < 4294967296) {
          let {
            target: ww,
            targetView: xw,
            position: Kw
          } = dw(6);
          ww[Kw++] = 214, ww[Kw++] = 255, xw.setUint32(Kw, sw)
        } else if (sw > 0 && sw < 4294967296) {
          let {
            target: xw,
            targetView: Kw,
            position: ow
          } = dw(10);
          xw[ow++] = 215, xw[ow++] = 255, Kw.setUint32(ow, 4e6 * ww.getMilliseconds() + (sw / 1e3 / 4294967296 | 0)), Kw.setUint32(ow + 4, sw)
        } else if (isNaN(sw)) {
          if (this.onInvalidDate) return dw(0), xw(this.onInvalidDate());
          let {
            target: ww,
            targetView: sw,
            position: Kw
          } = dw(3);
          ww[Kw++] = 212, ww[Kw++] = 255, ww[Kw++] = 255
        } else {
          let {
            target: xw,
            targetView: Kw,
            position: ow
          } = dw(15);
          xw[ow++] = 199, xw[ow++] = 12, xw[ow++] = 255, Kw.setUint32(ow, 1e6 * ww.getMilliseconds()), Kw.setBigInt64(ow + 4, BigInt(Math.floor(sw)))
        }
      }
    }, {
      pack(ww, dw, xw) {
        if (this.setAsEmptyObject) return dw(0), xw({});
        let sw = Array.from(ww),
          {
            target: Kw,
            position: ow
          } = dw(this.moreTypes ? 3 : 0);
        this.moreTypes && (Kw[ow++] = 212, Kw[ow++] = 115, Kw[ow++] = 0), xw(sw)
      }
    }, {
      pack(ww, dw, xw) {
        let {
          target: sw,
          position: Kw
        } = dw(this.moreTypes ? 3 : 0);
        this.moreTypes && (sw[Kw++] = 212, sw[Kw++] = 101, sw[Kw++] = 0), xw([ww.name, ww.message, ww.cause])
      }
    }, {
      pack(ww, dw, xw) {
        let {
          target: sw,
          position: Kw
        } = dw(this.moreTypes ? 3 : 0);
        this.moreTypes && (sw[Kw++] = 212, sw[Kw++] = 120, sw[Kw++] = 0), xw([ww.source, ww.flags])
      }
    }, {
      pack(ww, dw) {
        this.moreTypes ? ud(ww, 16, dw) : rd(Id ? Buffer.from(ww) : new Uint8Array(ww), dw)
      }
    }, {
      pack(ww, dw) {
        let xw = ww.constructor;
        xw !== Pd && this.moreTypes ? ud(ww, sd.indexOf(xw.name), dw) : rd(ww, dw)
      }
    }, {
      pack(ww, dw) {
        let {
          target: xw,
          position: sw
        } = dw(1);
        xw[sw] = 193
      }
    }];
    let zd = new qd({
      useRecords: !1
    });
    const ed = zd.pack,
      Gd = zd.pack,
      Fd = qd,
      {
        NEVER: Zd,
        ALWAYS: Xd,
        DECIMAL_ROUND: Bd,
        DECIMAL_FIT: Ld
      } = Dd,
      gd = 512,
      wx = 1024,
      dx = 2048;
    const xx = function(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!ww || "object" !== typeof ww) throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a promise");
        const xw = new pw(dw);
        let sw;
        const Kw = ww => {
          let dw;
          sw && (ww = Buffer.concat([sw, ww]), sw = void 0);
          try {
            dw = xw.unpackMultiple(ww)
          } catch (Kw) {
            if (!Kw.incomplete) throw Kw;
            sw = ww.slice(Kw.lastPosition), dw = Kw.values
          }
          return dw
        };
        return "function" === typeof ww[Symbol.iterator] ? function*() {
          for (const dw of ww) yield* Kw(dw)
        }() : "function" === typeof ww[Symbol.asyncIterator] ? async function*() {
          for await (const dw of ww) yield* Kw(dw)
        }(): void 0
      },
      sx = function(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (ww && "object" === typeof ww) {
          if ("function" === typeof ww[Symbol.iterator]) return function*(ww, dw) {
            const xw = new qd(dw);
            for (const sw of ww) yield xw.pack(sw)
          }(ww, dw);
          if ("function" === typeof ww.then || "function" === typeof ww[Symbol.asyncIterator]) return async function*(ww, dw) {
            const xw = new qd(dw);
            for await (const sw of ww) yield xw.pack(sw)
          }(ww, dw);
          throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a Promise")
        }
        throw new Error("first argument must be an Iterable, Async Iterable, or a Promise for an Async Iterable")
      },
      Kx = !1,
      ox = !0
  },
  14004: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      $changes: () => Yw,
      $childType: () => tw,
      $decoder: () => Cw,
      $deleteByIndex: () => mw,
      $encoder: () => Sw,
      $filter: () => Hw,
      $getByIndex: () => bw,
      $numFields: () => Jw,
      $refId: () => Ow,
      $track: () => Ww,
      $values: () => Nw,
      ArraySchema: () => os,
      Callbacks: () => WK,
      ChangeTree: () => ax,
      CollectionSchema: () => Ws,
      Decoder: () => wK,
      Encoder: () => Xs,
      FieldBuilder: () => Hs,
      MapSchema: () => Os,
      Metadata: () => Bd,
      OPERATION: () => Kw,
      Reflection: () => KK,
      ReflectionField: () => xK,
      ReflectionType: () => sK,
      Root: () => qs,
      Schema: () => As,
      SetSchema: () => Ss,
      StateCallbackStrategy: () => OK,
      StateView: () => Qs,
      StreamSchema: () => Cs,
      TypeContext: () => Rd,
      createPool: () => CK,
      decode: () => Vd,
      decodeKeyValueOperation: () => gx,
      decodeSchemaOperation: () => Lx,
      defineCustomTypes: () => yd,
      defineTypes: () => Ts,
      deprecated: () => fs,
      dumpChanges: () => as,
      encode: () => xd,
      encodeArray: () => kx,
      encodeIndexedEntry: () => rx,
      encodeKeyValueOperation: () => lx,
      encodeMapEntry: () => ux,
      encodeSchemaOperation: () => qx,
      Xb: () => Ms,
      fullStateOnly: () => Ns,
      getDecoderStateCallbacks: () => oK,
      getEncodeDescriptor: () => sx,
      getRawChangesCallback: () => vK,
      isBuilder: () => bs,
      patchOnly: () => Is,
      registerType: () => Pd,
      schema: () => Us,
      t: () => ts,
      type: () => Ps,
      unreliable: () => Vs,
      view: () => ns
    });
    const sw = 255;
    var Kw;

    function ow(ww) {
      Object.defineProperty(ww, Symbol.metadata, {
        value: void 0,
        writable: !0,
        configurable: !0,
        enumerable: !1
      })
    }! function(ww) {
      ww[ww.ADD = 128] = "ADD", ww[ww.REPLACE = 0] = "REPLACE", ww[ww.DELETE = 64] = "DELETE", ww[ww.DELETE_AND_MOVE = 96] = "DELETE_AND_MOVE", ww[ww.MOVE_AND_ADD = 160] = "MOVE_AND_ADD", ww[ww.DELETE_AND_ADD = 192] = "DELETE_AND_ADD", ww[ww.CLEAR = 10] = "CLEAR", ww[ww.REVERSE = 15] = "REVERSE", ww[ww.MOVE = 32] = "MOVE", ww[ww.DELETE_BY_REFID = 33] = "DELETE_BY_REFID", ww[ww.ADD_BY_REFID = 129] = "ADD_BY_REFID"
    }(Kw || (Kw = {})), Symbol.metadata ??= Symbol.for("Symbol.metadata");
    const vw = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : "undefined" !== typeof window ? window : {};
    if ("function" === typeof Symbol && "function" !== typeof Symbol.for) {
      const ww = "colyseus.symbolRegistry",
        dw = vw[ww] || (vw[ww] = Object.create(null));
      Symbol.for = function(ww) {
        return dw[ww] || (dw[ww] = Symbol(ww))
      }, Symbol.keyFor = function(ww) {
        for (const xw in dw)
          if (dw[xw] === ww) return xw
      }
    }
    const Ow = Symbol.for("$refId"),
      Ww = "~track",
      Sw = "~encoder",
      Cw = "~decoder",
      Hw = "~filter",
      bw = "~getByIndex",
      mw = "~deleteByIndex",
      Dw = "~resyncPrune",
      Yw = Symbol.for("$changes"),
      tw = Symbol.for("$childType"),
      Mw = Symbol.for("$proxyTarget"),
      nw = "~onEncodeEnd",
      Vw = "~reset",
      Iw = "~onDecodeEnd",
      Nw = Symbol.for("$values"),
      Pw = "~builder",
      yw = "~descriptors",
      Ew = "~__encodeDescriptor",
      fw = "~encoders",
      Jw = "~__numFields",
      pw = "~__refTypeFieldIndexes",
      Tw = "~__viewFieldIndexes",
      Uw = "$__fieldIndexesByViewTag",
      iw = "~__unreliableFieldIndexes",
      aw = "~__patchOnlyFieldIndexes",
      Aw = "~__fullSyncSkipIndexes",
      jw = "~__fullStateOnlyFieldIndexes",
      hw = "~__streamFieldIndexes",
      qw = "~__streamPriorities";
    let uw;
    try {
      uw = new TextEncoder
    } catch (HK) {}
    const rw = new ArrayBuffer(8),
      lw = new Int32Array(rw),
      kw = new Float32Array(rw),
      Qw = new Float64Array(rw),
      Rw = new BigInt64Array(rw),
      zw = "undefined" !== typeof Buffer && Buffer.byteLength ? Buffer.byteLength : function(ww, dw) {
        for (var xw = 0, sw = 0, Kw = 0, ow = ww.length; Kw < ow; Kw++)(xw = ww.charCodeAt(Kw)) < 128 ? sw += 1 : xw < 2048 ? sw += 2 : xw < 55296 || xw >= 57344 ? sw += 3 : (Kw++, sw += 4);
        return sw
      };

    function ew(ww, dw, xw) {
      for (var sw = 0, Kw = 0, ow = dw.length; Kw < ow; Kw++)(sw = dw.charCodeAt(Kw)) < 128 ? ww[xw.offset++] = sw : sw < 2048 ? (ww[xw.offset] = 192 | sw >> 6, ww[xw.offset + 1] = 128 | 63 & sw, xw.offset += 2) : sw < 55296 || sw >= 57344 ? (ww[xw.offset] = 224 | sw >> 12, ww[xw.offset + 1] = 128 | sw >> 6 & 63, ww[xw.offset + 2] = 128 | 63 & sw, xw.offset += 3) : (Kw++, sw = 65536 + ((1023 & sw) << 10 | 1023 & dw.charCodeAt(Kw)), ww[xw.offset] = 240 | sw >> 18, ww[xw.offset + 1] = 128 | sw >> 12 & 63, ww[xw.offset + 2] = 128 | sw >> 6 & 63, ww[xw.offset + 3] = 128 | 63 & sw, xw.offset += 4)
    }

    function Gw(ww, dw, xw) {
      ww[xw.offset++] = 255 & dw
    }

    function Fw(ww, dw, xw) {
      ww[xw.offset++] = 255 & dw, ww[xw.offset++] = dw >> 8 & 255
    }

    function Zw(ww, dw, xw) {
      ww[xw.offset++] = 255 & dw, ww[xw.offset++] = dw >> 8 & 255
    }

    function Xw(ww, dw, xw) {
      ww[xw.offset++] = 255 & dw, ww[xw.offset++] = dw >> 8 & 255, ww[xw.offset++] = dw >> 16 & 255, ww[xw.offset++] = dw >> 24 & 255
    }

    function Bw(ww, dw, xw) {
      const sw = dw >> 24,
        Kw = dw >> 16,
        ow = dw >> 8,
        vw = dw;
      ww[xw.offset++] = 255 & vw, ww[xw.offset++] = 255 & ow, ww[xw.offset++] = 255 & Kw, ww[xw.offset++] = 255 & sw
    }

    function Lw(ww, dw, xw) {
      const sw = Math.floor(dw / Math.pow(2, 32));
      Bw(ww, dw >>> 0, xw), Bw(ww, sw, xw)
    }

    function gw(ww, dw, xw) {
      const sw = dw / Math.pow(2, 32) | 0;
      Bw(ww, dw >>> 0, xw), Bw(ww, sw, xw)
    }

    function wd(ww, dw, xw) {
      kw[0] = dw, Xw(ww, lw[0], xw)
    }

    function dd(ww, dw, xw) {
      Qw[0] = dw, Xw(ww, lw[0], xw), Xw(ww, lw[1], xw)
    }
    const xd = {
        int8: Gw,
        uint8: function(ww, dw, xw) {
          ww[xw.offset++] = 255 & dw
        },
        int16: Fw,
        uint16: Zw,
        int32: Xw,
        uint32: Bw,
        int64: Lw,
        uint64: gw,
        bigint64: function(ww, dw, xw) {
          Rw[0] = BigInt.asIntN(64, dw), Xw(ww, lw[0], xw), Xw(ww, lw[1], xw)
        },
        biguint64: function(ww, dw, xw) {
          Rw[0] = BigInt.asIntN(64, dw), Xw(ww, lw[0], xw), Xw(ww, lw[1], xw)
        },
        float32: wd,
        float64: dd,
        boolean: function(ww, dw, xw) {
          ww[xw.offset++] = dw ? 1 : 0
        },
        string: function(ww, dw, xw) {
          dw || (dw = "");
          let sw = zw(dw, "utf8"),
            Kw = 0;
          if (sw < 32) ww[xw.offset++] = 160 | sw, Kw = 1;
          else if (sw < 256) ww[xw.offset++] = 217, ww[xw.offset++] = sw, Kw = 2;
          else if (sw < 65536) ww[xw.offset++] = 218, Zw(ww, sw, xw), Kw = 3;
          else {
            if (!(sw < 4294967296)) throw new Error("String too long");
            ww[xw.offset++] = 219, Bw(ww, sw, xw), Kw = 5
          }
          return ew(ww, dw, xw), Kw + sw
        },
        number: function ww(dw, xw, sw) {
          return isNaN(xw) ? ww(dw, 0, sw) : isFinite(xw) ? xw !== (0 | xw) ? Math.abs(xw) <= 34028235e31 && (kw[0] = xw, Math.abs(Math.abs(kw[0]) - Math.abs(xw)) < 1e-4) ? (dw[sw.offset++] = 202, wd(dw, xw, sw), 5) : (dw[sw.offset++] = 203, dd(dw, xw, sw), 9) : xw >= 0 ? xw < 128 ? (dw[sw.offset++] = 255 & xw, 1) : xw < 256 ? (dw[sw.offset++] = 204, dw[sw.offset++] = 255 & xw, 2) : xw < 65536 ? (dw[sw.offset++] = 205, Zw(dw, xw, sw), 3) : xw < 4294967296 ? (dw[sw.offset++] = 206, Bw(dw, xw, sw), 5) : (dw[sw.offset++] = 207, gw(dw, xw, sw), 9) : xw >= -32 ? (dw[sw.offset++] = 224 | xw + 32, 1) : xw >= -128 ? (dw[sw.offset++] = 208, Gw(dw, xw, sw), 2) : xw >= -32768 ? (dw[sw.offset++] = 209, Fw(dw, xw, sw), 3) : xw >= -2147483648 ? (dw[sw.offset++] = 210, Xw(dw, xw, sw), 5) : (dw[sw.offset++] = 211, Lw(dw, xw, sw), 9) : ww(dw, xw > 0 ? Number.MAX_SAFE_INTEGER : -Number.MAX_SAFE_INTEGER, sw)
        },
        utf8Write: ew,
        utf8Length: zw
      },
      sd = new ArrayBuffer(8),
      Kd = new Int32Array(sd),
      od = new Float32Array(sd),
      vd = new Float64Array(sd),
      Od = new BigUint64Array(sd),
      Wd = new BigInt64Array(sd);

    function Sd(ww, dw, xw) {
      xw > ww.length - dw.offset && (xw = ww.length - dw.offset);
      for (var sw = "", Kw = 0, ow = dw.offset, vw = dw.offset + xw; ow < vw; ow++) {
        var Ow = ww[ow];
        if (0 !== (128 & Ow))
          if (192 !== (224 & Ow))
            if (224 !== (240 & Ow)) {
              if (240 !== (248 & Ow)) {
                console.error("decode.utf8Read(): Invalid byte " + Ow + " at offset " + ow + ". Skip to end of string: " + (dw.offset + xw));
                break
              }(Kw = (7 & Ow) << 18 | (63 & ww[++ow]) << 12 | (63 & ww[++ow]) << 6 | 63 & ww[++ow]) >= 65536 ? (Kw -= 65536, sw += String.fromCharCode(55296 + (Kw >>> 10), 56320 + (1023 & Kw))) : sw += String.fromCharCode(Kw)
            } else sw += String.fromCharCode((15 & Ow) << 12 | (63 & ww[++ow]) << 6 | 63 & ww[++ow]);
        else sw += String.fromCharCode((31 & Ow) << 6 | 63 & ww[++ow]);
        else sw += String.fromCharCode(Ow)
      }
      return dw.offset += xw, sw
    }

    function Cd(ww, dw) {
      return Hd(ww, dw) << 24 >> 24
    }

    function Hd(ww, dw) {
      return ww[dw.offset++]
    }

    function bd(ww, dw) {
      return md(ww, dw) << 16 >> 16
    }

    function md(ww, dw) {
      return ww[dw.offset++] | ww[dw.offset++] << 8
    }

    function Dd(ww, dw) {
      return ww[dw.offset++] | ww[dw.offset++] << 8 | ww[dw.offset++] << 16 | ww[dw.offset++] << 24
    }

    function Yd(ww, dw) {
      return Dd(ww, dw) >>> 0
    }

    function td(ww, dw) {
      return Kd[0] = Dd(ww, dw), od[0]
    }

    function cd(ww, dw) {
      return Kd[0] = Dd(ww, dw), Kd[1] = Dd(ww, dw), vd[0]
    }

    function Md(ww, dw) {
      const xw = Yd(ww, dw);
      return Dd(ww, dw) * Math.pow(2, 32) + xw
    }

    function nd(ww, dw) {
      const xw = Yd(ww, dw);
      return Yd(ww, dw) * Math.pow(2, 32) + xw
    }
    const Vd = {
        utf8Read: Sd,
        int8: Cd,
        uint8: Hd,
        int16: bd,
        uint16: md,
        int32: Dd,
        uint32: Yd,
        float32: td,
        float64: cd,
        int64: Md,
        uint64: nd,
        bigint64: function(ww, dw) {
          return Kd[0] = Dd(ww, dw), Kd[1] = Dd(ww, dw), Wd[0]
        },
        biguint64: function(ww, dw) {
          return Kd[0] = Dd(ww, dw), Kd[1] = Dd(ww, dw), Od[0]
        },
        boolean: function(ww, dw) {
          return Hd(ww, dw) > 0
        },
        string: function(ww, dw) {
          const xw = ww[dw.offset++];
          let sw;
          return xw < 192 ? sw = 31 & xw : 217 === xw ? sw = Hd(ww, dw) : 218 === xw ? sw = md(ww, dw) : 219 === xw && (sw = Yd(ww, dw)), Sd(ww, dw, sw)
        },
        number: function(ww, dw) {
          const xw = ww[dw.offset++];
          return xw < 128 ? xw : 202 === xw ? td(ww, dw) : 203 === xw ? cd(ww, dw) : 204 === xw ? Hd(ww, dw) : 205 === xw ? md(ww, dw) : 206 === xw ? Yd(ww, dw) : 207 === xw ? nd(ww, dw) : 208 === xw ? Cd(ww, dw) : 209 === xw ? bd(ww, dw) : 210 === xw ? Dd(ww, dw) : 211 === xw ? Md(ww, dw) : xw > 223 ? -1 * (255 - xw + 1) : void 0
        },
        stringCheck: function(ww, dw) {
          const xw = ww[dw.offset];
          return xw < 192 && xw > 160 || 217 === xw || 218 === xw || 219 === xw
        }
      },
      Id = {},
      Nd = new Map;

    function Pd(ww, dw) {
      dw.constructor && (Object.prototype.hasOwnProperty.call(dw, "constructor") && null == dw.constructor[Symbol.metadata] && ow(dw.constructor), Nd.set(dw.constructor, ww), Id[ww] = dw), dw.encode && (xd[ww] = dw.encode), dw.decode && (Vd[ww] = dw.decode)
    }

    function yd(ww) {
      for (const dw in ww) Pd(dw, ww[dw]);
      return ww => Ps(ww)
    }
    const Ed = "ArraySchema does not support streaming \u2014 positional ops (splice / unshift / reverse) shift subsequent indexes, so holding ADDs back for a later tick under `maxPerTick` would desync the decoder. Use `t.stream(X)` (stable monotonic positions) or `t.map(X).stream()` (stable keys) instead.";

    function fd() {
      return {
        pendingByView: new Map,
        sentByView: new Map,
        broadcastPending: new Set,
        sentBroadcast: new Set,
        broadcastDeletes: new Set,
        maxPerTick: 32
      }
    }

    function Jd(ww) {
      return ww._stream ??= fd()
    }

    function pd(ww, dw, xw) {
      0 === dw.activeViews.size && Jd(ww).broadcastPending.add(xw)
    }

    function Td(ww, dw, xw, sw) {
      const ow = ww._stream;
      if (void 0 === ow) return !0;
      let vw = !1;
      return ow.broadcastPending.delete(sw) ? vw = !0 : ow.sentBroadcast.delete(sw) && ow.broadcastDeletes.add(sw), dw.forEachActiveView((ww => {
        const dw = ow.pendingByView.get(ww.id);
        if (dw?.has(sw)) return dw.delete(sw), void(vw = !0);
        const Ow = ow.sentByView.get(ww.id);
        if (Ow?.has(sw)) {
          Ow.delete(sw);
          let dw = ww.changes.get(xw);
          void 0 === dw && (dw = new Map, ww.changes.set(xw, dw)), dw.set(sw, Kw.DELETE)
        }
      })), vw
    }

    function Ud(ww, dw) {
      const xw = ww._stream?.pendingByView;
      if (void 0 === xw) return !1;
      for (const [sw, Kw] of xw)
        if (Kw.size > 0 && void 0 !== dw.activeViews.get(sw)?.deref()) return !0;
      return !1
    }

    function Ad(ww) {
      const dw = ww._stream;
      return void 0 !== dw && (dw.broadcastPending.size > 0 || dw.broadcastDeletes.size > 0)
    }

    function jd(ww, dw, xw) {
      const sw = Jd(ww);
      let Kw = sw.pendingByView.get(dw);
      void 0 === Kw && (Kw = new Set, sw.pendingByView.set(dw, Kw)), Kw.add(xw)
    }

    function hd(ww, dw) {
      const xw = ww._stream;
      void 0 !== xw && (xw.pendingByView.delete(dw), xw.sentByView.delete(dw), xw.priorityByView?.delete(dw))
    }
    const qd = {
      8: "uint8",
      16: "uint16",
      32: "uint32"
    };

    function ud(ww) {
      if (null == ww || "object" !== typeof ww) throw new Error("t.quantized(): options object with { min, max } is required.");
      const {
        min: dw,
        max: xw
      } = ww;
      if ("number" !== typeof dw || "number" !== typeof xw || !(xw > dw) || !Number.isFinite(dw) || !Number.isFinite(xw)) throw new Error(`t.quantized(): require finite min < max (got min=${dw}, max=${xw}).`);
      const sw = ww.bits ?? 16;
      if (8 !== sw && 16 !== sw && 32 !== sw) throw new Error(`t.quantized(): bits must be 8, 16 or 32 (got ${sw}).`);
      const Kw = ww.mode ?? "clamp";
      if ("clamp" !== Kw && "wrap" !== Kw) throw new Error(`t.quantized(): mode must be "clamp" or "wrap" (got ${JSON.stringify(Kw)}).`);
      const ow = "wrap" === Kw,
        vw = Math.pow(2, sw);
      return {
        min: dw,
        max: xw,
        bits: sw,
        wrap: ow,
        wire: qd[sw],
        range: xw - dw,
        span: ow ? vw : dw === -xw ? vw - 2 : vw - 1
      }
    }

    function rd(ww) {
      return null !== ww && "object" === typeof ww && void 0 !== ww.quantized
    }

    function ld(ww, dw) {
      if (ww.wrap) {
        if (!Number.isFinite(dw)) return 0;
        const xw = ww.range;
        let sw = (dw - ww.min) % xw;
        sw < 0 && (sw += xw);
        const Kw = ww.span;
        return Math.floor(sw / xw * Kw + .5) % Kw
      }
      if (dw !== dw) return 0;
      const xw = dw < ww.min ? ww.min : dw > ww.max ? ww.max : dw;
      return Math.floor((xw - ww.min) / ww.range * ww.span + .5)
    }

    function kd(ww, dw) {
      return ww.min + dw / ww.span * ww.range
    }

    function Qd(ww) {
      const dw = xd[ww.wire];
      return (xw, sw, Kw) => dw(xw, ld(ww, sw), Kw)
    }
    class Rd {
      types = {};
      schemas = new Map;
      hasFilters = !1;
      static inheritedTypes = new WeakMap;
      static cachedContexts = new WeakMap;
      static register(ww) {
        const dw = Object.getPrototypeOf(ww);
        if (dw !== As) {
          let xw = Rd.inheritedTypes.get(dw);
          xw || (xw = new Set, Rd.inheritedTypes.set(dw, xw)), xw.add(ww)
        }
      }
      static cache(ww) {
        let dw = Rd.cachedContexts.get(ww);
        return dw || (dw = new Rd(ww), Rd.cachedContexts.set(ww, dw)), dw
      }
      constructor(ww) {
        ww && this.discoverTypes(ww)
      }
      has(ww) {
        return this.schemas.has(ww)
      }
      get(ww) {
        return this.types[ww]
      }
      add(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.schemas.size;
        return !this.schemas.has(ww) && (this.types[dw] = ww, null == ww[Symbol.metadata] && Bd.initialize(ww), this.schemas.set(ww, dw), !0)
      }
      getTypeId(ww) {
        return this.schemas.get(ww)
      }
      discoverTypes(ww) {
        if (!this.add(ww)) return;
        Rd.inheritedTypes.get(ww)?.forEach((ww => {
          this.discoverTypes(ww)
        }));
        let dw = ww;
        for (;
          (dw = Object.getPrototypeOf(dw)) && dw !== As && dw !== Function.prototype;) this.discoverTypes(dw);
        const xw = ww[Symbol.metadata];
        (xw[Tw] || xw[hw]) && (this.hasFilters = !0);
        for (const sw in xw) {
          const ww = xw[sw].type;
          if ("string" !== typeof ww && !rd(ww))
            if ("function" === typeof ww) this.discoverTypes(ww);
            else {
              const dw = Object.values(ww)[0];
              if ("string" === typeof dw) continue;
              this.discoverTypes(dw)
            }
        }
      }
      debug() {
        return `TypeContext ->\n\tSchema types: ${this.schemas.size}\n\thasFilters: ${this.hasFilters}`
      }
    }

    function zd(ww) {
      const dw = Gd(ww);
      return dw ? {
        complexTypeKlass: Id[dw],
        childType: ww[dw]
      } : {
        complexTypeKlass: !1,
        childType: ww
      }
    }

    function ed(ww, dw) {
      const xw = Fd(ww),
        sw = Gd(xw),
        Kw = sw && Gd(xw[sw]);
      if (Kw) throw new Error(`${dw?`${dw}: `:""}@colyseus/schema: nested collections are not supported ("${sw}" of "${Kw}"). Collections can only hold primitive types or Schema classes, wrap the inner ${Kw} in a Schema class.`);
      return xw
    }

    function Gd(ww) {
      return "object" === typeof ww && null !== ww ? Object.keys(ww).find((ww => void 0 !== Id[ww])) : void 0
    }

    function Fd(ww) {
      if ("object" !== typeof ww || null === ww) return ww;
      if (Array.isArray(ww)) return {
        array: Fd(ww[0])
      };
      const dw = function(ww) {
        const dw = Object.keys(ww),
          xw = dw.filter((ww => /\d+/.test(ww)));
        if (xw.length > 0 && xw.length === dw.length / 2 && ww[ww[xw[0]]] == xw[0]) return "number";
        if (dw.length > 0 && dw.every((dw => ww[dw] === dw))) return "string"
      }(ww);
      if (dw) return dw;
      if (rd(ww)) return "string" === typeof ww.quantized.wire ? ww : {
        quantized: ud(ww.quantized)
      };
      if (void 0 !== ww.type) return Fd(ww.type);
      const xw = Gd(ww);
      return xw && (ww[xw] = Fd(ww[xw])), ww
    }
    const Zd = [pw, iw, aw, Aw, jw, hw, fw];

    function Xd(ww, dw, xw) {
      ww[dw] || Object.defineProperty(ww, dw, {
        value: [],
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), ww[dw].push(xw)
    }
    const Bd = {
        addField(ww, dw, xw, sw, Kw) {
          if (dw >= 63) throw new Error(`Can't define field '${xw}'.\nSchema instances may only have up to 63 fields.`);
          ww[dw] = Object.assign(ww[dw] || {}, {
            type: sw,
            index: dw,
            name: xw
          }), Object.defineProperty(ww, yw, {
            value: ww[yw] || {},
            enumerable: !1,
            configurable: !0
          }), ww[yw][xw] = Kw || {
            value: void 0,
            writable: !0,
            enumerable: !0,
            configurable: !0
          }, Object.defineProperty(ww, Jw, {
            value: dw,
            enumerable: !1,
            configurable: !0
          }), Object.defineProperty(ww, xw, {
            value: dw,
            enumerable: !1,
            configurable: !0
          }), "string" === typeof ww[dw].type || rd(ww[dw].type) || (void 0 === ww[pw] && Object.defineProperty(ww, pw, {
            value: [],
            enumerable: !1,
            configurable: !0
          }), ww[pw].push(dw));
          const ow = ww[dw].type;
          if (ow && "object" === typeof ow && void 0 !== ow.stream) {
            if (void 0 !== ow.array) throw new Error(Ed);
            ww[dw].stream = !0, ww[hw] || Object.defineProperty(ww, hw, {
              value: [],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), ww[hw].includes(dw) || ww[hw].push(dw);
            const Kw = sw?.priority;
            "function" === typeof Kw && Bd.setStreamPriority(ww, xw, Kw)
          }
        },
        setTag(ww, dw, xw) {
          const sw = ww[dw];
          if (ww[sw].tag = xw, ww[Tw] || (Object.defineProperty(ww, Tw, {
              value: [],
              enumerable: !1,
              configurable: !0
            }), Object.defineProperty(ww, Uw, {
              value: {},
              enumerable: !1,
              configurable: !0
            })), ww[Tw].push(sw), xw < 0) ww[Uw][xw] || (ww[Uw][xw] = []), ww[Uw][xw].push(sw);
          else
            for (let Kw = xw; Kw > 0; Kw &= Kw - 1) {
              const dw = Kw & -Kw;
              ww[Uw][dw] || (ww[Uw][dw] = []), ww[Uw][dw].push(sw)
            }
        },
        setUnreliable(ww, dw) {
          const xw = ww[dw];
          if ("string" !== typeof ww[xw].type) throw new Error(`@unreliable cannot be applied to ref-type field "${dw}". For ref-type fields, mark each primitive sub-field with @unreliable instead. See README "Limitations and best practices".`);
          ww[xw].unreliable = !0, ww[iw] || Object.defineProperty(ww, iw, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), ww[iw].push(xw)
        },
        setPatchOnly(ww, dw) {
          const xw = ww[dw];
          if (ww[xw].fullStateOnly) throw new Error(`field "${dw}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          ww[xw].patchOnly = !0, Xd(ww, aw, xw), Xd(ww, Aw, xw)
        },
        setDeprecated(ww, dw) {
          const xw = ww[dw];
          ww[xw].deprecated = !0, Xd(ww, Aw, xw), Object.defineProperty(ww, xw, {
            value: ww[xw],
            enumerable: !1,
            configurable: !0
          })
        },
        setFullStateOnly(ww, dw) {
          const xw = ww[dw];
          if (ww[xw].patchOnly) throw new Error(`field "${dw}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          ww[xw].fullStateOnly = !0, Xd(ww, jw, xw)
        },
        setStream(ww, dw) {
          const xw = ww[dw];
          ww[xw].stream = !0, ww[hw] || Object.defineProperty(ww, hw, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), ww[hw].push(xw)
        },
        setStreamPriority(ww, dw, xw) {
          const sw = ww[dw];
          ww[qw] || Object.defineProperty(ww, qw, {
            value: {},
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), ww[qw][sw] = xw
        },
        getStreamPriority: (ww, dw) => ww?.[qw]?.[dw],
        defineField(ww, dw, xw, sw, Kw) {
          const ow = ed(Kw, `${ww.name}.${sw}`),
            {
              complexTypeKlass: vw,
              childType: Ow
            } = zd(ow);
          Bd.addField(dw, xw, sw, ow, Es(sw, xw, Ow, vw)), dw[yw][sw] && Object.defineProperty(ww.prototype, sw, dw[yw][sw]), ("string" === typeof ow || rd(ow)) && (dw[fw] || Object.defineProperty(dw, fw, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), dw[fw][xw] = "string" === typeof ow ? xd[ow] : Qd(ow.quantized))
        },
        setFields(ww, dw) {
          const xw = ww.prototype.constructor;
          Rd.register(xw);
          const sw = Object.getPrototypeOf(xw),
            Kw = sw && sw[Symbol.metadata],
            ow = Bd.initialize(xw);
          xw[Ww] || (xw[Ww] = As[Ww]), xw[Sw] || (xw[Sw] = As[Sw]), xw[Cw] || (xw[Cw] = As[Cw]), xw.prototype.toJSON || (xw.prototype.toJSON = As.prototype.toJSON);
          let vw = ow[Jw] ?? (Kw && Kw[Jw]) ?? -1;
          vw++, ow[fw] || Object.defineProperty(ow, fw, {
            value: Kw?.[fw] ? [...Kw[fw]] : [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          });
          for (const Ow in dw) {
            if (void 0 !== ow[Ow]) throw new Error(`@colyseus/schema: Duplicate '${Ow}' definition on '${xw.name||"(anonymous)"}'.`);
            Bd.defineField(xw, ow, vw, Ow, dw[Ow]), vw++
          }
          return ww
        },
        isDeprecated: (ww, dw) => !0 === ww[dw].deprecated,
        initialize(ww) {
          const dw = Object.getPrototypeOf(ww),
            xw = dw[Symbol.metadata];
          let sw = ww[Symbol.metadata] ?? Object.create(null);
          if (dw !== As && sw === xw && (sw = Object.create(null), xw)) {
            Object.setPrototypeOf(sw, xw), Object.defineProperty(sw, Jw, {
              value: xw[Jw],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), void 0 !== xw[Tw] && (Object.defineProperty(sw, Tw, {
              value: [...xw[Tw]],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), Object.defineProperty(sw, Uw, {
              value: {
                ...xw[Uw]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            }));
            for (const ww of Zd) {
              const dw = xw[ww];
              void 0 !== dw && Object.defineProperty(sw, ww, {
                value: [...dw],
                enumerable: !1,
                configurable: !0,
                writable: !0
              })
            }
            Object.defineProperty(sw, yw, {
              value: {
                ...xw[yw]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            })
          }
          return Object.defineProperty(ww, Symbol.metadata, {
            value: sw,
            writable: !1,
            configurable: !0
          }), sw
        },
        isValidInstance: ww => ww.constructor[Symbol.metadata] && Object.prototype.hasOwnProperty.call(ww.constructor[Symbol.metadata], Jw),
        getFields(ww) {
          const dw = ww[Symbol.metadata],
            xw = {};
          for (let sw = 0; sw <= dw[Jw]; sw++) xw[dw[sw].name] = dw[sw].type;
          return xw
        },
        hasViewTagAtIndex: (ww, dw) => ww?.[Tw]?.includes(dw),
        hasUnreliableAtIndex: (ww, dw) => ww?.[iw]?.includes(dw),
        hasPatchOnlyAtIndex: (ww, dw) => ww?.[aw]?.includes(dw),
        hasFullStateOnlyAtIndex: (ww, dw) => ww?.[jw]?.includes(dw),
        hasStreamAtIndex: (ww, dw) => ww?.[hw]?.includes(dw)
      },
      Ld = (ww, dw, xw) => ww(dw, xw);
    class gd {
      dirtyLow = 0;
      dirtyHigh = 0;
      ops;
      constructor(ww) {
        this.ops = new Uint8Array(Math.max(ww + 1, 1))
      }
      record(ww, dw) {
        const xw = this.ops[ww];
        0 === xw ? this.ops[ww] = dw : (xw === Kw.DELETE || xw === Kw.ADD && dw === Kw.DELETE_AND_ADD) && (this.ops[ww] = Kw.DELETE_AND_ADD), ww < 32 ? this.dirtyLow |= 1 << ww : this.dirtyHigh |= 1 << ww - 32
      }
      recordDelete(ww, dw) {
        this.ops[ww] = dw, ww < 32 ? this.dirtyLow |= 1 << ww : this.dirtyHigh |= 1 << ww - 32
      }
      recordRaw(ww, dw) {
        this.record(ww, dw)
      }
      operationAt(ww) {
        const dw = this.ops[ww];
        return 0 === dw ? void 0 : dw
      }
      setOperationAt(ww, dw) {
        this.ops[ww] = dw
      }
      forEach(ww) {
        this.forEachWithCtx(ww, Ld)
      }
      forEachWithCtx(ww, dw) {
        let xw = this.dirtyLow,
          sw = this.dirtyHigh;
        const Kw = this.ops;
        for (; 0 !== xw;) {
          const sw = xw & -xw,
            ow = 31 - Math.clz32(sw);
          xw ^= sw, dw(ww, ow, Kw[ow])
        }
        for (; 0 !== sw;) {
          const xw = sw & -sw,
            ow = 31 - Math.clz32(xw) + 32;
          sw ^= xw, dw(ww, ow, Kw[ow])
        }
      }
      size() {
        return dx(this.dirtyLow) + dx(this.dirtyHigh)
      }
      has() {
        return 0 !== (this.dirtyLow | this.dirtyHigh)
      }
      reset() {
        this.dirtyLow = 0, this.dirtyHigh = 0, this.ops.fill(0)
      }
    }
    class wx {
      Qp = new Map;
      pureOps = [];
      record(ww, dw) {
        const xw = this.Qp.get(ww);
        void 0 === xw ? this.Qp.set(ww, dw) : (xw === Kw.DELETE || xw === Kw.ADD && dw === Kw.DELETE_AND_ADD) && this.Qp.set(ww, Kw.DELETE_AND_ADD)
      }
      recordDelete(ww, dw) {
        this.Qp.set(ww, dw)
      }
      recordRaw(ww, dw) {
        this.Qp.set(ww, dw)
      }
      recordPure(ww) {
        this.pureOps.push([this.Qp.size, ww])
      }
      operationAt(ww) {
        return this.Qp.get(ww)
      }
      setOperationAt(ww, dw) {
        this.Qp.has(ww) && this.Qp.set(ww, dw)
      }
      forEach(ww) {
        this.forEachWithCtx(ww, Ld)
      }
      forEachWithCtx(ww, dw) {
        const xw = this.pureOps;
        if (xw.length > 0) {
          let sw = 0,
            Kw = 0;
          for (const [ow, vw] of this.Qp) {
            for (; sw < xw.length && xw[sw][0] <= Kw;) {
              const Kw = xw[sw++][1];
              dw(ww, -Kw, Kw)
            }
            dw(ww, ow, vw), Kw++
          }
          for (; sw < xw.length;) {
            const Kw = xw[sw++][1];
            dw(ww, -Kw, Kw)
          }
        } else
          for (const [sw, Kw] of this.Qp) dw(ww, sw, Kw)
      }
      size() {
        return this.Qp.size + this.pureOps.length
      }
      has() {
        return this.Qp.size > 0 || this.pureOps.length > 0
      }
      reset() {
        this.Qp.clear(), this.pureOps.length = 0
      }
      shift(ww) {
        const dw = new Map;
        for (const [xw, sw] of this.Qp) dw.set(xw + ww, sw);
        this.Qp = dw
      }
    }

    function dx(ww) {
      return 16843009 * ((ww = (858993459 & (ww -= ww >>> 1 & 1431655765)) + (ww >>> 2 & 858993459)) + (ww >>> 4) & 252645135) >>> 24
    }

    function xx(ww) {
      if (void 0 === ww) return 0;
      let dw = 0;
      for (let xw = 0, sw = ww.length; xw < sw; xw++) {
        const sw = ww[xw];
        sw < 32 && (dw |= 1 << sw)
      }
      return dw
    }

    function sx(ww) {
      const dw = ww.constructor;
      if (Object.prototype.hasOwnProperty.call(dw, Ew)) return dw[Ew];
      const xw = dw[Symbol.metadata],
        sw = Bd.isValidInstance(ww),
        Kw = (xw?.[Tw]?.length ?? 0) > 0,
        ow = function(ww) {
          const dw = [],
            xw = [],
            sw = [],
            Kw = [],
            ow = ww?.[Jw];
          if (void 0 === ow) return {
            names: dw,
            types: xw,
            tags: sw,
            encoders: Kw
          };
          const vw = ww[fw];
          for (let Ow = 0; Ow <= ow; Ow++) {
            const ow = ww[Ow];
            void 0 !== ow ? (dw[Ow] = ow.name, xw[Ow] = ow.type, sw[Ow] = ow.tag, Kw[Ow] = vw?.[Ow]) : (dw[Ow] = void 0, xw[Ow] = void 0, sw[Ow] = void 0, Kw[Ow] = void 0)
          }
          return {
            names: dw,
            types: xw,
            tags: sw,
            encoders: Kw
          }
        }(xw),
        vw = sw && !Kw ? void 0 : dw[Hw],
        Ow = {
          encoder: dw[Sw],
          filter: vw,
          metadata: xw,
          isSchema: sw,
          filterBitmask: sw ? xx(xw?.[Tw]) : 0,
          hasAnyFullStateOnly: (xw?.[jw]?.length ?? 0) > 0,
          hasAnyUnreliable: (xw?.[iw]?.length ?? 0) > 0,
          hasAnyStream: (xw?.[hw]?.length ?? 0) > 0,
          hasAnyView: Kw,
          fullStateOnlyBitmask: xx(xw?.[jw]),
          unreliableBitmask: xx(xw?.[iw]),
          streamBitmask: xx(xw?.[hw]),
          names: ow.names,
          types: ow.types,
          tags: ow.tags,
          encoders: ow.encoders
        };
      return Object.defineProperty(dw, Ew, {
        value: Ow,
        enumerable: !1,
        writable: !0,
        configurable: !0
      }), Ow
    }

    function Kx(ww, dw) {
      if (void 0 !== ww.parentRef && dw(ww.parentRef, ww._parentIndex)) return !0;
      for (let xw = ww.extraParents; void 0 !== xw; xw = xw.next)
        if (dw(xw.ref, xw.index)) return !0;
      return !1
    }
    const ox = (ww, dw) => {
        ww.isFieldUnreliable(dw) ? ww.ensureUnreliableRecorder().record(dw, Kw.ADD) : ww.record(dw, Kw.ADD)
      },
      vx = (ww, dw) => ww(dw);

    function Ox(ww, dw, xw) {
      const sw = ww.refTarget;
      if (void 0 !== sw[tw]) {
        if (ww.isPatchOnly) return;
        if (Array.isArray(sw.items)) {
          const ww = sw.items;
          for (let sw = 0, Kw = ww.length; sw < Kw; sw++) void 0 !== ww[sw] && xw(dw, sw)
        } else if (void 0 !== sw.journal)
          for (const [ww, Kw] of sw.journal.keyByIndex) sw.$items.has(Kw) && xw(dw, ww);
        else if (void 0 !== sw.$items)
          for (const ww of sw.$items.keys()) xw(dw, ww)
      } else {
        const Kw = ww.metadata;
        if (!Kw) return;
        const ow = Kw[Jw] ?? -1,
          vw = Kw[Aw],
          Ow = ww.encDescriptor.names;
        for (let ww = 0; ww <= ow; ww++) {
          const Kw = Ow[ww];
          if (void 0 === Kw) continue;
          if (vw && vw.includes(ww)) continue;
          const ow = sw[Kw];
          void 0 !== ow && null !== ow && xw(dw, ww)
        }
      }
    }

    function Wx(ww, dw, xw, sw) {
      ! function(ww, dw, xw) {
        if (!dw) return;
        const sw = dw[Yw],
          Kw = !sw._isSchema;
        let ow;
        Kw ? (dw = sw.parent, xw = sw.parentIndex, ow = dw?.[Yw].metadata) : ow = sw.metadata;
        const vw = (ow?.[aw]?.includes(xw) ? Jx : 0) | (ow?.[jw]?.includes(xw) ? px : 0),
          Ow = sw.flags & ix | vw,
          Ww = ww.flags;
        ww.flags = Ww | Ow;
        Ow & ~Ww & px && (ww.reset(), ww.unreliableRecorder?.reset());
        const Sw = ww.root?.types;
        if (!Sw?.hasFilters) return;
        const Cw = ow?.[Tw]?.includes(xw) ?? !1,
          Hw = ow?.[hw]?.includes(xw) ?? !1,
          bw = sw.isFiltered || Cw || Hw;
        if (ww.isFiltered = bw, Hw && !Kw) {
          ww.isStreamCollection = !0;
          const dw = Jd(ww.ref);
          if (void 0 === dw.priority) {
            const ww = Bd.getStreamPriority(ow, xw);
            void 0 !== ww && (dw.priority = ww)
          }
          ww.root?.registerStream(ww.ref)
        }
        if (bw) {
          const dw = Cx(ww);
          ww.isVisibilitySharedWithParent = sw.isFiltered && dw && !Hw && (!Cw || Kw && ow[xw].tag !== cs)
        }
      }(ww, dw, xw), ww.isFullStateOnly || (ww.has() && ww.root?.enqueueChangeTree(ww), ww.unreliableRecorder?.has() && ww.root?.enqueueUnreliable(ww), ww.has() || ww.unreliableRecorder?.has() || ww.root?.enqueueChangeTree(ww))
    }

    function Sx(ww) {
      const dw = ww.pendingFilterRefresh;
      for (let xw = 0; xw < dw.length; xw++) {
        const ww = dw[xw];
        0 !== (ww.flags & Ux) && Hx(ww)
      }
      dw.length = 0
    }

    function Cx(ww) {
      return ww._isSchema || "string" !== typeof ww.refTarget[tw]
    }

    function Hx(ww) {
      ww.flags &= ~Ux;
      const dw = ww.root;
      if (void 0 === dw || void 0 === ww.parentRef) return;
      const xw = Cx(ww);
      let sw = tx(ww, ww.parentRef, ww._parentIndex, xw);
      for (let ow = ww.extraParents; void 0 !== ow && sw !== Yx; ow = ow.next) sw |= tx(ww, ow.ref, ow.index, xw);
      if (0 === sw) return;
      ww.isVisibilitySharedWithParent = 0 !== (sw & Dx);
      const Kw = 0 === (sw & mx);
      Kw !== ww.isFiltered && (ww.isFiltered = Kw, Kw || ww.isFullStateOnly || (ww.forEachLiveWithCtx(ww, ox), ww.has() && dw.enqueueChangeTree(ww), ww.unreliableRecorder?.has() && dw.enqueueUnreliable(ww)), ww.forEachChildWithCtx(ww, cx))
    }
    const bx = 1,
      mx = 2,
      Dx = 4,
      Yx = bx | mx | Dx;

    function tx(ww, dw, xw, sw) {
      const Kw = dw[Yw];
      if (Kw.root !== ww.root || ! function(ww, dw, xw) {
          const sw = dw.refTarget;
          if (dw.isArray) {
            const dw = sw.items,
              Kw = dw[xw];
            if (void 0 !== Kw && Kw[Yw] === ww) return !0;
            for (let xw = 0, sw = dw.length; xw < sw; xw++) {
              const sw = dw[xw];
              if (void 0 !== sw && sw[Yw] === ww) return !0
            }
            return !1
          }
          const Kw = dw.getValue(xw);
          return void 0 !== Kw && Kw[Yw] === ww
        }(ww, Kw, xw)) return 0;
      Kw.flags & Ux && Hx(Kw);
      let ow = bx;
      if (Kw._isSchema) {
        void 0 !== Kw.encDescriptor.tags[xw] || Kw.isFieldStream(xw) || (Kw.isFiltered ? sw && (ow |= Dx) : ow |= mx)
      } else if (Kw.isFiltered) {
        if (sw && !Kw.isStreamCollection) {
          const ww = Kw.parent?.[Yw];
          (ww?._isSchema ? ww.encDescriptor.tags[Kw.parentIndex] : void 0) !== cs && (ow |= Dx)
        }
      } else ow |= mx;
      return ow
    }
    const cx = (ww, dw, xw) => {
      Hx(dw)
    };

    function Mx(ww, dw, xw, sw) {
      if (ww.addParent(dw, sw), !xw) return;
      const Kw = xw.add(ww);
      xw !== ww.root && (ww.root = xw, Wx(ww, dw, sw));
      const ow = dw?.[Yw];
      if (void 0 !== ow && void 0 !== ow.subscribedViews && void 0 !== dw[tw] && function(ww, dw, xw, sw) {
          const Kw = ww.subscribedViews;
          if (void 0 === Kw) return;
          const ow = ww.isStreamCollection,
            vw = ow ? ww.ref : void 0,
            Ow = ow ? void 0 : xw[Yw];
          for (let Ww = 0, Sw = Kw.length; Ww < Sw; Ww++) {
            let ww = Kw[Ww];
            for (; 0 !== ww;) {
              const xw = ww & -ww;
              ww ^= xw;
              const Sw = 32 * Ww + (31 - Math.clz32(xw)),
                Cw = sw.activeViews.get(Sw),
                Hw = Cw?.deref();
              void 0 !== Hw ? ow ? jd(vw, Sw, dw) : void 0 !== Ow && Hw.markVisible(Ow) : Kw[Ww] &= ~xw
            }
          }
        }(ow, sw, ww.ref, xw), Kw) {
        let dw = Nx[Px];
        void 0 === dw && (dw = {
          parentRef: void 0,
          root: void 0
        }, Nx[Px] = dw), dw.parentRef = ww.ref, dw.root = xw, Px++, Vx(ww, dw, yx), Px--
      }
    }

    function nx(ww, dw, xw) {
      ww(dw, xw)
    }

    function Vx(ww, dw, xw) {
      const sw = ww.refTarget;
      if (sw[tw]) {
        if ("string" !== typeof sw[tw]) {
          const ww = sw.items;
          if (void 0 !== ww)
            for (let sw = 0, Kw = ww.length; sw < Kw; sw++) {
              const Kw = ww[sw];
              Kw && xw(dw, Kw[Yw], sw)
            } else {
              const ww = sw.$items,
                Kw = sw._collectionIndexes;
              for (const sw of ww.keys()) {
                const ow = ww.get(sw);
                ow && xw(dw, ow[Yw], Kw?.[sw] ?? sw)
              }
            }
        }
      } else {
        const Kw = ww.metadata,
          ow = Kw?.[pw];
        if (!ow) return;
        const vw = ww.encDescriptor.names;
        for (let ww = 0, Ow = ow.length; ww < Ow; ww++) {
          const Kw = ow[ww],
            Ow = sw[vw[Kw]];
          Ow && xw(dw, Ow[Yw], Kw)
        }
      }
    }

    function Ix(ww, dw, xw) {
      dw.root !== ww ? dw.setRoot(ww) : ww.add(dw)
    }
    const Nx = [];
    let Px = 0;

    function yx(ww, dw, xw) {
      if (dw.root === ww.root) return ww.root.add(dw), void ww.root.moveNextToParent(dw);
      dw.setParent(ww.parentRef, ww.root, xw)
    }

    function Ex(ww, dw, xw) {
      const sw = (3 & xw) << 3;
      return xw < 4 ? ww >>> sw & 255 : dw >>> sw & 255
    }
    const fx = (ww, dw, xw) => ww(dw, xw);
    const Jx = 16,
      px = 32,
      Tx = 128,
      Ux = 256,
      ix = Jx | px;
    class ax {
      ref;
      refTarget;
      get isArray() {
        return this.refTarget !== this.ref
      }
      metadata;
      encDescriptor;
      root;
      parentRef;
      _parentIndex;
      extraParents;
      flags = 4;
      refCount = 0;
      _fullSyncGen = 0;
      _isSchema = !1;
      dirtyLow = 0;
      dirtyHigh = 0;
      opsLow = 0;
      opsHigh = 0;
      ops;
      collDirty;
      collPureOps;
      unreliableRecorder;
      paused = !1;
      changesNode;
      unreliableChangesNode;
      visibleViews;
      tagViews;
      subscribedViews;
      get isFiltered() {
        return 0 !== (1 & this.flags)
      }
      set isFiltered(ww) {
        this.flags = ww ? 1 | this.flags : -2 & this.flags
      }
      get isVisibilitySharedWithParent() {
        return 0 !== (2 & this.flags)
      }
      set isVisibilitySharedWithParent(ww) {
        this.flags = ww ? 2 | this.flags : -3 & this.flags
      }
      get isNew() {
        return 0 !== (4 & this.flags)
      }
      set isNew(ww) {
        this.flags = ww ? 4 | this.flags : -5 & this.flags
      }
      get isUnreliable() {
        return 0 !== (8 & this.flags)
      }
      set isUnreliable(ww) {
        this.flags = ww ? 8 | this.flags : -9 & this.flags
      }
      get isPatchOnly() {
        return 0 !== (this.flags & Jx)
      }
      set isPatchOnly(ww) {
        this.flags = ww ? this.flags | Jx : this.flags & ~Jx
      }
      get isFullStateOnly() {
        return 0 !== (this.flags & px)
      }
      set isFullStateOnly(ww) {
        this.flags = ww ? this.flags | px : this.flags & ~px
      }
      get isStreamCollection() {
        return 0 !== (64 & this.flags)
      }
      set isStreamCollection(ww) {
        this.flags = ww ? 64 | this.flags : -65 & this.flags
      }
      get needsRestage() {
        return 0 !== (this.flags & Tx)
      }
      set needsRestage(ww) {
        this.flags = ww ? this.flags | Tx : -129 & this.flags
      }
      get hasFilteredFields() {
        return this.isFiltered || this.encDescriptor.hasAnyView
      }
      ensureUnreliableRecorder() {
        return void 0 === this.unreliableRecorder && (this.unreliableRecorder = this._isSchema ? new gd(this.metadata?.[Jw] ?? 0) : new wx), this.unreliableRecorder
      }
      isFieldUnreliable(ww) {
        const dw = this.encDescriptor;
        return !!dw.hasAnyUnreliable && (ww < 32 ? 0 !== (dw.unreliableBitmask & 1 << ww) : Bd.hasUnreliableAtIndex(this.metadata, ww))
      }
      isFieldFullStateOnly(ww) {
        if (this.isFullStateOnly) return !0;
        const dw = this.encDescriptor;
        return !!dw.hasAnyFullStateOnly && (ww < 32 ? 0 !== (dw.fullStateOnlyBitmask & 1 << ww) : Bd.hasFullStateOnlyAtIndex(this.metadata, ww))
      }
      isFieldStream(ww) {
        const dw = this.encDescriptor;
        return !!dw.hasAnyStream && (ww < 32 ? 0 !== (dw.streamBitmask & 1 << ww) : Bd.hasStreamAtIndex(this.metadata, ww))
      }
      constructor(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ww;
        this.ref = ww, this.refTarget = dw;
        const xw = sx(ww);
        this.encDescriptor = xw, this.metadata = xw.metadata;
        const sw = xw.isSchema;
        if (this._isSchema = sw, this.ops = void 0, this.collDirty = void 0, this.collPureOps = void 0, sw) {
          const ww = this.metadata?.[Jw] ?? 0;
          ww > 7 && (this.ops = new Uint8Array(ww + 1))
        } else this.collDirty = new Map
      }
      _opAt(ww) {
        const dw = this.ops;
        if (void 0 !== dw) return dw[ww];
        const xw = (3 & ww) << 3;
        return ww < 4 ? this.opsLow >>> xw & 255 : this.opsHigh >>> xw & 255
      }
      _opPut(ww, dw) {
        const xw = this.ops;
        if (void 0 !== xw) return void(xw[ww] = dw);
        const sw = (3 & ww) << 3,
          Kw = ~(255 << sw);
        ww < 4 ? this.opsLow = this.opsLow & Kw | dw << sw : this.opsHigh = this.opsHigh & Kw | dw << sw
      }
      _markDirty(ww) {
        ww < 32 ? this.dirtyLow |= 1 << ww : this.dirtyHigh |= 1 << ww - 32
      }
      record(ww, dw) {
        if (this._isSchema) {
          const xw = this._opAt(ww);
          0 === xw ? this._opPut(ww, dw) : (xw === Kw.DELETE || xw === Kw.ADD && dw === Kw.DELETE_AND_ADD) && this._opPut(ww, Kw.DELETE_AND_ADD), this._markDirty(ww)
        } else {
          const xw = this.collDirty,
            sw = xw.get(ww);
          let ow;
          ow = void 0 === sw ? dw : sw === Kw.DELETE || sw === Kw.ADD && dw === Kw.DELETE_AND_ADD ? Kw.DELETE_AND_ADD : sw, xw.set(ww, ow)
        }
      }
      recordDelete(ww, dw) {
        this._isSchema ? (this._opPut(ww, dw), this._markDirty(ww)) : this.collDirty.set(ww, dw)
      }
      recordRaw(ww, dw) {
        this._isSchema ? (this._opPut(ww, dw), this._markDirty(ww)) : this.collDirty.set(ww, dw)
      }
      recordPure(ww) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): pure operations are not supported");
        (this.collPureOps ??= []).push([this.collDirty.size, ww])
      }
      operationAt(ww) {
        if (this._isSchema) {
          const dw = this._opAt(ww);
          return 0 === dw ? void 0 : dw
        }
        return this.collDirty.get(ww)
      }
      setOperationAt(ww, dw) {
        if (this._isSchema) this._opPut(ww, dw);
        else {
          const xw = this.collDirty;
          xw.has(ww) && xw.set(ww, dw)
        }
      }
      forEach(ww) {
        this.forEachWithCtx(ww, fx)
      }
      forEachWithCtx(ww, dw) {
        if (this._isSchema) {
          let xw = this.dirtyLow,
            sw = this.dirtyHigh;
          const Kw = this.ops;
          if (void 0 !== Kw) {
            for (; 0 !== xw;) {
              const sw = xw & -xw,
                ow = 31 - Math.clz32(sw);
              xw ^= sw, dw(ww, ow, Kw[ow])
            }
            for (; 0 !== sw;) {
              const xw = sw & -sw,
                ow = 31 - Math.clz32(xw) + 32;
              sw ^= xw, dw(ww, ow, Kw[ow])
            }
          } else {
            const sw = this.opsLow,
              Kw = this.opsHigh;
            for (; 0 !== xw;) {
              const ow = xw & -xw,
                vw = 31 - Math.clz32(ow);
              xw ^= ow, dw(ww, vw, Ex(sw, Kw, vw))
            }
          }
          return
        }
        const xw = this.collDirty,
          sw = this.collPureOps;
        if (void 0 !== sw && sw.length > 0) {
          let Kw = 0,
            ow = 0;
          for (const [vw, Ow] of xw) {
            for (; Kw < sw.length && sw[Kw][0] <= ow;) {
              const xw = sw[Kw++][1];
              dw(ww, -xw, xw)
            }
            dw(ww, vw, Ow), ow++
          }
          for (; Kw < sw.length;) {
            const xw = sw[Kw++][1];
            dw(ww, -xw, xw)
          }
        } else
          for (const [Kw, ow] of xw) dw(ww, Kw, ow)
      }
      size() {
        return this._isSchema ? dx(this.dirtyLow) + dx(this.dirtyHigh) : this.collDirty.size + (this.collPureOps?.length ?? 0)
      }
      has() {
        return this._isSchema ? 0 !== (this.dirtyLow | this.dirtyHigh) : this.collDirty.size > 0 || void 0 !== this.collPureOps && this.collPureOps.length > 0
      }
      reset() {
        if (this._isSchema) return this.dirtyLow = 0, this.dirtyHigh = 0, void(void 0 !== this.ops ? this.ops.fill(0) : (this.opsLow = 0, this.opsHigh = 0));
        this.collDirty.clear(), void 0 !== this.collPureOps && (this.collPureOps.length = 0), this.flags &= -513
      }
      recycle() {
        if (void 0 !== this.root) throw new Error(`@colyseus/schema: cannot recycle an attached ChangeTree (${this.ref?.constructor?.name}). Remove the instance from its parent collection before releasing it to a pool.`);
        this.reset(), this.unreliableRecorder?.reset(), this.flags = 132, this._fullSyncGen = 0, this.parentRef = void 0, this._parentIndex = void 0, this.extraParents = void 0, this.changesNode = void 0, this.unreliableChangesNode = void 0, this.paused = !1, this.visibleViews = void 0, this.tagViews = void 0, this.subscribedViews = void 0
      }
      insertAt(ww, dw) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): insertAt is not supported");
        const xw = this.collDirty,
          sw = new Map,
          ow = !this.paused && !this.isFullStateOnly;
        if (ww > 0)
          for (const [Kw, vw] of xw) Kw < ww && sw.set(Kw, vw);
        if (ow)
          for (let vw = 0; vw < dw; vw++) sw.set(ww + vw, Kw.ADD);
        for (const [Kw, vw] of xw) Kw >= ww && sw.set(Kw + dw, vw);
        this.collDirty = sw, ow && this.root?.enqueueChangeTree(this)
      }
      removeAt(ww, dw) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): removeAt is not supported");
        const xw = this.collDirty,
          sw = ww + dw;
        let Kw = !1;
        for (const vw of xw.keys())
          if (vw >= sw) {
            Kw = !0;
            break
          } if (!Kw) {
          for (let dw = ww; dw < sw; dw++) xw.delete(dw);
          return
        }
        const ow = new Map;
        for (const [vw, Ow] of xw) vw < ww ? ow.set(vw, Ow) : vw >= sw && ow.set(vw - dw, Ow);
        this.collDirty = ow
      }
      unshift(ww) {
        this.insertAt(0, ww)
      }
      setRoot(ww) {
        ! function(ww, dw) {
          ww.root = dw;
          const xw = dw.add(ww);
          Wx(ww, ww.parent, ww.parentIndex), xw && Vx(ww, dw, Ix)
        }(this, ww)
      }
      setParent(ww, dw, xw) {
        Mx(this, ww, dw, xw)
      }
      forEachChild(ww) {
        Vx(this, ww, nx)
      }
      forEachChildWithCtx(ww, dw) {
        Vx(this, ww, dw)
      }
      forEachLive(ww) {
        Ox(this, ww, vx)
      }
      forEachLiveWithCtx(ww, dw) {
        Ox(this, ww, dw)
      }
      operation(ww) {
        this.paused || this.isFullStateOnly || (this.recordPure(ww), this.root?.enqueueChangeTree(this))
      }
      _routeAndRecord(ww, dw, xw) {
        if (!this.paused && !this.isFieldFullStateOnly(ww)) {
          if (this.isFieldUnreliable(ww) && !this.isNew) {
            const sw = this.ensureUnreliableRecorder();
            return xw ? sw.recordRaw(ww, dw) : sw.record(ww, dw), void this.root?.enqueueUnreliable(this)
          }
          xw ? this.recordRaw(ww, dw) : this.record(ww, dw), this.root?.enqueueChangeTree(this)
        }
      }
      change(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Kw.ADD;
        this._routeAndRecord(ww, dw, !1)
      }
      indexedOperation(ww, dw) {
        this._routeAndRecord(ww, dw, !0)
      }
      getChange(ww) {
        return this.operationAt(ww)
      }
      pause() {
        this.paused = !0
      }
      resume() {
        this.paused = !1
      }
      untracked(ww) {
        const dw = this.paused;
        this.paused = !0;
        try {
          return ww()
        } finally {
          this.paused = dw
        }
      }
      markDirty(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Kw.ADD;
        const xw = this.paused;
        this.paused = !1;
        try {
          this.change(ww, dw)
        } finally {
          this.paused = xw
        }
      }
      getValue(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.refTarget[bw](ww, dw)
      }
      delete(ww, dw) {
        if (void 0 === ww) {
          try {
            throw new Error(`@colyseus/schema ${this.ref.constructor.name}: trying to delete non-existing index '${ww}'`)
          } catch (HK) {
            console.warn(HK)
          }
          return
        }
        if (this.paused || this.isFieldFullStateOnly(ww)) return this.getValue(ww);
        const xw = this.isFieldUnreliable(ww) && !this.isNew;
        xw ? this.ensureUnreliableRecorder().recordDelete(ww, dw ?? Kw.DELETE) : this.recordDelete(ww, dw ?? Kw.DELETE);
        const sw = this.getValue(ww);
        return sw && sw[Yw] && this.root?.remove(sw[Yw]), xw ? this.root?.enqueueUnreliable(this) : this.root?.enqueueChangeTree(this), sw
      }
      endEncode() {
        this.reset(), this.changesNode = void 0, this._isSchema || this.refTarget[nw]?.(), this.isNew = !1
      }
      endEncodeUnreliable() {
        this.unreliableRecorder?.reset(), this.unreliableChangesNode = void 0, this._isSchema || this.refTarget[nw]?.()
      }
      discard() {
        this._isSchema || this.refTarget[nw]?.(), this.reset(), this.unreliableRecorder?.reset()
      }
      discardAll() {
        const ww = ww => {
          if (ww < 0) return;
          const dw = this.getValue(ww);
          dw && dw[Yw] && dw[Yw].discardAll()
        };
        this.forEach(ww), this.unreliableRecorder?.forEach(ww), this.discard()
      }
      get changed() {
        return this.has() || (this.unreliableRecorder?.has() ?? !1)
      }
      get parent() {
        return this.parentRef
      }
      get parentIndex() {
        return this._parentIndex
      }
      addParent(ww, dw) {
        ! function(ww, dw, xw) {
          if (ww.parentRef) {
            if (ww.parentRef[Yw] === dw[Yw]) return void(ww._parentIndex = xw);
            if (Kx(ww, ((ww, xw) => ww[Yw] === dw[Yw]))) return void(ww._parentIndex = xw)
          }
          void 0 === ww.parentRef ? (ww.parentRef = dw, ww._parentIndex = xw) : (ww.extraParents = {
            ref: ww.parentRef,
            index: ww._parentIndex,
            next: ww.extraParents
          }, ww.parentRef = dw, ww._parentIndex = xw)
        }(this, ww, dw)
      }
      setParentIndex(ww, dw) {
        ! function(ww, dw, xw) {
          if (void 0 !== ww.extraParents)
            if (ww.parentRef[Yw] !== dw[Yw]) {
              for (let sw = ww.extraParents; void 0 !== sw; sw = sw.next)
                if (sw.ref[Yw] === dw[Yw]) return void(sw.index = xw)
            } else ww._parentIndex = xw;
          else ww._parentIndex = xw
        }(this, ww, dw)
      }
      removeParent() {
        return function(ww, dw) {
          if (ww.parentRef && ww.parentRef[Yw] === dw[Yw]) return ww.extraParents ? (ww.parentRef = ww.extraParents.ref, ww._parentIndex = ww.extraParents.index, ww.extraParents = ww.extraParents.next) : (ww.parentRef = void 0, ww._parentIndex = void 0), !0;
          let xw = ww.extraParents,
            sw = null;
          for (; xw;) {
            if (xw.ref[Yw] === dw[Yw]) return sw ? sw.next = xw.next : ww.extraParents = xw.next, !0;
            sw = xw, xw = xw.next
          }
          return void 0 === ww.parentRef
        }(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.parent)
      }
      findParent(ww) {
        return function(ww, dw) {
          if (void 0 !== ww.parentRef && dw(ww.parentRef, ww._parentIndex)) return {
            ref: ww.parentRef,
            index: ww._parentIndex
          };
          for (let xw = ww.extraParents; void 0 !== xw; xw = xw.next)
            if (dw(xw.ref, xw.index)) return {
              ref: xw.ref,
              index: xw.index
            }
        }(this, ww)
      }
      hasParent(ww) {
        return Kx(this, ww)
      }
      indexInParent(ww) {
        return function(ww, dw) {
          if (ww.parentRef && ww.parentRef[Yw] === dw[Yw]) return ww._parentIndex;
          for (let xw = ww.extraParents; void 0 !== xw; xw = xw.next)
            if (xw.ref[Yw] === dw[Yw]) return xw.index
        }(this, ww)
      }
      getAllParents() {
        return function(ww) {
          const dw = [];
          ww.parentRef && dw.push({
            ref: ww.parentRef,
            index: ww._parentIndex
          });
          let xw = ww.extraParents;
          for (; xw;) dw.push({
            ref: xw.ref,
            index: xw.index
          }), xw = xw.next;
          return dw
        }(this)
      }
    }
    class Ax {
      ref;
      root = void 0;
      parentRef = void 0;
      paused = !1;
      isNew = !1;
      flags = 0;
      constructor(ww) {
        this.ref = ww
      }
      change() {}
      delete() {}
      indexedOperation() {}
      operation() {}
      setParent() {}
      addParent() {}
      setParentIndex() {}
      removeParent() {
        return !1
      }
      getChange() {
        return 0
      }
      discard() {}
      discardAll() {}
      pause() {}
      resume() {}
      untracked(ww) {
        return ww()
      }
      markDirty() {}
      forEachChild(ww) {
        const dw = this.ref;
        if (dw[tw]) {
          if ("string" !== typeof dw[tw])
            for (const [xw, sw] of dw.entries()) sw && ww(sw[Yw], dw._collectionIndexes?.[xw] ?? xw);
          return
        }
        const xw = dw.constructor,
          sw = xw?.[Symbol.metadata];
        if (!sw) return;
        const Kw = sw[pw] ?? [];
        for (let ow = 0; ow < Kw.length; ow++) {
          const xw = Kw[ow],
            vw = dw[sw[xw].name];
          vw && ww(vw[Yw], xw)
        }
      }
      forEachChildWithCtx(ww, dw) {
        this.forEachChild(((xw, sw) => dw(ww, xw, sw)))
      }
      forEachLive() {}
      forEachLiveWithCtx() {}
      forEach() {}
    }

    function jx(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ww;
      var xw;
      Object.defineProperty(ww, Yw, {
        value: (xw = dw, new Ax(xw)),
        enumerable: !1,
        writable: !0
      })
    }

    function hx(ww, dw, xw, sw, ow, vw, Ww) {
      void 0 !== Ww ? Ww(dw, sw, vw) : "string" === typeof xw ? xd[xw]?.(dw, sw, vw) : null != xw[Symbol.metadata] ? (xd.number(dw, sw[Ow], vw), (ow & Kw.ADD) === Kw.ADD && ww.tryEncodeTypeId(dw, xw, sw.constructor, vw)) : xd.number(dw, sw[Ow], vw)
    }
    const qx = function(ww, dw, xw, sw, ow, vw, Ow, Ww) {
        if (dw[vw.offset++] = 255 & (sw | ow), ow === Kw.DELETE) return;
        const Sw = xw.encDescriptor,
          Cw = xw.ref,
          Hw = Cw[Nw][sw] ?? Cw[Sw.names[sw]];
        hx(ww, dw, Sw.types[sw], Hw, ow, vw, Sw.encoders[sw])
      },
      ux = function(ww, dw, xw, sw, ow, vw) {
        if (dw[vw.offset++] = 255 & ow, xd.number(dw, sw, vw), ow === Kw.DELETE) return;
        const Ow = xw.ref;
        if ((ow & Kw.ADD) === Kw.ADD) {
          const ww = Ow.$indexes.get(sw);
          xd.string(dw, ww, vw)
        }
        hx(ww, dw, Ow[tw], Ow[bw](sw), ow, vw)
      },
      rx = function(ww, dw, xw, sw, ow, vw) {
        if (dw[vw.offset++] = 255 & ow, xd.number(dw, sw, vw), ow === Kw.DELETE) return;
        const Ow = xw.ref;
        hx(ww, dw, Ow[tw], Ow[bw](sw), ow, vw)
      },
      lx = function(ww, dw, xw, sw, ow, vw) {
        const Ow = xw.ref;
        (ow & Kw.ADD) === Kw.ADD && "function" === typeof Ow.set ? ux(ww, dw, xw, sw, ow, vw) : rx(ww, dw, xw, sw, ow, vw)
      },
      kx = function(ww, dw, xw, sw, ow, vw, Ww, Sw) {
        const Cw = xw.refTarget,
          Hw = Cw[tw],
          mw = "string" !== typeof Hw;
        let Dw;
        if (Sw && xw.isFiltered && mw) {
          const ww = Cw.tmpItems[sw];
          if (!ww) return;
          if (Dw = ww[Ow], ow === Kw.DELETE) ow = Kw.DELETE_BY_REFID;
          else if ((ow & Kw.ADD) === Kw.ADD) ow = Kw.ADD_BY_REFID;
          else if ((ow & Kw.MOVE) === Kw.MOVE) return
        } else if (ow === Kw.DELETE && mw) {
          const ww = Cw.tmpItems[sw];
          if (!ww) return;
          Dw = ww[Ow], ow = Kw.DELETE_BY_REFID
        } else Dw = sw;
        if (dw[vw.offset++] = 255 & ow, xd.number(dw, Dw, vw), ow === Kw.DELETE || ow === Kw.DELETE_BY_REFID) return;
        hx(ww, dw, Hw, Cw[bw](sw, Ww), ow, vw)
      };

    function Qx(ww, dw, xw, sw, ow, vw, Ww) {
      const Sw = ww.resyncVisited;
      let Cw = Sw.get(ww.currentRefId);
      if (void 0 === Cw && Sw.set(ww.currentRefId, Cw = new Set), Cw.add(sw), void 0 !== ow && xw === Kw.ADD && ow !== vw) {
        const xw = ow[Ow];
        void 0 !== xw && (ww.root.removeRef(xw), Ww?.push({
          ref: dw,
          refId: ww.currentRefId,
          op: Kw.DELETE,
          dynamicIndex: sw,
          value: void 0,
          previousValue: ow
        }))
      }
    }

    function Rx(ww, dw, xw, sw) {
      const Kw = dw[Ow];
      if (void 0 === Kw || xw.has(Kw)) return;
      xw.add(Kw);
      const ow = dw.constructor[Symbol.metadata],
        vw = ow?.[pw];
      if (void 0 === vw) return;
      const Ww = ow[aw];
      for (let Ow = 0; Ow < vw.length; Ow++) {
        const Kw = vw[Ow];
        if (void 0 !== Ww && Ww.includes(Kw)) continue;
        const Sw = ow[Kw],
          Cw = dw[Sw.name];
        Cw && (As.is(Sw.type) ? Rx(ww, Cw, xw, sw) : zx(ww, Cw, xw, sw))
      }
    }

    function zx(ww, dw, xw, sw) {
      const ow = dw[Mw] ?? dw,
        vw = ow[Ow];
      if (void 0 === vw || xw.has(vw)) return;
      xw.add(vw);
      const Ww = ww.resyncVisited.get(vw);
      if (void 0 === Ww) return;
      const Sw = ww.root;
      ow[Dw](Ww, ((ww, xw) => {
        sw?.push({
          ref: dw,
          refId: vw,
          op: Kw.DELETE,
          dynamicIndex: xw,
          value: void 0,
          previousValue: ww
        });
        const ow = ww?.[Ow];
        void 0 !== ow && Sw.removeRef(ow)
      }), (dw => {
        As.isSchema(dw) && Rx(ww, dw, xw, sw)
      }))
    }
    const ex = 1,
      Gx = 2,
      Fx = 3,
      Zx = 4,
      Xx = 5;

    function Bx(ww, dw, xw, sw, ow, vw, Ww, Sw, Cw) {
      const Hw = ww.root;
      let bw;
      if ((dw & Kw.DELETE) === Kw.DELETE) {
        const ww = ow?.[Ow];
        void 0 !== ww && Hw.removeRef(ww), dw !== Kw.DELETE_AND_ADD && xw[mw](sw), bw = void 0
      }
      if (dw === Kw.DELETE);
      else if ("string" === typeof vw) bw = Vd[vw](Ww, Sw);
      else if (rd(vw)) bw = function(ww, dw, xw) {
        return kd(ww, (0, Vd[ww.wire])(dw, xw))
      }(vw.quantized, Ww, Sw);
      else if (As.is(vw)) {
        const xw = Vd.number(Ww, Sw);
        if (bw = Hw.refs.get(xw), (dw & Kw.ADD) === Kw.ADD) {
          const sw = ww.getInstanceType(Ww, Sw, vw);
          bw || (bw = ww.createInstanceOfType(sw)), Hw.addRef(xw, bw, bw !== ow || dw === Kw.DELETE_AND_ADD && bw === ow)
        }
      } else {
        const xw = (Dw = Object.keys(vw)[0], Id[Dw]),
          sw = Vd.number(Ww, Sw);
        null !== ww.resyncVisited && function(ww, dw) {
          const xw = ww.resyncVisited;
          xw.has(dw) || xw.set(dw, new Set)
        }(ww, sw);
        const mw = Hw.refs.has(sw) ? ow || Hw.refs.get(sw) : xw.constructor.initializeForDecoder();
        if (bw = mw.clone(!0), bw[tw] = Object.values(vw)[0], ow) {
          let ww = ow[Ow];
          if (void 0 !== ww && sw !== ww) {
            (dw & Kw.DELETE) !== Kw.DELETE && Hw.removeRef(ww);
            const xw = ow.entries();
            let sw;
            for (;
              (sw = xw.next()) && !sw.done;) {
              const [dw, xw] = sw.value;
              "object" === typeof xw && (ww = xw[Ow]), Cw?.push({
                ref: ow,
                refId: ww,
                op: Kw.DELETE,
                field: dw,
                value: void 0,
                previousValue: xw
              })
            }
          }
        }
        Hw.addRef(sw, bw, mw !== ow || dw === Kw.DELETE_AND_ADD && mw === ow)
      }
      var Dw;
      return bw
    }
    const Lx = function(ww, dw, xw, sw, Kw) {
        const ow = dw[xw.offset++],
          vw = sw.constructor[Symbol.metadata],
          Ow = ow >> 6 << 6,
          Ww = ow % (Ow || 255),
          Sw = vw[Ww];
        if (void 0 === Sw) return console.warn("@colyseus/schema: field not defined at", {
          index: Ww,
          ref: sw.constructor.name,
          metadata: vw
        }), -1;
        const Cw = !0 === Sw.deprecated,
          Hw = Cw ? void 0 : sw[bw](Ww),
          mw = Bx(ww, Ow, sw, Ww, Hw, Sw.type, dw, xw, Kw);
        Cw || (null !== mw && void 0 !== mw && (sw[Sw.name] = mw), Hw !== mw && Kw?.push({
          ref: sw,
          refId: ww.currentRefId,
          op: Ow,
          field: Sw.name,
          value: mw,
          previousValue: Hw
        }))
      },
      gx = function(ww, dw, xw, sw, ow) {
        const vw = sw[Mw] ?? sw,
          Ow = dw[xw.offset++];
        if (Ow === Kw.CLEAR) return ww.removeChildRefs(vw, ow), void vw.clear();
        const Ww = Vd.number(dw, xw),
          Sw = vw[tw],
          Cw = vw.constructor.COLLECTION_KIND;
        let Hw;
        (Ow & Kw.ADD) === Kw.ADD ? Cw === ex ? (Hw = Vd.string(dw, xw), vw.setIndex(Ww, Hw)) : Hw = Ww : Hw = vw.getIndex(Ww);
        const mw = vw[bw](Ww),
          Dw = Bx(ww, Ow, sw, Ww, mw, Sw, dw, xw, ow);
        if (null !== ww.resyncVisited && Qx(ww, sw, Ow, Hw, mw, Dw, ow), null !== Dw && void 0 !== Dw) switch (Cw) {
          case ex:
            vw.$items.set(Hw, Dw);
            break;
          case Gx:
            vw.$setAt(Ww, Dw, null !== ww.resyncVisited && Ow === Kw.ADD ? Kw.REPLACE : Ow);
            break;
          case Fx:
          case Zx:
          case Xx:
            vw.$items.has(Ww) || (vw.$items.set(Ww, Dw), "number" === typeof vw.$refId && Ww >= vw.$refId && (vw.$refId = Ww + 1));
            break;
          default:
            console.warn(`@colyseus/schema: missing COLLECTION_KIND on ${vw.constructor?.name} \u2014 item at index ${Ww} was not stored.`)
        }
        mw !== Dw && ow?.push({
          ref: sw,
          refId: ww.currentRefId,
          op: Ow,
          dynamicIndex: Hw,
          value: Dw,
          previousValue: mw
        })
      },
      ws = function(ww, dw, xw, sw, ow) {
        const vw = sw[Mw] ?? sw;
        let Ow, Ww = dw[xw.offset++];
        if (Ww === Kw.CLEAR) return ww.removeChildRefs(vw, ow), void vw.clear();
        if (Ww === Kw.REVERSE) return void vw.items.reverse();
        if (Ww === Kw.DELETE_BY_REFID) {
          const Ww = Vd.number(dw, xw),
            Sw = ww.root.refs.get(Ww);
          if (void 0 === Sw) return;
          if (ww.root.removeRef(Ww), Ow = vw.findIndex((ww => ww === Sw)), -1 === Ow) return;
          return vw[mw](Ow), void ow?.push({
            ref: sw,
            refId: ww.currentRefId,
            op: Kw.DELETE,
            dynamicIndex: Ow,
            value: void 0,
            previousValue: Sw
          })
        }
        if (Ww === Kw.ADD_BY_REFID) {
          const sw = Vd.number(dw, xw),
            Kw = ww.root.refs.get(sw);
          Kw && (Ow = vw.findIndex((ww => ww === Kw))), -1 !== Ow && void 0 !== Ow || (Ow = vw.length)
        } else Ow = Vd.number(dw, xw);
        const Sw = vw[tw];
        let Cw = Ow;
        const Hw = vw.items[Ow],
          bw = Bx(ww, Ww, sw, Ow, Hw, Sw, dw, xw, ow);
        null !== ww.resyncVisited && Qx(ww, sw, Ww, Ow, Hw, bw, ow), null !== bw && void 0 !== bw && bw !== Hw && vw.$setAt(Ow, bw, null !== ww.resyncVisited && Ww === Kw.ADD ? Kw.REPLACE : Ww), Hw !== bw && ow?.push({
          ref: sw,
          refId: ww.currentRefId,
          op: Ww,
          dynamicIndex: Cw,
          value: bw,
          previousValue: Hw
        })
      };
    class ds extends Error {}

    function xs(ww, dw, xw, sw) {
      if (!(ww instanceof dw)) throw new ds(`a '${dw.name}' was expected, but '${ww&&ww.constructor.name}' was provided in ${xw.constructor.name}#${sw}`)
    }
    const ss = (ww, dw) => {
        const xw = ww.toString(),
          sw = dw.toString();
        return xw < sw ? -1 : xw > sw ? 1 : 0
      },
      Ks = {
        get: (ww, dw) => "symbol" === typeof dw || isNaN(dw) ? Reflect.get(ww, dw) : ww.items[dw],
        set: (ww, dw, xw) => {
          if ("symbol" !== typeof dw && !isNaN(dw)) {
            if (void 0 === xw || null === xw) ww.$deleteAt(dw);
            else {
              let sw;
              if (xw[Yw]) {
                xs(xw, ww[tw], ww, dw);
                const ow = ww.items[dw];
                ww.isMovingItems ? (sw = ww.$wireIndex(Number(dw)), void 0 !== ow ? xw[Yw].isNew ? ww[Yw].indexedOperation(sw, Kw.MOVE_AND_ADD) : (ww[Yw].getChange(sw) & Kw.DELETE) === Kw.DELETE ? ww[Yw].indexedOperation(sw, Kw.DELETE_AND_MOVE) : ww[Yw].indexedOperation(sw, Kw.MOVE) : xw[Yw].isNew && ww[Yw].indexedOperation(sw, Kw.ADD), xw[Yw].setParent(ww, ww[Yw].root, sw)) : sw = ww.$changeAt(Number(dw), xw), void 0 !== ow && ow[Yw].root?.remove(ow[Yw])
              } else sw = ww.$changeAt(Number(dw), xw);
              ww.items[dw] = xw, void 0 !== sw && (ww.tmpItems[sw] = xw)
            }
            return !0
          }
          return Reflect.set(ww, dw, xw)
        },
        deleteProperty: (ww, dw) => ("number" === typeof dw ? ww.$deleteAt(dw) : delete ww[dw], !0),
        has: (ww, dw) => "symbol" === typeof dw || isNaN(Number(dw)) ? Reflect.has(ww, dw) : Reflect.has(ww.items, dw)
      };
    class os {
      [Yw];
      [Ow];
      [Mw];
      [tw];
      items = [];
      tmpItems = [];
      deletedIndexes = [];
      isMovingItems = !1;
      _needsCompaction = !1;
      static[Sw] = kx;
      static[Cw] = ws;
      static COLLECTION_KIND = Gx;
      static[Hw](ww, dw, xw) {
        if (!xw) return !0;
        const sw = ww[Mw] ?? ww;
        return "string" === typeof sw[tw] || xw.isChangeTreeVisible(sw.tmpItems[dw]?.[Yw])
      }
      static is(ww) {
        return Array.isArray(ww) || void 0 !== ww.array
      }
      static from(ww) {
        return new os(...Array.from(ww))
      }
      constructor() {
        this[tw] = void 0, this[Mw] = this;
        const ww = new Proxy(this, Ks);
        return Object.defineProperty(this, Yw, {
          value: new ax(ww, this),
          enumerable: !1,
          writable: !0
        }), arguments.length > 0 && this.push(...arguments), ww
      }
      static initializeForDecoder() {
        const ww = Object.create(os.prototype);
        ww.items = [], ww.isMovingItems = !1, ww._needsCompaction = !1, ww[tw] = void 0, ww[Mw] = ww;
        const dw = new Proxy(ww, Ks);
        return jx(ww, dw), dw
      }
      set length(ww) {
        0 === ww ? this.clear() : ww < this.items.length ? this.splice(ww, this.length - ww) : console.warn("ArraySchema: can't set .length to a higher value than its length.")
      }
      get length() {
        return this.items.length
      }
      pauseTracking() {
        this[Yw].pause()
      }
      resumeTracking() {
        this[Yw].resume()
      }
      untracked(ww) {
        return this[Yw].untracked(ww)
      }
      get isTrackingPaused() {
        return this[Yw].paused
      }
      push() {
        const ww = this[Mw],
          dw = ww.items,
          xw = ww.tmpItems,
          sw = ww[Yw],
          ow = ww[tw];
        let vw = xw.length;
        for (let Ow = 0, Ww = arguments.length; Ow < Ww; Ow++, vw++) {
          const Ww = Ow < 0 || arguments.length <= Ow ? void 0 : arguments[Ow];
          if (void 0 === Ww || null === Ww) return;
          "object" === typeof Ww && ow && xs(Ww, ow, ww, Ow), sw.indexedOperation(vw, Kw.ADD), dw.push(Ww), xw.push(Ww), Ww[Yw]?.setParent(this, sw.root, vw)
        }
        return vw
      }
      pop() {
        const ww = this[Mw],
          dw = ww.tmpItems,
          xw = ww.deletedIndexes;
        let sw = -1;
        for (let ow = dw.length - 1; ow >= 0; ow--)
          if (!0 !== xw[ow]) {
            sw = ow;
            break
          } if (sw < 0) return;
        const Kw = ww.$isUnsentAdd(sw);
        return ww[Yw].delete(sw), Kw ? ww.$cancelAdd(sw) : xw[sw] = !0, ww.items.pop()
      }
      at(ww) {
        return ww < 0 && (ww += this.length), this.items[ww]
      }
      $wireIndex(ww) {
        const dw = this.deletedIndexes;
        if (0 === dw.length) return ww;
        const xw = this.tmpItems;
        let sw = 0;
        for (let Kw = 0; Kw < xw.length; Kw++)
          if (!0 !== dw[Kw]) {
            if (sw === ww) return Kw;
            sw++
          } return xw.length + (ww - sw)
      }
      $isUnsentAdd(ww) {
        const dw = this[Yw];
        return 0 === (576 & dw.flags) && !dw.paused && "string" !== typeof this[tw] && dw.operationAt(ww) === Kw.ADD
      }
      $cancelAdd(ww) {
        let dw = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const xw = this[Yw],
          sw = this.tmpItems[ww];
        this.tmpItems.splice(ww, 1), this.deletedIndexes.length > 0 && this.deletedIndexes.splice(ww, 1), xw.removeAt(ww, 1);
        const Kw = sw?.[Yw];
        void 0 !== Kw && void 0 === Kw.root && Kw.removeParent(this), dw && this.$reindexChildren(ww)
      }
      $reindexChildren(ww, dw) {
        if (!this[Yw].hasFilteredFields) return;
        if ("string" === typeof this[tw]) return;
        const xw = this.tmpItems,
          sw = xw.length;
        if (void 0 !== dw)
          for (; ww < sw && xw[ww] === dw[ww];) ww++;
        for (let Kw = ww; Kw < sw; Kw++) xw[Kw]?.[Yw]?.setParentIndex(this, Kw)
      }
      $changeAt(ww, dw) {
        if (void 0 === dw || null === dw) return void console.error("ArraySchema items cannot be null nor undefined; Use `splice(index, 1)` instead.");
        if (this.items[ww] === dw) return;
        const xw = void 0 !== this.items[ww] ? "object" === typeof dw ? Kw.DELETE_AND_ADD : Kw.REPLACE : Kw.ADD,
          sw = this.$wireIndex(ww),
          ow = this[Yw];
        return ow.change(sw, xw), dw[Yw]?.setParent(this, ow.root, sw), sw
      }
      $deleteAt(ww, dw) {
        this[Yw].delete(this.$wireIndex(ww), dw)
      }
      $setAt(ww, dw, xw) {
        xw === Kw.ADD && void 0 !== this.items[ww] ? this.items.splice(ww, 0, dw) : xw === Kw.DELETE_AND_MOVE ? (this.items.splice(ww, 1), this.items[ww] = dw) : (ww > this.items.length && (this._needsCompaction = !0), this.items[ww] = dw)
      }
      clear() {
        const ww = this[Mw];
        if (0 === ww.items.length) return;
        const dw = ww[Yw];
        dw.forEachChild(((ww, xw) => {
          dw.root?.remove(ww)
        })), dw.discard(), dw.operation(Kw.CLEAR), ww.items.length = 0, ww.tmpItems.length = 0
      } [Vw]() {
        const ww = this[Mw] ?? this,
          dw = ww[Yw];
        if (dw.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed ArraySchema (pooling not supported).");
        const xw = ww.items;
        for (let sw = 0; sw < xw.length; sw++) xw[sw]?.[Vw]?.();
        ww.items.length = 0, ww.tmpItems.length = 0, ww.deletedIndexes.length = 0, dw.recycle(), ww[Ow] = void 0
      }
      concat() {
        return new os(...this.items.concat(...arguments))
      }
      join(ww) {
        return this.items.join(ww)
      }
      reverse() {
        const ww = this[Mw],
          dw = ww[Yw];
        if (dw.has() || ww.deletedIndexes.length > 0) {
          const dw = ww.items.slice().reverse();
          return this.clear(), this.push(...dw), this
        }
        return dw.operation(Kw.REVERSE), ww.items.reverse(), ww.tmpItems.reverse(), ww.$reindexChildren(0), this
      }
      shift() {
        const ww = this[Mw],
          dw = ww.items;
        if (0 === dw.length) return;
        const xw = ww[Yw],
          sw = ww.deletedIndexes;
        let ow = 0;
        for (; !0 === sw[ow];) ow++;
        const vw = ww.$isUnsentAdd(ow);
        return xw.delete(ow, Kw.DELETE), vw ? ww.$cancelAdd(ow) : sw[ow] = !0, dw.shift()
      }
      slice(ww, dw) {
        const xw = new os;
        return xw.push(...this.items.slice(ww, dw)), xw
      }
      sort() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ss;
        const dw = this[Mw];
        dw.isMovingItems = !0;
        const xw = dw[Yw];
        return dw.items.sort(ww).forEach(((ww, dw) => xw.change(dw, Kw.REPLACE))), dw.tmpItems.sort(ww), dw.$reindexChildren(0), dw.isMovingItems = !1, this
      }
      splice(ww, dw) {
        const xw = this[Mw],
          sw = xw[Yw],
          ow = xw.items,
          vw = xw.tmpItems,
          Ow = xw.deletedIndexes,
          Ww = ow.length,
          Sw = vw.length;
        for (var Cw = arguments.length, Hw = new Array(Cw > 2 ? Cw - 2 : 0), bw = 2; bw < Cw; bw++) Hw[bw - 2] = arguments[bw];
        const mw = Hw.length,
          Dw = [];
        for (let Kw = 0; Kw < Sw; Kw++) !0 !== Ow[Kw] && Dw.push(Kw);
        let tw;
        if (Ww > ww) {
          void 0 === dw && (dw = Ww - ww);
          for (let ow = ww; ow < ww + dw; ow++) {
            const ww = Dw[ow],
              dw = xw.$isUnsentAdd(ww);
            sw.delete(ww, Kw.DELETE), dw ? (tw ??= []).push(ww) : Ow[ww] = !0
          }
        } else dw = 0;
        if (mw > 0) {
          const ow = Dw[ww] ?? Ww,
            Sw = Math.min(mw, dw);
          for (let ww = 0; ww < Sw; ww++) {
            const dw = ow + ww;
            let xw;
            const Ww = void 0 !== tw ? tw.indexOf(dw) : -1; - 1 !== Ww ? (tw.splice(Ww, 1), xw = Kw.ADD) : xw = Ow[dw] ? Kw.DELETE_AND_ADD : Kw.ADD, sw.indexedOperation(dw, xw), vw[dw] = Hw[ww], Ow[dw] = !1, Hw[ww][Yw]?.setParent(this, sw.root, dw)
          }
          const Cw = mw - Sw;
          if (Cw > 0) {
            const ww = ow + Sw;
            sw.insertAt(ww, Cw);
            for (let dw = 0; dw < Cw; dw++) Hw[Sw + dw][Yw]?.setParent(this, sw.root, ww + dw);
            Ow.length > 0 && Ow.splice(ww, 0, ...new Array(Cw).fill(!1)), vw.splice(ww, 0, ...Hw.slice(Sw)), xw.$reindexChildren(ww + Cw)
          }
        }
        if (void 0 !== tw && tw.length > 0) {
          for (let ww = tw.length - 1; ww >= 0; ww--) xw.$cancelAdd(tw[ww], !1);
          xw.$reindexChildren(tw[0])
        }
        return sw.root?.enqueueChangeTree(sw), ow.splice(ww, dw, ...Hw)
      }
      unshift() {
        const ww = this[Mw],
          dw = ww[Yw];
        dw.unshift(arguments.length);
        for (let sw = 0; sw < arguments.length; sw++)(sw < 0 || arguments.length <= sw ? void 0 : arguments[sw])?.[Yw]?.setParent(this, dw.root, sw);
        const xw = ww.deletedIndexes;
        return xw.length > 0 && xw.unshift(...new Array(arguments.length).fill(!1)), ww.tmpItems.unshift(...arguments), ww.$reindexChildren(arguments.length), ww.items.unshift(...arguments)
      }
      indexOf(ww, dw) {
        return this.items.indexOf(ww, dw)
      }
      lastIndexOf(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length - 1;
        return this.items.lastIndexOf(ww, dw)
      }
      every(ww, dw) {
        return this.items.every(ww, dw)
      }
      some(ww, dw) {
        return this.items.some(ww, dw)
      }
      forEach(ww, dw) {
        return this.items.forEach(ww, dw)
      }
      map(ww, dw) {
        return this.items.map(ww, dw)
      }
      filter(ww, dw) {
        return this.items.filter(ww, dw)
      }
      reduce(ww, dw) {
        return this.items.reduce.apply(this.items, arguments)
      }
      reduceRight(ww, dw) {
        return this.items.reduceRight.apply(this.items, arguments)
      }
      find(ww, dw) {
        return this.items.find(ww, dw)
      }
      findIndex(ww, dw) {
        return this.items.findIndex(ww, dw)
      }
      fill(ww, dw, xw) {
        throw new Error("ArraySchema#fill() not implemented")
      }
      copyWithin(ww, dw, xw) {
        throw new Error("ArraySchema#copyWithin() not implemented")
      }
      toString() {
        return this.items.toString()
      }
      toLocaleString() {
        return this.items.toLocaleString()
      } [Symbol.iterator]() {
        return this.items[Symbol.iterator]()
      }
      static get[Symbol.species]() {
        return os
      } [Symbol.unscopables];
      entries() {
        return this.items.entries()
      }
      keys() {
        return this.items.keys()
      }
      values() {
        return this.items.values()
      }
      includes(ww, dw) {
        return this.items.includes(ww, dw)
      }
      flatMap(ww, dw) {
        throw new Error("ArraySchema#flatMap() is not supported.")
      }
      flat(ww) {
        throw new Error("ArraySchema#flat() is not supported.")
      }
      findLast() {
        return this.items.findLast.apply(this.items, arguments)
      }
      findLastIndex() {
        for (var ww = arguments.length, dw = new Array(ww), xw = 0; xw < ww; xw++) dw[xw] = arguments[xw];
        return this.items.findLastIndex.apply(this.items, arguments)
      }
      with(ww, dw) {
        const xw = this.items.slice();
        return ww < 0 && (ww += this.length), xw[ww] = dw, new os(...xw)
      }
      toReversed() {
        return this.items.slice().reverse()
      }
      toSorted(ww) {
        return this.items.slice().sort(ww)
      }
      toSpliced(ww, dw) {
        for (var xw = arguments.length, sw = new Array(xw > 2 ? xw - 2 : 0), Kw = 2; Kw < xw; Kw++) sw[Kw - 2] = arguments[Kw];
        const ow = this.items.slice();
        return ow.splice.apply(ow, arguments), ow
      }
      shuffle() {
        return this.move((ww => {
          let dw = this.items.length;
          for (; 0 != dw;) {
            let ww = Math.floor(Math.random() * dw);
            dw--, [this[dw], this[ww]] = [this[ww], this[dw]]
          }
        }))
      }
      move(ww) {
        return this.isMovingItems = !0, ww(this), this.isMovingItems = !1, this
      } [bw](ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const xw = this[Mw] ?? this;
        return dw || xw.deletedIndexes[ww] ? xw.items[ww] : xw.tmpItems[ww] || xw.items[ww]
      } [mw](ww) {
        const dw = this[Mw] ?? this;
        dw.items[ww] = void 0, dw._needsCompaction = !0
      } [nw]() {
        const ww = this.tmpItems;
        this.tmpItems = this.items.slice(), this.deletedIndexes.length > 0 && (this.$reindexChildren(0, ww), this.deletedIndexes.length = 0)
      } [Iw]() {
        const ww = this[Mw] ?? this;
        ww._needsCompaction && (ww._needsCompaction = !1, ww.items = ww.items.filter((ww => void 0 !== ww)))
      } [Dw](ww, dw, xw) {
        const sw = this[Mw] ?? this,
          Kw = sw.items;
        let ow = !1;
        for (let vw = 0; vw < Kw.length; vw++) {
          const Ow = Kw[vw];
          ww.has(vw) ? xw(Ow) : (ow = !0, dw(Ow, vw), sw[mw](vw))
        }
        ow && sw[Iw]()
      }
      toArray() {
        return this.items.slice(0)
      }
      toJSON() {
        return this.toArray().map((ww => "function" === typeof ww.toJSON ? ww.toJSON() : ww))
      }
      clone(ww) {
        let dw;
        return ww ? (dw = new os, dw.push(...this.items)) : dw = new os(...this.map((ww => ww[Yw] ? ww.clone() : ww))), dw
      }
    }
    Pd("array", {
      constructor: os
    });
    class vs {
      keyByIndex = new Map;
      indexByKey = Object.create(null);
      nextIndex = 0;
      snapshots;
      indexOf(ww) {
        const dw = this.indexByKey[ww];
        return void 0 === dw ? void 0 : dw
      }
      assign(ww) {
        const dw = this.nextIndex++;
        return this.indexByKey[ww] = dw, this.keyByIndex.set(dw, ww), dw
      }
      snapshot(ww, dw) {
        (this.snapshots ??= new Map).set(ww, dw)
      }
      forgetSnapshot(ww) {
        this.snapshots?.delete(ww)
      }
      snapshotAt(ww) {
        return this.snapshots?.get(ww)
      }
      setIndex(ww, dw) {
        this.keyByIndex.set(ww, dw), this.indexByKey[dw] = ww
      }
      keyOf(ww) {
        return this.keyByIndex.get(ww)
      }
      cleanupAfterEncode() {
        if (void 0 !== this.snapshots) {
          for (const [ww] of this.snapshots) {
            const dw = this.keyByIndex.get(ww);
            void 0 !== dw && (delete this.indexByKey[dw], this.keyByIndex.delete(ww))
          }
          this.snapshots.clear()
        }
      }
      reset() {
        this.indexByKey = Object.create(null), this.keyByIndex.clear(), this.snapshots?.clear(), this.nextIndex = 0
      }
    }
    class Os {
      [Yw];
      [Ow];
      childType;
      [tw];
      $items = new Map;
      journal = new vs;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(ww) {
        (this._stream ??= fd()).maxPerTick = ww
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(ww) {
        (this._stream ??= fd()).priority = ww
      }
      get $indexes() {
        return this.journal.keyByIndex
      }
      get _collectionIndexes() {
        return this.journal.indexByKey
      }
      static[Sw] = ux;
      static[Cw] = gx;
      static COLLECTION_KIND = ex;
      static[Hw](ww, dw, xw) {
        if (!xw || "string" === typeof ww[tw]) return !0;
        const sw = ww[bw](dw) ?? ww.journal.snapshotAt(dw);
        return xw.isChangeTreeVisible(sw[Yw])
      }
      static is(ww) {
        return void 0 !== ww.map
      }
      constructor(ww) {
        if (Object.defineProperty(this, Yw, {
            value: new ax(this),
            enumerable: !1,
            writable: !0
          }), this[tw] = void 0, ww)
          if (ww instanceof Map || ww instanceof Os) ww.forEach(((ww, dw) => this.set(dw, ww)));
          else
            for (const dw in ww) this.set(dw, ww[dw])
      }
      static initializeForDecoder() {
        const ww = Object.create(Os.prototype);
        return ww.$items = new Map, ww.journal = new vs, ww[tw] = void 0, jx(ww), ww
      } [Symbol.iterator]() {
        return this.$items[Symbol.iterator]()
      }
      get[Symbol.toStringTag]() {
        return this.$items[Symbol.toStringTag]
      }
      static get[Symbol.species]() {
        return Os
      }
      set(ww, dw) {
        if (void 0 === dw || null === dw) throw new Error(`MapSchema#set('${ww}', ${dw}): trying to set ${dw} value on '${ww}'.`);
        "object" === typeof dw && this[tw] && xs(dw, this[tw], this, ww), ww = ww.toString();
        const xw = this[Yw],
          sw = void 0 !== dw[Yw],
          ow = this.journal;
        let vw, Ow = ow.indexOf(ww);
        if (void 0 !== Ow) {
          vw = Kw.REPLACE;
          const xw = this.$items.get(ww);
          if (xw === dw) return;
          sw && (vw = Kw.DELETE_AND_ADD, void 0 !== xw && xw[Yw].root?.remove(xw[Yw])), void 0 !== ow.snapshotAt(Ow) && ow.forgetSnapshot(Ow)
        } else Ow = ow.assign(ww), vw = Kw.ADD;
        return this.$items.set(ww, dw), vw === Kw.ADD && xw.isStreamCollection ? void 0 !== xw.root && pd(this, xw.root, Ow) : xw.change(Ow, vw), sw && dw[Yw].setParent(this, xw.root, Ow), this
      }
      get(ww) {
        return this.$items.get(ww)
      }
      getOrInsert(ww, dw) {
        return this.$items.has(ww) ? this.$items.get(ww) : (this.set(ww, dw), dw)
      }
      getOrInsertComputed(ww, dw) {
        if (this.$items.has(ww)) return this.$items.get(ww);
        const xw = dw(ww);
        return this.set(ww, xw), xw
      }
      delete(ww) {
        if (!this.$items.has(ww)) return !1;
        const dw = this.journal.indexOf(ww),
          xw = this.$items.get(ww),
          sw = this[Yw];
        if (sw.isStreamCollection) {
          const Kw = sw.root;
          let ow = !1;
          return void 0 !== Kw && (ow = Td(this, Kw, this[Ow], dw)), void 0 !== xw?.[Yw] && Kw?.remove(xw[Yw]), this.$items.delete(ww), ow || this.journal.snapshot(dw, xw), !0
        }
        return this.journal.snapshot(dw, xw), sw.delete(dw), this.$items.delete(ww)
      }
      clear() {
        const ww = this[Yw];
        ww.discard(), ww.forEachChild(((dw, xw) => {
          ww.root?.remove(dw)
        })), this.journal.reset(), this.$items.clear(), ww.operation(Kw.CLEAR)
      } [Vw]() {
        const ww = this[Yw];
        if (ww.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed MapSchema (pooling not supported).");
        this.$items.forEach((ww => ww?.[Vw]?.())), this.$items.clear(), this.journal.reset(), ww.recycle(), this[Ow] = void 0
      }
      has(ww) {
        return this.$items.has(ww)
      }
      forEach(ww) {
        this.$items.forEach(ww)
      }
      entries() {
        return this.$items.entries()
      }
      keys() {
        return this.$items.keys()
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[Yw].pause()
      }
      resumeTracking() {
        this[Yw].resume()
      }
      untracked(ww) {
        return this[Yw].untracked(ww)
      }
      get isTrackingPaused() {
        return this[Yw].paused
      }
      setIndex(ww, dw) {
        this.journal.setIndex(ww, dw)
      }
      getIndex(ww) {
        return this.journal.keyOf(ww)
      } [bw](ww) {
        const dw = this.journal.keyOf(ww);
        return void 0 !== dw ? this.$items.get(dw) : void 0
      } [mw](ww) {
        const dw = this.journal.keyOf(ww);
        void 0 !== dw && (this.$items.delete(dw), this.journal.keyByIndex.delete(ww))
      } [Dw](ww, dw, xw) {
        let sw = null;
        if (this.$items.forEach(((Kw, ow) => {
            ww.has(ow) ? xw(Kw) : ((sw ??= new Set).add(ow), dw(Kw, ow))
          })), null !== sw) {
          sw.forEach((ww => {
            this.$items.delete(ww), delete this.journal.indexByKey[ww]
          }));
          const ww = [];
          this.journal.keyByIndex.forEach(((dw, xw) => {
            sw.has(dw) && ww.push(xw)
          }));
          for (let dw = 0; dw < ww.length; dw++) this.journal.keyByIndex.delete(ww[dw])
        }
      } [nw]() {
        this.journal.cleanupAfterEncode()
      }
      _dropView(ww) {
        hd(this, ww)
      }
      _unregister() {}
      toJSON() {
        return Object.fromEntries(Array.from(this, (ww => {
          let [dw, xw] = ww;
          return [dw, "function" === typeof xw.toJSON ? xw.toJSON() : xw]
        })))
      }
      clone(ww) {
        let dw;
        return ww ? dw = Object.assign(new Os, this) : (dw = new Os, this.forEach(((ww, xw) => {
          ww[Yw] ? dw.set(xw, ww.clone()) : dw.set(xw, ww)
        }))), dw
      }
    }
    Pd("map", {
      constructor: Os
    });
    class Ws {
      [Yw];
      [Ow];
      [tw];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(ww) {
        (this._stream ??= fd()).maxPerTick = ww
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(ww) {
        (this._stream ??= fd()).priority = ww
      }
      static[Sw] = rx;
      static[Cw] = gx;
      static COLLECTION_KIND = Zx;
      static[Hw](ww, dw, xw) {
        return !xw || "string" === typeof ww[tw] || xw.isChangeTreeVisible((ww[bw](dw) ?? ww.deletedItems[dw])[Yw])
      }
      static is(ww) {
        return void 0 !== ww.collection
      }
      constructor(ww) {
        Object.defineProperty(this, Yw, {
          value: new ax(this),
          enumerable: !1,
          writable: !0
        }), this[tw] = void 0, ww && ww.forEach((ww => this.add(ww)))
      }
      static initializeForDecoder() {
        const ww = Object.create(Ws.prototype);
        return ww.$items = new Map, ww.deletedItems = {}, ww.$refId = 0, ww[tw] = void 0, jx(ww), ww
      }
      add(ww) {
        const dw = this.$refId++,
          xw = this[Yw];
        return this.$items.set(dw, ww), xw.isStreamCollection ? void 0 !== xw.root && pd(this, xw.root, dw) : xw.change(dw), void 0 !== ww[Yw] && ww[Yw].setParent(this, xw.root, dw), dw
      }
      at(ww) {
        const dw = Array.from(this.$items.keys())[ww];
        return this.$items.get(dw)
      }
      entries() {
        return this.$items.entries()
      }
      delete(ww) {
        const dw = this.$items.entries();
        let xw, sw;
        for (;
          (sw = dw.next()) && !sw.done;)
          if (ww === sw.value[1]) {
            xw = sw.value[0];
            break
          } if (void 0 === xw) return !1;
        const Kw = this[Yw];
        if (Kw.isStreamCollection) {
          const ww = Kw.root,
            dw = this.$items.get(xw);
          return void 0 !== ww && Td(this, ww, this[Ow], xw), void 0 !== dw?.[Yw] && ww?.remove(dw[Yw]), this.deletedItems[xw] = dw, this.$items.delete(xw)
        }
        return this.deletedItems[xw] = Kw.delete(xw), this.$items.delete(xw)
      }
      clear() {
        const ww = this[Yw];
        ww.discard(), ww.forEachChild(((dw, xw) => {
          ww.root?.remove(dw)
        })), this.$items.clear(), ww.operation(Kw.CLEAR)
      } [Vw]() {
        const ww = this[Yw];
        if (ww.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed CollectionSchema (pooling not supported).");
        this.$items.forEach((ww => ww?.[Vw]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, ww.recycle(), this[Ow] = void 0
      }
      has(ww) {
        return Array.from(this.$items.values()).some((dw => dw === ww))
      }
      forEach(ww) {
        this.$items.forEach(((dw, xw, sw) => ww(dw, xw, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[Yw].pause()
      }
      resumeTracking() {
        this[Yw].resume()
      }
      untracked(ww) {
        return this[Yw].untracked(ww)
      }
      get isTrackingPaused() {
        return this[Yw].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(ww, dw) {}
      getIndex(ww) {
        return ww
      } [bw](ww) {
        return this.$items.get(ww)
      } [mw](ww) {
        this.$items.delete(ww)
      } [Dw](ww, dw, xw) {
        let sw = null;
        if (this.$items.forEach(((Kw, ow) => {
            ww.has(ow) ? xw(Kw) : ((sw ??= []).push(ow), dw(Kw, ow))
          })), null !== sw)
          for (let Kw = 0; Kw < sw.length; Kw++) this[mw](sw[Kw])
      } [nw]() {
        for (const ww in this.deletedItems) delete this.deletedItems[ww]
      }
      _dropView(ww) {
        hd(this, ww)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const ww = [];
        return this.forEach(((dw, xw) => {
          ww.push("function" === typeof dw.toJSON ? dw.toJSON() : dw)
        })), ww
      }
      clone(ww) {
        let dw;
        return ww ? dw = Object.assign(new Ws, this) : (dw = new Ws, this.forEach((ww => {
          ww[Yw] ? dw.add(ww.clone()) : dw.add(ww)
        }))), dw
      }
    }
    Pd("collection", {
      constructor: Ws
    });
    class Ss {
      [Yw];
      [Ow];
      [tw];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(ww) {
        (this._stream ??= fd()).maxPerTick = ww
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(ww) {
        (this._stream ??= fd()).priority = ww
      }
      static[Sw] = rx;
      static[Cw] = gx;
      static COLLECTION_KIND = Fx;
      static[Hw](ww, dw, xw) {
        return !xw || "string" === typeof ww[tw] || xw.isVisible((ww[bw](dw) ?? ww.deletedItems[dw])[Yw])
      }
      static is(ww) {
        return void 0 !== ww.set
      }
      constructor(ww) {
        Object.defineProperty(this, Yw, {
          value: new ax(this),
          enumerable: !1,
          writable: !0
        }), this[tw] = void 0, ww && ww.forEach((ww => this.add(ww)))
      }
      static initializeForDecoder() {
        const ww = Object.create(Ss.prototype);
        return ww.$items = new Map, ww.deletedItems = {}, ww.$refId = 0, ww[tw] = void 0, jx(ww), ww
      }
      add(ww) {
        if (this.has(ww)) return !1;
        const dw = this.$refId++,
          xw = this[Yw];
        return this.$items.set(dw, ww), xw.isStreamCollection ? void 0 !== xw.root && pd(this, xw.root, dw) : xw.change(dw, Kw.ADD), void 0 !== ww[Yw] && ww[Yw].setParent(this, xw.root, dw), dw
      }
      entries() {
        return this.$items.entries()
      }
      delete(ww) {
        const dw = this.$items.entries();
        let xw, sw;
        for (;
          (sw = dw.next()) && !sw.done;)
          if (ww === sw.value[1]) {
            xw = sw.value[0];
            break
          } if (void 0 === xw) return !1;
        const Kw = this[Yw];
        if (Kw.isStreamCollection) {
          const ww = Kw.root,
            dw = this.$items.get(xw);
          return void 0 !== ww && Td(this, ww, this[Ow], xw), void 0 !== dw?.[Yw] && ww?.remove(dw[Yw]), this.deletedItems[xw] = dw, this.$items.delete(xw)
        }
        return this.deletedItems[xw] = Kw.delete(xw), this.$items.delete(xw)
      }
      clear() {
        const ww = this[Yw];
        ww.discard(), this.$items.clear(), ww.operation(Kw.CLEAR)
      } [Vw]() {
        const ww = this[Yw];
        if (ww.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed SetSchema (pooling not supported).");
        this.$items.forEach((ww => ww?.[Vw]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, ww.recycle(), this[Ow] = void 0
      }
      has(ww) {
        const dw = this.$items.values();
        let xw, sw = !1;
        for (;
          (xw = dw.next()) && !xw.done;)
          if (ww === xw.value) {
            sw = !0;
            break
          } return sw
      }
      forEach(ww) {
        this.$items.forEach(((dw, xw, sw) => ww(dw, xw, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[Yw].pause()
      }
      resumeTracking() {
        this[Yw].resume()
      }
      untracked(ww) {
        return this[Yw].untracked(ww)
      }
      get isTrackingPaused() {
        return this[Yw].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(ww, dw) {}
      getIndex(ww) {
        return ww
      } [bw](ww) {
        return this.$items.get(ww)
      } [mw](ww) {
        this.$items.delete(ww)
      } [Dw](ww, dw, xw) {
        let sw = null;
        if (this.$items.forEach(((Kw, ow) => {
            ww.has(ow) ? xw(Kw) : ((sw ??= []).push(ow), dw(Kw, ow))
          })), null !== sw)
          for (let Kw = 0; Kw < sw.length; Kw++) this[mw](sw[Kw])
      } [nw]() {
        for (const ww in this.deletedItems) delete this.deletedItems[ww]
      }
      _dropView(ww) {
        hd(this, ww)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const ww = [];
        return this.forEach(((dw, xw) => {
          ww.push("function" === typeof dw.toJSON ? dw.toJSON() : dw)
        })), ww
      }
      clone(ww) {
        let dw;
        return ww ? dw = Object.assign(new Ss, this) : (dw = new Ss, this.forEach((ww => {
          ww[Yw] ? dw.add(ww.clone()) : dw.add(ww)
        }))), dw
      }
    }
    Pd("set", {
      constructor: Ss
    });
    class Cs {
      [Yw];
      [Ow];
      [tw];
      $items = new Map;
      $nextPosition = 0;
      _itemIndex = new Map;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(ww) {
        (this._stream ??= fd()).maxPerTick = ww
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(ww) {
        (this._stream ??= fd()).priority = ww
      }
      static $isStream = !0;
      static[Sw] = rx;
      static[Cw] = gx;
      static COLLECTION_KIND = Xx;
      static[Hw](ww, dw, xw) {
        if (!xw) return !0;
        const sw = ww[bw](dw);
        return void 0 !== sw && xw.isVisible(sw[Yw])
      }
      static is(ww) {
        return ww && void 0 !== ww.stream
      }
      constructor() {
        Object.defineProperty(this, Yw, {
          value: new ax(this),
          enumerable: !1,
          writable: !0
        }), this[tw] = void 0
      }
      static initializeForDecoder() {
        const ww = Object.create(Cs.prototype);
        return ww.$items = new Map, ww.$nextPosition = 0, ww._itemIndex = new Map, ww[tw] = void 0, jx(ww), ww
      }
      add(ww) {
        if (this._itemIndex.has(ww)) return -1;
        const dw = this.$nextPosition++;
        this.$items.set(dw, ww), this._itemIndex.set(ww, dw);
        const xw = this[Yw].root;
        return void 0 !== ww[Yw] && ww[Yw].setParent(this, xw, dw), void 0 !== xw && pd(this, xw, dw), dw
      }
      remove(ww) {
        const dw = this._itemIndex.get(ww);
        if (void 0 === dw) return !1;
        this._itemIndex.delete(ww), this.$items.delete(dw);
        const xw = this[Yw].root;
        return void 0 !== xw && (Td(this, xw, this[Ow], dw), void 0 !== ww[Yw] && xw.remove(ww[Yw])), !0
      }
      has(ww) {
        return this._itemIndex.has(ww)
      }
      clear() {
        const ww = this[Yw].root;
        if (void 0 !== ww) {
          ! function(ww, dw, xw) {
            const sw = ww._stream;
            if (void 0 !== sw) {
              sw.broadcastPending.clear();
              for (const ww of sw.sentBroadcast) sw.broadcastDeletes.add(ww);
              sw.sentBroadcast.clear(), dw.forEachActiveView((ww => {
                sw.pendingByView.get(ww.id)?.clear();
                const dw = sw.sentByView.get(ww.id);
                if (void 0 !== dw && dw.size > 0) {
                  let sw = ww.changes.get(xw);
                  void 0 === sw && (sw = new Map, ww.changes.set(xw, sw));
                  for (const ww of dw) sw.set(ww, Kw.DELETE);
                  dw.clear()
                }
              }))
            }
          }(this, ww, this[Ow]);
          for (const dw of this.$items.values()) void 0 !== dw[Yw] && ww.remove(dw[Yw])
        }
        this.$items.clear(), this._itemIndex.clear()
      }
      forEach(ww) {
        for (const [dw, xw] of this.$items) ww(xw, dw, this)
      }
      values() {
        return this.$items.values()
      }
      entries() {
        return this.$items.entries()
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      get length() {
        return this.$items.size
      }
      setIndex(ww, dw) {}
      getIndex(ww) {
        return ww
      } [bw](ww) {
        return this.$items.get(ww)
      } [mw](ww) {
        const dw = this.$items.get(ww);
        void 0 !== dw && (this._itemIndex.delete(dw), this.$items.delete(ww))
      } [Dw]() {} [nw]() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const ww = [];
        return this.forEach((dw => {
          ww.push("function" === typeof dw?.toJSON ? dw.toJSON() : dw)
        })), ww
      }
      clone(ww) {
        if (ww) {
          return Object.assign(new Cs, this)
        }
        const dw = new Cs;
        return dw.maxPerTick = this.maxPerTick, this.forEach((ww => {
          dw.add("function" === typeof ww?.clone ? ww.clone() : ww)
        })), dw
      }
      _dropView(ww) {
        hd(this, ww)
      }
      _unregister() {}
    }
    Pd("stream", {
      constructor: Cs
    });
    class Hs {
      [Pw] = !0;
      _type;
      _default = void 0;
      _hasDefault = !1;
      _view = void 0;
      _unreliable = !1;
      _patchOnly = !1;
      _deprecated = !1;
      _deprecatedThrows = !0;
      _fullStateOnly = !1;
      _stream = !1;
      _optional = !1;
      _noSync = !1;
      _streamPriority = void 0;
      constructor(ww) {
        this._type = ww
      }
      default (ww) {
        return this._default = ww, this._hasDefault = !0, this
      }
      view(ww) {
        return this._view = ww ?? -1, this
      }
      unreliable() {
        return this._unreliable = !0, this
      }
      patchOnly() {
        return this._patchOnly = !0, this
      }
      fullStateOnly() {
        return this._fullStateOnly = !0, this
      }
      noSync() {
        return this._noSync = !0, this
      }
      stream() {
        const ww = this._type;
        if (ww && "object" === typeof ww && void 0 !== ww.array) throw new Error(Ed);
        return this._stream = !0, this
      }
      priority(ww) {
        return this._streamPriority = ww, this
      }
      deprecated() {
        let ww = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._deprecated = !0, this._deprecatedThrows = ww, this
      }
      optional() {
        return this._optional = !0, this
      }
      toDefinition() {
        return {
          type: this._type,
          default: this._default,
          hasDefault: this._hasDefault,
          view: this._view,
          unreliable: this._unreliable,
          patchOnly: this._patchOnly,
          deprecated: this._deprecated,
          deprecatedThrows: this._deprecatedThrows,
          fullStateOnly: this._fullStateOnly,
          stream: this._stream,
          optional: this._optional,
          noSync: this._noSync,
          streamPriority: this._streamPriority
        }
      }
    }

    function bs(ww) {
      return null != ww && !0 === ww[Pw]
    }

    function ms(ww) {
      return () => new Hs(ww)
    }

    function Ds(ww) {
      if (bs(ww)) {
        const dw = ww._type;
        throw new Error(`t.array/map/set/collection(): a t.* builder is not a valid element type \u2014 ${"string"===typeof dw?`use the type name instead: t.array("${dw}")`:'collections accept a Schema class or a primitive type name ("string", "number", \u2026)'}.`)
      }
      return ww
    }

    function Ys(ww) {
      return new Hs({
        quantized: ud(ww)
      })
    }
    const ts = Object.freeze({
        string: ms("string"),
        number: ms("number"),
        boolean: ms("boolean"),
        int8: ms("int8"),
        uint8: ms("uint8"),
        int16: ms("int16"),
        uint16: ms("uint16"),
        int32: ms("int32"),
        uint32: ms("uint32"),
        int64: ms("int64"),
        uint64: ms("uint64"),
        float32: ms("float32"),
        float64: ms("float64"),
        bigint64: ms("bigint64"),
        biguint64: ms("biguint64"),
        ref: ww => new Hs(ww),
        array: ww => new Hs({
          array: Ds(ww)
        }),
        map: ww => new Hs({
          map: Ds(ww)
        }),
        set: ww => new Hs({
          set: Ds(ww)
        }),
        collection: ww => new Hs({
          collection: Ds(ww)
        }),
        stream: ww => {
          const dw = new Hs({
            stream: Ds(ww)
          });
          return dw._stream = !0, dw
        },
        quantized: Ys,
        angle: ww => Ys({
          min: 0,
          max: 2 * Math.PI,
          mode: "wrap",
          bits: ww?.bits ?? 16
        })
      }),
      cs = -1;

    function Ms(ww) {
      return Rd.register(ww), ww
    }

    function ns() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cs;
      return function(dw, xw) {
        const sw = Bd.initialize(dw.constructor);
        Bd.setTag(sw, xw, ww)
      }
    }

    function Vs(ww, dw) {
      const xw = Bd.initialize(ww.constructor);
      Bd.setUnreliable(xw, dw)
    }

    function Is(ww, dw) {
      const xw = Bd.initialize(ww.constructor);
      Bd.setPatchOnly(xw, dw)
    }

    function Ns(ww, dw) {
      const xw = Bd.initialize(ww.constructor);
      Bd.setFullStateOnly(xw, dw)
    }

    function Ps(ww, dw) {
      return function(xw, sw) {
        const Kw = xw.constructor;
        if (!ww) throw new Error(`${Kw.name}: @type() reference provided for "${sw}" is undefined. Make sure you don't have any circular dependencies.`);
        ww = ed(ww, `${Kw.name}.${sw}`), Rd.register(Kw);
        const ow = Object.getPrototypeOf(Kw)[Symbol.metadata],
          vw = Bd.initialize(Kw);
        let Ow = vw[sw];
        if (void 0 !== vw[Ow]) {
          if (vw[Ow].deprecated) return;
          if (void 0 !== vw[Ow].type) {
            const ww = new Error(`@colyseus/schema: Duplicate '${sw}' definition on '${Kw.name}'.\nCheck @type() annotation`);
            throw new Error(`${ww.message} ${ww.stack.split("\n")[4].trim()}`)
          }
        } else Ow = vw[Jw] ?? (ow && ow[Jw]) ?? -1, Ow++;
        if (dw && dw.manual) Bd.addField(vw, Ow, sw, ww, {
          enumerable: !0,
          configurable: !0,
          writable: !0
        });
        else {
          const {
            complexTypeKlass: dw,
            childType: xw
          } = zd(ww);
          Bd.addField(vw, Ow, sw, ww, Es(sw, Ow, xw, dw))
        }
        vw[yw][sw] && Object.defineProperty(xw, sw, vw[yw][sw]), ("string" === typeof ww || rd(ww)) && (vw[fw] || Object.defineProperty(vw, fw, {
          value: [],
          enumerable: !1,
          configurable: !0,
          writable: !0
        }), vw[fw][Ow] = "string" === typeof ww ? xd[ww] : Qd(ww.quantized))
      }
    }
    const ys = {
      number: "number",
      int8: "number",
      uint8: "number",
      int16: "number",
      uint16: "number",
      int32: "number",
      uint32: "number",
      int64: "number",
      uint64: "number",
      float32: "number",
      float64: "number",
      bigint64: "bigint",
      biguint64: "bigint",
      string: "string",
      boolean: "boolean"
    };

    function Es(ww, dw, xw, sw) {
      let ow;
      return ow = sw ? function(ww, dw, xw, sw) {
        const ow = sw.constructor === os,
          vw = sw.constructor === Os;
        return function(ww) {
          const sw = this[Nw],
            Ow = sw[dw];
          if (ww !== Ow) {
            if (void 0 !== ww && null !== ww) {
              if (!ow || ww instanceof os)
                if (!vw || ww instanceof Os) ww[tw] = xw;
                else {
                  const dw = new Os;
                  if (dw[tw] = xw, ww instanceof Map) ww.forEach(((ww, xw) => dw.set(xw, ww)));
                  else
                    for (const xw in ww) dw.set(xw, ww[xw]);
                  ww = dw
                }
              else {
                const dw = new os;
                dw[tw] = xw, dw.push(...ww), ww = dw
              }
              const sw = this[Yw],
                Sw = this.constructor;
              void 0 !== Ow && null !== Ow && Ow[Yw] ? (sw.root?.remove(Ow[Yw]), Sw[Ww](sw, dw, Kw.DELETE_AND_ADD)) : Sw[Ww](sw, dw, Kw.ADD), ww[Yw]?.setParent(this, sw.root, dw)
            } else void 0 !== Ow && null !== Ow && this[Yw].delete(dw);
            sw[dw] = ww
          }
        }
      }(0, dw, xw, sw) : "string" === typeof xw ? function(ww, dw, xw) {
        const sw = ys[xw],
          ow = "string" === xw,
          vw = "boolean" === xw;
        return function(xw) {
          const Ow = this[Nw],
            Sw = Ow[dw];
          if (xw !== Sw) {
            if (void 0 !== xw && null !== xw) {
              if (!vw && void 0 !== sw && typeof xw !== sw && (!ow || null !== xw)) {
                const dw = xw && xw.constructor ? ` (${xw.constructor.name})` : "";
                throw new ds(`a '${sw}' was expected, but '${JSON.stringify(xw)}'${dw} was provided in ${this.constructor.name}#${ww}`)
              }
              this.constructor[Ww](this[Yw], dw, Kw.ADD)
            } else void 0 !== Sw && null !== Sw && this[Yw].delete(dw);
            Ow[dw] = xw
          }
        }
      }(ww, dw, xw) : rd(xw) ? function(ww, dw, xw) {
        return function(sw) {
          const ow = this[Nw],
            vw = ow[dw];
          if (void 0 !== sw && null !== sw) {
            if ("number" !== typeof sw) throw new ds(`a 'number' was expected, but '${JSON.stringify(sw)}' was provided in ${this.constructor.name}#${ww}`);
            if ((sw = kd(xw, ld(xw, sw))) === vw) return;
            this.constructor[Ww](this[Yw], dw, Kw.ADD)
          } else {
            if (sw === vw) return;
            void 0 !== vw && null !== vw && this[Yw].delete(dw)
          }
          ow[dw] = sw
        }
      }(ww, dw, xw.quantized) : function(ww, dw, xw) {
        return function(sw) {
          const ow = this[Nw],
            vw = ow[dw];
          if (sw !== vw) {
            if (void 0 !== sw && null !== sw) {
              xs(sw, xw, this, ww);
              const ow = this[Yw],
                Ow = this.constructor;
              void 0 !== vw && null !== vw && vw[Yw] ? (ow.root?.remove(vw[Yw]), Ow[Ww](ow, dw, Kw.DELETE_AND_ADD)) : Ow[Ww](ow, dw, Kw.ADD), sw[Yw]?.setParent(this, ow.root, dw)
            } else void 0 !== vw && null !== vw && this[Yw].delete(dw);
            ow[dw] = sw
          }
        }
      }(ww, dw, xw), {
        get: function() {
          return this[Nw][dw]
        },
        set: ow,
        enumerable: !0,
        configurable: !0
      }
    }

    function fs() {
      let ww = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return function(dw, xw) {
        const sw = Bd.initialize(dw.constructor);
        Bd.setDeprecated(sw, xw), ww && (sw[yw] ??= {}, sw[yw][xw] = {
          get: function() {
            throw new Error(`${xw} is deprecated.`)
          },
          set: function(ww) {},
          enumerable: !1,
          configurable: !0
        }, Object.defineProperty(dw, xw, sw[yw][xw]))
      }
    }
    let ps = !1;

    function Ts(ww, dw, xw) {
      ps || (ps = !0, console.warn("@colyseus/schema: defineTypes() is deprecated and will be removed in a future release. Use schema() with t.* field builders instead \u2192 https://docs.colyseus.io/state/schema"));
      for (let sw in dw) Ps(dw[sw], xw)(ww.prototype, sw);
      return ww
    }

    function Us(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : As;
      if (null == ww || "object" !== typeof ww) throw new Error(`schema(): first argument must be a fields object (got ${typeof ww}).`);
      const sw = {},
        Kw = {},
        ow = {},
        vw = {},
        Ow = (ww, dw) => {
          if (dw.hasDefault)((ww, dw) => {
            "function" === typeof dw ? vw[ww] = dw : dw && "function" === typeof dw.clone ? vw[ww] = () => dw.clone() : ow[ww] = dw
          })(ww, dw.default);
          else if (!dw.optional) {
            const xw = function(ww) {
              if (ww && "object" === typeof ww) {
                if (void 0 !== ww.array) return () => new os;
                if (void 0 !== ww.map) return () => new Os;
                if (void 0 !== ww.set) return () => new Ss;
                if (void 0 !== ww.collection) return () => new Ws;
                if (void 0 !== ww.stream) return () => new Cs
              } else if ("function" === typeof ww && As.is(ww) && (!ww.prototype.initialize || 0 === ww.prototype.initialize.length)) return () => new ww
            }(dw.type);
            xw && (vw[ww] = xw)
          }
        },
        Ww = {},
        Sw = [],
        Cw = [],
        Hw = {},
        bw = [],
        mw = [],
        Dw = {},
        Yw = [];
      for (const Nw in ww) {
        const xw = ww[Nw],
          ow = `schema(${dw?`'${dw}'`:""}): field '${Nw}'`;
        if (bs(xw)) {
          const ww = xw.toDefinition();
          if (ww.noSync) {
            if (void 0 !== ww.view || ww.unreliable || ww.patchOnly || ww.fullStateOnly || ww.stream) throw new Error(`${ow} uses .noSync() together with a sync-only modifier (.view/.unreliable/.patchOnly/.fullStateOnly/.stream). A local-only field cannot be synchronized.`);
            Ow(Nw, ww);
            continue
          }
          if (ww.patchOnly && ww.fullStateOnly) throw new Error(`${ow} uses .patchOnly() together with .fullStateOnly(). Those are the only two delivery channels, so the field would never reach a client \u2014 use .noSync() if that is intended.`);
          const dw = ed(ww.type, ow);
          if ("function" === typeof dw && !As.is(dw)) throw new Error(`${ow} is a synced ref to non-Schema class '${dw.name||"(anonymous)"}' \u2014 use .noSync(), or Metadata.setFields().`);
          sw[Nw] = dw, void 0 !== ww.view && (Ww[Nw] = ww.view), ww.unreliable && Sw.push(Nw), ww.patchOnly && Cw.push(Nw), ww.deprecated && (Hw[Nw] = ww.deprecatedThrows), ww.fullStateOnly && bw.push(Nw), ww.stream && mw.push(Nw), void 0 !== ww.streamPriority && (Dw[Nw] = ww.streamPriority), ww.optional && Yw.push(Nw), Ow(Nw, ww)
        } else {
          if ("function" !== typeof xw) throw new Error(`${ow} must be a t.* builder, Schema subclass, or method (got ${typeof xw}).`);
          As.is(xw) ? (sw[Nw] = xw, xw.prototype.initialize && 0 !== xw.prototype.initialize.length || (vw[Nw] = () => new xw)) : Kw[Nw] = xw
        }
      }
      const tw = ww => {
          for (const dw in ow) ww[dw] = ow[dw];
          for (const dw in vw) ww[dw] = vw[dw]()
        },
        Mw = () => {
          const ww = {};
          return tw(ww), ww
        },
        nw = "function" === typeof Kw.initialize,
        Vw = Kw.initialize ?? xw._initialize,
        Iw = class extends xw {
          constructor() {
            for (var ww = arguments.length, dw = new Array(ww), xw = 0; xw < ww; xw++) dw[xw] = arguments[xw];
            const Kw = dw[0];
            void 0 === Kw ? (super(), tw(this)) : super(Object.assign(Mw(), nw ? (ww => {
              const dw = Object.keys(sw),
                xw = {};
              for (const sw in ww) dw.includes(sw) || (xw[sw] = ww[sw]);
              return xw
            })(Kw) : Kw)), Vw && new.target === Iw && Vw.apply(this, dw)
          }
        };
      dw && Object.defineProperty(Iw, "name", {
        value: dw
      }), Bd.setFields(Iw, sw), Iw._getDefaultValues = Mw, Iw._initialize = Vw, Object.assign(Iw.prototype, Kw);
      for (const Nw in Ww) ns(Ww[Nw])(Iw.prototype, Nw);
      for (const Nw of Sw) Vs(Iw.prototype, Nw);
      for (const Nw of Cw) Is(Iw.prototype, Nw);
      for (const Nw in Hw) fs(Hw[Nw])(Iw.prototype, Nw);
      if (bw.length > 0 || mw.length > 0) {
        const ww = Iw[Symbol.metadata];
        for (const dw of bw) Bd.setFullStateOnly(ww, dw);
        for (const dw of mw) Bd.setStream(ww, dw);
        for (const dw in Dw) Bd.setStreamPriority(ww, dw, Dw[dw])
      }
      if (Yw.length > 0) {
        const ww = Iw[Symbol.metadata];
        for (const dw of Yw) ww[ww[dw]].optional = !0
      }
      return Iw.extend = (ww, dw) => Us(ww, dw, Iw), Iw
    }

    function as(ww) {
      const dw = ww[Yw].root,
        xw = {
          ops: {},
          refs: []
        };
      let sw = dw.changes.next;
      for (; sw;) {
        const ww = sw.changeTree;
        void 0 !== ww ? (xw.refs.push(`refId#${ww.ref[Ow]}`), ww.forEach(((ww, dw) => {
          if (ww < 0 || !dw) return;
          const sw = Kw[dw];
          xw.ops[sw] || (xw.ops[sw] = 0), xw.ops[sw]++
        })), sw = sw.next) : sw = sw.next
      }
      return xw
    }
    class As {
      static[Sw] = qx;
      static[Cw] = Lx;
      [Ow];
      [Nw];
      static initialize(ww) {
        Object.defineProperty(ww, Yw, {
          value: new ax(ww),
          enumerable: !1,
          writable: !0
        }), ww[Nw] = []
      }
      static initializeForDecoder() {
        const ww = Object.create(this.prototype);
        return jx(ww), ww[Nw] = [], ww
      }
      static reset(ww) {
        const dw = ww?.[Yw];
        if (void 0 === dw || "function" !== typeof dw.recycle) throw new Error("@colyseus/schema: Schema.reset() requires a tracked (encoder-side) instance.");
        if (void 0 !== dw.extraParents) throw new Error(`@colyseus/schema: cannot reset a shared instance (${ww.constructor.name}) with multiple parents.`);
        ww[Vw]()
      } [Vw]() {
        const ww = this.constructor[Symbol.metadata],
          dw = ww?.[pw] ?? [],
          xw = this[Nw];
        for (let sw = 0; sw < dw.length; sw++) {
          const ww = xw[dw[sw]];
          ww?.[Vw]?.()
        }
        this[Yw].recycle(), this[Ow] = void 0
      }
      static is(ww) {
        const dw = ww[Symbol.metadata];
        return "object" === typeof dw && null !== dw
      }
      static isSchema(ww) {
        return "function" === typeof ww?.assign
      }
      static[Ww](ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Kw.ADD;
        ww.change(dw, xw)
      }
      static[Hw](ww, dw, xw) {
        const sw = ww.constructor[Symbol.metadata],
          Kw = sw[dw]?.tag;
        return void 0 === xw ? void 0 === Kw : void 0 === Kw || (Kw === cs ? xw.isChangeTreeVisible(ww[Yw]) : xw.hasTagOnTree(ww[Yw], Kw))
      }
      constructor(ww) {
        As.initialize(this), ww && As.assignProps(this, ww)
      }
      assign(ww) {
        return As.assignProps(this, ww), this
      }
      static assignProps(ww, dw) {
        const xw = ww.constructor[Symbol.metadata];
        if (xw && void 0 !== xw[Jw])
          for (let Kw = 0; Kw <= xw[Jw]; Kw++) {
            const sw = xw[Kw];
            if (!sw) continue;
            const ow = dw[sw.name];
            void 0 !== ow && (ww[sw.name] = ow)
          }
        const sw = Object.keys(dw);
        for (let Kw = 0; Kw < sw.length; Kw++) {
          const ow = sw[Kw];
          xw && void 0 !== xw[ow] || (ww[ow] = dw[ow])
        }
      }
      restore(ww) {
        const dw = this.constructor[Symbol.metadata];
        for (const xw in dw) {
          const sw = dw[xw],
            Kw = sw.name,
            ow = sw.type,
            vw = ww[Kw];
          if (void 0 !== vw && null !== vw)
            if ("string" === typeof ow) this[Kw] = vw;
            else if (As.is(ow)) {
            const ww = new ow;
            ww.restore(vw), this[Kw] = ww
          } else if ("object" === typeof ow) {
            const ww = Object.keys(ow)[0],
              dw = ow[ww];
            if ("map" === ww) {
              const ww = this[Kw];
              for (const xw in vw)
                if (As.is(dw)) {
                  const sw = new dw;
                  sw.restore(vw[xw]), ww.set(xw, sw)
                } else ww.set(xw, vw[xw])
            } else if ("array" === ww) {
              const ww = this[Kw];
              for (let xw = 0; xw < vw.length; xw++)
                if (As.is(dw)) {
                  const sw = new dw;
                  sw.restore(vw[xw]), ww.push(sw)
                } else ww.push(vw[xw])
            }
          }
        }
        return this
      }
      setDirty(ww, dw) {
        const xw = this.constructor[Symbol.metadata];
        this[Yw].change(xw[xw[ww]].index, dw)
      }
      pauseTracking() {
        this[Yw].pause()
      }
      resumeTracking() {
        this[Yw].resume()
      }
      untracked(ww) {
        return this[Yw].untracked(ww)
      }
      get isTrackingPaused() {
        return this[Yw].paused
      }
      clone() {
        const ww = Object.create(this.constructor.prototype);
        As.initialize(ww);
        const dw = this.constructor[Symbol.metadata];
        for (const xw in dw) {
          const sw = dw[xw].name;
          "object" === typeof this[sw] && "function" === typeof this[sw]?.clone ? ww[sw] = this[sw].clone() : ww[sw] = this[sw]
        }
        return ww
      }
      toJSON() {
        const ww = {},
          dw = this.constructor[Symbol.metadata];
        for (const xw in dw) {
          const sw = dw[xw],
            Kw = sw.name;
          sw.deprecated || null === this[Kw] || "undefined" === typeof this[Kw] || (ww[Kw] = "function" === typeof this[Kw].toJSON ? this[Kw].toJSON() : this[Kw])
        }
        return ww
      }
      discardAllChanges() {
        this[Yw].discardAll()
      } [bw](ww) {
        return this[this.constructor[Symbol.metadata][ww].name]
      } [mw](ww) {
        this[this.constructor[Symbol.metadata][ww].name] = void 0
      }
      static debugRefIds(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          sw = arguments.length > 3 ? arguments[3] : void 0,
          Kw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        const ow = dw ? ` - ${JSON.stringify(ww.toJSON())}` : "",
          vw = ww[Yw],
          Ww = ww[Ow],
          Sw = sw ? sw.root.refCount[Ww] : vw.refCount,
          Cw = Sw > 1 ? ` [\xd7${Sw}]` : "";
        let Hw = `${function(ww){return new Array(ww).fill(0).map(((dw,xw)=>xw===ww-1?"\u2514\u2500 ":"   ")).join("")}(xw)}${Kw}${ww.constructor.name} (refId: ${Ww})${Cw}${ow}\n`;
        return vw.forEachChild(((Kw, ow) => {
          let vw = ow;
          "number" === typeof ow && ww.$indexes && (vw = ww.$indexes.get(ow) ?? ow);
          const Ow = void 0 !== ww.forEach && void 0 !== vw ? `["${vw}"]: ` : "";
          Hw += this.debugRefIds(Kw.ref, dw, xw + 1, sw, Ow)
        })), Hw
      }
      static debugRefIdEncodingOrder(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "allChanges";
        const xw = [],
          sw = ww[Yw];
        if ("changes" === dw) {
          let ww = sw.root.changes?.next;
          for (; ww;) ww.changeTree && xw.push(ww.changeTree.ref[Ow]), ww = ww.next;
          return xw
        }
        const Kw = "allFilteredChanges" === dw,
          ow = new Set,
          vw = ww => {
            ow.has(ww) || (ow.add(ww), ww.isFiltered === Kw && xw.push(ww.ref[Ow]), ww.forEachChild(((ww, dw) => vw(ww))))
          };
        return vw(sw), xw
      }
      static debugRefIdsFromDecoder(ww) {
        return this.debugRefIds(ww.state, !1, 0, ww)
      }
      static debugChanges(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const xw = ww[Yw],
          sw = dw ? "allChanges" : "changes";
        let ow = `${ww.constructor.name} (${ww[Ow]}) -> .${sw}:\n`;
        return dw ? xw.forEachLive((ww => {
          ow += `- [${ww}]: ADD (${JSON.stringify(xw.getValue(Number(ww),!0))})\n`
        })) : xw.forEach(((ww, dw) => {
          ww < 0 || !dw || (ow += `- [${ww}]: ${Kw[dw]} (${JSON.stringify(xw.getValue(Number(ww),!1))})\n`)
        })), ow
      }
    }
    ow(As);
    const hs = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class qs {
      types;
      nextUniqueId = 0;
      changeTrees = {};
      get refCount() {
        const ww = {};
        for (const dw in this.changeTrees) ww[dw] = this.changeTrees[dw].refCount;
        return ww
      }
      changes = {
        next: void 0,
        tail: void 0,
        nextPosition: 0
      };
      unreliableChanges = {
        next: void 0,
        tail: void 0,
        nextPosition: 0
      };
      pendingFilterRefresh = [];
      enqueueFilterRefresh(ww) {
        this.types.hasFilters && (ww.flags & Ux || (ww.flags |= Ux, this.pendingFilterRefresh.push(ww)))
      }
      _nodePool = [];
      _nextViewId = 0;
      _freeViewIds = [];
      acquireViewId() {
        return this._freeViewIds.length > 0 ? this._freeViewIds.pop() : this._nextViewId++
      }
      releaseViewId(ww) {
        this._freeViewIds.push(ww)
      }
      activeViews = new Map;
      streamTrees = new Set;
      registerView(ww) {
        this.activeViews.set(ww.id, new WeakRef(ww))
      }
      unregisterView(ww) {
        this.activeViews.delete(ww.id);
        const dw = ww.id;
        for (const xw of this.streamTrees) xw._dropView(dw)
      }
      forEachActiveView(ww) {
        for (const [dw, xw] of this.activeViews) {
          const sw = xw.deref();
          if (void 0 !== sw) ww(sw);
          else {
            this.activeViews.delete(dw);
            for (const ww of this.streamTrees) ww._dropView(dw)
          }
        }
      }
      registerStream(ww) {
        this.streamTrees.add(ww)
      }
      unregisterStream(ww) {
        this.streamTrees.delete(ww)
      }
      constructor(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.types = ww, this.nextUniqueId = dw
      }
      add(ww) {
        const dw = ww.ref;
        void 0 === dw[Ow] && (hs.value = this.nextUniqueId++, Object.defineProperty(dw, Ow, hs));
        const xw = dw[Ow],
          sw = void 0 === this.changeTrees[xw];
        sw && (this.changeTrees[xw] = ww), ww.needsRestage && (ww.needsRestage = !1, ww.forEachLiveWithCtx(ww, ox));
        const Kw = sw ? 0 : ww.refCount;
        return ww.refCount = Kw + 1, Kw > 0 && this.enqueueFilterRefresh(ww), sw
      }
      remove(ww) {
        const dw = ww.refCount - 1;
        if (dw <= 0) {
          if (ww.root = void 0, delete this.changeTrees[ww.ref[Ow]], ww.isStreamCollection) {
            const dw = ww.ref;
            dw._unregister?.(), this.unregisterStream(dw)
          }
          this.removeFromQueue(ww), this.removeFromUnreliableQueue(ww), ww.refCount = 0, ww.needsRestage = !0, ww.forEachChild(((dw, xw) => {
            dw.removeParent(ww.ref) && (void 0 === dw.parentRef || dw.refCount > 0 ? this.remove(dw) : this.moveNextToParent(dw))
          }))
        } else ww.refCount = dw, this.enqueueFilterRefresh(ww), this.recursivelyMoveNextToParent(ww);
        return dw
      }
      recursivelyMoveNextToParent(ww) {
        this.moveNextToParent(ww), ww.forEachChild(((ww, dw) => this.recursivelyMoveNextToParent(ww)))
      }
      moveNextToParent(ww) {
        ww.changesNode && this._moveNextToParentInList(this.changes, ww, ww.changesNode, "changesNode"), ww.unreliableChangesNode && this._moveNextToParentInList(this.unreliableChanges, ww, ww.unreliableChangesNode, "unreliableChangesNode")
      }
      _moveNextToParentInList(ww, dw, xw, sw) {
        const Kw = dw.parent;
        if (!Kw || !Kw[Yw]) return;
        const ow = Kw[Yw][sw];
        ow && ow !== xw && (xw.position > ow.position || (xw.prev ? xw.prev.next = xw.next : ww.next = xw.next, xw.next ? xw.next.prev = xw.prev : ww.tail = xw.prev, xw.prev = ww.tail, xw.next = void 0, ww.tail.next = xw, ww.tail = xw, xw.position = ww.nextPosition++))
      }
      enqueueChangeTree(ww) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ww.changesNode) || (ww.changesNode = this._appendToList(this.changes, ww))
      }
      enqueueUnreliable(ww) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ww.unreliableChangesNode) || (ww.unreliableChangesNode = this._appendToList(this.unreliableChanges, ww))
      }
      _appendToList(ww, dw) {
        const xw = this._nodePool;
        let sw;
        return xw.length > 0 ? (sw = xw.pop(), sw.changeTree = dw, sw.next = void 0, sw.prev = void 0) : sw = {
          changeTree: dw,
          next: void 0,
          prev: void 0,
          position: 0
        }, ww.next ? (sw.prev = ww.tail, ww.tail.next = sw, ww.tail = sw) : (ww.nextPosition = 0, ww.next = sw, ww.tail = sw), sw.position = ww.nextPosition++, sw
      }
      releaseNode(ww) {
        ww.changeTree = void 0, ww.prev = void 0, ww.next = void 0, this._nodePool.push(ww)
      }
      removeFromQueue(ww) {
        return this._removeNode(this.changes, ww, ww.changesNode, "changesNode")
      }
      removeFromUnreliableQueue(ww) {
        return this._removeNode(this.unreliableChanges, ww, ww.unreliableChangesNode, "unreliableChangesNode")
      }
      _removeNode(ww, dw, xw, sw) {
        return !(!xw || xw.changeTree !== dw) && (xw.prev ? xw.prev.next = xw.next : ww.next = xw.next, xw.next ? xw.next.prev = xw.prev : ww.tail = xw.prev, dw[sw] = void 0, this.releaseNode(xw), !0)
      }
    }

    function us(ww, dw) {
      if (-1 === dw || dw >= ww.length) return !1;
      const xw = ww.length - 1;
      for (let sw = dw; sw < xw; sw++) ww[sw] = ww[sw + 1];
      return ww.length = xw, !0
    }

    function rs(ww, dw, xw) {
      const sw = ~xw,
        Kw = ww.changeTrees;
      for (const ow in Kw) {
        const ww = Kw[ow],
          xw = ww.visibleViews;
        void 0 !== xw && dw < xw.length && (xw[dw] &= sw);
        const vw = ww.subscribedViews;
        void 0 !== vw && dw < vw.length && (vw[dw] &= sw);
        const Ow = ww.tagViews;
        void 0 !== Ow && Ow.forEach((ww => {
          dw < ww.length && (ww[dw] &= sw)
        }))
      }
    }
    const ls = new FinalizationRegistry((ww => {
      let {
        root: dw,
        id: xw,
        slot: sw,
        bit: Kw
      } = ww;
      rs(dw, sw, Kw), dw.activeViews.delete(xw);
      for (const ow of dw.streamTrees) ow._dropView(xw);
      dw.releaseViewId(xw)
    }));

    function ks(ww) {
      if (void 0 === ww) return "undefined";
      if (null === ww) return "null";
      const dw = typeof ww;
      return "string" === dw ? JSON.stringify(ww.length > 30 ? `${ww.slice(0,30)}\u2026` : ww) : "object" !== dw && "function" !== dw ? `${dw} ${String(ww)}` : Array.isArray(ww) ? `Array(${ww.length})` : ww.constructor?.name ?? "Object"
    }
    class Qs {
      iterable;
      items;
      id = -1;
      _root;
      _slot = 0;
      _bit = 0;
      changes = new Map;
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.iterable = ww, ww && (this.items = [])
      }
      _bindRoot(ww) {
        void 0 === this._root && (this._root = ww, this.id = ww.acquireViewId(), this._slot = this.id >> 5, this._bit = 1 << (31 & this.id), ww.registerView(this), ls.register(this, {
          root: ww,
          id: this.id,
          slot: this._slot,
          bit: this._bit
        }, this))
      }
      dispose() {
        void 0 !== this._root && (this._root.unregisterView(this), rs(this._root, this._slot, this._bit), this._root.releaseViewId(this.id), ls.unregister(this), this._root = void 0, this.id = -1)
      }
      isVisible(ww) {
        const dw = ww.visibleViews,
          xw = this._slot;
        return void 0 !== dw && xw < dw.length && 0 !== (dw[xw] & this._bit)
      }
      markVisible(ww) {
        const dw = this._slot;
        let xw = ww.visibleViews;
        for (void 0 === xw && (xw = ww.visibleViews = []); xw.length <= dw;) xw.push(0);
        xw[dw] |= this._bit
      }
      unmarkVisible(ww) {
        const dw = ww.visibleViews;
        if (void 0 === dw) return;
        const xw = this._slot;
        xw < dw.length && (dw[xw] &= ~this._bit)
      }
      isSubscribed(ww) {
        const dw = ww.subscribedViews,
          xw = this._slot;
        return void 0 !== dw && xw < dw.length && 0 !== (dw[xw] & this._bit)
      }
      _setSubscribed(ww) {
        const dw = this._slot;
        let xw = ww.subscribedViews;
        for (void 0 === xw && (xw = ww.subscribedViews = []); xw.length <= dw;) xw.push(0);
        xw[dw] |= this._bit
      }
      _clearSubscribed(ww) {
        const dw = ww.subscribedViews;
        if (void 0 === dw) return;
        const xw = this._slot;
        xw < dw.length && (dw[xw] &= ~this._bit)
      }
      hasTagOnTree(ww, dw) {
        const xw = ww.tagViews;
        if (void 0 === xw) return !1;
        const sw = this._slot,
          Kw = this._bit;
        for (let ow = dw; 0 !== ow; ow &= ow - 1) {
          const ww = xw.get(ow & -ow);
          if (void 0 !== ww && sw < ww.length && 0 !== (ww[sw] & Kw)) return !0
        }
        return !1
      }
      addTag(ww, dw) {
        if (dw === cs) return;
        let xw = ww.tagViews;
        void 0 === xw && (xw = ww.tagViews = new Map);
        const sw = this._slot,
          Kw = this._bit;
        for (let ow = dw; ow > 0; ow &= ow - 1) {
          const ww = ow & -ow;
          let dw = xw.get(ww);
          for (void 0 === dw && (dw = [], xw.set(ww, dw)); dw.length <= sw;) dw.push(0);
          dw[sw] |= Kw
        }
      }
      removeTag(ww, dw) {
        if (dw === cs) return;
        const xw = ww.tagViews;
        if (void 0 === xw) return;
        const sw = this._slot,
          Kw = ~this._bit;
        for (let ow = dw; ow > 0; ow &= ow - 1) {
          const ww = xw.get(ow & -ow);
          void 0 !== ww && sw < ww.length && (ww[sw] &= Kw)
        }
      }
      removeAllTagsOnTree(ww) {
        const dw = ww.tagViews;
        if (void 0 === dw) return;
        const xw = this._slot,
          sw = ~this._bit;
        dw.forEach((ww => {
          xw < ww.length && (ww[xw] &= sw)
        }))
      }
      add(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cs,
          xw = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        return this._add(ww, dw, xw, !1)
      }
      _addImmediate(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cs;
        this._add(ww, dw, !0, !0)
      }
      _add(ww, dw, xw, sw) {
        const ow = ww?.[Yw];
        if (!ow) return console.warn(`StateView#add(): expected a Schema instance or collection, received ${ks(ww)}`), !1;
        const vw = ow.parent;
        if (!vw && 0 !== ww[Ow]) throw new Error(`Cannot add a detached instance to the StateView. Make sure to assign the "${ow.ref.constructor.name}" instance to the state before calling view.add()`);
        void 0 === this._root && void 0 !== ow.root && this._bindRoot(ow.root);
        const Ww = vw?.[Yw];
        if (!sw && Ww?.isStreamCollection) return jd(vw, this.id, ow.parentIndex), !0;
        const Sw = ww.constructor[Symbol.metadata],
          Cw = this.isVisible(ow);
        if (!this.iterable || !xw || Cw && -1 !== this.items.indexOf(ww) || this.items.push(ww), this.markVisible(ow), xw && vw && this.addParentOf(ow, dw), !sw && ow.isStreamCollection) return !0;
        if (dw === cs && ow.isNew) return this._markSubtreeVisible(ow, dw), !1;
        let Hw = this.changes.get(ww[Ow]);
        void 0 === Hw && (Hw = new Map, this.changes.set(ww[Ow], Hw));
        let bw = !1;
        const mw = ow.encDescriptor.tags;
        if (ow.forEachChild(((ww, xw) => {
            const sw = mw[xw];
            if (void 0 !== sw) {
              if (!(sw === cs || dw !== cs && 0 !== (sw & dw))) return
            }
            this.add(ww.ref, dw, !1) && (bw = !0)
          })), dw !== cs) {
          this.addTag(ow, dw);
          const ww = Sw?.[Uw];
          if (void 0 !== ww)
            for (let xw = dw; xw > 0; xw &= xw - 1) ww[xw & -xw]?.forEach((ww => {
              ow.getChange(ww) !== Kw.DELETE && Hw.set(ww, Kw.ADD)
            }))
        }
        if ((dw === cs || !Cw) && (!ow.isNew || bw))
          if (ow.isArray && "string" !== typeof ow.refTarget[tw]) ow.refTarget.items.length > 0 && (Hw.set(-1, Kw.ADD), bw = !0);
          else {
            const ww = ow.encDescriptor.tags;
            ow.forEachLive((xw => {
              const sw = ww[xw];
              (void 0 === sw || sw === cs || dw !== cs && 0 !== (sw & dw)) && (Hw.set(xw, Kw.ADD), bw = !0)
            }))
          } return bw
      }
      _markSubtreeVisible(ww, dw) {
        const xw = ww.encDescriptor.tags;
        ww.forEachChild(((ww, sw) => {
          const Kw = xw[sw];
          if (void 0 !== Kw) {
            if (!(Kw === cs || dw !== cs && 0 !== (Kw & dw))) return
          }
          ww.isNew ? (this.markVisible(ww), this._markSubtreeVisible(ww, dw)) : this._add(ww.ref, dw, !1, !1)
        }))
      }
      addParentOf(ww, dw) {
        const xw = ww.parent[Yw],
          sw = ww.parentIndex;
        this.isVisible(xw) || this.markVisible(xw);
        const ow = xw.parent?.[Yw];
        if (ow && this.addParentOf(xw, dw), xw.hasFilteredFields && xw.getChange(sw) !== Kw.DELETE) {
          let ow = this.changes.get(xw.ref[Ow]);
          void 0 === ow && (ow = new Map, this.changes.set(xw.ref[Ow], ow));
          const vw = xw.encDescriptor.tags[sw];
          void 0 !== vw && vw !== cs && 0 !== (vw & dw) && this.addTag(xw, dw), ow.set(xw.isArray ? ww : sw, Kw.ADD)
        }
      }
      _touchAncestorsOf(ww) {
        let dw = ww.parent?.[Yw];
        if (void 0 === dw) return;
        const xw = [];
        for (; void 0 !== dw;) {
          if (dw.hasFilteredFields) {
            const ww = dw.ref[Ow];
            if (this.changes.has(ww)) break;
            xw.push(dw)
          }
          dw = dw.parent?.[Yw]
        }
        for (let sw = xw.length - 1; sw >= 0; sw--) this.changes.set(xw[sw].ref[Ow], new Map)
      }
      remove(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cs,
          xw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const sw = ww?.[Yw];
        if (!sw) return console.warn(`StateView#remove(): expected a Schema instance or collection, received ${ks(ww)}`), this;
        const ow = sw.parent?.[Yw];
        if (ow?.isStreamCollection) return this.unmarkVisible(sw), this.iterable && !xw && us(this.items, this.items.indexOf(ww)),
          function(ww, dw, xw, sw, ow) {
            const vw = ww._stream;
            if (void 0 === vw) return !1;
            const Ow = vw.pendingByView.get(dw);
            if (Ow?.has(sw)) return Ow.delete(sw), !1;
            const Ww = vw.sentByView.get(dw);
            if (Ww?.has(sw)) {
              Ww.delete(sw);
              let ww = ow.get(xw);
              return void 0 === ww && (ww = new Map, ow.set(xw, ww)), ww.set(sw, Kw.DELETE), !0
            }
          }(sw.parent, this.id, sw.parent[Ow], sw.parentIndex, this.changes), this._recursiveDeleteVisibleChangeTree(sw), this;
        if (sw.isStreamCollection) {
          this.unmarkVisible(sw), this.iterable && !xw && us(this.items, this.items.indexOf(ww));
          const dw = sw.ref,
            ow = dw._stream;
          if (void 0 !== ow) {
            ow.pendingByView.get(this.id)?.clear();
            const ww = ow.sentByView.get(this.id);
            if (void 0 !== ww && ww.size > 0) {
              const xw = dw[Ow];
              let sw = this.changes.get(xw);
              void 0 === sw && (sw = new Map, this.changes.set(xw, sw));
              for (const dw of ww) sw.set(dw, Kw.DELETE);
              ww.clear()
            }
          }
          return this
        }
        this.unmarkVisible(sw), this.iterable && !xw && us(this.items, this.items.indexOf(ww));
        const vw = sw.ref,
          Ww = vw.constructor[Symbol.metadata],
          Sw = vw[Ow];
        this._touchAncestorsOf(sw);
        let Cw = this.changes.get(Sw);
        if (void 0 === Cw && (Cw = new Map, this.changes.set(Sw, Cw)), dw === cs) {
          const ww = sw.parent;
          if (ww && !Bd.isValidInstance(ww) && sw.isFiltered) {
            const dw = ow.isArray ? sw : sw.parentIndex,
              xw = ww[Ow];
            let vw = this.changes.get(xw);
            void 0 === vw ? (vw = new Map, this.changes.set(xw, vw)) : vw.get(dw) === Kw.ADD && this._dropPendingEntries(sw), vw.set(dw, Kw.DELETE), this._recursiveDeleteVisibleChangeTree(sw)
          } else Ww?.[Tw]?.forEach((ww => this._removeViewField(sw, Cw, ww)))
        } else {
          const ww = Ww?.[Uw];
          if (void 0 !== ww)
            for (let xw = dw; xw > 0; xw &= xw - 1) ww[xw & -xw]?.forEach((ww => this._removeViewField(sw, Cw, ww)))
        }
        return void 0 === dw ? this.removeAllTagsOnTree(sw) : this.removeTag(sw, dw), this
      }
      has(ww) {
        return this.isVisible(ww[Yw])
      }
      hasTag(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cs;
        return this.hasTagOnTree(ww[Yw], dw)
      }
      subscribe(ww, dw) {
        const xw = ww?.[Yw];
        if (!xw) return console.warn(`StateView#subscribe(): expected a Schema collection, received ${ks(ww)}`), this;
        if (void 0 === this._root && void 0 !== xw.root && this._bindRoot(xw.root), void 0 !== dw)
          if (xw.isStreamCollection) {
            const xw = Jd(ww);
            null === dw ? xw.priorityByView?.delete(this.id) : (xw.priorityByView ??= new Map).set(this.id, dw)
          } else {
            const dw = ww?.constructor?.name ?? "collection",
              sw = xw.parent;
            if (void 0 === sw) console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 this ${dw} is not attached to a state yet, so it cannot be identified as a stream. Subscribe after assigning it to the state.`);
            else {
              const ww = sw?.constructor?.[Symbol.metadata]?.[xw.parentIndex]?.name,
                Kw = ww ? `${sw.constructor.name}#${ww}` : dw;
              console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 ${Kw} is a ${dw}, not a streaming collection. Declare the field with .stream() (e.g. t.map(X).stream()) or use t.stream(X) to enable priority batching.`)
            }
          } if (this.isSubscribed(xw)) return this;
        const sw = void 0 !== xw.parent && !this.isVisible(xw);
        if (sw ? (this.addParentOf(xw, cs), this._add(ww, cs, !1, !1)) : this.markVisible(xw), this._setSubscribed(xw), xw.isStreamCollection) {
          const dw = ww;
          xw.forEachChild(((ww, xw) => {
            jd(dw, this.id, xw)
          }))
        } else sw || xw.forEachChild((ww => {
          this.markVisible(ww)
        }));
        return this
      }
      unsubscribe(ww) {
        const dw = ww?.[Yw];
        if (!dw) return console.warn(`StateView#unsubscribe(): expected a Schema collection, received ${ks(ww)}`), this;
        if (!this.isSubscribed(dw)) return this;
        this._clearSubscribed(dw);
        const xw = dw.ref[Ow];
        if (dw.isStreamCollection) {
          const dw = ww._stream;
          if (void 0 !== dw) {
            dw.pendingByView.get(this.id)?.clear();
            const ww = dw.sentByView.get(this.id);
            if (void 0 !== ww && ww.size > 0) {
              let dw = this.changes.get(xw);
              void 0 === dw && (dw = new Map, this.changes.set(xw, dw));
              for (const xw of ww) dw.set(xw, Kw.DELETE);
              ww.clear()
            }
          }
        } else {
          const ww = dw.isArray;
          let sw = this.changes.get(xw);
          dw.forEachChild(((dw, ow) => {
            void 0 === sw && (sw = new Map, this.changes.set(xw, sw)), sw.set(ww ? dw : ow, Kw.DELETE), this.unmarkVisible(dw)
          }))
        }
        return this.unmarkVisible(dw), this
      }
      clear() {
        if (!this.iterable) throw new Error("StateView#clear() is only available for iterable StateView's. Use StateView(iterable: true) constructor.");
        for (let ww = 0, dw = this.items.length; ww < dw; ww++) this.remove(this.items[ww], cs, !0);
        this.items.length = 0
      }
      isChangeTreeVisible(ww) {
        let dw = this.isVisible(ww);
        if (!dw && ww.isVisibilitySharedWithParent)
          if (this.isVisible(ww.parent[Yw])) this.markVisible(ww), dw = !0;
          else
            for (let xw = ww.extraParents; void 0 !== xw; xw = xw.next) {
              const sw = xw.ref[Yw];
              if (sw.isFiltered && this.isVisible(sw)) {
                this.markVisible(ww), dw = !0;
                break
              }
            }
        return dw
      }
      _recursiveDeleteVisibleChangeTree(ww) {
        ww.forEachChild((ww => {
          this.unmarkVisible(ww), this._recursiveDeleteVisibleChangeTree(ww)
        }))
      }
      _dropPendingEntries(ww) {
        this.changes.delete(ww.ref[Ow]), ww.forEachChild((ww => this._dropPendingEntries(ww)))
      }
      _removeViewField(ww, dw, xw) {
        const sw = dw.get(xw) === Kw.ADD;
        dw.set(xw, Kw.DELETE);
        const ow = ww.ref[ww.encDescriptor.names[xw]],
          vw = ow?.[Yw];
        vw && (this.unmarkVisible(vw), this._recursiveDeleteVisibleChangeTree(vw), sw && this._dropPendingEntries(vw))
      }
    }

    function Rs(ww) {
      ww.structSwitchEmitted || (ww.shouldEmitSwitch && (ww.buffer[ww.it.offset++] = 255, xd.number(ww.buffer, ww.ref[Ow], ww.it)), ww.structSwitchEmitted = !0)
    }

    function zs(ww, dw) {
      Fs(ww, dw, Kw.ADD)
    }

    function es(ww, dw) {
      if (dw._fullSyncGen === ww.gen) return;
      dw._fullSyncGen = ww.gen;
      if (!ww.hasView || ww.view.isChangeTreeVisible(dw)) {
        const xw = dw.encDescriptor;
        ww.changeTree = dw, ww.ref = dw.ref, ww.encoder = xw.encoder, ww.filter = xw.filter, ww.metadata = xw.metadata, ww.treeIsFiltered = dw.isFiltered, ww.isSchema = xw.isSchema, ww.filterBitmask = xw.filterBitmask, ww.tags = xw.tags, ww.structSwitchEmitted = !1, ww.shouldEmitSwitch = ww.hasView || ww.it.offset > ww.initialOffset || dw !== ww.rootChangeTree, dw.isArray && dw.collDirty.size > 0 && (dw.flags |= 512), Ox(dw, ww, zs)
      }
      Vx(dw, ww, Gs)
    }

    function Gs(ww, dw, xw) {
      es(ww, dw)
    }

    function Fs(ww, dw, xw) {
      if (dw < 0) {
        if (ww.treeIsFiltered !== ww.emitFiltered) return;
        return Rs(ww), void(ww.buffer[ww.it.offset++] = 255 & Math.abs(dw))
      }
      if ((ww.isSchema ? ww.treeIsFiltered || (dw < 32 ? 0 !== (ww.filterBitmask & 1 << dw) : void 0 !== ww.tags[dw]) : ww.treeIsFiltered) !== ww.emitFiltered) return;
      const sw = ww.isEncodeAll ? Kw.ADD : xw;
      void 0 !== sw && (void 0 === ww.filter || ww.filter(ww.ref, dw, ww.view)) && (Rs(ww), ww.encoder(ww.self, ww.buffer, ww.changeTree, dw, sw, ww.it, ww.isEncodeAll, ww.hasView, ww.metadata))
    }

    function Zs(ww, dw) {
      const xw = new Uint8Array(ww.length + dw.length);
      return xw.set(ww, 0), xw.set(dw, ww.length), xw
    }
    class Xs {
      static BUFFER_SIZE = 16384;
      sharedBuffer = new Uint8Array(Xs.BUFFER_SIZE);
      context;
      state;
      root;
      constructor(ww, dw) {
        this.context = Rd.cache(ww.constructor), this.root = dw ?? new qs(this.context), this.setState(ww)
      }
      setState(ww) {
        this.state = ww, this.state[Yw].setRoot(this.root)
      }
      _encodeCtx = {
        self: void 0,
        buffer: void 0,
        it: void 0,
        changeTree: void 0,
        ref: void 0,
        encoder: void 0,
        filter: void 0,
        metadata: void 0,
        view: void 0,
        isEncodeAll: !1,
        hasView: !1,
        treeIsFiltered: !1,
        isSchema: !1,
        emitFiltered: !1,
        filterBitmask: 0,
        tags: void 0,
        structSwitchEmitted: !1,
        isRootTree: !1,
        shouldEmitSwitch: !1,
        gen: 0,
        initialOffset: 0,
        rootChangeTree: void 0
      };
      _fullSyncGen = 0;
      encode() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          dw = arguments.length > 1 ? arguments[1] : void 0,
          xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ww.offset;
        return this._encodeChannel(ww, dw, xw, sw, !1)
      }
      encodeUnreliable() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          dw = arguments.length > 1 ? arguments[1] : void 0,
          xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ww.offset;
        return this._encodeChannel(ww, dw, xw, sw, !0)
      }
      _encodeChannel(ww, dw, xw, sw, Kw) {
        this.root.pendingFilterRefresh.length > 0 && Sx(this.root);
        const ow = void 0 !== dw,
          vw = this.state[Yw],
          Ow = this._encodeCtx;
        Ow.self = this, Ow.buffer = xw, Ow.it = ww, Ow.view = dw, Ow.isEncodeAll = !1, Ow.hasView = ow, Ow.emitFiltered = ow;
        let Ww = Kw ? this.root.unreliableChanges : this.root.changes;
        for (; Ww = Ww.next;) {
          const xw = Ww.changeTree;
          if (ow && !dw.isChangeTreeVisible(xw)) continue;
          const Sw = Kw ? xw.unreliableRecorder : xw;
          if (!Sw || !Sw.has()) continue;
          const Cw = xw.encDescriptor;
          Ow.changeTree = xw, Ow.ref = xw.ref, Ow.encoder = Cw.encoder, Ow.filter = Cw.filter, Ow.metadata = Cw.metadata, Ow.treeIsFiltered = xw.isFiltered, Ow.isSchema = Cw.isSchema, Ow.filterBitmask = Cw.filterBitmask, Ow.tags = Cw.tags, Ow.structSwitchEmitted = !1, Ow.isRootTree = xw === vw, Ow.shouldEmitSwitch = ow || ww.offset > sw || !Ow.isRootTree, Sw.forEachWithCtx(Ow, Fs)
        }
        return Kw || ow || !this._isStreamBroadcastMode || this._emitStreamBroadcast(xw, ww), ww.offset > xw.byteLength ? (xw = this._resizeBuffer(xw, ww.offset), ww.offset = sw, this._encodeChannel(ww, dw, xw, sw, Kw)) : xw.subarray(0, ww.offset)
      }
      encodeFullSync(ww, dw, xw, sw) {
        let Kw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ww.offset;
        this.root.pendingFilterRefresh.length > 0 && Sx(this.root);
        const ow = void 0 !== sw,
          vw = this.state[Yw],
          Ow = this._encodeCtx;
        return Ow.self = this, Ow.buffer = dw, Ow.it = ww, Ow.view = sw, Ow.isEncodeAll = !0, Ow.hasView = ow, Ow.emitFiltered = xw, Ow.gen = ++this._fullSyncGen, Ow.initialOffset = Kw, Ow.rootChangeTree = vw, es(Ow, vw), ww.offset > dw.byteLength ? (dw = this._resizeBuffer(dw, ww.offset), ww.offset = Kw, this.encodeFullSync(ww, dw, xw, sw, Kw)) : dw.subarray(0, ww.offset)
      }
      _resizeBuffer(ww, dw) {
        const xw = Math.ceil(dw / Xs.BUFFER_SIZE) * Xs.BUFFER_SIZE,
          sw = new Uint8Array(xw);
        return sw.set(ww), ww === this.sharedBuffer && (this.sharedBuffer = sw), sw
      }
      encodeAll() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.sharedBuffer;
        return this.encodeFullSync(ww, dw, !1)
      }
      encodeAllView(ww, dw, xw) {
        let sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const Kw = xw.offset;
        return sw = this.encodeFullSync(xw, sw, !0, ww, Kw), Zs(sw.subarray(0, dw), sw.subarray(Kw, xw.offset))
      }
      ensureCapacity(ww, dw) {
        if (dw + Xs.BUFFER_SIZE <= ww.byteLength) return ww;
        const xw = Math.ceil((dw + Xs.BUFFER_SIZE) / Xs.BUFFER_SIZE) * Xs.BUFFER_SIZE,
          sw = new Uint8Array(xw);
        return sw.set(ww.subarray(0, dw)), ww === this.sharedBuffer && (this.sharedBuffer = sw), sw
      }
      encodeView(ww, dw, xw) {
        let sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer,
          ow = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const vw = xw.offset;
        this._emitStreamPriority(ww);
        for (const Ww of ww.changes.keys()) {
          const dw = ww.changes.get(Ww),
            ow = this.root.changeTrees[Ww];
          if (void 0 === ow) {
            ww.changes.delete(Ww);
            continue
          }
          if (0 === dw.size) continue;
          const vw = ow.encDescriptor,
            Sw = vw.encoder,
            Cw = vw.metadata,
            Hw = ow.ref,
            mw = ow.refTarget;
          sw = this.ensureCapacity(sw, xw.offset), sw[xw.offset++] = 255, xd.number(sw, Hw[Ow], xw);
          for (const [Ww, Dw] of dw) {
            let dw;
            if (-1 === Ww) {
              const ww = mw.tmpItems,
                dw = mw.deletedIndexes;
              for (let vw = 0; vw < ww.length; vw++) void 0 !== ww[vw] && !0 !== dw[vw] && Sw(this, sw, ow, vw, Kw.ADD, xw, !1, !0, Cw);
              continue
            }
            if ("number" === typeof Ww) dw = Ww;
            else {
              const xw = Ww.indexInParent(Hw);
              if (void 0 === xw) continue;
              if (dw = xw, Dw === Kw.ADD && ow.getChange(dw) === Kw.DELETE) {
                ww.changes.delete(Ww.ref[Ow]);
                continue
              }
            }
            Sw(this, sw, ow, dw, void 0 !== mw[bw](dw) && Dw || Kw.DELETE, xw, !1, !0, Cw)
          }
        }
        return ww.changes.clear(), sw = this.encode(xw, ww, sw), ow ? Zs(sw.subarray(0, dw), sw.subarray(vw, xw.offset)) : sw.subarray(vw, xw.offset)
      }
      encodeUnreliableView(ww, dw, xw) {
        let sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const Kw = xw.offset;
        return sw = this.encodeUnreliable(xw, ww, sw, Kw), Zs(sw.subarray(0, dw), sw.subarray(Kw, xw.offset))
      }
      _emitStreamBroadcast(ww, dw) {
        const xw = this.root.streamTrees;
        for (const sw of xw) {
          const xw = sw,
            ow = xw[Yw],
            vw = xw[Ow];
          if (void 0 === vw) continue;
          const Ww = xw._stream,
            Sw = Ww.broadcastDeletes,
            Cw = Ww.broadcastPending,
            Hw = Ww.sentBroadcast,
            mw = Sw.size > 0,
            Dw = Cw.size > 0,
            tw = ow.encDescriptor,
            Mw = tw.encoder,
            nw = tw.metadata;
          if (mw || Dw) {
            if (ww[dw.offset++] = 255, xd.number(ww, vw, dw), mw) {
              for (const xw of Sw) Mw(this, ww, ow, xw, Kw.DELETE, dw, !1, !1, nw);
              Sw.clear()
            }
            const sw = Ww.maxPerTick,
              Dw = [];
            let tw = 0;
            const Vw = [];
            for (const vw of Cw) {
              if (tw >= sw) break;
              const Ow = xw[bw](vw);
              void 0 !== Ow ? (Mw(this, ww, ow, vw, Kw.ADD, dw, !1, !1, nw), Hw.add(vw), Dw.push(Ow), Vw.push(vw), tw++) : Vw.push(vw)
            }
            for (const ww of Vw) Cw.delete(ww);
            for (const xw of Dw) {
              const sw = xw[Yw];
              if (void 0 === sw) continue;
              const ow = xw[Ow];
              if (void 0 === ow) continue;
              ww[dw.offset++] = 255, xd.number(ww, ow, dw);
              const vw = sw.encDescriptor,
                Ww = vw.encoder,
                Sw = vw.metadata;
              sw.forEachLive((xw => {
                Bd.hasUnreliableAtIndex(Sw, xw) || Ww(this, ww, sw, xw, Kw.ADD, dw, !1, !1, Sw)
              }))
            }
          }
          for (const sw of Hw) {
            const Kw = xw[bw](sw);
            if (void 0 === Kw) continue;
            const ow = Kw[Yw];
            if (void 0 === ow || !ow.has()) continue;
            const vw = Kw[Ow];
            if (void 0 === vw) continue;
            ww[dw.offset++] = 255, xd.number(ww, vw, dw);
            const Ww = ow.encDescriptor,
              Sw = Ww.encoder,
              Cw = Ww.metadata;
            ow.forEach(((xw, sw) => {
              xw < 0 || Bd.hasUnreliableAtIndex(Cw, xw) || Sw(this, ww, ow, xw, sw, dw, !1, !1, Cw)
            }))
          }
        }
      }
      _emitStreamPriority(ww) {
        const dw = this.root.streamTrees;
        if (0 === dw.size) return;
        const xw = ww.id;
        for (const sw of dw) {
          const dw = sw,
            ow = dw._stream,
            vw = ow.pendingByView.get(xw);
          if (void 0 === vw || 0 === vw.size) continue;
          const Ww = ow.priorityByView?.get(xw),
            Sw = void 0 !== Ww,
            Cw = ow.priority,
            Hw = ow.maxPerTick,
            mw = [],
            Dw = [];
          if (Sw || void 0 !== Cw) {
            const xw = [],
              sw = [];
            let Kw = 0;
            for (const ow of vw) {
              const vw = dw[bw](ow);
              if (void 0 === vw) {
                Dw.push(ow);
                continue
              }
              const Ow = Sw ? Ww(vw) : Cw(ww, vw);
              if (Kw < Hw) {
                let ww = Kw++;
                for (; ww > 0 && sw[ww - 1] < Ow;) sw[ww] = sw[ww - 1], xw[ww] = xw[ww - 1], ww--;
                sw[ww] = Ow, xw[ww] = ow
              } else if (Ow > sw[Hw - 1]) {
                let ww = Hw - 1;
                for (; ww > 0 && sw[ww - 1] < Ow;) sw[ww] = sw[ww - 1], xw[ww] = xw[ww - 1], ww--;
                sw[ww] = Ow, xw[ww] = ow
              }
            }
            for (let ww = 0; ww < Kw; ww++) mw.push(xw[ww])
          } else
            for (const ww of vw) {
              if (mw.length >= Hw) break;
              mw.push(ww)
            }
          for (const ww of Dw) vw.delete(ww);
          const tw = mw.length;
          let Mw = ow.sentByView.get(xw);
          void 0 === Mw && (Mw = new Set, ow.sentByView.set(xw, Mw));
          for (let xw = 0; xw < tw; xw++) {
            const sw = mw[xw],
              ow = dw[bw](sw);
            if (void 0 === ow) {
              vw.delete(sw);
              continue
            }
            ww._addImmediate(ow);
            const Ww = ow[Yw];
            if (void 0 !== Ww) {
              const dw = ow[Ow];
              let xw = ww.changes.get(dw);
              void 0 === xw && (xw = new Map, ww.changes.set(dw, xw));
              const sw = Ww.metadata;
              Ww.forEachLive((ww => {
                Bd.hasUnreliableAtIndex(sw, ww) || xw.set(ww, Kw.ADD)
              }))
            }
            vw.delete(sw), Mw.add(sw)
          }
        }
      }
      discardChanges() {
        const ww = this.root.changes;
        let dw = ww.next;
        const xw = this.root;
        for (; dw;) {
          const ww = dw.next;
          dw.changeTree.endEncode(), xw.releaseNode(dw), dw = ww
        }
        ww.next = void 0, ww.tail = void 0
      }
      discardUnreliableChanges() {
        const ww = this.root.unreliableChanges;
        let dw = ww.next;
        const xw = this.root;
        for (; dw;) {
          const ww = dw.next;
          dw.changeTree.endEncodeUnreliable(), xw.releaseNode(dw), dw = ww
        }
        ww.next = void 0, ww.tail = void 0
      }
      tryEncodeTypeId(ww, dw, xw, sw) {
        const Kw = this.context.getTypeId(dw),
          ow = this.context.getTypeId(xw);
        void 0 !== ow ? Kw !== ow && (ww[sw.offset++] = 213, xd.number(ww, ow, sw)) : console.warn(`@colyseus/schema WARNING: Class "${xw.name}" is not registered on TypeRegistry - Please either tag the class with @entity or define a @type() field.`)
      }
      get hasChanges() {
        return void 0 !== this.root.changes.next || this._hasStreamBacklog()
      }
      get _isStreamBroadcastMode() {
        return 0 === this.root.activeViews.size && this.root.streamTrees.size > 0
      }
      _hasStreamBacklog() {
        const ww = this.root;
        if (0 === ww.streamTrees.size) return !1;
        const dw = 0 === ww.activeViews.size;
        for (const xw of ww.streamTrees)
          if (dw ? Ad(xw) : Ud(xw, ww)) return !0;
        return !1
      }
      get hasUnreliableChanges() {
        return void 0 !== this.root.unreliableChanges.next
      }
    }
    class Bs extends Error {
      constructor(ww) {
        super(ww), this.name = "DecodingWarning"
      }
    }
    const Ls = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class gs {
      refs = new Map;
      refCount = {};
      deletedRefs = new Set;
      callbacks = {};
      nextUniqueId = 0;
      getNextUniqueId() {
        return this.nextUniqueId++
      }
      addRef(ww, dw) {
        let xw = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.refs.set(ww, dw), void 0 === dw[Ow] ? (Ls.value = ww, Object.defineProperty(dw, Ow, Ls)) : dw[Ow] !== ww && (dw[Ow] = ww), xw && (this.refCount[ww] = (this.refCount[ww] || 0) + 1), this.deletedRefs.has(ww) && this.deletedRefs.delete(ww)
      }
      removeRef(ww) {
        const dw = this.refCount[ww];
        if (void 0 !== dw)
          if (0 !== dw)(this.refCount[ww] = dw - 1) <= 0 && this.deletedRefs.add(ww);
          else try {
            const dw = this.refs.get(ww);
            throw new Bs(`trying to remove refId '${ww}' with 0 refCount (${dw.constructor.name}: ${JSON.stringify(dw)})`)
          } catch (HK) {
            console.warn(HK)
          } else try {
            throw new Bs("trying to remove refId that doesn't exist: " + ww)
          } catch (HK) {
            console.warn(HK)
          }
      }
      clearRefs() {
        this.refs.clear(), this.deletedRefs.clear(), this.callbacks = {}, this.refCount = {}
      }
      garbageCollectDeletedRefs() {
        this.deletedRefs.forEach((ww => {
          if (this.refCount[ww] > 0) return;
          const dw = this.refs.get(ww),
            xw = dw.constructor[Symbol.metadata];
          if (null != xw)
            for (const sw in xw) {
              const ww = dw[xw[sw].name];
              if ("object" === typeof ww && ww) {
                const dw = ww[Ow];
                void 0 === dw || this.deletedRefs.has(dw) || this.removeRef(dw)
              }
            } else "function" === typeof dw[tw] && Array.from(dw.values()).forEach((ww => {
              const dw = ww[Ow];
              void 0 === dw || this.deletedRefs.has(dw) || this.removeRef(dw)
            }));
          this.refs.delete(ww), delete this.refCount[ww], delete this.callbacks[ww]
        })), this.deletedRefs.clear()
      }
      addCallback(ww, dw, xw) {
        if (void 0 === ww) {
          const ww = "number" === typeof dw ? Kw[dw] : dw;
          throw new Error(`Can't addCallback on '${ww}' (refId is undefined)`)
        }
        return this.callbacks[ww] || (this.callbacks[ww] = {}), this.callbacks[ww][dw] || (this.callbacks[ww][dw] = []), this.callbacks[ww][dw].push(xw), () => this.removeCallback(ww, dw, xw)
      }
      removeCallback(ww, dw, xw) {
        const sw = this.callbacks?.[ww]?.[dw]?.indexOf(xw);
        void 0 !== sw && -1 !== sw && us(this.callbacks[ww][dw], sw)
      }
    }
    class wK {
      context;
      state;
      root;
      currentRefId = 0;
      Yq;
      resyncVisited = null;
      resyncDamaged = !1;
      constructor(ww, dw) {
        this.setState(ww), this.context = dw || new Rd(ww.constructor)
      }
      setState(ww) {
        this.state = ww, this.root = new gs, this.root.addRef(0, ww)
      }
      decode(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            offset: 0
          },
          xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.state;
        const Kw = void 0 !== this.Yq ? [] : null,
          ow = this.root,
          vw = ww.byteLength;
        let Ow = xw.constructor[Cw];
        for (this.currentRefId = 0; dw.offset < vw;) {
          if (ww[dw.offset] == sw) {
            dw.offset++, xw[Iw]?.();
            const sw = Vd.number(ww, dw),
              Kw = ow.refs.get(sw);
            Kw ? (xw = Kw, Ow = xw.constructor[Cw], this.currentRefId = sw) : (console.error(`"refId" not found: ${sw}`, {
              previousRef: xw,
              previousRefId: this.currentRefId
            }), console.warn("Please report this issue to the developers."), this.skipCurrentStructure(ww, dw, vw));
            continue
          } - 1 !== Ow(this, ww, dw, xw, Kw) || (console.warn("@colyseus/schema: definition mismatch"), this.skipCurrentStructure(ww, dw, vw))
        }
        return xw[Iw]?.(), null !== this.resyncVisited && function(ww, dw) {
          ww.resyncDamaged ? console.warn("@colyseus/schema: resync sweep skipped \u2014 parts of the payload could not be decoded. Stale entries may persist until the next resync.") : Rx(ww, ww.state, new Set, dw)
        }(this, Kw), null !== Kw && this.Yq?.(Kw), ow.garbageCollectDeletedRefs(), Kw
      }
      decodeResync(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          offset: 0
        };
        this.resyncVisited = new Map, this.resyncDamaged = !1;
        try {
          return this.decode(ww, dw)
        } finally {
          this.resyncVisited = null
        }
      }
      skipCurrentStructure(ww, dw, xw) {
        null !== this.resyncVisited && (this.resyncDamaged = !0);
        const Kw = {
          offset: dw.offset
        };
        for (; dw.offset < xw && (ww[dw.offset] !== sw || (Kw.offset = dw.offset + 1, !this.root.refs.has(Vd.number(ww, Kw))));) dw.offset++
      }
      getInstanceType(ww, dw, xw) {
        let sw;
        if (213 === ww[dw.offset]) {
          dw.offset++;
          const xw = Vd.number(ww, dw);
          sw = this.context.get(xw)
        }
        return sw || xw
      }
      createInstanceOfType(ww) {
        return ww.initializeForDecoder()
      }
      removeChildRefs(ww, dw) {
        const xw = "string" !== typeof ww[tw],
          sw = ww[Ow];
        ww.forEach(((ow, vw) => {
          dw?.push({
            ref: ww,
            refId: sw,
            op: Kw.DELETE,
            field: vw,
            value: void 0,
            previousValue: ow
          }), xw && this.root.removeRef(ow[Ow])
        }))
      }
    }
    const dK = Us({
        min: ts.float64(),
        max: ts.float64(),
        bits: ts.uint8(),
        mode: ts.uint8()
      }, "QuantizedDescriptor"),
      xK = Us({
        name: ts.string(),
        type: ts.string(),
        referencedType: ts.number(),
        childPrimitive: ts.string(),
        quantized: ts.ref(dK).optional()
      }, "ReflectionField"),
      sK = Us({
        id: ts.number(),
        extendsId: ts.number(),
        fields: ts.array(xK)
      }, "ReflectionType"),
      KK = Us({
        types: ts.array(sK),
        rootType: ts.number()
      }, "Reflection");

    function oK(ww) {
      const dw = ww.root,
        xw = dw.callbacks,
        sw = new WeakMap;
      let ow;

      function vw(ww, xw) {
        let Sw = xw.instance?.constructor[Symbol.metadata] || ww,
          Cw = xw.instance && "function" === typeof xw.instance.forEach || ww && !As.is(ww);
        if (Sw && !Cw) {
          const ww = function(ww, Kw, vw, Ww) {
            return Ww && void 0 !== xw.instance[Kw] && !sw.has(ow) && vw(xw.instance[Kw], void 0), dw.addCallback(ww[Ow], Kw, vw)
          };
          return new Proxy({
            listen: function(dw, Kw) {
              let vw = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
              if (xw.instance) return ww(xw.instance, dw, Kw, vw);
              {
                let Ow = () => {};
                return xw.onInstanceAvailable(((xw, Ww) => {
                  Ow = ww(xw, dw, Kw, vw && Ww && !sw.has(ow))
                })), () => Ow()
              }
            },
            onChange: function(ww) {
              return dw.addCallback(xw.instance[Ow], Kw.REPLACE, ww)
            },
            bindTo: function(ww, sw) {
              return sw || (sw = Object.keys(Sw).map((ww => Sw[ww].name))), dw.addCallback(xw.instance[Ow], Kw.REPLACE, (() => {
                sw.forEach((dw => ww[dw] = xw.instance[dw]))
              }))
            }
          }, {
            get(ww, dw) {
              const sw = Sw[Sw[dw]];
              if (sw) {
                const ww = xw.instance?.[dw],
                  Kw = sw => {
                    const Kw = Ww(xw.instance).listen(dw, ((ww, dw) => {
                      sw(ww, !1), Kw?.()
                    }), !1);
                    void 0 !== ww?.[Ow] && sw(ww, !0)
                  };
                return vw(sw.type, {
                  instance: void 0 !== ww?.[Ow] && ww,
                  parentInstance: xw.instance,
                  onInstanceAvailable: Kw
                })
              }
              return ww[dw]
            },
            has: (ww, dw) => void 0 !== Sw[dw],
            set(ww, dw, xw) {
              throw new Error("not allowed")
            },
            deleteProperty(ww, dw) {
              throw new Error("not allowed")
            }
          })
        } {
          const ww = function(ww, xw, vw) {
              return vw && ww.forEach(((ww, dw) => xw(ww, dw))), dw.addCallback(ww[Ow], Kw.ADD, ((ww, dw) => {
                sw.set(xw, !0), ow = xw, xw(ww, dw), sw.delete(xw), ow = void 0
              }))
            },
            vw = function(ww, xw) {
              return dw.addCallback(ww[Ow], Kw.DELETE, xw)
            },
            Ww = function(ww, xw) {
              return dw.addCallback(ww[Ow], Kw.REPLACE, xw)
            };
          return new Proxy({
            gJ: function(dw) {
              let Kw = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
              if (xw.instance) return ww(xw.instance, dw, Kw && !sw.has(ow));
              if (xw.onInstanceAvailable) {
                let vw = () => {};
                return xw.onInstanceAvailable(((xw, Ow) => {
                  vw = ww(xw, dw, Kw && Ow && !sw.has(ow))
                })), () => vw()
              }
            },
            eT: function(ww) {
              if (xw.instance) return vw(xw.instance, ww);
              if (xw.onInstanceAvailable) {
                let dw = () => {};
                return xw.onInstanceAvailable((xw => {
                  dw = vw(xw, ww)
                })), () => dw()
              }
            },
            onChange: function(ww) {
              if (xw.instance) return Ww(xw.instance, ww);
              if (xw.onInstanceAvailable) {
                let dw = () => {};
                return xw.onInstanceAvailable((xw => {
                  dw = Ww(xw, ww)
                })), () => dw()
              }
            }
          }, {
            get(ww, dw) {
              if (!ww[dw]) throw new Error(`Can't access '${dw}' through callback proxy. access the instance directly.`);
              return ww[dw]
            },
            has: (ww, dw) => void 0 !== ww[dw],
            set(ww, dw, xw) {
              throw new Error("not allowed")
            },
            deleteProperty(ww, dw) {
              throw new Error("not allowed")
            }
          })
        }
      }

      function Ww(ww) {
        return vw(void 0, {
          instance: ww
        })
      }
      return ww.Yq = function(ww) {
        const dw = new Set;
        for (let sw = 0, ow = ww.length; sw < ow; sw++) {
          const ow = ww[sw],
            vw = ow.refId,
            Ww = ow.ref,
            Sw = xw[vw];
          if (Sw) {
            if ((ow.op & Kw.DELETE) === Kw.DELETE && As.isSchema(ow.previousValue)) {
              const ww = xw[ow.previousValue[Ow]]?.[Kw.DELETE];
              for (let dw = ww?.length - 1; dw >= 0; dw--) ww[dw]()
            }
            if (As.isSchema(Ww)) {
              if (!dw.has(vw)) {
                const ww = Sw?.[Kw.REPLACE];
                for (let dw = ww?.length - 1; dw >= 0; dw--) ww[dw]()
              }
              if (Sw.hasOwnProperty(ow.field)) {
                const ww = Sw[ow.field];
                for (let dw = ww?.length - 1; dw >= 0; dw--) ww[dw](ow.value, ow.previousValue)
              }
            } else {
              if ((ow.op & Kw.DELETE) === Kw.DELETE) {
                if (void 0 !== ow.previousValue) {
                  const ww = Sw[Kw.DELETE];
                  for (let dw = ww?.length - 1; dw >= 0; dw--) ww[dw](ow.previousValue, ow.dynamicIndex ?? ow.field)
                }
                if ((ow.op & Kw.ADD) === Kw.ADD) {
                  const ww = Sw[Kw.ADD];
                  for (let dw = ww?.length - 1; dw >= 0; dw--) ww[dw](ow.value, ow.dynamicIndex ?? ow.field)
                }
              } else if ((ow.op & Kw.ADD) === Kw.ADD && ow.previousValue !== ow.value) {
                const ww = Sw[Kw.ADD];
                for (let dw = ww?.length - 1; dw >= 0; dw--) ww[dw](ow.value, ow.dynamicIndex ?? ow.field)
              }
              if (ow.value !== ow.previousValue && (void 0 !== ow.value || void 0 !== ow.previousValue)) {
                const ww = Sw[Kw.REPLACE];
                for (let dw = ww?.length - 1; dw >= 0; dw--) ww[dw](ow.value, ow.dynamicIndex ?? ow.field)
              }
            }
            dw.add(vw)
          }
        }
      }, Ww
    }

    function vK(ww, dw) {
      ww.Yq = dw
    }
    KK.encode = function(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        offset: 0
      };
      const xw = ww.context,
        sw = new KK,
        Kw = new Xs(sw),
        ow = xw.schemas.get(ww.state.constructor);
      ow > 0 && (sw.rootType = ow);
      const vw = new Set,
        Ow = {},
        Ww = ww => {
          if (void 0 === ww.extendsId || vw.has(ww.extendsId)) {
            vw.add(ww.id), sw.types.push(ww);
            const dw = Ow[ww.id];
            void 0 !== dw && (delete Ow[ww.id], dw.forEach((ww => Ww(ww))))
          } else void 0 === Ow[ww.extendsId] && (Ow[ww.extendsId] = []), Ow[ww.extendsId].push(ww)
        };
      xw.schemas.forEach(((ww, dw) => {
        const sw = new sK;
        sw.id = Number(ww);
        const Kw = Object.getPrototypeOf(dw);
        Kw !== As && (sw.extendsId = xw.schemas.get(Kw));
        const ow = dw[Symbol.metadata];
        if (ow !== Kw[Symbol.metadata]) {
          const ww = ow[Jw] ?? -1;
          for (let dw = 0; dw <= ww; dw++) {
            const ww = ow[dw];
            if (void 0 === ww) continue;
            const Kw = ww.name;
            if (!Object.prototype.hasOwnProperty.call(ow, Kw)) continue;
            const vw = new xK;
            let Ow;
            if (vw.name = Kw, "string" === typeof ww.type) Ow = ww.type;
            else if (rd(ww.type)) {
              const dw = ww.type.quantized;
              Ow = "quantized";
              const xw = new dK;
              xw.min = dw.min, xw.max = dw.max, xw.bits = dw.bits, xw.mode = dw.wrap ? 1 : 0, vw.quantized = xw
            } else {
              let dw;
              As.is(ww.type) ? (Ow = "ref", dw = ww.type) : (Ow = Object.keys(ww.type)[0], "string" === typeof ww.type[Ow] ? vw.childPrimitive = ww.type[Ow] : dw = ww.type[Ow]), vw.referencedType = dw ? xw.getTypeId(dw) : -1
            }
            vw.type = Ow, sw.fields.push(vw)
          }
        }
        Ww(sw)
      }));
      for (const Sw in Ow) Ow[Sw].forEach((ww => sw.types.push(ww)));
      return Kw.encodeAll(dw).slice(0, dw.offset)
    }, KK.decode = function(ww, dw) {
      const xw = new KK;
      new wK(xw).decode(ww, dw);
      const sw = new Rd;
      xw.types.forEach((ww => {
        const dw = sw.get(ww.extendsId) ?? As,
          xw = class extends dw {};
        Rd.register(xw), sw.add(xw, ww.id)
      }), {});
      xw.types.forEach((ww => {
        const dw = sw.get(ww.id),
          Kw = Bd.initialize(dw),
          ow = [];
        let vw = ww;
        do {
          ow.push(vw), vw = xw.types.find((ww => ww.id === vw.extendsId))
        } while (vw);
        let Ow = 0;
        ow.reverse().forEach((ww => {
          ((ww, dw, xw) => {
            dw.fields.forEach(((dw, Kw) => {
              const ow = xw + Kw;
              if (void 0 !== dw.quantized) {
                const xw = dw.quantized;
                Bd.addField(ww, ow, dw.name, {
                  quantized: ud({
                    min: xw.min,
                    max: xw.max,
                    bits: xw.bits,
                    mode: 1 === xw.mode ? "wrap" : "clamp"
                  })
                })
              } else if (void 0 !== dw.referencedType) {
                const xw = dw.type,
                  Kw = sw.get(dw.referencedType) ?? dw.childPrimitive;
                "ref" === xw ? Bd.addField(ww, ow, dw.name, Kw) : Bd.addField(ww, ow, dw.name, {
                  [xw]: Kw
                })
              } else Bd.addField(ww, ow, dw.name, dw.type)
            }))
          })(Kw, ww, Ow), Ow += ww.fields.length
        }))
      }));
      const Kw = new(sw.get(xw.rootType || 0));
      return new wK(Kw, sw)
    }, KK.makeEncodable = function(ww) {
      const dw = ww[Symbol.metadata];
      if (!dw) return ww;
      const xw = dw[Jw];
      if (void 0 === xw) return ww;
      for (let sw = 0; sw <= xw; sw++) {
        const xw = dw[sw];
        xw && Bd.defineField(ww, dw, sw, xw.name, xw.type)
      }
      return Object.prototype.hasOwnProperty.call(ww, Ew) && delete ww[Ew], ww
    };
    class OK {
      yb;
      uniqueRefIds = new Set;
      isTriggering = !1;
      constructor(ww) {
        this.yb = ww, this.yb.Yq = this.Yq.bind(this)
      }
      get callbacks() {
        return this.yb.root.callbacks
      }
      get state() {
        return this.yb.state
      }
      addCallback(ww, dw, xw) {
        return this.yb.root.addCallback(ww, dw, xw)
      }
      addCallbackOrWaitCollectionAvailable(ww, dw, xw, sw) {
        let ow = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          vw = () => {};
        const Ww = () => vw(),
          Sw = ww[dw];
        if (Sw && void 0 !== Sw[Ow]) return ow = ow && !1 === this.isTriggering, xw === Kw.ADD && ow && Sw.forEach(((ww, dw) => {
          sw(ww, dw)
        })), this.addCallback(Sw[Ow], xw, sw);
        {
          let Kw;
          return Kw = this.addCallback(ww[Ow], dw, ((ww, dw) => {
            null !== ww && void 0 !== ww && (Kw(), vw = this.addCallback(ww[Ow], xw, sw))
          })), vw = Kw, Ww
        }
      }
      listen() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.listenInstance(this.state, arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2]) : this.listenInstance(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2], arguments.length <= 3 ? void 0 : arguments[3])
      }
      listenInstance(ww, dw, xw) {
        let sw = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        sw = sw && !1 === this.isTriggering;
        const Kw = ww[dw];
        return sw && null !== Kw && void 0 !== Kw && xw(Kw, void 0), this.addCallback(ww[Ow], dw, xw)
      }
      onChange() {
        if (2 === arguments.length && "string" !== typeof(arguments.length <= 0 ? void 0 : arguments[0])) {
          const ww = arguments.length <= 0 ? void 0 : arguments[0],
            dw = arguments.length <= 1 ? void 0 : arguments[1];
          return this.addCallback(ww[Ow], Kw.REPLACE, dw)
        }
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], Kw.REPLACE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], Kw.REPLACE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      gJ() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], Kw.ADD, arguments.length <= 1 ? void 0 : arguments[1], !1 !== (arguments.length <= 2 ? void 0 : arguments[2])) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], Kw.ADD, arguments.length <= 2 ? void 0 : arguments[2], !1 !== (arguments.length <= 3 ? void 0 : arguments[3]))
      }
      eT() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], Kw.DELETE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], Kw.DELETE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      bindTo(ww, dw, xw) {
        let sw = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const ow = ww.constructor[Symbol.metadata];
        xw || (xw = Object.keys(ow).filter((ww => !isNaN(Number(ww)))).map((ww => ow[ww].name)));
        const vw = () => {
          for (const sw of xw) {
            const xw = ww[sw];
            void 0 !== xw && (dw[sw] = xw)
          }
        };
        return sw && vw(), this.addCallback(ww[Ow], Kw.REPLACE, vw)
      }
      Yq(ww) {
        this.uniqueRefIds.clear(), this.isTriggering = !0;
        for (let dw = 0, xw = ww.length; dw < xw; dw++) {
          const xw = ww[dw],
            sw = xw.refId,
            ow = xw.ref,
            vw = this.callbacks[sw];
          if (vw) {
            if ((xw.op & Kw.DELETE) === Kw.DELETE && As.isSchema(xw.previousValue)) {
              const ww = xw.previousValue[Ow],
                dw = this.callbacks[ww]?.[Kw.DELETE];
              if (dw)
                for (let xw = dw.length - 1; xw >= 0; xw--) try {
                  dw[xw]()
                } catch (HK) {
                  console.error(HK)
                }
            }
            if (As.isSchema(ow)) {
              if (!this.uniqueRefIds.has(sw)) {
                const ww = vw[Kw.REPLACE];
                if (ww)
                  for (let dw = ww.length - 1; dw >= 0; dw--) try {
                    ww[dw]()
                  } catch (HK) {
                    console.error(HK)
                  }
              }
              const ww = vw[xw.field];
              if (ww)
                for (let dw = ww.length - 1; dw >= 0; dw--) try {
                  ww[dw](xw.value, xw.previousValue)
                } catch (HK) {
                  console.error(HK)
                }
            } else {
              const ww = xw.dynamicIndex ?? xw.field;
              if ((xw.op & Kw.DELETE) === Kw.DELETE) {
                if (void 0 !== xw.previousValue) {
                  const dw = vw[Kw.DELETE];
                  if (dw)
                    for (let sw = dw.length - 1; sw >= 0; sw--) try {
                      dw[sw](xw.previousValue, ww)
                    } catch (HK) {
                      console.error(HK)
                    }
                }
                if ((xw.op & Kw.ADD) === Kw.ADD) {
                  const dw = vw[Kw.ADD];
                  if (dw)
                    for (let sw = dw.length - 1; sw >= 0; sw--) try {
                      dw[sw](xw.value, ww)
                    } catch (HK) {
                      console.error(HK)
                    }
                }
              } else if ((xw.op & Kw.ADD) === Kw.ADD && xw.previousValue !== xw.value) {
                const dw = vw[Kw.ADD];
                if (dw)
                  for (let sw = dw.length - 1; sw >= 0; sw--) try {
                    dw[sw](xw.value, ww)
                  } catch (HK) {
                    console.error(HK)
                  }
              }
              if (xw.value !== xw.previousValue) {
                const dw = vw[Kw.REPLACE];
                if (dw)
                  for (let sw = dw.length - 1; sw >= 0; sw--) try {
                    dw[sw](ww, xw.value)
                  } catch (HK) {
                    console.error(HK)
                  }
              }
            }
            this.uniqueRefIds.add(sw)
          }
        }
        this.isTriggering = !1
      }
    }
    const WK = {
      get(ww) {
        if (ww instanceof wK) return new OK(ww);
        if ("yb" in ww.rY) return new OK(ww.rY.yb);
        throw new Error("Invalid room or decoder")
      },
      getLegacy(ww) {
        if (ww instanceof wK) return oK(ww);
        if ("yb" in ww.rY) return oK(ww.rY.yb);
        throw new Error("Invalid room or decoder")
      },
      getRawChanges: (ww, dw) => vK(ww, dw)
    };
    class SK {
      _free = [];
      _factory;
      _maxSize;
      constructor(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._factory = ww, this._maxSize = dw.maxSize ?? 1 / 0;
        const xw = dw.preallocate ?? 0;
        for (let sw = 0; sw < xw; sw++) this._free.push(ww())
      }
      acquire() {
        return this._free.length > 0 ? this._free.pop() : this._factory()
      }
      release(ww) {
        As.reset(ww), this._free.length < this._maxSize && this._free.push(ww)
      }
      get size() {
        return this._free.length
      }
    }

    function CK(ww) {
      return new SK((() => new ww), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
    }
    Pd("map", {
      constructor: Os
    }), Pd("array", {
      constructor: os
    }), Pd("set", {
      constructor: Ss
    }), Pd("collection", {
      constructor: Ws
    })
  },
  13978: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      __addDisposableResource: () => qw,
      __assign: () => ow,
      __asyncDelegator: () => fw,
      __asyncGenerator: () => Ew,
      __asyncValues: () => Jw,
      __await: () => yw,
      __awaiter: () => Dw,
      __classPrivateFieldGet: () => Aw,
      __classPrivateFieldIn: () => hw,
      __classPrivateFieldSet: () => jw,
      __createBinding: () => tw,
      __decorate: () => Ow,
      __disposeResources: () => rw,
      __esDecorate: () => Sw,
      __exportStar: () => Mw,
      __extends: () => Kw,
      __generator: () => Yw,
      __importDefault: () => aw,
      __importStar: () => iw,
      __makeTemplateObject: () => pw,
      __metadata: () => mw,
      __param: () => Ww,
      __propKey: () => Hw,
      __read: () => Vw,
      __rest: () => vw,
      __rewriteRelativeImportExtension: () => lw,
      __runInitializers: () => Cw,
      __setFunctionName: () => bw,
      __spread: () => Iw,
      __spreadArray: () => Pw,
      __spreadArrays: () => Nw,
      __values: () => nw,
      default: () => kw
    });
    var sw = function(ww, dw) {
      return sw = Object.setPrototypeOf || {
        __proto__: []
      }
      instanceof Array && function(ww, dw) {
        ww.__proto__ = dw
      } || function(ww, dw) {
        for (var xw in dw) Object.prototype.hasOwnProperty.call(dw, xw) && (ww[xw] = dw[xw])
      }, sw(ww, dw)
    };

    function Kw(ww, dw) {
      if ("function" !== typeof dw && null !== dw) throw new TypeError("Class extends value " + String(dw) + " is not a constructor or null");

      function xw() {
        this.constructor = ww
      }
      sw(ww, dw), ww.prototype = null === dw ? Object.create(dw) : (xw.prototype = dw.prototype, new xw)
    }
    var ow = function() {
      return ow = Object.assign || function(ww) {
        for (var dw, xw = 1, sw = arguments.length; xw < sw; xw++)
          for (var Kw in dw = arguments[xw]) Object.prototype.hasOwnProperty.call(dw, Kw) && (ww[Kw] = dw[Kw]);
        return ww
      }, ow.apply(this, arguments)
    };

    function vw(ww, dw) {
      var xw = {};
      for (var sw in ww) Object.prototype.hasOwnProperty.call(ww, sw) && dw.indexOf(sw) < 0 && (xw[sw] = ww[sw]);
      if (null != ww && "function" === typeof Object.getOwnPropertySymbols) {
        var Kw = 0;
        for (sw = Object.getOwnPropertySymbols(ww); Kw < sw.length; Kw++) dw.indexOf(sw[Kw]) < 0 && Object.prototype.propertyIsEnumerable.call(ww, sw[Kw]) && (xw[sw[Kw]] = ww[sw[Kw]])
      }
      return xw
    }

    function Ow(ww, dw, xw, sw) {
      var Kw, ow = arguments.length,
        vw = ow < 3 ? dw : null === sw ? sw = Object.getOwnPropertyDescriptor(dw, xw) : sw;
      if ("object" === typeof Reflect && "function" === typeof Reflect.decorate) vw = Reflect.decorate(ww, dw, xw, sw);
      else
        for (var Ow = ww.length - 1; Ow >= 0; Ow--)(Kw = ww[Ow]) && (vw = (ow < 3 ? Kw(vw) : ow > 3 ? Kw(dw, xw, vw) : Kw(dw, xw)) || vw);
      return ow > 3 && vw && Object.defineProperty(dw, xw, vw), vw
    }

    function Ww(ww, dw) {
      return function(xw, sw) {
        dw(xw, sw, ww)
      }
    }

    function Sw(ww, dw, xw, sw, Kw, ow) {
      function vw(ww) {
        if (void 0 !== ww && "function" !== typeof ww) throw new TypeError("Function expected");
        return ww
      }
      for (var Ow, Ww = sw.kind, Sw = "getter" === Ww ? "get" : "setter" === Ww ? "set" : "value", Cw = !dw && ww ? sw.static ? ww : ww.prototype : null, Hw = dw || (Cw ? Object.getOwnPropertyDescriptor(Cw, sw.name) : {}), bw = !1, mw = xw.length - 1; mw >= 0; mw--) {
        var Dw = {};
        for (var Yw in sw) Dw[Yw] = "access" === Yw ? {} : sw[Yw];
        for (var Yw in sw.access) Dw.access[Yw] = sw.access[Yw];
        Dw.addInitializer = function(ww) {
          if (bw) throw new TypeError("Cannot add initializers after decoration has completed");
          ow.push(vw(ww || null))
        };
        var tw = (0, xw[mw])("accessor" === Ww ? {
          get: Hw.get,
          set: Hw.set
        } : Hw[Sw], Dw);
        if ("accessor" === Ww) {
          if (void 0 === tw) continue;
          if (null === tw || "object" !== typeof tw) throw new TypeError("Object expected");
          (Ow = vw(tw.get)) && (Hw.get = Ow), (Ow = vw(tw.set)) && (Hw.set = Ow), (Ow = vw(tw.init)) && Kw.unshift(Ow)
        } else(Ow = vw(tw)) && ("field" === Ww ? Kw.unshift(Ow) : Hw[Sw] = Ow)
      }
      Cw && Object.defineProperty(Cw, sw.name, Hw), bw = !0
    }

    function Cw(ww, dw, xw) {
      for (var sw = arguments.length > 2, Kw = 0; Kw < dw.length; Kw++) xw = sw ? dw[Kw].call(ww, xw) : dw[Kw].call(ww);
      return sw ? xw : void 0
    }

    function Hw(ww) {
      return "symbol" === typeof ww ? ww : "".concat(ww)
    }

    function bw(ww, dw, xw) {
      return "symbol" === typeof dw && (dw = dw.description ? "[".concat(dw.description, "]") : ""), Object.defineProperty(ww, "name", {
        configurable: !0,
        value: xw ? "".concat(xw, " ", dw) : dw
      })
    }

    function mw(ww, dw) {
      if ("object" === typeof Reflect && "function" === typeof Reflect.metadata) return Reflect.metadata(ww, dw)
    }

    function Dw(ww, dw, xw, sw) {
      return new(xw || (xw = Promise))((function(Kw, ow) {
        function vw(ww) {
          try {
            Ww(sw.next(ww))
          } catch (dw) {
            ow(dw)
          }
        }

        function Ow(ww) {
          try {
            Ww(sw.throw(ww))
          } catch (dw) {
            ow(dw)
          }
        }

        function Ww(ww) {
          var dw;
          ww.done ? Kw(ww.value) : (dw = ww.value, dw instanceof xw ? dw : new xw((function(ww) {
            ww(dw)
          }))).then(vw, Ow)
        }
        Ww((sw = sw.apply(ww, dw || [])).next())
      }))
    }

    function Yw(ww, dw) {
      var xw, sw, Kw, ow = {
          label: 0,
          sent: function() {
            if (1 & Kw[0]) throw Kw[1];
            return Kw[1]
          },
          trys: [],
          ops: []
        },
        vw = Object.create(("function" === typeof Iterator ? Iterator : Object).prototype);
      return vw.next = Ow(0), vw.throw = Ow(1), vw.return = Ow(2), "function" === typeof Symbol && (vw[Symbol.iterator] = function() {
        return this
      }), vw;

      function Ow(Ow) {
        return function(Ww) {
          return function(Ow) {
            if (xw) throw new TypeError("Generator is already executing.");
            for (; vw && (vw = 0, Ow[0] && (ow = 0)), ow;) try {
              if (xw = 1, sw && (Kw = 2 & Ow[0] ? sw.return : Ow[0] ? sw.throw || ((Kw = sw.return) && Kw.call(sw), 0) : sw.next) && !(Kw = Kw.call(sw, Ow[1])).done) return Kw;
              switch (sw = 0, Kw && (Ow = [2 & Ow[0], Kw.value]), Ow[0]) {
                case 0:
                case 1:
                  Kw = Ow;
                  break;
                case 4:
                  return ow.label++, {
                    value: Ow[1],
                    done: !1
                  };
                case 5:
                  ow.label++, sw = Ow[1], Ow = [0];
                  continue;
                case 7:
                  Ow = ow.ops.pop(), ow.trys.pop();
                  continue;
                default:
                  if (!(Kw = (Kw = ow.trys).length > 0 && Kw[Kw.length - 1]) && (6 === Ow[0] || 2 === Ow[0])) {
                    ow = 0;
                    continue
                  }
                  if (3 === Ow[0] && (!Kw || Ow[1] > Kw[0] && Ow[1] < Kw[3])) {
                    ow.label = Ow[1];
                    break
                  }
                  if (6 === Ow[0] && ow.label < Kw[1]) {
                    ow.label = Kw[1], Kw = Ow;
                    break
                  }
                  if (Kw && ow.label < Kw[2]) {
                    ow.label = Kw[2], ow.ops.push(Ow);
                    break
                  }
                  Kw[2] && ow.ops.pop(), ow.trys.pop();
                  continue
              }
              Ow = dw.call(ww, ow)
            } catch (Ww) {
              Ow = [6, Ww], sw = 0
            } finally {
              xw = Kw = 0
            }
            if (5 & Ow[0]) throw Ow[1];
            return {
              value: Ow[0] ? Ow[1] : void 0,
              done: !0
            }
          }([Ow, Ww])
        }
      }
    }
    var tw = Object.create ? function(ww, dw, xw, sw) {
      void 0 === sw && (sw = xw);
      var Kw = Object.getOwnPropertyDescriptor(dw, xw);
      Kw && !("get" in Kw ? !dw.__esModule : Kw.writable || Kw.configurable) || (Kw = {
        enumerable: !0,
        get: function() {
          return dw[xw]
        }
      }), Object.defineProperty(ww, sw, Kw)
    } : function(ww, dw, xw, sw) {
      void 0 === sw && (sw = xw), ww[sw] = dw[xw]
    };

    function Mw(ww, dw) {
      for (var xw in ww) "default" === xw || Object.prototype.hasOwnProperty.call(dw, xw) || tw(dw, ww, xw)
    }

    function nw(ww) {
      var dw = "function" === typeof Symbol && Symbol.iterator,
        xw = dw && ww[dw],
        sw = 0;
      if (xw) return xw.call(ww);
      if (ww && "number" === typeof ww.length) return {
        next: function() {
          return ww && sw >= ww.length && (ww = void 0), {
            value: ww && ww[sw++],
            done: !ww
          }
        }
      };
      throw new TypeError(dw ? "Object is not iterable." : "Symbol.iterator is not defined.")
    }

    function Vw(ww, dw) {
      var xw = "function" === typeof Symbol && ww[Symbol.iterator];
      if (!xw) return ww;
      var sw, Kw, ow = xw.call(ww),
        vw = [];
      try {
        for (;
          (void 0 === dw || dw-- > 0) && !(sw = ow.next()).done;) vw.push(sw.value)
      } catch (Ow) {
        Kw = {
          error: Ow
        }
      } finally {
        try {
          sw && !sw.done && (xw = ow.return) && xw.call(ow)
        } finally {
          if (Kw) throw Kw.error
        }
      }
      return vw
    }

    function Iw() {
      for (var ww = [], dw = 0; dw < arguments.length; dw++) ww = ww.concat(Vw(arguments[dw]));
      return ww
    }

    function Nw() {
      for (var ww = 0, dw = 0, xw = arguments.length; dw < xw; dw++) ww += arguments[dw].length;
      var sw = Array(ww),
        Kw = 0;
      for (dw = 0; dw < xw; dw++)
        for (var ow = arguments[dw], vw = 0, Ow = ow.length; vw < Ow; vw++, Kw++) sw[Kw] = ow[vw];
      return sw
    }

    function Pw(ww, dw, xw) {
      if (xw || 2 === arguments.length)
        for (var sw, Kw = 0, ow = dw.length; Kw < ow; Kw++) !sw && Kw in dw || (sw || (sw = Array.prototype.slice.call(dw, 0, Kw)), sw[Kw] = dw[Kw]);
      return ww.concat(sw || Array.prototype.slice.call(dw))
    }

    function yw(ww) {
      return this instanceof yw ? (this.v = ww, this) : new yw(ww)
    }

    function Ew(ww, dw, xw) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var sw, Kw = xw.apply(ww, dw || []),
        ow = [];
      return sw = Object.create(("function" === typeof AsyncIterator ? AsyncIterator : Object).prototype), vw("next"), vw("throw"), vw("return", (function(ww) {
        return function(dw) {
          return Promise.resolve(dw).then(ww, Sw)
        }
      })), sw[Symbol.asyncIterator] = function() {
        return this
      }, sw;

      function vw(ww, dw) {
        Kw[ww] && (sw[ww] = function(dw) {
          return new Promise((function(xw, sw) {
            ow.push([ww, dw, xw, sw]) > 1 || Ow(ww, dw)
          }))
        }, dw && (sw[ww] = dw(sw[ww])))
      }

      function Ow(ww, dw) {
        try {
          (xw = Kw[ww](dw)).value instanceof yw ? Promise.resolve(xw.value.v).then(Ww, Sw) : Cw(ow[0][2], xw)
        } catch (sw) {
          Cw(ow[0][3], sw)
        }
        var xw
      }

      function Ww(ww) {
        Ow("next", ww)
      }

      function Sw(ww) {
        Ow("throw", ww)
      }

      function Cw(ww, dw) {
        ww(dw), ow.shift(), ow.length && Ow(ow[0][0], ow[0][1])
      }
    }

    function fw(ww) {
      var dw, xw;
      return dw = {}, sw("next"), sw("throw", (function(ww) {
        throw ww
      })), sw("return"), dw[Symbol.iterator] = function() {
        return this
      }, dw;

      function sw(sw, Kw) {
        dw[sw] = ww[sw] ? function(dw) {
          return (xw = !xw) ? {
            value: yw(ww[sw](dw)),
            done: !1
          } : Kw ? Kw(dw) : dw
        } : Kw
      }
    }

    function Jw(ww) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var dw, xw = ww[Symbol.asyncIterator];
      return xw ? xw.call(ww) : (ww = nw(ww), dw = {}, sw("next"), sw("throw"), sw("return"), dw[Symbol.asyncIterator] = function() {
        return this
      }, dw);

      function sw(xw) {
        dw[xw] = ww[xw] && function(dw) {
          return new Promise((function(sw, Kw) {
            (function(ww, dw, xw, sw) {
              Promise.resolve(sw).then((function(dw) {
                ww({
                  value: dw,
                  done: xw
                })
              }), dw)
            })(sw, Kw, (dw = ww[xw](dw)).done, dw.value)
          }))
        }
      }
    }

    function pw(ww, dw) {
      return Object.defineProperty ? Object.defineProperty(ww, "raw", {
        value: dw
      }) : ww.raw = dw, ww
    }
    var Tw = Object.create ? function(ww, dw) {
        Object.defineProperty(ww, "default", {
          enumerable: !0,
          value: dw
        })
      } : function(ww, dw) {
        ww.default = dw
      },
      Uw = function(ww) {
        return Uw = Object.getOwnPropertyNames || function(ww) {
          var dw = [];
          for (var xw in ww) Object.prototype.hasOwnProperty.call(ww, xw) && (dw[dw.length] = xw);
          return dw
        }, Uw(ww)
      };

    function iw(ww) {
      if (ww && ww.__esModule) return ww;
      var dw = {};
      if (null != ww)
        for (var xw = Uw(ww), sw = 0; sw < xw.length; sw++) "default" !== xw[sw] && tw(dw, ww, xw[sw]);
      return Tw(dw, ww), dw
    }

    function aw(ww) {
      return ww && ww.__esModule ? ww : {
        default: ww
      }
    }

    function Aw(ww, dw, xw, sw) {
      if ("a" === xw && !sw) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof dw ? ww !== dw || !sw : !dw.has(ww)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === xw ? sw : "a" === xw ? sw.call(ww) : sw ? sw.value : dw.get(ww)
    }

    function jw(ww, dw, xw, sw, Kw) {
      if ("m" === sw) throw new TypeError("Private method is not writable");
      if ("a" === sw && !Kw) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof dw ? ww !== dw || !Kw : !dw.has(ww)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === sw ? Kw.call(ww, xw) : Kw ? Kw.value = xw : dw.set(ww, xw), xw
    }

    function hw(ww, dw) {
      if (null === dw || "object" !== typeof dw && "function" !== typeof dw) throw new TypeError("Cannot use 'in' operator on non-object");
      return "function" === typeof ww ? dw === ww : ww.has(dw)
    }

    function qw(ww, dw, xw) {
      if (null !== dw && void 0 !== dw) {
        if ("object" !== typeof dw && "function" !== typeof dw) throw new TypeError("Object expected.");
        var sw, Kw;
        if (xw) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          sw = dw[Symbol.asyncDispose]
        }
        if (void 0 === sw) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          sw = dw[Symbol.dispose], xw && (Kw = sw)
        }
        if ("function" !== typeof sw) throw new TypeError("Object not disposable.");
        Kw && (sw = function() {
          try {
            Kw.call(this)
          } catch (ww) {
            return Promise.reject(ww)
          }
        }), ww.stack.push({
          value: dw,
          dispose: sw,
          async: xw
        })
      } else xw && ww.stack.push({
        async: !0
      });
      return dw
    }
    var uw = "function" === typeof SuppressedError ? SuppressedError : function(ww, dw, xw) {
      var sw = new Error(xw);
      return sw.name = "SuppressedError", sw.error = ww, sw.suppressed = dw, sw
    };

    function rw(ww) {
      function dw(dw) {
        ww.error = ww.hasError ? new uw(dw, ww.error, "An error was suppressed during disposal.") : dw, ww.hasError = !0
      }
      var xw, sw = 0;
      return function Kw() {
        for (; xw = ww.stack.pop();) try {
          if (!xw.async && 1 === sw) return sw = 0, ww.stack.push(xw), Promise.resolve().then(Kw);
          if (xw.dispose) {
            var ow = xw.dispose.call(xw.value);
            if (xw.async) return sw |= 2, Promise.resolve(ow).then(Kw, (function(ww) {
              return dw(ww), Kw()
            }))
          } else sw |= 1
        } catch (vw) {
          dw(vw)
        }
        if (1 === sw) return ww.hasError ? Promise.reject(ww.error) : Promise.resolve();
        if (ww.hasError) throw ww.error
      }()
    }

    function lw(ww, dw) {
      return "string" === typeof ww && /^\.\.?\//.test(ww) ? ww.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, (function(ww, xw, sw, Kw, ow) {
        return xw ? dw ? ".jsx" : ".js" : !sw || Kw && ow ? sw + Kw + "." + ow.toLowerCase() + "js" : ww
      })) : ww
    }
    const kw = {
      __extends: Kw,
      __assign: ow,
      __rest: vw,
      __decorate: Ow,
      __param: Ww,
      __esDecorate: Sw,
      __runInitializers: Cw,
      __propKey: Hw,
      __setFunctionName: bw,
      __metadata: mw,
      __awaiter: Dw,
      __generator: Yw,
      __createBinding: tw,
      __exportStar: Mw,
      __values: nw,
      __read: Vw,
      __spread: Iw,
      __spreadArrays: Nw,
      __spreadArray: Pw,
      __await: yw,
      __asyncGenerator: Ew,
      __asyncDelegator: fw,
      __asyncValues: Jw,
      __makeTemplateObject: pw,
      __importStar: iw,
      __importDefault: aw,
      __classPrivateFieldGet: Aw,
      __classPrivateFieldSet: jw,
      __classPrivateFieldIn: hw,
      __addDisposableResource: qw,
      __disposeResources: rw,
      __rewriteRelativeImportExtension: lw
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);