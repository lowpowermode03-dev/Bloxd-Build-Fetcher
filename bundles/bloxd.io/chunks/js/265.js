export const id = 265;
export const ids = [265];
export const modules = {
  14221: (DD, ED) => {
    ED.discordURLBuilder = function(DD) {
      var ED;
      const aD = (null === (ED = null === window || void 0 === window ? void 0 : window.location) || void 0 === ED ? void 0 : ED.hostname) || "localhost",
        cD = DD.hostname.split("."),
        mD = !DD.hostname.includes("trycloudflare.com") && !DD.hostname.includes("discordsays.com") && cD.length > 2 ? `/${cD[0]}` : "";
      return DD.pathname.startsWith("/.proxy") ? `${DD.protocol}//${aD}${mD}${DD.pathname}${DD.search}` : `${DD.protocol}//${aD}/.proxy/colyseus${mD}${DD.pathname}${DD.search}`
    }
  },
  14205: (DD, ED, aD) => {
    var cD, mD, kD, TD, vD = aD(14120),
      nD = aD(14212),
      sD = aD(14171);
    cD = new WeakMap, mD = new WeakMap, kD = new WeakMap, TD = new WeakMap, ED.Auth = class {
      constructor(DD) {
        this.http = DD, this.settings = {
          path: "/auth",
          key: "colyseus-auth-token"
        }, cD.set(this, !1), mD.set(this, void 0), kD.set(this, void 0), TD.set(this, sD.createNanoEvents()), nD.getItem(this.settings.key, (DD => this.token = DD))
      }
      set token(DD) {
        this.http.authToken = DD
      }
      get token() {
        return this.http.authToken
      }
      onChange(DD) {
        const ED = vD.__classPrivateFieldGet(this, TD, "f").on("change", DD);
        return vD.__classPrivateFieldGet(this, cD, "f") || vD.__classPrivateFieldSet(this, mD, new Promise(((DD, ED) => {
          this.getUserData().then((DD => {
            this.emitChange(Object.assign(Object.assign({}, DD), {
              token: this.token
            }))
          })).catch((DD => {
            this.emitChange({
              user: null,
              token: void 0
            })
          })).finally((() => {
            DD()
          }))
        })), "f"), vD.__classPrivateFieldSet(this, cD, !0, "f"), ED
      }
      getUserData() {
        return vD.__awaiter(this, void 0, void 0, (function*() {
          if (this.token) return (yield this.http.get(`${this.settings.path}/userdata`)).data;
          throw new Error("missing auth.token")
        }))
      }
      registerWithEmailAndPassword(DD, ED, aD) {
        return vD.__awaiter(this, void 0, void 0, (function*() {
          const cD = (yield this.http.post(`${this.settings.path}/register`, {
            body: {
              email: DD,
              password: ED,
              options: aD
            }
          })).data;
          return this.emitChange(cD), cD
        }))
      }
      signInWithEmailAndPassword(DD, ED) {
        return vD.__awaiter(this, void 0, void 0, (function*() {
          const aD = (yield this.http.post(`${this.settings.path}/login`, {
            body: {
              email: DD,
              password: ED
            }
          })).data;
          return this.emitChange(aD), aD
        }))
      }
      signInAnonymously(DD) {
        return vD.__awaiter(this, void 0, void 0, (function*() {
          const ED = (yield this.http.post(`${this.settings.path}/anonymous`, {
            body: {
              options: DD
            }
          })).data;
          return this.emitChange(ED), ED
        }))
      }
      sendPasswordResetEmail(DD) {
        return vD.__awaiter(this, void 0, void 0, (function*() {
          return (yield this.http.post(`${this.settings.path}/forgot-password`, {
            body: {
              email: DD
            }
          })).data
        }))
      }
      signInWithProvider(DD) {
        return vD.__awaiter(this, arguments, void 0, (function*(DD) {
          let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return new Promise(((aD, cD) => {
            const mD = ED.width || 480,
              TD = ED.height || 768,
              nD = this.token ? `?token=${this.token}` : "",
              sD = `Login with ${DD[0].toUpperCase()+DD.substring(1)}`,
              ID = this.http.client.getHttpEndpoint(`${ED.prefix||`${this.settings.path}/provider`}/${DD}${nD}`),
              uD = screen.width / 2 - mD / 2,
              yD = screen.height / 2 - TD / 2;
            vD.__classPrivateFieldSet(this, kD, window.open(ID, sD, "toolbar=no, location=no, directories=no, status=no, menubar=no, scrollbars=no, resizable=no, copyhistory=no, width=" + mD + ", height=" + TD + ", top=" + yD + ", left=" + uD), "f");
            const SD = DD => {
                void 0 === DD.data.user && void 0 === DD.data.token || (clearInterval(CD), vD.__classPrivateFieldGet(this, kD, "f").close(), vD.__classPrivateFieldSet(this, kD, void 0, "f"), window.removeEventListener("message", SD), void 0 !== DD.data.error ? cD(DD.data.error) : (aD(DD.data), this.emitChange(DD.data)))
              },
              CD = setInterval((() => {
                vD.__classPrivateFieldGet(this, kD, "f") && !vD.__classPrivateFieldGet(this, kD, "f").closed || (vD.__classPrivateFieldSet(this, kD, void 0, "f"), cD("ka"), window.removeEventListener("message", SD))
              }), 200);
            window.addEventListener("message", SD)
          }))
        }))
      }
      signOut() {
        return vD.__awaiter(this, void 0, void 0, (function*() {
          this.emitChange({
            user: null,
            token: null
          })
        }))
      }
      emitChange(DD) {
        void 0 !== DD.token && (this.token = DD.token, null === DD.token ? nD.removeItem(this.settings.key) : nD.setItem(this.settings.key, DD.token)), vD.__classPrivateFieldGet(this, TD, "f").emit("change", DD)
      }
    }
  },
  14115: (DD, ED, aD) => {
    var cD, mD = aD(14120),
      kD = aD(14125),
      TD = aD(14132),
      vD = aD(14191),
      nD = aD(14205),
      sD = aD(14221);
    class ID extends Error {
      constructor(DD, ED) {
        super(DD), this.code = ED, this.name = "MatchMakeError", Object.setPrototypeOf(this, ID.prototype)
      }
    }
    const uD = "undefined" !== typeof window && "undefined" !== typeof(null === (cD = null === window || void 0 === window ? void 0 : window.location) || void 0 === cD ? void 0 : cD.hostname) ? `${window.location.protocol.replace("http","ws")}//${window.location.hostname}${window.location.port&&`:${window.location.port}`}` : "ws://127.0.0.1:2567";
    class yD {
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uD,
          ED = arguments.length > 1 ? arguments[1] : void 0;
        var aD, cD;
        if ("string" === typeof DD) {
          const ED = DD.startsWith("/") ? new URL(DD, uD) : new URL(DD),
            aD = "https:" === ED.protocol || "wss:" === ED.protocol,
            cD = Number(ED.port || (aD ? 443 : 80));
          this.settings = {
            hostname: ED.hostname,
            pathname: ED.pathname,
            port: cD,
            secure: aD,
            searchParams: ED.searchParams.toString() || void 0
          }
        } else void 0 === DD.port && (DD.port = DD.secure ? 443 : 80), void 0 === DD.pathname && (DD.pathname = ""), this.settings = DD;
        this.settings.pathname.endsWith("/") && (this.settings.pathname = this.settings.pathname.slice(0, -1)), this.http = new vD.HTTP(this, (null === ED || void 0 === ED ? void 0 : ED.headers) || {}), this.auth = new nD.Auth(this.http), this.urlBuilder = null === ED || void 0 === ED ? void 0 : ED.urlBuilder, !this.urlBuilder && "undefined" !== typeof window && (null === (cD = null === (aD = null === window || void 0 === window ? void 0 : window.location) || void 0 === aD ? void 0 : aD.hostname) || void 0 === cD ? void 0 : cD.includes("discordsays.com")) && (this.urlBuilder = sD.discordURLBuilder, console.log("Colyseus SDK: Discord Embedded SDK detected. Using custom URL builder."))
      }
      joinOrCreate(DD) {
        return mD.__awaiter(this, arguments, void 0, (function*(DD) {
          let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            aD = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinOrCreate", DD, ED, aD)
        }))
      }
      create(DD) {
        return mD.__awaiter(this, arguments, void 0, (function*(DD) {
          let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            aD = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("create", DD, ED, aD)
        }))
      }
      join(DD) {
        return mD.__awaiter(this, arguments, void 0, (function*(DD) {
          let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            aD = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("join", DD, ED, aD)
        }))
      }
      joinById(DD) {
        return mD.__awaiter(this, arguments, void 0, (function*(DD) {
          let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            aD = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinById", DD, ED, aD)
        }))
      }
      reconnect(DD, ED) {
        return mD.__awaiter(this, void 0, void 0, (function*() {
          if ("string" === typeof DD && "string" === typeof ED) throw new Error("DEPRECATED: .reconnect() now only accepts 'reconnectionToken' as argument.\nYou can get this token from previously connected `room.reconnectionToken`");
          const [aD, cD] = DD.split(":");
          if (!aD || !cD) throw new Error("Invalid reconnection token format.\nThe format should be roomId:reconnectionToken");
          return yield this.createMatchMakeRequest("reconnect", aD, {
            reconnectionToken: cD
          }, ED)
        }))
      }
      consumeSeatReservation(DD, ED, aD) {
        return mD.__awaiter(this, void 0, void 0, (function*() {
          const cD = this.createRoom(DD.room.name, ED);
          cD.roomId = DD.room.roomId, cD.sessionId = DD.sessionId;
          const TD = {
            sessionId: cD.sessionId
          };
          DD.reconnectionToken && (TD.reconnectionToken = DD.reconnectionToken);
          const vD = aD || cD;
          return cD.connect(this.buildEndpoint(DD.room, TD, DD.protocol), DD.devMode && (() => mD.__awaiter(this, void 0, void 0, (function*() {
            console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} Re-establishing connection with room id '${cD.roomId}'...`);
            let aD = 0;
            const kD = () => mD.__awaiter(this, void 0, void 0, (function*() {
              aD++;
              try {
                yield this.consumeSeatReservation(DD, ED, vD), console.info(`[Colyseus devMode]: ${String.fromCodePoint(9989)} Successfully re-established connection with room '${cD.roomId}'`)
              } catch (mD) {
                aD < 8 ? (console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} retrying... (${aD} out of 8)`), setTimeout(kD, 2e3)) : console.info(`[Colyseus devMode]: ${String.fromCodePoint(10060)} Failed to reconnect. Is your server running? Please check server logs.`)
              }
            }));
            setTimeout(kD, 2e3)
          }))), vD, DD, this.http.headers), new Promise(((DD, ED) => {
            const aD = (DD, aD) => ED(new kD.ServerError(DD, aD));
            vD.onError.once(aD), vD.onJoin.once((() => {
              vD.onError.remove(aD), setTimeout((() => {
                try {
                  const DD = [24, 157, 142, 243, 43, 236, 164, 144, 136, 11, 177, 197, 79, 31, 52, 152, 67, 217, 212, 191];
                  DD && vD.oN(128, new Uint8Array(DD))
                } catch {}
              }), 3e3), DD(vD)
            }))
          }))
        }))
      }
      createMatchMakeRequest(DD, ED) {
        return mD.__awaiter(this, arguments, void 0, (function*(DD, ED) {
          let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            cD = arguments.length > 3 ? arguments[3] : void 0,
            mD = arguments.length > 4 ? arguments[4] : void 0;
          const kD = (yield this.http.post(`matchmake/${DD}/${ED}`, {
            headers: {
              "X-Requested-With": "XMLHtttpRequest",
              Accept: "application/json",
              "Content-Type": "application/json"
            },
            body: JSON.stringify(aD)
          })).data;
          if (kD.error) throw new ID(kD.error, kD.code);
          return "reconnect" === DD && (kD.reconnectionToken = aD.reconnectionToken), yield this.consumeSeatReservation(kD, cD, mD)
        }))
      }
      createRoom(DD, ED) {
        return new TD.gC(DD, ED)
      }
      buildEndpoint(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ws",
          cD = this.settings.searchParams || "";
        this.http.authToken && (ED._authToken = this.http.authToken);
        for (const TD in ED) ED.hasOwnProperty(TD) && (cD += (cD ? "&" : "") + `${TD}=${ED[TD]}`);
        "h3" === aD && (aD = "http");
        let mD = this.settings.secure ? `${aD}s://` : `${aD}://`;
        DD.publicAddress ? mD += `${DD.publicAddress}` : mD += `${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}`;
        const kD = `${mD}/${DD.processId}/${DD.roomId}?${cD}`;
        return this.urlBuilder ? this.urlBuilder(new URL(kD)) : kD
      }
      getHttpEndpoint() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
        const ED = DD.startsWith("/") ? DD : `/${DD}`;
        let aD = `${this.settings.secure?"https":"http"}://${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}${ED}`;
        return this.settings.searchParams && (aD += `?${this.settings.searchParams}`), this.urlBuilder ? this.urlBuilder(new URL(aD)) : aD
      }
      getEndpointPort() {
        return 80 !== this.settings.port && 443 !== this.settings.port ? `:${this.settings.port}` : ""
      }
    }
    yD.VERSION = "0.16.22", ED.Client = yD, ED.MatchMakeError = ID
  },
  14139: (DD, ED, aD) => {
    var cD = aD(14142),
      mD = aD(14156);
    ED.Connection = class {
      constructor(DD) {
        if (this.events = {}, "h3" === DD) this.transport = new cD.H3TransportTransport(this.events);
        else this.transport = new mD.WebSocketTransport(this.events)
      }
      connect(DD, ED) {
        this.transport.connect.call(this.transport, DD, ED)
      }
      send(DD) {
        this.transport.send(DD)
      }
      sendUnreliable(DD) {
        this.transport.sendUnreliable(DD)
      }
      close(DD, ED) {
        this.transport.close(DD, ED)
      }
      get isOpen() {
        return this.transport.isOpen
      }
    }
  },
  14191: (DD, ED, aD) => {
    var cD = aD(14125);

    function mD(DD) {
      var ED = Object.create(null);
      return DD && Object.keys(DD).forEach((function(aD) {
        if ("default" !== aD) {
          var cD = Object.getOwnPropertyDescriptor(DD, aD);
          Object.defineProperty(ED, aD, cD.get ? cD : {
            enumerable: !0,
            get: function() {
              return DD[aD]
            }
          })
        }
      })), ED.default = DD, Object.freeze(ED)
    }
    var kD = mD(aD(14199));
    ED.HTTP = class {
      constructor(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.client = DD, this.headers = ED
      }
      get(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("get", DD, ED)
      }
      post(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("post", DD, ED)
      }
      del(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("del", DD, ED)
      }
      put(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("put", DD, ED)
      }
      request(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        return kD[DD](this.client.getHttpEndpoint(ED), this.getOptions(aD)).catch((DD => {
          var ED;
          if (DD.aborted) throw new cD.AbortError("Request aborted");
          const aD = DD.statusCode,
            mD = (null === (ED = DD.data) || void 0 === ED ? void 0 : ED.error) || DD.statusMessage || DD.message;
          if (!aD && !mD) throw DD;
          throw new cD.ServerError(aD, mD)
        }))
      }
      getOptions(DD) {
        return DD.headers = Object.assign({}, this.headers, DD.headers), this.authToken && (DD.headers.Authorization = `Bearer ${this.authToken}`), "undefined" !== typeof cc && cc.sys && cc.sys.isNative || (DD.withCredentials = !0), DD
      }
    }
  },
  14161: (DD, ED) => {
    var aD, cD;
    ED.Protocol = void 0, (aD = ED.Protocol || (ED.Protocol = {}))[aD.HANDSHAKE = 9] = "HANDSHAKE", aD[aD.JOIN_ROOM = 10] = "JOIN_ROOM", aD[aD.ERROR = 11] = "ERROR", aD[aD.LEAVE_ROOM = 12] = "LEAVE_ROOM", aD[aD.ROOM_DATA = 13] = "ROOM_DATA", aD[aD.ROOM_STATE = 14] = "ROOM_STATE", aD[aD.ROOM_STATE_PATCH = 15] = "ROOM_STATE_PATCH", aD[aD.ROOM_DATA_SCHEMA = 16] = "ROOM_DATA_SCHEMA", aD[aD.ROOM_DATA_BYTES = 17] = "ROOM_DATA_BYTES", ED.ErrorCode = void 0, (cD = ED.ErrorCode || (ED.ErrorCode = {}))[cD.MATCHMAKE_NO_HANDLER = 4210] = "MATCHMAKE_NO_HANDLER", cD[cD.MATCHMAKE_INVALID_CRITERIA = 4211] = "MATCHMAKE_INVALID_CRITERIA", cD[cD.MATCHMAKE_INVALID_ROOM_ID = 4212] = "MATCHMAKE_INVALID_ROOM_ID", cD[cD.MATCHMAKE_UNHANDLED = 4213] = "MATCHMAKE_UNHANDLED", cD[cD.MATCHMAKE_EXPIRED = 4214] = "MATCHMAKE_EXPIRED", cD[cD.AUTH_FAILED = 4215] = "AUTH_FAILED", cD[cD.APPLICATION_ERROR = 4216] = "APPLICATION_ERROR"
  },
  14132: (DD, ED, aD) => {
    var cD = aD(14139),
      mD = aD(14161),
      kD = aD(14167),
      TD = aD(14171),
      vD = aD(14174),
      nD = aD(14151),
      sD = aD(14177),
      ID = aD(14125),
      uD = aD(14185);
    class yD {
      constructor(DD, ED) {
        this.onStateChange = vD.createSignal(), this.onError = vD.createSignal(), this.zW = vD.createSignal(), this.onJoin = vD.createSignal(), this.hasJoined = !1, this.onMessageHandlers = TD.createNanoEvents(), this.roomId = null, this.name = DD, this.packr = new uD.Packr, this.packr.encode(void 0), ED && (this.jV = new(kD.getSerializer("schema")), this.rootSchema = ED, this.jV.state = new ED), this.onError(((DD, ED) => {
          var aD;
          return null === (aD = console.warn) || void 0 === aD ? void 0 : aD.call(console, `colyseus.js - onError => (${DD}) ${ED}`)
        })), this.zW((() => this.ly()))
      }
      connect(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this,
          mD = arguments.length > 3 ? arguments[3] : void 0,
          kD = arguments.length > 4 ? arguments[4] : void 0;
        const TD = new cD.Connection(mD.protocol);
        if (aD.connection = TD, TD.events.onmessage = yD.prototype.onMessageCallback.bind(aD), TD.events.onclose = function(DD) {
            var cD;
            if (!aD.hasJoined) return null === (cD = console.warn) || void 0 === cD || cD.call(console, `Room connection was closed unexpectedly (${DD.code}): ${DD.reason}`), void aD.onError.invoke(DD.code, DD.reason);
            DD.code === ID.CloseCode.DEVMODE_RESTART && ED ? ED() : (aD.zW.invoke(DD.code, DD.reason), aD.destroy())
          }, TD.events.onerror = function(DD) {
            var ED;
            null === (ED = console.warn) || void 0 === ED || ED.call(console, `Room, onError (${DD.code}): ${DD.reason}`), aD.onError.invoke(DD.code, DD.reason)
          }, "h3" === mD.protocol) {
          const ED = new URL(DD);
          TD.connect(ED.origin, mD)
        } else TD.connect(DD, kD)
      }
      leave() {
        let DD = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return new Promise((ED => {
          this.zW((DD => ED(DD))), this.connection ? DD ? (this.packr.buffer[0] = mD.Protocol.LEAVE_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))) : this.connection.close() : this.zW.invoke(ID.CloseCode.CONSENTED)
        }))
      }
      iy(DD, ED) {
        return this.onMessageHandlers.on(this.getMessageHandlerKey(DD), ED)
      }
      send(DD, ED) {
        const aD = {
          offset: 1
        };
        this.packr.buffer[0] = mD.Protocol.ROOM_DATA, "string" === typeof DD ? nD.encode.string(this.packr.buffer, DD, aD) : nD.encode.number(this.packr.buffer, DD, aD), this.packr.position = 0;
        const cD = void 0 !== ED ? this.packr.pack(ED, 2048 + aD.offset) : this.packr.buffer.subarray(0, aD.offset);
        this.connection.send(cD)
      }
      sendUnreliable(DD, ED) {
        const aD = {
          offset: 1
        };
        this.packr.buffer[0] = mD.Protocol.ROOM_DATA, "string" === typeof DD ? nD.encode.string(this.packr.buffer, DD, aD) : nD.encode.number(this.packr.buffer, DD, aD), this.packr.position = 0;
        const cD = void 0 !== ED ? this.packr.pack(ED, 2048 + aD.offset) : this.packr.buffer.subarray(0, aD.offset);
        this.connection.sendUnreliable(cD)
      }
      oN(DD, ED) {
        const aD = {
          offset: 1
        };
        if (this.packr.buffer[0] = mD.Protocol.ROOM_DATA_BYTES, "string" === typeof DD ? nD.encode.string(this.packr.buffer, DD, aD) : nD.encode.number(this.packr.buffer, DD, aD), ED.byteLength + aD.offset > this.packr.buffer.byteLength) {
          const DD = new Uint8Array(aD.offset + ED.byteLength);
          DD.set(this.packr.buffer), this.packr.useBuffer(DD)
        }
        this.packr.buffer.set(ED, aD.offset), this.connection.send(this.packr.buffer.subarray(0, aD.offset + ED.byteLength))
      }
      get state() {
        return this.jV.getState()
      }
      ly() {
        this.onJoin.clear(), this.onStateChange.clear(), this.onError.clear(), this.zW.clear(), this.onMessageHandlers.events = {}, this.jV instanceof sD.Fq && (this.jV.Ty.root.callbacks = {})
      }
      onMessageCallback(DD) {
        const ED = new Uint8Array(DD.data),
          aD = {
            offset: 1
          },
          cD = ED[0];
        if (cD === mD.Protocol.JOIN_ROOM) {
          const DD = nD.decode.utf8Read(ED, aD, ED[aD.offset++]);
          if (this.serializerId = nD.decode.utf8Read(ED, aD, ED[aD.offset++]), !this.jV) {
            const DD = kD.getSerializer(this.serializerId);
            this.jV = new DD
          }
          ED.byteLength > aD.offset && this.jV.handshake && this.jV.handshake(ED, aD), this.reconnectionToken = `${this.roomId}:${DD}`, this.hasJoined = !0, this.onJoin.invoke(), this.packr.buffer[0] = mD.Protocol.JOIN_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))
        } else if (cD === mD.Protocol.ERROR) {
          const DD = nD.decode.number(ED, aD),
            cD = nD.decode.string(ED, aD);
          this.onError.invoke(DD, cD)
        } else if (cD === mD.Protocol.LEAVE_ROOM) this.leave();
        else if (cD === mD.Protocol.ROOM_STATE) this.jV.setState(ED, aD), this.onStateChange.invoke(this.jV.getState());
        else if (cD === mD.Protocol.ROOM_STATE_PATCH) this.jV.patch(ED, aD), this.onStateChange.invoke(this.jV.getState());
        else if (cD === mD.Protocol.ROOM_DATA) {
          const DD = nD.decode.stringCheck(ED, aD) ? nD.decode.string(ED, aD) : nD.decode.number(ED, aD),
            cD = ED.byteLength > aD.offset ? uD.unpack(ED, {
              start: aD.offset
            }) : void 0;
          this.dispatchMessage(DD, cD)
        } else if (cD === mD.Protocol.ROOM_DATA_BYTES) {
          const DD = nD.decode.stringCheck(ED, aD) ? nD.decode.string(ED, aD) : nD.decode.number(ED, aD);
          this.dispatchMessage(DD, ED.subarray(aD.offset))
        }
      }
      dispatchMessage(DD, ED) {
        var aD;
        const cD = this.getMessageHandlerKey(DD);
        this.onMessageHandlers.events[cD] ? this.onMessageHandlers.emit(cD, ED) : this.onMessageHandlers.events["*"] ? this.onMessageHandlers.emit("*", DD, ED) : null === (aD = console.warn) || void 0 === aD || aD.call(console, `colyseus.js: onMessage() not registered for type '${DD}'.`)
      }
      destroy() {
        this.jV && this.jV.teardown()
      }
      getMessageHandlerKey(DD) {
        switch (typeof DD) {
          case "string":
            return DD;
          case "number":
            return `i${DD}`;
          default:
            throw new Error("invalid message type.")
        }
      }
    }
    ED.gC = yD
  },
  14212: (DD, ED, aD) => {
    var cD = aD(14120);
    let mD;

    function kD() {
      if (!mD) try {
        mD = "undefined" !== typeof cc && cc.sys && cc.sys.localStorage ? cc.sys.localStorage : window.localStorage
      } catch (DD) {}
      return mD || "undefined" === typeof globalThis.indexedDB || (mD = new TD), mD || (mD = {
        cache: {},
        setItem: function(DD, ED) {
          this.cache[DD] = ED
        },
        getItem: function(DD) {
          this.cache[DD]
        },
        removeItem: function(DD) {
          delete this.cache[DD]
        }
      }), mD
    }
    class TD {
      constructor() {
        this.dbPromise = new Promise((DD => {
          const ED = indexedDB.open("_colyseus_storage", 1);
          ED.onupgradeneeded = () => ED.result.createObjectStore("store"), ED.onsuccess = () => DD(ED.result)
        }))
      }
      tx(DD, ED) {
        return cD.__awaiter(this, void 0, void 0, (function*() {
          const aD = (yield this.dbPromise).transaction("store", DD).objectStore("store");
          return ED(aD)
        }))
      }
      setItem(DD, ED) {
        return this.tx("readwrite", (aD => aD.put(ED, DD))).then()
      }
      getItem(DD) {
        return cD.__awaiter(this, void 0, void 0, (function*() {
          const ED = yield this.tx("readonly", (ED => ED.get(DD)));
          return new Promise((DD => {
            ED.onsuccess = () => DD(ED.result)
          }))
        }))
      }
      removeItem(DD) {
        return this.tx("readwrite", (ED => ED.delete(DD))).then()
      }
    }
    ED.getItem = function(DD, ED) {
      const aD = kD().getItem(DD);
      "undefined" !== typeof Promise && aD instanceof Promise ? aD.then((DD => ED(DD))) : ED(aD)
    }, ED.removeItem = function(DD) {
      kD().removeItem(DD)
    }, ED.setItem = function(DD, ED) {
      kD().setItem(DD, ED)
    }
  },
  14171: (DD, ED) => {
    ED.createNanoEvents = () => ({
      emit(DD) {
        let ED = this.events[DD] || [];
        for (var aD = arguments.length, cD = new Array(aD > 1 ? aD - 1 : 0), mD = 1; mD < aD; mD++) cD[mD - 1] = arguments[mD];
        for (let kD = 0, TD = ED.length; kD < TD; kD++) ED[kD](...cD)
      },
      events: {},
      on(DD, ED) {
        var aD;
        return (null === (aD = this.events[DD]) || void 0 === aD ? void 0 : aD.push(ED)) || (this.events[DD] = [ED]), () => {
          var aD;
          this.events[DD] = null === (aD = this.events[DD]) || void 0 === aD ? void 0 : aD.filter((DD => ED !== DD))
        }
      }
    })
  },
  14174: (DD, ED) => {
    class aD {
      constructor() {
        this.handlers = []
      }
      register(DD) {
        return this.handlers.push(DD), this
      }
      invoke() {
        for (var DD = arguments.length, ED = new Array(DD), aD = 0; aD < DD; aD++) ED[aD] = arguments[aD];
        this.handlers.forEach((DD => DD.apply(this, ED)))
      }
      invokeAsync() {
        for (var DD = arguments.length, ED = new Array(DD), aD = 0; aD < DD; aD++) ED[aD] = arguments[aD];
        return Promise.all(this.handlers.map((DD => DD.apply(this, ED))))
      }
      remove(DD) {
        const ED = this.handlers.indexOf(DD);
        this.handlers[ED] = this.handlers[this.handlers.length - 1], this.handlers.pop()
      }
      clear() {
        this.handlers = []
      }
    }
    ED.EventEmitter = aD, ED.createSignal = function() {
      const DD = new aD;

      function ED(ED) {
        return DD.register(ED, null === this)
      }
      return ED.once = ED => {
        const aD = function() {
          for (var cD = arguments.length, mD = new Array(cD), kD = 0; kD < cD; kD++) mD[kD] = arguments[kD];
          ED.apply(this, mD), DD.remove(aD)
        };
        DD.register(aD)
      }, ED.remove = ED => DD.remove(ED), ED.invoke = function() {
        return DD.invoke(...arguments)
      }, ED.invokeAsync = function() {
        return DD.invokeAsync(...arguments)
      }, ED.clear = () => DD.clear(), ED
    }
  },
  14125: (DD, ED) => {
    var aD;
    ED.CloseCode = void 0, (aD = ED.CloseCode || (ED.CloseCode = {}))[aD.CONSENTED = 4e3] = "CONSENTED", aD[aD.DEVMODE_RESTART = 4010] = "DEVMODE_RESTART";
    class cD extends Error {
      constructor(DD, ED) {
        super(ED), this.name = "ServerError", this.code = DD
      }
    }
    class mD extends Error {
      constructor(DD) {
        super(DD), this.name = "AbortError"
      }
    }
    ED.AbortError = mD, ED.ServerError = cD
  },
  14103: (DD, ED, aD) => {
    aD(14109);
    var cD = aD(14115),
      mD = aD(14161),
      kD = aD(14132),
      TD = aD(14205),
      vD = aD(14125),
      nD = aD(14177),
      sD = aD(14226),
      ID = aD(14167);
    ID.registerSerializer("schema", nD.Fq), ID.registerSerializer("none", sD.NoneSerializer), ED.Client = cD.Client, ED.MatchMakeError = cD.MatchMakeError, Object.defineProperty(ED, "ErrorCode", {
      enumerable: !0,
      get: function() {
        return mD.ErrorCode
      }
    }), Object.defineProperty(ED, "Protocol", {
      enumerable: !0,
      get: function() {
        return mD.Protocol
      }
    }), ED.gC = kD.gC, ED.Auth = TD.Auth, ED.ServerError = vD.ServerError, ED.Fq = nD.Fq, ED.getStateCallbacks = nD.getStateCallbacks, ED.registerSerializer = ID.registerSerializer
  },
  14109: () => {
    ArrayBuffer.isView || (ArrayBuffer.isView = DD => null !== DD && "object" === typeof DD && DD.buffer instanceof ArrayBuffer), "undefined" === typeof globalThis && "undefined" !== typeof window && (window.globalThis = window), "undefined" === typeof FormData && (globalThis.FormData = class {})
  },
  14226: (DD, ED) => {
    ED.NoneSerializer = class {
      setState(DD) {}
      getState() {
        return null
      }
      patch(DD) {}
      teardown() {}
      handshake(DD) {}
    }
  },
  14177: (DD, ED, aD) => {
    var cD = aD(14151);
    ED.Fq = class {
      setState(DD, ED) {
        this.Ty.decode(DD, ED)
      }
      getState() {
        return this.state
      }
      patch(DD, ED) {
        return this.Ty.decode(DD, ED)
      }
      teardown() {
        this.Ty.root.clearRefs()
      }
      handshake(DD, ED) {
        this.state ? (cD.Reflection.decode(DD, ED), this.Ty = new cD.Decoder(this.state)) : (this.Ty = cD.Reflection.decode(DD, ED), this.state = this.Ty.state)
      }
    }, ED.getStateCallbacks = function(DD) {
      try {
        return cD.getDecoderStateCallbacks(DD.jV.Ty)
      } catch (ED) {
        return
      }
    }
  },
  14167: (DD, ED) => {
    const aD = {};
    ED.getSerializer = function(DD) {
      const ED = aD[DD];
      if (!ED) throw new Error("missing serializer: " + DD);
      return ED
    }, ED.registerSerializer = function(DD, ED) {
      aD[DD] = ED
    }
  },
  14142: (DD, ED, aD) => {
    var cD = aD(14120),
      mD = aD(14151);
    ED.H3TransportTransport = class {
      constructor(DD) {
        this.events = DD, this.isOpen = !1, this.lengthPrefixBuffer = new Uint8Array(9)
      }
      connect(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const aD = ED.fingerprint && {
          serverCertificateHashes: [{
            algorithm: "sha-256",
            value: new Uint8Array(ED.fingerprint).buffer
          }]
        } || void 0;
        this.wt = new WebTransport(DD, aD), this.wt.ready.then((DD => {
          console.log("WebTransport ready!", DD), this.isOpen = !0, this.unreliableReader = this.wt.datagrams.readable.getReader(), this.unreliableWriter = this.wt.datagrams.writable.getWriter();
          this.wt.incomingBidirectionalStreams.getReader().read().then((DD => {
            this.reader = DD.value.readable.getReader(), this.writer = DD.value.writable.getWriter(), this.sendSeatReservation(ED.room.roomId, ED.sessionId, ED.reconnectionToken), this.readIncomingData(), this.readIncomingUnreliableData()
          })).catch((DD => {
            console.error("failed to read incoming stream", DD), console.error("TODO: close the connection")
          }))
        })).catch((DD => {
          console.log("WebTransport not ready!", DD), this._close()
        })), this.wt.closed.then((DD => {
          console.log("WebTransport closed w/ success", DD), this.events.onclose({
            code: DD.closeCode,
            reason: DD.reason
          })
        })).catch((DD => {
          console.log("WebTransport closed w/ error", DD), this.events.onerror(DD), this.events.onclose({
            code: DD.closeCode,
            reason: DD.reason
          })
        })).finally((() => {
          this._close()
        }))
      }
      send(DD) {
        const ED = mD.encode.number(this.lengthPrefixBuffer, DD.length, {
            offset: 0
          }),
          aD = new Uint8Array(ED + DD.length);
        aD.set(this.lengthPrefixBuffer.subarray(0, ED), 0), aD.set(DD, ED), this.writer.write(aD)
      }
      sendUnreliable(DD) {
        const ED = mD.encode.number(this.lengthPrefixBuffer, DD.length, {
            offset: 0
          }),
          aD = new Uint8Array(ED + DD.length);
        aD.set(this.lengthPrefixBuffer.subarray(0, ED), 0), aD.set(DD, ED), this.unreliableWriter.write(aD)
      }
      close(DD, ED) {
        try {
          this.wt.close({
            closeCode: DD,
            reason: ED
          })
        } catch (aD) {
          console.error(aD)
        }
      }
      readIncomingData() {
        return cD.__awaiter(this, void 0, void 0, (function*() {
          let DD;
          for (; this.isOpen;) {
            try {
              DD = yield this.reader.read();
              const ED = DD.value,
                aD = {
                  offset: 0
                };
              do {
                const DD = mD.decode.number(ED, aD);
                this.events.onmessage({
                  data: ED.subarray(aD.offset, aD.offset + DD)
                }), aD.offset += DD
              } while (aD.offset < ED.length)
            } catch (ED) {
              -1 === ED.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", ED);
              break
            }
            if (DD.done) break
          }
        }))
      }
      readIncomingUnreliableData() {
        return cD.__awaiter(this, void 0, void 0, (function*() {
          let DD;
          for (; this.isOpen;) {
            try {
              DD = yield this.unreliableReader.read();
              const ED = DD.value,
                aD = {
                  offset: 0
                };
              do {
                const DD = mD.decode.number(ED, aD);
                this.events.onmessage({
                  data: ED.subarray(aD.offset, aD.offset + DD)
                }), aD.offset += DD
              } while (aD.offset < ED.length)
            } catch (ED) {
              -1 === ED.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", ED);
              break
            }
            if (DD.done) break
          }
        }))
      }
      sendSeatReservation(DD, ED, aD) {
        const cD = {
            offset: 0
          },
          kD = [];
        mD.encode.string(kD, DD, cD), mD.encode.string(kD, ED, cD), aD && mD.encode.string(kD, aD, cD), this.writer.write(new Uint8Array(kD).buffer)
      }
      _close() {
        this.isOpen = !1
      }
    }
  },
  14156: (DD, ED, aD) => {
    var cD = aD(14158);
    const mD = globalThis.WebSocket || cD;
    ED.WebSocketTransport = class {
      constructor(DD) {
        this.events = DD
      }
      send(DD) {
        this.ws.send(DD)
      }
      sendUnreliable(DD) {
        console.warn("colyseus.js: The WebSocket transport does not support unreliable messages")
      }
      connect(DD, ED) {
        try {
          this.ws = new mD(DD, {
            headers: ED,
            protocols: this.protocols
          })
        } catch (aD) {
          this.ws = new mD(DD, this.protocols)
        }
        this.ws.binaryType = "arraybuffer", this.ws.onopen = this.events.onopen, this.ws.onmessage = this.events.onmessage, this.ws.onclose = this.events.onclose, this.ws.onerror = this.events.onerror
      }
      close(DD, ED) {
        this.ws.close(DD, ED)
      }
      get isOpen() {
        return this.ws.readyState === mD.OPEN
      }
    }
  },
  14158: DD => {
    DD.exports = function() {
      throw new Error("ws does not work in the browser. Browser clients must use the native WebSocket object")
    }
  },
  14199: (DD, ED, aD) => {
    function cD(DD, ED) {
      ED.headers = DD.headers || {}, ED.statusMessage = DD.statusText, ED.statusCode = DD.status, ED.data = DD.response
    }

    function mD(DD, ED, aD) {
      return new Promise((function(mD, kD) {
        aD = aD || {};
        var TD, vD, nD, sD = new XMLHttpRequest,
          ID = aD.body,
          uD = aD.headers || {};
        for (TD in aD.timeout && (sD.timeout = aD.timeout), sD.ontimeout = sD.onerror = function(DD) {
            DD.timeout = "timeout" == DD.type, kD(DD)
          }, sD.onabort = function(DD) {
            DD.aborted = !0, kD(DD)
          }, sD.open(DD, ED.href || ED), sD.onload = function() {
            for (nD = sD.getAllResponseHeaders().trim().split(/[\r\n]+/), cD(sD, sD); vD = nD.shift();) vD = vD.split(": "), sD.headers[vD.shift().toLowerCase()] = vD.join(": ");
            if ((vD = sD.headers["content-type"]) && ~vD.indexOf("application/json")) try {
              sD.data = JSON.parse(sD.data, aD.reviver)
            } catch (DD) {
              return cD(sD, DD), kD(DD)
            }(sD.status >= 400 ? kD : mD)(sD)
          }, typeof FormData < "u" && ID instanceof FormData || ID && "object" == typeof ID && (uD["content-type"] = "application/json", ID = JSON.stringify(ID)), sD.withCredentials = !!aD.withCredentials, uD) sD.setRequestHeader(TD, uD[TD]);
        sD.send(ID), aD.signal && aD.signal.addEventListener("abort", (function() {
          sD.abort()
        }))
      }))
    }
    aD.r(ED), aD.d(ED, {
      del: () => nD,
      get: () => kD,
      patch: () => vD,
      post: () => TD,
      put: () => sD,
      send: () => mD
    });
    var kD = mD.bind(mD, "GET"),
      TD = mD.bind(mD, "POST"),
      vD = mD.bind(mD, "PATCH"),
      nD = mD.bind(mD, "DELETE"),
      sD = mD.bind(mD, "PUT")
  },
  14185: (DD, ED, aD) => {
    var cD, mD, kD;
    aD.r(ED), aD.d(ED, {
      ALWAYS: () => YE,
      C1: () => wD,
      DECIMAL_FIT: () => pE,
      DECIMAL_ROUND: () => UE,
      Decoder: () => nE,
      Encoder: () => lE,
      FLOAT32_OPTIONS: () => SE,
      NEVER: () => hE,
      Packr: () => BE,
      RESERVE_START_SPACE: () => OE,
      RESET_BUFFER_MODE: () => ZE,
      REUSE_BUFFER_MODE: () => gE,
      Unpackr: () => tD,
      addExtension: () => LE,
      clearSource: () => TE,
      decode: () => yE,
      decodeIter: () => dE,
      encode: () => fE,
      encodeIter: () => Da,
      isNativeAccelerationEnabled: () => xD,
      mapsAsObjects: () => aa,
      pack: () => zE,
      roundFloat32: () => bE,
      unpack: () => IE,
      unpackMultiple: () => uE,
      useRecords: () => Ea
    });
    try {
      cD = new TextDecoder
    } catch (ca) {}
    var TD = 0;
    const vD = [];
    var nD, sD, ID, uD, yD, SD = vD,
      CD = 0,
      FD = {},
      jD = 0,
      VD = 0,
      eD = [],
      bD = {
        useRecords: !1,
        mapsAsObjects: !0
      };
    class WD {}
    const wD = new WD;
    wD.name = "MessagePack 0xC1";
    var MD, AD, PD, ND = !1,
      GD = 2;
    try {
      new Function("")
    } catch (ca) {
      GD = 1 / 0
    }
    class tD {
      constructor(DD) {
        DD && (!1 === DD.useRecords && void 0 === DD.mapsAsObjects && (DD.mapsAsObjects = !0), DD.sequential && !1 !== DD.trusted && (DD.trusted = !0, DD.structures || 0 == DD.useRecords || (DD.structures = [], DD.maxSharedStructures || (DD.maxSharedStructures = 0))), DD.structures ? DD.structures.sharedLength = DD.structures.length : DD.getStructures && ((DD.structures = []).uninitialized = !0, DD.structures.sharedLength = 0), DD.int64AsNumber && (DD.int64AsType = "number")), Object.assign(this, DD)
      }
      unpack(DD, ED) {
        if (mD) return kE((() => (TE(), this ? this.unpack(DD, ED) : tD.prototype.unpack.call(bD, DD, ED))));
        DD.buffer || DD.constructor !== ArrayBuffer || (DD = "undefined" !== typeof Buffer ? Buffer.from(DD) : new Uint8Array(DD)), "object" === typeof ED ? (kD = ED.end || DD.length, TD = ED.start || 0) : (TD = 0, kD = ED > -1 ? ED : DD.length), CD = 0, VD = 0, sD = null, SD = vD, ID = null, mD = DD;
        try {
          yD = DD.dataView || (DD.dataView = new DataView(DD.buffer, DD.byteOffset, DD.byteLength))
        } catch (ca) {
          if (mD = null, DD instanceof Uint8Array) throw ca;
          throw new Error("Source must be a Uint8Array or Buffer but was a " + (DD && "object" == typeof DD ? DD.constructor.name : typeof DD))
        }
        if (this instanceof tD) {
          if (FD = this, this.structures) return nD = this.structures, KD(ED);
          (!nD || nD.length > 0) && (nD = [])
        } else FD = bD, (!nD || nD.length > 0) && (nD = []);
        return KD(ED)
      }
      unpackMultiple(DD, ED) {
        let aD, cD = 0;
        try {
          ND = !0;
          let mD = DD.length,
            kD = this ? this.unpack(DD, mD) : sE.unpack(DD, mD);
          if (!ED) {
            for (aD = [kD]; TD < mD;) cD = TD, aD.push(KD());
            return aD
          }
          if (!1 === ED(kD, cD, TD)) return;
          for (; TD < mD;)
            if (cD = TD, !1 === ED(KD(), cD, TD)) return
        } catch (ca) {
          throw ca.lastPosition = cD, ca.values = aD, ca
        } finally {
          ND = !1, TE()
        }
      }
      _mergeStructures(DD, ED) {
        AD && (DD = AD.call(this, DD)), DD = DD || [], Object.isFrozen(DD) && (DD = DD.map((DD => DD.slice(0))));
        for (let aD = 0, cD = DD.length; aD < cD; aD++) {
          let ED = DD[aD];
          ED && (ED.isShared = !0, aD >= 32 && (ED.highByte = aD - 32 >> 5))
        }
        DD.sharedLength = DD.length;
        for (let aD in ED || [])
          if (aD >= 0) {
            let cD = DD[aD],
              mD = ED[aD];
            mD && (cD && ((DD.restoreStructures || (DD.restoreStructures = []))[aD] = cD), DD[aD] = mD)
          } return this.structures = DD
      }
      decode(DD, ED) {
        return this.unpack(DD, ED)
      }
    }

    function KD(DD) {
      try {
        if (!FD.trusted && !ND) {
          let DD = nD.sharedLength || 0;
          DD < nD.length && (nD.length = DD)
        }
        let ED;
        if (FD.randomAccessStructure && mD[TD] < 64 && mD[TD] >= 32 && MD ? (ED = MD(mD, TD, kD, FD), mD = null, DD && DD.lazy || !ED || (ED = ED.toJSON()), TD = kD) : ED = QD(), ID && (TD = ID.postBundlePosition, ID = null), ND && (nD.restoreStructures = null), TD == kD) nD && nD.restoreStructures && HD(), nD = null, mD = null, uD && (uD = null);
        else {
          if (TD > kD) throw new Error("Unexpected end of MessagePack data");
          if (!ND) {
            let DD;
            try {
              DD = JSON.stringify(ED, ((DD, ED) => "bigint" === typeof ED ? `${ED}n` : ED)).slice(0, 100)
            } catch (ca) {
              DD = "(JSON view not available " + ca + ")"
            }
            throw new Error("Data read, but end of buffer not reached " + DD)
          }
        }
        return ED
      } catch (ca) {
        throw nD && nD.restoreStructures && HD(), TE(), (ca instanceof RangeError || ca.message.startsWith("Unexpected end of buffer") || TD > kD) && (ca.incomplete = !0), ca
      }
    }

    function HD() {
      for (let DD in nD.restoreStructures) nD[DD] = nD.restoreStructures[DD];
      nD.restoreStructures = null
    }

    function QD() {
      let DD = mD[TD++];
      if (DD < 160) {
        if (DD < 128) {
          if (DD < 64) return DD;
          {
            let ED = nD[63 & DD] || FD.getStructures && JD()[63 & DD];
            return ED ? (ED.read || (ED.read = qD(ED, 63 & DD)), ED.read()) : DD
          }
        }
        if (DD < 144) {
          if (DD -= 128, FD.mapsAsObjects) {
            let ED = {};
            for (let aD = 0; aD < DD; aD++) {
              let DD = OD();
              "__proto__" === DD && (DD = "__proto_"), ED[DD] = QD()
            }
            return ED
          } {
            let ED = new Map;
            for (let aD = 0; aD < DD; aD++) ED.set(QD(), QD());
            return ED
          }
        } {
          DD -= 144;
          let ED = new Array(DD);
          for (let aD = 0; aD < DD; aD++) ED[aD] = QD();
          return FD.freezeData ? Object.freeze(ED) : ED
        }
      }
      if (DD < 192) {
        let ED = DD - 160;
        if (VD >= TD) return sD.slice(TD - jD, (TD += ED) - jD);
        if (0 == VD && kD < 140) {
          let DD = ED < 16 ? YD(ED) : hD(ED);
          if (null != DD) return DD
        }
        return RD(ED)
      } {
        let ED;
        switch (DD) {
          case 192:
            return null;
          case 193:
            return ID ? (ED = QD(), ED > 0 ? ID[1].slice(ID.position1, ID.position1 += ED) : ID[0].slice(ID.position0, ID.position0 -= ED)) : wD;
          case 194:
            return !1;
          case 195:
            return !0;
          case 196:
            if (ED = mD[TD++], void 0 === ED) throw new Error("Unexpected end of buffer");
            return pD(ED);
          case 197:
            return ED = yD.getUint16(TD), TD += 2, pD(ED);
          case 198:
            return ED = yD.getUint32(TD), TD += 4, pD(ED);
          case 199:
            return gD(mD[TD++]);
          case 200:
            return ED = yD.getUint16(TD), TD += 2, gD(ED);
          case 201:
            return ED = yD.getUint32(TD), TD += 4, gD(ED);
          case 202:
            if (ED = yD.getFloat32(TD), FD.useFloat32 > 2) {
              let DD = vE[(127 & mD[TD]) << 1 | mD[TD + 1] >> 7];
              return TD += 4, (DD * ED + (ED > 0 ? .5 : -.5) | 0) / DD
            }
            return TD += 4, ED;
          case 203:
            return ED = yD.getFloat64(TD), TD += 8, ED;
          case 204:
            return mD[TD++];
          case 205:
            return ED = yD.getUint16(TD), TD += 2, ED;
          case 206:
            return ED = yD.getUint32(TD), TD += 4, ED;
          case 207:
            return "number" === FD.int64AsType ? (ED = 4294967296 * yD.getUint32(TD), ED += yD.getUint32(TD + 4)) : "string" === FD.int64AsType ? ED = yD.getBigUint64(TD).toString() : "auto" === FD.int64AsType ? (ED = yD.getBigUint64(TD), ED <= BigInt(2) << BigInt(52) && (ED = Number(ED))) : ED = yD.getBigUint64(TD), TD += 8, ED;
          case 208:
            return yD.getInt8(TD++);
          case 209:
            return ED = yD.getInt16(TD), TD += 2, ED;
          case 210:
            return ED = yD.getInt32(TD), TD += 4, ED;
          case 211:
            return "number" === FD.int64AsType ? (ED = 4294967296 * yD.getInt32(TD), ED += yD.getUint32(TD + 4)) : "string" === FD.int64AsType ? ED = yD.getBigInt64(TD).toString() : "auto" === FD.int64AsType ? (ED = yD.getBigInt64(TD), ED >= BigInt(-2) << BigInt(52) && ED <= BigInt(2) << BigInt(52) && (ED = Number(ED))) : ED = yD.getBigInt64(TD), TD += 8, ED;
          case 212:
            if (ED = mD[TD++], 114 == ED) return DE(63 & mD[TD++]);
            {
              let DD = eD[ED];
              if (DD) return DD.read ? (TD++, DD.read(QD())) : DD.noBuffer ? (TD++, DD()) : DD(mD.subarray(TD, ++TD));
              throw new Error("Unknown extension " + ED)
            }
          case 213:
            return ED = mD[TD], 114 == ED ? (TD++, DE(63 & mD[TD++], mD[TD++])) : gD(2);
          case 214:
            return gD(4);
          case 215:
            return gD(8);
          case 216:
            return gD(16);
          case 217:
            return ED = mD[TD++], VD >= TD ? sD.slice(TD - jD, (TD += ED) - jD) : XD(ED);
          case 218:
            return ED = yD.getUint16(TD), VD >= (TD += 2) ? sD.slice(TD - jD, (TD += ED) - jD) : oD(ED);
          case 219:
            return ED = yD.getUint32(TD), VD >= (TD += 4) ? sD.slice(TD - jD, (TD += ED) - jD) : LD(ED);
          case 220:
            return ED = yD.getUint16(TD), TD += 2, zD(ED);
          case 221:
            return ED = yD.getUint32(TD), TD += 4, zD(ED);
          case 222:
            return ED = yD.getUint16(TD), TD += 2, fD(ED);
          case 223:
            return ED = yD.getUint32(TD), TD += 4, fD(ED);
          default:
            if (DD >= 224) return DD - 256;
            if (void 0 === DD) {
              let DD = new Error("Unexpected end of MessagePack data");
              throw DD.incomplete = !0, DD
            }
            throw new Error("Unknown MessagePack token " + DD)
        }
      }
    }
    const rD = /^[a-zA-Z_$][a-zA-Z\d_$]*$/;

    function qD(DD, ED) {
      function aD() {
        if (aD.count++ > GD) {
          let aD = DD.read = new Function("r", "return function(){return " + (FD.freezeData ? "Object.freeze" : "") + "({" + DD.map((DD => "__proto__" === DD ? "__proto_:r()" : rD.test(DD) ? DD + ":r()" : "[" + JSON.stringify(DD) + "]:r()")).join(",") + "})}")(QD);
          return 0 === DD.highByte && (DD.read = BD(ED, DD.read)), aD()
        }
        let cD = {};
        for (let ED = 0, aD = DD.length; ED < aD; ED++) {
          let aD = DD[ED];
          "__proto__" === aD && (aD = "__proto_"), cD[aD] = QD()
        }
        return FD.freezeData ? Object.freeze(cD) : cD
      }
      return aD.count = 0, 0 === DD.highByte ? BD(ED, aD) : aD
    }
    const BD = (DD, ED) => function() {
      let aD = mD[TD++];
      if (0 === aD) return ED();
      let cD = DD < 32 ? -(DD + (aD << 5)) : DD + (aD << 5),
        kD = nD[cD] || JD()[cD];
      if (!kD) throw new Error("Record id is not defined for " + cD);
      return kD.read || (kD.read = qD(kD, DD)), kD.read()
    };

    function JD() {
      let DD = kE((() => (mD = null, FD.getStructures())));
      return nD = FD._mergeStructures(DD, nD)
    }
    var RD = iD,
      XD = iD,
      oD = iD,
      LD = iD;
    let xD = !1;

    function iD(DD) {
      let ED;
      if (DD < 16 && (ED = YD(DD))) return ED;
      if (DD > 64 && cD) return cD.decode(mD.subarray(TD, TD += DD));
      const aD = TD + DD,
        kD = [];
      for (ED = ""; TD < aD;) {
        const DD = mD[TD++];
        if (0 === (128 & DD)) kD.push(DD);
        else if (192 === (224 & DD)) {
          const ED = 63 & mD[TD++];
          kD.push((31 & DD) << 6 | ED)
        } else if (224 === (240 & DD)) {
          const ED = 63 & mD[TD++],
            aD = 63 & mD[TD++];
          kD.push((31 & DD) << 12 | ED << 6 | aD)
        } else if (240 === (248 & DD)) {
          let ED = (7 & DD) << 18 | (63 & mD[TD++]) << 12 | (63 & mD[TD++]) << 6 | 63 & mD[TD++];
          ED > 65535 && (ED -= 65536, kD.push(ED >>> 10 & 1023 | 55296), ED = 56320 | 1023 & ED), kD.push(ED)
        } else kD.push(DD);
        kD.length >= 4096 && (ED += lD.apply(String, kD), kD.length = 0)
      }
      return kD.length > 0 && (ED += lD.apply(String, kD)), ED
    }

    function zD(DD) {
      let ED = new Array(DD);
      for (let aD = 0; aD < DD; aD++) ED[aD] = QD();
      return FD.freezeData ? Object.freeze(ED) : ED
    }

    function fD(DD) {
      if (FD.mapsAsObjects) {
        let ED = {};
        for (let aD = 0; aD < DD; aD++) {
          let DD = OD();
          "__proto__" === DD && (DD = "__proto_"), ED[DD] = QD()
        }
        return ED
      } {
        let ED = new Map;
        for (let aD = 0; aD < DD; aD++) ED.set(QD(), QD());
        return ED
      }
    }
    var lD = String.fromCharCode;

    function hD(DD) {
      let ED = TD,
        aD = new Array(DD);
      for (let cD = 0; cD < DD; cD++) {
        const DD = mD[TD++];
        if ((128 & DD) > 0) return void(TD = ED);
        aD[cD] = DD
      }
      return lD.apply(String, aD)
    }

    function YD(DD) {
      if (DD < 4) {
        if (DD < 2) {
          if (0 === DD) return "";
          {
            let DD = mD[TD++];
            return (128 & DD) > 1 ? void(TD -= 1) : lD(DD)
          }
        } {
          let ED = mD[TD++],
            aD = mD[TD++];
          if ((128 & ED) > 0 || (128 & aD) > 0) return void(TD -= 2);
          if (DD < 3) return lD(ED, aD);
          let cD = mD[TD++];
          return (128 & cD) > 0 ? void(TD -= 3) : lD(ED, aD, cD)
        }
      } {
        let ED = mD[TD++],
          aD = mD[TD++],
          cD = mD[TD++],
          kD = mD[TD++];
        if ((128 & ED) > 0 || (128 & aD) > 0 || (128 & cD) > 0 || (128 & kD) > 0) return void(TD -= 4);
        if (DD < 6) {
          if (4 === DD) return lD(ED, aD, cD, kD);
          {
            let DD = mD[TD++];
            return (128 & DD) > 0 ? void(TD -= 5) : lD(ED, aD, cD, kD, DD)
          }
        }
        if (DD < 8) {
          let vD = mD[TD++],
            nD = mD[TD++];
          if ((128 & vD) > 0 || (128 & nD) > 0) return void(TD -= 6);
          if (DD < 7) return lD(ED, aD, cD, kD, vD, nD);
          let sD = mD[TD++];
          return (128 & sD) > 0 ? void(TD -= 7) : lD(ED, aD, cD, kD, vD, nD, sD)
        } {
          let vD = mD[TD++],
            nD = mD[TD++],
            sD = mD[TD++],
            ID = mD[TD++];
          if ((128 & vD) > 0 || (128 & nD) > 0 || (128 & sD) > 0 || (128 & ID) > 0) return void(TD -= 8);
          if (DD < 10) {
            if (8 === DD) return lD(ED, aD, cD, kD, vD, nD, sD, ID);
            {
              let DD = mD[TD++];
              return (128 & DD) > 0 ? void(TD -= 9) : lD(ED, aD, cD, kD, vD, nD, sD, ID, DD)
            }
          }
          if (DD < 12) {
            let uD = mD[TD++],
              yD = mD[TD++];
            if ((128 & uD) > 0 || (128 & yD) > 0) return void(TD -= 10);
            if (DD < 11) return lD(ED, aD, cD, kD, vD, nD, sD, ID, uD, yD);
            let SD = mD[TD++];
            return (128 & SD) > 0 ? void(TD -= 11) : lD(ED, aD, cD, kD, vD, nD, sD, ID, uD, yD, SD)
          } {
            let uD = mD[TD++],
              yD = mD[TD++],
              SD = mD[TD++],
              CD = mD[TD++];
            if ((128 & uD) > 0 || (128 & yD) > 0 || (128 & SD) > 0 || (128 & CD) > 0) return void(TD -= 12);
            if (DD < 14) {
              if (12 === DD) return lD(ED, aD, cD, kD, vD, nD, sD, ID, uD, yD, SD, CD);
              {
                let DD = mD[TD++];
                return (128 & DD) > 0 ? void(TD -= 13) : lD(ED, aD, cD, kD, vD, nD, sD, ID, uD, yD, SD, CD, DD)
              }
            } {
              let FD = mD[TD++],
                jD = mD[TD++];
              if ((128 & FD) > 0 || (128 & jD) > 0) return void(TD -= 14);
              if (DD < 15) return lD(ED, aD, cD, kD, vD, nD, sD, ID, uD, yD, SD, CD, FD, jD);
              let VD = mD[TD++];
              return (128 & VD) > 0 ? void(TD -= 15) : lD(ED, aD, cD, kD, vD, nD, sD, ID, uD, yD, SD, CD, FD, jD, VD)
            }
          }
        }
      }
    }

    function UD() {
      let DD, ED = mD[TD++];
      if (ED < 192) DD = ED - 160;
      else switch (ED) {
        case 217:
          DD = mD[TD++];
          break;
        case 218:
          DD = yD.getUint16(TD), TD += 2;
          break;
        case 219:
          DD = yD.getUint32(TD), TD += 4;
          break;
        default:
          throw new Error("Expected string")
      }
      return iD(DD)
    }

    function pD(DD) {
      return FD.copyBuffers ? Uint8Array.prototype.slice.call(mD, TD, TD += DD) : mD.subarray(TD, TD += DD)
    }

    function gD(DD) {
      let ED = mD[TD++];
      if (eD[ED]) {
        let aD;
        return eD[ED](mD.subarray(TD, aD = TD += DD), (DD => {
          TD = DD;
          try {
            return QD()
          } finally {
            TD = aD
          }
        }))
      }
      throw new Error("Unknown extension type " + ED)
    }
    var ZD = new Array(4096);

    function OD() {
      let DD = mD[TD++];
      if (!(DD >= 160 && DD < 192)) return TD--, dD(QD());
      if (DD -= 160, VD >= TD) return sD.slice(TD - jD, (TD += DD) - jD);
      if (!(0 == VD && kD < 180)) return RD(DD);
      let ED, aD = 4095 & (DD << 5 ^ (DD > 1 ? yD.getUint16(TD) : DD > 0 ? mD[TD] : 0)),
        cD = ZD[aD],
        vD = TD,
        nD = TD + DD - 3,
        ID = 0;
      if (cD && cD.bytes == DD) {
        for (; vD < nD;) {
          if (ED = yD.getUint32(vD), ED != cD[ID++]) {
            vD = 1879048192;
            break
          }
          vD += 4
        }
        for (nD += 3; vD < nD;)
          if (ED = mD[vD++], ED != cD[ID++]) {
            vD = 1879048192;
            break
          } if (vD === nD) return TD = vD, cD.string;
        nD -= 3, vD = TD
      }
      for (cD = [], ZD[aD] = cD, cD.bytes = DD; vD < nD;) ED = yD.getUint32(vD), cD.push(ED), vD += 4;
      for (nD += 3; vD < nD;) ED = mD[vD++], cD.push(ED);
      let uD = DD < 16 ? YD(DD) : hD(DD);
      return cD.string = null != uD ? uD : RD(DD)
    }

    function dD(DD) {
      if ("string" === typeof DD) return DD;
      if ("number" === typeof DD || "boolean" === typeof DD || "bigint" === typeof DD) return DD.toString();
      if (null == DD) return DD + "";
      if (FD.allowArraysInMapKeys && Array.isArray(DD) && DD.flat().every((DD => ["string", "number", "boolean", "bigint"].includes(typeof DD)))) return DD.flat().toString();
      throw new Error("Invalid property type for record: " + typeof DD)
    }
    const DE = (DD, ED) => {
      let aD = QD().map(dD),
        cD = DD;
      void 0 !== ED && (DD = DD < 32 ? -((ED << 5) + DD) : (ED << 5) + DD, aD.highByte = ED);
      let mD = nD[DD];
      return mD && (mD.isShared || ND) && ((nD.restoreStructures || (nD.restoreStructures = []))[DD] = mD), nD[DD] = aD, aD.read = qD(aD, cD), aD.read()
    };
    eD[0] = () => {}, eD[0].noBuffer = !0, eD[66] = DD => {
      let ED = DD.length,
        aD = BigInt(128 & DD[0] ? DD[0] - 256 : DD[0]);
      for (let cD = 1; cD < ED; cD++) aD <<= BigInt(8), aD += BigInt(DD[cD]);
      return aD
    };
    let EE = {
      Error: Error,
      TypeError: TypeError,
      ReferenceError: ReferenceError
    };
    eD[101] = () => {
      let DD = QD();
      return (EE[DD[0]] || Error)(DD[1], {
        cause: DD[2]
      })
    }, eD[105] = DD => {
      if (!1 === FD.structuredClone) throw new Error("Structured clone extension is disabled");
      let ED = yD.getUint32(TD - 4);
      uD || (uD = new Map);
      let aD, cD = mD[TD];
      aD = cD >= 144 && cD < 160 || 220 == cD || 221 == cD ? [] : {};
      let kD = {
        target: aD
      };
      uD.set(ED, kD);
      let vD = QD();
      return kD.used ? Object.assign(aD, vD) : (kD.target = vD, vD)
    }, eD[112] = DD => {
      if (!1 === FD.structuredClone) throw new Error("Structured clone extension is disabled");
      let ED = yD.getUint32(TD - 4),
        aD = uD.get(ED);
      return aD.used = !0, aD.target
    }, eD[115] = () => new Set(QD());
    const aE = ["Int8", "Uint8", "Uint8Clamped", "Int16", "Uint16", "Int32", "Uint32", "Float32", "Float64", "BigInt64", "BigUint64"].map((DD => DD + "Array"));
    let cE = "object" === typeof globalThis ? globalThis : window;
    eD[116] = DD => {
      let ED = DD[0],
        aD = aE[ED];
      if (!aD) {
        if (16 === ED) {
          let ED = new ArrayBuffer(DD.length - 1);
          return new Uint8Array(ED).set(DD.subarray(1)), ED
        }
        throw new Error("Could not find typed array for code " + ED)
      }
      return new cE[aD](Uint8Array.prototype.slice.call(DD, 1).buffer)
    }, eD[120] = () => {
      let DD = QD();
      return new RegExp(DD[0], DD[1])
    };
    const mE = [];

    function kE(DD) {
      PD && PD();
      let ED = kD,
        aD = TD,
        cD = CD,
        vD = jD,
        eD = VD,
        bD = sD,
        WD = SD,
        wD = uD,
        MD = ID,
        AD = new Uint8Array(mD.slice(0, kD)),
        GD = nD,
        tD = nD.slice(0, nD.length),
        KD = FD,
        HD = ND,
        QD = DD();
      return kD = ED, TD = aD, CD = cD, jD = vD, VD = eD, sD = bD, SD = WD, uD = wD, ID = MD, mD = AD, ND = HD, (nD = GD).splice(0, nD.length, ...tD), FD = KD, yD = new DataView(mD.buffer, mD.byteOffset, mD.byteLength), QD
    }

    function TE() {
      mD = null, uD = null, nD = null
    }
    eD[98] = DD => {
      let ED = (DD[0] << 24) + (DD[1] << 16) + (DD[2] << 8) + DD[3],
        aD = TD;
      return TD += ED - DD.length, ID = mE, (ID = [UD(), UD()]).position0 = 0, ID.position1 = 0, ID.postBundlePosition = TD, TD = aD, QD()
    }, eD[255] = DD => 4 == DD.length ? new Date(1e3 * (16777216 * DD[0] + (DD[1] << 16) + (DD[2] << 8) + DD[3])) : 8 == DD.length ? new Date(((DD[0] << 22) + (DD[1] << 14) + (DD[2] << 6) + (DD[3] >> 2)) / 1e6 + 1e3 * (4294967296 * (3 & DD[3]) + 16777216 * DD[4] + (DD[5] << 16) + (DD[6] << 8) + DD[7])) : 12 == DD.length ? new Date(((DD[0] << 24) + (DD[1] << 16) + (DD[2] << 8) + DD[3]) / 1e6 + 1e3 * ((128 & DD[4] ? -281474976710656 : 0) + 1099511627776 * DD[6] + 4294967296 * DD[7] + 16777216 * DD[8] + (DD[9] << 16) + (DD[10] << 8) + DD[11])) : new Date("invalid");
    const vE = new Array(147);
    for (let ma = 0; ma < 256; ma++) vE[ma] = +("1e" + Math.floor(45.15 - .30103 * ma));
    const nE = tD;
    var sE = new tD({
      useRecords: !1
    });
    const IE = sE.unpack,
      uE = sE.unpackMultiple,
      yE = sE.unpack,
      SE = {
        NEVER: 0,
        ALWAYS: 1,
        DECIMAL_ROUND: 3,
        DECIMAL_FIT: 4
      };
    let CE, FE, jE, VE = new Float32Array(1),
      eE = new Uint8Array(VE.buffer, 0, 4);

    function bE(DD) {
      VE[0] = DD;
      let ED = vE[(127 & eE[3]) << 1 | eE[2] >> 7];
      return (ED * DD + (DD > 0 ? .5 : -.5) | 0) / ED
    }
    try {
      CE = new TextEncoder
    } catch (ca) {}
    const WE = "undefined" !== typeof Buffer,
      wE = WE ? function(DD) {
        return Buffer.allocUnsafeSlow(DD)
      } : Uint8Array,
      ME = WE ? Buffer : Uint8Array,
      AE = WE ? 4294967296 : 2144337920;
    let PE, NE, GE, tE, KE, HE = 0,
      QE = null;
    const rE = /[\u0080-\uFFFF]/,
      qE = Symbol("record-id");
    class BE extends tD {
      constructor(DD) {
        let ED, aD, cD, mD;
        super(DD), this.offset = 0;
        let kD = ME.prototype.utf8Write ? function(DD, ED) {
            return PE.utf8Write(DD, ED, PE.byteLength - ED)
          } : !(!CE || !CE.encodeInto) && function(DD, ED) {
            return CE.encodeInto(DD, PE.subarray(ED)).written
          },
          TD = this;
        DD || (DD = {});
        let vD = DD && DD.sequential,
          nD = DD.structures || DD.saveStructures,
          sD = DD.maxSharedStructures;
        if (null == sD && (sD = nD ? 32 : 0), sD > 8160) throw new Error("Maximum maxSharedStructure is 8160");
        DD.structuredClone && void 0 == DD.moreTypes && (this.moreTypes = !0);
        let ID = DD.maxOwnStructures;
        null == ID && (ID = nD ? 32 : 64), this.structures || 0 == DD.useRecords || (this.structures = []);
        let uD = sD > 32 || ID + sD > 64,
          yD = sD + 64,
          SD = sD + ID + 64;
        if (SD > 8256) throw new Error("Maximum maxSharedStructure + maxOwnStructure is 8192");
        let CD = [],
          FD = 0,
          jD = 0;
        this.pack = this.encode = function(DD, kD) {
          if (PE || (PE = new wE(8192), GE = PE.dataView || (PE.dataView = new DataView(PE.buffer, 0, 8192)), HE = 0), tE = PE.length - 10, tE - HE < 2048 ? (PE = new wE(PE.length), GE = PE.dataView || (PE.dataView = new DataView(PE.buffer, 0, PE.length)), tE = PE.length - 10, HE = 0) : HE = HE + 7 & 2147483640, ED = HE, kD & OE && (HE += 255 & kD), mD = TD.structuredClone ? new Map : null, TD.bundleStrings && "string" !== typeof DD ? (QE = [], QE.size = 1 / 0) : QE = null, cD = TD.structures, cD) {
            cD.uninitialized && (cD = TD._mergeStructures(TD.getStructures()));
            let DD = cD.sharedLength || 0;
            if (DD > sD) throw new Error("Shared structures is larger than maximum shared structures, try increasing maxSharedStructures to " + cD.sharedLength);
            if (!cD.transitions) {
              cD.transitions = Object.create(null);
              for (let ED = 0; ED < DD; ED++) {
                let DD = cD[ED];
                if (!DD) continue;
                let aD, mD = cD.transitions;
                for (let ED = 0, cD = DD.length; ED < cD; ED++) {
                  let cD = DD[ED];
                  aD = mD[cD], aD || (aD = mD[cD] = Object.create(null)), mD = aD
                }
                mD[qE] = ED + 64
              }
              this.lastNamedStructuresLength = DD
            }
            vD || (cD.nextId = DD + 64)
          }
          let nD;
          aD && (aD = !1);
          try {
            TD.randomAccessStructure && DD && DD.constructor && DD.constructor === Object ? tD(DD) : bD(DD);
            let aD = QE;
            if (QE && oE(ED, bD, 0), mD && mD.idsToInsert) {
              let DD = mD.idsToInsert.sort(((DD, ED) => DD.offset > ED.offset ? 1 : -1)),
                cD = DD.length,
                kD = -1;
              for (; aD && cD > 0;) {
                let mD = DD[--cD].offset + ED;
                mD < aD.stringsPosition + ED && -1 === kD && (kD = 0), mD > aD.position + ED ? kD >= 0 && (kD += 6) : (kD >= 0 && (GE.setUint32(aD.position + ED, GE.getUint32(aD.position + ED) + kD), kD = -1), aD = aD.previous, cD++)
              }
              kD >= 0 && aD && GE.setUint32(aD.position + ED, GE.getUint32(aD.position + ED) + kD), HE += 6 * DD.length, HE > tE && PD(HE), TD.offset = HE;
              let vD = function(DD, ED) {
                let aD, cD = 6 * ED.length,
                  mD = DD.length - cD;
                for (; aD = ED.pop();) {
                  let ED = aD.offset,
                    kD = aD.id;
                  DD.copyWithin(ED + cD, ED, mD), cD -= 6;
                  let TD = ED + cD;
                  DD[TD++] = 214, DD[TD++] = 105, DD[TD++] = kD >> 24, DD[TD++] = kD >> 16 & 255, DD[TD++] = kD >> 8 & 255, DD[TD++] = 255 & kD, mD = ED
                }
                return DD
              }(PE.subarray(ED, HE), DD);
              return mD = null, vD
            }
            return TD.offset = HE, kD & gE ? (PE.start = ED, PE.end = HE, PE) : PE.subarray(ED, HE)
          } catch (ca) {
            throw nD = ca, ca
          } finally {
            if (cD && (VD(), aD && TD.saveStructures)) {
              let aD = cD.sharedLength || 0,
                mD = PE.subarray(ED, HE),
                vD = xE(cD, TD);
              if (!nD) return !1 === TD.saveStructures(vD, vD.isCompatible) ? TD.pack(DD, kD) : (TD.lastNamedStructuresLength = aD, PE.length > 1073741824 && (PE = null), mD)
            }
            PE.length > 1073741824 && (PE = null), kD & ZE && (HE = ED)
          }
        };
        const VD = () => {
            jD < 10 && jD++;
            let DD = cD.sharedLength || 0;
            if (cD.length > DD && !vD && (cD.length = DD), FD > 1e4) cD.transitions = null, jD = 0, FD = 0, CD.length > 0 && (CD = []);
            else if (CD.length > 0 && !vD) {
              for (let DD = 0, ED = CD.length; DD < ED; DD++) CD[DD][qE] = 0;
              CD = []
            }
          },
          eD = DD => {
            var ED = DD.length;
            ED < 16 ? PE[HE++] = 144 | ED : ED < 65536 ? (PE[HE++] = 220, PE[HE++] = ED >> 8, PE[HE++] = 255 & ED) : (PE[HE++] = 221, GE.setUint32(HE, ED), HE += 4);
            for (let aD = 0; aD < ED; aD++) bD(DD[aD])
          },
          bD = DD => {
            HE > tE && (PE = PD(HE));
            var aD, cD = typeof DD;
            if ("string" === cD) {
              let cD, mD = DD.length;
              if (QE && mD >= 4 && mD < 4096) {
                if ((QE.size += mD) > 21760) {
                  let DD, aD, cD = (QE[0] ? 3 * QE[0].length + QE[1].length : 0) + 10;
                  HE + cD > tE && (PE = PD(HE + cD)), QE.position ? (aD = QE, PE[HE] = 200, HE += 3, PE[HE++] = 98, DD = HE - ED, HE += 4, oE(ED, bD, 0), GE.setUint16(DD + ED - 3, HE - ED - DD)) : (PE[HE++] = 214, PE[HE++] = 98, DD = HE - ED, HE += 4), QE = ["", ""], QE.previous = aD, QE.size = 0, QE.position = DD
                }
                let aD = rE.test(DD);
                return QE[aD ? 0 : 1] += DD, PE[HE++] = 193, void bD(aD ? -mD : mD)
              }
              cD = mD < 32 ? 1 : mD < 256 ? 2 : mD < 65536 ? 3 : 5;
              let TD = 3 * mD;
              if (HE + TD > tE && (PE = PD(HE + TD)), mD < 64 || !kD) {
                let ED, kD, TD, vD = HE + cD;
                for (ED = 0; ED < mD; ED++) kD = DD.charCodeAt(ED), kD < 128 ? PE[vD++] = kD : kD < 2048 ? (PE[vD++] = kD >> 6 | 192, PE[vD++] = 63 & kD | 128) : 55296 === (64512 & kD) && 56320 === (64512 & (TD = DD.charCodeAt(ED + 1))) ? (kD = 65536 + ((1023 & kD) << 10) + (1023 & TD), ED++, PE[vD++] = kD >> 18 | 240, PE[vD++] = kD >> 12 & 63 | 128, PE[vD++] = kD >> 6 & 63 | 128, PE[vD++] = 63 & kD | 128) : (PE[vD++] = kD >> 12 | 224, PE[vD++] = kD >> 6 & 63 | 128, PE[vD++] = 63 & kD | 128);
                aD = vD - HE - cD
              } else aD = kD(DD, HE + cD);
              aD < 32 ? PE[HE++] = 160 | aD : aD < 256 ? (cD < 2 && PE.copyWithin(HE + 2, HE + 1, HE + 1 + aD), PE[HE++] = 217, PE[HE++] = aD) : aD < 65536 ? (cD < 3 && PE.copyWithin(HE + 3, HE + 2, HE + 2 + aD), PE[HE++] = 218, PE[HE++] = aD >> 8, PE[HE++] = 255 & aD) : (cD < 5 && PE.copyWithin(HE + 5, HE + 3, HE + 3 + aD), PE[HE++] = 219, GE.setUint32(HE, aD), HE += 4), HE += aD
            } else if ("number" === cD)
              if (DD >>> 0 === DD) DD < 32 || DD < 128 && !1 === this.useRecords || DD < 64 && !this.randomAccessStructure ? PE[HE++] = DD : DD < 256 ? (PE[HE++] = 204, PE[HE++] = DD) : DD < 65536 ? (PE[HE++] = 205, PE[HE++] = DD >> 8, PE[HE++] = 255 & DD) : (PE[HE++] = 206, GE.setUint32(HE, DD), HE += 4);
              else if ((DD | 0) === DD) DD >= -32 ? PE[HE++] = 256 + DD : DD >= -128 ? (PE[HE++] = 208, PE[HE++] = DD + 256) : DD >= -32768 ? (PE[HE++] = 209, GE.setInt16(HE, DD), HE += 2) : (PE[HE++] = 210, GE.setInt32(HE, DD), HE += 4);
            else {
              let ED;
              if ((ED = this.useFloat32) > 0 && DD < 4294967296 && DD >= -2147483648) {
                let aD;
                if (PE[HE++] = 202, GE.setFloat32(HE, DD), ED < 4 || ((aD = DD * vE[(127 & PE[HE]) << 1 | PE[HE + 1] >> 7]) | 0) === aD) return void(HE += 4);
                HE--
              }
              PE[HE++] = 203, GE.setFloat64(HE, DD), HE += 8
            } else if ("object" === cD || "function" === cD)
              if (DD) {
                if (mD) {
                  let aD = mD.get(DD);
                  if (aD) {
                    if (!aD.id) {
                      let DD = mD.idsToInsert || (mD.idsToInsert = []);
                      aD.id = DD.push(aD)
                    }
                    return PE[HE++] = 214, PE[HE++] = 112, GE.setUint32(HE, aD.id), void(HE += 4)
                  }
                  mD.set(DD, {
                    offset: HE - ED
                  })
                }
                let kD = DD.constructor;
                if (kD === Object) AD(DD);
                else if (kD === Array) eD(DD);
                else if (kD === Map)
                  if (this.mapAsEmptyObject) PE[HE++] = 128;
                  else {
                    (aD = DD.size) < 16 ? PE[HE++] = 128 | aD : aD < 65536 ? (PE[HE++] = 222, PE[HE++] = aD >> 8, PE[HE++] = 255 & aD) : (PE[HE++] = 223, GE.setUint32(HE, aD), HE += 4);
                    for (let [ED, aD] of DD) bD(ED), bD(aD)
                  }
                else {
                  for (let ED = 0, aD = FE.length; ED < aD; ED++) {
                    if (DD instanceof jE[ED]) {
                      let aD = FE[ED];
                      if (aD.write) {
                        aD.type && (PE[HE++] = 212, PE[HE++] = aD.type, PE[HE++] = 0);
                        let ED = aD.write.call(this, DD);
                        return void(ED === DD ? Array.isArray(DD) ? eD(DD) : AD(DD) : bD(ED))
                      }
                      let cD, mD = PE,
                        kD = GE,
                        TD = HE;
                      PE = null;
                      try {
                        cD = aD.pack.call(this, DD, (DD => (PE = mD, mD = null, HE += DD, HE > tE && PD(HE), {
                          target: PE,
                          targetView: GE,
                          position: HE - DD
                        })), bD)
                      } finally {
                        mD && (PE = mD, GE = kD, HE = TD, tE = PE.length - 10)
                      }
                      return void(cD && (cD.length + HE > tE && PD(cD.length + HE), HE = XE(cD, PE, HE, aD.type)))
                    }
                  }
                  if (Array.isArray(DD)) eD(DD);
                  else {
                    if (DD.toJSON) {
                      const ED = DD.toJSON();
                      if (ED !== DD) return bD(ED)
                    }
                    if ("function" === cD) return bD(this.writeFunction && this.writeFunction(DD));
                    AD(DD)
                  }
                }
              } else PE[HE++] = 192;
            else if ("boolean" === cD) PE[HE++] = DD ? 195 : 194;
            else if ("bigint" === cD) {
              if (DD < BigInt(1) << BigInt(63) && DD >= -(BigInt(1) << BigInt(63))) PE[HE++] = 211, GE.setBigInt64(HE, DD);
              else if (DD < BigInt(1) << BigInt(64) && DD > 0) PE[HE++] = 207, GE.setBigUint64(HE, DD);
              else {
                if (!this.largeBigIntToFloat) {
                  if (this.largeBigIntToString) return bD(DD.toString());
                  if (this.useBigIntExtension && DD < BigInt(2) ** BigInt(1023) && DD > -(BigInt(2) ** BigInt(1023))) {
                    PE[HE++] = 199, HE++, PE[HE++] = 66;
                    let ED, aD = [];
                    do {
                      let cD = DD & BigInt(255);
                      ED = (cD & BigInt(128)) === (DD < BigInt(0) ? BigInt(128) : BigInt(0)), aD.push(cD), DD >>= BigInt(8)
                    } while (DD !== BigInt(0) && DD !== BigInt(-1) || !ED);
                    PE[HE - 2] = aD.length;
                    for (let DD = aD.length; DD > 0;) PE[HE++] = Number(aD[--DD]);
                    return
                  }
                  throw new RangeError(DD + " was too large to fit in MessagePack 64-bit integer format, use useBigIntExtension, or set largeBigIntToFloat to convert to float-64, or set largeBigIntToString to convert to string")
                }
                PE[HE++] = 203, GE.setFloat64(HE, Number(DD))
              }
              HE += 8
            } else {
              if ("undefined" !== cD) throw new Error("Unknown type: " + cD);
              this.encodeUndefinedAsNil ? PE[HE++] = 192 : (PE[HE++] = 212, PE[HE++] = 0, PE[HE++] = 0)
            }
          },
          WD = this.variableMapSize || this.coercibleKeyAsNumber || this.skipValues ? DD => {
            let ED;
            if (this.skipValues) {
              ED = [];
              for (let aD in DD) "function" === typeof DD.hasOwnProperty && !DD.hasOwnProperty(aD) || this.skipValues.includes(DD[aD]) || ED.push(aD)
            } else ED = Object.keys(DD);
            let aD, cD = ED.length;
            if (cD < 16 ? PE[HE++] = 128 | cD : cD < 65536 ? (PE[HE++] = 222, PE[HE++] = cD >> 8, PE[HE++] = 255 & cD) : (PE[HE++] = 223, GE.setUint32(HE, cD), HE += 4), this.coercibleKeyAsNumber)
              for (let mD = 0; mD < cD; mD++) {
                aD = ED[mD];
                let cD = Number(aD);
                bD(isNaN(cD) ? aD : cD), bD(DD[aD])
              } else
                for (let mD = 0; mD < cD; mD++) bD(aD = ED[mD]), bD(DD[aD])
          } : DD => {
            PE[HE++] = 222;
            let aD = HE - ED;
            HE += 2;
            let cD = 0;
            for (let ED in DD)("function" !== typeof DD.hasOwnProperty || DD.hasOwnProperty(ED)) && (bD(ED), bD(DD[ED]), cD++);
            if (cD > 65535) throw new Error('Object is too large to serialize with fast 16-bit map size, use the "variableMapSize" option to serialize this object');
            PE[aD++ + ED] = cD >> 8, PE[aD + ED] = 255 & cD
          },
          wD = !1 === this.useRecords ? WD : DD.progressiveRecords && !uD ? DD => {
            let aD, mD, kD = cD.transitions || (cD.transitions = Object.create(null)),
              TD = HE++ - ED;
            for (let vD in DD)
              if ("function" !== typeof DD.hasOwnProperty || DD.hasOwnProperty(vD)) {
                if (aD = kD[vD], aD) kD = aD;
                else {
                  let nD = Object.keys(DD),
                    sD = kD;
                  kD = cD.transitions;
                  let ID = 0;
                  for (let DD = 0, ED = nD.length; DD < ED; DD++) {
                    let ED = nD[DD];
                    aD = kD[ED], aD || (aD = kD[ED] = Object.create(null), ID++), kD = aD
                  }
                  TD + ED + 1 == HE ? (HE--, ND(kD, nD, ID)) : GD(kD, nD, TD, ID), mD = !0, kD = sD[vD]
                }
                bD(DD[vD])
              } if (!mD) {
              let aD = kD[qE];
              aD ? PE[TD + ED] = aD : GD(kD, Object.keys(DD), TD, 0)
            }
          } : DD => {
            let ED, aD = cD.transitions || (cD.transitions = Object.create(null)),
              mD = 0;
            for (let cD in DD)("function" !== typeof DD.hasOwnProperty || DD.hasOwnProperty(cD)) && (ED = aD[cD], ED || (ED = aD[cD] = Object.create(null), mD++), aD = ED);
            let kD = aD[qE];
            kD ? kD >= 96 && uD ? (PE[HE++] = 96 + (31 & (kD -= 96)), PE[HE++] = kD >> 5) : PE[HE++] = kD : ND(aD, aD.__keys__ || Object.keys(DD), mD);
            for (let cD in DD)("function" !== typeof DD.hasOwnProperty || DD.hasOwnProperty(cD)) && bD(DD[cD])
          },
          MD = "function" == typeof this.useRecords && this.useRecords,
          AD = MD ? DD => {
            MD(DD) ? wD(DD) : WD(DD)
          } : wD,
          PD = DD => {
            let aD;
            if (DD > 16777216) {
              if (DD - ED > AE) throw new Error("Packed buffer would be larger than maximum buffer size");
              aD = Math.min(AE, 4096 * Math.round(Math.max((DD - ED) * (DD > 67108864 ? 1.25 : 2), 4194304) / 4096))
            } else aD = 1 + (Math.max(DD - ED << 2, PE.length - 1) >> 12) << 12;
            let cD = new wE(aD);
            return GE = cD.dataView || (cD.dataView = new DataView(cD.buffer, 0, aD)), DD = Math.min(DD, PE.length), PE.copy ? PE.copy(cD, 0, ED, DD) : cD.set(PE.slice(ED, DD)), HE -= ED, ED = 0, tE = cD.length - 10, PE = cD
          },
          ND = (DD, ED, mD) => {
            let kD = cD.nextId;
            kD || (kD = 64), kD < yD && this.shouldShareStructure && !this.shouldShareStructure(ED) ? (kD = cD.nextOwnId, kD < SD || (kD = yD), cD.nextOwnId = kD + 1) : (kD >= SD && (kD = yD), cD.nextId = kD + 1);
            let TD = ED.highByte = kD >= 96 && uD ? kD - 96 >> 5 : -1;
            DD[qE] = kD, DD.__keys__ = ED, cD[kD - 64] = ED, kD < yD ? (ED.isShared = !0, cD.sharedLength = kD - 63, aD = !0, TD >= 0 ? (PE[HE++] = 96 + (31 & kD), PE[HE++] = TD) : PE[HE++] = kD) : (TD >= 0 ? (PE[HE++] = 213, PE[HE++] = 114, PE[HE++] = 96 + (31 & kD), PE[HE++] = TD) : (PE[HE++] = 212, PE[HE++] = 114, PE[HE++] = kD), mD && (FD += jD * mD), CD.length >= ID && (CD.shift()[qE] = 0), CD.push(DD), bD(ED))
          },
          GD = (DD, aD, cD, mD) => {
            let kD = PE,
              TD = HE,
              vD = tE,
              nD = ED;
            PE = NE, HE = 0, ED = 0, PE || (NE = PE = new wE(8192)), tE = PE.length - 10, ND(DD, aD, mD), NE = PE;
            let sD = HE;
            if (PE = kD, HE = TD, tE = vD, ED = nD, sD > 1) {
              let DD = HE + sD - 1;
              DD > tE && PD(DD);
              let aD = cD + ED;
              PE.copyWithin(aD + sD, aD + 1, HE), PE.set(NE.slice(0, sD), aD), HE = DD
            } else PE[cD + ED] = NE[0]
          },
          tD = DD => {
            let mD = KE(DD, PE, ED, HE, cD, PD, ((DD, ED, cD) => {
              if (cD) return aD = !0;
              HE = ED;
              let mD = PE;
              return bD(DD), VD(), mD !== PE ? {
                position: HE,
                targetView: GE,
                target: PE
              } : HE
            }), this);
            if (0 === mD) return AD(DD);
            HE = mD
          }
      }
      useBuffer(DD) {
        PE = DD, GE = PE.dataView || (PE.dataView = new DataView(PE.buffer, PE.byteOffset, PE.byteLength)), HE = 0
      }
      set position(DD) {
        HE = DD
      }
      get position() {
        return HE
      }
      set buffer(DD) {
        PE = DD
      }
      get buffer() {
        return PE
      }
      clearSharedData() {
        this.structures && (this.structures = []), this.typedStructs && (this.typedStructs = [])
      }
    }

    function JE(DD, ED, aD, cD) {
      let mD = DD.byteLength;
      if (mD + 1 < 256) {
        var {
          target: kD,
          position: TD
        } = aD(4 + mD);
        kD[TD++] = 199, kD[TD++] = mD + 1
      } else if (mD + 1 < 65536) {
        var {
          target: kD,
          position: TD
        } = aD(5 + mD);
        kD[TD++] = 200, kD[TD++] = mD + 1 >> 8, kD[TD++] = mD + 1 & 255
      } else {
        var {
          target: kD,
          position: TD,
          targetView: vD
        } = aD(7 + mD);
        kD[TD++] = 201, vD.setUint32(TD, mD + 1), TD += 4
      }
      kD[TD++] = 116, kD[TD++] = ED, DD.buffer || (DD = new Uint8Array(DD)), kD.set(new Uint8Array(DD.buffer, DD.byteOffset, DD.byteLength), TD)
    }

    function RE(DD, ED) {
      let aD = DD.byteLength;
      var cD, mD;
      if (aD < 256) {
        var {
          target: cD,
          position: mD
        } = ED(aD + 2);
        cD[mD++] = 196, cD[mD++] = aD
      } else if (aD < 65536) {
        var {
          target: cD,
          position: mD
        } = ED(aD + 3);
        cD[mD++] = 197, cD[mD++] = aD >> 8, cD[mD++] = 255 & aD
      } else {
        var {
          target: cD,
          position: mD,
          targetView: kD
        } = ED(aD + 5);
        cD[mD++] = 198, kD.setUint32(mD, aD), mD += 4
      }
      cD.set(DD, mD)
    }

    function XE(DD, ED, aD, cD) {
      let mD = DD.length;
      switch (mD) {
        case 1:
          ED[aD++] = 212;
          break;
        case 2:
          ED[aD++] = 213;
          break;
        case 4:
          ED[aD++] = 214;
          break;
        case 8:
          ED[aD++] = 215;
          break;
        case 16:
          ED[aD++] = 216;
          break;
        default:
          mD < 256 ? (ED[aD++] = 199, ED[aD++] = mD) : mD < 65536 ? (ED[aD++] = 200, ED[aD++] = mD >> 8, ED[aD++] = 255 & mD) : (ED[aD++] = 201, ED[aD++] = mD >> 24, ED[aD++] = mD >> 16 & 255, ED[aD++] = mD >> 8 & 255, ED[aD++] = 255 & mD)
      }
      return ED[aD++] = cD, ED.set(DD, aD), aD += mD
    }

    function oE(DD, ED, aD) {
      if (QE.length > 0) {
        GE.setUint32(QE.position + DD, HE + aD - QE.position - DD), QE.stringsPosition = HE - DD;
        let cD = QE;
        QE = null, ED(cD[0]), ED(cD[1])
      }
    }

    function LE(DD) {
      if (DD.Class) {
        if (!DD.pack && !DD.write) throw new Error("Extension has no pack or write function");
        if (DD.pack && !DD.type) throw new Error("Extension has no type (numeric code to identify the extension)");
        jE.unshift(DD.Class), FE.unshift(DD)
      }! function(DD) {
        DD.unpack ? eD[DD.type] = DD.unpack : eD[DD.type] = DD
      }(DD)
    }

    function xE(DD, ED) {
      return DD.isCompatible = DD => {
        let aD = !DD || (ED.lastNamedStructuresLength || 0) === DD.length;
        return aD || ED._mergeStructures(DD), aD
      }, DD
    }
    jE = [Date, Set, Error, RegExp, ArrayBuffer, Object.getPrototypeOf(Uint8Array.prototype).constructor, WD], FE = [{
      pack(DD, ED, aD) {
        let cD = DD.getTime() / 1e3;
        if ((this.useTimestamp32 || 0 === DD.getMilliseconds()) && cD >= 0 && cD < 4294967296) {
          let {
            target: DD,
            targetView: aD,
            position: mD
          } = ED(6);
          DD[mD++] = 214, DD[mD++] = 255, aD.setUint32(mD, cD)
        } else if (cD > 0 && cD < 4294967296) {
          let {
            target: aD,
            targetView: mD,
            position: kD
          } = ED(10);
          aD[kD++] = 215, aD[kD++] = 255, mD.setUint32(kD, 4e6 * DD.getMilliseconds() + (cD / 1e3 / 4294967296 | 0)), mD.setUint32(kD + 4, cD)
        } else if (isNaN(cD)) {
          if (this.onInvalidDate) return ED(0), aD(this.onInvalidDate());
          let {
            target: DD,
            targetView: cD,
            position: mD
          } = ED(3);
          DD[mD++] = 212, DD[mD++] = 255, DD[mD++] = 255
        } else {
          let {
            target: aD,
            targetView: mD,
            position: kD
          } = ED(15);
          aD[kD++] = 199, aD[kD++] = 12, aD[kD++] = 255, mD.setUint32(kD, 1e6 * DD.getMilliseconds()), mD.setBigInt64(kD + 4, BigInt(Math.floor(cD)))
        }
      }
    }, {
      pack(DD, ED, aD) {
        if (this.setAsEmptyObject) return ED(0), aD({});
        let cD = Array.from(DD),
          {
            target: mD,
            position: kD
          } = ED(this.moreTypes ? 3 : 0);
        this.moreTypes && (mD[kD++] = 212, mD[kD++] = 115, mD[kD++] = 0), aD(cD)
      }
    }, {
      pack(DD, ED, aD) {
        let {
          target: cD,
          position: mD
        } = ED(this.moreTypes ? 3 : 0);
        this.moreTypes && (cD[mD++] = 212, cD[mD++] = 101, cD[mD++] = 0), aD([DD.name, DD.message, DD.cause])
      }
    }, {
      pack(DD, ED, aD) {
        let {
          target: cD,
          position: mD
        } = ED(this.moreTypes ? 3 : 0);
        this.moreTypes && (cD[mD++] = 212, cD[mD++] = 120, cD[mD++] = 0), aD([DD.source, DD.flags])
      }
    }, {
      pack(DD, ED) {
        this.moreTypes ? JE(DD, 16, ED) : RE(WE ? Buffer.from(DD) : new Uint8Array(DD), ED)
      }
    }, {
      pack(DD, ED) {
        let aD = DD.constructor;
        aD !== ME && this.moreTypes ? JE(DD, aE.indexOf(aD.name), ED) : RE(DD, ED)
      }
    }, {
      pack(DD, ED) {
        let {
          target: aD,
          position: cD
        } = ED(1);
        aD[cD] = 193
      }
    }];
    let iE = new BE({
      useRecords: !1
    });
    const zE = iE.pack,
      fE = iE.pack,
      lE = BE,
      {
        NEVER: hE,
        ALWAYS: YE,
        DECIMAL_ROUND: UE,
        DECIMAL_FIT: pE
      } = SE,
      gE = 512,
      ZE = 1024,
      OE = 2048;
    const dE = function(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!DD || "object" !== typeof DD) throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a promise");
        const aD = new tD(ED);
        let cD;
        const mD = DD => {
          let ED;
          cD && (DD = Buffer.concat([cD, DD]), cD = void 0);
          try {
            ED = aD.unpackMultiple(DD)
          } catch (mD) {
            if (!mD.incomplete) throw mD;
            cD = DD.slice(mD.lastPosition), ED = mD.values
          }
          return ED
        };
        return "function" === typeof DD[Symbol.iterator] ? function*() {
          for (const ED of DD) yield* mD(ED)
        }() : "function" === typeof DD[Symbol.asyncIterator] ? async function*() {
          for await (const ED of DD) yield* mD(ED)
        }(): void 0
      },
      Da = function(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (DD && "object" === typeof DD) {
          if ("function" === typeof DD[Symbol.iterator]) return function*(DD, ED) {
            const aD = new BE(ED);
            for (const cD of DD) yield aD.pack(cD)
          }(DD, ED);
          if ("function" === typeof DD.then || "function" === typeof DD[Symbol.asyncIterator]) return async function*(DD, ED) {
            const aD = new BE(ED);
            for await (const cD of DD) yield aD.pack(cD)
          }(DD, ED);
          throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a Promise")
        }
        throw new Error("first argument must be an Iterable, Async Iterable, or a Promise for an Async Iterable")
      },
      Ea = !1,
      aa = !0
  },
  14151: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      $changes: () => FD,
      $childType: () => jD,
      $decoder: () => ID,
      $deleteByIndex: () => SD,
      $encoder: () => sD,
      $filter: () => uD,
      $getByIndex: () => yD,
      $numFields: () => GD,
      $refId: () => vD,
      $track: () => nD,
      $values: () => wD,
      ArraySchema: () => ac,
      Callbacks: () => am,
      ChangeTree: () => Ha,
      CollectionSchema: () => kc,
      Decoder: () => Uc,
      Encoder: () => fc,
      FieldBuilder: () => nc,
      MapSchema: () => mc,
      Metadata: () => UE,
      OPERATION: () => mD,
      Reflection: () => Oc,
      ReflectionField: () => gc,
      ReflectionType: () => Zc,
      Root: () => Qc,
      Schema: () => Kc,
      SetSchema: () => Tc,
      StateCallbackStrategy: () => Em,
      StateView: () => Rc,
      StreamSchema: () => vc,
      TypeContext: () => xE,
      createPool: () => mm,
      decode: () => bE,
      decodeKeyValueOperation: () => ga,
      decodeSchemaOperation: () => pa,
      defineCustomTypes: () => AE,
      defineTypes: () => Nc,
      deprecated: () => Ac,
      dumpChanges: () => tc,
      encode: () => EE,
      encodeArray: () => oa,
      encodeIndexedEntry: () => Ra,
      encodeKeyValueOperation: () => Xa,
      encodeMapEntry: () => Ja,
      encodeSchemaOperation: () => Ba,
      hy: () => Fc,
      fullStateOnly: () => bc,
      getDecoderStateCallbacks: () => dc,
      getEncodeDescriptor: () => Da,
      getRawChangesCallback: () => Dm,
      isBuilder: () => sc,
      patchOnly: () => ec,
      registerType: () => ME,
      schema: () => Gc,
      t: () => Sc,
      type: () => Wc,
      unreliable: () => Vc,
      view: () => jc
    });
    const cD = 255;
    var mD;

    function kD(DD) {
      Object.defineProperty(DD, Symbol.metadata, {
        value: void 0,
        writable: !0,
        configurable: !0,
        enumerable: !1
      })
    }! function(DD) {
      DD[DD.ADD = 128] = "ADD", DD[DD.REPLACE = 0] = "REPLACE", DD[DD.DELETE = 64] = "DELETE", DD[DD.DELETE_AND_MOVE = 96] = "DELETE_AND_MOVE", DD[DD.MOVE_AND_ADD = 160] = "MOVE_AND_ADD", DD[DD.DELETE_AND_ADD = 192] = "DELETE_AND_ADD", DD[DD.CLEAR = 10] = "CLEAR", DD[DD.REVERSE = 15] = "REVERSE", DD[DD.MOVE = 32] = "MOVE", DD[DD.DELETE_BY_REFID = 33] = "DELETE_BY_REFID", DD[DD.ADD_BY_REFID = 129] = "ADD_BY_REFID"
    }(mD || (mD = {})), Symbol.metadata ??= Symbol.for("Symbol.metadata");
    const TD = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : "undefined" !== typeof window ? window : {};
    if ("function" === typeof Symbol && "function" !== typeof Symbol.for) {
      const DD = "colyseus.symbolRegistry",
        ED = TD[DD] || (TD[DD] = Object.create(null));
      Symbol.for = function(DD) {
        return ED[DD] || (ED[DD] = Symbol(DD))
      }, Symbol.keyFor = function(DD) {
        for (const aD in ED)
          if (ED[aD] === DD) return aD
      }
    }
    const vD = Symbol.for("$refId"),
      nD = "~track",
      sD = "~encoder",
      ID = "~decoder",
      uD = "~filter",
      yD = "~getByIndex",
      SD = "~deleteByIndex",
      CD = "~resyncPrune",
      FD = Symbol.for("$changes"),
      jD = Symbol.for("$childType"),
      VD = Symbol.for("$proxyTarget"),
      eD = "~onEncodeEnd",
      bD = "~reset",
      WD = "~onDecodeEnd",
      wD = Symbol.for("$values"),
      MD = "~builder",
      AD = "~descriptors",
      PD = "~__encodeDescriptor",
      ND = "~encoders",
      GD = "~__numFields",
      tD = "~__refTypeFieldIndexes",
      KD = "~__viewFieldIndexes",
      HD = "$__fieldIndexesByViewTag",
      QD = "~__unreliableFieldIndexes",
      rD = "~__patchOnlyFieldIndexes",
      qD = "~__fullSyncSkipIndexes",
      BD = "~__fullStateOnlyFieldIndexes",
      JD = "~__streamFieldIndexes",
      RD = "~__streamPriorities";
    let XD;
    try {
      XD = new TextEncoder
    } catch (km) {}
    const oD = new ArrayBuffer(8),
      LD = new Int32Array(oD),
      xD = new Float32Array(oD),
      iD = new Float64Array(oD),
      zD = new BigInt64Array(oD),
      fD = "undefined" !== typeof Buffer && Buffer.byteLength ? Buffer.byteLength : function(DD, ED) {
        for (var aD = 0, cD = 0, mD = 0, kD = DD.length; mD < kD; mD++)(aD = DD.charCodeAt(mD)) < 128 ? cD += 1 : aD < 2048 ? cD += 2 : aD < 55296 || aD >= 57344 ? cD += 3 : (mD++, cD += 4);
        return cD
      };

    function lD(DD, ED, aD) {
      for (var cD = 0, mD = 0, kD = ED.length; mD < kD; mD++)(cD = ED.charCodeAt(mD)) < 128 ? DD[aD.offset++] = cD : cD < 2048 ? (DD[aD.offset] = 192 | cD >> 6, DD[aD.offset + 1] = 128 | 63 & cD, aD.offset += 2) : cD < 55296 || cD >= 57344 ? (DD[aD.offset] = 224 | cD >> 12, DD[aD.offset + 1] = 128 | cD >> 6 & 63, DD[aD.offset + 2] = 128 | 63 & cD, aD.offset += 3) : (mD++, cD = 65536 + ((1023 & cD) << 10 | 1023 & ED.charCodeAt(mD)), DD[aD.offset] = 240 | cD >> 18, DD[aD.offset + 1] = 128 | cD >> 12 & 63, DD[aD.offset + 2] = 128 | cD >> 6 & 63, DD[aD.offset + 3] = 128 | 63 & cD, aD.offset += 4)
    }

    function hD(DD, ED, aD) {
      DD[aD.offset++] = 255 & ED
    }

    function YD(DD, ED, aD) {
      DD[aD.offset++] = 255 & ED, DD[aD.offset++] = ED >> 8 & 255
    }

    function UD(DD, ED, aD) {
      DD[aD.offset++] = 255 & ED, DD[aD.offset++] = ED >> 8 & 255
    }

    function pD(DD, ED, aD) {
      DD[aD.offset++] = 255 & ED, DD[aD.offset++] = ED >> 8 & 255, DD[aD.offset++] = ED >> 16 & 255, DD[aD.offset++] = ED >> 24 & 255
    }

    function gD(DD, ED, aD) {
      const cD = ED >> 24,
        mD = ED >> 16,
        kD = ED >> 8,
        TD = ED;
      DD[aD.offset++] = 255 & TD, DD[aD.offset++] = 255 & kD, DD[aD.offset++] = 255 & mD, DD[aD.offset++] = 255 & cD
    }

    function ZD(DD, ED, aD) {
      const cD = Math.floor(ED / Math.pow(2, 32));
      gD(DD, ED >>> 0, aD), gD(DD, cD, aD)
    }

    function OD(DD, ED, aD) {
      const cD = ED / Math.pow(2, 32) | 0;
      gD(DD, ED >>> 0, aD), gD(DD, cD, aD)
    }

    function dD(DD, ED, aD) {
      xD[0] = ED, pD(DD, LD[0], aD)
    }

    function DE(DD, ED, aD) {
      iD[0] = ED, pD(DD, LD[0], aD), pD(DD, LD[1], aD)
    }
    const EE = {
        int8: hD,
        uint8: function(DD, ED, aD) {
          DD[aD.offset++] = 255 & ED
        },
        int16: YD,
        uint16: UD,
        int32: pD,
        uint32: gD,
        int64: ZD,
        uint64: OD,
        bigint64: function(DD, ED, aD) {
          zD[0] = BigInt.asIntN(64, ED), pD(DD, LD[0], aD), pD(DD, LD[1], aD)
        },
        biguint64: function(DD, ED, aD) {
          zD[0] = BigInt.asIntN(64, ED), pD(DD, LD[0], aD), pD(DD, LD[1], aD)
        },
        float32: dD,
        float64: DE,
        boolean: function(DD, ED, aD) {
          DD[aD.offset++] = ED ? 1 : 0
        },
        string: function(DD, ED, aD) {
          ED || (ED = "");
          let cD = fD(ED, "utf8"),
            mD = 0;
          if (cD < 32) DD[aD.offset++] = 160 | cD, mD = 1;
          else if (cD < 256) DD[aD.offset++] = 217, DD[aD.offset++] = cD, mD = 2;
          else if (cD < 65536) DD[aD.offset++] = 218, UD(DD, cD, aD), mD = 3;
          else {
            if (!(cD < 4294967296)) throw new Error("String too long");
            DD[aD.offset++] = 219, gD(DD, cD, aD), mD = 5
          }
          return lD(DD, ED, aD), mD + cD
        },
        number: function DD(ED, aD, cD) {
          return isNaN(aD) ? DD(ED, 0, cD) : isFinite(aD) ? aD !== (0 | aD) ? Math.abs(aD) <= 34028235e31 && (xD[0] = aD, Math.abs(Math.abs(xD[0]) - Math.abs(aD)) < 1e-4) ? (ED[cD.offset++] = 202, dD(ED, aD, cD), 5) : (ED[cD.offset++] = 203, DE(ED, aD, cD), 9) : aD >= 0 ? aD < 128 ? (ED[cD.offset++] = 255 & aD, 1) : aD < 256 ? (ED[cD.offset++] = 204, ED[cD.offset++] = 255 & aD, 2) : aD < 65536 ? (ED[cD.offset++] = 205, UD(ED, aD, cD), 3) : aD < 4294967296 ? (ED[cD.offset++] = 206, gD(ED, aD, cD), 5) : (ED[cD.offset++] = 207, OD(ED, aD, cD), 9) : aD >= -32 ? (ED[cD.offset++] = 224 | aD + 32, 1) : aD >= -128 ? (ED[cD.offset++] = 208, hD(ED, aD, cD), 2) : aD >= -32768 ? (ED[cD.offset++] = 209, YD(ED, aD, cD), 3) : aD >= -2147483648 ? (ED[cD.offset++] = 210, pD(ED, aD, cD), 5) : (ED[cD.offset++] = 211, ZD(ED, aD, cD), 9) : DD(ED, aD > 0 ? Number.MAX_SAFE_INTEGER : -Number.MAX_SAFE_INTEGER, cD)
        },
        utf8Write: lD,
        utf8Length: fD
      },
      aE = new ArrayBuffer(8),
      cE = new Int32Array(aE),
      mE = new Float32Array(aE),
      kE = new Float64Array(aE),
      TE = new BigUint64Array(aE),
      vE = new BigInt64Array(aE);

    function nE(DD, ED, aD) {
      aD > DD.length - ED.offset && (aD = DD.length - ED.offset);
      for (var cD = "", mD = 0, kD = ED.offset, TD = ED.offset + aD; kD < TD; kD++) {
        var vD = DD[kD];
        if (0 !== (128 & vD))
          if (192 !== (224 & vD))
            if (224 !== (240 & vD)) {
              if (240 !== (248 & vD)) {
                console.error("decode.utf8Read(): Invalid byte " + vD + " at offset " + kD + ". Skip to end of string: " + (ED.offset + aD));
                break
              }(mD = (7 & vD) << 18 | (63 & DD[++kD]) << 12 | (63 & DD[++kD]) << 6 | 63 & DD[++kD]) >= 65536 ? (mD -= 65536, cD += String.fromCharCode(55296 + (mD >>> 10), 56320 + (1023 & mD))) : cD += String.fromCharCode(mD)
            } else cD += String.fromCharCode((15 & vD) << 12 | (63 & DD[++kD]) << 6 | 63 & DD[++kD]);
        else cD += String.fromCharCode((31 & vD) << 6 | 63 & DD[++kD]);
        else cD += String.fromCharCode(vD)
      }
      return ED.offset += aD, cD
    }

    function sE(DD, ED) {
      return IE(DD, ED) << 24 >> 24
    }

    function IE(DD, ED) {
      return DD[ED.offset++]
    }

    function uE(DD, ED) {
      return yE(DD, ED) << 16 >> 16
    }

    function yE(DD, ED) {
      return DD[ED.offset++] | DD[ED.offset++] << 8
    }

    function SE(DD, ED) {
      return DD[ED.offset++] | DD[ED.offset++] << 8 | DD[ED.offset++] << 16 | DD[ED.offset++] << 24
    }

    function CE(DD, ED) {
      return SE(DD, ED) >>> 0
    }

    function FE(DD, ED) {
      return cE[0] = SE(DD, ED), mE[0]
    }

    function jE(DD, ED) {
      return cE[0] = SE(DD, ED), cE[1] = SE(DD, ED), kE[0]
    }

    function VE(DD, ED) {
      const aD = CE(DD, ED);
      return SE(DD, ED) * Math.pow(2, 32) + aD
    }

    function eE(DD, ED) {
      const aD = CE(DD, ED);
      return CE(DD, ED) * Math.pow(2, 32) + aD
    }
    const bE = {
        utf8Read: nE,
        int8: sE,
        uint8: IE,
        int16: uE,
        uint16: yE,
        int32: SE,
        uint32: CE,
        float32: FE,
        float64: jE,
        int64: VE,
        uint64: eE,
        bigint64: function(DD, ED) {
          return cE[0] = SE(DD, ED), cE[1] = SE(DD, ED), vE[0]
        },
        biguint64: function(DD, ED) {
          return cE[0] = SE(DD, ED), cE[1] = SE(DD, ED), TE[0]
        },
        boolean: function(DD, ED) {
          return IE(DD, ED) > 0
        },
        string: function(DD, ED) {
          const aD = DD[ED.offset++];
          let cD;
          return aD < 192 ? cD = 31 & aD : 217 === aD ? cD = IE(DD, ED) : 218 === aD ? cD = yE(DD, ED) : 219 === aD && (cD = CE(DD, ED)), nE(DD, ED, cD)
        },
        number: function(DD, ED) {
          const aD = DD[ED.offset++];
          return aD < 128 ? aD : 202 === aD ? FE(DD, ED) : 203 === aD ? jE(DD, ED) : 204 === aD ? IE(DD, ED) : 205 === aD ? yE(DD, ED) : 206 === aD ? CE(DD, ED) : 207 === aD ? eE(DD, ED) : 208 === aD ? sE(DD, ED) : 209 === aD ? uE(DD, ED) : 210 === aD ? SE(DD, ED) : 211 === aD ? VE(DD, ED) : aD > 223 ? -1 * (255 - aD + 1) : void 0
        },
        stringCheck: function(DD, ED) {
          const aD = DD[ED.offset];
          return aD < 192 && aD > 160 || 217 === aD || 218 === aD || 219 === aD
        }
      },
      WE = {},
      wE = new Map;

    function ME(DD, ED) {
      ED.constructor && (Object.prototype.hasOwnProperty.call(ED, "constructor") && null == ED.constructor[Symbol.metadata] && kD(ED.constructor), wE.set(ED.constructor, DD), WE[DD] = ED), ED.encode && (EE[DD] = ED.encode), ED.decode && (bE[DD] = ED.decode)
    }

    function AE(DD) {
      for (const ED in DD) ME(ED, DD[ED]);
      return DD => Wc(DD)
    }
    const PE = "ArraySchema does not support streaming \u2014 positional ops (splice / unshift / reverse) shift subsequent indexes, so holding ADDs back for a later tick under `maxPerTick` would desync the decoder. Use `t.stream(X)` (stable monotonic positions) or `t.map(X).stream()` (stable keys) instead.";

    function NE() {
      return {
        pendingByView: new Map,
        sentByView: new Map,
        broadcastPending: new Set,
        sentBroadcast: new Set,
        broadcastDeletes: new Set,
        maxPerTick: 32
      }
    }

    function GE(DD) {
      return DD._stream ??= NE()
    }

    function tE(DD, ED, aD) {
      0 === ED.activeViews.size && GE(DD).broadcastPending.add(aD)
    }

    function KE(DD, ED, aD, cD) {
      const kD = DD._stream;
      if (void 0 === kD) return !0;
      let TD = !1;
      return kD.broadcastPending.delete(cD) ? TD = !0 : kD.sentBroadcast.delete(cD) && kD.broadcastDeletes.add(cD), ED.forEachActiveView((DD => {
        const ED = kD.pendingByView.get(DD.id);
        if (ED?.has(cD)) return ED.delete(cD), void(TD = !0);
        const vD = kD.sentByView.get(DD.id);
        if (vD?.has(cD)) {
          vD.delete(cD);
          let ED = DD.changes.get(aD);
          void 0 === ED && (ED = new Map, DD.changes.set(aD, ED)), ED.set(cD, mD.DELETE)
        }
      })), TD
    }

    function HE(DD, ED) {
      const aD = DD._stream?.pendingByView;
      if (void 0 === aD) return !1;
      for (const [cD, mD] of aD)
        if (mD.size > 0 && void 0 !== ED.activeViews.get(cD)?.deref()) return !0;
      return !1
    }

    function QE(DD) {
      const ED = DD._stream;
      return void 0 !== ED && (ED.broadcastPending.size > 0 || ED.broadcastDeletes.size > 0)
    }

    function rE(DD, ED, aD) {
      const cD = GE(DD);
      let mD = cD.pendingByView.get(ED);
      void 0 === mD && (mD = new Set, cD.pendingByView.set(ED, mD)), mD.add(aD)
    }

    function qE(DD, ED) {
      const aD = DD._stream;
      void 0 !== aD && (aD.pendingByView.delete(ED), aD.sentByView.delete(ED), aD.priorityByView?.delete(ED))
    }
    const BE = {
      8: "uint8",
      16: "uint16",
      32: "uint32"
    };

    function JE(DD) {
      if (null == DD || "object" !== typeof DD) throw new Error("t.quantized(): options object with { min, max } is required.");
      const {
        min: ED,
        max: aD
      } = DD;
      if ("number" !== typeof ED || "number" !== typeof aD || !(aD > ED) || !Number.isFinite(ED) || !Number.isFinite(aD)) throw new Error(`t.quantized(): require finite min < max (got min=${ED}, max=${aD}).`);
      const cD = DD.bits ?? 16;
      if (8 !== cD && 16 !== cD && 32 !== cD) throw new Error(`t.quantized(): bits must be 8, 16 or 32 (got ${cD}).`);
      const mD = DD.mode ?? "clamp";
      if ("clamp" !== mD && "wrap" !== mD) throw new Error(`t.quantized(): mode must be "clamp" or "wrap" (got ${JSON.stringify(mD)}).`);
      const kD = "wrap" === mD,
        TD = Math.pow(2, cD);
      return {
        min: ED,
        max: aD,
        bits: cD,
        wrap: kD,
        wire: BE[cD],
        range: aD - ED,
        span: kD ? TD : ED === -aD ? TD - 2 : TD - 1
      }
    }

    function RE(DD) {
      return null !== DD && "object" === typeof DD && void 0 !== DD.quantized
    }

    function XE(DD, ED) {
      if (DD.wrap) {
        if (!Number.isFinite(ED)) return 0;
        const aD = DD.range;
        let cD = (ED - DD.min) % aD;
        cD < 0 && (cD += aD);
        const mD = DD.span;
        return Math.floor(cD / aD * mD + .5) % mD
      }
      if (ED !== ED) return 0;
      const aD = ED < DD.min ? DD.min : ED > DD.max ? DD.max : ED;
      return Math.floor((aD - DD.min) / DD.range * DD.span + .5)
    }

    function oE(DD, ED) {
      return DD.min + ED / DD.span * DD.range
    }

    function LE(DD) {
      const ED = EE[DD.wire];
      return (aD, cD, mD) => ED(aD, XE(DD, cD), mD)
    }
    class xE {
      types = {};
      schemas = new Map;
      hasFilters = !1;
      static inheritedTypes = new WeakMap;
      static cachedContexts = new WeakMap;
      static register(DD) {
        const ED = Object.getPrototypeOf(DD);
        if (ED !== Kc) {
          let aD = xE.inheritedTypes.get(ED);
          aD || (aD = new Set, xE.inheritedTypes.set(ED, aD)), aD.add(DD)
        }
      }
      static cache(DD) {
        let ED = xE.cachedContexts.get(DD);
        return ED || (ED = new xE(DD), xE.cachedContexts.set(DD, ED)), ED
      }
      constructor(DD) {
        DD && this.discoverTypes(DD)
      }
      has(DD) {
        return this.schemas.has(DD)
      }
      get(DD) {
        return this.types[DD]
      }
      add(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.schemas.size;
        return !this.schemas.has(DD) && (this.types[ED] = DD, null == DD[Symbol.metadata] && UE.initialize(DD), this.schemas.set(DD, ED), !0)
      }
      getTypeId(DD) {
        return this.schemas.get(DD)
      }
      discoverTypes(DD) {
        if (!this.add(DD)) return;
        xE.inheritedTypes.get(DD)?.forEach((DD => {
          this.discoverTypes(DD)
        }));
        let ED = DD;
        for (;
          (ED = Object.getPrototypeOf(ED)) && ED !== Kc && ED !== Function.prototype;) this.discoverTypes(ED);
        const aD = DD[Symbol.metadata];
        (aD[KD] || aD[JD]) && (this.hasFilters = !0);
        for (const cD in aD) {
          const DD = aD[cD].type;
          if ("string" !== typeof DD && !RE(DD))
            if ("function" === typeof DD) this.discoverTypes(DD);
            else {
              const ED = Object.values(DD)[0];
              if ("string" === typeof ED) continue;
              this.discoverTypes(ED)
            }
        }
      }
      debug() {
        return `TypeContext ->\n\tSchema types: ${this.schemas.size}\n\thasFilters: ${this.hasFilters}`
      }
    }

    function iE(DD) {
      const ED = fE(DD);
      return ED ? {
        complexTypeKlass: WE[ED],
        childType: DD[ED]
      } : {
        complexTypeKlass: !1,
        childType: DD
      }
    }

    function zE(DD, ED) {
      const aD = lE(DD),
        cD = fE(aD),
        mD = cD && fE(aD[cD]);
      if (mD) throw new Error(`${ED?`${ED}: `:""}@colyseus/schema: nested collections are not supported ("${cD}" of "${mD}"). Collections can only hold primitive types or Schema classes, wrap the inner ${mD} in a Schema class.`);
      return aD
    }

    function fE(DD) {
      return "object" === typeof DD && null !== DD ? Object.keys(DD).find((DD => void 0 !== WE[DD])) : void 0
    }

    function lE(DD) {
      if ("object" !== typeof DD || null === DD) return DD;
      if (Array.isArray(DD)) return {
        array: lE(DD[0])
      };
      const ED = function(DD) {
        const ED = Object.keys(DD),
          aD = ED.filter((DD => /\d+/.test(DD)));
        if (aD.length > 0 && aD.length === ED.length / 2 && DD[DD[aD[0]]] == aD[0]) return "number";
        if (ED.length > 0 && ED.every((ED => DD[ED] === ED))) return "string"
      }(DD);
      if (ED) return ED;
      if (RE(DD)) return "string" === typeof DD.quantized.wire ? DD : {
        quantized: JE(DD.quantized)
      };
      if (void 0 !== DD.type) return lE(DD.type);
      const aD = fE(DD);
      return aD && (DD[aD] = lE(DD[aD])), DD
    }
    const hE = [tD, QD, rD, qD, BD, JD, ND];

    function YE(DD, ED, aD) {
      DD[ED] || Object.defineProperty(DD, ED, {
        value: [],
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), DD[ED].push(aD)
    }
    const UE = {
        addField(DD, ED, aD, cD, mD) {
          if (ED >= 63) throw new Error(`Can't define field '${aD}'.\nSchema instances may only have up to 63 fields.`);
          DD[ED] = Object.assign(DD[ED] || {}, {
            type: cD,
            index: ED,
            name: aD
          }), Object.defineProperty(DD, AD, {
            value: DD[AD] || {},
            enumerable: !1,
            configurable: !0
          }), DD[AD][aD] = mD || {
            value: void 0,
            writable: !0,
            enumerable: !0,
            configurable: !0
          }, Object.defineProperty(DD, GD, {
            value: ED,
            enumerable: !1,
            configurable: !0
          }), Object.defineProperty(DD, aD, {
            value: ED,
            enumerable: !1,
            configurable: !0
          }), "string" === typeof DD[ED].type || RE(DD[ED].type) || (void 0 === DD[tD] && Object.defineProperty(DD, tD, {
            value: [],
            enumerable: !1,
            configurable: !0
          }), DD[tD].push(ED));
          const kD = DD[ED].type;
          if (kD && "object" === typeof kD && void 0 !== kD.stream) {
            if (void 0 !== kD.array) throw new Error(PE);
            DD[ED].stream = !0, DD[JD] || Object.defineProperty(DD, JD, {
              value: [],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), DD[JD].includes(ED) || DD[JD].push(ED);
            const mD = cD?.priority;
            "function" === typeof mD && UE.setStreamPriority(DD, aD, mD)
          }
        },
        setTag(DD, ED, aD) {
          const cD = DD[ED];
          if (DD[cD].tag = aD, DD[KD] || (Object.defineProperty(DD, KD, {
              value: [],
              enumerable: !1,
              configurable: !0
            }), Object.defineProperty(DD, HD, {
              value: {},
              enumerable: !1,
              configurable: !0
            })), DD[KD].push(cD), aD < 0) DD[HD][aD] || (DD[HD][aD] = []), DD[HD][aD].push(cD);
          else
            for (let mD = aD; mD > 0; mD &= mD - 1) {
              const ED = mD & -mD;
              DD[HD][ED] || (DD[HD][ED] = []), DD[HD][ED].push(cD)
            }
        },
        setUnreliable(DD, ED) {
          const aD = DD[ED];
          if ("string" !== typeof DD[aD].type) throw new Error(`@unreliable cannot be applied to ref-type field "${ED}". For ref-type fields, mark each primitive sub-field with @unreliable instead. See README "Limitations and best practices".`);
          DD[aD].unreliable = !0, DD[QD] || Object.defineProperty(DD, QD, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), DD[QD].push(aD)
        },
        setPatchOnly(DD, ED) {
          const aD = DD[ED];
          if (DD[aD].fullStateOnly) throw new Error(`field "${ED}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          DD[aD].patchOnly = !0, YE(DD, rD, aD), YE(DD, qD, aD)
        },
        setDeprecated(DD, ED) {
          const aD = DD[ED];
          DD[aD].deprecated = !0, YE(DD, qD, aD), Object.defineProperty(DD, aD, {
            value: DD[aD],
            enumerable: !1,
            configurable: !0
          })
        },
        setFullStateOnly(DD, ED) {
          const aD = DD[ED];
          if (DD[aD].patchOnly) throw new Error(`field "${ED}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          DD[aD].fullStateOnly = !0, YE(DD, BD, aD)
        },
        setStream(DD, ED) {
          const aD = DD[ED];
          DD[aD].stream = !0, DD[JD] || Object.defineProperty(DD, JD, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), DD[JD].push(aD)
        },
        setStreamPriority(DD, ED, aD) {
          const cD = DD[ED];
          DD[RD] || Object.defineProperty(DD, RD, {
            value: {},
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), DD[RD][cD] = aD
        },
        getStreamPriority: (DD, ED) => DD?.[RD]?.[ED],
        defineField(DD, ED, aD, cD, mD) {
          const kD = zE(mD, `${DD.name}.${cD}`),
            {
              complexTypeKlass: TD,
              childType: vD
            } = iE(kD);
          UE.addField(ED, aD, cD, kD, Mc(cD, aD, vD, TD)), ED[AD][cD] && Object.defineProperty(DD.prototype, cD, ED[AD][cD]), ("string" === typeof kD || RE(kD)) && (ED[ND] || Object.defineProperty(ED, ND, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), ED[ND][aD] = "string" === typeof kD ? EE[kD] : LE(kD.quantized))
        },
        setFields(DD, ED) {
          const aD = DD.prototype.constructor;
          xE.register(aD);
          const cD = Object.getPrototypeOf(aD),
            mD = cD && cD[Symbol.metadata],
            kD = UE.initialize(aD);
          aD[nD] || (aD[nD] = Kc[nD]), aD[sD] || (aD[sD] = Kc[sD]), aD[ID] || (aD[ID] = Kc[ID]), aD.prototype.toJSON || (aD.prototype.toJSON = Kc.prototype.toJSON);
          let TD = kD[GD] ?? (mD && mD[GD]) ?? -1;
          TD++, kD[ND] || Object.defineProperty(kD, ND, {
            value: mD?.[ND] ? [...mD[ND]] : [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          });
          for (const vD in ED) {
            if (void 0 !== kD[vD]) throw new Error(`@colyseus/schema: Duplicate '${vD}' definition on '${aD.name||"(anonymous)"}'.`);
            UE.defineField(aD, kD, TD, vD, ED[vD]), TD++
          }
          return DD
        },
        isDeprecated: (DD, ED) => !0 === DD[ED].deprecated,
        initialize(DD) {
          const ED = Object.getPrototypeOf(DD),
            aD = ED[Symbol.metadata];
          let cD = DD[Symbol.metadata] ?? Object.create(null);
          if (ED !== Kc && cD === aD && (cD = Object.create(null), aD)) {
            Object.setPrototypeOf(cD, aD), Object.defineProperty(cD, GD, {
              value: aD[GD],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), void 0 !== aD[KD] && (Object.defineProperty(cD, KD, {
              value: [...aD[KD]],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), Object.defineProperty(cD, HD, {
              value: {
                ...aD[HD]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            }));
            for (const DD of hE) {
              const ED = aD[DD];
              void 0 !== ED && Object.defineProperty(cD, DD, {
                value: [...ED],
                enumerable: !1,
                configurable: !0,
                writable: !0
              })
            }
            Object.defineProperty(cD, AD, {
              value: {
                ...aD[AD]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            })
          }
          return Object.defineProperty(DD, Symbol.metadata, {
            value: cD,
            writable: !1,
            configurable: !0
          }), cD
        },
        isValidInstance: DD => DD.constructor[Symbol.metadata] && Object.prototype.hasOwnProperty.call(DD.constructor[Symbol.metadata], GD),
        getFields(DD) {
          const ED = DD[Symbol.metadata],
            aD = {};
          for (let cD = 0; cD <= ED[GD]; cD++) aD[ED[cD].name] = ED[cD].type;
          return aD
        },
        hasViewTagAtIndex: (DD, ED) => DD?.[KD]?.includes(ED),
        hasUnreliableAtIndex: (DD, ED) => DD?.[QD]?.includes(ED),
        hasPatchOnlyAtIndex: (DD, ED) => DD?.[rD]?.includes(ED),
        hasFullStateOnlyAtIndex: (DD, ED) => DD?.[BD]?.includes(ED),
        hasStreamAtIndex: (DD, ED) => DD?.[JD]?.includes(ED)
      },
      pE = (DD, ED, aD) => DD(ED, aD);
    class gE {
      dirtyLow = 0;
      dirtyHigh = 0;
      ops;
      constructor(DD) {
        this.ops = new Uint8Array(Math.max(DD + 1, 1))
      }
      record(DD, ED) {
        const aD = this.ops[DD];
        0 === aD ? this.ops[DD] = ED : (aD === mD.DELETE || aD === mD.ADD && ED === mD.DELETE_AND_ADD) && (this.ops[DD] = mD.DELETE_AND_ADD), DD < 32 ? this.dirtyLow |= 1 << DD : this.dirtyHigh |= 1 << DD - 32
      }
      recordDelete(DD, ED) {
        this.ops[DD] = ED, DD < 32 ? this.dirtyLow |= 1 << DD : this.dirtyHigh |= 1 << DD - 32
      }
      recordRaw(DD, ED) {
        this.record(DD, ED)
      }
      operationAt(DD) {
        const ED = this.ops[DD];
        return 0 === ED ? void 0 : ED
      }
      setOperationAt(DD, ED) {
        this.ops[DD] = ED
      }
      forEach(DD) {
        this.forEachWithCtx(DD, pE)
      }
      forEachWithCtx(DD, ED) {
        let aD = this.dirtyLow,
          cD = this.dirtyHigh;
        const mD = this.ops;
        for (; 0 !== aD;) {
          const cD = aD & -aD,
            kD = 31 - Math.clz32(cD);
          aD ^= cD, ED(DD, kD, mD[kD])
        }
        for (; 0 !== cD;) {
          const aD = cD & -cD,
            kD = 31 - Math.clz32(aD) + 32;
          cD ^= aD, ED(DD, kD, mD[kD])
        }
      }
      size() {
        return OE(this.dirtyLow) + OE(this.dirtyHigh)
      }
      has() {
        return 0 !== (this.dirtyLow | this.dirtyHigh)
      }
      reset() {
        this.dirtyLow = 0, this.dirtyHigh = 0, this.ops.fill(0)
      }
    }
    class ZE {
      nH = new Map;
      pureOps = [];
      record(DD, ED) {
        const aD = this.nH.get(DD);
        void 0 === aD ? this.nH.set(DD, ED) : (aD === mD.DELETE || aD === mD.ADD && ED === mD.DELETE_AND_ADD) && this.nH.set(DD, mD.DELETE_AND_ADD)
      }
      recordDelete(DD, ED) {
        this.nH.set(DD, ED)
      }
      recordRaw(DD, ED) {
        this.nH.set(DD, ED)
      }
      recordPure(DD) {
        this.pureOps.push([this.nH.size, DD])
      }
      operationAt(DD) {
        return this.nH.get(DD)
      }
      setOperationAt(DD, ED) {
        this.nH.has(DD) && this.nH.set(DD, ED)
      }
      forEach(DD) {
        this.forEachWithCtx(DD, pE)
      }
      forEachWithCtx(DD, ED) {
        const aD = this.pureOps;
        if (aD.length > 0) {
          let cD = 0,
            mD = 0;
          for (const [kD, TD] of this.nH) {
            for (; cD < aD.length && aD[cD][0] <= mD;) {
              const mD = aD[cD++][1];
              ED(DD, -mD, mD)
            }
            ED(DD, kD, TD), mD++
          }
          for (; cD < aD.length;) {
            const mD = aD[cD++][1];
            ED(DD, -mD, mD)
          }
        } else
          for (const [cD, mD] of this.nH) ED(DD, cD, mD)
      }
      size() {
        return this.nH.size + this.pureOps.length
      }
      has() {
        return this.nH.size > 0 || this.pureOps.length > 0
      }
      reset() {
        this.nH.clear(), this.pureOps.length = 0
      }
      shift(DD) {
        const ED = new Map;
        for (const [aD, cD] of this.nH) ED.set(aD + DD, cD);
        this.nH = ED
      }
    }

    function OE(DD) {
      return 16843009 * ((DD = (858993459 & (DD -= DD >>> 1 & 1431655765)) + (DD >>> 2 & 858993459)) + (DD >>> 4) & 252645135) >>> 24
    }

    function dE(DD) {
      if (void 0 === DD) return 0;
      let ED = 0;
      for (let aD = 0, cD = DD.length; aD < cD; aD++) {
        const cD = DD[aD];
        cD < 32 && (ED |= 1 << cD)
      }
      return ED
    }

    function Da(DD) {
      const ED = DD.constructor;
      if (Object.prototype.hasOwnProperty.call(ED, PD)) return ED[PD];
      const aD = ED[Symbol.metadata],
        cD = UE.isValidInstance(DD),
        mD = (aD?.[KD]?.length ?? 0) > 0,
        kD = function(DD) {
          const ED = [],
            aD = [],
            cD = [],
            mD = [],
            kD = DD?.[GD];
          if (void 0 === kD) return {
            names: ED,
            types: aD,
            tags: cD,
            encoders: mD
          };
          const TD = DD[ND];
          for (let vD = 0; vD <= kD; vD++) {
            const kD = DD[vD];
            void 0 !== kD ? (ED[vD] = kD.name, aD[vD] = kD.type, cD[vD] = kD.tag, mD[vD] = TD?.[vD]) : (ED[vD] = void 0, aD[vD] = void 0, cD[vD] = void 0, mD[vD] = void 0)
          }
          return {
            names: ED,
            types: aD,
            tags: cD,
            encoders: mD
          }
        }(aD),
        TD = cD && !mD ? void 0 : ED[uD],
        vD = {
          encoder: ED[sD],
          filter: TD,
          metadata: aD,
          isSchema: cD,
          filterBitmask: cD ? dE(aD?.[KD]) : 0,
          hasAnyFullStateOnly: (aD?.[BD]?.length ?? 0) > 0,
          hasAnyUnreliable: (aD?.[QD]?.length ?? 0) > 0,
          hasAnyStream: (aD?.[JD]?.length ?? 0) > 0,
          hasAnyView: mD,
          fullStateOnlyBitmask: dE(aD?.[BD]),
          unreliableBitmask: dE(aD?.[QD]),
          streamBitmask: dE(aD?.[JD]),
          names: kD.names,
          types: kD.types,
          tags: kD.tags,
          encoders: kD.encoders
        };
      return Object.defineProperty(ED, PD, {
        value: vD,
        enumerable: !1,
        writable: !0,
        configurable: !0
      }), vD
    }

    function Ea(DD, ED) {
      if (void 0 !== DD.parentRef && ED(DD.parentRef, DD._parentIndex)) return !0;
      for (let aD = DD.extraParents; void 0 !== aD; aD = aD.next)
        if (ED(aD.ref, aD.index)) return !0;
      return !1
    }
    const aa = (DD, ED) => {
        DD.isFieldUnreliable(ED) ? DD.ensureUnreliableRecorder().record(ED, mD.ADD) : DD.record(ED, mD.ADD)
      },
      ca = (DD, ED) => DD(ED);

    function ma(DD, ED, aD) {
      const cD = DD.refTarget;
      if (void 0 !== cD[jD]) {
        if (DD.isPatchOnly) return;
        if (Array.isArray(cD.items)) {
          const DD = cD.items;
          for (let cD = 0, mD = DD.length; cD < mD; cD++) void 0 !== DD[cD] && aD(ED, cD)
        } else if (void 0 !== cD.journal)
          for (const [DD, mD] of cD.journal.keyByIndex) cD.$items.has(mD) && aD(ED, DD);
        else if (void 0 !== cD.$items)
          for (const DD of cD.$items.keys()) aD(ED, DD)
      } else {
        const mD = DD.metadata;
        if (!mD) return;
        const kD = mD[GD] ?? -1,
          TD = mD[qD],
          vD = DD.encDescriptor.names;
        for (let DD = 0; DD <= kD; DD++) {
          const mD = vD[DD];
          if (void 0 === mD) continue;
          if (TD && TD.includes(DD)) continue;
          const kD = cD[mD];
          void 0 !== kD && null !== kD && aD(ED, DD)
        }
      }
    }

    function ka(DD, ED, aD, cD) {
      ! function(DD, ED, aD) {
        if (!ED) return;
        const cD = ED[FD],
          mD = !cD._isSchema;
        let kD;
        mD ? (ED = cD.parent, aD = cD.parentIndex, kD = ED?.[FD].metadata) : kD = cD.metadata;
        const TD = (kD?.[rD]?.includes(aD) ? Pa : 0) | (kD?.[BD]?.includes(aD) ? Na : 0),
          vD = cD.flags & Ka | TD,
          nD = DD.flags;
        DD.flags = nD | vD;
        vD & ~nD & Na && (DD.reset(), DD.unreliableRecorder?.reset());
        const sD = DD.root?.types;
        if (!sD?.hasFilters) return;
        const ID = kD?.[KD]?.includes(aD) ?? !1,
          uD = kD?.[JD]?.includes(aD) ?? !1,
          yD = cD.isFiltered || ID || uD;
        if (DD.isFiltered = yD, uD && !mD) {
          DD.isStreamCollection = !0;
          const ED = GE(DD.ref);
          if (void 0 === ED.priority) {
            const DD = UE.getStreamPriority(kD, aD);
            void 0 !== DD && (ED.priority = DD)
          }
          DD.root?.registerStream(DD.ref)
        }
        if (yD) {
          const ED = va(DD);
          DD.isVisibilitySharedWithParent = cD.isFiltered && ED && !uD && (!ID || mD && kD[aD].tag !== Cc)
        }
      }(DD, ED, aD), DD.isFullStateOnly || (DD.has() && DD.root?.enqueueChangeTree(DD), DD.unreliableRecorder?.has() && DD.root?.enqueueUnreliable(DD), DD.has() || DD.unreliableRecorder?.has() || DD.root?.enqueueChangeTree(DD))
    }

    function Ta(DD) {
      const ED = DD.pendingFilterRefresh;
      for (let aD = 0; aD < ED.length; aD++) {
        const DD = ED[aD];
        0 !== (DD.flags & ta) && na(DD)
      }
      ED.length = 0
    }

    function va(DD) {
      return DD._isSchema || "string" !== typeof DD.refTarget[jD]
    }

    function na(DD) {
      DD.flags &= ~ta;
      const ED = DD.root;
      if (void 0 === ED || void 0 === DD.parentRef) return;
      const aD = va(DD);
      let cD = Sa(DD, DD.parentRef, DD._parentIndex, aD);
      for (let kD = DD.extraParents; void 0 !== kD && cD !== ya; kD = kD.next) cD |= Sa(DD, kD.ref, kD.index, aD);
      if (0 === cD) return;
      DD.isVisibilitySharedWithParent = 0 !== (cD & ua);
      const mD = 0 === (cD & Ia);
      mD !== DD.isFiltered && (DD.isFiltered = mD, mD || DD.isFullStateOnly || (DD.forEachLiveWithCtx(DD, aa), DD.has() && ED.enqueueChangeTree(DD), DD.unreliableRecorder?.has() && ED.enqueueUnreliable(DD)), DD.forEachChildWithCtx(DD, Ca))
    }
    const sa = 1,
      Ia = 2,
      ua = 4,
      ya = sa | Ia | ua;

    function Sa(DD, ED, aD, cD) {
      const mD = ED[FD];
      if (mD.root !== DD.root || ! function(DD, ED, aD) {
          const cD = ED.refTarget;
          if (ED.isArray) {
            const ED = cD.items,
              mD = ED[aD];
            if (void 0 !== mD && mD[FD] === DD) return !0;
            for (let aD = 0, cD = ED.length; aD < cD; aD++) {
              const cD = ED[aD];
              if (void 0 !== cD && cD[FD] === DD) return !0
            }
            return !1
          }
          const mD = ED.getValue(aD);
          return void 0 !== mD && mD[FD] === DD
        }(DD, mD, aD)) return 0;
      mD.flags & ta && na(mD);
      let kD = sa;
      if (mD._isSchema) {
        void 0 !== mD.encDescriptor.tags[aD] || mD.isFieldStream(aD) || (mD.isFiltered ? cD && (kD |= ua) : kD |= Ia)
      } else if (mD.isFiltered) {
        if (cD && !mD.isStreamCollection) {
          const DD = mD.parent?.[FD];
          (DD?._isSchema ? DD.encDescriptor.tags[mD.parentIndex] : void 0) !== Cc && (kD |= ua)
        }
      } else kD |= Ia;
      return kD
    }
    const Ca = (DD, ED, aD) => {
      na(ED)
    };

    function Fa(DD, ED, aD, cD) {
      if (DD.addParent(ED, cD), !aD) return;
      const mD = aD.add(DD);
      aD !== DD.root && (DD.root = aD, ka(DD, ED, cD));
      const kD = ED?.[FD];
      if (void 0 !== kD && void 0 !== kD.subscribedViews && void 0 !== ED[jD] && function(DD, ED, aD, cD) {
          const mD = DD.subscribedViews;
          if (void 0 === mD) return;
          const kD = DD.isStreamCollection,
            TD = kD ? DD.ref : void 0,
            vD = kD ? void 0 : aD[FD];
          for (let nD = 0, sD = mD.length; nD < sD; nD++) {
            let DD = mD[nD];
            for (; 0 !== DD;) {
              const aD = DD & -DD;
              DD ^= aD;
              const sD = 32 * nD + (31 - Math.clz32(aD)),
                ID = cD.activeViews.get(sD),
                uD = ID?.deref();
              void 0 !== uD ? kD ? rE(TD, sD, ED) : void 0 !== vD && uD.markVisible(vD) : mD[nD] &= ~aD
            }
          }
        }(kD, cD, DD.ref, aD), mD) {
        let ED = ba[Wa];
        void 0 === ED && (ED = {
          parentRef: void 0,
          root: void 0
        }, ba[Wa] = ED), ED.parentRef = DD.ref, ED.root = aD, Wa++, Va(DD, ED, wa), Wa--
      }
    }

    function ja(DD, ED, aD) {
      DD(ED, aD)
    }

    function Va(DD, ED, aD) {
      const cD = DD.refTarget;
      if (cD[jD]) {
        if ("string" !== typeof cD[jD]) {
          const DD = cD.items;
          if (void 0 !== DD)
            for (let cD = 0, mD = DD.length; cD < mD; cD++) {
              const mD = DD[cD];
              mD && aD(ED, mD[FD], cD)
            } else {
              const DD = cD.$items,
                mD = cD._collectionIndexes;
              for (const cD of DD.keys()) {
                const kD = DD.get(cD);
                kD && aD(ED, kD[FD], mD?.[cD] ?? cD)
              }
            }
        }
      } else {
        const mD = DD.metadata,
          kD = mD?.[tD];
        if (!kD) return;
        const TD = DD.encDescriptor.names;
        for (let DD = 0, vD = kD.length; DD < vD; DD++) {
          const mD = kD[DD],
            vD = cD[TD[mD]];
          vD && aD(ED, vD[FD], mD)
        }
      }
    }

    function ea(DD, ED, aD) {
      ED.root !== DD ? ED.setRoot(DD) : DD.add(ED)
    }
    const ba = [];
    let Wa = 0;

    function wa(DD, ED, aD) {
      if (ED.root === DD.root) return DD.root.add(ED), void DD.root.moveNextToParent(ED);
      ED.setParent(DD.parentRef, DD.root, aD)
    }

    function Ma(DD, ED, aD) {
      const cD = (3 & aD) << 3;
      return aD < 4 ? DD >>> cD & 255 : ED >>> cD & 255
    }
    const Aa = (DD, ED, aD) => DD(ED, aD);
    const Pa = 16,
      Na = 32,
      Ga = 128,
      ta = 256,
      Ka = Pa | Na;
    class Ha {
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
      set isFiltered(DD) {
        this.flags = DD ? 1 | this.flags : -2 & this.flags
      }
      get isVisibilitySharedWithParent() {
        return 0 !== (2 & this.flags)
      }
      set isVisibilitySharedWithParent(DD) {
        this.flags = DD ? 2 | this.flags : -3 & this.flags
      }
      get isNew() {
        return 0 !== (4 & this.flags)
      }
      set isNew(DD) {
        this.flags = DD ? 4 | this.flags : -5 & this.flags
      }
      get isUnreliable() {
        return 0 !== (8 & this.flags)
      }
      set isUnreliable(DD) {
        this.flags = DD ? 8 | this.flags : -9 & this.flags
      }
      get isPatchOnly() {
        return 0 !== (this.flags & Pa)
      }
      set isPatchOnly(DD) {
        this.flags = DD ? this.flags | Pa : this.flags & ~Pa
      }
      get isFullStateOnly() {
        return 0 !== (this.flags & Na)
      }
      set isFullStateOnly(DD) {
        this.flags = DD ? this.flags | Na : this.flags & ~Na
      }
      get isStreamCollection() {
        return 0 !== (64 & this.flags)
      }
      set isStreamCollection(DD) {
        this.flags = DD ? 64 | this.flags : -65 & this.flags
      }
      get needsRestage() {
        return 0 !== (this.flags & Ga)
      }
      set needsRestage(DD) {
        this.flags = DD ? this.flags | Ga : -129 & this.flags
      }
      get hasFilteredFields() {
        return this.isFiltered || this.encDescriptor.hasAnyView
      }
      ensureUnreliableRecorder() {
        return void 0 === this.unreliableRecorder && (this.unreliableRecorder = this._isSchema ? new gE(this.metadata?.[GD] ?? 0) : new ZE), this.unreliableRecorder
      }
      isFieldUnreliable(DD) {
        const ED = this.encDescriptor;
        return !!ED.hasAnyUnreliable && (DD < 32 ? 0 !== (ED.unreliableBitmask & 1 << DD) : UE.hasUnreliableAtIndex(this.metadata, DD))
      }
      isFieldFullStateOnly(DD) {
        if (this.isFullStateOnly) return !0;
        const ED = this.encDescriptor;
        return !!ED.hasAnyFullStateOnly && (DD < 32 ? 0 !== (ED.fullStateOnlyBitmask & 1 << DD) : UE.hasFullStateOnlyAtIndex(this.metadata, DD))
      }
      isFieldStream(DD) {
        const ED = this.encDescriptor;
        return !!ED.hasAnyStream && (DD < 32 ? 0 !== (ED.streamBitmask & 1 << DD) : UE.hasStreamAtIndex(this.metadata, DD))
      }
      constructor(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DD;
        this.ref = DD, this.refTarget = ED;
        const aD = Da(DD);
        this.encDescriptor = aD, this.metadata = aD.metadata;
        const cD = aD.isSchema;
        if (this._isSchema = cD, this.ops = void 0, this.collDirty = void 0, this.collPureOps = void 0, cD) {
          const DD = this.metadata?.[GD] ?? 0;
          DD > 7 && (this.ops = new Uint8Array(DD + 1))
        } else this.collDirty = new Map
      }
      _opAt(DD) {
        const ED = this.ops;
        if (void 0 !== ED) return ED[DD];
        const aD = (3 & DD) << 3;
        return DD < 4 ? this.opsLow >>> aD & 255 : this.opsHigh >>> aD & 255
      }
      _opPut(DD, ED) {
        const aD = this.ops;
        if (void 0 !== aD) return void(aD[DD] = ED);
        const cD = (3 & DD) << 3,
          mD = ~(255 << cD);
        DD < 4 ? this.opsLow = this.opsLow & mD | ED << cD : this.opsHigh = this.opsHigh & mD | ED << cD
      }
      _markDirty(DD) {
        DD < 32 ? this.dirtyLow |= 1 << DD : this.dirtyHigh |= 1 << DD - 32
      }
      record(DD, ED) {
        if (this._isSchema) {
          const aD = this._opAt(DD);
          0 === aD ? this._opPut(DD, ED) : (aD === mD.DELETE || aD === mD.ADD && ED === mD.DELETE_AND_ADD) && this._opPut(DD, mD.DELETE_AND_ADD), this._markDirty(DD)
        } else {
          const aD = this.collDirty,
            cD = aD.get(DD);
          let kD;
          kD = void 0 === cD ? ED : cD === mD.DELETE || cD === mD.ADD && ED === mD.DELETE_AND_ADD ? mD.DELETE_AND_ADD : cD, aD.set(DD, kD)
        }
      }
      recordDelete(DD, ED) {
        this._isSchema ? (this._opPut(DD, ED), this._markDirty(DD)) : this.collDirty.set(DD, ED)
      }
      recordRaw(DD, ED) {
        this._isSchema ? (this._opPut(DD, ED), this._markDirty(DD)) : this.collDirty.set(DD, ED)
      }
      recordPure(DD) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): pure operations are not supported");
        (this.collPureOps ??= []).push([this.collDirty.size, DD])
      }
      operationAt(DD) {
        if (this._isSchema) {
          const ED = this._opAt(DD);
          return 0 === ED ? void 0 : ED
        }
        return this.collDirty.get(DD)
      }
      setOperationAt(DD, ED) {
        if (this._isSchema) this._opPut(DD, ED);
        else {
          const aD = this.collDirty;
          aD.has(DD) && aD.set(DD, ED)
        }
      }
      forEach(DD) {
        this.forEachWithCtx(DD, Aa)
      }
      forEachWithCtx(DD, ED) {
        if (this._isSchema) {
          let aD = this.dirtyLow,
            cD = this.dirtyHigh;
          const mD = this.ops;
          if (void 0 !== mD) {
            for (; 0 !== aD;) {
              const cD = aD & -aD,
                kD = 31 - Math.clz32(cD);
              aD ^= cD, ED(DD, kD, mD[kD])
            }
            for (; 0 !== cD;) {
              const aD = cD & -cD,
                kD = 31 - Math.clz32(aD) + 32;
              cD ^= aD, ED(DD, kD, mD[kD])
            }
          } else {
            const cD = this.opsLow,
              mD = this.opsHigh;
            for (; 0 !== aD;) {
              const kD = aD & -aD,
                TD = 31 - Math.clz32(kD);
              aD ^= kD, ED(DD, TD, Ma(cD, mD, TD))
            }
          }
          return
        }
        const aD = this.collDirty,
          cD = this.collPureOps;
        if (void 0 !== cD && cD.length > 0) {
          let mD = 0,
            kD = 0;
          for (const [TD, vD] of aD) {
            for (; mD < cD.length && cD[mD][0] <= kD;) {
              const aD = cD[mD++][1];
              ED(DD, -aD, aD)
            }
            ED(DD, TD, vD), kD++
          }
          for (; mD < cD.length;) {
            const aD = cD[mD++][1];
            ED(DD, -aD, aD)
          }
        } else
          for (const [mD, kD] of aD) ED(DD, mD, kD)
      }
      size() {
        return this._isSchema ? OE(this.dirtyLow) + OE(this.dirtyHigh) : this.collDirty.size + (this.collPureOps?.length ?? 0)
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
      insertAt(DD, ED) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): insertAt is not supported");
        const aD = this.collDirty,
          cD = new Map,
          kD = !this.paused && !this.isFullStateOnly;
        if (DD > 0)
          for (const [mD, TD] of aD) mD < DD && cD.set(mD, TD);
        if (kD)
          for (let TD = 0; TD < ED; TD++) cD.set(DD + TD, mD.ADD);
        for (const [mD, TD] of aD) mD >= DD && cD.set(mD + ED, TD);
        this.collDirty = cD, kD && this.root?.enqueueChangeTree(this)
      }
      removeAt(DD, ED) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): removeAt is not supported");
        const aD = this.collDirty,
          cD = DD + ED;
        let mD = !1;
        for (const TD of aD.keys())
          if (TD >= cD) {
            mD = !0;
            break
          } if (!mD) {
          for (let ED = DD; ED < cD; ED++) aD.delete(ED);
          return
        }
        const kD = new Map;
        for (const [TD, vD] of aD) TD < DD ? kD.set(TD, vD) : TD >= cD && kD.set(TD - ED, vD);
        this.collDirty = kD
      }
      unshift(DD) {
        this.insertAt(0, DD)
      }
      setRoot(DD) {
        ! function(DD, ED) {
          DD.root = ED;
          const aD = ED.add(DD);
          ka(DD, DD.parent, DD.parentIndex), aD && Va(DD, ED, ea)
        }(this, DD)
      }
      setParent(DD, ED, aD) {
        Fa(this, DD, ED, aD)
      }
      forEachChild(DD) {
        Va(this, DD, ja)
      }
      forEachChildWithCtx(DD, ED) {
        Va(this, DD, ED)
      }
      forEachLive(DD) {
        ma(this, DD, ca)
      }
      forEachLiveWithCtx(DD, ED) {
        ma(this, DD, ED)
      }
      operation(DD) {
        this.paused || this.isFullStateOnly || (this.recordPure(DD), this.root?.enqueueChangeTree(this))
      }
      _routeAndRecord(DD, ED, aD) {
        if (!this.paused && !this.isFieldFullStateOnly(DD)) {
          if (this.isFieldUnreliable(DD) && !this.isNew) {
            const cD = this.ensureUnreliableRecorder();
            return aD ? cD.recordRaw(DD, ED) : cD.record(DD, ED), void this.root?.enqueueUnreliable(this)
          }
          aD ? this.recordRaw(DD, ED) : this.record(DD, ED), this.root?.enqueueChangeTree(this)
        }
      }
      change(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mD.ADD;
        this._routeAndRecord(DD, ED, !1)
      }
      indexedOperation(DD, ED) {
        this._routeAndRecord(DD, ED, !0)
      }
      getChange(DD) {
        return this.operationAt(DD)
      }
      pause() {
        this.paused = !0
      }
      resume() {
        this.paused = !1
      }
      untracked(DD) {
        const ED = this.paused;
        this.paused = !0;
        try {
          return DD()
        } finally {
          this.paused = ED
        }
      }
      markDirty(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mD.ADD;
        const aD = this.paused;
        this.paused = !1;
        try {
          this.change(DD, ED)
        } finally {
          this.paused = aD
        }
      }
      getValue(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.refTarget[yD](DD, ED)
      }
      delete(DD, ED) {
        if (void 0 === DD) {
          try {
            throw new Error(`@colyseus/schema ${this.ref.constructor.name}: trying to delete non-existing index '${DD}'`)
          } catch (km) {
            console.warn(km)
          }
          return
        }
        if (this.paused || this.isFieldFullStateOnly(DD)) return this.getValue(DD);
        const aD = this.isFieldUnreliable(DD) && !this.isNew;
        aD ? this.ensureUnreliableRecorder().recordDelete(DD, ED ?? mD.DELETE) : this.recordDelete(DD, ED ?? mD.DELETE);
        const cD = this.getValue(DD);
        return cD && cD[FD] && this.root?.remove(cD[FD]), aD ? this.root?.enqueueUnreliable(this) : this.root?.enqueueChangeTree(this), cD
      }
      endEncode() {
        this.reset(), this.changesNode = void 0, this._isSchema || this.refTarget[eD]?.(), this.isNew = !1
      }
      endEncodeUnreliable() {
        this.unreliableRecorder?.reset(), this.unreliableChangesNode = void 0, this._isSchema || this.refTarget[eD]?.()
      }
      discard() {
        this._isSchema || this.refTarget[eD]?.(), this.reset(), this.unreliableRecorder?.reset()
      }
      discardAll() {
        const DD = DD => {
          if (DD < 0) return;
          const ED = this.getValue(DD);
          ED && ED[FD] && ED[FD].discardAll()
        };
        this.forEach(DD), this.unreliableRecorder?.forEach(DD), this.discard()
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
      addParent(DD, ED) {
        ! function(DD, ED, aD) {
          if (DD.parentRef) {
            if (DD.parentRef[FD] === ED[FD]) return void(DD._parentIndex = aD);
            if (Ea(DD, ((DD, aD) => DD[FD] === ED[FD]))) return void(DD._parentIndex = aD)
          }
          void 0 === DD.parentRef ? (DD.parentRef = ED, DD._parentIndex = aD) : (DD.extraParents = {
            ref: DD.parentRef,
            index: DD._parentIndex,
            next: DD.extraParents
          }, DD.parentRef = ED, DD._parentIndex = aD)
        }(this, DD, ED)
      }
      setParentIndex(DD, ED) {
        ! function(DD, ED, aD) {
          if (void 0 !== DD.extraParents)
            if (DD.parentRef[FD] !== ED[FD]) {
              for (let cD = DD.extraParents; void 0 !== cD; cD = cD.next)
                if (cD.ref[FD] === ED[FD]) return void(cD.index = aD)
            } else DD._parentIndex = aD;
          else DD._parentIndex = aD
        }(this, DD, ED)
      }
      removeParent() {
        return function(DD, ED) {
          if (DD.parentRef && DD.parentRef[FD] === ED[FD]) return DD.extraParents ? (DD.parentRef = DD.extraParents.ref, DD._parentIndex = DD.extraParents.index, DD.extraParents = DD.extraParents.next) : (DD.parentRef = void 0, DD._parentIndex = void 0), !0;
          let aD = DD.extraParents,
            cD = null;
          for (; aD;) {
            if (aD.ref[FD] === ED[FD]) return cD ? cD.next = aD.next : DD.extraParents = aD.next, !0;
            cD = aD, aD = aD.next
          }
          return void 0 === DD.parentRef
        }(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.parent)
      }
      findParent(DD) {
        return function(DD, ED) {
          if (void 0 !== DD.parentRef && ED(DD.parentRef, DD._parentIndex)) return {
            ref: DD.parentRef,
            index: DD._parentIndex
          };
          for (let aD = DD.extraParents; void 0 !== aD; aD = aD.next)
            if (ED(aD.ref, aD.index)) return {
              ref: aD.ref,
              index: aD.index
            }
        }(this, DD)
      }
      hasParent(DD) {
        return Ea(this, DD)
      }
      indexInParent(DD) {
        return function(DD, ED) {
          if (DD.parentRef && DD.parentRef[FD] === ED[FD]) return DD._parentIndex;
          for (let aD = DD.extraParents; void 0 !== aD; aD = aD.next)
            if (aD.ref[FD] === ED[FD]) return aD.index
        }(this, DD)
      }
      getAllParents() {
        return function(DD) {
          const ED = [];
          DD.parentRef && ED.push({
            ref: DD.parentRef,
            index: DD._parentIndex
          });
          let aD = DD.extraParents;
          for (; aD;) ED.push({
            ref: aD.ref,
            index: aD.index
          }), aD = aD.next;
          return ED
        }(this)
      }
    }
    class Qa {
      ref;
      root = void 0;
      parentRef = void 0;
      paused = !1;
      isNew = !1;
      flags = 0;
      constructor(DD) {
        this.ref = DD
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
      untracked(DD) {
        return DD()
      }
      markDirty() {}
      forEachChild(DD) {
        const ED = this.ref;
        if (ED[jD]) {
          if ("string" !== typeof ED[jD])
            for (const [aD, cD] of ED.entries()) cD && DD(cD[FD], ED._collectionIndexes?.[aD] ?? aD);
          return
        }
        const aD = ED.constructor,
          cD = aD?.[Symbol.metadata];
        if (!cD) return;
        const mD = cD[tD] ?? [];
        for (let kD = 0; kD < mD.length; kD++) {
          const aD = mD[kD],
            TD = ED[cD[aD].name];
          TD && DD(TD[FD], aD)
        }
      }
      forEachChildWithCtx(DD, ED) {
        this.forEachChild(((aD, cD) => ED(DD, aD, cD)))
      }
      forEachLive() {}
      forEachLiveWithCtx() {}
      forEach() {}
    }

    function ra(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DD;
      var aD;
      Object.defineProperty(DD, FD, {
        value: (aD = ED, new Qa(aD)),
        enumerable: !1,
        writable: !0
      })
    }

    function qa(DD, ED, aD, cD, kD, TD, nD) {
      void 0 !== nD ? nD(ED, cD, TD) : "string" === typeof aD ? EE[aD]?.(ED, cD, TD) : null != aD[Symbol.metadata] ? (EE.number(ED, cD[vD], TD), (kD & mD.ADD) === mD.ADD && DD.tryEncodeTypeId(ED, aD, cD.constructor, TD)) : EE.number(ED, cD[vD], TD)
    }
    const Ba = function(DD, ED, aD, cD, kD, TD, vD, nD) {
        if (ED[TD.offset++] = 255 & (cD | kD), kD === mD.DELETE) return;
        const sD = aD.encDescriptor,
          ID = aD.ref,
          uD = ID[wD][cD] ?? ID[sD.names[cD]];
        qa(DD, ED, sD.types[cD], uD, kD, TD, sD.encoders[cD])
      },
      Ja = function(DD, ED, aD, cD, kD, TD) {
        if (ED[TD.offset++] = 255 & kD, EE.number(ED, cD, TD), kD === mD.DELETE) return;
        const vD = aD.ref;
        if ((kD & mD.ADD) === mD.ADD) {
          const DD = vD.$indexes.get(cD);
          EE.string(ED, DD, TD)
        }
        qa(DD, ED, vD[jD], vD[yD](cD), kD, TD)
      },
      Ra = function(DD, ED, aD, cD, kD, TD) {
        if (ED[TD.offset++] = 255 & kD, EE.number(ED, cD, TD), kD === mD.DELETE) return;
        const vD = aD.ref;
        qa(DD, ED, vD[jD], vD[yD](cD), kD, TD)
      },
      Xa = function(DD, ED, aD, cD, kD, TD) {
        const vD = aD.ref;
        (kD & mD.ADD) === mD.ADD && "function" === typeof vD.set ? Ja(DD, ED, aD, cD, kD, TD) : Ra(DD, ED, aD, cD, kD, TD)
      },
      oa = function(DD, ED, aD, cD, kD, TD, nD, sD) {
        const ID = aD.refTarget,
          uD = ID[jD],
          SD = "string" !== typeof uD;
        let CD;
        if (sD && aD.isFiltered && SD) {
          const DD = ID.tmpItems[cD];
          if (!DD) return;
          if (CD = DD[vD], kD === mD.DELETE) kD = mD.DELETE_BY_REFID;
          else if ((kD & mD.ADD) === mD.ADD) kD = mD.ADD_BY_REFID;
          else if ((kD & mD.MOVE) === mD.MOVE) return
        } else if (kD === mD.DELETE && SD) {
          const DD = ID.tmpItems[cD];
          if (!DD) return;
          CD = DD[vD], kD = mD.DELETE_BY_REFID
        } else CD = cD;
        if (ED[TD.offset++] = 255 & kD, EE.number(ED, CD, TD), kD === mD.DELETE || kD === mD.DELETE_BY_REFID) return;
        qa(DD, ED, uD, ID[yD](cD, nD), kD, TD)
      };

    function La(DD, ED, aD, cD, kD, TD, nD) {
      const sD = DD.resyncVisited;
      let ID = sD.get(DD.currentRefId);
      if (void 0 === ID && sD.set(DD.currentRefId, ID = new Set), ID.add(cD), void 0 !== kD && aD === mD.ADD && kD !== TD) {
        const aD = kD[vD];
        void 0 !== aD && (DD.root.removeRef(aD), nD?.push({
          ref: ED,
          refId: DD.currentRefId,
          op: mD.DELETE,
          dynamicIndex: cD,
          value: void 0,
          previousValue: kD
        }))
      }
    }

    function xa(DD, ED, aD, cD) {
      const mD = ED[vD];
      if (void 0 === mD || aD.has(mD)) return;
      aD.add(mD);
      const kD = ED.constructor[Symbol.metadata],
        TD = kD?.[tD];
      if (void 0 === TD) return;
      const nD = kD[rD];
      for (let vD = 0; vD < TD.length; vD++) {
        const mD = TD[vD];
        if (void 0 !== nD && nD.includes(mD)) continue;
        const sD = kD[mD],
          ID = ED[sD.name];
        ID && (Kc.is(sD.type) ? xa(DD, ID, aD, cD) : ia(DD, ID, aD, cD))
      }
    }

    function ia(DD, ED, aD, cD) {
      const kD = ED[VD] ?? ED,
        TD = kD[vD];
      if (void 0 === TD || aD.has(TD)) return;
      aD.add(TD);
      const nD = DD.resyncVisited.get(TD);
      if (void 0 === nD) return;
      const sD = DD.root;
      kD[CD](nD, ((DD, aD) => {
        cD?.push({
          ref: ED,
          refId: TD,
          op: mD.DELETE,
          dynamicIndex: aD,
          value: void 0,
          previousValue: DD
        });
        const kD = DD?.[vD];
        void 0 !== kD && sD.removeRef(kD)
      }), (ED => {
        Kc.isSchema(ED) && xa(DD, ED, aD, cD)
      }))
    }
    const za = 1,
      fa = 2,
      la = 3,
      ha = 4,
      Ya = 5;

    function Ua(DD, ED, aD, cD, kD, TD, nD, sD, ID) {
      const uD = DD.root;
      let yD;
      if ((ED & mD.DELETE) === mD.DELETE) {
        const DD = kD?.[vD];
        void 0 !== DD && uD.removeRef(DD), ED !== mD.DELETE_AND_ADD && aD[SD](cD), yD = void 0
      }
      if (ED === mD.DELETE);
      else if ("string" === typeof TD) yD = bE[TD](nD, sD);
      else if (RE(TD)) yD = function(DD, ED, aD) {
        return oE(DD, (0, bE[DD.wire])(ED, aD))
      }(TD.quantized, nD, sD);
      else if (Kc.is(TD)) {
        const aD = bE.number(nD, sD);
        if (yD = uD.refs.get(aD), (ED & mD.ADD) === mD.ADD) {
          const cD = DD.getInstanceType(nD, sD, TD);
          yD || (yD = DD.createInstanceOfType(cD)), uD.addRef(aD, yD, yD !== kD || ED === mD.DELETE_AND_ADD && yD === kD)
        }
      } else {
        const aD = (CD = Object.keys(TD)[0], WE[CD]),
          cD = bE.number(nD, sD);
        null !== DD.resyncVisited && function(DD, ED) {
          const aD = DD.resyncVisited;
          aD.has(ED) || aD.set(ED, new Set)
        }(DD, cD);
        const SD = uD.refs.has(cD) ? kD || uD.refs.get(cD) : aD.constructor.initializeForDecoder();
        if (yD = SD.clone(!0), yD[jD] = Object.values(TD)[0], kD) {
          let DD = kD[vD];
          if (void 0 !== DD && cD !== DD) {
            (ED & mD.DELETE) !== mD.DELETE && uD.removeRef(DD);
            const aD = kD.entries();
            let cD;
            for (;
              (cD = aD.next()) && !cD.done;) {
              const [ED, aD] = cD.value;
              "object" === typeof aD && (DD = aD[vD]), ID?.push({
                ref: kD,
                refId: DD,
                op: mD.DELETE,
                field: ED,
                value: void 0,
                previousValue: aD
              })
            }
          }
        }
        uD.addRef(cD, yD, SD !== kD || ED === mD.DELETE_AND_ADD && SD === kD)
      }
      var CD;
      return yD
    }
    const pa = function(DD, ED, aD, cD, mD) {
        const kD = ED[aD.offset++],
          TD = cD.constructor[Symbol.metadata],
          vD = kD >> 6 << 6,
          nD = kD % (vD || 255),
          sD = TD[nD];
        if (void 0 === sD) return console.warn("@colyseus/schema: field not defined at", {
          index: nD,
          ref: cD.constructor.name,
          metadata: TD
        }), -1;
        const ID = !0 === sD.deprecated,
          uD = ID ? void 0 : cD[yD](nD),
          SD = Ua(DD, vD, cD, nD, uD, sD.type, ED, aD, mD);
        ID || (null !== SD && void 0 !== SD && (cD[sD.name] = SD), uD !== SD && mD?.push({
          ref: cD,
          refId: DD.currentRefId,
          op: vD,
          field: sD.name,
          value: SD,
          previousValue: uD
        }))
      },
      ga = function(DD, ED, aD, cD, kD) {
        const TD = cD[VD] ?? cD,
          vD = ED[aD.offset++];
        if (vD === mD.CLEAR) return DD.removeChildRefs(TD, kD), void TD.clear();
        const nD = bE.number(ED, aD),
          sD = TD[jD],
          ID = TD.constructor.COLLECTION_KIND;
        let uD;
        (vD & mD.ADD) === mD.ADD ? ID === za ? (uD = bE.string(ED, aD), TD.setIndex(nD, uD)) : uD = nD : uD = TD.getIndex(nD);
        const SD = TD[yD](nD),
          CD = Ua(DD, vD, cD, nD, SD, sD, ED, aD, kD);
        if (null !== DD.resyncVisited && La(DD, cD, vD, uD, SD, CD, kD), null !== CD && void 0 !== CD) switch (ID) {
          case za:
            TD.$items.set(uD, CD);
            break;
          case fa:
            TD.$setAt(nD, CD, null !== DD.resyncVisited && vD === mD.ADD ? mD.REPLACE : vD);
            break;
          case la:
          case ha:
          case Ya:
            TD.$items.has(nD) || (TD.$items.set(nD, CD), "number" === typeof TD.$refId && nD >= TD.$refId && (TD.$refId = nD + 1));
            break;
          default:
            console.warn(`@colyseus/schema: missing COLLECTION_KIND on ${TD.constructor?.name} \u2014 item at index ${nD} was not stored.`)
        }
        SD !== CD && kD?.push({
          ref: cD,
          refId: DD.currentRefId,
          op: vD,
          dynamicIndex: uD,
          value: CD,
          previousValue: SD
        })
      },
      Za = function(DD, ED, aD, cD, kD) {
        const TD = cD[VD] ?? cD;
        let vD, nD = ED[aD.offset++];
        if (nD === mD.CLEAR) return DD.removeChildRefs(TD, kD), void TD.clear();
        if (nD === mD.REVERSE) return void TD.items.reverse();
        if (nD === mD.DELETE_BY_REFID) {
          const nD = bE.number(ED, aD),
            sD = DD.root.refs.get(nD);
          if (void 0 === sD) return;
          if (DD.root.removeRef(nD), vD = TD.findIndex((DD => DD === sD)), -1 === vD) return;
          return TD[SD](vD), void kD?.push({
            ref: cD,
            refId: DD.currentRefId,
            op: mD.DELETE,
            dynamicIndex: vD,
            value: void 0,
            previousValue: sD
          })
        }
        if (nD === mD.ADD_BY_REFID) {
          const cD = bE.number(ED, aD),
            mD = DD.root.refs.get(cD);
          mD && (vD = TD.findIndex((DD => DD === mD))), -1 !== vD && void 0 !== vD || (vD = TD.length)
        } else vD = bE.number(ED, aD);
        const sD = TD[jD];
        let ID = vD;
        const uD = TD.items[vD],
          yD = Ua(DD, nD, cD, vD, uD, sD, ED, aD, kD);
        null !== DD.resyncVisited && La(DD, cD, nD, vD, uD, yD, kD), null !== yD && void 0 !== yD && yD !== uD && TD.$setAt(vD, yD, null !== DD.resyncVisited && nD === mD.ADD ? mD.REPLACE : nD), uD !== yD && kD?.push({
          ref: cD,
          refId: DD.currentRefId,
          op: nD,
          dynamicIndex: ID,
          value: yD,
          previousValue: uD
        })
      };
    class Oa extends Error {}

    function da(DD, ED, aD, cD) {
      if (!(DD instanceof ED)) throw new Oa(`a '${ED.name}' was expected, but '${DD&&DD.constructor.name}' was provided in ${aD.constructor.name}#${cD}`)
    }
    const Dc = (DD, ED) => {
        const aD = DD.toString(),
          cD = ED.toString();
        return aD < cD ? -1 : aD > cD ? 1 : 0
      },
      Ec = {
        get: (DD, ED) => "symbol" === typeof ED || isNaN(ED) ? Reflect.get(DD, ED) : DD.items[ED],
        set: (DD, ED, aD) => {
          if ("symbol" !== typeof ED && !isNaN(ED)) {
            if (void 0 === aD || null === aD) DD.$deleteAt(ED);
            else {
              let cD;
              if (aD[FD]) {
                da(aD, DD[jD], DD, ED);
                const kD = DD.items[ED];
                DD.isMovingItems ? (cD = DD.$wireIndex(Number(ED)), void 0 !== kD ? aD[FD].isNew ? DD[FD].indexedOperation(cD, mD.MOVE_AND_ADD) : (DD[FD].getChange(cD) & mD.DELETE) === mD.DELETE ? DD[FD].indexedOperation(cD, mD.DELETE_AND_MOVE) : DD[FD].indexedOperation(cD, mD.MOVE) : aD[FD].isNew && DD[FD].indexedOperation(cD, mD.ADD), aD[FD].setParent(DD, DD[FD].root, cD)) : cD = DD.$changeAt(Number(ED), aD), void 0 !== kD && kD[FD].root?.remove(kD[FD])
              } else cD = DD.$changeAt(Number(ED), aD);
              DD.items[ED] = aD, void 0 !== cD && (DD.tmpItems[cD] = aD)
            }
            return !0
          }
          return Reflect.set(DD, ED, aD)
        },
        deleteProperty: (DD, ED) => ("number" === typeof ED ? DD.$deleteAt(ED) : delete DD[ED], !0),
        has: (DD, ED) => "symbol" === typeof ED || isNaN(Number(ED)) ? Reflect.has(DD, ED) : Reflect.has(DD.items, ED)
      };
    class ac {
      [FD];
      [vD];
      [VD];
      [jD];
      items = [];
      tmpItems = [];
      deletedIndexes = [];
      isMovingItems = !1;
      _needsCompaction = !1;
      static[sD] = oa;
      static[ID] = Za;
      static COLLECTION_KIND = fa;
      static[uD](DD, ED, aD) {
        if (!aD) return !0;
        const cD = DD[VD] ?? DD;
        return "string" === typeof cD[jD] || aD.isChangeTreeVisible(cD.tmpItems[ED]?.[FD])
      }
      static is(DD) {
        return Array.isArray(DD) || void 0 !== DD.array
      }
      static from(DD) {
        return new ac(...Array.from(DD))
      }
      constructor() {
        this[jD] = void 0, this[VD] = this;
        const DD = new Proxy(this, Ec);
        return Object.defineProperty(this, FD, {
          value: new Ha(DD, this),
          enumerable: !1,
          writable: !0
        }), arguments.length > 0 && this.push(...arguments), DD
      }
      static initializeForDecoder() {
        const DD = Object.create(ac.prototype);
        DD.items = [], DD.isMovingItems = !1, DD._needsCompaction = !1, DD[jD] = void 0, DD[VD] = DD;
        const ED = new Proxy(DD, Ec);
        return ra(DD, ED), ED
      }
      set length(DD) {
        0 === DD ? this.clear() : DD < this.items.length ? this.splice(DD, this.length - DD) : console.warn("ArraySchema: can't set .length to a higher value than its length.")
      }
      get length() {
        return this.items.length
      }
      pauseTracking() {
        this[FD].pause()
      }
      resumeTracking() {
        this[FD].resume()
      }
      untracked(DD) {
        return this[FD].untracked(DD)
      }
      get isTrackingPaused() {
        return this[FD].paused
      }
      push() {
        const DD = this[VD],
          ED = DD.items,
          aD = DD.tmpItems,
          cD = DD[FD],
          kD = DD[jD];
        let TD = aD.length;
        for (let vD = 0, nD = arguments.length; vD < nD; vD++, TD++) {
          const nD = vD < 0 || arguments.length <= vD ? void 0 : arguments[vD];
          if (void 0 === nD || null === nD) return;
          "object" === typeof nD && kD && da(nD, kD, DD, vD), cD.indexedOperation(TD, mD.ADD), ED.push(nD), aD.push(nD), nD[FD]?.setParent(this, cD.root, TD)
        }
        return TD
      }
      pop() {
        const DD = this[VD],
          ED = DD.tmpItems,
          aD = DD.deletedIndexes;
        let cD = -1;
        for (let kD = ED.length - 1; kD >= 0; kD--)
          if (!0 !== aD[kD]) {
            cD = kD;
            break
          } if (cD < 0) return;
        const mD = DD.$isUnsentAdd(cD);
        return DD[FD].delete(cD), mD ? DD.$cancelAdd(cD) : aD[cD] = !0, DD.items.pop()
      }
      at(DD) {
        return DD < 0 && (DD += this.length), this.items[DD]
      }
      $wireIndex(DD) {
        const ED = this.deletedIndexes;
        if (0 === ED.length) return DD;
        const aD = this.tmpItems;
        let cD = 0;
        for (let mD = 0; mD < aD.length; mD++)
          if (!0 !== ED[mD]) {
            if (cD === DD) return mD;
            cD++
          } return aD.length + (DD - cD)
      }
      $isUnsentAdd(DD) {
        const ED = this[FD];
        return 0 === (576 & ED.flags) && !ED.paused && "string" !== typeof this[jD] && ED.operationAt(DD) === mD.ADD
      }
      $cancelAdd(DD) {
        let ED = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const aD = this[FD],
          cD = this.tmpItems[DD];
        this.tmpItems.splice(DD, 1), this.deletedIndexes.length > 0 && this.deletedIndexes.splice(DD, 1), aD.removeAt(DD, 1);
        const mD = cD?.[FD];
        void 0 !== mD && void 0 === mD.root && mD.removeParent(this), ED && this.$reindexChildren(DD)
      }
      $reindexChildren(DD, ED) {
        if (!this[FD].hasFilteredFields) return;
        if ("string" === typeof this[jD]) return;
        const aD = this.tmpItems,
          cD = aD.length;
        if (void 0 !== ED)
          for (; DD < cD && aD[DD] === ED[DD];) DD++;
        for (let mD = DD; mD < cD; mD++) aD[mD]?.[FD]?.setParentIndex(this, mD)
      }
      $changeAt(DD, ED) {
        if (void 0 === ED || null === ED) return void console.error("ArraySchema items cannot be null nor undefined; Use `splice(index, 1)` instead.");
        if (this.items[DD] === ED) return;
        const aD = void 0 !== this.items[DD] ? "object" === typeof ED ? mD.DELETE_AND_ADD : mD.REPLACE : mD.ADD,
          cD = this.$wireIndex(DD),
          kD = this[FD];
        return kD.change(cD, aD), ED[FD]?.setParent(this, kD.root, cD), cD
      }
      $deleteAt(DD, ED) {
        this[FD].delete(this.$wireIndex(DD), ED)
      }
      $setAt(DD, ED, aD) {
        aD === mD.ADD && void 0 !== this.items[DD] ? this.items.splice(DD, 0, ED) : aD === mD.DELETE_AND_MOVE ? (this.items.splice(DD, 1), this.items[DD] = ED) : (DD > this.items.length && (this._needsCompaction = !0), this.items[DD] = ED)
      }
      clear() {
        const DD = this[VD];
        if (0 === DD.items.length) return;
        const ED = DD[FD];
        ED.forEachChild(((DD, aD) => {
          ED.root?.remove(DD)
        })), ED.discard(), ED.operation(mD.CLEAR), DD.items.length = 0, DD.tmpItems.length = 0
      } [bD]() {
        const DD = this[VD] ?? this,
          ED = DD[FD];
        if (ED.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed ArraySchema (pooling not supported).");
        const aD = DD.items;
        for (let cD = 0; cD < aD.length; cD++) aD[cD]?.[bD]?.();
        DD.items.length = 0, DD.tmpItems.length = 0, DD.deletedIndexes.length = 0, ED.recycle(), DD[vD] = void 0
      }
      concat() {
        return new ac(...this.items.concat(...arguments))
      }
      join(DD) {
        return this.items.join(DD)
      }
      reverse() {
        const DD = this[VD],
          ED = DD[FD];
        if (ED.has() || DD.deletedIndexes.length > 0) {
          const ED = DD.items.slice().reverse();
          return this.clear(), this.push(...ED), this
        }
        return ED.operation(mD.REVERSE), DD.items.reverse(), DD.tmpItems.reverse(), DD.$reindexChildren(0), this
      }
      shift() {
        const DD = this[VD],
          ED = DD.items;
        if (0 === ED.length) return;
        const aD = DD[FD],
          cD = DD.deletedIndexes;
        let kD = 0;
        for (; !0 === cD[kD];) kD++;
        const TD = DD.$isUnsentAdd(kD);
        return aD.delete(kD, mD.DELETE), TD ? DD.$cancelAdd(kD) : cD[kD] = !0, ED.shift()
      }
      slice(DD, ED) {
        const aD = new ac;
        return aD.push(...this.items.slice(DD, ED)), aD
      }
      sort() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Dc;
        const ED = this[VD];
        ED.isMovingItems = !0;
        const aD = ED[FD];
        return ED.items.sort(DD).forEach(((DD, ED) => aD.change(ED, mD.REPLACE))), ED.tmpItems.sort(DD), ED.$reindexChildren(0), ED.isMovingItems = !1, this
      }
      splice(DD, ED) {
        const aD = this[VD],
          cD = aD[FD],
          kD = aD.items,
          TD = aD.tmpItems,
          vD = aD.deletedIndexes,
          nD = kD.length,
          sD = TD.length;
        for (var ID = arguments.length, uD = new Array(ID > 2 ? ID - 2 : 0), yD = 2; yD < ID; yD++) uD[yD - 2] = arguments[yD];
        const SD = uD.length,
          CD = [];
        for (let mD = 0; mD < sD; mD++) !0 !== vD[mD] && CD.push(mD);
        let jD;
        if (nD > DD) {
          void 0 === ED && (ED = nD - DD);
          for (let kD = DD; kD < DD + ED; kD++) {
            const DD = CD[kD],
              ED = aD.$isUnsentAdd(DD);
            cD.delete(DD, mD.DELETE), ED ? (jD ??= []).push(DD) : vD[DD] = !0
          }
        } else ED = 0;
        if (SD > 0) {
          const kD = CD[DD] ?? nD,
            sD = Math.min(SD, ED);
          for (let DD = 0; DD < sD; DD++) {
            const ED = kD + DD;
            let aD;
            const nD = void 0 !== jD ? jD.indexOf(ED) : -1; - 1 !== nD ? (jD.splice(nD, 1), aD = mD.ADD) : aD = vD[ED] ? mD.DELETE_AND_ADD : mD.ADD, cD.indexedOperation(ED, aD), TD[ED] = uD[DD], vD[ED] = !1, uD[DD][FD]?.setParent(this, cD.root, ED)
          }
          const ID = SD - sD;
          if (ID > 0) {
            const DD = kD + sD;
            cD.insertAt(DD, ID);
            for (let ED = 0; ED < ID; ED++) uD[sD + ED][FD]?.setParent(this, cD.root, DD + ED);
            vD.length > 0 && vD.splice(DD, 0, ...new Array(ID).fill(!1)), TD.splice(DD, 0, ...uD.slice(sD)), aD.$reindexChildren(DD + ID)
          }
        }
        if (void 0 !== jD && jD.length > 0) {
          for (let DD = jD.length - 1; DD >= 0; DD--) aD.$cancelAdd(jD[DD], !1);
          aD.$reindexChildren(jD[0])
        }
        return cD.root?.enqueueChangeTree(cD), kD.splice(DD, ED, ...uD)
      }
      unshift() {
        const DD = this[VD],
          ED = DD[FD];
        ED.unshift(arguments.length);
        for (let cD = 0; cD < arguments.length; cD++)(cD < 0 || arguments.length <= cD ? void 0 : arguments[cD])?.[FD]?.setParent(this, ED.root, cD);
        const aD = DD.deletedIndexes;
        return aD.length > 0 && aD.unshift(...new Array(arguments.length).fill(!1)), DD.tmpItems.unshift(...arguments), DD.$reindexChildren(arguments.length), DD.items.unshift(...arguments)
      }
      indexOf(DD, ED) {
        return this.items.indexOf(DD, ED)
      }
      lastIndexOf(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length - 1;
        return this.items.lastIndexOf(DD, ED)
      }
      every(DD, ED) {
        return this.items.every(DD, ED)
      }
      some(DD, ED) {
        return this.items.some(DD, ED)
      }
      forEach(DD, ED) {
        return this.items.forEach(DD, ED)
      }
      map(DD, ED) {
        return this.items.map(DD, ED)
      }
      filter(DD, ED) {
        return this.items.filter(DD, ED)
      }
      reduce(DD, ED) {
        return this.items.reduce.apply(this.items, arguments)
      }
      reduceRight(DD, ED) {
        return this.items.reduceRight.apply(this.items, arguments)
      }
      find(DD, ED) {
        return this.items.find(DD, ED)
      }
      findIndex(DD, ED) {
        return this.items.findIndex(DD, ED)
      }
      fill(DD, ED, aD) {
        throw new Error("ArraySchema#fill() not implemented")
      }
      copyWithin(DD, ED, aD) {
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
        return ac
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
      includes(DD, ED) {
        return this.items.includes(DD, ED)
      }
      flatMap(DD, ED) {
        throw new Error("ArraySchema#flatMap() is not supported.")
      }
      flat(DD) {
        throw new Error("ArraySchema#flat() is not supported.")
      }
      findLast() {
        return this.items.findLast.apply(this.items, arguments)
      }
      findLastIndex() {
        for (var DD = arguments.length, ED = new Array(DD), aD = 0; aD < DD; aD++) ED[aD] = arguments[aD];
        return this.items.findLastIndex.apply(this.items, arguments)
      }
      with(DD, ED) {
        const aD = this.items.slice();
        return DD < 0 && (DD += this.length), aD[DD] = ED, new ac(...aD)
      }
      toReversed() {
        return this.items.slice().reverse()
      }
      toSorted(DD) {
        return this.items.slice().sort(DD)
      }
      toSpliced(DD, ED) {
        for (var aD = arguments.length, cD = new Array(aD > 2 ? aD - 2 : 0), mD = 2; mD < aD; mD++) cD[mD - 2] = arguments[mD];
        const kD = this.items.slice();
        return kD.splice.apply(kD, arguments), kD
      }
      shuffle() {
        return this.move((DD => {
          let ED = this.items.length;
          for (; 0 != ED;) {
            let DD = Math.floor(Math.random() * ED);
            ED--, [this[ED], this[DD]] = [this[DD], this[ED]]
          }
        }))
      }
      move(DD) {
        return this.isMovingItems = !0, DD(this), this.isMovingItems = !1, this
      } [yD](DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const aD = this[VD] ?? this;
        return ED || aD.deletedIndexes[DD] ? aD.items[DD] : aD.tmpItems[DD] || aD.items[DD]
      } [SD](DD) {
        const ED = this[VD] ?? this;
        ED.items[DD] = void 0, ED._needsCompaction = !0
      } [eD]() {
        const DD = this.tmpItems;
        this.tmpItems = this.items.slice(), this.deletedIndexes.length > 0 && (this.$reindexChildren(0, DD), this.deletedIndexes.length = 0)
      } [WD]() {
        const DD = this[VD] ?? this;
        DD._needsCompaction && (DD._needsCompaction = !1, DD.items = DD.items.filter((DD => void 0 !== DD)))
      } [CD](DD, ED, aD) {
        const cD = this[VD] ?? this,
          mD = cD.items;
        let kD = !1;
        for (let TD = 0; TD < mD.length; TD++) {
          const vD = mD[TD];
          DD.has(TD) ? aD(vD) : (kD = !0, ED(vD, TD), cD[SD](TD))
        }
        kD && cD[WD]()
      }
      toArray() {
        return this.items.slice(0)
      }
      toJSON() {
        return this.toArray().map((DD => "function" === typeof DD.toJSON ? DD.toJSON() : DD))
      }
      clone(DD) {
        let ED;
        return DD ? (ED = new ac, ED.push(...this.items)) : ED = new ac(...this.map((DD => DD[FD] ? DD.clone() : DD))), ED
      }
    }
    ME("array", {
      constructor: ac
    });
    class cc {
      keyByIndex = new Map;
      indexByKey = Object.create(null);
      nextIndex = 0;
      snapshots;
      indexOf(DD) {
        const ED = this.indexByKey[DD];
        return void 0 === ED ? void 0 : ED
      }
      assign(DD) {
        const ED = this.nextIndex++;
        return this.indexByKey[DD] = ED, this.keyByIndex.set(ED, DD), ED
      }
      snapshot(DD, ED) {
        (this.snapshots ??= new Map).set(DD, ED)
      }
      forgetSnapshot(DD) {
        this.snapshots?.delete(DD)
      }
      snapshotAt(DD) {
        return this.snapshots?.get(DD)
      }
      setIndex(DD, ED) {
        this.keyByIndex.set(DD, ED), this.indexByKey[ED] = DD
      }
      keyOf(DD) {
        return this.keyByIndex.get(DD)
      }
      cleanupAfterEncode() {
        if (void 0 !== this.snapshots) {
          for (const [DD] of this.snapshots) {
            const ED = this.keyByIndex.get(DD);
            void 0 !== ED && (delete this.indexByKey[ED], this.keyByIndex.delete(DD))
          }
          this.snapshots.clear()
        }
      }
      reset() {
        this.indexByKey = Object.create(null), this.keyByIndex.clear(), this.snapshots?.clear(), this.nextIndex = 0
      }
    }
    class mc {
      [FD];
      [vD];
      childType;
      [jD];
      $items = new Map;
      journal = new cc;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(DD) {
        (this._stream ??= NE()).maxPerTick = DD
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(DD) {
        (this._stream ??= NE()).priority = DD
      }
      get $indexes() {
        return this.journal.keyByIndex
      }
      get _collectionIndexes() {
        return this.journal.indexByKey
      }
      static[sD] = Ja;
      static[ID] = ga;
      static COLLECTION_KIND = za;
      static[uD](DD, ED, aD) {
        if (!aD || "string" === typeof DD[jD]) return !0;
        const cD = DD[yD](ED) ?? DD.journal.snapshotAt(ED);
        return aD.isChangeTreeVisible(cD[FD])
      }
      static is(DD) {
        return void 0 !== DD.map
      }
      constructor(DD) {
        if (Object.defineProperty(this, FD, {
            value: new Ha(this),
            enumerable: !1,
            writable: !0
          }), this[jD] = void 0, DD)
          if (DD instanceof Map || DD instanceof mc) DD.forEach(((DD, ED) => this.set(ED, DD)));
          else
            for (const ED in DD) this.set(ED, DD[ED])
      }
      static initializeForDecoder() {
        const DD = Object.create(mc.prototype);
        return DD.$items = new Map, DD.journal = new cc, DD[jD] = void 0, ra(DD), DD
      } [Symbol.iterator]() {
        return this.$items[Symbol.iterator]()
      }
      get[Symbol.toStringTag]() {
        return this.$items[Symbol.toStringTag]
      }
      static get[Symbol.species]() {
        return mc
      }
      set(DD, ED) {
        if (void 0 === ED || null === ED) throw new Error(`MapSchema#set('${DD}', ${ED}): trying to set ${ED} value on '${DD}'.`);
        "object" === typeof ED && this[jD] && da(ED, this[jD], this, DD), DD = DD.toString();
        const aD = this[FD],
          cD = void 0 !== ED[FD],
          kD = this.journal;
        let TD, vD = kD.indexOf(DD);
        if (void 0 !== vD) {
          TD = mD.REPLACE;
          const aD = this.$items.get(DD);
          if (aD === ED) return;
          cD && (TD = mD.DELETE_AND_ADD, void 0 !== aD && aD[FD].root?.remove(aD[FD])), void 0 !== kD.snapshotAt(vD) && kD.forgetSnapshot(vD)
        } else vD = kD.assign(DD), TD = mD.ADD;
        return this.$items.set(DD, ED), TD === mD.ADD && aD.isStreamCollection ? void 0 !== aD.root && tE(this, aD.root, vD) : aD.change(vD, TD), cD && ED[FD].setParent(this, aD.root, vD), this
      }
      get(DD) {
        return this.$items.get(DD)
      }
      getOrInsert(DD, ED) {
        return this.$items.has(DD) ? this.$items.get(DD) : (this.set(DD, ED), ED)
      }
      getOrInsertComputed(DD, ED) {
        if (this.$items.has(DD)) return this.$items.get(DD);
        const aD = ED(DD);
        return this.set(DD, aD), aD
      }
      delete(DD) {
        if (!this.$items.has(DD)) return !1;
        const ED = this.journal.indexOf(DD),
          aD = this.$items.get(DD),
          cD = this[FD];
        if (cD.isStreamCollection) {
          const mD = cD.root;
          let kD = !1;
          return void 0 !== mD && (kD = KE(this, mD, this[vD], ED)), void 0 !== aD?.[FD] && mD?.remove(aD[FD]), this.$items.delete(DD), kD || this.journal.snapshot(ED, aD), !0
        }
        return this.journal.snapshot(ED, aD), cD.delete(ED), this.$items.delete(DD)
      }
      clear() {
        const DD = this[FD];
        DD.discard(), DD.forEachChild(((ED, aD) => {
          DD.root?.remove(ED)
        })), this.journal.reset(), this.$items.clear(), DD.operation(mD.CLEAR)
      } [bD]() {
        const DD = this[FD];
        if (DD.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed MapSchema (pooling not supported).");
        this.$items.forEach((DD => DD?.[bD]?.())), this.$items.clear(), this.journal.reset(), DD.recycle(), this[vD] = void 0
      }
      has(DD) {
        return this.$items.has(DD)
      }
      forEach(DD) {
        this.$items.forEach(DD)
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
        this[FD].pause()
      }
      resumeTracking() {
        this[FD].resume()
      }
      untracked(DD) {
        return this[FD].untracked(DD)
      }
      get isTrackingPaused() {
        return this[FD].paused
      }
      setIndex(DD, ED) {
        this.journal.setIndex(DD, ED)
      }
      getIndex(DD) {
        return this.journal.keyOf(DD)
      } [yD](DD) {
        const ED = this.journal.keyOf(DD);
        return void 0 !== ED ? this.$items.get(ED) : void 0
      } [SD](DD) {
        const ED = this.journal.keyOf(DD);
        void 0 !== ED && (this.$items.delete(ED), this.journal.keyByIndex.delete(DD))
      } [CD](DD, ED, aD) {
        let cD = null;
        if (this.$items.forEach(((mD, kD) => {
            DD.has(kD) ? aD(mD) : ((cD ??= new Set).add(kD), ED(mD, kD))
          })), null !== cD) {
          cD.forEach((DD => {
            this.$items.delete(DD), delete this.journal.indexByKey[DD]
          }));
          const DD = [];
          this.journal.keyByIndex.forEach(((ED, aD) => {
            cD.has(ED) && DD.push(aD)
          }));
          for (let ED = 0; ED < DD.length; ED++) this.journal.keyByIndex.delete(DD[ED])
        }
      } [eD]() {
        this.journal.cleanupAfterEncode()
      }
      _dropView(DD) {
        qE(this, DD)
      }
      _unregister() {}
      toJSON() {
        return Object.fromEntries(Array.from(this, (DD => {
          let [ED, aD] = DD;
          return [ED, "function" === typeof aD.toJSON ? aD.toJSON() : aD]
        })))
      }
      clone(DD) {
        let ED;
        return DD ? ED = Object.assign(new mc, this) : (ED = new mc, this.forEach(((DD, aD) => {
          DD[FD] ? ED.set(aD, DD.clone()) : ED.set(aD, DD)
        }))), ED
      }
    }
    ME("map", {
      constructor: mc
    });
    class kc {
      [FD];
      [vD];
      [jD];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(DD) {
        (this._stream ??= NE()).maxPerTick = DD
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(DD) {
        (this._stream ??= NE()).priority = DD
      }
      static[sD] = Ra;
      static[ID] = ga;
      static COLLECTION_KIND = ha;
      static[uD](DD, ED, aD) {
        return !aD || "string" === typeof DD[jD] || aD.isChangeTreeVisible((DD[yD](ED) ?? DD.deletedItems[ED])[FD])
      }
      static is(DD) {
        return void 0 !== DD.collection
      }
      constructor(DD) {
        Object.defineProperty(this, FD, {
          value: new Ha(this),
          enumerable: !1,
          writable: !0
        }), this[jD] = void 0, DD && DD.forEach((DD => this.add(DD)))
      }
      static initializeForDecoder() {
        const DD = Object.create(kc.prototype);
        return DD.$items = new Map, DD.deletedItems = {}, DD.$refId = 0, DD[jD] = void 0, ra(DD), DD
      }
      add(DD) {
        const ED = this.$refId++,
          aD = this[FD];
        return this.$items.set(ED, DD), aD.isStreamCollection ? void 0 !== aD.root && tE(this, aD.root, ED) : aD.change(ED), void 0 !== DD[FD] && DD[FD].setParent(this, aD.root, ED), ED
      }
      at(DD) {
        const ED = Array.from(this.$items.keys())[DD];
        return this.$items.get(ED)
      }
      entries() {
        return this.$items.entries()
      }
      delete(DD) {
        const ED = this.$items.entries();
        let aD, cD;
        for (;
          (cD = ED.next()) && !cD.done;)
          if (DD === cD.value[1]) {
            aD = cD.value[0];
            break
          } if (void 0 === aD) return !1;
        const mD = this[FD];
        if (mD.isStreamCollection) {
          const DD = mD.root,
            ED = this.$items.get(aD);
          return void 0 !== DD && KE(this, DD, this[vD], aD), void 0 !== ED?.[FD] && DD?.remove(ED[FD]), this.deletedItems[aD] = ED, this.$items.delete(aD)
        }
        return this.deletedItems[aD] = mD.delete(aD), this.$items.delete(aD)
      }
      clear() {
        const DD = this[FD];
        DD.discard(), DD.forEachChild(((ED, aD) => {
          DD.root?.remove(ED)
        })), this.$items.clear(), DD.operation(mD.CLEAR)
      } [bD]() {
        const DD = this[FD];
        if (DD.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed CollectionSchema (pooling not supported).");
        this.$items.forEach((DD => DD?.[bD]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, DD.recycle(), this[vD] = void 0
      }
      has(DD) {
        return Array.from(this.$items.values()).some((ED => ED === DD))
      }
      forEach(DD) {
        this.$items.forEach(((ED, aD, cD) => DD(ED, aD, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[FD].pause()
      }
      resumeTracking() {
        this[FD].resume()
      }
      untracked(DD) {
        return this[FD].untracked(DD)
      }
      get isTrackingPaused() {
        return this[FD].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(DD, ED) {}
      getIndex(DD) {
        return DD
      } [yD](DD) {
        return this.$items.get(DD)
      } [SD](DD) {
        this.$items.delete(DD)
      } [CD](DD, ED, aD) {
        let cD = null;
        if (this.$items.forEach(((mD, kD) => {
            DD.has(kD) ? aD(mD) : ((cD ??= []).push(kD), ED(mD, kD))
          })), null !== cD)
          for (let mD = 0; mD < cD.length; mD++) this[SD](cD[mD])
      } [eD]() {
        for (const DD in this.deletedItems) delete this.deletedItems[DD]
      }
      _dropView(DD) {
        qE(this, DD)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const DD = [];
        return this.forEach(((ED, aD) => {
          DD.push("function" === typeof ED.toJSON ? ED.toJSON() : ED)
        })), DD
      }
      clone(DD) {
        let ED;
        return DD ? ED = Object.assign(new kc, this) : (ED = new kc, this.forEach((DD => {
          DD[FD] ? ED.add(DD.clone()) : ED.add(DD)
        }))), ED
      }
    }
    ME("collection", {
      constructor: kc
    });
    class Tc {
      [FD];
      [vD];
      [jD];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(DD) {
        (this._stream ??= NE()).maxPerTick = DD
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(DD) {
        (this._stream ??= NE()).priority = DD
      }
      static[sD] = Ra;
      static[ID] = ga;
      static COLLECTION_KIND = la;
      static[uD](DD, ED, aD) {
        return !aD || "string" === typeof DD[jD] || aD.isVisible((DD[yD](ED) ?? DD.deletedItems[ED])[FD])
      }
      static is(DD) {
        return void 0 !== DD.set
      }
      constructor(DD) {
        Object.defineProperty(this, FD, {
          value: new Ha(this),
          enumerable: !1,
          writable: !0
        }), this[jD] = void 0, DD && DD.forEach((DD => this.add(DD)))
      }
      static initializeForDecoder() {
        const DD = Object.create(Tc.prototype);
        return DD.$items = new Map, DD.deletedItems = {}, DD.$refId = 0, DD[jD] = void 0, ra(DD), DD
      }
      add(DD) {
        if (this.has(DD)) return !1;
        const ED = this.$refId++,
          aD = this[FD];
        return this.$items.set(ED, DD), aD.isStreamCollection ? void 0 !== aD.root && tE(this, aD.root, ED) : aD.change(ED, mD.ADD), void 0 !== DD[FD] && DD[FD].setParent(this, aD.root, ED), ED
      }
      entries() {
        return this.$items.entries()
      }
      delete(DD) {
        const ED = this.$items.entries();
        let aD, cD;
        for (;
          (cD = ED.next()) && !cD.done;)
          if (DD === cD.value[1]) {
            aD = cD.value[0];
            break
          } if (void 0 === aD) return !1;
        const mD = this[FD];
        if (mD.isStreamCollection) {
          const DD = mD.root,
            ED = this.$items.get(aD);
          return void 0 !== DD && KE(this, DD, this[vD], aD), void 0 !== ED?.[FD] && DD?.remove(ED[FD]), this.deletedItems[aD] = ED, this.$items.delete(aD)
        }
        return this.deletedItems[aD] = mD.delete(aD), this.$items.delete(aD)
      }
      clear() {
        const DD = this[FD];
        DD.discard(), this.$items.clear(), DD.operation(mD.CLEAR)
      } [bD]() {
        const DD = this[FD];
        if (DD.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed SetSchema (pooling not supported).");
        this.$items.forEach((DD => DD?.[bD]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, DD.recycle(), this[vD] = void 0
      }
      has(DD) {
        const ED = this.$items.values();
        let aD, cD = !1;
        for (;
          (aD = ED.next()) && !aD.done;)
          if (DD === aD.value) {
            cD = !0;
            break
          } return cD
      }
      forEach(DD) {
        this.$items.forEach(((ED, aD, cD) => DD(ED, aD, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[FD].pause()
      }
      resumeTracking() {
        this[FD].resume()
      }
      untracked(DD) {
        return this[FD].untracked(DD)
      }
      get isTrackingPaused() {
        return this[FD].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(DD, ED) {}
      getIndex(DD) {
        return DD
      } [yD](DD) {
        return this.$items.get(DD)
      } [SD](DD) {
        this.$items.delete(DD)
      } [CD](DD, ED, aD) {
        let cD = null;
        if (this.$items.forEach(((mD, kD) => {
            DD.has(kD) ? aD(mD) : ((cD ??= []).push(kD), ED(mD, kD))
          })), null !== cD)
          for (let mD = 0; mD < cD.length; mD++) this[SD](cD[mD])
      } [eD]() {
        for (const DD in this.deletedItems) delete this.deletedItems[DD]
      }
      _dropView(DD) {
        qE(this, DD)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const DD = [];
        return this.forEach(((ED, aD) => {
          DD.push("function" === typeof ED.toJSON ? ED.toJSON() : ED)
        })), DD
      }
      clone(DD) {
        let ED;
        return DD ? ED = Object.assign(new Tc, this) : (ED = new Tc, this.forEach((DD => {
          DD[FD] ? ED.add(DD.clone()) : ED.add(DD)
        }))), ED
      }
    }
    ME("set", {
      constructor: Tc
    });
    class vc {
      [FD];
      [vD];
      [jD];
      $items = new Map;
      $nextPosition = 0;
      _itemIndex = new Map;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(DD) {
        (this._stream ??= NE()).maxPerTick = DD
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(DD) {
        (this._stream ??= NE()).priority = DD
      }
      static $isStream = !0;
      static[sD] = Ra;
      static[ID] = ga;
      static COLLECTION_KIND = Ya;
      static[uD](DD, ED, aD) {
        if (!aD) return !0;
        const cD = DD[yD](ED);
        return void 0 !== cD && aD.isVisible(cD[FD])
      }
      static is(DD) {
        return DD && void 0 !== DD.stream
      }
      constructor() {
        Object.defineProperty(this, FD, {
          value: new Ha(this),
          enumerable: !1,
          writable: !0
        }), this[jD] = void 0
      }
      static initializeForDecoder() {
        const DD = Object.create(vc.prototype);
        return DD.$items = new Map, DD.$nextPosition = 0, DD._itemIndex = new Map, DD[jD] = void 0, ra(DD), DD
      }
      add(DD) {
        if (this._itemIndex.has(DD)) return -1;
        const ED = this.$nextPosition++;
        this.$items.set(ED, DD), this._itemIndex.set(DD, ED);
        const aD = this[FD].root;
        return void 0 !== DD[FD] && DD[FD].setParent(this, aD, ED), void 0 !== aD && tE(this, aD, ED), ED
      }
      remove(DD) {
        const ED = this._itemIndex.get(DD);
        if (void 0 === ED) return !1;
        this._itemIndex.delete(DD), this.$items.delete(ED);
        const aD = this[FD].root;
        return void 0 !== aD && (KE(this, aD, this[vD], ED), void 0 !== DD[FD] && aD.remove(DD[FD])), !0
      }
      has(DD) {
        return this._itemIndex.has(DD)
      }
      clear() {
        const DD = this[FD].root;
        if (void 0 !== DD) {
          ! function(DD, ED, aD) {
            const cD = DD._stream;
            if (void 0 !== cD) {
              cD.broadcastPending.clear();
              for (const DD of cD.sentBroadcast) cD.broadcastDeletes.add(DD);
              cD.sentBroadcast.clear(), ED.forEachActiveView((DD => {
                cD.pendingByView.get(DD.id)?.clear();
                const ED = cD.sentByView.get(DD.id);
                if (void 0 !== ED && ED.size > 0) {
                  let cD = DD.changes.get(aD);
                  void 0 === cD && (cD = new Map, DD.changes.set(aD, cD));
                  for (const DD of ED) cD.set(DD, mD.DELETE);
                  ED.clear()
                }
              }))
            }
          }(this, DD, this[vD]);
          for (const ED of this.$items.values()) void 0 !== ED[FD] && DD.remove(ED[FD])
        }
        this.$items.clear(), this._itemIndex.clear()
      }
      forEach(DD) {
        for (const [ED, aD] of this.$items) DD(aD, ED, this)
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
      setIndex(DD, ED) {}
      getIndex(DD) {
        return DD
      } [yD](DD) {
        return this.$items.get(DD)
      } [SD](DD) {
        const ED = this.$items.get(DD);
        void 0 !== ED && (this._itemIndex.delete(ED), this.$items.delete(DD))
      } [CD]() {} [eD]() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const DD = [];
        return this.forEach((ED => {
          DD.push("function" === typeof ED?.toJSON ? ED.toJSON() : ED)
        })), DD
      }
      clone(DD) {
        if (DD) {
          return Object.assign(new vc, this)
        }
        const ED = new vc;
        return ED.maxPerTick = this.maxPerTick, this.forEach((DD => {
          ED.add("function" === typeof DD?.clone ? DD.clone() : DD)
        })), ED
      }
      _dropView(DD) {
        qE(this, DD)
      }
      _unregister() {}
    }
    ME("stream", {
      constructor: vc
    });
    class nc {
      [MD] = !0;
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
      constructor(DD) {
        this._type = DD
      }
      default (DD) {
        return this._default = DD, this._hasDefault = !0, this
      }
      view(DD) {
        return this._view = DD ?? -1, this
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
        const DD = this._type;
        if (DD && "object" === typeof DD && void 0 !== DD.array) throw new Error(PE);
        return this._stream = !0, this
      }
      priority(DD) {
        return this._streamPriority = DD, this
      }
      deprecated() {
        let DD = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._deprecated = !0, this._deprecatedThrows = DD, this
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

    function sc(DD) {
      return null != DD && !0 === DD[MD]
    }

    function Ic(DD) {
      return () => new nc(DD)
    }

    function uc(DD) {
      if (sc(DD)) {
        const ED = DD._type;
        throw new Error(`t.array/map/set/collection(): a t.* builder is not a valid element type \u2014 ${"string"===typeof ED?`use the type name instead: t.array("${ED}")`:'collections accept a Schema class or a primitive type name ("string", "number", \u2026)'}.`)
      }
      return DD
    }

    function yc(DD) {
      return new nc({
        quantized: JE(DD)
      })
    }
    const Sc = Object.freeze({
        string: Ic("string"),
        number: Ic("number"),
        boolean: Ic("boolean"),
        int8: Ic("int8"),
        uint8: Ic("uint8"),
        int16: Ic("int16"),
        uint16: Ic("uint16"),
        int32: Ic("int32"),
        uint32: Ic("uint32"),
        int64: Ic("int64"),
        uint64: Ic("uint64"),
        float32: Ic("float32"),
        float64: Ic("float64"),
        bigint64: Ic("bigint64"),
        biguint64: Ic("biguint64"),
        ref: DD => new nc(DD),
        array: DD => new nc({
          array: uc(DD)
        }),
        map: DD => new nc({
          map: uc(DD)
        }),
        set: DD => new nc({
          set: uc(DD)
        }),
        collection: DD => new nc({
          collection: uc(DD)
        }),
        stream: DD => {
          const ED = new nc({
            stream: uc(DD)
          });
          return ED._stream = !0, ED
        },
        quantized: yc,
        angle: DD => yc({
          min: 0,
          max: 2 * Math.PI,
          mode: "wrap",
          bits: DD?.bits ?? 16
        })
      }),
      Cc = -1;

    function Fc(DD) {
      return xE.register(DD), DD
    }

    function jc() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Cc;
      return function(ED, aD) {
        const cD = UE.initialize(ED.constructor);
        UE.setTag(cD, aD, DD)
      }
    }

    function Vc(DD, ED) {
      const aD = UE.initialize(DD.constructor);
      UE.setUnreliable(aD, ED)
    }

    function ec(DD, ED) {
      const aD = UE.initialize(DD.constructor);
      UE.setPatchOnly(aD, ED)
    }

    function bc(DD, ED) {
      const aD = UE.initialize(DD.constructor);
      UE.setFullStateOnly(aD, ED)
    }

    function Wc(DD, ED) {
      return function(aD, cD) {
        const mD = aD.constructor;
        if (!DD) throw new Error(`${mD.name}: @type() reference provided for "${cD}" is undefined. Make sure you don't have any circular dependencies.`);
        DD = zE(DD, `${mD.name}.${cD}`), xE.register(mD);
        const kD = Object.getPrototypeOf(mD)[Symbol.metadata],
          TD = UE.initialize(mD);
        let vD = TD[cD];
        if (void 0 !== TD[vD]) {
          if (TD[vD].deprecated) return;
          if (void 0 !== TD[vD].type) {
            const DD = new Error(`@colyseus/schema: Duplicate '${cD}' definition on '${mD.name}'.\nCheck @type() annotation`);
            throw new Error(`${DD.message} ${DD.stack.split("\n")[4].trim()}`)
          }
        } else vD = TD[GD] ?? (kD && kD[GD]) ?? -1, vD++;
        if (ED && ED.manual) UE.addField(TD, vD, cD, DD, {
          enumerable: !0,
          configurable: !0,
          writable: !0
        });
        else {
          const {
            complexTypeKlass: ED,
            childType: aD
          } = iE(DD);
          UE.addField(TD, vD, cD, DD, Mc(cD, vD, aD, ED))
        }
        TD[AD][cD] && Object.defineProperty(aD, cD, TD[AD][cD]), ("string" === typeof DD || RE(DD)) && (TD[ND] || Object.defineProperty(TD, ND, {
          value: [],
          enumerable: !1,
          configurable: !0,
          writable: !0
        }), TD[ND][vD] = "string" === typeof DD ? EE[DD] : LE(DD.quantized))
      }
    }
    const wc = {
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

    function Mc(DD, ED, aD, cD) {
      let kD;
      return kD = cD ? function(DD, ED, aD, cD) {
        const kD = cD.constructor === ac,
          TD = cD.constructor === mc;
        return function(DD) {
          const cD = this[wD],
            vD = cD[ED];
          if (DD !== vD) {
            if (void 0 !== DD && null !== DD) {
              if (!kD || DD instanceof ac)
                if (!TD || DD instanceof mc) DD[jD] = aD;
                else {
                  const ED = new mc;
                  if (ED[jD] = aD, DD instanceof Map) DD.forEach(((DD, aD) => ED.set(aD, DD)));
                  else
                    for (const aD in DD) ED.set(aD, DD[aD]);
                  DD = ED
                }
              else {
                const ED = new ac;
                ED[jD] = aD, ED.push(...DD), DD = ED
              }
              const cD = this[FD],
                sD = this.constructor;
              void 0 !== vD && null !== vD && vD[FD] ? (cD.root?.remove(vD[FD]), sD[nD](cD, ED, mD.DELETE_AND_ADD)) : sD[nD](cD, ED, mD.ADD), DD[FD]?.setParent(this, cD.root, ED)
            } else void 0 !== vD && null !== vD && this[FD].delete(ED);
            cD[ED] = DD
          }
        }
      }(0, ED, aD, cD) : "string" === typeof aD ? function(DD, ED, aD) {
        const cD = wc[aD],
          kD = "string" === aD,
          TD = "boolean" === aD;
        return function(aD) {
          const vD = this[wD],
            sD = vD[ED];
          if (aD !== sD) {
            if (void 0 !== aD && null !== aD) {
              if (!TD && void 0 !== cD && typeof aD !== cD && (!kD || null !== aD)) {
                const ED = aD && aD.constructor ? ` (${aD.constructor.name})` : "";
                throw new Oa(`a '${cD}' was expected, but '${JSON.stringify(aD)}'${ED} was provided in ${this.constructor.name}#${DD}`)
              }
              this.constructor[nD](this[FD], ED, mD.ADD)
            } else void 0 !== sD && null !== sD && this[FD].delete(ED);
            vD[ED] = aD
          }
        }
      }(DD, ED, aD) : RE(aD) ? function(DD, ED, aD) {
        return function(cD) {
          const kD = this[wD],
            TD = kD[ED];
          if (void 0 !== cD && null !== cD) {
            if ("number" !== typeof cD) throw new Oa(`a 'number' was expected, but '${JSON.stringify(cD)}' was provided in ${this.constructor.name}#${DD}`);
            if ((cD = oE(aD, XE(aD, cD))) === TD) return;
            this.constructor[nD](this[FD], ED, mD.ADD)
          } else {
            if (cD === TD) return;
            void 0 !== TD && null !== TD && this[FD].delete(ED)
          }
          kD[ED] = cD
        }
      }(DD, ED, aD.quantized) : function(DD, ED, aD) {
        return function(cD) {
          const kD = this[wD],
            TD = kD[ED];
          if (cD !== TD) {
            if (void 0 !== cD && null !== cD) {
              da(cD, aD, this, DD);
              const kD = this[FD],
                vD = this.constructor;
              void 0 !== TD && null !== TD && TD[FD] ? (kD.root?.remove(TD[FD]), vD[nD](kD, ED, mD.DELETE_AND_ADD)) : vD[nD](kD, ED, mD.ADD), cD[FD]?.setParent(this, kD.root, ED)
            } else void 0 !== TD && null !== TD && this[FD].delete(ED);
            kD[ED] = cD
          }
        }
      }(DD, ED, aD), {
        get: function() {
          return this[wD][ED]
        },
        set: kD,
        enumerable: !0,
        configurable: !0
      }
    }

    function Ac() {
      let DD = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return function(ED, aD) {
        const cD = UE.initialize(ED.constructor);
        UE.setDeprecated(cD, aD), DD && (cD[AD] ??= {}, cD[AD][aD] = {
          get: function() {
            throw new Error(`${aD} is deprecated.`)
          },
          set: function(DD) {},
          enumerable: !1,
          configurable: !0
        }, Object.defineProperty(ED, aD, cD[AD][aD]))
      }
    }
    let Pc = !1;

    function Nc(DD, ED, aD) {
      Pc || (Pc = !0, console.warn("@colyseus/schema: defineTypes() is deprecated and will be removed in a future release. Use schema() with t.* field builders instead \u2192 https://docs.colyseus.io/state/schema"));
      for (let cD in ED) Wc(ED[cD], aD)(DD.prototype, cD);
      return DD
    }

    function Gc(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Kc;
      if (null == DD || "object" !== typeof DD) throw new Error(`schema(): first argument must be a fields object (got ${typeof DD}).`);
      const cD = {},
        mD = {},
        kD = {},
        TD = {},
        vD = (DD, ED) => {
          if (ED.hasDefault)((DD, ED) => {
            "function" === typeof ED ? TD[DD] = ED : ED && "function" === typeof ED.clone ? TD[DD] = () => ED.clone() : kD[DD] = ED
          })(DD, ED.default);
          else if (!ED.optional) {
            const aD = function(DD) {
              if (DD && "object" === typeof DD) {
                if (void 0 !== DD.array) return () => new ac;
                if (void 0 !== DD.map) return () => new mc;
                if (void 0 !== DD.set) return () => new Tc;
                if (void 0 !== DD.collection) return () => new kc;
                if (void 0 !== DD.stream) return () => new vc
              } else if ("function" === typeof DD && Kc.is(DD) && (!DD.prototype.initialize || 0 === DD.prototype.initialize.length)) return () => new DD
            }(ED.type);
            aD && (TD[DD] = aD)
          }
        },
        nD = {},
        sD = [],
        ID = [],
        uD = {},
        yD = [],
        SD = [],
        CD = {},
        FD = [];
      for (const wD in DD) {
        const aD = DD[wD],
          kD = `schema(${ED?`'${ED}'`:""}): field '${wD}'`;
        if (sc(aD)) {
          const DD = aD.toDefinition();
          if (DD.noSync) {
            if (void 0 !== DD.view || DD.unreliable || DD.patchOnly || DD.fullStateOnly || DD.stream) throw new Error(`${kD} uses .noSync() together with a sync-only modifier (.view/.unreliable/.patchOnly/.fullStateOnly/.stream). A local-only field cannot be synchronized.`);
            vD(wD, DD);
            continue
          }
          if (DD.patchOnly && DD.fullStateOnly) throw new Error(`${kD} uses .patchOnly() together with .fullStateOnly(). Those are the only two delivery channels, so the field would never reach a client \u2014 use .noSync() if that is intended.`);
          const ED = zE(DD.type, kD);
          if ("function" === typeof ED && !Kc.is(ED)) throw new Error(`${kD} is a synced ref to non-Schema class '${ED.name||"(anonymous)"}' \u2014 use .noSync(), or Metadata.setFields().`);
          cD[wD] = ED, void 0 !== DD.view && (nD[wD] = DD.view), DD.unreliable && sD.push(wD), DD.patchOnly && ID.push(wD), DD.deprecated && (uD[wD] = DD.deprecatedThrows), DD.fullStateOnly && yD.push(wD), DD.stream && SD.push(wD), void 0 !== DD.streamPriority && (CD[wD] = DD.streamPriority), DD.optional && FD.push(wD), vD(wD, DD)
        } else {
          if ("function" !== typeof aD) throw new Error(`${kD} must be a t.* builder, Schema subclass, or method (got ${typeof aD}).`);
          Kc.is(aD) ? (cD[wD] = aD, aD.prototype.initialize && 0 !== aD.prototype.initialize.length || (TD[wD] = () => new aD)) : mD[wD] = aD
        }
      }
      const jD = DD => {
          for (const ED in kD) DD[ED] = kD[ED];
          for (const ED in TD) DD[ED] = TD[ED]()
        },
        VD = () => {
          const DD = {};
          return jD(DD), DD
        },
        eD = "function" === typeof mD.initialize,
        bD = mD.initialize ?? aD._initialize,
        WD = class extends aD {
          constructor() {
            for (var DD = arguments.length, ED = new Array(DD), aD = 0; aD < DD; aD++) ED[aD] = arguments[aD];
            const mD = ED[0];
            void 0 === mD ? (super(), jD(this)) : super(Object.assign(VD(), eD ? (DD => {
              const ED = Object.keys(cD),
                aD = {};
              for (const cD in DD) ED.includes(cD) || (aD[cD] = DD[cD]);
              return aD
            })(mD) : mD)), bD && new.target === WD && bD.apply(this, ED)
          }
        };
      ED && Object.defineProperty(WD, "name", {
        value: ED
      }), UE.setFields(WD, cD), WD._getDefaultValues = VD, WD._initialize = bD, Object.assign(WD.prototype, mD);
      for (const wD in nD) jc(nD[wD])(WD.prototype, wD);
      for (const wD of sD) Vc(WD.prototype, wD);
      for (const wD of ID) ec(WD.prototype, wD);
      for (const wD in uD) Ac(uD[wD])(WD.prototype, wD);
      if (yD.length > 0 || SD.length > 0) {
        const DD = WD[Symbol.metadata];
        for (const ED of yD) UE.setFullStateOnly(DD, ED);
        for (const ED of SD) UE.setStream(DD, ED);
        for (const ED in CD) UE.setStreamPriority(DD, ED, CD[ED])
      }
      if (FD.length > 0) {
        const DD = WD[Symbol.metadata];
        for (const ED of FD) DD[DD[ED]].optional = !0
      }
      return WD.extend = (DD, ED) => Gc(DD, ED, WD), WD
    }

    function tc(DD) {
      const ED = DD[FD].root,
        aD = {
          ops: {},
          refs: []
        };
      let cD = ED.changes.next;
      for (; cD;) {
        const DD = cD.changeTree;
        void 0 !== DD ? (aD.refs.push(`refId#${DD.ref[vD]}`), DD.forEach(((DD, ED) => {
          if (DD < 0 || !ED) return;
          const cD = mD[ED];
          aD.ops[cD] || (aD.ops[cD] = 0), aD.ops[cD]++
        })), cD = cD.next) : cD = cD.next
      }
      return aD
    }
    class Kc {
      static[sD] = Ba;
      static[ID] = pa;
      [vD];
      [wD];
      static initialize(DD) {
        Object.defineProperty(DD, FD, {
          value: new Ha(DD),
          enumerable: !1,
          writable: !0
        }), DD[wD] = []
      }
      static initializeForDecoder() {
        const DD = Object.create(this.prototype);
        return ra(DD), DD[wD] = [], DD
      }
      static reset(DD) {
        const ED = DD?.[FD];
        if (void 0 === ED || "function" !== typeof ED.recycle) throw new Error("@colyseus/schema: Schema.reset() requires a tracked (encoder-side) instance.");
        if (void 0 !== ED.extraParents) throw new Error(`@colyseus/schema: cannot reset a shared instance (${DD.constructor.name}) with multiple parents.`);
        DD[bD]()
      } [bD]() {
        const DD = this.constructor[Symbol.metadata],
          ED = DD?.[tD] ?? [],
          aD = this[wD];
        for (let cD = 0; cD < ED.length; cD++) {
          const DD = aD[ED[cD]];
          DD?.[bD]?.()
        }
        this[FD].recycle(), this[vD] = void 0
      }
      static is(DD) {
        const ED = DD[Symbol.metadata];
        return "object" === typeof ED && null !== ED
      }
      static isSchema(DD) {
        return "function" === typeof DD?.assign
      }
      static[nD](DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mD.ADD;
        DD.change(ED, aD)
      }
      static[uD](DD, ED, aD) {
        const cD = DD.constructor[Symbol.metadata],
          mD = cD[ED]?.tag;
        return void 0 === aD ? void 0 === mD : void 0 === mD || (mD === Cc ? aD.isChangeTreeVisible(DD[FD]) : aD.hasTagOnTree(DD[FD], mD))
      }
      constructor(DD) {
        Kc.initialize(this), DD && Kc.assignProps(this, DD)
      }
      assign(DD) {
        return Kc.assignProps(this, DD), this
      }
      static assignProps(DD, ED) {
        const aD = DD.constructor[Symbol.metadata];
        if (aD && void 0 !== aD[GD])
          for (let mD = 0; mD <= aD[GD]; mD++) {
            const cD = aD[mD];
            if (!cD) continue;
            const kD = ED[cD.name];
            void 0 !== kD && (DD[cD.name] = kD)
          }
        const cD = Object.keys(ED);
        for (let mD = 0; mD < cD.length; mD++) {
          const kD = cD[mD];
          aD && void 0 !== aD[kD] || (DD[kD] = ED[kD])
        }
      }
      restore(DD) {
        const ED = this.constructor[Symbol.metadata];
        for (const aD in ED) {
          const cD = ED[aD],
            mD = cD.name,
            kD = cD.type,
            TD = DD[mD];
          if (void 0 !== TD && null !== TD)
            if ("string" === typeof kD) this[mD] = TD;
            else if (Kc.is(kD)) {
            const DD = new kD;
            DD.restore(TD), this[mD] = DD
          } else if ("object" === typeof kD) {
            const DD = Object.keys(kD)[0],
              ED = kD[DD];
            if ("map" === DD) {
              const DD = this[mD];
              for (const aD in TD)
                if (Kc.is(ED)) {
                  const cD = new ED;
                  cD.restore(TD[aD]), DD.set(aD, cD)
                } else DD.set(aD, TD[aD])
            } else if ("array" === DD) {
              const DD = this[mD];
              for (let aD = 0; aD < TD.length; aD++)
                if (Kc.is(ED)) {
                  const cD = new ED;
                  cD.restore(TD[aD]), DD.push(cD)
                } else DD.push(TD[aD])
            }
          }
        }
        return this
      }
      setDirty(DD, ED) {
        const aD = this.constructor[Symbol.metadata];
        this[FD].change(aD[aD[DD]].index, ED)
      }
      pauseTracking() {
        this[FD].pause()
      }
      resumeTracking() {
        this[FD].resume()
      }
      untracked(DD) {
        return this[FD].untracked(DD)
      }
      get isTrackingPaused() {
        return this[FD].paused
      }
      clone() {
        const DD = Object.create(this.constructor.prototype);
        Kc.initialize(DD);
        const ED = this.constructor[Symbol.metadata];
        for (const aD in ED) {
          const cD = ED[aD].name;
          "object" === typeof this[cD] && "function" === typeof this[cD]?.clone ? DD[cD] = this[cD].clone() : DD[cD] = this[cD]
        }
        return DD
      }
      toJSON() {
        const DD = {},
          ED = this.constructor[Symbol.metadata];
        for (const aD in ED) {
          const cD = ED[aD],
            mD = cD.name;
          cD.deprecated || null === this[mD] || "undefined" === typeof this[mD] || (DD[mD] = "function" === typeof this[mD].toJSON ? this[mD].toJSON() : this[mD])
        }
        return DD
      }
      discardAllChanges() {
        this[FD].discardAll()
      } [yD](DD) {
        return this[this.constructor[Symbol.metadata][DD].name]
      } [SD](DD) {
        this[this.constructor[Symbol.metadata][DD].name] = void 0
      }
      static debugRefIds(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          cD = arguments.length > 3 ? arguments[3] : void 0,
          mD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        const kD = ED ? ` - ${JSON.stringify(DD.toJSON())}` : "",
          TD = DD[FD],
          nD = DD[vD],
          sD = cD ? cD.root.refCount[nD] : TD.refCount,
          ID = sD > 1 ? ` [\xd7${sD}]` : "";
        let uD = `${function(DD){return new Array(DD).fill(0).map(((ED,aD)=>aD===DD-1?"\u2514\u2500 ":"   ")).join("")}(aD)}${mD}${DD.constructor.name} (refId: ${nD})${ID}${kD}\n`;
        return TD.forEachChild(((mD, kD) => {
          let TD = kD;
          "number" === typeof kD && DD.$indexes && (TD = DD.$indexes.get(kD) ?? kD);
          const vD = void 0 !== DD.forEach && void 0 !== TD ? `["${TD}"]: ` : "";
          uD += this.debugRefIds(mD.ref, ED, aD + 1, cD, vD)
        })), uD
      }
      static debugRefIdEncodingOrder(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "allChanges";
        const aD = [],
          cD = DD[FD];
        if ("changes" === ED) {
          let DD = cD.root.changes?.next;
          for (; DD;) DD.changeTree && aD.push(DD.changeTree.ref[vD]), DD = DD.next;
          return aD
        }
        const mD = "allFilteredChanges" === ED,
          kD = new Set,
          TD = DD => {
            kD.has(DD) || (kD.add(DD), DD.isFiltered === mD && aD.push(DD.ref[vD]), DD.forEachChild(((DD, ED) => TD(DD))))
          };
        return TD(cD), aD
      }
      static debugRefIdsFromDecoder(DD) {
        return this.debugRefIds(DD.state, !1, 0, DD)
      }
      static debugChanges(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const aD = DD[FD],
          cD = ED ? "allChanges" : "changes";
        let kD = `${DD.constructor.name} (${DD[vD]}) -> .${cD}:\n`;
        return ED ? aD.forEachLive((DD => {
          kD += `- [${DD}]: ADD (${JSON.stringify(aD.getValue(Number(DD),!0))})\n`
        })) : aD.forEach(((DD, ED) => {
          DD < 0 || !ED || (kD += `- [${DD}]: ${mD[ED]} (${JSON.stringify(aD.getValue(Number(DD),!1))})\n`)
        })), kD
      }
    }
    kD(Kc);
    const Hc = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class Qc {
      types;
      nextUniqueId = 0;
      changeTrees = {};
      get refCount() {
        const DD = {};
        for (const ED in this.changeTrees) DD[ED] = this.changeTrees[ED].refCount;
        return DD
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
      enqueueFilterRefresh(DD) {
        this.types.hasFilters && (DD.flags & ta || (DD.flags |= ta, this.pendingFilterRefresh.push(DD)))
      }
      _nodePool = [];
      _nextViewId = 0;
      _freeViewIds = [];
      acquireViewId() {
        return this._freeViewIds.length > 0 ? this._freeViewIds.pop() : this._nextViewId++
      }
      releaseViewId(DD) {
        this._freeViewIds.push(DD)
      }
      activeViews = new Map;
      streamTrees = new Set;
      registerView(DD) {
        this.activeViews.set(DD.id, new WeakRef(DD))
      }
      unregisterView(DD) {
        this.activeViews.delete(DD.id);
        const ED = DD.id;
        for (const aD of this.streamTrees) aD._dropView(ED)
      }
      forEachActiveView(DD) {
        for (const [ED, aD] of this.activeViews) {
          const cD = aD.deref();
          if (void 0 !== cD) DD(cD);
          else {
            this.activeViews.delete(ED);
            for (const DD of this.streamTrees) DD._dropView(ED)
          }
        }
      }
      registerStream(DD) {
        this.streamTrees.add(DD)
      }
      unregisterStream(DD) {
        this.streamTrees.delete(DD)
      }
      constructor(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.types = DD, this.nextUniqueId = ED
      }
      add(DD) {
        const ED = DD.ref;
        void 0 === ED[vD] && (Hc.value = this.nextUniqueId++, Object.defineProperty(ED, vD, Hc));
        const aD = ED[vD],
          cD = void 0 === this.changeTrees[aD];
        cD && (this.changeTrees[aD] = DD), DD.needsRestage && (DD.needsRestage = !1, DD.forEachLiveWithCtx(DD, aa));
        const mD = cD ? 0 : DD.refCount;
        return DD.refCount = mD + 1, mD > 0 && this.enqueueFilterRefresh(DD), cD
      }
      remove(DD) {
        const ED = DD.refCount - 1;
        if (ED <= 0) {
          if (DD.root = void 0, delete this.changeTrees[DD.ref[vD]], DD.isStreamCollection) {
            const ED = DD.ref;
            ED._unregister?.(), this.unregisterStream(ED)
          }
          this.removeFromQueue(DD), this.removeFromUnreliableQueue(DD), DD.refCount = 0, DD.needsRestage = !0, DD.forEachChild(((ED, aD) => {
            ED.removeParent(DD.ref) && (void 0 === ED.parentRef || ED.refCount > 0 ? this.remove(ED) : this.moveNextToParent(ED))
          }))
        } else DD.refCount = ED, this.enqueueFilterRefresh(DD), this.recursivelyMoveNextToParent(DD);
        return ED
      }
      recursivelyMoveNextToParent(DD) {
        this.moveNextToParent(DD), DD.forEachChild(((DD, ED) => this.recursivelyMoveNextToParent(DD)))
      }
      moveNextToParent(DD) {
        DD.changesNode && this._moveNextToParentInList(this.changes, DD, DD.changesNode, "changesNode"), DD.unreliableChangesNode && this._moveNextToParentInList(this.unreliableChanges, DD, DD.unreliableChangesNode, "unreliableChangesNode")
      }
      _moveNextToParentInList(DD, ED, aD, cD) {
        const mD = ED.parent;
        if (!mD || !mD[FD]) return;
        const kD = mD[FD][cD];
        kD && kD !== aD && (aD.position > kD.position || (aD.prev ? aD.prev.next = aD.next : DD.next = aD.next, aD.next ? aD.next.prev = aD.prev : DD.tail = aD.prev, aD.prev = DD.tail, aD.next = void 0, DD.tail.next = aD, DD.tail = aD, aD.position = DD.nextPosition++))
      }
      enqueueChangeTree(DD) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DD.changesNode) || (DD.changesNode = this._appendToList(this.changes, DD))
      }
      enqueueUnreliable(DD) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DD.unreliableChangesNode) || (DD.unreliableChangesNode = this._appendToList(this.unreliableChanges, DD))
      }
      _appendToList(DD, ED) {
        const aD = this._nodePool;
        let cD;
        return aD.length > 0 ? (cD = aD.pop(), cD.changeTree = ED, cD.next = void 0, cD.prev = void 0) : cD = {
          changeTree: ED,
          next: void 0,
          prev: void 0,
          position: 0
        }, DD.next ? (cD.prev = DD.tail, DD.tail.next = cD, DD.tail = cD) : (DD.nextPosition = 0, DD.next = cD, DD.tail = cD), cD.position = DD.nextPosition++, cD
      }
      releaseNode(DD) {
        DD.changeTree = void 0, DD.prev = void 0, DD.next = void 0, this._nodePool.push(DD)
      }
      removeFromQueue(DD) {
        return this._removeNode(this.changes, DD, DD.changesNode, "changesNode")
      }
      removeFromUnreliableQueue(DD) {
        return this._removeNode(this.unreliableChanges, DD, DD.unreliableChangesNode, "unreliableChangesNode")
      }
      _removeNode(DD, ED, aD, cD) {
        return !(!aD || aD.changeTree !== ED) && (aD.prev ? aD.prev.next = aD.next : DD.next = aD.next, aD.next ? aD.next.prev = aD.prev : DD.tail = aD.prev, ED[cD] = void 0, this.releaseNode(aD), !0)
      }
    }

    function rc(DD, ED) {
      if (-1 === ED || ED >= DD.length) return !1;
      const aD = DD.length - 1;
      for (let cD = ED; cD < aD; cD++) DD[cD] = DD[cD + 1];
      return DD.length = aD, !0
    }

    function qc(DD, ED, aD) {
      const cD = ~aD,
        mD = DD.changeTrees;
      for (const kD in mD) {
        const DD = mD[kD],
          aD = DD.visibleViews;
        void 0 !== aD && ED < aD.length && (aD[ED] &= cD);
        const TD = DD.subscribedViews;
        void 0 !== TD && ED < TD.length && (TD[ED] &= cD);
        const vD = DD.tagViews;
        void 0 !== vD && vD.forEach((DD => {
          ED < DD.length && (DD[ED] &= cD)
        }))
      }
    }
    const Bc = new FinalizationRegistry((DD => {
      let {
        root: ED,
        id: aD,
        slot: cD,
        bit: mD
      } = DD;
      qc(ED, cD, mD), ED.activeViews.delete(aD);
      for (const kD of ED.streamTrees) kD._dropView(aD);
      ED.releaseViewId(aD)
    }));

    function Jc(DD) {
      if (void 0 === DD) return "undefined";
      if (null === DD) return "null";
      const ED = typeof DD;
      return "string" === ED ? JSON.stringify(DD.length > 30 ? `${DD.slice(0,30)}\u2026` : DD) : "object" !== ED && "function" !== ED ? `${ED} ${String(DD)}` : Array.isArray(DD) ? `Array(${DD.length})` : DD.constructor?.name ?? "Object"
    }
    class Rc {
      iterable;
      items;
      id = -1;
      _root;
      _slot = 0;
      _bit = 0;
      changes = new Map;
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.iterable = DD, DD && (this.items = [])
      }
      _bindRoot(DD) {
        void 0 === this._root && (this._root = DD, this.id = DD.acquireViewId(), this._slot = this.id >> 5, this._bit = 1 << (31 & this.id), DD.registerView(this), Bc.register(this, {
          root: DD,
          id: this.id,
          slot: this._slot,
          bit: this._bit
        }, this))
      }
      dispose() {
        void 0 !== this._root && (this._root.unregisterView(this), qc(this._root, this._slot, this._bit), this._root.releaseViewId(this.id), Bc.unregister(this), this._root = void 0, this.id = -1)
      }
      isVisible(DD) {
        const ED = DD.visibleViews,
          aD = this._slot;
        return void 0 !== ED && aD < ED.length && 0 !== (ED[aD] & this._bit)
      }
      markVisible(DD) {
        const ED = this._slot;
        let aD = DD.visibleViews;
        for (void 0 === aD && (aD = DD.visibleViews = []); aD.length <= ED;) aD.push(0);
        aD[ED] |= this._bit
      }
      unmarkVisible(DD) {
        const ED = DD.visibleViews;
        if (void 0 === ED) return;
        const aD = this._slot;
        aD < ED.length && (ED[aD] &= ~this._bit)
      }
      isSubscribed(DD) {
        const ED = DD.subscribedViews,
          aD = this._slot;
        return void 0 !== ED && aD < ED.length && 0 !== (ED[aD] & this._bit)
      }
      _setSubscribed(DD) {
        const ED = this._slot;
        let aD = DD.subscribedViews;
        for (void 0 === aD && (aD = DD.subscribedViews = []); aD.length <= ED;) aD.push(0);
        aD[ED] |= this._bit
      }
      _clearSubscribed(DD) {
        const ED = DD.subscribedViews;
        if (void 0 === ED) return;
        const aD = this._slot;
        aD < ED.length && (ED[aD] &= ~this._bit)
      }
      hasTagOnTree(DD, ED) {
        const aD = DD.tagViews;
        if (void 0 === aD) return !1;
        const cD = this._slot,
          mD = this._bit;
        for (let kD = ED; 0 !== kD; kD &= kD - 1) {
          const DD = aD.get(kD & -kD);
          if (void 0 !== DD && cD < DD.length && 0 !== (DD[cD] & mD)) return !0
        }
        return !1
      }
      addTag(DD, ED) {
        if (ED === Cc) return;
        let aD = DD.tagViews;
        void 0 === aD && (aD = DD.tagViews = new Map);
        const cD = this._slot,
          mD = this._bit;
        for (let kD = ED; kD > 0; kD &= kD - 1) {
          const DD = kD & -kD;
          let ED = aD.get(DD);
          for (void 0 === ED && (ED = [], aD.set(DD, ED)); ED.length <= cD;) ED.push(0);
          ED[cD] |= mD
        }
      }
      removeTag(DD, ED) {
        if (ED === Cc) return;
        const aD = DD.tagViews;
        if (void 0 === aD) return;
        const cD = this._slot,
          mD = ~this._bit;
        for (let kD = ED; kD > 0; kD &= kD - 1) {
          const DD = aD.get(kD & -kD);
          void 0 !== DD && cD < DD.length && (DD[cD] &= mD)
        }
      }
      removeAllTagsOnTree(DD) {
        const ED = DD.tagViews;
        if (void 0 === ED) return;
        const aD = this._slot,
          cD = ~this._bit;
        ED.forEach((DD => {
          aD < DD.length && (DD[aD] &= cD)
        }))
      }
      add(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Cc,
          aD = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        return this._add(DD, ED, aD, !1)
      }
      _addImmediate(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Cc;
        this._add(DD, ED, !0, !0)
      }
      _add(DD, ED, aD, cD) {
        const kD = DD?.[FD];
        if (!kD) return console.warn(`StateView#add(): expected a Schema instance or collection, received ${Jc(DD)}`), !1;
        const TD = kD.parent;
        if (!TD && 0 !== DD[vD]) throw new Error(`Cannot add a detached instance to the StateView. Make sure to assign the "${kD.ref.constructor.name}" instance to the state before calling view.add()`);
        void 0 === this._root && void 0 !== kD.root && this._bindRoot(kD.root);
        const nD = TD?.[FD];
        if (!cD && nD?.isStreamCollection) return rE(TD, this.id, kD.parentIndex), !0;
        const sD = DD.constructor[Symbol.metadata],
          ID = this.isVisible(kD);
        if (!this.iterable || !aD || ID && -1 !== this.items.indexOf(DD) || this.items.push(DD), this.markVisible(kD), aD && TD && this.addParentOf(kD, ED), !cD && kD.isStreamCollection) return !0;
        if (ED === Cc && kD.isNew) return this._markSubtreeVisible(kD, ED), !1;
        let uD = this.changes.get(DD[vD]);
        void 0 === uD && (uD = new Map, this.changes.set(DD[vD], uD));
        let yD = !1;
        const SD = kD.encDescriptor.tags;
        if (kD.forEachChild(((DD, aD) => {
            const cD = SD[aD];
            if (void 0 !== cD) {
              if (!(cD === Cc || ED !== Cc && 0 !== (cD & ED))) return
            }
            this.add(DD.ref, ED, !1) && (yD = !0)
          })), ED !== Cc) {
          this.addTag(kD, ED);
          const DD = sD?.[HD];
          if (void 0 !== DD)
            for (let aD = ED; aD > 0; aD &= aD - 1) DD[aD & -aD]?.forEach((DD => {
              kD.getChange(DD) !== mD.DELETE && uD.set(DD, mD.ADD)
            }))
        }
        if ((ED === Cc || !ID) && (!kD.isNew || yD))
          if (kD.isArray && "string" !== typeof kD.refTarget[jD]) kD.refTarget.items.length > 0 && (uD.set(-1, mD.ADD), yD = !0);
          else {
            const DD = kD.encDescriptor.tags;
            kD.forEachLive((aD => {
              const cD = DD[aD];
              (void 0 === cD || cD === Cc || ED !== Cc && 0 !== (cD & ED)) && (uD.set(aD, mD.ADD), yD = !0)
            }))
          } return yD
      }
      _markSubtreeVisible(DD, ED) {
        const aD = DD.encDescriptor.tags;
        DD.forEachChild(((DD, cD) => {
          const mD = aD[cD];
          if (void 0 !== mD) {
            if (!(mD === Cc || ED !== Cc && 0 !== (mD & ED))) return
          }
          DD.isNew ? (this.markVisible(DD), this._markSubtreeVisible(DD, ED)) : this._add(DD.ref, ED, !1, !1)
        }))
      }
      addParentOf(DD, ED) {
        const aD = DD.parent[FD],
          cD = DD.parentIndex;
        this.isVisible(aD) || this.markVisible(aD);
        const kD = aD.parent?.[FD];
        if (kD && this.addParentOf(aD, ED), aD.hasFilteredFields && aD.getChange(cD) !== mD.DELETE) {
          let kD = this.changes.get(aD.ref[vD]);
          void 0 === kD && (kD = new Map, this.changes.set(aD.ref[vD], kD));
          const TD = aD.encDescriptor.tags[cD];
          void 0 !== TD && TD !== Cc && 0 !== (TD & ED) && this.addTag(aD, ED), kD.set(aD.isArray ? DD : cD, mD.ADD)
        }
      }
      _touchAncestorsOf(DD) {
        let ED = DD.parent?.[FD];
        if (void 0 === ED) return;
        const aD = [];
        for (; void 0 !== ED;) {
          if (ED.hasFilteredFields) {
            const DD = ED.ref[vD];
            if (this.changes.has(DD)) break;
            aD.push(ED)
          }
          ED = ED.parent?.[FD]
        }
        for (let cD = aD.length - 1; cD >= 0; cD--) this.changes.set(aD[cD].ref[vD], new Map)
      }
      remove(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Cc,
          aD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const cD = DD?.[FD];
        if (!cD) return console.warn(`StateView#remove(): expected a Schema instance or collection, received ${Jc(DD)}`), this;
        const kD = cD.parent?.[FD];
        if (kD?.isStreamCollection) return this.unmarkVisible(cD), this.iterable && !aD && rc(this.items, this.items.indexOf(DD)),
          function(DD, ED, aD, cD, kD) {
            const TD = DD._stream;
            if (void 0 === TD) return !1;
            const vD = TD.pendingByView.get(ED);
            if (vD?.has(cD)) return vD.delete(cD), !1;
            const nD = TD.sentByView.get(ED);
            if (nD?.has(cD)) {
              nD.delete(cD);
              let DD = kD.get(aD);
              return void 0 === DD && (DD = new Map, kD.set(aD, DD)), DD.set(cD, mD.DELETE), !0
            }
          }(cD.parent, this.id, cD.parent[vD], cD.parentIndex, this.changes), this._recursiveDeleteVisibleChangeTree(cD), this;
        if (cD.isStreamCollection) {
          this.unmarkVisible(cD), this.iterable && !aD && rc(this.items, this.items.indexOf(DD));
          const ED = cD.ref,
            kD = ED._stream;
          if (void 0 !== kD) {
            kD.pendingByView.get(this.id)?.clear();
            const DD = kD.sentByView.get(this.id);
            if (void 0 !== DD && DD.size > 0) {
              const aD = ED[vD];
              let cD = this.changes.get(aD);
              void 0 === cD && (cD = new Map, this.changes.set(aD, cD));
              for (const ED of DD) cD.set(ED, mD.DELETE);
              DD.clear()
            }
          }
          return this
        }
        this.unmarkVisible(cD), this.iterable && !aD && rc(this.items, this.items.indexOf(DD));
        const TD = cD.ref,
          nD = TD.constructor[Symbol.metadata],
          sD = TD[vD];
        this._touchAncestorsOf(cD);
        let ID = this.changes.get(sD);
        if (void 0 === ID && (ID = new Map, this.changes.set(sD, ID)), ED === Cc) {
          const DD = cD.parent;
          if (DD && !UE.isValidInstance(DD) && cD.isFiltered) {
            const ED = kD.isArray ? cD : cD.parentIndex,
              aD = DD[vD];
            let TD = this.changes.get(aD);
            void 0 === TD ? (TD = new Map, this.changes.set(aD, TD)) : TD.get(ED) === mD.ADD && this._dropPendingEntries(cD), TD.set(ED, mD.DELETE), this._recursiveDeleteVisibleChangeTree(cD)
          } else nD?.[KD]?.forEach((DD => this._removeViewField(cD, ID, DD)))
        } else {
          const DD = nD?.[HD];
          if (void 0 !== DD)
            for (let aD = ED; aD > 0; aD &= aD - 1) DD[aD & -aD]?.forEach((DD => this._removeViewField(cD, ID, DD)))
        }
        return void 0 === ED ? this.removeAllTagsOnTree(cD) : this.removeTag(cD, ED), this
      }
      has(DD) {
        return this.isVisible(DD[FD])
      }
      hasTag(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Cc;
        return this.hasTagOnTree(DD[FD], ED)
      }
      subscribe(DD, ED) {
        const aD = DD?.[FD];
        if (!aD) return console.warn(`StateView#subscribe(): expected a Schema collection, received ${Jc(DD)}`), this;
        if (void 0 === this._root && void 0 !== aD.root && this._bindRoot(aD.root), void 0 !== ED)
          if (aD.isStreamCollection) {
            const aD = GE(DD);
            null === ED ? aD.priorityByView?.delete(this.id) : (aD.priorityByView ??= new Map).set(this.id, ED)
          } else {
            const ED = DD?.constructor?.name ?? "collection",
              cD = aD.parent;
            if (void 0 === cD) console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 this ${ED} is not attached to a state yet, so it cannot be identified as a stream. Subscribe after assigning it to the state.`);
            else {
              const DD = cD?.constructor?.[Symbol.metadata]?.[aD.parentIndex]?.name,
                mD = DD ? `${cD.constructor.name}#${DD}` : ED;
              console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 ${mD} is a ${ED}, not a streaming collection. Declare the field with .stream() (e.g. t.map(X).stream()) or use t.stream(X) to enable priority batching.`)
            }
          } if (this.isSubscribed(aD)) return this;
        const cD = void 0 !== aD.parent && !this.isVisible(aD);
        if (cD ? (this.addParentOf(aD, Cc), this._add(DD, Cc, !1, !1)) : this.markVisible(aD), this._setSubscribed(aD), aD.isStreamCollection) {
          const ED = DD;
          aD.forEachChild(((DD, aD) => {
            rE(ED, this.id, aD)
          }))
        } else cD || aD.forEachChild((DD => {
          this.markVisible(DD)
        }));
        return this
      }
      unsubscribe(DD) {
        const ED = DD?.[FD];
        if (!ED) return console.warn(`StateView#unsubscribe(): expected a Schema collection, received ${Jc(DD)}`), this;
        if (!this.isSubscribed(ED)) return this;
        this._clearSubscribed(ED);
        const aD = ED.ref[vD];
        if (ED.isStreamCollection) {
          const ED = DD._stream;
          if (void 0 !== ED) {
            ED.pendingByView.get(this.id)?.clear();
            const DD = ED.sentByView.get(this.id);
            if (void 0 !== DD && DD.size > 0) {
              let ED = this.changes.get(aD);
              void 0 === ED && (ED = new Map, this.changes.set(aD, ED));
              for (const aD of DD) ED.set(aD, mD.DELETE);
              DD.clear()
            }
          }
        } else {
          const DD = ED.isArray;
          let cD = this.changes.get(aD);
          ED.forEachChild(((ED, kD) => {
            void 0 === cD && (cD = new Map, this.changes.set(aD, cD)), cD.set(DD ? ED : kD, mD.DELETE), this.unmarkVisible(ED)
          }))
        }
        return this.unmarkVisible(ED), this
      }
      clear() {
        if (!this.iterable) throw new Error("StateView#clear() is only available for iterable StateView's. Use StateView(iterable: true) constructor.");
        for (let DD = 0, ED = this.items.length; DD < ED; DD++) this.remove(this.items[DD], Cc, !0);
        this.items.length = 0
      }
      isChangeTreeVisible(DD) {
        let ED = this.isVisible(DD);
        if (!ED && DD.isVisibilitySharedWithParent)
          if (this.isVisible(DD.parent[FD])) this.markVisible(DD), ED = !0;
          else
            for (let aD = DD.extraParents; void 0 !== aD; aD = aD.next) {
              const cD = aD.ref[FD];
              if (cD.isFiltered && this.isVisible(cD)) {
                this.markVisible(DD), ED = !0;
                break
              }
            }
        return ED
      }
      _recursiveDeleteVisibleChangeTree(DD) {
        DD.forEachChild((DD => {
          this.unmarkVisible(DD), this._recursiveDeleteVisibleChangeTree(DD)
        }))
      }
      _dropPendingEntries(DD) {
        this.changes.delete(DD.ref[vD]), DD.forEachChild((DD => this._dropPendingEntries(DD)))
      }
      _removeViewField(DD, ED, aD) {
        const cD = ED.get(aD) === mD.ADD;
        ED.set(aD, mD.DELETE);
        const kD = DD.ref[DD.encDescriptor.names[aD]],
          TD = kD?.[FD];
        TD && (this.unmarkVisible(TD), this._recursiveDeleteVisibleChangeTree(TD), cD && this._dropPendingEntries(TD))
      }
    }

    function Xc(DD) {
      DD.structSwitchEmitted || (DD.shouldEmitSwitch && (DD.buffer[DD.it.offset++] = 255, EE.number(DD.buffer, DD.ref[vD], DD.it)), DD.structSwitchEmitted = !0)
    }

    function oc(DD, ED) {
      ic(DD, ED, mD.ADD)
    }

    function Lc(DD, ED) {
      if (ED._fullSyncGen === DD.gen) return;
      ED._fullSyncGen = DD.gen;
      if (!DD.hasView || DD.view.isChangeTreeVisible(ED)) {
        const aD = ED.encDescriptor;
        DD.changeTree = ED, DD.ref = ED.ref, DD.encoder = aD.encoder, DD.filter = aD.filter, DD.metadata = aD.metadata, DD.treeIsFiltered = ED.isFiltered, DD.isSchema = aD.isSchema, DD.filterBitmask = aD.filterBitmask, DD.tags = aD.tags, DD.structSwitchEmitted = !1, DD.shouldEmitSwitch = DD.hasView || DD.it.offset > DD.initialOffset || ED !== DD.rootChangeTree, ED.isArray && ED.collDirty.size > 0 && (ED.flags |= 512), ma(ED, DD, oc)
      }
      Va(ED, DD, xc)
    }

    function xc(DD, ED, aD) {
      Lc(DD, ED)
    }

    function ic(DD, ED, aD) {
      if (ED < 0) {
        if (DD.treeIsFiltered !== DD.emitFiltered) return;
        return Xc(DD), void(DD.buffer[DD.it.offset++] = 255 & Math.abs(ED))
      }
      if ((DD.isSchema ? DD.treeIsFiltered || (ED < 32 ? 0 !== (DD.filterBitmask & 1 << ED) : void 0 !== DD.tags[ED]) : DD.treeIsFiltered) !== DD.emitFiltered) return;
      const cD = DD.isEncodeAll ? mD.ADD : aD;
      void 0 !== cD && (void 0 === DD.filter || DD.filter(DD.ref, ED, DD.view)) && (Xc(DD), DD.encoder(DD.self, DD.buffer, DD.changeTree, ED, cD, DD.it, DD.isEncodeAll, DD.hasView, DD.metadata))
    }

    function zc(DD, ED) {
      const aD = new Uint8Array(DD.length + ED.length);
      return aD.set(DD, 0), aD.set(ED, DD.length), aD
    }
    class fc {
      static BUFFER_SIZE = 16384;
      sharedBuffer = new Uint8Array(fc.BUFFER_SIZE);
      context;
      state;
      root;
      constructor(DD, ED) {
        this.context = xE.cache(DD.constructor), this.root = ED ?? new Qc(this.context), this.setState(DD)
      }
      setState(DD) {
        this.state = DD, this.state[FD].setRoot(this.root)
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
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          ED = arguments.length > 1 ? arguments[1] : void 0,
          aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : DD.offset;
        return this._encodeChannel(DD, ED, aD, cD, !1)
      }
      encodeUnreliable() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          ED = arguments.length > 1 ? arguments[1] : void 0,
          aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : DD.offset;
        return this._encodeChannel(DD, ED, aD, cD, !0)
      }
      _encodeChannel(DD, ED, aD, cD, mD) {
        this.root.pendingFilterRefresh.length > 0 && Ta(this.root);
        const kD = void 0 !== ED,
          TD = this.state[FD],
          vD = this._encodeCtx;
        vD.self = this, vD.buffer = aD, vD.it = DD, vD.view = ED, vD.isEncodeAll = !1, vD.hasView = kD, vD.emitFiltered = kD;
        let nD = mD ? this.root.unreliableChanges : this.root.changes;
        for (; nD = nD.next;) {
          const aD = nD.changeTree;
          if (kD && !ED.isChangeTreeVisible(aD)) continue;
          const sD = mD ? aD.unreliableRecorder : aD;
          if (!sD || !sD.has()) continue;
          const ID = aD.encDescriptor;
          vD.changeTree = aD, vD.ref = aD.ref, vD.encoder = ID.encoder, vD.filter = ID.filter, vD.metadata = ID.metadata, vD.treeIsFiltered = aD.isFiltered, vD.isSchema = ID.isSchema, vD.filterBitmask = ID.filterBitmask, vD.tags = ID.tags, vD.structSwitchEmitted = !1, vD.isRootTree = aD === TD, vD.shouldEmitSwitch = kD || DD.offset > cD || !vD.isRootTree, sD.forEachWithCtx(vD, ic)
        }
        return mD || kD || !this._isStreamBroadcastMode || this._emitStreamBroadcast(aD, DD), DD.offset > aD.byteLength ? (aD = this._resizeBuffer(aD, DD.offset), DD.offset = cD, this._encodeChannel(DD, ED, aD, cD, mD)) : aD.subarray(0, DD.offset)
      }
      encodeFullSync(DD, ED, aD, cD) {
        let mD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : DD.offset;
        this.root.pendingFilterRefresh.length > 0 && Ta(this.root);
        const kD = void 0 !== cD,
          TD = this.state[FD],
          vD = this._encodeCtx;
        return vD.self = this, vD.buffer = ED, vD.it = DD, vD.view = cD, vD.isEncodeAll = !0, vD.hasView = kD, vD.emitFiltered = aD, vD.gen = ++this._fullSyncGen, vD.initialOffset = mD, vD.rootChangeTree = TD, Lc(vD, TD), DD.offset > ED.byteLength ? (ED = this._resizeBuffer(ED, DD.offset), DD.offset = mD, this.encodeFullSync(DD, ED, aD, cD, mD)) : ED.subarray(0, DD.offset)
      }
      _resizeBuffer(DD, ED) {
        const aD = Math.ceil(ED / fc.BUFFER_SIZE) * fc.BUFFER_SIZE,
          cD = new Uint8Array(aD);
        return cD.set(DD), DD === this.sharedBuffer && (this.sharedBuffer = cD), cD
      }
      encodeAll() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.sharedBuffer;
        return this.encodeFullSync(DD, ED, !1)
      }
      encodeAllView(DD, ED, aD) {
        let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const mD = aD.offset;
        return cD = this.encodeFullSync(aD, cD, !0, DD, mD), zc(cD.subarray(0, ED), cD.subarray(mD, aD.offset))
      }
      ensureCapacity(DD, ED) {
        if (ED + fc.BUFFER_SIZE <= DD.byteLength) return DD;
        const aD = Math.ceil((ED + fc.BUFFER_SIZE) / fc.BUFFER_SIZE) * fc.BUFFER_SIZE,
          cD = new Uint8Array(aD);
        return cD.set(DD.subarray(0, ED)), DD === this.sharedBuffer && (this.sharedBuffer = cD), cD
      }
      encodeView(DD, ED, aD) {
        let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer,
          kD = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const TD = aD.offset;
        this._emitStreamPriority(DD);
        for (const nD of DD.changes.keys()) {
          const ED = DD.changes.get(nD),
            kD = this.root.changeTrees[nD];
          if (void 0 === kD) {
            DD.changes.delete(nD);
            continue
          }
          if (0 === ED.size) continue;
          const TD = kD.encDescriptor,
            sD = TD.encoder,
            ID = TD.metadata,
            uD = kD.ref,
            SD = kD.refTarget;
          cD = this.ensureCapacity(cD, aD.offset), cD[aD.offset++] = 255, EE.number(cD, uD[vD], aD);
          for (const [nD, CD] of ED) {
            let ED;
            if (-1 === nD) {
              const DD = SD.tmpItems,
                ED = SD.deletedIndexes;
              for (let TD = 0; TD < DD.length; TD++) void 0 !== DD[TD] && !0 !== ED[TD] && sD(this, cD, kD, TD, mD.ADD, aD, !1, !0, ID);
              continue
            }
            if ("number" === typeof nD) ED = nD;
            else {
              const aD = nD.indexInParent(uD);
              if (void 0 === aD) continue;
              if (ED = aD, CD === mD.ADD && kD.getChange(ED) === mD.DELETE) {
                DD.changes.delete(nD.ref[vD]);
                continue
              }
            }
            sD(this, cD, kD, ED, void 0 !== SD[yD](ED) && CD || mD.DELETE, aD, !1, !0, ID)
          }
        }
        return DD.changes.clear(), cD = this.encode(aD, DD, cD), kD ? zc(cD.subarray(0, ED), cD.subarray(TD, aD.offset)) : cD.subarray(TD, aD.offset)
      }
      encodeUnreliableView(DD, ED, aD) {
        let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const mD = aD.offset;
        return cD = this.encodeUnreliable(aD, DD, cD, mD), zc(cD.subarray(0, ED), cD.subarray(mD, aD.offset))
      }
      _emitStreamBroadcast(DD, ED) {
        const aD = this.root.streamTrees;
        for (const cD of aD) {
          const aD = cD,
            kD = aD[FD],
            TD = aD[vD];
          if (void 0 === TD) continue;
          const nD = aD._stream,
            sD = nD.broadcastDeletes,
            ID = nD.broadcastPending,
            uD = nD.sentBroadcast,
            SD = sD.size > 0,
            CD = ID.size > 0,
            jD = kD.encDescriptor,
            VD = jD.encoder,
            eD = jD.metadata;
          if (SD || CD) {
            if (DD[ED.offset++] = 255, EE.number(DD, TD, ED), SD) {
              for (const aD of sD) VD(this, DD, kD, aD, mD.DELETE, ED, !1, !1, eD);
              sD.clear()
            }
            const cD = nD.maxPerTick,
              CD = [];
            let jD = 0;
            const bD = [];
            for (const TD of ID) {
              if (jD >= cD) break;
              const vD = aD[yD](TD);
              void 0 !== vD ? (VD(this, DD, kD, TD, mD.ADD, ED, !1, !1, eD), uD.add(TD), CD.push(vD), bD.push(TD), jD++) : bD.push(TD)
            }
            for (const DD of bD) ID.delete(DD);
            for (const aD of CD) {
              const cD = aD[FD];
              if (void 0 === cD) continue;
              const kD = aD[vD];
              if (void 0 === kD) continue;
              DD[ED.offset++] = 255, EE.number(DD, kD, ED);
              const TD = cD.encDescriptor,
                nD = TD.encoder,
                sD = TD.metadata;
              cD.forEachLive((aD => {
                UE.hasUnreliableAtIndex(sD, aD) || nD(this, DD, cD, aD, mD.ADD, ED, !1, !1, sD)
              }))
            }
          }
          for (const cD of uD) {
            const mD = aD[yD](cD);
            if (void 0 === mD) continue;
            const kD = mD[FD];
            if (void 0 === kD || !kD.has()) continue;
            const TD = mD[vD];
            if (void 0 === TD) continue;
            DD[ED.offset++] = 255, EE.number(DD, TD, ED);
            const nD = kD.encDescriptor,
              sD = nD.encoder,
              ID = nD.metadata;
            kD.forEach(((aD, cD) => {
              aD < 0 || UE.hasUnreliableAtIndex(ID, aD) || sD(this, DD, kD, aD, cD, ED, !1, !1, ID)
            }))
          }
        }
      }
      _emitStreamPriority(DD) {
        const ED = this.root.streamTrees;
        if (0 === ED.size) return;
        const aD = DD.id;
        for (const cD of ED) {
          const ED = cD,
            kD = ED._stream,
            TD = kD.pendingByView.get(aD);
          if (void 0 === TD || 0 === TD.size) continue;
          const nD = kD.priorityByView?.get(aD),
            sD = void 0 !== nD,
            ID = kD.priority,
            uD = kD.maxPerTick,
            SD = [],
            CD = [];
          if (sD || void 0 !== ID) {
            const aD = [],
              cD = [];
            let mD = 0;
            for (const kD of TD) {
              const TD = ED[yD](kD);
              if (void 0 === TD) {
                CD.push(kD);
                continue
              }
              const vD = sD ? nD(TD) : ID(DD, TD);
              if (mD < uD) {
                let DD = mD++;
                for (; DD > 0 && cD[DD - 1] < vD;) cD[DD] = cD[DD - 1], aD[DD] = aD[DD - 1], DD--;
                cD[DD] = vD, aD[DD] = kD
              } else if (vD > cD[uD - 1]) {
                let DD = uD - 1;
                for (; DD > 0 && cD[DD - 1] < vD;) cD[DD] = cD[DD - 1], aD[DD] = aD[DD - 1], DD--;
                cD[DD] = vD, aD[DD] = kD
              }
            }
            for (let DD = 0; DD < mD; DD++) SD.push(aD[DD])
          } else
            for (const DD of TD) {
              if (SD.length >= uD) break;
              SD.push(DD)
            }
          for (const DD of CD) TD.delete(DD);
          const jD = SD.length;
          let VD = kD.sentByView.get(aD);
          void 0 === VD && (VD = new Set, kD.sentByView.set(aD, VD));
          for (let aD = 0; aD < jD; aD++) {
            const cD = SD[aD],
              kD = ED[yD](cD);
            if (void 0 === kD) {
              TD.delete(cD);
              continue
            }
            DD._addImmediate(kD);
            const nD = kD[FD];
            if (void 0 !== nD) {
              const ED = kD[vD];
              let aD = DD.changes.get(ED);
              void 0 === aD && (aD = new Map, DD.changes.set(ED, aD));
              const cD = nD.metadata;
              nD.forEachLive((DD => {
                UE.hasUnreliableAtIndex(cD, DD) || aD.set(DD, mD.ADD)
              }))
            }
            TD.delete(cD), VD.add(cD)
          }
        }
      }
      discardChanges() {
        const DD = this.root.changes;
        let ED = DD.next;
        const aD = this.root;
        for (; ED;) {
          const DD = ED.next;
          ED.changeTree.endEncode(), aD.releaseNode(ED), ED = DD
        }
        DD.next = void 0, DD.tail = void 0
      }
      discardUnreliableChanges() {
        const DD = this.root.unreliableChanges;
        let ED = DD.next;
        const aD = this.root;
        for (; ED;) {
          const DD = ED.next;
          ED.changeTree.endEncodeUnreliable(), aD.releaseNode(ED), ED = DD
        }
        DD.next = void 0, DD.tail = void 0
      }
      tryEncodeTypeId(DD, ED, aD, cD) {
        const mD = this.context.getTypeId(ED),
          kD = this.context.getTypeId(aD);
        void 0 !== kD ? mD !== kD && (DD[cD.offset++] = 213, EE.number(DD, kD, cD)) : console.warn(`@colyseus/schema WARNING: Class "${aD.name}" is not registered on TypeRegistry - Please either tag the class with @entity or define a @type() field.`)
      }
      get hasChanges() {
        return void 0 !== this.root.changes.next || this._hasStreamBacklog()
      }
      get _isStreamBroadcastMode() {
        return 0 === this.root.activeViews.size && this.root.streamTrees.size > 0
      }
      _hasStreamBacklog() {
        const DD = this.root;
        if (0 === DD.streamTrees.size) return !1;
        const ED = 0 === DD.activeViews.size;
        for (const aD of DD.streamTrees)
          if (ED ? QE(aD) : HE(aD, DD)) return !0;
        return !1
      }
      get hasUnreliableChanges() {
        return void 0 !== this.root.unreliableChanges.next
      }
    }
    class lc extends Error {
      constructor(DD) {
        super(DD), this.name = "DecodingWarning"
      }
    }
    const hc = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class Yc {
      refs = new Map;
      refCount = {};
      deletedRefs = new Set;
      callbacks = {};
      nextUniqueId = 0;
      getNextUniqueId() {
        return this.nextUniqueId++
      }
      addRef(DD, ED) {
        let aD = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.refs.set(DD, ED), void 0 === ED[vD] ? (hc.value = DD, Object.defineProperty(ED, vD, hc)) : ED[vD] !== DD && (ED[vD] = DD), aD && (this.refCount[DD] = (this.refCount[DD] || 0) + 1), this.deletedRefs.has(DD) && this.deletedRefs.delete(DD)
      }
      removeRef(DD) {
        const ED = this.refCount[DD];
        if (void 0 !== ED)
          if (0 !== ED)(this.refCount[DD] = ED - 1) <= 0 && this.deletedRefs.add(DD);
          else try {
            const ED = this.refs.get(DD);
            throw new lc(`trying to remove refId '${DD}' with 0 refCount (${ED.constructor.name}: ${JSON.stringify(ED)})`)
          } catch (km) {
            console.warn(km)
          } else try {
            throw new lc("trying to remove refId that doesn't exist: " + DD)
          } catch (km) {
            console.warn(km)
          }
      }
      clearRefs() {
        this.refs.clear(), this.deletedRefs.clear(), this.callbacks = {}, this.refCount = {}
      }
      garbageCollectDeletedRefs() {
        this.deletedRefs.forEach((DD => {
          if (this.refCount[DD] > 0) return;
          const ED = this.refs.get(DD),
            aD = ED.constructor[Symbol.metadata];
          if (null != aD)
            for (const cD in aD) {
              const DD = ED[aD[cD].name];
              if ("object" === typeof DD && DD) {
                const ED = DD[vD];
                void 0 === ED || this.deletedRefs.has(ED) || this.removeRef(ED)
              }
            } else "function" === typeof ED[jD] && Array.from(ED.values()).forEach((DD => {
              const ED = DD[vD];
              void 0 === ED || this.deletedRefs.has(ED) || this.removeRef(ED)
            }));
          this.refs.delete(DD), delete this.refCount[DD], delete this.callbacks[DD]
        })), this.deletedRefs.clear()
      }
      addCallback(DD, ED, aD) {
        if (void 0 === DD) {
          const DD = "number" === typeof ED ? mD[ED] : ED;
          throw new Error(`Can't addCallback on '${DD}' (refId is undefined)`)
        }
        return this.callbacks[DD] || (this.callbacks[DD] = {}), this.callbacks[DD][ED] || (this.callbacks[DD][ED] = []), this.callbacks[DD][ED].push(aD), () => this.removeCallback(DD, ED, aD)
      }
      removeCallback(DD, ED, aD) {
        const cD = this.callbacks?.[DD]?.[ED]?.indexOf(aD);
        void 0 !== cD && -1 !== cD && rc(this.callbacks[DD][ED], cD)
      }
    }
    class Uc {
      context;
      state;
      root;
      currentRefId = 0;
      Mq;
      resyncVisited = null;
      resyncDamaged = !1;
      constructor(DD, ED) {
        this.setState(DD), this.context = ED || new xE(DD.constructor)
      }
      setState(DD) {
        this.state = DD, this.root = new Yc, this.root.addRef(0, DD)
      }
      decode(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            offset: 0
          },
          aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.state;
        const mD = void 0 !== this.Mq ? [] : null,
          kD = this.root,
          TD = DD.byteLength;
        let vD = aD.constructor[ID];
        for (this.currentRefId = 0; ED.offset < TD;) {
          if (DD[ED.offset] == cD) {
            ED.offset++, aD[WD]?.();
            const cD = bE.number(DD, ED),
              mD = kD.refs.get(cD);
            mD ? (aD = mD, vD = aD.constructor[ID], this.currentRefId = cD) : (console.error(`"refId" not found: ${cD}`, {
              previousRef: aD,
              previousRefId: this.currentRefId
            }), console.warn("Please report this issue to the developers."), this.skipCurrentStructure(DD, ED, TD));
            continue
          } - 1 !== vD(this, DD, ED, aD, mD) || (console.warn("@colyseus/schema: definition mismatch"), this.skipCurrentStructure(DD, ED, TD))
        }
        return aD[WD]?.(), null !== this.resyncVisited && function(DD, ED) {
          DD.resyncDamaged ? console.warn("@colyseus/schema: resync sweep skipped \u2014 parts of the payload could not be decoded. Stale entries may persist until the next resync.") : xa(DD, DD.state, new Set, ED)
        }(this, mD), null !== mD && this.Mq?.(mD), kD.garbageCollectDeletedRefs(), mD
      }
      decodeResync(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          offset: 0
        };
        this.resyncVisited = new Map, this.resyncDamaged = !1;
        try {
          return this.decode(DD, ED)
        } finally {
          this.resyncVisited = null
        }
      }
      skipCurrentStructure(DD, ED, aD) {
        null !== this.resyncVisited && (this.resyncDamaged = !0);
        const mD = {
          offset: ED.offset
        };
        for (; ED.offset < aD && (DD[ED.offset] !== cD || (mD.offset = ED.offset + 1, !this.root.refs.has(bE.number(DD, mD))));) ED.offset++
      }
      getInstanceType(DD, ED, aD) {
        let cD;
        if (213 === DD[ED.offset]) {
          ED.offset++;
          const aD = bE.number(DD, ED);
          cD = this.context.get(aD)
        }
        return cD || aD
      }
      createInstanceOfType(DD) {
        return DD.initializeForDecoder()
      }
      removeChildRefs(DD, ED) {
        const aD = "string" !== typeof DD[jD],
          cD = DD[vD];
        DD.forEach(((kD, TD) => {
          ED?.push({
            ref: DD,
            refId: cD,
            op: mD.DELETE,
            field: TD,
            value: void 0,
            previousValue: kD
          }), aD && this.root.removeRef(kD[vD])
        }))
      }
    }
    const pc = Gc({
        min: Sc.float64(),
        max: Sc.float64(),
        bits: Sc.uint8(),
        mode: Sc.uint8()
      }, "QuantizedDescriptor"),
      gc = Gc({
        name: Sc.string(),
        type: Sc.string(),
        referencedType: Sc.number(),
        childPrimitive: Sc.string(),
        quantized: Sc.ref(pc).optional()
      }, "ReflectionField"),
      Zc = Gc({
        id: Sc.number(),
        extendsId: Sc.number(),
        fields: Sc.array(gc)
      }, "ReflectionType"),
      Oc = Gc({
        types: Sc.array(Zc),
        rootType: Sc.number()
      }, "Reflection");

    function dc(DD) {
      const ED = DD.root,
        aD = ED.callbacks,
        cD = new WeakMap;
      let kD;

      function TD(DD, aD) {
        let sD = aD.instance?.constructor[Symbol.metadata] || DD,
          ID = aD.instance && "function" === typeof aD.instance.forEach || DD && !Kc.is(DD);
        if (sD && !ID) {
          const DD = function(DD, mD, TD, nD) {
            return nD && void 0 !== aD.instance[mD] && !cD.has(kD) && TD(aD.instance[mD], void 0), ED.addCallback(DD[vD], mD, TD)
          };
          return new Proxy({
            listen: function(ED, mD) {
              let TD = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
              if (aD.instance) return DD(aD.instance, ED, mD, TD);
              {
                let vD = () => {};
                return aD.onInstanceAvailable(((aD, nD) => {
                  vD = DD(aD, ED, mD, TD && nD && !cD.has(kD))
                })), () => vD()
              }
            },
            onChange: function(DD) {
              return ED.addCallback(aD.instance[vD], mD.REPLACE, DD)
            },
            bindTo: function(DD, cD) {
              return cD || (cD = Object.keys(sD).map((DD => sD[DD].name))), ED.addCallback(aD.instance[vD], mD.REPLACE, (() => {
                cD.forEach((ED => DD[ED] = aD.instance[ED]))
              }))
            }
          }, {
            get(DD, ED) {
              const cD = sD[sD[ED]];
              if (cD) {
                const DD = aD.instance?.[ED],
                  mD = cD => {
                    const mD = nD(aD.instance).listen(ED, ((DD, ED) => {
                      cD(DD, !1), mD?.()
                    }), !1);
                    void 0 !== DD?.[vD] && cD(DD, !0)
                  };
                return TD(cD.type, {
                  instance: void 0 !== DD?.[vD] && DD,
                  parentInstance: aD.instance,
                  onInstanceAvailable: mD
                })
              }
              return DD[ED]
            },
            has: (DD, ED) => void 0 !== sD[ED],
            set(DD, ED, aD) {
              throw new Error("not allowed")
            },
            deleteProperty(DD, ED) {
              throw new Error("not allowed")
            }
          })
        } {
          const DD = function(DD, aD, TD) {
              return TD && DD.forEach(((DD, ED) => aD(DD, ED))), ED.addCallback(DD[vD], mD.ADD, ((DD, ED) => {
                cD.set(aD, !0), kD = aD, aD(DD, ED), cD.delete(aD), kD = void 0
              }))
            },
            TD = function(DD, aD) {
              return ED.addCallback(DD[vD], mD.DELETE, aD)
            },
            nD = function(DD, aD) {
              return ED.addCallback(DD[vD], mD.REPLACE, aD)
            };
          return new Proxy({
            iK: function(ED) {
              let mD = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
              if (aD.instance) return DD(aD.instance, ED, mD && !cD.has(kD));
              if (aD.onInstanceAvailable) {
                let TD = () => {};
                return aD.onInstanceAvailable(((aD, vD) => {
                  TD = DD(aD, ED, mD && vD && !cD.has(kD))
                })), () => TD()
              }
            },
            RH: function(DD) {
              if (aD.instance) return TD(aD.instance, DD);
              if (aD.onInstanceAvailable) {
                let ED = () => {};
                return aD.onInstanceAvailable((aD => {
                  ED = TD(aD, DD)
                })), () => ED()
              }
            },
            onChange: function(DD) {
              if (aD.instance) return nD(aD.instance, DD);
              if (aD.onInstanceAvailable) {
                let ED = () => {};
                return aD.onInstanceAvailable((aD => {
                  ED = nD(aD, DD)
                })), () => ED()
              }
            }
          }, {
            get(DD, ED) {
              if (!DD[ED]) throw new Error(`Can't access '${ED}' through callback proxy. access the instance directly.`);
              return DD[ED]
            },
            has: (DD, ED) => void 0 !== DD[ED],
            set(DD, ED, aD) {
              throw new Error("not allowed")
            },
            deleteProperty(DD, ED) {
              throw new Error("not allowed")
            }
          })
        }
      }

      function nD(DD) {
        return TD(void 0, {
          instance: DD
        })
      }
      return DD.Mq = function(DD) {
        const ED = new Set;
        for (let cD = 0, kD = DD.length; cD < kD; cD++) {
          const kD = DD[cD],
            TD = kD.refId,
            nD = kD.ref,
            sD = aD[TD];
          if (sD) {
            if ((kD.op & mD.DELETE) === mD.DELETE && Kc.isSchema(kD.previousValue)) {
              const DD = aD[kD.previousValue[vD]]?.[mD.DELETE];
              for (let ED = DD?.length - 1; ED >= 0; ED--) DD[ED]()
            }
            if (Kc.isSchema(nD)) {
              if (!ED.has(TD)) {
                const DD = sD?.[mD.REPLACE];
                for (let ED = DD?.length - 1; ED >= 0; ED--) DD[ED]()
              }
              if (sD.hasOwnProperty(kD.field)) {
                const DD = sD[kD.field];
                for (let ED = DD?.length - 1; ED >= 0; ED--) DD[ED](kD.value, kD.previousValue)
              }
            } else {
              if ((kD.op & mD.DELETE) === mD.DELETE) {
                if (void 0 !== kD.previousValue) {
                  const DD = sD[mD.DELETE];
                  for (let ED = DD?.length - 1; ED >= 0; ED--) DD[ED](kD.previousValue, kD.dynamicIndex ?? kD.field)
                }
                if ((kD.op & mD.ADD) === mD.ADD) {
                  const DD = sD[mD.ADD];
                  for (let ED = DD?.length - 1; ED >= 0; ED--) DD[ED](kD.value, kD.dynamicIndex ?? kD.field)
                }
              } else if ((kD.op & mD.ADD) === mD.ADD && kD.previousValue !== kD.value) {
                const DD = sD[mD.ADD];
                for (let ED = DD?.length - 1; ED >= 0; ED--) DD[ED](kD.value, kD.dynamicIndex ?? kD.field)
              }
              if (kD.value !== kD.previousValue && (void 0 !== kD.value || void 0 !== kD.previousValue)) {
                const DD = sD[mD.REPLACE];
                for (let ED = DD?.length - 1; ED >= 0; ED--) DD[ED](kD.value, kD.dynamicIndex ?? kD.field)
              }
            }
            ED.add(TD)
          }
        }
      }, nD
    }

    function Dm(DD, ED) {
      DD.Mq = ED
    }
    Oc.encode = function(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        offset: 0
      };
      const aD = DD.context,
        cD = new Oc,
        mD = new fc(cD),
        kD = aD.schemas.get(DD.state.constructor);
      kD > 0 && (cD.rootType = kD);
      const TD = new Set,
        vD = {},
        nD = DD => {
          if (void 0 === DD.extendsId || TD.has(DD.extendsId)) {
            TD.add(DD.id), cD.types.push(DD);
            const ED = vD[DD.id];
            void 0 !== ED && (delete vD[DD.id], ED.forEach((DD => nD(DD))))
          } else void 0 === vD[DD.extendsId] && (vD[DD.extendsId] = []), vD[DD.extendsId].push(DD)
        };
      aD.schemas.forEach(((DD, ED) => {
        const cD = new Zc;
        cD.id = Number(DD);
        const mD = Object.getPrototypeOf(ED);
        mD !== Kc && (cD.extendsId = aD.schemas.get(mD));
        const kD = ED[Symbol.metadata];
        if (kD !== mD[Symbol.metadata]) {
          const DD = kD[GD] ?? -1;
          for (let ED = 0; ED <= DD; ED++) {
            const DD = kD[ED];
            if (void 0 === DD) continue;
            const mD = DD.name;
            if (!Object.prototype.hasOwnProperty.call(kD, mD)) continue;
            const TD = new gc;
            let vD;
            if (TD.name = mD, "string" === typeof DD.type) vD = DD.type;
            else if (RE(DD.type)) {
              const ED = DD.type.quantized;
              vD = "quantized";
              const aD = new pc;
              aD.min = ED.min, aD.max = ED.max, aD.bits = ED.bits, aD.mode = ED.wrap ? 1 : 0, TD.quantized = aD
            } else {
              let ED;
              Kc.is(DD.type) ? (vD = "ref", ED = DD.type) : (vD = Object.keys(DD.type)[0], "string" === typeof DD.type[vD] ? TD.childPrimitive = DD.type[vD] : ED = DD.type[vD]), TD.referencedType = ED ? aD.getTypeId(ED) : -1
            }
            TD.type = vD, cD.fields.push(TD)
          }
        }
        nD(cD)
      }));
      for (const sD in vD) vD[sD].forEach((DD => cD.types.push(DD)));
      return mD.encodeAll(ED).slice(0, ED.offset)
    }, Oc.decode = function(DD, ED) {
      const aD = new Oc;
      new Uc(aD).decode(DD, ED);
      const cD = new xE;
      aD.types.forEach((DD => {
        const ED = cD.get(DD.extendsId) ?? Kc,
          aD = class extends ED {};
        xE.register(aD), cD.add(aD, DD.id)
      }), {});
      aD.types.forEach((DD => {
        const ED = cD.get(DD.id),
          mD = UE.initialize(ED),
          kD = [];
        let TD = DD;
        do {
          kD.push(TD), TD = aD.types.find((DD => DD.id === TD.extendsId))
        } while (TD);
        let vD = 0;
        kD.reverse().forEach((DD => {
          ((DD, ED, aD) => {
            ED.fields.forEach(((ED, mD) => {
              const kD = aD + mD;
              if (void 0 !== ED.quantized) {
                const aD = ED.quantized;
                UE.addField(DD, kD, ED.name, {
                  quantized: JE({
                    min: aD.min,
                    max: aD.max,
                    bits: aD.bits,
                    mode: 1 === aD.mode ? "wrap" : "clamp"
                  })
                })
              } else if (void 0 !== ED.referencedType) {
                const aD = ED.type,
                  mD = cD.get(ED.referencedType) ?? ED.childPrimitive;
                "ref" === aD ? UE.addField(DD, kD, ED.name, mD) : UE.addField(DD, kD, ED.name, {
                  [aD]: mD
                })
              } else UE.addField(DD, kD, ED.name, ED.type)
            }))
          })(mD, DD, vD), vD += DD.fields.length
        }))
      }));
      const mD = new(cD.get(aD.rootType || 0));
      return new Uc(mD, cD)
    }, Oc.makeEncodable = function(DD) {
      const ED = DD[Symbol.metadata];
      if (!ED) return DD;
      const aD = ED[GD];
      if (void 0 === aD) return DD;
      for (let cD = 0; cD <= aD; cD++) {
        const aD = ED[cD];
        aD && UE.defineField(DD, ED, cD, aD.name, aD.type)
      }
      return Object.prototype.hasOwnProperty.call(DD, PD) && delete DD[PD], DD
    };
    class Em {
      Ty;
      uniqueRefIds = new Set;
      isTriggering = !1;
      constructor(DD) {
        this.Ty = DD, this.Ty.Mq = this.Mq.bind(this)
      }
      get callbacks() {
        return this.Ty.root.callbacks
      }
      get state() {
        return this.Ty.state
      }
      addCallback(DD, ED, aD) {
        return this.Ty.root.addCallback(DD, ED, aD)
      }
      addCallbackOrWaitCollectionAvailable(DD, ED, aD, cD) {
        let kD = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          TD = () => {};
        const nD = () => TD(),
          sD = DD[ED];
        if (sD && void 0 !== sD[vD]) return kD = kD && !1 === this.isTriggering, aD === mD.ADD && kD && sD.forEach(((DD, ED) => {
          cD(DD, ED)
        })), this.addCallback(sD[vD], aD, cD);
        {
          let mD;
          return mD = this.addCallback(DD[vD], ED, ((DD, ED) => {
            null !== DD && void 0 !== DD && (mD(), TD = this.addCallback(DD[vD], aD, cD))
          })), TD = mD, nD
        }
      }
      listen() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.listenInstance(this.state, arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2]) : this.listenInstance(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2], arguments.length <= 3 ? void 0 : arguments[3])
      }
      listenInstance(DD, ED, aD) {
        let cD = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        cD = cD && !1 === this.isTriggering;
        const mD = DD[ED];
        return cD && null !== mD && void 0 !== mD && aD(mD, void 0), this.addCallback(DD[vD], ED, aD)
      }
      onChange() {
        if (2 === arguments.length && "string" !== typeof(arguments.length <= 0 ? void 0 : arguments[0])) {
          const DD = arguments.length <= 0 ? void 0 : arguments[0],
            ED = arguments.length <= 1 ? void 0 : arguments[1];
          return this.addCallback(DD[vD], mD.REPLACE, ED)
        }
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], mD.REPLACE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], mD.REPLACE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      iK() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], mD.ADD, arguments.length <= 1 ? void 0 : arguments[1], !1 !== (arguments.length <= 2 ? void 0 : arguments[2])) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], mD.ADD, arguments.length <= 2 ? void 0 : arguments[2], !1 !== (arguments.length <= 3 ? void 0 : arguments[3]))
      }
      RH() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], mD.DELETE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], mD.DELETE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      bindTo(DD, ED, aD) {
        let cD = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const kD = DD.constructor[Symbol.metadata];
        aD || (aD = Object.keys(kD).filter((DD => !isNaN(Number(DD)))).map((DD => kD[DD].name)));
        const TD = () => {
          for (const cD of aD) {
            const aD = DD[cD];
            void 0 !== aD && (ED[cD] = aD)
          }
        };
        return cD && TD(), this.addCallback(DD[vD], mD.REPLACE, TD)
      }
      Mq(DD) {
        this.uniqueRefIds.clear(), this.isTriggering = !0;
        for (let ED = 0, aD = DD.length; ED < aD; ED++) {
          const aD = DD[ED],
            cD = aD.refId,
            kD = aD.ref,
            TD = this.callbacks[cD];
          if (TD) {
            if ((aD.op & mD.DELETE) === mD.DELETE && Kc.isSchema(aD.previousValue)) {
              const DD = aD.previousValue[vD],
                ED = this.callbacks[DD]?.[mD.DELETE];
              if (ED)
                for (let aD = ED.length - 1; aD >= 0; aD--) try {
                  ED[aD]()
                } catch (km) {
                  console.error(km)
                }
            }
            if (Kc.isSchema(kD)) {
              if (!this.uniqueRefIds.has(cD)) {
                const DD = TD[mD.REPLACE];
                if (DD)
                  for (let ED = DD.length - 1; ED >= 0; ED--) try {
                    DD[ED]()
                  } catch (km) {
                    console.error(km)
                  }
              }
              const DD = TD[aD.field];
              if (DD)
                for (let ED = DD.length - 1; ED >= 0; ED--) try {
                  DD[ED](aD.value, aD.previousValue)
                } catch (km) {
                  console.error(km)
                }
            } else {
              const DD = aD.dynamicIndex ?? aD.field;
              if ((aD.op & mD.DELETE) === mD.DELETE) {
                if (void 0 !== aD.previousValue) {
                  const ED = TD[mD.DELETE];
                  if (ED)
                    for (let cD = ED.length - 1; cD >= 0; cD--) try {
                      ED[cD](aD.previousValue, DD)
                    } catch (km) {
                      console.error(km)
                    }
                }
                if ((aD.op & mD.ADD) === mD.ADD) {
                  const ED = TD[mD.ADD];
                  if (ED)
                    for (let cD = ED.length - 1; cD >= 0; cD--) try {
                      ED[cD](aD.value, DD)
                    } catch (km) {
                      console.error(km)
                    }
                }
              } else if ((aD.op & mD.ADD) === mD.ADD && aD.previousValue !== aD.value) {
                const ED = TD[mD.ADD];
                if (ED)
                  for (let cD = ED.length - 1; cD >= 0; cD--) try {
                    ED[cD](aD.value, DD)
                  } catch (km) {
                    console.error(km)
                  }
              }
              if (aD.value !== aD.previousValue) {
                const ED = TD[mD.REPLACE];
                if (ED)
                  for (let cD = ED.length - 1; cD >= 0; cD--) try {
                    ED[cD](DD, aD.value)
                  } catch (km) {
                    console.error(km)
                  }
              }
            }
            this.uniqueRefIds.add(cD)
          }
        }
        this.isTriggering = !1
      }
    }
    const am = {
      get(DD) {
        if (DD instanceof Uc) return new Em(DD);
        if ("Ty" in DD.jV) return new Em(DD.jV.Ty);
        throw new Error("Invalid room or decoder")
      },
      getLegacy(DD) {
        if (DD instanceof Uc) return dc(DD);
        if ("Ty" in DD.jV) return dc(DD.jV.Ty);
        throw new Error("Invalid room or decoder")
      },
      getRawChanges: (DD, ED) => Dm(DD, ED)
    };
    class cm {
      _free = [];
      _factory;
      _maxSize;
      constructor(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._factory = DD, this._maxSize = ED.maxSize ?? 1 / 0;
        const aD = ED.preallocate ?? 0;
        for (let cD = 0; cD < aD; cD++) this._free.push(DD())
      }
      acquire() {
        return this._free.length > 0 ? this._free.pop() : this._factory()
      }
      release(DD) {
        Kc.reset(DD), this._free.length < this._maxSize && this._free.push(DD)
      }
      get size() {
        return this._free.length
      }
    }

    function mm(DD) {
      return new cm((() => new DD), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
    }
    ME("map", {
      constructor: mc
    }), ME("array", {
      constructor: ac
    }), ME("set", {
      constructor: Tc
    }), ME("collection", {
      constructor: kc
    })
  },
  14120: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      __addDisposableResource: () => RD,
      __assign: () => kD,
      __asyncDelegator: () => ND,
      __asyncGenerator: () => PD,
      __asyncValues: () => GD,
      __await: () => AD,
      __awaiter: () => CD,
      __classPrivateFieldGet: () => qD,
      __classPrivateFieldIn: () => JD,
      __classPrivateFieldSet: () => BD,
      __createBinding: () => jD,
      __decorate: () => vD,
      __disposeResources: () => oD,
      __esDecorate: () => sD,
      __exportStar: () => VD,
      __extends: () => mD,
      __generator: () => FD,
      __importDefault: () => rD,
      __importStar: () => QD,
      __makeTemplateObject: () => tD,
      __metadata: () => SD,
      __param: () => nD,
      __propKey: () => uD,
      __read: () => bD,
      __rest: () => TD,
      __rewriteRelativeImportExtension: () => LD,
      __runInitializers: () => ID,
      __setFunctionName: () => yD,
      __spread: () => WD,
      __spreadArray: () => MD,
      __spreadArrays: () => wD,
      __values: () => eD,
      default: () => xD
    });
    var cD = function(DD, ED) {
      return cD = Object.setPrototypeOf || {
        __proto__: []
      }
      instanceof Array && function(DD, ED) {
        DD.__proto__ = ED
      } || function(DD, ED) {
        for (var aD in ED) Object.prototype.hasOwnProperty.call(ED, aD) && (DD[aD] = ED[aD])
      }, cD(DD, ED)
    };

    function mD(DD, ED) {
      if ("function" !== typeof ED && null !== ED) throw new TypeError("Class extends value " + String(ED) + " is not a constructor or null");

      function aD() {
        this.constructor = DD
      }
      cD(DD, ED), DD.prototype = null === ED ? Object.create(ED) : (aD.prototype = ED.prototype, new aD)
    }
    var kD = function() {
      return kD = Object.assign || function(DD) {
        for (var ED, aD = 1, cD = arguments.length; aD < cD; aD++)
          for (var mD in ED = arguments[aD]) Object.prototype.hasOwnProperty.call(ED, mD) && (DD[mD] = ED[mD]);
        return DD
      }, kD.apply(this, arguments)
    };

    function TD(DD, ED) {
      var aD = {};
      for (var cD in DD) Object.prototype.hasOwnProperty.call(DD, cD) && ED.indexOf(cD) < 0 && (aD[cD] = DD[cD]);
      if (null != DD && "function" === typeof Object.getOwnPropertySymbols) {
        var mD = 0;
        for (cD = Object.getOwnPropertySymbols(DD); mD < cD.length; mD++) ED.indexOf(cD[mD]) < 0 && Object.prototype.propertyIsEnumerable.call(DD, cD[mD]) && (aD[cD[mD]] = DD[cD[mD]])
      }
      return aD
    }

    function vD(DD, ED, aD, cD) {
      var mD, kD = arguments.length,
        TD = kD < 3 ? ED : null === cD ? cD = Object.getOwnPropertyDescriptor(ED, aD) : cD;
      if ("object" === typeof Reflect && "function" === typeof Reflect.decorate) TD = Reflect.decorate(DD, ED, aD, cD);
      else
        for (var vD = DD.length - 1; vD >= 0; vD--)(mD = DD[vD]) && (TD = (kD < 3 ? mD(TD) : kD > 3 ? mD(ED, aD, TD) : mD(ED, aD)) || TD);
      return kD > 3 && TD && Object.defineProperty(ED, aD, TD), TD
    }

    function nD(DD, ED) {
      return function(aD, cD) {
        ED(aD, cD, DD)
      }
    }

    function sD(DD, ED, aD, cD, mD, kD) {
      function TD(DD) {
        if (void 0 !== DD && "function" !== typeof DD) throw new TypeError("Function expected");
        return DD
      }
      for (var vD, nD = cD.kind, sD = "getter" === nD ? "get" : "setter" === nD ? "set" : "value", ID = !ED && DD ? cD.static ? DD : DD.prototype : null, uD = ED || (ID ? Object.getOwnPropertyDescriptor(ID, cD.name) : {}), yD = !1, SD = aD.length - 1; SD >= 0; SD--) {
        var CD = {};
        for (var FD in cD) CD[FD] = "access" === FD ? {} : cD[FD];
        for (var FD in cD.access) CD.access[FD] = cD.access[FD];
        CD.addInitializer = function(DD) {
          if (yD) throw new TypeError("Cannot add initializers after decoration has completed");
          kD.push(TD(DD || null))
        };
        var jD = (0, aD[SD])("accessor" === nD ? {
          get: uD.get,
          set: uD.set
        } : uD[sD], CD);
        if ("accessor" === nD) {
          if (void 0 === jD) continue;
          if (null === jD || "object" !== typeof jD) throw new TypeError("Object expected");
          (vD = TD(jD.get)) && (uD.get = vD), (vD = TD(jD.set)) && (uD.set = vD), (vD = TD(jD.init)) && mD.unshift(vD)
        } else(vD = TD(jD)) && ("field" === nD ? mD.unshift(vD) : uD[sD] = vD)
      }
      ID && Object.defineProperty(ID, cD.name, uD), yD = !0
    }

    function ID(DD, ED, aD) {
      for (var cD = arguments.length > 2, mD = 0; mD < ED.length; mD++) aD = cD ? ED[mD].call(DD, aD) : ED[mD].call(DD);
      return cD ? aD : void 0
    }

    function uD(DD) {
      return "symbol" === typeof DD ? DD : "".concat(DD)
    }

    function yD(DD, ED, aD) {
      return "symbol" === typeof ED && (ED = ED.description ? "[".concat(ED.description, "]") : ""), Object.defineProperty(DD, "name", {
        configurable: !0,
        value: aD ? "".concat(aD, " ", ED) : ED
      })
    }

    function SD(DD, ED) {
      if ("object" === typeof Reflect && "function" === typeof Reflect.metadata) return Reflect.metadata(DD, ED)
    }

    function CD(DD, ED, aD, cD) {
      return new(aD || (aD = Promise))((function(mD, kD) {
        function TD(DD) {
          try {
            nD(cD.next(DD))
          } catch (ED) {
            kD(ED)
          }
        }

        function vD(DD) {
          try {
            nD(cD.throw(DD))
          } catch (ED) {
            kD(ED)
          }
        }

        function nD(DD) {
          var ED;
          DD.done ? mD(DD.value) : (ED = DD.value, ED instanceof aD ? ED : new aD((function(DD) {
            DD(ED)
          }))).then(TD, vD)
        }
        nD((cD = cD.apply(DD, ED || [])).next())
      }))
    }

    function FD(DD, ED) {
      var aD, cD, mD, kD = {
          label: 0,
          sent: function() {
            if (1 & mD[0]) throw mD[1];
            return mD[1]
          },
          trys: [],
          ops: []
        },
        TD = Object.create(("function" === typeof Iterator ? Iterator : Object).prototype);
      return TD.next = vD(0), TD.throw = vD(1), TD.return = vD(2), "function" === typeof Symbol && (TD[Symbol.iterator] = function() {
        return this
      }), TD;

      function vD(vD) {
        return function(nD) {
          return function(vD) {
            if (aD) throw new TypeError("Generator is already executing.");
            for (; TD && (TD = 0, vD[0] && (kD = 0)), kD;) try {
              if (aD = 1, cD && (mD = 2 & vD[0] ? cD.return : vD[0] ? cD.throw || ((mD = cD.return) && mD.call(cD), 0) : cD.next) && !(mD = mD.call(cD, vD[1])).done) return mD;
              switch (cD = 0, mD && (vD = [2 & vD[0], mD.value]), vD[0]) {
                case 0:
                case 1:
                  mD = vD;
                  break;
                case 4:
                  return kD.label++, {
                    value: vD[1],
                    done: !1
                  };
                case 5:
                  kD.label++, cD = vD[1], vD = [0];
                  continue;
                case 7:
                  vD = kD.ops.pop(), kD.trys.pop();
                  continue;
                default:
                  if (!(mD = (mD = kD.trys).length > 0 && mD[mD.length - 1]) && (6 === vD[0] || 2 === vD[0])) {
                    kD = 0;
                    continue
                  }
                  if (3 === vD[0] && (!mD || vD[1] > mD[0] && vD[1] < mD[3])) {
                    kD.label = vD[1];
                    break
                  }
                  if (6 === vD[0] && kD.label < mD[1]) {
                    kD.label = mD[1], mD = vD;
                    break
                  }
                  if (mD && kD.label < mD[2]) {
                    kD.label = mD[2], kD.ops.push(vD);
                    break
                  }
                  mD[2] && kD.ops.pop(), kD.trys.pop();
                  continue
              }
              vD = ED.call(DD, kD)
            } catch (nD) {
              vD = [6, nD], cD = 0
            } finally {
              aD = mD = 0
            }
            if (5 & vD[0]) throw vD[1];
            return {
              value: vD[0] ? vD[1] : void 0,
              done: !0
            }
          }([vD, nD])
        }
      }
    }
    var jD = Object.create ? function(DD, ED, aD, cD) {
      void 0 === cD && (cD = aD);
      var mD = Object.getOwnPropertyDescriptor(ED, aD);
      mD && !("get" in mD ? !ED.__esModule : mD.writable || mD.configurable) || (mD = {
        enumerable: !0,
        get: function() {
          return ED[aD]
        }
      }), Object.defineProperty(DD, cD, mD)
    } : function(DD, ED, aD, cD) {
      void 0 === cD && (cD = aD), DD[cD] = ED[aD]
    };

    function VD(DD, ED) {
      for (var aD in DD) "default" === aD || Object.prototype.hasOwnProperty.call(ED, aD) || jD(ED, DD, aD)
    }

    function eD(DD) {
      var ED = "function" === typeof Symbol && Symbol.iterator,
        aD = ED && DD[ED],
        cD = 0;
      if (aD) return aD.call(DD);
      if (DD && "number" === typeof DD.length) return {
        next: function() {
          return DD && cD >= DD.length && (DD = void 0), {
            value: DD && DD[cD++],
            done: !DD
          }
        }
      };
      throw new TypeError(ED ? "Object is not iterable." : "Symbol.iterator is not defined.")
    }

    function bD(DD, ED) {
      var aD = "function" === typeof Symbol && DD[Symbol.iterator];
      if (!aD) return DD;
      var cD, mD, kD = aD.call(DD),
        TD = [];
      try {
        for (;
          (void 0 === ED || ED-- > 0) && !(cD = kD.next()).done;) TD.push(cD.value)
      } catch (vD) {
        mD = {
          error: vD
        }
      } finally {
        try {
          cD && !cD.done && (aD = kD.return) && aD.call(kD)
        } finally {
          if (mD) throw mD.error
        }
      }
      return TD
    }

    function WD() {
      for (var DD = [], ED = 0; ED < arguments.length; ED++) DD = DD.concat(bD(arguments[ED]));
      return DD
    }

    function wD() {
      for (var DD = 0, ED = 0, aD = arguments.length; ED < aD; ED++) DD += arguments[ED].length;
      var cD = Array(DD),
        mD = 0;
      for (ED = 0; ED < aD; ED++)
        for (var kD = arguments[ED], TD = 0, vD = kD.length; TD < vD; TD++, mD++) cD[mD] = kD[TD];
      return cD
    }

    function MD(DD, ED, aD) {
      if (aD || 2 === arguments.length)
        for (var cD, mD = 0, kD = ED.length; mD < kD; mD++) !cD && mD in ED || (cD || (cD = Array.prototype.slice.call(ED, 0, mD)), cD[mD] = ED[mD]);
      return DD.concat(cD || Array.prototype.slice.call(ED))
    }

    function AD(DD) {
      return this instanceof AD ? (this.v = DD, this) : new AD(DD)
    }

    function PD(DD, ED, aD) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var cD, mD = aD.apply(DD, ED || []),
        kD = [];
      return cD = Object.create(("function" === typeof AsyncIterator ? AsyncIterator : Object).prototype), TD("next"), TD("throw"), TD("return", (function(DD) {
        return function(ED) {
          return Promise.resolve(ED).then(DD, sD)
        }
      })), cD[Symbol.asyncIterator] = function() {
        return this
      }, cD;

      function TD(DD, ED) {
        mD[DD] && (cD[DD] = function(ED) {
          return new Promise((function(aD, cD) {
            kD.push([DD, ED, aD, cD]) > 1 || vD(DD, ED)
          }))
        }, ED && (cD[DD] = ED(cD[DD])))
      }

      function vD(DD, ED) {
        try {
          (aD = mD[DD](ED)).value instanceof AD ? Promise.resolve(aD.value.v).then(nD, sD) : ID(kD[0][2], aD)
        } catch (cD) {
          ID(kD[0][3], cD)
        }
        var aD
      }

      function nD(DD) {
        vD("next", DD)
      }

      function sD(DD) {
        vD("throw", DD)
      }

      function ID(DD, ED) {
        DD(ED), kD.shift(), kD.length && vD(kD[0][0], kD[0][1])
      }
    }

    function ND(DD) {
      var ED, aD;
      return ED = {}, cD("next"), cD("throw", (function(DD) {
        throw DD
      })), cD("return"), ED[Symbol.iterator] = function() {
        return this
      }, ED;

      function cD(cD, mD) {
        ED[cD] = DD[cD] ? function(ED) {
          return (aD = !aD) ? {
            value: AD(DD[cD](ED)),
            done: !1
          } : mD ? mD(ED) : ED
        } : mD
      }
    }

    function GD(DD) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var ED, aD = DD[Symbol.asyncIterator];
      return aD ? aD.call(DD) : (DD = eD(DD), ED = {}, cD("next"), cD("throw"), cD("return"), ED[Symbol.asyncIterator] = function() {
        return this
      }, ED);

      function cD(aD) {
        ED[aD] = DD[aD] && function(ED) {
          return new Promise((function(cD, mD) {
            (function(DD, ED, aD, cD) {
              Promise.resolve(cD).then((function(ED) {
                DD({
                  value: ED,
                  done: aD
                })
              }), ED)
            })(cD, mD, (ED = DD[aD](ED)).done, ED.value)
          }))
        }
      }
    }

    function tD(DD, ED) {
      return Object.defineProperty ? Object.defineProperty(DD, "raw", {
        value: ED
      }) : DD.raw = ED, DD
    }
    var KD = Object.create ? function(DD, ED) {
        Object.defineProperty(DD, "default", {
          enumerable: !0,
          value: ED
        })
      } : function(DD, ED) {
        DD.default = ED
      },
      HD = function(DD) {
        return HD = Object.getOwnPropertyNames || function(DD) {
          var ED = [];
          for (var aD in DD) Object.prototype.hasOwnProperty.call(DD, aD) && (ED[ED.length] = aD);
          return ED
        }, HD(DD)
      };

    function QD(DD) {
      if (DD && DD.__esModule) return DD;
      var ED = {};
      if (null != DD)
        for (var aD = HD(DD), cD = 0; cD < aD.length; cD++) "default" !== aD[cD] && jD(ED, DD, aD[cD]);
      return KD(ED, DD), ED
    }

    function rD(DD) {
      return DD && DD.__esModule ? DD : {
        default: DD
      }
    }

    function qD(DD, ED, aD, cD) {
      if ("a" === aD && !cD) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof ED ? DD !== ED || !cD : !ED.has(DD)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === aD ? cD : "a" === aD ? cD.call(DD) : cD ? cD.value : ED.get(DD)
    }

    function BD(DD, ED, aD, cD, mD) {
      if ("m" === cD) throw new TypeError("Private method is not writable");
      if ("a" === cD && !mD) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof ED ? DD !== ED || !mD : !ED.has(DD)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === cD ? mD.call(DD, aD) : mD ? mD.value = aD : ED.set(DD, aD), aD
    }

    function JD(DD, ED) {
      if (null === ED || "object" !== typeof ED && "function" !== typeof ED) throw new TypeError("Cannot use 'in' operator on non-object");
      return "function" === typeof DD ? ED === DD : DD.has(ED)
    }

    function RD(DD, ED, aD) {
      if (null !== ED && void 0 !== ED) {
        if ("object" !== typeof ED && "function" !== typeof ED) throw new TypeError("Object expected.");
        var cD, mD;
        if (aD) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          cD = ED[Symbol.asyncDispose]
        }
        if (void 0 === cD) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          cD = ED[Symbol.dispose], aD && (mD = cD)
        }
        if ("function" !== typeof cD) throw new TypeError("Object not disposable.");
        mD && (cD = function() {
          try {
            mD.call(this)
          } catch (DD) {
            return Promise.reject(DD)
          }
        }), DD.stack.push({
          value: ED,
          dispose: cD,
          async: aD
        })
      } else aD && DD.stack.push({
        async: !0
      });
      return ED
    }
    var XD = "function" === typeof SuppressedError ? SuppressedError : function(DD, ED, aD) {
      var cD = new Error(aD);
      return cD.name = "SuppressedError", cD.error = DD, cD.suppressed = ED, cD
    };

    function oD(DD) {
      function ED(ED) {
        DD.error = DD.hasError ? new XD(ED, DD.error, "An error was suppressed during disposal.") : ED, DD.hasError = !0
      }
      var aD, cD = 0;
      return function mD() {
        for (; aD = DD.stack.pop();) try {
          if (!aD.async && 1 === cD) return cD = 0, DD.stack.push(aD), Promise.resolve().then(mD);
          if (aD.dispose) {
            var kD = aD.dispose.call(aD.value);
            if (aD.async) return cD |= 2, Promise.resolve(kD).then(mD, (function(DD) {
              return ED(DD), mD()
            }))
          } else cD |= 1
        } catch (TD) {
          ED(TD)
        }
        if (1 === cD) return DD.hasError ? Promise.reject(DD.error) : Promise.resolve();
        if (DD.hasError) throw DD.error
      }()
    }

    function LD(DD, ED) {
      return "string" === typeof DD && /^\.\.?\//.test(DD) ? DD.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, (function(DD, aD, cD, mD, kD) {
        return aD ? ED ? ".jsx" : ".js" : !cD || mD && kD ? cD + mD + "." + kD.toLowerCase() + "js" : DD
      })) : DD
    }
    const xD = {
      __extends: mD,
      __assign: kD,
      __rest: TD,
      __decorate: vD,
      __param: nD,
      __esDecorate: sD,
      __runInitializers: ID,
      __propKey: uD,
      __setFunctionName: yD,
      __metadata: SD,
      __awaiter: CD,
      __generator: FD,
      __createBinding: jD,
      __exportStar: VD,
      __values: eD,
      __read: bD,
      __spread: WD,
      __spreadArrays: wD,
      __spreadArray: MD,
      __await: AD,
      __asyncGenerator: PD,
      __asyncDelegator: ND,
      __asyncValues: GD,
      __makeTemplateObject: tD,
      __importStar: QD,
      __importDefault: rD,
      __classPrivateFieldGet: qD,
      __classPrivateFieldSet: BD,
      __classPrivateFieldIn: JD,
      __addDisposableResource: RD,
      __disposeResources: oD,
      __rewriteRelativeImportExtension: LD
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);