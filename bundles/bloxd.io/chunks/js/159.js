export const id = 159;
export const ids = [159, 293];
export const modules = {
  39232: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => xk
    });
    var Qk = Gk(68);
    const hk = 2e3,
      ck = 10;

    function xk(kk) {
      let {
        waiting: mk,
        store: Gk,
        data: xk,
        arrived: Hk,
        onArrived: Jk,
        onGaveUp: dk
      } = kk;
      const Zk = (0, Qk.useRef)({
        arrived: Hk,
        onArrived: Jk,
        onGaveUp: dk
      });
      Zk.current = {
        arrived: Hk,
        onArrived: Jk,
        onGaveUp: dk
      }, (0, Qk.useEffect)((() => {
        mk && Zk.current.arrived(xk) && Zk.current.onArrived()
      }), [mk, xk]), (0, Qk.useEffect)((() => {
        if (!mk) return;
        let kk, Qk = !1,
          xk = 0;
        const Hk = () => {
            kk = setTimeout((() => {
              Jk()
            }), hk)
          },
          Jk = async () => {
            xk++, await Gk.refresh(), Qk || Zk.current.arrived(Gk.getState().data) || (xk >= ck ? Zk.current.onGaveUp() : Hk())
          };
        return Hk(), () => {
          Qk = !0, clearTimeout(kk)
        }
      }), [mk, Gk])
    }
  },
  38904: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      EverythingMenu: () => ZU
    });
    var Qk = Gk(68),
      hk = Gk(87),
      ck = Gk(1355),
      xk = Gk(1138),
      Hk = Gk(4249),
      Jk = Gk(110),
      dk = Gk(1424),
      Zk = Gk(2579),
      jk = Gk(6887),
      Mk = Gk(1840),
      nk = Gk(19),
      ek = Gk(1298),
      Xk = Gk(1307),
      Uk = Gk(1905),
      gk = Gk(439),
      lk = Gk(745),
      pk = Gk(822),
      qk = Gk(38911),
      Ck = Gk(2542),
      Rk = Gk(5173),
      Pk = Gk(1830),
      Lk = Gk(39),
      ik = Gk(6774);
    const Ik = new Map([
      ["chunkHorizAddDist", "horizontal"],
      ["chunkVertAddDist", "vertical"]
    ]);

    function Tk(kk) {
      return Ik.has(kk) ? Zk.gameBridge.lookup("pR", null) : null
    }

    function vk(kk) {
      if (!(0, lk.F)(nk.b.get("clientEscMenuOptions")[kk])) return nk.b.get("clientEscMenuOptions")[kk];
      const mk = Tk(kk);
      return null !== mk ? mk[Ik.get(kk)] : Lk.j.getItem(kk)
    }

    function Sk(kk, mk, Gk) {
      return null !== Gk && kk >= mk && Gk > kk
    }

    function uk(kk) {
      let mk, Gk = null;
      const Qk = {
        own(Qk) {
          const hk = function(kk, mk) {
            if ((0, lk.F)(Lk.j.getItem(kk))) return null;
            const Gk = "vertical" === Ik.get(kk) ? 1 : 0;
            return (0, Ck.d)((0, jk.e)()[Gk], mk[Gk], (0, qk.d)(mk)[Gk])
          }(kk, Qk);
          return void 0 !== mk && hk === mk || (Gk = hk), Gk
        },
        toSave(kk, Gk, hk) {
          const ck = Qk.own(hk);
          return mk = Sk(kk, Gk, ck) ? ck : kk, mk
        }
      };
      return Qk
    }

    function Dk(kk, mk, Gk) {
      return Qk => {
        const hk = mk.own(Gk);
        return Sk(Qk, kk, hk) ? `\u2066${`${hk}\xa0\u2192\xa0${Qk}`}\u2069` : String(Qk)
      }
    }

    function ak(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mk;
      if ("useTouchControls" === kk) return void(0, ik.e)(mk);
      kk in nk.b.get("clientEscMenuOptions") && nk.b.setClientEscMenuOptions({
        [kk]: mk
      });
      const Qk = Tk(kk);
      null !== Qk && Zk.gameBridge.send("setChunkAddDistance", {
        ...Qk,
        [Ik.get(kk)]: mk
      }), Lk.j.setItem(kk, Gk)
    }
    var wk = Gk(902),
      Ek = Gk(1935);
    const Yk = /party\s*voice/i;
    let Ok = !1;

    function Kk(kk) {
      return Object.keys(kk).some((kk => kk.startsWith("__reactFiber$")))
    }
    const bk = ".MenuBarTabs, .MenuBarTabsDropdown, .SegmentedToggle, .MenuSideBarBody, .MenuSideBarTabs";

    function tk(kk) {
      var mk;
      return (null !== (mk = kk.textContent) && void 0 !== mk ? mk : "").replace(/\s+/g, " ").trim()
    }

    function Bk(kk) {
      for (const mk of function(kk) {
          const mk = new Set;
          for (const Gk of kk.querySelectorAll(".SegmentedToggleOption, [data-pad-tab]")) mk.add(Gk);
          for (const Gk of [kk, ...kk.querySelectorAll(bk)])
            for (const kk of Gk.children) mk.add(kk);
          return [...mk]
        }(kk))
        if (!Kk(mk) || !mk.matches(bk) && Yk.test(tk(mk))) return mk;
      return null
    }

    function Nk(kk) {
      return kk.replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "")
    }
    const Wk = new Set(["STYLE", "SCRIPT", "TITLE"]);

    function Vk(kk) {
      const mk = document.createTreeWalker(kk, NodeFilter.SHOW_TEXT, {
        acceptNode: kk => {
          var mk, Gk;
          return Wk.has(null !== (mk = null === (Gk = kk.parentElement) || void 0 === Gk ? void 0 : Gk.tagName.toUpperCase()) && void 0 !== mk ? mk : "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
        }
      });
      for (let ck = mk.nextNode(); null !== ck; ck = mk.nextNode()) {
        var Gk;
        const kk = (null !== (Gk = ck.textContent) && void 0 !== Gk ? Gk : "").normalize("NFC").replace(/^[^\p{L}]+/u, "");
        if ("" !== kk) {
          var Qk, hk;
          return (null !== (Qk = null === (hk = kk.match(/^[\p{L}\p{M}\s]*/u)) || void 0 === hk ? void 0 : hk[0]) && void 0 !== Qk ? Qk : "").split(/\s+/).filter(Boolean).slice(0, 2).join(" ")
        }
      }
      return ""
    }

    function zk(kk, mk) {
      const Gk = Nk(mk).slice(0, 40) || "blank";
      return `${(Nk(kk.toLowerCase())||"none").slice(0,Math.max(23,wk.cb-1-Gk.length))}:${Gk}`.slice(0, wk.cb)
    }
    const Ak = ["bug", "feedback"],
      yk = ["performance", "connection", "gameplay", "controls", "graphics", "ui", "audio", "account", "shop", "worlds", "social", "other"],
      Fk = ["idea", "balance", "like", "dislike", "other"],
      fk = {
        bug: yk,
        feedback: Fk
      },
      rk = ["minor", "moderate", "urgent"];
    const sk = ["image/png", "image/jpeg", "image/webp"],
      km = [...sk, "video/mp4", "video/webm"];
    const mm = {
        stringLength: 200,
        userAgentLength: 500,
        routeLength: 300,
        deviceLines: 12,
        deviceLineLength: 200,
        recentErrors: 20,
        recentErrorMessageLength: 300,
        recentErrorFieldLength: 100
      },
      Gm = ["disabled", "rateLimited", "textTooShort", "textTooLong", "badCategory", "badSeverity", "tooManyAttachments", "attachmentTooLarge", "attachmentTypeNotAllowed", "invalid"];
    var Qm = Gk(38919),
      hm = Gk(730),
      cm = Gk(1450),
      xm = Gk(1439),
      Hm = Gk(1362);
    const Jm = 1024 * Number.parseInt("32KB", 10),
      dm = ["recentErrors", "deviceLines"];

    function Zm(kk) {
      var mk;
      return (new TextEncoder).encode(null !== (mk = JSON.stringify(kk)) && void 0 !== mk ? mk : "").length
    }

    function jm(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function() {
          var kk, mk;
          const Gk = null !== (kk = null === (mk = Hm.userContextManager.peekCurrentUserContext()) || void 0 === mk ? void 0 : mk.getMetricsCookies()) && void 0 !== kk ? kk : null;
          return Jm - (null === Gk ? 4096 : Zm(Gk) + 512)
        }(),
        Gk = kk;
      for (const Qk of dm) {
        if (Zm(Gk) <= mk) break;
        const kk = {
          ...Gk.context
        };
        delete kk[Qk], Gk = {
          ...Gk,
          context: kk
        }
      }
      return Gk
    }
    var Mm = Gk(749),
      nm = Gk(434),
      em = Gk(1943),
      Xm = Gk(2231),
      Um = Gk(7279),
      gm = Gk(2418),
      lm = Gk(1724),
      pm = Gk(1183),
      qm = Gk(1480),
      Cm = Gk(2288),
      om = Gk(1164),
      Rm = Gk(1731),
      Pm = Gk(1892);

    function Lm(kk, mk) {
      const Gk = 10 ** mk;
      return Math.round(kk * Gk) / Gk
    }

    function im(kk, mk) {
      return `${Lm(kk,1)}x${Lm(mk,1)}`
    }

    function Im(kk, mk, Gk, Qk) {
      return `${im(kk,mk)}+${Lm(Gk,1)}+${Lm(Qk,1)}`
    }

    function Tm() {
      var kk, mk;
      const Gk = [`inner ${im(window.innerWidth,window.innerHeight)}`, `screen ${im(window.screen.width,window.screen.height)}`],
        Qk = window.visualViewport;
      Qk && Gk.push(`visual ${Im(Qk.width,Qk.height,Qk.offsetLeft,Qk.offsetTop)}@${Lm(Qk.scale,2)}`), Gk.push(`dpr ${Lm(window.devicePixelRatio,2)}`, "fullscreen " + ((0, Pm.q)() ? "yes" : "no"));
      const hk = null === (kk = window.screen.orientation) || void 0 === kk ? void 0 : kk.type;
      hk && Gk.push(`orientation ${hk}`);
      const ck = null !== (mk = document.getElementById("wasm-game-canvas")) && void 0 !== mk ? mk : document.getElementById("noa-canvas");
      if (ck) {
        const kk = ck.getBoundingClientRect(),
          mk = "hidden" === getComputedStyle(ck).visibility ? " hidden" : "";
        Gk.push(`canvas ${Im(kk.width,kk.height,kk.left,kk.top)}${mk}`)
      } else Gk.push("canvas none");
      return Gk.join(" ")
    }
    let Sm = null;
    var um = Gk(2381);
    async function Dm(kk) {
      const mk = mm,
        Qk = (0, pm.e)(),
        hk = {
          build: "" === Qk ? String(Mm.c) : `${Mm.c}+${Qk}`,
          client: gm.p.client,
          site: pk.siteUsed,
          userAgent: navigator.userAgent.slice(0, mk.userAgentLength),
          language: qm.e.get().getCurrentLanguageCode()
        },
        ck = (0, om.peekVisitSessionId)();
      null !== ck && (hk.visitSessionId = ck);
      const xk = (0, em.b)().route.slice(0, mk.routeLength);
      "" !== xk && (hk.route = xk), hk.viewport = function() {
        var kk;
        return null !== (kk = Sm) && void 0 !== kk ? kk : Tm()
      }().slice(0, mk.stringLength);
      const Hk = (0, Um.i)();
      null !== Hk && (hk.replayRecordingId = Hk);
      const Jk = Xm.appBridge.appHello;
      if (Jk) {
        hk.app = {
          platform: Jk.platform
        };
        const kk = [Jk.appVersion, "" === Jk.build ? "" : `(${Jk.build})`].filter(Boolean).join(" ");
        "" !== kk && (hk.app.version = kk.slice(0, mk.stringLength))
      }
      const dk = (0, Rm.l)();
      null !== dk.renderBackend && (hk.renderBackend = dk.renderBackend.slice(0, mk.stringLength));
      const Zk = (0, lm.c)();
      if (null !== Zk.gameNameWithVariation) {
        hk.game = Zk.gameNameWithVariation, null !== Zk.lobbyName && (hk.lobby = (0, nm.t)(Zk.lobbyName) ? String(Zk.lobbyName) : "private");
        const kk = function(kk) {
          if (null !== kk) try {
            return new URL(kk).host || void 0
          } catch {
            return
          }
        }(Zk.websocketUrl);
        void 0 !== kk && (hk.serverId = kk.slice(0, mk.stringLength)), null !== dk.fps && (hk.fps = Math.round(10 * dk.fps) / 10), null !== dk.pingMs && (hk.pingMs = Math.round(dk.pingMs))
      } else void 0 !== kk && "" !== kk && (hk.game = kk.slice(0, mk.stringLength));
      const jk = function() {
        const kk = mm.recentErrorFieldLength;
        return (0, um.o)().slice(-mm.recentErrors).map((mk => {
          let {
            atMs: Gk,
            kind: Qk,
            code: hk,
            message: ck,
            fingerprint: xk
          } = mk;
          const Hk = {
            atMs: Math.round(Gk),
            kind: Qk.slice(0, kk),
            code: hk.slice(0, kk),
            message: ck
          };
          return null !== xk && (Hk.fingerprint = xk), Hk
        }))
      }();
      jk.length > 0 && (hk.recentErrors = jk);
      const Mk = await async function() {
        let kk;
        return await (0, Cm.c)((async () => {
          const mk = await Gk.e(38).then((() => Gk(10458)));
          await (0, Cm.c)(mk.clientHintsRead, 300), kk = mk.debugDeviceLines().slice(0, mm.deviceLines).map((kk => kk.slice(0, mm.deviceLineLength)))
        })().catch((kk => {
          console.warn("The player report's device lines didn't load", kk)
        })), 1500), kk
      }();
      return void 0 !== Mk && (hk.deviceLines = Mk), hk
    }
    var am = Gk(1698),
      wm = Gk(1655);
    let Em = null,
      Ym = null,
      Om = !1,
      Km = null,
      bm = 0;
    const tm = new Set;

    function Bm() {
      var kk;
      return !0 === (null !== (kk = Em) && void 0 !== kk ? kk : Ym) && !Om
    }

    function Nm() {
      for (const mk of [...tm]) try {
        mk()
      } catch (kk) {
        console.warn("A player report listener threw", kk)
      }
    }

    function Wm() {
      return null !== Km || null !== Em || performance.now() < bm || (Km = (0, wm.n)(am.Z).catch((kk => (console.warn("The player reports flag couldn't be read", kk), null))).then((kk => {
        Km = null;
        const mk = Bm();
        var Gk;
        null === kk || kk.Sj ? (bm = performance.now() + 6e4, Ym = null !== (Gk = null === kk || void 0 === kk ? void 0 : kk.on) && void 0 !== Gk ? Gk : null) : Em = kk.on, Bm() !== mk && Nm()
      }))), Bm()
    }

    function Vm(kk) {
      const {
        maxAttachments: mk,
        contentTypes: Gk
      } = function(kk) {
        return kk ? {
          maxAttachments: 2,
          contentTypes: sk
        } : {
          maxAttachments: 5,
          contentTypes: km
        }
      }(kk);
      return {
        maxFiles: mk,
        contentTypes: Gk,
        maxFileBytes: 10485760,
        minTextLength: 10,
        maxTextLength: 1e3
      }
    }

    function zm() {
      return Vm(function() {
        var kk;
        const mk = null === (kk = Hm.userContextManager.peekCurrentUserContext()) || void 0 === kk ? void 0 : kk.signedInAccountId();
        return void 0 === mk || null === mk
      }())
    }

    function Am(kk, mk) {
      let {
        kind: Gk,
        category: Qk,
        severity: hk,
        text: ck,
        files: xk
      } = kk;
      if (!(Gk in fk)) return "invalid";
      if (!fk[Gk].includes(Qk)) return "badCategory";
      if (! function(kk, mk) {
          return void 0 === mk || null === mk ? "bug" !== kk : rk.includes(mk)
        }(Gk, hk)) return "badSeverity";
      if (ck.length < mk.minTextLength) return "textTooShort";
      if (ck.length > mk.maxTextLength) return "textTooLong";
      if (xk.length > mk.maxFiles) return "tooManyAttachments";
      for (const Hk of xk) {
        if (!mk.contentTypes.includes(Hk.type)) return "attachmentTypeNotAllowed";
        if (Hk.size < 1) return "invalid";
        if (Hk.size > mk.maxFileBytes) return "attachmentTooLarge"
      }
      return null
    }
    async function ym(kk, mk) {
      const Gk = new Set,
        Qk = new Set;
      return await Promise.all(kk.map((async kk => {
        const hk = mk[kk.index];
        void 0 === hk || Qk.has(kk.index) || (Qk.add(kk.index), await async function(kk, mk) {
          try {
            const Gk = await fetch(kk.uploadUrl, {
                method: "PUT",
                headers: kk.headers,
                body: mk,
                credentials: "omit",
                referrerPolicy: "no-referrer",
                signal: (0, cm.A)(Qm.k + (0, Qm.m)(mk.size))
              }),
              Qk = Gk.ok || 412 === Gk.status;
            return Qk || console.warn(`A player report attachment's upload was answered ${Gk.status}`), Qk
          } catch (Gk) {
            return console.warn("A player report attachment didn't upload", Gk instanceof Error ? Gk.name : ""), !1
          }
        }(kk, hk) && Gk.add(kk.index))
      }))), mk.flatMap(((kk, mk) => Gk.has(mk) ? [] : [mk]))
    }

    function Fm(kk) {
      if (!(kk instanceof hm.b)) return {
        ok: !1,
        reason: "failed"
      };
      if (435 === kk.httpCode) {
        const mk = kk.responseBody,
          Gk = function(kk) {
            return "string" === typeof kk && Gm.includes(kk)
          }(null === mk || void 0 === mk ? void 0 : mk.reason) ? mk.reason : "invalid";
        return "disabled" === Gk ? (function() {
          const kk = Bm();
          Om = !0, kk && Nm()
        }(), {
          ok: !1,
          reason: Gk
        }) : "rateLimited" === Gk ? {
          ok: !1,
          reason: Gk
        } : {
          ok: !1,
          reason: "refused",
          refusal: Gk
        }
      }
      return 429 === kk.httpCode ? {
        ok: !1,
        reason: "rateLimited"
      } : 413 === kk.httpCode || 400 === kk.httpCode ? {
        ok: !1,
        reason: "refused",
        refusal: "invalid"
      } : {
        ok: !1,
        reason: "failed"
      }
    }

    function fm(kk) {
      return (0, Hm.postJsonWithMetricsCookiesAndJsonResponse)(`${xm.clientSideServerUrls.indexUrl}/index/player-report/submit`, kk, {
        retries: 0
      })
    }
    async function rm(kk) {
      try {
        if (!1 === Em || Om) return {
          ok: !1,
          reason: "disabled"
        };
        const Gk = {
            ...kk,
            text: kk.text.trim(),
            files: [...kk.files]
          },
          Qk = Am(Gk, zm());
        if (null !== Qk) return {
          ok: !1,
          reason: "refused",
          refusal: Qk
        };
        const hk = Gk.files.map((kk => ({
            contentType: kk.type,
            byteLength: kk.size
          }))),
          ck = await Dm(Gk.game).catch((kk => (console.warn("A player report's context couldn't be read", kk), {}))),
          xk = {
            kind: Gk.kind,
            category: Gk.category,
            text: Gk.text,
            attachments: hk,
            context: ck
          };
        let Hk;
        void 0 !== Gk.severity && (xk.severity = Gk.severity);
        try {
          Hk = await async function(kk) {
            const mk = jm(kk);
            try {
              return await fm(mk)
            } catch (Gk) {
              const Qk = jm(kk, 0);
              if (!(Gk instanceof hm.b) || 413 !== Gk.httpCode || JSON.stringify(Qk) === JSON.stringify(mk)) throw Gk;
              return await fm(Qk)
            }
          }(xk)
        } catch (mk) {
          return Fm(mk)
        }
        const Jk = !0 === Hk.attachmentsRefused,
          dk = Jk ? [] : await ym(Array.isArray(Hk.uploads) ? Hk.uploads : [], Gk.files);
        return {
          ok: !0,
          reportId: String(Hk.reportId),
          attachmentsFailed: dk.length,
          attachmentsRefused: Jk
        }
      } catch (Gk) {
        return console.warn("A player report couldn't be sent", Gk instanceof Error ? Gk.name : ""), {
          ok: !1,
          reason: "failed"
        }
      }
    }

    function sm() {
      const [kk, mk] = (0, Qk.useState)(Wm);
      return (0, Qk.useEffect)((() => {
        const kk = () => {
          mk(Wm())
        };
        return kk(), Gk = kk, tm.add(Gk), () => {
          tm.delete(Gk)
        };
        var Gk
      }), []), kk
    }
    var kG = Gk(38935),
      mG = Gk(38941),
      GG = Gk(1913),
      QG = Gk(1807),
      hG = Gk(1922),
      cG = Gk(2214),
      xG = Gk(10414),
      HG = Gk(38964),
      JG = Gk(4479),
      dG = Gk(1322);

    function ZG(kk) {
      let {
        setApplySettingsCallback: mk
      } = kk;
      const {
        clientEscMenuOptions: Gk
      } = (0, nk.o)(["clientEscMenuOptions"]), [hk, ck] = (0, Qk.useState)(!1), [xk, Hk] = (0, Qk.useState)(!1), [Jk, dk] = (0, Qk.useState)(6400), [Zk, jk] = (0, Qk.useState)(3600), [Mk, ek] = (0, Qk.useState)(!1), [Xk, Uk] = (0, Qk.useState)(!1);

      function gk(kk) {
        const mk = "screenshot" === kk ? Hk : ck;
        mk(!0);
        const Gk = Mk ? "normals" : Xk ? "depth" : null;
        HG.devTools.downloadScene(kk, {
          width: Jk,
          height: Zk,
          colouring: Gk
        }).catch((kk => {
          console.error("Couldn't download the scene", kk)
        })).finally((() => {
          mk(!1)
        }))
      }
      return (0, dG.jsxs)("div", {
        className: "DeveloperToolsCategory",
        children: [(0, dG.jsxs)("div", {
          className: "SettingBox",
          children: [(0, dG.jsx)("div", {
            className: "SettingLabel",
            children: "Console logs"
          }), (0, dG.jsx)(GG.d, {
            onClick: JG.e,
            children: "Open Console"
          })]
        }), (0, dG.jsx)(xG.b, {
          label: "Disable Ambient Occlusion",
          checked: Gk.disableAmbientOcclusion,
          onClick: kk => {
            nk.b.setClientEscMenuOptions({
              disableAmbientOcclusion: kk
            }), mk(xG.i)
          },
          circleInfoText: "Disables ambient occlusion which is the shadow effect that makes corners and crevices darker."
        }), HG.devTools.supports("ambientLight") && (0, dG.jsx)(xG.g, {
          name: "Ambient Lighting Intensity",
          min: 0,
          max: 1,
          step: .01,
          initValue: Gk.ambientLightIntensity,
          onChange: kk => {
            HG.devTools.setAmbientLightIntensity(kk).then((() => {
              nk.b.setClientEscMenuOptions({
                ambientLightIntensity: kk
              })
            })).catch((kk => {
              console.error("Couldn't set the ambient light", kk)
            }))
          },
          circleInfoText: "Sets the intensity of the white ambient light in the scene. The default is 0.5."
        }), HG.devTools.supports("weaponRaycasts") && (0, dG.jsx)(xG.b, {
          label: "Show Weapon Raycasts",
          checked: Gk.showWeaponRaycasts,
          onClick: kk => {
            nk.b.setClientEscMenuOptions({
              showWeaponRaycasts: kk
            })
          },
          circleInfoText: "Draws debug lines for the raw raycasts used by locally fired weapons."
        }), (0, dG.jsx)(xG.b, {
          label: "Hide Nametags",
          checked: Gk.hideNametags,
          onClick: kk => {
            nk.b.setClientEscMenuOptions({
              hideNametags: kk
            })
          },
          circleInfoText: "Hides nametags and the text boxes over entities, as the Hide UI key does with Hide UI Toggle on, whatever the replay viewer's Nametags box says. Stays on, across reloads, until unticked."
        }), HG.devTools.supports("sceneDownload") && (0, dG.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, dG.jsx)(xG.b, {
            label: "Apply normal-based coloring",
            checked: Mk,
            onClick: kk => {
              ek(kk), kk && Uk(!1)
            },
            circleInfoText: "Colors faces based on their normal direction (red=X, green=Y, blue=Z)."
          }), (0, dG.jsx)(xG.b, {
            label: "Apply depth-based coloring",
            checked: Xk,
            onClick: kk => {
              Uk(kk), kk && ek(!1)
            },
            circleInfoText: "Colors from white (near) to black (far) based on distance from camera. Only works for screenshot export."
          }), (0, dG.jsxs)("div", {
            className: "SettingBox DeveloperToolsCategoryScreenshotSettings",
            children: [(0, dG.jsx)("div", {
              className: "SettingLabel",
              children: "Screenshot size in pixels (width x height)"
            }), (0, dG.jsx)(cG.d, {
              className: "SettingsTextInput SmallTextLight",
              onValueChange: (kk, mk) => {
                const Gk = parseInt(kk) || 6400;
                dk(Gk)
              },
              placeholderText: "width",
              maxLength: 10,
              defaultValue: Jk.toString()
            }), (0, dG.jsx)("span", {
              children: "X"
            }), (0, dG.jsx)(cG.d, {
              className: "SettingsTextInput SmallTextLight",
              onValueChange: (kk, mk) => {
                const Gk = parseInt(kk) || 3600;
                jk(Gk)
              },
              placeholderText: "height",
              maxLength: 10,
              defaultValue: Zk.toString()
            }), (0, dG.jsxs)("div", {
              className: "DeveloperToolsCategoryExportButtons",
              children: [(0, dG.jsxs)(GG.d, {
                onClick: () => {
                  gk("screenshot")
                },
                disabled: xk,
                children: [xk && (0, dG.jsx)(hG.b, {}), "Download Screenshot"]
              }), (0, dG.jsxs)(GG.d, {
                onClick: () => {
                  gk("glb")
                },
                disabled: hk,
                children: [hk && (0, dG.jsx)(hG.b, {}), "Download GLB"]
              })]
            })]
          }), (0, dG.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: 'To download GLB of scene with textures you need to "Disable Block Texture Atlas" in graphic settings first (you will need to reload the page to apply the setting).'
          })]
        })]
      })
    }
    var jG = Gk(3940),
      MG = Gk(5766),
      nG = Gk(38811),
      eG = Gk(4899),
      XG = Gk(4915),
      UG = Gk(1494),
      gG = Gk(763),
      lG = Gk(1976),
      pG = Gk(4551);

    function qG() {
      const {
        t: kk
      } = (0, dk.F)(), {
        userContext: mk
      } = (0, ck.b)(), Gk = (0, lG.useNavigatePreserveSearch)();
      return (0, dG.jsxs)("div", {
        className: "AccountSettingsInGameNameRow",
        children: [(0, dG.jsx)("div", {
          className: "AccountSettingsInGameName",
          children: (0, UG.c)(mk.getPlayerName(), !Jk.featureFlags.canSeeRealPlayerNames)
        }), (0, dG.jsxs)(GG.ab, {
          className: "AccountSettingsEditName",
          title: kk("playerProfile:changeName"),
          onClick: () => {
            (0, pG.j)(), Gk((0, gG.d)({
              name: mk.getPlayerName()
            }), {
              state: pG.c
            })
          },
          children: [(0, dG.jsx)(QG.c, {
            name: "pen"
          }), " ", kk("general:edit")]
        })]
      })
    }
    var CG = Gk(4491),
      oG = Gk(2810),
      RG = Gk(2940),
      PG = Gk(38802),
      LG = Gk(1958),
      iG = Gk(450),
      IG = Gk(711),
      TG = Gk(4134),
      vG = Gk(2727),
      SG = Gk(6739),
      uG = Gk(1458),
      DG = Gk(4711),
      aG = Gk(1757),
      wG = Gk(4650),
      EG = Gk(5161);

    function YG(kk) {
      let {
        preview: mk
      } = kk;
      const {
        t: Gk
      } = (0, dk.F)(), Qk = (0, EG.f)(mk, "store:retiredRankRefundText"), hk = mk.premiumCurrency.toLocaleString();
      return (0, dG.jsx)(dG.Fragment, {
        children: Gk("store:retiredRankRefundText", {
          time: Qk,
          amount: hk,
          superFriendLimit: (0, uG.d)([IG.o.rank]),
          friendLimit: (0, uG.d)([])
        })
      })
    }

    function OG(kk, mk) {
      aG.NotificationProvider.showAlertPopup({
        title: kk,
        textOpts: mk,
        confirmText: "general:ok",
        unlockPointerKey: "retiredRankRefund"
      })
    }

    function KG(kk, mk, Gk) {
      const Qk = mk instanceof hm.b ? mk.errorMessageForUser : null;
      null === Qk && console.error(`Retired rank refund: ${kk} failed:`, mk), OG(null !== Qk && void 0 !== Qk ? Qk : Gk)
    }

    function bG(kk) {
      let {
        className: mk
      } = kk;
      const {
        t: Gk
      } = (0, dk.F)(), [hk, ck] = (0, Qk.useState)(!1);
      return (0, dG.jsx)(GG.f, {
        className: mk,
        loading: hk,
        analyticsClick: {
          id: "store.retired_rank_refund"
        },
        onClick: () => {
          ck(!0), async function() {
            let kk;
            try {
              kk = await (0, DG.i)()
            } catch (mk) {
              return void KG("loading the preview", mk, "store:rankCheckFailed")
            }
            if (!0 === await aG.NotificationProvider.showPromptPopup({
                title: "store:retiredRankRefundTitle",
                subtitle: (0, dG.jsx)(YG, {
                  preview: kk
                }),
                confirmText: "store:retiredRankRefundConfirm",
                cancelText: "general:cancel",
                unlockPointerKey: "retiredRankRefundConfirm"
              }).getResult()) try {
              const kk = await (0, DG.n)();
              (await Hm.userContextManager.getCurrentUserContext()).setRanks(kk.ranks), wG.premiumCurrencyWalletStore.refresh(), OG("store:retiredRankRefunded", {
                title: {
                  amount: kk.premiumCurrency.toLocaleString()
                }
              })
            } catch (mk) {
              KG("refunding", mk, "store:retiredRankRefundFailed")
            }
          }().finally((() => {
            ck(!1)
          }))
        },
        children: Gk("store:retiredRankRefund")
      })
    }
    var tG = Gk(4733),
      BG = Gk(6731),
      NG = Gk(6734);
    var WG = Gk(6597),
      VG = Gk(4904),
      zG = Gk(4793),
      AG = Gk(2711),
      yG = Gk(10023);
    var FG = Gk(5145);

    function fG(kk) {
      var mk;
      let {
        className: Gk
      } = kk;
      const {
        t: Qk
      } = (0, dk.F)(), hk = function() {
        const {
          userContext: kk
        } = (0, ck.b)(), {
          superRankInfo: mk
        } = kk, Gk = (0, iG.kc)(mk) ? mk.tier : null, Qk = null === Gk ? null : (0, IG.j)(Gk), hk = null === Qk ? null : {
          entitlementId: Qk,
          placementId: (0, TG.o)(IG.f.id).placementId,
          renewalPlacementIdOf: kk => (0, zG.b)({
            productId: kk
          }) ? AG.q : null
        }, xk = (0, yG.e)(hk, null !== Gk || kk.ranksMayChange);
        return {
          ...xk,
          tierId: null === xk.subscription ? null : Gk
        }
      }(), xk = null === hk.tierId ? "" : Qk((0, TG.o)(hk.tierId).nameKey), Hk = null === (mk = hk.subscription) || void 0 === mk ? void 0 : mk.info, Jk = void 0 !== Hk && (0, zG.b)({
        productId: (0, yG.d)(Hk)
      });
      return (0, dG.jsx)(FG.i, {
        management: hk,
        name: xk,
        weeklyName: Jk ? Qk("store:weeklyPlan", {
          rank: xk
        }) : null,
        className: Gk
      })
    }
    var rG = Gk(5128),
      sG = Gk(3231),
      kQ = Gk(4684),
      mQ = Gk(2672),
      GQ = Gk(4761),
      QQ = Gk(4658),
      hQ = Gk(2122),
      cQ = Gk(4810),
      xQ = Gk(5136),
      HQ = Gk(5112);

    function JQ(kk) {
      const {
        t: mk,
        selectedLanguage: Gk
      } = (0, dk.F)(), {
        userContext: hk
      } = (0, ck.b)(), {
        superRankInfo: xk
      } = hk, Hk = (0, mQ.usePurchasesAllowed)(), Jk = kk && ((0, iG.kc)(xk) || hk.ranksMayChange) && Hk, {
        accountId: Zk,
        data: jk
      } = (0, QQ.h)(cQ.c, Jk);
      if ((0, Qk.useEffect)((() => {
          if (Jk) return cQ.c.watchAccount(), cQ.c.refreshOnPush(hQ.d, "billing")
        }), [Jk]), !Jk || !(0, iG.kc)(xk) || null === jk || Zk !== hk.whamm) return null;
      const Mk = (0, IG.j)(xk.tier),
        nk = null === Mk ? null : (0, HQ.b)(jk, Mk, Date.now());
      if (null === nk) return null;
      const ek = nk.renews ? "store:renewsOn" : "store:endsOn",
        Xk = (0, dk.e)(Gk.code, ek, nk.at, {
          year: "numeric",
          month: "short",
          day: "numeric"
        }),
        Uk = (0, mQ.getBillingStore)(),
        gk = null !== Uk && (0, GQ.j)(Uk) ? (0, xQ.k)(jk, Uk) : null;
      return {
        text: mk(ek, {
          date: Xk
        }),
        manageUrl: gk
      }
    }
    var dQ = Gk(5267),
      ZQ = Gk(5334),
      jQ = Gk(1291),
      MQ = Gk.n(jQ);

    function nQ(kk) {
      let {
        subscribable: mk,
        days: Gk,
        price: hk,
        buying: ck,
        onBuyDays: xk
      } = kk;
      const {
        t: Hk
      } = (0, dk.F)(), [Jk, Zk] = (0, Qk.useState)(mQ.subscriptionsSold), jk = (0, dQ.f)(mk && Jk), Mk = mk && Jk && !jk;
      return (0, dG.jsxs)(dG.Fragment, {
        children: [mk && (0, dG.jsx)("div", {
          className: "AccountSettingsHyperRankSubscribe",
          children: (0, dG.jsx)(ZQ.b, {
            onOfferedChange: Zk,
            source: "accountSettings"
          })
        }), Mk && (0, dG.jsx)(dQ.c, {
          days: Gk,
          price: hk,
          disabled: ck,
          onClick: xk
        }), !Mk && (0, dG.jsxs)(GG.k, {
          className: MQ()("AccountSettingsHyperRankProlong", {
            GemSalientB: jk
          }),
          loading: ck,
          onClick: xk,
          children: [(0, dG.jsx)(TG.h, {}), Hk("settingsMenu:getSuperRankAdditionalDaysPremiumCurrency", {
            days: Gk,
            price: hk
          })]
        })]
      })
    }
    var eQ = Gk(1500),
      XQ = Gk(38818),
      UQ = Gk(5688),
      gQ = Gk(4199);

    function lQ() {
      const {
        t: kk
      } = (0, dk.F)(), {
        data: mk,
        failed: Gk
      } = (0, QQ.h)(UQ.i, !0);
      return 0 === (null === mk || void 0 === mk ? void 0 : mk.length) || null === mk && !Gk ? null : (0, dG.jsxs)("div", {
        className: "SettingBox AccountSettingsPaymentHistory",
        children: [(0, dG.jsx)("div", {
          className: "AccountSettingsLabel",
          children: kk("paymentHistory:title")
        }), null === mk && Gk && (0, dG.jsx)("div", {
          className: "AccountSettingsPaymentHistoryError",
          children: kk("paymentHistory:loadFailed")
        }), null !== mk && (0, dG.jsx)("ul", {
          className: "PaymentHistoryList",
          children: mk.map((mk => (0, dG.jsxs)("li", {
            className: "PaymentHistoryEntry",
            children: [(0, dG.jsx)(gQ.c, {
              entry: mk
            }), (0, dG.jsxs)("div", {
              className: "PaymentHistoryEntryText",
              children: [(0, dG.jsx)("div", {
                children: (0, gQ.e)(kk, mk)
              }), (0, dG.jsxs)("div", {
                className: "PaymentHistoryEntryDate",
                children: [new Date(mk.at).toLocaleDateString(), "number" === typeof mk.orderId && ` \xb7 ${kk("paymentHistory:order",{orderId:mk.orderId})}`]
              })]
            })]
          }, (0, UQ.e)(mk))))
        })]
      })
    }
    var pQ = Gk(2702),
      qQ = Gk(5104),
      CQ = Gk(10009),
      oQ = Gk(10014),
      RQ = Gk(10021),
      PQ = Gk(10049),
      LQ = Gk(3184),
      iQ = Gk(10025),
      IQ = Gk(4204),
      TQ = Gk(10045);

    function vQ() {
      return pQ.h ? (0, dG.jsx)(SQ, {}) : null
    }

    function SQ() {
      var kk, mk;
      const {
        t: Gk
      } = (0, dk.F)(), {
        data: Qk,
        failed: hk
      } = (0, CQ.j)(), ck = (0, yG.e)(oQ.o, !0), xk = null !== (kk = null === Qk || void 0 === Qk ? void 0 : Qk.active) && void 0 !== kk ? kk : [], Hk = (0, RQ.e)(ck), Jk = (0, oQ.n)(ck.subscription, null !== (mk = null === Hk || void 0 === Hk ? void 0 : Hk.movingTo) && void 0 !== mk ? mk : null, xk), Zk = null !== Qk && (Qk.ownedCores > 0 || xk.length > 0) || null !== ck.subscription && (null !== Qk || hk), jk = null !== Qk && ck.loaded && !Zk, Mk = (0, TQ.f)(jk);
      return Zk || null !== Mk ? (0, dG.jsxs)("div", {
        className: "SettingBox AccountSettingsMemberCores",
        children: [(0, dG.jsxs)("div", {
          className: "AccountSettingsLabel AccountSettingsLabelMemberCores",
          children: [(0, dG.jsx)(IQ.e, {}), Gk("memberCores:planName"), null !== Qk && Qk.ownedCores > 0 && (0, dG.jsxs)("div", {
            className: "AccountSettingsMemberCoresFree",
            children: ["(", Gk("memberCores:freeCount", {
              free: String(Qk.freeCores),
              owned: String(Qk.ownedCores)
            }), ")"]
          })]
        }), null !== Mk && (0, dG.jsxs)(dG.Fragment, {
          children: [(0, dG.jsx)("div", {
            className: "SettingNote",
            children: Gk("memberCores:getNote")
          }), (0, dG.jsx)("div", {
            className: "AccountSettingsMemberCoresActions",
            children: (0, dG.jsxs)(GG.k, {
              className: "AccountSettingsMemberCoresAction",
              to: LQ.f,
              analyticsClick: {
                id: "settings.member_cores",
                value: "get"
              },
              onClick: ek.d,
              children: [(0, dG.jsx)(IQ.e, {}), Gk("memberCores:fromPrice", {
                price: (0, qQ.h)(Gk, Mk.smallestPlan, "long")
              })]
            })
          })]
        }), Zk && (0, dG.jsxs)(dG.Fragment, {
          children: [(0, dG.jsx)(iQ.b, {
            management: ck,
            backsMemberships: null === Qk || xk.length > 0
          }), null === Qk && (0, dG.jsx)("div", {
            className: "SettingNote",
            children: Gk("memberCores:loadFailed")
          }), xk.length > 0 && (0, dG.jsxs)("div", {
            className: "AccountSettingsMemberCoresList",
            children: [(0, CQ.f)(Qk, ck) && (0, dG.jsx)("div", {
              className: "SettingNote",
              children: Gk("memberCores:coresEnded")
            }), xk.map((kk => {
              var mk;
              return (0, dG.jsx)(PQ.c, {
                delegation: kk,
                endsAt: null !== (mk = Jk.get(kk.delegationId)) && void 0 !== mk ? mk : null,
                compact: !0
              }, kk.delegationId)
            }))]
          }), (0, dG.jsx)("div", {
            className: "AccountSettingsMemberCoresActions",
            children: (0, dG.jsx)(GG.f, {
              className: "AccountSettingsMemberCoresAction",
              to: LQ.f,
              analyticsClick: {
                id: "settings.member_cores",
                value: "mine"
              },
              onClick: ek.d,
              children: Gk("memberCores:title")
            })
          })]
        })]
      }) : null
    }
    var uQ = Gk(2948),
      DQ = Gk(38973),
      aQ = Gk(38975);

    function wQ() {
      aG.NotificationProvider.showCustomPopup({
        body: kk => (0, dG.jsx)(aQ.c, {
          initialCode: null,
          onSpend: () => {
            kk(), (0, sG.p)({
              mode: "self",
              source: "giftCardRedeem"
            })
          }
        }),
        middleScreenPopupClassName: "GiftCardRedeemPopup",
        ignoreBackgroundPress: !0,
        unlockPointerKey: "GiftCardRedeemPopup"
      })
    }

    function EQ() {
      const {
        t: kk
      } = (0, dk.F)();
      return (0, DQ.g)() ? (0, dG.jsxs)("div", {
        className: "SettingBox",
        children: [(0, dG.jsx)("div", {
          className: "AccountSettingsLabel",
          children: kk("giftCardRedeem:settingsLabel")
        }), (0, dG.jsx)(uQ.b, {
          onClick: wQ,
          children: kk("giftCardRedeem:link")
        })]
      }) : null
    }
    var YQ = Gk(5347),
      OQ = Gk(1473),
      KQ = Gk(7216),
      bQ = Gk(1104),
      tQ = Gk(1707),
      BQ = Gk(2983),
      NQ = Gk(4425);
    const WQ = {
      appStore: {
        name: xQ.r.appStore,
        ...gk.sc.appStore
      },
      googlePlay: {
        name: xQ.r.googlePlay,
        ...gk.sc.googlePlay
      },
      discord: {
        name: xQ.r.discord,
        ...gk.sc.discord
      }
    };

    function VQ(kk) {
      let {
        warnings: mk,
        subscriptions: Gk
      } = kk;
      const {
        t: Qk
      } = (0, dk.F)();
      return (0, dG.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [mk.map((kk => (0, dG.jsx)("div", {
          className: "DeleteAccountSubtitleWarning",
          children: Qk(kk)
        }, kk))), null === Gk && (0, dG.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: Qk("auth:deleteAccountSubscriptionsLoadFailed")
        }), null !== Gk && Gk.length > 0 && (0, dG.jsxs)(dG.Fragment, {
          children: [(0, dG.jsx)("div", {
            className: "DeleteAccountSubtitleNote",
            children: Qk("auth:deleteAccountStoreSubscriptions")
          }), (0, dG.jsx)(NQ.b, {
            className: "DeleteAccountSubtitleLinks",
            links: Gk.map((kk => {
              let {
                store: mk,
                managementUrl: Gk
              } = kk;
              return {
                ...WQ[mk],
                url: Gk
              }
            }))
          })]
        })]
      })
    }

    function zQ(kk) {
      let {
        deletion: mk
      } = kk;
      const {
        t: Gk,
        selectedLanguage: Qk
      } = (0, dk.F)(), hk = kk => null === kk ? "" : (0, dk.e)(Qk.code, mk.message, kk, {
        dateStyle: "medium"
      });
      return (0, dG.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [Gk(mk.message, {
          date: hk(mk.erasesAt),
          until: hk(mk.keptUntil),
          reviewDate: hk(mk.reviewAt)
        }), (0, dG.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: Gk("auth:accountDeletionFooter")
        })]
      })
    }
    var AQ = Gk(7239);

    function yQ() {
      const {
        userContext: kk,
        isUserContextUpdating: mk
      } = (0, ck.b)(), {
        t: Gk
      } = (0, dk.F)(), [hk, xk] = (0, Qk.useState)(!1), [Hk, Zk] = (0, Qk.useState)(null), [jk, Mk] = (0, Qk.useState)(null), ek = (0, BQ.b)(), Xk = mk || hk, Uk = hk || mk && (null === jk || void 0 === jk ? void 0 : jk.account) === kk.whamm;
      return (0, dG.jsxs)("div", {
        className: "AccountSettingsDeleteAccount",
        children: [(0, dG.jsxs)(uQ.b, {
          onClick: async function() {
            if (!hk) {
              xk(!0);
              try {
                const mk = await async function() {
                  const [mk, Qk] = await Promise.all([(0, xQ.e)(), fQ(kk)]);
                  if (!ek.current) return OQ.d.ok();
                  const hk = (0, UG.c)(kk.getPlayerName(), !Jk.featureFlags.canSeeRealPlayerNames);
                  if (!0 !== await aG.NotificationProvider.showPromptPopup({
                      title: "auth:deleteAccountPopupTitleNamed",
                      textOpts: {
                        title: {
                          playerName: hk
                        }
                      },
                      subtitle: (0, dG.jsx)(VQ, {
                        warnings: FQ(kk.hasLogin(), Qk),
                        subscriptions: mk
                      }),
                      confirmText: "auth:deleteAccount",
                      tone: "destructive",
                      typedConfirm: Qk ? Gk("auth:deleteAccountTypedConfirm", {
                        playerName: hk
                      }) : void 0,
                      confirmTooltip: "auth:deleteAccountPopupConfirmTooltip",
                      cancelText: "general:cancel",
                      cancelTooltip: "auth:deleteAccountPopupCancelTooltip"
                    }).getResult()) return OQ.d.ok();
                  const ck = await (0, Hm.postJsonWithMetricsCookiesAndJsonResponse)(`${xm.clientSideServerUrls.indexUrl}/index/metrics/revoke-cookies`, {
                    gameState: nk.b.get("gameState")
                  }, {
                    retries: 3
                  }, kk.getMetricsCookies());
                  if (ck.error) return OQ.d.error(ck.error);
                  const {
                    deletion: xk
                  } = ck;
                  return await aG.NotificationProvider.showAlertPopup({
                    title: "auth:accountDeletionTitle",
                    subtitle: (0, dG.jsx)(zQ, {
                      deletion: xk
                    }),
                    confirmText: "general:ok"
                  }).getResult(), (0, pk.isDiscordClient)() && (0, tQ.v)("User deleted their account"), AQ.b.stopRecordingHere("the player deleted their account", {
                    forget: !0
                  }), Mk({
                    account: kk.whamm
                  }), (0, KQ.d)(kk.whamm, {
                    keepStoredGuest: !0
                  }), OQ.d.ok()
                }(), Qk = mk.isError() ? mk.asError().message : null;
                Zk(Qk)
              } catch (mk) {
                console.error("Failed to delete account:", mk), Zk(Gk("auth:genericDeleteAccountError"))
              }
              xk(!1)
            }
          },
          className: "AccountSettingsDeleteAccountLink",
          disabled: Xk,
          children: [Gk("auth:deleteAccount"), Uk ? (0, dG.jsx)("span", {
            className: "DeletingAccountLoader",
            children: (0, dG.jsx)(hG.b, {})
          }) : (0, dG.jsx)(QG.c, {
            name: "arrow-up-right-from-square"
          })]
        }), Hk && (0, dG.jsx)("div", {
          className: "DeleteAccountError",
          children: Hk
        })]
      })
    }

    function FQ(kk, mk) {
      const Gk = kk ? ["auth:deleteAccountPromptWarning"] : [mk ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"];
      return (0, pk.isDiscordClient)() ? [...Gk, "auth:discordActivityKickWarning"] : Gk
    }
    async function fQ(kk) {
      try {
        const {
          accountCreatedAt: mk
        } = await (0, bQ.o)(LG.b.getPlayerProfile(kk, {
          lowerCaseName: kk.getPlayerName().toLowerCase()
        }), 5e3, "The player's profile got no answer in 5 s");
        return null !== mk && Date.now() - mk >= 7 * iG.h
      } catch (mk) {
        return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", mk), !0
      }
    }
    var rQ = Gk(5442),
      sQ = Gk(6561),
      kh = Gk(6555);

    function mh() {
      const {
        t: kk
      } = (0, dk.F)(), {
        blockNonFriends: mk
      } = (0, nk.o)(["blockNonFriends"]), {
        userContext: Gk
      } = (0, ck.b)(), [hk, xk] = (0, Qk.useState)(!1), [Hk, Jk] = (0, Qk.useState)(!1);
      return (0, dG.jsx)(xG.b, {
        label: kk("settingsMenu:blockNonFriends"),
        circleInfoText: kk("settingsMenu:blockNonFriendsInfo"),
        note: Hk ? kk("settingsMenu:blockNonFriendsFailed") : void 0,
        checked: mk,
        disabled: hk,
        onClick: kk => {
          (0, Ek.reportAnalyticsClick)({
            id: "social.block_non_friends",
            value: kk ? "on" : "off"
          }), xk(!0), Jk(!1), LG.b.setBlockNonFriends(Gk, kk).then((() => {
            nk.b.set({
              blockNonFriends: kk
            })
          })).catch((kk => {
            console.error("[BlockNonFriendsCheckbox] Failed to change blocking non-friends", kk), Jk(!0)
          })).finally((() => {
            xk(!1)
          }))
        }
      })
    }

    function Gh() {
      const {
        t: kk
      } = (0, dk.F)(), {
        data: mk,
        failed: Gk
      } = (0, QQ.h)(rQ.c, !0), Qk = null === mk ? null : (0, rQ.e)(mk);
      return (0, dG.jsxs)(dG.Fragment, {
        children: [(0, dG.jsx)(mh, {}), (0, dG.jsxs)("div", {
          className: "SettingBox BlockedAndIgnoredPlayers",
          children: [(0, dG.jsx)("div", {
            className: "AccountSettingsLabel",
            children: kk("settingsMenu:blockedAndIgnoredPlayers")
          }), null === Qk && !Gk && (0, dG.jsx)(hG.b, {}), null === Qk && Gk && (0, dG.jsxs)("div", {
            className: "BlockedAndIgnoredPlayersError",
            children: [kk("settingsMenu:blockedAndIgnoredPlayersLoadFailed"), (0, dG.jsx)(GG.d, {
              className: "SmallTextLight",
              onClick: () => {
                rQ.c.refresh()
              },
              children: kk("general:tryAgain")
            })]
          }), 0 === (null === Qk || void 0 === Qk ? void 0 : Qk.length) && (0, dG.jsx)("div", {
            className: "BlockedAndIgnoredPlayersEmpty",
            children: kk("settingsMenu:noBlockedOrIgnoredPlayers")
          }), null !== Qk && Qk.length > 0 && (0, dG.jsx)("ul", {
            className: "BlockedAndIgnoredPlayersList",
            children: Qk.map((mk => {
              let {
                name: Gk,
                exclusion: Qk
              } = mk;
              const hk = kh.f[Qk];
              return (0, dG.jsxs)("li", {
                className: "BlockedAndIgnoredPlayer",
                children: [(0, dG.jsx)("div", {
                  className: "BlockedAndIgnoredPlayerName",
                  children: Gk
                }), (0, dG.jsx)(GG.f, {
                  className: "SmallTextLight",
                  onClick: () => {
                    (0, sQ.g)(hk, Gk, {
                      chatMessage: null
                    })
                  },
                  children: kk(kh.j[hk].text)
                })]
              }, Gk)
            }))
          })]
        })]
      })
    }
    const Qh = (0, Qk.memo)((function(kk) {
      var mk;
      let {
        inGame: Gk
      } = kk;
      const {
        t: hk,
        selectedLanguage: xk
      } = (0, dk.F)(), {
        hideSocialLocationFrom: Hk
      } = (0, nk.o)(["hideSocialLocationFrom"]), Zk = (0, mQ.usePurchasesAllowed)(), jk = (0, YQ.g)();
      (0, VG.j)();
      const Mk = (0, jG.e)(),
        {
          userContext: ek,
          isUserContextUpdating: Xk
        } = (0, ck.b)();
      (0, CG.i)();
      const Uk = (0, iG.Yb)((0, dk.o)(xk.code, "general:timeLeft"), ek.superRankInfo),
        gk = null === (mk = JQ(!0)) || void 0 === mk ? void 0 : mk.text,
        lk = Date.now(),
        pk = (0, vG.h)(lk),
        qk = (0, TG.t)(lk),
        Ck = (0, vG.g)(lk),
        Rk = (0, TG.o)(pk.id),
        {
          purchasing: Pk,
          error: Lk,
          purchase: ik
        } = (0, eG.c)(XG.d),
        Ik = Ck && (0, dG.jsxs)(GG.k, {
          className: "AccountSettingsHyperRankProlong",
          onClick: () => {
            (0, kQ.e)({
              productId: qk.id,
              start: "ask",
              source: "accountSettings"
            })
          },
          children: [(0, dG.jsx)(TG.h, {}), hk(Rk.giftKey)]
        }),
        Tk = (0, TG.l)(ek.getPlayerRanks(), lk),
        vk = (0, TG.p)(ek.superRankInfo, lk),
        Sk = function() {
          var kk;
          return (0, tG.c)(am.kb, (null !== (kk = (0, NG.g)()) && void 0 !== kk ? kk : BG.j).settingsLine)
        }(),
        uk = (0, WG.b)(null !== vk && void 0 !== vk ? vk : lk, "superRankEnds:settingsLine"),
        Dk = pk.id !== IG.o.id || (0, iG.kc)(ek.superRankInfo),
        ak = Dk && !Tk && (0, iG.kc)(ek.superRankInfo) ? ek.superRankInfo : null,
        wk = Uk ? hk("general:timeLeft", {
          time: Uk
        }) : !(Dk && Zk) && gk,
        [Yk, Ok] = (0, Qk.useState)(!1),
        Kk = (0, Qk.useRef)(null);
      (0, MG.e)(Kk, Gk);
      const bk = (0, oG.e)({
          showProgressUpdateMessage: !0,
          enabled: !0
        }),
        tk = ek !== Hm.NULL_USER_CONTEXT && !ek.isLoggedIn() && 0 !== (null === bk || void 0 === bk ? void 0 : bk.length),
        [Bk, Nk] = (0, Qk.useState)([]),
        [Wk, Vk] = (0, Qk.useState)(!1),
        zk = ek.playerHasRank("youtuber"),
        Ak = (0, Qk.useCallback)((() => LG.b.getPlayerProfile(ek, {
          lowerCaseName: ek.getPlayerName().toLowerCase()
        }).then((kk => {
          Nk(kk.socialLinks)
        })).catch((kk => {
          console.error("Failed to refresh social links", kk)
        }))), [ek]);
      (0, Qk.useEffect)((() => {
        const kk = setInterval(Mk, 1e3);
        return () => {
          clearInterval(kk)
        }
      }), [Mk]), (0, Qk.useEffect)((() => {
        if (!zk || Xk) return;
        let kk = !1;
        return Vk(!0), Nk([]), LG.b.getPlayerProfile(ek, {
          lowerCaseName: ek.getPlayerName().toLowerCase()
        }).then((mk => {
          kk || Nk(mk.socialLinks)
        })).catch((kk => {
          console.error("Failed to load social links", kk)
        })).finally((() => {
          kk || Vk(!1)
        })), () => {
          kk = !0
        }
      }), [zk, Xk, ek]);
      const yk = (0, dG.jsxs)("div", {
        className: "AccountSettingsLabel AccountSettingsNameLabel",
        children: [hk("homePage:discordNamePopupTitle"), (0, dG.jsxs)(lG.LinkPreserveSearch, {
          className: "AccountSettingsViewProfile",
          to: (0, gG.d)({
            name: ek.getPlayerName()
          }),
          showPress: !0,
          ...(0, CG.d)(ek, {
            closeMenus: !Gk,
            plainClicksOnly: !0
          }),
          children: [(0, dG.jsx)(QG.c, {
            name: "arrow-up-right-from-square"
          }), " ", hk(Gk ? "profileCard:viewProfileLeavesGame" : "profileCard:viewProfile")]
        })]
      });
      return (0, dG.jsxs)("div", {
        className: "SettingsMenuRightInner AccountSettings",
        children: [Gk && (0, dG.jsx)(eQ.c, {
          level: 3,
          className: "AccountSettingsInGameWarning",
          children: hk("settingsMenu:accountSettingsInGameWarning")
        }), Gk && (0, dG.jsxs)("div", {
          className: "SettingBox AccountSettingsInGameProfile SmallTextLight",
          children: [yk, (0, dG.jsx)(qG, {})]
        }), (0, dG.jsxs)("div", {
          ref: Kk,
          className: MQ()("AccountSettingsLockable", {
            AccountSettingsLocked: Gk
          }),
          "data-pad-ignore": Gk || void 0,
          children: [!Gk && (0, dG.jsxs)("div", {
            className: "SettingBox SetAccountNameDiv SmallTextLight",
            children: [yk, (0, dG.jsx)(PG.b, {})]
          }), (0, dG.jsx)(xG.b, {
            label: (() => {
              if ((0, uG.q)(Hk)) {
                const kk = (0, dk.o)(xk.code, "general:timeLeft"),
                  mk = (0, iG.V)(kk, Date.now(), Hk + uG.m);
                return `${hk("settingsMenu:hideSocialLocation")} (${hk("general:timeLeft",{time:mk})})`
              }
              return hk("settingsMenu:hideSocialLocation")
            })(),
            onClick: () => {
              const kk = !(0, uG.q)(Hk);
              (0, Ek.reportAnalyticsClick)({
                id: "social.hide_location",
                value: kk ? "on" : "off"
              }), Ok(!0), LG.b.setHideSocialLocation(ek, kk).then((() => {
                nk.b.set({
                  hideSocialLocationFrom: kk ? Date.now() : null
                })
              })).finally((() => {
                Ok(!1)
              }))
            },
            checked: (0, uG.q)(Hk),
            disabled: Yk
          }), zk && (0, dG.jsxs)("div", {
            className: "SettingBox AccountSettingsSocialLinks",
            children: [(0, dG.jsx)("div", {
              className: "AccountSettingsLabel",
              children: hk("settingsMenu:socialLinks")
            }), Wk && (0, dG.jsx)(hG.b, {}), !Wk && (0, dG.jsx)(XQ.d, {
              socialLinks: Bk,
              editable: !0,
              userContext: ek,
              onLinksUpdated: Ak
            })]
          }), !Gk && (0, dG.jsxs)("div", {
            className: "SettingBox",
            children: [(0, dG.jsx)("div", {
              className: "AccountSettingsLabel",
              children: hk(tk ? "auth:loginOrSwitchAccount" : "auth:login")
            }), (0, dG.jsx)(RG.d, {
              showProgressUpdateMessage: !0,
              withLostAccountLink: !0
            }), (0, nG.d)(ek) && (0, dG.jsxs)(dG.Fragment, {
              children: [(0, dG.jsx)("div", {
                className: "AccountSettingsLoginDivider"
              }), (0, dG.jsx)(nG.c, {
                className: "AccountSettingsSignedInButton"
              })]
            }), (0, dG.jsx)(yQ, {})]
          }), Gk && (0, dG.jsx)(yQ, {}), null !== ak && (0, dG.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, dG.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: (0, dG.jsx)(TG.e, {
                tierId: ak.tier
              })
            }), (0, dG.jsx)(fG, {})]
          }), !Tk && Zk && (0, dG.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, dG.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: (0, dG.jsx)(TG.e, {
                tierId: pk.id
              })
            }), null !== vk && (0, dG.jsx)(SG.e, {
              className: "AccountSettingsHyperRankRetired SmallTextBold",
              until: vk,
              timeLeft: Sk ? uk : void 0
            }), (0, dG.jsxs)("div", {
              className: "AccountSettingsHyperRankProlongContainer",
              children: [(0, dG.jsxs)(GG.k, {
                className: "AccountSettingsHyperRankProlong",
                onClick: () => {
                  (0, sG.p)({
                    mode: "self",
                    source: "accountSettings",
                    openItem: "superRank"
                  })
                },
                children: [(0, dG.jsx)(TG.h, {}), hk(null !== vk ? "store:upgradeToHyperRank" : Rk.getKey)]
              }), null !== vk && (0, dG.jsx)(bG, {
                className: "AccountSettingsHyperRankProlong"
              }), Ik]
            }), (0, dG.jsx)(YQ.b, {
              ...jk
            })]
          }), Tk && (0, dG.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, dG.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: [(0, dG.jsx)(TG.e, {
                tierId: pk.id
              }), wk && (0, dG.jsxs)("div", {
                className: "AccountSettingsHyperRankTimeLeft",
                children: ["(", wk, ")"]
              })]
            }), Dk && (0, dG.jsx)(fG, {}), Zk && Ck && (0, dG.jsxs)("div", {
              className: "AccountSettingsHyperRankProlongContainer",
              children: [!(0, iG.kc)(ek.superRankInfo) && (0, dG.jsx)(nQ, {
                subscribable: pk.id === IG.f.id,
                days: qk.product.days,
                price: qk.price,
                buying: Pk,
                onBuyDays: () => {
                  ik(qk.id, "accountSettings")
                }
              }), Ik]
            }), Lk && (0, dG.jsx)("div", {
              className: "AccountSettingsHyperRankProlongError SmallTextBold",
              children: hk(Lk)
            }), (0, dG.jsx)(YQ.b, {
              ...jk
            })]
          }), (0, dG.jsx)(rG.e, {
            className: "SettingBox",
            labelClassName: "AccountSettingsLabel"
          }), (0, dG.jsx)(vQ, {}), (0, dG.jsx)(EQ, {}), (0, dG.jsx)(lQ, {}), Jk.featureFlags.useSocialFeatures && (0, dG.jsx)(Gh, {})]
        })]
      })
    }));
    var hh = Gk(38996),
      ch = Gk(5296),
      xh = Gk(39012),
      Hh = Gk(2629),
      Jh = Gk(13003),
      dh = Gk(39014);

    function Zh() {
      const {
        t: kk
      } = (0, dk.F)();
      return (0, Hh.l)("localPlayerAlive") ? (0, dG.jsx)(Jh.c, {
        icon: "camera-alt",
        title: kk("screenshotMode:title"),
        sub: kk("screenshotMode:entrySub"),
        onClick: dh.f
      }) : null
    }
    var jh = Gk(39021),
      Mh = Gk(39025);
    const nh = [.8, .9, 1, 1.1, 1.25];

    function eh(kk, mk) {
      if (null !== kk && "site" !== kk) return mk("disableChat" === kk ? "settingsMenu:chatOffOnCrazyGames" : "settingsMenu:chatUnavailable")
    }
    const Xh = (0, Qk.memo)((function(kk) {
      let {
        inGame: mk
      } = kk;
      const {
        t: Gk,
        selectedLanguage: Qk
      } = (0, dk.F)(), {
        clientEscMenuOptions: hk,
        showDebugOverlay: ck,
        isTouchScreen: xk
      } = (0, nk.o)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), Zk = (0, Hk.n)("hideCoordinates"), jk = (0, xh.g)(), Mk = (0, Mh.h)(hk, xk);
      let ek = "settingsMenu:showCoordinates",
        Xk = "settingsMenu:showChunkCoordinates";

      function Uk(kk) {
        const mk = new Intl.DisplayNames([kk], {
          type: "language"
        }).of(kk);
        return mk.charAt(0).toUpperCase() + mk.slice(1)
      }
      return Zk && (ek = "settingsMenu:showCoordinatesHidden", Xk = "settingsMenu:showChunkCoordinatesHidden"), (0, dG.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [mk && Jk.featureFlags.canUseInviteLinks && (0, dG.jsxs)("div", {
          className: "SettingBox",
          children: [(0, dG.jsx)("div", {
            className: "SettingsMenuInviteHeader",
            children: Gk("settingsMenu:inviteLink")
          }), (0, dG.jsx)(hh.g, {})]
        }), (0, dG.jsxs)("div", {
          className: "SettingBox",
          children: [(0, dG.jsx)("div", {
            className: "SliderText SettingsMenuLanguageLabel",
            children: Gk("settingsMenu:language")
          }), (0, dG.jsx)(ch.b, {
            options: Object.entries(dk.i).map((kk => {
              let [mk, Gk] = kk;
              return {
                label: (0, dG.jsxs)("div", {
                  className: "SettingsMenuLanguageOption",
                  children: [(0, dG.jsx)("img", {
                    src: Gk.flagImg,
                    alt: "flag"
                  }), (0, dG.jsxs)("span", {
                    children: [Uk(mk), " ", (0, dG.jsxs)("span", {
                      className: "SettingsMenuLanguageOptionCode",
                      children: ["(", mk, ")"]
                    })]
                  })]
                }),
                value: mk
              }
            })),
            value: Qk.code,
            onChange: kk => {
              qm.e.get().setCurrentLanguage(kk.value)
            }
          })]
        }), (0, dG.jsx)(xG.c, {
          label: Gk("settingsMenu:uiSize"),
          options: nh.map((kk => ({
            value: String(kk),
            label: `${Math.round(100*kk)}%`
          }))),
          value: String(hk.uiSize),
          onChange: kk => {
            nk.b.setClientEscMenuOptions({
              uiSize: Number(kk)
            })
          },
          circleInfoText: Gk("settingsMenu:uiSizeInfo")
        }), mk && xk && (0, jh.e)() && (0, dG.jsx)(Zh, {}), !(0, Jk.isMobileApp)() && (0, Pm.l)() && Jk.featureFlags.useForceRotateForceFullscreenOverlay && (0, dG.jsx)(xG.b, {
          label: Gk("settingsMenu:disableFullscreenMode"),
          checked: hk.disableFullscreen,
          onClick: kk => {
            nk.b.setClientEscMenuOptions({
              disableFullscreen: kk
            })
          }
        }), (0, dG.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, dG.jsx)(xG.b, {
            label: Gk(ek),
            checked: hk.showCoordinates,
            onClick: kk => {
              nk.b.setClientEscMenuOptions({
                showCoordinates: kk
              })
            },
            disabled: Zk
          }), (0, dG.jsx)(xG.b, {
            label: Gk(Xk),
            checked: hk.showChunkCoordinates,
            onClick: kk => {
              nk.b.setClientEscMenuOptions({
                showChunkCoordinates: kk
              })
            },
            disabled: Zk
          }), (0, dG.jsx)(xG.b, {
            label: Gk("settingsMenu:showFps"),
            checked: hk.showFPS,
            onClick: kk => {
              nk.b.setClientEscMenuOptions({
                showFPS: kk
              })
            }
          }), hk.experimentalNewHud && (0, dG.jsx)(xG.c, {
            label: Gk("hudInfo:position"),
            options: gk.Ib.filter((kk => (0, Mh.e)(kk, xk))).map((kk => ({
              value: kk,
              label: Gk(`hudInfo:${kk}`)
            }))),
            value: Mk,
            onChange: kk => {
              !async function(kk) {
                if ("topRight" === kk) {
                  const kk = aG.NotificationProvider.showPromptPopup({
                    title: "hudInfo:topRightPopupTitle",
                    subtitle: "hudInfo:topRightNote",
                    confirmText: "hudInfo:topRightPopupConfirm",
                    confirmTooltip: "",
                    cancelText: "general:cancel",
                    cancelTooltip: "",
                    unlockPointerKey: "hudInfoTopRightPopup"
                  });
                  if (!0 !== await kk.getResult()) return
                }
                nk.b.setClientEscMenuOptions({
                  hudInfoPosition: kk
                })
              }(kk)
            },
            circleInfoText: Gk("hudInfo:positionInfo"),
            note: "topRight" === Mk ? Gk("hudInfo:topRightNote") : void 0
          }), "site" !== jk && (0, dG.jsx)(xG.b, {
            label: Gk("settingsMenu:showChat"),
            checked: null === jk && hk.showChat,
            onClick: kk => {
              nk.b.setClientEscMenuOptions({
                showChat: kk
              })
            },
            disabled: null !== jk,
            note: eh(jk, Gk)
          }), (0, dG.jsx)(xG.b, {
            label: Gk("settingsMenu:showDebugOverlay"),
            checked: ck,
            onClick: kk => {
              nk.b.set({
                showDebugOverlay: kk
              })
            }
          }), (0, dG.jsx)(xG.b, {
            label: Gk("settingsMenu:showNewItemIndicator"),
            checked: hk.showNewItemIndicator,
            onClick: kk => {
              nk.b.setClientEscMenuOptions({
                showNewItemIndicator: kk
              })
            }
          }), (0, dG.jsx)(xG.b, {
            label: Gk("settingsMenu:showTeamSymbols"),
            checked: hk.showTeamSymbols,
            onClick: kk => {
              nk.b.setClientEscMenuOptions({
                showTeamSymbols: kk
              })
            },
            circleInfoText: Gk("settingsMenu:showTeamSymbolsInfo")
          })]
        }), (0, dG.jsx)(xG.b, {
          label: Gk("settingsMenu:legacyNavigationBar"),
          checked: hk.legacyNavigationBar,
          onClick: kk => {
            nk.b.setClientEscMenuOptions({
              legacyNavigationBar: kk
            })
          },
          circleInfoText: Gk("settingsMenu:legacyNavigationBarInfo")
        }), (0, dG.jsx)(xG.b, {
          label: Gk("newHud:setting"),
          checked: hk.experimentalNewHud,
          onClick: kk => {
            nk.b.setClientEscMenuOptions({
              experimentalNewHud: kk
            }), (0, Ek.reportAnalyticsClick)({
              id: "settings.new_hud",
              value: kk ? "on" : "off"
            })
          },
          circleInfoText: Gk("newHud:settingInfo")
        })]
      })
    }));

    function Uh(kk) {
      return `${Math.round(100*kk)}%`
    }
    const gh = (0, Qk.memo)((function() {
      const {
        t: kk
      } = (0, dk.F)(), {
        soundVolume: mk,
        musicVolume: Gk,
        clientEscMenuOptions: Qk
      } = (0, nk.o)(["soundVolume", "musicVolume", "clientEscMenuOptions"]);
      return (0, dG.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, dG.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, dG.jsx)(xG.g, {
            name: kk("settingsMenu:musicVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: Gk,
            onChange: kk => {
              nk.b.set({
                musicVolume: Math.round(100 * kk) / 100
              })
            },
            format: Uh
          }), (0, dG.jsx)(xG.g, {
            name: kk("settingsMenu:soundEffectsVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: mk,
            onChange: kk => {
              nk.b.set({
                soundVolume: Math.round(100 * kk) / 100
              })
            },
            format: Uh
          })]
        }), (0, dG.jsx)(xG.b, {
          label: kk("settingsMenu:showSoundDirections"),
          checked: Qk.showSoundDirections,
          onClick: kk => {
            nk.b.setClientEscMenuOptions({
              showSoundDirections: kk
            })
          },
          circleInfoText: kk("settingsMenu:showSoundDirectionsInfo")
        })]
      })
    }));
    var lh = Gk(1083),
      ph = Gk(3200),
      qh = Gk(3188);
    const Ch = {
      app: "notificationSettings:pushTargetsApp",
      browser: "notificationSettings:pushTargetsBrowser",
      msnPlay: "notificationSettings:pushTargetsMsnPlay"
    };

    function oh() {
      const {
        t: kk
      } = (0, dk.F)(), mk = (0, BQ.b)(), {
        mobilePushNotificationsCanAsk: Gk
      } = (0, nk.o)(["mobilePushNotificationsCanAsk"]), [hk, ck] = (0, Qk.useState)(null), [xk, Hk] = (0, Qk.useState)(!1), [Jk, Zk] = (0, Qk.useState)(null), [jk, Mk] = (0, Qk.useState)(!1), ek = (0, Qk.useCallback)((() => {
        (0, ph.b)().then((kk => {
          mk.current && (ck(kk), Hk(!1))
        })).catch((kk => {
          console.error("Failed to load push notification targets:", kk), mk.current && Hk(!0)
        }))
      }), [mk]), Xk = (0, Qk.useCallback)((() => {
        (0, qh.e)().then((kk => {
          mk.current && Zk((() => kk))
        }))
      }), [mk]);
      (0, Qk.useEffect)((() => {
        ek()
      }), [ek]), (0, Qk.useEffect)((() => {
        Xk()
      }), [Xk, Gk]), (0, Uk.h)(ph.f, ek);
      const gk = null === hk ? [] : Object.keys(Ch).filter((kk => hk[kk] > 0));
      return (0, dG.jsxs)("div", {
        className: "SettingBox PushNotificationSettings",
        children: [(0, dG.jsx)("div", {
          className: "SliderText",
          children: kk("notificationSettings:pushNotifications")
        }), null === hk && xk && (0, dG.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: kk("notificationSettings:pushTargetsLoadFailed")
        }), null !== hk && 0 === gk.length && (0, dG.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: kk("notificationSettings:pushTargetsNone")
        }), gk.length > 0 && (0, dG.jsx)("ul", {
          className: "PushNotificationSettingsTargets",
          children: gk.map((mk => {
            var Gk;
            return (0, dG.jsx)("li", {
              children: kk(Ch[mk], {
                count: null !== (Gk = null === hk || void 0 === hk ? void 0 : hk[mk]) && void 0 !== Gk ? Gk : 0
              })
            }, mk)
          }))
        }), null !== Jk && (0, dG.jsx)(GG.d, {
          className: "PushNotificationSettingsButton",
          loading: jk,
          onClick: () => {
            Mk(!0), Jk().catch((kk => {
              console.error("Failed to turn on push notifications:", kk)
            })).finally((() => {
              mk.current && (Mk(!1), Xk())
            }))
          },
          children: kk("notificationSettings:pushTurnOn")
        })]
      })
    }
    var Rh = Gk(4574),
      Ph = Gk(3164),
      Lh = Gk(2132);
    async function ih() {
      return "dailyDropReminderAsked_" + (await Hm.userContextManager.getCurrentUserContext()).whamm
    }

    function Ih(kk) {
      return async function(kk) {
        if (kk.remindersOn || (0, nk.e)(nk.b.get("gameState"))) return null;
        const mk = await ih();
        if (null !== Lk.j.getItem(mk)) return null;
        const [Gk, Qk] = await Promise.all([(0, qh.e)().catch((kk => (console.error("Couldn't tell whether this device can take push notifications:", kk), null))), Th()]);
        if (null === Gk && !Qk) return null;
        if (null !== Gk && ((0, Ph.c)() || (0, qh.f)())) return null;
        return {
          askedKey: mk,
          requester: Gk
        }
      }(kk).catch((kk => (console.error("Failed to tell whether to ask about Lucky Skin Block reminders:", kk), null)))
    }

    function Th() {
      return (0, ph.b)().then((kk => kk.app + kk.browser + kk.msnPlay > 0), (kk => (console.error("Couldn't tell where push notifications reach this account:", kk), !0)))
    }
    async function vh(kk) {
      const mk = (0, Rh.x)({
          remindersOn: !0
        }),
        Gk = null === kk ? Promise.resolve() : kk(),
        [Qk, hk] = await Promise.allSettled([mk, Gk]);
      "rejected" === Qk.status && console.error("Failed to turn on Lucky Skin Block reminders:", Qk.reason), "rejected" === hk.status && console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", hk.reason), "rejected" !== Qk.status && "rejected" !== hk.status || Lh.i.showMessage({
        translationKey: "dailyDrop:remindFailed"
      })
    }
    const Sh = {
        toastAndTray: {
          label: "notificationSettings:friendRequestsAll",
          info: "notificationSettings:friendRequestsAllInfo"
        },
        trayOnly: {
          label: "notificationSettings:friendRequestsQuiet",
          info: "notificationSettings:friendRequestsQuietInfo"
        },
        off: {
          label: "notificationSettings:friendRequestsOff",
          info: "notificationSettings:friendRequestsOffInfo"
        }
      },
      uh = {
        remindersOn: {
          label: "dailyDrop:settingReminders",
          reportAs: "reminders"
        },
        hidden: {
          label: "dailyDrop:settingHide",
          reportAs: "hidden"
        }
      };

    function Dh(kk) {
      let {
        setting: mk,
        value: Gk
      } = kk;
      const {
        t: hk
      } = (0, dk.F)(), ck = (0, BQ.b)(), [xk, Hk] = (0, Qk.useState)(null), [Jk, Zk] = (0, Qk.useState)(!1), [jk, Mk] = (0, Qk.useState)(null);
      return (0, Qk.useEffect)((() => {
        "remindersOn" === mk && (0, qh.e)().then((kk => {
          ck.current && Mk((() => kk))
        }), (kk => {
          console.error("Couldn't tell whether this device can take push notifications:", kk)
        }))
      }), [mk, ck]), (0, dG.jsx)(xG.b, {
        className: MQ()({
          DailyDropSettingFailed: Jk
        }),
        label: hk(uh[mk].label),
        checked: null !== xk && void 0 !== xk ? xk : Gk,
        note: Jk ? hk("dailyDrop:settingFailed") : void 0,
        onClick: kk => {
          null === xk && (Hk(kk), Zk(!1), kk && null !== jk && jk().catch((kk => {
            console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", kk)
          })), (0, Rh.u)("daily_drop.setting", `${uh[mk].reportAs}_${kk?"on":"off"}`), "remindersOn" === mk && ih().then((kk => {
            Lk.j.setItem(kk, !0)
          }), (kk => {
            console.error("Failed to keep the Lucky Skin Block reminders choice:", kk)
          })), (0, Rh.x)("hidden" === mk ? {
            hidden: kk
          } : {
            remindersOn: kk
          }).catch((kk => {
            console.error(`Failed to save the Lucky Skin Block's ${mk} setting:`, kk), ck.current && Zk(!0)
          })).finally((() => {
            ck.current && Hk(null)
          })))
        }
      })
    }
    const ah = (0, Qk.memo)((function() {
      const {
        t: kk
      } = (0, dk.F)(), {
        clientEscMenuOptions: mk
      } = (0, nk.o)(["clientEscMenuOptions"]), {
        userContext: Gk
      } = (0, ck.b)(), Qk = Gk.dailyDrop;
      return (0, dG.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [Jk.featureFlags.useSocialFeatures && (0, dG.jsx)(xG.c, {
          label: kk("notificationSettings:friendRequests"),
          options: lh.e.map((mk => ({
            value: mk,
            label: kk(Sh[mk].label)
          }))),
          value: mk.friendRequestNotifications,
          onChange: kk => {
            nk.b.setClientEscMenuOptions({
              friendRequestNotifications: kk
            })
          },
          circleInfoText: (0, dG.jsx)("div", {
            className: "NotificationSettingLevelsInfo",
            children: lh.e.map((mk => (0, dG.jsxs)("div", {
              children: [(0, dG.jsx)("b", {
                children: kk(Sh[mk].label)
              }), ": ", kk(Sh[mk].info)]
            }, mk)))
          })
        }), Jk.featureFlags.useSocialFeatures && (0, dG.jsx)(xG.b, {
          label: kk("settingsMenu:showFriendOnlineToasts"),
          checked: mk.showFriendOnlineToasts,
          onClick: kk => {
            nk.b.setClientEscMenuOptions({
              showFriendOnlineToasts: kk
            })
          }
        }), null !== Qk && (0, dG.jsxs)(dG.Fragment, {
          children: [(0, dG.jsx)(Dh, {
            setting: "remindersOn",
            value: Qk.remindersOn
          }), (0, dG.jsx)(Dh, {
            setting: "hidden",
            value: Qk.hidden
          })]
        }), (0, dG.jsx)(oh, {})]
      })
    }));
    var wh = Gk(906),
      Eh = Gk(990),
      Yh = Gk(1041),
      Oh = Gk(10389),
      Kh = Gk(5853),
      bh = Gk(27),
      th = Gk(1109),
      Bh = Gk(1120),
      Nh = Gk(1111);

    function Wh() {
      const {
        t: kk
      } = (0, dk.F)(), {
        clientEscMenuOptions: mk
      } = (0, nk.o)(["clientEscMenuOptions"]), Gk = (0, Nh.i)(th.m), hk = (0, Qk.useRef)({
        landscape: !1,
        portrait: !1
      });
      hk.current.landscape ||= (0, Bh.d)(), hk.current.portrait ||= (0, Bh.g)();
      const ck = function(kk, mk, Gk) {
        return kk ? mk ? ["portrait", "landscape"] : ["portrait"] : Gk ? ["landscape", "portrait"] : ["landscape"]
      }(Gk, hk.current.landscape, hk.current.portrait);
      return (0, dG.jsx)(dG.Fragment, {
        children: ck.map((Gk => {
          const Qk = function(kk) {
              return "portrait" === kk ? "cameraFOVPortrait" : "cameraFOV"
            }(Gk),
            hk = "portrait" === Gk || ck.length > 1,
            xk = kk("portrait" === Gk ? "fovSettings:portrait" : "fovSettings:landscape");
          return (0, dG.jsx)(xG.g, {
            name: hk ? `${kk("settingsMenu:fieldOfView")} (${xk})` : kk("settingsMenu:fieldOfView"),
            min: th.g,
            max: th.e,
            step: 1,
            initValue: mk[Qk],
            onChange: kk => {
              nk.b.setClientEscMenuOptions("cameraFOVPortrait" === Qk ? {
                cameraFOVPortrait: kk
              } : {
                cameraFOV: kk
              })
            }
          }, Gk)
        }))
      })
    }
    var Vh = Gk(6894),
      zh = Gk(39030);

    function Ah() {
      var kk;
      const {
        t: mk
      } = (0, dk.F)(), {
        clientEscMenuOptions: Gk
      } = (0, nk.o)(["clientEscMenuOptions"]), [hk, ck] = (0, Qk.useState)(!1), [xk, Hk] = (0, Qk.useState)(!1), Jk = () => {
        ck((0, zh.z)()), Hk((0, Vh.i)("pixelScale"))
      };
      (0, Qk.useEffect)((() => (Jk(), (0, zh.H)(Jk))), []), (0, Uk.h)("appManagerUpdated|clientEscMenuOptions", Jk);
      const Zk = Gk.pixelSmoothing && (xk || hk) ? (0, dG.jsx)(yh, {
        on: !xk
      }) : null;
      return (0, dG.jsx)(xG.g, {
        name: mk("settingsMenu:pixelScale"),
        min: 1,
        max: 8,
        step: 1,
        initValue: null !== (kk = Gk.pixelScale) && void 0 !== kk ? kk : 1,
        onChange: kk => {
          const mk = kk !== nk.b.get("clientEscMenuOptions").pixelScale || (0, zh.w)();
          mk && (0, Vh.m)("pixelScale"), nk.b.setClientEscMenuOptions({
            pixelScale: kk
          }), mk && (0, zh.h)()
        },
        circleInfoText: mk("settingsMenu:pixelScaleInfo"),
        note: hk ? mk("settingsMenu:pixelScaleLowered") : void 0,
        format: kk => `${kk}x`,
        labelAction: Zk
      })
    }

    function yh(kk) {
      let {
        on: mk
      } = kk;
      const {
        t: Gk
      } = (0, dk.F)();
      return (0, dG.jsx)(GG.ab, {
        ariaLabel: Gk("settingsMenu:pixelScaleAutoLabel"),
        active: mk,
        pressed: mk,
        onClick: () => {
          mk ? (0, Vh.m)("pixelScale") : ((0, Vh.e)("pixelScale"), nk.b.setClientEscMenuOptions({
            pixelScale: (0, Jk.getDeviceDefaultPixelScale)()
          })), (0, zh.h)()
        },
        children: Gk("settingsMenu:pixelScaleAuto")
      })
    }
    var Fh = Gk(39041),
      fh = Gk(39048),
      rh = Gk(39051);

    function sh(kk) {
      var mk, hk, ck;
      let {
        minChunkAddDist: xk,
        getValue: Zk,
        onChange: jk,
        setApplySettingsCallback: Mk
      } = kk;
      const {
        t: ek
      } = (0, dk.F)(), {
        clientEscMenuOptions: Xk
      } = (0, nk.o)(["clientEscMenuOptions", "showDistantNametags"]), [, pk] = (0, Qk.useReducer)((kk => kk + 1), 0);
      (0, Uk.h)("updatedChunkLoadDist", pk);
      const Ck = (0, Qk.useRef)(Xk.antiAliasing),
        Rk = (0, Qk.useRef)(Xk.useWebGpu),
        [Pk, ik] = (0, Qk.useState)(null),
        [Ik, Tk] = (0, Qk.useState)(!1),
        [vk, Sk] = (0, Qk.useState)((() => (0, Kh.f)(Jk.featureFlags.settings.canUseShaderPacks))),
        [ak] = (0, Qk.useState)((() => nk.b.isWebGpuDefaultOff())),
        [wk] = (0, Qk.useState)(Eh.m),
        [Ek] = (0, Qk.useState)(Yh.l),
        [Yk] = (0, Qk.useState)((() => !0 === Lk.j.getItem(gk.Gc)));
      (0, Qk.useEffect)((() => {
        let kk = !1;
        return (0, Jk.hasUsableWebGpuAdapter)().then((async mk => {
          const Gk = !mk && await (0, rh.e)();
          kk || (ik(mk || Gk), Tk(Gk))
        })), (0, Kh.m)(Jk.featureFlags.settings.canUseShaderPacks) && (0, Oh.g)().then((async mk => {
          const Qk = null !== mk && await async function(kk) {
            const [{
              isShaderPackActive: mk
            }, {
              loadPageShaderPackCompiler: Qk
            }] = await Promise.all([Gk.e(202).then((() => Gk(10383))), Promise.all([Gk.e(104), Gk.e(198), Gk.e(201)]).then((() => Gk(10349)))]);
            return mk(kk, await Qk())
          }(mk);
          kk || Sk(Qk)
        })), () => {
          kk = !0
        }
      }), []);
      const Ok = (!(vk && !Yk) || !Ik) && Pk,
        Kk = function(kk, mk, Gk, Qk, hk, ck) {
          return ck ? {
            translationKey: "ios27WebGpuPause:graphicsLabel",
            checked: !1,
            disabled: !0
          } : function(kk, mk) {
            return kk && !mk
          }(Gk, Qk) && !0 === mk ? {
            translationKey: "settingsMenu:newWebGpuForcedOnByShaderPack",
            checked: !0,
            disabled: !0
          } : {
            translationKey: !1 !== mk ? "settingsMenu:newWebGpu" : hk ? "settingsMenu:newWebGpuDisabledUntilRestart" : "settingsMenu:newWebGpuUnsupported",
            checked: kk && !1 !== mk,
            disabled: !0 !== mk
          }
        }(Xk.useWebGpu, Ok, vk, ak, wk, Ek),
        bk = (0, Hk.n)("lightingOverride"),
        tk = !(0, lk.F)(bk);
      let Bk = "settingsMenu:enableLighting";
      tk && (Bk = bk ? "settingsMenu:enableLightingForcedOn" : "settingsMenu:enableLightingForcedOff");
      const Nk = kk => {
          var mk, Gk;
          const Qk = null !== (mk = kk.antiAliasing) && void 0 !== mk ? mk : Xk.antiAliasing,
            hk = null !== (Gk = kk.useWebGpu) && void 0 !== Gk ? Gk : Xk.useWebGpu,
            ck = Qk !== Ck.current || hk !== Rk.current;
          Mk(ck ? xG.i : null)
        },
        Wk = (0, Hk.n)("fogChunkDistanceOverride"),
        Vk = (0, Hk.n)("fogBlockDistanceOverride"),
        zk = !(0, lk.F)(Wk) || !(0, lk.F)(Vk),
        Ak = zk ? "settingsMenu:showFogForcedOn" : "settingsMenu:showFog",
        [yk, Fk] = (0, qk.d)(xk),
        [fk, rk] = (0, fh.b)(xk),
        sk = ek("settingsMenu:chunkLoadDistanceDeviceLimit"),
        km = Math.min(null !== (mk = Zk("chunkHorizAddDist")) && void 0 !== mk ? mk : xk[0], fk),
        [mm] = (0, Qk.useState)((() => uk("chunkHorizAddDist"))),
        [Gm] = (0, Qk.useState)((() => uk("chunkVertAddDist"))),
        Qm = !zk && function(kk, mk) {
          return !0 === kk.showFog && kk.fogChunkDistance > mk
        }(Xk, km);
      return (0, dG.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, dG.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, dG.jsx)(xG.g, {
            name: ek("settingsMenu:horizontalChunkLoadDistance"),
            min: xk[0],
            max: yk,
            selectableMax: fk,
            cappedNote: sk,
            cappedNoteOnPush: !0,
            formatLabel: Dk(fk, mm, xk),
            step: 1,
            initValue: km,
            onChange: kk => {
              !0 === Zk("showFog") && kk < Zk("fogChunkDistance") && jk("fogChunkDistance", kk), jk("chunkHorizAddDist", kk, mm.toSave(kk, fk, xk)), bh.l.Ij("updatedChunkLoadDist")
            },
            circleInfoText: ek("settingsMenu:chunkLoadDistanceInfo")
          }), (0, dG.jsx)(xG.g, {
            name: ek("settingsMenu:verticalChunkLoadDistance"),
            min: xk[1],
            max: Fk,
            selectableMax: rk,
            cappedNote: sk,
            cappedNoteOnPush: !0,
            formatLabel: Dk(rk, Gm, xk),
            step: 1,
            initValue: Math.min(null !== (hk = Zk("chunkVertAddDist")) && void 0 !== hk ? hk : xk[1], rk),
            onChange: kk => {
              jk("chunkVertAddDist", kk, Gm.toSave(kk, rk, xk)), bh.l.Ij("updatedChunkLoadDist")
            },
            circleInfoText: ek("settingsMenu:chunkLoadDistanceInfo")
          })]
        }), (0, dG.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, dG.jsx)(xG.b, {
            label: ek(Ak),
            checked: Xk.showFog,
            onClick: kk => {
              nk.b.setClientEscMenuOptions({
                showFog: kk
              })
            },
            disabled: zk,
            className: MQ()({
              SettingBoxWarning: Qm
            })
          }), (0, dG.jsx)(xG.g, {
            name: ek("settingsMenu:fogChunkDistance"),
            min: xk[0],
            max: wh.f.maxChunkHorizAddDistance,
            step: 1,
            initValue: null !== (ck = Xk.fogChunkDistance) && void 0 !== ck ? ck : xk[0],
            onChange: kk => {
              nk.b.setClientEscMenuOptions({
                fogChunkDistance: kk
              }), bh.l.Ij("fogChunkDistanceChanged", kk)
            },
            circleInfoText: ek("settingsMenu:fogChunkDistanceInfo"),
            disabled: zk || !1 === Zk("showFog"),
            className: MQ()({
              SettingBoxWarning: Qm
            })
          }), Qm && (0, dG.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: ek("settingsMenu:fogChunkDistanceInfo")
          })]
        }), (0, dG.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, dG.jsx)(Wh, {}), (0, dG.jsx)(Ah, {})]
        }), (0, dG.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, dG.jsx)(xG.b, {
            label: ek("settingsMenu:chunkFadeIn"),
            checked: Xk.chunkFadeIn,
            onClick: kk => {
              nk.b.setClientEscMenuOptions({
                chunkFadeIn: kk
              })
            },
            circleInfoText: ek("settingsMenu:chunkFadeInInfo")
          }), HG.devTools.supports("chunkBorders") && (0, dG.jsx)(xG.b, {
            label: ek("settingsMenu:showChunkBorders"),
            checked: Xk.showChunkBorders,
            onClick: kk => {
              nk.b.setClientEscMenuOptions({
                showChunkBorders: kk
              })
            },
            circleInfoText: ek("settingsMenu:showChunkBordersInfo")
          }), (0, dG.jsx)(xG.b, {
            label: ek(Bk),
            checked: Xk.enableLighting,
            onClick: kk => {
              nk.b.setClientEscMenuOptions({
                enableLighting: kk
              })
            },
            disabled: tk
          }), (0, dG.jsx)(xG.b, {
            label: ek("settingsMenu:disableViewBobbing"),
            checked: Xk.disableBobbing,
            onClick: kk => {
              nk.b.setClientEscMenuOptions({
                disableBobbing: kk
              })
            },
            circleInfoText: ek("settingsMenu:disableViewBobbingInfo")
          }), (0, dG.jsx)(xG.b, {
            label: ek("settingsMenu:antiAliasing"),
            checked: Xk.antiAliasing,
            onClick: kk => {
              Nk({
                antiAliasing: kk
              }), (0, Vh.m)("antiAliasing"), nk.b.setClientEscMenuOptions({
                antiAliasing: kk
              })
            },
            circleInfoText: ek("settingsMenu:antiAliasingInfo")
          }), (0, dG.jsx)(xG.b, {
            label: ek("settingsMenu:pixelSmoothing"),
            checked: Xk.pixelSmoothing,
            onClick: kk => {
              nk.b.setClientEscMenuOptions({
                pixelSmoothing: kk
              })
            },
            circleInfoText: ek("settingsMenu:pixelSmoothingInfo")
          }), (0, dG.jsx)(xG.b, {
            label: ek("settingsMenu:distantNametags"),
            checked: (0, Fh.c)(),
            onClick: kk => {
              nk.b.set({
                showDistantNametags: kk
              })
            },
            circleInfoText: ek("settingsMenu:distantNametagsInfo")
          }), (0, dG.jsx)(xG.b, {
            label: ek(Kk.translationKey),
            checked: Kk.checked,
            onClick: kk => {
              Nk({
                useWebGpu: kk
              }), nk.b.setWebGpuSettingByToggle(kk)
            },
            circleInfoText: ek("settingsMenu:newWebGpuInfo"),
            disabled: Kk.disabled
          })]
        })]
      })
    }
    var kc = Gk(12980),
      mc = Gk(39059),
      Gc = Gk(12990),
      Qc = Gk(13076),
      hc = Gk(39066);
    const cc = {
        color: 16777215,
        name: "white"
      },
      xc = {
        color: 0,
        name: "black"
      },
      Hc = [cc, {
        color: 5046092,
        name: "green"
      }, {
        color: 16776960,
        name: "yellow"
      }, {
        color: 65535,
        name: "cyan"
      }, {
        color: 16731391,
        name: "pink"
      }, {
        color: 16726843,
        name: "red"
      }, xc],
      Jc = [xc, cc];

    function dc(kk) {
      return `${kk} px`
    }

    function Zc(kk) {
      return `${kk}%`
    }

    function jc(kk) {
      let {
        settings: mk,
        onChange: Gk
      } = kk;
      const {
        t: Qk
      } = (0, dk.F)(), hk = (kk, Qk) => {
        Gk((0, hc.t)(mk, kk, Qk))
      }, ck = function(kk, Gk) {
        let Qk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : dc;
        const {
          min: ck,
          max: xk,
          step: Hk
        } = hc.d[kk];
        return (0, dG.jsx)(xG.g, {
          name: Gk,
          min: ck,
          max: xk,
          step: Hk,
          initValue: mk[kk],
          format: Qk,
          onChange: mk => {
            hk(kk, mk)
          }
        }, kk)
      }, xk = (kk, Gk, ck) => (0, dG.jsx)(Qc.c, {
        label: kk,
        value: (0, hc.l)(mk[Gk]),
        swatches: ck.map((kk => {
          let {
            color: mk,
            name: Gk
          } = kk;
          return {
            colour: (0, hc.l)(mk),
            label: Qk(`crosshairSettings:color_${Gk}`)
          }
        })),
        customLabel: Qk("crosshairSettings:customColor"),
        onChange: kk => {
          const mk = (0, hc.r)(kk);
          null !== mk && hk(Gk, mk)
        }
      }), Hk = ["lines", "dot", "circle"].filter((kk => mk[kk])), Jk = (kk, Gk, Qk) => (0, dG.jsx)(xG.b, {
        label: Gk,
        checked: mk[kk],
        disabled: 1 === Hk.length && Hk[0] === kk,
        circleInfoText: Qk,
        onClick: mk => {
          hk(kk, mk)
        }
      }, kk), Zk = "shapes" === mk.style;
      return (0, dG.jsxs)(dG.Fragment, {
        children: [(0, dG.jsx)(xG.c, {
          label: Qk("crosshairSettings:style"),
          options: [{
            value: "classic",
            label: Qk("crosshairSettings:styleClassic")
          }, {
            value: "shapes",
            label: Qk("crosshairSettings:styleShapes")
          }],
          value: mk.style,
          onChange: kk => {
            hk("style", kk)
          }
        }), xk(Qk("crosshairSettings:color"), "color", Hc), ck("opacity", Qk("crosshairSettings:opacity"), Zc), !Zk && ck("size", Qk("crosshairSettings:size"), Zc), Zk && (0, dG.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [Jk("lines", Qk("crosshairSettings:lines")), mk.lines && ck("lineLength", Qk("crosshairSettings:lineLength")), mk.lines && ck("lineThickness", Qk("crosshairSettings:lineThickness")), mk.lines && ck("gap", Qk("crosshairSettings:gap")), mk.lines && Jk("tStyle", Qk("crosshairSettings:tStyle"))]
        }), Zk && (0, dG.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [Jk("dot", Qk("crosshairSettings:dot")), mk.dot && ck("dotSize", Qk("crosshairSettings:dotSize"))]
        }), Zk && (0, dG.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [Jk("circle", Qk("crosshairSettings:circle")), mk.circle && ck("circleRadius", Qk("crosshairSettings:circleRadius")), mk.circle && ck("circleThickness", Qk("crosshairSettings:circleThickness"))]
        }), (0, dG.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [ck("outline", Qk("crosshairSettings:outline"), (kk => kk > 0 ? dc(kk) : Qk("crosshairSettings:off"))), mk.outline > 0 && xk(Qk("crosshairSettings:outlineColor"), "outlineColor", Jc)]
        }), Jk("growOnClick", Qk("crosshairSettings:growOnClick")), Zk && Jk("forGuns", Qk("crosshairSettings:forGuns"), Qk("crosshairSettings:forGunsInfo"))]
      })
    }
    var Mc = Gk(1513),
      nc = Gk(7344),
      ec = Gk(7474),
      Xc = Gk(7502),
      Uc = Gk(7516);
    const gc = ["sky", "grass", "stone", "sand", "snow", "night"],
      lc = "4rem";

    function pc(kk) {
      return {
        backgroundImage: `url(${kk})`,
        backgroundSize: `${lc} ${lc}`,
        backgroundRepeat: "repeat",
        imageRendering: "pixelated"
      }
    }

    function qc(kk) {
      return {
        ...(() => {
          switch (kk) {
            case "sky":
              return {
                backgroundImage: "linear-gradient(#3d8fe0 0%, #8cc8f5 45%, #d6eefc 58%, #6fae4a 58.01%, #4f8a33 100%)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              };
            case "grass":
              return pc(nc);
            case "stone":
              return pc(ec);
            case "sand":
              return pc(Xc);
            case "snow":
              return pc(Uc);
            case "night":
              return {
                backgroundImage: "radial-gradient(circle at 50% 50%, #1e2a4a 0%, #070b16 100vmax)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              }
          }
        })(),
        backgroundPosition: "center"
      }
    }

    function Cc(kk) {
      return Object.freeze({
        ...hc.h,
        style: "shapes",
        outline: 1,
        lines: !1,
        ...kk
      })
    }
    const oc = [{
        id: "default",
        settings: hc.h
      }, {
        id: "cross",
        settings: Cc({
          color: 5046092,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3
        })
      }, {
        id: "crossDot",
        settings: Cc({
          color: 65535,
          lines: !0,
          lineLength: 6,
          lineThickness: 2,
          gap: 4,
          dot: !0,
          dotSize: 2
        })
      }, {
        id: "dot",
        settings: Cc({
          dot: !0,
          dotSize: 4
        })
      }, {
        id: "circle",
        settings: Cc({
          circle: !0,
          circleRadius: 12,
          circleThickness: 1.5,
          dot: !0,
          dotSize: 2
        })
      }, {
        id: "tShape",
        settings: Cc({
          color: 16731391,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3,
          tStyle: !0
        })
      }, {
        id: "tiny",
        settings: Cc({
          color: 16776960,
          lines: !0,
          lineLength: 3,
          lineThickness: 1,
          gap: 2
        })
      }, {
        id: "bold",
        settings: Cc({
          lines: !0,
          lineLength: 10,
          lineThickness: 3,
          gap: 0,
          outline: 1.5
        })
      }],
      Rc = ["growOnClick", "forGuns"];
    var Pc = Gk(39075);

    function Lc(kk) {
      let {
        label: mk,
        selected: Gk,
        onClick: Qk,
        className: hk,
        style: ck,
        children: xk
      } = kk;
      return (0, dG.jsx)("button", {
        type: "button",
        role: "radio",
        "aria-checked": Gk,
        title: mk,
        "aria-label": mk,
        "data-pad-focusable": !0,
        className: MQ()("CrosshairBackdropSwatch", hk, {
          Selected: Gk
        }),
        style: ck,
        onClick: Qk,
        children: xk
      })
    }

    function ic(kk) {
      let {
        backdrop: mk,
        onChange: Gk,
        game: Qk
      } = kk;
      const {
        t: hk
      } = (0, dk.F)();
      return (0, dG.jsxs)("div", {
        className: "CrosshairBackdrops",
        role: "radiogroup",
        "aria-label": hk("crosshairSettings:background"),
        children: [Qk && (0, dG.jsx)(Lc, {
          label: hk("crosshairSettings:bg_game"),
          selected: Qk.selected,
          onClick: Qk.onSelect,
          className: "CrosshairGameSwatch",
          children: (0, dG.jsx)(QG.c, {
            name: "cube"
          })
        }), gc.map((kk => (0, dG.jsx)(Lc, {
          label: hk(`crosshairSettings:bg_${kk}`),
          selected: !(null !== Qk && void 0 !== Qk && Qk.selected) && kk === mk,
          style: qc(kk),
          onClick: () => {
            Gk(kk)
          }
        }, kk)))]
      })
    }

    function Ic(kk) {
      let {
        settings: mk,
        touch: Gk,
        backdrop: Qk,
        onChange: hk
      } = kk;
      const {
        t: ck
      } = (0, dk.F)(), xk = function(kk) {
        var mk;
        return null !== (mk = oc.find((mk => (0, hc.s)(mk.settings, kk, Rc)))) && void 0 !== mk ? mk : null
      }(mk);
      return (0, dG.jsx)("div", {
        className: "CrosshairPresets",
        role: "radiogroup",
        "aria-label": ck("crosshairSettings:presets"),
        children: oc.map((kk => {
          const Hk = (null === xk || void 0 === xk ? void 0 : xk.id) === kk.id;
          return (0, dG.jsxs)("button", {
            type: "button",
            role: "radio",
            "aria-checked": Hk,
            "data-pad-focusable": !0,
            className: MQ()("CrosshairPreset", {
              Selected: Hk
            }),
            onClick: () => {
              hk(function(kk, mk) {
                return {
                  ...mk.settings,
                  growOnClick: kk.growOnClick,
                  forGuns: kk.forGuns
                }
              }(mk, kk))
            },
            children: [(0, dG.jsx)("div", {
              className: "CrosshairPresetStage",
              style: qc(Qk),
              children: (0, dG.jsx)(Pc.c, {
                settings: kk.settings,
                touch: Gk,
                inPreview: !0
              })
            }), (0, dG.jsx)("div", {
              className: "CrosshairPresetName",
              children: ck(`crosshairSettings:preset_${kk.id}`)
            })]
          }, kk.id)
        }))
      })
    }
    var Tc = Gk(2205);

    function vc(kk, mk) {
      const [Gk, hk] = (0, Qk.useState)(!1), ck = () => {
        hk(!1)
      }, [xk, Hk] = (0, Qk.useState)(!1), Jk = (0, Qk.useRef)({
        growOnClick: kk.growOnClick,
        forGuns: kk.forGuns
      });
      (0, Qk.useEffect)((() => {
        const mk = Jk.current;
        Jk.current = {
          growOnClick: kk.growOnClick,
          forGuns: kk.forGuns
        }, (kk.growOnClick && !mk.growOnClick || kk.forGuns && !mk.forGuns) && Hk(!0)
      }), [kk.growOnClick, kk.forGuns]), (0, Qk.useEffect)((() => {
        if (!xk) return;
        const kk = setTimeout((() => {
          Hk(!1)
        }), 600);
        return () => {
          clearTimeout(kk)
        }
      }), [xk]);
      const dk = Gk || xk;
      return {
        view: {
          pressed: dk,
          spread: dk && kk.forGuns && !kk.growOnClick ? 6 : 0
        },
        handlers: {
          onPointerDown: kk => {
            !kk.target.closest(mk) && (0, Tc.c)(kk.currentTarget, kk.pointerId) && hk(!0)
          },
          onPointerUp: ck,
          onPointerCancel: ck,
          onLostPointerCapture: ck
        }
      }
    }

    function Sc(kk) {
      let {
        settings: mk,
        touch: Gk,
        backdrop: Qk,
        className: hk,
        children: ck,
        label: xk
      } = kk;
      const Hk = vc(mk, ".CrosshairStageControls");
      return (0, dG.jsxs)(eQ.c, {
        level: 2,
        className: MQ()("CrosshairStage", hk),
        style: qc(Qk),
        ...Hk.handlers,
        children: [(0, dG.jsx)("div", {
          className: "CrosshairStageHold",
          role: "img",
          "aria-label": xk,
          children: (0, dG.jsx)(Pc.c, {
            settings: mk,
            touch: Gk,
            inPreview: !0,
            ...Hk.view
          })
        }), ck]
      })
    }
    const uc = "crosshairFullScreen";

    function Dc(kk) {
      let {
        settings: mk,
        touch: Gk,
        backdrop: ck,
        onBackdrop: xk,
        inGame: Hk,
        onChange: Jk,
        onClose: Zk
      } = kk;
      const {
        t: jk
      } = (0, dk.F)(), Mk = (0, Qk.useRef)(null);
      (0, Mc.w)("popup", Mk, Zk),
      function(kk) {
        const mk = (0, Qk.useRef)(kk);
        mk.current = kk, (0, Qk.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [uc]: !0
          }, "");
          let kk = !1;
          const Gk = () => {
            kk = !0, mk.current()
          };
          return window.addEventListener("popstate", Gk), () => {
            var mk;
            window.removeEventListener("popstate", Gk), !kk && null !== (mk = window.history.state) && void 0 !== mk && mk[uc] && window.history.back()
          }
        }), [])
      }(Zk);
      const ek = (0, Qk.useRef)(Zk);
      ek.current = Zk, (0, Qk.useEffect)((() => {
        function kk(kk) {
          "Escape" === kk.key && (kk.stopPropagation(), ek.current())
        }
        return window.addEventListener("keydown", kk, !0), () => {
          window.removeEventListener("keydown", kk, !0)
        }
      }), []);
      const Xk = vc(mk, ".CrosshairFullScreenPanel"),
        [Uk, gk] = (0, Qk.useState)(!0),
        lk = Uk && Hk;
      (0, Qk.useEffect)((() => {
        if (lk) return nk.b.set({
          crosshairGameView: !0
        }), () => {
          nk.b.set({
            crosshairGameView: !1
          })
        }
      }), [lk]);
      const [pk, qk] = (0, Qk.useState)(!0);
      return (0, hk.createPortal)((0, dG.jsxs)("div", {
        ref: Mk,
        className: "CrosshairFullScreen",
        style: lk ? void 0 : qc(ck),
        ...Xk.handlers,
        children: [(0, dG.jsx)(Pc.c, {
          settings: mk,
          touch: Gk,
          inEditor: !0,
          ...Xk.view
        }), (0, dG.jsxs)(eQ.c, {
          level: 2,
          className: MQ()("CrosshairFullScreenPanel", {
            Collapsed: !pk
          }),
          children: [(0, dG.jsxs)("div", {
            className: "CrosshairFullScreenBar",
            children: [(0, dG.jsx)(ic, {
              backdrop: ck,
              onChange: kk => {
                gk(!1), xk(kk)
              },
              game: Hk ? {
                selected: lk,
                onSelect: () => {
                  gk(!0)
                }
              } : void 0
            }), (0, dG.jsx)(GG.ab, {
              className: "CrosshairPanelToggle",
              ariaLabel: jk(pk ? "crosshairSettings:hideEditor" : "crosshairSettings:showEditor"),
              onClick: () => {
                qk(!pk)
              },
              children: (0, dG.jsx)(QG.c, {
                name: pk ? "caret-up" : "pen"
              })
            }), (0, dG.jsx)(GG.d, {
              className: "CrosshairFullScreenDone",
              onClick: Zk,
              padDefaultFocus: !0,
              children: jk("crosshairSettings:done")
            })]
          }), pk && (0, dG.jsxs)("div", {
            className: "CrosshairFullScreenFields",
            children: [(0, dG.jsx)(Ic, {
              settings: mk,
              touch: Gk,
              backdrop: ck,
              onChange: Jk
            }), (0, dG.jsx)(jc, {
              settings: mk,
              onChange: Jk
            })]
          })]
        })]
      }), document.body)
    }
    var ac = Gk(5482),
      wc = Gk(39083);

    function Ec(kk) {
      let {
        settings: mk,
        onChange: Gk
      } = kk;
      const {
        t: hk
      } = (0, dk.F)(), ck = (0, wc.h)(mk), [xk, Hk] = (0, ac.m)(), [Jk, Zk] = (0, Qk.useState)(!1), jk = (0, Qk.useRef)(null), [Mk, nk] = (0, ac.m)(), [ek, Xk] = (0, Qk.useState)(!1);
      return (0, dG.jsxs)("div", {
        className: "SettingBox CrosshairShare",
        children: [(0, dG.jsxs)("div", {
          className: "CrosshairShareRow",
          children: [(0, dG.jsxs)(GG.ab, {
            className: MQ()("CrosshairCopy", {
              ActiveSecondaryButton: xk
            }),
            onClick: () => {
              (0, ac.k)(ck, {
                useShareSheet: !1,
                onOutcome: kk => {
                  Zk("failed" === kk), "copied" === kk && Hk()
                }
              })
            },
            children: [(0, dG.jsx)(QG.c, {
              name: xk ? "check" : "copy"
            }), " ", hk(xk ? "general:copied" : "crosshairSettings:copy")]
          }), (0, dG.jsx)(cG.d, {
            className: "CrosshairPaste",
            domRef: jk,
            ariaLabel: hk("crosshairSettings:paste"),
            placeholderText: hk("crosshairSettings:paste"),
            onValueChange: kk => {
              const mk = (0, wc.f)(kk);
              Xk(!mk && kk.trim().length >= wc.e), mk && (Gk(mk), jk.current.value = "", nk())
            }
          })]
        }), Jk && (0, dG.jsx)("input", {
          className: "CrosshairCode",
          readOnly: !0,
          value: ck,
          "aria-label": hk("crosshairSettings:copy"),
          onFocus: kk => {
            kk.currentTarget.select()
          }
        }), (0, dG.jsxs)("div", {
          "aria-live": "polite",
          children: [ek && (0, dG.jsx)("div", {
            className: "CrosshairShareNote Error",
            children: hk("crosshairSettings:pasteInvalid")
          }), Mk && !ek && (0, dG.jsx)("div", {
            className: "CrosshairShareNote",
            children: hk("crosshairSettings:applied")
          })]
        })]
      })
    }
    var Yc = Gk(39090);
    let Oc = "sky";

    function Kc() {
      const {
        t: kk
      } = (0, dk.F)(), {
        isTouchScreen: mk,
        gameState: Gk,
        clientEscMenuOptions: hk
      } = (0, nk.o)(["isTouchScreen", "gameState", "clientEscMenuOptions"]), ck = (0, Yc.k)(), [xk, Hk] = (0, Qk.useState)(Oc), Jk = kk => {
        Oc = kk, Hk(kk)
      }, [Zk, jk] = (0, Qk.useState)(!1);
      return (0, dG.jsxs)("div", {
        className: "SettingsMenuRightInner CrosshairCategory",
        children: [(0, dG.jsx)("div", {
          className: "CrosshairPreviewSticky",
          children: (0, dG.jsx)(Sc, {
            className: "CrosshairPreviewStage",
            settings: ck,
            touch: mk,
            backdrop: xk,
            label: kk("crosshairSettings:preview"),
            children: (0, dG.jsxs)("div", {
              className: "CrosshairPreviewBar CrosshairStageControls",
              children: [(0, dG.jsx)(ic, {
                backdrop: xk,
                onChange: Jk
              }), (0, dG.jsxs)(GG.ab, {
                className: "CrosshairFullScreenButton",
                onClick: () => {
                  jk(!0)
                },
                children: [(0, dG.jsx)(QG.c, {
                  name: "expand"
                }), " ", kk("crosshairSettings:fullScreen")]
              })]
            })
          })
        }), (0, dG.jsx)("div", {
          className: "SettingBox",
          children: (0, dG.jsx)(Ic, {
            settings: ck,
            touch: mk,
            backdrop: xk,
            onChange: Yc.f
          })
        }), (0, dG.jsx)(Ec, {
          settings: ck,
          onChange: Yc.f
        }), mk && (0, dG.jsx)(Gc.e, {
          note: (0, mc.i)(mk, hk.touchActionButtons) ? kk("crosshairSettings:touchNote") : void 0
        }), (0, dG.jsx)(jc, {
          settings: ck,
          onChange: Yc.f
        }), Zk && (0, dG.jsx)(Dc, {
          settings: ck,
          touch: mk,
          backdrop: xk,
          onBackdrop: Jk,
          inGame: "inGame" === Gk,
          onChange: Yc.f,
          onClose: () => {
            jk(!1)
          }
        })]
      })
    }
    var bc = Gk(12985),
      tc = Gk(8032),
      Bc = Gk(39094),
      Nc = Gk(6585),
      Wc = Gk(2556),
      Vc = Gk(39098),
      zc = Gk(10170),
      Ac = Gk(1085);
    const yc = (0, Qk.memo)((function() {
      const {
        clientEscMenuOptions: kk
      } = (0, nk.o)(["clientEscMenuOptions"]), {
        recording: mk,
        clipping: Gk,
        hasClipBuffer: hk
      } = (0, Hh.l)("replayRecorder"), ck = (0, Hh.j)("connectedGame", (kk => kk.replay)), xk = (0, Nc.i)(), Jk = !1 === (0, Hk.n)("canRecordReplays"), dk = !(0, Vc.f)();
      (0, Qk.useEffect)((() => {
        Zk.gameBridge.send("setRecorderPrefs", {
          clipping: kk.enableClipping,
          clipSeconds: kk.clipDurationSeconds
        })
      }), [kk.enableClipping, kk.clipDurationSeconds]);
      const jk = xk || ck,
        Mk = !jk && !Jk && !dk,
        Xk = mk || Mk,
        Uk = Mk,
        gk = Uk && Gk && !mk;

      function lk() {
        Xk && Zk.gameBridge.send("toggleRecording", null)
      }
      return (0, dG.jsxs)("div", {
        className: "SettingsMenuRightInner ReplayViewerCategory",
        children: [(0, dG.jsxs)("div", {
          className: "SettingBox",
          children: [(0, dG.jsx)("div", {
            className: "ReplayViewerCategoryRecordingRow",
            children: mk ? (0, dG.jsxs)(dG.Fragment, {
              children: [(0, dG.jsxs)(GG.S, {
                className: "ReplayViewerCategoryButton",
                onClick: lk,
                disabled: !Xk,
                children: [(0, dG.jsx)("span", {
                  children: "Stop Recording"
                }), (0, dG.jsx)(Wc.c, {
                  noaAction: "recordGame"
                })]
              }), (0, dG.jsx)(Bc.e, {
                className: "ReplayViewerCategoryRecordingIndicator"
              })]
            }) : (0, dG.jsxs)(GG.d, {
              className: "ReplayViewerCategoryButton",
              onClick: lk,
              disabled: !Xk,
              children: [(0, dG.jsx)("span", {
                children: "Start Recording"
              }), (0, dG.jsx)(Wc.c, {
                noaAction: "recordGame"
              })]
            })
          }), dk && (0, dG.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: zc.c.appCantSave.text
          }), Jk && !dk && (0, dG.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Recording is turned off in this game."
          }), jk && !mk && !dk && (0, dG.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Close Replay Mode to start recording."
          })]
        }), (0, dG.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, dG.jsx)(xG.b, {
            label: "Enable clipping",
            checked: kk.enableClipping,
            disabled: !Uk,
            onClick: function(kk) {
              Uk && nk.b.setClientEscMenuOptions({
                enableClipping: kk
              })
            },
            className: MQ()({
              SettingBoxDisabled: !Uk
            })
          }), (0, dG.jsx)(xG.g, {
            name: "Clip duration (seconds)",
            min: Ac.h,
            max: Ac.g,
            step: Ac.b,
            initValue: kk.clipDurationSeconds,
            onChange: function(kk) {
              nk.b.setClientEscMenuOptions({
                clipDurationSeconds: kk
              })
            },
            circleInfoText: "Longer clip durations use more memory and may affect performance.",
            disabled: !Uk || !kk.enableClipping
          })]
        }), (0, dG.jsxs)("div", {
          className: "SettingBox",
          children: [(0, dG.jsxs)(GG.d, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              gk && Zk.gameBridge.send("saveClip", null)
            },
            disabled: !gk,
            children: [(0, dG.jsx)("span", {
              children: "Record clip"
            }), (0, dG.jsx)(Wc.c, {
              noaAction: "recordClip"
            })]
          }), kk.enableClipping && !hk && Uk && !mk && (0, dG.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clip buffer is filling \u2014 play for a moment, then save."
          }), mk && (0, dG.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clipping pauses while a full recording is active."
          })]
        }), (0, dG.jsxs)("div", {
          className: "SettingBox",
          children: [(0, dG.jsxs)(GG.d, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              (0, Nc.g)(!0), ek.f.close()
            },
            disabled: xk,
            children: [(0, dG.jsx)("span", {
              children: "Open Replay Mode"
            }), (0, dG.jsx)(Wc.c, {
              noaAction: "replayViewerOpen"
            })]
          }), xk && (0, dG.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Replay Mode is already open."
          })]
        }), (0, dG.jsxs)("div", {
          className: "SettingBox",
          children: [(0, dG.jsx)("div", {
            className: "ReplayViewerCategoryTutorialTitle",
            children: "How to use Replay Mode"
          }), (0, dG.jsx)("iframe", {
            className: "ReplayViewerCategoryTutorial",
            src: "https://www.youtube.com/embed/-FsT0rNSuYA?playsinline=1&rel=0",
            title: "How to use Replay Mode",
            allow: "accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",
            allowFullScreen: !0,
            loading: "lazy"
          })]
        })]
      })
    }));
    var Fc = Gk(5066);
    const fc = {
      kind: "bug",
      categories: {
        bug: null,
        feedback: null
      },
      severities: {
        bug: "minor",
        feedback: null
      },
      text: "",
      game: ""
    };
    let rc = fc,
      sc = null,
      kx = 0;

    function mx() {
      var kk;
      const mk = Hm.userContextManager.peekCurrentUserContextOwner();
      return null === mk ? null : null !== (kk = mk.signedInAccountId()) && void 0 !== kk ? kk : "guest"
    }

    function Gx(kk, mk) {
      return kk.kind === mk.kind && kk.categories.bug === mk.categories.bug && kk.categories.feedback === mk.categories.feedback && kk.severities.bug === mk.severities.bug && kk.severities.feedback === mk.severities.feedback && kk.text === mk.text && kk.game === mk.game
    }

    function Qx() {
      const kk = mx();
      return null !== kk && null !== sc && kk !== sc && cx(), {
        opened: rc,
        owner: null !== kk && void 0 !== kk ? kk : sc,
        confirmedSends: kx
      }
    }

    function hx(kk, mk) {
      rc = function(kk) {
        let {
          categories: mk,
          text: Gk,
          game: Qk
        } = kk;
        return null === mk.bug && null === mk.feedback && "" === Gk && "" === Qk
      }(kk) ? fc : kk, sc = null !== mk && void 0 !== mk ? mk : mx()
    }

    function cx() {
      rc = fc, sc = null
    }
    const xx = {
        bug: "feedback:kindBug",
        feedback: "feedback:kindFeedback"
      },
      Hx = {
        performance: "feedback:bugPerformance",
        connection: "feedback:bugConnection",
        gameplay: "feedback:bugGameplay",
        controls: "feedback:bugControls",
        graphics: "feedback:bugGraphics",
        ui: "feedback:bugUi",
        audio: "feedback:bugAudio",
        account: "feedback:bugAccount",
        shop: "feedback:bugShop",
        worlds: "feedback:bugWorlds",
        social: "feedback:bugSocial",
        other: "feedback:other"
      },
      Jx = {
        idea: "feedback:feedbackIdea",
        balance: "feedback:feedbackBalance",
        like: "feedback:feedbackLike",
        dislike: "feedback:feedbackDislike",
        other: "feedback:other"
      },
      dx = {
        bug: "feedback:howBad",
        feedback: "feedback:howImportant"
      },
      Zx = {
        bug: {
          minor: "feedback:severityMinor",
          moderate: "feedback:severityModerate",
          urgent: "feedback:severityUrgent"
        },
        feedback: {
          minor: "feedback:importanceLow",
          moderate: "feedback:importanceMedium",
          urgent: "feedback:importanceHigh"
        }
      },
      jx = {
        bug: "feedback:describeBug",
        feedback: "feedback:describeFeedback"
      },
      Mx = {
        bug: "feedback:sent",
        feedback: "feedback:sentFeedback"
      },
      nx = 1048576;

    function ex(kk) {
      return kk.contentTypes.some((kk => kk.startsWith("video/")))
    }

    function Xx(kk) {
      return {
        min: String(kk.minTextLength),
        max: String(kk.maxFiles),
        size: String(Math.floor(kk.maxFileBytes / nx))
      }
    }
    const Ux = {
      textTooShort: "feedback:tooShort",
      textTooLong: "feedback:invalid",
      badCategory: "feedback:invalid",
      badSeverity: "feedback:invalid",
      tooManyAttachments: "feedback:tooManyFiles",
      attachmentTooLarge: "feedback:fileTooBig",
      attachmentTypeNotAllowed: "feedback:fileTypeClips",
      invalid: "feedback:invalid"
    };

    function gx(kk, mk) {
      return "attachmentTypeNotAllowed" !== kk || ex(mk) ? Ux[kk] : "feedback:fileTypeImages"
    }
    var lx = Gk(6081);
    const px = {
      png: "image/png",
      jpg: "image/jpeg",
      jpeg: "image/jpeg",
      webp: "image/webp",
      mp4: "video/mp4",
      webm: "video/webm"
    };

    function qx(kk) {
      var mk;
      const Gk = null === (mk = /\.([a-z0-9]+)$/i.exec(kk.name)) || void 0 === mk ? void 0 : mk[1].toLowerCase(),
        Qk = "" === kk.type && void 0 !== Gk ? px[Gk] : void 0;
      return void 0 === Qk ? kk : new File([kk], kk.name, {
        type: Qk,
        lastModified: kk.lastModified
      })
    }

    function Cx(kk, mk) {
      return kk.contentTypes.some((kk => kk === mk))
    }

    function ox(kk) {
      let {
        files: mk,
        onChange: Gk,
        limits: hk,
        disabled: ck
      } = kk;
      const {
        t: xk
      } = (0, dk.F)(), Hk = (0, Qk.useRef)(null), [Jk, Zk] = (0, Qk.useState)(null), jk = Xx(hk);
      return (0, dG.jsxs)("div", {
        className: "PlayerFeedbackAttachments",
        children: [(0, dG.jsxs)("div", {
          className: "PlayerFeedbackAttachRow",
          children: [(0, dG.jsxs)("div", {
            className: "PlayerFeedbackHint",
            children: [ex(hk) && xk("feedback:attachHintClips", jk), !ex(hk) && xk("feedback:attachHintImages", jk)]
          }), (0, dG.jsx)("input", {
            ref: Hk,
            type: "file",
            accept: hk.contentTypes.join(","),
            multiple: !0,
            hidden: !0,
            onChange: kk => {
              var Qk;
              const ck = Array.from(null !== (Qk = kk.target.files) && void 0 !== Qk ? Qk : []);
              kk.target.value = "";
              const xk = function(kk, mk, Gk) {
                const Qk = [...kk];
                let hk = null;
                for (const ck of mk.map(qx)) {
                  let kk = null;
                  Cx(Gk, ck.type) ? 0 === ck.size ? kk = "invalid" : ck.size > Gk.maxFileBytes ? kk = "attachmentTooLarge" : Qk.length >= Gk.maxFiles && (kk = "tooManyAttachments") : kk = "attachmentTypeNotAllowed", null === kk ? Qk.push(ck) : hk ??= kk
                }
                return {
                  files: Qk,
                  refusal: hk
                }
              }(mk, ck, hk);
              Zk(xk.refusal), Gk(xk.files)
            }
          }), (0, dG.jsx)(GG.d, {
            className: "PlayerFeedbackAttachButton",
            disabled: ck || mk.length >= hk.maxFiles,
            padMouseOnly: !0,
            onClick: () => {
              (0, lx.f)(Hk.current)
            },
            children: xk("feedback:attach")
          })]
        }), mk.length > 0 && (0, dG.jsx)("ul", {
          className: "PlayerFeedbackFiles",
          "data-replay-redact": !0,
          children: mk.map(((kk, Qk) => {
            return (0, dG.jsxs)(eQ.c, {
              level: 2,
              surface: "card",
              as: "li",
              className: "PlayerFeedbackFile",
              children: [(0, dG.jsx)("span", {
                className: "PlayerFeedbackFileName",
                children: kk.name
              }), (0, dG.jsx)("span", {
                className: "PlayerFeedbackFileSize",
                children: (hk = kk.size, hk >= nx ? `${(hk/nx).toFixed(1)} MB` : `${Math.max(1,Math.round(hk/1024))} KB`)
              }), (0, dG.jsx)("button", {
                type: "button",
                className: "PlayerFeedbackFileRemove",
                "aria-label": xk("feedback:removeFile", {
                  name: kk.name
                }),
                onClick: () => {
                  Zk(null), Gk(mk.filter(((kk, mk) => mk !== Qk)))
                },
                children: (0, dG.jsx)(QG.c, {
                  name: "xmark"
                })
              })]
            }, `${Qk}:${kk.name}`);
            var hk
          }))
        }), null !== Jk && (0, dG.jsx)("div", {
          className: "PlayerFeedbackFileRefusal",
          role: "alert",
          children: xk(gx(Jk, hk), jk)
        })]
      })
    }

    function Rx(kk, mk, Gk) {
      return kk.attachmentsRefused && mk > 0 ? "feedback:sentWithoutAttachments" : kk.attachmentsFailed > 0 ? "feedback:sentAttachmentFailed" : Mx[Gk]
    }

    function Px(kk) {
      let {
        onSent: mk
      } = kk;
      const {
        t: Gk
      } = (0, dk.F)(), {
        gameState: hk
      } = (0, nk.o)(["gameState"]), ck = zm(), [xk] = (0, Qk.useState)(Qx), {
        opened: Hk
      } = xk, [Zk, jk] = (0, Qk.useState)(Hk.kind), [Mk, Xk] = (0, Qk.useState)(Hk.categories), [Uk, lk] = (0, Qk.useState)(Hk.severities), [pk, qk] = (0, Qk.useState)(Hk.text), [Ck, Rk] = (0, Qk.useState)(Hk.game), [Pk, Lk] = (0, Qk.useState)([]), [ik, Ik] = (0, Qk.useState)(!1), [Tk, vk] = (0, Qk.useState)(null), [Sk, uk] = (0, Qk.useState)(0), Dk = (0, Qk.useRef)(!0), ak = (0, Qk.useRef)(!1), wk = (0, Qk.useRef)(Hk);
      wk.current = {
        kind: Zk,
        categories: Mk,
        severities: Uk,
        text: pk,
        game: Ck
      }, (0, Qk.useEffect)((() => () => {
        Dk.current = !1, ak.current || function(kk, mk) {
          mk.confirmedSends !== kx && Gx(kk, mk.opened) || hx(kk, mk.owner)
        }(wk.current, xk)
      }), [xk]);
      const Ek = "bug" === Zk,
        Yk = Mk[Zk],
        Ok = Uk[Zk],
        Kk = pk.trim(),
        bk = Kk.length >= ck.minTextLength,
        tk = null !== Yk && bk && !ik,
        Bk = "inGame" !== hk,
        Nk = !(0, Jk.isMobileApp)(),
        Wk = Xx(ck),
        Vk = async () => {
          if (null === Yk || !tk) return;
          Ik(!0), vk(null);
          const kk = Ck.trim(),
            Gk = {
              kind: Zk,
              category: Yk,
              ...null === Ok ? {} : {
                severity: Ok
              },
              text: Kk,
              files: Pk,
              ...Bk && "" !== kk ? {
                game: kk
              } : {}
            },
            Qk = wk.current;
          let hk;
          ak.current = !0, hx(Qk, xk.owner);
          try {
            hk = await rm(Gk)
          } catch (Jk) {
            console.warn("The feedback form's report threw", Jk), hk = {
              ok: !1,
              reason: "failed"
            }
          }
          if (!0 === hk.ok) return kx++, Gx(rc, Qk) && cx(), Lh.i.showMessage({
            translationKey: Rx(hk, Pk.length, Zk)
          }), void mk();
          if (!Dk.current) {
            const kk = "disabled" === hk.reason ? "feedback:disabled" : function(kk) {
              const mk = mx();
              return Gx(rc, kk) && (null === mk || null === sc || mk === sc)
            }(Qk) ? "feedback:failedKept" : "feedback:failed";
            return void Lh.i.showMessage({
              translationKey: kk
            })
          }
          const Hk = function(kk, mk) {
            switch (kk.reason) {
              case "rateLimited":
                return "feedback:rateLimited";
              case "disabled":
                return "feedback:disabled";
              case "refused":
                return gx(kk.refusal, mk);
              default:
                return "feedback:failed"
            }
          }(hk, ck);
          ak.current = !1, Ik(!1), vk(Hk)
        }, zk = Ek ? yk.map((kk => ({
          value: kk,
          label: Gk(Hx[kk])
        }))) : Fk.map((kk => ({
          value: kk,
          label: Gk(Jx[kk])
        })));
      return (0, dG.jsxs)("div", {
        className: "PlayerFeedbackForm",
        children: [(0, dG.jsx)("fieldset", {
          className: "PlayerFeedbackFieldset",
          disabled: ik,
          children: (0, dG.jsxs)("div", {
            className: "PlayerFeedbackFields",
            children: [(0, dG.jsx)("div", {
              className: "PlayerFeedbackRow",
              children: (0, dG.jsx)(Fc.d, {
                className: "PlayerFeedbackKind",
                ariaLabel: Gk("feedback:title"),
                options: Ak.map((kk => ({
                  value: kk,
                  label: Gk(xx[kk])
                }))),
                value: Zk,
                onChange: jk
              })
            }), (0, dG.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, dG.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: Gk("feedback:type")
              }), (0, dG.jsx)(ch.b, {
                options: zk,
                value: null !== Yk && void 0 !== Yk ? Yk : "",
                placeholder: Gk("feedback:chooseType"),
                disabled: ik,
                revealOnOpen: !0,
                keyboard: !0,
                onChange: kk => {
                  if (Ek && "social" === kk.value) return uk(Sk + 1), void
                  function(kk) {
                    "inGame" === kk ? (ek.f.openPage(gk.p.LOBBY_LEADERBOARD), Lh.i.showMessage({
                      translationKey: "feedback:reportPlayerInGame"
                    })) : Jk.featureFlags.useSocialFeatures ? (ek.f.openPage(gk.p.SOCIAL), Lh.i.showMessage({
                      translationKey: "feedback:reportPlayerOutOfGame"
                    })) : Lh.i.showMessage({
                      translationKey: "general:reportFromGame"
                    })
                  }(hk);
                  Xk(Ek ? {
                    ...Mk,
                    bug: kk.value
                  } : {
                    ...Mk,
                    feedback: kk.value
                  })
                }
              }, `${Zk}-${Sk}`)]
            }), (0, dG.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, dG.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: Gk(dx[Zk])
              }), (0, dG.jsx)(Fc.d, {
                className: "PlayerFeedbackSeverity",
                ariaLabel: Gk(dx[Zk]),
                options: rk.map((kk => ({
                  value: kk,
                  label: Gk(Zx[Zk][kk])
                }))),
                value: Ok,
                onChange: kk => {
                  lk({
                    ...Uk,
                    [Zk]: kk
                  })
                }
              })]
            }), Bk && (0, dG.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, dG.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: Gk("general:game")
              }), (0, dG.jsx)(cG.d, {
                className: "PlayerFeedbackGame",
                maxLength: 40,
                defaultValue: Hk.game,
                placeholderText: Gk("feedback:gamePlaceholder"),
                ariaLabel: Gk("feedback:gamePlaceholder"),
                onValueChange: Rk
              })]
            }), (0, dG.jsx)(cG.d, {
              className: "PlayerFeedbackText",
              useTextarea: !0,
              maxLength: ck.maxTextLength,
              defaultValue: Hk.text,
              placeholderText: Gk(jx[Zk]),
              ariaLabel: Gk(jx[Zk]),
              onValueChange: qk
            }), (0, dG.jsxs)("div", {
              className: "PlayerFeedbackUnderText",
              children: [(0, dG.jsxs)("div", {
                className: "PlayerFeedbackHint",
                children: [!bk && Gk("feedback:tooShort", Wk), bk && null === Yk && Gk("feedback:chooseTypeToSend")]
              }), (0, dG.jsx)("div", {
                className: "PlayerFeedbackCount",
                children: `${pk.length} / ${ck.maxTextLength}`
              })]
            }), Nk && (0, dG.jsx)(ox, {
              files: Pk,
              onChange: Lk,
              limits: ck,
              disabled: ik
            }), Ek && (0, dG.jsx)("div", {
              className: "PlayerFeedbackHint",
              children: Gk("feedback:playerReportNote")
            })]
          })
        }), null !== Tk && (0, dG.jsx)("div", {
          className: "PlayerFeedbackError",
          role: "alert",
          children: Gk(Tk, Wk)
        }), (0, dG.jsx)("div", {
          className: "PlayerFeedbackActions",
          children: (0, dG.jsx)(GG.d, {
            className: "PlayerFeedbackSend",
            onClick: () => {
              Vk()
            },
            disabled: !tk,
            loading: ik,
            children: Gk("feedback:send")
          })
        })]
      })
    }

    function Lx() {
      const [kk, mk] = (0, Qk.useState)(0);
      return (0, Qk.useEffect)((() => {
        ! function() {
          try {
            Sm = Tm()
          } catch (kk) {
            Sm = null, console.warn("The player report's viewport wasn't read", kk)
          }
        }()
      }), []), (0, dG.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, dG.jsx)(Px, {
          onSent: () => {
            mk((kk => kk + 1))
          }
        }, kk)
      })
    }
    var ix = Gk(4130),
      Ix = Gk(4122);

    function Tx() {
      ek.f.close()
    }

    function vx() {
      const [kk, mk] = (0, Qk.useState)([]);
      return (0, Qk.useEffect)((() => {
        let kk = !1;
        return (0, ix.e)().then((Gk => {
          kk || mk(Gk)
        })).catch((kk => {
          console.warn("Failed to load the update logs", kk)
        })), () => {
          kk = !0
        }
      }), []), (0, dG.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, dG.jsx)("div", {
          className: "UpdateLogsContainer",
          children: kk.map(((kk, mk) => (0, dG.jsx)(Ix.b, {
            updateLog: kk,
            index: mk,
            close: Tx
          }, mk)))
        })
      })
    }

    function Sx() {
      return Promise.all([Gk.e(104), Gk.e(197), Gk.e(198), Gk.e(137)]).then((() => Gk(44565))).then((kk => ({
        default: kk.ShaderPackCategory
      })), (kk => (console.error("Failed to load the shader pack settings", kk), {
        default: ux
      })))
    }

    function ux() {
      const {
        t: kk
      } = (0, dk.F)();
      return (0, dG.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: kk("shaderPack:tabLoadFailed")
      })
    }
    const Dx = (0, Qk.lazy)((() => Gk.e(351).then((() => Gk(44554))).then((kk => ({
        default: kk.BloxdInformation
      }))))),
      ax = (0, Qk.lazy)(Sx);

    function wx() {
      const kk = new Date,
        mk = 6 * (kk.getMonth() + kk.getDate()) % gk.C.length;
      return [...gk.C, ...gk.C].slice(mk, mk + 6)
    }

    function Ex() {
      const {
        t: kk
      } = (0, dk.F)(), [mk] = (0, Qk.useState)(wx);
      return (0, dG.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, dG.jsxs)("div", {
          className: "SettingBox",
          children: [(0, dG.jsx)("div", {
            className: "AlternativeDomainsTitle",
            children: kk("settingsMenu:unblockedDomainsDescription")
          }), (0, dG.jsx)("div", {
            className: "AlternativeDomainsList",
            children: mk.map((kk => (0, dG.jsxs)(GG.d, {
              onClick: () => {
                window.open(`https://${kk}`)
              },
              children: [(0, dG.jsx)(QG.c, {
                name: "arrow-up-right-from-square"
              }), " ", kk]
            }, kk)))
          })]
        })
      })
    }
    const Yx = (0, Qk.memo)((function(kk) {
      let {
        tab: mk,
        inGame: Gk,
        minChunkAddDist: hk,
        setApplySettingsCallback: ck
      } = kk;
      switch (mk) {
        case "account":
          return (0, dG.jsx)(Qh, {
            inGame: Gk
          });
        case "general":
          return (0, dG.jsx)(Xh, {
            inGame: Gk
          });
        case "audio":
          return (0, dG.jsx)(gh, {});
        case "notifications":
          return (0, dG.jsx)(ah, {});
        case "graphics":
          return (0, dG.jsx)(sh, {
            minChunkAddDist: hk,
            getValue: vk,
            onChange: ak,
            setApplySettingsCallback: ck
          });
        case "texturePack":
          return (0, dG.jsx)(tc.d, {});
        case "un":
          return (0, dG.jsx)(Qk.Suspense, {
            fallback: (0, dG.jsx)(hG.b, {}),
            children: (0, dG.jsx)(ax, {
              setApplySettingsCallback: ck
            })
          });
        case "controls":
          return (0, dG.jsx)(kc.g, {});
        case "crosshair":
          return (0, dG.jsx)(Kc, {});
        case "controller":
          return (0, dG.jsx)(bc.b, {});
        case "updateLog":
          return (0, dG.jsx)(vx, {});
        case "information":
          return (0, dG.jsx)("div", {
            className: "SettingsMenuRightInner",
            children: (0, dG.jsx)("div", {
              className: "SettingBox",
              children: (0, dG.jsx)(Qk.Suspense, {
                fallback: null,
                children: (0, dG.jsx)(Dx, {})
              })
            })
          });
        case "alternativeDomains":
          return (0, dG.jsx)(Ex, {});
        case "replayViewer":
          return (0, dG.jsx)(yc, {});
        case "developerTools":
          return (0, dG.jsx)("div", {
            className: "SettingsMenuRightInner",
            children: (0, dG.jsx)(ZG, {
              setApplySettingsCallback: ck
            })
          });
        case "feedback":
          return (0, dG.jsx)(Lx, {})
      }
    }));

    function Ox(kk) {
      return kk ? "general" : "account"
    }
    const Kx = new Map,
      bx = [2, 2],
      tx = (0, Qk.memo)((function(kk) {
        let {
          show: mk
        } = kk;
        const {
          gameState: Gk,
          openSettingsCategory: hk
        } = (0, nk.o)(["gameState", "openSettingsCategory"]), {
          userContext: Lk
        } = (0, ck.b)(), {
          t: ik
        } = (0, dk.F)(), Ik = sm(), Tk = (0, Qk.useContext)(kG.h).tabs, [Sk, uk] = (0, Qk.useState)(null), Dk = (0, Qk.useRef)(null), wk = (0, Hk.n)("minChunkAddDist"), Yk = "inGame" === Gk, [Kk, bk] = (0, Qk.useState)({
          tab: Ox(Yk),
          seq: 0
        }), tk = (0, Qk.useRef)(0), [Nk, Wk] = (0, Qk.useState)(null), Ak = (0, Qk.useRef)(Nk);
        Ak.current = Nk;
        const [yk, Fk] = (0, Qk.useState)(!1), fk = (0, Qk.useRef)(null), rk = (0, Uk.k)(Mk.j, (0, Mk.d)()), sk = (kk, mk, Gk) => {
          switch (kk) {
            case "replayViewer":
              return Yk;
            case "developerTools":
              return (0, xk.f)(Lk);
            case "texturePack":
              return Jk.featureFlags.settings.canChangeTexturePack;
            case "un":
              return Jk.featureFlags.settings.canUseShaderPacks;
            case "notifications":
              return Jk.featureFlags.useSocialFeatures || null !== Lk.dailyDrop;
            case "alternativeDomains":
              return "crazygames" !== pk.siteUsed;
            case "controller":
              return Jk.featureFlags.useControllerSupport && (rk || "controller" === mk);
            case "feedback":
              return Gk;
            default:
              return !0
          }
        }, km = Kk.tab, mm = Object.keys(Rk.b).filter((kk => sk(kk, km, Ik || yk))), Gm = mm.includes(km) ? km : Ox(Yk), [Qm, hm] = (0, Qk.useState)(!1), cm = (0, Qk.useRef)(null);
        if (Qm !== mk)
          if (hm(mk), tk.current++, mk) {
            var xm;
            const kk = nk.b.get("openSettingsCategory");
            fk.current = kk, Fk(Ik);
            const mk = (0, Pk.j)() ? Kx.get(Yk) : void 0,
              Gk = cm.current,
              Qk = Gk && ek.f.stack().includes(Gk.screen) ? Gk.tab : null,
              hk = null !== (xm = null !== kk && void 0 !== kk ? kk : Qk) && void 0 !== xm ? xm : mk;
            cm.current = null, bk({
              tab: void 0 !== hk && sk(hk, hk, Ik) ? hk : Ox(Yk),
              seq: Kk.seq + 1
            }), Wk(null)
          } else {
            const kk = ek.f.stack().find((kk => "page" === kk.kind && kk.page === gk.p.SETTINGS));
            cm.current = kk ? {
              tab: Gm,
              screen: kk
            } : null
          }(0, Uk.h)("toggleFullCoordinateOverlay", (() => {
            const kk = vk("showCoordinates") && vk("showChunkCoordinates") && vk("showFPS");
            ak("showCoordinates", !kk), ak("showChunkCoordinates", !kk), ak("showFPS", !kk)
          }));
        const Hm = null !== Sk && void 0 !== Sk ? Sk : Tk;
        (0, Qk.useEffect)((() => {
          if (mk && null !== Hm) return function(kk) {
            if (Ok) return () => {};
            let mk = null,
              Gk = null;
            const Qk = () => {
                var kk;
                null !== Gk && (clearTimeout(Gk), Gk = null), null === (kk = mk) || void 0 === kk || kk.disconnect(), mk = null
              },
              hk = () => {
                const mk = Bk(kk);
                null !== mk && (Ok = !0, Qk(), (0, Ek.reportAnalyticsClick)({
                  id: "settings.unknown_tab_seen",
                  value: zk(window.location.hostname, Vk(mk))
                }))
              };
            return Gk = setTimeout((() => {
              Gk = null, hk(), Ok || (mk = new MutationObserver(hk), mk.observe(kk, {
                childList: !0,
                subtree: !0
              }))
            }), 2e3), Qk
          }(Hm)
        }), [mk, Hm]), (0, Qk.useLayoutEffect)((() => {
          null !== Dk.current && (Dk.current.scrollTop = 0)
        }), [Kk.seq]), (0, Qk.useEffect)((() => {
          if ((0, lk.F)(wk)) return;
          const [kk, mk] = (0, jk.e)(), [Gk, Qk] = (0, qk.d)(wk), hk = (0, Ck.d)(wk[0], kk, Gk), ck = (0, Ck.d)(wk[1], mk, Qk);
          Zk.gameBridge.send("setChunkAddDistance", {
            horizontal: hk,
            vertical: ck
          })
        }), [wk]);
        const Jm = (0, Qk.useCallback)((kk => {
            Wk((() => kk))
          }), []),
          dm = (0, Qk.useRef)(!1),
          Zm = (0, Qk.useRef)(null),
          jm = (0, Qk.useCallback)((async () => {
            const kk = Ak.current;
            if (null !== kk) {
              Ak.current = null, Wk(null), dm.current = !0;
              try {
                await kk()
              } finally {
                dm.current = !1;
                const kk = Zm.current;
                Zm.current = null, kk && (0, Xk.t)(ek.f.stack()) === gk.p.SETTINGS && kk()
              }
            }
          }), []),
          Mm = (0, Qk.useCallback)((async kk => {
            Kx.set(Yk, kk);
            const mk = ++tk.current;
            kk !== Gm && await jm(), mk === tk.current && bk((mk => ({
              tab: kk,
              seq: mk.seq + 1
            })))
          }), [Yk, Gm, jm]);
        return (0, Qk.useEffect)((() => {
          if (null !== hk) {
            if (nk.b.set({
                openSettingsCategory: null
              }), fk.current === hk) return fk.current = null, void Kx.set(Yk, hk);
            Mm(hk)
          }
        }), [hk, Yk, Mm]), (0, Qk.useEffect)((() => {
          if (!mk) return;
          const kk = ek.f.registerHold((kk => dm.current ? (Zm.current = kk, !0) : null !== Ak.current && (Zm.current = kk, jm(), !0)));
          return () => {
            kk(), Zm.current = null, jm()
          }
        }), [mk, jm]), mk ? (0, dG.jsx)(mG.g, {
          tabs: mm.map((kk => ({
            value: kk,
            icon: Rk.b[kk].icon,
            label: ik(Rk.b[kk].displayName)
          }))),
          value: Gm,
          ariaLabel: ik("general:settings"),
          swipeable: !0,
          tabsRef: uk,
          tallTabs: !0,
          onChange: kk => {
            Mm(kk)
          },
          children: (0, dG.jsx)("div", {
            ref: Dk,
            className: "SettingsMenu",
            children: (0, dG.jsxs)("div", {
              className: "SettingsMenuRight",
              children: [(0, dG.jsx)(Yx, {
                tab: Gm,
                inGame: Yk,
                minChunkAddDist: null !== wk && void 0 !== wk ? wk : bx,
                setApplySettingsCallback: Jm
              }, Gm), null !== Nk && (0, dG.jsx)("div", {
                className: "SettingsMenuRightFooter",
                children: (0, dG.jsx)(GG.d, {
                  className: "SettingsMenuRightFooterButton",
                  onClick: () => {
                    jm()
                  },
                  children: ik("general:apply")
                })
              })]
            })
          })
        }) : null
      }));
    var Bx = Gk(4500);

    function Nx() {
      const {
        userContext: kk
      } = (0, ck.b)();
      return (0, dG.jsxs)("div", {
        className: "CharacterCustomisationLoading",
        children: [(0, dG.jsx)("div", {
          className: "CharacterCustomisationLoadingItems"
        }), (0, dG.jsx)("div", {
          className: "CharacterCustomisationLoadingFigure",
          children: (0, dG.jsx)(Bx.e, {
            outfit: kk.getPlayerCosmetics()
          })
        })]
      })
    }
    var Wx = Gk(4521),
      Vx = Gk(3300),
      zx = Gk(39106),
      Ax = Gk(5399);
    const yx = (0, Qk.lazy)((() => (0, Wx.c)((kk => kk.loadCharacterCustomisationUI()), (kk => kk.CharacterCustomisationUI)))),
      Fx = "openCustomisationTab";

    function fx(kk) {
      var mk, Gk, hk;
      let {
        show: xk
      } = kk;
      const {
        t: Hk
      } = (0, dk.F)(), {
        userContext: Jk
      } = (0, ck.b)(), Zk = (0, mQ.usePurchasesAllowed)(), jk = (0, Qk.useRef)(null);
      var Mk, nk;
      Jk !== Hm.NULL_USER_CONTEXT && (null === (mk = jk.current) || void 0 === mk ? void 0 : mk.whamm) !== Jk.whamm && (jk.current = {
        whamm: Jk.whamm,
        mountKey: (null !== (Mk = null === (nk = jk.current) || void 0 === nk ? void 0 : nk.mountKey) && void 0 !== Mk ? Mk : -1) + 1
      });
      const [ek, Xk] = (0, Qk.useState)("characters"), [lk, pk] = (0, Qk.useState)({
        tab: "characters",
        seq: 0
      }), qk = kk => {
        pk((mk => ({
          tab: kk,
          seq: mk.seq + 1
        })))
      };
      (0, Uk.h)(Fx, qk);
      const Ck = null !== (0, Ax.j)(),
        Rk = Jk.getOwnedCosmeticPacks(),
        Pk = gk.mc.filter((kk => "pet" === kk || "aura" === kk || "hands" === kk || "walk" === kk ? Ck || (0, Vx.p)(kk).some((mk => mk !== `${kk}_none` && (0, Vx.D)(kk, mk, Rk))) : "cape" !== kk && "nameColour" !== kk || ((0, IG.c)(Jk.getPlayerRanks()) || Zk || "cape" === kk && (0, Vx.p)(kk).some((mk => !(0, Vx.u)(kk, mk) && (0, Vx.D)(kk, mk, Rk)))))).join(),
        Lk = (0, Qk.useMemo)((() => Pk.split(",")), [Pk]);
      return xk ? (0, dG.jsx)(mG.g, {
        tabs: Lk.map((kk => ({
          value: kk,
          icon: gk.O[kk],
          label: Hk(gk.R[kk])
        }))),
        value: ek,
        ariaLabel: Hk("general:customize"),
        reselectable: !0,
        onChange: qk,
        children: (0, dG.jsx)("div", {
          className: "Menu CharCustomisation",
          children: (0, dG.jsx)("div", {
            className: "CharCustomisationMain",
            children: (0, dG.jsx)(Qk.Suspense, {
              fallback: (0, dG.jsx)(Nx, {}),
              children: (0, dG.jsx)(yx, {
                sections: Lk,
                jump: lk,
                onSectionShown: Xk
              }, null !== (Gk = null === (hk = jk.current) || void 0 === hk ? void 0 : hk.mountKey) && void 0 !== Gk ? Gk : 0)
            })
          })
        })
      }) : null
    }
    var rx = Gk(39111),
      sx = Gk(6948),
      kH = Gk(6405),
      mH = Gk(6464),
      GH = Gk(12840),
      QH = Gk(39115),
      hH = Gk(39125),
      cH = Gk(9736),
      xH = Gk(2748),
      HH = Gk(7909);

    function JH(kk) {
      let {
        item: mk,
        size: Gk
      } = kk;
      const {
        image: Qk,
        schematicId: hk,
        imageColour: ck
      } = mk;
      if (hk) return (0, dG.jsx)("div", {
        className: "ShopSchematic",
        style: Gk && {
          width: `${Gk.width}rem`,
          height: `${Gk.height}rem`
        },
        children: (0, dG.jsx)(HH.d, {
          game: {
            schematicId: hk
          }
        })
      });
      if ((0, cH.h)(Qk)) {
        const kk = Gk && `${Gk.height}rem`;
        return (0, dG.jsx)("img", {
          src: IQ.h[Qk],
          style: Gk && {
            width: kk,
            height: kk
          },
          alt: Qk,
          draggable: !1
        })
      }
      var xk, Hk, Jk;
      if ((0, xH.d)(Qk)) return Gk ? (0, dG.jsx)("div", {
        className: "ShopBlock",
        style: {
          minWidth: `${Gk.width}rem`,
          height: "0",
          minHeight: `${Gk.height}rem`
        },
        children: (0, dG.jsx)(xH.b, {
          itemName: Qk,
          amount: null !== (xk = mk.amount) && void 0 !== xk ? xk : 0,
          amountFontSize: Gk.height / 4 + "rem",
          enchantmentTier: null === (Hk = mk.enchant) || void 0 === Hk ? void 0 : Hk.tier
        })
      }) : (0, dG.jsx)(xH.b, {
        itemName: Qk,
        amount: 0,
        enchantmentTier: null === (Jk = mk.enchant) || void 0 === Jk ? void 0 : Jk.tier
      });
      const dk = Qk.slice(-4);
      return ".jpg" === dk || ".png" === dk ? (0, dG.jsx)(dH, {
        image: Qk,
        width: null === Gk || void 0 === Gk ? void 0 : Gk.width
      }) : (0, dG.jsx)(QG.c, {
        name: Qk,
        className: "SelectedItemImage",
        style: {
          color: ck
        }
      })
    }

    function dH(kk) {
      let {
        image: mk,
        width: Gk
      } = kk;
      const {
        gameNameWithVariation: Qk
      } = (0, Hh.l)("connectedGame"), hk = mk.endsWith(".jpg");
      return (0, dG.jsx)("img", {
        className: MQ()({
          ShopPixelImage: !hk
        }),
        style: void 0 === Gk ? void 0 : {
          width: `${hk?1.6*Gk:Gk}rem`,
          height: "auto",
          fontSize: "1.25rem"
        },
        src: `/textures/games/${(0,iG.Cb)(Qk)}/${mk}`,
        alt: mk,
        draggable: !1
      })
    }
    var ZH = Gk(2847),
      jH = Gk(38962),
      MH = Gk(2548),
      nH = Gk(39134),
      eH = Gk(1486),
      XH = Gk(2202),
      UH = Gk(12966),
      gH = Gk(4268),
      lH = Gk(4275),
      pH = Gk(39139);
    const qH = [{
      threshold: 1e12,
      suffix: "T"
    }, {
      threshold: 1e9,
      suffix: "B"
    }, {
      threshold: 1e6,
      suffix: "M"
    }, {
      threshold: 1e3,
      suffix: "K"
    }];

    function CH(kk) {
      for (const {
          threshold: mk,
          suffix: Gk
        }
        of qH)
        if (kk >= mk) {
          const Qk = kk / mk;
          return Qk >= 100 ? `${Math.floor(Qk)}${Gk}` : Qk >= 10 ? `${Qk.toFixed(1).replace(/\.0$/,"")}${Gk}` : `${Qk.toFixed(2).replace(/\.?0+$/,"")}${Gk}`
        } return String(kk)
    }
    const oH = {
        normal: "0.8em",
        big: "1em"
      },
      RH = (0, Qk.memo)((function(kk) {
        let {
          item: mk,
          amount: Gk = 0,
          size: Qk = "normal",
          tier: hk = null
        } = kk;
        return (0, dG.jsx)("div", {
          className: MQ()("SmpSlot", `SmpSlot-${Qk}`),
          children: mk && (0, dG.jsx)(xH.b, {
            itemName: mk,
            amount: Gk > 1 ? Gk : 0,
            amountFontSize: oH[Qk],
            enchantmentTier: hk
          })
        })
      }));

    function PH(kk) {
      let {
        enchant: mk
      } = kk;
      const Gk = mk ? (0, QH.i)(mk.enchantments) : [];
      return 0 === Gk.length ? null : (0, dG.jsx)("small", {
        className: "SmpEnchantments",
        children: Gk.map((kk => {
          let [Gk, Qk] = kk;
          return (0, dG.jsxs)("span", {
            children: [(0, dG.jsx)(MH.d, {
              text: [{
                icon: (0, QH.e)(Gk, null === mk || void 0 === mk ? void 0 : mk.enchantmentData)
              }]
            }), (0, QH.f)(Gk, Qk)]
          }, Gk)
        }))
      })
    }

    function LH(kk) {
      let {
        amount: mk,
        exact: Gk = !1,
        className: Qk
      } = kk;
      return (0, dG.jsxs)("span", {
        className: MQ()("SmpGold", Qk),
        children: [(0, dG.jsx)("span", {
          className: "SmpCoin",
          children: (0, dG.jsx)(xH.b, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), Gk ? mk.toLocaleString("en-US") : CH(mk)]
      })
    }

    function iH(kk) {
      let {
        className: mk,
        children: Gk
      } = kk;
      return (0, dG.jsx)(eQ.c, {
        level: 3,
        size: "medium",
        surface: "raised",
        className: mk,
        children: Gk
      })
    }

    function IH(kk) {
      let {
        className: mk,
        children: Gk,
        ...Qk
      } = kk;
      return (0, dG.jsx)(eQ.c, {
        ...Qk,
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: mk,
        children: Gk
      })
    }

    function TH(kk) {
      let {
        count: mk = 5,
        grid: Gk = !1
      } = kk;
      return (0, dG.jsx)("div", {
        className: Gk ? "SmpCardGrid" : "SmpList",
        "aria-hidden": "true",
        children: Array.from({
          length: mk
        }, ((kk, mk) => (0, dG.jsxs)(iH, {
          className: MQ()(Gk ? "SmpListingCard" : "SmpRow", "SmpSkeleton"),
          children: [(0, dG.jsx)("div", {
            className: MQ()("SmpSlot", Gk ? "SmpSlot-big" : "SmpSlot-normal")
          }), (0, dG.jsxs)("div", {
            className: "SmpRowText",
            children: [(0, dG.jsx)("b", {}), (0, dG.jsx)("small", {})]
          }), (0, dG.jsx)("div", {
            className: "SmpSkeletonButton"
          })]
        }, mk)))
      })
    }

    function vH(kk) {
      let {
        title: mk,
        children: Gk
      } = kk;
      return (0, dG.jsxs)(eQ.c, {
        level: 2,
        surface: "raised",
        className: "SmpEmpty",
        children: [(0, dG.jsx)("b", {
          children: mk
        }), Gk && (0, dG.jsx)("small", {
          children: Gk
        })]
      })
    }

    function SH(kk) {
      let {
        entry: mk
      } = kk;
      return (0, dG.jsx)(vH, {
        title: (0, dG.jsx)(MH.d, {
          text: mk.item.customTitle
        }),
        children: (0, dG.jsx)(MH.d, {
          text: mk.item.description
        })
      })
    }

    function uH(kk) {
      return 0 === kk.options.length ? null : (0, dG.jsx)(Fc.d, {
        ...kk,
        className: MQ()("SmpChoice", kk.className),
        reselectable: !0
      })
    }

    function DH() {
      return (0, dG.jsx)("span", {
        className: "SmpLoader",
        children: (0, dG.jsx)(hG.b, {})
      })
    }

    function aH(kk) {
      let {
        value: mk,
        onChange: Gk,
        min: hk = 1,
        max: ck,
        step: xk = 1,
        label: Hk
      } = kk;
      const Jk = (0, Qk.useRef)(null),
        dk = (0, Qk.useRef)(mk);
      dk.current = mk;
      const [Zk, jk] = (0, Qk.useState)(null), Mk = kk => Math.max(hk, Math.min(ck, Math.floor(kk))), nk = kk => {
        const mk = dk.current,
          Qk = "function" === typeof xk ? xk(mk, kk) : xk,
          hk = Mk(mk + Qk * kk);
        dk.current = hk, Gk(hk)
      };
      (0, Qk.useEffect)((() => {
        if (null === Zk) return;
        let kk;
        const mk = () => {
            jk(null)
          },
          Gk = setTimeout((() => {
            kk = setInterval((() => {
              nk(Zk);
              const kk = dk.current;
              (Zk > 0 ? kk >= ck : kk <= hk) && mk()
            }), 70)
          }), 380);
        return window.addEventListener("pointerup", mk), window.addEventListener("pointercancel", mk), window.addEventListener("blur", mk), () => {
          clearTimeout(Gk), clearInterval(kk), window.removeEventListener("pointerup", mk), window.removeEventListener("pointercancel", mk), window.removeEventListener("blur", mk)
        }
      }), [Zk]), (0, Qk.useEffect)((() => {
        const kk = Jk.current;
        kk && document.activeElement !== kk && kk.value !== String(mk) && (kk.value = String(mk))
      }), [mk]), (0, Qk.useEffect)((() => {
        const kk = Jk.current;
        if (!kk) return;
        const mk = () => {
          kk.value = String(dk.current)
        };
        return kk.addEventListener("blur", mk), () => {
          kk.removeEventListener("blur", mk)
        }
      }), []);
      const ek = kk => (0, dG.jsx)("button", {
        type: "button",
        className: "SmpStepButton",
        "aria-label": `${kk>0?"More":"Less"} ${Hk}`,
        disabled: kk > 0 ? mk >= ck : mk <= hk,
        onPointerDown: mk => {
          0 === mk.button && (nk(kk), jk(kk))
        },
        onKeyDown: mk => {
          "Enter" !== mk.key && " " !== mk.key || nk(kk)
        },
        onContextMenu: kk => {
          kk.preventDefault()
        },
        children: kk > 0 ? "+" : "\u2212"
      });
      return (0, dG.jsxs)("div", {
        className: "SmpStepper",
        children: [ek(-1), (0, dG.jsx)(cG.d, {
          className: "SmpStepperInput",
          domRef: Jk,
          defaultValue: String(mk),
          ariaLabel: Hk,
          type: "text",
          blurOnEnter: !0,
          onValueChange: kk => {
            const mk = kk.replace(/[^\d]/g, "");
            Jk.current && mk !== kk && (Jk.current.value = mk), "" !== mk && Gk(Mk(Number(mk)))
          }
        }), ek(1)]
      })
    }

    function wH(kk) {
      return Math.max(1, 10 ** Math.max(0, Math.floor(Math.log10(Math.max(1, kk))) - 1))
    }
    var EH = Gk(39146),
      YH = Gk(767);
    const OH = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"];
    YH.v, iG.uc.length;
    new Map;
    var KH = Gk(6291);

    function bH(kk, mk) {
      var Gk;
      return mk && (null === (Gk = kk[mk]) || void 0 === Gk ? void 0 : Gk.smp) || null
    }

    function tH(kk, mk) {
      const Gk = [];
      for (const hk of (0, pH.l)(kk)) {
        var Qk;
        const ck = kk[hk];
        (null === (Qk = ck.smp) || void 0 === Qk ? void 0 : Qk.kind) === mk && Gk.push({
          key: hk,
          item: ck,
          meta: ck.smp
        })
      }
      return Gk
    }

    function BH(kk, mk) {
      var Gk;
      return null !== (Gk = tH(kk, mk)[0]) && void 0 !== Gk ? Gk : null
    }
    const NH = "50% 0% 50% 0%",
      WH = [{
        divisor: 864e5,
        suffix: "d"
      }, {
        divisor: 36e5,
        suffix: "h"
      }, {
        divisor: 6e4,
        suffix: "m"
      }, {
        divisor: 1e3,
        suffix: "s"
      }];

    function VH(kk) {
      const mk = kk - (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now());
      for (const {
          divisor: Gk,
          suffix: Qk
        }
        of WH)
        if (mk >= Gk) return `${Math.floor(mk/Gk)}${Qk}`;
      return "<1s"
    }

    function zH(kk) {
      const mk = kk.map(GH.e),
        Gk = [];
      return mk.forEach(((kk, Qk) => {
        const hk = function(kk) {
            const mk = kk.match(/\d+/);
            return mk ? Number(mk[0]) : 0
          }(kk),
          ck = Qk === mk.length - 1;
        (ck || 1 === hk || 10 === hk || 100 === hk) && Gk.push({
          label: kk,
          quantity: hk,
          isAll: ck
        })
      })), Gk
    }
    let AH = null;

    function yH(kk, mk) {
      const Gk = mk.trim().toLowerCase();
      if (!Gk) return [];
      const Qk = kk => {
          if (kk === Gk) return 0;
          if (kk.startsWith(Gk)) return 1;
          const mk = kk.indexOf(Gk);
          return -1 === mk ? -1 : 2 + mk
        },
        hk = [];
      for (const Hk of kk) {
        const kk = [Qk(Hk.lowerLabel), Qk(Hk.lowerName)].filter((kk => -1 !== kk));
        kk.length && hk.push({
          item: Hk,
          rank: Math.min(...kk)
        })
      }
      if (hk.length > 0) return hk.sort(((kk, mk) => kk.rank - mk.rank)).map((kk => kk.item));
      const ck = [...Gk],
        xk = kk => {
          let mk = 0;
          for (const Gk of ck) {
            if (mk = kk.indexOf(Gk, mk), -1 === mk) return !1;
            mk++
          }
          return !0
        };
      return kk.filter((kk => xk(kk.lowerLabel) || xk(kk.lowerName)))
    }

    function FH(kk, mk) {
      var Gk;
      return null !== (Gk = null === kk || void 0 === kk ? void 0 : kk[mk]) && void 0 !== Gk ? Gk : mk
    }

    function fH(kk, mk) {
      const Gk = kk.userInput;
      return void 0 !== mk && "dropdown" === (null === Gk || void 0 === Gk ? void 0 : Gk.type) && Gk.dropdownOptions.map(GH.e).includes(mk) ? mk : function(kk) {
        const mk = kk.userInput;
        if ("dropdown" !== (null === mk || void 0 === mk ? void 0 : mk.type) || 0 === mk.dropdownOptions.length) return null;
        const Gk = mk.dropdownOptions.map(GH.e);
        return mk.initialValue && Gk.includes(mk.initialValue) ? mk.initialValue : Gk[Gk.length - 1]
      }(kk)
    }

    function rH(kk) {
      return void 0 === kk ? "" : JSON.stringify(kk)
    }
    const sH = (0, Qk.createContext)(null);

    function kJ() {
      return (0, Qk.useContext)(sH)
    }
    var mJ = Gk(5555);
    const GJ = (0, Qk.memo)((function(kk) {
        let {
          name: mk,
          label: Gk,
          onPick: Qk
        } = kk;
        return (0, dG.jsxs)(IH, {
          className: "SmpCatalogueTile",
          title: Gk,
          onClick: () => {
            Qk(mk)
          },
          children: [(0, dG.jsx)(RH, {
            item: mk,
            size: "big"
          }), (0, dG.jsx)("span", {
            children: Gk
          })]
        })
      })),
      QJ = (0, Qk.memo)((function(kk) {
        let {
          items: mk,
          query: Gk,
          onPick: hk
        } = kk;
        const {
          t: ck
        } = (0, dk.F)(), [xk, Hk] = (0, Qk.useState)(new Set), Jk = (0, Qk.useMemo)((() => function(kk) {
          const mk = new Map;
          for (const Gk of kk) {
            let kk = mk.get(Gk.category);
            kk || (kk = [], mk.set(Gk.category, kk)), kk.push(Gk)
          }
          return [...OH, "other"].filter((kk => mk.has(kk))).map((kk => ({
            category: kk,
            items: mk.get(kk)
          })))
        }(mk)), [mk]), Zk = (0, Qk.useMemo)((() => yH(mk, Gk).slice(0, 60)), [mk, Gk]);
        return Gk.trim() ? 0 === Zk.length ? (0, dG.jsx)(vH, {
          title: ck("smpShop:noItemsFound", {
            query: Gk.trim()
          }),
          children: ck("smpShop:tryShorterName")
        }) : (0, dG.jsx)(mJ.c, {
          lazyLoadedClassName: "SmpCatalogueGrid",
          observerRoot: "SmpBody",
          rootMargin: NH,
          observerUpdateDeps: [Gk],
          children: Zk.map((kk => (0, dG.jsx)(GJ, {
            name: kk.name,
            label: kk.label,
            onPick: hk
          }, kk.name)))
        }) : (0, dG.jsx)(dG.Fragment, {
          children: Jk.map((kk => {
            let {
              category: mk,
              items: Gk
            } = kk;
            const Qk = xk.has(mk) || Gk.length <= 48,
              Jk = Qk ? Gk : Gk.slice(0, 48);
            return (0, dG.jsxs)("section", {
              className: "SmpCatalogueSection",
              children: [(0, dG.jsxs)("h4", {
                children: [ck("other" === mk ? "smpShop:otherItems" : `creativeInventory:${mk}`), !Qk && (0, dG.jsx)("button", {
                  type: "button",
                  className: "SmpLink",
                  onClick: () => {
                    Hk(new Set([...xk, mk]))
                  },
                  children: ck("smpShop:showAll", {
                    count: Gk.length
                  })
                })]
              }), (0, dG.jsx)(mJ.c, {
                lazyLoadedClassName: "SmpCatalogueGrid",
                observerRoot: "SmpBody",
                rootMargin: NH,
                observerUpdateDeps: [Qk],
                children: Jk.map((kk => (0, dG.jsx)(GJ, {
                  name: kk.name,
                  label: kk.label,
                  onPick: hk
                }, kk.name)))
              })]
            }, mk)
          }))
        })
      }));

    function hJ(kk, mk) {
      const {
        searched: Gk,
        shown: hk,
        searchFor: ck,
        loading: xk
      } = function(kk, mk) {
        var Gk;
        const hk = kJ(),
          [ck, xk] = (0, Qk.useState)(void 0),
          Hk = (0, Qk.useRef)(void 0),
          Jk = (0, Qk.useRef)(0),
          dk = (0, Qk.useRef)(void 0),
          Zk = null !== (Gk = null === kk || void 0 === kk ? void 0 : kk.meta.item) && void 0 !== Gk ? Gk : null,
          jk = !!kk && hk.isPending(kk.key);
        (0, Qk.useEffect)((() => {
          if (!kk || jk || !mk || void 0 === ck || ck === Zk) return;
          const Gk = ck === Hk.current && hk.gaveUpAt(kk.key) > Jk.current && dk.current !== ck;
          (ck !== Hk.current || Gk) && hk.act(kk.key, null !== ck && void 0 !== ck ? ck : "*", Gk) && (Gk && (dk.current = ck), Hk.current = ck, Jk.current = Date.now())
        }), [kk, jk, mk, ck, Zk, hk]);
        const Mk = (0, Qk.useCallback)((kk => {
            Hk.current = void 0, dk.current = void 0, xk(kk)
          }), []),
          nk = void 0 !== ck && ck !== Zk && (jk || Hk.current !== ck);
        return {
          searched: Zk,
          shown: nk ? ck : Zk,
          searchFor: Mk,
          loading: nk || jk || null !== Zk && !mk
        }
      }(kk, mk), Hk = (0, Qk.useMemo)((() => function() {
        var kk;
        let mk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          Gk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          Qk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const hk = `${(0,KH.j)()}\x1f${mk.join("\x1e")}\x1f${Gk.join("\x1e")}\x1f${JSON.stringify(Qk)}`;
        if ((null === (kk = AH) || void 0 === kk ? void 0 : kk.key) === hk) return AH.items;
        const ck = new Set(Gk),
          xk = new Set,
          Hk = [],
          Jk = (kk, mk) => {
            var Gk;
            if (!kk || xk.has(kk) || ck.has(kk)) return;
            xk.add(kk);
            const hk = null !== (Gk = Qk[kk]) && void 0 !== Gk ? Gk : kk;
            Hk.push({
              name: kk,
              label: hk,
              lowerLabel: hk.toLowerCase(),
              lowerName: kk.toLowerCase(),
              category: mk
            })
          };
        for (const Zk of (0, EH.creativeItemIds)()) {
          var dk;
          (0, EH.itemIsDisabled)(Zk, !0, !0, !1) || (0, EH.showOnlyInCreativeSearch)(Zk) || Jk((0, KH.f)(Zk), null !== (dk = (0, EH.creativeCategoryOf)(Zk)) && void 0 !== dk ? dk : "other")
        }
        for (const Zk of mk) Jk(Zk, "other");
        return AH = {
          key: hk,
          items: Hk
        }, Hk
      }(null === kk || void 0 === kk ? void 0 : kk.meta.extra, null === kk || void 0 === kk ? void 0 : kk.meta.excluded, null === kk || void 0 === kk ? void 0 : kk.meta.names)), [null === kk || void 0 === kk ? void 0 : kk.meta.extra, null === kk || void 0 === kk ? void 0 : kk.meta.excluded, null === kk || void 0 === kk ? void 0 : kk.meta.names]), [Jk, dk] = (0, Qk.useState)(""), [Zk, jk] = (0, Qk.useState)(0), [Mk, nk] = (0, Qk.useState)("recent"), ek = (0, Qk.useCallback)((kk => {
        dk(""), jk((kk => kk + 1)), ck(kk)
      }), [ck]), Xk = "browse" === Mk || "" !== Jk.trim();
      return {
        searched: Gk,
        shown: hk,
        searchFor: ck,
        loading: xk,
        catalogue: Hk,
        names: null === kk || void 0 === kk ? void 0 : kk.meta.names,
        query: Jk,
        setQuery: dk,
        searchBoxKey: Zk,
        pickItem: ek,
        setView: nk,
        browsing: Xk
      }
    }

    function cJ(kk) {
      let {
        browser: mk,
        children: Gk
      } = kk;
      const {
        t: Qk
      } = (0, dk.F)(), hk = kJ();
      return (0, dG.jsxs)("div", {
        className: "SmpTopBar",
        children: [(0, dG.jsx)("div", {
          className: "SmpSearch",
          children: (0, dG.jsx)(cG.d, {
            className: "SmpSearchInput",
            placeholderText: Qk("smpShop:searchPlaceholder"),
            defaultValue: mk.query,
            onValueChange: kk => {
              mk.setQuery(kk), mk.searched && kk.trim() && mk.searchFor(null)
            },
            blurOnEnter: !0,
            onEnter: () => {
              const kk = yH(mk.catalogue, mk.query)[0];
              kk ? mk.pickItem(kk.name) : mk.query.trim() && hk.notify(Qk("smpShop:noItemsFound", {
                query: mk.query.trim()
              }))
            }
          }, mk.searchBoxKey)
        }), Gk]
      })
    }

    function xJ(kk) {
      let {
        browser: mk,
        recentLabel: Gk,
        children: Qk
      } = kk;
      const {
        t: hk
      } = (0, dk.F)();
      return (0, dG.jsxs)("div", {
        className: "SmpViewBar",
        children: [(0, dG.jsx)(uH, {
          options: [{
            value: "recent",
            label: Gk
          }, {
            value: "browse",
            label: hk("smpShop:browseItems")
          }],
          value: mk.browsing ? "browse" : "recent",
          onChange: mk.setView,
          ariaLabel: hk("smpShop:show")
        }), !mk.browsing && Qk]
      })
    }

    function HJ(kk) {
      let {
        item: mk,
        names: Gk,
        summary: Qk,
        onBack: hk,
        children: ck
      } = kk;
      const {
        t: xk
      } = (0, dk.F)();
      return (0, dG.jsxs)("div", {
        className: "SmpItemHeader",
        children: [(0, dG.jsx)(GG.b, {
          className: "SmpBackButton",
          onClick: hk,
          children: xk("general:back")
        }), (0, dG.jsx)(RH, {
          item: mk,
          size: "big"
        }), (0, dG.jsxs)("div", {
          className: "SmpItemHeaderText",
          children: [(0, dG.jsx)("b", {
            children: FH(Gk, mk)
          }), Qk && (0, dG.jsx)("small", {
            children: Qk
          })]
        }), ck]
      })
    }

    function JJ(kk) {
      let {
        browser: mk,
        className: Gk,
        action: Qk,
        above: hk,
        list: ck,
        summary: xk,
        recentLabel: Hk,
        listControls: Jk,
        onBack: dk
      } = kk;
      return (0, dG.jsxs)("div", {
        className: MQ()("SmpScreen", Gk),
        children: [(0, dG.jsx)(cJ, {
          browser: mk,
          children: Qk
        }), mk.shown && (0, dG.jsx)(HJ, {
          item: mk.shown,
          names: mk.names,
          summary: !mk.loading && xk,
          onBack: () => {
            null === dk || void 0 === dk || dk(), mk.searchFor(null)
          },
          children: Jk
        }), hk, mk.shown ? ck : (0, dG.jsxs)(dG.Fragment, {
          children: [(0, dG.jsx)(xJ, {
            browser: mk,
            recentLabel: Hk,
            children: Jk
          }), mk.browsing ? (0, dG.jsx)(QJ, {
            items: mk.catalogue,
            query: mk.query,
            onPick: mk.pickItem
          }) : ck]
        })]
      })
    }

    function dJ(kk, mk) {
      const Gk = kk.map((kk => {
        let {
          meta: mk
        } = kk;
        return mk.pricePerItem
      }));
      return "min" === mk ? Math.min(...Gk) : Math.max(...Gk)
    }
    var ZJ = Gk(10306);
    const jJ = (0, Qk.memo)((function(kk) {
      var mk, Gk, Qk;
      const {
        t: hk
      } = (0, dk.F)(), ck = null === kk.seller, xk = kk.quantity * kk.pricePerItem;
      return (0, dG.jsxs)(iH, {
        className: kk.grid ? "SmpListingCard" : "SmpRow SmpListingRow",
        children: [(0, dG.jsx)(RH, {
          item: kk.item,
          amount: kk.quantity,
          size: kk.grid ? "big" : "normal",
          tier: null !== (mk = null === (Gk = kk.enchant) || void 0 === Gk ? void 0 : Gk.tier) && void 0 !== mk ? mk : null
        }), (0, dG.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, dG.jsx)("b", {
            children: (0, dG.jsx)(MH.d, {
              text: null !== (Qk = kk.title) && void 0 !== Qk ? Qk : `${kk.quantity}x ${kk.item}`
            })
          }), (0, dG.jsx)(PH, {
            enchant: kk.enchant
          }), (0, dG.jsxs)("small", {
            className: "SmpListingFacts",
            children: [(0, dG.jsx)("span", {
              children: ck ? hk("smpShop:you") : (0, dG.jsx)(MH.d, {
                text: [{
                  entityName: kk.seller
                }]
              })
            }), (0, dG.jsx)("span", {
              children: hk("smpShop:timeLeft", {
                time: VH(kk.expiresAt)
              })
            })]
          })]
        }), (0, dG.jsxs)("div", {
          className: "SmpRowPrice",
          children: [(0, dG.jsx)(LH, {
            amount: kk.pricePerItem
          }), (0, dG.jsx)("small", {
            children: hk("smpShop:each")
          })]
        }), (0, dG.jsx)(GG.d, {
          className: "SmpBuyButton",
          disabled: ck || !kk.canAfford && !kk.busy,
          loading: kk.busy,
          onClick: () => {
            kk.onBuy(kk.itemKey)
          },
          children: ck ? hk("smpShop:yours") : (0, dG.jsx)(LH, {
            amount: xk
          })
        })]
      })
    }));

    function MJ(kk) {
      let {
        view: mk,
        onChange: Gk
      } = kk;
      const {
        t: Qk
      } = (0, dk.F)();
      return (0, dG.jsx)(Fc.d, {
        className: "SmpChoice SmpViewToggle",
        ariaLabel: Qk("smpShop:layout"),
        options: [{
          value: "list",
          label: (0, dG.jsx)(QG.c, {
            name: "list"
          }),
          ariaLabel: Qk("smpShop:listView")
        }, {
          value: "grid",
          label: (0, dG.jsx)(QG.c, {
            name: "grid-2"
          }),
          ariaLabel: Qk("smpShop:gridView")
        }],
        value: mk,
        onChange: Gk
      })
    }

    function nJ(kk) {
      let {
        entries: mk,
        view: Gk
      } = kk;
      const {
        t: Qk
      } = (0, dk.F)(), hk = kJ(), ck = "grid" === Gk;
      return (0, dG.jsxs)(dG.Fragment, {
        children: [!ck && (0, dG.jsxs)("div", {
          className: "SmpColumns",
          "aria-hidden": "true",
          children: [(0, dG.jsx)("span", {}), (0, dG.jsx)("span", {
            children: Qk("smpShop:columnItem")
          }), (0, dG.jsx)("span", {
            children: Qk("smpShop:columnPriceEach")
          }), (0, dG.jsx)("span", {
            children: Qk("smpShop:columnTotal")
          })]
        }), (0, dG.jsx)(mJ.c, {
          lazyLoadedClassName: ck ? "SmpCardGrid" : "SmpList",
          observerRoot: "SmpBody",
          rootMargin: NH,
          observerUpdateDeps: [mk.length],
          children: mk.map((kk => {
            let {
              key: mk,
              item: Gk,
              meta: Qk
            } = kk;
            const xk = Qk.quantity * Qk.pricePerItem;
            return (0, dG.jsx)(jJ, {
              itemKey: mk,
              item: Qk.item,
              title: Gk.customTitle,
              quantity: Qk.quantity,
              pricePerItem: Qk.pricePerItem,
              seller: Qk.seller,
              expiresAt: Qk.expiresAt,
              enchant: Gk.enchant,
              busy: hk.isPending(mk) || null !== Qk.seller && !1 === Gk.canBuy,
              canAfford: hk.canAfford(Gk, xk),
              grid: ck,
              onBuy: hk.act
            }, mk)
          }))
        }, Gk)]
      })
    }
    const eJ = [1, 10, 100],
      XJ = [1, 10, 100, 999];

    function UJ(kk) {
      var mk, Gk, hk, ck, xk, Hk, Jk, Zk, jk, Mk;
      const {
        t: nk
      } = (0, dk.F)(), ek = kJ(), {
        creator: Xk,
        mode: Uk
      } = kk, [gk, lk] = (0, Qk.useState)(null !== (mk = null === Xk || void 0 === Xk ? void 0 : Xk.meta.item) && void 0 !== mk ? mk : null), [pk, qk] = (0, Qk.useState)(1), [Ck, Rk] = (0, Qk.useState)(0), [Pk, Lk] = (0, Qk.useState)(""), [ik, Ik] = (0, Qk.useState)(0), Tk = (0, Qk.useRef)(gk), vk = (0, Qk.useRef)(!1), [Sk, uk] = (0, Qk.useState)(!1), Dk = null !== (Gk = null === Xk || void 0 === Xk ? void 0 : Xk.meta.item) && void 0 !== Gk ? Gk : null, ak = null !== (hk = null === Xk || void 0 === Xk ? void 0 : Xk.meta.owned) && void 0 !== hk ? hk : 0;
      (0, Qk.useEffect)((() => {
        kk.searching || null === Dk || Dk === Tk.current || (Tk.current = Dk, vk.current = !1, lk(Dk), Rk(0), qk("list" === Uk ? Math.max(1, ak) : 1))
      }), [Dk, kk.searching]);
      const wk = !!Xk && !!gk && Xk.meta.item === gk,
        Ek = wk ? Xk.meta.owned : null !== (ck = null === (xk = kk.inventory) || void 0 === xk || null === (Hk = xk.find((kk => kk.item === gk))) || void 0 === Hk ? void 0 : Hk.quantity) && void 0 !== ck ? ck : 0,
        Yk = "list" === Uk ? Math.max(1, Ek) : 45954,
        Ok = null !== (Jk = kk.prices[0]) && void 0 !== Jk ? Jk : null,
        Kk = kk.prices.length ? Math.round(kk.prices.reduce(((kk, mk) => kk + mk), 0) / kk.prices.length) : null,
        bk = null === (Zk = kk.inventory) || void 0 === Zk || null === (jk = Zk.find((kk => kk.item === gk))) || void 0 === jk ? void 0 : jk.sellPrice;
      (0, Qk.useEffect)((() => {
        var kk;
        wk && (qk((kk => "list" === Uk ? Math.min(Math.max(1, kk), Math.max(1, Ek)) : kk)), vk.current || Rk(null !== (kk = null !== Ok && void 0 !== Ok ? Ok : Kk) && void 0 !== kk ? kk : Math.max(1, null !== bk && void 0 !== bk ? bk : 1)))
      }), [wk, Ek, gk, Ok, Kk]);
      const tk = kk => {
          vk.current = !0, Rk(kk)
        },
        Bk = mk => {
          var Gk, Qk, hk;
          Tk.current = mk, vk.current = !1, uk(!1), Lk(""), Ik((kk => kk + 1)), lk(mk), Rk(0), qk("list" === Uk && null !== (Gk = null === (Qk = kk.inventory) || void 0 === Qk || null === (hk = Qk.find((kk => kk.item === mk))) || void 0 === hk ? void 0 : hk.quantity) && void 0 !== Gk ? Gk : 1), (null === Xk || void 0 === Xk ? void 0 : Xk.meta.item) !== mk && kk.onPickItem(mk)
        },
        Nk = pk * Ck,
        Wk = "list" === Uk && null !== Xk && void 0 !== Xk && Xk.meta.fee ? function(kk, mk) {
          const Gk = Math.max(0, mk - kk.taxFreeAllowance);
          return Math.ceil(Math.round(Gk * kk.rate * 1e6) / 1e6)
        }(Xk.meta.fee, Nk) : 0,
        Vk = !!Xk && ek.isPending(Xk.key),
        zk = wk && !kk.searching && pk >= 1 && Ck >= 1 && ("order" === Uk || Ek >= pk) && !Vk,
        Ak = !!gk && !wk && !kk.searching && pk >= 1 && Ck >= 1,
        yk = () => {
          zk ? ek.act(Xk.key, `${pk}|${Ck}`) : Ak && (kk.onPickItem(gk), uk(!0))
        };
      (0, Qk.useEffect)((() => {
        Sk && wk && !kk.searching && (uk(!1), yk())
      }), [Sk, wk, kk.searching]);
      const Fk = !!gk && !wk && (kk.searching || Sk),
        fk = gk ? FH(kk.names, gk) : "",
        rk = (0, Qk.useMemo)((() => yH(kk.catalogue, Pk).slice(0, 8)), [kk.catalogue, Pk]),
        sk = ("list" === Uk ? eJ.filter((kk => kk < Ek)) : XJ).map((kk => ({
          value: kk,
          label: String(kk)
        })));
      "list" === Uk && Ek > 0 && sk.push({
        value: Ek,
        label: nk("smpShop:all", {
          count: Ek
        })
      });
      const km = [];
      return null !== Ok && (Ok > 1 && km.push({
        value: Ok - 1,
        label: nk("smpShop:undercut", {
          price: CH(Ok - 1)
        })
      }), km.push({
        value: Ok,
        label: nk("smpShop:lowest", {
          price: CH(Ok)
        })
      })), null !== Kk && Kk !== Ok && km.push({
        value: Kk,
        label: nk("smpShop:average", {
          price: CH(Kk)
        })
      }), (0, dG.jsxs)(eQ.c, {
        level: 3,
        surface: "panel",
        className: "SmpTradeForm",
        children: [(0, dG.jsxs)("div", {
          className: "SmpTradeFormHead",
          children: [(0, dG.jsx)("b", {
            children: nk("list" === Uk ? "smpShop:sellOnMarket" : "smpShop:createOrder")
          }), (0, dG.jsx)(IH, {
            className: "SmpIconButton",
            "aria-label": nk("smpShop:close"),
            onClick: kk.onClose,
            children: (0, dG.jsx)(QG.c, {
              name: "xmark"
            })
          })]
        }), "list" === Uk && (0, dG.jsx)("div", {
          className: "SmpPicker",
          role: "listbox",
          children: null !== (Mk = kk.inventory) && void 0 !== Mk && Mk.length ? kk.inventory.map((kk => {
            let {
              item: mk,
              quantity: Gk
            } = kk;
            return (0, dG.jsx)(IH, {
              title: mk,
              className: MQ()("SmpPickerSlot", {
                SmpPickerSlotOn: mk === gk
              }),
              onClick: () => {
                Bk(mk)
              },
              children: (0, dG.jsx)(RH, {
                item: mk,
                amount: Gk
              })
            }, mk)
          })) : (0, dG.jsx)("span", {
            className: "SmpMuted",
            children: nk("smpShop:nothingToList")
          })
        }), ("list" === Uk || !gk) && (0, dG.jsxs)("div", {
          className: "SmpItemSearch",
          children: [(0, dG.jsx)(cG.d, {
            className: "SmpSearchInput",
            placeholderText: nk("list" === Uk ? "smpShop:listSearchPlaceholder" : "smpShop:orderSearchPlaceholder"),
            defaultValue: Pk,
            onValueChange: Lk,
            blurOnEnter: !0,
            onEnter: () => {
              rk[0] && Bk(rk[0].name)
            }
          }, ik), rk.length > 0 && (0, dG.jsx)("div", {
            className: "SmpPicker",
            children: rk.map((kk => {
              let {
                name: mk
              } = kk;
              return (0, dG.jsx)(IH, {
                title: mk,
                className: MQ()("SmpPickerSlot", {
                  SmpPickerSlotOn: mk === gk
                }),
                onClick: () => {
                  Bk(mk)
                },
                children: (0, dG.jsx)(RH, {
                  item: mk
                })
              }, mk)
            }))
          })]
        }), gk && (0, dG.jsxs)(dG.Fragment, {
          children: [(0, dG.jsxs)("div", {
            className: "SmpPickedName",
            children: [fk, Fk && (0, dG.jsx)(DH, {})]
          }), (0, dG.jsxs)("div", {
            className: "SmpFormGrid",
            children: [(0, dG.jsxs)("div", {
              className: "SmpField",
              children: [(0, dG.jsxs)("span", {
                children: [nk("smpShop:quantity"), "list" === Uk && wk && (0, dG.jsx)("small", {
                  children: nk("smpShop:youHave", {
                    count: Ek
                  })
                })]
              }), (0, dG.jsx)(aH, {
                value: pk,
                onChange: qk,
                max: Yk,
                label: nk("smpShop:quantity")
              }), (0, dG.jsx)(uH, {
                options: sk,
                value: pk,
                onChange: qk,
                ariaLabel: nk("smpShop:quantity")
              })]
            }), (0, dG.jsxs)("div", {
              className: "SmpField",
              children: [(0, dG.jsx)("span", {
                children: nk("smpShop:pricePerItem")
              }), (0, dG.jsx)(aH, {
                value: Math.max(1, Ck),
                onChange: tk,
                max: 9999999,
                step: wH,
                label: nk("smpShop:pricePerItem")
              }), (0, dG.jsx)(uH, {
                options: km,
                value: Ck,
                onChange: tk,
                ariaLabel: nk("smpShop:pricePerItem")
              })]
            })]
          }), "list" === Uk && (0, dG.jsxs)("div", {
            className: "SmpTradeSummary",
            children: [(0, dG.jsxs)("span", {
              children: [nk("smpShop:youGet"), " ", (0, dG.jsx)(LH, {
                amount: Math.max(0, Nk - Wk),
                exact: !0
              })]
            }), (0, dG.jsx)("small", {
              children: Wk > 0 ? nk("smpShop:listingFee", {
                fee: Wk.toLocaleString("en-US")
              }) : nk("smpShop:listingRules")
            })]
          }), (0, dG.jsx)(GG.p, {
            className: "SmpSubmit",
            disabled: !zk && !Ak && !Vk,
            loading: Vk || Fk || wk && kk.searching,
            onClick: yk,
            children: "list" === Uk ? nk("smpShop:listButton", {
              count: pk,
              item: fk
            }) : (0, dG.jsxs)(dG.Fragment, {
              children: [nk("smpShop:orderButton", {
                count: pk,
                item: fk
              }), " ", Ck >= 1 && (0, dG.jsx)(LH, {
                amount: Nk
              })]
            })
          })]
        })]
      })
    }

    function gJ() {
      var kk;
      const {
        t: mk
      } = (0, dk.F)(), Gk = kJ(), hk = null === (kk = Gk.shopInfo[Gk.categoryKey]) || void 0 === kk ? void 0 : kk.items, ck = BH(hk, "search"), xk = BH(hk, "creator"), Hk = tH(hk, "enchantedCreator"), Jk = tH(hk, "listing"), Zk = BH(hk, "empty"), jk = hJ(ck, Jk.length > 0 || null !== Zk), {
        searched: Mk,
        shown: nk,
        loading: ek
      } = jk, [Xk, Uk] = (0, Qk.useState)(!1), [gk, lk] = function() {
        const [kk, mk] = (0, ZJ.c)("smpMarketView", "list");
        return ["grid" === kk ? "grid" : "list", mk]
      }(), pk = "grid" === gk, qk = (0, Qk.useMemo)((() => Jk.filter((kk => {
        let {
          meta: mk
        } = kk;
        return null !== mk.seller && mk.item === Mk
      })).map((kk => {
        let {
          meta: mk
        } = kk;
        return mk.pricePerItem
      })).sort(((kk, mk) => kk - mk))), [Jk, Mk]), Ck = (0, Qk.useMemo)((() => {
        const kk = new Set(jk.catalogue.map((kk => {
          let {
            name: mk
          } = kk;
          return mk
        })));
        return function(kk) {
          for (const mk in kk)
            if ("sell" === kk[mk].smp) return tH(kk[mk].items, "sell").filter((kk => {
              let {
                item: mk
              } = kk;
              return !mk.enchant
            })).map((kk => {
              let {
                meta: mk
              } = kk;
              return {
                item: mk.item,
                quantity: mk.quantity,
                sellPrice: mk.pricePerItem
              }
            }));
          return []
        }(Gk.shopInfo).filter((mk => {
          let {
            item: Gk
          } = mk;
          return kk.has(Gk)
        }))
      }), [Gk.shopInfo, jk.catalogue]);
      return (0, dG.jsx)(JJ, {
        browser: jk,
        className: "SmpMarketTab",
        recentLabel: mk("smpShop:recentlyListed"),
        action: (0, dG.jsx)(GG.p, {
          className: "SmpSellButton",
          onClick: () => {
            Uk((kk => !kk))
          },
          children: mk("smpShop:sell")
        }),
        above: Xk && (0, dG.jsxs)(dG.Fragment, {
          children: [(0, dG.jsx)(UJ, {
            mode: "list",
            creator: xk,
            inventory: Ck,
            catalogue: jk.catalogue,
            names: jk.names,
            searching: ek,
            prices: qk,
            onPickItem: jk.searchFor,
            onClose: () => {
              Uk(!1)
            }
          }), Hk.length > 0 && (0, dG.jsx)(lJ, {
            entries: Hk
          })]
        }),
        listControls: (0, dG.jsx)(MJ, {
          view: gk,
          onChange: lk
        }),
        summary: nk && (Jk.length > 0 ? mk(1 === Jk.length ? "smpShop:listingSummaryOne" : "smpShop:listingSummary", {
          count: Jk.length,
          price: CH(dJ(Jk, "min"))
        }) : mk("smpShop:noOneSelling", {
          item: FH(jk.names, nk)
        })),
        list: ek ? (0, dG.jsx)(TH, {
          grid: pk
        }) : Jk.length > 0 ? (0, dG.jsx)(nJ, {
          entries: Jk,
          view: gk
        }) : Zk ? (0, dG.jsx)(SH, {
          entry: Zk
        }) : (0, dG.jsx)(TH, {
          count: 3,
          grid: pk
        })
      })
    }

    function lJ(kk) {
      let {
        entries: mk
      } = kk;
      const {
        t: Gk
      } = (0, dk.F)(), hk = kJ(), [ck, xk] = (0, Qk.useState)({});
      return (0, dG.jsx)("div", {
        className: "SmpList",
        children: mk.map((kk => {
          var mk, Qk, Hk;
          let {
            key: Jk,
            item: dk,
            meta: Zk
          } = kk;
          const jk = null !== (mk = ck[Jk]) && void 0 !== mk ? mk : 1;
          return (0, dG.jsxs)(iH, {
            className: "SmpRow",
            children: [(0, dG.jsx)(RH, {
              item: Zk.item,
              amount: Zk.quantity,
              tier: null !== (Qk = null === (Hk = dk.enchant) || void 0 === Hk ? void 0 : Hk.tier) && void 0 !== Qk ? Qk : null
            }), (0, dG.jsxs)("div", {
              className: "SmpRowText",
              children: [(0, dG.jsx)("b", {
                children: (0, dG.jsx)(MH.d, {
                  text: dk.customTitle
                })
              }), (0, dG.jsx)(PH, {
                enchant: dk.enchant
              })]
            }), (0, dG.jsx)(aH, {
              value: jk,
              onChange: kk => {
                xk({
                  ...ck,
                  [Jk]: kk
                })
              },
              max: 9999999,
              step: wH,
              label: Gk("smpShop:pricePerItem")
            }), (0, dG.jsxs)(GG.p, {
              loading: hk.isPending(Jk),
              onClick: () => {
                hk.act(Jk, String(jk))
              },
              children: [Gk("smpShop:list"), " ", (0, dG.jsx)(LH, {
                amount: jk
              })]
            })]
          }, Jk)
        }))
      })
    }
    const pJ = (0, Qk.memo)((function(kk) {
      let {
        itemKey: mk,
        item: Gk,
        quantity: Qk,
        pricePerItem: hk,
        tier: ck,
        selected: xk,
        onSelect: Hk
      } = kk;
      return (0, dG.jsxs)(IH, {
        className: MQ()("SmpInventorySlot", {
          SmpInventorySlotOn: xk
        }),
        title: Gk,
        onClick: () => {
          Hk(mk)
        },
        children: [(0, dG.jsx)(RH, {
          item: Gk,
          amount: Qk,
          tier: ck
        }), (0, dG.jsx)(LH, {
          amount: hk
        })]
      })
    }));

    function qJ() {
      var kk;
      const {
        t: mk
      } = (0, dk.F)(), Gk = kJ(), hk = null === (kk = Gk.shopInfo[Gk.categoryKey]) || void 0 === kk ? void 0 : kk.items, ck = tH(hk, "sell"), xk = BH(hk, "empty"), [Hk, Jk] = (0, Qk.useState)(null), [Zk, jk] = (0, Qk.useState)({}), Mk = ck.find((kk => {
        let {
          key: mk
        } = kk;
        return mk === Hk
      }));
      return 0 === ck.length ? (0, dG.jsx)("div", {
        className: "SmpScreen",
        children: (0, dG.jsx)(vH, {
          title: xk ? (0, dG.jsx)(MH.d, {
            text: xk.item.customTitle
          }) : mk("smpShop:nothingToSell"),
          children: xk && (0, dG.jsx)(MH.d, {
            text: xk.item.description
          })
        })
      }) : (0, dG.jsxs)("div", {
        className: "SmpScreen SmpInstantSellTab",
        children: [(0, dG.jsx)("div", {
          className: "SmpInventoryGrid",
          children: ck.map((kk => {
            var mk, Gk;
            let {
              key: Qk,
              item: hk,
              meta: ck
            } = kk;
            return (0, dG.jsx)(pJ, {
              itemKey: Qk,
              item: ck.item,
              quantity: ck.quantity,
              pricePerItem: ck.pricePerItem,
              tier: null !== (mk = null === (Gk = hk.enchant) || void 0 === Gk ? void 0 : Gk.tier) && void 0 !== mk ? mk : null,
              selected: Qk === Hk,
              onSelect: Jk
            }, Qk)
          }))
        }), (0, dG.jsx)(eQ.c, {
          level: 3,
          surface: "panel",
          className: MQ()("SmpSellBar", {
            SmpSellBarIdle: !Mk
          }),
          children: Mk ? (0, dG.jsx)(CJ, {
            entry: Mk,
            choice: fH(Mk.item, Zk[Mk.key]),
            onChoose: kk => {
              jk({
                ...Zk,
                [Mk.key]: kk
              })
            }
          }) : (0, dG.jsx)("span", {
            className: "SmpMuted",
            children: mk("smpShop:tapToSell")
          })
        })]
      })
    }

    function CJ(kk) {
      var mk, Gk, Qk, hk;
      let {
        entry: ck,
        choice: xk,
        onChoose: Hk
      } = kk;
      const {
        t: Jk
      } = (0, dk.F)(), Zk = kJ(), {
        key: jk,
        item: Mk,
        meta: nk
      } = ck, ek = zH("dropdown" === (null === (mk = Mk.userInput) || void 0 === mk ? void 0 : mk.type) ? Mk.userInput.dropdownOptions : []), Xk = null === xk ? 0 : -(0, GH.d)(Mk, xk);
      return (0, dG.jsxs)(dG.Fragment, {
        children: [(0, dG.jsx)(RH, {
          item: nk.item,
          amount: nk.quantity,
          tier: null !== (Gk = null === (Qk = Mk.enchant) || void 0 === Qk ? void 0 : Qk.tier) && void 0 !== Gk ? Gk : null
        }), (0, dG.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, dG.jsx)("b", {
            children: (0, dG.jsx)(MH.d, {
              text: null !== (hk = Mk.customTitle) && void 0 !== hk ? hk : nk.item
            })
          }), (0, dG.jsx)(PH, {
            enchant: Mk.enchant
          }), (0, dG.jsx)("small", {
            children: Jk("smpShop:sellEach", {
              count: nk.quantity
            })
          })]
        }), (0, dG.jsx)(uH, {
          options: ek.map((kk => {
            let {
              label: mk,
              quantity: Gk,
              isAll: Qk
            } = kk;
            return {
              value: mk,
              label: Qk ? Jk("smpShop:all", {
                count: Gk
              }) : String(Gk)
            }
          })),
          value: xk,
          onChange: Hk,
          ariaLabel: Jk("smpShop:quantity")
        }), (0, dG.jsxs)(GG.p, {
          loading: Zk.isPending(jk),
          disabled: null === xk,
          onClick: () => {
            Zk.act(jk, xk)
          },
          children: [Jk("smpShop:sellButton"), " ", (0, dG.jsx)(LH, {
            amount: Xk
          })]
        })]
      })
    }
    var oJ = Gk(3945),
      RJ = Gk(2786),
      PJ = Gk(2664),
      LJ = Gk(3942);

    function iJ(kk) {
      let {
        count: mk
      } = kk;
      const {
        t: Gk
      } = (0, dk.F)(), Qk = (0, ck.b)().userContext.getPlayerRanks().includes(IG.f.rank), hk = (0, PJ.e)(), xk = Qk ? oJ.i : oJ.e;
      return (0, dG.jsxs)("h3", {
        className: "SmpSectionTitle SmpListingsTitle",
        children: [Gk(mk > xk ? "smpShop:listingsOverLimit" : "smpShop:activeListingsOfLimit", {
          count: mk,
          limit: xk
        }), !Qk && hk && (0, dG.jsxs)(IH, {
          className: "SmpHyperLimit",
          onClick: () => {
            (0, LJ.u)("smpListings", "hyperLimit:smpListings")
          },
          children: [(0, dG.jsx)(RJ.d, {}), " ", Gk("smpShop:hyperRankUpTo", {
            count: oJ.i
          })]
        })]
      })
    }

    function IJ() {
      var kk;
      const {
        t: mk
      } = (0, dk.F)(), Gk = kJ(), Qk = null === (kk = Gk.shopInfo[Gk.categoryKey]) || void 0 === kk ? void 0 : kk.items, hk = tH(Qk, "collect"), ck = tH(Qk, "myListing"), xk = (kk, mk) => Gk.isPending(kk) || !1 === mk.canBuy;
      return (0, dG.jsxs)("div", {
        className: "SmpScreen",
        children: [(0, dG.jsx)("h3", {
          className: "SmpSectionTitle",
          children: mk("smpShop:readyToCollect")
        }), hk.length > 0 ? (0, dG.jsx)("div", {
          className: "SmpList",
          children: hk.map((kk => {
            var Qk, hk;
            let {
              key: ck,
              item: Hk,
              meta: Jk
            } = kk;
            return (0, dG.jsxs)(iH, {
              className: "SmpRow",
              children: [(0, dG.jsx)(RH, {
                item: "sold" === Jk.type ? "Gold Coin" : Jk.item,
                amount: "sold" === Jk.type ? 0 : Jk.quantity,
                tier: null !== (Qk = null === (hk = Hk.enchant) || void 0 === hk ? void 0 : hk.tier) && void 0 !== Qk ? Qk : null
              }), (0, dG.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, dG.jsx)("b", {
                  children: (0, dG.jsx)(MH.d, {
                    text: Hk.customTitle
                  })
                }), (0, dG.jsx)(PH, {
                  enchant: Hk.enchant
                }), (0, dG.jsx)("small", {
                  children: (0, dG.jsx)(MH.d, {
                    text: Hk.description
                  })
                })]
              }), (0, dG.jsx)(GG.k, {
                loading: xk(ck, Hk),
                onClick: () => {
                  Gk.act(ck)
                },
                children: mk("smpShop:collect")
              })]
            }, ck)
          }))
        }) : (0, dG.jsx)(vH, {
          title: mk("smpShop:nothingToCollect"),
          children: mk("smpShop:nothingToCollectHint")
        }), (0, dG.jsx)(iJ, {
          count: ck.length
        }), ck.length > 0 ? (0, dG.jsx)("div", {
          className: "SmpList",
          children: ck.map((kk => {
            var Qk, hk;
            let {
              key: ck,
              item: Hk,
              meta: Jk
            } = kk;
            return (0, dG.jsxs)(iH, {
              className: "SmpRow",
              children: [(0, dG.jsx)(RH, {
                item: Jk.item,
                amount: Jk.quantity,
                tier: null !== (Qk = null === (hk = Hk.enchant) || void 0 === hk ? void 0 : hk.tier) && void 0 !== Qk ? Qk : null
              }), (0, dG.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, dG.jsx)("b", {
                  children: (0, dG.jsx)(MH.d, {
                    text: Hk.customTitle
                  })
                }), (0, dG.jsx)(PH, {
                  enchant: Hk.enchant
                }), (0, dG.jsx)("small", {
                  children: mk("smpShop:timeLeft", {
                    time: VH(Jk.expiresAt)
                  })
                })]
              }), (0, dG.jsxs)("div", {
                className: "SmpRowPrice",
                children: [(0, dG.jsx)(LH, {
                  amount: Jk.pricePerItem
                }), (0, dG.jsx)("small", {
                  children: mk("smpShop:each")
                })]
              }), (0, dG.jsx)(GG.S, {
                loading: xk(ck, Hk),
                onClick: () => {
                  Gk.act(ck)
                },
                children: mk("smpShop:cancel")
              })]
            }, ck)
          }))
        }) : (0, dG.jsx)(vH, {
          title: mk("smpShop:noActiveListings"),
          children: mk("smpShop:noActiveListingsHint")
        })]
      })
    }

    function TJ(kk) {
      let {
        done: mk,
        of: Gk
      } = kk;
      return (0, dG.jsx)("span", {
        className: "SmpProgress",
        children: (0, dG.jsx)("i", {
          style: {
            width: `${Math.min(100,mk/Math.max(1,Gk)*100)}%`
          }
        })
      })
    }

    function vJ(kk) {
      var mk, Gk, Qk;
      let {
        entry: hk,
        choice: ck,
        onChoose: xk
      } = kk;
      const {
        t: Hk
      } = (0, dk.F)(), Jk = kJ(), {
        key: Zk,
        item: jk,
        meta: Mk
      } = hk, nk = "dropdown" === (null === (mk = jk.userInput) || void 0 === mk ? void 0 : mk.type) ? jk.userInput.dropdownOptions : [], ek = !0 === Mk.processing, Xk = null !== Mk.creator && (Mk.owned > 0 || ek), Uk = Xk && Mk.owned > 0 ? zH(nk) : [], gk = null === ck ? 0 : null !== (Gk = null === (Qk = Uk.find((kk => kk.label === ck))) || void 0 === Qk ? void 0 : Qk.quantity) && void 0 !== Gk ? Gk : 0;
      return (0, dG.jsxs)(iH, {
        className: "SmpRow SmpOrderRow",
        children: [(0, dG.jsx)(RH, {
          item: Mk.item
        }), (0, dG.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, dG.jsx)("b", {
            children: (0, dG.jsx)(MH.d, {
              text: jk.customTitle
            })
          }), (0, dG.jsxs)("small", {
            children: [(0, dG.jsx)(LH, {
              amount: Mk.pricePerItem
            }), " ", Hk("smpShop:each"), " \xb7", " ", null === Mk.creator ? Hk("smpShop:you") : (0, dG.jsx)(MH.d, {
              text: [{
                entityName: Mk.creator
              }]
            })]
          }), (0, dG.jsx)(TJ, {
            done: Mk.delivered,
            of: Mk.wanted
          })]
        }), Xk ? (0, dG.jsxs)(dG.Fragment, {
          children: [(0, dG.jsx)(uH, {
            options: Uk.map((kk => {
              let {
                label: mk,
                quantity: Gk,
                isAll: Qk
              } = kk;
              return {
                value: mk,
                label: Qk ? Hk("smpShop:max", {
                  count: Gk
                }) : String(Gk)
              }
            })),
            value: ck,
            onChange: xk,
            ariaLabel: Hk("smpShop:quantity")
          }), (0, dG.jsxs)(GG.p, {
            loading: Jk.isPending(Zk) || ek,
            disabled: null === ck,
            onClick: () => {
              Jk.act(Zk, ck)
            },
            children: [Hk("smpShop:deliver"), " ", (0, dG.jsx)(LH, {
              amount: gk * Mk.pricePerItem
            })]
          })]
        }) : (0, dG.jsx)("span", {
          className: "SmpMuted SmpRowNote",
          children: null === Mk.creator ? Hk("smpShop:yourOrder") : Hk("smpShop:youHave", {
            count: 0
          })
        })]
      })
    }

    function SJ() {
      var kk;
      const {
        t: mk
      } = (0, dk.F)(), Gk = kJ(), hk = null === (kk = Gk.shopInfo[Gk.categoryKey]) || void 0 === kk ? void 0 : kk.items, ck = BH(hk, "search"), xk = BH(hk, "creator"), Hk = tH(hk, "order"), Jk = BH(hk, "empty"), Zk = hJ(ck, Hk.length > 0 || null !== Jk), [jk, Mk] = (0, Qk.useState)(!1), [nk, ek] = (0, Qk.useState)({});
      return (0, dG.jsx)(JJ, {
        browser: Zk,
        recentLabel: mk("smpShop:recentOrders"),
        action: (0, dG.jsx)(GG.p, {
          onClick: () => {
            Mk((kk => !kk))
          },
          children: mk("smpShop:createOrder")
        }),
        above: jk && (0, dG.jsx)(UJ, {
          mode: "order",
          creator: xk,
          catalogue: Zk.catalogue,
          names: Zk.names,
          searching: Zk.loading,
          prices: [],
          onPickItem: Zk.searchFor,
          onClose: () => {
            Mk(!1)
          }
        }),
        onBack: () => {
          Mk(!1)
        },
        summary: Hk.length > 0 && mk(1 === Hk.length ? "smpShop:orderSummaryOne" : "smpShop:orderSummary", {
          count: Hk.length,
          price: CH(dJ(Hk, "max"))
        }),
        list: Zk.loading ? (0, dG.jsx)(TH, {}) : Hk.length > 0 ? (0, dG.jsx)(mJ.c, {
          lazyLoadedClassName: "SmpList",
          observerRoot: "SmpBody",
          rootMargin: NH,
          observerUpdateDeps: [Hk.length],
          children: Hk.map((kk => (0, dG.jsx)(vJ, {
            entry: kk,
            choice: fH(kk.item, nk[kk.key]),
            onChoose: mk => {
              ek({
                ...nk,
                [kk.key]: mk
              })
            }
          }, kk.key)))
        }) : Jk ? (0, dG.jsx)(SH, {
          entry: Jk
        }) : (0, dG.jsx)(TH, {
          count: 3
        })
      })
    }

    function uJ() {
      var kk;
      const {
        t: mk
      } = (0, dk.F)(), Gk = kJ(), Qk = tH(null === (kk = Gk.shopInfo[Gk.categoryKey]) || void 0 === kk ? void 0 : kk.items, "myOrder");
      return 0 === Qk.length ? (0, dG.jsx)("div", {
        className: "SmpScreen",
        children: (0, dG.jsx)(vH, {
          title: mk("smpShop:noOrders"),
          children: mk("smpShop:noOrdersHint")
        })
      }) : (0, dG.jsx)("div", {
        className: "SmpScreen",
        children: (0, dG.jsx)("div", {
          className: "SmpList",
          children: Qk.map((kk => {
            let {
              key: Qk,
              item: hk,
              meta: ck
            } = kk;
            const xk = Gk.isPending(Qk) || !1 === hk.canBuy;
            return (0, dG.jsxs)(iH, {
              className: "SmpRow",
              children: [(0, dG.jsx)(RH, {
                item: ck.item,
                amount: ck.collectable
              }), (0, dG.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, dG.jsx)("b", {
                  children: (0, dG.jsx)(MH.d, {
                    text: hk.customTitle
                  })
                }), (0, dG.jsxs)("small", {
                  children: [(0, dG.jsx)(LH, {
                    amount: ck.pricePerItem
                  }), " ", mk("smpShop:each"), ck.collectable > 0 && ` \xb7 ${mk("smpShop:readyCount",{count:ck.collectable})}`]
                }), (0, dG.jsx)(TJ, {
                  done: ck.delivered,
                  of: ck.wanted
                })]
              }), ck.collectable > 0 ? (0, dG.jsx)(GG.k, {
                loading: xk,
                onClick: () => {
                  Gk.act(Qk)
                },
                children: mk("smpShop:collectCount", {
                  count: ck.collectable
                })
              }) : (0, dG.jsx)(GG.S, {
                loading: xk,
                onClick: () => {
                  Gk.act(Qk)
                },
                children: mk("smpShop:cancel")
              })]
            }, Qk)
          }))
        })
      })
    }
    const DJ = new Set(["search", "creator", "enchantedCreator", "collect", "myOrder", "order"]),
      aJ = {
        sell: "coins",
        market: "store",
        collect: "backpack",
        orders: "file-clipboard",
        myOrders: "location-check"
      };

    function wJ(kk, mk) {
      let Gk = !1;
      const Qk = {};
      for (const hk in kk) mk(hk, kk[hk]) ? Qk[hk] = kk[hk] : Gk = !0;
      return Gk ? Qk : kk
    }

    function EJ(kk) {
      var mk, Gk, hk, ck;
      const {
        show: xk,
        shopInfo: Hk,
        selectedCategoryKey: Jk
      } = kk, {
        t: Zk
      } = (0, dk.F)(), jk = null !== Jk && void 0 !== Jk ? Jk : "", Mk = bH(Hk, jk), nk = null === (mk = Hk[jk]) || void 0 === mk ? void 0 : mk.items, ek = null !== Mk, [Xk, Uk] = (0, Qk.useState)({}), [gk, lk] = (0, Qk.useState)([]), [pk, qk] = (0, Qk.useState)(!1), [Ck, Rk] = (0, Qk.useState)(null), [, Pk] = (0, Qk.useState)(0), Lk = (0, Qk.useRef)(0), ik = (0, Qk.useRef)({}), Ik = (0, Qk.useRef)({
        items: nk,
        pending: Xk,
        shopInfo: Hk,
        active: ek,
        show: xk,
        canAfford: kk.canAfford,
        buy: kk.buy
      });
      Ik.current = {
        items: nk,
        pending: Xk,
        shopInfo: Hk,
        active: ek,
        show: xk,
        canAfford: kk.canAfford,
        buy: kk.buy
      };
      const Tk = (0, Qk.useCallback)((kk => {
        Lk.current++;
        const mk = Lk.current;
        lk((Gk => [{
          id: mk,
          text: kk
        }, ...Gk].slice(0, 8))), Rk(mk)
      }), []);
      (0, Qk.useEffect)((() => {
        if (null === Ck) return;
        const kk = setTimeout((() => {
          Rk(null)
        }), pH.e);
        return () => {
          clearTimeout(kk)
        }
      }), [Ck]), (0, Qk.useEffect)((() => {
        const mk = kk.message;
        if (!mk) return;
        const {
          shopInfo: Gk,
          active: Qk,
          items: hk
        } = Ik.current, ck = null !== mk.categoryKey ? null !== bH(Gk, mk.categoryKey) : Qk;
        (ck || Qk) && Tk(mk.text), ck && Uk((kk => wJ(kk, (kk => {
          var mk, Gk;
          return !DJ.has(null === hk || void 0 === hk || null === (mk = hk[kk]) || void 0 === mk || null === (Gk = mk.smp) || void 0 === Gk ? void 0 : Gk.kind)
        }))))
      }), [kk.message, Tk]), (0, Qk.useEffect)((() => {
        Uk((kk => wJ(kk, ((kk, mk) => rH(null === nk || void 0 === nk ? void 0 : nk[kk]) === mk.snapshot))))
      }), [Hk, nk]);
      const vk = Object.keys(Xk).length > 0;
      (0, Qk.useEffect)((() => {
        if (!vk) return;
        const kk = setInterval((() => {
          const {
            pending: kk,
            items: mk,
            show: Gk
          } = Ik.current;
          if (!Gk) return;
          Pk((kk => kk + 1));
          const Qk = Date.now(),
            hk = Object.keys(kk).filter((Gk => Qk - kk[Gk].at >= 12e3 && rH(null === mk || void 0 === mk ? void 0 : mk[Gk]) === kk[Gk].snapshot));
          if (0 === hk.length) return;
          const ck = hk.some((Gk => {
            var Qk, hk;
            return "search" !== (null === mk || void 0 === mk || null === (Qk = mk[Gk]) || void 0 === Qk || null === (hk = Qk.smp) || void 0 === hk ? void 0 : hk.kind) || kk[Gk].resend
          }));
          for (const xk of hk) ik.current[xk] = Qk;
          Uk((kk => wJ(kk, (kk => !hk.includes(kk))))), ck && Tk(Zk("smpShop:noAnswer"))
        }), 500);
        return () => {
          clearInterval(kk)
        }
      }), [vk]), (0, Qk.useEffect)((() => {
        Uk({})
      }), [jk]), (0, Qk.useEffect)((() => {
        xk || qk(!1)
      }), [xk]);
      const Sk = (0, Qk.useCallback)((function(kk, mk) {
          let Gk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            items: Qk,
            pending: hk,
            canAfford: ck,
            buy: xk
          } = Ik.current, Hk = null === Qk || void 0 === Qk ? void 0 : Qk[kk];
          if (!Hk || kk in hk || !1 === Hk.canBuy) return !1;
          if (!ck(Hk, (0, GH.d)(Hk, mk))) return !1;
          xk(kk, Hk, mk);
          const Jk = {
            snapshot: rH(Hk),
            at: Date.now(),
            resend: Gk
          };
          return Ik.current.pending = {
            ...Ik.current.pending,
            [kk]: Jk
          }, Uk((mk => ({
            ...mk,
            [kk]: Jk
          }))), !0
        }), []),
        uk = (0, Qk.useMemo)((() => ({
          shopInfo: Hk,
          categoryKey: jk,
          canAfford: kk.canAfford,
          isPending: kk => kk in Xk,
          gaveUpAt: kk => {
            var mk;
            return null !== (mk = ik.current[kk]) && void 0 !== mk ? mk : 0
          },
          act: Sk,
          notify: Tk
        })), [Hk, jk, kk.canAfford, Xk, Sk, Tk]),
        Dk = Math.min(...Object.values(Xk).map((kk => kk.at))),
        ak = vk && Date.now() - Dk > 1500,
        wk = gk.length > 1,
        Ek = null !== (Gk = null === (hk = Hk[jk]) || void 0 === hk ? void 0 : hk.customTitle) && void 0 !== Gk ? Gk : jk,
        Yk = null === (ck = Hk[jk]) || void 0 === ck ? void 0 : ck.description;
      let Ok = null;
      return "market" === Mk ? Ok = (0, dG.jsx)(gJ, {}) : "sell" === Mk ? Ok = (0, dG.jsx)(qJ, {}) : "collect" === Mk ? Ok = (0, dG.jsx)(IJ, {}) : "orders" === Mk ? Ok = (0, dG.jsx)(SJ, {}) : "myOrders" === Mk && (Ok = (0, dG.jsx)(uJ, {})), (0, dG.jsx)(sH.Provider, {
        value: uk,
        children: (0, dG.jsx)("div", {
          className: "SmpShopHost",
          hidden: !ek,
          children: (0, dG.jsxs)("div", {
            className: "SmpShop",
            children: [(0, dG.jsx)("header", {
              className: "SmpHeader",
              children: (0, dG.jsxs)("div", {
                className: "SmpHeaderTitle",
                children: [(0, dG.jsxs)("h2", {
                  children: [Mk && (0, dG.jsx)(QG.c, {
                    name: aJ[Mk]
                  }), Zk(Ek)]
                }), Yk && (0, dG.jsx)("p", {
                  children: (0, dG.jsx)(MH.d, {
                    text: Yk
                  })
                })]
              })
            }), (0, dG.jsx)("main", {
              className: "SmpBody",
              "data-pad-initial-area": !0,
              children: xk && Ok
            }), (0, dG.jsxs)("button", {
              type: "button",
              className: MQ()("SmpStatus", {
                SmpStatusWaiting: vk,
                SmpStatusFresh: !vk && null !== Ck,
                SmpStatusHasHistory: wk
              }),
              "aria-live": "polite",
              "aria-expanded": wk ? pk : void 0,
              onClick: () => {
                wk && qk((kk => !kk))
              },
              children: [vk ? (0, dG.jsxs)("span", {
                className: "SmpStatusText",
                children: [(0, dG.jsx)(DH, {}), Zk(ak ? "smpShop:slowConnection" : "smpShop:waiting")]
              }) : gk[0] ? (0, dG.jsx)("span", {
                className: "SmpStatusText",
                children: (0, dG.jsx)(MH.d, {
                  text: gk[0].text
                })
              }, gk[0].id) : (0, dG.jsx)("span", {
                className: "SmpStatusText SmpMuted",
                children: Zk("smpShop:ready")
              }), wk && (0, dG.jsx)("small", {
                children: Zk("smpShop:recentMessages", {
                  count: gk.length
                })
              })]
            }), pk && wk && (0, dG.jsx)(eQ.c, {
              level: 3,
              surface: "panel",
              className: "SmpStatusHistory",
              children: gk.map((kk => (0, dG.jsx)("div", {
                children: (0, dG.jsx)(MH.d, {
                  text: kk.text
                })
              }, kk.id)))
            })]
          })
        })
      })
    }
    var YJ = Gk(2600),
      OJ = Gk(9889);
    const KJ = "\x1floadout";

    function bJ(kk) {
      const mk = [];
      for (const Gk in kk) {
        const Qk = kk[Gk].loadout;
        Qk && mk.push({
          categoryKey: Gk,
          config: Qk
        })
      }
      return mk.sort(((kk, mk) => tJ(kk.config) - tJ(mk.config)))
    }

    function tJ(kk) {
      return "gun" === kk.slot ? 0 : kk.tier
    }

    function BJ(kk) {
      const mk = [];
      for (const Gk of (0, pH.l)(kk)) kk[Gk].loadout ? mk.includes(KJ) || mk.push(KJ) : mk.push(Gk);
      return mk
    }

    function NJ(kk, mk) {
      const Gk = [];
      for (const Qk in kk) {
        const hk = kk[Qk].loadout;
        (null === hk || void 0 === hk ? void 0 : hk.kind) === mk && Gk.push({
          key: Qk,
          item: kk[Qk],
          meta: hk
        })
      }
      return Gk.sort(((kk, mk) => {
        const Gk = VJ(kk.meta) - VJ(mk.meta);
        return 0 !== Gk ? Gk : kk.meta.free !== mk.meta.free ? kk.meta.free ? -1 : 1 : kk.key.localeCompare(mk.key)
      }))
    }
    const WJ = ["assaultRifle", "battleRifle", "smg", "shotgun", "marksman", "sniper", "machineGun", "pistol", "machinePistol"];

    function VJ(kk) {
      return "gun" === kk.kind ? WJ.indexOf(kk.gunClass) : 0
    }
    const zJ = ["damage", "fireRate", "accuracy"];

    function AJ(kk, mk) {
      var Gk, Qk, hk;
      const ck = OJ.d[kk];
      if (!ck) return null;
      const xk = {
        ...ck,
        ...mk
      };
      return {
        damage: xk.damage * (null !== (Gk = xk.shotPelletCount) && void 0 !== Gk ? Gk : 1),
        fireRate: yJ(xk.fireRate, null !== (Qk = xk.burstCount) && void 0 !== Qk ? Qk : 1, null !== (hk = xk.burstDelay) && void 0 !== hk ? hk : 0),
        accuracy: -(xk.altInaccuracyStanding + xk.altInaccuracyFromShot),
        clipSize: xk.clipSize
      }
    }

    function yJ(kk, mk, Gk) {
      return 6e4 * mk / (6e4 / kk + (mk - 1) * Gk)
    }

    function FJ(kk, mk, Gk, Qk) {
      if ("accuracy" !== kk) return Gk <= 0 ? 1 : mk / Gk;
      const hk = Math.sqrt(-Qk) - Math.sqrt(-Gk);
      return hk <= 0 ? 1 : 1 - (Math.sqrt(-mk) - Math.sqrt(-Gk)) / hk * .94
    }

    function fJ(kk) {
      let {
        iconName: mk
      } = kk;
      return Zk.gameBridge.lookup("isItemName", mk) ? (0, dG.jsx)(xH.b, {
        itemName: mk,
        amount: 1
      }) : (0, dG.jsx)(QG.c, {
        name: mk,
        className: "2x"
      })
    }

    function rJ(kk) {
      let {
        currency: mk,
        className: Gk,
        iconRef: Qk
      } = kk;
      return (0, dG.jsx)("span", {
        ref: Qk,
        className: Gk,
        style: {
          color: mk.iconColour
        },
        children: (0, dG.jsx)(fJ, {
          iconName: mk.icon
        })
      })
    }
    const sJ = {
      assaultRifle: "loadoutShop:classAssaultRifle",
      battleRifle: "loadoutShop:classBattleRifle",
      smg: "loadoutShop:classSmg",
      shotgun: "loadoutShop:classShotgun",
      marksman: "loadoutShop:classMarksman",
      sniper: "loadoutShop:classSniper",
      machineGun: "loadoutShop:classMachineGun",
      pistol: "loadoutShop:classPistol",
      machinePistol: "loadoutShop:classMachinePistol"
    };

    function kd(kk) {
      let {
        entry: mk,
        stats: Gk,
        bars: Qk,
        compared: hk,
        buy: ck,
        canAfford: xk,
        currency: Hk
      } = kk;
      const {
        t: Jk
      } = (0, dk.F)(), {
        meta: Zk
      } = mk;
      return (0, dG.jsxs)("div", {
        className: MQ()("LoadoutCard", "LoadoutGunCard", {
          LoadoutCardEquipped: Zk.equipped,
          LoadoutCardLocked: !Zk.unlocked
        }),
        children: [!Zk.unlocked && (0, dG.jsx)(QG.c, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, dG.jsx)("div", {
          className: "LoadoutGunArt",
          children: (0, dG.jsx)(xH.b, {
            itemName: Zk.gun,
            amount: 0,
            gunTransform: "none"
          })
        }), (0, dG.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, dG.jsx)("b", {
            children: mk.key
          }), (0, dG.jsxs)("small", {
            children: [Jk(sJ[Zk.gunClass]), Gk && (0, dG.jsxs)(dG.Fragment, {
              children: [" \xb7 ", Jk("loadoutShop:rounds", {
                count: Gk.clipSize
              })]
            })]
          })]
        }), Gk && Qk && (0, dG.jsx)("div", {
          className: "LoadoutStats",
          children: zJ.map((kk => {
            const mk = hk ? function(kk, mk) {
              const Gk = Math.max(Math.abs(kk), Math.abs(mk), 1);
              return Math.abs(kk - mk) / Gk < .05 ? null : kk > mk ? "better" : "worse"
            }(Gk[kk], hk[kk]) : null;
            return (0, dG.jsxs)("div", {
              className: "LoadoutStat",
              children: [(0, dG.jsx)("span", {
                children: Jk(`loadoutShop:${kk}`)
              }), (0, dG.jsx)("div", {
                className: "LoadoutBar",
                children: (0, dG.jsx)("i", {
                  className: MQ()({
                    LoadoutBarBetter: "better" === mk,
                    LoadoutBarWorse: "worse" === mk
                  }),
                  style: {
                    width: 100 * Qk[kk] + "%"
                  }
                })
              })]
            }, kk)
          }))
        }), (0, dG.jsx)(Gd, {
          entry: mk,
          buy: ck,
          canAfford: xk,
          currency: Hk
        })]
      })
    }

    function md(kk) {
      let {
        entry: mk,
        buy: Gk,
        canAfford: Qk,
        currency: hk
      } = kk;
      const {
        meta: ck
      } = mk;
      return (0, dG.jsxs)("div", {
        className: MQ()("LoadoutCard", "LoadoutPerkCard", {
          LoadoutCardEquipped: ck.equipped,
          LoadoutCardLocked: !ck.unlocked
        }),
        children: [!ck.unlocked && (0, dG.jsx)(QG.c, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, dG.jsx)("div", {
          className: "LoadoutPerkIcon",
          children: (0, dG.jsx)(QG.c, {
            name: ck.icon
          })
        }), (0, dG.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, dG.jsx)("b", {
            children: mk.key
          }), (0, dG.jsx)("small", {
            children: ck.description
          })]
        }), (0, dG.jsx)(Gd, {
          entry: mk,
          buy: Gk,
          canAfford: Qk,
          currency: hk
        })]
      })
    }

    function Gd(kk) {
      let {
        entry: mk,
        buy: Gk,
        canAfford: Qk,
        currency: hk
      } = kk;
      const {
        t: ck
      } = (0, dk.F)(), {
        meta: xk,
        item: Hk
      } = mk, Jk = () => {
        Gk(mk.key, Hk)
      };
      return (0, dG.jsxs)("div", {
        className: "LoadoutCardFoot",
        children: [xk.equipped && (0, dG.jsxs)("span", {
          className: "LoadoutCardState LoadoutCardStateEquipped",
          children: [(0, dG.jsx)(QG.c, {
            name: "check"
          }), ck("loadoutShop:equipped")]
        }), xk.unlocked && !xk.equipped && (0, dG.jsxs)(dG.Fragment, {
          children: [(0, dG.jsx)("span", {
            className: "LoadoutCardState",
            children: xk.free ? ck("loadoutShop:free") : ck("loadoutShop:owned")
          }), (0, dG.jsx)(GG.d, {
            className: "LoadoutCardButton",
            disabled: !Qk,
            onClick: Jk,
            children: ck("loadoutShop:equip")
          })]
        }), !xk.unlocked && (0, dG.jsxs)(dG.Fragment, {
          children: [(0, dG.jsxs)("span", {
            className: MQ()("LoadoutPrice", {
              LoadoutPriceShort: !Qk
            }),
            children: [hk && (0, dG.jsx)(rJ, {
              currency: hk,
              className: "LoadoutPriceIcon"
            }), Hk.cost]
          }), (0, dG.jsx)(GG.k, {
            className: "LoadoutCardButton",
            disabled: !Qk,
            onClick: Jk,
            children: ck("loadoutShop:unlock")
          })]
        })]
      })
    }

    function Qd(kk) {
      let {
        shopInfo: mk,
        selectedCategoryKey: Gk,
        selectCategory: hk,
        buy: ck,
        canAfford: xk,
        currencyAmounts: Hk
      } = kk;
      const {
        t: Jk
      } = (0, dk.F)(), Zk = bJ(mk), {
        loadout: jk,
        items: Mk
      } = mk[Gk], nk = kk => xk(kk, (0, GH.d)(kk, null)), ek = {
        buy: (kk, mk) => {
          nk(mk) && ck(kk, mk)
        },
        affordable: nk,
        currencyAmounts: Hk
      };
      return (0, dG.jsx)("div", {
        className: "LoadoutShopHost",
        children: (0, dG.jsxs)("div", {
          className: "LoadoutShop",
          children: [(0, dG.jsxs)("header", {
            className: "LoadoutHeader",
            children: [(0, dG.jsx)("h2", {
              children: Jk("loadoutShop:title")
            }), (0, dG.jsx)("p", {
              children: Jk("loadoutShop:subtitle")
            })]
          }), (0, dG.jsx)("nav", {
            className: "LoadoutSlots",
            "data-pad-tabs": "3",
            children: Zk.map((kk => {
              var ck, xk;
              const {
                config: Jk
              } = kk;
              return (0, dG.jsxs)(Qk.Fragment, {
                children: ["perk" === Jk.slot && (0, dG.jsx)(cd, {
                  points: Jk.points,
                  reached: (null !== (ck = null === Hk || void 0 === Hk || null === (xk = Hk[Jk.pointsCurrency]) || void 0 === xk ? void 0 : xk.amount) && void 0 !== ck ? ck : 0) >= Jk.points
                }), (0, dG.jsx)(xd, {
                  slot: kk,
                  items: mk[kk.categoryKey].items,
                  selected: kk.categoryKey === Gk,
                  onClick: () => {
                    hk(kk.categoryKey)
                  }
                })]
              }, kk.categoryKey)
            }))
          }), (0, dG.jsxs)("main", {
            className: "LoadoutPicker",
            "data-pad-initial-area": !0,
            "data-pad-tab-panel": !0,
            children: ["gun" === (null === jk || void 0 === jk ? void 0 : jk.slot) && (0, dG.jsx)(Jd, {
              items: Mk,
              ...ek
            }), "perk" === (null === jk || void 0 === jk ? void 0 : jk.slot) && (0, dG.jsxs)(dG.Fragment, {
              children: [(0, dG.jsx)("p", {
                className: "LoadoutPickerNote",
                children: Jk("loadoutShop:tierPicker", {
                  tier: jk.tier,
                  points: jk.points
                })
              }), (0, dG.jsx)("div", {
                className: "LoadoutPerkGrid",
                children: NJ(Mk, "perk").map((kk => (0, dG.jsx)(md, {
                  entry: kk,
                  buy: ek.buy,
                  canAfford: nk(kk.item),
                  currency: hd(Hk, kk.item)
                }, kk.key)))
              })]
            })]
          })]
        })
      })
    }

    function hd(kk, mk) {
      return mk.currency ? null === kk || void 0 === kk ? void 0 : kk[mk.currency] : void 0
    }

    function cd(kk) {
      let {
        points: mk,
        reached: Gk
      } = kk;
      const {
        t: Qk
      } = (0, dk.F)();
      return (0, dG.jsxs)("div", {
        className: MQ()("LoadoutStep", {
          LoadoutStepReached: Gk
        }),
        title: Qk("loadoutShop:pointsTooltip", {
          points: mk
        }),
        children: [(0, dG.jsx)(QG.c, {
          name: "arrow-right",
          className: "LoadoutStepArrow"
        }), (0, dG.jsxs)("span", {
          children: [Gk && (0, dG.jsx)(QG.c, {
            name: "check"
          }), Qk("loadoutShop:points", {
            points: mk
          })]
        })]
      })
    }

    function xd(kk) {
      let {
        slot: mk,
        items: Gk,
        selected: Qk,
        onClick: hk
      } = kk;
      const {
        t: ck
      } = (0, dk.F)(), {
        config: xk
      } = mk, Hk = "gun" === xk.slot ? Hd(NJ(Gk, "gun")) : Hd(NJ(Gk, "perk")), Jk = "gun" === xk.slot ? ck("loadoutShop:gun") : ck("loadoutShop:tier", {
        tier: xk.tier
      });
      return (0, dG.jsxs)("button", {
        type: "button",
        className: MQ()("LoadoutSlot", {
          LoadoutSlotSelected: Qk,
          LoadoutSlotEmpty: !Hk
        }),
        "data-pad-tab": !0,
        "data-pad-selected": Qk ? "true" : void 0,
        "aria-pressed": Qk,
        onClick: hk,
        children: [(0, dG.jsxs)("span", {
          className: "LoadoutSlotArt",
          children: ["gun" === (null === Hk || void 0 === Hk ? void 0 : Hk.meta.kind) && (0, dG.jsx)(xH.b, {
            itemName: Hk.meta.gun,
            amount: 0,
            gunTransform: "none"
          }), "perk" === (null === Hk || void 0 === Hk ? void 0 : Hk.meta.kind) && (0, dG.jsx)(QG.c, {
            name: Hk.meta.icon
          }), !Hk && (0, dG.jsx)(QG.c, {
            name: "plus"
          })]
        }), (0, dG.jsxs)("span", {
          className: "LoadoutSlotText",
          children: [(0, dG.jsx)("small", {
            children: Jk
          }), (0, dG.jsx)("b", {
            children: Hk ? Hk.key : ck("gun" === xk.slot ? "loadoutShop:noGun" : "loadoutShop:noPerk")
          })]
        })]
      })
    }

    function Hd(kk) {
      var mk;
      return null !== (mk = kk.find((kk => kk.meta.equipped))) && void 0 !== mk ? mk : null
    }

    function Jd(kk) {
      let {
        items: mk,
        buy: Gk,
        affordable: Qk,
        currencyAmounts: hk
      } = kk;
      const {
        t: ck
      } = (0, dk.F)(), xk = NJ(mk, "gun"), Hk = Hd(xk), Jk = {};
      for (const {
          meta: dk
        }
        of xk) {
        const kk = YJ.c.get(`${dk.gun}GunStats`),
          mk = AJ(dk.gun, kk);
        mk && (Jk[dk.gun] = mk)
      }
      const Zk = function(kk) {
          const mk = {},
            Gk = {};
          for (const hk of zJ) {
            mk[hk] = -1 / 0, Gk[hk] = 1 / 0;
            for (const Qk in kk) mk[hk] = Math.max(mk[hk], kk[Qk][hk]), Gk[hk] = Math.min(Gk[hk], kk[Qk][hk])
          }
          const Qk = {};
          for (const hk in kk) {
            Qk[hk] = {};
            for (const ck of zJ) Qk[hk][ck] = Math.max(.06, FJ(ck, kk[hk][ck], mk[ck], Gk[ck]))
          }
          return Qk
        }(Jk),
        jk = Hk ? Jk[Hk.meta.gun] : void 0,
        [Mk, nk] = ck("loadoutShop:comparing", {
          gun: "\x01"
        }).split("\x01");
      return (0, dG.jsxs)(dG.Fragment, {
        children: [Hk && (0, dG.jsxs)("p", {
          className: "LoadoutPickerNote",
          children: [Mk, (0, dG.jsx)("b", {
            className: "LoadoutGold",
            children: Hk.key
          }), nk]
        }), (0, dG.jsx)("div", {
          className: "LoadoutGunGrid",
          children: xk.map((kk => (0, dG.jsx)(kd, {
            entry: kk,
            stats: Jk[kk.meta.gun],
            bars: Zk[kk.meta.gun],
            compared: kk.meta.equipped ? void 0 : jk,
            buy: Gk,
            canAfford: Qk(kk.item),
            currency: hd(hk, kk.item)
          }, kk.key)))
        })]
      })
    }
    var dd = Gk(2300);
    const Zd = (0, Qk.createContext)((() => {
      console.warn("MenuCloseSlotContext used outside EverythingMenu")
    }));
    var jd = Gk(6113),
      Md = Gk(39151);

    function nd(kk, mk, Gk) {
      const Qk = kk.filter((kk => kk !== mk));
      return Qk.splice(Gk, 0, mk), Qk
    }

    function ed(kk, mk) {
      return kk.length === mk.length && kk.every(((kk, Gk) => kk === mk[Gk]))
    }
    var Xd = Gk(39159);

    function Ud(kk) {
      let {
        count: mk,
        max: Gk,
        canReset: hk,
        onReset: ck,
        onDone: xk
      } = kk;
      const {
        t: Hk
      } = (0, dk.F)(), [Jk, Zk] = (0, Qk.useState)(!1);
      return (0, Qk.useEffect)((() => {
        if (!Jk) return;
        const kk = window.setTimeout((() => {
          Zk(!1)
        }), 3e3);
        return () => {
          window.clearTimeout(kk)
        }
      }), [Jk]), (0, dG.jsxs)("div", {
        className: "BedwarsQuickBuyEditBar",
        children: [(0, dG.jsx)("span", {
          className: "BedwarsQuickBuyEditLabel",
          children: Hk("bedwarsShop:editing")
        }), (0, dG.jsxs)(eQ.c, {
          level: 2,
          surface: "sunken",
          as: "span",
          className: MQ()("BedwarsQuickBuyEditCount", {
            BedwarsQuickBuyEditCountFull: mk >= Gk
          }),
          title: Hk("bedwarsShop:pinnedCount", {
            pinned: mk,
            max: Gk
          }),
          children: [(0, dG.jsx)(QG.c, {
            name: "thumbs-up"
          }), mk, "/", Gk]
        }), (0, dG.jsxs)(eQ.c, {
          level: 3,
          surface: "raised",
          interactive: hk,
          as: "button",
          type: "button",
          className: MQ()("BedwarsQuickBuyEditButton", {
            BedwarsQuickBuyEditResetArmed: Jk
          }),
          disabled: !hk,
          "aria-label": Hk("bedwarsShop:resetQuickBuy"),
          title: Hk("bedwarsShop:resetQuickBuy"),
          onClick: () => {
            Jk ? (Zk(!1), ck()) : Zk(!0)
          },
          children: [(0, dG.jsx)(QG.c, {
            name: "rotate-left"
          }), Jk && Hk("bedwarsShop:resetConfirm")]
        }), (0, dG.jsxs)(eQ.c, {
          level: 3,
          surface: "raised",
          interactive: !0,
          as: "button",
          type: "button",
          className: "BedwarsQuickBuyEditButton BedwarsQuickBuyEditDone",
          onClick: xk,
          children: [(0, dG.jsx)(QG.c, {
            name: "check"
          }), Hk("bedwarsShop:done")]
        })]
      })
    }
    var gd = Gk(39166),
      ld = Gk(1931);

    function pd(kk) {
      let {
        item: mk,
        state: Gk,
        currency: Qk
      } = kk;
      const {
        t: hk
      } = (0, dk.F)();
      if ((0, Md.s)(Gk)) {
        var ck;
        const kk = null === (ck = mk.bedwars) || void 0 === ck ? void 0 : ck.tiers,
          Qk = void 0 !== kk && kk.owned >= kk.total;
        return (0, dG.jsxs)("span", {
          className: "BedwarsTilePrice",
          children: [(0, dG.jsx)(QG.c, {
            name: "done" === Gk ? "check" : "xmark"
          }), Qk && hk("bedwarsShop:max"), !Qk && mk.buyButtonText && (0, dG.jsx)(MH.d, {
            text: mk.buyButtonText
          })]
        })
      }
      return (0, dG.jsxs)("span", {
        className: "BedwarsTilePrice",
        children: [Qk && (0, dG.jsx)(rJ, {
          currency: Qk,
          className: "BedwarsTilePriceIcon"
        }), (0, dG.jsx)("b", {
          children: (0, GH.d)(mk, null)
        }), "short" === Gk && (0, dG.jsx)(QG.c, {
          name: "lock"
        })]
      })
    }

    function qd(kk) {
      let {
        paid: mk,
        price: Gk
      } = kk;
      return (0, dG.jsxs)("span", {
        className: "BedwarsTileChipIn",
        children: [(0, dG.jsx)("span", {
          className: "BedwarsTileChipInFill",
          style: {
            width: 100 * mk / Gk + "%"
          }
        }), (0, dG.jsxs)("b", {
          children: [mk, "/", Gk]
        })]
      })
    }

    function Cd(kk) {
      var mk;
      let {
        item: Gk
      } = kk;
      return (0, dG.jsx)("span", {
        className: "BedwarsTileArt",
        children: (0, dG.jsxs)("span", {
          className: "BedwarsTileArtBox",
          children: [Gk.image && (0, dG.jsx)(JH, {
            item: Gk
          }), (null !== (mk = Gk.amount) && void 0 !== mk ? mk : 0) > 1 && (0, dG.jsx)("b", {
            className: "BedwarsTileAmount",
            children: Gk.amount
          })]
        })
      })
    }

    function od(kk) {
      var mk, Gk, hk, ck, xk, Hk;
      let {
        itemKey: Jk,
        keyCode: Zk,
        touch: jk,
        item: Mk,
        state: nk,
        currency: ek,
        waiting: Xk,
        actions: Uk
      } = kk;
      const {
        t: gk
      } = (0, dk.F)(), lk = (0, Qk.useRef)(null), pk = (0, Qk.useRef)({
        itemKey: Jk,
        state: nk,
        actions: Uk
      });
      pk.current = {
        itemKey: Jk,
        state: nk,
        actions: Uk
      };
      const qk = (0, Qk.useRef)(null),
        Ck = (0, Qk.useRef)(0),
        Rk = (0, Qk.useRef)(0),
        Pk = (0, Qk.useRef)(null),
        Lk = (0, Qk.useRef)(!1),
        ik = !0 === (null === (mk = Mk.bedwars) || void 0 === mk ? void 0 : mk.stackable),
        Ik = null === (Gk = Mk.bedwars) || void 0 === Gk ? void 0 : Gk.board,
        Tk = () => {
          var kk, mk;
          window.clearTimeout(Ck.current), window.clearInterval(Rk.current), null === (kk = Pk.current) || void 0 === kk || kk.abort(), Pk.current = null, qk.current = null, null === (mk = lk.current) || void 0 === mk || mk.classList.remove("BedwarsTileHolding")
        };
      (0, Qk.useEffect)((() => Tk), []);
      const vk = (0, Md.s)(nk);
      return (0, dG.jsxs)(eQ.c, {
        as: "button",
        level: 3,
        interactive: !vk,
        ref: lk,
        type: "button",
        className: MQ()("BedwarsTile", `BedwarsTile-${nk}`),
        "data-key-code": null !== Zk && void 0 !== Zk ? Zk : void 0,
        "aria-disabled": vk || void 0,
        "data-pad-repeat": null !== (hk = (0, UH.d)(Mk)) && void 0 !== hk ? hk : void 0,
        "data-pad-repeat-wait": Xk || void 0,
        onPointerDown: kk => {
          if (kk.button > 0 || (0, XH.l)(kk.nativeEvent)) return;
          Tk(), Lk.current = !1, qk.current = {
            x: kk.clientX,
            y: kk.clientY
          };
          const mk = "mouse" !== kk.pointerType;
          Ck.current = window.setTimeout((() => {
            (kk => {
              const mk = lk.current;
              if (!qk.current || !mk) return;
              const Gk = ik && "buy" === pk.current.state;
              if ((Gk || kk) && (Lk.current = !0, kk && pk.current.actions.showTip(pk.current.itemKey, mk), Gk && pk.current.actions.attempt(pk.current.itemKey, mk, !1))) {
                mk.classList.add("BedwarsTileHolding");
                const kk = new AbortController;
                window.addEventListener("pointerdown", Tk, {
                  capture: !0,
                  signal: kk.signal
                }), window.addEventListener("blur", Tk, {
                  signal: kk.signal
                }), document.addEventListener("visibilitychange", Tk, {
                  signal: kk.signal
                }), Pk.current = kk;
                let Gk = 0;
                Rk.current = window.setInterval((() => {
                  (++Gk > 16 || !pk.current.actions.attempt(pk.current.itemKey, mk, !0)) && Tk()
                }), 250)
              }
            })(mk)
          }), 380)
        },
        onPointerMove: kk => {
          const mk = qk.current;
          !mk || Lk.current || (0, ld.d)(mk, kk) || window.clearTimeout(Ck.current)
        },
        onPointerUp: Tk,
        onPointerCancel: Tk,
        onPointerLeave: kk => {
          Tk(), "mouse" === kk.pointerType && Uk.showTip(null, null)
        },
        onPointerEnter: kk => {
          "mouse" === kk.pointerType && lk.current && Uk.showTip(Jk, lk.current)
        },
        onContextMenu: kk => {
          kk.preventDefault()
        },
        onClick: kk => {
          const mk = Lk.current && kk.detail > 0;
          kk.detail > 0 && (Lk.current = !1), mk || lk.current && Uk.attempt(Jk, lk.current, !1)
        },
        children: [(Zk || jk || Mk.badge) && (0, dG.jsxs)("span", {
          className: "BedwarsTileCorner",
          children: [Zk && (0, dG.jsx)(Wc.c, {
            keyCode: Zk,
            padHidesKey: !0
          }), jk && (0, dG.jsx)(eQ.c, {
            level: 2,
            surface: "raised",
            as: "span",
            className: "BedwarsTileInfo",
            "aria-hidden": "true",
            onPointerDown: kk => {
              kk.stopPropagation()
            },
            onClick: kk => {
              kk.stopPropagation(), Uk.showTip(Jk, lk.current)
            },
            children: (0, dG.jsx)(QG.c, {
              name: "circle-info"
            })
          }), Mk.badge && (0, dG.jsx)("span", {
            className: "BedwarsTileBadge",
            children: (0, dG.jsx)(MH.d, {
              text: Mk.badge.text
            })
          })]
        }), (null === (ck = Mk.bedwars) || void 0 === ck ? void 0 : ck.tiers) && (0, dG.jsx)(gd.c, {
          owned: Mk.bedwars.tiers.owned,
          total: Mk.bedwars.tiers.total
        }), (0, dG.jsx)(Cd, {
          item: Mk
        }), (0, dG.jsxs)("span", {
          className: "BedwarsTileName",
          children: [Ik && gk(`bedwarsShop:${Ik}`), !Ik && (0, dG.jsx)(MH.d, {
            text: null !== (xk = Mk.customTitle) && void 0 !== xk ? xk : Jk
          })]
        }), Ik && (0, dG.jsx)("span", {
          className: "BedwarsTileText",
          children: (0, dG.jsx)(MH.d, {
            text: Mk.description
          })
        }), (null === (Hk = Mk.bedwars) || void 0 === Hk ? void 0 : Hk.chipIn) && (0, dG.jsx)(qd, {
          paid: Mk.bedwars.chipIn.paid,
          price: Mk.bedwars.chipIn.price
        }), (0, dG.jsx)(pd, {
          item: Mk,
          state: nk,
          currency: ek
        })]
      })
    }

    function Rd(kk) {
      kk.animate([{
        translate: "0"
      }, {
        translate: "-6px"
      }, {
        translate: "5px"
      }, {
        translate: "-4px"
      }, {
        translate: "3px"
      }, {
        translate: "0"
      }], {
        duration: 420
      })
    }

    function Pd(kk) {
      var mk, Gk;
      let {
        itemKey: Qk,
        item: hk,
        className: ck,
        corner: xk,
        extra: Hk,
        bar: Jk,
        ...dk
      } = kk;
      return (0, dG.jsxs)(eQ.c, {
        as: "button",
        level: 3,
        type: "button",
        className: MQ()("BedwarsTile", "BedwarsEditTile", ck),
        onContextMenu: kk => {
          kk.preventDefault()
        },
        ...dk,
        children: [(0, dG.jsx)("span", {
          className: "BedwarsTileCorner",
          children: xk
        }), Hk, (null === (mk = hk.bedwars) || void 0 === mk ? void 0 : mk.tiers) && (0, dG.jsx)(gd.c, {
          owned: hk.bedwars.tiers.owned,
          total: hk.bedwars.tiers.total
        }), (0, dG.jsx)(Cd, {
          item: hk
        }), (0, dG.jsx)("span", {
          className: "BedwarsTileName",
          children: (0, dG.jsx)(MH.d, {
            text: null !== (Gk = hk.customTitle) && void 0 !== Gk ? Gk : Qk
          })
        }), Jk]
      })
    }

    function Ld(kk) {
      let {
        shopInfo: mk,
        categoryKey: Gk,
        editable: hk,
        draft: ck,
        setDraft: xk,
        touch: Hk,
        tileStateOf: Jk,
        currencyOf: Zk,
        keyCodes: jk
      } = kk;
      const {
        t: Mk
      } = (0, dk.F)(), nk = hk.maxPins, [ek, Xk] = (0, Qk.useState)(null), Uk = null !== ek && ck.includes(ek) ? ek : null, gk = function(kk) {
        const [mk, Gk] = (0, Qk.useState)(null), hk = (0, Qk.useRef)(null), ck = (0, Qk.useRef)(null), xk = (0, Qk.useRef)(!1), Hk = (0, Qk.useRef)(kk);
        return Hk.current = kk, (0, Qk.useEffect)((() => () => {
          var kk;
          null === (kk = ck.current) || void 0 === kk || kk.abort()
        }), []), {
          dragging: mk,
          ghostRef: hk,
          onPointerDown: (kk, mk) => {
            var Qk;
            if (xk.current = !1, mk.button > 0 || (0, XH.l)(mk.nativeEvent)) return;
            null === (Qk = ck.current) || void 0 === Qk || Qk.abort();
            const Jk = new AbortController;
            ck.current = Jk;
            const dk = {
                x: mk.clientX,
                y: mk.clientY
              },
              Zk = mk.pointerId;
            let jk = !1;
            window.addEventListener("pointermove", (mk => {
              if (mk.pointerId !== Zk || !jk && (0, ld.d)(dk, mk)) return;
              jk || (jk = !0, Gk({
                pin: kk,
                x: mk.clientX,
                y: mk.clientY
              }));
              const Qk = hk.current;
              Qk && (Qk.style.left = `${mk.clientX}px`, Qk.style.top = `${mk.clientY}px`), Hk.current(kk, mk.clientX, mk.clientY)
            }), {
              signal: Jk.signal
            });
            const Mk = kk => {
              kk.pointerId === Zk && (Jk.abort(), jk && (xk.current = !0, Gk(null)))
            };
            window.addEventListener("pointerup", Mk, {
              signal: Jk.signal
            }), window.addEventListener("pointercancel", Mk, {
              signal: Jk.signal
            })
          },
          endsDrag: () => {
            const kk = xk.current;
            return xk.current = !1, kk
          }
        }
      }(((kk, mk, Gk) => {
        var Qk;
        const hk = null === (Qk = document.elementFromPoint(mk, Gk)) || void 0 === Qk ? void 0 : Qk.closest("[data-qb-slot]"),
          Hk = hk ? Math.min(Number(hk.dataset.qbSlot), ck.length - 1) : -1; - 1 !== Hk && ck[Hk] !== kk && xk(nd(ck, kk, Hk))
      })), lk = mk[Gk].items;
      if (Gk !== hk.categoryKey) return (0, dG.jsx)("div", {
        className: "BedwarsShopGrid",
        children: (0, Md.E)(lk).map((kk => {
          var mk;
          const Gk = lk[kk],
            Qk = null === (mk = Gk.bedwars) || void 0 === mk ? void 0 : mk.pin,
            hk = void 0 !== Qk && ck.includes(Qk);
          return (0, dG.jsx)(Pd, {
            itemKey: kk,
            item: Gk,
            className: MQ()({
              BedwarsEditTilePinned: hk,
              BedwarsEditTileOff: void 0 === Qk || !hk && ck.length >= nk
            }),
            "aria-disabled": void 0 === Qk || void 0,
            "aria-pressed": hk,
            corner: null,
            bar: (0, dG.jsxs)("span", {
              className: "BedwarsTilePrice",
              children: [(0, dG.jsx)(QG.c, {
                name: hk ? "check" : "plus"
              }), Mk(hk ? "bedwarsShop:pinned" : "bedwarsShop:pin")]
            }),
            onClick: kk => {
              const mk = void 0 === Qk ? null : function(kk, mk, Gk) {
                return kk.includes(mk) ? kk.filter((kk => kk !== mk)) : kk.length < Gk ? [...kk, mk] : null
              }(ck, Qk, nk);
              mk ? xk(mk) : Rd(kk.currentTarget)
            }
          }, kk)
        }))
      });
      const pk = function(kk) {
          const mk = new Map;
          for (const {
              categoryKey: Qk,
              tab: hk
            }
            of(0, Md.d)(kk)) {
            if (null === hk || "quickBuy" === hk) continue;
            const ck = kk[Qk].items;
            for (const kk in ck) {
              var Gk;
              const hk = null === (Gk = ck[kk].bedwars) || void 0 === Gk ? void 0 : Gk.pin;
              void 0 === hk || mk.has(hk) || mk.set(hk, {
                categoryKey: Qk,
                itemKey: kk
              })
            }
          }
          return mk
        }(mk),
        qk = ck.flatMap((kk => {
          const Gk = pk.get(kk);
          return Gk ? [{
            pin: kk,
            ...Gk,
            item: mk[Gk.categoryKey].items[Gk.itemKey]
          }] : []
        })),
        Ck = function(kk) {
          return (0, Md.E)(kk).filter((mk => {
            var Gk;
            return void 0 === (null === (Gk = kk[mk].bedwars) || void 0 === Gk ? void 0 : Gk.pin)
          }))
        }(lk),
        Rk = Math.max(0, nk - qk.length),
        Pk = gk.dragging && pk.get(gk.dragging.pin),
        Lk = kk => {
          null !== Uk && xk(nd(ck, Uk, Math.min(kk, ck.length - 1))), Xk(null)
        };
      return (0, dG.jsxs)("div", {
        className: "BedwarsShopGrid BedwarsQuickBuyEditGrid",
        children: [qk.map(((kk, mk) => {
          var Gk, Qk;
          let {
            pin: hk,
            itemKey: dk,
            item: nk
          } = kk;
          const ek = Hk ? null : null !== (Gk = jk[mk]) && void 0 !== Gk ? Gk : null;
          return (0, dG.jsx)(Pd, {
            itemKey: dk,
            item: nk,
            className: MQ()("BedwarsEditTileMovable", `BedwarsTile-${Jk(nk)}`, {
              BedwarsEditTileSelected: Uk === hk,
              BedwarsEditTileDragging: (null === (Qk = gk.dragging) || void 0 === Qk ? void 0 : Qk.pin) === hk
            }),
            "data-qb-slot": mk,
            "data-pad-key": `quickBuy-${hk}`,
            "aria-pressed": Uk === hk,
            corner: (0, dG.jsxs)(dG.Fragment, {
              children: [ek && (0, dG.jsx)(Wc.c, {
                keyCode: ek,
                padHidesKey: !0
              }), Hk && (0, dG.jsx)(QG.c, {
                name: "grip-dots-vertical"
              })]
            }),
            extra: (0, dG.jsx)(eQ.c, {
              level: 2,
              as: "span",
              className: "BedwarsEditRemove",
              "aria-label": Mk("bedwarsShop:removePin"),
              "data-pad-secondary": "bedwarsShop:removePin",
              onPointerDown: kk => {
                kk.stopPropagation()
              },
              onClick: kk => {
                kk.stopPropagation(), Xk(null), xk(ck.filter((kk => kk !== hk)))
              },
              children: (0, dG.jsx)(QG.c, {
                name: "xmark"
              })
            }),
            bar: (0, dG.jsx)(pd, {
              item: nk,
              state: Jk(nk),
              currency: Zk(nk)
            }),
            onPointerDown: kk => {
              gk.onPointerDown(hk, kk)
            },
            onClick: () => {
              gk.endsDrag() || (null === Uk || Uk === hk ? Xk(Uk === hk ? null : hk) : Lk(mk))
            }
          }, hk)
        })), Ck.map(((kk, mk) => {
          var Gk;
          const Qk = lk[kk],
            hk = Hk ? null : null !== (Gk = jk[qk.length + mk]) && void 0 !== Gk ? Gk : null;
          return (0, dG.jsx)(Pd, {
            itemKey: kk,
            item: Qk,
            className: MQ()("BedwarsEditTileLocked", `BedwarsTile-${Jk(Qk)}`),
            "data-qb-slot": qk.length + mk,
            title: Mk("bedwarsShop:luckyLocked"),
            corner: (0, dG.jsxs)(dG.Fragment, {
              children: [hk && (0, dG.jsx)(Wc.c, {
                keyCode: hk,
                padHidesKey: !0
              }), Qk.badge && (0, dG.jsx)("span", {
                className: "BedwarsTileBadge",
                children: (0, dG.jsx)(MH.d, {
                  text: Qk.badge.text
                })
              })]
            }),
            extra: (0, dG.jsx)("span", {
              className: "BedwarsEditLock",
              children: (0, dG.jsx)(QG.c, {
                name: "lock"
              })
            }),
            bar: (0, dG.jsx)(pd, {
              item: Qk,
              state: Jk(Qk),
              currency: Zk(Qk)
            }),
            onClick: kk => {
              null === Uk ? Rd(kk.currentTarget) : Lk(ck.length - 1)
            }
          }, kk)
        })), Array.from({
          length: Rk
        }, ((kk, mk) => (0, dG.jsx)("span", {
          className: "BedwarsEditFree",
          "data-qb-slot": qk.length + Ck.length + mk,
          children: (0, dG.jsx)(QG.c, {
            name: "plus"
          })
        }, mk))), gk.dragging && Pk && (0, dG.jsx)("span", {
          ref: gk.ghostRef,
          className: "BedwarsEditGhost",
          style: {
            left: gk.dragging.x,
            top: gk.dragging.y
          },
          children: (0, dG.jsx)(JH, {
            item: mk[Pk.categoryKey].items[Pk.itemKey]
          })
        })]
      })
    }
    var Id = Gk(2609);
    const Td = {
        quickBuy: "thumbs-up",
        blocks: "cubes",
        combat: "sword",
        utility: "gear",
        upgrades: "arrow-up",
        lucky: "clover",
        luckyUpgrades: "angles-up",
        luckyBlocks: "cube",
        recycle: "recycle"
      },
      vd = new Map([
        [Id.j, "shield-halved"],
        [Id.l, "gavel"],
        [Id.n, "hammer"]
      ]);

    function Sd(kk) {
      let {
        tabs: mk,
        labels: Gk,
        named: Qk,
        selectedCategoryKey: hk,
        selectCategory: ck,
        traderDot: xk,
        disabled: Hk,
        editKey: Jk,
        manageLobby: Zk
      } = kk;
      const {
        t: jk
      } = (0, dk.F)();
      return (0, dG.jsxs)("nav", {
        className: MQ()("BedwarsShopTabs", {
          BedwarsShopTabsNamed: Qk
        }),
        "data-pad-tabs": "2",
        children: [mk.map(((kk, mk) => {
          var Jk;
          const {
            categoryKey: dk,
            tab: Zk
          } = kk, jk = dk === hk, Mk = Gk[mk], nk = Hk(kk);
          return (0, dG.jsxs)(eQ.c, {
            level: 3,
            surface: "raised",
            interactive: !nk,
            as: "button",
            type: "button",
            className: MQ()("BedwarsShopTab", {
              BedwarsShopTabSelected: jk
            }),
            "aria-label": Qk ? void 0 : Mk,
            title: Qk ? void 0 : Mk,
            "aria-pressed": jk,
            disabled: nk,
            "data-pad-tab": !0,
            "data-pad-selected": jk ? "true" : void 0,
            "data-pad-default-focus": jk && (0, UH.e)(dk) || void 0,
            onClick: () => {
              ck(dk)
            },
            children: [(0, dG.jsx)(QG.c, {
              name: null === Zk ? null !== (Jk = vd.get(dk)) && void 0 !== Jk ? Jk : "list" : Td[Zk]
            }), Qk && (0, dG.jsx)("span", {
              className: "BedwarsShopTabName",
              children: Mk
            }), (0, Md.v)(Zk) && !jk && xk && (0, dG.jsx)(ZH.d, {
              gold: !0,
              top: "3px",
              right: "3px"
            })]
          }, dk)
        })), Jk && (0, dG.jsx)(eQ.c, {
          level: 3,
          surface: "raised",
          interactive: !Jk.disabled,
          as: "button",
          type: "button",
          className: MQ()("BedwarsShopTab", {
            BedwarsShopTabSelected: Jk.editing
          }),
          "aria-label": jk(Jk.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          title: jk(Jk.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          "aria-pressed": Jk.editing,
          disabled: Jk.disabled,
          onClick: Jk.toggle,
          children: (0, dG.jsx)(QG.c, {
            name: Jk.editing ? "check" : "pen"
          })
        }), Zk && (0, dG.jsx)(eQ.c, {
          level: 3,
          surface: "raised",
          interactive: !0,
          as: "button",
          type: "button",
          className: "BedwarsShopTab",
          "aria-label": jk("lobbyManageEntry:manageLobby"),
          title: jk("lobbyManageEntry:manageLobby"),
          onClick: Zk,
          "data-pad-destructive": !0,
          children: (0, dG.jsx)(QG.c, {
            name: "users-gear"
          })
        })]
      })
    }

    function ud(kk) {
      var mk;
      const Gk = function(kk) {
          var mk;
          const Gk = (0, Md.d)(kk).find((kk => {
              let {
                tab: mk
              } = kk;
              return "quickBuy" === mk
            })),
            Qk = Gk && (null === (mk = kk[Gk.categoryKey].bedwars) || void 0 === mk ? void 0 : mk.quickBuy);
          return Gk && Qk ? {
            categoryKey: Gk.categoryKey,
            ...Qk
          } : null
        }(kk),
        [hk, ck] = (0, Qk.useState)(null),
        xk = (0, Qk.useRef)(hk);
      xk.current = hk;
      const Hk = null === Gk || void 0 === Gk ? void 0 : Gk.pins,
        Jk = (0, Qk.useRef)(Hk);
      Jk.current = Hk;
      const [dk, jk] = (0, Qk.useState)(null), Mk = () => {
        var kk;
        const mk = xk.current;
        if (!mk) return null;
        const Gk = null !== (kk = Jk.current) && void 0 !== kk ? kk : mk.from;
        return ed(mk.pins, mk.from) || ed(mk.pins, Gk) ? null : (Zk.gameBridge.send("saveBedwarsQuickBuy", {
          pins: mk.pins
        }), Gk)
      }, nk = () => {
        const kk = Mk();
        kk && jk(kk), ck(null)
      }, ek = null !== Gk;
      (0, Qk.useEffect)((() => {
        !ek && xk.current && nk()
      }), [ek]), (0, Qk.useEffect)((() => () => {
        Mk()
      }), []);
      const Xk = null !== dk && void 0 !== Hk && ed(Hk, dk);
      return dk && !Xk && jk(null), {
        editable: Gk,
        saving: Xk,
        draft: null !== (mk = null === hk || void 0 === hk ? void 0 : hk.pins) && void 0 !== mk ? mk : null,
        setDraft: kk => {
          ck((mk => mk && {
            from: mk.from,
            pins: kk
          }))
        },
        start: () => {
          Gk && ck({
            from: Gk.pins,
            pins: [...Gk.pins]
          })
        },
        finish: nk
      }
    }

    function Dd(kk) {
      let {
        scrollerRef: mk
      } = kk;
      const Gk = (0, Qk.useRef)(null),
        hk = (0, Qk.useRef)(null);
      (0, Qk.useEffect)((() => {
        const kk = mk.current,
          Qk = Gk.current,
          ck = hk.current;
        if (!kk || !Qk || !ck) return;
        const xk = () => {
          const mk = kk.clientHeight / Math.max(1, kk.scrollHeight);
          Qk.classList.toggle("BedwarsShopScrollbarIdle", kk.scrollHeight - kk.clientHeight <= 1);
          const Gk = Math.max(28, Math.round(Qk.clientHeight * Math.min(1, mk))),
            hk = Math.max(1, kk.scrollHeight - kk.clientHeight);
          ck.style.height = `${Gk}px`, ck.style.transform = `translateY(${Math.round((Qk.clientHeight-Gk)*kk.scrollTop/hk)}px)`
        };
        xk(), kk.addEventListener("scroll", xk, {
          passive: !0
        });
        const Hk = new ResizeObserver(xk);
        return Hk.observe(kk), kk.firstElementChild && Hk.observe(kk.firstElementChild), () => {
          kk.removeEventListener("scroll", xk), Hk.disconnect()
        }
      }), [mk]);
      return (0, dG.jsx)("div", {
        ref: Gk,
        className: "BedwarsShopScrollbar",
        onPointerDown: kk => {
          const Gk = mk.current,
            Qk = hk.current;
          if (!Gk || !Qk || kk.target !== kk.currentTarget) return;
          const ck = kk.clientY < Qk.getBoundingClientRect().top;
          Gk.scrollBy({
            top: (ck ? -1 : 1) * Gk.clientHeight * .8,
            behavior: "smooth"
          })
        },
        "aria-hidden": !0,
        children: (0, dG.jsx)(eQ.c, {
          level: 2,
          surface: "control",
          ref: hk,
          className: "BedwarsShopScrollbarThumb",
          onPointerDown: kk => {
            const Qk = mk.current,
              ck = Gk.current,
              xk = hk.current;
            if (!Qk || !ck || !xk) return;
            kk.preventDefault(), kk.stopPropagation(), xk.setPointerCapture(kk.pointerId);
            const Hk = kk.clientY,
              Jk = Qk.scrollTop,
              dk = (Qk.scrollHeight - Qk.clientHeight) / Math.max(1, ck.clientHeight - xk.offsetHeight),
              Zk = kk => {
                Qk.scrollTop = Jk + (kk.clientY - Hk) * dk
              },
              jk = () => {
                xk.removeEventListener("pointermove", Zk), xk.removeEventListener("pointerup", jk), xk.removeEventListener("pointercancel", jk)
              };
            xk.addEventListener("pointermove", Zk), xk.addEventListener("pointerup", jk), xk.addEventListener("pointercancel", jk)
          }
        })
      })
    }
    var wd = Gk(9928),
      Ed = Gk(4664),
      Yd = Gk(39173);

    function Od(kk) {
      let {
        currencyAmounts: mk,
        fx: Gk,
        onFxEnd: Qk
      } = kk;
      return (0, dG.jsx)("div", {
        className: "BedwarsShopWallet",
        children: mk && Kd(Object.keys(mk)).map((kk => {
          const hk = mk[kk];
          return hk.hidden ? null : (0, dG.jsx)(bd, {
            currency: kk,
            info: hk,
            fx: Gk.filter((mk => mk.currency === kk)),
            onFxEnd: Qk
          }, kk)
        }))
      })
    }

    function Kd(kk) {
      const mk = kk => {
        const mk = Yd.d.indexOf(kk);
        return -1 === mk ? Yd.d.length : mk
      };
      return [...kk].sort(((kk, Gk) => mk(kk) - mk(Gk)))
    }

    function bd(kk) {
      var mk;
      let {
        currency: Gk,
        info: hk,
        fx: ck,
        onFxEnd: xk
      } = kk;
      const Hk = (0, Qk.useRef)(null),
        Jk = (0, Qk.useRef)(null);
      (0, Ed.k)(Gk, Jk);
      const dk = (0, Ed.l)(Gk, hk.amount),
        Zk = null === (mk = ck.findLast((kk => null === kk.amount))) || void 0 === mk ? void 0 : mk.id;
      return (0, Qk.useEffect)((() => {
        var kk;
        void 0 !== Zk && (null === (kk = Hk.current) || void 0 === kk || kk.animate([{
          scale: "1"
        }, {
          scale: "1.12"
        }, {
          scale: "1"
        }, {
          scale: "1.12"
        }, {
          scale: "1"
        }], {
          duration: 700
        }))
      }), [Zk]), (0, dG.jsxs)(eQ.c, {
        level: 2,
        surface: "sunken",
        as: "span",
        ref: Hk,
        className: MQ()("BedwarsShopChip", {
          BedwarsShopChipEmpty: 0 === dk
        }),
        title: Gk,
        children: [(0, dG.jsx)(rJ, {
          currency: hk,
          className: "BedwarsShopChipIcon",
          iconRef: Jk
        }), (0, dG.jsx)("b", {
          children: (0, wd.d)(dk, 4)
        }), ck.map((kk => (0, dG.jsx)("i", {
          className: null === kk.amount ? "BedwarsShopChipPulse" : "BedwarsShopSpend",
          onAnimationEnd: () => {
            xk(kk.id)
          },
          children: null !== kk.amount && `-${kk.amount}`
        }, kk.id)))]
      })
    }
    const td = ".BedwarsShopWallet, .BedwarsQuickBuyEditBar";
    const Bd = ["BedwarsShopHost", "ShopBodyBedwars", "EverythingMenuBannerDiv", "EverythingMenuBody"];
    let Nd = !1;

    function Wd() {
      return !Nd
    }
    const Vd = ["upgrades", "luckyUpgrades"],
      zd = ["Digit1", "Digit2", "Digit3", "Digit4", "Digit5", "Digit6", "Digit7", "Digit8", "Digit9"];

    function Ad(kk) {
      var mk, Gk, hk;
      const {
        shopInfo: ck,
        selectedCategoryKey: xk,
        selectCategory: Hk,
        canAfford: Jk,
        currencyAmounts: Zk,
        awaitingPurchase: jk,
        message: Mk,
        renderCategoryRows: ek,
        manageLobby: Xk
      } = kk, {
        t: Uk
      } = (0, dk.F)(), {
        isTouchScreen: gk
      } = (0, nk.o)(["isTouchScreen"]), lk = !0 === (null === (mk = (0, Xd.e)()) || void 0 === mk ? void 0 : mk.goldDot), pk = (0, Qk.useContext)(Zd), qk = (0, Nh.i)(Md.c), Ck = (0, Md.b)(ck, qk), Rk = (0, Md.y)(ck, Ck), Pk = (0, Md.M)(ck, Ck, qk), Lk = (0, Qk.useRef)(null), ik = (0, Qk.useRef)(null), Ik = (0, Qk.useRef)(null), Tk = (0, Qk.useRef)(0), [vk, Sk] = (0, Qk.useState)(null), [uk, Dk] = (0, Qk.useState)([]), [ak, wk] = (0, Qk.useState)([]), Ek = ud(ck), Yk = Ek.draft, Ok = (0, Md.d)(ck), Kk = (0, Qk.useRef)(null), bk = Ok.map((kk => {
        var mk;
        let {
          categoryKey: Gk,
          tab: Qk
        } = kk;
        return Uk(null === Qk ? null !== (mk = ck[Gk].customTitle) && void 0 !== mk ? mk : Gk : `bedwarsShop:${Qk}`)
      })), tk = [...bk, Xk && "manageLobby", Ek.editable && "editQuickBuy", Yk && "editing"].join(), Bk = function(kk, mk) {
        const [Gk, hk] = (0, Qk.useState)(""), [ck, xk] = (0, Qk.useState)("measureIcons"), Hk = (0, Qk.useRef)(0), [Jk, dk] = (0, Qk.useState)(""), Zk = `${Gk}|${mk}`, jk = (0, Qk.useRef)(null);
        return (0, Qk.useLayoutEffect)((() => {
          const mk = kk.current;
          if (!mk) return;
          const Gk = new ResizeObserver((() => {
            var kk, Gk;
            const Qk = mk.querySelector(td);
            hk(`${mk.offsetWidth}:${null!==(kk=null===Qk||void 0===Qk?void 0:Qk.offsetWidth)&&void 0!==kk?kk:0}x${null!==(Gk=null===Qk||void 0===Qk?void 0:Qk.offsetHeight)&&void 0!==Gk?Gk:0}`)
          }));
          return Gk.observe(mk), jk.current = Gk, () => {
            Gk.disconnect(), jk.current = null
          }
        }), [kk]), (0, Qk.useLayoutEffect)((() => {
          var mk;
          const Gk = jk.current,
            Qk = null === (mk = kk.current) || void 0 === mk ? void 0 : mk.querySelector(td);
          if (Gk && Qk) return Gk.observe(Qk), () => {
            Gk.unobserve(Qk)
          }
        }), [kk, mk]), (0, Qk.useLayoutEffect)((() => {
          xk("measureIcons")
        }), [Gk, mk]), (0, Qk.useLayoutEffect)((() => {
          const mk = kk.current;
          if (mk && 0 !== mk.offsetWidth)
            if ("measureIcons" === ck) Hk.current = mk.offsetHeight, xk("measureNames");
            else if ("measureNames" === ck) {
            dk(Zk);
            const kk = mk.querySelector(".BedwarsShopTabs"),
              Gk = mk.getBoundingClientRect().right - parseFloat(getComputedStyle(mk).paddingRight),
              Qk = mk.scrollWidth > mk.clientWidth + 1 || null !== kk && kk.getBoundingClientRect().right > Gk + 1;
            xk(mk.offsetHeight > Hk.current || Qk ? "icons" : "names")
          }
        }), [ck, Gk, kk, Zk]), {
          named: "names" === ck || "measureNames" === ck,
          settled: ("names" === ck || "icons" === ck) && Jk === Zk
        }
      }(Kk, tk), Nk = function(kk, mk, Gk, hk, ck) {
        const [xk, Hk] = (0, Qk.useState)(""), [Jk, dk] = (0, Qk.useState)(!1);
        return (0, Qk.useLayoutEffect)((() => {
          const mk = kk.current;
          if (!mk) return;
          const Gk = new ResizeObserver((() => {
            Hk(`${mk.offsetWidth}x${mk.offsetHeight}`)
          }));
          return Gk.observe(mk), () => {
            Gk.disconnect()
          }
        }), [kk]), (0, Qk.useLayoutEffect)((() => {
          dk(!1)
        }), [xk, hk]), (0, Qk.useLayoutEffect)((() => {
          const kk = mk.current,
            Qk = Gk.current;
          !Jk && ck && kk && Qk && kk.offsetHeight > 0 && Qk.offsetHeight > kk.offsetHeight + 1 && dk(!0)
        }), [mk, Gk, Jk, ck, xk, hk]), Jk
      }(Lk, ik, Ik, `${Pk}|${tk}`, Bk.settled), Wk = null === (Gk = Ok.find((kk => kk.categoryKey === xk))) || void 0 === Gk ? void 0 : Gk.tab, Vk = (0, Md.p)(null !== Wk && void 0 !== Wk ? Wk : null), zk = ck[xk].items, Ak = (0, Md.e)(zk), yk = (0, Md.E)(zk), Fk = (0, Md.K)(ck, xk, qk), fk = kk => Jk(kk, (0, GH.d)(kk, null)), rk = kk => kk.currency ? null === Zk || void 0 === Zk ? void 0 : Zk[kk.currency] : void 0, sk = (0, Qk.useRef)({
        props: kk,
        items: zk,
        selectedTab: Wk
      });
      sk.current = {
        props: kk,
        items: zk,
        selectedTab: Wk
      }, (0, Qk.useEffect)((() => {
        var kk;
        null === (kk = ik.current) || void 0 === kk || kk.scrollTo({
          top: 0
        }), Sk(null)
      }), [xk]), (0, jd.e)((kk => !gk && zd.includes(kk.code) && !kk.ctrlKey && !kk.altKey && !kk.metaKey && !(0, dd.isTypingInInput)()), (kk => {
        var mk, Gk;
        (kk.stopPropagation(), kk.repeat) || (null === (mk = ik.current) || void 0 === mk || null === (Gk = mk.querySelector(`.BedwarsTile[data-key-code="${kk.code}"]`)) || void 0 === Gk || Gk.click())
      }));
      const km = kk => {
          Dk((mk => [...mk, kk]))
        },
        mm = {
          attempt: (kk, mk, Gk) => {
            const {
              props: Qk,
              items: hk,
              selectedTab: ck
            } = sk.current, xk = hk[kk];
            if (!xk) return !1;
            if (Gk && Qk.awaitingPurchase) return !0;
            const Hk = (0, GH.d)(xk, null),
              Jk = (0, Md.H)(xk, Qk.canAfford(xk, Hk));
            if ("buy" !== Jk) return mk.animate([{
              translate: "0"
            }, {
              translate: "-6px"
            }, {
              translate: "5px"
            }, {
              translate: "-4px"
            }, {
              translate: "3px"
            }, {
              translate: "0"
            }], {
              duration: 420
            }), "short" === Jk && xk.currency && km({
              id: Tk.current++,
              currency: xk.currency,
              amount: null
            }), !1;
            Qk.buy(kk, xk), mk.animate([{
              filter: "brightness(1.7)"
            }, {
              filter: "brightness(1)"
            }], {
              duration: 450
            }), xk.currency && Hk > 0 && km({
              id: Tk.current++,
              currency: xk.currency,
              amount: Hk
            });
            const dk = mk.querySelector(".BedwarsTileArtBox");
            if (dk && ck && !Vd.includes(ck)) {
              const kk = dk.getBoundingClientRect(),
                mk = {
                  id: Tk.current++,
                  item: xk,
                  left: kk.left,
                  top: kk.top,
                  size: kk.width,
                  drop: window.innerHeight - kk.top
                };
              wk((kk => [...kk, mk]))
            }
            return !0
          },
          showTip: (kk, mk) => {
            if (null === kk || null === mk) return void Sk(null);
            const Gk = mk.getBoundingClientRect();
            Sk({
              itemKey: kk,
              left: Gk.left + Gk.width / 2,
              top: Gk.top,
              bottom: Gk.bottom
            })
          }
        },
        Gm = (kk, mk, Gk) => {
          var Qk;
          const hk = zk[mk];
          return (0, dG.jsx)(od, {
            itemKey: mk,
            keyCode: null !== (Qk = zd[Gk]) && void 0 !== Qk ? Qk : null,
            touch: gk,
            item: hk,
            state: (0, Md.H)(hk, fk(hk)),
            currency: rk(hk),
            waiting: jk,
            actions: mm
          }, kk)
        },
        Qm = Ek.editable,
        hm = Qm && {
          editing: null !== Yk,
          disabled: Ek.saving,
          toggle: () => {
            null === Yk ? Ek.start() : Ek.finish(), Hk(Qm.categoryKey)
          }
        },
        cm = vk ? zk[vk.itemKey] : void 0;
      ! function(kk, mk) {
        const Gk = (0, Qk.useRef)(kk);
        Gk.current = kk, (0, Qk.useEffect)((() => {
          const kk = () => {
            Nd = Gk.current, mk(null)
          };
          return window.addEventListener("pointerdown", kk, {
            capture: !0
          }), () => {
            window.removeEventListener("pointerdown", kk, {
              capture: !0
            }), Nd = !1
          }
        }), [mk])
      }(void 0 !== cm, Sk);
      const xm = {
        "--bwRows": Rk,
        "--bwCols": Ck.columns,
        "--bwTileMinW": `${Ck.minTileWidth}px`,
        "--bwRepeat": "250ms"
      };
      return (0, dG.jsxs)("div", {
        ref: Lk,
        className: MQ()("BedwarsShopHost", {
          BedwarsShopTouch: gk,
          BedwarsShopScrolls: Nk,
          BedwarsShopFullTiles: Ck.fullTiles
        }),
        style: xm,
        children: [(0, dG.jsxs)(eQ.c, {
          level: 3,
          size: "large",
          surface: "panel",
          className: MQ()("BedwarsShop", {
            BedwarsShopEditing: Yk
          }),
          children: [(0, dG.jsxs)("header", {
            ref: Kk,
            className: "BedwarsShopHead",
            children: [(0, dG.jsx)(Sd, {
              tabs: Ok,
              labels: bk,
              named: Bk.named,
              selectedCategoryKey: xk,
              selectCategory: Hk,
              traderDot: lk,
              disabled: kk => {
                let {
                  categoryKey: mk,
                  tab: Gk
                } = kk;
                return null !== Yk && ! function(kk, mk) {
                  return "quickBuy" === kk || Object.values(mk).some((kk => {
                    var mk;
                    return void 0 !== (null === (mk = kk.bedwars) || void 0 === mk ? void 0 : mk.pin)
                  }))
                }(Gk, ck[mk].items)
              },
              editKey: hm,
              manageLobby: Xk
            }), Yk && Qm && hm && (0, dG.jsx)(Ud, {
              count: Yk.length,
              max: Qm.maxPins,
              canReset: !ed(Yk, Qm.defaults),
              onReset: () => {
                Ek.setDraft([...Qm.defaults])
              },
              onDone: hm.toggle
            }), !Yk && (0, dG.jsx)(Od, {
              currencyAmounts: Zk,
              fx: uk,
              onFxEnd: kk => {
                Dk((mk => mk.filter((mk => mk.id !== kk))))
              }
            }), (0, dG.jsx)("div", {
              ref: pk,
              className: "BedwarsShopClose"
            })]
          }), (0, dG.jsxs)(eQ.c, {
            level: 2,
            surface: "sunken",
            className: "BedwarsShopMain",
            style: {
              "--bwWellH": Pk
            },
            children: [(0, dG.jsx)("div", {
              ref: Ik,
              className: "BedwarsShopRuler",
              "aria-hidden": !0
            }), (0, dG.jsx)("div", {
              ref: ik,
              className: "BedwarsShopWell",
              "data-pad-initial-area": !0,
              "data-pad-tab-panel": !0,
              onScroll: () => {
                Sk(null)
              },
              children: (0, dG.jsxs)("div", {
                className: MQ()("BedwarsShopWellInner", {
                  BedwarsShopWellChipIn: (0, Md.k)(zk)
                }),
                children: [Vk && (0, dG.jsx)("div", {
                  className: "BedwarsShopRows",
                  children: ek()
                }), Ak.length > 0 && (0, dG.jsx)("div", {
                  className: "BedwarsShopBoard",
                  style: {
                    "--bwStats": Ak.length
                  },
                  children: Ak.map(((kk, mk) => {
                    let {
                      stat: Gk,
                      itemKey: Qk
                    } = kk;
                    return Gm(Gk, Qk, mk)
                  }))
                }), Yk && Qm && !Vk && (0, dG.jsx)(Ld, {
                  shopInfo: ck,
                  categoryKey: xk,
                  editable: Qm,
                  draft: Yk,
                  setDraft: Ek.setDraft,
                  touch: gk,
                  tileStateOf: kk => (0, Md.H)(kk, fk(kk)),
                  currencyOf: rk,
                  keyCodes: zd
                }, xk), !Yk && !Vk && (0, dG.jsx)("div", {
                  className: MQ()("BedwarsShopGrid", {
                    BedwarsShopGridTransposed: null !== Fk
                  }),
                  style: null === Fk ? void 0 : {
                    "--bwGridRows": Fk
                  },
                  children: yk.map(((kk, mk) => Gm(kk, kk, Ak.length + mk)))
                })]
              })
            }), (0, dG.jsx)(Dd, {
              scrollerRef: ik
            })]
          }), Mk]
        }), vk && cm && (0, dG.jsxs)(eQ.c, {
          level: 3,
          surface: "page",
          className: MQ()("BedwarsShopTip", {
            BedwarsShopTipBelow: vk.top < 120
          }),
          style: {
            "--bwTipX": `${vk.left}px`,
            top: vk.top < 120 ? vk.bottom : vk.top
          },
          children: [(0, dG.jsx)("b", {
            children: (0, dG.jsx)(MH.d, {
              text: null !== (hk = cm.customTitle) && void 0 !== hk ? hk : vk.itemKey
            })
          }), (0, dG.jsx)(MH.d, {
            text: cm.description
          })]
        }), ak.map((kk => (0, dG.jsx)("span", {
          className: "BedwarsShopFlyer",
          style: {
            left: kk.left,
            top: kk.top,
            width: kk.size,
            height: kk.size,
            "--bwDrop": `${kk.drop}px`
          },
          onAnimationEnd: () => {
            wk((mk => mk.filter((mk => mk.id !== kk.id))))
          },
          children: kk.item.image && (0, dG.jsx)(JH, {
            item: kk.item
          })
        }, kk.id)))]
      })
    }

    function yd(kk) {
      let {
        currency: mk,
        info: Gk,
        smaller: hk,
        show: ck
      } = kk;
      const xk = (0, Qk.useRef)(null);
      (0, Ed.k)(mk, xk, ck);
      const Hk = (0, Ed.l)(mk, Gk.amount);
      return (0, dG.jsxs)("div", {
        className: MQ()("ShopCurrencyDiv", {
          SmallText: hk
        }),
        children: [(0, dG.jsxs)("div", {
          className: "ShopCurrencyDetails",
          children: [(0, dG.jsx)("div", {
            ref: xk,
            className: "ShopCurrencyAmtIcon",
            style: {
              color: Gk.iconColour
            },
            children: (0, dG.jsx)(fJ, {
              iconName: Gk.icon
            })
          }), "\xa0", (0, wd.d)(Hk, 6)]
        }), void 0 !== Gk.subtext && Gk.subtext.length > 0 && (0, dG.jsx)("div", {
          className: "ShopCurrencySubtext",
          children: (0, dG.jsx)(MH.d, {
            text: Gk.subtext
          })
        })]
      })
    }
    class Fd {
      constructor(kk) {
        this.info = kk
      }
      static fromShopInfo(kk) {
        const mk = {};
        for (const Gk in kk) {
          const Qk = !0 === kk[Gk].redDot && !0 !== kk[Gk].forceRemoveRedDot;
          mk[Gk] = {
            redDot: Qk,
            items: {}
          };
          for (const hk in kk[Gk].items) {
            const Qk = kk[Gk].items[hk],
              ck = !0 === Qk.redDot && !0 !== Qk.forceRemoveRedDot;
            mk[Gk].items[hk] = {
              redDot: ck
            }
          }
        }
        return new Fd(mk)
      }
      anyCategoryHasRedDots() {
        for (const kk in this.info)
          if (this.categoryHasRedDot(kk)) return !0;
        return !1
      }
      doesCategoryExist(kk) {
        return !(0, lk.F)(this.info[kk])
      }
      categoryHasRedDot(kk) {
        return !0 === this.info[kk].redDot
      }
      updateCategoryRedDot(kk, mk) {
        this.info[kk].redDot = mk
      }
      doesItemExist(kk, mk) {
        return this.doesCategoryExist(kk) && !(0, lk.F)(this.info[kk].items[mk])
      }
      itemHasRedDot(kk, mk) {
        return !0 === this.info[kk].items[mk].redDot
      }
      updateItemRedDot(kk, mk, Gk) {
        this.info[kk].items[mk].redDot = Gk
      }
      shallowCopy() {
        return new Fd(this.info)
      }
    }

    function fd(kk, mk) {
      return `${kk}\x1f${mk}`
    }

    function rd(kk, mk, Gk) {
      const Qk = Fd.fromShopInfo(kk);
      for (const Hk in kk) {
        var hk;
        if (Gk.doesCategoryExist(Hk)) {
          (null === (hk = mk[Hk]) || void 0 === hk ? void 0 : hk.redDot) === kk[Hk].redDot && Qk.updateCategoryRedDot(Hk, Gk.categoryHasRedDot(Hk));
          for (const hk in kk[Hk].items) {
            var ck, xk;
            Gk.doesItemExist(Hk, hk) && ((null === (ck = mk[Hk]) || void 0 === ck || null === (xk = ck.items[hk]) || void 0 === xk ? void 0 : xk.redDot) === kk[Hk].items[hk].redDot && Qk.updateItemRedDot(Hk, hk, Gk.itemHasRedDot(Hk, hk)))
          }
        }
      }
      return Qk
    }

    function sd(kk, mk, Gk, Qk, hk) {
      if (null !== mk && !Qk) return mk;
      if (null === Gk || !kk[Gk] || hk && !Qk) {
        const mk = (0, Md.g)(kk);
        return mk.length > 0 ? mk[0] : null
      }
      return Gk
    }

    function kZ(kk, mk, Gk) {
      if ((0, lk.F)(kk) || 0 === Object.keys(kk).length) return {
        shopInfo: {},
        redDotInfo: Fd.fromShopInfo({}),
        selectedCategoryKey: null
      };
      const {
        shopInfo: Qk,
        autoSelectCategory: hk
      } = function(kk) {
        const mk = pk.siteUsedData[pk.siteUsed].adConfig.showRewardedAds,
          Gk = {};
        let Qk = null;
        for (const hk in kk) {
          const ck = kk[hk],
            xk = {};
          let Hk = !1;
          for (const kk in ck.items) {
            const Gk = ck.items[kk];
            (0, GH.i)(Gk, mk) && (xk[kk] = Gk, Hk = !0)
          }
          Hk && (Gk[hk] = {
            ...ck,
            items: xk
          }, !0 === ck.autoSelectCategory && (Qk = hk))
        }
        return {
          shopInfo: Gk,
          autoSelectCategory: Qk
        }
      }(kk);
      return {
        shopInfo: Qk,
        redDotInfo: rd(Qk, mk.shopInfo, mk.redDotInfo),
        selectedCategoryKey: sd(Qk, hk, mk.selectedCategoryKey, Gk, (0, Md.m)(Qk) && !(0, Md.m)(mk.shopInfo))
      }
    }

    function mZ(kk, mk, Gk, Qk, hk) {
      const ck = {},
        xk = (kk, mk, xk, Hk) => {
          var Jk, dk;
          const Zk = fd(kk, mk),
            jk = null !== (Jk = Gk[Zk]) && void 0 !== Jk ? Jk : Gk[mk];
          if (null !== (dk = Hk.userInput) && void 0 !== dk && dk.type) switch (Hk.userInput.type) {
            case "dropdown": {
              var Mk;
              const kk = !jk || !Hk.userInput.dropdownOptions.some((kk => (0, GH.e)(kk) === jk)),
                mk = Hk.userInput.shouldResetSelectionOnOptionsChange && ("dropdown" !== (null === xk || void 0 === xk || null === (Mk = xk.userInput) || void 0 === Mk ? void 0 : Mk.type) || JSON.stringify(xk.userInput.dropdownOptions) !== JSON.stringify(Hk.userInput.dropdownOptions)),
                Gk = Hk.userInput,
                Qk = !(0, lk.F)(Gk.initialValue) && Gk.dropdownOptions.some((kk => (0, GH.e)(kk) === Gk.initialValue));
              var nk;
              if (kk || mk)
                if (Qk) ck[Zk] = null !== (nk = Hk.userInput.initialValue) && void 0 !== nk ? nk : null;
                else Hk.userInput.dropdownOptions.length > 0 ? ck[Zk] = (0, GH.e)(Hk.userInput.dropdownOptions[0]) : ck[Zk] = null;
              else ck[Zk] = jk;
              return
            }
            case "text":
            case "number":
              var ek, Xk, Uk;
              if ((null === xk || void 0 === xk ? void 0 : xk.userInput) !== Hk.userInput) ck[Zk] = null !== (ek = null !== (Xk = Hk.userInput.initialValue) && void 0 !== Xk ? Xk : jk) && void 0 !== ek ? ek : "";
              else ck[Zk] = null !== (Uk = null !== jk && void 0 !== jk ? jk : Hk.userInput.initialValue) && void 0 !== Uk ? Uk : "";
              return;
            case "color":
              var gk, pk, qk;
              if ((null === xk || void 0 === xk ? void 0 : xk.userInput) !== Hk.userInput) ck[Zk] = null !== (gk = null !== (pk = Hk.userInput.initialValue) && void 0 !== pk ? pk : jk) && void 0 !== gk ? gk : "#000000";
              else ck[Zk] = null !== (qk = null !== jk && void 0 !== jk ? jk : Hk.userInput.initialValue) && void 0 !== qk ? qk : "#000000";
              return;
            case "player": {
              const kk = (0, GH.f)(Qk, hk, Hk.userInput);
              return void(jk && kk.includes(jk) ? ck[Zk] = jk : ck[Zk] = kk.length > 0 ? kk[0] : null)
            }
          }
        };
      for (const Jk in kk)
        for (const Gk in kk[Jk].items) {
          var Hk;
          const Qk = kk[Jk].items[Gk];
          xk(Jk, Gk, null === (Hk = mk[Jk]) || void 0 === Hk ? void 0 : Hk.items[Gk], Qk)
        }
      return ck
    }
    var GZ = Gk(932);
    const QZ = (0, Qk.memo)((function(kk) {
      let {
        show: mk
      } = kk;
      const {
        t: Gk
      } = (0, dk.F)(), hk = (0, Hh.j)("players", HZ), ck = (0, Hh.j)("players", JZ), xk = (0, gH.b)(), [Jk, jk] = (0, Qk.useState)({
        shopInfo: {},
        userInputsPerItem: {},
        redDotInfo: Fd.fromShopInfo({}),
        currencyAmounts: {},
        selectedCategoryKey: null,
        onBoughtInfo: null,
        awaitingPurchase: !1
      }), Mk = (0, Qk.useRef)(""), nk = (0, Qk.useRef)(null), Xk = (0, Qk.useRef)(0), lk = (0, Qk.useRef)(void 0), pk = (0, Qk.useRef)(null), qk = (0, Qk.useRef)(Jk), Ck = (0, Qk.useRef)(null), Rk = (0, Qk.useRef)(!1), Pk = Jk.redDotInfo.anyCategoryHasRedDots(), [Lk, ik] = (0, Qk.useState)(null), Ik = (0, Qk.useRef)(!1);
      let Tk = !1,
        vk = 0,
        Sk = 0;
      if (Jk.currencyAmounts) {
        for (const kk in Jk.currencyAmounts) {
          var uk;
          const mk = Jk.currencyAmounts[kk];
          mk.hidden || (vk++, (null === (uk = mk.subtext) || void 0 === uk ? void 0 : uk.length) > 0 && Sk++)
        }
        Tk = vk + Sk > 4
      }(0, Qk.useEffect)((() => {
        bh.l.Ij("showShopIconRedDot", Pk, !0)
      }), [Pk]), (0, Qk.useEffect)((() => {
        Zk.gameBridge.send("setShopOpen", mk), mk || (clearTimeout(lk.current), jk((kk => kk.awaitingPurchase ? {
          ...kk,
          awaitingPurchase: !1
        } : kk)))
      }), [mk]), (0, Qk.useEffect)((() => () => {
        Zk.gameBridge.send("setShopOpen", !1), clearTimeout(lk.current)
      }), []), (0, Qk.useEffect)((() => {
        var kk;
        qk.current = Jk, (0, Xd.b)((null !== (kk = Ck.current) && void 0 !== kk ? kk : Jk).shopInfo, Jk.currencyAmounts)
      }), [Jk]), (0, Qk.useEffect)((() => {
        if (null === Lk) return;
        return (0, XH.b)("pointerdown", (kk => {
          const mk = kk.target;
          null !== mk && void 0 !== mk && mk.closest(".ShopItem") || ik(null)
        }))
      }), [Lk]);
      const Dk = kk => {
          jk((mk => ({
            ...mk,
            ...kk
          })))
        },
        ak = kk => {
          var mk;
          clearTimeout(null === (mk = Jk.onBoughtInfo) || void 0 === mk ? void 0 : mk.timeout);
          const Gk = setTimeout((() => {
            Dk({
              onBoughtInfo: null
            })
          }), pH.e);
          Mk.current = kk, Dk({
            onBoughtInfo: {
              text: kk,
              timeout: Gk,
              categoryKey: nk.current
            }
          })
        },
        wk = kk => {
          const mk = kZ(kk, Jk, !0);
          return (0 === Object.keys(mk.shopInfo).length || Rk.current && !(0, Md.m)(mk.shopInfo)) && ek.f.closePage(gk.p.SHOP), {
            ...mk,
            userInputsPerItem: mZ(mk.shopInfo, Jk.shopInfo, Jk.userInputsPerItem, hk, ck)
          }
        },
        Ek = () => {
          var kk;
          return null !== (kk = Ck.current) && void 0 !== kk ? kk : Jk
        },
        Yk = kk => {
          const mk = Ek(),
            Gk = kZ(kk, mk, !1);
          Ck.current = Gk, Kk(), (0, Xd.b)(Gk.shopInfo, qk.current.currencyAmounts);
          const Qk = Gk.redDotInfo.anyCategoryHasRedDots();
          Qk !== mk.redDotInfo.anyCategoryHasRedDots() && bh.l.Ij("showShopIconRedDot", Qk, !0)
        },
        Ok = () => {
          const kk = Ck.current;
          null !== kk && (Ck.current = null, jk((mk => {
            const Gk = mZ(kk.shopInfo, mk.shopInfo, mk.userInputsPerItem, hk, ck);
            return {
              ...mk,
              ...kk,
              userInputsPerItem: Gk
            }
          })))
        },
        {
          schedulePremount: Kk,
          itemsToDraw: bk
        } = function(kk, mk) {
          const Gk = (0, Qk.useRef)(null),
            hk = (0, Qk.useRef)(null),
            ck = (0, Hh.j)("connectedGame", (kk => kk.gameNameWithVariation)),
            xk = (0, Qk.useRef)(ck),
            Hk = (0, Qk.useRef)(0),
            [Jk, dk] = (0, Qk.useState)(null),
            Zk = (0, Qk.useRef)(null);
          var jk;
          xk.current !== ck && (xk.current = ck, Hk.current++, Gk.current = null, null === (jk = Zk.current) || void 0 === jk || jk.call(Zk), Zk.current = null);
          const Mk = Jk === Hk.current;
          return (0, Qk.useEffect)((() => () => {
            var kk;
            null === (kk = Zk.current) || void 0 === kk || kk.call(Zk)
          }), []), (0, Qk.useEffect)((() => {
            const mk = hk.current;
            if (kk || null === mk) return;
            (0, ch.c)(mk), document.activeElement instanceof HTMLElement && mk.contains(document.activeElement) && document.activeElement.blur();
            const Gk = mk.closest(".ShopItemsWrapper");
            null !== Gk && (Gk.scrollTop = 0)
          }), [kk]), (0, Qk.useLayoutEffect)((() => {
            Mk && mk()
          }), [Mk]), {
            schedulePremount: () => {
              if (Mk || null !== Zk.current || !(0, GZ.e)()) return;
              const kk = Hk.current;
              Zk.current = (0, GZ.h)((() => {
                dk(kk)
              }))
            },
            itemsToDraw: (mk, ck) => {
              if (null !== Gk.current && (!mk || !kk)) return Gk.current;
              if (!kk && (!mk || !Mk)) return null;
              const xk = (0, Qk.cloneElement)(ck(), {
                ref: hk
              });
              return Gk.current = xk, xk
            }
          }
        }(mk, Ok),
        tk = (kk, mk, Gk) => {
          const Qk = Jk.selectedCategoryKey,
            hk = fd(Qk, kk),
            ck = null !== Gk && void 0 !== Gk ? Gk : Jk.userInputsPerItem[hk],
            xk = {
              categoryKey: Qk,
              itemKey: kk,
              userInput: ck
            };
          if (nk.current = Qk, mk.isRewardedAd) {
            if (Date.now() - Xk.current < 5e3) return;
            (0, tQ.rb)((() => {
              var Gk, Qk, ck;
              console.log("bought rewarded ad");
              const Hk = Ck.current,
                Jk = (null !== Hk && void 0 !== Hk ? Hk : qk.current).shopInfo,
                dk = xk.categoryKey ? null === (Gk = Jk[xk.categoryKey]) || void 0 === Gk ? void 0 : Gk.items[kk] : null;
              if (!dk || !dk.isRewardedAd) return void console.warn("Shop item no longer valid or a rewarded ad, early out");
              if (!((null === (Qk = mk.userInput) || void 0 === Qk ? void 0 : Qk.type) === (null === dk || void 0 === dk || null === (ck = dk.userInput) || void 0 === ck ? void 0 : ck.type))) return void console.warn("Shop item input type changed, early out");
              const {
                shopInfo: jk,
                userInputsPerItem: Mk
              } = qk.current, nk = Wk.current;
              xk.userInput = (null === Hk ? Mk : mZ(Hk.shopInfo, jk, Mk, nk.playerIds, nk.localPlayerId))[hk], Zk.gameBridge.send("buyShopItem", xk), mk.onBoughtMessage && ak(mk.onBoughtMessage)
            })), Xk.current = Date.now()
          } else {
            Zk.gameBridge.send("buyShopItem", xk), Dk({
              awaitingPurchase: !0
            }), clearTimeout(lk.current), lk.current = setTimeout((() => {
              pk.current = null, Dk({
                awaitingPurchase: !1
              })
            }), 1e3);
            const kk = (0, GH.d)(mk, ck);
            if (pk.current = null, !isNaN(kk) && (0, pH.i)(Jk.currencyAmounts, mk.currency)) {
              0 !== kk && (pk.current = {
                currency: mk.currency,
                amountBefore: Jk.currencyAmounts[mk.currency].amount
              });
              const Gk = {
                ...Jk.currencyAmounts
              };
              Gk[mk.currency].amount -= kk, Dk({
                currencyAmounts: Gk
              })
            }
            mk.onBoughtMessage && ak(mk.onBoughtMessage)
          }
        },
        Bk = (kk, mk) => {
          if (null === mk || !kk.shopInfo[mk]) return kk;
          let Gk = kk.redDotInfo;
          return Gk.categoryHasRedDot(mk) && (Gk.updateCategoryRedDot(mk, !1), Gk = Gk.shallowCopy()), {
            ...kk,
            selectedCategoryKey: mk,
            redDotInfo: Gk
          }
        },
        Nk = kk => {
          Ok(), jk((mk => Bk(mk, kk)))
        };
      (0, Uk.h)(UH.l, (() => {
        Ok(), jk((kk => {
          const mk = (0, UH.o)((0, Md.g)(kk.shopInfo), kk.selectedCategoryKey, (mk => (0, UH.i)(kk.shopInfo[mk].items)));
          return mk === kk.selectedCategoryKey ? kk : Bk(kk, mk)
        }))
      })), (0, Uk.h)("showShopFromServer", (kk => {
        let {
          toggle: Gk,
          fk: Qk
        } = kk;
        const hk = 0 !== Object.keys(Ek().shopInfo).length;
        Qk && Nk(Qk), !hk || Gk && mk ? ek.f.closePage(gk.p.SHOP) : ek.f.openPage(gk.p.SHOP)
      })), (0, Uk.h)(pH.k, (kk => {
        Nk(kk), ek.f.openPage(gk.p.SHOP)
      })), (0, Uk.h)("closeShopOnDamaged", (() => {
        mk && ek.f.close()
      })), (0, Uk.h)("overShopInfo", (kk => {
        ak(kk)
      })), (0, Hk.k)("currencyAmounts", (kk => {
        var mk;
        const Gk = pk.current;
        Gk && (null === kk || void 0 === kk || null === (mk = kk[Gk.currency]) || void 0 === mk ? void 0 : mk.amount) === Gk.amountBefore ? Dk({
          currencyAmounts: kk
        }) : (pk.current = null, Dk({
          currencyAmounts: kk,
          awaitingPurchase: !1
        }))
      })), (0, Hk.k)("shopInfo", (kk => {
        mk ? Dk({
          ...wk(kk),
          awaitingPurchase: !1
        }) : Yk(kk)
      })), (0, Qk.useLayoutEffect)((() => {
        mk && (Rk.current = (0, Md.m)(Ek().shopInfo), Ok())
      }), [mk]);
      const Wk = (0, Qk.useRef)({
        playerIds: hk,
        localPlayerId: ck
      });
      (0, Qk.useEffect)((() => {
        Wk.current.playerIds === hk && Wk.current.localPlayerId === ck || (Wk.current = {
          playerIds: hk,
          localPlayerId: ck
        }, mk ? jk((kk => {
          const mk = wk(kk.shopInfo);
          return {
            ...kk,
            ...mk
          }
        })) : Yk(Ek().shopInfo))
      }), [hk, ck]);
      const Vk = Jk.selectedCategoryKey,
        zk = (0, PJ.e)(),
        Ak = (kk, mk) => (0, pH.f)(Jk.currencyAmounts, kk, mk),
        yk = (kk, mk) => {
          var Gk, Qk, hk;
          const ck = fd(Vk, kk),
            xk = Jk.shopInfo[Vk].items[kk],
            Hk = zk ? xk : function(kk) {
              var mk, Gk, Qk, hk, ck;
              const xk = kk.ifHyperRankUnsold;
              if (!xk) return kk;
              return {
                ...kk,
                canBuy: null !== (mk = xk.canBuy) && void 0 !== mk ? mk : kk.canBuy,
                buyButtonText: null !== (Gk = xk.buyButtonText) && void 0 !== Gk ? Gk : kk.buyButtonText,
                customTitle: null !== (Qk = xk.customTitle) && void 0 !== Qk ? Qk : kk.customTitle,
                description: null !== (hk = xk.description) && void 0 !== hk ? hk : kk.description,
                hidden: null !== (ck = xk.hidden) && void 0 !== ck ? ck : kk.hidden
              }
            }(xk);
          if (Hk.hidden) return null;
          const dk = Jk.userInputsPerItem[ck],
            Zk = (0, GH.d)(Hk, dk),
            jk = Ak(Hk, Zk),
            Mk = Hk.enchant,
            nk = Mk ? (0, iG.mb)(null !== (Gk = Hk.customTitle) && void 0 !== Gk ? Gk : kk, {
              colour: iG.cb[Mk.tier]
            }) : null !== (Qk = Hk.customTitle) && void 0 !== Qk ? Qk : kk,
            ek = mk => {
              const Gk = null !== mk && void 0 !== mk ? mk : dk,
                Qk = void 0 !== mk ? (0, GH.d)(Hk, mk) : Zk;
              Ak(Hk, Qk) && null !== Gk && tk(kk, Hk, mk);
              let hk = Jk.redDotInfo;
              hk.itemHasRedDot(Vk, kk) && (hk.updateItemRedDot(Vk, kk, !1), hk = hk.shallowCopy()), Dk({
                redDotInfo: hk
              })
            };
          return Hk.hyperRankOffer && !Hk.userInput ? (0, dG.jsx)(nH.c, {
            title: nk,
            buttonText: Hk.buyButtonText,
            onClick: () => {
              ek()
            }
          }, ck) : (0, dG.jsxs)(eQ.c, {
            level: 3,
            size: "medium",
            interactive: !Hk.userInput && jk,
            className: MQ()("ShopItem", {
              ShopItemNoInput: !Hk.userInput,
              ShopItemNoInputCanBuy: !Hk.userInput && jk,
              ShopItemNoInputSelected: Hk.isSelected,
              ShopItemEnchant: !!Mk
            }),
            "data-pad-focusable": !Hk.userInput || void 0,
            "data-pad-unavailable": !Hk.userInput && !jk || void 0,
            "data-pad-repeat": null !== (hk = (0, UH.d)(Hk)) && void 0 !== hk ? hk : void 0,
            "data-pad-repeat-wait": Jk.awaitingPurchase || void 0,
            onClick: () => {
              if (Mk && Ik.current) {
                if (Lk !== ck) return void ik(ck);
                ik(null)
              }
              Hk.userInput || ek()
            },
            onPointerDown: kk => {
              Mk && (Ik.current = (0, hH.s)(kk))
            },
            onPointerEnter: kk => {
              Mk && !(0, hH.s)(kk) && ik(ck)
            },
            onPointerLeave: kk => {
              Mk && !(0, hH.s)(kk) && ik((kk => kk === ck ? null : kk))
            },
            style: {
              zIndex: Object.keys(Jk.shopInfo[Vk].items).length - mk
            },
            children: [Jk.redDotInfo.itemHasRedDot(Vk, kk) && (0, dG.jsx)(ZH.d, {
              top: "-6px",
              right: "-6px"
            }), Hk.badge && (0, dG.jsx)("div", {
              className: "ShopBadgeContainer",
              children: (0, dG.jsx)("div", {
                className: MQ()("ShopBadgeMain", Hk.badge.type),
                children: (0, dG.jsx)(MH.d, {
                  text: Hk.badge.text
                })
              })
            }), (0, dG.jsx)("div", {
              className: "ShopItemLeft",
              children: Hk.image && (0, dG.jsx)(JH, {
                item: Hk,
                size: {
                  width: 5,
                  height: 4.8
                }
              })
            }), (0, dG.jsxs)("div", {
              className: "ShopItemRight",
              children: [(0, dG.jsxs)("div", {
                className: "ShopItemHeader",
                children: [(0, dG.jsx)("div", {
                  className: "ShopItemHeaderTitle",
                  children: (0, dG.jsx)(MH.d, {
                    text: nk
                  })
                }), (0, dG.jsx)("div", {
                  className: "ShopItemHeaderDescription",
                  children: (0, dG.jsx)(MH.d, {
                    text: Hk.description
                  })
                })]
              }), Hk.userInput && (0, dG.jsxs)("div", {
                className: "ShopItemInputsContainer",
                onClick: kk => {
                  kk.stopPropagation()
                },
                children: [(0, dG.jsx)(cZ, {
                  item: Hk,
                  currInput: dk,
                  updateInput: mk => {
                    ((kk, mk, Gk) => {
                      const Qk = fd(kk, mk),
                        hk = {
                          ...Jk.userInputsPerItem
                        };
                      hk[Qk] = Gk, Dk({
                        userInputsPerItem: hk
                      })
                    })(Vk, kk, mk)
                  },
                  onSubmit: kk => {
                    ek(kk)
                  }
                }), ("dropdown" !== Hk.userInput.type || !Hk.userInput.autoSubmit) && (0, dG.jsx)(GG.d, {
                  className: "ItemCostButton",
                  disabled: !jk && null !== dk,
                  onClick: () => {
                    ek()
                  },
                  children: (0, dG.jsx)(hZ, {
                    item: Hk,
                    cost: Zk,
                    currencyAmounts: Jk.currencyAmounts
                  })
                })]
              })]
            }), !Hk.userInput && (0, dG.jsx)("div", {
              className: "ShopItemNoInputCost",
              children: (0, dG.jsx)(hZ, {
                item: Hk,
                cost: Zk,
                currencyAmounts: Jk.currencyAmounts
              })
            }), Mk && Lk === ck && (0, dG.jsxs)(eQ.c, {
              level: 2,
              surface: "page",
              className: "ShopItemEnchantInfo SmallTextBold",
              children: [(0, dG.jsx)(MH.d, {
                text: nk
              }), (0, dG.jsx)("div", {
                className: "ShopItemEnchantInfoDescription",
                children: (0, dG.jsx)(MH.d, {
                  text: (0, QH.b)("", Mk.enchantments, Mk.enchantmentData)
                })
              })]
            })]
          }, ck)
        },
        Fk = function(kk) {
          for (const mk in kk)
            if (kk[mk].smp) return !0;
          return !1
        }(Jk.shopInfo),
        fk = bH(Jk.shopInfo, Vk),
        rk = function(kk, mk) {
          var Gk;
          return !!mk && !(null === (Gk = kk[mk]) || void 0 === Gk || !Gk.loadout)
        }(Jk.shopInfo, Vk),
        sk = () => {
          (0, lH.c)({
            page: (0, lH.b)(),
            source: "shop"
          })
        },
        km = (0, Md.m)(Jk.shopInfo),
        mm = km && mk,
        Gm = () => {
          var kk;
          return (0, dG.jsxs)(dG.Fragment, {
            children: [(null === (kk = Jk.shopInfo[Vk]) || void 0 === kk ? void 0 : kk.description) && (0, dG.jsx)(eQ.c, {
              level: 2,
              surface: "raised",
              className: "ShopCategoryDescription",
              children: (0, dG.jsx)(MH.d, {
                text: Jk.shopInfo[Vk].description
              })
            }), bk(null === Ck.current, (() => {
              var kk;
              return (0, dG.jsx)("div", {
                className: "ShopItems",
                "data-pad-initial-area": !0,
                children: (0, pH.l)(null === (kk = Jk.shopInfo[Vk]) || void 0 === kk ? void 0 : kk.items).map(((kk, mk) => yk(kk, mk)))
              })
            }))]
          })
        },
        Qm = (0, dG.jsx)("div", {
          className: MQ()("ShopOnBoughtInfo", {
            ShopOnBoughtInfoShow: null !== Jk.onBoughtInfo
          }),
          children: (0, dG.jsx)(MH.d, {
            text: Mk.current
          })
        });
      return (0, dG.jsxs)(kH.e, {
        className: MQ()("Menu ShopBody", {
          ShopBodyBedwars: mm
        }),
        show: mk,
        children: [mm && Jk.shopInfo[Vk] && (0, dG.jsx)(Ad, {
          shopInfo: Jk.shopInfo,
          selectedCategoryKey: Vk,
          selectCategory: Nk,
          buy: tk,
          canAfford: Ak,
          currencyAmounts: Jk.currencyAmounts,
          awaitingPurchase: Jk.awaitingPurchase,
          message: Qm,
          renderCategoryRows: Gm,
          manageLobby: xk ? sk : null
        }), 0 !== Object.keys(Jk.shopInfo).length && !km && (0, dG.jsxs)(dG.Fragment, {
          children: [(0, dG.jsxs)("div", {
            className: "MenuSideBar",
            children: [(0, dG.jsx)(jH.b, {
              items: BJ(Jk.shopInfo).map((kk => {
                var mk;
                return kk === KJ ? {
                  id: kk,
                  title: Gk("loadoutShop:title"),
                  redDot: !1
                } : {
                  id: kk,
                  title: Gk(null !== (mk = Jk.shopInfo[kk].customTitle) && void 0 !== mk ? mk : kk),
                  redDot: Jk.redDotInfo.categoryHasRedDot(kk)
                }
              })),
              link: xk ? {
                faIcon: "users-gear",
                title: Gk("lobbyManageEntry:manageLobby"),
                onClick: sk
              } : void 0,
              selectedItemId: rk ? KJ : Vk,
              onClick: kk => {
                kk !== KJ ? Nk(kk) : rk || Nk(bJ(Jk.shopInfo)[0].categoryKey)
              },
              padStartsOnTab: (0, UH.e)(Vk)
            }), (0, dG.jsx)("div", {
              className: "MenuSideBarFooter",
              children: Jk.currencyAmounts && Object.keys(Jk.currencyAmounts).map((kk => {
                const Gk = Jk.currencyAmounts[kk];
                return Gk.hidden ? null : (0, dG.jsx)(yd, {
                  currency: kk,
                  info: Gk,
                  smaller: Tk,
                  show: mk
                }, kk)
              }))
            })]
          }), (0, dG.jsxs)("div", {
            className: "MenuBody ShopMenuBody",
            "data-pad-tab-panel": !0,
            children: [Fk && (0, dG.jsx)(EJ, {
              show: mk,
              shopInfo: Jk.shopInfo,
              selectedCategoryKey: Vk,
              buy: (kk, mk, Gk) => {
                tk(kk, mk, Gk)
              },
              canAfford: Ak,
              message: Jk.onBoughtInfo
            }), rk && mk && (0, dG.jsxs)(dG.Fragment, {
              children: [Qm, (0, dG.jsx)(Qd, {
                shopInfo: Jk.shopInfo,
                selectedCategoryKey: Vk,
                selectCategory: Nk,
                buy: tk,
                canAfford: Ak,
                currencyAmounts: Jk.currencyAmounts
              })]
            }), null === fk && !rk && (0, dG.jsxs)(dG.Fragment, {
              children: [Qm, (0, dG.jsx)("div", {
                className: "ShopItemsWrapper",
                children: (0, dG.jsx)("div", {
                  className: "ShopItemsInner",
                  children: Gm()
                })
              })]
            })]
          })]
        })]
      })
    }));

    function hZ(kk) {
      let {
        item: mk,
        cost: Gk,
        currencyAmounts: Qk
      } = kk;
      const hk = !isNaN(Gk) && 0 !== Gk && (0, pH.i)(Qk, mk.currency);
      let ck = null;
      return mk.buyButtonText ? ck = mk.buyButtonText : hk ? (ck = Gk, mk.sell && (ck = -1 * Gk), ck = ck.toString()) : 0 === Gk ? ck = "Free" : mk.isRewardedAd && (ck = "Watch ad"), (0, lk.F)(ck) || " " === ck ? null : (0, dG.jsxs)("div", {
        className: "BuyItemCostAndIcon",
        children: [hk && (0, dG.jsx)("div", {
          style: {
            color: Qk[mk.currency].iconColour
          },
          className: "BuyItemIcon",
          children: (0, dG.jsx)(fJ, {
            iconName: Qk[mk.currency].icon
          })
        }), (0, dG.jsx)("div", {
          className: "BuyItemCost",
          children: (0, dG.jsx)(MH.d, {
            text: ck
          })
        })]
      })
    }

    function cZ(kk) {
      let {
        item: mk,
        currInput: Gk,
        updateInput: hk,
        onSubmit: ck
      } = kk;
      const {
        t: xk
      } = (0, dk.F)(), Hk = (0, Qk.useRef)(null);
      if ((0, Qk.useEffect)((() => {
          const kk = Hk.current;
          kk && kk.value !== Gk && document.activeElement !== kk && (kk.value = null !== Gk && void 0 !== Gk ? Gk : "")
        }), [Gk]), !mk.userInput) return null;
      let Zk = mk.userInput;
      if (Jk.featureFlags.sanitizeShopInput && "text" === mk.userInput.type && (Zk = {
          type: "number",
          placeholderText: "Numbers Only"
        }), "text" === Zk.type || "number" === Zk.type) {
        var jk, Mk;
        console.assert(void 0 !== Gk, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(mk)}`);
        const kk = "text" === Zk.type && Zk.wordCharsOnly;
        return (0, dG.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputTextWrapper",
          children: (0, dG.jsx)(cG.d, {
            className: "ShopItemUserInputText",
            placeholderText: xk(Zk.placeholderText),
            defaultValue: Gk,
            domRef: Hk,
            onValueChange: (mk, Gk) => {
              !0 === kk && (mk = (0, nm.P)(mk)), Hk.current.value = mk, hk(mk)
            },
            onEnter: ck,
            type: Zk.type
          }, (null !== (jk = Zk.initialValue) && void 0 !== jk ? jk : "") + (null !== (Mk = Zk.placeholderText) && void 0 !== Mk ? Mk : ""))
        })
      }
      if ("dropdown" === Zk.type) {
        console.assert(void 0 !== Gk, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(mk)}`);
        const kk = Zk.autoSubmit;
        return (0, dG.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputDropdown",
          children: (0, dG.jsx)(ch.b, {
            revealOnOpen: !0,
            options: Zk.dropdownOptions.map((kk => (0, GH.e)(kk))),
            value: Gk,
            onChange: mk => {
              let {
                value: Gk
              } = mk;
              hk(Gk), kk && ck(Gk)
            }
          })
        })
      }
      return "player" === Zk.type ? (0, dG.jsx)(xZ, {
        userInput: Zk,
        currInput: Gk,
        updateInput: hk
      }) : "color" === Zk.type ? (0, dG.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputColor",
        children: (0, dG.jsx)("input", {
          type: "color",
          value: Gk,
          onChange: kk => {
            hk(kk.target.value)
          }
        })
      }) : null
    }

    function xZ(kk) {
      let {
        userInput: mk,
        currInput: Gk,
        updateInput: Qk
      } = kk;
      const hk = (0, Hh.l)("players"),
        ck = (0, Hh.l)("hiddenPlayerNames"),
        xk = (0, GH.f)(hk.ids, hk.localId, mk);
      return (0, dG.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputDropdown",
        children: (0, dG.jsx)(ch.b, {
          revealOnOpen: !0,
          options: xk.map((kk => {
            const {
              name: mk
            } = hk.byId[kk];
            return {
              value: kk,
              label: null === mk ? "" : (0, eH.f)(mk, ck)
            }
          })),
          value: Gk,
          onChange: kk => {
            let {
              value: mk
            } = kk;
            Qk(mk)
          }
        })
      })
    }

    function HZ(kk) {
      let {
        ids: mk
      } = kk;
      return mk
    }

    function JZ(kk) {
      let {
        localId: mk
      } = kk;
      return mk
    }
    var dZ = Gk(39175),
      ZZ = Gk(38949);
    const jZ = (0, Qk.lazy)((() => Promise.resolve().then((() => Gk(7222))).then((kk => kk.inGameUiLoaded().then((() => ({
        default: kk.Lobbyleaderboard
      }))))))),
      MZ = (0, Qk.lazy)((() => Gk.e(325).then((() => Gk(44569))).then((kk => ({
        default: kk.LobbyManageView
      })))));

    function nZ(kk) {
      let {
        show: mk
      } = kk;
      return mk ? (0, dG.jsx)(eZ, {}) : null
    }

    function eZ() {
      const {
        t: kk
      } = (0, dk.F)(), mk = (0, gH.b)(), Gk = (0, Hk.n)("lobbyTeamColumns"), [hk, ck] = (0, Qk.useState)(Gk ? "teams" : "lobby"), xk = [{
        value: "lobby",
        icon: "trophy",
        label: kk(Gk ? "lobbyManage:allStats" : "general:lobby")
      }];
      return Gk && xk.unshift({
        value: "teams",
        icon: "user-group",
        label: kk("lobbyManage:teams")
      }), (0, dG.jsxs)(Qk.Suspense, {
        fallback: (0, dG.jsx)("div", {
          className: "LobbyLeaderboardLoading",
          children: (0, dG.jsx)(hG.b, {})
        }),
        children: [mk && (0, dG.jsx)(MZ, {
          leaderboard: (0, dG.jsx)(jZ, {})
        }), !mk && (0, dG.jsxs)(mG.d, {
          bleed: !0,
          children: [(0, dG.jsx)(ZZ.e, {
            tabs: xk,
            value: hk,
            ariaLabel: kk("general:lobby"),
            onChange: ck
          }), (0, dG.jsxs)("div", {
            className: "LobbyLeaderboardPage",
            "data-pad-tab-panel": !0,
            children: [(0, dG.jsx)(dZ.c, {}), (0, dG.jsx)(jZ, {
              fillsPage: !0,
              teamColumns: "teams" === hk ? Gk : null
            })]
          })]
        })]
      })
    }
    var XZ = Gk(1542),
      UZ = Gk(4466);
    const gZ = (0, UZ.e)() ? {
      Label: (0, Qk.lazy)((() => Promise.all([Gk.e(314), Gk.e(308), Gk.e(312), Gk.e(316), Gk.e(349), Gk.e(350)]).then((() => Gk(44547))).then((kk => ({
        default: kk.AchievementsTabLabel
      }))))),
      Shown: (0, Qk.lazy)((() => Promise.all([Gk.e(314), Gk.e(308), Gk.e(312), Gk.e(316), Gk.e(349), Gk.e(350)]).then((() => Gk(44547))).then((kk => ({
        default: kk.AchievementsTabShown
      })))))
    } : null;
    const lZ = gZ && {
      Label: function(kk) {
        let {
          nameClassName: mk,
          short: Gk
        } = kk;
        const {
          Label: hk
        } = gZ;
        return (0, dG.jsx)(Qk.Suspense, {
          fallback: null,
          children: (0, dG.jsx)(hk, {
            nameClassName: mk,
            short: Gk
          })
        })
      },
      Shown: function(kk) {
        let {
          children: mk
        } = kk;
        const {
          Shown: Gk
        } = gZ;
        return (0, dG.jsx)(Qk.Suspense, {
          fallback: mk,
          children: (0, dG.jsx)(Gk, {
            children: mk
          })
        })
      }
    };
    var pZ = Gk(6105),
      qZ = Gk(38960),
      CZ = Gk(722),
      oZ = Gk(4506),
      RZ = Gk(4493),
      PZ = Gk(5712),
      LZ = Gk(4191),
      iZ = Gk(7187),
      IZ = Gk(1118),
      TZ = Gk(39184);
    const vZ = {
      radius: 50,
      min: 36,
      max: 70
    };

    function SZ() {
      const {
        userContext: kk
      } = (0, ck.b)(), mk = (0, Qk.useRef)(null), Gk = (0, PZ.i)("pauseMenu"), hk = (0, IZ.h)("(max-aspect-ratio: 2/3)"), [xk, Hk] = (0, Qk.useState)(!1), Jk = (0, iZ.b)(), dk = (0, Qk.useMemo)((() => {
        var mk;
        return {
          name: kk === Hm.NULL_USER_CONTEXT ? "" : kk.getPlayerName(),
          ranks: kk.getPlayerRanks(),
          nameColour: null !== (mk = kk.getPlayerCosmetics().nameColour) && void 0 !== mk ? mk : CZ.c
        }
      }), [kk]), Zk = kk.getPlayerCosmetics(), jk = JSON.stringify(Zk);
      (0, Qk.useEffect)((() => {
        var kk;
        null !== (kk = mk.current) && void 0 !== kk && kk.isReady() && mk.current.setAllCosmetics(Zk)
      }), [jk]);
      const Mk = (0, dG.jsx)("div", {
        className: "PauseMenuCharacterFallback",
        children: (0, dG.jsx)(LZ.c, {
          cosmetics: Zk
        })
      });
      if (Gk || xk) return (0, dG.jsx)("div", {
        className: "PauseMenuCharacter",
        children: Mk
      });
      const nk = hk ? void 0 : vZ;
      return Jk ? (0, dG.jsx)("div", {
        className: "PauseMenuCharacter",
        children: (0, dG.jsx)(RZ.b, {
          ref: mk,
          owner: "pauseMenu",
          nametag: dk,
          zoom: nk,
          loadingOutfit: Zk,
          still: !(0, TZ.x)(Zk),
          onReady: () => {
            mk.current.setAllCosmetics(Zk)
          },
          onSetupFailed: () => {
            Hk(!0)
          }
        })
      }) : (0, dG.jsx)("div", {
        className: "PauseMenuCharacter",
        children: (0, dG.jsx)(Bx.e, {
          zoom: nk,
          outfit: (0, oZ.v)(Zk, void 0)
        })
      })
    }
    var uZ = Gk(1320),
      DZ = Gk(4002),
      aZ = Gk(1335);

    function wZ() {
      const {
        t: kk
      } = (0, dk.F)();
      return (0, pk.isDiscordClient)() ? (0, dG.jsx)(GG.S, {
        onClick: () => {
          (0, tQ.v)()
        },
        children: (0, dG.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, dG.jsx)(QG.c, {
            name: "right-from-bracket"
          }), kk("settingsMenu:exitGame")]
        })
      }) : null
    }

    function EZ() {
      const {
        t: kk
      } = (0, dk.F)(), {
        userContext: mk,
        isUserContextUpdating: Gk
      } = (0, ck.b)(), Qk = (0, oG.f)({
        enabled: !Gk && !mk.isLoggedIn()
      });
      return null === Qk || 0 === Qk.length ? null : (0, dG.jsx)(GG.d, {
        padKey: "pauseMenu-login",
        touchPressOn: "pointerup",
        onClick: () => {
          ek.f.openAccountSettings()
        },
        children: (0, dG.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, dG.jsx)(QG.c, {
            name: "triangle-exclamation"
          }), kk("auth:login")]
        })
      })
    }

    function YZ() {
      const {
        t: kk
      } = (0, dk.F)(), {
        userContext: mk,
        isUserContextUpdating: Gk
      } = (0, ck.b)();
      if ((0, CG.i)(), Gk) return null;
      const {
        onPointerDownCapture: Qk,
        onClick: hk
      } = (0, CG.d)(mk, {
        holdsPress: !1
      });
      return (0, dG.jsx)(GG.d, {
        padKey: "pauseMenu-profile",
        onPointerDown: Qk,
        touchPressOn: "pointerup",
        onClick: hk,
        children: (0, dG.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, dG.jsx)(QG.c, {
            name: "user"
          }), (0, dG.jsx)("span", {
            className: "PauseMenuIconName",
            children: kk("general:profile")
          })]
        })
      })
    }

    function OZ() {
      const {
        userContext: kk
      } = (0, ck.b)(), mk = kk.getPlayerCosmetics().profileEffect, Gk = mk ? DZ.g[mk] : void 0;
      return (0, dG.jsxs)("div", {
        className: "PauseMenuHubBackdrop",
        "aria-hidden": "true",
        children: [Gk && (0, dG.jsx)(Gk, {
          simple: !0
        }), (0, aZ.d)().motion && (0, dG.jsx)(uZ.e, {
          className: "PauseMenuHubSnowfall"
        })]
      })
    }
    var KZ = Gk(4299),
      bZ = Gk(39193);

    function tZ(kk) {
      let {
        canInvite: mk
      } = kk;
      const {
        t: Gk
      } = (0, dk.F)(), {
        shownLobbyName: Qk
      } = (0, Hh.l)("connectedGame"), hk = (0, bZ.c)();
      return (0, dG.jsxs)("div", {
        className: "PauseMenuHeaderRow",
        children: [(0, dG.jsx)(BZ, {
          gameTitle: hk,
          lobbyName: Qk
        }), mk && (0, dG.jsxs)(GG.ab, {
          className: "PauseMenuHeaderInvite",
          showPress: !0,
          touchPressOn: "pointerup",
          padKey: "pauseMenu-invite",
          onClick: KZ.h,
          children: [(0, dG.jsx)(QG.c, {
            name: "user-plus"
          }), Gk("general:invite")]
        })]
      })
    }

    function BZ(kk) {
      let {
        gameTitle: mk,
        lobbyName: Gk
      } = kk;
      const hk = (0, Qk.useRef)(null),
        [ck, xk] = (0, Qk.useState)("closed"),
        [Hk, Jk] = (0, Qk.useState)(!1);
      (0, Qk.useLayoutEffect)((() => {
        const kk = hk.current,
          mk = new ResizeObserver((() => {
            const mk = Array.from(kk.children).some((kk => kk.scrollWidth > kk.clientWidth));
            Jk(mk), mk || xk("closed")
          }));
        return mk.observe(kk), () => {
          mk.disconnect()
        }
      }), [mk, Gk]);
      const dk = "closed" !== ck && Hk;
      return (0, dG.jsxs)("div", {
        className: MQ()("PauseMenuGameNames", {
          Expandable: Hk
        }),
        ...Hk ? (0, GG.pb)() : {},
        "aria-expanded": Hk ? "open" === ck : void 0,
        onClick: Hk ? () => {
          xk("open" === ck ? "closing" : "open")
        } : void 0,
        children: [(0, dG.jsxs)("div", {
          ref: hk,
          className: "PauseMenuHeaderSubtitle",
          "aria-hidden": "open" === ck || void 0,
          children: [(0, dG.jsxs)("div", {
            className: "PauseMenuHeaderGame",
            children: [null === mk && (0, dG.jsx)(hG.b, {}), mk]
          }), Gk && (0, dG.jsxs)(dG.Fragment, {
            children: [(0, dG.jsx)("div", {
              className: "PauseMenuHeaderSpacer"
            }), (0, dG.jsx)("div", {
              className: "PauseMenuHeaderLobby",
              children: Gk
            })]
          })]
        }), dk && (0, dG.jsxs)("div", {
          className: MQ()("PauseMenuGameNamesFull", {
            Closing: "closing" === ck
          }),
          onAnimationEnd: () => {
            "closing" === ck && xk("closed")
          },
          children: [(0, dG.jsxs)("div", {
            children: [null === mk && (0, dG.jsx)(hG.b, {}), mk]
          }), Gk && (0, dG.jsx)("div", {
            className: "PauseMenuGameNamesFullLobby",
            children: Gk
          })]
        })]
      })
    }

    function NZ() {
      return (0, dG.jsx)("span", {
        className: "NewBadge",
        children: "NEW"
      })
    }

    function WZ() {
      const kk = (0, sG.K)(),
        {
          view: mk
        } = (0, Rh.A)();
      return {
        shown: (0, Rh.s)(mk),
        badge: null !== kk && void 0 !== kk ? kk : "ready" === (null === mk || void 0 === mk ? void 0 : mk.kind) ? "dot" : null
      }
    }

    function VZ(kk) {
      let {
        badge: mk
      } = kk;
      return (0, dG.jsxs)(dG.Fragment, {
        children: ["new" === mk && (0, dG.jsx)(NZ, {}), "dot" === mk && (0, dG.jsx)("span", {
          className: "StoreMenuDot"
        })]
      })
    }
    var zZ = Gk(4232),
      AZ = Gk(4313),
      yZ = Gk(4513),
      FZ = Gk(7614);

    function fZ(kk) {
      let {
        icon: mk,
        name: Gk,
        shortName: Qk = Gk,
        padKey: hk,
        className: ck,
        analyticsClick: xk,
        onClick: Hk,
        badges: Jk,
        children: dk
      } = kk;
      return (0, dG.jsx)(GG.ab, {
        className: MQ()("PauseMenuIconButton", ck),
        title: Gk,
        analyticsClick: xk,
        showPress: !0,
        touchPressOn: "pointerup",
        padKey: hk,
        onClick: Hk,
        children: (0, dG.jsxs)("span", {
          className: "PauseMenuIconFace",
          children: [(0, dG.jsx)(QG.c, {
            name: mk
          }), Qk && (0, dG.jsx)("span", {
            className: "PauseMenuIconName",
            children: (0, dG.jsx)("span", {
              children: Qk
            })
          }), dk, Jk && (0, dG.jsx)("span", {
            className: "PauseMenuIconBadges",
            children: Jk
          })]
        })
      })
    }

    function rZ(kk) {
      let {
        labelled: mk,
        open: Gk,
        children: hk
      } = kk;
      const ck = (0, Qk.useRef)(null);
      return (0, Qk.useLayoutEffect)((() => {
        if (mk || !Gk) return;
        const kk = ck.current;
        let Qk = 1;
        const hk = new ResizeObserver((() => {
            const mk = kk.querySelectorAll(".PauseMenuIconButton");
            if (0 === mk.length || 0 === kk.clientWidth) return;
            const Gk = getComputedStyle(mk[0]),
              hk = parseFloat(Gk.fontSize),
              ck = parseFloat(Gk.paddingLeft) + parseFloat(Gk.paddingRight),
              xk = parseFloat(getComputedStyle(mk[0].querySelector(".PauseMenuIconFace")).columnGap),
              Hk = [];
            for (const kk of mk) {
              const mk = kk.querySelector(".PauseMenuIconName");
              if (!mk) continue;
              const Gk = kk.querySelector(".PauseMenuIconFace").firstElementChild.getBoundingClientRect().width;
              Hk.push({
                box: mk,
                width: mk.firstElementChild.getBoundingClientRect().width / Qk,
                room: kk.clientWidth - ck - Gk - xk - 1
              })
            }
            let Jk = Math.max(Math.min(1, FZ.c.minText / hk), Math.min(1, ...Hk.map((kk => kk.room / kk.width))));
            const dk = (0, yZ.c)() ? 1 : 4 / 3,
              Zk = Hk.every((kk => kk.room / kk.width * dk >= Jk));
            kk.dataset.iconWords = Zk ? "shown" : "none", Zk || (Jk = 1), Math.abs(Jk - Qk) > .001 && (Qk = Jk, kk.style.setProperty("--pauseMenuIconWordScale", String(Qk)));
            for (const kk of Hk) {
              const mk = kk.width * Qk - kk.room,
                Gk = Zk && mk > .5;
              kk.box.toggleAttribute("data-scrolls", Gk), Gk && kk.box.style.setProperty("--pauseMenuIconWordShift", `${mk}px`)
            }
          })),
          xk = () => {
            hk.disconnect(), hk.observe(kk);
            for (const mk of kk.querySelectorAll(".PauseMenuIconFace > :first-child")) hk.observe(mk)
          };
        xk();
        const Hk = new MutationObserver(xk);
        return Hk.observe(kk, {
          childList: !0,
          characterData: !0,
          subtree: !0
        }), document.fonts.addEventListener("loadingdone", xk), () => {
          hk.disconnect(), Hk.disconnect(), document.fonts.removeEventListener("loadingdone", xk), delete kk.dataset.iconWords, kk.style.removeProperty("--pauseMenuIconWordScale")
        }
      }), [mk, Gk]), (0, dG.jsx)("div", {
        ref: ck,
        className: MQ()("PauseMenuIconRow", {
          PauseMenuIconRowLabelled: mk
        }),
        children: hk
      })
    }

    function sZ(kk) {
      let {
        action: mk
      } = kk;
      const {
        isTouchScreen: Gk
      } = (0, nk.o)(["isTouchScreen"]), Qk = (0, Pk.s)();
      return Gk && !Qk ? null : (0, dG.jsx)(Wc.c, {
        className: "PauseMenuKey",
        noaAction: mk,
        padHidesKey: !0
      })
    }

    function kj(kk) {
      let {
        page: mk,
        icon: Gk,
        Button: Qk = GG.d,
        className: hk,
        title: ck,
        analyticsClick: xk,
        padDefaultFocus: Hk,
        children: Jk
      } = kk;
      return (0, dG.jsx)(Qk, {
        className: hk,
        title: ck,
        analyticsClick: xk,
        padDefaultFocus: Hk,
        padKey: `pauseMenu-${mk}`,
        touchPressOn: "pointerup",
        onClick: () => {
          ek.f.openPage(mk)
        },
        children: (0, dG.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, dG.jsx)(QG.c, {
            name: Gk
          }), Jk]
        })
      })
    }

    function mj(kk) {
      let {
        page: mk,
        labelled: Gk = !1,
        ...Qk
      } = kk;
      return Gk ? (0, dG.jsxs)(kj, {
        page: mk,
        icon: Qk.icon,
        className: Qk.className,
        title: Qk.name,
        analyticsClick: Qk.analyticsClick,
        children: [Qk.name && (0, dG.jsx)("span", {
          className: "PauseMenuIconName",
          children: Qk.name
        }), Qk.children, Qk.badges]
      }) : (0, dG.jsx)(fZ, {
        ...Qk,
        padKey: `pauseMenu-${mk}`,
        onClick: () => {
          ek.f.openPage(mk)
        }
      })
    }

    function Gj() {
      const {
        t: kk
      } = (0, dk.F)(), mk = WZ();
      return mk.shown ? (0, dG.jsxs)(kj, {
        page: gk.p.COSMETIC_SHOP,
        icon: "store",
        Button: GG.I,
        children: [kk("store:title"), (0, dG.jsx)(VZ, {
          badge: mk.badge
        })]
      }) : null
    }

    function Qj(kk) {
      let {
        inGame: mk
      } = kk;
      const {
        t: Gk
      } = (0, dk.F)();
      return (0, Ax.j)() ? (0, dG.jsx)(mj, {
        page: gk.p.SEASON_PASS,
        icon: "ticket-perforated",
        name: Gk("seasonPass:title"),
        shortName: Gk("seasonPass:titleShort"),
        className: MQ()({
          PauseMenuChristmasButton: !mk && (0, aZ.d)().theme
        }),
        labelled: !mk
      }) : null
    }

    function hj() {
      const kk = (0, zZ.l)().length > 0;
      return (0, dG.jsx)(tZ, {
        canInvite: kk
      })
    }

    function cj(kk) {
      let {
        inGame: mk,
        keyBadge: Gk
      } = kk;
      const {
        t: Qk
      } = (0, dk.F)(), hk = !!(0, Hk.n)("canCustomiseChar");
      return mk && !hk ? null : (0, dG.jsxs)(kj, {
        page: gk.p.CUSTOMISATION,
        icon: "shirt",
        children: [Qk("general:customize"), Gk && (0, dG.jsx)(sZ, {
          action: "OpenCharacterCustomization"
        })]
      })
    }

    function xj() {
      const {
        t: kk
      } = (0, dk.F)();
      return (0, AZ.d)() ? (0, dG.jsx)(fZ, {
        icon: zZ.g.icon,
        name: kk("general:lobby"),
        padKey: `pauseMenu-${gk.p.LOBBY_LEADERBOARD}`,
        onClick: zZ.g.open
      }) : null
    }

    function Hj() {
      const {
        t: kk
      } = (0, dk.F)(), mk = (0, zZ.o)();
      return null === mk ? null : (0, dG.jsx)(fZ, {
        icon: zZ.i.icon,
        name: kk("general:tasksAndLeaderboards"),
        shortName: kk("tasks" === mk ? "general:tasks" : "general:leaderboardShort"),
        padKey: "pauseMenu-tasks",
        onClick: zZ.i.open
      })
    }

    function Jj() {
      const {
        t: kk
      } = (0, dk.F)(), mk = (0, zZ.k)();
      return mk ? (0, dG.jsx)(fZ, {
        icon: mk.icon,
        name: kk("general:codeEditor"),
        padKey: "pauseMenu-codeEditor",
        onClick: mk.open
      }) : null
    }
    var dj = Gk(4555),
      Zj = Gk(39201);

    function jj(kk) {
      let {
        show: mk,
        open: Gk
      } = kk;
      const {
        t: Qk
      } = (0, dk.F)(), {
        gameState: hk
      } = (0, nk.o)(["gameState"]), ck = "inGame" === hk, xk = lZ && (0, dG.jsx)(mj, {
        page: gk.A,
        icon: "trophy",
        labelled: !ck,
        children: (0, dG.jsx)(lZ.Label, {
          nameClassName: "PauseMenuIconName",
          short: ck
        })
      }), Hk = Gk && xk && lZ && (0, dG.jsx)(lZ.Shown, {
        children: xk
      });
      return (0, dG.jsxs)("div", {
        className: MQ()("PauseMenuScroll", {
          PauseMenuHub: !ck
        }),
        style: mk ? void 0 : {
          display: "none"
        },
        children: [!ck && (0, dG.jsx)(OZ, {}), (0, dG.jsxs)("div", {
          className: "PauseMenu",
          children: [(0, dG.jsxs)("div", {
            className: "PauseMenuMain",
            children: [(0, dG.jsxs)("div", {
              className: "PauseMenuHeader",
              children: [(0, dG.jsxs)("div", {
                className: "PauseMenuHeaderLogo",
                children: [(0, dG.jsx)(hG.b, {
                  showFace: !0,
                  loading: !1
                }), "bloxd.io"]
              }), ck && Gk && (0, dG.jsx)(hj, {})]
            }), ck && (0, dG.jsx)(GG.k, {
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              onClick: () => {
                ek.f.close(), (0, XZ.y)(XZ.d), bh.l.Ij(pZ.e)
              },
              children: (0, dG.jsxs)("span", {
                className: "PauseMenuButtonLabel",
                children: [(0, dG.jsx)(QG.c, {
                  name: "play"
                }), Qk("general:resume")]
              })
            }), Gk && (0, dG.jsx)(Gj, {}), (0, dG.jsxs)(kj, {
              page: gk.p.SETTINGS,
              icon: "gear",
              className: "PauseMenuSettings",
              padDefaultFocus: !ck,
              children: [Qk("general:settings"), Gk && (0, dG.jsx)(sZ, {
                action: "OpenSettingsPage"
              })]
            }), ck && (0, dG.jsx)(qZ.b, {
              className: "PauseMenuLeave",
              labelClassName: "PauseMenuButtonLabel"
            }), !ck && (0, dG.jsx)(EZ, {}), !ck && (0, dG.jsx)(wZ, {}), (0, dG.jsxs)(rZ, {
              labelled: !ck,
              open: Gk,
              children: [!ck && Hk, ck && Jk.featureFlags.useSocialFeatures && (0, dG.jsx)(mj, {
                page: gk.p.SOCIAL,
                icon: "user-group",
                name: Qk("socialBar:social"),
                analyticsClick: {
                  id: "social.open_menu",
                  value: "menu_tab"
                },
                badges: Gk && (0, dG.jsx)(dj.d, {})
              }), Gk && (0, dG.jsx)(Qj, {
                inGame: ck
              }), ck && Hk, !ck && (0, dG.jsx)(YZ, {}), (0, dG.jsx)(xj, {}), ck && (0, dG.jsx)(Hj, {}), ck && (0, dG.jsx)(Jj, {})]
            })]
          }), (0, dG.jsxs)("div", {
            className: "PauseMenuPlayer",
            children: [mk && (0, dG.jsx)(SZ, {}), (0, dG.jsx)(cj, {
              inGame: ck,
              keyBadge: Gk
            })]
          })]
        })]
      })
    }
    const Mj = (0, Qk.memo)((function(kk) {
      let {
        open: mk,
        show: Gk
      } = kk;
      return (0, Zj.b)(mk, {
        idleOnly: !0
      }) ? (0, dG.jsx)(jj, {
        show: Gk,
        open: mk
      }) : null
    }));
    Gk(4686);
    var nj = Gk(5009),
      ej = Gk(2019),
      Xj = Gk(4143),
      Uj = Gk(4719),
      gj = Gk(1919),
      lj = Gk(4893),
      pj = Gk(4726),
      qj = Gk(5072),
      Cj = Gk(3317),
      oj = Gk(5321),
      Rj = Gk(3310),
      Pj = Gk(3117),
      Lj = Gk(7229),
      ij = Gk(4747);
    const Ij = ["pointerdown", "pointermove", "keydown", "wheel", "touchstart", "scroll", "blur", "focus"];

    function Tj(kk, mk) {
      const [hk] = (0, Qk.useState)(Pj.l), [ck, xk] = (0, Qk.useState)(!1);
      hk && mk && !ck && xk(!0),
        function(kk) {
          const mk = (0, Pk.s)(),
            hk = kk && !mk;
          (0, Qk.useEffect)((() => {
            if (!hk) return;
            let kk = null,
              mk = null,
              Qk = null;
            const ck = () => !document.hasFocus() || document.activeElement instanceof HTMLIFrameElement || (0, ij.getBillingClient)().purchaseUnderWay,
              xk = () => {
                var Gk;
                null === (Gk = Qk) || void 0 === Gk || Gk(), Qk = null, null !== kk && (clearTimeout(kk), kk = null), null !== mk && (clearTimeout(mk), mk = null)
              },
              Hk = () => {
                (0, Lj.j)(!1), (0, Lj.i)(!1), xk(), kk = setTimeout((() => {
                  kk = null, Qk = (0, GZ.h)((() => {
                    Qk = null, ck() ? Hk() : ((0, Lj.j)(!0), mk = setTimeout((() => {
                      mk = null, Qk = (0, GZ.h)((() => {
                        Qk = null, ck() ? Hk() : (0, Lj.i)(!0)
                      }))
                    }), 3e3), Promise.resolve().then((() => Gk(7222))).then((kk => {
                      kk.startBackgroundGameSetup()
                    }), (kk => {
                      console.warn("Background game setup: its chunk failed to load", kk)
                    })))
                  }))
                }), 2e3)
              };
            for (const Gk of Ij) window.addEventListener(Gk, Hk, {
              capture: !0,
              passive: !0
            });
            return Hk(), () => {
              for (const kk of Ij) window.removeEventListener(kk, Hk, {
                capture: !0
              });
              xk(), (0, Lj.j)(!1), (0, Lj.i)(!1)
            }
          }), [hk])
        }(hk && ck && kk)
    }
    var vj = Gk(3240),
      Sj = Gk(5285),
      uj = Gk(5294),
      Dj = Gk(5310),
      aj = Gk(5318);

    function wj(kk) {
      let {
        giftRecipient: mk,
        selfName: Gk,
        inputRef: Qk,
        pickerRef: hk
      } = kk;
      const {
        t: ck
      } = (0, dk.F)(), xk = (0, aj.i)(), {
        suggestions: Hk,
        loaded: Jk
      } = (0, aj.k)({
        selfName: Gk,
        max: xk ? void 0 : 0
      }), {
        query: Zk,
        via: jk,
        recipient: Mk,
        recipientCosmetics: nk
      } = mk, ek = Zk.trim().toLowerCase(), Xk = "search" !== jk && ek ? Hk.find((kk => kk.name.toLowerCase() === ek)) : void 0, Uk = "" !== ek && !Xk, {
        showPicker: gk,
        showChooseFriendLink: lk,
        typeNameInstead: pk,
        chooseFriendInstead: qk
      } = (0, aj.e)({
        pickerOn: xk,
        suggestions: Hk,
        loaded: Jk,
        typedName: Uk,
        friendChosen: void 0 !== Xk,
        inputRef: Qk
      }), Ck = (0, dG.jsx)(uj.b, {
        className: "CosmeticShopGiftRecipientInput",
        placeholderText: ck("socialBar:enterPlayerName"),
        giftRecipient: mk,
        inputRef: Qk,
        text: Zk
      });
      return xk ? gk ? (0, dG.jsx)(Dj.f, {
        className: "CosmeticShopGiftPicker",
        handleRef: hk,
        suggestions: Hk,
        loaded: Jk,
        chosenName: null !== (Rk = null === Xk || void 0 === Xk ? void 0 : Xk.name) && void 0 !== Rk ? Rk : null,
        chosenCosmetics: Xk ? nk : null,
        pending: void 0 !== Xk && "pending" === Mk.status,
        onChoose: kk => {
          "gift" !== (0, Cj.p)(Zk) && (0, Ek.reportAnalyticsClick)({
            id: "store.mode",
            value: "gift"
          }), mk.choose(kk.name, kk.kind)
        },
        onTypeNameInstead: pk
      }) : (0, dG.jsxs)("div", {
        className: "CosmeticShopGiftNameColumn",
        children: [Ck, lk && (0, dG.jsx)(Dj.c, {
          onClick: () => {
            qk(), Uk && mk.clear()
          }
        })]
      }) : Ck;
      var Rk
    }
    var Ej = Gk(5252),
      Yj = Gk(5012),
      Oj = Gk(2031),
      Kj = Gk(6538),
      bj = Gk(6066),
      tj = Gk(5700);

    function Bj(kk) {
      let {
        wearer: mk
      } = kk;
      return (0, dG.jsx)(tj.b, {
        className: "HyperRankShowcase",
        wearer: mk,
        active: !0,
        glow: !1,
        turnable: !0
      })
    }
    var Nj = Gk(5230),
      Wj = Gk(3252);
    const Vj = Gk.p + "static/media/superRankPreviewPoster.e64783181b692cc31e08.webp";

    function zj() {
      (0, Wj.i)(Vj, {
        lowPriority: !1
      })
    }

    function Aj() {
      const {
        t: kk
      } = (0, dk.F)(), [mk, Gk] = (0, Qk.useState)("starting"), hk = (0, Qk.useRef)(null), ck = (0, BQ.b)(), xk = (0, Qk.useRef)(null), Hk = (0, Qk.useCallback)((() => {
        const kk = hk.current;
        null !== kk.error && kk.load();
        const mk = kk.play();
        xk.current = mk, mk.catch((kk => {
          (0, Kj.c)("Failed to play Super Rank video", kk), ck.current && xk.current === mk && Gk("failed")
        }))
      }), [ck]);
      return (0, Qk.useEffect)((() => {
        const kk = hk.current;
        let mk;

        function Gk() {
          clearTimeout(mk), mk = setTimeout(Hk, 3e3)
        }
        return Hk(), kk.addEventListener("ended", Gk), () => {
          clearTimeout(mk), kk.removeEventListener("ended", Gk)
        }
      }), [Hk]), (0, dG.jsxs)("div", {
        className: "StoreSuperRankVideo",
        children: [(0, dG.jsx)("video", {
          ref: hk,
          src: `${xm.clientSideServerUrls.staticUrl}/videos/SuperRankPreview.mp4`,
          poster: Vj,
          muted: !0,
          playsInline: !0,
          controls: "playing" === mk,
          onPlaying: () => {
            Gk("playing")
          },
          onError: () => {
            Gk("failed")
          }
        }), ("failed" === mk || "loading" === mk) && (0, dG.jsx)("div", {
          className: "StoreSuperRankPlay",
          children: (0, dG.jsx)(GG.d, {
            ariaLabel: kk("general:play"),
            loading: "loading" === mk,
            onClick: () => {
              Gk("loading"), Hk()
            },
            touchPressOn: "pointerup",
            children: (0, dG.jsx)(QG.c, {
              name: "play"
            })
          })
        })]
      })
    }

    function yj(kk) {
      let {
        tierId: mk,
        wearer: Gk,
        onBack: Qk,
        cta: hk,
        recipient: ck,
        afterCta: xk
      } = kk;
      const {
        t: Hk
      } = (0, dk.F)(), Jk = "hyper" === (0, TG.o)(mk).look;
      return (0, dG.jsxs)("div", {
        className: MQ()("StoreSuperRankDetail", {
          StoreHyperRankDetail: Jk
        }),
        children: [(0, dG.jsxs)("div", {
          className: "StoreDetailHeader",
          children: [(0, dG.jsx)(GG.b, {
            className: "StoreDetailBackButton",
            onClick: Qk,
            padBack: !0,
            showPress: !0,
            children: Hk("general:back")
          }), (0, dG.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, dG.jsx)(TG.e, {
              tierId: mk
            })
          }), ck]
        }), (0, dG.jsxs)("div", {
          className: "StoreSuperRankDetailBody",
          children: [Jk && (0, dG.jsx)(Bj, {
            wearer: Gk
          }), !Jk && (0, dG.jsx)(Aj, {}), (0, dG.jsxs)("div", {
            className: "StoreSuperRankDetailSide",
            children: [Jk && (0, dG.jsx)(Nj.d, {}), !Jk && (0, dG.jsx)("div", {
              className: "StoreSuperRankDetailTable",
              children: (0, dG.jsx)(bj.b, {
                tierId: mk
              })
            }), (0, dG.jsxs)("div", {
              className: "StoreTileActions",
              children: [hk, xk]
            })]
          })]
        })]
      })
    }
    const Fj = (0, Qk.createContext)(!1);
    var fj = Gk(5030);

    function rj() {
      const {
        t: kk
      } = (0, dk.F)();
      return (0, dG.jsxs)("ul", {
        className: "StorePerks",
        children: [(0, dG.jsxs)("li", {
          children: [(0, dG.jsx)(QG.c, {
            name: "check"
          }), (0, dG.jsx)(Ej.d, {
            text: kk("store:colourfulNames")
          })]
        }), (0, dG.jsxs)("li", {
          children: [(0, dG.jsx)(QG.c, {
            name: "check"
          }), kk("store:perkCapes")]
        }), (0, dG.jsxs)("li", {
          children: [(0, dG.jsx)(QG.c, {
            name: "check"
          }), kk("store:perkNoAdverts")]
        }), (0, dG.jsxs)("li", {
          children: [(0, dG.jsx)(QG.c, {
            name: "check"
          }), kk("store:perkFriends", {
            count: (0, uG.d)(["super"])
          })]
        })]
      })
    }

    function sj(kk, mk) {
      return 1 === mk ? kk("store:oneDayLeft") : kk("store:daysLeft", {
        days: mk
      })
    }

    function kM(kk) {
      let {
        daysLeft: mk,
        totalDays: Gk,
        urgent: Qk
      } = kk;
      const {
        t: hk
      } = (0, dk.F)(), ck = Gk > 0 ? Math.min(1, Math.max(.03, mk / Gk)) : 1;
      return (0, dG.jsxs)("div", {
        className: MQ()("StoreSuperRankMeterArea", {
          StoreSuperRankMeterUrgent: Qk
        }),
        children: [(0, dG.jsx)("span", {
          className: "StoreSuperRankDaysLeft",
          children: sj(hk, mk)
        }), (0, dG.jsx)("div", {
          className: "StoreSuperRankMeter",
          children: (0, dG.jsx)("i", {
            style: {
              width: 100 * ck + "%"
            }
          })
        })]
      })
    }

    function mM(kk) {
      var mk;
      let {
        state: Gk,
        urgent: hk,
        daysLeft: ck,
        totalDays: xk,
        recipientHasSuperRank: Hk,
        busy: Jk,
        highlight: Zk,
        onOpen: jk,
        onAct: Mk,
        onNeedRecipient: nk,
        wearer: ek,
        live: Xk,
        portrait: Uk,
        half: gk = !1
      } = kk;
      const {
        t: lk
      } = (0, dk.F)(), pk = Date.now(), qk = (0, TG.s)(pk), Ck = "hyper" === qk.look, Rk = Ck ? void 0 : zj, Pk = (0, Ej.i)(Gk), Lk = (0, TG.t)(pk), {
        days: ik
      } = Lk.product, Ik = lk("store:recipientHasSuperRank", {
        giftDays: ik
      }), Tk = null === (mk = JQ("subscribed" === Gk)) || void 0 === mk ? void 0 : mk.text, vk = Ck && !Pk && "subscribed" !== Gk && "pending" !== Gk && (0, mQ.subscriptionsSold)(), [Sk, uk] = (0, Qk.useState)(!0), [Dk, ak] = (0, Qk.useState)(!1), wk = (0, Qk.useContext)(Fj), Ek = (0, Qk.useRef)(null);
      return (0, fj.e)(Ek), (0, dG.jsx)(eQ.c, {
        level: 3,
        size: "medium",
        interactive: !0,
        surface: "content",
        className: MQ()("StoreTile StoreSuperRankTile", {
          StoreTileGift: Pk,
          BoxLiftByOffset: Pk,
          StoreSuperRankTileUrgent: "recharge" === Gk && hk,
          StoreSuperRankTileWithChip: Hk,
          StoreSuperRankTileGiftReady: "gift" === Gk,
          StoreHyperRankTile: Ck,
          StoreHyperRankTileHalf: gk,
          StoreHyperRankTileWeekly: vk && Dk
        }),
        ...(0, Ej.h)(lk(qk.nameKey)),
        "data-store-item": "superRank",
        onPointerEnter: Rk,
        onFocus: Rk,
        onClick: jk,
        children: (0, dG.jsxs)("div", {
          className: "StoreTileClip",
          children: [Ck && (0, dG.jsx)(tj.b, {
            className: "StoreHyperRankTileStage",
            wearer: ek,
            active: Xk && !wk,
            turnable: !0
          }), !Ck && (0, dG.jsx)("div", {
            className: "StoreSuperRankArt",
            style: {
              backgroundImage: `url(${qk.artUrl})`
            }
          }), Pk && (0, dG.jsx)("div", {
            className: "StoreGiftRibbon"
          }), (0, dG.jsxs)("div", {
            className: "StoreTileContent",
            children: [Hk && (0, dG.jsx)("span", {
              className: "StoreChip StoreChipGift",
              title: Ik,
              children: Ik
            }), (0, dG.jsx)("div", {
              ref: Ek,
              className: "StoreTileTitle StoreSuperRankTitle",
              children: (0, dG.jsx)(TG.e, {
                tierId: (0, vG.h)(pk).id
              })
            }), Pk && (0, dG.jsx)("div", {
              className: "StoreTilePitch",
              children: lk("store:giftPitch", {
                days: ik
              })
            }), "recharge" === Gk && (0, dG.jsx)(kM, {
              daysLeft: ck,
              totalDays: xk,
              urgent: hk
            }), Tk && (0, dG.jsx)("div", {
              className: "StoreSuperRankMeterArea",
              children: (0, dG.jsx)("span", {
                className: "StoreSuperRankDaysLeft",
                children: Tk
              })
            }), Ck && (0, dG.jsx)(Nj.h, {
              portrait: Uk,
              summary: gk
            }), !Ck && (0, dG.jsx)(rj, {}), (0, dG.jsxs)("div", {
              className: "StoreTileActions",
              children: [vk && (0, dG.jsx)(ZQ.b, {
                onOfferedChange: uk,
                onWeeklyShownChange: ak
              }), (0, Oj.h)(Lk.product.tierId, pk) && (0, dG.jsx)(Ej.f, {
                state: Gk,
                item: "superRank",
                price: Lk.price,
                busy: Jk,
                highlight: Zk,
                quiet: vk && Sk,
                onAct: Mk,
                onNeedRecipient: nk
              }), "needsRecipient" === Gk && (0, dG.jsx)("span", {
                className: "StoreTileNote StoreTileNoteGift",
                children: lk("store:pickRecipientFirst")
              }), "recharge" === Gk && hk && (0, dG.jsx)("span", {
                className: "StoreTileNote StoreSuperRankEnding",
                children: 1 === ck ? lk("store:endsInOneDay") : lk("store:endsInDays", {
                  days: ck
                })
              })]
            })]
          })]
        })
      })
    }
    var GM = Gk(2015),
      QM = Gk(1301),
      hM = Gk(5175),
      cM = Gk(1925),
      xM = Gk(2024),
      HM = Gk(39215);

    function JM(kk) {
      let {
        character: mk,
        drawn: Gk,
        onDrawn: hk
      } = kk;
      const ck = (0, Qk.useRef)(null);
      if ((0, Qk.useContext)(Fj)) return null;
      const xk = (0, HM.e)(mk);
      return (0, dG.jsx)("div", {
        className: MQ()("StoreCharacterLive", {
          StoreCharacterLiveDrawn: Gk
        }),
        children: (0, dG.jsx)(RZ.b, {
          ref: ck,
          framing: "store",
          turntableFromYaw: Gk ? xk.yaw : null,
          loadingCover: Gk,
          onReady: () => {
            var kk, Gk;
            null === (kk = ck.current) || void 0 === kk || kk.setOrbit(xk), null === (Gk = ck.current) || void 0 === Gk || Gk.setAllCosmetics(xM.c[mk].cosmetics)
          },
          onDrawn: hk
        })
      })
    }
    var dM = Gk(4980),
      ZM = Gk(4984),
      jM = Gk(5201);
    const MM = {
        common: "StoreCharacterCardCommon",
        uncommon: "StoreCharacterCardUncommon",
        rare: "StoreCharacterCardRare",
        epic: "StoreCharacterCardEpic",
        legendary: "StoreCharacterCardLegendary",
        mythic: "StoreCharacterCardMythic",
        ultra: "StoreCharacterCardUltra"
      },
      nM = new Set(["infernal", "bubbles", "yeti", "snorkleson", "edgar", "sable", "camilla", "ron", "robin", "seasonPass1SnowmanSet", "seasonPass1JollySweater"]);

    function eM(kk) {
      var mk;
      let {
        tile: Gk,
        seasonPass: hk,
        canGoLive: ck,
        live: xk,
        busy: Hk,
        highlight: Jk,
        onLiveStart: Zk,
        onLiveEnd: jk,
        onOpen: Mk,
        onAct: nk,
        onNeedRecipient: ek
      } = kk;
      const {
        t: Xk
      } = (0, dk.F)(), {
        pack: Uk,
        state: gk
      } = Gk, lk = ej.b[Uk], pk = (0, ej.c)(Uk), qk = (0, vj.o)(Uk), Ck = lj.i[qk], Rk = nM.has(qk), {
        tier: Pk
      } = lk, Lk = (0, ZM.i)(Uk), ik = "legendary" === Pk || "mythic" === Pk || "ultra" === Pk, Ik = (0, Qk.useRef)(null);
      (0, cM.c)(Ik, "epic" === Pk || ik || Rk);
      const [Tk, vk] = (0, Qk.useState)(!1);
      return !xk && Tk && vk(!1), (0, dG.jsx)(eQ.c, {
        level: 3,
        size: "medium",
        interactive: !0,
        surface: "content",
        ref: Ik,
        className: MQ()("StoreCharacterCard", MM[Pk], {
          StoreCharacterCardOwned: "owned" === gk || "recipientOwns" === gk,
          StoreCharacterCardGift: (0, Ej.i)(gk),
          BoxLiftByOffset: (0, Ej.i)(gk),
          StoreCharacterCardItem: void 0 === pk
        }),
        onPointerMove: kk => {
          "mouse" !== kk.pointerType || 0 === kk.movementX && 0 === kk.movementY || !ck || xk || void 0 === pk || Zk()
        },
        onPointerLeave: jk,
        children: (0, dG.jsxs)("div", {
          className: "StoreCharacterCardClip",
          children: [(0, dG.jsx)("div", {
            className: "StoreCharacterBackdrop",
            children: Ck && (0, dG.jsx)(Ck, {
              simple: !0
            })
          }), ik && (0, dG.jsx)("div", {
            className: "StoreCharacterRays"
          }), (0, dG.jsxs)(lG.LinkPreserveSearch, {
            className: "StoreCharacterLink",
            to: (0, GM.i)({
              kind: "pack",
              pack: Uk
            }, Date.now()),
            "data-store-item": Uk,
            onClick: kk => {
              (0, QM.c)(kk) && (kk.preventDefault(), Mk())
            },
            children: [(0, dG.jsxs)("div", {
              className: "StoreCharacterStage",
              children: [(0, dG.jsx)("div", {
                className: "StoreCharacterHalo"
              }), (0, dG.jsx)("div", {
                className: MQ()("StoreCharacterFigure", {
                  StoreCharacterFigureCovered: Tk
                }),
                style: {
                  backgroundImage: `url(${(0,vj.s)(Uk)})`
                }
              }), xk && void 0 !== pk && (0, dG.jsx)(JM, {
                character: pk,
                drawn: Tk,
                onDrawn: () => {
                  vk(!0)
                }
              })]
            }), (0, dG.jsx)("div", {
              className: "StoreCharacterName",
              children: null !== (mk = lk.displayName) && void 0 !== mk ? mk : Uk
            }), (0, dG.jsxs)("div", {
              className: "StoreCharacterTierLine",
              children: [(0, dG.jsx)(dM.e, {
                tier: Pk
              }), Lk.length > 0 && (0, dG.jsx)("span", {
                className: MQ()("StoreCharacterAnimatedWords", {
                  StoreCharacterAnimatedWordsOwnLine: Lk.length > 1
                }),
                children: Lk.map((kk => {
                  let {
                    icon: mk,
                    label: Gk
                  } = kk;
                  return (0, dG.jsxs)("span", {
                    className: "StoreTierLabel StoreCharacterAnimated",
                    children: [(0, dG.jsx)(QG.c, {
                      name: mk,
                      className: "StoreCharacterAnimatedIcon"
                    }), Gk]
                  }, mk)
                }))
              }), null !== hk && (0, hM.P)(hk, Uk) && (0, dG.jsx)("span", {
                className: "StoreTierLabel StoreCharacterInSeasonPass",
                children: Xk("store:inBlockPass", {
                  emoji: hk.emoji
                })
              })]
            })]
          }), (0, dG.jsx)("div", {
            className: "StoreCharacterScrim"
          }), Rk && (0, dG.jsx)("span", {
            className: "StoreCharacterNew",
            children: (0, dG.jsx)(NZ, {})
          }), (0, dG.jsx)(ZM.c, {
            labels: Lk,
            iconOnly: !0,
            className: MQ()({
              PackAnimationBadgesBelowOwned: "owned" === gk
            })
          }), "owned" === gk && (0, dG.jsx)("span", {
            className: "StoreCharacterOwned",
            title: Xk("general:owned"),
            "aria-label": Xk("general:owned"),
            children: (0, dG.jsx)(QG.c, {
              name: "check"
            })
          }), (0, dG.jsx)("div", {
            className: "StoreCharacterPlate",
            children: (0, dG.jsx)(Ej.f, {
              state: gk,
              item: Uk,
              price: (0, Xj.d)(Uk),
              busy: Hk,
              highlight: Jk,
              onAct: nk,
              onNeedRecipient: ek
            })
          })]
        })
      })
    }

    function XM(kk) {
      let {
        tiles: mk,
        busy: Gk,
        highlightItem: hk,
        onOpen: ck,
        onAct: xk,
        onNeedRecipient: Hk,
        livePack: Jk,
        setLivePack: dk
      } = kk;
      const [Zk] = (0, Qk.useState)(Pj.l), jk = (0, jM.d)();
      return (0, dG.jsx)("div", {
        className: "StoreCharacterGrid",
        children: mk.map((kk => (0, dG.jsx)(eM, {
          tile: kk,
          seasonPass: jk,
          canGoLive: !Zk,
          live: Jk === kk.pack,
          busy: Gk,
          highlight: hk === kk.pack,
          onLiveStart: () => {
            dk(kk.pack)
          },
          onLiveEnd: () => {
            dk((mk => mk === kk.pack ? null : mk))
          },
          onOpen: () => {
            ck(kk.pack)
          },
          onAct: () => {
            xk(kk.pack)
          },
          onNeedRecipient: Hk
        }, kk.pack)))
      })
    }
    const UM = ["infernalCharacter", "wildSpiritsShark", "wildSpiritsWolfKnight"],
      gM = [
        ["edgarCharacter", "bubblesCharacter", "yetiCharacter", "camillaCharacter"],
        ["astroVex", "astroNova", "astroRex", "astroZara"],
        ["wildSpiritsKitsune", "wildSpiritsBear"],
        ["winter2026Snowman", "winter2026Jolly"],
        ["y2kRoy", "y2kTilly", "y2kEla", "y2kAlice"],
        ["springDaisy", "springHarry", "springGnome", "springPoppy"],
        ["snorklesonCharacter", "robinCharacter", "sableCharacter", "ronCharacter"]
      ].flat();
    var lM = Gk(808);
    const pM = new URLSearchParams(window.location.search).has("storeFeatured"),
      qM = pM || "featured" === lM.d.store_featured_v1;
    var CM = Gk(39232),
      oM = Gk(10063),
      RM = Gk(10077),
      PM = Gk(10054),
      LM = Gk(4206);
    const iM = [
      [1],
      [2],
      [1, 2],
      [1, 2, 1],
      [2, 3],
      [1, 2, 3],
      [3, 4],
      [3, 2, 3],
      [2, 3, 4],
      [1, 2, 3, 4]
    ];

    function IM(kk) {
      let {
        count: mk,
        lit: Gk = mk
      } = kk;
      const Qk = iM[Math.min(mk, 10) - 1];
      let hk = 0;
      return (0, dG.jsx)("div", {
        className: "MemberCoreCluster",
        style: {
          "--clusterRows": Qk.length,
          "--clusterWidest": Math.max(...Qk)
        },
        "aria-hidden": !0,
        children: Qk.map(((kk, mk) => (0, dG.jsx)("div", {
          className: "MemberCoreClusterRow",
          children: Array.from({
            length: kk
          }, (() => {
            const kk = hk++;
            return (0, dG.jsx)("img", {
              className: MQ()("MemberCoreClusterCore", {
                MemberCoreClusterCoreDim: kk >= Gk
              }),
              style: {
                "--coreIndex": kk
              },
              src: LM.d,
              alt: "",
              draggable: !1
            }, kk)
          }))
        }, mk)))
      })
    }

    function TM() {
      return (0, dG.jsx)("div", {
        className: "StoreMemberCoresBurst",
        style: {
          "--burstDuration": "1200ms"
        },
        "aria-hidden": !0,
        children: Array.from({
          length: 8
        }, ((kk, mk) => (0, dG.jsx)("span", {
          className: "StoreMemberCoresShard",
          style: {
            "--shardAngle": 45 * mk + 22.5 + "deg"
          }
        }, mk)))
      })
    }
    var vM = Gk(10033);

    function SM(kk) {
      let {
        cluster: mk,
        burstFrom: Gk = null,
        children: Qk
      } = kk;
      return (0, dG.jsxs)("div", {
        className: "StoreMemberCoresArt",
        children: [(0, dG.jsxs)("div", {
          className: "StoreMemberCoresStage",
          children: [(0, dG.jsx)("div", {
            className: "StoreMemberCoresRays"
          }), null !== Gk && performance.now() - Gk < 1200 && (0, dG.jsx)(TM, {}, Gk), (0, dG.jsx)("div", {
            className: "StoreMemberCoresSparks",
            "aria-hidden": !0,
            children: Array.from({
              length: 8
            }, ((kk, mk) => (0, dG.jsx)("span", {
              className: "StoreMemberCoresSpark"
            }, mk)))
          }), mk]
        }), (0, dG.jsx)("div", {
          className: "StoreMemberCoresCaption",
          children: Qk
        })]
      })
    }

    function uM(kk, mk) {
      return Gk => {
        let {
          game: Qk,
          fewestCores: hk
        } = Gk;
        return hk <= kk && !mk.some((kk => {
          let {
            schematicId: mk
          } = kk;
          return mk === Qk.schematicId
        }))
      }
    }

    function DM(kk) {
      let {
        games: mk,
        joinable: Gk
      } = kk;
      const {
        t: Qk
      } = (0, dk.F)();
      return 0 === mk.length ? null : (0, dG.jsxs)("div", {
        className: "StoreMemberCoresGames",
        children: [(0, dG.jsx)("div", {
          className: "StoreMemberCoresGamesTitle",
          children: Qk("memberCores:storeGames")
        }), (0, dG.jsx)(vM.e, {
          games: mk,
          layout: "card",
          joinable: Gk,
          analyticsValue: "game",
          onClick: ek.d
        })]
      })
    }

    function aM(kk) {
      var mk, Gk;
      let {
        offer: {
          games: hk,
          levels: ck
        },
        active: xk,
        waiting: Hk,
        onSubscribed: Jk,
        onNoneSold: Zk
      } = kk;
      const {
        t: jk
      } = (0, dk.F)(), {
        plans: Mk,
        loadFailed: nk,
        retry: ek,
        purchaseUnderWay: Xk,
        subscribeHeld: Uk,
        notice: gk,
        subscribePlan: lk
      } = (0, RQ.d)(XG.d), [pk, qk] = (0, Qk.useState)(null), Ck = 0 === (null === Mk || void 0 === Mk ? void 0 : Mk.length) && null === gk;
      (0, Qk.useEffect)((() => {
        Ck && Zk()
      }), [Ck, Zk]);
      const Rk = null !== (mk = null === (Gk = (0, oM.i)(Mk, pk)) || void 0 === Gk ? void 0 : Gk.cores) && void 0 !== mk ? mk : ck[0];
      return (0, dG.jsxs)(dG.Fragment, {
        children: [(0, dG.jsx)(SM, {
          cluster: (0, dG.jsx)(IM, {
            count: Rk
          }, Rk),
          children: (0, AG.C)(Rk)
        }), (0, dG.jsxs)("div", {
          className: "StoreMemberCoresPlans",
          children: [nk && (0, dG.jsx)(oM.f, {
            retry: ek
          }), !nk && (0, dG.jsx)(oM.d, {
            plans: Hk ? null : Mk,
            loadingLevels: ck,
            Ue: {
              cores: pk,
              set: qk
            },
            actionLabel: kk => jk("payments:subscribe", {
              price: kk
            }),
            busy: Xk,
            paymentPending: Uk,
            notice: gk,
            analyticsClick: {
              id: "store.buy",
              value: "memberCores_card"
            },
            onChoose: kk => {
              lk(kk, "memberCores").then((kk => {
                "completed" === (null === kk || void 0 === kk ? void 0 : kk.kind) && Jk()
              }))
            }
          })]
        }), (0, dG.jsx)(DM, {
          games: hk,
          joinable: uM(Rk, xk)
        })]
      })
    }

    function wM(kk) {
      var mk, Gk, hk;
      let {
        games: ck,
        mine: xk,
        subscription: Hk,
        awaitingCores: Jk,
        arrivedAt: Zk,
        canJoin: jk
      } = kk;
      const {
        t: Mk
      } = (0, dk.F)(), nk = (0, RQ.h)(Hk), [Xk, Uk] = (0, Qk.useState)(null), gk = null !== (mk = null === xk || void 0 === xk ? void 0 : xk.ownedCores) && void 0 !== mk ? mk : 0, lk = null !== (Gk = null === xk || void 0 === xk ? void 0 : xk.freeCores) && void 0 !== Gk ? Gk : 0, pk = gk > 0 && null !== Xk && Xk > gk && null !== nk && void 0 !== nk && nk.levels.includes(Xk) ? Xk : null, qk = null === pk ? 0 : pk - gk, Ck = null !== (hk = null === xk || void 0 === xk ? void 0 : xk.active) && void 0 !== hk ? hk : [], Rk = (0, dG.jsx)(DM, {
        games: ck,
        joinable: uM(lk + qk, Ck)
      }, "games");
      return (0, dG.jsxs)(dG.Fragment, {
        children: [(0, dG.jsxs)(SM, {
          burstFrom: Zk,
          cluster: (0, dG.jsx)(IM, {
            count: null !== pk && void 0 !== pk ? pk : Math.max(gk, 1),
            lit: lk + qk
          }, `${gk}/${lk}/${pk}`),
          children: [null !== pk && (0, AG.C)(pk), null === pk && null !== xk && gk > 0 && (0, dG.jsx)(PM.d, {
            mine: xk,
            amountClassName: "StoreMemberCoresFree"
          }), 0 === gk && Jk && Mk("creatorPurchase:awaitingCores")]
        }), jk && Rk, (0, dG.jsxs)("div", {
          className: "StoreMemberCoresPlans",
          children: [null !== nk && (0, dG.jsx)(RM.b, {
            upgrading: nk,
            quiet: jk,
            Ue: {
              cores: Xk,
              set: Uk
            }
          }), (0, dG.jsx)(GG.f, {
            className: "StoreMemberCoresMine",
            to: LQ.f,
            analyticsClick: {
              id: "store.member_cores",
              value: "mine"
            },
            onClick: ek.d,
            children: Mk("memberCores:title")
          })]
        }), !jk && Rk]
      })
    }
    const EM = (0, Qk.memo)((function(kk) {
      var mk, Gk, hk, xk;
      let {
        offer: Hk,
        onNoneSold: Jk
      } = kk;
      const {
        t: Zk
      } = (0, dk.F)(), jk = (0, Qk.useRef)(null);
      (0, cM.c)(jk);
      const {
        data: Mk,
        failed: nk
      } = (0, CQ.j)(), ek = function(kk) {
        const [mk, Gk] = (0, Qk.useState)(null), hk = (0, Qk.useRef)(null);
        return (0, Qk.useEffect)((() => {
          null === kk ? Gk(null) : null !== hk.current && kk > hk.current && Gk(performance.now()), hk.current = kk
        }), [kk]), mk
      }(null === Mk ? null : Mk.ownedCores), Xk = (0, yG.e)(oQ.o, !0), {
        userContext: Uk
      } = (0, ck.b)(), gk = (0, Qk.useRef)(Uk.whamm);
      gk.current = Uk.whamm;
      const [lk, pk] = (0, Qk.useState)(void 0), qk = lk === Uk.whamm;
      (0, CM.d)({
        waiting: qk,
        store: CQ.d,
        data: Mk,
        arrived: kk => {
          var mk;
          return (null !== (mk = null === kk || void 0 === kk ? void 0 : kk.ownedCores) && void 0 !== mk ? mk : 0) > 0
        },
        onArrived: () => {
          pk(void 0)
        },
        onGaveUp: () => {
          pk(void 0)
        }
      });
      const Ck = (null !== (mk = null === Mk || void 0 === Mk ? void 0 : Mk.ownedCores) && void 0 !== mk ? mk : 0) > 0 || null !== Xk.subscription || qk,
        Rk = Hk.games.some(uM(null !== (Gk = null === Mk || void 0 === Mk ? void 0 : Mk.freeCores) && void 0 !== Gk ? Gk : 0, null !== (hk = null === Mk || void 0 === Mk ? void 0 : Mk.active) && void 0 !== hk ? hk : []));
      return (0, dG.jsxs)(eQ.c, {
        ref: jk,
        level: 3,
        size: "medium",
        surface: "content",
        className: MQ()("StoreTile StoreMemberCoresTile", {
          StoreMemberCoresJoinFirst: Rk
        }),
        "data-store-item": "memberCores",
        children: [(0, dG.jsxs)("ol", {
          className: "StoreMemberCoresSteps",
          children: [(0, dG.jsxs)("li", {
            className: "StoreMemberCoresStep",
            children: [(0, dG.jsx)(QG.c, {
              name: "gamepad"
            }), Zk("memberCores:stepJoin")]
          }), (0, dG.jsxs)("li", {
            className: "StoreMemberCoresStep",
            children: [(0, dG.jsx)(QG.c, {
              name: "star"
            }), Zk("memberCores:stepPerks")]
          })]
        }), !Ck && (0, dG.jsx)(aM, {
          offer: Hk,
          active: null !== (xk = null === Mk || void 0 === Mk ? void 0 : Mk.active) && void 0 !== xk ? xk : [],
          waiting: !Xk.loaded && !Xk.loadFailed || null === Mk && !nk,
          onSubscribed: () => {
            pk(gk.current), Xk.reload()
          },
          onNoneSold: Jk
        }), Ck && (0, dG.jsx)(wM, {
          games: Hk.games,
          mine: Mk,
          subscription: Xk,
          awaitingCores: qk,
          arrivedAt: ek,
          canJoin: Rk
        })]
      })
    }));
    var YM = Gk(39234),
      OM = Gk(4176),
      KM = Gk(39236),
      bM = Gk(4151),
      tM = Gk(4161);

    function BM() {
      (0, tM.h)(), wQ()
    }

    function NM() {
      const {
        t: kk
      } = (0, dk.F)();
      return (0, dG.jsxs)(eQ.c, {
        level: 3,
        className: "GiftCardStoreTile",
        children: [(0, dG.jsxs)("div", {
          className: "GiftCardStoreTileCard",
          "aria-hidden": !0,
          children: [(0, dG.jsx)("img", {
            className: "GiftCardStoreTileCardArt",
            src: KM.e,
            alt: "",
            draggable: !1
          }), (0, dG.jsx)(QG.c, {
            name: "gift",
            className: "GiftCardStoreTileBow"
          })]
        }), (0, dG.jsx)("div", {
          className: "GiftCardStoreTileText",
          children: kk("giftCard:subline")
        }), (0, dG.jsxs)("div", {
          className: "GiftCardStoreTileButtons",
          children: [(0, dG.jsxs)(GG.k, {
            className: "GiftCardStoreTileBuy",
            onClick: bM.c,
            ariaLabel: kk("giftCard:storeTileBuyLabel"),
            children: [kk("general:buy"), " ", (0, dG.jsx)(QG.c, {
              name: "arrow-up-right-from-square"
            })]
          }), (0, dG.jsx)(GG.ab, {
            className: "GiftCardStoreTileRedeem",
            onClick: BM,
            children: kk("giftCardRedeem:redeem")
          })]
        })]
      })
    }
    var WM = Gk(3249);

    function VM() {
      const {
        t: kk
      } = (0, dk.F)(), mk = (0, TQ.f)(), [Gk, hk] = (0, Qk.useState)(!1), ck = (0, Qk.useCallback)((() => {
        hk(!0)
      }), []);
      return null === mk || Gk ? null : (0, dG.jsxs)(dG.Fragment, {
        children: [(0, dG.jsx)(YM.d, {
          title: kk("memberCores:planName")
        }), (0, dG.jsx)(EM, {
          offer: mk,
          onNoneSold: ck
        })]
      })
    }

    function zM(kk) {
      let {
        mountAtOnce: mk,
        children: Gk
      } = kk;
      const hk = (0, Qk.useRef)(null),
        [ck, xk] = (0, Qk.useState)(mk),
        Hk = (0, iZ.b)();
      return (0, Qk.useLayoutEffect)((() => {
        const kk = hk.current;
        kk && kk.getBoundingClientRect().top < kk.parentElement.getBoundingClientRect().bottom && xk(!0)
      }), []), ck || Hk ? (0, dG.jsx)(dG.Fragment, {
        children: Gk
      }) : (0, dG.jsx)("div", {
        ref: hk
      })
    }

    function AM(kk) {
      const [mk, Gk] = (0, Qk.useState)(null), [hk, ck] = (0, Qk.useState)(kk.hidden);
      hk !== kk.hidden && (ck(kk.hidden), kk.hidden || Gk(null));
      const xk = (0, iZ.b)(),
        Hk = (0, Qk.useRef)(!1);
      return (xk || kk.mountAtOnce || kk.hidden) && (Hk.current = !0), Hk.current ? (0, dG.jsx)(Fj.Provider, {
        value: kk.hidden,
        children: (0, dG.jsx)(rM, {
          ...kk,
          livePack: mk,
          setLivePack: Gk
        })
      }) : (0, dG.jsx)(FM, {
        layout: kk.layout,
        portrait: kk.portrait,
        bundlesShown: null === kk.bundleGift || !(0, Jk.isMobileApp)(),
        dailyDrop: !!kk.dailyDropTile,
        dealBanner: kk.dealBanner ? kk.dealPackCount : 0
      })
    }

    function yM(kk) {
      let {
        count: mk,
        className: Gk
      } = kk;
      return (0, dG.jsx)(dG.Fragment, {
        children: Array.from({
          length: mk
        }, ((kk, mk) => (0, dG.jsx)("div", {
          className: MQ()("StoreSkeletonBlock", Gk)
        }, mk)))
      })
    }

    function FM(kk) {
      let {
        layout: mk,
        portrait: Gk,
        bundlesShown: Qk,
        dailyDrop: hk,
        dealBanner: ck
      } = kk;
      const {
        t: xk
      } = (0, dk.F)(), {
        packTiles: Hk,
        featuredTiles: Jk,
        otherCharacterTiles: Zk,
        featuredBand: jk,
        rankHalf: Mk
      } = fM(mk, Gk), nk = Qk ? (0, WM.b)().length : 0, ek = null !== mk.superRank && (0, dG.jsx)("div", {
        className: MQ()("StoreSkeletonBlock StoreSkeletonRank", {
          StoreSkeletonHyperRank: "hyper" === (0, TG.s)(Date.now()).look,
          StoreSkeletonRankHalf: Mk
        })
      }), Xk = (0, dG.jsx)(yM, {
        count: ck > 0 ? 1 : 0,
        className: MQ()("StoreSkeletonDeal", {
          StoreSkeletonDealTwo: ck > 1
        })
      }), Uk = (0, dG.jsx)(yM, {
        count: nk,
        className: "StoreSkeletonBundle"
      });
      return (0, dG.jsxs)(dG.Fragment, {
        children: [(nk > 0 || hk || ck > 0) && (0, dG.jsxs)("div", {
          className: "PremiumCurrencyBundles StoreSuperGems",
          "aria-busy": "true",
          children: [!hk && Xk, (nk > 0 || hk) && (0, dG.jsxs)("div", {
            className: MQ()("PremiumCurrencyBundleGrid", {
              PremiumCurrencyBundleGridTileOnly: 0 === nk
            }),
            children: [hk && (0, dG.jsx)(yM, {
              count: 1,
              className: "StoreSkeletonBundle"
            }), hk && ck > 0 && (0, dG.jsx)("div", {
              className: "PremiumCurrencyBundleGridAfterTile",
              children: Xk
            }), nk > 0 && (0, dG.jsx)("div", {
              className: "PremiumCurrencyBundleGridBundles",
              children: Uk
            })]
          })]
        }), ek && !Mk && (0, dG.jsxs)(dG.Fragment, {
          children: [(0, dG.jsx)(YM.d, {
            title: xk("store:rank")
          }), ek]
        }), jk && (0, dG.jsxs)(dG.Fragment, {
          children: [(0, dG.jsx)(YM.d, {
            title: xk("store:featured")
          }), (0, dG.jsx)("div", {
            className: "StoreFeaturedBand",
            children: (0, dG.jsxs)("div", {
              className: MQ()("StoreFeaturedBandGrid", {
                StoreFeaturedBandWithRank: Mk
              }),
              style: {
                "--featuredCount": Jk.length
              },
              children: [Mk && ek, (0, dG.jsx)("div", {
                className: "StoreCharacterGrid",
                children: (0, dG.jsx)(yM, {
                  count: Jk.length,
                  className: "StoreSkeletonCard"
                })
              })]
            })
          })]
        }), Hk.length > 0 && (0, dG.jsxs)(dG.Fragment, {
          children: [(0, dG.jsx)(YM.d, {
            title: xk("store:bundles")
          }), (0, dG.jsx)("div", {
            className: "StorePackGrid",
            children: (0, dG.jsx)(yM, {
              count: Hk.length,
              className: "StoreSkeletonCard"
            })
          })]
        }), (0, dG.jsx)(YM.d, {
          title: xk("store:characters")
        }), (0, dG.jsx)("div", {
          className: "StoreCharacterGrid",
          children: (0, dG.jsx)(yM, {
            count: Zk.length,
            className: "StoreSkeletonCard"
          })
        })]
      })
    }

    function fM(kk, mk) {
      const Gk = kk.packs.filter((kk => void 0 === (0, ej.c)(kk.pack) && !(0, ej.k)(kk.pack))),
        Qk = kk.packs.filter((kk => void 0 !== (0, ej.c)(kk.pack))),
        hk = kk.packs.filter((kk => (0, ej.k)(kk.pack))),
        {
          featured: ck,
          rest: xk
        } = qM ? function(kk, mk) {
          const Gk = new Map(kk.map((kk => [kk.pack, kk]))),
            Qk = kk => kk.flatMap((kk => {
              const mk = Gk.get(kk);
              return mk ? [mk] : []
            })),
            hk = Qk(UM),
            ck = mk ? hk.slice(0, hk.length - hk.length % 2) : hk,
            xk = new Set([...UM, ...gM]),
            Hk = kk.filter((kk => !xk.has(kk.pack)));
          return {
            featured: ck,
            rest: [...hk.slice(ck.length), ...Qk(gM), ...Hk]
          }
        }(Qk, mk) : {
          featured: [],
          rest: Qk
        },
        Hk = ck.length > 0;
      return {
        packTiles: Gk,
        itemTiles: hk,
        featuredTiles: ck,
        otherCharacterTiles: xk,
        featuredBand: Hk,
        rankHalf: Hk && null !== kk.superRank && "hyper" === (0, TG.s)(Date.now()).look
      }
    }
    const rM = (0, Qk.memo)(sM, ((kk, mk) => mk.hidden));

    function sM(kk) {
      let {
        layout: mk,
        livePack: Gk,
        setLivePack: hk,
        mountAtOnce: ck,
        bundleGift: xk,
        superRankTotalDays: Hk,
        busy: Jk,
        highlightItem: Zk,
        onOpen: jk,
        onAct: Mk,
        onNeedRecipient: nk,
        dailyDropTile: ek,
        dealBanner: Xk,
        rankWearer: Uk,
        portrait: gk,
        memberCoresShown: lk
      } = kk;
      const {
        t: pk
      } = (0, dk.F)(), qk = (0, OM.m)(), {
        packTiles: Ck,
        itemTiles: Rk,
        featuredTiles: Pk,
        otherCharacterTiles: Lk,
        featuredBand: ik,
        rankHalf: Ik
      } = fM(mk, gk);
      (0, Qk.useEffect)((() => {
        !pM && (0, lM.i)("store_featured_v1") && (0, lM.j)("store_featured_v1")
      }), []);
      const Tk = null === Gk,
        vk = null !== mk.superRank && (0, dG.jsx)(mM, {
          state: mk.superRank.state,
          urgent: mk.superRank.urgent,
          daysLeft: mk.superRankDaysLeft,
          totalDays: Hk,
          recipientHasSuperRank: mk.recipientHasSuperRank,
          wearer: Uk,
          live: Tk,
          portrait: gk,
          half: Ik,
          busy: Jk,
          highlight: "superRank" === Zk,
          onOpen: () => {
            jk("superRank")
          },
          onAct: () => {
            Mk("superRank")
          },
          onNeedRecipient: nk
        });
      return (0, dG.jsxs)(dG.Fragment, {
        children: [(0, dG.jsx)(Yj.e, {
          className: "StoreSuperGems",
          gift: xk,
          highlightSku: Zk,
          leadingTile: ek,
          afterLeadingTile: Xk
        }), vk && !Ik && (0, dG.jsxs)(dG.Fragment, {
          children: [(0, dG.jsx)(YM.d, {
            title: pk("store:rank")
          }), vk]
        }), ik && (0, dG.jsxs)(dG.Fragment, {
          children: [(0, dG.jsx)(YM.d, {
            title: pk("store:featured")
          }), (0, dG.jsx)("div", {
            className: "StoreFeaturedBand",
            children: (0, dG.jsxs)("div", {
              className: MQ()("StoreFeaturedBandGrid", {
                StoreFeaturedBandWithRank: Ik
              }),
              style: {
                "--featuredCount": Pk.length
              },
              children: [Ik && vk, (0, dG.jsx)(XM, {
                tiles: Pk,
                busy: Jk,
                highlightItem: Zk,
                onOpen: jk,
                onAct: Mk,
                onNeedRecipient: nk,
                livePack: Gk,
                setLivePack: hk
              })]
            })
          })]
        }), (0, dG.jsxs)(zM, {
          mountAtOnce: ck,
          children: [Ck.length > 0 && (0, dG.jsxs)(dG.Fragment, {
            children: [(0, dG.jsx)(YM.d, {
              title: pk("store:bundles")
            }), (0, dG.jsx)("div", {
              className: "StorePackGrid",
              children: Ck.map((kk => (0, dG.jsx)(Ej.b, {
                pack: kk.pack,
                state: kk.state,
                busy: Jk,
                onOpen: () => {
                  jk(kk.pack)
                },
                onAct: () => {
                  Mk(kk.pack)
                },
                onNeedRecipient: nk
              }, kk.pack)))
            })]
          }), (0, dG.jsxs)(zM, {
            mountAtOnce: ck,
            children: [(0, dG.jsx)(YM.d, {
              title: pk("store:characters")
            }), (0, dG.jsx)(XM, {
              tiles: Lk,
              busy: Jk,
              highlightItem: Zk,
              onOpen: jk,
              onAct: Mk,
              onNeedRecipient: nk,
              livePack: Gk,
              setLivePack: hk
            }), Rk.length > 0 && (0, dG.jsxs)(dG.Fragment, {
              children: [(0, dG.jsx)(YM.d, {
                title: pk("store:premiumItems")
              }), (0, dG.jsx)(XM, {
                tiles: Rk,
                busy: Jk,
                highlightItem: Zk,
                onOpen: jk,
                onAct: Mk,
                onNeedRecipient: nk,
                livePack: Gk,
                setLivePack: hk
              })]
            }), qk && (0, dG.jsxs)(dG.Fragment, {
              children: [(0, dG.jsx)(YM.d, {
                title: pk("giftCard:storeTileTitle")
              }), (0, dG.jsx)(NM, {})]
            }), lk && (0, dG.jsx)(VM, {})]
          })]
        })]
      })
    }
    var kn = Gk(38768),
      mn = Gk(4156);

    function Gn(kk) {
      let {
        giftName: mk,
        onChooseRecipient: Gk
      } = kk;
      const {
        t: Qk
      } = (0, dk.F)();
      return mk ? (0, dG.jsxs)("span", {
        className: "StoreDetailRecipient",
        title: Qk("store:giftFor", {
          name: mk
        }),
        children: [Cj.e, " ", Qk("store:giftFor", {
          name: mk
        })]
      }) : (0, dG.jsxs)("div", {
        ...(0, GG.pb)(),
        className: "StoreDetailRecipient StoreDetailRecipientChoose",
        onClick: Gk,
        children: [Cj.e, " ", Qk("store:chooseRecipient")]
      })
    }

    function Qn(kk) {
      return (0, vG.d)(Date.now()) ? (0, dG.jsx)(cn, {
        ...kk
      }) : (0, dG.jsx)(hn, {
        ...kk
      })
    }

    function hn(kk) {
      let {
        state: mk,
        wearer: Gk,
        mode: Qk,
        giftName: hk,
        busy: ck,
        highlight: xk,
        purchaseError: Hk,
        onBack: Jk,
        onChooseRecipient: Zk,
        onAct: jk
      } = kk;
      const {
        t: Mk
      } = (0, dk.F)(), nk = JQ("gift" !== Qk);
      return (0, dG.jsx)(yj, {
        tierId: IG.o.id,
        wearer: Gk,
        onBack: Jk,
        recipient: "gift" === Qk && (0, dG.jsx)(Gn, {
          giftName: hk,
          onChooseRecipient: Zk
        }),
        cta: (0, dG.jsx)(Ej.f, {
          state: mk,
          item: "superRank",
          price: (0, TG.t)(Date.now()).price,
          busy: ck,
          highlight: xk,
          onAct: jk,
          onNeedRecipient: Zk
        }),
        afterCta: (0, dG.jsxs)(dG.Fragment, {
          children: [nk && (0, dG.jsx)("span", {
            className: "StoreTileNote",
            children: nk.text
          }), (null === nk || void 0 === nk ? void 0 : nk.manageUrl) && (0, dG.jsx)("a", {
            className: "StoreTileNote StoreManageSubscription",
            href: nk.manageUrl,
            target: "_blank",
            rel: "noreferrer",
            onClick: kk => {
              (0, mn.f)(kk, nk.manageUrl)
            },
            children: Mk("payments:manageSubscription")
          }), Hk && (0, dG.jsx)("span", {
            className: "StoreTileNote StoreTileNoteError",
            children: Mk(Hk)
          })]
        })
      })
    }

    function cn(kk) {
      let {
        state: mk,
        daysLeft: Gk,
        wearer: hk,
        mode: ck,
        giftName: xk,
        busy: Hk,
        highlight: Jk,
        purchaseError: Zk,
        onBack: jk,
        onChooseRecipient: Mk,
        onAct: nk
      } = kk;
      const {
        t: ek
      } = (0, dk.F)(), Xk = Date.now(), Uk = "gift" !== ck, gk = Uk && "subscribed" === mk, lk = Uk && !gk && "pending" !== mk && (0, mQ.subscriptionsSold)(), [pk, qk] = (0, Qk.useState)(!0);
      return (0, dG.jsx)(yj, {
        tierId: IG.f.id,
        wearer: hk,
        onBack: jk,
        recipient: !Uk && (0, dG.jsx)(Gn, {
          giftName: xk,
          onChooseRecipient: Mk
        }),
        cta: (0, dG.jsxs)(dG.Fragment, {
          children: ["recharge" === mk && Gk > 0 && (0, dG.jsx)("span", {
            className: "StoreTileNote StoreDetailNote",
            children: sj(ek, Gk)
          }), lk && (0, dG.jsx)(ZQ.b, {
            onOfferedChange: qk,
            prefetch: !0
          }), Uk && (0, dG.jsx)(fG, {}), !gk && (0, Oj.h)(IG.f.id, Xk) && (0, dG.jsx)(Ej.f, {
            state: mk,
            item: "superRank",
            price: (0, TG.t)(Xk).price,
            busy: Hk,
            highlight: Jk,
            quiet: lk && pk,
            onAct: nk,
            onNeedRecipient: Mk
          })]
        }),
        afterCta: Zk && (0, dG.jsx)("span", {
          className: "StoreTileNote StoreDetailNote StoreTileNoteError",
          children: ek(Zk)
        })
      })
    }
    var xn = Gk(4910);
    var Hn = Gk(4612);

    function Jn(kk) {
      let {
        state: mk,
        view: Gk,
        claiming: hk,
        onOpen: ck
      } = kk;
      const {
        t: xk
      } = (0, dk.F)(), Hk = (0, Qk.useRef)(null), Jk = "ready" === Gk.kind;
      return (0, cM.c)(Hk, Jk), (0, dG.jsxs)(eQ.c, {
        level: 3,
        ref: Hk,
        className: MQ()("DailyDropTile", {
          DailyDropTileReady: Jk
        }),
        children: [Jk && (0, dG.jsx)(ZH.d, {
          top: "0.25rem",
          right: "0.25rem"
        }), (0, dG.jsx)("div", {
          className: "DailyDropTileTitle",
          children: xk("dailyDrop:name")
        }), (0, dG.jsxs)("div", {
          className: "DailyDropTileArt",
          children: [(0, dG.jsx)(Hn.e, {
            className: "DailyDropTileBlock"
          }), (0, dG.jsxs)("div", {
            className: "DailyDropTileInfo SmallTextLight",
            children: [(0, dG.jsx)("span", {
              children: xk("dailyDrop:basicItems")
            }), " ", (0, dG.jsx)("span", {
              children: xk("dailyDrop:collected", {
                count: mk.collected.length,
                total: mk.total
              })
            })]
          })]
        }), "ready" === Gk.kind && (0, dG.jsx)(GG.k, {
          className: "DailyDropTileOpen",
          onClick: ck,
          loading: hk,
          children: xk("dailyDrop:open")
        }), "waiting" === Gk.kind && (0, dG.jsx)("div", {
          className: "DailyDropTileWait SmallTextBold",
          children: xk("dailyDrop:nextIn", {
            count: Gk.hours
          })
        })]
      })
    }
    var dn = Gk(3305);
    const Zn = Math.PI / 180;

    function jn(kk) {
      return kk / (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 24) * 2 * Math.PI
    }

    function Mn(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const Qk = (kk / (2 * Math.PI / Gk) % Gk + Gk) % Gk;
      let hk = null,
        ck = 1 / 0;
      for (let xk = 0; xk < Gk; xk++) {
        if (!mk[xk]) continue;
        const kk = Math.abs(xk - Qk),
          Hk = Math.min(kk, Gk - kk);
        Hk < ck && (hk = xk, ck = Hk)
      }
      return hk
    }

    function nn(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const Qk = Mn(kk, mk, Gk);
      if (null === Qk) return kk;
      const hk = jn(Qk, Gk) - kk;
      return kk + hk - 2 * Math.PI * Math.round(hk / (2 * Math.PI))
    }
    const en = 32;

    function Xn(kk) {
      if (0 === kk.width || 0 === kk.height) return !0;
      const mk = document.createElement("canvas");
      mk.width = en, mk.height = en;
      const Gk = mk.getContext("2d", {
        willReadFrequently: !0
      });
      if (!Gk) return !0;
      Gk.drawImage(kk, 0, 0, en, en);
      const {
        data: Qk
      } = Gk.getImageData(0, 0, en, en);
      for (let hk = 3; hk < Qk.length; hk += 4)
        if (Qk[hk] > 0) return !1;
      return !0
    }

    function Un(kk) {
      kk.width = 0, kk.height = 0
    }

    function gn() {
      return "hidden" === document.visibilityState
    }
    async function pn(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 1e3;
      for (;;) {
        await (gn() ? new Promise((kk => {
          const mk = () => {
            gn() || (document.removeEventListener("visibilitychange", mk), kk())
          };
          document.addEventListener("visibilitychange", mk)
        })) : Promise.resolve());
        const Gk = Math.min(mk(), 1e3);
        if (Gk <= 0) return null;
        const Qk = await kk.captureFrame(Gk);
        if (null !== Qk || !gn()) return null !== Qk && Xn(Qk) ? (Un(Qk), null) : Qk
      }
    }
    async function qn(kk, mk) {
      const Gk = performance.now();
      let Qk = 0,
        hk = gn() ? Gk : null;
      const ck = () => {
          gn() ? hk ??= performance.now() : null !== hk && (Qk += performance.now() - hk, hk = null)
        },
        xk = () => {
          const kk = performance.now();
          return 3e3 - (kk - Gk - Qk - (null === hk ? 0 : kk - hk))
        };
      document.addEventListener("visibilitychange", ck);
      try {
        let Gk = await pn(kk);
        for (; null === Gk && mk() && xk() > 0;) Gk = await pn(kk, xk);
        return Gk
      } finally {
        document.removeEventListener("visibilitychange", ck)
      }
    }

    function Cn(kk) {
      let {
        cosmetics: mk
      } = kk;
      return (0, dG.jsx)("div", {
        className: "DailyDropRevealHead",
        children: (0, dG.jsx)(LZ.c, {
          cosmetics: mk
        })
      })
    }

    function Rn(kk) {
      let {
        worn: mk,
        Vk: Gk,
        zk: hk,
        prompting: ck,
        className: xk
      } = kk;
      const {
        t: Hk
      } = (0, dk.F)(), Jk = (0, Qk.useRef)(null), [Zk, jk] = (0, Qk.useState)(null), [Mk, nk] = (0, Qk.useState)(!1), ek = (0, Qk.useMemo)((() => ({
        ...mk,
        [Gk]: hk
      })), [mk, Gk, hk]), Xk = (0, Qk.useRef)([]), Uk = (0, Qk.useRef)(null), gk = (0, Qk.useRef)(0), lk = (0, Qk.useRef)(null), pk = (0, Qk.useRef)(!0), qk = (0, Qk.useCallback)((() => {
        const kk = Uk.current,
          mk = Xk.current,
          Gk = Mn(gk.current, mk),
          Qk = null === Gk ? null : mk[Gk],
          hk = null === kk || void 0 === kk ? void 0 : kk.getContext("2d");
        kk && Qk && hk && (kk.width === Qk.width && kk.height === Qk.height || (kk.width = Qk.width, kk.height = Qk.height), hk.clearRect(0, 0, kk.width, kk.height), hk.drawImage(Qk, 0, 0))
      }), []);
      async function Ck(kk, mk) {
        const Gk = performance.now(),
          Qk = () => Jk.current === kk;
        let hk = 0;
        for (const ck of function() {
            let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24;
            const mk = [],
              Gk = new Set;
            for (let Qk = kk / 2; Qk >= 1 && Number.isInteger(Qk); Qk /= 2)
              for (let hk = 0; hk < kk; hk += Qk) Gk.has(hk) || (Gk.add(hk), mk.push(hk));
            for (let Qk = 0; Qk < kk; Qk++) Gk.has(Qk) || mk.push(Qk);
            return mk
          }()) {
          if (!Qk()) break;
          kk.turnCamera(jn(ck));
          const Gk = 0 === ck ? await qn(mk, Qk) : await pn(mk);
          if (!Qk()) {
            null !== Gk && Un(Gk);
            break
          }
          if (null !== Gk) Xk.current[ck] = Gk, hk++, 0 === ck && jk("stills");
          else if (0 === ck) break
        }
        hk > 0 && console.info(`Lucky Skin Block's Before: ${hk} stills in ${Math.round(performance.now()-Gk)} ms`)
      }

      function Rk(kk) {
        var mk, Gk;
        (null === (mk = lk.current) || void 0 === mk ? void 0 : mk.pointerId) === kk.pointerId && (lk.current = null, pk.current || (gk.current = nn(gk.current, Xk.current), qk(), null === (Gk = Jk.current) || void 0 === Gk || Gk.turnCamera(gk.current)))
      }(0, Qk.useEffect)((() => {
        "stills" === Zk && qk()
      }), [Zk, qk]), (0, Qk.useEffect)((() => () => {
        for (const kk of Xk.current) kk && Un(kk);
        Xk.current = []
      }), []);
      const Pk = ck,
        Lk = Pk ? {
          onPointerDown: kk => {
            null === lk.current && (kk.currentTarget.setPointerCapture(kk.pointerId), lk.current = {
              pointerId: kk.pointerId,
              startX: kk.clientX,
              startTurn: gk.current
            })
          },
          onPointerMove: kk => {
            const mk = lk.current;
            var Gk;
            null !== mk && mk.pointerId === kk.pointerId && (gk.current = mk.startTurn - (kk.clientX - mk.startX) * Zn, qk(), pk.current || null === (Gk = Jk.current) || void 0 === Gk || Gk.turnCamera(gk.current))
          },
          onPointerUp: Rk,
          onPointerCancel: Rk
        } : {};
      return (0, dG.jsxs)("div", {
        className: MQ()("DailyDropRevealFigures", {
          DailyDropRevealFiguresTurnable: Pk
        }, xk),
        children: [(0, dG.jsxs)("div", {
          className: "DailyDropRevealFigure",
          children: [(0, dG.jsxs)(eQ.c, {
            level: 2,
            surface: "card",
            className: "DailyDropRevealFigureArt",
            ...Lk,
            children: ["stills" === Zk && (0, dG.jsx)("canvas", {
              ref: Uk,
              className: "DailyDropRevealBeforeStill"
            }), "head" === Zk && (0, dG.jsx)(Cn, {
              cosmetics: mk
            }), null === Zk && (0, dG.jsx)(Bx.f, {
              outfit: mk
            })]
          }), (0, dG.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: Hk("dailyDrop:before")
          })]
        }), (0, dG.jsx)(QG.c, {
          name: "arrow-right",
          className: "DailyDropRevealArrow"
        }), (0, dG.jsxs)("div", {
          className: "DailyDropRevealFigure DailyDropRevealAfter",
          children: [(0, dG.jsxs)(eQ.c, {
            level: 2,
            surface: "card",
            className: "DailyDropRevealFigureArt",
            children: [(0, dG.jsx)("div", {
              className: MQ()("DailyDropRevealLive", {
                DailyDropRevealLiveDrawn: Mk
              }),
              children: (0, dG.jsx)(RZ.b, {
                ref: Jk,
                loadingCover: !1,
                onReady: () => {
                  var kk, Gk;
                  null === (kk = Jk.current) || void 0 === kk || kk.resetCamera(), null === (Gk = Jk.current) || void 0 === Gk || Gk.setAllCosmetics(mk)
                },
                onDrawn: () => {
                  requestAnimationFrame((() => {
                    !async function() {
                      const kk = Jk.current;
                      if (!kk) return;
                      const mk = kk.getDevTools();
                      try {
                        mk && await Ck(kk, mk)
                      } catch (ck) {
                        console.warn("Couldn't read the character preview for the Lucky Skin Block's Before", ck)
                      } finally {
                        pk.current = !1
                      }
                      if (Jk.current !== kk) return;
                      Xk.current[0] || (console.warn("The character preview gave no front still: the Lucky Skin Block's Before shows the head"), (0, Rh.u)("daily_drop.before_head", "no_front_still"), jk("head")), null === lk.current && (gk.current = nn(gk.current, Xk.current)), kk.turnCamera(gk.current), qk(), kk.updateCosmetic(Gk, hk);
                      const Qk = new Promise((kk => {
                        setTimeout(kk, 1e4)
                      }));
                      await Promise.race([kk.ensureReadyForCapture(Gk), Qk]).catch((kk => {
                        console.error("Failed to draw the Lucky Skin Block's piece on the character preview", kk)
                      })), Jk.current === kk && nk(!0)
                    }()
                  }))
                }
              })
            }), !Mk && (0, dG.jsx)(Bx.f, {
              outfit: ek
            }), (0, dG.jsx)("div", {
              className: "DailyDropRevealTurn",
              ...Lk
            })]
          }), (0, dG.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: Hk("dailyDrop:after")
          })]
        })]
      })
    }
    const Pn = {
        closed: "opening",
        opening: "revealed",
        revealed: "shrinking",
        shrinking: "equip",
        equip: "equip",
        remind: "remind"
      },
      Ln = {
        opening: 900,
        shrinking: 700
      };

    function In(kk) {
      let {
        drop: mk,
        onClose: Gk
      } = kk;
      const {
        t: hk
      } = (0, dk.F)(), {
        userContext: xk
      } = (0, ck.b)(), {
        state: Hk,
        view: Jk
      } = (0, Rh.A)(), [Zk, jk] = (0, Qk.useState)("closed"), [Mk] = (0, Qk.useState)((() => ({
        ...xk.getPlayerCosmetics()
      }))), [Xk] = (0, Qk.useState)((() => (0, Rh.j)(mk, Mk))), [Uk, lk] = (0, Qk.useState)(!1), [pk, qk] = (0, Qk.useState)(!1), [Ck] = (0, Qk.useState)((() => null === Hk ? Promise.resolve(null) : Ih(Hk))), [Rk, Pk] = (0, Qk.useState)(null), ik = (0, BQ.b)(), {
        gameState: Ik
      } = (0, nk.o)(["gameState"]);
      async function Tk() {
        const kk = await Ck;
        ik.current && (null === kk ? (Gk(), async function(kk) {
          let mk = null;
          try {
            const Gk = await ih();
            null === kk || kk.remindersOn || null !== Lk.j.getItem(Gk) || (mk = Gk)
          } catch (Qk) {
            console.error("Failed to tell whether Lucky Skin Block reminders were ever chosen:", Qk)
          }
          if (null === mk) return void await (0, Ph.j)("dailyDrop");
          const Gk = mk;
          await (0, Ph.j)("dailyDrop", {
            copy: {
              title: "mobilePushNotifications:optInTitle",
              subtitle: "mobilePushNotifications:offerSubtitleDailyDrop"
            },
            onAllow: () => {
              Lk.j.setItem(Gk, !0), vh(null)
            }
          })
        }(Hk)) : ((0, Ph.g)(), Pk(kk), jk("remind")))
      }

      function vk(kk) {
        null !== Rk && function(kk, mk) {
          Lk.j.setItem(kk.askedKey, !0), (0, qh.i)(), (0, Rh.u)("daily_drop.remind", mk ? "yes" : "no"), mk && vh(kk.requester)
        }(Rk, kk), Gk()
      }(0, Qk.useEffect)((() => {
        (0, Rh.u)("daily_drop.reveal_step", Zk)
      }), [Zk]), (0, Qk.useEffect)((() => {
        const kk = Ln[Zk];
        if (void 0 === kk) return;
        const mk = setTimeout((() => {
          jk(Pn[Zk])
        }), kk);
        return () => {
          clearTimeout(mk)
        }
      }), [Zk]);
      const Sk = hk(`dailyDrop:kind_${Xk.Vk}`),
        uk = Hk && hk("dailyDrop:collected", {
          count: Hk.collected.length,
          total: Hk.total
        }),
        Dk = "revealed" === Zk || "shrinking" === Zk,
        ak = "equip" !== Zk && "remind" !== Zk;
      return (0, dG.jsx)(sx.b, {
        className: "DailyDropRevealScreen",
        close: "remind" === Zk ? () => {
          vk(!1)
        } : Gk,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        children: (0, dG.jsxs)(eQ.c, {
          level: 3,
          size: "large",
          surface: "panel",
          className: MQ()("DailyDropReveal", {
            DailyDropRevealOpening: "opening" === Zk,
            DailyDropRevealShrinking: "shrinking" === Zk,
            DailyDropRevealFiguresShown: "shrinking" === Zk || "equip" === Zk || "remind" === Zk
          }),
          children: [(0, dG.jsxs)("div", {
            className: "DailyDropRevealStage",
            children: [(0, dG.jsx)(Rn, {
              className: "DailyDropRevealStageFigures",
              worn: Mk,
              Vk: Xk.Vk,
              zk: Xk.zk,
              prompting: !ak
            }), ("closed" === Zk || "opening" === Zk) && (0, dG.jsx)(Hn.e, {
              className: "DailyDropRevealBlock",
              open: "opening" === Zk
            }), Dk && (0, dG.jsx)("div", {
              className: "DailyDropRevealPiece",
              children: (0, dG.jsx)("img", {
                src: `/textures/charSkins/previews/${(0,dn.h)(Xk.Vk,Xk.zk).previewTex}.png`,
                alt: Sk,
                draggable: !1
              })
            })]
          }), ak && (0, dG.jsxs)(dG.Fragment, {
            children: [(0, dG.jsxs)("div", {
              className: "DailyDropRevealCaption",
              children: [(0, dG.jsx)("div", {
                className: "DailyDropRevealTitle SmallTextBold",
                children: Dk ? Sk : hk("dailyDrop:name")
              }), "closed" === Zk && (0, dG.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: hk("dailyDrop:tapToOpen")
              }), "revealed" === Zk && (0, dG.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: hk("dailyDrop:tapToContinue")
              })]
            }), (0, dG.jsx)("button", {
              type: "button",
              className: "DailyDropRevealTap",
              "data-pad-default-focus": !0,
              "aria-label": hk("closed" === Zk ? "dailyDrop:tapToOpen" : "dailyDrop:tapToContinue"),
              onClick: () => {
                jk(Pn[Zk])
              }
            })]
          }), "equip" === Zk && (0, dG.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, dG.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: Sk
            }), (0, dG.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: hk("dailyDrop:equipQuestion")
            }), (0, dG.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, dG.jsx)(GG.d, {
                className: "DailyDropRevealButton",
                disabled: Uk,
                touchPressOn: "pointerup",
                onClick: () => {
                  (0, Rh.u)("daily_drop.not_now", mk), Tk()
                },
                children: hk("dailyDrop:notNow")
              }), (0, dG.jsx)(GG.d, {
                className: "DailyDropRevealButton",
                loading: Uk,
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  !async function() {
                    (0, Rh.u)("daily_drop.equip", mk), lk(!0), qk(!1);
                    try {
                      await (0, Rh.f)(xk, Xk.Vk, Xk.zk)
                    } catch (kk) {
                      return console.error("Failed to equip the Lucky Skin Block's piece", kk), lk(!1), void qk(!0)
                    }
                    await Tk()
                  }()
                },
                children: hk("dailyDrop:equip")
              })]
            }), pk && (0, dG.jsx)("div", {
              className: "DailyDropRevealError SmallTextBold",
              children: hk("dailyDrop:equipFailed")
            }), !(0, nk.e)(Ik) && (0, dG.jsxs)(uQ.b, {
              disabled: Uk,
              onClick: () => {
                var kk;
                (0, Rh.u)("daily_drop.customise", mk), kk = Xk.Vk, (0, zx.b)(), bh.l.Ij(Fx, kk), ek.f.openPage(gk.p.CUSTOMISATION), Gk()
              },
              children: [hk("dailyDrop:customise"), " ", (0, dG.jsx)(QG.c, {
                name: "arrow-right",
                className: "DailyDropRevealCustomiseArrow"
              })]
            }), uk && (0, dG.jsxs)("div", {
              className: "DailyDropRevealProgress SmallTextLight",
              children: [uk, "waiting" === (null === Jk || void 0 === Jk ? void 0 : Jk.kind) && ` \xb7 ${hk("dailyDrop:nextInInline",{count:Jk.hours})}`]
            })]
          }), "remind" === Zk && (0, dG.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, dG.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: hk("dailyDrop:remindTitle")
            }), (0, dG.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: hk("dailyDrop:remindSubtitle")
            }), (0, dG.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, dG.jsx)(GG.d, {
                className: "DailyDropRevealButton",
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  vk(!1)
                },
                children: hk("dailyDrop:remindNo")
              }), (0, dG.jsx)(GG.k, {
                className: "DailyDropRevealButton",
                touchPressOn: "pointerup",
                onClick: () => {
                  vk(!0)
                },
                children: hk("dailyDrop:remindYes")
              })]
            })]
          })]
        })
      })
    }

    function Tn() {
      return (0, tG.c)(am.db, null !== Xm.appBridge.appHello && null === (0, mQ.appHelloStore)())
    }

    function vn() {
      const {
        t: kk
      } = (0, dk.F)();
      return Tn() ? (0, dG.jsx)("div", {
        className: "StoreAppUpdateLine SmallTextLight",
        children: kk("dailyDrop:updateAppToBuy")
      }) : null
    }

    function Sn(kk, mk) {
      const {
        t: Gk
      } = (0, dk.F)(), hk = function(kk, mk) {
        const {
          state: Gk,
          view: hk
        } = (0, Rh.A)(), [ck, xk] = (0, Qk.useState)(!1), [Hk, Jk] = (0, Qk.useState)(!1), [dk, Zk] = (0, Qk.useState)(null), jk = (0, Qk.useRef)(null), Mk = (0, Qk.useRef)(!1), nk = mk && "ready" === (null === hk || void 0 === hk ? void 0 : hk.kind);
        (0, Qk.useEffect)((() => {
          kk ? nk && !Mk.current && (Mk.current = !0, (0, Rh.u)("daily_drop.shown", "tile")) : Mk.current = !1
        }), [kk, nk]), (0, Qk.useEffect)((() => {
          kk || (pk(), Jk(!1))
        }), [kk]);
        const Xk = kk && null === dk && !(0, Rh.s)(hk);
        (0, Qk.useEffect)((() => {
          Xk && ek.f.openPage(gk.p.CUSTOMISATION)
        }), [Xk]);
        const Uk = (0, Qk.useRef)(!1),
          lk = (0, Qk.useRef)(kk);

        function pk() {
          null !== jk.current && (jk.current = null, Zk(null))
        }
        return lk.current = kk, {
          state: Gk,
          view: hk,
          claiming: ck,
          claimFailed: Hk,
          reveal: dk,
          open: async function() {
            if (!Uk.current) {
              Uk.current = !0, xk(!0), Jk(!1);
              try {
                const {
                  state: kk,
                  drop: mk
                } = await (0, Rh.c)();
                if (null === kk || null === mk) return;
                if (!lk.current) return;
                (0, Rh.u)("daily_drop.open", mk), jk.current = {
                  state: kk,
                  drop: mk
                }, Zk(jk.current)
              } catch (kk) {
                console.error("Failed to claim the Lucky Skin Block", kk), lk.current && Jk(!0)
              } finally {
                Uk.current = !1, xk(!1)
              }
            }
          },
          closeReveal: pk
        }
      }(kk, mk);
      return {
        shown: (0, Rh.s)(hk.view) || null !== hk.reveal,
        tile: hk.state && hk.view && (0, dG.jsx)(Jn, {
          state: hk.state,
          view: hk.view,
          claiming: hk.claiming,
          onOpen: hk.open
        }),
        claimFailed: hk.claimFailed && (0, dG.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: Gk("dailyDrop:claimFailed")
        }),
        reveal: hk.reveal && (0, dG.jsx)(In, {
          drop: hk.reveal.drop,
          onClose: hk.closeReveal
        })
      }
    }

    function un(kk) {
      let {
        show: mk
      } = kk;
      const Gk = Sn(mk, mk);
      return (0, sG.C)(mk && Gk.shown, (0, sG.G)(), (kk => {
        (0, Rh.u)("daily_drop.store_only_open", kk)
      })), mk && Gk.shown ? (0, dG.jsx)(mG.d, {
        className: "Store",
        children: (0, dG.jsxs)("div", {
          className: "StoreScroller StoreDailyDropOnly",
          children: [Gk.claimFailed, Gk.tile && (0, dG.jsxs)("div", {
            className: "StoreDailyDropOnlyTile",
            children: [Gk.tile, (0, dG.jsx)(vn, {})]
          }), Gk.reveal]
        })
      }) : null
    }
    var Dn = Gk(2063),
      an = Gk(5479),
      wn = Gk(6769),
      En = Gk(1533);

    function Yn(kk) {
      let {
        close: mk
      } = kk;
      const {
        t: Gk
      } = (0, dk.F)(), [hk, ck] = (0, Qk.useState)(!1), xk = (Hk = window.location.origin, Jk = Gk("giftCard:heading"), {
        link: `${Hk}${Dn.f}`,
        text: Jk
      });
      var Hk, Jk;
      return (0, dG.jsxs)("div", {
        className: "GiftCardExitPrompt",
        children: [(0, dG.jsx)(En.d, {
          children: Gk("giftCardExitPrompt:title")
        }), (0, dG.jsx)("div", {
          className: "GiftCardExitPromptText",
          children: Gk("giftCardExitPrompt:text")
        }), (0, dG.jsxs)("div", {
          className: "GiftCardExitPromptActions",
          children: [(0, dG.jsxs)(GG.k, {
            className: "GiftCardExitPromptView",
            padDefaultFocus: !0,
            onClick: () => {
              (0, bM.c)(), mk()
            },
            children: [Gk("giftCardExitPrompt:view"), " ", (0, dG.jsx)(QG.c, {
              name: "arrow-up-right-from-square"
            })]
          }), (0, dG.jsx)(an.d, {
            getLink: () => xk.link,
            shareText: xk.text,
            label: kk => kk ? (0, dG.jsxs)(dG.Fragment, {
              children: [(0, dG.jsx)(QG.c, {
                name: "up-from-bracket"
              }), " ", Gk("giftCardExitPrompt:share")]
            }) : (0, dG.jsxs)(dG.Fragment, {
              children: [(0, dG.jsx)(QG.c, {
                name: "copy"
              }), " ", Gk("giftCardExitPrompt:copyLink")]
            })
          })]
        }), (0, dG.jsxs)("label", {
          className: "GiftCardExitPromptNever SmallTextLight",
          children: [(0, dG.jsx)(wn.d, {
            checked: hk,
            onChange: kk => {
              var mk;
              mk = kk.target.checked, ck(mk), (0, tM.l)(mk)
            }
          }), Gk("giftCardExitPrompt:neverAgain")]
        }), (0, dG.jsx)(GG.S, {
          className: "GiftCardExitPromptCancel",
          onClick: mk,
          children: Gk("general:cancel")
        })]
      })
    }

    function On(kk) {
      const mk = (0, OM.m)(),
        Gk = (0, Qk.useRef)(null);
      (0, Qk.useEffect)((() => {
        if (kk) return void(Gk.current = (0, tM.f)());
        const Qk = Gk.current;
        if (null === Qk) return;
        Gk.current = null;
        const hk = () => {
            var kk, mk;
            return "pause" === (null !== (kk = null === (mk = (0, Xk.G)(nk.b.get("menuStack"))) || void 0 === mk ? void 0 : mk.kind) && void 0 !== kk ? kk : "pause")
          },
          ck = () => (0, nk.e)(nk.b.get("gameState")),
          xk = (0, tM.r)(Date.now());
        (0, tM.e)({
          giftCardsInStore: mk,
          menuClosed: hk(),
          inGame: ck(),
          idleVisit: (0, tM.t)(Qk) && "giftCardRedeem" !== (0, sG.j)(),
          ...(0, tM.k)(),
          today: xk
        }) && function(kk) {
          if (!(0, GM.k)(window.location.pathname)) return void kk();
          let mk = 0;
          const Gk = () => {
            mk++, (0, GM.k)(window.location.pathname) && mk < 60 ? requestAnimationFrame(Gk) : ((0, GM.k)(window.location.pathname) && console.warn("Store: its URL stayed after it closed"), requestAnimationFrame(kk))
          };
          requestAnimationFrame(Gk)
        }((() => {
          hk() && !ck() && (0, tM.k)().lastShownDay !== xk && ((0, tM.o)(xk), aG.NotificationProvider.showCustomPopup({
            body: kk => (0, dG.jsx)(Yn, {
              close: kk
            }),
            disableExitButton: !0,
            unlockPointerKey: "GiftCardExitPrompt"
          }))
        }))
      }), [kk])
    }
    var Kn = Gk(4623),
      bn = Gk(5044),
      tn = Gk(39269),
      Bn = Gk(39279);

    function Nn(kk) {
      let {
        view: mk,
        highlight: Gk,
        scrollSignal: hk,
        onScrolledIntoView: ck
      } = kk;
      const {
        t: xk
      } = (0, dk.F)(), {
        purchaseUnderWay: Hk,
        notice: Jk,
        needsLogin: Zk,
        buyPack: jk
      } = (0, Bn.h)("banner");
      (0, Kn.S)(mk.arm, "banner");
      const Mk = (0, Qk.useRef)(null);
      return (0, Qk.useEffect)((() => {
        var kk;
        hk > 0 && (null === (kk = Mk.current) || void 0 === kk || kk.scrollIntoView({
          block: "nearest"
        }), ck())
      }), [hk]), (0, dG.jsxs)(eQ.c, {
        level: 3,
        size: "medium",
        ref: Mk,
        className: "NewPlayerDealBanner",
        children: [(0, dG.jsxs)("div", {
          className: "NewPlayerDealBannerHead",
          children: [(0, dG.jsx)("div", {
            className: "NewPlayerDealBannerTitle",
            children: xk("newPlayerDeal:title")
          }), (0, dG.jsx)(tn.c, {
            endsAt: mk.endsAt
          })]
        }), (0, dG.jsx)(tn.f, {
          view: mk,
          needsLogin: Zk,
          busy: Hk,
          highlight: Gk,
          onBuy: kk => {
            jk(mk, kk)
          }
        }), (0, dG.jsx)(bn.c, {
          notice: Jk,
          className: "SmallTextBold NewPlayerDealNotice",
          boxed: !0
        })]
      })
    }
    Gk(39274);
    var Wn = Gk(4626);

    function Vn(kk) {
      let {
        wallet: mk,
        close: Gk
      } = kk;
      const {
        t: Qk
      } = (0, dk.F)();
      return (0, dG.jsxs)("div", {
        className: "NewPlayerDealGiftNotice",
        children: [(0, dG.jsxs)("div", {
          className: "NewPlayerDealGiftNoticeRows",
          children: [(0, dG.jsx)("span", {
            children: Qk("newPlayerDeal:giftable")
          }), (0, dG.jsx)(IQ.f, {
            amount: (0, wG.getGiftableBalance)(mk)
          }), (0, dG.jsx)("span", {
            children: Qk("newPlayerDeal:ungiftable")
          }), (0, dG.jsx)(IQ.f, {
            amount: mk.ungiftable
          })]
        }), (0, dG.jsx)("div", {
          className: "NewPlayerDealGiftNoticeWhy",
          children: Qk("newPlayerDeal:ungiftableWhy")
        }), (0, dG.jsx)(GG.k, {
          className: "NewPlayerDealGiftNoticeOk",
          onClick: Gk,
          children: Qk("general:ok")
        })]
      })
    }

    function zn(kk) {
      aG.NotificationProvider.showCustomPopup({
        body: mk => (0, dG.jsx)(Vn, {
          wallet: kk,
          close: mk
        }),
        middleScreenPopupClassName: "NewPlayerDealGiftNoticePopup",
        disableExitButton: !0
      })
    }
    const An = {
        kind: "board"
      },
      yn = {
        display: "none"
      };
    let Fn = !1;
    (0, sG.w)(kn.prefetchStoreOffers);
    const fn = (0, Qk.memo)((function(kk) {
      var mk, Gk;
      let {
        show: hk
      } = kk;
      const {
        t: xk
      } = (0, dk.F)(), {
        userContext: Hk
      } = (0, ck.b)(), Jk = (0, mQ.usePurchasesAllowed)(), Zk = Hk !== Hm.NULL_USER_CONTEXT, jk = (0, oj.l)(Hk, hk), [Mk, Xk] = (0, nj.d)(), {
        pageTabs: Uk
      } = (0, Qk.useContext)(kG.h), {
        page: gk,
        urlMode: lk,
        goTo: pk
      } = (0, Rj.f)(), qk = function(kk) {
        return "superRank" === kk.kind ? "superRank" : "pack" === kk.kind ? kk.pack : null
      }(gk), {
        gameState: Ck
      } = (0, nk.o)(["gameState"]), Rk = (0, ek.i)(), Pk = "landingPage" === Ck;
      Tj(hk && Rk && Pk, "pack" === gk.kind), (0, VG.j)(hk), On(hk);
      const Lk = (0, OM.m)();
      (0, Qk.useEffect)((() => {
        Rk && (0, kn.prefetchStoreOffers)(Pk)
      }), [Rk, Pk]), (0, Qk.useEffect)((() => {
        Rk && !hk && Pk && (0, vj.t)()
      }), [Rk, hk, Pk]);
      const [ik, Ik] = (0, Qk.useState)(0), Tk = (0, Qk.useRef)(0), [vk, Sk] = (0, Qk.useState)(null), [uk, Dk] = (0, Qk.useState)(null), [ak, wk] = (0, Qk.useState)(null), [Yk, Ok] = (0, Qk.useState)(null), [Kk, bk] = (0, Qk.useState)(0), tk = (0, Qk.useRef)(null), Bk = (0, Qk.useRef)(null), [Nk, Wk] = (0, Qk.useState)(!1), Vk = (0, Qk.useRef)(null), zk = (0, Qk.useRef)(null), Ak = (0, Qk.useRef)(null), yk = (0, Qk.useRef)(null), Fk = (0, Qk.useRef)(!1), fk = (0, sG.G)(), rk = (0, Qk.useRef)(0);

      function sk() {
        Ik((kk => kk + 1))
      }(0, Qk.useEffect)((() => {
        if (hk) {
          if (Fn = !0, (0, sG.o)(), fk && fk.seq !== rk.current) {
            var kk;
            rk.current = fk.seq, "loginResume" !== fk.source && (0, sG.A)();
            const mk = (0, sG.e)(fk);
            lk || pk(mk), Ok(null !== (kk = fk.highlight) && void 0 !== kk ? kk : null);
            const Gk = "newPlayerDeal" === fk.source || "loginResume" === fk.source && void 0 !== fk.highlight && (0, Kn.h)(Hk).includes(fk.highlight);
            bk((kk => Gk ? kk + 1 : 0)), Dk(null), "gift" === fk.mode && fk.giftRecipientName ? jk.choose(fk.giftRecipientName, "prefilled") : jk.clear(), "gift" !== fk.mode || fk.giftRecipientName || sk()
          }
        } else bk(0)
      }), [hk, fk]), (0, sG.C)(hk, fk, (kk => {
        (0, Ek.reportAnalyticsClick)({
          id: "store.open",
          value: kk
        })
      }));
      const km = (0, Kn.P)(),
        mm = null !== Yk && null === km && null === (0, Kn.k)((0, Kn.e)(Hk)) && (0, Kn.h)(Hk).includes(Yk);
      (0, Qk.useEffect)((() => {
        if (!Yk) return;
        const kk = setTimeout((() => {
          Ok(null)
        }), mm ? 15e3 : 4e3);
        return () => {
          clearTimeout(kk)
        }
      }), [Yk, mm]), (0, Qk.useLayoutEffect)((() => {
        if (!hk) return Ak.current = null, void(yk.current = null);
        var kk, mk;
        if (qk) return Ak.current = qk, void(null === (kk = Bk.current) || void 0 === kk || null === (mk = kk.querySelector(".StoreDetailBackButton, .CosmeticShopDetailBackButton")) || void 0 === mk || mk.focus());
        const Gk = tk.current;
        if (Gk && Ak.current) {
          const kk = yk.current;
          null !== kk && (Gk.scrollTop = kk);
          const mk = Gk.querySelector(`[data-store-item="${Ak.current}"]`);
          if (mk) {
            const Qk = mk.getBoundingClientRect(),
              hk = Gk.getBoundingClientRect();
            mk.focus({
              preventScroll: null !== kk && Qk.bottom > hk.top && Qk.top < hk.bottom
            })
          }
          Ak.current = null
        }
      }), [qk, hk]), (0, Qk.useEffect)((() => {
        Dk(null)
      }), [jk.query, qk]), (0, Qk.useEffect)((() => {
        if (!ak) return;
        const kk = setTimeout((() => {
          wk(null)
        }), 8e3);
        return () => {
          clearTimeout(kk)
        }
      }), [ak]);
      const Gm = Hk.superRankInfo,
        Qm = Hk.getOwnedCosmeticPacks(),
        hm = (0, Cj.p)(jk.query),
        cm = (0, Cj.f)({
          mode: hm,
          playerKnown: Zk,
          superRankInfo: Gm,
          soldTierId: (0, TG.t)(Date.now()).product.tierId,
          now: Date.now(),
          ownedPacks: Qm,
          packs: ej.v,
          recipient: jk.recipient
        }),
        xm = Hk.isLoggedIn();
      (0, Qk.useEffect)((() => {
        if (!xm || !hk) return;
        const kk = (0, Kn.h)(Hk),
          mk = (0, sG.A)((mk => !0 !== mk.newPlayerDeal && !kk.includes(mk.item))),
          Gk = mk && (0, Cj.l)(mk, ej.v);
        mk && Gk && ((0, Ek.reportAnalyticsClick)({
          id: "store.login_resume",
          value: mk.item
        }), (0, sG.p)(Gk))
      }), [xm, hk]);
      const Jm = hk && "gift" === hm,
        dm = (0, Qk.useRef)(Jm);
      dm.current = Jm;
      const Zm = "none" !== jk.recipient.status,
        jm = (0, Qk.useRef)(!1);
      (0, Qk.useEffect)((() => {
        Jm ? Zm && !jm.current && (jm.current = !0, async function(kk) {
          var mk;
          if ("gift" === (null === (mk = (0, Wn.p)()) || void 0 === mk ? void 0 : mk.show)) return void zn(Wn.e);
          const Gk = await (0, wG.getPremiumCurrencyWallet)();
          null !== Gk && Gk.ungiftable > 0 && kk() && zn(Gk)
        }((() => dm.current))) : jm.current = !1
      }), [Jm, Zm]);
      const Mm = (0, Cj.q)({
        superRankDaysLeft: cm.superRankDaysLeft,
        openedThisSession: Fn || hk,
        seenNewItems: (0, sG.k)()
      });
      (0, Qk.useEffect)((() => {
        (0, sG.y)(Mm)
      }), [Mm]);
      const nm = "self" === hm,
        em = Sn(hk, hk && nm && "board" === gk.kind);
      if (!hk || !Jk) return Nk && Wk(!1), null;
      const Xm = Xk > Mk,
        Um = Xm && Mk <= 700,
        gm = !Um && Xk <= 420,
        lm = "gift" === hm ? (0, Cj.k)(jk.recipient) : null,
        pm = null !== vk,
        qm = "gift" === hm ? {
          name: lm,
          cosmetics: jk.recipientCosmetics,
          gift: !0
        } : {
          name: Zk && Hk.getPlayerName() || null,
          cosmetics: Hk.getPlayerCosmetics(),
          gift: !1
        };

      function Cm(kk, mk) {
        (0, Ek.reportAnalyticsClick)({
          id: "store.purchase_done",
          value: `${mk?"gift":"self"}:${kk}`
        }), mk && (jk.recordGift(mk.name, kk), om(mk))
      }

      function om(kk) {
        (0, oj.j)({
          name: kk.name,
          cosmetics: kk.cosmetics
        }), pk(An), wk((mk => {
          var Gk;
          return {
            name: kk.name,
            seq: (null !== (Gk = null === mk || void 0 === mk ? void 0 : mk.seq) && void 0 !== Gk ? Gk : 0) + 1
          }
        }))
      }
      async function Rm(kk) {
        var mk, Gk;
        if (Fk.current) return;
        Dk(null), Ok(null);
        const Qk = "gift" === hm ? {
          name: (0, Cj.k)(jk.recipient),
          cosmetics: jk.recipientCosmetics
        } : null;
        if (Qk && !Qk.name) return void sk();
        const hk = "superRank" === kk ? (0, TG.t)(Date.now()).id : (0, Xj.b)(kk),
          ck = (0, sG.j)();
        Fk.current = !0;
        const xk = await (0, pj.f)(hk, null !== (mk = null === Qk || void 0 === Qk ? void 0 : Qk.name) && void 0 !== mk ? mk : null, XG.f, ck);
        if (Fk.current = !1, !xk) return;
        Sk(kk);
        const Hk = await wG.premiumCurrencyWalletStore.purchase(hk, null !== (Gk = null === Qk || void 0 === Qk ? void 0 : Qk.name) && void 0 !== Gk ? Gk : null, xk, ck);
        if (Sk(null), Hk) return Hk === Uj.g.rankTierNotSold && (0, VG.d)(hk), void Dk(Hk);
        Cm(kk, Qk), Qk ? (0, qj.i)(xk) : (0, xn.d)(hk)
      }
      const Pm = MQ()("Store", {
        StoreGift: "gift" === hm,
        StorePortrait: Um,
        StoreCompact: gm
      });
      let Lm = null;
      if ("pack" === gk.kind) {
        const kk = gk.pack,
          mk = cm.packs.find((mk => mk.pack === kk)),
          Gk = "error" === jk.recipient.status ? jk.recipient.error : null,
          Qk = null !== uk && void 0 !== uk ? uk : Gk;
        Lm = (0, dG.jsx)(mG.d, {
          ref: Bk,
          className: "CosmeticShopContainer",
          clearFoot: !0,
          children: (0, dG.jsx)(lj.e, {
            pack: kk,
            onBack: () => {
              pk(An)
            },
            onPurchased: () => {
              Cm(kk, null)
            },
            giftCta: mk && (0, dG.jsx)(Ej.f, {
              state: "gift" === hm ? mk.state : "needsRecipient",
              item: kk,
              price: (im = kk, "superRank" === im ? (0, TG.t)(Date.now()).price : (0, Xj.d)(im)),
              busy: pm,
              onAct: () => {
                Rm(kk)
              },
              onNeedRecipient: () => {
                Vk.current ? Vk.current.focus() : zk.current ? zk.current.open() : (pk(An), sk())
              },
              highlight: Yk === kk
            }),
            giftNote: Qk && xk(Qk),
            recipientInput: (0, dG.jsx)(wj, {
              giftRecipient: jk,
              selfName: Zk ? Hk.getPlayerName() : "",
              inputRef: Vk,
              pickerRef: zk
            }),
            onBuyForYourself: jk.clear,
            ownedPacks: Qm,
            startAsGift: "gift" === hm,
            highlightCta: Yk === kk
          }, kk)
        })
      }
      var im;
      "superRank" === gk.kind && null !== cm.superRank && (Lm = (0, dG.jsx)(mG.d, {
        ref: Bk,
        className: MQ()(Pm, "StoreDetailView"),
        clearFoot: !0,
        children: (0, dG.jsx)(Qn, {
          state: cm.superRank.state,
          daysLeft: cm.superRankDaysLeft,
          wearer: qm,
          mode: hm,
          giftName: lm,
          busy: pm,
          highlight: "superRank" === Yk,
          purchaseError: uk,
          onBack: () => {
            pk(An)
          },
          onChooseRecipient: () => {
            pk(An), sk()
          },
          onAct: () => {
            Rm("superRank")
          }
        })
      }));
      const Im = null === Lm;
      if (Im && !Nk && Wk(!0), !Im && !Nk) return Lm;
      const Tm = (0, dG.jsx)(Sj.e, {
        selfName: Zk ? Hk.getPlayerName() : "",
        giftRecipient: jk,
        suggestionsVersion: null !== (mk = null === ak || void 0 === ak ? void 0 : ak.seq) && void 0 !== mk ? mk : 0,
        pulseSignal: Im ? ik : 0,
        focusedSignalRef: Tk,
        disabled: pm || !Zk,
        self: Lk ? "menu" : "radio",
        onAskForName: sk
      });
      return (0, dG.jsxs)(dG.Fragment, {
        children: [Lm, (0, dG.jsx)(mG.d, {
          className: Pm,
          style: Im ? void 0 : yn,
          children: (0, dG.jsxs)("div", {
            ref: tk,
            className: "StoreScroller",
            onScroll: kk => {
              Im && (yk.current = kk.currentTarget.scrollTop)
            },
            children: [(Xm || Uk) && Tm, !Xm && !Uk && Im && (0, dG.jsx)(kG.g, {
              children: (0, dG.jsx)("div", {
                className: MQ()("StoreBarControls", {
                  StoreCompact: gm
                }),
                children: Tm
              })
            }), ak && (0, dG.jsxs)(eQ.c, {
              level: 3,
              className: "StoreNotice StoreNoticeGiftSent",
              onClick: () => {
                wk(null)
              },
              children: [(0, dG.jsx)(gj.c, {
                showSignal: ak.seq
              }), Cj.e, " ", xk("store:giftSent", {
                name: ak.name
              })]
            }, ak.seq), !ak && uk && (0, dG.jsx)("div", {
              className: "StoreNotice StoreNoticeError",
              children: xk(uk)
            }), nm && em.claimFailed, (0, dG.jsx)(AM, {
              layout: cm,
              hidden: !Im,
              mountAtOnce: null !== Ak.current,
              bundleGift: "gift" === hm ? {
                recipientName: lm,
                lookingUp: "pending" === jk.recipient.status,
                busy: pm,
                onNeedRecipient: sk,
                onSent: kk => {
                  (0, Ek.reportAnalyticsClick)({
                    id: "store.purchase_done",
                    value: "gift:superGems"
                  }), om({
                    name: kk,
                    cosmetics: jk.recipientCosmetics
                  })
                }
              } : null,
              superRankTotalDays: (0, Cj.r)(Gm),
              busy: pm,
              highlightItem: Yk,
              onOpen: function(kk) {
                (0, Ek.reportAnalyticsClick)({
                  id: "store.item_open",
                  value: kk
                }), pk((0, sG.f)(kk))
              },
              onAct: Rm,
              onNeedRecipient: sk,
              dailyDropTile: nm && em.tile,
              rankWearer: qm,
              portrait: Um,
              memberCoresShown: "self" === hm && Pk,
              dealPackCount: null !== (Gk = null === km || void 0 === km ? void 0 : km.packs.length) && void 0 !== Gk ? Gk : 0,
              dealBanner: "self" === hm && null !== km && (0, dG.jsx)(Nn, {
                view: km,
                highlight: Yk,
                scrollSignal: Kk,
                onScrolledIntoView: () => {
                  bk(0)
                }
              })
            }), em.reveal]
          })
        })]
      })
    }));
    var rn = Gk(12715),
      sn = Gk(5752),
      ke = Gk(3094),
      me = Gk(4961),
      Ge = Gk(1770),
      Qe = Gk(5421),
      he = Gk(5678),
      ce = Gk(5560);

    function xe(kk) {
      let {
        children: mk
      } = kk;
      const {
        t: Gk
      } = (0, dk.F)();
      return (0, dG.jsxs)(he.d, {
        className: "SocialMenuBox SocialMenuParty",
        children: [(0, dG.jsx)(ce.e, {
          label: (0, dG.jsxs)(dG.Fragment, {
            children: [(0, dG.jsx)(QG.c, {
              name: "user-group"
            }), " ", Gk("socialBar:party")]
          })
        }), (0, dG.jsx)(Qe.e, {}), mk]
      })
    }
    var He = Gk(5550),
      Je = Gk(5426),
      de = Gk(5579),
      Ze = Gk(5669),
      je = Gk(5596),
      Me = Gk(5449),
      ne = Gk(4179),
      ee = Gk(3044),
      Xe = Gk(3149),
      Ue = Gk(2645),
      ge = Gk(5543),
      le = Gk(5536),
      pe = Gk(3222),
      qe = Gk(1204);

    function Ce(kk) {
      hQ.d.removeFriendFromState(kk)
    }

    function oe(kk) {
      let {
        friends: mk,
        loading: Gk,
        followsLeader: Qk,
        showHiddenLocationWarning: hk
      } = kk;
      const {
        t: xk
      } = (0, dk.F)(), {
        userContext: Hk
      } = (0, ck.b)();
      return (0, dG.jsxs)(he.d, {
        className: "SocialMenuBox SocialMenuFriends",
        children: [(0, dG.jsx)(ce.e, {
          label: (0, dG.jsxs)(dG.Fragment, {
            children: [(0, dG.jsx)(QG.c, {
              name: Ue.b
            }), " ", xk("socialBar:friends")]
          }),
          meta: (0, dG.jsxs)(dG.Fragment, {
            children: [(0, dG.jsx)(ce.b, {
              count: mk.length
            }), mk.length >= (0, uG.d)(Hk.getPlayerRanks()) && (0, dG.jsx)("span", {
              className: "SocialSectionTitleLimit",
              children: xk("socialBar:limitReached")
            })]
          })
        }), hk && (0, dG.jsxs)("div", {
          className: "SocialMenuHiddenLocationWarning",
          children: [(0, dG.jsx)("div", {
            className: "SocialMenuHiddenLocationWarningIcon",
            children: (0, dG.jsx)(QG.c, {
              name: "info-circle"
            })
          }), (0, dG.jsx)("div", {
            className: "SocialMenuHiddenLocationWarningText",
            children: xk("socialBar:locationIsHidden")
          })]
        }), Gk && (0, dG.jsx)("div", {
          className: "SocialMenuLoading",
          children: (0, dG.jsx)(hG.b, {})
        }), !Gk && 0 === mk.length && (0, dG.jsx)(Ze.c, {
          icon: "user-plus",
          children: xk("socialBar:noFriends")
        }), !Gk && mk.length > 0 && (0, dG.jsx)("div", {
          className: "PlayerRows",
          children: (0, dG.jsx)(mJ.c, {
            lazyLoadedClassName: "SocialMenuFriendsLazy",
            observerUpdateDeps: [mk],
            observerRoot: "SocialMenu",
            rootMargin: "300% 0px 300% 0px",
            settleScrolls: !0,
            widenAfterPaint: !0,
            children: mk.map(((kk, Gk) => (0, dG.jsx)(Je.g, {
              playerSocialPreview: kk,
              isFriend: !0,
              hideFriendBadge: !0,
              onFriendRemoved: Ce,
              zIndex: mk.length - Gk,
              children: (0, dG.jsx)(Je.c, {
                friend: kk,
                followsLeader: Qk,
                analyticsSurface: "social_menu"
              })
            }, `${kk.name}_${kk.isError}`)))
          })
        })]
      })
    }
    var Re = Gk(5524);

    function Pe(kk) {
      let {
        show: mk
      } = kk;
      return mk ? (0, dG.jsx)(Le, {}) : null
    }

    function Le() {
      const {
        t: kk
      } = (0, dk.F)(), {
        followsLeader: mk,
        partyInformation: Gk
      } = (0, ke.l)(), {
        loading: hk,
        friends: ck,
        requests: xk,
        invites: Hk,
        sameNetwork: Jk
      } = (0, hQ.k)(), {
        hideSocialLocationFrom: Zk
      } = (0, nk.o)(["hideSocialLocationFrom"]), jk = qe.j && (0, uG.q)(Zk), [Mk, ek] = (0, Qk.useState)(pe.i);
      (0, Qk.useEffect)((() => {
        (0, pe.c)()
      }), []);
      const Xk = (0, me.e)(),
        Uk = xk.map((kk => kk.name)),
        {
          state: gk,
          recentRequesters: lk
        } = (0, Me.l)(),
        pk = new Map([...("loaded" === gk.status ? gk.recentPlayers : []).map((kk => [kk.preview.name, kk])), ...lk.map((kk => [kk.name, kk]))]);
      return (0, dG.jsx)(mG.d, {
        children: (0, dG.jsx)("div", {
          className: "SocialMenu",
          ref: Xk,
          children: (0, dG.jsxs)("div", {
            className: "SocialMenuColumns",
            children: [(0, dG.jsxs)("div", {
              className: "SocialMenuSide",
              children: [(0, dG.jsx)(xe, {
                children: !(0, Re.d)() && (0, dG.jsx)(He.d, {
                  title: kk("socialBar:inviteFriendsToParty"),
                  players: (0, He.f)(ck, Gk),
                  areFriends: !0,
                  surface: "party_box",
                  shownBeforeMore: 3
                })
              }), (0, dG.jsxs)(he.d, {
                className: "SocialMenuBox SocialMenuAddFriend",
                children: [(0, dG.jsx)(ce.e, {
                  label: (0, dG.jsxs)(dG.Fragment, {
                    children: [(0, dG.jsx)(QG.c, {
                      name: "user-plus"
                    }), " ", kk("socialBar:addFriend")]
                  })
                }), (0, dG.jsx)(le.e, {
                  analyticsValue: "social_menu"
                }), (0, dG.jsx)(ge.b, {
                  surface: "social_menu",
                  prefetchOnMount: !0
                })]
              }), Hk.length > 0 && (0, dG.jsxs)(he.d, {
                className: "SocialMenuBox SocialMenuInvites",
                children: [(0, dG.jsx)(ce.e, {
                  label: (0, dG.jsxs)(dG.Fragment, {
                    children: [(0, dG.jsx)(QG.c, {
                      name: "bell"
                    }), " ", kk("socialBar:invites")]
                  }),
                  meta: (0, dG.jsx)(ce.b, {
                    count: Hk.length
                  })
                }), Hk.map((mk => (0, dG.jsxs)("div", {
                  className: "SocialMenuInvite",
                  children: [(0, dG.jsx)("div", {
                    className: "SocialMenuInviteIcon",
                    children: (0, dG.jsx)(ne.d, {
                      invite: mk
                    })
                  }), (0, dG.jsx)("div", {
                    className: "SocialMenuInviteText",
                    children: (0, dG.jsx)(ne.g, {
                      invite: mk
                    })
                  }), (0, dG.jsx)(GG.k, {
                    className: "SocialMenuInviteJoin SmallTextLight",
                    onClick: () => {
                      (0, ee.f)(mk)
                    },
                    analyticsClick: (0, ee.g)(mk, !0, "social_menu"),
                    children: "playRequest" === mk.destination.kind ? kk("general:accept") : kk("general:join")
                  }), (0, dG.jsx)(Ge.h, {
                    tooltipInner: (0, dG.jsx)(dG.Fragment, {
                      children: kk("general:decline")
                    }),
                    delayShow: 0,
                    children: (0, dG.jsx)(GG.f, {
                      className: "SocialMenuInviteDecline",
                      padDefaultFocus: "invite" === (null === Mk || void 0 === Mk ? void 0 : Mk.kind) && Mk.inviteId === mk.id,
                      onClick: () => {
                        hQ.d.declineInvite(mk.id)
                      },
                      analyticsClick: (0, ee.g)(mk, !1, "social_menu"),
                      children: (0, dG.jsx)(QG.c, {
                        name: "xmark"
                      })
                    })
                  })]
                }, mk.id)))]
              }), (0, dG.jsxs)(he.d, {
                className: "SocialMenuBox SocialMenuRequests",
                children: [(0, dG.jsx)(ce.e, {
                  label: (0, dG.jsxs)(dG.Fragment, {
                    children: [(0, dG.jsx)(QG.c, {
                      name: Ue.c
                    }), " ", kk("socialBar:requests")]
                  }),
                  meta: (0, dG.jsxs)(dG.Fragment, {
                    children: [(0, dG.jsx)(ce.b, {
                      count: xk.length
                    }), xk.length === uG.v && (0, dG.jsx)("span", {
                      className: "SocialSectionTitleLimit",
                      children: kk("socialBar:limitReached")
                    })]
                  })
                }), hk && (0, dG.jsx)("div", {
                  className: "SocialMenuLoading",
                  children: (0, dG.jsx)(hG.b, {})
                }), !hk && 0 === xk.length && (0, dG.jsx)(Ze.c, {
                  icon: "user-check",
                  children: kk("socialBar:noFriendRequests")
                }), !hk && xk.length > 0 && (0, dG.jsx)("div", {
                  className: "PlayerRows",
                  children: (0, dG.jsx)(mJ.c, {
                    lazyLoadedClassName: "SocialMenuRequestsLazy",
                    observerRoot: "PlayerRows",
                    observerUpdateDeps: [xk],
                    children: xk.map(((mk, Gk) => {
                      const Qk = pk.get(mk.name);
                      return (0, dG.jsxs)(Je.g, {
                        playerSocialPreview: mk,
                        zIndex: xk.length - Gk,
                        padDefaultFocus: (0, pe.g)(Mk, mk.name, Gk),
                        status: Qk && (0, dG.jsx)(je.c, {
                          gameNameWithVariation: Qk.gameNameWithVariation,
                          isPrivateLobby: Qk.isPrivateLobby
                        }),
                        children: [(0, dG.jsx)(Ge.h, {
                          tooltipInner: (0, dG.jsx)(dG.Fragment, {
                            children: kk("general:accept")
                          }),
                          delayShow: 0,
                          children: (0, dG.jsx)(GG.d, {
                            className: "FriendRequestButton",
                            onClick: () => {
                              ek((0, pe.f)(Uk, Gk)), (0, Xe.g)(mk.name, !0, {
                                source: "social_menu",
                                announceFriend: !1
                              })
                            },
                            analyticsClick: {
                              id: "social.accept_friend_request",
                              value: "social_menu"
                            },
                            children: (0, dG.jsx)(QG.c, {
                              name: "check"
                            })
                          })
                        }), (0, dG.jsx)(Ge.h, {
                          tooltipInner: (0, dG.jsx)(dG.Fragment, {
                            children: kk("general:decline")
                          }),
                          delayShow: 0,
                          children: (0, dG.jsx)(GG.f, {
                            className: "FriendRequestButton",
                            onClick: () => {
                              ek((0, pe.f)(Uk, Gk)), (0, Xe.g)(mk.name, !1, {
                                source: "social_menu"
                              })
                            },
                            analyticsClick: {
                              id: "social.decline_friend_request",
                              value: "social_menu"
                            },
                            children: (0, dG.jsx)(QG.c, {
                              name: "xmark"
                            })
                          })
                        })]
                      }, `${mk.name}_${mk.isError}`)
                    }))
                  })
                })]
              }), (0, dG.jsx)(je.h, {}), qe.j && !hk && Jk.length > 0 && (0, dG.jsxs)(he.d, {
                className: "SocialMenuBox SocialMenuSameNetwork",
                children: [(0, dG.jsx)(ce.e, {
                  label: (0, dG.jsxs)(dG.Fragment, {
                    children: [(0, dG.jsx)(QG.c, {
                      name: "wifi"
                    }), " ", kk("socialBar:sameNetwork")]
                  }),
                  meta: (0, dG.jsx)(ce.b, {
                    count: Jk.length
                  })
                }), (0, dG.jsx)(de.e, {
                  players: Jk,
                  friends: ck,
                  followsLeader: mk
                })]
              })]
            }), (0, dG.jsx)("div", {
              className: "SocialMenuSide",
              children: (0, dG.jsx)(oe, {
                friends: ck,
                loading: hk,
                followsLeader: mk,
                showHiddenLocationWarning: jk
              })
            })]
          })
        })
      })
    }
    var ie = Gk(5214),
      Ie = Gk(3227),
      Te = Gk(5372),
      ve = Gk(2034);
    let Se = null,
      ue = 0;
    var De = Gk(39283),
      ae = Gk(1143),
      we = Gk(5182);

    function Ee(kk) {
      let {
        count: mk,
        claiming: Gk
      } = kk;
      const {
        t: Qk
      } = (0, dk.F)();
      return 0 === mk ? null : (0, dG.jsx)(GG.k, {
        className: "SeasonPassClaimAllButton",
        loading: Gk,
        onClick: () => {
          Ax.d.claimAll().catch((kk => {
            console.error("Failed to claim all season pass rewards", kk)
          }))
        },
        children: Qk("seasonPass:claimAll", {
          count: mk
        })
      })
    }

    function Ye(kk) {
      let {
        view: mk,
        claiming: Gk
      } = kk;
      const {
        t: Qk
      } = (0, dk.F)(), {
        userContext: hk
      } = (0, ck.b)(), {
        config: xk,
        state: Hk,
        tier: Jk,
        xpIntoTier: Zk,
        xpForNextTier: jk,
        placeholder: Mk
      } = mk, nk = Date.now(), ek = (0, Te.n)(mk, nk), Xk = Jk >= xk.tierCount, Uk = !Mk && ek && !Xk && jk > 0, gk = jk > 0 && !Xk ? Math.min(100, Zk / jk * 100) : 100, lk = (0, Te.h)(mk, nk);
      return (0, dG.jsxs)("header", {
        className: "SeasonPassHeader",
        children: [(0, dG.jsxs)("div", {
          className: "SeasonPassHeaderTitleBlock",
          children: [(0, dG.jsxs)("div", {
            className: "SeasonPassHeaderTitleRow",
            children: [(0, dG.jsx)("h1", {
              className: "SeasonPassHeaderTitle",
              children: Qk("seasonPass:titleSeason", {
                season: (0, hM.H)(Qk, Hk.seasonId)
              })
            }), (0, dG.jsx)(Ge.d, {
              className: "SeasonPassHeaderInfo",
              icon: "circle-question",
              hoverInfo: (0, dG.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, dG.jsx)("li", {
                  children: Qk("seasonPass:infoEarnXp", {
                    xp: De.b
                  })
                }), (0, dG.jsx)("li", {
                  children: Qk("seasonPass:infoTiers", {
                    xp: xk.xpPerTier,
                    tiers: xk.tierCount
                  })
                }), (0, dG.jsx)("li", {
                  children: Qk("seasonPass:infoTracks")
                }), (0, dG.jsx)("li", {
                  children: Qk("seasonPass:infoHyperLater")
                })]
              })
            })]
          }), (0, dG.jsxs)("span", {
            className: "SeasonPassHeaderTimeLeft",
            children: [(0, dG.jsx)(QG.c, {
              name: "hourglass"
            }), " ", ek ? Qk("seasonPass:endsIn", {
              time: (0, we.e)((mk.endsAtMs - nk) / 6e4)
            }) : (0, hM.c)(mk.claimEndsAtMs, Qk, nk)]
          })]
        }), (0, dG.jsxs)("div", {
          className: "SeasonPassHeaderProgress",
          children: [(0, dG.jsxs)("div", {
            className: "SeasonPassHeaderProgressRow",
            children: [(0, dG.jsx)("span", {
              className: "SeasonPassHeaderTierBadge",
              title: Qk("seasonPass:tier"),
              "aria-label": Mk ? void 0 : `${Qk("seasonPass:tier")} ${Jk}`,
              children: !Mk && Jk
            }), (0, dG.jsxs)("div", {
              className: "SeasonPassHeaderBar",
              role: "progressbar",
              "aria-valuemin": 0,
              "aria-valuemax": 100,
              "aria-valuenow": Mk ? void 0 : Math.round(gk),
              "aria-busy": Mk,
              children: [(0, dG.jsx)("div", {
                className: "SeasonPassHeaderBarFill",
                style: {
                  width: `${gk}%`
                }
              }), (0, dG.jsxs)("span", {
                className: "SeasonPassHeaderBarText SmallTextBold",
                children: [!Mk && Xk && Qk("seasonPass:passComplete"), Uk && Qk("seasonPass:xpProgress", {
                  xp: Zk,
                  xpForNextTier: jk
                })]
              })]
            }), Uk && (0, dG.jsxs)(dG.Fragment, {
              children: [(0, dG.jsx)(QG.c, {
                className: "SeasonPassHeaderNextArrow",
                name: "caret-right"
              }), (0, dG.jsx)("span", {
                className: "SeasonPassHeaderNextTier",
                children: Jk + 1
              })]
            })]
          }), (0, dG.jsxs)("div", {
            className: "SeasonPassHeaderFootnotes",
            children: [ek && !Xk && lk && (0, dG.jsxs)("span", {
              className: "SeasonPassHeaderBoost",
              children: [(0, dG.jsx)(QG.c, {
                name: "angles-up"
              }), " ", Qk("seasonPass:xpBoostActive", {
                multiplier: lk.multiplier,
                time: (0, we.e)(Math.ceil((lk.endsAtMs - nk) / 6e4))
              })]
            }), ek && !Xk && !lk && (0, dG.jsx)("span", {
              className: "SeasonPassHeaderHint",
              children: Qk("seasonPass:playToEarn")
            }), hk.type === ae.e.ANONYMOUS && (0, dG.jsx)("span", {
              className: "SeasonPassHeaderGuest",
              children: Qk("seasonPass:logInToKeep")
            })]
          })]
        }), (0, dG.jsx)(Ee, {
          count: mk.claimable.length,
          claiming: Gk
        })]
      })
    }
    var Oe = Gk(5236),
      Ke = Gk(5038),
      be = Gk(39291),
      te = Gk(39309),
      Be = Gk(39300);

    function Ne(kk) {
      let {
        view: mk
      } = kk;
      const {
        t: Gk,
        selectedLanguage: hk
      } = (0, dk.F)(), {
        config: ck,
        state: xk
      } = mk, Hk = ck.tierCount, Jk = (0, Te.n)(mk) ? (0, ie.j)(ck, xk.xp, Hk) : null, [Zk, jk] = (0, Qk.useState)(null), Mk = (0, Qk.useRef)(!0);
      if ((0, Qk.useEffect)((() => (Mk.current = !0, () => {
          Mk.current = !1
        })), []), null === Jk && null === Zk) return null;
      return (0, dG.jsx)("div", {
        className: "SeasonPassTrackUnlockAll",
        children: (0, dG.jsx)(Ge.h, {
          tooltipInner: (0, dG.jsx)("div", {
            className: "CircleInfoTooltip",
            children: Gk(xk.hasHyperRank ? "seasonPass:unlockAllTooltipHyper" : "seasonPass:unlockAllTooltip")
          }),
          placement: "top",
          children: (0, dG.jsx)(GG.k, {
            loading: null !== Zk,
            onClick: () => {
              null !== Jk && null === Zk && (async kk => {
                const mk = (0, ie.g)(ck, {
                  tier: Hk,
                  track: xk.hasHyperRank ? "hyper" : "free"
                });
                if (!await (0, Be.b)(Gk, hk.code, mk, Hk, kk)) return;
                jk(kk);
                const Qk = await (0, Be.e)(Hk, kk);
                Mk.current && jk(null), null !== Qk && Lh.i.showMessage({
                  translationKey: Qk
                })
              })(Jk)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${Hk}:${Jk}`
            },
            children: (0, dG.jsxs)("span", {
              className: "SeasonPassTrackUnlockAllLabel",
              children: [Gk("seasonPass:unlockAll"), (0, dG.jsx)("span", {
                children: "\xb7"
              }), (0, dG.jsx)(IQ.f, {
                amount: null !== Jk && void 0 !== Jk ? Jk : Zk
              })]
            })
          })
        })
      })
    }
    var We = Gk(39312),
      Ve = Gk(38955),
      ze = Gk(7154);
    const Ae = {
      display: "none"
    };

    function ye(kk) {
      const [mk, Gk] = (0, Qk.useState)({
        show: kk,
        key: 0,
        hiddenKeys: []
      });
      mk.show !== kk && Gk(kk ? {
        ...mk,
        show: kk
      } : {
        show: kk,
        key: mk.key + 1,
        hiddenKeys: [...mk.hiddenKeys, mk.key]
      });
      const hk = mk.hiddenKeys.length > 0;
      return (0, Qk.useEffect)((() => {
        if (hk) return (0, GZ.h)((() => {
          Gk((kk => ({
            ...kk,
            hiddenKeys: []
          })))
        }), {
          timeoutMs: 2e3
        })
      }), [hk]), kk ? {
        keys: [...mk.hiddenKeys, mk.key],
        shownKey: mk.key
      } : {
        keys: mk.hiddenKeys,
        shownKey: null
      }
    }
    const Fe = {
        left: 1,
        right: 1
      },
      fe = {
        left: 0,
        right: 0
      };

    function re(kk) {
      var mk, Gk;
      let {
        view: hk,
        claimingKeys: xk,
        hyperWaitingCount: Hk,
        onClaim: Jk,
        hidden: Zk = !1
      } = kk;
      const {
        t: jk
      } = (0, dk.F)(), Mk = (0, Qk.useRef)(null), nk = (0, Qk.useRef)(null);
      (0, cM.c)(nk);
      const {
        config: ek,
        tier: Xk,
        xpIntoTier: Uk,
        xpForNextTier: gk,
        state: lk
      } = hk, pk = (0, ck.b)().userContext.getOwnedCosmeticPacks(), qk = (0, Te.n)(hk), Ck = (0, te.i)(lk.hasHyperRank, qk), Rk = (0, Qk.useRef)(!1);
      (0, Qk.useLayoutEffect)((() => {
        hk.placeholder || (Rk.current = !1)
      }), [hk.placeholder]);
      const Pk = null !== (mk = null === (Gk = hk.claimable[0]) || void 0 === Gk ? void 0 : Gk.tier) && void 0 !== mk ? mk : Math.min(Xk + 1, ek.tierCount),
        {
          drawn: Lk,
          allDrawn: ik,
          show: Ik,
          showAll: Tk
        } = (0, ze.j)(ek.tierCount, se, Zk),
        vk = (0, Qk.useRef)(null);
      (0, Qk.useLayoutEffect)((() => {
        const kk = Mk.current;
        if (!Rk.current) {
          const mk = kk.querySelector(`[data-tier="${Pk}"]`).getBoundingClientRect(),
            Gk = kk.getBoundingClientRect();
          kk.scrollLeft += mk.left - Gk.left - .3 * kk.clientWidth, kk.scrollTop += mk.top - Gk.top - .3 * kk.clientHeight, vk.current = {
            left: kk.scrollLeft,
            top: kk.scrollTop
          }
        }
        ik || Ik((0, ze.d)(kk, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
      }), [Pk, hk.placeholder]), (0, Qk.useLayoutEffect)((() => {
        if (ik) return;
        const kk = Mk.current;
        return (0, ze.g)(kk, (() => {
          Ik((0, ze.d)(kk, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
        }))
      }), [ik, Ik]), (0, Ve.d)(Mk, {
        onWheel: () => {
          Rk.current = !0
        }
      });
      const Sk = gk > 0 ? Uk / gk : 1;
      return (0, dG.jsxs)("div", {
        className: MQ()("SeasonPassTrack", {
          SeasonPassTrackHyperLocked: !lk.hasHyperRank
        }),
        style: Zk ? Ae : void 0,
        children: [(0, dG.jsxs)("div", {
          className: "SeasonPassTrackLabels",
          children: [(0, dG.jsxs)("div", {
            className: MQ()("SeasonPassTrackLabel SeasonPassTrackLabelHyper", {
              SeasonPassTrackLabelWithUpsell: !lk.hasHyperRank || Ck
            }),
            ref: nk,
            children: [(0, dG.jsx)(Ke.d, {
              track: "hyper",
              name: jk("seasonPass:hyperTrack"),
              locked: !lk.hasHyperRank
            }), (0, dG.jsx)(te.d, {
              waitingCount: Hk,
              hasHyperRank: lk.hasHyperRank,
              accruing: qk
            })]
          }), (0, dG.jsx)("div", {
            className: "SeasonPassTrackLabel SeasonPassTrackLabelFree",
            children: (0, dG.jsx)(Ke.d, {
              track: "free",
              name: jk("seasonPass:freeTrack")
            })
          })]
        }), (0, dG.jsx)("div", {
          className: "SeasonPassTrackScroller",
          ref: Mk,
          onPointerDown: () => {
            Rk.current = !0
          },
          onScroll: kk => {
            const mk = vk.current,
              {
                scrollLeft: Gk,
                scrollTop: Qk
              } = kk.currentTarget;
            ik || (null === mk || void 0 === mk ? void 0 : mk.left) === Gk && mk.top === Qk || Tk()
          },
          children: (0, dG.jsxs)("div", {
            className: "SeasonPassTrackRow",
            children: [ek.tiers.map((kk => {
              const mk = kk.tier,
                Gk = function(kk, mk, Gk) {
                  if (kk <= mk) return "reached";
                  return Gk && kk === mk + 1 ? "earning" : "locked"
                }(mk, Xk, qk),
                Qk = "earning" === Gk,
                ck = mk === ek.tierCount,
                Hk = function(kk, mk, Gk, Qk, hk) {
                  const ck = Math.max(0, Math.min(1, hk));
                  if (kk < mk) return Fe;
                  const xk = Qk && mk < Gk;
                  return kk === mk ? xk ? {
                    left: 1,
                    right: Math.min(1, 2 * ck)
                  } : Fe : xk && kk === mk + 1 ? {
                    left: 0 === mk ? ck : Math.max(0, 2 * ck - 1),
                    right: 0
                  } : fe
                }(mk, Xk, ek.tierCount, qk, Sk);
              return (0, dG.jsx)(kX, {
                tierRewards: kk,
                final: ck,
                drawTiles: ck || mk >= Lk.from && mk <= Lk.to,
                nodeState: Gk,
                roadFillLeft: Hk.left,
                roadFillRight: Hk.right,
                progress: Qk ? Sk : 0,
                freeState: hk.tileState({
                  tier: mk,
                  track: "free"
                }),
                hyperState: hk.tileState({
                  tier: mk,
                  track: "hyper"
                }),
                freeClaiming: xk.has((0, Te.s)({
                  tier: mk,
                  track: "free"
                })),
                hyperClaiming: xk.has((0, Te.s)({
                  tier: mk,
                  track: "hyper"
                })),
                freeOwnedSuperGems: (0, hM.i)(ek, {
                  tier: mk,
                  track: "free"
                }, pk),
                hyperOwnedSuperGems: (0, hM.i)(ek, {
                  tier: mk,
                  track: "hyper"
                }, pk),
                hasHyperRank: lk.hasHyperRank,
                onClaim: Jk
              }, mk)
            })), !hk.placeholder && (0, dG.jsx)(Ne, {
              view: hk
            })]
          })
        })]
      })
    }
    const se = 2;
    const kX = (0, Qk.memo)((function(kk) {
      let {
        tierRewards: mk,
        final: Gk,
        drawTiles: Qk,
        nodeState: hk,
        roadFillLeft: ck,
        roadFillRight: xk,
        progress: Hk,
        freeState: Jk,
        hyperState: dk,
        freeClaiming: Zk,
        hyperClaiming: jk,
        freeOwnedSuperGems: Mk,
        hyperOwnedSuperGems: nk,
        hasHyperRank: ek,
        onClaim: Xk
      } = kk;
      const {
        tier: Uk
      } = mk;
      return (0, dG.jsxs)("div", {
        className: MQ()("SeasonPassTrackColumn", {
          SeasonPassTrackColumnFinal: Gk
        }),
        "data-tier": Uk,
        children: [(0, dG.jsx)(QX, {
          tier: Uk,
          track: "hyper",
          reward: Qk ? mk.hyper : null,
          tileState: dk,
          claiming: jk,
          ownedSuperGems: nk,
          hyperMark: GX(ek, dk),
          final: Gk,
          onClaim: Xk
        }), (0, dG.jsxs)("div", {
          className: "SeasonPassTrackRoad",
          children: [(0, dG.jsx)(mX, {
            side: "left",
            fill: ck
          }), (0, dG.jsx)(mX, {
            side: "right",
            fill: xk
          }), (0, dG.jsx)(We.b, {
            tier: Uk,
            state: hk,
            progress: Hk
          })]
        }), (0, dG.jsx)(QX, {
          tier: Uk,
          track: "free",
          reward: Qk ? mk.free : null,
          tileState: Jk,
          claiming: Zk,
          ownedSuperGems: Mk,
          hyperMark: null,
          final: Gk,
          onClaim: Xk
        })]
      })
    }));

    function mX(kk) {
      let {
        side: mk,
        fill: Gk
      } = kk;
      return (0, dG.jsx)("span", {
        className: MQ()("SeasonPassTrackRoadHalf", {
          SeasonPassTrackRoadLeft: "left" === mk,
          SeasonPassTrackRoadRight: "right" === mk,
          SeasonPassTrackRoadFilled: Gk >= 1
        }),
        children: Gk > 0 && Gk < 1 && (0, dG.jsx)("span", {
          className: "SeasonPassTrackRoadProgress",
          style: {
            "--seasonPassRoadFill": Gk
          }
        })
      })
    }

    function GX(kk, mk) {
      return kk ? null : "claimed" === mk ? "bolt" : "padlock"
    }

    function QX(kk) {
      let {
        tier: mk,
        track: Gk,
        reward: Qk,
        tileState: hk,
        claiming: ck,
        ownedSuperGems: xk,
        hyperMark: Hk,
        final: Jk,
        onClaim: Zk
      } = kk;
      const {
        t: jk
      } = (0, dk.F)();
      return Qk ? (0, dG.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${Gk}`,
        children: (0, dG.jsx)(Oe.c, {
          reward: Qk,
          tileState: hk,
          track: Gk,
          size: "large",
          onClaim: () => {
            Zk({
              tier: mk,
              track: Gk
            })
          },
          claiming: ck,
          hyperMark: Hk,
          ownedSuperGems: xk,
          onPreview: () => {
            (0, be.l)(Qk, {
              tier: mk,
              track: Gk
            })
          },
          children: Jk && (0, dG.jsx)("span", {
            className: "SeasonPassTrackFinalRibbon",
            children: jk("seasonPass:finalReward")
          })
        })
      }) : (0, dG.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${Gk}`
      })
    }
    var hX = Gk(5395),
      cX = (Gk(39316), Gk(7114)),
      xX = Gk(4999);

    function HX(kk, mk) {
      return null === kk ? {
        name: mk("seasonPass:giftingUltraCharacter"),
        previewUrl: null
      } : JX(kk)
    }

    function JX(kk) {
      var mk;
      return {
        name: null !== (mk = ej.b[kk].displayName) && void 0 !== mk ? mk : kk,
        previewUrl: (0, xX.b)(kk)
      }
    }

    function dX(kk) {
      let {
        className: mk,
        onBeforeOpen: Gk
      } = kk;
      const {
        t: Qk
      } = (0, dk.F)();
      return (0, mQ.usePurchasesAllowed)() ? (0, dG.jsxs)(GG.k, {
        className: mk,
        onClick: () => {
          null === Gk || void 0 === Gk || Gk(), (0, sG.p)({
            mode: "gift",
            source: "seasonPass"
          })
        },
        children: [(0, dG.jsx)(QG.c, {
          name: "gift"
        }), " ", Qk("store:sendGift")]
      }) : null
    }

    function ZX(kk, mk, Gk) {
      let Qk = null;
      return null !== Gk && (Qk = Gk.unlocked[mk] ? 0 : kk.superGems - Gk.superGems), {
        pack: kk.pack,
        earnedBy: (0, dG.jsx)(IQ.f, {
          amount: kk.superGems
        }),
        toGo: Qk
      }
    }

    function jX(kk, mk) {
      (0, be.k)((0, dG.jsx)(MX, {
        prize: kk,
        accruing: mk
      }))
    }

    function MX(kk) {
      let {
        prize: {
          pack: mk,
          earnedBy: Gk,
          toGo: hk,
          topPlaces: ck
        },
        accruing: xk
      } = kk;
      const {
        t: Hk
      } = (0, dk.F)(), Jk = HX(mk, Hk), Zk = (0, Qk.useMemo)((() => null === mk ? null : (0, hM.m)(mk)), [mk]), jk = function(kk, mk, Gk) {
        if (null === mk) return null;
        if (0 === mk) return kk("seasonPass:giftingUnlocked");
        return Gk ? kk("seasonPass:giftingPreviewLocked", {
          superGems: mk.toLocaleString()
        }) : kk("seasonPass:seasonOver")
      }(Hk, hk, xk);
      return (0, dG.jsxs)("div", {
        className: "PromptGenericPopup SeasonPassRewardPreview",
        children: [(0, dG.jsx)(En.d, {
          children: Jk.name
        }), (0, dG.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, dG.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: Gk
          }), (0, dG.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: [(0, dG.jsx)(QG.c, {
              name: "gift"
            }), Hk("seasonPass:giftingTab")]
          })]
        }), (0, dG.jsxs)("div", {
          className: "SeasonPassRewardPreviewStage",
          children: [null !== Zk && (0, dG.jsx)(be.e, {
            outfit: Zk
          }), null === Zk && (0, dG.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, dG.jsxs)("span", {
              className: "SeasonPassRewardIcon",
              children: [null !== Jk.previewUrl && (0, dG.jsx)("img", {
                className: "SeasonPassRewardIconPreview",
                src: Jk.previewUrl,
                alt: "",
                draggable: !1
              }), null === Jk.previewUrl && (0, dG.jsx)(QG.c, {
                name: "crown"
              })]
            })
          })]
        }), null === mk && (0, dG.jsx)("p", {
          className: "SeasonPassRewardPreviewDescription",
          children: Hk("seasonPass:giftingUltraCharacterText")
        }), null !== mk && void 0 !== ck && (0, dG.jsxs)("p", {
          className: "SeasonPassRewardPreviewDescription SeasonGiftingPrizeTopPlaces",
          children: [(0, dG.jsx)(dM.e, {
            tier: ej.b[mk].tier
          }), Hk("seasonPass:giftingTopPrizeText", {
            places: ck
          })]
        }), null !== jk && (0, dG.jsxs)("div", {
          className: MQ()("SeasonPassRewardPreviewState SmallTextBold", {
            "SeasonPassRewardPreviewState-claimed": 0 === hk
          }),
          children: [(0, dG.jsx)(QG.c, {
            name: 0 === hk ? "check" : "lock"
          }), jk]
        }), 0 !== hk && xk && (0, dG.jsx)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: (0, dG.jsx)(dX, {
            onBeforeOpen: be.g
          })
        })]
      })
    }
    var nX = Gk(5365);

    function eX(kk) {
      let {
        config: mk,
        own: Gk,
        accruing: Qk
      } = kk;
      const {
        t: hk
      } = (0, dk.F)(), ck = (0, mQ.usePurchasesAllowed)(), xk = (0, nX.d)(Qk && ck);
      return (0, dG.jsxs)(eQ.c, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "aside",
        className: "SeasonGiftingCard SeasonGiftingExplainer",
        children: [(0, dG.jsxs)("div", {
          children: [(0, dG.jsxs)("div", {
            className: "SeasonGiftingExplainerTitleRow",
            children: [(0, dG.jsx)("h2", {
              className: "SeasonGiftingCardTitle",
              children: hk("seasonPass:giftingExplainerTitle")
            }), (0, dG.jsx)(Ge.d, {
              className: "SeasonGiftingExplainerInfo",
              icon: "circle-question",
              hoverInfo: (0, dG.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, dG.jsx)("li", {
                  children: hk("seasonPass:giftingUltraCharacterText")
                }), (0, dG.jsx)("li", {
                  children: hk("seasonPass:giftingFootnote")
                })]
              })
            })]
          }), (0, dG.jsx)("p", {
            className: "SeasonGiftingExplainerText",
            children: hk("seasonPass:giftingExplainerText")
          })]
        }), (0, dG.jsxs)("div", {
          className: "SeasonGiftingExplainerPrizes",
          children: [mk.tiers.map(((kk, mk) => (0, dG.jsx)(XX, {
            prize: ZX(kk, mk, Gk),
            accruing: Qk
          }, kk.pack))), (0, dG.jsx)("hr", {
            className: "SeasonGiftingExplainerDivider"
          }), mk.topPacks.map(((kk, mk) => {
            let {
              pack: ck,
              places: xk
            } = kk;
            return (0, dG.jsx)(XX, {
              prize: {
                pack: ck,
                earnedBy: hk("seasonPass:giftingTopPlaces", {
                  places: xk
                }),
                toGo: null !== Gk && void 0 !== Gk && Gk.topPacksOwned[mk] ? 0 : null,
                topPlaces: xk
              },
              accruing: Qk
            }, ck)
          })), (0, dG.jsx)(XX, {
            prize: {
              pack: null,
              earnedBy: hk("seasonPass:giftingFirstPlace"),
              toGo: null
            },
            accruing: Qk
          })]
        }), Qk && (0, dG.jsx)(dX, {
          className: "SeasonGiftingExplainerCta"
        }), xk && (0, dG.jsx)(nX.b, {
          className: "SeasonGiftingExplainerCta SeasonGiftingExplainerTierGift",
          source: "seasonGiftingTierGift"
        })]
      })
    }

    function XX(kk) {
      let {
        prize: mk,
        accruing: Gk
      } = kk;
      const {
        t: Qk
      } = (0, dk.F)(), hk = HX(mk.pack, Qk);
      return (0, dG.jsxs)("button", {
        type: "button",
        className: MQ()("SeasonGiftingExplainerPrize", {
          SeasonGiftingExplainerPrizeUltra: null === mk.pack
        }),
        onClick: () => {
          jX(mk, Gk)
        },
        children: [(0, dG.jsxs)("span", {
          className: "SeasonGiftingExplainerThumb",
          children: [null !== hk.previewUrl && (0, dG.jsx)("img", {
            src: hk.previewUrl,
            alt: "",
            draggable: !1
          }), null === hk.previewUrl && (0, dG.jsx)(QG.c, {
            name: "crown"
          })]
        }), (0, dG.jsx)("span", {
          className: "SeasonGiftingExplainerPrizeName",
          children: hk.name
        }), (0, dG.jsx)("span", {
          className: "SeasonGiftingExplainerEarnedBy",
          children: mk.earnedBy
        })]
      })
    }
    Gk(39319);
    var UX = Gk(7120),
      gX = Gk(5212),
      lX = Gk(4925);

    function pX(kk) {
      var mk, Gk;
      let {
        leaderboard: Qk,
        config: hk,
        accruing: xk
      } = kk;
      const {
        t: Hk
      } = (0, dk.F)(), Jk = (0, cX.d)(Qk), Zk = (0, xX.b)((0, UX.h)(hk).pack), {
        userContext: jk
      } = (0, ck.b)(), Mk = (0, UX.l)(hk.tiers, Qk.own.superGems, jk.playerHasRank("developer"), !0 === Qk.totalsForAll) ? Qk.own.superGems : null, nk = hk.tiers.length, ek = void 0 !== Qk.around && Qk.around.length > 0 ? Qk.around : null, Xk = null !== ek && ek[0].rank > (null !== (mk = null === (Gk = Qk.entries.at(-1)) || void 0 === Gk ? void 0 : Gk.rank) && void 0 !== mk ? mk : 0) + 1;
      return (0, dG.jsxs)(eQ.c, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "section",
        className: "SeasonGiftingCard SeasonGiftingLeaderboard",
        children: [(0, dG.jsx)("h2", {
          className: "SeasonGiftingCardTitle",
          children: Hk("seasonPass:giftingLeaderboard")
        }), 0 === Qk.entries.length && (0, dG.jsx)("p", {
          className: "SeasonGiftingLeaderboardEmpty",
          children: Hk("seasonPass:giftingEmpty")
        }), Qk.entries.length > 0 && (0, dG.jsx)("ol", {
          className: "SeasonGiftingRows",
          children: Qk.entries.map((kk => (0, dG.jsx)(qX, {
            entry: kk,
            totalsForAll: !0 === Qk.totalsForAll,
            config: hk,
            accruing: xk,
            topPackUrl: Zk,
            lastTier: nk
          }, kk.player.name)))
        }), null !== ek && (0, dG.jsxs)("div", {
          className: MQ()("SeasonGiftingAround", {
            SeasonGiftingAroundPinned: !0 === Qk.totalsForAll
          }),
          children: [Xk && (0, dG.jsx)("span", {
            className: "SeasonGiftingAroundGap",
            "aria-hidden": "true",
            children: (0, dG.jsx)(QG.c, {
              name: "ellipsis"
            })
          }), (0, dG.jsx)("ol", {
            className: MQ()("SeasonGiftingAroundRows", {
              SeasonGiftingAroundRowsFirst: !Xk
            }),
            role: "list",
            children: ek.map((kk => (0, dG.jsx)(qX, {
              entry: kk,
              totalsForAll: !0 === Qk.totalsForAll,
              config: hk,
              accruing: xk,
              topPackUrl: Zk,
              lastTier: nk
            }, kk.player.name)))
          })]
        }), null === ek && null !== Jk && (0, dG.jsxs)("div", {
          className: MQ()("SeasonGiftingRow SeasonGiftingRowOwn SeasonGiftingOwnRow", {
            SeasonGiftingOwnRowPinned: !0 === Qk.totalsForAll
          }),
          children: ["number" === typeof Jk && (0, dG.jsxs)(dG.Fragment, {
            children: [(0, dG.jsx)("span", {
              className: "SeasonGiftingRank",
              children: Jk.toLocaleString()
            }), (0, dG.jsx)("span", {
              className: "SeasonGiftingPlayer",
              children: Hk("seasonPass:giftingYou")
            })]
          }), "unnumbered" === Jk && (0, dG.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: Hk("seasonPass:giftingYou")
          }), "unranked" === Jk && (0, dG.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: Hk("seasonPass:giftingNotRanked", {
              places: gX.i.toLocaleString()
            })
          }), (0, dG.jsx)(RX, {
            superGems: Mk,
            lastTier: nk
          })]
        })]
      })
    }

    function qX(kk) {
      let {
        entry: mk,
        totalsForAll: Gk,
        config: Qk,
        accruing: hk,
        topPackUrl: ck,
        lastTier: xk
      } = kk;
      const {
        t: Hk
      } = (0, dk.F)();
      return (0, dG.jsxs)("li", {
        className: MQ()("SeasonGiftingRow", {
          SeasonGiftingRowOwn: mk.isOwn,
          SeasonGiftingRowTop: null !== mk.topPlace
        }),
        children: [(0, dG.jsx)("span", {
          className: "SeasonGiftingRank",
          children: mk.rank.toLocaleString()
        }), (0, dG.jsx)("div", {
          className: "SeasonGiftingPlayer",
          children: (0, dG.jsx)(lX.f, {
            playerSocialPreview: {
              ...mk.player,
              location: {
                status: "offline"
              }
            },
            showLocation: !1
          })
        }), Gk && (0, dG.jsx)(oX, {
          topPlace: mk.topPlace,
          config: Qk,
          accruing: hk
        }), !Gk && (0, dG.jsxs)(dG.Fragment, {
          children: [1 === mk.topPlace && (0, dG.jsx)("span", {
            className: "SeasonGiftingRowCrown",
            title: Hk("seasonPass:giftingWinsCharacter"),
            "aria-label": Hk("seasonPass:giftingWinsCharacter"),
            role: "img",
            children: (0, dG.jsx)(QG.c, {
              name: "crown"
            })
          }), null !== mk.topPlace && null !== ck && (0, dG.jsx)("img", {
            className: "SeasonGiftingRowCape",
            src: ck,
            alt: Hk("seasonPass:giftingWinsCape"),
            title: Hk("seasonPass:giftingWinsCape"),
            draggable: !1
          })]
        }), (0, dG.jsx)(RX, {
          superGems: mk.superGems,
          lastTier: xk
        })]
      })
    }
    const CX = {
      seasonGifting1GiftBot: "robot"
    };

    function oX(kk) {
      let {
        topPlace: mk,
        config: Gk,
        accruing: Qk
      } = kk;
      const {
        t: hk
      } = (0, dk.F)(), xk = (0, ck.b)().userContext.getOwnedCosmeticPacks();
      if (null === mk) return null;
      const Hk = [];
      1 === mk && Hk.push({
        key: "ultra",
        name: hk("seasonPass:giftingUltraCharacter"),
        previewUrl: null,
        icon: "crown",
        prize: {
          pack: null,
          earnedBy: hk("seasonPass:giftingFirstPlace"),
          toGo: null
        }
      });
      const Jk = [...Gk.topPacks].sort(((kk, mk) => kk.places - mk.places));
      for (const {
          pack: ck,
          places: dk
        }
        of Jk)
        if (mk <= dk) {
          var Zk;
          const kk = JX(ck);
          Hk.push({
            key: ck,
            name: kk.name,
            previewUrl: kk.previewUrl,
            icon: null !== (Zk = CX[ck]) && void 0 !== Zk ? Zk : null,
            prize: {
              pack: ck,
              earnedBy: hk("seasonPass:giftingTopPlaces", {
                places: dk
              }),
              toGo: xk.includes(ck) ? 0 : null,
              topPlaces: dk
            }
          })
        } return (0, dG.jsx)(dG.Fragment, {
        children: Hk.map((kk => {
          let {
            key: mk,
            name: Gk,
            previewUrl: hk,
            icon: ck,
            prize: xk
          } = kk;
          return (0, dG.jsxs)("button", {
            type: "button",
            className: MQ()("SeasonGiftingRowPrize", {
              SeasonGiftingRowCrown: "crown" === ck
            }),
            title: Gk,
            "aria-label": Gk,
            onClick: () => {
              jX(xk, Qk)
            },
            children: [null !== ck && (0, dG.jsx)(QG.c, {
              name: ck
            }), null === ck && null !== hk && (0, dG.jsx)("img", {
              className: "SeasonGiftingRowCape",
              src: hk,
              alt: "",
              draggable: !1
            })]
          }, mk)
        }))
      })
    }

    function RX(kk) {
      let {
        superGems: mk,
        lastTier: Gk
      } = kk;
      const {
        t: Qk
      } = (0, dk.F)();
      return null === mk ? (0, dG.jsx)(Ge.d, {
        className: "SeasonGiftingRowGemsHidden",
        icon: "circle-question",
        hoverInfo: Qk("seasonPass:giftingTotalsHidden", {
          tier: Gk
        })
      }) : (0, dG.jsx)(IQ.f, {
        className: "SeasonGiftingRowGems SmallTextBold",
        amount: mk
      })
    }

    function PX(kk) {
      var mk, Gk;
      let {
        config: hk,
        own: ck,
        accruing: xk
      } = kk;
      const {
        t: Hk
      } = (0, dk.F)(), Jk = null !== (mk = null === ck || void 0 === ck ? void 0 : ck.superGems) && void 0 !== mk ? mk : 0, Zk = null !== (Gk = null === ck || void 0 === ck ? void 0 : ck.unlocked) && void 0 !== Gk ? Gk : [], jk = hk.tiers[hk.tiers.length - 1], Mk = null !== ck && Zk.every(Boolean), nk = Math.min((0, UX.d)(hk.tiers, Jk), hk.tiers.length - 1);
      return (0, dG.jsxs)(eQ.c, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "section",
        className: "SeasonGiftingCard SeasonGiftingRoad",
        children: [(0, dG.jsxs)("div", {
          className: "SeasonGiftingRoadHeader",
          children: [(0, dG.jsx)("h2", {
            className: "SeasonGiftingCardTitle",
            children: Hk("seasonPass:giftingYourGifts")
          }), Mk && xk && (0, dG.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: Hk("seasonPass:giftingAllUnlocked")
          }), !xk && (0, dG.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: Hk("seasonPass:seasonOver")
          })]
        }), null !== ck && (0, dG.jsx)("div", {
          className: "VisuallyHidden",
          role: "progressbar",
          "aria-label": Hk("seasonPass:giftingYourGifts"),
          "aria-valuemin": 0,
          "aria-valuemax": jk.superGems,
          "aria-valuenow": Math.min(Jk, jk.superGems),
          "aria-valuetext": Hk("seasonPass:giftingTotalA11y", {
            superGems: Jk.toLocaleString()
          })
        }), (0, dG.jsx)("div", {
          className: "SeasonGiftingRoadStops",
          children: hk.tiers.map(((kk, mk) => {
            const Gk = JX(kk.pack),
              dk = (0, cX.b)(hk.tiers, mk, Jk);
            return (0, dG.jsxs)(Qk.Fragment, {
              children: [(0, dG.jsxs)("div", {
                className: "SeasonGiftingRoadSegment",
                children: [(0, dG.jsx)("div", {
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadFill",
                  style: {
                    width: 100 * dk + "%"
                  }
                }), null !== ck && mk === nk && (0, dG.jsx)(eQ.c, {
                  level: 3,
                  surface: "raised",
                  as: "span",
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadTotal SmallTextBold",
                  style: {
                    "--gifting-fill": dk
                  },
                  children: (0, dG.jsx)(IQ.f, {
                    amount: Jk
                  })
                })]
              }), (0, dG.jsxs)("button", {
                type: "button",
                className: MQ()("SeasonGiftingRoadPrize", {
                  SeasonGiftingRoadPrizeUnlocked: Zk[mk]
                }),
                onClick: () => {
                  jX(ZX(kk, mk, ck), xk)
                },
                children: [(0, dG.jsxs)("span", {
                  className: "SeasonGiftingRoadCard",
                  children: [(0, dG.jsx)("span", {
                    className: "SeasonGiftingRoadTier SmallTextBold",
                    children: Hk("seasonPass:previewTier", {
                      tier: mk + 1
                    })
                  }), null !== Gk.previewUrl && (0, dG.jsx)("img", {
                    src: Gk.previewUrl,
                    alt: "",
                    draggable: !1
                  }), Zk[mk] && (0, dG.jsx)("span", {
                    className: "SeasonGiftingRoadCheck",
                    title: Hk("seasonPass:giftingUnlocked"),
                    children: (0, dG.jsx)(QG.c, {
                      name: "check"
                    })
                  })]
                }), (0, dG.jsx)("span", {
                  className: "SeasonGiftingRoadName SmallTextBold",
                  children: Gk.name
                }), (0, dG.jsx)(IQ.f, {
                  className: "SeasonGiftingRoadAmount",
                  amount: kk.superGems
                })]
              })]
            }, kk.pack)
          }))
        })]
      })
    }

    function LX(kk) {
      let {
        message: mk,
        onRetry: Gk
      } = kk;
      const {
        t: Qk
      } = (0, dk.F)();
      return (0, dG.jsxs)("div", {
        className: "SeasonPassScreenNotice",
        children: [(0, dG.jsx)("p", {
          className: "SeasonPassScreenMessage",
          children: mk
        }), (0, dG.jsx)(GG.d, {
          className: "SeasonPassScreenRetry",
          onClick: Gk,
          children: Qk("seasonPass:retry")
        })]
      })
    }
    var iX = Gk(7128);

    function IX(kk) {
      let {
        seasonId: mk,
        config: Gk,
        accruing: Qk
      } = kk;
      const {
        t: hk
      } = (0, dk.F)(), {
        state: xk,
        retry: Hk
      } = (0, iX.b)(mk, !0), Jk = (0, ck.b)().userContext.getOwnedCosmeticPacks(), Zk = "loaded" === xk.status ? {
        superGems: xk.leaderboard.own.superGems,
        unlocked: (0, cX.g)(Gk.tiers, xk.leaderboard.own.superGems, Jk),
        topPacksOwned: Gk.topPacks.map((kk => {
          let {
            pack: mk
          } = kk;
          return Jk.includes(mk)
        }))
      } : null;
      return (0, dG.jsxs)("div", {
        className: "SeasonGifting",
        children: [(0, dG.jsxs)("div", {
          className: "SeasonGiftingMain",
          children: ["loading" === xk.status && (0, dG.jsxs)(dG.Fragment, {
            children: [(0, dG.jsx)(PX, {
              config: Gk,
              own: null,
              accruing: Qk
            }), (0, dG.jsx)("div", {
              className: "SeasonGiftingStatus",
              children: (0, dG.jsx)(hG.b, {})
            })]
          }), "error" === xk.status && (0, dG.jsx)("div", {
            className: "SeasonGiftingStatus",
            children: (0, dG.jsx)(LX, {
              message: hk("seasonPass:errorLoadGifting"),
              onRetry: Hk
            })
          }), "loaded" === xk.status && null !== Zk && (0, dG.jsxs)(dG.Fragment, {
            children: [(0, dG.jsx)(PX, {
              config: Gk,
              own: Zk,
              accruing: Qk
            }), (0, dG.jsx)(pX, {
              leaderboard: xk.leaderboard,
              config: Gk,
              accruing: Qk
            })]
          })]
        }), (0, dG.jsx)(eX, {
          config: Gk,
          own: Zk,
          accruing: Qk
        })]
      })
    }
    var TX = Gk(10438);

    function vX(kk) {
      let {
        show: mk
      } = kk;
      const {
        keys: Gk,
        shownKey: Qk
      } = ye(mk);
      return (0, dG.jsx)(dG.Fragment, {
        children: Gk.map((kk => (0, dG.jsx)(SX, {
          show: kk === Qk
        }, kk)))
      })
    }

    function SX(kk) {
      let {
        show: mk
      } = kk;
      const {
        t: Gk
      } = (0, dk.F)(), hk = (0, Ax.h)();
      (0, Qk.useEffect)((() => mk ? be.g : void 0), [mk]);
      const [xk, Hk] = (0, Ie.c)(mk, (kk => {
        (0, Ek.reportAnalyticsClick)({
          id: "season_pass.open",
          value: kk
        })
      })), {
        userContext: Jk
      } = (0, ck.b)(), Zk = "loaded" === hk.status ? hk.view : "noSeason" === hk.status ? null : function(kk) {
        var mk;
        let Gk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const Qk = (0, jM.z)(Gk),
          hk = (0, ve.j)(Qk);
        if (null === hk) return null;
        if ((null === (mk = Se) || void 0 === mk ? void 0 : mk.config) !== hk || Se.state.hasHyperRank !== kk || ue !== (0, jM.g)()) {
          ue = (0, jM.g)();
          const mk = {
            seasonId: hk.seasonId,
            seasonNumber: hk.seasonNumber,
            xp: 0,
            endsInMs: hk.endsAtMs - Qk,
            claimEndsInMs: hk.endsAtMs + hk.claimGraceMs - Qk,
            hasHyperRank: kk,
            claimedFree: [],
            claimedHyper: [],
            xpBoost: null
          };
          Se = {
            ...(0, Te.e)(hk, mk, Gk),
            claimable: [],
            placeholder: !0
          }
        }
        return Se
      }(Jk.getPlayerRanks().includes("hyper"));
      return (0, dG.jsxs)(mG.d, {
        className: "SeasonPassScreen",
        style: mk ? void 0 : Ae,
        bleed: !0,
        children: [null === Zk && "loading" === hk.status && (0, dG.jsx)(hG.b, {}), null === Zk && "error" === hk.status && (0, dG.jsx)(uX, {}), "noSeason" === hk.status && (0, dG.jsx)("div", {
          className: "SeasonPassScreenNotice",
          children: (0, dG.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: (0, hM.g)(Gk)
          })
        }), null !== Zk && (0, dG.jsx)(aX, {
          show: mk,
          view: Zk,
          claimingKeys: "loaded" === hk.status ? hk.claimingKeys : DX,
          loadFailed: "error" === hk.status,
          tab: xk,
          onTabChange: Hk
        })]
      })
    }

    function uX() {
      const {
        t: kk
      } = (0, dk.F)();
      return (0, dG.jsx)(LX, {
        message: kk("seasonPass:errorLoad"),
        onRetry: () => {
          Ax.d.retry()
        }
      })
    }
    const DX = new Set;

    function aX(kk) {
      let {
        show: mk,
        view: Gk,
        claimingKeys: hk,
        loadFailed: ck,
        tab: xk,
        onTabChange: Hk
      } = kk;
      const {
        t: Jk
      } = (0, dk.F)(), Zk = Gk.config.gifting, jk = null !== Zk && "gifting" === xk, Mk = Gk.config.tiers.filter((kk => "needsHyper" === Gk.tileState({
        tier: kk.tier,
        track: "hyper"
      }))).length, nk = hk.size > 0, ek = (0, hX.D)(), Xk = (0, Qk.useRef)({
        view: Gk,
        itemsEnabled: ek
      });
      Xk.current = {
        view: Gk,
        itemsEnabled: ek
      };
      const Uk = (0, Qk.useCallback)((kk => {
          const {
            view: mk,
            itemsEnabled: Gk
          } = Xk.current, Qk = (0, ie.g)(mk.config, kk);
          null !== Qk && (0, Te.r)(Qk, mk, Gk) ? (0, be.l)(Qk, kk) : function(kk) {
            Ax.d.claim(kk).catch((kk => {
              console.error("Failed to claim season pass reward", kk)
            }))
          }(kk)
        }), []),
        {
          body: gk,
          pageTabs: lk
        } = (0, Qk.useContext)(kG.h);
      (0, TX.d)(gk, mk && null !== Zk && lk, (kk => {
        Hk(1 === kk ? "gifting" : "pass")
      }));
      const {
        keys: pk,
        shownKey: qk
      } = ye(!jk && !ck);
      return (0, dG.jsxs)("div", {
        className: MQ()("SeasonPassScreenLoaded", {
          SeasonPassScreenLoadedGifting: jk,
          SeasonPassScreenPlaceholder: Gk.placeholder
        }),
        children: [(0, dG.jsx)(Ye, {
          view: Gk,
          claiming: nk
        }), mk && null !== Zk && !lk && (0, dG.jsx)(ZZ.e, {
          tabs: [{
            value: "pass",
            icon: "ticket-perforated",
            label: Jk("seasonPass:passTab")
          }, {
            value: "gifting",
            icon: "gift",
            label: Jk("seasonPass:giftingTab")
          }],
          value: xk,
          ariaLabel: Jk("seasonPass:title"),
          onChange: Hk,
          swipeable: !0
        }), jk && (0, dG.jsx)(IX, {
          seasonId: Gk.state.seasonId,
          config: Zk,
          accruing: (0, Te.n)(Gk)
        }, Gk.state.seasonId), !jk && ck && (0, dG.jsx)(uX, {}), pk.map((kk => {
          const ck = !mk || kk !== qk;
          return (0, dG.jsxs)(Qk.Fragment, {
            children: [(0, dG.jsx)(re, {
              view: Gk,
              claimingKeys: hk,
              hyperWaitingCount: Mk,
              onClaim: Uk,
              hidden: ck
            }), (0, dG.jsxs)("div", {
              className: "SeasonPassScreenActions",
              style: ck ? Ae : void 0,
              children: [(0, dG.jsx)(Ee, {
                count: Gk.claimable.length,
                claiming: nk
              }), (0, dG.jsx)(te.d, {
                waitingCount: Mk,
                hasHyperRank: Gk.state.hasHyperRank,
                accruing: (0, Te.n)(Gk)
              })]
            })]
          }, kk)
        }))]
      })
    }
    var wX = Gk(4642);

    function EX() {
      return (0, dG.jsx)(wX.b, {
        source: "menuWallet",
        className: "MenuBarWallet"
      })
    }
    var YX = Gk(1508);

    function OX(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return Gk => (0, dG.jsxs)(dG.Fragment, {
        children: [(0, dG.jsx)("span", {
          className: Gk,
          children: kk
        }), mk]
      })
    }

    function KX(kk) {
      return (0, Xk.n)((0, Xk.u)(kk))
    }

    function bX() {
      const {
        t: kk
      } = (0, dk.F)(), {
        gameState: mk
      } = (0, nk.o)(["gameState"]), Gk = (0, Ax.j)(), Qk = WZ(), hk = !!(0, Hk.n)("canCustomiseChar"), ck = (0, AZ.d)(), xk = "inGame" === mk, Zk = kk => () => {
        ek.f.openPage(kk)
      }, jk = [{
        key: KX(gk.p.SETTINGS),
        page: gk.p.SETTINGS,
        seasonPassTab: null,
        icon: "gear",
        title: kk("general:settings"),
        name: OX(kk("general:settings")),
        open: Zk(gk.p.SETTINGS),
        Shown: null
      }];
      if (xk && !hk || jk.push({
          key: KX(gk.p.CUSTOMISATION),
          page: gk.p.CUSTOMISATION,
          seasonPassTab: null,
          icon: "shirt",
          title: kk("general:customize"),
          name: OX(kk("general:customize")),
          open: Zk(gk.p.CUSTOMISATION),
          Shown: null
        }), Jk.featureFlags.useSocialFeatures && jk.push({
          key: KX(gk.p.SOCIAL),
          page: gk.p.SOCIAL,
          seasonPassTab: null,
          icon: "user-group",
          title: kk("socialBar:social"),
          name: OX(kk("socialBar:social"), (0, dG.jsx)(dj.d, {})),
          open: () => {
            (0, Ek.reportAnalyticsClick)({
              id: "social.open_menu",
              value: "menu_tab"
            }), ek.f.openPage(gk.p.SOCIAL)
          },
          Shown: null
        }), Gk) {
        const mk = null !== Gk.gifting;
        jk.push({
          key: KX(gk.p.SEASON_PASS),
          page: gk.p.SEASON_PASS,
          seasonPassTab: mk ? "pass" : null,
          icon: "ticket-perforated",
          title: kk("seasonPass:title"),
          name: OX(kk("seasonPass:title")),
          open: () => {
            (0, Ie.b)("menuTab")
          },
          Shown: null
        }), mk && jk.push({
          key: `${KX(gk.p.SEASON_PASS)}_gifting`,
          page: gk.p.SEASON_PASS,
          seasonPassTab: "gifting",
          icon: "gift",
          title: kk("seasonPass:giftingTab"),
          name: OX(kk("seasonPass:giftingTab")),
          open: () => {
            (0, Ie.b)("menuTab", "gifting")
          },
          Shown: null
        })
      }
      if (lZ) {
        const {
          Label: kk,
          Shown: mk
        } = lZ;
        jk.push({
          key: KX(gk.A),
          page: gk.A,
          seasonPassTab: null,
          icon: "trophy",
          title: null,
          name: mk => (0, dG.jsx)(kk, {
            nameClassName: mk
          }),
          open: Zk(gk.A),
          Shown: mk
        })
      }
      return Qk.shown && jk.push({
        key: KX(gk.p.COSMETIC_SHOP),
        page: gk.p.COSMETIC_SHOP,
        seasonPassTab: null,
        icon: "store",
        title: kk("store:title"),
        name: OX(kk("store:title"), (0, dG.jsx)(VZ, {
          badge: Qk.badge
        })),
        open: Zk(gk.p.COSMETIC_SHOP),
        Shown: null
      }), ck && jk.push({
        key: KX(gk.p.LOBBY_LEADERBOARD),
        page: gk.p.LOBBY_LEADERBOARD,
        seasonPassTab: null,
        icon: zZ.g.icon,
        title: kk("general:lobby"),
        name: OX(kk("general:lobby")),
        open: zZ.g.open,
        Shown: null
      }), jk
    }

    function tX(kk) {
      let {
        entry: mk,
        children: Gk
      } = kk;
      const {
        Shown: Qk
      } = mk;
      return null === Qk ? (0, dG.jsx)(dG.Fragment, {
        children: Gk
      }) : (0, dG.jsx)(Qk, {
        children: Gk
      })
    }

    function BX(kk, mk, Gk) {
      return kk.page === mk && (null === kk.seasonPassTab || kk.seasonPassTab === Gk)
    }
    var NX = Gk(1347);
    const WX = ["full", "named", "compact", "icons"];

    function VX(kk) {
      var mk;
      let {
        entry: Gk,
        open: Qk,
        joined: hk,
        inGame: ck
      } = kk;
      const xk = {
          ...ck ? {
            role: "button"
          } : (0, GG.pb)({
            focusOnClick: !1
          }),
          ...YX.g
        },
        Hk = (0, ld.f)((kk => {
          (0, GG.hb)(kk.currentTarget), Qk || Gk.open()
        }), "pointerup");
      return (0, dG.jsxs)("div", {
        ...xk,
        ...(0, Ek.getAnalyticsClickAttributes)({
          id: "menu.page_tab",
          value: Gk.key
        }, Qk),
        onPointerDown: kk => {
          xk.onPointerDown(kk), Hk.onPointerDown(kk)
        },
        onPointerUp: kk => {
          xk.onPointerUp(kk), Hk.onPointerUp(kk)
        },
        onClick: Hk.onClick,
        title: null !== (mk = Gk.title) && void 0 !== mk ? mk : void 0,
        "aria-current": Qk ? "page" : void 0,
        "data-pad-tab": !0,
        "data-pad-selected": Qk ? "true" : void 0,
        className: MQ()("MenuPageTab", {
          MenuPageTabOpen: Qk,
          MenuPageTabJoined: hk
        }),
        children: [(0, dG.jsx)(QG.c, {
          name: Gk.icon,
          fixedWidth: !0
        }), Gk.name("MenuPageTabName")]
      })
    }

    function zX(kk) {
      let {
        page: mk
      } = kk;
      const {
        t: Gk
      } = (0, dk.F)(), {
        gameState: hk
      } = (0, nk.o)(["gameState"]), ck = bX(), xk = (0, Ie.d)(), [Hk, Jk] = (0, Qk.useState)(null), [Zk, jk] = (0, Qk.useState)(null);
      ! function(kk, mk) {
        (0, Qk.useLayoutEffect)((() => {
          if (!kk || !mk) return;
          const Gk = kk.parentElement,
            Qk = () => mk.offsetWidth <= kk.clientWidth + 1,
            hk = new ResizeObserver((() => {
              var kk;
              if ((0, NX.s)(window.innerWidth, window.innerHeight)) return void(Gk.dataset.pageTabs = "dropdown");
              let mk = WX.indexOf(null !== (kk = Gk.dataset.pageTabs) && void 0 !== kk ? kk : "");
              if (-1 === mk && (mk = void 0 === Gk.dataset.pageTabs ? 0 : WX.length - 1, Gk.dataset.pageTabs = WX[mk]), Qk()) {
                for (; mk > 0; mk--)
                  if (Gk.dataset.pageTabs = WX[mk - 1], !Qk()) return void(Gk.dataset.pageTabs = WX[mk])
              } else {
                for (mk++; mk < WX.length; mk++)
                  if (Gk.dataset.pageTabs = WX[mk], Qk()) return;
                Gk.dataset.pageTabs = "dropdown"
              }
            }));
          hk.observe(Gk), hk.observe(kk), hk.observe(mk);
          for (const mk of Gk.children)
            if (mk !== kk) {
              hk.observe(mk);
              for (const kk of mk.children) hk.observe(kk)
            } return () => {
            hk.disconnect(), delete Gk.dataset.pageTabs
          }
        }), [kk, mk])
      }(Hk, Zk);
      const Mk = "inGame" === hk;
      return (0, dG.jsx)("div", {
        ref: Jk,
        className: "MenuPageTabs",
        children: (0, dG.jsx)("div", {
          ref: jk,
          className: "MenuPageTabsRow",
          role: "group",
          "aria-label": Gk("settingsMenu:menuPages"),
          "data-pad-tabs": "1",
          children: ck.map(((kk, Gk) => (0, dG.jsx)(tX, {
            entry: kk,
            children: (0, dG.jsx)(VX, {
              entry: kk,
              open: BX(kk, mk, xk),
              joined: Gk > 0 && ck[Gk - 1].page === kk.page,
              inGame: Mk
            })
          }, kk.key)))
        })
      })
    }
    var AX = Gk(2113);

    function yX(kk) {
      let {
        entryKey: mk,
        onCount: Gk
      } = kk;
      return (0, Qk.useEffect)((() => (Gk(mk, 1), () => {
        Gk(mk, -1)
      })), [mk, Gk]), null
    }

    function FX(kk) {
      let {
        entry: mk,
        onTouchPick: Gk
      } = kk;
      const Qk = (0, ld.f)((() => {
        Gk(mk)
      }), "pointerup");
      return (0, dG.jsxs)("div", {
        ...YX.g,
        onPointerDown: kk => {
          YX.g.onPointerDown(kk), Qk.onPointerDown(kk)
        },
        onPointerUp: kk => {
          YX.g.onPointerUp(kk), Qk.onPointerUp(kk)
        },
        className: "MenuPageTabsDropdownRow",
        children: [(0, dG.jsx)(QG.c, {
          name: mk.icon,
          fixedWidth: !0
        }), mk.name("MenuPageTabsDropdownRowName")]
      })
    }

    function fX(kk) {
      var mk, Gk;
      let {
        page: hk
      } = kk;
      const {
        t: ck
      } = (0, dk.F)(), {
        gameState: xk
      } = (0, nk.o)(["gameState"]), Hk = bX(), Jk = (0, Ie.d)(), Zk = (0, Qk.useRef)(null), [jk, Mk] = (0, Qk.useState)((() => new Map)), ek = (0, Qk.useCallback)(((kk, mk) => {
        Mk((Gk => {
          var Qk;
          return new Map(Gk).set(kk, (null !== (Qk = Gk.get(kk)) && void 0 !== Qk ? Qk : 0) + mk)
        }))
      }), []);
      (0, Qk.useEffect)((() => {
        const kk = Zk.current;
        return (0, AX.e)((() => (0, AX.s)() && (0, ch.c)(kk)))
      }), []), (0, Qk.useEffect)((() => {
        const kk = Zk.current,
          mk = new ResizeObserver((mk => {
            let [Gk] = mk;
            0 === Gk.contentRect.height && (0, ch.c)(kk)
          }));
        return mk.observe(kk), () => {
          mk.disconnect()
        }
      }), []);
      const Xk = Hk.filter((kk => null !== kk.Shown)),
        Uk = Hk.filter((kk => {
          var mk;
          return null === kk.Shown || (null !== (mk = jk.get(kk.key)) && void 0 !== mk ? mk : 0) > 0
        })),
        gk = Hk.find((kk => BX(kk, hk, Jk))),
        lk = kk => {
          kk !== gk && ((0, Ek.reportAnalyticsClick)({
            id: "menu.page_tab",
            value: kk.key
          }), kk.open())
        },
        pk = kk => {
          (0, ch.c)(Zk.current), lk(kk)
        };
      return (0, dG.jsxs)("div", {
        ref: Zk,
        className: "MenuPageTabsDropdown",
        onPointerDownCapture: kk => {
          (0, GG.hb)(kk.currentTarget)
        },
        children: [Xk.map((kk => (0, dG.jsx)(tX, {
          entry: kk,
          children: (0, dG.jsx)(yX, {
            entryKey: kk.key,
            onCount: ek
          })
        }, kk.key))), (0, dG.jsx)(ch.b, {
          options: Uk.map((kk => ({
            value: kk.key,
            label: (0, dG.jsx)(FX, {
              entry: kk,
              onTouchPick: pk
            })
          }))),
          value: null !== (mk = null === gk || void 0 === gk ? void 0 : gk.key) && void 0 !== mk ? mk : "",
          label: (0, dG.jsxs)(dG.Fragment, {
            children: [(0, dG.jsx)(QG.c, {
              name: null !== (Gk = null === gk || void 0 === gk ? void 0 : gk.icon) && void 0 !== Gk ? Gk : "layer-group",
              fixedWidth: !0
            }), (0, dG.jsxs)("span", {
              className: "MenuPageTabsDropdownCurrent",
              children: [null === gk || void 0 === gk ? void 0 : gk.name("MenuPageTabsDropdownName"), void 0 === gk && (0, dG.jsx)("span", {
                className: "MenuPageTabsDropdownName",
                children: ck("settingsMenu:menuPages")
              })]
            })]
          }),
          keyboard: "inGame" !== xk,
          controlClassName: "MenuPageTabsDropdownControl",
          menuClassName: "MenuPageTabsDropdownMenu",
          onChange: kk => {
            const mk = Uk.find((mk => mk.key === kk.value));
            lk(mk)
          }
        })]
      })
    }
    var rX = Gk(39327),
      sX = Gk(4101),
      kU = Gk(39335),
      mU = Gk(39338),
      GU = Gk(5949),
      QU = Gk(39343),
      hU = Gk(1311);
    const cU = (0, Qk.lazy)((() => Promise.all([Gk.e(147), Gk.e(263), Gk.e(265)]).then((() => Gk(42487))).then((kk => ({
      default: kk.CodeEditor
    })))));

    function xU() {
      ek.f.openPage(gk.p.WORLD_CODE)
    }

    function HU() {
      null === ek.f.topDialog() ? ek.f.close() : ek.f.closePage(gk.p.WORLD_CODE)
    }
    const JU = (0, Qk.memo)((function(kk) {
        let {
          show: mk
        } = kk;
        const {
          gameState: Gk
        } = (0, nk.o)(["gameState"]);
        return "inGame" === Gk && (0, dG.jsx)(Qk.Suspense, {
          fallback: null,
          children: (0, dG.jsx)(cU, {
            show: mk,
            onOpen: xU,
            onClose: HU,
            isLobbyCode: !0
          })
        })
      })),
      dU = (0, UZ.e)() ? (0, Qk.lazy)((() => Promise.all([Gk.e(314), Gk.e(308), Gk.e(312), Gk.e(316), Gk.e(349), Gk.e(350)]).then((() => Gk(44547))))) : null,
      ZU = (0, Qk.memo)((function() {
        const {
          t: kk
        } = (0, dk.F)(), {
          gameState: mk,
          crosshairGameView: Gk,
          everythingMenuOverLoadingScreen: xk,
          worldPanelHud: Hk
        } = (0, nk.o)(["gameState", "crosshairGameView", "everythingMenuOverLoadingScreen", "worldPanelHud"]), Zk = (0, rX.e)("legacyNavigationBar"), jk = (0, ek.j)(), Mk = (0, hU.d)(jk), Uk = (0, Xk.t)(Mk), lk = (0, Xk.l)(Mk), qk = (0, Xk.h)(jk), Ck = (0, Xk.e)(jk), Rk = "inGame" === mk, {
          userContext: Pk
        } = (0, ck.b)(), Lk = (0, mQ.usePurchasesAllowed)(), [ik, Ik] = (0, Qk.useState)(null), Tk = (0, Qk.useRef)(null), vk = (0, Xk.g)(jk, gk.p.CUSTOMISATION);
        (0, Qk.useEffect)((() => {
          vk && (0, Ek.reportAnalyticsClick)({
            id: "customise.open",
            value: (0, sX.e)()
          })
        }), [vk]), (0, Qk.useEffect)((() => {
          !Ck && nk.b.get("everythingMenuOverLoadingScreen") && nk.b.set({
            everythingMenuOverLoadingScreen: !1
          })
        }), [Ck]);
        const Sk = Uk === gk.p.SHOP,
          uk = (0, Qk.useRef)(null),
          Dk = (0, Qk.useCallback)((() => null !== uk.current && (0, rn.f)(uk.current)), []);
        (0, Qk.useEffect)((() => ek.f.registerStepBack(Dk)), [Dk]);
        const ak = Ck && !Gk && null === (0, Xk.D)(jk),
          wk = !(0, Jk.isMobileApp)() && (0, GU.k)() && (0, mH.d)(Pk.getPlayerRanks()),
          Yk = wk && ak && Uk !== gk.p.COSMETIC_SHOP && Uk !== gk.p.WORLD_CODE,
          Ok = !Rk,
          Kk = ak && Ok;
        let bk = Ok || Uk === gk.A ? "1" : "0.85";
        null !== Hk && (bk = "0"), (0, Qk.useLayoutEffect)((() => {
          if (Kk) return nk.b.set({
            menuCoversPage: !0
          }), () => {
            nk.b.set({
              menuCoversPage: !1
            })
          }
        }), [Kk]), (0, mU.e)("EverythingMenuShown", ak), (0, mU.e)("EverythingMenuCoversPage", Kk);
        const tk = (0, Qk.useRef)(null),
          Bk = ak && Rk;
        (0, kU.f)(tk, Bk && lk, ".PauseMenuLeave", "leave"), (0, kU.f)(tk, Bk, ".EverythingMenuBody", "menu");
        const Nk = null !== Uk && !Sk,
          Wk = Nk && Uk !== gk.p.WORLD_CODE && Zk,
          [Vk, zk] = (0, Qk.useState)(null),
          [Ak, yk] = (0, Qk.useState)(null),
          Fk = (0, Qk.useMemo)((() => ({
            page: Vk,
            tabs: Ak,
            body: uk,
            pageTabs: Wk
          })), [Vk, Ak, Wk]),
          [fk, rk] = (0, Qk.useState)(0),
          sk = fk > 0;
        (0, kU.f)(tk, Bk && Nk, sk ? ".MenuPageLeaveOnTabs" : ".MenuPageLeaveInBar", "pageLeave");
        const km = (0, dG.jsx)("div", {
            className: "EverythingMenuBarTabs",
            ref: yk
          }),
          mm = (0, dG.jsx)("div", {
            className: MQ()("EverythingMenuCloseButtonClickZone", {
              EverythingMenuCloseButtonInSlot: null !== ik,
              EverythingMenuCloseButtonInBar: Nk
            }),
            onClick: () => {
              ek.f.closeTop()
            },
            children: (0, dG.jsx)(GG.g, {
              className: "EverythingMenuCloseButton",
              padBack: null === ik
            })
          });
        return (0, dG.jsx)(rx.d, {
          showing: Ck,
          globallyUniqueKey: XZ.d,
          alwaysMountChildren: !0,
          keepsMovement: Sk,
          doGameplayStartStopOnShow: Rk && Uk !== gk.p.WORLD_CODE,
          children: (0, dG.jsx)(kH.e, {
            className: MQ()("EverythingMenuContainer", {
              EverythingMenuOverLoadingScreen: xk,
              EverythingMenuWorldTouchControl: "touchControls" === Hk
            }),
            show: ak,
            children: (0, dG.jsx)(sx.b, {
              close: () => {
                ek.f.back()
              },
              escDoesExit: Uk !== gk.p.WORLD_CODE,
              togglePointerLock: !1,
              closeClassnameList: null !== ik ? Bd : void 0,
              closeOnPressBackground: Wd,
              children: (0, dG.jsxs)("div", {
                className: MQ()("EverythingMenu", {
                  EverythingMenuWithBar: Nk && !sk,
                  EverythingMenuWithAd: Yk
                }),
                ref: tk,
                style: {
                  "--everythingMenuBodyBackgroundOpacity": bk
                },
                children: [(null !== Uk && !Nk || lk && !Rk) && null === ik && mm, null !== Uk && null !== ik && (0, hk.createPortal)(mm, ik), (0, dG.jsx)("div", {
                  ref: uk,
                  className: "EverythingMenuBody",
                  "data-pad-initial-area": !0,
                  "data-pad-tab-panel": !0,
                  children: (0, dG.jsx)(kG.h.Provider, {
                    value: Fk,
                    children: (0, dG.jsxs)(kG.c.Provider, {
                      value: rk,
                      children: [(qk || Rk) && (0, dG.jsx)(Mj, {
                        open: qk,
                        show: lk
                      }), (0, dG.jsx)(tx, {
                        show: Uk === gk.p.SETTINGS
                      }), (0, dG.jsx)(fx, {
                        show: Uk === gk.p.CUSTOMISATION
                      }), (0, dG.jsx)(Zd.Provider, {
                        value: Ik,
                        children: (0, dG.jsx)(Qk.Suspense, {
                          fallback: null,
                          children: (0, dG.jsx)(QZ, {
                            show: Sk
                          })
                        })
                      }), (0, dG.jsx)(nZ, {
                        show: Uk === gk.p.LOBBY_LEADERBOARD
                      }), Lk && (0, dG.jsx)(fn, {
                        show: Uk === gk.p.COSMETIC_SHOP
                      }), !Lk && (0, dG.jsx)(un, {
                        show: Uk === gk.p.COSMETIC_SHOP
                      }), (0, dG.jsx)(Pe, {
                        show: Uk === gk.p.SOCIAL
                      }), (0, dG.jsx)(vX, {
                        show: Uk === gk.p.SEASON_PASS
                      }), (0, dG.jsx)(JU, {
                        show: Uk === gk.p.WORLD_CODE
                      }), dU && Uk === gk.A && (0, dG.jsx)(Qk.Suspense, {
                        fallback: null,
                        children: (0, dG.jsx)(dU, {})
                      })]
                    })
                  })
                }), Nk && (0, dG.jsxs)("div", {
                  className: MQ()("EverythingMenuBar", {
                    EverythingMenuBarCornerOnly: sk,
                    EverythingMenuBarWithPageTabs: Wk
                  }),
                  "data-taps-while-playing": "touchControls" === Hk ? "" : void 0,
                  children: [(0, dG.jsxs)("div", {
                    className: "EverythingMenuBarStart",
                    children: [!sk && (0, dG.jsx)(qZ.e, {
                      place: "bar"
                    }), Wk && (0, dG.jsx)(fX, {
                      page: Uk
                    }), Wk && km, (0, dG.jsx)("div", {
                      className: "EverythingMenuBarPage",
                      ref: zk
                    })]
                  }), !Wk && km, Wk && (0, dG.jsx)(zX, {
                    page: Uk
                  }), (0, dG.jsxs)("div", {
                    className: "EverythingMenuBarControls",
                    children: [!Rk && (0, pk.isDiscordClient)() && (0, dG.jsx)(GG.S, {
                      className: "EverythingMenuDiscordExit",
                      onClick: () => {
                        (0, tQ.v)()
                      },
                      children: kk("settingsMenu:exitGame")
                    }), Lk && (0, dG.jsx)(EX, {}), null === ik && mm]
                  })]
                }), (0, dG.jsx)(Qk.Suspense, {
                  fallback: null,
                  children: (0, dG.jsx)(QU.d, {})
                }), wk && (0, dG.jsx)(kH.e, {
                  ref: Tk,
                  className: MQ()("EverythingMenuBannerDiv", {
                    EverythingMenuBannerDivShop: Sk
                  }),
                  show: Yk,
                  "data-pad-hint-bar-avoid": !0,
                  "data-pad-no-step-in": !0,
                  children: (0, dG.jsx)(sn.d, {
                    info: {
                      adId: 2,
                      adType: "leaderboard",
                      adAlias: "banner_shop"
                    },
                    sizeInfo: {
                      parentRef: Tk
                    },
                    showing: Yk,
                    verticalAlign: "center",
                    noFillShowBloxdAdProbability: 1
                  })
                })]
              })
            })
          })
        })
      }))
  },
  39236: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => dk,
      e: () => Zk
    });
    const Qk = Gk.p + "static/media/giftCard2100.1e9900c2f585fe0ff91c.webp",
      hk = Gk.p + "static/media/giftCard2100_small.163477753d762e232e88.webp",
      ck = Gk.p + "static/media/giftCard5250.2ed4e9ee30146af0e587.webp",
      xk = Gk.p + "static/media/giftCard11000.3e5f7d5784d8e615234e.webp",
      Hk = Gk.p + "static/media/giftCard22000.df0ce854936817fd62f1.webp",
      Jk = new Map([
        [2100, Qk],
        [5250, ck],
        [11e3, xk],
        [22e3, Hk]
      ]);

    function dk(kk) {
      return Jk.get(kk)
    }
    const Zk = hk
  },
  39269: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Xk,
      f: () => gk
    });
    Gk(39274);
    var Qk = Gk(68),
      hk = Gk(1291),
      ck = Gk.n(hk),
      xk = Gk(1424),
      Hk = Gk(1500),
      Jk = Gk(1913),
      dk = Gk(4639),
      Zk = Gk(1807),
      jk = Gk(4204),
      Mk = Gk(5012),
      nk = Gk(3240),
      ek = Gk(1322);

    function Xk(kk) {
      let {
        endsAt: mk,
        className: Gk,
        children: Qk
      } = kk;
      return (0, ek.jsxs)(Hk.c, {
        level: 2,
        as: "span",
        className: ck()("NewPlayerDealClock", Gk),
        children: [(0, ek.jsx)(Zk.c, {
          name: "hourglass"
        }), (0, ek.jsx)(dk.d, {
          toTime: mk
        }), Qk]
      })
    }

    function Uk(kk) {
      let {
        offered: mk,
        needsLogin: Gk,
        busy: Qk,
        highlight: hk,
        lit: dk,
        onBuy: Zk
      } = kk;
      const {
        t: Xk
      } = (0, xk.F)(), {
        pack: Uk
      } = mk, gk = (0, Mk.i)(mk.package), lk = Xk("newPlayerDeal:split", {
        usual: Uk.usualGems.toLocaleString(),
        bonus: (Uk.gems - Uk.usualGems).toLocaleString()
      });
      return (0, ek.jsxs)(Hk.c, {
        level: 2,
        className: ck()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: hk
        }),
        children: [(0, ek.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [dk && (0, ek.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, ek.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, ek.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, ek.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, ek.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, ek.jsx)("img", {
            src: nk.c[mk.tier],
            alt: "",
            draggable: !1
          }), (0, ek.jsx)(Hk.c, {
            level: 3,
            as: "span",
            className: "NewPlayerDealTag",
            children: Xk("newPlayerDeal:tag")
          })]
        }), (0, ek.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, ek.jsx)(jk.f, {
            className: "NewPlayerDealPackAmount",
            amount: Uk.gems
          }), dk && (0, ek.jsx)(Hk.c, {
            level: 2,
            as: "span",
            className: "NewPlayerDealSplit",
            children: lk
          }), !dk && (0, ek.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: lk
          })]
        }), (0, ek.jsx)(Jk.k, {
          className: "NewPlayerDealBuy",
          loading: Qk,
          onClick: Zk,
          ariaLabel: Xk("newPlayerDeal:buyLabel", {
            amount: Uk.gems.toLocaleString(),
            price: gk
          }),
          children: Xk(Gk ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: gk
          })
        })]
      })
    }

    function gk(kk) {
      let {
        view: mk,
        needsLogin: Gk,
        busy: hk,
        highlight: Jk,
        lit: dk = !1,
        limitBelow: Zk = !0,
        onBuy: jk
      } = kk;
      const {
        t: Mk
      } = (0, xk.F)();
      return (0, ek.jsxs)("div", {
        className: ck()("NewPlayerDealPacks", mk.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [mk.packs.map(((kk, mk) => (0, ek.jsxs)(Qk.Fragment, {
          children: [mk > 0 && (0, ek.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, ek.jsx)("i", {})
          }), (0, ek.jsx)(Uk, {
            offered: kk,
            needsLogin: Gk,
            busy: hk,
            highlight: Jk === kk.pack.packageId,
            lit: dk,
            onBuy: () => {
              jk(kk)
            }
          })]
        }, kk.pack.packageId))), Zk && (0, ek.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, ek.jsx)(Hk.c, {
            level: 2,
            as: "span",
            className: "NewPlayerDealLimit",
            children: Mk("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  39279: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Tk,
      h: () => Sk,
      i: () => Ik
    });
    Gk(39274);
    var Qk = Gk(4719),
      hk = Gk(1935),
      ck = Gk(4704),
      xk = Gk(4770),
      Hk = Gk(4845),
      Jk = Gk(4829),
      dk = Gk(4747),
      Zk = Gk(1424),
      jk = Gk(1757),
      Mk = Gk(1355),
      nk = Gk(1913),
      ek = Gk(1807),
      Xk = Gk(4204),
      Uk = Gk(4650),
      gk = Gk(4784),
      lk = Gk(4623),
      pk = Gk(4626),
      qk = Gk(4633),
      Ck = Gk(1322);
    const Rk = new Hk.c(dk.getBillingClient, dk.addPurchaseRecordListener);

    function Pk(kk, mk) {
      return (null === kk || !(0, lk.p)(kk)) && ((0, hk.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${mk.pack.packageId}`
      }), null !== kk && (0, lk.r)(kk), (0, gk.q)() || Tk(mk.pack.gems), !0)
    }
    const Lk = "newPlayerDeal";

    function ik(kk, mk) {
      const Gk = kk.packs[mk];
      return void 0 === Gk ? null : {
        pkg: Gk.package,
        hostInput: (0, Jk.e)(Lk, null)
      }
    }

    function Ik(kk, mk) {
      const Gk = null === (0, pk.p)() && !mk;
      (0, Jk.k)(Gk ? ik(kk, 0) : null), (0, Jk.k)(Gk ? ik(kk, 1) : null)
    }

    function Tk(kk) {
      jk.NotificationProvider.showCustomPopup({
        body: mk => (0, Ck.jsx)(vk, {
          gems: kk,
          close: mk
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function vk(kk) {
      let {
        gems: mk,
        close: Gk
      } = kk;
      const {
        t: Qk
      } = (0, Zk.F)();
      return (0, Ck.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, Ck.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, Ck.jsx)(ek.c, {
            name: "circle-check"
          }), (0, Ck.jsx)(Xk.f, {
            amount: mk
          }), (0, Ck.jsx)("span", {
            children: Qk("newPlayerDeal:added")
          })]
        }), (0, Ck.jsx)(nk.k, {
          className: "NewPlayerDealAddedOk",
          onClick: Gk,
          children: Qk("general:ok")
        })]
      })
    }

    function Sk(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: Gk
      } = (0, Mk.b)(), hk = (kk, Gk) => {
        mk(), (0, ck.c)(kk, Gk, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: Hk,
        notice: Jk,
        buy: Zk
      } = (0, xk.d)(hk), jk = (0, dk.usePageBillingEligible)(Gk), nk = (0, pk.p)(), ek = null === nk ? !jk : nk.guest && !Gk.isLoggedIn();
      return {
        purchaseUnderWay: Hk,
        notice: Jk,
        needsLogin: ek,
        buyPack: function(mk, ck) {
          (0, lk.A)("new_player_deal.buy", (0, qk.b)(mk.arm, kk, ck.pack.packageId)), null === nk ? Zk(function(kk) {
            return {
              sku: kk.pack.packageId,
              tier: kk.tier,
              amount: kk.pack.gems,
              bonusPercent: 0,
              package: kk.package
            }
          }(ck), null, Lk, {
            followPending: !1
          }).then((kk => {
            ! function(kk, mk, Gk) {
              const hk = (0, lk.e)(mk);
              switch (kk.kind) {
                case "completed":
                  Pk(hk, Gk);
                  break;
                case "pending":
                case "blocked":
                  Rk.followForPage(kk.intentId, (() => {
                    Uk.premiumCurrencyWalletStore.refresh(), Pk(hk, Gk)
                  }));
                  break;
                case "unknownPackage":
                  (0, lk.J)(mk, null);
                  break;
                case "failed":
                  kk.errorKey === Qk.g.newPlayerDealUnavailable && (0, lk.J)(mk, null)
              }
            }(kk, Gk, ck)
          })) : ek ? hk(ck.pack.packageId, null) : Pk((0, lk.e)(Gk), ck) && (0, gk.q)() && (0, gk.w)({
            amount: ck.pack.gems,
            bonus: 0,
            bonusTrack: null,
            tier: ck.tier,
            key: null,
            heldInWallet: 0
          })
        }
      }
    }
  },
  39343: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Rk,
      h: () => Lk,
      j: () => Pk
    });
    var Qk = Gk(68),
      hk = Gk(439),
      ck = Gk(4249),
      xk = Gk(1500),
      Hk = Gk(1913),
      Jk = Gk(1807),
      dk = Gk(1424),
      Zk = Gk(19),
      jk = Gk(1307),
      Mk = Gk(39345),
      nk = Gk(10161),
      ek = Gk(39351);
    const Xk = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];

    function Uk(kk, mk) {
      const Gk = 0 === kk.kills ? null : mk(1 === kk.kills && kk.finalKill ? "postMatch:potgFinalKill" : Xk[Math.min(kk.kills, Xk.length - 1)]);
      if (0 === kk.beds) return null !== Gk && void 0 !== Gk ? Gk : "";
      if (null === Gk) return 1 === kk.beds ? mk("postMatch:potgBedBreak") : mk("postMatch:potgBedBreaks", {
        count: String(kk.beds)
      });
      const Qk = 1 === kk.beds ? mk("postMatch:potgBedBreakJoined") : mk("postMatch:potgBedBreaks", {
        count: String(kk.beds)
      });
      return mk("postMatch:potgKillsAndBeds", {
        kills: Gk,
        beds: Qk
      })
    }
    var gk = Gk(39353),
      lk = Gk(1322);
    let pk = null;
    const qk = new Set;

    function Ck() {
      const kk = Pk(),
        mk = function() {
          const [kk, mk] = (0, Qk.useState)(pk);
          return (0, Qk.useEffect)((() => {
            const kk = () => {
              mk(pk)
            };
            return qk.add(kk), kk(), () => {
              qk.delete(kk)
            }
          }), []), kk
        }(),
        Gk = (0, gk.i)(),
        hk = (0, Mk.b)(),
        {
          isUiHidden: ck
        } = (0, Zk.o)(["isUiHidden"]);
      return null === kk || mk === kk.key || Gk || hk || ck ? null : kk
    }

    function Rk() {
      const kk = Ck(),
        mk = function() {
          const {
            isTouchScreen: kk,
            menuStack: mk
          } = (0, Zk.o)(["isTouchScreen", "menuStack"]);
          return !kk && (0, jk.e)(mk) && !(0, jk.g)(mk, hk.p.SHOP) && !(0, jk.g)(mk, hk.p.WORLD_CODE)
        }(),
        {
          crosshairGameView: Gk
        } = (0, Zk.o)(["crosshairGameView"]);
      return null === kk || !mk || Gk ? null : (0, lk.jsx)("div", {
        className: "MatchReplayMenuRow",
        children: (0, lk.jsx)(Lk, {
          offer: kk,
          close: () => {
            ! function(kk) {
              pk = kk;
              for (const mk of qk) mk()
            }(kk.key)
          }
        })
      })
    }

    function Pk() {
      const kk = (0, ck.n)("matchReplay");
      return null !== kk && (0, nk.i)(kk.key) ? null : kk
    }

    function Lk(kk) {
      let {
        offer: mk,
        close: Gk
      } = kk;
      const {
        t: Qk
      } = (0, dk.F)();
      return (0, lk.jsxs)(xk.c, {
        level: 2,
        surface: "hud",
        className: "MatchReplayCard",
        children: [null !== mk.play && (0, lk.jsxs)("div", {
          className: "MatchReplayCardText",
          children: [(0, lk.jsx)("div", {
            className: "MatchReplayCardTitle SmallTextBold",
            children: Qk("postMatch:playOfTheGame", {
              name: mk.play.name
            })
          }), (0, lk.jsx)("div", {
            className: "MatchReplayCardPlay SmallTextLight",
            children: Uk(mk.play, Qk)
          })]
        }), (0, lk.jsxs)(Hk.f, {
          className: "MatchReplayCardWatch",
          onClick: () => {
            var kk, Gk;
            (0, nk.n)(mk.key, null !== (kk = null === (Gk = mk.play) || void 0 === Gk ? void 0 : Gk.playerEntityId) && void 0 !== kk ? kk : null).catch(ek.f)
          },
          analyticsClick: {
            id: "post_match.watch_replay"
          },
          touchPressOn: "pointerup",
          children: [(0, lk.jsx)(Jk.c, {
            name: "play"
          }), " ", null !== mk.play ? Qk("postMatch:watch") : Qk("postMatch:watchMatch")]
        }), void 0 !== Gk && (0, lk.jsx)(Hk.g, {
          className: "MatchReplayCardClose",
          onClick: Gk,
          touchPressOn: "pointerup"
        })]
      })
    }
  },
  38802: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => nk
    });
    var Qk = Gk(68),
      hk = Gk(1494),
      ck = Gk(1424),
      xk = Gk(110),
      Hk = Gk(38807),
      Jk = Gk(1355),
      dk = Gk(1913),
      Zk = Gk(2214),
      jk = Gk(1807),
      Mk = Gk(1322);

    function nk(kk) {
      var mk;
      let {
        onRenamed: Gk,
        passEscape: nk = !1,
        autoFocus: ek = !1
      } = kk;
      const {
        t: Xk
      } = (0, ck.F)(), {
        userContext: Uk
      } = (0, Jk.b)(), [gk, lk] = (0, Qk.useState)(null !== (mk = Uk.getPlayerName()) && void 0 !== mk ? mk : ""), [pk, qk] = (0, Qk.useState)(null), [Ck, Rk] = (0, Qk.useState)(!1), Pk = (0, Qk.useRef)(null), Lk = (0, Qk.useRef)(Gk);
      Lk.current = Gk;
      const ik = (0, Qk.useRef)(!0);

      function Ik(kk) {
        kk !== gk && ((0, hk.j)(kk) ? (kk = (0, hk.l)(kk), qk(Xk("homePage:nameCharacters"))) : qk(null), Pk.current && (Pk.current.value = kk), lk(kk))
      }
      return (0, Qk.useEffect)((() => (ik.current = !0, () => {
        ik.current = !1
      })), []), (0, Qk.useEffect)((() => {
        var kk;
        lk(null !== (kk = Uk.getPlayerName()) && void 0 !== kk ? kk : "")
      }), [Uk]), (0, Qk.useEffect)((() => {
        const kk = Pk.current;
        ek && kk && (kk.focus(), kk.setSelectionRange(kk.value.length, kk.value.length))
      }), []), (0, Mk.jsxs)(Mk.Fragment, {
        children: [(0, Mk.jsxs)("div", {
          className: "EnterAccNameDivWrapper",
          "data-pad-initial-area": !0,
          children: [(0, Mk.jsxs)("div", {
            className: "EnterAccNameInputRow",
            children: [xk.featureFlags.canChangeName && (0, Mk.jsx)(Zk.d, {
              className: "EnterName",
              placeholderText: Xk("homePage:enterName"),
              maxLength: hk.h,
              defaultValue: gk,
              onValueChange: kk => {
                Ik(kk)
              },
              forcedText: Ck || !xk.featureFlags.canChangeName ? gk : null,
              blurOnEnter: !0,
              passEscape: nk,
              domRef: Pk
            }), (0, Mk.jsx)(dk.d, {
              className: "ChooseRandomNameButton",
              onClick: () => {
                Ik((0, hk.d)())
              },
              children: (0, Mk.jsx)(jk.c, {
                name: "dice",
                className: "ChooseRandomNameIcon"
              })
            }), !xk.featureFlags.canChangeName && (0, Mk.jsx)("div", {
              className: "EnterName NoInput",
              children: (0, hk.c)(gk, !xk.featureFlags.canSeeRealPlayerNames)
            })]
          }), (0, Mk.jsx)(dk.d, {
            className: "ChooseNameButton",
            disabled: Ck || gk === Uk.getPlayerName(),
            onClick: () => {
              gk.length < hk.i ? qk(Xk("homePage:changeNameMinLengthError", {
                length: hk.i
              })) : gk.length > hk.h ? qk(Xk("homePage:changeNameMaxLengthError", {
                length: hk.h
              })) : (Rk(!0), qk(null), (0, Hk.h)(Uk, gk).then((kk => {
                var mk;
                "changed" === kk.outcome && (null === (mk = Lk.current) || void 0 === mk || mk.call(Lk, kk.name));
                ik.current && (Rk(!1), "taken" === kk.outcome ? qk(Xk("homePage:nameTaken")) : "refused" === kk.outcome ? qk(kk.message) : "failed" === kk.outcome && qk(Xk((0, Hk.g)(kk.failure))))
              })))
            },
            children: Xk("general:choose")
          })]
        }), pk && (0, Mk.jsx)("div", {
          className: "ChooseAccNameError",
          children: pk
        })]
      })
    }
  },
  39134: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Mk
    });
    var Qk = Gk(1500),
      hk = Gk(1291),
      ck = Gk.n(hk),
      xk = Gk(1935),
      Hk = Gk(1931),
      Jk = Gk(2786),
      dk = Gk(2548),
      Zk = Gk(1322);

    function jk(kk) {
      return Array.isArray(kk) ? kk.map((kk => "object" === typeof kk && "style" in kk && kk.style ? {
        ...kk,
        style: {
          ...kk.style,
          colour: void 0,
          color: void 0
        }
      } : kk)) : kk
    }

    function Mk(kk) {
      var mk, Gk;
      let {
        title: hk,
        buttonText: Mk,
        onClick: nk,
        analyticsClick: ek,
        touchPressOn: Xk,
        compact: Uk = !1
      } = kk;
      return (0, Zk.jsxs)(Qk.c, {
        level: 2,
        className: ck()("ShopHyperOffer", {
          Compact: Uk
        }),
        "data-pad-focusable": !0,
        ...(0, xk.getAnalyticsClickAttributes)(ek),
        ...Xk ? (0, Hk.f)(nk, Xk) : {
          onClick: nk
        },
        children: [(0, Zk.jsx)(Jk.d, {
          className: "ShopHyperOfferLogo"
        }), (0, Zk.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, Zk.jsx)(dk.d, {
            text: null !== (mk = jk(hk)) && void 0 !== mk ? mk : ""
          })
        }), !Uk && void 0 !== Mk && (0, Zk.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, Zk.jsx)(dk.d, {
            text: null !== (Gk = jk(Mk)) && void 0 !== Gk ? Gk : ""
          })
        })]
      })
    }
  },
  38811: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => jk,
      d: () => Zk
    });
    var Qk = Gk(1424),
      hk = Gk(110),
      ck = Gk(7216),
      xk = Gk(1355),
      Hk = Gk(1913),
      Jk = Gk(1807),
      dk = Gk(1322);

    function Zk(kk) {
      return hk.featureFlags.useLogin && (null !== kk.loggedInInfo || kk.isLoggedIn())
    }

    function jk(kk) {
      let {
        className: mk
      } = kk;
      const {
        t: Gk
      } = (0, Qk.F)(), {
        userContext: hk
      } = (0, xk.b)();
      return Zk(hk) ? (0, dk.jsxs)(Hk.S, {
        onClick: () => {
          (0, ck.d)(hk.whamm)
        },
        analyticsClick: {
          id: "auth.sign_out",
          value: hk.type
        },
        className: mk,
        children: [(0, dk.jsx)(Jk.c, {
          name: "right-from-bracket"
        }), Gk("auth:signOut")]
      }) : null
    }
  },
  38818: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => gk
    });
    var Qk = Gk(1291),
      hk = Gk.n(Qk),
      ck = Gk(7075),
      xk = Gk(1424),
      Hk = Gk(1807),
      Jk = Gk(1913),
      dk = Gk(1958),
      Zk = Gk(1757),
      jk = Gk(4432),
      Mk = Gk(1500),
      nk = Gk(1322);
    const ek = {
      youtube: {
        icon: "youtube",
        color: "#FF0033",
        name: "YouTube"
      },
      tiktok: {
        icon: "tiktok",
        color: "#0F0F0F",
        name: "TikTok"
      },
      instagram: {
        icon: "instagram",
        color: "#E1306C",
        name: "Instagram"
      },
      twitter: {
        icon: "x-twitter",
        color: "#0F0F0F",
        name: "X"
      },
      twitch: {
        icon: "twitch",
        color: "#9146FF",
        name: "Twitch"
      }
    };

    function Xk(kk) {
      let {
        platform: mk
      } = kk;
      const Gk = "youtube" === mk;
      return (0, nk.jsxs)("span", {
        className: hk()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: Gk
        }),
        children: [Gk && (0, nk.jsx)(jk.d, {
          variant: "white"
        }), !Gk && (0, nk.jsx)(Hk.c, {
          name: ek[mk].icon,
          kit: "brands"
        })]
      })
    }

    function Uk(kk) {
      let {
        platform: mk,
        link: Gk,
        editable: Qk,
        userContext: hk,
        onLinksUpdated: jk
      } = kk;
      const {
        t: Uk
      } = (0, xk.F)(), gk = ek[mk];
      if (!Gk && !Qk) return null;

      function lk() {
        var kk;
        if (!hk || !jk) return;
        Zk.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: gk.name
            }
          },
          prefixText: ck.u[mk],
          placeholderText: "playBloxd",
          initialValue: null !== (kk = null === Gk || void 0 === Gk ? void 0 : Gk.handle) && void 0 !== kk ? kk : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: Gk ? "general:remove" : void 0
        }).getResult().then((async kk => {
          if ("notificationTornDown" !== kk && null !== kk) try {
            "submit" === kk.type ? await dk.b.setSocialLink(hk, mk, kk.value) : await dk.b.clearSocialLink(hk, mk), jk()
          } catch (Gk) {
            console.error("Failed to update social link", Gk), Zk.NotificationProvider.showAlertPopup({
              title: Gk.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (Gk) {
        const kk = `@${Gk.handle}`;
        return (0, nk.jsxs)(Mk.c, {
          as: "a",
          level: 3,
          interactive: !0,
          className: "PlayerProfileSocialLink",
          style: {
            "--boxBackground": gk.color
          },
          href: Gk.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, nk.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, nk.jsx)(Xk, {
              platform: mk
            }), (0, nk.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, nk.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: kk
              })
            })]
          }), Qk && (0, nk.jsx)(Mk.c, {
            as: "button",
            level: 3,
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, Jk.pb)({
              stopPropagation: !0
            }),
            onClick: kk => {
              kk.stopPropagation(), kk.preventDefault(), lk()
            },
            children: (0, nk.jsx)(Hk.c, {
              name: "pen-to-square"
            })
          }), !Qk && (0, nk.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, nk.jsx)(Hk.c, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, nk.jsxs)(Mk.c, {
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          "--boxBackground": gk.color
        },
        ...(0, Jk.pb)(),
        onClick: () => {
          lk()
        },
        children: [(0, nk.jsx)(Xk, {
          platform: mk
        }), (0, nk.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, nk.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: gk.name
          }), (0, nk.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: Uk("homePage:profileSocialLinkAdd")
          })]
        }), (0, nk.jsx)(Mk.c, {
          as: "span",
          level: 3,
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, nk.jsx)(Hk.c, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function gk(kk) {
      let {
        socialLinks: mk,
        editable: Gk = !1,
        userContext: Qk,
        onLinksUpdated: hk
      } = kk;
      if (!Gk && 0 === mk.length) return null;
      const xk = new Map(mk.map((kk => [kk.platform, kk]))),
        Hk = Gk ? ck.r : mk.map((kk => kk.platform));
      return (0, nk.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, nk.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: Hk.map((kk => (0, nk.jsx)(Uk, {
            platform: kk,
            link: xk.get(kk),
            editable: Gk,
            userContext: Qk,
            onLinksUpdated: hk
          }, kk)))
        })
      })
    }
  },
  39234: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => hk
    });
    var Qk = Gk(1322);

    function hk(kk) {
      let {
        title: mk
      } = kk;
      return (0, Qk.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, Qk.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: mk
        })
      })
    }
  },
  38768: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      prefetchStoreOffers: () => Hk
    });
    var Qk = Gk(19),
      hk = Gk(4738),
      ck = Gk(2319),
      xk = Gk(10045);

    function Hk(kk) {
      let mk = !1;
      (0, ck.d)((() => {
        (0, hk.j)();
        (mk || void 0 === kk ? "landingPage" === Qk.b.get("gameState") : kk) && (0, xk.b)()
      })), mk = !0
    }
  },
  39111: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => ck
    });
    var Qk = Gk(6957),
      hk = Gk(6946);

    function ck(kk) {
      let {
        children: mk,
        showing: Gk,
        globallyUniqueKey: ck,
        alwaysMountChildren: xk = !1,
        doGameplayStartStopOnShow: Hk = !0,
        keepsMovement: Jk = !1
      } = kk;
      return (0, hk.e)(!0, Gk, ck, Jk), (0, Qk.b)(Hk, Gk), Gk || xk ? mk : null
    }
  },
  39166: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => xk
    });
    var Qk = Gk(1291),
      hk = Gk.n(Qk),
      ck = Gk(1322);

    function xk(kk) {
      let {
        owned: mk,
        total: Gk
      } = kk;
      return Gk <= 1 ? null : (0, ck.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: Gk
        }, ((kk, Gk) => (0, ck.jsx)("span", {
          className: hk()("TierPip", {
            Filled: Gk < mk
          })
        }, Gk)))
      })
    }
  },
  39106: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => jk,
      e: () => Xk,
      i: () => Uk
    });
    var Qk = Gk(68),
      hk = Gk(439),
      ck = Gk(19),
      xk = Gk(1307),
      Hk = Gk(4576),
      Jk = Gk(4582),
      dk = Gk(27);
    let Zk = null;

    function jk() {
      Zk = null
    }

    function Mk(kk) {
      const mk = kk.getOwnedCosmeticPacks(),
        Gk = (0, Jk.e)(kk.dailyDrop, mk);
      return (kk, Qk) => (0, Hk.z)(kk, Qk, mk) || (0, Jk.f)(Gk, kk, Qk)
    }

    function nk(kk, mk) {
      const Gk = {};
      for (const Qk of Object.keys(kk)) {
        const hk = kk[Qk];
        void 0 !== hk && mk(Qk, hk) && (Gk[Qk] = hk)
      }
      return Gk
    }

    function ek(kk, mk) {
      return null === Zk || (0, xk.t)(kk) !== hk.p.CUSTOMISATION || Zk.account !== mk ? null : Zk
    }

    function Xk(kk) {
      (0, Qk.useEffect)((() => {
        jk()
      }), []);
      const [mk] = (0, Qk.useState)((() => {
        const mk = ek(ck.b.get("menuStack"), kk.whamm);
        if (null === mk) return null;
        const Gk = function(kk, mk, Gk, Qk, hk) {
          const ck = {},
            xk = {};
          let Hk = !1,
            Jk = !1;
          for (const Zk of Object.keys(kk)) {
            const dk = kk[Zk];
            if (void 0 === dk || Gk[Zk] !== Qk[Zk]) continue;
            const jk = hk(Zk, dk);
            mk[Zk] !== dk || jk ? (ck[Zk] = dk, xk[Zk] = jk, Hk ||= jk) : Jk = !0
          }
          if (!Hk) return {};
          if (!Jk) return ck;
          const dk = {};
          for (const Zk of Object.keys(ck)) xk[Zk] && (dk[Zk] = ck[Zk]);
          return dk
        }(mk.triedOn, mk.lockedThen, mk.worn, kk.getPlayerCosmetics(), Mk(kk));
        return {
          ...mk,
          triedOn: Gk
        }
      }));
      return mk
    }

    function Uk(kk, mk, Gk) {
      const Hk = (0, Qk.useRef)({
        userContext: kk,
        state: mk,
        scrollTop: Gk
      });
      Hk.current = {
        userContext: kk,
        state: mk,
        scrollTop: Gk
      }, (0, Qk.useEffect)((() => () => {
        const kk = Hk.current;
        ! function(kk, mk) {
          const Gk = (0, xk.g)(kk, hk.p.CUSTOMISATION) && (0, xk.t)(kk) !== hk.p.CUSTOMISATION;
          Zk = Gk ? mk : null
        }(ck.b.get("menuStack"), function(kk, mk, Gk, Qk) {
          return {
            ...mk,
            account: kk.whamm,
            scrollTop: Gk,
            worn: {
              ...kk.getPlayerCosmetics()
            },
            lockedThen: nk(mk.triedOn, Qk)
          }
        }(kk.userContext, kk.state, kk.scrollTop(), Mk(kk.userContext)))
      }), [])
    }
    dk.l.subscribe("appManagerUpdated|menuStack", (kk => {
      ! function(kk) {
        null === Zk || (0, xk.g)(kk, hk.p.CUSTOMISATION) || (Zk = null)
      }(kk)
    }))
  },
  39186: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => dk,
      d: () => Jk,
      h: () => Hk
    });
    var Qk = Gk(151);
    const hk = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let ck = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      xk = hk;
    new Map, new Map, new Map;

    function Hk(kk) {
      var mk;
      return null !== (mk = (0, Qk.e)(ck, kk)) && void 0 !== mk ? mk : null
    }

    function Jk(kk) {
      var mk;
      return null !== (mk = (0, Qk.e)(xk, kk)) && void 0 !== mk ? mk : null
    }

    function dk(kk, mk) {
      const Gk = kk[mk];
      return void 0 === Gk || null === ("pet" === mk ? Hk(Gk) : Jk(Gk)) ? null : Gk
    }
  },
  39098: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => ck,
      d: () => xk,
      f: () => Jk,
      j: () => dk,
      m: () => Hk
    });
    var Qk = Gk(110),
      hk = Gk(2316);
    const ck = ".bloxdreplay",
      xk = "application/octet-stream";

    function Hk() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${ck}`
    }

    function Jk() {
      return !(0, Qk.isMobileApp)()
    }

    function dk(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Hk();
      return (0, hk.c)(new Blob([kk], {
        type: xk
      }), mk), mk
    }
  },
  10185: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => xk,
      i: () => ck
    });
    var Qk = Gk(10170);
    let hk = {
      open: async () => {
        throw new Error(Qk.c.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function ck(kk) {
      hk = kk
    }

    function xk() {
      return hk
    }
  },
  10170: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => xk,
      g: () => dk,
      k: () => Zk,
      n: () => Jk
    });
    var Qk = Gk(27);
    const hk = 1500,
      ck = 1e3,
      xk = {
        recordingStarted: {
          text: "Started recording",
          type: "Success"
        },
        recordingStopped: {
          text: "Stopped recording",
          type: "Success"
        },
        recordingSaved: {
          text: "Recording saved",
          type: "Success"
        },
        clipSaved: {
          text: "Clip saved",
          type: "Success"
        },
        limitReached: {
          text: "Your recording reached its size limit, so it was saved.",
          type: "Warning"
        },
        recordingDiscarded: {
          text: "Your recording stopped and couldn't be saved.",
          type: "Error"
        },
        recordingTurnedOff: {
          text: "This game turned off recording, so your recording was discarded",
          type: "Error",
          timeoutMs: 3e3
        },
        recordingFailed: {
          text: "Your recording couldn't be saved, so try again.",
          type: "Error"
        },
        clipFailed: {
          text: "Your clip couldn't be saved, so try again.",
          type: "Error"
        },
        clipEmpty: {
          text: "Clip buffer is empty",
          type: "Error"
        },
        clippingNotOn: {
          text: "Clipping is not enabled",
          type: "Error"
        },
        disallowed: {
          text: "Recording is turned off in this game",
          type: "Error"
        },
        closeViewerFirst: {
          text: "Close Replay Mode to start recording",
          type: "Error"
        },
        appCantSave: {
          text: "Saving replays and videos isn't in the app yet, so use bloxd.io in a browser.",
          type: "Error",
          timeoutMs: 3e3
        },
        saveBusy: {
          text: "Wait for the last save to finish, then try again.",
          type: "Error"
        },
        saveClosed: {
          text: "The replay closed or changed before it was saved, so save it again.",
          type: "Error"
        },
        cantOpen: {
          text: "This replay can't be opened, so try a different file.",
          type: "Error"
        },
        replayTooOld: {
          text: "This replay was made with an older version of Bloxd and can't be opened.",
          type: "Error"
        },
        replayNotKept: {
          text: "Bloxd updated as your replay opened, so open it again.",
          type: "Error"
        },
        matchDownloading: {
          text: "Loading the match's replay",
          type: "Success",
          timeoutMs: 12e4
        },
        matchNotKept: {
          text: "This match's replay is no longer kept.",
          type: "Error"
        },
        matchDownloadFailed: {
          text: "The match's replay didn't load, so try again shortly.",
          type: "Error"
        },
        cropFailed: {
          text: "The crop didn't work, so try again.",
          type: "Error"
        },
        cropBusy: {
          text: "Wait for the crop to finish, then try again.",
          type: "Error"
        },
        viewerLoadFailed: {
          text: "The replay viewer didn't load, so try again.",
          type: "Error"
        },
        coreStopped: {
          text: "Reload the page to watch another replay.",
          type: "Error"
        }
      },
      Hk = new Set(Object.values(xk).filter((kk => "Error" === kk.type)).map((kk => kk.text)));

    function Jk(kk) {
      return kk instanceof Error && Hk.has(kk.message) ? kk.message : void 0
    }

    function dk(kk) {
      Qk.l.Ij("hideBottomMessage", kk.text)
    }

    function Zk(kk) {
      var mk;
      const Gk = null !== (mk = kk.timeoutMs) && void 0 !== mk ? mk : "Error" === kk.type ? hk : ck;
      Qk.l.Ij("showBottomMessage", {
        message: kk.text,
        timeoutLength: Gk,
        type: kk.type
      })
    }
  },
  39059: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => ck,
      i: () => hk
    });
    var Qk = Gk(19);

    function hk(kk, mk) {
      return kk && !mk
    }

    function ck() {
      return hk(Qk.b.get("isTouchScreen"), Qk.b.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  39175: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Qk
    });
    const Qk = (0, Gk(1849).j)((kk => kk.PadLobbyShortcuts))
  },
  39173: (kk, mk, Gk) => {
    Gk.d(mk, {
      A: () => Jk,
      C: () => Zk,
      E: () => lk,
      d: () => ck,
      e: () => hk,
      i: () => Hk,
      j: () => jk,
      m: () => dk,
      n: () => xk,
      o: () => Xk,
      p: () => Uk,
      r: () => pk,
      v: () => nk,
      z: () => Mk
    });
    var Qk = Gk(450);
    const hk = "bedwarsHud:",
      ck = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function xk(kk) {
      if ("" !== kk) return {
        "--team": (0, Qk.J)(kk),
        "--teamText": (0, Qk.M)(kk)
      }
    }

    function Hk(kk) {
      return `${(0,Qk.I)(kk)} Bed`
    }

    function Jk(kk) {
      const mk = /^_?(\w+) Bed$/.exec(kk);
      return mk ? (0, Qk.z)(mk[1]) : null
    }

    function dk(kk, mk) {
      return kk(`${hk}team_${mk}`)
    }

    function Zk(kk, mk) {
      return [...kk.filter((kk => {
        let [Gk] = kk;
        return Gk === mk
      })), ...kk.filter((kk => {
        let [Gk] = kk;
        return Gk !== mk
      }))]
    }

    function jk(kk, mk) {
      return kk(`${hk}phase_${mk}`)
    }

    function Mk(kk) {
      switch (kk) {
        case "moonstone2":
        case "moonstone3":
          return "Moonstone";
        case "diamond2":
        case "diamond3":
          return "Diamond";
        case "centreGensRare":
          return "Rare Lucky Block";
        case "outerGensSuper":
          return "Super Lucky Block";
        case "bedsGone":
          return "Red Bed";
        case "unfortifyBeds":
        case "slowerRespawns":
          return null
      }
    }

    function nk(kk) {
      return "slowerRespawns" === kk ? "hourglass" : "shield-halved"
    }
    const ek = new Set(["armour", "damage", "generator", "fortune", "bedTrap"]);

    function Xk(kk, mk, Gk) {
      return ek.has(mk) ? kk(`${hk}upgrade_${mk}`, {
        level: (0, Qk.D)(Gk)
      }) : kk("alarm" === mk && Gk >= 2 ? `${hk}upgrade_recallAlarm` : `${hk}upgrade_${mk}`)
    }

    function Uk(kk) {
      return kk.chest ? null : ck.map((mk => {
        let Gk = 0;
        for (const hk of kk.player) {
          var Qk;
          if ((null === hk || void 0 === hk ? void 0 : hk.name) === mk) Gk += null !== (Qk = hk.amount) && void 0 !== Qk ? Qk : 1
        }
        return Gk
      })).join(",")
    }

    function gk(kk) {
      return kk.split(",").map(Number)
    }

    function lk(kk, mk) {
      const Gk = null === mk ? void 0 : gk(mk);
      return Object.fromEntries(ck.map(((mk, Qk) => {
        var hk;
        const ck = kk[mk],
          xk = null !== (hk = null === ck || void 0 === ck ? void 0 : ck.amount) && void 0 !== hk ? hk : 0,
          Hk = null === ck || void 0 === ck ? void 0 : ck.inventoryAmount;
        return [mk, Gk && void 0 !== Hk ? Math.max(0, xk + Gk[Qk] - Hk) : xk]
      })))
    }

    function pk(kk, mk) {
      const Gk = gk(mk);
      return ck.every(((mk, Qk) => {
        var hk;
        return (null === (hk = kk[mk]) || void 0 === hk ? void 0 : hk.inventoryAmount) === Gk[Qk]
      }))
    }
  },
  8050: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Qk.h,
      f: () => hk,
      i: () => Qk.o
    });
    var Qk = Gk(8058);
    const hk = [!1, !0].flatMap((kk => ["terrain", "liquid", "model", "sky"].map((mk => ({
      strict: kk,
      program: mk
    })))))
  },
  10389: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => hk,
      g: () => ck
    });
    var Qk = Gk(39);
    const hk = "shaderPack";
    async function ck() {
      var kk;
      let mk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (kk = await Qk.f.getItem(hk, mk)) && void 0 !== kk ? kk : null
    }
  },
  38807: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => lk,
      g: () => dk,
      h: () => Xk,
      l: () => ek
    });
    var Qk = Gk(730),
      hk = Gk(1494),
      ck = Gk(1439),
      xk = Gk(1362),
      Hk = Gk(2291);
    const Jk = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function dk(kk) {
      return Jk[kk]
    }

    function Zk(kk) {
      return (0, Hk.b)(kk) ? "outdated" : kk instanceof Qk.b ? 429 === kk.httpCode ? "busy" : "server" : "offline"
    }

    function jk(kk, mk, Gk) {
      return (0, xk.postJsonWithMetricsCookiesAndJsonResponse)(`${ck.clientSideServerUrls.indexUrl}${mk}`, Gk, {
        retries: 3
      }, kk.getMetricsCookies()).catch((kk => (console.error("Bad response from the server when trying to change name:", mk, kk), {
        outcome: "failed",
        failure: Zk(kk)
      })))
    }

    function Mk(kk) {
      return "outcome" in kk && "failed" === kk.outcome
    }

    function nk(kk) {
      return console.error("Error when trying to get with new name from DB", kk), {
        outcome: "refused",
        message: kk
      }
    }
    async function ek(kk) {
      const mk = await jk(kk, "/index/name/random", {});
      return Mk(mk) ? mk : "err" in mk ? nk(mk.err) : (kk.setPlayerName(mk.name), {
        outcome: "changed",
        name: mk.name
      })
    }
    async function Xk(kk, mk) {
      const Gk = await jk(kk, "/index/name/update", {
        name: mk
      });
      return Mk(Gk) ? Gk : "err" in Gk ? nk(Gk.err) : Gk.nameExists ? {
        outcome: "taken"
      } : (kk.setPlayerName(mk), {
        outcome: "changed",
        name: mk
      })
    }

    function Uk(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const Qk = 1 === mk ? 1 : 10 ** (mk - 1),
        ck = String(Qk + Math.floor(Gk() * (10 ** mk - Qk)));
      return `${kk.slice(0,hk.h-mk)}${ck}`
    }
    const gk = [1, 2, 3, 4];
    async function lk(kk, mk) {
      const Gk = await Xk(kk, mk);
      if ("taken" !== Gk.outcome) return Gk;
      for (const Qk of gk) {
        const Gk = Uk(mk, Qk),
          hk = await Xk(kk, Gk);
        if ("taken" !== hk.outcome) return hk
      }
      return {
        outcome: "taken"
      }
    }
  },
  39048: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Hk,
      d: () => ck,
      h: () => xk
    });
    var Qk = Gk(38911);
    let hk = null;

    function ck(kk) {
      hk = null === kk ? null : {
        ...kk
      }
    }

    function xk(kk) {
      return null === hk ? kk : {
        horizontal: Math.min(kk.horizontal, hk.horizontal),
        vertical: Math.min(kk.vertical, hk.vertical)
      }
    }

    function Hk(kk) {
      const [mk, Gk] = (0, Qk.d)(kk);
      return null === hk ? [mk, Gk] : [Math.max(kk[0], Math.min(mk, hk.horizontal)), Math.max(kk[1], Math.min(Gk, hk.vertical))]
    }
  },
  39041: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Hk,
      d: () => Jk
    });
    var Qk = Gk(19);
    const hk = 24,
      ck = "farNametags",
      xk = 1e5;

    function Hk() {
      var kk;
      return null === (kk = Qk.b.get("showDistantNametags")) || void 0 === kk || kk
    }

    function Jk() {
      var kk;
      return null !== (kk = function() {
        const kk = new URLSearchParams(window.location.search).get(ck),
          mk = null === kk || "" === kk ? NaN : Number(kk);
        return Number.isFinite(mk) && mk >= 0 ? Math.min(mk, xk) : null
      }()) && void 0 !== kk ? kk : Hk() ? 0 : hk
    }
  },
  39051: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => dk,
      e: () => Mk,
      g: () => jk
    });
    var Qk = Gk(948),
      hk = Gk(5939),
      ck = Gk(110),
      xk = Gk(796),
      Hk = Gk(1024);
    const Jk = new Set;

    function dk() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Jk;
      if (Hk.d) return;
      const mk = (0, ck.pageOperatingSystem)();
      if ("android" !== mk && "windows" !== mk) return;
      if ("windows" === mk) {
        if ((0, Hk.c)("webgl_default")) return;
        return kk => "qualcomm" === (0, ck.normaliseGpuVendor)((0, xk.b)(kk).vendor)
      }
      const Gk = (0, Qk.t)();
      return null !== Gk && kk.has(Gk) ? kk => (0, Qk.p)((0, xk.b)(kk).vendor, Gk) : "compat" === (0, hk.e)() ? function(kk) {
        if (null !== kk && hk.d.has(kk)) return;
        return mk => {
          const {
            vendor: Gk,
            architecture: Hk
          } = (0, xk.b)(mk);
          return null !== kk ? function(kk, mk) {
            return (0, Qk.p)(kk, mk) || (0, Qk.j)(kk, "") === mk
          }(Gk, kk) : !Zk.has((0, ck.normaliseGpuVendor)(Gk)) && !hk.d.has((0, Qk.j)(Gk, Hk))
        }
      }(Gk) : void 0
    }
    const Zk = new Set(["arm", "powervr"]);

    function jk(kk, mk) {
      return "override" === kk ? () => !0 : mk()
    }
    async function Mk() {
      try {
        const kk = dk(),
          mk = navigator.gpu;
        if (void 0 === kk || void 0 === mk) return !1;
        const Gk = await (0, xk.l)(mk, {
          seed: !1,
          compatibility: kk
        });
        return "string" !== typeof Gk && Gk.compatibility && !(0, xk.g)(Gk.adapter)
      } catch (kk) {
        return console.error("WebGPU compatibility-mode adapter request failed.", kk), !1
      }
    }
  },
  9745: (kk, mk, Gk) => {
    function Qk(kk) {
      let mk = ck[kk];
      const Gk = kk.split(" ");
      if (Gk.splice(Gk.length - 2, 2), Gk.length > 0) {
        const kk = Gk.join(" "),
          Qk = hk[kk];
        Qk && (mk = Qk)
      }
      return mk
    }
    Gk.d(mk, {
      b: () => ck,
      f: () => Qk
    });
    const hk = {
        Black: [29, 29, 33],
        Red: [176, 46, 38],
        Green: [94, 124, 22],
        Brown: [131, 84, 50],
        Blue: [60, 68, 170],
        Purple: [137, 50, 184],
        Cyan: [22, 156, 156],
        "Light Gray": [157, 157, 151],
        Gray: [71, 79, 82],
        Pink: [243, 139, 170],
        Lime: [128, 199, 31],
        Yellow: [254, 216, 61],
        "Light Blue": [58, 179, 218],
        Magenta: [199, 78, 189],
        Orange: [249, 128, 29],
        White: [249, 255, 254]
      },
      ck = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  9903: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Qk
    });
    const Qk = {
      "skyblock:forged:astral-astral-astral": {
        name: "Heart of the Cosmos",
        lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
        damageMultiplier: 1.8,
        cooldownMultiplier: .8,
        ability: "starfall"
      },
      "skyblock:forged:astral-moonstone-sanguine": {
        name: "Eclipse Edge",
        lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
        damageMultiplier: 1.7,
        cooldownMultiplier: .81,
        ability: "eclipseField"
      },
      "skyblock:forged:astral-diamond-moonstone": {
        name: "Starcutter",
        lore: "A blade so sharp the Forge Mother swears it once cut a falling star in two.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:astral-sanguine-magmasteel": {
        name: "Triune Flame",
        lore: "Each of Lord Vulcan's three faces, bound into one burning edge.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-magmasteel-magmasteel": {
        name: "Vulcan's Bane",
        lore: "Forged in the heat of his own rift. It remembers the way down.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-astral-sanguine": {
        name: "Comet's Wake",
        lore: "It leaves a trail of fire through the air, like something falling from very far up.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:magmasteel-sanguine-astral": {
        name: "Vulcan's Ruin",
        lore: "The Forge Mother made only one, then sat down for a long while.",
        damageMultiplier: 1.6,
        cooldownMultiplier: .83,
        ability: "warcry"
      },
      "skyblock:forged:magmasteel-iron-stone": {
        name: "Forgehand",
        lore: "A smith's sword: plain to look at, and it hits like a hammer.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .9,
        ability: "quake"
      },
      "skyblock:forged:sanguine-sanguine-sanguine": {
        name: "Crimson Covenant",
        lore: "It drinks, and so do you.",
        damageMultiplier: 1.53,
        cooldownMultiplier: .83,
        ability: "bloodPact"
      },
      "skyblock:forged:sanguine-astral-moonstone": {
        name: "Nightbloom",
        lore: "A red flower that only opens after dark.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "eclipseField"
      },
      "skyblock:forged:sanguine-iron-wood": {
        name: "Butcher's Oath",
        lore: "Heavy, honest and always hungry.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .95,
        ability: "bloodPact"
      },
      "skyblock:forged:moonstone-moonstone-moonstone": {
        name: "Lunar Requiem",
        lore: "Swung, it leaves a pale arc that lingers like a second moon.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .85,
        ability: "moonDash"
      },
      "skyblock:forged:moonstone-astral-moonstone": {
        name: "Silver Tide",
        lore: "Pulled by the same moon that pulls the sea.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .84,
        ability: "moonDash"
      },
      "skyblock:forged:diamond-diamond-diamond": {
        name: "Prism Fang",
        lore: "Every facet catches a different light, and every strike finds a different weakness.",
        damageMultiplier: 1.29,
        cooldownMultiplier: .88,
        ability: "gildedEdge",
        traits: {
          crit: 1.8
        }
      },
      "skyblock:forged:diamond-moonstone-gold": {
        name: "Jeweller's Pride",
        lore: "Too pretty to fight with. Fight with it anyway.",
        damageMultiplier: 1.24,
        cooldownMultiplier: .91,
        ability: "gildedEdge"
      },
      "skyblock:forged:gold-gold-gold": {
        name: "King's Ransom",
        lore: "Worth more than the treasure it guards.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .91,
        ability: "gildedEdge",
        traits: {
          coins: 2.5
        }
      },
      "skyblock:forged:gold-moonstone-gold": {
        name: "Midas Moon",
        lore: "Mobs it fells seem to rattle with coins.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .92,
        ability: "gildedEdge",
        traits: {
          coins: 2,
          bossBane: .6
        }
      },
      "skyblock:forged:iron-iron-iron": {
        name: "Old Faithful",
        lore: "It has never let anyone down. It never will.",
        damageMultiplier: 1.15,
        cooldownMultiplier: .94,
        ability: "warcry"
      },
      "skyblock:forged:iron-wood-wood": {
        name: "Militia Blade",
        lore: "Handed out at the outpost gate when the rift first opened.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "warcry"
      },
      "skyblock:forged:stone-stone-stone": {
        name: "Quarryman's Cleaver",
        lore: "Chipped from one block of stone, handle and all.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "quake"
      },
      "skyblock:forged:wood-wood-wood": {
        name: "Lorenzo's Lesson",
        lore: "Courage matters more than the blade. This one is mostly courage.",
        damageMultiplier: 1.06,
        cooldownMultiplier: .97,
        ability: "warcry"
      }
    }
  },
  9928: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => hk,
      f: () => xk
    });
    const Qk = [{
      threshold: 10n ** 180n,
      suffix: "NoQig"
    }, {
      threshold: 10n ** 177n,
      suffix: "OcQig"
    }, {
      threshold: 10n ** 174n,
      suffix: "SpQig"
    }, {
      threshold: 10n ** 171n,
      suffix: "SQig"
    }, {
      threshold: 10n ** 168n,
      suffix: "QiQig"
    }, {
      threshold: 10n ** 165n,
      suffix: "QaQig"
    }, {
      threshold: 10n ** 162n,
      suffix: "TQig"
    }, {
      threshold: 10n ** 159n,
      suffix: "DQig"
    }, {
      threshold: 10n ** 156n,
      suffix: "UQig"
    }, {
      threshold: 10n ** 153n,
      suffix: "Qig"
    }, {
      threshold: 10n ** 150n,
      suffix: "NoQag"
    }, {
      threshold: 10n ** 147n,
      suffix: "OcQag"
    }, {
      threshold: 10n ** 144n,
      suffix: "SpQag"
    }, {
      threshold: 10n ** 141n,
      suffix: "SQag"
    }, {
      threshold: 10n ** 138n,
      suffix: "QiQag"
    }, {
      threshold: 10n ** 135n,
      suffix: "QaQag"
    }, {
      threshold: 10n ** 132n,
      suffix: "TQag"
    }, {
      threshold: 10n ** 129n,
      suffix: "DQag"
    }, {
      threshold: 10n ** 126n,
      suffix: "UQag"
    }, {
      threshold: 10n ** 123n,
      suffix: "Qag"
    }, {
      threshold: 10n ** 120n,
      suffix: "NoTg"
    }, {
      threshold: 10n ** 117n,
      suffix: "OcTg"
    }, {
      threshold: 10n ** 114n,
      suffix: "SpTg"
    }, {
      threshold: 10n ** 111n,
      suffix: "STg"
    }, {
      threshold: 10n ** 108n,
      suffix: "QiTg"
    }, {
      threshold: 10n ** 105n,
      suffix: "QaTg"
    }, {
      threshold: 10n ** 102n,
      suffix: "TTg"
    }, {
      threshold: 10n ** 99n,
      suffix: "DTg"
    }, {
      threshold: 10n ** 96n,
      suffix: "UTg"
    }, {
      threshold: 10n ** 93n,
      suffix: "Tg"
    }, {
      threshold: 10n ** 90n,
      suffix: "NoVg"
    }, {
      threshold: 10n ** 87n,
      suffix: "OcVg"
    }, {
      threshold: 10n ** 84n,
      suffix: "SpVg"
    }, {
      threshold: 10n ** 81n,
      suffix: "SVg"
    }, {
      threshold: 10n ** 78n,
      suffix: "QiVg"
    }, {
      threshold: 10n ** 75n,
      suffix: "QaVg"
    }, {
      threshold: 10n ** 72n,
      suffix: "TVg"
    }, {
      threshold: 10n ** 69n,
      suffix: "DVg"
    }, {
      threshold: 10n ** 66n,
      suffix: "UVg"
    }, {
      threshold: 10n ** 63n,
      suffix: "Vg"
    }, {
      threshold: 10n ** 60n,
      suffix: "NoD"
    }, {
      threshold: 10n ** 57n,
      suffix: "OcD"
    }, {
      threshold: 10n ** 54n,
      suffix: "SpD"
    }, {
      threshold: 10n ** 51n,
      suffix: "SD"
    }, {
      threshold: 10n ** 48n,
      suffix: "QiD"
    }, {
      threshold: 10n ** 45n,
      suffix: "QaD"
    }, {
      threshold: 10n ** 42n,
      suffix: "TD"
    }, {
      threshold: 10n ** 39n,
      suffix: "DD"
    }, {
      threshold: 10n ** 36n,
      suffix: "UD"
    }, {
      threshold: 10n ** 33n,
      suffix: "D"
    }, {
      threshold: 10n ** 30n,
      suffix: "No"
    }, {
      threshold: 10n ** 27n,
      suffix: "Oc"
    }, {
      threshold: 10n ** 24n,
      suffix: "Sep"
    }, {
      threshold: 10n ** 21n,
      suffix: "S"
    }, {
      threshold: 10n ** 18n,
      suffix: "Qi"
    }, {
      threshold: 10n ** 15n,
      suffix: "Qa"
    }, {
      threshold: 10n ** 12n,
      suffix: "T"
    }, {
      threshold: 10n ** 9n,
      suffix: "B"
    }, {
      threshold: 10n ** 6n,
      suffix: "M"
    }, {
      threshold: 1000n,
      suffix: "K"
    }];

    function hk(kk) {
      let mk, Gk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof kk) {
        if (!Number.isFinite(kk)) return "0";
        if (Math.abs(kk) < 100) {
          const mk = kk < 0 ? "-" : "",
            Gk = Math.abs(kk);
          return Gk >= 10 ? `${mk}${Gk.toFixed(1).replace(/\.0$/,"")}` : `${mk}${Gk.toFixed(2).replace(/\.?0+$/,"")}`
        }
        mk = BigInt(Math.floor(kk))
      } else mk = kk;
      const hk = mk < 0n ? -mk : mk,
        ck = mk < 0n ? "-" : "",
        xk = hk.toString();
      if (xk.length <= Gk) return `${ck}${xk}`;
      const Hk = 3 * Math.floor((xk.length - 1) / 3);
      if (Hk < 3) return `${ck}${xk}`;
      if (Hk > 3 * Qk.length) {
        const kk = xk[0],
          mk = xk.slice(1, 3).replace(/0+$/, "");
        return `${ck}${mk?`${kk}.${mk}`:kk}e${xk.length-1}`
      }
      const {
        threshold: Jk,
        suffix: dk
      } = Qk[Qk.length - Hk / 3], Zk = hk / Jk, jk = Number(1000n * (hk % Jk) / Jk), Mk = Number(Zk) + jk / 1e3;
      let nk;
      return nk = Mk >= 100 ? Math.floor(Mk).toString() : Mk >= 10 ? Mk.toFixed(1).replace(/\.0$/, "") : Mk.toFixed(2).replace(/\.?0+$/, ""), `${ck}${nk}${dk}`
    }
    const ck = Qk.map((kk => {
      let {
        threshold: mk,
        suffix: Gk
      } = kk;
      return {
        threshold: Number(mk),
        suffix: Gk
      }
    })).filter((kk => {
      let {
        threshold: mk
      } = kk;
      return Number.isFinite(mk)
    }));

    function xk(kk) {
      const mk = Math.abs(kk),
        Gk = kk < 0 ? "-" : "";
      for (const {
          threshold: Qk,
          suffix: hk
        }
        of ck)
        if (mk >= Qk) {
          const kk = mk / Qk;
          if (kk >= 1e3) return `${Gk}${mk.toExponential(2).replace("e+","e")}`;
          let ck;
          return ck = kk >= 100 ? Math.floor(kk).toString() : kk >= 10 ? kk.toFixed(1).replace(/\.0$/, "") : kk.toFixed(2).replace(/\.?0+$/, ""), `${Gk}${ck}${hk}`
        } return `${Gk}${mk}`
    }
  },
  38911: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => hk
    });
    var Qk = Gk(906);

    function hk(kk) {
      return [Math.max(Qk.f.maxChunkHorizAddDistance, kk[0]), Math.max(Qk.f.maxChunkVertAddDistance, kk[1])]
    }
  },
  9736: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Uk,
      f: () => gk,
      h: () => ek,
      j: () => jk,
      k: () => Mk
    });
    var Qk = Gk(9740),
      hk = Gk(9752),
      ck = Gk(9745),
      xk = Gk(151);
    const Hk = new Set(["Air", "Unloaded", "temp"]),
      Jk = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
      dk = new Set(Qk.e);

    function Zk(kk) {
      var mk;
      return !Hk.has(kk) && !Jk.test(kk) && (null === (mk = (0, xk.e)(hk.f, kk)) || void 0 === mk ? void 0 : mk.name) === kk
    }

    function jk(kk) {
      return dk.has(kk)
    }

    function Mk(kk) {
      return Zk(kk) || jk(kk)
    }
    const nk = ["SuperGem", "MemberCore"];

    function ek(kk) {
      return nk.includes(kk)
    }
    let Xk = null;

    function Uk() {
      return Xk ??= Object.keys(hk.f).filter(Zk).sort(((kk, mk) => Number(void 0 === hk.f[kk].type) - Number(void 0 === hk.f[mk].type))), Xk
    }

    function gk(kk) {
      var mk, Gk;
      return ("GrayscaleArmour" === (null === (mk = (0, xk.e)(hk.f, kk)) || void 0 === mk ? void 0 : mk.type) || Object.hasOwn(ck.b, kk)) && null !== (Gk = (0, ck.f)(kk)) && void 0 !== Gk ? Gk : null
    }
  },
  39117: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => jk,
      h: () => xk,
      k: () => dk,
      o: () => Jk
    });
    var Qk = Gk(450);
    const hk = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
      ck = {
        Damage: {
          translationKey: "enchantments:damageDescription"
        },
        "Attack Speed": {
          translationKey: "enchantments:attackSpeedDescription"
        },
        "Critical Damage": {
          translationKey: "enchantments:criticalDamageDescription"
        },
        Protection: {
          translationKey: "enchantments:protectionDescription"
        },
        Health: {
          translationKey: "enchantments:healthDescription"
        },
        "Health Regen": {
          translationKey: "enchantments:healthRegenDescription"
        },
        "Stomp Damage": {
          translationKey: "enchantments:stompDamageDescription"
        },
        "Knockback Resist": {
          translationKey: "enchantments:knockbackResistDescription"
        },
        "Arrow Speed": {
          translationKey: "enchantments:arrowSpeedDescription"
        },
        "Arrow Damage": {
          translationKey: "enchantments:arrowDamageDescription"
        },
        "Quick Charge": {
          translationKey: "enchantments:quickChargeDescription"
        },
        "Break Speed": {
          translationKey: "enchantments:breakSpeedDescription"
        },
        Momentum: {
          translationKey: "enchantments:momentumDescription"
        },
        "Mining Yield": {
          translationKey: "enchantments:miningYieldDescription"
        },
        "Farming Yield": {
          translationKey: "enchantments:farmingYieldDescription"
        },
        "Mining Aura": {
          translationKey: "enchantments:miningAuraDescription"
        },
        "Digging Aura": {
          translationKey: "enchantments:diggingAuraDescription"
        },
        "Lumber Aura": {
          translationKey: "enchantments:lumberAuraDescription"
        },
        "Farming Aura": {
          translationKey: "enchantments:farmingAuraDescription"
        },
        "Horizontal Knockback": {
          translationKey: "enchantments:horizontalKnockbackDescription"
        },
        "Vertical Knockback": {
          translationKey: "enchantments:verticalKnockbackDescription"
        },
        "Firecracker Cooldown": {
          translationKey: "enchantments:firecrackerCooldownDescription"
        },
        "Firecracker Boost": {
          translationKey: "enchantments:firecrackerBoostDescription"
        },
        "Gliding Speed": {
          translationKey: "enchantments:glidingSpeedDescription"
        }
      };

    function xk(kk) {
      var mk;
      return null !== (mk = ck[kk]) && void 0 !== mk ? mk : {
        translationKey: ""
      }
    }
    const Hk = {
      "Wood Enchanting Table": [{
        min: 1,
        max: 2
      }, {
        min: 3,
        max: 4
      }, {
        min: 5,
        max: 6
      }],
      "Stone Enchanting Table": [{
        min: 2,
        max: 4
      }, {
        min: 5,
        max: 10
      }, {
        min: 11,
        max: 15
      }],
      "Iron Enchanting Table": [{
        min: 5,
        max: 10
      }, {
        min: 11,
        max: 20
      }, {
        min: 21,
        max: 30
      }],
      "Gold Enchanting Table": [{
        min: 20,
        max: 30
      }, {
        min: 31,
        max: 40
      }, {
        min: 41,
        max: 50
      }],
      "Diamond Enchanting Table": [{
        min: 40,
        max: 50
      }, {
        min: 50,
        max: 70
      }, {
        min: 71,
        max: 80
      }]
    };

    function Jk(kk) {
      return hk.includes(kk)
    }

    function dk(kk) {
      var mk;
      return !0 === (null === kk || void 0 === kk || null === (mk = kk.customAttributes) || void 0 === mk ? void 0 : mk.cannotEnchant)
    }

    function Zk(kk) {
      const mk = Math.sin(kk / 80),
        Gk = kk => {
          if (kk <= 0) return 0;
          if (kk > 1) return 1;
          let mk = 0;
          const Gk = [1, 7, 21, 35, 35, 21, 7, 1];
          for (let Qk = 0; Qk < Gk.length; Qk++) {
            mk += (Qk % 2 === 0 ? 1 : -1) * Gk[Qk] * Math.pow(kk, 2 + Qk) / (2 + Qk)
          }
          return 72 * mk
        },
        Qk = .3 - .78 * mk,
        hk = .5 - .78 * mk,
        ck = .6 - .7 * mk,
        xk = .8 - .6 * mk;
      let Hk = Gk(Qk),
        Jk = Gk(hk) - Hk,
        dk = Gk(ck) - Jk - Hk,
        Zk = Gk(xk) - dk - Jk - Hk;
      Qk < .041 && (Jk /= 1 - Hk, dk /= 1 - Hk, Zk /= 1 - Hk, Hk = 0), hk < .041 && (Hk /= 1 - Jk, dk /= 1 - Jk, Zk /= 1 - Jk, Jk = 0), ck < .041 && (Hk /= 1 - dk, Jk /= 1 - dk, Zk /= 1 - dk, dk = 0), xk < .041 && (Hk /= 1 - Zk, Jk /= 1 - Zk, dk /= 1 - Zk, Zk = 0);
      return {
        commonProb: Hk,
        uncommonProb: Jk,
        rareProb: dk,
        epicProb: Zk,
        legendaryProb: 1 - (Zk + dk + Jk + Hk)
      }
    }

    function jk(kk, mk) {
      const {
        min: Gk,
        max: hk
      } = Hk[kk][mk], ck = Qk.d.sampleUniformIntDistribution(Gk, hk, "includeMax");
      return {
        ...Zk(ck),
        level: ck
      }
    }
  },
  9740: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Qk,
      e: () => hk
    });
    const Qk = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "message-lines", "minus", "minus-square", "mitten", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "wand-magic-sparkles", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      hk = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "message-lines", "minus", "mitten", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wand-magic-sparkles", "wifi", "wrench", "x", "xmark"]
  },
  9886: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => hk,
      d: () => ck
    });
    var Qk = Gk(9799);
    const hk = "Air",
      ck = Object.freeze(new Qk.d(hk, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  39283: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Qk
    });
    const Qk = 10
  },
  38928: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Qk,
      g: () => hk,
      h: () => Hk,
      i: () => ck,
      l: () => xk
    });
    const Qk = 4194304,
      hk = 16777216,
      ck = 25,
      xk = 4096,
      Hk = 8192
  },
  38919: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => ck,
      f: () => Jk,
      g: () => hk,
      h: () => Hk,
      i: () => xk,
      j: () => Zk,
      k: () => dk,
      m: () => jk
    });
    var Qk = Gk(38928);
    const hk = "/v1/part",
      ck = "/v1/finish",
      xk = "/v1/release",
      Hk = "/v1/relay",
      Jk = Qk.e,
      dk = 6e4,
      Zk = 15e3;

    function jk(kk) {
      return Math.ceil(kk / 16384 * 1e3)
    }
  },
  39274: () => {},
  8058: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Hk,
      f: () => xk,
      h: () => Qk,
      i: () => Xk,
      m: () => jk,
      o: () => hk,
      s: () => ck,
      v: () => dk,
      x: () => Zk,
      z: () => Mk
    });
    const Qk = 5;

    function hk(kk) {
      return kk === Qk
    }

    function ck(kk) {
      return [...kk.features]
    }
    const xk = 262144,
      Hk = 256,
      Jk = 256;

    function dk(kk) {
      if ("object" !== typeof kk || null === kk || Array.isArray(kk)) return "The pack has no files.";
      const mk = [];
      for (const [Gk, Qk] of Object.entries(kk)) {
        if ("string" !== typeof Qk) return `${Gk} isn't text.`;
        mk.push({
          path: Gk,
          source: Qk
        })
      }
      return mk.sort(((kk, mk) => jk(kk.path, mk.path))),
        function(kk) {
          if (0 === kk.length) return "The pack has no .wgsl files.";
          if (kk.length > Hk) return `The pack has more than ${Hk} .wgsl files.`;
          const mk = new Set;
          for (const {
              path: Gk
            }
            of kk) {
            const kk = nk(Gk);
            if (null !== kk) return kk;
            if (mk.has(Gk)) return `The pack has two files at ${Gk}.`;
            mk.add(Gk)
          }
          return Mk(kk) > xk ? `The pack's .wgsl files are over ${xk/1024} KB in total.` : null
        }(mk) ?? mk
    }

    function Zk(kk) {
      const mk = {};
      for (const Gk of kk) mk[Gk.path] = Gk.source;
      return mk
    }

    function jk(kk, mk) {
      return kk < mk ? -1 : kk > mk ? 1 : 0
    }

    function Mk(kk) {
      const mk = new TextEncoder;
      let Gk = 0;
      for (const {
          source: Qk
        }
        of kk) Gk += mk.encode(Qk).byteLength;
      return Gk
    }

    function nk(kk) {
      if (!kk.toLowerCase().endsWith(".wgsl")) return `${kk} isn't a .wgsl file.`;
      if (kk.length > Jk) return `A file path is over ${Jk} characters.`;
      if (kk.includes("\\") || /[\u0000-\u001f]/.test(kk)) return `${kk} isn't a valid file path.`;
      return kk.split("/").some((kk => "" === kk || "." === kk || ".." === kk)) ? `${kk} isn't a valid file path.` : null
    }
    const ek = /^(.*)\[rot\[([1-4])$/;

    function Xk(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const Qk = new Map;
      mk.forEach(((kk, mk) => {
        let {
          numAnimStates: Gk,
          animStartIdx: hk
        } = kk;
        for (let ck = 1; ck < Gk; ck++) Qk.set(hk + ck - 1, mk)
      }));
      const hk = Object.entries(kk),
        ck = new Map;
      for (const [Xk, Uk] of hk) {
        const kk = ek.exec(Xk);
        "1" === kk?.[2] && ck.set(kk[1], Uk + 1)
      }
      const xk = kk => {
          const mk = ek.exec(kk);
          return mk && ck.has(mk[1]) ? {
            root: mk[1],
            rotation: Number(mk[2]) - 1
          } : null
        },
        Hk = new Set(hk.map((kk => {
          let [mk] = kk;
          return xk(mk)?.root ?? mk
        }))),
        Jk = (kk, Gk) => {
          const Qk = kk.replace(/_?0$/, "");
          return (mk[Gk]?.numAnimStates ?? 0) > 1 && !Hk.has(Qk) ? Qk : kk
        },
        dk = new Map;
      for (const [ek, Xk] of hk) dk.set(Xk, Jk(xk(ek)?.root ?? ek, Xk));
      const Zk = hk.reduce(((kk, mk) => {
          let [, Gk] = mk;
          return Math.max(kk, Gk + 1)
        }), 0),
        jk = Array.from({
          length: Zk
        }, ((kk, mk) => ({
          id: mk + 1,
          rotation: 0
        }))),
        Mk = new Map,
        nk = new Map;
      for (const [ek, Xk] of hk) {
        const kk = xk(ek),
          mk = Qk.get(Xk);
        if (void 0 !== mk) {
          const Gk = dk.get(mk);
          nk.set(ek, {
            name: ek,
            texture: Gk,
            kind: "frame"
          }), kk && !nk.has(kk.root) && nk.set(kk.root, {
            name: kk.root,
            texture: Gk,
            kind: "frame"
          });
          continue
        }
        const Gk = dk.get(Xk),
          hk = kk?.root ?? ek;
        if (Gk !== hk && nk.set(hk, {
            name: hk,
            texture: Gk,
            kind: "frame"
          }), kk) {
          const mk = ck.get(kk.root);
          jk[Xk] = {
            id: mk,
            rotation: kk.rotation
          }, Mk.set(Gk, mk), nk.set(ek, {
            name: ek,
            texture: Gk,
            kind: "rotation"
          })
        } else Mk.set(Gk, Xk + 1)
      }
      for (const ek of Mk.keys()) nk.delete(ek);
      for (const [ek, Xk] of Gk) {
        const kk = Mk.get(Xk);
        void 0 === kk || Mk.has(ek) || (Mk.set(ek, kk), nk.delete(ek))
      }
      return {
        named: [...Mk].sort(((kk, mk) => {
          let [Gk] = kk, [Qk] = mk;
          return Gk < Qk ? -1 : Gk > Qk ? 1 : 0
        })).map((kk => {
          let [mk, Gk] = kk;
          return {
            name: mk,
            id: Gk
          }
        })),
        aliases: [...nk.values()],
        layers: jk
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);