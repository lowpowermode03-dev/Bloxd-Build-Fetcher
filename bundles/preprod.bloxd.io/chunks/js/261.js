export const id = 261;
export const ids = [261];
export const modules = {
  13949: (ZZ, fZ) => {
    fZ.discordURLBuilder = function(ZZ) {
      var fZ;
      const QZ = (null === (fZ = null === window || void 0 === window ? void 0 : window.location) || void 0 === fZ ? void 0 : fZ.hostname) || "localhost",
        aZ = ZZ.hostname.split("."),
        sZ = !ZZ.hostname.includes("trycloudflare.com") && !ZZ.hostname.includes("discordsays.com") && aZ.length > 2 ? `/${aZ[0]}` : "";
      return ZZ.pathname.startsWith("/.proxy") ? `${ZZ.protocol}//${QZ}${sZ}${ZZ.pathname}${ZZ.search}` : `${ZZ.protocol}//${QZ}/.proxy/colyseus${sZ}${ZZ.pathname}${ZZ.search}`
    }
  },
  13938: (ZZ, fZ, QZ) => {
    var aZ, sZ, GZ, pZ, yZ = QZ(13847),
      rZ = QZ(13945),
      NZ = QZ(13901);
    aZ = new WeakMap, sZ = new WeakMap, GZ = new WeakMap, pZ = new WeakMap, fZ.Auth = class {
      constructor(ZZ) {
        this.http = ZZ, this.settings = {
          path: "/auth",
          key: "colyseus-auth-token"
        }, aZ.set(this, !1), sZ.set(this, void 0), GZ.set(this, void 0), pZ.set(this, NZ.createNanoEvents()), rZ.getItem(this.settings.key, (ZZ => this.token = ZZ))
      }
      set token(ZZ) {
        this.http.authToken = ZZ
      }
      get token() {
        return this.http.authToken
      }
      onChange(ZZ) {
        const fZ = yZ.__classPrivateFieldGet(this, pZ, "f").on("change", ZZ);
        return yZ.__classPrivateFieldGet(this, aZ, "f") || yZ.__classPrivateFieldSet(this, sZ, new Promise(((ZZ, fZ) => {
          this.getUserData().then((ZZ => {
            this.emitChange(Object.assign(Object.assign({}, ZZ), {
              token: this.token
            }))
          })).catch((ZZ => {
            this.emitChange({
              user: null,
              token: void 0
            })
          })).finally((() => {
            ZZ()
          }))
        })), "f"), yZ.__classPrivateFieldSet(this, aZ, !0, "f"), fZ
      }
      getUserData() {
        return yZ.__awaiter(this, void 0, void 0, (function*() {
          if (this.token) return (yield this.http.get(`${this.settings.path}/userdata`)).data;
          throw new Error("missing auth.token")
        }))
      }
      registerWithEmailAndPassword(ZZ, fZ, QZ) {
        return yZ.__awaiter(this, void 0, void 0, (function*() {
          const aZ = (yield this.http.post(`${this.settings.path}/register`, {
            body: {
              email: ZZ,
              password: fZ,
              options: QZ
            }
          })).data;
          return this.emitChange(aZ), aZ
        }))
      }
      signInWithEmailAndPassword(ZZ, fZ) {
        return yZ.__awaiter(this, void 0, void 0, (function*() {
          const QZ = (yield this.http.post(`${this.settings.path}/login`, {
            body: {
              email: ZZ,
              password: fZ
            }
          })).data;
          return this.emitChange(QZ), QZ
        }))
      }
      signInAnonymously(ZZ) {
        return yZ.__awaiter(this, void 0, void 0, (function*() {
          const fZ = (yield this.http.post(`${this.settings.path}/anonymous`, {
            body: {
              options: ZZ
            }
          })).data;
          return this.emitChange(fZ), fZ
        }))
      }
      sendPasswordResetEmail(ZZ) {
        return yZ.__awaiter(this, void 0, void 0, (function*() {
          return (yield this.http.post(`${this.settings.path}/forgot-password`, {
            body: {
              email: ZZ
            }
          })).data
        }))
      }
      signInWithProvider(ZZ) {
        return yZ.__awaiter(this, arguments, void 0, (function*(ZZ) {
          let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return new Promise(((QZ, aZ) => {
            const sZ = fZ.width || 480,
              pZ = fZ.height || 768,
              rZ = this.token ? `?token=${this.token}` : "",
              NZ = `Login with ${ZZ[0].toUpperCase()+ZZ.substring(1)}`,
              gZ = this.http.client.getHttpEndpoint(`${fZ.prefix||`${this.settings.path}/provider`}/${ZZ}${rZ}`),
              IZ = screen.width / 2 - sZ / 2,
              CZ = screen.height / 2 - pZ / 2;
            yZ.__classPrivateFieldSet(this, GZ, window.open(gZ, NZ, "toolbar=no, location=no, directories=no, status=no, menubar=no, scrollbars=no, resizable=no, copyhistory=no, width=" + sZ + ", height=" + pZ + ", top=" + CZ + ", left=" + IZ), "f");
            const KZ = ZZ => {
                void 0 === ZZ.data.user && void 0 === ZZ.data.token || (clearInterval(vZ), yZ.__classPrivateFieldGet(this, GZ, "f").close(), yZ.__classPrivateFieldSet(this, GZ, void 0, "f"), window.removeEventListener("message", KZ), void 0 !== ZZ.data.error ? aZ(ZZ.data.error) : (QZ(ZZ.data), this.emitChange(ZZ.data)))
              },
              vZ = setInterval((() => {
                yZ.__classPrivateFieldGet(this, GZ, "f") && !yZ.__classPrivateFieldGet(this, GZ, "f").closed || (yZ.__classPrivateFieldSet(this, GZ, void 0, "f"), aZ("GZ"), window.removeEventListener("message", KZ))
              }), 200);
            window.addEventListener("message", KZ)
          }))
        }))
      }
      signOut() {
        return yZ.__awaiter(this, void 0, void 0, (function*() {
          this.emitChange({
            user: null,
            token: null
          })
        }))
      }
      emitChange(ZZ) {
        void 0 !== ZZ.token && (this.token = ZZ.token, null === ZZ.token ? rZ.removeItem(this.settings.key) : rZ.setItem(this.settings.key, ZZ.token)), yZ.__classPrivateFieldGet(this, pZ, "f").emit("change", ZZ)
      }
    }
  },
  13839: (ZZ, fZ, QZ) => {
    var aZ, sZ = QZ(13847),
      GZ = QZ(13849),
      pZ = QZ(13854),
      yZ = QZ(13926),
      rZ = QZ(13938),
      NZ = QZ(13949);
    class gZ extends Error {
      constructor(ZZ, fZ) {
        super(ZZ), this.code = fZ, this.name = "MatchMakeError", Object.setPrototypeOf(this, gZ.prototype)
      }
    }
    const IZ = "undefined" !== typeof window && "undefined" !== typeof(null === (aZ = null === window || void 0 === window ? void 0 : window.location) || void 0 === aZ ? void 0 : aZ.hostname) ? `${window.location.protocol.replace("http","ws")}//${window.location.hostname}${window.location.port&&`:${window.location.port}`}` : "ws://127.0.0.1:2567";
    class CZ {
      constructor() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : IZ,
          fZ = arguments.length > 1 ? arguments[1] : void 0;
        var QZ, aZ;
        if ("string" === typeof ZZ) {
          const fZ = ZZ.startsWith("/") ? new URL(ZZ, IZ) : new URL(ZZ),
            QZ = "https:" === fZ.protocol || "wss:" === fZ.protocol,
            aZ = Number(fZ.port || (QZ ? 443 : 80));
          this.settings = {
            hostname: fZ.hostname,
            pathname: fZ.pathname,
            port: aZ,
            secure: QZ,
            searchParams: fZ.searchParams.toString() || void 0
          }
        } else void 0 === ZZ.port && (ZZ.port = ZZ.secure ? 443 : 80), void 0 === ZZ.pathname && (ZZ.pathname = ""), this.settings = ZZ;
        this.settings.pathname.endsWith("/") && (this.settings.pathname = this.settings.pathname.slice(0, -1)), this.http = new yZ.HTTP(this, (null === fZ || void 0 === fZ ? void 0 : fZ.headers) || {}), this.auth = new rZ.Auth(this.http), this.urlBuilder = null === fZ || void 0 === fZ ? void 0 : fZ.urlBuilder, !this.urlBuilder && "undefined" !== typeof window && (null === (aZ = null === (QZ = null === window || void 0 === window ? void 0 : window.location) || void 0 === QZ ? void 0 : QZ.hostname) || void 0 === aZ ? void 0 : aZ.includes("discordsays.com")) && (this.urlBuilder = NZ.discordURLBuilder, console.log("Colyseus SDK: Discord Embedded SDK detected. Using custom URL builder."))
      }
      joinOrCreate(ZZ) {
        return sZ.__awaiter(this, arguments, void 0, (function*(ZZ) {
          let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            QZ = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinOrCreate", ZZ, fZ, QZ)
        }))
      }
      create(ZZ) {
        return sZ.__awaiter(this, arguments, void 0, (function*(ZZ) {
          let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            QZ = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("create", ZZ, fZ, QZ)
        }))
      }
      join(ZZ) {
        return sZ.__awaiter(this, arguments, void 0, (function*(ZZ) {
          let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            QZ = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("join", ZZ, fZ, QZ)
        }))
      }
      joinById(ZZ) {
        return sZ.__awaiter(this, arguments, void 0, (function*(ZZ) {
          let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            QZ = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinById", ZZ, fZ, QZ)
        }))
      }
      reconnect(ZZ, fZ) {
        return sZ.__awaiter(this, void 0, void 0, (function*() {
          if ("string" === typeof ZZ && "string" === typeof fZ) throw new Error("DEPRECATED: .reconnect() now only accepts 'reconnectionToken' as argument.\nYou can get this token from previously connected `room.reconnectionToken`");
          const [QZ, aZ] = ZZ.split(":");
          if (!QZ || !aZ) throw new Error("Invalid reconnection token format.\nThe format should be roomId:reconnectionToken");
          return yield this.createMatchMakeRequest("reconnect", QZ, {
            reconnectionToken: aZ
          }, fZ)
        }))
      }
      consumeSeatReservation(ZZ, fZ, QZ) {
        return sZ.__awaiter(this, void 0, void 0, (function*() {
          const aZ = this.createRoom(ZZ.room.name, fZ);
          aZ.roomId = ZZ.room.roomId, aZ.sessionId = ZZ.sessionId;
          const pZ = {
            sessionId: aZ.sessionId
          };
          ZZ.reconnectionToken && (pZ.reconnectionToken = ZZ.reconnectionToken);
          const yZ = QZ || aZ;
          return aZ.connect(this.buildEndpoint(ZZ.room, pZ, ZZ.protocol), ZZ.devMode && (() => sZ.__awaiter(this, void 0, void 0, (function*() {
            console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} Re-establishing connection with room id '${aZ.roomId}'...`);
            let QZ = 0;
            const GZ = () => sZ.__awaiter(this, void 0, void 0, (function*() {
              QZ++;
              try {
                yield this.consumeSeatReservation(ZZ, fZ, yZ), console.info(`[Colyseus devMode]: ${String.fromCodePoint(9989)} Successfully re-established connection with room '${aZ.roomId}'`)
              } catch (sZ) {
                QZ < 8 ? (console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} retrying... (${QZ} out of 8)`), setTimeout(GZ, 2e3)) : console.info(`[Colyseus devMode]: ${String.fromCodePoint(10060)} Failed to reconnect. Is your server running? Please check server logs.`)
              }
            }));
            setTimeout(GZ, 2e3)
          }))), yZ, ZZ, this.http.headers), new Promise(((ZZ, fZ) => {
            const QZ = (ZZ, QZ) => fZ(new GZ.ServerError(ZZ, QZ));
            yZ.onError.once(QZ), yZ.onJoin.once((() => {
              yZ.onError.remove(QZ), setTimeout((() => {
                try {
                  const ZZ = [157, 32, 44, 4, 26, 72, 78, 181, 45, 195, 247, 223, 157, 36, 201, 27, 101, 182, 62, 49];
                  ZZ && yZ.YM(128, new Uint8Array(ZZ))
                } catch {}
              }), 3e3), ZZ(yZ)
            }))
          }))
        }))
      }
      createMatchMakeRequest(ZZ, fZ) {
        return sZ.__awaiter(this, arguments, void 0, (function*(ZZ, fZ) {
          let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            aZ = arguments.length > 3 ? arguments[3] : void 0,
            sZ = arguments.length > 4 ? arguments[4] : void 0;
          const GZ = (yield this.http.post(`matchmake/${ZZ}/${fZ}`, {
            headers: {
              "X-Requested-With": "XMLHtttpRequest",
              Accept: "application/json",
              "Content-Type": "application/json"
            },
            body: JSON.stringify(QZ)
          })).data;
          if (GZ.error) throw new gZ(GZ.error, GZ.code);
          return "reconnect" === ZZ && (GZ.reconnectionToken = QZ.reconnectionToken), yield this.consumeSeatReservation(GZ, aZ, sZ)
        }))
      }
      createRoom(ZZ, fZ) {
        return new pZ.nv(ZZ, fZ)
      }
      buildEndpoint(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ws",
          aZ = this.settings.searchParams || "";
        this.http.authToken && (fZ._authToken = this.http.authToken);
        for (const pZ in fZ) fZ.hasOwnProperty(pZ) && (aZ += (aZ ? "&" : "") + `${pZ}=${fZ[pZ]}`);
        "h3" === QZ && (QZ = "http");
        let sZ = this.settings.secure ? `${QZ}s://` : `${QZ}://`;
        ZZ.publicAddress ? sZ += `${ZZ.publicAddress}` : sZ += `${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}`;
        const GZ = `${sZ}/${ZZ.processId}/${ZZ.roomId}?${aZ}`;
        return this.urlBuilder ? this.urlBuilder(new URL(GZ)) : GZ
      }
      getHttpEndpoint() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
        const fZ = ZZ.startsWith("/") ? ZZ : `/${ZZ}`;
        let QZ = `${this.settings.secure?"https":"http"}://${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}${fZ}`;
        return this.settings.searchParams && (QZ += `?${this.settings.searchParams}`), this.urlBuilder ? this.urlBuilder(new URL(QZ)) : QZ
      }
      getEndpointPort() {
        return 80 !== this.settings.port && 443 !== this.settings.port ? `:${this.settings.port}` : ""
      }
    }
    CZ.VERSION = "0.16.22", fZ.Client = CZ, fZ.MatchMakeError = gZ
  },
  13860: (ZZ, fZ, QZ) => {
    var aZ = QZ(13868),
      sZ = QZ(13877);
    fZ.Connection = class {
      constructor(ZZ) {
        if (this.events = {}, "h3" === ZZ) this.transport = new aZ.H3TransportTransport(this.events);
        else this.transport = new sZ.WebSocketTransport(this.events)
      }
      connect(ZZ, fZ) {
        this.transport.connect.call(this.transport, ZZ, fZ)
      }
      send(ZZ) {
        this.transport.send(ZZ)
      }
      sendUnreliable(ZZ) {
        this.transport.sendUnreliable(ZZ)
      }
      close(ZZ, fZ) {
        this.transport.close(ZZ, fZ)
      }
      get isOpen() {
        return this.transport.isOpen
      }
    }
  },
  13926: (ZZ, fZ, QZ) => {
    var aZ = QZ(13849);

    function sZ(ZZ) {
      var fZ = Object.create(null);
      return ZZ && Object.keys(ZZ).forEach((function(QZ) {
        if ("default" !== QZ) {
          var aZ = Object.getOwnPropertyDescriptor(ZZ, QZ);
          Object.defineProperty(fZ, QZ, aZ.get ? aZ : {
            enumerable: !0,
            get: function() {
              return ZZ[QZ]
            }
          })
        }
      })), fZ.default = ZZ, Object.freeze(fZ)
    }
    var GZ = sZ(QZ(13932));
    fZ.HTTP = class {
      constructor(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.client = ZZ, this.headers = fZ
      }
      get(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("get", ZZ, fZ)
      }
      post(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("post", ZZ, fZ)
      }
      del(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("del", ZZ, fZ)
      }
      put(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("put", ZZ, fZ)
      }
      request(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        return GZ[ZZ](this.client.getHttpEndpoint(fZ), this.getOptions(QZ)).catch((ZZ => {
          var fZ;
          if (ZZ.aborted) throw new aZ.AbortError("Request aborted");
          const QZ = ZZ.statusCode,
            sZ = (null === (fZ = ZZ.data) || void 0 === fZ ? void 0 : fZ.error) || ZZ.statusMessage || ZZ.message;
          if (!QZ && !sZ) throw ZZ;
          throw new aZ.ServerError(QZ, sZ)
        }))
      }
      getOptions(ZZ) {
        return ZZ.headers = Object.assign({}, this.headers, ZZ.headers), this.authToken && (ZZ.headers.Authorization = `Bearer ${this.authToken}`), "undefined" !== typeof cc && cc.sys && cc.sys.isNative || (ZZ.withCredentials = !0), ZZ
      }
    }
  },
  13890: (ZZ, fZ) => {
    var QZ, aZ;
    fZ.Protocol = void 0, (QZ = fZ.Protocol || (fZ.Protocol = {}))[QZ.HANDSHAKE = 9] = "HANDSHAKE", QZ[QZ.JOIN_ROOM = 10] = "JOIN_ROOM", QZ[QZ.ERROR = 11] = "ERROR", QZ[QZ.LEAVE_ROOM = 12] = "LEAVE_ROOM", QZ[QZ.ROOM_DATA = 13] = "ROOM_DATA", QZ[QZ.ROOM_STATE = 14] = "ROOM_STATE", QZ[QZ.ROOM_STATE_PATCH = 15] = "ROOM_STATE_PATCH", QZ[QZ.ROOM_DATA_SCHEMA = 16] = "ROOM_DATA_SCHEMA", QZ[QZ.ROOM_DATA_BYTES = 17] = "ROOM_DATA_BYTES", fZ.ErrorCode = void 0, (aZ = fZ.ErrorCode || (fZ.ErrorCode = {}))[aZ.MATCHMAKE_NO_HANDLER = 4210] = "MATCHMAKE_NO_HANDLER", aZ[aZ.MATCHMAKE_INVALID_CRITERIA = 4211] = "MATCHMAKE_INVALID_CRITERIA", aZ[aZ.MATCHMAKE_INVALID_ROOM_ID = 4212] = "MATCHMAKE_INVALID_ROOM_ID", aZ[aZ.MATCHMAKE_UNHANDLED = 4213] = "MATCHMAKE_UNHANDLED", aZ[aZ.MATCHMAKE_EXPIRED = 4214] = "MATCHMAKE_EXPIRED", aZ[aZ.AUTH_FAILED = 4215] = "AUTH_FAILED", aZ[aZ.APPLICATION_ERROR = 4216] = "APPLICATION_ERROR"
  },
  13854: (ZZ, fZ, QZ) => {
    var aZ = QZ(13860),
      sZ = QZ(13890),
      GZ = QZ(13895),
      pZ = QZ(13901),
      yZ = QZ(13907),
      rZ = QZ(13873),
      NZ = QZ(13911),
      gZ = QZ(13849),
      IZ = QZ(13918);
    class CZ {
      constructor(ZZ, fZ) {
        this.onStateChange = yZ.createSignal(), this.onError = yZ.createSignal(), this.iW = yZ.createSignal(), this.onJoin = yZ.createSignal(), this.hasJoined = !1, this.onMessageHandlers = pZ.createNanoEvents(), this.roomId = null, this.name = ZZ, this.packr = new IZ.Packr, this.packr.encode(void 0), fZ && (this.KJ = new(GZ.getSerializer("schema")), this.rootSchema = fZ, this.KJ.state = new fZ), this.onError(((ZZ, fZ) => {
          var QZ;
          return null === (QZ = console.warn) || void 0 === QZ ? void 0 : QZ.call(console, `colyseus.js - onError => (${ZZ}) ${fZ}`)
        })), this.iW((() => this.UC()))
      }
      connect(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this,
          sZ = arguments.length > 3 ? arguments[3] : void 0,
          GZ = arguments.length > 4 ? arguments[4] : void 0;
        const pZ = new aZ.Connection(sZ.protocol);
        if (QZ.connection = pZ, pZ.events.onmessage = CZ.prototype.onMessageCallback.bind(QZ), pZ.events.onclose = function(ZZ) {
            var aZ;
            if (!QZ.hasJoined) return null === (aZ = console.warn) || void 0 === aZ || aZ.call(console, `Room connection was closed unexpectedly (${ZZ.code}): ${ZZ.reason}`), void QZ.onError.invoke(ZZ.code, ZZ.reason);
            ZZ.code === gZ.CloseCode.DEVMODE_RESTART && fZ ? fZ() : (QZ.iW.invoke(ZZ.code, ZZ.reason), QZ.destroy())
          }, pZ.events.onerror = function(ZZ) {
            var fZ;
            null === (fZ = console.warn) || void 0 === fZ || fZ.call(console, `Room, onError (${ZZ.code}): ${ZZ.reason}`), QZ.onError.invoke(ZZ.code, ZZ.reason)
          }, "h3" === sZ.protocol) {
          const fZ = new URL(ZZ);
          pZ.connect(fZ.origin, sZ)
        } else pZ.connect(ZZ, GZ)
      }
      leave() {
        let ZZ = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return new Promise((fZ => {
          this.iW((ZZ => fZ(ZZ))), this.connection ? ZZ ? (this.packr.buffer[0] = sZ.Protocol.LEAVE_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))) : this.connection.close() : this.iW.invoke(gZ.CloseCode.CONSENTED)
        }))
      }
      HC(ZZ, fZ) {
        return this.onMessageHandlers.on(this.getMessageHandlerKey(ZZ), fZ)
      }
      send(ZZ, fZ) {
        const QZ = {
          offset: 1
        };
        this.packr.buffer[0] = sZ.Protocol.ROOM_DATA, "string" === typeof ZZ ? rZ.encode.string(this.packr.buffer, ZZ, QZ) : rZ.encode.number(this.packr.buffer, ZZ, QZ), this.packr.position = 0;
        const aZ = void 0 !== fZ ? this.packr.pack(fZ, 2048 + QZ.offset) : this.packr.buffer.subarray(0, QZ.offset);
        this.connection.send(aZ)
      }
      sendUnreliable(ZZ, fZ) {
        const QZ = {
          offset: 1
        };
        this.packr.buffer[0] = sZ.Protocol.ROOM_DATA, "string" === typeof ZZ ? rZ.encode.string(this.packr.buffer, ZZ, QZ) : rZ.encode.number(this.packr.buffer, ZZ, QZ), this.packr.position = 0;
        const aZ = void 0 !== fZ ? this.packr.pack(fZ, 2048 + QZ.offset) : this.packr.buffer.subarray(0, QZ.offset);
        this.connection.sendUnreliable(aZ)
      }
      YM(ZZ, fZ) {
        const QZ = {
          offset: 1
        };
        if (this.packr.buffer[0] = sZ.Protocol.ROOM_DATA_BYTES, "string" === typeof ZZ ? rZ.encode.string(this.packr.buffer, ZZ, QZ) : rZ.encode.number(this.packr.buffer, ZZ, QZ), fZ.byteLength + QZ.offset > this.packr.buffer.byteLength) {
          const ZZ = new Uint8Array(QZ.offset + fZ.byteLength);
          ZZ.set(this.packr.buffer), this.packr.useBuffer(ZZ)
        }
        this.packr.buffer.set(fZ, QZ.offset), this.connection.send(this.packr.buffer.subarray(0, QZ.offset + fZ.byteLength))
      }
      get state() {
        return this.KJ.getState()
      }
      UC() {
        this.onJoin.clear(), this.onStateChange.clear(), this.onError.clear(), this.iW.clear(), this.onMessageHandlers.events = {}, this.KJ instanceof NZ.Rk && (this.KJ.sC.root.callbacks = {})
      }
      onMessageCallback(ZZ) {
        const fZ = new Uint8Array(ZZ.data),
          QZ = {
            offset: 1
          },
          aZ = fZ[0];
        if (aZ === sZ.Protocol.JOIN_ROOM) {
          const ZZ = rZ.decode.utf8Read(fZ, QZ, fZ[QZ.offset++]);
          if (this.serializerId = rZ.decode.utf8Read(fZ, QZ, fZ[QZ.offset++]), !this.KJ) {
            const ZZ = GZ.getSerializer(this.serializerId);
            this.KJ = new ZZ
          }
          fZ.byteLength > QZ.offset && this.KJ.handshake && this.KJ.handshake(fZ, QZ), this.reconnectionToken = `${this.roomId}:${ZZ}`, this.hasJoined = !0, this.onJoin.invoke(), this.packr.buffer[0] = sZ.Protocol.JOIN_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))
        } else if (aZ === sZ.Protocol.ERROR) {
          const ZZ = rZ.decode.number(fZ, QZ),
            aZ = rZ.decode.string(fZ, QZ);
          this.onError.invoke(ZZ, aZ)
        } else if (aZ === sZ.Protocol.LEAVE_ROOM) this.leave();
        else if (aZ === sZ.Protocol.ROOM_STATE) this.KJ.setState(fZ, QZ), this.onStateChange.invoke(this.KJ.getState());
        else if (aZ === sZ.Protocol.ROOM_STATE_PATCH) this.KJ.patch(fZ, QZ), this.onStateChange.invoke(this.KJ.getState());
        else if (aZ === sZ.Protocol.ROOM_DATA) {
          const ZZ = rZ.decode.stringCheck(fZ, QZ) ? rZ.decode.string(fZ, QZ) : rZ.decode.number(fZ, QZ),
            aZ = fZ.byteLength > QZ.offset ? IZ.unpack(fZ, {
              start: QZ.offset
            }) : void 0;
          this.dispatchMessage(ZZ, aZ)
        } else if (aZ === sZ.Protocol.ROOM_DATA_BYTES) {
          const ZZ = rZ.decode.stringCheck(fZ, QZ) ? rZ.decode.string(fZ, QZ) : rZ.decode.number(fZ, QZ);
          this.dispatchMessage(ZZ, fZ.subarray(QZ.offset))
        }
      }
      dispatchMessage(ZZ, fZ) {
        var QZ;
        const aZ = this.getMessageHandlerKey(ZZ);
        this.onMessageHandlers.events[aZ] ? this.onMessageHandlers.emit(aZ, fZ) : this.onMessageHandlers.events["*"] ? this.onMessageHandlers.emit("*", ZZ, fZ) : null === (QZ = console.warn) || void 0 === QZ || QZ.call(console, `colyseus.js: onMessage() not registered for type '${ZZ}'.`)
      }
      destroy() {
        this.KJ && this.KJ.teardown()
      }
      getMessageHandlerKey(ZZ) {
        switch (typeof ZZ) {
          case "string":
            return ZZ;
          case "number":
            return `i${ZZ}`;
          default:
            throw new Error("invalid message type.")
        }
      }
    }
    fZ.nv = CZ
  },
  13945: (ZZ, fZ, QZ) => {
    var aZ = QZ(13847);
    let sZ;

    function GZ() {
      if (!sZ) try {
        sZ = "undefined" !== typeof cc && cc.sys && cc.sys.localStorage ? cc.sys.localStorage : window.localStorage
      } catch (ZZ) {}
      return sZ || "undefined" === typeof globalThis.indexedDB || (sZ = new pZ), sZ || (sZ = {
        cache: {},
        setItem: function(ZZ, fZ) {
          this.cache[ZZ] = fZ
        },
        getItem: function(ZZ) {
          this.cache[ZZ]
        },
        removeItem: function(ZZ) {
          delete this.cache[ZZ]
        }
      }), sZ
    }
    class pZ {
      constructor() {
        this.dbPromise = new Promise((ZZ => {
          const fZ = indexedDB.open("_colyseus_storage", 1);
          fZ.onupgradeneeded = () => fZ.result.createObjectStore("store"), fZ.onsuccess = () => ZZ(fZ.result)
        }))
      }
      tx(ZZ, fZ) {
        return aZ.__awaiter(this, void 0, void 0, (function*() {
          const QZ = (yield this.dbPromise).transaction("store", ZZ).objectStore("store");
          return fZ(QZ)
        }))
      }
      setItem(ZZ, fZ) {
        return this.tx("readwrite", (QZ => QZ.put(fZ, ZZ))).then()
      }
      getItem(ZZ) {
        return aZ.__awaiter(this, void 0, void 0, (function*() {
          const fZ = yield this.tx("readonly", (fZ => fZ.get(ZZ)));
          return new Promise((ZZ => {
            fZ.onsuccess = () => ZZ(fZ.result)
          }))
        }))
      }
      removeItem(ZZ) {
        return this.tx("readwrite", (fZ => fZ.delete(ZZ))).then()
      }
    }
    fZ.getItem = function(ZZ, fZ) {
      const QZ = GZ().getItem(ZZ);
      "undefined" !== typeof Promise && QZ instanceof Promise ? QZ.then((ZZ => fZ(ZZ))) : fZ(QZ)
    }, fZ.removeItem = function(ZZ) {
      GZ().removeItem(ZZ)
    }, fZ.setItem = function(ZZ, fZ) {
      GZ().setItem(ZZ, fZ)
    }
  },
  13901: (ZZ, fZ) => {
    fZ.createNanoEvents = () => ({
      emit(ZZ) {
        let fZ = this.events[ZZ] || [];
        for (var QZ = arguments.length, aZ = new Array(QZ > 1 ? QZ - 1 : 0), sZ = 1; sZ < QZ; sZ++) aZ[sZ - 1] = arguments[sZ];
        for (let GZ = 0, pZ = fZ.length; GZ < pZ; GZ++) fZ[GZ](...aZ)
      },
      events: {},
      on(ZZ, fZ) {
        var QZ;
        return (null === (QZ = this.events[ZZ]) || void 0 === QZ ? void 0 : QZ.push(fZ)) || (this.events[ZZ] = [fZ]), () => {
          var QZ;
          this.events[ZZ] = null === (QZ = this.events[ZZ]) || void 0 === QZ ? void 0 : QZ.filter((ZZ => fZ !== ZZ))
        }
      }
    })
  },
  13907: (ZZ, fZ) => {
    class QZ {
      constructor() {
        this.handlers = []
      }
      register(ZZ) {
        return this.handlers.push(ZZ), this
      }
      invoke() {
        for (var ZZ = arguments.length, fZ = new Array(ZZ), QZ = 0; QZ < ZZ; QZ++) fZ[QZ] = arguments[QZ];
        this.handlers.forEach((ZZ => ZZ.apply(this, fZ)))
      }
      invokeAsync() {
        for (var ZZ = arguments.length, fZ = new Array(ZZ), QZ = 0; QZ < ZZ; QZ++) fZ[QZ] = arguments[QZ];
        return Promise.all(this.handlers.map((ZZ => ZZ.apply(this, fZ))))
      }
      remove(ZZ) {
        const fZ = this.handlers.indexOf(ZZ);
        this.handlers[fZ] = this.handlers[this.handlers.length - 1], this.handlers.pop()
      }
      clear() {
        this.handlers = []
      }
    }
    fZ.EventEmitter = QZ, fZ.createSignal = function() {
      const ZZ = new QZ;

      function fZ(fZ) {
        return ZZ.register(fZ, null === this)
      }
      return fZ.once = fZ => {
        const QZ = function() {
          for (var aZ = arguments.length, sZ = new Array(aZ), GZ = 0; GZ < aZ; GZ++) sZ[GZ] = arguments[GZ];
          fZ.apply(this, sZ), ZZ.remove(QZ)
        };
        ZZ.register(QZ)
      }, fZ.remove = fZ => ZZ.remove(fZ), fZ.invoke = function() {
        return ZZ.invoke(...arguments)
      }, fZ.invokeAsync = function() {
        return ZZ.invokeAsync(...arguments)
      }, fZ.clear = () => ZZ.clear(), fZ
    }
  },
  13849: (ZZ, fZ) => {
    var QZ;
    fZ.CloseCode = void 0, (QZ = fZ.CloseCode || (fZ.CloseCode = {}))[QZ.CONSENTED = 4e3] = "CONSENTED", QZ[QZ.DEVMODE_RESTART = 4010] = "DEVMODE_RESTART";
    class aZ extends Error {
      constructor(ZZ, fZ) {
        super(fZ), this.name = "ServerError", this.code = ZZ
      }
    }
    class sZ extends Error {
      constructor(ZZ) {
        super(ZZ), this.name = "AbortError"
      }
    }
    fZ.AbortError = sZ, fZ.ServerError = aZ
  },
  13831: (ZZ, fZ, QZ) => {
    QZ(13836);
    var aZ = QZ(13839),
      sZ = QZ(13890),
      GZ = QZ(13854),
      pZ = QZ(13938),
      yZ = QZ(13849),
      rZ = QZ(13911),
      NZ = QZ(13953),
      gZ = QZ(13895);
    gZ.registerSerializer("schema", rZ.Rk), gZ.registerSerializer("none", NZ.NoneSerializer), fZ.Client = aZ.Client, fZ.MatchMakeError = aZ.MatchMakeError, Object.defineProperty(fZ, "ErrorCode", {
      enumerable: !0,
      get: function() {
        return sZ.ErrorCode
      }
    }), Object.defineProperty(fZ, "Protocol", {
      enumerable: !0,
      get: function() {
        return sZ.Protocol
      }
    }), fZ.nv = GZ.nv, fZ.Auth = pZ.Auth, fZ.ServerError = yZ.ServerError, fZ.Rk = rZ.Rk, fZ.getStateCallbacks = rZ.getStateCallbacks, fZ.registerSerializer = gZ.registerSerializer
  },
  13836: () => {
    ArrayBuffer.isView || (ArrayBuffer.isView = ZZ => null !== ZZ && "object" === typeof ZZ && ZZ.buffer instanceof ArrayBuffer), "undefined" === typeof globalThis && "undefined" !== typeof window && (window.globalThis = window), "undefined" === typeof FormData && (globalThis.FormData = class {})
  },
  13953: (ZZ, fZ) => {
    fZ.NoneSerializer = class {
      setState(ZZ) {}
      getState() {
        return null
      }
      patch(ZZ) {}
      teardown() {}
      handshake(ZZ) {}
    }
  },
  13911: (ZZ, fZ, QZ) => {
    var aZ = QZ(13873);
    fZ.Rk = class {
      setState(ZZ, fZ) {
        this.sC.decode(ZZ, fZ)
      }
      getState() {
        return this.state
      }
      patch(ZZ, fZ) {
        return this.sC.decode(ZZ, fZ)
      }
      teardown() {
        this.sC.root.clearRefs()
      }
      handshake(ZZ, fZ) {
        this.state ? (aZ.Reflection.decode(ZZ, fZ), this.sC = new aZ.Decoder(this.state)) : (this.sC = aZ.Reflection.decode(ZZ, fZ), this.state = this.sC.state)
      }
    }, fZ.getStateCallbacks = function(ZZ) {
      try {
        return aZ.getDecoderStateCallbacks(ZZ.KJ.sC)
      } catch (fZ) {
        return
      }
    }
  },
  13895: (ZZ, fZ) => {
    const QZ = {};
    fZ.getSerializer = function(ZZ) {
      const fZ = QZ[ZZ];
      if (!fZ) throw new Error("missing serializer: " + ZZ);
      return fZ
    }, fZ.registerSerializer = function(ZZ, fZ) {
      QZ[ZZ] = fZ
    }
  },
  13868: (ZZ, fZ, QZ) => {
    var aZ = QZ(13847),
      sZ = QZ(13873);
    fZ.H3TransportTransport = class {
      constructor(ZZ) {
        this.events = ZZ, this.isOpen = !1, this.lengthPrefixBuffer = new Uint8Array(9)
      }
      connect(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const QZ = fZ.fingerprint && {
          serverCertificateHashes: [{
            algorithm: "sha-256",
            value: new Uint8Array(fZ.fingerprint).buffer
          }]
        } || void 0;
        this.wt = new WebTransport(ZZ, QZ), this.wt.ready.then((ZZ => {
          console.log("WebTransport ready!", ZZ), this.isOpen = !0, this.unreliableReader = this.wt.datagrams.readable.getReader(), this.unreliableWriter = this.wt.datagrams.writable.getWriter();
          this.wt.incomingBidirectionalStreams.getReader().read().then((ZZ => {
            this.reader = ZZ.value.readable.getReader(), this.writer = ZZ.value.writable.getWriter(), this.sendSeatReservation(fZ.room.roomId, fZ.sessionId, fZ.reconnectionToken), this.readIncomingData(), this.readIncomingUnreliableData()
          })).catch((ZZ => {
            console.error("failed to read incoming stream", ZZ), console.error("TODO: close the connection")
          }))
        })).catch((ZZ => {
          console.log("WebTransport not ready!", ZZ), this._close()
        })), this.wt.closed.then((ZZ => {
          console.log("WebTransport closed w/ success", ZZ), this.events.onclose({
            code: ZZ.closeCode,
            reason: ZZ.reason
          })
        })).catch((ZZ => {
          console.log("WebTransport closed w/ error", ZZ), this.events.onerror(ZZ), this.events.onclose({
            code: ZZ.closeCode,
            reason: ZZ.reason
          })
        })).finally((() => {
          this._close()
        }))
      }
      send(ZZ) {
        const fZ = sZ.encode.number(this.lengthPrefixBuffer, ZZ.length, {
            offset: 0
          }),
          QZ = new Uint8Array(fZ + ZZ.length);
        QZ.set(this.lengthPrefixBuffer.subarray(0, fZ), 0), QZ.set(ZZ, fZ), this.writer.write(QZ)
      }
      sendUnreliable(ZZ) {
        const fZ = sZ.encode.number(this.lengthPrefixBuffer, ZZ.length, {
            offset: 0
          }),
          QZ = new Uint8Array(fZ + ZZ.length);
        QZ.set(this.lengthPrefixBuffer.subarray(0, fZ), 0), QZ.set(ZZ, fZ), this.unreliableWriter.write(QZ)
      }
      close(ZZ, fZ) {
        try {
          this.wt.close({
            closeCode: ZZ,
            reason: fZ
          })
        } catch (QZ) {
          console.error(QZ)
        }
      }
      readIncomingData() {
        return aZ.__awaiter(this, void 0, void 0, (function*() {
          let ZZ;
          for (; this.isOpen;) {
            try {
              ZZ = yield this.reader.read();
              const fZ = ZZ.value,
                QZ = {
                  offset: 0
                };
              do {
                const ZZ = sZ.decode.number(fZ, QZ);
                this.events.onmessage({
                  data: fZ.subarray(QZ.offset, QZ.offset + ZZ)
                }), QZ.offset += ZZ
              } while (QZ.offset < fZ.length)
            } catch (fZ) {
              -1 === fZ.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", fZ);
              break
            }
            if (ZZ.done) break
          }
        }))
      }
      readIncomingUnreliableData() {
        return aZ.__awaiter(this, void 0, void 0, (function*() {
          let ZZ;
          for (; this.isOpen;) {
            try {
              ZZ = yield this.unreliableReader.read();
              const fZ = ZZ.value,
                QZ = {
                  offset: 0
                };
              do {
                const ZZ = sZ.decode.number(fZ, QZ);
                this.events.onmessage({
                  data: fZ.subarray(QZ.offset, QZ.offset + ZZ)
                }), QZ.offset += ZZ
              } while (QZ.offset < fZ.length)
            } catch (fZ) {
              -1 === fZ.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", fZ);
              break
            }
            if (ZZ.done) break
          }
        }))
      }
      sendSeatReservation(ZZ, fZ, QZ) {
        const aZ = {
            offset: 0
          },
          GZ = [];
        sZ.encode.string(GZ, ZZ, aZ), sZ.encode.string(GZ, fZ, aZ), QZ && sZ.encode.string(GZ, QZ, aZ), this.writer.write(new Uint8Array(GZ).buffer)
      }
      _close() {
        this.isOpen = !1
      }
    }
  },
  13877: (ZZ, fZ, QZ) => {
    var aZ = QZ(13886);
    const sZ = globalThis.WebSocket || aZ;
    fZ.WebSocketTransport = class {
      constructor(ZZ) {
        this.events = ZZ
      }
      send(ZZ) {
        this.ws.send(ZZ)
      }
      sendUnreliable(ZZ) {
        console.warn("colyseus.js: The WebSocket transport does not support unreliable messages")
      }
      connect(ZZ, fZ) {
        try {
          this.ws = new sZ(ZZ, {
            headers: fZ,
            protocols: this.protocols
          })
        } catch (QZ) {
          this.ws = new sZ(ZZ, this.protocols)
        }
        this.ws.binaryType = "arraybuffer", this.ws.onopen = this.events.onopen, this.ws.onmessage = this.events.onmessage, this.ws.onclose = this.events.onclose, this.ws.onerror = this.events.onerror
      }
      close(ZZ, fZ) {
        this.ws.close(ZZ, fZ)
      }
      get isOpen() {
        return this.ws.readyState === sZ.OPEN
      }
    }
  },
  13886: ZZ => {
    ZZ.exports = function() {
      throw new Error("ws does not work in the browser. Browser clients must use the native WebSocket object")
    }
  },
  13932: (ZZ, fZ, QZ) => {
    function aZ(ZZ, fZ) {
      fZ.headers = ZZ.headers || {}, fZ.statusMessage = ZZ.statusText, fZ.statusCode = ZZ.status, fZ.data = ZZ.response
    }

    function sZ(ZZ, fZ, QZ) {
      return new Promise((function(sZ, GZ) {
        QZ = QZ || {};
        var pZ, yZ, rZ, NZ = new XMLHttpRequest,
          gZ = QZ.body,
          IZ = QZ.headers || {};
        for (pZ in QZ.timeout && (NZ.timeout = QZ.timeout), NZ.ontimeout = NZ.onerror = function(ZZ) {
            ZZ.timeout = "timeout" == ZZ.type, GZ(ZZ)
          }, NZ.onabort = function(ZZ) {
            ZZ.aborted = !0, GZ(ZZ)
          }, NZ.open(ZZ, fZ.href || fZ), NZ.onload = function() {
            for (rZ = NZ.getAllResponseHeaders().trim().split(/[\r\n]+/), aZ(NZ, NZ); yZ = rZ.shift();) yZ = yZ.split(": "), NZ.headers[yZ.shift().toLowerCase()] = yZ.join(": ");
            if ((yZ = NZ.headers["content-type"]) && ~yZ.indexOf("application/json")) try {
              NZ.data = JSON.parse(NZ.data, QZ.reviver)
            } catch (ZZ) {
              return aZ(NZ, ZZ), GZ(ZZ)
            }(NZ.status >= 400 ? GZ : sZ)(NZ)
          }, typeof FormData < "u" && gZ instanceof FormData || gZ && "object" == typeof gZ && (IZ["content-type"] = "application/json", gZ = JSON.stringify(gZ)), NZ.withCredentials = !!QZ.withCredentials, IZ) NZ.setRequestHeader(pZ, IZ[pZ]);
        NZ.send(gZ), QZ.signal && QZ.signal.addEventListener("abort", (function() {
          NZ.abort()
        }))
      }))
    }
    QZ.r(fZ), QZ.d(fZ, {
      del: () => rZ,
      get: () => GZ,
      patch: () => yZ,
      post: () => pZ,
      put: () => NZ,
      send: () => sZ
    });
    var GZ = sZ.bind(sZ, "GET"),
      pZ = sZ.bind(sZ, "POST"),
      yZ = sZ.bind(sZ, "PATCH"),
      rZ = sZ.bind(sZ, "DELETE"),
      NZ = sZ.bind(sZ, "PUT")
  },
  13918: (ZZ, fZ, QZ) => {
    var aZ, sZ, GZ;
    QZ.r(fZ), QZ.d(fZ, {
      ALWAYS: () => lf,
      C1: () => JZ,
      DECIMAL_FIT: () => wf,
      DECIMAL_ROUND: () => xf,
      Decoder: () => rf,
      Encoder: () => Rf,
      FLOAT32_OPTIONS: () => Kf,
      NEVER: () => mf,
      Packr: () => Hf,
      RESERVE_START_SPACE: () => ZQ,
      RESET_BUFFER_MODE: () => Bf,
      REUSE_BUFFER_MODE: () => jf,
      Unpackr: () => LZ,
      addExtension: () => Df,
      clearSource: () => pf,
      decode: () => Cf,
      decodeIter: () => fQ,
      encode: () => Tf,
      encodeIter: () => QQ,
      isNativeAccelerationEnabled: () => VZ,
      mapsAsObjects: () => sQ,
      pack: () => Ff,
      roundFloat32: () => of,
      unpack: () => gf,
      unpackMultiple: () => If,
      useRecords: () => aQ
    });
    try {
      aZ = new TextDecoder
    } catch (GQ) {}
    var pZ = 0;
    const yZ = [];
    var rZ, NZ, gZ, IZ, CZ, KZ = yZ,
      vZ = 0,
      uZ = {},
      qZ = 0,
      zZ = 0,
      hZ = [],
      oZ = {
        useRecords: !1,
        mapsAsObjects: !0
      };
    class nZ {}
    const JZ = new nZ;
    JZ.name = "MessagePack 0xC1";
    var cZ, bZ, AZ, WZ = !1,
      SZ = 2;
    try {
      new Function("")
    } catch (GQ) {
      SZ = 1 / 0
    }
    class LZ {
      constructor(ZZ) {
        ZZ && (!1 === ZZ.useRecords && void 0 === ZZ.mapsAsObjects && (ZZ.mapsAsObjects = !0), ZZ.sequential && !1 !== ZZ.trusted && (ZZ.trusted = !0, ZZ.structures || 0 == ZZ.useRecords || (ZZ.structures = [], ZZ.maxSharedStructures || (ZZ.maxSharedStructures = 0))), ZZ.structures ? ZZ.structures.sharedLength = ZZ.structures.length : ZZ.getStructures && ((ZZ.structures = []).uninitialized = !0, ZZ.structures.sharedLength = 0), ZZ.int64AsNumber && (ZZ.int64AsType = "number")), Object.assign(this, ZZ)
      }
      unpack(ZZ, fZ) {
        if (sZ) return Gf((() => (pf(), this ? this.unpack(ZZ, fZ) : LZ.prototype.unpack.call(oZ, ZZ, fZ))));
        ZZ.buffer || ZZ.constructor !== ArrayBuffer || (ZZ = "undefined" !== typeof Buffer ? Buffer.from(ZZ) : new Uint8Array(ZZ)), "object" === typeof fZ ? (GZ = fZ.end || ZZ.length, pZ = fZ.start || 0) : (pZ = 0, GZ = fZ > -1 ? fZ : ZZ.length), vZ = 0, zZ = 0, NZ = null, KZ = yZ, gZ = null, sZ = ZZ;
        try {
          CZ = ZZ.dataView || (ZZ.dataView = new DataView(ZZ.buffer, ZZ.byteOffset, ZZ.byteLength))
        } catch (GQ) {
          if (sZ = null, ZZ instanceof Uint8Array) throw GQ;
          throw new Error("Source must be a Uint8Array or Buffer but was a " + (ZZ && "object" == typeof ZZ ? ZZ.constructor.name : typeof ZZ))
        }
        if (this instanceof LZ) {
          if (uZ = this, this.structures) return rZ = this.structures, eZ(fZ);
          (!rZ || rZ.length > 0) && (rZ = [])
        } else uZ = oZ, (!rZ || rZ.length > 0) && (rZ = []);
        return eZ(fZ)
      }
      unpackMultiple(ZZ, fZ) {
        let QZ, aZ = 0;
        try {
          WZ = !0;
          let sZ = ZZ.length,
            GZ = this ? this.unpack(ZZ, sZ) : Nf.unpack(ZZ, sZ);
          if (!fZ) {
            for (QZ = [GZ]; pZ < sZ;) aZ = pZ, QZ.push(eZ());
            return QZ
          }
          if (!1 === fZ(GZ, aZ, pZ)) return;
          for (; pZ < sZ;)
            if (aZ = pZ, !1 === fZ(eZ(), aZ, pZ)) return
        } catch (GQ) {
          throw GQ.lastPosition = aZ, GQ.values = QZ, GQ
        } finally {
          WZ = !1, pf()
        }
      }
      _mergeStructures(ZZ, fZ) {
        bZ && (ZZ = bZ.call(this, ZZ)), ZZ = ZZ || [], Object.isFrozen(ZZ) && (ZZ = ZZ.map((ZZ => ZZ.slice(0))));
        for (let QZ = 0, aZ = ZZ.length; QZ < aZ; QZ++) {
          let fZ = ZZ[QZ];
          fZ && (fZ.isShared = !0, QZ >= 32 && (fZ.highByte = QZ - 32 >> 5))
        }
        ZZ.sharedLength = ZZ.length;
        for (let QZ in fZ || [])
          if (QZ >= 0) {
            let aZ = ZZ[QZ],
              sZ = fZ[QZ];
            sZ && (aZ && ((ZZ.restoreStructures || (ZZ.restoreStructures = []))[QZ] = aZ), ZZ[QZ] = sZ)
          } return this.structures = ZZ
      }
      decode(ZZ, fZ) {
        return this.unpack(ZZ, fZ)
      }
    }

    function eZ(ZZ) {
      try {
        if (!uZ.trusted && !WZ) {
          let ZZ = rZ.sharedLength || 0;
          ZZ < rZ.length && (rZ.length = ZZ)
        }
        let fZ;
        if (uZ.randomAccessStructure && sZ[pZ] < 64 && sZ[pZ] >= 32 && cZ ? (fZ = cZ(sZ, pZ, GZ, uZ), sZ = null, ZZ && ZZ.lazy || !fZ || (fZ = fZ.toJSON()), pZ = GZ) : fZ = XZ(), gZ && (pZ = gZ.postBundlePosition, gZ = null), WZ && (rZ.restoreStructures = null), pZ == GZ) rZ && rZ.restoreStructures && MZ(), rZ = null, sZ = null, IZ && (IZ = null);
        else {
          if (pZ > GZ) throw new Error("Unexpected end of MessagePack data");
          if (!WZ) {
            let ZZ;
            try {
              ZZ = JSON.stringify(fZ, ((ZZ, fZ) => "bigint" === typeof fZ ? `${fZ}n` : fZ)).slice(0, 100)
            } catch (GQ) {
              ZZ = "(JSON view not available " + GQ + ")"
            }
            throw new Error("Data read, but end of buffer not reached " + ZZ)
          }
        }
        return fZ
      } catch (GQ) {
        throw rZ && rZ.restoreStructures && MZ(), pf(), (GQ instanceof RangeError || GQ.message.startsWith("Unexpected end of buffer") || pZ > GZ) && (GQ.incomplete = !0), GQ
      }
    }

    function MZ() {
      for (let ZZ in rZ.restoreStructures) rZ[ZZ] = rZ.restoreStructures[ZZ];
      rZ.restoreStructures = null
    }

    function XZ() {
      let ZZ = sZ[pZ++];
      if (ZZ < 160) {
        if (ZZ < 128) {
          if (ZZ < 64) return ZZ;
          {
            let fZ = rZ[63 & ZZ] || uZ.getStructures && iZ()[63 & ZZ];
            return fZ ? (fZ.read || (fZ.read = EZ(fZ, 63 & ZZ)), fZ.read()) : ZZ
          }
        }
        if (ZZ < 144) {
          if (ZZ -= 128, uZ.mapsAsObjects) {
            let fZ = {};
            for (let QZ = 0; QZ < ZZ; QZ++) {
              let ZZ = jZ();
              "__proto__" === ZZ && (ZZ = "__proto_"), fZ[ZZ] = XZ()
            }
            return fZ
          } {
            let fZ = new Map;
            for (let QZ = 0; QZ < ZZ; QZ++) fZ.set(XZ(), XZ());
            return fZ
          }
        } {
          ZZ -= 144;
          let fZ = new Array(ZZ);
          for (let QZ = 0; QZ < ZZ; QZ++) fZ[QZ] = XZ();
          return uZ.freezeData ? Object.freeze(fZ) : fZ
        }
      }
      if (ZZ < 192) {
        let fZ = ZZ - 160;
        if (zZ >= pZ) return NZ.slice(pZ - qZ, (pZ += fZ) - qZ);
        if (0 == zZ && GZ < 140) {
          let ZZ = fZ < 16 ? RZ(fZ) : TZ(fZ);
          if (null != ZZ) return ZZ
        }
        return HZ(fZ)
      } {
        let fZ;
        switch (ZZ) {
          case 192:
            return null;
          case 193:
            return gZ ? (fZ = XZ(), fZ > 0 ? gZ[1].slice(gZ.position1, gZ.position1 += fZ) : gZ[0].slice(gZ.position0, gZ.position0 -= fZ)) : JZ;
          case 194:
            return !1;
          case 195:
            return !0;
          case 196:
            if (fZ = sZ[pZ++], void 0 === fZ) throw new Error("Unexpected end of buffer");
            return lZ(fZ);
          case 197:
            return fZ = CZ.getUint16(pZ), pZ += 2, lZ(fZ);
          case 198:
            return fZ = CZ.getUint32(pZ), pZ += 4, lZ(fZ);
          case 199:
            return xZ(sZ[pZ++]);
          case 200:
            return fZ = CZ.getUint16(pZ), pZ += 2, xZ(fZ);
          case 201:
            return fZ = CZ.getUint32(pZ), pZ += 4, xZ(fZ);
          case 202:
            if (fZ = CZ.getFloat32(pZ), uZ.useFloat32 > 2) {
              let ZZ = yf[(127 & sZ[pZ]) << 1 | sZ[pZ + 1] >> 7];
              return pZ += 4, (ZZ * fZ + (fZ > 0 ? .5 : -.5) | 0) / ZZ
            }
            return pZ += 4, fZ;
          case 203:
            return fZ = CZ.getFloat64(pZ), pZ += 8, fZ;
          case 204:
            return sZ[pZ++];
          case 205:
            return fZ = CZ.getUint16(pZ), pZ += 2, fZ;
          case 206:
            return fZ = CZ.getUint32(pZ), pZ += 4, fZ;
          case 207:
            return "number" === uZ.int64AsType ? (fZ = 4294967296 * CZ.getUint32(pZ), fZ += CZ.getUint32(pZ + 4)) : "string" === uZ.int64AsType ? fZ = CZ.getBigUint64(pZ).toString() : "auto" === uZ.int64AsType ? (fZ = CZ.getBigUint64(pZ), fZ <= BigInt(2) << BigInt(52) && (fZ = Number(fZ))) : fZ = CZ.getBigUint64(pZ), pZ += 8, fZ;
          case 208:
            return CZ.getInt8(pZ++);
          case 209:
            return fZ = CZ.getInt16(pZ), pZ += 2, fZ;
          case 210:
            return fZ = CZ.getInt32(pZ), pZ += 4, fZ;
          case 211:
            return "number" === uZ.int64AsType ? (fZ = 4294967296 * CZ.getInt32(pZ), fZ += CZ.getUint32(pZ + 4)) : "string" === uZ.int64AsType ? fZ = CZ.getBigInt64(pZ).toString() : "auto" === uZ.int64AsType ? (fZ = CZ.getBigInt64(pZ), fZ >= BigInt(-2) << BigInt(52) && fZ <= BigInt(2) << BigInt(52) && (fZ = Number(fZ))) : fZ = CZ.getBigInt64(pZ), pZ += 8, fZ;
          case 212:
            if (fZ = sZ[pZ++], 114 == fZ) return Zf(63 & sZ[pZ++]);
            {
              let ZZ = hZ[fZ];
              if (ZZ) return ZZ.read ? (pZ++, ZZ.read(XZ())) : ZZ.noBuffer ? (pZ++, ZZ()) : ZZ(sZ.subarray(pZ, ++pZ));
              throw new Error("Unknown extension " + fZ)
            }
          case 213:
            return fZ = sZ[pZ], 114 == fZ ? (pZ++, Zf(63 & sZ[pZ++], sZ[pZ++])) : xZ(2);
          case 214:
            return xZ(4);
          case 215:
            return xZ(8);
          case 216:
            return xZ(16);
          case 217:
            return fZ = sZ[pZ++], zZ >= pZ ? NZ.slice(pZ - qZ, (pZ += fZ) - qZ) : PZ(fZ);
          case 218:
            return fZ = CZ.getUint16(pZ), zZ >= (pZ += 2) ? NZ.slice(pZ - qZ, (pZ += fZ) - qZ) : UZ(fZ);
          case 219:
            return fZ = CZ.getUint32(pZ), zZ >= (pZ += 4) ? NZ.slice(pZ - qZ, (pZ += fZ) - qZ) : kZ(fZ);
          case 220:
            return fZ = CZ.getUint16(pZ), pZ += 2, YZ(fZ);
          case 221:
            return fZ = CZ.getUint32(pZ), pZ += 4, YZ(fZ);
          case 222:
            return fZ = CZ.getUint16(pZ), pZ += 2, OZ(fZ);
          case 223:
            return fZ = CZ.getUint32(pZ), pZ += 4, OZ(fZ);
          default:
            if (ZZ >= 224) return ZZ - 256;
            if (void 0 === ZZ) {
              let ZZ = new Error("Unexpected end of MessagePack data");
              throw ZZ.incomplete = !0, ZZ
            }
            throw new Error("Unknown MessagePack token " + ZZ)
        }
      }
    }
    const dZ = /^[a-zA-Z_$][a-zA-Z\d_$]*$/;

    function EZ(ZZ, fZ) {
      function QZ() {
        if (QZ.count++ > SZ) {
          let QZ = ZZ.read = new Function("r", "return function(){return " + (uZ.freezeData ? "Object.freeze" : "") + "({" + ZZ.map((ZZ => "__proto__" === ZZ ? "__proto_:r()" : dZ.test(ZZ) ? ZZ + ":r()" : "[" + JSON.stringify(ZZ) + "]:r()")).join(",") + "})}")(XZ);
          return 0 === ZZ.highByte && (ZZ.read = tZ(fZ, ZZ.read)), QZ()
        }
        let aZ = {};
        for (let fZ = 0, QZ = ZZ.length; fZ < QZ; fZ++) {
          let QZ = ZZ[fZ];
          "__proto__" === QZ && (QZ = "__proto_"), aZ[QZ] = XZ()
        }
        return uZ.freezeData ? Object.freeze(aZ) : aZ
      }
      return QZ.count = 0, 0 === ZZ.highByte ? tZ(fZ, QZ) : QZ
    }
    const tZ = (ZZ, fZ) => function() {
      let QZ = sZ[pZ++];
      if (0 === QZ) return fZ();
      let aZ = ZZ < 32 ? -(ZZ + (QZ << 5)) : ZZ + (QZ << 5),
        GZ = rZ[aZ] || iZ()[aZ];
      if (!GZ) throw new Error("Record id is not defined for " + aZ);
      return GZ.read || (GZ.read = EZ(GZ, ZZ)), GZ.read()
    };

    function iZ() {
      let ZZ = Gf((() => (sZ = null, uZ.getStructures())));
      return rZ = uZ._mergeStructures(ZZ, rZ)
    }
    var HZ = DZ,
      PZ = DZ,
      UZ = DZ,
      kZ = DZ;
    let VZ = !1;

    function DZ(ZZ) {
      let fZ;
      if (ZZ < 16 && (fZ = RZ(ZZ))) return fZ;
      if (ZZ > 64 && aZ) return aZ.decode(sZ.subarray(pZ, pZ += ZZ));
      const QZ = pZ + ZZ,
        GZ = [];
      for (fZ = ""; pZ < QZ;) {
        const ZZ = sZ[pZ++];
        if (0 === (128 & ZZ)) GZ.push(ZZ);
        else if (192 === (224 & ZZ)) {
          const fZ = 63 & sZ[pZ++];
          GZ.push((31 & ZZ) << 6 | fZ)
        } else if (224 === (240 & ZZ)) {
          const fZ = 63 & sZ[pZ++],
            QZ = 63 & sZ[pZ++];
          GZ.push((31 & ZZ) << 12 | fZ << 6 | QZ)
        } else if (240 === (248 & ZZ)) {
          let fZ = (7 & ZZ) << 18 | (63 & sZ[pZ++]) << 12 | (63 & sZ[pZ++]) << 6 | 63 & sZ[pZ++];
          fZ > 65535 && (fZ -= 65536, GZ.push(fZ >>> 10 & 1023 | 55296), fZ = 56320 | 1023 & fZ), GZ.push(fZ)
        } else GZ.push(ZZ);
        GZ.length >= 4096 && (fZ += FZ.apply(String, GZ), GZ.length = 0)
      }
      return GZ.length > 0 && (fZ += FZ.apply(String, GZ)), fZ
    }

    function YZ(ZZ) {
      let fZ = new Array(ZZ);
      for (let QZ = 0; QZ < ZZ; QZ++) fZ[QZ] = XZ();
      return uZ.freezeData ? Object.freeze(fZ) : fZ
    }

    function OZ(ZZ) {
      if (uZ.mapsAsObjects) {
        let fZ = {};
        for (let QZ = 0; QZ < ZZ; QZ++) {
          let ZZ = jZ();
          "__proto__" === ZZ && (ZZ = "__proto_"), fZ[ZZ] = XZ()
        }
        return fZ
      } {
        let fZ = new Map;
        for (let QZ = 0; QZ < ZZ; QZ++) fZ.set(XZ(), XZ());
        return fZ
      }
    }
    var FZ = String.fromCharCode;

    function TZ(ZZ) {
      let fZ = pZ,
        QZ = new Array(ZZ);
      for (let aZ = 0; aZ < ZZ; aZ++) {
        const ZZ = sZ[pZ++];
        if ((128 & ZZ) > 0) return void(pZ = fZ);
        QZ[aZ] = ZZ
      }
      return FZ.apply(String, QZ)
    }

    function RZ(ZZ) {
      if (ZZ < 4) {
        if (ZZ < 2) {
          if (0 === ZZ) return "";
          {
            let ZZ = sZ[pZ++];
            return (128 & ZZ) > 1 ? void(pZ -= 1) : FZ(ZZ)
          }
        } {
          let fZ = sZ[pZ++],
            QZ = sZ[pZ++];
          if ((128 & fZ) > 0 || (128 & QZ) > 0) return void(pZ -= 2);
          if (ZZ < 3) return FZ(fZ, QZ);
          let aZ = sZ[pZ++];
          return (128 & aZ) > 0 ? void(pZ -= 3) : FZ(fZ, QZ, aZ)
        }
      } {
        let fZ = sZ[pZ++],
          QZ = sZ[pZ++],
          aZ = sZ[pZ++],
          GZ = sZ[pZ++];
        if ((128 & fZ) > 0 || (128 & QZ) > 0 || (128 & aZ) > 0 || (128 & GZ) > 0) return void(pZ -= 4);
        if (ZZ < 6) {
          if (4 === ZZ) return FZ(fZ, QZ, aZ, GZ);
          {
            let ZZ = sZ[pZ++];
            return (128 & ZZ) > 0 ? void(pZ -= 5) : FZ(fZ, QZ, aZ, GZ, ZZ)
          }
        }
        if (ZZ < 8) {
          let yZ = sZ[pZ++],
            rZ = sZ[pZ++];
          if ((128 & yZ) > 0 || (128 & rZ) > 0) return void(pZ -= 6);
          if (ZZ < 7) return FZ(fZ, QZ, aZ, GZ, yZ, rZ);
          let NZ = sZ[pZ++];
          return (128 & NZ) > 0 ? void(pZ -= 7) : FZ(fZ, QZ, aZ, GZ, yZ, rZ, NZ)
        } {
          let yZ = sZ[pZ++],
            rZ = sZ[pZ++],
            NZ = sZ[pZ++],
            gZ = sZ[pZ++];
          if ((128 & yZ) > 0 || (128 & rZ) > 0 || (128 & NZ) > 0 || (128 & gZ) > 0) return void(pZ -= 8);
          if (ZZ < 10) {
            if (8 === ZZ) return FZ(fZ, QZ, aZ, GZ, yZ, rZ, NZ, gZ);
            {
              let ZZ = sZ[pZ++];
              return (128 & ZZ) > 0 ? void(pZ -= 9) : FZ(fZ, QZ, aZ, GZ, yZ, rZ, NZ, gZ, ZZ)
            }
          }
          if (ZZ < 12) {
            let IZ = sZ[pZ++],
              CZ = sZ[pZ++];
            if ((128 & IZ) > 0 || (128 & CZ) > 0) return void(pZ -= 10);
            if (ZZ < 11) return FZ(fZ, QZ, aZ, GZ, yZ, rZ, NZ, gZ, IZ, CZ);
            let KZ = sZ[pZ++];
            return (128 & KZ) > 0 ? void(pZ -= 11) : FZ(fZ, QZ, aZ, GZ, yZ, rZ, NZ, gZ, IZ, CZ, KZ)
          } {
            let IZ = sZ[pZ++],
              CZ = sZ[pZ++],
              KZ = sZ[pZ++],
              vZ = sZ[pZ++];
            if ((128 & IZ) > 0 || (128 & CZ) > 0 || (128 & KZ) > 0 || (128 & vZ) > 0) return void(pZ -= 12);
            if (ZZ < 14) {
              if (12 === ZZ) return FZ(fZ, QZ, aZ, GZ, yZ, rZ, NZ, gZ, IZ, CZ, KZ, vZ);
              {
                let ZZ = sZ[pZ++];
                return (128 & ZZ) > 0 ? void(pZ -= 13) : FZ(fZ, QZ, aZ, GZ, yZ, rZ, NZ, gZ, IZ, CZ, KZ, vZ, ZZ)
              }
            } {
              let uZ = sZ[pZ++],
                qZ = sZ[pZ++];
              if ((128 & uZ) > 0 || (128 & qZ) > 0) return void(pZ -= 14);
              if (ZZ < 15) return FZ(fZ, QZ, aZ, GZ, yZ, rZ, NZ, gZ, IZ, CZ, KZ, vZ, uZ, qZ);
              let zZ = sZ[pZ++];
              return (128 & zZ) > 0 ? void(pZ -= 15) : FZ(fZ, QZ, aZ, GZ, yZ, rZ, NZ, gZ, IZ, CZ, KZ, vZ, uZ, qZ, zZ)
            }
          }
        }
      }
    }

    function mZ() {
      let ZZ, fZ = sZ[pZ++];
      if (fZ < 192) ZZ = fZ - 160;
      else switch (fZ) {
        case 217:
          ZZ = sZ[pZ++];
          break;
        case 218:
          ZZ = CZ.getUint16(pZ), pZ += 2;
          break;
        case 219:
          ZZ = CZ.getUint32(pZ), pZ += 4;
          break;
        default:
          throw new Error("Expected string")
      }
      return DZ(ZZ)
    }

    function lZ(ZZ) {
      return uZ.copyBuffers ? Uint8Array.prototype.slice.call(sZ, pZ, pZ += ZZ) : sZ.subarray(pZ, pZ += ZZ)
    }

    function xZ(ZZ) {
      let fZ = sZ[pZ++];
      if (hZ[fZ]) {
        let QZ;
        return hZ[fZ](sZ.subarray(pZ, QZ = pZ += ZZ), (ZZ => {
          pZ = ZZ;
          try {
            return XZ()
          } finally {
            pZ = QZ
          }
        }))
      }
      throw new Error("Unknown extension type " + fZ)
    }
    var wZ = new Array(4096);

    function jZ() {
      let ZZ = sZ[pZ++];
      if (!(ZZ >= 160 && ZZ < 192)) return pZ--, BZ(XZ());
      if (ZZ -= 160, zZ >= pZ) return NZ.slice(pZ - qZ, (pZ += ZZ) - qZ);
      if (!(0 == zZ && GZ < 180)) return HZ(ZZ);
      let fZ, QZ = 4095 & (ZZ << 5 ^ (ZZ > 1 ? CZ.getUint16(pZ) : ZZ > 0 ? sZ[pZ] : 0)),
        aZ = wZ[QZ],
        yZ = pZ,
        rZ = pZ + ZZ - 3,
        gZ = 0;
      if (aZ && aZ.bytes == ZZ) {
        for (; yZ < rZ;) {
          if (fZ = CZ.getUint32(yZ), fZ != aZ[gZ++]) {
            yZ = 1879048192;
            break
          }
          yZ += 4
        }
        for (rZ += 3; yZ < rZ;)
          if (fZ = sZ[yZ++], fZ != aZ[gZ++]) {
            yZ = 1879048192;
            break
          } if (yZ === rZ) return pZ = yZ, aZ.string;
        rZ -= 3, yZ = pZ
      }
      for (aZ = [], wZ[QZ] = aZ, aZ.bytes = ZZ; yZ < rZ;) fZ = CZ.getUint32(yZ), aZ.push(fZ), yZ += 4;
      for (rZ += 3; yZ < rZ;) fZ = sZ[yZ++], aZ.push(fZ);
      let IZ = ZZ < 16 ? RZ(ZZ) : TZ(ZZ);
      return aZ.string = null != IZ ? IZ : HZ(ZZ)
    }

    function BZ(ZZ) {
      if ("string" === typeof ZZ) return ZZ;
      if ("number" === typeof ZZ || "boolean" === typeof ZZ || "bigint" === typeof ZZ) return ZZ.toString();
      if (null == ZZ) return ZZ + "";
      if (uZ.allowArraysInMapKeys && Array.isArray(ZZ) && ZZ.flat().every((ZZ => ["string", "number", "boolean", "bigint"].includes(typeof ZZ)))) return ZZ.flat().toString();
      throw new Error("Invalid property type for record: " + typeof ZZ)
    }
    const Zf = (ZZ, fZ) => {
      let QZ = XZ().map(BZ),
        aZ = ZZ;
      void 0 !== fZ && (ZZ = ZZ < 32 ? -((fZ << 5) + ZZ) : (fZ << 5) + ZZ, QZ.highByte = fZ);
      let sZ = rZ[ZZ];
      return sZ && (sZ.isShared || WZ) && ((rZ.restoreStructures || (rZ.restoreStructures = []))[ZZ] = sZ), rZ[ZZ] = QZ, QZ.read = EZ(QZ, aZ), QZ.read()
    };
    hZ[0] = () => {}, hZ[0].noBuffer = !0, hZ[66] = ZZ => {
      let fZ = ZZ.length,
        QZ = BigInt(128 & ZZ[0] ? ZZ[0] - 256 : ZZ[0]);
      for (let aZ = 1; aZ < fZ; aZ++) QZ <<= BigInt(8), QZ += BigInt(ZZ[aZ]);
      return QZ
    };
    let ff = {
      Error: Error,
      TypeError: TypeError,
      ReferenceError: ReferenceError
    };
    hZ[101] = () => {
      let ZZ = XZ();
      return (ff[ZZ[0]] || Error)(ZZ[1], {
        cause: ZZ[2]
      })
    }, hZ[105] = ZZ => {
      if (!1 === uZ.structuredClone) throw new Error("Structured clone extension is disabled");
      let fZ = CZ.getUint32(pZ - 4);
      IZ || (IZ = new Map);
      let QZ, aZ = sZ[pZ];
      QZ = aZ >= 144 && aZ < 160 || 220 == aZ || 221 == aZ ? [] : {};
      let GZ = {
        target: QZ
      };
      IZ.set(fZ, GZ);
      let yZ = XZ();
      return GZ.used ? Object.assign(QZ, yZ) : (GZ.target = yZ, yZ)
    }, hZ[112] = ZZ => {
      if (!1 === uZ.structuredClone) throw new Error("Structured clone extension is disabled");
      let fZ = CZ.getUint32(pZ - 4),
        QZ = IZ.get(fZ);
      return QZ.used = !0, QZ.target
    }, hZ[115] = () => new Set(XZ());
    const Qf = ["Int8", "Uint8", "Uint8Clamped", "Int16", "Uint16", "Int32", "Uint32", "Float32", "Float64", "BigInt64", "BigUint64"].map((ZZ => ZZ + "Array"));
    let af = "object" === typeof globalThis ? globalThis : window;
    hZ[116] = ZZ => {
      let fZ = ZZ[0],
        QZ = Qf[fZ];
      if (!QZ) {
        if (16 === fZ) {
          let fZ = new ArrayBuffer(ZZ.length - 1);
          return new Uint8Array(fZ).set(ZZ.subarray(1)), fZ
        }
        throw new Error("Could not find typed array for code " + fZ)
      }
      return new af[QZ](Uint8Array.prototype.slice.call(ZZ, 1).buffer)
    }, hZ[120] = () => {
      let ZZ = XZ();
      return new RegExp(ZZ[0], ZZ[1])
    };
    const sf = [];

    function Gf(ZZ) {
      AZ && AZ();
      let fZ = GZ,
        QZ = pZ,
        aZ = vZ,
        yZ = qZ,
        hZ = zZ,
        oZ = NZ,
        nZ = KZ,
        JZ = IZ,
        cZ = gZ,
        bZ = new Uint8Array(sZ.slice(0, GZ)),
        SZ = rZ,
        LZ = rZ.slice(0, rZ.length),
        eZ = uZ,
        MZ = WZ,
        XZ = ZZ();
      return GZ = fZ, pZ = QZ, vZ = aZ, qZ = yZ, zZ = hZ, NZ = oZ, KZ = nZ, IZ = JZ, gZ = cZ, sZ = bZ, WZ = MZ, (rZ = SZ).splice(0, rZ.length, ...LZ), uZ = eZ, CZ = new DataView(sZ.buffer, sZ.byteOffset, sZ.byteLength), XZ
    }

    function pf() {
      sZ = null, IZ = null, rZ = null
    }
    hZ[98] = ZZ => {
      let fZ = (ZZ[0] << 24) + (ZZ[1] << 16) + (ZZ[2] << 8) + ZZ[3],
        QZ = pZ;
      return pZ += fZ - ZZ.length, gZ = sf, (gZ = [mZ(), mZ()]).position0 = 0, gZ.position1 = 0, gZ.postBundlePosition = pZ, pZ = QZ, XZ()
    }, hZ[255] = ZZ => 4 == ZZ.length ? new Date(1e3 * (16777216 * ZZ[0] + (ZZ[1] << 16) + (ZZ[2] << 8) + ZZ[3])) : 8 == ZZ.length ? new Date(((ZZ[0] << 22) + (ZZ[1] << 14) + (ZZ[2] << 6) + (ZZ[3] >> 2)) / 1e6 + 1e3 * (4294967296 * (3 & ZZ[3]) + 16777216 * ZZ[4] + (ZZ[5] << 16) + (ZZ[6] << 8) + ZZ[7])) : 12 == ZZ.length ? new Date(((ZZ[0] << 24) + (ZZ[1] << 16) + (ZZ[2] << 8) + ZZ[3]) / 1e6 + 1e3 * ((128 & ZZ[4] ? -281474976710656 : 0) + 1099511627776 * ZZ[6] + 4294967296 * ZZ[7] + 16777216 * ZZ[8] + (ZZ[9] << 16) + (ZZ[10] << 8) + ZZ[11])) : new Date("invalid");
    const yf = new Array(147);
    for (let pQ = 0; pQ < 256; pQ++) yf[pQ] = +("1e" + Math.floor(45.15 - .30103 * pQ));
    const rf = LZ;
    var Nf = new LZ({
      useRecords: !1
    });
    const gf = Nf.unpack,
      If = Nf.unpackMultiple,
      Cf = Nf.unpack,
      Kf = {
        NEVER: 0,
        ALWAYS: 1,
        DECIMAL_ROUND: 3,
        DECIMAL_FIT: 4
      };
    let vf, uf, qf, zf = new Float32Array(1),
      hf = new Uint8Array(zf.buffer, 0, 4);

    function of(ZZ) {
      zf[0] = ZZ;
      let fZ = yf[(127 & hf[3]) << 1 | hf[2] >> 7];
      return (fZ * ZZ + (ZZ > 0 ? .5 : -.5) | 0) / fZ
    }
    try {
      vf = new TextEncoder
    } catch (GQ) {}
    const nf = "undefined" !== typeof Buffer,
      Jf = nf ? function(ZZ) {
        return Buffer.allocUnsafeSlow(ZZ)
      } : Uint8Array,
      bf = nf ? Buffer : Uint8Array,
      Af = nf ? 4294967296 : 2144337920;
    let Wf, Sf, Lf, ef, Mf, Xf = 0,
      df = null;
    const Ef = /[\u0080-\uFFFF]/,
      tf = Symbol("record-id");
    class Hf extends LZ {
      constructor(ZZ) {
        let fZ, QZ, aZ, sZ;
        super(ZZ), this.offset = 0;
        let GZ = bf.prototype.utf8Write ? function(ZZ, fZ) {
            return Wf.utf8Write(ZZ, fZ, Wf.byteLength - fZ)
          } : !(!vf || !vf.encodeInto) && function(ZZ, fZ) {
            return vf.encodeInto(ZZ, Wf.subarray(fZ)).written
          },
          pZ = this;
        ZZ || (ZZ = {});
        let yZ = ZZ && ZZ.sequential,
          rZ = ZZ.structures || ZZ.saveStructures,
          NZ = ZZ.maxSharedStructures;
        if (null == NZ && (NZ = rZ ? 32 : 0), NZ > 8160) throw new Error("Maximum maxSharedStructure is 8160");
        ZZ.structuredClone && void 0 == ZZ.moreTypes && (this.moreTypes = !0);
        let gZ = ZZ.maxOwnStructures;
        null == gZ && (gZ = rZ ? 32 : 64), this.structures || 0 == ZZ.useRecords || (this.structures = []);
        let IZ = NZ > 32 || gZ + NZ > 64,
          CZ = NZ + 64,
          KZ = NZ + gZ + 64;
        if (KZ > 8256) throw new Error("Maximum maxSharedStructure + maxOwnStructure is 8192");
        let vZ = [],
          uZ = 0,
          qZ = 0;
        this.pack = this.encode = function(ZZ, GZ) {
          if (Wf || (Wf = new Jf(8192), Lf = Wf.dataView || (Wf.dataView = new DataView(Wf.buffer, 0, 8192)), Xf = 0), ef = Wf.length - 10, ef - Xf < 2048 ? (Wf = new Jf(Wf.length), Lf = Wf.dataView || (Wf.dataView = new DataView(Wf.buffer, 0, Wf.length)), ef = Wf.length - 10, Xf = 0) : Xf = Xf + 7 & 2147483640, fZ = Xf, GZ & ZQ && (Xf += 255 & GZ), sZ = pZ.structuredClone ? new Map : null, pZ.bundleStrings && "string" !== typeof ZZ ? (df = [], df.size = 1 / 0) : df = null, aZ = pZ.structures, aZ) {
            aZ.uninitialized && (aZ = pZ._mergeStructures(pZ.getStructures()));
            let ZZ = aZ.sharedLength || 0;
            if (ZZ > NZ) throw new Error("Shared structures is larger than maximum shared structures, try increasing maxSharedStructures to " + aZ.sharedLength);
            if (!aZ.transitions) {
              aZ.transitions = Object.create(null);
              for (let fZ = 0; fZ < ZZ; fZ++) {
                let ZZ = aZ[fZ];
                if (!ZZ) continue;
                let QZ, sZ = aZ.transitions;
                for (let fZ = 0, aZ = ZZ.length; fZ < aZ; fZ++) {
                  let aZ = ZZ[fZ];
                  QZ = sZ[aZ], QZ || (QZ = sZ[aZ] = Object.create(null)), sZ = QZ
                }
                sZ[tf] = fZ + 64
              }
              this.lastNamedStructuresLength = ZZ
            }
            yZ || (aZ.nextId = ZZ + 64)
          }
          let rZ;
          QZ && (QZ = !1);
          try {
            pZ.randomAccessStructure && ZZ && ZZ.constructor && ZZ.constructor === Object ? LZ(ZZ) : oZ(ZZ);
            let QZ = df;
            if (df && Vf(fZ, oZ, 0), sZ && sZ.idsToInsert) {
              let ZZ = sZ.idsToInsert.sort(((ZZ, fZ) => ZZ.offset > fZ.offset ? 1 : -1)),
                aZ = ZZ.length,
                GZ = -1;
              for (; QZ && aZ > 0;) {
                let sZ = ZZ[--aZ].offset + fZ;
                sZ < QZ.stringsPosition + fZ && -1 === GZ && (GZ = 0), sZ > QZ.position + fZ ? GZ >= 0 && (GZ += 6) : (GZ >= 0 && (Lf.setUint32(QZ.position + fZ, Lf.getUint32(QZ.position + fZ) + GZ), GZ = -1), QZ = QZ.previous, aZ++)
              }
              GZ >= 0 && QZ && Lf.setUint32(QZ.position + fZ, Lf.getUint32(QZ.position + fZ) + GZ), Xf += 6 * ZZ.length, Xf > ef && AZ(Xf), pZ.offset = Xf;
              let yZ = function(ZZ, fZ) {
                let QZ, aZ = 6 * fZ.length,
                  sZ = ZZ.length - aZ;
                for (; QZ = fZ.pop();) {
                  let fZ = QZ.offset,
                    GZ = QZ.id;
                  ZZ.copyWithin(fZ + aZ, fZ, sZ), aZ -= 6;
                  let pZ = fZ + aZ;
                  ZZ[pZ++] = 214, ZZ[pZ++] = 105, ZZ[pZ++] = GZ >> 24, ZZ[pZ++] = GZ >> 16 & 255, ZZ[pZ++] = GZ >> 8 & 255, ZZ[pZ++] = 255 & GZ, sZ = fZ
                }
                return ZZ
              }(Wf.subarray(fZ, Xf), ZZ);
              return sZ = null, yZ
            }
            return pZ.offset = Xf, GZ & jf ? (Wf.start = fZ, Wf.end = Xf, Wf) : Wf.subarray(fZ, Xf)
          } catch (GQ) {
            throw rZ = GQ, GQ
          } finally {
            if (aZ && (zZ(), QZ && pZ.saveStructures)) {
              let QZ = aZ.sharedLength || 0,
                sZ = Wf.subarray(fZ, Xf),
                yZ = Yf(aZ, pZ);
              if (!rZ) return !1 === pZ.saveStructures(yZ, yZ.isCompatible) ? pZ.pack(ZZ, GZ) : (pZ.lastNamedStructuresLength = QZ, Wf.length > 1073741824 && (Wf = null), sZ)
            }
            Wf.length > 1073741824 && (Wf = null), GZ & Bf && (Xf = fZ)
          }
        };
        const zZ = () => {
            qZ < 10 && qZ++;
            let ZZ = aZ.sharedLength || 0;
            if (aZ.length > ZZ && !yZ && (aZ.length = ZZ), uZ > 1e4) aZ.transitions = null, qZ = 0, uZ = 0, vZ.length > 0 && (vZ = []);
            else if (vZ.length > 0 && !yZ) {
              for (let ZZ = 0, fZ = vZ.length; ZZ < fZ; ZZ++) vZ[ZZ][tf] = 0;
              vZ = []
            }
          },
          hZ = ZZ => {
            var fZ = ZZ.length;
            fZ < 16 ? Wf[Xf++] = 144 | fZ : fZ < 65536 ? (Wf[Xf++] = 220, Wf[Xf++] = fZ >> 8, Wf[Xf++] = 255 & fZ) : (Wf[Xf++] = 221, Lf.setUint32(Xf, fZ), Xf += 4);
            for (let QZ = 0; QZ < fZ; QZ++) oZ(ZZ[QZ])
          },
          oZ = ZZ => {
            Xf > ef && (Wf = AZ(Xf));
            var QZ, aZ = typeof ZZ;
            if ("string" === aZ) {
              let aZ, sZ = ZZ.length;
              if (df && sZ >= 4 && sZ < 4096) {
                if ((df.size += sZ) > 21760) {
                  let ZZ, QZ, aZ = (df[0] ? 3 * df[0].length + df[1].length : 0) + 10;
                  Xf + aZ > ef && (Wf = AZ(Xf + aZ)), df.position ? (QZ = df, Wf[Xf] = 200, Xf += 3, Wf[Xf++] = 98, ZZ = Xf - fZ, Xf += 4, Vf(fZ, oZ, 0), Lf.setUint16(ZZ + fZ - 3, Xf - fZ - ZZ)) : (Wf[Xf++] = 214, Wf[Xf++] = 98, ZZ = Xf - fZ, Xf += 4), df = ["", ""], df.previous = QZ, df.size = 0, df.position = ZZ
                }
                let QZ = Ef.test(ZZ);
                return df[QZ ? 0 : 1] += ZZ, Wf[Xf++] = 193, void oZ(QZ ? -sZ : sZ)
              }
              aZ = sZ < 32 ? 1 : sZ < 256 ? 2 : sZ < 65536 ? 3 : 5;
              let pZ = 3 * sZ;
              if (Xf + pZ > ef && (Wf = AZ(Xf + pZ)), sZ < 64 || !GZ) {
                let fZ, GZ, pZ, yZ = Xf + aZ;
                for (fZ = 0; fZ < sZ; fZ++) GZ = ZZ.charCodeAt(fZ), GZ < 128 ? Wf[yZ++] = GZ : GZ < 2048 ? (Wf[yZ++] = GZ >> 6 | 192, Wf[yZ++] = 63 & GZ | 128) : 55296 === (64512 & GZ) && 56320 === (64512 & (pZ = ZZ.charCodeAt(fZ + 1))) ? (GZ = 65536 + ((1023 & GZ) << 10) + (1023 & pZ), fZ++, Wf[yZ++] = GZ >> 18 | 240, Wf[yZ++] = GZ >> 12 & 63 | 128, Wf[yZ++] = GZ >> 6 & 63 | 128, Wf[yZ++] = 63 & GZ | 128) : (Wf[yZ++] = GZ >> 12 | 224, Wf[yZ++] = GZ >> 6 & 63 | 128, Wf[yZ++] = 63 & GZ | 128);
                QZ = yZ - Xf - aZ
              } else QZ = GZ(ZZ, Xf + aZ);
              QZ < 32 ? Wf[Xf++] = 160 | QZ : QZ < 256 ? (aZ < 2 && Wf.copyWithin(Xf + 2, Xf + 1, Xf + 1 + QZ), Wf[Xf++] = 217, Wf[Xf++] = QZ) : QZ < 65536 ? (aZ < 3 && Wf.copyWithin(Xf + 3, Xf + 2, Xf + 2 + QZ), Wf[Xf++] = 218, Wf[Xf++] = QZ >> 8, Wf[Xf++] = 255 & QZ) : (aZ < 5 && Wf.copyWithin(Xf + 5, Xf + 3, Xf + 3 + QZ), Wf[Xf++] = 219, Lf.setUint32(Xf, QZ), Xf += 4), Xf += QZ
            } else if ("number" === aZ)
              if (ZZ >>> 0 === ZZ) ZZ < 32 || ZZ < 128 && !1 === this.useRecords || ZZ < 64 && !this.randomAccessStructure ? Wf[Xf++] = ZZ : ZZ < 256 ? (Wf[Xf++] = 204, Wf[Xf++] = ZZ) : ZZ < 65536 ? (Wf[Xf++] = 205, Wf[Xf++] = ZZ >> 8, Wf[Xf++] = 255 & ZZ) : (Wf[Xf++] = 206, Lf.setUint32(Xf, ZZ), Xf += 4);
              else if ((ZZ | 0) === ZZ) ZZ >= -32 ? Wf[Xf++] = 256 + ZZ : ZZ >= -128 ? (Wf[Xf++] = 208, Wf[Xf++] = ZZ + 256) : ZZ >= -32768 ? (Wf[Xf++] = 209, Lf.setInt16(Xf, ZZ), Xf += 2) : (Wf[Xf++] = 210, Lf.setInt32(Xf, ZZ), Xf += 4);
            else {
              let fZ;
              if ((fZ = this.useFloat32) > 0 && ZZ < 4294967296 && ZZ >= -2147483648) {
                let QZ;
                if (Wf[Xf++] = 202, Lf.setFloat32(Xf, ZZ), fZ < 4 || ((QZ = ZZ * yf[(127 & Wf[Xf]) << 1 | Wf[Xf + 1] >> 7]) | 0) === QZ) return void(Xf += 4);
                Xf--
              }
              Wf[Xf++] = 203, Lf.setFloat64(Xf, ZZ), Xf += 8
            } else if ("object" === aZ || "function" === aZ)
              if (ZZ) {
                if (sZ) {
                  let QZ = sZ.get(ZZ);
                  if (QZ) {
                    if (!QZ.id) {
                      let ZZ = sZ.idsToInsert || (sZ.idsToInsert = []);
                      QZ.id = ZZ.push(QZ)
                    }
                    return Wf[Xf++] = 214, Wf[Xf++] = 112, Lf.setUint32(Xf, QZ.id), void(Xf += 4)
                  }
                  sZ.set(ZZ, {
                    offset: Xf - fZ
                  })
                }
                let GZ = ZZ.constructor;
                if (GZ === Object) bZ(ZZ);
                else if (GZ === Array) hZ(ZZ);
                else if (GZ === Map)
                  if (this.mapAsEmptyObject) Wf[Xf++] = 128;
                  else {
                    (QZ = ZZ.size) < 16 ? Wf[Xf++] = 128 | QZ : QZ < 65536 ? (Wf[Xf++] = 222, Wf[Xf++] = QZ >> 8, Wf[Xf++] = 255 & QZ) : (Wf[Xf++] = 223, Lf.setUint32(Xf, QZ), Xf += 4);
                    for (let [fZ, QZ] of ZZ) oZ(fZ), oZ(QZ)
                  }
                else {
                  for (let fZ = 0, QZ = uf.length; fZ < QZ; fZ++) {
                    if (ZZ instanceof qf[fZ]) {
                      let QZ = uf[fZ];
                      if (QZ.write) {
                        QZ.type && (Wf[Xf++] = 212, Wf[Xf++] = QZ.type, Wf[Xf++] = 0);
                        let fZ = QZ.write.call(this, ZZ);
                        return void(fZ === ZZ ? Array.isArray(ZZ) ? hZ(ZZ) : bZ(ZZ) : oZ(fZ))
                      }
                      let aZ, sZ = Wf,
                        GZ = Lf,
                        pZ = Xf;
                      Wf = null;
                      try {
                        aZ = QZ.pack.call(this, ZZ, (ZZ => (Wf = sZ, sZ = null, Xf += ZZ, Xf > ef && AZ(Xf), {
                          target: Wf,
                          targetView: Lf,
                          position: Xf - ZZ
                        })), oZ)
                      } finally {
                        sZ && (Wf = sZ, Lf = GZ, Xf = pZ, ef = Wf.length - 10)
                      }
                      return void(aZ && (aZ.length + Xf > ef && AZ(aZ.length + Xf), Xf = kf(aZ, Wf, Xf, QZ.type)))
                    }
                  }
                  if (Array.isArray(ZZ)) hZ(ZZ);
                  else {
                    if (ZZ.toJSON) {
                      const fZ = ZZ.toJSON();
                      if (fZ !== ZZ) return oZ(fZ)
                    }
                    if ("function" === aZ) return oZ(this.writeFunction && this.writeFunction(ZZ));
                    bZ(ZZ)
                  }
                }
              } else Wf[Xf++] = 192;
            else if ("boolean" === aZ) Wf[Xf++] = ZZ ? 195 : 194;
            else if ("bigint" === aZ) {
              if (ZZ < BigInt(1) << BigInt(63) && ZZ >= -(BigInt(1) << BigInt(63))) Wf[Xf++] = 211, Lf.setBigInt64(Xf, ZZ);
              else if (ZZ < BigInt(1) << BigInt(64) && ZZ > 0) Wf[Xf++] = 207, Lf.setBigUint64(Xf, ZZ);
              else {
                if (!this.largeBigIntToFloat) {
                  if (this.largeBigIntToString) return oZ(ZZ.toString());
                  if (this.useBigIntExtension && ZZ < BigInt(2) ** BigInt(1023) && ZZ > -(BigInt(2) ** BigInt(1023))) {
                    Wf[Xf++] = 199, Xf++, Wf[Xf++] = 66;
                    let fZ, QZ = [];
                    do {
                      let aZ = ZZ & BigInt(255);
                      fZ = (aZ & BigInt(128)) === (ZZ < BigInt(0) ? BigInt(128) : BigInt(0)), QZ.push(aZ), ZZ >>= BigInt(8)
                    } while (ZZ !== BigInt(0) && ZZ !== BigInt(-1) || !fZ);
                    Wf[Xf - 2] = QZ.length;
                    for (let ZZ = QZ.length; ZZ > 0;) Wf[Xf++] = Number(QZ[--ZZ]);
                    return
                  }
                  throw new RangeError(ZZ + " was too large to fit in MessagePack 64-bit integer format, use useBigIntExtension, or set largeBigIntToFloat to convert to float-64, or set largeBigIntToString to convert to string")
                }
                Wf[Xf++] = 203, Lf.setFloat64(Xf, Number(ZZ))
              }
              Xf += 8
            } else {
              if ("undefined" !== aZ) throw new Error("Unknown type: " + aZ);
              this.encodeUndefinedAsNil ? Wf[Xf++] = 192 : (Wf[Xf++] = 212, Wf[Xf++] = 0, Wf[Xf++] = 0)
            }
          },
          nZ = this.variableMapSize || this.coercibleKeyAsNumber || this.skipValues ? ZZ => {
            let fZ;
            if (this.skipValues) {
              fZ = [];
              for (let QZ in ZZ) "function" === typeof ZZ.hasOwnProperty && !ZZ.hasOwnProperty(QZ) || this.skipValues.includes(ZZ[QZ]) || fZ.push(QZ)
            } else fZ = Object.keys(ZZ);
            let QZ, aZ = fZ.length;
            if (aZ < 16 ? Wf[Xf++] = 128 | aZ : aZ < 65536 ? (Wf[Xf++] = 222, Wf[Xf++] = aZ >> 8, Wf[Xf++] = 255 & aZ) : (Wf[Xf++] = 223, Lf.setUint32(Xf, aZ), Xf += 4), this.coercibleKeyAsNumber)
              for (let sZ = 0; sZ < aZ; sZ++) {
                QZ = fZ[sZ];
                let aZ = Number(QZ);
                oZ(isNaN(aZ) ? QZ : aZ), oZ(ZZ[QZ])
              } else
                for (let sZ = 0; sZ < aZ; sZ++) oZ(QZ = fZ[sZ]), oZ(ZZ[QZ])
          } : ZZ => {
            Wf[Xf++] = 222;
            let QZ = Xf - fZ;
            Xf += 2;
            let aZ = 0;
            for (let fZ in ZZ)("function" !== typeof ZZ.hasOwnProperty || ZZ.hasOwnProperty(fZ)) && (oZ(fZ), oZ(ZZ[fZ]), aZ++);
            if (aZ > 65535) throw new Error('Object is too large to serialize with fast 16-bit map size, use the "variableMapSize" option to serialize this object');
            Wf[QZ++ + fZ] = aZ >> 8, Wf[QZ + fZ] = 255 & aZ
          },
          JZ = !1 === this.useRecords ? nZ : ZZ.progressiveRecords && !IZ ? ZZ => {
            let QZ, sZ, GZ = aZ.transitions || (aZ.transitions = Object.create(null)),
              pZ = Xf++ - fZ;
            for (let yZ in ZZ)
              if ("function" !== typeof ZZ.hasOwnProperty || ZZ.hasOwnProperty(yZ)) {
                if (QZ = GZ[yZ], QZ) GZ = QZ;
                else {
                  let rZ = Object.keys(ZZ),
                    NZ = GZ;
                  GZ = aZ.transitions;
                  let gZ = 0;
                  for (let ZZ = 0, fZ = rZ.length; ZZ < fZ; ZZ++) {
                    let fZ = rZ[ZZ];
                    QZ = GZ[fZ], QZ || (QZ = GZ[fZ] = Object.create(null), gZ++), GZ = QZ
                  }
                  pZ + fZ + 1 == Xf ? (Xf--, WZ(GZ, rZ, gZ)) : SZ(GZ, rZ, pZ, gZ), sZ = !0, GZ = NZ[yZ]
                }
                oZ(ZZ[yZ])
              } if (!sZ) {
              let QZ = GZ[tf];
              QZ ? Wf[pZ + fZ] = QZ : SZ(GZ, Object.keys(ZZ), pZ, 0)
            }
          } : ZZ => {
            let fZ, QZ = aZ.transitions || (aZ.transitions = Object.create(null)),
              sZ = 0;
            for (let aZ in ZZ)("function" !== typeof ZZ.hasOwnProperty || ZZ.hasOwnProperty(aZ)) && (fZ = QZ[aZ], fZ || (fZ = QZ[aZ] = Object.create(null), sZ++), QZ = fZ);
            let GZ = QZ[tf];
            GZ ? GZ >= 96 && IZ ? (Wf[Xf++] = 96 + (31 & (GZ -= 96)), Wf[Xf++] = GZ >> 5) : Wf[Xf++] = GZ : WZ(QZ, QZ.__keys__ || Object.keys(ZZ), sZ);
            for (let aZ in ZZ)("function" !== typeof ZZ.hasOwnProperty || ZZ.hasOwnProperty(aZ)) && oZ(ZZ[aZ])
          },
          cZ = "function" == typeof this.useRecords && this.useRecords,
          bZ = cZ ? ZZ => {
            cZ(ZZ) ? JZ(ZZ) : nZ(ZZ)
          } : JZ,
          AZ = ZZ => {
            let QZ;
            if (ZZ > 16777216) {
              if (ZZ - fZ > Af) throw new Error("Packed buffer would be larger than maximum buffer size");
              QZ = Math.min(Af, 4096 * Math.round(Math.max((ZZ - fZ) * (ZZ > 67108864 ? 1.25 : 2), 4194304) / 4096))
            } else QZ = 1 + (Math.max(ZZ - fZ << 2, Wf.length - 1) >> 12) << 12;
            let aZ = new Jf(QZ);
            return Lf = aZ.dataView || (aZ.dataView = new DataView(aZ.buffer, 0, QZ)), ZZ = Math.min(ZZ, Wf.length), Wf.copy ? Wf.copy(aZ, 0, fZ, ZZ) : aZ.set(Wf.slice(fZ, ZZ)), Xf -= fZ, fZ = 0, ef = aZ.length - 10, Wf = aZ
          },
          WZ = (ZZ, fZ, sZ) => {
            let GZ = aZ.nextId;
            GZ || (GZ = 64), GZ < CZ && this.shouldShareStructure && !this.shouldShareStructure(fZ) ? (GZ = aZ.nextOwnId, GZ < KZ || (GZ = CZ), aZ.nextOwnId = GZ + 1) : (GZ >= KZ && (GZ = CZ), aZ.nextId = GZ + 1);
            let pZ = fZ.highByte = GZ >= 96 && IZ ? GZ - 96 >> 5 : -1;
            ZZ[tf] = GZ, ZZ.__keys__ = fZ, aZ[GZ - 64] = fZ, GZ < CZ ? (fZ.isShared = !0, aZ.sharedLength = GZ - 63, QZ = !0, pZ >= 0 ? (Wf[Xf++] = 96 + (31 & GZ), Wf[Xf++] = pZ) : Wf[Xf++] = GZ) : (pZ >= 0 ? (Wf[Xf++] = 213, Wf[Xf++] = 114, Wf[Xf++] = 96 + (31 & GZ), Wf[Xf++] = pZ) : (Wf[Xf++] = 212, Wf[Xf++] = 114, Wf[Xf++] = GZ), sZ && (uZ += qZ * sZ), vZ.length >= gZ && (vZ.shift()[tf] = 0), vZ.push(ZZ), oZ(fZ))
          },
          SZ = (ZZ, QZ, aZ, sZ) => {
            let GZ = Wf,
              pZ = Xf,
              yZ = ef,
              rZ = fZ;
            Wf = Sf, Xf = 0, fZ = 0, Wf || (Sf = Wf = new Jf(8192)), ef = Wf.length - 10, WZ(ZZ, QZ, sZ), Sf = Wf;
            let NZ = Xf;
            if (Wf = GZ, Xf = pZ, ef = yZ, fZ = rZ, NZ > 1) {
              let ZZ = Xf + NZ - 1;
              ZZ > ef && AZ(ZZ);
              let QZ = aZ + fZ;
              Wf.copyWithin(QZ + NZ, QZ + 1, Xf), Wf.set(Sf.slice(0, NZ), QZ), Xf = ZZ
            } else Wf[aZ + fZ] = Sf[0]
          },
          LZ = ZZ => {
            let sZ = Mf(ZZ, Wf, fZ, Xf, aZ, AZ, ((ZZ, fZ, aZ) => {
              if (aZ) return QZ = !0;
              Xf = fZ;
              let sZ = Wf;
              return oZ(ZZ), zZ(), sZ !== Wf ? {
                position: Xf,
                targetView: Lf,
                target: Wf
              } : Xf
            }), this);
            if (0 === sZ) return bZ(ZZ);
            Xf = sZ
          }
      }
      useBuffer(ZZ) {
        Wf = ZZ, Lf = Wf.dataView || (Wf.dataView = new DataView(Wf.buffer, Wf.byteOffset, Wf.byteLength)), Xf = 0
      }
      set position(ZZ) {
        Xf = ZZ
      }
      get position() {
        return Xf
      }
      set buffer(ZZ) {
        Wf = ZZ
      }
      get buffer() {
        return Wf
      }
      clearSharedData() {
        this.structures && (this.structures = []), this.typedStructs && (this.typedStructs = [])
      }
    }

    function Pf(ZZ, fZ, QZ, aZ) {
      let sZ = ZZ.byteLength;
      if (sZ + 1 < 256) {
        var {
          target: GZ,
          position: pZ
        } = QZ(4 + sZ);
        GZ[pZ++] = 199, GZ[pZ++] = sZ + 1
      } else if (sZ + 1 < 65536) {
        var {
          target: GZ,
          position: pZ
        } = QZ(5 + sZ);
        GZ[pZ++] = 200, GZ[pZ++] = sZ + 1 >> 8, GZ[pZ++] = sZ + 1 & 255
      } else {
        var {
          target: GZ,
          position: pZ,
          targetView: yZ
        } = QZ(7 + sZ);
        GZ[pZ++] = 201, yZ.setUint32(pZ, sZ + 1), pZ += 4
      }
      GZ[pZ++] = 116, GZ[pZ++] = fZ, ZZ.buffer || (ZZ = new Uint8Array(ZZ)), GZ.set(new Uint8Array(ZZ.buffer, ZZ.byteOffset, ZZ.byteLength), pZ)
    }

    function Uf(ZZ, fZ) {
      let QZ = ZZ.byteLength;
      var aZ, sZ;
      if (QZ < 256) {
        var {
          target: aZ,
          position: sZ
        } = fZ(QZ + 2);
        aZ[sZ++] = 196, aZ[sZ++] = QZ
      } else if (QZ < 65536) {
        var {
          target: aZ,
          position: sZ
        } = fZ(QZ + 3);
        aZ[sZ++] = 197, aZ[sZ++] = QZ >> 8, aZ[sZ++] = 255 & QZ
      } else {
        var {
          target: aZ,
          position: sZ,
          targetView: GZ
        } = fZ(QZ + 5);
        aZ[sZ++] = 198, GZ.setUint32(sZ, QZ), sZ += 4
      }
      aZ.set(ZZ, sZ)
    }

    function kf(ZZ, fZ, QZ, aZ) {
      let sZ = ZZ.length;
      switch (sZ) {
        case 1:
          fZ[QZ++] = 212;
          break;
        case 2:
          fZ[QZ++] = 213;
          break;
        case 4:
          fZ[QZ++] = 214;
          break;
        case 8:
          fZ[QZ++] = 215;
          break;
        case 16:
          fZ[QZ++] = 216;
          break;
        default:
          sZ < 256 ? (fZ[QZ++] = 199, fZ[QZ++] = sZ) : sZ < 65536 ? (fZ[QZ++] = 200, fZ[QZ++] = sZ >> 8, fZ[QZ++] = 255 & sZ) : (fZ[QZ++] = 201, fZ[QZ++] = sZ >> 24, fZ[QZ++] = sZ >> 16 & 255, fZ[QZ++] = sZ >> 8 & 255, fZ[QZ++] = 255 & sZ)
      }
      return fZ[QZ++] = aZ, fZ.set(ZZ, QZ), QZ += sZ
    }

    function Vf(ZZ, fZ, QZ) {
      if (df.length > 0) {
        Lf.setUint32(df.position + ZZ, Xf + QZ - df.position - ZZ), df.stringsPosition = Xf - ZZ;
        let aZ = df;
        df = null, fZ(aZ[0]), fZ(aZ[1])
      }
    }

    function Df(ZZ) {
      if (ZZ.Class) {
        if (!ZZ.pack && !ZZ.write) throw new Error("Extension has no pack or write function");
        if (ZZ.pack && !ZZ.type) throw new Error("Extension has no type (numeric code to identify the extension)");
        qf.unshift(ZZ.Class), uf.unshift(ZZ)
      }! function(ZZ) {
        ZZ.unpack ? hZ[ZZ.type] = ZZ.unpack : hZ[ZZ.type] = ZZ
      }(ZZ)
    }

    function Yf(ZZ, fZ) {
      return ZZ.isCompatible = ZZ => {
        let QZ = !ZZ || (fZ.lastNamedStructuresLength || 0) === ZZ.length;
        return QZ || fZ._mergeStructures(ZZ), QZ
      }, ZZ
    }
    qf = [Date, Set, Error, RegExp, ArrayBuffer, Object.getPrototypeOf(Uint8Array.prototype).constructor, nZ], uf = [{
      pack(ZZ, fZ, QZ) {
        let aZ = ZZ.getTime() / 1e3;
        if ((this.useTimestamp32 || 0 === ZZ.getMilliseconds()) && aZ >= 0 && aZ < 4294967296) {
          let {
            target: ZZ,
            targetView: QZ,
            position: sZ
          } = fZ(6);
          ZZ[sZ++] = 214, ZZ[sZ++] = 255, QZ.setUint32(sZ, aZ)
        } else if (aZ > 0 && aZ < 4294967296) {
          let {
            target: QZ,
            targetView: sZ,
            position: GZ
          } = fZ(10);
          QZ[GZ++] = 215, QZ[GZ++] = 255, sZ.setUint32(GZ, 4e6 * ZZ.getMilliseconds() + (aZ / 1e3 / 4294967296 | 0)), sZ.setUint32(GZ + 4, aZ)
        } else if (isNaN(aZ)) {
          if (this.onInvalidDate) return fZ(0), QZ(this.onInvalidDate());
          let {
            target: ZZ,
            targetView: aZ,
            position: sZ
          } = fZ(3);
          ZZ[sZ++] = 212, ZZ[sZ++] = 255, ZZ[sZ++] = 255
        } else {
          let {
            target: QZ,
            targetView: sZ,
            position: GZ
          } = fZ(15);
          QZ[GZ++] = 199, QZ[GZ++] = 12, QZ[GZ++] = 255, sZ.setUint32(GZ, 1e6 * ZZ.getMilliseconds()), sZ.setBigInt64(GZ + 4, BigInt(Math.floor(aZ)))
        }
      }
    }, {
      pack(ZZ, fZ, QZ) {
        if (this.setAsEmptyObject) return fZ(0), QZ({});
        let aZ = Array.from(ZZ),
          {
            target: sZ,
            position: GZ
          } = fZ(this.moreTypes ? 3 : 0);
        this.moreTypes && (sZ[GZ++] = 212, sZ[GZ++] = 115, sZ[GZ++] = 0), QZ(aZ)
      }
    }, {
      pack(ZZ, fZ, QZ) {
        let {
          target: aZ,
          position: sZ
        } = fZ(this.moreTypes ? 3 : 0);
        this.moreTypes && (aZ[sZ++] = 212, aZ[sZ++] = 101, aZ[sZ++] = 0), QZ([ZZ.name, ZZ.message, ZZ.cause])
      }
    }, {
      pack(ZZ, fZ, QZ) {
        let {
          target: aZ,
          position: sZ
        } = fZ(this.moreTypes ? 3 : 0);
        this.moreTypes && (aZ[sZ++] = 212, aZ[sZ++] = 120, aZ[sZ++] = 0), QZ([ZZ.source, ZZ.flags])
      }
    }, {
      pack(ZZ, fZ) {
        this.moreTypes ? Pf(ZZ, 16, fZ) : Uf(nf ? Buffer.from(ZZ) : new Uint8Array(ZZ), fZ)
      }
    }, {
      pack(ZZ, fZ) {
        let QZ = ZZ.constructor;
        QZ !== bf && this.moreTypes ? Pf(ZZ, Qf.indexOf(QZ.name), fZ) : Uf(ZZ, fZ)
      }
    }, {
      pack(ZZ, fZ) {
        let {
          target: QZ,
          position: aZ
        } = fZ(1);
        QZ[aZ] = 193
      }
    }];
    let Of = new Hf({
      useRecords: !1
    });
    const Ff = Of.pack,
      Tf = Of.pack,
      Rf = Hf,
      {
        NEVER: mf,
        ALWAYS: lf,
        DECIMAL_ROUND: xf,
        DECIMAL_FIT: wf
      } = Kf,
      jf = 512,
      Bf = 1024,
      ZQ = 2048;
    const fQ = function(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!ZZ || "object" !== typeof ZZ) throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a promise");
        const QZ = new LZ(fZ);
        let aZ;
        const sZ = ZZ => {
          let fZ;
          aZ && (ZZ = Buffer.concat([aZ, ZZ]), aZ = void 0);
          try {
            fZ = QZ.unpackMultiple(ZZ)
          } catch (sZ) {
            if (!sZ.incomplete) throw sZ;
            aZ = ZZ.slice(sZ.lastPosition), fZ = sZ.values
          }
          return fZ
        };
        return "function" === typeof ZZ[Symbol.iterator] ? function*() {
          for (const fZ of ZZ) yield* sZ(fZ)
        }() : "function" === typeof ZZ[Symbol.asyncIterator] ? async function*() {
          for await (const fZ of ZZ) yield* sZ(fZ)
        }(): void 0
      },
      QQ = function(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (ZZ && "object" === typeof ZZ) {
          if ("function" === typeof ZZ[Symbol.iterator]) return function*(ZZ, fZ) {
            const QZ = new Hf(fZ);
            for (const aZ of ZZ) yield QZ.pack(aZ)
          }(ZZ, fZ);
          if ("function" === typeof ZZ.then || "function" === typeof ZZ[Symbol.asyncIterator]) return async function*(ZZ, fZ) {
            const QZ = new Hf(fZ);
            for await (const aZ of ZZ) yield QZ.pack(aZ)
          }(ZZ, fZ);
          throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a Promise")
        }
        throw new Error("first argument must be an Iterable, Async Iterable, or a Promise for an Async Iterable")
      },
      aQ = !1,
      sQ = !0
  },
  13873: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      $changes: () => uZ,
      $childType: () => qZ,
      $decoder: () => gZ,
      $deleteByIndex: () => KZ,
      $encoder: () => NZ,
      $filter: () => IZ,
      $getByIndex: () => CZ,
      $numFields: () => SZ,
      $refId: () => yZ,
      $track: () => rZ,
      $values: () => JZ,
      ArraySchema: () => sa,
      Callbacks: () => ss,
      ChangeTree: () => dQ,
      CollectionSchema: () => ya,
      Decoder: () => xa,
      Encoder: () => Ta,
      FieldBuilder: () => ga,
      MapSchema: () => pa,
      Metadata: () => xf,
      OPERATION: () => sZ,
      Reflection: () => Zs,
      ReflectionField: () => ja,
      ReflectionType: () => Ba,
      Root: () => Ea,
      Schema: () => Xa,
      SetSchema: () => ra,
      StateCallbackStrategy: () => as,
      StateView: () => Ua,
      StreamSchema: () => Na,
      TypeContext: () => Yf,
      createPool: () => ps,
      decode: () => of,
      decodeKeyValueOperation: () => jQ,
      decodeSchemaOperation: () => wQ,
      defineCustomTypes: () => Af,
      defineTypes: () => La,
      deprecated: () => Wa,
      dumpChanges: () => Ma,
      encode: () => ff,
      encodeArray: () => VQ,
      encodeIndexedEntry: () => UQ,
      encodeKeyValueOperation: () => kQ,
      encodeMapEntry: () => PQ,
      encodeSchemaOperation: () => HQ,
      kC: () => za,
      fullStateOnly: () => Ja,
      getDecoderStateCallbacks: () => fs,
      getEncodeDescriptor: () => QQ,
      getRawChangesCallback: () => Qs,
      isBuilder: () => Ia,
      patchOnly: () => na,
      registerType: () => bf,
      schema: () => ea,
      t: () => ua,
      type: () => ca,
      unreliable: () => oa,
      view: () => ha
    });
    const aZ = 255;
    var sZ;

    function GZ(ZZ) {
      Object.defineProperty(ZZ, Symbol.metadata, {
        value: void 0,
        writable: !0,
        configurable: !0,
        enumerable: !1
      })
    }! function(ZZ) {
      ZZ[ZZ.ADD = 128] = "ADD", ZZ[ZZ.REPLACE = 0] = "REPLACE", ZZ[ZZ.DELETE = 64] = "DELETE", ZZ[ZZ.DELETE_AND_MOVE = 96] = "DELETE_AND_MOVE", ZZ[ZZ.MOVE_AND_ADD = 160] = "MOVE_AND_ADD", ZZ[ZZ.DELETE_AND_ADD = 192] = "DELETE_AND_ADD", ZZ[ZZ.CLEAR = 10] = "CLEAR", ZZ[ZZ.REVERSE = 15] = "REVERSE", ZZ[ZZ.MOVE = 32] = "MOVE", ZZ[ZZ.DELETE_BY_REFID = 33] = "DELETE_BY_REFID", ZZ[ZZ.ADD_BY_REFID = 129] = "ADD_BY_REFID"
    }(sZ || (sZ = {})), Symbol.metadata ??= Symbol.for("Symbol.metadata");
    const pZ = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : "undefined" !== typeof window ? window : {};
    if ("function" === typeof Symbol && "function" !== typeof Symbol.for) {
      const ZZ = "colyseus.symbolRegistry",
        fZ = pZ[ZZ] || (pZ[ZZ] = Object.create(null));
      Symbol.for = function(ZZ) {
        return fZ[ZZ] || (fZ[ZZ] = Symbol(ZZ))
      }, Symbol.keyFor = function(ZZ) {
        for (const QZ in fZ)
          if (fZ[QZ] === ZZ) return QZ
      }
    }
    const yZ = Symbol.for("$refId"),
      rZ = "~track",
      NZ = "~encoder",
      gZ = "~decoder",
      IZ = "~filter",
      CZ = "~getByIndex",
      KZ = "~deleteByIndex",
      vZ = "~resyncPrune",
      uZ = Symbol.for("$changes"),
      qZ = Symbol.for("$childType"),
      zZ = Symbol.for("$proxyTarget"),
      hZ = "~onEncodeEnd",
      oZ = "~reset",
      nZ = "~onDecodeEnd",
      JZ = Symbol.for("$values"),
      cZ = "~builder",
      bZ = "~descriptors",
      AZ = "~__encodeDescriptor",
      WZ = "~encoders",
      SZ = "~__numFields",
      LZ = "~__refTypeFieldIndexes",
      eZ = "~__viewFieldIndexes",
      MZ = "$__fieldIndexesByViewTag",
      XZ = "~__unreliableFieldIndexes",
      dZ = "~__patchOnlyFieldIndexes",
      EZ = "~__fullSyncSkipIndexes",
      tZ = "~__fullStateOnlyFieldIndexes",
      iZ = "~__streamFieldIndexes",
      HZ = "~__streamPriorities";
    let PZ;
    try {
      PZ = new TextEncoder
    } catch (ys) {}
    const UZ = new ArrayBuffer(8),
      kZ = new Int32Array(UZ),
      VZ = new Float32Array(UZ),
      DZ = new Float64Array(UZ),
      YZ = new BigInt64Array(UZ),
      OZ = "undefined" !== typeof Buffer && Buffer.byteLength ? Buffer.byteLength : function(ZZ, fZ) {
        for (var QZ = 0, aZ = 0, sZ = 0, GZ = ZZ.length; sZ < GZ; sZ++)(QZ = ZZ.charCodeAt(sZ)) < 128 ? aZ += 1 : QZ < 2048 ? aZ += 2 : QZ < 55296 || QZ >= 57344 ? aZ += 3 : (sZ++, aZ += 4);
        return aZ
      };

    function FZ(ZZ, fZ, QZ) {
      for (var aZ = 0, sZ = 0, GZ = fZ.length; sZ < GZ; sZ++)(aZ = fZ.charCodeAt(sZ)) < 128 ? ZZ[QZ.offset++] = aZ : aZ < 2048 ? (ZZ[QZ.offset] = 192 | aZ >> 6, ZZ[QZ.offset + 1] = 128 | 63 & aZ, QZ.offset += 2) : aZ < 55296 || aZ >= 57344 ? (ZZ[QZ.offset] = 224 | aZ >> 12, ZZ[QZ.offset + 1] = 128 | aZ >> 6 & 63, ZZ[QZ.offset + 2] = 128 | 63 & aZ, QZ.offset += 3) : (sZ++, aZ = 65536 + ((1023 & aZ) << 10 | 1023 & fZ.charCodeAt(sZ)), ZZ[QZ.offset] = 240 | aZ >> 18, ZZ[QZ.offset + 1] = 128 | aZ >> 12 & 63, ZZ[QZ.offset + 2] = 128 | aZ >> 6 & 63, ZZ[QZ.offset + 3] = 128 | 63 & aZ, QZ.offset += 4)
    }

    function TZ(ZZ, fZ, QZ) {
      ZZ[QZ.offset++] = 255 & fZ
    }

    function RZ(ZZ, fZ, QZ) {
      ZZ[QZ.offset++] = 255 & fZ, ZZ[QZ.offset++] = fZ >> 8 & 255
    }

    function mZ(ZZ, fZ, QZ) {
      ZZ[QZ.offset++] = 255 & fZ, ZZ[QZ.offset++] = fZ >> 8 & 255
    }

    function lZ(ZZ, fZ, QZ) {
      ZZ[QZ.offset++] = 255 & fZ, ZZ[QZ.offset++] = fZ >> 8 & 255, ZZ[QZ.offset++] = fZ >> 16 & 255, ZZ[QZ.offset++] = fZ >> 24 & 255
    }

    function xZ(ZZ, fZ, QZ) {
      const aZ = fZ >> 24,
        sZ = fZ >> 16,
        GZ = fZ >> 8,
        pZ = fZ;
      ZZ[QZ.offset++] = 255 & pZ, ZZ[QZ.offset++] = 255 & GZ, ZZ[QZ.offset++] = 255 & sZ, ZZ[QZ.offset++] = 255 & aZ
    }

    function wZ(ZZ, fZ, QZ) {
      const aZ = Math.floor(fZ / Math.pow(2, 32));
      xZ(ZZ, fZ >>> 0, QZ), xZ(ZZ, aZ, QZ)
    }

    function jZ(ZZ, fZ, QZ) {
      const aZ = fZ / Math.pow(2, 32) | 0;
      xZ(ZZ, fZ >>> 0, QZ), xZ(ZZ, aZ, QZ)
    }

    function BZ(ZZ, fZ, QZ) {
      VZ[0] = fZ, lZ(ZZ, kZ[0], QZ)
    }

    function Zf(ZZ, fZ, QZ) {
      DZ[0] = fZ, lZ(ZZ, kZ[0], QZ), lZ(ZZ, kZ[1], QZ)
    }
    const ff = {
        int8: TZ,
        uint8: function(ZZ, fZ, QZ) {
          ZZ[QZ.offset++] = 255 & fZ
        },
        int16: RZ,
        uint16: mZ,
        int32: lZ,
        uint32: xZ,
        int64: wZ,
        uint64: jZ,
        bigint64: function(ZZ, fZ, QZ) {
          YZ[0] = BigInt.asIntN(64, fZ), lZ(ZZ, kZ[0], QZ), lZ(ZZ, kZ[1], QZ)
        },
        biguint64: function(ZZ, fZ, QZ) {
          YZ[0] = BigInt.asIntN(64, fZ), lZ(ZZ, kZ[0], QZ), lZ(ZZ, kZ[1], QZ)
        },
        float32: BZ,
        float64: Zf,
        boolean: function(ZZ, fZ, QZ) {
          ZZ[QZ.offset++] = fZ ? 1 : 0
        },
        string: function(ZZ, fZ, QZ) {
          fZ || (fZ = "");
          let aZ = OZ(fZ, "utf8"),
            sZ = 0;
          if (aZ < 32) ZZ[QZ.offset++] = 160 | aZ, sZ = 1;
          else if (aZ < 256) ZZ[QZ.offset++] = 217, ZZ[QZ.offset++] = aZ, sZ = 2;
          else if (aZ < 65536) ZZ[QZ.offset++] = 218, mZ(ZZ, aZ, QZ), sZ = 3;
          else {
            if (!(aZ < 4294967296)) throw new Error("String too long");
            ZZ[QZ.offset++] = 219, xZ(ZZ, aZ, QZ), sZ = 5
          }
          return FZ(ZZ, fZ, QZ), sZ + aZ
        },
        number: function ZZ(fZ, QZ, aZ) {
          return isNaN(QZ) ? ZZ(fZ, 0, aZ) : isFinite(QZ) ? QZ !== (0 | QZ) ? Math.abs(QZ) <= 34028235e31 && (VZ[0] = QZ, Math.abs(Math.abs(VZ[0]) - Math.abs(QZ)) < 1e-4) ? (fZ[aZ.offset++] = 202, BZ(fZ, QZ, aZ), 5) : (fZ[aZ.offset++] = 203, Zf(fZ, QZ, aZ), 9) : QZ >= 0 ? QZ < 128 ? (fZ[aZ.offset++] = 255 & QZ, 1) : QZ < 256 ? (fZ[aZ.offset++] = 204, fZ[aZ.offset++] = 255 & QZ, 2) : QZ < 65536 ? (fZ[aZ.offset++] = 205, mZ(fZ, QZ, aZ), 3) : QZ < 4294967296 ? (fZ[aZ.offset++] = 206, xZ(fZ, QZ, aZ), 5) : (fZ[aZ.offset++] = 207, jZ(fZ, QZ, aZ), 9) : QZ >= -32 ? (fZ[aZ.offset++] = 224 | QZ + 32, 1) : QZ >= -128 ? (fZ[aZ.offset++] = 208, TZ(fZ, QZ, aZ), 2) : QZ >= -32768 ? (fZ[aZ.offset++] = 209, RZ(fZ, QZ, aZ), 3) : QZ >= -2147483648 ? (fZ[aZ.offset++] = 210, lZ(fZ, QZ, aZ), 5) : (fZ[aZ.offset++] = 211, wZ(fZ, QZ, aZ), 9) : ZZ(fZ, QZ > 0 ? Number.MAX_SAFE_INTEGER : -Number.MAX_SAFE_INTEGER, aZ)
        },
        utf8Write: FZ,
        utf8Length: OZ
      },
      Qf = new ArrayBuffer(8),
      af = new Int32Array(Qf),
      sf = new Float32Array(Qf),
      Gf = new Float64Array(Qf),
      pf = new BigUint64Array(Qf),
      yf = new BigInt64Array(Qf);

    function rf(ZZ, fZ, QZ) {
      QZ > ZZ.length - fZ.offset && (QZ = ZZ.length - fZ.offset);
      for (var aZ = "", sZ = 0, GZ = fZ.offset, pZ = fZ.offset + QZ; GZ < pZ; GZ++) {
        var yZ = ZZ[GZ];
        if (0 !== (128 & yZ))
          if (192 !== (224 & yZ))
            if (224 !== (240 & yZ)) {
              if (240 !== (248 & yZ)) {
                console.error("decode.utf8Read(): Invalid byte " + yZ + " at offset " + GZ + ". Skip to end of string: " + (fZ.offset + QZ));
                break
              }(sZ = (7 & yZ) << 18 | (63 & ZZ[++GZ]) << 12 | (63 & ZZ[++GZ]) << 6 | 63 & ZZ[++GZ]) >= 65536 ? (sZ -= 65536, aZ += String.fromCharCode(55296 + (sZ >>> 10), 56320 + (1023 & sZ))) : aZ += String.fromCharCode(sZ)
            } else aZ += String.fromCharCode((15 & yZ) << 12 | (63 & ZZ[++GZ]) << 6 | 63 & ZZ[++GZ]);
        else aZ += String.fromCharCode((31 & yZ) << 6 | 63 & ZZ[++GZ]);
        else aZ += String.fromCharCode(yZ)
      }
      return fZ.offset += QZ, aZ
    }

    function Nf(ZZ, fZ) {
      return gf(ZZ, fZ) << 24 >> 24
    }

    function gf(ZZ, fZ) {
      return ZZ[fZ.offset++]
    }

    function If(ZZ, fZ) {
      return Cf(ZZ, fZ) << 16 >> 16
    }

    function Cf(ZZ, fZ) {
      return ZZ[fZ.offset++] | ZZ[fZ.offset++] << 8
    }

    function Kf(ZZ, fZ) {
      return ZZ[fZ.offset++] | ZZ[fZ.offset++] << 8 | ZZ[fZ.offset++] << 16 | ZZ[fZ.offset++] << 24
    }

    function vf(ZZ, fZ) {
      return Kf(ZZ, fZ) >>> 0
    }

    function uf(ZZ, fZ) {
      return af[0] = Kf(ZZ, fZ), sf[0]
    }

    function qf(ZZ, fZ) {
      return af[0] = Kf(ZZ, fZ), af[1] = Kf(ZZ, fZ), Gf[0]
    }

    function zf(ZZ, fZ) {
      const QZ = vf(ZZ, fZ);
      return Kf(ZZ, fZ) * Math.pow(2, 32) + QZ
    }

    function hf(ZZ, fZ) {
      const QZ = vf(ZZ, fZ);
      return vf(ZZ, fZ) * Math.pow(2, 32) + QZ
    }
    const of = {
      utf8Read: rf,
      int8: Nf,
      uint8: gf,
      int16: If,
      uint16: Cf,
      int32: Kf,
      uint32: vf,
      float32: uf,
      float64: qf,
      int64: zf,
      uint64: hf,
      bigint64: function(ZZ, fZ) {
        return af[0] = Kf(ZZ, fZ), af[1] = Kf(ZZ, fZ), yf[0]
      },
      biguint64: function(ZZ, fZ) {
        return af[0] = Kf(ZZ, fZ), af[1] = Kf(ZZ, fZ), pf[0]
      },
      boolean: function(ZZ, fZ) {
        return gf(ZZ, fZ) > 0
      },
      string: function(ZZ, fZ) {
        const QZ = ZZ[fZ.offset++];
        let aZ;
        return QZ < 192 ? aZ = 31 & QZ : 217 === QZ ? aZ = gf(ZZ, fZ) : 218 === QZ ? aZ = Cf(ZZ, fZ) : 219 === QZ && (aZ = vf(ZZ, fZ)), rf(ZZ, fZ, aZ)
      },
      number: function(ZZ, fZ) {
        const QZ = ZZ[fZ.offset++];
        return QZ < 128 ? QZ : 202 === QZ ? uf(ZZ, fZ) : 203 === QZ ? qf(ZZ, fZ) : 204 === QZ ? gf(ZZ, fZ) : 205 === QZ ? Cf(ZZ, fZ) : 206 === QZ ? vf(ZZ, fZ) : 207 === QZ ? hf(ZZ, fZ) : 208 === QZ ? Nf(ZZ, fZ) : 209 === QZ ? If(ZZ, fZ) : 210 === QZ ? Kf(ZZ, fZ) : 211 === QZ ? zf(ZZ, fZ) : QZ > 223 ? -1 * (255 - QZ + 1) : void 0
      },
      stringCheck: function(ZZ, fZ) {
        const QZ = ZZ[fZ.offset];
        return QZ < 192 && QZ > 160 || 217 === QZ || 218 === QZ || 219 === QZ
      }
    }, nf = {}, Jf = new Map;

    function bf(ZZ, fZ) {
      fZ.constructor && (Object.prototype.hasOwnProperty.call(fZ, "constructor") && null == fZ.constructor[Symbol.metadata] && GZ(fZ.constructor), Jf.set(fZ.constructor, ZZ), nf[ZZ] = fZ), fZ.encode && (ff[ZZ] = fZ.encode), fZ.decode && (of [ZZ] = fZ.decode)
    }

    function Af(ZZ) {
      for (const fZ in ZZ) bf(fZ, ZZ[fZ]);
      return ZZ => ca(ZZ)
    }
    const Wf = "ArraySchema does not support streaming \u2014 positional ops (splice / unshift / reverse) shift subsequent indexes, so holding ADDs back for a later tick under `maxPerTick` would desync the decoder. Use `t.stream(X)` (stable monotonic positions) or `t.map(X).stream()` (stable keys) instead.";

    function Sf() {
      return {
        pendingByView: new Map,
        sentByView: new Map,
        broadcastPending: new Set,
        sentBroadcast: new Set,
        broadcastDeletes: new Set,
        maxPerTick: 32
      }
    }

    function Lf(ZZ) {
      return ZZ._stream ??= Sf()
    }

    function ef(ZZ, fZ, QZ) {
      0 === fZ.activeViews.size && Lf(ZZ).broadcastPending.add(QZ)
    }

    function Mf(ZZ, fZ, QZ, aZ) {
      const GZ = ZZ._stream;
      if (void 0 === GZ) return !0;
      let pZ = !1;
      return GZ.broadcastPending.delete(aZ) ? pZ = !0 : GZ.sentBroadcast.delete(aZ) && GZ.broadcastDeletes.add(aZ), fZ.forEachActiveView((ZZ => {
        const fZ = GZ.pendingByView.get(ZZ.id);
        if (fZ?.has(aZ)) return fZ.delete(aZ), void(pZ = !0);
        const yZ = GZ.sentByView.get(ZZ.id);
        if (yZ?.has(aZ)) {
          yZ.delete(aZ);
          let fZ = ZZ.changes.get(QZ);
          void 0 === fZ && (fZ = new Map, ZZ.changes.set(QZ, fZ)), fZ.set(aZ, sZ.DELETE)
        }
      })), pZ
    }

    function Xf(ZZ, fZ) {
      const QZ = ZZ._stream?.pendingByView;
      if (void 0 === QZ) return !1;
      for (const [aZ, sZ] of QZ)
        if (sZ.size > 0 && void 0 !== fZ.activeViews.get(aZ)?.deref()) return !0;
      return !1
    }

    function df(ZZ) {
      const fZ = ZZ._stream;
      return void 0 !== fZ && (fZ.broadcastPending.size > 0 || fZ.broadcastDeletes.size > 0)
    }

    function Ef(ZZ, fZ, QZ) {
      const aZ = Lf(ZZ);
      let sZ = aZ.pendingByView.get(fZ);
      void 0 === sZ && (sZ = new Set, aZ.pendingByView.set(fZ, sZ)), sZ.add(QZ)
    }

    function tf(ZZ, fZ) {
      const QZ = ZZ._stream;
      void 0 !== QZ && (QZ.pendingByView.delete(fZ), QZ.sentByView.delete(fZ), QZ.priorityByView?.delete(fZ))
    }
    const Hf = {
      8: "uint8",
      16: "uint16",
      32: "uint32"
    };

    function Pf(ZZ) {
      if (null == ZZ || "object" !== typeof ZZ) throw new Error("t.quantized(): options object with { min, max } is required.");
      const {
        min: fZ,
        max: QZ
      } = ZZ;
      if ("number" !== typeof fZ || "number" !== typeof QZ || !(QZ > fZ) || !Number.isFinite(fZ) || !Number.isFinite(QZ)) throw new Error(`t.quantized(): require finite min < max (got min=${fZ}, max=${QZ}).`);
      const aZ = ZZ.bits ?? 16;
      if (8 !== aZ && 16 !== aZ && 32 !== aZ) throw new Error(`t.quantized(): bits must be 8, 16 or 32 (got ${aZ}).`);
      const sZ = ZZ.mode ?? "clamp";
      if ("clamp" !== sZ && "wrap" !== sZ) throw new Error(`t.quantized(): mode must be "clamp" or "wrap" (got ${JSON.stringify(sZ)}).`);
      const GZ = "wrap" === sZ,
        pZ = Math.pow(2, aZ);
      return {
        min: fZ,
        max: QZ,
        bits: aZ,
        wrap: GZ,
        wire: Hf[aZ],
        range: QZ - fZ,
        span: GZ ? pZ : fZ === -QZ ? pZ - 2 : pZ - 1
      }
    }

    function Uf(ZZ) {
      return null !== ZZ && "object" === typeof ZZ && void 0 !== ZZ.quantized
    }

    function kf(ZZ, fZ) {
      if (ZZ.wrap) {
        if (!Number.isFinite(fZ)) return 0;
        const QZ = ZZ.range;
        let aZ = (fZ - ZZ.min) % QZ;
        aZ < 0 && (aZ += QZ);
        const sZ = ZZ.span;
        return Math.floor(aZ / QZ * sZ + .5) % sZ
      }
      if (fZ !== fZ) return 0;
      const QZ = fZ < ZZ.min ? ZZ.min : fZ > ZZ.max ? ZZ.max : fZ;
      return Math.floor((QZ - ZZ.min) / ZZ.range * ZZ.span + .5)
    }

    function Vf(ZZ, fZ) {
      return ZZ.min + fZ / ZZ.span * ZZ.range
    }

    function Df(ZZ) {
      const fZ = ff[ZZ.wire];
      return (QZ, aZ, sZ) => fZ(QZ, kf(ZZ, aZ), sZ)
    }
    class Yf {
      types = {};
      schemas = new Map;
      hasFilters = !1;
      static inheritedTypes = new WeakMap;
      static cachedContexts = new WeakMap;
      static register(ZZ) {
        const fZ = Object.getPrototypeOf(ZZ);
        if (fZ !== Xa) {
          let QZ = Yf.inheritedTypes.get(fZ);
          QZ || (QZ = new Set, Yf.inheritedTypes.set(fZ, QZ)), QZ.add(ZZ)
        }
      }
      static cache(ZZ) {
        let fZ = Yf.cachedContexts.get(ZZ);
        return fZ || (fZ = new Yf(ZZ), Yf.cachedContexts.set(ZZ, fZ)), fZ
      }
      constructor(ZZ) {
        ZZ && this.discoverTypes(ZZ)
      }
      has(ZZ) {
        return this.schemas.has(ZZ)
      }
      get(ZZ) {
        return this.types[ZZ]
      }
      add(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.schemas.size;
        return !this.schemas.has(ZZ) && (this.types[fZ] = ZZ, null == ZZ[Symbol.metadata] && xf.initialize(ZZ), this.schemas.set(ZZ, fZ), !0)
      }
      getTypeId(ZZ) {
        return this.schemas.get(ZZ)
      }
      discoverTypes(ZZ) {
        if (!this.add(ZZ)) return;
        Yf.inheritedTypes.get(ZZ)?.forEach((ZZ => {
          this.discoverTypes(ZZ)
        }));
        let fZ = ZZ;
        for (;
          (fZ = Object.getPrototypeOf(fZ)) && fZ !== Xa && fZ !== Function.prototype;) this.discoverTypes(fZ);
        const QZ = ZZ[Symbol.metadata];
        (QZ[eZ] || QZ[iZ]) && (this.hasFilters = !0);
        for (const aZ in QZ) {
          const ZZ = QZ[aZ].type;
          if ("string" !== typeof ZZ && !Uf(ZZ))
            if ("function" === typeof ZZ) this.discoverTypes(ZZ);
            else {
              const fZ = Object.values(ZZ)[0];
              if ("string" === typeof fZ) continue;
              this.discoverTypes(fZ)
            }
        }
      }
      debug() {
        return `TypeContext ->\n\tSchema types: ${this.schemas.size}\n\thasFilters: ${this.hasFilters}`
      }
    }

    function Of(ZZ) {
      const fZ = Tf(ZZ);
      return fZ ? {
        complexTypeKlass: nf[fZ],
        childType: ZZ[fZ]
      } : {
        complexTypeKlass: !1,
        childType: ZZ
      }
    }

    function Ff(ZZ, fZ) {
      const QZ = Rf(ZZ),
        aZ = Tf(QZ),
        sZ = aZ && Tf(QZ[aZ]);
      if (sZ) throw new Error(`${fZ?`${fZ}: `:""}@colyseus/schema: nested collections are not supported ("${aZ}" of "${sZ}"). Collections can only hold primitive types or Schema classes, wrap the inner ${sZ} in a Schema class.`);
      return QZ
    }

    function Tf(ZZ) {
      return "object" === typeof ZZ && null !== ZZ ? Object.keys(ZZ).find((ZZ => void 0 !== nf[ZZ])) : void 0
    }

    function Rf(ZZ) {
      if ("object" !== typeof ZZ || null === ZZ) return ZZ;
      if (Array.isArray(ZZ)) return {
        array: Rf(ZZ[0])
      };
      const fZ = function(ZZ) {
        const fZ = Object.keys(ZZ),
          QZ = fZ.filter((ZZ => /\d+/.test(ZZ)));
        if (QZ.length > 0 && QZ.length === fZ.length / 2 && ZZ[ZZ[QZ[0]]] == QZ[0]) return "number";
        if (fZ.length > 0 && fZ.every((fZ => ZZ[fZ] === fZ))) return "string"
      }(ZZ);
      if (fZ) return fZ;
      if (Uf(ZZ)) return "string" === typeof ZZ.quantized.wire ? ZZ : {
        quantized: Pf(ZZ.quantized)
      };
      if (void 0 !== ZZ.type) return Rf(ZZ.type);
      const QZ = Tf(ZZ);
      return QZ && (ZZ[QZ] = Rf(ZZ[QZ])), ZZ
    }
    const mf = [LZ, XZ, dZ, EZ, tZ, iZ, WZ];

    function lf(ZZ, fZ, QZ) {
      ZZ[fZ] || Object.defineProperty(ZZ, fZ, {
        value: [],
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), ZZ[fZ].push(QZ)
    }
    const xf = {
        addField(ZZ, fZ, QZ, aZ, sZ) {
          if (fZ >= 63) throw new Error(`Can't define field '${QZ}'.\nSchema instances may only have up to 63 fields.`);
          ZZ[fZ] = Object.assign(ZZ[fZ] || {}, {
            type: aZ,
            index: fZ,
            name: QZ
          }), Object.defineProperty(ZZ, bZ, {
            value: ZZ[bZ] || {},
            enumerable: !1,
            configurable: !0
          }), ZZ[bZ][QZ] = sZ || {
            value: void 0,
            writable: !0,
            enumerable: !0,
            configurable: !0
          }, Object.defineProperty(ZZ, SZ, {
            value: fZ,
            enumerable: !1,
            configurable: !0
          }), Object.defineProperty(ZZ, QZ, {
            value: fZ,
            enumerable: !1,
            configurable: !0
          }), "string" === typeof ZZ[fZ].type || Uf(ZZ[fZ].type) || (void 0 === ZZ[LZ] && Object.defineProperty(ZZ, LZ, {
            value: [],
            enumerable: !1,
            configurable: !0
          }), ZZ[LZ].push(fZ));
          const GZ = ZZ[fZ].type;
          if (GZ && "object" === typeof GZ && void 0 !== GZ.stream) {
            if (void 0 !== GZ.array) throw new Error(Wf);
            ZZ[fZ].stream = !0, ZZ[iZ] || Object.defineProperty(ZZ, iZ, {
              value: [],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), ZZ[iZ].includes(fZ) || ZZ[iZ].push(fZ);
            const sZ = aZ?.priority;
            "function" === typeof sZ && xf.setStreamPriority(ZZ, QZ, sZ)
          }
        },
        setTag(ZZ, fZ, QZ) {
          const aZ = ZZ[fZ];
          if (ZZ[aZ].tag = QZ, ZZ[eZ] || (Object.defineProperty(ZZ, eZ, {
              value: [],
              enumerable: !1,
              configurable: !0
            }), Object.defineProperty(ZZ, MZ, {
              value: {},
              enumerable: !1,
              configurable: !0
            })), ZZ[eZ].push(aZ), QZ < 0) ZZ[MZ][QZ] || (ZZ[MZ][QZ] = []), ZZ[MZ][QZ].push(aZ);
          else
            for (let sZ = QZ; sZ > 0; sZ &= sZ - 1) {
              const fZ = sZ & -sZ;
              ZZ[MZ][fZ] || (ZZ[MZ][fZ] = []), ZZ[MZ][fZ].push(aZ)
            }
        },
        setUnreliable(ZZ, fZ) {
          const QZ = ZZ[fZ];
          if ("string" !== typeof ZZ[QZ].type) throw new Error(`@unreliable cannot be applied to ref-type field "${fZ}". For ref-type fields, mark each primitive sub-field with @unreliable instead. See README "Limitations and best practices".`);
          ZZ[QZ].unreliable = !0, ZZ[XZ] || Object.defineProperty(ZZ, XZ, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), ZZ[XZ].push(QZ)
        },
        setPatchOnly(ZZ, fZ) {
          const QZ = ZZ[fZ];
          if (ZZ[QZ].fullStateOnly) throw new Error(`field "${fZ}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          ZZ[QZ].patchOnly = !0, lf(ZZ, dZ, QZ), lf(ZZ, EZ, QZ)
        },
        setDeprecated(ZZ, fZ) {
          const QZ = ZZ[fZ];
          ZZ[QZ].deprecated = !0, lf(ZZ, EZ, QZ), Object.defineProperty(ZZ, QZ, {
            value: ZZ[QZ],
            enumerable: !1,
            configurable: !0
          })
        },
        setFullStateOnly(ZZ, fZ) {
          const QZ = ZZ[fZ];
          if (ZZ[QZ].patchOnly) throw new Error(`field "${fZ}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          ZZ[QZ].fullStateOnly = !0, lf(ZZ, tZ, QZ)
        },
        setStream(ZZ, fZ) {
          const QZ = ZZ[fZ];
          ZZ[QZ].stream = !0, ZZ[iZ] || Object.defineProperty(ZZ, iZ, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), ZZ[iZ].push(QZ)
        },
        setStreamPriority(ZZ, fZ, QZ) {
          const aZ = ZZ[fZ];
          ZZ[HZ] || Object.defineProperty(ZZ, HZ, {
            value: {},
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), ZZ[HZ][aZ] = QZ
        },
        getStreamPriority: (ZZ, fZ) => ZZ?.[HZ]?.[fZ],
        defineField(ZZ, fZ, QZ, aZ, sZ) {
          const GZ = Ff(sZ, `${ZZ.name}.${aZ}`),
            {
              complexTypeKlass: pZ,
              childType: yZ
            } = Of(GZ);
          xf.addField(fZ, QZ, aZ, GZ, Aa(aZ, QZ, yZ, pZ)), fZ[bZ][aZ] && Object.defineProperty(ZZ.prototype, aZ, fZ[bZ][aZ]), ("string" === typeof GZ || Uf(GZ)) && (fZ[WZ] || Object.defineProperty(fZ, WZ, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), fZ[WZ][QZ] = "string" === typeof GZ ? ff[GZ] : Df(GZ.quantized))
        },
        setFields(ZZ, fZ) {
          const QZ = ZZ.prototype.constructor;
          Yf.register(QZ);
          const aZ = Object.getPrototypeOf(QZ),
            sZ = aZ && aZ[Symbol.metadata],
            GZ = xf.initialize(QZ);
          QZ[rZ] || (QZ[rZ] = Xa[rZ]), QZ[NZ] || (QZ[NZ] = Xa[NZ]), QZ[gZ] || (QZ[gZ] = Xa[gZ]), QZ.prototype.toJSON || (QZ.prototype.toJSON = Xa.prototype.toJSON);
          let pZ = GZ[SZ] ?? (sZ && sZ[SZ]) ?? -1;
          pZ++, GZ[WZ] || Object.defineProperty(GZ, WZ, {
            value: sZ?.[WZ] ? [...sZ[WZ]] : [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          });
          for (const yZ in fZ) {
            if (void 0 !== GZ[yZ]) throw new Error(`@colyseus/schema: Duplicate '${yZ}' definition on '${QZ.name||"(anonymous)"}'.`);
            xf.defineField(QZ, GZ, pZ, yZ, fZ[yZ]), pZ++
          }
          return ZZ
        },
        isDeprecated: (ZZ, fZ) => !0 === ZZ[fZ].deprecated,
        initialize(ZZ) {
          const fZ = Object.getPrototypeOf(ZZ),
            QZ = fZ[Symbol.metadata];
          let aZ = ZZ[Symbol.metadata] ?? Object.create(null);
          if (fZ !== Xa && aZ === QZ && (aZ = Object.create(null), QZ)) {
            Object.setPrototypeOf(aZ, QZ), Object.defineProperty(aZ, SZ, {
              value: QZ[SZ],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), void 0 !== QZ[eZ] && (Object.defineProperty(aZ, eZ, {
              value: [...QZ[eZ]],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), Object.defineProperty(aZ, MZ, {
              value: {
                ...QZ[MZ]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            }));
            for (const ZZ of mf) {
              const fZ = QZ[ZZ];
              void 0 !== fZ && Object.defineProperty(aZ, ZZ, {
                value: [...fZ],
                enumerable: !1,
                configurable: !0,
                writable: !0
              })
            }
            Object.defineProperty(aZ, bZ, {
              value: {
                ...QZ[bZ]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            })
          }
          return Object.defineProperty(ZZ, Symbol.metadata, {
            value: aZ,
            writable: !1,
            configurable: !0
          }), aZ
        },
        isValidInstance: ZZ => ZZ.constructor[Symbol.metadata] && Object.prototype.hasOwnProperty.call(ZZ.constructor[Symbol.metadata], SZ),
        getFields(ZZ) {
          const fZ = ZZ[Symbol.metadata],
            QZ = {};
          for (let aZ = 0; aZ <= fZ[SZ]; aZ++) QZ[fZ[aZ].name] = fZ[aZ].type;
          return QZ
        },
        hasViewTagAtIndex: (ZZ, fZ) => ZZ?.[eZ]?.includes(fZ),
        hasUnreliableAtIndex: (ZZ, fZ) => ZZ?.[XZ]?.includes(fZ),
        hasPatchOnlyAtIndex: (ZZ, fZ) => ZZ?.[dZ]?.includes(fZ),
        hasFullStateOnlyAtIndex: (ZZ, fZ) => ZZ?.[tZ]?.includes(fZ),
        hasStreamAtIndex: (ZZ, fZ) => ZZ?.[iZ]?.includes(fZ)
      },
      wf = (ZZ, fZ, QZ) => ZZ(fZ, QZ);
    class jf {
      dirtyLow = 0;
      dirtyHigh = 0;
      ops;
      constructor(ZZ) {
        this.ops = new Uint8Array(Math.max(ZZ + 1, 1))
      }
      record(ZZ, fZ) {
        const QZ = this.ops[ZZ];
        0 === QZ ? this.ops[ZZ] = fZ : (QZ === sZ.DELETE || QZ === sZ.ADD && fZ === sZ.DELETE_AND_ADD) && (this.ops[ZZ] = sZ.DELETE_AND_ADD), ZZ < 32 ? this.dirtyLow |= 1 << ZZ : this.dirtyHigh |= 1 << ZZ - 32
      }
      recordDelete(ZZ, fZ) {
        this.ops[ZZ] = fZ, ZZ < 32 ? this.dirtyLow |= 1 << ZZ : this.dirtyHigh |= 1 << ZZ - 32
      }
      recordRaw(ZZ, fZ) {
        this.record(ZZ, fZ)
      }
      operationAt(ZZ) {
        const fZ = this.ops[ZZ];
        return 0 === fZ ? void 0 : fZ
      }
      setOperationAt(ZZ, fZ) {
        this.ops[ZZ] = fZ
      }
      forEach(ZZ) {
        this.forEachWithCtx(ZZ, wf)
      }
      forEachWithCtx(ZZ, fZ) {
        let QZ = this.dirtyLow,
          aZ = this.dirtyHigh;
        const sZ = this.ops;
        for (; 0 !== QZ;) {
          const aZ = QZ & -QZ,
            GZ = 31 - Math.clz32(aZ);
          QZ ^= aZ, fZ(ZZ, GZ, sZ[GZ])
        }
        for (; 0 !== aZ;) {
          const QZ = aZ & -aZ,
            GZ = 31 - Math.clz32(QZ) + 32;
          aZ ^= QZ, fZ(ZZ, GZ, sZ[GZ])
        }
      }
      size() {
        return ZQ(this.dirtyLow) + ZQ(this.dirtyHigh)
      }
      has() {
        return 0 !== (this.dirtyLow | this.dirtyHigh)
      }
      reset() {
        this.dirtyLow = 0, this.dirtyHigh = 0, this.ops.fill(0)
      }
    }
    class Bf {
      WU = new Map;
      pureOps = [];
      record(ZZ, fZ) {
        const QZ = this.WU.get(ZZ);
        void 0 === QZ ? this.WU.set(ZZ, fZ) : (QZ === sZ.DELETE || QZ === sZ.ADD && fZ === sZ.DELETE_AND_ADD) && this.WU.set(ZZ, sZ.DELETE_AND_ADD)
      }
      recordDelete(ZZ, fZ) {
        this.WU.set(ZZ, fZ)
      }
      recordRaw(ZZ, fZ) {
        this.WU.set(ZZ, fZ)
      }
      recordPure(ZZ) {
        this.pureOps.push([this.WU.size, ZZ])
      }
      operationAt(ZZ) {
        return this.WU.get(ZZ)
      }
      setOperationAt(ZZ, fZ) {
        this.WU.has(ZZ) && this.WU.set(ZZ, fZ)
      }
      forEach(ZZ) {
        this.forEachWithCtx(ZZ, wf)
      }
      forEachWithCtx(ZZ, fZ) {
        const QZ = this.pureOps;
        if (QZ.length > 0) {
          let aZ = 0,
            sZ = 0;
          for (const [GZ, pZ] of this.WU) {
            for (; aZ < QZ.length && QZ[aZ][0] <= sZ;) {
              const sZ = QZ[aZ++][1];
              fZ(ZZ, -sZ, sZ)
            }
            fZ(ZZ, GZ, pZ), sZ++
          }
          for (; aZ < QZ.length;) {
            const sZ = QZ[aZ++][1];
            fZ(ZZ, -sZ, sZ)
          }
        } else
          for (const [aZ, sZ] of this.WU) fZ(ZZ, aZ, sZ)
      }
      size() {
        return this.WU.size + this.pureOps.length
      }
      has() {
        return this.WU.size > 0 || this.pureOps.length > 0
      }
      reset() {
        this.WU.clear(), this.pureOps.length = 0
      }
      shift(ZZ) {
        const fZ = new Map;
        for (const [QZ, aZ] of this.WU) fZ.set(QZ + ZZ, aZ);
        this.WU = fZ
      }
    }

    function ZQ(ZZ) {
      return 16843009 * ((ZZ = (858993459 & (ZZ -= ZZ >>> 1 & 1431655765)) + (ZZ >>> 2 & 858993459)) + (ZZ >>> 4) & 252645135) >>> 24
    }

    function fQ(ZZ) {
      if (void 0 === ZZ) return 0;
      let fZ = 0;
      for (let QZ = 0, aZ = ZZ.length; QZ < aZ; QZ++) {
        const aZ = ZZ[QZ];
        aZ < 32 && (fZ |= 1 << aZ)
      }
      return fZ
    }

    function QQ(ZZ) {
      const fZ = ZZ.constructor;
      if (Object.prototype.hasOwnProperty.call(fZ, AZ)) return fZ[AZ];
      const QZ = fZ[Symbol.metadata],
        aZ = xf.isValidInstance(ZZ),
        sZ = (QZ?.[eZ]?.length ?? 0) > 0,
        GZ = function(ZZ) {
          const fZ = [],
            QZ = [],
            aZ = [],
            sZ = [],
            GZ = ZZ?.[SZ];
          if (void 0 === GZ) return {
            names: fZ,
            types: QZ,
            tags: aZ,
            encoders: sZ
          };
          const pZ = ZZ[WZ];
          for (let yZ = 0; yZ <= GZ; yZ++) {
            const GZ = ZZ[yZ];
            void 0 !== GZ ? (fZ[yZ] = GZ.name, QZ[yZ] = GZ.type, aZ[yZ] = GZ.tag, sZ[yZ] = pZ?.[yZ]) : (fZ[yZ] = void 0, QZ[yZ] = void 0, aZ[yZ] = void 0, sZ[yZ] = void 0)
          }
          return {
            names: fZ,
            types: QZ,
            tags: aZ,
            encoders: sZ
          }
        }(QZ),
        pZ = aZ && !sZ ? void 0 : fZ[IZ],
        yZ = {
          encoder: fZ[NZ],
          filter: pZ,
          metadata: QZ,
          isSchema: aZ,
          filterBitmask: aZ ? fQ(QZ?.[eZ]) : 0,
          hasAnyFullStateOnly: (QZ?.[tZ]?.length ?? 0) > 0,
          hasAnyUnreliable: (QZ?.[XZ]?.length ?? 0) > 0,
          hasAnyStream: (QZ?.[iZ]?.length ?? 0) > 0,
          hasAnyView: sZ,
          fullStateOnlyBitmask: fQ(QZ?.[tZ]),
          unreliableBitmask: fQ(QZ?.[XZ]),
          streamBitmask: fQ(QZ?.[iZ]),
          names: GZ.names,
          types: GZ.types,
          tags: GZ.tags,
          encoders: GZ.encoders
        };
      return Object.defineProperty(fZ, AZ, {
        value: yZ,
        enumerable: !1,
        writable: !0,
        configurable: !0
      }), yZ
    }

    function aQ(ZZ, fZ) {
      if (void 0 !== ZZ.parentRef && fZ(ZZ.parentRef, ZZ._parentIndex)) return !0;
      for (let QZ = ZZ.extraParents; void 0 !== QZ; QZ = QZ.next)
        if (fZ(QZ.ref, QZ.index)) return !0;
      return !1
    }
    const sQ = (ZZ, fZ) => {
        ZZ.isFieldUnreliable(fZ) ? ZZ.ensureUnreliableRecorder().record(fZ, sZ.ADD) : ZZ.record(fZ, sZ.ADD)
      },
      GQ = (ZZ, fZ) => ZZ(fZ);

    function pQ(ZZ, fZ, QZ) {
      const aZ = ZZ.refTarget;
      if (void 0 !== aZ[qZ]) {
        if (ZZ.isPatchOnly) return;
        if (Array.isArray(aZ.items)) {
          const ZZ = aZ.items;
          for (let aZ = 0, sZ = ZZ.length; aZ < sZ; aZ++) void 0 !== ZZ[aZ] && QZ(fZ, aZ)
        } else if (void 0 !== aZ.journal)
          for (const [ZZ, sZ] of aZ.journal.keyByIndex) aZ.$items.has(sZ) && QZ(fZ, ZZ);
        else if (void 0 !== aZ.$items)
          for (const ZZ of aZ.$items.keys()) QZ(fZ, ZZ)
      } else {
        const sZ = ZZ.metadata;
        if (!sZ) return;
        const GZ = sZ[SZ] ?? -1,
          pZ = sZ[EZ],
          yZ = ZZ.encDescriptor.names;
        for (let ZZ = 0; ZZ <= GZ; ZZ++) {
          const sZ = yZ[ZZ];
          if (void 0 === sZ) continue;
          if (pZ && pZ.includes(ZZ)) continue;
          const GZ = aZ[sZ];
          void 0 !== GZ && null !== GZ && QZ(fZ, ZZ)
        }
      }
    }

    function yQ(ZZ, fZ, QZ, aZ) {
      ! function(ZZ, fZ, QZ) {
        if (!fZ) return;
        const aZ = fZ[uZ],
          sZ = !aZ._isSchema;
        let GZ;
        sZ ? (fZ = aZ.parent, QZ = aZ.parentIndex, GZ = fZ?.[uZ].metadata) : GZ = aZ.metadata;
        const pZ = (GZ?.[dZ]?.includes(QZ) ? SQ : 0) | (GZ?.[tZ]?.includes(QZ) ? LQ : 0),
          yZ = aZ.flags & XQ | pZ,
          rZ = ZZ.flags;
        ZZ.flags = rZ | yZ;
        yZ & ~rZ & LQ && (ZZ.reset(), ZZ.unreliableRecorder?.reset());
        const NZ = ZZ.root?.types;
        if (!NZ?.hasFilters) return;
        const gZ = GZ?.[eZ]?.includes(QZ) ?? !1,
          IZ = GZ?.[iZ]?.includes(QZ) ?? !1,
          CZ = aZ.isFiltered || gZ || IZ;
        if (ZZ.isFiltered = CZ, IZ && !sZ) {
          ZZ.isStreamCollection = !0;
          const fZ = Lf(ZZ.ref);
          if (void 0 === fZ.priority) {
            const ZZ = xf.getStreamPriority(GZ, QZ);
            void 0 !== ZZ && (fZ.priority = ZZ)
          }
          ZZ.root?.registerStream(ZZ.ref)
        }
        if (CZ) {
          const fZ = NQ(ZZ);
          ZZ.isVisibilitySharedWithParent = aZ.isFiltered && fZ && !IZ && (!gZ || sZ && GZ[QZ].tag !== qa)
        }
      }(ZZ, fZ, QZ), ZZ.isFullStateOnly || (ZZ.has() && ZZ.root?.enqueueChangeTree(ZZ), ZZ.unreliableRecorder?.has() && ZZ.root?.enqueueUnreliable(ZZ), ZZ.has() || ZZ.unreliableRecorder?.has() || ZZ.root?.enqueueChangeTree(ZZ))
    }

    function rQ(ZZ) {
      const fZ = ZZ.pendingFilterRefresh;
      for (let QZ = 0; QZ < fZ.length; QZ++) {
        const ZZ = fZ[QZ];
        0 !== (ZZ.flags & MQ) && gQ(ZZ)
      }
      fZ.length = 0
    }

    function NQ(ZZ) {
      return ZZ._isSchema || "string" !== typeof ZZ.refTarget[qZ]
    }

    function gQ(ZZ) {
      ZZ.flags &= ~MQ;
      const fZ = ZZ.root;
      if (void 0 === fZ || void 0 === ZZ.parentRef) return;
      const QZ = NQ(ZZ);
      let aZ = uQ(ZZ, ZZ.parentRef, ZZ._parentIndex, QZ);
      for (let GZ = ZZ.extraParents; void 0 !== GZ && aZ !== vQ; GZ = GZ.next) aZ |= uQ(ZZ, GZ.ref, GZ.index, QZ);
      if (0 === aZ) return;
      ZZ.isVisibilitySharedWithParent = 0 !== (aZ & KQ);
      const sZ = 0 === (aZ & CQ);
      sZ !== ZZ.isFiltered && (ZZ.isFiltered = sZ, sZ || ZZ.isFullStateOnly || (ZZ.forEachLiveWithCtx(ZZ, sQ), ZZ.has() && fZ.enqueueChangeTree(ZZ), ZZ.unreliableRecorder?.has() && fZ.enqueueUnreliable(ZZ)), ZZ.forEachChildWithCtx(ZZ, qQ))
    }
    const IQ = 1,
      CQ = 2,
      KQ = 4,
      vQ = IQ | CQ | KQ;

    function uQ(ZZ, fZ, QZ, aZ) {
      const sZ = fZ[uZ];
      if (sZ.root !== ZZ.root || ! function(ZZ, fZ, QZ) {
          const aZ = fZ.refTarget;
          if (fZ.isArray) {
            const fZ = aZ.items,
              sZ = fZ[QZ];
            if (void 0 !== sZ && sZ[uZ] === ZZ) return !0;
            for (let QZ = 0, aZ = fZ.length; QZ < aZ; QZ++) {
              const aZ = fZ[QZ];
              if (void 0 !== aZ && aZ[uZ] === ZZ) return !0
            }
            return !1
          }
          const sZ = fZ.getValue(QZ);
          return void 0 !== sZ && sZ[uZ] === ZZ
        }(ZZ, sZ, QZ)) return 0;
      sZ.flags & MQ && gQ(sZ);
      let GZ = IQ;
      if (sZ._isSchema) {
        void 0 !== sZ.encDescriptor.tags[QZ] || sZ.isFieldStream(QZ) || (sZ.isFiltered ? aZ && (GZ |= KQ) : GZ |= CQ)
      } else if (sZ.isFiltered) {
        if (aZ && !sZ.isStreamCollection) {
          const ZZ = sZ.parent?.[uZ];
          (ZZ?._isSchema ? ZZ.encDescriptor.tags[sZ.parentIndex] : void 0) !== qa && (GZ |= KQ)
        }
      } else GZ |= CQ;
      return GZ
    }
    const qQ = (ZZ, fZ, QZ) => {
      gQ(fZ)
    };

    function zQ(ZZ, fZ, QZ, aZ) {
      if (ZZ.addParent(fZ, aZ), !QZ) return;
      const sZ = QZ.add(ZZ);
      QZ !== ZZ.root && (ZZ.root = QZ, yQ(ZZ, fZ, aZ));
      const GZ = fZ?.[uZ];
      if (void 0 !== GZ && void 0 !== GZ.subscribedViews && void 0 !== fZ[qZ] && function(ZZ, fZ, QZ, aZ) {
          const sZ = ZZ.subscribedViews;
          if (void 0 === sZ) return;
          const GZ = ZZ.isStreamCollection,
            pZ = GZ ? ZZ.ref : void 0,
            yZ = GZ ? void 0 : QZ[uZ];
          for (let rZ = 0, NZ = sZ.length; rZ < NZ; rZ++) {
            let ZZ = sZ[rZ];
            for (; 0 !== ZZ;) {
              const QZ = ZZ & -ZZ;
              ZZ ^= QZ;
              const NZ = 32 * rZ + (31 - Math.clz32(QZ)),
                gZ = aZ.activeViews.get(NZ),
                IZ = gZ?.deref();
              void 0 !== IZ ? GZ ? Ef(pZ, NZ, fZ) : void 0 !== yZ && IZ.markVisible(yZ) : sZ[rZ] &= ~QZ
            }
          }
        }(GZ, aZ, ZZ.ref, QZ), sZ) {
        let fZ = JQ[cQ];
        void 0 === fZ && (fZ = {
          parentRef: void 0,
          root: void 0
        }, JQ[cQ] = fZ), fZ.parentRef = ZZ.ref, fZ.root = QZ, cQ++, oQ(ZZ, fZ, bQ), cQ--
      }
    }

    function hQ(ZZ, fZ, QZ) {
      ZZ(fZ, QZ)
    }

    function oQ(ZZ, fZ, QZ) {
      const aZ = ZZ.refTarget;
      if (aZ[qZ]) {
        if ("string" !== typeof aZ[qZ]) {
          const ZZ = aZ.items;
          if (void 0 !== ZZ)
            for (let aZ = 0, sZ = ZZ.length; aZ < sZ; aZ++) {
              const sZ = ZZ[aZ];
              sZ && QZ(fZ, sZ[uZ], aZ)
            } else {
              const ZZ = aZ.$items,
                sZ = aZ._collectionIndexes;
              for (const aZ of ZZ.keys()) {
                const GZ = ZZ.get(aZ);
                GZ && QZ(fZ, GZ[uZ], sZ?.[aZ] ?? aZ)
              }
            }
        }
      } else {
        const sZ = ZZ.metadata,
          GZ = sZ?.[LZ];
        if (!GZ) return;
        const pZ = ZZ.encDescriptor.names;
        for (let ZZ = 0, yZ = GZ.length; ZZ < yZ; ZZ++) {
          const sZ = GZ[ZZ],
            yZ = aZ[pZ[sZ]];
          yZ && QZ(fZ, yZ[uZ], sZ)
        }
      }
    }

    function nQ(ZZ, fZ, QZ) {
      fZ.root !== ZZ ? fZ.setRoot(ZZ) : ZZ.add(fZ)
    }
    const JQ = [];
    let cQ = 0;

    function bQ(ZZ, fZ, QZ) {
      if (fZ.root === ZZ.root) return ZZ.root.add(fZ), void ZZ.root.moveNextToParent(fZ);
      fZ.setParent(ZZ.parentRef, ZZ.root, QZ)
    }

    function AQ(ZZ, fZ, QZ) {
      const aZ = (3 & QZ) << 3;
      return QZ < 4 ? ZZ >>> aZ & 255 : fZ >>> aZ & 255
    }
    const WQ = (ZZ, fZ, QZ) => ZZ(fZ, QZ);
    const SQ = 16,
      LQ = 32,
      eQ = 128,
      MQ = 256,
      XQ = SQ | LQ;
    class dQ {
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
      set isFiltered(ZZ) {
        this.flags = ZZ ? 1 | this.flags : -2 & this.flags
      }
      get isVisibilitySharedWithParent() {
        return 0 !== (2 & this.flags)
      }
      set isVisibilitySharedWithParent(ZZ) {
        this.flags = ZZ ? 2 | this.flags : -3 & this.flags
      }
      get isNew() {
        return 0 !== (4 & this.flags)
      }
      set isNew(ZZ) {
        this.flags = ZZ ? 4 | this.flags : -5 & this.flags
      }
      get isUnreliable() {
        return 0 !== (8 & this.flags)
      }
      set isUnreliable(ZZ) {
        this.flags = ZZ ? 8 | this.flags : -9 & this.flags
      }
      get isPatchOnly() {
        return 0 !== (this.flags & SQ)
      }
      set isPatchOnly(ZZ) {
        this.flags = ZZ ? this.flags | SQ : this.flags & ~SQ
      }
      get isFullStateOnly() {
        return 0 !== (this.flags & LQ)
      }
      set isFullStateOnly(ZZ) {
        this.flags = ZZ ? this.flags | LQ : this.flags & ~LQ
      }
      get isStreamCollection() {
        return 0 !== (64 & this.flags)
      }
      set isStreamCollection(ZZ) {
        this.flags = ZZ ? 64 | this.flags : -65 & this.flags
      }
      get needsRestage() {
        return 0 !== (this.flags & eQ)
      }
      set needsRestage(ZZ) {
        this.flags = ZZ ? this.flags | eQ : -129 & this.flags
      }
      get hasFilteredFields() {
        return this.isFiltered || this.encDescriptor.hasAnyView
      }
      ensureUnreliableRecorder() {
        return void 0 === this.unreliableRecorder && (this.unreliableRecorder = this._isSchema ? new jf(this.metadata?.[SZ] ?? 0) : new Bf), this.unreliableRecorder
      }
      isFieldUnreliable(ZZ) {
        const fZ = this.encDescriptor;
        return !!fZ.hasAnyUnreliable && (ZZ < 32 ? 0 !== (fZ.unreliableBitmask & 1 << ZZ) : xf.hasUnreliableAtIndex(this.metadata, ZZ))
      }
      isFieldFullStateOnly(ZZ) {
        if (this.isFullStateOnly) return !0;
        const fZ = this.encDescriptor;
        return !!fZ.hasAnyFullStateOnly && (ZZ < 32 ? 0 !== (fZ.fullStateOnlyBitmask & 1 << ZZ) : xf.hasFullStateOnlyAtIndex(this.metadata, ZZ))
      }
      isFieldStream(ZZ) {
        const fZ = this.encDescriptor;
        return !!fZ.hasAnyStream && (ZZ < 32 ? 0 !== (fZ.streamBitmask & 1 << ZZ) : xf.hasStreamAtIndex(this.metadata, ZZ))
      }
      constructor(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ZZ;
        this.ref = ZZ, this.refTarget = fZ;
        const QZ = QQ(ZZ);
        this.encDescriptor = QZ, this.metadata = QZ.metadata;
        const aZ = QZ.isSchema;
        if (this._isSchema = aZ, this.ops = void 0, this.collDirty = void 0, this.collPureOps = void 0, aZ) {
          const ZZ = this.metadata?.[SZ] ?? 0;
          ZZ > 7 && (this.ops = new Uint8Array(ZZ + 1))
        } else this.collDirty = new Map
      }
      _opAt(ZZ) {
        const fZ = this.ops;
        if (void 0 !== fZ) return fZ[ZZ];
        const QZ = (3 & ZZ) << 3;
        return ZZ < 4 ? this.opsLow >>> QZ & 255 : this.opsHigh >>> QZ & 255
      }
      _opPut(ZZ, fZ) {
        const QZ = this.ops;
        if (void 0 !== QZ) return void(QZ[ZZ] = fZ);
        const aZ = (3 & ZZ) << 3,
          sZ = ~(255 << aZ);
        ZZ < 4 ? this.opsLow = this.opsLow & sZ | fZ << aZ : this.opsHigh = this.opsHigh & sZ | fZ << aZ
      }
      _markDirty(ZZ) {
        ZZ < 32 ? this.dirtyLow |= 1 << ZZ : this.dirtyHigh |= 1 << ZZ - 32
      }
      record(ZZ, fZ) {
        if (this._isSchema) {
          const QZ = this._opAt(ZZ);
          0 === QZ ? this._opPut(ZZ, fZ) : (QZ === sZ.DELETE || QZ === sZ.ADD && fZ === sZ.DELETE_AND_ADD) && this._opPut(ZZ, sZ.DELETE_AND_ADD), this._markDirty(ZZ)
        } else {
          const QZ = this.collDirty,
            aZ = QZ.get(ZZ);
          let GZ;
          GZ = void 0 === aZ ? fZ : aZ === sZ.DELETE || aZ === sZ.ADD && fZ === sZ.DELETE_AND_ADD ? sZ.DELETE_AND_ADD : aZ, QZ.set(ZZ, GZ)
        }
      }
      recordDelete(ZZ, fZ) {
        this._isSchema ? (this._opPut(ZZ, fZ), this._markDirty(ZZ)) : this.collDirty.set(ZZ, fZ)
      }
      recordRaw(ZZ, fZ) {
        this._isSchema ? (this._opPut(ZZ, fZ), this._markDirty(ZZ)) : this.collDirty.set(ZZ, fZ)
      }
      recordPure(ZZ) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): pure operations are not supported");
        (this.collPureOps ??= []).push([this.collDirty.size, ZZ])
      }
      operationAt(ZZ) {
        if (this._isSchema) {
          const fZ = this._opAt(ZZ);
          return 0 === fZ ? void 0 : fZ
        }
        return this.collDirty.get(ZZ)
      }
      setOperationAt(ZZ, fZ) {
        if (this._isSchema) this._opPut(ZZ, fZ);
        else {
          const QZ = this.collDirty;
          QZ.has(ZZ) && QZ.set(ZZ, fZ)
        }
      }
      forEach(ZZ) {
        this.forEachWithCtx(ZZ, WQ)
      }
      forEachWithCtx(ZZ, fZ) {
        if (this._isSchema) {
          let QZ = this.dirtyLow,
            aZ = this.dirtyHigh;
          const sZ = this.ops;
          if (void 0 !== sZ) {
            for (; 0 !== QZ;) {
              const aZ = QZ & -QZ,
                GZ = 31 - Math.clz32(aZ);
              QZ ^= aZ, fZ(ZZ, GZ, sZ[GZ])
            }
            for (; 0 !== aZ;) {
              const QZ = aZ & -aZ,
                GZ = 31 - Math.clz32(QZ) + 32;
              aZ ^= QZ, fZ(ZZ, GZ, sZ[GZ])
            }
          } else {
            const aZ = this.opsLow,
              sZ = this.opsHigh;
            for (; 0 !== QZ;) {
              const GZ = QZ & -QZ,
                pZ = 31 - Math.clz32(GZ);
              QZ ^= GZ, fZ(ZZ, pZ, AQ(aZ, sZ, pZ))
            }
          }
          return
        }
        const QZ = this.collDirty,
          aZ = this.collPureOps;
        if (void 0 !== aZ && aZ.length > 0) {
          let sZ = 0,
            GZ = 0;
          for (const [pZ, yZ] of QZ) {
            for (; sZ < aZ.length && aZ[sZ][0] <= GZ;) {
              const QZ = aZ[sZ++][1];
              fZ(ZZ, -QZ, QZ)
            }
            fZ(ZZ, pZ, yZ), GZ++
          }
          for (; sZ < aZ.length;) {
            const QZ = aZ[sZ++][1];
            fZ(ZZ, -QZ, QZ)
          }
        } else
          for (const [sZ, GZ] of QZ) fZ(ZZ, sZ, GZ)
      }
      size() {
        return this._isSchema ? ZQ(this.dirtyLow) + ZQ(this.dirtyHigh) : this.collDirty.size + (this.collPureOps?.length ?? 0)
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
      insertAt(ZZ, fZ) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): insertAt is not supported");
        const QZ = this.collDirty,
          aZ = new Map,
          GZ = !this.paused && !this.isFullStateOnly;
        if (ZZ > 0)
          for (const [sZ, pZ] of QZ) sZ < ZZ && aZ.set(sZ, pZ);
        if (GZ)
          for (let pZ = 0; pZ < fZ; pZ++) aZ.set(ZZ + pZ, sZ.ADD);
        for (const [sZ, pZ] of QZ) sZ >= ZZ && aZ.set(sZ + fZ, pZ);
        this.collDirty = aZ, GZ && this.root?.enqueueChangeTree(this)
      }
      removeAt(ZZ, fZ) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): removeAt is not supported");
        const QZ = this.collDirty,
          aZ = ZZ + fZ;
        let sZ = !1;
        for (const pZ of QZ.keys())
          if (pZ >= aZ) {
            sZ = !0;
            break
          } if (!sZ) {
          for (let fZ = ZZ; fZ < aZ; fZ++) QZ.delete(fZ);
          return
        }
        const GZ = new Map;
        for (const [pZ, yZ] of QZ) pZ < ZZ ? GZ.set(pZ, yZ) : pZ >= aZ && GZ.set(pZ - fZ, yZ);
        this.collDirty = GZ
      }
      unshift(ZZ) {
        this.insertAt(0, ZZ)
      }
      setRoot(ZZ) {
        ! function(ZZ, fZ) {
          ZZ.root = fZ;
          const QZ = fZ.add(ZZ);
          yQ(ZZ, ZZ.parent, ZZ.parentIndex), QZ && oQ(ZZ, fZ, nQ)
        }(this, ZZ)
      }
      setParent(ZZ, fZ, QZ) {
        zQ(this, ZZ, fZ, QZ)
      }
      forEachChild(ZZ) {
        oQ(this, ZZ, hQ)
      }
      forEachChildWithCtx(ZZ, fZ) {
        oQ(this, ZZ, fZ)
      }
      forEachLive(ZZ) {
        pQ(this, ZZ, GQ)
      }
      forEachLiveWithCtx(ZZ, fZ) {
        pQ(this, ZZ, fZ)
      }
      operation(ZZ) {
        this.paused || this.isFullStateOnly || (this.recordPure(ZZ), this.root?.enqueueChangeTree(this))
      }
      _routeAndRecord(ZZ, fZ, QZ) {
        if (!this.paused && !this.isFieldFullStateOnly(ZZ)) {
          if (this.isFieldUnreliable(ZZ) && !this.isNew) {
            const aZ = this.ensureUnreliableRecorder();
            return QZ ? aZ.recordRaw(ZZ, fZ) : aZ.record(ZZ, fZ), void this.root?.enqueueUnreliable(this)
          }
          QZ ? this.recordRaw(ZZ, fZ) : this.record(ZZ, fZ), this.root?.enqueueChangeTree(this)
        }
      }
      change(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sZ.ADD;
        this._routeAndRecord(ZZ, fZ, !1)
      }
      indexedOperation(ZZ, fZ) {
        this._routeAndRecord(ZZ, fZ, !0)
      }
      getChange(ZZ) {
        return this.operationAt(ZZ)
      }
      pause() {
        this.paused = !0
      }
      resume() {
        this.paused = !1
      }
      untracked(ZZ) {
        const fZ = this.paused;
        this.paused = !0;
        try {
          return ZZ()
        } finally {
          this.paused = fZ
        }
      }
      markDirty(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sZ.ADD;
        const QZ = this.paused;
        this.paused = !1;
        try {
          this.change(ZZ, fZ)
        } finally {
          this.paused = QZ
        }
      }
      getValue(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.refTarget[CZ](ZZ, fZ)
      }
      delete(ZZ, fZ) {
        if (void 0 === ZZ) {
          try {
            throw new Error(`@colyseus/schema ${this.ref.constructor.name}: trying to delete non-existing index '${ZZ}'`)
          } catch (ys) {
            console.warn(ys)
          }
          return
        }
        if (this.paused || this.isFieldFullStateOnly(ZZ)) return this.getValue(ZZ);
        const QZ = this.isFieldUnreliable(ZZ) && !this.isNew;
        QZ ? this.ensureUnreliableRecorder().recordDelete(ZZ, fZ ?? sZ.DELETE) : this.recordDelete(ZZ, fZ ?? sZ.DELETE);
        const aZ = this.getValue(ZZ);
        return aZ && aZ[uZ] && this.root?.remove(aZ[uZ]), QZ ? this.root?.enqueueUnreliable(this) : this.root?.enqueueChangeTree(this), aZ
      }
      endEncode() {
        this.reset(), this.changesNode = void 0, this._isSchema || this.refTarget[hZ]?.(), this.isNew = !1
      }
      endEncodeUnreliable() {
        this.unreliableRecorder?.reset(), this.unreliableChangesNode = void 0, this._isSchema || this.refTarget[hZ]?.()
      }
      discard() {
        this._isSchema || this.refTarget[hZ]?.(), this.reset(), this.unreliableRecorder?.reset()
      }
      discardAll() {
        const ZZ = ZZ => {
          if (ZZ < 0) return;
          const fZ = this.getValue(ZZ);
          fZ && fZ[uZ] && fZ[uZ].discardAll()
        };
        this.forEach(ZZ), this.unreliableRecorder?.forEach(ZZ), this.discard()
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
      addParent(ZZ, fZ) {
        ! function(ZZ, fZ, QZ) {
          if (ZZ.parentRef) {
            if (ZZ.parentRef[uZ] === fZ[uZ]) return void(ZZ._parentIndex = QZ);
            if (aQ(ZZ, ((ZZ, QZ) => ZZ[uZ] === fZ[uZ]))) return void(ZZ._parentIndex = QZ)
          }
          void 0 === ZZ.parentRef ? (ZZ.parentRef = fZ, ZZ._parentIndex = QZ) : (ZZ.extraParents = {
            ref: ZZ.parentRef,
            index: ZZ._parentIndex,
            next: ZZ.extraParents
          }, ZZ.parentRef = fZ, ZZ._parentIndex = QZ)
        }(this, ZZ, fZ)
      }
      setParentIndex(ZZ, fZ) {
        ! function(ZZ, fZ, QZ) {
          if (void 0 !== ZZ.extraParents)
            if (ZZ.parentRef[uZ] !== fZ[uZ]) {
              for (let aZ = ZZ.extraParents; void 0 !== aZ; aZ = aZ.next)
                if (aZ.ref[uZ] === fZ[uZ]) return void(aZ.index = QZ)
            } else ZZ._parentIndex = QZ;
          else ZZ._parentIndex = QZ
        }(this, ZZ, fZ)
      }
      removeParent() {
        return function(ZZ, fZ) {
          if (ZZ.parentRef && ZZ.parentRef[uZ] === fZ[uZ]) return ZZ.extraParents ? (ZZ.parentRef = ZZ.extraParents.ref, ZZ._parentIndex = ZZ.extraParents.index, ZZ.extraParents = ZZ.extraParents.next) : (ZZ.parentRef = void 0, ZZ._parentIndex = void 0), !0;
          let QZ = ZZ.extraParents,
            aZ = null;
          for (; QZ;) {
            if (QZ.ref[uZ] === fZ[uZ]) return aZ ? aZ.next = QZ.next : ZZ.extraParents = QZ.next, !0;
            aZ = QZ, QZ = QZ.next
          }
          return void 0 === ZZ.parentRef
        }(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.parent)
      }
      findParent(ZZ) {
        return function(ZZ, fZ) {
          if (void 0 !== ZZ.parentRef && fZ(ZZ.parentRef, ZZ._parentIndex)) return {
            ref: ZZ.parentRef,
            index: ZZ._parentIndex
          };
          for (let QZ = ZZ.extraParents; void 0 !== QZ; QZ = QZ.next)
            if (fZ(QZ.ref, QZ.index)) return {
              ref: QZ.ref,
              index: QZ.index
            }
        }(this, ZZ)
      }
      hasParent(ZZ) {
        return aQ(this, ZZ)
      }
      indexInParent(ZZ) {
        return function(ZZ, fZ) {
          if (ZZ.parentRef && ZZ.parentRef[uZ] === fZ[uZ]) return ZZ._parentIndex;
          for (let QZ = ZZ.extraParents; void 0 !== QZ; QZ = QZ.next)
            if (QZ.ref[uZ] === fZ[uZ]) return QZ.index
        }(this, ZZ)
      }
      getAllParents() {
        return function(ZZ) {
          const fZ = [];
          ZZ.parentRef && fZ.push({
            ref: ZZ.parentRef,
            index: ZZ._parentIndex
          });
          let QZ = ZZ.extraParents;
          for (; QZ;) fZ.push({
            ref: QZ.ref,
            index: QZ.index
          }), QZ = QZ.next;
          return fZ
        }(this)
      }
    }
    class EQ {
      ref;
      root = void 0;
      parentRef = void 0;
      paused = !1;
      isNew = !1;
      flags = 0;
      constructor(ZZ) {
        this.ref = ZZ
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
      untracked(ZZ) {
        return ZZ()
      }
      markDirty() {}
      forEachChild(ZZ) {
        const fZ = this.ref;
        if (fZ[qZ]) {
          if ("string" !== typeof fZ[qZ])
            for (const [QZ, aZ] of fZ.entries()) aZ && ZZ(aZ[uZ], fZ._collectionIndexes?.[QZ] ?? QZ);
          return
        }
        const QZ = fZ.constructor,
          aZ = QZ?.[Symbol.metadata];
        if (!aZ) return;
        const sZ = aZ[LZ] ?? [];
        for (let GZ = 0; GZ < sZ.length; GZ++) {
          const QZ = sZ[GZ],
            pZ = fZ[aZ[QZ].name];
          pZ && ZZ(pZ[uZ], QZ)
        }
      }
      forEachChildWithCtx(ZZ, fZ) {
        this.forEachChild(((QZ, aZ) => fZ(ZZ, QZ, aZ)))
      }
      forEachLive() {}
      forEachLiveWithCtx() {}
      forEach() {}
    }

    function tQ(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ZZ;
      var QZ;
      Object.defineProperty(ZZ, uZ, {
        value: (QZ = fZ, new EQ(QZ)),
        enumerable: !1,
        writable: !0
      })
    }

    function iQ(ZZ, fZ, QZ, aZ, GZ, pZ, rZ) {
      void 0 !== rZ ? rZ(fZ, aZ, pZ) : "string" === typeof QZ ? ff[QZ]?.(fZ, aZ, pZ) : null != QZ[Symbol.metadata] ? (ff.number(fZ, aZ[yZ], pZ), (GZ & sZ.ADD) === sZ.ADD && ZZ.tryEncodeTypeId(fZ, QZ, aZ.constructor, pZ)) : ff.number(fZ, aZ[yZ], pZ)
    }
    const HQ = function(ZZ, fZ, QZ, aZ, GZ, pZ, yZ, rZ) {
        if (fZ[pZ.offset++] = 255 & (aZ | GZ), GZ === sZ.DELETE) return;
        const NZ = QZ.encDescriptor,
          gZ = QZ.ref,
          IZ = gZ[JZ][aZ] ?? gZ[NZ.names[aZ]];
        iQ(ZZ, fZ, NZ.types[aZ], IZ, GZ, pZ, NZ.encoders[aZ])
      },
      PQ = function(ZZ, fZ, QZ, aZ, GZ, pZ) {
        if (fZ[pZ.offset++] = 255 & GZ, ff.number(fZ, aZ, pZ), GZ === sZ.DELETE) return;
        const yZ = QZ.ref;
        if ((GZ & sZ.ADD) === sZ.ADD) {
          const ZZ = yZ.$indexes.get(aZ);
          ff.string(fZ, ZZ, pZ)
        }
        iQ(ZZ, fZ, yZ[qZ], yZ[CZ](aZ), GZ, pZ)
      },
      UQ = function(ZZ, fZ, QZ, aZ, GZ, pZ) {
        if (fZ[pZ.offset++] = 255 & GZ, ff.number(fZ, aZ, pZ), GZ === sZ.DELETE) return;
        const yZ = QZ.ref;
        iQ(ZZ, fZ, yZ[qZ], yZ[CZ](aZ), GZ, pZ)
      },
      kQ = function(ZZ, fZ, QZ, aZ, GZ, pZ) {
        const yZ = QZ.ref;
        (GZ & sZ.ADD) === sZ.ADD && "function" === typeof yZ.set ? PQ(ZZ, fZ, QZ, aZ, GZ, pZ) : UQ(ZZ, fZ, QZ, aZ, GZ, pZ)
      },
      VQ = function(ZZ, fZ, QZ, aZ, GZ, pZ, rZ, NZ) {
        const gZ = QZ.refTarget,
          IZ = gZ[qZ],
          KZ = "string" !== typeof IZ;
        let vZ;
        if (NZ && QZ.isFiltered && KZ) {
          const ZZ = gZ.tmpItems[aZ];
          if (!ZZ) return;
          if (vZ = ZZ[yZ], GZ === sZ.DELETE) GZ = sZ.DELETE_BY_REFID;
          else if ((GZ & sZ.ADD) === sZ.ADD) GZ = sZ.ADD_BY_REFID;
          else if ((GZ & sZ.MOVE) === sZ.MOVE) return
        } else if (GZ === sZ.DELETE && KZ) {
          const ZZ = gZ.tmpItems[aZ];
          if (!ZZ) return;
          vZ = ZZ[yZ], GZ = sZ.DELETE_BY_REFID
        } else vZ = aZ;
        if (fZ[pZ.offset++] = 255 & GZ, ff.number(fZ, vZ, pZ), GZ === sZ.DELETE || GZ === sZ.DELETE_BY_REFID) return;
        iQ(ZZ, fZ, IZ, gZ[CZ](aZ, rZ), GZ, pZ)
      };

    function DQ(ZZ, fZ, QZ, aZ, GZ, pZ, rZ) {
      const NZ = ZZ.resyncVisited;
      let gZ = NZ.get(ZZ.currentRefId);
      if (void 0 === gZ && NZ.set(ZZ.currentRefId, gZ = new Set), gZ.add(aZ), void 0 !== GZ && QZ === sZ.ADD && GZ !== pZ) {
        const QZ = GZ[yZ];
        void 0 !== QZ && (ZZ.root.removeRef(QZ), rZ?.push({
          ref: fZ,
          refId: ZZ.currentRefId,
          op: sZ.DELETE,
          dynamicIndex: aZ,
          value: void 0,
          previousValue: GZ
        }))
      }
    }

    function YQ(ZZ, fZ, QZ, aZ) {
      const sZ = fZ[yZ];
      if (void 0 === sZ || QZ.has(sZ)) return;
      QZ.add(sZ);
      const GZ = fZ.constructor[Symbol.metadata],
        pZ = GZ?.[LZ];
      if (void 0 === pZ) return;
      const rZ = GZ[dZ];
      for (let yZ = 0; yZ < pZ.length; yZ++) {
        const sZ = pZ[yZ];
        if (void 0 !== rZ && rZ.includes(sZ)) continue;
        const NZ = GZ[sZ],
          gZ = fZ[NZ.name];
        gZ && (Xa.is(NZ.type) ? YQ(ZZ, gZ, QZ, aZ) : OQ(ZZ, gZ, QZ, aZ))
      }
    }

    function OQ(ZZ, fZ, QZ, aZ) {
      const GZ = fZ[zZ] ?? fZ,
        pZ = GZ[yZ];
      if (void 0 === pZ || QZ.has(pZ)) return;
      QZ.add(pZ);
      const rZ = ZZ.resyncVisited.get(pZ);
      if (void 0 === rZ) return;
      const NZ = ZZ.root;
      GZ[vZ](rZ, ((ZZ, QZ) => {
        aZ?.push({
          ref: fZ,
          refId: pZ,
          op: sZ.DELETE,
          dynamicIndex: QZ,
          value: void 0,
          previousValue: ZZ
        });
        const GZ = ZZ?.[yZ];
        void 0 !== GZ && NZ.removeRef(GZ)
      }), (fZ => {
        Xa.isSchema(fZ) && YQ(ZZ, fZ, QZ, aZ)
      }))
    }
    const FQ = 1,
      TQ = 2,
      RQ = 3,
      mQ = 4,
      lQ = 5;

    function xQ(ZZ, fZ, QZ, aZ, GZ, pZ, rZ, NZ, gZ) {
      const IZ = ZZ.root;
      let CZ;
      if ((fZ & sZ.DELETE) === sZ.DELETE) {
        const ZZ = GZ?.[yZ];
        void 0 !== ZZ && IZ.removeRef(ZZ), fZ !== sZ.DELETE_AND_ADD && QZ[KZ](aZ), CZ = void 0
      }
      if (fZ === sZ.DELETE);
      else if ("string" === typeof pZ) CZ = of [pZ](rZ, NZ);
      else if (Uf(pZ)) CZ = function(ZZ, fZ, QZ) {
        return Vf(ZZ, (0, of [ZZ.wire])(fZ, QZ))
      }(pZ.quantized, rZ, NZ);
      else if (Xa.is(pZ)) {
        const QZ = of.number(rZ, NZ);
        if (CZ = IZ.refs.get(QZ), (fZ & sZ.ADD) === sZ.ADD) {
          const aZ = ZZ.getInstanceType(rZ, NZ, pZ);
          CZ || (CZ = ZZ.createInstanceOfType(aZ)), IZ.addRef(QZ, CZ, CZ !== GZ || fZ === sZ.DELETE_AND_ADD && CZ === GZ)
        }
      } else {
        const QZ = (vZ = Object.keys(pZ)[0], nf[vZ]),
          aZ = of.number(rZ, NZ);
        null !== ZZ.resyncVisited && function(ZZ, fZ) {
          const QZ = ZZ.resyncVisited;
          QZ.has(fZ) || QZ.set(fZ, new Set)
        }(ZZ, aZ);
        const KZ = IZ.refs.has(aZ) ? GZ || IZ.refs.get(aZ) : QZ.constructor.initializeForDecoder();
        if (CZ = KZ.clone(!0), CZ[qZ] = Object.values(pZ)[0], GZ) {
          let ZZ = GZ[yZ];
          if (void 0 !== ZZ && aZ !== ZZ) {
            (fZ & sZ.DELETE) !== sZ.DELETE && IZ.removeRef(ZZ);
            const QZ = GZ.entries();
            let aZ;
            for (;
              (aZ = QZ.next()) && !aZ.done;) {
              const [fZ, QZ] = aZ.value;
              "object" === typeof QZ && (ZZ = QZ[yZ]), gZ?.push({
                ref: GZ,
                refId: ZZ,
                op: sZ.DELETE,
                field: fZ,
                value: void 0,
                previousValue: QZ
              })
            }
          }
        }
        IZ.addRef(aZ, CZ, KZ !== GZ || fZ === sZ.DELETE_AND_ADD && KZ === GZ)
      }
      var vZ;
      return CZ
    }
    const wQ = function(ZZ, fZ, QZ, aZ, sZ) {
        const GZ = fZ[QZ.offset++],
          pZ = aZ.constructor[Symbol.metadata],
          yZ = GZ >> 6 << 6,
          rZ = GZ % (yZ || 255),
          NZ = pZ[rZ];
        if (void 0 === NZ) return console.warn("@colyseus/schema: field not defined at", {
          index: rZ,
          ref: aZ.constructor.name,
          metadata: pZ
        }), -1;
        const gZ = !0 === NZ.deprecated,
          IZ = gZ ? void 0 : aZ[CZ](rZ),
          KZ = xQ(ZZ, yZ, aZ, rZ, IZ, NZ.type, fZ, QZ, sZ);
        gZ || (null !== KZ && void 0 !== KZ && (aZ[NZ.name] = KZ), IZ !== KZ && sZ?.push({
          ref: aZ,
          refId: ZZ.currentRefId,
          op: yZ,
          field: NZ.name,
          value: KZ,
          previousValue: IZ
        }))
      },
      jQ = function(ZZ, fZ, QZ, aZ, GZ) {
        const pZ = aZ[zZ] ?? aZ,
          yZ = fZ[QZ.offset++];
        if (yZ === sZ.CLEAR) return ZZ.removeChildRefs(pZ, GZ), void pZ.clear();
        const rZ = of.number(fZ, QZ),
          NZ = pZ[qZ],
          gZ = pZ.constructor.COLLECTION_KIND;
        let IZ;
        (yZ & sZ.ADD) === sZ.ADD ? gZ === FQ ? (IZ = of.string(fZ, QZ), pZ.setIndex(rZ, IZ)) : IZ = rZ : IZ = pZ.getIndex(rZ);
        const KZ = pZ[CZ](rZ),
          vZ = xQ(ZZ, yZ, aZ, rZ, KZ, NZ, fZ, QZ, GZ);
        if (null !== ZZ.resyncVisited && DQ(ZZ, aZ, yZ, IZ, KZ, vZ, GZ), null !== vZ && void 0 !== vZ) switch (gZ) {
          case FQ:
            pZ.$items.set(IZ, vZ);
            break;
          case TQ:
            pZ.$setAt(rZ, vZ, null !== ZZ.resyncVisited && yZ === sZ.ADD ? sZ.REPLACE : yZ);
            break;
          case RQ:
          case mQ:
          case lQ:
            pZ.$items.has(rZ) || (pZ.$items.set(rZ, vZ), "number" === typeof pZ.$refId && rZ >= pZ.$refId && (pZ.$refId = rZ + 1));
            break;
          default:
            console.warn(`@colyseus/schema: missing COLLECTION_KIND on ${pZ.constructor?.name} \u2014 item at index ${rZ} was not stored.`)
        }
        KZ !== vZ && GZ?.push({
          ref: aZ,
          refId: ZZ.currentRefId,
          op: yZ,
          dynamicIndex: IZ,
          value: vZ,
          previousValue: KZ
        })
      },
      BQ = function(ZZ, fZ, QZ, aZ, GZ) {
        const pZ = aZ[zZ] ?? aZ;
        let yZ, rZ = fZ[QZ.offset++];
        if (rZ === sZ.CLEAR) return ZZ.removeChildRefs(pZ, GZ), void pZ.clear();
        if (rZ === sZ.REVERSE) return void pZ.items.reverse();
        if (rZ === sZ.DELETE_BY_REFID) {
          const rZ = of.number(fZ, QZ),
            NZ = ZZ.root.refs.get(rZ);
          if (void 0 === NZ) return;
          if (ZZ.root.removeRef(rZ), yZ = pZ.findIndex((ZZ => ZZ === NZ)), -1 === yZ) return;
          return pZ[KZ](yZ), void GZ?.push({
            ref: aZ,
            refId: ZZ.currentRefId,
            op: sZ.DELETE,
            dynamicIndex: yZ,
            value: void 0,
            previousValue: NZ
          })
        }
        if (rZ === sZ.ADD_BY_REFID) {
          const aZ = of.number(fZ, QZ),
            sZ = ZZ.root.refs.get(aZ);
          sZ && (yZ = pZ.findIndex((ZZ => ZZ === sZ))), -1 !== yZ && void 0 !== yZ || (yZ = pZ.length)
        } else yZ = of.number(fZ, QZ);
        const NZ = pZ[qZ];
        let gZ = yZ;
        const IZ = pZ.items[yZ],
          CZ = xQ(ZZ, rZ, aZ, yZ, IZ, NZ, fZ, QZ, GZ);
        null !== ZZ.resyncVisited && DQ(ZZ, aZ, rZ, yZ, IZ, CZ, GZ), null !== CZ && void 0 !== CZ && CZ !== IZ && pZ.$setAt(yZ, CZ, null !== ZZ.resyncVisited && rZ === sZ.ADD ? sZ.REPLACE : rZ), IZ !== CZ && GZ?.push({
          ref: aZ,
          refId: ZZ.currentRefId,
          op: rZ,
          dynamicIndex: gZ,
          value: CZ,
          previousValue: IZ
        })
      };
    class Za extends Error {}

    function fa(ZZ, fZ, QZ, aZ) {
      if (!(ZZ instanceof fZ)) throw new Za(`a '${fZ.name}' was expected, but '${ZZ&&ZZ.constructor.name}' was provided in ${QZ.constructor.name}#${aZ}`)
    }
    const Qa = (ZZ, fZ) => {
        const QZ = ZZ.toString(),
          aZ = fZ.toString();
        return QZ < aZ ? -1 : QZ > aZ ? 1 : 0
      },
      aa = {
        get: (ZZ, fZ) => "symbol" === typeof fZ || isNaN(fZ) ? Reflect.get(ZZ, fZ) : ZZ.items[fZ],
        set: (ZZ, fZ, QZ) => {
          if ("symbol" !== typeof fZ && !isNaN(fZ)) {
            if (void 0 === QZ || null === QZ) ZZ.$deleteAt(fZ);
            else {
              let aZ;
              if (QZ[uZ]) {
                fa(QZ, ZZ[qZ], ZZ, fZ);
                const GZ = ZZ.items[fZ];
                ZZ.isMovingItems ? (aZ = ZZ.$wireIndex(Number(fZ)), void 0 !== GZ ? QZ[uZ].isNew ? ZZ[uZ].indexedOperation(aZ, sZ.MOVE_AND_ADD) : (ZZ[uZ].getChange(aZ) & sZ.DELETE) === sZ.DELETE ? ZZ[uZ].indexedOperation(aZ, sZ.DELETE_AND_MOVE) : ZZ[uZ].indexedOperation(aZ, sZ.MOVE) : QZ[uZ].isNew && ZZ[uZ].indexedOperation(aZ, sZ.ADD), QZ[uZ].setParent(ZZ, ZZ[uZ].root, aZ)) : aZ = ZZ.$changeAt(Number(fZ), QZ), void 0 !== GZ && GZ[uZ].root?.remove(GZ[uZ])
              } else aZ = ZZ.$changeAt(Number(fZ), QZ);
              ZZ.items[fZ] = QZ, void 0 !== aZ && (ZZ.tmpItems[aZ] = QZ)
            }
            return !0
          }
          return Reflect.set(ZZ, fZ, QZ)
        },
        deleteProperty: (ZZ, fZ) => ("number" === typeof fZ ? ZZ.$deleteAt(fZ) : delete ZZ[fZ], !0),
        has: (ZZ, fZ) => "symbol" === typeof fZ || isNaN(Number(fZ)) ? Reflect.has(ZZ, fZ) : Reflect.has(ZZ.items, fZ)
      };
    class sa {
      [uZ];
      [yZ];
      [zZ];
      [qZ];
      items = [];
      tmpItems = [];
      deletedIndexes = [];
      isMovingItems = !1;
      _needsCompaction = !1;
      static[NZ] = VQ;
      static[gZ] = BQ;
      static COLLECTION_KIND = TQ;
      static[IZ](ZZ, fZ, QZ) {
        if (!QZ) return !0;
        const aZ = ZZ[zZ] ?? ZZ;
        return "string" === typeof aZ[qZ] || QZ.isChangeTreeVisible(aZ.tmpItems[fZ]?.[uZ])
      }
      static is(ZZ) {
        return Array.isArray(ZZ) || void 0 !== ZZ.array
      }
      static from(ZZ) {
        return new sa(...Array.from(ZZ))
      }
      constructor() {
        this[qZ] = void 0, this[zZ] = this;
        const ZZ = new Proxy(this, aa);
        return Object.defineProperty(this, uZ, {
          value: new dQ(ZZ, this),
          enumerable: !1,
          writable: !0
        }), arguments.length > 0 && this.push(...arguments), ZZ
      }
      static initializeForDecoder() {
        const ZZ = Object.create(sa.prototype);
        ZZ.items = [], ZZ.isMovingItems = !1, ZZ._needsCompaction = !1, ZZ[qZ] = void 0, ZZ[zZ] = ZZ;
        const fZ = new Proxy(ZZ, aa);
        return tQ(ZZ, fZ), fZ
      }
      set length(ZZ) {
        0 === ZZ ? this.clear() : ZZ < this.items.length ? this.splice(ZZ, this.length - ZZ) : console.warn("ArraySchema: can't set .length to a higher value than its length.")
      }
      get length() {
        return this.items.length
      }
      pauseTracking() {
        this[uZ].pause()
      }
      resumeTracking() {
        this[uZ].resume()
      }
      untracked(ZZ) {
        return this[uZ].untracked(ZZ)
      }
      get isTrackingPaused() {
        return this[uZ].paused
      }
      push() {
        const ZZ = this[zZ],
          fZ = ZZ.items,
          QZ = ZZ.tmpItems,
          aZ = ZZ[uZ],
          GZ = ZZ[qZ];
        let pZ = QZ.length;
        for (let yZ = 0, rZ = arguments.length; yZ < rZ; yZ++, pZ++) {
          const rZ = yZ < 0 || arguments.length <= yZ ? void 0 : arguments[yZ];
          if (void 0 === rZ || null === rZ) return;
          "object" === typeof rZ && GZ && fa(rZ, GZ, ZZ, yZ), aZ.indexedOperation(pZ, sZ.ADD), fZ.push(rZ), QZ.push(rZ), rZ[uZ]?.setParent(this, aZ.root, pZ)
        }
        return pZ
      }
      pop() {
        const ZZ = this[zZ],
          fZ = ZZ.tmpItems,
          QZ = ZZ.deletedIndexes;
        let aZ = -1;
        for (let GZ = fZ.length - 1; GZ >= 0; GZ--)
          if (!0 !== QZ[GZ]) {
            aZ = GZ;
            break
          } if (aZ < 0) return;
        const sZ = ZZ.$isUnsentAdd(aZ);
        return ZZ[uZ].delete(aZ), sZ ? ZZ.$cancelAdd(aZ) : QZ[aZ] = !0, ZZ.items.pop()
      }
      at(ZZ) {
        return ZZ < 0 && (ZZ += this.length), this.items[ZZ]
      }
      $wireIndex(ZZ) {
        const fZ = this.deletedIndexes;
        if (0 === fZ.length) return ZZ;
        const QZ = this.tmpItems;
        let aZ = 0;
        for (let sZ = 0; sZ < QZ.length; sZ++)
          if (!0 !== fZ[sZ]) {
            if (aZ === ZZ) return sZ;
            aZ++
          } return QZ.length + (ZZ - aZ)
      }
      $isUnsentAdd(ZZ) {
        const fZ = this[uZ];
        return 0 === (576 & fZ.flags) && !fZ.paused && "string" !== typeof this[qZ] && fZ.operationAt(ZZ) === sZ.ADD
      }
      $cancelAdd(ZZ) {
        let fZ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const QZ = this[uZ],
          aZ = this.tmpItems[ZZ];
        this.tmpItems.splice(ZZ, 1), this.deletedIndexes.length > 0 && this.deletedIndexes.splice(ZZ, 1), QZ.removeAt(ZZ, 1);
        const sZ = aZ?.[uZ];
        void 0 !== sZ && void 0 === sZ.root && sZ.removeParent(this), fZ && this.$reindexChildren(ZZ)
      }
      $reindexChildren(ZZ, fZ) {
        if (!this[uZ].hasFilteredFields) return;
        if ("string" === typeof this[qZ]) return;
        const QZ = this.tmpItems,
          aZ = QZ.length;
        if (void 0 !== fZ)
          for (; ZZ < aZ && QZ[ZZ] === fZ[ZZ];) ZZ++;
        for (let sZ = ZZ; sZ < aZ; sZ++) QZ[sZ]?.[uZ]?.setParentIndex(this, sZ)
      }
      $changeAt(ZZ, fZ) {
        if (void 0 === fZ || null === fZ) return void console.error("ArraySchema items cannot be null nor undefined; Use `splice(index, 1)` instead.");
        if (this.items[ZZ] === fZ) return;
        const QZ = void 0 !== this.items[ZZ] ? "object" === typeof fZ ? sZ.DELETE_AND_ADD : sZ.REPLACE : sZ.ADD,
          aZ = this.$wireIndex(ZZ),
          GZ = this[uZ];
        return GZ.change(aZ, QZ), fZ[uZ]?.setParent(this, GZ.root, aZ), aZ
      }
      $deleteAt(ZZ, fZ) {
        this[uZ].delete(this.$wireIndex(ZZ), fZ)
      }
      $setAt(ZZ, fZ, QZ) {
        QZ === sZ.ADD && void 0 !== this.items[ZZ] ? this.items.splice(ZZ, 0, fZ) : QZ === sZ.DELETE_AND_MOVE ? (this.items.splice(ZZ, 1), this.items[ZZ] = fZ) : (ZZ > this.items.length && (this._needsCompaction = !0), this.items[ZZ] = fZ)
      }
      clear() {
        const ZZ = this[zZ];
        if (0 === ZZ.items.length) return;
        const fZ = ZZ[uZ];
        fZ.forEachChild(((ZZ, QZ) => {
          fZ.root?.remove(ZZ)
        })), fZ.discard(), fZ.operation(sZ.CLEAR), ZZ.items.length = 0, ZZ.tmpItems.length = 0
      } [oZ]() {
        const ZZ = this[zZ] ?? this,
          fZ = ZZ[uZ];
        if (fZ.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed ArraySchema (pooling not supported).");
        const QZ = ZZ.items;
        for (let aZ = 0; aZ < QZ.length; aZ++) QZ[aZ]?.[oZ]?.();
        ZZ.items.length = 0, ZZ.tmpItems.length = 0, ZZ.deletedIndexes.length = 0, fZ.recycle(), ZZ[yZ] = void 0
      }
      concat() {
        return new sa(...this.items.concat(...arguments))
      }
      join(ZZ) {
        return this.items.join(ZZ)
      }
      reverse() {
        const ZZ = this[zZ],
          fZ = ZZ[uZ];
        if (fZ.has() || ZZ.deletedIndexes.length > 0) {
          const fZ = ZZ.items.slice().reverse();
          return this.clear(), this.push(...fZ), this
        }
        return fZ.operation(sZ.REVERSE), ZZ.items.reverse(), ZZ.tmpItems.reverse(), ZZ.$reindexChildren(0), this
      }
      shift() {
        const ZZ = this[zZ],
          fZ = ZZ.items;
        if (0 === fZ.length) return;
        const QZ = ZZ[uZ],
          aZ = ZZ.deletedIndexes;
        let GZ = 0;
        for (; !0 === aZ[GZ];) GZ++;
        const pZ = ZZ.$isUnsentAdd(GZ);
        return QZ.delete(GZ, sZ.DELETE), pZ ? ZZ.$cancelAdd(GZ) : aZ[GZ] = !0, fZ.shift()
      }
      slice(ZZ, fZ) {
        const QZ = new sa;
        return QZ.push(...this.items.slice(ZZ, fZ)), QZ
      }
      sort() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Qa;
        const fZ = this[zZ];
        fZ.isMovingItems = !0;
        const QZ = fZ[uZ];
        return fZ.items.sort(ZZ).forEach(((ZZ, fZ) => QZ.change(fZ, sZ.REPLACE))), fZ.tmpItems.sort(ZZ), fZ.$reindexChildren(0), fZ.isMovingItems = !1, this
      }
      splice(ZZ, fZ) {
        const QZ = this[zZ],
          aZ = QZ[uZ],
          GZ = QZ.items,
          pZ = QZ.tmpItems,
          yZ = QZ.deletedIndexes,
          rZ = GZ.length,
          NZ = pZ.length;
        for (var gZ = arguments.length, IZ = new Array(gZ > 2 ? gZ - 2 : 0), CZ = 2; CZ < gZ; CZ++) IZ[CZ - 2] = arguments[CZ];
        const KZ = IZ.length,
          vZ = [];
        for (let sZ = 0; sZ < NZ; sZ++) !0 !== yZ[sZ] && vZ.push(sZ);
        let qZ;
        if (rZ > ZZ) {
          void 0 === fZ && (fZ = rZ - ZZ);
          for (let GZ = ZZ; GZ < ZZ + fZ; GZ++) {
            const ZZ = vZ[GZ],
              fZ = QZ.$isUnsentAdd(ZZ);
            aZ.delete(ZZ, sZ.DELETE), fZ ? (qZ ??= []).push(ZZ) : yZ[ZZ] = !0
          }
        } else fZ = 0;
        if (KZ > 0) {
          const GZ = vZ[ZZ] ?? rZ,
            NZ = Math.min(KZ, fZ);
          for (let ZZ = 0; ZZ < NZ; ZZ++) {
            const fZ = GZ + ZZ;
            let QZ;
            const rZ = void 0 !== qZ ? qZ.indexOf(fZ) : -1; - 1 !== rZ ? (qZ.splice(rZ, 1), QZ = sZ.ADD) : QZ = yZ[fZ] ? sZ.DELETE_AND_ADD : sZ.ADD, aZ.indexedOperation(fZ, QZ), pZ[fZ] = IZ[ZZ], yZ[fZ] = !1, IZ[ZZ][uZ]?.setParent(this, aZ.root, fZ)
          }
          const gZ = KZ - NZ;
          if (gZ > 0) {
            const ZZ = GZ + NZ;
            aZ.insertAt(ZZ, gZ);
            for (let fZ = 0; fZ < gZ; fZ++) IZ[NZ + fZ][uZ]?.setParent(this, aZ.root, ZZ + fZ);
            yZ.length > 0 && yZ.splice(ZZ, 0, ...new Array(gZ).fill(!1)), pZ.splice(ZZ, 0, ...IZ.slice(NZ)), QZ.$reindexChildren(ZZ + gZ)
          }
        }
        if (void 0 !== qZ && qZ.length > 0) {
          for (let ZZ = qZ.length - 1; ZZ >= 0; ZZ--) QZ.$cancelAdd(qZ[ZZ], !1);
          QZ.$reindexChildren(qZ[0])
        }
        return aZ.root?.enqueueChangeTree(aZ), GZ.splice(ZZ, fZ, ...IZ)
      }
      unshift() {
        const ZZ = this[zZ],
          fZ = ZZ[uZ];
        fZ.unshift(arguments.length);
        for (let aZ = 0; aZ < arguments.length; aZ++)(aZ < 0 || arguments.length <= aZ ? void 0 : arguments[aZ])?.[uZ]?.setParent(this, fZ.root, aZ);
        const QZ = ZZ.deletedIndexes;
        return QZ.length > 0 && QZ.unshift(...new Array(arguments.length).fill(!1)), ZZ.tmpItems.unshift(...arguments), ZZ.$reindexChildren(arguments.length), ZZ.items.unshift(...arguments)
      }
      indexOf(ZZ, fZ) {
        return this.items.indexOf(ZZ, fZ)
      }
      lastIndexOf(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length - 1;
        return this.items.lastIndexOf(ZZ, fZ)
      }
      every(ZZ, fZ) {
        return this.items.every(ZZ, fZ)
      }
      some(ZZ, fZ) {
        return this.items.some(ZZ, fZ)
      }
      forEach(ZZ, fZ) {
        return this.items.forEach(ZZ, fZ)
      }
      map(ZZ, fZ) {
        return this.items.map(ZZ, fZ)
      }
      filter(ZZ, fZ) {
        return this.items.filter(ZZ, fZ)
      }
      reduce(ZZ, fZ) {
        return this.items.reduce.apply(this.items, arguments)
      }
      reduceRight(ZZ, fZ) {
        return this.items.reduceRight.apply(this.items, arguments)
      }
      find(ZZ, fZ) {
        return this.items.find(ZZ, fZ)
      }
      findIndex(ZZ, fZ) {
        return this.items.findIndex(ZZ, fZ)
      }
      fill(ZZ, fZ, QZ) {
        throw new Error("ArraySchema#fill() not implemented")
      }
      copyWithin(ZZ, fZ, QZ) {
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
        return sa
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
      includes(ZZ, fZ) {
        return this.items.includes(ZZ, fZ)
      }
      flatMap(ZZ, fZ) {
        throw new Error("ArraySchema#flatMap() is not supported.")
      }
      flat(ZZ) {
        throw new Error("ArraySchema#flat() is not supported.")
      }
      findLast() {
        return this.items.findLast.apply(this.items, arguments)
      }
      findLastIndex() {
        for (var ZZ = arguments.length, fZ = new Array(ZZ), QZ = 0; QZ < ZZ; QZ++) fZ[QZ] = arguments[QZ];
        return this.items.findLastIndex.apply(this.items, arguments)
      }
      with(ZZ, fZ) {
        const QZ = this.items.slice();
        return ZZ < 0 && (ZZ += this.length), QZ[ZZ] = fZ, new sa(...QZ)
      }
      toReversed() {
        return this.items.slice().reverse()
      }
      toSorted(ZZ) {
        return this.items.slice().sort(ZZ)
      }
      toSpliced(ZZ, fZ) {
        for (var QZ = arguments.length, aZ = new Array(QZ > 2 ? QZ - 2 : 0), sZ = 2; sZ < QZ; sZ++) aZ[sZ - 2] = arguments[sZ];
        const GZ = this.items.slice();
        return GZ.splice.apply(GZ, arguments), GZ
      }
      shuffle() {
        return this.move((ZZ => {
          let fZ = this.items.length;
          for (; 0 != fZ;) {
            let ZZ = Math.floor(Math.random() * fZ);
            fZ--, [this[fZ], this[ZZ]] = [this[ZZ], this[fZ]]
          }
        }))
      }
      move(ZZ) {
        return this.isMovingItems = !0, ZZ(this), this.isMovingItems = !1, this
      } [CZ](ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const QZ = this[zZ] ?? this;
        return fZ || QZ.deletedIndexes[ZZ] ? QZ.items[ZZ] : QZ.tmpItems[ZZ] || QZ.items[ZZ]
      } [KZ](ZZ) {
        const fZ = this[zZ] ?? this;
        fZ.items[ZZ] = void 0, fZ._needsCompaction = !0
      } [hZ]() {
        const ZZ = this.tmpItems;
        this.tmpItems = this.items.slice(), this.deletedIndexes.length > 0 && (this.$reindexChildren(0, ZZ), this.deletedIndexes.length = 0)
      } [nZ]() {
        const ZZ = this[zZ] ?? this;
        ZZ._needsCompaction && (ZZ._needsCompaction = !1, ZZ.items = ZZ.items.filter((ZZ => void 0 !== ZZ)))
      } [vZ](ZZ, fZ, QZ) {
        const aZ = this[zZ] ?? this,
          sZ = aZ.items;
        let GZ = !1;
        for (let pZ = 0; pZ < sZ.length; pZ++) {
          const yZ = sZ[pZ];
          ZZ.has(pZ) ? QZ(yZ) : (GZ = !0, fZ(yZ, pZ), aZ[KZ](pZ))
        }
        GZ && aZ[nZ]()
      }
      toArray() {
        return this.items.slice(0)
      }
      toJSON() {
        return this.toArray().map((ZZ => "function" === typeof ZZ.toJSON ? ZZ.toJSON() : ZZ))
      }
      clone(ZZ) {
        let fZ;
        return ZZ ? (fZ = new sa, fZ.push(...this.items)) : fZ = new sa(...this.map((ZZ => ZZ[uZ] ? ZZ.clone() : ZZ))), fZ
      }
    }
    bf("array", {
      constructor: sa
    });
    class Ga {
      keyByIndex = new Map;
      indexByKey = Object.create(null);
      nextIndex = 0;
      snapshots;
      indexOf(ZZ) {
        const fZ = this.indexByKey[ZZ];
        return void 0 === fZ ? void 0 : fZ
      }
      assign(ZZ) {
        const fZ = this.nextIndex++;
        return this.indexByKey[ZZ] = fZ, this.keyByIndex.set(fZ, ZZ), fZ
      }
      snapshot(ZZ, fZ) {
        (this.snapshots ??= new Map).set(ZZ, fZ)
      }
      forgetSnapshot(ZZ) {
        this.snapshots?.delete(ZZ)
      }
      snapshotAt(ZZ) {
        return this.snapshots?.get(ZZ)
      }
      setIndex(ZZ, fZ) {
        this.keyByIndex.set(ZZ, fZ), this.indexByKey[fZ] = ZZ
      }
      keyOf(ZZ) {
        return this.keyByIndex.get(ZZ)
      }
      cleanupAfterEncode() {
        if (void 0 !== this.snapshots) {
          for (const [ZZ] of this.snapshots) {
            const fZ = this.keyByIndex.get(ZZ);
            void 0 !== fZ && (delete this.indexByKey[fZ], this.keyByIndex.delete(ZZ))
          }
          this.snapshots.clear()
        }
      }
      reset() {
        this.indexByKey = Object.create(null), this.keyByIndex.clear(), this.snapshots?.clear(), this.nextIndex = 0
      }
    }
    class pa {
      [uZ];
      [yZ];
      childType;
      [qZ];
      $items = new Map;
      journal = new Ga;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(ZZ) {
        (this._stream ??= Sf()).maxPerTick = ZZ
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(ZZ) {
        (this._stream ??= Sf()).priority = ZZ
      }
      get $indexes() {
        return this.journal.keyByIndex
      }
      get _collectionIndexes() {
        return this.journal.indexByKey
      }
      static[NZ] = PQ;
      static[gZ] = jQ;
      static COLLECTION_KIND = FQ;
      static[IZ](ZZ, fZ, QZ) {
        if (!QZ || "string" === typeof ZZ[qZ]) return !0;
        const aZ = ZZ[CZ](fZ) ?? ZZ.journal.snapshotAt(fZ);
        return QZ.isChangeTreeVisible(aZ[uZ])
      }
      static is(ZZ) {
        return void 0 !== ZZ.map
      }
      constructor(ZZ) {
        if (Object.defineProperty(this, uZ, {
            value: new dQ(this),
            enumerable: !1,
            writable: !0
          }), this[qZ] = void 0, ZZ)
          if (ZZ instanceof Map || ZZ instanceof pa) ZZ.forEach(((ZZ, fZ) => this.set(fZ, ZZ)));
          else
            for (const fZ in ZZ) this.set(fZ, ZZ[fZ])
      }
      static initializeForDecoder() {
        const ZZ = Object.create(pa.prototype);
        return ZZ.$items = new Map, ZZ.journal = new Ga, ZZ[qZ] = void 0, tQ(ZZ), ZZ
      } [Symbol.iterator]() {
        return this.$items[Symbol.iterator]()
      }
      get[Symbol.toStringTag]() {
        return this.$items[Symbol.toStringTag]
      }
      static get[Symbol.species]() {
        return pa
      }
      set(ZZ, fZ) {
        if (void 0 === fZ || null === fZ) throw new Error(`MapSchema#set('${ZZ}', ${fZ}): trying to set ${fZ} value on '${ZZ}'.`);
        "object" === typeof fZ && this[qZ] && fa(fZ, this[qZ], this, ZZ), ZZ = ZZ.toString();
        const QZ = this[uZ],
          aZ = void 0 !== fZ[uZ],
          GZ = this.journal;
        let pZ, yZ = GZ.indexOf(ZZ);
        if (void 0 !== yZ) {
          pZ = sZ.REPLACE;
          const QZ = this.$items.get(ZZ);
          if (QZ === fZ) return;
          aZ && (pZ = sZ.DELETE_AND_ADD, void 0 !== QZ && QZ[uZ].root?.remove(QZ[uZ])), void 0 !== GZ.snapshotAt(yZ) && GZ.forgetSnapshot(yZ)
        } else yZ = GZ.assign(ZZ), pZ = sZ.ADD;
        return this.$items.set(ZZ, fZ), pZ === sZ.ADD && QZ.isStreamCollection ? void 0 !== QZ.root && ef(this, QZ.root, yZ) : QZ.change(yZ, pZ), aZ && fZ[uZ].setParent(this, QZ.root, yZ), this
      }
      get(ZZ) {
        return this.$items.get(ZZ)
      }
      getOrInsert(ZZ, fZ) {
        return this.$items.has(ZZ) ? this.$items.get(ZZ) : (this.set(ZZ, fZ), fZ)
      }
      getOrInsertComputed(ZZ, fZ) {
        if (this.$items.has(ZZ)) return this.$items.get(ZZ);
        const QZ = fZ(ZZ);
        return this.set(ZZ, QZ), QZ
      }
      delete(ZZ) {
        if (!this.$items.has(ZZ)) return !1;
        const fZ = this.journal.indexOf(ZZ),
          QZ = this.$items.get(ZZ),
          aZ = this[uZ];
        if (aZ.isStreamCollection) {
          const sZ = aZ.root;
          let GZ = !1;
          return void 0 !== sZ && (GZ = Mf(this, sZ, this[yZ], fZ)), void 0 !== QZ?.[uZ] && sZ?.remove(QZ[uZ]), this.$items.delete(ZZ), GZ || this.journal.snapshot(fZ, QZ), !0
        }
        return this.journal.snapshot(fZ, QZ), aZ.delete(fZ), this.$items.delete(ZZ)
      }
      clear() {
        const ZZ = this[uZ];
        ZZ.discard(), ZZ.forEachChild(((fZ, QZ) => {
          ZZ.root?.remove(fZ)
        })), this.journal.reset(), this.$items.clear(), ZZ.operation(sZ.CLEAR)
      } [oZ]() {
        const ZZ = this[uZ];
        if (ZZ.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed MapSchema (pooling not supported).");
        this.$items.forEach((ZZ => ZZ?.[oZ]?.())), this.$items.clear(), this.journal.reset(), ZZ.recycle(), this[yZ] = void 0
      }
      has(ZZ) {
        return this.$items.has(ZZ)
      }
      forEach(ZZ) {
        this.$items.forEach(ZZ)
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
        this[uZ].pause()
      }
      resumeTracking() {
        this[uZ].resume()
      }
      untracked(ZZ) {
        return this[uZ].untracked(ZZ)
      }
      get isTrackingPaused() {
        return this[uZ].paused
      }
      setIndex(ZZ, fZ) {
        this.journal.setIndex(ZZ, fZ)
      }
      getIndex(ZZ) {
        return this.journal.keyOf(ZZ)
      } [CZ](ZZ) {
        const fZ = this.journal.keyOf(ZZ);
        return void 0 !== fZ ? this.$items.get(fZ) : void 0
      } [KZ](ZZ) {
        const fZ = this.journal.keyOf(ZZ);
        void 0 !== fZ && (this.$items.delete(fZ), this.journal.keyByIndex.delete(ZZ))
      } [vZ](ZZ, fZ, QZ) {
        let aZ = null;
        if (this.$items.forEach(((sZ, GZ) => {
            ZZ.has(GZ) ? QZ(sZ) : ((aZ ??= new Set).add(GZ), fZ(sZ, GZ))
          })), null !== aZ) {
          aZ.forEach((ZZ => {
            this.$items.delete(ZZ), delete this.journal.indexByKey[ZZ]
          }));
          const ZZ = [];
          this.journal.keyByIndex.forEach(((fZ, QZ) => {
            aZ.has(fZ) && ZZ.push(QZ)
          }));
          for (let fZ = 0; fZ < ZZ.length; fZ++) this.journal.keyByIndex.delete(ZZ[fZ])
        }
      } [hZ]() {
        this.journal.cleanupAfterEncode()
      }
      _dropView(ZZ) {
        tf(this, ZZ)
      }
      _unregister() {}
      toJSON() {
        return Object.fromEntries(Array.from(this, (ZZ => {
          let [fZ, QZ] = ZZ;
          return [fZ, "function" === typeof QZ.toJSON ? QZ.toJSON() : QZ]
        })))
      }
      clone(ZZ) {
        let fZ;
        return ZZ ? fZ = Object.assign(new pa, this) : (fZ = new pa, this.forEach(((ZZ, QZ) => {
          ZZ[uZ] ? fZ.set(QZ, ZZ.clone()) : fZ.set(QZ, ZZ)
        }))), fZ
      }
    }
    bf("map", {
      constructor: pa
    });
    class ya {
      [uZ];
      [yZ];
      [qZ];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(ZZ) {
        (this._stream ??= Sf()).maxPerTick = ZZ
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(ZZ) {
        (this._stream ??= Sf()).priority = ZZ
      }
      static[NZ] = UQ;
      static[gZ] = jQ;
      static COLLECTION_KIND = mQ;
      static[IZ](ZZ, fZ, QZ) {
        return !QZ || "string" === typeof ZZ[qZ] || QZ.isChangeTreeVisible((ZZ[CZ](fZ) ?? ZZ.deletedItems[fZ])[uZ])
      }
      static is(ZZ) {
        return void 0 !== ZZ.collection
      }
      constructor(ZZ) {
        Object.defineProperty(this, uZ, {
          value: new dQ(this),
          enumerable: !1,
          writable: !0
        }), this[qZ] = void 0, ZZ && ZZ.forEach((ZZ => this.add(ZZ)))
      }
      static initializeForDecoder() {
        const ZZ = Object.create(ya.prototype);
        return ZZ.$items = new Map, ZZ.deletedItems = {}, ZZ.$refId = 0, ZZ[qZ] = void 0, tQ(ZZ), ZZ
      }
      add(ZZ) {
        const fZ = this.$refId++,
          QZ = this[uZ];
        return this.$items.set(fZ, ZZ), QZ.isStreamCollection ? void 0 !== QZ.root && ef(this, QZ.root, fZ) : QZ.change(fZ), void 0 !== ZZ[uZ] && ZZ[uZ].setParent(this, QZ.root, fZ), fZ
      }
      at(ZZ) {
        const fZ = Array.from(this.$items.keys())[ZZ];
        return this.$items.get(fZ)
      }
      entries() {
        return this.$items.entries()
      }
      delete(ZZ) {
        const fZ = this.$items.entries();
        let QZ, aZ;
        for (;
          (aZ = fZ.next()) && !aZ.done;)
          if (ZZ === aZ.value[1]) {
            QZ = aZ.value[0];
            break
          } if (void 0 === QZ) return !1;
        const sZ = this[uZ];
        if (sZ.isStreamCollection) {
          const ZZ = sZ.root,
            fZ = this.$items.get(QZ);
          return void 0 !== ZZ && Mf(this, ZZ, this[yZ], QZ), void 0 !== fZ?.[uZ] && ZZ?.remove(fZ[uZ]), this.deletedItems[QZ] = fZ, this.$items.delete(QZ)
        }
        return this.deletedItems[QZ] = sZ.delete(QZ), this.$items.delete(QZ)
      }
      clear() {
        const ZZ = this[uZ];
        ZZ.discard(), ZZ.forEachChild(((fZ, QZ) => {
          ZZ.root?.remove(fZ)
        })), this.$items.clear(), ZZ.operation(sZ.CLEAR)
      } [oZ]() {
        const ZZ = this[uZ];
        if (ZZ.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed CollectionSchema (pooling not supported).");
        this.$items.forEach((ZZ => ZZ?.[oZ]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, ZZ.recycle(), this[yZ] = void 0
      }
      has(ZZ) {
        return Array.from(this.$items.values()).some((fZ => fZ === ZZ))
      }
      forEach(ZZ) {
        this.$items.forEach(((fZ, QZ, aZ) => ZZ(fZ, QZ, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[uZ].pause()
      }
      resumeTracking() {
        this[uZ].resume()
      }
      untracked(ZZ) {
        return this[uZ].untracked(ZZ)
      }
      get isTrackingPaused() {
        return this[uZ].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(ZZ, fZ) {}
      getIndex(ZZ) {
        return ZZ
      } [CZ](ZZ) {
        return this.$items.get(ZZ)
      } [KZ](ZZ) {
        this.$items.delete(ZZ)
      } [vZ](ZZ, fZ, QZ) {
        let aZ = null;
        if (this.$items.forEach(((sZ, GZ) => {
            ZZ.has(GZ) ? QZ(sZ) : ((aZ ??= []).push(GZ), fZ(sZ, GZ))
          })), null !== aZ)
          for (let sZ = 0; sZ < aZ.length; sZ++) this[KZ](aZ[sZ])
      } [hZ]() {
        for (const ZZ in this.deletedItems) delete this.deletedItems[ZZ]
      }
      _dropView(ZZ) {
        tf(this, ZZ)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const ZZ = [];
        return this.forEach(((fZ, QZ) => {
          ZZ.push("function" === typeof fZ.toJSON ? fZ.toJSON() : fZ)
        })), ZZ
      }
      clone(ZZ) {
        let fZ;
        return ZZ ? fZ = Object.assign(new ya, this) : (fZ = new ya, this.forEach((ZZ => {
          ZZ[uZ] ? fZ.add(ZZ.clone()) : fZ.add(ZZ)
        }))), fZ
      }
    }
    bf("collection", {
      constructor: ya
    });
    class ra {
      [uZ];
      [yZ];
      [qZ];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(ZZ) {
        (this._stream ??= Sf()).maxPerTick = ZZ
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(ZZ) {
        (this._stream ??= Sf()).priority = ZZ
      }
      static[NZ] = UQ;
      static[gZ] = jQ;
      static COLLECTION_KIND = RQ;
      static[IZ](ZZ, fZ, QZ) {
        return !QZ || "string" === typeof ZZ[qZ] || QZ.isVisible((ZZ[CZ](fZ) ?? ZZ.deletedItems[fZ])[uZ])
      }
      static is(ZZ) {
        return void 0 !== ZZ.set
      }
      constructor(ZZ) {
        Object.defineProperty(this, uZ, {
          value: new dQ(this),
          enumerable: !1,
          writable: !0
        }), this[qZ] = void 0, ZZ && ZZ.forEach((ZZ => this.add(ZZ)))
      }
      static initializeForDecoder() {
        const ZZ = Object.create(ra.prototype);
        return ZZ.$items = new Map, ZZ.deletedItems = {}, ZZ.$refId = 0, ZZ[qZ] = void 0, tQ(ZZ), ZZ
      }
      add(ZZ) {
        if (this.has(ZZ)) return !1;
        const fZ = this.$refId++,
          QZ = this[uZ];
        return this.$items.set(fZ, ZZ), QZ.isStreamCollection ? void 0 !== QZ.root && ef(this, QZ.root, fZ) : QZ.change(fZ, sZ.ADD), void 0 !== ZZ[uZ] && ZZ[uZ].setParent(this, QZ.root, fZ), fZ
      }
      entries() {
        return this.$items.entries()
      }
      delete(ZZ) {
        const fZ = this.$items.entries();
        let QZ, aZ;
        for (;
          (aZ = fZ.next()) && !aZ.done;)
          if (ZZ === aZ.value[1]) {
            QZ = aZ.value[0];
            break
          } if (void 0 === QZ) return !1;
        const sZ = this[uZ];
        if (sZ.isStreamCollection) {
          const ZZ = sZ.root,
            fZ = this.$items.get(QZ);
          return void 0 !== ZZ && Mf(this, ZZ, this[yZ], QZ), void 0 !== fZ?.[uZ] && ZZ?.remove(fZ[uZ]), this.deletedItems[QZ] = fZ, this.$items.delete(QZ)
        }
        return this.deletedItems[QZ] = sZ.delete(QZ), this.$items.delete(QZ)
      }
      clear() {
        const ZZ = this[uZ];
        ZZ.discard(), this.$items.clear(), ZZ.operation(sZ.CLEAR)
      } [oZ]() {
        const ZZ = this[uZ];
        if (ZZ.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed SetSchema (pooling not supported).");
        this.$items.forEach((ZZ => ZZ?.[oZ]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, ZZ.recycle(), this[yZ] = void 0
      }
      has(ZZ) {
        const fZ = this.$items.values();
        let QZ, aZ = !1;
        for (;
          (QZ = fZ.next()) && !QZ.done;)
          if (ZZ === QZ.value) {
            aZ = !0;
            break
          } return aZ
      }
      forEach(ZZ) {
        this.$items.forEach(((fZ, QZ, aZ) => ZZ(fZ, QZ, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[uZ].pause()
      }
      resumeTracking() {
        this[uZ].resume()
      }
      untracked(ZZ) {
        return this[uZ].untracked(ZZ)
      }
      get isTrackingPaused() {
        return this[uZ].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(ZZ, fZ) {}
      getIndex(ZZ) {
        return ZZ
      } [CZ](ZZ) {
        return this.$items.get(ZZ)
      } [KZ](ZZ) {
        this.$items.delete(ZZ)
      } [vZ](ZZ, fZ, QZ) {
        let aZ = null;
        if (this.$items.forEach(((sZ, GZ) => {
            ZZ.has(GZ) ? QZ(sZ) : ((aZ ??= []).push(GZ), fZ(sZ, GZ))
          })), null !== aZ)
          for (let sZ = 0; sZ < aZ.length; sZ++) this[KZ](aZ[sZ])
      } [hZ]() {
        for (const ZZ in this.deletedItems) delete this.deletedItems[ZZ]
      }
      _dropView(ZZ) {
        tf(this, ZZ)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const ZZ = [];
        return this.forEach(((fZ, QZ) => {
          ZZ.push("function" === typeof fZ.toJSON ? fZ.toJSON() : fZ)
        })), ZZ
      }
      clone(ZZ) {
        let fZ;
        return ZZ ? fZ = Object.assign(new ra, this) : (fZ = new ra, this.forEach((ZZ => {
          ZZ[uZ] ? fZ.add(ZZ.clone()) : fZ.add(ZZ)
        }))), fZ
      }
    }
    bf("set", {
      constructor: ra
    });
    class Na {
      [uZ];
      [yZ];
      [qZ];
      $items = new Map;
      $nextPosition = 0;
      _itemIndex = new Map;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(ZZ) {
        (this._stream ??= Sf()).maxPerTick = ZZ
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(ZZ) {
        (this._stream ??= Sf()).priority = ZZ
      }
      static $isStream = !0;
      static[NZ] = UQ;
      static[gZ] = jQ;
      static COLLECTION_KIND = lQ;
      static[IZ](ZZ, fZ, QZ) {
        if (!QZ) return !0;
        const aZ = ZZ[CZ](fZ);
        return void 0 !== aZ && QZ.isVisible(aZ[uZ])
      }
      static is(ZZ) {
        return ZZ && void 0 !== ZZ.stream
      }
      constructor() {
        Object.defineProperty(this, uZ, {
          value: new dQ(this),
          enumerable: !1,
          writable: !0
        }), this[qZ] = void 0
      }
      static initializeForDecoder() {
        const ZZ = Object.create(Na.prototype);
        return ZZ.$items = new Map, ZZ.$nextPosition = 0, ZZ._itemIndex = new Map, ZZ[qZ] = void 0, tQ(ZZ), ZZ
      }
      add(ZZ) {
        if (this._itemIndex.has(ZZ)) return -1;
        const fZ = this.$nextPosition++;
        this.$items.set(fZ, ZZ), this._itemIndex.set(ZZ, fZ);
        const QZ = this[uZ].root;
        return void 0 !== ZZ[uZ] && ZZ[uZ].setParent(this, QZ, fZ), void 0 !== QZ && ef(this, QZ, fZ), fZ
      }
      remove(ZZ) {
        const fZ = this._itemIndex.get(ZZ);
        if (void 0 === fZ) return !1;
        this._itemIndex.delete(ZZ), this.$items.delete(fZ);
        const QZ = this[uZ].root;
        return void 0 !== QZ && (Mf(this, QZ, this[yZ], fZ), void 0 !== ZZ[uZ] && QZ.remove(ZZ[uZ])), !0
      }
      has(ZZ) {
        return this._itemIndex.has(ZZ)
      }
      clear() {
        const ZZ = this[uZ].root;
        if (void 0 !== ZZ) {
          ! function(ZZ, fZ, QZ) {
            const aZ = ZZ._stream;
            if (void 0 !== aZ) {
              aZ.broadcastPending.clear();
              for (const ZZ of aZ.sentBroadcast) aZ.broadcastDeletes.add(ZZ);
              aZ.sentBroadcast.clear(), fZ.forEachActiveView((ZZ => {
                aZ.pendingByView.get(ZZ.id)?.clear();
                const fZ = aZ.sentByView.get(ZZ.id);
                if (void 0 !== fZ && fZ.size > 0) {
                  let aZ = ZZ.changes.get(QZ);
                  void 0 === aZ && (aZ = new Map, ZZ.changes.set(QZ, aZ));
                  for (const ZZ of fZ) aZ.set(ZZ, sZ.DELETE);
                  fZ.clear()
                }
              }))
            }
          }(this, ZZ, this[yZ]);
          for (const fZ of this.$items.values()) void 0 !== fZ[uZ] && ZZ.remove(fZ[uZ])
        }
        this.$items.clear(), this._itemIndex.clear()
      }
      forEach(ZZ) {
        for (const [fZ, QZ] of this.$items) ZZ(QZ, fZ, this)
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
      setIndex(ZZ, fZ) {}
      getIndex(ZZ) {
        return ZZ
      } [CZ](ZZ) {
        return this.$items.get(ZZ)
      } [KZ](ZZ) {
        const fZ = this.$items.get(ZZ);
        void 0 !== fZ && (this._itemIndex.delete(fZ), this.$items.delete(ZZ))
      } [vZ]() {} [hZ]() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const ZZ = [];
        return this.forEach((fZ => {
          ZZ.push("function" === typeof fZ?.toJSON ? fZ.toJSON() : fZ)
        })), ZZ
      }
      clone(ZZ) {
        if (ZZ) {
          return Object.assign(new Na, this)
        }
        const fZ = new Na;
        return fZ.maxPerTick = this.maxPerTick, this.forEach((ZZ => {
          fZ.add("function" === typeof ZZ?.clone ? ZZ.clone() : ZZ)
        })), fZ
      }
      _dropView(ZZ) {
        tf(this, ZZ)
      }
      _unregister() {}
    }
    bf("stream", {
      constructor: Na
    });
    class ga {
      [cZ] = !0;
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
      constructor(ZZ) {
        this._type = ZZ
      }
      default (ZZ) {
        return this._default = ZZ, this._hasDefault = !0, this
      }
      view(ZZ) {
        return this._view = ZZ ?? -1, this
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
        const ZZ = this._type;
        if (ZZ && "object" === typeof ZZ && void 0 !== ZZ.array) throw new Error(Wf);
        return this._stream = !0, this
      }
      priority(ZZ) {
        return this._streamPriority = ZZ, this
      }
      deprecated() {
        let ZZ = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._deprecated = !0, this._deprecatedThrows = ZZ, this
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

    function Ia(ZZ) {
      return null != ZZ && !0 === ZZ[cZ]
    }

    function Ca(ZZ) {
      return () => new ga(ZZ)
    }

    function Ka(ZZ) {
      if (Ia(ZZ)) {
        const fZ = ZZ._type;
        throw new Error(`t.array/map/set/collection(): a t.* builder is not a valid element type \u2014 ${"string"===typeof fZ?`use the type name instead: t.array("${fZ}")`:'collections accept a Schema class or a primitive type name ("string", "number", \u2026)'}.`)
      }
      return ZZ
    }

    function va(ZZ) {
      return new ga({
        quantized: Pf(ZZ)
      })
    }
    const ua = Object.freeze({
        string: Ca("string"),
        number: Ca("number"),
        boolean: Ca("boolean"),
        int8: Ca("int8"),
        uint8: Ca("uint8"),
        int16: Ca("int16"),
        uint16: Ca("uint16"),
        int32: Ca("int32"),
        uint32: Ca("uint32"),
        int64: Ca("int64"),
        uint64: Ca("uint64"),
        float32: Ca("float32"),
        float64: Ca("float64"),
        bigint64: Ca("bigint64"),
        biguint64: Ca("biguint64"),
        ref: ZZ => new ga(ZZ),
        array: ZZ => new ga({
          array: Ka(ZZ)
        }),
        map: ZZ => new ga({
          map: Ka(ZZ)
        }),
        set: ZZ => new ga({
          set: Ka(ZZ)
        }),
        collection: ZZ => new ga({
          collection: Ka(ZZ)
        }),
        stream: ZZ => {
          const fZ = new ga({
            stream: Ka(ZZ)
          });
          return fZ._stream = !0, fZ
        },
        quantized: va,
        angle: ZZ => va({
          min: 0,
          max: 2 * Math.PI,
          mode: "wrap",
          bits: ZZ?.bits ?? 16
        })
      }),
      qa = -1;

    function za(ZZ) {
      return Yf.register(ZZ), ZZ
    }

    function ha() {
      let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : qa;
      return function(fZ, QZ) {
        const aZ = xf.initialize(fZ.constructor);
        xf.setTag(aZ, QZ, ZZ)
      }
    }

    function oa(ZZ, fZ) {
      const QZ = xf.initialize(ZZ.constructor);
      xf.setUnreliable(QZ, fZ)
    }

    function na(ZZ, fZ) {
      const QZ = xf.initialize(ZZ.constructor);
      xf.setPatchOnly(QZ, fZ)
    }

    function Ja(ZZ, fZ) {
      const QZ = xf.initialize(ZZ.constructor);
      xf.setFullStateOnly(QZ, fZ)
    }

    function ca(ZZ, fZ) {
      return function(QZ, aZ) {
        const sZ = QZ.constructor;
        if (!ZZ) throw new Error(`${sZ.name}: @type() reference provided for "${aZ}" is undefined. Make sure you don't have any circular dependencies.`);
        ZZ = Ff(ZZ, `${sZ.name}.${aZ}`), Yf.register(sZ);
        const GZ = Object.getPrototypeOf(sZ)[Symbol.metadata],
          pZ = xf.initialize(sZ);
        let yZ = pZ[aZ];
        if (void 0 !== pZ[yZ]) {
          if (pZ[yZ].deprecated) return;
          if (void 0 !== pZ[yZ].type) {
            const ZZ = new Error(`@colyseus/schema: Duplicate '${aZ}' definition on '${sZ.name}'.\nCheck @type() annotation`);
            throw new Error(`${ZZ.message} ${ZZ.stack.split("\n")[4].trim()}`)
          }
        } else yZ = pZ[SZ] ?? (GZ && GZ[SZ]) ?? -1, yZ++;
        if (fZ && fZ.manual) xf.addField(pZ, yZ, aZ, ZZ, {
          enumerable: !0,
          configurable: !0,
          writable: !0
        });
        else {
          const {
            complexTypeKlass: fZ,
            childType: QZ
          } = Of(ZZ);
          xf.addField(pZ, yZ, aZ, ZZ, Aa(aZ, yZ, QZ, fZ))
        }
        pZ[bZ][aZ] && Object.defineProperty(QZ, aZ, pZ[bZ][aZ]), ("string" === typeof ZZ || Uf(ZZ)) && (pZ[WZ] || Object.defineProperty(pZ, WZ, {
          value: [],
          enumerable: !1,
          configurable: !0,
          writable: !0
        }), pZ[WZ][yZ] = "string" === typeof ZZ ? ff[ZZ] : Df(ZZ.quantized))
      }
    }
    const ba = {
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

    function Aa(ZZ, fZ, QZ, aZ) {
      let GZ;
      return GZ = aZ ? function(ZZ, fZ, QZ, aZ) {
        const GZ = aZ.constructor === sa,
          pZ = aZ.constructor === pa;
        return function(ZZ) {
          const aZ = this[JZ],
            yZ = aZ[fZ];
          if (ZZ !== yZ) {
            if (void 0 !== ZZ && null !== ZZ) {
              if (!GZ || ZZ instanceof sa)
                if (!pZ || ZZ instanceof pa) ZZ[qZ] = QZ;
                else {
                  const fZ = new pa;
                  if (fZ[qZ] = QZ, ZZ instanceof Map) ZZ.forEach(((ZZ, QZ) => fZ.set(QZ, ZZ)));
                  else
                    for (const QZ in ZZ) fZ.set(QZ, ZZ[QZ]);
                  ZZ = fZ
                }
              else {
                const fZ = new sa;
                fZ[qZ] = QZ, fZ.push(...ZZ), ZZ = fZ
              }
              const aZ = this[uZ],
                NZ = this.constructor;
              void 0 !== yZ && null !== yZ && yZ[uZ] ? (aZ.root?.remove(yZ[uZ]), NZ[rZ](aZ, fZ, sZ.DELETE_AND_ADD)) : NZ[rZ](aZ, fZ, sZ.ADD), ZZ[uZ]?.setParent(this, aZ.root, fZ)
            } else void 0 !== yZ && null !== yZ && this[uZ].delete(fZ);
            aZ[fZ] = ZZ
          }
        }
      }(0, fZ, QZ, aZ) : "string" === typeof QZ ? function(ZZ, fZ, QZ) {
        const aZ = ba[QZ],
          GZ = "string" === QZ,
          pZ = "boolean" === QZ;
        return function(QZ) {
          const yZ = this[JZ],
            NZ = yZ[fZ];
          if (QZ !== NZ) {
            if (void 0 !== QZ && null !== QZ) {
              if (!pZ && void 0 !== aZ && typeof QZ !== aZ && (!GZ || null !== QZ)) {
                const fZ = QZ && QZ.constructor ? ` (${QZ.constructor.name})` : "";
                throw new Za(`a '${aZ}' was expected, but '${JSON.stringify(QZ)}'${fZ} was provided in ${this.constructor.name}#${ZZ}`)
              }
              this.constructor[rZ](this[uZ], fZ, sZ.ADD)
            } else void 0 !== NZ && null !== NZ && this[uZ].delete(fZ);
            yZ[fZ] = QZ
          }
        }
      }(ZZ, fZ, QZ) : Uf(QZ) ? function(ZZ, fZ, QZ) {
        return function(aZ) {
          const GZ = this[JZ],
            pZ = GZ[fZ];
          if (void 0 !== aZ && null !== aZ) {
            if ("number" !== typeof aZ) throw new Za(`a 'number' was expected, but '${JSON.stringify(aZ)}' was provided in ${this.constructor.name}#${ZZ}`);
            if ((aZ = Vf(QZ, kf(QZ, aZ))) === pZ) return;
            this.constructor[rZ](this[uZ], fZ, sZ.ADD)
          } else {
            if (aZ === pZ) return;
            void 0 !== pZ && null !== pZ && this[uZ].delete(fZ)
          }
          GZ[fZ] = aZ
        }
      }(ZZ, fZ, QZ.quantized) : function(ZZ, fZ, QZ) {
        return function(aZ) {
          const GZ = this[JZ],
            pZ = GZ[fZ];
          if (aZ !== pZ) {
            if (void 0 !== aZ && null !== aZ) {
              fa(aZ, QZ, this, ZZ);
              const GZ = this[uZ],
                yZ = this.constructor;
              void 0 !== pZ && null !== pZ && pZ[uZ] ? (GZ.root?.remove(pZ[uZ]), yZ[rZ](GZ, fZ, sZ.DELETE_AND_ADD)) : yZ[rZ](GZ, fZ, sZ.ADD), aZ[uZ]?.setParent(this, GZ.root, fZ)
            } else void 0 !== pZ && null !== pZ && this[uZ].delete(fZ);
            GZ[fZ] = aZ
          }
        }
      }(ZZ, fZ, QZ), {
        get: function() {
          return this[JZ][fZ]
        },
        set: GZ,
        enumerable: !0,
        configurable: !0
      }
    }

    function Wa() {
      let ZZ = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return function(fZ, QZ) {
        const aZ = xf.initialize(fZ.constructor);
        xf.setDeprecated(aZ, QZ), ZZ && (aZ[bZ] ??= {}, aZ[bZ][QZ] = {
          get: function() {
            throw new Error(`${QZ} is deprecated.`)
          },
          set: function(ZZ) {},
          enumerable: !1,
          configurable: !0
        }, Object.defineProperty(fZ, QZ, aZ[bZ][QZ]))
      }
    }
    let Sa = !1;

    function La(ZZ, fZ, QZ) {
      Sa || (Sa = !0, console.warn("@colyseus/schema: defineTypes() is deprecated and will be removed in a future release. Use schema() with t.* field builders instead \u2192 https://docs.colyseus.io/state/schema"));
      for (let aZ in fZ) ca(fZ[aZ], QZ)(ZZ.prototype, aZ);
      return ZZ
    }

    function ea(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Xa;
      if (null == ZZ || "object" !== typeof ZZ) throw new Error(`schema(): first argument must be a fields object (got ${typeof ZZ}).`);
      const aZ = {},
        sZ = {},
        GZ = {},
        pZ = {},
        yZ = (ZZ, fZ) => {
          if (fZ.hasDefault)((ZZ, fZ) => {
            "function" === typeof fZ ? pZ[ZZ] = fZ : fZ && "function" === typeof fZ.clone ? pZ[ZZ] = () => fZ.clone() : GZ[ZZ] = fZ
          })(ZZ, fZ.default);
          else if (!fZ.optional) {
            const QZ = function(ZZ) {
              if (ZZ && "object" === typeof ZZ) {
                if (void 0 !== ZZ.array) return () => new sa;
                if (void 0 !== ZZ.map) return () => new pa;
                if (void 0 !== ZZ.set) return () => new ra;
                if (void 0 !== ZZ.collection) return () => new ya;
                if (void 0 !== ZZ.stream) return () => new Na
              } else if ("function" === typeof ZZ && Xa.is(ZZ) && (!ZZ.prototype.initialize || 0 === ZZ.prototype.initialize.length)) return () => new ZZ
            }(fZ.type);
            QZ && (pZ[ZZ] = QZ)
          }
        },
        rZ = {},
        NZ = [],
        gZ = [],
        IZ = {},
        CZ = [],
        KZ = [],
        vZ = {},
        uZ = [];
      for (const JZ in ZZ) {
        const QZ = ZZ[JZ],
          GZ = `schema(${fZ?`'${fZ}'`:""}): field '${JZ}'`;
        if (Ia(QZ)) {
          const ZZ = QZ.toDefinition();
          if (ZZ.noSync) {
            if (void 0 !== ZZ.view || ZZ.unreliable || ZZ.patchOnly || ZZ.fullStateOnly || ZZ.stream) throw new Error(`${GZ} uses .noSync() together with a sync-only modifier (.view/.unreliable/.patchOnly/.fullStateOnly/.stream). A local-only field cannot be synchronized.`);
            yZ(JZ, ZZ);
            continue
          }
          if (ZZ.patchOnly && ZZ.fullStateOnly) throw new Error(`${GZ} uses .patchOnly() together with .fullStateOnly(). Those are the only two delivery channels, so the field would never reach a client \u2014 use .noSync() if that is intended.`);
          const fZ = Ff(ZZ.type, GZ);
          if ("function" === typeof fZ && !Xa.is(fZ)) throw new Error(`${GZ} is a synced ref to non-Schema class '${fZ.name||"(anonymous)"}' \u2014 use .noSync(), or Metadata.setFields().`);
          aZ[JZ] = fZ, void 0 !== ZZ.view && (rZ[JZ] = ZZ.view), ZZ.unreliable && NZ.push(JZ), ZZ.patchOnly && gZ.push(JZ), ZZ.deprecated && (IZ[JZ] = ZZ.deprecatedThrows), ZZ.fullStateOnly && CZ.push(JZ), ZZ.stream && KZ.push(JZ), void 0 !== ZZ.streamPriority && (vZ[JZ] = ZZ.streamPriority), ZZ.optional && uZ.push(JZ), yZ(JZ, ZZ)
        } else {
          if ("function" !== typeof QZ) throw new Error(`${GZ} must be a t.* builder, Schema subclass, or method (got ${typeof QZ}).`);
          Xa.is(QZ) ? (aZ[JZ] = QZ, QZ.prototype.initialize && 0 !== QZ.prototype.initialize.length || (pZ[JZ] = () => new QZ)) : sZ[JZ] = QZ
        }
      }
      const qZ = ZZ => {
          for (const fZ in GZ) ZZ[fZ] = GZ[fZ];
          for (const fZ in pZ) ZZ[fZ] = pZ[fZ]()
        },
        zZ = () => {
          const ZZ = {};
          return qZ(ZZ), ZZ
        },
        hZ = "function" === typeof sZ.initialize,
        oZ = sZ.initialize ?? QZ._initialize,
        nZ = class extends QZ {
          constructor() {
            for (var ZZ = arguments.length, fZ = new Array(ZZ), QZ = 0; QZ < ZZ; QZ++) fZ[QZ] = arguments[QZ];
            const sZ = fZ[0];
            void 0 === sZ ? (super(), qZ(this)) : super(Object.assign(zZ(), hZ ? (ZZ => {
              const fZ = Object.keys(aZ),
                QZ = {};
              for (const aZ in ZZ) fZ.includes(aZ) || (QZ[aZ] = ZZ[aZ]);
              return QZ
            })(sZ) : sZ)), oZ && new.target === nZ && oZ.apply(this, fZ)
          }
        };
      fZ && Object.defineProperty(nZ, "name", {
        value: fZ
      }), xf.setFields(nZ, aZ), nZ._getDefaultValues = zZ, nZ._initialize = oZ, Object.assign(nZ.prototype, sZ);
      for (const JZ in rZ) ha(rZ[JZ])(nZ.prototype, JZ);
      for (const JZ of NZ) oa(nZ.prototype, JZ);
      for (const JZ of gZ) na(nZ.prototype, JZ);
      for (const JZ in IZ) Wa(IZ[JZ])(nZ.prototype, JZ);
      if (CZ.length > 0 || KZ.length > 0) {
        const ZZ = nZ[Symbol.metadata];
        for (const fZ of CZ) xf.setFullStateOnly(ZZ, fZ);
        for (const fZ of KZ) xf.setStream(ZZ, fZ);
        for (const fZ in vZ) xf.setStreamPriority(ZZ, fZ, vZ[fZ])
      }
      if (uZ.length > 0) {
        const ZZ = nZ[Symbol.metadata];
        for (const fZ of uZ) ZZ[ZZ[fZ]].optional = !0
      }
      return nZ.extend = (ZZ, fZ) => ea(ZZ, fZ, nZ), nZ
    }

    function Ma(ZZ) {
      const fZ = ZZ[uZ].root,
        QZ = {
          ops: {},
          refs: []
        };
      let aZ = fZ.changes.next;
      for (; aZ;) {
        const ZZ = aZ.changeTree;
        void 0 !== ZZ ? (QZ.refs.push(`refId#${ZZ.ref[yZ]}`), ZZ.forEach(((ZZ, fZ) => {
          if (ZZ < 0 || !fZ) return;
          const aZ = sZ[fZ];
          QZ.ops[aZ] || (QZ.ops[aZ] = 0), QZ.ops[aZ]++
        })), aZ = aZ.next) : aZ = aZ.next
      }
      return QZ
    }
    class Xa {
      static[NZ] = HQ;
      static[gZ] = wQ;
      [yZ];
      [JZ];
      static initialize(ZZ) {
        Object.defineProperty(ZZ, uZ, {
          value: new dQ(ZZ),
          enumerable: !1,
          writable: !0
        }), ZZ[JZ] = []
      }
      static initializeForDecoder() {
        const ZZ = Object.create(this.prototype);
        return tQ(ZZ), ZZ[JZ] = [], ZZ
      }
      static reset(ZZ) {
        const fZ = ZZ?.[uZ];
        if (void 0 === fZ || "function" !== typeof fZ.recycle) throw new Error("@colyseus/schema: Schema.reset() requires a tracked (encoder-side) instance.");
        if (void 0 !== fZ.extraParents) throw new Error(`@colyseus/schema: cannot reset a shared instance (${ZZ.constructor.name}) with multiple parents.`);
        ZZ[oZ]()
      } [oZ]() {
        const ZZ = this.constructor[Symbol.metadata],
          fZ = ZZ?.[LZ] ?? [],
          QZ = this[JZ];
        for (let aZ = 0; aZ < fZ.length; aZ++) {
          const ZZ = QZ[fZ[aZ]];
          ZZ?.[oZ]?.()
        }
        this[uZ].recycle(), this[yZ] = void 0
      }
      static is(ZZ) {
        const fZ = ZZ[Symbol.metadata];
        return "object" === typeof fZ && null !== fZ
      }
      static isSchema(ZZ) {
        return "function" === typeof ZZ?.assign
      }
      static[rZ](ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sZ.ADD;
        ZZ.change(fZ, QZ)
      }
      static[IZ](ZZ, fZ, QZ) {
        const aZ = ZZ.constructor[Symbol.metadata],
          sZ = aZ[fZ]?.tag;
        return void 0 === QZ ? void 0 === sZ : void 0 === sZ || (sZ === qa ? QZ.isChangeTreeVisible(ZZ[uZ]) : QZ.hasTagOnTree(ZZ[uZ], sZ))
      }
      constructor(ZZ) {
        Xa.initialize(this), ZZ && Xa.assignProps(this, ZZ)
      }
      assign(ZZ) {
        return Xa.assignProps(this, ZZ), this
      }
      static assignProps(ZZ, fZ) {
        const QZ = ZZ.constructor[Symbol.metadata];
        if (QZ && void 0 !== QZ[SZ])
          for (let sZ = 0; sZ <= QZ[SZ]; sZ++) {
            const aZ = QZ[sZ];
            if (!aZ) continue;
            const GZ = fZ[aZ.name];
            void 0 !== GZ && (ZZ[aZ.name] = GZ)
          }
        const aZ = Object.keys(fZ);
        for (let sZ = 0; sZ < aZ.length; sZ++) {
          const GZ = aZ[sZ];
          QZ && void 0 !== QZ[GZ] || (ZZ[GZ] = fZ[GZ])
        }
      }
      restore(ZZ) {
        const fZ = this.constructor[Symbol.metadata];
        for (const QZ in fZ) {
          const aZ = fZ[QZ],
            sZ = aZ.name,
            GZ = aZ.type,
            pZ = ZZ[sZ];
          if (void 0 !== pZ && null !== pZ)
            if ("string" === typeof GZ) this[sZ] = pZ;
            else if (Xa.is(GZ)) {
            const ZZ = new GZ;
            ZZ.restore(pZ), this[sZ] = ZZ
          } else if ("object" === typeof GZ) {
            const ZZ = Object.keys(GZ)[0],
              fZ = GZ[ZZ];
            if ("map" === ZZ) {
              const ZZ = this[sZ];
              for (const QZ in pZ)
                if (Xa.is(fZ)) {
                  const aZ = new fZ;
                  aZ.restore(pZ[QZ]), ZZ.set(QZ, aZ)
                } else ZZ.set(QZ, pZ[QZ])
            } else if ("array" === ZZ) {
              const ZZ = this[sZ];
              for (let QZ = 0; QZ < pZ.length; QZ++)
                if (Xa.is(fZ)) {
                  const aZ = new fZ;
                  aZ.restore(pZ[QZ]), ZZ.push(aZ)
                } else ZZ.push(pZ[QZ])
            }
          }
        }
        return this
      }
      setDirty(ZZ, fZ) {
        const QZ = this.constructor[Symbol.metadata];
        this[uZ].change(QZ[QZ[ZZ]].index, fZ)
      }
      pauseTracking() {
        this[uZ].pause()
      }
      resumeTracking() {
        this[uZ].resume()
      }
      untracked(ZZ) {
        return this[uZ].untracked(ZZ)
      }
      get isTrackingPaused() {
        return this[uZ].paused
      }
      clone() {
        const ZZ = Object.create(this.constructor.prototype);
        Xa.initialize(ZZ);
        const fZ = this.constructor[Symbol.metadata];
        for (const QZ in fZ) {
          const aZ = fZ[QZ].name;
          "object" === typeof this[aZ] && "function" === typeof this[aZ]?.clone ? ZZ[aZ] = this[aZ].clone() : ZZ[aZ] = this[aZ]
        }
        return ZZ
      }
      toJSON() {
        const ZZ = {},
          fZ = this.constructor[Symbol.metadata];
        for (const QZ in fZ) {
          const aZ = fZ[QZ],
            sZ = aZ.name;
          aZ.deprecated || null === this[sZ] || "undefined" === typeof this[sZ] || (ZZ[sZ] = "function" === typeof this[sZ].toJSON ? this[sZ].toJSON() : this[sZ])
        }
        return ZZ
      }
      discardAllChanges() {
        this[uZ].discardAll()
      } [CZ](ZZ) {
        return this[this.constructor[Symbol.metadata][ZZ].name]
      } [KZ](ZZ) {
        this[this.constructor[Symbol.metadata][ZZ].name] = void 0
      }
      static debugRefIds(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          aZ = arguments.length > 3 ? arguments[3] : void 0,
          sZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        const GZ = fZ ? ` - ${JSON.stringify(ZZ.toJSON())}` : "",
          pZ = ZZ[uZ],
          rZ = ZZ[yZ],
          NZ = aZ ? aZ.root.refCount[rZ] : pZ.refCount,
          gZ = NZ > 1 ? ` [\xd7${NZ}]` : "";
        let IZ = `${function(ZZ){return new Array(ZZ).fill(0).map(((fZ,QZ)=>QZ===ZZ-1?"\u2514\u2500 ":"   ")).join("")}(QZ)}${sZ}${ZZ.constructor.name} (refId: ${rZ})${gZ}${GZ}\n`;
        return pZ.forEachChild(((sZ, GZ) => {
          let pZ = GZ;
          "number" === typeof GZ && ZZ.$indexes && (pZ = ZZ.$indexes.get(GZ) ?? GZ);
          const yZ = void 0 !== ZZ.forEach && void 0 !== pZ ? `["${pZ}"]: ` : "";
          IZ += this.debugRefIds(sZ.ref, fZ, QZ + 1, aZ, yZ)
        })), IZ
      }
      static debugRefIdEncodingOrder(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "allChanges";
        const QZ = [],
          aZ = ZZ[uZ];
        if ("changes" === fZ) {
          let ZZ = aZ.root.changes?.next;
          for (; ZZ;) ZZ.changeTree && QZ.push(ZZ.changeTree.ref[yZ]), ZZ = ZZ.next;
          return QZ
        }
        const sZ = "allFilteredChanges" === fZ,
          GZ = new Set,
          pZ = ZZ => {
            GZ.has(ZZ) || (GZ.add(ZZ), ZZ.isFiltered === sZ && QZ.push(ZZ.ref[yZ]), ZZ.forEachChild(((ZZ, fZ) => pZ(ZZ))))
          };
        return pZ(aZ), QZ
      }
      static debugRefIdsFromDecoder(ZZ) {
        return this.debugRefIds(ZZ.state, !1, 0, ZZ)
      }
      static debugChanges(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const QZ = ZZ[uZ],
          aZ = fZ ? "allChanges" : "changes";
        let GZ = `${ZZ.constructor.name} (${ZZ[yZ]}) -> .${aZ}:\n`;
        return fZ ? QZ.forEachLive((ZZ => {
          GZ += `- [${ZZ}]: ADD (${JSON.stringify(QZ.getValue(Number(ZZ),!0))})\n`
        })) : QZ.forEach(((ZZ, fZ) => {
          ZZ < 0 || !fZ || (GZ += `- [${ZZ}]: ${sZ[fZ]} (${JSON.stringify(QZ.getValue(Number(ZZ),!1))})\n`)
        })), GZ
      }
    }
    GZ(Xa);
    const da = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class Ea {
      types;
      nextUniqueId = 0;
      changeTrees = {};
      get refCount() {
        const ZZ = {};
        for (const fZ in this.changeTrees) ZZ[fZ] = this.changeTrees[fZ].refCount;
        return ZZ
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
      enqueueFilterRefresh(ZZ) {
        this.types.hasFilters && (ZZ.flags & MQ || (ZZ.flags |= MQ, this.pendingFilterRefresh.push(ZZ)))
      }
      _nodePool = [];
      _nextViewId = 0;
      _freeViewIds = [];
      acquireViewId() {
        return this._freeViewIds.length > 0 ? this._freeViewIds.pop() : this._nextViewId++
      }
      releaseViewId(ZZ) {
        this._freeViewIds.push(ZZ)
      }
      activeViews = new Map;
      streamTrees = new Set;
      registerView(ZZ) {
        this.activeViews.set(ZZ.id, new WeakRef(ZZ))
      }
      unregisterView(ZZ) {
        this.activeViews.delete(ZZ.id);
        const fZ = ZZ.id;
        for (const QZ of this.streamTrees) QZ._dropView(fZ)
      }
      forEachActiveView(ZZ) {
        for (const [fZ, QZ] of this.activeViews) {
          const aZ = QZ.deref();
          if (void 0 !== aZ) ZZ(aZ);
          else {
            this.activeViews.delete(fZ);
            for (const ZZ of this.streamTrees) ZZ._dropView(fZ)
          }
        }
      }
      registerStream(ZZ) {
        this.streamTrees.add(ZZ)
      }
      unregisterStream(ZZ) {
        this.streamTrees.delete(ZZ)
      }
      constructor(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.types = ZZ, this.nextUniqueId = fZ
      }
      add(ZZ) {
        const fZ = ZZ.ref;
        void 0 === fZ[yZ] && (da.value = this.nextUniqueId++, Object.defineProperty(fZ, yZ, da));
        const QZ = fZ[yZ],
          aZ = void 0 === this.changeTrees[QZ];
        aZ && (this.changeTrees[QZ] = ZZ), ZZ.needsRestage && (ZZ.needsRestage = !1, ZZ.forEachLiveWithCtx(ZZ, sQ));
        const sZ = aZ ? 0 : ZZ.refCount;
        return ZZ.refCount = sZ + 1, sZ > 0 && this.enqueueFilterRefresh(ZZ), aZ
      }
      remove(ZZ) {
        const fZ = ZZ.refCount - 1;
        if (fZ <= 0) {
          if (ZZ.root = void 0, delete this.changeTrees[ZZ.ref[yZ]], ZZ.isStreamCollection) {
            const fZ = ZZ.ref;
            fZ._unregister?.(), this.unregisterStream(fZ)
          }
          this.removeFromQueue(ZZ), this.removeFromUnreliableQueue(ZZ), ZZ.refCount = 0, ZZ.needsRestage = !0, ZZ.forEachChild(((fZ, QZ) => {
            fZ.removeParent(ZZ.ref) && (void 0 === fZ.parentRef || fZ.refCount > 0 ? this.remove(fZ) : this.moveNextToParent(fZ))
          }))
        } else ZZ.refCount = fZ, this.enqueueFilterRefresh(ZZ), this.recursivelyMoveNextToParent(ZZ);
        return fZ
      }
      recursivelyMoveNextToParent(ZZ) {
        this.moveNextToParent(ZZ), ZZ.forEachChild(((ZZ, fZ) => this.recursivelyMoveNextToParent(ZZ)))
      }
      moveNextToParent(ZZ) {
        ZZ.changesNode && this._moveNextToParentInList(this.changes, ZZ, ZZ.changesNode, "changesNode"), ZZ.unreliableChangesNode && this._moveNextToParentInList(this.unreliableChanges, ZZ, ZZ.unreliableChangesNode, "unreliableChangesNode")
      }
      _moveNextToParentInList(ZZ, fZ, QZ, aZ) {
        const sZ = fZ.parent;
        if (!sZ || !sZ[uZ]) return;
        const GZ = sZ[uZ][aZ];
        GZ && GZ !== QZ && (QZ.position > GZ.position || (QZ.prev ? QZ.prev.next = QZ.next : ZZ.next = QZ.next, QZ.next ? QZ.next.prev = QZ.prev : ZZ.tail = QZ.prev, QZ.prev = ZZ.tail, QZ.next = void 0, ZZ.tail.next = QZ, ZZ.tail = QZ, QZ.position = ZZ.nextPosition++))
      }
      enqueueChangeTree(ZZ) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ZZ.changesNode) || (ZZ.changesNode = this._appendToList(this.changes, ZZ))
      }
      enqueueUnreliable(ZZ) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ZZ.unreliableChangesNode) || (ZZ.unreliableChangesNode = this._appendToList(this.unreliableChanges, ZZ))
      }
      _appendToList(ZZ, fZ) {
        const QZ = this._nodePool;
        let aZ;
        return QZ.length > 0 ? (aZ = QZ.pop(), aZ.changeTree = fZ, aZ.next = void 0, aZ.prev = void 0) : aZ = {
          changeTree: fZ,
          next: void 0,
          prev: void 0,
          position: 0
        }, ZZ.next ? (aZ.prev = ZZ.tail, ZZ.tail.next = aZ, ZZ.tail = aZ) : (ZZ.nextPosition = 0, ZZ.next = aZ, ZZ.tail = aZ), aZ.position = ZZ.nextPosition++, aZ
      }
      releaseNode(ZZ) {
        ZZ.changeTree = void 0, ZZ.prev = void 0, ZZ.next = void 0, this._nodePool.push(ZZ)
      }
      removeFromQueue(ZZ) {
        return this._removeNode(this.changes, ZZ, ZZ.changesNode, "changesNode")
      }
      removeFromUnreliableQueue(ZZ) {
        return this._removeNode(this.unreliableChanges, ZZ, ZZ.unreliableChangesNode, "unreliableChangesNode")
      }
      _removeNode(ZZ, fZ, QZ, aZ) {
        return !(!QZ || QZ.changeTree !== fZ) && (QZ.prev ? QZ.prev.next = QZ.next : ZZ.next = QZ.next, QZ.next ? QZ.next.prev = QZ.prev : ZZ.tail = QZ.prev, fZ[aZ] = void 0, this.releaseNode(QZ), !0)
      }
    }

    function ta(ZZ, fZ) {
      if (-1 === fZ || fZ >= ZZ.length) return !1;
      const QZ = ZZ.length - 1;
      for (let aZ = fZ; aZ < QZ; aZ++) ZZ[aZ] = ZZ[aZ + 1];
      return ZZ.length = QZ, !0
    }

    function ia(ZZ, fZ, QZ) {
      const aZ = ~QZ,
        sZ = ZZ.changeTrees;
      for (const GZ in sZ) {
        const ZZ = sZ[GZ],
          QZ = ZZ.visibleViews;
        void 0 !== QZ && fZ < QZ.length && (QZ[fZ] &= aZ);
        const pZ = ZZ.subscribedViews;
        void 0 !== pZ && fZ < pZ.length && (pZ[fZ] &= aZ);
        const yZ = ZZ.tagViews;
        void 0 !== yZ && yZ.forEach((ZZ => {
          fZ < ZZ.length && (ZZ[fZ] &= aZ)
        }))
      }
    }
    const Ha = new FinalizationRegistry((ZZ => {
      let {
        root: fZ,
        id: QZ,
        slot: aZ,
        bit: sZ
      } = ZZ;
      ia(fZ, aZ, sZ), fZ.activeViews.delete(QZ);
      for (const GZ of fZ.streamTrees) GZ._dropView(QZ);
      fZ.releaseViewId(QZ)
    }));

    function Pa(ZZ) {
      if (void 0 === ZZ) return "undefined";
      if (null === ZZ) return "null";
      const fZ = typeof ZZ;
      return "string" === fZ ? JSON.stringify(ZZ.length > 30 ? `${ZZ.slice(0,30)}\u2026` : ZZ) : "object" !== fZ && "function" !== fZ ? `${fZ} ${String(ZZ)}` : Array.isArray(ZZ) ? `Array(${ZZ.length})` : ZZ.constructor?.name ?? "Object"
    }
    class Ua {
      iterable;
      items;
      id = -1;
      _root;
      _slot = 0;
      _bit = 0;
      changes = new Map;
      constructor() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.iterable = ZZ, ZZ && (this.items = [])
      }
      _bindRoot(ZZ) {
        void 0 === this._root && (this._root = ZZ, this.id = ZZ.acquireViewId(), this._slot = this.id >> 5, this._bit = 1 << (31 & this.id), ZZ.registerView(this), Ha.register(this, {
          root: ZZ,
          id: this.id,
          slot: this._slot,
          bit: this._bit
        }, this))
      }
      dispose() {
        void 0 !== this._root && (this._root.unregisterView(this), ia(this._root, this._slot, this._bit), this._root.releaseViewId(this.id), Ha.unregister(this), this._root = void 0, this.id = -1)
      }
      isVisible(ZZ) {
        const fZ = ZZ.visibleViews,
          QZ = this._slot;
        return void 0 !== fZ && QZ < fZ.length && 0 !== (fZ[QZ] & this._bit)
      }
      markVisible(ZZ) {
        const fZ = this._slot;
        let QZ = ZZ.visibleViews;
        for (void 0 === QZ && (QZ = ZZ.visibleViews = []); QZ.length <= fZ;) QZ.push(0);
        QZ[fZ] |= this._bit
      }
      unmarkVisible(ZZ) {
        const fZ = ZZ.visibleViews;
        if (void 0 === fZ) return;
        const QZ = this._slot;
        QZ < fZ.length && (fZ[QZ] &= ~this._bit)
      }
      isSubscribed(ZZ) {
        const fZ = ZZ.subscribedViews,
          QZ = this._slot;
        return void 0 !== fZ && QZ < fZ.length && 0 !== (fZ[QZ] & this._bit)
      }
      _setSubscribed(ZZ) {
        const fZ = this._slot;
        let QZ = ZZ.subscribedViews;
        for (void 0 === QZ && (QZ = ZZ.subscribedViews = []); QZ.length <= fZ;) QZ.push(0);
        QZ[fZ] |= this._bit
      }
      _clearSubscribed(ZZ) {
        const fZ = ZZ.subscribedViews;
        if (void 0 === fZ) return;
        const QZ = this._slot;
        QZ < fZ.length && (fZ[QZ] &= ~this._bit)
      }
      hasTagOnTree(ZZ, fZ) {
        const QZ = ZZ.tagViews;
        if (void 0 === QZ) return !1;
        const aZ = this._slot,
          sZ = this._bit;
        for (let GZ = fZ; 0 !== GZ; GZ &= GZ - 1) {
          const ZZ = QZ.get(GZ & -GZ);
          if (void 0 !== ZZ && aZ < ZZ.length && 0 !== (ZZ[aZ] & sZ)) return !0
        }
        return !1
      }
      addTag(ZZ, fZ) {
        if (fZ === qa) return;
        let QZ = ZZ.tagViews;
        void 0 === QZ && (QZ = ZZ.tagViews = new Map);
        const aZ = this._slot,
          sZ = this._bit;
        for (let GZ = fZ; GZ > 0; GZ &= GZ - 1) {
          const ZZ = GZ & -GZ;
          let fZ = QZ.get(ZZ);
          for (void 0 === fZ && (fZ = [], QZ.set(ZZ, fZ)); fZ.length <= aZ;) fZ.push(0);
          fZ[aZ] |= sZ
        }
      }
      removeTag(ZZ, fZ) {
        if (fZ === qa) return;
        const QZ = ZZ.tagViews;
        if (void 0 === QZ) return;
        const aZ = this._slot,
          sZ = ~this._bit;
        for (let GZ = fZ; GZ > 0; GZ &= GZ - 1) {
          const ZZ = QZ.get(GZ & -GZ);
          void 0 !== ZZ && aZ < ZZ.length && (ZZ[aZ] &= sZ)
        }
      }
      removeAllTagsOnTree(ZZ) {
        const fZ = ZZ.tagViews;
        if (void 0 === fZ) return;
        const QZ = this._slot,
          aZ = ~this._bit;
        fZ.forEach((ZZ => {
          QZ < ZZ.length && (ZZ[QZ] &= aZ)
        }))
      }
      add(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qa,
          QZ = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        return this._add(ZZ, fZ, QZ, !1)
      }
      _addImmediate(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qa;
        this._add(ZZ, fZ, !0, !0)
      }
      _add(ZZ, fZ, QZ, aZ) {
        const GZ = ZZ?.[uZ];
        if (!GZ) return console.warn(`StateView#add(): expected a Schema instance or collection, received ${Pa(ZZ)}`), !1;
        const pZ = GZ.parent;
        if (!pZ && 0 !== ZZ[yZ]) throw new Error(`Cannot add a detached instance to the StateView. Make sure to assign the "${GZ.ref.constructor.name}" instance to the state before calling view.add()`);
        void 0 === this._root && void 0 !== GZ.root && this._bindRoot(GZ.root);
        const rZ = pZ?.[uZ];
        if (!aZ && rZ?.isStreamCollection) return Ef(pZ, this.id, GZ.parentIndex), !0;
        const NZ = ZZ.constructor[Symbol.metadata],
          gZ = this.isVisible(GZ);
        if (!this.iterable || !QZ || gZ && -1 !== this.items.indexOf(ZZ) || this.items.push(ZZ), this.markVisible(GZ), QZ && pZ && this.addParentOf(GZ, fZ), !aZ && GZ.isStreamCollection) return !0;
        if (fZ === qa && GZ.isNew) return this._markSubtreeVisible(GZ, fZ), !1;
        let IZ = this.changes.get(ZZ[yZ]);
        void 0 === IZ && (IZ = new Map, this.changes.set(ZZ[yZ], IZ));
        let CZ = !1;
        const KZ = GZ.encDescriptor.tags;
        if (GZ.forEachChild(((ZZ, QZ) => {
            const aZ = KZ[QZ];
            if (void 0 !== aZ) {
              if (!(aZ === qa || fZ !== qa && 0 !== (aZ & fZ))) return
            }
            this.add(ZZ.ref, fZ, !1) && (CZ = !0)
          })), fZ !== qa) {
          this.addTag(GZ, fZ);
          const ZZ = NZ?.[MZ];
          if (void 0 !== ZZ)
            for (let QZ = fZ; QZ > 0; QZ &= QZ - 1) ZZ[QZ & -QZ]?.forEach((ZZ => {
              GZ.getChange(ZZ) !== sZ.DELETE && IZ.set(ZZ, sZ.ADD)
            }))
        }
        if ((fZ === qa || !gZ) && (!GZ.isNew || CZ))
          if (GZ.isArray && "string" !== typeof GZ.refTarget[qZ]) GZ.refTarget.items.length > 0 && (IZ.set(-1, sZ.ADD), CZ = !0);
          else {
            const ZZ = GZ.encDescriptor.tags;
            GZ.forEachLive((QZ => {
              const aZ = ZZ[QZ];
              (void 0 === aZ || aZ === qa || fZ !== qa && 0 !== (aZ & fZ)) && (IZ.set(QZ, sZ.ADD), CZ = !0)
            }))
          } return CZ
      }
      _markSubtreeVisible(ZZ, fZ) {
        const QZ = ZZ.encDescriptor.tags;
        ZZ.forEachChild(((ZZ, aZ) => {
          const sZ = QZ[aZ];
          if (void 0 !== sZ) {
            if (!(sZ === qa || fZ !== qa && 0 !== (sZ & fZ))) return
          }
          ZZ.isNew ? (this.markVisible(ZZ), this._markSubtreeVisible(ZZ, fZ)) : this._add(ZZ.ref, fZ, !1, !1)
        }))
      }
      addParentOf(ZZ, fZ) {
        const QZ = ZZ.parent[uZ],
          aZ = ZZ.parentIndex;
        this.isVisible(QZ) || this.markVisible(QZ);
        const GZ = QZ.parent?.[uZ];
        if (GZ && this.addParentOf(QZ, fZ), QZ.hasFilteredFields && QZ.getChange(aZ) !== sZ.DELETE) {
          let GZ = this.changes.get(QZ.ref[yZ]);
          void 0 === GZ && (GZ = new Map, this.changes.set(QZ.ref[yZ], GZ));
          const pZ = QZ.encDescriptor.tags[aZ];
          void 0 !== pZ && pZ !== qa && 0 !== (pZ & fZ) && this.addTag(QZ, fZ), GZ.set(QZ.isArray ? ZZ : aZ, sZ.ADD)
        }
      }
      _touchAncestorsOf(ZZ) {
        let fZ = ZZ.parent?.[uZ];
        if (void 0 === fZ) return;
        const QZ = [];
        for (; void 0 !== fZ;) {
          if (fZ.hasFilteredFields) {
            const ZZ = fZ.ref[yZ];
            if (this.changes.has(ZZ)) break;
            QZ.push(fZ)
          }
          fZ = fZ.parent?.[uZ]
        }
        for (let aZ = QZ.length - 1; aZ >= 0; aZ--) this.changes.set(QZ[aZ].ref[yZ], new Map)
      }
      remove(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qa,
          QZ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const aZ = ZZ?.[uZ];
        if (!aZ) return console.warn(`StateView#remove(): expected a Schema instance or collection, received ${Pa(ZZ)}`), this;
        const GZ = aZ.parent?.[uZ];
        if (GZ?.isStreamCollection) return this.unmarkVisible(aZ), this.iterable && !QZ && ta(this.items, this.items.indexOf(ZZ)),
          function(ZZ, fZ, QZ, aZ, GZ) {
            const pZ = ZZ._stream;
            if (void 0 === pZ) return !1;
            const yZ = pZ.pendingByView.get(fZ);
            if (yZ?.has(aZ)) return yZ.delete(aZ), !1;
            const rZ = pZ.sentByView.get(fZ);
            if (rZ?.has(aZ)) {
              rZ.delete(aZ);
              let ZZ = GZ.get(QZ);
              return void 0 === ZZ && (ZZ = new Map, GZ.set(QZ, ZZ)), ZZ.set(aZ, sZ.DELETE), !0
            }
          }(aZ.parent, this.id, aZ.parent[yZ], aZ.parentIndex, this.changes), this._recursiveDeleteVisibleChangeTree(aZ), this;
        if (aZ.isStreamCollection) {
          this.unmarkVisible(aZ), this.iterable && !QZ && ta(this.items, this.items.indexOf(ZZ));
          const fZ = aZ.ref,
            GZ = fZ._stream;
          if (void 0 !== GZ) {
            GZ.pendingByView.get(this.id)?.clear();
            const ZZ = GZ.sentByView.get(this.id);
            if (void 0 !== ZZ && ZZ.size > 0) {
              const QZ = fZ[yZ];
              let aZ = this.changes.get(QZ);
              void 0 === aZ && (aZ = new Map, this.changes.set(QZ, aZ));
              for (const fZ of ZZ) aZ.set(fZ, sZ.DELETE);
              ZZ.clear()
            }
          }
          return this
        }
        this.unmarkVisible(aZ), this.iterable && !QZ && ta(this.items, this.items.indexOf(ZZ));
        const pZ = aZ.ref,
          rZ = pZ.constructor[Symbol.metadata],
          NZ = pZ[yZ];
        this._touchAncestorsOf(aZ);
        let gZ = this.changes.get(NZ);
        if (void 0 === gZ && (gZ = new Map, this.changes.set(NZ, gZ)), fZ === qa) {
          const ZZ = aZ.parent;
          if (ZZ && !xf.isValidInstance(ZZ) && aZ.isFiltered) {
            const fZ = GZ.isArray ? aZ : aZ.parentIndex,
              QZ = ZZ[yZ];
            let pZ = this.changes.get(QZ);
            void 0 === pZ ? (pZ = new Map, this.changes.set(QZ, pZ)) : pZ.get(fZ) === sZ.ADD && this._dropPendingEntries(aZ), pZ.set(fZ, sZ.DELETE), this._recursiveDeleteVisibleChangeTree(aZ)
          } else rZ?.[eZ]?.forEach((ZZ => this._removeViewField(aZ, gZ, ZZ)))
        } else {
          const ZZ = rZ?.[MZ];
          if (void 0 !== ZZ)
            for (let QZ = fZ; QZ > 0; QZ &= QZ - 1) ZZ[QZ & -QZ]?.forEach((ZZ => this._removeViewField(aZ, gZ, ZZ)))
        }
        return void 0 === fZ ? this.removeAllTagsOnTree(aZ) : this.removeTag(aZ, fZ), this
      }
      has(ZZ) {
        return this.isVisible(ZZ[uZ])
      }
      hasTag(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qa;
        return this.hasTagOnTree(ZZ[uZ], fZ)
      }
      subscribe(ZZ, fZ) {
        const QZ = ZZ?.[uZ];
        if (!QZ) return console.warn(`StateView#subscribe(): expected a Schema collection, received ${Pa(ZZ)}`), this;
        if (void 0 === this._root && void 0 !== QZ.root && this._bindRoot(QZ.root), void 0 !== fZ)
          if (QZ.isStreamCollection) {
            const QZ = Lf(ZZ);
            null === fZ ? QZ.priorityByView?.delete(this.id) : (QZ.priorityByView ??= new Map).set(this.id, fZ)
          } else {
            const fZ = ZZ?.constructor?.name ?? "collection",
              aZ = QZ.parent;
            if (void 0 === aZ) console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 this ${fZ} is not attached to a state yet, so it cannot be identified as a stream. Subscribe after assigning it to the state.`);
            else {
              const ZZ = aZ?.constructor?.[Symbol.metadata]?.[QZ.parentIndex]?.name,
                sZ = ZZ ? `${aZ.constructor.name}#${ZZ}` : fZ;
              console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 ${sZ} is a ${fZ}, not a streaming collection. Declare the field with .stream() (e.g. t.map(X).stream()) or use t.stream(X) to enable priority batching.`)
            }
          } if (this.isSubscribed(QZ)) return this;
        const aZ = void 0 !== QZ.parent && !this.isVisible(QZ);
        if (aZ ? (this.addParentOf(QZ, qa), this._add(ZZ, qa, !1, !1)) : this.markVisible(QZ), this._setSubscribed(QZ), QZ.isStreamCollection) {
          const fZ = ZZ;
          QZ.forEachChild(((ZZ, QZ) => {
            Ef(fZ, this.id, QZ)
          }))
        } else aZ || QZ.forEachChild((ZZ => {
          this.markVisible(ZZ)
        }));
        return this
      }
      unsubscribe(ZZ) {
        const fZ = ZZ?.[uZ];
        if (!fZ) return console.warn(`StateView#unsubscribe(): expected a Schema collection, received ${Pa(ZZ)}`), this;
        if (!this.isSubscribed(fZ)) return this;
        this._clearSubscribed(fZ);
        const QZ = fZ.ref[yZ];
        if (fZ.isStreamCollection) {
          const fZ = ZZ._stream;
          if (void 0 !== fZ) {
            fZ.pendingByView.get(this.id)?.clear();
            const ZZ = fZ.sentByView.get(this.id);
            if (void 0 !== ZZ && ZZ.size > 0) {
              let fZ = this.changes.get(QZ);
              void 0 === fZ && (fZ = new Map, this.changes.set(QZ, fZ));
              for (const QZ of ZZ) fZ.set(QZ, sZ.DELETE);
              ZZ.clear()
            }
          }
        } else {
          const ZZ = fZ.isArray;
          let aZ = this.changes.get(QZ);
          fZ.forEachChild(((fZ, GZ) => {
            void 0 === aZ && (aZ = new Map, this.changes.set(QZ, aZ)), aZ.set(ZZ ? fZ : GZ, sZ.DELETE), this.unmarkVisible(fZ)
          }))
        }
        return this.unmarkVisible(fZ), this
      }
      clear() {
        if (!this.iterable) throw new Error("StateView#clear() is only available for iterable StateView's. Use StateView(iterable: true) constructor.");
        for (let ZZ = 0, fZ = this.items.length; ZZ < fZ; ZZ++) this.remove(this.items[ZZ], qa, !0);
        this.items.length = 0
      }
      isChangeTreeVisible(ZZ) {
        let fZ = this.isVisible(ZZ);
        if (!fZ && ZZ.isVisibilitySharedWithParent)
          if (this.isVisible(ZZ.parent[uZ])) this.markVisible(ZZ), fZ = !0;
          else
            for (let QZ = ZZ.extraParents; void 0 !== QZ; QZ = QZ.next) {
              const aZ = QZ.ref[uZ];
              if (aZ.isFiltered && this.isVisible(aZ)) {
                this.markVisible(ZZ), fZ = !0;
                break
              }
            }
        return fZ
      }
      _recursiveDeleteVisibleChangeTree(ZZ) {
        ZZ.forEachChild((ZZ => {
          this.unmarkVisible(ZZ), this._recursiveDeleteVisibleChangeTree(ZZ)
        }))
      }
      _dropPendingEntries(ZZ) {
        this.changes.delete(ZZ.ref[yZ]), ZZ.forEachChild((ZZ => this._dropPendingEntries(ZZ)))
      }
      _removeViewField(ZZ, fZ, QZ) {
        const aZ = fZ.get(QZ) === sZ.ADD;
        fZ.set(QZ, sZ.DELETE);
        const GZ = ZZ.ref[ZZ.encDescriptor.names[QZ]],
          pZ = GZ?.[uZ];
        pZ && (this.unmarkVisible(pZ), this._recursiveDeleteVisibleChangeTree(pZ), aZ && this._dropPendingEntries(pZ))
      }
    }

    function ka(ZZ) {
      ZZ.structSwitchEmitted || (ZZ.shouldEmitSwitch && (ZZ.buffer[ZZ.it.offset++] = 255, ff.number(ZZ.buffer, ZZ.ref[yZ], ZZ.it)), ZZ.structSwitchEmitted = !0)
    }

    function Va(ZZ, fZ) {
      Oa(ZZ, fZ, sZ.ADD)
    }

    function Da(ZZ, fZ) {
      if (fZ._fullSyncGen === ZZ.gen) return;
      fZ._fullSyncGen = ZZ.gen;
      if (!ZZ.hasView || ZZ.view.isChangeTreeVisible(fZ)) {
        const QZ = fZ.encDescriptor;
        ZZ.changeTree = fZ, ZZ.ref = fZ.ref, ZZ.encoder = QZ.encoder, ZZ.filter = QZ.filter, ZZ.metadata = QZ.metadata, ZZ.treeIsFiltered = fZ.isFiltered, ZZ.isSchema = QZ.isSchema, ZZ.filterBitmask = QZ.filterBitmask, ZZ.tags = QZ.tags, ZZ.structSwitchEmitted = !1, ZZ.shouldEmitSwitch = ZZ.hasView || ZZ.it.offset > ZZ.initialOffset || fZ !== ZZ.rootChangeTree, fZ.isArray && fZ.collDirty.size > 0 && (fZ.flags |= 512), pQ(fZ, ZZ, Va)
      }
      oQ(fZ, ZZ, Ya)
    }

    function Ya(ZZ, fZ, QZ) {
      Da(ZZ, fZ)
    }

    function Oa(ZZ, fZ, QZ) {
      if (fZ < 0) {
        if (ZZ.treeIsFiltered !== ZZ.emitFiltered) return;
        return ka(ZZ), void(ZZ.buffer[ZZ.it.offset++] = 255 & Math.abs(fZ))
      }
      if ((ZZ.isSchema ? ZZ.treeIsFiltered || (fZ < 32 ? 0 !== (ZZ.filterBitmask & 1 << fZ) : void 0 !== ZZ.tags[fZ]) : ZZ.treeIsFiltered) !== ZZ.emitFiltered) return;
      const aZ = ZZ.isEncodeAll ? sZ.ADD : QZ;
      void 0 !== aZ && (void 0 === ZZ.filter || ZZ.filter(ZZ.ref, fZ, ZZ.view)) && (ka(ZZ), ZZ.encoder(ZZ.self, ZZ.buffer, ZZ.changeTree, fZ, aZ, ZZ.it, ZZ.isEncodeAll, ZZ.hasView, ZZ.metadata))
    }

    function Fa(ZZ, fZ) {
      const QZ = new Uint8Array(ZZ.length + fZ.length);
      return QZ.set(ZZ, 0), QZ.set(fZ, ZZ.length), QZ
    }
    class Ta {
      static BUFFER_SIZE = 16384;
      sharedBuffer = new Uint8Array(Ta.BUFFER_SIZE);
      context;
      state;
      root;
      constructor(ZZ, fZ) {
        this.context = Yf.cache(ZZ.constructor), this.root = fZ ?? new Ea(this.context), this.setState(ZZ)
      }
      setState(ZZ) {
        this.state = ZZ, this.state[uZ].setRoot(this.root)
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
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          fZ = arguments.length > 1 ? arguments[1] : void 0,
          QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ZZ.offset;
        return this._encodeChannel(ZZ, fZ, QZ, aZ, !1)
      }
      encodeUnreliable() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          fZ = arguments.length > 1 ? arguments[1] : void 0,
          QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ZZ.offset;
        return this._encodeChannel(ZZ, fZ, QZ, aZ, !0)
      }
      _encodeChannel(ZZ, fZ, QZ, aZ, sZ) {
        this.root.pendingFilterRefresh.length > 0 && rQ(this.root);
        const GZ = void 0 !== fZ,
          pZ = this.state[uZ],
          yZ = this._encodeCtx;
        yZ.self = this, yZ.buffer = QZ, yZ.it = ZZ, yZ.view = fZ, yZ.isEncodeAll = !1, yZ.hasView = GZ, yZ.emitFiltered = GZ;
        let rZ = sZ ? this.root.unreliableChanges : this.root.changes;
        for (; rZ = rZ.next;) {
          const QZ = rZ.changeTree;
          if (GZ && !fZ.isChangeTreeVisible(QZ)) continue;
          const NZ = sZ ? QZ.unreliableRecorder : QZ;
          if (!NZ || !NZ.has()) continue;
          const gZ = QZ.encDescriptor;
          yZ.changeTree = QZ, yZ.ref = QZ.ref, yZ.encoder = gZ.encoder, yZ.filter = gZ.filter, yZ.metadata = gZ.metadata, yZ.treeIsFiltered = QZ.isFiltered, yZ.isSchema = gZ.isSchema, yZ.filterBitmask = gZ.filterBitmask, yZ.tags = gZ.tags, yZ.structSwitchEmitted = !1, yZ.isRootTree = QZ === pZ, yZ.shouldEmitSwitch = GZ || ZZ.offset > aZ || !yZ.isRootTree, NZ.forEachWithCtx(yZ, Oa)
        }
        return sZ || GZ || !this._isStreamBroadcastMode || this._emitStreamBroadcast(QZ, ZZ), ZZ.offset > QZ.byteLength ? (QZ = this._resizeBuffer(QZ, ZZ.offset), ZZ.offset = aZ, this._encodeChannel(ZZ, fZ, QZ, aZ, sZ)) : QZ.subarray(0, ZZ.offset)
      }
      encodeFullSync(ZZ, fZ, QZ, aZ) {
        let sZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ZZ.offset;
        this.root.pendingFilterRefresh.length > 0 && rQ(this.root);
        const GZ = void 0 !== aZ,
          pZ = this.state[uZ],
          yZ = this._encodeCtx;
        return yZ.self = this, yZ.buffer = fZ, yZ.it = ZZ, yZ.view = aZ, yZ.isEncodeAll = !0, yZ.hasView = GZ, yZ.emitFiltered = QZ, yZ.gen = ++this._fullSyncGen, yZ.initialOffset = sZ, yZ.rootChangeTree = pZ, Da(yZ, pZ), ZZ.offset > fZ.byteLength ? (fZ = this._resizeBuffer(fZ, ZZ.offset), ZZ.offset = sZ, this.encodeFullSync(ZZ, fZ, QZ, aZ, sZ)) : fZ.subarray(0, ZZ.offset)
      }
      _resizeBuffer(ZZ, fZ) {
        const QZ = Math.ceil(fZ / Ta.BUFFER_SIZE) * Ta.BUFFER_SIZE,
          aZ = new Uint8Array(QZ);
        return aZ.set(ZZ), ZZ === this.sharedBuffer && (this.sharedBuffer = aZ), aZ
      }
      encodeAll() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.sharedBuffer;
        return this.encodeFullSync(ZZ, fZ, !1)
      }
      encodeAllView(ZZ, fZ, QZ) {
        let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const sZ = QZ.offset;
        return aZ = this.encodeFullSync(QZ, aZ, !0, ZZ, sZ), Fa(aZ.subarray(0, fZ), aZ.subarray(sZ, QZ.offset))
      }
      ensureCapacity(ZZ, fZ) {
        if (fZ + Ta.BUFFER_SIZE <= ZZ.byteLength) return ZZ;
        const QZ = Math.ceil((fZ + Ta.BUFFER_SIZE) / Ta.BUFFER_SIZE) * Ta.BUFFER_SIZE,
          aZ = new Uint8Array(QZ);
        return aZ.set(ZZ.subarray(0, fZ)), ZZ === this.sharedBuffer && (this.sharedBuffer = aZ), aZ
      }
      encodeView(ZZ, fZ, QZ) {
        let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer,
          GZ = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const pZ = QZ.offset;
        this._emitStreamPriority(ZZ);
        for (const rZ of ZZ.changes.keys()) {
          const fZ = ZZ.changes.get(rZ),
            GZ = this.root.changeTrees[rZ];
          if (void 0 === GZ) {
            ZZ.changes.delete(rZ);
            continue
          }
          if (0 === fZ.size) continue;
          const pZ = GZ.encDescriptor,
            NZ = pZ.encoder,
            gZ = pZ.metadata,
            IZ = GZ.ref,
            KZ = GZ.refTarget;
          aZ = this.ensureCapacity(aZ, QZ.offset), aZ[QZ.offset++] = 255, ff.number(aZ, IZ[yZ], QZ);
          for (const [rZ, vZ] of fZ) {
            let fZ;
            if (-1 === rZ) {
              const ZZ = KZ.tmpItems,
                fZ = KZ.deletedIndexes;
              for (let pZ = 0; pZ < ZZ.length; pZ++) void 0 !== ZZ[pZ] && !0 !== fZ[pZ] && NZ(this, aZ, GZ, pZ, sZ.ADD, QZ, !1, !0, gZ);
              continue
            }
            if ("number" === typeof rZ) fZ = rZ;
            else {
              const QZ = rZ.indexInParent(IZ);
              if (void 0 === QZ) continue;
              if (fZ = QZ, vZ === sZ.ADD && GZ.getChange(fZ) === sZ.DELETE) {
                ZZ.changes.delete(rZ.ref[yZ]);
                continue
              }
            }
            NZ(this, aZ, GZ, fZ, void 0 !== KZ[CZ](fZ) && vZ || sZ.DELETE, QZ, !1, !0, gZ)
          }
        }
        return ZZ.changes.clear(), aZ = this.encode(QZ, ZZ, aZ), GZ ? Fa(aZ.subarray(0, fZ), aZ.subarray(pZ, QZ.offset)) : aZ.subarray(pZ, QZ.offset)
      }
      encodeUnreliableView(ZZ, fZ, QZ) {
        let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const sZ = QZ.offset;
        return aZ = this.encodeUnreliable(QZ, ZZ, aZ, sZ), Fa(aZ.subarray(0, fZ), aZ.subarray(sZ, QZ.offset))
      }
      _emitStreamBroadcast(ZZ, fZ) {
        const QZ = this.root.streamTrees;
        for (const aZ of QZ) {
          const QZ = aZ,
            GZ = QZ[uZ],
            pZ = QZ[yZ];
          if (void 0 === pZ) continue;
          const rZ = QZ._stream,
            NZ = rZ.broadcastDeletes,
            gZ = rZ.broadcastPending,
            IZ = rZ.sentBroadcast,
            KZ = NZ.size > 0,
            vZ = gZ.size > 0,
            qZ = GZ.encDescriptor,
            zZ = qZ.encoder,
            hZ = qZ.metadata;
          if (KZ || vZ) {
            if (ZZ[fZ.offset++] = 255, ff.number(ZZ, pZ, fZ), KZ) {
              for (const QZ of NZ) zZ(this, ZZ, GZ, QZ, sZ.DELETE, fZ, !1, !1, hZ);
              NZ.clear()
            }
            const aZ = rZ.maxPerTick,
              vZ = [];
            let qZ = 0;
            const oZ = [];
            for (const pZ of gZ) {
              if (qZ >= aZ) break;
              const yZ = QZ[CZ](pZ);
              void 0 !== yZ ? (zZ(this, ZZ, GZ, pZ, sZ.ADD, fZ, !1, !1, hZ), IZ.add(pZ), vZ.push(yZ), oZ.push(pZ), qZ++) : oZ.push(pZ)
            }
            for (const ZZ of oZ) gZ.delete(ZZ);
            for (const QZ of vZ) {
              const aZ = QZ[uZ];
              if (void 0 === aZ) continue;
              const GZ = QZ[yZ];
              if (void 0 === GZ) continue;
              ZZ[fZ.offset++] = 255, ff.number(ZZ, GZ, fZ);
              const pZ = aZ.encDescriptor,
                rZ = pZ.encoder,
                NZ = pZ.metadata;
              aZ.forEachLive((QZ => {
                xf.hasUnreliableAtIndex(NZ, QZ) || rZ(this, ZZ, aZ, QZ, sZ.ADD, fZ, !1, !1, NZ)
              }))
            }
          }
          for (const aZ of IZ) {
            const sZ = QZ[CZ](aZ);
            if (void 0 === sZ) continue;
            const GZ = sZ[uZ];
            if (void 0 === GZ || !GZ.has()) continue;
            const pZ = sZ[yZ];
            if (void 0 === pZ) continue;
            ZZ[fZ.offset++] = 255, ff.number(ZZ, pZ, fZ);
            const rZ = GZ.encDescriptor,
              NZ = rZ.encoder,
              gZ = rZ.metadata;
            GZ.forEach(((QZ, aZ) => {
              QZ < 0 || xf.hasUnreliableAtIndex(gZ, QZ) || NZ(this, ZZ, GZ, QZ, aZ, fZ, !1, !1, gZ)
            }))
          }
        }
      }
      _emitStreamPriority(ZZ) {
        const fZ = this.root.streamTrees;
        if (0 === fZ.size) return;
        const QZ = ZZ.id;
        for (const aZ of fZ) {
          const fZ = aZ,
            GZ = fZ._stream,
            pZ = GZ.pendingByView.get(QZ);
          if (void 0 === pZ || 0 === pZ.size) continue;
          const rZ = GZ.priorityByView?.get(QZ),
            NZ = void 0 !== rZ,
            gZ = GZ.priority,
            IZ = GZ.maxPerTick,
            KZ = [],
            vZ = [];
          if (NZ || void 0 !== gZ) {
            const QZ = [],
              aZ = [];
            let sZ = 0;
            for (const GZ of pZ) {
              const pZ = fZ[CZ](GZ);
              if (void 0 === pZ) {
                vZ.push(GZ);
                continue
              }
              const yZ = NZ ? rZ(pZ) : gZ(ZZ, pZ);
              if (sZ < IZ) {
                let ZZ = sZ++;
                for (; ZZ > 0 && aZ[ZZ - 1] < yZ;) aZ[ZZ] = aZ[ZZ - 1], QZ[ZZ] = QZ[ZZ - 1], ZZ--;
                aZ[ZZ] = yZ, QZ[ZZ] = GZ
              } else if (yZ > aZ[IZ - 1]) {
                let ZZ = IZ - 1;
                for (; ZZ > 0 && aZ[ZZ - 1] < yZ;) aZ[ZZ] = aZ[ZZ - 1], QZ[ZZ] = QZ[ZZ - 1], ZZ--;
                aZ[ZZ] = yZ, QZ[ZZ] = GZ
              }
            }
            for (let ZZ = 0; ZZ < sZ; ZZ++) KZ.push(QZ[ZZ])
          } else
            for (const ZZ of pZ) {
              if (KZ.length >= IZ) break;
              KZ.push(ZZ)
            }
          for (const ZZ of vZ) pZ.delete(ZZ);
          const qZ = KZ.length;
          let zZ = GZ.sentByView.get(QZ);
          void 0 === zZ && (zZ = new Set, GZ.sentByView.set(QZ, zZ));
          for (let QZ = 0; QZ < qZ; QZ++) {
            const aZ = KZ[QZ],
              GZ = fZ[CZ](aZ);
            if (void 0 === GZ) {
              pZ.delete(aZ);
              continue
            }
            ZZ._addImmediate(GZ);
            const rZ = GZ[uZ];
            if (void 0 !== rZ) {
              const fZ = GZ[yZ];
              let QZ = ZZ.changes.get(fZ);
              void 0 === QZ && (QZ = new Map, ZZ.changes.set(fZ, QZ));
              const aZ = rZ.metadata;
              rZ.forEachLive((ZZ => {
                xf.hasUnreliableAtIndex(aZ, ZZ) || QZ.set(ZZ, sZ.ADD)
              }))
            }
            pZ.delete(aZ), zZ.add(aZ)
          }
        }
      }
      discardChanges() {
        const ZZ = this.root.changes;
        let fZ = ZZ.next;
        const QZ = this.root;
        for (; fZ;) {
          const ZZ = fZ.next;
          fZ.changeTree.endEncode(), QZ.releaseNode(fZ), fZ = ZZ
        }
        ZZ.next = void 0, ZZ.tail = void 0
      }
      discardUnreliableChanges() {
        const ZZ = this.root.unreliableChanges;
        let fZ = ZZ.next;
        const QZ = this.root;
        for (; fZ;) {
          const ZZ = fZ.next;
          fZ.changeTree.endEncodeUnreliable(), QZ.releaseNode(fZ), fZ = ZZ
        }
        ZZ.next = void 0, ZZ.tail = void 0
      }
      tryEncodeTypeId(ZZ, fZ, QZ, aZ) {
        const sZ = this.context.getTypeId(fZ),
          GZ = this.context.getTypeId(QZ);
        void 0 !== GZ ? sZ !== GZ && (ZZ[aZ.offset++] = 213, ff.number(ZZ, GZ, aZ)) : console.warn(`@colyseus/schema WARNING: Class "${QZ.name}" is not registered on TypeRegistry - Please either tag the class with @entity or define a @type() field.`)
      }
      get hasChanges() {
        return void 0 !== this.root.changes.next || this._hasStreamBacklog()
      }
      get _isStreamBroadcastMode() {
        return 0 === this.root.activeViews.size && this.root.streamTrees.size > 0
      }
      _hasStreamBacklog() {
        const ZZ = this.root;
        if (0 === ZZ.streamTrees.size) return !1;
        const fZ = 0 === ZZ.activeViews.size;
        for (const QZ of ZZ.streamTrees)
          if (fZ ? df(QZ) : Xf(QZ, ZZ)) return !0;
        return !1
      }
      get hasUnreliableChanges() {
        return void 0 !== this.root.unreliableChanges.next
      }
    }
    class Ra extends Error {
      constructor(ZZ) {
        super(ZZ), this.name = "DecodingWarning"
      }
    }
    const ma = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class la {
      refs = new Map;
      refCount = {};
      deletedRefs = new Set;
      callbacks = {};
      nextUniqueId = 0;
      getNextUniqueId() {
        return this.nextUniqueId++
      }
      addRef(ZZ, fZ) {
        let QZ = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.refs.set(ZZ, fZ), void 0 === fZ[yZ] ? (ma.value = ZZ, Object.defineProperty(fZ, yZ, ma)) : fZ[yZ] !== ZZ && (fZ[yZ] = ZZ), QZ && (this.refCount[ZZ] = (this.refCount[ZZ] || 0) + 1), this.deletedRefs.has(ZZ) && this.deletedRefs.delete(ZZ)
      }
      removeRef(ZZ) {
        const fZ = this.refCount[ZZ];
        if (void 0 !== fZ)
          if (0 !== fZ)(this.refCount[ZZ] = fZ - 1) <= 0 && this.deletedRefs.add(ZZ);
          else try {
            const fZ = this.refs.get(ZZ);
            throw new Ra(`trying to remove refId '${ZZ}' with 0 refCount (${fZ.constructor.name}: ${JSON.stringify(fZ)})`)
          } catch (ys) {
            console.warn(ys)
          } else try {
            throw new Ra("trying to remove refId that doesn't exist: " + ZZ)
          } catch (ys) {
            console.warn(ys)
          }
      }
      clearRefs() {
        this.refs.clear(), this.deletedRefs.clear(), this.callbacks = {}, this.refCount = {}
      }
      garbageCollectDeletedRefs() {
        this.deletedRefs.forEach((ZZ => {
          if (this.refCount[ZZ] > 0) return;
          const fZ = this.refs.get(ZZ),
            QZ = fZ.constructor[Symbol.metadata];
          if (null != QZ)
            for (const aZ in QZ) {
              const ZZ = fZ[QZ[aZ].name];
              if ("object" === typeof ZZ && ZZ) {
                const fZ = ZZ[yZ];
                void 0 === fZ || this.deletedRefs.has(fZ) || this.removeRef(fZ)
              }
            } else "function" === typeof fZ[qZ] && Array.from(fZ.values()).forEach((ZZ => {
              const fZ = ZZ[yZ];
              void 0 === fZ || this.deletedRefs.has(fZ) || this.removeRef(fZ)
            }));
          this.refs.delete(ZZ), delete this.refCount[ZZ], delete this.callbacks[ZZ]
        })), this.deletedRefs.clear()
      }
      addCallback(ZZ, fZ, QZ) {
        if (void 0 === ZZ) {
          const ZZ = "number" === typeof fZ ? sZ[fZ] : fZ;
          throw new Error(`Can't addCallback on '${ZZ}' (refId is undefined)`)
        }
        return this.callbacks[ZZ] || (this.callbacks[ZZ] = {}), this.callbacks[ZZ][fZ] || (this.callbacks[ZZ][fZ] = []), this.callbacks[ZZ][fZ].push(QZ), () => this.removeCallback(ZZ, fZ, QZ)
      }
      removeCallback(ZZ, fZ, QZ) {
        const aZ = this.callbacks?.[ZZ]?.[fZ]?.indexOf(QZ);
        void 0 !== aZ && -1 !== aZ && ta(this.callbacks[ZZ][fZ], aZ)
      }
    }
    class xa {
      context;
      state;
      root;
      currentRefId = 0;
      QV;
      resyncVisited = null;
      resyncDamaged = !1;
      constructor(ZZ, fZ) {
        this.setState(ZZ), this.context = fZ || new Yf(ZZ.constructor)
      }
      setState(ZZ) {
        this.state = ZZ, this.root = new la, this.root.addRef(0, ZZ)
      }
      decode(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            offset: 0
          },
          QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.state;
        const sZ = void 0 !== this.QV ? [] : null,
          GZ = this.root,
          pZ = ZZ.byteLength;
        let yZ = QZ.constructor[gZ];
        for (this.currentRefId = 0; fZ.offset < pZ;) {
          if (ZZ[fZ.offset] == aZ) {
            fZ.offset++, QZ[nZ]?.();
            const aZ = of.number(ZZ, fZ),
              sZ = GZ.refs.get(aZ);
            sZ ? (QZ = sZ, yZ = QZ.constructor[gZ], this.currentRefId = aZ) : (console.error(`"refId" not found: ${aZ}`, {
              previousRef: QZ,
              previousRefId: this.currentRefId
            }), console.warn("Please report this issue to the developers."), this.skipCurrentStructure(ZZ, fZ, pZ));
            continue
          } - 1 !== yZ(this, ZZ, fZ, QZ, sZ) || (console.warn("@colyseus/schema: definition mismatch"), this.skipCurrentStructure(ZZ, fZ, pZ))
        }
        return QZ[nZ]?.(), null !== this.resyncVisited && function(ZZ, fZ) {
          ZZ.resyncDamaged ? console.warn("@colyseus/schema: resync sweep skipped \u2014 parts of the payload could not be decoded. Stale entries may persist until the next resync.") : YQ(ZZ, ZZ.state, new Set, fZ)
        }(this, sZ), null !== sZ && this.QV?.(sZ), GZ.garbageCollectDeletedRefs(), sZ
      }
      decodeResync(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          offset: 0
        };
        this.resyncVisited = new Map, this.resyncDamaged = !1;
        try {
          return this.decode(ZZ, fZ)
        } finally {
          this.resyncVisited = null
        }
      }
      skipCurrentStructure(ZZ, fZ, QZ) {
        null !== this.resyncVisited && (this.resyncDamaged = !0);
        const sZ = {
          offset: fZ.offset
        };
        for (; fZ.offset < QZ && (ZZ[fZ.offset] !== aZ || (sZ.offset = fZ.offset + 1, !this.root.refs.has(of.number(ZZ, sZ))));) fZ.offset++
      }
      getInstanceType(ZZ, fZ, QZ) {
        let aZ;
        if (213 === ZZ[fZ.offset]) {
          fZ.offset++;
          const QZ = of.number(ZZ, fZ);
          aZ = this.context.get(QZ)
        }
        return aZ || QZ
      }
      createInstanceOfType(ZZ) {
        return ZZ.initializeForDecoder()
      }
      removeChildRefs(ZZ, fZ) {
        const QZ = "string" !== typeof ZZ[qZ],
          aZ = ZZ[yZ];
        ZZ.forEach(((GZ, pZ) => {
          fZ?.push({
            ref: ZZ,
            refId: aZ,
            op: sZ.DELETE,
            field: pZ,
            value: void 0,
            previousValue: GZ
          }), QZ && this.root.removeRef(GZ[yZ])
        }))
      }
    }
    const wa = ea({
        min: ua.float64(),
        max: ua.float64(),
        bits: ua.uint8(),
        mode: ua.uint8()
      }, "QuantizedDescriptor"),
      ja = ea({
        name: ua.string(),
        type: ua.string(),
        referencedType: ua.number(),
        childPrimitive: ua.string(),
        quantized: ua.ref(wa).optional()
      }, "ReflectionField"),
      Ba = ea({
        id: ua.number(),
        extendsId: ua.number(),
        fields: ua.array(ja)
      }, "ReflectionType"),
      Zs = ea({
        types: ua.array(Ba),
        rootType: ua.number()
      }, "Reflection");

    function fs(ZZ) {
      const fZ = ZZ.root,
        QZ = fZ.callbacks,
        aZ = new WeakMap;
      let GZ;

      function pZ(ZZ, QZ) {
        let NZ = QZ.instance?.constructor[Symbol.metadata] || ZZ,
          gZ = QZ.instance && "function" === typeof QZ.instance.forEach || ZZ && !Xa.is(ZZ);
        if (NZ && !gZ) {
          const ZZ = function(ZZ, sZ, pZ, rZ) {
            return rZ && void 0 !== QZ.instance[sZ] && !aZ.has(GZ) && pZ(QZ.instance[sZ], void 0), fZ.addCallback(ZZ[yZ], sZ, pZ)
          };
          return new Proxy({
            listen: function(fZ, sZ) {
              let pZ = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
              if (QZ.instance) return ZZ(QZ.instance, fZ, sZ, pZ);
              {
                let yZ = () => {};
                return QZ.onInstanceAvailable(((QZ, rZ) => {
                  yZ = ZZ(QZ, fZ, sZ, pZ && rZ && !aZ.has(GZ))
                })), () => yZ()
              }
            },
            onChange: function(ZZ) {
              return fZ.addCallback(QZ.instance[yZ], sZ.REPLACE, ZZ)
            },
            bindTo: function(ZZ, aZ) {
              return aZ || (aZ = Object.keys(NZ).map((ZZ => NZ[ZZ].name))), fZ.addCallback(QZ.instance[yZ], sZ.REPLACE, (() => {
                aZ.forEach((fZ => ZZ[fZ] = QZ.instance[fZ]))
              }))
            }
          }, {
            get(ZZ, fZ) {
              const aZ = NZ[NZ[fZ]];
              if (aZ) {
                const ZZ = QZ.instance?.[fZ],
                  sZ = aZ => {
                    const sZ = rZ(QZ.instance).listen(fZ, ((ZZ, fZ) => {
                      aZ(ZZ, !1), sZ?.()
                    }), !1);
                    void 0 !== ZZ?.[yZ] && aZ(ZZ, !0)
                  };
                return pZ(aZ.type, {
                  instance: void 0 !== ZZ?.[yZ] && ZZ,
                  parentInstance: QZ.instance,
                  onInstanceAvailable: sZ
                })
              }
              return ZZ[fZ]
            },
            has: (ZZ, fZ) => void 0 !== NZ[fZ],
            set(ZZ, fZ, QZ) {
              throw new Error("not allowed")
            },
            deleteProperty(ZZ, fZ) {
              throw new Error("not allowed")
            }
          })
        } {
          const ZZ = function(ZZ, QZ, pZ) {
              return pZ && ZZ.forEach(((ZZ, fZ) => QZ(ZZ, fZ))), fZ.addCallback(ZZ[yZ], sZ.ADD, ((ZZ, fZ) => {
                aZ.set(QZ, !0), GZ = QZ, QZ(ZZ, fZ), aZ.delete(QZ), GZ = void 0
              }))
            },
            pZ = function(ZZ, QZ) {
              return fZ.addCallback(ZZ[yZ], sZ.DELETE, QZ)
            },
            rZ = function(ZZ, QZ) {
              return fZ.addCallback(ZZ[yZ], sZ.REPLACE, QZ)
            };
          return new Proxy({
            qP: function(fZ) {
              let sZ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
              if (QZ.instance) return ZZ(QZ.instance, fZ, sZ && !aZ.has(GZ));
              if (QZ.onInstanceAvailable) {
                let pZ = () => {};
                return QZ.onInstanceAvailable(((QZ, yZ) => {
                  pZ = ZZ(QZ, fZ, sZ && yZ && !aZ.has(GZ))
                })), () => pZ()
              }
            },
            Zk: function(ZZ) {
              if (QZ.instance) return pZ(QZ.instance, ZZ);
              if (QZ.onInstanceAvailable) {
                let fZ = () => {};
                return QZ.onInstanceAvailable((QZ => {
                  fZ = pZ(QZ, ZZ)
                })), () => fZ()
              }
            },
            onChange: function(ZZ) {
              if (QZ.instance) return rZ(QZ.instance, ZZ);
              if (QZ.onInstanceAvailable) {
                let fZ = () => {};
                return QZ.onInstanceAvailable((QZ => {
                  fZ = rZ(QZ, ZZ)
                })), () => fZ()
              }
            }
          }, {
            get(ZZ, fZ) {
              if (!ZZ[fZ]) throw new Error(`Can't access '${fZ}' through callback proxy. access the instance directly.`);
              return ZZ[fZ]
            },
            has: (ZZ, fZ) => void 0 !== ZZ[fZ],
            set(ZZ, fZ, QZ) {
              throw new Error("not allowed")
            },
            deleteProperty(ZZ, fZ) {
              throw new Error("not allowed")
            }
          })
        }
      }

      function rZ(ZZ) {
        return pZ(void 0, {
          instance: ZZ
        })
      }
      return ZZ.QV = function(ZZ) {
        const fZ = new Set;
        for (let aZ = 0, GZ = ZZ.length; aZ < GZ; aZ++) {
          const GZ = ZZ[aZ],
            pZ = GZ.refId,
            rZ = GZ.ref,
            NZ = QZ[pZ];
          if (NZ) {
            if ((GZ.op & sZ.DELETE) === sZ.DELETE && Xa.isSchema(GZ.previousValue)) {
              const ZZ = QZ[GZ.previousValue[yZ]]?.[sZ.DELETE];
              for (let fZ = ZZ?.length - 1; fZ >= 0; fZ--) ZZ[fZ]()
            }
            if (Xa.isSchema(rZ)) {
              if (!fZ.has(pZ)) {
                const ZZ = NZ?.[sZ.REPLACE];
                for (let fZ = ZZ?.length - 1; fZ >= 0; fZ--) ZZ[fZ]()
              }
              if (NZ.hasOwnProperty(GZ.field)) {
                const ZZ = NZ[GZ.field];
                for (let fZ = ZZ?.length - 1; fZ >= 0; fZ--) ZZ[fZ](GZ.value, GZ.previousValue)
              }
            } else {
              if ((GZ.op & sZ.DELETE) === sZ.DELETE) {
                if (void 0 !== GZ.previousValue) {
                  const ZZ = NZ[sZ.DELETE];
                  for (let fZ = ZZ?.length - 1; fZ >= 0; fZ--) ZZ[fZ](GZ.previousValue, GZ.dynamicIndex ?? GZ.field)
                }
                if ((GZ.op & sZ.ADD) === sZ.ADD) {
                  const ZZ = NZ[sZ.ADD];
                  for (let fZ = ZZ?.length - 1; fZ >= 0; fZ--) ZZ[fZ](GZ.value, GZ.dynamicIndex ?? GZ.field)
                }
              } else if ((GZ.op & sZ.ADD) === sZ.ADD && GZ.previousValue !== GZ.value) {
                const ZZ = NZ[sZ.ADD];
                for (let fZ = ZZ?.length - 1; fZ >= 0; fZ--) ZZ[fZ](GZ.value, GZ.dynamicIndex ?? GZ.field)
              }
              if (GZ.value !== GZ.previousValue && (void 0 !== GZ.value || void 0 !== GZ.previousValue)) {
                const ZZ = NZ[sZ.REPLACE];
                for (let fZ = ZZ?.length - 1; fZ >= 0; fZ--) ZZ[fZ](GZ.value, GZ.dynamicIndex ?? GZ.field)
              }
            }
            fZ.add(pZ)
          }
        }
      }, rZ
    }

    function Qs(ZZ, fZ) {
      ZZ.QV = fZ
    }
    Zs.encode = function(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        offset: 0
      };
      const QZ = ZZ.context,
        aZ = new Zs,
        sZ = new Ta(aZ),
        GZ = QZ.schemas.get(ZZ.state.constructor);
      GZ > 0 && (aZ.rootType = GZ);
      const pZ = new Set,
        yZ = {},
        rZ = ZZ => {
          if (void 0 === ZZ.extendsId || pZ.has(ZZ.extendsId)) {
            pZ.add(ZZ.id), aZ.types.push(ZZ);
            const fZ = yZ[ZZ.id];
            void 0 !== fZ && (delete yZ[ZZ.id], fZ.forEach((ZZ => rZ(ZZ))))
          } else void 0 === yZ[ZZ.extendsId] && (yZ[ZZ.extendsId] = []), yZ[ZZ.extendsId].push(ZZ)
        };
      QZ.schemas.forEach(((ZZ, fZ) => {
        const aZ = new Ba;
        aZ.id = Number(ZZ);
        const sZ = Object.getPrototypeOf(fZ);
        sZ !== Xa && (aZ.extendsId = QZ.schemas.get(sZ));
        const GZ = fZ[Symbol.metadata];
        if (GZ !== sZ[Symbol.metadata]) {
          const ZZ = GZ[SZ] ?? -1;
          for (let fZ = 0; fZ <= ZZ; fZ++) {
            const ZZ = GZ[fZ];
            if (void 0 === ZZ) continue;
            const sZ = ZZ.name;
            if (!Object.prototype.hasOwnProperty.call(GZ, sZ)) continue;
            const pZ = new ja;
            let yZ;
            if (pZ.name = sZ, "string" === typeof ZZ.type) yZ = ZZ.type;
            else if (Uf(ZZ.type)) {
              const fZ = ZZ.type.quantized;
              yZ = "quantized";
              const QZ = new wa;
              QZ.min = fZ.min, QZ.max = fZ.max, QZ.bits = fZ.bits, QZ.mode = fZ.wrap ? 1 : 0, pZ.quantized = QZ
            } else {
              let fZ;
              Xa.is(ZZ.type) ? (yZ = "ref", fZ = ZZ.type) : (yZ = Object.keys(ZZ.type)[0], "string" === typeof ZZ.type[yZ] ? pZ.childPrimitive = ZZ.type[yZ] : fZ = ZZ.type[yZ]), pZ.referencedType = fZ ? QZ.getTypeId(fZ) : -1
            }
            pZ.type = yZ, aZ.fields.push(pZ)
          }
        }
        rZ(aZ)
      }));
      for (const NZ in yZ) yZ[NZ].forEach((ZZ => aZ.types.push(ZZ)));
      return sZ.encodeAll(fZ).slice(0, fZ.offset)
    }, Zs.decode = function(ZZ, fZ) {
      const QZ = new Zs;
      new xa(QZ).decode(ZZ, fZ);
      const aZ = new Yf;
      QZ.types.forEach((ZZ => {
        const fZ = aZ.get(ZZ.extendsId) ?? Xa,
          QZ = class extends fZ {};
        Yf.register(QZ), aZ.add(QZ, ZZ.id)
      }), {});
      QZ.types.forEach((ZZ => {
        const fZ = aZ.get(ZZ.id),
          sZ = xf.initialize(fZ),
          GZ = [];
        let pZ = ZZ;
        do {
          GZ.push(pZ), pZ = QZ.types.find((ZZ => ZZ.id === pZ.extendsId))
        } while (pZ);
        let yZ = 0;
        GZ.reverse().forEach((ZZ => {
          ((ZZ, fZ, QZ) => {
            fZ.fields.forEach(((fZ, sZ) => {
              const GZ = QZ + sZ;
              if (void 0 !== fZ.quantized) {
                const QZ = fZ.quantized;
                xf.addField(ZZ, GZ, fZ.name, {
                  quantized: Pf({
                    min: QZ.min,
                    max: QZ.max,
                    bits: QZ.bits,
                    mode: 1 === QZ.mode ? "wrap" : "clamp"
                  })
                })
              } else if (void 0 !== fZ.referencedType) {
                const QZ = fZ.type,
                  sZ = aZ.get(fZ.referencedType) ?? fZ.childPrimitive;
                "ref" === QZ ? xf.addField(ZZ, GZ, fZ.name, sZ) : xf.addField(ZZ, GZ, fZ.name, {
                  [QZ]: sZ
                })
              } else xf.addField(ZZ, GZ, fZ.name, fZ.type)
            }))
          })(sZ, ZZ, yZ), yZ += ZZ.fields.length
        }))
      }));
      const sZ = new(aZ.get(QZ.rootType || 0));
      return new xa(sZ, aZ)
    }, Zs.makeEncodable = function(ZZ) {
      const fZ = ZZ[Symbol.metadata];
      if (!fZ) return ZZ;
      const QZ = fZ[SZ];
      if (void 0 === QZ) return ZZ;
      for (let aZ = 0; aZ <= QZ; aZ++) {
        const QZ = fZ[aZ];
        QZ && xf.defineField(ZZ, fZ, aZ, QZ.name, QZ.type)
      }
      return Object.prototype.hasOwnProperty.call(ZZ, AZ) && delete ZZ[AZ], ZZ
    };
    class as {
      sC;
      uniqueRefIds = new Set;
      isTriggering = !1;
      constructor(ZZ) {
        this.sC = ZZ, this.sC.QV = this.QV.bind(this)
      }
      get callbacks() {
        return this.sC.root.callbacks
      }
      get state() {
        return this.sC.state
      }
      addCallback(ZZ, fZ, QZ) {
        return this.sC.root.addCallback(ZZ, fZ, QZ)
      }
      addCallbackOrWaitCollectionAvailable(ZZ, fZ, QZ, aZ) {
        let GZ = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          pZ = () => {};
        const rZ = () => pZ(),
          NZ = ZZ[fZ];
        if (NZ && void 0 !== NZ[yZ]) return GZ = GZ && !1 === this.isTriggering, QZ === sZ.ADD && GZ && NZ.forEach(((ZZ, fZ) => {
          aZ(ZZ, fZ)
        })), this.addCallback(NZ[yZ], QZ, aZ);
        {
          let sZ;
          return sZ = this.addCallback(ZZ[yZ], fZ, ((ZZ, fZ) => {
            null !== ZZ && void 0 !== ZZ && (sZ(), pZ = this.addCallback(ZZ[yZ], QZ, aZ))
          })), pZ = sZ, rZ
        }
      }
      listen() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.listenInstance(this.state, arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2]) : this.listenInstance(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2], arguments.length <= 3 ? void 0 : arguments[3])
      }
      listenInstance(ZZ, fZ, QZ) {
        let aZ = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        aZ = aZ && !1 === this.isTriggering;
        const sZ = ZZ[fZ];
        return aZ && null !== sZ && void 0 !== sZ && QZ(sZ, void 0), this.addCallback(ZZ[yZ], fZ, QZ)
      }
      onChange() {
        if (2 === arguments.length && "string" !== typeof(arguments.length <= 0 ? void 0 : arguments[0])) {
          const ZZ = arguments.length <= 0 ? void 0 : arguments[0],
            fZ = arguments.length <= 1 ? void 0 : arguments[1];
          return this.addCallback(ZZ[yZ], sZ.REPLACE, fZ)
        }
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], sZ.REPLACE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], sZ.REPLACE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      qP() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], sZ.ADD, arguments.length <= 1 ? void 0 : arguments[1], !1 !== (arguments.length <= 2 ? void 0 : arguments[2])) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], sZ.ADD, arguments.length <= 2 ? void 0 : arguments[2], !1 !== (arguments.length <= 3 ? void 0 : arguments[3]))
      }
      Zk() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], sZ.DELETE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], sZ.DELETE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      bindTo(ZZ, fZ, QZ) {
        let aZ = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const GZ = ZZ.constructor[Symbol.metadata];
        QZ || (QZ = Object.keys(GZ).filter((ZZ => !isNaN(Number(ZZ)))).map((ZZ => GZ[ZZ].name)));
        const pZ = () => {
          for (const aZ of QZ) {
            const QZ = ZZ[aZ];
            void 0 !== QZ && (fZ[aZ] = QZ)
          }
        };
        return aZ && pZ(), this.addCallback(ZZ[yZ], sZ.REPLACE, pZ)
      }
      QV(ZZ) {
        this.uniqueRefIds.clear(), this.isTriggering = !0;
        for (let fZ = 0, QZ = ZZ.length; fZ < QZ; fZ++) {
          const QZ = ZZ[fZ],
            aZ = QZ.refId,
            GZ = QZ.ref,
            pZ = this.callbacks[aZ];
          if (pZ) {
            if ((QZ.op & sZ.DELETE) === sZ.DELETE && Xa.isSchema(QZ.previousValue)) {
              const ZZ = QZ.previousValue[yZ],
                fZ = this.callbacks[ZZ]?.[sZ.DELETE];
              if (fZ)
                for (let QZ = fZ.length - 1; QZ >= 0; QZ--) try {
                  fZ[QZ]()
                } catch (ys) {
                  console.error(ys)
                }
            }
            if (Xa.isSchema(GZ)) {
              if (!this.uniqueRefIds.has(aZ)) {
                const ZZ = pZ[sZ.REPLACE];
                if (ZZ)
                  for (let fZ = ZZ.length - 1; fZ >= 0; fZ--) try {
                    ZZ[fZ]()
                  } catch (ys) {
                    console.error(ys)
                  }
              }
              const ZZ = pZ[QZ.field];
              if (ZZ)
                for (let fZ = ZZ.length - 1; fZ >= 0; fZ--) try {
                  ZZ[fZ](QZ.value, QZ.previousValue)
                } catch (ys) {
                  console.error(ys)
                }
            } else {
              const ZZ = QZ.dynamicIndex ?? QZ.field;
              if ((QZ.op & sZ.DELETE) === sZ.DELETE) {
                if (void 0 !== QZ.previousValue) {
                  const fZ = pZ[sZ.DELETE];
                  if (fZ)
                    for (let aZ = fZ.length - 1; aZ >= 0; aZ--) try {
                      fZ[aZ](QZ.previousValue, ZZ)
                    } catch (ys) {
                      console.error(ys)
                    }
                }
                if ((QZ.op & sZ.ADD) === sZ.ADD) {
                  const fZ = pZ[sZ.ADD];
                  if (fZ)
                    for (let aZ = fZ.length - 1; aZ >= 0; aZ--) try {
                      fZ[aZ](QZ.value, ZZ)
                    } catch (ys) {
                      console.error(ys)
                    }
                }
              } else if ((QZ.op & sZ.ADD) === sZ.ADD && QZ.previousValue !== QZ.value) {
                const fZ = pZ[sZ.ADD];
                if (fZ)
                  for (let aZ = fZ.length - 1; aZ >= 0; aZ--) try {
                    fZ[aZ](QZ.value, ZZ)
                  } catch (ys) {
                    console.error(ys)
                  }
              }
              if (QZ.value !== QZ.previousValue) {
                const fZ = pZ[sZ.REPLACE];
                if (fZ)
                  for (let aZ = fZ.length - 1; aZ >= 0; aZ--) try {
                    fZ[aZ](ZZ, QZ.value)
                  } catch (ys) {
                    console.error(ys)
                  }
              }
            }
            this.uniqueRefIds.add(aZ)
          }
        }
        this.isTriggering = !1
      }
    }
    const ss = {
      get(ZZ) {
        if (ZZ instanceof xa) return new as(ZZ);
        if ("sC" in ZZ.KJ) return new as(ZZ.KJ.sC);
        throw new Error("Invalid room or decoder")
      },
      getLegacy(ZZ) {
        if (ZZ instanceof xa) return fs(ZZ);
        if ("sC" in ZZ.KJ) return fs(ZZ.KJ.sC);
        throw new Error("Invalid room or decoder")
      },
      getRawChanges: (ZZ, fZ) => Qs(ZZ, fZ)
    };
    class Gs {
      _free = [];
      _factory;
      _maxSize;
      constructor(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._factory = ZZ, this._maxSize = fZ.maxSize ?? 1 / 0;
        const QZ = fZ.preallocate ?? 0;
        for (let aZ = 0; aZ < QZ; aZ++) this._free.push(ZZ())
      }
      acquire() {
        return this._free.length > 0 ? this._free.pop() : this._factory()
      }
      release(ZZ) {
        Xa.reset(ZZ), this._free.length < this._maxSize && this._free.push(ZZ)
      }
      get size() {
        return this._free.length
      }
    }

    function ps(ZZ) {
      return new Gs((() => new ZZ), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
    }
    bf("map", {
      constructor: pa
    }), bf("array", {
      constructor: sa
    }), bf("set", {
      constructor: ra
    }), bf("collection", {
      constructor: ya
    })
  },
  13847: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      __addDisposableResource: () => HZ,
      __assign: () => GZ,
      __asyncDelegator: () => WZ,
      __asyncGenerator: () => AZ,
      __asyncValues: () => SZ,
      __await: () => bZ,
      __awaiter: () => vZ,
      __classPrivateFieldGet: () => EZ,
      __classPrivateFieldIn: () => iZ,
      __classPrivateFieldSet: () => tZ,
      __createBinding: () => qZ,
      __decorate: () => yZ,
      __disposeResources: () => UZ,
      __esDecorate: () => NZ,
      __exportStar: () => zZ,
      __extends: () => sZ,
      __generator: () => uZ,
      __importDefault: () => dZ,
      __importStar: () => XZ,
      __makeTemplateObject: () => LZ,
      __metadata: () => KZ,
      __param: () => rZ,
      __propKey: () => IZ,
      __read: () => oZ,
      __rest: () => pZ,
      __rewriteRelativeImportExtension: () => kZ,
      __runInitializers: () => gZ,
      __setFunctionName: () => CZ,
      __spread: () => nZ,
      __spreadArray: () => cZ,
      __spreadArrays: () => JZ,
      __values: () => hZ,
      default: () => VZ
    });
    var aZ = function(ZZ, fZ) {
      return aZ = Object.setPrototypeOf || {
        __proto__: []
      }
      instanceof Array && function(ZZ, fZ) {
        ZZ.__proto__ = fZ
      } || function(ZZ, fZ) {
        for (var QZ in fZ) Object.prototype.hasOwnProperty.call(fZ, QZ) && (ZZ[QZ] = fZ[QZ])
      }, aZ(ZZ, fZ)
    };

    function sZ(ZZ, fZ) {
      if ("function" !== typeof fZ && null !== fZ) throw new TypeError("Class extends value " + String(fZ) + " is not a constructor or null");

      function QZ() {
        this.constructor = ZZ
      }
      aZ(ZZ, fZ), ZZ.prototype = null === fZ ? Object.create(fZ) : (QZ.prototype = fZ.prototype, new QZ)
    }
    var GZ = function() {
      return GZ = Object.assign || function(ZZ) {
        for (var fZ, QZ = 1, aZ = arguments.length; QZ < aZ; QZ++)
          for (var sZ in fZ = arguments[QZ]) Object.prototype.hasOwnProperty.call(fZ, sZ) && (ZZ[sZ] = fZ[sZ]);
        return ZZ
      }, GZ.apply(this, arguments)
    };

    function pZ(ZZ, fZ) {
      var QZ = {};
      for (var aZ in ZZ) Object.prototype.hasOwnProperty.call(ZZ, aZ) && fZ.indexOf(aZ) < 0 && (QZ[aZ] = ZZ[aZ]);
      if (null != ZZ && "function" === typeof Object.getOwnPropertySymbols) {
        var sZ = 0;
        for (aZ = Object.getOwnPropertySymbols(ZZ); sZ < aZ.length; sZ++) fZ.indexOf(aZ[sZ]) < 0 && Object.prototype.propertyIsEnumerable.call(ZZ, aZ[sZ]) && (QZ[aZ[sZ]] = ZZ[aZ[sZ]])
      }
      return QZ
    }

    function yZ(ZZ, fZ, QZ, aZ) {
      var sZ, GZ = arguments.length,
        pZ = GZ < 3 ? fZ : null === aZ ? aZ = Object.getOwnPropertyDescriptor(fZ, QZ) : aZ;
      if ("object" === typeof Reflect && "function" === typeof Reflect.decorate) pZ = Reflect.decorate(ZZ, fZ, QZ, aZ);
      else
        for (var yZ = ZZ.length - 1; yZ >= 0; yZ--)(sZ = ZZ[yZ]) && (pZ = (GZ < 3 ? sZ(pZ) : GZ > 3 ? sZ(fZ, QZ, pZ) : sZ(fZ, QZ)) || pZ);
      return GZ > 3 && pZ && Object.defineProperty(fZ, QZ, pZ), pZ
    }

    function rZ(ZZ, fZ) {
      return function(QZ, aZ) {
        fZ(QZ, aZ, ZZ)
      }
    }

    function NZ(ZZ, fZ, QZ, aZ, sZ, GZ) {
      function pZ(ZZ) {
        if (void 0 !== ZZ && "function" !== typeof ZZ) throw new TypeError("Function expected");
        return ZZ
      }
      for (var yZ, rZ = aZ.kind, NZ = "getter" === rZ ? "get" : "setter" === rZ ? "set" : "value", gZ = !fZ && ZZ ? aZ.static ? ZZ : ZZ.prototype : null, IZ = fZ || (gZ ? Object.getOwnPropertyDescriptor(gZ, aZ.name) : {}), CZ = !1, KZ = QZ.length - 1; KZ >= 0; KZ--) {
        var vZ = {};
        for (var uZ in aZ) vZ[uZ] = "access" === uZ ? {} : aZ[uZ];
        for (var uZ in aZ.access) vZ.access[uZ] = aZ.access[uZ];
        vZ.addInitializer = function(ZZ) {
          if (CZ) throw new TypeError("Cannot add initializers after decoration has completed");
          GZ.push(pZ(ZZ || null))
        };
        var qZ = (0, QZ[KZ])("accessor" === rZ ? {
          get: IZ.get,
          set: IZ.set
        } : IZ[NZ], vZ);
        if ("accessor" === rZ) {
          if (void 0 === qZ) continue;
          if (null === qZ || "object" !== typeof qZ) throw new TypeError("Object expected");
          (yZ = pZ(qZ.get)) && (IZ.get = yZ), (yZ = pZ(qZ.set)) && (IZ.set = yZ), (yZ = pZ(qZ.init)) && sZ.unshift(yZ)
        } else(yZ = pZ(qZ)) && ("field" === rZ ? sZ.unshift(yZ) : IZ[NZ] = yZ)
      }
      gZ && Object.defineProperty(gZ, aZ.name, IZ), CZ = !0
    }

    function gZ(ZZ, fZ, QZ) {
      for (var aZ = arguments.length > 2, sZ = 0; sZ < fZ.length; sZ++) QZ = aZ ? fZ[sZ].call(ZZ, QZ) : fZ[sZ].call(ZZ);
      return aZ ? QZ : void 0
    }

    function IZ(ZZ) {
      return "symbol" === typeof ZZ ? ZZ : "".concat(ZZ)
    }

    function CZ(ZZ, fZ, QZ) {
      return "symbol" === typeof fZ && (fZ = fZ.description ? "[".concat(fZ.description, "]") : ""), Object.defineProperty(ZZ, "name", {
        configurable: !0,
        value: QZ ? "".concat(QZ, " ", fZ) : fZ
      })
    }

    function KZ(ZZ, fZ) {
      if ("object" === typeof Reflect && "function" === typeof Reflect.metadata) return Reflect.metadata(ZZ, fZ)
    }

    function vZ(ZZ, fZ, QZ, aZ) {
      return new(QZ || (QZ = Promise))((function(sZ, GZ) {
        function pZ(ZZ) {
          try {
            rZ(aZ.next(ZZ))
          } catch (fZ) {
            GZ(fZ)
          }
        }

        function yZ(ZZ) {
          try {
            rZ(aZ.throw(ZZ))
          } catch (fZ) {
            GZ(fZ)
          }
        }

        function rZ(ZZ) {
          var fZ;
          ZZ.done ? sZ(ZZ.value) : (fZ = ZZ.value, fZ instanceof QZ ? fZ : new QZ((function(ZZ) {
            ZZ(fZ)
          }))).then(pZ, yZ)
        }
        rZ((aZ = aZ.apply(ZZ, fZ || [])).next())
      }))
    }

    function uZ(ZZ, fZ) {
      var QZ, aZ, sZ, GZ = {
          label: 0,
          sent: function() {
            if (1 & sZ[0]) throw sZ[1];
            return sZ[1]
          },
          trys: [],
          ops: []
        },
        pZ = Object.create(("function" === typeof Iterator ? Iterator : Object).prototype);
      return pZ.next = yZ(0), pZ.throw = yZ(1), pZ.return = yZ(2), "function" === typeof Symbol && (pZ[Symbol.iterator] = function() {
        return this
      }), pZ;

      function yZ(yZ) {
        return function(rZ) {
          return function(yZ) {
            if (QZ) throw new TypeError("Generator is already executing.");
            for (; pZ && (pZ = 0, yZ[0] && (GZ = 0)), GZ;) try {
              if (QZ = 1, aZ && (sZ = 2 & yZ[0] ? aZ.return : yZ[0] ? aZ.throw || ((sZ = aZ.return) && sZ.call(aZ), 0) : aZ.next) && !(sZ = sZ.call(aZ, yZ[1])).done) return sZ;
              switch (aZ = 0, sZ && (yZ = [2 & yZ[0], sZ.value]), yZ[0]) {
                case 0:
                case 1:
                  sZ = yZ;
                  break;
                case 4:
                  return GZ.label++, {
                    value: yZ[1],
                    done: !1
                  };
                case 5:
                  GZ.label++, aZ = yZ[1], yZ = [0];
                  continue;
                case 7:
                  yZ = GZ.ops.pop(), GZ.trys.pop();
                  continue;
                default:
                  if (!(sZ = (sZ = GZ.trys).length > 0 && sZ[sZ.length - 1]) && (6 === yZ[0] || 2 === yZ[0])) {
                    GZ = 0;
                    continue
                  }
                  if (3 === yZ[0] && (!sZ || yZ[1] > sZ[0] && yZ[1] < sZ[3])) {
                    GZ.label = yZ[1];
                    break
                  }
                  if (6 === yZ[0] && GZ.label < sZ[1]) {
                    GZ.label = sZ[1], sZ = yZ;
                    break
                  }
                  if (sZ && GZ.label < sZ[2]) {
                    GZ.label = sZ[2], GZ.ops.push(yZ);
                    break
                  }
                  sZ[2] && GZ.ops.pop(), GZ.trys.pop();
                  continue
              }
              yZ = fZ.call(ZZ, GZ)
            } catch (rZ) {
              yZ = [6, rZ], aZ = 0
            } finally {
              QZ = sZ = 0
            }
            if (5 & yZ[0]) throw yZ[1];
            return {
              value: yZ[0] ? yZ[1] : void 0,
              done: !0
            }
          }([yZ, rZ])
        }
      }
    }
    var qZ = Object.create ? function(ZZ, fZ, QZ, aZ) {
      void 0 === aZ && (aZ = QZ);
      var sZ = Object.getOwnPropertyDescriptor(fZ, QZ);
      sZ && !("get" in sZ ? !fZ.__esModule : sZ.writable || sZ.configurable) || (sZ = {
        enumerable: !0,
        get: function() {
          return fZ[QZ]
        }
      }), Object.defineProperty(ZZ, aZ, sZ)
    } : function(ZZ, fZ, QZ, aZ) {
      void 0 === aZ && (aZ = QZ), ZZ[aZ] = fZ[QZ]
    };

    function zZ(ZZ, fZ) {
      for (var QZ in ZZ) "default" === QZ || Object.prototype.hasOwnProperty.call(fZ, QZ) || qZ(fZ, ZZ, QZ)
    }

    function hZ(ZZ) {
      var fZ = "function" === typeof Symbol && Symbol.iterator,
        QZ = fZ && ZZ[fZ],
        aZ = 0;
      if (QZ) return QZ.call(ZZ);
      if (ZZ && "number" === typeof ZZ.length) return {
        next: function() {
          return ZZ && aZ >= ZZ.length && (ZZ = void 0), {
            value: ZZ && ZZ[aZ++],
            done: !ZZ
          }
        }
      };
      throw new TypeError(fZ ? "Object is not iterable." : "Symbol.iterator is not defined.")
    }

    function oZ(ZZ, fZ) {
      var QZ = "function" === typeof Symbol && ZZ[Symbol.iterator];
      if (!QZ) return ZZ;
      var aZ, sZ, GZ = QZ.call(ZZ),
        pZ = [];
      try {
        for (;
          (void 0 === fZ || fZ-- > 0) && !(aZ = GZ.next()).done;) pZ.push(aZ.value)
      } catch (yZ) {
        sZ = {
          error: yZ
        }
      } finally {
        try {
          aZ && !aZ.done && (QZ = GZ.return) && QZ.call(GZ)
        } finally {
          if (sZ) throw sZ.error
        }
      }
      return pZ
    }

    function nZ() {
      for (var ZZ = [], fZ = 0; fZ < arguments.length; fZ++) ZZ = ZZ.concat(oZ(arguments[fZ]));
      return ZZ
    }

    function JZ() {
      for (var ZZ = 0, fZ = 0, QZ = arguments.length; fZ < QZ; fZ++) ZZ += arguments[fZ].length;
      var aZ = Array(ZZ),
        sZ = 0;
      for (fZ = 0; fZ < QZ; fZ++)
        for (var GZ = arguments[fZ], pZ = 0, yZ = GZ.length; pZ < yZ; pZ++, sZ++) aZ[sZ] = GZ[pZ];
      return aZ
    }

    function cZ(ZZ, fZ, QZ) {
      if (QZ || 2 === arguments.length)
        for (var aZ, sZ = 0, GZ = fZ.length; sZ < GZ; sZ++) !aZ && sZ in fZ || (aZ || (aZ = Array.prototype.slice.call(fZ, 0, sZ)), aZ[sZ] = fZ[sZ]);
      return ZZ.concat(aZ || Array.prototype.slice.call(fZ))
    }

    function bZ(ZZ) {
      return this instanceof bZ ? (this.v = ZZ, this) : new bZ(ZZ)
    }

    function AZ(ZZ, fZ, QZ) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var aZ, sZ = QZ.apply(ZZ, fZ || []),
        GZ = [];
      return aZ = Object.create(("function" === typeof AsyncIterator ? AsyncIterator : Object).prototype), pZ("next"), pZ("throw"), pZ("return", (function(ZZ) {
        return function(fZ) {
          return Promise.resolve(fZ).then(ZZ, NZ)
        }
      })), aZ[Symbol.asyncIterator] = function() {
        return this
      }, aZ;

      function pZ(ZZ, fZ) {
        sZ[ZZ] && (aZ[ZZ] = function(fZ) {
          return new Promise((function(QZ, aZ) {
            GZ.push([ZZ, fZ, QZ, aZ]) > 1 || yZ(ZZ, fZ)
          }))
        }, fZ && (aZ[ZZ] = fZ(aZ[ZZ])))
      }

      function yZ(ZZ, fZ) {
        try {
          (QZ = sZ[ZZ](fZ)).value instanceof bZ ? Promise.resolve(QZ.value.v).then(rZ, NZ) : gZ(GZ[0][2], QZ)
        } catch (aZ) {
          gZ(GZ[0][3], aZ)
        }
        var QZ
      }

      function rZ(ZZ) {
        yZ("next", ZZ)
      }

      function NZ(ZZ) {
        yZ("throw", ZZ)
      }

      function gZ(ZZ, fZ) {
        ZZ(fZ), GZ.shift(), GZ.length && yZ(GZ[0][0], GZ[0][1])
      }
    }

    function WZ(ZZ) {
      var fZ, QZ;
      return fZ = {}, aZ("next"), aZ("throw", (function(ZZ) {
        throw ZZ
      })), aZ("return"), fZ[Symbol.iterator] = function() {
        return this
      }, fZ;

      function aZ(aZ, sZ) {
        fZ[aZ] = ZZ[aZ] ? function(fZ) {
          return (QZ = !QZ) ? {
            value: bZ(ZZ[aZ](fZ)),
            done: !1
          } : sZ ? sZ(fZ) : fZ
        } : sZ
      }
    }

    function SZ(ZZ) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var fZ, QZ = ZZ[Symbol.asyncIterator];
      return QZ ? QZ.call(ZZ) : (ZZ = hZ(ZZ), fZ = {}, aZ("next"), aZ("throw"), aZ("return"), fZ[Symbol.asyncIterator] = function() {
        return this
      }, fZ);

      function aZ(QZ) {
        fZ[QZ] = ZZ[QZ] && function(fZ) {
          return new Promise((function(aZ, sZ) {
            (function(ZZ, fZ, QZ, aZ) {
              Promise.resolve(aZ).then((function(fZ) {
                ZZ({
                  value: fZ,
                  done: QZ
                })
              }), fZ)
            })(aZ, sZ, (fZ = ZZ[QZ](fZ)).done, fZ.value)
          }))
        }
      }
    }

    function LZ(ZZ, fZ) {
      return Object.defineProperty ? Object.defineProperty(ZZ, "raw", {
        value: fZ
      }) : ZZ.raw = fZ, ZZ
    }
    var eZ = Object.create ? function(ZZ, fZ) {
        Object.defineProperty(ZZ, "default", {
          enumerable: !0,
          value: fZ
        })
      } : function(ZZ, fZ) {
        ZZ.default = fZ
      },
      MZ = function(ZZ) {
        return MZ = Object.getOwnPropertyNames || function(ZZ) {
          var fZ = [];
          for (var QZ in ZZ) Object.prototype.hasOwnProperty.call(ZZ, QZ) && (fZ[fZ.length] = QZ);
          return fZ
        }, MZ(ZZ)
      };

    function XZ(ZZ) {
      if (ZZ && ZZ.__esModule) return ZZ;
      var fZ = {};
      if (null != ZZ)
        for (var QZ = MZ(ZZ), aZ = 0; aZ < QZ.length; aZ++) "default" !== QZ[aZ] && qZ(fZ, ZZ, QZ[aZ]);
      return eZ(fZ, ZZ), fZ
    }

    function dZ(ZZ) {
      return ZZ && ZZ.__esModule ? ZZ : {
        default: ZZ
      }
    }

    function EZ(ZZ, fZ, QZ, aZ) {
      if ("a" === QZ && !aZ) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof fZ ? ZZ !== fZ || !aZ : !fZ.has(ZZ)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === QZ ? aZ : "a" === QZ ? aZ.call(ZZ) : aZ ? aZ.value : fZ.get(ZZ)
    }

    function tZ(ZZ, fZ, QZ, aZ, sZ) {
      if ("m" === aZ) throw new TypeError("Private method is not writable");
      if ("a" === aZ && !sZ) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof fZ ? ZZ !== fZ || !sZ : !fZ.has(ZZ)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === aZ ? sZ.call(ZZ, QZ) : sZ ? sZ.value = QZ : fZ.set(ZZ, QZ), QZ
    }

    function iZ(ZZ, fZ) {
      if (null === fZ || "object" !== typeof fZ && "function" !== typeof fZ) throw new TypeError("Cannot use 'in' operator on non-object");
      return "function" === typeof ZZ ? fZ === ZZ : ZZ.has(fZ)
    }

    function HZ(ZZ, fZ, QZ) {
      if (null !== fZ && void 0 !== fZ) {
        if ("object" !== typeof fZ && "function" !== typeof fZ) throw new TypeError("Object expected.");
        var aZ, sZ;
        if (QZ) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          aZ = fZ[Symbol.asyncDispose]
        }
        if (void 0 === aZ) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          aZ = fZ[Symbol.dispose], QZ && (sZ = aZ)
        }
        if ("function" !== typeof aZ) throw new TypeError("Object not disposable.");
        sZ && (aZ = function() {
          try {
            sZ.call(this)
          } catch (ZZ) {
            return Promise.reject(ZZ)
          }
        }), ZZ.stack.push({
          value: fZ,
          dispose: aZ,
          async: QZ
        })
      } else QZ && ZZ.stack.push({
        async: !0
      });
      return fZ
    }
    var PZ = "function" === typeof SuppressedError ? SuppressedError : function(ZZ, fZ, QZ) {
      var aZ = new Error(QZ);
      return aZ.name = "SuppressedError", aZ.error = ZZ, aZ.suppressed = fZ, aZ
    };

    function UZ(ZZ) {
      function fZ(fZ) {
        ZZ.error = ZZ.hasError ? new PZ(fZ, ZZ.error, "An error was suppressed during disposal.") : fZ, ZZ.hasError = !0
      }
      var QZ, aZ = 0;
      return function sZ() {
        for (; QZ = ZZ.stack.pop();) try {
          if (!QZ.async && 1 === aZ) return aZ = 0, ZZ.stack.push(QZ), Promise.resolve().then(sZ);
          if (QZ.dispose) {
            var GZ = QZ.dispose.call(QZ.value);
            if (QZ.async) return aZ |= 2, Promise.resolve(GZ).then(sZ, (function(ZZ) {
              return fZ(ZZ), sZ()
            }))
          } else aZ |= 1
        } catch (pZ) {
          fZ(pZ)
        }
        if (1 === aZ) return ZZ.hasError ? Promise.reject(ZZ.error) : Promise.resolve();
        if (ZZ.hasError) throw ZZ.error
      }()
    }

    function kZ(ZZ, fZ) {
      return "string" === typeof ZZ && /^\.\.?\//.test(ZZ) ? ZZ.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, (function(ZZ, QZ, aZ, sZ, GZ) {
        return QZ ? fZ ? ".jsx" : ".js" : !aZ || sZ && GZ ? aZ + sZ + "." + GZ.toLowerCase() + "js" : ZZ
      })) : ZZ
    }
    const VZ = {
      __extends: sZ,
      __assign: GZ,
      __rest: pZ,
      __decorate: yZ,
      __param: rZ,
      __esDecorate: NZ,
      __runInitializers: gZ,
      __propKey: IZ,
      __setFunctionName: CZ,
      __metadata: KZ,
      __awaiter: vZ,
      __generator: uZ,
      __createBinding: qZ,
      __exportStar: zZ,
      __values: hZ,
      __read: oZ,
      __spread: nZ,
      __spreadArrays: JZ,
      __spreadArray: cZ,
      __await: bZ,
      __asyncGenerator: AZ,
      __asyncDelegator: WZ,
      __asyncValues: SZ,
      __makeTemplateObject: LZ,
      __importStar: XZ,
      __importDefault: dZ,
      __classPrivateFieldGet: EZ,
      __classPrivateFieldSet: tZ,
      __classPrivateFieldIn: iZ,
      __addDisposableResource: HZ,
      __disposeResources: UZ,
      __rewriteRelativeImportExtension: kZ
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);