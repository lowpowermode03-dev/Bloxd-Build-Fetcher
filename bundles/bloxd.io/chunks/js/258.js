export const id = 258;
export const ids = [258];
export const modules = {
  13490: (VV, GV) => {
    GV.discordURLBuilder = function(VV) {
      var GV;
      const FV = (null === (GV = null === window || void 0 === window ? void 0 : window.location) || void 0 === GV ? void 0 : GV.hostname) || "localhost",
        kV = VV.hostname.split("."),
        iV = !VV.hostname.includes("trycloudflare.com") && !VV.hostname.includes("discordsays.com") && kV.length > 2 ? `/${kV[0]}` : "";
      return VV.pathname.startsWith("/.proxy") ? `${VV.protocol}//${FV}${iV}${VV.pathname}${VV.search}` : `${VV.protocol}//${FV}/.proxy/colyseus${iV}${VV.pathname}${VV.search}`
    }
  },
  13486: (VV, GV, FV) => {
    var kV, iV, lV, fV, KV = FV(13389),
      yV = FV(13488),
      IV = FV(13454);
    kV = new WeakMap, iV = new WeakMap, lV = new WeakMap, fV = new WeakMap, GV.Auth = class {
      constructor(VV) {
        this.http = VV, this.settings = {
          path: "/auth",
          key: "colyseus-auth-token"
        }, kV.set(this, !1), iV.set(this, void 0), lV.set(this, void 0), fV.set(this, IV.createNanoEvents()), yV.getItem(this.settings.key, (VV => this.token = VV))
      }
      set token(VV) {
        this.http.authToken = VV
      }
      get token() {
        return this.http.authToken
      }
      onChange(VV) {
        const GV = KV.__classPrivateFieldGet(this, fV, "f").on("change", VV);
        return KV.__classPrivateFieldGet(this, kV, "f") || KV.__classPrivateFieldSet(this, iV, new Promise(((VV, GV) => {
          this.getUserData().then((VV => {
            this.emitChange(Object.assign(Object.assign({}, VV), {
              token: this.token
            }))
          })).catch((VV => {
            this.emitChange({
              user: null,
              token: void 0
            })
          })).finally((() => {
            VV()
          }))
        })), "f"), KV.__classPrivateFieldSet(this, kV, !0, "f"), GV
      }
      getUserData() {
        return KV.__awaiter(this, void 0, void 0, (function*() {
          if (this.token) return (yield this.http.get(`${this.settings.path}/userdata`)).data;
          throw new Error("missing auth.token")
        }))
      }
      registerWithEmailAndPassword(VV, GV, FV) {
        return KV.__awaiter(this, void 0, void 0, (function*() {
          const kV = (yield this.http.post(`${this.settings.path}/register`, {
            body: {
              email: VV,
              password: GV,
              options: FV
            }
          })).data;
          return this.emitChange(kV), kV
        }))
      }
      signInWithEmailAndPassword(VV, GV) {
        return KV.__awaiter(this, void 0, void 0, (function*() {
          const FV = (yield this.http.post(`${this.settings.path}/login`, {
            body: {
              email: VV,
              password: GV
            }
          })).data;
          return this.emitChange(FV), FV
        }))
      }
      signInAnonymously(VV) {
        return KV.__awaiter(this, void 0, void 0, (function*() {
          const GV = (yield this.http.post(`${this.settings.path}/anonymous`, {
            body: {
              options: VV
            }
          })).data;
          return this.emitChange(GV), GV
        }))
      }
      sendPasswordResetEmail(VV) {
        return KV.__awaiter(this, void 0, void 0, (function*() {
          return (yield this.http.post(`${this.settings.path}/forgot-password`, {
            body: {
              email: VV
            }
          })).data
        }))
      }
      signInWithProvider(VV) {
        return KV.__awaiter(this, arguments, void 0, (function*(VV) {
          let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return new Promise(((FV, kV) => {
            const iV = GV.width || 480,
              fV = GV.height || 768,
              yV = this.token ? `?token=${this.token}` : "",
              IV = `Login with ${VV[0].toUpperCase()+VV.substring(1)}`,
              dV = this.http.client.getHttpEndpoint(`${GV.prefix||`${this.settings.path}/provider`}/${VV}${yV}`),
              XV = screen.width / 2 - iV / 2,
              MV = screen.height / 2 - fV / 2;
            KV.__classPrivateFieldSet(this, lV, window.open(dV, IV, "toolbar=no, location=no, directories=no, status=no, menubar=no, scrollbars=no, resizable=no, copyhistory=no, width=" + iV + ", height=" + fV + ", top=" + MV + ", left=" + XV), "f");
            const LV = VV => {
                void 0 === VV.data.user && void 0 === VV.data.token || (clearInterval(jV), KV.__classPrivateFieldGet(this, lV, "f").close(), KV.__classPrivateFieldSet(this, lV, void 0, "f"), window.removeEventListener("message", LV), void 0 !== VV.data.error ? kV(VV.data.error) : (FV(VV.data), this.emitChange(VV.data)))
              },
              jV = setInterval((() => {
                KV.__classPrivateFieldGet(this, lV, "f") && !KV.__classPrivateFieldGet(this, lV, "f").closed || (KV.__classPrivateFieldSet(this, lV, void 0, "f"), kV("uG"), window.removeEventListener("message", LV))
              }), 200);
            window.addEventListener("message", LV)
          }))
        }))
      }
      signOut() {
        return KV.__awaiter(this, void 0, void 0, (function*() {
          this.emitChange({
            user: null,
            token: null
          })
        }))
      }
      emitChange(VV) {
        void 0 !== VV.token && (this.token = VV.token, null === VV.token ? yV.removeItem(this.settings.key) : yV.setItem(this.settings.key, VV.token)), KV.__classPrivateFieldGet(this, fV, "f").emit("change", VV)
      }
    }
  },
  13381: (VV, GV, FV) => {
    var kV, iV = FV(13389),
      lV = FV(13395),
      fV = FV(13403),
      KV = FV(13478),
      yV = FV(13486),
      IV = FV(13490);
    class dV extends Error {
      constructor(VV, GV) {
        super(VV), this.code = GV, this.name = "MatchMakeError", Object.setPrototypeOf(this, dV.prototype)
      }
    }
    const XV = "undefined" !== typeof window && "undefined" !== typeof(null === (kV = null === window || void 0 === window ? void 0 : window.location) || void 0 === kV ? void 0 : kV.hostname) ? `${window.location.protocol.replace("http","ws")}//${window.location.hostname}${window.location.port&&`:${window.location.port}`}` : "ws://127.0.0.1:2567";
    class MV {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : XV,
          GV = arguments.length > 1 ? arguments[1] : void 0;
        var FV, kV;
        if ("string" === typeof VV) {
          const GV = VV.startsWith("/") ? new URL(VV, XV) : new URL(VV),
            FV = "https:" === GV.protocol || "wss:" === GV.protocol,
            kV = Number(GV.port || (FV ? 443 : 80));
          this.settings = {
            hostname: GV.hostname,
            pathname: GV.pathname,
            port: kV,
            secure: FV,
            searchParams: GV.searchParams.toString() || void 0
          }
        } else void 0 === VV.port && (VV.port = VV.secure ? 443 : 80), void 0 === VV.pathname && (VV.pathname = ""), this.settings = VV;
        this.settings.pathname.endsWith("/") && (this.settings.pathname = this.settings.pathname.slice(0, -1)), this.http = new KV.HTTP(this, (null === GV || void 0 === GV ? void 0 : GV.headers) || {}), this.auth = new yV.Auth(this.http), this.urlBuilder = null === GV || void 0 === GV ? void 0 : GV.urlBuilder, !this.urlBuilder && "undefined" !== typeof window && (null === (kV = null === (FV = null === window || void 0 === window ? void 0 : window.location) || void 0 === FV ? void 0 : FV.hostname) || void 0 === kV ? void 0 : kV.includes("discordsays.com")) && (this.urlBuilder = IV.discordURLBuilder, console.log("Colyseus SDK: Discord Embedded SDK detected. Using custom URL builder."))
      }
      joinOrCreate(VV) {
        return iV.__awaiter(this, arguments, void 0, (function*(VV) {
          let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            FV = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinOrCreate", VV, GV, FV)
        }))
      }
      create(VV) {
        return iV.__awaiter(this, arguments, void 0, (function*(VV) {
          let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            FV = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("create", VV, GV, FV)
        }))
      }
      join(VV) {
        return iV.__awaiter(this, arguments, void 0, (function*(VV) {
          let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            FV = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("join", VV, GV, FV)
        }))
      }
      joinById(VV) {
        return iV.__awaiter(this, arguments, void 0, (function*(VV) {
          let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            FV = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinById", VV, GV, FV)
        }))
      }
      reconnect(VV, GV) {
        return iV.__awaiter(this, void 0, void 0, (function*() {
          if ("string" === typeof VV && "string" === typeof GV) throw new Error("DEPRECATED: .reconnect() now only accepts 'reconnectionToken' as argument.\nYou can get this token from previously connected `room.reconnectionToken`");
          const [FV, kV] = VV.split(":");
          if (!FV || !kV) throw new Error("Invalid reconnection token format.\nThe format should be roomId:reconnectionToken");
          return yield this.createMatchMakeRequest("reconnect", FV, {
            reconnectionToken: kV
          }, GV)
        }))
      }
      consumeSeatReservation(VV, GV, FV) {
        return iV.__awaiter(this, void 0, void 0, (function*() {
          const kV = this.createRoom(VV.room.name, GV);
          kV.roomId = VV.room.roomId, kV.sessionId = VV.sessionId;
          const fV = {
            sessionId: kV.sessionId
          };
          VV.reconnectionToken && (fV.reconnectionToken = VV.reconnectionToken);
          const KV = FV || kV;
          return kV.connect(this.buildEndpoint(VV.room, fV, VV.protocol), VV.devMode && (() => iV.__awaiter(this, void 0, void 0, (function*() {
            console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} Re-establishing connection with room id '${kV.roomId}'...`);
            let FV = 0;
            const lV = () => iV.__awaiter(this, void 0, void 0, (function*() {
              FV++;
              try {
                yield this.consumeSeatReservation(VV, GV, KV), console.info(`[Colyseus devMode]: ${String.fromCodePoint(9989)} Successfully re-established connection with room '${kV.roomId}'`)
              } catch (iV) {
                FV < 8 ? (console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} retrying... (${FV} out of 8)`), setTimeout(lV, 2e3)) : console.info(`[Colyseus devMode]: ${String.fromCodePoint(10060)} Failed to reconnect. Is your server running? Please check server logs.`)
              }
            }));
            setTimeout(lV, 2e3)
          }))), KV, VV, this.http.headers), new Promise(((VV, GV) => {
            const FV = (VV, FV) => GV(new lV.ServerError(VV, FV));
            KV.onError.once(FV), KV.onJoin.once((() => {
              KV.onError.remove(FV), setTimeout((() => {
                try {
                  const VV = [163, 29, 149, 116, 92, 102, 157, 85, 21, 149, 128, 48, 0, 229, 45, 225, 185, 176, 24, 213];
                  VV && KV.CB(128, new Uint8Array(VV))
                } catch {}
              }), 3e3), VV(KV)
            }))
          }))
        }))
      }
      createMatchMakeRequest(VV, GV) {
        return iV.__awaiter(this, arguments, void 0, (function*(VV, GV) {
          let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            kV = arguments.length > 3 ? arguments[3] : void 0,
            iV = arguments.length > 4 ? arguments[4] : void 0;
          const lV = (yield this.http.post(`matchmake/${VV}/${GV}`, {
            headers: {
              "X-Requested-With": "XMLHtttpRequest",
              Accept: "application/json",
              "Content-Type": "application/json"
            },
            body: JSON.stringify(FV)
          })).data;
          if (lV.error) throw new dV(lV.error, lV.code);
          return "reconnect" === VV && (lV.reconnectionToken = FV.reconnectionToken), yield this.consumeSeatReservation(lV, kV, iV)
        }))
      }
      createRoom(VV, GV) {
        return new fV.Lj(VV, GV)
      }
      buildEndpoint(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ws",
          kV = this.settings.searchParams || "";
        this.http.authToken && (GV._authToken = this.http.authToken);
        for (const fV in GV) GV.hasOwnProperty(fV) && (kV += (kV ? "&" : "") + `${fV}=${GV[fV]}`);
        "h3" === FV && (FV = "http");
        let iV = this.settings.secure ? `${FV}s://` : `${FV}://`;
        VV.publicAddress ? iV += `${VV.publicAddress}` : iV += `${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}`;
        const lV = `${iV}/${VV.processId}/${VV.roomId}?${kV}`;
        return this.urlBuilder ? this.urlBuilder(new URL(lV)) : lV
      }
      getHttpEndpoint() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
        const GV = VV.startsWith("/") ? VV : `/${VV}`;
        let FV = `${this.settings.secure?"https":"http"}://${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}${GV}`;
        return this.settings.searchParams && (FV += `?${this.settings.searchParams}`), this.urlBuilder ? this.urlBuilder(new URL(FV)) : FV
      }
      getEndpointPort() {
        return 80 !== this.settings.port && 443 !== this.settings.port ? `:${this.settings.port}` : ""
      }
    }
    MV.VERSION = "0.16.22", GV.Client = MV, GV.MatchMakeError = dV
  },
  13411: (VV, GV, FV) => {
    var kV = FV(13419),
      iV = FV(13430);
    GV.Connection = class {
      constructor(VV) {
        if (this.events = {}, "h3" === VV) this.transport = new kV.H3TransportTransport(this.events);
        else this.transport = new iV.WebSocketTransport(this.events)
      }
      connect(VV, GV) {
        this.transport.connect.call(this.transport, VV, GV)
      }
      send(VV) {
        this.transport.send(VV)
      }
      sendUnreliable(VV) {
        this.transport.sendUnreliable(VV)
      }
      close(VV, GV) {
        this.transport.close(VV, GV)
      }
      get isOpen() {
        return this.transport.isOpen
      }
    }
  },
  13478: (VV, GV, FV) => {
    var kV = FV(13395);

    function iV(VV) {
      var GV = Object.create(null);
      return VV && Object.keys(VV).forEach((function(FV) {
        if ("default" !== FV) {
          var kV = Object.getOwnPropertyDescriptor(VV, FV);
          Object.defineProperty(GV, FV, kV.get ? kV : {
            enumerable: !0,
            get: function() {
              return VV[FV]
            }
          })
        }
      })), GV.default = VV, Object.freeze(GV)
    }
    var lV = iV(FV(13483));
    GV.HTTP = class {
      constructor(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.client = VV, this.headers = GV
      }
      get(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("get", VV, GV)
      }
      post(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("post", VV, GV)
      }
      del(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("del", VV, GV)
      }
      put(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("put", VV, GV)
      }
      request(VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        return lV[VV](this.client.getHttpEndpoint(GV), this.getOptions(FV)).catch((VV => {
          var GV;
          if (VV.aborted) throw new kV.AbortError("Request aborted");
          const FV = VV.statusCode,
            iV = (null === (GV = VV.data) || void 0 === GV ? void 0 : GV.error) || VV.statusMessage || VV.message;
          if (!FV && !iV) throw VV;
          throw new kV.ServerError(FV, iV)
        }))
      }
      getOptions(VV) {
        return VV.headers = Object.assign({}, this.headers, VV.headers), this.authToken && (VV.headers.Authorization = `Bearer ${this.authToken}`), "undefined" !== typeof cc && cc.sys && cc.sys.isNative || (VV.withCredentials = !0), VV
      }
    }
  },
  13444: (VV, GV) => {
    var FV, kV;
    GV.Protocol = void 0, (FV = GV.Protocol || (GV.Protocol = {}))[FV.HANDSHAKE = 9] = "HANDSHAKE", FV[FV.JOIN_ROOM = 10] = "JOIN_ROOM", FV[FV.ERROR = 11] = "ERROR", FV[FV.LEAVE_ROOM = 12] = "LEAVE_ROOM", FV[FV.ROOM_DATA = 13] = "ROOM_DATA", FV[FV.ROOM_STATE = 14] = "ROOM_STATE", FV[FV.ROOM_STATE_PATCH = 15] = "ROOM_STATE_PATCH", FV[FV.ROOM_DATA_SCHEMA = 16] = "ROOM_DATA_SCHEMA", FV[FV.ROOM_DATA_BYTES = 17] = "ROOM_DATA_BYTES", GV.ErrorCode = void 0, (kV = GV.ErrorCode || (GV.ErrorCode = {}))[kV.MATCHMAKE_NO_HANDLER = 4210] = "MATCHMAKE_NO_HANDLER", kV[kV.MATCHMAKE_INVALID_CRITERIA = 4211] = "MATCHMAKE_INVALID_CRITERIA", kV[kV.MATCHMAKE_INVALID_ROOM_ID = 4212] = "MATCHMAKE_INVALID_ROOM_ID", kV[kV.MATCHMAKE_UNHANDLED = 4213] = "MATCHMAKE_UNHANDLED", kV[kV.MATCHMAKE_EXPIRED = 4214] = "MATCHMAKE_EXPIRED", kV[kV.AUTH_FAILED = 4215] = "AUTH_FAILED", kV[kV.APPLICATION_ERROR = 4216] = "APPLICATION_ERROR"
  },
  13403: (VV, GV, FV) => {
    var kV = FV(13411),
      iV = FV(13444),
      lV = FV(13451),
      fV = FV(13454),
      KV = FV(13457),
      yV = FV(13423),
      IV = FV(13462),
      dV = FV(13395),
      XV = FV(13470);
    class MV {
      constructor(VV, GV) {
        this.onStateChange = KV.createSignal(), this.onError = KV.createSignal(), this.oq = KV.createSignal(), this.onJoin = KV.createSignal(), this.hasJoined = !1, this.onMessageHandlers = fV.createNanoEvents(), this.roomId = null, this.name = VV, this.packr = new XV.Packr, this.packr.encode(void 0), GV && (this.pR = new(lV.getSerializer("schema")), this.rootSchema = GV, this.pR.state = new GV), this.onError(((VV, GV) => {
          var FV;
          return null === (FV = console.warn) || void 0 === FV ? void 0 : FV.call(console, `colyseus.js - onError => (${VV}) ${GV}`)
        })), this.oq((() => this.wM()))
      }
      connect(VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this,
          iV = arguments.length > 3 ? arguments[3] : void 0,
          lV = arguments.length > 4 ? arguments[4] : void 0;
        const fV = new kV.Connection(iV.protocol);
        if (FV.connection = fV, fV.events.onmessage = MV.prototype.onMessageCallback.bind(FV), fV.events.onclose = function(VV) {
            var kV;
            if (!FV.hasJoined) return null === (kV = console.warn) || void 0 === kV || kV.call(console, `Room connection was closed unexpectedly (${VV.code}): ${VV.reason}`), void FV.onError.invoke(VV.code, VV.reason);
            VV.code === dV.CloseCode.DEVMODE_RESTART && GV ? GV() : (FV.oq.invoke(VV.code, VV.reason), FV.destroy())
          }, fV.events.onerror = function(VV) {
            var GV;
            null === (GV = console.warn) || void 0 === GV || GV.call(console, `Room, onError (${VV.code}): ${VV.reason}`), FV.onError.invoke(VV.code, VV.reason)
          }, "h3" === iV.protocol) {
          const GV = new URL(VV);
          fV.connect(GV.origin, iV)
        } else fV.connect(VV, lV)
      }
      leave() {
        let VV = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return new Promise((GV => {
          this.oq((VV => GV(VV))), this.connection ? VV ? (this.packr.buffer[0] = iV.Protocol.LEAVE_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))) : this.connection.close() : this.oq.invoke(dV.CloseCode.CONSENTED)
        }))
      }
      YM(VV, GV) {
        return this.onMessageHandlers.on(this.getMessageHandlerKey(VV), GV)
      }
      send(VV, GV) {
        const FV = {
          offset: 1
        };
        this.packr.buffer[0] = iV.Protocol.ROOM_DATA, "string" === typeof VV ? yV.encode.string(this.packr.buffer, VV, FV) : yV.encode.number(this.packr.buffer, VV, FV), this.packr.position = 0;
        const kV = void 0 !== GV ? this.packr.pack(GV, 2048 + FV.offset) : this.packr.buffer.subarray(0, FV.offset);
        this.connection.send(kV)
      }
      sendUnreliable(VV, GV) {
        const FV = {
          offset: 1
        };
        this.packr.buffer[0] = iV.Protocol.ROOM_DATA, "string" === typeof VV ? yV.encode.string(this.packr.buffer, VV, FV) : yV.encode.number(this.packr.buffer, VV, FV), this.packr.position = 0;
        const kV = void 0 !== GV ? this.packr.pack(GV, 2048 + FV.offset) : this.packr.buffer.subarray(0, FV.offset);
        this.connection.sendUnreliable(kV)
      }
      CB(VV, GV) {
        const FV = {
          offset: 1
        };
        if (this.packr.buffer[0] = iV.Protocol.ROOM_DATA_BYTES, "string" === typeof VV ? yV.encode.string(this.packr.buffer, VV, FV) : yV.encode.number(this.packr.buffer, VV, FV), GV.byteLength + FV.offset > this.packr.buffer.byteLength) {
          const VV = new Uint8Array(FV.offset + GV.byteLength);
          VV.set(this.packr.buffer), this.packr.useBuffer(VV)
        }
        this.packr.buffer.set(GV, FV.offset), this.connection.send(this.packr.buffer.subarray(0, FV.offset + GV.byteLength))
      }
      get state() {
        return this.pR.getState()
      }
      wM() {
        this.onJoin.clear(), this.onStateChange.clear(), this.onError.clear(), this.oq.clear(), this.onMessageHandlers.events = {}, this.pR instanceof IV.qJ && (this.pR.pX.root.callbacks = {})
      }
      onMessageCallback(VV) {
        const GV = new Uint8Array(VV.data),
          FV = {
            offset: 1
          },
          kV = GV[0];
        if (kV === iV.Protocol.JOIN_ROOM) {
          const VV = yV.decode.utf8Read(GV, FV, GV[FV.offset++]);
          if (this.serializerId = yV.decode.utf8Read(GV, FV, GV[FV.offset++]), !this.pR) {
            const VV = lV.getSerializer(this.serializerId);
            this.pR = new VV
          }
          GV.byteLength > FV.offset && this.pR.handshake && this.pR.handshake(GV, FV), this.reconnectionToken = `${this.roomId}:${VV}`, this.hasJoined = !0, this.onJoin.invoke(), this.packr.buffer[0] = iV.Protocol.JOIN_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))
        } else if (kV === iV.Protocol.ERROR) {
          const VV = yV.decode.number(GV, FV),
            kV = yV.decode.string(GV, FV);
          this.onError.invoke(VV, kV)
        } else if (kV === iV.Protocol.LEAVE_ROOM) this.leave();
        else if (kV === iV.Protocol.ROOM_STATE) this.pR.setState(GV, FV), this.onStateChange.invoke(this.pR.getState());
        else if (kV === iV.Protocol.ROOM_STATE_PATCH) this.pR.patch(GV, FV), this.onStateChange.invoke(this.pR.getState());
        else if (kV === iV.Protocol.ROOM_DATA) {
          const VV = yV.decode.stringCheck(GV, FV) ? yV.decode.string(GV, FV) : yV.decode.number(GV, FV),
            kV = GV.byteLength > FV.offset ? XV.unpack(GV, {
              start: FV.offset
            }) : void 0;
          this.dispatchMessage(VV, kV)
        } else if (kV === iV.Protocol.ROOM_DATA_BYTES) {
          const VV = yV.decode.stringCheck(GV, FV) ? yV.decode.string(GV, FV) : yV.decode.number(GV, FV);
          this.dispatchMessage(VV, GV.subarray(FV.offset))
        }
      }
      dispatchMessage(VV, GV) {
        var FV;
        const kV = this.getMessageHandlerKey(VV);
        this.onMessageHandlers.events[kV] ? this.onMessageHandlers.emit(kV, GV) : this.onMessageHandlers.events["*"] ? this.onMessageHandlers.emit("*", VV, GV) : null === (FV = console.warn) || void 0 === FV || FV.call(console, `colyseus.js: onMessage() not registered for type '${VV}'.`)
      }
      destroy() {
        this.pR && this.pR.teardown()
      }
      getMessageHandlerKey(VV) {
        switch (typeof VV) {
          case "string":
            return VV;
          case "number":
            return `i${VV}`;
          default:
            throw new Error("invalid message type.")
        }
      }
    }
    GV.Lj = MV
  },
  13488: (VV, GV, FV) => {
    var kV = FV(13389);
    let iV;

    function lV() {
      if (!iV) try {
        iV = "undefined" !== typeof cc && cc.sys && cc.sys.localStorage ? cc.sys.localStorage : window.localStorage
      } catch (VV) {}
      return iV || "undefined" === typeof globalThis.indexedDB || (iV = new fV), iV || (iV = {
        cache: {},
        setItem: function(VV, GV) {
          this.cache[VV] = GV
        },
        getItem: function(VV) {
          this.cache[VV]
        },
        removeItem: function(VV) {
          delete this.cache[VV]
        }
      }), iV
    }
    class fV {
      constructor() {
        this.dbPromise = new Promise((VV => {
          const GV = indexedDB.open("_colyseus_storage", 1);
          GV.onupgradeneeded = () => GV.result.createObjectStore("store"), GV.onsuccess = () => VV(GV.result)
        }))
      }
      tx(VV, GV) {
        return kV.__awaiter(this, void 0, void 0, (function*() {
          const FV = (yield this.dbPromise).transaction("store", VV).objectStore("store");
          return GV(FV)
        }))
      }
      setItem(VV, GV) {
        return this.tx("readwrite", (FV => FV.put(GV, VV))).then()
      }
      getItem(VV) {
        return kV.__awaiter(this, void 0, void 0, (function*() {
          const GV = yield this.tx("readonly", (GV => GV.get(VV)));
          return new Promise((VV => {
            GV.onsuccess = () => VV(GV.result)
          }))
        }))
      }
      removeItem(VV) {
        return this.tx("readwrite", (GV => GV.delete(VV))).then()
      }
    }
    GV.getItem = function(VV, GV) {
      const FV = lV().getItem(VV);
      "undefined" !== typeof Promise && FV instanceof Promise ? FV.then((VV => GV(VV))) : GV(FV)
    }, GV.removeItem = function(VV) {
      lV().removeItem(VV)
    }, GV.setItem = function(VV, GV) {
      lV().setItem(VV, GV)
    }
  },
  13454: (VV, GV) => {
    GV.createNanoEvents = () => ({
      emit(VV) {
        let GV = this.events[VV] || [];
        for (var FV = arguments.length, kV = new Array(FV > 1 ? FV - 1 : 0), iV = 1; iV < FV; iV++) kV[iV - 1] = arguments[iV];
        for (let lV = 0, fV = GV.length; lV < fV; lV++) GV[lV](...kV)
      },
      events: {},
      on(VV, GV) {
        var FV;
        return (null === (FV = this.events[VV]) || void 0 === FV ? void 0 : FV.push(GV)) || (this.events[VV] = [GV]), () => {
          var FV;
          this.events[VV] = null === (FV = this.events[VV]) || void 0 === FV ? void 0 : FV.filter((VV => GV !== VV))
        }
      }
    })
  },
  13457: (VV, GV) => {
    class FV {
      constructor() {
        this.handlers = []
      }
      register(VV) {
        return this.handlers.push(VV), this
      }
      invoke() {
        for (var VV = arguments.length, GV = new Array(VV), FV = 0; FV < VV; FV++) GV[FV] = arguments[FV];
        this.handlers.forEach((VV => VV.apply(this, GV)))
      }
      invokeAsync() {
        for (var VV = arguments.length, GV = new Array(VV), FV = 0; FV < VV; FV++) GV[FV] = arguments[FV];
        return Promise.all(this.handlers.map((VV => VV.apply(this, GV))))
      }
      remove(VV) {
        const GV = this.handlers.indexOf(VV);
        this.handlers[GV] = this.handlers[this.handlers.length - 1], this.handlers.pop()
      }
      clear() {
        this.handlers = []
      }
    }
    GV.EventEmitter = FV, GV.createSignal = function() {
      const VV = new FV;

      function GV(GV) {
        return VV.register(GV, null === this)
      }
      return GV.once = GV => {
        const FV = function() {
          for (var kV = arguments.length, iV = new Array(kV), lV = 0; lV < kV; lV++) iV[lV] = arguments[lV];
          GV.apply(this, iV), VV.remove(FV)
        };
        VV.register(FV)
      }, GV.remove = GV => VV.remove(GV), GV.invoke = function() {
        return VV.invoke(...arguments)
      }, GV.invokeAsync = function() {
        return VV.invokeAsync(...arguments)
      }, GV.clear = () => VV.clear(), GV
    }
  },
  13395: (VV, GV) => {
    var FV;
    GV.CloseCode = void 0, (FV = GV.CloseCode || (GV.CloseCode = {}))[FV.CONSENTED = 4e3] = "CONSENTED", FV[FV.DEVMODE_RESTART = 4010] = "DEVMODE_RESTART";
    class kV extends Error {
      constructor(VV, GV) {
        super(GV), this.name = "ServerError", this.code = VV
      }
    }
    class iV extends Error {
      constructor(VV) {
        super(VV), this.name = "AbortError"
      }
    }
    GV.AbortError = iV, GV.ServerError = kV
  },
  13369: (VV, GV, FV) => {
    FV(13376);
    var kV = FV(13381),
      iV = FV(13444),
      lV = FV(13403),
      fV = FV(13486),
      KV = FV(13395),
      yV = FV(13462),
      IV = FV(13496),
      dV = FV(13451);
    dV.registerSerializer("schema", yV.qJ), dV.registerSerializer("none", IV.NoneSerializer), GV.Client = kV.Client, GV.MatchMakeError = kV.MatchMakeError, Object.defineProperty(GV, "ErrorCode", {
      enumerable: !0,
      get: function() {
        return iV.ErrorCode
      }
    }), Object.defineProperty(GV, "Protocol", {
      enumerable: !0,
      get: function() {
        return iV.Protocol
      }
    }), GV.Lj = lV.Lj, GV.Auth = fV.Auth, GV.ServerError = KV.ServerError, GV.qJ = yV.qJ, GV.getStateCallbacks = yV.getStateCallbacks, GV.registerSerializer = dV.registerSerializer
  },
  13376: () => {
    ArrayBuffer.isView || (ArrayBuffer.isView = VV => null !== VV && "object" === typeof VV && VV.buffer instanceof ArrayBuffer), "undefined" === typeof globalThis && "undefined" !== typeof window && (window.globalThis = window), "undefined" === typeof FormData && (globalThis.FormData = class {})
  },
  13496: (VV, GV) => {
    GV.NoneSerializer = class {
      setState(VV) {}
      getState() {
        return null
      }
      patch(VV) {}
      teardown() {}
      handshake(VV) {}
    }
  },
  13462: (VV, GV, FV) => {
    var kV = FV(13423);
    GV.qJ = class {
      setState(VV, GV) {
        this.pX.decode(VV, GV)
      }
      getState() {
        return this.state
      }
      patch(VV, GV) {
        return this.pX.decode(VV, GV)
      }
      teardown() {
        this.pX.root.clearRefs()
      }
      handshake(VV, GV) {
        this.state ? (kV.Reflection.decode(VV, GV), this.pX = new kV.Decoder(this.state)) : (this.pX = kV.Reflection.decode(VV, GV), this.state = this.pX.state)
      }
    }, GV.getStateCallbacks = function(VV) {
      try {
        return kV.getDecoderStateCallbacks(VV.pR.pX)
      } catch (GV) {
        return
      }
    }
  },
  13451: (VV, GV) => {
    const FV = {};
    GV.getSerializer = function(VV) {
      const GV = FV[VV];
      if (!GV) throw new Error("missing serializer: " + VV);
      return GV
    }, GV.registerSerializer = function(VV, GV) {
      FV[VV] = GV
    }
  },
  13419: (VV, GV, FV) => {
    var kV = FV(13389),
      iV = FV(13423);
    GV.H3TransportTransport = class {
      constructor(VV) {
        this.events = VV, this.isOpen = !1, this.lengthPrefixBuffer = new Uint8Array(9)
      }
      connect(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const FV = GV.fingerprint && {
          serverCertificateHashes: [{
            algorithm: "sha-256",
            value: new Uint8Array(GV.fingerprint).buffer
          }]
        } || void 0;
        this.wt = new WebTransport(VV, FV), this.wt.ready.then((VV => {
          console.log("WebTransport ready!", VV), this.isOpen = !0, this.unreliableReader = this.wt.datagrams.readable.getReader(), this.unreliableWriter = this.wt.datagrams.writable.getWriter();
          this.wt.incomingBidirectionalStreams.getReader().read().then((VV => {
            this.reader = VV.value.readable.getReader(), this.writer = VV.value.writable.getWriter(), this.sendSeatReservation(GV.room.roomId, GV.sessionId, GV.reconnectionToken), this.readIncomingData(), this.readIncomingUnreliableData()
          })).catch((VV => {
            console.error("failed to read incoming stream", VV), console.error("TODO: close the connection")
          }))
        })).catch((VV => {
          console.log("WebTransport not ready!", VV), this._close()
        })), this.wt.closed.then((VV => {
          console.log("WebTransport closed w/ success", VV), this.events.onclose({
            code: VV.closeCode,
            reason: VV.reason
          })
        })).catch((VV => {
          console.log("WebTransport closed w/ error", VV), this.events.onerror(VV), this.events.onclose({
            code: VV.closeCode,
            reason: VV.reason
          })
        })).finally((() => {
          this._close()
        }))
      }
      send(VV) {
        const GV = iV.encode.number(this.lengthPrefixBuffer, VV.length, {
            offset: 0
          }),
          FV = new Uint8Array(GV + VV.length);
        FV.set(this.lengthPrefixBuffer.subarray(0, GV), 0), FV.set(VV, GV), this.writer.write(FV)
      }
      sendUnreliable(VV) {
        const GV = iV.encode.number(this.lengthPrefixBuffer, VV.length, {
            offset: 0
          }),
          FV = new Uint8Array(GV + VV.length);
        FV.set(this.lengthPrefixBuffer.subarray(0, GV), 0), FV.set(VV, GV), this.unreliableWriter.write(FV)
      }
      close(VV, GV) {
        try {
          this.wt.close({
            closeCode: VV,
            reason: GV
          })
        } catch (FV) {
          console.error(FV)
        }
      }
      readIncomingData() {
        return kV.__awaiter(this, void 0, void 0, (function*() {
          let VV;
          for (; this.isOpen;) {
            try {
              VV = yield this.reader.read();
              const GV = VV.value,
                FV = {
                  offset: 0
                };
              do {
                const VV = iV.decode.number(GV, FV);
                this.events.onmessage({
                  data: GV.subarray(FV.offset, FV.offset + VV)
                }), FV.offset += VV
              } while (FV.offset < GV.length)
            } catch (GV) {
              -1 === GV.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", GV);
              break
            }
            if (VV.done) break
          }
        }))
      }
      readIncomingUnreliableData() {
        return kV.__awaiter(this, void 0, void 0, (function*() {
          let VV;
          for (; this.isOpen;) {
            try {
              VV = yield this.unreliableReader.read();
              const GV = VV.value,
                FV = {
                  offset: 0
                };
              do {
                const VV = iV.decode.number(GV, FV);
                this.events.onmessage({
                  data: GV.subarray(FV.offset, FV.offset + VV)
                }), FV.offset += VV
              } while (FV.offset < GV.length)
            } catch (GV) {
              -1 === GV.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", GV);
              break
            }
            if (VV.done) break
          }
        }))
      }
      sendSeatReservation(VV, GV, FV) {
        const kV = {
            offset: 0
          },
          lV = [];
        iV.encode.string(lV, VV, kV), iV.encode.string(lV, GV, kV), FV && iV.encode.string(lV, FV, kV), this.writer.write(new Uint8Array(lV).buffer)
      }
      _close() {
        this.isOpen = !1
      }
    }
  },
  13430: (VV, GV, FV) => {
    var kV = FV(13439);
    const iV = globalThis.WebSocket || kV;
    GV.WebSocketTransport = class {
      constructor(VV) {
        this.events = VV
      }
      send(VV) {
        this.ws.send(VV)
      }
      sendUnreliable(VV) {
        console.warn("colyseus.js: The WebSocket transport does not support unreliable messages")
      }
      connect(VV, GV) {
        try {
          this.ws = new iV(VV, {
            headers: GV,
            protocols: this.protocols
          })
        } catch (FV) {
          this.ws = new iV(VV, this.protocols)
        }
        this.ws.binaryType = "arraybuffer", this.ws.onopen = this.events.onopen, this.ws.onmessage = this.events.onmessage, this.ws.onclose = this.events.onclose, this.ws.onerror = this.events.onerror
      }
      close(VV, GV) {
        this.ws.close(VV, GV)
      }
      get isOpen() {
        return this.ws.readyState === iV.OPEN
      }
    }
  },
  13439: VV => {
    VV.exports = function() {
      throw new Error("ws does not work in the browser. Browser clients must use the native WebSocket object")
    }
  },
  13483: (VV, GV, FV) => {
    function kV(VV, GV) {
      GV.headers = VV.headers || {}, GV.statusMessage = VV.statusText, GV.statusCode = VV.status, GV.data = VV.response
    }

    function iV(VV, GV, FV) {
      return new Promise((function(iV, lV) {
        FV = FV || {};
        var fV, KV, yV, IV = new XMLHttpRequest,
          dV = FV.body,
          XV = FV.headers || {};
        for (fV in FV.timeout && (IV.timeout = FV.timeout), IV.ontimeout = IV.onerror = function(VV) {
            VV.timeout = "timeout" == VV.type, lV(VV)
          }, IV.onabort = function(VV) {
            VV.aborted = !0, lV(VV)
          }, IV.open(VV, GV.href || GV), IV.onload = function() {
            for (yV = IV.getAllResponseHeaders().trim().split(/[\r\n]+/), kV(IV, IV); KV = yV.shift();) KV = KV.split(": "), IV.headers[KV.shift().toLowerCase()] = KV.join(": ");
            if ((KV = IV.headers["content-type"]) && ~KV.indexOf("application/json")) try {
              IV.data = JSON.parse(IV.data, FV.reviver)
            } catch (VV) {
              return kV(IV, VV), lV(VV)
            }(IV.status >= 400 ? lV : iV)(IV)
          }, typeof FormData < "u" && dV instanceof FormData || dV && "object" == typeof dV && (XV["content-type"] = "application/json", dV = JSON.stringify(dV)), IV.withCredentials = !!FV.withCredentials, XV) IV.setRequestHeader(fV, XV[fV]);
        IV.send(dV), FV.signal && FV.signal.addEventListener("abort", (function() {
          IV.abort()
        }))
      }))
    }
    FV.r(GV), FV.d(GV, {
      del: () => yV,
      get: () => lV,
      patch: () => KV,
      post: () => fV,
      put: () => IV,
      send: () => iV
    });
    var lV = iV.bind(iV, "GET"),
      fV = iV.bind(iV, "POST"),
      KV = iV.bind(iV, "PATCH"),
      yV = iV.bind(iV, "DELETE"),
      IV = iV.bind(iV, "PUT")
  },
  13470: (VV, GV, FV) => {
    var kV, iV, lV;
    FV.r(GV), FV.d(GV, {
      ALWAYS: () => xG,
      C1: () => OV,
      DECIMAL_FIT: () => NG,
      DECIMAL_ROUND: () => sG,
      Decoder: () => yG,
      Encoder: () => HG,
      FLOAT32_OPTIONS: () => LG,
      NEVER: () => nG,
      Packr: () => UG,
      RESERVE_START_SPACE: () => hG,
      RESET_BUFFER_MODE: () => bG,
      REUSE_BUFFER_MODE: () => zG,
      Unpackr: () => pV,
      addExtension: () => ZG,
      clearSource: () => fG,
      decode: () => MG,
      decodeIter: () => QG,
      encode: () => PG,
      encodeIter: () => VF,
      isNativeAccelerationEnabled: () => WV,
      mapsAsObjects: () => FF,
      pack: () => SG,
      roundFloat32: () => wG,
      unpack: () => dG,
      unpackMultiple: () => XG,
      useRecords: () => GF
    });
    try {
      kV = new TextDecoder
    } catch (kF) {}
    var fV = 0;
    const KV = [];
    var yV, IV, dV, XV, MV, LV = KV,
      jV = 0,
      RV = {},
      eV = 0,
      gV = 0,
      YV = [],
      wV = {
        useRecords: !1,
        mapsAsObjects: !0
      };
    class oV {}
    const OV = new oV;
    OV.name = "MessagePack 0xC1";
    var tV, qV, AV, TV = !1,
      cV = 2;
    try {
      new Function("")
    } catch (kF) {
      cV = 1 / 0
    }
    class pV {
      constructor(VV) {
        VV && (!1 === VV.useRecords && void 0 === VV.mapsAsObjects && (VV.mapsAsObjects = !0), VV.sequential && !1 !== VV.trusted && (VV.trusted = !0, VV.structures || 0 == VV.useRecords || (VV.structures = [], VV.maxSharedStructures || (VV.maxSharedStructures = 0))), VV.structures ? VV.structures.sharedLength = VV.structures.length : VV.getStructures && ((VV.structures = []).uninitialized = !0, VV.structures.sharedLength = 0), VV.int64AsNumber && (VV.int64AsType = "number")), Object.assign(this, VV)
      }
      unpack(VV, GV) {
        if (iV) return lG((() => (fG(), this ? this.unpack(VV, GV) : pV.prototype.unpack.call(wV, VV, GV))));
        VV.buffer || VV.constructor !== ArrayBuffer || (VV = "undefined" !== typeof Buffer ? Buffer.from(VV) : new Uint8Array(VV)), "object" === typeof GV ? (lV = GV.end || VV.length, fV = GV.start || 0) : (fV = 0, lV = GV > -1 ? GV : VV.length), jV = 0, gV = 0, IV = null, LV = KV, dV = null, iV = VV;
        try {
          MV = VV.dataView || (VV.dataView = new DataView(VV.buffer, VV.byteOffset, VV.byteLength))
        } catch (kF) {
          if (iV = null, VV instanceof Uint8Array) throw kF;
          throw new Error("Source must be a Uint8Array or Buffer but was a " + (VV && "object" == typeof VV ? VV.constructor.name : typeof VV))
        }
        if (this instanceof pV) {
          if (RV = this, this.structures) return yV = this.structures, aV(GV);
          (!yV || yV.length > 0) && (yV = [])
        } else RV = wV, (!yV || yV.length > 0) && (yV = []);
        return aV(GV)
      }
      unpackMultiple(VV, GV) {
        let FV, kV = 0;
        try {
          TV = !0;
          let iV = VV.length,
            lV = this ? this.unpack(VV, iV) : IG.unpack(VV, iV);
          if (!GV) {
            for (FV = [lV]; fV < iV;) kV = fV, FV.push(aV());
            return FV
          }
          if (!1 === GV(lV, kV, fV)) return;
          for (; fV < iV;)
            if (kV = fV, !1 === GV(aV(), kV, fV)) return
        } catch (kF) {
          throw kF.lastPosition = kV, kF.values = FV, kF
        } finally {
          TV = !1, fG()
        }
      }
      _mergeStructures(VV, GV) {
        qV && (VV = qV.call(this, VV)), VV = VV || [], Object.isFrozen(VV) && (VV = VV.map((VV => VV.slice(0))));
        for (let FV = 0, kV = VV.length; FV < kV; FV++) {
          let GV = VV[FV];
          GV && (GV.isShared = !0, FV >= 32 && (GV.highByte = FV - 32 >> 5))
        }
        VV.sharedLength = VV.length;
        for (let FV in GV || [])
          if (FV >= 0) {
            let kV = VV[FV],
              iV = GV[FV];
            iV && (kV && ((VV.restoreStructures || (VV.restoreStructures = []))[FV] = kV), VV[FV] = iV)
          } return this.structures = VV
      }
      decode(VV, GV) {
        return this.unpack(VV, GV)
      }
    }

    function aV(VV) {
      try {
        if (!RV.trusted && !TV) {
          let VV = yV.sharedLength || 0;
          VV < yV.length && (yV.length = VV)
        }
        let GV;
        if (RV.randomAccessStructure && iV[fV] < 64 && iV[fV] >= 32 && tV ? (GV = tV(iV, fV, lV, RV), iV = null, VV && VV.lazy || !GV || (GV = GV.toJSON()), fV = lV) : GV = mV(), dV && (fV = dV.postBundlePosition, dV = null), TV && (yV.restoreStructures = null), fV == lV) yV && yV.restoreStructures && BV(), yV = null, iV = null, XV && (XV = null);
        else {
          if (fV > lV) throw new Error("Unexpected end of MessagePack data");
          if (!TV) {
            let VV;
            try {
              VV = JSON.stringify(GV, ((VV, GV) => "bigint" === typeof GV ? `${GV}n` : GV)).slice(0, 100)
            } catch (kF) {
              VV = "(JSON view not available " + kF + ")"
            }
            throw new Error("Data read, but end of buffer not reached " + VV)
          }
        }
        return GV
      } catch (kF) {
        throw yV && yV.restoreStructures && BV(), fG(), (kF instanceof RangeError || kF.message.startsWith("Unexpected end of buffer") || fV > lV) && (kF.incomplete = !0), kF
      }
    }

    function BV() {
      for (let VV in yV.restoreStructures) yV[VV] = yV.restoreStructures[VV];
      yV.restoreStructures = null
    }

    function mV() {
      let VV = iV[fV++];
      if (VV < 160) {
        if (VV < 128) {
          if (VV < 64) return VV;
          {
            let GV = yV[63 & VV] || RV.getStructures && JV()[63 & VV];
            return GV ? (GV.read || (GV.read = CV(GV, 63 & VV)), GV.read()) : VV
          }
        }
        if (VV < 144) {
          if (VV -= 128, RV.mapsAsObjects) {
            let GV = {};
            for (let FV = 0; FV < VV; FV++) {
              let VV = hV();
              "__proto__" === VV && (VV = "__proto_"), GV[VV] = mV()
            }
            return GV
          } {
            let GV = new Map;
            for (let FV = 0; FV < VV; FV++) GV.set(mV(), mV());
            return GV
          }
        } {
          VV -= 144;
          let GV = new Array(VV);
          for (let FV = 0; FV < VV; FV++) GV[FV] = mV();
          return RV.freezeData ? Object.freeze(GV) : GV
        }
      }
      if (VV < 192) {
        let GV = VV - 160;
        if (gV >= fV) return IV.slice(fV - eV, (fV += GV) - eV);
        if (0 == gV && lV < 140) {
          let VV = GV < 16 ? xV(GV) : nV(GV);
          if (null != VV) return VV
        }
        return EV(GV)
      } {
        let GV;
        switch (VV) {
          case 192:
            return null;
          case 193:
            return dV ? (GV = mV(), GV > 0 ? dV[1].slice(dV.position1, dV.position1 += GV) : dV[0].slice(dV.position0, dV.position0 -= GV)) : OV;
          case 194:
            return !1;
          case 195:
            return !0;
          case 196:
            if (GV = iV[fV++], void 0 === GV) throw new Error("Unexpected end of buffer");
            return NV(GV);
          case 197:
            return GV = MV.getUint16(fV), fV += 2, NV(GV);
          case 198:
            return GV = MV.getUint32(fV), fV += 4, NV(GV);
          case 199:
            return zV(iV[fV++]);
          case 200:
            return GV = MV.getUint16(fV), fV += 2, zV(GV);
          case 201:
            return GV = MV.getUint32(fV), fV += 4, zV(GV);
          case 202:
            if (GV = MV.getFloat32(fV), RV.useFloat32 > 2) {
              let VV = KG[(127 & iV[fV]) << 1 | iV[fV + 1] >> 7];
              return fV += 4, (VV * GV + (GV > 0 ? .5 : -.5) | 0) / VV
            }
            return fV += 4, GV;
          case 203:
            return GV = MV.getFloat64(fV), fV += 8, GV;
          case 204:
            return iV[fV++];
          case 205:
            return GV = MV.getUint16(fV), fV += 2, GV;
          case 206:
            return GV = MV.getUint32(fV), fV += 4, GV;
          case 207:
            return "number" === RV.int64AsType ? (GV = 4294967296 * MV.getUint32(fV), GV += MV.getUint32(fV + 4)) : "string" === RV.int64AsType ? GV = MV.getBigUint64(fV).toString() : "auto" === RV.int64AsType ? (GV = MV.getBigUint64(fV), GV <= BigInt(2) << BigInt(52) && (GV = Number(GV))) : GV = MV.getBigUint64(fV), fV += 8, GV;
          case 208:
            return MV.getInt8(fV++);
          case 209:
            return GV = MV.getInt16(fV), fV += 2, GV;
          case 210:
            return GV = MV.getInt32(fV), fV += 4, GV;
          case 211:
            return "number" === RV.int64AsType ? (GV = 4294967296 * MV.getInt32(fV), GV += MV.getUint32(fV + 4)) : "string" === RV.int64AsType ? GV = MV.getBigInt64(fV).toString() : "auto" === RV.int64AsType ? (GV = MV.getBigInt64(fV), GV >= BigInt(-2) << BigInt(52) && GV <= BigInt(2) << BigInt(52) && (GV = Number(GV))) : GV = MV.getBigInt64(fV), fV += 8, GV;
          case 212:
            if (GV = iV[fV++], 114 == GV) return VG(63 & iV[fV++]);
            {
              let VV = YV[GV];
              if (VV) return VV.read ? (fV++, VV.read(mV())) : VV.noBuffer ? (fV++, VV()) : VV(iV.subarray(fV, ++fV));
              throw new Error("Unknown extension " + GV)
            }
          case 213:
            return GV = iV[fV], 114 == GV ? (fV++, VG(63 & iV[fV++], iV[fV++])) : zV(2);
          case 214:
            return zV(4);
          case 215:
            return zV(8);
          case 216:
            return zV(16);
          case 217:
            return GV = iV[fV++], gV >= fV ? IV.slice(fV - eV, (fV += GV) - eV) : uV(GV);
          case 218:
            return GV = MV.getUint16(fV), gV >= (fV += 2) ? IV.slice(fV - eV, (fV += GV) - eV) : rV(GV);
          case 219:
            return GV = MV.getUint32(fV), gV >= (fV += 4) ? IV.slice(fV - eV, (fV += GV) - eV) : ZV(GV);
          case 220:
            return GV = MV.getUint16(fV), fV += 2, SV(GV);
          case 221:
            return GV = MV.getUint32(fV), fV += 4, SV(GV);
          case 222:
            return GV = MV.getUint16(fV), fV += 2, PV(GV);
          case 223:
            return GV = MV.getUint32(fV), fV += 4, PV(GV);
          default:
            if (VV >= 224) return VV - 256;
            if (void 0 === VV) {
              let VV = new Error("Unexpected end of MessagePack data");
              throw VV.incomplete = !0, VV
            }
            throw new Error("Unknown MessagePack token " + VV)
        }
      }
    }
    const DV = /^[a-zA-Z_$][a-zA-Z\d_$]*$/;

    function CV(VV, GV) {
      function FV() {
        if (FV.count++ > cV) {
          let FV = VV.read = new Function("r", "return function(){return " + (RV.freezeData ? "Object.freeze" : "") + "({" + VV.map((VV => "__proto__" === VV ? "__proto_:r()" : DV.test(VV) ? VV + ":r()" : "[" + JSON.stringify(VV) + "]:r()")).join(",") + "})}")(mV);
          return 0 === VV.highByte && (VV.read = UV(GV, VV.read)), FV()
        }
        let kV = {};
        for (let GV = 0, FV = VV.length; GV < FV; GV++) {
          let FV = VV[GV];
          "__proto__" === FV && (FV = "__proto_"), kV[FV] = mV()
        }
        return RV.freezeData ? Object.freeze(kV) : kV
      }
      return FV.count = 0, 0 === VV.highByte ? UV(GV, FV) : FV
    }
    const UV = (VV, GV) => function() {
      let FV = iV[fV++];
      if (0 === FV) return GV();
      let kV = VV < 32 ? -(VV + (FV << 5)) : VV + (FV << 5),
        lV = yV[kV] || JV()[kV];
      if (!lV) throw new Error("Record id is not defined for " + kV);
      return lV.read || (lV.read = CV(lV, VV)), lV.read()
    };

    function JV() {
      let VV = lG((() => (iV = null, RV.getStructures())));
      return yV = RV._mergeStructures(VV, yV)
    }
    var EV = vV,
      uV = vV,
      rV = vV,
      ZV = vV;
    let WV = !1;

    function vV(VV) {
      let GV;
      if (VV < 16 && (GV = xV(VV))) return GV;
      if (VV > 64 && kV) return kV.decode(iV.subarray(fV, fV += VV));
      const FV = fV + VV,
        lV = [];
      for (GV = ""; fV < FV;) {
        const VV = iV[fV++];
        if (0 === (128 & VV)) lV.push(VV);
        else if (192 === (224 & VV)) {
          const GV = 63 & iV[fV++];
          lV.push((31 & VV) << 6 | GV)
        } else if (224 === (240 & VV)) {
          const GV = 63 & iV[fV++],
            FV = 63 & iV[fV++];
          lV.push((31 & VV) << 12 | GV << 6 | FV)
        } else if (240 === (248 & VV)) {
          let GV = (7 & VV) << 18 | (63 & iV[fV++]) << 12 | (63 & iV[fV++]) << 6 | 63 & iV[fV++];
          GV > 65535 && (GV -= 65536, lV.push(GV >>> 10 & 1023 | 55296), GV = 56320 | 1023 & GV), lV.push(GV)
        } else lV.push(VV);
        lV.length >= 4096 && (GV += HV.apply(String, lV), lV.length = 0)
      }
      return lV.length > 0 && (GV += HV.apply(String, lV)), GV
    }

    function SV(VV) {
      let GV = new Array(VV);
      for (let FV = 0; FV < VV; FV++) GV[FV] = mV();
      return RV.freezeData ? Object.freeze(GV) : GV
    }

    function PV(VV) {
      if (RV.mapsAsObjects) {
        let GV = {};
        for (let FV = 0; FV < VV; FV++) {
          let VV = hV();
          "__proto__" === VV && (VV = "__proto_"), GV[VV] = mV()
        }
        return GV
      } {
        let GV = new Map;
        for (let FV = 0; FV < VV; FV++) GV.set(mV(), mV());
        return GV
      }
    }
    var HV = String.fromCharCode;

    function nV(VV) {
      let GV = fV,
        FV = new Array(VV);
      for (let kV = 0; kV < VV; kV++) {
        const VV = iV[fV++];
        if ((128 & VV) > 0) return void(fV = GV);
        FV[kV] = VV
      }
      return HV.apply(String, FV)
    }

    function xV(VV) {
      if (VV < 4) {
        if (VV < 2) {
          if (0 === VV) return "";
          {
            let VV = iV[fV++];
            return (128 & VV) > 1 ? void(fV -= 1) : HV(VV)
          }
        } {
          let GV = iV[fV++],
            FV = iV[fV++];
          if ((128 & GV) > 0 || (128 & FV) > 0) return void(fV -= 2);
          if (VV < 3) return HV(GV, FV);
          let kV = iV[fV++];
          return (128 & kV) > 0 ? void(fV -= 3) : HV(GV, FV, kV)
        }
      } {
        let GV = iV[fV++],
          FV = iV[fV++],
          kV = iV[fV++],
          lV = iV[fV++];
        if ((128 & GV) > 0 || (128 & FV) > 0 || (128 & kV) > 0 || (128 & lV) > 0) return void(fV -= 4);
        if (VV < 6) {
          if (4 === VV) return HV(GV, FV, kV, lV);
          {
            let VV = iV[fV++];
            return (128 & VV) > 0 ? void(fV -= 5) : HV(GV, FV, kV, lV, VV)
          }
        }
        if (VV < 8) {
          let KV = iV[fV++],
            yV = iV[fV++];
          if ((128 & KV) > 0 || (128 & yV) > 0) return void(fV -= 6);
          if (VV < 7) return HV(GV, FV, kV, lV, KV, yV);
          let IV = iV[fV++];
          return (128 & IV) > 0 ? void(fV -= 7) : HV(GV, FV, kV, lV, KV, yV, IV)
        } {
          let KV = iV[fV++],
            yV = iV[fV++],
            IV = iV[fV++],
            dV = iV[fV++];
          if ((128 & KV) > 0 || (128 & yV) > 0 || (128 & IV) > 0 || (128 & dV) > 0) return void(fV -= 8);
          if (VV < 10) {
            if (8 === VV) return HV(GV, FV, kV, lV, KV, yV, IV, dV);
            {
              let VV = iV[fV++];
              return (128 & VV) > 0 ? void(fV -= 9) : HV(GV, FV, kV, lV, KV, yV, IV, dV, VV)
            }
          }
          if (VV < 12) {
            let XV = iV[fV++],
              MV = iV[fV++];
            if ((128 & XV) > 0 || (128 & MV) > 0) return void(fV -= 10);
            if (VV < 11) return HV(GV, FV, kV, lV, KV, yV, IV, dV, XV, MV);
            let LV = iV[fV++];
            return (128 & LV) > 0 ? void(fV -= 11) : HV(GV, FV, kV, lV, KV, yV, IV, dV, XV, MV, LV)
          } {
            let XV = iV[fV++],
              MV = iV[fV++],
              LV = iV[fV++],
              jV = iV[fV++];
            if ((128 & XV) > 0 || (128 & MV) > 0 || (128 & LV) > 0 || (128 & jV) > 0) return void(fV -= 12);
            if (VV < 14) {
              if (12 === VV) return HV(GV, FV, kV, lV, KV, yV, IV, dV, XV, MV, LV, jV);
              {
                let VV = iV[fV++];
                return (128 & VV) > 0 ? void(fV -= 13) : HV(GV, FV, kV, lV, KV, yV, IV, dV, XV, MV, LV, jV, VV)
              }
            } {
              let RV = iV[fV++],
                eV = iV[fV++];
              if ((128 & RV) > 0 || (128 & eV) > 0) return void(fV -= 14);
              if (VV < 15) return HV(GV, FV, kV, lV, KV, yV, IV, dV, XV, MV, LV, jV, RV, eV);
              let gV = iV[fV++];
              return (128 & gV) > 0 ? void(fV -= 15) : HV(GV, FV, kV, lV, KV, yV, IV, dV, XV, MV, LV, jV, RV, eV, gV)
            }
          }
        }
      }
    }

    function sV() {
      let VV, GV = iV[fV++];
      if (GV < 192) VV = GV - 160;
      else switch (GV) {
        case 217:
          VV = iV[fV++];
          break;
        case 218:
          VV = MV.getUint16(fV), fV += 2;
          break;
        case 219:
          VV = MV.getUint32(fV), fV += 4;
          break;
        default:
          throw new Error("Expected string")
      }
      return vV(VV)
    }

    function NV(VV) {
      return RV.copyBuffers ? Uint8Array.prototype.slice.call(iV, fV, fV += VV) : iV.subarray(fV, fV += VV)
    }

    function zV(VV) {
      let GV = iV[fV++];
      if (YV[GV]) {
        let FV;
        return YV[GV](iV.subarray(fV, FV = fV += VV), (VV => {
          fV = VV;
          try {
            return mV()
          } finally {
            fV = FV
          }
        }))
      }
      throw new Error("Unknown extension type " + GV)
    }
    var bV = new Array(4096);

    function hV() {
      let VV = iV[fV++];
      if (!(VV >= 160 && VV < 192)) return fV--, QV(mV());
      if (VV -= 160, gV >= fV) return IV.slice(fV - eV, (fV += VV) - eV);
      if (!(0 == gV && lV < 180)) return EV(VV);
      let GV, FV = 4095 & (VV << 5 ^ (VV > 1 ? MV.getUint16(fV) : VV > 0 ? iV[fV] : 0)),
        kV = bV[FV],
        KV = fV,
        yV = fV + VV - 3,
        dV = 0;
      if (kV && kV.bytes == VV) {
        for (; KV < yV;) {
          if (GV = MV.getUint32(KV), GV != kV[dV++]) {
            KV = 1879048192;
            break
          }
          KV += 4
        }
        for (yV += 3; KV < yV;)
          if (GV = iV[KV++], GV != kV[dV++]) {
            KV = 1879048192;
            break
          } if (KV === yV) return fV = KV, kV.string;
        yV -= 3, KV = fV
      }
      for (kV = [], bV[FV] = kV, kV.bytes = VV; KV < yV;) GV = MV.getUint32(KV), kV.push(GV), KV += 4;
      for (yV += 3; KV < yV;) GV = iV[KV++], kV.push(GV);
      let XV = VV < 16 ? xV(VV) : nV(VV);
      return kV.string = null != XV ? XV : EV(VV)
    }

    function QV(VV) {
      if ("string" === typeof VV) return VV;
      if ("number" === typeof VV || "boolean" === typeof VV || "bigint" === typeof VV) return VV.toString();
      if (null == VV) return VV + "";
      if (RV.allowArraysInMapKeys && Array.isArray(VV) && VV.flat().every((VV => ["string", "number", "boolean", "bigint"].includes(typeof VV)))) return VV.flat().toString();
      throw new Error("Invalid property type for record: " + typeof VV)
    }
    const VG = (VV, GV) => {
      let FV = mV().map(QV),
        kV = VV;
      void 0 !== GV && (VV = VV < 32 ? -((GV << 5) + VV) : (GV << 5) + VV, FV.highByte = GV);
      let iV = yV[VV];
      return iV && (iV.isShared || TV) && ((yV.restoreStructures || (yV.restoreStructures = []))[VV] = iV), yV[VV] = FV, FV.read = CV(FV, kV), FV.read()
    };
    YV[0] = () => {}, YV[0].noBuffer = !0, YV[66] = VV => {
      let GV = VV.length,
        FV = BigInt(128 & VV[0] ? VV[0] - 256 : VV[0]);
      for (let kV = 1; kV < GV; kV++) FV <<= BigInt(8), FV += BigInt(VV[kV]);
      return FV
    };
    let GG = {
      Error: Error,
      TypeError: TypeError,
      ReferenceError: ReferenceError
    };
    YV[101] = () => {
      let VV = mV();
      return (GG[VV[0]] || Error)(VV[1], {
        cause: VV[2]
      })
    }, YV[105] = VV => {
      if (!1 === RV.structuredClone) throw new Error("Structured clone extension is disabled");
      let GV = MV.getUint32(fV - 4);
      XV || (XV = new Map);
      let FV, kV = iV[fV];
      FV = kV >= 144 && kV < 160 || 220 == kV || 221 == kV ? [] : {};
      let lV = {
        target: FV
      };
      XV.set(GV, lV);
      let KV = mV();
      return lV.used ? Object.assign(FV, KV) : (lV.target = KV, KV)
    }, YV[112] = VV => {
      if (!1 === RV.structuredClone) throw new Error("Structured clone extension is disabled");
      let GV = MV.getUint32(fV - 4),
        FV = XV.get(GV);
      return FV.used = !0, FV.target
    }, YV[115] = () => new Set(mV());
    const FG = ["Int8", "Uint8", "Uint8Clamped", "Int16", "Uint16", "Int32", "Uint32", "Float32", "Float64", "BigInt64", "BigUint64"].map((VV => VV + "Array"));
    let kG = "object" === typeof globalThis ? globalThis : window;
    YV[116] = VV => {
      let GV = VV[0],
        FV = FG[GV];
      if (!FV) {
        if (16 === GV) {
          let GV = new ArrayBuffer(VV.length - 1);
          return new Uint8Array(GV).set(VV.subarray(1)), GV
        }
        throw new Error("Could not find typed array for code " + GV)
      }
      return new kG[FV](Uint8Array.prototype.slice.call(VV, 1).buffer)
    }, YV[120] = () => {
      let VV = mV();
      return new RegExp(VV[0], VV[1])
    };
    const iG = [];

    function lG(VV) {
      AV && AV();
      let GV = lV,
        FV = fV,
        kV = jV,
        KV = eV,
        YV = gV,
        wV = IV,
        oV = LV,
        OV = XV,
        tV = dV,
        qV = new Uint8Array(iV.slice(0, lV)),
        cV = yV,
        pV = yV.slice(0, yV.length),
        aV = RV,
        BV = TV,
        mV = VV();
      return lV = GV, fV = FV, jV = kV, eV = KV, gV = YV, IV = wV, LV = oV, XV = OV, dV = tV, iV = qV, TV = BV, (yV = cV).splice(0, yV.length, ...pV), RV = aV, MV = new DataView(iV.buffer, iV.byteOffset, iV.byteLength), mV
    }

    function fG() {
      iV = null, XV = null, yV = null
    }
    YV[98] = VV => {
      let GV = (VV[0] << 24) + (VV[1] << 16) + (VV[2] << 8) + VV[3],
        FV = fV;
      return fV += GV - VV.length, dV = iG, (dV = [sV(), sV()]).position0 = 0, dV.position1 = 0, dV.postBundlePosition = fV, fV = FV, mV()
    }, YV[255] = VV => 4 == VV.length ? new Date(1e3 * (16777216 * VV[0] + (VV[1] << 16) + (VV[2] << 8) + VV[3])) : 8 == VV.length ? new Date(((VV[0] << 22) + (VV[1] << 14) + (VV[2] << 6) + (VV[3] >> 2)) / 1e6 + 1e3 * (4294967296 * (3 & VV[3]) + 16777216 * VV[4] + (VV[5] << 16) + (VV[6] << 8) + VV[7])) : 12 == VV.length ? new Date(((VV[0] << 24) + (VV[1] << 16) + (VV[2] << 8) + VV[3]) / 1e6 + 1e3 * ((128 & VV[4] ? -281474976710656 : 0) + 1099511627776 * VV[6] + 4294967296 * VV[7] + 16777216 * VV[8] + (VV[9] << 16) + (VV[10] << 8) + VV[11])) : new Date("invalid");
    const KG = new Array(147);
    for (let iF = 0; iF < 256; iF++) KG[iF] = +("1e" + Math.floor(45.15 - .30103 * iF));
    const yG = pV;
    var IG = new pV({
      useRecords: !1
    });
    const dG = IG.unpack,
      XG = IG.unpackMultiple,
      MG = IG.unpack,
      LG = {
        NEVER: 0,
        ALWAYS: 1,
        DECIMAL_ROUND: 3,
        DECIMAL_FIT: 4
      };
    let jG, RG, eG, gG = new Float32Array(1),
      YG = new Uint8Array(gG.buffer, 0, 4);

    function wG(VV) {
      gG[0] = VV;
      let GV = KG[(127 & YG[3]) << 1 | YG[2] >> 7];
      return (GV * VV + (VV > 0 ? .5 : -.5) | 0) / GV
    }
    try {
      jG = new TextEncoder
    } catch (kF) {}
    const oG = "undefined" !== typeof Buffer,
      OG = oG ? function(VV) {
        return Buffer.allocUnsafeSlow(VV)
      } : Uint8Array,
      tG = oG ? Buffer : Uint8Array,
      qG = oG ? 4294967296 : 2144337920;
    let AG, TG, cG, pG, aG, BG = 0,
      mG = null;
    const DG = /[\u0080-\uFFFF]/,
      CG = Symbol("record-id");
    class UG extends pV {
      constructor(VV) {
        let GV, FV, kV, iV;
        super(VV), this.offset = 0;
        let lV = tG.prototype.utf8Write ? function(VV, GV) {
            return AG.utf8Write(VV, GV, AG.byteLength - GV)
          } : !(!jG || !jG.encodeInto) && function(VV, GV) {
            return jG.encodeInto(VV, AG.subarray(GV)).written
          },
          fV = this;
        VV || (VV = {});
        let KV = VV && VV.sequential,
          yV = VV.structures || VV.saveStructures,
          IV = VV.maxSharedStructures;
        if (null == IV && (IV = yV ? 32 : 0), IV > 8160) throw new Error("Maximum maxSharedStructure is 8160");
        VV.structuredClone && void 0 == VV.moreTypes && (this.moreTypes = !0);
        let dV = VV.maxOwnStructures;
        null == dV && (dV = yV ? 32 : 64), this.structures || 0 == VV.useRecords || (this.structures = []);
        let XV = IV > 32 || dV + IV > 64,
          MV = IV + 64,
          LV = IV + dV + 64;
        if (LV > 8256) throw new Error("Maximum maxSharedStructure + maxOwnStructure is 8192");
        let jV = [],
          RV = 0,
          eV = 0;
        this.pack = this.encode = function(VV, lV) {
          if (AG || (AG = new OG(8192), cG = AG.dataView || (AG.dataView = new DataView(AG.buffer, 0, 8192)), BG = 0), pG = AG.length - 10, pG - BG < 2048 ? (AG = new OG(AG.length), cG = AG.dataView || (AG.dataView = new DataView(AG.buffer, 0, AG.length)), pG = AG.length - 10, BG = 0) : BG = BG + 7 & 2147483640, GV = BG, lV & hG && (BG += 255 & lV), iV = fV.structuredClone ? new Map : null, fV.bundleStrings && "string" !== typeof VV ? (mG = [], mG.size = 1 / 0) : mG = null, kV = fV.structures, kV) {
            kV.uninitialized && (kV = fV._mergeStructures(fV.getStructures()));
            let VV = kV.sharedLength || 0;
            if (VV > IV) throw new Error("Shared structures is larger than maximum shared structures, try increasing maxSharedStructures to " + kV.sharedLength);
            if (!kV.transitions) {
              kV.transitions = Object.create(null);
              for (let GV = 0; GV < VV; GV++) {
                let VV = kV[GV];
                if (!VV) continue;
                let FV, iV = kV.transitions;
                for (let GV = 0, kV = VV.length; GV < kV; GV++) {
                  let kV = VV[GV];
                  FV = iV[kV], FV || (FV = iV[kV] = Object.create(null)), iV = FV
                }
                iV[CG] = GV + 64
              }
              this.lastNamedStructuresLength = VV
            }
            KV || (kV.nextId = VV + 64)
          }
          let yV;
          FV && (FV = !1);
          try {
            fV.randomAccessStructure && VV && VV.constructor && VV.constructor === Object ? pV(VV) : wV(VV);
            let FV = mG;
            if (mG && rG(GV, wV, 0), iV && iV.idsToInsert) {
              let VV = iV.idsToInsert.sort(((VV, GV) => VV.offset > GV.offset ? 1 : -1)),
                kV = VV.length,
                lV = -1;
              for (; FV && kV > 0;) {
                let iV = VV[--kV].offset + GV;
                iV < FV.stringsPosition + GV && -1 === lV && (lV = 0), iV > FV.position + GV ? lV >= 0 && (lV += 6) : (lV >= 0 && (cG.setUint32(FV.position + GV, cG.getUint32(FV.position + GV) + lV), lV = -1), FV = FV.previous, kV++)
              }
              lV >= 0 && FV && cG.setUint32(FV.position + GV, cG.getUint32(FV.position + GV) + lV), BG += 6 * VV.length, BG > pG && AV(BG), fV.offset = BG;
              let KV = function(VV, GV) {
                let FV, kV = 6 * GV.length,
                  iV = VV.length - kV;
                for (; FV = GV.pop();) {
                  let GV = FV.offset,
                    lV = FV.id;
                  VV.copyWithin(GV + kV, GV, iV), kV -= 6;
                  let fV = GV + kV;
                  VV[fV++] = 214, VV[fV++] = 105, VV[fV++] = lV >> 24, VV[fV++] = lV >> 16 & 255, VV[fV++] = lV >> 8 & 255, VV[fV++] = 255 & lV, iV = GV
                }
                return VV
              }(AG.subarray(GV, BG), VV);
              return iV = null, KV
            }
            return fV.offset = BG, lV & zG ? (AG.start = GV, AG.end = BG, AG) : AG.subarray(GV, BG)
          } catch (kF) {
            throw yV = kF, kF
          } finally {
            if (kV && (gV(), FV && fV.saveStructures)) {
              let FV = kV.sharedLength || 0,
                iV = AG.subarray(GV, BG),
                KV = WG(kV, fV);
              if (!yV) return !1 === fV.saveStructures(KV, KV.isCompatible) ? fV.pack(VV, lV) : (fV.lastNamedStructuresLength = FV, AG.length > 1073741824 && (AG = null), iV)
            }
            AG.length > 1073741824 && (AG = null), lV & bG && (BG = GV)
          }
        };
        const gV = () => {
            eV < 10 && eV++;
            let VV = kV.sharedLength || 0;
            if (kV.length > VV && !KV && (kV.length = VV), RV > 1e4) kV.transitions = null, eV = 0, RV = 0, jV.length > 0 && (jV = []);
            else if (jV.length > 0 && !KV) {
              for (let VV = 0, GV = jV.length; VV < GV; VV++) jV[VV][CG] = 0;
              jV = []
            }
          },
          YV = VV => {
            var GV = VV.length;
            GV < 16 ? AG[BG++] = 144 | GV : GV < 65536 ? (AG[BG++] = 220, AG[BG++] = GV >> 8, AG[BG++] = 255 & GV) : (AG[BG++] = 221, cG.setUint32(BG, GV), BG += 4);
            for (let FV = 0; FV < GV; FV++) wV(VV[FV])
          },
          wV = VV => {
            BG > pG && (AG = AV(BG));
            var FV, kV = typeof VV;
            if ("string" === kV) {
              let kV, iV = VV.length;
              if (mG && iV >= 4 && iV < 4096) {
                if ((mG.size += iV) > 21760) {
                  let VV, FV, kV = (mG[0] ? 3 * mG[0].length + mG[1].length : 0) + 10;
                  BG + kV > pG && (AG = AV(BG + kV)), mG.position ? (FV = mG, AG[BG] = 200, BG += 3, AG[BG++] = 98, VV = BG - GV, BG += 4, rG(GV, wV, 0), cG.setUint16(VV + GV - 3, BG - GV - VV)) : (AG[BG++] = 214, AG[BG++] = 98, VV = BG - GV, BG += 4), mG = ["", ""], mG.previous = FV, mG.size = 0, mG.position = VV
                }
                let FV = DG.test(VV);
                return mG[FV ? 0 : 1] += VV, AG[BG++] = 193, void wV(FV ? -iV : iV)
              }
              kV = iV < 32 ? 1 : iV < 256 ? 2 : iV < 65536 ? 3 : 5;
              let fV = 3 * iV;
              if (BG + fV > pG && (AG = AV(BG + fV)), iV < 64 || !lV) {
                let GV, lV, fV, KV = BG + kV;
                for (GV = 0; GV < iV; GV++) lV = VV.charCodeAt(GV), lV < 128 ? AG[KV++] = lV : lV < 2048 ? (AG[KV++] = lV >> 6 | 192, AG[KV++] = 63 & lV | 128) : 55296 === (64512 & lV) && 56320 === (64512 & (fV = VV.charCodeAt(GV + 1))) ? (lV = 65536 + ((1023 & lV) << 10) + (1023 & fV), GV++, AG[KV++] = lV >> 18 | 240, AG[KV++] = lV >> 12 & 63 | 128, AG[KV++] = lV >> 6 & 63 | 128, AG[KV++] = 63 & lV | 128) : (AG[KV++] = lV >> 12 | 224, AG[KV++] = lV >> 6 & 63 | 128, AG[KV++] = 63 & lV | 128);
                FV = KV - BG - kV
              } else FV = lV(VV, BG + kV);
              FV < 32 ? AG[BG++] = 160 | FV : FV < 256 ? (kV < 2 && AG.copyWithin(BG + 2, BG + 1, BG + 1 + FV), AG[BG++] = 217, AG[BG++] = FV) : FV < 65536 ? (kV < 3 && AG.copyWithin(BG + 3, BG + 2, BG + 2 + FV), AG[BG++] = 218, AG[BG++] = FV >> 8, AG[BG++] = 255 & FV) : (kV < 5 && AG.copyWithin(BG + 5, BG + 3, BG + 3 + FV), AG[BG++] = 219, cG.setUint32(BG, FV), BG += 4), BG += FV
            } else if ("number" === kV)
              if (VV >>> 0 === VV) VV < 32 || VV < 128 && !1 === this.useRecords || VV < 64 && !this.randomAccessStructure ? AG[BG++] = VV : VV < 256 ? (AG[BG++] = 204, AG[BG++] = VV) : VV < 65536 ? (AG[BG++] = 205, AG[BG++] = VV >> 8, AG[BG++] = 255 & VV) : (AG[BG++] = 206, cG.setUint32(BG, VV), BG += 4);
              else if ((VV | 0) === VV) VV >= -32 ? AG[BG++] = 256 + VV : VV >= -128 ? (AG[BG++] = 208, AG[BG++] = VV + 256) : VV >= -32768 ? (AG[BG++] = 209, cG.setInt16(BG, VV), BG += 2) : (AG[BG++] = 210, cG.setInt32(BG, VV), BG += 4);
            else {
              let GV;
              if ((GV = this.useFloat32) > 0 && VV < 4294967296 && VV >= -2147483648) {
                let FV;
                if (AG[BG++] = 202, cG.setFloat32(BG, VV), GV < 4 || ((FV = VV * KG[(127 & AG[BG]) << 1 | AG[BG + 1] >> 7]) | 0) === FV) return void(BG += 4);
                BG--
              }
              AG[BG++] = 203, cG.setFloat64(BG, VV), BG += 8
            } else if ("object" === kV || "function" === kV)
              if (VV) {
                if (iV) {
                  let FV = iV.get(VV);
                  if (FV) {
                    if (!FV.id) {
                      let VV = iV.idsToInsert || (iV.idsToInsert = []);
                      FV.id = VV.push(FV)
                    }
                    return AG[BG++] = 214, AG[BG++] = 112, cG.setUint32(BG, FV.id), void(BG += 4)
                  }
                  iV.set(VV, {
                    offset: BG - GV
                  })
                }
                let lV = VV.constructor;
                if (lV === Object) qV(VV);
                else if (lV === Array) YV(VV);
                else if (lV === Map)
                  if (this.mapAsEmptyObject) AG[BG++] = 128;
                  else {
                    (FV = VV.size) < 16 ? AG[BG++] = 128 | FV : FV < 65536 ? (AG[BG++] = 222, AG[BG++] = FV >> 8, AG[BG++] = 255 & FV) : (AG[BG++] = 223, cG.setUint32(BG, FV), BG += 4);
                    for (let [GV, FV] of VV) wV(GV), wV(FV)
                  }
                else {
                  for (let GV = 0, FV = RG.length; GV < FV; GV++) {
                    if (VV instanceof eG[GV]) {
                      let FV = RG[GV];
                      if (FV.write) {
                        FV.type && (AG[BG++] = 212, AG[BG++] = FV.type, AG[BG++] = 0);
                        let GV = FV.write.call(this, VV);
                        return void(GV === VV ? Array.isArray(VV) ? YV(VV) : qV(VV) : wV(GV))
                      }
                      let kV, iV = AG,
                        lV = cG,
                        fV = BG;
                      AG = null;
                      try {
                        kV = FV.pack.call(this, VV, (VV => (AG = iV, iV = null, BG += VV, BG > pG && AV(BG), {
                          target: AG,
                          targetView: cG,
                          position: BG - VV
                        })), wV)
                      } finally {
                        iV && (AG = iV, cG = lV, BG = fV, pG = AG.length - 10)
                      }
                      return void(kV && (kV.length + BG > pG && AV(kV.length + BG), BG = uG(kV, AG, BG, FV.type)))
                    }
                  }
                  if (Array.isArray(VV)) YV(VV);
                  else {
                    if (VV.toJSON) {
                      const GV = VV.toJSON();
                      if (GV !== VV) return wV(GV)
                    }
                    if ("function" === kV) return wV(this.writeFunction && this.writeFunction(VV));
                    qV(VV)
                  }
                }
              } else AG[BG++] = 192;
            else if ("boolean" === kV) AG[BG++] = VV ? 195 : 194;
            else if ("bigint" === kV) {
              if (VV < BigInt(1) << BigInt(63) && VV >= -(BigInt(1) << BigInt(63))) AG[BG++] = 211, cG.setBigInt64(BG, VV);
              else if (VV < BigInt(1) << BigInt(64) && VV > 0) AG[BG++] = 207, cG.setBigUint64(BG, VV);
              else {
                if (!this.largeBigIntToFloat) {
                  if (this.largeBigIntToString) return wV(VV.toString());
                  if (this.useBigIntExtension && VV < BigInt(2) ** BigInt(1023) && VV > -(BigInt(2) ** BigInt(1023))) {
                    AG[BG++] = 199, BG++, AG[BG++] = 66;
                    let GV, FV = [];
                    do {
                      let kV = VV & BigInt(255);
                      GV = (kV & BigInt(128)) === (VV < BigInt(0) ? BigInt(128) : BigInt(0)), FV.push(kV), VV >>= BigInt(8)
                    } while (VV !== BigInt(0) && VV !== BigInt(-1) || !GV);
                    AG[BG - 2] = FV.length;
                    for (let VV = FV.length; VV > 0;) AG[BG++] = Number(FV[--VV]);
                    return
                  }
                  throw new RangeError(VV + " was too large to fit in MessagePack 64-bit integer format, use useBigIntExtension, or set largeBigIntToFloat to convert to float-64, or set largeBigIntToString to convert to string")
                }
                AG[BG++] = 203, cG.setFloat64(BG, Number(VV))
              }
              BG += 8
            } else {
              if ("undefined" !== kV) throw new Error("Unknown type: " + kV);
              this.encodeUndefinedAsNil ? AG[BG++] = 192 : (AG[BG++] = 212, AG[BG++] = 0, AG[BG++] = 0)
            }
          },
          oV = this.variableMapSize || this.coercibleKeyAsNumber || this.skipValues ? VV => {
            let GV;
            if (this.skipValues) {
              GV = [];
              for (let FV in VV) "function" === typeof VV.hasOwnProperty && !VV.hasOwnProperty(FV) || this.skipValues.includes(VV[FV]) || GV.push(FV)
            } else GV = Object.keys(VV);
            let FV, kV = GV.length;
            if (kV < 16 ? AG[BG++] = 128 | kV : kV < 65536 ? (AG[BG++] = 222, AG[BG++] = kV >> 8, AG[BG++] = 255 & kV) : (AG[BG++] = 223, cG.setUint32(BG, kV), BG += 4), this.coercibleKeyAsNumber)
              for (let iV = 0; iV < kV; iV++) {
                FV = GV[iV];
                let kV = Number(FV);
                wV(isNaN(kV) ? FV : kV), wV(VV[FV])
              } else
                for (let iV = 0; iV < kV; iV++) wV(FV = GV[iV]), wV(VV[FV])
          } : VV => {
            AG[BG++] = 222;
            let FV = BG - GV;
            BG += 2;
            let kV = 0;
            for (let GV in VV)("function" !== typeof VV.hasOwnProperty || VV.hasOwnProperty(GV)) && (wV(GV), wV(VV[GV]), kV++);
            if (kV > 65535) throw new Error('Object is too large to serialize with fast 16-bit map size, use the "variableMapSize" option to serialize this object');
            AG[FV++ + GV] = kV >> 8, AG[FV + GV] = 255 & kV
          },
          OV = !1 === this.useRecords ? oV : VV.progressiveRecords && !XV ? VV => {
            let FV, iV, lV = kV.transitions || (kV.transitions = Object.create(null)),
              fV = BG++ - GV;
            for (let KV in VV)
              if ("function" !== typeof VV.hasOwnProperty || VV.hasOwnProperty(KV)) {
                if (FV = lV[KV], FV) lV = FV;
                else {
                  let yV = Object.keys(VV),
                    IV = lV;
                  lV = kV.transitions;
                  let dV = 0;
                  for (let VV = 0, GV = yV.length; VV < GV; VV++) {
                    let GV = yV[VV];
                    FV = lV[GV], FV || (FV = lV[GV] = Object.create(null), dV++), lV = FV
                  }
                  fV + GV + 1 == BG ? (BG--, TV(lV, yV, dV)) : cV(lV, yV, fV, dV), iV = !0, lV = IV[KV]
                }
                wV(VV[KV])
              } if (!iV) {
              let FV = lV[CG];
              FV ? AG[fV + GV] = FV : cV(lV, Object.keys(VV), fV, 0)
            }
          } : VV => {
            let GV, FV = kV.transitions || (kV.transitions = Object.create(null)),
              iV = 0;
            for (let kV in VV)("function" !== typeof VV.hasOwnProperty || VV.hasOwnProperty(kV)) && (GV = FV[kV], GV || (GV = FV[kV] = Object.create(null), iV++), FV = GV);
            let lV = FV[CG];
            lV ? lV >= 96 && XV ? (AG[BG++] = 96 + (31 & (lV -= 96)), AG[BG++] = lV >> 5) : AG[BG++] = lV : TV(FV, FV.__keys__ || Object.keys(VV), iV);
            for (let kV in VV)("function" !== typeof VV.hasOwnProperty || VV.hasOwnProperty(kV)) && wV(VV[kV])
          },
          tV = "function" == typeof this.useRecords && this.useRecords,
          qV = tV ? VV => {
            tV(VV) ? OV(VV) : oV(VV)
          } : OV,
          AV = VV => {
            let FV;
            if (VV > 16777216) {
              if (VV - GV > qG) throw new Error("Packed buffer would be larger than maximum buffer size");
              FV = Math.min(qG, 4096 * Math.round(Math.max((VV - GV) * (VV > 67108864 ? 1.25 : 2), 4194304) / 4096))
            } else FV = 1 + (Math.max(VV - GV << 2, AG.length - 1) >> 12) << 12;
            let kV = new OG(FV);
            return cG = kV.dataView || (kV.dataView = new DataView(kV.buffer, 0, FV)), VV = Math.min(VV, AG.length), AG.copy ? AG.copy(kV, 0, GV, VV) : kV.set(AG.slice(GV, VV)), BG -= GV, GV = 0, pG = kV.length - 10, AG = kV
          },
          TV = (VV, GV, iV) => {
            let lV = kV.nextId;
            lV || (lV = 64), lV < MV && this.shouldShareStructure && !this.shouldShareStructure(GV) ? (lV = kV.nextOwnId, lV < LV || (lV = MV), kV.nextOwnId = lV + 1) : (lV >= LV && (lV = MV), kV.nextId = lV + 1);
            let fV = GV.highByte = lV >= 96 && XV ? lV - 96 >> 5 : -1;
            VV[CG] = lV, VV.__keys__ = GV, kV[lV - 64] = GV, lV < MV ? (GV.isShared = !0, kV.sharedLength = lV - 63, FV = !0, fV >= 0 ? (AG[BG++] = 96 + (31 & lV), AG[BG++] = fV) : AG[BG++] = lV) : (fV >= 0 ? (AG[BG++] = 213, AG[BG++] = 114, AG[BG++] = 96 + (31 & lV), AG[BG++] = fV) : (AG[BG++] = 212, AG[BG++] = 114, AG[BG++] = lV), iV && (RV += eV * iV), jV.length >= dV && (jV.shift()[CG] = 0), jV.push(VV), wV(GV))
          },
          cV = (VV, FV, kV, iV) => {
            let lV = AG,
              fV = BG,
              KV = pG,
              yV = GV;
            AG = TG, BG = 0, GV = 0, AG || (TG = AG = new OG(8192)), pG = AG.length - 10, TV(VV, FV, iV), TG = AG;
            let IV = BG;
            if (AG = lV, BG = fV, pG = KV, GV = yV, IV > 1) {
              let VV = BG + IV - 1;
              VV > pG && AV(VV);
              let FV = kV + GV;
              AG.copyWithin(FV + IV, FV + 1, BG), AG.set(TG.slice(0, IV), FV), BG = VV
            } else AG[kV + GV] = TG[0]
          },
          pV = VV => {
            let iV = aG(VV, AG, GV, BG, kV, AV, ((VV, GV, kV) => {
              if (kV) return FV = !0;
              BG = GV;
              let iV = AG;
              return wV(VV), gV(), iV !== AG ? {
                position: BG,
                targetView: cG,
                target: AG
              } : BG
            }), this);
            if (0 === iV) return qV(VV);
            BG = iV
          }
      }
      useBuffer(VV) {
        AG = VV, cG = AG.dataView || (AG.dataView = new DataView(AG.buffer, AG.byteOffset, AG.byteLength)), BG = 0
      }
      set position(VV) {
        BG = VV
      }
      get position() {
        return BG
      }
      set buffer(VV) {
        AG = VV
      }
      get buffer() {
        return AG
      }
      clearSharedData() {
        this.structures && (this.structures = []), this.typedStructs && (this.typedStructs = [])
      }
    }

    function JG(VV, GV, FV, kV) {
      let iV = VV.byteLength;
      if (iV + 1 < 256) {
        var {
          target: lV,
          position: fV
        } = FV(4 + iV);
        lV[fV++] = 199, lV[fV++] = iV + 1
      } else if (iV + 1 < 65536) {
        var {
          target: lV,
          position: fV
        } = FV(5 + iV);
        lV[fV++] = 200, lV[fV++] = iV + 1 >> 8, lV[fV++] = iV + 1 & 255
      } else {
        var {
          target: lV,
          position: fV,
          targetView: KV
        } = FV(7 + iV);
        lV[fV++] = 201, KV.setUint32(fV, iV + 1), fV += 4
      }
      lV[fV++] = 116, lV[fV++] = GV, VV.buffer || (VV = new Uint8Array(VV)), lV.set(new Uint8Array(VV.buffer, VV.byteOffset, VV.byteLength), fV)
    }

    function EG(VV, GV) {
      let FV = VV.byteLength;
      var kV, iV;
      if (FV < 256) {
        var {
          target: kV,
          position: iV
        } = GV(FV + 2);
        kV[iV++] = 196, kV[iV++] = FV
      } else if (FV < 65536) {
        var {
          target: kV,
          position: iV
        } = GV(FV + 3);
        kV[iV++] = 197, kV[iV++] = FV >> 8, kV[iV++] = 255 & FV
      } else {
        var {
          target: kV,
          position: iV,
          targetView: lV
        } = GV(FV + 5);
        kV[iV++] = 198, lV.setUint32(iV, FV), iV += 4
      }
      kV.set(VV, iV)
    }

    function uG(VV, GV, FV, kV) {
      let iV = VV.length;
      switch (iV) {
        case 1:
          GV[FV++] = 212;
          break;
        case 2:
          GV[FV++] = 213;
          break;
        case 4:
          GV[FV++] = 214;
          break;
        case 8:
          GV[FV++] = 215;
          break;
        case 16:
          GV[FV++] = 216;
          break;
        default:
          iV < 256 ? (GV[FV++] = 199, GV[FV++] = iV) : iV < 65536 ? (GV[FV++] = 200, GV[FV++] = iV >> 8, GV[FV++] = 255 & iV) : (GV[FV++] = 201, GV[FV++] = iV >> 24, GV[FV++] = iV >> 16 & 255, GV[FV++] = iV >> 8 & 255, GV[FV++] = 255 & iV)
      }
      return GV[FV++] = kV, GV.set(VV, FV), FV += iV
    }

    function rG(VV, GV, FV) {
      if (mG.length > 0) {
        cG.setUint32(mG.position + VV, BG + FV - mG.position - VV), mG.stringsPosition = BG - VV;
        let kV = mG;
        mG = null, GV(kV[0]), GV(kV[1])
      }
    }

    function ZG(VV) {
      if (VV.Class) {
        if (!VV.pack && !VV.write) throw new Error("Extension has no pack or write function");
        if (VV.pack && !VV.type) throw new Error("Extension has no type (numeric code to identify the extension)");
        eG.unshift(VV.Class), RG.unshift(VV)
      }! function(VV) {
        VV.unpack ? YV[VV.type] = VV.unpack : YV[VV.type] = VV
      }(VV)
    }

    function WG(VV, GV) {
      return VV.isCompatible = VV => {
        let FV = !VV || (GV.lastNamedStructuresLength || 0) === VV.length;
        return FV || GV._mergeStructures(VV), FV
      }, VV
    }
    eG = [Date, Set, Error, RegExp, ArrayBuffer, Object.getPrototypeOf(Uint8Array.prototype).constructor, oV], RG = [{
      pack(VV, GV, FV) {
        let kV = VV.getTime() / 1e3;
        if ((this.useTimestamp32 || 0 === VV.getMilliseconds()) && kV >= 0 && kV < 4294967296) {
          let {
            target: VV,
            targetView: FV,
            position: iV
          } = GV(6);
          VV[iV++] = 214, VV[iV++] = 255, FV.setUint32(iV, kV)
        } else if (kV > 0 && kV < 4294967296) {
          let {
            target: FV,
            targetView: iV,
            position: lV
          } = GV(10);
          FV[lV++] = 215, FV[lV++] = 255, iV.setUint32(lV, 4e6 * VV.getMilliseconds() + (kV / 1e3 / 4294967296 | 0)), iV.setUint32(lV + 4, kV)
        } else if (isNaN(kV)) {
          if (this.onInvalidDate) return GV(0), FV(this.onInvalidDate());
          let {
            target: VV,
            targetView: kV,
            position: iV
          } = GV(3);
          VV[iV++] = 212, VV[iV++] = 255, VV[iV++] = 255
        } else {
          let {
            target: FV,
            targetView: iV,
            position: lV
          } = GV(15);
          FV[lV++] = 199, FV[lV++] = 12, FV[lV++] = 255, iV.setUint32(lV, 1e6 * VV.getMilliseconds()), iV.setBigInt64(lV + 4, BigInt(Math.floor(kV)))
        }
      }
    }, {
      pack(VV, GV, FV) {
        if (this.setAsEmptyObject) return GV(0), FV({});
        let kV = Array.from(VV),
          {
            target: iV,
            position: lV
          } = GV(this.moreTypes ? 3 : 0);
        this.moreTypes && (iV[lV++] = 212, iV[lV++] = 115, iV[lV++] = 0), FV(kV)
      }
    }, {
      pack(VV, GV, FV) {
        let {
          target: kV,
          position: iV
        } = GV(this.moreTypes ? 3 : 0);
        this.moreTypes && (kV[iV++] = 212, kV[iV++] = 101, kV[iV++] = 0), FV([VV.name, VV.message, VV.cause])
      }
    }, {
      pack(VV, GV, FV) {
        let {
          target: kV,
          position: iV
        } = GV(this.moreTypes ? 3 : 0);
        this.moreTypes && (kV[iV++] = 212, kV[iV++] = 120, kV[iV++] = 0), FV([VV.source, VV.flags])
      }
    }, {
      pack(VV, GV) {
        this.moreTypes ? JG(VV, 16, GV) : EG(oG ? Buffer.from(VV) : new Uint8Array(VV), GV)
      }
    }, {
      pack(VV, GV) {
        let FV = VV.constructor;
        FV !== tG && this.moreTypes ? JG(VV, FG.indexOf(FV.name), GV) : EG(VV, GV)
      }
    }, {
      pack(VV, GV) {
        let {
          target: FV,
          position: kV
        } = GV(1);
        FV[kV] = 193
      }
    }];
    let vG = new UG({
      useRecords: !1
    });
    const SG = vG.pack,
      PG = vG.pack,
      HG = UG,
      {
        NEVER: nG,
        ALWAYS: xG,
        DECIMAL_ROUND: sG,
        DECIMAL_FIT: NG
      } = LG,
      zG = 512,
      bG = 1024,
      hG = 2048;
    const QG = function(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!VV || "object" !== typeof VV) throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a promise");
        const FV = new pV(GV);
        let kV;
        const iV = VV => {
          let GV;
          kV && (VV = Buffer.concat([kV, VV]), kV = void 0);
          try {
            GV = FV.unpackMultiple(VV)
          } catch (iV) {
            if (!iV.incomplete) throw iV;
            kV = VV.slice(iV.lastPosition), GV = iV.values
          }
          return GV
        };
        return "function" === typeof VV[Symbol.iterator] ? function*() {
          for (const GV of VV) yield* iV(GV)
        }() : "function" === typeof VV[Symbol.asyncIterator] ? async function*() {
          for await (const GV of VV) yield* iV(GV)
        }(): void 0
      },
      VF = function(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (VV && "object" === typeof VV) {
          if ("function" === typeof VV[Symbol.iterator]) return function*(VV, GV) {
            const FV = new UG(GV);
            for (const kV of VV) yield FV.pack(kV)
          }(VV, GV);
          if ("function" === typeof VV.then || "function" === typeof VV[Symbol.asyncIterator]) return async function*(VV, GV) {
            const FV = new UG(GV);
            for await (const kV of VV) yield FV.pack(kV)
          }(VV, GV);
          throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a Promise")
        }
        throw new Error("first argument must be an Iterable, Async Iterable, or a Promise for an Async Iterable")
      },
      GF = !1,
      FF = !0
  },
  13423: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      $changes: () => RV,
      $childType: () => eV,
      $decoder: () => dV,
      $deleteByIndex: () => LV,
      $encoder: () => IV,
      $filter: () => XV,
      $getByIndex: () => MV,
      $numFields: () => cV,
      $refId: () => KV,
      $track: () => yV,
      $values: () => OV,
      ArraySchema: () => Fk,
      Callbacks: () => ki,
      ChangeTree: () => BF,
      CollectionSchema: () => lk,
      Decoder: () => Nk,
      Encoder: () => Hk,
      FieldBuilder: () => yk,
      MapSchema: () => ik,
      Metadata: () => sG,
      OPERATION: () => iV,
      Reflection: () => Qk,
      ReflectionField: () => bk,
      ReflectionType: () => hk,
      Root: () => Dk,
      Schema: () => Bk,
      SetSchema: () => fk,
      StateCallbackStrategy: () => Fi,
      StateView: () => uk,
      StreamSchema: () => Kk,
      TypeContext: () => WG,
      createPool: () => li,
      decode: () => wG,
      decodeKeyValueOperation: () => zF,
      decodeSchemaOperation: () => NF,
      defineCustomTypes: () => qG,
      defineTypes: () => ck,
      deprecated: () => Ak,
      dumpChanges: () => ak,
      encode: () => GG,
      encodeArray: () => rF,
      encodeIndexedEntry: () => EF,
      encodeKeyValueOperation: () => uF,
      encodeMapEntry: () => JF,
      encodeSchemaOperation: () => UF,
      oM: () => Rk,
      fullStateOnly: () => wk,
      getDecoderStateCallbacks: () => Vi,
      getEncodeDescriptor: () => VF,
      getRawChangesCallback: () => Gi,
      isBuilder: () => Ik,
      patchOnly: () => Yk,
      registerType: () => tG,
      schema: () => pk,
      t: () => Lk,
      type: () => Ok,
      unreliable: () => gk,
      view: () => ek
    });
    const kV = 255;
    var iV;

    function lV(VV) {
      Object.defineProperty(VV, Symbol.metadata, {
        value: void 0,
        writable: !0,
        configurable: !0,
        enumerable: !1
      })
    }! function(VV) {
      VV[VV.ADD = 128] = "ADD", VV[VV.REPLACE = 0] = "REPLACE", VV[VV.DELETE = 64] = "DELETE", VV[VV.DELETE_AND_MOVE = 96] = "DELETE_AND_MOVE", VV[VV.MOVE_AND_ADD = 160] = "MOVE_AND_ADD", VV[VV.DELETE_AND_ADD = 192] = "DELETE_AND_ADD", VV[VV.CLEAR = 10] = "CLEAR", VV[VV.REVERSE = 15] = "REVERSE", VV[VV.MOVE = 32] = "MOVE", VV[VV.DELETE_BY_REFID = 33] = "DELETE_BY_REFID", VV[VV.ADD_BY_REFID = 129] = "ADD_BY_REFID"
    }(iV || (iV = {})), Symbol.metadata ??= Symbol.for("Symbol.metadata");
    const fV = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : "undefined" !== typeof window ? window : {};
    if ("function" === typeof Symbol && "function" !== typeof Symbol.for) {
      const VV = "colyseus.symbolRegistry",
        GV = fV[VV] || (fV[VV] = Object.create(null));
      Symbol.for = function(VV) {
        return GV[VV] || (GV[VV] = Symbol(VV))
      }, Symbol.keyFor = function(VV) {
        for (const FV in GV)
          if (GV[FV] === VV) return FV
      }
    }
    const KV = Symbol.for("$refId"),
      yV = "~track",
      IV = "~encoder",
      dV = "~decoder",
      XV = "~filter",
      MV = "~getByIndex",
      LV = "~deleteByIndex",
      jV = "~resyncPrune",
      RV = Symbol.for("$changes"),
      eV = Symbol.for("$childType"),
      gV = Symbol.for("$proxyTarget"),
      YV = "~onEncodeEnd",
      wV = "~reset",
      oV = "~onDecodeEnd",
      OV = Symbol.for("$values"),
      tV = "~builder",
      qV = "~descriptors",
      AV = "~__encodeDescriptor",
      TV = "~encoders",
      cV = "~__numFields",
      pV = "~__refTypeFieldIndexes",
      aV = "~__viewFieldIndexes",
      BV = "$__fieldIndexesByViewTag",
      mV = "~__unreliableFieldIndexes",
      DV = "~__patchOnlyFieldIndexes",
      CV = "~__fullSyncSkipIndexes",
      UV = "~__fullStateOnlyFieldIndexes",
      JV = "~__streamFieldIndexes",
      EV = "~__streamPriorities";
    let uV;
    try {
      uV = new TextEncoder
    } catch (fi) {}
    const rV = new ArrayBuffer(8),
      ZV = new Int32Array(rV),
      WV = new Float32Array(rV),
      vV = new Float64Array(rV),
      SV = new BigInt64Array(rV),
      PV = "undefined" !== typeof Buffer && Buffer.byteLength ? Buffer.byteLength : function(VV, GV) {
        for (var FV = 0, kV = 0, iV = 0, lV = VV.length; iV < lV; iV++)(FV = VV.charCodeAt(iV)) < 128 ? kV += 1 : FV < 2048 ? kV += 2 : FV < 55296 || FV >= 57344 ? kV += 3 : (iV++, kV += 4);
        return kV
      };

    function HV(VV, GV, FV) {
      for (var kV = 0, iV = 0, lV = GV.length; iV < lV; iV++)(kV = GV.charCodeAt(iV)) < 128 ? VV[FV.offset++] = kV : kV < 2048 ? (VV[FV.offset] = 192 | kV >> 6, VV[FV.offset + 1] = 128 | 63 & kV, FV.offset += 2) : kV < 55296 || kV >= 57344 ? (VV[FV.offset] = 224 | kV >> 12, VV[FV.offset + 1] = 128 | kV >> 6 & 63, VV[FV.offset + 2] = 128 | 63 & kV, FV.offset += 3) : (iV++, kV = 65536 + ((1023 & kV) << 10 | 1023 & GV.charCodeAt(iV)), VV[FV.offset] = 240 | kV >> 18, VV[FV.offset + 1] = 128 | kV >> 12 & 63, VV[FV.offset + 2] = 128 | kV >> 6 & 63, VV[FV.offset + 3] = 128 | 63 & kV, FV.offset += 4)
    }

    function nV(VV, GV, FV) {
      VV[FV.offset++] = 255 & GV
    }

    function xV(VV, GV, FV) {
      VV[FV.offset++] = 255 & GV, VV[FV.offset++] = GV >> 8 & 255
    }

    function sV(VV, GV, FV) {
      VV[FV.offset++] = 255 & GV, VV[FV.offset++] = GV >> 8 & 255
    }

    function NV(VV, GV, FV) {
      VV[FV.offset++] = 255 & GV, VV[FV.offset++] = GV >> 8 & 255, VV[FV.offset++] = GV >> 16 & 255, VV[FV.offset++] = GV >> 24 & 255
    }

    function zV(VV, GV, FV) {
      const kV = GV >> 24,
        iV = GV >> 16,
        lV = GV >> 8,
        fV = GV;
      VV[FV.offset++] = 255 & fV, VV[FV.offset++] = 255 & lV, VV[FV.offset++] = 255 & iV, VV[FV.offset++] = 255 & kV
    }

    function bV(VV, GV, FV) {
      const kV = Math.floor(GV / Math.pow(2, 32));
      zV(VV, GV >>> 0, FV), zV(VV, kV, FV)
    }

    function hV(VV, GV, FV) {
      const kV = GV / Math.pow(2, 32) | 0;
      zV(VV, GV >>> 0, FV), zV(VV, kV, FV)
    }

    function QV(VV, GV, FV) {
      WV[0] = GV, NV(VV, ZV[0], FV)
    }

    function VG(VV, GV, FV) {
      vV[0] = GV, NV(VV, ZV[0], FV), NV(VV, ZV[1], FV)
    }
    const GG = {
        int8: nV,
        uint8: function(VV, GV, FV) {
          VV[FV.offset++] = 255 & GV
        },
        int16: xV,
        uint16: sV,
        int32: NV,
        uint32: zV,
        int64: bV,
        uint64: hV,
        bigint64: function(VV, GV, FV) {
          SV[0] = BigInt.asIntN(64, GV), NV(VV, ZV[0], FV), NV(VV, ZV[1], FV)
        },
        biguint64: function(VV, GV, FV) {
          SV[0] = BigInt.asIntN(64, GV), NV(VV, ZV[0], FV), NV(VV, ZV[1], FV)
        },
        float32: QV,
        float64: VG,
        boolean: function(VV, GV, FV) {
          VV[FV.offset++] = GV ? 1 : 0
        },
        string: function(VV, GV, FV) {
          GV || (GV = "");
          let kV = PV(GV, "utf8"),
            iV = 0;
          if (kV < 32) VV[FV.offset++] = 160 | kV, iV = 1;
          else if (kV < 256) VV[FV.offset++] = 217, VV[FV.offset++] = kV, iV = 2;
          else if (kV < 65536) VV[FV.offset++] = 218, sV(VV, kV, FV), iV = 3;
          else {
            if (!(kV < 4294967296)) throw new Error("String too long");
            VV[FV.offset++] = 219, zV(VV, kV, FV), iV = 5
          }
          return HV(VV, GV, FV), iV + kV
        },
        number: function VV(GV, FV, kV) {
          return isNaN(FV) ? VV(GV, 0, kV) : isFinite(FV) ? FV !== (0 | FV) ? Math.abs(FV) <= 34028235e31 && (WV[0] = FV, Math.abs(Math.abs(WV[0]) - Math.abs(FV)) < 1e-4) ? (GV[kV.offset++] = 202, QV(GV, FV, kV), 5) : (GV[kV.offset++] = 203, VG(GV, FV, kV), 9) : FV >= 0 ? FV < 128 ? (GV[kV.offset++] = 255 & FV, 1) : FV < 256 ? (GV[kV.offset++] = 204, GV[kV.offset++] = 255 & FV, 2) : FV < 65536 ? (GV[kV.offset++] = 205, sV(GV, FV, kV), 3) : FV < 4294967296 ? (GV[kV.offset++] = 206, zV(GV, FV, kV), 5) : (GV[kV.offset++] = 207, hV(GV, FV, kV), 9) : FV >= -32 ? (GV[kV.offset++] = 224 | FV + 32, 1) : FV >= -128 ? (GV[kV.offset++] = 208, nV(GV, FV, kV), 2) : FV >= -32768 ? (GV[kV.offset++] = 209, xV(GV, FV, kV), 3) : FV >= -2147483648 ? (GV[kV.offset++] = 210, NV(GV, FV, kV), 5) : (GV[kV.offset++] = 211, bV(GV, FV, kV), 9) : VV(GV, FV > 0 ? Number.MAX_SAFE_INTEGER : -Number.MAX_SAFE_INTEGER, kV)
        },
        utf8Write: HV,
        utf8Length: PV
      },
      FG = new ArrayBuffer(8),
      kG = new Int32Array(FG),
      iG = new Float32Array(FG),
      lG = new Float64Array(FG),
      fG = new BigUint64Array(FG),
      KG = new BigInt64Array(FG);

    function yG(VV, GV, FV) {
      FV > VV.length - GV.offset && (FV = VV.length - GV.offset);
      for (var kV = "", iV = 0, lV = GV.offset, fV = GV.offset + FV; lV < fV; lV++) {
        var KV = VV[lV];
        if (0 !== (128 & KV))
          if (192 !== (224 & KV))
            if (224 !== (240 & KV)) {
              if (240 !== (248 & KV)) {
                console.error("decode.utf8Read(): Invalid byte " + KV + " at offset " + lV + ". Skip to end of string: " + (GV.offset + FV));
                break
              }(iV = (7 & KV) << 18 | (63 & VV[++lV]) << 12 | (63 & VV[++lV]) << 6 | 63 & VV[++lV]) >= 65536 ? (iV -= 65536, kV += String.fromCharCode(55296 + (iV >>> 10), 56320 + (1023 & iV))) : kV += String.fromCharCode(iV)
            } else kV += String.fromCharCode((15 & KV) << 12 | (63 & VV[++lV]) << 6 | 63 & VV[++lV]);
        else kV += String.fromCharCode((31 & KV) << 6 | 63 & VV[++lV]);
        else kV += String.fromCharCode(KV)
      }
      return GV.offset += FV, kV
    }

    function IG(VV, GV) {
      return dG(VV, GV) << 24 >> 24
    }

    function dG(VV, GV) {
      return VV[GV.offset++]
    }

    function XG(VV, GV) {
      return MG(VV, GV) << 16 >> 16
    }

    function MG(VV, GV) {
      return VV[GV.offset++] | VV[GV.offset++] << 8
    }

    function LG(VV, GV) {
      return VV[GV.offset++] | VV[GV.offset++] << 8 | VV[GV.offset++] << 16 | VV[GV.offset++] << 24
    }

    function jG(VV, GV) {
      return LG(VV, GV) >>> 0
    }

    function RG(VV, GV) {
      return kG[0] = LG(VV, GV), iG[0]
    }

    function eG(VV, GV) {
      return kG[0] = LG(VV, GV), kG[1] = LG(VV, GV), lG[0]
    }

    function gG(VV, GV) {
      const FV = jG(VV, GV);
      return LG(VV, GV) * Math.pow(2, 32) + FV
    }

    function YG(VV, GV) {
      const FV = jG(VV, GV);
      return jG(VV, GV) * Math.pow(2, 32) + FV
    }
    const wG = {
        utf8Read: yG,
        int8: IG,
        uint8: dG,
        int16: XG,
        uint16: MG,
        int32: LG,
        uint32: jG,
        float32: RG,
        float64: eG,
        int64: gG,
        uint64: YG,
        bigint64: function(VV, GV) {
          return kG[0] = LG(VV, GV), kG[1] = LG(VV, GV), KG[0]
        },
        biguint64: function(VV, GV) {
          return kG[0] = LG(VV, GV), kG[1] = LG(VV, GV), fG[0]
        },
        boolean: function(VV, GV) {
          return dG(VV, GV) > 0
        },
        string: function(VV, GV) {
          const FV = VV[GV.offset++];
          let kV;
          return FV < 192 ? kV = 31 & FV : 217 === FV ? kV = dG(VV, GV) : 218 === FV ? kV = MG(VV, GV) : 219 === FV && (kV = jG(VV, GV)), yG(VV, GV, kV)
        },
        number: function(VV, GV) {
          const FV = VV[GV.offset++];
          return FV < 128 ? FV : 202 === FV ? RG(VV, GV) : 203 === FV ? eG(VV, GV) : 204 === FV ? dG(VV, GV) : 205 === FV ? MG(VV, GV) : 206 === FV ? jG(VV, GV) : 207 === FV ? YG(VV, GV) : 208 === FV ? IG(VV, GV) : 209 === FV ? XG(VV, GV) : 210 === FV ? LG(VV, GV) : 211 === FV ? gG(VV, GV) : FV > 223 ? -1 * (255 - FV + 1) : void 0
        },
        stringCheck: function(VV, GV) {
          const FV = VV[GV.offset];
          return FV < 192 && FV > 160 || 217 === FV || 218 === FV || 219 === FV
        }
      },
      oG = {},
      OG = new Map;

    function tG(VV, GV) {
      GV.constructor && (Object.prototype.hasOwnProperty.call(GV, "constructor") && null == GV.constructor[Symbol.metadata] && lV(GV.constructor), OG.set(GV.constructor, VV), oG[VV] = GV), GV.encode && (GG[VV] = GV.encode), GV.decode && (wG[VV] = GV.decode)
    }

    function qG(VV) {
      for (const GV in VV) tG(GV, VV[GV]);
      return VV => Ok(VV)
    }
    const AG = "ArraySchema does not support streaming \u2014 positional ops (splice / unshift / reverse) shift subsequent indexes, so holding ADDs back for a later tick under `maxPerTick` would desync the decoder. Use `t.stream(X)` (stable monotonic positions) or `t.map(X).stream()` (stable keys) instead.";

    function TG() {
      return {
        pendingByView: new Map,
        sentByView: new Map,
        broadcastPending: new Set,
        sentBroadcast: new Set,
        broadcastDeletes: new Set,
        maxPerTick: 32
      }
    }

    function cG(VV) {
      return VV._stream ??= TG()
    }

    function pG(VV, GV, FV) {
      0 === GV.activeViews.size && cG(VV).broadcastPending.add(FV)
    }

    function aG(VV, GV, FV, kV) {
      const lV = VV._stream;
      if (void 0 === lV) return !0;
      let fV = !1;
      return lV.broadcastPending.delete(kV) ? fV = !0 : lV.sentBroadcast.delete(kV) && lV.broadcastDeletes.add(kV), GV.forEachActiveView((VV => {
        const GV = lV.pendingByView.get(VV.id);
        if (GV?.has(kV)) return GV.delete(kV), void(fV = !0);
        const KV = lV.sentByView.get(VV.id);
        if (KV?.has(kV)) {
          KV.delete(kV);
          let GV = VV.changes.get(FV);
          void 0 === GV && (GV = new Map, VV.changes.set(FV, GV)), GV.set(kV, iV.DELETE)
        }
      })), fV
    }

    function BG(VV, GV) {
      const FV = VV._stream?.pendingByView;
      if (void 0 === FV) return !1;
      for (const [kV, iV] of FV)
        if (iV.size > 0 && void 0 !== GV.activeViews.get(kV)?.deref()) return !0;
      return !1
    }

    function mG(VV) {
      const GV = VV._stream;
      return void 0 !== GV && (GV.broadcastPending.size > 0 || GV.broadcastDeletes.size > 0)
    }

    function DG(VV, GV, FV) {
      const kV = cG(VV);
      let iV = kV.pendingByView.get(GV);
      void 0 === iV && (iV = new Set, kV.pendingByView.set(GV, iV)), iV.add(FV)
    }

    function CG(VV, GV) {
      const FV = VV._stream;
      void 0 !== FV && (FV.pendingByView.delete(GV), FV.sentByView.delete(GV), FV.priorityByView?.delete(GV))
    }
    const UG = {
      8: "uint8",
      16: "uint16",
      32: "uint32"
    };

    function JG(VV) {
      if (null == VV || "object" !== typeof VV) throw new Error("t.quantized(): options object with { min, max } is required.");
      const {
        min: GV,
        max: FV
      } = VV;
      if ("number" !== typeof GV || "number" !== typeof FV || !(FV > GV) || !Number.isFinite(GV) || !Number.isFinite(FV)) throw new Error(`t.quantized(): require finite min < max (got min=${GV}, max=${FV}).`);
      const kV = VV.bits ?? 16;
      if (8 !== kV && 16 !== kV && 32 !== kV) throw new Error(`t.quantized(): bits must be 8, 16 or 32 (got ${kV}).`);
      const iV = VV.mode ?? "clamp";
      if ("clamp" !== iV && "wrap" !== iV) throw new Error(`t.quantized(): mode must be "clamp" or "wrap" (got ${JSON.stringify(iV)}).`);
      const lV = "wrap" === iV,
        fV = Math.pow(2, kV);
      return {
        min: GV,
        max: FV,
        bits: kV,
        wrap: lV,
        wire: UG[kV],
        range: FV - GV,
        span: lV ? fV : GV === -FV ? fV - 2 : fV - 1
      }
    }

    function EG(VV) {
      return null !== VV && "object" === typeof VV && void 0 !== VV.quantized
    }

    function uG(VV, GV) {
      if (VV.wrap) {
        if (!Number.isFinite(GV)) return 0;
        const FV = VV.range;
        let kV = (GV - VV.min) % FV;
        kV < 0 && (kV += FV);
        const iV = VV.span;
        return Math.floor(kV / FV * iV + .5) % iV
      }
      if (GV !== GV) return 0;
      const FV = GV < VV.min ? VV.min : GV > VV.max ? VV.max : GV;
      return Math.floor((FV - VV.min) / VV.range * VV.span + .5)
    }

    function rG(VV, GV) {
      return VV.min + GV / VV.span * VV.range
    }

    function ZG(VV) {
      const GV = GG[VV.wire];
      return (FV, kV, iV) => GV(FV, uG(VV, kV), iV)
    }
    class WG {
      types = {};
      schemas = new Map;
      hasFilters = !1;
      static inheritedTypes = new WeakMap;
      static cachedContexts = new WeakMap;
      static register(VV) {
        const GV = Object.getPrototypeOf(VV);
        if (GV !== Bk) {
          let FV = WG.inheritedTypes.get(GV);
          FV || (FV = new Set, WG.inheritedTypes.set(GV, FV)), FV.add(VV)
        }
      }
      static cache(VV) {
        let GV = WG.cachedContexts.get(VV);
        return GV || (GV = new WG(VV), WG.cachedContexts.set(VV, GV)), GV
      }
      constructor(VV) {
        VV && this.discoverTypes(VV)
      }
      has(VV) {
        return this.schemas.has(VV)
      }
      get(VV) {
        return this.types[VV]
      }
      add(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.schemas.size;
        return !this.schemas.has(VV) && (this.types[GV] = VV, null == VV[Symbol.metadata] && sG.initialize(VV), this.schemas.set(VV, GV), !0)
      }
      getTypeId(VV) {
        return this.schemas.get(VV)
      }
      discoverTypes(VV) {
        if (!this.add(VV)) return;
        WG.inheritedTypes.get(VV)?.forEach((VV => {
          this.discoverTypes(VV)
        }));
        let GV = VV;
        for (;
          (GV = Object.getPrototypeOf(GV)) && GV !== Bk && GV !== Function.prototype;) this.discoverTypes(GV);
        const FV = VV[Symbol.metadata];
        (FV[aV] || FV[JV]) && (this.hasFilters = !0);
        for (const kV in FV) {
          const VV = FV[kV].type;
          if ("string" !== typeof VV && !EG(VV))
            if ("function" === typeof VV) this.discoverTypes(VV);
            else {
              const GV = Object.values(VV)[0];
              if ("string" === typeof GV) continue;
              this.discoverTypes(GV)
            }
        }
      }
      debug() {
        return `TypeContext ->\n\tSchema types: ${this.schemas.size}\n\thasFilters: ${this.hasFilters}`
      }
    }

    function vG(VV) {
      const GV = PG(VV);
      return GV ? {
        complexTypeKlass: oG[GV],
        childType: VV[GV]
      } : {
        complexTypeKlass: !1,
        childType: VV
      }
    }

    function SG(VV, GV) {
      const FV = HG(VV),
        kV = PG(FV),
        iV = kV && PG(FV[kV]);
      if (iV) throw new Error(`${GV?`${GV}: `:""}@colyseus/schema: nested collections are not supported ("${kV}" of "${iV}"). Collections can only hold primitive types or Schema classes, wrap the inner ${iV} in a Schema class.`);
      return FV
    }

    function PG(VV) {
      return "object" === typeof VV && null !== VV ? Object.keys(VV).find((VV => void 0 !== oG[VV])) : void 0
    }

    function HG(VV) {
      if ("object" !== typeof VV || null === VV) return VV;
      if (Array.isArray(VV)) return {
        array: HG(VV[0])
      };
      const GV = function(VV) {
        const GV = Object.keys(VV),
          FV = GV.filter((VV => /\d+/.test(VV)));
        if (FV.length > 0 && FV.length === GV.length / 2 && VV[VV[FV[0]]] == FV[0]) return "number";
        if (GV.length > 0 && GV.every((GV => VV[GV] === GV))) return "string"
      }(VV);
      if (GV) return GV;
      if (EG(VV)) return "string" === typeof VV.quantized.wire ? VV : {
        quantized: JG(VV.quantized)
      };
      if (void 0 !== VV.type) return HG(VV.type);
      const FV = PG(VV);
      return FV && (VV[FV] = HG(VV[FV])), VV
    }
    const nG = [pV, mV, DV, CV, UV, JV, TV];

    function xG(VV, GV, FV) {
      VV[GV] || Object.defineProperty(VV, GV, {
        value: [],
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), VV[GV].push(FV)
    }
    const sG = {
        addField(VV, GV, FV, kV, iV) {
          if (GV >= 63) throw new Error(`Can't define field '${FV}'.\nSchema instances may only have up to 63 fields.`);
          VV[GV] = Object.assign(VV[GV] || {}, {
            type: kV,
            index: GV,
            name: FV
          }), Object.defineProperty(VV, qV, {
            value: VV[qV] || {},
            enumerable: !1,
            configurable: !0
          }), VV[qV][FV] = iV || {
            value: void 0,
            writable: !0,
            enumerable: !0,
            configurable: !0
          }, Object.defineProperty(VV, cV, {
            value: GV,
            enumerable: !1,
            configurable: !0
          }), Object.defineProperty(VV, FV, {
            value: GV,
            enumerable: !1,
            configurable: !0
          }), "string" === typeof VV[GV].type || EG(VV[GV].type) || (void 0 === VV[pV] && Object.defineProperty(VV, pV, {
            value: [],
            enumerable: !1,
            configurable: !0
          }), VV[pV].push(GV));
          const lV = VV[GV].type;
          if (lV && "object" === typeof lV && void 0 !== lV.stream) {
            if (void 0 !== lV.array) throw new Error(AG);
            VV[GV].stream = !0, VV[JV] || Object.defineProperty(VV, JV, {
              value: [],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), VV[JV].includes(GV) || VV[JV].push(GV);
            const iV = kV?.priority;
            "function" === typeof iV && sG.setStreamPriority(VV, FV, iV)
          }
        },
        setTag(VV, GV, FV) {
          const kV = VV[GV];
          if (VV[kV].tag = FV, VV[aV] || (Object.defineProperty(VV, aV, {
              value: [],
              enumerable: !1,
              configurable: !0
            }), Object.defineProperty(VV, BV, {
              value: {},
              enumerable: !1,
              configurable: !0
            })), VV[aV].push(kV), FV < 0) VV[BV][FV] || (VV[BV][FV] = []), VV[BV][FV].push(kV);
          else
            for (let iV = FV; iV > 0; iV &= iV - 1) {
              const GV = iV & -iV;
              VV[BV][GV] || (VV[BV][GV] = []), VV[BV][GV].push(kV)
            }
        },
        setUnreliable(VV, GV) {
          const FV = VV[GV];
          if ("string" !== typeof VV[FV].type) throw new Error(`@unreliable cannot be applied to ref-type field "${GV}". For ref-type fields, mark each primitive sub-field with @unreliable instead. See README "Limitations and best practices".`);
          VV[FV].unreliable = !0, VV[mV] || Object.defineProperty(VV, mV, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), VV[mV].push(FV)
        },
        setPatchOnly(VV, GV) {
          const FV = VV[GV];
          if (VV[FV].fullStateOnly) throw new Error(`field "${GV}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          VV[FV].patchOnly = !0, xG(VV, DV, FV), xG(VV, CV, FV)
        },
        setDeprecated(VV, GV) {
          const FV = VV[GV];
          VV[FV].deprecated = !0, xG(VV, CV, FV), Object.defineProperty(VV, FV, {
            value: VV[FV],
            enumerable: !1,
            configurable: !0
          })
        },
        setFullStateOnly(VV, GV) {
          const FV = VV[GV];
          if (VV[FV].patchOnly) throw new Error(`field "${GV}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          VV[FV].fullStateOnly = !0, xG(VV, UV, FV)
        },
        setStream(VV, GV) {
          const FV = VV[GV];
          VV[FV].stream = !0, VV[JV] || Object.defineProperty(VV, JV, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), VV[JV].push(FV)
        },
        setStreamPriority(VV, GV, FV) {
          const kV = VV[GV];
          VV[EV] || Object.defineProperty(VV, EV, {
            value: {},
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), VV[EV][kV] = FV
        },
        getStreamPriority: (VV, GV) => VV?.[EV]?.[GV],
        defineField(VV, GV, FV, kV, iV) {
          const lV = SG(iV, `${VV.name}.${kV}`),
            {
              complexTypeKlass: fV,
              childType: KV
            } = vG(lV);
          sG.addField(GV, FV, kV, lV, qk(kV, FV, KV, fV)), GV[qV][kV] && Object.defineProperty(VV.prototype, kV, GV[qV][kV]), ("string" === typeof lV || EG(lV)) && (GV[TV] || Object.defineProperty(GV, TV, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), GV[TV][FV] = "string" === typeof lV ? GG[lV] : ZG(lV.quantized))
        },
        setFields(VV, GV) {
          const FV = VV.prototype.constructor;
          WG.register(FV);
          const kV = Object.getPrototypeOf(FV),
            iV = kV && kV[Symbol.metadata],
            lV = sG.initialize(FV);
          FV[yV] || (FV[yV] = Bk[yV]), FV[IV] || (FV[IV] = Bk[IV]), FV[dV] || (FV[dV] = Bk[dV]), FV.prototype.toJSON || (FV.prototype.toJSON = Bk.prototype.toJSON);
          let fV = lV[cV] ?? (iV && iV[cV]) ?? -1;
          fV++, lV[TV] || Object.defineProperty(lV, TV, {
            value: iV?.[TV] ? [...iV[TV]] : [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          });
          for (const KV in GV) {
            if (void 0 !== lV[KV]) throw new Error(`@colyseus/schema: Duplicate '${KV}' definition on '${FV.name||"(anonymous)"}'.`);
            sG.defineField(FV, lV, fV, KV, GV[KV]), fV++
          }
          return VV
        },
        isDeprecated: (VV, GV) => !0 === VV[GV].deprecated,
        initialize(VV) {
          const GV = Object.getPrototypeOf(VV),
            FV = GV[Symbol.metadata];
          let kV = VV[Symbol.metadata] ?? Object.create(null);
          if (GV !== Bk && kV === FV && (kV = Object.create(null), FV)) {
            Object.setPrototypeOf(kV, FV), Object.defineProperty(kV, cV, {
              value: FV[cV],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), void 0 !== FV[aV] && (Object.defineProperty(kV, aV, {
              value: [...FV[aV]],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), Object.defineProperty(kV, BV, {
              value: {
                ...FV[BV]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            }));
            for (const VV of nG) {
              const GV = FV[VV];
              void 0 !== GV && Object.defineProperty(kV, VV, {
                value: [...GV],
                enumerable: !1,
                configurable: !0,
                writable: !0
              })
            }
            Object.defineProperty(kV, qV, {
              value: {
                ...FV[qV]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            })
          }
          return Object.defineProperty(VV, Symbol.metadata, {
            value: kV,
            writable: !1,
            configurable: !0
          }), kV
        },
        isValidInstance: VV => VV.constructor[Symbol.metadata] && Object.prototype.hasOwnProperty.call(VV.constructor[Symbol.metadata], cV),
        getFields(VV) {
          const GV = VV[Symbol.metadata],
            FV = {};
          for (let kV = 0; kV <= GV[cV]; kV++) FV[GV[kV].name] = GV[kV].type;
          return FV
        },
        hasViewTagAtIndex: (VV, GV) => VV?.[aV]?.includes(GV),
        hasUnreliableAtIndex: (VV, GV) => VV?.[mV]?.includes(GV),
        hasPatchOnlyAtIndex: (VV, GV) => VV?.[DV]?.includes(GV),
        hasFullStateOnlyAtIndex: (VV, GV) => VV?.[UV]?.includes(GV),
        hasStreamAtIndex: (VV, GV) => VV?.[JV]?.includes(GV)
      },
      NG = (VV, GV, FV) => VV(GV, FV);
    class zG {
      dirtyLow = 0;
      dirtyHigh = 0;
      ops;
      constructor(VV) {
        this.ops = new Uint8Array(Math.max(VV + 1, 1))
      }
      record(VV, GV) {
        const FV = this.ops[VV];
        0 === FV ? this.ops[VV] = GV : (FV === iV.DELETE || FV === iV.ADD && GV === iV.DELETE_AND_ADD) && (this.ops[VV] = iV.DELETE_AND_ADD), VV < 32 ? this.dirtyLow |= 1 << VV : this.dirtyHigh |= 1 << VV - 32
      }
      recordDelete(VV, GV) {
        this.ops[VV] = GV, VV < 32 ? this.dirtyLow |= 1 << VV : this.dirtyHigh |= 1 << VV - 32
      }
      recordRaw(VV, GV) {
        this.record(VV, GV)
      }
      operationAt(VV) {
        const GV = this.ops[VV];
        return 0 === GV ? void 0 : GV
      }
      setOperationAt(VV, GV) {
        this.ops[VV] = GV
      }
      forEach(VV) {
        this.forEachWithCtx(VV, NG)
      }
      forEachWithCtx(VV, GV) {
        let FV = this.dirtyLow,
          kV = this.dirtyHigh;
        const iV = this.ops;
        for (; 0 !== FV;) {
          const kV = FV & -FV,
            lV = 31 - Math.clz32(kV);
          FV ^= kV, GV(VV, lV, iV[lV])
        }
        for (; 0 !== kV;) {
          const FV = kV & -kV,
            lV = 31 - Math.clz32(FV) + 32;
          kV ^= FV, GV(VV, lV, iV[lV])
        }
      }
      size() {
        return hG(this.dirtyLow) + hG(this.dirtyHigh)
      }
      has() {
        return 0 !== (this.dirtyLow | this.dirtyHigh)
      }
      reset() {
        this.dirtyLow = 0, this.dirtyHigh = 0, this.ops.fill(0)
      }
    }
    class bG {
      bC = new Map;
      pureOps = [];
      record(VV, GV) {
        const FV = this.bC.get(VV);
        void 0 === FV ? this.bC.set(VV, GV) : (FV === iV.DELETE || FV === iV.ADD && GV === iV.DELETE_AND_ADD) && this.bC.set(VV, iV.DELETE_AND_ADD)
      }
      recordDelete(VV, GV) {
        this.bC.set(VV, GV)
      }
      recordRaw(VV, GV) {
        this.bC.set(VV, GV)
      }
      recordPure(VV) {
        this.pureOps.push([this.bC.size, VV])
      }
      operationAt(VV) {
        return this.bC.get(VV)
      }
      setOperationAt(VV, GV) {
        this.bC.has(VV) && this.bC.set(VV, GV)
      }
      forEach(VV) {
        this.forEachWithCtx(VV, NG)
      }
      forEachWithCtx(VV, GV) {
        const FV = this.pureOps;
        if (FV.length > 0) {
          let kV = 0,
            iV = 0;
          for (const [lV, fV] of this.bC) {
            for (; kV < FV.length && FV[kV][0] <= iV;) {
              const iV = FV[kV++][1];
              GV(VV, -iV, iV)
            }
            GV(VV, lV, fV), iV++
          }
          for (; kV < FV.length;) {
            const iV = FV[kV++][1];
            GV(VV, -iV, iV)
          }
        } else
          for (const [kV, iV] of this.bC) GV(VV, kV, iV)
      }
      size() {
        return this.bC.size + this.pureOps.length
      }
      has() {
        return this.bC.size > 0 || this.pureOps.length > 0
      }
      reset() {
        this.bC.clear(), this.pureOps.length = 0
      }
      shift(VV) {
        const GV = new Map;
        for (const [FV, kV] of this.bC) GV.set(FV + VV, kV);
        this.bC = GV
      }
    }

    function hG(VV) {
      return 16843009 * ((VV = (858993459 & (VV -= VV >>> 1 & 1431655765)) + (VV >>> 2 & 858993459)) + (VV >>> 4) & 252645135) >>> 24
    }

    function QG(VV) {
      if (void 0 === VV) return 0;
      let GV = 0;
      for (let FV = 0, kV = VV.length; FV < kV; FV++) {
        const kV = VV[FV];
        kV < 32 && (GV |= 1 << kV)
      }
      return GV
    }

    function VF(VV) {
      const GV = VV.constructor;
      if (Object.prototype.hasOwnProperty.call(GV, AV)) return GV[AV];
      const FV = GV[Symbol.metadata],
        kV = sG.isValidInstance(VV),
        iV = (FV?.[aV]?.length ?? 0) > 0,
        lV = function(VV) {
          const GV = [],
            FV = [],
            kV = [],
            iV = [],
            lV = VV?.[cV];
          if (void 0 === lV) return {
            names: GV,
            types: FV,
            tags: kV,
            encoders: iV
          };
          const fV = VV[TV];
          for (let KV = 0; KV <= lV; KV++) {
            const lV = VV[KV];
            void 0 !== lV ? (GV[KV] = lV.name, FV[KV] = lV.type, kV[KV] = lV.tag, iV[KV] = fV?.[KV]) : (GV[KV] = void 0, FV[KV] = void 0, kV[KV] = void 0, iV[KV] = void 0)
          }
          return {
            names: GV,
            types: FV,
            tags: kV,
            encoders: iV
          }
        }(FV),
        fV = kV && !iV ? void 0 : GV[XV],
        KV = {
          encoder: GV[IV],
          filter: fV,
          metadata: FV,
          isSchema: kV,
          filterBitmask: kV ? QG(FV?.[aV]) : 0,
          hasAnyFullStateOnly: (FV?.[UV]?.length ?? 0) > 0,
          hasAnyUnreliable: (FV?.[mV]?.length ?? 0) > 0,
          hasAnyStream: (FV?.[JV]?.length ?? 0) > 0,
          hasAnyView: iV,
          fullStateOnlyBitmask: QG(FV?.[UV]),
          unreliableBitmask: QG(FV?.[mV]),
          streamBitmask: QG(FV?.[JV]),
          names: lV.names,
          types: lV.types,
          tags: lV.tags,
          encoders: lV.encoders
        };
      return Object.defineProperty(GV, AV, {
        value: KV,
        enumerable: !1,
        writable: !0,
        configurable: !0
      }), KV
    }

    function GF(VV, GV) {
      if (void 0 !== VV.parentRef && GV(VV.parentRef, VV._parentIndex)) return !0;
      for (let FV = VV.extraParents; void 0 !== FV; FV = FV.next)
        if (GV(FV.ref, FV.index)) return !0;
      return !1
    }
    const FF = (VV, GV) => {
        VV.isFieldUnreliable(GV) ? VV.ensureUnreliableRecorder().record(GV, iV.ADD) : VV.record(GV, iV.ADD)
      },
      kF = (VV, GV) => VV(GV);

    function iF(VV, GV, FV) {
      const kV = VV.refTarget;
      if (void 0 !== kV[eV]) {
        if (VV.isPatchOnly) return;
        if (Array.isArray(kV.items)) {
          const VV = kV.items;
          for (let kV = 0, iV = VV.length; kV < iV; kV++) void 0 !== VV[kV] && FV(GV, kV)
        } else if (void 0 !== kV.journal)
          for (const [VV, iV] of kV.journal.keyByIndex) kV.$items.has(iV) && FV(GV, VV);
        else if (void 0 !== kV.$items)
          for (const VV of kV.$items.keys()) FV(GV, VV)
      } else {
        const iV = VV.metadata;
        if (!iV) return;
        const lV = iV[cV] ?? -1,
          fV = iV[CV],
          KV = VV.encDescriptor.names;
        for (let VV = 0; VV <= lV; VV++) {
          const iV = KV[VV];
          if (void 0 === iV) continue;
          if (fV && fV.includes(VV)) continue;
          const lV = kV[iV];
          void 0 !== lV && null !== lV && FV(GV, VV)
        }
      }
    }

    function lF(VV, GV, FV, kV) {
      ! function(VV, GV, FV) {
        if (!GV) return;
        const kV = GV[RV],
          iV = !kV._isSchema;
        let lV;
        iV ? (GV = kV.parent, FV = kV.parentIndex, lV = GV?.[RV].metadata) : lV = kV.metadata;
        const fV = (lV?.[DV]?.includes(FV) ? AF : 0) | (lV?.[UV]?.includes(FV) ? TF : 0),
          KV = kV.flags & aF | fV,
          yV = VV.flags;
        VV.flags = yV | KV;
        KV & ~yV & TF && (VV.reset(), VV.unreliableRecorder?.reset());
        const IV = VV.root?.types;
        if (!IV?.hasFilters) return;
        const dV = lV?.[aV]?.includes(FV) ?? !1,
          XV = lV?.[JV]?.includes(FV) ?? !1,
          MV = kV.isFiltered || dV || XV;
        if (VV.isFiltered = MV, XV && !iV) {
          VV.isStreamCollection = !0;
          const GV = cG(VV.ref);
          if (void 0 === GV.priority) {
            const VV = sG.getStreamPriority(lV, FV);
            void 0 !== VV && (GV.priority = VV)
          }
          VV.root?.registerStream(VV.ref)
        }
        if (MV) {
          const GV = KF(VV);
          VV.isVisibilitySharedWithParent = kV.isFiltered && GV && !XV && (!dV || iV && lV[FV].tag !== jk)
        }
      }(VV, GV, FV), VV.isFullStateOnly || (VV.has() && VV.root?.enqueueChangeTree(VV), VV.unreliableRecorder?.has() && VV.root?.enqueueUnreliable(VV), VV.has() || VV.unreliableRecorder?.has() || VV.root?.enqueueChangeTree(VV))
    }

    function fF(VV) {
      const GV = VV.pendingFilterRefresh;
      for (let FV = 0; FV < GV.length; FV++) {
        const VV = GV[FV];
        0 !== (VV.flags & pF) && yF(VV)
      }
      GV.length = 0
    }

    function KF(VV) {
      return VV._isSchema || "string" !== typeof VV.refTarget[eV]
    }

    function yF(VV) {
      VV.flags &= ~pF;
      const GV = VV.root;
      if (void 0 === GV || void 0 === VV.parentRef) return;
      const FV = KF(VV);
      let kV = LF(VV, VV.parentRef, VV._parentIndex, FV);
      for (let lV = VV.extraParents; void 0 !== lV && kV !== MF; lV = lV.next) kV |= LF(VV, lV.ref, lV.index, FV);
      if (0 === kV) return;
      VV.isVisibilitySharedWithParent = 0 !== (kV & XF);
      const iV = 0 === (kV & dF);
      iV !== VV.isFiltered && (VV.isFiltered = iV, iV || VV.isFullStateOnly || (VV.forEachLiveWithCtx(VV, FF), VV.has() && GV.enqueueChangeTree(VV), VV.unreliableRecorder?.has() && GV.enqueueUnreliable(VV)), VV.forEachChildWithCtx(VV, jF))
    }
    const IF = 1,
      dF = 2,
      XF = 4,
      MF = IF | dF | XF;

    function LF(VV, GV, FV, kV) {
      const iV = GV[RV];
      if (iV.root !== VV.root || ! function(VV, GV, FV) {
          const kV = GV.refTarget;
          if (GV.isArray) {
            const GV = kV.items,
              iV = GV[FV];
            if (void 0 !== iV && iV[RV] === VV) return !0;
            for (let FV = 0, kV = GV.length; FV < kV; FV++) {
              const kV = GV[FV];
              if (void 0 !== kV && kV[RV] === VV) return !0
            }
            return !1
          }
          const iV = GV.getValue(FV);
          return void 0 !== iV && iV[RV] === VV
        }(VV, iV, FV)) return 0;
      iV.flags & pF && yF(iV);
      let lV = IF;
      if (iV._isSchema) {
        void 0 !== iV.encDescriptor.tags[FV] || iV.isFieldStream(FV) || (iV.isFiltered ? kV && (lV |= XF) : lV |= dF)
      } else if (iV.isFiltered) {
        if (kV && !iV.isStreamCollection) {
          const VV = iV.parent?.[RV];
          (VV?._isSchema ? VV.encDescriptor.tags[iV.parentIndex] : void 0) !== jk && (lV |= XF)
        }
      } else lV |= dF;
      return lV
    }
    const jF = (VV, GV, FV) => {
      yF(GV)
    };

    function RF(VV, GV, FV, kV) {
      if (VV.addParent(GV, kV), !FV) return;
      const iV = FV.add(VV);
      FV !== VV.root && (VV.root = FV, lF(VV, GV, kV));
      const lV = GV?.[RV];
      if (void 0 !== lV && void 0 !== lV.subscribedViews && void 0 !== GV[eV] && function(VV, GV, FV, kV) {
          const iV = VV.subscribedViews;
          if (void 0 === iV) return;
          const lV = VV.isStreamCollection,
            fV = lV ? VV.ref : void 0,
            KV = lV ? void 0 : FV[RV];
          for (let yV = 0, IV = iV.length; yV < IV; yV++) {
            let VV = iV[yV];
            for (; 0 !== VV;) {
              const FV = VV & -VV;
              VV ^= FV;
              const IV = 32 * yV + (31 - Math.clz32(FV)),
                dV = kV.activeViews.get(IV),
                XV = dV?.deref();
              void 0 !== XV ? lV ? DG(fV, IV, GV) : void 0 !== KV && XV.markVisible(KV) : iV[yV] &= ~FV
            }
          }
        }(lV, kV, VV.ref, FV), iV) {
        let GV = wF[oF];
        void 0 === GV && (GV = {
          parentRef: void 0,
          root: void 0
        }, wF[oF] = GV), GV.parentRef = VV.ref, GV.root = FV, oF++, gF(VV, GV, OF), oF--
      }
    }

    function eF(VV, GV, FV) {
      VV(GV, FV)
    }

    function gF(VV, GV, FV) {
      const kV = VV.refTarget;
      if (kV[eV]) {
        if ("string" !== typeof kV[eV]) {
          const VV = kV.items;
          if (void 0 !== VV)
            for (let kV = 0, iV = VV.length; kV < iV; kV++) {
              const iV = VV[kV];
              iV && FV(GV, iV[RV], kV)
            } else {
              const VV = kV.$items,
                iV = kV._collectionIndexes;
              for (const kV of VV.keys()) {
                const lV = VV.get(kV);
                lV && FV(GV, lV[RV], iV?.[kV] ?? kV)
              }
            }
        }
      } else {
        const iV = VV.metadata,
          lV = iV?.[pV];
        if (!lV) return;
        const fV = VV.encDescriptor.names;
        for (let VV = 0, KV = lV.length; VV < KV; VV++) {
          const iV = lV[VV],
            KV = kV[fV[iV]];
          KV && FV(GV, KV[RV], iV)
        }
      }
    }

    function YF(VV, GV, FV) {
      GV.root !== VV ? GV.setRoot(VV) : VV.add(GV)
    }
    const wF = [];
    let oF = 0;

    function OF(VV, GV, FV) {
      if (GV.root === VV.root) return VV.root.add(GV), void VV.root.moveNextToParent(GV);
      GV.setParent(VV.parentRef, VV.root, FV)
    }

    function tF(VV, GV, FV) {
      const kV = (3 & FV) << 3;
      return FV < 4 ? VV >>> kV & 255 : GV >>> kV & 255
    }
    const qF = (VV, GV, FV) => VV(GV, FV);
    const AF = 16,
      TF = 32,
      cF = 128,
      pF = 256,
      aF = AF | TF;
    class BF {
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
      set isFiltered(VV) {
        this.flags = VV ? 1 | this.flags : -2 & this.flags
      }
      get isVisibilitySharedWithParent() {
        return 0 !== (2 & this.flags)
      }
      set isVisibilitySharedWithParent(VV) {
        this.flags = VV ? 2 | this.flags : -3 & this.flags
      }
      get isNew() {
        return 0 !== (4 & this.flags)
      }
      set isNew(VV) {
        this.flags = VV ? 4 | this.flags : -5 & this.flags
      }
      get isUnreliable() {
        return 0 !== (8 & this.flags)
      }
      set isUnreliable(VV) {
        this.flags = VV ? 8 | this.flags : -9 & this.flags
      }
      get isPatchOnly() {
        return 0 !== (this.flags & AF)
      }
      set isPatchOnly(VV) {
        this.flags = VV ? this.flags | AF : this.flags & ~AF
      }
      get isFullStateOnly() {
        return 0 !== (this.flags & TF)
      }
      set isFullStateOnly(VV) {
        this.flags = VV ? this.flags | TF : this.flags & ~TF
      }
      get isStreamCollection() {
        return 0 !== (64 & this.flags)
      }
      set isStreamCollection(VV) {
        this.flags = VV ? 64 | this.flags : -65 & this.flags
      }
      get needsRestage() {
        return 0 !== (this.flags & cF)
      }
      set needsRestage(VV) {
        this.flags = VV ? this.flags | cF : -129 & this.flags
      }
      get hasFilteredFields() {
        return this.isFiltered || this.encDescriptor.hasAnyView
      }
      ensureUnreliableRecorder() {
        return void 0 === this.unreliableRecorder && (this.unreliableRecorder = this._isSchema ? new zG(this.metadata?.[cV] ?? 0) : new bG), this.unreliableRecorder
      }
      isFieldUnreliable(VV) {
        const GV = this.encDescriptor;
        return !!GV.hasAnyUnreliable && (VV < 32 ? 0 !== (GV.unreliableBitmask & 1 << VV) : sG.hasUnreliableAtIndex(this.metadata, VV))
      }
      isFieldFullStateOnly(VV) {
        if (this.isFullStateOnly) return !0;
        const GV = this.encDescriptor;
        return !!GV.hasAnyFullStateOnly && (VV < 32 ? 0 !== (GV.fullStateOnlyBitmask & 1 << VV) : sG.hasFullStateOnlyAtIndex(this.metadata, VV))
      }
      isFieldStream(VV) {
        const GV = this.encDescriptor;
        return !!GV.hasAnyStream && (VV < 32 ? 0 !== (GV.streamBitmask & 1 << VV) : sG.hasStreamAtIndex(this.metadata, VV))
      }
      constructor(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VV;
        this.ref = VV, this.refTarget = GV;
        const FV = VF(VV);
        this.encDescriptor = FV, this.metadata = FV.metadata;
        const kV = FV.isSchema;
        if (this._isSchema = kV, this.ops = void 0, this.collDirty = void 0, this.collPureOps = void 0, kV) {
          const VV = this.metadata?.[cV] ?? 0;
          VV > 7 && (this.ops = new Uint8Array(VV + 1))
        } else this.collDirty = new Map
      }
      _opAt(VV) {
        const GV = this.ops;
        if (void 0 !== GV) return GV[VV];
        const FV = (3 & VV) << 3;
        return VV < 4 ? this.opsLow >>> FV & 255 : this.opsHigh >>> FV & 255
      }
      _opPut(VV, GV) {
        const FV = this.ops;
        if (void 0 !== FV) return void(FV[VV] = GV);
        const kV = (3 & VV) << 3,
          iV = ~(255 << kV);
        VV < 4 ? this.opsLow = this.opsLow & iV | GV << kV : this.opsHigh = this.opsHigh & iV | GV << kV
      }
      _markDirty(VV) {
        VV < 32 ? this.dirtyLow |= 1 << VV : this.dirtyHigh |= 1 << VV - 32
      }
      record(VV, GV) {
        if (this._isSchema) {
          const FV = this._opAt(VV);
          0 === FV ? this._opPut(VV, GV) : (FV === iV.DELETE || FV === iV.ADD && GV === iV.DELETE_AND_ADD) && this._opPut(VV, iV.DELETE_AND_ADD), this._markDirty(VV)
        } else {
          const FV = this.collDirty,
            kV = FV.get(VV);
          let lV;
          lV = void 0 === kV ? GV : kV === iV.DELETE || kV === iV.ADD && GV === iV.DELETE_AND_ADD ? iV.DELETE_AND_ADD : kV, FV.set(VV, lV)
        }
      }
      recordDelete(VV, GV) {
        this._isSchema ? (this._opPut(VV, GV), this._markDirty(VV)) : this.collDirty.set(VV, GV)
      }
      recordRaw(VV, GV) {
        this._isSchema ? (this._opPut(VV, GV), this._markDirty(VV)) : this.collDirty.set(VV, GV)
      }
      recordPure(VV) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): pure operations are not supported");
        (this.collPureOps ??= []).push([this.collDirty.size, VV])
      }
      operationAt(VV) {
        if (this._isSchema) {
          const GV = this._opAt(VV);
          return 0 === GV ? void 0 : GV
        }
        return this.collDirty.get(VV)
      }
      setOperationAt(VV, GV) {
        if (this._isSchema) this._opPut(VV, GV);
        else {
          const FV = this.collDirty;
          FV.has(VV) && FV.set(VV, GV)
        }
      }
      forEach(VV) {
        this.forEachWithCtx(VV, qF)
      }
      forEachWithCtx(VV, GV) {
        if (this._isSchema) {
          let FV = this.dirtyLow,
            kV = this.dirtyHigh;
          const iV = this.ops;
          if (void 0 !== iV) {
            for (; 0 !== FV;) {
              const kV = FV & -FV,
                lV = 31 - Math.clz32(kV);
              FV ^= kV, GV(VV, lV, iV[lV])
            }
            for (; 0 !== kV;) {
              const FV = kV & -kV,
                lV = 31 - Math.clz32(FV) + 32;
              kV ^= FV, GV(VV, lV, iV[lV])
            }
          } else {
            const kV = this.opsLow,
              iV = this.opsHigh;
            for (; 0 !== FV;) {
              const lV = FV & -FV,
                fV = 31 - Math.clz32(lV);
              FV ^= lV, GV(VV, fV, tF(kV, iV, fV))
            }
          }
          return
        }
        const FV = this.collDirty,
          kV = this.collPureOps;
        if (void 0 !== kV && kV.length > 0) {
          let iV = 0,
            lV = 0;
          for (const [fV, KV] of FV) {
            for (; iV < kV.length && kV[iV][0] <= lV;) {
              const FV = kV[iV++][1];
              GV(VV, -FV, FV)
            }
            GV(VV, fV, KV), lV++
          }
          for (; iV < kV.length;) {
            const FV = kV[iV++][1];
            GV(VV, -FV, FV)
          }
        } else
          for (const [iV, lV] of FV) GV(VV, iV, lV)
      }
      size() {
        return this._isSchema ? hG(this.dirtyLow) + hG(this.dirtyHigh) : this.collDirty.size + (this.collPureOps?.length ?? 0)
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
      insertAt(VV, GV) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): insertAt is not supported");
        const FV = this.collDirty,
          kV = new Map,
          lV = !this.paused && !this.isFullStateOnly;
        if (VV > 0)
          for (const [iV, fV] of FV) iV < VV && kV.set(iV, fV);
        if (lV)
          for (let fV = 0; fV < GV; fV++) kV.set(VV + fV, iV.ADD);
        for (const [iV, fV] of FV) iV >= VV && kV.set(iV + GV, fV);
        this.collDirty = kV, lV && this.root?.enqueueChangeTree(this)
      }
      removeAt(VV, GV) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): removeAt is not supported");
        const FV = this.collDirty,
          kV = VV + GV;
        let iV = !1;
        for (const fV of FV.keys())
          if (fV >= kV) {
            iV = !0;
            break
          } if (!iV) {
          for (let GV = VV; GV < kV; GV++) FV.delete(GV);
          return
        }
        const lV = new Map;
        for (const [fV, KV] of FV) fV < VV ? lV.set(fV, KV) : fV >= kV && lV.set(fV - GV, KV);
        this.collDirty = lV
      }
      unshift(VV) {
        this.insertAt(0, VV)
      }
      setRoot(VV) {
        ! function(VV, GV) {
          VV.root = GV;
          const FV = GV.add(VV);
          lF(VV, VV.parent, VV.parentIndex), FV && gF(VV, GV, YF)
        }(this, VV)
      }
      setParent(VV, GV, FV) {
        RF(this, VV, GV, FV)
      }
      forEachChild(VV) {
        gF(this, VV, eF)
      }
      forEachChildWithCtx(VV, GV) {
        gF(this, VV, GV)
      }
      forEachLive(VV) {
        iF(this, VV, kF)
      }
      forEachLiveWithCtx(VV, GV) {
        iF(this, VV, GV)
      }
      operation(VV) {
        this.paused || this.isFullStateOnly || (this.recordPure(VV), this.root?.enqueueChangeTree(this))
      }
      _routeAndRecord(VV, GV, FV) {
        if (!this.paused && !this.isFieldFullStateOnly(VV)) {
          if (this.isFieldUnreliable(VV) && !this.isNew) {
            const kV = this.ensureUnreliableRecorder();
            return FV ? kV.recordRaw(VV, GV) : kV.record(VV, GV), void this.root?.enqueueUnreliable(this)
          }
          FV ? this.recordRaw(VV, GV) : this.record(VV, GV), this.root?.enqueueChangeTree(this)
        }
      }
      change(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : iV.ADD;
        this._routeAndRecord(VV, GV, !1)
      }
      indexedOperation(VV, GV) {
        this._routeAndRecord(VV, GV, !0)
      }
      getChange(VV) {
        return this.operationAt(VV)
      }
      pause() {
        this.paused = !0
      }
      resume() {
        this.paused = !1
      }
      untracked(VV) {
        const GV = this.paused;
        this.paused = !0;
        try {
          return VV()
        } finally {
          this.paused = GV
        }
      }
      markDirty(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : iV.ADD;
        const FV = this.paused;
        this.paused = !1;
        try {
          this.change(VV, GV)
        } finally {
          this.paused = FV
        }
      }
      getValue(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.refTarget[MV](VV, GV)
      }
      delete(VV, GV) {
        if (void 0 === VV) {
          try {
            throw new Error(`@colyseus/schema ${this.ref.constructor.name}: trying to delete non-existing index '${VV}'`)
          } catch (fi) {
            console.warn(fi)
          }
          return
        }
        if (this.paused || this.isFieldFullStateOnly(VV)) return this.getValue(VV);
        const FV = this.isFieldUnreliable(VV) && !this.isNew;
        FV ? this.ensureUnreliableRecorder().recordDelete(VV, GV ?? iV.DELETE) : this.recordDelete(VV, GV ?? iV.DELETE);
        const kV = this.getValue(VV);
        return kV && kV[RV] && this.root?.remove(kV[RV]), FV ? this.root?.enqueueUnreliable(this) : this.root?.enqueueChangeTree(this), kV
      }
      endEncode() {
        this.reset(), this.changesNode = void 0, this._isSchema || this.refTarget[YV]?.(), this.isNew = !1
      }
      endEncodeUnreliable() {
        this.unreliableRecorder?.reset(), this.unreliableChangesNode = void 0, this._isSchema || this.refTarget[YV]?.()
      }
      discard() {
        this._isSchema || this.refTarget[YV]?.(), this.reset(), this.unreliableRecorder?.reset()
      }
      discardAll() {
        const VV = VV => {
          if (VV < 0) return;
          const GV = this.getValue(VV);
          GV && GV[RV] && GV[RV].discardAll()
        };
        this.forEach(VV), this.unreliableRecorder?.forEach(VV), this.discard()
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
      addParent(VV, GV) {
        ! function(VV, GV, FV) {
          if (VV.parentRef) {
            if (VV.parentRef[RV] === GV[RV]) return void(VV._parentIndex = FV);
            if (GF(VV, ((VV, FV) => VV[RV] === GV[RV]))) return void(VV._parentIndex = FV)
          }
          void 0 === VV.parentRef ? (VV.parentRef = GV, VV._parentIndex = FV) : (VV.extraParents = {
            ref: VV.parentRef,
            index: VV._parentIndex,
            next: VV.extraParents
          }, VV.parentRef = GV, VV._parentIndex = FV)
        }(this, VV, GV)
      }
      setParentIndex(VV, GV) {
        ! function(VV, GV, FV) {
          if (void 0 !== VV.extraParents)
            if (VV.parentRef[RV] !== GV[RV]) {
              for (let kV = VV.extraParents; void 0 !== kV; kV = kV.next)
                if (kV.ref[RV] === GV[RV]) return void(kV.index = FV)
            } else VV._parentIndex = FV;
          else VV._parentIndex = FV
        }(this, VV, GV)
      }
      removeParent() {
        return function(VV, GV) {
          if (VV.parentRef && VV.parentRef[RV] === GV[RV]) return VV.extraParents ? (VV.parentRef = VV.extraParents.ref, VV._parentIndex = VV.extraParents.index, VV.extraParents = VV.extraParents.next) : (VV.parentRef = void 0, VV._parentIndex = void 0), !0;
          let FV = VV.extraParents,
            kV = null;
          for (; FV;) {
            if (FV.ref[RV] === GV[RV]) return kV ? kV.next = FV.next : VV.extraParents = FV.next, !0;
            kV = FV, FV = FV.next
          }
          return void 0 === VV.parentRef
        }(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.parent)
      }
      findParent(VV) {
        return function(VV, GV) {
          if (void 0 !== VV.parentRef && GV(VV.parentRef, VV._parentIndex)) return {
            ref: VV.parentRef,
            index: VV._parentIndex
          };
          for (let FV = VV.extraParents; void 0 !== FV; FV = FV.next)
            if (GV(FV.ref, FV.index)) return {
              ref: FV.ref,
              index: FV.index
            }
        }(this, VV)
      }
      hasParent(VV) {
        return GF(this, VV)
      }
      indexInParent(VV) {
        return function(VV, GV) {
          if (VV.parentRef && VV.parentRef[RV] === GV[RV]) return VV._parentIndex;
          for (let FV = VV.extraParents; void 0 !== FV; FV = FV.next)
            if (FV.ref[RV] === GV[RV]) return FV.index
        }(this, VV)
      }
      getAllParents() {
        return function(VV) {
          const GV = [];
          VV.parentRef && GV.push({
            ref: VV.parentRef,
            index: VV._parentIndex
          });
          let FV = VV.extraParents;
          for (; FV;) GV.push({
            ref: FV.ref,
            index: FV.index
          }), FV = FV.next;
          return GV
        }(this)
      }
    }
    class mF {
      ref;
      root = void 0;
      parentRef = void 0;
      paused = !1;
      isNew = !1;
      flags = 0;
      constructor(VV) {
        this.ref = VV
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
      untracked(VV) {
        return VV()
      }
      markDirty() {}
      forEachChild(VV) {
        const GV = this.ref;
        if (GV[eV]) {
          if ("string" !== typeof GV[eV])
            for (const [FV, kV] of GV.entries()) kV && VV(kV[RV], GV._collectionIndexes?.[FV] ?? FV);
          return
        }
        const FV = GV.constructor,
          kV = FV?.[Symbol.metadata];
        if (!kV) return;
        const iV = kV[pV] ?? [];
        for (let lV = 0; lV < iV.length; lV++) {
          const FV = iV[lV],
            fV = GV[kV[FV].name];
          fV && VV(fV[RV], FV)
        }
      }
      forEachChildWithCtx(VV, GV) {
        this.forEachChild(((FV, kV) => GV(VV, FV, kV)))
      }
      forEachLive() {}
      forEachLiveWithCtx() {}
      forEach() {}
    }

    function DF(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VV;
      var FV;
      Object.defineProperty(VV, RV, {
        value: (FV = GV, new mF(FV)),
        enumerable: !1,
        writable: !0
      })
    }

    function CF(VV, GV, FV, kV, lV, fV, yV) {
      void 0 !== yV ? yV(GV, kV, fV) : "string" === typeof FV ? GG[FV]?.(GV, kV, fV) : null != FV[Symbol.metadata] ? (GG.number(GV, kV[KV], fV), (lV & iV.ADD) === iV.ADD && VV.tryEncodeTypeId(GV, FV, kV.constructor, fV)) : GG.number(GV, kV[KV], fV)
    }
    const UF = function(VV, GV, FV, kV, lV, fV, KV, yV) {
        if (GV[fV.offset++] = 255 & (kV | lV), lV === iV.DELETE) return;
        const IV = FV.encDescriptor,
          dV = FV.ref,
          XV = dV[OV][kV] ?? dV[IV.names[kV]];
        CF(VV, GV, IV.types[kV], XV, lV, fV, IV.encoders[kV])
      },
      JF = function(VV, GV, FV, kV, lV, fV) {
        if (GV[fV.offset++] = 255 & lV, GG.number(GV, kV, fV), lV === iV.DELETE) return;
        const KV = FV.ref;
        if ((lV & iV.ADD) === iV.ADD) {
          const VV = KV.$indexes.get(kV);
          GG.string(GV, VV, fV)
        }
        CF(VV, GV, KV[eV], KV[MV](kV), lV, fV)
      },
      EF = function(VV, GV, FV, kV, lV, fV) {
        if (GV[fV.offset++] = 255 & lV, GG.number(GV, kV, fV), lV === iV.DELETE) return;
        const KV = FV.ref;
        CF(VV, GV, KV[eV], KV[MV](kV), lV, fV)
      },
      uF = function(VV, GV, FV, kV, lV, fV) {
        const KV = FV.ref;
        (lV & iV.ADD) === iV.ADD && "function" === typeof KV.set ? JF(VV, GV, FV, kV, lV, fV) : EF(VV, GV, FV, kV, lV, fV)
      },
      rF = function(VV, GV, FV, kV, lV, fV, yV, IV) {
        const dV = FV.refTarget,
          XV = dV[eV],
          LV = "string" !== typeof XV;
        let jV;
        if (IV && FV.isFiltered && LV) {
          const VV = dV.tmpItems[kV];
          if (!VV) return;
          if (jV = VV[KV], lV === iV.DELETE) lV = iV.DELETE_BY_REFID;
          else if ((lV & iV.ADD) === iV.ADD) lV = iV.ADD_BY_REFID;
          else if ((lV & iV.MOVE) === iV.MOVE) return
        } else if (lV === iV.DELETE && LV) {
          const VV = dV.tmpItems[kV];
          if (!VV) return;
          jV = VV[KV], lV = iV.DELETE_BY_REFID
        } else jV = kV;
        if (GV[fV.offset++] = 255 & lV, GG.number(GV, jV, fV), lV === iV.DELETE || lV === iV.DELETE_BY_REFID) return;
        CF(VV, GV, XV, dV[MV](kV, yV), lV, fV)
      };

    function ZF(VV, GV, FV, kV, lV, fV, yV) {
      const IV = VV.resyncVisited;
      let dV = IV.get(VV.currentRefId);
      if (void 0 === dV && IV.set(VV.currentRefId, dV = new Set), dV.add(kV), void 0 !== lV && FV === iV.ADD && lV !== fV) {
        const FV = lV[KV];
        void 0 !== FV && (VV.root.removeRef(FV), yV?.push({
          ref: GV,
          refId: VV.currentRefId,
          op: iV.DELETE,
          dynamicIndex: kV,
          value: void 0,
          previousValue: lV
        }))
      }
    }

    function WF(VV, GV, FV, kV) {
      const iV = GV[KV];
      if (void 0 === iV || FV.has(iV)) return;
      FV.add(iV);
      const lV = GV.constructor[Symbol.metadata],
        fV = lV?.[pV];
      if (void 0 === fV) return;
      const yV = lV[DV];
      for (let KV = 0; KV < fV.length; KV++) {
        const iV = fV[KV];
        if (void 0 !== yV && yV.includes(iV)) continue;
        const IV = lV[iV],
          dV = GV[IV.name];
        dV && (Bk.is(IV.type) ? WF(VV, dV, FV, kV) : vF(VV, dV, FV, kV))
      }
    }

    function vF(VV, GV, FV, kV) {
      const lV = GV[gV] ?? GV,
        fV = lV[KV];
      if (void 0 === fV || FV.has(fV)) return;
      FV.add(fV);
      const yV = VV.resyncVisited.get(fV);
      if (void 0 === yV) return;
      const IV = VV.root;
      lV[jV](yV, ((VV, FV) => {
        kV?.push({
          ref: GV,
          refId: fV,
          op: iV.DELETE,
          dynamicIndex: FV,
          value: void 0,
          previousValue: VV
        });
        const lV = VV?.[KV];
        void 0 !== lV && IV.removeRef(lV)
      }), (GV => {
        Bk.isSchema(GV) && WF(VV, GV, FV, kV)
      }))
    }
    const SF = 1,
      PF = 2,
      HF = 3,
      nF = 4,
      xF = 5;

    function sF(VV, GV, FV, kV, lV, fV, yV, IV, dV) {
      const XV = VV.root;
      let MV;
      if ((GV & iV.DELETE) === iV.DELETE) {
        const VV = lV?.[KV];
        void 0 !== VV && XV.removeRef(VV), GV !== iV.DELETE_AND_ADD && FV[LV](kV), MV = void 0
      }
      if (GV === iV.DELETE);
      else if ("string" === typeof fV) MV = wG[fV](yV, IV);
      else if (EG(fV)) MV = function(VV, GV, FV) {
        return rG(VV, (0, wG[VV.wire])(GV, FV))
      }(fV.quantized, yV, IV);
      else if (Bk.is(fV)) {
        const FV = wG.number(yV, IV);
        if (MV = XV.refs.get(FV), (GV & iV.ADD) === iV.ADD) {
          const kV = VV.getInstanceType(yV, IV, fV);
          MV || (MV = VV.createInstanceOfType(kV)), XV.addRef(FV, MV, MV !== lV || GV === iV.DELETE_AND_ADD && MV === lV)
        }
      } else {
        const FV = (jV = Object.keys(fV)[0], oG[jV]),
          kV = wG.number(yV, IV);
        null !== VV.resyncVisited && function(VV, GV) {
          const FV = VV.resyncVisited;
          FV.has(GV) || FV.set(GV, new Set)
        }(VV, kV);
        const LV = XV.refs.has(kV) ? lV || XV.refs.get(kV) : FV.constructor.initializeForDecoder();
        if (MV = LV.clone(!0), MV[eV] = Object.values(fV)[0], lV) {
          let VV = lV[KV];
          if (void 0 !== VV && kV !== VV) {
            (GV & iV.DELETE) !== iV.DELETE && XV.removeRef(VV);
            const FV = lV.entries();
            let kV;
            for (;
              (kV = FV.next()) && !kV.done;) {
              const [GV, FV] = kV.value;
              "object" === typeof FV && (VV = FV[KV]), dV?.push({
                ref: lV,
                refId: VV,
                op: iV.DELETE,
                field: GV,
                value: void 0,
                previousValue: FV
              })
            }
          }
        }
        XV.addRef(kV, MV, LV !== lV || GV === iV.DELETE_AND_ADD && LV === lV)
      }
      var jV;
      return MV
    }
    const NF = function(VV, GV, FV, kV, iV) {
        const lV = GV[FV.offset++],
          fV = kV.constructor[Symbol.metadata],
          KV = lV >> 6 << 6,
          yV = lV % (KV || 255),
          IV = fV[yV];
        if (void 0 === IV) return console.warn("@colyseus/schema: field not defined at", {
          index: yV,
          ref: kV.constructor.name,
          metadata: fV
        }), -1;
        const dV = !0 === IV.deprecated,
          XV = dV ? void 0 : kV[MV](yV),
          LV = sF(VV, KV, kV, yV, XV, IV.type, GV, FV, iV);
        dV || (null !== LV && void 0 !== LV && (kV[IV.name] = LV), XV !== LV && iV?.push({
          ref: kV,
          refId: VV.currentRefId,
          op: KV,
          field: IV.name,
          value: LV,
          previousValue: XV
        }))
      },
      zF = function(VV, GV, FV, kV, lV) {
        const fV = kV[gV] ?? kV,
          KV = GV[FV.offset++];
        if (KV === iV.CLEAR) return VV.removeChildRefs(fV, lV), void fV.clear();
        const yV = wG.number(GV, FV),
          IV = fV[eV],
          dV = fV.constructor.COLLECTION_KIND;
        let XV;
        (KV & iV.ADD) === iV.ADD ? dV === SF ? (XV = wG.string(GV, FV), fV.setIndex(yV, XV)) : XV = yV : XV = fV.getIndex(yV);
        const LV = fV[MV](yV),
          jV = sF(VV, KV, kV, yV, LV, IV, GV, FV, lV);
        if (null !== VV.resyncVisited && ZF(VV, kV, KV, XV, LV, jV, lV), null !== jV && void 0 !== jV) switch (dV) {
          case SF:
            fV.$items.set(XV, jV);
            break;
          case PF:
            fV.$setAt(yV, jV, null !== VV.resyncVisited && KV === iV.ADD ? iV.REPLACE : KV);
            break;
          case HF:
          case nF:
          case xF:
            fV.$items.has(yV) || (fV.$items.set(yV, jV), "number" === typeof fV.$refId && yV >= fV.$refId && (fV.$refId = yV + 1));
            break;
          default:
            console.warn(`@colyseus/schema: missing COLLECTION_KIND on ${fV.constructor?.name} \u2014 item at index ${yV} was not stored.`)
        }
        LV !== jV && lV?.push({
          ref: kV,
          refId: VV.currentRefId,
          op: KV,
          dynamicIndex: XV,
          value: jV,
          previousValue: LV
        })
      },
      bF = function(VV, GV, FV, kV, lV) {
        const fV = kV[gV] ?? kV;
        let KV, yV = GV[FV.offset++];
        if (yV === iV.CLEAR) return VV.removeChildRefs(fV, lV), void fV.clear();
        if (yV === iV.REVERSE) return void fV.items.reverse();
        if (yV === iV.DELETE_BY_REFID) {
          const yV = wG.number(GV, FV),
            IV = VV.root.refs.get(yV);
          if (void 0 === IV) return;
          if (VV.root.removeRef(yV), KV = fV.findIndex((VV => VV === IV)), -1 === KV) return;
          return fV[LV](KV), void lV?.push({
            ref: kV,
            refId: VV.currentRefId,
            op: iV.DELETE,
            dynamicIndex: KV,
            value: void 0,
            previousValue: IV
          })
        }
        if (yV === iV.ADD_BY_REFID) {
          const kV = wG.number(GV, FV),
            iV = VV.root.refs.get(kV);
          iV && (KV = fV.findIndex((VV => VV === iV))), -1 !== KV && void 0 !== KV || (KV = fV.length)
        } else KV = wG.number(GV, FV);
        const IV = fV[eV];
        let dV = KV;
        const XV = fV.items[KV],
          MV = sF(VV, yV, kV, KV, XV, IV, GV, FV, lV);
        null !== VV.resyncVisited && ZF(VV, kV, yV, KV, XV, MV, lV), null !== MV && void 0 !== MV && MV !== XV && fV.$setAt(KV, MV, null !== VV.resyncVisited && yV === iV.ADD ? iV.REPLACE : yV), XV !== MV && lV?.push({
          ref: kV,
          refId: VV.currentRefId,
          op: yV,
          dynamicIndex: dV,
          value: MV,
          previousValue: XV
        })
      };
    class hF extends Error {}

    function QF(VV, GV, FV, kV) {
      if (!(VV instanceof GV)) throw new hF(`a '${GV.name}' was expected, but '${VV&&VV.constructor.name}' was provided in ${FV.constructor.name}#${kV}`)
    }
    const Vk = (VV, GV) => {
        const FV = VV.toString(),
          kV = GV.toString();
        return FV < kV ? -1 : FV > kV ? 1 : 0
      },
      Gk = {
        get: (VV, GV) => "symbol" === typeof GV || isNaN(GV) ? Reflect.get(VV, GV) : VV.items[GV],
        set: (VV, GV, FV) => {
          if ("symbol" !== typeof GV && !isNaN(GV)) {
            if (void 0 === FV || null === FV) VV.$deleteAt(GV);
            else {
              let kV;
              if (FV[RV]) {
                QF(FV, VV[eV], VV, GV);
                const lV = VV.items[GV];
                VV.isMovingItems ? (kV = VV.$wireIndex(Number(GV)), void 0 !== lV ? FV[RV].isNew ? VV[RV].indexedOperation(kV, iV.MOVE_AND_ADD) : (VV[RV].getChange(kV) & iV.DELETE) === iV.DELETE ? VV[RV].indexedOperation(kV, iV.DELETE_AND_MOVE) : VV[RV].indexedOperation(kV, iV.MOVE) : FV[RV].isNew && VV[RV].indexedOperation(kV, iV.ADD), FV[RV].setParent(VV, VV[RV].root, kV)) : kV = VV.$changeAt(Number(GV), FV), void 0 !== lV && lV[RV].root?.remove(lV[RV])
              } else kV = VV.$changeAt(Number(GV), FV);
              VV.items[GV] = FV, void 0 !== kV && (VV.tmpItems[kV] = FV)
            }
            return !0
          }
          return Reflect.set(VV, GV, FV)
        },
        deleteProperty: (VV, GV) => ("number" === typeof GV ? VV.$deleteAt(GV) : delete VV[GV], !0),
        has: (VV, GV) => "symbol" === typeof GV || isNaN(Number(GV)) ? Reflect.has(VV, GV) : Reflect.has(VV.items, GV)
      };
    class Fk {
      [RV];
      [KV];
      [gV];
      [eV];
      items = [];
      tmpItems = [];
      deletedIndexes = [];
      isMovingItems = !1;
      _needsCompaction = !1;
      static[IV] = rF;
      static[dV] = bF;
      static COLLECTION_KIND = PF;
      static[XV](VV, GV, FV) {
        if (!FV) return !0;
        const kV = VV[gV] ?? VV;
        return "string" === typeof kV[eV] || FV.isChangeTreeVisible(kV.tmpItems[GV]?.[RV])
      }
      static is(VV) {
        return Array.isArray(VV) || void 0 !== VV.array
      }
      static from(VV) {
        return new Fk(...Array.from(VV))
      }
      constructor() {
        this[eV] = void 0, this[gV] = this;
        const VV = new Proxy(this, Gk);
        return Object.defineProperty(this, RV, {
          value: new BF(VV, this),
          enumerable: !1,
          writable: !0
        }), arguments.length > 0 && this.push(...arguments), VV
      }
      static initializeForDecoder() {
        const VV = Object.create(Fk.prototype);
        VV.items = [], VV.isMovingItems = !1, VV._needsCompaction = !1, VV[eV] = void 0, VV[gV] = VV;
        const GV = new Proxy(VV, Gk);
        return DF(VV, GV), GV
      }
      set length(VV) {
        0 === VV ? this.clear() : VV < this.items.length ? this.splice(VV, this.length - VV) : console.warn("ArraySchema: can't set .length to a higher value than its length.")
      }
      get length() {
        return this.items.length
      }
      pauseTracking() {
        this[RV].pause()
      }
      resumeTracking() {
        this[RV].resume()
      }
      untracked(VV) {
        return this[RV].untracked(VV)
      }
      get isTrackingPaused() {
        return this[RV].paused
      }
      push() {
        const VV = this[gV],
          GV = VV.items,
          FV = VV.tmpItems,
          kV = VV[RV],
          lV = VV[eV];
        let fV = FV.length;
        for (let KV = 0, yV = arguments.length; KV < yV; KV++, fV++) {
          const yV = KV < 0 || arguments.length <= KV ? void 0 : arguments[KV];
          if (void 0 === yV || null === yV) return;
          "object" === typeof yV && lV && QF(yV, lV, VV, KV), kV.indexedOperation(fV, iV.ADD), GV.push(yV), FV.push(yV), yV[RV]?.setParent(this, kV.root, fV)
        }
        return fV
      }
      pop() {
        const VV = this[gV],
          GV = VV.tmpItems,
          FV = VV.deletedIndexes;
        let kV = -1;
        for (let lV = GV.length - 1; lV >= 0; lV--)
          if (!0 !== FV[lV]) {
            kV = lV;
            break
          } if (kV < 0) return;
        const iV = VV.$isUnsentAdd(kV);
        return VV[RV].delete(kV), iV ? VV.$cancelAdd(kV) : FV[kV] = !0, VV.items.pop()
      }
      at(VV) {
        return VV < 0 && (VV += this.length), this.items[VV]
      }
      $wireIndex(VV) {
        const GV = this.deletedIndexes;
        if (0 === GV.length) return VV;
        const FV = this.tmpItems;
        let kV = 0;
        for (let iV = 0; iV < FV.length; iV++)
          if (!0 !== GV[iV]) {
            if (kV === VV) return iV;
            kV++
          } return FV.length + (VV - kV)
      }
      $isUnsentAdd(VV) {
        const GV = this[RV];
        return 0 === (576 & GV.flags) && !GV.paused && "string" !== typeof this[eV] && GV.operationAt(VV) === iV.ADD
      }
      $cancelAdd(VV) {
        let GV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const FV = this[RV],
          kV = this.tmpItems[VV];
        this.tmpItems.splice(VV, 1), this.deletedIndexes.length > 0 && this.deletedIndexes.splice(VV, 1), FV.removeAt(VV, 1);
        const iV = kV?.[RV];
        void 0 !== iV && void 0 === iV.root && iV.removeParent(this), GV && this.$reindexChildren(VV)
      }
      $reindexChildren(VV, GV) {
        if (!this[RV].hasFilteredFields) return;
        if ("string" === typeof this[eV]) return;
        const FV = this.tmpItems,
          kV = FV.length;
        if (void 0 !== GV)
          for (; VV < kV && FV[VV] === GV[VV];) VV++;
        for (let iV = VV; iV < kV; iV++) FV[iV]?.[RV]?.setParentIndex(this, iV)
      }
      $changeAt(VV, GV) {
        if (void 0 === GV || null === GV) return void console.error("ArraySchema items cannot be null nor undefined; Use `splice(index, 1)` instead.");
        if (this.items[VV] === GV) return;
        const FV = void 0 !== this.items[VV] ? "object" === typeof GV ? iV.DELETE_AND_ADD : iV.REPLACE : iV.ADD,
          kV = this.$wireIndex(VV),
          lV = this[RV];
        return lV.change(kV, FV), GV[RV]?.setParent(this, lV.root, kV), kV
      }
      $deleteAt(VV, GV) {
        this[RV].delete(this.$wireIndex(VV), GV)
      }
      $setAt(VV, GV, FV) {
        FV === iV.ADD && void 0 !== this.items[VV] ? this.items.splice(VV, 0, GV) : FV === iV.DELETE_AND_MOVE ? (this.items.splice(VV, 1), this.items[VV] = GV) : (VV > this.items.length && (this._needsCompaction = !0), this.items[VV] = GV)
      }
      clear() {
        const VV = this[gV];
        if (0 === VV.items.length) return;
        const GV = VV[RV];
        GV.forEachChild(((VV, FV) => {
          GV.root?.remove(VV)
        })), GV.discard(), GV.operation(iV.CLEAR), VV.items.length = 0, VV.tmpItems.length = 0
      } [wV]() {
        const VV = this[gV] ?? this,
          GV = VV[RV];
        if (GV.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed ArraySchema (pooling not supported).");
        const FV = VV.items;
        for (let kV = 0; kV < FV.length; kV++) FV[kV]?.[wV]?.();
        VV.items.length = 0, VV.tmpItems.length = 0, VV.deletedIndexes.length = 0, GV.recycle(), VV[KV] = void 0
      }
      concat() {
        return new Fk(...this.items.concat(...arguments))
      }
      join(VV) {
        return this.items.join(VV)
      }
      reverse() {
        const VV = this[gV],
          GV = VV[RV];
        if (GV.has() || VV.deletedIndexes.length > 0) {
          const GV = VV.items.slice().reverse();
          return this.clear(), this.push(...GV), this
        }
        return GV.operation(iV.REVERSE), VV.items.reverse(), VV.tmpItems.reverse(), VV.$reindexChildren(0), this
      }
      shift() {
        const VV = this[gV],
          GV = VV.items;
        if (0 === GV.length) return;
        const FV = VV[RV],
          kV = VV.deletedIndexes;
        let lV = 0;
        for (; !0 === kV[lV];) lV++;
        const fV = VV.$isUnsentAdd(lV);
        return FV.delete(lV, iV.DELETE), fV ? VV.$cancelAdd(lV) : kV[lV] = !0, GV.shift()
      }
      slice(VV, GV) {
        const FV = new Fk;
        return FV.push(...this.items.slice(VV, GV)), FV
      }
      sort() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Vk;
        const GV = this[gV];
        GV.isMovingItems = !0;
        const FV = GV[RV];
        return GV.items.sort(VV).forEach(((VV, GV) => FV.change(GV, iV.REPLACE))), GV.tmpItems.sort(VV), GV.$reindexChildren(0), GV.isMovingItems = !1, this
      }
      splice(VV, GV) {
        const FV = this[gV],
          kV = FV[RV],
          lV = FV.items,
          fV = FV.tmpItems,
          KV = FV.deletedIndexes,
          yV = lV.length,
          IV = fV.length;
        for (var dV = arguments.length, XV = new Array(dV > 2 ? dV - 2 : 0), MV = 2; MV < dV; MV++) XV[MV - 2] = arguments[MV];
        const LV = XV.length,
          jV = [];
        for (let iV = 0; iV < IV; iV++) !0 !== KV[iV] && jV.push(iV);
        let eV;
        if (yV > VV) {
          void 0 === GV && (GV = yV - VV);
          for (let lV = VV; lV < VV + GV; lV++) {
            const VV = jV[lV],
              GV = FV.$isUnsentAdd(VV);
            kV.delete(VV, iV.DELETE), GV ? (eV ??= []).push(VV) : KV[VV] = !0
          }
        } else GV = 0;
        if (LV > 0) {
          const lV = jV[VV] ?? yV,
            IV = Math.min(LV, GV);
          for (let VV = 0; VV < IV; VV++) {
            const GV = lV + VV;
            let FV;
            const yV = void 0 !== eV ? eV.indexOf(GV) : -1; - 1 !== yV ? (eV.splice(yV, 1), FV = iV.ADD) : FV = KV[GV] ? iV.DELETE_AND_ADD : iV.ADD, kV.indexedOperation(GV, FV), fV[GV] = XV[VV], KV[GV] = !1, XV[VV][RV]?.setParent(this, kV.root, GV)
          }
          const dV = LV - IV;
          if (dV > 0) {
            const VV = lV + IV;
            kV.insertAt(VV, dV);
            for (let GV = 0; GV < dV; GV++) XV[IV + GV][RV]?.setParent(this, kV.root, VV + GV);
            KV.length > 0 && KV.splice(VV, 0, ...new Array(dV).fill(!1)), fV.splice(VV, 0, ...XV.slice(IV)), FV.$reindexChildren(VV + dV)
          }
        }
        if (void 0 !== eV && eV.length > 0) {
          for (let VV = eV.length - 1; VV >= 0; VV--) FV.$cancelAdd(eV[VV], !1);
          FV.$reindexChildren(eV[0])
        }
        return kV.root?.enqueueChangeTree(kV), lV.splice(VV, GV, ...XV)
      }
      unshift() {
        const VV = this[gV],
          GV = VV[RV];
        GV.unshift(arguments.length);
        for (let kV = 0; kV < arguments.length; kV++)(kV < 0 || arguments.length <= kV ? void 0 : arguments[kV])?.[RV]?.setParent(this, GV.root, kV);
        const FV = VV.deletedIndexes;
        return FV.length > 0 && FV.unshift(...new Array(arguments.length).fill(!1)), VV.tmpItems.unshift(...arguments), VV.$reindexChildren(arguments.length), VV.items.unshift(...arguments)
      }
      indexOf(VV, GV) {
        return this.items.indexOf(VV, GV)
      }
      lastIndexOf(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length - 1;
        return this.items.lastIndexOf(VV, GV)
      }
      every(VV, GV) {
        return this.items.every(VV, GV)
      }
      some(VV, GV) {
        return this.items.some(VV, GV)
      }
      forEach(VV, GV) {
        return this.items.forEach(VV, GV)
      }
      map(VV, GV) {
        return this.items.map(VV, GV)
      }
      filter(VV, GV) {
        return this.items.filter(VV, GV)
      }
      reduce(VV, GV) {
        return this.items.reduce.apply(this.items, arguments)
      }
      reduceRight(VV, GV) {
        return this.items.reduceRight.apply(this.items, arguments)
      }
      find(VV, GV) {
        return this.items.find(VV, GV)
      }
      findIndex(VV, GV) {
        return this.items.findIndex(VV, GV)
      }
      fill(VV, GV, FV) {
        throw new Error("ArraySchema#fill() not implemented")
      }
      copyWithin(VV, GV, FV) {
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
        return Fk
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
      includes(VV, GV) {
        return this.items.includes(VV, GV)
      }
      flatMap(VV, GV) {
        throw new Error("ArraySchema#flatMap() is not supported.")
      }
      flat(VV) {
        throw new Error("ArraySchema#flat() is not supported.")
      }
      findLast() {
        return this.items.findLast.apply(this.items, arguments)
      }
      findLastIndex() {
        for (var VV = arguments.length, GV = new Array(VV), FV = 0; FV < VV; FV++) GV[FV] = arguments[FV];
        return this.items.findLastIndex.apply(this.items, arguments)
      }
      with(VV, GV) {
        const FV = this.items.slice();
        return VV < 0 && (VV += this.length), FV[VV] = GV, new Fk(...FV)
      }
      toReversed() {
        return this.items.slice().reverse()
      }
      toSorted(VV) {
        return this.items.slice().sort(VV)
      }
      toSpliced(VV, GV) {
        for (var FV = arguments.length, kV = new Array(FV > 2 ? FV - 2 : 0), iV = 2; iV < FV; iV++) kV[iV - 2] = arguments[iV];
        const lV = this.items.slice();
        return lV.splice.apply(lV, arguments), lV
      }
      shuffle() {
        return this.move((VV => {
          let GV = this.items.length;
          for (; 0 != GV;) {
            let VV = Math.floor(Math.random() * GV);
            GV--, [this[GV], this[VV]] = [this[VV], this[GV]]
          }
        }))
      }
      move(VV) {
        return this.isMovingItems = !0, VV(this), this.isMovingItems = !1, this
      } [MV](VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const FV = this[gV] ?? this;
        return GV || FV.deletedIndexes[VV] ? FV.items[VV] : FV.tmpItems[VV] || FV.items[VV]
      } [LV](VV) {
        const GV = this[gV] ?? this;
        GV.items[VV] = void 0, GV._needsCompaction = !0
      } [YV]() {
        const VV = this.tmpItems;
        this.tmpItems = this.items.slice(), this.deletedIndexes.length > 0 && (this.$reindexChildren(0, VV), this.deletedIndexes.length = 0)
      } [oV]() {
        const VV = this[gV] ?? this;
        VV._needsCompaction && (VV._needsCompaction = !1, VV.items = VV.items.filter((VV => void 0 !== VV)))
      } [jV](VV, GV, FV) {
        const kV = this[gV] ?? this,
          iV = kV.items;
        let lV = !1;
        for (let fV = 0; fV < iV.length; fV++) {
          const KV = iV[fV];
          VV.has(fV) ? FV(KV) : (lV = !0, GV(KV, fV), kV[LV](fV))
        }
        lV && kV[oV]()
      }
      toArray() {
        return this.items.slice(0)
      }
      toJSON() {
        return this.toArray().map((VV => "function" === typeof VV.toJSON ? VV.toJSON() : VV))
      }
      clone(VV) {
        let GV;
        return VV ? (GV = new Fk, GV.push(...this.items)) : GV = new Fk(...this.map((VV => VV[RV] ? VV.clone() : VV))), GV
      }
    }
    tG("array", {
      constructor: Fk
    });
    class kk {
      keyByIndex = new Map;
      indexByKey = Object.create(null);
      nextIndex = 0;
      snapshots;
      indexOf(VV) {
        const GV = this.indexByKey[VV];
        return void 0 === GV ? void 0 : GV
      }
      assign(VV) {
        const GV = this.nextIndex++;
        return this.indexByKey[VV] = GV, this.keyByIndex.set(GV, VV), GV
      }
      snapshot(VV, GV) {
        (this.snapshots ??= new Map).set(VV, GV)
      }
      forgetSnapshot(VV) {
        this.snapshots?.delete(VV)
      }
      snapshotAt(VV) {
        return this.snapshots?.get(VV)
      }
      setIndex(VV, GV) {
        this.keyByIndex.set(VV, GV), this.indexByKey[GV] = VV
      }
      keyOf(VV) {
        return this.keyByIndex.get(VV)
      }
      cleanupAfterEncode() {
        if (void 0 !== this.snapshots) {
          for (const [VV] of this.snapshots) {
            const GV = this.keyByIndex.get(VV);
            void 0 !== GV && (delete this.indexByKey[GV], this.keyByIndex.delete(VV))
          }
          this.snapshots.clear()
        }
      }
      reset() {
        this.indexByKey = Object.create(null), this.keyByIndex.clear(), this.snapshots?.clear(), this.nextIndex = 0
      }
    }
    class ik {
      [RV];
      [KV];
      childType;
      [eV];
      $items = new Map;
      journal = new kk;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(VV) {
        (this._stream ??= TG()).maxPerTick = VV
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(VV) {
        (this._stream ??= TG()).priority = VV
      }
      get $indexes() {
        return this.journal.keyByIndex
      }
      get _collectionIndexes() {
        return this.journal.indexByKey
      }
      static[IV] = JF;
      static[dV] = zF;
      static COLLECTION_KIND = SF;
      static[XV](VV, GV, FV) {
        if (!FV || "string" === typeof VV[eV]) return !0;
        const kV = VV[MV](GV) ?? VV.journal.snapshotAt(GV);
        return FV.isChangeTreeVisible(kV[RV])
      }
      static is(VV) {
        return void 0 !== VV.map
      }
      constructor(VV) {
        if (Object.defineProperty(this, RV, {
            value: new BF(this),
            enumerable: !1,
            writable: !0
          }), this[eV] = void 0, VV)
          if (VV instanceof Map || VV instanceof ik) VV.forEach(((VV, GV) => this.set(GV, VV)));
          else
            for (const GV in VV) this.set(GV, VV[GV])
      }
      static initializeForDecoder() {
        const VV = Object.create(ik.prototype);
        return VV.$items = new Map, VV.journal = new kk, VV[eV] = void 0, DF(VV), VV
      } [Symbol.iterator]() {
        return this.$items[Symbol.iterator]()
      }
      get[Symbol.toStringTag]() {
        return this.$items[Symbol.toStringTag]
      }
      static get[Symbol.species]() {
        return ik
      }
      set(VV, GV) {
        if (void 0 === GV || null === GV) throw new Error(`MapSchema#set('${VV}', ${GV}): trying to set ${GV} value on '${VV}'.`);
        "object" === typeof GV && this[eV] && QF(GV, this[eV], this, VV), VV = VV.toString();
        const FV = this[RV],
          kV = void 0 !== GV[RV],
          lV = this.journal;
        let fV, KV = lV.indexOf(VV);
        if (void 0 !== KV) {
          fV = iV.REPLACE;
          const FV = this.$items.get(VV);
          if (FV === GV) return;
          kV && (fV = iV.DELETE_AND_ADD, void 0 !== FV && FV[RV].root?.remove(FV[RV])), void 0 !== lV.snapshotAt(KV) && lV.forgetSnapshot(KV)
        } else KV = lV.assign(VV), fV = iV.ADD;
        return this.$items.set(VV, GV), fV === iV.ADD && FV.isStreamCollection ? void 0 !== FV.root && pG(this, FV.root, KV) : FV.change(KV, fV), kV && GV[RV].setParent(this, FV.root, KV), this
      }
      get(VV) {
        return this.$items.get(VV)
      }
      getOrInsert(VV, GV) {
        return this.$items.has(VV) ? this.$items.get(VV) : (this.set(VV, GV), GV)
      }
      getOrInsertComputed(VV, GV) {
        if (this.$items.has(VV)) return this.$items.get(VV);
        const FV = GV(VV);
        return this.set(VV, FV), FV
      }
      delete(VV) {
        if (!this.$items.has(VV)) return !1;
        const GV = this.journal.indexOf(VV),
          FV = this.$items.get(VV),
          kV = this[RV];
        if (kV.isStreamCollection) {
          const iV = kV.root;
          let lV = !1;
          return void 0 !== iV && (lV = aG(this, iV, this[KV], GV)), void 0 !== FV?.[RV] && iV?.remove(FV[RV]), this.$items.delete(VV), lV || this.journal.snapshot(GV, FV), !0
        }
        return this.journal.snapshot(GV, FV), kV.delete(GV), this.$items.delete(VV)
      }
      clear() {
        const VV = this[RV];
        VV.discard(), VV.forEachChild(((GV, FV) => {
          VV.root?.remove(GV)
        })), this.journal.reset(), this.$items.clear(), VV.operation(iV.CLEAR)
      } [wV]() {
        const VV = this[RV];
        if (VV.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed MapSchema (pooling not supported).");
        this.$items.forEach((VV => VV?.[wV]?.())), this.$items.clear(), this.journal.reset(), VV.recycle(), this[KV] = void 0
      }
      has(VV) {
        return this.$items.has(VV)
      }
      forEach(VV) {
        this.$items.forEach(VV)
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
        this[RV].pause()
      }
      resumeTracking() {
        this[RV].resume()
      }
      untracked(VV) {
        return this[RV].untracked(VV)
      }
      get isTrackingPaused() {
        return this[RV].paused
      }
      setIndex(VV, GV) {
        this.journal.setIndex(VV, GV)
      }
      getIndex(VV) {
        return this.journal.keyOf(VV)
      } [MV](VV) {
        const GV = this.journal.keyOf(VV);
        return void 0 !== GV ? this.$items.get(GV) : void 0
      } [LV](VV) {
        const GV = this.journal.keyOf(VV);
        void 0 !== GV && (this.$items.delete(GV), this.journal.keyByIndex.delete(VV))
      } [jV](VV, GV, FV) {
        let kV = null;
        if (this.$items.forEach(((iV, lV) => {
            VV.has(lV) ? FV(iV) : ((kV ??= new Set).add(lV), GV(iV, lV))
          })), null !== kV) {
          kV.forEach((VV => {
            this.$items.delete(VV), delete this.journal.indexByKey[VV]
          }));
          const VV = [];
          this.journal.keyByIndex.forEach(((GV, FV) => {
            kV.has(GV) && VV.push(FV)
          }));
          for (let GV = 0; GV < VV.length; GV++) this.journal.keyByIndex.delete(VV[GV])
        }
      } [YV]() {
        this.journal.cleanupAfterEncode()
      }
      _dropView(VV) {
        CG(this, VV)
      }
      _unregister() {}
      toJSON() {
        return Object.fromEntries(Array.from(this, (VV => {
          let [GV, FV] = VV;
          return [GV, "function" === typeof FV.toJSON ? FV.toJSON() : FV]
        })))
      }
      clone(VV) {
        let GV;
        return VV ? GV = Object.assign(new ik, this) : (GV = new ik, this.forEach(((VV, FV) => {
          VV[RV] ? GV.set(FV, VV.clone()) : GV.set(FV, VV)
        }))), GV
      }
    }
    tG("map", {
      constructor: ik
    });
    class lk {
      [RV];
      [KV];
      [eV];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(VV) {
        (this._stream ??= TG()).maxPerTick = VV
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(VV) {
        (this._stream ??= TG()).priority = VV
      }
      static[IV] = EF;
      static[dV] = zF;
      static COLLECTION_KIND = nF;
      static[XV](VV, GV, FV) {
        return !FV || "string" === typeof VV[eV] || FV.isChangeTreeVisible((VV[MV](GV) ?? VV.deletedItems[GV])[RV])
      }
      static is(VV) {
        return void 0 !== VV.collection
      }
      constructor(VV) {
        Object.defineProperty(this, RV, {
          value: new BF(this),
          enumerable: !1,
          writable: !0
        }), this[eV] = void 0, VV && VV.forEach((VV => this.add(VV)))
      }
      static initializeForDecoder() {
        const VV = Object.create(lk.prototype);
        return VV.$items = new Map, VV.deletedItems = {}, VV.$refId = 0, VV[eV] = void 0, DF(VV), VV
      }
      add(VV) {
        const GV = this.$refId++,
          FV = this[RV];
        return this.$items.set(GV, VV), FV.isStreamCollection ? void 0 !== FV.root && pG(this, FV.root, GV) : FV.change(GV), void 0 !== VV[RV] && VV[RV].setParent(this, FV.root, GV), GV
      }
      at(VV) {
        const GV = Array.from(this.$items.keys())[VV];
        return this.$items.get(GV)
      }
      entries() {
        return this.$items.entries()
      }
      delete(VV) {
        const GV = this.$items.entries();
        let FV, kV;
        for (;
          (kV = GV.next()) && !kV.done;)
          if (VV === kV.value[1]) {
            FV = kV.value[0];
            break
          } if (void 0 === FV) return !1;
        const iV = this[RV];
        if (iV.isStreamCollection) {
          const VV = iV.root,
            GV = this.$items.get(FV);
          return void 0 !== VV && aG(this, VV, this[KV], FV), void 0 !== GV?.[RV] && VV?.remove(GV[RV]), this.deletedItems[FV] = GV, this.$items.delete(FV)
        }
        return this.deletedItems[FV] = iV.delete(FV), this.$items.delete(FV)
      }
      clear() {
        const VV = this[RV];
        VV.discard(), VV.forEachChild(((GV, FV) => {
          VV.root?.remove(GV)
        })), this.$items.clear(), VV.operation(iV.CLEAR)
      } [wV]() {
        const VV = this[RV];
        if (VV.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed CollectionSchema (pooling not supported).");
        this.$items.forEach((VV => VV?.[wV]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, VV.recycle(), this[KV] = void 0
      }
      has(VV) {
        return Array.from(this.$items.values()).some((GV => GV === VV))
      }
      forEach(VV) {
        this.$items.forEach(((GV, FV, kV) => VV(GV, FV, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[RV].pause()
      }
      resumeTracking() {
        this[RV].resume()
      }
      untracked(VV) {
        return this[RV].untracked(VV)
      }
      get isTrackingPaused() {
        return this[RV].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(VV, GV) {}
      getIndex(VV) {
        return VV
      } [MV](VV) {
        return this.$items.get(VV)
      } [LV](VV) {
        this.$items.delete(VV)
      } [jV](VV, GV, FV) {
        let kV = null;
        if (this.$items.forEach(((iV, lV) => {
            VV.has(lV) ? FV(iV) : ((kV ??= []).push(lV), GV(iV, lV))
          })), null !== kV)
          for (let iV = 0; iV < kV.length; iV++) this[LV](kV[iV])
      } [YV]() {
        for (const VV in this.deletedItems) delete this.deletedItems[VV]
      }
      _dropView(VV) {
        CG(this, VV)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const VV = [];
        return this.forEach(((GV, FV) => {
          VV.push("function" === typeof GV.toJSON ? GV.toJSON() : GV)
        })), VV
      }
      clone(VV) {
        let GV;
        return VV ? GV = Object.assign(new lk, this) : (GV = new lk, this.forEach((VV => {
          VV[RV] ? GV.add(VV.clone()) : GV.add(VV)
        }))), GV
      }
    }
    tG("collection", {
      constructor: lk
    });
    class fk {
      [RV];
      [KV];
      [eV];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(VV) {
        (this._stream ??= TG()).maxPerTick = VV
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(VV) {
        (this._stream ??= TG()).priority = VV
      }
      static[IV] = EF;
      static[dV] = zF;
      static COLLECTION_KIND = HF;
      static[XV](VV, GV, FV) {
        return !FV || "string" === typeof VV[eV] || FV.isVisible((VV[MV](GV) ?? VV.deletedItems[GV])[RV])
      }
      static is(VV) {
        return void 0 !== VV.set
      }
      constructor(VV) {
        Object.defineProperty(this, RV, {
          value: new BF(this),
          enumerable: !1,
          writable: !0
        }), this[eV] = void 0, VV && VV.forEach((VV => this.add(VV)))
      }
      static initializeForDecoder() {
        const VV = Object.create(fk.prototype);
        return VV.$items = new Map, VV.deletedItems = {}, VV.$refId = 0, VV[eV] = void 0, DF(VV), VV
      }
      add(VV) {
        if (this.has(VV)) return !1;
        const GV = this.$refId++,
          FV = this[RV];
        return this.$items.set(GV, VV), FV.isStreamCollection ? void 0 !== FV.root && pG(this, FV.root, GV) : FV.change(GV, iV.ADD), void 0 !== VV[RV] && VV[RV].setParent(this, FV.root, GV), GV
      }
      entries() {
        return this.$items.entries()
      }
      delete(VV) {
        const GV = this.$items.entries();
        let FV, kV;
        for (;
          (kV = GV.next()) && !kV.done;)
          if (VV === kV.value[1]) {
            FV = kV.value[0];
            break
          } if (void 0 === FV) return !1;
        const iV = this[RV];
        if (iV.isStreamCollection) {
          const VV = iV.root,
            GV = this.$items.get(FV);
          return void 0 !== VV && aG(this, VV, this[KV], FV), void 0 !== GV?.[RV] && VV?.remove(GV[RV]), this.deletedItems[FV] = GV, this.$items.delete(FV)
        }
        return this.deletedItems[FV] = iV.delete(FV), this.$items.delete(FV)
      }
      clear() {
        const VV = this[RV];
        VV.discard(), this.$items.clear(), VV.operation(iV.CLEAR)
      } [wV]() {
        const VV = this[RV];
        if (VV.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed SetSchema (pooling not supported).");
        this.$items.forEach((VV => VV?.[wV]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, VV.recycle(), this[KV] = void 0
      }
      has(VV) {
        const GV = this.$items.values();
        let FV, kV = !1;
        for (;
          (FV = GV.next()) && !FV.done;)
          if (VV === FV.value) {
            kV = !0;
            break
          } return kV
      }
      forEach(VV) {
        this.$items.forEach(((GV, FV, kV) => VV(GV, FV, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[RV].pause()
      }
      resumeTracking() {
        this[RV].resume()
      }
      untracked(VV) {
        return this[RV].untracked(VV)
      }
      get isTrackingPaused() {
        return this[RV].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(VV, GV) {}
      getIndex(VV) {
        return VV
      } [MV](VV) {
        return this.$items.get(VV)
      } [LV](VV) {
        this.$items.delete(VV)
      } [jV](VV, GV, FV) {
        let kV = null;
        if (this.$items.forEach(((iV, lV) => {
            VV.has(lV) ? FV(iV) : ((kV ??= []).push(lV), GV(iV, lV))
          })), null !== kV)
          for (let iV = 0; iV < kV.length; iV++) this[LV](kV[iV])
      } [YV]() {
        for (const VV in this.deletedItems) delete this.deletedItems[VV]
      }
      _dropView(VV) {
        CG(this, VV)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const VV = [];
        return this.forEach(((GV, FV) => {
          VV.push("function" === typeof GV.toJSON ? GV.toJSON() : GV)
        })), VV
      }
      clone(VV) {
        let GV;
        return VV ? GV = Object.assign(new fk, this) : (GV = new fk, this.forEach((VV => {
          VV[RV] ? GV.add(VV.clone()) : GV.add(VV)
        }))), GV
      }
    }
    tG("set", {
      constructor: fk
    });
    class Kk {
      [RV];
      [KV];
      [eV];
      $items = new Map;
      $nextPosition = 0;
      _itemIndex = new Map;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(VV) {
        (this._stream ??= TG()).maxPerTick = VV
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(VV) {
        (this._stream ??= TG()).priority = VV
      }
      static $isStream = !0;
      static[IV] = EF;
      static[dV] = zF;
      static COLLECTION_KIND = xF;
      static[XV](VV, GV, FV) {
        if (!FV) return !0;
        const kV = VV[MV](GV);
        return void 0 !== kV && FV.isVisible(kV[RV])
      }
      static is(VV) {
        return VV && void 0 !== VV.stream
      }
      constructor() {
        Object.defineProperty(this, RV, {
          value: new BF(this),
          enumerable: !1,
          writable: !0
        }), this[eV] = void 0
      }
      static initializeForDecoder() {
        const VV = Object.create(Kk.prototype);
        return VV.$items = new Map, VV.$nextPosition = 0, VV._itemIndex = new Map, VV[eV] = void 0, DF(VV), VV
      }
      add(VV) {
        if (this._itemIndex.has(VV)) return -1;
        const GV = this.$nextPosition++;
        this.$items.set(GV, VV), this._itemIndex.set(VV, GV);
        const FV = this[RV].root;
        return void 0 !== VV[RV] && VV[RV].setParent(this, FV, GV), void 0 !== FV && pG(this, FV, GV), GV
      }
      remove(VV) {
        const GV = this._itemIndex.get(VV);
        if (void 0 === GV) return !1;
        this._itemIndex.delete(VV), this.$items.delete(GV);
        const FV = this[RV].root;
        return void 0 !== FV && (aG(this, FV, this[KV], GV), void 0 !== VV[RV] && FV.remove(VV[RV])), !0
      }
      has(VV) {
        return this._itemIndex.has(VV)
      }
      clear() {
        const VV = this[RV].root;
        if (void 0 !== VV) {
          ! function(VV, GV, FV) {
            const kV = VV._stream;
            if (void 0 !== kV) {
              kV.broadcastPending.clear();
              for (const VV of kV.sentBroadcast) kV.broadcastDeletes.add(VV);
              kV.sentBroadcast.clear(), GV.forEachActiveView((VV => {
                kV.pendingByView.get(VV.id)?.clear();
                const GV = kV.sentByView.get(VV.id);
                if (void 0 !== GV && GV.size > 0) {
                  let kV = VV.changes.get(FV);
                  void 0 === kV && (kV = new Map, VV.changes.set(FV, kV));
                  for (const VV of GV) kV.set(VV, iV.DELETE);
                  GV.clear()
                }
              }))
            }
          }(this, VV, this[KV]);
          for (const GV of this.$items.values()) void 0 !== GV[RV] && VV.remove(GV[RV])
        }
        this.$items.clear(), this._itemIndex.clear()
      }
      forEach(VV) {
        for (const [GV, FV] of this.$items) VV(FV, GV, this)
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
      setIndex(VV, GV) {}
      getIndex(VV) {
        return VV
      } [MV](VV) {
        return this.$items.get(VV)
      } [LV](VV) {
        const GV = this.$items.get(VV);
        void 0 !== GV && (this._itemIndex.delete(GV), this.$items.delete(VV))
      } [jV]() {} [YV]() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const VV = [];
        return this.forEach((GV => {
          VV.push("function" === typeof GV?.toJSON ? GV.toJSON() : GV)
        })), VV
      }
      clone(VV) {
        if (VV) {
          return Object.assign(new Kk, this)
        }
        const GV = new Kk;
        return GV.maxPerTick = this.maxPerTick, this.forEach((VV => {
          GV.add("function" === typeof VV?.clone ? VV.clone() : VV)
        })), GV
      }
      _dropView(VV) {
        CG(this, VV)
      }
      _unregister() {}
    }
    tG("stream", {
      constructor: Kk
    });
    class yk {
      [tV] = !0;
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
      constructor(VV) {
        this._type = VV
      }
      default (VV) {
        return this._default = VV, this._hasDefault = !0, this
      }
      view(VV) {
        return this._view = VV ?? -1, this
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
        const VV = this._type;
        if (VV && "object" === typeof VV && void 0 !== VV.array) throw new Error(AG);
        return this._stream = !0, this
      }
      priority(VV) {
        return this._streamPriority = VV, this
      }
      deprecated() {
        let VV = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._deprecated = !0, this._deprecatedThrows = VV, this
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

    function Ik(VV) {
      return null != VV && !0 === VV[tV]
    }

    function dk(VV) {
      return () => new yk(VV)
    }

    function Xk(VV) {
      if (Ik(VV)) {
        const GV = VV._type;
        throw new Error(`t.array/map/set/collection(): a t.* builder is not a valid element type \u2014 ${"string"===typeof GV?`use the type name instead: t.array("${GV}")`:'collections accept a Schema class or a primitive type name ("string", "number", \u2026)'}.`)
      }
      return VV
    }

    function Mk(VV) {
      return new yk({
        quantized: JG(VV)
      })
    }
    const Lk = Object.freeze({
        string: dk("string"),
        number: dk("number"),
        boolean: dk("boolean"),
        int8: dk("int8"),
        uint8: dk("uint8"),
        int16: dk("int16"),
        uint16: dk("uint16"),
        int32: dk("int32"),
        uint32: dk("uint32"),
        int64: dk("int64"),
        uint64: dk("uint64"),
        float32: dk("float32"),
        float64: dk("float64"),
        bigint64: dk("bigint64"),
        biguint64: dk("biguint64"),
        ref: VV => new yk(VV),
        array: VV => new yk({
          array: Xk(VV)
        }),
        map: VV => new yk({
          map: Xk(VV)
        }),
        set: VV => new yk({
          set: Xk(VV)
        }),
        collection: VV => new yk({
          collection: Xk(VV)
        }),
        stream: VV => {
          const GV = new yk({
            stream: Xk(VV)
          });
          return GV._stream = !0, GV
        },
        quantized: Mk,
        angle: VV => Mk({
          min: 0,
          max: 2 * Math.PI,
          mode: "wrap",
          bits: VV?.bits ?? 16
        })
      }),
      jk = -1;

    function Rk(VV) {
      return WG.register(VV), VV
    }

    function ek() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jk;
      return function(GV, FV) {
        const kV = sG.initialize(GV.constructor);
        sG.setTag(kV, FV, VV)
      }
    }

    function gk(VV, GV) {
      const FV = sG.initialize(VV.constructor);
      sG.setUnreliable(FV, GV)
    }

    function Yk(VV, GV) {
      const FV = sG.initialize(VV.constructor);
      sG.setPatchOnly(FV, GV)
    }

    function wk(VV, GV) {
      const FV = sG.initialize(VV.constructor);
      sG.setFullStateOnly(FV, GV)
    }

    function Ok(VV, GV) {
      return function(FV, kV) {
        const iV = FV.constructor;
        if (!VV) throw new Error(`${iV.name}: @type() reference provided for "${kV}" is undefined. Make sure you don't have any circular dependencies.`);
        VV = SG(VV, `${iV.name}.${kV}`), WG.register(iV);
        const lV = Object.getPrototypeOf(iV)[Symbol.metadata],
          fV = sG.initialize(iV);
        let KV = fV[kV];
        if (void 0 !== fV[KV]) {
          if (fV[KV].deprecated) return;
          if (void 0 !== fV[KV].type) {
            const VV = new Error(`@colyseus/schema: Duplicate '${kV}' definition on '${iV.name}'.\nCheck @type() annotation`);
            throw new Error(`${VV.message} ${VV.stack.split("\n")[4].trim()}`)
          }
        } else KV = fV[cV] ?? (lV && lV[cV]) ?? -1, KV++;
        if (GV && GV.manual) sG.addField(fV, KV, kV, VV, {
          enumerable: !0,
          configurable: !0,
          writable: !0
        });
        else {
          const {
            complexTypeKlass: GV,
            childType: FV
          } = vG(VV);
          sG.addField(fV, KV, kV, VV, qk(kV, KV, FV, GV))
        }
        fV[qV][kV] && Object.defineProperty(FV, kV, fV[qV][kV]), ("string" === typeof VV || EG(VV)) && (fV[TV] || Object.defineProperty(fV, TV, {
          value: [],
          enumerable: !1,
          configurable: !0,
          writable: !0
        }), fV[TV][KV] = "string" === typeof VV ? GG[VV] : ZG(VV.quantized))
      }
    }
    const tk = {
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

    function qk(VV, GV, FV, kV) {
      let lV;
      return lV = kV ? function(VV, GV, FV, kV) {
        const lV = kV.constructor === Fk,
          fV = kV.constructor === ik;
        return function(VV) {
          const kV = this[OV],
            KV = kV[GV];
          if (VV !== KV) {
            if (void 0 !== VV && null !== VV) {
              if (!lV || VV instanceof Fk)
                if (!fV || VV instanceof ik) VV[eV] = FV;
                else {
                  const GV = new ik;
                  if (GV[eV] = FV, VV instanceof Map) VV.forEach(((VV, FV) => GV.set(FV, VV)));
                  else
                    for (const FV in VV) GV.set(FV, VV[FV]);
                  VV = GV
                }
              else {
                const GV = new Fk;
                GV[eV] = FV, GV.push(...VV), VV = GV
              }
              const kV = this[RV],
                IV = this.constructor;
              void 0 !== KV && null !== KV && KV[RV] ? (kV.root?.remove(KV[RV]), IV[yV](kV, GV, iV.DELETE_AND_ADD)) : IV[yV](kV, GV, iV.ADD), VV[RV]?.setParent(this, kV.root, GV)
            } else void 0 !== KV && null !== KV && this[RV].delete(GV);
            kV[GV] = VV
          }
        }
      }(0, GV, FV, kV) : "string" === typeof FV ? function(VV, GV, FV) {
        const kV = tk[FV],
          lV = "string" === FV,
          fV = "boolean" === FV;
        return function(FV) {
          const KV = this[OV],
            IV = KV[GV];
          if (FV !== IV) {
            if (void 0 !== FV && null !== FV) {
              if (!fV && void 0 !== kV && typeof FV !== kV && (!lV || null !== FV)) {
                const GV = FV && FV.constructor ? ` (${FV.constructor.name})` : "";
                throw new hF(`a '${kV}' was expected, but '${JSON.stringify(FV)}'${GV} was provided in ${this.constructor.name}#${VV}`)
              }
              this.constructor[yV](this[RV], GV, iV.ADD)
            } else void 0 !== IV && null !== IV && this[RV].delete(GV);
            KV[GV] = FV
          }
        }
      }(VV, GV, FV) : EG(FV) ? function(VV, GV, FV) {
        return function(kV) {
          const lV = this[OV],
            fV = lV[GV];
          if (void 0 !== kV && null !== kV) {
            if ("number" !== typeof kV) throw new hF(`a 'number' was expected, but '${JSON.stringify(kV)}' was provided in ${this.constructor.name}#${VV}`);
            if ((kV = rG(FV, uG(FV, kV))) === fV) return;
            this.constructor[yV](this[RV], GV, iV.ADD)
          } else {
            if (kV === fV) return;
            void 0 !== fV && null !== fV && this[RV].delete(GV)
          }
          lV[GV] = kV
        }
      }(VV, GV, FV.quantized) : function(VV, GV, FV) {
        return function(kV) {
          const lV = this[OV],
            fV = lV[GV];
          if (kV !== fV) {
            if (void 0 !== kV && null !== kV) {
              QF(kV, FV, this, VV);
              const lV = this[RV],
                KV = this.constructor;
              void 0 !== fV && null !== fV && fV[RV] ? (lV.root?.remove(fV[RV]), KV[yV](lV, GV, iV.DELETE_AND_ADD)) : KV[yV](lV, GV, iV.ADD), kV[RV]?.setParent(this, lV.root, GV)
            } else void 0 !== fV && null !== fV && this[RV].delete(GV);
            lV[GV] = kV
          }
        }
      }(VV, GV, FV), {
        get: function() {
          return this[OV][GV]
        },
        set: lV,
        enumerable: !0,
        configurable: !0
      }
    }

    function Ak() {
      let VV = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return function(GV, FV) {
        const kV = sG.initialize(GV.constructor);
        sG.setDeprecated(kV, FV), VV && (kV[qV] ??= {}, kV[qV][FV] = {
          get: function() {
            throw new Error(`${FV} is deprecated.`)
          },
          set: function(VV) {},
          enumerable: !1,
          configurable: !0
        }, Object.defineProperty(GV, FV, kV[qV][FV]))
      }
    }
    let Tk = !1;

    function ck(VV, GV, FV) {
      Tk || (Tk = !0, console.warn("@colyseus/schema: defineTypes() is deprecated and will be removed in a future release. Use schema() with t.* field builders instead \u2192 https://docs.colyseus.io/state/schema"));
      for (let kV in GV) Ok(GV[kV], FV)(VV.prototype, kV);
      return VV
    }

    function pk(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Bk;
      if (null == VV || "object" !== typeof VV) throw new Error(`schema(): first argument must be a fields object (got ${typeof VV}).`);
      const kV = {},
        iV = {},
        lV = {},
        fV = {},
        KV = (VV, GV) => {
          if (GV.hasDefault)((VV, GV) => {
            "function" === typeof GV ? fV[VV] = GV : GV && "function" === typeof GV.clone ? fV[VV] = () => GV.clone() : lV[VV] = GV
          })(VV, GV.default);
          else if (!GV.optional) {
            const FV = function(VV) {
              if (VV && "object" === typeof VV) {
                if (void 0 !== VV.array) return () => new Fk;
                if (void 0 !== VV.map) return () => new ik;
                if (void 0 !== VV.set) return () => new fk;
                if (void 0 !== VV.collection) return () => new lk;
                if (void 0 !== VV.stream) return () => new Kk
              } else if ("function" === typeof VV && Bk.is(VV) && (!VV.prototype.initialize || 0 === VV.prototype.initialize.length)) return () => new VV
            }(GV.type);
            FV && (fV[VV] = FV)
          }
        },
        yV = {},
        IV = [],
        dV = [],
        XV = {},
        MV = [],
        LV = [],
        jV = {},
        RV = [];
      for (const OV in VV) {
        const FV = VV[OV],
          lV = `schema(${GV?`'${GV}'`:""}): field '${OV}'`;
        if (Ik(FV)) {
          const VV = FV.toDefinition();
          if (VV.noSync) {
            if (void 0 !== VV.view || VV.unreliable || VV.patchOnly || VV.fullStateOnly || VV.stream) throw new Error(`${lV} uses .noSync() together with a sync-only modifier (.view/.unreliable/.patchOnly/.fullStateOnly/.stream). A local-only field cannot be synchronized.`);
            KV(OV, VV);
            continue
          }
          if (VV.patchOnly && VV.fullStateOnly) throw new Error(`${lV} uses .patchOnly() together with .fullStateOnly(). Those are the only two delivery channels, so the field would never reach a client \u2014 use .noSync() if that is intended.`);
          const GV = SG(VV.type, lV);
          if ("function" === typeof GV && !Bk.is(GV)) throw new Error(`${lV} is a synced ref to non-Schema class '${GV.name||"(anonymous)"}' \u2014 use .noSync(), or Metadata.setFields().`);
          kV[OV] = GV, void 0 !== VV.view && (yV[OV] = VV.view), VV.unreliable && IV.push(OV), VV.patchOnly && dV.push(OV), VV.deprecated && (XV[OV] = VV.deprecatedThrows), VV.fullStateOnly && MV.push(OV), VV.stream && LV.push(OV), void 0 !== VV.streamPriority && (jV[OV] = VV.streamPriority), VV.optional && RV.push(OV), KV(OV, VV)
        } else {
          if ("function" !== typeof FV) throw new Error(`${lV} must be a t.* builder, Schema subclass, or method (got ${typeof FV}).`);
          Bk.is(FV) ? (kV[OV] = FV, FV.prototype.initialize && 0 !== FV.prototype.initialize.length || (fV[OV] = () => new FV)) : iV[OV] = FV
        }
      }
      const eV = VV => {
          for (const GV in lV) VV[GV] = lV[GV];
          for (const GV in fV) VV[GV] = fV[GV]()
        },
        gV = () => {
          const VV = {};
          return eV(VV), VV
        },
        YV = "function" === typeof iV.initialize,
        wV = iV.initialize ?? FV._initialize,
        oV = class extends FV {
          constructor() {
            for (var VV = arguments.length, GV = new Array(VV), FV = 0; FV < VV; FV++) GV[FV] = arguments[FV];
            const iV = GV[0];
            void 0 === iV ? (super(), eV(this)) : super(Object.assign(gV(), YV ? (VV => {
              const GV = Object.keys(kV),
                FV = {};
              for (const kV in VV) GV.includes(kV) || (FV[kV] = VV[kV]);
              return FV
            })(iV) : iV)), wV && new.target === oV && wV.apply(this, GV)
          }
        };
      GV && Object.defineProperty(oV, "name", {
        value: GV
      }), sG.setFields(oV, kV), oV._getDefaultValues = gV, oV._initialize = wV, Object.assign(oV.prototype, iV);
      for (const OV in yV) ek(yV[OV])(oV.prototype, OV);
      for (const OV of IV) gk(oV.prototype, OV);
      for (const OV of dV) Yk(oV.prototype, OV);
      for (const OV in XV) Ak(XV[OV])(oV.prototype, OV);
      if (MV.length > 0 || LV.length > 0) {
        const VV = oV[Symbol.metadata];
        for (const GV of MV) sG.setFullStateOnly(VV, GV);
        for (const GV of LV) sG.setStream(VV, GV);
        for (const GV in jV) sG.setStreamPriority(VV, GV, jV[GV])
      }
      if (RV.length > 0) {
        const VV = oV[Symbol.metadata];
        for (const GV of RV) VV[VV[GV]].optional = !0
      }
      return oV.extend = (VV, GV) => pk(VV, GV, oV), oV
    }

    function ak(VV) {
      const GV = VV[RV].root,
        FV = {
          ops: {},
          refs: []
        };
      let kV = GV.changes.next;
      for (; kV;) {
        const VV = kV.changeTree;
        void 0 !== VV ? (FV.refs.push(`refId#${VV.ref[KV]}`), VV.forEach(((VV, GV) => {
          if (VV < 0 || !GV) return;
          const kV = iV[GV];
          FV.ops[kV] || (FV.ops[kV] = 0), FV.ops[kV]++
        })), kV = kV.next) : kV = kV.next
      }
      return FV
    }
    class Bk {
      static[IV] = UF;
      static[dV] = NF;
      [KV];
      [OV];
      static initialize(VV) {
        Object.defineProperty(VV, RV, {
          value: new BF(VV),
          enumerable: !1,
          writable: !0
        }), VV[OV] = []
      }
      static initializeForDecoder() {
        const VV = Object.create(this.prototype);
        return DF(VV), VV[OV] = [], VV
      }
      static reset(VV) {
        const GV = VV?.[RV];
        if (void 0 === GV || "function" !== typeof GV.recycle) throw new Error("@colyseus/schema: Schema.reset() requires a tracked (encoder-side) instance.");
        if (void 0 !== GV.extraParents) throw new Error(`@colyseus/schema: cannot reset a shared instance (${VV.constructor.name}) with multiple parents.`);
        VV[wV]()
      } [wV]() {
        const VV = this.constructor[Symbol.metadata],
          GV = VV?.[pV] ?? [],
          FV = this[OV];
        for (let kV = 0; kV < GV.length; kV++) {
          const VV = FV[GV[kV]];
          VV?.[wV]?.()
        }
        this[RV].recycle(), this[KV] = void 0
      }
      static is(VV) {
        const GV = VV[Symbol.metadata];
        return "object" === typeof GV && null !== GV
      }
      static isSchema(VV) {
        return "function" === typeof VV?.assign
      }
      static[yV](VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : iV.ADD;
        VV.change(GV, FV)
      }
      static[XV](VV, GV, FV) {
        const kV = VV.constructor[Symbol.metadata],
          iV = kV[GV]?.tag;
        return void 0 === FV ? void 0 === iV : void 0 === iV || (iV === jk ? FV.isChangeTreeVisible(VV[RV]) : FV.hasTagOnTree(VV[RV], iV))
      }
      constructor(VV) {
        Bk.initialize(this), VV && Bk.assignProps(this, VV)
      }
      assign(VV) {
        return Bk.assignProps(this, VV), this
      }
      static assignProps(VV, GV) {
        const FV = VV.constructor[Symbol.metadata];
        if (FV && void 0 !== FV[cV])
          for (let iV = 0; iV <= FV[cV]; iV++) {
            const kV = FV[iV];
            if (!kV) continue;
            const lV = GV[kV.name];
            void 0 !== lV && (VV[kV.name] = lV)
          }
        const kV = Object.keys(GV);
        for (let iV = 0; iV < kV.length; iV++) {
          const lV = kV[iV];
          FV && void 0 !== FV[lV] || (VV[lV] = GV[lV])
        }
      }
      restore(VV) {
        const GV = this.constructor[Symbol.metadata];
        for (const FV in GV) {
          const kV = GV[FV],
            iV = kV.name,
            lV = kV.type,
            fV = VV[iV];
          if (void 0 !== fV && null !== fV)
            if ("string" === typeof lV) this[iV] = fV;
            else if (Bk.is(lV)) {
            const VV = new lV;
            VV.restore(fV), this[iV] = VV
          } else if ("object" === typeof lV) {
            const VV = Object.keys(lV)[0],
              GV = lV[VV];
            if ("map" === VV) {
              const VV = this[iV];
              for (const FV in fV)
                if (Bk.is(GV)) {
                  const kV = new GV;
                  kV.restore(fV[FV]), VV.set(FV, kV)
                } else VV.set(FV, fV[FV])
            } else if ("array" === VV) {
              const VV = this[iV];
              for (let FV = 0; FV < fV.length; FV++)
                if (Bk.is(GV)) {
                  const kV = new GV;
                  kV.restore(fV[FV]), VV.push(kV)
                } else VV.push(fV[FV])
            }
          }
        }
        return this
      }
      setDirty(VV, GV) {
        const FV = this.constructor[Symbol.metadata];
        this[RV].change(FV[FV[VV]].index, GV)
      }
      pauseTracking() {
        this[RV].pause()
      }
      resumeTracking() {
        this[RV].resume()
      }
      untracked(VV) {
        return this[RV].untracked(VV)
      }
      get isTrackingPaused() {
        return this[RV].paused
      }
      clone() {
        const VV = Object.create(this.constructor.prototype);
        Bk.initialize(VV);
        const GV = this.constructor[Symbol.metadata];
        for (const FV in GV) {
          const kV = GV[FV].name;
          "object" === typeof this[kV] && "function" === typeof this[kV]?.clone ? VV[kV] = this[kV].clone() : VV[kV] = this[kV]
        }
        return VV
      }
      toJSON() {
        const VV = {},
          GV = this.constructor[Symbol.metadata];
        for (const FV in GV) {
          const kV = GV[FV],
            iV = kV.name;
          kV.deprecated || null === this[iV] || "undefined" === typeof this[iV] || (VV[iV] = "function" === typeof this[iV].toJSON ? this[iV].toJSON() : this[iV])
        }
        return VV
      }
      discardAllChanges() {
        this[RV].discardAll()
      } [MV](VV) {
        return this[this.constructor[Symbol.metadata][VV].name]
      } [LV](VV) {
        this[this.constructor[Symbol.metadata][VV].name] = void 0
      }
      static debugRefIds(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          kV = arguments.length > 3 ? arguments[3] : void 0,
          iV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        const lV = GV ? ` - ${JSON.stringify(VV.toJSON())}` : "",
          fV = VV[RV],
          yV = VV[KV],
          IV = kV ? kV.root.refCount[yV] : fV.refCount,
          dV = IV > 1 ? ` [\xd7${IV}]` : "";
        let XV = `${function(VV){return new Array(VV).fill(0).map(((GV,FV)=>FV===VV-1?"\u2514\u2500 ":"   ")).join("")}(FV)}${iV}${VV.constructor.name} (refId: ${yV})${dV}${lV}\n`;
        return fV.forEachChild(((iV, lV) => {
          let fV = lV;
          "number" === typeof lV && VV.$indexes && (fV = VV.$indexes.get(lV) ?? lV);
          const KV = void 0 !== VV.forEach && void 0 !== fV ? `["${fV}"]: ` : "";
          XV += this.debugRefIds(iV.ref, GV, FV + 1, kV, KV)
        })), XV
      }
      static debugRefIdEncodingOrder(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "allChanges";
        const FV = [],
          kV = VV[RV];
        if ("changes" === GV) {
          let VV = kV.root.changes?.next;
          for (; VV;) VV.changeTree && FV.push(VV.changeTree.ref[KV]), VV = VV.next;
          return FV
        }
        const iV = "allFilteredChanges" === GV,
          lV = new Set,
          fV = VV => {
            lV.has(VV) || (lV.add(VV), VV.isFiltered === iV && FV.push(VV.ref[KV]), VV.forEachChild(((VV, GV) => fV(VV))))
          };
        return fV(kV), FV
      }
      static debugRefIdsFromDecoder(VV) {
        return this.debugRefIds(VV.state, !1, 0, VV)
      }
      static debugChanges(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const FV = VV[RV],
          kV = GV ? "allChanges" : "changes";
        let lV = `${VV.constructor.name} (${VV[KV]}) -> .${kV}:\n`;
        return GV ? FV.forEachLive((VV => {
          lV += `- [${VV}]: ADD (${JSON.stringify(FV.getValue(Number(VV),!0))})\n`
        })) : FV.forEach(((VV, GV) => {
          VV < 0 || !GV || (lV += `- [${VV}]: ${iV[GV]} (${JSON.stringify(FV.getValue(Number(VV),!1))})\n`)
        })), lV
      }
    }
    lV(Bk);
    const mk = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class Dk {
      types;
      nextUniqueId = 0;
      changeTrees = {};
      get refCount() {
        const VV = {};
        for (const GV in this.changeTrees) VV[GV] = this.changeTrees[GV].refCount;
        return VV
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
      enqueueFilterRefresh(VV) {
        this.types.hasFilters && (VV.flags & pF || (VV.flags |= pF, this.pendingFilterRefresh.push(VV)))
      }
      _nodePool = [];
      _nextViewId = 0;
      _freeViewIds = [];
      acquireViewId() {
        return this._freeViewIds.length > 0 ? this._freeViewIds.pop() : this._nextViewId++
      }
      releaseViewId(VV) {
        this._freeViewIds.push(VV)
      }
      activeViews = new Map;
      streamTrees = new Set;
      registerView(VV) {
        this.activeViews.set(VV.id, new WeakRef(VV))
      }
      unregisterView(VV) {
        this.activeViews.delete(VV.id);
        const GV = VV.id;
        for (const FV of this.streamTrees) FV._dropView(GV)
      }
      forEachActiveView(VV) {
        for (const [GV, FV] of this.activeViews) {
          const kV = FV.deref();
          if (void 0 !== kV) VV(kV);
          else {
            this.activeViews.delete(GV);
            for (const VV of this.streamTrees) VV._dropView(GV)
          }
        }
      }
      registerStream(VV) {
        this.streamTrees.add(VV)
      }
      unregisterStream(VV) {
        this.streamTrees.delete(VV)
      }
      constructor(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.types = VV, this.nextUniqueId = GV
      }
      add(VV) {
        const GV = VV.ref;
        void 0 === GV[KV] && (mk.value = this.nextUniqueId++, Object.defineProperty(GV, KV, mk));
        const FV = GV[KV],
          kV = void 0 === this.changeTrees[FV];
        kV && (this.changeTrees[FV] = VV), VV.needsRestage && (VV.needsRestage = !1, VV.forEachLiveWithCtx(VV, FF));
        const iV = kV ? 0 : VV.refCount;
        return VV.refCount = iV + 1, iV > 0 && this.enqueueFilterRefresh(VV), kV
      }
      remove(VV) {
        const GV = VV.refCount - 1;
        if (GV <= 0) {
          if (VV.root = void 0, delete this.changeTrees[VV.ref[KV]], VV.isStreamCollection) {
            const GV = VV.ref;
            GV._unregister?.(), this.unregisterStream(GV)
          }
          this.removeFromQueue(VV), this.removeFromUnreliableQueue(VV), VV.refCount = 0, VV.needsRestage = !0, VV.forEachChild(((GV, FV) => {
            GV.removeParent(VV.ref) && (void 0 === GV.parentRef || GV.refCount > 0 ? this.remove(GV) : this.moveNextToParent(GV))
          }))
        } else VV.refCount = GV, this.enqueueFilterRefresh(VV), this.recursivelyMoveNextToParent(VV);
        return GV
      }
      recursivelyMoveNextToParent(VV) {
        this.moveNextToParent(VV), VV.forEachChild(((VV, GV) => this.recursivelyMoveNextToParent(VV)))
      }
      moveNextToParent(VV) {
        VV.changesNode && this._moveNextToParentInList(this.changes, VV, VV.changesNode, "changesNode"), VV.unreliableChangesNode && this._moveNextToParentInList(this.unreliableChanges, VV, VV.unreliableChangesNode, "unreliableChangesNode")
      }
      _moveNextToParentInList(VV, GV, FV, kV) {
        const iV = GV.parent;
        if (!iV || !iV[RV]) return;
        const lV = iV[RV][kV];
        lV && lV !== FV && (FV.position > lV.position || (FV.prev ? FV.prev.next = FV.next : VV.next = FV.next, FV.next ? FV.next.prev = FV.prev : VV.tail = FV.prev, FV.prev = VV.tail, FV.next = void 0, VV.tail.next = FV, VV.tail = FV, FV.position = VV.nextPosition++))
      }
      enqueueChangeTree(VV) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VV.changesNode) || (VV.changesNode = this._appendToList(this.changes, VV))
      }
      enqueueUnreliable(VV) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VV.unreliableChangesNode) || (VV.unreliableChangesNode = this._appendToList(this.unreliableChanges, VV))
      }
      _appendToList(VV, GV) {
        const FV = this._nodePool;
        let kV;
        return FV.length > 0 ? (kV = FV.pop(), kV.changeTree = GV, kV.next = void 0, kV.prev = void 0) : kV = {
          changeTree: GV,
          next: void 0,
          prev: void 0,
          position: 0
        }, VV.next ? (kV.prev = VV.tail, VV.tail.next = kV, VV.tail = kV) : (VV.nextPosition = 0, VV.next = kV, VV.tail = kV), kV.position = VV.nextPosition++, kV
      }
      releaseNode(VV) {
        VV.changeTree = void 0, VV.prev = void 0, VV.next = void 0, this._nodePool.push(VV)
      }
      removeFromQueue(VV) {
        return this._removeNode(this.changes, VV, VV.changesNode, "changesNode")
      }
      removeFromUnreliableQueue(VV) {
        return this._removeNode(this.unreliableChanges, VV, VV.unreliableChangesNode, "unreliableChangesNode")
      }
      _removeNode(VV, GV, FV, kV) {
        return !(!FV || FV.changeTree !== GV) && (FV.prev ? FV.prev.next = FV.next : VV.next = FV.next, FV.next ? FV.next.prev = FV.prev : VV.tail = FV.prev, GV[kV] = void 0, this.releaseNode(FV), !0)
      }
    }

    function Ck(VV, GV) {
      if (-1 === GV || GV >= VV.length) return !1;
      const FV = VV.length - 1;
      for (let kV = GV; kV < FV; kV++) VV[kV] = VV[kV + 1];
      return VV.length = FV, !0
    }

    function Uk(VV, GV, FV) {
      const kV = ~FV,
        iV = VV.changeTrees;
      for (const lV in iV) {
        const VV = iV[lV],
          FV = VV.visibleViews;
        void 0 !== FV && GV < FV.length && (FV[GV] &= kV);
        const fV = VV.subscribedViews;
        void 0 !== fV && GV < fV.length && (fV[GV] &= kV);
        const KV = VV.tagViews;
        void 0 !== KV && KV.forEach((VV => {
          GV < VV.length && (VV[GV] &= kV)
        }))
      }
    }
    const Jk = new FinalizationRegistry((VV => {
      let {
        root: GV,
        id: FV,
        slot: kV,
        bit: iV
      } = VV;
      Uk(GV, kV, iV), GV.activeViews.delete(FV);
      for (const lV of GV.streamTrees) lV._dropView(FV);
      GV.releaseViewId(FV)
    }));

    function Ek(VV) {
      if (void 0 === VV) return "undefined";
      if (null === VV) return "null";
      const GV = typeof VV;
      return "string" === GV ? JSON.stringify(VV.length > 30 ? `${VV.slice(0,30)}\u2026` : VV) : "object" !== GV && "function" !== GV ? `${GV} ${String(VV)}` : Array.isArray(VV) ? `Array(${VV.length})` : VV.constructor?.name ?? "Object"
    }
    class uk {
      iterable;
      items;
      id = -1;
      _root;
      _slot = 0;
      _bit = 0;
      changes = new Map;
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.iterable = VV, VV && (this.items = [])
      }
      _bindRoot(VV) {
        void 0 === this._root && (this._root = VV, this.id = VV.acquireViewId(), this._slot = this.id >> 5, this._bit = 1 << (31 & this.id), VV.registerView(this), Jk.register(this, {
          root: VV,
          id: this.id,
          slot: this._slot,
          bit: this._bit
        }, this))
      }
      dispose() {
        void 0 !== this._root && (this._root.unregisterView(this), Uk(this._root, this._slot, this._bit), this._root.releaseViewId(this.id), Jk.unregister(this), this._root = void 0, this.id = -1)
      }
      isVisible(VV) {
        const GV = VV.visibleViews,
          FV = this._slot;
        return void 0 !== GV && FV < GV.length && 0 !== (GV[FV] & this._bit)
      }
      markVisible(VV) {
        const GV = this._slot;
        let FV = VV.visibleViews;
        for (void 0 === FV && (FV = VV.visibleViews = []); FV.length <= GV;) FV.push(0);
        FV[GV] |= this._bit
      }
      unmarkVisible(VV) {
        const GV = VV.visibleViews;
        if (void 0 === GV) return;
        const FV = this._slot;
        FV < GV.length && (GV[FV] &= ~this._bit)
      }
      isSubscribed(VV) {
        const GV = VV.subscribedViews,
          FV = this._slot;
        return void 0 !== GV && FV < GV.length && 0 !== (GV[FV] & this._bit)
      }
      _setSubscribed(VV) {
        const GV = this._slot;
        let FV = VV.subscribedViews;
        for (void 0 === FV && (FV = VV.subscribedViews = []); FV.length <= GV;) FV.push(0);
        FV[GV] |= this._bit
      }
      _clearSubscribed(VV) {
        const GV = VV.subscribedViews;
        if (void 0 === GV) return;
        const FV = this._slot;
        FV < GV.length && (GV[FV] &= ~this._bit)
      }
      hasTagOnTree(VV, GV) {
        const FV = VV.tagViews;
        if (void 0 === FV) return !1;
        const kV = this._slot,
          iV = this._bit;
        for (let lV = GV; 0 !== lV; lV &= lV - 1) {
          const VV = FV.get(lV & -lV);
          if (void 0 !== VV && kV < VV.length && 0 !== (VV[kV] & iV)) return !0
        }
        return !1
      }
      addTag(VV, GV) {
        if (GV === jk) return;
        let FV = VV.tagViews;
        void 0 === FV && (FV = VV.tagViews = new Map);
        const kV = this._slot,
          iV = this._bit;
        for (let lV = GV; lV > 0; lV &= lV - 1) {
          const VV = lV & -lV;
          let GV = FV.get(VV);
          for (void 0 === GV && (GV = [], FV.set(VV, GV)); GV.length <= kV;) GV.push(0);
          GV[kV] |= iV
        }
      }
      removeTag(VV, GV) {
        if (GV === jk) return;
        const FV = VV.tagViews;
        if (void 0 === FV) return;
        const kV = this._slot,
          iV = ~this._bit;
        for (let lV = GV; lV > 0; lV &= lV - 1) {
          const VV = FV.get(lV & -lV);
          void 0 !== VV && kV < VV.length && (VV[kV] &= iV)
        }
      }
      removeAllTagsOnTree(VV) {
        const GV = VV.tagViews;
        if (void 0 === GV) return;
        const FV = this._slot,
          kV = ~this._bit;
        GV.forEach((VV => {
          FV < VV.length && (VV[FV] &= kV)
        }))
      }
      add(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jk,
          FV = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        return this._add(VV, GV, FV, !1)
      }
      _addImmediate(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jk;
        this._add(VV, GV, !0, !0)
      }
      _add(VV, GV, FV, kV) {
        const lV = VV?.[RV];
        if (!lV) return console.warn(`StateView#add(): expected a Schema instance or collection, received ${Ek(VV)}`), !1;
        const fV = lV.parent;
        if (!fV && 0 !== VV[KV]) throw new Error(`Cannot add a detached instance to the StateView. Make sure to assign the "${lV.ref.constructor.name}" instance to the state before calling view.add()`);
        void 0 === this._root && void 0 !== lV.root && this._bindRoot(lV.root);
        const yV = fV?.[RV];
        if (!kV && yV?.isStreamCollection) return DG(fV, this.id, lV.parentIndex), !0;
        const IV = VV.constructor[Symbol.metadata],
          dV = this.isVisible(lV);
        if (!this.iterable || !FV || dV && -1 !== this.items.indexOf(VV) || this.items.push(VV), this.markVisible(lV), FV && fV && this.addParentOf(lV, GV), !kV && lV.isStreamCollection) return !0;
        if (GV === jk && lV.isNew) return this._markSubtreeVisible(lV, GV), !1;
        let XV = this.changes.get(VV[KV]);
        void 0 === XV && (XV = new Map, this.changes.set(VV[KV], XV));
        let MV = !1;
        const LV = lV.encDescriptor.tags;
        if (lV.forEachChild(((VV, FV) => {
            const kV = LV[FV];
            if (void 0 !== kV) {
              if (!(kV === jk || GV !== jk && 0 !== (kV & GV))) return
            }
            this.add(VV.ref, GV, !1) && (MV = !0)
          })), GV !== jk) {
          this.addTag(lV, GV);
          const VV = IV?.[BV];
          if (void 0 !== VV)
            for (let FV = GV; FV > 0; FV &= FV - 1) VV[FV & -FV]?.forEach((VV => {
              lV.getChange(VV) !== iV.DELETE && XV.set(VV, iV.ADD)
            }))
        }
        if ((GV === jk || !dV) && (!lV.isNew || MV))
          if (lV.isArray && "string" !== typeof lV.refTarget[eV]) lV.refTarget.items.length > 0 && (XV.set(-1, iV.ADD), MV = !0);
          else {
            const VV = lV.encDescriptor.tags;
            lV.forEachLive((FV => {
              const kV = VV[FV];
              (void 0 === kV || kV === jk || GV !== jk && 0 !== (kV & GV)) && (XV.set(FV, iV.ADD), MV = !0)
            }))
          } return MV
      }
      _markSubtreeVisible(VV, GV) {
        const FV = VV.encDescriptor.tags;
        VV.forEachChild(((VV, kV) => {
          const iV = FV[kV];
          if (void 0 !== iV) {
            if (!(iV === jk || GV !== jk && 0 !== (iV & GV))) return
          }
          VV.isNew ? (this.markVisible(VV), this._markSubtreeVisible(VV, GV)) : this._add(VV.ref, GV, !1, !1)
        }))
      }
      addParentOf(VV, GV) {
        const FV = VV.parent[RV],
          kV = VV.parentIndex;
        this.isVisible(FV) || this.markVisible(FV);
        const lV = FV.parent?.[RV];
        if (lV && this.addParentOf(FV, GV), FV.hasFilteredFields && FV.getChange(kV) !== iV.DELETE) {
          let lV = this.changes.get(FV.ref[KV]);
          void 0 === lV && (lV = new Map, this.changes.set(FV.ref[KV], lV));
          const fV = FV.encDescriptor.tags[kV];
          void 0 !== fV && fV !== jk && 0 !== (fV & GV) && this.addTag(FV, GV), lV.set(FV.isArray ? VV : kV, iV.ADD)
        }
      }
      _touchAncestorsOf(VV) {
        let GV = VV.parent?.[RV];
        if (void 0 === GV) return;
        const FV = [];
        for (; void 0 !== GV;) {
          if (GV.hasFilteredFields) {
            const VV = GV.ref[KV];
            if (this.changes.has(VV)) break;
            FV.push(GV)
          }
          GV = GV.parent?.[RV]
        }
        for (let kV = FV.length - 1; kV >= 0; kV--) this.changes.set(FV[kV].ref[KV], new Map)
      }
      remove(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jk,
          FV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const kV = VV?.[RV];
        if (!kV) return console.warn(`StateView#remove(): expected a Schema instance or collection, received ${Ek(VV)}`), this;
        const lV = kV.parent?.[RV];
        if (lV?.isStreamCollection) return this.unmarkVisible(kV), this.iterable && !FV && Ck(this.items, this.items.indexOf(VV)),
          function(VV, GV, FV, kV, lV) {
            const fV = VV._stream;
            if (void 0 === fV) return !1;
            const KV = fV.pendingByView.get(GV);
            if (KV?.has(kV)) return KV.delete(kV), !1;
            const yV = fV.sentByView.get(GV);
            if (yV?.has(kV)) {
              yV.delete(kV);
              let VV = lV.get(FV);
              return void 0 === VV && (VV = new Map, lV.set(FV, VV)), VV.set(kV, iV.DELETE), !0
            }
          }(kV.parent, this.id, kV.parent[KV], kV.parentIndex, this.changes), this._recursiveDeleteVisibleChangeTree(kV), this;
        if (kV.isStreamCollection) {
          this.unmarkVisible(kV), this.iterable && !FV && Ck(this.items, this.items.indexOf(VV));
          const GV = kV.ref,
            lV = GV._stream;
          if (void 0 !== lV) {
            lV.pendingByView.get(this.id)?.clear();
            const VV = lV.sentByView.get(this.id);
            if (void 0 !== VV && VV.size > 0) {
              const FV = GV[KV];
              let kV = this.changes.get(FV);
              void 0 === kV && (kV = new Map, this.changes.set(FV, kV));
              for (const GV of VV) kV.set(GV, iV.DELETE);
              VV.clear()
            }
          }
          return this
        }
        this.unmarkVisible(kV), this.iterable && !FV && Ck(this.items, this.items.indexOf(VV));
        const fV = kV.ref,
          yV = fV.constructor[Symbol.metadata],
          IV = fV[KV];
        this._touchAncestorsOf(kV);
        let dV = this.changes.get(IV);
        if (void 0 === dV && (dV = new Map, this.changes.set(IV, dV)), GV === jk) {
          const VV = kV.parent;
          if (VV && !sG.isValidInstance(VV) && kV.isFiltered) {
            const GV = lV.isArray ? kV : kV.parentIndex,
              FV = VV[KV];
            let fV = this.changes.get(FV);
            void 0 === fV ? (fV = new Map, this.changes.set(FV, fV)) : fV.get(GV) === iV.ADD && this._dropPendingEntries(kV), fV.set(GV, iV.DELETE), this._recursiveDeleteVisibleChangeTree(kV)
          } else yV?.[aV]?.forEach((VV => this._removeViewField(kV, dV, VV)))
        } else {
          const VV = yV?.[BV];
          if (void 0 !== VV)
            for (let FV = GV; FV > 0; FV &= FV - 1) VV[FV & -FV]?.forEach((VV => this._removeViewField(kV, dV, VV)))
        }
        return void 0 === GV ? this.removeAllTagsOnTree(kV) : this.removeTag(kV, GV), this
      }
      has(VV) {
        return this.isVisible(VV[RV])
      }
      hasTag(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jk;
        return this.hasTagOnTree(VV[RV], GV)
      }
      subscribe(VV, GV) {
        const FV = VV?.[RV];
        if (!FV) return console.warn(`StateView#subscribe(): expected a Schema collection, received ${Ek(VV)}`), this;
        if (void 0 === this._root && void 0 !== FV.root && this._bindRoot(FV.root), void 0 !== GV)
          if (FV.isStreamCollection) {
            const FV = cG(VV);
            null === GV ? FV.priorityByView?.delete(this.id) : (FV.priorityByView ??= new Map).set(this.id, GV)
          } else {
            const GV = VV?.constructor?.name ?? "collection",
              kV = FV.parent;
            if (void 0 === kV) console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 this ${GV} is not attached to a state yet, so it cannot be identified as a stream. Subscribe after assigning it to the state.`);
            else {
              const VV = kV?.constructor?.[Symbol.metadata]?.[FV.parentIndex]?.name,
                iV = VV ? `${kV.constructor.name}#${VV}` : GV;
              console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 ${iV} is a ${GV}, not a streaming collection. Declare the field with .stream() (e.g. t.map(X).stream()) or use t.stream(X) to enable priority batching.`)
            }
          } if (this.isSubscribed(FV)) return this;
        const kV = void 0 !== FV.parent && !this.isVisible(FV);
        if (kV ? (this.addParentOf(FV, jk), this._add(VV, jk, !1, !1)) : this.markVisible(FV), this._setSubscribed(FV), FV.isStreamCollection) {
          const GV = VV;
          FV.forEachChild(((VV, FV) => {
            DG(GV, this.id, FV)
          }))
        } else kV || FV.forEachChild((VV => {
          this.markVisible(VV)
        }));
        return this
      }
      unsubscribe(VV) {
        const GV = VV?.[RV];
        if (!GV) return console.warn(`StateView#unsubscribe(): expected a Schema collection, received ${Ek(VV)}`), this;
        if (!this.isSubscribed(GV)) return this;
        this._clearSubscribed(GV);
        const FV = GV.ref[KV];
        if (GV.isStreamCollection) {
          const GV = VV._stream;
          if (void 0 !== GV) {
            GV.pendingByView.get(this.id)?.clear();
            const VV = GV.sentByView.get(this.id);
            if (void 0 !== VV && VV.size > 0) {
              let GV = this.changes.get(FV);
              void 0 === GV && (GV = new Map, this.changes.set(FV, GV));
              for (const FV of VV) GV.set(FV, iV.DELETE);
              VV.clear()
            }
          }
        } else {
          const VV = GV.isArray;
          let kV = this.changes.get(FV);
          GV.forEachChild(((GV, lV) => {
            void 0 === kV && (kV = new Map, this.changes.set(FV, kV)), kV.set(VV ? GV : lV, iV.DELETE), this.unmarkVisible(GV)
          }))
        }
        return this.unmarkVisible(GV), this
      }
      clear() {
        if (!this.iterable) throw new Error("StateView#clear() is only available for iterable StateView's. Use StateView(iterable: true) constructor.");
        for (let VV = 0, GV = this.items.length; VV < GV; VV++) this.remove(this.items[VV], jk, !0);
        this.items.length = 0
      }
      isChangeTreeVisible(VV) {
        let GV = this.isVisible(VV);
        if (!GV && VV.isVisibilitySharedWithParent)
          if (this.isVisible(VV.parent[RV])) this.markVisible(VV), GV = !0;
          else
            for (let FV = VV.extraParents; void 0 !== FV; FV = FV.next) {
              const kV = FV.ref[RV];
              if (kV.isFiltered && this.isVisible(kV)) {
                this.markVisible(VV), GV = !0;
                break
              }
            }
        return GV
      }
      _recursiveDeleteVisibleChangeTree(VV) {
        VV.forEachChild((VV => {
          this.unmarkVisible(VV), this._recursiveDeleteVisibleChangeTree(VV)
        }))
      }
      _dropPendingEntries(VV) {
        this.changes.delete(VV.ref[KV]), VV.forEachChild((VV => this._dropPendingEntries(VV)))
      }
      _removeViewField(VV, GV, FV) {
        const kV = GV.get(FV) === iV.ADD;
        GV.set(FV, iV.DELETE);
        const lV = VV.ref[VV.encDescriptor.names[FV]],
          fV = lV?.[RV];
        fV && (this.unmarkVisible(fV), this._recursiveDeleteVisibleChangeTree(fV), kV && this._dropPendingEntries(fV))
      }
    }

    function rk(VV) {
      VV.structSwitchEmitted || (VV.shouldEmitSwitch && (VV.buffer[VV.it.offset++] = 255, GG.number(VV.buffer, VV.ref[KV], VV.it)), VV.structSwitchEmitted = !0)
    }

    function Zk(VV, GV) {
      Sk(VV, GV, iV.ADD)
    }

    function Wk(VV, GV) {
      if (GV._fullSyncGen === VV.gen) return;
      GV._fullSyncGen = VV.gen;
      if (!VV.hasView || VV.view.isChangeTreeVisible(GV)) {
        const FV = GV.encDescriptor;
        VV.changeTree = GV, VV.ref = GV.ref, VV.encoder = FV.encoder, VV.filter = FV.filter, VV.metadata = FV.metadata, VV.treeIsFiltered = GV.isFiltered, VV.isSchema = FV.isSchema, VV.filterBitmask = FV.filterBitmask, VV.tags = FV.tags, VV.structSwitchEmitted = !1, VV.shouldEmitSwitch = VV.hasView || VV.it.offset > VV.initialOffset || GV !== VV.rootChangeTree, GV.isArray && GV.collDirty.size > 0 && (GV.flags |= 512), iF(GV, VV, Zk)
      }
      gF(GV, VV, vk)
    }

    function vk(VV, GV, FV) {
      Wk(VV, GV)
    }

    function Sk(VV, GV, FV) {
      if (GV < 0) {
        if (VV.treeIsFiltered !== VV.emitFiltered) return;
        return rk(VV), void(VV.buffer[VV.it.offset++] = 255 & Math.abs(GV))
      }
      if ((VV.isSchema ? VV.treeIsFiltered || (GV < 32 ? 0 !== (VV.filterBitmask & 1 << GV) : void 0 !== VV.tags[GV]) : VV.treeIsFiltered) !== VV.emitFiltered) return;
      const kV = VV.isEncodeAll ? iV.ADD : FV;
      void 0 !== kV && (void 0 === VV.filter || VV.filter(VV.ref, GV, VV.view)) && (rk(VV), VV.encoder(VV.self, VV.buffer, VV.changeTree, GV, kV, VV.it, VV.isEncodeAll, VV.hasView, VV.metadata))
    }

    function Pk(VV, GV) {
      const FV = new Uint8Array(VV.length + GV.length);
      return FV.set(VV, 0), FV.set(GV, VV.length), FV
    }
    class Hk {
      static BUFFER_SIZE = 16384;
      sharedBuffer = new Uint8Array(Hk.BUFFER_SIZE);
      context;
      state;
      root;
      constructor(VV, GV) {
        this.context = WG.cache(VV.constructor), this.root = GV ?? new Dk(this.context), this.setState(VV)
      }
      setState(VV) {
        this.state = VV, this.state[RV].setRoot(this.root)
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
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          GV = arguments.length > 1 ? arguments[1] : void 0,
          FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : VV.offset;
        return this._encodeChannel(VV, GV, FV, kV, !1)
      }
      encodeUnreliable() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          GV = arguments.length > 1 ? arguments[1] : void 0,
          FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : VV.offset;
        return this._encodeChannel(VV, GV, FV, kV, !0)
      }
      _encodeChannel(VV, GV, FV, kV, iV) {
        this.root.pendingFilterRefresh.length > 0 && fF(this.root);
        const lV = void 0 !== GV,
          fV = this.state[RV],
          KV = this._encodeCtx;
        KV.self = this, KV.buffer = FV, KV.it = VV, KV.view = GV, KV.isEncodeAll = !1, KV.hasView = lV, KV.emitFiltered = lV;
        let yV = iV ? this.root.unreliableChanges : this.root.changes;
        for (; yV = yV.next;) {
          const FV = yV.changeTree;
          if (lV && !GV.isChangeTreeVisible(FV)) continue;
          const IV = iV ? FV.unreliableRecorder : FV;
          if (!IV || !IV.has()) continue;
          const dV = FV.encDescriptor;
          KV.changeTree = FV, KV.ref = FV.ref, KV.encoder = dV.encoder, KV.filter = dV.filter, KV.metadata = dV.metadata, KV.treeIsFiltered = FV.isFiltered, KV.isSchema = dV.isSchema, KV.filterBitmask = dV.filterBitmask, KV.tags = dV.tags, KV.structSwitchEmitted = !1, KV.isRootTree = FV === fV, KV.shouldEmitSwitch = lV || VV.offset > kV || !KV.isRootTree, IV.forEachWithCtx(KV, Sk)
        }
        return iV || lV || !this._isStreamBroadcastMode || this._emitStreamBroadcast(FV, VV), VV.offset > FV.byteLength ? (FV = this._resizeBuffer(FV, VV.offset), VV.offset = kV, this._encodeChannel(VV, GV, FV, kV, iV)) : FV.subarray(0, VV.offset)
      }
      encodeFullSync(VV, GV, FV, kV) {
        let iV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : VV.offset;
        this.root.pendingFilterRefresh.length > 0 && fF(this.root);
        const lV = void 0 !== kV,
          fV = this.state[RV],
          KV = this._encodeCtx;
        return KV.self = this, KV.buffer = GV, KV.it = VV, KV.view = kV, KV.isEncodeAll = !0, KV.hasView = lV, KV.emitFiltered = FV, KV.gen = ++this._fullSyncGen, KV.initialOffset = iV, KV.rootChangeTree = fV, Wk(KV, fV), VV.offset > GV.byteLength ? (GV = this._resizeBuffer(GV, VV.offset), VV.offset = iV, this.encodeFullSync(VV, GV, FV, kV, iV)) : GV.subarray(0, VV.offset)
      }
      _resizeBuffer(VV, GV) {
        const FV = Math.ceil(GV / Hk.BUFFER_SIZE) * Hk.BUFFER_SIZE,
          kV = new Uint8Array(FV);
        return kV.set(VV), VV === this.sharedBuffer && (this.sharedBuffer = kV), kV
      }
      encodeAll() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.sharedBuffer;
        return this.encodeFullSync(VV, GV, !1)
      }
      encodeAllView(VV, GV, FV) {
        let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const iV = FV.offset;
        return kV = this.encodeFullSync(FV, kV, !0, VV, iV), Pk(kV.subarray(0, GV), kV.subarray(iV, FV.offset))
      }
      ensureCapacity(VV, GV) {
        if (GV + Hk.BUFFER_SIZE <= VV.byteLength) return VV;
        const FV = Math.ceil((GV + Hk.BUFFER_SIZE) / Hk.BUFFER_SIZE) * Hk.BUFFER_SIZE,
          kV = new Uint8Array(FV);
        return kV.set(VV.subarray(0, GV)), VV === this.sharedBuffer && (this.sharedBuffer = kV), kV
      }
      encodeView(VV, GV, FV) {
        let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer,
          lV = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const fV = FV.offset;
        this._emitStreamPriority(VV);
        for (const yV of VV.changes.keys()) {
          const GV = VV.changes.get(yV),
            lV = this.root.changeTrees[yV];
          if (void 0 === lV) {
            VV.changes.delete(yV);
            continue
          }
          if (0 === GV.size) continue;
          const fV = lV.encDescriptor,
            IV = fV.encoder,
            dV = fV.metadata,
            XV = lV.ref,
            LV = lV.refTarget;
          kV = this.ensureCapacity(kV, FV.offset), kV[FV.offset++] = 255, GG.number(kV, XV[KV], FV);
          for (const [yV, jV] of GV) {
            let GV;
            if (-1 === yV) {
              const VV = LV.tmpItems,
                GV = LV.deletedIndexes;
              for (let fV = 0; fV < VV.length; fV++) void 0 !== VV[fV] && !0 !== GV[fV] && IV(this, kV, lV, fV, iV.ADD, FV, !1, !0, dV);
              continue
            }
            if ("number" === typeof yV) GV = yV;
            else {
              const FV = yV.indexInParent(XV);
              if (void 0 === FV) continue;
              if (GV = FV, jV === iV.ADD && lV.getChange(GV) === iV.DELETE) {
                VV.changes.delete(yV.ref[KV]);
                continue
              }
            }
            IV(this, kV, lV, GV, void 0 !== LV[MV](GV) && jV || iV.DELETE, FV, !1, !0, dV)
          }
        }
        return VV.changes.clear(), kV = this.encode(FV, VV, kV), lV ? Pk(kV.subarray(0, GV), kV.subarray(fV, FV.offset)) : kV.subarray(fV, FV.offset)
      }
      encodeUnreliableView(VV, GV, FV) {
        let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const iV = FV.offset;
        return kV = this.encodeUnreliable(FV, VV, kV, iV), Pk(kV.subarray(0, GV), kV.subarray(iV, FV.offset))
      }
      _emitStreamBroadcast(VV, GV) {
        const FV = this.root.streamTrees;
        for (const kV of FV) {
          const FV = kV,
            lV = FV[RV],
            fV = FV[KV];
          if (void 0 === fV) continue;
          const yV = FV._stream,
            IV = yV.broadcastDeletes,
            dV = yV.broadcastPending,
            XV = yV.sentBroadcast,
            LV = IV.size > 0,
            jV = dV.size > 0,
            eV = lV.encDescriptor,
            gV = eV.encoder,
            YV = eV.metadata;
          if (LV || jV) {
            if (VV[GV.offset++] = 255, GG.number(VV, fV, GV), LV) {
              for (const FV of IV) gV(this, VV, lV, FV, iV.DELETE, GV, !1, !1, YV);
              IV.clear()
            }
            const kV = yV.maxPerTick,
              jV = [];
            let eV = 0;
            const wV = [];
            for (const fV of dV) {
              if (eV >= kV) break;
              const KV = FV[MV](fV);
              void 0 !== KV ? (gV(this, VV, lV, fV, iV.ADD, GV, !1, !1, YV), XV.add(fV), jV.push(KV), wV.push(fV), eV++) : wV.push(fV)
            }
            for (const VV of wV) dV.delete(VV);
            for (const FV of jV) {
              const kV = FV[RV];
              if (void 0 === kV) continue;
              const lV = FV[KV];
              if (void 0 === lV) continue;
              VV[GV.offset++] = 255, GG.number(VV, lV, GV);
              const fV = kV.encDescriptor,
                yV = fV.encoder,
                IV = fV.metadata;
              kV.forEachLive((FV => {
                sG.hasUnreliableAtIndex(IV, FV) || yV(this, VV, kV, FV, iV.ADD, GV, !1, !1, IV)
              }))
            }
          }
          for (const kV of XV) {
            const iV = FV[MV](kV);
            if (void 0 === iV) continue;
            const lV = iV[RV];
            if (void 0 === lV || !lV.has()) continue;
            const fV = iV[KV];
            if (void 0 === fV) continue;
            VV[GV.offset++] = 255, GG.number(VV, fV, GV);
            const yV = lV.encDescriptor,
              IV = yV.encoder,
              dV = yV.metadata;
            lV.forEach(((FV, kV) => {
              FV < 0 || sG.hasUnreliableAtIndex(dV, FV) || IV(this, VV, lV, FV, kV, GV, !1, !1, dV)
            }))
          }
        }
      }
      _emitStreamPriority(VV) {
        const GV = this.root.streamTrees;
        if (0 === GV.size) return;
        const FV = VV.id;
        for (const kV of GV) {
          const GV = kV,
            lV = GV._stream,
            fV = lV.pendingByView.get(FV);
          if (void 0 === fV || 0 === fV.size) continue;
          const yV = lV.priorityByView?.get(FV),
            IV = void 0 !== yV,
            dV = lV.priority,
            XV = lV.maxPerTick,
            LV = [],
            jV = [];
          if (IV || void 0 !== dV) {
            const FV = [],
              kV = [];
            let iV = 0;
            for (const lV of fV) {
              const fV = GV[MV](lV);
              if (void 0 === fV) {
                jV.push(lV);
                continue
              }
              const KV = IV ? yV(fV) : dV(VV, fV);
              if (iV < XV) {
                let VV = iV++;
                for (; VV > 0 && kV[VV - 1] < KV;) kV[VV] = kV[VV - 1], FV[VV] = FV[VV - 1], VV--;
                kV[VV] = KV, FV[VV] = lV
              } else if (KV > kV[XV - 1]) {
                let VV = XV - 1;
                for (; VV > 0 && kV[VV - 1] < KV;) kV[VV] = kV[VV - 1], FV[VV] = FV[VV - 1], VV--;
                kV[VV] = KV, FV[VV] = lV
              }
            }
            for (let VV = 0; VV < iV; VV++) LV.push(FV[VV])
          } else
            for (const VV of fV) {
              if (LV.length >= XV) break;
              LV.push(VV)
            }
          for (const VV of jV) fV.delete(VV);
          const eV = LV.length;
          let gV = lV.sentByView.get(FV);
          void 0 === gV && (gV = new Set, lV.sentByView.set(FV, gV));
          for (let FV = 0; FV < eV; FV++) {
            const kV = LV[FV],
              lV = GV[MV](kV);
            if (void 0 === lV) {
              fV.delete(kV);
              continue
            }
            VV._addImmediate(lV);
            const yV = lV[RV];
            if (void 0 !== yV) {
              const GV = lV[KV];
              let FV = VV.changes.get(GV);
              void 0 === FV && (FV = new Map, VV.changes.set(GV, FV));
              const kV = yV.metadata;
              yV.forEachLive((VV => {
                sG.hasUnreliableAtIndex(kV, VV) || FV.set(VV, iV.ADD)
              }))
            }
            fV.delete(kV), gV.add(kV)
          }
        }
      }
      discardChanges() {
        const VV = this.root.changes;
        let GV = VV.next;
        const FV = this.root;
        for (; GV;) {
          const VV = GV.next;
          GV.changeTree.endEncode(), FV.releaseNode(GV), GV = VV
        }
        VV.next = void 0, VV.tail = void 0
      }
      discardUnreliableChanges() {
        const VV = this.root.unreliableChanges;
        let GV = VV.next;
        const FV = this.root;
        for (; GV;) {
          const VV = GV.next;
          GV.changeTree.endEncodeUnreliable(), FV.releaseNode(GV), GV = VV
        }
        VV.next = void 0, VV.tail = void 0
      }
      tryEncodeTypeId(VV, GV, FV, kV) {
        const iV = this.context.getTypeId(GV),
          lV = this.context.getTypeId(FV);
        void 0 !== lV ? iV !== lV && (VV[kV.offset++] = 213, GG.number(VV, lV, kV)) : console.warn(`@colyseus/schema WARNING: Class "${FV.name}" is not registered on TypeRegistry - Please either tag the class with @entity or define a @type() field.`)
      }
      get hasChanges() {
        return void 0 !== this.root.changes.next || this._hasStreamBacklog()
      }
      get _isStreamBroadcastMode() {
        return 0 === this.root.activeViews.size && this.root.streamTrees.size > 0
      }
      _hasStreamBacklog() {
        const VV = this.root;
        if (0 === VV.streamTrees.size) return !1;
        const GV = 0 === VV.activeViews.size;
        for (const FV of VV.streamTrees)
          if (GV ? mG(FV) : BG(FV, VV)) return !0;
        return !1
      }
      get hasUnreliableChanges() {
        return void 0 !== this.root.unreliableChanges.next
      }
    }
    class nk extends Error {
      constructor(VV) {
        super(VV), this.name = "DecodingWarning"
      }
    }
    const xk = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class sk {
      refs = new Map;
      refCount = {};
      deletedRefs = new Set;
      callbacks = {};
      nextUniqueId = 0;
      getNextUniqueId() {
        return this.nextUniqueId++
      }
      addRef(VV, GV) {
        let FV = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.refs.set(VV, GV), void 0 === GV[KV] ? (xk.value = VV, Object.defineProperty(GV, KV, xk)) : GV[KV] !== VV && (GV[KV] = VV), FV && (this.refCount[VV] = (this.refCount[VV] || 0) + 1), this.deletedRefs.has(VV) && this.deletedRefs.delete(VV)
      }
      removeRef(VV) {
        const GV = this.refCount[VV];
        if (void 0 !== GV)
          if (0 !== GV)(this.refCount[VV] = GV - 1) <= 0 && this.deletedRefs.add(VV);
          else try {
            const GV = this.refs.get(VV);
            throw new nk(`trying to remove refId '${VV}' with 0 refCount (${GV.constructor.name}: ${JSON.stringify(GV)})`)
          } catch (fi) {
            console.warn(fi)
          } else try {
            throw new nk("trying to remove refId that doesn't exist: " + VV)
          } catch (fi) {
            console.warn(fi)
          }
      }
      clearRefs() {
        this.refs.clear(), this.deletedRefs.clear(), this.callbacks = {}, this.refCount = {}
      }
      garbageCollectDeletedRefs() {
        this.deletedRefs.forEach((VV => {
          if (this.refCount[VV] > 0) return;
          const GV = this.refs.get(VV),
            FV = GV.constructor[Symbol.metadata];
          if (null != FV)
            for (const kV in FV) {
              const VV = GV[FV[kV].name];
              if ("object" === typeof VV && VV) {
                const GV = VV[KV];
                void 0 === GV || this.deletedRefs.has(GV) || this.removeRef(GV)
              }
            } else "function" === typeof GV[eV] && Array.from(GV.values()).forEach((VV => {
              const GV = VV[KV];
              void 0 === GV || this.deletedRefs.has(GV) || this.removeRef(GV)
            }));
          this.refs.delete(VV), delete this.refCount[VV], delete this.callbacks[VV]
        })), this.deletedRefs.clear()
      }
      addCallback(VV, GV, FV) {
        if (void 0 === VV) {
          const VV = "number" === typeof GV ? iV[GV] : GV;
          throw new Error(`Can't addCallback on '${VV}' (refId is undefined)`)
        }
        return this.callbacks[VV] || (this.callbacks[VV] = {}), this.callbacks[VV][GV] || (this.callbacks[VV][GV] = []), this.callbacks[VV][GV].push(FV), () => this.removeCallback(VV, GV, FV)
      }
      removeCallback(VV, GV, FV) {
        const kV = this.callbacks?.[VV]?.[GV]?.indexOf(FV);
        void 0 !== kV && -1 !== kV && Ck(this.callbacks[VV][GV], kV)
      }
    }
    class Nk {
      context;
      state;
      root;
      currentRefId = 0;
      AJ;
      resyncVisited = null;
      resyncDamaged = !1;
      constructor(VV, GV) {
        this.setState(VV), this.context = GV || new WG(VV.constructor)
      }
      setState(VV) {
        this.state = VV, this.root = new sk, this.root.addRef(0, VV)
      }
      decode(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            offset: 0
          },
          FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.state;
        const iV = void 0 !== this.AJ ? [] : null,
          lV = this.root,
          fV = VV.byteLength;
        let KV = FV.constructor[dV];
        for (this.currentRefId = 0; GV.offset < fV;) {
          if (VV[GV.offset] == kV) {
            GV.offset++, FV[oV]?.();
            const kV = wG.number(VV, GV),
              iV = lV.refs.get(kV);
            iV ? (FV = iV, KV = FV.constructor[dV], this.currentRefId = kV) : (console.error(`"refId" not found: ${kV}`, {
              previousRef: FV,
              previousRefId: this.currentRefId
            }), console.warn("Please report this issue to the developers."), this.skipCurrentStructure(VV, GV, fV));
            continue
          } - 1 !== KV(this, VV, GV, FV, iV) || (console.warn("@colyseus/schema: definition mismatch"), this.skipCurrentStructure(VV, GV, fV))
        }
        return FV[oV]?.(), null !== this.resyncVisited && function(VV, GV) {
          VV.resyncDamaged ? console.warn("@colyseus/schema: resync sweep skipped \u2014 parts of the payload could not be decoded. Stale entries may persist until the next resync.") : WF(VV, VV.state, new Set, GV)
        }(this, iV), null !== iV && this.AJ?.(iV), lV.garbageCollectDeletedRefs(), iV
      }
      decodeResync(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          offset: 0
        };
        this.resyncVisited = new Map, this.resyncDamaged = !1;
        try {
          return this.decode(VV, GV)
        } finally {
          this.resyncVisited = null
        }
      }
      skipCurrentStructure(VV, GV, FV) {
        null !== this.resyncVisited && (this.resyncDamaged = !0);
        const iV = {
          offset: GV.offset
        };
        for (; GV.offset < FV && (VV[GV.offset] !== kV || (iV.offset = GV.offset + 1, !this.root.refs.has(wG.number(VV, iV))));) GV.offset++
      }
      getInstanceType(VV, GV, FV) {
        let kV;
        if (213 === VV[GV.offset]) {
          GV.offset++;
          const FV = wG.number(VV, GV);
          kV = this.context.get(FV)
        }
        return kV || FV
      }
      createInstanceOfType(VV) {
        return VV.initializeForDecoder()
      }
      removeChildRefs(VV, GV) {
        const FV = "string" !== typeof VV[eV],
          kV = VV[KV];
        VV.forEach(((lV, fV) => {
          GV?.push({
            ref: VV,
            refId: kV,
            op: iV.DELETE,
            field: fV,
            value: void 0,
            previousValue: lV
          }), FV && this.root.removeRef(lV[KV])
        }))
      }
    }
    const zk = pk({
        min: Lk.float64(),
        max: Lk.float64(),
        bits: Lk.uint8(),
        mode: Lk.uint8()
      }, "QuantizedDescriptor"),
      bk = pk({
        name: Lk.string(),
        type: Lk.string(),
        referencedType: Lk.number(),
        childPrimitive: Lk.string(),
        quantized: Lk.ref(zk).optional()
      }, "ReflectionField"),
      hk = pk({
        id: Lk.number(),
        extendsId: Lk.number(),
        fields: Lk.array(bk)
      }, "ReflectionType"),
      Qk = pk({
        types: Lk.array(hk),
        rootType: Lk.number()
      }, "Reflection");

    function Vi(VV) {
      const GV = VV.root,
        FV = GV.callbacks,
        kV = new WeakMap;
      let lV;

      function fV(VV, FV) {
        let IV = FV.instance?.constructor[Symbol.metadata] || VV,
          dV = FV.instance && "function" === typeof FV.instance.forEach || VV && !Bk.is(VV);
        if (IV && !dV) {
          const VV = function(VV, iV, fV, yV) {
            return yV && void 0 !== FV.instance[iV] && !kV.has(lV) && fV(FV.instance[iV], void 0), GV.addCallback(VV[KV], iV, fV)
          };
          return new Proxy({
            listen: function(GV, iV) {
              let fV = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
              if (FV.instance) return VV(FV.instance, GV, iV, fV);
              {
                let KV = () => {};
                return FV.onInstanceAvailable(((FV, yV) => {
                  KV = VV(FV, GV, iV, fV && yV && !kV.has(lV))
                })), () => KV()
              }
            },
            onChange: function(VV) {
              return GV.addCallback(FV.instance[KV], iV.REPLACE, VV)
            },
            bindTo: function(VV, kV) {
              return kV || (kV = Object.keys(IV).map((VV => IV[VV].name))), GV.addCallback(FV.instance[KV], iV.REPLACE, (() => {
                kV.forEach((GV => VV[GV] = FV.instance[GV]))
              }))
            }
          }, {
            get(VV, GV) {
              const kV = IV[IV[GV]];
              if (kV) {
                const VV = FV.instance?.[GV],
                  iV = kV => {
                    const iV = yV(FV.instance).listen(GV, ((VV, GV) => {
                      kV(VV, !1), iV?.()
                    }), !1);
                    void 0 !== VV?.[KV] && kV(VV, !0)
                  };
                return fV(kV.type, {
                  instance: void 0 !== VV?.[KV] && VV,
                  parentInstance: FV.instance,
                  onInstanceAvailable: iV
                })
              }
              return VV[GV]
            },
            has: (VV, GV) => void 0 !== IV[GV],
            set(VV, GV, FV) {
              throw new Error("not allowed")
            },
            deleteProperty(VV, GV) {
              throw new Error("not allowed")
            }
          })
        } {
          const VV = function(VV, FV, fV) {
              return fV && VV.forEach(((VV, GV) => FV(VV, GV))), GV.addCallback(VV[KV], iV.ADD, ((VV, GV) => {
                kV.set(FV, !0), lV = FV, FV(VV, GV), kV.delete(FV), lV = void 0
              }))
            },
            fV = function(VV, FV) {
              return GV.addCallback(VV[KV], iV.DELETE, FV)
            },
            yV = function(VV, FV) {
              return GV.addCallback(VV[KV], iV.REPLACE, FV)
            };
          return new Proxy({
            JC: function(GV) {
              let iV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
              if (FV.instance) return VV(FV.instance, GV, iV && !kV.has(lV));
              if (FV.onInstanceAvailable) {
                let fV = () => {};
                return FV.onInstanceAvailable(((FV, KV) => {
                  fV = VV(FV, GV, iV && KV && !kV.has(lV))
                })), () => fV()
              }
            },
            IU: function(VV) {
              if (FV.instance) return fV(FV.instance, VV);
              if (FV.onInstanceAvailable) {
                let GV = () => {};
                return FV.onInstanceAvailable((FV => {
                  GV = fV(FV, VV)
                })), () => GV()
              }
            },
            onChange: function(VV) {
              if (FV.instance) return yV(FV.instance, VV);
              if (FV.onInstanceAvailable) {
                let GV = () => {};
                return FV.onInstanceAvailable((FV => {
                  GV = yV(FV, VV)
                })), () => GV()
              }
            }
          }, {
            get(VV, GV) {
              if (!VV[GV]) throw new Error(`Can't access '${GV}' through callback proxy. access the instance directly.`);
              return VV[GV]
            },
            has: (VV, GV) => void 0 !== VV[GV],
            set(VV, GV, FV) {
              throw new Error("not allowed")
            },
            deleteProperty(VV, GV) {
              throw new Error("not allowed")
            }
          })
        }
      }

      function yV(VV) {
        return fV(void 0, {
          instance: VV
        })
      }
      return VV.AJ = function(VV) {
        const GV = new Set;
        for (let kV = 0, lV = VV.length; kV < lV; kV++) {
          const lV = VV[kV],
            fV = lV.refId,
            yV = lV.ref,
            IV = FV[fV];
          if (IV) {
            if ((lV.op & iV.DELETE) === iV.DELETE && Bk.isSchema(lV.previousValue)) {
              const VV = FV[lV.previousValue[KV]]?.[iV.DELETE];
              for (let GV = VV?.length - 1; GV >= 0; GV--) VV[GV]()
            }
            if (Bk.isSchema(yV)) {
              if (!GV.has(fV)) {
                const VV = IV?.[iV.REPLACE];
                for (let GV = VV?.length - 1; GV >= 0; GV--) VV[GV]()
              }
              if (IV.hasOwnProperty(lV.field)) {
                const VV = IV[lV.field];
                for (let GV = VV?.length - 1; GV >= 0; GV--) VV[GV](lV.value, lV.previousValue)
              }
            } else {
              if ((lV.op & iV.DELETE) === iV.DELETE) {
                if (void 0 !== lV.previousValue) {
                  const VV = IV[iV.DELETE];
                  for (let GV = VV?.length - 1; GV >= 0; GV--) VV[GV](lV.previousValue, lV.dynamicIndex ?? lV.field)
                }
                if ((lV.op & iV.ADD) === iV.ADD) {
                  const VV = IV[iV.ADD];
                  for (let GV = VV?.length - 1; GV >= 0; GV--) VV[GV](lV.value, lV.dynamicIndex ?? lV.field)
                }
              } else if ((lV.op & iV.ADD) === iV.ADD && lV.previousValue !== lV.value) {
                const VV = IV[iV.ADD];
                for (let GV = VV?.length - 1; GV >= 0; GV--) VV[GV](lV.value, lV.dynamicIndex ?? lV.field)
              }
              if (lV.value !== lV.previousValue && (void 0 !== lV.value || void 0 !== lV.previousValue)) {
                const VV = IV[iV.REPLACE];
                for (let GV = VV?.length - 1; GV >= 0; GV--) VV[GV](lV.value, lV.dynamicIndex ?? lV.field)
              }
            }
            GV.add(fV)
          }
        }
      }, yV
    }

    function Gi(VV, GV) {
      VV.AJ = GV
    }
    Qk.encode = function(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        offset: 0
      };
      const FV = VV.context,
        kV = new Qk,
        iV = new Hk(kV),
        lV = FV.schemas.get(VV.state.constructor);
      lV > 0 && (kV.rootType = lV);
      const fV = new Set,
        KV = {},
        yV = VV => {
          if (void 0 === VV.extendsId || fV.has(VV.extendsId)) {
            fV.add(VV.id), kV.types.push(VV);
            const GV = KV[VV.id];
            void 0 !== GV && (delete KV[VV.id], GV.forEach((VV => yV(VV))))
          } else void 0 === KV[VV.extendsId] && (KV[VV.extendsId] = []), KV[VV.extendsId].push(VV)
        };
      FV.schemas.forEach(((VV, GV) => {
        const kV = new hk;
        kV.id = Number(VV);
        const iV = Object.getPrototypeOf(GV);
        iV !== Bk && (kV.extendsId = FV.schemas.get(iV));
        const lV = GV[Symbol.metadata];
        if (lV !== iV[Symbol.metadata]) {
          const VV = lV[cV] ?? -1;
          for (let GV = 0; GV <= VV; GV++) {
            const VV = lV[GV];
            if (void 0 === VV) continue;
            const iV = VV.name;
            if (!Object.prototype.hasOwnProperty.call(lV, iV)) continue;
            const fV = new bk;
            let KV;
            if (fV.name = iV, "string" === typeof VV.type) KV = VV.type;
            else if (EG(VV.type)) {
              const GV = VV.type.quantized;
              KV = "quantized";
              const FV = new zk;
              FV.min = GV.min, FV.max = GV.max, FV.bits = GV.bits, FV.mode = GV.wrap ? 1 : 0, fV.quantized = FV
            } else {
              let GV;
              Bk.is(VV.type) ? (KV = "ref", GV = VV.type) : (KV = Object.keys(VV.type)[0], "string" === typeof VV.type[KV] ? fV.childPrimitive = VV.type[KV] : GV = VV.type[KV]), fV.referencedType = GV ? FV.getTypeId(GV) : -1
            }
            fV.type = KV, kV.fields.push(fV)
          }
        }
        yV(kV)
      }));
      for (const IV in KV) KV[IV].forEach((VV => kV.types.push(VV)));
      return iV.encodeAll(GV).slice(0, GV.offset)
    }, Qk.decode = function(VV, GV) {
      const FV = new Qk;
      new Nk(FV).decode(VV, GV);
      const kV = new WG;
      FV.types.forEach((VV => {
        const GV = kV.get(VV.extendsId) ?? Bk,
          FV = class extends GV {};
        WG.register(FV), kV.add(FV, VV.id)
      }), {});
      FV.types.forEach((VV => {
        const GV = kV.get(VV.id),
          iV = sG.initialize(GV),
          lV = [];
        let fV = VV;
        do {
          lV.push(fV), fV = FV.types.find((VV => VV.id === fV.extendsId))
        } while (fV);
        let KV = 0;
        lV.reverse().forEach((VV => {
          ((VV, GV, FV) => {
            GV.fields.forEach(((GV, iV) => {
              const lV = FV + iV;
              if (void 0 !== GV.quantized) {
                const FV = GV.quantized;
                sG.addField(VV, lV, GV.name, {
                  quantized: JG({
                    min: FV.min,
                    max: FV.max,
                    bits: FV.bits,
                    mode: 1 === FV.mode ? "wrap" : "clamp"
                  })
                })
              } else if (void 0 !== GV.referencedType) {
                const FV = GV.type,
                  iV = kV.get(GV.referencedType) ?? GV.childPrimitive;
                "ref" === FV ? sG.addField(VV, lV, GV.name, iV) : sG.addField(VV, lV, GV.name, {
                  [FV]: iV
                })
              } else sG.addField(VV, lV, GV.name, GV.type)
            }))
          })(iV, VV, KV), KV += VV.fields.length
        }))
      }));
      const iV = new(kV.get(FV.rootType || 0));
      return new Nk(iV, kV)
    }, Qk.makeEncodable = function(VV) {
      const GV = VV[Symbol.metadata];
      if (!GV) return VV;
      const FV = GV[cV];
      if (void 0 === FV) return VV;
      for (let kV = 0; kV <= FV; kV++) {
        const FV = GV[kV];
        FV && sG.defineField(VV, GV, kV, FV.name, FV.type)
      }
      return Object.prototype.hasOwnProperty.call(VV, AV) && delete VV[AV], VV
    };
    class Fi {
      pX;
      uniqueRefIds = new Set;
      isTriggering = !1;
      constructor(VV) {
        this.pX = VV, this.pX.AJ = this.AJ.bind(this)
      }
      get callbacks() {
        return this.pX.root.callbacks
      }
      get state() {
        return this.pX.state
      }
      addCallback(VV, GV, FV) {
        return this.pX.root.addCallback(VV, GV, FV)
      }
      addCallbackOrWaitCollectionAvailable(VV, GV, FV, kV) {
        let lV = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          fV = () => {};
        const yV = () => fV(),
          IV = VV[GV];
        if (IV && void 0 !== IV[KV]) return lV = lV && !1 === this.isTriggering, FV === iV.ADD && lV && IV.forEach(((VV, GV) => {
          kV(VV, GV)
        })), this.addCallback(IV[KV], FV, kV);
        {
          let iV;
          return iV = this.addCallback(VV[KV], GV, ((VV, GV) => {
            null !== VV && void 0 !== VV && (iV(), fV = this.addCallback(VV[KV], FV, kV))
          })), fV = iV, yV
        }
      }
      listen() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.listenInstance(this.state, arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2]) : this.listenInstance(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2], arguments.length <= 3 ? void 0 : arguments[3])
      }
      listenInstance(VV, GV, FV) {
        let kV = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        kV = kV && !1 === this.isTriggering;
        const iV = VV[GV];
        return kV && null !== iV && void 0 !== iV && FV(iV, void 0), this.addCallback(VV[KV], GV, FV)
      }
      onChange() {
        if (2 === arguments.length && "string" !== typeof(arguments.length <= 0 ? void 0 : arguments[0])) {
          const VV = arguments.length <= 0 ? void 0 : arguments[0],
            GV = arguments.length <= 1 ? void 0 : arguments[1];
          return this.addCallback(VV[KV], iV.REPLACE, GV)
        }
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], iV.REPLACE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], iV.REPLACE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      JC() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], iV.ADD, arguments.length <= 1 ? void 0 : arguments[1], !1 !== (arguments.length <= 2 ? void 0 : arguments[2])) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], iV.ADD, arguments.length <= 2 ? void 0 : arguments[2], !1 !== (arguments.length <= 3 ? void 0 : arguments[3]))
      }
      IU() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], iV.DELETE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], iV.DELETE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      bindTo(VV, GV, FV) {
        let kV = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const lV = VV.constructor[Symbol.metadata];
        FV || (FV = Object.keys(lV).filter((VV => !isNaN(Number(VV)))).map((VV => lV[VV].name)));
        const fV = () => {
          for (const kV of FV) {
            const FV = VV[kV];
            void 0 !== FV && (GV[kV] = FV)
          }
        };
        return kV && fV(), this.addCallback(VV[KV], iV.REPLACE, fV)
      }
      AJ(VV) {
        this.uniqueRefIds.clear(), this.isTriggering = !0;
        for (let GV = 0, FV = VV.length; GV < FV; GV++) {
          const FV = VV[GV],
            kV = FV.refId,
            lV = FV.ref,
            fV = this.callbacks[kV];
          if (fV) {
            if ((FV.op & iV.DELETE) === iV.DELETE && Bk.isSchema(FV.previousValue)) {
              const VV = FV.previousValue[KV],
                GV = this.callbacks[VV]?.[iV.DELETE];
              if (GV)
                for (let FV = GV.length - 1; FV >= 0; FV--) try {
                  GV[FV]()
                } catch (fi) {
                  console.error(fi)
                }
            }
            if (Bk.isSchema(lV)) {
              if (!this.uniqueRefIds.has(kV)) {
                const VV = fV[iV.REPLACE];
                if (VV)
                  for (let GV = VV.length - 1; GV >= 0; GV--) try {
                    VV[GV]()
                  } catch (fi) {
                    console.error(fi)
                  }
              }
              const VV = fV[FV.field];
              if (VV)
                for (let GV = VV.length - 1; GV >= 0; GV--) try {
                  VV[GV](FV.value, FV.previousValue)
                } catch (fi) {
                  console.error(fi)
                }
            } else {
              const VV = FV.dynamicIndex ?? FV.field;
              if ((FV.op & iV.DELETE) === iV.DELETE) {
                if (void 0 !== FV.previousValue) {
                  const GV = fV[iV.DELETE];
                  if (GV)
                    for (let kV = GV.length - 1; kV >= 0; kV--) try {
                      GV[kV](FV.previousValue, VV)
                    } catch (fi) {
                      console.error(fi)
                    }
                }
                if ((FV.op & iV.ADD) === iV.ADD) {
                  const GV = fV[iV.ADD];
                  if (GV)
                    for (let kV = GV.length - 1; kV >= 0; kV--) try {
                      GV[kV](FV.value, VV)
                    } catch (fi) {
                      console.error(fi)
                    }
                }
              } else if ((FV.op & iV.ADD) === iV.ADD && FV.previousValue !== FV.value) {
                const GV = fV[iV.ADD];
                if (GV)
                  for (let kV = GV.length - 1; kV >= 0; kV--) try {
                    GV[kV](FV.value, VV)
                  } catch (fi) {
                    console.error(fi)
                  }
              }
              if (FV.value !== FV.previousValue) {
                const GV = fV[iV.REPLACE];
                if (GV)
                  for (let kV = GV.length - 1; kV >= 0; kV--) try {
                    GV[kV](VV, FV.value)
                  } catch (fi) {
                    console.error(fi)
                  }
              }
            }
            this.uniqueRefIds.add(kV)
          }
        }
        this.isTriggering = !1
      }
    }
    const ki = {
      get(VV) {
        if (VV instanceof Nk) return new Fi(VV);
        if ("pX" in VV.pR) return new Fi(VV.pR.pX);
        throw new Error("Invalid room or decoder")
      },
      getLegacy(VV) {
        if (VV instanceof Nk) return Vi(VV);
        if ("pX" in VV.pR) return Vi(VV.pR.pX);
        throw new Error("Invalid room or decoder")
      },
      getRawChanges: (VV, GV) => Gi(VV, GV)
    };
    class ii {
      _free = [];
      _factory;
      _maxSize;
      constructor(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._factory = VV, this._maxSize = GV.maxSize ?? 1 / 0;
        const FV = GV.preallocate ?? 0;
        for (let kV = 0; kV < FV; kV++) this._free.push(VV())
      }
      acquire() {
        return this._free.length > 0 ? this._free.pop() : this._factory()
      }
      release(VV) {
        Bk.reset(VV), this._free.length < this._maxSize && this._free.push(VV)
      }
      get size() {
        return this._free.length
      }
    }

    function li(VV) {
      return new ii((() => new VV), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
    }
    tG("map", {
      constructor: ik
    }), tG("array", {
      constructor: Fk
    }), tG("set", {
      constructor: fk
    }), tG("collection", {
      constructor: lk
    })
  },
  13389: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      __addDisposableResource: () => EV,
      __assign: () => lV,
      __asyncDelegator: () => TV,
      __asyncGenerator: () => AV,
      __asyncValues: () => cV,
      __await: () => qV,
      __awaiter: () => jV,
      __classPrivateFieldGet: () => CV,
      __classPrivateFieldIn: () => JV,
      __classPrivateFieldSet: () => UV,
      __createBinding: () => eV,
      __decorate: () => KV,
      __disposeResources: () => rV,
      __esDecorate: () => IV,
      __exportStar: () => gV,
      __extends: () => iV,
      __generator: () => RV,
      __importDefault: () => DV,
      __importStar: () => mV,
      __makeTemplateObject: () => pV,
      __metadata: () => LV,
      __param: () => yV,
      __propKey: () => XV,
      __read: () => wV,
      __rest: () => fV,
      __rewriteRelativeImportExtension: () => ZV,
      __runInitializers: () => dV,
      __setFunctionName: () => MV,
      __spread: () => oV,
      __spreadArray: () => tV,
      __spreadArrays: () => OV,
      __values: () => YV,
      default: () => WV
    });
    var kV = function(VV, GV) {
      return kV = Object.setPrototypeOf || {
        __proto__: []
      }
      instanceof Array && function(VV, GV) {
        VV.__proto__ = GV
      } || function(VV, GV) {
        for (var FV in GV) Object.prototype.hasOwnProperty.call(GV, FV) && (VV[FV] = GV[FV])
      }, kV(VV, GV)
    };

    function iV(VV, GV) {
      if ("function" !== typeof GV && null !== GV) throw new TypeError("Class extends value " + String(GV) + " is not a constructor or null");

      function FV() {
        this.constructor = VV
      }
      kV(VV, GV), VV.prototype = null === GV ? Object.create(GV) : (FV.prototype = GV.prototype, new FV)
    }
    var lV = function() {
      return lV = Object.assign || function(VV) {
        for (var GV, FV = 1, kV = arguments.length; FV < kV; FV++)
          for (var iV in GV = arguments[FV]) Object.prototype.hasOwnProperty.call(GV, iV) && (VV[iV] = GV[iV]);
        return VV
      }, lV.apply(this, arguments)
    };

    function fV(VV, GV) {
      var FV = {};
      for (var kV in VV) Object.prototype.hasOwnProperty.call(VV, kV) && GV.indexOf(kV) < 0 && (FV[kV] = VV[kV]);
      if (null != VV && "function" === typeof Object.getOwnPropertySymbols) {
        var iV = 0;
        for (kV = Object.getOwnPropertySymbols(VV); iV < kV.length; iV++) GV.indexOf(kV[iV]) < 0 && Object.prototype.propertyIsEnumerable.call(VV, kV[iV]) && (FV[kV[iV]] = VV[kV[iV]])
      }
      return FV
    }

    function KV(VV, GV, FV, kV) {
      var iV, lV = arguments.length,
        fV = lV < 3 ? GV : null === kV ? kV = Object.getOwnPropertyDescriptor(GV, FV) : kV;
      if ("object" === typeof Reflect && "function" === typeof Reflect.decorate) fV = Reflect.decorate(VV, GV, FV, kV);
      else
        for (var KV = VV.length - 1; KV >= 0; KV--)(iV = VV[KV]) && (fV = (lV < 3 ? iV(fV) : lV > 3 ? iV(GV, FV, fV) : iV(GV, FV)) || fV);
      return lV > 3 && fV && Object.defineProperty(GV, FV, fV), fV
    }

    function yV(VV, GV) {
      return function(FV, kV) {
        GV(FV, kV, VV)
      }
    }

    function IV(VV, GV, FV, kV, iV, lV) {
      function fV(VV) {
        if (void 0 !== VV && "function" !== typeof VV) throw new TypeError("Function expected");
        return VV
      }
      for (var KV, yV = kV.kind, IV = "getter" === yV ? "get" : "setter" === yV ? "set" : "value", dV = !GV && VV ? kV.static ? VV : VV.prototype : null, XV = GV || (dV ? Object.getOwnPropertyDescriptor(dV, kV.name) : {}), MV = !1, LV = FV.length - 1; LV >= 0; LV--) {
        var jV = {};
        for (var RV in kV) jV[RV] = "access" === RV ? {} : kV[RV];
        for (var RV in kV.access) jV.access[RV] = kV.access[RV];
        jV.addInitializer = function(VV) {
          if (MV) throw new TypeError("Cannot add initializers after decoration has completed");
          lV.push(fV(VV || null))
        };
        var eV = (0, FV[LV])("accessor" === yV ? {
          get: XV.get,
          set: XV.set
        } : XV[IV], jV);
        if ("accessor" === yV) {
          if (void 0 === eV) continue;
          if (null === eV || "object" !== typeof eV) throw new TypeError("Object expected");
          (KV = fV(eV.get)) && (XV.get = KV), (KV = fV(eV.set)) && (XV.set = KV), (KV = fV(eV.init)) && iV.unshift(KV)
        } else(KV = fV(eV)) && ("field" === yV ? iV.unshift(KV) : XV[IV] = KV)
      }
      dV && Object.defineProperty(dV, kV.name, XV), MV = !0
    }

    function dV(VV, GV, FV) {
      for (var kV = arguments.length > 2, iV = 0; iV < GV.length; iV++) FV = kV ? GV[iV].call(VV, FV) : GV[iV].call(VV);
      return kV ? FV : void 0
    }

    function XV(VV) {
      return "symbol" === typeof VV ? VV : "".concat(VV)
    }

    function MV(VV, GV, FV) {
      return "symbol" === typeof GV && (GV = GV.description ? "[".concat(GV.description, "]") : ""), Object.defineProperty(VV, "name", {
        configurable: !0,
        value: FV ? "".concat(FV, " ", GV) : GV
      })
    }

    function LV(VV, GV) {
      if ("object" === typeof Reflect && "function" === typeof Reflect.metadata) return Reflect.metadata(VV, GV)
    }

    function jV(VV, GV, FV, kV) {
      return new(FV || (FV = Promise))((function(iV, lV) {
        function fV(VV) {
          try {
            yV(kV.next(VV))
          } catch (GV) {
            lV(GV)
          }
        }

        function KV(VV) {
          try {
            yV(kV.throw(VV))
          } catch (GV) {
            lV(GV)
          }
        }

        function yV(VV) {
          var GV;
          VV.done ? iV(VV.value) : (GV = VV.value, GV instanceof FV ? GV : new FV((function(VV) {
            VV(GV)
          }))).then(fV, KV)
        }
        yV((kV = kV.apply(VV, GV || [])).next())
      }))
    }

    function RV(VV, GV) {
      var FV, kV, iV, lV = {
          label: 0,
          sent: function() {
            if (1 & iV[0]) throw iV[1];
            return iV[1]
          },
          trys: [],
          ops: []
        },
        fV = Object.create(("function" === typeof Iterator ? Iterator : Object).prototype);
      return fV.next = KV(0), fV.throw = KV(1), fV.return = KV(2), "function" === typeof Symbol && (fV[Symbol.iterator] = function() {
        return this
      }), fV;

      function KV(KV) {
        return function(yV) {
          return function(KV) {
            if (FV) throw new TypeError("Generator is already executing.");
            for (; fV && (fV = 0, KV[0] && (lV = 0)), lV;) try {
              if (FV = 1, kV && (iV = 2 & KV[0] ? kV.return : KV[0] ? kV.throw || ((iV = kV.return) && iV.call(kV), 0) : kV.next) && !(iV = iV.call(kV, KV[1])).done) return iV;
              switch (kV = 0, iV && (KV = [2 & KV[0], iV.value]), KV[0]) {
                case 0:
                case 1:
                  iV = KV;
                  break;
                case 4:
                  return lV.label++, {
                    value: KV[1],
                    done: !1
                  };
                case 5:
                  lV.label++, kV = KV[1], KV = [0];
                  continue;
                case 7:
                  KV = lV.ops.pop(), lV.trys.pop();
                  continue;
                default:
                  if (!(iV = (iV = lV.trys).length > 0 && iV[iV.length - 1]) && (6 === KV[0] || 2 === KV[0])) {
                    lV = 0;
                    continue
                  }
                  if (3 === KV[0] && (!iV || KV[1] > iV[0] && KV[1] < iV[3])) {
                    lV.label = KV[1];
                    break
                  }
                  if (6 === KV[0] && lV.label < iV[1]) {
                    lV.label = iV[1], iV = KV;
                    break
                  }
                  if (iV && lV.label < iV[2]) {
                    lV.label = iV[2], lV.ops.push(KV);
                    break
                  }
                  iV[2] && lV.ops.pop(), lV.trys.pop();
                  continue
              }
              KV = GV.call(VV, lV)
            } catch (yV) {
              KV = [6, yV], kV = 0
            } finally {
              FV = iV = 0
            }
            if (5 & KV[0]) throw KV[1];
            return {
              value: KV[0] ? KV[1] : void 0,
              done: !0
            }
          }([KV, yV])
        }
      }
    }
    var eV = Object.create ? function(VV, GV, FV, kV) {
      void 0 === kV && (kV = FV);
      var iV = Object.getOwnPropertyDescriptor(GV, FV);
      iV && !("get" in iV ? !GV.__esModule : iV.writable || iV.configurable) || (iV = {
        enumerable: !0,
        get: function() {
          return GV[FV]
        }
      }), Object.defineProperty(VV, kV, iV)
    } : function(VV, GV, FV, kV) {
      void 0 === kV && (kV = FV), VV[kV] = GV[FV]
    };

    function gV(VV, GV) {
      for (var FV in VV) "default" === FV || Object.prototype.hasOwnProperty.call(GV, FV) || eV(GV, VV, FV)
    }

    function YV(VV) {
      var GV = "function" === typeof Symbol && Symbol.iterator,
        FV = GV && VV[GV],
        kV = 0;
      if (FV) return FV.call(VV);
      if (VV && "number" === typeof VV.length) return {
        next: function() {
          return VV && kV >= VV.length && (VV = void 0), {
            value: VV && VV[kV++],
            done: !VV
          }
        }
      };
      throw new TypeError(GV ? "Object is not iterable." : "Symbol.iterator is not defined.")
    }

    function wV(VV, GV) {
      var FV = "function" === typeof Symbol && VV[Symbol.iterator];
      if (!FV) return VV;
      var kV, iV, lV = FV.call(VV),
        fV = [];
      try {
        for (;
          (void 0 === GV || GV-- > 0) && !(kV = lV.next()).done;) fV.push(kV.value)
      } catch (KV) {
        iV = {
          error: KV
        }
      } finally {
        try {
          kV && !kV.done && (FV = lV.return) && FV.call(lV)
        } finally {
          if (iV) throw iV.error
        }
      }
      return fV
    }

    function oV() {
      for (var VV = [], GV = 0; GV < arguments.length; GV++) VV = VV.concat(wV(arguments[GV]));
      return VV
    }

    function OV() {
      for (var VV = 0, GV = 0, FV = arguments.length; GV < FV; GV++) VV += arguments[GV].length;
      var kV = Array(VV),
        iV = 0;
      for (GV = 0; GV < FV; GV++)
        for (var lV = arguments[GV], fV = 0, KV = lV.length; fV < KV; fV++, iV++) kV[iV] = lV[fV];
      return kV
    }

    function tV(VV, GV, FV) {
      if (FV || 2 === arguments.length)
        for (var kV, iV = 0, lV = GV.length; iV < lV; iV++) !kV && iV in GV || (kV || (kV = Array.prototype.slice.call(GV, 0, iV)), kV[iV] = GV[iV]);
      return VV.concat(kV || Array.prototype.slice.call(GV))
    }

    function qV(VV) {
      return this instanceof qV ? (this.v = VV, this) : new qV(VV)
    }

    function AV(VV, GV, FV) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var kV, iV = FV.apply(VV, GV || []),
        lV = [];
      return kV = Object.create(("function" === typeof AsyncIterator ? AsyncIterator : Object).prototype), fV("next"), fV("throw"), fV("return", (function(VV) {
        return function(GV) {
          return Promise.resolve(GV).then(VV, IV)
        }
      })), kV[Symbol.asyncIterator] = function() {
        return this
      }, kV;

      function fV(VV, GV) {
        iV[VV] && (kV[VV] = function(GV) {
          return new Promise((function(FV, kV) {
            lV.push([VV, GV, FV, kV]) > 1 || KV(VV, GV)
          }))
        }, GV && (kV[VV] = GV(kV[VV])))
      }

      function KV(VV, GV) {
        try {
          (FV = iV[VV](GV)).value instanceof qV ? Promise.resolve(FV.value.v).then(yV, IV) : dV(lV[0][2], FV)
        } catch (kV) {
          dV(lV[0][3], kV)
        }
        var FV
      }

      function yV(VV) {
        KV("next", VV)
      }

      function IV(VV) {
        KV("throw", VV)
      }

      function dV(VV, GV) {
        VV(GV), lV.shift(), lV.length && KV(lV[0][0], lV[0][1])
      }
    }

    function TV(VV) {
      var GV, FV;
      return GV = {}, kV("next"), kV("throw", (function(VV) {
        throw VV
      })), kV("return"), GV[Symbol.iterator] = function() {
        return this
      }, GV;

      function kV(kV, iV) {
        GV[kV] = VV[kV] ? function(GV) {
          return (FV = !FV) ? {
            value: qV(VV[kV](GV)),
            done: !1
          } : iV ? iV(GV) : GV
        } : iV
      }
    }

    function cV(VV) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var GV, FV = VV[Symbol.asyncIterator];
      return FV ? FV.call(VV) : (VV = YV(VV), GV = {}, kV("next"), kV("throw"), kV("return"), GV[Symbol.asyncIterator] = function() {
        return this
      }, GV);

      function kV(FV) {
        GV[FV] = VV[FV] && function(GV) {
          return new Promise((function(kV, iV) {
            (function(VV, GV, FV, kV) {
              Promise.resolve(kV).then((function(GV) {
                VV({
                  value: GV,
                  done: FV
                })
              }), GV)
            })(kV, iV, (GV = VV[FV](GV)).done, GV.value)
          }))
        }
      }
    }

    function pV(VV, GV) {
      return Object.defineProperty ? Object.defineProperty(VV, "raw", {
        value: GV
      }) : VV.raw = GV, VV
    }
    var aV = Object.create ? function(VV, GV) {
        Object.defineProperty(VV, "default", {
          enumerable: !0,
          value: GV
        })
      } : function(VV, GV) {
        VV.default = GV
      },
      BV = function(VV) {
        return BV = Object.getOwnPropertyNames || function(VV) {
          var GV = [];
          for (var FV in VV) Object.prototype.hasOwnProperty.call(VV, FV) && (GV[GV.length] = FV);
          return GV
        }, BV(VV)
      };

    function mV(VV) {
      if (VV && VV.__esModule) return VV;
      var GV = {};
      if (null != VV)
        for (var FV = BV(VV), kV = 0; kV < FV.length; kV++) "default" !== FV[kV] && eV(GV, VV, FV[kV]);
      return aV(GV, VV), GV
    }

    function DV(VV) {
      return VV && VV.__esModule ? VV : {
        default: VV
      }
    }

    function CV(VV, GV, FV, kV) {
      if ("a" === FV && !kV) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof GV ? VV !== GV || !kV : !GV.has(VV)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === FV ? kV : "a" === FV ? kV.call(VV) : kV ? kV.value : GV.get(VV)
    }

    function UV(VV, GV, FV, kV, iV) {
      if ("m" === kV) throw new TypeError("Private method is not writable");
      if ("a" === kV && !iV) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof GV ? VV !== GV || !iV : !GV.has(VV)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === kV ? iV.call(VV, FV) : iV ? iV.value = FV : GV.set(VV, FV), FV
    }

    function JV(VV, GV) {
      if (null === GV || "object" !== typeof GV && "function" !== typeof GV) throw new TypeError("Cannot use 'in' operator on non-object");
      return "function" === typeof VV ? GV === VV : VV.has(GV)
    }

    function EV(VV, GV, FV) {
      if (null !== GV && void 0 !== GV) {
        if ("object" !== typeof GV && "function" !== typeof GV) throw new TypeError("Object expected.");
        var kV, iV;
        if (FV) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          kV = GV[Symbol.asyncDispose]
        }
        if (void 0 === kV) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          kV = GV[Symbol.dispose], FV && (iV = kV)
        }
        if ("function" !== typeof kV) throw new TypeError("Object not disposable.");
        iV && (kV = function() {
          try {
            iV.call(this)
          } catch (VV) {
            return Promise.reject(VV)
          }
        }), VV.stack.push({
          value: GV,
          dispose: kV,
          async: FV
        })
      } else FV && VV.stack.push({
        async: !0
      });
      return GV
    }
    var uV = "function" === typeof SuppressedError ? SuppressedError : function(VV, GV, FV) {
      var kV = new Error(FV);
      return kV.name = "SuppressedError", kV.error = VV, kV.suppressed = GV, kV
    };

    function rV(VV) {
      function GV(GV) {
        VV.error = VV.hasError ? new uV(GV, VV.error, "An error was suppressed during disposal.") : GV, VV.hasError = !0
      }
      var FV, kV = 0;
      return function iV() {
        for (; FV = VV.stack.pop();) try {
          if (!FV.async && 1 === kV) return kV = 0, VV.stack.push(FV), Promise.resolve().then(iV);
          if (FV.dispose) {
            var lV = FV.dispose.call(FV.value);
            if (FV.async) return kV |= 2, Promise.resolve(lV).then(iV, (function(VV) {
              return GV(VV), iV()
            }))
          } else kV |= 1
        } catch (fV) {
          GV(fV)
        }
        if (1 === kV) return VV.hasError ? Promise.reject(VV.error) : Promise.resolve();
        if (VV.hasError) throw VV.error
      }()
    }

    function ZV(VV, GV) {
      return "string" === typeof VV && /^\.\.?\//.test(VV) ? VV.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, (function(VV, FV, kV, iV, lV) {
        return FV ? GV ? ".jsx" : ".js" : !kV || iV && lV ? kV + iV + "." + lV.toLowerCase() + "js" : VV
      })) : VV
    }
    const WV = {
      __extends: iV,
      __assign: lV,
      __rest: fV,
      __decorate: KV,
      __param: yV,
      __esDecorate: IV,
      __runInitializers: dV,
      __propKey: XV,
      __setFunctionName: MV,
      __metadata: LV,
      __awaiter: jV,
      __generator: RV,
      __createBinding: eV,
      __exportStar: gV,
      __values: YV,
      __read: wV,
      __spread: oV,
      __spreadArrays: OV,
      __spreadArray: tV,
      __await: qV,
      __asyncGenerator: AV,
      __asyncDelegator: TV,
      __asyncValues: cV,
      __makeTemplateObject: pV,
      __importStar: mV,
      __importDefault: DV,
      __classPrivateFieldGet: CV,
      __classPrivateFieldSet: UV,
      __classPrivateFieldIn: JV,
      __addDisposableResource: EV,
      __disposeResources: rV,
      __rewriteRelativeImportExtension: ZV
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);