/*! For license information please see vulf6.340.661ad5b7.chunk.js.LICENSE.txt */
export const id = 340;
export const ids = [340];
export const modules = {
  44420: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      $: () => WZ,
      A: () => kZ,
      B: () => dZ,
      F: () => SZ,
      I: () => XZ,
      M: () => IZ,
      P: () => gZ,
      R: () => CZ,
      U: () => VZ,
      X: () => vZ,
      Z: () => qZ,
      d: () => KZ,
      db: () => hZ,
      fb: () => oZ,
      gb: () => uZ,
      h: () => bZ,
      jb: () => zZ,
      k: () => cZ,
      lb: () => MZ,
      o: () => JZ,
      pb: () => eZ,
      rb: () => nZ,
      s: () => yZ,
      w: () => pZ
    });
    const aZ = function(ZZ) {
        const fZ = [];
        let QZ = 0;
        for (let aZ = 0; aZ < ZZ.length; aZ++) {
          let sZ = ZZ.charCodeAt(aZ);
          sZ < 128 ? fZ[QZ++] = sZ : sZ < 2048 ? (fZ[QZ++] = sZ >> 6 | 192, fZ[QZ++] = 63 & sZ | 128) : 55296 === (64512 & sZ) && aZ + 1 < ZZ.length && 56320 === (64512 & ZZ.charCodeAt(aZ + 1)) ? (sZ = 65536 + ((1023 & sZ) << 10) + (1023 & ZZ.charCodeAt(++aZ)), fZ[QZ++] = sZ >> 18 | 240, fZ[QZ++] = sZ >> 12 & 63 | 128, fZ[QZ++] = sZ >> 6 & 63 | 128, fZ[QZ++] = 63 & sZ | 128) : (fZ[QZ++] = sZ >> 12 | 224, fZ[QZ++] = sZ >> 6 & 63 | 128, fZ[QZ++] = 63 & sZ | 128)
        }
        return fZ
      },
      sZ = {
        byteToCharMap_: null,
        charToByteMap_: null,
        byteToCharMapWebSafe_: null,
        charToByteMapWebSafe_: null,
        ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
        get ENCODED_VALS() {
          return this.ENCODED_VALS_BASE + "+/="
        },
        get ENCODED_VALS_WEBSAFE() {
          return this.ENCODED_VALS_BASE + "-_."
        },
        HAS_NATIVE_SUPPORT: "function" === typeof atob,
        encodeByteArray(ZZ, fZ) {
          if (!Array.isArray(ZZ)) throw Error("encodeByteArray takes an array as a parameter");
          this.init_();
          const QZ = fZ ? this.byteToCharMapWebSafe_ : this.byteToCharMap_,
            aZ = [];
          for (let sZ = 0; sZ < ZZ.length; sZ += 3) {
            const fZ = ZZ[sZ],
              GZ = sZ + 1 < ZZ.length,
              pZ = GZ ? ZZ[sZ + 1] : 0,
              yZ = sZ + 2 < ZZ.length,
              rZ = yZ ? ZZ[sZ + 2] : 0,
              NZ = fZ >> 2,
              gZ = (3 & fZ) << 4 | pZ >> 4;
            let IZ = (15 & pZ) << 2 | rZ >> 6,
              CZ = 63 & rZ;
            yZ || (CZ = 64, GZ || (IZ = 64)), aZ.push(QZ[NZ], QZ[gZ], QZ[IZ], QZ[CZ])
          }
          return aZ.join("")
        },
        encodeString(ZZ, fZ) {
          return this.HAS_NATIVE_SUPPORT && !fZ ? btoa(ZZ) : this.encodeByteArray(aZ(ZZ), fZ)
        },
        decodeString(ZZ, fZ) {
          return this.HAS_NATIVE_SUPPORT && !fZ ? atob(ZZ) : function(ZZ) {
            const fZ = [];
            let QZ = 0,
              aZ = 0;
            for (; QZ < ZZ.length;) {
              const sZ = ZZ[QZ++];
              if (sZ < 128) fZ[aZ++] = String.fromCharCode(sZ);
              else if (sZ > 191 && sZ < 224) {
                const GZ = ZZ[QZ++];
                fZ[aZ++] = String.fromCharCode((31 & sZ) << 6 | 63 & GZ)
              } else if (sZ > 239 && sZ < 365) {
                const GZ = ((7 & sZ) << 18 | (63 & ZZ[QZ++]) << 12 | (63 & ZZ[QZ++]) << 6 | 63 & ZZ[QZ++]) - 65536;
                fZ[aZ++] = String.fromCharCode(55296 + (GZ >> 10)), fZ[aZ++] = String.fromCharCode(56320 + (1023 & GZ))
              } else {
                const GZ = ZZ[QZ++],
                  pZ = ZZ[QZ++];
                fZ[aZ++] = String.fromCharCode((15 & sZ) << 12 | (63 & GZ) << 6 | 63 & pZ)
              }
            }
            return fZ.join("")
          }(this.decodeStringToByteArray(ZZ, fZ))
        },
        decodeStringToByteArray(ZZ, fZ) {
          this.init_();
          const QZ = fZ ? this.charToByteMapWebSafe_ : this.charToByteMap_,
            aZ = [];
          for (let sZ = 0; sZ < ZZ.length;) {
            const fZ = QZ[ZZ.charAt(sZ++)],
              pZ = sZ < ZZ.length ? QZ[ZZ.charAt(sZ)] : 0;
            ++sZ;
            const yZ = sZ < ZZ.length ? QZ[ZZ.charAt(sZ)] : 64;
            ++sZ;
            const rZ = sZ < ZZ.length ? QZ[ZZ.charAt(sZ)] : 64;
            if (++sZ, null == fZ || null == pZ || null == yZ || null == rZ) throw new GZ;
            const NZ = fZ << 2 | pZ >> 4;
            if (aZ.push(NZ), 64 !== yZ) {
              const ZZ = pZ << 4 & 240 | yZ >> 2;
              if (aZ.push(ZZ), 64 !== rZ) {
                const ZZ = yZ << 6 & 192 | rZ;
                aZ.push(ZZ)
              }
            }
          }
          return aZ
        },
        init_() {
          if (!this.byteToCharMap_) {
            this.byteToCharMap_ = {}, this.charToByteMap_ = {}, this.byteToCharMapWebSafe_ = {}, this.charToByteMapWebSafe_ = {};
            for (let ZZ = 0; ZZ < this.ENCODED_VALS.length; ZZ++) this.byteToCharMap_[ZZ] = this.ENCODED_VALS.charAt(ZZ), this.charToByteMap_[this.byteToCharMap_[ZZ]] = ZZ, this.byteToCharMapWebSafe_[ZZ] = this.ENCODED_VALS_WEBSAFE.charAt(ZZ), this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[ZZ]] = ZZ, ZZ >= this.ENCODED_VALS_BASE.length && (this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(ZZ)] = ZZ, this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(ZZ)] = ZZ)
          }
        }
      };
    class GZ extends Error {
      constructor() {
        super(...arguments), this.name = "DecodeBase64StringError"
      }
    }
    const pZ = function(ZZ) {
        return function(ZZ) {
          const fZ = aZ(ZZ);
          return sZ.encodeByteArray(fZ, !0)
        }(ZZ).replace(/\./g, "")
      },
      yZ = function(ZZ) {
        try {
          return sZ.decodeString(ZZ, !0)
        } catch (fZ) {
          console.error("base64Decode failed: ", fZ)
        }
        return null
      };
    const rZ = () => function() {
        if ("undefined" !== typeof self) return self;
        if ("undefined" !== typeof window) return window;
        if ("undefined" !== typeof QZ.g) return QZ.g;
        throw new Error("Unable to locate global object.")
      }().__FIREBASE_DEFAULTS__,
      NZ = () => {
        try {
          return rZ() || (() => {
            if ("undefined" === typeof process) return
          })() || (() => {
            if ("undefined" === typeof document) return;
            let ZZ;
            try {
              ZZ = document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)
            } catch (QZ) {
              return
            }
            const fZ = ZZ && yZ(ZZ[1]);
            return fZ && JSON.parse(fZ)
          })()
        } catch (ZZ) {
          return void console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${ZZ}`)
        }
      },
      gZ = ZZ => {
        var fZ, QZ;
        return null === (QZ = null === (fZ = NZ()) || void 0 === fZ ? void 0 : fZ.emulatorHosts) || void 0 === QZ ? void 0 : QZ[ZZ]
      },
      IZ = () => {
        var ZZ;
        return null === (ZZ = NZ()) || void 0 === ZZ ? void 0 : ZZ.config
      },
      CZ = ZZ => {
        var fZ;
        return null === (fZ = NZ()) || void 0 === fZ ? void 0 : fZ[`_${ZZ}`]
      };
    class KZ {
      constructor() {
        this.reject = () => {}, this.resolve = () => {}, this.promise = new Promise(((ZZ, fZ) => {
          this.resolve = ZZ, this.reject = fZ
        }))
      }
      wrapCallback(ZZ) {
        return (fZ, QZ) => {
          fZ ? this.reject(fZ) : this.resolve(QZ), "function" === typeof ZZ && (this.promise.catch((() => {})), 1 === ZZ.length ? ZZ(fZ) : ZZ(fZ, QZ))
        }
      }
    }

    function vZ() {
      return "undefined" !== typeof navigator && "string" === typeof navigator.userAgent ? navigator.userAgent : ""
    }

    function uZ() {
      return "undefined" !== typeof window && !!(window.cordova || window.phonegap || window.PhoneGap) && /ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(vZ())
    }

    function qZ() {
      const ZZ = "object" === typeof chrome ? chrome.runtime : "object" === typeof browser ? browser.runtime : void 0;
      return "object" === typeof ZZ && void 0 !== ZZ.id
    }

    function zZ() {
      return "object" === typeof navigator && "ReactNative" === navigator.product
    }

    function hZ() {
      const ZZ = vZ();
      return ZZ.indexOf("MSIE ") >= 0 || ZZ.indexOf("Trident/") >= 0
    }

    function oZ() {
      try {
        return "object" === typeof indexedDB
      } catch (ZZ) {
        return !1
      }
    }

    function nZ() {
      return new Promise(((ZZ, fZ) => {
        try {
          let QZ = !0;
          const aZ = "validate-browser-context-for-indexeddb-analytics-module",
            sZ = self.indexedDB.open(aZ);
          sZ.onsuccess = () => {
            sZ.result.close(), QZ || self.indexedDB.deleteDatabase(aZ), ZZ(!0)
          }, sZ.onupgradeneeded = () => {
            QZ = !1
          }, sZ.onerror = () => {
            var ZZ;
            fZ((null === (ZZ = sZ.error) || void 0 === ZZ ? void 0 : ZZ.message) || "")
          }
        } catch (QZ) {
          fZ(QZ)
        }
      }))
    }

    function JZ() {
      return !("undefined" === typeof navigator || !navigator.cookieEnabled)
    }
    class cZ extends Error {
      constructor(ZZ, fZ, QZ) {
        super(fZ), this.code = ZZ, this.customData = QZ, this.name = "FirebaseError", Object.setPrototypeOf(this, cZ.prototype), Error.captureStackTrace && Error.captureStackTrace(this, bZ.prototype.create)
      }
    }
    class bZ {
      constructor(ZZ, fZ, QZ) {
        this.service = ZZ, this.serviceName = fZ, this.errors = QZ
      }
      create(ZZ) {
        const fZ = (arguments.length <= 1 ? void 0 : arguments[1]) || {},
          QZ = `${this.service}/${ZZ}`,
          aZ = this.errors[ZZ],
          sZ = aZ ? function(ZZ, fZ) {
            return ZZ.replace(AZ, ((ZZ, QZ) => {
              const aZ = fZ[QZ];
              return null != aZ ? String(aZ) : `<${QZ}?>`
            }))
          }(aZ, fZ) : "Error",
          GZ = `${this.serviceName}: ${sZ} (${QZ}).`;
        return new cZ(QZ, GZ, fZ)
      }
    }
    const AZ = /\{\$([^}]+)}/g;

    function WZ(ZZ) {
      for (const fZ in ZZ)
        if (Object.prototype.hasOwnProperty.call(ZZ, fZ)) return !1;
      return !0
    }

    function SZ(ZZ, fZ) {
      if (ZZ === fZ) return !0;
      const QZ = Object.keys(ZZ),
        aZ = Object.keys(fZ);
      for (const sZ of QZ) {
        if (!aZ.includes(sZ)) return !1;
        const QZ = ZZ[sZ],
          GZ = fZ[sZ];
        if (LZ(QZ) && LZ(GZ)) {
          if (!SZ(QZ, GZ)) return !1
        } else if (QZ !== GZ) return !1
      }
      for (const sZ of aZ)
        if (!QZ.includes(sZ)) return !1;
      return !0
    }

    function LZ(ZZ) {
      return null !== ZZ && "object" === typeof ZZ
    }

    function eZ(ZZ) {
      const fZ = [];
      for (const [QZ, aZ] of Object.entries(ZZ)) Array.isArray(aZ) ? aZ.forEach((ZZ => {
        fZ.push(encodeURIComponent(QZ) + "=" + encodeURIComponent(ZZ))
      })) : fZ.push(encodeURIComponent(QZ) + "=" + encodeURIComponent(aZ));
      return fZ.length ? "&" + fZ.join("&") : ""
    }

    function MZ(ZZ) {
      const fZ = {};
      return ZZ.replace(/^\?/, "").split("&").forEach((ZZ => {
        if (ZZ) {
          const [QZ, aZ] = ZZ.split("=");
          fZ[decodeURIComponent(QZ)] = decodeURIComponent(aZ)
        }
      })), fZ
    }

    function XZ(ZZ) {
      const fZ = ZZ.indexOf("?");
      if (!fZ) return "";
      const QZ = ZZ.indexOf("#", fZ);
      return ZZ.substring(fZ, QZ > 0 ? QZ : void 0)
    }

    function dZ(ZZ, fZ) {
      const QZ = new EZ(ZZ, fZ);
      return QZ.subscribe.bind(QZ)
    }
    class EZ {
      constructor(ZZ, fZ) {
        this.observers = [], this.unsubscribes = [], this.observerCount = 0, this.task = Promise.resolve(), this.finalized = !1, this.onNoObservers = fZ, this.task.then((() => {
          ZZ(this)
        })).catch((ZZ => {
          this.error(ZZ)
        }))
      }
      next(ZZ) {
        this.forEachObserver((fZ => {
          fZ.next(ZZ)
        }))
      }
      error(ZZ) {
        this.forEachObserver((fZ => {
          fZ.error(ZZ)
        })), this.close(ZZ)
      }
      complete() {
        this.forEachObserver((ZZ => {
          ZZ.complete()
        })), this.close()
      }
      subscribe(ZZ, fZ, QZ) {
        let aZ;
        if (void 0 === ZZ && void 0 === fZ && void 0 === QZ) throw new Error("Missing Observer.");
        aZ = function(ZZ, fZ) {
          if ("object" !== typeof ZZ || null === ZZ) return !1;
          for (const QZ of fZ)
            if (QZ in ZZ && "function" === typeof ZZ[QZ]) return !0;
          return !1
        }(ZZ, ["next", "error", "complete"]) ? ZZ : {
          next: ZZ,
          error: fZ,
          complete: QZ
        }, void 0 === aZ.next && (aZ.next = tZ), void 0 === aZ.error && (aZ.error = tZ), void 0 === aZ.complete && (aZ.complete = tZ);
        const sZ = this.unsubscribeOne.bind(this, this.observers.length);
        return this.finalized && this.task.then((() => {
          try {
            this.finalError ? aZ.error(this.finalError) : aZ.complete()
          } catch (ZZ) {}
        })), this.observers.push(aZ), sZ
      }
      unsubscribeOne(ZZ) {
        void 0 !== this.observers && void 0 !== this.observers[ZZ] && (delete this.observers[ZZ], this.observerCount -= 1, 0 === this.observerCount && void 0 !== this.onNoObservers && this.onNoObservers(this))
      }
      forEachObserver(ZZ) {
        if (!this.finalized)
          for (let fZ = 0; fZ < this.observers.length; fZ++) this.sendOne(fZ, ZZ)
      }
      sendOne(ZZ, fZ) {
        this.task.then((() => {
          if (void 0 !== this.observers && void 0 !== this.observers[ZZ]) try {
            fZ(this.observers[ZZ])
          } catch (QZ) {
            "undefined" !== typeof console && console.error && console.error(QZ)
          }
        }))
      }
      close(ZZ) {
        this.finalized || (this.finalized = !0, void 0 !== ZZ && (this.finalError = ZZ), this.task.then((() => {
          this.observers = void 0, this.onNoObservers = void 0
        })))
      }
    }

    function tZ() {}
    const iZ = 1e3,
      HZ = 2,
      PZ = 144e5,
      UZ = .5;

    function kZ(ZZ) {
      let fZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : HZ;
      const QZ = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : iZ) * Math.pow(fZ, ZZ),
        aZ = Math.round(UZ * QZ * (Math.random() - .5) * 2);
      return Math.min(PZ, QZ + aZ)
    }

    function VZ(ZZ) {
      return ZZ && ZZ._delegate ? ZZ._delegate : ZZ
    }
  },
  44409: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => GZ.k,
      h: () => If,
      l: () => jZ,
      o: () => Qf,
      r: () => af,
      u: () => Zf,
      x: () => yf,
      B: () => ff,
      C: () => Gf,
      D: () => sf,
      E: () => pf,
      F: () => uf,
      M: () => Kf,
      I: () => vf,
      P: () => Cf,
      Q: () => zf,
      S: () => qf,
      V: () => hf
    });
    var aZ = QZ(44412),
      sZ = QZ(44425),
      GZ = QZ(44420);
    let pZ, yZ;
    const rZ = new WeakMap,
      NZ = new WeakMap,
      gZ = new WeakMap,
      IZ = new WeakMap,
      CZ = new WeakMap;
    let KZ = {
      get(ZZ, fZ, QZ) {
        if (ZZ instanceof IDBTransaction) {
          if ("done" === fZ) return NZ.get(ZZ);
          if ("objectStoreNames" === fZ) return ZZ.objectStoreNames || gZ.get(ZZ);
          if ("store" === fZ) return QZ.objectStoreNames[1] ? void 0 : QZ.objectStore(QZ.objectStoreNames[0])
        }
        return qZ(ZZ[fZ])
      },
      set: (ZZ, fZ, QZ) => (ZZ[fZ] = QZ, !0),
      has: (ZZ, fZ) => ZZ instanceof IDBTransaction && ("done" === fZ || "store" === fZ) || fZ in ZZ
    };

    function vZ(ZZ) {
      return ZZ !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (yZ || (yZ = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(ZZ) ? function() {
        for (var fZ = arguments.length, QZ = new Array(fZ), aZ = 0; aZ < fZ; aZ++) QZ[aZ] = arguments[aZ];
        return ZZ.apply(zZ(this), QZ), qZ(rZ.get(this))
      } : function() {
        for (var fZ = arguments.length, QZ = new Array(fZ), aZ = 0; aZ < fZ; aZ++) QZ[aZ] = arguments[aZ];
        return qZ(ZZ.apply(zZ(this), QZ))
      } : function(fZ) {
        for (var QZ = arguments.length, aZ = new Array(QZ > 1 ? QZ - 1 : 0), sZ = 1; sZ < QZ; sZ++) aZ[sZ - 1] = arguments[sZ];
        const GZ = ZZ.call(zZ(this), fZ, ...aZ);
        return gZ.set(GZ, fZ.sort ? fZ.sort() : [fZ]), qZ(GZ)
      }
    }

    function uZ(ZZ) {
      return "function" === typeof ZZ ? vZ(ZZ) : (ZZ instanceof IDBTransaction && function(ZZ) {
        if (NZ.has(ZZ)) return;
        const fZ = new Promise(((fZ, QZ) => {
          const aZ = () => {
              ZZ.removeEventListener("complete", sZ), ZZ.removeEventListener("error", GZ), ZZ.removeEventListener("abort", GZ)
            },
            sZ = () => {
              fZ(), aZ()
            },
            GZ = () => {
              QZ(ZZ.error || new DOMException("AbortError", "AbortError")), aZ()
            };
          ZZ.addEventListener("complete", sZ), ZZ.addEventListener("error", GZ), ZZ.addEventListener("abort", GZ)
        }));
        NZ.set(ZZ, fZ)
      }(ZZ), fZ = ZZ, (pZ || (pZ = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((ZZ => fZ instanceof ZZ)) ? new Proxy(ZZ, KZ) : ZZ);
      var fZ
    }

    function qZ(ZZ) {
      if (ZZ instanceof IDBRequest) return function(ZZ) {
        const fZ = new Promise(((fZ, QZ) => {
          const aZ = () => {
              ZZ.removeEventListener("success", sZ), ZZ.removeEventListener("error", GZ)
            },
            sZ = () => {
              fZ(qZ(ZZ.result)), aZ()
            },
            GZ = () => {
              QZ(ZZ.error), aZ()
            };
          ZZ.addEventListener("success", sZ), ZZ.addEventListener("error", GZ)
        }));
        return fZ.then((fZ => {
          fZ instanceof IDBCursor && rZ.set(fZ, ZZ)
        })).catch((() => {})), CZ.set(fZ, ZZ), fZ
      }(ZZ);
      if (IZ.has(ZZ)) return IZ.get(ZZ);
      const fZ = uZ(ZZ);
      return fZ !== ZZ && (IZ.set(ZZ, fZ), CZ.set(fZ, ZZ)), fZ
    }
    const zZ = ZZ => CZ.get(ZZ);
    const hZ = ["get", "getKey", "getAll", "getAllKeys", "count"],
      oZ = ["put", "add", "delete", "clear"],
      nZ = new Map;

    function JZ(ZZ, fZ) {
      if (!(ZZ instanceof IDBDatabase) || fZ in ZZ || "string" !== typeof fZ) return;
      if (nZ.get(fZ)) return nZ.get(fZ);
      const QZ = fZ.replace(/FromIndex$/, ""),
        aZ = fZ !== QZ,
        sZ = oZ.includes(QZ);
      if (!(QZ in (aZ ? IDBIndex : IDBObjectStore).prototype) || !sZ && !hZ.includes(QZ)) return;
      const GZ = async function(ZZ) {
        const fZ = this.transaction(ZZ, sZ ? "readwrite" : "readonly");
        let GZ = fZ.store;
        for (var pZ = arguments.length, yZ = new Array(pZ > 1 ? pZ - 1 : 0), rZ = 1; rZ < pZ; rZ++) yZ[rZ - 1] = arguments[rZ];
        return aZ && (GZ = GZ.index(yZ.shift())), (await Promise.all([GZ[QZ](...yZ), sZ && fZ.done]))[0]
      };
      return nZ.set(fZ, GZ), GZ
    }
    KZ = (ZZ => ({
      ...ZZ,
      get: (fZ, QZ, aZ) => JZ(fZ, QZ) || ZZ.get(fZ, QZ, aZ),
      has: (fZ, QZ) => !!JZ(fZ, QZ) || ZZ.has(fZ, QZ)
    }))(KZ);
    class cZ {
      constructor(ZZ) {
        this.container = ZZ
      }
      getPlatformInfoString() {
        return this.container.getProviders().map((ZZ => {
          if (function(ZZ) {
              const fZ = ZZ.getComponent();
              return "VERSION" === (null === fZ || void 0 === fZ ? void 0 : fZ.type)
            }(ZZ)) {
            const fZ = ZZ.getImmediate();
            return `${fZ.library}/${fZ.version}`
          }
          return null
        })).filter((ZZ => ZZ)).join(" ")
      }
    }
    const bZ = "@firebase/app",
      AZ = "0.9.13",
      WZ = new sZ.e("@firebase/app"),
      SZ = "@firebase/app-compat",
      LZ = "@firebase/analytics-compat",
      eZ = "@firebase/analytics",
      MZ = "@firebase/app-check-compat",
      XZ = "@firebase/app-check",
      dZ = "@firebase/auth",
      EZ = "@firebase/auth-compat",
      tZ = "@firebase/database",
      iZ = "@firebase/database-compat",
      HZ = "@firebase/functions",
      PZ = "@firebase/functions-compat",
      UZ = "@firebase/installations",
      kZ = "@firebase/installations-compat",
      VZ = "@firebase/messaging",
      DZ = "@firebase/messaging-compat",
      YZ = "@firebase/performance",
      OZ = "@firebase/performance-compat",
      FZ = "@firebase/remote-config",
      TZ = "@firebase/remote-config-compat",
      RZ = "@firebase/storage",
      mZ = "@firebase/storage-compat",
      lZ = "@firebase/firestore",
      xZ = "@firebase/firestore-compat",
      wZ = "firebase",
      jZ = "[DEFAULT]",
      BZ = {
        [bZ]: "fire-core",
        [SZ]: "fire-core-compat",
        [eZ]: "fire-analytics",
        [LZ]: "fire-analytics-compat",
        [XZ]: "fire-app-check",
        [MZ]: "fire-app-check-compat",
        [dZ]: "fire-auth",
        [EZ]: "fire-auth-compat",
        [tZ]: "fire-rtdb",
        [iZ]: "fire-rtdb-compat",
        [HZ]: "fire-fn",
        [PZ]: "fire-fn-compat",
        [UZ]: "fire-iid",
        [kZ]: "fire-iid-compat",
        [VZ]: "fire-fcm",
        [DZ]: "fire-fcm-compat",
        [YZ]: "fire-perf",
        [OZ]: "fire-perf-compat",
        [FZ]: "fire-rc",
        [TZ]: "fire-rc-compat",
        [RZ]: "fire-gcs",
        [mZ]: "fire-gcs-compat",
        [lZ]: "fire-fst",
        [xZ]: "fire-fst-compat",
        "fire-js": "fire-js",
        [wZ]: "fire-js-all"
      },
      Zf = new Map,
      ff = new Map;

    function Qf(ZZ, fZ) {
      try {
        ZZ.container.HfZ(fZ)
      } catch (QZ) {
        WZ.debug(`Component ${fZ.name} failed to register with FirebaseApp ${ZZ.name}`, QZ)
      }
    }

    function af(ZZ, fZ) {
      ZZ.container.addOrOverwriteComponent(fZ)
    }

    function sf(ZZ) {
      const fZ = ZZ.name;
      if (ff.has(fZ)) return WZ.debug(`There were multiple attempts to register component ${fZ}.`), !1;
      ff.set(fZ, ZZ);
      for (const QZ of Zf.values()) Qf(QZ, ZZ);
      return !0
    }

    function Gf(ZZ, fZ) {
      const QZ = ZZ.container.getProvider("heartbeat").getImmediate({
        optional: !0
      });
      return QZ && QZ.triggerHeartbeat(), ZZ.container.getProvider(fZ)
    }

    function pf(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : jZ;
      Gf(ZZ, fZ).clearInstance(QZ)
    }

    function yf() {
      ff.clear()
    }
    const rf = {
        "no-app": "No Firebase App '{$appName}' has been created - call initializeApp() first",
        "bad-app-name": "Illegal App name: '{$appName}",
        "duplicate-app": "Firebase App named '{$appName}' already exists with different options or config",
        "app-deleted": "Firebase App named '{$appName}' already deleted",
        "no-options": "Need to provide options, when not being deployed to hosting via source.",
        "invalid-app-argument": "firebase.{$appName}() takes either no argument or a Firebase App instance.",
        "invalid-log-argument": "First argument to `onLog` must be null or a function.",
        "idb-open": "Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.",
        "idb-get": "Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.",
        "idb-set": "Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.",
        "idb-delete": "Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}."
      },
      Nf = new GZ.h("app", "Firebase", rf);
    class gf {
      constructor(ZZ, fZ, QZ) {
        this._isDeleted = !1, this._options = Object.assign({}, ZZ), this._config = Object.assign({}, fZ), this._name = fZ.name, this._automaticDataCollectionEnabled = fZ.automaticDataCollectionEnabled, this._container = QZ, this.container.HfZ(new aZ.g("app", (() => this), "PUBLIC"))
      }
      get automaticDataCollectionEnabled() {
        return this.checkDestroyed(), this._automaticDataCollectionEnabled
      }
      set automaticDataCollectionEnabled(ZZ) {
        this.checkDestroyed(), this._automaticDataCollectionEnabled = ZZ
      }
      get name() {
        return this.checkDestroyed(), this._name
      }
      get options() {
        return this.checkDestroyed(), this._options
      }
      get config() {
        return this.checkDestroyed(), this._config
      }
      get container() {
        return this._container
      }
      get isDeleted() {
        return this._isDeleted
      }
      set isDeleted(ZZ) {
        this._isDeleted = ZZ
      }
      checkDestroyed() {
        if (this.isDeleted) throw Nf.create("app-deleted", {
          appName: this._name
        })
      }
    }
    const If = "9.23.0";

    function Cf(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        QZ = ZZ;
      if ("object" !== typeof fZ) {
        fZ = {
          name: fZ
        }
      }
      const sZ = Object.assign({
          name: jZ,
          automaticDataCollectionEnabled: !1
        }, fZ),
        pZ = sZ.name;
      if ("string" !== typeof pZ || !pZ) throw Nf.create("bad-app-name", {
        appName: String(pZ)
      });
      if (QZ || (QZ = (0, GZ.M)()), !QZ) throw Nf.create("no-options");
      const yZ = Zf.get(pZ);
      if (yZ) {
        if ((0, GZ.F)(QZ, yZ.options) && (0, GZ.F)(sZ, yZ.config)) return yZ;
        throw Nf.create("duplicate-app", {
          appName: pZ
        })
      }
      const rZ = new aZ.c(pZ);
      for (const aZ of ff.values()) rZ.HfZ(aZ);
      const NZ = new gf(QZ, sZ, rZ);
      return Zf.set(pZ, NZ), NZ
    }

    function Kf() {
      let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jZ;
      const fZ = Zf.get(ZZ);
      if (!fZ && ZZ === jZ && (0, GZ.M)()) return Cf();
      if (!fZ) throw Nf.create("no-app", {
        appName: ZZ
      });
      return fZ
    }

    function vf() {
      return Array.from(Zf.values())
    }
    async function uf(ZZ) {
      const fZ = ZZ.name;
      Zf.has(fZ) && (Zf.delete(fZ), await Promise.all(ZZ.container.getProviders().map((ZZ => ZZ.delete()))), ZZ.isDeleted = !0)
    }

    function qf(ZZ, fZ, QZ) {
      var sZ;
      let GZ = null !== (sZ = BZ[ZZ]) && void 0 !== sZ ? sZ : ZZ;
      QZ && (GZ += `-${QZ}`);
      const pZ = GZ.match(/\s|\//),
        yZ = fZ.match(/\s|\//);
      if (pZ || yZ) {
        const ZZ = [`Unable to register library "${GZ}" with version "${fZ}":`];
        return pZ && ZZ.push(`library name "${GZ}" contains illegal characters (whitespace or "/")`), pZ && yZ && ZZ.push("and"), yZ && ZZ.push(`version name "${fZ}" contains illegal characters (whitespace or "/")`), void WZ.warn(ZZ.join(" "))
      }
      sf(new aZ.g(`${GZ}-version`, (() => ({
        library: GZ,
        version: fZ
      })), "VERSION"))
    }

    function zf(ZZ, fZ) {
      if (null !== ZZ && "function" !== typeof ZZ) throw Nf.create("invalid-log-argument");
      (0, sZ.i)(ZZ, fZ)
    }

    function hf(ZZ) {
      (0, sZ.h)(ZZ)
    }
    const of = "firebase-heartbeat-store";
    let nf = null;

    function Jf() {
      return nf || (nf = function(ZZ, fZ) {
        let {
          blocked: QZ,
          upgrade: aZ,
          blocking: sZ,
          terminated: GZ
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const pZ = indexedDB.open(ZZ, fZ),
          yZ = qZ(pZ);
        return aZ && pZ.addEventListener("upgradeneeded", (ZZ => {
          aZ(qZ(pZ.result), ZZ.oldVersion, ZZ.newVersion, qZ(pZ.transaction), ZZ)
        })), QZ && pZ.addEventListener("blocked", (ZZ => QZ(ZZ.oldVersion, ZZ.newVersion, ZZ))), yZ.then((ZZ => {
          GZ && ZZ.addEventListener("close", (() => GZ())), sZ && ZZ.addEventListener("versionchange", (ZZ => sZ(ZZ.oldVersion, ZZ.newVersion, ZZ)))
        })).catch((() => {})), yZ
      }("firebase-heartbeat-database", 1, {
        upgrade: (ZZ, fZ) => {
          if (0 === fZ) ZZ.createObjectStore(of)
        }
      }).catch((ZZ => {
        throw Nf.create("idb-open", {
          originalErrorMessage: ZZ.message
        })
      }))), nf
    }
    async function bf(ZZ, fZ) {
      try {
        const QZ = (await Jf()).transaction(of, "readwrite"),
          aZ = QZ.objectStore(of);
        await aZ.put(fZ, Af(ZZ)), await QZ.done
      } catch (QZ) {
        if (QZ instanceof GZ.k) WZ.warn(QZ.message);
        else {
          const ZZ = Nf.create("idb-set", {
            originalErrorMessage: null === QZ || void 0 === QZ ? void 0 : QZ.message
          });
          WZ.warn(ZZ.message)
        }
      }
    }

    function Af(ZZ) {
      return `${ZZ.name}!${ZZ.options.appId}`
    }
    class Wf {
      constructor(ZZ) {
        this.container = ZZ, this._heartbeatsCache = null;
        const fZ = this.container.getProvider("app").getImmediate();
        this.PfZ = new Lf(fZ), this._heartbeatsCachePromise = this.PfZ.read().then((ZZ => (this._heartbeatsCache = ZZ, ZZ)))
      }
      async triggerHeartbeat() {
        const ZZ = this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),
          fZ = Sf();
        if (null === this._heartbeatsCache && (this._heartbeatsCache = await this._heartbeatsCachePromise), this._heartbeatsCache.lastSentHeartbeatDate !== fZ && !this._heartbeatsCache.heartbeats.some((ZZ => ZZ.date === fZ))) return this._heartbeatsCache.heartbeats.push({
          date: fZ,
          agent: ZZ
        }), this._heartbeatsCache.heartbeats = this._heartbeatsCache.heartbeats.filter((ZZ => {
          const fZ = new Date(ZZ.date).valueOf();
          return Date.now() - fZ <= 2592e6
        })), this.PfZ.overwrite(this._heartbeatsCache)
      }
      async getHeartbeatsHeader() {
        if (null === this._heartbeatsCache && await this._heartbeatsCachePromise, null === this._heartbeatsCache || 0 === this._heartbeatsCache.heartbeats.length) return "";
        const ZZ = Sf(),
          {
            heartbeatsToSend: fZ,
            unsentEntries: QZ
          } = function(ZZ) {
            let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1024;
            const QZ = [];
            let aZ = ZZ.slice();
            for (const sZ of ZZ) {
              const ZZ = QZ.find((ZZ => ZZ.agent === sZ.agent));
              if (ZZ) {
                if (ZZ.dates.push(sZ.date), ef(QZ) > fZ) {
                  ZZ.dates.pop();
                  break
                }
              } else if (QZ.push({
                  agent: sZ.agent,
                  dates: [sZ.date]
                }), ef(QZ) > fZ) {
                QZ.pop();
                break
              }
              aZ = aZ.slice(1)
            }
            return {
              heartbeatsToSend: QZ,
              unsentEntries: aZ
            }
          }(this._heartbeatsCache.heartbeats),
          aZ = (0, GZ.w)(JSON.stringify({
            version: 2,
            heartbeats: fZ
          }));
        return this._heartbeatsCache.lastSentHeartbeatDate = ZZ, QZ.length > 0 ? (this._heartbeatsCache.heartbeats = QZ, await this.PfZ.overwrite(this._heartbeatsCache)) : (this._heartbeatsCache.heartbeats = [], this.PfZ.overwrite(this._heartbeatsCache)), aZ
      }
    }

    function Sf() {
      return (new Date).toISOString().substring(0, 10)
    }
    class Lf {
      constructor(ZZ) {
        this.app = ZZ, this._canUseIndexedDBPromise = this.runIndexedDBEnvironmentCheck()
      }
      async runIndexedDBEnvironmentCheck() {
        return !!(0, GZ.fb)() && (0, GZ.rb)().then((() => !0)).catch((() => !1))
      }
      async read() {
        if (await this._canUseIndexedDBPromise) {
          return await async function(ZZ) {
            try {
              const fZ = await Jf();
              return await fZ.transaction(of).objectStore(of).get(Af(ZZ))
            } catch (fZ) {
              if (fZ instanceof GZ.k) WZ.warn(fZ.message);
              else {
                const ZZ = Nf.create("idb-get", {
                  originalErrorMessage: null === fZ || void 0 === fZ ? void 0 : fZ.message
                });
                WZ.warn(ZZ.message)
              }
            }
          }(this.app) || {
            heartbeats: []
          }
        }
        return {
          heartbeats: []
        }
      }
      async overwrite(ZZ) {
        var fZ;
        if (await this._canUseIndexedDBPromise) {
          const QZ = await this.read();
          return bf(this.app, {
            lastSentHeartbeatDate: null !== (fZ = ZZ.lastSentHeartbeatDate) && void 0 !== fZ ? fZ : QZ.lastSentHeartbeatDate,
            heartbeats: ZZ.heartbeats
          })
        }
      }
      async add(ZZ) {
        var fZ;
        if (await this._canUseIndexedDBPromise) {
          const QZ = await this.read();
          return bf(this.app, {
            lastSentHeartbeatDate: null !== (fZ = ZZ.lastSentHeartbeatDate) && void 0 !== fZ ? fZ : QZ.lastSentHeartbeatDate,
            heartbeats: [...QZ.heartbeats, ...ZZ.heartbeats]
          })
        }
      }
    }

    function ef(ZZ) {
      return (0, GZ.w)(JSON.stringify({
        version: 2,
        heartbeats: ZZ
      })).length
    }
    var Mf;
    Mf = "", sf(new aZ.g("platform-logger", (ZZ => new cZ(ZZ)), "PRIVATE")), sf(new aZ.g("heartbeat", (ZZ => new Wf(ZZ)), "PRIVATE")), qf(bZ, AZ, Mf), qf(bZ, AZ, "esm2017"), qf("fire-js", "")
  },
  44412: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => yZ,
      g: () => sZ
    });
    var aZ = QZ(44420);
    class sZ {
      constructor(ZZ, fZ, QZ) {
        this.name = ZZ, this.instanceFactory = fZ, this.type = QZ, this.multipleInstances = !1, this.serviceProps = {}, this.instantiationMode = "LAZY", this.onInstanceCreated = null
      }
      setInstantiationMode(ZZ) {
        return this.instantiationMode = ZZ, this
      }
      setMultipleInstances(ZZ) {
        return this.multipleInstances = ZZ, this
      }
      setServiceProps(ZZ) {
        return this.serviceProps = ZZ, this
      }
      setInstanceCreatedCallback(ZZ) {
        return this.onInstanceCreated = ZZ, this
      }
    }
    const GZ = "[DEFAULT]";
    class pZ {
      constructor(ZZ, fZ) {
        this.name = ZZ, this.container = fZ, this.component = null, this.instances = new Map, this.instancesDeferred = new Map, this.instancesOptions = new Map, this.onInitCallbacks = new Map
      }
      get(ZZ) {
        const fZ = this.normalizeInstanceIdentifier(ZZ);
        if (!this.instancesDeferred.has(fZ)) {
          const ZZ = new aZ.d;
          if (this.instancesDeferred.set(fZ, ZZ), this.isInitialized(fZ) || this.shouldAutoInitialize()) try {
            const QZ = this.getOrInitializeService({
              instanceIdentifier: fZ
            });
            QZ && ZZ.resolve(QZ)
          } catch (QZ) {}
        }
        return this.instancesDeferred.get(fZ).promise
      }
      getImmediate(ZZ) {
        var fZ;
        const QZ = this.normalizeInstanceIdentifier(null === ZZ || void 0 === ZZ ? void 0 : ZZ.identifier),
          aZ = null !== (fZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.optional) && void 0 !== fZ && fZ;
        if (!this.isInitialized(QZ) && !this.shouldAutoInitialize()) {
          if (aZ) return null;
          throw Error(`Service ${this.name} is not available`)
        }
        try {
          return this.getOrInitializeService({
            instanceIdentifier: QZ
          })
        } catch (sZ) {
          if (aZ) return null;
          throw sZ
        }
      }
      getComponent() {
        return this.component
      }
      setComponent(ZZ) {
        if (ZZ.name !== this.name) throw Error(`Mismatching Component ${ZZ.name} for Provider ${this.name}.`);
        if (this.component) throw Error(`Component for ${this.name} has already been provided`);
        if (this.component = ZZ, this.shouldAutoInitialize()) {
          if (function(ZZ) {
              return "EAGER" === ZZ.instantiationMode
            }(ZZ)) try {
            this.getOrInitializeService({
              instanceIdentifier: GZ
            })
          } catch (fZ) {}
          for (const [ZZ, QZ] of this.instancesDeferred.entries()) {
            const aZ = this.normalizeInstanceIdentifier(ZZ);
            try {
              const ZZ = this.getOrInitializeService({
                instanceIdentifier: aZ
              });
              QZ.resolve(ZZ)
            } catch (fZ) {}
          }
        }
      }
      clearInstance() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GZ;
        this.instancesDeferred.delete(ZZ), this.instancesOptions.delete(ZZ), this.instances.delete(ZZ)
      }
      async delete() {
        const ZZ = Array.from(this.instances.values());
        await Promise.all([...ZZ.filter((ZZ => "INTERNAL" in ZZ)).map((ZZ => ZZ.INTERNAL.delete())), ...ZZ.filter((ZZ => "_delete" in ZZ)).map((ZZ => ZZ._delete()))])
      }
      isComponentSet() {
        return null != this.component
      }
      isInitialized() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GZ;
        return this.instances.has(ZZ)
      }
      getOptions() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GZ;
        return this.instancesOptions.get(ZZ) || {}
      }
      initialize() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        const {
          options: fZ = {}
        } = ZZ, QZ = this.normalizeInstanceIdentifier(ZZ.instanceIdentifier);
        if (this.isInitialized(QZ)) throw Error(`${this.name}(${QZ}) has already been initialized`);
        if (!this.isComponentSet()) throw Error(`Component ${this.name} has not been registered yet`);
        const aZ = this.getOrInitializeService({
          instanceIdentifier: QZ,
          options: fZ
        });
        for (const [sZ, GZ] of this.instancesDeferred.entries()) {
          QZ === this.normalizeInstanceIdentifier(sZ) && GZ.resolve(aZ)
        }
        return aZ
      }
      onInit(ZZ, fZ) {
        var QZ;
        const aZ = this.normalizeInstanceIdentifier(fZ),
          sZ = null !== (QZ = this.onInitCallbacks.get(aZ)) && void 0 !== QZ ? QZ : new Set;
        sZ.add(ZZ), this.onInitCallbacks.set(aZ, sZ);
        const GZ = this.instances.get(aZ);
        return GZ && ZZ(GZ, aZ), () => {
          sZ.delete(ZZ)
        }
      }
      invokeOnInitCallbacks(ZZ, fZ) {
        const QZ = this.onInitCallbacks.get(fZ);
        if (QZ)
          for (const sZ of QZ) try {
            sZ(ZZ, fZ)
          } catch (aZ) {}
      }
      getOrInitializeService(ZZ) {
        let {
          instanceIdentifier: fZ,
          options: QZ = {}
        } = ZZ, aZ = this.instances.get(fZ);
        if (!aZ && this.component && (aZ = this.component.instanceFactory(this.container, {
            instanceIdentifier: (sZ = fZ, sZ === GZ ? void 0 : sZ),
            options: QZ
          }), this.instances.set(fZ, aZ), this.instancesOptions.set(fZ, QZ), this.invokeOnInitCallbacks(aZ, fZ), this.component.onInstanceCreated)) try {
          this.component.onInstanceCreated(this.container, fZ, aZ)
        } catch (pZ) {}
        var sZ;
        return aZ || null
      }
      normalizeInstanceIdentifier() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GZ;
        return this.component ? this.component.multipleInstances ? ZZ : GZ : ZZ
      }
      shouldAutoInitialize() {
        return !!this.component && "EXPLICIT" !== this.component.instantiationMode
      }
    }
    class yZ {
      constructor(ZZ) {
        this.name = ZZ, this.providers = new Map
      }
      HfZ(ZZ) {
        const fZ = this.getProvider(ZZ.name);
        if (fZ.isComponentSet()) throw new Error(`Component ${ZZ.name} has already been registered with ${this.name}`);
        fZ.setComponent(ZZ)
      }
      addOrOverwriteComponent(ZZ) {
        this.getProvider(ZZ.name).isComponentSet() && this.providers.delete(ZZ.name), this.HfZ(ZZ)
      }
      getProvider(ZZ) {
        if (this.providers.has(ZZ)) return this.providers.get(ZZ);
        const fZ = new pZ(ZZ, this);
        return this.providers.set(ZZ, fZ), fZ
      }
      getProviders() {
        return Array.from(this.providers.values())
      }
    }
  },
  44425: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => sZ,
      e: () => NZ,
      h: () => gZ,
      i: () => IZ
    });
    const aZ = [];
    var sZ;
    ! function(ZZ) {
      ZZ[ZZ.DEBUG = 0] = "DEBUG", ZZ[ZZ.VERBOSE = 1] = "VERBOSE", ZZ[ZZ.INFO = 2] = "INFO", ZZ[ZZ.WARN = 3] = "WARN", ZZ[ZZ.ERROR = 4] = "ERROR", ZZ[ZZ.SILENT = 5] = "SILENT"
    }(sZ || (sZ = {}));
    const GZ = {
        debug: sZ.DEBUG,
        verbose: sZ.VERBOSE,
        info: sZ.INFO,
        warn: sZ.WARN,
        error: sZ.ERROR,
        silent: sZ.SILENT
      },
      pZ = sZ.INFO,
      yZ = {
        [sZ.DEBUG]: "log",
        [sZ.VERBOSE]: "log",
        [sZ.INFO]: "info",
        [sZ.WARN]: "warn",
        [sZ.ERROR]: "error"
      },
      rZ = function(ZZ, fZ) {
        if (fZ < ZZ.logLevel) return;
        const QZ = (new Date).toISOString(),
          aZ = yZ[fZ];
        if (!aZ) throw new Error(`Attempted to log a message with an invalid logType (value: ${fZ})`);
        for (var sZ = arguments.length, GZ = new Array(sZ > 2 ? sZ - 2 : 0), pZ = 2; pZ < sZ; pZ++) GZ[pZ - 2] = arguments[pZ];
        console[aZ](`[${QZ}]  ${ZZ.name}:`, ...GZ)
      };
    class NZ {
      constructor(ZZ) {
        this.name = ZZ, this._logLevel = pZ, this._logHandler = rZ, this._userLogHandler = null, aZ.push(this)
      }
      get logLevel() {
        return this._logLevel
      }
      set logLevel(ZZ) {
        if (!(ZZ in sZ)) throw new TypeError(`Invalid value "${ZZ}" assigned to \`logLevel\``);
        this._logLevel = ZZ
      }
      setLogLevel(ZZ) {
        this._logLevel = "string" === typeof ZZ ? GZ[ZZ] : ZZ
      }
      get logHandler() {
        return this._logHandler
      }
      set logHandler(ZZ) {
        if ("function" !== typeof ZZ) throw new TypeError("Value assigned to `logHandler` must be a function");
        this._logHandler = ZZ
      }
      get userLogHandler() {
        return this._userLogHandler
      }
      set userLogHandler(ZZ) {
        this._userLogHandler = ZZ
      }
      debug() {
        for (var ZZ = arguments.length, fZ = new Array(ZZ), QZ = 0; QZ < ZZ; QZ++) fZ[QZ] = arguments[QZ];
        this._userLogHandler && this._userLogHandler(this, sZ.DEBUG, ...fZ), this._logHandler(this, sZ.DEBUG, ...fZ)
      }
      log() {
        for (var ZZ = arguments.length, fZ = new Array(ZZ), QZ = 0; QZ < ZZ; QZ++) fZ[QZ] = arguments[QZ];
        this._userLogHandler && this._userLogHandler(this, sZ.VERBOSE, ...fZ), this._logHandler(this, sZ.VERBOSE, ...fZ)
      }
      info() {
        for (var ZZ = arguments.length, fZ = new Array(ZZ), QZ = 0; QZ < ZZ; QZ++) fZ[QZ] = arguments[QZ];
        this._userLogHandler && this._userLogHandler(this, sZ.INFO, ...fZ), this._logHandler(this, sZ.INFO, ...fZ)
      }
      warn() {
        for (var ZZ = arguments.length, fZ = new Array(ZZ), QZ = 0; QZ < ZZ; QZ++) fZ[QZ] = arguments[QZ];
        this._userLogHandler && this._userLogHandler(this, sZ.WARN, ...fZ), this._logHandler(this, sZ.WARN, ...fZ)
      }
      error() {
        for (var ZZ = arguments.length, fZ = new Array(ZZ), QZ = 0; QZ < ZZ; QZ++) fZ[QZ] = arguments[QZ];
        this._userLogHandler && this._userLogHandler(this, sZ.ERROR, ...fZ), this._logHandler(this, sZ.ERROR, ...fZ)
      }
    }

    function gZ(ZZ) {
      aZ.forEach((fZ => {
        fZ.setLogLevel(ZZ)
      }))
    }

    function IZ(ZZ, fZ) {
      for (const QZ of aZ) {
        let aZ = null;
        fZ && fZ.level && (aZ = GZ[fZ.level]), QZ.userLogHandler = null === ZZ ? null : function(fZ, QZ) {
          for (var GZ = arguments.length, pZ = new Array(GZ > 2 ? GZ - 2 : 0), yZ = 2; yZ < GZ; yZ++) pZ[yZ - 2] = arguments[yZ];
          const rZ = pZ.map((ZZ => {
            if (null == ZZ) return null;
            if ("string" === typeof ZZ) return ZZ;
            if ("number" === typeof ZZ || "boolean" === typeof ZZ) return ZZ.toString();
            if (ZZ instanceof Error) return ZZ.message;
            try {
              return JSON.stringify(ZZ)
            } catch (fZ) {
              return null
            }
          })).filter((ZZ => ZZ)).join(" ");
          QZ >= (null !== aZ && void 0 !== aZ ? aZ : fZ.logLevel) && ZZ({
            level: sZ[QZ].toLowerCase(),
            message: rZ,
            args: pZ,
            type: fZ.name
          })
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);