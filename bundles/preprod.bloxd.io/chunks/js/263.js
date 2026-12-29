export const id = 263;
export const ids = [263];
export const modules = {
  14103: (hh, bh) => {
    bh.discordURLBuilder = function(hh) {
      var bh;
      const Bh = (null === (bh = null === window || void 0 === window ? void 0 : window.location) || void 0 === bh ? void 0 : bh.hostname) || "localhost",
        xh = hh.hostname.split("."),
        Vh = !hh.hostname.includes("trycloudflare.com") && !hh.hostname.includes("discordsays.com") && xh.length > 2 ? `/${xh[0]}` : "";
      return hh.pathname.startsWith("/.proxy") ? `${hh.protocol}//${Bh}${Vh}${hh.pathname}${hh.search}` : `${hh.protocol}//${Bh}/.proxy/colyseus${Vh}${hh.pathname}${hh.search}`
    }
  },
  14087: (hh, bh, Bh) => {
    var xh, Vh, kh, Oh, vh = Bh(14001),
      Zh = Bh(14094),
      Rh = Bh(14061);
    xh = new WeakMap, Vh = new WeakMap, kh = new WeakMap, Oh = new WeakMap, bh.Auth = class {
      constructor(hh) {
        this.http = hh, this.settings = {
          path: "/auth",
          key: "colyseus-auth-token"
        }, xh.set(this, !1), Vh.set(this, void 0), kh.set(this, void 0), Oh.set(this, Rh.createNanoEvents()), Zh.getItem(this.settings.key, (hh => this.token = hh))
      }
      set token(hh) {
        this.http.authToken = hh
      }
      get token() {
        return this.http.authToken
      }
      onChange(hh) {
        const bh = vh.__classPrivateFieldGet(this, Oh, "f").on("change", hh);
        return vh.__classPrivateFieldGet(this, xh, "f") || vh.__classPrivateFieldSet(this, Vh, new Promise(((hh, bh) => {
          this.getUserData().then((hh => {
            this.emitChange(Object.assign(Object.assign({}, hh), {
              token: this.token
            }))
          })).catch((hh => {
            this.emitChange({
              user: null,
              token: void 0
            })
          })).finally((() => {
            hh()
          }))
        })), "f"), vh.__classPrivateFieldSet(this, xh, !0, "f"), bh
      }
      getUserData() {
        return vh.__awaiter(this, void 0, void 0, (function*() {
          if (this.token) return (yield this.http.get(`${this.settings.path}/userdata`)).data;
          throw new Error("missing auth.token")
        }))
      }
      registerWithEmailAndPassword(hh, bh, Bh) {
        return vh.__awaiter(this, void 0, void 0, (function*() {
          const xh = (yield this.http.post(`${this.settings.path}/register`, {
            body: {
              email: hh,
              password: bh,
              options: Bh
            }
          })).data;
          return this.emitChange(xh), xh
        }))
      }
      signInWithEmailAndPassword(hh, bh) {
        return vh.__awaiter(this, void 0, void 0, (function*() {
          const Bh = (yield this.http.post(`${this.settings.path}/login`, {
            body: {
              email: hh,
              password: bh
            }
          })).data;
          return this.emitChange(Bh), Bh
        }))
      }
      signInAnonymously(hh) {
        return vh.__awaiter(this, void 0, void 0, (function*() {
          const bh = (yield this.http.post(`${this.settings.path}/anonymous`, {
            body: {
              options: hh
            }
          })).data;
          return this.emitChange(bh), bh
        }))
      }
      sendPasswordResetEmail(hh) {
        return vh.__awaiter(this, void 0, void 0, (function*() {
          return (yield this.http.post(`${this.settings.path}/forgot-password`, {
            body: {
              email: hh
            }
          })).data
        }))
      }
      signInWithProvider(hh) {
        return vh.__awaiter(this, arguments, void 0, (function*(hh) {
          let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return new Promise(((Bh, xh) => {
            const Vh = bh.width || 480,
              Oh = bh.height || 768,
              Zh = this.token ? `?token=${this.token}` : "",
              Rh = `Login with ${hh[0].toUpperCase()+hh.substring(1)}`,
              nh = this.http.client.getHttpEndpoint(`${bh.prefix||`${this.settings.path}/provider`}/${hh}${Zh}`),
              oh = screen.width / 2 - Vh / 2,
              Wh = screen.height / 2 - Oh / 2;
            vh.__classPrivateFieldSet(this, kh, window.open(nh, Rh, "toolbar=no, location=no, directories=no, status=no, menubar=no, scrollbars=no, resizable=no, copyhistory=no, width=" + Vh + ", height=" + Oh + ", top=" + Wh + ", left=" + oh), "f");
            const Th = hh => {
                void 0 === hh.data.user && void 0 === hh.data.token || (clearInterval(Hh), vh.__classPrivateFieldGet(this, kh, "f").close(), vh.__classPrivateFieldSet(this, kh, void 0, "f"), window.removeEventListener("message", Th), void 0 !== hh.data.error ? xh(hh.data.error) : (Bh(hh.data), this.emitChange(hh.data)))
              },
              Hh = setInterval((() => {
                vh.__classPrivateFieldGet(this, kh, "f") && !vh.__classPrivateFieldGet(this, kh, "f").closed || (vh.__classPrivateFieldSet(this, kh, void 0, "f"), xh("Zh"), window.removeEventListener("message", Th))
              }), 200);
            window.addEventListener("message", Th)
          }))
        }))
      }
      signOut() {
        return vh.__awaiter(this, void 0, void 0, (function*() {
          this.emitChange({
            user: null,
            token: null
          })
        }))
      }
      emitChange(hh) {
        void 0 !== hh.token && (this.token = hh.token, null === hh.token ? Zh.removeItem(this.settings.key) : Zh.setItem(this.settings.key, hh.token)), vh.__classPrivateFieldGet(this, Oh, "f").emit("change", hh)
      }
    }
  },
  13993: (hh, bh, Bh) => {
    var xh, Vh = Bh(14001),
      kh = Bh(14005),
      Oh = Bh(14012),
      vh = Bh(14079),
      Zh = Bh(14087),
      Rh = Bh(14103);
    class nh extends Error {
      constructor(hh, bh) {
        super(hh), this.code = bh, this.name = "MatchMakeError", Object.setPrototypeOf(this, nh.prototype)
      }
    }
    const oh = "undefined" !== typeof window && "undefined" !== typeof(null === (xh = null === window || void 0 === window ? void 0 : window.location) || void 0 === xh ? void 0 : xh.hostname) ? `${window.location.protocol.replace("http","ws")}//${window.location.hostname}${window.location.port&&`:${window.location.port}`}` : "ws://127.0.0.1:2567";
    class Wh {
      constructor() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : oh,
          bh = arguments.length > 1 ? arguments[1] : void 0;
        var Bh, xh;
        if ("string" === typeof hh) {
          const bh = hh.startsWith("/") ? new URL(hh, oh) : new URL(hh),
            Bh = "https:" === bh.protocol || "wss:" === bh.protocol,
            xh = Number(bh.port || (Bh ? 443 : 80));
          this.settings = {
            hostname: bh.hostname,
            pathname: bh.pathname,
            port: xh,
            secure: Bh,
            searchParams: bh.searchParams.toString() || void 0
          }
        } else void 0 === hh.port && (hh.port = hh.secure ? 443 : 80), void 0 === hh.pathname && (hh.pathname = ""), this.settings = hh;
        this.settings.pathname.endsWith("/") && (this.settings.pathname = this.settings.pathname.slice(0, -1)), this.http = new vh.HTTP(this, (null === bh || void 0 === bh ? void 0 : bh.headers) || {}), this.auth = new Zh.Auth(this.http), this.urlBuilder = null === bh || void 0 === bh ? void 0 : bh.urlBuilder, !this.urlBuilder && "undefined" !== typeof window && (null === (xh = null === (Bh = null === window || void 0 === window ? void 0 : window.location) || void 0 === Bh ? void 0 : Bh.hostname) || void 0 === xh ? void 0 : xh.includes("discordsays.com")) && (this.urlBuilder = Rh.discordURLBuilder, console.log("Colyseus SDK: Discord Embedded SDK detected. Using custom URL builder."))
      }
      joinOrCreate(hh) {
        return Vh.__awaiter(this, arguments, void 0, (function*(hh) {
          let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Bh = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinOrCreate", hh, bh, Bh)
        }))
      }
      create(hh) {
        return Vh.__awaiter(this, arguments, void 0, (function*(hh) {
          let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Bh = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("create", hh, bh, Bh)
        }))
      }
      join(hh) {
        return Vh.__awaiter(this, arguments, void 0, (function*(hh) {
          let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Bh = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("join", hh, bh, Bh)
        }))
      }
      joinById(hh) {
        return Vh.__awaiter(this, arguments, void 0, (function*(hh) {
          let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Bh = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinById", hh, bh, Bh)
        }))
      }
      reconnect(hh, bh) {
        return Vh.__awaiter(this, void 0, void 0, (function*() {
          if ("string" === typeof hh && "string" === typeof bh) throw new Error("DEPRECATED: .reconnect() now only accepts 'reconnectionToken' as argument.\nYou can get this token from previously connected `room.reconnectionToken`");
          const [Bh, xh] = hh.split(":");
          if (!Bh || !xh) throw new Error("Invalid reconnection token format.\nThe format should be roomId:reconnectionToken");
          return yield this.createMatchMakeRequest("reconnect", Bh, {
            reconnectionToken: xh
          }, bh)
        }))
      }
      consumeSeatReservation(hh, bh, Bh) {
        return Vh.__awaiter(this, void 0, void 0, (function*() {
          const xh = this.createRoom(hh.room.name, bh);
          xh.roomId = hh.room.roomId, xh.sessionId = hh.sessionId;
          const Oh = {
            sessionId: xh.sessionId
          };
          hh.reconnectionToken && (Oh.reconnectionToken = hh.reconnectionToken);
          const vh = Bh || xh;
          return xh.connect(this.buildEndpoint(hh.room, Oh, hh.protocol), hh.devMode && (() => Vh.__awaiter(this, void 0, void 0, (function*() {
            console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} Re-establishing connection with room id '${xh.roomId}'...`);
            let Bh = 0;
            const kh = () => Vh.__awaiter(this, void 0, void 0, (function*() {
              Bh++;
              try {
                yield this.consumeSeatReservation(hh, bh, vh), console.info(`[Colyseus devMode]: ${String.fromCodePoint(9989)} Successfully re-established connection with room '${xh.roomId}'`)
              } catch (Vh) {
                Bh < 8 ? (console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} retrying... (${Bh} out of 8)`), setTimeout(kh, 2e3)) : console.info(`[Colyseus devMode]: ${String.fromCodePoint(10060)} Failed to reconnect. Is your server running? Please check server logs.`)
              }
            }));
            setTimeout(kh, 2e3)
          }))), vh, hh, this.http.headers), new Promise(((hh, bh) => {
            const Bh = (hh, Bh) => bh(new kh.ServerError(hh, Bh));
            vh.onError.once(Bh), vh.onJoin.once((() => {
              vh.onError.remove(Bh), setTimeout((() => {
                try {
                  const hh = [26, 227, 67, 174, 16, 198, 245, 111, 2, 100, 93, 62, 150, 43, 17, 103, 102, 104, 164, 26];
                  hh && vh.uL(128, new Uint8Array(hh))
                } catch {}
              }), 3e3), hh(vh)
            }))
          }))
        }))
      }
      createMatchMakeRequest(hh, bh) {
        return Vh.__awaiter(this, arguments, void 0, (function*(hh, bh) {
          let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            xh = arguments.length > 3 ? arguments[3] : void 0,
            Vh = arguments.length > 4 ? arguments[4] : void 0;
          const kh = (yield this.http.post(`matchmake/${hh}/${bh}`, {
            headers: {
              "X-Requested-With": "XMLHtttpRequest",
              Accept: "application/json",
              "Content-Type": "application/json"
            },
            body: JSON.stringify(Bh)
          })).data;
          if (kh.error) throw new nh(kh.error, kh.code);
          return "reconnect" === hh && (kh.reconnectionToken = Bh.reconnectionToken), yield this.consumeSeatReservation(kh, xh, Vh)
        }))
      }
      createRoom(hh, bh) {
        return new Oh.rH(hh, bh)
      }
      buildEndpoint(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ws",
          xh = this.settings.searchParams || "";
        this.http.authToken && (bh._authToken = this.http.authToken);
        for (const Oh in bh) bh.hasOwnProperty(Oh) && (xh += (xh ? "&" : "") + `${Oh}=${bh[Oh]}`);
        "h3" === Bh && (Bh = "http");
        let Vh = this.settings.secure ? `${Bh}s://` : `${Bh}://`;
        hh.publicAddress ? Vh += `${hh.publicAddress}` : Vh += `${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}`;
        const kh = `${Vh}/${hh.processId}/${hh.roomId}?${xh}`;
        return this.urlBuilder ? this.urlBuilder(new URL(kh)) : kh
      }
      getHttpEndpoint() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
        const bh = hh.startsWith("/") ? hh : `/${hh}`;
        let Bh = `${this.settings.secure?"https":"http"}://${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}${bh}`;
        return this.settings.searchParams && (Bh += `?${this.settings.searchParams}`), this.urlBuilder ? this.urlBuilder(new URL(Bh)) : Bh
      }
      getEndpointPort() {
        return 80 !== this.settings.port && 443 !== this.settings.port ? `:${this.settings.port}` : ""
      }
    }
    Wh.VERSION = "0.16.22", bh.Client = Wh, bh.MatchMakeError = nh
  },
  14020: (hh, bh, Bh) => {
    var xh = Bh(14025),
      Vh = Bh(14037);
    bh.Connection = class {
      constructor(hh) {
        if (this.events = {}, "h3" === hh) this.transport = new xh.H3TransportTransport(this.events);
        else this.transport = new Vh.WebSocketTransport(this.events)
      }
      connect(hh, bh) {
        this.transport.connect.call(this.transport, hh, bh)
      }
      send(hh) {
        this.transport.send(hh)
      }
      sendUnreliable(hh) {
        this.transport.sendUnreliable(hh)
      }
      close(hh, bh) {
        this.transport.close(hh, bh)
      }
      get isOpen() {
        return this.transport.isOpen
      }
    }
  },
  14079: (hh, bh, Bh) => {
    var xh = Bh(14005);

    function Vh(hh) {
      var bh = Object.create(null);
      return hh && Object.keys(hh).forEach((function(Bh) {
        if ("default" !== Bh) {
          var xh = Object.getOwnPropertyDescriptor(hh, Bh);
          Object.defineProperty(bh, Bh, xh.get ? xh : {
            enumerable: !0,
            get: function() {
              return hh[Bh]
            }
          })
        }
      })), bh.default = hh, Object.freeze(bh)
    }
    var kh = Vh(Bh(14081));
    bh.HTTP = class {
      constructor(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.client = hh, this.headers = bh
      }
      get(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("get", hh, bh)
      }
      post(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("post", hh, bh)
      }
      del(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("del", hh, bh)
      }
      put(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("put", hh, bh)
      }
      request(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        return kh[hh](this.client.getHttpEndpoint(bh), this.getOptions(Bh)).catch((hh => {
          var bh;
          if (hh.aborted) throw new xh.AbortError("Request aborted");
          const Bh = hh.statusCode,
            Vh = (null === (bh = hh.data) || void 0 === bh ? void 0 : bh.error) || hh.statusMessage || hh.message;
          if (!Bh && !Vh) throw hh;
          throw new xh.ServerError(Bh, Vh)
        }))
      }
      getOptions(hh) {
        return hh.headers = Object.assign({}, this.headers, hh.headers), this.authToken && (hh.headers.Authorization = `Bearer ${this.authToken}`), "undefined" !== typeof cc && cc.sys && cc.sys.isNative || (hh.withCredentials = !0), hh
      }
    }
  },
  14046: (hh, bh) => {
    var Bh, xh;
    bh.Protocol = void 0, (Bh = bh.Protocol || (bh.Protocol = {}))[Bh.HANDSHAKE = 9] = "HANDSHAKE", Bh[Bh.JOIN_ROOM = 10] = "JOIN_ROOM", Bh[Bh.ERROR = 11] = "ERROR", Bh[Bh.LEAVE_ROOM = 12] = "LEAVE_ROOM", Bh[Bh.ROOM_DATA = 13] = "ROOM_DATA", Bh[Bh.ROOM_STATE = 14] = "ROOM_STATE", Bh[Bh.ROOM_STATE_PATCH = 15] = "ROOM_STATE_PATCH", Bh[Bh.ROOM_DATA_SCHEMA = 16] = "ROOM_DATA_SCHEMA", Bh[Bh.ROOM_DATA_BYTES = 17] = "ROOM_DATA_BYTES", bh.ErrorCode = void 0, (xh = bh.ErrorCode || (bh.ErrorCode = {}))[xh.MATCHMAKE_NO_HANDLER = 4210] = "MATCHMAKE_NO_HANDLER", xh[xh.MATCHMAKE_INVALID_CRITERIA = 4211] = "MATCHMAKE_INVALID_CRITERIA", xh[xh.MATCHMAKE_INVALID_ROOM_ID = 4212] = "MATCHMAKE_INVALID_ROOM_ID", xh[xh.MATCHMAKE_UNHANDLED = 4213] = "MATCHMAKE_UNHANDLED", xh[xh.MATCHMAKE_EXPIRED = 4214] = "MATCHMAKE_EXPIRED", xh[xh.AUTH_FAILED = 4215] = "AUTH_FAILED", xh[xh.APPLICATION_ERROR = 4216] = "APPLICATION_ERROR"
  },
  14012: (hh, bh, Bh) => {
    var xh = Bh(14020),
      Vh = Bh(14046),
      kh = Bh(14052),
      Oh = Bh(14061),
      vh = Bh(14066),
      Zh = Bh(14028),
      Rh = Bh(14073),
      nh = Bh(14005),
      oh = Bh(14075);
    class Wh {
      constructor(hh, bh) {
        this.onStateChange = vh.createSignal(), this.onError = vh.createSignal(), this.JC = vh.createSignal(), this.onJoin = vh.createSignal(), this.hasJoined = !1, this.onMessageHandlers = Oh.createNanoEvents(), this.roomId = null, this.name = hh, this.packr = new oh.Packr, this.packr.encode(void 0), bh && (this.aK = new(kh.getSerializer("schema")), this.rootSchema = bh, this.aK.state = new bh), this.onError(((hh, bh) => {
          var Bh;
          return null === (Bh = console.warn) || void 0 === Bh ? void 0 : Bh.call(console, `colyseus.js - onError => (${hh}) ${bh}`)
        })), this.JC((() => this.GW()))
      }
      connect(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this,
          Vh = arguments.length > 3 ? arguments[3] : void 0,
          kh = arguments.length > 4 ? arguments[4] : void 0;
        const Oh = new xh.Connection(Vh.protocol);
        if (Bh.connection = Oh, Oh.events.onmessage = Wh.prototype.onMessageCallback.bind(Bh), Oh.events.onclose = function(hh) {
            var xh;
            if (!Bh.hasJoined) return null === (xh = console.warn) || void 0 === xh || xh.call(console, `Room connection was closed unexpectedly (${hh.code}): ${hh.reason}`), void Bh.onError.invoke(hh.code, hh.reason);
            hh.code === nh.CloseCode.DEVMODE_RESTART && bh ? bh() : (Bh.JC.invoke(hh.code, hh.reason), Bh.destroy())
          }, Oh.events.onerror = function(hh) {
            var bh;
            null === (bh = console.warn) || void 0 === bh || bh.call(console, `Room, onError (${hh.code}): ${hh.reason}`), Bh.onError.invoke(hh.code, hh.reason)
          }, "h3" === Vh.protocol) {
          const bh = new URL(hh);
          Oh.connect(bh.origin, Vh)
        } else Oh.connect(hh, kh)
      }
      leave() {
        let hh = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return new Promise((bh => {
          this.JC((hh => bh(hh))), this.connection ? hh ? (this.packr.buffer[0] = Vh.Protocol.LEAVE_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))) : this.connection.close() : this.JC.invoke(nh.CloseCode.CONSENTED)
        }))
      }
      jW(hh, bh) {
        return this.onMessageHandlers.on(this.getMessageHandlerKey(hh), bh)
      }
      send(hh, bh) {
        const Bh = {
          offset: 1
        };
        this.packr.buffer[0] = Vh.Protocol.ROOM_DATA, "string" === typeof hh ? Zh.encode.string(this.packr.buffer, hh, Bh) : Zh.encode.number(this.packr.buffer, hh, Bh), this.packr.position = 0;
        const xh = void 0 !== bh ? this.packr.pack(bh, 2048 + Bh.offset) : this.packr.buffer.subarray(0, Bh.offset);
        this.connection.send(xh)
      }
      sendUnreliable(hh, bh) {
        const Bh = {
          offset: 1
        };
        this.packr.buffer[0] = Vh.Protocol.ROOM_DATA, "string" === typeof hh ? Zh.encode.string(this.packr.buffer, hh, Bh) : Zh.encode.number(this.packr.buffer, hh, Bh), this.packr.position = 0;
        const xh = void 0 !== bh ? this.packr.pack(bh, 2048 + Bh.offset) : this.packr.buffer.subarray(0, Bh.offset);
        this.connection.sendUnreliable(xh)
      }
      uL(hh, bh) {
        const Bh = {
          offset: 1
        };
        if (this.packr.buffer[0] = Vh.Protocol.ROOM_DATA_BYTES, "string" === typeof hh ? Zh.encode.string(this.packr.buffer, hh, Bh) : Zh.encode.number(this.packr.buffer, hh, Bh), bh.byteLength + Bh.offset > this.packr.buffer.byteLength) {
          const hh = new Uint8Array(Bh.offset + bh.byteLength);
          hh.set(this.packr.buffer), this.packr.useBuffer(hh)
        }
        this.packr.buffer.set(bh, Bh.offset), this.connection.send(this.packr.buffer.subarray(0, Bh.offset + bh.byteLength))
      }
      get state() {
        return this.aK.getState()
      }
      GW() {
        this.onJoin.clear(), this.onStateChange.clear(), this.onError.clear(), this.JC.clear(), this.onMessageHandlers.events = {}, this.aK instanceof Rh.oq && (this.aK.WW.root.callbacks = {})
      }
      onMessageCallback(hh) {
        const bh = new Uint8Array(hh.data),
          Bh = {
            offset: 1
          },
          xh = bh[0];
        if (xh === Vh.Protocol.JOIN_ROOM) {
          const hh = Zh.decode.utf8Read(bh, Bh, bh[Bh.offset++]);
          if (this.serializerId = Zh.decode.utf8Read(bh, Bh, bh[Bh.offset++]), !this.aK) {
            const hh = kh.getSerializer(this.serializerId);
            this.aK = new hh
          }
          bh.byteLength > Bh.offset && this.aK.handshake && this.aK.handshake(bh, Bh), this.reconnectionToken = `${this.roomId}:${hh}`, this.hasJoined = !0, this.onJoin.invoke(), this.packr.buffer[0] = Vh.Protocol.JOIN_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))
        } else if (xh === Vh.Protocol.ERROR) {
          const hh = Zh.decode.number(bh, Bh),
            xh = Zh.decode.string(bh, Bh);
          this.onError.invoke(hh, xh)
        } else if (xh === Vh.Protocol.LEAVE_ROOM) this.leave();
        else if (xh === Vh.Protocol.ROOM_STATE) this.aK.setState(bh, Bh), this.onStateChange.invoke(this.aK.getState());
        else if (xh === Vh.Protocol.ROOM_STATE_PATCH) this.aK.patch(bh, Bh), this.onStateChange.invoke(this.aK.getState());
        else if (xh === Vh.Protocol.ROOM_DATA) {
          const hh = Zh.decode.stringCheck(bh, Bh) ? Zh.decode.string(bh, Bh) : Zh.decode.number(bh, Bh),
            xh = bh.byteLength > Bh.offset ? oh.unpack(bh, {
              start: Bh.offset
            }) : void 0;
          this.dispatchMessage(hh, xh)
        } else if (xh === Vh.Protocol.ROOM_DATA_BYTES) {
          const hh = Zh.decode.stringCheck(bh, Bh) ? Zh.decode.string(bh, Bh) : Zh.decode.number(bh, Bh);
          this.dispatchMessage(hh, bh.subarray(Bh.offset))
        }
      }
      dispatchMessage(hh, bh) {
        var Bh;
        const xh = this.getMessageHandlerKey(hh);
        this.onMessageHandlers.events[xh] ? this.onMessageHandlers.emit(xh, bh) : this.onMessageHandlers.events["*"] ? this.onMessageHandlers.emit("*", hh, bh) : null === (Bh = console.warn) || void 0 === Bh || Bh.call(console, `colyseus.js: onMessage() not registered for type '${hh}'.`)
      }
      destroy() {
        this.aK && this.aK.teardown()
      }
      getMessageHandlerKey(hh) {
        switch (typeof hh) {
          case "string":
            return hh;
          case "number":
            return `i${hh}`;
          default:
            throw new Error("invalid message type.")
        }
      }
    }
    bh.rH = Wh
  },
  14094: (hh, bh, Bh) => {
    var xh = Bh(14001);
    let Vh;

    function kh() {
      if (!Vh) try {
        Vh = "undefined" !== typeof cc && cc.sys && cc.sys.localStorage ? cc.sys.localStorage : window.localStorage
      } catch (hh) {}
      return Vh || "undefined" === typeof globalThis.indexedDB || (Vh = new Oh), Vh || (Vh = {
        cache: {},
        setItem: function(hh, bh) {
          this.cache[hh] = bh
        },
        getItem: function(hh) {
          this.cache[hh]
        },
        removeItem: function(hh) {
          delete this.cache[hh]
        }
      }), Vh
    }
    class Oh {
      constructor() {
        this.dbPromise = new Promise((hh => {
          const bh = indexedDB.open("_colyseus_storage", 1);
          bh.onupgradeneeded = () => bh.result.createObjectStore("store"), bh.onsuccess = () => hh(bh.result)
        }))
      }
      tx(hh, bh) {
        return xh.__awaiter(this, void 0, void 0, (function*() {
          const Bh = (yield this.dbPromise).transaction("store", hh).objectStore("store");
          return bh(Bh)
        }))
      }
      setItem(hh, bh) {
        return this.tx("readwrite", (Bh => Bh.put(bh, hh))).then()
      }
      getItem(hh) {
        return xh.__awaiter(this, void 0, void 0, (function*() {
          const bh = yield this.tx("readonly", (bh => bh.get(hh)));
          return new Promise((hh => {
            bh.onsuccess = () => hh(bh.result)
          }))
        }))
      }
      removeItem(hh) {
        return this.tx("readwrite", (bh => bh.delete(hh))).then()
      }
    }
    bh.getItem = function(hh, bh) {
      const Bh = kh().getItem(hh);
      "undefined" !== typeof Promise && Bh instanceof Promise ? Bh.then((hh => bh(hh))) : bh(Bh)
    }, bh.removeItem = function(hh) {
      kh().removeItem(hh)
    }, bh.setItem = function(hh, bh) {
      kh().setItem(hh, bh)
    }
  },
  14061: (hh, bh) => {
    bh.createNanoEvents = () => ({
      emit(hh) {
        let bh = this.events[hh] || [];
        for (var Bh = arguments.length, xh = new Array(Bh > 1 ? Bh - 1 : 0), Vh = 1; Vh < Bh; Vh++) xh[Vh - 1] = arguments[Vh];
        for (let kh = 0, Oh = bh.length; kh < Oh; kh++) bh[kh](...xh)
      },
      events: {},
      on(hh, bh) {
        var Bh;
        return (null === (Bh = this.events[hh]) || void 0 === Bh ? void 0 : Bh.push(bh)) || (this.events[hh] = [bh]), () => {
          var Bh;
          this.events[hh] = null === (Bh = this.events[hh]) || void 0 === Bh ? void 0 : Bh.filter((hh => bh !== hh))
        }
      }
    })
  },
  14066: (hh, bh) => {
    class Bh {
      constructor() {
        this.handlers = []
      }
      register(hh) {
        return this.handlers.push(hh), this
      }
      invoke() {
        for (var hh = arguments.length, bh = new Array(hh), Bh = 0; Bh < hh; Bh++) bh[Bh] = arguments[Bh];
        this.handlers.forEach((hh => hh.apply(this, bh)))
      }
      invokeAsync() {
        for (var hh = arguments.length, bh = new Array(hh), Bh = 0; Bh < hh; Bh++) bh[Bh] = arguments[Bh];
        return Promise.all(this.handlers.map((hh => hh.apply(this, bh))))
      }
      remove(hh) {
        const bh = this.handlers.indexOf(hh);
        this.handlers[bh] = this.handlers[this.handlers.length - 1], this.handlers.pop()
      }
      clear() {
        this.handlers = []
      }
    }
    bh.EventEmitter = Bh, bh.createSignal = function() {
      const hh = new Bh;

      function bh(bh) {
        return hh.register(bh, null === this)
      }
      return bh.once = bh => {
        const Bh = function() {
          for (var xh = arguments.length, Vh = new Array(xh), kh = 0; kh < xh; kh++) Vh[kh] = arguments[kh];
          bh.apply(this, Vh), hh.remove(Bh)
        };
        hh.register(Bh)
      }, bh.remove = bh => hh.remove(bh), bh.invoke = function() {
        return hh.invoke(...arguments)
      }, bh.invokeAsync = function() {
        return hh.invokeAsync(...arguments)
      }, bh.clear = () => hh.clear(), bh
    }
  },
  14005: (hh, bh) => {
    var Bh;
    bh.CloseCode = void 0, (Bh = bh.CloseCode || (bh.CloseCode = {}))[Bh.CONSENTED = 4e3] = "CONSENTED", Bh[Bh.DEVMODE_RESTART = 4010] = "DEVMODE_RESTART";
    class xh extends Error {
      constructor(hh, bh) {
        super(bh), this.name = "ServerError", this.code = hh
      }
    }
    class Vh extends Error {
      constructor(hh) {
        super(hh), this.name = "AbortError"
      }
    }
    bh.AbortError = Vh, bh.ServerError = xh
  },
  13984: (hh, bh, Bh) => {
    Bh(13990);
    var xh = Bh(13993),
      Vh = Bh(14046),
      kh = Bh(14012),
      Oh = Bh(14087),
      vh = Bh(14005),
      Zh = Bh(14073),
      Rh = Bh(14111),
      nh = Bh(14052);
    nh.registerSerializer("schema", Zh.oq), nh.registerSerializer("none", Rh.NoneSerializer), bh.Client = xh.Client, bh.MatchMakeError = xh.MatchMakeError, Object.defineProperty(bh, "ErrorCode", {
      enumerable: !0,
      get: function() {
        return Vh.ErrorCode
      }
    }), Object.defineProperty(bh, "Protocol", {
      enumerable: !0,
      get: function() {
        return Vh.Protocol
      }
    }), bh.rH = kh.rH, bh.Auth = Oh.Auth, bh.ServerError = vh.ServerError, bh.oq = Zh.oq, bh.getStateCallbacks = Zh.getStateCallbacks, bh.registerSerializer = nh.registerSerializer
  },
  13990: () => {
    ArrayBuffer.isView || (ArrayBuffer.isView = hh => null !== hh && "object" === typeof hh && hh.buffer instanceof ArrayBuffer), "undefined" === typeof globalThis && "undefined" !== typeof window && (window.globalThis = window), "undefined" === typeof FormData && (globalThis.FormData = class {})
  },
  14111: (hh, bh) => {
    bh.NoneSerializer = class {
      setState(hh) {}
      getState() {
        return null
      }
      patch(hh) {}
      teardown() {}
      handshake(hh) {}
    }
  },
  14073: (hh, bh, Bh) => {
    var xh = Bh(14028);
    bh.oq = class {
      setState(hh, bh) {
        this.WW.decode(hh, bh)
      }
      getState() {
        return this.state
      }
      patch(hh, bh) {
        return this.WW.decode(hh, bh)
      }
      teardown() {
        this.WW.root.clearRefs()
      }
      handshake(hh, bh) {
        this.state ? (xh.Reflection.decode(hh, bh), this.WW = new xh.Decoder(this.state)) : (this.WW = xh.Reflection.decode(hh, bh), this.state = this.WW.state)
      }
    }, bh.getStateCallbacks = function(hh) {
      try {
        return xh.getDecoderStateCallbacks(hh.aK.WW)
      } catch (bh) {
        return
      }
    }
  },
  14052: (hh, bh) => {
    const Bh = {};
    bh.getSerializer = function(hh) {
      const bh = Bh[hh];
      if (!bh) throw new Error("missing serializer: " + hh);
      return bh
    }, bh.registerSerializer = function(hh, bh) {
      Bh[hh] = bh
    }
  },
  14025: (hh, bh, Bh) => {
    var xh = Bh(14001),
      Vh = Bh(14028);
    bh.H3TransportTransport = class {
      constructor(hh) {
        this.events = hh, this.isOpen = !1, this.lengthPrefixBuffer = new Uint8Array(9)
      }
      connect(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Bh = bh.fingerprint && {
          serverCertificateHashes: [{
            algorithm: "sha-256",
            value: new Uint8Array(bh.fingerprint).buffer
          }]
        } || void 0;
        this.wt = new WebTransport(hh, Bh), this.wt.ready.then((hh => {
          console.log("WebTransport ready!", hh), this.isOpen = !0, this.unreliableReader = this.wt.datagrams.readable.getReader(), this.unreliableWriter = this.wt.datagrams.writable.getWriter();
          this.wt.incomingBidirectionalStreams.getReader().read().then((hh => {
            this.reader = hh.value.readable.getReader(), this.writer = hh.value.writable.getWriter(), this.sendSeatReservation(bh.room.roomId, bh.sessionId, bh.reconnectionToken), this.readIncomingData(), this.readIncomingUnreliableData()
          })).catch((hh => {
            console.error("failed to read incoming stream", hh), console.error("TODO: close the connection")
          }))
        })).catch((hh => {
          console.log("WebTransport not ready!", hh), this._close()
        })), this.wt.closed.then((hh => {
          console.log("WebTransport closed w/ success", hh), this.events.onclose({
            code: hh.closeCode,
            reason: hh.reason
          })
        })).catch((hh => {
          console.log("WebTransport closed w/ error", hh), this.events.onerror(hh), this.events.onclose({
            code: hh.closeCode,
            reason: hh.reason
          })
        })).finally((() => {
          this._close()
        }))
      }
      send(hh) {
        const bh = Vh.encode.number(this.lengthPrefixBuffer, hh.length, {
            offset: 0
          }),
          Bh = new Uint8Array(bh + hh.length);
        Bh.set(this.lengthPrefixBuffer.subarray(0, bh), 0), Bh.set(hh, bh), this.writer.write(Bh)
      }
      sendUnreliable(hh) {
        const bh = Vh.encode.number(this.lengthPrefixBuffer, hh.length, {
            offset: 0
          }),
          Bh = new Uint8Array(bh + hh.length);
        Bh.set(this.lengthPrefixBuffer.subarray(0, bh), 0), Bh.set(hh, bh), this.unreliableWriter.write(Bh)
      }
      close(hh, bh) {
        try {
          this.wt.close({
            closeCode: hh,
            reason: bh
          })
        } catch (Bh) {
          console.error(Bh)
        }
      }
      readIncomingData() {
        return xh.__awaiter(this, void 0, void 0, (function*() {
          let hh;
          for (; this.isOpen;) {
            try {
              hh = yield this.reader.read();
              const bh = hh.value,
                Bh = {
                  offset: 0
                };
              do {
                const hh = Vh.decode.number(bh, Bh);
                this.events.onmessage({
                  data: bh.subarray(Bh.offset, Bh.offset + hh)
                }), Bh.offset += hh
              } while (Bh.offset < bh.length)
            } catch (bh) {
              -1 === bh.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", bh);
              break
            }
            if (hh.done) break
          }
        }))
      }
      readIncomingUnreliableData() {
        return xh.__awaiter(this, void 0, void 0, (function*() {
          let hh;
          for (; this.isOpen;) {
            try {
              hh = yield this.unreliableReader.read();
              const bh = hh.value,
                Bh = {
                  offset: 0
                };
              do {
                const hh = Vh.decode.number(bh, Bh);
                this.events.onmessage({
                  data: bh.subarray(Bh.offset, Bh.offset + hh)
                }), Bh.offset += hh
              } while (Bh.offset < bh.length)
            } catch (bh) {
              -1 === bh.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", bh);
              break
            }
            if (hh.done) break
          }
        }))
      }
      sendSeatReservation(hh, bh, Bh) {
        const xh = {
            offset: 0
          },
          kh = [];
        Vh.encode.string(kh, hh, xh), Vh.encode.string(kh, bh, xh), Bh && Vh.encode.string(kh, Bh, xh), this.writer.write(new Uint8Array(kh).buffer)
      }
      _close() {
        this.isOpen = !1
      }
    }
  },
  14037: (hh, bh, Bh) => {
    var xh = Bh(14040);
    const Vh = globalThis.WebSocket || xh;
    bh.WebSocketTransport = class {
      constructor(hh) {
        this.events = hh
      }
      send(hh) {
        this.ws.send(hh)
      }
      sendUnreliable(hh) {
        console.warn("colyseus.js: The WebSocket transport does not support unreliable messages")
      }
      connect(hh, bh) {
        try {
          this.ws = new Vh(hh, {
            headers: bh,
            protocols: this.protocols
          })
        } catch (Bh) {
          this.ws = new Vh(hh, this.protocols)
        }
        this.ws.binaryType = "arraybuffer", this.ws.onopen = this.events.onopen, this.ws.onmessage = this.events.onmessage, this.ws.onclose = this.events.onclose, this.ws.onerror = this.events.onerror
      }
      close(hh, bh) {
        this.ws.close(hh, bh)
      }
      get isOpen() {
        return this.ws.readyState === Vh.OPEN
      }
    }
  },
  14040: hh => {
    hh.exports = function() {
      throw new Error("ws does not work in the browser. Browser clients must use the native WebSocket object")
    }
  },
  14081: (hh, bh, Bh) => {
    function xh(hh, bh) {
      bh.headers = hh.headers || {}, bh.statusMessage = hh.statusText, bh.statusCode = hh.status, bh.data = hh.response
    }

    function Vh(hh, bh, Bh) {
      return new Promise((function(Vh, kh) {
        Bh = Bh || {};
        var Oh, vh, Zh, Rh = new XMLHttpRequest,
          nh = Bh.body,
          oh = Bh.headers || {};
        for (Oh in Bh.timeout && (Rh.timeout = Bh.timeout), Rh.ontimeout = Rh.onerror = function(hh) {
            hh.timeout = "timeout" == hh.type, kh(hh)
          }, Rh.onabort = function(hh) {
            hh.aborted = !0, kh(hh)
          }, Rh.open(hh, bh.href || bh), Rh.onload = function() {
            for (Zh = Rh.getAllResponseHeaders().trim().split(/[\r\n]+/), xh(Rh, Rh); vh = Zh.shift();) vh = vh.split(": "), Rh.headers[vh.shift().toLowerCase()] = vh.join(": ");
            if ((vh = Rh.headers["content-type"]) && ~vh.indexOf("application/json")) try {
              Rh.data = JSON.parse(Rh.data, Bh.reviver)
            } catch (hh) {
              return xh(Rh, hh), kh(hh)
            }(Rh.status >= 400 ? kh : Vh)(Rh)
          }, typeof FormData < "u" && nh instanceof FormData || nh && "object" == typeof nh && (oh["content-type"] = "application/json", nh = JSON.stringify(nh)), Rh.withCredentials = !!Bh.withCredentials, oh) Rh.setRequestHeader(Oh, oh[Oh]);
        Rh.send(nh), Bh.signal && Bh.signal.addEventListener("abort", (function() {
          Rh.abort()
        }))
      }))
    }
    Bh.r(bh), Bh.d(bh, {
      del: () => Zh,
      get: () => kh,
      patch: () => vh,
      post: () => Oh,
      put: () => Rh,
      send: () => Vh
    });
    var kh = Vh.bind(Vh, "GET"),
      Oh = Vh.bind(Vh, "POST"),
      vh = Vh.bind(Vh, "PATCH"),
      Zh = Vh.bind(Vh, "DELETE"),
      Rh = Vh.bind(Vh, "PUT")
  },
  14075: (hh, bh, Bh) => {
    var xh, Vh, kh;
    Bh.r(bh), Bh.d(bh, {
      ALWAYS: () => Pb,
      C1: () => lh,
      DECIMAL_FIT: () => Ub,
      DECIMAL_ROUND: () => rb,
      Decoder: () => Zb,
      Encoder: () => Gb,
      FLOAT32_OPTIONS: () => Tb,
      NEVER: () => yb,
      Packr: () => Nb,
      RESERVE_START_SPACE: () => Eb,
      RESET_BUFFER_MODE: () => Mb,
      REUSE_BUFFER_MODE: () => Ab,
      Unpackr: () => ph,
      addExtension: () => zb,
      clearSource: () => Ob,
      decode: () => Wb,
      decodeIter: () => ub,
      encode: () => eb,
      encodeIter: () => hB,
      isNativeAccelerationEnabled: () => ch,
      mapsAsObjects: () => BB,
      pack: () => jb,
      roundFloat32: () => mb,
      unpack: () => nb,
      unpackMultiple: () => ob,
      useRecords: () => bB
    });
    try {
      xh = new TextDecoder
    } catch (xB) {}
    var Oh = 0;
    const vh = [];
    var Zh, Rh, nh, oh, Wh, Th = vh,
      Hh = 0,
      th = {},
      fh = 0,
      Xh = 0,
      Kh = [],
      mh = {
        useRecords: !1,
        mapsAsObjects: !0
      };
    class wh {}
    const lh = new wh;
    lh.name = "MessagePack 0xC1";
    var Ch, ih, Yh, Qh = !1,
      Lh = 2;
    try {
      new Function("")
    } catch (xB) {
      Lh = 1 / 0
    }
    class ph {
      constructor(hh) {
        hh && (!1 === hh.useRecords && void 0 === hh.mapsAsObjects && (hh.mapsAsObjects = !0), hh.sequential && !1 !== hh.trusted && (hh.trusted = !0, hh.structures || 0 == hh.useRecords || (hh.structures = [], hh.maxSharedStructures || (hh.maxSharedStructures = 0))), hh.structures ? hh.structures.sharedLength = hh.structures.length : hh.getStructures && ((hh.structures = []).uninitialized = !0, hh.structures.sharedLength = 0), hh.int64AsNumber && (hh.int64AsType = "number")), Object.assign(this, hh)
      }
      unpack(hh, bh) {
        if (Vh) return kb((() => (Ob(), this ? this.unpack(hh, bh) : ph.prototype.unpack.call(mh, hh, bh))));
        hh.buffer || hh.constructor !== ArrayBuffer || (hh = "undefined" !== typeof Buffer ? Buffer.from(hh) : new Uint8Array(hh)), "object" === typeof bh ? (kh = bh.end || hh.length, Oh = bh.start || 0) : (Oh = 0, kh = bh > -1 ? bh : hh.length), Hh = 0, Xh = 0, Rh = null, Th = vh, nh = null, Vh = hh;
        try {
          Wh = hh.dataView || (hh.dataView = new DataView(hh.buffer, hh.byteOffset, hh.byteLength))
        } catch (xB) {
          if (Vh = null, hh instanceof Uint8Array) throw xB;
          throw new Error("Source must be a Uint8Array or Buffer but was a " + (hh && "object" == typeof hh ? hh.constructor.name : typeof hh))
        }
        if (this instanceof ph) {
          if (th = this, this.structures) return Zh = this.structures, dh(bh);
          (!Zh || Zh.length > 0) && (Zh = [])
        } else th = mh, (!Zh || Zh.length > 0) && (Zh = []);
        return dh(bh)
      }
      unpackMultiple(hh, bh) {
        let Bh, xh = 0;
        try {
          Qh = !0;
          let Vh = hh.length,
            kh = this ? this.unpack(hh, Vh) : Rb.unpack(hh, Vh);
          if (!bh) {
            for (Bh = [kh]; Oh < Vh;) xh = Oh, Bh.push(dh());
            return Bh
          }
          if (!1 === bh(kh, xh, Oh)) return;
          for (; Oh < Vh;)
            if (xh = Oh, !1 === bh(dh(), xh, Oh)) return
        } catch (xB) {
          throw xB.lastPosition = xh, xB.values = Bh, xB
        } finally {
          Qh = !1, Ob()
        }
      }
      _mergeStructures(hh, bh) {
        ih && (hh = ih.call(this, hh)), hh = hh || [], Object.isFrozen(hh) && (hh = hh.map((hh => hh.slice(0))));
        for (let Bh = 0, xh = hh.length; Bh < xh; Bh++) {
          let bh = hh[Bh];
          bh && (bh.isShared = !0, Bh >= 32 && (bh.highByte = Bh - 32 >> 5))
        }
        hh.sharedLength = hh.length;
        for (let Bh in bh || [])
          if (Bh >= 0) {
            let xh = hh[Bh],
              Vh = bh[Bh];
            Vh && (xh && ((hh.restoreStructures || (hh.restoreStructures = []))[Bh] = xh), hh[Bh] = Vh)
          } return this.structures = hh
      }
      decode(hh, bh) {
        return this.unpack(hh, bh)
      }
    }

    function dh(hh) {
      try {
        if (!th.trusted && !Qh) {
          let hh = Zh.sharedLength || 0;
          hh < Zh.length && (Zh.length = hh)
        }
        let bh;
        if (th.randomAccessStructure && Vh[Oh] < 64 && Vh[Oh] >= 32 && Ch ? (bh = Ch(Vh, Oh, kh, th), Vh = null, hh && hh.lazy || !bh || (bh = bh.toJSON()), Oh = kh) : bh = Jh(), nh && (Oh = nh.postBundlePosition, nh = null), Qh && (Zh.restoreStructures = null), Oh == kh) Zh && Zh.restoreStructures && Ih(), Zh = null, Vh = null, oh && (oh = null);
        else {
          if (Oh > kh) throw new Error("Unexpected end of MessagePack data");
          if (!Qh) {
            let hh;
            try {
              hh = JSON.stringify(bh, ((hh, bh) => "bigint" === typeof bh ? `${bh}n` : bh)).slice(0, 100)
            } catch (xB) {
              hh = "(JSON view not available " + xB + ")"
            }
            throw new Error("Data read, but end of buffer not reached " + hh)
          }
        }
        return bh
      } catch (xB) {
        throw Zh && Zh.restoreStructures && Ih(), Ob(), (xB instanceof RangeError || xB.message.startsWith("Unexpected end of buffer") || Oh > kh) && (xB.incomplete = !0), xB
      }
    }

    function Ih() {
      for (let hh in Zh.restoreStructures) Zh[hh] = Zh.restoreStructures[hh];
      Zh.restoreStructures = null
    }

    function Jh() {
      let hh = Vh[Oh++];
      if (hh < 160) {
        if (hh < 128) {
          if (hh < 64) return hh;
          {
            let bh = Zh[63 & hh] || th.getStructures && gh()[63 & hh];
            return bh ? (bh.read || (bh.read = ah(bh, 63 & hh)), bh.read()) : hh
          }
        }
        if (hh < 144) {
          if (hh -= 128, th.mapsAsObjects) {
            let bh = {};
            for (let Bh = 0; Bh < hh; Bh++) {
              let hh = Eh();
              "__proto__" === hh && (hh = "__proto_"), bh[hh] = Jh()
            }
            return bh
          } {
            let bh = new Map;
            for (let Bh = 0; Bh < hh; Bh++) bh.set(Jh(), Jh());
            return bh
          }
        } {
          hh -= 144;
          let bh = new Array(hh);
          for (let Bh = 0; Bh < hh; Bh++) bh[Bh] = Jh();
          return th.freezeData ? Object.freeze(bh) : bh
        }
      }
      if (hh < 192) {
        let bh = hh - 160;
        if (Xh >= Oh) return Rh.slice(Oh - fh, (Oh += bh) - fh);
        if (0 == Xh && kh < 140) {
          let hh = bh < 16 ? Ph(bh) : yh(bh);
          if (null != hh) return hh
        }
        return Fh(bh)
      } {
        let bh;
        switch (hh) {
          case 192:
            return null;
          case 193:
            return nh ? (bh = Jh(), bh > 0 ? nh[1].slice(nh.position1, nh.position1 += bh) : nh[0].slice(nh.position0, nh.position0 -= bh)) : lh;
          case 194:
            return !1;
          case 195:
            return !0;
          case 196:
            if (bh = Vh[Oh++], void 0 === bh) throw new Error("Unexpected end of buffer");
            return Uh(bh);
          case 197:
            return bh = Wh.getUint16(Oh), Oh += 2, Uh(bh);
          case 198:
            return bh = Wh.getUint32(Oh), Oh += 4, Uh(bh);
          case 199:
            return Ah(Vh[Oh++]);
          case 200:
            return bh = Wh.getUint16(Oh), Oh += 2, Ah(bh);
          case 201:
            return bh = Wh.getUint32(Oh), Oh += 4, Ah(bh);
          case 202:
            if (bh = Wh.getFloat32(Oh), th.useFloat32 > 2) {
              let hh = vb[(127 & Vh[Oh]) << 1 | Vh[Oh + 1] >> 7];
              return Oh += 4, (hh * bh + (bh > 0 ? .5 : -.5) | 0) / hh
            }
            return Oh += 4, bh;
          case 203:
            return bh = Wh.getFloat64(Oh), Oh += 8, bh;
          case 204:
            return Vh[Oh++];
          case 205:
            return bh = Wh.getUint16(Oh), Oh += 2, bh;
          case 206:
            return bh = Wh.getUint32(Oh), Oh += 4, bh;
          case 207:
            return "number" === th.int64AsType ? (bh = 4294967296 * Wh.getUint32(Oh), bh += Wh.getUint32(Oh + 4)) : "string" === th.int64AsType ? bh = Wh.getBigUint64(Oh).toString() : "auto" === th.int64AsType ? (bh = Wh.getBigUint64(Oh), bh <= BigInt(2) << BigInt(52) && (bh = Number(bh))) : bh = Wh.getBigUint64(Oh), Oh += 8, bh;
          case 208:
            return Wh.getInt8(Oh++);
          case 209:
            return bh = Wh.getInt16(Oh), Oh += 2, bh;
          case 210:
            return bh = Wh.getInt32(Oh), Oh += 4, bh;
          case 211:
            return "number" === th.int64AsType ? (bh = 4294967296 * Wh.getInt32(Oh), bh += Wh.getUint32(Oh + 4)) : "string" === th.int64AsType ? bh = Wh.getBigInt64(Oh).toString() : "auto" === th.int64AsType ? (bh = Wh.getBigInt64(Oh), bh >= BigInt(-2) << BigInt(52) && bh <= BigInt(2) << BigInt(52) && (bh = Number(bh))) : bh = Wh.getBigInt64(Oh), Oh += 8, bh;
          case 212:
            if (bh = Vh[Oh++], 114 == bh) return hb(63 & Vh[Oh++]);
            {
              let hh = Kh[bh];
              if (hh) return hh.read ? (Oh++, hh.read(Jh())) : hh.noBuffer ? (Oh++, hh()) : hh(Vh.subarray(Oh, ++Oh));
              throw new Error("Unknown extension " + bh)
            }
          case 213:
            return bh = Vh[Oh], 114 == bh ? (Oh++, hb(63 & Vh[Oh++], Vh[Oh++])) : Ah(2);
          case 214:
            return Ah(4);
          case 215:
            return Ah(8);
          case 216:
            return Ah(16);
          case 217:
            return bh = Vh[Oh++], Xh >= Oh ? Rh.slice(Oh - fh, (Oh += bh) - fh) : sh(bh);
          case 218:
            return bh = Wh.getUint16(Oh), Xh >= (Oh += 2) ? Rh.slice(Oh - fh, (Oh += bh) - fh) : qh(bh);
          case 219:
            return bh = Wh.getUint32(Oh), Xh >= (Oh += 4) ? Rh.slice(Oh - fh, (Oh += bh) - fh) : zh(bh);
          case 220:
            return bh = Wh.getUint16(Oh), Oh += 2, jh(bh);
          case 221:
            return bh = Wh.getUint32(Oh), Oh += 4, jh(bh);
          case 222:
            return bh = Wh.getUint16(Oh), Oh += 2, eh(bh);
          case 223:
            return bh = Wh.getUint32(Oh), Oh += 4, eh(bh);
          default:
            if (hh >= 224) return hh - 256;
            if (void 0 === hh) {
              let hh = new Error("Unexpected end of MessagePack data");
              throw hh.incomplete = !0, hh
            }
            throw new Error("Unknown MessagePack token " + hh)
        }
      }
    }
    const Sh = /^[a-zA-Z_$][a-zA-Z\d_$]*$/;

    function ah(hh, bh) {
      function Bh() {
        if (Bh.count++ > Lh) {
          let Bh = hh.read = new Function("r", "return function(){return " + (th.freezeData ? "Object.freeze" : "") + "({" + hh.map((hh => "__proto__" === hh ? "__proto_:r()" : Sh.test(hh) ? hh + ":r()" : "[" + JSON.stringify(hh) + "]:r()")).join(",") + "})}")(Jh);
          return 0 === hh.highByte && (hh.read = Nh(bh, hh.read)), Bh()
        }
        let xh = {};
        for (let bh = 0, Bh = hh.length; bh < Bh; bh++) {
          let Bh = hh[bh];
          "__proto__" === Bh && (Bh = "__proto_"), xh[Bh] = Jh()
        }
        return th.freezeData ? Object.freeze(xh) : xh
      }
      return Bh.count = 0, 0 === hh.highByte ? Nh(bh, Bh) : Bh
    }
    const Nh = (hh, bh) => function() {
      let Bh = Vh[Oh++];
      if (0 === Bh) return bh();
      let xh = hh < 32 ? -(hh + (Bh << 5)) : hh + (Bh << 5),
        kh = Zh[xh] || gh()[xh];
      if (!kh) throw new Error("Record id is not defined for " + xh);
      return kh.read || (kh.read = ah(kh, hh)), kh.read()
    };

    function gh() {
      let hh = kb((() => (Vh = null, th.getStructures())));
      return Zh = th._mergeStructures(hh, Zh)
    }
    var Fh = Dh,
      sh = Dh,
      qh = Dh,
      zh = Dh;
    let ch = !1;

    function Dh(hh) {
      let bh;
      if (hh < 16 && (bh = Ph(hh))) return bh;
      if (hh > 64 && xh) return xh.decode(Vh.subarray(Oh, Oh += hh));
      const Bh = Oh + hh,
        kh = [];
      for (bh = ""; Oh < Bh;) {
        const hh = Vh[Oh++];
        if (0 === (128 & hh)) kh.push(hh);
        else if (192 === (224 & hh)) {
          const bh = 63 & Vh[Oh++];
          kh.push((31 & hh) << 6 | bh)
        } else if (224 === (240 & hh)) {
          const bh = 63 & Vh[Oh++],
            Bh = 63 & Vh[Oh++];
          kh.push((31 & hh) << 12 | bh << 6 | Bh)
        } else if (240 === (248 & hh)) {
          let bh = (7 & hh) << 18 | (63 & Vh[Oh++]) << 12 | (63 & Vh[Oh++]) << 6 | 63 & Vh[Oh++];
          bh > 65535 && (bh -= 65536, kh.push(bh >>> 10 & 1023 | 55296), bh = 56320 | 1023 & bh), kh.push(bh)
        } else kh.push(hh);
        kh.length >= 4096 && (bh += Gh.apply(String, kh), kh.length = 0)
      }
      return kh.length > 0 && (bh += Gh.apply(String, kh)), bh
    }

    function jh(hh) {
      let bh = new Array(hh);
      for (let Bh = 0; Bh < hh; Bh++) bh[Bh] = Jh();
      return th.freezeData ? Object.freeze(bh) : bh
    }

    function eh(hh) {
      if (th.mapsAsObjects) {
        let bh = {};
        for (let Bh = 0; Bh < hh; Bh++) {
          let hh = Eh();
          "__proto__" === hh && (hh = "__proto_"), bh[hh] = Jh()
        }
        return bh
      } {
        let bh = new Map;
        for (let Bh = 0; Bh < hh; Bh++) bh.set(Jh(), Jh());
        return bh
      }
    }
    var Gh = String.fromCharCode;

    function yh(hh) {
      let bh = Oh,
        Bh = new Array(hh);
      for (let xh = 0; xh < hh; xh++) {
        const hh = Vh[Oh++];
        if ((128 & hh) > 0) return void(Oh = bh);
        Bh[xh] = hh
      }
      return Gh.apply(String, Bh)
    }

    function Ph(hh) {
      if (hh < 4) {
        if (hh < 2) {
          if (0 === hh) return "";
          {
            let hh = Vh[Oh++];
            return (128 & hh) > 1 ? void(Oh -= 1) : Gh(hh)
          }
        } {
          let bh = Vh[Oh++],
            Bh = Vh[Oh++];
          if ((128 & bh) > 0 || (128 & Bh) > 0) return void(Oh -= 2);
          if (hh < 3) return Gh(bh, Bh);
          let xh = Vh[Oh++];
          return (128 & xh) > 0 ? void(Oh -= 3) : Gh(bh, Bh, xh)
        }
      } {
        let bh = Vh[Oh++],
          Bh = Vh[Oh++],
          xh = Vh[Oh++],
          kh = Vh[Oh++];
        if ((128 & bh) > 0 || (128 & Bh) > 0 || (128 & xh) > 0 || (128 & kh) > 0) return void(Oh -= 4);
        if (hh < 6) {
          if (4 === hh) return Gh(bh, Bh, xh, kh);
          {
            let hh = Vh[Oh++];
            return (128 & hh) > 0 ? void(Oh -= 5) : Gh(bh, Bh, xh, kh, hh)
          }
        }
        if (hh < 8) {
          let vh = Vh[Oh++],
            Zh = Vh[Oh++];
          if ((128 & vh) > 0 || (128 & Zh) > 0) return void(Oh -= 6);
          if (hh < 7) return Gh(bh, Bh, xh, kh, vh, Zh);
          let Rh = Vh[Oh++];
          return (128 & Rh) > 0 ? void(Oh -= 7) : Gh(bh, Bh, xh, kh, vh, Zh, Rh)
        } {
          let vh = Vh[Oh++],
            Zh = Vh[Oh++],
            Rh = Vh[Oh++],
            nh = Vh[Oh++];
          if ((128 & vh) > 0 || (128 & Zh) > 0 || (128 & Rh) > 0 || (128 & nh) > 0) return void(Oh -= 8);
          if (hh < 10) {
            if (8 === hh) return Gh(bh, Bh, xh, kh, vh, Zh, Rh, nh);
            {
              let hh = Vh[Oh++];
              return (128 & hh) > 0 ? void(Oh -= 9) : Gh(bh, Bh, xh, kh, vh, Zh, Rh, nh, hh)
            }
          }
          if (hh < 12) {
            let oh = Vh[Oh++],
              Wh = Vh[Oh++];
            if ((128 & oh) > 0 || (128 & Wh) > 0) return void(Oh -= 10);
            if (hh < 11) return Gh(bh, Bh, xh, kh, vh, Zh, Rh, nh, oh, Wh);
            let Th = Vh[Oh++];
            return (128 & Th) > 0 ? void(Oh -= 11) : Gh(bh, Bh, xh, kh, vh, Zh, Rh, nh, oh, Wh, Th)
          } {
            let oh = Vh[Oh++],
              Wh = Vh[Oh++],
              Th = Vh[Oh++],
              Hh = Vh[Oh++];
            if ((128 & oh) > 0 || (128 & Wh) > 0 || (128 & Th) > 0 || (128 & Hh) > 0) return void(Oh -= 12);
            if (hh < 14) {
              if (12 === hh) return Gh(bh, Bh, xh, kh, vh, Zh, Rh, nh, oh, Wh, Th, Hh);
              {
                let hh = Vh[Oh++];
                return (128 & hh) > 0 ? void(Oh -= 13) : Gh(bh, Bh, xh, kh, vh, Zh, Rh, nh, oh, Wh, Th, Hh, hh)
              }
            } {
              let th = Vh[Oh++],
                fh = Vh[Oh++];
              if ((128 & th) > 0 || (128 & fh) > 0) return void(Oh -= 14);
              if (hh < 15) return Gh(bh, Bh, xh, kh, vh, Zh, Rh, nh, oh, Wh, Th, Hh, th, fh);
              let Xh = Vh[Oh++];
              return (128 & Xh) > 0 ? void(Oh -= 15) : Gh(bh, Bh, xh, kh, vh, Zh, Rh, nh, oh, Wh, Th, Hh, th, fh, Xh)
            }
          }
        }
      }
    }

    function rh() {
      let hh, bh = Vh[Oh++];
      if (bh < 192) hh = bh - 160;
      else switch (bh) {
        case 217:
          hh = Vh[Oh++];
          break;
        case 218:
          hh = Wh.getUint16(Oh), Oh += 2;
          break;
        case 219:
          hh = Wh.getUint32(Oh), Oh += 4;
          break;
        default:
          throw new Error("Expected string")
      }
      return Dh(hh)
    }

    function Uh(hh) {
      return th.copyBuffers ? Uint8Array.prototype.slice.call(Vh, Oh, Oh += hh) : Vh.subarray(Oh, Oh += hh)
    }

    function Ah(hh) {
      let bh = Vh[Oh++];
      if (Kh[bh]) {
        let Bh;
        return Kh[bh](Vh.subarray(Oh, Bh = Oh += hh), (hh => {
          Oh = hh;
          try {
            return Jh()
          } finally {
            Oh = Bh
          }
        }))
      }
      throw new Error("Unknown extension type " + bh)
    }
    var Mh = new Array(4096);

    function Eh() {
      let hh = Vh[Oh++];
      if (!(hh >= 160 && hh < 192)) return Oh--, uh(Jh());
      if (hh -= 160, Xh >= Oh) return Rh.slice(Oh - fh, (Oh += hh) - fh);
      if (!(0 == Xh && kh < 180)) return Fh(hh);
      let bh, Bh = 4095 & (hh << 5 ^ (hh > 1 ? Wh.getUint16(Oh) : hh > 0 ? Vh[Oh] : 0)),
        xh = Mh[Bh],
        vh = Oh,
        Zh = Oh + hh - 3,
        nh = 0;
      if (xh && xh.bytes == hh) {
        for (; vh < Zh;) {
          if (bh = Wh.getUint32(vh), bh != xh[nh++]) {
            vh = 1879048192;
            break
          }
          vh += 4
        }
        for (Zh += 3; vh < Zh;)
          if (bh = Vh[vh++], bh != xh[nh++]) {
            vh = 1879048192;
            break
          } if (vh === Zh) return Oh = vh, xh.string;
        Zh -= 3, vh = Oh
      }
      for (xh = [], Mh[Bh] = xh, xh.bytes = hh; vh < Zh;) bh = Wh.getUint32(vh), xh.push(bh), vh += 4;
      for (Zh += 3; vh < Zh;) bh = Vh[vh++], xh.push(bh);
      let oh = hh < 16 ? Ph(hh) : yh(hh);
      return xh.string = null != oh ? oh : Fh(hh)
    }

    function uh(hh) {
      if ("string" === typeof hh) return hh;
      if ("number" === typeof hh || "boolean" === typeof hh || "bigint" === typeof hh) return hh.toString();
      if (null == hh) return hh + "";
      if (th.allowArraysInMapKeys && Array.isArray(hh) && hh.flat().every((hh => ["string", "number", "boolean", "bigint"].includes(typeof hh)))) return hh.flat().toString();
      throw new Error("Invalid property type for record: " + typeof hh)
    }
    const hb = (hh, bh) => {
      let Bh = Jh().map(uh),
        xh = hh;
      void 0 !== bh && (hh = hh < 32 ? -((bh << 5) + hh) : (bh << 5) + hh, Bh.highByte = bh);
      let Vh = Zh[hh];
      return Vh && (Vh.isShared || Qh) && ((Zh.restoreStructures || (Zh.restoreStructures = []))[hh] = Vh), Zh[hh] = Bh, Bh.read = ah(Bh, xh), Bh.read()
    };
    Kh[0] = () => {}, Kh[0].noBuffer = !0, Kh[66] = hh => {
      let bh = hh.length,
        Bh = BigInt(128 & hh[0] ? hh[0] - 256 : hh[0]);
      for (let xh = 1; xh < bh; xh++) Bh <<= BigInt(8), Bh += BigInt(hh[xh]);
      return Bh
    };
    let bb = {
      Error: Error,
      TypeError: TypeError,
      ReferenceError: ReferenceError
    };
    Kh[101] = () => {
      let hh = Jh();
      return (bb[hh[0]] || Error)(hh[1], {
        cause: hh[2]
      })
    }, Kh[105] = hh => {
      if (!1 === th.structuredClone) throw new Error("Structured clone extension is disabled");
      let bh = Wh.getUint32(Oh - 4);
      oh || (oh = new Map);
      let Bh, xh = Vh[Oh];
      Bh = xh >= 144 && xh < 160 || 220 == xh || 221 == xh ? [] : {};
      let kh = {
        target: Bh
      };
      oh.set(bh, kh);
      let vh = Jh();
      return kh.used ? Object.assign(Bh, vh) : (kh.target = vh, vh)
    }, Kh[112] = hh => {
      if (!1 === th.structuredClone) throw new Error("Structured clone extension is disabled");
      let bh = Wh.getUint32(Oh - 4),
        Bh = oh.get(bh);
      return Bh.used = !0, Bh.target
    }, Kh[115] = () => new Set(Jh());
    const Bb = ["Int8", "Uint8", "Uint8Clamped", "Int16", "Uint16", "Int32", "Uint32", "Float32", "Float64", "BigInt64", "BigUint64"].map((hh => hh + "Array"));
    let xb = "object" === typeof globalThis ? globalThis : window;
    Kh[116] = hh => {
      let bh = hh[0],
        Bh = Bb[bh];
      if (!Bh) {
        if (16 === bh) {
          let bh = new ArrayBuffer(hh.length - 1);
          return new Uint8Array(bh).set(hh.subarray(1)), bh
        }
        throw new Error("Could not find typed array for code " + bh)
      }
      return new xb[Bh](Uint8Array.prototype.slice.call(hh, 1).buffer)
    }, Kh[120] = () => {
      let hh = Jh();
      return new RegExp(hh[0], hh[1])
    };
    const Vb = [];

    function kb(hh) {
      Yh && Yh();
      let bh = kh,
        Bh = Oh,
        xh = Hh,
        vh = fh,
        Kh = Xh,
        mh = Rh,
        wh = Th,
        lh = oh,
        Ch = nh,
        ih = new Uint8Array(Vh.slice(0, kh)),
        Lh = Zh,
        ph = Zh.slice(0, Zh.length),
        dh = th,
        Ih = Qh,
        Jh = hh();
      return kh = bh, Oh = Bh, Hh = xh, fh = vh, Xh = Kh, Rh = mh, Th = wh, oh = lh, nh = Ch, Vh = ih, Qh = Ih, (Zh = Lh).splice(0, Zh.length, ...ph), th = dh, Wh = new DataView(Vh.buffer, Vh.byteOffset, Vh.byteLength), Jh
    }

    function Ob() {
      Vh = null, oh = null, Zh = null
    }
    Kh[98] = hh => {
      let bh = (hh[0] << 24) + (hh[1] << 16) + (hh[2] << 8) + hh[3],
        Bh = Oh;
      return Oh += bh - hh.length, nh = Vb, (nh = [rh(), rh()]).position0 = 0, nh.position1 = 0, nh.postBundlePosition = Oh, Oh = Bh, Jh()
    }, Kh[255] = hh => 4 == hh.length ? new Date(1e3 * (16777216 * hh[0] + (hh[1] << 16) + (hh[2] << 8) + hh[3])) : 8 == hh.length ? new Date(((hh[0] << 22) + (hh[1] << 14) + (hh[2] << 6) + (hh[3] >> 2)) / 1e6 + 1e3 * (4294967296 * (3 & hh[3]) + 16777216 * hh[4] + (hh[5] << 16) + (hh[6] << 8) + hh[7])) : 12 == hh.length ? new Date(((hh[0] << 24) + (hh[1] << 16) + (hh[2] << 8) + hh[3]) / 1e6 + 1e3 * ((128 & hh[4] ? -281474976710656 : 0) + 1099511627776 * hh[6] + 4294967296 * hh[7] + 16777216 * hh[8] + (hh[9] << 16) + (hh[10] << 8) + hh[11])) : new Date("invalid");
    const vb = new Array(147);
    for (let VB = 0; VB < 256; VB++) vb[VB] = +("1e" + Math.floor(45.15 - .30103 * VB));
    const Zb = ph;
    var Rb = new ph({
      useRecords: !1
    });
    const nb = Rb.unpack,
      ob = Rb.unpackMultiple,
      Wb = Rb.unpack,
      Tb = {
        NEVER: 0,
        ALWAYS: 1,
        DECIMAL_ROUND: 3,
        DECIMAL_FIT: 4
      };
    let Hb, tb, fb, Xb = new Float32Array(1),
      Kb = new Uint8Array(Xb.buffer, 0, 4);

    function mb(hh) {
      Xb[0] = hh;
      let bh = vb[(127 & Kb[3]) << 1 | Kb[2] >> 7];
      return (bh * hh + (hh > 0 ? .5 : -.5) | 0) / bh
    }
    try {
      Hb = new TextEncoder
    } catch (xB) {}
    const wb = "undefined" !== typeof Buffer,
      lb = wb ? function(hh) {
        return Buffer.allocUnsafeSlow(hh)
      } : Uint8Array,
      Cb = wb ? Buffer : Uint8Array,
      ib = wb ? 4294967296 : 2144337920;
    let Yb, Qb, Lb, pb, db, Ib = 0,
      Jb = null;
    const Sb = /[\u0080-\uFFFF]/,
      ab = Symbol("record-id");
    class Nb extends ph {
      constructor(hh) {
        let bh, Bh, xh, Vh;
        super(hh), this.offset = 0;
        let kh = Cb.prototype.utf8Write ? function(hh, bh) {
            return Yb.utf8Write(hh, bh, Yb.byteLength - bh)
          } : !(!Hb || !Hb.encodeInto) && function(hh, bh) {
            return Hb.encodeInto(hh, Yb.subarray(bh)).written
          },
          Oh = this;
        hh || (hh = {});
        let vh = hh && hh.sequential,
          Zh = hh.structures || hh.saveStructures,
          Rh = hh.maxSharedStructures;
        if (null == Rh && (Rh = Zh ? 32 : 0), Rh > 8160) throw new Error("Maximum maxSharedStructure is 8160");
        hh.structuredClone && void 0 == hh.moreTypes && (this.moreTypes = !0);
        let nh = hh.maxOwnStructures;
        null == nh && (nh = Zh ? 32 : 64), this.structures || 0 == hh.useRecords || (this.structures = []);
        let oh = Rh > 32 || nh + Rh > 64,
          Wh = Rh + 64,
          Th = Rh + nh + 64;
        if (Th > 8256) throw new Error("Maximum maxSharedStructure + maxOwnStructure is 8192");
        let Hh = [],
          th = 0,
          fh = 0;
        this.pack = this.encode = function(hh, kh) {
          if (Yb || (Yb = new lb(8192), Lb = Yb.dataView || (Yb.dataView = new DataView(Yb.buffer, 0, 8192)), Ib = 0), pb = Yb.length - 10, pb - Ib < 2048 ? (Yb = new lb(Yb.length), Lb = Yb.dataView || (Yb.dataView = new DataView(Yb.buffer, 0, Yb.length)), pb = Yb.length - 10, Ib = 0) : Ib = Ib + 7 & 2147483640, bh = Ib, kh & Eb && (Ib += 255 & kh), Vh = Oh.structuredClone ? new Map : null, Oh.bundleStrings && "string" !== typeof hh ? (Jb = [], Jb.size = 1 / 0) : Jb = null, xh = Oh.structures, xh) {
            xh.uninitialized && (xh = Oh._mergeStructures(Oh.getStructures()));
            let hh = xh.sharedLength || 0;
            if (hh > Rh) throw new Error("Shared structures is larger than maximum shared structures, try increasing maxSharedStructures to " + xh.sharedLength);
            if (!xh.transitions) {
              xh.transitions = Object.create(null);
              for (let bh = 0; bh < hh; bh++) {
                let hh = xh[bh];
                if (!hh) continue;
                let Bh, Vh = xh.transitions;
                for (let bh = 0, xh = hh.length; bh < xh; bh++) {
                  let xh = hh[bh];
                  Bh = Vh[xh], Bh || (Bh = Vh[xh] = Object.create(null)), Vh = Bh
                }
                Vh[ab] = bh + 64
              }
              this.lastNamedStructuresLength = hh
            }
            vh || (xh.nextId = hh + 64)
          }
          let Zh;
          Bh && (Bh = !1);
          try {
            Oh.randomAccessStructure && hh && hh.constructor && hh.constructor === Object ? ph(hh) : mh(hh);
            let Bh = Jb;
            if (Jb && qb(bh, mh, 0), Vh && Vh.idsToInsert) {
              let hh = Vh.idsToInsert.sort(((hh, bh) => hh.offset > bh.offset ? 1 : -1)),
                xh = hh.length,
                kh = -1;
              for (; Bh && xh > 0;) {
                let Vh = hh[--xh].offset + bh;
                Vh < Bh.stringsPosition + bh && -1 === kh && (kh = 0), Vh > Bh.position + bh ? kh >= 0 && (kh += 6) : (kh >= 0 && (Lb.setUint32(Bh.position + bh, Lb.getUint32(Bh.position + bh) + kh), kh = -1), Bh = Bh.previous, xh++)
              }
              kh >= 0 && Bh && Lb.setUint32(Bh.position + bh, Lb.getUint32(Bh.position + bh) + kh), Ib += 6 * hh.length, Ib > pb && Yh(Ib), Oh.offset = Ib;
              let vh = function(hh, bh) {
                let Bh, xh = 6 * bh.length,
                  Vh = hh.length - xh;
                for (; Bh = bh.pop();) {
                  let bh = Bh.offset,
                    kh = Bh.id;
                  hh.copyWithin(bh + xh, bh, Vh), xh -= 6;
                  let Oh = bh + xh;
                  hh[Oh++] = 214, hh[Oh++] = 105, hh[Oh++] = kh >> 24, hh[Oh++] = kh >> 16 & 255, hh[Oh++] = kh >> 8 & 255, hh[Oh++] = 255 & kh, Vh = bh
                }
                return hh
              }(Yb.subarray(bh, Ib), hh);
              return Vh = null, vh
            }
            return Oh.offset = Ib, kh & Ab ? (Yb.start = bh, Yb.end = Ib, Yb) : Yb.subarray(bh, Ib)
          } catch (xB) {
            throw Zh = xB, xB
          } finally {
            if (xh && (Xh(), Bh && Oh.saveStructures)) {
              let Bh = xh.sharedLength || 0,
                Vh = Yb.subarray(bh, Ib),
                vh = cb(xh, Oh);
              if (!Zh) return !1 === Oh.saveStructures(vh, vh.isCompatible) ? Oh.pack(hh, kh) : (Oh.lastNamedStructuresLength = Bh, Yb.length > 1073741824 && (Yb = null), Vh)
            }
            Yb.length > 1073741824 && (Yb = null), kh & Mb && (Ib = bh)
          }
        };
        const Xh = () => {
            fh < 10 && fh++;
            let hh = xh.sharedLength || 0;
            if (xh.length > hh && !vh && (xh.length = hh), th > 1e4) xh.transitions = null, fh = 0, th = 0, Hh.length > 0 && (Hh = []);
            else if (Hh.length > 0 && !vh) {
              for (let hh = 0, bh = Hh.length; hh < bh; hh++) Hh[hh][ab] = 0;
              Hh = []
            }
          },
          Kh = hh => {
            var bh = hh.length;
            bh < 16 ? Yb[Ib++] = 144 | bh : bh < 65536 ? (Yb[Ib++] = 220, Yb[Ib++] = bh >> 8, Yb[Ib++] = 255 & bh) : (Yb[Ib++] = 221, Lb.setUint32(Ib, bh), Ib += 4);
            for (let Bh = 0; Bh < bh; Bh++) mh(hh[Bh])
          },
          mh = hh => {
            Ib > pb && (Yb = Yh(Ib));
            var Bh, xh = typeof hh;
            if ("string" === xh) {
              let xh, Vh = hh.length;
              if (Jb && Vh >= 4 && Vh < 4096) {
                if ((Jb.size += Vh) > 21760) {
                  let hh, Bh, xh = (Jb[0] ? 3 * Jb[0].length + Jb[1].length : 0) + 10;
                  Ib + xh > pb && (Yb = Yh(Ib + xh)), Jb.position ? (Bh = Jb, Yb[Ib] = 200, Ib += 3, Yb[Ib++] = 98, hh = Ib - bh, Ib += 4, qb(bh, mh, 0), Lb.setUint16(hh + bh - 3, Ib - bh - hh)) : (Yb[Ib++] = 214, Yb[Ib++] = 98, hh = Ib - bh, Ib += 4), Jb = ["", ""], Jb.previous = Bh, Jb.size = 0, Jb.position = hh
                }
                let Bh = Sb.test(hh);
                return Jb[Bh ? 0 : 1] += hh, Yb[Ib++] = 193, void mh(Bh ? -Vh : Vh)
              }
              xh = Vh < 32 ? 1 : Vh < 256 ? 2 : Vh < 65536 ? 3 : 5;
              let Oh = 3 * Vh;
              if (Ib + Oh > pb && (Yb = Yh(Ib + Oh)), Vh < 64 || !kh) {
                let bh, kh, Oh, vh = Ib + xh;
                for (bh = 0; bh < Vh; bh++) kh = hh.charCodeAt(bh), kh < 128 ? Yb[vh++] = kh : kh < 2048 ? (Yb[vh++] = kh >> 6 | 192, Yb[vh++] = 63 & kh | 128) : 55296 === (64512 & kh) && 56320 === (64512 & (Oh = hh.charCodeAt(bh + 1))) ? (kh = 65536 + ((1023 & kh) << 10) + (1023 & Oh), bh++, Yb[vh++] = kh >> 18 | 240, Yb[vh++] = kh >> 12 & 63 | 128, Yb[vh++] = kh >> 6 & 63 | 128, Yb[vh++] = 63 & kh | 128) : (Yb[vh++] = kh >> 12 | 224, Yb[vh++] = kh >> 6 & 63 | 128, Yb[vh++] = 63 & kh | 128);
                Bh = vh - Ib - xh
              } else Bh = kh(hh, Ib + xh);
              Bh < 32 ? Yb[Ib++] = 160 | Bh : Bh < 256 ? (xh < 2 && Yb.copyWithin(Ib + 2, Ib + 1, Ib + 1 + Bh), Yb[Ib++] = 217, Yb[Ib++] = Bh) : Bh < 65536 ? (xh < 3 && Yb.copyWithin(Ib + 3, Ib + 2, Ib + 2 + Bh), Yb[Ib++] = 218, Yb[Ib++] = Bh >> 8, Yb[Ib++] = 255 & Bh) : (xh < 5 && Yb.copyWithin(Ib + 5, Ib + 3, Ib + 3 + Bh), Yb[Ib++] = 219, Lb.setUint32(Ib, Bh), Ib += 4), Ib += Bh
            } else if ("number" === xh)
              if (hh >>> 0 === hh) hh < 32 || hh < 128 && !1 === this.useRecords || hh < 64 && !this.randomAccessStructure ? Yb[Ib++] = hh : hh < 256 ? (Yb[Ib++] = 204, Yb[Ib++] = hh) : hh < 65536 ? (Yb[Ib++] = 205, Yb[Ib++] = hh >> 8, Yb[Ib++] = 255 & hh) : (Yb[Ib++] = 206, Lb.setUint32(Ib, hh), Ib += 4);
              else if ((hh | 0) === hh) hh >= -32 ? Yb[Ib++] = 256 + hh : hh >= -128 ? (Yb[Ib++] = 208, Yb[Ib++] = hh + 256) : hh >= -32768 ? (Yb[Ib++] = 209, Lb.setInt16(Ib, hh), Ib += 2) : (Yb[Ib++] = 210, Lb.setInt32(Ib, hh), Ib += 4);
            else {
              let bh;
              if ((bh = this.useFloat32) > 0 && hh < 4294967296 && hh >= -2147483648) {
                let Bh;
                if (Yb[Ib++] = 202, Lb.setFloat32(Ib, hh), bh < 4 || ((Bh = hh * vb[(127 & Yb[Ib]) << 1 | Yb[Ib + 1] >> 7]) | 0) === Bh) return void(Ib += 4);
                Ib--
              }
              Yb[Ib++] = 203, Lb.setFloat64(Ib, hh), Ib += 8
            } else if ("object" === xh || "function" === xh)
              if (hh) {
                if (Vh) {
                  let Bh = Vh.get(hh);
                  if (Bh) {
                    if (!Bh.id) {
                      let hh = Vh.idsToInsert || (Vh.idsToInsert = []);
                      Bh.id = hh.push(Bh)
                    }
                    return Yb[Ib++] = 214, Yb[Ib++] = 112, Lb.setUint32(Ib, Bh.id), void(Ib += 4)
                  }
                  Vh.set(hh, {
                    offset: Ib - bh
                  })
                }
                let kh = hh.constructor;
                if (kh === Object) ih(hh);
                else if (kh === Array) Kh(hh);
                else if (kh === Map)
                  if (this.mapAsEmptyObject) Yb[Ib++] = 128;
                  else {
                    (Bh = hh.size) < 16 ? Yb[Ib++] = 128 | Bh : Bh < 65536 ? (Yb[Ib++] = 222, Yb[Ib++] = Bh >> 8, Yb[Ib++] = 255 & Bh) : (Yb[Ib++] = 223, Lb.setUint32(Ib, Bh), Ib += 4);
                    for (let [bh, Bh] of hh) mh(bh), mh(Bh)
                  }
                else {
                  for (let bh = 0, Bh = tb.length; bh < Bh; bh++) {
                    if (hh instanceof fb[bh]) {
                      let Bh = tb[bh];
                      if (Bh.write) {
                        Bh.type && (Yb[Ib++] = 212, Yb[Ib++] = Bh.type, Yb[Ib++] = 0);
                        let bh = Bh.write.call(this, hh);
                        return void(bh === hh ? Array.isArray(hh) ? Kh(hh) : ih(hh) : mh(bh))
                      }
                      let xh, Vh = Yb,
                        kh = Lb,
                        Oh = Ib;
                      Yb = null;
                      try {
                        xh = Bh.pack.call(this, hh, (hh => (Yb = Vh, Vh = null, Ib += hh, Ib > pb && Yh(Ib), {
                          target: Yb,
                          targetView: Lb,
                          position: Ib - hh
                        })), mh)
                      } finally {
                        Vh && (Yb = Vh, Lb = kh, Ib = Oh, pb = Yb.length - 10)
                      }
                      return void(xh && (xh.length + Ib > pb && Yh(xh.length + Ib), Ib = sb(xh, Yb, Ib, Bh.type)))
                    }
                  }
                  if (Array.isArray(hh)) Kh(hh);
                  else {
                    if (hh.toJSON) {
                      const bh = hh.toJSON();
                      if (bh !== hh) return mh(bh)
                    }
                    if ("function" === xh) return mh(this.writeFunction && this.writeFunction(hh));
                    ih(hh)
                  }
                }
              } else Yb[Ib++] = 192;
            else if ("boolean" === xh) Yb[Ib++] = hh ? 195 : 194;
            else if ("bigint" === xh) {
              if (hh < BigInt(1) << BigInt(63) && hh >= -(BigInt(1) << BigInt(63))) Yb[Ib++] = 211, Lb.setBigInt64(Ib, hh);
              else if (hh < BigInt(1) << BigInt(64) && hh > 0) Yb[Ib++] = 207, Lb.setBigUint64(Ib, hh);
              else {
                if (!this.largeBigIntToFloat) {
                  if (this.largeBigIntToString) return mh(hh.toString());
                  if (this.useBigIntExtension && hh < BigInt(2) ** BigInt(1023) && hh > -(BigInt(2) ** BigInt(1023))) {
                    Yb[Ib++] = 199, Ib++, Yb[Ib++] = 66;
                    let bh, Bh = [];
                    do {
                      let xh = hh & BigInt(255);
                      bh = (xh & BigInt(128)) === (hh < BigInt(0) ? BigInt(128) : BigInt(0)), Bh.push(xh), hh >>= BigInt(8)
                    } while (hh !== BigInt(0) && hh !== BigInt(-1) || !bh);
                    Yb[Ib - 2] = Bh.length;
                    for (let hh = Bh.length; hh > 0;) Yb[Ib++] = Number(Bh[--hh]);
                    return
                  }
                  throw new RangeError(hh + " was too large to fit in MessagePack 64-bit integer format, use useBigIntExtension, or set largeBigIntToFloat to convert to float-64, or set largeBigIntToString to convert to string")
                }
                Yb[Ib++] = 203, Lb.setFloat64(Ib, Number(hh))
              }
              Ib += 8
            } else {
              if ("undefined" !== xh) throw new Error("Unknown type: " + xh);
              this.encodeUndefinedAsNil ? Yb[Ib++] = 192 : (Yb[Ib++] = 212, Yb[Ib++] = 0, Yb[Ib++] = 0)
            }
          },
          wh = this.variableMapSize || this.coercibleKeyAsNumber || this.skipValues ? hh => {
            let bh;
            if (this.skipValues) {
              bh = [];
              for (let Bh in hh) "function" === typeof hh.hasOwnProperty && !hh.hasOwnProperty(Bh) || this.skipValues.includes(hh[Bh]) || bh.push(Bh)
            } else bh = Object.keys(hh);
            let Bh, xh = bh.length;
            if (xh < 16 ? Yb[Ib++] = 128 | xh : xh < 65536 ? (Yb[Ib++] = 222, Yb[Ib++] = xh >> 8, Yb[Ib++] = 255 & xh) : (Yb[Ib++] = 223, Lb.setUint32(Ib, xh), Ib += 4), this.coercibleKeyAsNumber)
              for (let Vh = 0; Vh < xh; Vh++) {
                Bh = bh[Vh];
                let xh = Number(Bh);
                mh(isNaN(xh) ? Bh : xh), mh(hh[Bh])
              } else
                for (let Vh = 0; Vh < xh; Vh++) mh(Bh = bh[Vh]), mh(hh[Bh])
          } : hh => {
            Yb[Ib++] = 222;
            let Bh = Ib - bh;
            Ib += 2;
            let xh = 0;
            for (let bh in hh)("function" !== typeof hh.hasOwnProperty || hh.hasOwnProperty(bh)) && (mh(bh), mh(hh[bh]), xh++);
            if (xh > 65535) throw new Error('Object is too large to serialize with fast 16-bit map size, use the "variableMapSize" option to serialize this object');
            Yb[Bh++ + bh] = xh >> 8, Yb[Bh + bh] = 255 & xh
          },
          lh = !1 === this.useRecords ? wh : hh.progressiveRecords && !oh ? hh => {
            let Bh, Vh, kh = xh.transitions || (xh.transitions = Object.create(null)),
              Oh = Ib++ - bh;
            for (let vh in hh)
              if ("function" !== typeof hh.hasOwnProperty || hh.hasOwnProperty(vh)) {
                if (Bh = kh[vh], Bh) kh = Bh;
                else {
                  let Zh = Object.keys(hh),
                    Rh = kh;
                  kh = xh.transitions;
                  let nh = 0;
                  for (let hh = 0, bh = Zh.length; hh < bh; hh++) {
                    let bh = Zh[hh];
                    Bh = kh[bh], Bh || (Bh = kh[bh] = Object.create(null), nh++), kh = Bh
                  }
                  Oh + bh + 1 == Ib ? (Ib--, Qh(kh, Zh, nh)) : Lh(kh, Zh, Oh, nh), Vh = !0, kh = Rh[vh]
                }
                mh(hh[vh])
              } if (!Vh) {
              let Bh = kh[ab];
              Bh ? Yb[Oh + bh] = Bh : Lh(kh, Object.keys(hh), Oh, 0)
            }
          } : hh => {
            let bh, Bh = xh.transitions || (xh.transitions = Object.create(null)),
              Vh = 0;
            for (let xh in hh)("function" !== typeof hh.hasOwnProperty || hh.hasOwnProperty(xh)) && (bh = Bh[xh], bh || (bh = Bh[xh] = Object.create(null), Vh++), Bh = bh);
            let kh = Bh[ab];
            kh ? kh >= 96 && oh ? (Yb[Ib++] = 96 + (31 & (kh -= 96)), Yb[Ib++] = kh >> 5) : Yb[Ib++] = kh : Qh(Bh, Bh.__keys__ || Object.keys(hh), Vh);
            for (let xh in hh)("function" !== typeof hh.hasOwnProperty || hh.hasOwnProperty(xh)) && mh(hh[xh])
          },
          Ch = "function" == typeof this.useRecords && this.useRecords,
          ih = Ch ? hh => {
            Ch(hh) ? lh(hh) : wh(hh)
          } : lh,
          Yh = hh => {
            let Bh;
            if (hh > 16777216) {
              if (hh - bh > ib) throw new Error("Packed buffer would be larger than maximum buffer size");
              Bh = Math.min(ib, 4096 * Math.round(Math.max((hh - bh) * (hh > 67108864 ? 1.25 : 2), 4194304) / 4096))
            } else Bh = 1 + (Math.max(hh - bh << 2, Yb.length - 1) >> 12) << 12;
            let xh = new lb(Bh);
            return Lb = xh.dataView || (xh.dataView = new DataView(xh.buffer, 0, Bh)), hh = Math.min(hh, Yb.length), Yb.copy ? Yb.copy(xh, 0, bh, hh) : xh.set(Yb.slice(bh, hh)), Ib -= bh, bh = 0, pb = xh.length - 10, Yb = xh
          },
          Qh = (hh, bh, Vh) => {
            let kh = xh.nextId;
            kh || (kh = 64), kh < Wh && this.shouldShareStructure && !this.shouldShareStructure(bh) ? (kh = xh.nextOwnId, kh < Th || (kh = Wh), xh.nextOwnId = kh + 1) : (kh >= Th && (kh = Wh), xh.nextId = kh + 1);
            let Oh = bh.highByte = kh >= 96 && oh ? kh - 96 >> 5 : -1;
            hh[ab] = kh, hh.__keys__ = bh, xh[kh - 64] = bh, kh < Wh ? (bh.isShared = !0, xh.sharedLength = kh - 63, Bh = !0, Oh >= 0 ? (Yb[Ib++] = 96 + (31 & kh), Yb[Ib++] = Oh) : Yb[Ib++] = kh) : (Oh >= 0 ? (Yb[Ib++] = 213, Yb[Ib++] = 114, Yb[Ib++] = 96 + (31 & kh), Yb[Ib++] = Oh) : (Yb[Ib++] = 212, Yb[Ib++] = 114, Yb[Ib++] = kh), Vh && (th += fh * Vh), Hh.length >= nh && (Hh.shift()[ab] = 0), Hh.push(hh), mh(bh))
          },
          Lh = (hh, Bh, xh, Vh) => {
            let kh = Yb,
              Oh = Ib,
              vh = pb,
              Zh = bh;
            Yb = Qb, Ib = 0, bh = 0, Yb || (Qb = Yb = new lb(8192)), pb = Yb.length - 10, Qh(hh, Bh, Vh), Qb = Yb;
            let Rh = Ib;
            if (Yb = kh, Ib = Oh, pb = vh, bh = Zh, Rh > 1) {
              let hh = Ib + Rh - 1;
              hh > pb && Yh(hh);
              let Bh = xh + bh;
              Yb.copyWithin(Bh + Rh, Bh + 1, Ib), Yb.set(Qb.slice(0, Rh), Bh), Ib = hh
            } else Yb[xh + bh] = Qb[0]
          },
          ph = hh => {
            let Vh = db(hh, Yb, bh, Ib, xh, Yh, ((hh, bh, xh) => {
              if (xh) return Bh = !0;
              Ib = bh;
              let Vh = Yb;
              return mh(hh), Xh(), Vh !== Yb ? {
                position: Ib,
                targetView: Lb,
                target: Yb
              } : Ib
            }), this);
            if (0 === Vh) return ih(hh);
            Ib = Vh
          }
      }
      useBuffer(hh) {
        Yb = hh, Lb = Yb.dataView || (Yb.dataView = new DataView(Yb.buffer, Yb.byteOffset, Yb.byteLength)), Ib = 0
      }
      set position(hh) {
        Ib = hh
      }
      get position() {
        return Ib
      }
      set buffer(hh) {
        Yb = hh
      }
      get buffer() {
        return Yb
      }
      clearSharedData() {
        this.structures && (this.structures = []), this.typedStructs && (this.typedStructs = [])
      }
    }

    function gb(hh, bh, Bh, xh) {
      let Vh = hh.byteLength;
      if (Vh + 1 < 256) {
        var {
          target: kh,
          position: Oh
        } = Bh(4 + Vh);
        kh[Oh++] = 199, kh[Oh++] = Vh + 1
      } else if (Vh + 1 < 65536) {
        var {
          target: kh,
          position: Oh
        } = Bh(5 + Vh);
        kh[Oh++] = 200, kh[Oh++] = Vh + 1 >> 8, kh[Oh++] = Vh + 1 & 255
      } else {
        var {
          target: kh,
          position: Oh,
          targetView: vh
        } = Bh(7 + Vh);
        kh[Oh++] = 201, vh.setUint32(Oh, Vh + 1), Oh += 4
      }
      kh[Oh++] = 116, kh[Oh++] = bh, hh.buffer || (hh = new Uint8Array(hh)), kh.set(new Uint8Array(hh.buffer, hh.byteOffset, hh.byteLength), Oh)
    }

    function Fb(hh, bh) {
      let Bh = hh.byteLength;
      var xh, Vh;
      if (Bh < 256) {
        var {
          target: xh,
          position: Vh
        } = bh(Bh + 2);
        xh[Vh++] = 196, xh[Vh++] = Bh
      } else if (Bh < 65536) {
        var {
          target: xh,
          position: Vh
        } = bh(Bh + 3);
        xh[Vh++] = 197, xh[Vh++] = Bh >> 8, xh[Vh++] = 255 & Bh
      } else {
        var {
          target: xh,
          position: Vh,
          targetView: kh
        } = bh(Bh + 5);
        xh[Vh++] = 198, kh.setUint32(Vh, Bh), Vh += 4
      }
      xh.set(hh, Vh)
    }

    function sb(hh, bh, Bh, xh) {
      let Vh = hh.length;
      switch (Vh) {
        case 1:
          bh[Bh++] = 212;
          break;
        case 2:
          bh[Bh++] = 213;
          break;
        case 4:
          bh[Bh++] = 214;
          break;
        case 8:
          bh[Bh++] = 215;
          break;
        case 16:
          bh[Bh++] = 216;
          break;
        default:
          Vh < 256 ? (bh[Bh++] = 199, bh[Bh++] = Vh) : Vh < 65536 ? (bh[Bh++] = 200, bh[Bh++] = Vh >> 8, bh[Bh++] = 255 & Vh) : (bh[Bh++] = 201, bh[Bh++] = Vh >> 24, bh[Bh++] = Vh >> 16 & 255, bh[Bh++] = Vh >> 8 & 255, bh[Bh++] = 255 & Vh)
      }
      return bh[Bh++] = xh, bh.set(hh, Bh), Bh += Vh
    }

    function qb(hh, bh, Bh) {
      if (Jb.length > 0) {
        Lb.setUint32(Jb.position + hh, Ib + Bh - Jb.position - hh), Jb.stringsPosition = Ib - hh;
        let xh = Jb;
        Jb = null, bh(xh[0]), bh(xh[1])
      }
    }

    function zb(hh) {
      if (hh.Class) {
        if (!hh.pack && !hh.write) throw new Error("Extension has no pack or write function");
        if (hh.pack && !hh.type) throw new Error("Extension has no type (numeric code to identify the extension)");
        fb.unshift(hh.Class), tb.unshift(hh)
      }! function(hh) {
        hh.unpack ? Kh[hh.type] = hh.unpack : Kh[hh.type] = hh
      }(hh)
    }

    function cb(hh, bh) {
      return hh.isCompatible = hh => {
        let Bh = !hh || (bh.lastNamedStructuresLength || 0) === hh.length;
        return Bh || bh._mergeStructures(hh), Bh
      }, hh
    }
    fb = [Date, Set, Error, RegExp, ArrayBuffer, Object.getPrototypeOf(Uint8Array.prototype).constructor, wh], tb = [{
      pack(hh, bh, Bh) {
        let xh = hh.getTime() / 1e3;
        if ((this.useTimestamp32 || 0 === hh.getMilliseconds()) && xh >= 0 && xh < 4294967296) {
          let {
            target: hh,
            targetView: Bh,
            position: Vh
          } = bh(6);
          hh[Vh++] = 214, hh[Vh++] = 255, Bh.setUint32(Vh, xh)
        } else if (xh > 0 && xh < 4294967296) {
          let {
            target: Bh,
            targetView: Vh,
            position: kh
          } = bh(10);
          Bh[kh++] = 215, Bh[kh++] = 255, Vh.setUint32(kh, 4e6 * hh.getMilliseconds() + (xh / 1e3 / 4294967296 | 0)), Vh.setUint32(kh + 4, xh)
        } else if (isNaN(xh)) {
          if (this.onInvalidDate) return bh(0), Bh(this.onInvalidDate());
          let {
            target: hh,
            targetView: xh,
            position: Vh
          } = bh(3);
          hh[Vh++] = 212, hh[Vh++] = 255, hh[Vh++] = 255
        } else {
          let {
            target: Bh,
            targetView: Vh,
            position: kh
          } = bh(15);
          Bh[kh++] = 199, Bh[kh++] = 12, Bh[kh++] = 255, Vh.setUint32(kh, 1e6 * hh.getMilliseconds()), Vh.setBigInt64(kh + 4, BigInt(Math.floor(xh)))
        }
      }
    }, {
      pack(hh, bh, Bh) {
        if (this.setAsEmptyObject) return bh(0), Bh({});
        let xh = Array.from(hh),
          {
            target: Vh,
            position: kh
          } = bh(this.moreTypes ? 3 : 0);
        this.moreTypes && (Vh[kh++] = 212, Vh[kh++] = 115, Vh[kh++] = 0), Bh(xh)
      }
    }, {
      pack(hh, bh, Bh) {
        let {
          target: xh,
          position: Vh
        } = bh(this.moreTypes ? 3 : 0);
        this.moreTypes && (xh[Vh++] = 212, xh[Vh++] = 101, xh[Vh++] = 0), Bh([hh.name, hh.message, hh.cause])
      }
    }, {
      pack(hh, bh, Bh) {
        let {
          target: xh,
          position: Vh
        } = bh(this.moreTypes ? 3 : 0);
        this.moreTypes && (xh[Vh++] = 212, xh[Vh++] = 120, xh[Vh++] = 0), Bh([hh.source, hh.flags])
      }
    }, {
      pack(hh, bh) {
        this.moreTypes ? gb(hh, 16, bh) : Fb(wb ? Buffer.from(hh) : new Uint8Array(hh), bh)
      }
    }, {
      pack(hh, bh) {
        let Bh = hh.constructor;
        Bh !== Cb && this.moreTypes ? gb(hh, Bb.indexOf(Bh.name), bh) : Fb(hh, bh)
      }
    }, {
      pack(hh, bh) {
        let {
          target: Bh,
          position: xh
        } = bh(1);
        Bh[xh] = 193
      }
    }];
    let Db = new Nb({
      useRecords: !1
    });
    const jb = Db.pack,
      eb = Db.pack,
      Gb = Nb,
      {
        NEVER: yb,
        ALWAYS: Pb,
        DECIMAL_ROUND: rb,
        DECIMAL_FIT: Ub
      } = Tb,
      Ab = 512,
      Mb = 1024,
      Eb = 2048;
    const ub = function(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!hh || "object" !== typeof hh) throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a promise");
        const Bh = new ph(bh);
        let xh;
        const Vh = hh => {
          let bh;
          xh && (hh = Buffer.concat([xh, hh]), xh = void 0);
          try {
            bh = Bh.unpackMultiple(hh)
          } catch (Vh) {
            if (!Vh.incomplete) throw Vh;
            xh = hh.slice(Vh.lastPosition), bh = Vh.values
          }
          return bh
        };
        return "function" === typeof hh[Symbol.iterator] ? function*() {
          for (const bh of hh) yield* Vh(bh)
        }() : "function" === typeof hh[Symbol.asyncIterator] ? async function*() {
          for await (const bh of hh) yield* Vh(bh)
        }(): void 0
      },
      hB = function(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (hh && "object" === typeof hh) {
          if ("function" === typeof hh[Symbol.iterator]) return function*(hh, bh) {
            const Bh = new Nb(bh);
            for (const xh of hh) yield Bh.pack(xh)
          }(hh, bh);
          if ("function" === typeof hh.then || "function" === typeof hh[Symbol.asyncIterator]) return async function*(hh, bh) {
            const Bh = new Nb(bh);
            for await (const xh of hh) yield Bh.pack(xh)
          }(hh, bh);
          throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a Promise")
        }
        throw new Error("first argument must be an Iterable, Async Iterable, or a Promise for an Async Iterable")
      },
      bB = !1,
      BB = !0
  },
  14028: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      $changes: () => th,
      $childType: () => fh,
      $decoder: () => nh,
      $deleteByIndex: () => Th,
      $encoder: () => Rh,
      $filter: () => oh,
      $getByIndex: () => Wh,
      $numFields: () => Lh,
      $refId: () => vh,
      $track: () => Zh,
      $values: () => lh,
      ArraySchema: () => Bx,
      Callbacks: () => BV,
      ChangeTree: () => IB,
      CollectionSchema: () => kx,
      Decoder: () => rx,
      Encoder: () => ex,
      FieldBuilder: () => Zx,
      MapSchema: () => Vx,
      Metadata: () => rb,
      OPERATION: () => Vh,
      Reflection: () => Ex,
      ReflectionField: () => Ax,
      ReflectionType: () => Mx,
      Root: () => Jx,
      Schema: () => dx,
      SetSchema: () => Ox,
      StateCallbackStrategy: () => bV,
      StateView: () => Fx,
      StreamSchema: () => vx,
      TypeContext: () => cb,
      createPool: () => VV,
      decode: () => mb,
      decodeKeyValueOperation: () => AB,
      decodeSchemaOperation: () => UB,
      defineCustomTypes: () => ib,
      defineTypes: () => Qx,
      deprecated: () => ix,
      dumpChanges: () => px,
      encode: () => bb,
      encodeArray: () => qB,
      encodeIndexedEntry: () => FB,
      encodeKeyValueOperation: () => sB,
      encodeMapEntry: () => gB,
      encodeSchemaOperation: () => NB,
      yW: () => tx,
      fullStateOnly: () => mx,
      getDecoderStateCallbacks: () => ux,
      getEncodeDescriptor: () => hB,
      getRawChangesCallback: () => hV,
      isBuilder: () => Rx,
      patchOnly: () => Kx,
      registerType: () => Cb,
      schema: () => Lx,
      t: () => Tx,
      type: () => wx,
      unreliable: () => Xx,
      view: () => fx
    });
    const xh = 255;
    var Vh;

    function kh(hh) {
      Object.defineProperty(hh, Symbol.metadata, {
        value: void 0,
        writable: !0,
        configurable: !0,
        enumerable: !1
      })
    }! function(hh) {
      hh[hh.ADD = 128] = "ADD", hh[hh.REPLACE = 0] = "REPLACE", hh[hh.DELETE = 64] = "DELETE", hh[hh.DELETE_AND_MOVE = 96] = "DELETE_AND_MOVE", hh[hh.MOVE_AND_ADD = 160] = "MOVE_AND_ADD", hh[hh.DELETE_AND_ADD = 192] = "DELETE_AND_ADD", hh[hh.CLEAR = 10] = "CLEAR", hh[hh.REVERSE = 15] = "REVERSE", hh[hh.MOVE = 32] = "MOVE", hh[hh.DELETE_BY_REFID = 33] = "DELETE_BY_REFID", hh[hh.ADD_BY_REFID = 129] = "ADD_BY_REFID"
    }(Vh || (Vh = {})), Symbol.metadata ??= Symbol.for("Symbol.metadata");
    const Oh = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : "undefined" !== typeof window ? window : {};
    if ("function" === typeof Symbol && "function" !== typeof Symbol.for) {
      const hh = "colyseus.symbolRegistry",
        bh = Oh[hh] || (Oh[hh] = Object.create(null));
      Symbol.for = function(hh) {
        return bh[hh] || (bh[hh] = Symbol(hh))
      }, Symbol.keyFor = function(hh) {
        for (const Bh in bh)
          if (bh[Bh] === hh) return Bh
      }
    }
    const vh = Symbol.for("$refId"),
      Zh = "~track",
      Rh = "~encoder",
      nh = "~decoder",
      oh = "~filter",
      Wh = "~getByIndex",
      Th = "~deleteByIndex",
      Hh = "~resyncPrune",
      th = Symbol.for("$changes"),
      fh = Symbol.for("$childType"),
      Xh = Symbol.for("$proxyTarget"),
      Kh = "~onEncodeEnd",
      mh = "~reset",
      wh = "~onDecodeEnd",
      lh = Symbol.for("$values"),
      Ch = "~builder",
      ih = "~descriptors",
      Yh = "~__encodeDescriptor",
      Qh = "~encoders",
      Lh = "~__numFields",
      ph = "~__refTypeFieldIndexes",
      dh = "~__viewFieldIndexes",
      Ih = "$__fieldIndexesByViewTag",
      Jh = "~__unreliableFieldIndexes",
      Sh = "~__patchOnlyFieldIndexes",
      ah = "~__fullSyncSkipIndexes",
      Nh = "~__fullStateOnlyFieldIndexes",
      gh = "~__streamFieldIndexes",
      Fh = "~__streamPriorities";
    let sh;
    try {
      sh = new TextEncoder
    } catch (kV) {}
    const qh = new ArrayBuffer(8),
      zh = new Int32Array(qh),
      ch = new Float32Array(qh),
      Dh = new Float64Array(qh),
      jh = new BigInt64Array(qh),
      eh = "undefined" !== typeof Buffer && Buffer.byteLength ? Buffer.byteLength : function(hh, bh) {
        for (var Bh = 0, xh = 0, Vh = 0, kh = hh.length; Vh < kh; Vh++)(Bh = hh.charCodeAt(Vh)) < 128 ? xh += 1 : Bh < 2048 ? xh += 2 : Bh < 55296 || Bh >= 57344 ? xh += 3 : (Vh++, xh += 4);
        return xh
      };

    function Gh(hh, bh, Bh) {
      for (var xh = 0, Vh = 0, kh = bh.length; Vh < kh; Vh++)(xh = bh.charCodeAt(Vh)) < 128 ? hh[Bh.offset++] = xh : xh < 2048 ? (hh[Bh.offset] = 192 | xh >> 6, hh[Bh.offset + 1] = 128 | 63 & xh, Bh.offset += 2) : xh < 55296 || xh >= 57344 ? (hh[Bh.offset] = 224 | xh >> 12, hh[Bh.offset + 1] = 128 | xh >> 6 & 63, hh[Bh.offset + 2] = 128 | 63 & xh, Bh.offset += 3) : (Vh++, xh = 65536 + ((1023 & xh) << 10 | 1023 & bh.charCodeAt(Vh)), hh[Bh.offset] = 240 | xh >> 18, hh[Bh.offset + 1] = 128 | xh >> 12 & 63, hh[Bh.offset + 2] = 128 | xh >> 6 & 63, hh[Bh.offset + 3] = 128 | 63 & xh, Bh.offset += 4)
    }

    function yh(hh, bh, Bh) {
      hh[Bh.offset++] = 255 & bh
    }

    function Ph(hh, bh, Bh) {
      hh[Bh.offset++] = 255 & bh, hh[Bh.offset++] = bh >> 8 & 255
    }

    function rh(hh, bh, Bh) {
      hh[Bh.offset++] = 255 & bh, hh[Bh.offset++] = bh >> 8 & 255
    }

    function Uh(hh, bh, Bh) {
      hh[Bh.offset++] = 255 & bh, hh[Bh.offset++] = bh >> 8 & 255, hh[Bh.offset++] = bh >> 16 & 255, hh[Bh.offset++] = bh >> 24 & 255
    }

    function Ah(hh, bh, Bh) {
      const xh = bh >> 24,
        Vh = bh >> 16,
        kh = bh >> 8,
        Oh = bh;
      hh[Bh.offset++] = 255 & Oh, hh[Bh.offset++] = 255 & kh, hh[Bh.offset++] = 255 & Vh, hh[Bh.offset++] = 255 & xh
    }

    function Mh(hh, bh, Bh) {
      const xh = Math.floor(bh / Math.pow(2, 32));
      Ah(hh, bh >>> 0, Bh), Ah(hh, xh, Bh)
    }

    function Eh(hh, bh, Bh) {
      const xh = bh / Math.pow(2, 32) | 0;
      Ah(hh, bh >>> 0, Bh), Ah(hh, xh, Bh)
    }

    function uh(hh, bh, Bh) {
      ch[0] = bh, Uh(hh, zh[0], Bh)
    }

    function hb(hh, bh, Bh) {
      Dh[0] = bh, Uh(hh, zh[0], Bh), Uh(hh, zh[1], Bh)
    }
    const bb = {
        int8: yh,
        uint8: function(hh, bh, Bh) {
          hh[Bh.offset++] = 255 & bh
        },
        int16: Ph,
        uint16: rh,
        int32: Uh,
        uint32: Ah,
        int64: Mh,
        uint64: Eh,
        bigint64: function(hh, bh, Bh) {
          jh[0] = BigInt.asIntN(64, bh), Uh(hh, zh[0], Bh), Uh(hh, zh[1], Bh)
        },
        biguint64: function(hh, bh, Bh) {
          jh[0] = BigInt.asIntN(64, bh), Uh(hh, zh[0], Bh), Uh(hh, zh[1], Bh)
        },
        float32: uh,
        float64: hb,
        boolean: function(hh, bh, Bh) {
          hh[Bh.offset++] = bh ? 1 : 0
        },
        string: function(hh, bh, Bh) {
          bh || (bh = "");
          let xh = eh(bh, "utf8"),
            Vh = 0;
          if (xh < 32) hh[Bh.offset++] = 160 | xh, Vh = 1;
          else if (xh < 256) hh[Bh.offset++] = 217, hh[Bh.offset++] = xh, Vh = 2;
          else if (xh < 65536) hh[Bh.offset++] = 218, rh(hh, xh, Bh), Vh = 3;
          else {
            if (!(xh < 4294967296)) throw new Error("String too long");
            hh[Bh.offset++] = 219, Ah(hh, xh, Bh), Vh = 5
          }
          return Gh(hh, bh, Bh), Vh + xh
        },
        number: function hh(bh, Bh, xh) {
          return isNaN(Bh) ? hh(bh, 0, xh) : isFinite(Bh) ? Bh !== (0 | Bh) ? Math.abs(Bh) <= 34028235e31 && (ch[0] = Bh, Math.abs(Math.abs(ch[0]) - Math.abs(Bh)) < 1e-4) ? (bh[xh.offset++] = 202, uh(bh, Bh, xh), 5) : (bh[xh.offset++] = 203, hb(bh, Bh, xh), 9) : Bh >= 0 ? Bh < 128 ? (bh[xh.offset++] = 255 & Bh, 1) : Bh < 256 ? (bh[xh.offset++] = 204, bh[xh.offset++] = 255 & Bh, 2) : Bh < 65536 ? (bh[xh.offset++] = 205, rh(bh, Bh, xh), 3) : Bh < 4294967296 ? (bh[xh.offset++] = 206, Ah(bh, Bh, xh), 5) : (bh[xh.offset++] = 207, Eh(bh, Bh, xh), 9) : Bh >= -32 ? (bh[xh.offset++] = 224 | Bh + 32, 1) : Bh >= -128 ? (bh[xh.offset++] = 208, yh(bh, Bh, xh), 2) : Bh >= -32768 ? (bh[xh.offset++] = 209, Ph(bh, Bh, xh), 3) : Bh >= -2147483648 ? (bh[xh.offset++] = 210, Uh(bh, Bh, xh), 5) : (bh[xh.offset++] = 211, Mh(bh, Bh, xh), 9) : hh(bh, Bh > 0 ? Number.MAX_SAFE_INTEGER : -Number.MAX_SAFE_INTEGER, xh)
        },
        utf8Write: Gh,
        utf8Length: eh
      },
      Bb = new ArrayBuffer(8),
      xb = new Int32Array(Bb),
      Vb = new Float32Array(Bb),
      kb = new Float64Array(Bb),
      Ob = new BigUint64Array(Bb),
      vb = new BigInt64Array(Bb);

    function Zb(hh, bh, Bh) {
      Bh > hh.length - bh.offset && (Bh = hh.length - bh.offset);
      for (var xh = "", Vh = 0, kh = bh.offset, Oh = bh.offset + Bh; kh < Oh; kh++) {
        var vh = hh[kh];
        if (0 !== (128 & vh))
          if (192 !== (224 & vh))
            if (224 !== (240 & vh)) {
              if (240 !== (248 & vh)) {
                console.error("decode.utf8Read(): Invalid byte " + vh + " at offset " + kh + ". Skip to end of string: " + (bh.offset + Bh));
                break
              }(Vh = (7 & vh) << 18 | (63 & hh[++kh]) << 12 | (63 & hh[++kh]) << 6 | 63 & hh[++kh]) >= 65536 ? (Vh -= 65536, xh += String.fromCharCode(55296 + (Vh >>> 10), 56320 + (1023 & Vh))) : xh += String.fromCharCode(Vh)
            } else xh += String.fromCharCode((15 & vh) << 12 | (63 & hh[++kh]) << 6 | 63 & hh[++kh]);
        else xh += String.fromCharCode((31 & vh) << 6 | 63 & hh[++kh]);
        else xh += String.fromCharCode(vh)
      }
      return bh.offset += Bh, xh
    }

    function Rb(hh, bh) {
      return nb(hh, bh) << 24 >> 24
    }

    function nb(hh, bh) {
      return hh[bh.offset++]
    }

    function ob(hh, bh) {
      return Wb(hh, bh) << 16 >> 16
    }

    function Wb(hh, bh) {
      return hh[bh.offset++] | hh[bh.offset++] << 8
    }

    function Tb(hh, bh) {
      return hh[bh.offset++] | hh[bh.offset++] << 8 | hh[bh.offset++] << 16 | hh[bh.offset++] << 24
    }

    function Hb(hh, bh) {
      return Tb(hh, bh) >>> 0
    }

    function tb(hh, bh) {
      return xb[0] = Tb(hh, bh), Vb[0]
    }

    function fb(hh, bh) {
      return xb[0] = Tb(hh, bh), xb[1] = Tb(hh, bh), kb[0]
    }

    function Xb(hh, bh) {
      const Bh = Hb(hh, bh);
      return Tb(hh, bh) * Math.pow(2, 32) + Bh
    }

    function Kb(hh, bh) {
      const Bh = Hb(hh, bh);
      return Hb(hh, bh) * Math.pow(2, 32) + Bh
    }
    const mb = {
        utf8Read: Zb,
        int8: Rb,
        uint8: nb,
        int16: ob,
        uint16: Wb,
        int32: Tb,
        uint32: Hb,
        float32: tb,
        float64: fb,
        int64: Xb,
        uint64: Kb,
        bigint64: function(hh, bh) {
          return xb[0] = Tb(hh, bh), xb[1] = Tb(hh, bh), vb[0]
        },
        biguint64: function(hh, bh) {
          return xb[0] = Tb(hh, bh), xb[1] = Tb(hh, bh), Ob[0]
        },
        boolean: function(hh, bh) {
          return nb(hh, bh) > 0
        },
        string: function(hh, bh) {
          const Bh = hh[bh.offset++];
          let xh;
          return Bh < 192 ? xh = 31 & Bh : 217 === Bh ? xh = nb(hh, bh) : 218 === Bh ? xh = Wb(hh, bh) : 219 === Bh && (xh = Hb(hh, bh)), Zb(hh, bh, xh)
        },
        number: function(hh, bh) {
          const Bh = hh[bh.offset++];
          return Bh < 128 ? Bh : 202 === Bh ? tb(hh, bh) : 203 === Bh ? fb(hh, bh) : 204 === Bh ? nb(hh, bh) : 205 === Bh ? Wb(hh, bh) : 206 === Bh ? Hb(hh, bh) : 207 === Bh ? Kb(hh, bh) : 208 === Bh ? Rb(hh, bh) : 209 === Bh ? ob(hh, bh) : 210 === Bh ? Tb(hh, bh) : 211 === Bh ? Xb(hh, bh) : Bh > 223 ? -1 * (255 - Bh + 1) : void 0
        },
        stringCheck: function(hh, bh) {
          const Bh = hh[bh.offset];
          return Bh < 192 && Bh > 160 || 217 === Bh || 218 === Bh || 219 === Bh
        }
      },
      wb = {},
      lb = new Map;

    function Cb(hh, bh) {
      bh.constructor && (Object.prototype.hasOwnProperty.call(bh, "constructor") && null == bh.constructor[Symbol.metadata] && kh(bh.constructor), lb.set(bh.constructor, hh), wb[hh] = bh), bh.encode && (bb[hh] = bh.encode), bh.decode && (mb[hh] = bh.decode)
    }

    function ib(hh) {
      for (const bh in hh) Cb(bh, hh[bh]);
      return hh => wx(hh)
    }
    const Yb = "ArraySchema does not support streaming \u2014 positional ops (splice / unshift / reverse) shift subsequent indexes, so holding ADDs back for a later tick under `maxPerTick` would desync the decoder. Use `t.stream(X)` (stable monotonic positions) or `t.map(X).stream()` (stable keys) instead.";

    function Qb() {
      return {
        pendingByView: new Map,
        sentByView: new Map,
        broadcastPending: new Set,
        sentBroadcast: new Set,
        broadcastDeletes: new Set,
        maxPerTick: 32
      }
    }

    function Lb(hh) {
      return hh._stream ??= Qb()
    }

    function pb(hh, bh, Bh) {
      0 === bh.activeViews.size && Lb(hh).broadcastPending.add(Bh)
    }

    function db(hh, bh, Bh, xh) {
      const kh = hh._stream;
      if (void 0 === kh) return !0;
      let Oh = !1;
      return kh.broadcastPending.delete(xh) ? Oh = !0 : kh.sentBroadcast.delete(xh) && kh.broadcastDeletes.add(xh), bh.forEachActiveView((hh => {
        const bh = kh.pendingByView.get(hh.id);
        if (bh?.has(xh)) return bh.delete(xh), void(Oh = !0);
        const vh = kh.sentByView.get(hh.id);
        if (vh?.has(xh)) {
          vh.delete(xh);
          let bh = hh.changes.get(Bh);
          void 0 === bh && (bh = new Map, hh.changes.set(Bh, bh)), bh.set(xh, Vh.DELETE)
        }
      })), Oh
    }

    function Ib(hh, bh) {
      const Bh = hh._stream?.pendingByView;
      if (void 0 === Bh) return !1;
      for (const [xh, Vh] of Bh)
        if (Vh.size > 0 && void 0 !== bh.activeViews.get(xh)?.deref()) return !0;
      return !1
    }

    function Jb(hh) {
      const bh = hh._stream;
      return void 0 !== bh && (bh.broadcastPending.size > 0 || bh.broadcastDeletes.size > 0)
    }

    function Sb(hh, bh, Bh) {
      const xh = Lb(hh);
      let Vh = xh.pendingByView.get(bh);
      void 0 === Vh && (Vh = new Set, xh.pendingByView.set(bh, Vh)), Vh.add(Bh)
    }

    function ab(hh, bh) {
      const Bh = hh._stream;
      void 0 !== Bh && (Bh.pendingByView.delete(bh), Bh.sentByView.delete(bh), Bh.priorityByView?.delete(bh))
    }
    const Nb = {
      8: "uint8",
      16: "uint16",
      32: "uint32"
    };

    function gb(hh) {
      if (null == hh || "object" !== typeof hh) throw new Error("t.quantized(): options object with { min, max } is required.");
      const {
        min: bh,
        max: Bh
      } = hh;
      if ("number" !== typeof bh || "number" !== typeof Bh || !(Bh > bh) || !Number.isFinite(bh) || !Number.isFinite(Bh)) throw new Error(`t.quantized(): require finite min < max (got min=${bh}, max=${Bh}).`);
      const xh = hh.bits ?? 16;
      if (8 !== xh && 16 !== xh && 32 !== xh) throw new Error(`t.quantized(): bits must be 8, 16 or 32 (got ${xh}).`);
      const Vh = hh.mode ?? "clamp";
      if ("clamp" !== Vh && "wrap" !== Vh) throw new Error(`t.quantized(): mode must be "clamp" or "wrap" (got ${JSON.stringify(Vh)}).`);
      const kh = "wrap" === Vh,
        Oh = Math.pow(2, xh);
      return {
        min: bh,
        max: Bh,
        bits: xh,
        wrap: kh,
        wire: Nb[xh],
        range: Bh - bh,
        span: kh ? Oh : bh === -Bh ? Oh - 2 : Oh - 1
      }
    }

    function Fb(hh) {
      return null !== hh && "object" === typeof hh && void 0 !== hh.quantized
    }

    function sb(hh, bh) {
      if (hh.wrap) {
        if (!Number.isFinite(bh)) return 0;
        const Bh = hh.range;
        let xh = (bh - hh.min) % Bh;
        xh < 0 && (xh += Bh);
        const Vh = hh.span;
        return Math.floor(xh / Bh * Vh + .5) % Vh
      }
      if (bh !== bh) return 0;
      const Bh = bh < hh.min ? hh.min : bh > hh.max ? hh.max : bh;
      return Math.floor((Bh - hh.min) / hh.range * hh.span + .5)
    }

    function qb(hh, bh) {
      return hh.min + bh / hh.span * hh.range
    }

    function zb(hh) {
      const bh = bb[hh.wire];
      return (Bh, xh, Vh) => bh(Bh, sb(hh, xh), Vh)
    }
    class cb {
      types = {};
      schemas = new Map;
      hasFilters = !1;
      static inheritedTypes = new WeakMap;
      static cachedContexts = new WeakMap;
      static register(hh) {
        const bh = Object.getPrototypeOf(hh);
        if (bh !== dx) {
          let Bh = cb.inheritedTypes.get(bh);
          Bh || (Bh = new Set, cb.inheritedTypes.set(bh, Bh)), Bh.add(hh)
        }
      }
      static cache(hh) {
        let bh = cb.cachedContexts.get(hh);
        return bh || (bh = new cb(hh), cb.cachedContexts.set(hh, bh)), bh
      }
      constructor(hh) {
        hh && this.discoverTypes(hh)
      }
      has(hh) {
        return this.schemas.has(hh)
      }
      get(hh) {
        return this.types[hh]
      }
      add(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.schemas.size;
        return !this.schemas.has(hh) && (this.types[bh] = hh, null == hh[Symbol.metadata] && rb.initialize(hh), this.schemas.set(hh, bh), !0)
      }
      getTypeId(hh) {
        return this.schemas.get(hh)
      }
      discoverTypes(hh) {
        if (!this.add(hh)) return;
        cb.inheritedTypes.get(hh)?.forEach((hh => {
          this.discoverTypes(hh)
        }));
        let bh = hh;
        for (;
          (bh = Object.getPrototypeOf(bh)) && bh !== dx && bh !== Function.prototype;) this.discoverTypes(bh);
        const Bh = hh[Symbol.metadata];
        (Bh[dh] || Bh[gh]) && (this.hasFilters = !0);
        for (const xh in Bh) {
          const hh = Bh[xh].type;
          if ("string" !== typeof hh && !Fb(hh))
            if ("function" === typeof hh) this.discoverTypes(hh);
            else {
              const bh = Object.values(hh)[0];
              if ("string" === typeof bh) continue;
              this.discoverTypes(bh)
            }
        }
      }
      debug() {
        return `TypeContext ->\n\tSchema types: ${this.schemas.size}\n\thasFilters: ${this.hasFilters}`
      }
    }

    function Db(hh) {
      const bh = eb(hh);
      return bh ? {
        complexTypeKlass: wb[bh],
        childType: hh[bh]
      } : {
        complexTypeKlass: !1,
        childType: hh
      }
    }

    function jb(hh, bh) {
      const Bh = Gb(hh),
        xh = eb(Bh),
        Vh = xh && eb(Bh[xh]);
      if (Vh) throw new Error(`${bh?`${bh}: `:""}@colyseus/schema: nested collections are not supported ("${xh}" of "${Vh}"). Collections can only hold primitive types or Schema classes, wrap the inner ${Vh} in a Schema class.`);
      return Bh
    }

    function eb(hh) {
      return "object" === typeof hh && null !== hh ? Object.keys(hh).find((hh => void 0 !== wb[hh])) : void 0
    }

    function Gb(hh) {
      if ("object" !== typeof hh || null === hh) return hh;
      if (Array.isArray(hh)) return {
        array: Gb(hh[0])
      };
      const bh = function(hh) {
        const bh = Object.keys(hh),
          Bh = bh.filter((hh => /\d+/.test(hh)));
        if (Bh.length > 0 && Bh.length === bh.length / 2 && hh[hh[Bh[0]]] == Bh[0]) return "number";
        if (bh.length > 0 && bh.every((bh => hh[bh] === bh))) return "string"
      }(hh);
      if (bh) return bh;
      if (Fb(hh)) return "string" === typeof hh.quantized.wire ? hh : {
        quantized: gb(hh.quantized)
      };
      if (void 0 !== hh.type) return Gb(hh.type);
      const Bh = eb(hh);
      return Bh && (hh[Bh] = Gb(hh[Bh])), hh
    }
    const yb = [ph, Jh, Sh, ah, Nh, gh, Qh];

    function Pb(hh, bh, Bh) {
      hh[bh] || Object.defineProperty(hh, bh, {
        value: [],
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), hh[bh].push(Bh)
    }
    const rb = {
        addField(hh, bh, Bh, xh, Vh) {
          if (bh >= 63) throw new Error(`Can't define field '${Bh}'.\nSchema instances may only have up to 63 fields.`);
          hh[bh] = Object.assign(hh[bh] || {}, {
            type: xh,
            index: bh,
            name: Bh
          }), Object.defineProperty(hh, ih, {
            value: hh[ih] || {},
            enumerable: !1,
            configurable: !0
          }), hh[ih][Bh] = Vh || {
            value: void 0,
            writable: !0,
            enumerable: !0,
            configurable: !0
          }, Object.defineProperty(hh, Lh, {
            value: bh,
            enumerable: !1,
            configurable: !0
          }), Object.defineProperty(hh, Bh, {
            value: bh,
            enumerable: !1,
            configurable: !0
          }), "string" === typeof hh[bh].type || Fb(hh[bh].type) || (void 0 === hh[ph] && Object.defineProperty(hh, ph, {
            value: [],
            enumerable: !1,
            configurable: !0
          }), hh[ph].push(bh));
          const kh = hh[bh].type;
          if (kh && "object" === typeof kh && void 0 !== kh.stream) {
            if (void 0 !== kh.array) throw new Error(Yb);
            hh[bh].stream = !0, hh[gh] || Object.defineProperty(hh, gh, {
              value: [],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), hh[gh].includes(bh) || hh[gh].push(bh);
            const Vh = xh?.priority;
            "function" === typeof Vh && rb.setStreamPriority(hh, Bh, Vh)
          }
        },
        setTag(hh, bh, Bh) {
          const xh = hh[bh];
          if (hh[xh].tag = Bh, hh[dh] || (Object.defineProperty(hh, dh, {
              value: [],
              enumerable: !1,
              configurable: !0
            }), Object.defineProperty(hh, Ih, {
              value: {},
              enumerable: !1,
              configurable: !0
            })), hh[dh].push(xh), Bh < 0) hh[Ih][Bh] || (hh[Ih][Bh] = []), hh[Ih][Bh].push(xh);
          else
            for (let Vh = Bh; Vh > 0; Vh &= Vh - 1) {
              const bh = Vh & -Vh;
              hh[Ih][bh] || (hh[Ih][bh] = []), hh[Ih][bh].push(xh)
            }
        },
        setUnreliable(hh, bh) {
          const Bh = hh[bh];
          if ("string" !== typeof hh[Bh].type) throw new Error(`@unreliable cannot be applied to ref-type field "${bh}". For ref-type fields, mark each primitive sub-field with @unreliable instead. See README "Limitations and best practices".`);
          hh[Bh].unreliable = !0, hh[Jh] || Object.defineProperty(hh, Jh, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), hh[Jh].push(Bh)
        },
        setPatchOnly(hh, bh) {
          const Bh = hh[bh];
          if (hh[Bh].fullStateOnly) throw new Error(`field "${bh}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          hh[Bh].patchOnly = !0, Pb(hh, Sh, Bh), Pb(hh, ah, Bh)
        },
        setDeprecated(hh, bh) {
          const Bh = hh[bh];
          hh[Bh].deprecated = !0, Pb(hh, ah, Bh), Object.defineProperty(hh, Bh, {
            value: hh[Bh],
            enumerable: !1,
            configurable: !0
          })
        },
        setFullStateOnly(hh, bh) {
          const Bh = hh[bh];
          if (hh[Bh].patchOnly) throw new Error(`field "${bh}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          hh[Bh].fullStateOnly = !0, Pb(hh, Nh, Bh)
        },
        setStream(hh, bh) {
          const Bh = hh[bh];
          hh[Bh].stream = !0, hh[gh] || Object.defineProperty(hh, gh, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), hh[gh].push(Bh)
        },
        setStreamPriority(hh, bh, Bh) {
          const xh = hh[bh];
          hh[Fh] || Object.defineProperty(hh, Fh, {
            value: {},
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), hh[Fh][xh] = Bh
        },
        getStreamPriority: (hh, bh) => hh?.[Fh]?.[bh],
        defineField(hh, bh, Bh, xh, Vh) {
          const kh = jb(Vh, `${hh.name}.${xh}`),
            {
              complexTypeKlass: Oh,
              childType: vh
            } = Db(kh);
          rb.addField(bh, Bh, xh, kh, Cx(xh, Bh, vh, Oh)), bh[ih][xh] && Object.defineProperty(hh.prototype, xh, bh[ih][xh]), ("string" === typeof kh || Fb(kh)) && (bh[Qh] || Object.defineProperty(bh, Qh, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), bh[Qh][Bh] = "string" === typeof kh ? bb[kh] : zb(kh.quantized))
        },
        setFields(hh, bh) {
          const Bh = hh.prototype.constructor;
          cb.register(Bh);
          const xh = Object.getPrototypeOf(Bh),
            Vh = xh && xh[Symbol.metadata],
            kh = rb.initialize(Bh);
          Bh[Zh] || (Bh[Zh] = dx[Zh]), Bh[Rh] || (Bh[Rh] = dx[Rh]), Bh[nh] || (Bh[nh] = dx[nh]), Bh.prototype.toJSON || (Bh.prototype.toJSON = dx.prototype.toJSON);
          let Oh = kh[Lh] ?? (Vh && Vh[Lh]) ?? -1;
          Oh++, kh[Qh] || Object.defineProperty(kh, Qh, {
            value: Vh?.[Qh] ? [...Vh[Qh]] : [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          });
          for (const vh in bh) {
            if (void 0 !== kh[vh]) throw new Error(`@colyseus/schema: Duplicate '${vh}' definition on '${Bh.name||"(anonymous)"}'.`);
            rb.defineField(Bh, kh, Oh, vh, bh[vh]), Oh++
          }
          return hh
        },
        isDeprecated: (hh, bh) => !0 === hh[bh].deprecated,
        initialize(hh) {
          const bh = Object.getPrototypeOf(hh),
            Bh = bh[Symbol.metadata];
          let xh = hh[Symbol.metadata] ?? Object.create(null);
          if (bh !== dx && xh === Bh && (xh = Object.create(null), Bh)) {
            Object.setPrototypeOf(xh, Bh), Object.defineProperty(xh, Lh, {
              value: Bh[Lh],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), void 0 !== Bh[dh] && (Object.defineProperty(xh, dh, {
              value: [...Bh[dh]],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), Object.defineProperty(xh, Ih, {
              value: {
                ...Bh[Ih]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            }));
            for (const hh of yb) {
              const bh = Bh[hh];
              void 0 !== bh && Object.defineProperty(xh, hh, {
                value: [...bh],
                enumerable: !1,
                configurable: !0,
                writable: !0
              })
            }
            Object.defineProperty(xh, ih, {
              value: {
                ...Bh[ih]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            })
          }
          return Object.defineProperty(hh, Symbol.metadata, {
            value: xh,
            writable: !1,
            configurable: !0
          }), xh
        },
        isValidInstance: hh => hh.constructor[Symbol.metadata] && Object.prototype.hasOwnProperty.call(hh.constructor[Symbol.metadata], Lh),
        getFields(hh) {
          const bh = hh[Symbol.metadata],
            Bh = {};
          for (let xh = 0; xh <= bh[Lh]; xh++) Bh[bh[xh].name] = bh[xh].type;
          return Bh
        },
        hasViewTagAtIndex: (hh, bh) => hh?.[dh]?.includes(bh),
        hasUnreliableAtIndex: (hh, bh) => hh?.[Jh]?.includes(bh),
        hasPatchOnlyAtIndex: (hh, bh) => hh?.[Sh]?.includes(bh),
        hasFullStateOnlyAtIndex: (hh, bh) => hh?.[Nh]?.includes(bh),
        hasStreamAtIndex: (hh, bh) => hh?.[gh]?.includes(bh)
      },
      Ub = (hh, bh, Bh) => hh(bh, Bh);
    class Ab {
      dirtyLow = 0;
      dirtyHigh = 0;
      ops;
      constructor(hh) {
        this.ops = new Uint8Array(Math.max(hh + 1, 1))
      }
      record(hh, bh) {
        const Bh = this.ops[hh];
        0 === Bh ? this.ops[hh] = bh : (Bh === Vh.DELETE || Bh === Vh.ADD && bh === Vh.DELETE_AND_ADD) && (this.ops[hh] = Vh.DELETE_AND_ADD), hh < 32 ? this.dirtyLow |= 1 << hh : this.dirtyHigh |= 1 << hh - 32
      }
      recordDelete(hh, bh) {
        this.ops[hh] = bh, hh < 32 ? this.dirtyLow |= 1 << hh : this.dirtyHigh |= 1 << hh - 32
      }
      recordRaw(hh, bh) {
        this.record(hh, bh)
      }
      operationAt(hh) {
        const bh = this.ops[hh];
        return 0 === bh ? void 0 : bh
      }
      setOperationAt(hh, bh) {
        this.ops[hh] = bh
      }
      forEach(hh) {
        this.forEachWithCtx(hh, Ub)
      }
      forEachWithCtx(hh, bh) {
        let Bh = this.dirtyLow,
          xh = this.dirtyHigh;
        const Vh = this.ops;
        for (; 0 !== Bh;) {
          const xh = Bh & -Bh,
            kh = 31 - Math.clz32(xh);
          Bh ^= xh, bh(hh, kh, Vh[kh])
        }
        for (; 0 !== xh;) {
          const Bh = xh & -xh,
            kh = 31 - Math.clz32(Bh) + 32;
          xh ^= Bh, bh(hh, kh, Vh[kh])
        }
      }
      size() {
        return Eb(this.dirtyLow) + Eb(this.dirtyHigh)
      }
      has() {
        return 0 !== (this.dirtyLow | this.dirtyHigh)
      }
      reset() {
        this.dirtyLow = 0, this.dirtyHigh = 0, this.ops.fill(0)
      }
    }
    class Mb {
      mN = new Map;
      pureOps = [];
      record(hh, bh) {
        const Bh = this.mN.get(hh);
        void 0 === Bh ? this.mN.set(hh, bh) : (Bh === Vh.DELETE || Bh === Vh.ADD && bh === Vh.DELETE_AND_ADD) && this.mN.set(hh, Vh.DELETE_AND_ADD)
      }
      recordDelete(hh, bh) {
        this.mN.set(hh, bh)
      }
      recordRaw(hh, bh) {
        this.mN.set(hh, bh)
      }
      recordPure(hh) {
        this.pureOps.push([this.mN.size, hh])
      }
      operationAt(hh) {
        return this.mN.get(hh)
      }
      setOperationAt(hh, bh) {
        this.mN.has(hh) && this.mN.set(hh, bh)
      }
      forEach(hh) {
        this.forEachWithCtx(hh, Ub)
      }
      forEachWithCtx(hh, bh) {
        const Bh = this.pureOps;
        if (Bh.length > 0) {
          let xh = 0,
            Vh = 0;
          for (const [kh, Oh] of this.mN) {
            for (; xh < Bh.length && Bh[xh][0] <= Vh;) {
              const Vh = Bh[xh++][1];
              bh(hh, -Vh, Vh)
            }
            bh(hh, kh, Oh), Vh++
          }
          for (; xh < Bh.length;) {
            const Vh = Bh[xh++][1];
            bh(hh, -Vh, Vh)
          }
        } else
          for (const [xh, Vh] of this.mN) bh(hh, xh, Vh)
      }
      size() {
        return this.mN.size + this.pureOps.length
      }
      has() {
        return this.mN.size > 0 || this.pureOps.length > 0
      }
      reset() {
        this.mN.clear(), this.pureOps.length = 0
      }
      shift(hh) {
        const bh = new Map;
        for (const [Bh, xh] of this.mN) bh.set(Bh + hh, xh);
        this.mN = bh
      }
    }

    function Eb(hh) {
      return 16843009 * ((hh = (858993459 & (hh -= hh >>> 1 & 1431655765)) + (hh >>> 2 & 858993459)) + (hh >>> 4) & 252645135) >>> 24
    }

    function ub(hh) {
      if (void 0 === hh) return 0;
      let bh = 0;
      for (let Bh = 0, xh = hh.length; Bh < xh; Bh++) {
        const xh = hh[Bh];
        xh < 32 && (bh |= 1 << xh)
      }
      return bh
    }

    function hB(hh) {
      const bh = hh.constructor;
      if (Object.prototype.hasOwnProperty.call(bh, Yh)) return bh[Yh];
      const Bh = bh[Symbol.metadata],
        xh = rb.isValidInstance(hh),
        Vh = (Bh?.[dh]?.length ?? 0) > 0,
        kh = function(hh) {
          const bh = [],
            Bh = [],
            xh = [],
            Vh = [],
            kh = hh?.[Lh];
          if (void 0 === kh) return {
            names: bh,
            types: Bh,
            tags: xh,
            encoders: Vh
          };
          const Oh = hh[Qh];
          for (let vh = 0; vh <= kh; vh++) {
            const kh = hh[vh];
            void 0 !== kh ? (bh[vh] = kh.name, Bh[vh] = kh.type, xh[vh] = kh.tag, Vh[vh] = Oh?.[vh]) : (bh[vh] = void 0, Bh[vh] = void 0, xh[vh] = void 0, Vh[vh] = void 0)
          }
          return {
            names: bh,
            types: Bh,
            tags: xh,
            encoders: Vh
          }
        }(Bh),
        Oh = xh && !Vh ? void 0 : bh[oh],
        vh = {
          encoder: bh[Rh],
          filter: Oh,
          metadata: Bh,
          isSchema: xh,
          filterBitmask: xh ? ub(Bh?.[dh]) : 0,
          hasAnyFullStateOnly: (Bh?.[Nh]?.length ?? 0) > 0,
          hasAnyUnreliable: (Bh?.[Jh]?.length ?? 0) > 0,
          hasAnyStream: (Bh?.[gh]?.length ?? 0) > 0,
          hasAnyView: Vh,
          fullStateOnlyBitmask: ub(Bh?.[Nh]),
          unreliableBitmask: ub(Bh?.[Jh]),
          streamBitmask: ub(Bh?.[gh]),
          names: kh.names,
          types: kh.types,
          tags: kh.tags,
          encoders: kh.encoders
        };
      return Object.defineProperty(bh, Yh, {
        value: vh,
        enumerable: !1,
        writable: !0,
        configurable: !0
      }), vh
    }

    function bB(hh, bh) {
      if (void 0 !== hh.parentRef && bh(hh.parentRef, hh._parentIndex)) return !0;
      for (let Bh = hh.extraParents; void 0 !== Bh; Bh = Bh.next)
        if (bh(Bh.ref, Bh.index)) return !0;
      return !1
    }
    const BB = (hh, bh) => {
        hh.isFieldUnreliable(bh) ? hh.ensureUnreliableRecorder().record(bh, Vh.ADD) : hh.record(bh, Vh.ADD)
      },
      xB = (hh, bh) => hh(bh);

    function VB(hh, bh, Bh) {
      const xh = hh.refTarget;
      if (void 0 !== xh[fh]) {
        if (hh.isPatchOnly) return;
        if (Array.isArray(xh.items)) {
          const hh = xh.items;
          for (let xh = 0, Vh = hh.length; xh < Vh; xh++) void 0 !== hh[xh] && Bh(bh, xh)
        } else if (void 0 !== xh.journal)
          for (const [hh, Vh] of xh.journal.keyByIndex) xh.$items.has(Vh) && Bh(bh, hh);
        else if (void 0 !== xh.$items)
          for (const hh of xh.$items.keys()) Bh(bh, hh)
      } else {
        const Vh = hh.metadata;
        if (!Vh) return;
        const kh = Vh[Lh] ?? -1,
          Oh = Vh[ah],
          vh = hh.encDescriptor.names;
        for (let hh = 0; hh <= kh; hh++) {
          const Vh = vh[hh];
          if (void 0 === Vh) continue;
          if (Oh && Oh.includes(hh)) continue;
          const kh = xh[Vh];
          void 0 !== kh && null !== kh && Bh(bh, hh)
        }
      }
    }

    function kB(hh, bh, Bh, xh) {
      ! function(hh, bh, Bh) {
        if (!bh) return;
        const xh = bh[th],
          Vh = !xh._isSchema;
        let kh;
        Vh ? (bh = xh.parent, Bh = xh.parentIndex, kh = bh?.[th].metadata) : kh = xh.metadata;
        const Oh = (kh?.[Sh]?.includes(Bh) ? YB : 0) | (kh?.[Nh]?.includes(Bh) ? QB : 0),
          vh = xh.flags & dB | Oh,
          Zh = hh.flags;
        hh.flags = Zh | vh;
        vh & ~Zh & QB && (hh.reset(), hh.unreliableRecorder?.reset());
        const Rh = hh.root?.types;
        if (!Rh?.hasFilters) return;
        const nh = kh?.[dh]?.includes(Bh) ?? !1,
          oh = kh?.[gh]?.includes(Bh) ?? !1,
          Wh = xh.isFiltered || nh || oh;
        if (hh.isFiltered = Wh, oh && !Vh) {
          hh.isStreamCollection = !0;
          const bh = Lb(hh.ref);
          if (void 0 === bh.priority) {
            const hh = rb.getStreamPriority(kh, Bh);
            void 0 !== hh && (bh.priority = hh)
          }
          hh.root?.registerStream(hh.ref)
        }
        if (Wh) {
          const bh = vB(hh);
          hh.isVisibilitySharedWithParent = xh.isFiltered && bh && !oh && (!nh || Vh && kh[Bh].tag !== Hx)
        }
      }(hh, bh, Bh), hh.isFullStateOnly || (hh.has() && hh.root?.enqueueChangeTree(hh), hh.unreliableRecorder?.has() && hh.root?.enqueueUnreliable(hh), hh.has() || hh.unreliableRecorder?.has() || hh.root?.enqueueChangeTree(hh))
    }

    function OB(hh) {
      const bh = hh.pendingFilterRefresh;
      for (let Bh = 0; Bh < bh.length; Bh++) {
        const hh = bh[Bh];
        0 !== (hh.flags & pB) && ZB(hh)
      }
      bh.length = 0
    }

    function vB(hh) {
      return hh._isSchema || "string" !== typeof hh.refTarget[fh]
    }

    function ZB(hh) {
      hh.flags &= ~pB;
      const bh = hh.root;
      if (void 0 === bh || void 0 === hh.parentRef) return;
      const Bh = vB(hh);
      let xh = TB(hh, hh.parentRef, hh._parentIndex, Bh);
      for (let kh = hh.extraParents; void 0 !== kh && xh !== WB; kh = kh.next) xh |= TB(hh, kh.ref, kh.index, Bh);
      if (0 === xh) return;
      hh.isVisibilitySharedWithParent = 0 !== (xh & oB);
      const Vh = 0 === (xh & nB);
      Vh !== hh.isFiltered && (hh.isFiltered = Vh, Vh || hh.isFullStateOnly || (hh.forEachLiveWithCtx(hh, BB), hh.has() && bh.enqueueChangeTree(hh), hh.unreliableRecorder?.has() && bh.enqueueUnreliable(hh)), hh.forEachChildWithCtx(hh, HB))
    }
    const RB = 1,
      nB = 2,
      oB = 4,
      WB = RB | nB | oB;

    function TB(hh, bh, Bh, xh) {
      const Vh = bh[th];
      if (Vh.root !== hh.root || ! function(hh, bh, Bh) {
          const xh = bh.refTarget;
          if (bh.isArray) {
            const bh = xh.items,
              Vh = bh[Bh];
            if (void 0 !== Vh && Vh[th] === hh) return !0;
            for (let Bh = 0, xh = bh.length; Bh < xh; Bh++) {
              const xh = bh[Bh];
              if (void 0 !== xh && xh[th] === hh) return !0
            }
            return !1
          }
          const Vh = bh.getValue(Bh);
          return void 0 !== Vh && Vh[th] === hh
        }(hh, Vh, Bh)) return 0;
      Vh.flags & pB && ZB(Vh);
      let kh = RB;
      if (Vh._isSchema) {
        void 0 !== Vh.encDescriptor.tags[Bh] || Vh.isFieldStream(Bh) || (Vh.isFiltered ? xh && (kh |= oB) : kh |= nB)
      } else if (Vh.isFiltered) {
        if (xh && !Vh.isStreamCollection) {
          const hh = Vh.parent?.[th];
          (hh?._isSchema ? hh.encDescriptor.tags[Vh.parentIndex] : void 0) !== Hx && (kh |= oB)
        }
      } else kh |= nB;
      return kh
    }
    const HB = (hh, bh, Bh) => {
      ZB(bh)
    };

    function tB(hh, bh, Bh, xh) {
      if (hh.addParent(bh, xh), !Bh) return;
      const Vh = Bh.add(hh);
      Bh !== hh.root && (hh.root = Bh, kB(hh, bh, xh));
      const kh = bh?.[th];
      if (void 0 !== kh && void 0 !== kh.subscribedViews && void 0 !== bh[fh] && function(hh, bh, Bh, xh) {
          const Vh = hh.subscribedViews;
          if (void 0 === Vh) return;
          const kh = hh.isStreamCollection,
            Oh = kh ? hh.ref : void 0,
            vh = kh ? void 0 : Bh[th];
          for (let Zh = 0, Rh = Vh.length; Zh < Rh; Zh++) {
            let hh = Vh[Zh];
            for (; 0 !== hh;) {
              const Bh = hh & -hh;
              hh ^= Bh;
              const Rh = 32 * Zh + (31 - Math.clz32(Bh)),
                nh = xh.activeViews.get(Rh),
                oh = nh?.deref();
              void 0 !== oh ? kh ? Sb(Oh, Rh, bh) : void 0 !== vh && oh.markVisible(vh) : Vh[Zh] &= ~Bh
            }
          }
        }(kh, xh, hh.ref, Bh), Vh) {
        let bh = mB[wB];
        void 0 === bh && (bh = {
          parentRef: void 0,
          root: void 0
        }, mB[wB] = bh), bh.parentRef = hh.ref, bh.root = Bh, wB++, XB(hh, bh, lB), wB--
      }
    }

    function fB(hh, bh, Bh) {
      hh(bh, Bh)
    }

    function XB(hh, bh, Bh) {
      const xh = hh.refTarget;
      if (xh[fh]) {
        if ("string" !== typeof xh[fh]) {
          const hh = xh.items;
          if (void 0 !== hh)
            for (let xh = 0, Vh = hh.length; xh < Vh; xh++) {
              const Vh = hh[xh];
              Vh && Bh(bh, Vh[th], xh)
            } else {
              const hh = xh.$items,
                Vh = xh._collectionIndexes;
              for (const xh of hh.keys()) {
                const kh = hh.get(xh);
                kh && Bh(bh, kh[th], Vh?.[xh] ?? xh)
              }
            }
        }
      } else {
        const Vh = hh.metadata,
          kh = Vh?.[ph];
        if (!kh) return;
        const Oh = hh.encDescriptor.names;
        for (let hh = 0, vh = kh.length; hh < vh; hh++) {
          const Vh = kh[hh],
            vh = xh[Oh[Vh]];
          vh && Bh(bh, vh[th], Vh)
        }
      }
    }

    function KB(hh, bh, Bh) {
      bh.root !== hh ? bh.setRoot(hh) : hh.add(bh)
    }
    const mB = [];
    let wB = 0;

    function lB(hh, bh, Bh) {
      if (bh.root === hh.root) return hh.root.add(bh), void hh.root.moveNextToParent(bh);
      bh.setParent(hh.parentRef, hh.root, Bh)
    }

    function CB(hh, bh, Bh) {
      const xh = (3 & Bh) << 3;
      return Bh < 4 ? hh >>> xh & 255 : bh >>> xh & 255
    }
    const iB = (hh, bh, Bh) => hh(bh, Bh);
    const YB = 16,
      QB = 32,
      LB = 128,
      pB = 256,
      dB = YB | QB;
    class IB {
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
      set isFiltered(hh) {
        this.flags = hh ? 1 | this.flags : -2 & this.flags
      }
      get isVisibilitySharedWithParent() {
        return 0 !== (2 & this.flags)
      }
      set isVisibilitySharedWithParent(hh) {
        this.flags = hh ? 2 | this.flags : -3 & this.flags
      }
      get isNew() {
        return 0 !== (4 & this.flags)
      }
      set isNew(hh) {
        this.flags = hh ? 4 | this.flags : -5 & this.flags
      }
      get isUnreliable() {
        return 0 !== (8 & this.flags)
      }
      set isUnreliable(hh) {
        this.flags = hh ? 8 | this.flags : -9 & this.flags
      }
      get isPatchOnly() {
        return 0 !== (this.flags & YB)
      }
      set isPatchOnly(hh) {
        this.flags = hh ? this.flags | YB : this.flags & ~YB
      }
      get isFullStateOnly() {
        return 0 !== (this.flags & QB)
      }
      set isFullStateOnly(hh) {
        this.flags = hh ? this.flags | QB : this.flags & ~QB
      }
      get isStreamCollection() {
        return 0 !== (64 & this.flags)
      }
      set isStreamCollection(hh) {
        this.flags = hh ? 64 | this.flags : -65 & this.flags
      }
      get needsRestage() {
        return 0 !== (this.flags & LB)
      }
      set needsRestage(hh) {
        this.flags = hh ? this.flags | LB : -129 & this.flags
      }
      get hasFilteredFields() {
        return this.isFiltered || this.encDescriptor.hasAnyView
      }
      ensureUnreliableRecorder() {
        return void 0 === this.unreliableRecorder && (this.unreliableRecorder = this._isSchema ? new Ab(this.metadata?.[Lh] ?? 0) : new Mb), this.unreliableRecorder
      }
      isFieldUnreliable(hh) {
        const bh = this.encDescriptor;
        return !!bh.hasAnyUnreliable && (hh < 32 ? 0 !== (bh.unreliableBitmask & 1 << hh) : rb.hasUnreliableAtIndex(this.metadata, hh))
      }
      isFieldFullStateOnly(hh) {
        if (this.isFullStateOnly) return !0;
        const bh = this.encDescriptor;
        return !!bh.hasAnyFullStateOnly && (hh < 32 ? 0 !== (bh.fullStateOnlyBitmask & 1 << hh) : rb.hasFullStateOnlyAtIndex(this.metadata, hh))
      }
      isFieldStream(hh) {
        const bh = this.encDescriptor;
        return !!bh.hasAnyStream && (hh < 32 ? 0 !== (bh.streamBitmask & 1 << hh) : rb.hasStreamAtIndex(this.metadata, hh))
      }
      constructor(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hh;
        this.ref = hh, this.refTarget = bh;
        const Bh = hB(hh);
        this.encDescriptor = Bh, this.metadata = Bh.metadata;
        const xh = Bh.isSchema;
        if (this._isSchema = xh, this.ops = void 0, this.collDirty = void 0, this.collPureOps = void 0, xh) {
          const hh = this.metadata?.[Lh] ?? 0;
          hh > 7 && (this.ops = new Uint8Array(hh + 1))
        } else this.collDirty = new Map
      }
      _opAt(hh) {
        const bh = this.ops;
        if (void 0 !== bh) return bh[hh];
        const Bh = (3 & hh) << 3;
        return hh < 4 ? this.opsLow >>> Bh & 255 : this.opsHigh >>> Bh & 255
      }
      _opPut(hh, bh) {
        const Bh = this.ops;
        if (void 0 !== Bh) return void(Bh[hh] = bh);
        const xh = (3 & hh) << 3,
          Vh = ~(255 << xh);
        hh < 4 ? this.opsLow = this.opsLow & Vh | bh << xh : this.opsHigh = this.opsHigh & Vh | bh << xh
      }
      _markDirty(hh) {
        hh < 32 ? this.dirtyLow |= 1 << hh : this.dirtyHigh |= 1 << hh - 32
      }
      record(hh, bh) {
        if (this._isSchema) {
          const Bh = this._opAt(hh);
          0 === Bh ? this._opPut(hh, bh) : (Bh === Vh.DELETE || Bh === Vh.ADD && bh === Vh.DELETE_AND_ADD) && this._opPut(hh, Vh.DELETE_AND_ADD), this._markDirty(hh)
        } else {
          const Bh = this.collDirty,
            xh = Bh.get(hh);
          let kh;
          kh = void 0 === xh ? bh : xh === Vh.DELETE || xh === Vh.ADD && bh === Vh.DELETE_AND_ADD ? Vh.DELETE_AND_ADD : xh, Bh.set(hh, kh)
        }
      }
      recordDelete(hh, bh) {
        this._isSchema ? (this._opPut(hh, bh), this._markDirty(hh)) : this.collDirty.set(hh, bh)
      }
      recordRaw(hh, bh) {
        this._isSchema ? (this._opPut(hh, bh), this._markDirty(hh)) : this.collDirty.set(hh, bh)
      }
      recordPure(hh) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): pure operations are not supported");
        (this.collPureOps ??= []).push([this.collDirty.size, hh])
      }
      operationAt(hh) {
        if (this._isSchema) {
          const bh = this._opAt(hh);
          return 0 === bh ? void 0 : bh
        }
        return this.collDirty.get(hh)
      }
      setOperationAt(hh, bh) {
        if (this._isSchema) this._opPut(hh, bh);
        else {
          const Bh = this.collDirty;
          Bh.has(hh) && Bh.set(hh, bh)
        }
      }
      forEach(hh) {
        this.forEachWithCtx(hh, iB)
      }
      forEachWithCtx(hh, bh) {
        if (this._isSchema) {
          let Bh = this.dirtyLow,
            xh = this.dirtyHigh;
          const Vh = this.ops;
          if (void 0 !== Vh) {
            for (; 0 !== Bh;) {
              const xh = Bh & -Bh,
                kh = 31 - Math.clz32(xh);
              Bh ^= xh, bh(hh, kh, Vh[kh])
            }
            for (; 0 !== xh;) {
              const Bh = xh & -xh,
                kh = 31 - Math.clz32(Bh) + 32;
              xh ^= Bh, bh(hh, kh, Vh[kh])
            }
          } else {
            const xh = this.opsLow,
              Vh = this.opsHigh;
            for (; 0 !== Bh;) {
              const kh = Bh & -Bh,
                Oh = 31 - Math.clz32(kh);
              Bh ^= kh, bh(hh, Oh, CB(xh, Vh, Oh))
            }
          }
          return
        }
        const Bh = this.collDirty,
          xh = this.collPureOps;
        if (void 0 !== xh && xh.length > 0) {
          let Vh = 0,
            kh = 0;
          for (const [Oh, vh] of Bh) {
            for (; Vh < xh.length && xh[Vh][0] <= kh;) {
              const Bh = xh[Vh++][1];
              bh(hh, -Bh, Bh)
            }
            bh(hh, Oh, vh), kh++
          }
          for (; Vh < xh.length;) {
            const Bh = xh[Vh++][1];
            bh(hh, -Bh, Bh)
          }
        } else
          for (const [Vh, kh] of Bh) bh(hh, Vh, kh)
      }
      size() {
        return this._isSchema ? Eb(this.dirtyLow) + Eb(this.dirtyHigh) : this.collDirty.size + (this.collPureOps?.length ?? 0)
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
      insertAt(hh, bh) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): insertAt is not supported");
        const Bh = this.collDirty,
          xh = new Map,
          kh = !this.paused && !this.isFullStateOnly;
        if (hh > 0)
          for (const [Vh, Oh] of Bh) Vh < hh && xh.set(Vh, Oh);
        if (kh)
          for (let Oh = 0; Oh < bh; Oh++) xh.set(hh + Oh, Vh.ADD);
        for (const [Vh, Oh] of Bh) Vh >= hh && xh.set(Vh + bh, Oh);
        this.collDirty = xh, kh && this.root?.enqueueChangeTree(this)
      }
      removeAt(hh, bh) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): removeAt is not supported");
        const Bh = this.collDirty,
          xh = hh + bh;
        let Vh = !1;
        for (const Oh of Bh.keys())
          if (Oh >= xh) {
            Vh = !0;
            break
          } if (!Vh) {
          for (let bh = hh; bh < xh; bh++) Bh.delete(bh);
          return
        }
        const kh = new Map;
        for (const [Oh, vh] of Bh) Oh < hh ? kh.set(Oh, vh) : Oh >= xh && kh.set(Oh - bh, vh);
        this.collDirty = kh
      }
      unshift(hh) {
        this.insertAt(0, hh)
      }
      setRoot(hh) {
        ! function(hh, bh) {
          hh.root = bh;
          const Bh = bh.add(hh);
          kB(hh, hh.parent, hh.parentIndex), Bh && XB(hh, bh, KB)
        }(this, hh)
      }
      setParent(hh, bh, Bh) {
        tB(this, hh, bh, Bh)
      }
      forEachChild(hh) {
        XB(this, hh, fB)
      }
      forEachChildWithCtx(hh, bh) {
        XB(this, hh, bh)
      }
      forEachLive(hh) {
        VB(this, hh, xB)
      }
      forEachLiveWithCtx(hh, bh) {
        VB(this, hh, bh)
      }
      operation(hh) {
        this.paused || this.isFullStateOnly || (this.recordPure(hh), this.root?.enqueueChangeTree(this))
      }
      _routeAndRecord(hh, bh, Bh) {
        if (!this.paused && !this.isFieldFullStateOnly(hh)) {
          if (this.isFieldUnreliable(hh) && !this.isNew) {
            const xh = this.ensureUnreliableRecorder();
            return Bh ? xh.recordRaw(hh, bh) : xh.record(hh, bh), void this.root?.enqueueUnreliable(this)
          }
          Bh ? this.recordRaw(hh, bh) : this.record(hh, bh), this.root?.enqueueChangeTree(this)
        }
      }
      change(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Vh.ADD;
        this._routeAndRecord(hh, bh, !1)
      }
      indexedOperation(hh, bh) {
        this._routeAndRecord(hh, bh, !0)
      }
      getChange(hh) {
        return this.operationAt(hh)
      }
      pause() {
        this.paused = !0
      }
      resume() {
        this.paused = !1
      }
      untracked(hh) {
        const bh = this.paused;
        this.paused = !0;
        try {
          return hh()
        } finally {
          this.paused = bh
        }
      }
      markDirty(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Vh.ADD;
        const Bh = this.paused;
        this.paused = !1;
        try {
          this.change(hh, bh)
        } finally {
          this.paused = Bh
        }
      }
      getValue(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.refTarget[Wh](hh, bh)
      }
      delete(hh, bh) {
        if (void 0 === hh) {
          try {
            throw new Error(`@colyseus/schema ${this.ref.constructor.name}: trying to delete non-existing index '${hh}'`)
          } catch (kV) {
            console.warn(kV)
          }
          return
        }
        if (this.paused || this.isFieldFullStateOnly(hh)) return this.getValue(hh);
        const Bh = this.isFieldUnreliable(hh) && !this.isNew;
        Bh ? this.ensureUnreliableRecorder().recordDelete(hh, bh ?? Vh.DELETE) : this.recordDelete(hh, bh ?? Vh.DELETE);
        const xh = this.getValue(hh);
        return xh && xh[th] && this.root?.remove(xh[th]), Bh ? this.root?.enqueueUnreliable(this) : this.root?.enqueueChangeTree(this), xh
      }
      endEncode() {
        this.reset(), this.changesNode = void 0, this._isSchema || this.refTarget[Kh]?.(), this.isNew = !1
      }
      endEncodeUnreliable() {
        this.unreliableRecorder?.reset(), this.unreliableChangesNode = void 0, this._isSchema || this.refTarget[Kh]?.()
      }
      discard() {
        this._isSchema || this.refTarget[Kh]?.(), this.reset(), this.unreliableRecorder?.reset()
      }
      discardAll() {
        const hh = hh => {
          if (hh < 0) return;
          const bh = this.getValue(hh);
          bh && bh[th] && bh[th].discardAll()
        };
        this.forEach(hh), this.unreliableRecorder?.forEach(hh), this.discard()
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
      addParent(hh, bh) {
        ! function(hh, bh, Bh) {
          if (hh.parentRef) {
            if (hh.parentRef[th] === bh[th]) return void(hh._parentIndex = Bh);
            if (bB(hh, ((hh, Bh) => hh[th] === bh[th]))) return void(hh._parentIndex = Bh)
          }
          void 0 === hh.parentRef ? (hh.parentRef = bh, hh._parentIndex = Bh) : (hh.extraParents = {
            ref: hh.parentRef,
            index: hh._parentIndex,
            next: hh.extraParents
          }, hh.parentRef = bh, hh._parentIndex = Bh)
        }(this, hh, bh)
      }
      setParentIndex(hh, bh) {
        ! function(hh, bh, Bh) {
          if (void 0 !== hh.extraParents)
            if (hh.parentRef[th] !== bh[th]) {
              for (let xh = hh.extraParents; void 0 !== xh; xh = xh.next)
                if (xh.ref[th] === bh[th]) return void(xh.index = Bh)
            } else hh._parentIndex = Bh;
          else hh._parentIndex = Bh
        }(this, hh, bh)
      }
      removeParent() {
        return function(hh, bh) {
          if (hh.parentRef && hh.parentRef[th] === bh[th]) return hh.extraParents ? (hh.parentRef = hh.extraParents.ref, hh._parentIndex = hh.extraParents.index, hh.extraParents = hh.extraParents.next) : (hh.parentRef = void 0, hh._parentIndex = void 0), !0;
          let Bh = hh.extraParents,
            xh = null;
          for (; Bh;) {
            if (Bh.ref[th] === bh[th]) return xh ? xh.next = Bh.next : hh.extraParents = Bh.next, !0;
            xh = Bh, Bh = Bh.next
          }
          return void 0 === hh.parentRef
        }(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.parent)
      }
      findParent(hh) {
        return function(hh, bh) {
          if (void 0 !== hh.parentRef && bh(hh.parentRef, hh._parentIndex)) return {
            ref: hh.parentRef,
            index: hh._parentIndex
          };
          for (let Bh = hh.extraParents; void 0 !== Bh; Bh = Bh.next)
            if (bh(Bh.ref, Bh.index)) return {
              ref: Bh.ref,
              index: Bh.index
            }
        }(this, hh)
      }
      hasParent(hh) {
        return bB(this, hh)
      }
      indexInParent(hh) {
        return function(hh, bh) {
          if (hh.parentRef && hh.parentRef[th] === bh[th]) return hh._parentIndex;
          for (let Bh = hh.extraParents; void 0 !== Bh; Bh = Bh.next)
            if (Bh.ref[th] === bh[th]) return Bh.index
        }(this, hh)
      }
      getAllParents() {
        return function(hh) {
          const bh = [];
          hh.parentRef && bh.push({
            ref: hh.parentRef,
            index: hh._parentIndex
          });
          let Bh = hh.extraParents;
          for (; Bh;) bh.push({
            ref: Bh.ref,
            index: Bh.index
          }), Bh = Bh.next;
          return bh
        }(this)
      }
    }
    class JB {
      ref;
      root = void 0;
      parentRef = void 0;
      paused = !1;
      isNew = !1;
      flags = 0;
      constructor(hh) {
        this.ref = hh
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
      untracked(hh) {
        return hh()
      }
      markDirty() {}
      forEachChild(hh) {
        const bh = this.ref;
        if (bh[fh]) {
          if ("string" !== typeof bh[fh])
            for (const [Bh, xh] of bh.entries()) xh && hh(xh[th], bh._collectionIndexes?.[Bh] ?? Bh);
          return
        }
        const Bh = bh.constructor,
          xh = Bh?.[Symbol.metadata];
        if (!xh) return;
        const Vh = xh[ph] ?? [];
        for (let kh = 0; kh < Vh.length; kh++) {
          const Bh = Vh[kh],
            Oh = bh[xh[Bh].name];
          Oh && hh(Oh[th], Bh)
        }
      }
      forEachChildWithCtx(hh, bh) {
        this.forEachChild(((Bh, xh) => bh(hh, Bh, xh)))
      }
      forEachLive() {}
      forEachLiveWithCtx() {}
      forEach() {}
    }

    function SB(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hh;
      var Bh;
      Object.defineProperty(hh, th, {
        value: (Bh = bh, new JB(Bh)),
        enumerable: !1,
        writable: !0
      })
    }

    function aB(hh, bh, Bh, xh, kh, Oh, Zh) {
      void 0 !== Zh ? Zh(bh, xh, Oh) : "string" === typeof Bh ? bb[Bh]?.(bh, xh, Oh) : null != Bh[Symbol.metadata] ? (bb.number(bh, xh[vh], Oh), (kh & Vh.ADD) === Vh.ADD && hh.tryEncodeTypeId(bh, Bh, xh.constructor, Oh)) : bb.number(bh, xh[vh], Oh)
    }
    const NB = function(hh, bh, Bh, xh, kh, Oh, vh, Zh) {
        if (bh[Oh.offset++] = 255 & (xh | kh), kh === Vh.DELETE) return;
        const Rh = Bh.encDescriptor,
          nh = Bh.ref,
          oh = nh[lh][xh] ?? nh[Rh.names[xh]];
        aB(hh, bh, Rh.types[xh], oh, kh, Oh, Rh.encoders[xh])
      },
      gB = function(hh, bh, Bh, xh, kh, Oh) {
        if (bh[Oh.offset++] = 255 & kh, bb.number(bh, xh, Oh), kh === Vh.DELETE) return;
        const vh = Bh.ref;
        if ((kh & Vh.ADD) === Vh.ADD) {
          const hh = vh.$indexes.get(xh);
          bb.string(bh, hh, Oh)
        }
        aB(hh, bh, vh[fh], vh[Wh](xh), kh, Oh)
      },
      FB = function(hh, bh, Bh, xh, kh, Oh) {
        if (bh[Oh.offset++] = 255 & kh, bb.number(bh, xh, Oh), kh === Vh.DELETE) return;
        const vh = Bh.ref;
        aB(hh, bh, vh[fh], vh[Wh](xh), kh, Oh)
      },
      sB = function(hh, bh, Bh, xh, kh, Oh) {
        const vh = Bh.ref;
        (kh & Vh.ADD) === Vh.ADD && "function" === typeof vh.set ? gB(hh, bh, Bh, xh, kh, Oh) : FB(hh, bh, Bh, xh, kh, Oh)
      },
      qB = function(hh, bh, Bh, xh, kh, Oh, Zh, Rh) {
        const nh = Bh.refTarget,
          oh = nh[fh],
          Th = "string" !== typeof oh;
        let Hh;
        if (Rh && Bh.isFiltered && Th) {
          const hh = nh.tmpItems[xh];
          if (!hh) return;
          if (Hh = hh[vh], kh === Vh.DELETE) kh = Vh.DELETE_BY_REFID;
          else if ((kh & Vh.ADD) === Vh.ADD) kh = Vh.ADD_BY_REFID;
          else if ((kh & Vh.MOVE) === Vh.MOVE) return
        } else if (kh === Vh.DELETE && Th) {
          const hh = nh.tmpItems[xh];
          if (!hh) return;
          Hh = hh[vh], kh = Vh.DELETE_BY_REFID
        } else Hh = xh;
        if (bh[Oh.offset++] = 255 & kh, bb.number(bh, Hh, Oh), kh === Vh.DELETE || kh === Vh.DELETE_BY_REFID) return;
        aB(hh, bh, oh, nh[Wh](xh, Zh), kh, Oh)
      };

    function zB(hh, bh, Bh, xh, kh, Oh, Zh) {
      const Rh = hh.resyncVisited;
      let nh = Rh.get(hh.currentRefId);
      if (void 0 === nh && Rh.set(hh.currentRefId, nh = new Set), nh.add(xh), void 0 !== kh && Bh === Vh.ADD && kh !== Oh) {
        const Bh = kh[vh];
        void 0 !== Bh && (hh.root.removeRef(Bh), Zh?.push({
          ref: bh,
          refId: hh.currentRefId,
          op: Vh.DELETE,
          dynamicIndex: xh,
          value: void 0,
          previousValue: kh
        }))
      }
    }

    function cB(hh, bh, Bh, xh) {
      const Vh = bh[vh];
      if (void 0 === Vh || Bh.has(Vh)) return;
      Bh.add(Vh);
      const kh = bh.constructor[Symbol.metadata],
        Oh = kh?.[ph];
      if (void 0 === Oh) return;
      const Zh = kh[Sh];
      for (let vh = 0; vh < Oh.length; vh++) {
        const Vh = Oh[vh];
        if (void 0 !== Zh && Zh.includes(Vh)) continue;
        const Rh = kh[Vh],
          nh = bh[Rh.name];
        nh && (dx.is(Rh.type) ? cB(hh, nh, Bh, xh) : DB(hh, nh, Bh, xh))
      }
    }

    function DB(hh, bh, Bh, xh) {
      const kh = bh[Xh] ?? bh,
        Oh = kh[vh];
      if (void 0 === Oh || Bh.has(Oh)) return;
      Bh.add(Oh);
      const Zh = hh.resyncVisited.get(Oh);
      if (void 0 === Zh) return;
      const Rh = hh.root;
      kh[Hh](Zh, ((hh, Bh) => {
        xh?.push({
          ref: bh,
          refId: Oh,
          op: Vh.DELETE,
          dynamicIndex: Bh,
          value: void 0,
          previousValue: hh
        });
        const kh = hh?.[vh];
        void 0 !== kh && Rh.removeRef(kh)
      }), (bh => {
        dx.isSchema(bh) && cB(hh, bh, Bh, xh)
      }))
    }
    const jB = 1,
      eB = 2,
      GB = 3,
      yB = 4,
      PB = 5;

    function rB(hh, bh, Bh, xh, kh, Oh, Zh, Rh, nh) {
      const oh = hh.root;
      let Wh;
      if ((bh & Vh.DELETE) === Vh.DELETE) {
        const hh = kh?.[vh];
        void 0 !== hh && oh.removeRef(hh), bh !== Vh.DELETE_AND_ADD && Bh[Th](xh), Wh = void 0
      }
      if (bh === Vh.DELETE);
      else if ("string" === typeof Oh) Wh = mb[Oh](Zh, Rh);
      else if (Fb(Oh)) Wh = function(hh, bh, Bh) {
        return qb(hh, (0, mb[hh.wire])(bh, Bh))
      }(Oh.quantized, Zh, Rh);
      else if (dx.is(Oh)) {
        const Bh = mb.number(Zh, Rh);
        if (Wh = oh.refs.get(Bh), (bh & Vh.ADD) === Vh.ADD) {
          const xh = hh.getInstanceType(Zh, Rh, Oh);
          Wh || (Wh = hh.createInstanceOfType(xh)), oh.addRef(Bh, Wh, Wh !== kh || bh === Vh.DELETE_AND_ADD && Wh === kh)
        }
      } else {
        const Bh = (Hh = Object.keys(Oh)[0], wb[Hh]),
          xh = mb.number(Zh, Rh);
        null !== hh.resyncVisited && function(hh, bh) {
          const Bh = hh.resyncVisited;
          Bh.has(bh) || Bh.set(bh, new Set)
        }(hh, xh);
        const Th = oh.refs.has(xh) ? kh || oh.refs.get(xh) : Bh.constructor.initializeForDecoder();
        if (Wh = Th.clone(!0), Wh[fh] = Object.values(Oh)[0], kh) {
          let hh = kh[vh];
          if (void 0 !== hh && xh !== hh) {
            (bh & Vh.DELETE) !== Vh.DELETE && oh.removeRef(hh);
            const Bh = kh.entries();
            let xh;
            for (;
              (xh = Bh.next()) && !xh.done;) {
              const [bh, Bh] = xh.value;
              "object" === typeof Bh && (hh = Bh[vh]), nh?.push({
                ref: kh,
                refId: hh,
                op: Vh.DELETE,
                field: bh,
                value: void 0,
                previousValue: Bh
              })
            }
          }
        }
        oh.addRef(xh, Wh, Th !== kh || bh === Vh.DELETE_AND_ADD && Th === kh)
      }
      var Hh;
      return Wh
    }
    const UB = function(hh, bh, Bh, xh, Vh) {
        const kh = bh[Bh.offset++],
          Oh = xh.constructor[Symbol.metadata],
          vh = kh >> 6 << 6,
          Zh = kh % (vh || 255),
          Rh = Oh[Zh];
        if (void 0 === Rh) return console.warn("@colyseus/schema: field not defined at", {
          index: Zh,
          ref: xh.constructor.name,
          metadata: Oh
        }), -1;
        const nh = !0 === Rh.deprecated,
          oh = nh ? void 0 : xh[Wh](Zh),
          Th = rB(hh, vh, xh, Zh, oh, Rh.type, bh, Bh, Vh);
        nh || (null !== Th && void 0 !== Th && (xh[Rh.name] = Th), oh !== Th && Vh?.push({
          ref: xh,
          refId: hh.currentRefId,
          op: vh,
          field: Rh.name,
          value: Th,
          previousValue: oh
        }))
      },
      AB = function(hh, bh, Bh, xh, kh) {
        const Oh = xh[Xh] ?? xh,
          vh = bh[Bh.offset++];
        if (vh === Vh.CLEAR) return hh.removeChildRefs(Oh, kh), void Oh.clear();
        const Zh = mb.number(bh, Bh),
          Rh = Oh[fh],
          nh = Oh.constructor.COLLECTION_KIND;
        let oh;
        (vh & Vh.ADD) === Vh.ADD ? nh === jB ? (oh = mb.string(bh, Bh), Oh.setIndex(Zh, oh)) : oh = Zh : oh = Oh.getIndex(Zh);
        const Th = Oh[Wh](Zh),
          Hh = rB(hh, vh, xh, Zh, Th, Rh, bh, Bh, kh);
        if (null !== hh.resyncVisited && zB(hh, xh, vh, oh, Th, Hh, kh), null !== Hh && void 0 !== Hh) switch (nh) {
          case jB:
            Oh.$items.set(oh, Hh);
            break;
          case eB:
            Oh.$setAt(Zh, Hh, null !== hh.resyncVisited && vh === Vh.ADD ? Vh.REPLACE : vh);
            break;
          case GB:
          case yB:
          case PB:
            Oh.$items.has(Zh) || (Oh.$items.set(Zh, Hh), "number" === typeof Oh.$refId && Zh >= Oh.$refId && (Oh.$refId = Zh + 1));
            break;
          default:
            console.warn(`@colyseus/schema: missing COLLECTION_KIND on ${Oh.constructor?.name} \u2014 item at index ${Zh} was not stored.`)
        }
        Th !== Hh && kh?.push({
          ref: xh,
          refId: hh.currentRefId,
          op: vh,
          dynamicIndex: oh,
          value: Hh,
          previousValue: Th
        })
      },
      MB = function(hh, bh, Bh, xh, kh) {
        const Oh = xh[Xh] ?? xh;
        let vh, Zh = bh[Bh.offset++];
        if (Zh === Vh.CLEAR) return hh.removeChildRefs(Oh, kh), void Oh.clear();
        if (Zh === Vh.REVERSE) return void Oh.items.reverse();
        if (Zh === Vh.DELETE_BY_REFID) {
          const Zh = mb.number(bh, Bh),
            Rh = hh.root.refs.get(Zh);
          if (void 0 === Rh) return;
          if (hh.root.removeRef(Zh), vh = Oh.findIndex((hh => hh === Rh)), -1 === vh) return;
          return Oh[Th](vh), void kh?.push({
            ref: xh,
            refId: hh.currentRefId,
            op: Vh.DELETE,
            dynamicIndex: vh,
            value: void 0,
            previousValue: Rh
          })
        }
        if (Zh === Vh.ADD_BY_REFID) {
          const xh = mb.number(bh, Bh),
            Vh = hh.root.refs.get(xh);
          Vh && (vh = Oh.findIndex((hh => hh === Vh))), -1 !== vh && void 0 !== vh || (vh = Oh.length)
        } else vh = mb.number(bh, Bh);
        const Rh = Oh[fh];
        let nh = vh;
        const oh = Oh.items[vh],
          Wh = rB(hh, Zh, xh, vh, oh, Rh, bh, Bh, kh);
        null !== hh.resyncVisited && zB(hh, xh, Zh, vh, oh, Wh, kh), null !== Wh && void 0 !== Wh && Wh !== oh && Oh.$setAt(vh, Wh, null !== hh.resyncVisited && Zh === Vh.ADD ? Vh.REPLACE : Zh), oh !== Wh && kh?.push({
          ref: xh,
          refId: hh.currentRefId,
          op: Zh,
          dynamicIndex: nh,
          value: Wh,
          previousValue: oh
        })
      };
    class EB extends Error {}

    function uB(hh, bh, Bh, xh) {
      if (!(hh instanceof bh)) throw new EB(`a '${bh.name}' was expected, but '${hh&&hh.constructor.name}' was provided in ${Bh.constructor.name}#${xh}`)
    }
    const hx = (hh, bh) => {
        const Bh = hh.toString(),
          xh = bh.toString();
        return Bh < xh ? -1 : Bh > xh ? 1 : 0
      },
      bx = {
        get: (hh, bh) => "symbol" === typeof bh || isNaN(bh) ? Reflect.get(hh, bh) : hh.items[bh],
        set: (hh, bh, Bh) => {
          if ("symbol" !== typeof bh && !isNaN(bh)) {
            if (void 0 === Bh || null === Bh) hh.$deleteAt(bh);
            else {
              let xh;
              if (Bh[th]) {
                uB(Bh, hh[fh], hh, bh);
                const kh = hh.items[bh];
                hh.isMovingItems ? (xh = hh.$wireIndex(Number(bh)), void 0 !== kh ? Bh[th].isNew ? hh[th].indexedOperation(xh, Vh.MOVE_AND_ADD) : (hh[th].getChange(xh) & Vh.DELETE) === Vh.DELETE ? hh[th].indexedOperation(xh, Vh.DELETE_AND_MOVE) : hh[th].indexedOperation(xh, Vh.MOVE) : Bh[th].isNew && hh[th].indexedOperation(xh, Vh.ADD), Bh[th].setParent(hh, hh[th].root, xh)) : xh = hh.$changeAt(Number(bh), Bh), void 0 !== kh && kh[th].root?.remove(kh[th])
              } else xh = hh.$changeAt(Number(bh), Bh);
              hh.items[bh] = Bh, void 0 !== xh && (hh.tmpItems[xh] = Bh)
            }
            return !0
          }
          return Reflect.set(hh, bh, Bh)
        },
        deleteProperty: (hh, bh) => ("number" === typeof bh ? hh.$deleteAt(bh) : delete hh[bh], !0),
        has: (hh, bh) => "symbol" === typeof bh || isNaN(Number(bh)) ? Reflect.has(hh, bh) : Reflect.has(hh.items, bh)
      };
    class Bx {
      [th];
      [vh];
      [Xh];
      [fh];
      items = [];
      tmpItems = [];
      deletedIndexes = [];
      isMovingItems = !1;
      _needsCompaction = !1;
      static[Rh] = qB;
      static[nh] = MB;
      static COLLECTION_KIND = eB;
      static[oh](hh, bh, Bh) {
        if (!Bh) return !0;
        const xh = hh[Xh] ?? hh;
        return "string" === typeof xh[fh] || Bh.isChangeTreeVisible(xh.tmpItems[bh]?.[th])
      }
      static is(hh) {
        return Array.isArray(hh) || void 0 !== hh.array
      }
      static from(hh) {
        return new Bx(...Array.from(hh))
      }
      constructor() {
        this[fh] = void 0, this[Xh] = this;
        const hh = new Proxy(this, bx);
        return Object.defineProperty(this, th, {
          value: new IB(hh, this),
          enumerable: !1,
          writable: !0
        }), arguments.length > 0 && this.push(...arguments), hh
      }
      static initializeForDecoder() {
        const hh = Object.create(Bx.prototype);
        hh.items = [], hh.isMovingItems = !1, hh._needsCompaction = !1, hh[fh] = void 0, hh[Xh] = hh;
        const bh = new Proxy(hh, bx);
        return SB(hh, bh), bh
      }
      set length(hh) {
        0 === hh ? this.clear() : hh < this.items.length ? this.splice(hh, this.length - hh) : console.warn("ArraySchema: can't set .length to a higher value than its length.")
      }
      get length() {
        return this.items.length
      }
      pauseTracking() {
        this[th].pause()
      }
      resumeTracking() {
        this[th].resume()
      }
      untracked(hh) {
        return this[th].untracked(hh)
      }
      get isTrackingPaused() {
        return this[th].paused
      }
      push() {
        const hh = this[Xh],
          bh = hh.items,
          Bh = hh.tmpItems,
          xh = hh[th],
          kh = hh[fh];
        let Oh = Bh.length;
        for (let vh = 0, Zh = arguments.length; vh < Zh; vh++, Oh++) {
          const Zh = vh < 0 || arguments.length <= vh ? void 0 : arguments[vh];
          if (void 0 === Zh || null === Zh) return;
          "object" === typeof Zh && kh && uB(Zh, kh, hh, vh), xh.indexedOperation(Oh, Vh.ADD), bh.push(Zh), Bh.push(Zh), Zh[th]?.setParent(this, xh.root, Oh)
        }
        return Oh
      }
      pop() {
        const hh = this[Xh],
          bh = hh.tmpItems,
          Bh = hh.deletedIndexes;
        let xh = -1;
        for (let kh = bh.length - 1; kh >= 0; kh--)
          if (!0 !== Bh[kh]) {
            xh = kh;
            break
          } if (xh < 0) return;
        const Vh = hh.$isUnsentAdd(xh);
        return hh[th].delete(xh), Vh ? hh.$cancelAdd(xh) : Bh[xh] = !0, hh.items.pop()
      }
      at(hh) {
        return hh < 0 && (hh += this.length), this.items[hh]
      }
      $wireIndex(hh) {
        const bh = this.deletedIndexes;
        if (0 === bh.length) return hh;
        const Bh = this.tmpItems;
        let xh = 0;
        for (let Vh = 0; Vh < Bh.length; Vh++)
          if (!0 !== bh[Vh]) {
            if (xh === hh) return Vh;
            xh++
          } return Bh.length + (hh - xh)
      }
      $isUnsentAdd(hh) {
        const bh = this[th];
        return 0 === (576 & bh.flags) && !bh.paused && "string" !== typeof this[fh] && bh.operationAt(hh) === Vh.ADD
      }
      $cancelAdd(hh) {
        let bh = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Bh = this[th],
          xh = this.tmpItems[hh];
        this.tmpItems.splice(hh, 1), this.deletedIndexes.length > 0 && this.deletedIndexes.splice(hh, 1), Bh.removeAt(hh, 1);
        const Vh = xh?.[th];
        void 0 !== Vh && void 0 === Vh.root && Vh.removeParent(this), bh && this.$reindexChildren(hh)
      }
      $reindexChildren(hh, bh) {
        if (!this[th].hasFilteredFields) return;
        if ("string" === typeof this[fh]) return;
        const Bh = this.tmpItems,
          xh = Bh.length;
        if (void 0 !== bh)
          for (; hh < xh && Bh[hh] === bh[hh];) hh++;
        for (let Vh = hh; Vh < xh; Vh++) Bh[Vh]?.[th]?.setParentIndex(this, Vh)
      }
      $changeAt(hh, bh) {
        if (void 0 === bh || null === bh) return void console.error("ArraySchema items cannot be null nor undefined; Use `splice(index, 1)` instead.");
        if (this.items[hh] === bh) return;
        const Bh = void 0 !== this.items[hh] ? "object" === typeof bh ? Vh.DELETE_AND_ADD : Vh.REPLACE : Vh.ADD,
          xh = this.$wireIndex(hh),
          kh = this[th];
        return kh.change(xh, Bh), bh[th]?.setParent(this, kh.root, xh), xh
      }
      $deleteAt(hh, bh) {
        this[th].delete(this.$wireIndex(hh), bh)
      }
      $setAt(hh, bh, Bh) {
        Bh === Vh.ADD && void 0 !== this.items[hh] ? this.items.splice(hh, 0, bh) : Bh === Vh.DELETE_AND_MOVE ? (this.items.splice(hh, 1), this.items[hh] = bh) : (hh > this.items.length && (this._needsCompaction = !0), this.items[hh] = bh)
      }
      clear() {
        const hh = this[Xh];
        if (0 === hh.items.length) return;
        const bh = hh[th];
        bh.forEachChild(((hh, Bh) => {
          bh.root?.remove(hh)
        })), bh.discard(), bh.operation(Vh.CLEAR), hh.items.length = 0, hh.tmpItems.length = 0
      } [mh]() {
        const hh = this[Xh] ?? this,
          bh = hh[th];
        if (bh.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed ArraySchema (pooling not supported).");
        const Bh = hh.items;
        for (let xh = 0; xh < Bh.length; xh++) Bh[xh]?.[mh]?.();
        hh.items.length = 0, hh.tmpItems.length = 0, hh.deletedIndexes.length = 0, bh.recycle(), hh[vh] = void 0
      }
      concat() {
        return new Bx(...this.items.concat(...arguments))
      }
      join(hh) {
        return this.items.join(hh)
      }
      reverse() {
        const hh = this[Xh],
          bh = hh[th];
        if (bh.has() || hh.deletedIndexes.length > 0) {
          const bh = hh.items.slice().reverse();
          return this.clear(), this.push(...bh), this
        }
        return bh.operation(Vh.REVERSE), hh.items.reverse(), hh.tmpItems.reverse(), hh.$reindexChildren(0), this
      }
      shift() {
        const hh = this[Xh],
          bh = hh.items;
        if (0 === bh.length) return;
        const Bh = hh[th],
          xh = hh.deletedIndexes;
        let kh = 0;
        for (; !0 === xh[kh];) kh++;
        const Oh = hh.$isUnsentAdd(kh);
        return Bh.delete(kh, Vh.DELETE), Oh ? hh.$cancelAdd(kh) : xh[kh] = !0, bh.shift()
      }
      slice(hh, bh) {
        const Bh = new Bx;
        return Bh.push(...this.items.slice(hh, bh)), Bh
      }
      sort() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : hx;
        const bh = this[Xh];
        bh.isMovingItems = !0;
        const Bh = bh[th];
        return bh.items.sort(hh).forEach(((hh, bh) => Bh.change(bh, Vh.REPLACE))), bh.tmpItems.sort(hh), bh.$reindexChildren(0), bh.isMovingItems = !1, this
      }
      splice(hh, bh) {
        const Bh = this[Xh],
          xh = Bh[th],
          kh = Bh.items,
          Oh = Bh.tmpItems,
          vh = Bh.deletedIndexes,
          Zh = kh.length,
          Rh = Oh.length;
        for (var nh = arguments.length, oh = new Array(nh > 2 ? nh - 2 : 0), Wh = 2; Wh < nh; Wh++) oh[Wh - 2] = arguments[Wh];
        const Th = oh.length,
          Hh = [];
        for (let Vh = 0; Vh < Rh; Vh++) !0 !== vh[Vh] && Hh.push(Vh);
        let fh;
        if (Zh > hh) {
          void 0 === bh && (bh = Zh - hh);
          for (let kh = hh; kh < hh + bh; kh++) {
            const hh = Hh[kh],
              bh = Bh.$isUnsentAdd(hh);
            xh.delete(hh, Vh.DELETE), bh ? (fh ??= []).push(hh) : vh[hh] = !0
          }
        } else bh = 0;
        if (Th > 0) {
          const kh = Hh[hh] ?? Zh,
            Rh = Math.min(Th, bh);
          for (let hh = 0; hh < Rh; hh++) {
            const bh = kh + hh;
            let Bh;
            const Zh = void 0 !== fh ? fh.indexOf(bh) : -1; - 1 !== Zh ? (fh.splice(Zh, 1), Bh = Vh.ADD) : Bh = vh[bh] ? Vh.DELETE_AND_ADD : Vh.ADD, xh.indexedOperation(bh, Bh), Oh[bh] = oh[hh], vh[bh] = !1, oh[hh][th]?.setParent(this, xh.root, bh)
          }
          const nh = Th - Rh;
          if (nh > 0) {
            const hh = kh + Rh;
            xh.insertAt(hh, nh);
            for (let bh = 0; bh < nh; bh++) oh[Rh + bh][th]?.setParent(this, xh.root, hh + bh);
            vh.length > 0 && vh.splice(hh, 0, ...new Array(nh).fill(!1)), Oh.splice(hh, 0, ...oh.slice(Rh)), Bh.$reindexChildren(hh + nh)
          }
        }
        if (void 0 !== fh && fh.length > 0) {
          for (let hh = fh.length - 1; hh >= 0; hh--) Bh.$cancelAdd(fh[hh], !1);
          Bh.$reindexChildren(fh[0])
        }
        return xh.root?.enqueueChangeTree(xh), kh.splice(hh, bh, ...oh)
      }
      unshift() {
        const hh = this[Xh],
          bh = hh[th];
        bh.unshift(arguments.length);
        for (let xh = 0; xh < arguments.length; xh++)(xh < 0 || arguments.length <= xh ? void 0 : arguments[xh])?.[th]?.setParent(this, bh.root, xh);
        const Bh = hh.deletedIndexes;
        return Bh.length > 0 && Bh.unshift(...new Array(arguments.length).fill(!1)), hh.tmpItems.unshift(...arguments), hh.$reindexChildren(arguments.length), hh.items.unshift(...arguments)
      }
      indexOf(hh, bh) {
        return this.items.indexOf(hh, bh)
      }
      lastIndexOf(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length - 1;
        return this.items.lastIndexOf(hh, bh)
      }
      every(hh, bh) {
        return this.items.every(hh, bh)
      }
      some(hh, bh) {
        return this.items.some(hh, bh)
      }
      forEach(hh, bh) {
        return this.items.forEach(hh, bh)
      }
      map(hh, bh) {
        return this.items.map(hh, bh)
      }
      filter(hh, bh) {
        return this.items.filter(hh, bh)
      }
      reduce(hh, bh) {
        return this.items.reduce.apply(this.items, arguments)
      }
      reduceRight(hh, bh) {
        return this.items.reduceRight.apply(this.items, arguments)
      }
      find(hh, bh) {
        return this.items.find(hh, bh)
      }
      findIndex(hh, bh) {
        return this.items.findIndex(hh, bh)
      }
      fill(hh, bh, Bh) {
        throw new Error("ArraySchema#fill() not implemented")
      }
      copyWithin(hh, bh, Bh) {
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
        return Bx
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
      includes(hh, bh) {
        return this.items.includes(hh, bh)
      }
      flatMap(hh, bh) {
        throw new Error("ArraySchema#flatMap() is not supported.")
      }
      flat(hh) {
        throw new Error("ArraySchema#flat() is not supported.")
      }
      findLast() {
        return this.items.findLast.apply(this.items, arguments)
      }
      findLastIndex() {
        for (var hh = arguments.length, bh = new Array(hh), Bh = 0; Bh < hh; Bh++) bh[Bh] = arguments[Bh];
        return this.items.findLastIndex.apply(this.items, arguments)
      }
      with(hh, bh) {
        const Bh = this.items.slice();
        return hh < 0 && (hh += this.length), Bh[hh] = bh, new Bx(...Bh)
      }
      toReversed() {
        return this.items.slice().reverse()
      }
      toSorted(hh) {
        return this.items.slice().sort(hh)
      }
      toSpliced(hh, bh) {
        for (var Bh = arguments.length, xh = new Array(Bh > 2 ? Bh - 2 : 0), Vh = 2; Vh < Bh; Vh++) xh[Vh - 2] = arguments[Vh];
        const kh = this.items.slice();
        return kh.splice.apply(kh, arguments), kh
      }
      shuffle() {
        return this.move((hh => {
          let bh = this.items.length;
          for (; 0 != bh;) {
            let hh = Math.floor(Math.random() * bh);
            bh--, [this[bh], this[hh]] = [this[hh], this[bh]]
          }
        }))
      }
      move(hh) {
        return this.isMovingItems = !0, hh(this), this.isMovingItems = !1, this
      } [Wh](hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Bh = this[Xh] ?? this;
        return bh || Bh.deletedIndexes[hh] ? Bh.items[hh] : Bh.tmpItems[hh] || Bh.items[hh]
      } [Th](hh) {
        const bh = this[Xh] ?? this;
        bh.items[hh] = void 0, bh._needsCompaction = !0
      } [Kh]() {
        const hh = this.tmpItems;
        this.tmpItems = this.items.slice(), this.deletedIndexes.length > 0 && (this.$reindexChildren(0, hh), this.deletedIndexes.length = 0)
      } [wh]() {
        const hh = this[Xh] ?? this;
        hh._needsCompaction && (hh._needsCompaction = !1, hh.items = hh.items.filter((hh => void 0 !== hh)))
      } [Hh](hh, bh, Bh) {
        const xh = this[Xh] ?? this,
          Vh = xh.items;
        let kh = !1;
        for (let Oh = 0; Oh < Vh.length; Oh++) {
          const vh = Vh[Oh];
          hh.has(Oh) ? Bh(vh) : (kh = !0, bh(vh, Oh), xh[Th](Oh))
        }
        kh && xh[wh]()
      }
      toArray() {
        return this.items.slice(0)
      }
      toJSON() {
        return this.toArray().map((hh => "function" === typeof hh.toJSON ? hh.toJSON() : hh))
      }
      clone(hh) {
        let bh;
        return hh ? (bh = new Bx, bh.push(...this.items)) : bh = new Bx(...this.map((hh => hh[th] ? hh.clone() : hh))), bh
      }
    }
    Cb("array", {
      constructor: Bx
    });
    class xx {
      keyByIndex = new Map;
      indexByKey = Object.create(null);
      nextIndex = 0;
      snapshots;
      indexOf(hh) {
        const bh = this.indexByKey[hh];
        return void 0 === bh ? void 0 : bh
      }
      assign(hh) {
        const bh = this.nextIndex++;
        return this.indexByKey[hh] = bh, this.keyByIndex.set(bh, hh), bh
      }
      snapshot(hh, bh) {
        (this.snapshots ??= new Map).set(hh, bh)
      }
      forgetSnapshot(hh) {
        this.snapshots?.delete(hh)
      }
      snapshotAt(hh) {
        return this.snapshots?.get(hh)
      }
      setIndex(hh, bh) {
        this.keyByIndex.set(hh, bh), this.indexByKey[bh] = hh
      }
      keyOf(hh) {
        return this.keyByIndex.get(hh)
      }
      cleanupAfterEncode() {
        if (void 0 !== this.snapshots) {
          for (const [hh] of this.snapshots) {
            const bh = this.keyByIndex.get(hh);
            void 0 !== bh && (delete this.indexByKey[bh], this.keyByIndex.delete(hh))
          }
          this.snapshots.clear()
        }
      }
      reset() {
        this.indexByKey = Object.create(null), this.keyByIndex.clear(), this.snapshots?.clear(), this.nextIndex = 0
      }
    }
    class Vx {
      [th];
      [vh];
      childType;
      [fh];
      $items = new Map;
      journal = new xx;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(hh) {
        (this._stream ??= Qb()).maxPerTick = hh
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(hh) {
        (this._stream ??= Qb()).priority = hh
      }
      get $indexes() {
        return this.journal.keyByIndex
      }
      get _collectionIndexes() {
        return this.journal.indexByKey
      }
      static[Rh] = gB;
      static[nh] = AB;
      static COLLECTION_KIND = jB;
      static[oh](hh, bh, Bh) {
        if (!Bh || "string" === typeof hh[fh]) return !0;
        const xh = hh[Wh](bh) ?? hh.journal.snapshotAt(bh);
        return Bh.isChangeTreeVisible(xh[th])
      }
      static is(hh) {
        return void 0 !== hh.map
      }
      constructor(hh) {
        if (Object.defineProperty(this, th, {
            value: new IB(this),
            enumerable: !1,
            writable: !0
          }), this[fh] = void 0, hh)
          if (hh instanceof Map || hh instanceof Vx) hh.forEach(((hh, bh) => this.set(bh, hh)));
          else
            for (const bh in hh) this.set(bh, hh[bh])
      }
      static initializeForDecoder() {
        const hh = Object.create(Vx.prototype);
        return hh.$items = new Map, hh.journal = new xx, hh[fh] = void 0, SB(hh), hh
      } [Symbol.iterator]() {
        return this.$items[Symbol.iterator]()
      }
      get[Symbol.toStringTag]() {
        return this.$items[Symbol.toStringTag]
      }
      static get[Symbol.species]() {
        return Vx
      }
      set(hh, bh) {
        if (void 0 === bh || null === bh) throw new Error(`MapSchema#set('${hh}', ${bh}): trying to set ${bh} value on '${hh}'.`);
        "object" === typeof bh && this[fh] && uB(bh, this[fh], this, hh), hh = hh.toString();
        const Bh = this[th],
          xh = void 0 !== bh[th],
          kh = this.journal;
        let Oh, vh = kh.indexOf(hh);
        if (void 0 !== vh) {
          Oh = Vh.REPLACE;
          const Bh = this.$items.get(hh);
          if (Bh === bh) return;
          xh && (Oh = Vh.DELETE_AND_ADD, void 0 !== Bh && Bh[th].root?.remove(Bh[th])), void 0 !== kh.snapshotAt(vh) && kh.forgetSnapshot(vh)
        } else vh = kh.assign(hh), Oh = Vh.ADD;
        return this.$items.set(hh, bh), Oh === Vh.ADD && Bh.isStreamCollection ? void 0 !== Bh.root && pb(this, Bh.root, vh) : Bh.change(vh, Oh), xh && bh[th].setParent(this, Bh.root, vh), this
      }
      get(hh) {
        return this.$items.get(hh)
      }
      getOrInsert(hh, bh) {
        return this.$items.has(hh) ? this.$items.get(hh) : (this.set(hh, bh), bh)
      }
      getOrInsertComputed(hh, bh) {
        if (this.$items.has(hh)) return this.$items.get(hh);
        const Bh = bh(hh);
        return this.set(hh, Bh), Bh
      }
      delete(hh) {
        if (!this.$items.has(hh)) return !1;
        const bh = this.journal.indexOf(hh),
          Bh = this.$items.get(hh),
          xh = this[th];
        if (xh.isStreamCollection) {
          const Vh = xh.root;
          let kh = !1;
          return void 0 !== Vh && (kh = db(this, Vh, this[vh], bh)), void 0 !== Bh?.[th] && Vh?.remove(Bh[th]), this.$items.delete(hh), kh || this.journal.snapshot(bh, Bh), !0
        }
        return this.journal.snapshot(bh, Bh), xh.delete(bh), this.$items.delete(hh)
      }
      clear() {
        const hh = this[th];
        hh.discard(), hh.forEachChild(((bh, Bh) => {
          hh.root?.remove(bh)
        })), this.journal.reset(), this.$items.clear(), hh.operation(Vh.CLEAR)
      } [mh]() {
        const hh = this[th];
        if (hh.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed MapSchema (pooling not supported).");
        this.$items.forEach((hh => hh?.[mh]?.())), this.$items.clear(), this.journal.reset(), hh.recycle(), this[vh] = void 0
      }
      has(hh) {
        return this.$items.has(hh)
      }
      forEach(hh) {
        this.$items.forEach(hh)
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
        this[th].pause()
      }
      resumeTracking() {
        this[th].resume()
      }
      untracked(hh) {
        return this[th].untracked(hh)
      }
      get isTrackingPaused() {
        return this[th].paused
      }
      setIndex(hh, bh) {
        this.journal.setIndex(hh, bh)
      }
      getIndex(hh) {
        return this.journal.keyOf(hh)
      } [Wh](hh) {
        const bh = this.journal.keyOf(hh);
        return void 0 !== bh ? this.$items.get(bh) : void 0
      } [Th](hh) {
        const bh = this.journal.keyOf(hh);
        void 0 !== bh && (this.$items.delete(bh), this.journal.keyByIndex.delete(hh))
      } [Hh](hh, bh, Bh) {
        let xh = null;
        if (this.$items.forEach(((Vh, kh) => {
            hh.has(kh) ? Bh(Vh) : ((xh ??= new Set).add(kh), bh(Vh, kh))
          })), null !== xh) {
          xh.forEach((hh => {
            this.$items.delete(hh), delete this.journal.indexByKey[hh]
          }));
          const hh = [];
          this.journal.keyByIndex.forEach(((bh, Bh) => {
            xh.has(bh) && hh.push(Bh)
          }));
          for (let bh = 0; bh < hh.length; bh++) this.journal.keyByIndex.delete(hh[bh])
        }
      } [Kh]() {
        this.journal.cleanupAfterEncode()
      }
      _dropView(hh) {
        ab(this, hh)
      }
      _unregister() {}
      toJSON() {
        return Object.fromEntries(Array.from(this, (hh => {
          let [bh, Bh] = hh;
          return [bh, "function" === typeof Bh.toJSON ? Bh.toJSON() : Bh]
        })))
      }
      clone(hh) {
        let bh;
        return hh ? bh = Object.assign(new Vx, this) : (bh = new Vx, this.forEach(((hh, Bh) => {
          hh[th] ? bh.set(Bh, hh.clone()) : bh.set(Bh, hh)
        }))), bh
      }
    }
    Cb("map", {
      constructor: Vx
    });
    class kx {
      [th];
      [vh];
      [fh];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(hh) {
        (this._stream ??= Qb()).maxPerTick = hh
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(hh) {
        (this._stream ??= Qb()).priority = hh
      }
      static[Rh] = FB;
      static[nh] = AB;
      static COLLECTION_KIND = yB;
      static[oh](hh, bh, Bh) {
        return !Bh || "string" === typeof hh[fh] || Bh.isChangeTreeVisible((hh[Wh](bh) ?? hh.deletedItems[bh])[th])
      }
      static is(hh) {
        return void 0 !== hh.collection
      }
      constructor(hh) {
        Object.defineProperty(this, th, {
          value: new IB(this),
          enumerable: !1,
          writable: !0
        }), this[fh] = void 0, hh && hh.forEach((hh => this.add(hh)))
      }
      static initializeForDecoder() {
        const hh = Object.create(kx.prototype);
        return hh.$items = new Map, hh.deletedItems = {}, hh.$refId = 0, hh[fh] = void 0, SB(hh), hh
      }
      add(hh) {
        const bh = this.$refId++,
          Bh = this[th];
        return this.$items.set(bh, hh), Bh.isStreamCollection ? void 0 !== Bh.root && pb(this, Bh.root, bh) : Bh.change(bh), void 0 !== hh[th] && hh[th].setParent(this, Bh.root, bh), bh
      }
      at(hh) {
        const bh = Array.from(this.$items.keys())[hh];
        return this.$items.get(bh)
      }
      entries() {
        return this.$items.entries()
      }
      delete(hh) {
        const bh = this.$items.entries();
        let Bh, xh;
        for (;
          (xh = bh.next()) && !xh.done;)
          if (hh === xh.value[1]) {
            Bh = xh.value[0];
            break
          } if (void 0 === Bh) return !1;
        const Vh = this[th];
        if (Vh.isStreamCollection) {
          const hh = Vh.root,
            bh = this.$items.get(Bh);
          return void 0 !== hh && db(this, hh, this[vh], Bh), void 0 !== bh?.[th] && hh?.remove(bh[th]), this.deletedItems[Bh] = bh, this.$items.delete(Bh)
        }
        return this.deletedItems[Bh] = Vh.delete(Bh), this.$items.delete(Bh)
      }
      clear() {
        const hh = this[th];
        hh.discard(), hh.forEachChild(((bh, Bh) => {
          hh.root?.remove(bh)
        })), this.$items.clear(), hh.operation(Vh.CLEAR)
      } [mh]() {
        const hh = this[th];
        if (hh.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed CollectionSchema (pooling not supported).");
        this.$items.forEach((hh => hh?.[mh]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, hh.recycle(), this[vh] = void 0
      }
      has(hh) {
        return Array.from(this.$items.values()).some((bh => bh === hh))
      }
      forEach(hh) {
        this.$items.forEach(((bh, Bh, xh) => hh(bh, Bh, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[th].pause()
      }
      resumeTracking() {
        this[th].resume()
      }
      untracked(hh) {
        return this[th].untracked(hh)
      }
      get isTrackingPaused() {
        return this[th].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(hh, bh) {}
      getIndex(hh) {
        return hh
      } [Wh](hh) {
        return this.$items.get(hh)
      } [Th](hh) {
        this.$items.delete(hh)
      } [Hh](hh, bh, Bh) {
        let xh = null;
        if (this.$items.forEach(((Vh, kh) => {
            hh.has(kh) ? Bh(Vh) : ((xh ??= []).push(kh), bh(Vh, kh))
          })), null !== xh)
          for (let Vh = 0; Vh < xh.length; Vh++) this[Th](xh[Vh])
      } [Kh]() {
        for (const hh in this.deletedItems) delete this.deletedItems[hh]
      }
      _dropView(hh) {
        ab(this, hh)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const hh = [];
        return this.forEach(((bh, Bh) => {
          hh.push("function" === typeof bh.toJSON ? bh.toJSON() : bh)
        })), hh
      }
      clone(hh) {
        let bh;
        return hh ? bh = Object.assign(new kx, this) : (bh = new kx, this.forEach((hh => {
          hh[th] ? bh.add(hh.clone()) : bh.add(hh)
        }))), bh
      }
    }
    Cb("collection", {
      constructor: kx
    });
    class Ox {
      [th];
      [vh];
      [fh];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(hh) {
        (this._stream ??= Qb()).maxPerTick = hh
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(hh) {
        (this._stream ??= Qb()).priority = hh
      }
      static[Rh] = FB;
      static[nh] = AB;
      static COLLECTION_KIND = GB;
      static[oh](hh, bh, Bh) {
        return !Bh || "string" === typeof hh[fh] || Bh.isVisible((hh[Wh](bh) ?? hh.deletedItems[bh])[th])
      }
      static is(hh) {
        return void 0 !== hh.set
      }
      constructor(hh) {
        Object.defineProperty(this, th, {
          value: new IB(this),
          enumerable: !1,
          writable: !0
        }), this[fh] = void 0, hh && hh.forEach((hh => this.add(hh)))
      }
      static initializeForDecoder() {
        const hh = Object.create(Ox.prototype);
        return hh.$items = new Map, hh.deletedItems = {}, hh.$refId = 0, hh[fh] = void 0, SB(hh), hh
      }
      add(hh) {
        if (this.has(hh)) return !1;
        const bh = this.$refId++,
          Bh = this[th];
        return this.$items.set(bh, hh), Bh.isStreamCollection ? void 0 !== Bh.root && pb(this, Bh.root, bh) : Bh.change(bh, Vh.ADD), void 0 !== hh[th] && hh[th].setParent(this, Bh.root, bh), bh
      }
      entries() {
        return this.$items.entries()
      }
      delete(hh) {
        const bh = this.$items.entries();
        let Bh, xh;
        for (;
          (xh = bh.next()) && !xh.done;)
          if (hh === xh.value[1]) {
            Bh = xh.value[0];
            break
          } if (void 0 === Bh) return !1;
        const Vh = this[th];
        if (Vh.isStreamCollection) {
          const hh = Vh.root,
            bh = this.$items.get(Bh);
          return void 0 !== hh && db(this, hh, this[vh], Bh), void 0 !== bh?.[th] && hh?.remove(bh[th]), this.deletedItems[Bh] = bh, this.$items.delete(Bh)
        }
        return this.deletedItems[Bh] = Vh.delete(Bh), this.$items.delete(Bh)
      }
      clear() {
        const hh = this[th];
        hh.discard(), this.$items.clear(), hh.operation(Vh.CLEAR)
      } [mh]() {
        const hh = this[th];
        if (hh.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed SetSchema (pooling not supported).");
        this.$items.forEach((hh => hh?.[mh]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, hh.recycle(), this[vh] = void 0
      }
      has(hh) {
        const bh = this.$items.values();
        let Bh, xh = !1;
        for (;
          (Bh = bh.next()) && !Bh.done;)
          if (hh === Bh.value) {
            xh = !0;
            break
          } return xh
      }
      forEach(hh) {
        this.$items.forEach(((bh, Bh, xh) => hh(bh, Bh, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[th].pause()
      }
      resumeTracking() {
        this[th].resume()
      }
      untracked(hh) {
        return this[th].untracked(hh)
      }
      get isTrackingPaused() {
        return this[th].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(hh, bh) {}
      getIndex(hh) {
        return hh
      } [Wh](hh) {
        return this.$items.get(hh)
      } [Th](hh) {
        this.$items.delete(hh)
      } [Hh](hh, bh, Bh) {
        let xh = null;
        if (this.$items.forEach(((Vh, kh) => {
            hh.has(kh) ? Bh(Vh) : ((xh ??= []).push(kh), bh(Vh, kh))
          })), null !== xh)
          for (let Vh = 0; Vh < xh.length; Vh++) this[Th](xh[Vh])
      } [Kh]() {
        for (const hh in this.deletedItems) delete this.deletedItems[hh]
      }
      _dropView(hh) {
        ab(this, hh)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const hh = [];
        return this.forEach(((bh, Bh) => {
          hh.push("function" === typeof bh.toJSON ? bh.toJSON() : bh)
        })), hh
      }
      clone(hh) {
        let bh;
        return hh ? bh = Object.assign(new Ox, this) : (bh = new Ox, this.forEach((hh => {
          hh[th] ? bh.add(hh.clone()) : bh.add(hh)
        }))), bh
      }
    }
    Cb("set", {
      constructor: Ox
    });
    class vx {
      [th];
      [vh];
      [fh];
      $items = new Map;
      $nextPosition = 0;
      _itemIndex = new Map;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(hh) {
        (this._stream ??= Qb()).maxPerTick = hh
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(hh) {
        (this._stream ??= Qb()).priority = hh
      }
      static $isStream = !0;
      static[Rh] = FB;
      static[nh] = AB;
      static COLLECTION_KIND = PB;
      static[oh](hh, bh, Bh) {
        if (!Bh) return !0;
        const xh = hh[Wh](bh);
        return void 0 !== xh && Bh.isVisible(xh[th])
      }
      static is(hh) {
        return hh && void 0 !== hh.stream
      }
      constructor() {
        Object.defineProperty(this, th, {
          value: new IB(this),
          enumerable: !1,
          writable: !0
        }), this[fh] = void 0
      }
      static initializeForDecoder() {
        const hh = Object.create(vx.prototype);
        return hh.$items = new Map, hh.$nextPosition = 0, hh._itemIndex = new Map, hh[fh] = void 0, SB(hh), hh
      }
      add(hh) {
        if (this._itemIndex.has(hh)) return -1;
        const bh = this.$nextPosition++;
        this.$items.set(bh, hh), this._itemIndex.set(hh, bh);
        const Bh = this[th].root;
        return void 0 !== hh[th] && hh[th].setParent(this, Bh, bh), void 0 !== Bh && pb(this, Bh, bh), bh
      }
      remove(hh) {
        const bh = this._itemIndex.get(hh);
        if (void 0 === bh) return !1;
        this._itemIndex.delete(hh), this.$items.delete(bh);
        const Bh = this[th].root;
        return void 0 !== Bh && (db(this, Bh, this[vh], bh), void 0 !== hh[th] && Bh.remove(hh[th])), !0
      }
      has(hh) {
        return this._itemIndex.has(hh)
      }
      clear() {
        const hh = this[th].root;
        if (void 0 !== hh) {
          ! function(hh, bh, Bh) {
            const xh = hh._stream;
            if (void 0 !== xh) {
              xh.broadcastPending.clear();
              for (const hh of xh.sentBroadcast) xh.broadcastDeletes.add(hh);
              xh.sentBroadcast.clear(), bh.forEachActiveView((hh => {
                xh.pendingByView.get(hh.id)?.clear();
                const bh = xh.sentByView.get(hh.id);
                if (void 0 !== bh && bh.size > 0) {
                  let xh = hh.changes.get(Bh);
                  void 0 === xh && (xh = new Map, hh.changes.set(Bh, xh));
                  for (const hh of bh) xh.set(hh, Vh.DELETE);
                  bh.clear()
                }
              }))
            }
          }(this, hh, this[vh]);
          for (const bh of this.$items.values()) void 0 !== bh[th] && hh.remove(bh[th])
        }
        this.$items.clear(), this._itemIndex.clear()
      }
      forEach(hh) {
        for (const [bh, Bh] of this.$items) hh(Bh, bh, this)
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
      setIndex(hh, bh) {}
      getIndex(hh) {
        return hh
      } [Wh](hh) {
        return this.$items.get(hh)
      } [Th](hh) {
        const bh = this.$items.get(hh);
        void 0 !== bh && (this._itemIndex.delete(bh), this.$items.delete(hh))
      } [Hh]() {} [Kh]() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const hh = [];
        return this.forEach((bh => {
          hh.push("function" === typeof bh?.toJSON ? bh.toJSON() : bh)
        })), hh
      }
      clone(hh) {
        if (hh) {
          return Object.assign(new vx, this)
        }
        const bh = new vx;
        return bh.maxPerTick = this.maxPerTick, this.forEach((hh => {
          bh.add("function" === typeof hh?.clone ? hh.clone() : hh)
        })), bh
      }
      _dropView(hh) {
        ab(this, hh)
      }
      _unregister() {}
    }
    Cb("stream", {
      constructor: vx
    });
    class Zx {
      [Ch] = !0;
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
      constructor(hh) {
        this._type = hh
      }
      default (hh) {
        return this._default = hh, this._hasDefault = !0, this
      }
      view(hh) {
        return this._view = hh ?? -1, this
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
        const hh = this._type;
        if (hh && "object" === typeof hh && void 0 !== hh.array) throw new Error(Yb);
        return this._stream = !0, this
      }
      priority(hh) {
        return this._streamPriority = hh, this
      }
      deprecated() {
        let hh = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._deprecated = !0, this._deprecatedThrows = hh, this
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

    function Rx(hh) {
      return null != hh && !0 === hh[Ch]
    }

    function nx(hh) {
      return () => new Zx(hh)
    }

    function ox(hh) {
      if (Rx(hh)) {
        const bh = hh._type;
        throw new Error(`t.array/map/set/collection(): a t.* builder is not a valid element type \u2014 ${"string"===typeof bh?`use the type name instead: t.array("${bh}")`:'collections accept a Schema class or a primitive type name ("string", "number", \u2026)'}.`)
      }
      return hh
    }

    function Wx(hh) {
      return new Zx({
        quantized: gb(hh)
      })
    }
    const Tx = Object.freeze({
        string: nx("string"),
        number: nx("number"),
        boolean: nx("boolean"),
        int8: nx("int8"),
        uint8: nx("uint8"),
        int16: nx("int16"),
        uint16: nx("uint16"),
        int32: nx("int32"),
        uint32: nx("uint32"),
        int64: nx("int64"),
        uint64: nx("uint64"),
        float32: nx("float32"),
        float64: nx("float64"),
        bigint64: nx("bigint64"),
        biguint64: nx("biguint64"),
        ref: hh => new Zx(hh),
        array: hh => new Zx({
          array: ox(hh)
        }),
        map: hh => new Zx({
          map: ox(hh)
        }),
        set: hh => new Zx({
          set: ox(hh)
        }),
        collection: hh => new Zx({
          collection: ox(hh)
        }),
        stream: hh => {
          const bh = new Zx({
            stream: ox(hh)
          });
          return bh._stream = !0, bh
        },
        quantized: Wx,
        angle: hh => Wx({
          min: 0,
          max: 2 * Math.PI,
          mode: "wrap",
          bits: hh?.bits ?? 16
        })
      }),
      Hx = -1;

    function tx(hh) {
      return cb.register(hh), hh
    }

    function fx() {
      let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Hx;
      return function(bh, Bh) {
        const xh = rb.initialize(bh.constructor);
        rb.setTag(xh, Bh, hh)
      }
    }

    function Xx(hh, bh) {
      const Bh = rb.initialize(hh.constructor);
      rb.setUnreliable(Bh, bh)
    }

    function Kx(hh, bh) {
      const Bh = rb.initialize(hh.constructor);
      rb.setPatchOnly(Bh, bh)
    }

    function mx(hh, bh) {
      const Bh = rb.initialize(hh.constructor);
      rb.setFullStateOnly(Bh, bh)
    }

    function wx(hh, bh) {
      return function(Bh, xh) {
        const Vh = Bh.constructor;
        if (!hh) throw new Error(`${Vh.name}: @type() reference provided for "${xh}" is undefined. Make sure you don't have any circular dependencies.`);
        hh = jb(hh, `${Vh.name}.${xh}`), cb.register(Vh);
        const kh = Object.getPrototypeOf(Vh)[Symbol.metadata],
          Oh = rb.initialize(Vh);
        let vh = Oh[xh];
        if (void 0 !== Oh[vh]) {
          if (Oh[vh].deprecated) return;
          if (void 0 !== Oh[vh].type) {
            const hh = new Error(`@colyseus/schema: Duplicate '${xh}' definition on '${Vh.name}'.\nCheck @type() annotation`);
            throw new Error(`${hh.message} ${hh.stack.split("\n")[4].trim()}`)
          }
        } else vh = Oh[Lh] ?? (kh && kh[Lh]) ?? -1, vh++;
        if (bh && bh.manual) rb.addField(Oh, vh, xh, hh, {
          enumerable: !0,
          configurable: !0,
          writable: !0
        });
        else {
          const {
            complexTypeKlass: bh,
            childType: Bh
          } = Db(hh);
          rb.addField(Oh, vh, xh, hh, Cx(xh, vh, Bh, bh))
        }
        Oh[ih][xh] && Object.defineProperty(Bh, xh, Oh[ih][xh]), ("string" === typeof hh || Fb(hh)) && (Oh[Qh] || Object.defineProperty(Oh, Qh, {
          value: [],
          enumerable: !1,
          configurable: !0,
          writable: !0
        }), Oh[Qh][vh] = "string" === typeof hh ? bb[hh] : zb(hh.quantized))
      }
    }
    const lx = {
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

    function Cx(hh, bh, Bh, xh) {
      let kh;
      return kh = xh ? function(hh, bh, Bh, xh) {
        const kh = xh.constructor === Bx,
          Oh = xh.constructor === Vx;
        return function(hh) {
          const xh = this[lh],
            vh = xh[bh];
          if (hh !== vh) {
            if (void 0 !== hh && null !== hh) {
              if (!kh || hh instanceof Bx)
                if (!Oh || hh instanceof Vx) hh[fh] = Bh;
                else {
                  const bh = new Vx;
                  if (bh[fh] = Bh, hh instanceof Map) hh.forEach(((hh, Bh) => bh.set(Bh, hh)));
                  else
                    for (const Bh in hh) bh.set(Bh, hh[Bh]);
                  hh = bh
                }
              else {
                const bh = new Bx;
                bh[fh] = Bh, bh.push(...hh), hh = bh
              }
              const xh = this[th],
                Rh = this.constructor;
              void 0 !== vh && null !== vh && vh[th] ? (xh.root?.remove(vh[th]), Rh[Zh](xh, bh, Vh.DELETE_AND_ADD)) : Rh[Zh](xh, bh, Vh.ADD), hh[th]?.setParent(this, xh.root, bh)
            } else void 0 !== vh && null !== vh && this[th].delete(bh);
            xh[bh] = hh
          }
        }
      }(0, bh, Bh, xh) : "string" === typeof Bh ? function(hh, bh, Bh) {
        const xh = lx[Bh],
          kh = "string" === Bh,
          Oh = "boolean" === Bh;
        return function(Bh) {
          const vh = this[lh],
            Rh = vh[bh];
          if (Bh !== Rh) {
            if (void 0 !== Bh && null !== Bh) {
              if (!Oh && void 0 !== xh && typeof Bh !== xh && (!kh || null !== Bh)) {
                const bh = Bh && Bh.constructor ? ` (${Bh.constructor.name})` : "";
                throw new EB(`a '${xh}' was expected, but '${JSON.stringify(Bh)}'${bh} was provided in ${this.constructor.name}#${hh}`)
              }
              this.constructor[Zh](this[th], bh, Vh.ADD)
            } else void 0 !== Rh && null !== Rh && this[th].delete(bh);
            vh[bh] = Bh
          }
        }
      }(hh, bh, Bh) : Fb(Bh) ? function(hh, bh, Bh) {
        return function(xh) {
          const kh = this[lh],
            Oh = kh[bh];
          if (void 0 !== xh && null !== xh) {
            if ("number" !== typeof xh) throw new EB(`a 'number' was expected, but '${JSON.stringify(xh)}' was provided in ${this.constructor.name}#${hh}`);
            if ((xh = qb(Bh, sb(Bh, xh))) === Oh) return;
            this.constructor[Zh](this[th], bh, Vh.ADD)
          } else {
            if (xh === Oh) return;
            void 0 !== Oh && null !== Oh && this[th].delete(bh)
          }
          kh[bh] = xh
        }
      }(hh, bh, Bh.quantized) : function(hh, bh, Bh) {
        return function(xh) {
          const kh = this[lh],
            Oh = kh[bh];
          if (xh !== Oh) {
            if (void 0 !== xh && null !== xh) {
              uB(xh, Bh, this, hh);
              const kh = this[th],
                vh = this.constructor;
              void 0 !== Oh && null !== Oh && Oh[th] ? (kh.root?.remove(Oh[th]), vh[Zh](kh, bh, Vh.DELETE_AND_ADD)) : vh[Zh](kh, bh, Vh.ADD), xh[th]?.setParent(this, kh.root, bh)
            } else void 0 !== Oh && null !== Oh && this[th].delete(bh);
            kh[bh] = xh
          }
        }
      }(hh, bh, Bh), {
        get: function() {
          return this[lh][bh]
        },
        set: kh,
        enumerable: !0,
        configurable: !0
      }
    }

    function ix() {
      let hh = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return function(bh, Bh) {
        const xh = rb.initialize(bh.constructor);
        rb.setDeprecated(xh, Bh), hh && (xh[ih] ??= {}, xh[ih][Bh] = {
          get: function() {
            throw new Error(`${Bh} is deprecated.`)
          },
          set: function(hh) {},
          enumerable: !1,
          configurable: !0
        }, Object.defineProperty(bh, Bh, xh[ih][Bh]))
      }
    }
    let Yx = !1;

    function Qx(hh, bh, Bh) {
      Yx || (Yx = !0, console.warn("@colyseus/schema: defineTypes() is deprecated and will be removed in a future release. Use schema() with t.* field builders instead \u2192 https://docs.colyseus.io/state/schema"));
      for (let xh in bh) wx(bh[xh], Bh)(hh.prototype, xh);
      return hh
    }

    function Lx(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : dx;
      if (null == hh || "object" !== typeof hh) throw new Error(`schema(): first argument must be a fields object (got ${typeof hh}).`);
      const xh = {},
        Vh = {},
        kh = {},
        Oh = {},
        vh = (hh, bh) => {
          if (bh.hasDefault)((hh, bh) => {
            "function" === typeof bh ? Oh[hh] = bh : bh && "function" === typeof bh.clone ? Oh[hh] = () => bh.clone() : kh[hh] = bh
          })(hh, bh.default);
          else if (!bh.optional) {
            const Bh = function(hh) {
              if (hh && "object" === typeof hh) {
                if (void 0 !== hh.array) return () => new Bx;
                if (void 0 !== hh.map) return () => new Vx;
                if (void 0 !== hh.set) return () => new Ox;
                if (void 0 !== hh.collection) return () => new kx;
                if (void 0 !== hh.stream) return () => new vx
              } else if ("function" === typeof hh && dx.is(hh) && (!hh.prototype.initialize || 0 === hh.prototype.initialize.length)) return () => new hh
            }(bh.type);
            Bh && (Oh[hh] = Bh)
          }
        },
        Zh = {},
        Rh = [],
        nh = [],
        oh = {},
        Wh = [],
        Th = [],
        Hh = {},
        th = [];
      for (const lh in hh) {
        const Bh = hh[lh],
          kh = `schema(${bh?`'${bh}'`:""}): field '${lh}'`;
        if (Rx(Bh)) {
          const hh = Bh.toDefinition();
          if (hh.noSync) {
            if (void 0 !== hh.view || hh.unreliable || hh.patchOnly || hh.fullStateOnly || hh.stream) throw new Error(`${kh} uses .noSync() together with a sync-only modifier (.view/.unreliable/.patchOnly/.fullStateOnly/.stream). A local-only field cannot be synchronized.`);
            vh(lh, hh);
            continue
          }
          if (hh.patchOnly && hh.fullStateOnly) throw new Error(`${kh} uses .patchOnly() together with .fullStateOnly(). Those are the only two delivery channels, so the field would never reach a client \u2014 use .noSync() if that is intended.`);
          const bh = jb(hh.type, kh);
          if ("function" === typeof bh && !dx.is(bh)) throw new Error(`${kh} is a synced ref to non-Schema class '${bh.name||"(anonymous)"}' \u2014 use .noSync(), or Metadata.setFields().`);
          xh[lh] = bh, void 0 !== hh.view && (Zh[lh] = hh.view), hh.unreliable && Rh.push(lh), hh.patchOnly && nh.push(lh), hh.deprecated && (oh[lh] = hh.deprecatedThrows), hh.fullStateOnly && Wh.push(lh), hh.stream && Th.push(lh), void 0 !== hh.streamPriority && (Hh[lh] = hh.streamPriority), hh.optional && th.push(lh), vh(lh, hh)
        } else {
          if ("function" !== typeof Bh) throw new Error(`${kh} must be a t.* builder, Schema subclass, or method (got ${typeof Bh}).`);
          dx.is(Bh) ? (xh[lh] = Bh, Bh.prototype.initialize && 0 !== Bh.prototype.initialize.length || (Oh[lh] = () => new Bh)) : Vh[lh] = Bh
        }
      }
      const fh = hh => {
          for (const bh in kh) hh[bh] = kh[bh];
          for (const bh in Oh) hh[bh] = Oh[bh]()
        },
        Xh = () => {
          const hh = {};
          return fh(hh), hh
        },
        Kh = "function" === typeof Vh.initialize,
        mh = Vh.initialize ?? Bh._initialize,
        wh = class extends Bh {
          constructor() {
            for (var hh = arguments.length, bh = new Array(hh), Bh = 0; Bh < hh; Bh++) bh[Bh] = arguments[Bh];
            const Vh = bh[0];
            void 0 === Vh ? (super(), fh(this)) : super(Object.assign(Xh(), Kh ? (hh => {
              const bh = Object.keys(xh),
                Bh = {};
              for (const xh in hh) bh.includes(xh) || (Bh[xh] = hh[xh]);
              return Bh
            })(Vh) : Vh)), mh && new.target === wh && mh.apply(this, bh)
          }
        };
      bh && Object.defineProperty(wh, "name", {
        value: bh
      }), rb.setFields(wh, xh), wh._getDefaultValues = Xh, wh._initialize = mh, Object.assign(wh.prototype, Vh);
      for (const lh in Zh) fx(Zh[lh])(wh.prototype, lh);
      for (const lh of Rh) Xx(wh.prototype, lh);
      for (const lh of nh) Kx(wh.prototype, lh);
      for (const lh in oh) ix(oh[lh])(wh.prototype, lh);
      if (Wh.length > 0 || Th.length > 0) {
        const hh = wh[Symbol.metadata];
        for (const bh of Wh) rb.setFullStateOnly(hh, bh);
        for (const bh of Th) rb.setStream(hh, bh);
        for (const bh in Hh) rb.setStreamPriority(hh, bh, Hh[bh])
      }
      if (th.length > 0) {
        const hh = wh[Symbol.metadata];
        for (const bh of th) hh[hh[bh]].optional = !0
      }
      return wh.extend = (hh, bh) => Lx(hh, bh, wh), wh
    }

    function px(hh) {
      const bh = hh[th].root,
        Bh = {
          ops: {},
          refs: []
        };
      let xh = bh.changes.next;
      for (; xh;) {
        const hh = xh.changeTree;
        void 0 !== hh ? (Bh.refs.push(`refId#${hh.ref[vh]}`), hh.forEach(((hh, bh) => {
          if (hh < 0 || !bh) return;
          const xh = Vh[bh];
          Bh.ops[xh] || (Bh.ops[xh] = 0), Bh.ops[xh]++
        })), xh = xh.next) : xh = xh.next
      }
      return Bh
    }
    class dx {
      static[Rh] = NB;
      static[nh] = UB;
      [vh];
      [lh];
      static initialize(hh) {
        Object.defineProperty(hh, th, {
          value: new IB(hh),
          enumerable: !1,
          writable: !0
        }), hh[lh] = []
      }
      static initializeForDecoder() {
        const hh = Object.create(this.prototype);
        return SB(hh), hh[lh] = [], hh
      }
      static reset(hh) {
        const bh = hh?.[th];
        if (void 0 === bh || "function" !== typeof bh.recycle) throw new Error("@colyseus/schema: Schema.reset() requires a tracked (encoder-side) instance.");
        if (void 0 !== bh.extraParents) throw new Error(`@colyseus/schema: cannot reset a shared instance (${hh.constructor.name}) with multiple parents.`);
        hh[mh]()
      } [mh]() {
        const hh = this.constructor[Symbol.metadata],
          bh = hh?.[ph] ?? [],
          Bh = this[lh];
        for (let xh = 0; xh < bh.length; xh++) {
          const hh = Bh[bh[xh]];
          hh?.[mh]?.()
        }
        this[th].recycle(), this[vh] = void 0
      }
      static is(hh) {
        const bh = hh[Symbol.metadata];
        return "object" === typeof bh && null !== bh
      }
      static isSchema(hh) {
        return "function" === typeof hh?.assign
      }
      static[Zh](hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Vh.ADD;
        hh.change(bh, Bh)
      }
      static[oh](hh, bh, Bh) {
        const xh = hh.constructor[Symbol.metadata],
          Vh = xh[bh]?.tag;
        return void 0 === Bh ? void 0 === Vh : void 0 === Vh || (Vh === Hx ? Bh.isChangeTreeVisible(hh[th]) : Bh.hasTagOnTree(hh[th], Vh))
      }
      constructor(hh) {
        dx.initialize(this), hh && dx.assignProps(this, hh)
      }
      assign(hh) {
        return dx.assignProps(this, hh), this
      }
      static assignProps(hh, bh) {
        const Bh = hh.constructor[Symbol.metadata];
        if (Bh && void 0 !== Bh[Lh])
          for (let Vh = 0; Vh <= Bh[Lh]; Vh++) {
            const xh = Bh[Vh];
            if (!xh) continue;
            const kh = bh[xh.name];
            void 0 !== kh && (hh[xh.name] = kh)
          }
        const xh = Object.keys(bh);
        for (let Vh = 0; Vh < xh.length; Vh++) {
          const kh = xh[Vh];
          Bh && void 0 !== Bh[kh] || (hh[kh] = bh[kh])
        }
      }
      restore(hh) {
        const bh = this.constructor[Symbol.metadata];
        for (const Bh in bh) {
          const xh = bh[Bh],
            Vh = xh.name,
            kh = xh.type,
            Oh = hh[Vh];
          if (void 0 !== Oh && null !== Oh)
            if ("string" === typeof kh) this[Vh] = Oh;
            else if (dx.is(kh)) {
            const hh = new kh;
            hh.restore(Oh), this[Vh] = hh
          } else if ("object" === typeof kh) {
            const hh = Object.keys(kh)[0],
              bh = kh[hh];
            if ("map" === hh) {
              const hh = this[Vh];
              for (const Bh in Oh)
                if (dx.is(bh)) {
                  const xh = new bh;
                  xh.restore(Oh[Bh]), hh.set(Bh, xh)
                } else hh.set(Bh, Oh[Bh])
            } else if ("array" === hh) {
              const hh = this[Vh];
              for (let Bh = 0; Bh < Oh.length; Bh++)
                if (dx.is(bh)) {
                  const xh = new bh;
                  xh.restore(Oh[Bh]), hh.push(xh)
                } else hh.push(Oh[Bh])
            }
          }
        }
        return this
      }
      setDirty(hh, bh) {
        const Bh = this.constructor[Symbol.metadata];
        this[th].change(Bh[Bh[hh]].index, bh)
      }
      pauseTracking() {
        this[th].pause()
      }
      resumeTracking() {
        this[th].resume()
      }
      untracked(hh) {
        return this[th].untracked(hh)
      }
      get isTrackingPaused() {
        return this[th].paused
      }
      clone() {
        const hh = Object.create(this.constructor.prototype);
        dx.initialize(hh);
        const bh = this.constructor[Symbol.metadata];
        for (const Bh in bh) {
          const xh = bh[Bh].name;
          "object" === typeof this[xh] && "function" === typeof this[xh]?.clone ? hh[xh] = this[xh].clone() : hh[xh] = this[xh]
        }
        return hh
      }
      toJSON() {
        const hh = {},
          bh = this.constructor[Symbol.metadata];
        for (const Bh in bh) {
          const xh = bh[Bh],
            Vh = xh.name;
          xh.deprecated || null === this[Vh] || "undefined" === typeof this[Vh] || (hh[Vh] = "function" === typeof this[Vh].toJSON ? this[Vh].toJSON() : this[Vh])
        }
        return hh
      }
      discardAllChanges() {
        this[th].discardAll()
      } [Wh](hh) {
        return this[this.constructor[Symbol.metadata][hh].name]
      } [Th](hh) {
        this[this.constructor[Symbol.metadata][hh].name] = void 0
      }
      static debugRefIds(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          xh = arguments.length > 3 ? arguments[3] : void 0,
          Vh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        const kh = bh ? ` - ${JSON.stringify(hh.toJSON())}` : "",
          Oh = hh[th],
          Zh = hh[vh],
          Rh = xh ? xh.root.refCount[Zh] : Oh.refCount,
          nh = Rh > 1 ? ` [\xd7${Rh}]` : "";
        let oh = `${function(hh){return new Array(hh).fill(0).map(((bh,Bh)=>Bh===hh-1?"\u2514\u2500 ":"   ")).join("")}(Bh)}${Vh}${hh.constructor.name} (refId: ${Zh})${nh}${kh}\n`;
        return Oh.forEachChild(((Vh, kh) => {
          let Oh = kh;
          "number" === typeof kh && hh.$indexes && (Oh = hh.$indexes.get(kh) ?? kh);
          const vh = void 0 !== hh.forEach && void 0 !== Oh ? `["${Oh}"]: ` : "";
          oh += this.debugRefIds(Vh.ref, bh, Bh + 1, xh, vh)
        })), oh
      }
      static debugRefIdEncodingOrder(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "allChanges";
        const Bh = [],
          xh = hh[th];
        if ("changes" === bh) {
          let hh = xh.root.changes?.next;
          for (; hh;) hh.changeTree && Bh.push(hh.changeTree.ref[vh]), hh = hh.next;
          return Bh
        }
        const Vh = "allFilteredChanges" === bh,
          kh = new Set,
          Oh = hh => {
            kh.has(hh) || (kh.add(hh), hh.isFiltered === Vh && Bh.push(hh.ref[vh]), hh.forEachChild(((hh, bh) => Oh(hh))))
          };
        return Oh(xh), Bh
      }
      static debugRefIdsFromDecoder(hh) {
        return this.debugRefIds(hh.state, !1, 0, hh)
      }
      static debugChanges(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Bh = hh[th],
          xh = bh ? "allChanges" : "changes";
        let kh = `${hh.constructor.name} (${hh[vh]}) -> .${xh}:\n`;
        return bh ? Bh.forEachLive((hh => {
          kh += `- [${hh}]: ADD (${JSON.stringify(Bh.getValue(Number(hh),!0))})\n`
        })) : Bh.forEach(((hh, bh) => {
          hh < 0 || !bh || (kh += `- [${hh}]: ${Vh[bh]} (${JSON.stringify(Bh.getValue(Number(hh),!1))})\n`)
        })), kh
      }
    }
    kh(dx);
    const Ix = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class Jx {
      types;
      nextUniqueId = 0;
      changeTrees = {};
      get refCount() {
        const hh = {};
        for (const bh in this.changeTrees) hh[bh] = this.changeTrees[bh].refCount;
        return hh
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
      enqueueFilterRefresh(hh) {
        this.types.hasFilters && (hh.flags & pB || (hh.flags |= pB, this.pendingFilterRefresh.push(hh)))
      }
      _nodePool = [];
      _nextViewId = 0;
      _freeViewIds = [];
      acquireViewId() {
        return this._freeViewIds.length > 0 ? this._freeViewIds.pop() : this._nextViewId++
      }
      releaseViewId(hh) {
        this._freeViewIds.push(hh)
      }
      activeViews = new Map;
      streamTrees = new Set;
      registerView(hh) {
        this.activeViews.set(hh.id, new WeakRef(hh))
      }
      unregisterView(hh) {
        this.activeViews.delete(hh.id);
        const bh = hh.id;
        for (const Bh of this.streamTrees) Bh._dropView(bh)
      }
      forEachActiveView(hh) {
        for (const [bh, Bh] of this.activeViews) {
          const xh = Bh.deref();
          if (void 0 !== xh) hh(xh);
          else {
            this.activeViews.delete(bh);
            for (const hh of this.streamTrees) hh._dropView(bh)
          }
        }
      }
      registerStream(hh) {
        this.streamTrees.add(hh)
      }
      unregisterStream(hh) {
        this.streamTrees.delete(hh)
      }
      constructor(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.types = hh, this.nextUniqueId = bh
      }
      add(hh) {
        const bh = hh.ref;
        void 0 === bh[vh] && (Ix.value = this.nextUniqueId++, Object.defineProperty(bh, vh, Ix));
        const Bh = bh[vh],
          xh = void 0 === this.changeTrees[Bh];
        xh && (this.changeTrees[Bh] = hh), hh.needsRestage && (hh.needsRestage = !1, hh.forEachLiveWithCtx(hh, BB));
        const Vh = xh ? 0 : hh.refCount;
        return hh.refCount = Vh + 1, Vh > 0 && this.enqueueFilterRefresh(hh), xh
      }
      remove(hh) {
        const bh = hh.refCount - 1;
        if (bh <= 0) {
          if (hh.root = void 0, delete this.changeTrees[hh.ref[vh]], hh.isStreamCollection) {
            const bh = hh.ref;
            bh._unregister?.(), this.unregisterStream(bh)
          }
          this.removeFromQueue(hh), this.removeFromUnreliableQueue(hh), hh.refCount = 0, hh.needsRestage = !0, hh.forEachChild(((bh, Bh) => {
            bh.removeParent(hh.ref) && (void 0 === bh.parentRef || bh.refCount > 0 ? this.remove(bh) : this.moveNextToParent(bh))
          }))
        } else hh.refCount = bh, this.enqueueFilterRefresh(hh), this.recursivelyMoveNextToParent(hh);
        return bh
      }
      recursivelyMoveNextToParent(hh) {
        this.moveNextToParent(hh), hh.forEachChild(((hh, bh) => this.recursivelyMoveNextToParent(hh)))
      }
      moveNextToParent(hh) {
        hh.changesNode && this._moveNextToParentInList(this.changes, hh, hh.changesNode, "changesNode"), hh.unreliableChangesNode && this._moveNextToParentInList(this.unreliableChanges, hh, hh.unreliableChangesNode, "unreliableChangesNode")
      }
      _moveNextToParentInList(hh, bh, Bh, xh) {
        const Vh = bh.parent;
        if (!Vh || !Vh[th]) return;
        const kh = Vh[th][xh];
        kh && kh !== Bh && (Bh.position > kh.position || (Bh.prev ? Bh.prev.next = Bh.next : hh.next = Bh.next, Bh.next ? Bh.next.prev = Bh.prev : hh.tail = Bh.prev, Bh.prev = hh.tail, Bh.next = void 0, hh.tail.next = Bh, hh.tail = Bh, Bh.position = hh.nextPosition++))
      }
      enqueueChangeTree(hh) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hh.changesNode) || (hh.changesNode = this._appendToList(this.changes, hh))
      }
      enqueueUnreliable(hh) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hh.unreliableChangesNode) || (hh.unreliableChangesNode = this._appendToList(this.unreliableChanges, hh))
      }
      _appendToList(hh, bh) {
        const Bh = this._nodePool;
        let xh;
        return Bh.length > 0 ? (xh = Bh.pop(), xh.changeTree = bh, xh.next = void 0, xh.prev = void 0) : xh = {
          changeTree: bh,
          next: void 0,
          prev: void 0,
          position: 0
        }, hh.next ? (xh.prev = hh.tail, hh.tail.next = xh, hh.tail = xh) : (hh.nextPosition = 0, hh.next = xh, hh.tail = xh), xh.position = hh.nextPosition++, xh
      }
      releaseNode(hh) {
        hh.changeTree = void 0, hh.prev = void 0, hh.next = void 0, this._nodePool.push(hh)
      }
      removeFromQueue(hh) {
        return this._removeNode(this.changes, hh, hh.changesNode, "changesNode")
      }
      removeFromUnreliableQueue(hh) {
        return this._removeNode(this.unreliableChanges, hh, hh.unreliableChangesNode, "unreliableChangesNode")
      }
      _removeNode(hh, bh, Bh, xh) {
        return !(!Bh || Bh.changeTree !== bh) && (Bh.prev ? Bh.prev.next = Bh.next : hh.next = Bh.next, Bh.next ? Bh.next.prev = Bh.prev : hh.tail = Bh.prev, bh[xh] = void 0, this.releaseNode(Bh), !0)
      }
    }

    function Sx(hh, bh) {
      if (-1 === bh || bh >= hh.length) return !1;
      const Bh = hh.length - 1;
      for (let xh = bh; xh < Bh; xh++) hh[xh] = hh[xh + 1];
      return hh.length = Bh, !0
    }

    function ax(hh, bh, Bh) {
      const xh = ~Bh,
        Vh = hh.changeTrees;
      for (const kh in Vh) {
        const hh = Vh[kh],
          Bh = hh.visibleViews;
        void 0 !== Bh && bh < Bh.length && (Bh[bh] &= xh);
        const Oh = hh.subscribedViews;
        void 0 !== Oh && bh < Oh.length && (Oh[bh] &= xh);
        const vh = hh.tagViews;
        void 0 !== vh && vh.forEach((hh => {
          bh < hh.length && (hh[bh] &= xh)
        }))
      }
    }
    const Nx = new FinalizationRegistry((hh => {
      let {
        root: bh,
        id: Bh,
        slot: xh,
        bit: Vh
      } = hh;
      ax(bh, xh, Vh), bh.activeViews.delete(Bh);
      for (const kh of bh.streamTrees) kh._dropView(Bh);
      bh.releaseViewId(Bh)
    }));

    function gx(hh) {
      if (void 0 === hh) return "undefined";
      if (null === hh) return "null";
      const bh = typeof hh;
      return "string" === bh ? JSON.stringify(hh.length > 30 ? `${hh.slice(0,30)}\u2026` : hh) : "object" !== bh && "function" !== bh ? `${bh} ${String(hh)}` : Array.isArray(hh) ? `Array(${hh.length})` : hh.constructor?.name ?? "Object"
    }
    class Fx {
      iterable;
      items;
      id = -1;
      _root;
      _slot = 0;
      _bit = 0;
      changes = new Map;
      constructor() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.iterable = hh, hh && (this.items = [])
      }
      _bindRoot(hh) {
        void 0 === this._root && (this._root = hh, this.id = hh.acquireViewId(), this._slot = this.id >> 5, this._bit = 1 << (31 & this.id), hh.registerView(this), Nx.register(this, {
          root: hh,
          id: this.id,
          slot: this._slot,
          bit: this._bit
        }, this))
      }
      dispose() {
        void 0 !== this._root && (this._root.unregisterView(this), ax(this._root, this._slot, this._bit), this._root.releaseViewId(this.id), Nx.unregister(this), this._root = void 0, this.id = -1)
      }
      isVisible(hh) {
        const bh = hh.visibleViews,
          Bh = this._slot;
        return void 0 !== bh && Bh < bh.length && 0 !== (bh[Bh] & this._bit)
      }
      markVisible(hh) {
        const bh = this._slot;
        let Bh = hh.visibleViews;
        for (void 0 === Bh && (Bh = hh.visibleViews = []); Bh.length <= bh;) Bh.push(0);
        Bh[bh] |= this._bit
      }
      unmarkVisible(hh) {
        const bh = hh.visibleViews;
        if (void 0 === bh) return;
        const Bh = this._slot;
        Bh < bh.length && (bh[Bh] &= ~this._bit)
      }
      isSubscribed(hh) {
        const bh = hh.subscribedViews,
          Bh = this._slot;
        return void 0 !== bh && Bh < bh.length && 0 !== (bh[Bh] & this._bit)
      }
      _setSubscribed(hh) {
        const bh = this._slot;
        let Bh = hh.subscribedViews;
        for (void 0 === Bh && (Bh = hh.subscribedViews = []); Bh.length <= bh;) Bh.push(0);
        Bh[bh] |= this._bit
      }
      _clearSubscribed(hh) {
        const bh = hh.subscribedViews;
        if (void 0 === bh) return;
        const Bh = this._slot;
        Bh < bh.length && (bh[Bh] &= ~this._bit)
      }
      hasTagOnTree(hh, bh) {
        const Bh = hh.tagViews;
        if (void 0 === Bh) return !1;
        const xh = this._slot,
          Vh = this._bit;
        for (let kh = bh; 0 !== kh; kh &= kh - 1) {
          const hh = Bh.get(kh & -kh);
          if (void 0 !== hh && xh < hh.length && 0 !== (hh[xh] & Vh)) return !0
        }
        return !1
      }
      addTag(hh, bh) {
        if (bh === Hx) return;
        let Bh = hh.tagViews;
        void 0 === Bh && (Bh = hh.tagViews = new Map);
        const xh = this._slot,
          Vh = this._bit;
        for (let kh = bh; kh > 0; kh &= kh - 1) {
          const hh = kh & -kh;
          let bh = Bh.get(hh);
          for (void 0 === bh && (bh = [], Bh.set(hh, bh)); bh.length <= xh;) bh.push(0);
          bh[xh] |= Vh
        }
      }
      removeTag(hh, bh) {
        if (bh === Hx) return;
        const Bh = hh.tagViews;
        if (void 0 === Bh) return;
        const xh = this._slot,
          Vh = ~this._bit;
        for (let kh = bh; kh > 0; kh &= kh - 1) {
          const hh = Bh.get(kh & -kh);
          void 0 !== hh && xh < hh.length && (hh[xh] &= Vh)
        }
      }
      removeAllTagsOnTree(hh) {
        const bh = hh.tagViews;
        if (void 0 === bh) return;
        const Bh = this._slot,
          xh = ~this._bit;
        bh.forEach((hh => {
          Bh < hh.length && (hh[Bh] &= xh)
        }))
      }
      add(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Hx,
          Bh = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        return this._add(hh, bh, Bh, !1)
      }
      _addImmediate(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Hx;
        this._add(hh, bh, !0, !0)
      }
      _add(hh, bh, Bh, xh) {
        const kh = hh?.[th];
        if (!kh) return console.warn(`StateView#add(): expected a Schema instance or collection, received ${gx(hh)}`), !1;
        const Oh = kh.parent;
        if (!Oh && 0 !== hh[vh]) throw new Error(`Cannot add a detached instance to the StateView. Make sure to assign the "${kh.ref.constructor.name}" instance to the state before calling view.add()`);
        void 0 === this._root && void 0 !== kh.root && this._bindRoot(kh.root);
        const Zh = Oh?.[th];
        if (!xh && Zh?.isStreamCollection) return Sb(Oh, this.id, kh.parentIndex), !0;
        const Rh = hh.constructor[Symbol.metadata],
          nh = this.isVisible(kh);
        if (!this.iterable || !Bh || nh && -1 !== this.items.indexOf(hh) || this.items.push(hh), this.markVisible(kh), Bh && Oh && this.addParentOf(kh, bh), !xh && kh.isStreamCollection) return !0;
        if (bh === Hx && kh.isNew) return this._markSubtreeVisible(kh, bh), !1;
        let oh = this.changes.get(hh[vh]);
        void 0 === oh && (oh = new Map, this.changes.set(hh[vh], oh));
        let Wh = !1;
        const Th = kh.encDescriptor.tags;
        if (kh.forEachChild(((hh, Bh) => {
            const xh = Th[Bh];
            if (void 0 !== xh) {
              if (!(xh === Hx || bh !== Hx && 0 !== (xh & bh))) return
            }
            this.add(hh.ref, bh, !1) && (Wh = !0)
          })), bh !== Hx) {
          this.addTag(kh, bh);
          const hh = Rh?.[Ih];
          if (void 0 !== hh)
            for (let Bh = bh; Bh > 0; Bh &= Bh - 1) hh[Bh & -Bh]?.forEach((hh => {
              kh.getChange(hh) !== Vh.DELETE && oh.set(hh, Vh.ADD)
            }))
        }
        if ((bh === Hx || !nh) && (!kh.isNew || Wh))
          if (kh.isArray && "string" !== typeof kh.refTarget[fh]) kh.refTarget.items.length > 0 && (oh.set(-1, Vh.ADD), Wh = !0);
          else {
            const hh = kh.encDescriptor.tags;
            kh.forEachLive((Bh => {
              const xh = hh[Bh];
              (void 0 === xh || xh === Hx || bh !== Hx && 0 !== (xh & bh)) && (oh.set(Bh, Vh.ADD), Wh = !0)
            }))
          } return Wh
      }
      _markSubtreeVisible(hh, bh) {
        const Bh = hh.encDescriptor.tags;
        hh.forEachChild(((hh, xh) => {
          const Vh = Bh[xh];
          if (void 0 !== Vh) {
            if (!(Vh === Hx || bh !== Hx && 0 !== (Vh & bh))) return
          }
          hh.isNew ? (this.markVisible(hh), this._markSubtreeVisible(hh, bh)) : this._add(hh.ref, bh, !1, !1)
        }))
      }
      addParentOf(hh, bh) {
        const Bh = hh.parent[th],
          xh = hh.parentIndex;
        this.isVisible(Bh) || this.markVisible(Bh);
        const kh = Bh.parent?.[th];
        if (kh && this.addParentOf(Bh, bh), Bh.hasFilteredFields && Bh.getChange(xh) !== Vh.DELETE) {
          let kh = this.changes.get(Bh.ref[vh]);
          void 0 === kh && (kh = new Map, this.changes.set(Bh.ref[vh], kh));
          const Oh = Bh.encDescriptor.tags[xh];
          void 0 !== Oh && Oh !== Hx && 0 !== (Oh & bh) && this.addTag(Bh, bh), kh.set(Bh.isArray ? hh : xh, Vh.ADD)
        }
      }
      _touchAncestorsOf(hh) {
        let bh = hh.parent?.[th];
        if (void 0 === bh) return;
        const Bh = [];
        for (; void 0 !== bh;) {
          if (bh.hasFilteredFields) {
            const hh = bh.ref[vh];
            if (this.changes.has(hh)) break;
            Bh.push(bh)
          }
          bh = bh.parent?.[th]
        }
        for (let xh = Bh.length - 1; xh >= 0; xh--) this.changes.set(Bh[xh].ref[vh], new Map)
      }
      remove(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Hx,
          Bh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const xh = hh?.[th];
        if (!xh) return console.warn(`StateView#remove(): expected a Schema instance or collection, received ${gx(hh)}`), this;
        const kh = xh.parent?.[th];
        if (kh?.isStreamCollection) return this.unmarkVisible(xh), this.iterable && !Bh && Sx(this.items, this.items.indexOf(hh)),
          function(hh, bh, Bh, xh, kh) {
            const Oh = hh._stream;
            if (void 0 === Oh) return !1;
            const vh = Oh.pendingByView.get(bh);
            if (vh?.has(xh)) return vh.delete(xh), !1;
            const Zh = Oh.sentByView.get(bh);
            if (Zh?.has(xh)) {
              Zh.delete(xh);
              let hh = kh.get(Bh);
              return void 0 === hh && (hh = new Map, kh.set(Bh, hh)), hh.set(xh, Vh.DELETE), !0
            }
          }(xh.parent, this.id, xh.parent[vh], xh.parentIndex, this.changes), this._recursiveDeleteVisibleChangeTree(xh), this;
        if (xh.isStreamCollection) {
          this.unmarkVisible(xh), this.iterable && !Bh && Sx(this.items, this.items.indexOf(hh));
          const bh = xh.ref,
            kh = bh._stream;
          if (void 0 !== kh) {
            kh.pendingByView.get(this.id)?.clear();
            const hh = kh.sentByView.get(this.id);
            if (void 0 !== hh && hh.size > 0) {
              const Bh = bh[vh];
              let xh = this.changes.get(Bh);
              void 0 === xh && (xh = new Map, this.changes.set(Bh, xh));
              for (const bh of hh) xh.set(bh, Vh.DELETE);
              hh.clear()
            }
          }
          return this
        }
        this.unmarkVisible(xh), this.iterable && !Bh && Sx(this.items, this.items.indexOf(hh));
        const Oh = xh.ref,
          Zh = Oh.constructor[Symbol.metadata],
          Rh = Oh[vh];
        this._touchAncestorsOf(xh);
        let nh = this.changes.get(Rh);
        if (void 0 === nh && (nh = new Map, this.changes.set(Rh, nh)), bh === Hx) {
          const hh = xh.parent;
          if (hh && !rb.isValidInstance(hh) && xh.isFiltered) {
            const bh = kh.isArray ? xh : xh.parentIndex,
              Bh = hh[vh];
            let Oh = this.changes.get(Bh);
            void 0 === Oh ? (Oh = new Map, this.changes.set(Bh, Oh)) : Oh.get(bh) === Vh.ADD && this._dropPendingEntries(xh), Oh.set(bh, Vh.DELETE), this._recursiveDeleteVisibleChangeTree(xh)
          } else Zh?.[dh]?.forEach((hh => this._removeViewField(xh, nh, hh)))
        } else {
          const hh = Zh?.[Ih];
          if (void 0 !== hh)
            for (let Bh = bh; Bh > 0; Bh &= Bh - 1) hh[Bh & -Bh]?.forEach((hh => this._removeViewField(xh, nh, hh)))
        }
        return void 0 === bh ? this.removeAllTagsOnTree(xh) : this.removeTag(xh, bh), this
      }
      has(hh) {
        return this.isVisible(hh[th])
      }
      hasTag(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Hx;
        return this.hasTagOnTree(hh[th], bh)
      }
      subscribe(hh, bh) {
        const Bh = hh?.[th];
        if (!Bh) return console.warn(`StateView#subscribe(): expected a Schema collection, received ${gx(hh)}`), this;
        if (void 0 === this._root && void 0 !== Bh.root && this._bindRoot(Bh.root), void 0 !== bh)
          if (Bh.isStreamCollection) {
            const Bh = Lb(hh);
            null === bh ? Bh.priorityByView?.delete(this.id) : (Bh.priorityByView ??= new Map).set(this.id, bh)
          } else {
            const bh = hh?.constructor?.name ?? "collection",
              xh = Bh.parent;
            if (void 0 === xh) console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 this ${bh} is not attached to a state yet, so it cannot be identified as a stream. Subscribe after assigning it to the state.`);
            else {
              const hh = xh?.constructor?.[Symbol.metadata]?.[Bh.parentIndex]?.name,
                Vh = hh ? `${xh.constructor.name}#${hh}` : bh;
              console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 ${Vh} is a ${bh}, not a streaming collection. Declare the field with .stream() (e.g. t.map(X).stream()) or use t.stream(X) to enable priority batching.`)
            }
          } if (this.isSubscribed(Bh)) return this;
        const xh = void 0 !== Bh.parent && !this.isVisible(Bh);
        if (xh ? (this.addParentOf(Bh, Hx), this._add(hh, Hx, !1, !1)) : this.markVisible(Bh), this._setSubscribed(Bh), Bh.isStreamCollection) {
          const bh = hh;
          Bh.forEachChild(((hh, Bh) => {
            Sb(bh, this.id, Bh)
          }))
        } else xh || Bh.forEachChild((hh => {
          this.markVisible(hh)
        }));
        return this
      }
      unsubscribe(hh) {
        const bh = hh?.[th];
        if (!bh) return console.warn(`StateView#unsubscribe(): expected a Schema collection, received ${gx(hh)}`), this;
        if (!this.isSubscribed(bh)) return this;
        this._clearSubscribed(bh);
        const Bh = bh.ref[vh];
        if (bh.isStreamCollection) {
          const bh = hh._stream;
          if (void 0 !== bh) {
            bh.pendingByView.get(this.id)?.clear();
            const hh = bh.sentByView.get(this.id);
            if (void 0 !== hh && hh.size > 0) {
              let bh = this.changes.get(Bh);
              void 0 === bh && (bh = new Map, this.changes.set(Bh, bh));
              for (const Bh of hh) bh.set(Bh, Vh.DELETE);
              hh.clear()
            }
          }
        } else {
          const hh = bh.isArray;
          let xh = this.changes.get(Bh);
          bh.forEachChild(((bh, kh) => {
            void 0 === xh && (xh = new Map, this.changes.set(Bh, xh)), xh.set(hh ? bh : kh, Vh.DELETE), this.unmarkVisible(bh)
          }))
        }
        return this.unmarkVisible(bh), this
      }
      clear() {
        if (!this.iterable) throw new Error("StateView#clear() is only available for iterable StateView's. Use StateView(iterable: true) constructor.");
        for (let hh = 0, bh = this.items.length; hh < bh; hh++) this.remove(this.items[hh], Hx, !0);
        this.items.length = 0
      }
      isChangeTreeVisible(hh) {
        let bh = this.isVisible(hh);
        if (!bh && hh.isVisibilitySharedWithParent)
          if (this.isVisible(hh.parent[th])) this.markVisible(hh), bh = !0;
          else
            for (let Bh = hh.extraParents; void 0 !== Bh; Bh = Bh.next) {
              const xh = Bh.ref[th];
              if (xh.isFiltered && this.isVisible(xh)) {
                this.markVisible(hh), bh = !0;
                break
              }
            }
        return bh
      }
      _recursiveDeleteVisibleChangeTree(hh) {
        hh.forEachChild((hh => {
          this.unmarkVisible(hh), this._recursiveDeleteVisibleChangeTree(hh)
        }))
      }
      _dropPendingEntries(hh) {
        this.changes.delete(hh.ref[vh]), hh.forEachChild((hh => this._dropPendingEntries(hh)))
      }
      _removeViewField(hh, bh, Bh) {
        const xh = bh.get(Bh) === Vh.ADD;
        bh.set(Bh, Vh.DELETE);
        const kh = hh.ref[hh.encDescriptor.names[Bh]],
          Oh = kh?.[th];
        Oh && (this.unmarkVisible(Oh), this._recursiveDeleteVisibleChangeTree(Oh), xh && this._dropPendingEntries(Oh))
      }
    }

    function sx(hh) {
      hh.structSwitchEmitted || (hh.shouldEmitSwitch && (hh.buffer[hh.it.offset++] = 255, bb.number(hh.buffer, hh.ref[vh], hh.it)), hh.structSwitchEmitted = !0)
    }

    function qx(hh, bh) {
      Dx(hh, bh, Vh.ADD)
    }

    function zx(hh, bh) {
      if (bh._fullSyncGen === hh.gen) return;
      bh._fullSyncGen = hh.gen;
      if (!hh.hasView || hh.view.isChangeTreeVisible(bh)) {
        const Bh = bh.encDescriptor;
        hh.changeTree = bh, hh.ref = bh.ref, hh.encoder = Bh.encoder, hh.filter = Bh.filter, hh.metadata = Bh.metadata, hh.treeIsFiltered = bh.isFiltered, hh.isSchema = Bh.isSchema, hh.filterBitmask = Bh.filterBitmask, hh.tags = Bh.tags, hh.structSwitchEmitted = !1, hh.shouldEmitSwitch = hh.hasView || hh.it.offset > hh.initialOffset || bh !== hh.rootChangeTree, bh.isArray && bh.collDirty.size > 0 && (bh.flags |= 512), VB(bh, hh, qx)
      }
      XB(bh, hh, cx)
    }

    function cx(hh, bh, Bh) {
      zx(hh, bh)
    }

    function Dx(hh, bh, Bh) {
      if (bh < 0) {
        if (hh.treeIsFiltered !== hh.emitFiltered) return;
        return sx(hh), void(hh.buffer[hh.it.offset++] = 255 & Math.abs(bh))
      }
      if ((hh.isSchema ? hh.treeIsFiltered || (bh < 32 ? 0 !== (hh.filterBitmask & 1 << bh) : void 0 !== hh.tags[bh]) : hh.treeIsFiltered) !== hh.emitFiltered) return;
      const xh = hh.isEncodeAll ? Vh.ADD : Bh;
      void 0 !== xh && (void 0 === hh.filter || hh.filter(hh.ref, bh, hh.view)) && (sx(hh), hh.encoder(hh.self, hh.buffer, hh.changeTree, bh, xh, hh.it, hh.isEncodeAll, hh.hasView, hh.metadata))
    }

    function jx(hh, bh) {
      const Bh = new Uint8Array(hh.length + bh.length);
      return Bh.set(hh, 0), Bh.set(bh, hh.length), Bh
    }
    class ex {
      static BUFFER_SIZE = 16384;
      sharedBuffer = new Uint8Array(ex.BUFFER_SIZE);
      context;
      state;
      root;
      constructor(hh, bh) {
        this.context = cb.cache(hh.constructor), this.root = bh ?? new Jx(this.context), this.setState(hh)
      }
      setState(hh) {
        this.state = hh, this.state[th].setRoot(this.root)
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
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          bh = arguments.length > 1 ? arguments[1] : void 0,
          Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : hh.offset;
        return this._encodeChannel(hh, bh, Bh, xh, !1)
      }
      encodeUnreliable() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          bh = arguments.length > 1 ? arguments[1] : void 0,
          Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : hh.offset;
        return this._encodeChannel(hh, bh, Bh, xh, !0)
      }
      _encodeChannel(hh, bh, Bh, xh, Vh) {
        this.root.pendingFilterRefresh.length > 0 && OB(this.root);
        const kh = void 0 !== bh,
          Oh = this.state[th],
          vh = this._encodeCtx;
        vh.self = this, vh.buffer = Bh, vh.it = hh, vh.view = bh, vh.isEncodeAll = !1, vh.hasView = kh, vh.emitFiltered = kh;
        let Zh = Vh ? this.root.unreliableChanges : this.root.changes;
        for (; Zh = Zh.next;) {
          const Bh = Zh.changeTree;
          if (kh && !bh.isChangeTreeVisible(Bh)) continue;
          const Rh = Vh ? Bh.unreliableRecorder : Bh;
          if (!Rh || !Rh.has()) continue;
          const nh = Bh.encDescriptor;
          vh.changeTree = Bh, vh.ref = Bh.ref, vh.encoder = nh.encoder, vh.filter = nh.filter, vh.metadata = nh.metadata, vh.treeIsFiltered = Bh.isFiltered, vh.isSchema = nh.isSchema, vh.filterBitmask = nh.filterBitmask, vh.tags = nh.tags, vh.structSwitchEmitted = !1, vh.isRootTree = Bh === Oh, vh.shouldEmitSwitch = kh || hh.offset > xh || !vh.isRootTree, Rh.forEachWithCtx(vh, Dx)
        }
        return Vh || kh || !this._isStreamBroadcastMode || this._emitStreamBroadcast(Bh, hh), hh.offset > Bh.byteLength ? (Bh = this._resizeBuffer(Bh, hh.offset), hh.offset = xh, this._encodeChannel(hh, bh, Bh, xh, Vh)) : Bh.subarray(0, hh.offset)
      }
      encodeFullSync(hh, bh, Bh, xh) {
        let Vh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : hh.offset;
        this.root.pendingFilterRefresh.length > 0 && OB(this.root);
        const kh = void 0 !== xh,
          Oh = this.state[th],
          vh = this._encodeCtx;
        return vh.self = this, vh.buffer = bh, vh.it = hh, vh.view = xh, vh.isEncodeAll = !0, vh.hasView = kh, vh.emitFiltered = Bh, vh.gen = ++this._fullSyncGen, vh.initialOffset = Vh, vh.rootChangeTree = Oh, zx(vh, Oh), hh.offset > bh.byteLength ? (bh = this._resizeBuffer(bh, hh.offset), hh.offset = Vh, this.encodeFullSync(hh, bh, Bh, xh, Vh)) : bh.subarray(0, hh.offset)
      }
      _resizeBuffer(hh, bh) {
        const Bh = Math.ceil(bh / ex.BUFFER_SIZE) * ex.BUFFER_SIZE,
          xh = new Uint8Array(Bh);
        return xh.set(hh), hh === this.sharedBuffer && (this.sharedBuffer = xh), xh
      }
      encodeAll() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.sharedBuffer;
        return this.encodeFullSync(hh, bh, !1)
      }
      encodeAllView(hh, bh, Bh) {
        let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const Vh = Bh.offset;
        return xh = this.encodeFullSync(Bh, xh, !0, hh, Vh), jx(xh.subarray(0, bh), xh.subarray(Vh, Bh.offset))
      }
      ensureCapacity(hh, bh) {
        if (bh + ex.BUFFER_SIZE <= hh.byteLength) return hh;
        const Bh = Math.ceil((bh + ex.BUFFER_SIZE) / ex.BUFFER_SIZE) * ex.BUFFER_SIZE,
          xh = new Uint8Array(Bh);
        return xh.set(hh.subarray(0, bh)), hh === this.sharedBuffer && (this.sharedBuffer = xh), xh
      }
      encodeView(hh, bh, Bh) {
        let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer,
          kh = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const Oh = Bh.offset;
        this._emitStreamPriority(hh);
        for (const Zh of hh.changes.keys()) {
          const bh = hh.changes.get(Zh),
            kh = this.root.changeTrees[Zh];
          if (void 0 === kh) {
            hh.changes.delete(Zh);
            continue
          }
          if (0 === bh.size) continue;
          const Oh = kh.encDescriptor,
            Rh = Oh.encoder,
            nh = Oh.metadata,
            oh = kh.ref,
            Th = kh.refTarget;
          xh = this.ensureCapacity(xh, Bh.offset), xh[Bh.offset++] = 255, bb.number(xh, oh[vh], Bh);
          for (const [Zh, Hh] of bh) {
            let bh;
            if (-1 === Zh) {
              const hh = Th.tmpItems,
                bh = Th.deletedIndexes;
              for (let Oh = 0; Oh < hh.length; Oh++) void 0 !== hh[Oh] && !0 !== bh[Oh] && Rh(this, xh, kh, Oh, Vh.ADD, Bh, !1, !0, nh);
              continue
            }
            if ("number" === typeof Zh) bh = Zh;
            else {
              const Bh = Zh.indexInParent(oh);
              if (void 0 === Bh) continue;
              if (bh = Bh, Hh === Vh.ADD && kh.getChange(bh) === Vh.DELETE) {
                hh.changes.delete(Zh.ref[vh]);
                continue
              }
            }
            Rh(this, xh, kh, bh, void 0 !== Th[Wh](bh) && Hh || Vh.DELETE, Bh, !1, !0, nh)
          }
        }
        return hh.changes.clear(), xh = this.encode(Bh, hh, xh), kh ? jx(xh.subarray(0, bh), xh.subarray(Oh, Bh.offset)) : xh.subarray(Oh, Bh.offset)
      }
      encodeUnreliableView(hh, bh, Bh) {
        let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const Vh = Bh.offset;
        return xh = this.encodeUnreliable(Bh, hh, xh, Vh), jx(xh.subarray(0, bh), xh.subarray(Vh, Bh.offset))
      }
      _emitStreamBroadcast(hh, bh) {
        const Bh = this.root.streamTrees;
        for (const xh of Bh) {
          const Bh = xh,
            kh = Bh[th],
            Oh = Bh[vh];
          if (void 0 === Oh) continue;
          const Zh = Bh._stream,
            Rh = Zh.broadcastDeletes,
            nh = Zh.broadcastPending,
            oh = Zh.sentBroadcast,
            Th = Rh.size > 0,
            Hh = nh.size > 0,
            fh = kh.encDescriptor,
            Xh = fh.encoder,
            Kh = fh.metadata;
          if (Th || Hh) {
            if (hh[bh.offset++] = 255, bb.number(hh, Oh, bh), Th) {
              for (const Bh of Rh) Xh(this, hh, kh, Bh, Vh.DELETE, bh, !1, !1, Kh);
              Rh.clear()
            }
            const xh = Zh.maxPerTick,
              Hh = [];
            let fh = 0;
            const mh = [];
            for (const Oh of nh) {
              if (fh >= xh) break;
              const vh = Bh[Wh](Oh);
              void 0 !== vh ? (Xh(this, hh, kh, Oh, Vh.ADD, bh, !1, !1, Kh), oh.add(Oh), Hh.push(vh), mh.push(Oh), fh++) : mh.push(Oh)
            }
            for (const hh of mh) nh.delete(hh);
            for (const Bh of Hh) {
              const xh = Bh[th];
              if (void 0 === xh) continue;
              const kh = Bh[vh];
              if (void 0 === kh) continue;
              hh[bh.offset++] = 255, bb.number(hh, kh, bh);
              const Oh = xh.encDescriptor,
                Zh = Oh.encoder,
                Rh = Oh.metadata;
              xh.forEachLive((Bh => {
                rb.hasUnreliableAtIndex(Rh, Bh) || Zh(this, hh, xh, Bh, Vh.ADD, bh, !1, !1, Rh)
              }))
            }
          }
          for (const xh of oh) {
            const Vh = Bh[Wh](xh);
            if (void 0 === Vh) continue;
            const kh = Vh[th];
            if (void 0 === kh || !kh.has()) continue;
            const Oh = Vh[vh];
            if (void 0 === Oh) continue;
            hh[bh.offset++] = 255, bb.number(hh, Oh, bh);
            const Zh = kh.encDescriptor,
              Rh = Zh.encoder,
              nh = Zh.metadata;
            kh.forEach(((Bh, xh) => {
              Bh < 0 || rb.hasUnreliableAtIndex(nh, Bh) || Rh(this, hh, kh, Bh, xh, bh, !1, !1, nh)
            }))
          }
        }
      }
      _emitStreamPriority(hh) {
        const bh = this.root.streamTrees;
        if (0 === bh.size) return;
        const Bh = hh.id;
        for (const xh of bh) {
          const bh = xh,
            kh = bh._stream,
            Oh = kh.pendingByView.get(Bh);
          if (void 0 === Oh || 0 === Oh.size) continue;
          const Zh = kh.priorityByView?.get(Bh),
            Rh = void 0 !== Zh,
            nh = kh.priority,
            oh = kh.maxPerTick,
            Th = [],
            Hh = [];
          if (Rh || void 0 !== nh) {
            const Bh = [],
              xh = [];
            let Vh = 0;
            for (const kh of Oh) {
              const Oh = bh[Wh](kh);
              if (void 0 === Oh) {
                Hh.push(kh);
                continue
              }
              const vh = Rh ? Zh(Oh) : nh(hh, Oh);
              if (Vh < oh) {
                let hh = Vh++;
                for (; hh > 0 && xh[hh - 1] < vh;) xh[hh] = xh[hh - 1], Bh[hh] = Bh[hh - 1], hh--;
                xh[hh] = vh, Bh[hh] = kh
              } else if (vh > xh[oh - 1]) {
                let hh = oh - 1;
                for (; hh > 0 && xh[hh - 1] < vh;) xh[hh] = xh[hh - 1], Bh[hh] = Bh[hh - 1], hh--;
                xh[hh] = vh, Bh[hh] = kh
              }
            }
            for (let hh = 0; hh < Vh; hh++) Th.push(Bh[hh])
          } else
            for (const hh of Oh) {
              if (Th.length >= oh) break;
              Th.push(hh)
            }
          for (const hh of Hh) Oh.delete(hh);
          const fh = Th.length;
          let Xh = kh.sentByView.get(Bh);
          void 0 === Xh && (Xh = new Set, kh.sentByView.set(Bh, Xh));
          for (let Bh = 0; Bh < fh; Bh++) {
            const xh = Th[Bh],
              kh = bh[Wh](xh);
            if (void 0 === kh) {
              Oh.delete(xh);
              continue
            }
            hh._addImmediate(kh);
            const Zh = kh[th];
            if (void 0 !== Zh) {
              const bh = kh[vh];
              let Bh = hh.changes.get(bh);
              void 0 === Bh && (Bh = new Map, hh.changes.set(bh, Bh));
              const xh = Zh.metadata;
              Zh.forEachLive((hh => {
                rb.hasUnreliableAtIndex(xh, hh) || Bh.set(hh, Vh.ADD)
              }))
            }
            Oh.delete(xh), Xh.add(xh)
          }
        }
      }
      discardChanges() {
        const hh = this.root.changes;
        let bh = hh.next;
        const Bh = this.root;
        for (; bh;) {
          const hh = bh.next;
          bh.changeTree.endEncode(), Bh.releaseNode(bh), bh = hh
        }
        hh.next = void 0, hh.tail = void 0
      }
      discardUnreliableChanges() {
        const hh = this.root.unreliableChanges;
        let bh = hh.next;
        const Bh = this.root;
        for (; bh;) {
          const hh = bh.next;
          bh.changeTree.endEncodeUnreliable(), Bh.releaseNode(bh), bh = hh
        }
        hh.next = void 0, hh.tail = void 0
      }
      tryEncodeTypeId(hh, bh, Bh, xh) {
        const Vh = this.context.getTypeId(bh),
          kh = this.context.getTypeId(Bh);
        void 0 !== kh ? Vh !== kh && (hh[xh.offset++] = 213, bb.number(hh, kh, xh)) : console.warn(`@colyseus/schema WARNING: Class "${Bh.name}" is not registered on TypeRegistry - Please either tag the class with @entity or define a @type() field.`)
      }
      get hasChanges() {
        return void 0 !== this.root.changes.next || this._hasStreamBacklog()
      }
      get _isStreamBroadcastMode() {
        return 0 === this.root.activeViews.size && this.root.streamTrees.size > 0
      }
      _hasStreamBacklog() {
        const hh = this.root;
        if (0 === hh.streamTrees.size) return !1;
        const bh = 0 === hh.activeViews.size;
        for (const Bh of hh.streamTrees)
          if (bh ? Jb(Bh) : Ib(Bh, hh)) return !0;
        return !1
      }
      get hasUnreliableChanges() {
        return void 0 !== this.root.unreliableChanges.next
      }
    }
    class Gx extends Error {
      constructor(hh) {
        super(hh), this.name = "DecodingWarning"
      }
    }
    const yx = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class Px {
      refs = new Map;
      refCount = {};
      deletedRefs = new Set;
      callbacks = {};
      nextUniqueId = 0;
      getNextUniqueId() {
        return this.nextUniqueId++
      }
      addRef(hh, bh) {
        let Bh = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.refs.set(hh, bh), void 0 === bh[vh] ? (yx.value = hh, Object.defineProperty(bh, vh, yx)) : bh[vh] !== hh && (bh[vh] = hh), Bh && (this.refCount[hh] = (this.refCount[hh] || 0) + 1), this.deletedRefs.has(hh) && this.deletedRefs.delete(hh)
      }
      removeRef(hh) {
        const bh = this.refCount[hh];
        if (void 0 !== bh)
          if (0 !== bh)(this.refCount[hh] = bh - 1) <= 0 && this.deletedRefs.add(hh);
          else try {
            const bh = this.refs.get(hh);
            throw new Gx(`trying to remove refId '${hh}' with 0 refCount (${bh.constructor.name}: ${JSON.stringify(bh)})`)
          } catch (kV) {
            console.warn(kV)
          } else try {
            throw new Gx("trying to remove refId that doesn't exist: " + hh)
          } catch (kV) {
            console.warn(kV)
          }
      }
      clearRefs() {
        this.refs.clear(), this.deletedRefs.clear(), this.callbacks = {}, this.refCount = {}
      }
      garbageCollectDeletedRefs() {
        this.deletedRefs.forEach((hh => {
          if (this.refCount[hh] > 0) return;
          const bh = this.refs.get(hh),
            Bh = bh.constructor[Symbol.metadata];
          if (null != Bh)
            for (const xh in Bh) {
              const hh = bh[Bh[xh].name];
              if ("object" === typeof hh && hh) {
                const bh = hh[vh];
                void 0 === bh || this.deletedRefs.has(bh) || this.removeRef(bh)
              }
            } else "function" === typeof bh[fh] && Array.from(bh.values()).forEach((hh => {
              const bh = hh[vh];
              void 0 === bh || this.deletedRefs.has(bh) || this.removeRef(bh)
            }));
          this.refs.delete(hh), delete this.refCount[hh], delete this.callbacks[hh]
        })), this.deletedRefs.clear()
      }
      addCallback(hh, bh, Bh) {
        if (void 0 === hh) {
          const hh = "number" === typeof bh ? Vh[bh] : bh;
          throw new Error(`Can't addCallback on '${hh}' (refId is undefined)`)
        }
        return this.callbacks[hh] || (this.callbacks[hh] = {}), this.callbacks[hh][bh] || (this.callbacks[hh][bh] = []), this.callbacks[hh][bh].push(Bh), () => this.removeCallback(hh, bh, Bh)
      }
      removeCallback(hh, bh, Bh) {
        const xh = this.callbacks?.[hh]?.[bh]?.indexOf(Bh);
        void 0 !== xh && -1 !== xh && Sx(this.callbacks[hh][bh], xh)
      }
    }
    class rx {
      context;
      state;
      root;
      currentRefId = 0;
      Yq;
      resyncVisited = null;
      resyncDamaged = !1;
      constructor(hh, bh) {
        this.setState(hh), this.context = bh || new cb(hh.constructor)
      }
      setState(hh) {
        this.state = hh, this.root = new Px, this.root.addRef(0, hh)
      }
      decode(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            offset: 0
          },
          Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.state;
        const Vh = void 0 !== this.Yq ? [] : null,
          kh = this.root,
          Oh = hh.byteLength;
        let vh = Bh.constructor[nh];
        for (this.currentRefId = 0; bh.offset < Oh;) {
          if (hh[bh.offset] == xh) {
            bh.offset++, Bh[wh]?.();
            const xh = mb.number(hh, bh),
              Vh = kh.refs.get(xh);
            Vh ? (Bh = Vh, vh = Bh.constructor[nh], this.currentRefId = xh) : (console.error(`"refId" not found: ${xh}`, {
              previousRef: Bh,
              previousRefId: this.currentRefId
            }), console.warn("Please report this issue to the developers."), this.skipCurrentStructure(hh, bh, Oh));
            continue
          } - 1 !== vh(this, hh, bh, Bh, Vh) || (console.warn("@colyseus/schema: definition mismatch"), this.skipCurrentStructure(hh, bh, Oh))
        }
        return Bh[wh]?.(), null !== this.resyncVisited && function(hh, bh) {
          hh.resyncDamaged ? console.warn("@colyseus/schema: resync sweep skipped \u2014 parts of the payload could not be decoded. Stale entries may persist until the next resync.") : cB(hh, hh.state, new Set, bh)
        }(this, Vh), null !== Vh && this.Yq?.(Vh), kh.garbageCollectDeletedRefs(), Vh
      }
      decodeResync(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          offset: 0
        };
        this.resyncVisited = new Map, this.resyncDamaged = !1;
        try {
          return this.decode(hh, bh)
        } finally {
          this.resyncVisited = null
        }
      }
      skipCurrentStructure(hh, bh, Bh) {
        null !== this.resyncVisited && (this.resyncDamaged = !0);
        const Vh = {
          offset: bh.offset
        };
        for (; bh.offset < Bh && (hh[bh.offset] !== xh || (Vh.offset = bh.offset + 1, !this.root.refs.has(mb.number(hh, Vh))));) bh.offset++
      }
      getInstanceType(hh, bh, Bh) {
        let xh;
        if (213 === hh[bh.offset]) {
          bh.offset++;
          const Bh = mb.number(hh, bh);
          xh = this.context.get(Bh)
        }
        return xh || Bh
      }
      createInstanceOfType(hh) {
        return hh.initializeForDecoder()
      }
      removeChildRefs(hh, bh) {
        const Bh = "string" !== typeof hh[fh],
          xh = hh[vh];
        hh.forEach(((kh, Oh) => {
          bh?.push({
            ref: hh,
            refId: xh,
            op: Vh.DELETE,
            field: Oh,
            value: void 0,
            previousValue: kh
          }), Bh && this.root.removeRef(kh[vh])
        }))
      }
    }
    const Ux = Lx({
        min: Tx.float64(),
        max: Tx.float64(),
        bits: Tx.uint8(),
        mode: Tx.uint8()
      }, "QuantizedDescriptor"),
      Ax = Lx({
        name: Tx.string(),
        type: Tx.string(),
        referencedType: Tx.number(),
        childPrimitive: Tx.string(),
        quantized: Tx.ref(Ux).optional()
      }, "ReflectionField"),
      Mx = Lx({
        id: Tx.number(),
        extendsId: Tx.number(),
        fields: Tx.array(Ax)
      }, "ReflectionType"),
      Ex = Lx({
        types: Tx.array(Mx),
        rootType: Tx.number()
      }, "Reflection");

    function ux(hh) {
      const bh = hh.root,
        Bh = bh.callbacks,
        xh = new WeakMap;
      let kh;

      function Oh(hh, Bh) {
        let Rh = Bh.instance?.constructor[Symbol.metadata] || hh,
          nh = Bh.instance && "function" === typeof Bh.instance.forEach || hh && !dx.is(hh);
        if (Rh && !nh) {
          const hh = function(hh, Vh, Oh, Zh) {
            return Zh && void 0 !== Bh.instance[Vh] && !xh.has(kh) && Oh(Bh.instance[Vh], void 0), bh.addCallback(hh[vh], Vh, Oh)
          };
          return new Proxy({
            listen: function(bh, Vh) {
              let Oh = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
              if (Bh.instance) return hh(Bh.instance, bh, Vh, Oh);
              {
                let vh = () => {};
                return Bh.onInstanceAvailable(((Bh, Zh) => {
                  vh = hh(Bh, bh, Vh, Oh && Zh && !xh.has(kh))
                })), () => vh()
              }
            },
            onChange: function(hh) {
              return bh.addCallback(Bh.instance[vh], Vh.REPLACE, hh)
            },
            bindTo: function(hh, xh) {
              return xh || (xh = Object.keys(Rh).map((hh => Rh[hh].name))), bh.addCallback(Bh.instance[vh], Vh.REPLACE, (() => {
                xh.forEach((bh => hh[bh] = Bh.instance[bh]))
              }))
            }
          }, {
            get(hh, bh) {
              const xh = Rh[Rh[bh]];
              if (xh) {
                const hh = Bh.instance?.[bh],
                  Vh = xh => {
                    const Vh = Zh(Bh.instance).listen(bh, ((hh, bh) => {
                      xh(hh, !1), Vh?.()
                    }), !1);
                    void 0 !== hh?.[vh] && xh(hh, !0)
                  };
                return Oh(xh.type, {
                  instance: void 0 !== hh?.[vh] && hh,
                  parentInstance: Bh.instance,
                  onInstanceAvailable: Vh
                })
              }
              return hh[bh]
            },
            has: (hh, bh) => void 0 !== Rh[bh],
            set(hh, bh, Bh) {
              throw new Error("not allowed")
            },
            deleteProperty(hh, bh) {
              throw new Error("not allowed")
            }
          })
        } {
          const hh = function(hh, Bh, Oh) {
              return Oh && hh.forEach(((hh, bh) => Bh(hh, bh))), bh.addCallback(hh[vh], Vh.ADD, ((hh, bh) => {
                xh.set(Bh, !0), kh = Bh, Bh(hh, bh), xh.delete(Bh), kh = void 0
              }))
            },
            Oh = function(hh, Bh) {
              return bh.addCallback(hh[vh], Vh.DELETE, Bh)
            },
            Zh = function(hh, Bh) {
              return bh.addCallback(hh[vh], Vh.REPLACE, Bh)
            };
          return new Proxy({
            kS: function(bh) {
              let Vh = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
              if (Bh.instance) return hh(Bh.instance, bh, Vh && !xh.has(kh));
              if (Bh.onInstanceAvailable) {
                let Oh = () => {};
                return Bh.onInstanceAvailable(((Bh, vh) => {
                  Oh = hh(Bh, bh, Vh && vh && !xh.has(kh))
                })), () => Oh()
              }
            },
            JN: function(hh) {
              if (Bh.instance) return Oh(Bh.instance, hh);
              if (Bh.onInstanceAvailable) {
                let bh = () => {};
                return Bh.onInstanceAvailable((Bh => {
                  bh = Oh(Bh, hh)
                })), () => bh()
              }
            },
            onChange: function(hh) {
              if (Bh.instance) return Zh(Bh.instance, hh);
              if (Bh.onInstanceAvailable) {
                let bh = () => {};
                return Bh.onInstanceAvailable((Bh => {
                  bh = Zh(Bh, hh)
                })), () => bh()
              }
            }
          }, {
            get(hh, bh) {
              if (!hh[bh]) throw new Error(`Can't access '${bh}' through callback proxy. access the instance directly.`);
              return hh[bh]
            },
            has: (hh, bh) => void 0 !== hh[bh],
            set(hh, bh, Bh) {
              throw new Error("not allowed")
            },
            deleteProperty(hh, bh) {
              throw new Error("not allowed")
            }
          })
        }
      }

      function Zh(hh) {
        return Oh(void 0, {
          instance: hh
        })
      }
      return hh.Yq = function(hh) {
        const bh = new Set;
        for (let xh = 0, kh = hh.length; xh < kh; xh++) {
          const kh = hh[xh],
            Oh = kh.refId,
            Zh = kh.ref,
            Rh = Bh[Oh];
          if (Rh) {
            if ((kh.op & Vh.DELETE) === Vh.DELETE && dx.isSchema(kh.previousValue)) {
              const hh = Bh[kh.previousValue[vh]]?.[Vh.DELETE];
              for (let bh = hh?.length - 1; bh >= 0; bh--) hh[bh]()
            }
            if (dx.isSchema(Zh)) {
              if (!bh.has(Oh)) {
                const hh = Rh?.[Vh.REPLACE];
                for (let bh = hh?.length - 1; bh >= 0; bh--) hh[bh]()
              }
              if (Rh.hasOwnProperty(kh.field)) {
                const hh = Rh[kh.field];
                for (let bh = hh?.length - 1; bh >= 0; bh--) hh[bh](kh.value, kh.previousValue)
              }
            } else {
              if ((kh.op & Vh.DELETE) === Vh.DELETE) {
                if (void 0 !== kh.previousValue) {
                  const hh = Rh[Vh.DELETE];
                  for (let bh = hh?.length - 1; bh >= 0; bh--) hh[bh](kh.previousValue, kh.dynamicIndex ?? kh.field)
                }
                if ((kh.op & Vh.ADD) === Vh.ADD) {
                  const hh = Rh[Vh.ADD];
                  for (let bh = hh?.length - 1; bh >= 0; bh--) hh[bh](kh.value, kh.dynamicIndex ?? kh.field)
                }
              } else if ((kh.op & Vh.ADD) === Vh.ADD && kh.previousValue !== kh.value) {
                const hh = Rh[Vh.ADD];
                for (let bh = hh?.length - 1; bh >= 0; bh--) hh[bh](kh.value, kh.dynamicIndex ?? kh.field)
              }
              if (kh.value !== kh.previousValue && (void 0 !== kh.value || void 0 !== kh.previousValue)) {
                const hh = Rh[Vh.REPLACE];
                for (let bh = hh?.length - 1; bh >= 0; bh--) hh[bh](kh.value, kh.dynamicIndex ?? kh.field)
              }
            }
            bh.add(Oh)
          }
        }
      }, Zh
    }

    function hV(hh, bh) {
      hh.Yq = bh
    }
    Ex.encode = function(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        offset: 0
      };
      const Bh = hh.context,
        xh = new Ex,
        Vh = new ex(xh),
        kh = Bh.schemas.get(hh.state.constructor);
      kh > 0 && (xh.rootType = kh);
      const Oh = new Set,
        vh = {},
        Zh = hh => {
          if (void 0 === hh.extendsId || Oh.has(hh.extendsId)) {
            Oh.add(hh.id), xh.types.push(hh);
            const bh = vh[hh.id];
            void 0 !== bh && (delete vh[hh.id], bh.forEach((hh => Zh(hh))))
          } else void 0 === vh[hh.extendsId] && (vh[hh.extendsId] = []), vh[hh.extendsId].push(hh)
        };
      Bh.schemas.forEach(((hh, bh) => {
        const xh = new Mx;
        xh.id = Number(hh);
        const Vh = Object.getPrototypeOf(bh);
        Vh !== dx && (xh.extendsId = Bh.schemas.get(Vh));
        const kh = bh[Symbol.metadata];
        if (kh !== Vh[Symbol.metadata]) {
          const hh = kh[Lh] ?? -1;
          for (let bh = 0; bh <= hh; bh++) {
            const hh = kh[bh];
            if (void 0 === hh) continue;
            const Vh = hh.name;
            if (!Object.prototype.hasOwnProperty.call(kh, Vh)) continue;
            const Oh = new Ax;
            let vh;
            if (Oh.name = Vh, "string" === typeof hh.type) vh = hh.type;
            else if (Fb(hh.type)) {
              const bh = hh.type.quantized;
              vh = "quantized";
              const Bh = new Ux;
              Bh.min = bh.min, Bh.max = bh.max, Bh.bits = bh.bits, Bh.mode = bh.wrap ? 1 : 0, Oh.quantized = Bh
            } else {
              let bh;
              dx.is(hh.type) ? (vh = "ref", bh = hh.type) : (vh = Object.keys(hh.type)[0], "string" === typeof hh.type[vh] ? Oh.childPrimitive = hh.type[vh] : bh = hh.type[vh]), Oh.referencedType = bh ? Bh.getTypeId(bh) : -1
            }
            Oh.type = vh, xh.fields.push(Oh)
          }
        }
        Zh(xh)
      }));
      for (const Rh in vh) vh[Rh].forEach((hh => xh.types.push(hh)));
      return Vh.encodeAll(bh).slice(0, bh.offset)
    }, Ex.decode = function(hh, bh) {
      const Bh = new Ex;
      new rx(Bh).decode(hh, bh);
      const xh = new cb;
      Bh.types.forEach((hh => {
        const bh = xh.get(hh.extendsId) ?? dx,
          Bh = class extends bh {};
        cb.register(Bh), xh.add(Bh, hh.id)
      }), {});
      Bh.types.forEach((hh => {
        const bh = xh.get(hh.id),
          Vh = rb.initialize(bh),
          kh = [];
        let Oh = hh;
        do {
          kh.push(Oh), Oh = Bh.types.find((hh => hh.id === Oh.extendsId))
        } while (Oh);
        let vh = 0;
        kh.reverse().forEach((hh => {
          ((hh, bh, Bh) => {
            bh.fields.forEach(((bh, Vh) => {
              const kh = Bh + Vh;
              if (void 0 !== bh.quantized) {
                const Bh = bh.quantized;
                rb.addField(hh, kh, bh.name, {
                  quantized: gb({
                    min: Bh.min,
                    max: Bh.max,
                    bits: Bh.bits,
                    mode: 1 === Bh.mode ? "wrap" : "clamp"
                  })
                })
              } else if (void 0 !== bh.referencedType) {
                const Bh = bh.type,
                  Vh = xh.get(bh.referencedType) ?? bh.childPrimitive;
                "ref" === Bh ? rb.addField(hh, kh, bh.name, Vh) : rb.addField(hh, kh, bh.name, {
                  [Bh]: Vh
                })
              } else rb.addField(hh, kh, bh.name, bh.type)
            }))
          })(Vh, hh, vh), vh += hh.fields.length
        }))
      }));
      const Vh = new(xh.get(Bh.rootType || 0));
      return new rx(Vh, xh)
    }, Ex.makeEncodable = function(hh) {
      const bh = hh[Symbol.metadata];
      if (!bh) return hh;
      const Bh = bh[Lh];
      if (void 0 === Bh) return hh;
      for (let xh = 0; xh <= Bh; xh++) {
        const Bh = bh[xh];
        Bh && rb.defineField(hh, bh, xh, Bh.name, Bh.type)
      }
      return Object.prototype.hasOwnProperty.call(hh, Yh) && delete hh[Yh], hh
    };
    class bV {
      WW;
      uniqueRefIds = new Set;
      isTriggering = !1;
      constructor(hh) {
        this.WW = hh, this.WW.Yq = this.Yq.bind(this)
      }
      get callbacks() {
        return this.WW.root.callbacks
      }
      get state() {
        return this.WW.state
      }
      addCallback(hh, bh, Bh) {
        return this.WW.root.addCallback(hh, bh, Bh)
      }
      addCallbackOrWaitCollectionAvailable(hh, bh, Bh, xh) {
        let kh = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Oh = () => {};
        const Zh = () => Oh(),
          Rh = hh[bh];
        if (Rh && void 0 !== Rh[vh]) return kh = kh && !1 === this.isTriggering, Bh === Vh.ADD && kh && Rh.forEach(((hh, bh) => {
          xh(hh, bh)
        })), this.addCallback(Rh[vh], Bh, xh);
        {
          let Vh;
          return Vh = this.addCallback(hh[vh], bh, ((hh, bh) => {
            null !== hh && void 0 !== hh && (Vh(), Oh = this.addCallback(hh[vh], Bh, xh))
          })), Oh = Vh, Zh
        }
      }
      listen() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.listenInstance(this.state, arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2]) : this.listenInstance(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2], arguments.length <= 3 ? void 0 : arguments[3])
      }
      listenInstance(hh, bh, Bh) {
        let xh = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        xh = xh && !1 === this.isTriggering;
        const Vh = hh[bh];
        return xh && null !== Vh && void 0 !== Vh && Bh(Vh, void 0), this.addCallback(hh[vh], bh, Bh)
      }
      onChange() {
        if (2 === arguments.length && "string" !== typeof(arguments.length <= 0 ? void 0 : arguments[0])) {
          const hh = arguments.length <= 0 ? void 0 : arguments[0],
            bh = arguments.length <= 1 ? void 0 : arguments[1];
          return this.addCallback(hh[vh], Vh.REPLACE, bh)
        }
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], Vh.REPLACE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], Vh.REPLACE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      kS() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], Vh.ADD, arguments.length <= 1 ? void 0 : arguments[1], !1 !== (arguments.length <= 2 ? void 0 : arguments[2])) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], Vh.ADD, arguments.length <= 2 ? void 0 : arguments[2], !1 !== (arguments.length <= 3 ? void 0 : arguments[3]))
      }
      JN() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], Vh.DELETE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], Vh.DELETE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      bindTo(hh, bh, Bh) {
        let xh = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const kh = hh.constructor[Symbol.metadata];
        Bh || (Bh = Object.keys(kh).filter((hh => !isNaN(Number(hh)))).map((hh => kh[hh].name)));
        const Oh = () => {
          for (const xh of Bh) {
            const Bh = hh[xh];
            void 0 !== Bh && (bh[xh] = Bh)
          }
        };
        return xh && Oh(), this.addCallback(hh[vh], Vh.REPLACE, Oh)
      }
      Yq(hh) {
        this.uniqueRefIds.clear(), this.isTriggering = !0;
        for (let bh = 0, Bh = hh.length; bh < Bh; bh++) {
          const Bh = hh[bh],
            xh = Bh.refId,
            kh = Bh.ref,
            Oh = this.callbacks[xh];
          if (Oh) {
            if ((Bh.op & Vh.DELETE) === Vh.DELETE && dx.isSchema(Bh.previousValue)) {
              const hh = Bh.previousValue[vh],
                bh = this.callbacks[hh]?.[Vh.DELETE];
              if (bh)
                for (let Bh = bh.length - 1; Bh >= 0; Bh--) try {
                  bh[Bh]()
                } catch (kV) {
                  console.error(kV)
                }
            }
            if (dx.isSchema(kh)) {
              if (!this.uniqueRefIds.has(xh)) {
                const hh = Oh[Vh.REPLACE];
                if (hh)
                  for (let bh = hh.length - 1; bh >= 0; bh--) try {
                    hh[bh]()
                  } catch (kV) {
                    console.error(kV)
                  }
              }
              const hh = Oh[Bh.field];
              if (hh)
                for (let bh = hh.length - 1; bh >= 0; bh--) try {
                  hh[bh](Bh.value, Bh.previousValue)
                } catch (kV) {
                  console.error(kV)
                }
            } else {
              const hh = Bh.dynamicIndex ?? Bh.field;
              if ((Bh.op & Vh.DELETE) === Vh.DELETE) {
                if (void 0 !== Bh.previousValue) {
                  const bh = Oh[Vh.DELETE];
                  if (bh)
                    for (let xh = bh.length - 1; xh >= 0; xh--) try {
                      bh[xh](Bh.previousValue, hh)
                    } catch (kV) {
                      console.error(kV)
                    }
                }
                if ((Bh.op & Vh.ADD) === Vh.ADD) {
                  const bh = Oh[Vh.ADD];
                  if (bh)
                    for (let xh = bh.length - 1; xh >= 0; xh--) try {
                      bh[xh](Bh.value, hh)
                    } catch (kV) {
                      console.error(kV)
                    }
                }
              } else if ((Bh.op & Vh.ADD) === Vh.ADD && Bh.previousValue !== Bh.value) {
                const bh = Oh[Vh.ADD];
                if (bh)
                  for (let xh = bh.length - 1; xh >= 0; xh--) try {
                    bh[xh](Bh.value, hh)
                  } catch (kV) {
                    console.error(kV)
                  }
              }
              if (Bh.value !== Bh.previousValue) {
                const bh = Oh[Vh.REPLACE];
                if (bh)
                  for (let xh = bh.length - 1; xh >= 0; xh--) try {
                    bh[xh](hh, Bh.value)
                  } catch (kV) {
                    console.error(kV)
                  }
              }
            }
            this.uniqueRefIds.add(xh)
          }
        }
        this.isTriggering = !1
      }
    }
    const BV = {
      get(hh) {
        if (hh instanceof rx) return new bV(hh);
        if ("WW" in hh.aK) return new bV(hh.aK.WW);
        throw new Error("Invalid room or decoder")
      },
      getLegacy(hh) {
        if (hh instanceof rx) return ux(hh);
        if ("WW" in hh.aK) return ux(hh.aK.WW);
        throw new Error("Invalid room or decoder")
      },
      getRawChanges: (hh, bh) => hV(hh, bh)
    };
    class xV {
      _free = [];
      _factory;
      _maxSize;
      constructor(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._factory = hh, this._maxSize = bh.maxSize ?? 1 / 0;
        const Bh = bh.preallocate ?? 0;
        for (let xh = 0; xh < Bh; xh++) this._free.push(hh())
      }
      acquire() {
        return this._free.length > 0 ? this._free.pop() : this._factory()
      }
      release(hh) {
        dx.reset(hh), this._free.length < this._maxSize && this._free.push(hh)
      }
      get size() {
        return this._free.length
      }
    }

    function VV(hh) {
      return new xV((() => new hh), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
    }
    Cb("map", {
      constructor: Vx
    }), Cb("array", {
      constructor: Bx
    }), Cb("set", {
      constructor: Ox
    }), Cb("collection", {
      constructor: kx
    })
  },
  14001: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      __addDisposableResource: () => Fh,
      __assign: () => kh,
      __asyncDelegator: () => Qh,
      __asyncGenerator: () => Yh,
      __asyncValues: () => Lh,
      __await: () => ih,
      __awaiter: () => Hh,
      __classPrivateFieldGet: () => ah,
      __classPrivateFieldIn: () => gh,
      __classPrivateFieldSet: () => Nh,
      __createBinding: () => fh,
      __decorate: () => vh,
      __disposeResources: () => qh,
      __esDecorate: () => Rh,
      __exportStar: () => Xh,
      __extends: () => Vh,
      __generator: () => th,
      __importDefault: () => Sh,
      __importStar: () => Jh,
      __makeTemplateObject: () => ph,
      __metadata: () => Th,
      __param: () => Zh,
      __propKey: () => oh,
      __read: () => mh,
      __rest: () => Oh,
      __rewriteRelativeImportExtension: () => zh,
      __runInitializers: () => nh,
      __setFunctionName: () => Wh,
      __spread: () => wh,
      __spreadArray: () => Ch,
      __spreadArrays: () => lh,
      __values: () => Kh,
      default: () => ch
    });
    var xh = function(hh, bh) {
      return xh = Object.setPrototypeOf || {
        __proto__: []
      }
      instanceof Array && function(hh, bh) {
        hh.__proto__ = bh
      } || function(hh, bh) {
        for (var Bh in bh) Object.prototype.hasOwnProperty.call(bh, Bh) && (hh[Bh] = bh[Bh])
      }, xh(hh, bh)
    };

    function Vh(hh, bh) {
      if ("function" !== typeof bh && null !== bh) throw new TypeError("Class extends value " + String(bh) + " is not a constructor or null");

      function Bh() {
        this.constructor = hh
      }
      xh(hh, bh), hh.prototype = null === bh ? Object.create(bh) : (Bh.prototype = bh.prototype, new Bh)
    }
    var kh = function() {
      return kh = Object.assign || function(hh) {
        for (var bh, Bh = 1, xh = arguments.length; Bh < xh; Bh++)
          for (var Vh in bh = arguments[Bh]) Object.prototype.hasOwnProperty.call(bh, Vh) && (hh[Vh] = bh[Vh]);
        return hh
      }, kh.apply(this, arguments)
    };

    function Oh(hh, bh) {
      var Bh = {};
      for (var xh in hh) Object.prototype.hasOwnProperty.call(hh, xh) && bh.indexOf(xh) < 0 && (Bh[xh] = hh[xh]);
      if (null != hh && "function" === typeof Object.getOwnPropertySymbols) {
        var Vh = 0;
        for (xh = Object.getOwnPropertySymbols(hh); Vh < xh.length; Vh++) bh.indexOf(xh[Vh]) < 0 && Object.prototype.propertyIsEnumerable.call(hh, xh[Vh]) && (Bh[xh[Vh]] = hh[xh[Vh]])
      }
      return Bh
    }

    function vh(hh, bh, Bh, xh) {
      var Vh, kh = arguments.length,
        Oh = kh < 3 ? bh : null === xh ? xh = Object.getOwnPropertyDescriptor(bh, Bh) : xh;
      if ("object" === typeof Reflect && "function" === typeof Reflect.decorate) Oh = Reflect.decorate(hh, bh, Bh, xh);
      else
        for (var vh = hh.length - 1; vh >= 0; vh--)(Vh = hh[vh]) && (Oh = (kh < 3 ? Vh(Oh) : kh > 3 ? Vh(bh, Bh, Oh) : Vh(bh, Bh)) || Oh);
      return kh > 3 && Oh && Object.defineProperty(bh, Bh, Oh), Oh
    }

    function Zh(hh, bh) {
      return function(Bh, xh) {
        bh(Bh, xh, hh)
      }
    }

    function Rh(hh, bh, Bh, xh, Vh, kh) {
      function Oh(hh) {
        if (void 0 !== hh && "function" !== typeof hh) throw new TypeError("Function expected");
        return hh
      }
      for (var vh, Zh = xh.kind, Rh = "getter" === Zh ? "get" : "setter" === Zh ? "set" : "value", nh = !bh && hh ? xh.static ? hh : hh.prototype : null, oh = bh || (nh ? Object.getOwnPropertyDescriptor(nh, xh.name) : {}), Wh = !1, Th = Bh.length - 1; Th >= 0; Th--) {
        var Hh = {};
        for (var th in xh) Hh[th] = "access" === th ? {} : xh[th];
        for (var th in xh.access) Hh.access[th] = xh.access[th];
        Hh.addInitializer = function(hh) {
          if (Wh) throw new TypeError("Cannot add initializers after decoration has completed");
          kh.push(Oh(hh || null))
        };
        var fh = (0, Bh[Th])("accessor" === Zh ? {
          get: oh.get,
          set: oh.set
        } : oh[Rh], Hh);
        if ("accessor" === Zh) {
          if (void 0 === fh) continue;
          if (null === fh || "object" !== typeof fh) throw new TypeError("Object expected");
          (vh = Oh(fh.get)) && (oh.get = vh), (vh = Oh(fh.set)) && (oh.set = vh), (vh = Oh(fh.init)) && Vh.unshift(vh)
        } else(vh = Oh(fh)) && ("field" === Zh ? Vh.unshift(vh) : oh[Rh] = vh)
      }
      nh && Object.defineProperty(nh, xh.name, oh), Wh = !0
    }

    function nh(hh, bh, Bh) {
      for (var xh = arguments.length > 2, Vh = 0; Vh < bh.length; Vh++) Bh = xh ? bh[Vh].call(hh, Bh) : bh[Vh].call(hh);
      return xh ? Bh : void 0
    }

    function oh(hh) {
      return "symbol" === typeof hh ? hh : "".concat(hh)
    }

    function Wh(hh, bh, Bh) {
      return "symbol" === typeof bh && (bh = bh.description ? "[".concat(bh.description, "]") : ""), Object.defineProperty(hh, "name", {
        configurable: !0,
        value: Bh ? "".concat(Bh, " ", bh) : bh
      })
    }

    function Th(hh, bh) {
      if ("object" === typeof Reflect && "function" === typeof Reflect.metadata) return Reflect.metadata(hh, bh)
    }

    function Hh(hh, bh, Bh, xh) {
      return new(Bh || (Bh = Promise))((function(Vh, kh) {
        function Oh(hh) {
          try {
            Zh(xh.next(hh))
          } catch (bh) {
            kh(bh)
          }
        }

        function vh(hh) {
          try {
            Zh(xh.throw(hh))
          } catch (bh) {
            kh(bh)
          }
        }

        function Zh(hh) {
          var bh;
          hh.done ? Vh(hh.value) : (bh = hh.value, bh instanceof Bh ? bh : new Bh((function(hh) {
            hh(bh)
          }))).then(Oh, vh)
        }
        Zh((xh = xh.apply(hh, bh || [])).next())
      }))
    }

    function th(hh, bh) {
      var Bh, xh, Vh, kh = {
          label: 0,
          sent: function() {
            if (1 & Vh[0]) throw Vh[1];
            return Vh[1]
          },
          trys: [],
          ops: []
        },
        Oh = Object.create(("function" === typeof Iterator ? Iterator : Object).prototype);
      return Oh.next = vh(0), Oh.throw = vh(1), Oh.return = vh(2), "function" === typeof Symbol && (Oh[Symbol.iterator] = function() {
        return this
      }), Oh;

      function vh(vh) {
        return function(Zh) {
          return function(vh) {
            if (Bh) throw new TypeError("Generator is already executing.");
            for (; Oh && (Oh = 0, vh[0] && (kh = 0)), kh;) try {
              if (Bh = 1, xh && (Vh = 2 & vh[0] ? xh.return : vh[0] ? xh.throw || ((Vh = xh.return) && Vh.call(xh), 0) : xh.next) && !(Vh = Vh.call(xh, vh[1])).done) return Vh;
              switch (xh = 0, Vh && (vh = [2 & vh[0], Vh.value]), vh[0]) {
                case 0:
                case 1:
                  Vh = vh;
                  break;
                case 4:
                  return kh.label++, {
                    value: vh[1],
                    done: !1
                  };
                case 5:
                  kh.label++, xh = vh[1], vh = [0];
                  continue;
                case 7:
                  vh = kh.ops.pop(), kh.trys.pop();
                  continue;
                default:
                  if (!(Vh = (Vh = kh.trys).length > 0 && Vh[Vh.length - 1]) && (6 === vh[0] || 2 === vh[0])) {
                    kh = 0;
                    continue
                  }
                  if (3 === vh[0] && (!Vh || vh[1] > Vh[0] && vh[1] < Vh[3])) {
                    kh.label = vh[1];
                    break
                  }
                  if (6 === vh[0] && kh.label < Vh[1]) {
                    kh.label = Vh[1], Vh = vh;
                    break
                  }
                  if (Vh && kh.label < Vh[2]) {
                    kh.label = Vh[2], kh.ops.push(vh);
                    break
                  }
                  Vh[2] && kh.ops.pop(), kh.trys.pop();
                  continue
              }
              vh = bh.call(hh, kh)
            } catch (Zh) {
              vh = [6, Zh], xh = 0
            } finally {
              Bh = Vh = 0
            }
            if (5 & vh[0]) throw vh[1];
            return {
              value: vh[0] ? vh[1] : void 0,
              done: !0
            }
          }([vh, Zh])
        }
      }
    }
    var fh = Object.create ? function(hh, bh, Bh, xh) {
      void 0 === xh && (xh = Bh);
      var Vh = Object.getOwnPropertyDescriptor(bh, Bh);
      Vh && !("get" in Vh ? !bh.__esModule : Vh.writable || Vh.configurable) || (Vh = {
        enumerable: !0,
        get: function() {
          return bh[Bh]
        }
      }), Object.defineProperty(hh, xh, Vh)
    } : function(hh, bh, Bh, xh) {
      void 0 === xh && (xh = Bh), hh[xh] = bh[Bh]
    };

    function Xh(hh, bh) {
      for (var Bh in hh) "default" === Bh || Object.prototype.hasOwnProperty.call(bh, Bh) || fh(bh, hh, Bh)
    }

    function Kh(hh) {
      var bh = "function" === typeof Symbol && Symbol.iterator,
        Bh = bh && hh[bh],
        xh = 0;
      if (Bh) return Bh.call(hh);
      if (hh && "number" === typeof hh.length) return {
        next: function() {
          return hh && xh >= hh.length && (hh = void 0), {
            value: hh && hh[xh++],
            done: !hh
          }
        }
      };
      throw new TypeError(bh ? "Object is not iterable." : "Symbol.iterator is not defined.")
    }

    function mh(hh, bh) {
      var Bh = "function" === typeof Symbol && hh[Symbol.iterator];
      if (!Bh) return hh;
      var xh, Vh, kh = Bh.call(hh),
        Oh = [];
      try {
        for (;
          (void 0 === bh || bh-- > 0) && !(xh = kh.next()).done;) Oh.push(xh.value)
      } catch (vh) {
        Vh = {
          error: vh
        }
      } finally {
        try {
          xh && !xh.done && (Bh = kh.return) && Bh.call(kh)
        } finally {
          if (Vh) throw Vh.error
        }
      }
      return Oh
    }

    function wh() {
      for (var hh = [], bh = 0; bh < arguments.length; bh++) hh = hh.concat(mh(arguments[bh]));
      return hh
    }

    function lh() {
      for (var hh = 0, bh = 0, Bh = arguments.length; bh < Bh; bh++) hh += arguments[bh].length;
      var xh = Array(hh),
        Vh = 0;
      for (bh = 0; bh < Bh; bh++)
        for (var kh = arguments[bh], Oh = 0, vh = kh.length; Oh < vh; Oh++, Vh++) xh[Vh] = kh[Oh];
      return xh
    }

    function Ch(hh, bh, Bh) {
      if (Bh || 2 === arguments.length)
        for (var xh, Vh = 0, kh = bh.length; Vh < kh; Vh++) !xh && Vh in bh || (xh || (xh = Array.prototype.slice.call(bh, 0, Vh)), xh[Vh] = bh[Vh]);
      return hh.concat(xh || Array.prototype.slice.call(bh))
    }

    function ih(hh) {
      return this instanceof ih ? (this.v = hh, this) : new ih(hh)
    }

    function Yh(hh, bh, Bh) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var xh, Vh = Bh.apply(hh, bh || []),
        kh = [];
      return xh = Object.create(("function" === typeof AsyncIterator ? AsyncIterator : Object).prototype), Oh("next"), Oh("throw"), Oh("return", (function(hh) {
        return function(bh) {
          return Promise.resolve(bh).then(hh, Rh)
        }
      })), xh[Symbol.asyncIterator] = function() {
        return this
      }, xh;

      function Oh(hh, bh) {
        Vh[hh] && (xh[hh] = function(bh) {
          return new Promise((function(Bh, xh) {
            kh.push([hh, bh, Bh, xh]) > 1 || vh(hh, bh)
          }))
        }, bh && (xh[hh] = bh(xh[hh])))
      }

      function vh(hh, bh) {
        try {
          (Bh = Vh[hh](bh)).value instanceof ih ? Promise.resolve(Bh.value.v).then(Zh, Rh) : nh(kh[0][2], Bh)
        } catch (xh) {
          nh(kh[0][3], xh)
        }
        var Bh
      }

      function Zh(hh) {
        vh("next", hh)
      }

      function Rh(hh) {
        vh("throw", hh)
      }

      function nh(hh, bh) {
        hh(bh), kh.shift(), kh.length && vh(kh[0][0], kh[0][1])
      }
    }

    function Qh(hh) {
      var bh, Bh;
      return bh = {}, xh("next"), xh("throw", (function(hh) {
        throw hh
      })), xh("return"), bh[Symbol.iterator] = function() {
        return this
      }, bh;

      function xh(xh, Vh) {
        bh[xh] = hh[xh] ? function(bh) {
          return (Bh = !Bh) ? {
            value: ih(hh[xh](bh)),
            done: !1
          } : Vh ? Vh(bh) : bh
        } : Vh
      }
    }

    function Lh(hh) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var bh, Bh = hh[Symbol.asyncIterator];
      return Bh ? Bh.call(hh) : (hh = Kh(hh), bh = {}, xh("next"), xh("throw"), xh("return"), bh[Symbol.asyncIterator] = function() {
        return this
      }, bh);

      function xh(Bh) {
        bh[Bh] = hh[Bh] && function(bh) {
          return new Promise((function(xh, Vh) {
            (function(hh, bh, Bh, xh) {
              Promise.resolve(xh).then((function(bh) {
                hh({
                  value: bh,
                  done: Bh
                })
              }), bh)
            })(xh, Vh, (bh = hh[Bh](bh)).done, bh.value)
          }))
        }
      }
    }

    function ph(hh, bh) {
      return Object.defineProperty ? Object.defineProperty(hh, "raw", {
        value: bh
      }) : hh.raw = bh, hh
    }
    var dh = Object.create ? function(hh, bh) {
        Object.defineProperty(hh, "default", {
          enumerable: !0,
          value: bh
        })
      } : function(hh, bh) {
        hh.default = bh
      },
      Ih = function(hh) {
        return Ih = Object.getOwnPropertyNames || function(hh) {
          var bh = [];
          for (var Bh in hh) Object.prototype.hasOwnProperty.call(hh, Bh) && (bh[bh.length] = Bh);
          return bh
        }, Ih(hh)
      };

    function Jh(hh) {
      if (hh && hh.__esModule) return hh;
      var bh = {};
      if (null != hh)
        for (var Bh = Ih(hh), xh = 0; xh < Bh.length; xh++) "default" !== Bh[xh] && fh(bh, hh, Bh[xh]);
      return dh(bh, hh), bh
    }

    function Sh(hh) {
      return hh && hh.__esModule ? hh : {
        default: hh
      }
    }

    function ah(hh, bh, Bh, xh) {
      if ("a" === Bh && !xh) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof bh ? hh !== bh || !xh : !bh.has(hh)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === Bh ? xh : "a" === Bh ? xh.call(hh) : xh ? xh.value : bh.get(hh)
    }

    function Nh(hh, bh, Bh, xh, Vh) {
      if ("m" === xh) throw new TypeError("Private method is not writable");
      if ("a" === xh && !Vh) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof bh ? hh !== bh || !Vh : !bh.has(hh)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === xh ? Vh.call(hh, Bh) : Vh ? Vh.value = Bh : bh.set(hh, Bh), Bh
    }

    function gh(hh, bh) {
      if (null === bh || "object" !== typeof bh && "function" !== typeof bh) throw new TypeError("Cannot use 'in' operator on non-object");
      return "function" === typeof hh ? bh === hh : hh.has(bh)
    }

    function Fh(hh, bh, Bh) {
      if (null !== bh && void 0 !== bh) {
        if ("object" !== typeof bh && "function" !== typeof bh) throw new TypeError("Object expected.");
        var xh, Vh;
        if (Bh) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          xh = bh[Symbol.asyncDispose]
        }
        if (void 0 === xh) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          xh = bh[Symbol.dispose], Bh && (Vh = xh)
        }
        if ("function" !== typeof xh) throw new TypeError("Object not disposable.");
        Vh && (xh = function() {
          try {
            Vh.call(this)
          } catch (hh) {
            return Promise.reject(hh)
          }
        }), hh.stack.push({
          value: bh,
          dispose: xh,
          async: Bh
        })
      } else Bh && hh.stack.push({
        async: !0
      });
      return bh
    }
    var sh = "function" === typeof SuppressedError ? SuppressedError : function(hh, bh, Bh) {
      var xh = new Error(Bh);
      return xh.name = "SuppressedError", xh.error = hh, xh.suppressed = bh, xh
    };

    function qh(hh) {
      function bh(bh) {
        hh.error = hh.hasError ? new sh(bh, hh.error, "An error was suppressed during disposal.") : bh, hh.hasError = !0
      }
      var Bh, xh = 0;
      return function Vh() {
        for (; Bh = hh.stack.pop();) try {
          if (!Bh.async && 1 === xh) return xh = 0, hh.stack.push(Bh), Promise.resolve().then(Vh);
          if (Bh.dispose) {
            var kh = Bh.dispose.call(Bh.value);
            if (Bh.async) return xh |= 2, Promise.resolve(kh).then(Vh, (function(hh) {
              return bh(hh), Vh()
            }))
          } else xh |= 1
        } catch (Oh) {
          bh(Oh)
        }
        if (1 === xh) return hh.hasError ? Promise.reject(hh.error) : Promise.resolve();
        if (hh.hasError) throw hh.error
      }()
    }

    function zh(hh, bh) {
      return "string" === typeof hh && /^\.\.?\//.test(hh) ? hh.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, (function(hh, Bh, xh, Vh, kh) {
        return Bh ? bh ? ".jsx" : ".js" : !xh || Vh && kh ? xh + Vh + "." + kh.toLowerCase() + "js" : hh
      })) : hh
    }
    const ch = {
      __extends: Vh,
      __assign: kh,
      __rest: Oh,
      __decorate: vh,
      __param: Zh,
      __esDecorate: Rh,
      __runInitializers: nh,
      __propKey: oh,
      __setFunctionName: Wh,
      __metadata: Th,
      __awaiter: Hh,
      __generator: th,
      __createBinding: fh,
      __exportStar: Xh,
      __values: Kh,
      __read: mh,
      __spread: wh,
      __spreadArrays: lh,
      __spreadArray: Ch,
      __await: ih,
      __asyncGenerator: Yh,
      __asyncDelegator: Qh,
      __asyncValues: Lh,
      __makeTemplateObject: ph,
      __importStar: Jh,
      __importDefault: Sh,
      __classPrivateFieldGet: ah,
      __classPrivateFieldSet: Nh,
      __classPrivateFieldIn: gh,
      __addDisposableResource: Fh,
      __disposeResources: qh,
      __rewriteRelativeImportExtension: zh
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);