export const id = 163;
export const ids = [163, 293];
export const modules = {
  39395: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => mi
    });
    var ei = Ui(80);
    const Ri = 2e3,
      Wi = 10;

    function mi(ii) {
      let {
        waiting: ui,
        store: Ui,
        data: mi,
        arrived: li,
        onArrived: Gi,
        onGaveUp: Ii
      } = ii;
      const vi = (0, ei.useRef)({
        arrived: li,
        onArrived: Gi,
        onGaveUp: Ii
      });
      vi.current = {
        arrived: li,
        onArrived: Gi,
        onGaveUp: Ii
      }, (0, ei.useEffect)((() => {
        ui && vi.current.arrived(mi) && vi.current.onArrived()
      }), [ui, mi]), (0, ei.useEffect)((() => {
        if (!ui) return;
        let ii, ei = !1,
          mi = 0;
        const li = () => {
            ii = setTimeout((() => {
              Gi()
            }), Ri)
          },
          Gi = async () => {
            mi++, await Ui.refresh(), ei || vi.current.arrived(Ui.getState().data) || (mi >= Wi ? vi.current.onGaveUp() : li())
          };
        return li(), () => {
          ei = !0, clearTimeout(ii)
        }
      }), [ui, Ui])
    }
  },
  39073: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      EverythingMenu: () => QQ
    });
    var ei = Ui(80),
      Ri = Ui(96),
      Wi = Ui(1397),
      mi = Ui(1173),
      li = Ui(4538),
      Gi = Ui(121),
      Ii = Ui(1470),
      vi = Ui(2616),
      Si = Ui(7239),
      Pi = Ui(1873),
      Di = Ui(22),
      Zi = Ui(1329),
      Xi = Ui(1347),
      Qi = Ui(1928),
      zi = Ui(476),
      Yi = Ui(458),
      di = Ui(829),
      si = Ui(39076),
      Oi = Ui(2573),
      ti = Ui(5428),
      Ti = Ui(1859),
      qi = Ui(45),
      gi = Ui(7110);
    const ri = new Map([
      ["chunkHorizAddDist", "horizontal"],
      ["chunkVertAddDist", "vertical"]
    ]);

    function ki(ii) {
      return ri.has(ii) ? vi.gameBridge.lookup("lT", null) : null
    }

    function ji(ii) {
      if (!(0, Yi.C)(Di.c.get("clientEscMenuOptions")[ii])) return Di.c.get("clientEscMenuOptions")[ii];
      const ui = ki(ii);
      return null !== ui ? ui[ri.get(ii)] : qi.i.getItem(ii)
    }

    function ni(ii, ui, Ui) {
      return null !== Ui && ii >= ui && Ui > ii
    }

    function Vi(ii) {
      let ui, Ui = null;
      const ei = {
        own(ei) {
          const Ri = function(ii, ui) {
            if ((0, Yi.C)(qi.i.getItem(ii))) return null;
            const Ui = "vertical" === ri.get(ii) ? 1 : 0;
            return (0, Oi.d)((0, Si.e)()[Ui], ui[Ui], (0, si.b)(ui)[Ui])
          }(ii, ei);
          return void 0 !== ui && Ri === ui || (Ui = Ri), Ui
        },
        toSave(ii, Ui, Ri) {
          const Wi = ei.own(Ri);
          return ui = ni(ii, Ui, Wi) ? Wi : ii, ui
        }
      };
      return ei
    }

    function Hi(ii, ui, Ui) {
      return ei => {
        const Ri = ui.own(Ui);
        return ni(ei, ii, Ri) ? `\u2066${`${Ri}\xa0\u2192\xa0${ei}`}\u2069` : String(ei)
      }
    }

    function Ei(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ui;
      if ("useTouchControls" === ii) return void(0, gi.d)(ui);
      ii in Di.c.get("clientEscMenuOptions") && Di.c.setClientEscMenuOptions({
        [ii]: ui
      });
      const ei = ki(ii);
      null !== ei && vi.gameBridge.send("setChunkAddDistance", {
        ...ei,
        [ri.get(ii)]: ui
      }), qi.i.setItem(ii, Ui)
    }
    var fi = Ui(910),
      Ni = Ui(1970);
    const yi = /party\s*voice/i;
    let Ki = !1;

    function ci(ii) {
      return Object.keys(ii).some((ii => ii.startsWith("__reactFiber$")))
    }
    const oi = ".MenuBarTabs, .MenuBarTabsDropdown, .SegmentedToggle, .MenuSideBarBody, .MenuSideBarTabs";

    function Fi(ii) {
      var ui;
      return (null !== (ui = ii.textContent) && void 0 !== ui ? ui : "").replace(/\s+/g, " ").trim()
    }

    function xi(ii) {
      for (const ui of function(ii) {
          const ui = new Set;
          for (const Ui of ii.querySelectorAll(".SegmentedToggleOption, [data-pad-tab]")) ui.add(Ui);
          for (const Ui of [ii, ...ii.querySelectorAll(oi)])
            for (const ii of Ui.children) ui.add(ii);
          return [...ui]
        }(ii))
        if (!ci(ui) || !ui.matches(oi) && yi.test(Fi(ui))) return ui;
      return null
    }

    function ai(ii) {
      return ii.replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "")
    }
    const Ai = new Set(["STYLE", "SCRIPT", "TITLE"]);

    function Mi(ii) {
      const ui = document.createTreeWalker(ii, NodeFilter.SHOW_TEXT, {
        acceptNode: ii => {
          var ui, Ui;
          return Ai.has(null !== (ui = null === (Ui = ii.parentElement) || void 0 === Ui ? void 0 : Ui.tagName.toUpperCase()) && void 0 !== ui ? ui : "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
        }
      });
      for (let Wi = ui.nextNode(); null !== Wi; Wi = ui.nextNode()) {
        var Ui;
        const ii = (null !== (Ui = Wi.textContent) && void 0 !== Ui ? Ui : "").normalize("NFC").replace(/^[^\p{L}]+/u, "");
        if ("" !== ii) {
          var ei, Ri;
          return (null !== (ei = null === (Ri = ii.match(/^[\p{L}\p{M}\s]*/u)) || void 0 === Ri ? void 0 : Ri[0]) && void 0 !== ei ? ei : "").split(/\s+/).filter(Boolean).slice(0, 2).join(" ")
        }
      }
      return ""
    }

    function bi(ii, ui) {
      const Ui = ai(ui).slice(0, 40) || "blank";
      return `${(ai(ii.toLowerCase())||"none").slice(0,Math.max(23,fi.ub-1-Ui.length))}:${Ui}`.slice(0, fi.ub)
    }
    const Ji = ["bug", "feedback"],
      wi = ["performance", "connection", "gameplay", "controls", "graphics", "ui", "audio", "account", "shop", "worlds", "social", "other"],
      Bi = ["idea", "balance", "like", "dislike", "other"],
      Li = {
        bug: wi,
        feedback: Bi
      },
      Ci = ["minor", "moderate", "urgent"];
    const iu = ["image/png", "image/jpeg", "image/webp"],
      uu = [...iu, "video/mp4", "video/webm"];
    const Uu = {
        stringLength: 200,
        userAgentLength: 500,
        routeLength: 300,
        breakStateLength: 500,
        deviceLines: 12,
        deviceLineLength: 200,
        recentErrors: 20,
        recentErrorMessageLength: 300,
        recentErrorFieldLength: 100
      },
      eu = ["disabled", "rateLimited", "textTooShort", "textTooLong", "badCategory", "badSeverity", "tooManyAttachments", "attachmentTooLarge", "attachmentTypeNotAllowed", "invalid"];
    var Ru = Ui(39083),
      Wu = Ui(433),
      mu = Ui(1495),
      lu = Ui(1478),
      Gu = Ui(1399);
    const Iu = 1024 * Number.parseInt("32KB", 10),
      vu = ["recentErrors", "deviceLines"];

    function Su(ii) {
      var ui;
      return (new TextEncoder).encode(null !== (ui = JSON.stringify(ii)) && void 0 !== ui ? ui : "").length
    }

    function Pu(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function() {
          var ii, ui;
          const Ui = null !== (ii = null === (ui = Gu.userContextManager.peekCurrentUserContext()) || void 0 === ui ? void 0 : ui.getMetricsCookies()) && void 0 !== ii ? ii : null;
          return Iu - (null === Ui ? 4096 : Su(Ui) + 512)
        }(),
        Ui = ii;
      for (const ei of vu) {
        if (Su(Ui) <= ui) break;
        const ii = {
          ...Ui.context
        };
        delete ii[ei], Ui = {
          ...Ui,
          context: ii
        }
      }
      return Ui
    }
    var Du = Ui(467),
      Zu = Ui(764),
      Xu = Ui(1978),
      Qu = Ui(2319),
      zu = Ui(7562),
      Yu = Ui(2456),
      du = Ui(1771),
      su = Ui(1208),
      Ou = Ui(1521);
    async function tu(ii, ui) {
      let Ui;
      const ei = new Promise((ii => {
        Ui = setTimeout((() => {
          ii(!1)
        }), ui)
      }));
      try {
        return await Promise.race([ii.then((() => !0)), ei])
      } finally {
        clearTimeout(Ui)
      }
    }
    var Tu = Ui(1198),
      qu = Ui(10003),
      hu = Ui(1598),
      gu = Ui(8128),
      ru = Ui(4500),
      ku = Ui(1774);
    const ju = [
      [ru.x.Keyboard, "typing"],
      [ru.x.KeysDisabled, "keys off"],
      [ru.x.LookFrozen, "look frozen"],
      [ru.x.ClicksSuppressed, "clicks swallowed"],
      [ru.x.Qte, "qte"],
      [ru.x.TouchControls, "touch controls"],
      [ru.x.Menu, "menu"],
      [ru.x.InventoryOpen, "inventory"],
      [ru.x.ScreenshotMode, "screenshot mode"]
    ];

    function nu(ii) {
      return `${Math.max(0,Math.round(ii/1e3))}s`
    }

    function Vu(ii) {
      try {
        return (0, qu.j)(ii).slice(0, 60)
      } catch {
        return `block ${ii}`
      }
    }

    function Hu(ii, ui) {
      switch (ii[ui + gu.l.Rule]) {
        case gu.H.Default:
          return "game default";
        case gu.H.Cell:
          return "block rule";
        case gu.H.Type:
          return "block type rule";
        case gu.H.Area: {
          const Ui = ui + gu.l.Area,
            [ei, Ri, Wi] = [ii[Ui], ii[Ui + 1], ii[Ui + 2]];
          return Ri >= 1e4 ? `area rule ${ei}x${Wi} full height` : `area rule ${ei}x${Ri}x${Wi}`
        }
        default:
          return `rule ${ii[ui+gu.l.Rule]}`
      }
    }

    function Eu(ii) {
      const ui = ii[gu.l.Block];
      return 0 === ui ? "target none" : `target ${Vu(ui)}, ${1===ii[gu.l.CanChange]?"can":"can't"} change it (${Hu(ii,0)})`
    }

    function fu() {
      let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : performance.now();
      const {
        words: ui,
        ED: Ui,
        refusedAtMs: ei
      } = (0, ku.t)();
      if (null === ui || ui.length < gu.l.Words) return;
      const Ri = [Eu(ui)];
      if (null === Ui) Ri.push("pointer never locked");
      else {
        const ui = nu(ii - Ui.atMs),
          ei = null === Ui.fY ? "" : ` after ${nu(Ui.fY)} on`;
        Ri.push(Ui.locked ? `pointer lock on ${ui}` : `pointer lock off ${ui}${ei}`)
      }
      Ri.push(null === ei ? "no refusal" : `last refusal ${nu(ii-ei)} ago${function(ii){const ui=ii[gu.l.Refused+gu.l.Block],Ui=1===ii[gu.l.Refused+gu.l.CanChange]?", can change it now":"";return 0===ui?"":` on ${Vu(ui)} (${Hu(ii,gu.l.Refused)}${Ui})`}(ui)}`);
      const Wi = ui[gu.l.Undos];
      Ri.push(0 === Wi ? "no server undo" : `server undos ${Wi} in a minute, last ${nu(ui[gu.l.UndoAgeMs])} ago`);
      const mi = ui[gu.l.Capture],
        li = ju.filter((ii => {
          let [ui] = ii;
          return 0 !== (mi & ui)
        })).map((ii => {
          let [, ui] = ii;
          return ui
        }));
      Ri.push(`capture ${0===li.length?"none":li.join("+")}`);
      const Gi = (0, hu.u)();
      return Ri.push(`open menus ${0===Gi.length?"none":Gi.join("+")}`), Ri.join("; ").slice(0, Uu.breakStateLength)
    }
    var Nu = Ui(1915);

    function yu(ii, ui) {
      const Ui = 10 ** ui;
      return Math.round(ii * Ui) / Ui
    }

    function Ku(ii, ui) {
      return `${yu(ii,1)}x${yu(ui,1)}`
    }

    function cu(ii, ui, Ui, ei) {
      return `${Ku(ii,ui)}+${yu(Ui,1)}+${yu(ei,1)}`
    }

    function ou() {
      var ii, ui;
      const Ui = [`inner ${Ku(window.innerWidth,window.innerHeight)}`, `screen ${Ku(window.screen.width,window.screen.height)}`],
        ei = window.visualViewport;
      ei && Ui.push(`visual ${cu(ei.width,ei.height,ei.offsetLeft,ei.offsetTop)}@${yu(ei.scale,2)}`), Ui.push(`dpr ${yu(window.devicePixelRatio,2)}`, "fullscreen " + ((0, Nu.p)() ? "yes" : "no"));
      const Ri = null === (ii = window.screen.orientation) || void 0 === ii ? void 0 : ii.type;
      Ri && Ui.push(`orientation ${Ri}`);
      const Wi = null !== (ui = document.getElementById("wasm-game-canvas")) && void 0 !== ui ? ui : document.getElementById("noa-canvas");
      if (Wi) {
        const ii = Wi.getBoundingClientRect(),
          ui = "hidden" === getComputedStyle(Wi).visibility ? " hidden" : "";
        Ui.push(`canvas ${cu(ii.width,ii.height,ii.left,ii.top)}${ui}`)
      } else Ui.push("canvas none");
      return Ui.join(" ")
    }
    let Fu = null;
    var xu = Ui(2421);
    async function au(ii) {
      const ui = Uu,
        ei = (0, su.g)(),
        Ri = {
          build: "" === ei ? String(Du.b) : `${Du.b}+${ei}`,
          client: Yu.r.client,
          site: di.siteUsed,
          userAgent: navigator.userAgent.slice(0, ui.userAgentLength),
          language: Ou.d.get().getCurrentLanguageCode()
        },
        Wi = (0, Tu.peekVisitSessionId)();
      null !== Wi && (Ri.visitSessionId = Wi);
      const mi = (0, Xu.e)().route.slice(0, ui.routeLength);
      "" !== mi && (Ri.route = mi), Ri.viewport = function() {
        var ii;
        return null !== (ii = Fu) && void 0 !== ii ? ii : ou()
      }().slice(0, ui.stringLength);
      const li = (0, zu.k)();
      null !== li && (Ri.replayRecordingId = li);
      const Gi = Qu.appBridge.appHello;
      if (Gi) {
        Ri.app = {
          platform: Gi.platform
        };
        const ii = [Gi.appVersion, "" === Gi.build ? "" : `(${Gi.build})`].filter(Boolean).join(" ");
        "" !== ii && (Ri.app.version = ii.slice(0, ui.stringLength))
      }
      const Ii = (0, ku.w)();
      null !== Ii.renderBackend && (Ri.renderBackend = Ii.renderBackend.slice(0, ui.stringLength));
      const vi = (0, du.b)();
      if (null !== vi.gameNameWithVariation) {
        Ri.game = vi.gameNameWithVariation, null !== vi.lobbyName && (Ri.lobby = (0, Zu.G)(vi.lobbyName) ? String(vi.lobbyName) : "private");
        const ii = function(ii) {
          if (null !== ii) try {
            return new URL(ii).host || void 0
          } catch {
            return
          }
        }(vi.websocketUrl);
        void 0 !== ii && (Ri.serverId = ii.slice(0, ui.stringLength)), null !== Ii.fps && (Ri.fps = Math.round(10 * Ii.fps) / 10), null !== Ii.pingMs && (Ri.pingMs = Math.round(Ii.pingMs));
        const Ui = fu();
        void 0 !== Ui && (Ri.breakState = Ui)
      } else void 0 !== ii && "" !== ii && (Ri.game = ii.slice(0, ui.stringLength));
      const Si = function() {
        const ii = Uu.recentErrorFieldLength;
        return (0, xu.o)().slice(-Uu.recentErrors).map((ui => {
          let {
            atMs: Ui,
            kind: ei,
            code: Ri,
            message: Wi,
            fingerprint: mi
          } = ui;
          const li = {
            atMs: Math.round(Ui),
            kind: ei.slice(0, ii),
            code: Ri.slice(0, ii),
            message: Wi
          };
          return null !== mi && (li.fingerprint = mi), li
        }))
      }();
      Si.length > 0 && (Ri.recentErrors = Si);
      const Pi = await async function() {
        let ii;
        return await tu((async () => {
          const ui = await Ui.e(38).then((() => Ui(10739)));
          await tu(ui.clientHintsRead, 300), ii = ui.debugDeviceLines().slice(0, Uu.deviceLines).map((ii => ii.slice(0, Uu.deviceLineLength)))
        })().catch((ii => {
          console.warn("The player report's device lines didn't load", ii)
        })), 1500), ii
      }();
      return void 0 !== Pi && (Ri.deviceLines = Pi), Ri
    }
    var Au = Ui(1746),
      Mu = Ui(1708);
    let bu = null,
      Ju = null,
      wu = !1,
      Bu = null,
      pu = 0;
    const Lu = new Set;

    function Cu() {
      var ii;
      return !0 === (null !== (ii = bu) && void 0 !== ii ? ii : Ju) && !wu
    }

    function iU() {
      for (const ui of [...Lu]) try {
        ui()
      } catch (ii) {
        console.warn("A player report listener threw", ii)
      }
    }

    function uU() {
      return null !== Bu || null !== bu || performance.now() < pu || (Bu = (0, Mu.i)(Au.W).catch((ii => (console.warn("The player reports flag couldn't be read", ii), null))).then((ii => {
        Bu = null;
        const ui = Cu();
        var Ui;
        null === ii || ii.OS ? (pu = performance.now() + 6e4, Ju = null !== (Ui = null === ii || void 0 === ii ? void 0 : ii.on) && void 0 !== Ui ? Ui : null) : bu = ii.on, Cu() !== ui && iU()
      }))), Cu()
    }

    function UU(ii) {
      const {
        maxAttachments: ui,
        contentTypes: Ui
      } = function(ii) {
        return ii ? {
          maxAttachments: 2,
          contentTypes: iu
        } : {
          maxAttachments: 5,
          contentTypes: uu
        }
      }(ii);
      return {
        maxFiles: ui,
        contentTypes: Ui,
        maxFileBytes: 10485760,
        minTextLength: 10,
        maxTextLength: 1e3
      }
    }

    function eU() {
      return UU(function() {
        var ii;
        const ui = null === (ii = Gu.userContextManager.peekCurrentUserContext()) || void 0 === ii ? void 0 : ii.signedInAccountId();
        return void 0 === ui || null === ui
      }())
    }

    function RU(ii, ui) {
      let {
        kind: Ui,
        category: ei,
        severity: Ri,
        text: Wi,
        files: mi
      } = ii;
      if (!(Ui in Li)) return "invalid";
      if (!Li[Ui].includes(ei)) return "badCategory";
      if (! function(ii, ui) {
          return void 0 === ui || null === ui ? "bug" !== ii : Ci.includes(ui)
        }(Ui, Ri)) return "badSeverity";
      if (Wi.length < ui.minTextLength) return "textTooShort";
      if (Wi.length > ui.maxTextLength) return "textTooLong";
      if (mi.length > ui.maxFiles) return "tooManyAttachments";
      for (const li of mi) {
        if (!ui.contentTypes.includes(li.type)) return "attachmentTypeNotAllowed";
        if (li.size < 1) return "invalid";
        if (li.size > ui.maxFileBytes) return "attachmentTooLarge"
      }
      return null
    }
    async function WU(ii, ui) {
      const Ui = new Set,
        ei = new Set;
      return await Promise.all(ii.map((async ii => {
        const Ri = ui[ii.index];
        void 0 === Ri || ei.has(ii.index) || (ei.add(ii.index), await async function(ii, ui) {
          try {
            const Ui = await fetch(ii.uploadUrl, {
                method: "PUT",
                headers: ii.headers,
                body: ui,
                credentials: "omit",
                referrerPolicy: "no-referrer",
                signal: (0, mu.o)(Ru.n + (0, Ru.p)(ui.size))
              }),
              ei = Ui.ok || 412 === Ui.status;
            return ei || console.warn(`A player report attachment's upload was answered ${Ui.status}`), ei
          } catch (Ui) {
            return console.warn("A player report attachment didn't upload", Ui instanceof Error ? Ui.name : ""), !1
          }
        }(ii, Ri) && Ui.add(ii.index))
      }))), ui.flatMap(((ii, ui) => Ui.has(ui) ? [] : [ui]))
    }

    function mU(ii) {
      if (!(ii instanceof Wu.d)) return {
        ok: !1,
        reason: "failed"
      };
      if (435 === ii.httpCode) {
        const ui = ii.responseBody,
          Ui = function(ii) {
            return "string" === typeof ii && eu.includes(ii)
          }(null === ui || void 0 === ui ? void 0 : ui.reason) ? ui.reason : "invalid";
        return "disabled" === Ui ? (function() {
          const ii = Cu();
          wu = !0, ii && iU()
        }(), {
          ok: !1,
          reason: Ui
        }) : "rateLimited" === Ui ? {
          ok: !1,
          reason: Ui
        } : {
          ok: !1,
          reason: "refused",
          refusal: Ui
        }
      }
      return 429 === ii.httpCode ? {
        ok: !1,
        reason: "rateLimited"
      } : 413 === ii.httpCode || 400 === ii.httpCode ? {
        ok: !1,
        reason: "refused",
        refusal: "invalid"
      } : {
        ok: !1,
        reason: "failed"
      }
    }

    function lU(ii) {
      return (0, Gu.postJsonWithMetricsCookiesAndJsonResponse)(`${lu.clientSideServerUrls.indexUrl}/index/player-report/submit`, ii, {
        retries: 0
      })
    }
    async function GU(ii) {
      try {
        if (!1 === bu || wu) return {
          ok: !1,
          reason: "disabled"
        };
        const Ui = {
            ...ii,
            text: ii.text.trim(),
            files: [...ii.files]
          },
          ei = RU(Ui, eU());
        if (null !== ei) return {
          ok: !1,
          reason: "refused",
          refusal: ei
        };
        const Ri = Ui.files.map((ii => ({
            contentType: ii.type,
            byteLength: ii.size
          }))),
          Wi = await au(Ui.game).catch((ii => (console.warn("A player report's context couldn't be read", ii), {}))),
          mi = {
            kind: Ui.kind,
            category: Ui.category,
            text: Ui.text,
            attachments: Ri,
            context: Wi
          };
        let li;
        void 0 !== Ui.severity && (mi.severity = Ui.severity);
        try {
          li = await async function(ii) {
            const ui = Pu(ii);
            try {
              return await lU(ui)
            } catch (Ui) {
              const ei = Pu(ii, 0);
              if (!(Ui instanceof Wu.d) || 413 !== Ui.httpCode || JSON.stringify(ei) === JSON.stringify(ui)) throw Ui;
              return await lU(ei)
            }
          }(mi)
        } catch (ui) {
          return mU(ui)
        }
        const Gi = !0 === li.attachmentsRefused,
          Ii = Gi ? [] : await WU(Array.isArray(li.uploads) ? li.uploads : [], Ui.files);
        return {
          ok: !0,
          reportId: String(li.reportId),
          attachmentsFailed: Ii.length,
          attachmentsRefused: Gi
        }
      } catch (Ui) {
        return console.warn("A player report couldn't be sent", Ui instanceof Error ? Ui.name : ""), {
          ok: !1,
          reason: "failed"
        }
      }
    }

    function IU() {
      const [ii, ui] = (0, ei.useState)(uU);
      return (0, ei.useEffect)((() => {
        const ii = () => {
          ui(uU())
        };
        return ii(), Ui = ii, Lu.add(Ui), () => {
          Lu.delete(Ui)
        };
        var Ui
      }), []), ii
    }
    var vU = Ui(39089),
      SU = Ui(39094),
      PU = Ui(1939),
      DU = Ui(1845),
      ZU = Ui(1956),
      XU = Ui(2304),
      QU = Ui(10690),
      zU = Ui(39134),
      YU = Ui(4759),
      dU = Ui(1366);

    function sU(ii) {
      let {
        setApplySettingsCallback: ui
      } = ii;
      const {
        clientEscMenuOptions: Ui
      } = (0, Di.j)(["clientEscMenuOptions"]), [Ri, Wi] = (0, ei.useState)(!1), [mi, li] = (0, ei.useState)(!1), [Gi, Ii] = (0, ei.useState)(6400), [vi, Si] = (0, ei.useState)(3600), [Pi, Zi] = (0, ei.useState)(!1), [Xi, Qi] = (0, ei.useState)(!1);

      function zi(ii) {
        const ui = "screenshot" === ii ? li : Wi;
        ui(!0);
        const Ui = Pi ? "normals" : Xi ? "depth" : null;
        zU.devTools.downloadScene(ii, {
          width: Gi,
          height: vi,
          colouring: Ui
        }).catch((ii => {
          console.error("Couldn't download the scene", ii)
        })).finally((() => {
          ui(!1)
        }))
      }
      return (0, dU.jsxs)("div", {
        className: "DeveloperToolsCategory",
        children: [(0, dU.jsxs)("div", {
          className: "SettingBox",
          children: [(0, dU.jsx)("div", {
            className: "SettingLabel",
            children: "Console logs"
          }), (0, dU.jsx)(PU.e, {
            onClick: YU.i,
            children: "Open Console"
          })]
        }), (0, dU.jsx)(QU.d, {
          label: "Disable Ambient Occlusion",
          checked: Ui.disableAmbientOcclusion,
          onClick: ii => {
            Di.c.setClientEscMenuOptions({
              disableAmbientOcclusion: ii
            }), ui(QU.j)
          },
          circleInfoText: "Disables ambient occlusion which is the shadow effect that makes corners and crevices darker."
        }), zU.devTools.supports("ambientLight") && (0, dU.jsx)(QU.h, {
          name: "Ambient Lighting Intensity",
          min: 0,
          max: 1,
          step: .01,
          initValue: Ui.ambientLightIntensity,
          onChange: ii => {
            zU.devTools.setAmbientLightIntensity(ii).then((() => {
              Di.c.setClientEscMenuOptions({
                ambientLightIntensity: ii
              })
            })).catch((ii => {
              console.error("Couldn't set the ambient light", ii)
            }))
          },
          circleInfoText: "Sets the intensity of the white ambient light in the scene. The default is 0.5."
        }), zU.devTools.supports("weaponRaycasts") && (0, dU.jsx)(QU.d, {
          label: "Show Weapon Raycasts",
          checked: Ui.showWeaponRaycasts,
          onClick: ii => {
            Di.c.setClientEscMenuOptions({
              showWeaponRaycasts: ii
            })
          },
          circleInfoText: "Draws debug lines for the raw raycasts used by locally fired weapons."
        }), (0, dU.jsx)(QU.d, {
          label: "Hide Nametags",
          checked: Ui.hideNametags,
          onClick: ii => {
            Di.c.setClientEscMenuOptions({
              hideNametags: ii
            })
          },
          circleInfoText: "Hides nametags and the text boxes over entities, as the Hide UI key does with Hide UI Toggle on, whatever the replay viewer's Nametags box says. Stays on, across reloads, until unticked."
        }), zU.devTools.supports("sceneDownload") && (0, dU.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, dU.jsx)(QU.d, {
            label: "Apply normal-based coloring",
            checked: Pi,
            onClick: ii => {
              Zi(ii), ii && Qi(!1)
            },
            circleInfoText: "Colors faces based on their normal direction (red=X, green=Y, blue=Z)."
          }), (0, dU.jsx)(QU.d, {
            label: "Apply depth-based coloring",
            checked: Xi,
            onClick: ii => {
              Qi(ii), ii && Zi(!1)
            },
            circleInfoText: "Colors from white (near) to black (far) based on distance from camera. Only works for screenshot export."
          }), (0, dU.jsxs)("div", {
            className: "SettingBox DeveloperToolsCategoryScreenshotSettings",
            children: [(0, dU.jsx)("div", {
              className: "SettingLabel",
              children: "Screenshot size in pixels (width x height)"
            }), (0, dU.jsx)(XU.c, {
              className: "SettingsTextInput SmallTextLight",
              onValueChange: (ii, ui) => {
                const Ui = parseInt(ii) || 6400;
                Ii(Ui)
              },
              placeholderText: "width",
              maxLength: 10,
              defaultValue: Gi.toString()
            }), (0, dU.jsx)("span", {
              children: "X"
            }), (0, dU.jsx)(XU.c, {
              className: "SettingsTextInput SmallTextLight",
              onValueChange: (ii, ui) => {
                const Ui = parseInt(ii) || 3600;
                Si(Ui)
              },
              placeholderText: "height",
              maxLength: 10,
              defaultValue: vi.toString()
            }), (0, dU.jsxs)("div", {
              className: "DeveloperToolsCategoryExportButtons",
              children: [(0, dU.jsxs)(PU.e, {
                onClick: () => {
                  zi("screenshot")
                },
                disabled: mi,
                children: [mi && (0, dU.jsx)(ZU.e, {}), "Download Screenshot"]
              }), (0, dU.jsxs)(PU.e, {
                onClick: () => {
                  zi("glb")
                },
                disabled: Ri,
                children: [Ri && (0, dU.jsx)(ZU.e, {}), "Download GLB"]
              })]
            })]
          }), (0, dU.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: 'To download GLB of scene with textures you need to "Disable Block Texture Atlas" in graphic settings first (you will need to reload the page to apply the setting).'
          })]
        })]
      })
    }
    var OU = Ui(4006),
      tU = Ui(6043),
      TU = Ui(38992),
      qU = Ui(5164),
      hU = Ui(5180),
      gU = Ui(1545),
      rU = Ui(778),
      kU = Ui(2013),
      jU = Ui(4836);

    function nU() {
      const {
        t: ii
      } = (0, Ii.H)(), {
        userContext: ui
      } = (0, Wi.d)(), Ui = (0, kU.useNavigatePreserveSearch)();
      return (0, dU.jsxs)("div", {
        className: "AccountSettingsInGameNameRow",
        children: [(0, dU.jsx)("div", {
          className: "AccountSettingsInGameName",
          children: (0, gU.e)(ui.getPlayerName(), !Gi.featureFlags.canSeeRealPlayerNames)
        }), (0, dU.jsxs)(PU.U, {
          className: "AccountSettingsEditName",
          title: ii("playerProfile:changeName"),
          onClick: () => {
            (0, jU.f)(), Ui((0, rU.k)({
              name: ui.getPlayerName()
            }), {
              state: jU.b
            })
          },
          children: [(0, dU.jsx)(DU.e, {
            name: "pen"
          }), " ", ii("general:edit")]
        })]
      })
    }
    var VU = Ui(4774),
      HU = Ui(2829),
      EU = Ui(2975),
      fU = Ui(38965),
      NU = Ui(1996),
      yU = Ui(171),
      KU = Ui(413),
      cU = Ui(4394),
      oU = Ui(2756),
      FU = Ui(7069),
      xU = Ui(1500),
      aU = Ui(4987),
      AU = Ui(1803),
      MU = Ui(4941),
      bU = Ui(5411);

    function JU(ii) {
      let {
        preview: ui
      } = ii;
      const {
        t: Ui
      } = (0, Ii.H)(), ei = (0, bU.k)(ui, "store:retiredRankRefundText"), Ri = ui.premiumCurrency.toLocaleString();
      return (0, dU.jsx)(dU.Fragment, {
        children: Ui("store:retiredRankRefundText", {
          time: ei,
          amount: Ri,
          superFriendLimit: (0, xU.c)([KU.p.rank]),
          friendLimit: (0, xU.c)([])
        })
      })
    }

    function wU(ii, ui) {
      AU.NotificationProvider.showAlertPopup({
        title: ii,
        textOpts: ui,
        confirmText: "general:ok",
        unlockPointerKey: "retiredRankRefund"
      })
    }

    function BU(ii, ui, Ui) {
      const ei = ui instanceof Wu.d ? ui.errorMessageForUser : null;
      null === ei && console.error(`Retired rank refund: ${ii} failed:`, ui), wU(null !== ei && void 0 !== ei ? ei : Ui)
    }

    function pU(ii) {
      let {
        className: ui
      } = ii;
      const {
        t: Ui
      } = (0, Ii.H)(), [Ri, Wi] = (0, ei.useState)(!1);
      return (0, dU.jsx)(PU.f, {
        className: ui,
        loading: Ri,
        analyticsClick: {
          id: "store.retired_rank_refund"
        },
        onClick: () => {
          Wi(!0), async function() {
            let ii;
            try {
              ii = await (0, aU.g)()
            } catch (ui) {
              return void BU("loading the preview", ui, "store:rankCheckFailed")
            }
            if (!0 === await AU.NotificationProvider.showPromptPopup({
                title: "store:retiredRankRefundTitle",
                subtitle: (0, dU.jsx)(JU, {
                  preview: ii
                }),
                confirmText: "store:retiredRankRefundConfirm",
                cancelText: "general:cancel",
                unlockPointerKey: "retiredRankRefundConfirm"
              }).getResult()) try {
              const ii = await (0, aU.k)();
              (await Gu.userContextManager.getCurrentUserContext()).setRanks(ii.ranks), MU.premiumCurrencyWalletStore.refresh(), wU("store:retiredRankRefunded", {
                title: {
                  amount: ii.premiumCurrency.toLocaleString()
                }
              })
            } catch (ui) {
              BU("refunding", ui, "store:retiredRankRefundFailed")
            }
          }().finally((() => {
            Wi(!1)
          }))
        },
        children: Ui("store:retiredRankRefund")
      })
    }
    var LU = Ui(5002),
      CU = Ui(7060),
      ie = Ui(7067);
    var ue = Ui(6914),
      Ue = Ui(5168),
      ee = Ui(5068),
      Re = Ui(2735),
      We = Ui(10297);
    var me = Ui(5401);

    function le(ii) {
      var ui;
      let {
        className: Ui
      } = ii;
      const {
        t: ei
      } = (0, Ii.H)(), Ri = function() {
        const {
          userContext: ii
        } = (0, Wi.d)(), {
          superRankInfo: ui
        } = ii, Ui = (0, yU.sc)(ui) ? ui.tier : null, ei = null === Ui ? null : (0, KU.j)(Ui), Ri = null === ei ? null : {
          entitlementId: ei,
          placementId: (0, cU.h)(KU.f.id).placementId,
          renewalPlacementIdOf: ii => (0, ee.b)({
            productId: ii
          }) ? Re.p : null
        }, mi = (0, We.d)(Ri, null !== Ui || ii.ranksMayChange);
        return {
          ...mi,
          tierId: null === mi.subscription ? null : Ui
        }
      }(), mi = null === Ri.tierId ? "" : ei((0, cU.h)(Ri.tierId).nameKey), li = null === (ui = Ri.subscription) || void 0 === ui ? void 0 : ui.info, Gi = void 0 !== li && (0, ee.b)({
        productId: (0, We.b)(li)
      });
      return (0, dU.jsx)(me.f, {
        management: Ri,
        name: mi,
        weeklyName: Gi ? ei("store:weeklyPlan", {
          rank: mi
        }) : null,
        className: Ui
      })
    }
    var Ge = Ui(5384),
      Ie = Ui(3235),
      ve = Ui(4966),
      Se = Ui(2696),
      Pe = Ui(5036),
      De = Ui(4943),
      Ze = Ui(2199),
      Xe = Ui(5087),
      Qe = Ui(5393),
      ze = Ui(5377);

    function Ye(ii) {
      const {
        t: ui,
        selectedLanguage: Ui
      } = (0, Ii.H)(), {
        userContext: Ri
      } = (0, Wi.d)(), {
        superRankInfo: mi
      } = Ri, li = (0, Se.usePurchasesAllowed)(), Gi = ii && ((0, yU.sc)(mi) || Ri.ranksMayChange) && li, {
        accountId: vi,
        data: Si
      } = (0, De.i)(Xe.d, Gi);
      if ((0, ei.useEffect)((() => {
          if (Gi) return Xe.d.watchAccount(), Xe.d.refreshOnPush(Ze.b, "billing")
        }), [Gi]), !Gi || !(0, yU.sc)(mi) || null === Si || vi !== Ri.whamm) return null;
      const Pi = (0, KU.j)(mi.tier),
        Di = null === Pi ? null : (0, ze.b)(Si, Pi, Date.now());
      if (null === Di) return null;
      const Zi = Di.renews ? "store:renewsOn" : "store:endsOn",
        Xi = (0, Ii.g)(Ui.code, Zi, Di.at, {
          year: "numeric",
          month: "short",
          day: "numeric"
        }),
        Qi = (0, Se.getBillingStore)(),
        zi = null !== Qi && (0, Pe.f)(Qi) ? (0, Qe.k)(Si, Qi) : null;
      return {
        text: ui(Zi, {
          date: Xi
        }),
        manageUrl: zi
      }
    }
    var de = Ui(5551),
      se = Ui(5624),
      Oe = Ui(1320),
      te = Ui.n(Oe);

    function Te(ii) {
      let {
        subscribable: ui,
        days: Ui,
        price: Ri,
        buying: Wi,
        onBuyDays: mi
      } = ii;
      const {
        t: li
      } = (0, Ii.H)(), [Gi, vi] = (0, ei.useState)(Se.subscriptionsSold), Si = (0, de.c)(ui && Gi), Pi = ui && Gi && !Si;
      return (0, dU.jsxs)(dU.Fragment, {
        children: [ui && (0, dU.jsx)("div", {
          className: "AccountSettingsHyperRankSubscribe",
          children: (0, dU.jsx)(se.d, {
            onOfferedChange: vi,
            source: "accountSettings"
          })
        }), Pi && (0, dU.jsx)(de.b, {
          days: Ui,
          price: Ri,
          disabled: Wi,
          onClick: mi
        }), !Pi && (0, dU.jsxs)(PU.j, {
          className: te()("AccountSettingsHyperRankProlong", {
            GemSalientB: Si
          }),
          loading: Wi,
          onClick: mi,
          children: [(0, dU.jsx)(cU.d, {}), li("settingsMenu:getSuperRankAdditionalDaysPremiumCurrency", {
            days: Ui,
            price: Ri
          })]
        })]
      })
    }
    var qe = Ui(1557),
      he = Ui(38995),
      ge = Ui(5966),
      re = Ui(4467);

    function ke() {
      const {
        t: ii
      } = (0, Ii.H)(), {
        data: ui,
        failed: Ui
      } = (0, De.i)(ge.c, !0);
      return 0 === (null === ui || void 0 === ui ? void 0 : ui.length) || null === ui && !Ui ? null : (0, dU.jsxs)("div", {
        className: "SettingBox AccountSettingsPaymentHistory",
        children: [(0, dU.jsx)("div", {
          className: "AccountSettingsLabel",
          children: ii("paymentHistory:title")
        }), null === ui && Ui && (0, dU.jsx)("div", {
          className: "AccountSettingsPaymentHistoryError",
          children: ii("paymentHistory:loadFailed")
        }), null !== ui && (0, dU.jsx)("ul", {
          className: "PaymentHistoryList",
          children: ui.map((ui => (0, dU.jsxs)("li", {
            className: "PaymentHistoryEntry",
            children: [(0, dU.jsx)(re.d, {
              entry: ui
            }), (0, dU.jsxs)("div", {
              className: "PaymentHistoryEntryText",
              children: [(0, dU.jsx)("div", {
                children: (0, re.i)(ii, ui)
              }), (0, dU.jsxs)("div", {
                className: "PaymentHistoryEntryDate",
                children: [new Date(ui.at).toLocaleDateString(), "number" === typeof ui.orderId && ` \xb7 ${ii("paymentHistory:order",{orderId:ui.orderId})}`]
              })]
            })]
          }, (0, ge.b)(ui))))
        })]
      })
    }
    var je = Ui(2727),
      ne = Ui(5361),
      Ve = Ui(10270),
      He = Ui(10278),
      Ee = Ui(10292),
      fe = Ui(10324),
      Ne = Ui(3197),
      ye = Ui(10304),
      Ke = Ui(4469),
      ce = Ui(10318);

    function oe() {
      return je.j ? (0, dU.jsx)(Fe, {}) : null
    }

    function Fe() {
      var ii, ui;
      const {
        t: Ui
      } = (0, Ii.H)(), {
        data: ei,
        failed: Ri
      } = (0, Ve.g)(), Wi = (0, We.d)(He.u, !0), mi = null !== (ii = null === ei || void 0 === ei ? void 0 : ei.active) && void 0 !== ii ? ii : [], li = (0, Ee.f)(Wi), Gi = (0, He.q)(Wi.subscription, null !== (ui = null === li || void 0 === li ? void 0 : li.movingTo) && void 0 !== ui ? ui : null, mi), vi = null !== ei && (ei.ownedCores > 0 || mi.length > 0) || null !== Wi.subscription && (null !== ei || Ri), Si = null !== ei && Wi.loaded && !vi, Pi = (0, ce.g)(Si);
      return vi || null !== Pi ? (0, dU.jsxs)("div", {
        className: "SettingBox AccountSettingsMemberCores",
        children: [(0, dU.jsxs)("div", {
          className: "AccountSettingsLabel AccountSettingsLabelMemberCores",
          children: [(0, dU.jsx)(Ke.d, {}), Ui("memberCores:planName"), null !== ei && ei.ownedCores > 0 && (0, dU.jsxs)("div", {
            className: "AccountSettingsMemberCoresFree",
            children: ["(", Ui("memberCores:freeCount", {
              free: String(ei.freeCores),
              owned: String(ei.ownedCores)
            }), ")"]
          })]
        }), null !== Pi && (0, dU.jsxs)(dU.Fragment, {
          children: [(0, dU.jsx)("div", {
            className: "SettingNote",
            children: Ui("memberCores:getNote")
          }), (0, dU.jsx)("div", {
            className: "AccountSettingsMemberCoresActions",
            children: (0, dU.jsxs)(PU.j, {
              className: "AccountSettingsMemberCoresAction",
              to: Ne.c,
              analyticsClick: {
                id: "settings.member_cores",
                value: "get"
              },
              onClick: Zi.e,
              children: [(0, dU.jsx)(Ke.d, {}), Ui("memberCores:fromPrice", {
                price: (0, ne.d)(Ui, Pi.smallestPlan, "long")
              })]
            })
          })]
        }), vi && (0, dU.jsxs)(dU.Fragment, {
          children: [(0, dU.jsx)(ye.b, {
            management: Wi,
            backsMemberships: null === ei || mi.length > 0
          }), null === ei && (0, dU.jsx)("div", {
            className: "SettingNote",
            children: Ui("memberCores:loadFailed")
          }), mi.length > 0 && (0, dU.jsxs)("div", {
            className: "AccountSettingsMemberCoresList",
            children: [(0, Ve.e)(ei, Wi) && (0, dU.jsx)("div", {
              className: "SettingNote",
              children: Ui("memberCores:coresEnded")
            }), mi.map((ii => {
              var ui;
              return (0, dU.jsx)(fe.c, {
                delegation: ii,
                endsAt: null !== (ui = Gi.get(ii.delegationId)) && void 0 !== ui ? ui : null,
                compact: !0
              }, ii.delegationId)
            }))]
          }), (0, dU.jsx)("div", {
            className: "AccountSettingsMemberCoresActions",
            children: (0, dU.jsx)(PU.f, {
              className: "AccountSettingsMemberCoresAction",
              to: Ne.c,
              analyticsClick: {
                id: "settings.member_cores",
                value: "mine"
              },
              onClick: Zi.e,
              children: Ui("memberCores:title")
            })
          })]
        })]
      }) : null
    }
    var xe = Ui(2990),
      ae = Ui(39145),
      Ae = Ui(39153);

    function Me() {
      AU.NotificationProvider.showCustomPopup({
        body: ii => (0, dU.jsx)(Ae.b, {
          initialCode: null,
          onSpend: () => {
            ii(), (0, Ie.s)({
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

    function be() {
      const {
        t: ii
      } = (0, Ii.H)();
      return (0, ae.g)() ? (0, dU.jsxs)("div", {
        className: "SettingBox",
        children: [(0, dU.jsx)("div", {
          className: "AccountSettingsLabel",
          children: ii("giftCardRedeem:settingsLabel")
        }), (0, dU.jsx)(xe.d, {
          onClick: Me,
          children: ii("giftCardRedeem:link")
        })]
      }) : null
    }
    var Je = Ui(5632),
      we = Ui(1515),
      Be = Ui(7500),
      pe = Ui(1129),
      Le = Ui(1755),
      Ce = Ui(3028),
      iR = Ui(4701);
    const uR = {
      appStore: {
        name: Qe.n.appStore,
        ...zi.Fc.appStore
      },
      googlePlay: {
        name: Qe.n.googlePlay,
        ...zi.Fc.googlePlay
      },
      discord: {
        name: Qe.n.discord,
        ...zi.Fc.discord
      }
    };

    function UR(ii) {
      let {
        warnings: ui,
        subscriptions: Ui
      } = ii;
      const {
        t: ei
      } = (0, Ii.H)();
      return (0, dU.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [ui.map((ii => (0, dU.jsx)("div", {
          className: "DeleteAccountSubtitleWarning",
          children: ei(ii)
        }, ii))), null === Ui && (0, dU.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: ei("auth:deleteAccountSubscriptionsLoadFailed")
        }), null !== Ui && Ui.length > 0 && (0, dU.jsxs)(dU.Fragment, {
          children: [(0, dU.jsx)("div", {
            className: "DeleteAccountSubtitleNote",
            children: ei("auth:deleteAccountStoreSubscriptions")
          }), (0, dU.jsx)(iR.b, {
            className: "DeleteAccountSubtitleLinks",
            links: Ui.map((ii => {
              let {
                store: ui,
                managementUrl: Ui
              } = ii;
              return {
                ...uR[ui],
                url: Ui
              }
            }))
          })]
        })]
      })
    }

    function eR(ii) {
      let {
        deletion: ui
      } = ii;
      const {
        t: Ui,
        selectedLanguage: ei
      } = (0, Ii.H)(), Ri = ii => null === ii ? "" : (0, Ii.g)(ei.code, ui.message, ii, {
        dateStyle: "medium"
      });
      return (0, dU.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [Ui(ui.message, {
          date: Ri(ui.erasesAt),
          until: Ri(ui.keptUntil),
          reviewDate: Ri(ui.reviewAt)
        }), (0, dU.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: Ui("auth:accountDeletionFooter")
        })]
      })
    }
    var RR = Ui(7532);

    function WR() {
      const {
        userContext: ii,
        isUserContextUpdating: ui
      } = (0, Wi.d)(), {
        t: Ui
      } = (0, Ii.H)(), [Ri, mi] = (0, ei.useState)(!1), [li, vi] = (0, ei.useState)(null), [Si, Pi] = (0, ei.useState)(null), Zi = (0, Ce.d)(), Xi = ui || Ri, Qi = Ri || ui && (null === Si || void 0 === Si ? void 0 : Si.account) === ii.whamm;
      return (0, dU.jsxs)("div", {
        className: "AccountSettingsDeleteAccount",
        children: [(0, dU.jsxs)(xe.d, {
          onClick: async function() {
            if (!Ri) {
              mi(!0);
              try {
                const ui = await async function() {
                  const [ui, ei] = await Promise.all([(0, Qe.b)(), lR(ii)]);
                  if (!Zi.current) return we.c.ok();
                  const Ri = (0, gU.e)(ii.getPlayerName(), !Gi.featureFlags.canSeeRealPlayerNames);
                  if (!0 !== await AU.NotificationProvider.showPromptPopup({
                      title: "auth:deleteAccountPopupTitleNamed",
                      textOpts: {
                        title: {
                          playerName: Ri
                        }
                      },
                      subtitle: (0, dU.jsx)(UR, {
                        warnings: mR(ii.hasLogin(), ei),
                        subscriptions: ui
                      }),
                      confirmText: "auth:deleteAccount",
                      tone: "destructive",
                      typedConfirm: ei ? Ui("auth:deleteAccountTypedConfirm", {
                        playerName: Ri
                      }) : void 0,
                      confirmTooltip: "auth:deleteAccountPopupConfirmTooltip",
                      cancelText: "general:cancel",
                      cancelTooltip: "auth:deleteAccountPopupCancelTooltip"
                    }).getResult()) return we.c.ok();
                  const Wi = await (0, Gu.postJsonWithMetricsCookiesAndJsonResponse)(`${lu.clientSideServerUrls.indexUrl}/index/metrics/revoke-cookies`, {
                    gameState: Di.c.get("gameState")
                  }, {
                    retries: 3
                  }, ii.getMetricsCookies());
                  if (Wi.error) return we.c.error(Wi.error);
                  const {
                    deletion: mi
                  } = Wi;
                  return await AU.NotificationProvider.showAlertPopup({
                    title: "auth:accountDeletionTitle",
                    subtitle: (0, dU.jsx)(eR, {
                      deletion: mi
                    }),
                    confirmText: "general:ok"
                  }).getResult(), (0, di.isDiscordClient)() && (0, Le.q)("User deleted their account"), RR.c.stopRecordingHere("the player deleted their account", {
                    forget: !0
                  }), Pi({
                    account: ii.whamm
                  }), (0, Be.f)(ii.whamm, {
                    keepStoredGuest: !0
                  }), we.c.ok()
                }(), ei = ui.isError() ? ui.asError().message : null;
                vi(ei)
              } catch (ui) {
                console.error("Failed to delete account:", ui), vi(Ui("auth:genericDeleteAccountError"))
              }
              mi(!1)
            }
          },
          className: "AccountSettingsDeleteAccountLink",
          disabled: Xi,
          children: [Ui("auth:deleteAccount"), Qi ? (0, dU.jsx)("span", {
            className: "DeletingAccountLoader",
            children: (0, dU.jsx)(ZU.e, {})
          }) : (0, dU.jsx)(DU.e, {
            name: "arrow-up-right-from-square"
          })]
        }), li && (0, dU.jsx)("div", {
          className: "DeleteAccountError",
          children: li
        })]
      })
    }

    function mR(ii, ui) {
      const Ui = ii ? ["auth:deleteAccountPromptWarning"] : [ui ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"];
      return (0, di.isDiscordClient)() ? [...Ui, "auth:discordActivityKickWarning"] : Ui
    }
    async function lR(ii) {
      try {
        const {
          accountCreatedAt: ui
        } = await (0, pe.n)(NU.d.getPlayerProfile(ii, {
          lowerCaseName: ii.getPlayerName().toLowerCase()
        }), 5e3, "The player's profile got no answer in 5 s");
        return null !== ui && Date.now() - ui >= 7 * yU.f
      } catch (ui) {
        return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", ui), !0
      }
    }
    var GR = Ui(5719),
      IR = Ui(6882),
      vR = Ui(6877);

    function SR() {
      const {
        t: ii
      } = (0, Ii.H)(), {
        blockNonFriends: ui
      } = (0, Di.j)(["blockNonFriends"]), {
        userContext: Ui
      } = (0, Wi.d)(), [Ri, mi] = (0, ei.useState)(!1), [li, Gi] = (0, ei.useState)(!1);
      return (0, dU.jsx)(QU.d, {
        label: ii("settingsMenu:blockNonFriends"),
        circleInfoText: ii("settingsMenu:blockNonFriendsInfo"),
        note: li ? ii("settingsMenu:blockNonFriendsFailed") : void 0,
        checked: ui,
        disabled: Ri,
        onClick: ii => {
          (0, Ni.reportAnalyticsClick)({
            id: "social.block_non_friends",
            value: ii ? "on" : "off"
          }), mi(!0), Gi(!1), NU.d.setBlockNonFriends(Ui, ii).then((() => {
            Di.c.set({
              blockNonFriends: ii
            })
          })).catch((ii => {
            console.error("[BlockNonFriendsCheckbox] Failed to change blocking non-friends", ii), Gi(!0)
          })).finally((() => {
            mi(!1)
          }))
        }
      })
    }

    function PR() {
      const {
        t: ii
      } = (0, Ii.H)(), {
        data: ui,
        failed: Ui
      } = (0, De.i)(GR.b, !0), ei = null === ui ? null : (0, GR.e)(ui);
      return (0, dU.jsxs)(dU.Fragment, {
        children: [(0, dU.jsx)(SR, {}), (0, dU.jsxs)("div", {
          className: "SettingBox BlockedAndIgnoredPlayers",
          children: [(0, dU.jsx)("div", {
            className: "AccountSettingsLabel",
            children: ii("settingsMenu:blockedAndIgnoredPlayers")
          }), null === ei && !Ui && (0, dU.jsx)(ZU.e, {}), null === ei && Ui && (0, dU.jsxs)("div", {
            className: "BlockedAndIgnoredPlayersError",
            children: [ii("settingsMenu:blockedAndIgnoredPlayersLoadFailed"), (0, dU.jsx)(PU.e, {
              className: "SmallTextLight",
              onClick: () => {
                GR.b.refresh()
              },
              children: ii("general:tryAgain")
            })]
          }), 0 === (null === ei || void 0 === ei ? void 0 : ei.length) && (0, dU.jsx)("div", {
            className: "BlockedAndIgnoredPlayersEmpty",
            children: ii("settingsMenu:noBlockedOrIgnoredPlayers")
          }), null !== ei && ei.length > 0 && (0, dU.jsx)("ul", {
            className: "BlockedAndIgnoredPlayersList",
            children: ei.map((ui => {
              let {
                name: Ui,
                exclusion: ei
              } = ui;
              const Ri = vR.i[ei];
              return (0, dU.jsxs)("li", {
                className: "BlockedAndIgnoredPlayer",
                children: [(0, dU.jsx)("div", {
                  className: "BlockedAndIgnoredPlayerName",
                  children: Ui
                }), (0, dU.jsx)(PU.f, {
                  className: "SmallTextLight",
                  onClick: () => {
                    (0, IR.f)(Ri, Ui, {
                      chatMessage: null
                    })
                  },
                  children: ii(vR.k[Ri].text)
                })]
              }, Ui)
            }))
          })]
        })]
      })
    }
    const DR = (0, ei.memo)((function(ii) {
      var ui;
      let {
        inGame: Ui
      } = ii;
      const {
        t: Ri,
        selectedLanguage: mi
      } = (0, Ii.H)(), {
        hideSocialLocationFrom: li
      } = (0, Di.j)(["hideSocialLocationFrom"]), vi = (0, Se.usePurchasesAllowed)(), Si = (0, Je.e)();
      (0, Ue.i)();
      const Pi = (0, OU.b)(),
        {
          userContext: Zi,
          isUserContextUpdating: Xi
        } = (0, Wi.d)();
      (0, VU.i)();
      const Qi = (0, yU.dc)((0, Ii.s)(mi.code, "general:timeLeft"), Zi.superRankInfo),
        zi = null === (ui = Ye(!0)) || void 0 === ui ? void 0 : ui.text,
        Yi = Date.now(),
        di = (0, oU.i)(Yi),
        si = (0, cU.p)(Yi),
        Oi = (0, oU.e)(Yi),
        ti = (0, cU.h)(di.id),
        {
          purchasing: Ti,
          error: qi,
          purchase: gi
        } = (0, qU.b)(hU.d),
        ri = Oi && (0, dU.jsxs)(PU.j, {
          className: "AccountSettingsHyperRankProlong",
          onClick: () => {
            (0, ve.b)({
              productId: si.id,
              start: "ask",
              source: "accountSettings"
            })
          },
          children: [(0, dU.jsx)(cU.d, {}), Ri(ti.giftKey)]
        }),
        ki = (0, cU.f)(Zi.getPlayerRanks(), Yi),
        ji = (0, cU.l)(Zi.superRankInfo, Yi),
        ni = function() {
          var ii;
          return (0, LU.e)(Au.jb, (null !== (ii = (0, ie.g)()) && void 0 !== ii ? ii : CU.i).settingsLine)
        }(),
        Vi = (0, ue.c)(null !== ji && void 0 !== ji ? ji : Yi, "superRankEnds:settingsLine"),
        Hi = di.id !== KU.p.id || (0, yU.sc)(Zi.superRankInfo),
        Ei = Hi && !ki && (0, yU.sc)(Zi.superRankInfo) ? Zi.superRankInfo : null,
        fi = Qi ? Ri("general:timeLeft", {
          time: Qi
        }) : !(Hi && vi) && zi,
        [yi, Ki] = (0, ei.useState)(!1),
        ci = (0, ei.useRef)(null);
      (0, tU.d)(ci, Ui);
      const oi = (0, HU.h)({
          showProgressUpdateMessage: !0,
          enabled: !0
        }),
        Fi = Zi !== Gu.NULL_USER_CONTEXT && !Zi.isLoggedIn() && 0 !== (null === oi || void 0 === oi ? void 0 : oi.length),
        [xi, ai] = (0, ei.useState)([]),
        [Ai, Mi] = (0, ei.useState)(!1),
        bi = Zi.playerHasRank("youtuber"),
        Ji = (0, ei.useCallback)((() => NU.d.getPlayerProfile(Zi, {
          lowerCaseName: Zi.getPlayerName().toLowerCase()
        }).then((ii => {
          ai(ii.socialLinks)
        })).catch((ii => {
          console.error("Failed to refresh social links", ii)
        }))), [Zi]);
      (0, ei.useEffect)((() => {
        const ii = setInterval(Pi, 1e3);
        return () => {
          clearInterval(ii)
        }
      }), [Pi]), (0, ei.useEffect)((() => {
        if (!bi || Xi) return;
        let ii = !1;
        return Mi(!0), ai([]), NU.d.getPlayerProfile(Zi, {
          lowerCaseName: Zi.getPlayerName().toLowerCase()
        }).then((ui => {
          ii || ai(ui.socialLinks)
        })).catch((ii => {
          console.error("Failed to load social links", ii)
        })).finally((() => {
          ii || Mi(!1)
        })), () => {
          ii = !0
        }
      }), [bi, Xi, Zi]);
      const wi = (0, dU.jsxs)("div", {
        className: "AccountSettingsLabel AccountSettingsNameLabel",
        children: [Ri("homePage:discordNamePopupTitle"), (0, dU.jsxs)(kU.LinkPreserveSearch, {
          className: "AccountSettingsViewProfile",
          to: (0, rU.k)({
            name: Zi.getPlayerName()
          }),
          showPress: !0,
          ...(0, VU.c)(Zi, {
            closeMenus: !Ui,
            plainClicksOnly: !0
          }),
          children: [(0, dU.jsx)(DU.e, {
            name: "arrow-up-right-from-square"
          }), " ", Ri(Ui ? "profileCard:viewProfileLeavesGame" : "profileCard:viewProfile")]
        })]
      });
      return (0, dU.jsxs)("div", {
        className: "SettingsMenuRightInner AccountSettings",
        children: [Ui && (0, dU.jsx)(qe.e, {
          level: 3,
          className: "AccountSettingsInGameWarning",
          children: Ri("settingsMenu:accountSettingsInGameWarning")
        }), Ui && (0, dU.jsxs)("div", {
          className: "SettingBox AccountSettingsInGameProfile SmallTextLight",
          children: [wi, (0, dU.jsx)(nU, {})]
        }), (0, dU.jsxs)("div", {
          ref: ci,
          className: te()("AccountSettingsLockable", {
            AccountSettingsLocked: Ui
          }),
          "data-pad-ignore": Ui || void 0,
          children: [!Ui && (0, dU.jsxs)("div", {
            className: "SettingBox SetAccountNameDiv SmallTextLight",
            children: [wi, (0, dU.jsx)(fU.b, {})]
          }), (0, dU.jsx)(QU.d, {
            label: (() => {
              if ((0, xU.l)(li)) {
                const ii = (0, Ii.s)(mi.code, "general:timeLeft"),
                  ui = (0, yU.W)(ii, Date.now(), li + xU.j);
                return `${Ri("settingsMenu:hideSocialLocation")} (${Ri("general:timeLeft",{time:ui})})`
              }
              return Ri("settingsMenu:hideSocialLocation")
            })(),
            onClick: () => {
              const ii = !(0, xU.l)(li);
              (0, Ni.reportAnalyticsClick)({
                id: "social.hide_location",
                value: ii ? "on" : "off"
              }), Ki(!0), NU.d.setHideSocialLocation(Zi, ii).then((() => {
                Di.c.set({
                  hideSocialLocationFrom: ii ? Date.now() : null
                })
              })).finally((() => {
                Ki(!1)
              }))
            },
            checked: (0, xU.l)(li),
            disabled: yi
          }), bi && (0, dU.jsxs)("div", {
            className: "SettingBox AccountSettingsSocialLinks",
            children: [(0, dU.jsx)("div", {
              className: "AccountSettingsLabel",
              children: Ri("settingsMenu:socialLinks")
            }), Ai && (0, dU.jsx)(ZU.e, {}), !Ai && (0, dU.jsx)(he.d, {
              socialLinks: xi,
              editable: !0,
              userContext: Zi,
              onLinksUpdated: Ji
            })]
          }), !Ui && (0, dU.jsxs)("div", {
            className: "SettingBox",
            children: [(0, dU.jsx)("div", {
              className: "AccountSettingsLabel",
              children: Ri(Fi ? "auth:loginOrSwitchAccount" : "auth:login")
            }), (0, dU.jsx)(EU.e, {
              showProgressUpdateMessage: !0,
              withLostAccountLink: !0
            }), (0, TU.f)(Zi) && (0, dU.jsxs)(dU.Fragment, {
              children: [(0, dU.jsx)("div", {
                className: "AccountSettingsLoginDivider"
              }), (0, dU.jsx)(TU.d, {
                className: "AccountSettingsSignedInButton"
              })]
            }), (0, dU.jsx)(WR, {})]
          }), Ui && (0, dU.jsx)(WR, {}), null !== Ei && (0, dU.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, dU.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: (0, dU.jsx)(cU.c, {
                tierId: Ei.tier
              })
            }), (0, dU.jsx)(le, {})]
          }), !ki && vi && (0, dU.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, dU.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: (0, dU.jsx)(cU.c, {
                tierId: di.id
              })
            }), null !== ji && (0, dU.jsx)(FU.e, {
              className: "AccountSettingsHyperRankRetired SmallTextBold",
              until: ji,
              timeLeft: ni ? Vi : void 0
            }), (0, dU.jsxs)("div", {
              className: "AccountSettingsHyperRankProlongContainer",
              children: [(0, dU.jsxs)(PU.j, {
                className: "AccountSettingsHyperRankProlong",
                onClick: () => {
                  (0, Ie.s)({
                    mode: "self",
                    source: "accountSettings",
                    openItem: "superRank"
                  })
                },
                children: [(0, dU.jsx)(cU.d, {}), Ri(null !== ji ? "store:upgradeToHyperRank" : ti.getKey)]
              }), null !== ji && (0, dU.jsx)(pU, {
                className: "AccountSettingsHyperRankProlong"
              }), ri]
            }), (0, dU.jsx)(Je.b, {
              ...Si
            })]
          }), ki && (0, dU.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, dU.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: [(0, dU.jsx)(cU.c, {
                tierId: di.id
              }), fi && (0, dU.jsxs)("div", {
                className: "AccountSettingsHyperRankTimeLeft",
                children: ["(", fi, ")"]
              })]
            }), Hi && (0, dU.jsx)(le, {}), vi && Oi && (0, dU.jsxs)("div", {
              className: "AccountSettingsHyperRankProlongContainer",
              children: [!(0, yU.sc)(Zi.superRankInfo) && (0, dU.jsx)(Te, {
                subscribable: di.id === KU.f.id,
                days: si.product.days,
                price: si.price,
                buying: Ti,
                onBuyDays: () => {
                  gi(si.id, "accountSettings")
                }
              }), ri]
            }), qi && (0, dU.jsx)("div", {
              className: "AccountSettingsHyperRankProlongError SmallTextBold",
              children: Ri(qi)
            }), (0, dU.jsx)(Je.b, {
              ...Si
            })]
          }), (0, dU.jsx)(Ge.d, {
            className: "SettingBox",
            labelClassName: "AccountSettingsLabel"
          }), (0, dU.jsx)(oe, {}), (0, dU.jsx)(be, {}), (0, dU.jsx)(ke, {}), Gi.featureFlags.useSocialFeatures && (0, dU.jsx)(PR, {})]
        })]
      })
    }));
    var ZR = Ui(39172),
      XR = Ui(5583),
      QR = Ui(39181),
      zR = Ui(2659),
      YR = Ui(13410),
      dR = Ui(39186);

    function sR() {
      const {
        t: ii
      } = (0, Ii.H)();
      return (0, zR.j)("localPlayerAlive") ? (0, dU.jsx)(YR.d, {
        icon: "camera-alt",
        title: ii("screenshotMode:title"),
        sub: ii("screenshotMode:entrySub"),
        onClick: dR.e
      }) : null
    }
    var OR = Ui(39196),
      tR = Ui(39201);
    const TR = [.8, .9, 1, 1.1, 1.25];

    function qR(ii, ui) {
      if (null !== ii && "site" !== ii) return ui("disableChat" === ii ? "settingsMenu:chatOffOnCrazyGames" : "settingsMenu:chatUnavailable")
    }
    const hR = (0, ei.memo)((function(ii) {
      let {
        inGame: ui
      } = ii;
      const {
        t: Ui,
        selectedLanguage: ei
      } = (0, Ii.H)(), {
        clientEscMenuOptions: Ri,
        showDebugOverlay: Wi,
        isTouchScreen: mi
      } = (0, Di.j)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), vi = (0, li.o)("hideCoordinates"), Si = (0, QR.i)(), Pi = (0, tR.c)(Ri, mi);
      let Zi = "settingsMenu:showCoordinates",
        Xi = "settingsMenu:showChunkCoordinates";

      function Qi(ii) {
        const ui = new Intl.DisplayNames([ii], {
          type: "language"
        }).of(ii);
        return ui.charAt(0).toUpperCase() + ui.slice(1)
      }
      return vi && (Zi = "settingsMenu:showCoordinatesHidden", Xi = "settingsMenu:showChunkCoordinatesHidden"), (0, dU.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [ui && Gi.featureFlags.canUseInviteLinks && (0, dU.jsxs)("div", {
          className: "SettingBox",
          children: [(0, dU.jsx)("div", {
            className: "SettingsMenuInviteHeader",
            children: Ui("settingsMenu:inviteLink")
          }), (0, dU.jsx)(ZR.e, {})]
        }), (0, dU.jsxs)("div", {
          className: "SettingBox",
          children: [(0, dU.jsx)("div", {
            className: "SliderText SettingsMenuLanguageLabel",
            children: Ui("settingsMenu:language")
          }), (0, dU.jsx)(XR.e, {
            options: Object.entries(Ii.m).map((ii => {
              let [ui, Ui] = ii;
              return {
                label: (0, dU.jsxs)("div", {
                  className: "SettingsMenuLanguageOption",
                  children: [(0, dU.jsx)("img", {
                    src: Ui.flagImg,
                    alt: "flag"
                  }), (0, dU.jsxs)("span", {
                    children: [Qi(ui), " ", (0, dU.jsxs)("span", {
                      className: "SettingsMenuLanguageOptionCode",
                      children: ["(", ui, ")"]
                    })]
                  })]
                }),
                value: ui
              }
            })),
            value: ei.code,
            onChange: ii => {
              Ou.d.get().setCurrentLanguage(ii.value)
            }
          })]
        }), (0, dU.jsx)(QU.f, {
          label: Ui("settingsMenu:uiSize"),
          options: TR.map((ii => ({
            value: String(ii),
            label: `${Math.round(100*ii)}%`
          }))),
          value: String(Ri.uiSize),
          onChange: ii => {
            Di.c.setClientEscMenuOptions({
              uiSize: Number(ii)
            })
          },
          circleInfoText: Ui("settingsMenu:uiSizeInfo")
        }), ui && mi && (0, OR.c)() && (0, dU.jsx)(sR, {}), !(0, Gi.isMobileApp)() && (0, Nu.j)() && Gi.featureFlags.useForceRotateForceFullscreenOverlay && (0, dU.jsx)(QU.d, {
          label: Ui("settingsMenu:disableFullscreenMode"),
          checked: Ri.disableFullscreen,
          onClick: ii => {
            Di.c.setClientEscMenuOptions({
              disableFullscreen: ii
            })
          }
        }), (0, dU.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, dU.jsx)(QU.d, {
            label: Ui(Zi),
            checked: Ri.showCoordinates,
            onClick: ii => {
              Di.c.setClientEscMenuOptions({
                showCoordinates: ii
              })
            },
            disabled: vi
          }), (0, dU.jsx)(QU.d, {
            label: Ui(Xi),
            checked: Ri.showChunkCoordinates,
            onClick: ii => {
              Di.c.setClientEscMenuOptions({
                showChunkCoordinates: ii
              })
            },
            disabled: vi
          }), (0, dU.jsx)(QU.d, {
            label: Ui("settingsMenu:showFps"),
            checked: Ri.showFPS,
            onClick: ii => {
              Di.c.setClientEscMenuOptions({
                showFPS: ii
              })
            }
          }), Ri.experimentalNewHud && (0, dU.jsx)(QU.f, {
            label: Ui("hudInfo:position"),
            options: zi.Wb.filter((ii => (0, tR.b)(ii, mi))).map((ii => ({
              value: ii,
              label: Ui(`hudInfo:${ii}`)
            }))),
            value: Pi,
            onChange: ii => {
              !async function(ii) {
                if ("topRight" === ii) {
                  const ii = AU.NotificationProvider.showPromptPopup({
                    title: "hudInfo:topRightPopupTitle",
                    subtitle: "hudInfo:topRightNote",
                    confirmText: "hudInfo:topRightPopupConfirm",
                    confirmTooltip: "",
                    cancelText: "general:cancel",
                    cancelTooltip: "",
                    unlockPointerKey: "hudInfoTopRightPopup"
                  });
                  if (!0 !== await ii.getResult()) return
                }
                Di.c.setClientEscMenuOptions({
                  hudInfoPosition: ii
                })
              }(ii)
            },
            circleInfoText: Ui("hudInfo:positionInfo"),
            note: "topRight" === Pi ? Ui("hudInfo:topRightNote") : void 0
          }), "site" !== Si && (0, dU.jsx)(QU.d, {
            label: Ui("settingsMenu:showChat"),
            checked: null === Si && Ri.showChat,
            onClick: ii => {
              Di.c.setClientEscMenuOptions({
                showChat: ii
              })
            },
            disabled: null !== Si,
            note: qR(Si, Ui)
          }), (0, dU.jsx)(QU.d, {
            label: Ui("settingsMenu:showDebugOverlay"),
            checked: Wi,
            onClick: ii => {
              Di.c.set({
                showDebugOverlay: ii
              })
            }
          }), (0, dU.jsx)(QU.d, {
            label: Ui("settingsMenu:showNewItemIndicator"),
            checked: Ri.showNewItemIndicator,
            onClick: ii => {
              Di.c.setClientEscMenuOptions({
                showNewItemIndicator: ii
              })
            }
          }), (0, dU.jsx)(QU.d, {
            label: Ui("settingsMenu:showTeamSymbols"),
            checked: Ri.showTeamSymbols,
            onClick: ii => {
              Di.c.setClientEscMenuOptions({
                showTeamSymbols: ii
              })
            },
            circleInfoText: Ui("settingsMenu:showTeamSymbolsInfo")
          })]
        }), (0, dU.jsx)(QU.d, {
          label: Ui("settingsMenu:legacyNavigationBar"),
          checked: Ri.legacyNavigationBar,
          onClick: ii => {
            Di.c.setClientEscMenuOptions({
              legacyNavigationBar: ii
            })
          },
          circleInfoText: Ui("settingsMenu:legacyNavigationBarInfo")
        }), (0, dU.jsx)(QU.d, {
          label: Ui("newHud:setting"),
          checked: Ri.experimentalNewHud,
          onClick: ii => {
            Di.c.setClientEscMenuOptions({
              experimentalNewHud: ii
            }), (0, Ni.reportAnalyticsClick)({
              id: "settings.new_hud",
              value: ii ? "on" : "off"
            })
          },
          circleInfoText: Ui("newHud:settingInfo")
        })]
      })
    }));

    function gR(ii) {
      return `${Math.round(100*ii)}%`
    }
    const rR = (0, ei.memo)((function() {
      const {
        t: ii
      } = (0, Ii.H)(), {
        soundVolume: ui,
        musicVolume: Ui,
        clientEscMenuOptions: ei
      } = (0, Di.j)(["soundVolume", "musicVolume", "clientEscMenuOptions"]);
      return (0, dU.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, dU.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, dU.jsx)(QU.h, {
            name: ii("settingsMenu:musicVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: Ui,
            onChange: ii => {
              Di.c.set({
                musicVolume: Math.round(100 * ii) / 100
              })
            },
            format: gR
          }), (0, dU.jsx)(QU.h, {
            name: ii("settingsMenu:soundEffectsVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: ui,
            onChange: ii => {
              Di.c.set({
                soundVolume: Math.round(100 * ii) / 100
              })
            },
            format: gR
          })]
        }), (0, dU.jsx)(QU.d, {
          label: ii("settingsMenu:showSoundDirections"),
          checked: ei.showSoundDirections,
          onClick: ii => {
            Di.c.setClientEscMenuOptions({
              showSoundDirections: ii
            })
          },
          circleInfoText: ii("settingsMenu:showSoundDirectionsInfo")
        })]
      })
    }));
    var kR = Ui(1098),
      jR = Ui(3211),
      nR = Ui(3199);
    const VR = {
      app: "notificationSettings:pushTargetsApp",
      browser: "notificationSettings:pushTargetsBrowser",
      msnPlay: "notificationSettings:pushTargetsMsnPlay"
    };

    function HR() {
      const {
        t: ii
      } = (0, Ii.H)(), ui = (0, Ce.d)(), {
        mobilePushNotificationsCanAsk: Ui
      } = (0, Di.j)(["mobilePushNotificationsCanAsk"]), [Ri, Wi] = (0, ei.useState)(null), [mi, li] = (0, ei.useState)(!1), [Gi, vi] = (0, ei.useState)(null), [Si, Pi] = (0, ei.useState)(!1), Zi = (0, ei.useCallback)((() => {
        (0, jR.c)().then((ii => {
          ui.current && (Wi(ii), li(!1))
        })).catch((ii => {
          console.error("Failed to load push notification targets:", ii), ui.current && li(!0)
        }))
      }), [ui]), Xi = (0, ei.useCallback)((() => {
        (0, nR.e)().then((ii => {
          ui.current && vi((() => ii))
        }))
      }), [ui]);
      (0, ei.useEffect)((() => {
        Zi()
      }), [Zi]), (0, ei.useEffect)((() => {
        Xi()
      }), [Xi, Ui]), (0, Qi.h)(jR.f, Zi);
      const zi = null === Ri ? [] : Object.keys(VR).filter((ii => Ri[ii] > 0));
      return (0, dU.jsxs)("div", {
        className: "SettingBox PushNotificationSettings",
        children: [(0, dU.jsx)("div", {
          className: "SliderText",
          children: ii("notificationSettings:pushNotifications")
        }), null === Ri && mi && (0, dU.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: ii("notificationSettings:pushTargetsLoadFailed")
        }), null !== Ri && 0 === zi.length && (0, dU.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: ii("notificationSettings:pushTargetsNone")
        }), zi.length > 0 && (0, dU.jsx)("ul", {
          className: "PushNotificationSettingsTargets",
          children: zi.map((ui => {
            var Ui;
            return (0, dU.jsx)("li", {
              children: ii(VR[ui], {
                count: null !== (Ui = null === Ri || void 0 === Ri ? void 0 : Ri[ui]) && void 0 !== Ui ? Ui : 0
              })
            }, ui)
          }))
        }), null !== Gi && (0, dU.jsx)(PU.e, {
          className: "PushNotificationSettingsButton",
          loading: Si,
          onClick: () => {
            Pi(!0), Gi().catch((ii => {
              console.error("Failed to turn on push notifications:", ii)
            })).finally((() => {
              ui.current && (Pi(!1), Xi())
            }))
          },
          children: ii("notificationSettings:pushTurnOn")
        })]
      })
    }
    var ER = Ui(4856),
      fR = Ui(3176),
      NR = Ui(2209);
    async function yR() {
      return "dailyDropReminderAsked_" + (await Gu.userContextManager.getCurrentUserContext()).whamm
    }

    function KR(ii) {
      return async function(ii) {
        if (ii.remindersOn || (0, Di.e)(Di.c.get("gameState"))) return null;
        const ui = await yR();
        if (null !== qi.i.getItem(ui)) return null;
        const [Ui, ei] = await Promise.all([(0, nR.e)().catch((ii => (console.error("Couldn't tell whether this device can take push notifications:", ii), null))), cR()]);
        if (null === Ui && !ei) return null;
        if (null !== Ui && ((0, fR.e)() || (0, nR.i)())) return null;
        return {
          askedKey: ui,
          requester: Ui
        }
      }(ii).catch((ii => (console.error("Failed to tell whether to ask about Lucky Skin Block reminders:", ii), null)))
    }

    function cR() {
      return (0, jR.c)().then((ii => ii.app + ii.browser + ii.msnPlay > 0), (ii => (console.error("Couldn't tell where push notifications reach this account:", ii), !0)))
    }
    async function oR(ii) {
      const ui = (0, ER.x)({
          remindersOn: !0
        }),
        Ui = null === ii ? Promise.resolve() : ii(),
        [ei, Ri] = await Promise.allSettled([ui, Ui]);
      "rejected" === ei.status && console.error("Failed to turn on Lucky Skin Block reminders:", ei.reason), "rejected" === Ri.status && console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", Ri.reason), "rejected" !== ei.status && "rejected" !== Ri.status || NR.h.showMessage({
        translationKey: "dailyDrop:remindFailed"
      })
    }
    const FR = {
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
      xR = {
        remindersOn: {
          label: "dailyDrop:settingReminders",
          reportAs: "reminders"
        },
        hidden: {
          label: "dailyDrop:settingHide",
          reportAs: "hidden"
        }
      };

    function aR(ii) {
      let {
        setting: ui,
        value: Ui
      } = ii;
      const {
        t: Ri
      } = (0, Ii.H)(), Wi = (0, Ce.d)(), [mi, li] = (0, ei.useState)(null), [Gi, vi] = (0, ei.useState)(!1), [Si, Pi] = (0, ei.useState)(null);
      return (0, ei.useEffect)((() => {
        "remindersOn" === ui && (0, nR.e)().then((ii => {
          Wi.current && Pi((() => ii))
        }), (ii => {
          console.error("Couldn't tell whether this device can take push notifications:", ii)
        }))
      }), [ui, Wi]), (0, dU.jsx)(QU.d, {
        className: te()({
          DailyDropSettingFailed: Gi
        }),
        label: Ri(xR[ui].label),
        checked: null !== mi && void 0 !== mi ? mi : Ui,
        note: Gi ? Ri("dailyDrop:settingFailed") : void 0,
        onClick: ii => {
          null === mi && (li(ii), vi(!1), ii && null !== Si && Si().catch((ii => {
            console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", ii)
          })), (0, ER.v)("daily_drop.setting", `${xR[ui].reportAs}_${ii?"on":"off"}`), "remindersOn" === ui && yR().then((ii => {
            qi.i.setItem(ii, !0)
          }), (ii => {
            console.error("Failed to keep the Lucky Skin Block reminders choice:", ii)
          })), (0, ER.x)("hidden" === ui ? {
            hidden: ii
          } : {
            remindersOn: ii
          }).catch((ii => {
            console.error(`Failed to save the Lucky Skin Block's ${ui} setting:`, ii), Wi.current && vi(!0)
          })).finally((() => {
            Wi.current && li(null)
          })))
        }
      })
    }
    const AR = (0, ei.memo)((function() {
      const {
        t: ii
      } = (0, Ii.H)(), {
        clientEscMenuOptions: ui
      } = (0, Di.j)(["clientEscMenuOptions"]), {
        userContext: Ui
      } = (0, Wi.d)(), ei = Ui.dailyDrop;
      return (0, dU.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [Gi.featureFlags.useSocialFeatures && (0, dU.jsx)(QU.f, {
          label: ii("notificationSettings:friendRequests"),
          options: kR.e.map((ui => ({
            value: ui,
            label: ii(FR[ui].label)
          }))),
          value: ui.friendRequestNotifications,
          onChange: ii => {
            Di.c.setClientEscMenuOptions({
              friendRequestNotifications: ii
            })
          },
          circleInfoText: (0, dU.jsx)("div", {
            className: "NotificationSettingLevelsInfo",
            children: kR.e.map((ui => (0, dU.jsxs)("div", {
              children: [(0, dU.jsx)("b", {
                children: ii(FR[ui].label)
              }), ": ", ii(FR[ui].info)]
            }, ui)))
          })
        }), Gi.featureFlags.useSocialFeatures && (0, dU.jsx)(QU.d, {
          label: ii("settingsMenu:showFriendOnlineToasts"),
          checked: ui.showFriendOnlineToasts,
          onClick: ii => {
            Di.c.setClientEscMenuOptions({
              showFriendOnlineToasts: ii
            })
          }
        }), null !== ei && (0, dU.jsxs)(dU.Fragment, {
          children: [(0, dU.jsx)(aR, {
            setting: "remindersOn",
            value: ei.remindersOn
          }), (0, dU.jsx)(aR, {
            setting: "hidden",
            value: ei.hidden
          })]
        }), (0, dU.jsx)(HR, {})]
      })
    }));
    var MR = Ui(914),
      bR = Ui(1017),
      JR = Ui(1064),
      wR = Ui(10660),
      BR = Ui(6140),
      pR = Ui(31),
      LR = Ui(1139),
      CR = Ui(1158),
      iW = Ui(1148);

    function uW() {
      const {
        t: ii
      } = (0, Ii.H)(), {
        clientEscMenuOptions: ui
      } = (0, Di.j)(["clientEscMenuOptions"]), Ui = (0, iW.n)(LR.n), Ri = (0, ei.useRef)({
        landscape: !1,
        portrait: !1
      });
      Ri.current.landscape ||= (0, CR.d)(), Ri.current.portrait ||= (0, CR.g)();
      const Wi = function(ii, ui, Ui) {
        return ii ? ui ? ["portrait", "landscape"] : ["portrait"] : Ui ? ["landscape", "portrait"] : ["landscape"]
      }(Ui, Ri.current.landscape, Ri.current.portrait);
      return (0, dU.jsx)(dU.Fragment, {
        children: Wi.map((Ui => {
          const ei = function(ii) {
              return "portrait" === ii ? "cameraFOVPortrait" : "cameraFOV"
            }(Ui),
            Ri = "portrait" === Ui || Wi.length > 1,
            mi = ii("portrait" === Ui ? "fovSettings:portrait" : "fovSettings:landscape");
          return (0, dU.jsx)(QU.h, {
            name: Ri ? `${ii("settingsMenu:fieldOfView")} (${mi})` : ii("settingsMenu:fieldOfView"),
            min: LR.h,
            max: LR.f,
            step: 1,
            initValue: ui[ei],
            onChange: ii => {
              Di.c.setClientEscMenuOptions("cameraFOVPortrait" === ei ? {
                cameraFOVPortrait: ii
              } : {
                cameraFOV: ii
              })
            }
          }, Ui)
        }))
      })
    }
    var UW = Ui(7243),
      eW = Ui(39203);

    function RW() {
      var ii;
      const {
        t: ui
      } = (0, Ii.H)(), {
        clientEscMenuOptions: Ui
      } = (0, Di.j)(["clientEscMenuOptions"]), [Ri, Wi] = (0, ei.useState)(!1), [mi, li] = (0, ei.useState)(!1), Gi = () => {
        Wi((0, eW.F)()), li((0, UW.h)("pixelScale"))
      };
      (0, ei.useEffect)((() => (Gi(), (0, eW.M)(Gi))), []), (0, Qi.h)("appManagerUpdated|clientEscMenuOptions", Gi);
      const vi = Ui.pixelSmoothing && (mi || Ri) ? (0, dU.jsx)(WW, {
        on: !mi
      }) : null;
      return (0, dU.jsx)(QU.h, {
        name: ui("settingsMenu:pixelScale"),
        min: 1,
        max: 8,
        step: 1,
        initValue: null !== (ii = Ui.pixelScale) && void 0 !== ii ? ii : 1,
        onChange: ii => {
          const ui = ii !== Di.c.get("clientEscMenuOptions").pixelScale || (0, eW.D)();
          ui && (0, UW.k)("pixelScale"), Di.c.setClientEscMenuOptions({
            pixelScale: ii
          }), ui && (0, eW.h)()
        },
        circleInfoText: ui("settingsMenu:pixelScaleInfo"),
        note: Ri ? ui("settingsMenu:pixelScaleLowered") : void 0,
        format: ii => `${ii}x`,
        labelAction: vi
      })
    }

    function WW(ii) {
      let {
        on: ui
      } = ii;
      const {
        t: Ui
      } = (0, Ii.H)();
      return (0, dU.jsx)(PU.U, {
        ariaLabel: Ui("settingsMenu:pixelScaleAutoLabel"),
        active: ui,
        pressed: ui,
        onClick: () => {
          ui ? (0, UW.k)("pixelScale") : ((0, UW.d)("pixelScale"), Di.c.setClientEscMenuOptions({
            pixelScale: (0, Gi.getDeviceDefaultPixelScale)()
          })), (0, eW.h)()
        },
        children: Ui("settingsMenu:pixelScaleAuto")
      })
    }
    var mW = Ui(39220),
      lW = Ui(39222),
      GW = Ui(39229);

    function IW(ii) {
      var ui, Ri, Wi;
      let {
        minChunkAddDist: mi,
        getValue: vi,
        onChange: Si,
        setApplySettingsCallback: Pi
      } = ii;
      const {
        t: Zi
      } = (0, Ii.H)(), {
        clientEscMenuOptions: Xi
      } = (0, Di.j)(["clientEscMenuOptions", "showDistantNametags"]), [, di] = (0, ei.useReducer)((ii => ii + 1), 0);
      (0, Qi.h)("updatedChunkLoadDist", di);
      const Oi = (0, ei.useRef)(Xi.antiAliasing),
        ti = (0, ei.useRef)(Xi.useWebGpu),
        [Ti, gi] = (0, ei.useState)(null),
        [ri, ki] = (0, ei.useState)(!1),
        [ji, ni] = (0, ei.useState)((() => (0, BR.e)(Gi.featureFlags.settings.canUseShaderPacks))),
        [Ei] = (0, ei.useState)((() => Di.c.isWebGpuDefaultOff())),
        [fi] = (0, ei.useState)(bR.k),
        [Ni] = (0, ei.useState)(JR.h),
        [yi] = (0, ei.useState)((() => !0 === qi.i.getItem(zi._c)));
      (0, ei.useEffect)((() => {
        let ii = !1;
        return (0, Gi.hasUsableWebGpuAdapter)().then((async ui => {
          const Ui = !ui && await (0, GW.f)();
          ii || (gi(ui || Ui), ki(Ui))
        })), (0, BR.g)(Gi.featureFlags.settings.canUseShaderPacks) && (0, wR.g)().then((async ui => {
          const ei = null !== ui && await async function(ii) {
            const [{
              isShaderPackActive: ui
            }, {
              loadPageShaderPackCompiler: ei
            }] = await Promise.all([Ui.e(205).then((() => Ui(10652))), Promise.all([Ui.e(105), Ui.e(201), Ui.e(204)]).then((() => Ui(10607)))]);
            return ui(ii, await ei())
          }(ui);
          ii || ni(ei)
        })), () => {
          ii = !0
        }
      }), []);
      const Ki = (!(ji && !yi) || !ri) && Ti,
        ci = function(ii, ui, Ui, ei, Ri, Wi) {
          return Wi ? {
            translationKey: "ios27WebGpuPause:graphicsLabel",
            checked: !1,
            disabled: !0
          } : function(ii, ui) {
            return ii && !ui
          }(Ui, ei) && !0 === ui ? {
            translationKey: "settingsMenu:newWebGpuForcedOnByShaderPack",
            checked: !0,
            disabled: !0
          } : {
            translationKey: !1 !== ui ? "settingsMenu:newWebGpu" : Ri ? "settingsMenu:newWebGpuDisabledUntilRestart" : "settingsMenu:newWebGpuUnsupported",
            checked: ii && !1 !== ui,
            disabled: !0 !== ui
          }
        }(Xi.useWebGpu, Ki, ji, Ei, fi, Ni),
        oi = (0, li.o)("lightingOverride"),
        Fi = !(0, Yi.C)(oi);
      let xi = "settingsMenu:enableLighting";
      Fi && (xi = oi ? "settingsMenu:enableLightingForcedOn" : "settingsMenu:enableLightingForcedOff");
      const ai = ii => {
          var ui, Ui;
          const ei = null !== (ui = ii.antiAliasing) && void 0 !== ui ? ui : Xi.antiAliasing,
            Ri = null !== (Ui = ii.useWebGpu) && void 0 !== Ui ? Ui : Xi.useWebGpu,
            Wi = ei !== Oi.current || Ri !== ti.current;
          Pi(Wi ? QU.j : null)
        },
        Ai = (0, li.o)("fogChunkDistanceOverride"),
        Mi = (0, li.o)("fogBlockDistanceOverride"),
        bi = !(0, Yi.C)(Ai) || !(0, Yi.C)(Mi),
        Ji = bi ? "settingsMenu:showFogForcedOn" : "settingsMenu:showFog",
        [wi, Bi] = (0, si.b)(mi),
        [Li, Ci] = (0, lW.e)(mi),
        iu = Zi("settingsMenu:chunkLoadDistanceDeviceLimit"),
        uu = Math.min(null !== (ui = vi("chunkHorizAddDist")) && void 0 !== ui ? ui : mi[0], Li),
        [Uu] = (0, ei.useState)((() => Vi("chunkHorizAddDist"))),
        [eu] = (0, ei.useState)((() => Vi("chunkVertAddDist"))),
        Ru = !bi && function(ii, ui) {
          return !0 === ii.showFog && ii.fogChunkDistance > ui
        }(Xi, uu);
      return (0, dU.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, dU.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, dU.jsx)(QU.h, {
            name: Zi("settingsMenu:horizontalChunkLoadDistance"),
            min: mi[0],
            max: wi,
            selectableMax: Li,
            cappedNote: iu,
            cappedNoteOnPush: !0,
            formatLabel: Hi(Li, Uu, mi),
            step: 1,
            initValue: uu,
            onChange: ii => {
              !0 === vi("showFog") && ii < vi("fogChunkDistance") && Si("fogChunkDistance", ii), Si("chunkHorizAddDist", ii, Uu.toSave(ii, Li, mi)), pR.h.dS("updatedChunkLoadDist")
            },
            circleInfoText: Zi("settingsMenu:chunkLoadDistanceInfo")
          }), (0, dU.jsx)(QU.h, {
            name: Zi("settingsMenu:verticalChunkLoadDistance"),
            min: mi[1],
            max: Bi,
            selectableMax: Ci,
            cappedNote: iu,
            cappedNoteOnPush: !0,
            formatLabel: Hi(Ci, eu, mi),
            step: 1,
            initValue: Math.min(null !== (Ri = vi("chunkVertAddDist")) && void 0 !== Ri ? Ri : mi[1], Ci),
            onChange: ii => {
              Si("chunkVertAddDist", ii, eu.toSave(ii, Ci, mi)), pR.h.dS("updatedChunkLoadDist")
            },
            circleInfoText: Zi("settingsMenu:chunkLoadDistanceInfo")
          })]
        }), (0, dU.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, dU.jsx)(QU.d, {
            label: Zi(Ji),
            checked: Xi.showFog,
            onClick: ii => {
              Di.c.setClientEscMenuOptions({
                showFog: ii
              })
            },
            disabled: bi,
            className: te()({
              SettingBoxWarning: Ru
            })
          }), (0, dU.jsx)(QU.h, {
            name: Zi("settingsMenu:fogChunkDistance"),
            min: mi[0],
            max: MR.e.maxChunkHorizAddDistance,
            step: 1,
            initValue: null !== (Wi = Xi.fogChunkDistance) && void 0 !== Wi ? Wi : mi[0],
            onChange: ii => {
              Di.c.setClientEscMenuOptions({
                fogChunkDistance: ii
              }), pR.h.dS("fogChunkDistanceChanged", ii)
            },
            circleInfoText: Zi("settingsMenu:fogChunkDistanceInfo"),
            disabled: bi || !1 === vi("showFog"),
            className: te()({
              SettingBoxWarning: Ru
            })
          }), Ru && (0, dU.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: Zi("settingsMenu:fogChunkDistanceInfo")
          })]
        }), (0, dU.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, dU.jsx)(uW, {}), (0, dU.jsx)(RW, {})]
        }), (0, dU.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, dU.jsx)(QU.d, {
            label: Zi("settingsMenu:chunkFadeIn"),
            checked: Xi.chunkFadeIn,
            onClick: ii => {
              Di.c.setClientEscMenuOptions({
                chunkFadeIn: ii
              })
            },
            circleInfoText: Zi("settingsMenu:chunkFadeInInfo")
          }), zU.devTools.supports("chunkBorders") && (0, dU.jsx)(QU.d, {
            label: Zi("settingsMenu:showChunkBorders"),
            checked: Xi.showChunkBorders,
            onClick: ii => {
              Di.c.setClientEscMenuOptions({
                showChunkBorders: ii
              })
            },
            circleInfoText: Zi("settingsMenu:showChunkBordersInfo")
          }), (0, dU.jsx)(QU.d, {
            label: Zi(xi),
            checked: Xi.enableLighting,
            onClick: ii => {
              Di.c.setClientEscMenuOptions({
                enableLighting: ii
              })
            },
            disabled: Fi
          }), (0, dU.jsx)(QU.d, {
            label: Zi("settingsMenu:disableViewBobbing"),
            checked: Xi.disableBobbing,
            onClick: ii => {
              Di.c.setClientEscMenuOptions({
                disableBobbing: ii
              })
            },
            circleInfoText: Zi("settingsMenu:disableViewBobbingInfo")
          }), (0, dU.jsx)(QU.d, {
            label: Zi("settingsMenu:antiAliasing"),
            checked: Xi.antiAliasing,
            onClick: ii => {
              ai({
                antiAliasing: ii
              }), (0, UW.k)("antiAliasing"), Di.c.setClientEscMenuOptions({
                antiAliasing: ii
              })
            },
            circleInfoText: Zi("settingsMenu:antiAliasingInfo")
          }), (0, dU.jsx)(QU.d, {
            label: Zi("settingsMenu:pixelSmoothing"),
            checked: Xi.pixelSmoothing,
            onClick: ii => {
              Di.c.setClientEscMenuOptions({
                pixelSmoothing: ii
              })
            },
            circleInfoText: Zi("settingsMenu:pixelSmoothingInfo")
          }), (0, dU.jsx)(QU.d, {
            label: Zi("settingsMenu:distantNametags"),
            checked: (0, mW.e)(),
            onClick: ii => {
              Di.c.set({
                showDistantNametags: ii
              })
            },
            circleInfoText: Zi("settingsMenu:distantNametagsInfo")
          }), (0, dU.jsx)(QU.d, {
            label: Zi(ci.translationKey),
            checked: ci.checked,
            onClick: ii => {
              ai({
                useWebGpu: ii
              }), Di.c.setWebGpuSettingByToggle(ii)
            },
            circleInfoText: Zi("settingsMenu:newWebGpuInfo"),
            disabled: ci.disabled
          })]
        })]
      })
    }
    var vW = Ui(13386),
      SW = Ui(39235),
      PW = Ui(13396),
      DW = Ui(13412),
      ZW = Ui(39244);
    const XW = {
        color: 16777215,
        name: "white"
      },
      QW = {
        color: 0,
        name: "black"
      },
      zW = [XW, {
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
      }, QW],
      YW = [QW, XW];

    function dW(ii) {
      return `${ii} px`
    }

    function sW(ii) {
      return `${ii}%`
    }

    function OW(ii) {
      let {
        settings: ui,
        onChange: Ui
      } = ii;
      const {
        t: ei
      } = (0, Ii.H)(), Ri = (ii, ei) => {
        Ui((0, ZW.v)(ui, ii, ei))
      }, Wi = function(ii, Ui) {
        let ei = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : dW;
        const {
          min: Wi,
          max: mi,
          step: li
        } = ZW.d[ii];
        return (0, dU.jsx)(QU.h, {
          name: Ui,
          min: Wi,
          max: mi,
          step: li,
          initValue: ui[ii],
          format: ei,
          onChange: ui => {
            Ri(ii, ui)
          }
        }, ii)
      }, mi = (ii, Ui, Wi) => (0, dU.jsx)(DW.c, {
        label: ii,
        value: (0, ZW.m)(ui[Ui]),
        swatches: Wi.map((ii => {
          let {
            color: ui,
            name: Ui
          } = ii;
          return {
            colour: (0, ZW.m)(ui),
            label: ei(`crosshairSettings:color_${Ui}`)
          }
        })),
        customLabel: ei("crosshairSettings:customColor"),
        onChange: ii => {
          const ui = (0, ZW.s)(ii);
          null !== ui && Ri(Ui, ui)
        }
      }), li = ["lines", "dot", "circle"].filter((ii => ui[ii])), Gi = (ii, Ui, ei) => (0, dU.jsx)(QU.d, {
        label: Ui,
        checked: ui[ii],
        disabled: 1 === li.length && li[0] === ii,
        circleInfoText: ei,
        onClick: ui => {
          Ri(ii, ui)
        }
      }, ii), vi = "shapes" === ui.style;
      return (0, dU.jsxs)(dU.Fragment, {
        children: [(0, dU.jsx)(QU.f, {
          label: ei("crosshairSettings:style"),
          options: [{
            value: "classic",
            label: ei("crosshairSettings:styleClassic")
          }, {
            value: "shapes",
            label: ei("crosshairSettings:styleShapes")
          }],
          value: ui.style,
          onChange: ii => {
            Ri("style", ii)
          }
        }), mi(ei("crosshairSettings:color"), "color", zW), Wi("opacity", ei("crosshairSettings:opacity"), sW), !vi && Wi("size", ei("crosshairSettings:size"), sW), vi && (0, dU.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [Gi("lines", ei("crosshairSettings:lines")), ui.lines && Wi("lineLength", ei("crosshairSettings:lineLength")), ui.lines && Wi("lineThickness", ei("crosshairSettings:lineThickness")), ui.lines && Wi("gap", ei("crosshairSettings:gap")), ui.lines && Gi("tStyle", ei("crosshairSettings:tStyle"))]
        }), vi && (0, dU.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [Gi("dot", ei("crosshairSettings:dot")), ui.dot && Wi("dotSize", ei("crosshairSettings:dotSize"))]
        }), vi && (0, dU.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [Gi("circle", ei("crosshairSettings:circle")), ui.circle && Wi("circleRadius", ei("crosshairSettings:circleRadius")), ui.circle && Wi("circleThickness", ei("crosshairSettings:circleThickness"))]
        }), (0, dU.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [Wi("outline", ei("crosshairSettings:outline"), (ii => ii > 0 ? dW(ii) : ei("crosshairSettings:off"))), ui.outline > 0 && mi(ei("crosshairSettings:outlineColor"), "outlineColor", YW)]
        }), Gi("growOnClick", ei("crosshairSettings:growOnClick")), vi && Gi("forGuns", ei("crosshairSettings:forGuns"), ei("crosshairSettings:forGunsInfo"))]
      })
    }
    var tW = Ui(1569),
      TW = Ui(7626),
      qW = Ui(7732),
      hW = Ui(7769),
      gW = Ui(7785);
    const rW = ["sky", "grass", "stone", "sand", "snow", "night"],
      kW = "4rem";

    function jW(ii) {
      return {
        backgroundImage: `url(${ii})`,
        backgroundSize: `${kW} ${kW}`,
        backgroundRepeat: "repeat",
        imageRendering: "pixelated"
      }
    }

    function nW(ii) {
      return {
        ...(() => {
          switch (ii) {
            case "sky":
              return {
                backgroundImage: "linear-gradient(#3d8fe0 0%, #8cc8f5 45%, #d6eefc 58%, #6fae4a 58.01%, #4f8a33 100%)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              };
            case "grass":
              return jW(TW);
            case "stone":
              return jW(qW);
            case "sand":
              return jW(hW);
            case "snow":
              return jW(gW);
            case "night":
              return {
                backgroundImage: "radial-gradient(circle at 50% 50%, #1e2a4a 0%, #070b16 100vmax)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              }
          }
        })(),
        backgroundPosition: "center"
      }
    }

    function VW(ii) {
      return Object.freeze({
        ...ZW.g,
        style: "shapes",
        outline: 1,
        lines: !1,
        ...ii
      })
    }
    const HW = [{
        id: "default",
        settings: ZW.g
      }, {
        id: "cross",
        settings: VW({
          color: 5046092,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3
        })
      }, {
        id: "crossDot",
        settings: VW({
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
        settings: VW({
          dot: !0,
          dotSize: 4
        })
      }, {
        id: "circle",
        settings: VW({
          circle: !0,
          circleRadius: 12,
          circleThickness: 1.5,
          dot: !0,
          dotSize: 2
        })
      }, {
        id: "tShape",
        settings: VW({
          color: 16731391,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3,
          tStyle: !0
        })
      }, {
        id: "tiny",
        settings: VW({
          color: 16776960,
          lines: !0,
          lineLength: 3,
          lineThickness: 1,
          gap: 2
        })
      }, {
        id: "bold",
        settings: VW({
          lines: !0,
          lineLength: 10,
          lineThickness: 3,
          gap: 0,
          outline: 1.5
        })
      }],
      EW = ["growOnClick", "forGuns"];
    var fW = Ui(39246);

    function NW(ii) {
      let {
        label: ui,
        selected: Ui,
        onClick: ei,
        className: Ri,
        style: Wi,
        children: mi
      } = ii;
      return (0, dU.jsx)("button", {
        type: "button",
        role: "radio",
        "aria-checked": Ui,
        title: ui,
        "aria-label": ui,
        "data-pad-focusable": !0,
        className: te()("CrosshairBackdropSwatch", Ri, {
          Selected: Ui
        }),
        style: Wi,
        onClick: ei,
        children: mi
      })
    }

    function yW(ii) {
      let {
        backdrop: ui,
        onChange: Ui,
        game: ei
      } = ii;
      const {
        t: Ri
      } = (0, Ii.H)();
      return (0, dU.jsxs)("div", {
        className: "CrosshairBackdrops",
        role: "radiogroup",
        "aria-label": Ri("crosshairSettings:background"),
        children: [ei && (0, dU.jsx)(NW, {
          label: Ri("crosshairSettings:bg_game"),
          selected: ei.selected,
          onClick: ei.onSelect,
          className: "CrosshairGameSwatch",
          children: (0, dU.jsx)(DU.e, {
            name: "cube"
          })
        }), rW.map((ii => (0, dU.jsx)(NW, {
          label: Ri(`crosshairSettings:bg_${ii}`),
          selected: !(null !== ei && void 0 !== ei && ei.selected) && ii === ui,
          style: nW(ii),
          onClick: () => {
            Ui(ii)
          }
        }, ii)))]
      })
    }

    function KW(ii) {
      let {
        settings: ui,
        touch: Ui,
        backdrop: ei,
        onChange: Ri
      } = ii;
      const {
        t: Wi
      } = (0, Ii.H)(), mi = function(ii) {
        var ui;
        return null !== (ui = HW.find((ui => (0, ZW.u)(ui.settings, ii, EW)))) && void 0 !== ui ? ui : null
      }(ui);
      return (0, dU.jsx)("div", {
        className: "CrosshairPresets",
        role: "radiogroup",
        "aria-label": Wi("crosshairSettings:presets"),
        children: HW.map((ii => {
          const li = (null === mi || void 0 === mi ? void 0 : mi.id) === ii.id;
          return (0, dU.jsxs)("button", {
            type: "button",
            role: "radio",
            "aria-checked": li,
            "data-pad-focusable": !0,
            className: te()("CrosshairPreset", {
              Selected: li
            }),
            onClick: () => {
              Ri(function(ii, ui) {
                return {
                  ...ui.settings,
                  growOnClick: ii.growOnClick,
                  forGuns: ii.forGuns
                }
              }(ui, ii))
            },
            children: [(0, dU.jsx)("div", {
              className: "CrosshairPresetStage",
              style: nW(ei),
              children: (0, dU.jsx)(fW.d, {
                settings: ii.settings,
                touch: Ui,
                inPreview: !0
              })
            }), (0, dU.jsx)("div", {
              className: "CrosshairPresetName",
              children: Wi(`crosshairSettings:preset_${ii.id}`)
            })]
          }, ii.id)
        }))
      })
    }
    var cW = Ui(2289);

    function oW(ii, ui) {
      const [Ui, Ri] = (0, ei.useState)(!1), Wi = () => {
        Ri(!1)
      }, [mi, li] = (0, ei.useState)(!1), Gi = (0, ei.useRef)({
        growOnClick: ii.growOnClick,
        forGuns: ii.forGuns
      });
      (0, ei.useEffect)((() => {
        const ui = Gi.current;
        Gi.current = {
          growOnClick: ii.growOnClick,
          forGuns: ii.forGuns
        }, (ii.growOnClick && !ui.growOnClick || ii.forGuns && !ui.forGuns) && li(!0)
      }), [ii.growOnClick, ii.forGuns]), (0, ei.useEffect)((() => {
        if (!mi) return;
        const ii = setTimeout((() => {
          li(!1)
        }), 600);
        return () => {
          clearTimeout(ii)
        }
      }), [mi]);
      const Ii = Ui || mi;
      return {
        view: {
          pressed: Ii,
          spread: Ii && ii.forGuns && !ii.growOnClick ? 6 : 0
        },
        handlers: {
          onPointerDown: ii => {
            !ii.target.closest(ui) && (0, cW.d)(ii.currentTarget, ii.pointerId) && Ri(!0)
          },
          onPointerUp: Wi,
          onPointerCancel: Wi,
          onLostPointerCapture: Wi
        }
      }
    }

    function FW(ii) {
      let {
        settings: ui,
        touch: Ui,
        backdrop: ei,
        className: Ri,
        children: Wi,
        label: mi
      } = ii;
      const li = oW(ui, ".CrosshairStageControls");
      return (0, dU.jsxs)(qe.e, {
        level: 2,
        className: te()("CrosshairStage", Ri),
        style: nW(ei),
        ...li.handlers,
        children: [(0, dU.jsx)("div", {
          className: "CrosshairStageHold",
          role: "img",
          "aria-label": mi,
          children: (0, dU.jsx)(fW.d, {
            settings: ui,
            touch: Ui,
            inPreview: !0,
            ...li.view
          })
        }), Wi]
      })
    }
    const xW = "crosshairFullScreen";

    function aW(ii) {
      let {
        settings: ui,
        touch: Ui,
        backdrop: Wi,
        onBackdrop: mi,
        inGame: li,
        onChange: Gi,
        onClose: vi
      } = ii;
      const {
        t: Si
      } = (0, Ii.H)(), Pi = (0, ei.useRef)(null);
      (0, tW.q)("popup", Pi, vi),
      function(ii) {
        const ui = (0, ei.useRef)(ii);
        ui.current = ii, (0, ei.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [xW]: !0
          }, "");
          let ii = !1;
          const Ui = () => {
            ii = !0, ui.current()
          };
          return window.addEventListener("popstate", Ui), () => {
            var ui;
            window.removeEventListener("popstate", Ui), !ii && null !== (ui = window.history.state) && void 0 !== ui && ui[xW] && window.history.back()
          }
        }), [])
      }(vi);
      const Zi = (0, ei.useRef)(vi);
      Zi.current = vi, (0, ei.useEffect)((() => {
        function ii(ii) {
          "Escape" === ii.key && (ii.stopPropagation(), Zi.current())
        }
        return window.addEventListener("keydown", ii, !0), () => {
          window.removeEventListener("keydown", ii, !0)
        }
      }), []);
      const Xi = oW(ui, ".CrosshairFullScreenPanel"),
        [Qi, zi] = (0, ei.useState)(!0),
        Yi = Qi && li;
      (0, ei.useEffect)((() => {
        if (Yi) return Di.c.set({
          crosshairGameView: !0
        }), () => {
          Di.c.set({
            crosshairGameView: !1
          })
        }
      }), [Yi]);
      const [di, si] = (0, ei.useState)(!0);
      return (0, Ri.createPortal)((0, dU.jsxs)("div", {
        ref: Pi,
        className: "CrosshairFullScreen",
        style: Yi ? void 0 : nW(Wi),
        ...Xi.handlers,
        children: [(0, dU.jsx)(fW.d, {
          settings: ui,
          touch: Ui,
          inEditor: !0,
          ...Xi.view
        }), (0, dU.jsxs)(qe.e, {
          level: 2,
          className: te()("CrosshairFullScreenPanel", {
            Collapsed: !di
          }),
          children: [(0, dU.jsxs)("div", {
            className: "CrosshairFullScreenBar",
            children: [(0, dU.jsx)(yW, {
              backdrop: Wi,
              onChange: ii => {
                zi(!1), mi(ii)
              },
              game: li ? {
                selected: Yi,
                onSelect: () => {
                  zi(!0)
                }
              } : void 0
            }), (0, dU.jsx)(PU.U, {
              className: "CrosshairPanelToggle",
              ariaLabel: Si(di ? "crosshairSettings:hideEditor" : "crosshairSettings:showEditor"),
              onClick: () => {
                si(!di)
              },
              children: (0, dU.jsx)(DU.e, {
                name: di ? "caret-up" : "pen"
              })
            }), (0, dU.jsx)(PU.e, {
              className: "CrosshairFullScreenDone",
              onClick: vi,
              padDefaultFocus: !0,
              children: Si("crosshairSettings:done")
            })]
          }), di && (0, dU.jsxs)("div", {
            className: "CrosshairFullScreenFields",
            children: [(0, dU.jsx)(KW, {
              settings: ui,
              touch: Ui,
              backdrop: Wi,
              onChange: Gi
            }), (0, dU.jsx)(OW, {
              settings: ui,
              onChange: Gi
            })]
          })]
        })]
      }), document.body)
    }
    var AW = Ui(5753),
      MW = Ui(39258);

    function bW(ii) {
      let {
        settings: ui,
        onChange: Ui
      } = ii;
      const {
        t: Ri
      } = (0, Ii.H)(), Wi = (0, MW.g)(ui), [mi, li] = (0, AW.k)(), [Gi, vi] = (0, ei.useState)(!1), Si = (0, ei.useRef)(null), [Pi, Di] = (0, AW.k)(), [Zi, Xi] = (0, ei.useState)(!1);
      return (0, dU.jsxs)("div", {
        className: "SettingBox CrosshairShare",
        children: [(0, dU.jsxs)("div", {
          className: "CrosshairShareRow",
          children: [(0, dU.jsxs)(PU.U, {
            className: te()("CrosshairCopy", {
              ActiveSecondaryButton: mi
            }),
            onClick: () => {
              (0, AW.j)(Wi, {
                useShareSheet: !1,
                onOutcome: ii => {
                  vi("failed" === ii), "copied" === ii && li()
                }
              })
            },
            children: [(0, dU.jsx)(DU.e, {
              name: mi ? "check" : "copy"
            }), " ", Ri(mi ? "general:copied" : "crosshairSettings:copy")]
          }), (0, dU.jsx)(XU.c, {
            className: "CrosshairPaste",
            domRef: Si,
            ariaLabel: Ri("crosshairSettings:paste"),
            placeholderText: Ri("crosshairSettings:paste"),
            onValueChange: ii => {
              const ui = (0, MW.e)(ii);
              Xi(!ui && ii.trim().length >= MW.d), ui && (Ui(ui), Si.current.value = "", Di())
            }
          })]
        }), Gi && (0, dU.jsx)("input", {
          className: "CrosshairCode",
          readOnly: !0,
          value: Wi,
          "aria-label": Ri("crosshairSettings:copy"),
          onFocus: ii => {
            ii.currentTarget.select()
          }
        }), (0, dU.jsxs)("div", {
          "aria-live": "polite",
          children: [Zi && (0, dU.jsx)("div", {
            className: "CrosshairShareNote Error",
            children: Ri("crosshairSettings:pasteInvalid")
          }), Pi && !Zi && (0, dU.jsx)("div", {
            className: "CrosshairShareNote",
            children: Ri("crosshairSettings:applied")
          })]
        })]
      })
    }
    var JW = Ui(39267);
    let wW = "sky";

    function BW() {
      const {
        t: ii
      } = (0, Ii.H)(), {
        isTouchScreen: ui,
        gameState: Ui,
        clientEscMenuOptions: Ri
      } = (0, Di.j)(["isTouchScreen", "gameState", "clientEscMenuOptions"]), Wi = (0, JW.k)(), [mi, li] = (0, ei.useState)(wW), Gi = ii => {
        wW = ii, li(ii)
      }, [vi, Si] = (0, ei.useState)(!1);
      return (0, dU.jsxs)("div", {
        className: "SettingsMenuRightInner CrosshairCategory",
        children: [(0, dU.jsx)("div", {
          className: "CrosshairPreviewSticky",
          children: (0, dU.jsx)(FW, {
            className: "CrosshairPreviewStage",
            settings: Wi,
            touch: ui,
            backdrop: mi,
            label: ii("crosshairSettings:preview"),
            children: (0, dU.jsxs)("div", {
              className: "CrosshairPreviewBar CrosshairStageControls",
              children: [(0, dU.jsx)(yW, {
                backdrop: mi,
                onChange: Gi
              }), (0, dU.jsxs)(PU.U, {
                className: "CrosshairFullScreenButton",
                onClick: () => {
                  Si(!0)
                },
                children: [(0, dU.jsx)(DU.e, {
                  name: "expand"
                }), " ", ii("crosshairSettings:fullScreen")]
              })]
            })
          })
        }), (0, dU.jsx)("div", {
          className: "SettingBox",
          children: (0, dU.jsx)(KW, {
            settings: Wi,
            touch: ui,
            backdrop: mi,
            onChange: JW.f
          })
        }), (0, dU.jsx)(bW, {
          settings: Wi,
          onChange: JW.f
        }), ui && (0, dU.jsx)(PW.c, {
          note: (0, SW.h)(ui, Ri.touchActionButtons) ? ii("crosshairSettings:touchNote") : void 0
        }), (0, dU.jsx)(OW, {
          settings: Wi,
          onChange: JW.f
        }), vi && (0, dU.jsx)(aW, {
          settings: Wi,
          touch: ui,
          backdrop: mi,
          onBackdrop: Gi,
          inGame: "inGame" === Ui,
          onChange: JW.f,
          onClose: () => {
            Si(!1)
          }
        })]
      })
    }
    var pW = Ui(13388),
      LW = Ui(8357),
      CW = Ui(39273),
      im = Ui(6901),
      um = Ui(2586),
      Um = Ui(39276),
      em = Ui(10435),
      Rm = Ui(1106);
    const Wm = (0, ei.memo)((function() {
      const {
        clientEscMenuOptions: ii
      } = (0, Di.j)(["clientEscMenuOptions"]), {
        recording: ui,
        clipping: Ui,
        hasClipBuffer: Ri
      } = (0, zR.j)("replayRecorder"), Wi = (0, zR.i)("connectedGame", (ii => ii.replay)), mi = (0, im.k)(), Gi = !1 === (0, li.o)("canRecordReplays"), Ii = !(0, Um.g)();
      (0, ei.useEffect)((() => {
        vi.gameBridge.send("setRecorderPrefs", {
          clipping: ii.enableClipping,
          clipSeconds: ii.clipDurationSeconds
        })
      }), [ii.enableClipping, ii.clipDurationSeconds]);
      const Si = mi || Wi,
        Pi = !Si && !Gi && !Ii,
        Xi = ui || Pi,
        Qi = Pi,
        zi = Qi && Ui && !ui;

      function Yi() {
        Xi && vi.gameBridge.send("toggleRecording", null)
      }
      return (0, dU.jsxs)("div", {
        className: "SettingsMenuRightInner ReplayViewerCategory",
        children: [(0, dU.jsxs)("div", {
          className: "SettingBox",
          children: [(0, dU.jsx)("div", {
            className: "ReplayViewerCategoryRecordingRow",
            children: ui ? (0, dU.jsxs)(dU.Fragment, {
              children: [(0, dU.jsxs)(PU.N, {
                className: "ReplayViewerCategoryButton",
                onClick: Yi,
                disabled: !Xi,
                children: [(0, dU.jsx)("span", {
                  children: "Stop Recording"
                }), (0, dU.jsx)(um.c, {
                  noaAction: "recordGame"
                })]
              }), (0, dU.jsx)(CW.b, {
                className: "ReplayViewerCategoryRecordingIndicator"
              })]
            }) : (0, dU.jsxs)(PU.e, {
              className: "ReplayViewerCategoryButton",
              onClick: Yi,
              disabled: !Xi,
              children: [(0, dU.jsx)("span", {
                children: "Start Recording"
              }), (0, dU.jsx)(um.c, {
                noaAction: "recordGame"
              })]
            })
          }), Ii && (0, dU.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: em.c.appCantSave.text
          }), Gi && !Ii && (0, dU.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Recording is turned off in this game."
          }), Si && !ui && !Ii && (0, dU.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Close Replay Mode to start recording."
          })]
        }), (0, dU.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, dU.jsx)(QU.d, {
            label: "Enable clipping",
            checked: ii.enableClipping,
            disabled: !Qi,
            onClick: function(ii) {
              Qi && Di.c.setClientEscMenuOptions({
                enableClipping: ii
              })
            },
            className: te()({
              SettingBoxDisabled: !Qi
            })
          }), (0, dU.jsx)(QU.h, {
            name: "Clip duration (seconds)",
            min: Rm.n,
            max: Rm.j,
            step: Rm.d,
            initValue: ii.clipDurationSeconds,
            onChange: function(ii) {
              Di.c.setClientEscMenuOptions({
                clipDurationSeconds: ii
              })
            },
            circleInfoText: "Longer clip durations use more memory and may affect performance.",
            disabled: !Qi || !ii.enableClipping
          })]
        }), (0, dU.jsxs)("div", {
          className: "SettingBox",
          children: [(0, dU.jsxs)(PU.e, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              zi && vi.gameBridge.send("saveClip", null)
            },
            disabled: !zi,
            children: [(0, dU.jsx)("span", {
              children: "Record clip"
            }), (0, dU.jsx)(um.c, {
              noaAction: "recordClip"
            })]
          }), ii.enableClipping && !Ri && Qi && !ui && (0, dU.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clip buffer is filling \u2014 play for a moment, then save."
          }), ui && (0, dU.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clipping pauses while a full recording is active."
          })]
        }), (0, dU.jsxs)("div", {
          className: "SettingBox",
          children: [(0, dU.jsxs)(PU.e, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              (0, im.i)(!0), Zi.h.close()
            },
            disabled: mi,
            children: [(0, dU.jsx)("span", {
              children: "Open Replay Mode"
            }), (0, dU.jsx)(um.c, {
              noaAction: "replayViewerOpen"
            })]
          }), mi && (0, dU.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Replay Mode is already open."
          })]
        }), (0, dU.jsxs)("div", {
          className: "SettingBox",
          children: [(0, dU.jsx)("div", {
            className: "ReplayViewerCategoryTutorialTitle",
            children: "How to use Replay Mode"
          }), (0, dU.jsx)("iframe", {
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
    var mm = Ui(5328);
    const lm = {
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
    let Gm = lm,
      Im = null,
      Sm = 0;

    function Pm() {
      var ii;
      const ui = Gu.userContextManager.peekCurrentUserContextOwner();
      return null === ui ? null : null !== (ii = ui.signedInAccountId()) && void 0 !== ii ? ii : "guest"
    }

    function Dm(ii, ui) {
      return ii.kind === ui.kind && ii.categories.bug === ui.categories.bug && ii.categories.feedback === ui.categories.feedback && ii.severities.bug === ui.severities.bug && ii.severities.feedback === ui.severities.feedback && ii.text === ui.text && ii.game === ui.game
    }

    function Zm() {
      const ii = Pm();
      return null !== ii && null !== Im && ii !== Im && Qm(), {
        opened: Gm,
        owner: null !== ii && void 0 !== ii ? ii : Im,
        confirmedSends: Sm
      }
    }

    function Xm(ii, ui) {
      Gm = function(ii) {
        let {
          categories: ui,
          text: Ui,
          game: ei
        } = ii;
        return null === ui.bug && null === ui.feedback && "" === Ui && "" === ei
      }(ii) ? lm : ii, Im = null !== ui && void 0 !== ui ? ui : Pm()
    }

    function Qm() {
      Gm = lm, Im = null
    }
    const zm = {
        bug: "feedback:kindBug",
        feedback: "feedback:kindFeedback"
      },
      Ym = {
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
      dm = {
        idea: "feedback:feedbackIdea",
        balance: "feedback:feedbackBalance",
        like: "feedback:feedbackLike",
        dislike: "feedback:feedbackDislike",
        other: "feedback:other"
      },
      sm = {
        bug: "feedback:howBad",
        feedback: "feedback:howImportant"
      },
      Om = {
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
      tm = {
        bug: "feedback:describeBug",
        feedback: "feedback:describeFeedback"
      },
      Tm = {
        bug: "feedback:sent",
        feedback: "feedback:sentFeedback"
      },
      qm = 1048576;

    function hm(ii) {
      return ii.contentTypes.some((ii => ii.startsWith("video/")))
    }

    function gm(ii) {
      return {
        min: String(ii.minTextLength),
        max: String(ii.maxFiles),
        size: String(Math.floor(ii.maxFileBytes / qm))
      }
    }
    const rm = {
      textTooShort: "feedback:tooShort",
      textTooLong: "feedback:invalid",
      badCategory: "feedback:invalid",
      badSeverity: "feedback:invalid",
      tooManyAttachments: "feedback:tooManyFiles",
      attachmentTooLarge: "feedback:fileTooBig",
      attachmentTypeNotAllowed: "feedback:fileTypeClips",
      invalid: "feedback:invalid"
    };

    function km(ii, ui) {
      return "attachmentTypeNotAllowed" !== ii || hm(ui) ? rm[ii] : "feedback:fileTypeImages"
    }
    var jm = Ui(6413);
    const nm = {
      png: "image/png",
      jpg: "image/jpeg",
      jpeg: "image/jpeg",
      webp: "image/webp",
      mp4: "video/mp4",
      webm: "video/webm"
    };

    function Vm(ii) {
      var ui;
      const Ui = null === (ui = /\.([a-z0-9]+)$/i.exec(ii.name)) || void 0 === ui ? void 0 : ui[1].toLowerCase(),
        ei = "" === ii.type && void 0 !== Ui ? nm[Ui] : void 0;
      return void 0 === ei ? ii : new File([ii], ii.name, {
        type: ei,
        lastModified: ii.lastModified
      })
    }

    function Hm(ii, ui) {
      return ii.contentTypes.some((ii => ii === ui))
    }

    function Em(ii) {
      let {
        files: ui,
        onChange: Ui,
        limits: Ri,
        disabled: Wi
      } = ii;
      const {
        t: mi
      } = (0, Ii.H)(), li = (0, ei.useRef)(null), [Gi, vi] = (0, ei.useState)(null), Si = gm(Ri);
      return (0, dU.jsxs)("div", {
        className: "PlayerFeedbackAttachments",
        children: [(0, dU.jsxs)("div", {
          className: "PlayerFeedbackAttachRow",
          children: [(0, dU.jsxs)("div", {
            className: "PlayerFeedbackHint",
            children: [hm(Ri) && mi("feedback:attachHintClips", Si), !hm(Ri) && mi("feedback:attachHintImages", Si)]
          }), (0, dU.jsx)("input", {
            ref: li,
            type: "file",
            accept: Ri.contentTypes.join(","),
            multiple: !0,
            hidden: !0,
            onChange: ii => {
              var ei;
              const Wi = Array.from(null !== (ei = ii.target.files) && void 0 !== ei ? ei : []);
              ii.target.value = "";
              const mi = function(ii, ui, Ui) {
                const ei = [...ii];
                let Ri = null;
                for (const Wi of ui.map(Vm)) {
                  let ii = null;
                  Hm(Ui, Wi.type) ? 0 === Wi.size ? ii = "invalid" : Wi.size > Ui.maxFileBytes ? ii = "attachmentTooLarge" : ei.length >= Ui.maxFiles && (ii = "tooManyAttachments") : ii = "attachmentTypeNotAllowed", null === ii ? ei.push(Wi) : Ri ??= ii
                }
                return {
                  files: ei,
                  refusal: Ri
                }
              }(ui, Wi, Ri);
              vi(mi.refusal), Ui(mi.files)
            }
          }), (0, dU.jsx)(PU.e, {
            className: "PlayerFeedbackAttachButton",
            disabled: Wi || ui.length >= Ri.maxFiles,
            padMouseOnly: !0,
            onClick: () => {
              (0, jm.e)(li.current)
            },
            children: mi("feedback:attach")
          })]
        }), ui.length > 0 && (0, dU.jsx)("ul", {
          className: "PlayerFeedbackFiles",
          "data-replay-redact": !0,
          children: ui.map(((ii, ei) => {
            return (0, dU.jsxs)(qe.e, {
              level: 2,
              surface: "card",
              as: "li",
              className: "PlayerFeedbackFile",
              children: [(0, dU.jsx)("span", {
                className: "PlayerFeedbackFileName",
                children: ii.name
              }), (0, dU.jsx)("span", {
                className: "PlayerFeedbackFileSize",
                children: (Ri = ii.size, Ri >= qm ? `${(Ri/qm).toFixed(1)} MB` : `${Math.max(1,Math.round(Ri/1024))} KB`)
              }), (0, dU.jsx)("button", {
                type: "button",
                className: "PlayerFeedbackFileRemove",
                "aria-label": mi("feedback:removeFile", {
                  name: ii.name
                }),
                onClick: () => {
                  vi(null), Ui(ui.filter(((ii, ui) => ui !== ei)))
                },
                children: (0, dU.jsx)(DU.e, {
                  name: "xmark"
                })
              })]
            }, `${ei}:${ii.name}`);
            var Ri
          }))
        }), null !== Gi && (0, dU.jsx)("div", {
          className: "PlayerFeedbackFileRefusal",
          role: "alert",
          children: mi(km(Gi, Ri), Si)
        })]
      })
    }

    function fm(ii, ui, Ui) {
      return ii.attachmentsRefused && ui > 0 ? "feedback:sentWithoutAttachments" : ii.attachmentsFailed > 0 ? "feedback:sentAttachmentFailed" : Tm[Ui]
    }

    function Nm(ii) {
      let {
        onSent: ui
      } = ii;
      const {
        t: Ui
      } = (0, Ii.H)(), {
        gameState: Ri
      } = (0, Di.j)(["gameState"]), Wi = eU(), [mi] = (0, ei.useState)(Zm), {
        opened: li
      } = mi, [vi, Si] = (0, ei.useState)(li.kind), [Pi, Xi] = (0, ei.useState)(li.categories), [Qi, Yi] = (0, ei.useState)(li.severities), [di, si] = (0, ei.useState)(li.text), [Oi, ti] = (0, ei.useState)(li.game), [Ti, qi] = (0, ei.useState)([]), [gi, ri] = (0, ei.useState)(!1), [ki, ji] = (0, ei.useState)(null), [ni, Vi] = (0, ei.useState)(0), Hi = (0, ei.useRef)(!0), Ei = (0, ei.useRef)(!1), fi = (0, ei.useRef)(li);
      fi.current = {
        kind: vi,
        categories: Pi,
        severities: Qi,
        text: di,
        game: Oi
      }, (0, ei.useEffect)((() => () => {
        Hi.current = !1, Ei.current || function(ii, ui) {
          ui.confirmedSends !== Sm && Dm(ii, ui.opened) || Xm(ii, ui.owner)
        }(fi.current, mi)
      }), [mi]);
      const Ni = "bug" === vi,
        yi = Pi[vi],
        Ki = Qi[vi],
        ci = di.trim(),
        oi = ci.length >= Wi.minTextLength,
        Fi = null !== yi && oi && !gi,
        xi = "inGame" !== Ri,
        ai = !(0, Gi.isMobileApp)(),
        Ai = gm(Wi),
        Mi = async () => {
          if (null === yi || !Fi) return;
          ri(!0), ji(null);
          const ii = Oi.trim(),
            Ui = {
              kind: vi,
              category: yi,
              ...null === Ki ? {} : {
                severity: Ki
              },
              text: ci,
              files: Ti,
              ...xi && "" !== ii ? {
                game: ii
              } : {}
            },
            ei = fi.current;
          let Ri;
          Ei.current = !0, Xm(ei, mi.owner);
          try {
            Ri = await GU(Ui)
          } catch (Gi) {
            console.warn("The feedback form's report threw", Gi), Ri = {
              ok: !1,
              reason: "failed"
            }
          }
          if (!0 === Ri.ok) return Sm++, Dm(Gm, ei) && Qm(), NR.h.showMessage({
            translationKey: fm(Ri, Ti.length, vi)
          }), void ui();
          if (!Hi.current) {
            const ii = "disabled" === Ri.reason ? "feedback:disabled" : function(ii) {
              const ui = Pm();
              return Dm(Gm, ii) && (null === ui || null === Im || ui === Im)
            }(ei) ? "feedback:failedKept" : "feedback:failed";
            return void NR.h.showMessage({
              translationKey: ii
            })
          }
          const li = function(ii, ui) {
            switch (ii.reason) {
              case "rateLimited":
                return "feedback:rateLimited";
              case "disabled":
                return "feedback:disabled";
              case "refused":
                return km(ii.refusal, ui);
              default:
                return "feedback:failed"
            }
          }(Ri, Wi);
          Ei.current = !1, ri(!1), ji(li)
        }, bi = Ni ? wi.map((ii => ({
          value: ii,
          label: Ui(Ym[ii])
        }))) : Bi.map((ii => ({
          value: ii,
          label: Ui(dm[ii])
        })));
      return (0, dU.jsxs)("div", {
        className: "PlayerFeedbackForm",
        children: [(0, dU.jsx)("fieldset", {
          className: "PlayerFeedbackFieldset",
          disabled: gi,
          children: (0, dU.jsxs)("div", {
            className: "PlayerFeedbackFields",
            children: [(0, dU.jsx)("div", {
              className: "PlayerFeedbackRow",
              children: (0, dU.jsx)(mm.e, {
                className: "PlayerFeedbackKind",
                ariaLabel: Ui("feedback:title"),
                options: Ji.map((ii => ({
                  value: ii,
                  label: Ui(zm[ii])
                }))),
                value: vi,
                onChange: Si
              })
            }), (0, dU.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, dU.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: Ui("feedback:type")
              }), (0, dU.jsx)(XR.e, {
                options: bi,
                value: null !== yi && void 0 !== yi ? yi : "",
                placeholder: Ui("feedback:chooseType"),
                disabled: gi,
                revealOnOpen: !0,
                keyboard: !0,
                onChange: ii => {
                  if (Ni && "social" === ii.value) return Vi(ni + 1), void
                  function(ii) {
                    "inGame" === ii ? (Zi.h.openPage(zi.r.LOBBY_LEADERBOARD), NR.h.showMessage({
                      translationKey: "feedback:reportPlayerInGame"
                    })) : Gi.featureFlags.useSocialFeatures ? (Zi.h.openPage(zi.r.SOCIAL), NR.h.showMessage({
                      translationKey: "feedback:reportPlayerOutOfGame"
                    })) : NR.h.showMessage({
                      translationKey: "general:reportFromGame"
                    })
                  }(Ri);
                  Xi(Ni ? {
                    ...Pi,
                    bug: ii.value
                  } : {
                    ...Pi,
                    feedback: ii.value
                  })
                }
              }, `${vi}-${ni}`)]
            }), (0, dU.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, dU.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: Ui(sm[vi])
              }), (0, dU.jsx)(mm.e, {
                className: "PlayerFeedbackSeverity",
                ariaLabel: Ui(sm[vi]),
                options: Ci.map((ii => ({
                  value: ii,
                  label: Ui(Om[vi][ii])
                }))),
                value: Ki,
                onChange: ii => {
                  Yi({
                    ...Qi,
                    [vi]: ii
                  })
                }
              })]
            }), xi && (0, dU.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, dU.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: Ui("general:game")
              }), (0, dU.jsx)(XU.c, {
                className: "PlayerFeedbackGame",
                maxLength: 40,
                defaultValue: li.game,
                placeholderText: Ui("feedback:gamePlaceholder"),
                ariaLabel: Ui("feedback:gamePlaceholder"),
                onValueChange: ti
              })]
            }), (0, dU.jsx)(XU.c, {
              className: "PlayerFeedbackText",
              useTextarea: !0,
              maxLength: Wi.maxTextLength,
              defaultValue: li.text,
              placeholderText: Ui(tm[vi]),
              ariaLabel: Ui(tm[vi]),
              onValueChange: si
            }), (0, dU.jsxs)("div", {
              className: "PlayerFeedbackUnderText",
              children: [(0, dU.jsxs)("div", {
                className: "PlayerFeedbackHint",
                children: [!oi && Ui("feedback:tooShort", Ai), oi && null === yi && Ui("feedback:chooseTypeToSend")]
              }), (0, dU.jsx)("div", {
                className: "PlayerFeedbackCount",
                children: `${di.length} / ${Wi.maxTextLength}`
              })]
            }), ai && (0, dU.jsx)(Em, {
              files: Ti,
              onChange: qi,
              limits: Wi,
              disabled: gi
            }), Ni && (0, dU.jsx)("div", {
              className: "PlayerFeedbackHint",
              children: Ui("feedback:playerReportNote")
            })]
          })
        }), null !== ki && (0, dU.jsx)("div", {
          className: "PlayerFeedbackError",
          role: "alert",
          children: Ui(ki, Ai)
        }), (0, dU.jsx)("div", {
          className: "PlayerFeedbackActions",
          children: (0, dU.jsx)(PU.e, {
            className: "PlayerFeedbackSend",
            onClick: () => {
              Mi()
            },
            disabled: !Fi,
            loading: gi,
            children: Ui("feedback:send")
          })
        })]
      })
    }

    function ym() {
      const [ii, ui] = (0, ei.useState)(0);
      return (0, ei.useEffect)((() => {
        ! function() {
          try {
            Fu = ou()
          } catch (ii) {
            Fu = null, console.warn("The player report's viewport wasn't read", ii)
          }
        }()
      }), []), (0, dU.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, dU.jsx)(Nm, {
          onSent: () => {
            ui((ii => ii + 1))
          }
        }, ii)
      })
    }
    var Km = Ui(4386),
      cm = Ui(4384);

    function om() {
      Zi.h.close()
    }

    function Fm() {
      const [ii, ui] = (0, ei.useState)([]);
      return (0, ei.useEffect)((() => {
        let ii = !1;
        return (0, Km.b)().then((Ui => {
          ii || ui(Ui)
        })).catch((ii => {
          console.warn("Failed to load the update logs", ii)
        })), () => {
          ii = !0
        }
      }), []), (0, dU.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, dU.jsx)("div", {
          className: "UpdateLogsContainer",
          children: ii.map(((ii, ui) => (0, dU.jsx)(cm.e, {
            updateLog: ii,
            index: ui,
            close: om
          }, ui)))
        })
      })
    }

    function xm() {
      return Promise.all([Ui.e(105), Ui.e(200), Ui.e(201), Ui.e(142)]).then((() => Ui(44547))).then((ii => ({
        default: ii.ShaderPackCategory
      })), (ii => (console.error("Failed to load the shader pack settings", ii), {
        default: am
      })))
    }

    function am() {
      const {
        t: ii
      } = (0, Ii.H)();
      return (0, dU.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: ii("shaderPack:tabLoadFailed")
      })
    }
    const Am = (0, ei.lazy)((() => Ui.e(352).then((() => Ui(44536))).then((ii => ({
        default: ii.BloxdInformation
      }))))),
      Mm = (0, ei.lazy)(xm);

    function bm() {
      const ii = new Date,
        ui = 6 * (ii.getMonth() + ii.getDate()) % zi.M.length;
      return [...zi.M, ...zi.M].slice(ui, ui + 6)
    }

    function Jm() {
      const {
        t: ii
      } = (0, Ii.H)(), [ui] = (0, ei.useState)(bm);
      return (0, dU.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, dU.jsxs)("div", {
          className: "SettingBox",
          children: [(0, dU.jsx)("div", {
            className: "AlternativeDomainsTitle",
            children: ii("settingsMenu:unblockedDomainsDescription")
          }), (0, dU.jsx)("div", {
            className: "AlternativeDomainsList",
            children: ui.map((ii => (0, dU.jsxs)(PU.e, {
              onClick: () => {
                window.open(`https://${ii}`)
              },
              children: [(0, dU.jsx)(DU.e, {
                name: "arrow-up-right-from-square"
              }), " ", ii]
            }, ii)))
          })]
        })
      })
    }
    const wm = (0, ei.memo)((function(ii) {
      let {
        tab: ui,
        inGame: Ui,
        minChunkAddDist: Ri,
        setApplySettingsCallback: Wi
      } = ii;
      switch (ui) {
        case "account":
          return (0, dU.jsx)(DR, {
            inGame: Ui
          });
        case "general":
          return (0, dU.jsx)(hR, {
            inGame: Ui
          });
        case "audio":
          return (0, dU.jsx)(rR, {});
        case "notifications":
          return (0, dU.jsx)(AR, {});
        case "graphics":
          return (0, dU.jsx)(IW, {
            minChunkAddDist: Ri,
            getValue: ji,
            onChange: Ei,
            setApplySettingsCallback: Wi
          });
        case "texturePack":
          return (0, dU.jsx)(LW.d, {});
        case "DD":
          return (0, dU.jsx)(ei.Suspense, {
            fallback: (0, dU.jsx)(ZU.e, {}),
            children: (0, dU.jsx)(Mm, {
              setApplySettingsCallback: Wi
            })
          });
        case "controls":
          return (0, dU.jsx)(vW.d, {});
        case "crosshair":
          return (0, dU.jsx)(BW, {});
        case "controller":
          return (0, dU.jsx)(pW.b, {});
        case "updateLog":
          return (0, dU.jsx)(Fm, {});
        case "information":
          return (0, dU.jsx)("div", {
            className: "SettingsMenuRightInner",
            children: (0, dU.jsx)("div", {
              className: "SettingBox",
              children: (0, dU.jsx)(ei.Suspense, {
                fallback: null,
                children: (0, dU.jsx)(Am, {})
              })
            })
          });
        case "alternativeDomains":
          return (0, dU.jsx)(Jm, {});
        case "replayViewer":
          return (0, dU.jsx)(Wm, {});
        case "developerTools":
          return (0, dU.jsx)("div", {
            className: "SettingsMenuRightInner",
            children: (0, dU.jsx)(sU, {
              setApplySettingsCallback: Wi
            })
          });
        case "feedback":
          return (0, dU.jsx)(ym, {})
      }
    }));

    function Bm(ii) {
      return ii ? "general" : "account"
    }
    const pm = new Map,
      Lm = [2, 2],
      Cm = (0, ei.memo)((function(ii) {
        let {
          show: ui
        } = ii;
        const {
          gameState: Ui,
          openSettingsCategory: Ri
        } = (0, Di.j)(["gameState", "openSettingsCategory"]), {
          userContext: qi
        } = (0, Wi.d)(), {
          t: gi
        } = (0, Ii.H)(), ri = IU(), ki = (0, ei.useContext)(vU.h).tabs, [ni, Vi] = (0, ei.useState)(null), Hi = (0, ei.useRef)(null), fi = (0, li.o)("minChunkAddDist"), yi = "inGame" === Ui, [ci, oi] = (0, ei.useState)({
          tab: Bm(yi),
          seq: 0
        }), Fi = (0, ei.useRef)(0), [ai, Ai] = (0, ei.useState)(null), Ji = (0, ei.useRef)(ai);
        Ji.current = ai;
        const [wi, Bi] = (0, ei.useState)(!1), Li = (0, ei.useRef)(null), Ci = (0, Qi.i)(Pi.i, (0, Pi.d)()), iu = (ii, ui, Ui) => {
          switch (ii) {
            case "replayViewer":
              return yi;
            case "developerTools":
              return (0, mi.e)(qi);
            case "texturePack":
              return Gi.featureFlags.settings.canChangeTexturePack;
            case "DD":
              return Gi.featureFlags.settings.canUseShaderPacks;
            case "notifications":
              return Gi.featureFlags.useSocialFeatures || null !== qi.dailyDrop;
            case "alternativeDomains":
              return "crazygames" !== di.siteUsed;
            case "controller":
              return Gi.featureFlags.useControllerSupport && (Ci || "controller" === ui);
            case "feedback":
              return Ui;
            default:
              return !0
          }
        }, uu = ci.tab, Uu = Object.keys(ti.b).filter((ii => iu(ii, uu, ri || wi))), eu = Uu.includes(uu) ? uu : Bm(yi), [Ru, Wu] = (0, ei.useState)(!1), mu = (0, ei.useRef)(null);
        if (Ru !== ui)
          if (Wu(ui), Fi.current++, ui) {
            var lu;
            const ii = Di.c.get("openSettingsCategory");
            Li.current = ii, Bi(ri);
            const ui = (0, Ti.l)() ? pm.get(yi) : void 0,
              Ui = mu.current,
              ei = Ui && Zi.h.stack().includes(Ui.screen) ? Ui.tab : null,
              Ri = null !== (lu = null !== ii && void 0 !== ii ? ii : ei) && void 0 !== lu ? lu : ui;
            mu.current = null, oi({
              tab: void 0 !== Ri && iu(Ri, Ri, ri) ? Ri : Bm(yi),
              seq: ci.seq + 1
            }), Ai(null)
          } else {
            const ii = Zi.h.stack().find((ii => "page" === ii.kind && ii.page === zi.r.SETTINGS));
            mu.current = ii ? {
              tab: eu,
              screen: ii
            } : null
          }(0, Qi.h)("toggleFullCoordinateOverlay", (() => {
            const ii = ji("showCoordinates") && ji("showChunkCoordinates") && ji("showFPS");
            Ei("showCoordinates", !ii), Ei("showChunkCoordinates", !ii), Ei("showFPS", !ii)
          }));
        const Gu = null !== ni && void 0 !== ni ? ni : ki;
        (0, ei.useEffect)((() => {
          if (ui && null !== Gu) return function(ii) {
            if (Ki) return () => {};
            let ui = null,
              Ui = null;
            const ei = () => {
                var ii;
                null !== Ui && (clearTimeout(Ui), Ui = null), null === (ii = ui) || void 0 === ii || ii.disconnect(), ui = null
              },
              Ri = () => {
                const ui = xi(ii);
                null !== ui && (Ki = !0, ei(), (0, Ni.reportAnalyticsClick)({
                  id: "settings.unknown_tab_seen",
                  value: bi(window.location.hostname, Mi(ui))
                }))
              };
            return Ui = setTimeout((() => {
              Ui = null, Ri(), Ki || (ui = new MutationObserver(Ri), ui.observe(ii, {
                childList: !0,
                subtree: !0
              }))
            }), 2e3), ei
          }(Gu)
        }), [ui, Gu]), (0, ei.useLayoutEffect)((() => {
          null !== Hi.current && (Hi.current.scrollTop = 0)
        }), [ci.seq]), (0, ei.useEffect)((() => {
          if ((0, Yi.C)(fi)) return;
          const [ii, ui] = (0, Si.e)(), [Ui, ei] = (0, si.b)(fi), Ri = (0, Oi.d)(fi[0], ii, Ui), Wi = (0, Oi.d)(fi[1], ui, ei);
          vi.gameBridge.send("setChunkAddDistance", {
            horizontal: Ri,
            vertical: Wi
          })
        }), [fi]);
        const Iu = (0, ei.useCallback)((ii => {
            Ai((() => ii))
          }), []),
          vu = (0, ei.useRef)(!1),
          Su = (0, ei.useRef)(null),
          Pu = (0, ei.useCallback)((async () => {
            const ii = Ji.current;
            if (null !== ii) {
              Ji.current = null, Ai(null), vu.current = !0;
              try {
                await ii()
              } finally {
                vu.current = !1;
                const ii = Su.current;
                Su.current = null, ii && (0, Xi.x)(Zi.h.stack()) === zi.r.SETTINGS && ii()
              }
            }
          }), []),
          Du = (0, ei.useCallback)((async ii => {
            pm.set(yi, ii);
            const ui = ++Fi.current;
            ii !== eu && await Pu(), ui === Fi.current && oi((ui => ({
              tab: ii,
              seq: ui.seq + 1
            })))
          }), [yi, eu, Pu]);
        return (0, ei.useEffect)((() => {
          if (null !== Ri) {
            if (Di.c.set({
                openSettingsCategory: null
              }), Li.current === Ri) return Li.current = null, void pm.set(yi, Ri);
            Du(Ri)
          }
        }), [Ri, yi, Du]), (0, ei.useEffect)((() => {
          if (!ui) return;
          const ii = Zi.h.registerHold((ii => vu.current ? (Su.current = ii, !0) : null !== Ji.current && (Su.current = ii, Pu(), !0)));
          return () => {
            ii(), Su.current = null, Pu()
          }
        }), [ui, Pu]), ui ? (0, dU.jsx)(SU.f, {
          tabs: Uu.map((ii => ({
            value: ii,
            icon: ti.b[ii].icon,
            label: gi(ti.b[ii].displayName)
          }))),
          value: eu,
          ariaLabel: gi("general:settings"),
          swipeable: !0,
          tabsRef: Vi,
          tallTabs: !0,
          onChange: ii => {
            Du(ii)
          },
          children: (0, dU.jsx)("div", {
            ref: Hi,
            className: "SettingsMenu",
            children: (0, dU.jsxs)("div", {
              className: "SettingsMenuRight",
              children: [(0, dU.jsx)(wm, {
                tab: eu,
                inGame: yi,
                minChunkAddDist: null !== fi && void 0 !== fi ? fi : Lm,
                setApplySettingsCallback: Iu
              }, eu), null !== ai && (0, dU.jsx)("div", {
                className: "SettingsMenuRightFooter",
                children: (0, dU.jsx)(PU.e, {
                  className: "SettingsMenuRightFooterButton",
                  onClick: () => {
                    Pu()
                  },
                  children: gi("general:apply")
                })
              })]
            })
          })
        }) : null
      }));
    var il = Ui(4778);

    function ul() {
      const {
        userContext: ii
      } = (0, Wi.d)();
      return (0, dU.jsxs)("div", {
        className: "CharacterCustomisationLoading",
        children: [(0, dU.jsx)("div", {
          className: "CharacterCustomisationLoadingItems"
        }), (0, dU.jsx)("div", {
          className: "CharacterCustomisationLoadingFigure",
          children: (0, dU.jsx)(il.c, {
            outfit: ii.getPlayerCosmetics()
          })
        })]
      })
    }
    var Ul = Ui(4809),
      el = Ui(3302),
      Rl = Ui(39283),
      Wl = Ui(5476);
    const ml = (0, ei.lazy)((() => (0, Ul.b)((ii => ii.loadCharacterCustomisationUI()), (ii => ii.CharacterCustomisationUI)))),
      ll = "openCustomisationTab";

    function Gl(ii) {
      var ui, Ui, Ri;
      let {
        show: mi
      } = ii;
      const {
        t: li
      } = (0, Ii.H)(), {
        userContext: Gi
      } = (0, Wi.d)(), vi = (0, Se.usePurchasesAllowed)(), Si = (0, ei.useRef)(null);
      var Pi, Di;
      Gi !== Gu.NULL_USER_CONTEXT && (null === (ui = Si.current) || void 0 === ui ? void 0 : ui.whamm) !== Gi.whamm && (Si.current = {
        whamm: Gi.whamm,
        mountKey: (null !== (Pi = null === (Di = Si.current) || void 0 === Di ? void 0 : Di.mountKey) && void 0 !== Pi ? Pi : -1) + 1
      });
      const [Zi, Xi] = (0, ei.useState)("characters"), [Yi, di] = (0, ei.useState)({
        tab: "characters",
        seq: 0
      }), si = ii => {
        di((ui => ({
          tab: ii,
          seq: ui.seq + 1
        })))
      };
      (0, Qi.h)(ll, si);
      const Oi = null !== (0, Wl.l)(),
        ti = Gi.getOwnedCosmeticPacks(),
        Ti = zi.Bc.filter((ii => "pet" === ii || "aura" === ii || "hands" === ii || "walk" === ii ? Oi || (0, el.k)(ii).some((ui => ui !== `${ii}_none` && (0, el.z)(ii, ui, ti))) : "cape" !== ii && "nameColour" !== ii || ((0, KU.d)(Gi.getPlayerRanks()) || vi || "cape" === ii && (0, el.k)(ii).some((ui => !(0, el.q)(ii, ui) && (0, el.z)(ii, ui, ti)))))).join(),
        qi = (0, ei.useMemo)((() => Ti.split(",")), [Ti]);
      return mi ? (0, dU.jsx)(SU.f, {
        tabs: qi.map((ii => ({
          value: ii,
          icon: zi.W[ii],
          label: li(zi.Z[ii])
        }))),
        value: Zi,
        ariaLabel: li("general:customize"),
        reselectable: !0,
        onChange: si,
        children: (0, dU.jsx)("div", {
          className: "Menu CharCustomisation",
          children: (0, dU.jsx)("div", {
            className: "CharCustomisationMain",
            children: (0, dU.jsx)(ei.Suspense, {
              fallback: (0, dU.jsx)(ul, {}),
              children: (0, dU.jsx)(ml, {
                sections: qi,
                jump: Yi,
                onSectionShown: Xi
              }, null !== (Ui = null === (Ri = Si.current) || void 0 === Ri ? void 0 : Ri.mountKey) && void 0 !== Ui ? Ui : 0)
            })
          })
        })
      }) : null
    }
    var Il = Ui(39285),
      vl = Ui(7291),
      Sl = Ui(6717),
      Pl = Ui(6790),
      Dl = Ui(13250),
      Zl = Ui(39294),
      Xl = Ui(39311),
      Ql = Ui(9974),
      zl = Ui(2778),
      Yl = Ui(8251);

    function dl(ii) {
      let {
        item: ui,
        size: Ui
      } = ii;
      const {
        image: ei,
        schematicId: Ri,
        imageColour: Wi
      } = ui;
      if (Ri) return (0, dU.jsx)("div", {
        className: "ShopSchematic",
        style: Ui && {
          width: `${Ui.width}rem`,
          height: `${Ui.height}rem`
        },
        children: (0, dU.jsx)(Yl.b, {
          game: {
            schematicId: Ri
          }
        })
      });
      if ((0, Ql.i)(ei)) {
        const ii = Ui && `${Ui.height}rem`;
        return (0, dU.jsx)("img", {
          src: Ke.n[ei],
          style: Ui && {
            width: ii,
            height: ii
          },
          alt: ei,
          draggable: !1
        })
      }
      var mi, li, Gi;
      if ((0, zl.e)(ei)) return Ui ? (0, dU.jsx)("div", {
        className: "ShopBlock",
        style: {
          minWidth: `${Ui.width}rem`,
          height: "0",
          minHeight: `${Ui.height}rem`
        },
        children: (0, dU.jsx)(zl.c, {
          itemName: ei,
          amount: null !== (mi = ui.amount) && void 0 !== mi ? mi : 0,
          amountFontSize: Ui.height / 4 + "rem",
          enchantmentTier: null === (li = ui.enchant) || void 0 === li ? void 0 : li.tier
        })
      }) : (0, dU.jsx)(zl.c, {
        itemName: ei,
        amount: 0,
        enchantmentTier: null === (Gi = ui.enchant) || void 0 === Gi ? void 0 : Gi.tier
      });
      const Ii = ei.slice(-4);
      return ".jpg" === Ii || ".png" === Ii ? (0, dU.jsx)(sl, {
        image: ei,
        width: null === Ui || void 0 === Ui ? void 0 : Ui.width
      }) : (0, dU.jsx)(DU.e, {
        name: ei,
        className: "SelectedItemImage",
        style: {
          color: Wi
        }
      })
    }

    function sl(ii) {
      let {
        image: ui,
        width: Ui
      } = ii;
      const {
        gameNameWithVariation: ei
      } = (0, zR.j)("connectedGame"), Ri = ui.endsWith(".jpg");
      return (0, dU.jsx)("img", {
        className: te()({
          ShopPixelImage: !Ri
        }),
        style: void 0 === Ui ? void 0 : {
          width: `${Ri?1.6*Ui:Ui}rem`,
          height: "auto",
          fontSize: "1.25rem"
        },
        src: `/textures/games/${(0,yU.Lb)(ei)}/${ui}`,
        alt: ui,
        draggable: !1
      })
    }
    var Ol = Ui(2873),
      tl = Ui(39127),
      Tl = Ui(2579),
      ql = Ui(39317),
      hl = Ui(1537),
      gl = Ui(2280),
      rl = Ui(13367),
      kl = Ui(4555),
      jl = Ui(4558),
      nl = Ui(39322);
    const Vl = [{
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

    function Hl(ii) {
      for (const {
          threshold: ui,
          suffix: Ui
        }
        of Vl)
        if (ii >= ui) {
          const ei = ii / ui;
          return ei >= 100 ? `${Math.floor(ei)}${Ui}` : ei >= 10 ? `${ei.toFixed(1).replace(/\.0$/,"")}${Ui}` : `${ei.toFixed(2).replace(/\.?0+$/,"")}${Ui}`
        } return String(ii)
    }
    const El = {
        normal: "0.8em",
        big: "1em"
      },
      fl = (0, ei.memo)((function(ii) {
        let {
          item: ui,
          amount: Ui = 0,
          size: ei = "normal",
          tier: Ri = null
        } = ii;
        return (0, dU.jsx)("div", {
          className: te()("SmpSlot", `SmpSlot-${ei}`),
          children: ui && (0, dU.jsx)(zl.c, {
            itemName: ui,
            amount: Ui > 1 ? Ui : 0,
            amountFontSize: El[ei],
            enchantmentTier: Ri
          })
        })
      }));

    function Nl(ii) {
      let {
        enchant: ui
      } = ii;
      const Ui = ui ? (0, Zl.m)(ui.enchantments) : [];
      return 0 === Ui.length ? null : (0, dU.jsx)("small", {
        className: "SmpEnchantments",
        children: Ui.map((ii => {
          let [Ui, ei] = ii;
          return (0, dU.jsxs)("span", {
            children: [(0, dU.jsx)(Tl.b, {
              text: [{
                icon: (0, Zl.g)(Ui, null === ui || void 0 === ui ? void 0 : ui.enchantmentData)
              }]
            }), (0, Zl.j)(Ui, ei)]
          }, Ui)
        }))
      })
    }

    function yl(ii) {
      let {
        amount: ui,
        exact: Ui = !1,
        className: ei
      } = ii;
      return (0, dU.jsxs)("span", {
        className: te()("SmpGold", ei),
        children: [(0, dU.jsx)("span", {
          className: "SmpCoin",
          children: (0, dU.jsx)(zl.c, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), Ui ? ui.toLocaleString("en-US") : Hl(ui)]
      })
    }

    function Kl(ii) {
      let {
        className: ui,
        children: Ui
      } = ii;
      return (0, dU.jsx)(qe.e, {
        level: 3,
        size: "medium",
        surface: "raised",
        className: ui,
        children: Ui
      })
    }

    function cl(ii) {
      let {
        className: ui,
        children: Ui,
        ...ei
      } = ii;
      return (0, dU.jsx)(qe.e, {
        ...ei,
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: ui,
        children: Ui
      })
    }

    function ol(ii) {
      let {
        count: ui = 5,
        grid: Ui = !1
      } = ii;
      return (0, dU.jsx)("div", {
        className: Ui ? "SmpCardGrid" : "SmpList",
        "aria-hidden": "true",
        children: Array.from({
          length: ui
        }, ((ii, ui) => (0, dU.jsxs)(Kl, {
          className: te()(Ui ? "SmpListingCard" : "SmpRow", "SmpSkeleton"),
          children: [(0, dU.jsx)("div", {
            className: te()("SmpSlot", Ui ? "SmpSlot-big" : "SmpSlot-normal")
          }), (0, dU.jsxs)("div", {
            className: "SmpRowText",
            children: [(0, dU.jsx)("b", {}), (0, dU.jsx)("small", {})]
          }), (0, dU.jsx)("div", {
            className: "SmpSkeletonButton"
          })]
        }, ui)))
      })
    }

    function Fl(ii) {
      let {
        title: ui,
        children: Ui
      } = ii;
      return (0, dU.jsxs)(qe.e, {
        level: 2,
        surface: "raised",
        className: "SmpEmpty",
        children: [(0, dU.jsx)("b", {
          children: ui
        }), Ui && (0, dU.jsx)("small", {
          children: Ui
        })]
      })
    }

    function xl(ii) {
      let {
        entry: ui
      } = ii;
      return (0, dU.jsx)(Fl, {
        title: (0, dU.jsx)(Tl.b, {
          text: ui.item.customTitle
        }),
        children: (0, dU.jsx)(Tl.b, {
          text: ui.item.description
        })
      })
    }

    function al(ii) {
      return 0 === ii.options.length ? null : (0, dU.jsx)(mm.e, {
        ...ii,
        className: te()("SmpChoice", ii.className),
        reselectable: !0
      })
    }

    function Al() {
      return (0, dU.jsx)("span", {
        className: "SmpLoader",
        children: (0, dU.jsx)(ZU.e, {})
      })
    }

    function Ml(ii) {
      let {
        value: ui,
        onChange: Ui,
        min: Ri = 1,
        max: Wi,
        step: mi = 1,
        label: li
      } = ii;
      const Gi = (0, ei.useRef)(null),
        Ii = (0, ei.useRef)(ui);
      Ii.current = ui;
      const [vi, Si] = (0, ei.useState)(null), Pi = ii => Math.max(Ri, Math.min(Wi, Math.floor(ii))), Di = ii => {
        const ui = Ii.current,
          ei = "function" === typeof mi ? mi(ui, ii) : mi,
          Ri = Pi(ui + ei * ii);
        Ii.current = Ri, Ui(Ri)
      };
      (0, ei.useEffect)((() => {
        if (null === vi) return;
        let ii;
        const ui = () => {
            Si(null)
          },
          Ui = setTimeout((() => {
            ii = setInterval((() => {
              Di(vi);
              const ii = Ii.current;
              (vi > 0 ? ii >= Wi : ii <= Ri) && ui()
            }), 70)
          }), 380);
        return window.addEventListener("pointerup", ui), window.addEventListener("pointercancel", ui), window.addEventListener("blur", ui), () => {
          clearTimeout(Ui), clearInterval(ii), window.removeEventListener("pointerup", ui), window.removeEventListener("pointercancel", ui), window.removeEventListener("blur", ui)
        }
      }), [vi]), (0, ei.useEffect)((() => {
        const ii = Gi.current;
        ii && document.activeElement !== ii && ii.value !== String(ui) && (ii.value = String(ui))
      }), [ui]), (0, ei.useEffect)((() => {
        const ii = Gi.current;
        if (!ii) return;
        const ui = () => {
          ii.value = String(Ii.current)
        };
        return ii.addEventListener("blur", ui), () => {
          ii.removeEventListener("blur", ui)
        }
      }), []);
      const Zi = ii => (0, dU.jsx)("button", {
        type: "button",
        className: "SmpStepButton",
        "aria-label": `${ii>0?"More":"Less"} ${li}`,
        disabled: ii > 0 ? ui >= Wi : ui <= Ri,
        onPointerDown: ui => {
          0 === ui.button && (Di(ii), Si(ii))
        },
        onKeyDown: ui => {
          "Enter" !== ui.key && " " !== ui.key || Di(ii)
        },
        onContextMenu: ii => {
          ii.preventDefault()
        },
        children: ii > 0 ? "+" : "\u2212"
      });
      return (0, dU.jsxs)("div", {
        className: "SmpStepper",
        children: [Zi(-1), (0, dU.jsx)(XU.c, {
          className: "SmpStepperInput",
          domRef: Gi,
          defaultValue: String(ui),
          ariaLabel: li,
          type: "text",
          blurOnEnter: !0,
          onValueChange: ii => {
            const ui = ii.replace(/[^\d]/g, "");
            Gi.current && ui !== ii && (Gi.current.value = ui), "" !== ui && Ui(Pi(Number(ui)))
          }
        }), Zi(1)]
      })
    }

    function bl(ii) {
      return Math.max(1, 10 ** Math.max(0, Math.floor(Math.log10(Math.max(1, ii))) - 1))
    }
    var Jl = Ui(39328),
      wl = Ui(780);
    const Bl = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"];
    wl.A, yU.Cc.length;
    new Map;
    var pl = Ui(6599);

    function Ll(ii, ui) {
      var Ui;
      return ui && (null === (Ui = ii[ui]) || void 0 === Ui ? void 0 : Ui.smp) || null
    }

    function Cl(ii, ui) {
      const Ui = [];
      for (const Ri of (0, nl.o)(ii)) {
        var ei;
        const Wi = ii[Ri];
        (null === (ei = Wi.smp) || void 0 === ei ? void 0 : ei.kind) === ui && Ui.push({
          key: Ri,
          item: Wi,
          meta: Wi.smp
        })
      }
      return Ui
    }

    function iG(ii, ui) {
      var Ui;
      return null !== (Ui = Cl(ii, ui)[0]) && void 0 !== Ui ? Ui : null
    }
    const uG = "50% 0% 50% 0%",
      UG = [{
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

    function eG(ii) {
      const ui = ii - (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now());
      for (const {
          divisor: Ui,
          suffix: ei
        }
        of UG)
        if (ui >= Ui) return `${Math.floor(ui/Ui)}${ei}`;
      return "<1s"
    }

    function RG(ii) {
      const ui = ii.map(Dl.e),
        Ui = [];
      return ui.forEach(((ii, ei) => {
        const Ri = function(ii) {
            const ui = ii.match(/\d+/);
            return ui ? Number(ui[0]) : 0
          }(ii),
          Wi = ei === ui.length - 1;
        (Wi || 1 === Ri || 10 === Ri || 100 === Ri) && Ui.push({
          label: ii,
          quantity: Ri,
          isAll: Wi
        })
      })), Ui
    }
    let WG = null;

    function mG(ii, ui) {
      const Ui = ui.trim().toLowerCase();
      if (!Ui) return [];
      const ei = ii => {
          if (ii === Ui) return 0;
          if (ii.startsWith(Ui)) return 1;
          const ui = ii.indexOf(Ui);
          return -1 === ui ? -1 : 2 + ui
        },
        Ri = [];
      for (const li of ii) {
        const ii = [ei(li.lowerLabel), ei(li.lowerName)].filter((ii => -1 !== ii));
        ii.length && Ri.push({
          item: li,
          rank: Math.min(...ii)
        })
      }
      if (Ri.length > 0) return Ri.sort(((ii, ui) => ii.rank - ui.rank)).map((ii => ii.item));
      const Wi = [...Ui],
        mi = ii => {
          let ui = 0;
          for (const Ui of Wi) {
            if (ui = ii.indexOf(Ui, ui), -1 === ui) return !1;
            ui++
          }
          return !0
        };
      return ii.filter((ii => mi(ii.lowerLabel) || mi(ii.lowerName)))
    }

    function lG(ii, ui) {
      var Ui;
      return null !== (Ui = null === ii || void 0 === ii ? void 0 : ii[ui]) && void 0 !== Ui ? Ui : ui
    }

    function GG(ii, ui) {
      const Ui = ii.userInput;
      return void 0 !== ui && "dropdown" === (null === Ui || void 0 === Ui ? void 0 : Ui.type) && Ui.dropdownOptions.map(Dl.e).includes(ui) ? ui : function(ii) {
        const ui = ii.userInput;
        if ("dropdown" !== (null === ui || void 0 === ui ? void 0 : ui.type) || 0 === ui.dropdownOptions.length) return null;
        const Ui = ui.dropdownOptions.map(Dl.e);
        return ui.initialValue && Ui.includes(ui.initialValue) ? ui.initialValue : Ui[Ui.length - 1]
      }(ii)
    }

    function IG(ii) {
      return void 0 === ii ? "" : JSON.stringify(ii)
    }
    const vG = (0, ei.createContext)(null);

    function SG() {
      return (0, ei.useContext)(vG)
    }
    var PG = Ui(5844);
    const DG = (0, ei.memo)((function(ii) {
        let {
          name: ui,
          label: Ui,
          onPick: ei
        } = ii;
        return (0, dU.jsxs)(cl, {
          className: "SmpCatalogueTile",
          title: Ui,
          onClick: () => {
            ei(ui)
          },
          children: [(0, dU.jsx)(fl, {
            item: ui,
            size: "big"
          }), (0, dU.jsx)("span", {
            children: Ui
          })]
        })
      })),
      ZG = (0, ei.memo)((function(ii) {
        let {
          items: ui,
          query: Ui,
          onPick: Ri
        } = ii;
        const {
          t: Wi
        } = (0, Ii.H)(), [mi, li] = (0, ei.useState)(new Set), Gi = (0, ei.useMemo)((() => function(ii) {
          const ui = new Map;
          for (const Ui of ii) {
            let ii = ui.get(Ui.category);
            ii || (ii = [], ui.set(Ui.category, ii)), ii.push(Ui)
          }
          return [...Bl, "other"].filter((ii => ui.has(ii))).map((ii => ({
            category: ii,
            items: ui.get(ii)
          })))
        }(ui)), [ui]), vi = (0, ei.useMemo)((() => mG(ui, Ui).slice(0, 60)), [ui, Ui]);
        return Ui.trim() ? 0 === vi.length ? (0, dU.jsx)(Fl, {
          title: Wi("smpShop:noItemsFound", {
            query: Ui.trim()
          }),
          children: Wi("smpShop:tryShorterName")
        }) : (0, dU.jsx)(PG.b, {
          lazyLoadedClassName: "SmpCatalogueGrid",
          observerRoot: "SmpBody",
          rootMargin: uG,
          observerUpdateDeps: [Ui],
          children: vi.map((ii => (0, dU.jsx)(DG, {
            name: ii.name,
            label: ii.label,
            onPick: Ri
          }, ii.name)))
        }) : (0, dU.jsx)(dU.Fragment, {
          children: Gi.map((ii => {
            let {
              category: ui,
              items: Ui
            } = ii;
            const ei = mi.has(ui) || Ui.length <= 48,
              Gi = ei ? Ui : Ui.slice(0, 48);
            return (0, dU.jsxs)("section", {
              className: "SmpCatalogueSection",
              children: [(0, dU.jsxs)("h4", {
                children: [Wi("other" === ui ? "smpShop:otherItems" : `creativeInventory:${ui}`), !ei && (0, dU.jsx)("button", {
                  type: "button",
                  className: "SmpLink",
                  onClick: () => {
                    li(new Set([...mi, ui]))
                  },
                  children: Wi("smpShop:showAll", {
                    count: Ui.length
                  })
                })]
              }), (0, dU.jsx)(PG.b, {
                lazyLoadedClassName: "SmpCatalogueGrid",
                observerRoot: "SmpBody",
                rootMargin: uG,
                observerUpdateDeps: [ei],
                children: Gi.map((ii => (0, dU.jsx)(DG, {
                  name: ii.name,
                  label: ii.label,
                  onPick: Ri
                }, ii.name)))
              })]
            }, ui)
          }))
        })
      }));

    function XG(ii, ui) {
      const {
        searched: Ui,
        shown: Ri,
        searchFor: Wi,
        loading: mi
      } = function(ii, ui) {
        var Ui;
        const Ri = SG(),
          [Wi, mi] = (0, ei.useState)(void 0),
          li = (0, ei.useRef)(void 0),
          Gi = (0, ei.useRef)(0),
          Ii = (0, ei.useRef)(void 0),
          vi = null !== (Ui = null === ii || void 0 === ii ? void 0 : ii.meta.item) && void 0 !== Ui ? Ui : null,
          Si = !!ii && Ri.isPending(ii.key);
        (0, ei.useEffect)((() => {
          if (!ii || Si || !ui || void 0 === Wi || Wi === vi) return;
          const Ui = Wi === li.current && Ri.gaveUpAt(ii.key) > Gi.current && Ii.current !== Wi;
          (Wi !== li.current || Ui) && Ri.act(ii.key, null !== Wi && void 0 !== Wi ? Wi : "*", Ui) && (Ui && (Ii.current = Wi), li.current = Wi, Gi.current = Date.now())
        }), [ii, Si, ui, Wi, vi, Ri]);
        const Pi = (0, ei.useCallback)((ii => {
            li.current = void 0, Ii.current = void 0, mi(ii)
          }), []),
          Di = void 0 !== Wi && Wi !== vi && (Si || li.current !== Wi);
        return {
          searched: vi,
          shown: Di ? Wi : vi,
          searchFor: Pi,
          loading: Di || Si || null !== vi && !ui
        }
      }(ii, ui), li = (0, ei.useMemo)((() => function() {
        var ii;
        let ui = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          Ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          ei = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const Ri = `${(0,pl.h)()}\x1f${ui.join("\x1e")}\x1f${Ui.join("\x1e")}\x1f${JSON.stringify(ei)}`;
        if ((null === (ii = WG) || void 0 === ii ? void 0 : ii.key) === Ri) return WG.items;
        const Wi = new Set(Ui),
          mi = new Set,
          li = [],
          Gi = (ii, ui) => {
            var Ui;
            if (!ii || mi.has(ii) || Wi.has(ii)) return;
            mi.add(ii);
            const Ri = null !== (Ui = ei[ii]) && void 0 !== Ui ? Ui : ii;
            li.push({
              name: ii,
              label: Ri,
              lowerLabel: Ri.toLowerCase(),
              lowerName: ii.toLowerCase(),
              category: ui
            })
          };
        for (const vi of (0, Jl.creativeItemIds)()) {
          var Ii;
          (0, Jl.itemIsDisabled)(vi, !0, !0, !1) || (0, Jl.showOnlyInCreativeSearch)(vi) || Gi((0, pl.d)(vi), null !== (Ii = (0, Jl.creativeCategoryOf)(vi)) && void 0 !== Ii ? Ii : "other")
        }
        for (const vi of ui) Gi(vi, "other");
        return WG = {
          key: Ri,
          items: li
        }, li
      }(null === ii || void 0 === ii ? void 0 : ii.meta.extra, null === ii || void 0 === ii ? void 0 : ii.meta.excluded, null === ii || void 0 === ii ? void 0 : ii.meta.names)), [null === ii || void 0 === ii ? void 0 : ii.meta.extra, null === ii || void 0 === ii ? void 0 : ii.meta.excluded, null === ii || void 0 === ii ? void 0 : ii.meta.names]), [Gi, Ii] = (0, ei.useState)(""), [vi, Si] = (0, ei.useState)(0), [Pi, Di] = (0, ei.useState)("recent"), Zi = (0, ei.useCallback)((ii => {
        Ii(""), Si((ii => ii + 1)), Wi(ii)
      }), [Wi]), Xi = "browse" === Pi || "" !== Gi.trim();
      return {
        searched: Ui,
        shown: Ri,
        searchFor: Wi,
        loading: mi,
        catalogue: li,
        names: null === ii || void 0 === ii ? void 0 : ii.meta.names,
        query: Gi,
        setQuery: Ii,
        searchBoxKey: vi,
        pickItem: Zi,
        setView: Di,
        browsing: Xi
      }
    }

    function QG(ii) {
      let {
        browser: ui,
        children: Ui
      } = ii;
      const {
        t: ei
      } = (0, Ii.H)(), Ri = SG();
      return (0, dU.jsxs)("div", {
        className: "SmpTopBar",
        children: [(0, dU.jsx)("div", {
          className: "SmpSearch",
          children: (0, dU.jsx)(XU.c, {
            className: "SmpSearchInput",
            placeholderText: ei("smpShop:searchPlaceholder"),
            defaultValue: ui.query,
            onValueChange: ii => {
              ui.setQuery(ii), ui.searched && ii.trim() && ui.searchFor(null)
            },
            blurOnEnter: !0,
            onEnter: () => {
              const ii = mG(ui.catalogue, ui.query)[0];
              ii ? ui.pickItem(ii.name) : ui.query.trim() && Ri.notify(ei("smpShop:noItemsFound", {
                query: ui.query.trim()
              }))
            }
          }, ui.searchBoxKey)
        }), Ui]
      })
    }

    function zG(ii) {
      let {
        browser: ui,
        recentLabel: Ui,
        children: ei
      } = ii;
      const {
        t: Ri
      } = (0, Ii.H)();
      return (0, dU.jsxs)("div", {
        className: "SmpViewBar",
        children: [(0, dU.jsx)(al, {
          options: [{
            value: "recent",
            label: Ui
          }, {
            value: "browse",
            label: Ri("smpShop:browseItems")
          }],
          value: ui.browsing ? "browse" : "recent",
          onChange: ui.setView,
          ariaLabel: Ri("smpShop:show")
        }), !ui.browsing && ei]
      })
    }

    function YG(ii) {
      let {
        item: ui,
        names: Ui,
        summary: ei,
        onBack: Ri,
        children: Wi
      } = ii;
      const {
        t: mi
      } = (0, Ii.H)();
      return (0, dU.jsxs)("div", {
        className: "SmpItemHeader",
        children: [(0, dU.jsx)(PU.b, {
          className: "SmpBackButton",
          onClick: Ri,
          children: mi("general:back")
        }), (0, dU.jsx)(fl, {
          item: ui,
          size: "big"
        }), (0, dU.jsxs)("div", {
          className: "SmpItemHeaderText",
          children: [(0, dU.jsx)("b", {
            children: lG(Ui, ui)
          }), ei && (0, dU.jsx)("small", {
            children: ei
          })]
        }), Wi]
      })
    }

    function dG(ii) {
      let {
        browser: ui,
        className: Ui,
        action: ei,
        above: Ri,
        list: Wi,
        summary: mi,
        recentLabel: li,
        listControls: Gi,
        onBack: Ii
      } = ii;
      return (0, dU.jsxs)("div", {
        className: te()("SmpScreen", Ui),
        children: [(0, dU.jsx)(QG, {
          browser: ui,
          children: ei
        }), ui.shown && (0, dU.jsx)(YG, {
          item: ui.shown,
          names: ui.names,
          summary: !ui.loading && mi,
          onBack: () => {
            null === Ii || void 0 === Ii || Ii(), ui.searchFor(null)
          },
          children: Gi
        }), Ri, ui.shown ? Wi : (0, dU.jsxs)(dU.Fragment, {
          children: [(0, dU.jsx)(zG, {
            browser: ui,
            recentLabel: li,
            children: Gi
          }), ui.browsing ? (0, dU.jsx)(ZG, {
            items: ui.catalogue,
            query: ui.query,
            onPick: ui.pickItem
          }) : Wi]
        })]
      })
    }

    function sG(ii, ui) {
      const Ui = ii.map((ii => {
        let {
          meta: ui
        } = ii;
        return ui.pricePerItem
      }));
      return "min" === ui ? Math.min(...Ui) : Math.max(...Ui)
    }
    var OG = Ui(10562);
    const tG = (0, ei.memo)((function(ii) {
      var ui, Ui, ei;
      const {
        t: Ri
      } = (0, Ii.H)(), Wi = null === ii.seller, mi = ii.quantity * ii.pricePerItem;
      return (0, dU.jsxs)(Kl, {
        className: ii.grid ? "SmpListingCard" : "SmpRow SmpListingRow",
        children: [(0, dU.jsx)(fl, {
          item: ii.item,
          amount: ii.quantity,
          size: ii.grid ? "big" : "normal",
          tier: null !== (ui = null === (Ui = ii.enchant) || void 0 === Ui ? void 0 : Ui.tier) && void 0 !== ui ? ui : null
        }), (0, dU.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, dU.jsx)("b", {
            children: (0, dU.jsx)(Tl.b, {
              text: null !== (ei = ii.title) && void 0 !== ei ? ei : `${ii.quantity}x ${ii.item}`
            })
          }), (0, dU.jsx)(Nl, {
            enchant: ii.enchant
          }), (0, dU.jsxs)("small", {
            className: "SmpListingFacts",
            children: [(0, dU.jsx)("span", {
              children: Wi ? Ri("smpShop:you") : (0, dU.jsx)(Tl.b, {
                text: [{
                  entityName: ii.seller
                }]
              })
            }), (0, dU.jsx)("span", {
              children: Ri("smpShop:timeLeft", {
                time: eG(ii.expiresAt)
              })
            })]
          })]
        }), (0, dU.jsxs)("div", {
          className: "SmpRowPrice",
          children: [(0, dU.jsx)(yl, {
            amount: ii.pricePerItem
          }), (0, dU.jsx)("small", {
            children: Ri("smpShop:each")
          })]
        }), (0, dU.jsx)(PU.e, {
          className: "SmpBuyButton",
          disabled: Wi || !ii.canAfford && !ii.busy,
          loading: ii.busy,
          onClick: () => {
            ii.onBuy(ii.itemKey)
          },
          children: Wi ? Ri("smpShop:yours") : (0, dU.jsx)(yl, {
            amount: mi
          })
        })]
      })
    }));

    function TG(ii) {
      let {
        view: ui,
        onChange: Ui
      } = ii;
      const {
        t: ei
      } = (0, Ii.H)();
      return (0, dU.jsx)(mm.e, {
        className: "SmpChoice SmpViewToggle",
        ariaLabel: ei("smpShop:layout"),
        options: [{
          value: "list",
          label: (0, dU.jsx)(DU.e, {
            name: "list"
          }),
          ariaLabel: ei("smpShop:listView")
        }, {
          value: "grid",
          label: (0, dU.jsx)(DU.e, {
            name: "grid-2"
          }),
          ariaLabel: ei("smpShop:gridView")
        }],
        value: ui,
        onChange: Ui
      })
    }

    function qG(ii) {
      let {
        entries: ui,
        view: Ui
      } = ii;
      const {
        t: ei
      } = (0, Ii.H)(), Ri = SG(), Wi = "grid" === Ui;
      return (0, dU.jsxs)(dU.Fragment, {
        children: [!Wi && (0, dU.jsxs)("div", {
          className: "SmpColumns",
          "aria-hidden": "true",
          children: [(0, dU.jsx)("span", {}), (0, dU.jsx)("span", {
            children: ei("smpShop:columnItem")
          }), (0, dU.jsx)("span", {
            children: ei("smpShop:columnPriceEach")
          }), (0, dU.jsx)("span", {
            children: ei("smpShop:columnTotal")
          })]
        }), (0, dU.jsx)(PG.b, {
          lazyLoadedClassName: Wi ? "SmpCardGrid" : "SmpList",
          observerRoot: "SmpBody",
          rootMargin: uG,
          observerUpdateDeps: [ui.length],
          children: ui.map((ii => {
            let {
              key: ui,
              item: Ui,
              meta: ei
            } = ii;
            const mi = ei.quantity * ei.pricePerItem;
            return (0, dU.jsx)(tG, {
              itemKey: ui,
              item: ei.item,
              title: Ui.customTitle,
              quantity: ei.quantity,
              pricePerItem: ei.pricePerItem,
              seller: ei.seller,
              expiresAt: ei.expiresAt,
              enchant: Ui.enchant,
              busy: Ri.isPending(ui) || null !== ei.seller && !1 === Ui.canBuy,
              canAfford: Ri.canAfford(Ui, mi),
              grid: Wi,
              onBuy: Ri.act
            }, ui)
          }))
        }, Ui)]
      })
    }
    const hG = [1, 10, 100],
      gG = [1, 10, 100, 999];

    function rG(ii) {
      var ui, Ui, Ri, Wi, mi, li, Gi, vi, Si, Pi;
      const {
        t: Di
      } = (0, Ii.H)(), Zi = SG(), {
        creator: Xi,
        mode: Qi
      } = ii, [zi, Yi] = (0, ei.useState)(null !== (ui = null === Xi || void 0 === Xi ? void 0 : Xi.meta.item) && void 0 !== ui ? ui : null), [di, si] = (0, ei.useState)(1), [Oi, ti] = (0, ei.useState)(0), [Ti, qi] = (0, ei.useState)(""), [gi, ri] = (0, ei.useState)(0), ki = (0, ei.useRef)(zi), ji = (0, ei.useRef)(!1), [ni, Vi] = (0, ei.useState)(!1), Hi = null !== (Ui = null === Xi || void 0 === Xi ? void 0 : Xi.meta.item) && void 0 !== Ui ? Ui : null, Ei = null !== (Ri = null === Xi || void 0 === Xi ? void 0 : Xi.meta.owned) && void 0 !== Ri ? Ri : 0;
      (0, ei.useEffect)((() => {
        ii.searching || null === Hi || Hi === ki.current || (ki.current = Hi, ji.current = !1, Yi(Hi), ti(0), si("list" === Qi ? Math.max(1, Ei) : 1))
      }), [Hi, ii.searching]);
      const fi = !!Xi && !!zi && Xi.meta.item === zi,
        Ni = fi ? Xi.meta.owned : null !== (Wi = null === (mi = ii.inventory) || void 0 === mi || null === (li = mi.find((ii => ii.item === zi))) || void 0 === li ? void 0 : li.quantity) && void 0 !== Wi ? Wi : 0,
        yi = "list" === Qi ? Math.max(1, Ni) : 45954,
        Ki = null !== (Gi = ii.prices[0]) && void 0 !== Gi ? Gi : null,
        ci = ii.prices.length ? Math.round(ii.prices.reduce(((ii, ui) => ii + ui), 0) / ii.prices.length) : null,
        oi = null === (vi = ii.inventory) || void 0 === vi || null === (Si = vi.find((ii => ii.item === zi))) || void 0 === Si ? void 0 : Si.sellPrice;
      (0, ei.useEffect)((() => {
        var ii;
        fi && (si((ii => "list" === Qi ? Math.min(Math.max(1, ii), Math.max(1, Ni)) : ii)), ji.current || ti(null !== (ii = null !== Ki && void 0 !== Ki ? Ki : ci) && void 0 !== ii ? ii : Math.max(1, null !== oi && void 0 !== oi ? oi : 1)))
      }), [fi, Ni, zi, Ki, ci]);
      const Fi = ii => {
          ji.current = !0, ti(ii)
        },
        xi = ui => {
          var Ui, ei, Ri;
          ki.current = ui, ji.current = !1, Vi(!1), qi(""), ri((ii => ii + 1)), Yi(ui), ti(0), si("list" === Qi && null !== (Ui = null === (ei = ii.inventory) || void 0 === ei || null === (Ri = ei.find((ii => ii.item === ui))) || void 0 === Ri ? void 0 : Ri.quantity) && void 0 !== Ui ? Ui : 1), (null === Xi || void 0 === Xi ? void 0 : Xi.meta.item) !== ui && ii.onPickItem(ui)
        },
        ai = di * Oi,
        Ai = "list" === Qi && null !== Xi && void 0 !== Xi && Xi.meta.fee ? function(ii, ui) {
          const Ui = Math.max(0, ui - ii.taxFreeAllowance);
          return Math.ceil(Math.round(Ui * ii.rate * 1e6) / 1e6)
        }(Xi.meta.fee, ai) : 0,
        Mi = !!Xi && Zi.isPending(Xi.key),
        bi = fi && !ii.searching && di >= 1 && Oi >= 1 && ("order" === Qi || Ni >= di) && !Mi,
        Ji = !!zi && !fi && !ii.searching && di >= 1 && Oi >= 1,
        wi = () => {
          bi ? Zi.act(Xi.key, `${di}|${Oi}`) : Ji && (ii.onPickItem(zi), Vi(!0))
        };
      (0, ei.useEffect)((() => {
        ni && fi && !ii.searching && (Vi(!1), wi())
      }), [ni, fi, ii.searching]);
      const Bi = !!zi && !fi && (ii.searching || ni),
        Li = zi ? lG(ii.names, zi) : "",
        Ci = (0, ei.useMemo)((() => mG(ii.catalogue, Ti).slice(0, 8)), [ii.catalogue, Ti]),
        iu = ("list" === Qi ? hG.filter((ii => ii < Ni)) : gG).map((ii => ({
          value: ii,
          label: String(ii)
        })));
      "list" === Qi && Ni > 0 && iu.push({
        value: Ni,
        label: Di("smpShop:all", {
          count: Ni
        })
      });
      const uu = [];
      return null !== Ki && (Ki > 1 && uu.push({
        value: Ki - 1,
        label: Di("smpShop:undercut", {
          price: Hl(Ki - 1)
        })
      }), uu.push({
        value: Ki,
        label: Di("smpShop:lowest", {
          price: Hl(Ki)
        })
      })), null !== ci && ci !== Ki && uu.push({
        value: ci,
        label: Di("smpShop:average", {
          price: Hl(ci)
        })
      }), (0, dU.jsxs)(qe.e, {
        level: 3,
        surface: "panel",
        className: "SmpTradeForm",
        children: [(0, dU.jsxs)("div", {
          className: "SmpTradeFormHead",
          children: [(0, dU.jsx)("b", {
            children: Di("list" === Qi ? "smpShop:sellOnMarket" : "smpShop:createOrder")
          }), (0, dU.jsx)(cl, {
            className: "SmpIconButton",
            "aria-label": Di("smpShop:close"),
            onClick: ii.onClose,
            children: (0, dU.jsx)(DU.e, {
              name: "xmark"
            })
          })]
        }), "list" === Qi && (0, dU.jsx)("div", {
          className: "SmpPicker",
          role: "listbox",
          children: null !== (Pi = ii.inventory) && void 0 !== Pi && Pi.length ? ii.inventory.map((ii => {
            let {
              item: ui,
              quantity: Ui
            } = ii;
            return (0, dU.jsx)(cl, {
              title: ui,
              className: te()("SmpPickerSlot", {
                SmpPickerSlotOn: ui === zi
              }),
              onClick: () => {
                xi(ui)
              },
              children: (0, dU.jsx)(fl, {
                item: ui,
                amount: Ui
              })
            }, ui)
          })) : (0, dU.jsx)("span", {
            className: "SmpMuted",
            children: Di("smpShop:nothingToList")
          })
        }), ("list" === Qi || !zi) && (0, dU.jsxs)("div", {
          className: "SmpItemSearch",
          children: [(0, dU.jsx)(XU.c, {
            className: "SmpSearchInput",
            placeholderText: Di("list" === Qi ? "smpShop:listSearchPlaceholder" : "smpShop:orderSearchPlaceholder"),
            defaultValue: Ti,
            onValueChange: qi,
            blurOnEnter: !0,
            onEnter: () => {
              Ci[0] && xi(Ci[0].name)
            }
          }, gi), Ci.length > 0 && (0, dU.jsx)("div", {
            className: "SmpPicker",
            children: Ci.map((ii => {
              let {
                name: ui
              } = ii;
              return (0, dU.jsx)(cl, {
                title: ui,
                className: te()("SmpPickerSlot", {
                  SmpPickerSlotOn: ui === zi
                }),
                onClick: () => {
                  xi(ui)
                },
                children: (0, dU.jsx)(fl, {
                  item: ui
                })
              }, ui)
            }))
          })]
        }), zi && (0, dU.jsxs)(dU.Fragment, {
          children: [(0, dU.jsxs)("div", {
            className: "SmpPickedName",
            children: [Li, Bi && (0, dU.jsx)(Al, {})]
          }), (0, dU.jsxs)("div", {
            className: "SmpFormGrid",
            children: [(0, dU.jsxs)("div", {
              className: "SmpField",
              children: [(0, dU.jsxs)("span", {
                children: [Di("smpShop:quantity"), "list" === Qi && fi && (0, dU.jsx)("small", {
                  children: Di("smpShop:youHave", {
                    count: Ni
                  })
                })]
              }), (0, dU.jsx)(Ml, {
                value: di,
                onChange: si,
                max: yi,
                label: Di("smpShop:quantity")
              }), (0, dU.jsx)(al, {
                options: iu,
                value: di,
                onChange: si,
                ariaLabel: Di("smpShop:quantity")
              })]
            }), (0, dU.jsxs)("div", {
              className: "SmpField",
              children: [(0, dU.jsx)("span", {
                children: Di("smpShop:pricePerItem")
              }), (0, dU.jsx)(Ml, {
                value: Math.max(1, Oi),
                onChange: Fi,
                max: 9999999,
                step: bl,
                label: Di("smpShop:pricePerItem")
              }), (0, dU.jsx)(al, {
                options: uu,
                value: Oi,
                onChange: Fi,
                ariaLabel: Di("smpShop:pricePerItem")
              })]
            })]
          }), "list" === Qi && (0, dU.jsxs)("div", {
            className: "SmpTradeSummary",
            children: [(0, dU.jsxs)("span", {
              children: [Di("smpShop:youGet"), " ", (0, dU.jsx)(yl, {
                amount: Math.max(0, ai - Ai),
                exact: !0
              })]
            }), (0, dU.jsx)("small", {
              children: Ai > 0 ? Di("smpShop:listingFee", {
                fee: Ai.toLocaleString("en-US")
              }) : Di("smpShop:listingRules")
            })]
          }), (0, dU.jsx)(PU.p, {
            className: "SmpSubmit",
            disabled: !bi && !Ji && !Mi,
            loading: Mi || Bi || fi && ii.searching,
            onClick: wi,
            children: "list" === Qi ? Di("smpShop:listButton", {
              count: di,
              item: Li
            }) : (0, dU.jsxs)(dU.Fragment, {
              children: [Di("smpShop:orderButton", {
                count: di,
                item: Li
              }), " ", Oi >= 1 && (0, dU.jsx)(yl, {
                amount: ai
              })]
            })
          })]
        })]
      })
    }

    function kG() {
      var ii;
      const {
        t: ui
      } = (0, Ii.H)(), Ui = SG(), Ri = null === (ii = Ui.shopInfo[Ui.categoryKey]) || void 0 === ii ? void 0 : ii.items, Wi = iG(Ri, "search"), mi = iG(Ri, "creator"), li = Cl(Ri, "enchantedCreator"), Gi = Cl(Ri, "listing"), vi = iG(Ri, "empty"), Si = XG(Wi, Gi.length > 0 || null !== vi), {
        searched: Pi,
        shown: Di,
        loading: Zi
      } = Si, [Xi, Qi] = (0, ei.useState)(!1), [zi, Yi] = function() {
        const [ii, ui] = (0, OG.e)("smpMarketView", "list");
        return ["grid" === ii ? "grid" : "list", ui]
      }(), di = "grid" === zi, si = (0, ei.useMemo)((() => Gi.filter((ii => {
        let {
          meta: ui
        } = ii;
        return null !== ui.seller && ui.item === Pi
      })).map((ii => {
        let {
          meta: ui
        } = ii;
        return ui.pricePerItem
      })).sort(((ii, ui) => ii - ui))), [Gi, Pi]), Oi = (0, ei.useMemo)((() => {
        const ii = new Set(Si.catalogue.map((ii => {
          let {
            name: ui
          } = ii;
          return ui
        })));
        return function(ii) {
          for (const ui in ii)
            if ("sell" === ii[ui].smp) return Cl(ii[ui].items, "sell").filter((ii => {
              let {
                item: ui
              } = ii;
              return !ui.enchant
            })).map((ii => {
              let {
                meta: ui
              } = ii;
              return {
                item: ui.item,
                quantity: ui.quantity,
                sellPrice: ui.pricePerItem
              }
            }));
          return []
        }(Ui.shopInfo).filter((ui => {
          let {
            item: Ui
          } = ui;
          return ii.has(Ui)
        }))
      }), [Ui.shopInfo, Si.catalogue]);
      return (0, dU.jsx)(dG, {
        browser: Si,
        className: "SmpMarketTab",
        recentLabel: ui("smpShop:recentlyListed"),
        action: (0, dU.jsx)(PU.p, {
          className: "SmpSellButton",
          onClick: () => {
            Qi((ii => !ii))
          },
          children: ui("smpShop:sell")
        }),
        above: Xi && (0, dU.jsxs)(dU.Fragment, {
          children: [(0, dU.jsx)(rG, {
            mode: "list",
            creator: mi,
            inventory: Oi,
            catalogue: Si.catalogue,
            names: Si.names,
            searching: Zi,
            prices: si,
            onPickItem: Si.searchFor,
            onClose: () => {
              Qi(!1)
            }
          }), li.length > 0 && (0, dU.jsx)(jG, {
            entries: li
          })]
        }),
        listControls: (0, dU.jsx)(TG, {
          view: zi,
          onChange: Yi
        }),
        summary: Di && (Gi.length > 0 ? ui(1 === Gi.length ? "smpShop:listingSummaryOne" : "smpShop:listingSummary", {
          count: Gi.length,
          price: Hl(sG(Gi, "min"))
        }) : ui("smpShop:noOneSelling", {
          item: lG(Si.names, Di)
        })),
        list: Zi ? (0, dU.jsx)(ol, {
          grid: di
        }) : Gi.length > 0 ? (0, dU.jsx)(qG, {
          entries: Gi,
          view: zi
        }) : vi ? (0, dU.jsx)(xl, {
          entry: vi
        }) : (0, dU.jsx)(ol, {
          count: 3,
          grid: di
        })
      })
    }

    function jG(ii) {
      let {
        entries: ui
      } = ii;
      const {
        t: Ui
      } = (0, Ii.H)(), Ri = SG(), [Wi, mi] = (0, ei.useState)({});
      return (0, dU.jsx)("div", {
        className: "SmpList",
        children: ui.map((ii => {
          var ui, ei, li;
          let {
            key: Gi,
            item: Ii,
            meta: vi
          } = ii;
          const Si = null !== (ui = Wi[Gi]) && void 0 !== ui ? ui : 1;
          return (0, dU.jsxs)(Kl, {
            className: "SmpRow",
            children: [(0, dU.jsx)(fl, {
              item: vi.item,
              amount: vi.quantity,
              tier: null !== (ei = null === (li = Ii.enchant) || void 0 === li ? void 0 : li.tier) && void 0 !== ei ? ei : null
            }), (0, dU.jsxs)("div", {
              className: "SmpRowText",
              children: [(0, dU.jsx)("b", {
                children: (0, dU.jsx)(Tl.b, {
                  text: Ii.customTitle
                })
              }), (0, dU.jsx)(Nl, {
                enchant: Ii.enchant
              })]
            }), (0, dU.jsx)(Ml, {
              value: Si,
              onChange: ii => {
                mi({
                  ...Wi,
                  [Gi]: ii
                })
              },
              max: 9999999,
              step: bl,
              label: Ui("smpShop:pricePerItem")
            }), (0, dU.jsxs)(PU.p, {
              loading: Ri.isPending(Gi),
              onClick: () => {
                Ri.act(Gi, String(Si))
              },
              children: [Ui("smpShop:list"), " ", (0, dU.jsx)(yl, {
                amount: Si
              })]
            })]
          }, Gi)
        }))
      })
    }
    const nG = (0, ei.memo)((function(ii) {
      let {
        itemKey: ui,
        item: Ui,
        quantity: ei,
        pricePerItem: Ri,
        tier: Wi,
        selected: mi,
        onSelect: li
      } = ii;
      return (0, dU.jsxs)(cl, {
        className: te()("SmpInventorySlot", {
          SmpInventorySlotOn: mi
        }),
        title: Ui,
        onClick: () => {
          li(ui)
        },
        children: [(0, dU.jsx)(fl, {
          item: Ui,
          amount: ei,
          tier: Wi
        }), (0, dU.jsx)(yl, {
          amount: Ri
        })]
      })
    }));

    function VG() {
      var ii;
      const {
        t: ui
      } = (0, Ii.H)(), Ui = SG(), Ri = null === (ii = Ui.shopInfo[Ui.categoryKey]) || void 0 === ii ? void 0 : ii.items, Wi = Cl(Ri, "sell"), mi = iG(Ri, "empty"), [li, Gi] = (0, ei.useState)(null), [vi, Si] = (0, ei.useState)({}), Pi = Wi.find((ii => {
        let {
          key: ui
        } = ii;
        return ui === li
      }));
      return 0 === Wi.length ? (0, dU.jsx)("div", {
        className: "SmpScreen",
        children: (0, dU.jsx)(Fl, {
          title: mi ? (0, dU.jsx)(Tl.b, {
            text: mi.item.customTitle
          }) : ui("smpShop:nothingToSell"),
          children: mi && (0, dU.jsx)(Tl.b, {
            text: mi.item.description
          })
        })
      }) : (0, dU.jsxs)("div", {
        className: "SmpScreen SmpInstantSellTab",
        children: [(0, dU.jsx)("div", {
          className: "SmpInventoryGrid",
          children: Wi.map((ii => {
            var ui, Ui;
            let {
              key: ei,
              item: Ri,
              meta: Wi
            } = ii;
            return (0, dU.jsx)(nG, {
              itemKey: ei,
              item: Wi.item,
              quantity: Wi.quantity,
              pricePerItem: Wi.pricePerItem,
              tier: null !== (ui = null === (Ui = Ri.enchant) || void 0 === Ui ? void 0 : Ui.tier) && void 0 !== ui ? ui : null,
              selected: ei === li,
              onSelect: Gi
            }, ei)
          }))
        }), (0, dU.jsx)(qe.e, {
          level: 3,
          surface: "panel",
          className: te()("SmpSellBar", {
            SmpSellBarIdle: !Pi
          }),
          children: Pi ? (0, dU.jsx)(HG, {
            entry: Pi,
            choice: GG(Pi.item, vi[Pi.key]),
            onChoose: ii => {
              Si({
                ...vi,
                [Pi.key]: ii
              })
            }
          }) : (0, dU.jsx)("span", {
            className: "SmpMuted",
            children: ui("smpShop:tapToSell")
          })
        })]
      })
    }

    function HG(ii) {
      var ui, Ui, ei, Ri;
      let {
        entry: Wi,
        choice: mi,
        onChoose: li
      } = ii;
      const {
        t: Gi
      } = (0, Ii.H)(), vi = SG(), {
        key: Si,
        item: Pi,
        meta: Di
      } = Wi, Zi = RG("dropdown" === (null === (ui = Pi.userInput) || void 0 === ui ? void 0 : ui.type) ? Pi.userInput.dropdownOptions : []), Xi = null === mi ? 0 : -(0, Dl.c)(Pi, mi);
      return (0, dU.jsxs)(dU.Fragment, {
        children: [(0, dU.jsx)(fl, {
          item: Di.item,
          amount: Di.quantity,
          tier: null !== (Ui = null === (ei = Pi.enchant) || void 0 === ei ? void 0 : ei.tier) && void 0 !== Ui ? Ui : null
        }), (0, dU.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, dU.jsx)("b", {
            children: (0, dU.jsx)(Tl.b, {
              text: null !== (Ri = Pi.customTitle) && void 0 !== Ri ? Ri : Di.item
            })
          }), (0, dU.jsx)(Nl, {
            enchant: Pi.enchant
          }), (0, dU.jsx)("small", {
            children: Gi("smpShop:sellEach", {
              count: Di.quantity
            })
          })]
        }), (0, dU.jsx)(al, {
          options: Zi.map((ii => {
            let {
              label: ui,
              quantity: Ui,
              isAll: ei
            } = ii;
            return {
              value: ui,
              label: ei ? Gi("smpShop:all", {
                count: Ui
              }) : String(Ui)
            }
          })),
          value: mi,
          onChange: li,
          ariaLabel: Gi("smpShop:quantity")
        }), (0, dU.jsxs)(PU.p, {
          loading: vi.isPending(Si),
          disabled: null === mi,
          onClick: () => {
            vi.act(Si, mi)
          },
          children: [Gi("smpShop:sellButton"), " ", (0, dU.jsx)(yl, {
            amount: Xi
          })]
        })]
      })
    }
    var EG = Ui(4020),
      fG = Ui(2801),
      NG = Ui(2691),
      yG = Ui(4013);

    function KG(ii) {
      let {
        count: ui
      } = ii;
      const {
        t: Ui
      } = (0, Ii.H)(), ei = (0, Wi.d)().userContext.getPlayerRanks().includes(KU.f.rank), Ri = (0, NG.d)(), mi = ei ? EG.k : EG.d;
      return (0, dU.jsxs)("h3", {
        className: "SmpSectionTitle SmpListingsTitle",
        children: [Ui(ui > mi ? "smpShop:listingsOverLimit" : "smpShop:activeListingsOfLimit", {
          count: ui,
          limit: mi
        }), !ei && Ri && (0, dU.jsxs)(cl, {
          className: "SmpHyperLimit",
          onClick: () => {
            (0, yG.r)("smpListings", "hyperLimit:smpListings")
          },
          children: [(0, dU.jsx)(fG.b, {}), " ", Ui("smpShop:hyperRankUpTo", {
            count: EG.k
          })]
        })]
      })
    }

    function cG() {
      var ii;
      const {
        t: ui
      } = (0, Ii.H)(), Ui = SG(), ei = null === (ii = Ui.shopInfo[Ui.categoryKey]) || void 0 === ii ? void 0 : ii.items, Ri = Cl(ei, "collect"), Wi = Cl(ei, "myListing"), mi = (ii, ui) => Ui.isPending(ii) || !1 === ui.canBuy;
      return (0, dU.jsxs)("div", {
        className: "SmpScreen",
        children: [(0, dU.jsx)("h3", {
          className: "SmpSectionTitle",
          children: ui("smpShop:readyToCollect")
        }), Ri.length > 0 ? (0, dU.jsx)("div", {
          className: "SmpList",
          children: Ri.map((ii => {
            var ei, Ri;
            let {
              key: Wi,
              item: li,
              meta: Gi
            } = ii;
            return (0, dU.jsxs)(Kl, {
              className: "SmpRow",
              children: [(0, dU.jsx)(fl, {
                item: "sold" === Gi.type ? "Gold Coin" : Gi.item,
                amount: "sold" === Gi.type ? 0 : Gi.quantity,
                tier: null !== (ei = null === (Ri = li.enchant) || void 0 === Ri ? void 0 : Ri.tier) && void 0 !== ei ? ei : null
              }), (0, dU.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, dU.jsx)("b", {
                  children: (0, dU.jsx)(Tl.b, {
                    text: li.customTitle
                  })
                }), (0, dU.jsx)(Nl, {
                  enchant: li.enchant
                }), (0, dU.jsx)("small", {
                  children: (0, dU.jsx)(Tl.b, {
                    text: li.description
                  })
                })]
              }), (0, dU.jsx)(PU.j, {
                loading: mi(Wi, li),
                onClick: () => {
                  Ui.act(Wi)
                },
                children: ui("smpShop:collect")
              })]
            }, Wi)
          }))
        }) : (0, dU.jsx)(Fl, {
          title: ui("smpShop:nothingToCollect"),
          children: ui("smpShop:nothingToCollectHint")
        }), (0, dU.jsx)(KG, {
          count: Wi.length
        }), Wi.length > 0 ? (0, dU.jsx)("div", {
          className: "SmpList",
          children: Wi.map((ii => {
            var ei, Ri;
            let {
              key: Wi,
              item: li,
              meta: Gi
            } = ii;
            return (0, dU.jsxs)(Kl, {
              className: "SmpRow",
              children: [(0, dU.jsx)(fl, {
                item: Gi.item,
                amount: Gi.quantity,
                tier: null !== (ei = null === (Ri = li.enchant) || void 0 === Ri ? void 0 : Ri.tier) && void 0 !== ei ? ei : null
              }), (0, dU.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, dU.jsx)("b", {
                  children: (0, dU.jsx)(Tl.b, {
                    text: li.customTitle
                  })
                }), (0, dU.jsx)(Nl, {
                  enchant: li.enchant
                }), (0, dU.jsx)("small", {
                  children: ui("smpShop:timeLeft", {
                    time: eG(Gi.expiresAt)
                  })
                })]
              }), (0, dU.jsxs)("div", {
                className: "SmpRowPrice",
                children: [(0, dU.jsx)(yl, {
                  amount: Gi.pricePerItem
                }), (0, dU.jsx)("small", {
                  children: ui("smpShop:each")
                })]
              }), (0, dU.jsx)(PU.N, {
                loading: mi(Wi, li),
                onClick: () => {
                  Ui.act(Wi)
                },
                children: ui("smpShop:cancel")
              })]
            }, Wi)
          }))
        }) : (0, dU.jsx)(Fl, {
          title: ui("smpShop:noActiveListings"),
          children: ui("smpShop:noActiveListingsHint")
        })]
      })
    }

    function oG(ii) {
      let {
        done: ui,
        of: Ui
      } = ii;
      return (0, dU.jsx)("span", {
        className: "SmpProgress",
        children: (0, dU.jsx)("i", {
          style: {
            width: `${Math.min(100,ui/Math.max(1,Ui)*100)}%`
          }
        })
      })
    }

    function FG(ii) {
      var ui, Ui, ei;
      let {
        entry: Ri,
        choice: Wi,
        onChoose: mi
      } = ii;
      const {
        t: li
      } = (0, Ii.H)(), Gi = SG(), {
        key: vi,
        item: Si,
        meta: Pi
      } = Ri, Di = "dropdown" === (null === (ui = Si.userInput) || void 0 === ui ? void 0 : ui.type) ? Si.userInput.dropdownOptions : [], Zi = !0 === Pi.processing, Xi = null !== Pi.creator && (Pi.owned > 0 || Zi), Qi = Xi && Pi.owned > 0 ? RG(Di) : [], zi = null === Wi ? 0 : null !== (Ui = null === (ei = Qi.find((ii => ii.label === Wi))) || void 0 === ei ? void 0 : ei.quantity) && void 0 !== Ui ? Ui : 0;
      return (0, dU.jsxs)(Kl, {
        className: "SmpRow SmpOrderRow",
        children: [(0, dU.jsx)(fl, {
          item: Pi.item
        }), (0, dU.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, dU.jsx)("b", {
            children: (0, dU.jsx)(Tl.b, {
              text: Si.customTitle
            })
          }), (0, dU.jsxs)("small", {
            children: [(0, dU.jsx)(yl, {
              amount: Pi.pricePerItem
            }), " ", li("smpShop:each"), " \xb7", " ", null === Pi.creator ? li("smpShop:you") : (0, dU.jsx)(Tl.b, {
              text: [{
                entityName: Pi.creator
              }]
            })]
          }), (0, dU.jsx)(oG, {
            done: Pi.delivered,
            of: Pi.wanted
          })]
        }), Xi ? (0, dU.jsxs)(dU.Fragment, {
          children: [(0, dU.jsx)(al, {
            options: Qi.map((ii => {
              let {
                label: ui,
                quantity: Ui,
                isAll: ei
              } = ii;
              return {
                value: ui,
                label: ei ? li("smpShop:max", {
                  count: Ui
                }) : String(Ui)
              }
            })),
            value: Wi,
            onChange: mi,
            ariaLabel: li("smpShop:quantity")
          }), (0, dU.jsxs)(PU.p, {
            loading: Gi.isPending(vi) || Zi,
            disabled: null === Wi,
            onClick: () => {
              Gi.act(vi, Wi)
            },
            children: [li("smpShop:deliver"), " ", (0, dU.jsx)(yl, {
              amount: zi * Pi.pricePerItem
            })]
          })]
        }) : (0, dU.jsx)("span", {
          className: "SmpMuted SmpRowNote",
          children: null === Pi.creator ? li("smpShop:yourOrder") : li("smpShop:youHave", {
            count: 0
          })
        })]
      })
    }

    function xG() {
      var ii;
      const {
        t: ui
      } = (0, Ii.H)(), Ui = SG(), Ri = null === (ii = Ui.shopInfo[Ui.categoryKey]) || void 0 === ii ? void 0 : ii.items, Wi = iG(Ri, "search"), mi = iG(Ri, "creator"), li = Cl(Ri, "order"), Gi = iG(Ri, "empty"), vi = XG(Wi, li.length > 0 || null !== Gi), [Si, Pi] = (0, ei.useState)(!1), [Di, Zi] = (0, ei.useState)({});
      return (0, dU.jsx)(dG, {
        browser: vi,
        recentLabel: ui("smpShop:recentOrders"),
        action: (0, dU.jsx)(PU.p, {
          onClick: () => {
            Pi((ii => !ii))
          },
          children: ui("smpShop:createOrder")
        }),
        above: Si && (0, dU.jsx)(rG, {
          mode: "order",
          creator: mi,
          catalogue: vi.catalogue,
          names: vi.names,
          searching: vi.loading,
          prices: [],
          onPickItem: vi.searchFor,
          onClose: () => {
            Pi(!1)
          }
        }),
        onBack: () => {
          Pi(!1)
        },
        summary: li.length > 0 && ui(1 === li.length ? "smpShop:orderSummaryOne" : "smpShop:orderSummary", {
          count: li.length,
          price: Hl(sG(li, "max"))
        }),
        list: vi.loading ? (0, dU.jsx)(ol, {}) : li.length > 0 ? (0, dU.jsx)(PG.b, {
          lazyLoadedClassName: "SmpList",
          observerRoot: "SmpBody",
          rootMargin: uG,
          observerUpdateDeps: [li.length],
          children: li.map((ii => (0, dU.jsx)(FG, {
            entry: ii,
            choice: GG(ii.item, Di[ii.key]),
            onChoose: ui => {
              Zi({
                ...Di,
                [ii.key]: ui
              })
            }
          }, ii.key)))
        }) : Gi ? (0, dU.jsx)(xl, {
          entry: Gi
        }) : (0, dU.jsx)(ol, {
          count: 3
        })
      })
    }

    function aG() {
      var ii;
      const {
        t: ui
      } = (0, Ii.H)(), Ui = SG(), ei = Cl(null === (ii = Ui.shopInfo[Ui.categoryKey]) || void 0 === ii ? void 0 : ii.items, "myOrder");
      return 0 === ei.length ? (0, dU.jsx)("div", {
        className: "SmpScreen",
        children: (0, dU.jsx)(Fl, {
          title: ui("smpShop:noOrders"),
          children: ui("smpShop:noOrdersHint")
        })
      }) : (0, dU.jsx)("div", {
        className: "SmpScreen",
        children: (0, dU.jsx)("div", {
          className: "SmpList",
          children: ei.map((ii => {
            let {
              key: ei,
              item: Ri,
              meta: Wi
            } = ii;
            const mi = Ui.isPending(ei) || !1 === Ri.canBuy;
            return (0, dU.jsxs)(Kl, {
              className: "SmpRow",
              children: [(0, dU.jsx)(fl, {
                item: Wi.item,
                amount: Wi.collectable
              }), (0, dU.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, dU.jsx)("b", {
                  children: (0, dU.jsx)(Tl.b, {
                    text: Ri.customTitle
                  })
                }), (0, dU.jsxs)("small", {
                  children: [(0, dU.jsx)(yl, {
                    amount: Wi.pricePerItem
                  }), " ", ui("smpShop:each"), Wi.collectable > 0 && ` \xb7 ${ui("smpShop:readyCount",{count:Wi.collectable})}`]
                }), (0, dU.jsx)(oG, {
                  done: Wi.delivered,
                  of: Wi.wanted
                })]
              }), Wi.collectable > 0 ? (0, dU.jsx)(PU.j, {
                loading: mi,
                onClick: () => {
                  Ui.act(ei)
                },
                children: ui("smpShop:collectCount", {
                  count: Wi.collectable
                })
              }) : (0, dU.jsx)(PU.N, {
                loading: mi,
                onClick: () => {
                  Ui.act(ei)
                },
                children: ui("smpShop:cancel")
              })]
            }, ei)
          }))
        })
      })
    }
    const AG = new Set(["search", "creator", "enchantedCreator", "collect", "myOrder", "order"]),
      MG = {
        sell: "coins",
        market: "store",
        collect: "backpack",
        orders: "file-clipboard",
        myOrders: "location-check"
      };

    function bG(ii, ui) {
      let Ui = !1;
      const ei = {};
      for (const Ri in ii) ui(Ri, ii[Ri]) ? ei[Ri] = ii[Ri] : Ui = !0;
      return Ui ? ei : ii
    }

    function JG(ii) {
      var ui, Ui, Ri, Wi;
      const {
        show: mi,
        shopInfo: li,
        selectedCategoryKey: Gi
      } = ii, {
        t: vi
      } = (0, Ii.H)(), Si = null !== Gi && void 0 !== Gi ? Gi : "", Pi = Ll(li, Si), Di = null === (ui = li[Si]) || void 0 === ui ? void 0 : ui.items, Zi = null !== Pi, [Xi, Qi] = (0, ei.useState)({}), [zi, Yi] = (0, ei.useState)([]), [di, si] = (0, ei.useState)(!1), [Oi, ti] = (0, ei.useState)(null), [, Ti] = (0, ei.useState)(0), qi = (0, ei.useRef)(0), gi = (0, ei.useRef)({}), ri = (0, ei.useRef)({
        items: Di,
        pending: Xi,
        shopInfo: li,
        active: Zi,
        show: mi,
        canAfford: ii.canAfford,
        buy: ii.buy
      });
      ri.current = {
        items: Di,
        pending: Xi,
        shopInfo: li,
        active: Zi,
        show: mi,
        canAfford: ii.canAfford,
        buy: ii.buy
      };
      const ki = (0, ei.useCallback)((ii => {
        qi.current++;
        const ui = qi.current;
        Yi((Ui => [{
          id: ui,
          text: ii
        }, ...Ui].slice(0, 8))), ti(ui)
      }), []);
      (0, ei.useEffect)((() => {
        if (null === Oi) return;
        const ii = setTimeout((() => {
          ti(null)
        }), nl.e);
        return () => {
          clearTimeout(ii)
        }
      }), [Oi]), (0, ei.useEffect)((() => {
        const ui = ii.message;
        if (!ui) return;
        const {
          shopInfo: Ui,
          active: ei,
          items: Ri
        } = ri.current, Wi = null !== ui.categoryKey ? null !== Ll(Ui, ui.categoryKey) : ei;
        (Wi || ei) && ki(ui.text), Wi && Qi((ii => bG(ii, (ii => {
          var ui, Ui;
          return !AG.has(null === Ri || void 0 === Ri || null === (ui = Ri[ii]) || void 0 === ui || null === (Ui = ui.smp) || void 0 === Ui ? void 0 : Ui.kind)
        }))))
      }), [ii.message, ki]), (0, ei.useEffect)((() => {
        Qi((ii => bG(ii, ((ii, ui) => IG(null === Di || void 0 === Di ? void 0 : Di[ii]) === ui.snapshot))))
      }), [li, Di]);
      const ji = Object.keys(Xi).length > 0;
      (0, ei.useEffect)((() => {
        if (!ji) return;
        const ii = setInterval((() => {
          const {
            pending: ii,
            items: ui,
            show: Ui
          } = ri.current;
          if (!Ui) return;
          Ti((ii => ii + 1));
          const ei = Date.now(),
            Ri = Object.keys(ii).filter((Ui => ei - ii[Ui].at >= 12e3 && IG(null === ui || void 0 === ui ? void 0 : ui[Ui]) === ii[Ui].snapshot));
          if (0 === Ri.length) return;
          const Wi = Ri.some((Ui => {
            var ei, Ri;
            return "search" !== (null === ui || void 0 === ui || null === (ei = ui[Ui]) || void 0 === ei || null === (Ri = ei.smp) || void 0 === Ri ? void 0 : Ri.kind) || ii[Ui].resend
          }));
          for (const mi of Ri) gi.current[mi] = ei;
          Qi((ii => bG(ii, (ii => !Ri.includes(ii))))), Wi && ki(vi("smpShop:noAnswer"))
        }), 500);
        return () => {
          clearInterval(ii)
        }
      }), [ji]), (0, ei.useEffect)((() => {
        Qi({})
      }), [Si]), (0, ei.useEffect)((() => {
        mi || si(!1)
      }), [mi]);
      const ni = (0, ei.useCallback)((function(ii, ui) {
          let Ui = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            items: ei,
            pending: Ri,
            canAfford: Wi,
            buy: mi
          } = ri.current, li = null === ei || void 0 === ei ? void 0 : ei[ii];
          if (!li || ii in Ri || !1 === li.canBuy) return !1;
          if (!Wi(li, (0, Dl.c)(li, ui))) return !1;
          mi(ii, li, ui);
          const Gi = {
            snapshot: IG(li),
            at: Date.now(),
            resend: Ui
          };
          return ri.current.pending = {
            ...ri.current.pending,
            [ii]: Gi
          }, Qi((ui => ({
            ...ui,
            [ii]: Gi
          }))), !0
        }), []),
        Vi = (0, ei.useMemo)((() => ({
          shopInfo: li,
          categoryKey: Si,
          canAfford: ii.canAfford,
          isPending: ii => ii in Xi,
          gaveUpAt: ii => {
            var ui;
            return null !== (ui = gi.current[ii]) && void 0 !== ui ? ui : 0
          },
          act: ni,
          notify: ki
        })), [li, Si, ii.canAfford, Xi, ni, ki]),
        Hi = Math.min(...Object.values(Xi).map((ii => ii.at))),
        Ei = ji && Date.now() - Hi > 1500,
        fi = zi.length > 1,
        Ni = null !== (Ui = null === (Ri = li[Si]) || void 0 === Ri ? void 0 : Ri.customTitle) && void 0 !== Ui ? Ui : Si,
        yi = null === (Wi = li[Si]) || void 0 === Wi ? void 0 : Wi.description;
      let Ki = null;
      return "market" === Pi ? Ki = (0, dU.jsx)(kG, {}) : "sell" === Pi ? Ki = (0, dU.jsx)(VG, {}) : "collect" === Pi ? Ki = (0, dU.jsx)(cG, {}) : "orders" === Pi ? Ki = (0, dU.jsx)(xG, {}) : "myOrders" === Pi && (Ki = (0, dU.jsx)(aG, {})), (0, dU.jsx)(vG.Provider, {
        value: Vi,
        children: (0, dU.jsx)("div", {
          className: "SmpShopHost",
          hidden: !Zi,
          children: (0, dU.jsxs)("div", {
            className: "SmpShop",
            children: [(0, dU.jsx)("header", {
              className: "SmpHeader",
              children: (0, dU.jsxs)("div", {
                className: "SmpHeaderTitle",
                children: [(0, dU.jsxs)("h2", {
                  children: [Pi && (0, dU.jsx)(DU.e, {
                    name: MG[Pi]
                  }), vi(Ni)]
                }), yi && (0, dU.jsx)("p", {
                  children: (0, dU.jsx)(Tl.b, {
                    text: yi
                  })
                })]
              })
            }), (0, dU.jsx)("main", {
              className: "SmpBody",
              "data-pad-initial-area": !0,
              children: mi && Ki
            }), (0, dU.jsxs)("button", {
              type: "button",
              className: te()("SmpStatus", {
                SmpStatusWaiting: ji,
                SmpStatusFresh: !ji && null !== Oi,
                SmpStatusHasHistory: fi
              }),
              "aria-live": "polite",
              "aria-expanded": fi ? di : void 0,
              onClick: () => {
                fi && si((ii => !ii))
              },
              children: [ji ? (0, dU.jsxs)("span", {
                className: "SmpStatusText",
                children: [(0, dU.jsx)(Al, {}), vi(Ei ? "smpShop:slowConnection" : "smpShop:waiting")]
              }) : zi[0] ? (0, dU.jsx)("span", {
                className: "SmpStatusText",
                children: (0, dU.jsx)(Tl.b, {
                  text: zi[0].text
                })
              }, zi[0].id) : (0, dU.jsx)("span", {
                className: "SmpStatusText SmpMuted",
                children: vi("smpShop:ready")
              }), fi && (0, dU.jsx)("small", {
                children: vi("smpShop:recentMessages", {
                  count: zi.length
                })
              })]
            }), di && fi && (0, dU.jsx)(qe.e, {
              level: 3,
              surface: "panel",
              className: "SmpStatusHistory",
              children: zi.map((ii => (0, dU.jsx)("div", {
                children: (0, dU.jsx)(Tl.b, {
                  text: ii.text
                })
              }, ii.id)))
            })]
          })
        })
      })
    }
    var wG = Ui(2633),
      BG = Ui(10140);
    const pG = "\x1floadout";

    function LG(ii) {
      const ui = [];
      for (const Ui in ii) {
        const ei = ii[Ui].loadout;
        ei && ui.push({
          categoryKey: Ui,
          config: ei
        })
      }
      return ui.sort(((ii, ui) => CG(ii.config) - CG(ui.config)))
    }

    function CG(ii) {
      return "gun" === ii.slot ? 0 : ii.tier
    }

    function iI(ii) {
      const ui = [];
      for (const Ui of (0, nl.o)(ii)) ii[Ui].loadout ? ui.includes(pG) || ui.push(pG) : ui.push(Ui);
      return ui
    }

    function uI(ii, ui) {
      const Ui = [];
      for (const ei in ii) {
        const Ri = ii[ei].loadout;
        (null === Ri || void 0 === Ri ? void 0 : Ri.kind) === ui && Ui.push({
          key: ei,
          item: ii[ei],
          meta: Ri
        })
      }
      return Ui.sort(((ii, ui) => {
        const Ui = eI(ii.meta) - eI(ui.meta);
        return 0 !== Ui ? Ui : ii.meta.free !== ui.meta.free ? ii.meta.free ? -1 : 1 : ii.key.localeCompare(ui.key)
      }))
    }
    const UI = ["assaultRifle", "battleRifle", "smg", "shotgun", "marksman", "sniper", "machineGun", "pistol", "machinePistol"];

    function eI(ii) {
      return "gun" === ii.kind ? UI.indexOf(ii.gunClass) : 0
    }
    const RI = ["damage", "fireRate", "accuracy"];

    function WI(ii, ui) {
      var Ui, ei, Ri;
      const Wi = BG.e[ii];
      if (!Wi) return null;
      const mi = {
        ...Wi,
        ...ui
      };
      return {
        damage: mi.damage * (null !== (Ui = mi.shotPelletCount) && void 0 !== Ui ? Ui : 1),
        fireRate: mI(mi.fireRate, null !== (ei = mi.burstCount) && void 0 !== ei ? ei : 1, null !== (Ri = mi.burstDelay) && void 0 !== Ri ? Ri : 0),
        accuracy: -(mi.altInaccuracyStanding + mi.altInaccuracyFromShot),
        clipSize: mi.clipSize
      }
    }

    function mI(ii, ui, Ui) {
      return 6e4 * ui / (6e4 / ii + (ui - 1) * Ui)
    }

    function lI(ii, ui, Ui, ei) {
      if ("accuracy" !== ii) return Ui <= 0 ? 1 : ui / Ui;
      const Ri = Math.sqrt(-ei) - Math.sqrt(-Ui);
      return Ri <= 0 ? 1 : 1 - (Math.sqrt(-ui) - Math.sqrt(-Ui)) / Ri * .94
    }

    function GI(ii) {
      let {
        iconName: ui
      } = ii;
      return vi.gameBridge.lookup("isItemName", ui) ? (0, dU.jsx)(zl.c, {
        itemName: ui,
        amount: 1
      }) : (0, dU.jsx)(DU.e, {
        name: ui,
        className: "2x"
      })
    }

    function II(ii) {
      let {
        currency: ui,
        className: Ui,
        iconRef: ei
      } = ii;
      return (0, dU.jsx)("span", {
        ref: ei,
        className: Ui,
        style: {
          color: ui.iconColour
        },
        children: (0, dU.jsx)(GI, {
          iconName: ui.icon
        })
      })
    }
    const vI = {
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

    function SI(ii) {
      let {
        entry: ui,
        stats: Ui,
        bars: ei,
        compared: Ri,
        buy: Wi,
        canAfford: mi,
        currency: li
      } = ii;
      const {
        t: Gi
      } = (0, Ii.H)(), {
        meta: vi
      } = ui;
      return (0, dU.jsxs)("div", {
        className: te()("LoadoutCard", "LoadoutGunCard", {
          LoadoutCardEquipped: vi.equipped,
          LoadoutCardLocked: !vi.unlocked
        }),
        children: [!vi.unlocked && (0, dU.jsx)(DU.e, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, dU.jsx)("div", {
          className: "LoadoutGunArt",
          children: (0, dU.jsx)(zl.c, {
            itemName: vi.gun,
            amount: 0,
            gunTransform: "none"
          })
        }), (0, dU.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, dU.jsx)("b", {
            children: ui.key
          }), (0, dU.jsxs)("small", {
            children: [Gi(vI[vi.gunClass]), Ui && (0, dU.jsxs)(dU.Fragment, {
              children: [" \xb7 ", Gi("loadoutShop:rounds", {
                count: Ui.clipSize
              })]
            })]
          })]
        }), Ui && ei && (0, dU.jsx)("div", {
          className: "LoadoutStats",
          children: RI.map((ii => {
            const ui = Ri ? function(ii, ui) {
              const Ui = Math.max(Math.abs(ii), Math.abs(ui), 1);
              return Math.abs(ii - ui) / Ui < .05 ? null : ii > ui ? "better" : "worse"
            }(Ui[ii], Ri[ii]) : null;
            return (0, dU.jsxs)("div", {
              className: "LoadoutStat",
              children: [(0, dU.jsx)("span", {
                children: Gi(`loadoutShop:${ii}`)
              }), (0, dU.jsx)("div", {
                className: "LoadoutBar",
                children: (0, dU.jsx)("i", {
                  className: te()({
                    LoadoutBarBetter: "better" === ui,
                    LoadoutBarWorse: "worse" === ui
                  }),
                  style: {
                    width: 100 * ei[ii] + "%"
                  }
                })
              })]
            }, ii)
          }))
        }), (0, dU.jsx)(DI, {
          entry: ui,
          buy: Wi,
          canAfford: mi,
          currency: li
        })]
      })
    }

    function PI(ii) {
      let {
        entry: ui,
        buy: Ui,
        canAfford: ei,
        currency: Ri
      } = ii;
      const {
        meta: Wi
      } = ui;
      return (0, dU.jsxs)("div", {
        className: te()("LoadoutCard", "LoadoutPerkCard", {
          LoadoutCardEquipped: Wi.equipped,
          LoadoutCardLocked: !Wi.unlocked
        }),
        children: [!Wi.unlocked && (0, dU.jsx)(DU.e, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, dU.jsx)("div", {
          className: "LoadoutPerkIcon",
          children: (0, dU.jsx)(DU.e, {
            name: Wi.icon
          })
        }), (0, dU.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, dU.jsx)("b", {
            children: ui.key
          }), (0, dU.jsx)("small", {
            children: Wi.description
          })]
        }), (0, dU.jsx)(DI, {
          entry: ui,
          buy: Ui,
          canAfford: ei,
          currency: Ri
        })]
      })
    }

    function DI(ii) {
      let {
        entry: ui,
        buy: Ui,
        canAfford: ei,
        currency: Ri
      } = ii;
      const {
        t: Wi
      } = (0, Ii.H)(), {
        meta: mi,
        item: li
      } = ui, Gi = () => {
        Ui(ui.key, li)
      };
      return (0, dU.jsxs)("div", {
        className: "LoadoutCardFoot",
        children: [mi.equipped && (0, dU.jsxs)("span", {
          className: "LoadoutCardState LoadoutCardStateEquipped",
          children: [(0, dU.jsx)(DU.e, {
            name: "check"
          }), Wi("loadoutShop:equipped")]
        }), mi.unlocked && !mi.equipped && (0, dU.jsxs)(dU.Fragment, {
          children: [(0, dU.jsx)("span", {
            className: "LoadoutCardState",
            children: mi.free ? Wi("loadoutShop:free") : Wi("loadoutShop:owned")
          }), (0, dU.jsx)(PU.e, {
            className: "LoadoutCardButton",
            disabled: !ei,
            onClick: Gi,
            children: Wi("loadoutShop:equip")
          })]
        }), !mi.unlocked && (0, dU.jsxs)(dU.Fragment, {
          children: [(0, dU.jsxs)("span", {
            className: te()("LoadoutPrice", {
              LoadoutPriceShort: !ei
            }),
            children: [Ri && (0, dU.jsx)(II, {
              currency: Ri,
              className: "LoadoutPriceIcon"
            }), li.cost]
          }), (0, dU.jsx)(PU.j, {
            className: "LoadoutCardButton",
            disabled: !ei,
            onClick: Gi,
            children: Wi("loadoutShop:unlock")
          })]
        })]
      })
    }

    function ZI(ii) {
      let {
        shopInfo: ui,
        selectedCategoryKey: Ui,
        selectCategory: Ri,
        buy: Wi,
        canAfford: mi,
        currencyAmounts: li
      } = ii;
      const {
        t: Gi
      } = (0, Ii.H)(), vi = LG(ui), {
        loadout: Si,
        items: Pi
      } = ui[Ui], Di = ii => mi(ii, (0, Dl.c)(ii, null)), Zi = {
        buy: (ii, ui) => {
          Di(ui) && Wi(ii, ui)
        },
        affordable: Di,
        currencyAmounts: li
      };
      return (0, dU.jsx)("div", {
        className: "LoadoutShopHost",
        children: (0, dU.jsxs)("div", {
          className: "LoadoutShop",
          children: [(0, dU.jsxs)("header", {
            className: "LoadoutHeader",
            children: [(0, dU.jsx)("h2", {
              children: Gi("loadoutShop:title")
            }), (0, dU.jsx)("p", {
              children: Gi("loadoutShop:subtitle")
            })]
          }), (0, dU.jsx)("nav", {
            className: "LoadoutSlots",
            "data-pad-tabs": "3",
            children: vi.map((ii => {
              var Wi, mi;
              const {
                config: Gi
              } = ii;
              return (0, dU.jsxs)(ei.Fragment, {
                children: ["perk" === Gi.slot && (0, dU.jsx)(QI, {
                  points: Gi.points,
                  reached: (null !== (Wi = null === li || void 0 === li || null === (mi = li[Gi.pointsCurrency]) || void 0 === mi ? void 0 : mi.amount) && void 0 !== Wi ? Wi : 0) >= Gi.points
                }), (0, dU.jsx)(zI, {
                  slot: ii,
                  items: ui[ii.categoryKey].items,
                  selected: ii.categoryKey === Ui,
                  onClick: () => {
                    Ri(ii.categoryKey)
                  }
                })]
              }, ii.categoryKey)
            }))
          }), (0, dU.jsxs)("main", {
            className: "LoadoutPicker",
            "data-pad-initial-area": !0,
            "data-pad-tab-panel": !0,
            children: ["gun" === (null === Si || void 0 === Si ? void 0 : Si.slot) && (0, dU.jsx)(dI, {
              items: Pi,
              ...Zi
            }), "perk" === (null === Si || void 0 === Si ? void 0 : Si.slot) && (0, dU.jsxs)(dU.Fragment, {
              children: [(0, dU.jsx)("p", {
                className: "LoadoutPickerNote",
                children: Gi("loadoutShop:tierPicker", {
                  tier: Si.tier,
                  points: Si.points
                })
              }), (0, dU.jsx)("div", {
                className: "LoadoutPerkGrid",
                children: uI(Pi, "perk").map((ii => (0, dU.jsx)(PI, {
                  entry: ii,
                  buy: Zi.buy,
                  canAfford: Di(ii.item),
                  currency: XI(li, ii.item)
                }, ii.key)))
              })]
            })]
          })]
        })
      })
    }

    function XI(ii, ui) {
      return ui.currency ? null === ii || void 0 === ii ? void 0 : ii[ui.currency] : void 0
    }

    function QI(ii) {
      let {
        points: ui,
        reached: Ui
      } = ii;
      const {
        t: ei
      } = (0, Ii.H)();
      return (0, dU.jsxs)("div", {
        className: te()("LoadoutStep", {
          LoadoutStepReached: Ui
        }),
        title: ei("loadoutShop:pointsTooltip", {
          points: ui
        }),
        children: [(0, dU.jsx)(DU.e, {
          name: "arrow-right",
          className: "LoadoutStepArrow"
        }), (0, dU.jsxs)("span", {
          children: [Ui && (0, dU.jsx)(DU.e, {
            name: "check"
          }), ei("loadoutShop:points", {
            points: ui
          })]
        })]
      })
    }

    function zI(ii) {
      let {
        slot: ui,
        items: Ui,
        selected: ei,
        onClick: Ri
      } = ii;
      const {
        t: Wi
      } = (0, Ii.H)(), {
        config: mi
      } = ui, li = "gun" === mi.slot ? YI(uI(Ui, "gun")) : YI(uI(Ui, "perk")), Gi = "gun" === mi.slot ? Wi("loadoutShop:gun") : Wi("loadoutShop:tier", {
        tier: mi.tier
      });
      return (0, dU.jsxs)("button", {
        type: "button",
        className: te()("LoadoutSlot", {
          LoadoutSlotSelected: ei,
          LoadoutSlotEmpty: !li
        }),
        "data-pad-tab": !0,
        "data-pad-selected": ei ? "true" : void 0,
        "aria-pressed": ei,
        onClick: Ri,
        children: [(0, dU.jsxs)("span", {
          className: "LoadoutSlotArt",
          children: ["gun" === (null === li || void 0 === li ? void 0 : li.meta.kind) && (0, dU.jsx)(zl.c, {
            itemName: li.meta.gun,
            amount: 0,
            gunTransform: "none"
          }), "perk" === (null === li || void 0 === li ? void 0 : li.meta.kind) && (0, dU.jsx)(DU.e, {
            name: li.meta.icon
          }), !li && (0, dU.jsx)(DU.e, {
            name: "plus"
          })]
        }), (0, dU.jsxs)("span", {
          className: "LoadoutSlotText",
          children: [(0, dU.jsx)("small", {
            children: Gi
          }), (0, dU.jsx)("b", {
            children: li ? li.key : Wi("gun" === mi.slot ? "loadoutShop:noGun" : "loadoutShop:noPerk")
          })]
        })]
      })
    }

    function YI(ii) {
      var ui;
      return null !== (ui = ii.find((ii => ii.meta.equipped))) && void 0 !== ui ? ui : null
    }

    function dI(ii) {
      let {
        items: ui,
        buy: Ui,
        affordable: ei,
        currencyAmounts: Ri
      } = ii;
      const {
        t: Wi
      } = (0, Ii.H)(), mi = uI(ui, "gun"), li = YI(mi), Gi = {};
      for (const {
          meta: Ii
        }
        of mi) {
        const ii = wG.e.get(`${Ii.gun}GunStats`),
          ui = WI(Ii.gun, ii);
        ui && (Gi[Ii.gun] = ui)
      }
      const vi = function(ii) {
          const ui = {},
            Ui = {};
          for (const Ri of RI) {
            ui[Ri] = -1 / 0, Ui[Ri] = 1 / 0;
            for (const ei in ii) ui[Ri] = Math.max(ui[Ri], ii[ei][Ri]), Ui[Ri] = Math.min(Ui[Ri], ii[ei][Ri])
          }
          const ei = {};
          for (const Ri in ii) {
            ei[Ri] = {};
            for (const Wi of RI) ei[Ri][Wi] = Math.max(.06, lI(Wi, ii[Ri][Wi], ui[Wi], Ui[Wi]))
          }
          return ei
        }(Gi),
        Si = li ? Gi[li.meta.gun] : void 0,
        [Pi, Di] = Wi("loadoutShop:comparing", {
          gun: "\x01"
        }).split("\x01");
      return (0, dU.jsxs)(dU.Fragment, {
        children: [li && (0, dU.jsxs)("p", {
          className: "LoadoutPickerNote",
          children: [Pi, (0, dU.jsx)("b", {
            className: "LoadoutGold",
            children: li.key
          }), Di]
        }), (0, dU.jsx)("div", {
          className: "LoadoutGunGrid",
          children: mi.map((ii => (0, dU.jsx)(SI, {
            entry: ii,
            stats: Gi[ii.meta.gun],
            bars: vi[ii.meta.gun],
            compared: ii.meta.equipped ? void 0 : Si,
            buy: Ui,
            canAfford: ei(ii.item),
            currency: XI(Ri, ii.item)
          }, ii.key)))
        })]
      })
    }
    var sI = Ui(2365);
    const OI = (0, ei.createContext)((() => {
      console.warn("MenuCloseSlotContext used outside EverythingMenu")
    }));
    var tI = Ui(6445),
      TI = Ui(39332);

    function qI(ii, ui, Ui) {
      const ei = ii.filter((ii => ii !== ui));
      return ei.splice(Ui, 0, ui), ei
    }

    function hI(ii, ui) {
      return ii.length === ui.length && ii.every(((ii, Ui) => ii === ui[Ui]))
    }
    var gI = Ui(39346);

    function rI(ii) {
      let {
        count: ui,
        max: Ui,
        canReset: Ri,
        onReset: Wi,
        onDone: mi
      } = ii;
      const {
        t: li
      } = (0, Ii.H)(), [Gi, vi] = (0, ei.useState)(!1);
      return (0, ei.useEffect)((() => {
        if (!Gi) return;
        const ii = window.setTimeout((() => {
          vi(!1)
        }), 3e3);
        return () => {
          window.clearTimeout(ii)
        }
      }), [Gi]), (0, dU.jsxs)("div", {
        className: "BedwarsQuickBuyEditBar",
        children: [(0, dU.jsx)("span", {
          className: "BedwarsQuickBuyEditLabel",
          children: li("bedwarsShop:editing")
        }), (0, dU.jsxs)(qe.e, {
          level: 2,
          surface: "sunken",
          as: "span",
          className: te()("BedwarsQuickBuyEditCount", {
            BedwarsQuickBuyEditCountFull: ui >= Ui
          }),
          title: li("bedwarsShop:pinnedCount", {
            pinned: ui,
            max: Ui
          }),
          children: [(0, dU.jsx)(DU.e, {
            name: "thumbs-up"
          }), ui, "/", Ui]
        }), (0, dU.jsxs)(qe.e, {
          level: 3,
          surface: "raised",
          interactive: Ri,
          as: "button",
          type: "button",
          className: te()("BedwarsQuickBuyEditButton", {
            BedwarsQuickBuyEditResetArmed: Gi
          }),
          disabled: !Ri,
          "aria-label": li("bedwarsShop:resetQuickBuy"),
          title: li("bedwarsShop:resetQuickBuy"),
          onClick: () => {
            Gi ? (vi(!1), Wi()) : vi(!0)
          },
          children: [(0, dU.jsx)(DU.e, {
            name: "rotate-left"
          }), Gi && li("bedwarsShop:resetConfirm")]
        }), (0, dU.jsxs)(qe.e, {
          level: 3,
          surface: "raised",
          interactive: !0,
          as: "button",
          type: "button",
          className: "BedwarsQuickBuyEditButton BedwarsQuickBuyEditDone",
          onClick: mi,
          children: [(0, dU.jsx)(DU.e, {
            name: "check"
          }), li("bedwarsShop:done")]
        })]
      })
    }
    var kI = Ui(39353),
      jI = Ui(1965);

    function nI(ii) {
      let {
        item: ui,
        state: Ui,
        currency: ei
      } = ii;
      const {
        t: Ri
      } = (0, Ii.H)();
      if ((0, TI.s)(Ui)) {
        var Wi;
        const ii = null === (Wi = ui.bedwars) || void 0 === Wi ? void 0 : Wi.tiers,
          ei = void 0 !== ii && ii.owned >= ii.total;
        return (0, dU.jsxs)("span", {
          className: "BedwarsTilePrice",
          children: [(0, dU.jsx)(DU.e, {
            name: "done" === Ui ? "check" : "xmark"
          }), ei && Ri("bedwarsShop:max"), !ei && ui.buyButtonText && (0, dU.jsx)(Tl.b, {
            text: ui.buyButtonText
          })]
        })
      }
      return (0, dU.jsxs)("span", {
        className: "BedwarsTilePrice",
        children: [ei && (0, dU.jsx)(II, {
          currency: ei,
          className: "BedwarsTilePriceIcon"
        }), (0, dU.jsx)("b", {
          children: (0, Dl.c)(ui, null)
        }), "short" === Ui && (0, dU.jsx)(DU.e, {
          name: "lock"
        })]
      })
    }

    function VI(ii) {
      let {
        paid: ui,
        price: Ui
      } = ii;
      return (0, dU.jsxs)("span", {
        className: "BedwarsTileChipIn",
        children: [(0, dU.jsx)("span", {
          className: "BedwarsTileChipInFill",
          style: {
            width: 100 * ui / Ui + "%"
          }
        }), (0, dU.jsxs)("b", {
          children: [ui, "/", Ui]
        })]
      })
    }

    function HI(ii) {
      var ui;
      let {
        item: Ui
      } = ii;
      return (0, dU.jsx)("span", {
        className: "BedwarsTileArt",
        children: (0, dU.jsxs)("span", {
          className: "BedwarsTileArtBox",
          children: [Ui.image && (0, dU.jsx)(dl, {
            item: Ui
          }), (null !== (ui = Ui.amount) && void 0 !== ui ? ui : 0) > 1 && (0, dU.jsx)("b", {
            className: "BedwarsTileAmount",
            children: Ui.amount
          })]
        })
      })
    }

    function EI(ii) {
      var ui, Ui, Ri, Wi, mi, li;
      let {
        itemKey: Gi,
        keyCode: vi,
        touch: Si,
        item: Pi,
        state: Di,
        currency: Zi,
        waiting: Xi,
        actions: Qi
      } = ii;
      const {
        t: zi
      } = (0, Ii.H)(), Yi = (0, ei.useRef)(null), di = (0, ei.useRef)({
        itemKey: Gi,
        state: Di,
        actions: Qi
      });
      di.current = {
        itemKey: Gi,
        state: Di,
        actions: Qi
      };
      const si = (0, ei.useRef)(null),
        Oi = (0, ei.useRef)(0),
        ti = (0, ei.useRef)(0),
        Ti = (0, ei.useRef)(null),
        qi = (0, ei.useRef)(!1),
        gi = !0 === (null === (ui = Pi.bedwars) || void 0 === ui ? void 0 : ui.stackable),
        ri = null === (Ui = Pi.bedwars) || void 0 === Ui ? void 0 : Ui.board,
        ki = () => {
          var ii, ui;
          window.clearTimeout(Oi.current), window.clearInterval(ti.current), null === (ii = Ti.current) || void 0 === ii || ii.abort(), Ti.current = null, si.current = null, null === (ui = Yi.current) || void 0 === ui || ui.classList.remove("BedwarsTileHolding")
        };
      (0, ei.useEffect)((() => ki), []);
      const ji = (0, TI.s)(Di);
      return (0, dU.jsxs)(qe.e, {
        as: "button",
        level: 3,
        interactive: !ji,
        ref: Yi,
        type: "button",
        className: te()("BedwarsTile", `BedwarsTile-${Di}`),
        "data-key-code": null !== vi && void 0 !== vi ? vi : void 0,
        "aria-disabled": ji || void 0,
        "data-pad-repeat": null !== (Ri = (0, rl.d)(Pi)) && void 0 !== Ri ? Ri : void 0,
        "data-pad-repeat-wait": Xi || void 0,
        onPointerDown: ii => {
          if (ii.button > 0 || (0, gl.n)(ii.nativeEvent)) return;
          ki(), qi.current = !1, si.current = {
            x: ii.clientX,
            y: ii.clientY
          };
          const ui = "mouse" !== ii.pointerType;
          Oi.current = window.setTimeout((() => {
            (ii => {
              const ui = Yi.current;
              if (!si.current || !ui) return;
              const Ui = gi && "buy" === di.current.state;
              if ((Ui || ii) && (qi.current = !0, ii && di.current.actions.showTip(di.current.itemKey, ui), Ui && di.current.actions.attempt(di.current.itemKey, ui, !1))) {
                ui.classList.add("BedwarsTileHolding");
                const ii = new AbortController;
                window.addEventListener("pointerdown", ki, {
                  capture: !0,
                  signal: ii.signal
                }), window.addEventListener("blur", ki, {
                  signal: ii.signal
                }), document.addEventListener("visibilitychange", ki, {
                  signal: ii.signal
                }), Ti.current = ii;
                let Ui = 0;
                ti.current = window.setInterval((() => {
                  (++Ui > 16 || !di.current.actions.attempt(di.current.itemKey, ui, !0)) && ki()
                }), 250)
              }
            })(ui)
          }), 380)
        },
        onPointerMove: ii => {
          const ui = si.current;
          !ui || qi.current || (0, jI.d)(ui, ii) || window.clearTimeout(Oi.current)
        },
        onPointerUp: ki,
        onPointerCancel: ki,
        onPointerLeave: ii => {
          ki(), "mouse" === ii.pointerType && Qi.showTip(null, null)
        },
        onPointerEnter: ii => {
          "mouse" === ii.pointerType && Yi.current && Qi.showTip(Gi, Yi.current)
        },
        onContextMenu: ii => {
          ii.preventDefault()
        },
        onClick: ii => {
          const ui = qi.current && ii.detail > 0;
          ii.detail > 0 && (qi.current = !1), ui || Yi.current && Qi.attempt(Gi, Yi.current, !1)
        },
        children: [(vi || Si || Pi.badge) && (0, dU.jsxs)("span", {
          className: "BedwarsTileCorner",
          children: [vi && (0, dU.jsx)(um.c, {
            keyCode: vi,
            padHidesKey: !0
          }), Si && (0, dU.jsx)(qe.e, {
            level: 2,
            surface: "raised",
            as: "span",
            className: "BedwarsTileInfo",
            "aria-hidden": "true",
            onPointerDown: ii => {
              ii.stopPropagation()
            },
            onClick: ii => {
              ii.stopPropagation(), Qi.showTip(Gi, Yi.current)
            },
            children: (0, dU.jsx)(DU.e, {
              name: "circle-info"
            })
          }), Pi.badge && (0, dU.jsx)("span", {
            className: "BedwarsTileBadge",
            children: (0, dU.jsx)(Tl.b, {
              text: Pi.badge.text
            })
          })]
        }), (null === (Wi = Pi.bedwars) || void 0 === Wi ? void 0 : Wi.tiers) && (0, dU.jsx)(kI.c, {
          owned: Pi.bedwars.tiers.owned,
          total: Pi.bedwars.tiers.total
        }), (0, dU.jsx)(HI, {
          item: Pi
        }), (0, dU.jsxs)("span", {
          className: "BedwarsTileName",
          children: [ri && zi(`bedwarsShop:${ri}`), !ri && (0, dU.jsx)(Tl.b, {
            text: null !== (mi = Pi.customTitle) && void 0 !== mi ? mi : Gi
          })]
        }), ri && (0, dU.jsx)("span", {
          className: "BedwarsTileText",
          children: (0, dU.jsx)(Tl.b, {
            text: Pi.description
          })
        }), (null === (li = Pi.bedwars) || void 0 === li ? void 0 : li.chipIn) && (0, dU.jsx)(VI, {
          paid: Pi.bedwars.chipIn.paid,
          price: Pi.bedwars.chipIn.price
        }), (0, dU.jsx)(nI, {
          item: Pi,
          state: Di,
          currency: Zi
        })]
      })
    }

    function fI(ii) {
      ii.animate([{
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

    function NI(ii) {
      var ui, Ui;
      let {
        itemKey: ei,
        item: Ri,
        className: Wi,
        corner: mi,
        extra: li,
        bar: Gi,
        ...Ii
      } = ii;
      return (0, dU.jsxs)(qe.e, {
        as: "button",
        level: 3,
        type: "button",
        className: te()("BedwarsTile", "BedwarsEditTile", Wi),
        onContextMenu: ii => {
          ii.preventDefault()
        },
        ...Ii,
        children: [(0, dU.jsx)("span", {
          className: "BedwarsTileCorner",
          children: mi
        }), li, (null === (ui = Ri.bedwars) || void 0 === ui ? void 0 : ui.tiers) && (0, dU.jsx)(kI.c, {
          owned: Ri.bedwars.tiers.owned,
          total: Ri.bedwars.tiers.total
        }), (0, dU.jsx)(HI, {
          item: Ri
        }), (0, dU.jsx)("span", {
          className: "BedwarsTileName",
          children: (0, dU.jsx)(Tl.b, {
            text: null !== (Ui = Ri.customTitle) && void 0 !== Ui ? Ui : ei
          })
        }), Gi]
      })
    }

    function yI(ii) {
      let {
        shopInfo: ui,
        categoryKey: Ui,
        editable: Ri,
        draft: Wi,
        setDraft: mi,
        touch: li,
        tileStateOf: Gi,
        currencyOf: vi,
        keyCodes: Si
      } = ii;
      const {
        t: Pi
      } = (0, Ii.H)(), Di = Ri.maxPins, [Zi, Xi] = (0, ei.useState)(null), Qi = null !== Zi && Wi.includes(Zi) ? Zi : null, zi = function(ii) {
        const [ui, Ui] = (0, ei.useState)(null), Ri = (0, ei.useRef)(null), Wi = (0, ei.useRef)(null), mi = (0, ei.useRef)(!1), li = (0, ei.useRef)(ii);
        return li.current = ii, (0, ei.useEffect)((() => () => {
          var ii;
          null === (ii = Wi.current) || void 0 === ii || ii.abort()
        }), []), {
          dragging: ui,
          ghostRef: Ri,
          onPointerDown: (ii, ui) => {
            var ei;
            if (mi.current = !1, ui.button > 0 || (0, gl.n)(ui.nativeEvent)) return;
            null === (ei = Wi.current) || void 0 === ei || ei.abort();
            const Gi = new AbortController;
            Wi.current = Gi;
            const Ii = {
                x: ui.clientX,
                y: ui.clientY
              },
              vi = ui.pointerId;
            let Si = !1;
            window.addEventListener("pointermove", (ui => {
              if (ui.pointerId !== vi || !Si && (0, jI.d)(Ii, ui)) return;
              Si || (Si = !0, Ui({
                pin: ii,
                x: ui.clientX,
                y: ui.clientY
              }));
              const ei = Ri.current;
              ei && (ei.style.left = `${ui.clientX}px`, ei.style.top = `${ui.clientY}px`), li.current(ii, ui.clientX, ui.clientY)
            }), {
              signal: Gi.signal
            });
            const Pi = ii => {
              ii.pointerId === vi && (Gi.abort(), Si && (mi.current = !0, Ui(null)))
            };
            window.addEventListener("pointerup", Pi, {
              signal: Gi.signal
            }), window.addEventListener("pointercancel", Pi, {
              signal: Gi.signal
            })
          },
          endsDrag: () => {
            const ii = mi.current;
            return mi.current = !1, ii
          }
        }
      }(((ii, ui, Ui) => {
        var ei;
        const Ri = null === (ei = document.elementFromPoint(ui, Ui)) || void 0 === ei ? void 0 : ei.closest("[data-qb-slot]"),
          li = Ri ? Math.min(Number(Ri.dataset.qbSlot), Wi.length - 1) : -1; - 1 !== li && Wi[li] !== ii && mi(qI(Wi, ii, li))
      })), Yi = ui[Ui].items;
      if (Ui !== Ri.categoryKey) return (0, dU.jsx)("div", {
        className: "BedwarsShopGrid",
        children: (0, TI.B)(Yi).map((ii => {
          var ui;
          const Ui = Yi[ii],
            ei = null === (ui = Ui.bedwars) || void 0 === ui ? void 0 : ui.pin,
            Ri = void 0 !== ei && Wi.includes(ei);
          return (0, dU.jsx)(NI, {
            itemKey: ii,
            item: Ui,
            className: te()({
              BedwarsEditTilePinned: Ri,
              BedwarsEditTileOff: void 0 === ei || !Ri && Wi.length >= Di
            }),
            "aria-disabled": void 0 === ei || void 0,
            "aria-pressed": Ri,
            corner: null,
            bar: (0, dU.jsxs)("span", {
              className: "BedwarsTilePrice",
              children: [(0, dU.jsx)(DU.e, {
                name: Ri ? "check" : "plus"
              }), Pi(Ri ? "bedwarsShop:pinned" : "bedwarsShop:pin")]
            }),
            onClick: ii => {
              const ui = void 0 === ei ? null : function(ii, ui, Ui) {
                return ii.includes(ui) ? ii.filter((ii => ii !== ui)) : ii.length < Ui ? [...ii, ui] : null
              }(Wi, ei, Di);
              ui ? mi(ui) : fI(ii.currentTarget)
            }
          }, ii)
        }))
      });
      const di = function(ii) {
          const ui = new Map;
          for (const {
              categoryKey: ei,
              tab: Ri
            }
            of(0, TI.d)(ii)) {
            if (null === Ri || "quickBuy" === Ri) continue;
            const Wi = ii[ei].items;
            for (const ii in Wi) {
              var Ui;
              const Ri = null === (Ui = Wi[ii].bedwars) || void 0 === Ui ? void 0 : Ui.pin;
              void 0 === Ri || ui.has(Ri) || ui.set(Ri, {
                categoryKey: ei,
                itemKey: ii
              })
            }
          }
          return ui
        }(ui),
        si = Wi.flatMap((ii => {
          const Ui = di.get(ii);
          return Ui ? [{
            pin: ii,
            ...Ui,
            item: ui[Ui.categoryKey].items[Ui.itemKey]
          }] : []
        })),
        Oi = function(ii) {
          return (0, TI.B)(ii).filter((ui => {
            var Ui;
            return void 0 === (null === (Ui = ii[ui].bedwars) || void 0 === Ui ? void 0 : Ui.pin)
          }))
        }(Yi),
        ti = Math.max(0, Di - si.length),
        Ti = zi.dragging && di.get(zi.dragging.pin),
        qi = ii => {
          null !== Qi && mi(qI(Wi, Qi, Math.min(ii, Wi.length - 1))), Xi(null)
        };
      return (0, dU.jsxs)("div", {
        className: "BedwarsShopGrid BedwarsQuickBuyEditGrid",
        children: [si.map(((ii, ui) => {
          var Ui, ei;
          let {
            pin: Ri,
            itemKey: Ii,
            item: Di
          } = ii;
          const Zi = li ? null : null !== (Ui = Si[ui]) && void 0 !== Ui ? Ui : null;
          return (0, dU.jsx)(NI, {
            itemKey: Ii,
            item: Di,
            className: te()("BedwarsEditTileMovable", `BedwarsTile-${Gi(Di)}`, {
              BedwarsEditTileSelected: Qi === Ri,
              BedwarsEditTileDragging: (null === (ei = zi.dragging) || void 0 === ei ? void 0 : ei.pin) === Ri
            }),
            "data-qb-slot": ui,
            "data-pad-key": `quickBuy-${Ri}`,
            "aria-pressed": Qi === Ri,
            corner: (0, dU.jsxs)(dU.Fragment, {
              children: [Zi && (0, dU.jsx)(um.c, {
                keyCode: Zi,
                padHidesKey: !0
              }), li && (0, dU.jsx)(DU.e, {
                name: "grip-dots-vertical"
              })]
            }),
            extra: (0, dU.jsx)(qe.e, {
              level: 2,
              as: "span",
              className: "BedwarsEditRemove",
              "aria-label": Pi("bedwarsShop:removePin"),
              "data-pad-secondary": "bedwarsShop:removePin",
              onPointerDown: ii => {
                ii.stopPropagation()
              },
              onClick: ii => {
                ii.stopPropagation(), Xi(null), mi(Wi.filter((ii => ii !== Ri)))
              },
              children: (0, dU.jsx)(DU.e, {
                name: "xmark"
              })
            }),
            bar: (0, dU.jsx)(nI, {
              item: Di,
              state: Gi(Di),
              currency: vi(Di)
            }),
            onPointerDown: ii => {
              zi.onPointerDown(Ri, ii)
            },
            onClick: () => {
              zi.endsDrag() || (null === Qi || Qi === Ri ? Xi(Qi === Ri ? null : Ri) : qi(ui))
            }
          }, Ri)
        })), Oi.map(((ii, ui) => {
          var Ui;
          const ei = Yi[ii],
            Ri = li ? null : null !== (Ui = Si[si.length + ui]) && void 0 !== Ui ? Ui : null;
          return (0, dU.jsx)(NI, {
            itemKey: ii,
            item: ei,
            className: te()("BedwarsEditTileLocked", `BedwarsTile-${Gi(ei)}`),
            "data-qb-slot": si.length + ui,
            title: Pi("bedwarsShop:luckyLocked"),
            corner: (0, dU.jsxs)(dU.Fragment, {
              children: [Ri && (0, dU.jsx)(um.c, {
                keyCode: Ri,
                padHidesKey: !0
              }), ei.badge && (0, dU.jsx)("span", {
                className: "BedwarsTileBadge",
                children: (0, dU.jsx)(Tl.b, {
                  text: ei.badge.text
                })
              })]
            }),
            extra: (0, dU.jsx)("span", {
              className: "BedwarsEditLock",
              children: (0, dU.jsx)(DU.e, {
                name: "lock"
              })
            }),
            bar: (0, dU.jsx)(nI, {
              item: ei,
              state: Gi(ei),
              currency: vi(ei)
            }),
            onClick: ii => {
              null === Qi ? fI(ii.currentTarget) : qi(Wi.length - 1)
            }
          }, ii)
        })), Array.from({
          length: ti
        }, ((ii, ui) => (0, dU.jsx)("span", {
          className: "BedwarsEditFree",
          "data-qb-slot": si.length + Oi.length + ui,
          children: (0, dU.jsx)(DU.e, {
            name: "plus"
          })
        }, ui))), zi.dragging && Ti && (0, dU.jsx)("span", {
          ref: zi.ghostRef,
          className: "BedwarsEditGhost",
          style: {
            left: zi.dragging.x,
            top: zi.dragging.y
          },
          children: (0, dU.jsx)(dl, {
            item: ui[Ti.categoryKey].items[Ti.itemKey]
          })
        })]
      })
    }
    var KI = Ui(2636);
    const cI = {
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
      oI = new Map([
        [KI.g, "shield-halved"],
        [KI.k, "gavel"],
        [KI.m, "hammer"]
      ]);

    function FI(ii) {
      let {
        tabs: ui,
        labels: Ui,
        named: ei,
        selectedCategoryKey: Ri,
        selectCategory: Wi,
        traderDot: mi,
        disabled: li,
        editKey: Gi,
        manageLobby: vi
      } = ii;
      const {
        t: Si
      } = (0, Ii.H)();
      return (0, dU.jsxs)("nav", {
        className: te()("BedwarsShopTabs", {
          BedwarsShopTabsNamed: ei
        }),
        "data-pad-tabs": "2",
        children: [ui.map(((ii, ui) => {
          var Gi;
          const {
            categoryKey: Ii,
            tab: vi
          } = ii, Si = Ii === Ri, Pi = Ui[ui], Di = li(ii);
          return (0, dU.jsxs)(qe.e, {
            level: 3,
            surface: "raised",
            interactive: !Di,
            as: "button",
            type: "button",
            className: te()("BedwarsShopTab", {
              BedwarsShopTabSelected: Si
            }),
            "aria-label": ei ? void 0 : Pi,
            title: ei ? void 0 : Pi,
            "aria-pressed": Si,
            disabled: Di,
            "data-pad-tab": !0,
            "data-pad-selected": Si ? "true" : void 0,
            "data-pad-default-focus": Si && (0, rl.g)(Ii) || void 0,
            onClick: () => {
              Wi(Ii)
            },
            children: [(0, dU.jsx)(DU.e, {
              name: null === vi ? null !== (Gi = oI.get(Ii)) && void 0 !== Gi ? Gi : "list" : cI[vi]
            }), ei && (0, dU.jsx)("span", {
              className: "BedwarsShopTabName",
              children: Pi
            }), (0, TI.v)(vi) && !Si && mi && (0, dU.jsx)(Ol.b, {
              gold: !0,
              top: "3px",
              right: "3px"
            })]
          }, Ii)
        })), Gi && (0, dU.jsx)(qe.e, {
          level: 3,
          surface: "raised",
          interactive: !Gi.disabled,
          as: "button",
          type: "button",
          className: te()("BedwarsShopTab", {
            BedwarsShopTabSelected: Gi.editing
          }),
          "aria-label": Si(Gi.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          title: Si(Gi.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          "aria-pressed": Gi.editing,
          disabled: Gi.disabled,
          onClick: Gi.toggle,
          children: (0, dU.jsx)(DU.e, {
            name: Gi.editing ? "check" : "pen"
          })
        }), vi && (0, dU.jsx)(qe.e, {
          level: 3,
          surface: "raised",
          interactive: !0,
          as: "button",
          type: "button",
          className: "BedwarsShopTab",
          "aria-label": Si("lobbyManageEntry:manageLobby"),
          title: Si("lobbyManageEntry:manageLobby"),
          onClick: vi,
          "data-pad-destructive": !0,
          children: (0, dU.jsx)(DU.e, {
            name: "users-gear"
          })
        })]
      })
    }

    function xI(ii) {
      var ui;
      const Ui = function(ii) {
          var ui;
          const Ui = (0, TI.d)(ii).find((ii => {
              let {
                tab: ui
              } = ii;
              return "quickBuy" === ui
            })),
            ei = Ui && (null === (ui = ii[Ui.categoryKey].bedwars) || void 0 === ui ? void 0 : ui.quickBuy);
          return Ui && ei ? {
            categoryKey: Ui.categoryKey,
            ...ei
          } : null
        }(ii),
        [Ri, Wi] = (0, ei.useState)(null),
        mi = (0, ei.useRef)(Ri);
      mi.current = Ri;
      const li = null === Ui || void 0 === Ui ? void 0 : Ui.pins,
        Gi = (0, ei.useRef)(li);
      Gi.current = li;
      const [Ii, Si] = (0, ei.useState)(null), Pi = () => {
        var ii;
        const ui = mi.current;
        if (!ui) return null;
        const Ui = null !== (ii = Gi.current) && void 0 !== ii ? ii : ui.from;
        return hI(ui.pins, ui.from) || hI(ui.pins, Ui) ? null : (vi.gameBridge.send("saveBedwarsQuickBuy", {
          pins: ui.pins
        }), Ui)
      }, Di = () => {
        const ii = Pi();
        ii && Si(ii), Wi(null)
      }, Zi = null !== Ui;
      (0, ei.useEffect)((() => {
        !Zi && mi.current && Di()
      }), [Zi]), (0, ei.useEffect)((() => () => {
        Pi()
      }), []);
      const Xi = null !== Ii && void 0 !== li && hI(li, Ii);
      return Ii && !Xi && Si(null), {
        editable: Ui,
        saving: Xi,
        draft: null !== (ui = null === Ri || void 0 === Ri ? void 0 : Ri.pins) && void 0 !== ui ? ui : null,
        setDraft: ii => {
          Wi((ui => ui && {
            from: ui.from,
            pins: ii
          }))
        },
        start: () => {
          Ui && Wi({
            from: Ui.pins,
            pins: [...Ui.pins]
          })
        },
        finish: Di
      }
    }

    function aI(ii) {
      let {
        scrollerRef: ui
      } = ii;
      const Ui = (0, ei.useRef)(null),
        Ri = (0, ei.useRef)(null);
      (0, ei.useEffect)((() => {
        const ii = ui.current,
          ei = Ui.current,
          Wi = Ri.current;
        if (!ii || !ei || !Wi) return;
        const mi = () => {
          const ui = ii.clientHeight / Math.max(1, ii.scrollHeight);
          ei.classList.toggle("BedwarsShopScrollbarIdle", ii.scrollHeight - ii.clientHeight <= 1);
          const Ui = Math.max(28, Math.round(ei.clientHeight * Math.min(1, ui))),
            Ri = Math.max(1, ii.scrollHeight - ii.clientHeight);
          Wi.style.height = `${Ui}px`, Wi.style.transform = `translateY(${Math.round((ei.clientHeight-Ui)*ii.scrollTop/Ri)}px)`
        };
        mi(), ii.addEventListener("scroll", mi, {
          passive: !0
        });
        const li = new ResizeObserver(mi);
        return li.observe(ii), ii.firstElementChild && li.observe(ii.firstElementChild), () => {
          ii.removeEventListener("scroll", mi), li.disconnect()
        }
      }), [ui]);
      return (0, dU.jsx)("div", {
        ref: Ui,
        className: "BedwarsShopScrollbar",
        onPointerDown: ii => {
          const Ui = ui.current,
            ei = Ri.current;
          if (!Ui || !ei || ii.target !== ii.currentTarget) return;
          const Wi = ii.clientY < ei.getBoundingClientRect().top;
          Ui.scrollBy({
            top: (Wi ? -1 : 1) * Ui.clientHeight * .8,
            behavior: "smooth"
          })
        },
        "aria-hidden": !0,
        children: (0, dU.jsx)(qe.e, {
          level: 2,
          surface: "control",
          ref: Ri,
          className: "BedwarsShopScrollbarThumb",
          onPointerDown: ii => {
            const ei = ui.current,
              Wi = Ui.current,
              mi = Ri.current;
            if (!ei || !Wi || !mi) return;
            ii.preventDefault(), ii.stopPropagation(), mi.setPointerCapture(ii.pointerId);
            const li = ii.clientY,
              Gi = ei.scrollTop,
              Ii = (ei.scrollHeight - ei.clientHeight) / Math.max(1, Wi.clientHeight - mi.offsetHeight),
              vi = ii => {
                ei.scrollTop = Gi + (ii.clientY - li) * Ii
              },
              Si = () => {
                mi.removeEventListener("pointermove", vi), mi.removeEventListener("pointerup", Si), mi.removeEventListener("pointercancel", Si)
              };
            mi.addEventListener("pointermove", vi), mi.addEventListener("pointerup", Si), mi.addEventListener("pointercancel", Si)
          }
        })
      })
    }
    var AI = Ui(10232),
      MI = Ui(4945),
      bI = Ui(39361);

    function JI(ii) {
      let {
        currencyAmounts: ui,
        fx: Ui,
        onFxEnd: ei
      } = ii;
      return (0, dU.jsx)("div", {
        className: "BedwarsShopWallet",
        children: ui && wI(Object.keys(ui)).map((ii => {
          const Ri = ui[ii];
          return Ri.hidden ? null : (0, dU.jsx)(BI, {
            currency: ii,
            info: Ri,
            fx: Ui.filter((ui => ui.currency === ii)),
            onFxEnd: ei
          }, ii)
        }))
      })
    }

    function wI(ii) {
      const ui = ii => {
        const ui = bI.c.indexOf(ii);
        return -1 === ui ? bI.c.length : ui
      };
      return [...ii].sort(((ii, Ui) => ui(ii) - ui(Ui)))
    }

    function BI(ii) {
      var ui;
      let {
        currency: Ui,
        info: Ri,
        fx: Wi,
        onFxEnd: mi
      } = ii;
      const li = (0, ei.useRef)(null),
        Gi = (0, ei.useRef)(null);
      (0, MI.g)(Ui, Gi);
      const Ii = (0, MI.h)(Ui, Ri.amount),
        vi = null === (ui = Wi.findLast((ii => null === ii.amount))) || void 0 === ui ? void 0 : ui.id;
      return (0, ei.useEffect)((() => {
        var ii;
        void 0 !== vi && (null === (ii = li.current) || void 0 === ii || ii.animate([{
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
      }), [vi]), (0, dU.jsxs)(qe.e, {
        level: 2,
        surface: "sunken",
        as: "span",
        ref: li,
        className: te()("BedwarsShopChip", {
          BedwarsShopChipEmpty: 0 === Ii
        }),
        title: Ui,
        children: [(0, dU.jsx)(II, {
          currency: Ri,
          className: "BedwarsShopChipIcon",
          iconRef: Gi
        }), (0, dU.jsx)("b", {
          children: (0, AI.b)(Ii, 4)
        }), Wi.map((ii => (0, dU.jsx)("i", {
          className: null === ii.amount ? "BedwarsShopChipPulse" : "BedwarsShopSpend",
          onAnimationEnd: () => {
            mi(ii.id)
          },
          children: null !== ii.amount && `-${ii.amount}`
        }, ii.id)))]
      })
    }
    const pI = ".BedwarsShopWallet, .BedwarsQuickBuyEditBar";
    const LI = ["BedwarsShopHost", "ShopBodyBedwars", "EverythingMenuBannerDiv", "EverythingMenuBody"];
    let CI = !1;

    function iv() {
      return !CI
    }
    const uv = ["upgrades", "luckyUpgrades"],
      Uv = ["Digit1", "Digit2", "Digit3", "Digit4", "Digit5", "Digit6", "Digit7", "Digit8", "Digit9"];

    function ev(ii) {
      var ui, Ui, Ri;
      const {
        shopInfo: Wi,
        selectedCategoryKey: mi,
        selectCategory: li,
        canAfford: Gi,
        currencyAmounts: vi,
        awaitingPurchase: Si,
        message: Pi,
        renderCategoryRows: Zi,
        manageLobby: Xi
      } = ii, {
        t: Qi
      } = (0, Ii.H)(), {
        isTouchScreen: zi
      } = (0, Di.j)(["isTouchScreen"]), Yi = !0 === (null === (ui = (0, gI.g)()) || void 0 === ui ? void 0 : ui.goldDot), di = (0, ei.useContext)(OI), si = (0, iW.n)(TI.c), Oi = (0, TI.b)(Wi, si), ti = (0, TI.w)(Wi, Oi), Ti = (0, TI.J)(Wi, Oi, si), qi = (0, ei.useRef)(null), gi = (0, ei.useRef)(null), ri = (0, ei.useRef)(null), ki = (0, ei.useRef)(0), [ji, ni] = (0, ei.useState)(null), [Vi, Hi] = (0, ei.useState)([]), [Ei, fi] = (0, ei.useState)([]), Ni = xI(Wi), yi = Ni.draft, Ki = (0, TI.d)(Wi), ci = (0, ei.useRef)(null), oi = Ki.map((ii => {
        var ui;
        let {
          categoryKey: Ui,
          tab: ei
        } = ii;
        return Qi(null === ei ? null !== (ui = Wi[Ui].customTitle) && void 0 !== ui ? ui : Ui : `bedwarsShop:${ei}`)
      })), Fi = [...oi, Xi && "manageLobby", Ni.editable && "editQuickBuy", yi && "editing"].join(), xi = function(ii, ui) {
        const [Ui, Ri] = (0, ei.useState)(""), [Wi, mi] = (0, ei.useState)("measureIcons"), li = (0, ei.useRef)(0), [Gi, Ii] = (0, ei.useState)(""), vi = `${Ui}|${ui}`, Si = (0, ei.useRef)(null);
        return (0, ei.useLayoutEffect)((() => {
          const ui = ii.current;
          if (!ui) return;
          const Ui = new ResizeObserver((() => {
            var ii, Ui;
            const ei = ui.querySelector(pI);
            Ri(`${ui.offsetWidth}:${null!==(ii=null===ei||void 0===ei?void 0:ei.offsetWidth)&&void 0!==ii?ii:0}x${null!==(Ui=null===ei||void 0===ei?void 0:ei.offsetHeight)&&void 0!==Ui?Ui:0}`)
          }));
          return Ui.observe(ui), Si.current = Ui, () => {
            Ui.disconnect(), Si.current = null
          }
        }), [ii]), (0, ei.useLayoutEffect)((() => {
          var ui;
          const Ui = Si.current,
            ei = null === (ui = ii.current) || void 0 === ui ? void 0 : ui.querySelector(pI);
          if (Ui && ei) return Ui.observe(ei), () => {
            Ui.unobserve(ei)
          }
        }), [ii, ui]), (0, ei.useLayoutEffect)((() => {
          mi("measureIcons")
        }), [Ui, ui]), (0, ei.useLayoutEffect)((() => {
          const ui = ii.current;
          if (ui && 0 !== ui.offsetWidth)
            if ("measureIcons" === Wi) li.current = ui.offsetHeight, mi("measureNames");
            else if ("measureNames" === Wi) {
            Ii(vi);
            const ii = ui.querySelector(".BedwarsShopTabs"),
              Ui = ui.getBoundingClientRect().right - parseFloat(getComputedStyle(ui).paddingRight),
              ei = ui.scrollWidth > ui.clientWidth + 1 || null !== ii && ii.getBoundingClientRect().right > Ui + 1;
            mi(ui.offsetHeight > li.current || ei ? "icons" : "names")
          }
        }), [Wi, Ui, ii, vi]), {
          named: "names" === Wi || "measureNames" === Wi,
          settled: ("names" === Wi || "icons" === Wi) && Gi === vi
        }
      }(ci, Fi), ai = function(ii, ui, Ui, Ri, Wi) {
        const [mi, li] = (0, ei.useState)(""), [Gi, Ii] = (0, ei.useState)(!1);
        return (0, ei.useLayoutEffect)((() => {
          const ui = ii.current;
          if (!ui) return;
          const Ui = new ResizeObserver((() => {
            li(`${ui.offsetWidth}x${ui.offsetHeight}`)
          }));
          return Ui.observe(ui), () => {
            Ui.disconnect()
          }
        }), [ii]), (0, ei.useLayoutEffect)((() => {
          Ii(!1)
        }), [mi, Ri]), (0, ei.useLayoutEffect)((() => {
          const ii = ui.current,
            ei = Ui.current;
          !Gi && Wi && ii && ei && ii.offsetHeight > 0 && ei.offsetHeight > ii.offsetHeight + 1 && Ii(!0)
        }), [ui, Ui, Gi, Wi, mi, Ri]), Gi
      }(qi, gi, ri, `${Ti}|${Fi}`, xi.settled), Ai = null === (Ui = Ki.find((ii => ii.categoryKey === mi))) || void 0 === Ui ? void 0 : Ui.tab, Mi = (0, TI.q)(null !== Ai && void 0 !== Ai ? Ai : null), bi = Wi[mi].items, Ji = (0, TI.f)(bi), wi = (0, TI.B)(bi), Bi = (0, TI.F)(Wi, mi, si), Li = ii => Gi(ii, (0, Dl.c)(ii, null)), Ci = ii => ii.currency ? null === vi || void 0 === vi ? void 0 : vi[ii.currency] : void 0, iu = (0, ei.useRef)({
        props: ii,
        items: bi,
        selectedTab: Ai
      });
      iu.current = {
        props: ii,
        items: bi,
        selectedTab: Ai
      }, (0, ei.useEffect)((() => {
        var ii;
        null === (ii = gi.current) || void 0 === ii || ii.scrollTo({
          top: 0
        }), ni(null)
      }), [mi]), (0, tI.d)((ii => !zi && Uv.includes(ii.code) && !ii.ctrlKey && !ii.altKey && !ii.metaKey && !(0, sI.isTypingInInput)()), (ii => {
        var ui, Ui;
        (ii.stopPropagation(), ii.repeat) || (null === (ui = gi.current) || void 0 === ui || null === (Ui = ui.querySelector(`.BedwarsTile[data-key-code="${ii.code}"]`)) || void 0 === Ui || Ui.click())
      }));
      const uu = ii => {
          Hi((ui => [...ui, ii]))
        },
        Uu = {
          attempt: (ii, ui, Ui) => {
            const {
              props: ei,
              items: Ri,
              selectedTab: Wi
            } = iu.current, mi = Ri[ii];
            if (!mi) return !1;
            if (Ui && ei.awaitingPurchase) return !0;
            const li = (0, Dl.c)(mi, null),
              Gi = (0, TI.D)(mi, ei.canAfford(mi, li));
            if ("buy" !== Gi) return ui.animate([{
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
            }), "short" === Gi && mi.currency && uu({
              id: ki.current++,
              currency: mi.currency,
              amount: null
            }), !1;
            ei.buy(ii, mi), ui.animate([{
              filter: "brightness(1.7)"
            }, {
              filter: "brightness(1)"
            }], {
              duration: 450
            }), mi.currency && li > 0 && uu({
              id: ki.current++,
              currency: mi.currency,
              amount: li
            });
            const Ii = ui.querySelector(".BedwarsTileArtBox");
            if (Ii && Wi && !uv.includes(Wi)) {
              const ii = Ii.getBoundingClientRect(),
                ui = {
                  id: ki.current++,
                  item: mi,
                  left: ii.left,
                  top: ii.top,
                  size: ii.width,
                  drop: window.innerHeight - ii.top
                };
              fi((ii => [...ii, ui]))
            }
            return !0
          },
          showTip: (ii, ui) => {
            if (null === ii || null === ui) return void ni(null);
            const Ui = ui.getBoundingClientRect();
            ni({
              itemKey: ii,
              left: Ui.left + Ui.width / 2,
              top: Ui.top,
              bottom: Ui.bottom
            })
          }
        },
        eu = (ii, ui, Ui) => {
          var ei;
          const Ri = bi[ui];
          return (0, dU.jsx)(EI, {
            itemKey: ui,
            keyCode: null !== (ei = Uv[Ui]) && void 0 !== ei ? ei : null,
            touch: zi,
            item: Ri,
            state: (0, TI.D)(Ri, Li(Ri)),
            currency: Ci(Ri),
            waiting: Si,
            actions: Uu
          }, ii)
        },
        Ru = Ni.editable,
        Wu = Ru && {
          editing: null !== yi,
          disabled: Ni.saving,
          toggle: () => {
            null === yi ? Ni.start() : Ni.finish(), li(Ru.categoryKey)
          }
        },
        mu = ji ? bi[ji.itemKey] : void 0;
      ! function(ii, ui) {
        const Ui = (0, ei.useRef)(ii);
        Ui.current = ii, (0, ei.useEffect)((() => {
          const ii = () => {
            CI = Ui.current, ui(null)
          };
          return window.addEventListener("pointerdown", ii, {
            capture: !0
          }), () => {
            window.removeEventListener("pointerdown", ii, {
              capture: !0
            }), CI = !1
          }
        }), [ui])
      }(void 0 !== mu, ni);
      const lu = {
        "--bwRows": ti,
        "--bwCols": Oi.columns,
        "--bwTileMinW": `${Oi.minTileWidth}px`,
        "--bwRepeat": "250ms"
      };
      return (0, dU.jsxs)("div", {
        ref: qi,
        className: te()("BedwarsShopHost", {
          BedwarsShopTouch: zi,
          BedwarsShopScrolls: ai,
          BedwarsShopFullTiles: Oi.fullTiles
        }),
        style: lu,
        children: [(0, dU.jsxs)(qe.e, {
          level: 3,
          size: "large",
          surface: "panel",
          className: te()("BedwarsShop", {
            BedwarsShopEditing: yi
          }),
          children: [(0, dU.jsxs)("header", {
            ref: ci,
            className: "BedwarsShopHead",
            children: [(0, dU.jsx)(FI, {
              tabs: Ki,
              labels: oi,
              named: xi.named,
              selectedCategoryKey: mi,
              selectCategory: li,
              traderDot: Yi,
              disabled: ii => {
                let {
                  categoryKey: ui,
                  tab: Ui
                } = ii;
                return null !== yi && ! function(ii, ui) {
                  return "quickBuy" === ii || Object.values(ui).some((ii => {
                    var ui;
                    return void 0 !== (null === (ui = ii.bedwars) || void 0 === ui ? void 0 : ui.pin)
                  }))
                }(Ui, Wi[ui].items)
              },
              editKey: Wu,
              manageLobby: Xi
            }), yi && Ru && Wu && (0, dU.jsx)(rI, {
              count: yi.length,
              max: Ru.maxPins,
              canReset: !hI(yi, Ru.defaults),
              onReset: () => {
                Ni.setDraft([...Ru.defaults])
              },
              onDone: Wu.toggle
            }), !yi && (0, dU.jsx)(JI, {
              currencyAmounts: vi,
              fx: Vi,
              onFxEnd: ii => {
                Hi((ui => ui.filter((ui => ui.id !== ii))))
              }
            }), (0, dU.jsx)("div", {
              ref: di,
              className: "BedwarsShopClose"
            })]
          }), (0, dU.jsxs)(qe.e, {
            level: 2,
            surface: "sunken",
            className: "BedwarsShopMain",
            style: {
              "--bwWellH": Ti
            },
            children: [(0, dU.jsx)("div", {
              ref: ri,
              className: "BedwarsShopRuler",
              "aria-hidden": !0
            }), (0, dU.jsx)("div", {
              ref: gi,
              className: "BedwarsShopWell",
              "data-pad-initial-area": !0,
              "data-pad-tab-panel": !0,
              onScroll: () => {
                ni(null)
              },
              children: (0, dU.jsxs)("div", {
                className: te()("BedwarsShopWellInner", {
                  BedwarsShopWellChipIn: (0, TI.l)(bi)
                }),
                children: [Mi && (0, dU.jsx)("div", {
                  className: "BedwarsShopRows",
                  children: Zi()
                }), Ji.length > 0 && (0, dU.jsx)("div", {
                  className: "BedwarsShopBoard",
                  style: {
                    "--bwStats": Ji.length
                  },
                  children: Ji.map(((ii, ui) => {
                    let {
                      stat: Ui,
                      itemKey: ei
                    } = ii;
                    return eu(Ui, ei, ui)
                  }))
                }), yi && Ru && !Mi && (0, dU.jsx)(yI, {
                  shopInfo: Wi,
                  categoryKey: mi,
                  editable: Ru,
                  draft: yi,
                  setDraft: Ni.setDraft,
                  touch: zi,
                  tileStateOf: ii => (0, TI.D)(ii, Li(ii)),
                  currencyOf: Ci,
                  keyCodes: Uv
                }, mi), !yi && !Mi && (0, dU.jsx)("div", {
                  className: te()("BedwarsShopGrid", {
                    BedwarsShopGridTransposed: null !== Bi
                  }),
                  style: null === Bi ? void 0 : {
                    "--bwGridRows": Bi
                  },
                  children: wi.map(((ii, ui) => eu(ii, ii, Ji.length + ui)))
                })]
              })
            }), (0, dU.jsx)(aI, {
              scrollerRef: gi
            })]
          }), Pi]
        }), ji && mu && (0, dU.jsxs)(qe.e, {
          level: 3,
          surface: "page",
          className: te()("BedwarsShopTip", {
            BedwarsShopTipBelow: ji.top < 120
          }),
          style: {
            "--bwTipX": `${ji.left}px`,
            top: ji.top < 120 ? ji.bottom : ji.top
          },
          children: [(0, dU.jsx)("b", {
            children: (0, dU.jsx)(Tl.b, {
              text: null !== (Ri = mu.customTitle) && void 0 !== Ri ? Ri : ji.itemKey
            })
          }), (0, dU.jsx)(Tl.b, {
            text: mu.description
          })]
        }), Ei.map((ii => (0, dU.jsx)("span", {
          className: "BedwarsShopFlyer",
          style: {
            left: ii.left,
            top: ii.top,
            width: ii.size,
            height: ii.size,
            "--bwDrop": `${ii.drop}px`
          },
          onAnimationEnd: () => {
            fi((ui => ui.filter((ui => ui.id !== ii.id))))
          },
          children: ii.item.image && (0, dU.jsx)(dl, {
            item: ii.item
          })
        }, ii.id)))]
      })
    }

    function Rv(ii) {
      let {
        currency: ui,
        info: Ui,
        smaller: Ri,
        show: Wi
      } = ii;
      const mi = (0, ei.useRef)(null);
      (0, MI.g)(ui, mi, Wi);
      const li = (0, MI.h)(ui, Ui.amount);
      return (0, dU.jsxs)("div", {
        className: te()("ShopCurrencyDiv", {
          SmallText: Ri
        }),
        children: [(0, dU.jsxs)("div", {
          className: "ShopCurrencyDetails",
          children: [(0, dU.jsx)("div", {
            ref: mi,
            className: "ShopCurrencyAmtIcon",
            style: {
              color: Ui.iconColour
            },
            children: (0, dU.jsx)(GI, {
              iconName: Ui.icon
            })
          }), "\xa0", (0, AI.b)(li, 6)]
        }), void 0 !== Ui.subtext && Ui.subtext.length > 0 && (0, dU.jsx)("div", {
          className: "ShopCurrencySubtext",
          children: (0, dU.jsx)(Tl.b, {
            text: Ui.subtext
          })
        })]
      })
    }
    class Wv {
      constructor(ii) {
        this.info = ii
      }
      static fromShopInfo(ii) {
        const ui = {};
        for (const Ui in ii) {
          const ei = !0 === ii[Ui].redDot && !0 !== ii[Ui].forceRemoveRedDot;
          ui[Ui] = {
            redDot: ei,
            items: {}
          };
          for (const Ri in ii[Ui].items) {
            const ei = ii[Ui].items[Ri],
              Wi = !0 === ei.redDot && !0 !== ei.forceRemoveRedDot;
            ui[Ui].items[Ri] = {
              redDot: Wi
            }
          }
        }
        return new Wv(ui)
      }
      anyCategoryHasRedDots() {
        for (const ii in this.info)
          if (this.categoryHasRedDot(ii)) return !0;
        return !1
      }
      doesCategoryExist(ii) {
        return !(0, Yi.C)(this.info[ii])
      }
      categoryHasRedDot(ii) {
        return !0 === this.info[ii].redDot
      }
      updateCategoryRedDot(ii, ui) {
        this.info[ii].redDot = ui
      }
      doesItemExist(ii, ui) {
        return this.doesCategoryExist(ii) && !(0, Yi.C)(this.info[ii].items[ui])
      }
      itemHasRedDot(ii, ui) {
        return !0 === this.info[ii].items[ui].redDot
      }
      updateItemRedDot(ii, ui, Ui) {
        this.info[ii].items[ui].redDot = Ui
      }
      shallowCopy() {
        return new Wv(this.info)
      }
    }

    function mv(ii, ui) {
      return `${ii}\x1f${ui}`
    }

    function lv(ii, ui, Ui) {
      const ei = Wv.fromShopInfo(ii);
      for (const li in ii) {
        var Ri;
        if (Ui.doesCategoryExist(li)) {
          (null === (Ri = ui[li]) || void 0 === Ri ? void 0 : Ri.redDot) === ii[li].redDot && ei.updateCategoryRedDot(li, Ui.categoryHasRedDot(li));
          for (const Ri in ii[li].items) {
            var Wi, mi;
            Ui.doesItemExist(li, Ri) && ((null === (Wi = ui[li]) || void 0 === Wi || null === (mi = Wi.items[Ri]) || void 0 === mi ? void 0 : mi.redDot) === ii[li].items[Ri].redDot && ei.updateItemRedDot(li, Ri, Ui.itemHasRedDot(li, Ri)))
          }
        }
      }
      return ei
    }

    function Gv(ii, ui, Ui, ei, Ri) {
      if (null !== ui && !ei) return ui;
      if (null === Ui || !ii[Ui] || Ri && !ei) {
        const ui = (0, TI.i)(ii);
        return ui.length > 0 ? ui[0] : null
      }
      return Ui
    }

    function Iv(ii, ui, Ui) {
      if ((0, Yi.C)(ii) || 0 === Object.keys(ii).length) return {
        shopInfo: {},
        redDotInfo: Wv.fromShopInfo({}),
        selectedCategoryKey: null
      };
      const {
        shopInfo: ei,
        autoSelectCategory: Ri
      } = function(ii) {
        const ui = di.siteUsedData[di.siteUsed].adConfig.showRewardedAds,
          Ui = {};
        let ei = null;
        for (const Ri in ii) {
          const Wi = ii[Ri],
            mi = {};
          let li = !1;
          for (const ii in Wi.items) {
            const Ui = Wi.items[ii];
            (0, Dl.i)(Ui, ui) && (mi[ii] = Ui, li = !0)
          }
          li && (Ui[Ri] = {
            ...Wi,
            items: mi
          }, !0 === Wi.autoSelectCategory && (ei = Ri))
        }
        return {
          shopInfo: Ui,
          autoSelectCategory: ei
        }
      }(ii);
      return {
        shopInfo: ei,
        redDotInfo: lv(ei, ui.shopInfo, ui.redDotInfo),
        selectedCategoryKey: Gv(ei, Ri, ui.selectedCategoryKey, Ui, (0, TI.n)(ei) && !(0, TI.n)(ui.shopInfo))
      }
    }

    function vv(ii, ui, Ui, ei, Ri) {
      const Wi = {},
        mi = (ii, ui, mi, li) => {
          var Gi, Ii;
          const vi = mv(ii, ui),
            Si = null !== (Gi = Ui[vi]) && void 0 !== Gi ? Gi : Ui[ui];
          if (null !== (Ii = li.userInput) && void 0 !== Ii && Ii.type) switch (li.userInput.type) {
            case "dropdown": {
              var Pi;
              const ii = !Si || !li.userInput.dropdownOptions.some((ii => (0, Dl.e)(ii) === Si)),
                ui = li.userInput.shouldResetSelectionOnOptionsChange && ("dropdown" !== (null === mi || void 0 === mi || null === (Pi = mi.userInput) || void 0 === Pi ? void 0 : Pi.type) || JSON.stringify(mi.userInput.dropdownOptions) !== JSON.stringify(li.userInput.dropdownOptions)),
                Ui = li.userInput,
                ei = !(0, Yi.C)(Ui.initialValue) && Ui.dropdownOptions.some((ii => (0, Dl.e)(ii) === Ui.initialValue));
              var Di;
              if (ii || ui)
                if (ei) Wi[vi] = null !== (Di = li.userInput.initialValue) && void 0 !== Di ? Di : null;
                else li.userInput.dropdownOptions.length > 0 ? Wi[vi] = (0, Dl.e)(li.userInput.dropdownOptions[0]) : Wi[vi] = null;
              else Wi[vi] = Si;
              return
            }
            case "text":
            case "number":
              var Zi, Xi, Qi;
              if ((null === mi || void 0 === mi ? void 0 : mi.userInput) !== li.userInput) Wi[vi] = null !== (Zi = null !== (Xi = li.userInput.initialValue) && void 0 !== Xi ? Xi : Si) && void 0 !== Zi ? Zi : "";
              else Wi[vi] = null !== (Qi = null !== Si && void 0 !== Si ? Si : li.userInput.initialValue) && void 0 !== Qi ? Qi : "";
              return;
            case "color":
              var zi, di, si;
              if ((null === mi || void 0 === mi ? void 0 : mi.userInput) !== li.userInput) Wi[vi] = null !== (zi = null !== (di = li.userInput.initialValue) && void 0 !== di ? di : Si) && void 0 !== zi ? zi : "#000000";
              else Wi[vi] = null !== (si = null !== Si && void 0 !== Si ? Si : li.userInput.initialValue) && void 0 !== si ? si : "#000000";
              return;
            case "player": {
              const ii = (0, Dl.h)(ei, Ri, li.userInput);
              return void(Si && ii.includes(Si) ? Wi[vi] = Si : Wi[vi] = ii.length > 0 ? ii[0] : null)
            }
          }
        };
      for (const Gi in ii)
        for (const Ui in ii[Gi].items) {
          var li;
          const ei = ii[Gi].items[Ui];
          mi(Gi, Ui, null === (li = ui[Gi]) || void 0 === li ? void 0 : li.items[Ui], ei)
        }
      return Wi
    }
    var Sv = Ui(952);
    const Pv = (0, ei.memo)((function(ii) {
      let {
        show: ui
      } = ii;
      const {
        t: Ui
      } = (0, Ii.H)(), Ri = (0, zR.i)("players", Qv), Wi = (0, zR.i)("players", zv), mi = (0, kl.b)(), [Gi, Si] = (0, ei.useState)({
        shopInfo: {},
        userInputsPerItem: {},
        redDotInfo: Wv.fromShopInfo({}),
        currencyAmounts: {},
        selectedCategoryKey: null,
        onBoughtInfo: null,
        awaitingPurchase: !1
      }), Pi = (0, ei.useRef)(""), Di = (0, ei.useRef)(null), Xi = (0, ei.useRef)(0), Yi = (0, ei.useRef)(void 0), di = (0, ei.useRef)(null), si = (0, ei.useRef)(Gi), Oi = (0, ei.useRef)(null), ti = (0, ei.useRef)(!1), Ti = Gi.redDotInfo.anyCategoryHasRedDots(), [qi, gi] = (0, ei.useState)(null), ri = (0, ei.useRef)(!1);
      let ki = !1,
        ji = 0,
        ni = 0;
      if (Gi.currencyAmounts) {
        for (const ii in Gi.currencyAmounts) {
          var Vi;
          const ui = Gi.currencyAmounts[ii];
          ui.hidden || (ji++, (null === (Vi = ui.subtext) || void 0 === Vi ? void 0 : Vi.length) > 0 && ni++)
        }
        ki = ji + ni > 4
      }(0, ei.useEffect)((() => {
        pR.h.dS("showShopIconRedDot", Ti, !0)
      }), [Ti]), (0, ei.useEffect)((() => {
        vi.gameBridge.send("setShopOpen", ui), ui || (clearTimeout(Yi.current), Si((ii => ii.awaitingPurchase ? {
          ...ii,
          awaitingPurchase: !1
        } : ii)))
      }), [ui]), (0, ei.useEffect)((() => () => {
        vi.gameBridge.send("setShopOpen", !1), clearTimeout(Yi.current)
      }), []), (0, ei.useEffect)((() => {
        var ii;
        si.current = Gi, (0, gI.d)((null !== (ii = Oi.current) && void 0 !== ii ? ii : Gi).shopInfo, Gi.currencyAmounts)
      }), [Gi]), (0, ei.useEffect)((() => {
        if (null === qi) return;
        return (0, gl.d)("pointerdown", (ii => {
          const ui = ii.target;
          null !== ui && void 0 !== ui && ui.closest(".ShopItem") || gi(null)
        }))
      }), [qi]);
      const Hi = ii => {
          Si((ui => ({
            ...ui,
            ...ii
          })))
        },
        Ei = ii => {
          var ui;
          clearTimeout(null === (ui = Gi.onBoughtInfo) || void 0 === ui ? void 0 : ui.timeout);
          const Ui = setTimeout((() => {
            Hi({
              onBoughtInfo: null
            })
          }), nl.e);
          Pi.current = ii, Hi({
            onBoughtInfo: {
              text: ii,
              timeout: Ui,
              categoryKey: Di.current
            }
          })
        },
        fi = ii => {
          const ui = Iv(ii, Gi, !0);
          return (0 === Object.keys(ui.shopInfo).length || ti.current && !(0, TI.n)(ui.shopInfo)) && Zi.h.closePage(zi.r.SHOP), {
            ...ui,
            userInputsPerItem: vv(ui.shopInfo, Gi.shopInfo, Gi.userInputsPerItem, Ri, Wi)
          }
        },
        Ni = () => {
          var ii;
          return null !== (ii = Oi.current) && void 0 !== ii ? ii : Gi
        },
        yi = ii => {
          const ui = Ni(),
            Ui = Iv(ii, ui, !1);
          Oi.current = Ui, ci(), (0, gI.d)(Ui.shopInfo, si.current.currencyAmounts);
          const ei = Ui.redDotInfo.anyCategoryHasRedDots();
          ei !== ui.redDotInfo.anyCategoryHasRedDots() && pR.h.dS("showShopIconRedDot", ei, !0)
        },
        Ki = () => {
          const ii = Oi.current;
          null !== ii && (Oi.current = null, Si((ui => {
            const Ui = vv(ii.shopInfo, ui.shopInfo, ui.userInputsPerItem, Ri, Wi);
            return {
              ...ui,
              ...ii,
              userInputsPerItem: Ui
            }
          })))
        },
        {
          schedulePremount: ci,
          itemsToDraw: oi
        } = function(ii, ui) {
          const Ui = (0, ei.useRef)(null),
            Ri = (0, ei.useRef)(null),
            Wi = (0, zR.i)("connectedGame", (ii => ii.gameNameWithVariation)),
            mi = (0, ei.useRef)(Wi),
            li = (0, ei.useRef)(0),
            [Gi, Ii] = (0, ei.useState)(null),
            vi = (0, ei.useRef)(null);
          var Si;
          mi.current !== Wi && (mi.current = Wi, li.current++, Ui.current = null, null === (Si = vi.current) || void 0 === Si || Si.call(vi), vi.current = null);
          const Pi = Gi === li.current;
          return (0, ei.useEffect)((() => () => {
            var ii;
            null === (ii = vi.current) || void 0 === ii || ii.call(vi)
          }), []), (0, ei.useEffect)((() => {
            const ui = Ri.current;
            if (ii || null === ui) return;
            (0, XR.i)(ui), document.activeElement instanceof HTMLElement && ui.contains(document.activeElement) && document.activeElement.blur();
            const Ui = ui.closest(".ShopItemsWrapper");
            null !== Ui && (Ui.scrollTop = 0)
          }), [ii]), (0, ei.useLayoutEffect)((() => {
            Pi && ui()
          }), [Pi]), {
            schedulePremount: () => {
              if (Pi || null !== vi.current || !(0, Sv.c)()) return;
              const ii = li.current;
              vi.current = (0, Sv.f)((() => {
                Ii(ii)
              }))
            },
            itemsToDraw: (ui, Wi) => {
              if (null !== Ui.current && (!ui || !ii)) return Ui.current;
              if (!ii && (!ui || !Pi)) return null;
              const mi = (0, ei.cloneElement)(Wi(), {
                ref: Ri
              });
              return Ui.current = mi, mi
            }
          }
        }(ui, Ki),
        Fi = (ii, ui, Ui) => {
          const ei = Gi.selectedCategoryKey,
            Ri = mv(ei, ii),
            Wi = null !== Ui && void 0 !== Ui ? Ui : Gi.userInputsPerItem[Ri],
            mi = {
              categoryKey: ei,
              itemKey: ii,
              userInput: Wi
            };
          if (Di.current = ei, ui.isRewardedAd) {
            if (Date.now() - Xi.current < 5e3) return;
            (0, Le.fb)((() => {
              var Ui, ei, Wi;
              console.log("bought rewarded ad");
              const li = Oi.current,
                Gi = (null !== li && void 0 !== li ? li : si.current).shopInfo,
                Ii = mi.categoryKey ? null === (Ui = Gi[mi.categoryKey]) || void 0 === Ui ? void 0 : Ui.items[ii] : null;
              if (!Ii || !Ii.isRewardedAd) return void console.warn("Shop item no longer valid or a rewarded ad, early out");
              if (!((null === (ei = ui.userInput) || void 0 === ei ? void 0 : ei.type) === (null === Ii || void 0 === Ii || null === (Wi = Ii.userInput) || void 0 === Wi ? void 0 : Wi.type))) return void console.warn("Shop item input type changed, early out");
              const {
                shopInfo: Si,
                userInputsPerItem: Pi
              } = si.current, Di = Ai.current;
              mi.userInput = (null === li ? Pi : vv(li.shopInfo, Si, Pi, Di.playerIds, Di.localPlayerId))[Ri], vi.gameBridge.send("buyShopItem", mi), ui.onBoughtMessage && Ei(ui.onBoughtMessage)
            })), Xi.current = Date.now()
          } else {
            vi.gameBridge.send("buyShopItem", mi), Hi({
              awaitingPurchase: !0
            }), clearTimeout(Yi.current), Yi.current = setTimeout((() => {
              di.current = null, Hi({
                awaitingPurchase: !1
              })
            }), 1e3);
            const ii = (0, Dl.c)(ui, Wi);
            if (di.current = null, !isNaN(ii) && (0, nl.l)(Gi.currencyAmounts, ui.currency)) {
              0 !== ii && (di.current = {
                currency: ui.currency,
                amountBefore: Gi.currencyAmounts[ui.currency].amount
              });
              const Ui = {
                ...Gi.currencyAmounts
              };
              Ui[ui.currency].amount -= ii, Hi({
                currencyAmounts: Ui
              })
            }
            ui.onBoughtMessage && Ei(ui.onBoughtMessage)
          }
        },
        xi = (ii, ui) => {
          if (null === ui || !ii.shopInfo[ui]) return ii;
          let Ui = ii.redDotInfo;
          return Ui.categoryHasRedDot(ui) && (Ui.updateCategoryRedDot(ui, !1), Ui = Ui.shallowCopy()), {
            ...ii,
            selectedCategoryKey: ui,
            redDotInfo: Ui
          }
        },
        ai = ii => {
          Ki(), Si((ui => xi(ui, ii)))
        };
      (0, Qi.h)(rl.m, (() => {
        Ki(), Si((ii => {
          const ui = (0, rl.p)((0, TI.i)(ii.shopInfo), ii.selectedCategoryKey, (ui => (0, rl.j)(ii.shopInfo[ui].items)));
          return ui === ii.selectedCategoryKey ? ii : xi(ii, ui)
        }))
      })), (0, Qi.h)("showShopFromServer", (ii => {
        let {
          toggle: Ui,
          jW: ei
        } = ii;
        const Ri = 0 !== Object.keys(Ni().shopInfo).length;
        ei && ai(ei), !Ri || Ui && ui ? Zi.h.closePage(zi.r.SHOP) : Zi.h.openPage(zi.r.SHOP)
      })), (0, Qi.h)(nl.n, (ii => {
        ai(ii), Zi.h.openPage(zi.r.SHOP)
      })), (0, Qi.h)("closeShopOnDamaged", (() => {
        ui && Zi.h.close()
      })), (0, Qi.h)("overShopInfo", (ii => {
        Ei(ii)
      })), (0, li.k)("currencyAmounts", (ii => {
        var ui;
        const Ui = di.current;
        Ui && (null === ii || void 0 === ii || null === (ui = ii[Ui.currency]) || void 0 === ui ? void 0 : ui.amount) === Ui.amountBefore ? Hi({
          currencyAmounts: ii
        }) : (di.current = null, Hi({
          currencyAmounts: ii,
          awaitingPurchase: !1
        }))
      })), (0, li.k)("shopInfo", (ii => {
        ui ? Hi({
          ...fi(ii),
          awaitingPurchase: !1
        }) : yi(ii)
      })), (0, ei.useLayoutEffect)((() => {
        ui && (ti.current = (0, TI.n)(Ni().shopInfo), Ki())
      }), [ui]);
      const Ai = (0, ei.useRef)({
        playerIds: Ri,
        localPlayerId: Wi
      });
      (0, ei.useEffect)((() => {
        Ai.current.playerIds === Ri && Ai.current.localPlayerId === Wi || (Ai.current = {
          playerIds: Ri,
          localPlayerId: Wi
        }, ui ? Si((ii => {
          const ui = fi(ii.shopInfo);
          return {
            ...ii,
            ...ui
          }
        })) : yi(Ni().shopInfo))
      }), [Ri, Wi]);
      const Mi = Gi.selectedCategoryKey,
        bi = (0, NG.d)(),
        Ji = (ii, ui) => (0, nl.i)(Gi.currencyAmounts, ii, ui),
        wi = (ii, ui) => {
          var Ui, ei, Ri;
          const Wi = mv(Mi, ii),
            mi = Gi.shopInfo[Mi].items[ii],
            li = bi ? mi : function(ii) {
              var ui, Ui, ei, Ri, Wi;
              const mi = ii.ifHyperRankUnsold;
              if (!mi) return ii;
              return {
                ...ii,
                canBuy: null !== (ui = mi.canBuy) && void 0 !== ui ? ui : ii.canBuy,
                buyButtonText: null !== (Ui = mi.buyButtonText) && void 0 !== Ui ? Ui : ii.buyButtonText,
                customTitle: null !== (ei = mi.customTitle) && void 0 !== ei ? ei : ii.customTitle,
                description: null !== (Ri = mi.description) && void 0 !== Ri ? Ri : ii.description,
                hidden: null !== (Wi = mi.hidden) && void 0 !== Wi ? Wi : ii.hidden
              }
            }(mi);
          if (li.hidden) return null;
          const Ii = Gi.userInputsPerItem[Wi],
            vi = (0, Dl.c)(li, Ii),
            Si = Ji(li, vi),
            Pi = li.enchant,
            Di = Pi ? (0, yU.tb)(null !== (Ui = li.customTitle) && void 0 !== Ui ? Ui : ii, {
              colour: yU.hb[Pi.tier]
            }) : null !== (ei = li.customTitle) && void 0 !== ei ? ei : ii,
            Zi = ui => {
              const Ui = null !== ui && void 0 !== ui ? ui : Ii,
                ei = void 0 !== ui ? (0, Dl.c)(li, ui) : vi;
              Ji(li, ei) && null !== Ui && Fi(ii, li, ui);
              let Ri = Gi.redDotInfo;
              Ri.itemHasRedDot(Mi, ii) && (Ri.updateItemRedDot(Mi, ii, !1), Ri = Ri.shallowCopy()), Hi({
                redDotInfo: Ri
              })
            };
          return li.hyperRankOffer && !li.userInput ? (0, dU.jsx)(ql.c, {
            title: Di,
            buttonText: li.buyButtonText,
            onClick: () => {
              Zi()
            }
          }, Wi) : (0, dU.jsxs)(qe.e, {
            level: 3,
            size: "medium",
            interactive: !li.userInput && Si,
            className: te()("ShopItem", {
              ShopItemNoInput: !li.userInput,
              ShopItemNoInputCanBuy: !li.userInput && Si,
              ShopItemNoInputSelected: li.isSelected,
              ShopItemEnchant: !!Pi
            }),
            "data-pad-focusable": !li.userInput || void 0,
            "data-pad-unavailable": !li.userInput && !Si || void 0,
            "data-pad-repeat": null !== (Ri = (0, rl.d)(li)) && void 0 !== Ri ? Ri : void 0,
            "data-pad-repeat-wait": Gi.awaitingPurchase || void 0,
            onClick: () => {
              if (Pi && ri.current) {
                if (qi !== Wi) return void gi(Wi);
                gi(null)
              }
              li.userInput || Zi()
            },
            onPointerDown: ii => {
              Pi && (ri.current = (0, Xl.n)(ii))
            },
            onPointerEnter: ii => {
              Pi && !(0, Xl.n)(ii) && gi(Wi)
            },
            onPointerLeave: ii => {
              Pi && !(0, Xl.n)(ii) && gi((ii => ii === Wi ? null : ii))
            },
            style: {
              zIndex: Object.keys(Gi.shopInfo[Mi].items).length - ui
            },
            children: [Gi.redDotInfo.itemHasRedDot(Mi, ii) && (0, dU.jsx)(Ol.b, {
              top: "-6px",
              right: "-6px"
            }), li.badge && (0, dU.jsx)("div", {
              className: "ShopBadgeContainer",
              children: (0, dU.jsx)("div", {
                className: te()("ShopBadgeMain", li.badge.type),
                children: (0, dU.jsx)(Tl.b, {
                  text: li.badge.text
                })
              })
            }), (0, dU.jsx)("div", {
              className: "ShopItemLeft",
              children: li.image && (0, dU.jsx)(dl, {
                item: li,
                size: {
                  width: 5,
                  height: 4.8
                }
              })
            }), (0, dU.jsxs)("div", {
              className: "ShopItemRight",
              children: [(0, dU.jsxs)("div", {
                className: "ShopItemHeader",
                children: [(0, dU.jsx)("div", {
                  className: "ShopItemHeaderTitle",
                  children: (0, dU.jsx)(Tl.b, {
                    text: Di
                  })
                }), (0, dU.jsx)("div", {
                  className: "ShopItemHeaderDescription",
                  children: (0, dU.jsx)(Tl.b, {
                    text: li.description
                  })
                })]
              }), li.userInput && (0, dU.jsxs)("div", {
                className: "ShopItemInputsContainer",
                onClick: ii => {
                  ii.stopPropagation()
                },
                children: [(0, dU.jsx)(Zv, {
                  item: li,
                  currInput: Ii,
                  updateInput: ui => {
                    ((ii, ui, Ui) => {
                      const ei = mv(ii, ui),
                        Ri = {
                          ...Gi.userInputsPerItem
                        };
                      Ri[ei] = Ui, Hi({
                        userInputsPerItem: Ri
                      })
                    })(Mi, ii, ui)
                  },
                  onSubmit: ii => {
                    Zi(ii)
                  }
                }), ("dropdown" !== li.userInput.type || !li.userInput.autoSubmit) && (0, dU.jsx)(PU.e, {
                  className: "ItemCostButton",
                  disabled: !Si && null !== Ii,
                  onClick: () => {
                    Zi()
                  },
                  children: (0, dU.jsx)(Dv, {
                    item: li,
                    cost: vi,
                    currencyAmounts: Gi.currencyAmounts
                  })
                })]
              })]
            }), !li.userInput && (0, dU.jsx)("div", {
              className: "ShopItemNoInputCost",
              children: (0, dU.jsx)(Dv, {
                item: li,
                cost: vi,
                currencyAmounts: Gi.currencyAmounts
              })
            }), Pi && qi === Wi && (0, dU.jsxs)(qe.e, {
              level: 2,
              surface: "page",
              className: "ShopItemEnchantInfo SmallTextBold",
              children: [(0, dU.jsx)(Tl.b, {
                text: Di
              }), (0, dU.jsx)("div", {
                className: "ShopItemEnchantInfoDescription",
                children: (0, dU.jsx)(Tl.b, {
                  text: (0, Zl.e)("", Pi.enchantments, Pi.enchantmentData)
                })
              })]
            })]
          }, Wi)
        },
        Bi = function(ii) {
          for (const ui in ii)
            if (ii[ui].smp) return !0;
          return !1
        }(Gi.shopInfo),
        Li = Ll(Gi.shopInfo, Mi),
        Ci = function(ii, ui) {
          var Ui;
          return !!ui && !(null === (Ui = ii[ui]) || void 0 === Ui || !Ui.loadout)
        }(Gi.shopInfo, Mi),
        iu = () => {
          (0, jl.f)({
            page: (0, jl.d)(),
            source: "shop"
          })
        },
        uu = (0, TI.n)(Gi.shopInfo),
        Uu = uu && ui,
        eu = () => {
          var ii;
          return (0, dU.jsxs)(dU.Fragment, {
            children: [(null === (ii = Gi.shopInfo[Mi]) || void 0 === ii ? void 0 : ii.description) && (0, dU.jsx)(qe.e, {
              level: 2,
              surface: "raised",
              className: "ShopCategoryDescription",
              children: (0, dU.jsx)(Tl.b, {
                text: Gi.shopInfo[Mi].description
              })
            }), oi(null === Oi.current, (() => {
              var ii;
              return (0, dU.jsx)("div", {
                className: "ShopItems",
                "data-pad-initial-area": !0,
                children: (0, nl.o)(null === (ii = Gi.shopInfo[Mi]) || void 0 === ii ? void 0 : ii.items).map(((ii, ui) => wi(ii, ui)))
              })
            }))]
          })
        },
        Ru = (0, dU.jsx)("div", {
          className: te()("ShopOnBoughtInfo", {
            ShopOnBoughtInfoShow: null !== Gi.onBoughtInfo
          }),
          children: (0, dU.jsx)(Tl.b, {
            text: Pi.current
          })
        });
      return (0, dU.jsxs)(Sl.b, {
        className: te()("Menu ShopBody", {
          ShopBodyBedwars: Uu
        }),
        show: ui,
        children: [Uu && Gi.shopInfo[Mi] && (0, dU.jsx)(ev, {
          shopInfo: Gi.shopInfo,
          selectedCategoryKey: Mi,
          selectCategory: ai,
          buy: Fi,
          canAfford: Ji,
          currencyAmounts: Gi.currencyAmounts,
          awaitingPurchase: Gi.awaitingPurchase,
          message: Ru,
          renderCategoryRows: eu,
          manageLobby: mi ? iu : null
        }), 0 !== Object.keys(Gi.shopInfo).length && !uu && (0, dU.jsxs)(dU.Fragment, {
          children: [(0, dU.jsxs)("div", {
            className: "MenuSideBar",
            children: [(0, dU.jsx)(tl.c, {
              items: iI(Gi.shopInfo).map((ii => {
                var ui;
                return ii === pG ? {
                  id: ii,
                  title: Ui("loadoutShop:title"),
                  redDot: !1
                } : {
                  id: ii,
                  title: Ui(null !== (ui = Gi.shopInfo[ii].customTitle) && void 0 !== ui ? ui : ii),
                  redDot: Gi.redDotInfo.categoryHasRedDot(ii)
                }
              })),
              link: mi ? {
                faIcon: "users-gear",
                title: Ui("lobbyManageEntry:manageLobby"),
                onClick: iu
              } : void 0,
              selectedItemId: Ci ? pG : Mi,
              onClick: ii => {
                ii !== pG ? ai(ii) : Ci || ai(LG(Gi.shopInfo)[0].categoryKey)
              },
              padStartsOnTab: (0, rl.g)(Mi)
            }), (0, dU.jsx)("div", {
              className: "MenuSideBarFooter",
              children: Gi.currencyAmounts && Object.keys(Gi.currencyAmounts).map((ii => {
                const Ui = Gi.currencyAmounts[ii];
                return Ui.hidden ? null : (0, dU.jsx)(Rv, {
                  currency: ii,
                  info: Ui,
                  smaller: ki,
                  show: ui
                }, ii)
              }))
            })]
          }), (0, dU.jsxs)("div", {
            className: "MenuBody ShopMenuBody",
            "data-pad-tab-panel": !0,
            children: [Bi && (0, dU.jsx)(JG, {
              show: ui,
              shopInfo: Gi.shopInfo,
              selectedCategoryKey: Mi,
              buy: (ii, ui, Ui) => {
                Fi(ii, ui, Ui)
              },
              canAfford: Ji,
              message: Gi.onBoughtInfo
            }), Ci && ui && (0, dU.jsxs)(dU.Fragment, {
              children: [Ru, (0, dU.jsx)(ZI, {
                shopInfo: Gi.shopInfo,
                selectedCategoryKey: Mi,
                selectCategory: ai,
                buy: Fi,
                canAfford: Ji,
                currencyAmounts: Gi.currencyAmounts
              })]
            }), null === Li && !Ci && (0, dU.jsxs)(dU.Fragment, {
              children: [Ru, (0, dU.jsx)("div", {
                className: "ShopItemsWrapper",
                children: (0, dU.jsx)("div", {
                  className: "ShopItemsInner",
                  children: eu()
                })
              })]
            })]
          })]
        })]
      })
    }));

    function Dv(ii) {
      let {
        item: ui,
        cost: Ui,
        currencyAmounts: ei
      } = ii;
      const Ri = !isNaN(Ui) && 0 !== Ui && (0, nl.l)(ei, ui.currency);
      let Wi = null;
      return ui.buyButtonText ? Wi = ui.buyButtonText : Ri ? (Wi = Ui, ui.sell && (Wi = -1 * Ui), Wi = Wi.toString()) : 0 === Ui ? Wi = "Free" : ui.isRewardedAd && (Wi = "Watch ad"), (0, Yi.C)(Wi) || " " === Wi ? null : (0, dU.jsxs)("div", {
        className: "BuyItemCostAndIcon",
        children: [Ri && (0, dU.jsx)("div", {
          style: {
            color: ei[ui.currency].iconColour
          },
          className: "BuyItemIcon",
          children: (0, dU.jsx)(GI, {
            iconName: ei[ui.currency].icon
          })
        }), (0, dU.jsx)("div", {
          className: "BuyItemCost",
          children: (0, dU.jsx)(Tl.b, {
            text: Wi
          })
        })]
      })
    }

    function Zv(ii) {
      let {
        item: ui,
        currInput: Ui,
        updateInput: Ri,
        onSubmit: Wi
      } = ii;
      const {
        t: mi
      } = (0, Ii.H)(), li = (0, ei.useRef)(null);
      if ((0, ei.useEffect)((() => {
          const ii = li.current;
          ii && ii.value !== Ui && document.activeElement !== ii && (ii.value = null !== Ui && void 0 !== Ui ? Ui : "")
        }), [Ui]), !ui.userInput) return null;
      let vi = ui.userInput;
      if (Gi.featureFlags.sanitizeShopInput && "text" === ui.userInput.type && (vi = {
          type: "number",
          placeholderText: "Numbers Only"
        }), "text" === vi.type || "number" === vi.type) {
        var Si, Pi;
        console.assert(void 0 !== Ui, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(ui)}`);
        const ii = "text" === vi.type && vi.wordCharsOnly;
        return (0, dU.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputTextWrapper",
          children: (0, dU.jsx)(XU.c, {
            className: "ShopItemUserInputText",
            placeholderText: mi(vi.placeholderText),
            defaultValue: Ui,
            domRef: li,
            onValueChange: (ui, Ui) => {
              !0 === ii && (ui = (0, Zu.db)(ui)), li.current.value = ui, Ri(ui)
            },
            onEnter: Wi,
            type: vi.type
          }, (null !== (Si = vi.initialValue) && void 0 !== Si ? Si : "") + (null !== (Pi = vi.placeholderText) && void 0 !== Pi ? Pi : ""))
        })
      }
      if ("dropdown" === vi.type) {
        console.assert(void 0 !== Ui, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(ui)}`);
        const ii = vi.autoSubmit;
        return (0, dU.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputDropdown",
          children: (0, dU.jsx)(XR.e, {
            revealOnOpen: !0,
            options: vi.dropdownOptions.map((ii => (0, Dl.e)(ii))),
            value: Ui,
            onChange: ui => {
              let {
                value: Ui
              } = ui;
              Ri(Ui), ii && Wi(Ui)
            }
          })
        })
      }
      return "player" === vi.type ? (0, dU.jsx)(Xv, {
        userInput: vi,
        currInput: Ui,
        updateInput: Ri
      }) : "color" === vi.type ? (0, dU.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputColor",
        children: (0, dU.jsx)("input", {
          type: "color",
          value: Ui,
          onChange: ii => {
            Ri(ii.target.value)
          }
        })
      }) : null
    }

    function Xv(ii) {
      let {
        userInput: ui,
        currInput: Ui,
        updateInput: ei
      } = ii;
      const Ri = (0, zR.j)("players"),
        Wi = (0, zR.j)("hiddenPlayerNames"),
        mi = (0, Dl.h)(Ri.ids, Ri.localId, ui);
      return (0, dU.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputDropdown",
        children: (0, dU.jsx)(XR.e, {
          revealOnOpen: !0,
          options: mi.map((ii => {
            const {
              name: ui
            } = Ri.byId[ii];
            return {
              value: ii,
              label: null === ui ? "" : (0, hl.i)(ui, Wi)
            }
          })),
          value: Ui,
          onChange: ii => {
            let {
              value: ui
            } = ii;
            ei(ui)
          }
        })
      })
    }

    function Qv(ii) {
      let {
        ids: ui
      } = ii;
      return ui
    }

    function zv(ii) {
      let {
        localId: ui
      } = ii;
      return ui
    }
    var Yv = Ui(39367),
      dv = Ui(39098);
    const sv = (0, ei.lazy)((() => Promise.resolve().then((() => Ui(7509))).then((ii => ii.inGameUiLoaded().then((() => ({
        default: ii.Lobbyleaderboard
      }))))))),
      Ov = (0, ei.lazy)((() => Ui.e(326).then((() => Ui(44554))).then((ii => ({
        default: ii.LobbyManageView
      })))));

    function tv(ii) {
      let {
        show: ui
      } = ii;
      return ui ? (0, dU.jsx)(Tv, {}) : null
    }

    function Tv() {
      const {
        t: ii
      } = (0, Ii.H)(), ui = (0, kl.b)(), Ui = (0, li.o)("lobbyTeamColumns"), [Ri, Wi] = (0, ei.useState)(Ui ? "teams" : "lobby"), mi = [{
        value: "lobby",
        icon: "trophy",
        label: ii(Ui ? "lobbyManage:allStats" : "general:lobby")
      }];
      return Ui && mi.unshift({
        value: "teams",
        icon: "user-group",
        label: ii("lobbyManage:teams")
      }), (0, dU.jsxs)(ei.Suspense, {
        fallback: (0, dU.jsx)("div", {
          className: "LobbyLeaderboardLoading",
          children: (0, dU.jsx)(ZU.e, {})
        }),
        children: [ui && (0, dU.jsx)(Ov, {
          leaderboard: (0, dU.jsx)(sv, {})
        }), !ui && (0, dU.jsxs)(SU.c, {
          bleed: !0,
          children: [(0, dU.jsx)(dv.d, {
            tabs: mi,
            value: Ri,
            ariaLabel: ii("general:lobby"),
            onChange: Wi
          }), (0, dU.jsxs)("div", {
            className: "LobbyLeaderboardPage",
            "data-pad-tab-panel": !0,
            children: [(0, dU.jsx)(Yv.c, {}), (0, dU.jsx)(sv, {
              fillsPage: !0,
              teamColumns: "teams" === Ri ? Ui : null
            })]
          })]
        })]
      })
    }
    var qv = Ui(4733);
    const hv = (0, qv.d)() ? {
      Label: (0, ei.lazy)((() => Promise.all([Ui.e(315), Ui.e(309), Ui.e(313), Ui.e(317), Ui.e(350), Ui.e(351)]).then((() => Ui(44522))).then((ii => ({
        default: ii.AchievementsTabLabel
      }))))),
      Shown: (0, ei.lazy)((() => Promise.all([Ui.e(315), Ui.e(309), Ui.e(313), Ui.e(317), Ui.e(350), Ui.e(351)]).then((() => Ui(44522))).then((ii => ({
        default: ii.AchievementsTabShown
      })))))
    } : null;
    const gv = hv && {
      Label: function(ii) {
        let {
          nameClassName: ui,
          short: Ui
        } = ii;
        const {
          Label: Ri
        } = hv;
        return (0, dU.jsx)(ei.Suspense, {
          fallback: null,
          children: (0, dU.jsx)(Ri, {
            nameClassName: ui,
            short: Ui
          })
        })
      },
      Shown: function(ii) {
        let {
          children: ui
        } = ii;
        const {
          Shown: Ui
        } = hv;
        return (0, dU.jsx)(ei.Suspense, {
          fallback: ui,
          children: (0, dU.jsx)(Ui, {
            children: ui
          })
        })
      }
    };
    var rv = Ui(6437),
      kv = Ui(39119),
      jv = Ui(424),
      nv = Ui(4789),
      Vv = Ui(4776),
      Hv = Ui(5981),
      Ev = Ui(4460),
      fv = Ui(7470),
      Nv = Ui(1155),
      yv = Ui(39369);
    const Kv = {
      radius: 50,
      min: 36,
      max: 70
    };

    function cv() {
      const {
        userContext: ii
      } = (0, Wi.d)(), ui = (0, ei.useRef)(null), Ui = (0, Hv.e)("pauseMenu"), Ri = (0, Nv.f)("(max-aspect-ratio: 2/3)"), [mi, li] = (0, ei.useState)(!1), Gi = (0, fv.b)(), Ii = (0, ei.useMemo)((() => {
        var ui;
        return {
          name: ii === Gu.NULL_USER_CONTEXT ? "" : ii.getPlayerName(),
          ranks: ii.getPlayerRanks(),
          nameColour: null !== (ui = ii.getPlayerCosmetics().nameColour) && void 0 !== ui ? ui : jv.d
        }
      }), [ii]), vi = ii.getPlayerCosmetics(), Si = JSON.stringify(vi);
      (0, ei.useEffect)((() => {
        var ii;
        null !== (ii = ui.current) && void 0 !== ii && ii.isReady() && ui.current.setAllCosmetics(vi)
      }), [Si]);
      const Pi = (0, dU.jsx)("div", {
        className: "PauseMenuCharacterFallback",
        children: (0, dU.jsx)(Ev.b, {
          cosmetics: vi
        })
      });
      if (Ui || mi) return (0, dU.jsx)("div", {
        className: "PauseMenuCharacter",
        children: Pi
      });
      const Di = Ri ? void 0 : Kv;
      return Gi ? (0, dU.jsx)("div", {
        className: "PauseMenuCharacter",
        children: (0, dU.jsx)(Vv.b, {
          ref: ui,
          owner: "pauseMenu",
          nametag: Ii,
          zoom: Di,
          loadingOutfit: vi,
          still: !(0, yv.A)(vi),
          onReady: () => {
            ui.current.setAllCosmetics(vi)
          },
          onSetupFailed: () => {
            li(!0)
          }
        })
      }) : (0, dU.jsx)("div", {
        className: "PauseMenuCharacter",
        children: (0, dU.jsx)(il.c, {
          zoom: Di,
          outfit: (0, nv.w)(vi, void 0)
        })
      })
    }
    var ov = Ui(1360),
      Fv = Ui(4056),
      xv = Ui(1378);

    function av() {
      const {
        t: ii
      } = (0, Ii.H)();
      return (0, di.isDiscordClient)() ? (0, dU.jsx)(PU.N, {
        onClick: () => {
          (0, Le.q)()
        },
        children: (0, dU.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, dU.jsx)(DU.e, {
            name: "right-from-bracket"
          }), ii("settingsMenu:exitGame")]
        })
      }) : null
    }

    function Av() {
      const {
        t: ii
      } = (0, Ii.H)(), {
        userContext: ui,
        isUserContextUpdating: Ui
      } = (0, Wi.d)(), ei = (0, HU.j)({
        enabled: !Ui && !ui.isLoggedIn()
      });
      return null === ei || 0 === ei.length ? null : (0, dU.jsx)(PU.e, {
        padKey: "pauseMenu-login",
        touchPressOn: "pointerup",
        onClick: () => {
          Zi.h.openAccountSettings()
        },
        children: (0, dU.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, dU.jsx)(DU.e, {
            name: "triangle-exclamation"
          }), ii("auth:login")]
        })
      })
    }

    function Mv() {
      const {
        t: ii
      } = (0, Ii.H)(), {
        userContext: ui,
        isUserContextUpdating: Ui
      } = (0, Wi.d)();
      if ((0, VU.i)(), Ui) return null;
      const {
        onPointerDownCapture: ei,
        onClick: Ri
      } = (0, VU.c)(ui, {
        holdsPress: !1
      });
      return (0, dU.jsx)(PU.e, {
        padKey: "pauseMenu-profile",
        onPointerDown: ei,
        touchPressOn: "pointerup",
        onClick: Ri,
        children: (0, dU.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, dU.jsx)(DU.e, {
            name: "user"
          }), (0, dU.jsx)("span", {
            className: "PauseMenuIconName",
            children: ii("general:profile")
          })]
        })
      })
    }

    function bv() {
      const {
        userContext: ii
      } = (0, Wi.d)(), ui = ii.getPlayerCosmetics().profileEffect, Ui = ui ? Fv.f[ui] : void 0;
      return (0, dU.jsxs)("div", {
        className: "PauseMenuHubBackdrop",
        "aria-hidden": "true",
        children: [Ui && (0, dU.jsx)(Ui, {
          simple: !0
        }), (0, xv.d)().motion && (0, dU.jsx)(ov.e, {
          className: "PauseMenuHubSnowfall"
        })]
      })
    }
    var Jv = Ui(4578),
      wv = Ui(39373);

    function Bv(ii) {
      let {
        canInvite: ui
      } = ii;
      const {
        t: Ui
      } = (0, Ii.H)(), {
        shownLobbyName: ei
      } = (0, zR.j)("connectedGame"), Ri = (0, wv.d)();
      return (0, dU.jsxs)("div", {
        className: "PauseMenuHeaderRow",
        children: [(0, dU.jsx)(pv, {
          gameTitle: Ri,
          lobbyName: ei
        }), ui && (0, dU.jsxs)(PU.U, {
          className: "PauseMenuHeaderInvite",
          showPress: !0,
          touchPressOn: "pointerup",
          padKey: "pauseMenu-invite",
          onClick: Jv.f,
          children: [(0, dU.jsx)(DU.e, {
            name: "user-plus"
          }), Ui("general:invite")]
        })]
      })
    }

    function pv(ii) {
      let {
        gameTitle: ui,
        lobbyName: Ui
      } = ii;
      const Ri = (0, ei.useRef)(null),
        [Wi, mi] = (0, ei.useState)("closed"),
        [li, Gi] = (0, ei.useState)(!1);
      (0, ei.useLayoutEffect)((() => {
        const ii = Ri.current,
          ui = new ResizeObserver((() => {
            const ui = Array.from(ii.children).some((ii => ii.scrollWidth > ii.clientWidth));
            Gi(ui), ui || mi("closed")
          }));
        return ui.observe(ii), () => {
          ui.disconnect()
        }
      }), [ui, Ui]);
      const Ii = "closed" !== Wi && li;
      return (0, dU.jsxs)("div", {
        className: te()("PauseMenuGameNames", {
          Expandable: li
        }),
        ...li ? (0, PU.cb)() : {},
        "aria-expanded": li ? "open" === Wi : void 0,
        onClick: li ? () => {
          mi("open" === Wi ? "closing" : "open")
        } : void 0,
        children: [(0, dU.jsxs)("div", {
          ref: Ri,
          className: "PauseMenuHeaderSubtitle",
          "aria-hidden": "open" === Wi || void 0,
          children: [(0, dU.jsxs)("div", {
            className: "PauseMenuHeaderGame",
            children: [null === ui && (0, dU.jsx)(ZU.e, {}), ui]
          }), Ui && (0, dU.jsxs)(dU.Fragment, {
            children: [(0, dU.jsx)("div", {
              className: "PauseMenuHeaderSpacer"
            }), (0, dU.jsx)("div", {
              className: "PauseMenuHeaderLobby",
              children: Ui
            })]
          })]
        }), Ii && (0, dU.jsxs)("div", {
          className: te()("PauseMenuGameNamesFull", {
            Closing: "closing" === Wi
          }),
          onAnimationEnd: () => {
            "closing" === Wi && mi("closed")
          },
          children: [(0, dU.jsxs)("div", {
            children: [null === ui && (0, dU.jsx)(ZU.e, {}), ui]
          }), Ui && (0, dU.jsx)("div", {
            className: "PauseMenuGameNamesFullLobby",
            children: Ui
          })]
        })]
      })
    }

    function Lv() {
      return (0, dU.jsx)("span", {
        className: "NewBadge",
        children: "NEW"
      })
    }

    function Cv() {
      const ii = (0, Ie.P)(),
        {
          view: ui
        } = (0, ER.B)();
      return {
        shown: (0, ER.s)(ui),
        badge: null !== ii && void 0 !== ii ? ii : "ready" === (null === ui || void 0 === ui ? void 0 : ui.kind) ? "dot" : null
      }
    }

    function iS(ii) {
      let {
        badge: ui
      } = ii;
      return (0, dU.jsxs)(dU.Fragment, {
        children: ["new" === ui && (0, dU.jsx)(Lv, {}), "dot" === ui && (0, dU.jsx)("span", {
          className: "StoreMenuDot"
        })]
      })
    }
    var uS = Ui(4524),
      US = Ui(4588),
      eS = Ui(4800),
      RS = Ui(7894);

    function WS(ii) {
      let {
        icon: ui,
        name: Ui,
        shortName: ei = Ui,
        padKey: Ri,
        className: Wi,
        analyticsClick: mi,
        onClick: li,
        badges: Gi,
        children: Ii
      } = ii;
      return (0, dU.jsx)(PU.U, {
        className: te()("PauseMenuIconButton", Wi),
        title: Ui,
        analyticsClick: mi,
        showPress: !0,
        touchPressOn: "pointerup",
        padKey: Ri,
        onClick: li,
        children: (0, dU.jsxs)("span", {
          className: "PauseMenuIconFace",
          children: [(0, dU.jsx)(DU.e, {
            name: ui
          }), ei && (0, dU.jsx)("span", {
            className: "PauseMenuIconName",
            children: (0, dU.jsx)("span", {
              children: ei
            })
          }), Ii, Gi && (0, dU.jsx)("span", {
            className: "PauseMenuIconBadges",
            children: Gi
          })]
        })
      })
    }

    function mS(ii) {
      let {
        labelled: ui,
        open: Ui,
        children: Ri
      } = ii;
      const Wi = (0, ei.useRef)(null);
      return (0, ei.useLayoutEffect)((() => {
        if (ui || !Ui) return;
        const ii = Wi.current;
        let ei = 1;
        const Ri = new ResizeObserver((() => {
            const ui = ii.querySelectorAll(".PauseMenuIconButton");
            if (0 === ui.length || 0 === ii.clientWidth) return;
            const Ui = getComputedStyle(ui[0]),
              Ri = parseFloat(Ui.fontSize),
              Wi = parseFloat(Ui.paddingLeft) + parseFloat(Ui.paddingRight),
              mi = parseFloat(getComputedStyle(ui[0].querySelector(".PauseMenuIconFace")).columnGap),
              li = [];
            for (const ii of ui) {
              const ui = ii.querySelector(".PauseMenuIconName");
              if (!ui) continue;
              const Ui = ii.querySelector(".PauseMenuIconFace").firstElementChild.getBoundingClientRect().width;
              li.push({
                box: ui,
                width: ui.firstElementChild.getBoundingClientRect().width / ei,
                room: ii.clientWidth - Wi - Ui - mi - 1
              })
            }
            let Gi = Math.max(Math.min(1, RS.b.minText / Ri), Math.min(1, ...li.map((ii => ii.room / ii.width))));
            const Ii = (0, eS.e)() ? 1 : 4 / 3,
              vi = li.every((ii => ii.room / ii.width * Ii >= Gi));
            ii.dataset.iconWords = vi ? "shown" : "none", vi || (Gi = 1), Math.abs(Gi - ei) > .001 && (ei = Gi, ii.style.setProperty("--pauseMenuIconWordScale", String(ei)));
            for (const ii of li) {
              const ui = ii.width * ei - ii.room,
                Ui = vi && ui > .5;
              ii.box.toggleAttribute("data-scrolls", Ui), Ui && ii.box.style.setProperty("--pauseMenuIconWordShift", `${ui}px`)
            }
          })),
          mi = () => {
            Ri.disconnect(), Ri.observe(ii);
            for (const ui of ii.querySelectorAll(".PauseMenuIconFace > :first-child")) Ri.observe(ui)
          };
        mi();
        const li = new MutationObserver(mi);
        return li.observe(ii, {
          childList: !0,
          characterData: !0,
          subtree: !0
        }), document.fonts.addEventListener("loadingdone", mi), () => {
          Ri.disconnect(), li.disconnect(), document.fonts.removeEventListener("loadingdone", mi), delete ii.dataset.iconWords, ii.style.removeProperty("--pauseMenuIconWordScale")
        }
      }), [ui, Ui]), (0, dU.jsx)("div", {
        ref: Wi,
        className: te()("PauseMenuIconRow", {
          PauseMenuIconRowLabelled: ui
        }),
        children: Ri
      })
    }

    function lS(ii) {
      let {
        action: ui
      } = ii;
      const {
        isTouchScreen: Ui
      } = (0, Di.j)(["isTouchScreen"]), ei = (0, Ti.v)();
      return Ui && !ei ? null : (0, dU.jsx)(um.c, {
        className: "PauseMenuKey",
        noaAction: ui,
        padHidesKey: !0
      })
    }

    function GS(ii) {
      let {
        page: ui,
        icon: Ui,
        Button: ei = PU.e,
        className: Ri,
        title: Wi,
        analyticsClick: mi,
        padDefaultFocus: li,
        children: Gi
      } = ii;
      return (0, dU.jsx)(ei, {
        className: Ri,
        title: Wi,
        analyticsClick: mi,
        padDefaultFocus: li,
        padKey: `pauseMenu-${ui}`,
        touchPressOn: "pointerup",
        onClick: () => {
          Zi.h.openPage(ui)
        },
        children: (0, dU.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, dU.jsx)(DU.e, {
            name: Ui
          }), Gi]
        })
      })
    }

    function IS(ii) {
      let {
        page: ui,
        labelled: Ui = !1,
        ...ei
      } = ii;
      return Ui ? (0, dU.jsxs)(GS, {
        page: ui,
        icon: ei.icon,
        className: ei.className,
        title: ei.name,
        analyticsClick: ei.analyticsClick,
        children: [ei.name && (0, dU.jsx)("span", {
          className: "PauseMenuIconName",
          children: ei.name
        }), ei.children, ei.badges]
      }) : (0, dU.jsx)(WS, {
        ...ei,
        padKey: `pauseMenu-${ui}`,
        onClick: () => {
          Zi.h.openPage(ui)
        }
      })
    }

    function vS() {
      const {
        t: ii
      } = (0, Ii.H)(), ui = Cv();
      return ui.shown ? (0, dU.jsxs)(GS, {
        page: zi.r.COSMETIC_SHOP,
        icon: "store",
        Button: PU.F,
        children: [ii("store:title"), (0, dU.jsx)(iS, {
          badge: ui.badge
        })]
      }) : null
    }

    function SS(ii) {
      let {
        inGame: ui
      } = ii;
      const {
        t: Ui
      } = (0, Ii.H)();
      return (0, Wl.l)() ? (0, dU.jsx)(IS, {
        page: zi.r.SEASON_PASS,
        icon: "ticket-perforated",
        name: Ui("seasonPass:title"),
        shortName: Ui("seasonPass:titleShort"),
        className: te()({
          PauseMenuChristmasButton: !ui && (0, xv.d)().theme
        }),
        labelled: !ui
      }) : null
    }

    function PS() {
      const ii = (0, uS.t)().length > 0;
      return (0, dU.jsx)(Bv, {
        canInvite: ii
      })
    }

    function DS(ii) {
      let {
        inGame: ui,
        keyBadge: Ui
      } = ii;
      const {
        t: ei
      } = (0, Ii.H)(), Ri = !!(0, li.o)("canCustomiseChar");
      return ui && !Ri ? null : (0, dU.jsxs)(GS, {
        page: zi.r.CUSTOMISATION,
        icon: "shirt",
        children: [ei("general:customize"), Ui && (0, dU.jsx)(lS, {
          action: "OpenCharacterCustomization"
        })]
      })
    }

    function ZS() {
      const {
        t: ii
      } = (0, Ii.H)();
      return (0, US.d)() ? (0, dU.jsx)(WS, {
        icon: uS.n.icon,
        name: ii("general:lobby"),
        padKey: `pauseMenu-${zi.r.LOBBY_LEADERBOARD}`,
        onClick: uS.n.open
      }) : null
    }

    function XS() {
      const {
        t: ii
      } = (0, Ii.H)(), ui = (0, uS.w)();
      return null === ui ? null : (0, dU.jsx)(WS, {
        icon: uS.p.icon,
        name: ii("general:tasksAndLeaderboards"),
        shortName: ii("tasks" === ui ? "general:tasks" : "general:leaderboardShort"),
        padKey: "pauseMenu-tasks",
        onClick: uS.p.open
      })
    }

    function QS() {
      const {
        t: ii
      } = (0, Ii.H)(), ui = (0, uS.r)();
      return ui ? (0, dU.jsx)(WS, {
        icon: ui.icon,
        name: ii("general:codeEditor"),
        padKey: "pauseMenu-codeEditor",
        onClick: ui.open
      }) : null
    }
    var zS = Ui(4839),
      YS = Ui(39376);

    function dS(ii) {
      let {
        show: ui,
        open: Ui
      } = ii;
      const {
        t: ei
      } = (0, Ii.H)(), {
        gameState: Ri
      } = (0, Di.j)(["gameState"]), Wi = "inGame" === Ri, mi = gv && (0, dU.jsx)(IS, {
        page: zi.J,
        icon: "trophy",
        labelled: !Wi,
        children: (0, dU.jsx)(gv.Label, {
          nameClassName: "PauseMenuIconName",
          short: Wi
        })
      }), li = Ui && mi && gv && (0, dU.jsx)(gv.Shown, {
        children: mi
      });
      return (0, dU.jsxs)("div", {
        className: te()("PauseMenuScroll", {
          PauseMenuHub: !Wi
        }),
        style: ui ? void 0 : {
          display: "none"
        },
        children: [!Wi && (0, dU.jsx)(bv, {}), (0, dU.jsxs)("div", {
          className: "PauseMenu",
          children: [(0, dU.jsxs)("div", {
            className: "PauseMenuMain",
            children: [(0, dU.jsxs)("div", {
              className: "PauseMenuHeader",
              children: [(0, dU.jsxs)("div", {
                className: "PauseMenuHeaderLogo",
                children: [(0, dU.jsx)(ZU.e, {
                  showFace: !0,
                  loading: !1
                }), "bloxd.io"]
              }), Wi && Ui && (0, dU.jsx)(PS, {})]
            }), Wi && (0, dU.jsx)(PU.j, {
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              onClick: () => {
                Zi.h.close(), (0, hu.y)(hu.e), pR.h.dS(rv.e)
              },
              children: (0, dU.jsxs)("span", {
                className: "PauseMenuButtonLabel",
                children: [(0, dU.jsx)(DU.e, {
                  name: "play"
                }), ei("general:resume")]
              })
            }), Ui && (0, dU.jsx)(vS, {}), (0, dU.jsxs)(GS, {
              page: zi.r.SETTINGS,
              icon: "gear",
              className: "PauseMenuSettings",
              padDefaultFocus: !Wi,
              children: [ei("general:settings"), Ui && (0, dU.jsx)(lS, {
                action: "OpenSettingsPage"
              })]
            }), Wi && (0, dU.jsx)(kv.d, {
              className: "PauseMenuLeave",
              labelClassName: "PauseMenuButtonLabel"
            }), !Wi && (0, dU.jsx)(Av, {}), !Wi && (0, dU.jsx)(av, {}), (0, dU.jsxs)(mS, {
              labelled: !Wi,
              open: Ui,
              children: [!Wi && li, Wi && Gi.featureFlags.useSocialFeatures && (0, dU.jsx)(IS, {
                page: zi.r.SOCIAL,
                icon: "user-group",
                name: ei("socialBar:social"),
                analyticsClick: {
                  id: "social.open_menu",
                  value: "menu_tab"
                },
                badges: Ui && (0, dU.jsx)(zS.e, {})
              }), Ui && (0, dU.jsx)(SS, {
                inGame: Wi
              }), Wi && li, !Wi && (0, dU.jsx)(Mv, {}), (0, dU.jsx)(ZS, {}), Wi && (0, dU.jsx)(XS, {}), Wi && (0, dU.jsx)(QS, {})]
            })]
          }), (0, dU.jsxs)("div", {
            className: "PauseMenuPlayer",
            children: [ui && (0, dU.jsx)(cv, {}), (0, dU.jsx)(DS, {
              inGame: Wi,
              keyBadge: Ui
            })]
          })]
        })]
      })
    }
    const sS = (0, ei.memo)((function(ii) {
      let {
        open: ui,
        show: Ui
      } = ii;
      return (0, YS.c)(ui, {
        idleOnly: !0
      }) ? (0, dU.jsx)(dS, {
        show: Ui,
        open: ui
      }) : null
    }));
    Ui(4969);
    var OS = Ui(5275),
      tS = Ui(2059),
      TS = Ui(4397),
      qS = Ui(4990),
      hS = Ui(1948),
      gS = Ui(5159),
      rS = Ui(4993),
      kS = Ui(5333),
      jS = Ui(3324),
      nS = Ui(5609),
      VS = Ui(3322),
      HS = Ui(3137),
      ES = Ui(7517),
      fS = Ui(5020);
    const NS = ["pointerdown", "pointermove", "keydown", "wheel", "touchstart", "scroll", "blur", "focus"];

    function yS(ii, ui) {
      const [Ri] = (0, ei.useState)(HS.i), [Wi, mi] = (0, ei.useState)(!1);
      Ri && ui && !Wi && mi(!0),
        function(ii) {
          const ui = (0, Ti.v)(),
            Ri = ii && !ui;
          (0, ei.useEffect)((() => {
            if (!Ri) return;
            let ii = null,
              ui = null,
              ei = null;
            const Wi = () => !document.hasFocus() || document.activeElement instanceof HTMLIFrameElement || (0, fS.getBillingClient)().purchaseUnderWay,
              mi = () => {
                var Ui;
                null === (Ui = ei) || void 0 === Ui || Ui(), ei = null, null !== ii && (clearTimeout(ii), ii = null), null !== ui && (clearTimeout(ui), ui = null)
              },
              li = () => {
                (0, ES.k)(!1), (0, ES.i)(!1), mi(), ii = setTimeout((() => {
                  ii = null, ei = (0, Sv.f)((() => {
                    ei = null, Wi() ? li() : ((0, ES.k)(!0), ui = setTimeout((() => {
                      ui = null, ei = (0, Sv.f)((() => {
                        ei = null, Wi() ? li() : (0, ES.i)(!0)
                      }))
                    }), 3e3), Promise.resolve().then((() => Ui(7509))).then((ii => {
                      ii.startBackgroundGameSetup()
                    }), (ii => {
                      console.warn("Background game setup: its chunk failed to load", ii)
                    })))
                  }))
                }), 2e3)
              };
            for (const Ui of NS) window.addEventListener(Ui, li, {
              capture: !0,
              passive: !0
            });
            return li(), () => {
              for (const ii of NS) window.removeEventListener(ii, li, {
                capture: !0
              });
              mi(), (0, ES.k)(!1), (0, ES.i)(!1)
            }
          }), [Ri])
        }(Ri && Wi && ii)
    }
    var KS = Ui(3240),
      cS = Ui(5563),
      oS = Ui(5578),
      FS = Ui(5595),
      xS = Ui(5600);

    function aS(ii) {
      let {
        giftRecipient: ui,
        selfName: Ui,
        inputRef: ei,
        pickerRef: Ri
      } = ii;
      const {
        t: Wi
      } = (0, Ii.H)(), mi = (0, xS.j)(), {
        suggestions: li,
        loaded: Gi
      } = (0, xS.n)({
        selfName: Ui,
        max: mi ? void 0 : 0
      }), {
        query: vi,
        via: Si,
        recipient: Pi,
        recipientCosmetics: Di
      } = ui, Zi = vi.trim().toLowerCase(), Xi = "search" !== Si && Zi ? li.find((ii => ii.name.toLowerCase() === Zi)) : void 0, Qi = "" !== Zi && !Xi, {
        showPicker: zi,
        showChooseFriendLink: Yi,
        typeNameInstead: di,
        chooseFriendInstead: si
      } = (0, xS.f)({
        pickerOn: mi,
        suggestions: li,
        loaded: Gi,
        typedName: Qi,
        friendChosen: void 0 !== Xi,
        inputRef: ei
      }), Oi = (0, dU.jsx)(oS.b, {
        className: "CosmeticShopGiftRecipientInput",
        placeholderText: Wi("socialBar:enterPlayerName"),
        giftRecipient: ui,
        inputRef: ei,
        text: vi
      });
      return mi ? zi ? (0, dU.jsx)(FS.g, {
        className: "CosmeticShopGiftPicker",
        handleRef: Ri,
        suggestions: li,
        loaded: Gi,
        chosenName: null !== (ti = null === Xi || void 0 === Xi ? void 0 : Xi.name) && void 0 !== ti ? ti : null,
        chosenCosmetics: Xi ? Di : null,
        pending: void 0 !== Xi && "pending" === Pi.status,
        onChoose: ii => {
          "gift" !== (0, jS.r)(vi) && (0, Ni.reportAnalyticsClick)({
            id: "store.mode",
            value: "gift"
          }), ui.choose(ii.name, ii.kind)
        },
        onTypeNameInstead: di
      }) : (0, dU.jsxs)("div", {
        className: "CosmeticShopGiftNameColumn",
        children: [Oi, Yi && (0, dU.jsx)(FS.e, {
          onClick: () => {
            si(), Qi && ui.clear()
          }
        })]
      }) : Oi;
      var ti
    }
    var AS = Ui(5542),
      MS = Ui(5280),
      bS = Ui(2076),
      JS = Ui(6872),
      wS = Ui(6385),
      BS = Ui(5968);

    function pS(ii) {
      let {
        wearer: ui
      } = ii;
      return (0, dU.jsx)(BS.d, {
        className: "HyperRankShowcase",
        wearer: ui,
        active: !0,
        glow: !1,
        turnable: !0
      })
    }
    var LS = Ui(5510),
      CS = Ui(3252);
    const iP = Ui.p + "static/media/superRankPreviewPoster.e64783181b692cc31e08.webp";

    function uP() {
      (0, CS.j)(iP, {
        lowPriority: !1
      })
    }

    function UP() {
      const {
        t: ii
      } = (0, Ii.H)(), [ui, Ui] = (0, ei.useState)("starting"), Ri = (0, ei.useRef)(null), Wi = (0, Ce.d)(), mi = (0, ei.useRef)(null), li = (0, ei.useCallback)((() => {
        const ii = Ri.current;
        null !== ii.error && ii.load();
        const ui = ii.play();
        mi.current = ui, ui.catch((ii => {
          (0, JS.c)("Failed to play Super Rank video", ii), Wi.current && mi.current === ui && Ui("failed")
        }))
      }), [Wi]);
      return (0, ei.useEffect)((() => {
        const ii = Ri.current;
        let ui;

        function Ui() {
          clearTimeout(ui), ui = setTimeout(li, 3e3)
        }
        return li(), ii.addEventListener("ended", Ui), () => {
          clearTimeout(ui), ii.removeEventListener("ended", Ui)
        }
      }), [li]), (0, dU.jsxs)("div", {
        className: "StoreSuperRankVideo",
        children: [(0, dU.jsx)("video", {
          ref: Ri,
          src: `${lu.clientSideServerUrls.staticUrl}/videos/SuperRankPreview.mp4`,
          poster: iP,
          muted: !0,
          playsInline: !0,
          controls: "playing" === ui,
          onPlaying: () => {
            Ui("playing")
          },
          onError: () => {
            Ui("failed")
          }
        }), ("failed" === ui || "loading" === ui) && (0, dU.jsx)("div", {
          className: "StoreSuperRankPlay",
          children: (0, dU.jsx)(PU.e, {
            ariaLabel: ii("general:play"),
            loading: "loading" === ui,
            onClick: () => {
              Ui("loading"), li()
            },
            touchPressOn: "pointerup",
            children: (0, dU.jsx)(DU.e, {
              name: "play"
            })
          })
        })]
      })
    }

    function eP(ii) {
      let {
        tierId: ui,
        wearer: Ui,
        onBack: ei,
        cta: Ri,
        recipient: Wi,
        afterCta: mi
      } = ii;
      const {
        t: li
      } = (0, Ii.H)(), Gi = "hyper" === (0, cU.h)(ui).look;
      return (0, dU.jsxs)("div", {
        className: te()("StoreSuperRankDetail", {
          StoreHyperRankDetail: Gi
        }),
        children: [(0, dU.jsxs)("div", {
          className: "StoreDetailHeader",
          children: [(0, dU.jsx)(PU.b, {
            className: "StoreDetailBackButton",
            onClick: ei,
            padBack: !0,
            showPress: !0,
            children: li("general:back")
          }), (0, dU.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, dU.jsx)(cU.c, {
              tierId: ui
            })
          }), Wi]
        }), (0, dU.jsxs)("div", {
          className: "StoreSuperRankDetailBody",
          children: [Gi && (0, dU.jsx)(pS, {
            wearer: Ui
          }), !Gi && (0, dU.jsx)(UP, {}), (0, dU.jsxs)("div", {
            className: "StoreSuperRankDetailSide",
            children: [Gi && (0, dU.jsx)(LS.b, {}), !Gi && (0, dU.jsx)("div", {
              className: "StoreSuperRankDetailTable",
              children: (0, dU.jsx)(wS.d, {
                tierId: ui
              })
            }), (0, dU.jsxs)("div", {
              className: "StoreTileActions",
              children: [Ri, mi]
            })]
          })]
        })]
      })
    }
    const RP = (0, ei.createContext)(!1);
    var WP = Ui(5285);

    function mP() {
      const {
        t: ii
      } = (0, Ii.H)();
      return (0, dU.jsxs)("ul", {
        className: "StorePerks",
        children: [(0, dU.jsxs)("li", {
          children: [(0, dU.jsx)(DU.e, {
            name: "check"
          }), (0, dU.jsx)(AS.e, {
            text: ii("store:colourfulNames")
          })]
        }), (0, dU.jsxs)("li", {
          children: [(0, dU.jsx)(DU.e, {
            name: "check"
          }), ii("store:perkCapes")]
        }), (0, dU.jsxs)("li", {
          children: [(0, dU.jsx)(DU.e, {
            name: "check"
          }), ii("store:perkNoAdverts")]
        }), (0, dU.jsxs)("li", {
          children: [(0, dU.jsx)(DU.e, {
            name: "check"
          }), ii("store:perkFriends", {
            count: (0, xU.c)(["super"])
          })]
        })]
      })
    }

    function lP(ii, ui) {
      return 1 === ui ? ii("store:oneDayLeft") : ii("store:daysLeft", {
        days: ui
      })
    }

    function GP(ii) {
      let {
        daysLeft: ui,
        totalDays: Ui,
        urgent: ei
      } = ii;
      const {
        t: Ri
      } = (0, Ii.H)(), Wi = Ui > 0 ? Math.min(1, Math.max(.03, ui / Ui)) : 1;
      return (0, dU.jsxs)("div", {
        className: te()("StoreSuperRankMeterArea", {
          StoreSuperRankMeterUrgent: ei
        }),
        children: [(0, dU.jsx)("span", {
          className: "StoreSuperRankDaysLeft",
          children: lP(Ri, ui)
        }), (0, dU.jsx)("div", {
          className: "StoreSuperRankMeter",
          children: (0, dU.jsx)("i", {
            style: {
              width: 100 * Wi + "%"
            }
          })
        })]
      })
    }

    function IP(ii) {
      var ui;
      let {
        state: Ui,
        urgent: Ri,
        daysLeft: Wi,
        totalDays: mi,
        recipientHasSuperRank: li,
        busy: Gi,
        highlight: vi,
        onOpen: Si,
        onAct: Pi,
        onNeedRecipient: Di,
        wearer: Zi,
        live: Xi,
        portrait: Qi,
        half: zi = !1
      } = ii;
      const {
        t: Yi
      } = (0, Ii.H)(), di = Date.now(), si = (0, cU.m)(di), Oi = "hyper" === si.look, ti = Oi ? void 0 : uP, Ti = (0, AS.m)(Ui), qi = (0, cU.p)(di), {
        days: gi
      } = qi.product, ri = Yi("store:recipientHasSuperRank", {
        giftDays: gi
      }), ki = null === (ui = Ye("subscribed" === Ui)) || void 0 === ui ? void 0 : ui.text, ji = Oi && !Ti && "subscribed" !== Ui && "pending" !== Ui && (0, Se.subscriptionsSold)(), [ni, Vi] = (0, ei.useState)(!0), [Hi, Ei] = (0, ei.useState)(!1), fi = (0, ei.useContext)(RP), Ni = (0, ei.useRef)(null);
      return (0, WP.c)(Ni), (0, dU.jsx)(qe.e, {
        level: 3,
        size: "medium",
        interactive: !0,
        surface: "content",
        className: te()("StoreTile StoreSuperRankTile", {
          StoreTileGift: Ti,
          BoxLiftByOffset: Ti,
          StoreSuperRankTileUrgent: "recharge" === Ui && Ri,
          StoreSuperRankTileWithChip: li,
          StoreSuperRankTileGiftReady: "gift" === Ui,
          StoreHyperRankTile: Oi,
          StoreHyperRankTileHalf: zi,
          StoreHyperRankTileWeekly: ji && Hi
        }),
        ...(0, AS.i)(Yi(si.nameKey)),
        "data-store-item": "superRank",
        onPointerEnter: ti,
        onFocus: ti,
        onClick: Si,
        children: (0, dU.jsxs)("div", {
          className: "StoreTileClip",
          children: [Oi && (0, dU.jsx)(BS.d, {
            className: "StoreHyperRankTileStage",
            wearer: Zi,
            active: Xi && !fi,
            turnable: !0
          }), !Oi && (0, dU.jsx)("div", {
            className: "StoreSuperRankArt",
            style: {
              backgroundImage: `url(${si.artUrl})`
            }
          }), Ti && (0, dU.jsx)("div", {
            className: "StoreGiftRibbon"
          }), (0, dU.jsxs)("div", {
            className: "StoreTileContent",
            children: [li && (0, dU.jsx)("span", {
              className: "StoreChip StoreChipGift",
              title: ri,
              children: ri
            }), (0, dU.jsx)("div", {
              ref: Ni,
              className: "StoreTileTitle StoreSuperRankTitle",
              children: (0, dU.jsx)(cU.c, {
                tierId: (0, oU.i)(di).id
              })
            }), Ti && (0, dU.jsx)("div", {
              className: "StoreTilePitch",
              children: Yi("store:giftPitch", {
                days: gi
              })
            }), "recharge" === Ui && (0, dU.jsx)(GP, {
              daysLeft: Wi,
              totalDays: mi,
              urgent: Ri
            }), ki && (0, dU.jsx)("div", {
              className: "StoreSuperRankMeterArea",
              children: (0, dU.jsx)("span", {
                className: "StoreSuperRankDaysLeft",
                children: ki
              })
            }), Oi && (0, dU.jsx)(LS.c, {
              portrait: Qi,
              summary: zi
            }), !Oi && (0, dU.jsx)(mP, {}), (0, dU.jsxs)("div", {
              className: "StoreTileActions",
              children: [ji && (0, dU.jsx)(se.d, {
                onOfferedChange: Vi,
                onWeeklyShownChange: Ei
              }), (0, bS.g)(qi.product.tierId, di) && (0, dU.jsx)(AS.f, {
                state: Ui,
                item: "superRank",
                price: qi.price,
                busy: Gi,
                highlight: vi,
                quiet: ji && ni,
                onAct: Pi,
                onNeedRecipient: Di
              }), "needsRecipient" === Ui && (0, dU.jsx)("span", {
                className: "StoreTileNote StoreTileNoteGift",
                children: Yi("store:pickRecipientFirst")
              }), "recharge" === Ui && Ri && (0, dU.jsx)("span", {
                className: "StoreTileNote StoreSuperRankEnding",
                children: 1 === Wi ? Yi("store:endsInOneDay") : Yi("store:endsInDays", {
                  days: Wi
                })
              })]
            })]
          })]
        })
      })
    }
    var vP = Ui(2051),
      SP = Ui(1338),
      PP = Ui(5434),
      DP = Ui(1960),
      ZP = Ui(2067),
      XP = Ui(39387);

    function QP(ii) {
      let {
        character: ui,
        drawn: Ui,
        onDrawn: Ri
      } = ii;
      const Wi = (0, ei.useRef)(null);
      if ((0, ei.useContext)(RP)) return null;
      const mi = (0, XP.d)(ui);
      return (0, dU.jsx)("div", {
        className: te()("StoreCharacterLive", {
          StoreCharacterLiveDrawn: Ui
        }),
        children: (0, dU.jsx)(Vv.b, {
          ref: Wi,
          framing: "store",
          turntableFromYaw: Ui ? mi.yaw : null,
          loadingCover: Ui,
          onReady: () => {
            var ii, Ui;
            null === (ii = Wi.current) || void 0 === ii || ii.setOrbit(mi), null === (Ui = Wi.current) || void 0 === Ui || Ui.setAllCosmetics(ZP.b[ui].cosmetics)
          },
          onDrawn: Ri
        })
      })
    }
    var zP = Ui(5243),
      YP = Ui(5247);
    const dP = {
        common: "StoreCharacterCardCommon",
        uncommon: "StoreCharacterCardUncommon",
        rare: "StoreCharacterCardRare",
        epic: "StoreCharacterCardEpic",
        legendary: "StoreCharacterCardLegendary",
        mythic: "StoreCharacterCardMythic",
        ultra: "StoreCharacterCardUltra"
      },
      sP = new Set(["infernal", "bubbles", "yeti", "snorkleson", "edgar", "sable", "camilla", "ron", "robin", "seasonPass1SnowmanSet", "seasonPass1JollySweater"]);

    function OP(ii) {
      var ui;
      let {
        tile: Ui,
        seasonPass: Ri,
        canGoLive: Wi,
        live: mi,
        busy: li,
        highlight: Gi,
        onLiveStart: vi,
        onLiveEnd: Si,
        onOpen: Pi,
        onAct: Di,
        onNeedRecipient: Zi
      } = ii;
      const {
        t: Xi
      } = (0, Ii.H)(), {
        pack: Qi,
        state: zi
      } = Ui, Yi = tS.d[Qi], di = (0, tS.h)(Qi), si = (0, KS.j)(Qi), Oi = gS.k[si], ti = sP.has(si), {
        tier: Ti
      } = Yi, qi = (0, YP.e)(Qi), gi = "legendary" === Ti || "mythic" === Ti || "ultra" === Ti, ri = (0, ei.useRef)(null);
      (0, DP.e)(ri, "epic" === Ti || gi || ti);
      const [ki, ji] = (0, ei.useState)(!1);
      return !mi && ki && ji(!1), (0, dU.jsx)(qe.e, {
        level: 3,
        size: "medium",
        interactive: !0,
        surface: "content",
        ref: ri,
        className: te()("StoreCharacterCard", dP[Ti], {
          StoreCharacterCardOwned: "owned" === zi || "recipientOwns" === zi,
          StoreCharacterCardGift: (0, AS.m)(zi),
          BoxLiftByOffset: (0, AS.m)(zi),
          StoreCharacterCardItem: void 0 === di
        }),
        onPointerMove: ii => {
          "mouse" !== ii.pointerType || 0 === ii.movementX && 0 === ii.movementY || !Wi || mi || void 0 === di || vi()
        },
        onPointerLeave: Si,
        children: (0, dU.jsxs)("div", {
          className: "StoreCharacterCardClip",
          children: [(0, dU.jsx)("div", {
            className: "StoreCharacterBackdrop",
            children: Oi && (0, dU.jsx)(Oi, {
              simple: !0
            })
          }), gi && (0, dU.jsx)("div", {
            className: "StoreCharacterRays"
          }), (0, dU.jsxs)(kU.LinkPreserveSearch, {
            className: "StoreCharacterLink",
            to: (0, vP.i)({
              kind: "pack",
              pack: Qi
            }, Date.now()),
            "data-store-item": Qi,
            onClick: ii => {
              (0, SP.e)(ii) && (ii.preventDefault(), Pi())
            },
            children: [(0, dU.jsxs)("div", {
              className: "StoreCharacterStage",
              children: [(0, dU.jsx)("div", {
                className: "StoreCharacterHalo"
              }), (0, dU.jsx)("div", {
                className: te()("StoreCharacterFigure", {
                  StoreCharacterFigureCovered: ki
                }),
                style: {
                  backgroundImage: `url(${(0,KS.p)(Qi)})`
                }
              }), mi && void 0 !== di && (0, dU.jsx)(QP, {
                character: di,
                drawn: ki,
                onDrawn: () => {
                  ji(!0)
                }
              })]
            }), (0, dU.jsx)("div", {
              className: "StoreCharacterName",
              children: null !== (ui = Yi.displayName) && void 0 !== ui ? ui : Qi
            }), (0, dU.jsxs)("div", {
              className: "StoreCharacterTierLine",
              children: [(0, dU.jsx)(zP.b, {
                tier: Ti
              }), qi.length > 0 && (0, dU.jsx)("span", {
                className: te()("StoreCharacterAnimatedWords", {
                  StoreCharacterAnimatedWordsOwnLine: qi.length > 1
                }),
                children: qi.map((ii => {
                  let {
                    icon: ui,
                    label: Ui
                  } = ii;
                  return (0, dU.jsxs)("span", {
                    className: "StoreTierLabel StoreCharacterAnimated",
                    children: [(0, dU.jsx)(DU.e, {
                      name: ui,
                      className: "StoreCharacterAnimatedIcon"
                    }), Ui]
                  }, ui)
                }))
              }), null !== Ri && (0, PP.N)(Ri, Qi) && (0, dU.jsx)("span", {
                className: "StoreTierLabel StoreCharacterInSeasonPass",
                children: Xi("store:inBlockPass", {
                  emoji: Ri.emoji
                })
              })]
            })]
          }), (0, dU.jsx)("div", {
            className: "StoreCharacterScrim"
          }), ti && (0, dU.jsx)("span", {
            className: "StoreCharacterNew",
            children: (0, dU.jsx)(Lv, {})
          }), (0, dU.jsx)(YP.b, {
            labels: qi,
            iconOnly: !0,
            className: te()({
              PackAnimationBadgesBelowOwned: "owned" === zi
            })
          }), "owned" === zi && (0, dU.jsx)("span", {
            className: "StoreCharacterOwned",
            title: Xi("general:owned"),
            "aria-label": Xi("general:owned"),
            children: (0, dU.jsx)(DU.e, {
              name: "check"
            })
          }), (0, dU.jsx)("div", {
            className: "StoreCharacterPlate",
            children: (0, dU.jsx)(AS.f, {
              state: zi,
              item: Qi,
              price: (0, TS.f)(Qi),
              busy: li,
              highlight: Gi,
              onAct: Di,
              onNeedRecipient: Zi
            })
          })]
        })
      })
    }

    function tP(ii) {
      let {
        tiles: ui,
        busy: Ui,
        highlightItem: Ri,
        onOpen: Wi,
        onAct: mi,
        onNeedRecipient: li,
        livePack: Gi,
        setLivePack: Ii
      } = ii;
      const [vi] = (0, ei.useState)(HS.i), Si = (0, Wl.f)();
      return (0, dU.jsx)("div", {
        className: "StoreCharacterGrid",
        children: ui.map((ii => (0, dU.jsx)(OP, {
          tile: ii,
          seasonPass: Si,
          canGoLive: !vi,
          live: Gi === ii.pack,
          busy: Ui,
          highlight: Ri === ii.pack,
          onLiveStart: () => {
            Ii(ii.pack)
          },
          onLiveEnd: () => {
            Ii((ui => ui === ii.pack ? null : ui))
          },
          onOpen: () => {
            Wi(ii.pack)
          },
          onAct: () => {
            mi(ii.pack)
          },
          onNeedRecipient: li
        }, ii.pack)))
      })
    }
    const TP = ["infernalCharacter", "wildSpiritsShark", "wildSpiritsWolfKnight"],
      qP = [
        ["edgarCharacter", "bubblesCharacter", "yetiCharacter", "camillaCharacter"],
        ["astroVex", "astroNova", "astroRex", "astroZara"],
        ["wildSpiritsKitsune", "wildSpiritsBear"],
        ["winter2026Snowman", "winter2026Jolly"],
        ["y2kRoy", "y2kTilly", "y2kEla", "y2kAlice"],
        ["springDaisy", "springHarry", "springGnome", "springPoppy"],
        ["snorklesonCharacter", "robinCharacter", "sableCharacter", "ronCharacter"]
      ].flat();
    var hP = Ui(812);
    const gP = new URLSearchParams(window.location.search).has("storeFeatured"),
      rP = gP || "featured" === hP.c.store_featured_v1;
    var kP = Ui(39395),
      jP = Ui(10341),
      nP = Ui(10347),
      VP = Ui(10337),
      HP = Ui(4476);
    const EP = [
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

    function fP(ii) {
      let {
        count: ui,
        lit: Ui = ui
      } = ii;
      const ei = EP[Math.min(ui, 10) - 1];
      let Ri = 0;
      return (0, dU.jsx)("div", {
        className: "MemberCoreCluster",
        style: {
          "--clusterRows": ei.length,
          "--clusterWidest": Math.max(...ei)
        },
        "aria-hidden": !0,
        children: ei.map(((ii, ui) => (0, dU.jsx)("div", {
          className: "MemberCoreClusterRow",
          children: Array.from({
            length: ii
          }, (() => {
            const ii = Ri++;
            return (0, dU.jsx)("img", {
              className: te()("MemberCoreClusterCore", {
                MemberCoreClusterCoreDim: ii >= Ui
              }),
              style: {
                "--coreIndex": ii
              },
              src: HP.e,
              alt: "",
              draggable: !1
            }, ii)
          }))
        }, ui)))
      })
    }

    function NP() {
      return (0, dU.jsx)("div", {
        className: "StoreMemberCoresBurst",
        style: {
          "--burstDuration": "1200ms"
        },
        "aria-hidden": !0,
        children: Array.from({
          length: 8
        }, ((ii, ui) => (0, dU.jsx)("span", {
          className: "StoreMemberCoresShard",
          style: {
            "--shardAngle": 45 * ui + 22.5 + "deg"
          }
        }, ui)))
      })
    }
    var yP = Ui(10313);

    function KP(ii) {
      let {
        cluster: ui,
        burstFrom: Ui = null,
        children: ei
      } = ii;
      return (0, dU.jsxs)("div", {
        className: "StoreMemberCoresArt",
        children: [(0, dU.jsxs)("div", {
          className: "StoreMemberCoresStage",
          children: [(0, dU.jsx)("div", {
            className: "StoreMemberCoresRays"
          }), null !== Ui && performance.now() - Ui < 1200 && (0, dU.jsx)(NP, {}, Ui), (0, dU.jsx)("div", {
            className: "StoreMemberCoresSparks",
            "aria-hidden": !0,
            children: Array.from({
              length: 8
            }, ((ii, ui) => (0, dU.jsx)("span", {
              className: "StoreMemberCoresSpark"
            }, ui)))
          }), ui]
        }), (0, dU.jsx)("div", {
          className: "StoreMemberCoresCaption",
          children: ei
        })]
      })
    }

    function cP(ii, ui) {
      return Ui => {
        let {
          game: ei,
          fewestCores: Ri
        } = Ui;
        return Ri <= ii && !ui.some((ii => {
          let {
            schematicId: ui
          } = ii;
          return ui === ei.schematicId
        }))
      }
    }

    function oP(ii) {
      let {
        games: ui,
        joinable: Ui
      } = ii;
      const {
        t: ei
      } = (0, Ii.H)();
      return 0 === ui.length ? null : (0, dU.jsxs)("div", {
        className: "StoreMemberCoresGames",
        children: [(0, dU.jsx)("div", {
          className: "StoreMemberCoresGamesTitle",
          children: ei("memberCores:storeGames")
        }), (0, dU.jsx)(yP.c, {
          games: ui,
          layout: "card",
          joinable: Ui,
          analyticsValue: "game",
          onClick: Zi.e
        })]
      })
    }

    function FP(ii) {
      var ui, Ui;
      let {
        offer: {
          games: Ri,
          levels: Wi
        },
        active: mi,
        waiting: li,
        onSubscribed: Gi,
        onNoneSold: vi
      } = ii;
      const {
        t: Si
      } = (0, Ii.H)(), {
        plans: Pi,
        loadFailed: Di,
        retry: Zi,
        purchaseUnderWay: Xi,
        subscribeHeld: Qi,
        notice: zi,
        subscribePlan: Yi
      } = (0, Ee.d)(hU.d), [di, si] = (0, ei.useState)(null), Oi = 0 === (null === Pi || void 0 === Pi ? void 0 : Pi.length) && null === zi;
      (0, ei.useEffect)((() => {
        Oi && vi()
      }), [Oi, vi]);
      const ti = null !== (ui = null === (Ui = (0, jP.l)(Pi, di)) || void 0 === Ui ? void 0 : Ui.cores) && void 0 !== ui ? ui : Wi[0];
      return (0, dU.jsxs)(dU.Fragment, {
        children: [(0, dU.jsx)(KP, {
          cluster: (0, dU.jsx)(fP, {
            count: ti
          }, ti),
          children: (0, Re.C)(ti)
        }), (0, dU.jsxs)("div", {
          className: "StoreMemberCoresPlans",
          children: [Di && (0, dU.jsx)(jP.h, {
            retry: Zi
          }), !Di && (0, dU.jsx)(jP.d, {
            plans: li ? null : Pi,
            loadingLevels: Wi,
            wD: {
              cores: di,
              set: si
            },
            actionLabel: ii => Si("payments:subscribe", {
              price: ii
            }),
            busy: Xi,
            paymentPending: Qi,
            notice: zi,
            analyticsClick: {
              id: "store.buy",
              value: "memberCores_card"
            },
            onChoose: ii => {
              Yi(ii, "memberCores").then((ii => {
                "completed" === (null === ii || void 0 === ii ? void 0 : ii.kind) && Gi()
              }))
            }
          })]
        }), (0, dU.jsx)(oP, {
          games: Ri,
          joinable: cP(ti, mi)
        })]
      })
    }

    function xP(ii) {
      var ui, Ui, Ri;
      let {
        games: Wi,
        mine: mi,
        subscription: li,
        awaitingCores: Gi,
        arrivedAt: vi,
        canJoin: Si
      } = ii;
      const {
        t: Pi
      } = (0, Ii.H)(), Di = (0, Ee.g)(li), [Xi, Qi] = (0, ei.useState)(null), zi = null !== (ui = null === mi || void 0 === mi ? void 0 : mi.ownedCores) && void 0 !== ui ? ui : 0, Yi = null !== (Ui = null === mi || void 0 === mi ? void 0 : mi.freeCores) && void 0 !== Ui ? Ui : 0, di = zi > 0 && null !== Xi && Xi > zi && null !== Di && void 0 !== Di && Di.levels.includes(Xi) ? Xi : null, si = null === di ? 0 : di - zi, Oi = null !== (Ri = null === mi || void 0 === mi ? void 0 : mi.active) && void 0 !== Ri ? Ri : [], ti = (0, dU.jsx)(oP, {
        games: Wi,
        joinable: cP(Yi + si, Oi)
      }, "games");
      return (0, dU.jsxs)(dU.Fragment, {
        children: [(0, dU.jsxs)(KP, {
          burstFrom: vi,
          cluster: (0, dU.jsx)(fP, {
            count: null !== di && void 0 !== di ? di : Math.max(zi, 1),
            lit: Yi + si
          }, `${zi}/${Yi}/${di}`),
          children: [null !== di && (0, Re.C)(di), null === di && null !== mi && zi > 0 && (0, dU.jsx)(VP.d, {
            mine: mi,
            amountClassName: "StoreMemberCoresFree"
          }), 0 === zi && Gi && Pi("creatorPurchase:awaitingCores")]
        }), Si && ti, (0, dU.jsxs)("div", {
          className: "StoreMemberCoresPlans",
          children: [null !== Di && (0, dU.jsx)(nP.c, {
            upgrading: Di,
            quiet: Si,
            wD: {
              cores: Xi,
              set: Qi
            }
          }), (0, dU.jsx)(PU.f, {
            className: "StoreMemberCoresMine",
            to: Ne.c,
            analyticsClick: {
              id: "store.member_cores",
              value: "mine"
            },
            onClick: Zi.e,
            children: Pi("memberCores:title")
          })]
        }), !Si && ti]
      })
    }
    const aP = (0, ei.memo)((function(ii) {
      var ui, Ui, Ri, mi;
      let {
        offer: li,
        onNoneSold: Gi
      } = ii;
      const {
        t: vi
      } = (0, Ii.H)(), Si = (0, ei.useRef)(null);
      (0, DP.e)(Si);
      const {
        data: Pi,
        failed: Di
      } = (0, Ve.g)(), Zi = function(ii) {
        const [ui, Ui] = (0, ei.useState)(null), Ri = (0, ei.useRef)(null);
        return (0, ei.useEffect)((() => {
          null === ii ? Ui(null) : null !== Ri.current && ii > Ri.current && Ui(performance.now()), Ri.current = ii
        }), [ii]), ui
      }(null === Pi ? null : Pi.ownedCores), Xi = (0, We.d)(He.u, !0), {
        userContext: Qi
      } = (0, Wi.d)(), zi = (0, ei.useRef)(Qi.whamm);
      zi.current = Qi.whamm;
      const [Yi, di] = (0, ei.useState)(void 0), si = Yi === Qi.whamm;
      (0, kP.d)({
        waiting: si,
        store: Ve.b,
        data: Pi,
        arrived: ii => {
          var ui;
          return (null !== (ui = null === ii || void 0 === ii ? void 0 : ii.ownedCores) && void 0 !== ui ? ui : 0) > 0
        },
        onArrived: () => {
          di(void 0)
        },
        onGaveUp: () => {
          di(void 0)
        }
      });
      const Oi = (null !== (ui = null === Pi || void 0 === Pi ? void 0 : Pi.ownedCores) && void 0 !== ui ? ui : 0) > 0 || null !== Xi.subscription || si,
        ti = li.games.some(cP(null !== (Ui = null === Pi || void 0 === Pi ? void 0 : Pi.freeCores) && void 0 !== Ui ? Ui : 0, null !== (Ri = null === Pi || void 0 === Pi ? void 0 : Pi.active) && void 0 !== Ri ? Ri : []));
      return (0, dU.jsxs)(qe.e, {
        ref: Si,
        level: 3,
        size: "medium",
        surface: "content",
        className: te()("StoreTile StoreMemberCoresTile", {
          StoreMemberCoresJoinFirst: ti
        }),
        "data-store-item": "memberCores",
        children: [(0, dU.jsxs)("ol", {
          className: "StoreMemberCoresSteps",
          children: [(0, dU.jsxs)("li", {
            className: "StoreMemberCoresStep",
            children: [(0, dU.jsx)(DU.e, {
              name: "gamepad"
            }), vi("memberCores:stepJoin")]
          }), (0, dU.jsxs)("li", {
            className: "StoreMemberCoresStep",
            children: [(0, dU.jsx)(DU.e, {
              name: "star"
            }), vi("memberCores:stepPerks")]
          })]
        }), !Oi && (0, dU.jsx)(FP, {
          offer: li,
          active: null !== (mi = null === Pi || void 0 === Pi ? void 0 : Pi.active) && void 0 !== mi ? mi : [],
          waiting: !Xi.loaded && !Xi.loadFailed || null === Pi && !Di,
          onSubscribed: () => {
            di(zi.current), Xi.reload()
          },
          onNoneSold: Gi
        }), Oi && (0, dU.jsx)(xP, {
          games: li.games,
          mine: Pi,
          subscription: Xi,
          awaitingCores: si,
          arrivedAt: Zi,
          canJoin: ti
        })]
      })
    }));
    var AP = Ui(39401),
      MP = Ui(4439),
      bP = Ui(39410),
      JP = Ui(4410),
      wP = Ui(4425);

    function BP() {
      (0, wP.h)(), Me()
    }

    function pP() {
      const {
        t: ii
      } = (0, Ii.H)();
      return (0, dU.jsxs)(qe.e, {
        level: 3,
        className: "GiftCardStoreTile",
        children: [(0, dU.jsxs)("div", {
          className: "GiftCardStoreTileCard",
          "aria-hidden": !0,
          children: [(0, dU.jsx)("img", {
            className: "GiftCardStoreTileCardArt",
            src: bP.h,
            alt: "",
            draggable: !1
          }), (0, dU.jsx)(DU.e, {
            name: "gift",
            className: "GiftCardStoreTileBow"
          })]
        }), (0, dU.jsx)("div", {
          className: "GiftCardStoreTileText",
          children: ii("giftCard:subline")
        }), (0, dU.jsxs)("div", {
          className: "GiftCardStoreTileButtons",
          children: [(0, dU.jsxs)(PU.j, {
            className: "GiftCardStoreTileBuy",
            onClick: JP.d,
            ariaLabel: ii("giftCard:storeTileBuyLabel"),
            children: [ii("general:buy"), " ", (0, dU.jsx)(DU.e, {
              name: "arrow-up-right-from-square"
            })]
          }), (0, dU.jsx)(PU.U, {
            className: "GiftCardStoreTileRedeem",
            onClick: BP,
            children: ii("giftCardRedeem:redeem")
          })]
        })]
      })
    }
    var LP = Ui(3245);

    function CP() {
      const {
        t: ii
      } = (0, Ii.H)(), ui = (0, ce.g)(), [Ui, Ri] = (0, ei.useState)(!1), Wi = (0, ei.useCallback)((() => {
        Ri(!0)
      }), []);
      return null === ui || Ui ? null : (0, dU.jsxs)(dU.Fragment, {
        children: [(0, dU.jsx)(AP.d, {
          title: ii("memberCores:planName")
        }), (0, dU.jsx)(aP, {
          offer: ui,
          onNoneSold: Wi
        })]
      })
    }

    function iD(ii) {
      let {
        mountAtOnce: ui,
        children: Ui
      } = ii;
      const Ri = (0, ei.useRef)(null),
        [Wi, mi] = (0, ei.useState)(ui),
        li = (0, fv.b)();
      return (0, ei.useLayoutEffect)((() => {
        const ii = Ri.current;
        ii && ii.getBoundingClientRect().top < ii.parentElement.getBoundingClientRect().bottom && mi(!0)
      }), []), Wi || li ? (0, dU.jsx)(dU.Fragment, {
        children: Ui
      }) : (0, dU.jsx)("div", {
        ref: Ri
      })
    }

    function uD(ii) {
      const [ui, Ui] = (0, ei.useState)(null), [Ri, Wi] = (0, ei.useState)(ii.hidden);
      Ri !== ii.hidden && (Wi(ii.hidden), ii.hidden || Ui(null));
      const mi = (0, fv.b)(),
        li = (0, ei.useRef)(!1);
      return (mi || ii.mountAtOnce || ii.hidden) && (li.current = !0), li.current ? (0, dU.jsx)(RP.Provider, {
        value: ii.hidden,
        children: (0, dU.jsx)(WD, {
          ...ii,
          livePack: ui,
          setLivePack: Ui
        })
      }) : (0, dU.jsx)(eD, {
        layout: ii.layout,
        portrait: ii.portrait,
        bundlesShown: null === ii.bundleGift || !(0, Gi.isMobileApp)(),
        dailyDrop: !!ii.dailyDropTile,
        dealBanner: ii.dealBanner ? ii.dealPackCount : 0
      })
    }

    function UD(ii) {
      let {
        count: ui,
        className: Ui
      } = ii;
      return (0, dU.jsx)(dU.Fragment, {
        children: Array.from({
          length: ui
        }, ((ii, ui) => (0, dU.jsx)("div", {
          className: te()("StoreSkeletonBlock", Ui)
        }, ui)))
      })
    }

    function eD(ii) {
      let {
        layout: ui,
        portrait: Ui,
        bundlesShown: ei,
        dailyDrop: Ri,
        dealBanner: Wi
      } = ii;
      const {
        t: mi
      } = (0, Ii.H)(), {
        packTiles: li,
        featuredTiles: Gi,
        otherCharacterTiles: vi,
        featuredBand: Si,
        rankHalf: Pi
      } = RD(ui, Ui), Di = ei ? (0, LP.b)().length : 0, Zi = null !== ui.superRank && (0, dU.jsx)("div", {
        className: te()("StoreSkeletonBlock StoreSkeletonRank", {
          StoreSkeletonHyperRank: "hyper" === (0, cU.m)(Date.now()).look,
          StoreSkeletonRankHalf: Pi
        })
      }), Xi = (0, dU.jsx)(UD, {
        count: Wi > 0 ? 1 : 0,
        className: te()("StoreSkeletonDeal", {
          StoreSkeletonDealTwo: Wi > 1
        })
      }), Qi = (0, dU.jsx)(UD, {
        count: Di,
        className: "StoreSkeletonBundle"
      });
      return (0, dU.jsxs)(dU.Fragment, {
        children: [(Di > 0 || Ri || Wi > 0) && (0, dU.jsxs)("div", {
          className: "PremiumCurrencyBundles StoreSuperGems",
          "aria-busy": "true",
          children: [!Ri && Xi, (Di > 0 || Ri) && (0, dU.jsxs)("div", {
            className: te()("PremiumCurrencyBundleGrid", {
              PremiumCurrencyBundleGridTileOnly: 0 === Di
            }),
            children: [Ri && (0, dU.jsx)(UD, {
              count: 1,
              className: "StoreSkeletonBundle"
            }), Ri && Wi > 0 && (0, dU.jsx)("div", {
              className: "PremiumCurrencyBundleGridAfterTile",
              children: Xi
            }), Di > 0 && (0, dU.jsx)("div", {
              className: "PremiumCurrencyBundleGridBundles",
              children: Qi
            })]
          })]
        }), Zi && !Pi && (0, dU.jsxs)(dU.Fragment, {
          children: [(0, dU.jsx)(AP.d, {
            title: mi("store:rank")
          }), Zi]
        }), Si && (0, dU.jsxs)(dU.Fragment, {
          children: [(0, dU.jsx)(AP.d, {
            title: mi("store:featured")
          }), (0, dU.jsx)("div", {
            className: "StoreFeaturedBand",
            children: (0, dU.jsxs)("div", {
              className: te()("StoreFeaturedBandGrid", {
                StoreFeaturedBandWithRank: Pi
              }),
              style: {
                "--featuredCount": Gi.length
              },
              children: [Pi && Zi, (0, dU.jsx)("div", {
                className: "StoreCharacterGrid",
                children: (0, dU.jsx)(UD, {
                  count: Gi.length,
                  className: "StoreSkeletonCard"
                })
              })]
            })
          })]
        }), li.length > 0 && (0, dU.jsxs)(dU.Fragment, {
          children: [(0, dU.jsx)(AP.d, {
            title: mi("store:bundles")
          }), (0, dU.jsx)("div", {
            className: "StorePackGrid",
            children: (0, dU.jsx)(UD, {
              count: li.length,
              className: "StoreSkeletonCard"
            })
          })]
        }), (0, dU.jsx)(AP.d, {
          title: mi("store:characters")
        }), (0, dU.jsx)("div", {
          className: "StoreCharacterGrid",
          children: (0, dU.jsx)(UD, {
            count: vi.length,
            className: "StoreSkeletonCard"
          })
        })]
      })
    }

    function RD(ii, ui) {
      const Ui = ii.packs.filter((ii => void 0 === (0, tS.h)(ii.pack) && !(0, tS.k)(ii.pack))),
        ei = ii.packs.filter((ii => void 0 !== (0, tS.h)(ii.pack))),
        Ri = ii.packs.filter((ii => (0, tS.k)(ii.pack))),
        {
          featured: Wi,
          rest: mi
        } = rP ? function(ii, ui) {
          const Ui = new Map(ii.map((ii => [ii.pack, ii]))),
            ei = ii => ii.flatMap((ii => {
              const ui = Ui.get(ii);
              return ui ? [ui] : []
            })),
            Ri = ei(TP),
            Wi = ui ? Ri.slice(0, Ri.length - Ri.length % 2) : Ri,
            mi = new Set([...TP, ...qP]),
            li = ii.filter((ii => !mi.has(ii.pack)));
          return {
            featured: Wi,
            rest: [...Ri.slice(Wi.length), ...ei(qP), ...li]
          }
        }(ei, ui) : {
          featured: [],
          rest: ei
        },
        li = Wi.length > 0;
      return {
        packTiles: Ui,
        itemTiles: Ri,
        featuredTiles: Wi,
        otherCharacterTiles: mi,
        featuredBand: li,
        rankHalf: li && null !== ii.superRank && "hyper" === (0, cU.m)(Date.now()).look
      }
    }
    const WD = (0, ei.memo)(mD, ((ii, ui) => ui.hidden));

    function mD(ii) {
      let {
        layout: ui,
        livePack: Ui,
        setLivePack: Ri,
        mountAtOnce: Wi,
        bundleGift: mi,
        superRankTotalDays: li,
        busy: Gi,
        highlightItem: vi,
        onOpen: Si,
        onAct: Pi,
        onNeedRecipient: Di,
        dailyDropTile: Zi,
        dealBanner: Xi,
        rankWearer: Qi,
        portrait: zi,
        memberCoresShown: Yi
      } = ii;
      const {
        t: di
      } = (0, Ii.H)(), si = (0, MP.l)(), {
        packTiles: Oi,
        itemTiles: ti,
        featuredTiles: Ti,
        otherCharacterTiles: qi,
        featuredBand: gi,
        rankHalf: ri
      } = RD(ui, zi);
      (0, ei.useEffect)((() => {
        !gP && (0, hP.f)("store_featured_v1") && (0, hP.g)("store_featured_v1")
      }), []);
      const ki = null === Ui,
        ji = null !== ui.superRank && (0, dU.jsx)(IP, {
          state: ui.superRank.state,
          urgent: ui.superRank.urgent,
          daysLeft: ui.superRankDaysLeft,
          totalDays: li,
          recipientHasSuperRank: ui.recipientHasSuperRank,
          wearer: Qi,
          live: ki,
          portrait: zi,
          half: ri,
          busy: Gi,
          highlight: "superRank" === vi,
          onOpen: () => {
            Si("superRank")
          },
          onAct: () => {
            Pi("superRank")
          },
          onNeedRecipient: Di
        });
      return (0, dU.jsxs)(dU.Fragment, {
        children: [(0, dU.jsx)(MS.b, {
          className: "StoreSuperGems",
          gift: mi,
          highlightSku: vi,
          leadingTile: Zi,
          afterLeadingTile: Xi
        }), ji && !ri && (0, dU.jsxs)(dU.Fragment, {
          children: [(0, dU.jsx)(AP.d, {
            title: di("store:rank")
          }), ji]
        }), gi && (0, dU.jsxs)(dU.Fragment, {
          children: [(0, dU.jsx)(AP.d, {
            title: di("store:featured")
          }), (0, dU.jsx)("div", {
            className: "StoreFeaturedBand",
            children: (0, dU.jsxs)("div", {
              className: te()("StoreFeaturedBandGrid", {
                StoreFeaturedBandWithRank: ri
              }),
              style: {
                "--featuredCount": Ti.length
              },
              children: [ri && ji, (0, dU.jsx)(tP, {
                tiles: Ti,
                busy: Gi,
                highlightItem: vi,
                onOpen: Si,
                onAct: Pi,
                onNeedRecipient: Di,
                livePack: Ui,
                setLivePack: Ri
              })]
            })
          })]
        }), (0, dU.jsxs)(iD, {
          mountAtOnce: Wi,
          children: [Oi.length > 0 && (0, dU.jsxs)(dU.Fragment, {
            children: [(0, dU.jsx)(AP.d, {
              title: di("store:bundles")
            }), (0, dU.jsx)("div", {
              className: "StorePackGrid",
              children: Oi.map((ii => (0, dU.jsx)(AS.d, {
                pack: ii.pack,
                state: ii.state,
                busy: Gi,
                onOpen: () => {
                  Si(ii.pack)
                },
                onAct: () => {
                  Pi(ii.pack)
                },
                onNeedRecipient: Di
              }, ii.pack)))
            })]
          }), (0, dU.jsxs)(iD, {
            mountAtOnce: Wi,
            children: [(0, dU.jsx)(AP.d, {
              title: di("store:characters")
            }), (0, dU.jsx)(tP, {
              tiles: qi,
              busy: Gi,
              highlightItem: vi,
              onOpen: Si,
              onAct: Pi,
              onNeedRecipient: Di,
              livePack: Ui,
              setLivePack: Ri
            }), ti.length > 0 && (0, dU.jsxs)(dU.Fragment, {
              children: [(0, dU.jsx)(AP.d, {
                title: di("store:premiumItems")
              }), (0, dU.jsx)(tP, {
                tiles: ti,
                busy: Gi,
                highlightItem: vi,
                onOpen: Si,
                onAct: Pi,
                onNeedRecipient: Di,
                livePack: Ui,
                setLivePack: Ri
              })]
            }), si && (0, dU.jsxs)(dU.Fragment, {
              children: [(0, dU.jsx)(AP.d, {
                title: di("giftCard:storeTileTitle")
              }), (0, dU.jsx)(pP, {})]
            }), Yi && (0, dU.jsx)(CP, {})]
          })]
        })]
      })
    }
    var lD = Ui(38919),
      GD = Ui(4418);

    function ID(ii) {
      let {
        giftName: ui,
        onChooseRecipient: Ui
      } = ii;
      const {
        t: ei
      } = (0, Ii.H)();
      return ui ? (0, dU.jsxs)("span", {
        className: "StoreDetailRecipient",
        title: ei("store:giftFor", {
          name: ui
        }),
        children: [jS.e, " ", ei("store:giftFor", {
          name: ui
        })]
      }) : (0, dU.jsxs)("div", {
        ...(0, PU.cb)(),
        className: "StoreDetailRecipient StoreDetailRecipientChoose",
        onClick: Ui,
        children: [jS.e, " ", ei("store:chooseRecipient")]
      })
    }

    function vD(ii) {
      return (0, oU.d)(Date.now()) ? (0, dU.jsx)(PD, {
        ...ii
      }) : (0, dU.jsx)(SD, {
        ...ii
      })
    }

    function SD(ii) {
      let {
        state: ui,
        wearer: Ui,
        mode: ei,
        giftName: Ri,
        busy: Wi,
        highlight: mi,
        purchaseError: li,
        onBack: Gi,
        onChooseRecipient: vi,
        onAct: Si
      } = ii;
      const {
        t: Pi
      } = (0, Ii.H)(), Di = Ye("gift" !== ei);
      return (0, dU.jsx)(eP, {
        tierId: KU.p.id,
        wearer: Ui,
        onBack: Gi,
        recipient: "gift" === ei && (0, dU.jsx)(ID, {
          giftName: Ri,
          onChooseRecipient: vi
        }),
        cta: (0, dU.jsx)(AS.f, {
          state: ui,
          item: "superRank",
          price: (0, cU.p)(Date.now()).price,
          busy: Wi,
          highlight: mi,
          onAct: Si,
          onNeedRecipient: vi
        }),
        afterCta: (0, dU.jsxs)(dU.Fragment, {
          children: [Di && (0, dU.jsx)("span", {
            className: "StoreTileNote",
            children: Di.text
          }), (null === Di || void 0 === Di ? void 0 : Di.manageUrl) && (0, dU.jsx)("a", {
            className: "StoreTileNote StoreManageSubscription",
            href: Di.manageUrl,
            target: "_blank",
            rel: "noreferrer",
            onClick: ii => {
              (0, GD.h)(ii, Di.manageUrl)
            },
            children: Pi("payments:manageSubscription")
          }), li && (0, dU.jsx)("span", {
            className: "StoreTileNote StoreTileNoteError",
            children: Pi(li)
          })]
        })
      })
    }

    function PD(ii) {
      let {
        state: ui,
        daysLeft: Ui,
        wearer: Ri,
        mode: Wi,
        giftName: mi,
        busy: li,
        highlight: Gi,
        purchaseError: vi,
        onBack: Si,
        onChooseRecipient: Pi,
        onAct: Di
      } = ii;
      const {
        t: Zi
      } = (0, Ii.H)(), Xi = Date.now(), Qi = "gift" !== Wi, zi = Qi && "subscribed" === ui, Yi = Qi && !zi && "pending" !== ui && (0, Se.subscriptionsSold)(), [di, si] = (0, ei.useState)(!0);
      return (0, dU.jsx)(eP, {
        tierId: KU.f.id,
        wearer: Ri,
        onBack: Si,
        recipient: !Qi && (0, dU.jsx)(ID, {
          giftName: mi,
          onChooseRecipient: Pi
        }),
        cta: (0, dU.jsxs)(dU.Fragment, {
          children: ["recharge" === ui && Ui > 0 && (0, dU.jsx)("span", {
            className: "StoreTileNote StoreDetailNote",
            children: lP(Zi, Ui)
          }), Yi && (0, dU.jsx)(se.d, {
            onOfferedChange: si,
            prefetch: !0
          }), Qi && (0, dU.jsx)(le, {}), !zi && (0, bS.g)(KU.f.id, Xi) && (0, dU.jsx)(AS.f, {
            state: ui,
            item: "superRank",
            price: (0, cU.p)(Xi).price,
            busy: li,
            highlight: Gi,
            quiet: Yi && di,
            onAct: Di,
            onNeedRecipient: Pi
          })]
        }),
        afterCta: vi && (0, dU.jsx)("span", {
          className: "StoreTileNote StoreDetailNote StoreTileNoteError",
          children: Zi(vi)
        })
      })
    }
    var DD = Ui(5172);
    var ZD = Ui(4900);

    function XD(ii) {
      let {
        state: ui,
        view: Ui,
        claiming: Ri,
        onOpen: Wi
      } = ii;
      const {
        t: mi
      } = (0, Ii.H)(), li = (0, ei.useRef)(null), Gi = "ready" === Ui.kind;
      return (0, DP.e)(li, Gi), (0, dU.jsxs)(qe.e, {
        level: 3,
        ref: li,
        className: te()("DailyDropTile", {
          DailyDropTileReady: Gi
        }),
        children: [Gi && (0, dU.jsx)(Ol.b, {
          top: "0.25rem",
          right: "0.25rem"
        }), (0, dU.jsx)("div", {
          className: "DailyDropTileTitle",
          children: mi("dailyDrop:name")
        }), (0, dU.jsxs)("div", {
          className: "DailyDropTileArt",
          children: [(0, dU.jsx)(ZD.d, {
            className: "DailyDropTileBlock"
          }), (0, dU.jsxs)("div", {
            className: "DailyDropTileInfo SmallTextLight",
            children: [(0, dU.jsx)("span", {
              children: mi("dailyDrop:basicItems")
            }), " ", (0, dU.jsx)("span", {
              children: mi("dailyDrop:collected", {
                count: ui.collected.length,
                total: ui.total
              })
            })]
          })]
        }), "ready" === Ui.kind && (0, dU.jsx)(PU.j, {
          className: "DailyDropTileOpen",
          onClick: Wi,
          loading: Ri,
          children: mi("dailyDrop:open")
        }), "waiting" === Ui.kind && (0, dU.jsx)("div", {
          className: "DailyDropTileWait SmallTextBold",
          children: mi("dailyDrop:nextIn", {
            count: Ui.hours
          })
        })]
      })
    }
    var QD = Ui(3307);
    const zD = Math.PI / 180;

    function YD(ii) {
      return ii / (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 24) * 2 * Math.PI
    }

    function dD(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const ei = (ii / (2 * Math.PI / Ui) % Ui + Ui) % Ui;
      let Ri = null,
        Wi = 1 / 0;
      for (let mi = 0; mi < Ui; mi++) {
        if (!ui[mi]) continue;
        const ii = Math.abs(mi - ei),
          li = Math.min(ii, Ui - ii);
        li < Wi && (Ri = mi, Wi = li)
      }
      return Ri
    }

    function sD(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const ei = dD(ii, ui, Ui);
      if (null === ei) return ii;
      const Ri = YD(ei, Ui) - ii;
      return ii + Ri - 2 * Math.PI * Math.round(Ri / (2 * Math.PI))
    }
    const OD = 32;

    function tD(ii) {
      if (0 === ii.width || 0 === ii.height) return !0;
      const ui = document.createElement("canvas");
      ui.width = OD, ui.height = OD;
      const Ui = ui.getContext("2d", {
        willReadFrequently: !0
      });
      if (!Ui) return !0;
      Ui.drawImage(ii, 0, 0, OD, OD);
      const {
        data: ei
      } = Ui.getImageData(0, 0, OD, OD);
      for (let Ri = 3; Ri < ei.length; Ri += 4)
        if (ei[Ri] > 0) return !1;
      return !0
    }

    function TD(ii) {
      ii.width = 0, ii.height = 0
    }

    function qD() {
      return "hidden" === document.visibilityState
    }
    async function hD(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 1e3;
      for (;;) {
        await (qD() ? new Promise((ii => {
          const ui = () => {
            qD() || (document.removeEventListener("visibilitychange", ui), ii())
          };
          document.addEventListener("visibilitychange", ui)
        })) : Promise.resolve());
        const Ui = Math.min(ui(), 1e3);
        if (Ui <= 0) return null;
        const ei = await ii.captureFrame(Ui);
        if (null !== ei || !qD()) return null !== ei && tD(ei) ? (TD(ei), null) : ei
      }
    }
    async function gD(ii, ui) {
      const Ui = performance.now();
      let ei = 0,
        Ri = qD() ? Ui : null;
      const Wi = () => {
          qD() ? Ri ??= performance.now() : null !== Ri && (ei += performance.now() - Ri, Ri = null)
        },
        mi = () => {
          const ii = performance.now();
          return 3e3 - (ii - Ui - ei - (null === Ri ? 0 : ii - Ri))
        };
      document.addEventListener("visibilitychange", Wi);
      try {
        let Ui = await hD(ii);
        for (; null === Ui && ui() && mi() > 0;) Ui = await hD(ii, mi);
        return Ui
      } finally {
        document.removeEventListener("visibilitychange", Wi)
      }
    }

    function rD(ii) {
      let {
        cosmetics: ui
      } = ii;
      return (0, dU.jsx)("div", {
        className: "DailyDropRevealHead",
        children: (0, dU.jsx)(Ev.b, {
          cosmetics: ui
        })
      })
    }

    function kD(ii) {
      let {
        worn: ui,
        lU: Ui,
        GU: Ri,
        prompting: Wi,
        className: mi
      } = ii;
      const {
        t: li
      } = (0, Ii.H)(), Gi = (0, ei.useRef)(null), [vi, Si] = (0, ei.useState)(null), [Pi, Di] = (0, ei.useState)(!1), Zi = (0, ei.useMemo)((() => ({
        ...ui,
        [Ui]: Ri
      })), [ui, Ui, Ri]), Xi = (0, ei.useRef)([]), Qi = (0, ei.useRef)(null), zi = (0, ei.useRef)(0), Yi = (0, ei.useRef)(null), di = (0, ei.useRef)(!0), si = (0, ei.useCallback)((() => {
        const ii = Qi.current,
          ui = Xi.current,
          Ui = dD(zi.current, ui),
          ei = null === Ui ? null : ui[Ui],
          Ri = null === ii || void 0 === ii ? void 0 : ii.getContext("2d");
        ii && ei && Ri && (ii.width === ei.width && ii.height === ei.height || (ii.width = ei.width, ii.height = ei.height), Ri.clearRect(0, 0, ii.width, ii.height), Ri.drawImage(ei, 0, 0))
      }), []);
      async function Oi(ii, ui) {
        const Ui = performance.now(),
          ei = () => Gi.current === ii;
        let Ri = 0;
        for (const Wi of function() {
            let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24;
            const ui = [],
              Ui = new Set;
            for (let ei = ii / 2; ei >= 1 && Number.isInteger(ei); ei /= 2)
              for (let Ri = 0; Ri < ii; Ri += ei) Ui.has(Ri) || (Ui.add(Ri), ui.push(Ri));
            for (let ei = 0; ei < ii; ei++) Ui.has(ei) || ui.push(ei);
            return ui
          }()) {
          if (!ei()) break;
          ii.turnCamera(YD(Wi));
          const Ui = 0 === Wi ? await gD(ui, ei) : await hD(ui);
          if (!ei()) {
            null !== Ui && TD(Ui);
            break
          }
          if (null !== Ui) Xi.current[Wi] = Ui, Ri++, 0 === Wi && Si("stills");
          else if (0 === Wi) break
        }
        Ri > 0 && console.info(`Lucky Skin Block's Before: ${Ri} stills in ${Math.round(performance.now()-Ui)} ms`)
      }

      function ti(ii) {
        var ui, Ui;
        (null === (ui = Yi.current) || void 0 === ui ? void 0 : ui.pointerId) === ii.pointerId && (Yi.current = null, di.current || (zi.current = sD(zi.current, Xi.current), si(), null === (Ui = Gi.current) || void 0 === Ui || Ui.turnCamera(zi.current)))
      }(0, ei.useEffect)((() => {
        "stills" === vi && si()
      }), [vi, si]), (0, ei.useEffect)((() => () => {
        for (const ii of Xi.current) ii && TD(ii);
        Xi.current = []
      }), []);
      const Ti = Wi,
        qi = Ti ? {
          onPointerDown: ii => {
            null === Yi.current && (ii.currentTarget.setPointerCapture(ii.pointerId), Yi.current = {
              pointerId: ii.pointerId,
              startX: ii.clientX,
              startTurn: zi.current
            })
          },
          onPointerMove: ii => {
            const ui = Yi.current;
            var Ui;
            null !== ui && ui.pointerId === ii.pointerId && (zi.current = ui.startTurn - (ii.clientX - ui.startX) * zD, si(), di.current || null === (Ui = Gi.current) || void 0 === Ui || Ui.turnCamera(zi.current))
          },
          onPointerUp: ti,
          onPointerCancel: ti
        } : {};
      return (0, dU.jsxs)("div", {
        className: te()("DailyDropRevealFigures", {
          DailyDropRevealFiguresTurnable: Ti
        }, mi),
        children: [(0, dU.jsxs)("div", {
          className: "DailyDropRevealFigure",
          children: [(0, dU.jsxs)(qe.e, {
            level: 2,
            surface: "card",
            className: "DailyDropRevealFigureArt",
            ...qi,
            children: ["stills" === vi && (0, dU.jsx)("canvas", {
              ref: Qi,
              className: "DailyDropRevealBeforeStill"
            }), "head" === vi && (0, dU.jsx)(rD, {
              cosmetics: ui
            }), null === vi && (0, dU.jsx)(il.f, {
              outfit: ui
            })]
          }), (0, dU.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: li("dailyDrop:before")
          })]
        }), (0, dU.jsx)(DU.e, {
          name: "arrow-right",
          className: "DailyDropRevealArrow"
        }), (0, dU.jsxs)("div", {
          className: "DailyDropRevealFigure DailyDropRevealAfter",
          children: [(0, dU.jsxs)(qe.e, {
            level: 2,
            surface: "card",
            className: "DailyDropRevealFigureArt",
            children: [(0, dU.jsx)("div", {
              className: te()("DailyDropRevealLive", {
                DailyDropRevealLiveDrawn: Pi
              }),
              children: (0, dU.jsx)(Vv.b, {
                ref: Gi,
                loadingCover: !1,
                onReady: () => {
                  var ii, Ui;
                  null === (ii = Gi.current) || void 0 === ii || ii.resetCamera(), null === (Ui = Gi.current) || void 0 === Ui || Ui.setAllCosmetics(ui)
                },
                onDrawn: () => {
                  requestAnimationFrame((() => {
                    !async function() {
                      const ii = Gi.current;
                      if (!ii) return;
                      const ui = ii.getDevTools();
                      try {
                        ui && await Oi(ii, ui)
                      } catch (Wi) {
                        console.warn("Couldn't read the character preview for the Lucky Skin Block's Before", Wi)
                      } finally {
                        di.current = !1
                      }
                      if (Gi.current !== ii) return;
                      Xi.current[0] || (console.warn("The character preview gave no front still: the Lucky Skin Block's Before shows the head"), (0, ER.v)("daily_drop.before_head", "no_front_still"), Si("head")), null === Yi.current && (zi.current = sD(zi.current, Xi.current)), ii.turnCamera(zi.current), si(), ii.updateCosmetic(Ui, Ri);
                      const ei = new Promise((ii => {
                        setTimeout(ii, 1e4)
                      }));
                      await Promise.race([ii.ensureReadyForCapture(Ui), ei]).catch((ii => {
                        console.error("Failed to draw the Lucky Skin Block's piece on the character preview", ii)
                      })), Gi.current === ii && Di(!0)
                    }()
                  }))
                }
              })
            }), !Pi && (0, dU.jsx)(il.f, {
              outfit: Zi
            }), (0, dU.jsx)("div", {
              className: "DailyDropRevealTurn",
              ...qi
            })]
          }), (0, dU.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: li("dailyDrop:after")
          })]
        })]
      })
    }
    const jD = {
        closed: "opening",
        opening: "revealed",
        revealed: "shrinking",
        shrinking: "equip",
        equip: "equip",
        remind: "remind"
      },
      nD = {
        opening: 900,
        shrinking: 700
      };

    function VD(ii) {
      let {
        drop: ui,
        onClose: Ui
      } = ii;
      const {
        t: Ri
      } = (0, Ii.H)(), {
        userContext: mi
      } = (0, Wi.d)(), {
        state: li,
        view: Gi
      } = (0, ER.B)(), [vi, Si] = (0, ei.useState)("closed"), [Pi] = (0, ei.useState)((() => ({
        ...mi.getPlayerCosmetics()
      }))), [Xi] = (0, ei.useState)((() => (0, ER.i)(ui, Pi))), [Qi, Yi] = (0, ei.useState)(!1), [di, si] = (0, ei.useState)(!1), [Oi] = (0, ei.useState)((() => null === li ? Promise.resolve(null) : KR(li))), [ti, Ti] = (0, ei.useState)(null), gi = (0, Ce.d)(), {
        gameState: ri
      } = (0, Di.j)(["gameState"]);
      async function ki() {
        const ii = await Oi;
        gi.current && (null === ii ? (Ui(), async function(ii) {
          let ui = null;
          try {
            const Ui = await yR();
            null === ii || ii.remindersOn || null !== qi.i.getItem(Ui) || (ui = Ui)
          } catch (ei) {
            console.error("Failed to tell whether Lucky Skin Block reminders were ever chosen:", ei)
          }
          if (null === ui) return void await (0, fR.l)("dailyDrop");
          const Ui = ui;
          await (0, fR.l)("dailyDrop", {
            copy: {
              title: "mobilePushNotifications:optInTitle",
              subtitle: "mobilePushNotifications:offerSubtitleDailyDrop"
            },
            onAllow: () => {
              qi.i.setItem(Ui, !0), oR(null)
            }
          })
        }(li)) : ((0, fR.g)(), Ti(ii), Si("remind")))
      }

      function ji(ii) {
        null !== ti && function(ii, ui) {
          qi.i.setItem(ii.askedKey, !0), (0, nR.l)(), (0, ER.v)("daily_drop.remind", ui ? "yes" : "no"), ui && oR(ii.requester)
        }(ti, ii), Ui()
      }(0, ei.useEffect)((() => {
        (0, ER.v)("daily_drop.reveal_step", vi)
      }), [vi]), (0, ei.useEffect)((() => {
        const ii = nD[vi];
        if (void 0 === ii) return;
        const ui = setTimeout((() => {
          Si(jD[vi])
        }), ii);
        return () => {
          clearTimeout(ui)
        }
      }), [vi]);
      const ni = Ri(`dailyDrop:kind_${Xi.lU}`),
        Vi = li && Ri("dailyDrop:collected", {
          count: li.collected.length,
          total: li.total
        }),
        Hi = "revealed" === vi || "shrinking" === vi,
        Ei = "equip" !== vi && "remind" !== vi;
      return (0, dU.jsx)(vl.d, {
        className: "DailyDropRevealScreen",
        close: "remind" === vi ? () => {
          ji(!1)
        } : Ui,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        children: (0, dU.jsxs)(qe.e, {
          level: 3,
          size: "large",
          surface: "panel",
          className: te()("DailyDropReveal", {
            DailyDropRevealOpening: "opening" === vi,
            DailyDropRevealShrinking: "shrinking" === vi,
            DailyDropRevealFiguresShown: "shrinking" === vi || "equip" === vi || "remind" === vi
          }),
          children: [(0, dU.jsxs)("div", {
            className: "DailyDropRevealStage",
            children: [(0, dU.jsx)(kD, {
              className: "DailyDropRevealStageFigures",
              worn: Pi,
              lU: Xi.lU,
              GU: Xi.GU,
              prompting: !Ei
            }), ("closed" === vi || "opening" === vi) && (0, dU.jsx)(ZD.d, {
              className: "DailyDropRevealBlock",
              open: "opening" === vi
            }), Hi && (0, dU.jsx)("div", {
              className: "DailyDropRevealPiece",
              children: (0, dU.jsx)("img", {
                src: `/textures/charSkins/previews/${(0,QD.i)(Xi.lU,Xi.GU).previewTex}.png`,
                alt: ni,
                draggable: !1
              })
            })]
          }), Ei && (0, dU.jsxs)(dU.Fragment, {
            children: [(0, dU.jsxs)("div", {
              className: "DailyDropRevealCaption",
              children: [(0, dU.jsx)("div", {
                className: "DailyDropRevealTitle SmallTextBold",
                children: Hi ? ni : Ri("dailyDrop:name")
              }), "closed" === vi && (0, dU.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: Ri("dailyDrop:tapToOpen")
              }), "revealed" === vi && (0, dU.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: Ri("dailyDrop:tapToContinue")
              })]
            }), (0, dU.jsx)("button", {
              type: "button",
              className: "DailyDropRevealTap",
              "data-pad-default-focus": !0,
              "aria-label": Ri("closed" === vi ? "dailyDrop:tapToOpen" : "dailyDrop:tapToContinue"),
              onClick: () => {
                Si(jD[vi])
              }
            })]
          }), "equip" === vi && (0, dU.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, dU.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: ni
            }), (0, dU.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: Ri("dailyDrop:equipQuestion")
            }), (0, dU.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, dU.jsx)(PU.e, {
                className: "DailyDropRevealButton",
                disabled: Qi,
                touchPressOn: "pointerup",
                onClick: () => {
                  (0, ER.v)("daily_drop.not_now", ui), ki()
                },
                children: Ri("dailyDrop:notNow")
              }), (0, dU.jsx)(PU.e, {
                className: "DailyDropRevealButton",
                loading: Qi,
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  !async function() {
                    (0, ER.v)("daily_drop.equip", ui), Yi(!0), si(!1);
                    try {
                      await (0, ER.f)(mi, Xi.lU, Xi.GU)
                    } catch (ii) {
                      return console.error("Failed to equip the Lucky Skin Block's piece", ii), Yi(!1), void si(!0)
                    }
                    await ki()
                  }()
                },
                children: Ri("dailyDrop:equip")
              })]
            }), di && (0, dU.jsx)("div", {
              className: "DailyDropRevealError SmallTextBold",
              children: Ri("dailyDrop:equipFailed")
            }), !(0, Di.e)(ri) && (0, dU.jsxs)(xe.d, {
              disabled: Qi,
              onClick: () => {
                var ii;
                (0, ER.v)("daily_drop.customise", ui), ii = Xi.lU, (0, Rl.d)(), pR.h.dS(ll, ii), Zi.h.openPage(zi.r.CUSTOMISATION), Ui()
              },
              children: [Ri("dailyDrop:customise"), " ", (0, dU.jsx)(DU.e, {
                name: "arrow-right",
                className: "DailyDropRevealCustomiseArrow"
              })]
            }), Vi && (0, dU.jsxs)("div", {
              className: "DailyDropRevealProgress SmallTextLight",
              children: [Vi, "waiting" === (null === Gi || void 0 === Gi ? void 0 : Gi.kind) && ` \xb7 ${Ri("dailyDrop:nextInInline",{count:Gi.hours})}`]
            })]
          }), "remind" === vi && (0, dU.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, dU.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: Ri("dailyDrop:remindTitle")
            }), (0, dU.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: Ri("dailyDrop:remindSubtitle")
            }), (0, dU.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, dU.jsx)(PU.e, {
                className: "DailyDropRevealButton",
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  ji(!1)
                },
                children: Ri("dailyDrop:remindNo")
              }), (0, dU.jsx)(PU.j, {
                className: "DailyDropRevealButton",
                touchPressOn: "pointerup",
                onClick: () => {
                  ji(!0)
                },
                children: Ri("dailyDrop:remindYes")
              })]
            })]
          })]
        })
      })
    }

    function HD() {
      return (0, LU.e)(Au.cb, null !== Qu.appBridge.appHello && null === (0, Se.appHelloStore)())
    }

    function ED() {
      const {
        t: ii
      } = (0, Ii.H)();
      return HD() ? (0, dU.jsx)("div", {
        className: "StoreAppUpdateLine SmallTextLight",
        children: ii("dailyDrop:updateAppToBuy")
      }) : null
    }

    function fD(ii, ui) {
      const {
        t: Ui
      } = (0, Ii.H)(), Ri = function(ii, ui) {
        const {
          state: Ui,
          view: Ri
        } = (0, ER.B)(), [Wi, mi] = (0, ei.useState)(!1), [li, Gi] = (0, ei.useState)(!1), [Ii, vi] = (0, ei.useState)(null), Si = (0, ei.useRef)(null), Pi = (0, ei.useRef)(!1), Di = ui && "ready" === (null === Ri || void 0 === Ri ? void 0 : Ri.kind);
        (0, ei.useEffect)((() => {
          ii ? Di && !Pi.current && (Pi.current = !0, (0, ER.v)("daily_drop.shown", "tile")) : Pi.current = !1
        }), [ii, Di]), (0, ei.useEffect)((() => {
          ii || (di(), Gi(!1))
        }), [ii]);
        const Xi = ii && null === Ii && !(0, ER.s)(Ri);
        (0, ei.useEffect)((() => {
          Xi && Zi.h.openPage(zi.r.CUSTOMISATION)
        }), [Xi]);
        const Qi = (0, ei.useRef)(!1),
          Yi = (0, ei.useRef)(ii);

        function di() {
          null !== Si.current && (Si.current = null, vi(null))
        }
        return Yi.current = ii, {
          state: Ui,
          view: Ri,
          claiming: Wi,
          claimFailed: li,
          reveal: Ii,
          open: async function() {
            if (!Qi.current) {
              Qi.current = !0, mi(!0), Gi(!1);
              try {
                const {
                  state: ii,
                  drop: ui
                } = await (0, ER.b)();
                if (null === ii || null === ui) return;
                if (!Yi.current) return;
                (0, ER.v)("daily_drop.open", ui), Si.current = {
                  state: ii,
                  drop: ui
                }, vi(Si.current)
              } catch (ii) {
                console.error("Failed to claim the Lucky Skin Block", ii), Yi.current && Gi(!0)
              } finally {
                Qi.current = !1, mi(!1)
              }
            }
          },
          closeReveal: di
        }
      }(ii, ui);
      return {
        shown: (0, ER.s)(Ri.view) || null !== Ri.reveal,
        tile: Ri.state && Ri.view && (0, dU.jsx)(XD, {
          state: Ri.state,
          view: Ri.view,
          claiming: Ri.claiming,
          onOpen: Ri.open
        }),
        claimFailed: Ri.claimFailed && (0, dU.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: Ui("dailyDrop:claimFailed")
        }),
        reveal: Ri.reveal && (0, dU.jsx)(VD, {
          drop: Ri.reveal.drop,
          onClose: Ri.closeReveal
        })
      }
    }

    function ND(ii) {
      let {
        show: ui
      } = ii;
      const Ui = fD(ui, ui);
      return (0, Ie.J)(ui && Ui.shown, (0, Ie.M)(), (ii => {
        (0, ER.v)("daily_drop.store_only_open", ii)
      })), ui && Ui.shown ? (0, dU.jsx)(SU.c, {
        className: "Store",
        children: (0, dU.jsxs)("div", {
          className: "StoreScroller StoreDailyDropOnly",
          children: [Ui.claimFailed, Ui.tile && (0, dU.jsxs)("div", {
            className: "StoreDailyDropOnlyTile",
            children: [Ui.tile, (0, dU.jsx)(ED, {})]
          }), Ui.reveal]
        })
      }) : null
    }
    var yD = Ui(2128),
      KD = Ui(5748),
      cD = Ui(7103),
      oD = Ui(1590);

    function FD(ii) {
      let {
        close: ui
      } = ii;
      const {
        t: Ui
      } = (0, Ii.H)(), [Ri, Wi] = (0, ei.useState)(!1), mi = (li = window.location.origin, Gi = Ui("giftCard:heading"), {
        link: `${li}${yD.e}`,
        text: Gi
      });
      var li, Gi;
      return (0, dU.jsxs)("div", {
        className: "GiftCardExitPrompt",
        children: [(0, dU.jsx)(oD.c, {
          children: Ui("giftCardExitPrompt:title")
        }), (0, dU.jsx)("div", {
          className: "GiftCardExitPromptText",
          children: Ui("giftCardExitPrompt:text")
        }), (0, dU.jsxs)("div", {
          className: "GiftCardExitPromptActions",
          children: [(0, dU.jsxs)(PU.j, {
            className: "GiftCardExitPromptView",
            padDefaultFocus: !0,
            onClick: () => {
              (0, JP.d)(), ui()
            },
            children: [Ui("giftCardExitPrompt:view"), " ", (0, dU.jsx)(DU.e, {
              name: "arrow-up-right-from-square"
            })]
          }), (0, dU.jsx)(KD.b, {
            getLink: () => mi.link,
            shareText: mi.text,
            label: ii => ii ? (0, dU.jsxs)(dU.Fragment, {
              children: [(0, dU.jsx)(DU.e, {
                name: "up-from-bracket"
              }), " ", Ui("giftCardExitPrompt:share")]
            }) : (0, dU.jsxs)(dU.Fragment, {
              children: [(0, dU.jsx)(DU.e, {
                name: "copy"
              }), " ", Ui("giftCardExitPrompt:copyLink")]
            })
          })]
        }), (0, dU.jsxs)("label", {
          className: "GiftCardExitPromptNever SmallTextLight",
          children: [(0, dU.jsx)(cD.d, {
            checked: Ri,
            onChange: ii => {
              var ui;
              ui = ii.target.checked, Wi(ui), (0, wP.n)(ui)
            }
          }), Ui("giftCardExitPrompt:neverAgain")]
        }), (0, dU.jsx)(PU.N, {
          className: "GiftCardExitPromptCancel",
          onClick: ui,
          children: Ui("general:cancel")
        })]
      })
    }

    function xD(ii) {
      const ui = (0, MP.l)(),
        Ui = (0, ei.useRef)(null);
      (0, ei.useEffect)((() => {
        if (ii) return void(Ui.current = (0, wP.f)());
        const ei = Ui.current;
        if (null === ei) return;
        Ui.current = null;
        const Ri = () => {
            var ii, ui;
            return "pause" === (null !== (ii = null === (ui = (0, Xi.M)(Di.c.get("menuStack"))) || void 0 === ui ? void 0 : ui.kind) && void 0 !== ii ? ii : "pause")
          },
          Wi = () => (0, Di.e)(Di.c.get("gameState")),
          mi = (0, wP.q)(Date.now());
        (0, wP.c)({
          giftCardsInStore: ui,
          menuClosed: Ri(),
          inGame: Wi(),
          idleVisit: (0, wP.r)(ei) && "giftCardRedeem" !== (0, Ie.l)(),
          ...(0, wP.j)(),
          today: mi
        }) && function(ii) {
          if (!(0, vP.j)(window.location.pathname)) return void ii();
          let ui = 0;
          const Ui = () => {
            ui++, (0, vP.j)(window.location.pathname) && ui < 60 ? requestAnimationFrame(Ui) : ((0, vP.j)(window.location.pathname) && console.warn("Store: its URL stayed after it closed"), requestAnimationFrame(ii))
          };
          requestAnimationFrame(Ui)
        }((() => {
          Ri() && !Wi() && (0, wP.j)().lastShownDay !== mi && ((0, wP.o)(mi), AU.NotificationProvider.showCustomPopup({
            body: ii => (0, dU.jsx)(FD, {
              close: ii
            }),
            disableExitButton: !0,
            unlockPointerKey: "GiftCardExitPrompt"
          }))
        }))
      }), [ii])
    }
    var aD = Ui(4910),
      AD = Ui(5312),
      MD = Ui(39441),
      bD = Ui(39450);

    function JD(ii) {
      let {
        view: ui,
        highlight: Ui,
        scrollSignal: Ri,
        onScrolledIntoView: Wi
      } = ii;
      const {
        t: mi
      } = (0, Ii.H)(), {
        purchaseUnderWay: li,
        notice: Gi,
        needsLogin: vi,
        buyPack: Si
      } = (0, bD.g)("banner");
      (0, aD.O)(ui.arm, "banner");
      const Pi = (0, ei.useRef)(null);
      return (0, ei.useEffect)((() => {
        var ii;
        Ri > 0 && (null === (ii = Pi.current) || void 0 === ii || ii.scrollIntoView({
          block: "nearest"
        }), Wi())
      }), [Ri]), (0, dU.jsxs)(qe.e, {
        level: 3,
        size: "medium",
        ref: Pi,
        className: "NewPlayerDealBanner",
        children: [(0, dU.jsxs)("div", {
          className: "NewPlayerDealBannerHead",
          children: [(0, dU.jsx)("div", {
            className: "NewPlayerDealBannerTitle",
            children: mi("newPlayerDeal:title")
          }), (0, dU.jsx)(MD.d, {
            endsAt: ui.endsAt
          })]
        }), (0, dU.jsx)(MD.g, {
          view: ui,
          needsLogin: vi,
          busy: li,
          highlight: Ui,
          onBuy: ii => {
            Si(ui, ii)
          }
        }), (0, dU.jsx)(AD.e, {
          notice: Gi,
          className: "SmallTextBold NewPlayerDealNotice",
          boxed: !0
        })]
      })
    }
    Ui(39448);
    var wD = Ui(4918);

    function BD(ii) {
      let {
        wallet: ui,
        close: Ui
      } = ii;
      const {
        t: ei
      } = (0, Ii.H)();
      return (0, dU.jsxs)("div", {
        className: "NewPlayerDealGiftNotice",
        children: [(0, dU.jsxs)("div", {
          className: "NewPlayerDealGiftNoticeRows",
          children: [(0, dU.jsx)("span", {
            children: ei("newPlayerDeal:giftable")
          }), (0, dU.jsx)(Ke.h, {
            amount: (0, MU.getGiftableBalance)(ui)
          }), (0, dU.jsx)("span", {
            children: ei("newPlayerDeal:ungiftable")
          }), (0, dU.jsx)(Ke.h, {
            amount: ui.ungiftable
          })]
        }), (0, dU.jsx)("div", {
          className: "NewPlayerDealGiftNoticeWhy",
          children: ei("newPlayerDeal:ungiftableWhy")
        }), (0, dU.jsx)(PU.j, {
          className: "NewPlayerDealGiftNoticeOk",
          onClick: Ui,
          children: ei("general:ok")
        })]
      })
    }

    function pD(ii) {
      AU.NotificationProvider.showCustomPopup({
        body: ui => (0, dU.jsx)(BD, {
          wallet: ii,
          close: ui
        }),
        middleScreenPopupClassName: "NewPlayerDealGiftNoticePopup",
        disableExitButton: !0
      })
    }
    const LD = {
        kind: "board"
      },
      CD = {
        display: "none"
      };
    let iZ = !1;
    (0, Ie.A)(lD.prefetchStoreOffers);
    const uZ = (0, ei.memo)((function(ii) {
      var ui, Ui;
      let {
        show: Ri
      } = ii;
      const {
        t: mi
      } = (0, Ii.H)(), {
        userContext: li
      } = (0, Wi.d)(), Gi = (0, Se.usePurchasesAllowed)(), vi = li !== Gu.NULL_USER_CONTEXT, Si = (0, nS.g)(li, Ri), [Pi, Xi] = (0, OS.c)(), {
        pageTabs: Qi
      } = (0, ei.useContext)(vU.h), {
        page: zi,
        urlMode: Yi,
        goTo: di
      } = (0, VS.c)(), si = function(ii) {
        return "superRank" === ii.kind ? "superRank" : "pack" === ii.kind ? ii.pack : null
      }(zi), {
        gameState: Oi
      } = (0, Di.j)(["gameState"]), ti = (0, Zi.i)(), Ti = "landingPage" === Oi;
      yS(Ri && ti && Ti, "pack" === zi.kind), (0, Ue.i)(Ri), xD(Ri);
      const qi = (0, MP.l)();
      (0, ei.useEffect)((() => {
        ti && (0, lD.prefetchStoreOffers)(Ti)
      }), [ti, Ti]), (0, ei.useEffect)((() => {
        ti && !Ri && Ti && (0, KS.t)()
      }), [ti, Ri, Ti]);
      const [gi, ri] = (0, ei.useState)(0), ki = (0, ei.useRef)(0), [ji, ni] = (0, ei.useState)(null), [Vi, Hi] = (0, ei.useState)(null), [Ei, fi] = (0, ei.useState)(null), [yi, Ki] = (0, ei.useState)(null), [ci, oi] = (0, ei.useState)(0), Fi = (0, ei.useRef)(null), xi = (0, ei.useRef)(null), [ai, Ai] = (0, ei.useState)(!1), Mi = (0, ei.useRef)(null), bi = (0, ei.useRef)(null), Ji = (0, ei.useRef)(null), wi = (0, ei.useRef)(null), Bi = (0, ei.useRef)(!1), Li = (0, Ie.M)(), Ci = (0, ei.useRef)(0);

      function iu() {
        ri((ii => ii + 1))
      }(0, ei.useEffect)((() => {
        if (Ri) {
          if (iZ = !0, (0, Ie.o)(), Li && Li.seq !== Ci.current) {
            var ii;
            Ci.current = Li.seq, "loginResume" !== Li.source && (0, Ie.G)();
            const ui = (0, Ie.e)(Li);
            Yi || di(ui), Ki(null !== (ii = Li.highlight) && void 0 !== ii ? ii : null);
            const Ui = "newPlayerDeal" === Li.source || "loginResume" === Li.source && void 0 !== Li.highlight && (0, aD.e)(li).includes(Li.highlight);
            oi((ii => Ui ? ii + 1 : 0)), Hi(null), "gift" === Li.mode && Li.giftRecipientName ? Si.choose(Li.giftRecipientName, "prefilled") : Si.clear(), "gift" !== Li.mode || Li.giftRecipientName || iu()
          }
        } else oi(0)
      }), [Ri, Li]), (0, Ie.J)(Ri, Li, (ii => {
        (0, Ni.reportAnalyticsClick)({
          id: "store.open",
          value: ii
        })
      }));
      const uu = (0, aD.N)(),
        Uu = null !== yi && null === uu && null === (0, aD.f)((0, aD.b)(li)) && (0, aD.e)(li).includes(yi);
      (0, ei.useEffect)((() => {
        if (!yi) return;
        const ii = setTimeout((() => {
          Ki(null)
        }), Uu ? 15e3 : 4e3);
        return () => {
          clearTimeout(ii)
        }
      }), [yi, Uu]), (0, ei.useLayoutEffect)((() => {
        if (!Ri) return Ji.current = null, void(wi.current = null);
        var ii, ui;
        if (si) return Ji.current = si, void(null === (ii = xi.current) || void 0 === ii || null === (ui = ii.querySelector(".StoreDetailBackButton, .CosmeticShopDetailBackButton")) || void 0 === ui || ui.focus());
        const Ui = Fi.current;
        if (Ui && Ji.current) {
          const ii = wi.current;
          null !== ii && (Ui.scrollTop = ii);
          const ui = Ui.querySelector(`[data-store-item="${Ji.current}"]`);
          if (ui) {
            const ei = ui.getBoundingClientRect(),
              Ri = Ui.getBoundingClientRect();
            ui.focus({
              preventScroll: null !== ii && ei.bottom > Ri.top && ei.top < Ri.bottom
            })
          }
          Ji.current = null
        }
      }), [si, Ri]), (0, ei.useEffect)((() => {
        Hi(null)
      }), [Si.query, si]), (0, ei.useEffect)((() => {
        if (!Ei) return;
        const ii = setTimeout((() => {
          fi(null)
        }), 8e3);
        return () => {
          clearTimeout(ii)
        }
      }), [Ei]);
      const eu = li.superRankInfo,
        Ru = li.getOwnedCosmeticPacks(),
        Wu = (0, jS.r)(Si.query),
        mu = (0, jS.g)({
          mode: Wu,
          playerKnown: vi,
          superRankInfo: eu,
          soldTierId: (0, cU.p)(Date.now()).product.tierId,
          now: Date.now(),
          ownedPacks: Ru,
          packs: tS.s,
          recipient: Si.recipient
        }),
        lu = li.isLoggedIn();
      (0, ei.useEffect)((() => {
        if (!lu || !Ri) return;
        const ii = (0, aD.e)(li),
          ui = (0, Ie.G)((ui => !0 !== ui.newPlayerDeal && !ii.includes(ui.item))),
          Ui = ui && (0, jS.n)(ui, tS.s);
        ui && Ui && ((0, Ni.reportAnalyticsClick)({
          id: "store.login_resume",
          value: ui.item
        }), (0, Ie.s)(Ui))
      }), [lu, Ri]);
      const Iu = Ri && "gift" === Wu,
        vu = (0, ei.useRef)(Iu);
      vu.current = Iu;
      const Su = "none" !== Si.recipient.status,
        Pu = (0, ei.useRef)(!1);
      (0, ei.useEffect)((() => {
        Iu ? Su && !Pu.current && (Pu.current = !0, async function(ii) {
          var ui;
          if ("gift" === (null === (ui = (0, wD.m)()) || void 0 === ui ? void 0 : ui.show)) return void pD(wD.b);
          const Ui = await (0, MU.getPremiumCurrencyWallet)();
          null !== Ui && Ui.ungiftable > 0 && ii() && pD(Ui)
        }((() => vu.current))) : Pu.current = !1
      }), [Iu, Su]);
      const Du = (0, jS.t)({
        superRankDaysLeft: mu.superRankDaysLeft,
        openedThisSession: iZ || Ri,
        seenNewItems: (0, Ie.m)()
      });
      (0, ei.useEffect)((() => {
        (0, Ie.D)(Du)
      }), [Du]);
      const Zu = "self" === Wu,
        Xu = fD(Ri, Ri && Zu && "board" === zi.kind);
      if (!Ri || !Gi) return ai && Ai(!1), null;
      const Qu = Xi > Pi,
        zu = Qu && Pi <= 700,
        Yu = !zu && Xi <= 420,
        du = "gift" === Wu ? (0, jS.m)(Si.recipient) : null,
        su = null !== ji,
        Ou = "gift" === Wu ? {
          name: du,
          cosmetics: Si.recipientCosmetics,
          gift: !0
        } : {
          name: vi && li.getPlayerName() || null,
          cosmetics: li.getPlayerCosmetics(),
          gift: !1
        };

      function tu(ii, ui) {
        (0, Ni.reportAnalyticsClick)({
          id: "store.purchase_done",
          value: `${ui?"gift":"self"}:${ii}`
        }), ui && (Si.recordGift(ui.name, ii), Tu(ui))
      }

      function Tu(ii) {
        (0, nS.d)({
          name: ii.name,
          cosmetics: ii.cosmetics
        }), di(LD), fi((ui => {
          var Ui;
          return {
            name: ii.name,
            seq: (null !== (Ui = null === ui || void 0 === ui ? void 0 : ui.seq) && void 0 !== Ui ? Ui : 0) + 1
          }
        }))
      }
      async function qu(ii) {
        var ui, Ui;
        if (Bi.current) return;
        Hi(null), Ki(null);
        const ei = "gift" === Wu ? {
          name: (0, jS.m)(Si.recipient),
          cosmetics: Si.recipientCosmetics
        } : null;
        if (ei && !ei.name) return void iu();
        const Ri = "superRank" === ii ? (0, cU.p)(Date.now()).id : (0, TS.b)(ii),
          Wi = (0, Ie.l)();
        Bi.current = !0;
        const mi = await (0, rS.j)(Ri, null !== (ui = null === ei || void 0 === ei ? void 0 : ei.name) && void 0 !== ui ? ui : null, hU.f, Wi);
        if (Bi.current = !1, !mi) return;
        ni(ii);
        const li = await MU.premiumCurrencyWalletStore.purchase(Ri, null !== (Ui = null === ei || void 0 === ei ? void 0 : ei.name) && void 0 !== Ui ? Ui : null, mi, Wi);
        if (ni(null), li) return li === qS.e.rankTierNotSold && (0, Ue.e)(Ri), void Hi(li);
        tu(ii, ei), ei ? (0, kS.g)(mi) : (0, DD.c)(Ri)
      }
      const hu = te()("Store", {
        StoreGift: "gift" === Wu,
        StorePortrait: zu,
        StoreCompact: Yu
      });
      let gu = null;
      if ("pack" === zi.kind) {
        const ii = zi.pack,
          ui = mu.packs.find((ui => ui.pack === ii)),
          Ui = "error" === Si.recipient.status ? Si.recipient.error : null,
          ei = null !== Vi && void 0 !== Vi ? Vi : Ui;
        gu = (0, dU.jsx)(SU.c, {
          ref: xi,
          className: "CosmeticShopContainer",
          clearFoot: !0,
          children: (0, dU.jsx)(gS.e, {
            pack: ii,
            onBack: () => {
              di(LD)
            },
            onPurchased: () => {
              tu(ii, null)
            },
            giftCta: ui && (0, dU.jsx)(AS.f, {
              state: "gift" === Wu ? ui.state : "needsRecipient",
              item: ii,
              price: (ru = ii, "superRank" === ru ? (0, cU.p)(Date.now()).price : (0, TS.f)(ru)),
              busy: su,
              onAct: () => {
                qu(ii)
              },
              onNeedRecipient: () => {
                Mi.current ? Mi.current.focus() : bi.current ? bi.current.open() : (di(LD), iu())
              },
              highlight: yi === ii
            }),
            giftNote: ei && mi(ei),
            recipientInput: (0, dU.jsx)(aS, {
              giftRecipient: Si,
              selfName: vi ? li.getPlayerName() : "",
              inputRef: Mi,
              pickerRef: bi
            }),
            onBuyForYourself: Si.clear,
            ownedPacks: Ru,
            startAsGift: "gift" === Wu,
            highlightCta: yi === ii
          }, ii)
        })
      }
      var ru;
      "superRank" === zi.kind && null !== mu.superRank && (gu = (0, dU.jsx)(SU.c, {
        ref: xi,
        className: te()(hu, "StoreDetailView"),
        clearFoot: !0,
        children: (0, dU.jsx)(vD, {
          state: mu.superRank.state,
          daysLeft: mu.superRankDaysLeft,
          wearer: Ou,
          mode: Wu,
          giftName: du,
          busy: su,
          highlight: "superRank" === yi,
          purchaseError: Vi,
          onBack: () => {
            di(LD)
          },
          onChooseRecipient: () => {
            di(LD), iu()
          },
          onAct: () => {
            qu("superRank")
          }
        })
      }));
      const ku = null === gu;
      if (ku && !ai && Ai(!0), !ku && !ai) return gu;
      const ju = (0, dU.jsx)(cS.c, {
        selfName: vi ? li.getPlayerName() : "",
        giftRecipient: Si,
        suggestionsVersion: null !== (ui = null === Ei || void 0 === Ei ? void 0 : Ei.seq) && void 0 !== ui ? ui : 0,
        pulseSignal: ku ? gi : 0,
        focusedSignalRef: ki,
        disabled: su || !vi,
        self: qi ? "menu" : "radio",
        onAskForName: iu
      });
      return (0, dU.jsxs)(dU.Fragment, {
        children: [gu, (0, dU.jsx)(SU.c, {
          className: hu,
          style: ku ? void 0 : CD,
          children: (0, dU.jsxs)("div", {
            ref: Fi,
            className: "StoreScroller",
            onScroll: ii => {
              ku && (wi.current = ii.currentTarget.scrollTop)
            },
            children: [(Qu || Qi) && ju, !Qu && !Qi && ku && (0, dU.jsx)(vU.f, {
              children: (0, dU.jsx)("div", {
                className: te()("StoreBarControls", {
                  StoreCompact: Yu
                }),
                children: ju
              })
            }), Ei && (0, dU.jsxs)(qe.e, {
              level: 3,
              className: "StoreNotice StoreNoticeGiftSent",
              onClick: () => {
                fi(null)
              },
              children: [(0, dU.jsx)(hS.c, {
                showSignal: Ei.seq
              }), jS.e, " ", mi("store:giftSent", {
                name: Ei.name
              })]
            }, Ei.seq), !Ei && Vi && (0, dU.jsx)("div", {
              className: "StoreNotice StoreNoticeError",
              children: mi(Vi)
            }), Zu && Xu.claimFailed, (0, dU.jsx)(uD, {
              layout: mu,
              hidden: !ku,
              mountAtOnce: null !== Ji.current,
              bundleGift: "gift" === Wu ? {
                recipientName: du,
                lookingUp: "pending" === Si.recipient.status,
                busy: su,
                onNeedRecipient: iu,
                onSent: ii => {
                  (0, Ni.reportAnalyticsClick)({
                    id: "store.purchase_done",
                    value: "gift:superGems"
                  }), Tu({
                    name: ii,
                    cosmetics: Si.recipientCosmetics
                  })
                }
              } : null,
              superRankTotalDays: (0, jS.u)(eu),
              busy: su,
              highlightItem: yi,
              onOpen: function(ii) {
                (0, Ni.reportAnalyticsClick)({
                  id: "store.item_open",
                  value: ii
                }), di((0, Ie.h)(ii))
              },
              onAct: qu,
              onNeedRecipient: iu,
              dailyDropTile: Zu && Xu.tile,
              rankWearer: Ou,
              portrait: zu,
              memberCoresShown: "self" === Wu && Ti,
              dealPackCount: null !== (Ui = null === uu || void 0 === uu ? void 0 : uu.packs.length) && void 0 !== Ui ? Ui : 0,
              dealBanner: "self" === Wu && null !== uu && (0, dU.jsx)(JD, {
                view: uu,
                highlight: yi,
                scrollSignal: ci,
                onScrolledIntoView: () => {
                  oi(0)
                }
              })
            }), Xu.reveal]
          })
        })]
      })
    }));
    var UZ = Ui(13124),
      eZ = Ui(6033),
      RZ = Ui(3122),
      WZ = Ui(5215),
      mZ = Ui(1815),
      lZ = Ui(5693),
      GZ = Ui(5958),
      IZ = Ui(5846);

    function vZ(ii) {
      let {
        children: ui
      } = ii;
      const {
        t: Ui
      } = (0, Ii.H)();
      return (0, dU.jsxs)(GZ.c, {
        className: "SocialMenuBox SocialMenuParty",
        children: [(0, dU.jsx)(IZ.e, {
          label: (0, dU.jsxs)(dU.Fragment, {
            children: [(0, dU.jsx)(DU.e, {
              name: "user-group"
            }), " ", Ui("socialBar:party")]
          })
        }), (0, dU.jsx)(lZ.c, {}), ui]
      })
    }
    var SZ = Ui(5839),
      PZ = Ui(5701),
      DZ = Ui(5870),
      ZZ = Ui(5949),
      XZ = Ui(5884),
      QZ = Ui(5722),
      zZ = Ui(4446),
      YZ = Ui(3078),
      dZ = Ui(3165),
      sZ = Ui(2675),
      OZ = Ui(5830),
      tZ = Ui(5828),
      TZ = Ui(3227),
      qZ = Ui(1236);

    function hZ(ii) {
      Ze.b.removeFriendFromState(ii)
    }

    function gZ(ii) {
      let {
        friends: ui,
        loading: Ui,
        followsLeader: ei,
        showHiddenLocationWarning: Ri
      } = ii;
      const {
        t: mi
      } = (0, Ii.H)(), {
        userContext: li
      } = (0, Wi.d)();
      return (0, dU.jsxs)(GZ.c, {
        className: "SocialMenuBox SocialMenuFriends",
        children: [(0, dU.jsx)(IZ.e, {
          label: (0, dU.jsxs)(dU.Fragment, {
            children: [(0, dU.jsx)(DU.e, {
              name: sZ.d
            }), " ", mi("socialBar:friends")]
          }),
          meta: (0, dU.jsxs)(dU.Fragment, {
            children: [(0, dU.jsx)(IZ.d, {
              count: ui.length
            }), ui.length >= (0, xU.c)(li.getPlayerRanks()) && (0, dU.jsx)("span", {
              className: "SocialSectionTitleLimit",
              children: mi("socialBar:limitReached")
            })]
          })
        }), Ri && (0, dU.jsxs)("div", {
          className: "SocialMenuHiddenLocationWarning",
          children: [(0, dU.jsx)("div", {
            className: "SocialMenuHiddenLocationWarningIcon",
            children: (0, dU.jsx)(DU.e, {
              name: "info-circle"
            })
          }), (0, dU.jsx)("div", {
            className: "SocialMenuHiddenLocationWarningText",
            children: mi("socialBar:locationIsHidden")
          })]
        }), Ui && (0, dU.jsx)("div", {
          className: "SocialMenuLoading",
          children: (0, dU.jsx)(ZU.e, {})
        }), !Ui && 0 === ui.length && (0, dU.jsx)(ZZ.c, {
          icon: "user-plus",
          children: mi("socialBar:noFriends")
        }), !Ui && ui.length > 0 && (0, dU.jsx)("div", {
          className: "PlayerRows",
          children: (0, dU.jsx)(PG.b, {
            lazyLoadedClassName: "SocialMenuFriendsLazy",
            observerUpdateDeps: [ui],
            observerRoot: "SocialMenu",
            rootMargin: "300% 0px 300% 0px",
            settleScrolls: !0,
            widenAfterPaint: !0,
            children: ui.map(((ii, Ui) => (0, dU.jsx)(PZ.d, {
              playerSocialPreview: ii,
              isFriend: !0,
              hideFriendBadge: !0,
              onFriendRemoved: hZ,
              zIndex: ui.length - Ui,
              children: (0, dU.jsx)(PZ.b, {
                friend: ii,
                followsLeader: ei,
                analyticsSurface: "social_menu"
              })
            }, `${ii.name}_${ii.isError}`)))
          })
        })]
      })
    }
    var rZ = Ui(5808);

    function kZ(ii) {
      let {
        show: ui
      } = ii;
      return ui ? (0, dU.jsx)(jZ, {}) : null
    }

    function jZ() {
      const {
        t: ii
      } = (0, Ii.H)(), {
        followsLeader: ui,
        partyInformation: Ui
      } = (0, RZ.m)(), {
        loading: Ri,
        friends: Wi,
        requests: mi,
        invites: li,
        sameNetwork: Gi
      } = (0, Ze.j)(), {
        hideSocialLocationFrom: vi
      } = (0, Di.j)(["hideSocialLocationFrom"]), Si = qZ.n && (0, xU.l)(vi), [Pi, Zi] = (0, ei.useState)(TZ.k);
      (0, ei.useEffect)((() => {
        (0, TZ.d)()
      }), []);
      const Xi = (0, WZ.h)(),
        Qi = mi.map((ii => ii.name)),
        {
          state: zi,
          recentRequesters: Yi
        } = (0, QZ.l)(),
        di = new Map([...("loaded" === zi.status ? zi.recentPlayers : []).map((ii => [ii.preview.name, ii])), ...Yi.map((ii => [ii.name, ii]))]);
      return (0, dU.jsx)(SU.c, {
        children: (0, dU.jsx)("div", {
          className: "SocialMenu",
          ref: Xi,
          children: (0, dU.jsxs)("div", {
            className: "SocialMenuColumns",
            children: [(0, dU.jsxs)("div", {
              className: "SocialMenuSide",
              children: [(0, dU.jsx)(vZ, {
                children: !(0, rZ.d)() && (0, dU.jsx)(SZ.e, {
                  title: ii("socialBar:inviteFriendsToParty"),
                  players: (0, SZ.i)(Wi, Ui),
                  areFriends: !0,
                  surface: "party_box",
                  shownBeforeMore: 3
                })
              }), (0, dU.jsxs)(GZ.c, {
                className: "SocialMenuBox SocialMenuAddFriend",
                children: [(0, dU.jsx)(IZ.e, {
                  label: (0, dU.jsxs)(dU.Fragment, {
                    children: [(0, dU.jsx)(DU.e, {
                      name: "user-plus"
                    }), " ", ii("socialBar:addFriend")]
                  })
                }), (0, dU.jsx)(tZ.c, {
                  analyticsValue: "social_menu"
                }), (0, dU.jsx)(OZ.c, {
                  surface: "social_menu",
                  prefetchOnMount: !0
                })]
              }), li.length > 0 && (0, dU.jsxs)(GZ.c, {
                className: "SocialMenuBox SocialMenuInvites",
                children: [(0, dU.jsx)(IZ.e, {
                  label: (0, dU.jsxs)(dU.Fragment, {
                    children: [(0, dU.jsx)(DU.e, {
                      name: "bell"
                    }), " ", ii("socialBar:invites")]
                  }),
                  meta: (0, dU.jsx)(IZ.d, {
                    count: li.length
                  })
                }), li.map((ui => (0, dU.jsxs)("div", {
                  className: "SocialMenuInvite",
                  children: [(0, dU.jsx)("div", {
                    className: "SocialMenuInviteIcon",
                    children: (0, dU.jsx)(zZ.b, {
                      invite: ui
                    })
                  }), (0, dU.jsx)("div", {
                    className: "SocialMenuInviteText",
                    children: (0, dU.jsx)(zZ.f, {
                      invite: ui
                    })
                  }), (0, dU.jsx)(PU.j, {
                    className: "SocialMenuInviteJoin SmallTextLight",
                    onClick: () => {
                      (0, YZ.f)(ui)
                    },
                    analyticsClick: (0, YZ.g)(ui, !0, "social_menu"),
                    children: "playRequest" === ui.destination.kind ? ii("general:accept") : ii("general:join")
                  }), (0, dU.jsx)(mZ.i, {
                    tooltipInner: (0, dU.jsx)(dU.Fragment, {
                      children: ii("general:decline")
                    }),
                    delayShow: 0,
                    children: (0, dU.jsx)(PU.f, {
                      className: "SocialMenuInviteDecline",
                      padDefaultFocus: "invite" === (null === Pi || void 0 === Pi ? void 0 : Pi.kind) && Pi.inviteId === ui.id,
                      onClick: () => {
                        Ze.b.declineInvite(ui.id)
                      },
                      analyticsClick: (0, YZ.g)(ui, !1, "social_menu"),
                      children: (0, dU.jsx)(DU.e, {
                        name: "xmark"
                      })
                    })
                  })]
                }, ui.id)))]
              }), (0, dU.jsxs)(GZ.c, {
                className: "SocialMenuBox SocialMenuRequests",
                children: [(0, dU.jsx)(IZ.e, {
                  label: (0, dU.jsxs)(dU.Fragment, {
                    children: [(0, dU.jsx)(DU.e, {
                      name: sZ.e
                    }), " ", ii("socialBar:requests")]
                  }),
                  meta: (0, dU.jsxs)(dU.Fragment, {
                    children: [(0, dU.jsx)(IZ.d, {
                      count: mi.length
                    }), mi.length === xU.p && (0, dU.jsx)("span", {
                      className: "SocialSectionTitleLimit",
                      children: ii("socialBar:limitReached")
                    })]
                  })
                }), Ri && (0, dU.jsx)("div", {
                  className: "SocialMenuLoading",
                  children: (0, dU.jsx)(ZU.e, {})
                }), !Ri && 0 === mi.length && (0, dU.jsx)(ZZ.c, {
                  icon: "user-check",
                  children: ii("socialBar:noFriendRequests")
                }), !Ri && mi.length > 0 && (0, dU.jsx)("div", {
                  className: "PlayerRows",
                  children: (0, dU.jsx)(PG.b, {
                    lazyLoadedClassName: "SocialMenuRequestsLazy",
                    observerRoot: "PlayerRows",
                    observerUpdateDeps: [mi],
                    children: mi.map(((ui, Ui) => {
                      const ei = di.get(ui.name);
                      return (0, dU.jsxs)(PZ.d, {
                        playerSocialPreview: ui,
                        zIndex: mi.length - Ui,
                        padDefaultFocus: (0, TZ.g)(Pi, ui.name, Ui),
                        status: ei && (0, dU.jsx)(XZ.b, {
                          gameNameWithVariation: ei.gameNameWithVariation,
                          isPrivateLobby: ei.isPrivateLobby
                        }),
                        children: [(0, dU.jsx)(mZ.i, {
                          tooltipInner: (0, dU.jsx)(dU.Fragment, {
                            children: ii("general:accept")
                          }),
                          delayShow: 0,
                          children: (0, dU.jsx)(PU.e, {
                            className: "FriendRequestButton",
                            onClick: () => {
                              Zi((0, TZ.e)(Qi, Ui)), (0, dZ.e)(ui.name, !0, {
                                source: "social_menu",
                                announceFriend: !1
                              })
                            },
                            analyticsClick: {
                              id: "social.accept_friend_request",
                              value: "social_menu"
                            },
                            children: (0, dU.jsx)(DU.e, {
                              name: "check"
                            })
                          })
                        }), (0, dU.jsx)(mZ.i, {
                          tooltipInner: (0, dU.jsx)(dU.Fragment, {
                            children: ii("general:decline")
                          }),
                          delayShow: 0,
                          children: (0, dU.jsx)(PU.f, {
                            className: "FriendRequestButton",
                            onClick: () => {
                              Zi((0, TZ.e)(Qi, Ui)), (0, dZ.e)(ui.name, !1, {
                                source: "social_menu"
                              })
                            },
                            analyticsClick: {
                              id: "social.decline_friend_request",
                              value: "social_menu"
                            },
                            children: (0, dU.jsx)(DU.e, {
                              name: "xmark"
                            })
                          })
                        })]
                      }, `${ui.name}_${ui.isError}`)
                    }))
                  })
                })]
              }), (0, dU.jsx)(XZ.e, {}), qZ.n && !Ri && Gi.length > 0 && (0, dU.jsxs)(GZ.c, {
                className: "SocialMenuBox SocialMenuSameNetwork",
                children: [(0, dU.jsx)(IZ.e, {
                  label: (0, dU.jsxs)(dU.Fragment, {
                    children: [(0, dU.jsx)(DU.e, {
                      name: "wifi"
                    }), " ", ii("socialBar:sameNetwork")]
                  }),
                  meta: (0, dU.jsx)(IZ.d, {
                    count: Gi.length
                  })
                }), (0, dU.jsx)(DZ.e, {
                  players: Gi,
                  friends: Wi,
                  followsLeader: ui
                })]
              })]
            }), (0, dU.jsx)("div", {
              className: "SocialMenuSide",
              children: (0, dU.jsx)(gZ, {
                friends: Wi,
                loading: Ri,
                followsLeader: ui,
                showHiddenLocationWarning: Si
              })
            })]
          })
        })
      })
    }
    var nZ = Ui(5470),
      VZ = Ui(3229),
      HZ = Ui(5484),
      EZ = Ui(2080),
      fZ = Ui(5450);
    let NZ = null,
      yZ = 0;
    var KZ = Ui(39455),
      cZ = Ui(1182),
      oZ = Ui(5438);

    function FZ(ii) {
      let {
        count: ui,
        claiming: Ui
      } = ii;
      const {
        t: ei
      } = (0, Ii.H)();
      return 0 === ui ? null : (0, dU.jsx)(PU.j, {
        className: "SeasonPassClaimAllButton",
        loading: Ui,
        onClick: () => {
          Wl.b.claimAll().catch((ii => {
            console.error("Failed to claim all season pass rewards", ii)
          }))
        },
        children: ei("seasonPass:claimAll", {
          count: ui
        })
      })
    }

    function xZ(ii) {
      let {
        view: ui,
        claiming: Ui
      } = ii;
      const {
        t: ei
      } = (0, Ii.H)(), {
        userContext: Ri
      } = (0, Wi.d)(), {
        config: mi,
        state: li,
        tier: Gi,
        xpIntoTier: vi,
        xpForNextTier: Si,
        placeholder: Pi
      } = ui, Di = Date.now(), Zi = (0, HZ.q)(ui, Di), Xi = Gi >= mi.tierCount, Qi = !Pi && Zi && !Xi && Si > 0, zi = Si > 0 && !Xi ? Math.min(100, vi / Si * 100) : 100, Yi = (0, HZ.k)(ui, Di);
      return (0, dU.jsxs)("header", {
        className: "SeasonPassHeader",
        children: [(0, dU.jsxs)("div", {
          className: "SeasonPassHeaderTitleBlock",
          children: [(0, dU.jsxs)("div", {
            className: "SeasonPassHeaderTitleRow",
            children: [(0, dU.jsx)("h1", {
              className: "SeasonPassHeaderTitle",
              children: ei("seasonPass:titleSeason", {
                season: (0, PP.K)(ei, li.seasonId)
              })
            }), (0, dU.jsx)(mZ.e, {
              className: "SeasonPassHeaderInfo",
              icon: "circle-question",
              hoverInfo: (0, dU.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, dU.jsx)("li", {
                  children: ei("seasonPass:infoEarnXp", {
                    xp: KZ.d
                  })
                }), (0, dU.jsx)("li", {
                  children: ei("seasonPass:infoTiers", {
                    xp: mi.xpPerTier,
                    tiers: mi.tierCount
                  })
                }), (0, dU.jsx)("li", {
                  children: ei("seasonPass:infoTracks")
                }), (0, dU.jsx)("li", {
                  children: ei("seasonPass:infoHyperLater")
                })]
              })
            })]
          }), (0, dU.jsxs)("span", {
            className: "SeasonPassHeaderTimeLeft",
            children: [(0, dU.jsx)(DU.e, {
              name: "hourglass"
            }), " ", Zi ? ei("seasonPass:endsIn", {
              time: (0, oZ.c)((ui.endsAtMs - Di) / 6e4)
            }) : (0, PP.e)(ui.claimEndsAtMs, ei, Di)]
          })]
        }), (0, dU.jsxs)("div", {
          className: "SeasonPassHeaderProgress",
          children: [(0, dU.jsxs)("div", {
            className: "SeasonPassHeaderProgressRow",
            children: [(0, dU.jsx)("span", {
              className: "SeasonPassHeaderTierBadge",
              title: ei("seasonPass:tier"),
              "aria-label": Pi ? void 0 : `${ei("seasonPass:tier")} ${Gi}`,
              children: !Pi && Gi
            }), (0, dU.jsxs)("div", {
              className: "SeasonPassHeaderBar",
              role: "progressbar",
              "aria-valuemin": 0,
              "aria-valuemax": 100,
              "aria-valuenow": Pi ? void 0 : Math.round(zi),
              "aria-busy": Pi,
              children: [(0, dU.jsx)("div", {
                className: "SeasonPassHeaderBarFill",
                style: {
                  width: `${zi}%`
                }
              }), (0, dU.jsxs)("span", {
                className: "SeasonPassHeaderBarText SmallTextBold",
                children: [!Pi && Xi && ei("seasonPass:passComplete"), Qi && ei("seasonPass:xpProgress", {
                  xp: vi,
                  xpForNextTier: Si
                })]
              })]
            }), Qi && (0, dU.jsxs)(dU.Fragment, {
              children: [(0, dU.jsx)(DU.e, {
                className: "SeasonPassHeaderNextArrow",
                name: "caret-right"
              }), (0, dU.jsx)("span", {
                className: "SeasonPassHeaderNextTier",
                children: Gi + 1
              })]
            })]
          }), (0, dU.jsxs)("div", {
            className: "SeasonPassHeaderFootnotes",
            children: [Zi && !Xi && Yi && (0, dU.jsxs)("span", {
              className: "SeasonPassHeaderBoost",
              children: [(0, dU.jsx)(DU.e, {
                name: "angles-up"
              }), " ", ei("seasonPass:xpBoostActive", {
                multiplier: Yi.multiplier,
                time: (0, oZ.c)(Math.ceil((Yi.endsAtMs - Di) / 6e4))
              })]
            }), Zi && !Xi && !Yi && (0, dU.jsx)("span", {
              className: "SeasonPassHeaderHint",
              children: ei("seasonPass:playToEarn")
            }), Ri.type === cZ.d.ANONYMOUS && (0, dU.jsx)("span", {
              className: "SeasonPassHeaderGuest",
              children: ei("seasonPass:logInToKeep")
            })]
          })]
        }), (0, dU.jsx)(FZ, {
          count: ui.claimable.length,
          claiming: Ui
        })]
      })
    }
    var aZ = Ui(5516),
      AZ = Ui(5303),
      MZ = Ui(39463),
      bZ = Ui(39479),
      JZ = Ui(39472);

    function wZ(ii) {
      let {
        view: ui
      } = ii;
      const {
        t: Ui,
        selectedLanguage: Ri
      } = (0, Ii.H)(), {
        config: Wi,
        state: mi
      } = ui, li = Wi.tierCount, Gi = (0, HZ.q)(ui) ? (0, nZ.j)(Wi, mi.xp, li) : null, [vi, Si] = (0, ei.useState)(null), Pi = (0, ei.useRef)(!0);
      if ((0, ei.useEffect)((() => (Pi.current = !0, () => {
          Pi.current = !1
        })), []), null === Gi && null === vi) return null;
      return (0, dU.jsx)("div", {
        className: "SeasonPassTrackUnlockAll",
        children: (0, dU.jsx)(mZ.i, {
          tooltipInner: (0, dU.jsx)("div", {
            className: "CircleInfoTooltip",
            children: Ui(mi.hasHyperRank ? "seasonPass:unlockAllTooltipHyper" : "seasonPass:unlockAllTooltip")
          }),
          placement: "top",
          children: (0, dU.jsx)(PU.j, {
            loading: null !== vi,
            onClick: () => {
              null !== Gi && null === vi && (async ii => {
                const ui = (0, nZ.h)(Wi, {
                  tier: li,
                  track: mi.hasHyperRank ? "hyper" : "free"
                });
                if (!await (0, JZ.d)(Ui, Ri.code, ui, li, ii)) return;
                Si(ii);
                const ei = await (0, JZ.f)(li, ii);
                Pi.current && Si(null), null !== ei && NR.h.showMessage({
                  translationKey: ei
                })
              })(Gi)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${li}:${Gi}`
            },
            children: (0, dU.jsxs)("span", {
              className: "SeasonPassTrackUnlockAllLabel",
              children: [Ui("seasonPass:unlockAll"), (0, dU.jsx)("span", {
                children: "\xb7"
              }), (0, dU.jsx)(Ke.h, {
                amount: null !== Gi && void 0 !== Gi ? Gi : vi
              })]
            })
          })
        })
      })
    }
    var BZ = Ui(39488),
      pZ = Ui(5565),
      LZ = Ui(39110),
      CZ = Ui(7440);
    const iX = {
      display: "none"
    };

    function uX(ii) {
      const [ui, Ui] = (0, ei.useState)({
        show: ii,
        key: 0,
        hiddenKeys: []
      });
      ui.show !== ii && Ui(ii ? {
        ...ui,
        show: ii
      } : {
        show: ii,
        key: ui.key + 1,
        hiddenKeys: [...ui.hiddenKeys, ui.key]
      });
      const Ri = ui.hiddenKeys.length > 0;
      return (0, ei.useEffect)((() => {
        if (Ri) return (0, Sv.f)((() => {
          Ui((ii => ({
            ...ii,
            hiddenKeys: []
          })))
        }), {
          timeoutMs: 2e3
        })
      }), [Ri]), ii ? {
        keys: [...ui.hiddenKeys, ui.key],
        shownKey: ui.key
      } : {
        keys: ui.hiddenKeys,
        shownKey: null
      }
    }
    const UX = {
        left: 1,
        right: 1
      },
      eX = {
        left: 0,
        right: 0
      };

    function RX(ii) {
      var ui, Ui;
      let {
        view: Ri,
        claimingKeys: mi,
        hyperWaitingCount: li,
        onClaim: Gi,
        hidden: vi = !1
      } = ii;
      const {
        t: Si
      } = (0, Ii.H)(), Pi = (0, ei.useRef)(null), Di = (0, ei.useRef)(null);
      (0, DP.e)(Di);
      const {
        config: Zi,
        tier: Xi,
        xpIntoTier: Qi,
        xpForNextTier: zi,
        state: Yi
      } = Ri, di = (0, Wi.d)().userContext.getOwnedCosmeticPacks(), si = (0, HZ.q)(Ri), Oi = (0, bZ.j)(Yi.hasHyperRank, si), ti = (0, ei.useRef)(!1);
      (0, ei.useLayoutEffect)((() => {
        Ri.placeholder || (ti.current = !1)
      }), [Ri.placeholder]);
      const Ti = null !== (ui = null === (Ui = Ri.claimable[0]) || void 0 === Ui ? void 0 : Ui.tier) && void 0 !== ui ? ui : Math.min(Xi + 1, Zi.tierCount),
        {
          drawn: qi,
          allDrawn: gi,
          show: ri,
          showAll: ki
        } = (0, CZ.h)(Zi.tierCount, WX, vi),
        ji = (0, ei.useRef)(null);
      (0, ei.useLayoutEffect)((() => {
        const ii = Pi.current;
        if (!ti.current) {
          const ui = ii.querySelector(`[data-tier="${Ti}"]`).getBoundingClientRect(),
            Ui = ii.getBoundingClientRect();
          ii.scrollLeft += ui.left - Ui.left - .3 * ii.clientWidth, ii.scrollTop += ui.top - Ui.top - .3 * ii.clientHeight, ji.current = {
            left: ii.scrollLeft,
            top: ii.scrollTop
          }
        }
        gi || ri((0, CZ.b)(ii, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
      }), [Ti, Ri.placeholder]), (0, ei.useLayoutEffect)((() => {
        if (gi) return;
        const ii = Pi.current;
        return (0, CZ.e)(ii, (() => {
          ri((0, CZ.b)(ii, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
        }))
      }), [gi, ri]), (0, LZ.e)(Pi, {
        onWheel: () => {
          ti.current = !0
        }
      });
      const ni = (0, pZ.b)(),
        Vi = zi > 0 ? Qi / zi : 1;
      return (0, dU.jsxs)("div", {
        className: te()("SeasonPassTrack", {
          SeasonPassTrackHyperLocked: !Yi.hasHyperRank
        }),
        style: vi ? iX : void 0,
        children: [(0, dU.jsxs)("div", {
          className: "SeasonPassTrackLabels",
          children: [(0, dU.jsxs)("div", {
            className: te()("SeasonPassTrackLabel SeasonPassTrackLabelHyper", {
              SeasonPassTrackLabelWithUpsell: !Yi.hasHyperRank || Oi
            }),
            ref: Di,
            children: [(0, dU.jsx)(AZ.c, {
              track: "hyper",
              name: Si("seasonPass:hyperTrack"),
              locked: !Yi.hasHyperRank
            }), (0, dU.jsx)(bZ.b, {
              waitingCount: li,
              hasHyperRank: Yi.hasHyperRank,
              accruing: si
            })]
          }), (0, dU.jsx)("div", {
            className: "SeasonPassTrackLabel SeasonPassTrackLabelFree",
            children: (0, dU.jsx)(AZ.c, {
              track: "free",
              name: Si("seasonPass:freeTrack")
            })
          })]
        }), (0, dU.jsx)("div", {
          className: "SeasonPassTrackScroller",
          ref: Pi,
          ...ni,
          onPointerDown: ii => {
            ti.current = !0, ni.onPointerDown(ii)
          },
          onScroll: ii => {
            const ui = ji.current,
              {
                scrollLeft: Ui,
                scrollTop: ei
              } = ii.currentTarget;
            gi || (null === ui || void 0 === ui ? void 0 : ui.left) === Ui && ui.top === ei || ki()
          },
          children: (0, dU.jsxs)("div", {
            className: "SeasonPassTrackRow",
            children: [Zi.tiers.map((ii => {
              const ui = ii.tier,
                Ui = function(ii, ui, Ui) {
                  if (ii <= ui) return "reached";
                  return Ui && ii === ui + 1 ? "earning" : "locked"
                }(ui, Xi, si),
                ei = "earning" === Ui,
                Wi = ui === Zi.tierCount,
                li = function(ii, ui, Ui, ei, Ri) {
                  const Wi = Math.max(0, Math.min(1, Ri));
                  if (ii < ui) return UX;
                  const mi = ei && ui < Ui;
                  return ii === ui ? mi ? {
                    left: 1,
                    right: Math.min(1, 2 * Wi)
                  } : UX : mi && ii === ui + 1 ? {
                    left: 0 === ui ? Wi : Math.max(0, 2 * Wi - 1),
                    right: 0
                  } : eX
                }(ui, Xi, Zi.tierCount, si, Vi);
              return (0, dU.jsx)(mX, {
                tierRewards: ii,
                final: Wi,
                drawTiles: Wi || ui >= qi.from && ui <= qi.to,
                nodeState: Ui,
                roadFillLeft: li.left,
                roadFillRight: li.right,
                progress: ei ? Vi : 0,
                freeState: Ri.tileState({
                  tier: ui,
                  track: "free"
                }),
                hyperState: Ri.tileState({
                  tier: ui,
                  track: "hyper"
                }),
                freeClaiming: mi.has((0, HZ.u)({
                  tier: ui,
                  track: "free"
                })),
                hyperClaiming: mi.has((0, HZ.u)({
                  tier: ui,
                  track: "hyper"
                })),
                freeOwnedSuperGems: (0, PP.k)(Zi, {
                  tier: ui,
                  track: "free"
                }, di),
                hyperOwnedSuperGems: (0, PP.k)(Zi, {
                  tier: ui,
                  track: "hyper"
                }, di),
                hasHyperRank: Yi.hasHyperRank,
                onClaim: Gi
              }, ui)
            })), !Ri.placeholder && (0, dU.jsx)(wZ, {
              view: Ri
            })]
          })
        })]
      })
    }
    const WX = 2;
    const mX = (0, ei.memo)((function(ii) {
      let {
        tierRewards: ui,
        final: Ui,
        drawTiles: ei,
        nodeState: Ri,
        roadFillLeft: Wi,
        roadFillRight: mi,
        progress: li,
        freeState: Gi,
        hyperState: Ii,
        freeClaiming: vi,
        hyperClaiming: Si,
        freeOwnedSuperGems: Pi,
        hyperOwnedSuperGems: Di,
        hasHyperRank: Zi,
        onClaim: Xi
      } = ii;
      const {
        tier: Qi
      } = ui;
      return (0, dU.jsxs)("div", {
        className: te()("SeasonPassTrackColumn", {
          SeasonPassTrackColumnFinal: Ui
        }),
        "data-tier": Qi,
        children: [(0, dU.jsx)(IX, {
          tier: Qi,
          track: "hyper",
          reward: ei ? ui.hyper : null,
          tileState: Ii,
          claiming: Si,
          ownedSuperGems: Di,
          hyperMark: GX(Zi, Ii),
          final: Ui,
          onClaim: Xi
        }), (0, dU.jsxs)("div", {
          className: "SeasonPassTrackRoad",
          children: [(0, dU.jsx)(lX, {
            side: "left",
            fill: Wi
          }), (0, dU.jsx)(lX, {
            side: "right",
            fill: mi
          }), (0, dU.jsx)(BZ.d, {
            tier: Qi,
            state: Ri,
            progress: li
          })]
        }), (0, dU.jsx)(IX, {
          tier: Qi,
          track: "free",
          reward: ei ? ui.free : null,
          tileState: Gi,
          claiming: vi,
          ownedSuperGems: Pi,
          hyperMark: null,
          final: Ui,
          onClaim: Xi
        })]
      })
    }));

    function lX(ii) {
      let {
        side: ui,
        fill: Ui
      } = ii;
      return (0, dU.jsx)("span", {
        className: te()("SeasonPassTrackRoadHalf", {
          SeasonPassTrackRoadLeft: "left" === ui,
          SeasonPassTrackRoadRight: "right" === ui,
          SeasonPassTrackRoadFilled: Ui >= 1
        }),
        children: Ui > 0 && Ui < 1 && (0, dU.jsx)("span", {
          className: "SeasonPassTrackRoadProgress",
          style: {
            "--seasonPassRoadFill": Ui
          }
        })
      })
    }

    function GX(ii, ui) {
      return ii ? null : "claimed" === ui ? "bolt" : "padlock"
    }

    function IX(ii) {
      let {
        tier: ui,
        track: Ui,
        reward: ei,
        tileState: Ri,
        claiming: Wi,
        ownedSuperGems: mi,
        hyperMark: li,
        final: Gi,
        onClaim: vi
      } = ii;
      const {
        t: Si
      } = (0, Ii.H)();
      return ei ? (0, dU.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${Ui}`,
        children: (0, dU.jsx)(aZ.f, {
          reward: ei,
          tileState: Ri,
          track: Ui,
          size: "large",
          onClaim: () => {
            vi({
              tier: ui,
              track: Ui
            })
          },
          claiming: Wi,
          hyperMark: li,
          ownedSuperGems: mi,
          onPreview: () => {
            (0, MZ.m)(ei, {
              tier: ui,
              track: Ui
            })
          },
          children: Gi && (0, dU.jsx)("span", {
            className: "SeasonPassTrackFinalRibbon",
            children: Si("seasonPass:finalReward")
          })
        })
      }) : (0, dU.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${Ui}`
      })
    }
    var vX = Ui(5508),
      SX = (Ui(39497), Ui(7422)),
      PX = Ui(5259);

    function DX(ii, ui) {
      return null === ii ? {
        name: ui("seasonPass:giftingUltraCharacter"),
        previewUrl: null
      } : ZX(ii)
    }

    function ZX(ii) {
      var ui;
      return {
        name: null !== (ui = tS.d[ii].displayName) && void 0 !== ui ? ui : ii,
        previewUrl: (0, PX.c)(ii)
      }
    }

    function XX(ii) {
      let {
        className: ui,
        onBeforeOpen: Ui
      } = ii;
      const {
        t: ei
      } = (0, Ii.H)();
      return (0, Se.usePurchasesAllowed)() ? (0, dU.jsxs)(PU.j, {
        className: ui,
        onClick: () => {
          null === Ui || void 0 === Ui || Ui(), (0, Ie.s)({
            mode: "gift",
            source: "seasonPass"
          })
        },
        children: [(0, dU.jsx)(DU.e, {
          name: "gift"
        }), " ", ei("store:sendGift")]
      }) : null
    }

    function QX(ii, ui, Ui) {
      let ei = null;
      return null !== Ui && (ei = Ui.unlocked[ui] ? 0 : ii.superGems - Ui.superGems), {
        pack: ii.pack,
        earnedBy: (0, dU.jsx)(Ke.h, {
          amount: ii.superGems
        }),
        toGo: ei
      }
    }

    function zX(ii, ui) {
      (0, MZ.k)((0, dU.jsx)(YX, {
        prize: ii,
        accruing: ui
      }))
    }

    function YX(ii) {
      let {
        prize: {
          pack: ui,
          earnedBy: Ui,
          toGo: Ri,
          topPlaces: Wi
        },
        accruing: mi
      } = ii;
      const {
        t: li
      } = (0, Ii.H)(), Gi = null !== (0, Wl.f)() && mi, vi = DX(ui, li), Si = (0, ei.useMemo)((() => null === ui ? null : (0, PP.m)(ui)), [ui]), Pi = function(ii, ui, Ui) {
        if (null === ui) return null;
        if (0 === ui) return ii("seasonPass:giftingUnlocked");
        return Ui ? ii("seasonPass:giftingPreviewLocked", {
          superGems: ui.toLocaleString()
        }) : ii("seasonPass:seasonOver")
      }(li, Ri, Gi);
      return (0, dU.jsxs)("div", {
        className: "PromptGenericPopup SeasonPassRewardPreview",
        children: [(0, dU.jsx)(oD.c, {
          children: vi.name
        }), (0, dU.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, dU.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: Ui
          }), (0, dU.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: [(0, dU.jsx)(DU.e, {
              name: "gift"
            }), li("seasonPass:giftingTab")]
          })]
        }), (0, dU.jsxs)("div", {
          className: "SeasonPassRewardPreviewStage",
          children: [null !== Si && (0, dU.jsx)(MZ.e, {
            outfit: Si
          }), null === Si && (0, dU.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, dU.jsxs)("span", {
              className: "SeasonPassRewardIcon",
              children: [null !== vi.previewUrl && (0, dU.jsx)("img", {
                className: "SeasonPassRewardIconPreview",
                src: vi.previewUrl,
                alt: "",
                draggable: !1
              }), null === vi.previewUrl && (0, dU.jsx)(DU.e, {
                name: "crown"
              })]
            })
          })]
        }), null === ui && (0, dU.jsx)("p", {
          className: "SeasonPassRewardPreviewDescription",
          children: li(Gi ? "seasonPass:giftingUltraCharacterText" : "seasonPass:giftingUltraCharacterOverText")
        }), null !== ui && void 0 !== Wi && (0, dU.jsxs)("p", {
          className: "SeasonPassRewardPreviewDescription SeasonGiftingPrizeTopPlaces",
          children: [(0, dU.jsx)(zP.b, {
            tier: tS.d[ui].tier
          }), li(Gi ? "seasonPass:giftingTopPrizeText" : "seasonPass:giftingTopPrizeOverText", {
            places: Wi
          })]
        }), null !== Pi && (0, dU.jsxs)("div", {
          className: te()("SeasonPassRewardPreviewState SmallTextBold", {
            "SeasonPassRewardPreviewState-claimed": 0 === Ri
          }),
          children: [(0, dU.jsx)(DU.e, {
            name: 0 === Ri ? "check" : "lock"
          }), Pi]
        }), 0 !== Ri && Gi && (0, dU.jsx)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: (0, dU.jsx)(XX, {
            onBeforeOpen: MZ.g
          })
        })]
      })
    }
    var dX = Ui(5654);

    function sX(ii) {
      let {
        config: ui,
        own: Ui,
        accruing: ei,
        endsAtMs: Ri
      } = ii;
      const {
        t: Wi,
        selectedLanguage: mi
      } = (0, Ii.H)(), li = (0, Se.usePurchasesAllowed)(), Gi = (0, dX.g)(ei && li), vi = Ri + 1743e5;
      let Si = Wi("seasonPass:giftingExplainerText");
      if (!ei && (0, fZ.z)() < vi + 21e5) {
        const ii = (0, Ii.g)(mi.code, "seasonPass:giftingOverResultsText", vi, {
          day: "numeric",
          month: "short"
        });
        Si = Wi("seasonPass:giftingOverResultsText", {
          date: ii
        })
      } else ei || (Si = Wi("seasonPass:giftingOverText"));
      return (0, dU.jsxs)(qe.e, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "aside",
        className: "SeasonGiftingCard SeasonGiftingExplainer",
        children: [(0, dU.jsxs)("div", {
          children: [(0, dU.jsxs)("div", {
            className: "SeasonGiftingExplainerTitleRow",
            children: [(0, dU.jsx)("h2", {
              className: "SeasonGiftingCardTitle",
              children: Wi("seasonPass:giftingExplainerTitle")
            }), (0, dU.jsx)(mZ.e, {
              className: "SeasonGiftingExplainerInfo",
              icon: "circle-question",
              hoverInfo: (0, dU.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, dU.jsx)("li", {
                  children: Wi(ei ? "seasonPass:giftingUltraCharacterText" : "seasonPass:giftingUltraCharacterOverText")
                }), (0, dU.jsx)("li", {
                  children: Wi("seasonPass:giftingFootnote")
                })]
              })
            })]
          }), (0, dU.jsx)("p", {
            className: "SeasonGiftingExplainerText",
            children: Si
          })]
        }), (0, dU.jsxs)("div", {
          className: "SeasonGiftingExplainerPrizes",
          children: [ui.tiers.map(((ii, ui) => (0, dU.jsx)(OX, {
            prize: QX(ii, ui, Ui),
            accruing: ei
          }, ii.pack))), (0, dU.jsx)("hr", {
            className: "SeasonGiftingExplainerDivider"
          }), ui.topPacks.map(((ii, ui) => {
            let {
              pack: Ri,
              places: mi
            } = ii;
            return (0, dU.jsx)(OX, {
              prize: {
                pack: Ri,
                earnedBy: Wi("seasonPass:giftingTopPlaces", {
                  places: mi
                }),
                toGo: null !== Ui && void 0 !== Ui && Ui.topPacksOwned[ui] ? 0 : null,
                topPlaces: mi
              },
              accruing: ei
            }, Ri)
          })), (0, dU.jsx)(OX, {
            prize: {
              pack: null,
              earnedBy: Wi("seasonPass:giftingFirstPlace"),
              toGo: null
            },
            accruing: ei
          })]
        }), ei && (0, dU.jsx)(XX, {
          className: "SeasonGiftingExplainerCta"
        }), Gi && (0, dU.jsx)(dX.c, {
          className: "SeasonGiftingExplainerCta SeasonGiftingExplainerTierGift",
          source: "seasonGiftingTierGift"
        })]
      })
    }

    function OX(ii) {
      let {
        prize: ui,
        accruing: Ui
      } = ii;
      const {
        t: ei
      } = (0, Ii.H)(), Ri = DX(ui.pack, ei);
      return (0, dU.jsxs)("button", {
        type: "button",
        className: te()("SeasonGiftingExplainerPrize", {
          SeasonGiftingExplainerPrizeUltra: null === ui.pack
        }),
        onClick: () => {
          zX(ui, Ui)
        },
        children: [(0, dU.jsxs)("span", {
          className: "SeasonGiftingExplainerThumb",
          children: [null !== Ri.previewUrl && (0, dU.jsx)("img", {
            src: Ri.previewUrl,
            alt: "",
            draggable: !1
          }), null === Ri.previewUrl && (0, dU.jsx)(DU.e, {
            name: "crown"
          })]
        }), (0, dU.jsx)("span", {
          className: "SeasonGiftingExplainerPrizeName",
          children: Ri.name
        }), (0, dU.jsx)("span", {
          className: "SeasonGiftingExplainerEarnedBy",
          children: ui.earnedBy
        })]
      })
    }
    Ui(39499);
    var tX = Ui(4488),
      TX = Ui(5461),
      qX = Ui(5191);

    function hX(ii) {
      var ui, Ui;
      let {
        leaderboard: ei,
        config: Ri,
        accruing: mi
      } = ii;
      const {
        t: li
      } = (0, Ii.H)(), Gi = (0, SX.d)(ei), vi = (0, PX.c)((0, tX.e)(Ri).pack), {
        userContext: Si
      } = (0, Wi.d)(), Pi = (0, tX.o)(Ri.tiers, ei.own.superGems, Si.playerHasRank("developer"), !0 === ei.totalsForAll) ? ei.own.superGems : null, Di = Ri.tiers.length, Zi = void 0 !== ei.around && ei.around.length > 0 ? ei.around : null, Xi = null !== Zi && Zi[0].rank > (null !== (ui = null === (Ui = ei.entries.at(-1)) || void 0 === Ui ? void 0 : Ui.rank) && void 0 !== ui ? ui : 0) + 1;
      return (0, dU.jsxs)(qe.e, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "section",
        className: "SeasonGiftingCard SeasonGiftingLeaderboard",
        children: [(0, dU.jsx)("h2", {
          className: "SeasonGiftingCardTitle",
          children: li("seasonPass:giftingLeaderboard")
        }), 0 === ei.entries.length && (0, dU.jsx)("p", {
          className: "SeasonGiftingLeaderboardEmpty",
          children: li(mi ? "seasonPass:giftingEmpty" : "seasonPass:seasonOver")
        }), ei.entries.length > 0 && (0, dU.jsx)("ol", {
          className: "SeasonGiftingRows",
          children: ei.entries.map((ii => (0, dU.jsx)(gX, {
            entry: ii,
            totalsForAll: !0 === ei.totalsForAll,
            config: Ri,
            accruing: mi,
            topPackUrl: vi,
            lastTier: Di
          }, ii.player.name)))
        }), null !== Zi && (0, dU.jsxs)("div", {
          className: te()("SeasonGiftingAround", {
            SeasonGiftingAroundPinned: !0 === ei.totalsForAll
          }),
          children: [Xi && (0, dU.jsx)("span", {
            className: "SeasonGiftingAroundGap",
            "aria-hidden": "true",
            children: (0, dU.jsx)(DU.e, {
              name: "ellipsis"
            })
          }), (0, dU.jsx)("ol", {
            className: te()("SeasonGiftingAroundRows", {
              SeasonGiftingAroundRowsFirst: !Xi
            }),
            role: "list",
            children: Zi.map((ii => (0, dU.jsx)(gX, {
              entry: ii,
              totalsForAll: !0 === ei.totalsForAll,
              config: Ri,
              accruing: mi,
              topPackUrl: vi,
              lastTier: Di
            }, ii.player.name)))
          })]
        }), null === Zi && null !== Gi && (0, dU.jsxs)("div", {
          className: te()("SeasonGiftingRow SeasonGiftingRowOwn SeasonGiftingOwnRow", {
            SeasonGiftingOwnRowPinned: !0 === ei.totalsForAll
          }),
          children: ["number" === typeof Gi && (0, dU.jsxs)(dU.Fragment, {
            children: [(0, dU.jsx)("span", {
              className: "SeasonGiftingRank",
              children: Gi.toLocaleString()
            }), (0, dU.jsx)("span", {
              className: "SeasonGiftingPlayer",
              children: li("seasonPass:giftingYou")
            })]
          }), "unnumbered" === Gi && (0, dU.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: li("seasonPass:giftingYou")
          }), "unranked" === Gi && (0, dU.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: li("seasonPass:giftingNotRanked", {
              places: TX.f.toLocaleString()
            })
          }), (0, dU.jsx)(jX, {
            superGems: Pi,
            lastTier: Di
          })]
        })]
      })
    }

    function gX(ii) {
      let {
        entry: ui,
        totalsForAll: Ui,
        config: ei,
        accruing: Ri,
        topPackUrl: Wi,
        lastTier: mi
      } = ii;
      const {
        t: li
      } = (0, Ii.H)();
      return (0, dU.jsxs)("li", {
        className: te()("SeasonGiftingRow", {
          SeasonGiftingRowOwn: ui.isOwn,
          SeasonGiftingRowTop: null !== ui.topPlace
        }),
        children: [(0, dU.jsx)("span", {
          className: "SeasonGiftingRank",
          children: ui.rank.toLocaleString()
        }), (0, dU.jsx)("div", {
          className: "SeasonGiftingPlayer",
          children: (0, dU.jsx)(qX.h, {
            playerSocialPreview: {
              ...ui.player,
              location: {
                status: "offline"
              }
            },
            showLocation: !1
          })
        }), Ui && (0, dU.jsx)(kX, {
          topPlace: ui.topPlace,
          config: ei,
          accruing: Ri
        }), !Ui && (0, dU.jsxs)(dU.Fragment, {
          children: [1 === ui.topPlace && (0, dU.jsx)("span", {
            className: "SeasonGiftingRowCrown",
            title: li("seasonPass:giftingWinsCharacter"),
            "aria-label": li("seasonPass:giftingWinsCharacter"),
            role: "img",
            children: (0, dU.jsx)(DU.e, {
              name: "crown"
            })
          }), null !== ui.topPlace && null !== Wi && (0, dU.jsx)("img", {
            className: "SeasonGiftingRowCape",
            src: Wi,
            alt: li("seasonPass:giftingWinsCape"),
            title: li("seasonPass:giftingWinsCape"),
            draggable: !1
          })]
        }), (0, dU.jsx)(jX, {
          superGems: ui.superGems,
          lastTier: mi
        })]
      })
    }
    const rX = {
      seasonGifting1GiftBot: "robot"
    };

    function kX(ii) {
      let {
        topPlace: ui,
        config: Ui,
        accruing: ei
      } = ii;
      const {
        t: Ri
      } = (0, Ii.H)(), mi = (0, Wi.d)().userContext.getOwnedCosmeticPacks();
      if (null === ui) return null;
      const li = [];
      1 === ui && li.push({
        key: "ultra",
        name: Ri("seasonPass:giftingUltraCharacter"),
        previewUrl: null,
        icon: "crown",
        prize: {
          pack: null,
          earnedBy: Ri("seasonPass:giftingFirstPlace"),
          toGo: null
        }
      });
      const Gi = [...Ui.topPacks].sort(((ii, ui) => ii.places - ui.places));
      for (const {
          pack: Wi,
          places: Ii
        }
        of Gi)
        if (ui <= Ii) {
          var vi;
          const ii = ZX(Wi);
          li.push({
            key: Wi,
            name: ii.name,
            previewUrl: ii.previewUrl,
            icon: null !== (vi = rX[Wi]) && void 0 !== vi ? vi : null,
            prize: {
              pack: Wi,
              earnedBy: Ri("seasonPass:giftingTopPlaces", {
                places: Ii
              }),
              toGo: mi.includes(Wi) ? 0 : null,
              topPlaces: Ii
            }
          })
        } return (0, dU.jsx)(dU.Fragment, {
        children: li.map((ii => {
          let {
            key: ui,
            name: Ui,
            previewUrl: Ri,
            icon: Wi,
            prize: mi
          } = ii;
          return (0, dU.jsxs)("button", {
            type: "button",
            className: te()("SeasonGiftingRowPrize", {
              SeasonGiftingRowCrown: "crown" === Wi
            }),
            title: Ui,
            "aria-label": Ui,
            onClick: () => {
              zX(mi, ei)
            },
            children: [null !== Wi && (0, dU.jsx)(DU.e, {
              name: Wi
            }), null === Wi && null !== Ri && (0, dU.jsx)("img", {
              className: "SeasonGiftingRowCape",
              src: Ri,
              alt: "",
              draggable: !1
            })]
          }, ui)
        }))
      })
    }

    function jX(ii) {
      let {
        superGems: ui,
        lastTier: Ui
      } = ii;
      const {
        t: ei
      } = (0, Ii.H)();
      return null === ui ? (0, dU.jsx)(mZ.e, {
        className: "SeasonGiftingRowGemsHidden",
        icon: "circle-question",
        hoverInfo: ei("seasonPass:giftingTotalsHidden", {
          tier: Ui
        })
      }) : (0, dU.jsx)(Ke.h, {
        className: "SeasonGiftingRowGems SmallTextBold",
        amount: ui
      })
    }

    function nX(ii) {
      var ui, Ui;
      let {
        config: Ri,
        own: Wi,
        accruing: mi
      } = ii;
      const {
        t: li
      } = (0, Ii.H)(), Gi = null !== (ui = null === Wi || void 0 === Wi ? void 0 : Wi.superGems) && void 0 !== ui ? ui : 0, vi = null !== (Ui = null === Wi || void 0 === Wi ? void 0 : Wi.unlocked) && void 0 !== Ui ? Ui : [], Si = Ri.tiers[Ri.tiers.length - 1], Pi = null !== Wi && vi.every(Boolean), Di = Math.min((0, tX.c)(Ri.tiers, Gi), Ri.tiers.length - 1);
      return (0, dU.jsxs)(qe.e, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "section",
        className: "SeasonGiftingCard SeasonGiftingRoad",
        children: [(0, dU.jsxs)("div", {
          className: "SeasonGiftingRoadHeader",
          children: [(0, dU.jsx)("h2", {
            className: "SeasonGiftingCardTitle",
            children: li("seasonPass:giftingYourGifts")
          }), Pi && mi && (0, dU.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: li("seasonPass:giftingAllUnlocked")
          }), !mi && (0, dU.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: li("seasonPass:seasonOver")
          })]
        }), null !== Wi && (0, dU.jsx)("div", {
          className: "VisuallyHidden",
          role: "progressbar",
          "aria-label": li("seasonPass:giftingYourGifts"),
          "aria-valuemin": 0,
          "aria-valuemax": Si.superGems,
          "aria-valuenow": Math.min(Gi, Si.superGems),
          "aria-valuetext": li("seasonPass:giftingTotalA11y", {
            superGems: Gi.toLocaleString()
          })
        }), (0, dU.jsx)("div", {
          className: "SeasonGiftingRoadStops",
          children: Ri.tiers.map(((ii, ui) => {
            const Ui = ZX(ii.pack),
              Ii = (0, SX.b)(Ri.tiers, ui, Gi);
            return (0, dU.jsxs)(ei.Fragment, {
              children: [(0, dU.jsxs)("div", {
                className: "SeasonGiftingRoadSegment",
                children: [(0, dU.jsx)("div", {
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadFill",
                  style: {
                    width: 100 * Ii + "%"
                  }
                }), null !== Wi && ui === Di && (0, dU.jsx)(qe.e, {
                  level: 3,
                  surface: "raised",
                  as: "span",
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadTotal SmallTextBold",
                  style: {
                    "--gifting-fill": Ii
                  },
                  children: (0, dU.jsx)(Ke.h, {
                    amount: Gi
                  })
                })]
              }), (0, dU.jsxs)("button", {
                type: "button",
                className: te()("SeasonGiftingRoadPrize", {
                  SeasonGiftingRoadPrizeUnlocked: vi[ui]
                }),
                onClick: () => {
                  zX(QX(ii, ui, Wi), mi)
                },
                children: [(0, dU.jsxs)("span", {
                  className: "SeasonGiftingRoadCard",
                  children: [(0, dU.jsx)("span", {
                    className: "SeasonGiftingRoadTier SmallTextBold",
                    children: li("seasonPass:previewTier", {
                      tier: ui + 1
                    })
                  }), null !== Ui.previewUrl && (0, dU.jsx)("img", {
                    src: Ui.previewUrl,
                    alt: "",
                    draggable: !1
                  }), vi[ui] && (0, dU.jsx)("span", {
                    className: "SeasonGiftingRoadCheck",
                    title: li("seasonPass:giftingUnlocked"),
                    children: (0, dU.jsx)(DU.e, {
                      name: "check"
                    })
                  })]
                }), (0, dU.jsx)("span", {
                  className: "SeasonGiftingRoadName SmallTextBold",
                  children: Ui.name
                }), (0, dU.jsx)(Ke.h, {
                  className: "SeasonGiftingRoadAmount",
                  amount: ii.superGems
                })]
              })]
            }, ii.pack)
          }))
        })]
      })
    }

    function VX(ii) {
      let {
        message: ui,
        onRetry: Ui
      } = ii;
      const {
        t: ei
      } = (0, Ii.H)();
      return (0, dU.jsxs)("div", {
        className: "SeasonPassScreenNotice",
        children: [(0, dU.jsx)("p", {
          className: "SeasonPassScreenMessage",
          children: ui
        }), (0, dU.jsx)(PU.e, {
          className: "SeasonPassScreenRetry",
          onClick: Ui,
          children: ei("seasonPass:retry")
        })]
      })
    }
    var HX = Ui(7427);

    function EX(ii) {
      let {
        seasonId: ui,
        config: Ui,
        accruing: ei,
        endsAtMs: Ri
      } = ii;
      const {
        t: mi
      } = (0, Ii.H)(), {
        state: li,
        retry: Gi
      } = (0, HX.c)(ui, !0), vi = (0, Wi.d)().userContext.getOwnedCosmeticPacks(), Si = "loaded" === li.status ? {
        superGems: li.leaderboard.own.superGems,
        unlocked: (0, SX.h)(Ui.tiers, li.leaderboard.own.superGems, vi),
        topPacksOwned: Ui.topPacks.map((ii => {
          let {
            pack: ui
          } = ii;
          return vi.includes(ui)
        }))
      } : null;
      return (0, dU.jsxs)("div", {
        className: "SeasonGifting",
        children: [(0, dU.jsxs)("div", {
          className: "SeasonGiftingMain",
          children: ["loading" === li.status && (0, dU.jsxs)(dU.Fragment, {
            children: [(0, dU.jsx)(nX, {
              config: Ui,
              own: null,
              accruing: ei
            }), (0, dU.jsx)("div", {
              className: "SeasonGiftingStatus",
              children: (0, dU.jsx)(ZU.e, {})
            })]
          }), "error" === li.status && (0, dU.jsx)("div", {
            className: "SeasonGiftingStatus",
            children: (0, dU.jsx)(VX, {
              message: mi("seasonPass:errorLoadGifting"),
              onRetry: Gi
            })
          }), "loaded" === li.status && null !== Si && (0, dU.jsxs)(dU.Fragment, {
            children: [(0, dU.jsx)(nX, {
              config: Ui,
              own: Si,
              accruing: ei
            }), (0, dU.jsx)(hX, {
              leaderboard: li.leaderboard,
              config: Ui,
              accruing: ei
            })]
          })]
        }), (0, dU.jsx)(sX, {
          config: Ui,
          own: Si,
          accruing: ei,
          endsAtMs: Ri
        })]
      })
    }
    var fX = Ui(10719);

    function NX(ii) {
      let {
        show: ui
      } = ii;
      const {
        keys: Ui,
        shownKey: ei
      } = uX(ui);
      return (0, dU.jsx)(dU.Fragment, {
        children: Ui.map((ii => (0, dU.jsx)(yX, {
          show: ii === ei
        }, ii)))
      })
    }

    function yX(ii) {
      let {
        show: ui
      } = ii;
      const {
        t: Ui
      } = (0, Ii.H)(), Ri = (0, Wl.k)();
      (0, ei.useEffect)((() => ui ? MZ.g : void 0), [ui]);
      const [mi, li] = (0, VZ.e)(ui, (ii => {
        (0, Ni.reportAnalyticsClick)({
          id: "season_pass.open",
          value: ii
        })
      })), {
        userContext: Gi
      } = (0, Wi.d)(), vi = "loaded" === Ri.status ? Ri.view : "noSeason" === Ri.status ? null : function(ii) {
        var ui;
        let Ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const ei = (0, fZ.z)(Ui),
          Ri = (0, EZ.h)(ei);
        if (null === Ri) return null;
        if ((null === (ui = NZ) || void 0 === ui ? void 0 : ui.config) !== Ri || NZ.state.hasHyperRank !== ii || yZ !== (0, fZ.g)()) {
          yZ = (0, fZ.g)();
          const ui = {
            seasonId: Ri.seasonId,
            seasonNumber: Ri.seasonNumber,
            xp: 0,
            endsInMs: Ri.endsAtMs - ei,
            claimEndsInMs: Ri.endsAtMs + Ri.claimGraceMs - ei,
            hasHyperRank: ii,
            claimedFree: [],
            claimedHyper: [],
            xpBoost: null
          };
          NZ = {
            ...(0, HZ.f)(Ri, ui, Ui),
            claimable: [],
            placeholder: !0
          }
        }
        return NZ
      }(Gi.getPlayerRanks().includes("hyper"));
      return (0, dU.jsxs)(SU.c, {
        className: "SeasonPassScreen",
        style: ui ? void 0 : iX,
        bleed: !0,
        children: [null === vi && "loading" === Ri.status && (0, dU.jsx)(ZU.e, {}), null === vi && "error" === Ri.status && (0, dU.jsx)(KX, {}), "noSeason" === Ri.status && (0, dU.jsx)("div", {
          className: "SeasonPassScreenNotice",
          children: (0, dU.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: (0, PP.h)(Ui)
          })
        }), null !== vi && (0, dU.jsx)(oX, {
          show: ui,
          view: vi,
          claimingKeys: "loaded" === Ri.status ? Ri.claimingKeys : cX,
          loadFailed: "error" === Ri.status,
          tab: mi,
          onTabChange: li
        })]
      })
    }

    function KX() {
      const {
        t: ii
      } = (0, Ii.H)();
      return (0, dU.jsx)(VX, {
        message: ii("seasonPass:errorLoad"),
        onRetry: () => {
          Wl.b.retry()
        }
      })
    }
    const cX = new Set;

    function oX(ii) {
      let {
        show: ui,
        view: Ui,
        claimingKeys: Ri,
        loadFailed: Wi,
        tab: mi,
        onTabChange: li
      } = ii;
      const {
        t: Gi
      } = (0, Ii.H)(), vi = Ui.config.gifting, Si = null !== vi && "gifting" === mi, Pi = (0, HZ.g)(Ui), Di = Ri.size > 0, Zi = (0, vX.A)(), Xi = (0, ei.useRef)({
        view: Ui,
        itemsEnabled: Zi
      });
      Xi.current = {
        view: Ui,
        itemsEnabled: Zi
      };
      const Qi = (0, ei.useCallback)((ii => {
          const {
            view: ui,
            itemsEnabled: Ui
          } = Xi.current, ei = (0, nZ.h)(ui.config, ii);
          null !== ei && (0, HZ.s)(ei, ui, Ui) ? (0, MZ.m)(ei, ii) : function(ii) {
            Wl.b.claim(ii).catch((ii => {
              console.error("Failed to claim season pass reward", ii)
            }))
          }(ii)
        }), []),
        {
          body: zi,
          pageTabs: Yi
        } = (0, ei.useContext)(vU.h);
      (0, fX.f)(zi, ui && null !== vi && Yi, (ii => {
        li(1 === ii ? "gifting" : "pass")
      }));
      const {
        keys: di,
        shownKey: si
      } = uX(!Si && !Wi);
      return (0, dU.jsxs)("div", {
        className: te()("SeasonPassScreenLoaded", {
          SeasonPassScreenLoadedGifting: Si,
          SeasonPassScreenPlaceholder: Ui.placeholder
        }),
        children: [(0, dU.jsx)(xZ, {
          view: Ui,
          claiming: Di
        }), ui && null !== vi && !Yi && (0, dU.jsx)(dv.d, {
          tabs: [{
            value: "pass",
            icon: "ticket-perforated",
            label: Gi("seasonPass:passTab")
          }, {
            value: "gifting",
            icon: "gift",
            label: Gi("seasonPass:giftingTab")
          }],
          value: mi,
          ariaLabel: Gi("seasonPass:title"),
          onChange: li,
          swipeable: !0
        }), Si && (0, dU.jsx)(EX, {
          seasonId: Ui.state.seasonId,
          config: vi,
          accruing: (0, HZ.q)(Ui),
          endsAtMs: Ui.config.endsAtMs
        }, Ui.state.seasonId), !Si && Wi && (0, dU.jsx)(KX, {}), di.map((ii => {
          const Wi = !ui || ii !== si;
          return (0, dU.jsxs)(ei.Fragment, {
            children: [(0, dU.jsx)(RX, {
              view: Ui,
              claimingKeys: Ri,
              hyperWaitingCount: Pi,
              onClaim: Qi,
              hidden: Wi
            }), (0, dU.jsxs)("div", {
              className: "SeasonPassScreenActions",
              style: Wi ? iX : void 0,
              children: [(0, dU.jsx)(FZ, {
                count: Ui.claimable.length,
                claiming: Di
              }), (0, dU.jsx)(bZ.b, {
                waitingCount: Pi,
                hasHyperRank: Ui.state.hasHyperRank,
                accruing: (0, HZ.q)(Ui)
              })]
            })]
          }, ii)
        }))]
      })
    }
    var FX = Ui(4939);

    function xX() {
      return (0, dU.jsx)(FX.f, {
        source: "menuWallet",
        className: "MenuBarWallet"
      })
    }
    var aX = Ui(1562);

    function AX(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return Ui => (0, dU.jsxs)(dU.Fragment, {
        children: [(0, dU.jsx)("span", {
          className: Ui,
          children: ii
        }), ui]
      })
    }

    function MX(ii) {
      return (0, Xi.r)((0, Xi.A)(ii))
    }

    function bX() {
      const {
        t: ii
      } = (0, Ii.H)(), {
        gameState: ui
      } = (0, Di.j)(["gameState"]), Ui = (0, Wl.l)(), ei = Cv(), Ri = !!(0, li.o)("canCustomiseChar"), Wi = (0, US.d)(), mi = "inGame" === ui, vi = ii => () => {
        Zi.h.openPage(ii)
      }, Si = [{
        key: MX(zi.r.SETTINGS),
        page: zi.r.SETTINGS,
        seasonPassTab: null,
        icon: "gear",
        title: ii("general:settings"),
        name: AX(ii("general:settings")),
        open: vi(zi.r.SETTINGS),
        Shown: null
      }];
      if (mi && !Ri || Si.push({
          key: MX(zi.r.CUSTOMISATION),
          page: zi.r.CUSTOMISATION,
          seasonPassTab: null,
          icon: "shirt",
          title: ii("general:customize"),
          name: AX(ii("general:customize")),
          open: vi(zi.r.CUSTOMISATION),
          Shown: null
        }), Gi.featureFlags.useSocialFeatures && Si.push({
          key: MX(zi.r.SOCIAL),
          page: zi.r.SOCIAL,
          seasonPassTab: null,
          icon: "user-group",
          title: ii("socialBar:social"),
          name: AX(ii("socialBar:social"), (0, dU.jsx)(zS.e, {})),
          open: () => {
            (0, Ni.reportAnalyticsClick)({
              id: "social.open_menu",
              value: "menu_tab"
            }), Zi.h.openPage(zi.r.SOCIAL)
          },
          Shown: null
        }), Ui) {
        const ui = null !== Ui.gifting;
        Si.push({
          key: MX(zi.r.SEASON_PASS),
          page: zi.r.SEASON_PASS,
          seasonPassTab: ui ? "pass" : null,
          icon: "ticket-perforated",
          title: ii("seasonPass:title"),
          name: AX(ii("seasonPass:title")),
          open: () => {
            (0, VZ.c)("menuTab")
          },
          Shown: null
        }), ui && Si.push({
          key: `${MX(zi.r.SEASON_PASS)}_gifting`,
          page: zi.r.SEASON_PASS,
          seasonPassTab: "gifting",
          icon: "gift",
          title: ii("seasonPass:giftingTab"),
          name: AX(ii("seasonPass:giftingTab")),
          open: () => {
            (0, VZ.c)("menuTab", "gifting")
          },
          Shown: null
        })
      }
      if (gv) {
        const {
          Label: ii,
          Shown: ui
        } = gv;
        Si.push({
          key: MX(zi.J),
          page: zi.J,
          seasonPassTab: null,
          icon: "trophy",
          title: null,
          name: ui => (0, dU.jsx)(ii, {
            nameClassName: ui
          }),
          open: vi(zi.J),
          Shown: ui
        })
      }
      return ei.shown && Si.push({
        key: MX(zi.r.COSMETIC_SHOP),
        page: zi.r.COSMETIC_SHOP,
        seasonPassTab: null,
        icon: "store",
        title: ii("store:title"),
        name: AX(ii("store:title"), (0, dU.jsx)(iS, {
          badge: ei.badge
        })),
        open: vi(zi.r.COSMETIC_SHOP),
        Shown: null
      }), Wi && Si.push({
        key: MX(zi.r.LOBBY_LEADERBOARD),
        page: zi.r.LOBBY_LEADERBOARD,
        seasonPassTab: null,
        icon: uS.n.icon,
        title: ii("general:lobby"),
        name: AX(ii("general:lobby")),
        open: uS.n.open,
        Shown: null
      }), Si
    }

    function JX(ii) {
      let {
        entry: ui,
        children: Ui
      } = ii;
      const {
        Shown: ei
      } = ui;
      return null === ei ? (0, dU.jsx)(dU.Fragment, {
        children: Ui
      }) : (0, dU.jsx)(ei, {
        children: Ui
      })
    }

    function wX(ii, ui, Ui) {
      return ii.page === ui && (null === ii.seasonPassTab || ii.seasonPassTab === Ui)
    }
    var BX = Ui(1390);
    const pX = ["full", "named", "compact", "icons"];

    function LX(ii) {
      var ui;
      let {
        entry: Ui,
        open: ei,
        joined: Ri,
        inGame: Wi
      } = ii;
      const mi = {
          ...Wi ? {
            role: "button"
          } : (0, PU.cb)({
            focusOnClick: !1
          }),
          ...aX.e
        },
        li = (0, jI.h)((ii => {
          (0, PU.X)(ii.currentTarget), ei || Ui.open()
        }), "pointerup");
      return (0, dU.jsxs)("div", {
        ...mi,
        ...(0, Ni.getAnalyticsClickAttributes)({
          id: "menu.page_tab",
          value: Ui.key
        }, ei),
        onPointerDown: ii => {
          mi.onPointerDown(ii), li.onPointerDown(ii)
        },
        onPointerUp: ii => {
          mi.onPointerUp(ii), li.onPointerUp(ii)
        },
        onClick: li.onClick,
        title: null !== (ui = Ui.title) && void 0 !== ui ? ui : void 0,
        "aria-current": ei ? "page" : void 0,
        "data-pad-tab": !0,
        "data-pad-selected": ei ? "true" : void 0,
        className: te()("MenuPageTab", {
          MenuPageTabOpen: ei,
          MenuPageTabJoined: Ri
        }),
        children: [(0, dU.jsx)(DU.e, {
          name: Ui.icon,
          fixedWidth: !0
        }), Ui.name("MenuPageTabName")]
      })
    }

    function CX(ii) {
      let {
        page: ui
      } = ii;
      const {
        t: Ui
      } = (0, Ii.H)(), {
        gameState: Ri
      } = (0, Di.j)(["gameState"]), Wi = bX(), mi = (0, VZ.f)(), [li, Gi] = (0, ei.useState)(null), [vi, Si] = (0, ei.useState)(null);
      ! function(ii, ui) {
        (0, ei.useLayoutEffect)((() => {
          if (!ii || !ui) return;
          const Ui = ii.parentElement,
            ei = () => ui.offsetWidth <= ii.clientWidth + 1,
            Ri = new ResizeObserver((() => {
              var ii;
              if ((0, BX.v)(window.innerWidth, window.innerHeight)) return void(Ui.dataset.pageTabs = "dropdown");
              let ui = pX.indexOf(null !== (ii = Ui.dataset.pageTabs) && void 0 !== ii ? ii : "");
              if (-1 === ui && (ui = void 0 === Ui.dataset.pageTabs ? 0 : pX.length - 1, Ui.dataset.pageTabs = pX[ui]), ei()) {
                for (; ui > 0; ui--)
                  if (Ui.dataset.pageTabs = pX[ui - 1], !ei()) return void(Ui.dataset.pageTabs = pX[ui])
              } else {
                for (ui++; ui < pX.length; ui++)
                  if (Ui.dataset.pageTabs = pX[ui], ei()) return;
                Ui.dataset.pageTabs = "dropdown"
              }
            }));
          Ri.observe(Ui), Ri.observe(ii), Ri.observe(ui);
          for (const ui of Ui.children)
            if (ui !== ii) {
              Ri.observe(ui);
              for (const ii of ui.children) Ri.observe(ii)
            } return () => {
            Ri.disconnect(), delete Ui.dataset.pageTabs
          }
        }), [ii, ui])
      }(li, vi);
      const Pi = "inGame" === Ri;
      return (0, dU.jsx)("div", {
        ref: Gi,
        className: "MenuPageTabs",
        children: (0, dU.jsx)("div", {
          ref: Si,
          className: "MenuPageTabsRow",
          role: "group",
          "aria-label": Ui("settingsMenu:menuPages"),
          "data-pad-tabs": "1",
          children: Wi.map(((ii, Ui) => (0, dU.jsx)(JX, {
            entry: ii,
            children: (0, dU.jsx)(LX, {
              entry: ii,
              open: wX(ii, ui, mi),
              joined: Ui > 0 && Wi[Ui - 1].page === ii.page,
              inGame: Pi
            })
          }, ii.key)))
        })
      })
    }
    var iQ = Ui(2190);

    function uQ(ii) {
      let {
        entryKey: ui,
        onCount: Ui
      } = ii;
      return (0, ei.useEffect)((() => (Ui(ui, 1), () => {
        Ui(ui, -1)
      })), [ui, Ui]), null
    }

    function UQ(ii) {
      let {
        entry: ui,
        onTouchPick: Ui
      } = ii;
      const ei = (0, jI.h)((() => {
        Ui(ui)
      }), "pointerup");
      return (0, dU.jsxs)("div", {
        ...aX.e,
        onPointerDown: ii => {
          aX.e.onPointerDown(ii), ei.onPointerDown(ii)
        },
        onPointerUp: ii => {
          aX.e.onPointerUp(ii), ei.onPointerUp(ii)
        },
        className: "MenuPageTabsDropdownRow",
        children: [(0, dU.jsx)(DU.e, {
          name: ui.icon,
          fixedWidth: !0
        }), ui.name("MenuPageTabsDropdownRowName")]
      })
    }

    function eQ(ii) {
      var ui, Ui;
      let {
        page: Ri
      } = ii;
      const {
        t: Wi
      } = (0, Ii.H)(), {
        gameState: mi
      } = (0, Di.j)(["gameState"]), li = bX(), Gi = (0, VZ.f)(), vi = (0, ei.useRef)(null), [Si, Pi] = (0, ei.useState)((() => new Map)), Zi = (0, ei.useCallback)(((ii, ui) => {
        Pi((Ui => {
          var ei;
          return new Map(Ui).set(ii, (null !== (ei = Ui.get(ii)) && void 0 !== ei ? ei : 0) + ui)
        }))
      }), []);
      (0, ei.useEffect)((() => {
        const ii = vi.current;
        return (0, iQ.b)((() => (0, iQ.t)() && (0, XR.i)(ii)))
      }), []), (0, ei.useEffect)((() => {
        const ii = vi.current,
          ui = new ResizeObserver((ui => {
            let [Ui] = ui;
            0 === Ui.contentRect.height && (0, XR.i)(ii)
          }));
        return ui.observe(ii), () => {
          ui.disconnect()
        }
      }), []);
      const Xi = li.filter((ii => null !== ii.Shown)),
        Qi = li.filter((ii => {
          var ui;
          return null === ii.Shown || (null !== (ui = Si.get(ii.key)) && void 0 !== ui ? ui : 0) > 0
        })),
        zi = li.find((ii => wX(ii, Ri, Gi))),
        Yi = ii => {
          ii !== zi && ((0, Ni.reportAnalyticsClick)({
            id: "menu.page_tab",
            value: ii.key
          }), ii.open())
        },
        di = ii => {
          (0, XR.i)(vi.current), Yi(ii)
        };
      return (0, dU.jsxs)("div", {
        ref: vi,
        className: "MenuPageTabsDropdown",
        onPointerDownCapture: ii => {
          (0, PU.X)(ii.currentTarget)
        },
        children: [Xi.map((ii => (0, dU.jsx)(JX, {
          entry: ii,
          children: (0, dU.jsx)(uQ, {
            entryKey: ii.key,
            onCount: Zi
          })
        }, ii.key))), (0, dU.jsx)(XR.e, {
          options: Qi.map((ii => ({
            value: ii.key,
            label: (0, dU.jsx)(UQ, {
              entry: ii,
              onTouchPick: di
            })
          }))),
          value: null !== (ui = null === zi || void 0 === zi ? void 0 : zi.key) && void 0 !== ui ? ui : "",
          label: (0, dU.jsxs)(dU.Fragment, {
            children: [(0, dU.jsx)(DU.e, {
              name: null !== (Ui = null === zi || void 0 === zi ? void 0 : zi.icon) && void 0 !== Ui ? Ui : "layer-group",
              fixedWidth: !0
            }), (0, dU.jsxs)("span", {
              className: "MenuPageTabsDropdownCurrent",
              children: [null === zi || void 0 === zi ? void 0 : zi.name("MenuPageTabsDropdownName"), void 0 === zi && (0, dU.jsx)("span", {
                className: "MenuPageTabsDropdownName",
                children: Wi("settingsMenu:menuPages")
              })]
            })]
          }),
          keyboard: "inGame" !== mi,
          controlClassName: "MenuPageTabsDropdownControl",
          menuClassName: "MenuPageTabsDropdownMenu",
          onChange: ii => {
            const ui = Qi.find((ui => ui.key === ii.value));
            Yi(ui)
          }
        })]
      })
    }
    var RQ = Ui(39501),
      WQ = Ui(4359),
      mQ = Ui(39503),
      lQ = Ui(39508),
      GQ = Ui(6250),
      IQ = Ui(39514),
      vQ = Ui(1351);
    const SQ = (0, ei.lazy)((() => Promise.all([Ui.e(152), Ui.e(266), Ui.e(267)]).then((() => Ui(42465))).then((ii => ({
      default: ii.CodeEditor
    })))));

    function PQ() {
      Zi.h.openPage(zi.r.WORLD_CODE)
    }

    function DQ() {
      null === Zi.h.topDialog() ? Zi.h.close() : Zi.h.closePage(zi.r.WORLD_CODE)
    }
    const ZQ = (0, ei.memo)((function(ii) {
        let {
          show: ui
        } = ii;
        const {
          gameState: Ui
        } = (0, Di.j)(["gameState"]);
        return "inGame" === Ui && (0, dU.jsx)(ei.Suspense, {
          fallback: null,
          children: (0, dU.jsx)(SQ, {
            show: ui,
            onOpen: PQ,
            onClose: DQ,
            isLobbyCode: !0
          })
        })
      })),
      XQ = (0, qv.d)() ? (0, ei.lazy)((() => Promise.all([Ui.e(315), Ui.e(309), Ui.e(313), Ui.e(317), Ui.e(350), Ui.e(351)]).then((() => Ui(44522))))) : null,
      QQ = (0, ei.memo)((function() {
        const {
          t: ii
        } = (0, Ii.H)(), {
          gameState: ui,
          crosshairGameView: Ui,
          everythingMenuOverLoadingScreen: mi,
          worldPanelHud: li
        } = (0, Di.j)(["gameState", "crosshairGameView", "everythingMenuOverLoadingScreen", "worldPanelHud"]), vi = (0, RQ.e)("legacyNavigationBar"), Si = (0, Zi.l)(), Pi = (0, vQ.e)(Si), Qi = (0, Xi.x)(Pi), Yi = (0, Xi.o)(Pi), si = (0, Xi.m)(Si), Oi = (0, Xi.h)(Si), ti = "inGame" === ui, {
          userContext: Ti
        } = (0, Wi.d)(), qi = (0, Se.usePurchasesAllowed)(), [gi, ri] = (0, ei.useState)(null), ki = (0, ei.useRef)(null), ji = (0, Xi.k)(Si, zi.r.CUSTOMISATION);
        (0, ei.useEffect)((() => {
          ji && (0, Ni.reportAnalyticsClick)({
            id: "customise.open",
            value: (0, WQ.g)()
          })
        }), [ji]), (0, ei.useEffect)((() => {
          !Oi && Di.c.get("everythingMenuOverLoadingScreen") && Di.c.set({
            everythingMenuOverLoadingScreen: !1
          })
        }), [Oi]);
        const ni = Qi === zi.r.SHOP,
          Vi = (0, ei.useRef)(null),
          Hi = (0, ei.useCallback)((() => null !== Vi.current && (0, UZ.g)(Vi.current)), []);
        (0, ei.useEffect)((() => Zi.h.registerStepBack(Hi)), [Hi]);
        const Ei = Oi && !Ui && null === (0, Xi.I)(Si),
          fi = !(0, Gi.isMobileApp)() && (0, GQ.j)() && (0, Pl.f)(Ti.getPlayerRanks()),
          yi = fi && Ei && Qi !== zi.r.COSMETIC_SHOP && Qi !== zi.r.WORLD_CODE,
          Ki = !ti,
          ci = Ei && Ki;
        let oi = Ki || Qi === zi.J ? "1" : "0.85";
        null !== li && (oi = "0"), (0, ei.useLayoutEffect)((() => {
          if (ci) return Di.c.set({
            menuCoversPage: !0
          }), () => {
            Di.c.set({
              menuCoversPage: !1
            })
          }
        }), [ci]), (0, lQ.d)("EverythingMenuShown", Ei), (0, lQ.d)("EverythingMenuCoversPage", ci);
        const Fi = (0, ei.useRef)(null),
          xi = Ei && ti;
        (0, mQ.f)(Fi, xi && Yi, ".PauseMenuLeave", "leave"), (0, mQ.f)(Fi, xi, ".EverythingMenuBody", "menu");
        const ai = null !== Qi && !ni,
          Ai = ai && Qi !== zi.r.WORLD_CODE && vi,
          [Mi, bi] = (0, ei.useState)(null),
          [Ji, wi] = (0, ei.useState)(null),
          Bi = (0, ei.useMemo)((() => ({
            page: Mi,
            tabs: Ji,
            body: Vi,
            pageTabs: Ai
          })), [Mi, Ji, Ai]),
          [Li, Ci] = (0, ei.useState)(0),
          iu = Li > 0;
        (0, mQ.f)(Fi, xi && ai, iu ? ".MenuPageLeaveOnTabs" : ".MenuPageLeaveInBar", "pageLeave");
        const uu = (0, dU.jsx)("div", {
            className: "EverythingMenuBarTabs",
            ref: wi
          }),
          Uu = (0, dU.jsx)("div", {
            className: te()("EverythingMenuCloseButtonClickZone", {
              EverythingMenuCloseButtonInSlot: null !== gi,
              EverythingMenuCloseButtonInBar: ai
            }),
            onClick: () => {
              Zi.h.closeTop()
            },
            children: (0, dU.jsx)(PU.h, {
              className: "EverythingMenuCloseButton",
              padBack: null === gi
            })
          });
        return (0, dU.jsx)(Il.d, {
          showing: Oi,
          globallyUniqueKey: hu.e,
          alwaysMountChildren: !0,
          keepsMovement: ni,
          doGameplayStartStopOnShow: ti && Qi !== zi.r.WORLD_CODE,
          children: (0, dU.jsx)(Sl.b, {
            className: te()("EverythingMenuContainer", {
              EverythingMenuOverLoadingScreen: mi,
              EverythingMenuWorldTouchControl: "touchControls" === li
            }),
            show: Ei,
            children: (0, dU.jsx)(vl.d, {
              close: () => {
                Zi.h.back()
              },
              escDoesExit: Qi !== zi.r.WORLD_CODE,
              togglePointerLock: !1,
              closeClassnameList: null !== gi ? LI : void 0,
              closeOnPressBackground: iv,
              children: (0, dU.jsxs)("div", {
                className: te()("EverythingMenu", {
                  EverythingMenuWithBar: ai && !iu,
                  EverythingMenuWithAd: yi
                }),
                ref: Fi,
                style: {
                  "--everythingMenuBodyBackgroundOpacity": oi
                },
                children: [(null !== Qi && !ai || Yi && !ti) && null === gi && Uu, null !== Qi && null !== gi && (0, Ri.createPortal)(Uu, gi), (0, dU.jsx)("div", {
                  ref: Vi,
                  className: "EverythingMenuBody",
                  "data-pad-initial-area": !0,
                  "data-pad-tab-panel": !0,
                  children: (0, dU.jsx)(vU.h.Provider, {
                    value: Bi,
                    children: (0, dU.jsxs)(vU.d.Provider, {
                      value: Ci,
                      children: [(si || ti) && (0, dU.jsx)(sS, {
                        open: si,
                        show: Yi
                      }), (0, dU.jsx)(Cm, {
                        show: Qi === zi.r.SETTINGS
                      }), (0, dU.jsx)(Gl, {
                        show: Qi === zi.r.CUSTOMISATION
                      }), (0, dU.jsx)(OI.Provider, {
                        value: ri,
                        children: (0, dU.jsx)(ei.Suspense, {
                          fallback: null,
                          children: (0, dU.jsx)(Pv, {
                            show: ni
                          })
                        })
                      }), (0, dU.jsx)(tv, {
                        show: Qi === zi.r.LOBBY_LEADERBOARD
                      }), qi && (0, dU.jsx)(uZ, {
                        show: Qi === zi.r.COSMETIC_SHOP
                      }), !qi && (0, dU.jsx)(ND, {
                        show: Qi === zi.r.COSMETIC_SHOP
                      }), (0, dU.jsx)(kZ, {
                        show: Qi === zi.r.SOCIAL
                      }), (0, dU.jsx)(NX, {
                        show: Qi === zi.r.SEASON_PASS
                      }), (0, dU.jsx)(ZQ, {
                        show: Qi === zi.r.WORLD_CODE
                      }), XQ && Qi === zi.J && (0, dU.jsx)(ei.Suspense, {
                        fallback: null,
                        children: (0, dU.jsx)(XQ, {})
                      })]
                    })
                  })
                }), ai && (0, dU.jsxs)("div", {
                  className: te()("EverythingMenuBar", {
                    EverythingMenuBarCornerOnly: iu,
                    EverythingMenuBarWithPageTabs: Ai
                  }),
                  "data-taps-while-playing": "touchControls" === li ? "" : void 0,
                  children: [(0, dU.jsxs)("div", {
                    className: "EverythingMenuBarStart",
                    children: [!iu && (0, dU.jsx)(kv.f, {
                      place: "bar"
                    }), Ai && (0, dU.jsx)(eQ, {
                      page: Qi
                    }), Ai && uu, (0, dU.jsx)("div", {
                      className: "EverythingMenuBarPage",
                      ref: bi
                    })]
                  }), !Ai && uu, Ai && (0, dU.jsx)(CX, {
                    page: Qi
                  }), (0, dU.jsxs)("div", {
                    className: "EverythingMenuBarControls",
                    children: [!ti && (0, di.isDiscordClient)() && (0, dU.jsx)(PU.N, {
                      className: "EverythingMenuDiscordExit",
                      onClick: () => {
                        (0, Le.q)()
                      },
                      children: ii("settingsMenu:exitGame")
                    }), qi && (0, dU.jsx)(xX, {}), null === gi && Uu]
                  })]
                }), (0, dU.jsx)(ei.Suspense, {
                  fallback: null,
                  children: (0, dU.jsx)(IQ.b, {})
                }), fi && (0, dU.jsx)(Sl.b, {
                  ref: ki,
                  className: te()("EverythingMenuBannerDiv", {
                    EverythingMenuBannerDivShop: ni
                  }),
                  show: yi,
                  "data-pad-hint-bar-avoid": !0,
                  "data-pad-no-step-in": !0,
                  children: (0, dU.jsx)(eZ.c, {
                    info: {
                      adId: 2,
                      adType: "leaderboard",
                      adAlias: "banner_shop"
                    },
                    sizeInfo: {
                      parentRef: ki
                    },
                    showing: yi,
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
  39410: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Ii,
      h: () => vi
    });
    const ei = Ui.p + "static/media/giftCard2100.1e9900c2f585fe0ff91c.webp",
      Ri = Ui.p + "static/media/giftCard2100_small.163477753d762e232e88.webp",
      Wi = Ui.p + "static/media/giftCard5250.2ed4e9ee30146af0e587.webp",
      mi = Ui.p + "static/media/giftCard11000.3e5f7d5784d8e615234e.webp",
      li = Ui.p + "static/media/giftCard22000.df0ce854936817fd62f1.webp",
      Gi = new Map([
        [2100, ei],
        [5250, Wi],
        [11e3, mi],
        [22e3, li]
      ]);

    function Ii(ii) {
      return Gi.get(ii)
    }
    const vi = Ri
  },
  39441: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Xi,
      g: () => zi
    });
    Ui(39448);
    var ei = Ui(80),
      Ri = Ui(1320),
      Wi = Ui.n(Ri),
      mi = Ui(1470),
      li = Ui(1557),
      Gi = Ui(1939),
      Ii = Ui(4933),
      vi = Ui(1845),
      Si = Ui(4469),
      Pi = Ui(5280),
      Di = Ui(3240),
      Zi = Ui(1366);

    function Xi(ii) {
      let {
        endsAt: ui,
        className: Ui,
        children: ei
      } = ii;
      return (0, Zi.jsxs)(li.e, {
        level: 2,
        as: "span",
        className: Wi()("NewPlayerDealClock", Ui),
        children: [(0, Zi.jsx)(vi.e, {
          name: "hourglass"
        }), (0, Zi.jsx)(Ii.e, {
          toTime: ui
        }), ei]
      })
    }

    function Qi(ii) {
      let {
        offered: ui,
        needsLogin: Ui,
        busy: ei,
        highlight: Ri,
        lit: Ii,
        onBuy: vi
      } = ii;
      const {
        t: Xi
      } = (0, mi.H)(), {
        pack: Qi
      } = ui, zi = (0, Pi.e)(ui.package), Yi = Xi("newPlayerDeal:split", {
        usual: Qi.usualGems.toLocaleString(),
        bonus: (Qi.gems - Qi.usualGems).toLocaleString()
      });
      return (0, Zi.jsxs)(li.e, {
        level: 2,
        className: Wi()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: Ri
        }),
        children: [(0, Zi.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [Ii && (0, Zi.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, Zi.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, Zi.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, Zi.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, Zi.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, Zi.jsx)("img", {
            src: Di.d[ui.tier],
            alt: "",
            draggable: !1
          }), (0, Zi.jsx)(li.e, {
            level: 3,
            as: "span",
            className: "NewPlayerDealTag",
            children: Xi("newPlayerDeal:tag")
          })]
        }), (0, Zi.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, Zi.jsx)(Si.h, {
            className: "NewPlayerDealPackAmount",
            amount: Qi.gems
          }), Ii && (0, Zi.jsx)(li.e, {
            level: 2,
            as: "span",
            className: "NewPlayerDealSplit",
            children: Yi
          }), !Ii && (0, Zi.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: Yi
          })]
        }), (0, Zi.jsx)(Gi.j, {
          className: "NewPlayerDealBuy",
          loading: ei,
          onClick: vi,
          ariaLabel: Xi("newPlayerDeal:buyLabel", {
            amount: Qi.gems.toLocaleString(),
            price: zi
          }),
          children: Xi(Ui ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: zi
          })
        })]
      })
    }

    function zi(ii) {
      let {
        view: ui,
        needsLogin: Ui,
        busy: Ri,
        highlight: Gi,
        lit: Ii = !1,
        limitBelow: vi = !0,
        onBuy: Si
      } = ii;
      const {
        t: Pi
      } = (0, mi.H)();
      return (0, Zi.jsxs)("div", {
        className: Wi()("NewPlayerDealPacks", ui.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [ui.packs.map(((ii, ui) => (0, Zi.jsxs)(ei.Fragment, {
          children: [ui > 0 && (0, Zi.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, Zi.jsx)("i", {})
          }), (0, Zi.jsx)(Qi, {
            offered: ii,
            needsLogin: Ui,
            busy: Ri,
            highlight: Gi === ii.pack.packageId,
            lit: Ii,
            onBuy: () => {
              Si(ii)
            }
          })]
        }, ii.pack.packageId))), vi && (0, Zi.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, Zi.jsx)(li.e, {
            level: 2,
            as: "span",
            className: "NewPlayerDealLimit",
            children: Pi("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  39450: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => ki,
      g: () => ni,
      i: () => ri
    });
    Ui(39448);
    var ei = Ui(4990),
      Ri = Ui(1970),
      Wi = Ui(4981),
      mi = Ui(5048),
      li = Ui(5117),
      Gi = Ui(5106),
      Ii = Ui(5020),
      vi = Ui(1470),
      Si = Ui(1803),
      Pi = Ui(1397),
      Di = Ui(1939),
      Zi = Ui(1845),
      Xi = Ui(4469),
      Qi = Ui(4941),
      zi = Ui(5059),
      Yi = Ui(4910),
      di = Ui(4918),
      si = Ui(4921),
      Oi = Ui(1366);
    const ti = new li.b(Ii.getBillingClient, Ii.addPurchaseRecordListener);

    function Ti(ii, ui) {
      return (null === ii || !(0, Yi.o)(ii)) && ((0, Ri.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${ui.pack.packageId}`
      }), null !== ii && (0, Yi.s)(ii), (0, zi.u)() || ki(ui.pack.gems), !0)
    }
    const qi = "newPlayerDeal";

    function gi(ii, ui) {
      const Ui = ii.packs[ui];
      return void 0 === Ui ? null : {
        pkg: Ui.package,
        hostInput: (0, Gi.e)(qi, null)
      }
    }

    function ri(ii, ui) {
      const Ui = null === (0, di.m)() && !ui;
      (0, Gi.k)(Ui ? gi(ii, 0) : null), (0, Gi.k)(Ui ? gi(ii, 1) : null)
    }

    function ki(ii) {
      Si.NotificationProvider.showCustomPopup({
        body: ui => (0, Oi.jsx)(ji, {
          gems: ii,
          close: ui
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function ji(ii) {
      let {
        gems: ui,
        close: Ui
      } = ii;
      const {
        t: ei
      } = (0, vi.H)();
      return (0, Oi.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, Oi.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, Oi.jsx)(Zi.e, {
            name: "circle-check"
          }), (0, Oi.jsx)(Xi.h, {
            amount: ui
          }), (0, Oi.jsx)("span", {
            children: ei("newPlayerDeal:added")
          })]
        }), (0, Oi.jsx)(Di.j, {
          className: "NewPlayerDealAddedOk",
          onClick: Ui,
          children: ei("general:ok")
        })]
      })
    }

    function ni(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: Ui
      } = (0, Pi.d)(), Ri = (ii, Ui) => {
        ui(), (0, Wi.e)(ii, Ui, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: li,
        notice: Gi,
        buy: vi
      } = (0, mi.d)(Ri), Si = (0, Ii.usePageBillingEligible)(Ui), Di = (0, di.m)(), Zi = null === Di ? !Si : Di.guest && !Ui.isLoggedIn();
      return {
        purchaseUnderWay: li,
        notice: Gi,
        needsLogin: Zi,
        buyPack: function(ui, Wi) {
          (0, Yi.y)("new_player_deal.buy", (0, si.e)(ui.arm, ii, Wi.pack.packageId)), null === Di ? vi(function(ii) {
            return {
              sku: ii.pack.packageId,
              tier: ii.tier,
              amount: ii.pack.gems,
              bonusPercent: 0,
              package: ii.package
            }
          }(Wi), null, qi, {
            followPending: !1
          }).then((ii => {
            ! function(ii, ui, Ui) {
              const Ri = (0, Yi.b)(ui);
              switch (ii.kind) {
                case "completed":
                  Ti(Ri, Ui);
                  break;
                case "pending":
                case "blocked":
                  ti.followForPage(ii.intentId, (() => {
                    Qi.premiumCurrencyWalletStore.refresh(), Ti(Ri, Ui)
                  }));
                  break;
                case "unknownPackage":
                  (0, Yi.H)(ui, null);
                  break;
                case "failed":
                  ii.errorKey === ei.e.newPlayerDealUnavailable && (0, Yi.H)(ui, null)
              }
            }(ii, Ui, Wi)
          })) : Zi ? Ri(Wi.pack.packageId, null) : Ti((0, Yi.b)(Ui), Wi) && (0, zi.u)() && (0, zi.H)({
            amount: Wi.pack.gems,
            bonus: 0,
            bonusTrack: null,
            tier: Wi.tier,
            key: null,
            heldInWallet: 0
          })
        }
      }
    }
  },
  39514: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => ti,
      e: () => qi,
      i: () => Ti
    });
    var ei = Ui(80),
      Ri = Ui(476),
      Wi = Ui(4538),
      mi = Ui(1557),
      li = Ui(1939),
      Gi = Ui(1845),
      Ii = Ui(1470),
      vi = Ui(22),
      Si = Ui(1347),
      Pi = Ui(39517),
      Di = Ui(10422),
      Zi = Ui(39519);
    const Xi = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];

    function Qi(ii, ui) {
      const Ui = 0 === ii.kills ? null : ui(1 === ii.kills && ii.finalKill ? "postMatch:potgFinalKill" : Xi[Math.min(ii.kills, Xi.length - 1)]);
      if (0 === ii.beds) return null !== Ui && void 0 !== Ui ? Ui : "";
      if (null === Ui) return 1 === ii.beds ? ui("postMatch:potgBedBreak") : ui("postMatch:potgBedBreaks", {
        count: String(ii.beds)
      });
      const ei = 1 === ii.beds ? ui("postMatch:potgBedBreakJoined") : ui("postMatch:potgBedBreaks", {
        count: String(ii.beds)
      });
      return ui("postMatch:potgKillsAndBeds", {
        kills: Ui,
        beds: ei
      })
    }
    var zi = Ui(39523),
      Yi = Ui(1366);
    let di = null;
    const si = new Set;

    function Oi() {
      const ii = Ti(),
        ui = function() {
          const [ii, ui] = (0, ei.useState)(di);
          return (0, ei.useEffect)((() => {
            const ii = () => {
              ui(di)
            };
            return si.add(ii), ii(), () => {
              si.delete(ii)
            }
          }), []), ii
        }(),
        Ui = (0, zi.j)(),
        Ri = (0, Pi.e)(),
        {
          isUiHidden: Wi
        } = (0, vi.j)(["isUiHidden"]);
      return null === ii || ui === ii.key || Ui || Ri || Wi ? null : ii
    }

    function ti() {
      const ii = Oi(),
        ui = function() {
          const {
            isTouchScreen: ii,
            menuStack: ui
          } = (0, vi.j)(["isTouchScreen", "menuStack"]);
          return !ii && (0, Si.h)(ui) && !(0, Si.k)(ui, Ri.r.SHOP) && !(0, Si.k)(ui, Ri.r.WORLD_CODE)
        }(),
        {
          crosshairGameView: Ui
        } = (0, vi.j)(["crosshairGameView"]);
      return null === ii || !ui || Ui ? null : (0, Yi.jsx)("div", {
        className: "MatchReplayMenuRow",
        children: (0, Yi.jsx)(qi, {
          offer: ii,
          close: () => {
            ! function(ii) {
              di = ii;
              for (const ui of si) ui()
            }(ii.key)
          }
        })
      })
    }

    function Ti() {
      const ii = (0, Wi.o)("matchReplay");
      return null !== ii && (0, Di.e)(ii.key) ? null : ii
    }

    function qi(ii) {
      let {
        offer: ui,
        close: Ui
      } = ii;
      const {
        t: ei
      } = (0, Ii.H)();
      return (0, Yi.jsxs)(mi.e, {
        level: 2,
        surface: "hud",
        className: "MatchReplayCard",
        children: [null !== ui.play && (0, Yi.jsxs)("div", {
          className: "MatchReplayCardText",
          children: [(0, Yi.jsx)("div", {
            className: "MatchReplayCardTitle SmallTextBold",
            children: ei("postMatch:playOfTheGame", {
              name: ui.play.name
            })
          }), (0, Yi.jsx)("div", {
            className: "MatchReplayCardPlay SmallTextLight",
            children: Qi(ui.play, ei)
          })]
        }), (0, Yi.jsxs)(li.f, {
          className: "MatchReplayCardWatch",
          onClick: () => {
            var ii, Ui;
            (0, Di.m)(ui.key, null !== (ii = null === (Ui = ui.play) || void 0 === Ui ? void 0 : Ui.playerEntityId) && void 0 !== ii ? ii : null).catch(Zi.f)
          },
          analyticsClick: {
            id: "post_match.watch_replay"
          },
          touchPressOn: "pointerup",
          children: [(0, Yi.jsx)(Gi.e, {
            name: "play"
          }), " ", null !== ui.play ? ei("postMatch:watch") : ei("postMatch:watchMatch")]
        }), void 0 !== Ui && (0, Yi.jsx)(li.h, {
          className: "MatchReplayCardClose",
          onClick: Ui,
          touchPressOn: "pointerup"
        })]
      })
    }
  },
  38965: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Di
    });
    var ei = Ui(80),
      Ri = Ui(1545),
      Wi = Ui(1470),
      mi = Ui(121),
      li = Ui(38974),
      Gi = Ui(1397),
      Ii = Ui(1939),
      vi = Ui(2304),
      Si = Ui(1845),
      Pi = Ui(1366);

    function Di(ii) {
      var ui;
      let {
        onRenamed: Ui,
        passEscape: Di = !1,
        autoFocus: Zi = !1
      } = ii;
      const {
        t: Xi
      } = (0, Wi.H)(), {
        userContext: Qi
      } = (0, Gi.d)(), [zi, Yi] = (0, ei.useState)(null !== (ui = Qi.getPlayerName()) && void 0 !== ui ? ui : ""), [di, si] = (0, ei.useState)(null), [Oi, ti] = (0, ei.useState)(!1), Ti = (0, ei.useRef)(null), qi = (0, ei.useRef)(Ui);
      qi.current = Ui;
      const gi = (0, ei.useRef)(!0);

      function ri(ii) {
        ii !== zi && ((0, Ri.q)(ii) ? (ii = (0, Ri.s)(ii), si(Xi("homePage:nameCharacters"))) : si(null), Ti.current && (Ti.current.value = ii), Yi(ii))
      }
      return (0, ei.useEffect)((() => (gi.current = !0, () => {
        gi.current = !1
      })), []), (0, ei.useEffect)((() => {
        var ii;
        Yi(null !== (ii = Qi.getPlayerName()) && void 0 !== ii ? ii : "")
      }), [Qi]), (0, ei.useEffect)((() => {
        const ii = Ti.current;
        Zi && ii && (ii.focus(), ii.setSelectionRange(ii.value.length, ii.value.length))
      }), []), (0, Pi.jsxs)(Pi.Fragment, {
        children: [(0, Pi.jsxs)("div", {
          className: "EnterAccNameDivWrapper",
          "data-pad-initial-area": !0,
          children: [(0, Pi.jsxs)("div", {
            className: "EnterAccNameInputRow",
            children: [mi.featureFlags.canChangeName && (0, Pi.jsx)(vi.c, {
              className: "EnterName",
              placeholderText: Xi("homePage:enterName"),
              maxLength: Ri.k,
              defaultValue: zi,
              onValueChange: ii => {
                ri(ii)
              },
              forcedText: Oi || !mi.featureFlags.canChangeName ? zi : null,
              blurOnEnter: !0,
              passEscape: Di,
              domRef: Ti
            }), (0, Pi.jsx)(Ii.e, {
              className: "ChooseRandomNameButton",
              onClick: () => {
                ri((0, Ri.h)())
              },
              children: (0, Pi.jsx)(Si.e, {
                name: "dice",
                className: "ChooseRandomNameIcon"
              })
            }), !mi.featureFlags.canChangeName && (0, Pi.jsx)("div", {
              className: "EnterName NoInput",
              children: (0, Ri.e)(zi, !mi.featureFlags.canSeeRealPlayerNames)
            })]
          }), (0, Pi.jsx)(Ii.e, {
            className: "ChooseNameButton",
            disabled: Oi || zi === Qi.getPlayerName(),
            onClick: () => {
              zi.length < Ri.m ? si(Xi("homePage:changeNameMinLengthError", {
                length: Ri.m
              })) : zi.length > Ri.k ? si(Xi("homePage:changeNameMaxLengthError", {
                length: Ri.k
              })) : (ti(!0), si(null), (0, li.l)(Qi, zi).then((ii => {
                var ui;
                "changed" === ii.outcome && (null === (ui = qi.current) || void 0 === ui || ui.call(qi, ii.name));
                gi.current && (ti(!1), "taken" === ii.outcome ? si(Xi("homePage:nameTaken")) : "refused" === ii.outcome ? si(ii.message) : "failed" === ii.outcome && si(Xi((0, li.i)(ii.failure))))
              })))
            },
            children: Xi("general:choose")
          })]
        }), di && (0, Pi.jsx)("div", {
          className: "ChooseAccNameError",
          children: di
        })]
      })
    }
  },
  39317: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Pi
    });
    var ei = Ui(1557),
      Ri = Ui(1320),
      Wi = Ui.n(Ri),
      mi = Ui(1970),
      li = Ui(1965),
      Gi = Ui(2801),
      Ii = Ui(2579),
      vi = Ui(1366);

    function Si(ii) {
      return Array.isArray(ii) ? ii.map((ii => "object" === typeof ii && "style" in ii && ii.style ? {
        ...ii,
        style: {
          ...ii.style,
          colour: void 0,
          color: void 0
        }
      } : ii)) : ii
    }

    function Pi(ii) {
      var ui, Ui;
      let {
        title: Ri,
        buttonText: Pi,
        onClick: Di,
        analyticsClick: Zi,
        touchPressOn: Xi,
        compact: Qi = !1
      } = ii;
      return (0, vi.jsxs)(ei.e, {
        level: 2,
        className: Wi()("ShopHyperOffer", {
          Compact: Qi
        }),
        "data-pad-focusable": !0,
        ...(0, mi.getAnalyticsClickAttributes)(Zi),
        ...Xi ? (0, li.h)(Di, Xi) : {
          onClick: Di
        },
        children: [(0, vi.jsx)(Gi.b, {
          className: "ShopHyperOfferLogo"
        }), (0, vi.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, vi.jsx)(Ii.b, {
            text: null !== (ui = Si(Ri)) && void 0 !== ui ? ui : ""
          })
        }), !Qi && void 0 !== Pi && (0, vi.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, vi.jsx)(Ii.b, {
            text: null !== (Ui = Si(Pi)) && void 0 !== Ui ? Ui : ""
          })
        })]
      })
    }
  },
  38992: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Si,
      f: () => vi
    });
    var ei = Ui(1470),
      Ri = Ui(121),
      Wi = Ui(7500),
      mi = Ui(1397),
      li = Ui(1939),
      Gi = Ui(1845),
      Ii = Ui(1366);

    function vi(ii) {
      return Ri.featureFlags.useLogin && (null !== ii.loggedInInfo || ii.isLoggedIn())
    }

    function Si(ii) {
      let {
        className: ui
      } = ii;
      const {
        t: Ui
      } = (0, ei.H)(), {
        userContext: Ri
      } = (0, mi.d)();
      return vi(Ri) ? (0, Ii.jsxs)(li.N, {
        onClick: () => {
          (0, Wi.f)(Ri.whamm)
        },
        analyticsClick: {
          id: "auth.sign_out",
          value: Ri.type
        },
        className: ui,
        children: [(0, Ii.jsx)(Gi.e, {
          name: "right-from-bracket"
        }), Ui("auth:signOut")]
      }) : null
    }
  },
  38995: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => zi
    });
    var ei = Ui(1320),
      Ri = Ui.n(ei),
      Wi = Ui(7393),
      mi = Ui(1470),
      li = Ui(1845),
      Gi = Ui(1939),
      Ii = Ui(1996),
      vi = Ui(1803),
      Si = Ui(4707),
      Pi = Ui(1557),
      Di = Ui(1366);
    const Zi = {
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

    function Xi(ii) {
      let {
        platform: ui
      } = ii;
      const Ui = "youtube" === ui;
      return (0, Di.jsxs)("span", {
        className: Ri()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: Ui
        }),
        children: [Ui && (0, Di.jsx)(Si.c, {
          variant: "white"
        }), !Ui && (0, Di.jsx)(li.e, {
          name: Zi[ui].icon,
          kit: "brands"
        })]
      })
    }

    function Qi(ii) {
      let {
        platform: ui,
        link: Ui,
        editable: ei,
        userContext: Ri,
        onLinksUpdated: Si
      } = ii;
      const {
        t: Qi
      } = (0, mi.H)(), zi = Zi[ui];
      if (!Ui && !ei) return null;

      function Yi() {
        var ii;
        if (!Ri || !Si) return;
        vi.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: zi.name
            }
          },
          prefixText: Wi.v[ui],
          placeholderText: "playBloxd",
          initialValue: null !== (ii = null === Ui || void 0 === Ui ? void 0 : Ui.handle) && void 0 !== ii ? ii : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: Ui ? "general:remove" : void 0
        }).getResult().then((async ii => {
          if ("notificationTornDown" !== ii && null !== ii) try {
            "submit" === ii.type ? await Ii.d.setSocialLink(Ri, ui, ii.value) : await Ii.d.clearSocialLink(Ri, ui), Si()
          } catch (Ui) {
            console.error("Failed to update social link", Ui), vi.NotificationProvider.showAlertPopup({
              title: Ui.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (Ui) {
        const ii = `@${Ui.handle}`;
        return (0, Di.jsxs)(Pi.e, {
          as: "a",
          level: 3,
          interactive: !0,
          className: "PlayerProfileSocialLink",
          style: {
            "--boxBackground": zi.color
          },
          href: Ui.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, Di.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, Di.jsx)(Xi, {
              platform: ui
            }), (0, Di.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, Di.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: ii
              })
            })]
          }), ei && (0, Di.jsx)(Pi.e, {
            as: "button",
            level: 3,
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, Gi.cb)({
              stopPropagation: !0
            }),
            onClick: ii => {
              ii.stopPropagation(), ii.preventDefault(), Yi()
            },
            children: (0, Di.jsx)(li.e, {
              name: "pen-to-square"
            })
          }), !ei && (0, Di.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, Di.jsx)(li.e, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, Di.jsxs)(Pi.e, {
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          "--boxBackground": zi.color
        },
        ...(0, Gi.cb)(),
        onClick: () => {
          Yi()
        },
        children: [(0, Di.jsx)(Xi, {
          platform: ui
        }), (0, Di.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, Di.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: zi.name
          }), (0, Di.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: Qi("homePage:profileSocialLinkAdd")
          })]
        }), (0, Di.jsx)(Pi.e, {
          as: "span",
          level: 3,
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, Di.jsx)(li.e, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function zi(ii) {
      let {
        socialLinks: ui,
        editable: Ui = !1,
        userContext: ei,
        onLinksUpdated: Ri
      } = ii;
      if (!Ui && 0 === ui.length) return null;
      const mi = new Map(ui.map((ii => [ii.platform, ii]))),
        li = Ui ? Wi.r : ui.map((ii => ii.platform));
      return (0, Di.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, Di.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: li.map((ii => (0, Di.jsx)(Qi, {
            platform: ii,
            link: mi.get(ii),
            editable: Ui,
            userContext: ei,
            onLinksUpdated: Ri
          }, ii)))
        })
      })
    }
  },
  39401: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Ri
    });
    var ei = Ui(1366);

    function Ri(ii) {
      let {
        title: ui
      } = ii;
      return (0, ei.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, ei.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: ui
        })
      })
    }
  },
  38919: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      prefetchStoreOffers: () => li
    });
    var ei = Ui(22),
      Ri = Ui(5011),
      Wi = Ui(2375),
      mi = Ui(10318);

    function li(ii) {
      let ui = !1;
      (0, Wi.d)((() => {
        (0, Ri.i)();
        (ui || void 0 === ii ? "landingPage" === ei.c.get("gameState") : ii) && (0, mi.b)()
      })), ui = !0
    }
  },
  39353: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => mi
    });
    var ei = Ui(1320),
      Ri = Ui.n(ei),
      Wi = Ui(1366);

    function mi(ii) {
      let {
        owned: ui,
        total: Ui
      } = ii;
      return Ui <= 1 ? null : (0, Wi.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: Ui
        }, ((ii, Ui) => (0, Wi.jsx)("span", {
          className: Ri()("TierPip", {
            Filled: Ui < ui
          })
        }, Ui)))
      })
    }
  },
  39283: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Si,
      e: () => Xi,
      g: () => Qi
    });
    var ei = Ui(80),
      Ri = Ui(476),
      Wi = Ui(22),
      mi = Ui(1347),
      li = Ui(4864),
      Gi = Ui(4867),
      Ii = Ui(31);
    let vi = null;

    function Si() {
      vi = null
    }

    function Pi(ii) {
      const ui = ii.getOwnedCosmeticPacks(),
        Ui = (0, Gi.c)(ii.dailyDrop, ui);
      return (ii, ei) => (0, li.z)(ii, ei, ui) || (0, Gi.g)(Ui, ii, ei)
    }

    function Di(ii, ui) {
      const Ui = {};
      for (const ei of Object.keys(ii)) {
        const Ri = ii[ei];
        void 0 !== Ri && ui(ei, Ri) && (Ui[ei] = Ri)
      }
      return Ui
    }

    function Zi(ii, ui) {
      return null === vi || (0, mi.x)(ii) !== Ri.r.CUSTOMISATION || vi.account !== ui ? null : vi
    }

    function Xi(ii) {
      (0, ei.useEffect)((() => {
        Si()
      }), []);
      const [ui] = (0, ei.useState)((() => {
        const ui = Zi(Wi.c.get("menuStack"), ii.whamm);
        if (null === ui) return null;
        const Ui = function(ii, ui, Ui, ei, Ri) {
          const Wi = {},
            mi = {};
          let li = !1,
            Gi = !1;
          for (const vi of Object.keys(ii)) {
            const Ii = ii[vi];
            if (void 0 === Ii || Ui[vi] !== ei[vi]) continue;
            const Si = Ri(vi, Ii);
            ui[vi] !== Ii || Si ? (Wi[vi] = Ii, mi[vi] = Si, li ||= Si) : Gi = !0
          }
          if (!li) return {};
          if (!Gi) return Wi;
          const Ii = {};
          for (const vi of Object.keys(Wi)) mi[vi] && (Ii[vi] = Wi[vi]);
          return Ii
        }(ui.triedOn, ui.lockedThen, ui.worn, ii.getPlayerCosmetics(), Pi(ii));
        return {
          ...ui,
          triedOn: Ui
        }
      }));
      return ui
    }

    function Qi(ii, ui, Ui) {
      const li = (0, ei.useRef)({
        userContext: ii,
        state: ui,
        scrollTop: Ui
      });
      li.current = {
        userContext: ii,
        state: ui,
        scrollTop: Ui
      }, (0, ei.useEffect)((() => () => {
        const ii = li.current;
        ! function(ii, ui) {
          const Ui = (0, mi.k)(ii, Ri.r.CUSTOMISATION) && (0, mi.x)(ii) !== Ri.r.CUSTOMISATION;
          vi = Ui ? ui : null
        }(Wi.c.get("menuStack"), function(ii, ui, Ui, ei) {
          return {
            ...ui,
            account: ii.whamm,
            scrollTop: Ui,
            worn: {
              ...ii.getPlayerCosmetics()
            },
            lockedThen: Di(ui.triedOn, ei)
          }
        }(ii.userContext, ii.state, ii.scrollTop(), Pi(ii.userContext)))
      }), [])
    }
    Ii.h.subscribe("appManagerUpdated|menuStack", (ii => {
      ! function(ii) {
        null === vi || (0, mi.k)(ii, Ri.r.CUSTOMISATION) || (vi = null)
      }(ii)
    }))
  },
  39371: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Ii,
      h: () => Gi,
      i: () => li
    });
    var ei = Ui(159);
    const Ri = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let Wi = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      mi = Ri;
    new Map, new Map, new Map;

    function li(ii) {
      var ui;
      return null !== (ui = (0, ei.e)(Wi, ii)) && void 0 !== ui ? ui : null
    }

    function Gi(ii) {
      var ui;
      return null !== (ui = (0, ei.e)(mi, ii)) && void 0 !== ui ? ui : null
    }

    function Ii(ii, ui) {
      const Ui = ii[ui];
      return void 0 === Ui || null === ("pet" === ui ? li(Ui) : Gi(Ui)) ? null : Ui
    }
  },
  39276: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Wi,
      c: () => mi,
      g: () => Gi,
      k: () => Ii,
      n: () => li
    });
    var ei = Ui(121),
      Ri = Ui(2373);
    const Wi = ".bloxdreplay",
      mi = "application/octet-stream";

    function li() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${Wi}`
    }

    function Gi() {
      return !(0, ei.isMobileApp)()
    }

    function Ii(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : li();
      return (0, Ri.c)(new Blob([ii], {
        type: mi
      }), ui), ui
    }
  },
  10450: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => mi,
      h: () => Wi
    });
    var ei = Ui(10435);
    let Ri = {
      open: async () => {
        throw new Error(ei.c.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function Wi(ii) {
      Ri = ii
    }

    function mi() {
      return Ri
    }
  },
  10435: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => mi,
      d: () => Ii,
      h: () => vi,
      j: () => Gi
    });
    var ei = Ui(31);
    const Ri = 1500,
      Wi = 1e3,
      mi = {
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
      li = new Set(Object.values(mi).filter((ii => "Error" === ii.type)).map((ii => ii.text)));

    function Gi(ii) {
      return ii instanceof Error && li.has(ii.message) ? ii.message : void 0
    }

    function Ii(ii) {
      ei.h.dS("hideBottomMessage", ii.text)
    }

    function vi(ii) {
      var ui;
      const Ui = null !== (ui = ii.timeoutMs) && void 0 !== ui ? ui : "Error" === ii.type ? Ri : Wi;
      ei.h.dS("showBottomMessage", {
        message: ii.text,
        timeoutLength: Ui,
        type: ii.type
      })
    }
  },
  39235: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Wi,
      h: () => Ri
    });
    var ei = Ui(22);

    function Ri(ii, ui) {
      return ii && !ui
    }

    function Wi() {
      return Ri(ei.c.get("isTouchScreen"), ei.c.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  39367: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => ei
    });
    const ei = (0, Ui(1881).e)((ii => ii.PadLobbyShortcuts))
  },
  39361: (ii, ui, Ui) => {
    Ui.d(ui, {
      C: () => Pi,
      E: () => Gi,
      I: () => vi,
      L: () => Yi,
      c: () => Wi,
      g: () => Ri,
      h: () => li,
      k: () => Si,
      m: () => Ii,
      q: () => mi,
      u: () => Xi,
      v: () => Qi,
      w: () => di,
      z: () => Di
    });
    var ei = Ui(171);
    const Ri = "bedwarsHud:",
      Wi = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function mi(ii) {
      if ("" !== ii) return {
        "--team": (0, ei.M)(ii),
        "--teamText": (0, ei.N)(ii)
      }
    }

    function li(ii) {
      return `${(0,ei.K)(ii)} Bed`
    }

    function Gi(ii) {
      const ui = /^_?(\w+) Bed$/.exec(ii);
      return ui ? (0, ei.B)(ui[1]) : null
    }

    function Ii(ii, ui) {
      return ii(`${Ri}team_${ui}`)
    }

    function vi(ii, ui) {
      return [...ii.filter((ii => {
        let [Ui] = ii;
        return Ui === ui
      })), ...ii.filter((ii => {
        let [Ui] = ii;
        return Ui !== ui
      }))]
    }

    function Si(ii, ui) {
      return ii(`${Ri}phase_${ui}`)
    }

    function Pi(ii) {
      switch (ii) {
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

    function Di(ii) {
      return "slowerRespawns" === ii ? "hourglass" : "shield-halved"
    }
    const Zi = new Set(["armour", "damage", "generator", "fortune", "bedTrap"]);

    function Xi(ii, ui, Ui) {
      return Zi.has(ui) ? ii(`${Ri}upgrade_${ui}`, {
        level: (0, ei.F)(Ui)
      }) : ii("alarm" === ui && Ui >= 2 ? `${Ri}upgrade_recallAlarm` : `${Ri}upgrade_${ui}`)
    }

    function Qi(ii) {
      return ii.chest ? null : Wi.map((ui => {
        let Ui = 0;
        for (const Ri of ii.player) {
          var ei;
          if ((null === Ri || void 0 === Ri ? void 0 : Ri.name) === ui) Ui += null !== (ei = Ri.amount) && void 0 !== ei ? ei : 1
        }
        return Ui
      })).join(",")
    }

    function zi(ii) {
      return ii.split(",").map(Number)
    }

    function Yi(ii, ui) {
      const Ui = null === ui ? void 0 : zi(ui);
      return Object.fromEntries(Wi.map(((ui, ei) => {
        var Ri;
        const Wi = ii[ui],
          mi = null !== (Ri = null === Wi || void 0 === Wi ? void 0 : Wi.amount) && void 0 !== Ri ? Ri : 0,
          li = null === Wi || void 0 === Wi ? void 0 : Wi.inventoryAmount;
        return [ui, Ui && void 0 !== li ? Math.max(0, mi + Ui[ei] - li) : mi]
      })))
    }

    function di(ii, ui) {
      const Ui = zi(ui);
      return Wi.every(((ui, ei) => {
        var Ri;
        return (null === (Ri = ii[ui]) || void 0 === Ri ? void 0 : Ri.inventoryAmount) === Ui[ei]
      }))
    }
  },
  8378: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => ei.h,
      e: () => Ri,
      i: () => ei.p
    });
    var ei = Ui(8383);
    const Ri = [!1, !0].flatMap((ii => ["terrain", "liquid", "model", "sky"].map((ui => ({
      strict: ii,
      program: ui
    })))))
  },
  10660: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Ri,
      g: () => Wi
    });
    var ei = Ui(45);
    const Ri = "shaderPack";
    async function Wi() {
      var ii;
      let ui = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (ii = await ei.g.getItem(Ri, ui)) && void 0 !== ii ? ii : null
    }
  },
  38974: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Yi,
      i: () => Ii,
      l: () => Xi,
      n: () => Zi
    });
    var ei = Ui(433),
      Ri = Ui(1545),
      Wi = Ui(1478),
      mi = Ui(1399),
      li = Ui(2363);
    const Gi = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function Ii(ii) {
      return Gi[ii]
    }

    function vi(ii) {
      return (0, li.b)(ii) ? "outdated" : ii instanceof ei.d ? 429 === ii.httpCode ? "busy" : "server" : "offline"
    }

    function Si(ii, ui, Ui) {
      return (0, mi.postJsonWithMetricsCookiesAndJsonResponse)(`${Wi.clientSideServerUrls.indexUrl}${ui}`, Ui, {
        retries: 3
      }, ii.getMetricsCookies()).catch((ii => (console.error("Bad response from the server when trying to change name:", ui, ii), {
        outcome: "failed",
        failure: vi(ii)
      })))
    }

    function Pi(ii) {
      return "outcome" in ii && "failed" === ii.outcome
    }

    function Di(ii) {
      return console.error("Error when trying to get with new name from DB", ii), {
        outcome: "refused",
        message: ii
      }
    }
    async function Zi(ii) {
      const ui = await Si(ii, "/index/name/random", {});
      return Pi(ui) ? ui : "err" in ui ? Di(ui.err) : (ii.setPlayerName(ui.name), {
        outcome: "changed",
        name: ui.name
      })
    }
    async function Xi(ii, ui) {
      const Ui = await Si(ii, "/index/name/update", {
        name: ui
      });
      return Pi(Ui) ? Ui : "err" in Ui ? Di(Ui.err) : Ui.nameExists ? {
        outcome: "taken"
      } : (ii.setPlayerName(ui), {
        outcome: "changed",
        name: ui
      })
    }

    function Qi(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const ei = 1 === ui ? 1 : 10 ** (ui - 1),
        Wi = String(ei + Math.floor(Ui() * (10 ** ui - ei)));
      return `${ii.slice(0,Ri.k-ui)}${Wi}`
    }
    const zi = [1, 2, 3, 4];
    async function Yi(ii, ui) {
      const Ui = await Xi(ii, ui);
      if ("taken" !== Ui.outcome) return Ui;
      for (const ei of zi) {
        const Ui = Qi(ui, ei),
          Ri = await Xi(ii, Ui);
        if ("taken" !== Ri.outcome) return Ri
      }
      return {
        outcome: "taken"
      }
    }
  },
  39222: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => li,
      g: () => Wi,
      h: () => mi
    });
    var ei = Ui(39076);
    let Ri = null;

    function Wi(ii) {
      Ri = null === ii ? null : {
        ...ii
      }
    }

    function mi(ii) {
      return null === Ri ? ii : {
        horizontal: Math.min(ii.horizontal, Ri.horizontal),
        vertical: Math.min(ii.vertical, Ri.vertical)
      }
    }

    function li(ii) {
      const [ui, Ui] = (0, ei.b)(ii);
      return null === Ri ? [ui, Ui] : [Math.max(ii[0], Math.min(ui, Ri.horizontal)), Math.max(ii[1], Math.min(Ui, Ri.vertical))]
    }
  },
  39220: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => li,
      i: () => Gi
    });
    var ei = Ui(22);
    const Ri = 24,
      Wi = "farNametags",
      mi = 1e5;

    function li() {
      var ii;
      return null === (ii = ei.c.get("showDistantNametags")) || void 0 === ii || ii
    }

    function Gi() {
      var ii;
      return null !== (ii = function() {
        const ii = new URLSearchParams(window.location.search).get(Wi),
          ui = null === ii || "" === ii ? NaN : Number(ii);
        return Number.isFinite(ui) && ui >= 0 ? Math.min(ui, mi) : null
      }()) && void 0 !== ii ? ii : li() ? 0 : Ri
    }
  },
  9990: (ii, ui, Ui) => {
    function ei(ii) {
      let ui = Wi[ii];
      const Ui = ii.split(" ");
      if (Ui.splice(Ui.length - 2, 2), Ui.length > 0) {
        const ii = Ui.join(" "),
          ei = Ri[ii];
        ei && (ui = ei)
      }
      return ui
    }
    Ui.d(ui, {
      d: () => Wi,
      f: () => ei
    });
    const Ri = {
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
      Wi = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  10161: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => ei
    });
    const ei = {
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
  10232: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Ri,
      e: () => mi
    });
    const ei = [{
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

    function Ri(ii) {
      let ui, Ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof ii) {
        if (!Number.isFinite(ii)) return "0";
        if (Math.abs(ii) < 100) {
          const ui = ii < 0 ? "-" : "",
            Ui = Math.abs(ii);
          return Ui >= 10 ? `${ui}${Ui.toFixed(1).replace(/\.0$/,"")}` : `${ui}${Ui.toFixed(2).replace(/\.?0+$/,"")}`
        }
        ui = BigInt(Math.floor(ii))
      } else ui = ii;
      const Ri = ui < 0n ? -ui : ui,
        Wi = ui < 0n ? "-" : "",
        mi = Ri.toString();
      if (mi.length <= Ui) return `${Wi}${mi}`;
      const li = 3 * Math.floor((mi.length - 1) / 3);
      if (li < 3) return `${Wi}${mi}`;
      if (li > 3 * ei.length) {
        const ii = mi[0],
          ui = mi.slice(1, 3).replace(/0+$/, "");
        return `${Wi}${ui?`${ii}.${ui}`:ii}e${mi.length-1}`
      }
      const {
        threshold: Gi,
        suffix: Ii
      } = ei[ei.length - li / 3], vi = Ri / Gi, Si = Number(1000n * (Ri % Gi) / Gi), Pi = Number(vi) + Si / 1e3;
      let Di;
      return Di = Pi >= 100 ? Math.floor(Pi).toString() : Pi >= 10 ? Pi.toFixed(1).replace(/\.0$/, "") : Pi.toFixed(2).replace(/\.?0+$/, ""), `${Wi}${Di}${Ii}`
    }
    const Wi = ei.map((ii => {
      let {
        threshold: ui,
        suffix: Ui
      } = ii;
      return {
        threshold: Number(ui),
        suffix: Ui
      }
    })).filter((ii => {
      let {
        threshold: ui
      } = ii;
      return Number.isFinite(ui)
    }));

    function mi(ii) {
      const ui = Math.abs(ii),
        Ui = ii < 0 ? "-" : "";
      for (const {
          threshold: ei,
          suffix: Ri
        }
        of Wi)
        if (ui >= ei) {
          const ii = ui / ei;
          if (ii >= 1e3) return `${Ui}${ui.toExponential(2).replace("e+","e")}`;
          let Wi;
          return Wi = ii >= 100 ? Math.floor(ii).toString() : ii >= 10 ? ii.toFixed(1).replace(/\.0$/, "") : ii.toFixed(2).replace(/\.?0+$/, ""), `${Ui}${Wi}${Ri}`
        } return `${Ui}${ui}`
    }
  },
  39076: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Ri
    });
    var ei = Ui(914);

    function Ri(ii) {
      return [Math.max(ei.e.maxChunkHorizAddDistance, ii[0]), Math.max(ei.e.maxChunkVertAddDistance, ii[1])]
    }
  },
  9974: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Qi,
      h: () => zi,
      i: () => Zi,
      l: () => Si,
      p: () => Pi
    });
    var ei = Ui(9982),
      Ri = Ui(9997),
      Wi = Ui(9990),
      mi = Ui(159);
    const li = new Set(["Air", "Unloaded", "temp"]),
      Gi = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
      Ii = new Set(ei.g);

    function vi(ii) {
      var ui;
      return !li.has(ii) && !Gi.test(ii) && (null === (ui = (0, mi.e)(Ri.l, ii)) || void 0 === ui ? void 0 : ui.name) === ii
    }

    function Si(ii) {
      return Ii.has(ii)
    }

    function Pi(ii) {
      return vi(ii) || Si(ii)
    }
    const Di = ["SuperGem", "MemberCore"];

    function Zi(ii) {
      return Di.includes(ii)
    }
    let Xi = null;

    function Qi() {
      return null === Xi && (Ri.i.finish(), Xi = Object.keys(Ri.l).filter(vi).sort(((ii, ui) => Number(void 0 === Ri.l[ii].type) - Number(void 0 === Ri.l[ui].type)))), Xi
    }

    function zi(ii) {
      var ui, Ui;
      return ("GrayscaleArmour" === (null === (ui = (0, mi.e)(Ri.l, ii)) || void 0 === ui ? void 0 : ui.type) || Object.hasOwn(Wi.d, ii)) && null !== (Ui = (0, Wi.f)(ii)) && void 0 !== Ui ? Ui : null
    }
  },
  39303: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Si,
      f: () => mi,
      i: () => Ii,
      j: () => Gi
    });
    var ei = Ui(171);
    const Ri = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
      Wi = {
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

    function mi(ii) {
      var ui;
      return null !== (ui = Wi[ii]) && void 0 !== ui ? ui : {
        translationKey: ""
      }
    }
    const li = {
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

    function Gi(ii) {
      return Ri.includes(ii)
    }

    function Ii(ii) {
      var ui;
      return !0 === (null === ii || void 0 === ii || null === (ui = ii.customAttributes) || void 0 === ui ? void 0 : ui.cannotEnchant)
    }

    function vi(ii) {
      const ui = Math.sin(ii / 80),
        Ui = ii => {
          if (ii <= 0) return 0;
          if (ii > 1) return 1;
          let ui = 0;
          const Ui = [1, 7, 21, 35, 35, 21, 7, 1];
          for (let ei = 0; ei < Ui.length; ei++) {
            ui += (ei % 2 === 0 ? 1 : -1) * Ui[ei] * Math.pow(ii, 2 + ei) / (2 + ei)
          }
          return 72 * ui
        },
        ei = .3 - .78 * ui,
        Ri = .5 - .78 * ui,
        Wi = .6 - .7 * ui,
        mi = .8 - .6 * ui;
      let li = Ui(ei),
        Gi = Ui(Ri) - li,
        Ii = Ui(Wi) - Gi - li,
        vi = Ui(mi) - Ii - Gi - li;
      ei < .041 && (Gi /= 1 - li, Ii /= 1 - li, vi /= 1 - li, li = 0), Ri < .041 && (li /= 1 - Gi, Ii /= 1 - Gi, vi /= 1 - Gi, Gi = 0), Wi < .041 && (li /= 1 - Ii, Gi /= 1 - Ii, vi /= 1 - Ii, Ii = 0), mi < .041 && (li /= 1 - vi, Gi /= 1 - vi, Ii /= 1 - vi, vi = 0);
      return {
        commonProb: li,
        uncommonProb: Gi,
        rareProb: Ii,
        epicProb: vi,
        legendaryProb: 1 - (vi + Ii + Gi + li)
      }
    }

    function Si(ii, ui) {
      const {
        min: Ui,
        max: Ri
      } = li[ii][ui], Wi = ei.c.sampleUniformIntDistribution(Ui, Ri, "includeMax");
      return {
        ...vi(Wi),
        level: Wi
      }
    }
  },
  9982: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => ei,
      g: () => Ri
    });
    const ei = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "desktop", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "message-lines", "minus", "minus-square", "mitten", "mobile-screen-button", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "wand-magic-sparkles", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      Ri = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "desktop", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "message-lines", "minus", "mitten", "mobile-screen-button", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wand-magic-sparkles", "wifi", "wrench", "x", "xmark"]
  },
  10132: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Ri,
      h: () => Wi
    });
    var ei = Ui(10042);
    const Ri = "Air",
      Wi = Object.freeze(new ei.f(Ri, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  39455: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => ei
    });
    const ei = 10
  },
  39087: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => ei,
      i: () => Ri,
      l: () => li,
      n: () => Wi,
      q: () => mi
    });
    const ei = 4194304,
      Ri = 16777216,
      Wi = 25,
      mi = 4096,
      li = 8192
  },
  39083: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Wi,
      d: () => Gi,
      e: () => Ri,
      g: () => li,
      k: () => mi,
      m: () => vi,
      n: () => Ii,
      p: () => Si
    });
    var ei = Ui(39087);
    const Ri = "/v1/part",
      Wi = "/v1/finish",
      mi = "/v1/release",
      li = "/v1/relay",
      Gi = ei.e,
      Ii = 6e4,
      vi = 15e3;

    function Si(ii) {
      return Math.ceil(ii / 16384 * 1e3)
    }
  },
  39448: () => {},
  8383: (ii, ui, Ui) => {
    Ui.d(ui, {
      A: () => Pi,
      c: () => li,
      e: () => mi,
      h: () => ei,
      j: () => Xi,
      n: () => Si,
      p: () => Ri,
      s: () => Wi,
      w: () => Ii,
      z: () => vi
    });
    const ei = 5;

    function Ri(ii) {
      return ii === ei
    }

    function Wi(ii) {
      return [...ii.features]
    }
    const mi = 262144,
      li = 256,
      Gi = 256;

    function Ii(ii) {
      if ("object" !== typeof ii || null === ii || Array.isArray(ii)) return "The pack has no files.";
      const ui = [];
      for (const [Ui, ei] of Object.entries(ii)) {
        if ("string" !== typeof ei) return `${Ui} isn't text.`;
        ui.push({
          path: Ui,
          source: ei
        })
      }
      return ui.sort(((ii, ui) => Si(ii.path, ui.path))),
        function(ii) {
          if (0 === ii.length) return "The pack has no .wgsl files.";
          if (ii.length > li) return `The pack has more than ${li} .wgsl files.`;
          const ui = new Set;
          for (const {
              path: Ui
            }
            of ii) {
            const ii = Di(Ui);
            if (null !== ii) return ii;
            if (ui.has(Ui)) return `The pack has two files at ${Ui}.`;
            ui.add(Ui)
          }
          return Pi(ii) > mi ? `The pack's .wgsl files are over ${mi/1024} KB in total.` : null
        }(ui) ?? ui
    }

    function vi(ii) {
      const ui = {};
      for (const Ui of ii) ui[Ui.path] = Ui.source;
      return ui
    }

    function Si(ii, ui) {
      return ii < ui ? -1 : ii > ui ? 1 : 0
    }

    function Pi(ii) {
      const ui = new TextEncoder;
      let Ui = 0;
      for (const {
          source: ei
        }
        of ii) Ui += ui.encode(ei).byteLength;
      return Ui
    }

    function Di(ii) {
      if (!ii.toLowerCase().endsWith(".wgsl")) return `${ii} isn't a .wgsl file.`;
      if (ii.length > Gi) return `A file path is over ${Gi} characters.`;
      if (ii.includes("\\") || /[\u0000-\u001f]/.test(ii)) return `${ii} isn't a valid file path.`;
      return ii.split("/").some((ii => "" === ii || "." === ii || ".." === ii)) ? `${ii} isn't a valid file path.` : null
    }
    const Zi = /^(.*)\[rot\[([1-4])$/;

    function Xi(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const ei = new Map;
      ui.forEach(((ii, ui) => {
        let {
          numAnimStates: Ui,
          animStartIdx: Ri
        } = ii;
        for (let Wi = 1; Wi < Ui; Wi++) ei.set(Ri + Wi - 1, ui)
      }));
      const Ri = Object.entries(ii),
        Wi = new Map;
      for (const [Xi, Qi] of Ri) {
        const ii = Zi.exec(Xi);
        "1" === ii?.[2] && Wi.set(ii[1], Qi + 1)
      }
      const mi = ii => {
          const ui = Zi.exec(ii);
          return ui && Wi.has(ui[1]) ? {
            root: ui[1],
            rotation: Number(ui[2]) - 1
          } : null
        },
        li = new Set(Ri.map((ii => {
          let [ui] = ii;
          return mi(ui)?.root ?? ui
        }))),
        Gi = (ii, Ui) => {
          const ei = ii.replace(/_?0$/, "");
          return (ui[Ui]?.numAnimStates ?? 0) > 1 && !li.has(ei) ? ei : ii
        },
        Ii = new Map;
      for (const [Zi, Xi] of Ri) Ii.set(Xi, Gi(mi(Zi)?.root ?? Zi, Xi));
      const vi = Ri.reduce(((ii, ui) => {
          let [, Ui] = ui;
          return Math.max(ii, Ui + 1)
        }), 0),
        Si = Array.from({
          length: vi
        }, ((ii, ui) => ({
          id: ui + 1,
          rotation: 0
        }))),
        Pi = new Map,
        Di = new Map;
      for (const [Zi, Xi] of Ri) {
        const ii = mi(Zi),
          ui = ei.get(Xi);
        if (void 0 !== ui) {
          const Ui = Ii.get(ui);
          Di.set(Zi, {
            name: Zi,
            texture: Ui,
            kind: "frame"
          }), ii && !Di.has(ii.root) && Di.set(ii.root, {
            name: ii.root,
            texture: Ui,
            kind: "frame"
          });
          continue
        }
        const Ui = Ii.get(Xi),
          Ri = ii?.root ?? Zi;
        if (Ui !== Ri && Di.set(Ri, {
            name: Ri,
            texture: Ui,
            kind: "frame"
          }), ii) {
          const ui = Wi.get(ii.root);
          Si[Xi] = {
            id: ui,
            rotation: ii.rotation
          }, Pi.set(Ui, ui), Di.set(Zi, {
            name: Zi,
            texture: Ui,
            kind: "rotation"
          })
        } else Pi.set(Ui, Xi + 1)
      }
      for (const Zi of Pi.keys()) Di.delete(Zi);
      for (const [Zi, Xi] of Ui) {
        const ii = Pi.get(Xi);
        void 0 === ii || Pi.has(Zi) || (Pi.set(Zi, ii), Di.delete(Zi))
      }
      return {
        named: [...Pi].sort(((ii, ui) => {
          let [Ui] = ii, [ei] = ui;
          return Ui < ei ? -1 : Ui > ei ? 1 : 0
        })).map((ii => {
          let [ui, Ui] = ii;
          return {
            name: ui,
            id: Ui
          }
        })),
        aliases: [...Di.values()],
        layers: Si
      }
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);