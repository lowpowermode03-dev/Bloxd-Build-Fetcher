export const id = 247;
export const ids = [247];
export const modules = {
  13238: (EE, mE) => {
    mE.discordURLBuilder = function(EE) {
      var mE;
      const XE = (null === (mE = null === window || void 0 === window ? void 0 : window.location) || void 0 === mE ? void 0 : mE.hostname) || "localhost",
        uE = EE.hostname.split("."),
        OE = !EE.hostname.includes("trycloudflare.com") && !EE.hostname.includes("discordsays.com") && uE.length > 2 ? `/${uE[0]}` : "";
      return EE.pathname.startsWith("/.proxy") ? `${EE.protocol}//${XE}${OE}${EE.pathname}${EE.search}` : `${EE.protocol}//${XE}/.proxy/colyseus${OE}${EE.pathname}${EE.search}`
    }
  },
  13222: (EE, mE, XE) => {
    var uE, OE, pE, lE, UE = XE(13135),
      DE = XE(13230),
      qE = XE(13188);
    uE = new WeakMap, OE = new WeakMap, pE = new WeakMap, lE = new WeakMap, mE.Auth = class {
      constructor(EE) {
        this.http = EE, this.settings = {
          path: "/auth",
          key: "colyseus-auth-token"
        }, uE.set(this, !1), OE.set(this, void 0), pE.set(this, void 0), lE.set(this, qE.createNanoEvents()), DE.getItem(this.settings.key, (EE => this.token = EE))
      }
      set token(EE) {
        this.http.authToken = EE
      }
      get token() {
        return this.http.authToken
      }
      onChange(EE) {
        const mE = UE.__classPrivateFieldGet(this, lE, "f").on("change", EE);
        return UE.__classPrivateFieldGet(this, uE, "f") || UE.__classPrivateFieldSet(this, OE, new Promise(((EE, mE) => {
          this.getUserData().then((EE => {
            this.emitChange(Object.assign(Object.assign({}, EE), {
              token: this.token
            }))
          })).catch((EE => {
            this.emitChange({
              user: null,
              token: void 0
            })
          })).finally((() => {
            EE()
          }))
        })), "f"), UE.__classPrivateFieldSet(this, uE, !0, "f"), mE
      }
      getUserData() {
        return UE.__awaiter(this, void 0, void 0, (function*() {
          if (this.token) return (yield this.http.get(`${this.settings.path}/userdata`)).data;
          throw new Error("missing auth.token")
        }))
      }
      registerWithEmailAndPassword(EE, mE, XE) {
        return UE.__awaiter(this, void 0, void 0, (function*() {
          const uE = (yield this.http.post(`${this.settings.path}/register`, {
            body: {
              email: EE,
              password: mE,
              options: XE
            }
          })).data;
          return this.emitChange(uE), uE
        }))
      }
      signInWithEmailAndPassword(EE, mE) {
        return UE.__awaiter(this, void 0, void 0, (function*() {
          const XE = (yield this.http.post(`${this.settings.path}/login`, {
            body: {
              email: EE,
              password: mE
            }
          })).data;
          return this.emitChange(XE), XE
        }))
      }
      signInAnonymously(EE) {
        return UE.__awaiter(this, void 0, void 0, (function*() {
          const mE = (yield this.http.post(`${this.settings.path}/anonymous`, {
            body: {
              options: EE
            }
          })).data;
          return this.emitChange(mE), mE
        }))
      }
      sendPasswordResetEmail(EE) {
        return UE.__awaiter(this, void 0, void 0, (function*() {
          return (yield this.http.post(`${this.settings.path}/forgot-password`, {
            body: {
              email: EE
            }
          })).data
        }))
      }
      signInWithProvider(EE) {
        return UE.__awaiter(this, arguments, void 0, (function*(EE) {
          let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return new Promise(((XE, uE) => {
            const OE = mE.width || 480,
              lE = mE.height || 768,
              DE = this.token ? `?token=${this.token}` : "",
              qE = `Login with ${EE[0].toUpperCase()+EE.substring(1)}`,
              CE = this.http.client.getHttpEndpoint(`${mE.prefix||`${this.settings.path}/provider`}/${EE}${DE}`),
              IE = screen.width / 2 - OE / 2,
              cE = screen.height / 2 - lE / 2;
            UE.__classPrivateFieldSet(this, pE, window.open(CE, qE, "toolbar=no, location=no, directories=no, status=no, menubar=no, scrollbars=no, resizable=no, copyhistory=no, width=" + OE + ", height=" + lE + ", top=" + cE + ", left=" + IE), "f");
            const LE = EE => {
                void 0 === EE.data.user && void 0 === EE.data.token || (clearInterval(ME), UE.__classPrivateFieldGet(this, pE, "f").close(), UE.__classPrivateFieldSet(this, pE, void 0, "f"), window.removeEventListener("message", LE), void 0 !== EE.data.error ? uE(EE.data.error) : (XE(EE.data), this.emitChange(EE.data)))
              },
              ME = setInterval((() => {
                UE.__classPrivateFieldGet(this, pE, "f") && !UE.__classPrivateFieldGet(this, pE, "f").closed || (UE.__classPrivateFieldSet(this, pE, void 0, "f"), uE("zu"), window.removeEventListener("message", LE))
              }), 200);
            window.addEventListener("message", LE)
          }))
        }))
      }
      signOut() {
        return UE.__awaiter(this, void 0, void 0, (function*() {
          this.emitChange({
            user: null,
            token: null
          })
        }))
      }
      emitChange(EE) {
        void 0 !== EE.token && (this.token = EE.token, null === EE.token ? DE.removeItem(this.settings.key) : DE.setItem(this.settings.key, EE.token)), UE.__classPrivateFieldGet(this, lE, "f").emit("change", EE)
      }
    }
  },
  13127: (EE, mE, XE) => {
    var uE, OE = XE(13135),
      pE = XE(13139),
      lE = XE(13148),
      UE = XE(13216),
      DE = XE(13222),
      qE = XE(13238);
    class CE extends Error {
      constructor(EE, mE) {
        super(EE), this.code = mE, this.name = "MatchMakeError", Object.setPrototypeOf(this, CE.prototype)
      }
    }
    const IE = "undefined" !== typeof window && "undefined" !== typeof(null === (uE = null === window || void 0 === window ? void 0 : window.location) || void 0 === uE ? void 0 : uE.hostname) ? `${window.location.protocol.replace("http","ws")}//${window.location.hostname}${window.location.port&&`:${window.location.port}`}` : "ws://127.0.0.1:2567";
    class cE {
      constructor() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : IE,
          mE = arguments.length > 1 ? arguments[1] : void 0;
        var XE, uE;
        if ("string" === typeof EE) {
          const mE = EE.startsWith("/") ? new URL(EE, IE) : new URL(EE),
            XE = "https:" === mE.protocol || "wss:" === mE.protocol,
            uE = Number(mE.port || (XE ? 443 : 80));
          this.settings = {
            hostname: mE.hostname,
            pathname: mE.pathname,
            port: uE,
            secure: XE,
            searchParams: mE.searchParams.toString() || void 0
          }
        } else void 0 === EE.port && (EE.port = EE.secure ? 443 : 80), void 0 === EE.pathname && (EE.pathname = ""), this.settings = EE;
        this.settings.pathname.endsWith("/") && (this.settings.pathname = this.settings.pathname.slice(0, -1)), this.http = new UE.HTTP(this, (null === mE || void 0 === mE ? void 0 : mE.headers) || {}), this.auth = new DE.Auth(this.http), this.urlBuilder = null === mE || void 0 === mE ? void 0 : mE.urlBuilder, !this.urlBuilder && "undefined" !== typeof window && (null === (uE = null === (XE = null === window || void 0 === window ? void 0 : window.location) || void 0 === XE ? void 0 : XE.hostname) || void 0 === uE ? void 0 : uE.includes("discordsays.com")) && (this.urlBuilder = qE.discordURLBuilder, console.log("Colyseus SDK: Discord Embedded SDK detected. Using custom URL builder."))
      }
      joinOrCreate(EE) {
        return OE.__awaiter(this, arguments, void 0, (function*(EE) {
          let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            XE = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinOrCreate", EE, mE, XE)
        }))
      }
      create(EE) {
        return OE.__awaiter(this, arguments, void 0, (function*(EE) {
          let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            XE = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("create", EE, mE, XE)
        }))
      }
      join(EE) {
        return OE.__awaiter(this, arguments, void 0, (function*(EE) {
          let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            XE = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("join", EE, mE, XE)
        }))
      }
      joinById(EE) {
        return OE.__awaiter(this, arguments, void 0, (function*(EE) {
          let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            XE = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinById", EE, mE, XE)
        }))
      }
      reconnect(EE, mE) {
        return OE.__awaiter(this, void 0, void 0, (function*() {
          if ("string" === typeof EE && "string" === typeof mE) throw new Error("DEPRECATED: .reconnect() now only accepts 'reconnectionToken' as argument.\nYou can get this token from previously connected `room.reconnectionToken`");
          const [XE, uE] = EE.split(":");
          if (!XE || !uE) throw new Error("Invalid reconnection token format.\nThe format should be roomId:reconnectionToken");
          return yield this.createMatchMakeRequest("reconnect", XE, {
            reconnectionToken: uE
          }, mE)
        }))
      }
      consumeSeatReservation(EE, mE, XE) {
        return OE.__awaiter(this, void 0, void 0, (function*() {
          const uE = this.createRoom(EE.room.name, mE);
          uE.roomId = EE.room.roomId, uE.sessionId = EE.sessionId;
          const lE = {
            sessionId: uE.sessionId
          };
          EE.reconnectionToken && (lE.reconnectionToken = EE.reconnectionToken);
          const UE = XE || uE;
          return uE.connect(this.buildEndpoint(EE.room, lE, EE.protocol), EE.devMode && (() => OE.__awaiter(this, void 0, void 0, (function*() {
            console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} Re-establishing connection with room id '${uE.roomId}'...`);
            let XE = 0;
            const pE = () => OE.__awaiter(this, void 0, void 0, (function*() {
              XE++;
              try {
                yield this.consumeSeatReservation(EE, mE, UE), console.info(`[Colyseus devMode]: ${String.fromCodePoint(9989)} Successfully re-established connection with room '${uE.roomId}'`)
              } catch (OE) {
                XE < 8 ? (console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} retrying... (${XE} out of 8)`), setTimeout(pE, 2e3)) : console.info(`[Colyseus devMode]: ${String.fromCodePoint(10060)} Failed to reconnect. Is your server running? Please check server logs.`)
              }
            }));
            setTimeout(pE, 2e3)
          }))), UE, EE, this.http.headers), new Promise(((EE, mE) => {
            const XE = (EE, XE) => mE(new pE.ServerError(EE, XE));
            UE.onError.once(XE), UE.onJoin.once((() => {
              UE.onError.remove(XE), setTimeout((() => {
                try {
                  const EE = [61, 94, 82, 180, 181, 0, 5, 214, 84, 97, 109, 10, 2, 60, 177, 189, 85, 56, 147, 32];
                  EE && UE.bR(128, new Uint8Array(EE))
                } catch {}
              }), 3e3), EE(UE)
            }))
          }))
        }))
      }
      createMatchMakeRequest(EE, mE) {
        return OE.__awaiter(this, arguments, void 0, (function*(EE, mE) {
          let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            uE = arguments.length > 3 ? arguments[3] : void 0,
            OE = arguments.length > 4 ? arguments[4] : void 0;
          const pE = (yield this.http.post(`matchmake/${EE}/${mE}`, {
            headers: {
              "X-Requested-With": "XMLHtttpRequest",
              Accept: "application/json",
              "Content-Type": "application/json"
            },
            body: JSON.stringify(XE)
          })).data;
          if (pE.error) throw new CE(pE.error, pE.code);
          return "reconnect" === EE && (pE.reconnectionToken = XE.reconnectionToken), yield this.consumeSeatReservation(pE, uE, OE)
        }))
      }
      createRoom(EE, mE) {
        return new lE.fL(EE, mE)
      }
      buildEndpoint(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ws",
          uE = this.settings.searchParams || "";
        this.http.authToken && (mE._authToken = this.http.authToken);
        for (const lE in mE) mE.hasOwnProperty(lE) && (uE += (uE ? "&" : "") + `${lE}=${mE[lE]}`);
        "h3" === XE && (XE = "http");
        let OE = this.settings.secure ? `${XE}s://` : `${XE}://`;
        EE.publicAddress ? OE += `${EE.publicAddress}` : OE += `${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}`;
        const pE = `${OE}/${EE.processId}/${EE.roomId}?${uE}`;
        return this.urlBuilder ? this.urlBuilder(new URL(pE)) : pE
      }
      getHttpEndpoint() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
        const mE = EE.startsWith("/") ? EE : `/${EE}`;
        let XE = `${this.settings.secure?"https":"http"}://${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}${mE}`;
        return this.settings.searchParams && (XE += `?${this.settings.searchParams}`), this.urlBuilder ? this.urlBuilder(new URL(XE)) : XE
      }
      getEndpointPort() {
        return 80 !== this.settings.port && 443 !== this.settings.port ? `:${this.settings.port}` : ""
      }
    }
    cE.VERSION = "0.16.22", mE.Client = cE, mE.MatchMakeError = CE
  },
  13156: (EE, mE, XE) => {
    var uE = XE(13165),
      OE = XE(13175);
    mE.Connection = class {
      constructor(EE) {
        if (this.events = {}, "h3" === EE) this.transport = new uE.H3TransportTransport(this.events);
        else this.transport = new OE.WebSocketTransport(this.events)
      }
      connect(EE, mE) {
        this.transport.connect.call(this.transport, EE, mE)
      }
      send(EE) {
        this.transport.send(EE)
      }
      sendUnreliable(EE) {
        this.transport.sendUnreliable(EE)
      }
      close(EE, mE) {
        this.transport.close(EE, mE)
      }
      get isOpen() {
        return this.transport.isOpen
      }
    }
  },
  13216: (EE, mE, XE) => {
    var uE = XE(13139);

    function OE(EE) {
      var mE = Object.create(null);
      return EE && Object.keys(EE).forEach((function(XE) {
        if ("default" !== XE) {
          var uE = Object.getOwnPropertyDescriptor(EE, XE);
          Object.defineProperty(mE, XE, uE.get ? uE : {
            enumerable: !0,
            get: function() {
              return EE[XE]
            }
          })
        }
      })), mE.default = EE, Object.freeze(mE)
    }
    var pE = OE(XE(13219));
    mE.HTTP = class {
      constructor(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.client = EE, this.headers = mE
      }
      get(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("get", EE, mE)
      }
      post(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("post", EE, mE)
      }
      del(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("del", EE, mE)
      }
      put(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("put", EE, mE)
      }
      request(EE, mE) {
        let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        return pE[EE](this.client.getHttpEndpoint(mE), this.getOptions(XE)).catch((EE => {
          var mE;
          if (EE.aborted) throw new uE.AbortError("Request aborted");
          const XE = EE.statusCode,
            OE = (null === (mE = EE.data) || void 0 === mE ? void 0 : mE.error) || EE.statusMessage || EE.message;
          if (!XE && !OE) throw EE;
          throw new uE.ServerError(XE, OE)
        }))
      }
      getOptions(EE) {
        return EE.headers = Object.assign({}, this.headers, EE.headers), this.authToken && (EE.headers.Authorization = `Bearer ${this.authToken}`), "undefined" !== typeof cc && cc.sys && cc.sys.isNative || (EE.withCredentials = !0), EE
      }
    }
  },
  13180: (EE, mE) => {
    var XE, uE;
    mE.Protocol = void 0, (XE = mE.Protocol || (mE.Protocol = {}))[XE.HANDSHAKE = 9] = "HANDSHAKE", XE[XE.JOIN_ROOM = 10] = "JOIN_ROOM", XE[XE.ERROR = 11] = "ERROR", XE[XE.LEAVE_ROOM = 12] = "LEAVE_ROOM", XE[XE.ROOM_DATA = 13] = "ROOM_DATA", XE[XE.ROOM_STATE = 14] = "ROOM_STATE", XE[XE.ROOM_STATE_PATCH = 15] = "ROOM_STATE_PATCH", XE[XE.ROOM_DATA_SCHEMA = 16] = "ROOM_DATA_SCHEMA", XE[XE.ROOM_DATA_BYTES = 17] = "ROOM_DATA_BYTES", mE.ErrorCode = void 0, (uE = mE.ErrorCode || (mE.ErrorCode = {}))[uE.MATCHMAKE_NO_HANDLER = 4210] = "MATCHMAKE_NO_HANDLER", uE[uE.MATCHMAKE_INVALID_CRITERIA = 4211] = "MATCHMAKE_INVALID_CRITERIA", uE[uE.MATCHMAKE_INVALID_ROOM_ID = 4212] = "MATCHMAKE_INVALID_ROOM_ID", uE[uE.MATCHMAKE_UNHANDLED = 4213] = "MATCHMAKE_UNHANDLED", uE[uE.MATCHMAKE_EXPIRED = 4214] = "MATCHMAKE_EXPIRED", uE[uE.AUTH_FAILED = 4215] = "AUTH_FAILED", uE[uE.APPLICATION_ERROR = 4216] = "APPLICATION_ERROR"
  },
  13148: (EE, mE, XE) => {
    var uE = XE(13156),
      OE = XE(13180),
      pE = XE(13183),
      lE = XE(13188),
      UE = XE(13196),
      DE = XE(13171),
      qE = XE(13198),
      CE = XE(13139),
      IE = XE(13207);
    class cE {
      constructor(EE, mE) {
        this.onStateChange = UE.createSignal(), this.onError = UE.createSignal(), this.vy = UE.createSignal(), this.onJoin = UE.createSignal(), this.hasJoined = !1, this.onMessageHandlers = lE.createNanoEvents(), this.roomId = null, this.name = EE, this.packr = new IE.Packr, this.packr.encode(void 0), mE && (this.qJ = new(pE.getSerializer("schema")), this.rootSchema = mE, this.qJ.state = new mE), this.onError(((EE, mE) => {
          var XE;
          return null === (XE = console.warn) || void 0 === XE ? void 0 : XE.call(console, `colyseus.js - onError => (${EE}) ${mE}`)
        })), this.vy((() => this.qc()))
      }
      connect(EE, mE) {
        let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this,
          OE = arguments.length > 3 ? arguments[3] : void 0,
          pE = arguments.length > 4 ? arguments[4] : void 0;
        const lE = new uE.Connection(OE.protocol);
        if (XE.connection = lE, lE.events.onmessage = cE.prototype.onMessageCallback.bind(XE), lE.events.onclose = function(EE) {
            var uE;
            if (!XE.hasJoined) return null === (uE = console.warn) || void 0 === uE || uE.call(console, `Room connection was closed unexpectedly (${EE.code}): ${EE.reason}`), void XE.onError.invoke(EE.code, EE.reason);
            EE.code === CE.CloseCode.DEVMODE_RESTART && mE ? mE() : (XE.vy.invoke(EE.code, EE.reason), XE.destroy())
          }, lE.events.onerror = function(EE) {
            var mE;
            null === (mE = console.warn) || void 0 === mE || mE.call(console, `Room, onError (${EE.code}): ${EE.reason}`), XE.onError.invoke(EE.code, EE.reason)
          }, "h3" === OE.protocol) {
          const mE = new URL(EE);
          lE.connect(mE.origin, OE)
        } else lE.connect(EE, pE)
      }
      leave() {
        let EE = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return new Promise((mE => {
          this.vy((EE => mE(EE))), this.connection ? EE ? (this.packr.buffer[0] = OE.Protocol.LEAVE_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))) : this.connection.close() : this.vy.invoke(CE.CloseCode.CONSENTED)
        }))
      }
      Uc(EE, mE) {
        return this.onMessageHandlers.on(this.getMessageHandlerKey(EE), mE)
      }
      send(EE, mE) {
        const XE = {
          offset: 1
        };
        this.packr.buffer[0] = OE.Protocol.ROOM_DATA, "string" === typeof EE ? DE.encode.string(this.packr.buffer, EE, XE) : DE.encode.number(this.packr.buffer, EE, XE), this.packr.position = 0;
        const uE = void 0 !== mE ? this.packr.pack(mE, 2048 + XE.offset) : this.packr.buffer.subarray(0, XE.offset);
        this.connection.send(uE)
      }
      sendUnreliable(EE, mE) {
        const XE = {
          offset: 1
        };
        this.packr.buffer[0] = OE.Protocol.ROOM_DATA, "string" === typeof EE ? DE.encode.string(this.packr.buffer, EE, XE) : DE.encode.number(this.packr.buffer, EE, XE), this.packr.position = 0;
        const uE = void 0 !== mE ? this.packr.pack(mE, 2048 + XE.offset) : this.packr.buffer.subarray(0, XE.offset);
        this.connection.sendUnreliable(uE)
      }
      bR(EE, mE) {
        const XE = {
          offset: 1
        };
        if (this.packr.buffer[0] = OE.Protocol.ROOM_DATA_BYTES, "string" === typeof EE ? DE.encode.string(this.packr.buffer, EE, XE) : DE.encode.number(this.packr.buffer, EE, XE), mE.byteLength + XE.offset > this.packr.buffer.byteLength) {
          const EE = new Uint8Array(XE.offset + mE.byteLength);
          EE.set(this.packr.buffer), this.packr.useBuffer(EE)
        }
        this.packr.buffer.set(mE, XE.offset), this.connection.send(this.packr.buffer.subarray(0, XE.offset + mE.byteLength))
      }
      get state() {
        return this.qJ.getState()
      }
      qc() {
        this.onJoin.clear(), this.onStateChange.clear(), this.onError.clear(), this.vy.clear(), this.onMessageHandlers.events = {}, this.qJ instanceof qE.IG && (this.qJ.oI.root.callbacks = {})
      }
      onMessageCallback(EE) {
        const mE = new Uint8Array(EE.data),
          XE = {
            offset: 1
          },
          uE = mE[0];
        if (uE === OE.Protocol.JOIN_ROOM) {
          const EE = DE.decode.utf8Read(mE, XE, mE[XE.offset++]);
          if (this.serializerId = DE.decode.utf8Read(mE, XE, mE[XE.offset++]), !this.qJ) {
            const EE = pE.getSerializer(this.serializerId);
            this.qJ = new EE
          }
          mE.byteLength > XE.offset && this.qJ.handshake && this.qJ.handshake(mE, XE), this.reconnectionToken = `${this.roomId}:${EE}`, this.hasJoined = !0, this.onJoin.invoke(), this.packr.buffer[0] = OE.Protocol.JOIN_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))
        } else if (uE === OE.Protocol.ERROR) {
          const EE = DE.decode.number(mE, XE),
            uE = DE.decode.string(mE, XE);
          this.onError.invoke(EE, uE)
        } else if (uE === OE.Protocol.LEAVE_ROOM) this.leave();
        else if (uE === OE.Protocol.ROOM_STATE) this.qJ.setState(mE, XE), this.onStateChange.invoke(this.qJ.getState());
        else if (uE === OE.Protocol.ROOM_STATE_PATCH) this.qJ.patch(mE, XE), this.onStateChange.invoke(this.qJ.getState());
        else if (uE === OE.Protocol.ROOM_DATA) {
          const EE = DE.decode.stringCheck(mE, XE) ? DE.decode.string(mE, XE) : DE.decode.number(mE, XE),
            uE = mE.byteLength > XE.offset ? IE.unpack(mE, {
              start: XE.offset
            }) : void 0;
          this.dispatchMessage(EE, uE)
        } else if (uE === OE.Protocol.ROOM_DATA_BYTES) {
          const EE = DE.decode.stringCheck(mE, XE) ? DE.decode.string(mE, XE) : DE.decode.number(mE, XE);
          this.dispatchMessage(EE, mE.subarray(XE.offset))
        }
      }
      dispatchMessage(EE, mE) {
        var XE;
        const uE = this.getMessageHandlerKey(EE);
        this.onMessageHandlers.events[uE] ? this.onMessageHandlers.emit(uE, mE) : this.onMessageHandlers.events["*"] ? this.onMessageHandlers.emit("*", EE, mE) : null === (XE = console.warn) || void 0 === XE || XE.call(console, `colyseus.js: onMessage() not registered for type '${EE}'.`)
      }
      destroy() {
        this.qJ && this.qJ.teardown()
      }
      getMessageHandlerKey(EE) {
        switch (typeof EE) {
          case "string":
            return EE;
          case "number":
            return `i${EE}`;
          default:
            throw new Error("invalid message type.")
        }
      }
    }
    mE.fL = cE
  },
  13230: (EE, mE, XE) => {
    var uE = XE(13135);
    let OE;

    function pE() {
      if (!OE) try {
        OE = "undefined" !== typeof cc && cc.sys && cc.sys.localStorage ? cc.sys.localStorage : window.localStorage
      } catch (EE) {}
      return OE || "undefined" === typeof globalThis.indexedDB || (OE = new lE), OE || (OE = {
        cache: {},
        setItem: function(EE, mE) {
          this.cache[EE] = mE
        },
        getItem: function(EE) {
          this.cache[EE]
        },
        removeItem: function(EE) {
          delete this.cache[EE]
        }
      }), OE
    }
    class lE {
      constructor() {
        this.dbPromise = new Promise((EE => {
          const mE = indexedDB.open("_colyseus_storage", 1);
          mE.onupgradeneeded = () => mE.result.createObjectStore("store"), mE.onsuccess = () => EE(mE.result)
        }))
      }
      tx(EE, mE) {
        return uE.__awaiter(this, void 0, void 0, (function*() {
          const XE = (yield this.dbPromise).transaction("store", EE).objectStore("store");
          return mE(XE)
        }))
      }
      setItem(EE, mE) {
        return this.tx("readwrite", (XE => XE.put(mE, EE))).then()
      }
      getItem(EE) {
        return uE.__awaiter(this, void 0, void 0, (function*() {
          const mE = yield this.tx("readonly", (mE => mE.get(EE)));
          return new Promise((EE => {
            mE.onsuccess = () => EE(mE.result)
          }))
        }))
      }
      removeItem(EE) {
        return this.tx("readwrite", (mE => mE.delete(EE))).then()
      }
    }
    mE.getItem = function(EE, mE) {
      const XE = pE().getItem(EE);
      "undefined" !== typeof Promise && XE instanceof Promise ? XE.then((EE => mE(EE))) : mE(XE)
    }, mE.removeItem = function(EE) {
      pE().removeItem(EE)
    }, mE.setItem = function(EE, mE) {
      pE().setItem(EE, mE)
    }
  },
  13188: (EE, mE) => {
    mE.createNanoEvents = () => ({
      emit(EE) {
        let mE = this.events[EE] || [];
        for (var XE = arguments.length, uE = new Array(XE > 1 ? XE - 1 : 0), OE = 1; OE < XE; OE++) uE[OE - 1] = arguments[OE];
        for (let pE = 0, lE = mE.length; pE < lE; pE++) mE[pE](...uE)
      },
      events: {},
      on(EE, mE) {
        var XE;
        return (null === (XE = this.events[EE]) || void 0 === XE ? void 0 : XE.push(mE)) || (this.events[EE] = [mE]), () => {
          var XE;
          this.events[EE] = null === (XE = this.events[EE]) || void 0 === XE ? void 0 : XE.filter((EE => mE !== EE))
        }
      }
    })
  },
  13196: (EE, mE) => {
    class XE {
      constructor() {
        this.handlers = []
      }
      register(EE) {
        return this.handlers.push(EE), this
      }
      invoke() {
        for (var EE = arguments.length, mE = new Array(EE), XE = 0; XE < EE; XE++) mE[XE] = arguments[XE];
        this.handlers.forEach((EE => EE.apply(this, mE)))
      }
      invokeAsync() {
        for (var EE = arguments.length, mE = new Array(EE), XE = 0; XE < EE; XE++) mE[XE] = arguments[XE];
        return Promise.all(this.handlers.map((EE => EE.apply(this, mE))))
      }
      remove(EE) {
        const mE = this.handlers.indexOf(EE);
        this.handlers[mE] = this.handlers[this.handlers.length - 1], this.handlers.pop()
      }
      clear() {
        this.handlers = []
      }
    }
    mE.EventEmitter = XE, mE.createSignal = function() {
      const EE = new XE;

      function mE(mE) {
        return EE.register(mE, null === this)
      }
      return mE.once = mE => {
        const XE = function() {
          for (var uE = arguments.length, OE = new Array(uE), pE = 0; pE < uE; pE++) OE[pE] = arguments[pE];
          mE.apply(this, OE), EE.remove(XE)
        };
        EE.register(XE)
      }, mE.remove = mE => EE.remove(mE), mE.invoke = function() {
        return EE.invoke(...arguments)
      }, mE.invokeAsync = function() {
        return EE.invokeAsync(...arguments)
      }, mE.clear = () => EE.clear(), mE
    }
  },
  13139: (EE, mE) => {
    var XE;
    mE.CloseCode = void 0, (XE = mE.CloseCode || (mE.CloseCode = {}))[XE.CONSENTED = 4e3] = "CONSENTED", XE[XE.DEVMODE_RESTART = 4010] = "DEVMODE_RESTART";
    class uE extends Error {
      constructor(EE, mE) {
        super(mE), this.name = "ServerError", this.code = EE
      }
    }
    class OE extends Error {
      constructor(EE) {
        super(EE), this.name = "AbortError"
      }
    }
    mE.AbortError = OE, mE.ServerError = uE
  },
  13115: (EE, mE, XE) => {
    XE(13119);
    var uE = XE(13127),
      OE = XE(13180),
      pE = XE(13148),
      lE = XE(13222),
      UE = XE(13139),
      DE = XE(13198),
      qE = XE(13245),
      CE = XE(13183);
    CE.registerSerializer("schema", DE.IG), CE.registerSerializer("none", qE.NoneSerializer), mE.Client = uE.Client, mE.MatchMakeError = uE.MatchMakeError, Object.defineProperty(mE, "ErrorCode", {
      enumerable: !0,
      get: function() {
        return OE.ErrorCode
      }
    }), Object.defineProperty(mE, "Protocol", {
      enumerable: !0,
      get: function() {
        return OE.Protocol
      }
    }), mE.fL = pE.fL, mE.Auth = lE.Auth, mE.ServerError = UE.ServerError, mE.IG = DE.IG, mE.getStateCallbacks = DE.getStateCallbacks, mE.registerSerializer = CE.registerSerializer
  },
  13119: () => {
    ArrayBuffer.isView || (ArrayBuffer.isView = EE => null !== EE && "object" === typeof EE && EE.buffer instanceof ArrayBuffer), "undefined" === typeof globalThis && "undefined" !== typeof window && (window.globalThis = window), "undefined" === typeof FormData && (globalThis.FormData = class {})
  },
  13245: (EE, mE) => {
    mE.NoneSerializer = class {
      setState(EE) {}
      getState() {
        return null
      }
      patch(EE) {}
      teardown() {}
      handshake(EE) {}
    }
  },
  13198: (EE, mE, XE) => {
    var uE = XE(13171);
    mE.IG = class {
      setState(EE, mE) {
        this.oI.decode(EE, mE)
      }
      getState() {
        return this.state
      }
      patch(EE, mE) {
        return this.oI.decode(EE, mE)
      }
      teardown() {
        this.oI.root.clearRefs()
      }
      handshake(EE, mE) {
        this.state ? (uE.Reflection.decode(EE, mE), this.oI = new uE.Decoder(this.state)) : (this.oI = uE.Reflection.decode(EE, mE), this.state = this.oI.state)
      }
    }, mE.getStateCallbacks = function(EE) {
      try {
        return uE.getDecoderStateCallbacks(EE.qJ.oI)
      } catch (mE) {
        return
      }
    }
  },
  13183: (EE, mE) => {
    const XE = {};
    mE.getSerializer = function(EE) {
      const mE = XE[EE];
      if (!mE) throw new Error("missing serializer: " + EE);
      return mE
    }, mE.registerSerializer = function(EE, mE) {
      XE[EE] = mE
    }
  },
  13165: (EE, mE, XE) => {
    var uE = XE(13135),
      OE = XE(13171);
    mE.H3TransportTransport = class {
      constructor(EE) {
        this.events = EE, this.isOpen = !1, this.lengthPrefixBuffer = new Uint8Array(9)
      }
      connect(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const XE = mE.fingerprint && {
          serverCertificateHashes: [{
            algorithm: "sha-256",
            value: new Uint8Array(mE.fingerprint).buffer
          }]
        } || void 0;
        this.wt = new WebTransport(EE, XE), this.wt.ready.then((EE => {
          console.log("WebTransport ready!", EE), this.isOpen = !0, this.unreliableReader = this.wt.datagrams.readable.getReader(), this.unreliableWriter = this.wt.datagrams.writable.getWriter();
          this.wt.incomingBidirectionalStreams.getReader().read().then((EE => {
            this.reader = EE.value.readable.getReader(), this.writer = EE.value.writable.getWriter(), this.sendSeatReservation(mE.room.roomId, mE.sessionId, mE.reconnectionToken), this.readIncomingData(), this.readIncomingUnreliableData()
          })).catch((EE => {
            console.error("failed to read incoming stream", EE), console.error("TODO: close the connection")
          }))
        })).catch((EE => {
          console.log("WebTransport not ready!", EE), this._close()
        })), this.wt.closed.then((EE => {
          console.log("WebTransport closed w/ success", EE), this.events.onclose({
            code: EE.closeCode,
            reason: EE.reason
          })
        })).catch((EE => {
          console.log("WebTransport closed w/ error", EE), this.events.onerror(EE), this.events.onclose({
            code: EE.closeCode,
            reason: EE.reason
          })
        })).finally((() => {
          this._close()
        }))
      }
      send(EE) {
        const mE = OE.encode.number(this.lengthPrefixBuffer, EE.length, {
            offset: 0
          }),
          XE = new Uint8Array(mE + EE.length);
        XE.set(this.lengthPrefixBuffer.subarray(0, mE), 0), XE.set(EE, mE), this.writer.write(XE)
      }
      sendUnreliable(EE) {
        const mE = OE.encode.number(this.lengthPrefixBuffer, EE.length, {
            offset: 0
          }),
          XE = new Uint8Array(mE + EE.length);
        XE.set(this.lengthPrefixBuffer.subarray(0, mE), 0), XE.set(EE, mE), this.unreliableWriter.write(XE)
      }
      close(EE, mE) {
        try {
          this.wt.close({
            closeCode: EE,
            reason: mE
          })
        } catch (XE) {
          console.error(XE)
        }
      }
      readIncomingData() {
        return uE.__awaiter(this, void 0, void 0, (function*() {
          let EE;
          for (; this.isOpen;) {
            try {
              EE = yield this.reader.read();
              const mE = EE.value,
                XE = {
                  offset: 0
                };
              do {
                const EE = OE.decode.number(mE, XE);
                this.events.onmessage({
                  data: mE.subarray(XE.offset, XE.offset + EE)
                }), XE.offset += EE
              } while (XE.offset < mE.length)
            } catch (mE) {
              -1 === mE.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", mE);
              break
            }
            if (EE.done) break
          }
        }))
      }
      readIncomingUnreliableData() {
        return uE.__awaiter(this, void 0, void 0, (function*() {
          let EE;
          for (; this.isOpen;) {
            try {
              EE = yield this.unreliableReader.read();
              const mE = EE.value,
                XE = {
                  offset: 0
                };
              do {
                const EE = OE.decode.number(mE, XE);
                this.events.onmessage({
                  data: mE.subarray(XE.offset, XE.offset + EE)
                }), XE.offset += EE
              } while (XE.offset < mE.length)
            } catch (mE) {
              -1 === mE.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", mE);
              break
            }
            if (EE.done) break
          }
        }))
      }
      sendSeatReservation(EE, mE, XE) {
        const uE = {
            offset: 0
          },
          pE = [];
        OE.encode.string(pE, EE, uE), OE.encode.string(pE, mE, uE), XE && OE.encode.string(pE, XE, uE), this.writer.write(new Uint8Array(pE).buffer)
      }
      _close() {
        this.isOpen = !1
      }
    }
  },
  13175: (EE, mE, XE) => {
    var uE = XE(13177);
    const OE = globalThis.WebSocket || uE;
    mE.WebSocketTransport = class {
      constructor(EE) {
        this.events = EE
      }
      send(EE) {
        this.ws.send(EE)
      }
      sendUnreliable(EE) {
        console.warn("colyseus.js: The WebSocket transport does not support unreliable messages")
      }
      connect(EE, mE) {
        try {
          this.ws = new OE(EE, {
            headers: mE,
            protocols: this.protocols
          })
        } catch (XE) {
          this.ws = new OE(EE, this.protocols)
        }
        this.ws.binaryType = "arraybuffer", this.ws.onopen = this.events.onopen, this.ws.onmessage = this.events.onmessage, this.ws.onclose = this.events.onclose, this.ws.onerror = this.events.onerror
      }
      close(EE, mE) {
        this.ws.close(EE, mE)
      }
      get isOpen() {
        return this.ws.readyState === OE.OPEN
      }
    }
  },
  13177: EE => {
    EE.exports = function() {
      throw new Error("ws does not work in the browser. Browser clients must use the native WebSocket object")
    }
  },
  13219: (EE, mE, XE) => {
    function uE(EE, mE) {
      mE.headers = EE.headers || {}, mE.statusMessage = EE.statusText, mE.statusCode = EE.status, mE.data = EE.response
    }

    function OE(EE, mE, XE) {
      return new Promise((function(OE, pE) {
        XE = XE || {};
        var lE, UE, DE, qE = new XMLHttpRequest,
          CE = XE.body,
          IE = XE.headers || {};
        for (lE in XE.timeout && (qE.timeout = XE.timeout), qE.ontimeout = qE.onerror = function(EE) {
            EE.timeout = "timeout" == EE.type, pE(EE)
          }, qE.onabort = function(EE) {
            EE.aborted = !0, pE(EE)
          }, qE.open(EE, mE.href || mE), qE.onload = function() {
            for (DE = qE.getAllResponseHeaders().trim().split(/[\r\n]+/), uE(qE, qE); UE = DE.shift();) UE = UE.split(": "), qE.headers[UE.shift().toLowerCase()] = UE.join(": ");
            if ((UE = qE.headers["content-type"]) && ~UE.indexOf("application/json")) try {
              qE.data = JSON.parse(qE.data, XE.reviver)
            } catch (EE) {
              return uE(qE, EE), pE(EE)
            }(qE.status >= 400 ? pE : OE)(qE)
          }, typeof FormData < "u" && CE instanceof FormData || CE && "object" == typeof CE && (IE["content-type"] = "application/json", CE = JSON.stringify(CE)), qE.withCredentials = !!XE.withCredentials, IE) qE.setRequestHeader(lE, IE[lE]);
        qE.send(CE), XE.signal && XE.signal.addEventListener("abort", (function() {
          qE.abort()
        }))
      }))
    }
    XE.r(mE), XE.d(mE, {
      del: () => DE,
      get: () => pE,
      patch: () => UE,
      post: () => lE,
      put: () => qE,
      send: () => OE
    });
    var pE = OE.bind(OE, "GET"),
      lE = OE.bind(OE, "POST"),
      UE = OE.bind(OE, "PATCH"),
      DE = OE.bind(OE, "DELETE"),
      qE = OE.bind(OE, "PUT")
  },
  13207: (EE, mE, XE) => {
    var uE, OE, pE;
    XE.r(mE), XE.d(mE, {
      ALWAYS: () => km,
      C1: () => yE,
      DECIMAL_FIT: () => Zm,
      DECIMAL_ROUND: () => rm,
      Decoder: () => Dm,
      Encoder: () => Vm,
      FLOAT32_OPTIONS: () => Lm,
      NEVER: () => Ym,
      Packr: () => fm,
      RESERVE_START_SPACE: () => tm,
      RESET_BUFFER_MODE: () => am,
      REUSE_BUFFER_MODE: () => dm,
      Unpackr: () => QE,
      addExtension: () => Nm,
      clearSource: () => lm,
      decode: () => cm,
      decodeIter: () => EX,
      encode: () => nm,
      encodeIter: () => mX,
      isNativeAccelerationEnabled: () => FE,
      mapsAsObjects: () => uX,
      pack: () => Gm,
      roundFloat32: () => Jm,
      unpack: () => Cm,
      unpackMultiple: () => Im,
      useRecords: () => XX
    });
    try {
      uE = new TextDecoder
    } catch (OX) {}
    var lE = 0;
    const UE = [];
    var DE, qE, CE, IE, cE, LE = UE,
      ME = 0,
      eE = {},
      AE = 0,
      PE = 0,
      oE = [],
      JE = {
        useRecords: !1,
        mapsAsObjects: !0
      };
    class TE {}
    const yE = new TE;
    yE.name = "MessagePack 0xC1";
    var bE, HE, hE, jE = !1,
      zE = 2;
    try {
      new Function("")
    } catch (OX) {
      zE = 1 / 0
    }
    class QE {
      constructor(EE) {
        EE && (!1 === EE.useRecords && void 0 === EE.mapsAsObjects && (EE.mapsAsObjects = !0), EE.sequential && !1 !== EE.trusted && (EE.trusted = !0, EE.structures || 0 == EE.useRecords || (EE.structures = [], EE.maxSharedStructures || (EE.maxSharedStructures = 0))), EE.structures ? EE.structures.sharedLength = EE.structures.length : EE.getStructures && ((EE.structures = []).uninitialized = !0, EE.structures.sharedLength = 0), EE.int64AsNumber && (EE.int64AsType = "number")), Object.assign(this, EE)
      }
      unpack(EE, mE) {
        if (OE) return pm((() => (lm(), this ? this.unpack(EE, mE) : QE.prototype.unpack.call(JE, EE, mE))));
        EE.buffer || EE.constructor !== ArrayBuffer || (EE = "undefined" !== typeof Buffer ? Buffer.from(EE) : new Uint8Array(EE)), "object" === typeof mE ? (pE = mE.end || EE.length, lE = mE.start || 0) : (lE = 0, pE = mE > -1 ? mE : EE.length), ME = 0, PE = 0, qE = null, LE = UE, CE = null, OE = EE;
        try {
          cE = EE.dataView || (EE.dataView = new DataView(EE.buffer, EE.byteOffset, EE.byteLength))
        } catch (OX) {
          if (OE = null, EE instanceof Uint8Array) throw OX;
          throw new Error("Source must be a Uint8Array or Buffer but was a " + (EE && "object" == typeof EE ? EE.constructor.name : typeof EE))
        }
        if (this instanceof QE) {
          if (eE = this, this.structures) return DE = this.structures, SE(mE);
          (!DE || DE.length > 0) && (DE = [])
        } else eE = JE, (!DE || DE.length > 0) && (DE = []);
        return SE(mE)
      }
      unpackMultiple(EE, mE) {
        let XE, uE = 0;
        try {
          jE = !0;
          let OE = EE.length,
            pE = this ? this.unpack(EE, OE) : qm.unpack(EE, OE);
          if (!mE) {
            for (XE = [pE]; lE < OE;) uE = lE, XE.push(SE());
            return XE
          }
          if (!1 === mE(pE, uE, lE)) return;
          for (; lE < OE;)
            if (uE = lE, !1 === mE(SE(), uE, lE)) return
        } catch (OX) {
          throw OX.lastPosition = uE, OX.values = XE, OX
        } finally {
          jE = !1, lm()
        }
      }
      _mergeStructures(EE, mE) {
        HE && (EE = HE.call(this, EE)), EE = EE || [], Object.isFrozen(EE) && (EE = EE.map((EE => EE.slice(0))));
        for (let XE = 0, uE = EE.length; XE < uE; XE++) {
          let mE = EE[XE];
          mE && (mE.isShared = !0, XE >= 32 && (mE.highByte = XE - 32 >> 5))
        }
        EE.sharedLength = EE.length;
        for (let XE in mE || [])
          if (XE >= 0) {
            let uE = EE[XE],
              OE = mE[XE];
            OE && (uE && ((EE.restoreStructures || (EE.restoreStructures = []))[XE] = uE), EE[XE] = OE)
          } return this.structures = EE
      }
      decode(EE, mE) {
        return this.unpack(EE, mE)
      }
    }

    function SE(EE) {
      try {
        if (!eE.trusted && !jE) {
          let EE = DE.sharedLength || 0;
          EE < DE.length && (DE.length = EE)
        }
        let mE;
        if (eE.randomAccessStructure && OE[lE] < 64 && OE[lE] >= 32 && bE ? (mE = bE(OE, lE, pE, eE), OE = null, EE && EE.lazy || !mE || (mE = mE.toJSON()), lE = pE) : mE = sE(), CE && (lE = CE.postBundlePosition, CE = null), jE && (DE.restoreStructures = null), lE == pE) DE && DE.restoreStructures && iE(), DE = null, OE = null, IE && (IE = null);
        else {
          if (lE > pE) throw new Error("Unexpected end of MessagePack data");
          if (!jE) {
            let EE;
            try {
              EE = JSON.stringify(mE, ((EE, mE) => "bigint" === typeof mE ? `${mE}n` : mE)).slice(0, 100)
            } catch (OX) {
              EE = "(JSON view not available " + OX + ")"
            }
            throw new Error("Data read, but end of buffer not reached " + EE)
          }
        }
        return mE
      } catch (OX) {
        throw DE && DE.restoreStructures && iE(), lm(), (OX instanceof RangeError || OX.message.startsWith("Unexpected end of buffer") || lE > pE) && (OX.incomplete = !0), OX
      }
    }

    function iE() {
      for (let EE in DE.restoreStructures) DE[EE] = DE.restoreStructures[EE];
      DE.restoreStructures = null
    }

    function sE() {
      let EE = OE[lE++];
      if (EE < 160) {
        if (EE < 128) {
          if (EE < 64) return EE;
          {
            let mE = DE[63 & EE] || eE.getStructures && KE()[63 & EE];
            return mE ? (mE.read || (mE.read = BE(mE, 63 & EE)), mE.read()) : EE
          }
        }
        if (EE < 144) {
          if (EE -= 128, eE.mapsAsObjects) {
            let mE = {};
            for (let XE = 0; XE < EE; XE++) {
              let EE = aE();
              "__proto__" === EE && (EE = "__proto_"), mE[EE] = sE()
            }
            return mE
          } {
            let mE = new Map;
            for (let XE = 0; XE < EE; XE++) mE.set(sE(), sE());
            return mE
          }
        } {
          EE -= 144;
          let mE = new Array(EE);
          for (let XE = 0; XE < EE; XE++) mE[XE] = sE();
          return eE.freezeData ? Object.freeze(mE) : mE
        }
      }
      if (EE < 192) {
        let mE = EE - 160;
        if (PE >= lE) return qE.slice(lE - AE, (lE += mE) - AE);
        if (0 == PE && pE < 140) {
          let EE = mE < 16 ? YE(mE) : VE(mE);
          if (null != EE) return EE
        }
        return gE(mE)
      } {
        let mE;
        switch (EE) {
          case 192:
            return null;
          case 193:
            return CE ? (mE = sE(), mE > 0 ? CE[1].slice(CE.position1, CE.position1 += mE) : CE[0].slice(CE.position0, CE.position0 -= mE)) : yE;
          case 194:
            return !1;
          case 195:
            return !0;
          case 196:
            if (mE = OE[lE++], void 0 === mE) throw new Error("Unexpected end of buffer");
            return rE(mE);
          case 197:
            return mE = cE.getUint16(lE), lE += 2, rE(mE);
          case 198:
            return mE = cE.getUint32(lE), lE += 4, rE(mE);
          case 199:
            return ZE(OE[lE++]);
          case 200:
            return mE = cE.getUint16(lE), lE += 2, ZE(mE);
          case 201:
            return mE = cE.getUint32(lE), lE += 4, ZE(mE);
          case 202:
            if (mE = cE.getFloat32(lE), eE.useFloat32 > 2) {
              let EE = Um[(127 & OE[lE]) << 1 | OE[lE + 1] >> 7];
              return lE += 4, (EE * mE + (mE > 0 ? .5 : -.5) | 0) / EE
            }
            return lE += 4, mE;
          case 203:
            return mE = cE.getFloat64(lE), lE += 8, mE;
          case 204:
            return OE[lE++];
          case 205:
            return mE = cE.getUint16(lE), lE += 2, mE;
          case 206:
            return mE = cE.getUint32(lE), lE += 4, mE;
          case 207:
            return "number" === eE.int64AsType ? (mE = 4294967296 * cE.getUint32(lE), mE += cE.getUint32(lE + 4)) : "string" === eE.int64AsType ? mE = cE.getBigUint64(lE).toString() : "auto" === eE.int64AsType ? (mE = cE.getBigUint64(lE), mE <= BigInt(2) << BigInt(52) && (mE = Number(mE))) : mE = cE.getBigUint64(lE), lE += 8, mE;
          case 208:
            return cE.getInt8(lE++);
          case 209:
            return mE = cE.getInt16(lE), lE += 2, mE;
          case 210:
            return mE = cE.getInt32(lE), lE += 4, mE;
          case 211:
            return "number" === eE.int64AsType ? (mE = 4294967296 * cE.getInt32(lE), mE += cE.getUint32(lE + 4)) : "string" === eE.int64AsType ? mE = cE.getBigInt64(lE).toString() : "auto" === eE.int64AsType ? (mE = cE.getBigInt64(lE), mE >= BigInt(-2) << BigInt(52) && mE <= BigInt(2) << BigInt(52) && (mE = Number(mE))) : mE = cE.getBigInt64(lE), lE += 8, mE;
          case 212:
            if (mE = OE[lE++], 114 == mE) return Em(63 & OE[lE++]);
            {
              let EE = oE[mE];
              if (EE) return EE.read ? (lE++, EE.read(sE())) : EE.noBuffer ? (lE++, EE()) : EE(OE.subarray(lE, ++lE));
              throw new Error("Unknown extension " + mE)
            }
          case 213:
            return mE = OE[lE], 114 == mE ? (lE++, Em(63 & OE[lE++], OE[lE++])) : ZE(2);
          case 214:
            return ZE(4);
          case 215:
            return ZE(8);
          case 216:
            return ZE(16);
          case 217:
            return mE = OE[lE++], PE >= lE ? qE.slice(lE - AE, (lE += mE) - AE) : WE(mE);
          case 218:
            return mE = cE.getUint16(lE), PE >= (lE += 2) ? qE.slice(lE - AE, (lE += mE) - AE) : xE(mE);
          case 219:
            return mE = cE.getUint32(lE), PE >= (lE += 4) ? qE.slice(lE - AE, (lE += mE) - AE) : NE(mE);
          case 220:
            return mE = cE.getUint16(lE), lE += 2, GE(mE);
          case 221:
            return mE = cE.getUint32(lE), lE += 4, GE(mE);
          case 222:
            return mE = cE.getUint16(lE), lE += 2, vE(mE);
          case 223:
            return mE = cE.getUint32(lE), lE += 4, vE(mE);
          default:
            if (EE >= 224) return EE - 256;
            if (void 0 === EE) {
              let EE = new Error("Unexpected end of MessagePack data");
              throw EE.incomplete = !0, EE
            }
            throw new Error("Unknown MessagePack token " + EE)
        }
      }
    }
    const RE = /^[a-zA-Z_$][a-zA-Z\d_$]*$/;

    function BE(EE, mE) {
      function XE() {
        if (XE.count++ > zE) {
          let XE = EE.read = new Function("r", "return function(){return " + (eE.freezeData ? "Object.freeze" : "") + "({" + EE.map((EE => "__proto__" === EE ? "__proto_:r()" : RE.test(EE) ? EE + ":r()" : "[" + JSON.stringify(EE) + "]:r()")).join(",") + "})}")(sE);
          return 0 === EE.highByte && (EE.read = fE(mE, EE.read)), XE()
        }
        let uE = {};
        for (let mE = 0, XE = EE.length; mE < XE; mE++) {
          let XE = EE[mE];
          "__proto__" === XE && (XE = "__proto_"), uE[XE] = sE()
        }
        return eE.freezeData ? Object.freeze(uE) : uE
      }
      return XE.count = 0, 0 === EE.highByte ? fE(mE, XE) : XE
    }
    const fE = (EE, mE) => function() {
      let XE = OE[lE++];
      if (0 === XE) return mE();
      let uE = EE < 32 ? -(EE + (XE << 5)) : EE + (XE << 5),
        pE = DE[uE] || KE()[uE];
      if (!pE) throw new Error("Record id is not defined for " + uE);
      return pE.read || (pE.read = BE(pE, EE)), pE.read()
    };

    function KE() {
      let EE = pm((() => (OE = null, eE.getStructures())));
      return DE = eE._mergeStructures(EE, DE)
    }
    var gE = wE,
      WE = wE,
      xE = wE,
      NE = wE;
    let FE = !1;

    function wE(EE) {
      let mE;
      if (EE < 16 && (mE = YE(EE))) return mE;
      if (EE > 64 && uE) return uE.decode(OE.subarray(lE, lE += EE));
      const XE = lE + EE,
        pE = [];
      for (mE = ""; lE < XE;) {
        const EE = OE[lE++];
        if (0 === (128 & EE)) pE.push(EE);
        else if (192 === (224 & EE)) {
          const mE = 63 & OE[lE++];
          pE.push((31 & EE) << 6 | mE)
        } else if (224 === (240 & EE)) {
          const mE = 63 & OE[lE++],
            XE = 63 & OE[lE++];
          pE.push((31 & EE) << 12 | mE << 6 | XE)
        } else if (240 === (248 & EE)) {
          let mE = (7 & EE) << 18 | (63 & OE[lE++]) << 12 | (63 & OE[lE++]) << 6 | 63 & OE[lE++];
          mE > 65535 && (mE -= 65536, pE.push(mE >>> 10 & 1023 | 55296), mE = 56320 | 1023 & mE), pE.push(mE)
        } else pE.push(EE);
        pE.length >= 4096 && (mE += nE.apply(String, pE), pE.length = 0)
      }
      return pE.length > 0 && (mE += nE.apply(String, pE)), mE
    }

    function GE(EE) {
      let mE = new Array(EE);
      for (let XE = 0; XE < EE; XE++) mE[XE] = sE();
      return eE.freezeData ? Object.freeze(mE) : mE
    }

    function vE(EE) {
      if (eE.mapsAsObjects) {
        let mE = {};
        for (let XE = 0; XE < EE; XE++) {
          let EE = aE();
          "__proto__" === EE && (EE = "__proto_"), mE[EE] = sE()
        }
        return mE
      } {
        let mE = new Map;
        for (let XE = 0; XE < EE; XE++) mE.set(sE(), sE());
        return mE
      }
    }
    var nE = String.fromCharCode;

    function VE(EE) {
      let mE = lE,
        XE = new Array(EE);
      for (let uE = 0; uE < EE; uE++) {
        const EE = OE[lE++];
        if ((128 & EE) > 0) return void(lE = mE);
        XE[uE] = EE
      }
      return nE.apply(String, XE)
    }

    function YE(EE) {
      if (EE < 4) {
        if (EE < 2) {
          if (0 === EE) return "";
          {
            let EE = OE[lE++];
            return (128 & EE) > 1 ? void(lE -= 1) : nE(EE)
          }
        } {
          let mE = OE[lE++],
            XE = OE[lE++];
          if ((128 & mE) > 0 || (128 & XE) > 0) return void(lE -= 2);
          if (EE < 3) return nE(mE, XE);
          let uE = OE[lE++];
          return (128 & uE) > 0 ? void(lE -= 3) : nE(mE, XE, uE)
        }
      } {
        let mE = OE[lE++],
          XE = OE[lE++],
          uE = OE[lE++],
          pE = OE[lE++];
        if ((128 & mE) > 0 || (128 & XE) > 0 || (128 & uE) > 0 || (128 & pE) > 0) return void(lE -= 4);
        if (EE < 6) {
          if (4 === EE) return nE(mE, XE, uE, pE);
          {
            let EE = OE[lE++];
            return (128 & EE) > 0 ? void(lE -= 5) : nE(mE, XE, uE, pE, EE)
          }
        }
        if (EE < 8) {
          let UE = OE[lE++],
            DE = OE[lE++];
          if ((128 & UE) > 0 || (128 & DE) > 0) return void(lE -= 6);
          if (EE < 7) return nE(mE, XE, uE, pE, UE, DE);
          let qE = OE[lE++];
          return (128 & qE) > 0 ? void(lE -= 7) : nE(mE, XE, uE, pE, UE, DE, qE)
        } {
          let UE = OE[lE++],
            DE = OE[lE++],
            qE = OE[lE++],
            CE = OE[lE++];
          if ((128 & UE) > 0 || (128 & DE) > 0 || (128 & qE) > 0 || (128 & CE) > 0) return void(lE -= 8);
          if (EE < 10) {
            if (8 === EE) return nE(mE, XE, uE, pE, UE, DE, qE, CE);
            {
              let EE = OE[lE++];
              return (128 & EE) > 0 ? void(lE -= 9) : nE(mE, XE, uE, pE, UE, DE, qE, CE, EE)
            }
          }
          if (EE < 12) {
            let IE = OE[lE++],
              cE = OE[lE++];
            if ((128 & IE) > 0 || (128 & cE) > 0) return void(lE -= 10);
            if (EE < 11) return nE(mE, XE, uE, pE, UE, DE, qE, CE, IE, cE);
            let LE = OE[lE++];
            return (128 & LE) > 0 ? void(lE -= 11) : nE(mE, XE, uE, pE, UE, DE, qE, CE, IE, cE, LE)
          } {
            let IE = OE[lE++],
              cE = OE[lE++],
              LE = OE[lE++],
              ME = OE[lE++];
            if ((128 & IE) > 0 || (128 & cE) > 0 || (128 & LE) > 0 || (128 & ME) > 0) return void(lE -= 12);
            if (EE < 14) {
              if (12 === EE) return nE(mE, XE, uE, pE, UE, DE, qE, CE, IE, cE, LE, ME);
              {
                let EE = OE[lE++];
                return (128 & EE) > 0 ? void(lE -= 13) : nE(mE, XE, uE, pE, UE, DE, qE, CE, IE, cE, LE, ME, EE)
              }
            } {
              let eE = OE[lE++],
                AE = OE[lE++];
              if ((128 & eE) > 0 || (128 & AE) > 0) return void(lE -= 14);
              if (EE < 15) return nE(mE, XE, uE, pE, UE, DE, qE, CE, IE, cE, LE, ME, eE, AE);
              let PE = OE[lE++];
              return (128 & PE) > 0 ? void(lE -= 15) : nE(mE, XE, uE, pE, UE, DE, qE, CE, IE, cE, LE, ME, eE, AE, PE)
            }
          }
        }
      }
    }

    function kE() {
      let EE, mE = OE[lE++];
      if (mE < 192) EE = mE - 160;
      else switch (mE) {
        case 217:
          EE = OE[lE++];
          break;
        case 218:
          EE = cE.getUint16(lE), lE += 2;
          break;
        case 219:
          EE = cE.getUint32(lE), lE += 4;
          break;
        default:
          throw new Error("Expected string")
      }
      return wE(EE)
    }

    function rE(EE) {
      return eE.copyBuffers ? Uint8Array.prototype.slice.call(OE, lE, lE += EE) : OE.subarray(lE, lE += EE)
    }

    function ZE(EE) {
      let mE = OE[lE++];
      if (oE[mE]) {
        let XE;
        return oE[mE](OE.subarray(lE, XE = lE += EE), (EE => {
          lE = EE;
          try {
            return sE()
          } finally {
            lE = XE
          }
        }))
      }
      throw new Error("Unknown extension type " + mE)
    }
    var dE = new Array(4096);

    function aE() {
      let EE = OE[lE++];
      if (!(EE >= 160 && EE < 192)) return lE--, tE(sE());
      if (EE -= 160, PE >= lE) return qE.slice(lE - AE, (lE += EE) - AE);
      if (!(0 == PE && pE < 180)) return gE(EE);
      let mE, XE = 4095 & (EE << 5 ^ (EE > 1 ? cE.getUint16(lE) : EE > 0 ? OE[lE] : 0)),
        uE = dE[XE],
        UE = lE,
        DE = lE + EE - 3,
        CE = 0;
      if (uE && uE.bytes == EE) {
        for (; UE < DE;) {
          if (mE = cE.getUint32(UE), mE != uE[CE++]) {
            UE = 1879048192;
            break
          }
          UE += 4
        }
        for (DE += 3; UE < DE;)
          if (mE = OE[UE++], mE != uE[CE++]) {
            UE = 1879048192;
            break
          } if (UE === DE) return lE = UE, uE.string;
        DE -= 3, UE = lE
      }
      for (uE = [], dE[XE] = uE, uE.bytes = EE; UE < DE;) mE = cE.getUint32(UE), uE.push(mE), UE += 4;
      for (DE += 3; UE < DE;) mE = OE[UE++], uE.push(mE);
      let IE = EE < 16 ? YE(EE) : VE(EE);
      return uE.string = null != IE ? IE : gE(EE)
    }

    function tE(EE) {
      if ("string" === typeof EE) return EE;
      if ("number" === typeof EE || "boolean" === typeof EE || "bigint" === typeof EE) return EE.toString();
      if (null == EE) return EE + "";
      if (eE.allowArraysInMapKeys && Array.isArray(EE) && EE.flat().every((EE => ["string", "number", "boolean", "bigint"].includes(typeof EE)))) return EE.flat().toString();
      throw new Error("Invalid property type for record: " + typeof EE)
    }
    const Em = (EE, mE) => {
      let XE = sE().map(tE),
        uE = EE;
      void 0 !== mE && (EE = EE < 32 ? -((mE << 5) + EE) : (mE << 5) + EE, XE.highByte = mE);
      let OE = DE[EE];
      return OE && (OE.isShared || jE) && ((DE.restoreStructures || (DE.restoreStructures = []))[EE] = OE), DE[EE] = XE, XE.read = BE(XE, uE), XE.read()
    };
    oE[0] = () => {}, oE[0].noBuffer = !0, oE[66] = EE => {
      let mE = EE.length,
        XE = BigInt(128 & EE[0] ? EE[0] - 256 : EE[0]);
      for (let uE = 1; uE < mE; uE++) XE <<= BigInt(8), XE += BigInt(EE[uE]);
      return XE
    };
    let mm = {
      Error: Error,
      TypeError: TypeError,
      ReferenceError: ReferenceError
    };
    oE[101] = () => {
      let EE = sE();
      return (mm[EE[0]] || Error)(EE[1], {
        cause: EE[2]
      })
    }, oE[105] = EE => {
      if (!1 === eE.structuredClone) throw new Error("Structured clone extension is disabled");
      let mE = cE.getUint32(lE - 4);
      IE || (IE = new Map);
      let XE, uE = OE[lE];
      XE = uE >= 144 && uE < 160 || 220 == uE || 221 == uE ? [] : {};
      let pE = {
        target: XE
      };
      IE.set(mE, pE);
      let UE = sE();
      return pE.used ? Object.assign(XE, UE) : (pE.target = UE, UE)
    }, oE[112] = EE => {
      if (!1 === eE.structuredClone) throw new Error("Structured clone extension is disabled");
      let mE = cE.getUint32(lE - 4),
        XE = IE.get(mE);
      return XE.used = !0, XE.target
    }, oE[115] = () => new Set(sE());
    const Xm = ["Int8", "Uint8", "Uint8Clamped", "Int16", "Uint16", "Int32", "Uint32", "Float32", "Float64", "BigInt64", "BigUint64"].map((EE => EE + "Array"));
    let um = "object" === typeof globalThis ? globalThis : window;
    oE[116] = EE => {
      let mE = EE[0],
        XE = Xm[mE];
      if (!XE) {
        if (16 === mE) {
          let mE = new ArrayBuffer(EE.length - 1);
          return new Uint8Array(mE).set(EE.subarray(1)), mE
        }
        throw new Error("Could not find typed array for code " + mE)
      }
      return new um[XE](Uint8Array.prototype.slice.call(EE, 1).buffer)
    }, oE[120] = () => {
      let EE = sE();
      return new RegExp(EE[0], EE[1])
    };
    const Om = [];

    function pm(EE) {
      hE && hE();
      let mE = pE,
        XE = lE,
        uE = ME,
        UE = AE,
        oE = PE,
        JE = qE,
        TE = LE,
        yE = IE,
        bE = CE,
        HE = new Uint8Array(OE.slice(0, pE)),
        zE = DE,
        QE = DE.slice(0, DE.length),
        SE = eE,
        iE = jE,
        sE = EE();
      return pE = mE, lE = XE, ME = uE, AE = UE, PE = oE, qE = JE, LE = TE, IE = yE, CE = bE, OE = HE, jE = iE, (DE = zE).splice(0, DE.length, ...QE), eE = SE, cE = new DataView(OE.buffer, OE.byteOffset, OE.byteLength), sE
    }

    function lm() {
      OE = null, IE = null, DE = null
    }
    oE[98] = EE => {
      let mE = (EE[0] << 24) + (EE[1] << 16) + (EE[2] << 8) + EE[3],
        XE = lE;
      return lE += mE - EE.length, CE = Om, (CE = [kE(), kE()]).position0 = 0, CE.position1 = 0, CE.postBundlePosition = lE, lE = XE, sE()
    }, oE[255] = EE => 4 == EE.length ? new Date(1e3 * (16777216 * EE[0] + (EE[1] << 16) + (EE[2] << 8) + EE[3])) : 8 == EE.length ? new Date(((EE[0] << 22) + (EE[1] << 14) + (EE[2] << 6) + (EE[3] >> 2)) / 1e6 + 1e3 * (4294967296 * (3 & EE[3]) + 16777216 * EE[4] + (EE[5] << 16) + (EE[6] << 8) + EE[7])) : 12 == EE.length ? new Date(((EE[0] << 24) + (EE[1] << 16) + (EE[2] << 8) + EE[3]) / 1e6 + 1e3 * ((128 & EE[4] ? -281474976710656 : 0) + 1099511627776 * EE[6] + 4294967296 * EE[7] + 16777216 * EE[8] + (EE[9] << 16) + (EE[10] << 8) + EE[11])) : new Date("invalid");
    const Um = new Array(147);
    for (let pX = 0; pX < 256; pX++) Um[pX] = +("1e" + Math.floor(45.15 - .30103 * pX));
    const Dm = QE;
    var qm = new QE({
      useRecords: !1
    });
    const Cm = qm.unpack,
      Im = qm.unpackMultiple,
      cm = qm.unpack,
      Lm = {
        NEVER: 0,
        ALWAYS: 1,
        DECIMAL_ROUND: 3,
        DECIMAL_FIT: 4
      };
    let Mm, em, Am, Pm = new Float32Array(1),
      om = new Uint8Array(Pm.buffer, 0, 4);

    function Jm(EE) {
      Pm[0] = EE;
      let mE = Um[(127 & om[3]) << 1 | om[2] >> 7];
      return (mE * EE + (EE > 0 ? .5 : -.5) | 0) / mE
    }
    try {
      Mm = new TextEncoder
    } catch (OX) {}
    const Tm = "undefined" !== typeof Buffer,
      ym = Tm ? function(EE) {
        return Buffer.allocUnsafeSlow(EE)
      } : Uint8Array,
      bm = Tm ? Buffer : Uint8Array,
      Hm = Tm ? 4294967296 : 2144337920;
    let hm, jm, zm, Qm, Sm, im = 0,
      sm = null;
    const Rm = /[\u0080-\uFFFF]/,
      Bm = Symbol("record-id");
    class fm extends QE {
      constructor(EE) {
        let mE, XE, uE, OE;
        super(EE), this.offset = 0;
        let pE = bm.prototype.utf8Write ? function(EE, mE) {
            return hm.utf8Write(EE, mE, hm.byteLength - mE)
          } : !(!Mm || !Mm.encodeInto) && function(EE, mE) {
            return Mm.encodeInto(EE, hm.subarray(mE)).written
          },
          lE = this;
        EE || (EE = {});
        let UE = EE && EE.sequential,
          DE = EE.structures || EE.saveStructures,
          qE = EE.maxSharedStructures;
        if (null == qE && (qE = DE ? 32 : 0), qE > 8160) throw new Error("Maximum maxSharedStructure is 8160");
        EE.structuredClone && void 0 == EE.moreTypes && (this.moreTypes = !0);
        let CE = EE.maxOwnStructures;
        null == CE && (CE = DE ? 32 : 64), this.structures || 0 == EE.useRecords || (this.structures = []);
        let IE = qE > 32 || CE + qE > 64,
          cE = qE + 64,
          LE = qE + CE + 64;
        if (LE > 8256) throw new Error("Maximum maxSharedStructure + maxOwnStructure is 8192");
        let ME = [],
          eE = 0,
          AE = 0;
        this.pack = this.encode = function(EE, pE) {
          if (hm || (hm = new ym(8192), zm = hm.dataView || (hm.dataView = new DataView(hm.buffer, 0, 8192)), im = 0), Qm = hm.length - 10, Qm - im < 2048 ? (hm = new ym(hm.length), zm = hm.dataView || (hm.dataView = new DataView(hm.buffer, 0, hm.length)), Qm = hm.length - 10, im = 0) : im = im + 7 & 2147483640, mE = im, pE & tm && (im += 255 & pE), OE = lE.structuredClone ? new Map : null, lE.bundleStrings && "string" !== typeof EE ? (sm = [], sm.size = 1 / 0) : sm = null, uE = lE.structures, uE) {
            uE.uninitialized && (uE = lE._mergeStructures(lE.getStructures()));
            let EE = uE.sharedLength || 0;
            if (EE > qE) throw new Error("Shared structures is larger than maximum shared structures, try increasing maxSharedStructures to " + uE.sharedLength);
            if (!uE.transitions) {
              uE.transitions = Object.create(null);
              for (let mE = 0; mE < EE; mE++) {
                let EE = uE[mE];
                if (!EE) continue;
                let XE, OE = uE.transitions;
                for (let mE = 0, uE = EE.length; mE < uE; mE++) {
                  let uE = EE[mE];
                  XE = OE[uE], XE || (XE = OE[uE] = Object.create(null)), OE = XE
                }
                OE[Bm] = mE + 64
              }
              this.lastNamedStructuresLength = EE
            }
            UE || (uE.nextId = EE + 64)
          }
          let DE;
          XE && (XE = !1);
          try {
            lE.randomAccessStructure && EE && EE.constructor && EE.constructor === Object ? QE(EE) : JE(EE);
            let XE = sm;
            if (sm && xm(mE, JE, 0), OE && OE.idsToInsert) {
              let EE = OE.idsToInsert.sort(((EE, mE) => EE.offset > mE.offset ? 1 : -1)),
                uE = EE.length,
                pE = -1;
              for (; XE && uE > 0;) {
                let OE = EE[--uE].offset + mE;
                OE < XE.stringsPosition + mE && -1 === pE && (pE = 0), OE > XE.position + mE ? pE >= 0 && (pE += 6) : (pE >= 0 && (zm.setUint32(XE.position + mE, zm.getUint32(XE.position + mE) + pE), pE = -1), XE = XE.previous, uE++)
              }
              pE >= 0 && XE && zm.setUint32(XE.position + mE, zm.getUint32(XE.position + mE) + pE), im += 6 * EE.length, im > Qm && hE(im), lE.offset = im;
              let UE = function(EE, mE) {
                let XE, uE = 6 * mE.length,
                  OE = EE.length - uE;
                for (; XE = mE.pop();) {
                  let mE = XE.offset,
                    pE = XE.id;
                  EE.copyWithin(mE + uE, mE, OE), uE -= 6;
                  let lE = mE + uE;
                  EE[lE++] = 214, EE[lE++] = 105, EE[lE++] = pE >> 24, EE[lE++] = pE >> 16 & 255, EE[lE++] = pE >> 8 & 255, EE[lE++] = 255 & pE, OE = mE
                }
                return EE
              }(hm.subarray(mE, im), EE);
              return OE = null, UE
            }
            return lE.offset = im, pE & dm ? (hm.start = mE, hm.end = im, hm) : hm.subarray(mE, im)
          } catch (OX) {
            throw DE = OX, OX
          } finally {
            if (uE && (PE(), XE && lE.saveStructures)) {
              let XE = uE.sharedLength || 0,
                OE = hm.subarray(mE, im),
                UE = Fm(uE, lE);
              if (!DE) return !1 === lE.saveStructures(UE, UE.isCompatible) ? lE.pack(EE, pE) : (lE.lastNamedStructuresLength = XE, hm.length > 1073741824 && (hm = null), OE)
            }
            hm.length > 1073741824 && (hm = null), pE & am && (im = mE)
          }
        };
        const PE = () => {
            AE < 10 && AE++;
            let EE = uE.sharedLength || 0;
            if (uE.length > EE && !UE && (uE.length = EE), eE > 1e4) uE.transitions = null, AE = 0, eE = 0, ME.length > 0 && (ME = []);
            else if (ME.length > 0 && !UE) {
              for (let EE = 0, mE = ME.length; EE < mE; EE++) ME[EE][Bm] = 0;
              ME = []
            }
          },
          oE = EE => {
            var mE = EE.length;
            mE < 16 ? hm[im++] = 144 | mE : mE < 65536 ? (hm[im++] = 220, hm[im++] = mE >> 8, hm[im++] = 255 & mE) : (hm[im++] = 221, zm.setUint32(im, mE), im += 4);
            for (let XE = 0; XE < mE; XE++) JE(EE[XE])
          },
          JE = EE => {
            im > Qm && (hm = hE(im));
            var XE, uE = typeof EE;
            if ("string" === uE) {
              let uE, OE = EE.length;
              if (sm && OE >= 4 && OE < 4096) {
                if ((sm.size += OE) > 21760) {
                  let EE, XE, uE = (sm[0] ? 3 * sm[0].length + sm[1].length : 0) + 10;
                  im + uE > Qm && (hm = hE(im + uE)), sm.position ? (XE = sm, hm[im] = 200, im += 3, hm[im++] = 98, EE = im - mE, im += 4, xm(mE, JE, 0), zm.setUint16(EE + mE - 3, im - mE - EE)) : (hm[im++] = 214, hm[im++] = 98, EE = im - mE, im += 4), sm = ["", ""], sm.previous = XE, sm.size = 0, sm.position = EE
                }
                let XE = Rm.test(EE);
                return sm[XE ? 0 : 1] += EE, hm[im++] = 193, void JE(XE ? -OE : OE)
              }
              uE = OE < 32 ? 1 : OE < 256 ? 2 : OE < 65536 ? 3 : 5;
              let lE = 3 * OE;
              if (im + lE > Qm && (hm = hE(im + lE)), OE < 64 || !pE) {
                let mE, pE, lE, UE = im + uE;
                for (mE = 0; mE < OE; mE++) pE = EE.charCodeAt(mE), pE < 128 ? hm[UE++] = pE : pE < 2048 ? (hm[UE++] = pE >> 6 | 192, hm[UE++] = 63 & pE | 128) : 55296 === (64512 & pE) && 56320 === (64512 & (lE = EE.charCodeAt(mE + 1))) ? (pE = 65536 + ((1023 & pE) << 10) + (1023 & lE), mE++, hm[UE++] = pE >> 18 | 240, hm[UE++] = pE >> 12 & 63 | 128, hm[UE++] = pE >> 6 & 63 | 128, hm[UE++] = 63 & pE | 128) : (hm[UE++] = pE >> 12 | 224, hm[UE++] = pE >> 6 & 63 | 128, hm[UE++] = 63 & pE | 128);
                XE = UE - im - uE
              } else XE = pE(EE, im + uE);
              XE < 32 ? hm[im++] = 160 | XE : XE < 256 ? (uE < 2 && hm.copyWithin(im + 2, im + 1, im + 1 + XE), hm[im++] = 217, hm[im++] = XE) : XE < 65536 ? (uE < 3 && hm.copyWithin(im + 3, im + 2, im + 2 + XE), hm[im++] = 218, hm[im++] = XE >> 8, hm[im++] = 255 & XE) : (uE < 5 && hm.copyWithin(im + 5, im + 3, im + 3 + XE), hm[im++] = 219, zm.setUint32(im, XE), im += 4), im += XE
            } else if ("number" === uE)
              if (EE >>> 0 === EE) EE < 32 || EE < 128 && !1 === this.useRecords || EE < 64 && !this.randomAccessStructure ? hm[im++] = EE : EE < 256 ? (hm[im++] = 204, hm[im++] = EE) : EE < 65536 ? (hm[im++] = 205, hm[im++] = EE >> 8, hm[im++] = 255 & EE) : (hm[im++] = 206, zm.setUint32(im, EE), im += 4);
              else if ((EE | 0) === EE) EE >= -32 ? hm[im++] = 256 + EE : EE >= -128 ? (hm[im++] = 208, hm[im++] = EE + 256) : EE >= -32768 ? (hm[im++] = 209, zm.setInt16(im, EE), im += 2) : (hm[im++] = 210, zm.setInt32(im, EE), im += 4);
            else {
              let mE;
              if ((mE = this.useFloat32) > 0 && EE < 4294967296 && EE >= -2147483648) {
                let XE;
                if (hm[im++] = 202, zm.setFloat32(im, EE), mE < 4 || ((XE = EE * Um[(127 & hm[im]) << 1 | hm[im + 1] >> 7]) | 0) === XE) return void(im += 4);
                im--
              }
              hm[im++] = 203, zm.setFloat64(im, EE), im += 8
            } else if ("object" === uE || "function" === uE)
              if (EE) {
                if (OE) {
                  let XE = OE.get(EE);
                  if (XE) {
                    if (!XE.id) {
                      let EE = OE.idsToInsert || (OE.idsToInsert = []);
                      XE.id = EE.push(XE)
                    }
                    return hm[im++] = 214, hm[im++] = 112, zm.setUint32(im, XE.id), void(im += 4)
                  }
                  OE.set(EE, {
                    offset: im - mE
                  })
                }
                let pE = EE.constructor;
                if (pE === Object) HE(EE);
                else if (pE === Array) oE(EE);
                else if (pE === Map)
                  if (this.mapAsEmptyObject) hm[im++] = 128;
                  else {
                    (XE = EE.size) < 16 ? hm[im++] = 128 | XE : XE < 65536 ? (hm[im++] = 222, hm[im++] = XE >> 8, hm[im++] = 255 & XE) : (hm[im++] = 223, zm.setUint32(im, XE), im += 4);
                    for (let [mE, XE] of EE) JE(mE), JE(XE)
                  }
                else {
                  for (let mE = 0, XE = em.length; mE < XE; mE++) {
                    if (EE instanceof Am[mE]) {
                      let XE = em[mE];
                      if (XE.write) {
                        XE.type && (hm[im++] = 212, hm[im++] = XE.type, hm[im++] = 0);
                        let mE = XE.write.call(this, EE);
                        return void(mE === EE ? Array.isArray(EE) ? oE(EE) : HE(EE) : JE(mE))
                      }
                      let uE, OE = hm,
                        pE = zm,
                        lE = im;
                      hm = null;
                      try {
                        uE = XE.pack.call(this, EE, (EE => (hm = OE, OE = null, im += EE, im > Qm && hE(im), {
                          target: hm,
                          targetView: zm,
                          position: im - EE
                        })), JE)
                      } finally {
                        OE && (hm = OE, zm = pE, im = lE, Qm = hm.length - 10)
                      }
                      return void(uE && (uE.length + im > Qm && hE(uE.length + im), im = Wm(uE, hm, im, XE.type)))
                    }
                  }
                  if (Array.isArray(EE)) oE(EE);
                  else {
                    if (EE.toJSON) {
                      const mE = EE.toJSON();
                      if (mE !== EE) return JE(mE)
                    }
                    if ("function" === uE) return JE(this.writeFunction && this.writeFunction(EE));
                    HE(EE)
                  }
                }
              } else hm[im++] = 192;
            else if ("boolean" === uE) hm[im++] = EE ? 195 : 194;
            else if ("bigint" === uE) {
              if (EE < BigInt(1) << BigInt(63) && EE >= -(BigInt(1) << BigInt(63))) hm[im++] = 211, zm.setBigInt64(im, EE);
              else if (EE < BigInt(1) << BigInt(64) && EE > 0) hm[im++] = 207, zm.setBigUint64(im, EE);
              else {
                if (!this.largeBigIntToFloat) {
                  if (this.largeBigIntToString) return JE(EE.toString());
                  if (this.useBigIntExtension && EE < BigInt(2) ** BigInt(1023) && EE > -(BigInt(2) ** BigInt(1023))) {
                    hm[im++] = 199, im++, hm[im++] = 66;
                    let mE, XE = [];
                    do {
                      let uE = EE & BigInt(255);
                      mE = (uE & BigInt(128)) === (EE < BigInt(0) ? BigInt(128) : BigInt(0)), XE.push(uE), EE >>= BigInt(8)
                    } while (EE !== BigInt(0) && EE !== BigInt(-1) || !mE);
                    hm[im - 2] = XE.length;
                    for (let EE = XE.length; EE > 0;) hm[im++] = Number(XE[--EE]);
                    return
                  }
                  throw new RangeError(EE + " was too large to fit in MessagePack 64-bit integer format, use useBigIntExtension, or set largeBigIntToFloat to convert to float-64, or set largeBigIntToString to convert to string")
                }
                hm[im++] = 203, zm.setFloat64(im, Number(EE))
              }
              im += 8
            } else {
              if ("undefined" !== uE) throw new Error("Unknown type: " + uE);
              this.encodeUndefinedAsNil ? hm[im++] = 192 : (hm[im++] = 212, hm[im++] = 0, hm[im++] = 0)
            }
          },
          TE = this.variableMapSize || this.coercibleKeyAsNumber || this.skipValues ? EE => {
            let mE;
            if (this.skipValues) {
              mE = [];
              for (let XE in EE) "function" === typeof EE.hasOwnProperty && !EE.hasOwnProperty(XE) || this.skipValues.includes(EE[XE]) || mE.push(XE)
            } else mE = Object.keys(EE);
            let XE, uE = mE.length;
            if (uE < 16 ? hm[im++] = 128 | uE : uE < 65536 ? (hm[im++] = 222, hm[im++] = uE >> 8, hm[im++] = 255 & uE) : (hm[im++] = 223, zm.setUint32(im, uE), im += 4), this.coercibleKeyAsNumber)
              for (let OE = 0; OE < uE; OE++) {
                XE = mE[OE];
                let uE = Number(XE);
                JE(isNaN(uE) ? XE : uE), JE(EE[XE])
              } else
                for (let OE = 0; OE < uE; OE++) JE(XE = mE[OE]), JE(EE[XE])
          } : EE => {
            hm[im++] = 222;
            let XE = im - mE;
            im += 2;
            let uE = 0;
            for (let mE in EE)("function" !== typeof EE.hasOwnProperty || EE.hasOwnProperty(mE)) && (JE(mE), JE(EE[mE]), uE++);
            if (uE > 65535) throw new Error('Object is too large to serialize with fast 16-bit map size, use the "variableMapSize" option to serialize this object');
            hm[XE++ + mE] = uE >> 8, hm[XE + mE] = 255 & uE
          },
          yE = !1 === this.useRecords ? TE : EE.progressiveRecords && !IE ? EE => {
            let XE, OE, pE = uE.transitions || (uE.transitions = Object.create(null)),
              lE = im++ - mE;
            for (let UE in EE)
              if ("function" !== typeof EE.hasOwnProperty || EE.hasOwnProperty(UE)) {
                if (XE = pE[UE], XE) pE = XE;
                else {
                  let DE = Object.keys(EE),
                    qE = pE;
                  pE = uE.transitions;
                  let CE = 0;
                  for (let EE = 0, mE = DE.length; EE < mE; EE++) {
                    let mE = DE[EE];
                    XE = pE[mE], XE || (XE = pE[mE] = Object.create(null), CE++), pE = XE
                  }
                  lE + mE + 1 == im ? (im--, jE(pE, DE, CE)) : zE(pE, DE, lE, CE), OE = !0, pE = qE[UE]
                }
                JE(EE[UE])
              } if (!OE) {
              let XE = pE[Bm];
              XE ? hm[lE + mE] = XE : zE(pE, Object.keys(EE), lE, 0)
            }
          } : EE => {
            let mE, XE = uE.transitions || (uE.transitions = Object.create(null)),
              OE = 0;
            for (let uE in EE)("function" !== typeof EE.hasOwnProperty || EE.hasOwnProperty(uE)) && (mE = XE[uE], mE || (mE = XE[uE] = Object.create(null), OE++), XE = mE);
            let pE = XE[Bm];
            pE ? pE >= 96 && IE ? (hm[im++] = 96 + (31 & (pE -= 96)), hm[im++] = pE >> 5) : hm[im++] = pE : jE(XE, XE.__keys__ || Object.keys(EE), OE);
            for (let uE in EE)("function" !== typeof EE.hasOwnProperty || EE.hasOwnProperty(uE)) && JE(EE[uE])
          },
          bE = "function" == typeof this.useRecords && this.useRecords,
          HE = bE ? EE => {
            bE(EE) ? yE(EE) : TE(EE)
          } : yE,
          hE = EE => {
            let XE;
            if (EE > 16777216) {
              if (EE - mE > Hm) throw new Error("Packed buffer would be larger than maximum buffer size");
              XE = Math.min(Hm, 4096 * Math.round(Math.max((EE - mE) * (EE > 67108864 ? 1.25 : 2), 4194304) / 4096))
            } else XE = 1 + (Math.max(EE - mE << 2, hm.length - 1) >> 12) << 12;
            let uE = new ym(XE);
            return zm = uE.dataView || (uE.dataView = new DataView(uE.buffer, 0, XE)), EE = Math.min(EE, hm.length), hm.copy ? hm.copy(uE, 0, mE, EE) : uE.set(hm.slice(mE, EE)), im -= mE, mE = 0, Qm = uE.length - 10, hm = uE
          },
          jE = (EE, mE, OE) => {
            let pE = uE.nextId;
            pE || (pE = 64), pE < cE && this.shouldShareStructure && !this.shouldShareStructure(mE) ? (pE = uE.nextOwnId, pE < LE || (pE = cE), uE.nextOwnId = pE + 1) : (pE >= LE && (pE = cE), uE.nextId = pE + 1);
            let lE = mE.highByte = pE >= 96 && IE ? pE - 96 >> 5 : -1;
            EE[Bm] = pE, EE.__keys__ = mE, uE[pE - 64] = mE, pE < cE ? (mE.isShared = !0, uE.sharedLength = pE - 63, XE = !0, lE >= 0 ? (hm[im++] = 96 + (31 & pE), hm[im++] = lE) : hm[im++] = pE) : (lE >= 0 ? (hm[im++] = 213, hm[im++] = 114, hm[im++] = 96 + (31 & pE), hm[im++] = lE) : (hm[im++] = 212, hm[im++] = 114, hm[im++] = pE), OE && (eE += AE * OE), ME.length >= CE && (ME.shift()[Bm] = 0), ME.push(EE), JE(mE))
          },
          zE = (EE, XE, uE, OE) => {
            let pE = hm,
              lE = im,
              UE = Qm,
              DE = mE;
            hm = jm, im = 0, mE = 0, hm || (jm = hm = new ym(8192)), Qm = hm.length - 10, jE(EE, XE, OE), jm = hm;
            let qE = im;
            if (hm = pE, im = lE, Qm = UE, mE = DE, qE > 1) {
              let EE = im + qE - 1;
              EE > Qm && hE(EE);
              let XE = uE + mE;
              hm.copyWithin(XE + qE, XE + 1, im), hm.set(jm.slice(0, qE), XE), im = EE
            } else hm[uE + mE] = jm[0]
          },
          QE = EE => {
            let OE = Sm(EE, hm, mE, im, uE, hE, ((EE, mE, uE) => {
              if (uE) return XE = !0;
              im = mE;
              let OE = hm;
              return JE(EE), PE(), OE !== hm ? {
                position: im,
                targetView: zm,
                target: hm
              } : im
            }), this);
            if (0 === OE) return HE(EE);
            im = OE
          }
      }
      useBuffer(EE) {
        hm = EE, zm = hm.dataView || (hm.dataView = new DataView(hm.buffer, hm.byteOffset, hm.byteLength)), im = 0
      }
      set position(EE) {
        im = EE
      }
      get position() {
        return im
      }
      set buffer(EE) {
        hm = EE
      }
      get buffer() {
        return hm
      }
      clearSharedData() {
        this.structures && (this.structures = []), this.typedStructs && (this.typedStructs = [])
      }
    }

    function Km(EE, mE, XE, uE) {
      let OE = EE.byteLength;
      if (OE + 1 < 256) {
        var {
          target: pE,
          position: lE
        } = XE(4 + OE);
        pE[lE++] = 199, pE[lE++] = OE + 1
      } else if (OE + 1 < 65536) {
        var {
          target: pE,
          position: lE
        } = XE(5 + OE);
        pE[lE++] = 200, pE[lE++] = OE + 1 >> 8, pE[lE++] = OE + 1 & 255
      } else {
        var {
          target: pE,
          position: lE,
          targetView: UE
        } = XE(7 + OE);
        pE[lE++] = 201, UE.setUint32(lE, OE + 1), lE += 4
      }
      pE[lE++] = 116, pE[lE++] = mE, EE.buffer || (EE = new Uint8Array(EE)), pE.set(new Uint8Array(EE.buffer, EE.byteOffset, EE.byteLength), lE)
    }

    function gm(EE, mE) {
      let XE = EE.byteLength;
      var uE, OE;
      if (XE < 256) {
        var {
          target: uE,
          position: OE
        } = mE(XE + 2);
        uE[OE++] = 196, uE[OE++] = XE
      } else if (XE < 65536) {
        var {
          target: uE,
          position: OE
        } = mE(XE + 3);
        uE[OE++] = 197, uE[OE++] = XE >> 8, uE[OE++] = 255 & XE
      } else {
        var {
          target: uE,
          position: OE,
          targetView: pE
        } = mE(XE + 5);
        uE[OE++] = 198, pE.setUint32(OE, XE), OE += 4
      }
      uE.set(EE, OE)
    }

    function Wm(EE, mE, XE, uE) {
      let OE = EE.length;
      switch (OE) {
        case 1:
          mE[XE++] = 212;
          break;
        case 2:
          mE[XE++] = 213;
          break;
        case 4:
          mE[XE++] = 214;
          break;
        case 8:
          mE[XE++] = 215;
          break;
        case 16:
          mE[XE++] = 216;
          break;
        default:
          OE < 256 ? (mE[XE++] = 199, mE[XE++] = OE) : OE < 65536 ? (mE[XE++] = 200, mE[XE++] = OE >> 8, mE[XE++] = 255 & OE) : (mE[XE++] = 201, mE[XE++] = OE >> 24, mE[XE++] = OE >> 16 & 255, mE[XE++] = OE >> 8 & 255, mE[XE++] = 255 & OE)
      }
      return mE[XE++] = uE, mE.set(EE, XE), XE += OE
    }

    function xm(EE, mE, XE) {
      if (sm.length > 0) {
        zm.setUint32(sm.position + EE, im + XE - sm.position - EE), sm.stringsPosition = im - EE;
        let uE = sm;
        sm = null, mE(uE[0]), mE(uE[1])
      }
    }

    function Nm(EE) {
      if (EE.Class) {
        if (!EE.pack && !EE.write) throw new Error("Extension has no pack or write function");
        if (EE.pack && !EE.type) throw new Error("Extension has no type (numeric code to identify the extension)");
        Am.unshift(EE.Class), em.unshift(EE)
      }! function(EE) {
        EE.unpack ? oE[EE.type] = EE.unpack : oE[EE.type] = EE
      }(EE)
    }

    function Fm(EE, mE) {
      return EE.isCompatible = EE => {
        let XE = !EE || (mE.lastNamedStructuresLength || 0) === EE.length;
        return XE || mE._mergeStructures(EE), XE
      }, EE
    }
    Am = [Date, Set, Error, RegExp, ArrayBuffer, Object.getPrototypeOf(Uint8Array.prototype).constructor, TE], em = [{
      pack(EE, mE, XE) {
        let uE = EE.getTime() / 1e3;
        if ((this.useTimestamp32 || 0 === EE.getMilliseconds()) && uE >= 0 && uE < 4294967296) {
          let {
            target: EE,
            targetView: XE,
            position: OE
          } = mE(6);
          EE[OE++] = 214, EE[OE++] = 255, XE.setUint32(OE, uE)
        } else if (uE > 0 && uE < 4294967296) {
          let {
            target: XE,
            targetView: OE,
            position: pE
          } = mE(10);
          XE[pE++] = 215, XE[pE++] = 255, OE.setUint32(pE, 4e6 * EE.getMilliseconds() + (uE / 1e3 / 4294967296 | 0)), OE.setUint32(pE + 4, uE)
        } else if (isNaN(uE)) {
          if (this.onInvalidDate) return mE(0), XE(this.onInvalidDate());
          let {
            target: EE,
            targetView: uE,
            position: OE
          } = mE(3);
          EE[OE++] = 212, EE[OE++] = 255, EE[OE++] = 255
        } else {
          let {
            target: XE,
            targetView: OE,
            position: pE
          } = mE(15);
          XE[pE++] = 199, XE[pE++] = 12, XE[pE++] = 255, OE.setUint32(pE, 1e6 * EE.getMilliseconds()), OE.setBigInt64(pE + 4, BigInt(Math.floor(uE)))
        }
      }
    }, {
      pack(EE, mE, XE) {
        if (this.setAsEmptyObject) return mE(0), XE({});
        let uE = Array.from(EE),
          {
            target: OE,
            position: pE
          } = mE(this.moreTypes ? 3 : 0);
        this.moreTypes && (OE[pE++] = 212, OE[pE++] = 115, OE[pE++] = 0), XE(uE)
      }
    }, {
      pack(EE, mE, XE) {
        let {
          target: uE,
          position: OE
        } = mE(this.moreTypes ? 3 : 0);
        this.moreTypes && (uE[OE++] = 212, uE[OE++] = 101, uE[OE++] = 0), XE([EE.name, EE.message, EE.cause])
      }
    }, {
      pack(EE, mE, XE) {
        let {
          target: uE,
          position: OE
        } = mE(this.moreTypes ? 3 : 0);
        this.moreTypes && (uE[OE++] = 212, uE[OE++] = 120, uE[OE++] = 0), XE([EE.source, EE.flags])
      }
    }, {
      pack(EE, mE) {
        this.moreTypes ? Km(EE, 16, mE) : gm(Tm ? Buffer.from(EE) : new Uint8Array(EE), mE)
      }
    }, {
      pack(EE, mE) {
        let XE = EE.constructor;
        XE !== bm && this.moreTypes ? Km(EE, Xm.indexOf(XE.name), mE) : gm(EE, mE)
      }
    }, {
      pack(EE, mE) {
        let {
          target: XE,
          position: uE
        } = mE(1);
        XE[uE] = 193
      }
    }];
    let wm = new fm({
      useRecords: !1
    });
    const Gm = wm.pack,
      nm = wm.pack,
      Vm = fm,
      {
        NEVER: Ym,
        ALWAYS: km,
        DECIMAL_ROUND: rm,
        DECIMAL_FIT: Zm
      } = Lm,
      dm = 512,
      am = 1024,
      tm = 2048;
    const EX = function(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!EE || "object" !== typeof EE) throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a promise");
        const XE = new QE(mE);
        let uE;
        const OE = EE => {
          let mE;
          uE && (EE = Buffer.concat([uE, EE]), uE = void 0);
          try {
            mE = XE.unpackMultiple(EE)
          } catch (OE) {
            if (!OE.incomplete) throw OE;
            uE = EE.slice(OE.lastPosition), mE = OE.values
          }
          return mE
        };
        return "function" === typeof EE[Symbol.iterator] ? function*() {
          for (const mE of EE) yield* OE(mE)
        }() : "function" === typeof EE[Symbol.asyncIterator] ? async function*() {
          for await (const mE of EE) yield* OE(mE)
        }(): void 0
      },
      mX = function(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (EE && "object" === typeof EE) {
          if ("function" === typeof EE[Symbol.iterator]) return function*(EE, mE) {
            const XE = new fm(mE);
            for (const uE of EE) yield XE.pack(uE)
          }(EE, mE);
          if ("function" === typeof EE.then || "function" === typeof EE[Symbol.asyncIterator]) return async function*(EE, mE) {
            const XE = new fm(mE);
            for await (const uE of EE) yield XE.pack(uE)
          }(EE, mE);
          throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a Promise")
        }
        throw new Error("first argument must be an Iterable, Async Iterable, or a Promise for an Async Iterable")
      },
      XX = !1,
      uX = !0
  },
  13171: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      $changes: () => eE,
      $childType: () => AE,
      $decoder: () => CE,
      $deleteByIndex: () => LE,
      $encoder: () => qE,
      $filter: () => IE,
      $getByIndex: () => cE,
      $numFields: () => zE,
      $refId: () => UE,
      $track: () => DE,
      $values: () => yE,
      ArraySchema: () => uu,
      Callbacks: () => uO,
      ChangeTree: () => sX,
      CollectionSchema: () => lu,
      Decoder: () => ru,
      Encoder: () => nu,
      FieldBuilder: () => qu,
      MapSchema: () => pu,
      Metadata: () => rm,
      OPERATION: () => OE,
      Reflection: () => tu,
      ReflectionField: () => du,
      ReflectionType: () => au,
      Root: () => Ru,
      Schema: () => iu,
      SetSchema: () => Uu,
      StateCallbackStrategy: () => XO,
      StateView: () => Wu,
      StreamSchema: () => Du,
      TypeContext: () => Fm,
      createPool: () => pO,
      decode: () => Jm,
      decodeKeyValueOperation: () => dX,
      decodeSchemaOperation: () => ZX,
      defineCustomTypes: () => Hm,
      defineTypes: () => zu,
      deprecated: () => hu,
      dumpChanges: () => Su,
      encode: () => mm,
      encodeArray: () => NX,
      encodeIndexedEntry: () => WX,
      encodeKeyValueOperation: () => xX,
      encodeMapEntry: () => gX,
      encodeSchemaOperation: () => KX,
      Cc: () => Au,
      fullStateOnly: () => Tu,
      getDecoderStateCallbacks: () => EO,
      getEncodeDescriptor: () => mX,
      getRawChangesCallback: () => mO,
      isBuilder: () => Cu,
      patchOnly: () => Ju,
      registerType: () => bm,
      schema: () => Qu,
      t: () => Mu,
      type: () => yu,
      unreliable: () => ou,
      view: () => Pu
    });
    const uE = 255;
    var OE;

    function pE(EE) {
      Object.defineProperty(EE, Symbol.metadata, {
        value: void 0,
        writable: !0,
        configurable: !0,
        enumerable: !1
      })
    }! function(EE) {
      EE[EE.ADD = 128] = "ADD", EE[EE.REPLACE = 0] = "REPLACE", EE[EE.DELETE = 64] = "DELETE", EE[EE.DELETE_AND_MOVE = 96] = "DELETE_AND_MOVE", EE[EE.MOVE_AND_ADD = 160] = "MOVE_AND_ADD", EE[EE.DELETE_AND_ADD = 192] = "DELETE_AND_ADD", EE[EE.CLEAR = 10] = "CLEAR", EE[EE.REVERSE = 15] = "REVERSE", EE[EE.MOVE = 32] = "MOVE", EE[EE.DELETE_BY_REFID = 33] = "DELETE_BY_REFID", EE[EE.ADD_BY_REFID = 129] = "ADD_BY_REFID"
    }(OE || (OE = {})), Symbol.metadata ??= Symbol.for("Symbol.metadata");
    const lE = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : "undefined" !== typeof window ? window : {};
    if ("function" === typeof Symbol && "function" !== typeof Symbol.for) {
      const EE = "colyseus.symbolRegistry",
        mE = lE[EE] || (lE[EE] = Object.create(null));
      Symbol.for = function(EE) {
        return mE[EE] || (mE[EE] = Symbol(EE))
      }, Symbol.keyFor = function(EE) {
        for (const XE in mE)
          if (mE[XE] === EE) return XE
      }
    }
    const UE = Symbol.for("$refId"),
      DE = "~track",
      qE = "~encoder",
      CE = "~decoder",
      IE = "~filter",
      cE = "~getByIndex",
      LE = "~deleteByIndex",
      ME = "~resyncPrune",
      eE = Symbol.for("$changes"),
      AE = Symbol.for("$childType"),
      PE = Symbol.for("$proxyTarget"),
      oE = "~onEncodeEnd",
      JE = "~reset",
      TE = "~onDecodeEnd",
      yE = Symbol.for("$values"),
      bE = "~builder",
      HE = "~descriptors",
      hE = "~__encodeDescriptor",
      jE = "~encoders",
      zE = "~__numFields",
      QE = "~__refTypeFieldIndexes",
      SE = "~__viewFieldIndexes",
      iE = "$__fieldIndexesByViewTag",
      sE = "~__unreliableFieldIndexes",
      RE = "~__patchOnlyFieldIndexes",
      BE = "~__fullSyncSkipIndexes",
      fE = "~__fullStateOnlyFieldIndexes",
      KE = "~__streamFieldIndexes",
      gE = "~__streamPriorities";
    let WE;
    try {
      WE = new TextEncoder
    } catch (lO) {}
    const xE = new ArrayBuffer(8),
      NE = new Int32Array(xE),
      FE = new Float32Array(xE),
      wE = new Float64Array(xE),
      GE = new BigInt64Array(xE),
      vE = "undefined" !== typeof Buffer && Buffer.byteLength ? Buffer.byteLength : function(EE, mE) {
        for (var XE = 0, uE = 0, OE = 0, pE = EE.length; OE < pE; OE++)(XE = EE.charCodeAt(OE)) < 128 ? uE += 1 : XE < 2048 ? uE += 2 : XE < 55296 || XE >= 57344 ? uE += 3 : (OE++, uE += 4);
        return uE
      };

    function nE(EE, mE, XE) {
      for (var uE = 0, OE = 0, pE = mE.length; OE < pE; OE++)(uE = mE.charCodeAt(OE)) < 128 ? EE[XE.offset++] = uE : uE < 2048 ? (EE[XE.offset] = 192 | uE >> 6, EE[XE.offset + 1] = 128 | 63 & uE, XE.offset += 2) : uE < 55296 || uE >= 57344 ? (EE[XE.offset] = 224 | uE >> 12, EE[XE.offset + 1] = 128 | uE >> 6 & 63, EE[XE.offset + 2] = 128 | 63 & uE, XE.offset += 3) : (OE++, uE = 65536 + ((1023 & uE) << 10 | 1023 & mE.charCodeAt(OE)), EE[XE.offset] = 240 | uE >> 18, EE[XE.offset + 1] = 128 | uE >> 12 & 63, EE[XE.offset + 2] = 128 | uE >> 6 & 63, EE[XE.offset + 3] = 128 | 63 & uE, XE.offset += 4)
    }

    function VE(EE, mE, XE) {
      EE[XE.offset++] = 255 & mE
    }

    function YE(EE, mE, XE) {
      EE[XE.offset++] = 255 & mE, EE[XE.offset++] = mE >> 8 & 255
    }

    function kE(EE, mE, XE) {
      EE[XE.offset++] = 255 & mE, EE[XE.offset++] = mE >> 8 & 255
    }

    function rE(EE, mE, XE) {
      EE[XE.offset++] = 255 & mE, EE[XE.offset++] = mE >> 8 & 255, EE[XE.offset++] = mE >> 16 & 255, EE[XE.offset++] = mE >> 24 & 255
    }

    function ZE(EE, mE, XE) {
      const uE = mE >> 24,
        OE = mE >> 16,
        pE = mE >> 8,
        lE = mE;
      EE[XE.offset++] = 255 & lE, EE[XE.offset++] = 255 & pE, EE[XE.offset++] = 255 & OE, EE[XE.offset++] = 255 & uE
    }

    function dE(EE, mE, XE) {
      const uE = Math.floor(mE / Math.pow(2, 32));
      ZE(EE, mE >>> 0, XE), ZE(EE, uE, XE)
    }

    function aE(EE, mE, XE) {
      const uE = mE / Math.pow(2, 32) | 0;
      ZE(EE, mE >>> 0, XE), ZE(EE, uE, XE)
    }

    function tE(EE, mE, XE) {
      FE[0] = mE, rE(EE, NE[0], XE)
    }

    function Em(EE, mE, XE) {
      wE[0] = mE, rE(EE, NE[0], XE), rE(EE, NE[1], XE)
    }
    const mm = {
        int8: VE,
        uint8: function(EE, mE, XE) {
          EE[XE.offset++] = 255 & mE
        },
        int16: YE,
        uint16: kE,
        int32: rE,
        uint32: ZE,
        int64: dE,
        uint64: aE,
        bigint64: function(EE, mE, XE) {
          GE[0] = BigInt.asIntN(64, mE), rE(EE, NE[0], XE), rE(EE, NE[1], XE)
        },
        biguint64: function(EE, mE, XE) {
          GE[0] = BigInt.asIntN(64, mE), rE(EE, NE[0], XE), rE(EE, NE[1], XE)
        },
        float32: tE,
        float64: Em,
        boolean: function(EE, mE, XE) {
          EE[XE.offset++] = mE ? 1 : 0
        },
        string: function(EE, mE, XE) {
          mE || (mE = "");
          let uE = vE(mE, "utf8"),
            OE = 0;
          if (uE < 32) EE[XE.offset++] = 160 | uE, OE = 1;
          else if (uE < 256) EE[XE.offset++] = 217, EE[XE.offset++] = uE, OE = 2;
          else if (uE < 65536) EE[XE.offset++] = 218, kE(EE, uE, XE), OE = 3;
          else {
            if (!(uE < 4294967296)) throw new Error("String too long");
            EE[XE.offset++] = 219, ZE(EE, uE, XE), OE = 5
          }
          return nE(EE, mE, XE), OE + uE
        },
        number: function EE(mE, XE, uE) {
          return isNaN(XE) ? EE(mE, 0, uE) : isFinite(XE) ? XE !== (0 | XE) ? Math.abs(XE) <= 34028235e31 && (FE[0] = XE, Math.abs(Math.abs(FE[0]) - Math.abs(XE)) < 1e-4) ? (mE[uE.offset++] = 202, tE(mE, XE, uE), 5) : (mE[uE.offset++] = 203, Em(mE, XE, uE), 9) : XE >= 0 ? XE < 128 ? (mE[uE.offset++] = 255 & XE, 1) : XE < 256 ? (mE[uE.offset++] = 204, mE[uE.offset++] = 255 & XE, 2) : XE < 65536 ? (mE[uE.offset++] = 205, kE(mE, XE, uE), 3) : XE < 4294967296 ? (mE[uE.offset++] = 206, ZE(mE, XE, uE), 5) : (mE[uE.offset++] = 207, aE(mE, XE, uE), 9) : XE >= -32 ? (mE[uE.offset++] = 224 | XE + 32, 1) : XE >= -128 ? (mE[uE.offset++] = 208, VE(mE, XE, uE), 2) : XE >= -32768 ? (mE[uE.offset++] = 209, YE(mE, XE, uE), 3) : XE >= -2147483648 ? (mE[uE.offset++] = 210, rE(mE, XE, uE), 5) : (mE[uE.offset++] = 211, dE(mE, XE, uE), 9) : EE(mE, XE > 0 ? Number.MAX_SAFE_INTEGER : -Number.MAX_SAFE_INTEGER, uE)
        },
        utf8Write: nE,
        utf8Length: vE
      },
      Xm = new ArrayBuffer(8),
      um = new Int32Array(Xm),
      Om = new Float32Array(Xm),
      pm = new Float64Array(Xm),
      lm = new BigUint64Array(Xm),
      Um = new BigInt64Array(Xm);

    function Dm(EE, mE, XE) {
      XE > EE.length - mE.offset && (XE = EE.length - mE.offset);
      for (var uE = "", OE = 0, pE = mE.offset, lE = mE.offset + XE; pE < lE; pE++) {
        var UE = EE[pE];
        if (0 !== (128 & UE))
          if (192 !== (224 & UE))
            if (224 !== (240 & UE)) {
              if (240 !== (248 & UE)) {
                console.error("decode.utf8Read(): Invalid byte " + UE + " at offset " + pE + ". Skip to end of string: " + (mE.offset + XE));
                break
              }(OE = (7 & UE) << 18 | (63 & EE[++pE]) << 12 | (63 & EE[++pE]) << 6 | 63 & EE[++pE]) >= 65536 ? (OE -= 65536, uE += String.fromCharCode(55296 + (OE >>> 10), 56320 + (1023 & OE))) : uE += String.fromCharCode(OE)
            } else uE += String.fromCharCode((15 & UE) << 12 | (63 & EE[++pE]) << 6 | 63 & EE[++pE]);
        else uE += String.fromCharCode((31 & UE) << 6 | 63 & EE[++pE]);
        else uE += String.fromCharCode(UE)
      }
      return mE.offset += XE, uE
    }

    function qm(EE, mE) {
      return Cm(EE, mE) << 24 >> 24
    }

    function Cm(EE, mE) {
      return EE[mE.offset++]
    }

    function Im(EE, mE) {
      return cm(EE, mE) << 16 >> 16
    }

    function cm(EE, mE) {
      return EE[mE.offset++] | EE[mE.offset++] << 8
    }

    function Lm(EE, mE) {
      return EE[mE.offset++] | EE[mE.offset++] << 8 | EE[mE.offset++] << 16 | EE[mE.offset++] << 24
    }

    function Mm(EE, mE) {
      return Lm(EE, mE) >>> 0
    }

    function em(EE, mE) {
      return um[0] = Lm(EE, mE), Om[0]
    }

    function Am(EE, mE) {
      return um[0] = Lm(EE, mE), um[1] = Lm(EE, mE), pm[0]
    }

    function Pm(EE, mE) {
      const XE = Mm(EE, mE);
      return Lm(EE, mE) * Math.pow(2, 32) + XE
    }

    function om(EE, mE) {
      const XE = Mm(EE, mE);
      return Mm(EE, mE) * Math.pow(2, 32) + XE
    }
    const Jm = {
        utf8Read: Dm,
        int8: qm,
        uint8: Cm,
        int16: Im,
        uint16: cm,
        int32: Lm,
        uint32: Mm,
        float32: em,
        float64: Am,
        int64: Pm,
        uint64: om,
        bigint64: function(EE, mE) {
          return um[0] = Lm(EE, mE), um[1] = Lm(EE, mE), Um[0]
        },
        biguint64: function(EE, mE) {
          return um[0] = Lm(EE, mE), um[1] = Lm(EE, mE), lm[0]
        },
        boolean: function(EE, mE) {
          return Cm(EE, mE) > 0
        },
        string: function(EE, mE) {
          const XE = EE[mE.offset++];
          let uE;
          return XE < 192 ? uE = 31 & XE : 217 === XE ? uE = Cm(EE, mE) : 218 === XE ? uE = cm(EE, mE) : 219 === XE && (uE = Mm(EE, mE)), Dm(EE, mE, uE)
        },
        number: function(EE, mE) {
          const XE = EE[mE.offset++];
          return XE < 128 ? XE : 202 === XE ? em(EE, mE) : 203 === XE ? Am(EE, mE) : 204 === XE ? Cm(EE, mE) : 205 === XE ? cm(EE, mE) : 206 === XE ? Mm(EE, mE) : 207 === XE ? om(EE, mE) : 208 === XE ? qm(EE, mE) : 209 === XE ? Im(EE, mE) : 210 === XE ? Lm(EE, mE) : 211 === XE ? Pm(EE, mE) : XE > 223 ? -1 * (255 - XE + 1) : void 0
        },
        stringCheck: function(EE, mE) {
          const XE = EE[mE.offset];
          return XE < 192 && XE > 160 || 217 === XE || 218 === XE || 219 === XE
        }
      },
      Tm = {},
      ym = new Map;

    function bm(EE, mE) {
      mE.constructor && (Object.prototype.hasOwnProperty.call(mE, "constructor") && null == mE.constructor[Symbol.metadata] && pE(mE.constructor), ym.set(mE.constructor, EE), Tm[EE] = mE), mE.encode && (mm[EE] = mE.encode), mE.decode && (Jm[EE] = mE.decode)
    }

    function Hm(EE) {
      for (const mE in EE) bm(mE, EE[mE]);
      return EE => yu(EE)
    }
    const hm = "ArraySchema does not support streaming \u2014 positional ops (splice / unshift / reverse) shift subsequent indexes, so holding ADDs back for a later tick under `maxPerTick` would desync the decoder. Use `t.stream(X)` (stable monotonic positions) or `t.map(X).stream()` (stable keys) instead.";

    function jm() {
      return {
        pendingByView: new Map,
        sentByView: new Map,
        broadcastPending: new Set,
        sentBroadcast: new Set,
        broadcastDeletes: new Set,
        maxPerTick: 32
      }
    }

    function zm(EE) {
      return EE._stream ??= jm()
    }

    function Qm(EE, mE, XE) {
      0 === mE.activeViews.size && zm(EE).broadcastPending.add(XE)
    }

    function Sm(EE, mE, XE, uE) {
      const pE = EE._stream;
      if (void 0 === pE) return !0;
      let lE = !1;
      return pE.broadcastPending.delete(uE) ? lE = !0 : pE.sentBroadcast.delete(uE) && pE.broadcastDeletes.add(uE), mE.forEachActiveView((EE => {
        const mE = pE.pendingByView.get(EE.id);
        if (mE?.has(uE)) return mE.delete(uE), void(lE = !0);
        const UE = pE.sentByView.get(EE.id);
        if (UE?.has(uE)) {
          UE.delete(uE);
          let mE = EE.changes.get(XE);
          void 0 === mE && (mE = new Map, EE.changes.set(XE, mE)), mE.set(uE, OE.DELETE)
        }
      })), lE
    }

    function im(EE, mE) {
      const XE = EE._stream?.pendingByView;
      if (void 0 === XE) return !1;
      for (const [uE, OE] of XE)
        if (OE.size > 0 && void 0 !== mE.activeViews.get(uE)?.deref()) return !0;
      return !1
    }

    function sm(EE) {
      const mE = EE._stream;
      return void 0 !== mE && (mE.broadcastPending.size > 0 || mE.broadcastDeletes.size > 0)
    }

    function Rm(EE, mE, XE) {
      const uE = zm(EE);
      let OE = uE.pendingByView.get(mE);
      void 0 === OE && (OE = new Set, uE.pendingByView.set(mE, OE)), OE.add(XE)
    }

    function Bm(EE, mE) {
      const XE = EE._stream;
      void 0 !== XE && (XE.pendingByView.delete(mE), XE.sentByView.delete(mE), XE.priorityByView?.delete(mE))
    }
    const fm = {
      8: "uint8",
      16: "uint16",
      32: "uint32"
    };

    function Km(EE) {
      if (null == EE || "object" !== typeof EE) throw new Error("t.quantized(): options object with { min, max } is required.");
      const {
        min: mE,
        max: XE
      } = EE;
      if ("number" !== typeof mE || "number" !== typeof XE || !(XE > mE) || !Number.isFinite(mE) || !Number.isFinite(XE)) throw new Error(`t.quantized(): require finite min < max (got min=${mE}, max=${XE}).`);
      const uE = EE.bits ?? 16;
      if (8 !== uE && 16 !== uE && 32 !== uE) throw new Error(`t.quantized(): bits must be 8, 16 or 32 (got ${uE}).`);
      const OE = EE.mode ?? "clamp";
      if ("clamp" !== OE && "wrap" !== OE) throw new Error(`t.quantized(): mode must be "clamp" or "wrap" (got ${JSON.stringify(OE)}).`);
      const pE = "wrap" === OE,
        lE = Math.pow(2, uE);
      return {
        min: mE,
        max: XE,
        bits: uE,
        wrap: pE,
        wire: fm[uE],
        range: XE - mE,
        span: pE ? lE : mE === -XE ? lE - 2 : lE - 1
      }
    }

    function gm(EE) {
      return null !== EE && "object" === typeof EE && void 0 !== EE.quantized
    }

    function Wm(EE, mE) {
      if (EE.wrap) {
        if (!Number.isFinite(mE)) return 0;
        const XE = EE.range;
        let uE = (mE - EE.min) % XE;
        uE < 0 && (uE += XE);
        const OE = EE.span;
        return Math.floor(uE / XE * OE + .5) % OE
      }
      if (mE !== mE) return 0;
      const XE = mE < EE.min ? EE.min : mE > EE.max ? EE.max : mE;
      return Math.floor((XE - EE.min) / EE.range * EE.span + .5)
    }

    function xm(EE, mE) {
      return EE.min + mE / EE.span * EE.range
    }

    function Nm(EE) {
      const mE = mm[EE.wire];
      return (XE, uE, OE) => mE(XE, Wm(EE, uE), OE)
    }
    class Fm {
      types = {};
      schemas = new Map;
      hasFilters = !1;
      static inheritedTypes = new WeakMap;
      static cachedContexts = new WeakMap;
      static register(EE) {
        const mE = Object.getPrototypeOf(EE);
        if (mE !== iu) {
          let XE = Fm.inheritedTypes.get(mE);
          XE || (XE = new Set, Fm.inheritedTypes.set(mE, XE)), XE.add(EE)
        }
      }
      static cache(EE) {
        let mE = Fm.cachedContexts.get(EE);
        return mE || (mE = new Fm(EE), Fm.cachedContexts.set(EE, mE)), mE
      }
      constructor(EE) {
        EE && this.discoverTypes(EE)
      }
      has(EE) {
        return this.schemas.has(EE)
      }
      get(EE) {
        return this.types[EE]
      }
      add(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.schemas.size;
        return !this.schemas.has(EE) && (this.types[mE] = EE, null == EE[Symbol.metadata] && rm.initialize(EE), this.schemas.set(EE, mE), !0)
      }
      getTypeId(EE) {
        return this.schemas.get(EE)
      }
      discoverTypes(EE) {
        if (!this.add(EE)) return;
        Fm.inheritedTypes.get(EE)?.forEach((EE => {
          this.discoverTypes(EE)
        }));
        let mE = EE;
        for (;
          (mE = Object.getPrototypeOf(mE)) && mE !== iu && mE !== Function.prototype;) this.discoverTypes(mE);
        const XE = EE[Symbol.metadata];
        (XE[SE] || XE[KE]) && (this.hasFilters = !0);
        for (const uE in XE) {
          const EE = XE[uE].type;
          if ("string" !== typeof EE && !gm(EE))
            if ("function" === typeof EE) this.discoverTypes(EE);
            else {
              const mE = Object.values(EE)[0];
              if ("string" === typeof mE) continue;
              this.discoverTypes(mE)
            }
        }
      }
      debug() {
        return `TypeContext ->\n\tSchema types: ${this.schemas.size}\n\thasFilters: ${this.hasFilters}`
      }
    }

    function wm(EE) {
      const mE = nm(EE);
      return mE ? {
        complexTypeKlass: Tm[mE],
        childType: EE[mE]
      } : {
        complexTypeKlass: !1,
        childType: EE
      }
    }

    function Gm(EE, mE) {
      const XE = Vm(EE),
        uE = nm(XE),
        OE = uE && nm(XE[uE]);
      if (OE) throw new Error(`${mE?`${mE}: `:""}@colyseus/schema: nested collections are not supported ("${uE}" of "${OE}"). Collections can only hold primitive types or Schema classes, wrap the inner ${OE} in a Schema class.`);
      return XE
    }

    function nm(EE) {
      return "object" === typeof EE && null !== EE ? Object.keys(EE).find((EE => void 0 !== Tm[EE])) : void 0
    }

    function Vm(EE) {
      if ("object" !== typeof EE || null === EE) return EE;
      if (Array.isArray(EE)) return {
        array: Vm(EE[0])
      };
      const mE = function(EE) {
        const mE = Object.keys(EE),
          XE = mE.filter((EE => /\d+/.test(EE)));
        if (XE.length > 0 && XE.length === mE.length / 2 && EE[EE[XE[0]]] == XE[0]) return "number";
        if (mE.length > 0 && mE.every((mE => EE[mE] === mE))) return "string"
      }(EE);
      if (mE) return mE;
      if (gm(EE)) return "string" === typeof EE.quantized.wire ? EE : {
        quantized: Km(EE.quantized)
      };
      if (void 0 !== EE.type) return Vm(EE.type);
      const XE = nm(EE);
      return XE && (EE[XE] = Vm(EE[XE])), EE
    }
    const Ym = [QE, sE, RE, BE, fE, KE, jE];

    function km(EE, mE, XE) {
      EE[mE] || Object.defineProperty(EE, mE, {
        value: [],
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), EE[mE].push(XE)
    }
    const rm = {
        addField(EE, mE, XE, uE, OE) {
          if (mE >= 63) throw new Error(`Can't define field '${XE}'.\nSchema instances may only have up to 63 fields.`);
          EE[mE] = Object.assign(EE[mE] || {}, {
            type: uE,
            index: mE,
            name: XE
          }), Object.defineProperty(EE, HE, {
            value: EE[HE] || {},
            enumerable: !1,
            configurable: !0
          }), EE[HE][XE] = OE || {
            value: void 0,
            writable: !0,
            enumerable: !0,
            configurable: !0
          }, Object.defineProperty(EE, zE, {
            value: mE,
            enumerable: !1,
            configurable: !0
          }), Object.defineProperty(EE, XE, {
            value: mE,
            enumerable: !1,
            configurable: !0
          }), "string" === typeof EE[mE].type || gm(EE[mE].type) || (void 0 === EE[QE] && Object.defineProperty(EE, QE, {
            value: [],
            enumerable: !1,
            configurable: !0
          }), EE[QE].push(mE));
          const pE = EE[mE].type;
          if (pE && "object" === typeof pE && void 0 !== pE.stream) {
            if (void 0 !== pE.array) throw new Error(hm);
            EE[mE].stream = !0, EE[KE] || Object.defineProperty(EE, KE, {
              value: [],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), EE[KE].includes(mE) || EE[KE].push(mE);
            const OE = uE?.priority;
            "function" === typeof OE && rm.setStreamPriority(EE, XE, OE)
          }
        },
        setTag(EE, mE, XE) {
          const uE = EE[mE];
          if (EE[uE].tag = XE, EE[SE] || (Object.defineProperty(EE, SE, {
              value: [],
              enumerable: !1,
              configurable: !0
            }), Object.defineProperty(EE, iE, {
              value: {},
              enumerable: !1,
              configurable: !0
            })), EE[SE].push(uE), XE < 0) EE[iE][XE] || (EE[iE][XE] = []), EE[iE][XE].push(uE);
          else
            for (let OE = XE; OE > 0; OE &= OE - 1) {
              const mE = OE & -OE;
              EE[iE][mE] || (EE[iE][mE] = []), EE[iE][mE].push(uE)
            }
        },
        setUnreliable(EE, mE) {
          const XE = EE[mE];
          if ("string" !== typeof EE[XE].type) throw new Error(`@unreliable cannot be applied to ref-type field "${mE}". For ref-type fields, mark each primitive sub-field with @unreliable instead. See README "Limitations and best practices".`);
          EE[XE].unreliable = !0, EE[sE] || Object.defineProperty(EE, sE, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), EE[sE].push(XE)
        },
        setPatchOnly(EE, mE) {
          const XE = EE[mE];
          if (EE[XE].fullStateOnly) throw new Error(`field "${mE}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          EE[XE].patchOnly = !0, km(EE, RE, XE), km(EE, BE, XE)
        },
        setDeprecated(EE, mE) {
          const XE = EE[mE];
          EE[XE].deprecated = !0, km(EE, BE, XE), Object.defineProperty(EE, XE, {
            value: EE[XE],
            enumerable: !1,
            configurable: !0
          })
        },
        setFullStateOnly(EE, mE) {
          const XE = EE[mE];
          if (EE[XE].patchOnly) throw new Error(`field "${mE}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          EE[XE].fullStateOnly = !0, km(EE, fE, XE)
        },
        setStream(EE, mE) {
          const XE = EE[mE];
          EE[XE].stream = !0, EE[KE] || Object.defineProperty(EE, KE, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), EE[KE].push(XE)
        },
        setStreamPriority(EE, mE, XE) {
          const uE = EE[mE];
          EE[gE] || Object.defineProperty(EE, gE, {
            value: {},
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), EE[gE][uE] = XE
        },
        getStreamPriority: (EE, mE) => EE?.[gE]?.[mE],
        defineField(EE, mE, XE, uE, OE) {
          const pE = Gm(OE, `${EE.name}.${uE}`),
            {
              complexTypeKlass: lE,
              childType: UE
            } = wm(pE);
          rm.addField(mE, XE, uE, pE, Hu(uE, XE, UE, lE)), mE[HE][uE] && Object.defineProperty(EE.prototype, uE, mE[HE][uE]), ("string" === typeof pE || gm(pE)) && (mE[jE] || Object.defineProperty(mE, jE, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), mE[jE][XE] = "string" === typeof pE ? mm[pE] : Nm(pE.quantized))
        },
        setFields(EE, mE) {
          const XE = EE.prototype.constructor;
          Fm.register(XE);
          const uE = Object.getPrototypeOf(XE),
            OE = uE && uE[Symbol.metadata],
            pE = rm.initialize(XE);
          XE[DE] || (XE[DE] = iu[DE]), XE[qE] || (XE[qE] = iu[qE]), XE[CE] || (XE[CE] = iu[CE]), XE.prototype.toJSON || (XE.prototype.toJSON = iu.prototype.toJSON);
          let lE = pE[zE] ?? (OE && OE[zE]) ?? -1;
          lE++, pE[jE] || Object.defineProperty(pE, jE, {
            value: OE?.[jE] ? [...OE[jE]] : [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          });
          for (const UE in mE) {
            if (void 0 !== pE[UE]) throw new Error(`@colyseus/schema: Duplicate '${UE}' definition on '${XE.name||"(anonymous)"}'.`);
            rm.defineField(XE, pE, lE, UE, mE[UE]), lE++
          }
          return EE
        },
        isDeprecated: (EE, mE) => !0 === EE[mE].deprecated,
        initialize(EE) {
          const mE = Object.getPrototypeOf(EE),
            XE = mE[Symbol.metadata];
          let uE = EE[Symbol.metadata] ?? Object.create(null);
          if (mE !== iu && uE === XE && (uE = Object.create(null), XE)) {
            Object.setPrototypeOf(uE, XE), Object.defineProperty(uE, zE, {
              value: XE[zE],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), void 0 !== XE[SE] && (Object.defineProperty(uE, SE, {
              value: [...XE[SE]],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), Object.defineProperty(uE, iE, {
              value: {
                ...XE[iE]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            }));
            for (const EE of Ym) {
              const mE = XE[EE];
              void 0 !== mE && Object.defineProperty(uE, EE, {
                value: [...mE],
                enumerable: !1,
                configurable: !0,
                writable: !0
              })
            }
            Object.defineProperty(uE, HE, {
              value: {
                ...XE[HE]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            })
          }
          return Object.defineProperty(EE, Symbol.metadata, {
            value: uE,
            writable: !1,
            configurable: !0
          }), uE
        },
        isValidInstance: EE => EE.constructor[Symbol.metadata] && Object.prototype.hasOwnProperty.call(EE.constructor[Symbol.metadata], zE),
        getFields(EE) {
          const mE = EE[Symbol.metadata],
            XE = {};
          for (let uE = 0; uE <= mE[zE]; uE++) XE[mE[uE].name] = mE[uE].type;
          return XE
        },
        hasViewTagAtIndex: (EE, mE) => EE?.[SE]?.includes(mE),
        hasUnreliableAtIndex: (EE, mE) => EE?.[sE]?.includes(mE),
        hasPatchOnlyAtIndex: (EE, mE) => EE?.[RE]?.includes(mE),
        hasFullStateOnlyAtIndex: (EE, mE) => EE?.[fE]?.includes(mE),
        hasStreamAtIndex: (EE, mE) => EE?.[KE]?.includes(mE)
      },
      Zm = (EE, mE, XE) => EE(mE, XE);
    class dm {
      dirtyLow = 0;
      dirtyHigh = 0;
      ops;
      constructor(EE) {
        this.ops = new Uint8Array(Math.max(EE + 1, 1))
      }
      record(EE, mE) {
        const XE = this.ops[EE];
        0 === XE ? this.ops[EE] = mE : (XE === OE.DELETE || XE === OE.ADD && mE === OE.DELETE_AND_ADD) && (this.ops[EE] = OE.DELETE_AND_ADD), EE < 32 ? this.dirtyLow |= 1 << EE : this.dirtyHigh |= 1 << EE - 32
      }
      recordDelete(EE, mE) {
        this.ops[EE] = mE, EE < 32 ? this.dirtyLow |= 1 << EE : this.dirtyHigh |= 1 << EE - 32
      }
      recordRaw(EE, mE) {
        this.record(EE, mE)
      }
      operationAt(EE) {
        const mE = this.ops[EE];
        return 0 === mE ? void 0 : mE
      }
      setOperationAt(EE, mE) {
        this.ops[EE] = mE
      }
      forEach(EE) {
        this.forEachWithCtx(EE, Zm)
      }
      forEachWithCtx(EE, mE) {
        let XE = this.dirtyLow,
          uE = this.dirtyHigh;
        const OE = this.ops;
        for (; 0 !== XE;) {
          const uE = XE & -XE,
            pE = 31 - Math.clz32(uE);
          XE ^= uE, mE(EE, pE, OE[pE])
        }
        for (; 0 !== uE;) {
          const XE = uE & -uE,
            pE = 31 - Math.clz32(XE) + 32;
          uE ^= XE, mE(EE, pE, OE[pE])
        }
      }
      size() {
        return tm(this.dirtyLow) + tm(this.dirtyHigh)
      }
      has() {
        return 0 !== (this.dirtyLow | this.dirtyHigh)
      }
      reset() {
        this.dirtyLow = 0, this.dirtyHigh = 0, this.ops.fill(0)
      }
    }
    class am {
      JF = new Map;
      pureOps = [];
      record(EE, mE) {
        const XE = this.JF.get(EE);
        void 0 === XE ? this.JF.set(EE, mE) : (XE === OE.DELETE || XE === OE.ADD && mE === OE.DELETE_AND_ADD) && this.JF.set(EE, OE.DELETE_AND_ADD)
      }
      recordDelete(EE, mE) {
        this.JF.set(EE, mE)
      }
      recordRaw(EE, mE) {
        this.JF.set(EE, mE)
      }
      recordPure(EE) {
        this.pureOps.push([this.JF.size, EE])
      }
      operationAt(EE) {
        return this.JF.get(EE)
      }
      setOperationAt(EE, mE) {
        this.JF.has(EE) && this.JF.set(EE, mE)
      }
      forEach(EE) {
        this.forEachWithCtx(EE, Zm)
      }
      forEachWithCtx(EE, mE) {
        const XE = this.pureOps;
        if (XE.length > 0) {
          let uE = 0,
            OE = 0;
          for (const [pE, lE] of this.JF) {
            for (; uE < XE.length && XE[uE][0] <= OE;) {
              const OE = XE[uE++][1];
              mE(EE, -OE, OE)
            }
            mE(EE, pE, lE), OE++
          }
          for (; uE < XE.length;) {
            const OE = XE[uE++][1];
            mE(EE, -OE, OE)
          }
        } else
          for (const [uE, OE] of this.JF) mE(EE, uE, OE)
      }
      size() {
        return this.JF.size + this.pureOps.length
      }
      has() {
        return this.JF.size > 0 || this.pureOps.length > 0
      }
      reset() {
        this.JF.clear(), this.pureOps.length = 0
      }
      shift(EE) {
        const mE = new Map;
        for (const [XE, uE] of this.JF) mE.set(XE + EE, uE);
        this.JF = mE
      }
    }

    function tm(EE) {
      return 16843009 * ((EE = (858993459 & (EE -= EE >>> 1 & 1431655765)) + (EE >>> 2 & 858993459)) + (EE >>> 4) & 252645135) >>> 24
    }

    function EX(EE) {
      if (void 0 === EE) return 0;
      let mE = 0;
      for (let XE = 0, uE = EE.length; XE < uE; XE++) {
        const uE = EE[XE];
        uE < 32 && (mE |= 1 << uE)
      }
      return mE
    }

    function mX(EE) {
      const mE = EE.constructor;
      if (Object.prototype.hasOwnProperty.call(mE, hE)) return mE[hE];
      const XE = mE[Symbol.metadata],
        uE = rm.isValidInstance(EE),
        OE = (XE?.[SE]?.length ?? 0) > 0,
        pE = function(EE) {
          const mE = [],
            XE = [],
            uE = [],
            OE = [],
            pE = EE?.[zE];
          if (void 0 === pE) return {
            names: mE,
            types: XE,
            tags: uE,
            encoders: OE
          };
          const lE = EE[jE];
          for (let UE = 0; UE <= pE; UE++) {
            const pE = EE[UE];
            void 0 !== pE ? (mE[UE] = pE.name, XE[UE] = pE.type, uE[UE] = pE.tag, OE[UE] = lE?.[UE]) : (mE[UE] = void 0, XE[UE] = void 0, uE[UE] = void 0, OE[UE] = void 0)
          }
          return {
            names: mE,
            types: XE,
            tags: uE,
            encoders: OE
          }
        }(XE),
        lE = uE && !OE ? void 0 : mE[IE],
        UE = {
          encoder: mE[qE],
          filter: lE,
          metadata: XE,
          isSchema: uE,
          filterBitmask: uE ? EX(XE?.[SE]) : 0,
          hasAnyFullStateOnly: (XE?.[fE]?.length ?? 0) > 0,
          hasAnyUnreliable: (XE?.[sE]?.length ?? 0) > 0,
          hasAnyStream: (XE?.[KE]?.length ?? 0) > 0,
          hasAnyView: OE,
          fullStateOnlyBitmask: EX(XE?.[fE]),
          unreliableBitmask: EX(XE?.[sE]),
          streamBitmask: EX(XE?.[KE]),
          names: pE.names,
          types: pE.types,
          tags: pE.tags,
          encoders: pE.encoders
        };
      return Object.defineProperty(mE, hE, {
        value: UE,
        enumerable: !1,
        writable: !0,
        configurable: !0
      }), UE
    }

    function XX(EE, mE) {
      if (void 0 !== EE.parentRef && mE(EE.parentRef, EE._parentIndex)) return !0;
      for (let XE = EE.extraParents; void 0 !== XE; XE = XE.next)
        if (mE(XE.ref, XE.index)) return !0;
      return !1
    }
    const uX = (EE, mE) => {
        EE.isFieldUnreliable(mE) ? EE.ensureUnreliableRecorder().record(mE, OE.ADD) : EE.record(mE, OE.ADD)
      },
      OX = (EE, mE) => EE(mE);

    function pX(EE, mE, XE) {
      const uE = EE.refTarget;
      if (void 0 !== uE[AE]) {
        if (EE.isPatchOnly) return;
        if (Array.isArray(uE.items)) {
          const EE = uE.items;
          for (let uE = 0, OE = EE.length; uE < OE; uE++) void 0 !== EE[uE] && XE(mE, uE)
        } else if (void 0 !== uE.journal)
          for (const [EE, OE] of uE.journal.keyByIndex) uE.$items.has(OE) && XE(mE, EE);
        else if (void 0 !== uE.$items)
          for (const EE of uE.$items.keys()) XE(mE, EE)
      } else {
        const OE = EE.metadata;
        if (!OE) return;
        const pE = OE[zE] ?? -1,
          lE = OE[BE],
          UE = EE.encDescriptor.names;
        for (let EE = 0; EE <= pE; EE++) {
          const OE = UE[EE];
          if (void 0 === OE) continue;
          if (lE && lE.includes(EE)) continue;
          const pE = uE[OE];
          void 0 !== pE && null !== pE && XE(mE, EE)
        }
      }
    }

    function lX(EE, mE, XE, uE) {
      ! function(EE, mE, XE) {
        if (!mE) return;
        const uE = mE[eE],
          OE = !uE._isSchema;
        let pE;
        OE ? (mE = uE.parent, XE = uE.parentIndex, pE = mE?.[eE].metadata) : pE = uE.metadata;
        const lE = (pE?.[RE]?.includes(XE) ? jX : 0) | (pE?.[fE]?.includes(XE) ? zX : 0),
          UE = uE.flags & iX | lE,
          DE = EE.flags;
        EE.flags = DE | UE;
        UE & ~DE & zX && (EE.reset(), EE.unreliableRecorder?.reset());
        const qE = EE.root?.types;
        if (!qE?.hasFilters) return;
        const CE = pE?.[SE]?.includes(XE) ?? !1,
          IE = pE?.[KE]?.includes(XE) ?? !1,
          cE = uE.isFiltered || CE || IE;
        if (EE.isFiltered = cE, IE && !OE) {
          EE.isStreamCollection = !0;
          const mE = zm(EE.ref);
          if (void 0 === mE.priority) {
            const EE = rm.getStreamPriority(pE, XE);
            void 0 !== EE && (mE.priority = EE)
          }
          EE.root?.registerStream(EE.ref)
        }
        if (cE) {
          const mE = DX(EE);
          EE.isVisibilitySharedWithParent = uE.isFiltered && mE && !IE && (!CE || OE && pE[XE].tag !== eu)
        }
      }(EE, mE, XE), EE.isFullStateOnly || (EE.has() && EE.root?.enqueueChangeTree(EE), EE.unreliableRecorder?.has() && EE.root?.enqueueUnreliable(EE), EE.has() || EE.unreliableRecorder?.has() || EE.root?.enqueueChangeTree(EE))
    }

    function UX(EE) {
      const mE = EE.pendingFilterRefresh;
      for (let XE = 0; XE < mE.length; XE++) {
        const EE = mE[XE];
        0 !== (EE.flags & SX) && qX(EE)
      }
      mE.length = 0
    }

    function DX(EE) {
      return EE._isSchema || "string" !== typeof EE.refTarget[AE]
    }

    function qX(EE) {
      EE.flags &= ~SX;
      const mE = EE.root;
      if (void 0 === mE || void 0 === EE.parentRef) return;
      const XE = DX(EE);
      let uE = MX(EE, EE.parentRef, EE._parentIndex, XE);
      for (let pE = EE.extraParents; void 0 !== pE && uE !== LX; pE = pE.next) uE |= MX(EE, pE.ref, pE.index, XE);
      if (0 === uE) return;
      EE.isVisibilitySharedWithParent = 0 !== (uE & cX);
      const OE = 0 === (uE & IX);
      OE !== EE.isFiltered && (EE.isFiltered = OE, OE || EE.isFullStateOnly || (EE.forEachLiveWithCtx(EE, uX), EE.has() && mE.enqueueChangeTree(EE), EE.unreliableRecorder?.has() && mE.enqueueUnreliable(EE)), EE.forEachChildWithCtx(EE, eX))
    }
    const CX = 1,
      IX = 2,
      cX = 4,
      LX = CX | IX | cX;

    function MX(EE, mE, XE, uE) {
      const OE = mE[eE];
      if (OE.root !== EE.root || ! function(EE, mE, XE) {
          const uE = mE.refTarget;
          if (mE.isArray) {
            const mE = uE.items,
              OE = mE[XE];
            if (void 0 !== OE && OE[eE] === EE) return !0;
            for (let XE = 0, uE = mE.length; XE < uE; XE++) {
              const uE = mE[XE];
              if (void 0 !== uE && uE[eE] === EE) return !0
            }
            return !1
          }
          const OE = mE.getValue(XE);
          return void 0 !== OE && OE[eE] === EE
        }(EE, OE, XE)) return 0;
      OE.flags & SX && qX(OE);
      let pE = CX;
      if (OE._isSchema) {
        void 0 !== OE.encDescriptor.tags[XE] || OE.isFieldStream(XE) || (OE.isFiltered ? uE && (pE |= cX) : pE |= IX)
      } else if (OE.isFiltered) {
        if (uE && !OE.isStreamCollection) {
          const EE = OE.parent?.[eE];
          (EE?._isSchema ? EE.encDescriptor.tags[OE.parentIndex] : void 0) !== eu && (pE |= cX)
        }
      } else pE |= IX;
      return pE
    }
    const eX = (EE, mE, XE) => {
      qX(mE)
    };

    function AX(EE, mE, XE, uE) {
      if (EE.addParent(mE, uE), !XE) return;
      const OE = XE.add(EE);
      XE !== EE.root && (EE.root = XE, lX(EE, mE, uE));
      const pE = mE?.[eE];
      if (void 0 !== pE && void 0 !== pE.subscribedViews && void 0 !== mE[AE] && function(EE, mE, XE, uE) {
          const OE = EE.subscribedViews;
          if (void 0 === OE) return;
          const pE = EE.isStreamCollection,
            lE = pE ? EE.ref : void 0,
            UE = pE ? void 0 : XE[eE];
          for (let DE = 0, qE = OE.length; DE < qE; DE++) {
            let EE = OE[DE];
            for (; 0 !== EE;) {
              const XE = EE & -EE;
              EE ^= XE;
              const qE = 32 * DE + (31 - Math.clz32(XE)),
                CE = uE.activeViews.get(qE),
                IE = CE?.deref();
              void 0 !== IE ? pE ? Rm(lE, qE, mE) : void 0 !== UE && IE.markVisible(UE) : OE[DE] &= ~XE
            }
          }
        }(pE, uE, EE.ref, XE), OE) {
        let mE = TX[yX];
        void 0 === mE && (mE = {
          parentRef: void 0,
          root: void 0
        }, TX[yX] = mE), mE.parentRef = EE.ref, mE.root = XE, yX++, oX(EE, mE, bX), yX--
      }
    }

    function PX(EE, mE, XE) {
      EE(mE, XE)
    }

    function oX(EE, mE, XE) {
      const uE = EE.refTarget;
      if (uE[AE]) {
        if ("string" !== typeof uE[AE]) {
          const EE = uE.items;
          if (void 0 !== EE)
            for (let uE = 0, OE = EE.length; uE < OE; uE++) {
              const OE = EE[uE];
              OE && XE(mE, OE[eE], uE)
            } else {
              const EE = uE.$items,
                OE = uE._collectionIndexes;
              for (const uE of EE.keys()) {
                const pE = EE.get(uE);
                pE && XE(mE, pE[eE], OE?.[uE] ?? uE)
              }
            }
        }
      } else {
        const OE = EE.metadata,
          pE = OE?.[QE];
        if (!pE) return;
        const lE = EE.encDescriptor.names;
        for (let EE = 0, UE = pE.length; EE < UE; EE++) {
          const OE = pE[EE],
            UE = uE[lE[OE]];
          UE && XE(mE, UE[eE], OE)
        }
      }
    }

    function JX(EE, mE, XE) {
      mE.root !== EE ? mE.setRoot(EE) : EE.add(mE)
    }
    const TX = [];
    let yX = 0;

    function bX(EE, mE, XE) {
      if (mE.root === EE.root) return EE.root.add(mE), void EE.root.moveNextToParent(mE);
      mE.setParent(EE.parentRef, EE.root, XE)
    }

    function HX(EE, mE, XE) {
      const uE = (3 & XE) << 3;
      return XE < 4 ? EE >>> uE & 255 : mE >>> uE & 255
    }
    const hX = (EE, mE, XE) => EE(mE, XE);
    const jX = 16,
      zX = 32,
      QX = 128,
      SX = 256,
      iX = jX | zX;
    class sX {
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
      set isFiltered(EE) {
        this.flags = EE ? 1 | this.flags : -2 & this.flags
      }
      get isVisibilitySharedWithParent() {
        return 0 !== (2 & this.flags)
      }
      set isVisibilitySharedWithParent(EE) {
        this.flags = EE ? 2 | this.flags : -3 & this.flags
      }
      get isNew() {
        return 0 !== (4 & this.flags)
      }
      set isNew(EE) {
        this.flags = EE ? 4 | this.flags : -5 & this.flags
      }
      get isUnreliable() {
        return 0 !== (8 & this.flags)
      }
      set isUnreliable(EE) {
        this.flags = EE ? 8 | this.flags : -9 & this.flags
      }
      get isPatchOnly() {
        return 0 !== (this.flags & jX)
      }
      set isPatchOnly(EE) {
        this.flags = EE ? this.flags | jX : this.flags & ~jX
      }
      get isFullStateOnly() {
        return 0 !== (this.flags & zX)
      }
      set isFullStateOnly(EE) {
        this.flags = EE ? this.flags | zX : this.flags & ~zX
      }
      get isStreamCollection() {
        return 0 !== (64 & this.flags)
      }
      set isStreamCollection(EE) {
        this.flags = EE ? 64 | this.flags : -65 & this.flags
      }
      get needsRestage() {
        return 0 !== (this.flags & QX)
      }
      set needsRestage(EE) {
        this.flags = EE ? this.flags | QX : -129 & this.flags
      }
      get hasFilteredFields() {
        return this.isFiltered || this.encDescriptor.hasAnyView
      }
      ensureUnreliableRecorder() {
        return void 0 === this.unreliableRecorder && (this.unreliableRecorder = this._isSchema ? new dm(this.metadata?.[zE] ?? 0) : new am), this.unreliableRecorder
      }
      isFieldUnreliable(EE) {
        const mE = this.encDescriptor;
        return !!mE.hasAnyUnreliable && (EE < 32 ? 0 !== (mE.unreliableBitmask & 1 << EE) : rm.hasUnreliableAtIndex(this.metadata, EE))
      }
      isFieldFullStateOnly(EE) {
        if (this.isFullStateOnly) return !0;
        const mE = this.encDescriptor;
        return !!mE.hasAnyFullStateOnly && (EE < 32 ? 0 !== (mE.fullStateOnlyBitmask & 1 << EE) : rm.hasFullStateOnlyAtIndex(this.metadata, EE))
      }
      isFieldStream(EE) {
        const mE = this.encDescriptor;
        return !!mE.hasAnyStream && (EE < 32 ? 0 !== (mE.streamBitmask & 1 << EE) : rm.hasStreamAtIndex(this.metadata, EE))
      }
      constructor(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EE;
        this.ref = EE, this.refTarget = mE;
        const XE = mX(EE);
        this.encDescriptor = XE, this.metadata = XE.metadata;
        const uE = XE.isSchema;
        if (this._isSchema = uE, this.ops = void 0, this.collDirty = void 0, this.collPureOps = void 0, uE) {
          const EE = this.metadata?.[zE] ?? 0;
          EE > 7 && (this.ops = new Uint8Array(EE + 1))
        } else this.collDirty = new Map
      }
      _opAt(EE) {
        const mE = this.ops;
        if (void 0 !== mE) return mE[EE];
        const XE = (3 & EE) << 3;
        return EE < 4 ? this.opsLow >>> XE & 255 : this.opsHigh >>> XE & 255
      }
      _opPut(EE, mE) {
        const XE = this.ops;
        if (void 0 !== XE) return void(XE[EE] = mE);
        const uE = (3 & EE) << 3,
          OE = ~(255 << uE);
        EE < 4 ? this.opsLow = this.opsLow & OE | mE << uE : this.opsHigh = this.opsHigh & OE | mE << uE
      }
      _markDirty(EE) {
        EE < 32 ? this.dirtyLow |= 1 << EE : this.dirtyHigh |= 1 << EE - 32
      }
      record(EE, mE) {
        if (this._isSchema) {
          const XE = this._opAt(EE);
          0 === XE ? this._opPut(EE, mE) : (XE === OE.DELETE || XE === OE.ADD && mE === OE.DELETE_AND_ADD) && this._opPut(EE, OE.DELETE_AND_ADD), this._markDirty(EE)
        } else {
          const XE = this.collDirty,
            uE = XE.get(EE);
          let pE;
          pE = void 0 === uE ? mE : uE === OE.DELETE || uE === OE.ADD && mE === OE.DELETE_AND_ADD ? OE.DELETE_AND_ADD : uE, XE.set(EE, pE)
        }
      }
      recordDelete(EE, mE) {
        this._isSchema ? (this._opPut(EE, mE), this._markDirty(EE)) : this.collDirty.set(EE, mE)
      }
      recordRaw(EE, mE) {
        this._isSchema ? (this._opPut(EE, mE), this._markDirty(EE)) : this.collDirty.set(EE, mE)
      }
      recordPure(EE) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): pure operations are not supported");
        (this.collPureOps ??= []).push([this.collDirty.size, EE])
      }
      operationAt(EE) {
        if (this._isSchema) {
          const mE = this._opAt(EE);
          return 0 === mE ? void 0 : mE
        }
        return this.collDirty.get(EE)
      }
      setOperationAt(EE, mE) {
        if (this._isSchema) this._opPut(EE, mE);
        else {
          const XE = this.collDirty;
          XE.has(EE) && XE.set(EE, mE)
        }
      }
      forEach(EE) {
        this.forEachWithCtx(EE, hX)
      }
      forEachWithCtx(EE, mE) {
        if (this._isSchema) {
          let XE = this.dirtyLow,
            uE = this.dirtyHigh;
          const OE = this.ops;
          if (void 0 !== OE) {
            for (; 0 !== XE;) {
              const uE = XE & -XE,
                pE = 31 - Math.clz32(uE);
              XE ^= uE, mE(EE, pE, OE[pE])
            }
            for (; 0 !== uE;) {
              const XE = uE & -uE,
                pE = 31 - Math.clz32(XE) + 32;
              uE ^= XE, mE(EE, pE, OE[pE])
            }
          } else {
            const uE = this.opsLow,
              OE = this.opsHigh;
            for (; 0 !== XE;) {
              const pE = XE & -XE,
                lE = 31 - Math.clz32(pE);
              XE ^= pE, mE(EE, lE, HX(uE, OE, lE))
            }
          }
          return
        }
        const XE = this.collDirty,
          uE = this.collPureOps;
        if (void 0 !== uE && uE.length > 0) {
          let OE = 0,
            pE = 0;
          for (const [lE, UE] of XE) {
            for (; OE < uE.length && uE[OE][0] <= pE;) {
              const XE = uE[OE++][1];
              mE(EE, -XE, XE)
            }
            mE(EE, lE, UE), pE++
          }
          for (; OE < uE.length;) {
            const XE = uE[OE++][1];
            mE(EE, -XE, XE)
          }
        } else
          for (const [OE, pE] of XE) mE(EE, OE, pE)
      }
      size() {
        return this._isSchema ? tm(this.dirtyLow) + tm(this.dirtyHigh) : this.collDirty.size + (this.collPureOps?.length ?? 0)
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
      insertAt(EE, mE) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): insertAt is not supported");
        const XE = this.collDirty,
          uE = new Map,
          pE = !this.paused && !this.isFullStateOnly;
        if (EE > 0)
          for (const [OE, lE] of XE) OE < EE && uE.set(OE, lE);
        if (pE)
          for (let lE = 0; lE < mE; lE++) uE.set(EE + lE, OE.ADD);
        for (const [OE, lE] of XE) OE >= EE && uE.set(OE + mE, lE);
        this.collDirty = uE, pE && this.root?.enqueueChangeTree(this)
      }
      removeAt(EE, mE) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): removeAt is not supported");
        const XE = this.collDirty,
          uE = EE + mE;
        let OE = !1;
        for (const lE of XE.keys())
          if (lE >= uE) {
            OE = !0;
            break
          } if (!OE) {
          for (let mE = EE; mE < uE; mE++) XE.delete(mE);
          return
        }
        const pE = new Map;
        for (const [lE, UE] of XE) lE < EE ? pE.set(lE, UE) : lE >= uE && pE.set(lE - mE, UE);
        this.collDirty = pE
      }
      unshift(EE) {
        this.insertAt(0, EE)
      }
      setRoot(EE) {
        ! function(EE, mE) {
          EE.root = mE;
          const XE = mE.add(EE);
          lX(EE, EE.parent, EE.parentIndex), XE && oX(EE, mE, JX)
        }(this, EE)
      }
      setParent(EE, mE, XE) {
        AX(this, EE, mE, XE)
      }
      forEachChild(EE) {
        oX(this, EE, PX)
      }
      forEachChildWithCtx(EE, mE) {
        oX(this, EE, mE)
      }
      forEachLive(EE) {
        pX(this, EE, OX)
      }
      forEachLiveWithCtx(EE, mE) {
        pX(this, EE, mE)
      }
      operation(EE) {
        this.paused || this.isFullStateOnly || (this.recordPure(EE), this.root?.enqueueChangeTree(this))
      }
      _routeAndRecord(EE, mE, XE) {
        if (!this.paused && !this.isFieldFullStateOnly(EE)) {
          if (this.isFieldUnreliable(EE) && !this.isNew) {
            const uE = this.ensureUnreliableRecorder();
            return XE ? uE.recordRaw(EE, mE) : uE.record(EE, mE), void this.root?.enqueueUnreliable(this)
          }
          XE ? this.recordRaw(EE, mE) : this.record(EE, mE), this.root?.enqueueChangeTree(this)
        }
      }
      change(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OE.ADD;
        this._routeAndRecord(EE, mE, !1)
      }
      indexedOperation(EE, mE) {
        this._routeAndRecord(EE, mE, !0)
      }
      getChange(EE) {
        return this.operationAt(EE)
      }
      pause() {
        this.paused = !0
      }
      resume() {
        this.paused = !1
      }
      untracked(EE) {
        const mE = this.paused;
        this.paused = !0;
        try {
          return EE()
        } finally {
          this.paused = mE
        }
      }
      markDirty(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OE.ADD;
        const XE = this.paused;
        this.paused = !1;
        try {
          this.change(EE, mE)
        } finally {
          this.paused = XE
        }
      }
      getValue(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.refTarget[cE](EE, mE)
      }
      delete(EE, mE) {
        if (void 0 === EE) {
          try {
            throw new Error(`@colyseus/schema ${this.ref.constructor.name}: trying to delete non-existing index '${EE}'`)
          } catch (lO) {
            console.warn(lO)
          }
          return
        }
        if (this.paused || this.isFieldFullStateOnly(EE)) return this.getValue(EE);
        const XE = this.isFieldUnreliable(EE) && !this.isNew;
        XE ? this.ensureUnreliableRecorder().recordDelete(EE, mE ?? OE.DELETE) : this.recordDelete(EE, mE ?? OE.DELETE);
        const uE = this.getValue(EE);
        return uE && uE[eE] && this.root?.remove(uE[eE]), XE ? this.root?.enqueueUnreliable(this) : this.root?.enqueueChangeTree(this), uE
      }
      endEncode() {
        this.reset(), this.changesNode = void 0, this._isSchema || this.refTarget[oE]?.(), this.isNew = !1
      }
      endEncodeUnreliable() {
        this.unreliableRecorder?.reset(), this.unreliableChangesNode = void 0, this._isSchema || this.refTarget[oE]?.()
      }
      discard() {
        this._isSchema || this.refTarget[oE]?.(), this.reset(), this.unreliableRecorder?.reset()
      }
      discardAll() {
        const EE = EE => {
          if (EE < 0) return;
          const mE = this.getValue(EE);
          mE && mE[eE] && mE[eE].discardAll()
        };
        this.forEach(EE), this.unreliableRecorder?.forEach(EE), this.discard()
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
      addParent(EE, mE) {
        ! function(EE, mE, XE) {
          if (EE.parentRef) {
            if (EE.parentRef[eE] === mE[eE]) return void(EE._parentIndex = XE);
            if (XX(EE, ((EE, XE) => EE[eE] === mE[eE]))) return void(EE._parentIndex = XE)
          }
          void 0 === EE.parentRef ? (EE.parentRef = mE, EE._parentIndex = XE) : (EE.extraParents = {
            ref: EE.parentRef,
            index: EE._parentIndex,
            next: EE.extraParents
          }, EE.parentRef = mE, EE._parentIndex = XE)
        }(this, EE, mE)
      }
      setParentIndex(EE, mE) {
        ! function(EE, mE, XE) {
          if (void 0 !== EE.extraParents)
            if (EE.parentRef[eE] !== mE[eE]) {
              for (let uE = EE.extraParents; void 0 !== uE; uE = uE.next)
                if (uE.ref[eE] === mE[eE]) return void(uE.index = XE)
            } else EE._parentIndex = XE;
          else EE._parentIndex = XE
        }(this, EE, mE)
      }
      removeParent() {
        return function(EE, mE) {
          if (EE.parentRef && EE.parentRef[eE] === mE[eE]) return EE.extraParents ? (EE.parentRef = EE.extraParents.ref, EE._parentIndex = EE.extraParents.index, EE.extraParents = EE.extraParents.next) : (EE.parentRef = void 0, EE._parentIndex = void 0), !0;
          let XE = EE.extraParents,
            uE = null;
          for (; XE;) {
            if (XE.ref[eE] === mE[eE]) return uE ? uE.next = XE.next : EE.extraParents = XE.next, !0;
            uE = XE, XE = XE.next
          }
          return void 0 === EE.parentRef
        }(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.parent)
      }
      findParent(EE) {
        return function(EE, mE) {
          if (void 0 !== EE.parentRef && mE(EE.parentRef, EE._parentIndex)) return {
            ref: EE.parentRef,
            index: EE._parentIndex
          };
          for (let XE = EE.extraParents; void 0 !== XE; XE = XE.next)
            if (mE(XE.ref, XE.index)) return {
              ref: XE.ref,
              index: XE.index
            }
        }(this, EE)
      }
      hasParent(EE) {
        return XX(this, EE)
      }
      indexInParent(EE) {
        return function(EE, mE) {
          if (EE.parentRef && EE.parentRef[eE] === mE[eE]) return EE._parentIndex;
          for (let XE = EE.extraParents; void 0 !== XE; XE = XE.next)
            if (XE.ref[eE] === mE[eE]) return XE.index
        }(this, EE)
      }
      getAllParents() {
        return function(EE) {
          const mE = [];
          EE.parentRef && mE.push({
            ref: EE.parentRef,
            index: EE._parentIndex
          });
          let XE = EE.extraParents;
          for (; XE;) mE.push({
            ref: XE.ref,
            index: XE.index
          }), XE = XE.next;
          return mE
        }(this)
      }
    }
    class RX {
      ref;
      root = void 0;
      parentRef = void 0;
      paused = !1;
      isNew = !1;
      flags = 0;
      constructor(EE) {
        this.ref = EE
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
      untracked(EE) {
        return EE()
      }
      markDirty() {}
      forEachChild(EE) {
        const mE = this.ref;
        if (mE[AE]) {
          if ("string" !== typeof mE[AE])
            for (const [XE, uE] of mE.entries()) uE && EE(uE[eE], mE._collectionIndexes?.[XE] ?? XE);
          return
        }
        const XE = mE.constructor,
          uE = XE?.[Symbol.metadata];
        if (!uE) return;
        const OE = uE[QE] ?? [];
        for (let pE = 0; pE < OE.length; pE++) {
          const XE = OE[pE],
            lE = mE[uE[XE].name];
          lE && EE(lE[eE], XE)
        }
      }
      forEachChildWithCtx(EE, mE) {
        this.forEachChild(((XE, uE) => mE(EE, XE, uE)))
      }
      forEachLive() {}
      forEachLiveWithCtx() {}
      forEach() {}
    }

    function BX(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EE;
      var XE;
      Object.defineProperty(EE, eE, {
        value: (XE = mE, new RX(XE)),
        enumerable: !1,
        writable: !0
      })
    }

    function fX(EE, mE, XE, uE, pE, lE, DE) {
      void 0 !== DE ? DE(mE, uE, lE) : "string" === typeof XE ? mm[XE]?.(mE, uE, lE) : null != XE[Symbol.metadata] ? (mm.number(mE, uE[UE], lE), (pE & OE.ADD) === OE.ADD && EE.tryEncodeTypeId(mE, XE, uE.constructor, lE)) : mm.number(mE, uE[UE], lE)
    }
    const KX = function(EE, mE, XE, uE, pE, lE, UE, DE) {
        if (mE[lE.offset++] = 255 & (uE | pE), pE === OE.DELETE) return;
        const qE = XE.encDescriptor,
          CE = XE.ref,
          IE = CE[yE][uE] ?? CE[qE.names[uE]];
        fX(EE, mE, qE.types[uE], IE, pE, lE, qE.encoders[uE])
      },
      gX = function(EE, mE, XE, uE, pE, lE) {
        if (mE[lE.offset++] = 255 & pE, mm.number(mE, uE, lE), pE === OE.DELETE) return;
        const UE = XE.ref;
        if ((pE & OE.ADD) === OE.ADD) {
          const EE = UE.$indexes.get(uE);
          mm.string(mE, EE, lE)
        }
        fX(EE, mE, UE[AE], UE[cE](uE), pE, lE)
      },
      WX = function(EE, mE, XE, uE, pE, lE) {
        if (mE[lE.offset++] = 255 & pE, mm.number(mE, uE, lE), pE === OE.DELETE) return;
        const UE = XE.ref;
        fX(EE, mE, UE[AE], UE[cE](uE), pE, lE)
      },
      xX = function(EE, mE, XE, uE, pE, lE) {
        const UE = XE.ref;
        (pE & OE.ADD) === OE.ADD && "function" === typeof UE.set ? gX(EE, mE, XE, uE, pE, lE) : WX(EE, mE, XE, uE, pE, lE)
      },
      NX = function(EE, mE, XE, uE, pE, lE, DE, qE) {
        const CE = XE.refTarget,
          IE = CE[AE],
          LE = "string" !== typeof IE;
        let ME;
        if (qE && XE.isFiltered && LE) {
          const EE = CE.tmpItems[uE];
          if (!EE) return;
          if (ME = EE[UE], pE === OE.DELETE) pE = OE.DELETE_BY_REFID;
          else if ((pE & OE.ADD) === OE.ADD) pE = OE.ADD_BY_REFID;
          else if ((pE & OE.MOVE) === OE.MOVE) return
        } else if (pE === OE.DELETE && LE) {
          const EE = CE.tmpItems[uE];
          if (!EE) return;
          ME = EE[UE], pE = OE.DELETE_BY_REFID
        } else ME = uE;
        if (mE[lE.offset++] = 255 & pE, mm.number(mE, ME, lE), pE === OE.DELETE || pE === OE.DELETE_BY_REFID) return;
        fX(EE, mE, IE, CE[cE](uE, DE), pE, lE)
      };

    function FX(EE, mE, XE, uE, pE, lE, DE) {
      const qE = EE.resyncVisited;
      let CE = qE.get(EE.currentRefId);
      if (void 0 === CE && qE.set(EE.currentRefId, CE = new Set), CE.add(uE), void 0 !== pE && XE === OE.ADD && pE !== lE) {
        const XE = pE[UE];
        void 0 !== XE && (EE.root.removeRef(XE), DE?.push({
          ref: mE,
          refId: EE.currentRefId,
          op: OE.DELETE,
          dynamicIndex: uE,
          value: void 0,
          previousValue: pE
        }))
      }
    }

    function wX(EE, mE, XE, uE) {
      const OE = mE[UE];
      if (void 0 === OE || XE.has(OE)) return;
      XE.add(OE);
      const pE = mE.constructor[Symbol.metadata],
        lE = pE?.[QE];
      if (void 0 === lE) return;
      const DE = pE[RE];
      for (let UE = 0; UE < lE.length; UE++) {
        const OE = lE[UE];
        if (void 0 !== DE && DE.includes(OE)) continue;
        const qE = pE[OE],
          CE = mE[qE.name];
        CE && (iu.is(qE.type) ? wX(EE, CE, XE, uE) : GX(EE, CE, XE, uE))
      }
    }

    function GX(EE, mE, XE, uE) {
      const pE = mE[PE] ?? mE,
        lE = pE[UE];
      if (void 0 === lE || XE.has(lE)) return;
      XE.add(lE);
      const DE = EE.resyncVisited.get(lE);
      if (void 0 === DE) return;
      const qE = EE.root;
      pE[ME](DE, ((EE, XE) => {
        uE?.push({
          ref: mE,
          refId: lE,
          op: OE.DELETE,
          dynamicIndex: XE,
          value: void 0,
          previousValue: EE
        });
        const pE = EE?.[UE];
        void 0 !== pE && qE.removeRef(pE)
      }), (mE => {
        iu.isSchema(mE) && wX(EE, mE, XE, uE)
      }))
    }
    const vX = 1,
      nX = 2,
      VX = 3,
      YX = 4,
      kX = 5;

    function rX(EE, mE, XE, uE, pE, lE, DE, qE, CE) {
      const IE = EE.root;
      let cE;
      if ((mE & OE.DELETE) === OE.DELETE) {
        const EE = pE?.[UE];
        void 0 !== EE && IE.removeRef(EE), mE !== OE.DELETE_AND_ADD && XE[LE](uE), cE = void 0
      }
      if (mE === OE.DELETE);
      else if ("string" === typeof lE) cE = Jm[lE](DE, qE);
      else if (gm(lE)) cE = function(EE, mE, XE) {
        return xm(EE, (0, Jm[EE.wire])(mE, XE))
      }(lE.quantized, DE, qE);
      else if (iu.is(lE)) {
        const XE = Jm.number(DE, qE);
        if (cE = IE.refs.get(XE), (mE & OE.ADD) === OE.ADD) {
          const uE = EE.getInstanceType(DE, qE, lE);
          cE || (cE = EE.createInstanceOfType(uE)), IE.addRef(XE, cE, cE !== pE || mE === OE.DELETE_AND_ADD && cE === pE)
        }
      } else {
        const XE = (ME = Object.keys(lE)[0], Tm[ME]),
          uE = Jm.number(DE, qE);
        null !== EE.resyncVisited && function(EE, mE) {
          const XE = EE.resyncVisited;
          XE.has(mE) || XE.set(mE, new Set)
        }(EE, uE);
        const LE = IE.refs.has(uE) ? pE || IE.refs.get(uE) : XE.constructor.initializeForDecoder();
        if (cE = LE.clone(!0), cE[AE] = Object.values(lE)[0], pE) {
          let EE = pE[UE];
          if (void 0 !== EE && uE !== EE) {
            (mE & OE.DELETE) !== OE.DELETE && IE.removeRef(EE);
            const XE = pE.entries();
            let uE;
            for (;
              (uE = XE.next()) && !uE.done;) {
              const [mE, XE] = uE.value;
              "object" === typeof XE && (EE = XE[UE]), CE?.push({
                ref: pE,
                refId: EE,
                op: OE.DELETE,
                field: mE,
                value: void 0,
                previousValue: XE
              })
            }
          }
        }
        IE.addRef(uE, cE, LE !== pE || mE === OE.DELETE_AND_ADD && LE === pE)
      }
      var ME;
      return cE
    }
    const ZX = function(EE, mE, XE, uE, OE) {
        const pE = mE[XE.offset++],
          lE = uE.constructor[Symbol.metadata],
          UE = pE >> 6 << 6,
          DE = pE % (UE || 255),
          qE = lE[DE];
        if (void 0 === qE) return console.warn("@colyseus/schema: field not defined at", {
          index: DE,
          ref: uE.constructor.name,
          metadata: lE
        }), -1;
        const CE = !0 === qE.deprecated,
          IE = CE ? void 0 : uE[cE](DE),
          LE = rX(EE, UE, uE, DE, IE, qE.type, mE, XE, OE);
        CE || (null !== LE && void 0 !== LE && (uE[qE.name] = LE), IE !== LE && OE?.push({
          ref: uE,
          refId: EE.currentRefId,
          op: UE,
          field: qE.name,
          value: LE,
          previousValue: IE
        }))
      },
      dX = function(EE, mE, XE, uE, pE) {
        const lE = uE[PE] ?? uE,
          UE = mE[XE.offset++];
        if (UE === OE.CLEAR) return EE.removeChildRefs(lE, pE), void lE.clear();
        const DE = Jm.number(mE, XE),
          qE = lE[AE],
          CE = lE.constructor.COLLECTION_KIND;
        let IE;
        (UE & OE.ADD) === OE.ADD ? CE === vX ? (IE = Jm.string(mE, XE), lE.setIndex(DE, IE)) : IE = DE : IE = lE.getIndex(DE);
        const LE = lE[cE](DE),
          ME = rX(EE, UE, uE, DE, LE, qE, mE, XE, pE);
        if (null !== EE.resyncVisited && FX(EE, uE, UE, IE, LE, ME, pE), null !== ME && void 0 !== ME) switch (CE) {
          case vX:
            lE.$items.set(IE, ME);
            break;
          case nX:
            lE.$setAt(DE, ME, null !== EE.resyncVisited && UE === OE.ADD ? OE.REPLACE : UE);
            break;
          case VX:
          case YX:
          case kX:
            lE.$items.has(DE) || (lE.$items.set(DE, ME), "number" === typeof lE.$refId && DE >= lE.$refId && (lE.$refId = DE + 1));
            break;
          default:
            console.warn(`@colyseus/schema: missing COLLECTION_KIND on ${lE.constructor?.name} \u2014 item at index ${DE} was not stored.`)
        }
        LE !== ME && pE?.push({
          ref: uE,
          refId: EE.currentRefId,
          op: UE,
          dynamicIndex: IE,
          value: ME,
          previousValue: LE
        })
      },
      aX = function(EE, mE, XE, uE, pE) {
        const lE = uE[PE] ?? uE;
        let UE, DE = mE[XE.offset++];
        if (DE === OE.CLEAR) return EE.removeChildRefs(lE, pE), void lE.clear();
        if (DE === OE.REVERSE) return void lE.items.reverse();
        if (DE === OE.DELETE_BY_REFID) {
          const DE = Jm.number(mE, XE),
            qE = EE.root.refs.get(DE);
          if (void 0 === qE) return;
          if (EE.root.removeRef(DE), UE = lE.findIndex((EE => EE === qE)), -1 === UE) return;
          return lE[LE](UE), void pE?.push({
            ref: uE,
            refId: EE.currentRefId,
            op: OE.DELETE,
            dynamicIndex: UE,
            value: void 0,
            previousValue: qE
          })
        }
        if (DE === OE.ADD_BY_REFID) {
          const uE = Jm.number(mE, XE),
            OE = EE.root.refs.get(uE);
          OE && (UE = lE.findIndex((EE => EE === OE))), -1 !== UE && void 0 !== UE || (UE = lE.length)
        } else UE = Jm.number(mE, XE);
        const qE = lE[AE];
        let CE = UE;
        const IE = lE.items[UE],
          cE = rX(EE, DE, uE, UE, IE, qE, mE, XE, pE);
        null !== EE.resyncVisited && FX(EE, uE, DE, UE, IE, cE, pE), null !== cE && void 0 !== cE && cE !== IE && lE.$setAt(UE, cE, null !== EE.resyncVisited && DE === OE.ADD ? OE.REPLACE : DE), IE !== cE && pE?.push({
          ref: uE,
          refId: EE.currentRefId,
          op: DE,
          dynamicIndex: CE,
          value: cE,
          previousValue: IE
        })
      };
    class tX extends Error {}

    function Eu(EE, mE, XE, uE) {
      if (!(EE instanceof mE)) throw new tX(`a '${mE.name}' was expected, but '${EE&&EE.constructor.name}' was provided in ${XE.constructor.name}#${uE}`)
    }
    const mu = (EE, mE) => {
        const XE = EE.toString(),
          uE = mE.toString();
        return XE < uE ? -1 : XE > uE ? 1 : 0
      },
      Xu = {
        get: (EE, mE) => "symbol" === typeof mE || isNaN(mE) ? Reflect.get(EE, mE) : EE.items[mE],
        set: (EE, mE, XE) => {
          if ("symbol" !== typeof mE && !isNaN(mE)) {
            if (void 0 === XE || null === XE) EE.$deleteAt(mE);
            else {
              let uE;
              if (XE[eE]) {
                Eu(XE, EE[AE], EE, mE);
                const pE = EE.items[mE];
                EE.isMovingItems ? (uE = EE.$wireIndex(Number(mE)), void 0 !== pE ? XE[eE].isNew ? EE[eE].indexedOperation(uE, OE.MOVE_AND_ADD) : (EE[eE].getChange(uE) & OE.DELETE) === OE.DELETE ? EE[eE].indexedOperation(uE, OE.DELETE_AND_MOVE) : EE[eE].indexedOperation(uE, OE.MOVE) : XE[eE].isNew && EE[eE].indexedOperation(uE, OE.ADD), XE[eE].setParent(EE, EE[eE].root, uE)) : uE = EE.$changeAt(Number(mE), XE), void 0 !== pE && pE[eE].root?.remove(pE[eE])
              } else uE = EE.$changeAt(Number(mE), XE);
              EE.items[mE] = XE, void 0 !== uE && (EE.tmpItems[uE] = XE)
            }
            return !0
          }
          return Reflect.set(EE, mE, XE)
        },
        deleteProperty: (EE, mE) => ("number" === typeof mE ? EE.$deleteAt(mE) : delete EE[mE], !0),
        has: (EE, mE) => "symbol" === typeof mE || isNaN(Number(mE)) ? Reflect.has(EE, mE) : Reflect.has(EE.items, mE)
      };
    class uu {
      [eE];
      [UE];
      [PE];
      [AE];
      items = [];
      tmpItems = [];
      deletedIndexes = [];
      isMovingItems = !1;
      _needsCompaction = !1;
      static[qE] = NX;
      static[CE] = aX;
      static COLLECTION_KIND = nX;
      static[IE](EE, mE, XE) {
        if (!XE) return !0;
        const uE = EE[PE] ?? EE;
        return "string" === typeof uE[AE] || XE.isChangeTreeVisible(uE.tmpItems[mE]?.[eE])
      }
      static is(EE) {
        return Array.isArray(EE) || void 0 !== EE.array
      }
      static from(EE) {
        return new uu(...Array.from(EE))
      }
      constructor() {
        this[AE] = void 0, this[PE] = this;
        const EE = new Proxy(this, Xu);
        return Object.defineProperty(this, eE, {
          value: new sX(EE, this),
          enumerable: !1,
          writable: !0
        }), arguments.length > 0 && this.push(...arguments), EE
      }
      static initializeForDecoder() {
        const EE = Object.create(uu.prototype);
        EE.items = [], EE.isMovingItems = !1, EE._needsCompaction = !1, EE[AE] = void 0, EE[PE] = EE;
        const mE = new Proxy(EE, Xu);
        return BX(EE, mE), mE
      }
      set length(EE) {
        0 === EE ? this.clear() : EE < this.items.length ? this.splice(EE, this.length - EE) : console.warn("ArraySchema: can't set .length to a higher value than its length.")
      }
      get length() {
        return this.items.length
      }
      pauseTracking() {
        this[eE].pause()
      }
      resumeTracking() {
        this[eE].resume()
      }
      untracked(EE) {
        return this[eE].untracked(EE)
      }
      get isTrackingPaused() {
        return this[eE].paused
      }
      push() {
        const EE = this[PE],
          mE = EE.items,
          XE = EE.tmpItems,
          uE = EE[eE],
          pE = EE[AE];
        let lE = XE.length;
        for (let UE = 0, DE = arguments.length; UE < DE; UE++, lE++) {
          const DE = UE < 0 || arguments.length <= UE ? void 0 : arguments[UE];
          if (void 0 === DE || null === DE) return;
          "object" === typeof DE && pE && Eu(DE, pE, EE, UE), uE.indexedOperation(lE, OE.ADD), mE.push(DE), XE.push(DE), DE[eE]?.setParent(this, uE.root, lE)
        }
        return lE
      }
      pop() {
        const EE = this[PE],
          mE = EE.tmpItems,
          XE = EE.deletedIndexes;
        let uE = -1;
        for (let pE = mE.length - 1; pE >= 0; pE--)
          if (!0 !== XE[pE]) {
            uE = pE;
            break
          } if (uE < 0) return;
        const OE = EE.$isUnsentAdd(uE);
        return EE[eE].delete(uE), OE ? EE.$cancelAdd(uE) : XE[uE] = !0, EE.items.pop()
      }
      at(EE) {
        return EE < 0 && (EE += this.length), this.items[EE]
      }
      $wireIndex(EE) {
        const mE = this.deletedIndexes;
        if (0 === mE.length) return EE;
        const XE = this.tmpItems;
        let uE = 0;
        for (let OE = 0; OE < XE.length; OE++)
          if (!0 !== mE[OE]) {
            if (uE === EE) return OE;
            uE++
          } return XE.length + (EE - uE)
      }
      $isUnsentAdd(EE) {
        const mE = this[eE];
        return 0 === (576 & mE.flags) && !mE.paused && "string" !== typeof this[AE] && mE.operationAt(EE) === OE.ADD
      }
      $cancelAdd(EE) {
        let mE = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const XE = this[eE],
          uE = this.tmpItems[EE];
        this.tmpItems.splice(EE, 1), this.deletedIndexes.length > 0 && this.deletedIndexes.splice(EE, 1), XE.removeAt(EE, 1);
        const OE = uE?.[eE];
        void 0 !== OE && void 0 === OE.root && OE.removeParent(this), mE && this.$reindexChildren(EE)
      }
      $reindexChildren(EE, mE) {
        if (!this[eE].hasFilteredFields) return;
        if ("string" === typeof this[AE]) return;
        const XE = this.tmpItems,
          uE = XE.length;
        if (void 0 !== mE)
          for (; EE < uE && XE[EE] === mE[EE];) EE++;
        for (let OE = EE; OE < uE; OE++) XE[OE]?.[eE]?.setParentIndex(this, OE)
      }
      $changeAt(EE, mE) {
        if (void 0 === mE || null === mE) return void console.error("ArraySchema items cannot be null nor undefined; Use `splice(index, 1)` instead.");
        if (this.items[EE] === mE) return;
        const XE = void 0 !== this.items[EE] ? "object" === typeof mE ? OE.DELETE_AND_ADD : OE.REPLACE : OE.ADD,
          uE = this.$wireIndex(EE),
          pE = this[eE];
        return pE.change(uE, XE), mE[eE]?.setParent(this, pE.root, uE), uE
      }
      $deleteAt(EE, mE) {
        this[eE].delete(this.$wireIndex(EE), mE)
      }
      $setAt(EE, mE, XE) {
        XE === OE.ADD && void 0 !== this.items[EE] ? this.items.splice(EE, 0, mE) : XE === OE.DELETE_AND_MOVE ? (this.items.splice(EE, 1), this.items[EE] = mE) : (EE > this.items.length && (this._needsCompaction = !0), this.items[EE] = mE)
      }
      clear() {
        const EE = this[PE];
        if (0 === EE.items.length) return;
        const mE = EE[eE];
        mE.forEachChild(((EE, XE) => {
          mE.root?.remove(EE)
        })), mE.discard(), mE.operation(OE.CLEAR), EE.items.length = 0, EE.tmpItems.length = 0
      } [JE]() {
        const EE = this[PE] ?? this,
          mE = EE[eE];
        if (mE.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed ArraySchema (pooling not supported).");
        const XE = EE.items;
        for (let uE = 0; uE < XE.length; uE++) XE[uE]?.[JE]?.();
        EE.items.length = 0, EE.tmpItems.length = 0, EE.deletedIndexes.length = 0, mE.recycle(), EE[UE] = void 0
      }
      concat() {
        return new uu(...this.items.concat(...arguments))
      }
      join(EE) {
        return this.items.join(EE)
      }
      reverse() {
        const EE = this[PE],
          mE = EE[eE];
        if (mE.has() || EE.deletedIndexes.length > 0) {
          const mE = EE.items.slice().reverse();
          return this.clear(), this.push(...mE), this
        }
        return mE.operation(OE.REVERSE), EE.items.reverse(), EE.tmpItems.reverse(), EE.$reindexChildren(0), this
      }
      shift() {
        const EE = this[PE],
          mE = EE.items;
        if (0 === mE.length) return;
        const XE = EE[eE],
          uE = EE.deletedIndexes;
        let pE = 0;
        for (; !0 === uE[pE];) pE++;
        const lE = EE.$isUnsentAdd(pE);
        return XE.delete(pE, OE.DELETE), lE ? EE.$cancelAdd(pE) : uE[pE] = !0, mE.shift()
      }
      slice(EE, mE) {
        const XE = new uu;
        return XE.push(...this.items.slice(EE, mE)), XE
      }
      sort() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mu;
        const mE = this[PE];
        mE.isMovingItems = !0;
        const XE = mE[eE];
        return mE.items.sort(EE).forEach(((EE, mE) => XE.change(mE, OE.REPLACE))), mE.tmpItems.sort(EE), mE.$reindexChildren(0), mE.isMovingItems = !1, this
      }
      splice(EE, mE) {
        const XE = this[PE],
          uE = XE[eE],
          pE = XE.items,
          lE = XE.tmpItems,
          UE = XE.deletedIndexes,
          DE = pE.length,
          qE = lE.length;
        for (var CE = arguments.length, IE = new Array(CE > 2 ? CE - 2 : 0), cE = 2; cE < CE; cE++) IE[cE - 2] = arguments[cE];
        const LE = IE.length,
          ME = [];
        for (let OE = 0; OE < qE; OE++) !0 !== UE[OE] && ME.push(OE);
        let AE;
        if (DE > EE) {
          void 0 === mE && (mE = DE - EE);
          for (let pE = EE; pE < EE + mE; pE++) {
            const EE = ME[pE],
              mE = XE.$isUnsentAdd(EE);
            uE.delete(EE, OE.DELETE), mE ? (AE ??= []).push(EE) : UE[EE] = !0
          }
        } else mE = 0;
        if (LE > 0) {
          const pE = ME[EE] ?? DE,
            qE = Math.min(LE, mE);
          for (let EE = 0; EE < qE; EE++) {
            const mE = pE + EE;
            let XE;
            const DE = void 0 !== AE ? AE.indexOf(mE) : -1; - 1 !== DE ? (AE.splice(DE, 1), XE = OE.ADD) : XE = UE[mE] ? OE.DELETE_AND_ADD : OE.ADD, uE.indexedOperation(mE, XE), lE[mE] = IE[EE], UE[mE] = !1, IE[EE][eE]?.setParent(this, uE.root, mE)
          }
          const CE = LE - qE;
          if (CE > 0) {
            const EE = pE + qE;
            uE.insertAt(EE, CE);
            for (let mE = 0; mE < CE; mE++) IE[qE + mE][eE]?.setParent(this, uE.root, EE + mE);
            UE.length > 0 && UE.splice(EE, 0, ...new Array(CE).fill(!1)), lE.splice(EE, 0, ...IE.slice(qE)), XE.$reindexChildren(EE + CE)
          }
        }
        if (void 0 !== AE && AE.length > 0) {
          for (let EE = AE.length - 1; EE >= 0; EE--) XE.$cancelAdd(AE[EE], !1);
          XE.$reindexChildren(AE[0])
        }
        return uE.root?.enqueueChangeTree(uE), pE.splice(EE, mE, ...IE)
      }
      unshift() {
        const EE = this[PE],
          mE = EE[eE];
        mE.unshift(arguments.length);
        for (let uE = 0; uE < arguments.length; uE++)(uE < 0 || arguments.length <= uE ? void 0 : arguments[uE])?.[eE]?.setParent(this, mE.root, uE);
        const XE = EE.deletedIndexes;
        return XE.length > 0 && XE.unshift(...new Array(arguments.length).fill(!1)), EE.tmpItems.unshift(...arguments), EE.$reindexChildren(arguments.length), EE.items.unshift(...arguments)
      }
      indexOf(EE, mE) {
        return this.items.indexOf(EE, mE)
      }
      lastIndexOf(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length - 1;
        return this.items.lastIndexOf(EE, mE)
      }
      every(EE, mE) {
        return this.items.every(EE, mE)
      }
      some(EE, mE) {
        return this.items.some(EE, mE)
      }
      forEach(EE, mE) {
        return this.items.forEach(EE, mE)
      }
      map(EE, mE) {
        return this.items.map(EE, mE)
      }
      filter(EE, mE) {
        return this.items.filter(EE, mE)
      }
      reduce(EE, mE) {
        return this.items.reduce.apply(this.items, arguments)
      }
      reduceRight(EE, mE) {
        return this.items.reduceRight.apply(this.items, arguments)
      }
      find(EE, mE) {
        return this.items.find(EE, mE)
      }
      findIndex(EE, mE) {
        return this.items.findIndex(EE, mE)
      }
      fill(EE, mE, XE) {
        throw new Error("ArraySchema#fill() not implemented")
      }
      copyWithin(EE, mE, XE) {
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
        return uu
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
      includes(EE, mE) {
        return this.items.includes(EE, mE)
      }
      flatMap(EE, mE) {
        throw new Error("ArraySchema#flatMap() is not supported.")
      }
      flat(EE) {
        throw new Error("ArraySchema#flat() is not supported.")
      }
      findLast() {
        return this.items.findLast.apply(this.items, arguments)
      }
      findLastIndex() {
        for (var EE = arguments.length, mE = new Array(EE), XE = 0; XE < EE; XE++) mE[XE] = arguments[XE];
        return this.items.findLastIndex.apply(this.items, arguments)
      }
      with(EE, mE) {
        const XE = this.items.slice();
        return EE < 0 && (EE += this.length), XE[EE] = mE, new uu(...XE)
      }
      toReversed() {
        return this.items.slice().reverse()
      }
      toSorted(EE) {
        return this.items.slice().sort(EE)
      }
      toSpliced(EE, mE) {
        for (var XE = arguments.length, uE = new Array(XE > 2 ? XE - 2 : 0), OE = 2; OE < XE; OE++) uE[OE - 2] = arguments[OE];
        const pE = this.items.slice();
        return pE.splice.apply(pE, arguments), pE
      }
      shuffle() {
        return this.move((EE => {
          let mE = this.items.length;
          for (; 0 != mE;) {
            let EE = Math.floor(Math.random() * mE);
            mE--, [this[mE], this[EE]] = [this[EE], this[mE]]
          }
        }))
      }
      move(EE) {
        return this.isMovingItems = !0, EE(this), this.isMovingItems = !1, this
      } [cE](EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const XE = this[PE] ?? this;
        return mE || XE.deletedIndexes[EE] ? XE.items[EE] : XE.tmpItems[EE] || XE.items[EE]
      } [LE](EE) {
        const mE = this[PE] ?? this;
        mE.items[EE] = void 0, mE._needsCompaction = !0
      } [oE]() {
        const EE = this.tmpItems;
        this.tmpItems = this.items.slice(), this.deletedIndexes.length > 0 && (this.$reindexChildren(0, EE), this.deletedIndexes.length = 0)
      } [TE]() {
        const EE = this[PE] ?? this;
        EE._needsCompaction && (EE._needsCompaction = !1, EE.items = EE.items.filter((EE => void 0 !== EE)))
      } [ME](EE, mE, XE) {
        const uE = this[PE] ?? this,
          OE = uE.items;
        let pE = !1;
        for (let lE = 0; lE < OE.length; lE++) {
          const UE = OE[lE];
          EE.has(lE) ? XE(UE) : (pE = !0, mE(UE, lE), uE[LE](lE))
        }
        pE && uE[TE]()
      }
      toArray() {
        return this.items.slice(0)
      }
      toJSON() {
        return this.toArray().map((EE => "function" === typeof EE.toJSON ? EE.toJSON() : EE))
      }
      clone(EE) {
        let mE;
        return EE ? (mE = new uu, mE.push(...this.items)) : mE = new uu(...this.map((EE => EE[eE] ? EE.clone() : EE))), mE
      }
    }
    bm("array", {
      constructor: uu
    });
    class Ou {
      keyByIndex = new Map;
      indexByKey = Object.create(null);
      nextIndex = 0;
      snapshots;
      indexOf(EE) {
        const mE = this.indexByKey[EE];
        return void 0 === mE ? void 0 : mE
      }
      assign(EE) {
        const mE = this.nextIndex++;
        return this.indexByKey[EE] = mE, this.keyByIndex.set(mE, EE), mE
      }
      snapshot(EE, mE) {
        (this.snapshots ??= new Map).set(EE, mE)
      }
      forgetSnapshot(EE) {
        this.snapshots?.delete(EE)
      }
      snapshotAt(EE) {
        return this.snapshots?.get(EE)
      }
      setIndex(EE, mE) {
        this.keyByIndex.set(EE, mE), this.indexByKey[mE] = EE
      }
      keyOf(EE) {
        return this.keyByIndex.get(EE)
      }
      cleanupAfterEncode() {
        if (void 0 !== this.snapshots) {
          for (const [EE] of this.snapshots) {
            const mE = this.keyByIndex.get(EE);
            void 0 !== mE && (delete this.indexByKey[mE], this.keyByIndex.delete(EE))
          }
          this.snapshots.clear()
        }
      }
      reset() {
        this.indexByKey = Object.create(null), this.keyByIndex.clear(), this.snapshots?.clear(), this.nextIndex = 0
      }
    }
    class pu {
      [eE];
      [UE];
      childType;
      [AE];
      $items = new Map;
      journal = new Ou;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(EE) {
        (this._stream ??= jm()).maxPerTick = EE
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(EE) {
        (this._stream ??= jm()).priority = EE
      }
      get $indexes() {
        return this.journal.keyByIndex
      }
      get _collectionIndexes() {
        return this.journal.indexByKey
      }
      static[qE] = gX;
      static[CE] = dX;
      static COLLECTION_KIND = vX;
      static[IE](EE, mE, XE) {
        if (!XE || "string" === typeof EE[AE]) return !0;
        const uE = EE[cE](mE) ?? EE.journal.snapshotAt(mE);
        return XE.isChangeTreeVisible(uE[eE])
      }
      static is(EE) {
        return void 0 !== EE.map
      }
      constructor(EE) {
        if (Object.defineProperty(this, eE, {
            value: new sX(this),
            enumerable: !1,
            writable: !0
          }), this[AE] = void 0, EE)
          if (EE instanceof Map || EE instanceof pu) EE.forEach(((EE, mE) => this.set(mE, EE)));
          else
            for (const mE in EE) this.set(mE, EE[mE])
      }
      static initializeForDecoder() {
        const EE = Object.create(pu.prototype);
        return EE.$items = new Map, EE.journal = new Ou, EE[AE] = void 0, BX(EE), EE
      } [Symbol.iterator]() {
        return this.$items[Symbol.iterator]()
      }
      get[Symbol.toStringTag]() {
        return this.$items[Symbol.toStringTag]
      }
      static get[Symbol.species]() {
        return pu
      }
      set(EE, mE) {
        if (void 0 === mE || null === mE) throw new Error(`MapSchema#set('${EE}', ${mE}): trying to set ${mE} value on '${EE}'.`);
        "object" === typeof mE && this[AE] && Eu(mE, this[AE], this, EE), EE = EE.toString();
        const XE = this[eE],
          uE = void 0 !== mE[eE],
          pE = this.journal;
        let lE, UE = pE.indexOf(EE);
        if (void 0 !== UE) {
          lE = OE.REPLACE;
          const XE = this.$items.get(EE);
          if (XE === mE) return;
          uE && (lE = OE.DELETE_AND_ADD, void 0 !== XE && XE[eE].root?.remove(XE[eE])), void 0 !== pE.snapshotAt(UE) && pE.forgetSnapshot(UE)
        } else UE = pE.assign(EE), lE = OE.ADD;
        return this.$items.set(EE, mE), lE === OE.ADD && XE.isStreamCollection ? void 0 !== XE.root && Qm(this, XE.root, UE) : XE.change(UE, lE), uE && mE[eE].setParent(this, XE.root, UE), this
      }
      get(EE) {
        return this.$items.get(EE)
      }
      getOrInsert(EE, mE) {
        return this.$items.has(EE) ? this.$items.get(EE) : (this.set(EE, mE), mE)
      }
      getOrInsertComputed(EE, mE) {
        if (this.$items.has(EE)) return this.$items.get(EE);
        const XE = mE(EE);
        return this.set(EE, XE), XE
      }
      delete(EE) {
        if (!this.$items.has(EE)) return !1;
        const mE = this.journal.indexOf(EE),
          XE = this.$items.get(EE),
          uE = this[eE];
        if (uE.isStreamCollection) {
          const OE = uE.root;
          let pE = !1;
          return void 0 !== OE && (pE = Sm(this, OE, this[UE], mE)), void 0 !== XE?.[eE] && OE?.remove(XE[eE]), this.$items.delete(EE), pE || this.journal.snapshot(mE, XE), !0
        }
        return this.journal.snapshot(mE, XE), uE.delete(mE), this.$items.delete(EE)
      }
      clear() {
        const EE = this[eE];
        EE.discard(), EE.forEachChild(((mE, XE) => {
          EE.root?.remove(mE)
        })), this.journal.reset(), this.$items.clear(), EE.operation(OE.CLEAR)
      } [JE]() {
        const EE = this[eE];
        if (EE.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed MapSchema (pooling not supported).");
        this.$items.forEach((EE => EE?.[JE]?.())), this.$items.clear(), this.journal.reset(), EE.recycle(), this[UE] = void 0
      }
      has(EE) {
        return this.$items.has(EE)
      }
      forEach(EE) {
        this.$items.forEach(EE)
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
        this[eE].pause()
      }
      resumeTracking() {
        this[eE].resume()
      }
      untracked(EE) {
        return this[eE].untracked(EE)
      }
      get isTrackingPaused() {
        return this[eE].paused
      }
      setIndex(EE, mE) {
        this.journal.setIndex(EE, mE)
      }
      getIndex(EE) {
        return this.journal.keyOf(EE)
      } [cE](EE) {
        const mE = this.journal.keyOf(EE);
        return void 0 !== mE ? this.$items.get(mE) : void 0
      } [LE](EE) {
        const mE = this.journal.keyOf(EE);
        void 0 !== mE && (this.$items.delete(mE), this.journal.keyByIndex.delete(EE))
      } [ME](EE, mE, XE) {
        let uE = null;
        if (this.$items.forEach(((OE, pE) => {
            EE.has(pE) ? XE(OE) : ((uE ??= new Set).add(pE), mE(OE, pE))
          })), null !== uE) {
          uE.forEach((EE => {
            this.$items.delete(EE), delete this.journal.indexByKey[EE]
          }));
          const EE = [];
          this.journal.keyByIndex.forEach(((mE, XE) => {
            uE.has(mE) && EE.push(XE)
          }));
          for (let mE = 0; mE < EE.length; mE++) this.journal.keyByIndex.delete(EE[mE])
        }
      } [oE]() {
        this.journal.cleanupAfterEncode()
      }
      _dropView(EE) {
        Bm(this, EE)
      }
      _unregister() {}
      toJSON() {
        return Object.fromEntries(Array.from(this, (EE => {
          let [mE, XE] = EE;
          return [mE, "function" === typeof XE.toJSON ? XE.toJSON() : XE]
        })))
      }
      clone(EE) {
        let mE;
        return EE ? mE = Object.assign(new pu, this) : (mE = new pu, this.forEach(((EE, XE) => {
          EE[eE] ? mE.set(XE, EE.clone()) : mE.set(XE, EE)
        }))), mE
      }
    }
    bm("map", {
      constructor: pu
    });
    class lu {
      [eE];
      [UE];
      [AE];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(EE) {
        (this._stream ??= jm()).maxPerTick = EE
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(EE) {
        (this._stream ??= jm()).priority = EE
      }
      static[qE] = WX;
      static[CE] = dX;
      static COLLECTION_KIND = YX;
      static[IE](EE, mE, XE) {
        return !XE || "string" === typeof EE[AE] || XE.isChangeTreeVisible((EE[cE](mE) ?? EE.deletedItems[mE])[eE])
      }
      static is(EE) {
        return void 0 !== EE.collection
      }
      constructor(EE) {
        Object.defineProperty(this, eE, {
          value: new sX(this),
          enumerable: !1,
          writable: !0
        }), this[AE] = void 0, EE && EE.forEach((EE => this.add(EE)))
      }
      static initializeForDecoder() {
        const EE = Object.create(lu.prototype);
        return EE.$items = new Map, EE.deletedItems = {}, EE.$refId = 0, EE[AE] = void 0, BX(EE), EE
      }
      add(EE) {
        const mE = this.$refId++,
          XE = this[eE];
        return this.$items.set(mE, EE), XE.isStreamCollection ? void 0 !== XE.root && Qm(this, XE.root, mE) : XE.change(mE), void 0 !== EE[eE] && EE[eE].setParent(this, XE.root, mE), mE
      }
      at(EE) {
        const mE = Array.from(this.$items.keys())[EE];
        return this.$items.get(mE)
      }
      entries() {
        return this.$items.entries()
      }
      delete(EE) {
        const mE = this.$items.entries();
        let XE, uE;
        for (;
          (uE = mE.next()) && !uE.done;)
          if (EE === uE.value[1]) {
            XE = uE.value[0];
            break
          } if (void 0 === XE) return !1;
        const OE = this[eE];
        if (OE.isStreamCollection) {
          const EE = OE.root,
            mE = this.$items.get(XE);
          return void 0 !== EE && Sm(this, EE, this[UE], XE), void 0 !== mE?.[eE] && EE?.remove(mE[eE]), this.deletedItems[XE] = mE, this.$items.delete(XE)
        }
        return this.deletedItems[XE] = OE.delete(XE), this.$items.delete(XE)
      }
      clear() {
        const EE = this[eE];
        EE.discard(), EE.forEachChild(((mE, XE) => {
          EE.root?.remove(mE)
        })), this.$items.clear(), EE.operation(OE.CLEAR)
      } [JE]() {
        const EE = this[eE];
        if (EE.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed CollectionSchema (pooling not supported).");
        this.$items.forEach((EE => EE?.[JE]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, EE.recycle(), this[UE] = void 0
      }
      has(EE) {
        return Array.from(this.$items.values()).some((mE => mE === EE))
      }
      forEach(EE) {
        this.$items.forEach(((mE, XE, uE) => EE(mE, XE, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[eE].pause()
      }
      resumeTracking() {
        this[eE].resume()
      }
      untracked(EE) {
        return this[eE].untracked(EE)
      }
      get isTrackingPaused() {
        return this[eE].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(EE, mE) {}
      getIndex(EE) {
        return EE
      } [cE](EE) {
        return this.$items.get(EE)
      } [LE](EE) {
        this.$items.delete(EE)
      } [ME](EE, mE, XE) {
        let uE = null;
        if (this.$items.forEach(((OE, pE) => {
            EE.has(pE) ? XE(OE) : ((uE ??= []).push(pE), mE(OE, pE))
          })), null !== uE)
          for (let OE = 0; OE < uE.length; OE++) this[LE](uE[OE])
      } [oE]() {
        for (const EE in this.deletedItems) delete this.deletedItems[EE]
      }
      _dropView(EE) {
        Bm(this, EE)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const EE = [];
        return this.forEach(((mE, XE) => {
          EE.push("function" === typeof mE.toJSON ? mE.toJSON() : mE)
        })), EE
      }
      clone(EE) {
        let mE;
        return EE ? mE = Object.assign(new lu, this) : (mE = new lu, this.forEach((EE => {
          EE[eE] ? mE.add(EE.clone()) : mE.add(EE)
        }))), mE
      }
    }
    bm("collection", {
      constructor: lu
    });
    class Uu {
      [eE];
      [UE];
      [AE];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(EE) {
        (this._stream ??= jm()).maxPerTick = EE
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(EE) {
        (this._stream ??= jm()).priority = EE
      }
      static[qE] = WX;
      static[CE] = dX;
      static COLLECTION_KIND = VX;
      static[IE](EE, mE, XE) {
        return !XE || "string" === typeof EE[AE] || XE.isVisible((EE[cE](mE) ?? EE.deletedItems[mE])[eE])
      }
      static is(EE) {
        return void 0 !== EE.set
      }
      constructor(EE) {
        Object.defineProperty(this, eE, {
          value: new sX(this),
          enumerable: !1,
          writable: !0
        }), this[AE] = void 0, EE && EE.forEach((EE => this.add(EE)))
      }
      static initializeForDecoder() {
        const EE = Object.create(Uu.prototype);
        return EE.$items = new Map, EE.deletedItems = {}, EE.$refId = 0, EE[AE] = void 0, BX(EE), EE
      }
      add(EE) {
        if (this.has(EE)) return !1;
        const mE = this.$refId++,
          XE = this[eE];
        return this.$items.set(mE, EE), XE.isStreamCollection ? void 0 !== XE.root && Qm(this, XE.root, mE) : XE.change(mE, OE.ADD), void 0 !== EE[eE] && EE[eE].setParent(this, XE.root, mE), mE
      }
      entries() {
        return this.$items.entries()
      }
      delete(EE) {
        const mE = this.$items.entries();
        let XE, uE;
        for (;
          (uE = mE.next()) && !uE.done;)
          if (EE === uE.value[1]) {
            XE = uE.value[0];
            break
          } if (void 0 === XE) return !1;
        const OE = this[eE];
        if (OE.isStreamCollection) {
          const EE = OE.root,
            mE = this.$items.get(XE);
          return void 0 !== EE && Sm(this, EE, this[UE], XE), void 0 !== mE?.[eE] && EE?.remove(mE[eE]), this.deletedItems[XE] = mE, this.$items.delete(XE)
        }
        return this.deletedItems[XE] = OE.delete(XE), this.$items.delete(XE)
      }
      clear() {
        const EE = this[eE];
        EE.discard(), this.$items.clear(), EE.operation(OE.CLEAR)
      } [JE]() {
        const EE = this[eE];
        if (EE.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed SetSchema (pooling not supported).");
        this.$items.forEach((EE => EE?.[JE]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, EE.recycle(), this[UE] = void 0
      }
      has(EE) {
        const mE = this.$items.values();
        let XE, uE = !1;
        for (;
          (XE = mE.next()) && !XE.done;)
          if (EE === XE.value) {
            uE = !0;
            break
          } return uE
      }
      forEach(EE) {
        this.$items.forEach(((mE, XE, uE) => EE(mE, XE, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[eE].pause()
      }
      resumeTracking() {
        this[eE].resume()
      }
      untracked(EE) {
        return this[eE].untracked(EE)
      }
      get isTrackingPaused() {
        return this[eE].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(EE, mE) {}
      getIndex(EE) {
        return EE
      } [cE](EE) {
        return this.$items.get(EE)
      } [LE](EE) {
        this.$items.delete(EE)
      } [ME](EE, mE, XE) {
        let uE = null;
        if (this.$items.forEach(((OE, pE) => {
            EE.has(pE) ? XE(OE) : ((uE ??= []).push(pE), mE(OE, pE))
          })), null !== uE)
          for (let OE = 0; OE < uE.length; OE++) this[LE](uE[OE])
      } [oE]() {
        for (const EE in this.deletedItems) delete this.deletedItems[EE]
      }
      _dropView(EE) {
        Bm(this, EE)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const EE = [];
        return this.forEach(((mE, XE) => {
          EE.push("function" === typeof mE.toJSON ? mE.toJSON() : mE)
        })), EE
      }
      clone(EE) {
        let mE;
        return EE ? mE = Object.assign(new Uu, this) : (mE = new Uu, this.forEach((EE => {
          EE[eE] ? mE.add(EE.clone()) : mE.add(EE)
        }))), mE
      }
    }
    bm("set", {
      constructor: Uu
    });
    class Du {
      [eE];
      [UE];
      [AE];
      $items = new Map;
      $nextPosition = 0;
      _itemIndex = new Map;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(EE) {
        (this._stream ??= jm()).maxPerTick = EE
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(EE) {
        (this._stream ??= jm()).priority = EE
      }
      static $isStream = !0;
      static[qE] = WX;
      static[CE] = dX;
      static COLLECTION_KIND = kX;
      static[IE](EE, mE, XE) {
        if (!XE) return !0;
        const uE = EE[cE](mE);
        return void 0 !== uE && XE.isVisible(uE[eE])
      }
      static is(EE) {
        return EE && void 0 !== EE.stream
      }
      constructor() {
        Object.defineProperty(this, eE, {
          value: new sX(this),
          enumerable: !1,
          writable: !0
        }), this[AE] = void 0
      }
      static initializeForDecoder() {
        const EE = Object.create(Du.prototype);
        return EE.$items = new Map, EE.$nextPosition = 0, EE._itemIndex = new Map, EE[AE] = void 0, BX(EE), EE
      }
      add(EE) {
        if (this._itemIndex.has(EE)) return -1;
        const mE = this.$nextPosition++;
        this.$items.set(mE, EE), this._itemIndex.set(EE, mE);
        const XE = this[eE].root;
        return void 0 !== EE[eE] && EE[eE].setParent(this, XE, mE), void 0 !== XE && Qm(this, XE, mE), mE
      }
      remove(EE) {
        const mE = this._itemIndex.get(EE);
        if (void 0 === mE) return !1;
        this._itemIndex.delete(EE), this.$items.delete(mE);
        const XE = this[eE].root;
        return void 0 !== XE && (Sm(this, XE, this[UE], mE), void 0 !== EE[eE] && XE.remove(EE[eE])), !0
      }
      has(EE) {
        return this._itemIndex.has(EE)
      }
      clear() {
        const EE = this[eE].root;
        if (void 0 !== EE) {
          ! function(EE, mE, XE) {
            const uE = EE._stream;
            if (void 0 !== uE) {
              uE.broadcastPending.clear();
              for (const EE of uE.sentBroadcast) uE.broadcastDeletes.add(EE);
              uE.sentBroadcast.clear(), mE.forEachActiveView((EE => {
                uE.pendingByView.get(EE.id)?.clear();
                const mE = uE.sentByView.get(EE.id);
                if (void 0 !== mE && mE.size > 0) {
                  let uE = EE.changes.get(XE);
                  void 0 === uE && (uE = new Map, EE.changes.set(XE, uE));
                  for (const EE of mE) uE.set(EE, OE.DELETE);
                  mE.clear()
                }
              }))
            }
          }(this, EE, this[UE]);
          for (const mE of this.$items.values()) void 0 !== mE[eE] && EE.remove(mE[eE])
        }
        this.$items.clear(), this._itemIndex.clear()
      }
      forEach(EE) {
        for (const [mE, XE] of this.$items) EE(XE, mE, this)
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
      setIndex(EE, mE) {}
      getIndex(EE) {
        return EE
      } [cE](EE) {
        return this.$items.get(EE)
      } [LE](EE) {
        const mE = this.$items.get(EE);
        void 0 !== mE && (this._itemIndex.delete(mE), this.$items.delete(EE))
      } [ME]() {} [oE]() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const EE = [];
        return this.forEach((mE => {
          EE.push("function" === typeof mE?.toJSON ? mE.toJSON() : mE)
        })), EE
      }
      clone(EE) {
        if (EE) {
          return Object.assign(new Du, this)
        }
        const mE = new Du;
        return mE.maxPerTick = this.maxPerTick, this.forEach((EE => {
          mE.add("function" === typeof EE?.clone ? EE.clone() : EE)
        })), mE
      }
      _dropView(EE) {
        Bm(this, EE)
      }
      _unregister() {}
    }
    bm("stream", {
      constructor: Du
    });
    class qu {
      [bE] = !0;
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
      constructor(EE) {
        this._type = EE
      }
      default (EE) {
        return this._default = EE, this._hasDefault = !0, this
      }
      view(EE) {
        return this._view = EE ?? -1, this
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
        const EE = this._type;
        if (EE && "object" === typeof EE && void 0 !== EE.array) throw new Error(hm);
        return this._stream = !0, this
      }
      priority(EE) {
        return this._streamPriority = EE, this
      }
      deprecated() {
        let EE = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._deprecated = !0, this._deprecatedThrows = EE, this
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

    function Cu(EE) {
      return null != EE && !0 === EE[bE]
    }

    function Iu(EE) {
      return () => new qu(EE)
    }

    function cu(EE) {
      if (Cu(EE)) {
        const mE = EE._type;
        throw new Error(`t.array/map/set/collection(): a t.* builder is not a valid element type \u2014 ${"string"===typeof mE?`use the type name instead: t.array("${mE}")`:'collections accept a Schema class or a primitive type name ("string", "number", \u2026)'}.`)
      }
      return EE
    }

    function Lu(EE) {
      return new qu({
        quantized: Km(EE)
      })
    }
    const Mu = Object.freeze({
        string: Iu("string"),
        number: Iu("number"),
        boolean: Iu("boolean"),
        int8: Iu("int8"),
        uint8: Iu("uint8"),
        int16: Iu("int16"),
        uint16: Iu("uint16"),
        int32: Iu("int32"),
        uint32: Iu("uint32"),
        int64: Iu("int64"),
        uint64: Iu("uint64"),
        float32: Iu("float32"),
        float64: Iu("float64"),
        bigint64: Iu("bigint64"),
        biguint64: Iu("biguint64"),
        ref: EE => new qu(EE),
        array: EE => new qu({
          array: cu(EE)
        }),
        map: EE => new qu({
          map: cu(EE)
        }),
        set: EE => new qu({
          set: cu(EE)
        }),
        collection: EE => new qu({
          collection: cu(EE)
        }),
        stream: EE => {
          const mE = new qu({
            stream: cu(EE)
          });
          return mE._stream = !0, mE
        },
        quantized: Lu,
        angle: EE => Lu({
          min: 0,
          max: 2 * Math.PI,
          mode: "wrap",
          bits: EE?.bits ?? 16
        })
      }),
      eu = -1;

    function Au(EE) {
      return Fm.register(EE), EE
    }

    function Pu() {
      let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : eu;
      return function(mE, XE) {
        const uE = rm.initialize(mE.constructor);
        rm.setTag(uE, XE, EE)
      }
    }

    function ou(EE, mE) {
      const XE = rm.initialize(EE.constructor);
      rm.setUnreliable(XE, mE)
    }

    function Ju(EE, mE) {
      const XE = rm.initialize(EE.constructor);
      rm.setPatchOnly(XE, mE)
    }

    function Tu(EE, mE) {
      const XE = rm.initialize(EE.constructor);
      rm.setFullStateOnly(XE, mE)
    }

    function yu(EE, mE) {
      return function(XE, uE) {
        const OE = XE.constructor;
        if (!EE) throw new Error(`${OE.name}: @type() reference provided for "${uE}" is undefined. Make sure you don't have any circular dependencies.`);
        EE = Gm(EE, `${OE.name}.${uE}`), Fm.register(OE);
        const pE = Object.getPrototypeOf(OE)[Symbol.metadata],
          lE = rm.initialize(OE);
        let UE = lE[uE];
        if (void 0 !== lE[UE]) {
          if (lE[UE].deprecated) return;
          if (void 0 !== lE[UE].type) {
            const EE = new Error(`@colyseus/schema: Duplicate '${uE}' definition on '${OE.name}'.\nCheck @type() annotation`);
            throw new Error(`${EE.message} ${EE.stack.split("\n")[4].trim()}`)
          }
        } else UE = lE[zE] ?? (pE && pE[zE]) ?? -1, UE++;
        if (mE && mE.manual) rm.addField(lE, UE, uE, EE, {
          enumerable: !0,
          configurable: !0,
          writable: !0
        });
        else {
          const {
            complexTypeKlass: mE,
            childType: XE
          } = wm(EE);
          rm.addField(lE, UE, uE, EE, Hu(uE, UE, XE, mE))
        }
        lE[HE][uE] && Object.defineProperty(XE, uE, lE[HE][uE]), ("string" === typeof EE || gm(EE)) && (lE[jE] || Object.defineProperty(lE, jE, {
          value: [],
          enumerable: !1,
          configurable: !0,
          writable: !0
        }), lE[jE][UE] = "string" === typeof EE ? mm[EE] : Nm(EE.quantized))
      }
    }
    const bu = {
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

    function Hu(EE, mE, XE, uE) {
      let pE;
      return pE = uE ? function(EE, mE, XE, uE) {
        const pE = uE.constructor === uu,
          lE = uE.constructor === pu;
        return function(EE) {
          const uE = this[yE],
            UE = uE[mE];
          if (EE !== UE) {
            if (void 0 !== EE && null !== EE) {
              if (!pE || EE instanceof uu)
                if (!lE || EE instanceof pu) EE[AE] = XE;
                else {
                  const mE = new pu;
                  if (mE[AE] = XE, EE instanceof Map) EE.forEach(((EE, XE) => mE.set(XE, EE)));
                  else
                    for (const XE in EE) mE.set(XE, EE[XE]);
                  EE = mE
                }
              else {
                const mE = new uu;
                mE[AE] = XE, mE.push(...EE), EE = mE
              }
              const uE = this[eE],
                qE = this.constructor;
              void 0 !== UE && null !== UE && UE[eE] ? (uE.root?.remove(UE[eE]), qE[DE](uE, mE, OE.DELETE_AND_ADD)) : qE[DE](uE, mE, OE.ADD), EE[eE]?.setParent(this, uE.root, mE)
            } else void 0 !== UE && null !== UE && this[eE].delete(mE);
            uE[mE] = EE
          }
        }
      }(0, mE, XE, uE) : "string" === typeof XE ? function(EE, mE, XE) {
        const uE = bu[XE],
          pE = "string" === XE,
          lE = "boolean" === XE;
        return function(XE) {
          const UE = this[yE],
            qE = UE[mE];
          if (XE !== qE) {
            if (void 0 !== XE && null !== XE) {
              if (!lE && void 0 !== uE && typeof XE !== uE && (!pE || null !== XE)) {
                const mE = XE && XE.constructor ? ` (${XE.constructor.name})` : "";
                throw new tX(`a '${uE}' was expected, but '${JSON.stringify(XE)}'${mE} was provided in ${this.constructor.name}#${EE}`)
              }
              this.constructor[DE](this[eE], mE, OE.ADD)
            } else void 0 !== qE && null !== qE && this[eE].delete(mE);
            UE[mE] = XE
          }
        }
      }(EE, mE, XE) : gm(XE) ? function(EE, mE, XE) {
        return function(uE) {
          const pE = this[yE],
            lE = pE[mE];
          if (void 0 !== uE && null !== uE) {
            if ("number" !== typeof uE) throw new tX(`a 'number' was expected, but '${JSON.stringify(uE)}' was provided in ${this.constructor.name}#${EE}`);
            if ((uE = xm(XE, Wm(XE, uE))) === lE) return;
            this.constructor[DE](this[eE], mE, OE.ADD)
          } else {
            if (uE === lE) return;
            void 0 !== lE && null !== lE && this[eE].delete(mE)
          }
          pE[mE] = uE
        }
      }(EE, mE, XE.quantized) : function(EE, mE, XE) {
        return function(uE) {
          const pE = this[yE],
            lE = pE[mE];
          if (uE !== lE) {
            if (void 0 !== uE && null !== uE) {
              Eu(uE, XE, this, EE);
              const pE = this[eE],
                UE = this.constructor;
              void 0 !== lE && null !== lE && lE[eE] ? (pE.root?.remove(lE[eE]), UE[DE](pE, mE, OE.DELETE_AND_ADD)) : UE[DE](pE, mE, OE.ADD), uE[eE]?.setParent(this, pE.root, mE)
            } else void 0 !== lE && null !== lE && this[eE].delete(mE);
            pE[mE] = uE
          }
        }
      }(EE, mE, XE), {
        get: function() {
          return this[yE][mE]
        },
        set: pE,
        enumerable: !0,
        configurable: !0
      }
    }

    function hu() {
      let EE = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return function(mE, XE) {
        const uE = rm.initialize(mE.constructor);
        rm.setDeprecated(uE, XE), EE && (uE[HE] ??= {}, uE[HE][XE] = {
          get: function() {
            throw new Error(`${XE} is deprecated.`)
          },
          set: function(EE) {},
          enumerable: !1,
          configurable: !0
        }, Object.defineProperty(mE, XE, uE[HE][XE]))
      }
    }
    let ju = !1;

    function zu(EE, mE, XE) {
      ju || (ju = !0, console.warn("@colyseus/schema: defineTypes() is deprecated and will be removed in a future release. Use schema() with t.* field builders instead \u2192 https://docs.colyseus.io/state/schema"));
      for (let uE in mE) yu(mE[uE], XE)(EE.prototype, uE);
      return EE
    }

    function Qu(EE, mE) {
      let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : iu;
      if (null == EE || "object" !== typeof EE) throw new Error(`schema(): first argument must be a fields object (got ${typeof EE}).`);
      const uE = {},
        OE = {},
        pE = {},
        lE = {},
        UE = (EE, mE) => {
          if (mE.hasDefault)((EE, mE) => {
            "function" === typeof mE ? lE[EE] = mE : mE && "function" === typeof mE.clone ? lE[EE] = () => mE.clone() : pE[EE] = mE
          })(EE, mE.default);
          else if (!mE.optional) {
            const XE = function(EE) {
              if (EE && "object" === typeof EE) {
                if (void 0 !== EE.array) return () => new uu;
                if (void 0 !== EE.map) return () => new pu;
                if (void 0 !== EE.set) return () => new Uu;
                if (void 0 !== EE.collection) return () => new lu;
                if (void 0 !== EE.stream) return () => new Du
              } else if ("function" === typeof EE && iu.is(EE) && (!EE.prototype.initialize || 0 === EE.prototype.initialize.length)) return () => new EE
            }(mE.type);
            XE && (lE[EE] = XE)
          }
        },
        DE = {},
        qE = [],
        CE = [],
        IE = {},
        cE = [],
        LE = [],
        ME = {},
        eE = [];
      for (const yE in EE) {
        const XE = EE[yE],
          pE = `schema(${mE?`'${mE}'`:""}): field '${yE}'`;
        if (Cu(XE)) {
          const EE = XE.toDefinition();
          if (EE.noSync) {
            if (void 0 !== EE.view || EE.unreliable || EE.patchOnly || EE.fullStateOnly || EE.stream) throw new Error(`${pE} uses .noSync() together with a sync-only modifier (.view/.unreliable/.patchOnly/.fullStateOnly/.stream). A local-only field cannot be synchronized.`);
            UE(yE, EE);
            continue
          }
          if (EE.patchOnly && EE.fullStateOnly) throw new Error(`${pE} uses .patchOnly() together with .fullStateOnly(). Those are the only two delivery channels, so the field would never reach a client \u2014 use .noSync() if that is intended.`);
          const mE = Gm(EE.type, pE);
          if ("function" === typeof mE && !iu.is(mE)) throw new Error(`${pE} is a synced ref to non-Schema class '${mE.name||"(anonymous)"}' \u2014 use .noSync(), or Metadata.setFields().`);
          uE[yE] = mE, void 0 !== EE.view && (DE[yE] = EE.view), EE.unreliable && qE.push(yE), EE.patchOnly && CE.push(yE), EE.deprecated && (IE[yE] = EE.deprecatedThrows), EE.fullStateOnly && cE.push(yE), EE.stream && LE.push(yE), void 0 !== EE.streamPriority && (ME[yE] = EE.streamPriority), EE.optional && eE.push(yE), UE(yE, EE)
        } else {
          if ("function" !== typeof XE) throw new Error(`${pE} must be a t.* builder, Schema subclass, or method (got ${typeof XE}).`);
          iu.is(XE) ? (uE[yE] = XE, XE.prototype.initialize && 0 !== XE.prototype.initialize.length || (lE[yE] = () => new XE)) : OE[yE] = XE
        }
      }
      const AE = EE => {
          for (const mE in pE) EE[mE] = pE[mE];
          for (const mE in lE) EE[mE] = lE[mE]()
        },
        PE = () => {
          const EE = {};
          return AE(EE), EE
        },
        oE = "function" === typeof OE.initialize,
        JE = OE.initialize ?? XE._initialize,
        TE = class extends XE {
          constructor() {
            for (var EE = arguments.length, mE = new Array(EE), XE = 0; XE < EE; XE++) mE[XE] = arguments[XE];
            const OE = mE[0];
            void 0 === OE ? (super(), AE(this)) : super(Object.assign(PE(), oE ? (EE => {
              const mE = Object.keys(uE),
                XE = {};
              for (const uE in EE) mE.includes(uE) || (XE[uE] = EE[uE]);
              return XE
            })(OE) : OE)), JE && new.target === TE && JE.apply(this, mE)
          }
        };
      mE && Object.defineProperty(TE, "name", {
        value: mE
      }), rm.setFields(TE, uE), TE._getDefaultValues = PE, TE._initialize = JE, Object.assign(TE.prototype, OE);
      for (const yE in DE) Pu(DE[yE])(TE.prototype, yE);
      for (const yE of qE) ou(TE.prototype, yE);
      for (const yE of CE) Ju(TE.prototype, yE);
      for (const yE in IE) hu(IE[yE])(TE.prototype, yE);
      if (cE.length > 0 || LE.length > 0) {
        const EE = TE[Symbol.metadata];
        for (const mE of cE) rm.setFullStateOnly(EE, mE);
        for (const mE of LE) rm.setStream(EE, mE);
        for (const mE in ME) rm.setStreamPriority(EE, mE, ME[mE])
      }
      if (eE.length > 0) {
        const EE = TE[Symbol.metadata];
        for (const mE of eE) EE[EE[mE]].optional = !0
      }
      return TE.extend = (EE, mE) => Qu(EE, mE, TE), TE
    }

    function Su(EE) {
      const mE = EE[eE].root,
        XE = {
          ops: {},
          refs: []
        };
      let uE = mE.changes.next;
      for (; uE;) {
        const EE = uE.changeTree;
        void 0 !== EE ? (XE.refs.push(`refId#${EE.ref[UE]}`), EE.forEach(((EE, mE) => {
          if (EE < 0 || !mE) return;
          const uE = OE[mE];
          XE.ops[uE] || (XE.ops[uE] = 0), XE.ops[uE]++
        })), uE = uE.next) : uE = uE.next
      }
      return XE
    }
    class iu {
      static[qE] = KX;
      static[CE] = ZX;
      [UE];
      [yE];
      static initialize(EE) {
        Object.defineProperty(EE, eE, {
          value: new sX(EE),
          enumerable: !1,
          writable: !0
        }), EE[yE] = []
      }
      static initializeForDecoder() {
        const EE = Object.create(this.prototype);
        return BX(EE), EE[yE] = [], EE
      }
      static reset(EE) {
        const mE = EE?.[eE];
        if (void 0 === mE || "function" !== typeof mE.recycle) throw new Error("@colyseus/schema: Schema.reset() requires a tracked (encoder-side) instance.");
        if (void 0 !== mE.extraParents) throw new Error(`@colyseus/schema: cannot reset a shared instance (${EE.constructor.name}) with multiple parents.`);
        EE[JE]()
      } [JE]() {
        const EE = this.constructor[Symbol.metadata],
          mE = EE?.[QE] ?? [],
          XE = this[yE];
        for (let uE = 0; uE < mE.length; uE++) {
          const EE = XE[mE[uE]];
          EE?.[JE]?.()
        }
        this[eE].recycle(), this[UE] = void 0
      }
      static is(EE) {
        const mE = EE[Symbol.metadata];
        return "object" === typeof mE && null !== mE
      }
      static isSchema(EE) {
        return "function" === typeof EE?.assign
      }
      static[DE](EE, mE) {
        let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : OE.ADD;
        EE.change(mE, XE)
      }
      static[IE](EE, mE, XE) {
        const uE = EE.constructor[Symbol.metadata],
          OE = uE[mE]?.tag;
        return void 0 === XE ? void 0 === OE : void 0 === OE || (OE === eu ? XE.isChangeTreeVisible(EE[eE]) : XE.hasTagOnTree(EE[eE], OE))
      }
      constructor(EE) {
        iu.initialize(this), EE && iu.assignProps(this, EE)
      }
      assign(EE) {
        return iu.assignProps(this, EE), this
      }
      static assignProps(EE, mE) {
        const XE = EE.constructor[Symbol.metadata];
        if (XE && void 0 !== XE[zE])
          for (let OE = 0; OE <= XE[zE]; OE++) {
            const uE = XE[OE];
            if (!uE) continue;
            const pE = mE[uE.name];
            void 0 !== pE && (EE[uE.name] = pE)
          }
        const uE = Object.keys(mE);
        for (let OE = 0; OE < uE.length; OE++) {
          const pE = uE[OE];
          XE && void 0 !== XE[pE] || (EE[pE] = mE[pE])
        }
      }
      restore(EE) {
        const mE = this.constructor[Symbol.metadata];
        for (const XE in mE) {
          const uE = mE[XE],
            OE = uE.name,
            pE = uE.type,
            lE = EE[OE];
          if (void 0 !== lE && null !== lE)
            if ("string" === typeof pE) this[OE] = lE;
            else if (iu.is(pE)) {
            const EE = new pE;
            EE.restore(lE), this[OE] = EE
          } else if ("object" === typeof pE) {
            const EE = Object.keys(pE)[0],
              mE = pE[EE];
            if ("map" === EE) {
              const EE = this[OE];
              for (const XE in lE)
                if (iu.is(mE)) {
                  const uE = new mE;
                  uE.restore(lE[XE]), EE.set(XE, uE)
                } else EE.set(XE, lE[XE])
            } else if ("array" === EE) {
              const EE = this[OE];
              for (let XE = 0; XE < lE.length; XE++)
                if (iu.is(mE)) {
                  const uE = new mE;
                  uE.restore(lE[XE]), EE.push(uE)
                } else EE.push(lE[XE])
            }
          }
        }
        return this
      }
      setDirty(EE, mE) {
        const XE = this.constructor[Symbol.metadata];
        this[eE].change(XE[XE[EE]].index, mE)
      }
      pauseTracking() {
        this[eE].pause()
      }
      resumeTracking() {
        this[eE].resume()
      }
      untracked(EE) {
        return this[eE].untracked(EE)
      }
      get isTrackingPaused() {
        return this[eE].paused
      }
      clone() {
        const EE = Object.create(this.constructor.prototype);
        iu.initialize(EE);
        const mE = this.constructor[Symbol.metadata];
        for (const XE in mE) {
          const uE = mE[XE].name;
          "object" === typeof this[uE] && "function" === typeof this[uE]?.clone ? EE[uE] = this[uE].clone() : EE[uE] = this[uE]
        }
        return EE
      }
      toJSON() {
        const EE = {},
          mE = this.constructor[Symbol.metadata];
        for (const XE in mE) {
          const uE = mE[XE],
            OE = uE.name;
          uE.deprecated || null === this[OE] || "undefined" === typeof this[OE] || (EE[OE] = "function" === typeof this[OE].toJSON ? this[OE].toJSON() : this[OE])
        }
        return EE
      }
      discardAllChanges() {
        this[eE].discardAll()
      } [cE](EE) {
        return this[this.constructor[Symbol.metadata][EE].name]
      } [LE](EE) {
        this[this.constructor[Symbol.metadata][EE].name] = void 0
      }
      static debugRefIds(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          uE = arguments.length > 3 ? arguments[3] : void 0,
          OE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        const pE = mE ? ` - ${JSON.stringify(EE.toJSON())}` : "",
          lE = EE[eE],
          DE = EE[UE],
          qE = uE ? uE.root.refCount[DE] : lE.refCount,
          CE = qE > 1 ? ` [\xd7${qE}]` : "";
        let IE = `${function(EE){return new Array(EE).fill(0).map(((mE,XE)=>XE===EE-1?"\u2514\u2500 ":"   ")).join("")}(XE)}${OE}${EE.constructor.name} (refId: ${DE})${CE}${pE}\n`;
        return lE.forEachChild(((OE, pE) => {
          let lE = pE;
          "number" === typeof pE && EE.$indexes && (lE = EE.$indexes.get(pE) ?? pE);
          const UE = void 0 !== EE.forEach && void 0 !== lE ? `["${lE}"]: ` : "";
          IE += this.debugRefIds(OE.ref, mE, XE + 1, uE, UE)
        })), IE
      }
      static debugRefIdEncodingOrder(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "allChanges";
        const XE = [],
          uE = EE[eE];
        if ("changes" === mE) {
          let EE = uE.root.changes?.next;
          for (; EE;) EE.changeTree && XE.push(EE.changeTree.ref[UE]), EE = EE.next;
          return XE
        }
        const OE = "allFilteredChanges" === mE,
          pE = new Set,
          lE = EE => {
            pE.has(EE) || (pE.add(EE), EE.isFiltered === OE && XE.push(EE.ref[UE]), EE.forEachChild(((EE, mE) => lE(EE))))
          };
        return lE(uE), XE
      }
      static debugRefIdsFromDecoder(EE) {
        return this.debugRefIds(EE.state, !1, 0, EE)
      }
      static debugChanges(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const XE = EE[eE],
          uE = mE ? "allChanges" : "changes";
        let pE = `${EE.constructor.name} (${EE[UE]}) -> .${uE}:\n`;
        return mE ? XE.forEachLive((EE => {
          pE += `- [${EE}]: ADD (${JSON.stringify(XE.getValue(Number(EE),!0))})\n`
        })) : XE.forEach(((EE, mE) => {
          EE < 0 || !mE || (pE += `- [${EE}]: ${OE[mE]} (${JSON.stringify(XE.getValue(Number(EE),!1))})\n`)
        })), pE
      }
    }
    pE(iu);
    const su = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class Ru {
      types;
      nextUniqueId = 0;
      changeTrees = {};
      get refCount() {
        const EE = {};
        for (const mE in this.changeTrees) EE[mE] = this.changeTrees[mE].refCount;
        return EE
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
      enqueueFilterRefresh(EE) {
        this.types.hasFilters && (EE.flags & SX || (EE.flags |= SX, this.pendingFilterRefresh.push(EE)))
      }
      _nodePool = [];
      _nextViewId = 0;
      _freeViewIds = [];
      acquireViewId() {
        return this._freeViewIds.length > 0 ? this._freeViewIds.pop() : this._nextViewId++
      }
      releaseViewId(EE) {
        this._freeViewIds.push(EE)
      }
      activeViews = new Map;
      streamTrees = new Set;
      registerView(EE) {
        this.activeViews.set(EE.id, new WeakRef(EE))
      }
      unregisterView(EE) {
        this.activeViews.delete(EE.id);
        const mE = EE.id;
        for (const XE of this.streamTrees) XE._dropView(mE)
      }
      forEachActiveView(EE) {
        for (const [mE, XE] of this.activeViews) {
          const uE = XE.deref();
          if (void 0 !== uE) EE(uE);
          else {
            this.activeViews.delete(mE);
            for (const EE of this.streamTrees) EE._dropView(mE)
          }
        }
      }
      registerStream(EE) {
        this.streamTrees.add(EE)
      }
      unregisterStream(EE) {
        this.streamTrees.delete(EE)
      }
      constructor(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.types = EE, this.nextUniqueId = mE
      }
      add(EE) {
        const mE = EE.ref;
        void 0 === mE[UE] && (su.value = this.nextUniqueId++, Object.defineProperty(mE, UE, su));
        const XE = mE[UE],
          uE = void 0 === this.changeTrees[XE];
        uE && (this.changeTrees[XE] = EE), EE.needsRestage && (EE.needsRestage = !1, EE.forEachLiveWithCtx(EE, uX));
        const OE = uE ? 0 : EE.refCount;
        return EE.refCount = OE + 1, OE > 0 && this.enqueueFilterRefresh(EE), uE
      }
      remove(EE) {
        const mE = EE.refCount - 1;
        if (mE <= 0) {
          if (EE.root = void 0, delete this.changeTrees[EE.ref[UE]], EE.isStreamCollection) {
            const mE = EE.ref;
            mE._unregister?.(), this.unregisterStream(mE)
          }
          this.removeFromQueue(EE), this.removeFromUnreliableQueue(EE), EE.refCount = 0, EE.needsRestage = !0, EE.forEachChild(((mE, XE) => {
            mE.removeParent(EE.ref) && (void 0 === mE.parentRef || mE.refCount > 0 ? this.remove(mE) : this.moveNextToParent(mE))
          }))
        } else EE.refCount = mE, this.enqueueFilterRefresh(EE), this.recursivelyMoveNextToParent(EE);
        return mE
      }
      recursivelyMoveNextToParent(EE) {
        this.moveNextToParent(EE), EE.forEachChild(((EE, mE) => this.recursivelyMoveNextToParent(EE)))
      }
      moveNextToParent(EE) {
        EE.changesNode && this._moveNextToParentInList(this.changes, EE, EE.changesNode, "changesNode"), EE.unreliableChangesNode && this._moveNextToParentInList(this.unreliableChanges, EE, EE.unreliableChangesNode, "unreliableChangesNode")
      }
      _moveNextToParentInList(EE, mE, XE, uE) {
        const OE = mE.parent;
        if (!OE || !OE[eE]) return;
        const pE = OE[eE][uE];
        pE && pE !== XE && (XE.position > pE.position || (XE.prev ? XE.prev.next = XE.next : EE.next = XE.next, XE.next ? XE.next.prev = XE.prev : EE.tail = XE.prev, XE.prev = EE.tail, XE.next = void 0, EE.tail.next = XE, EE.tail = XE, XE.position = EE.nextPosition++))
      }
      enqueueChangeTree(EE) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EE.changesNode) || (EE.changesNode = this._appendToList(this.changes, EE))
      }
      enqueueUnreliable(EE) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EE.unreliableChangesNode) || (EE.unreliableChangesNode = this._appendToList(this.unreliableChanges, EE))
      }
      _appendToList(EE, mE) {
        const XE = this._nodePool;
        let uE;
        return XE.length > 0 ? (uE = XE.pop(), uE.changeTree = mE, uE.next = void 0, uE.prev = void 0) : uE = {
          changeTree: mE,
          next: void 0,
          prev: void 0,
          position: 0
        }, EE.next ? (uE.prev = EE.tail, EE.tail.next = uE, EE.tail = uE) : (EE.nextPosition = 0, EE.next = uE, EE.tail = uE), uE.position = EE.nextPosition++, uE
      }
      releaseNode(EE) {
        EE.changeTree = void 0, EE.prev = void 0, EE.next = void 0, this._nodePool.push(EE)
      }
      removeFromQueue(EE) {
        return this._removeNode(this.changes, EE, EE.changesNode, "changesNode")
      }
      removeFromUnreliableQueue(EE) {
        return this._removeNode(this.unreliableChanges, EE, EE.unreliableChangesNode, "unreliableChangesNode")
      }
      _removeNode(EE, mE, XE, uE) {
        return !(!XE || XE.changeTree !== mE) && (XE.prev ? XE.prev.next = XE.next : EE.next = XE.next, XE.next ? XE.next.prev = XE.prev : EE.tail = XE.prev, mE[uE] = void 0, this.releaseNode(XE), !0)
      }
    }

    function Bu(EE, mE) {
      if (-1 === mE || mE >= EE.length) return !1;
      const XE = EE.length - 1;
      for (let uE = mE; uE < XE; uE++) EE[uE] = EE[uE + 1];
      return EE.length = XE, !0
    }

    function fu(EE, mE, XE) {
      const uE = ~XE,
        OE = EE.changeTrees;
      for (const pE in OE) {
        const EE = OE[pE],
          XE = EE.visibleViews;
        void 0 !== XE && mE < XE.length && (XE[mE] &= uE);
        const lE = EE.subscribedViews;
        void 0 !== lE && mE < lE.length && (lE[mE] &= uE);
        const UE = EE.tagViews;
        void 0 !== UE && UE.forEach((EE => {
          mE < EE.length && (EE[mE] &= uE)
        }))
      }
    }
    const Ku = new FinalizationRegistry((EE => {
      let {
        root: mE,
        id: XE,
        slot: uE,
        bit: OE
      } = EE;
      fu(mE, uE, OE), mE.activeViews.delete(XE);
      for (const pE of mE.streamTrees) pE._dropView(XE);
      mE.releaseViewId(XE)
    }));

    function gu(EE) {
      if (void 0 === EE) return "undefined";
      if (null === EE) return "null";
      const mE = typeof EE;
      return "string" === mE ? JSON.stringify(EE.length > 30 ? `${EE.slice(0,30)}\u2026` : EE) : "object" !== mE && "function" !== mE ? `${mE} ${String(EE)}` : Array.isArray(EE) ? `Array(${EE.length})` : EE.constructor?.name ?? "Object"
    }
    class Wu {
      iterable;
      items;
      id = -1;
      _root;
      _slot = 0;
      _bit = 0;
      changes = new Map;
      constructor() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.iterable = EE, EE && (this.items = [])
      }
      _bindRoot(EE) {
        void 0 === this._root && (this._root = EE, this.id = EE.acquireViewId(), this._slot = this.id >> 5, this._bit = 1 << (31 & this.id), EE.registerView(this), Ku.register(this, {
          root: EE,
          id: this.id,
          slot: this._slot,
          bit: this._bit
        }, this))
      }
      dispose() {
        void 0 !== this._root && (this._root.unregisterView(this), fu(this._root, this._slot, this._bit), this._root.releaseViewId(this.id), Ku.unregister(this), this._root = void 0, this.id = -1)
      }
      isVisible(EE) {
        const mE = EE.visibleViews,
          XE = this._slot;
        return void 0 !== mE && XE < mE.length && 0 !== (mE[XE] & this._bit)
      }
      markVisible(EE) {
        const mE = this._slot;
        let XE = EE.visibleViews;
        for (void 0 === XE && (XE = EE.visibleViews = []); XE.length <= mE;) XE.push(0);
        XE[mE] |= this._bit
      }
      unmarkVisible(EE) {
        const mE = EE.visibleViews;
        if (void 0 === mE) return;
        const XE = this._slot;
        XE < mE.length && (mE[XE] &= ~this._bit)
      }
      isSubscribed(EE) {
        const mE = EE.subscribedViews,
          XE = this._slot;
        return void 0 !== mE && XE < mE.length && 0 !== (mE[XE] & this._bit)
      }
      _setSubscribed(EE) {
        const mE = this._slot;
        let XE = EE.subscribedViews;
        for (void 0 === XE && (XE = EE.subscribedViews = []); XE.length <= mE;) XE.push(0);
        XE[mE] |= this._bit
      }
      _clearSubscribed(EE) {
        const mE = EE.subscribedViews;
        if (void 0 === mE) return;
        const XE = this._slot;
        XE < mE.length && (mE[XE] &= ~this._bit)
      }
      hasTagOnTree(EE, mE) {
        const XE = EE.tagViews;
        if (void 0 === XE) return !1;
        const uE = this._slot,
          OE = this._bit;
        for (let pE = mE; 0 !== pE; pE &= pE - 1) {
          const EE = XE.get(pE & -pE);
          if (void 0 !== EE && uE < EE.length && 0 !== (EE[uE] & OE)) return !0
        }
        return !1
      }
      addTag(EE, mE) {
        if (mE === eu) return;
        let XE = EE.tagViews;
        void 0 === XE && (XE = EE.tagViews = new Map);
        const uE = this._slot,
          OE = this._bit;
        for (let pE = mE; pE > 0; pE &= pE - 1) {
          const EE = pE & -pE;
          let mE = XE.get(EE);
          for (void 0 === mE && (mE = [], XE.set(EE, mE)); mE.length <= uE;) mE.push(0);
          mE[uE] |= OE
        }
      }
      removeTag(EE, mE) {
        if (mE === eu) return;
        const XE = EE.tagViews;
        if (void 0 === XE) return;
        const uE = this._slot,
          OE = ~this._bit;
        for (let pE = mE; pE > 0; pE &= pE - 1) {
          const EE = XE.get(pE & -pE);
          void 0 !== EE && uE < EE.length && (EE[uE] &= OE)
        }
      }
      removeAllTagsOnTree(EE) {
        const mE = EE.tagViews;
        if (void 0 === mE) return;
        const XE = this._slot,
          uE = ~this._bit;
        mE.forEach((EE => {
          XE < EE.length && (EE[XE] &= uE)
        }))
      }
      add(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : eu,
          XE = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        return this._add(EE, mE, XE, !1)
      }
      _addImmediate(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : eu;
        this._add(EE, mE, !0, !0)
      }
      _add(EE, mE, XE, uE) {
        const pE = EE?.[eE];
        if (!pE) return console.warn(`StateView#add(): expected a Schema instance or collection, received ${gu(EE)}`), !1;
        const lE = pE.parent;
        if (!lE && 0 !== EE[UE]) throw new Error(`Cannot add a detached instance to the StateView. Make sure to assign the "${pE.ref.constructor.name}" instance to the state before calling view.add()`);
        void 0 === this._root && void 0 !== pE.root && this._bindRoot(pE.root);
        const DE = lE?.[eE];
        if (!uE && DE?.isStreamCollection) return Rm(lE, this.id, pE.parentIndex), !0;
        const qE = EE.constructor[Symbol.metadata],
          CE = this.isVisible(pE);
        if (!this.iterable || !XE || CE && -1 !== this.items.indexOf(EE) || this.items.push(EE), this.markVisible(pE), XE && lE && this.addParentOf(pE, mE), !uE && pE.isStreamCollection) return !0;
        if (mE === eu && pE.isNew) return this._markSubtreeVisible(pE, mE), !1;
        let IE = this.changes.get(EE[UE]);
        void 0 === IE && (IE = new Map, this.changes.set(EE[UE], IE));
        let cE = !1;
        const LE = pE.encDescriptor.tags;
        if (pE.forEachChild(((EE, XE) => {
            const uE = LE[XE];
            if (void 0 !== uE) {
              if (!(uE === eu || mE !== eu && 0 !== (uE & mE))) return
            }
            this.add(EE.ref, mE, !1) && (cE = !0)
          })), mE !== eu) {
          this.addTag(pE, mE);
          const EE = qE?.[iE];
          if (void 0 !== EE)
            for (let XE = mE; XE > 0; XE &= XE - 1) EE[XE & -XE]?.forEach((EE => {
              pE.getChange(EE) !== OE.DELETE && IE.set(EE, OE.ADD)
            }))
        }
        if ((mE === eu || !CE) && (!pE.isNew || cE))
          if (pE.isArray && "string" !== typeof pE.refTarget[AE]) pE.refTarget.items.length > 0 && (IE.set(-1, OE.ADD), cE = !0);
          else {
            const EE = pE.encDescriptor.tags;
            pE.forEachLive((XE => {
              const uE = EE[XE];
              (void 0 === uE || uE === eu || mE !== eu && 0 !== (uE & mE)) && (IE.set(XE, OE.ADD), cE = !0)
            }))
          } return cE
      }
      _markSubtreeVisible(EE, mE) {
        const XE = EE.encDescriptor.tags;
        EE.forEachChild(((EE, uE) => {
          const OE = XE[uE];
          if (void 0 !== OE) {
            if (!(OE === eu || mE !== eu && 0 !== (OE & mE))) return
          }
          EE.isNew ? (this.markVisible(EE), this._markSubtreeVisible(EE, mE)) : this._add(EE.ref, mE, !1, !1)
        }))
      }
      addParentOf(EE, mE) {
        const XE = EE.parent[eE],
          uE = EE.parentIndex;
        this.isVisible(XE) || this.markVisible(XE);
        const pE = XE.parent?.[eE];
        if (pE && this.addParentOf(XE, mE), XE.hasFilteredFields && XE.getChange(uE) !== OE.DELETE) {
          let pE = this.changes.get(XE.ref[UE]);
          void 0 === pE && (pE = new Map, this.changes.set(XE.ref[UE], pE));
          const lE = XE.encDescriptor.tags[uE];
          void 0 !== lE && lE !== eu && 0 !== (lE & mE) && this.addTag(XE, mE), pE.set(XE.isArray ? EE : uE, OE.ADD)
        }
      }
      _touchAncestorsOf(EE) {
        let mE = EE.parent?.[eE];
        if (void 0 === mE) return;
        const XE = [];
        for (; void 0 !== mE;) {
          if (mE.hasFilteredFields) {
            const EE = mE.ref[UE];
            if (this.changes.has(EE)) break;
            XE.push(mE)
          }
          mE = mE.parent?.[eE]
        }
        for (let uE = XE.length - 1; uE >= 0; uE--) this.changes.set(XE[uE].ref[UE], new Map)
      }
      remove(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : eu,
          XE = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const uE = EE?.[eE];
        if (!uE) return console.warn(`StateView#remove(): expected a Schema instance or collection, received ${gu(EE)}`), this;
        const pE = uE.parent?.[eE];
        if (pE?.isStreamCollection) return this.unmarkVisible(uE), this.iterable && !XE && Bu(this.items, this.items.indexOf(EE)),
          function(EE, mE, XE, uE, pE) {
            const lE = EE._stream;
            if (void 0 === lE) return !1;
            const UE = lE.pendingByView.get(mE);
            if (UE?.has(uE)) return UE.delete(uE), !1;
            const DE = lE.sentByView.get(mE);
            if (DE?.has(uE)) {
              DE.delete(uE);
              let EE = pE.get(XE);
              return void 0 === EE && (EE = new Map, pE.set(XE, EE)), EE.set(uE, OE.DELETE), !0
            }
          }(uE.parent, this.id, uE.parent[UE], uE.parentIndex, this.changes), this._recursiveDeleteVisibleChangeTree(uE), this;
        if (uE.isStreamCollection) {
          this.unmarkVisible(uE), this.iterable && !XE && Bu(this.items, this.items.indexOf(EE));
          const mE = uE.ref,
            pE = mE._stream;
          if (void 0 !== pE) {
            pE.pendingByView.get(this.id)?.clear();
            const EE = pE.sentByView.get(this.id);
            if (void 0 !== EE && EE.size > 0) {
              const XE = mE[UE];
              let uE = this.changes.get(XE);
              void 0 === uE && (uE = new Map, this.changes.set(XE, uE));
              for (const mE of EE) uE.set(mE, OE.DELETE);
              EE.clear()
            }
          }
          return this
        }
        this.unmarkVisible(uE), this.iterable && !XE && Bu(this.items, this.items.indexOf(EE));
        const lE = uE.ref,
          DE = lE.constructor[Symbol.metadata],
          qE = lE[UE];
        this._touchAncestorsOf(uE);
        let CE = this.changes.get(qE);
        if (void 0 === CE && (CE = new Map, this.changes.set(qE, CE)), mE === eu) {
          const EE = uE.parent;
          if (EE && !rm.isValidInstance(EE) && uE.isFiltered) {
            const mE = pE.isArray ? uE : uE.parentIndex,
              XE = EE[UE];
            let lE = this.changes.get(XE);
            void 0 === lE ? (lE = new Map, this.changes.set(XE, lE)) : lE.get(mE) === OE.ADD && this._dropPendingEntries(uE), lE.set(mE, OE.DELETE), this._recursiveDeleteVisibleChangeTree(uE)
          } else DE?.[SE]?.forEach((EE => this._removeViewField(uE, CE, EE)))
        } else {
          const EE = DE?.[iE];
          if (void 0 !== EE)
            for (let XE = mE; XE > 0; XE &= XE - 1) EE[XE & -XE]?.forEach((EE => this._removeViewField(uE, CE, EE)))
        }
        return void 0 === mE ? this.removeAllTagsOnTree(uE) : this.removeTag(uE, mE), this
      }
      has(EE) {
        return this.isVisible(EE[eE])
      }
      hasTag(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : eu;
        return this.hasTagOnTree(EE[eE], mE)
      }
      subscribe(EE, mE) {
        const XE = EE?.[eE];
        if (!XE) return console.warn(`StateView#subscribe(): expected a Schema collection, received ${gu(EE)}`), this;
        if (void 0 === this._root && void 0 !== XE.root && this._bindRoot(XE.root), void 0 !== mE)
          if (XE.isStreamCollection) {
            const XE = zm(EE);
            null === mE ? XE.priorityByView?.delete(this.id) : (XE.priorityByView ??= new Map).set(this.id, mE)
          } else {
            const mE = EE?.constructor?.name ?? "collection",
              uE = XE.parent;
            if (void 0 === uE) console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 this ${mE} is not attached to a state yet, so it cannot be identified as a stream. Subscribe after assigning it to the state.`);
            else {
              const EE = uE?.constructor?.[Symbol.metadata]?.[XE.parentIndex]?.name,
                OE = EE ? `${uE.constructor.name}#${EE}` : mE;
              console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 ${OE} is a ${mE}, not a streaming collection. Declare the field with .stream() (e.g. t.map(X).stream()) or use t.stream(X) to enable priority batching.`)
            }
          } if (this.isSubscribed(XE)) return this;
        const uE = void 0 !== XE.parent && !this.isVisible(XE);
        if (uE ? (this.addParentOf(XE, eu), this._add(EE, eu, !1, !1)) : this.markVisible(XE), this._setSubscribed(XE), XE.isStreamCollection) {
          const mE = EE;
          XE.forEachChild(((EE, XE) => {
            Rm(mE, this.id, XE)
          }))
        } else uE || XE.forEachChild((EE => {
          this.markVisible(EE)
        }));
        return this
      }
      unsubscribe(EE) {
        const mE = EE?.[eE];
        if (!mE) return console.warn(`StateView#unsubscribe(): expected a Schema collection, received ${gu(EE)}`), this;
        if (!this.isSubscribed(mE)) return this;
        this._clearSubscribed(mE);
        const XE = mE.ref[UE];
        if (mE.isStreamCollection) {
          const mE = EE._stream;
          if (void 0 !== mE) {
            mE.pendingByView.get(this.id)?.clear();
            const EE = mE.sentByView.get(this.id);
            if (void 0 !== EE && EE.size > 0) {
              let mE = this.changes.get(XE);
              void 0 === mE && (mE = new Map, this.changes.set(XE, mE));
              for (const XE of EE) mE.set(XE, OE.DELETE);
              EE.clear()
            }
          }
        } else {
          const EE = mE.isArray;
          let uE = this.changes.get(XE);
          mE.forEachChild(((mE, pE) => {
            void 0 === uE && (uE = new Map, this.changes.set(XE, uE)), uE.set(EE ? mE : pE, OE.DELETE), this.unmarkVisible(mE)
          }))
        }
        return this.unmarkVisible(mE), this
      }
      clear() {
        if (!this.iterable) throw new Error("StateView#clear() is only available for iterable StateView's. Use StateView(iterable: true) constructor.");
        for (let EE = 0, mE = this.items.length; EE < mE; EE++) this.remove(this.items[EE], eu, !0);
        this.items.length = 0
      }
      isChangeTreeVisible(EE) {
        let mE = this.isVisible(EE);
        if (!mE && EE.isVisibilitySharedWithParent)
          if (this.isVisible(EE.parent[eE])) this.markVisible(EE), mE = !0;
          else
            for (let XE = EE.extraParents; void 0 !== XE; XE = XE.next) {
              const uE = XE.ref[eE];
              if (uE.isFiltered && this.isVisible(uE)) {
                this.markVisible(EE), mE = !0;
                break
              }
            }
        return mE
      }
      _recursiveDeleteVisibleChangeTree(EE) {
        EE.forEachChild((EE => {
          this.unmarkVisible(EE), this._recursiveDeleteVisibleChangeTree(EE)
        }))
      }
      _dropPendingEntries(EE) {
        this.changes.delete(EE.ref[UE]), EE.forEachChild((EE => this._dropPendingEntries(EE)))
      }
      _removeViewField(EE, mE, XE) {
        const uE = mE.get(XE) === OE.ADD;
        mE.set(XE, OE.DELETE);
        const pE = EE.ref[EE.encDescriptor.names[XE]],
          lE = pE?.[eE];
        lE && (this.unmarkVisible(lE), this._recursiveDeleteVisibleChangeTree(lE), uE && this._dropPendingEntries(lE))
      }
    }

    function xu(EE) {
      EE.structSwitchEmitted || (EE.shouldEmitSwitch && (EE.buffer[EE.it.offset++] = 255, mm.number(EE.buffer, EE.ref[UE], EE.it)), EE.structSwitchEmitted = !0)
    }

    function Nu(EE, mE) {
      Gu(EE, mE, OE.ADD)
    }

    function Fu(EE, mE) {
      if (mE._fullSyncGen === EE.gen) return;
      mE._fullSyncGen = EE.gen;
      if (!EE.hasView || EE.view.isChangeTreeVisible(mE)) {
        const XE = mE.encDescriptor;
        EE.changeTree = mE, EE.ref = mE.ref, EE.encoder = XE.encoder, EE.filter = XE.filter, EE.metadata = XE.metadata, EE.treeIsFiltered = mE.isFiltered, EE.isSchema = XE.isSchema, EE.filterBitmask = XE.filterBitmask, EE.tags = XE.tags, EE.structSwitchEmitted = !1, EE.shouldEmitSwitch = EE.hasView || EE.it.offset > EE.initialOffset || mE !== EE.rootChangeTree, mE.isArray && mE.collDirty.size > 0 && (mE.flags |= 512), pX(mE, EE, Nu)
      }
      oX(mE, EE, wu)
    }

    function wu(EE, mE, XE) {
      Fu(EE, mE)
    }

    function Gu(EE, mE, XE) {
      if (mE < 0) {
        if (EE.treeIsFiltered !== EE.emitFiltered) return;
        return xu(EE), void(EE.buffer[EE.it.offset++] = 255 & Math.abs(mE))
      }
      if ((EE.isSchema ? EE.treeIsFiltered || (mE < 32 ? 0 !== (EE.filterBitmask & 1 << mE) : void 0 !== EE.tags[mE]) : EE.treeIsFiltered) !== EE.emitFiltered) return;
      const uE = EE.isEncodeAll ? OE.ADD : XE;
      void 0 !== uE && (void 0 === EE.filter || EE.filter(EE.ref, mE, EE.view)) && (xu(EE), EE.encoder(EE.self, EE.buffer, EE.changeTree, mE, uE, EE.it, EE.isEncodeAll, EE.hasView, EE.metadata))
    }

    function vu(EE, mE) {
      const XE = new Uint8Array(EE.length + mE.length);
      return XE.set(EE, 0), XE.set(mE, EE.length), XE
    }
    class nu {
      static BUFFER_SIZE = 16384;
      sharedBuffer = new Uint8Array(nu.BUFFER_SIZE);
      context;
      state;
      root;
      constructor(EE, mE) {
        this.context = Fm.cache(EE.constructor), this.root = mE ?? new Ru(this.context), this.setState(EE)
      }
      setState(EE) {
        this.state = EE, this.state[eE].setRoot(this.root)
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
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          mE = arguments.length > 1 ? arguments[1] : void 0,
          XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : EE.offset;
        return this._encodeChannel(EE, mE, XE, uE, !1)
      }
      encodeUnreliable() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          mE = arguments.length > 1 ? arguments[1] : void 0,
          XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : EE.offset;
        return this._encodeChannel(EE, mE, XE, uE, !0)
      }
      _encodeChannel(EE, mE, XE, uE, OE) {
        this.root.pendingFilterRefresh.length > 0 && UX(this.root);
        const pE = void 0 !== mE,
          lE = this.state[eE],
          UE = this._encodeCtx;
        UE.self = this, UE.buffer = XE, UE.it = EE, UE.view = mE, UE.isEncodeAll = !1, UE.hasView = pE, UE.emitFiltered = pE;
        let DE = OE ? this.root.unreliableChanges : this.root.changes;
        for (; DE = DE.next;) {
          const XE = DE.changeTree;
          if (pE && !mE.isChangeTreeVisible(XE)) continue;
          const qE = OE ? XE.unreliableRecorder : XE;
          if (!qE || !qE.has()) continue;
          const CE = XE.encDescriptor;
          UE.changeTree = XE, UE.ref = XE.ref, UE.encoder = CE.encoder, UE.filter = CE.filter, UE.metadata = CE.metadata, UE.treeIsFiltered = XE.isFiltered, UE.isSchema = CE.isSchema, UE.filterBitmask = CE.filterBitmask, UE.tags = CE.tags, UE.structSwitchEmitted = !1, UE.isRootTree = XE === lE, UE.shouldEmitSwitch = pE || EE.offset > uE || !UE.isRootTree, qE.forEachWithCtx(UE, Gu)
        }
        return OE || pE || !this._isStreamBroadcastMode || this._emitStreamBroadcast(XE, EE), EE.offset > XE.byteLength ? (XE = this._resizeBuffer(XE, EE.offset), EE.offset = uE, this._encodeChannel(EE, mE, XE, uE, OE)) : XE.subarray(0, EE.offset)
      }
      encodeFullSync(EE, mE, XE, uE) {
        let OE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : EE.offset;
        this.root.pendingFilterRefresh.length > 0 && UX(this.root);
        const pE = void 0 !== uE,
          lE = this.state[eE],
          UE = this._encodeCtx;
        return UE.self = this, UE.buffer = mE, UE.it = EE, UE.view = uE, UE.isEncodeAll = !0, UE.hasView = pE, UE.emitFiltered = XE, UE.gen = ++this._fullSyncGen, UE.initialOffset = OE, UE.rootChangeTree = lE, Fu(UE, lE), EE.offset > mE.byteLength ? (mE = this._resizeBuffer(mE, EE.offset), EE.offset = OE, this.encodeFullSync(EE, mE, XE, uE, OE)) : mE.subarray(0, EE.offset)
      }
      _resizeBuffer(EE, mE) {
        const XE = Math.ceil(mE / nu.BUFFER_SIZE) * nu.BUFFER_SIZE,
          uE = new Uint8Array(XE);
        return uE.set(EE), EE === this.sharedBuffer && (this.sharedBuffer = uE), uE
      }
      encodeAll() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.sharedBuffer;
        return this.encodeFullSync(EE, mE, !1)
      }
      encodeAllView(EE, mE, XE) {
        let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const OE = XE.offset;
        return uE = this.encodeFullSync(XE, uE, !0, EE, OE), vu(uE.subarray(0, mE), uE.subarray(OE, XE.offset))
      }
      ensureCapacity(EE, mE) {
        if (mE + nu.BUFFER_SIZE <= EE.byteLength) return EE;
        const XE = Math.ceil((mE + nu.BUFFER_SIZE) / nu.BUFFER_SIZE) * nu.BUFFER_SIZE,
          uE = new Uint8Array(XE);
        return uE.set(EE.subarray(0, mE)), EE === this.sharedBuffer && (this.sharedBuffer = uE), uE
      }
      encodeView(EE, mE, XE) {
        let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer,
          pE = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const lE = XE.offset;
        this._emitStreamPriority(EE);
        for (const DE of EE.changes.keys()) {
          const mE = EE.changes.get(DE),
            pE = this.root.changeTrees[DE];
          if (void 0 === pE) {
            EE.changes.delete(DE);
            continue
          }
          if (0 === mE.size) continue;
          const lE = pE.encDescriptor,
            qE = lE.encoder,
            CE = lE.metadata,
            IE = pE.ref,
            LE = pE.refTarget;
          uE = this.ensureCapacity(uE, XE.offset), uE[XE.offset++] = 255, mm.number(uE, IE[UE], XE);
          for (const [DE, ME] of mE) {
            let mE;
            if (-1 === DE) {
              const EE = LE.tmpItems,
                mE = LE.deletedIndexes;
              for (let lE = 0; lE < EE.length; lE++) void 0 !== EE[lE] && !0 !== mE[lE] && qE(this, uE, pE, lE, OE.ADD, XE, !1, !0, CE);
              continue
            }
            if ("number" === typeof DE) mE = DE;
            else {
              const XE = DE.indexInParent(IE);
              if (void 0 === XE) continue;
              if (mE = XE, ME === OE.ADD && pE.getChange(mE) === OE.DELETE) {
                EE.changes.delete(DE.ref[UE]);
                continue
              }
            }
            qE(this, uE, pE, mE, void 0 !== LE[cE](mE) && ME || OE.DELETE, XE, !1, !0, CE)
          }
        }
        return EE.changes.clear(), uE = this.encode(XE, EE, uE), pE ? vu(uE.subarray(0, mE), uE.subarray(lE, XE.offset)) : uE.subarray(lE, XE.offset)
      }
      encodeUnreliableView(EE, mE, XE) {
        let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const OE = XE.offset;
        return uE = this.encodeUnreliable(XE, EE, uE, OE), vu(uE.subarray(0, mE), uE.subarray(OE, XE.offset))
      }
      _emitStreamBroadcast(EE, mE) {
        const XE = this.root.streamTrees;
        for (const uE of XE) {
          const XE = uE,
            pE = XE[eE],
            lE = XE[UE];
          if (void 0 === lE) continue;
          const DE = XE._stream,
            qE = DE.broadcastDeletes,
            CE = DE.broadcastPending,
            IE = DE.sentBroadcast,
            LE = qE.size > 0,
            ME = CE.size > 0,
            AE = pE.encDescriptor,
            PE = AE.encoder,
            oE = AE.metadata;
          if (LE || ME) {
            if (EE[mE.offset++] = 255, mm.number(EE, lE, mE), LE) {
              for (const XE of qE) PE(this, EE, pE, XE, OE.DELETE, mE, !1, !1, oE);
              qE.clear()
            }
            const uE = DE.maxPerTick,
              ME = [];
            let AE = 0;
            const JE = [];
            for (const lE of CE) {
              if (AE >= uE) break;
              const UE = XE[cE](lE);
              void 0 !== UE ? (PE(this, EE, pE, lE, OE.ADD, mE, !1, !1, oE), IE.add(lE), ME.push(UE), JE.push(lE), AE++) : JE.push(lE)
            }
            for (const EE of JE) CE.delete(EE);
            for (const XE of ME) {
              const uE = XE[eE];
              if (void 0 === uE) continue;
              const pE = XE[UE];
              if (void 0 === pE) continue;
              EE[mE.offset++] = 255, mm.number(EE, pE, mE);
              const lE = uE.encDescriptor,
                DE = lE.encoder,
                qE = lE.metadata;
              uE.forEachLive((XE => {
                rm.hasUnreliableAtIndex(qE, XE) || DE(this, EE, uE, XE, OE.ADD, mE, !1, !1, qE)
              }))
            }
          }
          for (const uE of IE) {
            const OE = XE[cE](uE);
            if (void 0 === OE) continue;
            const pE = OE[eE];
            if (void 0 === pE || !pE.has()) continue;
            const lE = OE[UE];
            if (void 0 === lE) continue;
            EE[mE.offset++] = 255, mm.number(EE, lE, mE);
            const DE = pE.encDescriptor,
              qE = DE.encoder,
              CE = DE.metadata;
            pE.forEach(((XE, uE) => {
              XE < 0 || rm.hasUnreliableAtIndex(CE, XE) || qE(this, EE, pE, XE, uE, mE, !1, !1, CE)
            }))
          }
        }
      }
      _emitStreamPriority(EE) {
        const mE = this.root.streamTrees;
        if (0 === mE.size) return;
        const XE = EE.id;
        for (const uE of mE) {
          const mE = uE,
            pE = mE._stream,
            lE = pE.pendingByView.get(XE);
          if (void 0 === lE || 0 === lE.size) continue;
          const DE = pE.priorityByView?.get(XE),
            qE = void 0 !== DE,
            CE = pE.priority,
            IE = pE.maxPerTick,
            LE = [],
            ME = [];
          if (qE || void 0 !== CE) {
            const XE = [],
              uE = [];
            let OE = 0;
            for (const pE of lE) {
              const lE = mE[cE](pE);
              if (void 0 === lE) {
                ME.push(pE);
                continue
              }
              const UE = qE ? DE(lE) : CE(EE, lE);
              if (OE < IE) {
                let EE = OE++;
                for (; EE > 0 && uE[EE - 1] < UE;) uE[EE] = uE[EE - 1], XE[EE] = XE[EE - 1], EE--;
                uE[EE] = UE, XE[EE] = pE
              } else if (UE > uE[IE - 1]) {
                let EE = IE - 1;
                for (; EE > 0 && uE[EE - 1] < UE;) uE[EE] = uE[EE - 1], XE[EE] = XE[EE - 1], EE--;
                uE[EE] = UE, XE[EE] = pE
              }
            }
            for (let EE = 0; EE < OE; EE++) LE.push(XE[EE])
          } else
            for (const EE of lE) {
              if (LE.length >= IE) break;
              LE.push(EE)
            }
          for (const EE of ME) lE.delete(EE);
          const AE = LE.length;
          let PE = pE.sentByView.get(XE);
          void 0 === PE && (PE = new Set, pE.sentByView.set(XE, PE));
          for (let XE = 0; XE < AE; XE++) {
            const uE = LE[XE],
              pE = mE[cE](uE);
            if (void 0 === pE) {
              lE.delete(uE);
              continue
            }
            EE._addImmediate(pE);
            const DE = pE[eE];
            if (void 0 !== DE) {
              const mE = pE[UE];
              let XE = EE.changes.get(mE);
              void 0 === XE && (XE = new Map, EE.changes.set(mE, XE));
              const uE = DE.metadata;
              DE.forEachLive((EE => {
                rm.hasUnreliableAtIndex(uE, EE) || XE.set(EE, OE.ADD)
              }))
            }
            lE.delete(uE), PE.add(uE)
          }
        }
      }
      discardChanges() {
        const EE = this.root.changes;
        let mE = EE.next;
        const XE = this.root;
        for (; mE;) {
          const EE = mE.next;
          mE.changeTree.endEncode(), XE.releaseNode(mE), mE = EE
        }
        EE.next = void 0, EE.tail = void 0
      }
      discardUnreliableChanges() {
        const EE = this.root.unreliableChanges;
        let mE = EE.next;
        const XE = this.root;
        for (; mE;) {
          const EE = mE.next;
          mE.changeTree.endEncodeUnreliable(), XE.releaseNode(mE), mE = EE
        }
        EE.next = void 0, EE.tail = void 0
      }
      tryEncodeTypeId(EE, mE, XE, uE) {
        const OE = this.context.getTypeId(mE),
          pE = this.context.getTypeId(XE);
        void 0 !== pE ? OE !== pE && (EE[uE.offset++] = 213, mm.number(EE, pE, uE)) : console.warn(`@colyseus/schema WARNING: Class "${XE.name}" is not registered on TypeRegistry - Please either tag the class with @entity or define a @type() field.`)
      }
      get hasChanges() {
        return void 0 !== this.root.changes.next || this._hasStreamBacklog()
      }
      get _isStreamBroadcastMode() {
        return 0 === this.root.activeViews.size && this.root.streamTrees.size > 0
      }
      _hasStreamBacklog() {
        const EE = this.root;
        if (0 === EE.streamTrees.size) return !1;
        const mE = 0 === EE.activeViews.size;
        for (const XE of EE.streamTrees)
          if (mE ? sm(XE) : im(XE, EE)) return !0;
        return !1
      }
      get hasUnreliableChanges() {
        return void 0 !== this.root.unreliableChanges.next
      }
    }
    class Vu extends Error {
      constructor(EE) {
        super(EE), this.name = "DecodingWarning"
      }
    }
    const Yu = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class ku {
      refs = new Map;
      refCount = {};
      deletedRefs = new Set;
      callbacks = {};
      nextUniqueId = 0;
      getNextUniqueId() {
        return this.nextUniqueId++
      }
      addRef(EE, mE) {
        let XE = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.refs.set(EE, mE), void 0 === mE[UE] ? (Yu.value = EE, Object.defineProperty(mE, UE, Yu)) : mE[UE] !== EE && (mE[UE] = EE), XE && (this.refCount[EE] = (this.refCount[EE] || 0) + 1), this.deletedRefs.has(EE) && this.deletedRefs.delete(EE)
      }
      removeRef(EE) {
        const mE = this.refCount[EE];
        if (void 0 !== mE)
          if (0 !== mE)(this.refCount[EE] = mE - 1) <= 0 && this.deletedRefs.add(EE);
          else try {
            const mE = this.refs.get(EE);
            throw new Vu(`trying to remove refId '${EE}' with 0 refCount (${mE.constructor.name}: ${JSON.stringify(mE)})`)
          } catch (lO) {
            console.warn(lO)
          } else try {
            throw new Vu("trying to remove refId that doesn't exist: " + EE)
          } catch (lO) {
            console.warn(lO)
          }
      }
      clearRefs() {
        this.refs.clear(), this.deletedRefs.clear(), this.callbacks = {}, this.refCount = {}
      }
      garbageCollectDeletedRefs() {
        this.deletedRefs.forEach((EE => {
          if (this.refCount[EE] > 0) return;
          const mE = this.refs.get(EE),
            XE = mE.constructor[Symbol.metadata];
          if (null != XE)
            for (const uE in XE) {
              const EE = mE[XE[uE].name];
              if ("object" === typeof EE && EE) {
                const mE = EE[UE];
                void 0 === mE || this.deletedRefs.has(mE) || this.removeRef(mE)
              }
            } else "function" === typeof mE[AE] && Array.from(mE.values()).forEach((EE => {
              const mE = EE[UE];
              void 0 === mE || this.deletedRefs.has(mE) || this.removeRef(mE)
            }));
          this.refs.delete(EE), delete this.refCount[EE], delete this.callbacks[EE]
        })), this.deletedRefs.clear()
      }
      addCallback(EE, mE, XE) {
        if (void 0 === EE) {
          const EE = "number" === typeof mE ? OE[mE] : mE;
          throw new Error(`Can't addCallback on '${EE}' (refId is undefined)`)
        }
        return this.callbacks[EE] || (this.callbacks[EE] = {}), this.callbacks[EE][mE] || (this.callbacks[EE][mE] = []), this.callbacks[EE][mE].push(XE), () => this.removeCallback(EE, mE, XE)
      }
      removeCallback(EE, mE, XE) {
        const uE = this.callbacks?.[EE]?.[mE]?.indexOf(XE);
        void 0 !== uE && -1 !== uE && Bu(this.callbacks[EE][mE], uE)
      }
    }
    class ru {
      context;
      state;
      root;
      currentRefId = 0;
      QG;
      resyncVisited = null;
      resyncDamaged = !1;
      constructor(EE, mE) {
        this.setState(EE), this.context = mE || new Fm(EE.constructor)
      }
      setState(EE) {
        this.state = EE, this.root = new ku, this.root.addRef(0, EE)
      }
      decode(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            offset: 0
          },
          XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.state;
        const OE = void 0 !== this.QG ? [] : null,
          pE = this.root,
          lE = EE.byteLength;
        let UE = XE.constructor[CE];
        for (this.currentRefId = 0; mE.offset < lE;) {
          if (EE[mE.offset] == uE) {
            mE.offset++, XE[TE]?.();
            const uE = Jm.number(EE, mE),
              OE = pE.refs.get(uE);
            OE ? (XE = OE, UE = XE.constructor[CE], this.currentRefId = uE) : (console.error(`"refId" not found: ${uE}`, {
              previousRef: XE,
              previousRefId: this.currentRefId
            }), console.warn("Please report this issue to the developers."), this.skipCurrentStructure(EE, mE, lE));
            continue
          } - 1 !== UE(this, EE, mE, XE, OE) || (console.warn("@colyseus/schema: definition mismatch"), this.skipCurrentStructure(EE, mE, lE))
        }
        return XE[TE]?.(), null !== this.resyncVisited && function(EE, mE) {
          EE.resyncDamaged ? console.warn("@colyseus/schema: resync sweep skipped \u2014 parts of the payload could not be decoded. Stale entries may persist until the next resync.") : wX(EE, EE.state, new Set, mE)
        }(this, OE), null !== OE && this.QG?.(OE), pE.garbageCollectDeletedRefs(), OE
      }
      decodeResync(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          offset: 0
        };
        this.resyncVisited = new Map, this.resyncDamaged = !1;
        try {
          return this.decode(EE, mE)
        } finally {
          this.resyncVisited = null
        }
      }
      skipCurrentStructure(EE, mE, XE) {
        null !== this.resyncVisited && (this.resyncDamaged = !0);
        const OE = {
          offset: mE.offset
        };
        for (; mE.offset < XE && (EE[mE.offset] !== uE || (OE.offset = mE.offset + 1, !this.root.refs.has(Jm.number(EE, OE))));) mE.offset++
      }
      getInstanceType(EE, mE, XE) {
        let uE;
        if (213 === EE[mE.offset]) {
          mE.offset++;
          const XE = Jm.number(EE, mE);
          uE = this.context.get(XE)
        }
        return uE || XE
      }
      createInstanceOfType(EE) {
        return EE.initializeForDecoder()
      }
      removeChildRefs(EE, mE) {
        const XE = "string" !== typeof EE[AE],
          uE = EE[UE];
        EE.forEach(((pE, lE) => {
          mE?.push({
            ref: EE,
            refId: uE,
            op: OE.DELETE,
            field: lE,
            value: void 0,
            previousValue: pE
          }), XE && this.root.removeRef(pE[UE])
        }))
      }
    }
    const Zu = Qu({
        min: Mu.float64(),
        max: Mu.float64(),
        bits: Mu.uint8(),
        mode: Mu.uint8()
      }, "QuantizedDescriptor"),
      du = Qu({
        name: Mu.string(),
        type: Mu.string(),
        referencedType: Mu.number(),
        childPrimitive: Mu.string(),
        quantized: Mu.ref(Zu).optional()
      }, "ReflectionField"),
      au = Qu({
        id: Mu.number(),
        extendsId: Mu.number(),
        fields: Mu.array(du)
      }, "ReflectionType"),
      tu = Qu({
        types: Mu.array(au),
        rootType: Mu.number()
      }, "Reflection");

    function EO(EE) {
      const mE = EE.root,
        XE = mE.callbacks,
        uE = new WeakMap;
      let pE;

      function lE(EE, XE) {
        let qE = XE.instance?.constructor[Symbol.metadata] || EE,
          CE = XE.instance && "function" === typeof XE.instance.forEach || EE && !iu.is(EE);
        if (qE && !CE) {
          const EE = function(EE, OE, lE, DE) {
            return DE && void 0 !== XE.instance[OE] && !uE.has(pE) && lE(XE.instance[OE], void 0), mE.addCallback(EE[UE], OE, lE)
          };
          return new Proxy({
            listen: function(mE, OE) {
              let lE = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
              if (XE.instance) return EE(XE.instance, mE, OE, lE);
              {
                let UE = () => {};
                return XE.onInstanceAvailable(((XE, DE) => {
                  UE = EE(XE, mE, OE, lE && DE && !uE.has(pE))
                })), () => UE()
              }
            },
            onChange: function(EE) {
              return mE.addCallback(XE.instance[UE], OE.REPLACE, EE)
            },
            bindTo: function(EE, uE) {
              return uE || (uE = Object.keys(qE).map((EE => qE[EE].name))), mE.addCallback(XE.instance[UE], OE.REPLACE, (() => {
                uE.forEach((mE => EE[mE] = XE.instance[mE]))
              }))
            }
          }, {
            get(EE, mE) {
              const uE = qE[qE[mE]];
              if (uE) {
                const EE = XE.instance?.[mE],
                  OE = uE => {
                    const OE = DE(XE.instance).listen(mE, ((EE, mE) => {
                      uE(EE, !1), OE?.()
                    }), !1);
                    void 0 !== EE?.[UE] && uE(EE, !0)
                  };
                return lE(uE.type, {
                  instance: void 0 !== EE?.[UE] && EE,
                  parentInstance: XE.instance,
                  onInstanceAvailable: OE
                })
              }
              return EE[mE]
            },
            has: (EE, mE) => void 0 !== qE[mE],
            set(EE, mE, XE) {
              throw new Error("not allowed")
            },
            deleteProperty(EE, mE) {
              throw new Error("not allowed")
            }
          })
        } {
          const EE = function(EE, XE, lE) {
              return lE && EE.forEach(((EE, mE) => XE(EE, mE))), mE.addCallback(EE[UE], OE.ADD, ((EE, mE) => {
                uE.set(XE, !0), pE = XE, XE(EE, mE), uE.delete(XE), pE = void 0
              }))
            },
            lE = function(EE, XE) {
              return mE.addCallback(EE[UE], OE.DELETE, XE)
            },
            DE = function(EE, XE) {
              return mE.addCallback(EE[UE], OE.REPLACE, XE)
            };
          return new Proxy({
            pW: function(mE) {
              let OE = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
              if (XE.instance) return EE(XE.instance, mE, OE && !uE.has(pE));
              if (XE.onInstanceAvailable) {
                let lE = () => {};
                return XE.onInstanceAvailable(((XE, UE) => {
                  lE = EE(XE, mE, OE && UE && !uE.has(pE))
                })), () => lE()
              }
            },
            dF: function(EE) {
              if (XE.instance) return lE(XE.instance, EE);
              if (XE.onInstanceAvailable) {
                let mE = () => {};
                return XE.onInstanceAvailable((XE => {
                  mE = lE(XE, EE)
                })), () => mE()
              }
            },
            onChange: function(EE) {
              if (XE.instance) return DE(XE.instance, EE);
              if (XE.onInstanceAvailable) {
                let mE = () => {};
                return XE.onInstanceAvailable((XE => {
                  mE = DE(XE, EE)
                })), () => mE()
              }
            }
          }, {
            get(EE, mE) {
              if (!EE[mE]) throw new Error(`Can't access '${mE}' through callback proxy. access the instance directly.`);
              return EE[mE]
            },
            has: (EE, mE) => void 0 !== EE[mE],
            set(EE, mE, XE) {
              throw new Error("not allowed")
            },
            deleteProperty(EE, mE) {
              throw new Error("not allowed")
            }
          })
        }
      }

      function DE(EE) {
        return lE(void 0, {
          instance: EE
        })
      }
      return EE.QG = function(EE) {
        const mE = new Set;
        for (let uE = 0, pE = EE.length; uE < pE; uE++) {
          const pE = EE[uE],
            lE = pE.refId,
            DE = pE.ref,
            qE = XE[lE];
          if (qE) {
            if ((pE.op & OE.DELETE) === OE.DELETE && iu.isSchema(pE.previousValue)) {
              const EE = XE[pE.previousValue[UE]]?.[OE.DELETE];
              for (let mE = EE?.length - 1; mE >= 0; mE--) EE[mE]()
            }
            if (iu.isSchema(DE)) {
              if (!mE.has(lE)) {
                const EE = qE?.[OE.REPLACE];
                for (let mE = EE?.length - 1; mE >= 0; mE--) EE[mE]()
              }
              if (qE.hasOwnProperty(pE.field)) {
                const EE = qE[pE.field];
                for (let mE = EE?.length - 1; mE >= 0; mE--) EE[mE](pE.value, pE.previousValue)
              }
            } else {
              if ((pE.op & OE.DELETE) === OE.DELETE) {
                if (void 0 !== pE.previousValue) {
                  const EE = qE[OE.DELETE];
                  for (let mE = EE?.length - 1; mE >= 0; mE--) EE[mE](pE.previousValue, pE.dynamicIndex ?? pE.field)
                }
                if ((pE.op & OE.ADD) === OE.ADD) {
                  const EE = qE[OE.ADD];
                  for (let mE = EE?.length - 1; mE >= 0; mE--) EE[mE](pE.value, pE.dynamicIndex ?? pE.field)
                }
              } else if ((pE.op & OE.ADD) === OE.ADD && pE.previousValue !== pE.value) {
                const EE = qE[OE.ADD];
                for (let mE = EE?.length - 1; mE >= 0; mE--) EE[mE](pE.value, pE.dynamicIndex ?? pE.field)
              }
              if (pE.value !== pE.previousValue && (void 0 !== pE.value || void 0 !== pE.previousValue)) {
                const EE = qE[OE.REPLACE];
                for (let mE = EE?.length - 1; mE >= 0; mE--) EE[mE](pE.value, pE.dynamicIndex ?? pE.field)
              }
            }
            mE.add(lE)
          }
        }
      }, DE
    }

    function mO(EE, mE) {
      EE.QG = mE
    }
    tu.encode = function(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        offset: 0
      };
      const XE = EE.context,
        uE = new tu,
        OE = new nu(uE),
        pE = XE.schemas.get(EE.state.constructor);
      pE > 0 && (uE.rootType = pE);
      const lE = new Set,
        UE = {},
        DE = EE => {
          if (void 0 === EE.extendsId || lE.has(EE.extendsId)) {
            lE.add(EE.id), uE.types.push(EE);
            const mE = UE[EE.id];
            void 0 !== mE && (delete UE[EE.id], mE.forEach((EE => DE(EE))))
          } else void 0 === UE[EE.extendsId] && (UE[EE.extendsId] = []), UE[EE.extendsId].push(EE)
        };
      XE.schemas.forEach(((EE, mE) => {
        const uE = new au;
        uE.id = Number(EE);
        const OE = Object.getPrototypeOf(mE);
        OE !== iu && (uE.extendsId = XE.schemas.get(OE));
        const pE = mE[Symbol.metadata];
        if (pE !== OE[Symbol.metadata]) {
          const EE = pE[zE] ?? -1;
          for (let mE = 0; mE <= EE; mE++) {
            const EE = pE[mE];
            if (void 0 === EE) continue;
            const OE = EE.name;
            if (!Object.prototype.hasOwnProperty.call(pE, OE)) continue;
            const lE = new du;
            let UE;
            if (lE.name = OE, "string" === typeof EE.type) UE = EE.type;
            else if (gm(EE.type)) {
              const mE = EE.type.quantized;
              UE = "quantized";
              const XE = new Zu;
              XE.min = mE.min, XE.max = mE.max, XE.bits = mE.bits, XE.mode = mE.wrap ? 1 : 0, lE.quantized = XE
            } else {
              let mE;
              iu.is(EE.type) ? (UE = "ref", mE = EE.type) : (UE = Object.keys(EE.type)[0], "string" === typeof EE.type[UE] ? lE.childPrimitive = EE.type[UE] : mE = EE.type[UE]), lE.referencedType = mE ? XE.getTypeId(mE) : -1
            }
            lE.type = UE, uE.fields.push(lE)
          }
        }
        DE(uE)
      }));
      for (const qE in UE) UE[qE].forEach((EE => uE.types.push(EE)));
      return OE.encodeAll(mE).slice(0, mE.offset)
    }, tu.decode = function(EE, mE) {
      const XE = new tu;
      new ru(XE).decode(EE, mE);
      const uE = new Fm;
      XE.types.forEach((EE => {
        const mE = uE.get(EE.extendsId) ?? iu,
          XE = class extends mE {};
        Fm.register(XE), uE.add(XE, EE.id)
      }), {});
      XE.types.forEach((EE => {
        const mE = uE.get(EE.id),
          OE = rm.initialize(mE),
          pE = [];
        let lE = EE;
        do {
          pE.push(lE), lE = XE.types.find((EE => EE.id === lE.extendsId))
        } while (lE);
        let UE = 0;
        pE.reverse().forEach((EE => {
          ((EE, mE, XE) => {
            mE.fields.forEach(((mE, OE) => {
              const pE = XE + OE;
              if (void 0 !== mE.quantized) {
                const XE = mE.quantized;
                rm.addField(EE, pE, mE.name, {
                  quantized: Km({
                    min: XE.min,
                    max: XE.max,
                    bits: XE.bits,
                    mode: 1 === XE.mode ? "wrap" : "clamp"
                  })
                })
              } else if (void 0 !== mE.referencedType) {
                const XE = mE.type,
                  OE = uE.get(mE.referencedType) ?? mE.childPrimitive;
                "ref" === XE ? rm.addField(EE, pE, mE.name, OE) : rm.addField(EE, pE, mE.name, {
                  [XE]: OE
                })
              } else rm.addField(EE, pE, mE.name, mE.type)
            }))
          })(OE, EE, UE), UE += EE.fields.length
        }))
      }));
      const OE = new(uE.get(XE.rootType || 0));
      return new ru(OE, uE)
    }, tu.makeEncodable = function(EE) {
      const mE = EE[Symbol.metadata];
      if (!mE) return EE;
      const XE = mE[zE];
      if (void 0 === XE) return EE;
      for (let uE = 0; uE <= XE; uE++) {
        const XE = mE[uE];
        XE && rm.defineField(EE, mE, uE, XE.name, XE.type)
      }
      return Object.prototype.hasOwnProperty.call(EE, hE) && delete EE[hE], EE
    };
    class XO {
      oI;
      uniqueRefIds = new Set;
      isTriggering = !1;
      constructor(EE) {
        this.oI = EE, this.oI.QG = this.QG.bind(this)
      }
      get callbacks() {
        return this.oI.root.callbacks
      }
      get state() {
        return this.oI.state
      }
      addCallback(EE, mE, XE) {
        return this.oI.root.addCallback(EE, mE, XE)
      }
      addCallbackOrWaitCollectionAvailable(EE, mE, XE, uE) {
        let pE = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          lE = () => {};
        const DE = () => lE(),
          qE = EE[mE];
        if (qE && void 0 !== qE[UE]) return pE = pE && !1 === this.isTriggering, XE === OE.ADD && pE && qE.forEach(((EE, mE) => {
          uE(EE, mE)
        })), this.addCallback(qE[UE], XE, uE);
        {
          let OE;
          return OE = this.addCallback(EE[UE], mE, ((EE, mE) => {
            null !== EE && void 0 !== EE && (OE(), lE = this.addCallback(EE[UE], XE, uE))
          })), lE = OE, DE
        }
      }
      listen() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.listenInstance(this.state, arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2]) : this.listenInstance(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2], arguments.length <= 3 ? void 0 : arguments[3])
      }
      listenInstance(EE, mE, XE) {
        let uE = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        uE = uE && !1 === this.isTriggering;
        const OE = EE[mE];
        return uE && null !== OE && void 0 !== OE && XE(OE, void 0), this.addCallback(EE[UE], mE, XE)
      }
      onChange() {
        if (2 === arguments.length && "string" !== typeof(arguments.length <= 0 ? void 0 : arguments[0])) {
          const EE = arguments.length <= 0 ? void 0 : arguments[0],
            mE = arguments.length <= 1 ? void 0 : arguments[1];
          return this.addCallback(EE[UE], OE.REPLACE, mE)
        }
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], OE.REPLACE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], OE.REPLACE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      pW() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], OE.ADD, arguments.length <= 1 ? void 0 : arguments[1], !1 !== (arguments.length <= 2 ? void 0 : arguments[2])) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], OE.ADD, arguments.length <= 2 ? void 0 : arguments[2], !1 !== (arguments.length <= 3 ? void 0 : arguments[3]))
      }
      dF() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], OE.DELETE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], OE.DELETE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      bindTo(EE, mE, XE) {
        let uE = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const pE = EE.constructor[Symbol.metadata];
        XE || (XE = Object.keys(pE).filter((EE => !isNaN(Number(EE)))).map((EE => pE[EE].name)));
        const lE = () => {
          for (const uE of XE) {
            const XE = EE[uE];
            void 0 !== XE && (mE[uE] = XE)
          }
        };
        return uE && lE(), this.addCallback(EE[UE], OE.REPLACE, lE)
      }
      QG(EE) {
        this.uniqueRefIds.clear(), this.isTriggering = !0;
        for (let mE = 0, XE = EE.length; mE < XE; mE++) {
          const XE = EE[mE],
            uE = XE.refId,
            pE = XE.ref,
            lE = this.callbacks[uE];
          if (lE) {
            if ((XE.op & OE.DELETE) === OE.DELETE && iu.isSchema(XE.previousValue)) {
              const EE = XE.previousValue[UE],
                mE = this.callbacks[EE]?.[OE.DELETE];
              if (mE)
                for (let XE = mE.length - 1; XE >= 0; XE--) try {
                  mE[XE]()
                } catch (lO) {
                  console.error(lO)
                }
            }
            if (iu.isSchema(pE)) {
              if (!this.uniqueRefIds.has(uE)) {
                const EE = lE[OE.REPLACE];
                if (EE)
                  for (let mE = EE.length - 1; mE >= 0; mE--) try {
                    EE[mE]()
                  } catch (lO) {
                    console.error(lO)
                  }
              }
              const EE = lE[XE.field];
              if (EE)
                for (let mE = EE.length - 1; mE >= 0; mE--) try {
                  EE[mE](XE.value, XE.previousValue)
                } catch (lO) {
                  console.error(lO)
                }
            } else {
              const EE = XE.dynamicIndex ?? XE.field;
              if ((XE.op & OE.DELETE) === OE.DELETE) {
                if (void 0 !== XE.previousValue) {
                  const mE = lE[OE.DELETE];
                  if (mE)
                    for (let uE = mE.length - 1; uE >= 0; uE--) try {
                      mE[uE](XE.previousValue, EE)
                    } catch (lO) {
                      console.error(lO)
                    }
                }
                if ((XE.op & OE.ADD) === OE.ADD) {
                  const mE = lE[OE.ADD];
                  if (mE)
                    for (let uE = mE.length - 1; uE >= 0; uE--) try {
                      mE[uE](XE.value, EE)
                    } catch (lO) {
                      console.error(lO)
                    }
                }
              } else if ((XE.op & OE.ADD) === OE.ADD && XE.previousValue !== XE.value) {
                const mE = lE[OE.ADD];
                if (mE)
                  for (let uE = mE.length - 1; uE >= 0; uE--) try {
                    mE[uE](XE.value, EE)
                  } catch (lO) {
                    console.error(lO)
                  }
              }
              if (XE.value !== XE.previousValue) {
                const mE = lE[OE.REPLACE];
                if (mE)
                  for (let uE = mE.length - 1; uE >= 0; uE--) try {
                    mE[uE](EE, XE.value)
                  } catch (lO) {
                    console.error(lO)
                  }
              }
            }
            this.uniqueRefIds.add(uE)
          }
        }
        this.isTriggering = !1
      }
    }
    const uO = {
      get(EE) {
        if (EE instanceof ru) return new XO(EE);
        if ("oI" in EE.qJ) return new XO(EE.qJ.oI);
        throw new Error("Invalid room or decoder")
      },
      getLegacy(EE) {
        if (EE instanceof ru) return EO(EE);
        if ("oI" in EE.qJ) return EO(EE.qJ.oI);
        throw new Error("Invalid room or decoder")
      },
      getRawChanges: (EE, mE) => mO(EE, mE)
    };
    class OO {
      _free = [];
      _factory;
      _maxSize;
      constructor(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._factory = EE, this._maxSize = mE.maxSize ?? 1 / 0;
        const XE = mE.preallocate ?? 0;
        for (let uE = 0; uE < XE; uE++) this._free.push(EE())
      }
      acquire() {
        return this._free.length > 0 ? this._free.pop() : this._factory()
      }
      release(EE) {
        iu.reset(EE), this._free.length < this._maxSize && this._free.push(EE)
      }
      get size() {
        return this._free.length
      }
    }

    function pO(EE) {
      return new OO((() => new EE), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
    }
    bm("map", {
      constructor: pu
    }), bm("array", {
      constructor: uu
    }), bm("set", {
      constructor: Uu
    }), bm("collection", {
      constructor: lu
    })
  },
  13135: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      __addDisposableResource: () => gE,
      __assign: () => pE,
      __asyncDelegator: () => jE,
      __asyncGenerator: () => hE,
      __asyncValues: () => zE,
      __await: () => HE,
      __awaiter: () => ME,
      __classPrivateFieldGet: () => BE,
      __classPrivateFieldIn: () => KE,
      __classPrivateFieldSet: () => fE,
      __createBinding: () => AE,
      __decorate: () => UE,
      __disposeResources: () => xE,
      __esDecorate: () => qE,
      __exportStar: () => PE,
      __extends: () => OE,
      __generator: () => eE,
      __importDefault: () => RE,
      __importStar: () => sE,
      __makeTemplateObject: () => QE,
      __metadata: () => LE,
      __param: () => DE,
      __propKey: () => IE,
      __read: () => JE,
      __rest: () => lE,
      __rewriteRelativeImportExtension: () => NE,
      __runInitializers: () => CE,
      __setFunctionName: () => cE,
      __spread: () => TE,
      __spreadArray: () => bE,
      __spreadArrays: () => yE,
      __values: () => oE,
      default: () => FE
    });
    var uE = function(EE, mE) {
      return uE = Object.setPrototypeOf || {
        __proto__: []
      }
      instanceof Array && function(EE, mE) {
        EE.__proto__ = mE
      } || function(EE, mE) {
        for (var XE in mE) Object.prototype.hasOwnProperty.call(mE, XE) && (EE[XE] = mE[XE])
      }, uE(EE, mE)
    };

    function OE(EE, mE) {
      if ("function" !== typeof mE && null !== mE) throw new TypeError("Class extends value " + String(mE) + " is not a constructor or null");

      function XE() {
        this.constructor = EE
      }
      uE(EE, mE), EE.prototype = null === mE ? Object.create(mE) : (XE.prototype = mE.prototype, new XE)
    }
    var pE = function() {
      return pE = Object.assign || function(EE) {
        for (var mE, XE = 1, uE = arguments.length; XE < uE; XE++)
          for (var OE in mE = arguments[XE]) Object.prototype.hasOwnProperty.call(mE, OE) && (EE[OE] = mE[OE]);
        return EE
      }, pE.apply(this, arguments)
    };

    function lE(EE, mE) {
      var XE = {};
      for (var uE in EE) Object.prototype.hasOwnProperty.call(EE, uE) && mE.indexOf(uE) < 0 && (XE[uE] = EE[uE]);
      if (null != EE && "function" === typeof Object.getOwnPropertySymbols) {
        var OE = 0;
        for (uE = Object.getOwnPropertySymbols(EE); OE < uE.length; OE++) mE.indexOf(uE[OE]) < 0 && Object.prototype.propertyIsEnumerable.call(EE, uE[OE]) && (XE[uE[OE]] = EE[uE[OE]])
      }
      return XE
    }

    function UE(EE, mE, XE, uE) {
      var OE, pE = arguments.length,
        lE = pE < 3 ? mE : null === uE ? uE = Object.getOwnPropertyDescriptor(mE, XE) : uE;
      if ("object" === typeof Reflect && "function" === typeof Reflect.decorate) lE = Reflect.decorate(EE, mE, XE, uE);
      else
        for (var UE = EE.length - 1; UE >= 0; UE--)(OE = EE[UE]) && (lE = (pE < 3 ? OE(lE) : pE > 3 ? OE(mE, XE, lE) : OE(mE, XE)) || lE);
      return pE > 3 && lE && Object.defineProperty(mE, XE, lE), lE
    }

    function DE(EE, mE) {
      return function(XE, uE) {
        mE(XE, uE, EE)
      }
    }

    function qE(EE, mE, XE, uE, OE, pE) {
      function lE(EE) {
        if (void 0 !== EE && "function" !== typeof EE) throw new TypeError("Function expected");
        return EE
      }
      for (var UE, DE = uE.kind, qE = "getter" === DE ? "get" : "setter" === DE ? "set" : "value", CE = !mE && EE ? uE.static ? EE : EE.prototype : null, IE = mE || (CE ? Object.getOwnPropertyDescriptor(CE, uE.name) : {}), cE = !1, LE = XE.length - 1; LE >= 0; LE--) {
        var ME = {};
        for (var eE in uE) ME[eE] = "access" === eE ? {} : uE[eE];
        for (var eE in uE.access) ME.access[eE] = uE.access[eE];
        ME.addInitializer = function(EE) {
          if (cE) throw new TypeError("Cannot add initializers after decoration has completed");
          pE.push(lE(EE || null))
        };
        var AE = (0, XE[LE])("accessor" === DE ? {
          get: IE.get,
          set: IE.set
        } : IE[qE], ME);
        if ("accessor" === DE) {
          if (void 0 === AE) continue;
          if (null === AE || "object" !== typeof AE) throw new TypeError("Object expected");
          (UE = lE(AE.get)) && (IE.get = UE), (UE = lE(AE.set)) && (IE.set = UE), (UE = lE(AE.init)) && OE.unshift(UE)
        } else(UE = lE(AE)) && ("field" === DE ? OE.unshift(UE) : IE[qE] = UE)
      }
      CE && Object.defineProperty(CE, uE.name, IE), cE = !0
    }

    function CE(EE, mE, XE) {
      for (var uE = arguments.length > 2, OE = 0; OE < mE.length; OE++) XE = uE ? mE[OE].call(EE, XE) : mE[OE].call(EE);
      return uE ? XE : void 0
    }

    function IE(EE) {
      return "symbol" === typeof EE ? EE : "".concat(EE)
    }

    function cE(EE, mE, XE) {
      return "symbol" === typeof mE && (mE = mE.description ? "[".concat(mE.description, "]") : ""), Object.defineProperty(EE, "name", {
        configurable: !0,
        value: XE ? "".concat(XE, " ", mE) : mE
      })
    }

    function LE(EE, mE) {
      if ("object" === typeof Reflect && "function" === typeof Reflect.metadata) return Reflect.metadata(EE, mE)
    }

    function ME(EE, mE, XE, uE) {
      return new(XE || (XE = Promise))((function(OE, pE) {
        function lE(EE) {
          try {
            DE(uE.next(EE))
          } catch (mE) {
            pE(mE)
          }
        }

        function UE(EE) {
          try {
            DE(uE.throw(EE))
          } catch (mE) {
            pE(mE)
          }
        }

        function DE(EE) {
          var mE;
          EE.done ? OE(EE.value) : (mE = EE.value, mE instanceof XE ? mE : new XE((function(EE) {
            EE(mE)
          }))).then(lE, UE)
        }
        DE((uE = uE.apply(EE, mE || [])).next())
      }))
    }

    function eE(EE, mE) {
      var XE, uE, OE, pE = {
          label: 0,
          sent: function() {
            if (1 & OE[0]) throw OE[1];
            return OE[1]
          },
          trys: [],
          ops: []
        },
        lE = Object.create(("function" === typeof Iterator ? Iterator : Object).prototype);
      return lE.next = UE(0), lE.throw = UE(1), lE.return = UE(2), "function" === typeof Symbol && (lE[Symbol.iterator] = function() {
        return this
      }), lE;

      function UE(UE) {
        return function(DE) {
          return function(UE) {
            if (XE) throw new TypeError("Generator is already executing.");
            for (; lE && (lE = 0, UE[0] && (pE = 0)), pE;) try {
              if (XE = 1, uE && (OE = 2 & UE[0] ? uE.return : UE[0] ? uE.throw || ((OE = uE.return) && OE.call(uE), 0) : uE.next) && !(OE = OE.call(uE, UE[1])).done) return OE;
              switch (uE = 0, OE && (UE = [2 & UE[0], OE.value]), UE[0]) {
                case 0:
                case 1:
                  OE = UE;
                  break;
                case 4:
                  return pE.label++, {
                    value: UE[1],
                    done: !1
                  };
                case 5:
                  pE.label++, uE = UE[1], UE = [0];
                  continue;
                case 7:
                  UE = pE.ops.pop(), pE.trys.pop();
                  continue;
                default:
                  if (!(OE = (OE = pE.trys).length > 0 && OE[OE.length - 1]) && (6 === UE[0] || 2 === UE[0])) {
                    pE = 0;
                    continue
                  }
                  if (3 === UE[0] && (!OE || UE[1] > OE[0] && UE[1] < OE[3])) {
                    pE.label = UE[1];
                    break
                  }
                  if (6 === UE[0] && pE.label < OE[1]) {
                    pE.label = OE[1], OE = UE;
                    break
                  }
                  if (OE && pE.label < OE[2]) {
                    pE.label = OE[2], pE.ops.push(UE);
                    break
                  }
                  OE[2] && pE.ops.pop(), pE.trys.pop();
                  continue
              }
              UE = mE.call(EE, pE)
            } catch (DE) {
              UE = [6, DE], uE = 0
            } finally {
              XE = OE = 0
            }
            if (5 & UE[0]) throw UE[1];
            return {
              value: UE[0] ? UE[1] : void 0,
              done: !0
            }
          }([UE, DE])
        }
      }
    }
    var AE = Object.create ? function(EE, mE, XE, uE) {
      void 0 === uE && (uE = XE);
      var OE = Object.getOwnPropertyDescriptor(mE, XE);
      OE && !("get" in OE ? !mE.__esModule : OE.writable || OE.configurable) || (OE = {
        enumerable: !0,
        get: function() {
          return mE[XE]
        }
      }), Object.defineProperty(EE, uE, OE)
    } : function(EE, mE, XE, uE) {
      void 0 === uE && (uE = XE), EE[uE] = mE[XE]
    };

    function PE(EE, mE) {
      for (var XE in EE) "default" === XE || Object.prototype.hasOwnProperty.call(mE, XE) || AE(mE, EE, XE)
    }

    function oE(EE) {
      var mE = "function" === typeof Symbol && Symbol.iterator,
        XE = mE && EE[mE],
        uE = 0;
      if (XE) return XE.call(EE);
      if (EE && "number" === typeof EE.length) return {
        next: function() {
          return EE && uE >= EE.length && (EE = void 0), {
            value: EE && EE[uE++],
            done: !EE
          }
        }
      };
      throw new TypeError(mE ? "Object is not iterable." : "Symbol.iterator is not defined.")
    }

    function JE(EE, mE) {
      var XE = "function" === typeof Symbol && EE[Symbol.iterator];
      if (!XE) return EE;
      var uE, OE, pE = XE.call(EE),
        lE = [];
      try {
        for (;
          (void 0 === mE || mE-- > 0) && !(uE = pE.next()).done;) lE.push(uE.value)
      } catch (UE) {
        OE = {
          error: UE
        }
      } finally {
        try {
          uE && !uE.done && (XE = pE.return) && XE.call(pE)
        } finally {
          if (OE) throw OE.error
        }
      }
      return lE
    }

    function TE() {
      for (var EE = [], mE = 0; mE < arguments.length; mE++) EE = EE.concat(JE(arguments[mE]));
      return EE
    }

    function yE() {
      for (var EE = 0, mE = 0, XE = arguments.length; mE < XE; mE++) EE += arguments[mE].length;
      var uE = Array(EE),
        OE = 0;
      for (mE = 0; mE < XE; mE++)
        for (var pE = arguments[mE], lE = 0, UE = pE.length; lE < UE; lE++, OE++) uE[OE] = pE[lE];
      return uE
    }

    function bE(EE, mE, XE) {
      if (XE || 2 === arguments.length)
        for (var uE, OE = 0, pE = mE.length; OE < pE; OE++) !uE && OE in mE || (uE || (uE = Array.prototype.slice.call(mE, 0, OE)), uE[OE] = mE[OE]);
      return EE.concat(uE || Array.prototype.slice.call(mE))
    }

    function HE(EE) {
      return this instanceof HE ? (this.v = EE, this) : new HE(EE)
    }

    function hE(EE, mE, XE) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var uE, OE = XE.apply(EE, mE || []),
        pE = [];
      return uE = Object.create(("function" === typeof AsyncIterator ? AsyncIterator : Object).prototype), lE("next"), lE("throw"), lE("return", (function(EE) {
        return function(mE) {
          return Promise.resolve(mE).then(EE, qE)
        }
      })), uE[Symbol.asyncIterator] = function() {
        return this
      }, uE;

      function lE(EE, mE) {
        OE[EE] && (uE[EE] = function(mE) {
          return new Promise((function(XE, uE) {
            pE.push([EE, mE, XE, uE]) > 1 || UE(EE, mE)
          }))
        }, mE && (uE[EE] = mE(uE[EE])))
      }

      function UE(EE, mE) {
        try {
          (XE = OE[EE](mE)).value instanceof HE ? Promise.resolve(XE.value.v).then(DE, qE) : CE(pE[0][2], XE)
        } catch (uE) {
          CE(pE[0][3], uE)
        }
        var XE
      }

      function DE(EE) {
        UE("next", EE)
      }

      function qE(EE) {
        UE("throw", EE)
      }

      function CE(EE, mE) {
        EE(mE), pE.shift(), pE.length && UE(pE[0][0], pE[0][1])
      }
    }

    function jE(EE) {
      var mE, XE;
      return mE = {}, uE("next"), uE("throw", (function(EE) {
        throw EE
      })), uE("return"), mE[Symbol.iterator] = function() {
        return this
      }, mE;

      function uE(uE, OE) {
        mE[uE] = EE[uE] ? function(mE) {
          return (XE = !XE) ? {
            value: HE(EE[uE](mE)),
            done: !1
          } : OE ? OE(mE) : mE
        } : OE
      }
    }

    function zE(EE) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var mE, XE = EE[Symbol.asyncIterator];
      return XE ? XE.call(EE) : (EE = oE(EE), mE = {}, uE("next"), uE("throw"), uE("return"), mE[Symbol.asyncIterator] = function() {
        return this
      }, mE);

      function uE(XE) {
        mE[XE] = EE[XE] && function(mE) {
          return new Promise((function(uE, OE) {
            (function(EE, mE, XE, uE) {
              Promise.resolve(uE).then((function(mE) {
                EE({
                  value: mE,
                  done: XE
                })
              }), mE)
            })(uE, OE, (mE = EE[XE](mE)).done, mE.value)
          }))
        }
      }
    }

    function QE(EE, mE) {
      return Object.defineProperty ? Object.defineProperty(EE, "raw", {
        value: mE
      }) : EE.raw = mE, EE
    }
    var SE = Object.create ? function(EE, mE) {
        Object.defineProperty(EE, "default", {
          enumerable: !0,
          value: mE
        })
      } : function(EE, mE) {
        EE.default = mE
      },
      iE = function(EE) {
        return iE = Object.getOwnPropertyNames || function(EE) {
          var mE = [];
          for (var XE in EE) Object.prototype.hasOwnProperty.call(EE, XE) && (mE[mE.length] = XE);
          return mE
        }, iE(EE)
      };

    function sE(EE) {
      if (EE && EE.__esModule) return EE;
      var mE = {};
      if (null != EE)
        for (var XE = iE(EE), uE = 0; uE < XE.length; uE++) "default" !== XE[uE] && AE(mE, EE, XE[uE]);
      return SE(mE, EE), mE
    }

    function RE(EE) {
      return EE && EE.__esModule ? EE : {
        default: EE
      }
    }

    function BE(EE, mE, XE, uE) {
      if ("a" === XE && !uE) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof mE ? EE !== mE || !uE : !mE.has(EE)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === XE ? uE : "a" === XE ? uE.call(EE) : uE ? uE.value : mE.get(EE)
    }

    function fE(EE, mE, XE, uE, OE) {
      if ("m" === uE) throw new TypeError("Private method is not writable");
      if ("a" === uE && !OE) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof mE ? EE !== mE || !OE : !mE.has(EE)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === uE ? OE.call(EE, XE) : OE ? OE.value = XE : mE.set(EE, XE), XE
    }

    function KE(EE, mE) {
      if (null === mE || "object" !== typeof mE && "function" !== typeof mE) throw new TypeError("Cannot use 'in' operator on non-object");
      return "function" === typeof EE ? mE === EE : EE.has(mE)
    }

    function gE(EE, mE, XE) {
      if (null !== mE && void 0 !== mE) {
        if ("object" !== typeof mE && "function" !== typeof mE) throw new TypeError("Object expected.");
        var uE, OE;
        if (XE) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          uE = mE[Symbol.asyncDispose]
        }
        if (void 0 === uE) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          uE = mE[Symbol.dispose], XE && (OE = uE)
        }
        if ("function" !== typeof uE) throw new TypeError("Object not disposable.");
        OE && (uE = function() {
          try {
            OE.call(this)
          } catch (EE) {
            return Promise.reject(EE)
          }
        }), EE.stack.push({
          value: mE,
          dispose: uE,
          async: XE
        })
      } else XE && EE.stack.push({
        async: !0
      });
      return mE
    }
    var WE = "function" === typeof SuppressedError ? SuppressedError : function(EE, mE, XE) {
      var uE = new Error(XE);
      return uE.name = "SuppressedError", uE.error = EE, uE.suppressed = mE, uE
    };

    function xE(EE) {
      function mE(mE) {
        EE.error = EE.hasError ? new WE(mE, EE.error, "An error was suppressed during disposal.") : mE, EE.hasError = !0
      }
      var XE, uE = 0;
      return function OE() {
        for (; XE = EE.stack.pop();) try {
          if (!XE.async && 1 === uE) return uE = 0, EE.stack.push(XE), Promise.resolve().then(OE);
          if (XE.dispose) {
            var pE = XE.dispose.call(XE.value);
            if (XE.async) return uE |= 2, Promise.resolve(pE).then(OE, (function(EE) {
              return mE(EE), OE()
            }))
          } else uE |= 1
        } catch (lE) {
          mE(lE)
        }
        if (1 === uE) return EE.hasError ? Promise.reject(EE.error) : Promise.resolve();
        if (EE.hasError) throw EE.error
      }()
    }

    function NE(EE, mE) {
      return "string" === typeof EE && /^\.\.?\//.test(EE) ? EE.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, (function(EE, XE, uE, OE, pE) {
        return XE ? mE ? ".jsx" : ".js" : !uE || OE && pE ? uE + OE + "." + pE.toLowerCase() + "js" : EE
      })) : EE
    }
    const FE = {
      __extends: OE,
      __assign: pE,
      __rest: lE,
      __decorate: UE,
      __param: DE,
      __esDecorate: qE,
      __runInitializers: CE,
      __propKey: IE,
      __setFunctionName: cE,
      __metadata: LE,
      __awaiter: ME,
      __generator: eE,
      __createBinding: AE,
      __exportStar: PE,
      __values: oE,
      __read: JE,
      __spread: TE,
      __spreadArrays: yE,
      __spreadArray: bE,
      __await: HE,
      __asyncGenerator: hE,
      __asyncDelegator: jE,
      __asyncValues: zE,
      __makeTemplateObject: QE,
      __importStar: sE,
      __importDefault: RE,
      __classPrivateFieldGet: BE,
      __classPrivateFieldSet: fE,
      __classPrivateFieldIn: KE,
      __addDisposableResource: gE,
      __disposeResources: xE,
      __rewriteRelativeImportExtension: NE
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);