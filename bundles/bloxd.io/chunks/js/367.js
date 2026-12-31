export const id = 367;
export const ids = [367];
export const modules = {
  55715: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => Qp,
      i: () => xp,
      l: () => lp,
      o: () => hU,
      q: () => tp,
      u: () => DU,
      v: () => Cp
    });
    var EU = aU(55719),
      cU = aU(55725),
      XU = aU(55736);
    class dU {
      constructor(UU, pU, aU, EU) {
        this.state = UU, this.pos = pU, this.explicit = aU, this.view = EU, this.abortListeners = [], this.abortOnDocChange = !1
      }
      tokenBefore(UU) {
        let pU = (0, XU.hb)(this.state).resolveInner(this.pos, -1);
        for (; pU && UU.indexOf(pU.name) < 0;) pU = pU.parent;
        return pU ? {
          from: pU.from,
          to: this.pos,
          text: this.state.sliceDoc(pU.from, this.pos),
          type: pU.type
        } : null
      }
      matchBefore(UU) {
        let pU = this.state.doc.lineAt(this.pos),
          aU = Math.max(pU.from, this.pos - 250),
          EU = pU.text.slice(aU - pU.from, this.pos - pU.from),
          cU = EU.search(nU(UU, !1));
        return cU < 0 ? null : {
          from: aU + cU,
          to: this.pos,
          text: EU.slice(cU)
        }
      }
      get aborted() {
        return null == this.abortListeners
      }
      addEventListener(UU, pU, aU) {
        "abort" == UU && this.abortListeners && (this.abortListeners.push(pU), aU && aU.onDocChange && (this.abortOnDocChange = !0))
      }
    }

    function HU(UU) {
      let pU = Object.keys(UU).join(""),
        aU = /\w/.test(pU);
      return aU && (pU = pU.replace(/\w/g, "")), `[${aU?"\\w":""}${pU.replace(/[^\w\s]/g,"\\$&")}]`
    }

    function sU(UU) {
      let pU = Object.create(null),
        aU = Object.create(null);
      for (let {
          label: cU
        }
        of UU) {
        pU[cU[0]] = !0;
        for (let UU = 1; UU < cU.length; UU++) aU[cU[UU]] = !0
      }
      let EU = HU(pU) + HU(aU) + "*$";
      return [new RegExp("^" + EU), new RegExp(EU)]
    }

    function hU(UU) {
      let pU = UU.map((UU => "string" == typeof UU ? {
          label: UU
        } : UU)),
        [aU, EU] = pU.every((UU => /^\w+$/.test(UU.label))) ? [/\w*$/, /\w+$/] : sU(pU);
      return UU => {
        let cU = UU.matchBefore(EU);
        return cU || UU.explicit ? {
          from: cU ? cU.from : UU.pos,
          options: pU,
          validFor: aU
        } : null
      }
    }

    function DU(UU, pU) {
      return aU => {
        for (let pU = (0, XU.hb)(aU.state).resolveInner(aU.pos, -1); pU; pU = pU.parent) {
          if (UU.indexOf(pU.name) > -1) return null;
          if (pU.type.isTop) break
        }
        return pU(aU)
      }
    }
    class vU {
      constructor(UU, pU, aU, EU) {
        this.completion = UU, this.source = pU, this.match = aU, this.score = EU
      }
    }

    function AU(UU) {
      return UU.selection.main.from
    }

    function nU(UU, pU) {
      var aU;
      let {
        source: EU
      } = UU, cU = pU && "^" != EU[0], XU = "$" != EU[EU.length - 1];
      return cU || XU ? new RegExp(`${cU?"^":""}(?:${EU})${XU?"$":""}`, null !== (aU = UU.flags) && void 0 !== aU ? aU : UU.ignoreCase ? "i" : "") : UU
    }
    const MU = EU.c.define();

    function KU(UU, pU, aU, cU) {
      let {
        main: XU
      } = UU.selection, dU = aU - XU.from, HU = cU - XU.from;
      return {
        ...UU.changeByRange((sU => {
          if (sU != XU && aU != cU && UU.sliceDoc(sU.from + dU, sU.from + HU) != UU.sliceDoc(aU, cU)) return {
            range: sU
          };
          let hU = UU.toText(pU);
          return {
            changes: {
              from: sU.from + dU,
              to: cU == XU.from ? sU.to : sU.from + HU,
              insert: hU
            },
            range: EU.n.cursor(sU.from + dU + hU.length)
          }
        })),
        scrollIntoView: !0,
        userEvent: "input.complete"
      }
    }
    const VU = new WeakMap;

    function bU(UU) {
      if (!Array.isArray(UU)) return UU;
      let pU = VU.get(UU);
      return pU || VU.set(UU, pU = hU(UU)), pU
    }
    const CU = EU.L.define(),
      rU = EU.L.define();
    class TU {
      constructor(UU) {
        this.pattern = UU, this.chars = [], this.folded = [], this.any = [], this.precise = [], this.byWord = [], this.score = 0, this.matched = [];
        for (let pU = 0; pU < UU.length;) {
          let aU = (0, EU.Y)(UU, pU),
            cU = (0, EU.ab)(aU);
          this.chars.push(aU);
          let XU = UU.slice(pU, pU + cU),
            dU = XU.toUpperCase();
          this.folded.push((0, EU.Y)(dU == XU ? XU.toLowerCase() : dU, 0)), pU += cU
        }
        this.astral = UU.length != this.chars.length
      }
      ret(UU, pU) {
        return this.score = UU, this.matched = pU, this
      }
      match(UU) {
        if (0 == this.pattern.length) return this.ret(-100, []);
        if (UU.length < this.pattern.length) return null;
        let {
          chars: pU,
          folded: aU,
          any: cU,
          precise: XU,
          byWord: dU
        } = this;
        if (1 == pU.length) {
          let cU = (0, EU.Y)(UU, 0),
            XU = (0, EU.ab)(cU),
            dU = XU == UU.length ? 0 : -100;
          if (cU == pU[0]);
          else {
            if (cU != aU[0]) return null;
            dU += -200
          }
          return this.ret(dU, [0, XU])
        }
        let HU = UU.indexOf(this.pattern);
        if (0 == HU) return this.ret(UU.length == this.pattern.length ? 0 : -100, [0, this.pattern.length]);
        let sU = pU.length,
          hU = 0;
        if (HU < 0) {
          for (let XU = 0, dU = Math.min(UU.length, 200); XU < dU && hU < sU;) {
            let dU = (0, EU.Y)(UU, XU);
            dU != pU[hU] && dU != aU[hU] || (cU[hU++] = XU), XU += (0, EU.ab)(dU)
          }
          if (hU < sU) return null
        }
        let DU = 0,
          vU = 0,
          AU = !1,
          nU = 0,
          MU = -1,
          KU = -1,
          VU = /[a-z]/.test(UU),
          bU = !0;
        for (let CU = 0, rU = Math.min(UU.length, 200), TU = 0; CU < rU && vU < sU;) {
          let cU = (0, EU.Y)(UU, CU);
          HU < 0 && (DU < sU && cU == pU[DU] && (XU[DU++] = CU), nU < sU && (cU == pU[nU] || cU == aU[nU] ? (0 == nU && (MU = CU), KU = CU + 1, nU++) : nU = 0));
          let hU, rU = cU < 255 ? cU >= 48 && cU <= 57 || cU >= 97 && cU <= 122 ? 2 : cU >= 65 && cU <= 90 ? 1 : 0 : (hU = (0, EU.mb)(cU)) != hU.toLowerCase() ? 1 : hU != hU.toUpperCase() ? 2 : 0;
          (!CU || 1 == rU && VU || 0 == TU && 0 != rU) && (pU[vU] == cU || aU[vU] == cU && (AU = !0) ? dU[vU++] = CU : dU.length && (bU = !1)), TU = rU, CU += (0, EU.ab)(cU)
        }
        return vU == sU && 0 == dU[0] && bU ? this.result((AU ? -200 : 0) - 100, dU, UU) : nU == sU && 0 == MU ? this.ret(-200 - UU.length + (KU == UU.length ? 0 : -100), [0, KU]) : HU > -1 ? this.ret(-700 - UU.length, [HU, HU + this.pattern.length]) : nU == sU ? this.ret(-900 - UU.length, [MU, KU]) : vU == sU ? this.result((AU ? -200 : 0) - 100 - 700 + (bU ? 0 : -1100), dU, UU) : 2 == pU.length ? null : this.result((cU[0] ? -700 : 0) - 200 - 1100, cU, UU)
      }
      result(UU, pU, aU) {
        let cU = [],
          XU = 0;
        for (let dU of pU) {
          let UU = dU + (this.astral ? (0, EU.ab)((0, EU.Y)(aU, dU)) : 1);
          XU && cU[XU - 1] == dU ? cU[XU - 1] = UU : (cU[XU++] = dU, cU[XU++] = UU)
        }
        return this.ret(UU - aU.length, cU)
      }
    }
    class fU {
      constructor(UU) {
        this.pattern = UU, this.matched = [], this.score = 0, this.folded = UU.toLowerCase()
      }
      match(UU) {
        if (UU.length < this.pattern.length) return null;
        let pU = UU.slice(0, this.pattern.length),
          aU = pU == this.pattern ? 0 : pU.toLowerCase() == this.folded ? -200 : null;
        return null == aU ? null : (this.matched = [0, pU.length], this.score = aU + (UU.length == this.pattern.length ? 0 : -100), this)
      }
    }
    const WU = EU.s.define({
      combine: UU => (0, EU.db)(UU, {
        activateOnTyping: !0,
        activateOnCompletion: () => !1,
        activateOnTypingDelay: 100,
        selectOnOpen: !0,
        override: null,
        closeOnBlur: !0,
        maxRenderedOptions: 100,
        defaultKeymap: !0,
        tooltipClass: () => "",
        optionClass: () => "",
        aboveCursor: !1,
        icons: !0,
        addToOptions: [],
        positionInfo: lU,
        filterStrict: !1,
        compareCompletions: (UU, pU) => (UU.sortText || UU.label).localeCompare(pU.sortText || pU.label),
        interactionDelay: 75,
        updateSyncTime: 100
      }, {
        defaultKeymap: (UU, pU) => UU && pU,
        closeOnBlur: (UU, pU) => UU && pU,
        icons: (UU, pU) => UU && pU,
        tooltipClass: (UU, pU) => aU => qU(UU(aU), pU(aU)),
        optionClass: (UU, pU) => aU => qU(UU(aU), pU(aU)),
        addToOptions: (UU, pU) => UU.concat(pU),
        filterStrict: (UU, pU) => UU || pU
      })
    });

    function qU(UU, pU) {
      return UU ? pU ? UU + " " + pU : UU : pU
    }

    function lU(UU, pU, aU, EU, XU, dU) {
      let HU, sU, hU = UU.textDirection == cU.f.RTL,
        DU = hU,
        vU = !1,
        AU = "top",
        nU = pU.left - XU.left,
        MU = XU.right - pU.right,
        KU = EU.right - EU.left,
        VU = EU.bottom - EU.top;
      if (DU && nU < Math.min(KU, MU) ? DU = !1 : !DU && MU < Math.min(KU, nU) && (DU = !0), KU <= (DU ? nU : MU)) HU = Math.max(XU.top, Math.min(aU.top, XU.bottom - VU)) - pU.top, sU = Math.min(400, DU ? nU : MU);
      else {
        vU = !0, sU = Math.min(400, (hU ? pU.right : XU.right - pU.left) - 30);
        let UU = XU.bottom - pU.bottom;
        UU >= VU || UU > pU.top ? HU = aU.bottom - pU.top : (AU = "bottom", HU = pU.bottom - aU.top)
      }
      return {
        style: `${AU}: ${HU/((pU.bottom-pU.top)/dU.offsetHeight)}px; max-width: ${sU/((pU.right-pU.left)/dU.offsetWidth)}px`,
        class: "cm-completionInfo-" + (vU ? hU ? "left-narrow" : "right-narrow" : DU ? "left" : "right")
      }
    }
    const RU = EU.L.define();

    function FU(UU) {
      let pU = UU.addToOptions.slice();
      return UU.icons && pU.push({
        render(UU) {
          let pU = document.createElement("div");
          return pU.classList.add("cm-completionIcon"), UU.type && pU.classList.add(...UU.type.split(/\s+/g).map((UU => "cm-completionIcon-" + UU))), pU.setAttribute("aria-hidden", "true"), pU
        },
        position: 20
      }), pU.push({
        render(UU, pU, aU, EU) {
          let cU = document.createElement("span");
          cU.className = "cm-completionLabel";
          let XU = UU.displayLabel || UU.label,
            dU = 0;
          for (let HU = 0; HU < EU.length;) {
            let UU = EU[HU++],
              pU = EU[HU++];
            UU > dU && cU.appendChild(document.createTextNode(XU.slice(dU, UU)));
            let aU = cU.appendChild(document.createElement("span"));
            aU.appendChild(document.createTextNode(XU.slice(UU, pU))), aU.className = "cm-completionMatchedText", dU = pU
          }
          return dU < XU.length && cU.appendChild(document.createTextNode(XU.slice(dU))), cU
        },
        position: 50
      }, {
        render(UU) {
          if (!UU.detail) return null;
          let pU = document.createElement("span");
          return pU.className = "cm-completionDetail", pU.textContent = UU.detail, pU
        },
        position: 80
      }), pU.sort(((UU, pU) => UU.position - pU.position)).map((UU => UU.render))
    }

    function PU(UU, pU, aU) {
      if (UU <= aU) return {
        from: 0,
        to: UU
      };
      if (pU < 0 && (pU = 0), pU <= UU >> 1) {
        let UU = Math.floor(pU / aU);
        return {
          from: UU * aU,
          to: (UU + 1) * aU
        }
      }
      let EU = Math.floor((UU - pU) / aU);
      return {
        from: UU - (EU + 1) * aU,
        to: UU - EU * aU
      }
    }
    class IU {
      constructor(UU, pU, aU) {
        this.view = UU, this.stateField = pU, this.applyCompletion = aU, this.info = null, this.infoDestroy = null, this.placeInfoReq = {
          read: () => this.measureInfo(),
          write: UU => this.placeInfo(UU),
          key: this
        }, this.space = null, this.currentClass = "";
        let EU = UU.state.field(pU),
          {
            options: cU,
            selected: XU
          } = EU.open,
          dU = UU.state.facet(WU);
        this.optionContent = FU(dU), this.optionClass = dU.optionClass, this.tooltipClass = dU.tooltipClass, this.range = PU(cU.length, XU, dU.maxRenderedOptions), this.dom = document.createElement("div"), this.dom.className = "cm-tooltip-autocomplete", this.updateTooltipClass(UU.state), this.dom.addEventListener("mousedown", (aU => {
          let {
            options: EU
          } = UU.state.field(pU).open;
          for (let pU, cU = aU.target; cU && cU != this.dom; cU = cU.parentNode)
            if ("LI" == cU.nodeName && (pU = /-(\d+)$/.exec(cU.id)) && +pU[1] < EU.length) return this.applyCompletion(UU, EU[+pU[1]]), void aU.preventDefault();
          if (aU.target == this.list) {
            let pU = this.list.classList.contains("cm-completionListIncompleteTop") && aU.clientY < this.list.firstChild.getBoundingClientRect().top ? this.range.from - 1 : this.list.classList.contains("cm-completionListIncompleteBottom") && aU.clientY > this.list.lastChild.getBoundingClientRect().bottom ? this.range.to : null;
            null != pU && (UU.dispatch({
              effects: RU.of(pU)
            }), aU.preventDefault())
          }
        })), this.dom.addEventListener("focusout", (pU => {
          let aU = UU.state.field(this.stateField, !1);
          aU && aU.tooltip && UU.state.facet(WU).closeOnBlur && pU.relatedTarget != UU.contentDOM && UU.dispatch({
            effects: rU.of(null)
          })
        })), this.showOptions(cU, EU.id)
      }
      mount() {
        this.updateSel()
      }
      showOptions(UU, pU) {
        this.list && this.list.remove(), this.list = this.dom.appendChild(this.createListBox(UU, pU, this.range)), this.list.addEventListener("scroll", (() => {
          this.info && this.view.requestMeasure(this.placeInfoReq)
        }))
      }
      update(UU) {
        var pU;
        let aU = UU.state.field(this.stateField),
          EU = UU.startState.field(this.stateField);
        if (this.updateTooltipClass(UU.state), aU != EU) {
          let {
            options: cU,
            selected: XU,
            disabled: dU
          } = aU.open;
          EU.open && EU.open.options == cU || (this.range = PU(cU.length, XU, UU.state.facet(WU).maxRenderedOptions), this.showOptions(cU, aU.id)), this.updateSel(), dU != (null === (pU = EU.open) || void 0 === pU ? void 0 : pU.disabled) && this.dom.classList.toggle("cm-tooltip-autocomplete-disabled", !!dU)
        }
      }
      updateTooltipClass(UU) {
        let pU = this.tooltipClass(UU);
        if (pU != this.currentClass) {
          for (let UU of this.currentClass.split(" ")) UU && this.dom.classList.remove(UU);
          for (let UU of pU.split(" ")) UU && this.dom.classList.add(UU);
          this.currentClass = pU
        }
      }
      positioned(UU) {
        this.space = UU, this.info && this.view.requestMeasure(this.placeInfoReq)
      }
      updateSel() {
        let UU = this.view.state.field(this.stateField),
          pU = UU.open;
        (pU.selected > -1 && pU.selected < this.range.from || pU.selected >= this.range.to) && (this.range = PU(pU.options.length, pU.selected, this.view.state.facet(WU).maxRenderedOptions), this.showOptions(pU.options, UU.id));
        let aU = this.updateSelectedOption(pU.selected);
        if (aU) {
          this.destroyInfo();
          let {
            completion: EU
          } = pU.options[pU.selected], {
            info: XU
          } = EU;
          if (!XU) return;
          let dU = "string" === typeof XU ? document.createTextNode(XU) : XU(EU);
          if (!dU) return;
          "then" in dU ? dU.then((pU => {
            pU && this.view.state.field(this.stateField, !1) == UU && this.addInfoPane(pU, EU)
          })).catch((UU => (0, cU.db)(this.view.state, UU, "completion info"))) : (this.addInfoPane(dU, EU), aU.setAttribute("aria-describedby", this.info.id))
        }
      }
      addInfoPane(UU, pU) {
        this.destroyInfo();
        let aU = this.info = document.createElement("div");
        if (aU.className = "cm-tooltip cm-completionInfo", aU.id = "cm-completionInfo-" + Math.floor(65535 * Math.random()).toString(16), null != UU.nodeType) aU.appendChild(UU), this.infoDestroy = null;
        else {
          let {
            dom: pU,
            destroy: EU
          } = UU;
          aU.appendChild(pU), this.infoDestroy = EU || null
        }
        this.dom.appendChild(aU), this.view.requestMeasure(this.placeInfoReq)
      }
      updateSelectedOption(UU) {
        let pU = null;
        for (let aU = this.list.firstChild, EU = this.range.from; aU; aU = aU.nextSibling, EU++) "LI" == aU.nodeName && aU.id ? EU == UU ? aU.hasAttribute("aria-selected") || (aU.setAttribute("aria-selected", "true"), pU = aU) : aU.hasAttribute("aria-selected") && (aU.removeAttribute("aria-selected"), aU.removeAttribute("aria-describedby")) : EU--;
        return pU && xU(this.list, pU), pU
      }
      measureInfo() {
        let UU = this.dom.querySelector("[aria-selected]");
        if (!UU || !this.info) return null;
        let pU = this.dom.getBoundingClientRect(),
          aU = this.info.getBoundingClientRect(),
          EU = UU.getBoundingClientRect(),
          cU = this.space;
        if (!cU) {
          let UU = this.dom.ownerDocument.documentElement;
          cU = {
            left: 0,
            top: 0,
            right: UU.clientWidth,
            bottom: UU.clientHeight
          }
        }
        return EU.top > Math.min(cU.bottom, pU.bottom) - 10 || EU.bottom < Math.max(cU.top, pU.top) + 10 ? null : this.view.state.facet(WU).positionInfo(this.view, pU, EU, aU, cU, this.dom)
      }
      placeInfo(UU) {
        this.info && (UU ? (UU.style && (this.info.style.cssText = UU.style), this.info.className = "cm-tooltip cm-completionInfo " + (UU.class || "")) : this.info.style.cssText = "top: -1e6px")
      }
      createListBox(UU, pU, aU) {
        const EU = document.createElement("ul");
        EU.id = pU, EU.setAttribute("role", "listbox"), EU.setAttribute("aria-expanded", "true"), EU.setAttribute("aria-label", this.view.state.phrase("Completions")), EU.addEventListener("mousedown", (UU => {
          UU.target == EU && UU.preventDefault()
        }));
        let cU = null;
        for (let XU = aU.from; XU < aU.to; XU++) {
          let {
            completion: dU,
            match: HU
          } = UU[XU], {
            section: sU
          } = dU;
          if (sU) {
            let UU = "string" == typeof sU ? sU : sU.name;
            if (UU != cU && (XU > aU.from || 0 == aU.from))
              if (cU = UU, "string" != typeof sU && sU.header) EU.appendChild(sU.header(sU));
              else {
                EU.appendChild(document.createElement("completion-section")).textContent = UU
              }
          }
          const hU = EU.appendChild(document.createElement("li"));
          hU.id = pU + "-" + XU, hU.setAttribute("role", "option");
          let DU = this.optionClass(dU);
          DU && (hU.className = DU);
          for (let UU of this.optionContent) {
            let pU = UU(dU, this.view.state, this.view, HU);
            pU && hU.appendChild(pU)
          }
        }
        return aU.from && EU.classList.add("cm-completionListIncompleteTop"), aU.to < UU.length && EU.classList.add("cm-completionListIncompleteBottom"), EU
      }
      destroyInfo() {
        this.info && (this.infoDestroy && this.infoDestroy(), this.info.remove(), this.info = null)
      }
      destroy() {
        this.destroyInfo()
      }
    }

    function ZU(UU, pU) {
      return aU => new IU(aU, UU, pU)
    }

    function xU(UU, pU) {
      let aU = UU.getBoundingClientRect(),
        EU = pU.getBoundingClientRect(),
        cU = aU.height / UU.offsetHeight;
      EU.top < aU.top ? UU.scrollTop -= (aU.top - EU.top) / cU : EU.bottom > aU.bottom && (UU.scrollTop += (EU.bottom - aU.bottom) / cU)
    }

    function zU(UU) {
      return 100 * (UU.boost || 0) + (UU.apply ? 10 : 0) + (UU.info ? 5 : 0) + (UU.type ? 1 : 0)
    }

    function BU(UU, pU) {
      let aU = [],
        EU = null,
        cU = null,
        XU = UU => {
          aU.push(UU);
          let {
            section: pU
          } = UU.completion;
          if (pU) {
            EU || (EU = []);
            let UU = "string" == typeof pU ? pU : pU.name;
            EU.some((pU => pU.name == UU)) || EU.push("string" == typeof pU ? {
              name: UU
            } : pU)
          }
        },
        dU = pU.facet(WU);
      for (let DU of UU)
        if (DU.hasResult()) {
          let UU = DU.result.getMatch;
          if (!1 === DU.result.filter)
            for (let pU of DU.result.options) XU(new vU(pU, DU.source, UU ? UU(pU) : [], 1e9 - aU.length));
          else {
            let aU, EU = pU.sliceDoc(DU.from, DU.to),
              HU = dU.filterStrict ? new fU(EU) : new TU(EU);
            for (let pU of DU.result.options)
              if (aU = HU.match(pU.label)) {
                let EU = pU.displayLabel ? UU ? UU(pU, aU.matched) : [] : aU.matched,
                  dU = aU.score + (pU.boost || 0);
                if (XU(new vU(pU, DU.source, EU, dU)), "object" == typeof pU.section && "dynamic" === pU.section.rank) {
                  let {
                    name: UU
                  } = pU.section;
                  cU || (cU = Object.create(null)), cU[UU] = Math.max(dU, cU[UU] || -1e9)
                }
              }
          }
        } if (EU) {
        let UU = Object.create(null),
          pU = 0,
          XU = (UU, pU) => ("dynamic" === UU.rank && "dynamic" === pU.rank ? cU[pU.name] - cU[UU.name] : 0) || ("number" == typeof UU.rank ? UU.rank : 1e9) - ("number" == typeof pU.rank ? pU.rank : 1e9) || (UU.name < pU.name ? -1 : 1);
        for (let aU of EU.sort(XU)) pU -= 1e5, UU[aU.name] = pU;
        for (let EU of aU) {
          let {
            section: pU
          } = EU.completion;
          pU && (EU.score += UU["string" == typeof pU ? pU : pU.name])
        }
      }
      let HU = [],
        sU = null,
        hU = dU.compareCompletions;
      for (let DU of aU.sort(((UU, pU) => pU.score - UU.score || hU(UU.completion, pU.completion)))) {
        let UU = DU.completion;
        !sU || sU.label != UU.label || sU.detail != UU.detail || null != sU.type && null != UU.type && sU.type != UU.type || sU.apply != UU.apply || sU.boost != UU.boost ? HU.push(DU) : zU(DU.completion) > zU(sU) && (HU[HU.length - 1] = DU), sU = DU.completion
      }
      return HU
    }
    class uU {
      constructor(UU, pU, aU, EU, cU, XU) {
        this.options = UU, this.attrs = pU, this.tooltip = aU, this.timestamp = EU, this.selected = cU, this.disabled = XU
      }
      setSelected(UU, pU) {
        return UU == this.selected || UU >= this.options.length ? this : new uU(this.options, SU(pU, UU), this.tooltip, this.timestamp, UU, this.disabled)
      }
      static build(UU, pU, aU, EU, cU, XU) {
        if (EU && !XU && UU.some((UU => UU.isPending))) return EU.setDisabled();
        let dU = BU(UU, pU);
        if (!dU.length) return EU && UU.some((UU => UU.isPending)) ? EU.setDisabled() : null;
        let HU = pU.facet(WU).selectOnOpen ? 0 : -1;
        if (EU && EU.selected != HU && -1 != EU.selected) {
          let UU = EU.options[EU.selected].completion;
          for (let pU = 0; pU < dU.length; pU++)
            if (dU[pU].completion == UU) {
              HU = pU;
              break
            }
        }
        return new uU(dU, SU(aU, HU), {
          pos: UU.reduce(((UU, pU) => pU.hasResult() ? Math.min(UU, pU.from) : UU), 1e8),
          create: oU,
          above: cU.aboveCursor
        }, EU ? EU.timestamp : Date.now(), HU, !1)
      }
      map(UU) {
        return new uU(this.options, this.attrs, {
          ...this.tooltip,
          pos: UU.mapPos(this.tooltip.pos)
        }, this.timestamp, this.selected, this.disabled)
      }
      setDisabled() {
        return new uU(this.options, this.attrs, this.tooltip, this.timestamp, this.selected, !0)
      }
    }
    class YU {
      constructor(UU, pU, aU) {
        this.active = UU, this.id = pU, this.open = aU
      }
      static start() {
        return new YU(iU, "cm-ac-" + Math.floor(2e6 * Math.random()).toString(36), null)
      }
      update(UU) {
        let {
          state: pU
        } = UU, aU = pU.facet(WU), EU = (aU.override || pU.languageDataAt("autocomplete", AU(pU)).map(bU)).map((pU => (this.active.find((UU => UU.source == pU)) || new eU(pU, this.active.some((UU => 0 != UU.state)) ? 1 : 0)).update(UU, aU)));
        EU.length == this.active.length && EU.every(((UU, pU) => UU == this.active[pU])) && (EU = this.active);
        let cU = this.open,
          XU = UU.effects.some((UU => UU.is(JU)));
        cU && UU.docChanged && (cU = cU.map(UU.changes)), UU.selection || EU.some((pU => pU.hasResult() && UU.changes.touchesRange(pU.from, pU.to))) || !NU(EU, this.active) || XU ? cU = uU.build(EU, pU, this.id, cU, aU, XU) : cU && cU.disabled && !EU.some((UU => UU.isPending)) && (cU = null), !cU && EU.every((UU => !UU.isPending)) && EU.some((UU => UU.hasResult())) && (EU = EU.map((UU => UU.hasResult() ? new eU(UU.source, 0) : UU)));
        for (let dU of UU.effects) dU.is(RU) && (cU = cU && cU.setSelected(dU.value, this.id));
        return EU == this.active && cU == this.open ? this : new YU(EU, this.id, cU)
      }
      get tooltip() {
        return this.open ? this.open.tooltip : null
      }
      get attrs() {
        return this.open ? this.open.attrs : this.active.length ? LU : GU
      }
    }

    function NU(UU, pU) {
      if (UU == pU) return !0;
      for (let aU = 0, EU = 0;;) {
        for (; aU < UU.length && !UU[aU].hasResult();) aU++;
        for (; EU < pU.length && !pU[EU].hasResult();) EU++;
        let cU = aU == UU.length,
          XU = EU == pU.length;
        if (cU || XU) return cU == XU;
        if (UU[aU++].result != pU[EU++].result) return !1
      }
    }
    const LU = {
        "aria-autocomplete": "list"
      },
      GU = {};

    function SU(UU, pU) {
      let aU = {
        "aria-autocomplete": "list",
        "aria-haspopup": "listbox",
        "aria-controls": UU
      };
      return pU > -1 && (aU["aria-activedescendant"] = UU + "-" + pU), aU
    }
    const iU = [];

    function jU(UU, pU) {
      if (UU.isUserEvent("input.complete")) {
        let aU = UU.annotation(MU);
        if (aU && pU.activateOnCompletion(aU)) return 12
      }
      let aU = UU.isUserEvent("input.type");
      return aU && pU.activateOnTyping ? 5 : aU ? 1 : UU.isUserEvent("delete.backward") ? 2 : UU.selection ? 8 : UU.docChanged ? 16 : 0
    }
    class eU {
      constructor(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.source = UU, this.state = pU, this.explicit = aU
      }
      hasResult() {
        return !1
      }
      get isPending() {
        return 1 == this.state
      }
      update(UU, pU) {
        let aU = jU(UU, pU),
          EU = this;
        (8 & aU || 16 & aU && this.touches(UU)) && (EU = new eU(EU.source, 0)), 4 & aU && 0 == EU.state && (EU = new eU(this.source, 1)), EU = EU.updateFor(UU, aU);
        for (let cU of UU.effects)
          if (cU.is(CU)) EU = new eU(EU.source, 1, cU.value);
          else if (cU.is(rU)) EU = new eU(EU.source, 0);
        else if (cU.is(JU))
          for (let UU of cU.value) UU.source == EU.source && (EU = UU);
        return EU
      }
      updateFor(UU, pU) {
        return this.map(UU.changes)
      }
      map(UU) {
        return this
      }
      touches(UU) {
        return UU.changes.touchesRange(AU(UU.state))
      }
    }
    class QU extends eU {
      constructor(UU, pU, aU, EU, cU, XU) {
        super(UU, 3, pU), this.limit = aU, this.result = EU, this.from = cU, this.to = XU
      }
      hasResult() {
        return !0
      }
      updateFor(UU, pU) {
        var aU;
        if (!(3 & pU)) return this.map(UU.changes);
        let EU = this.result;
        EU.map && !UU.changes.empty && (EU = EU.map(EU, UU.changes));
        let cU = UU.changes.mapPos(this.from),
          XU = UU.changes.mapPos(this.to, 1),
          HU = AU(UU.state);
        if (HU > XU || !EU || 2 & pU && (AU(UU.startState) == this.from || HU < this.limit)) return new eU(this.source, 4 & pU ? 1 : 0);
        let sU = UU.changes.mapPos(this.limit);
        return tU(EU.validFor, UU.state, cU, XU) ? new QU(this.source, this.explicit, sU, EU, cU, XU) : EU.update && (EU = EU.update(EU, cU, XU, new dU(UU.state, HU, !1))) ? new QU(this.source, this.explicit, sU, EU, EU.from, null !== (aU = EU.to) && void 0 !== aU ? aU : AU(UU.state)) : new eU(this.source, 1, this.explicit)
      }
      map(UU) {
        if (UU.empty) return this;
        return (this.result.map ? this.result.map(this.result, UU) : this.result) ? new QU(this.source, this.explicit, UU.mapPos(this.limit), this.result, UU.mapPos(this.from), UU.mapPos(this.to, 1)) : new eU(this.source, 0)
      }
      touches(UU) {
        return UU.changes.touchesRange(this.from, this.to)
      }
    }

    function tU(UU, pU, aU, EU) {
      if (!UU) return !1;
      let cU = pU.sliceDoc(aU, EU);
      return "function" == typeof UU ? UU(cU, aU, EU, pU) : nU(UU, !0).test(cU)
    }
    const JU = EU.L.define({
        map: (UU, pU) => UU.map((UU => UU.map(pU)))
      }),
      yU = EU.P.define({
        create: () => YU.start(),
        update: (UU, pU) => UU.update(pU),
        provide: UU => [cU.tb.from(UU, (UU => UU.tooltip)), cU.i.contentAttributes.from(UU, (UU => UU.attrs))]
      });

    function kU(UU, pU) {
      const aU = pU.completion.apply || pU.completion.label;
      let EU = UU.state.field(yU).active.find((UU => UU.source == pU.source));
      return EU instanceof QU && ("string" == typeof aU ? UU.dispatch({
        ...KU(UU.state, aU, EU.from, EU.to),
        annotations: MU.of(pU.completion)
      }) : aU(UU, pU.completion, EU.from, EU.to), !0)
    }
    const oU = ZU(yU, kU);

    function gU(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "option";
      return aU => {
        let EU = aU.state.field(yU, !1);
        if (!EU || !EU.open || EU.open.disabled || Date.now() - EU.open.timestamp < aU.state.facet(WU).interactionDelay) return !1;
        let XU, dU = 1;
        "page" == pU && (XU = (0, cU.F)(aU, EU.open.tooltip)) && (dU = Math.max(2, Math.floor(XU.dom.offsetHeight / XU.dom.querySelector("li").offsetHeight) - 1));
        let {
          length: HU
        } = EU.open.options, sU = EU.open.selected > -1 ? EU.open.selected + dU * (UU ? 1 : -1) : UU ? 0 : HU - 1;
        return sU < 0 ? sU = "page" == pU ? 0 : HU - 1 : sU >= HU && (sU = "page" == pU ? HU - 1 : 0), aU.dispatch({
          effects: RU.of(sU)
        }), !0
      }
    }
    const mU = UU => !!UU.state.field(yU, !1) && (UU.dispatch({
      effects: CU.of(!0)
    }), !0);
    class wU {
      constructor(UU, pU) {
        this.active = UU, this.context = pU, this.time = Date.now(), this.updates = [], this.done = void 0
      }
    }
    const OU = cU.o.fromClass(class {
        constructor(UU) {
          this.view = UU, this.debounceUpdate = -1, this.running = [], this.debounceAccept = -1, this.pendingStart = !1, this.composing = 0;
          for (let pU of UU.state.field(yU).active) pU.isPending && this.startQuery(pU)
        }
        update(UU) {
          let pU = UU.state.field(yU),
            aU = UU.state.facet(WU);
          if (!UU.selectionSet && !UU.docChanged && UU.startState.field(yU) == pU) return;
          let EU = UU.transactions.some((UU => {
            let pU = jU(UU, aU);
            return 8 & pU || (UU.selection || UU.docChanged) && !(3 & pU)
          }));
          for (let HU = 0; HU < this.running.length; HU++) {
            let pU = this.running[HU];
            if (EU || pU.context.abortOnDocChange && UU.docChanged || pU.updates.length + UU.transactions.length > 50 && Date.now() - pU.time > 1e3) {
              for (let UU of pU.context.abortListeners) try {
                UU()
              } catch (dU) {
                (0, cU.db)(this.view.state, dU)
              }
              pU.context.abortListeners = null, this.running.splice(HU--, 1)
            } else pU.updates.push(...UU.transactions)
          }
          this.debounceUpdate > -1 && clearTimeout(this.debounceUpdate), UU.transactions.some((UU => UU.effects.some((UU => UU.is(CU))))) && (this.pendingStart = !0);
          let XU = this.pendingStart ? 50 : aU.activateOnTypingDelay;
          if (this.debounceUpdate = pU.active.some((UU => UU.isPending && !this.running.some((pU => pU.active.source == UU.source)))) ? setTimeout((() => this.startUpdate()), XU) : -1, 0 != this.composing)
            for (let cU of UU.transactions) cU.isUserEvent("input.type") ? this.composing = 2 : 2 == this.composing && cU.selection && (this.composing = 3)
        }
        startUpdate() {
          this.debounceUpdate = -1, this.pendingStart = !1;
          let {
            state: UU
          } = this.view, pU = UU.field(yU);
          for (let aU of pU.active) aU.isPending && !this.running.some((UU => UU.active.source == aU.source)) && this.startQuery(aU);
          this.running.length && pU.open && pU.open.disabled && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(WU).updateSyncTime))
        }
        startQuery(UU) {
          let {
            state: pU
          } = this.view, aU = AU(pU), EU = new dU(pU, aU, UU.explicit, this.view), XU = new wU(UU, EU);
          this.running.push(XU), Promise.resolve(UU.source(EU)).then((UU => {
            XU.context.aborted || (XU.done = UU || null, this.scheduleAccept())
          }), (UU => {
            this.view.dispatch({
              effects: rU.of(null)
            }), (0, cU.db)(this.view.state, UU)
          }))
        }
        scheduleAccept() {
          this.running.every((UU => void 0 !== UU.done)) ? this.accept() : this.debounceAccept < 0 && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(WU).updateSyncTime))
        }
        accept() {
          var UU;
          this.debounceAccept > -1 && clearTimeout(this.debounceAccept), this.debounceAccept = -1;
          let pU = [],
            aU = this.view.state.facet(WU),
            EU = this.view.state.field(yU);
          for (let cU = 0; cU < this.running.length; cU++) {
            let XU = this.running[cU];
            if (void 0 === XU.done) continue;
            if (this.running.splice(cU--, 1), XU.done) {
              let EU = AU(XU.updates.length ? XU.updates[0].startState : this.view.state),
                cU = Math.min(EU, XU.done.from + (XU.active.explicit ? 0 : 1)),
                dU = new QU(XU.active.source, XU.active.explicit, cU, XU.done, XU.done.from, null !== (UU = XU.done.to) && void 0 !== UU ? UU : EU);
              for (let UU of XU.updates) dU = dU.update(UU, aU);
              if (dU.hasResult()) {
                pU.push(dU);
                continue
              }
            }
            let dU = EU.active.find((UU => UU.source == XU.active.source));
            if (dU && dU.isPending)
              if (null == XU.done) {
                let UU = new eU(XU.active.source, 0);
                for (let pU of XU.updates) UU = UU.update(pU, aU);
                UU.isPending || pU.push(UU)
              } else this.startQuery(dU)
          }(pU.length || EU.open && EU.open.disabled) && this.view.dispatch({
            effects: JU.of(pU)
          })
        }
      }, {
        eventHandlers: {
          blur(UU) {
            let pU = this.view.state.field(yU, !1);
            if (pU && pU.tooltip && this.view.state.facet(WU).closeOnBlur) {
              let aU = pU.open && (0, cU.F)(this.view, pU.open.tooltip);
              aU && aU.dom.contains(UU.relatedTarget) || setTimeout((() => this.view.dispatch({
                effects: rU.of(null)
              })), 10)
            }
          },
          compositionstart() {
            this.composing = 1
          },
          compositionend() {
            3 == this.composing && setTimeout((() => this.view.dispatch({
              effects: CU.of(!1)
            })), 20), this.composing = 0
          }
        }
      }),
      Up = "object" == typeof navigator && /Win/.test(navigator.platform),
      pp = EU.A.highest(cU.i.domEventHandlers({
        keydown(UU, pU) {
          let aU = pU.state.field(yU, !1);
          if (!aU || !aU.open || aU.open.disabled || aU.open.selected < 0 || UU.key.length > 1 || UU.ctrlKey && (!Up || !UU.altKey) || UU.metaKey) return !1;
          let EU = aU.open.options[aU.open.selected],
            cU = aU.active.find((UU => UU.source == EU.source)),
            XU = EU.completion.commitCharacters || cU.result.commitCharacters;
          return XU && XU.indexOf(UU.key) > -1 && kU(pU, EU), !1
        }
      })),
      ap = cU.i.baseTheme({
        ".cm-tooltip.cm-tooltip-autocomplete": {
          "& > ul": {
            fontFamily: "monospace",
            whiteSpace: "nowrap",
            overflow: "hidden auto",
            maxWidth_fallback: "700px",
            maxWidth: "min(700px, 95vw)",
            minWidth: "250px",
            maxHeight: "10em",
            height: "100%",
            listStyle: "none",
            margin: 0,
            padding: 0,
            "& > li, & > completion-section": {
              padding: "1px 3px",
              lineHeight: 1.2
            },
            "& > li": {
              overflowX: "hidden",
              textOverflow: "ellipsis",
              cursor: "pointer"
            },
            "& > completion-section": {
              display: "list-item",
              borderBottom: "1px solid silver",
              paddingLeft: "0.5em",
              opacity: .7
            }
          }
        },
        "&light .cm-tooltip-autocomplete ul li[aria-selected]": {
          background: "#17c",
          color: "white"
        },
        "&light .cm-tooltip-autocomplete-disabled ul li[aria-selected]": {
          background: "#777"
        },
        "&dark .cm-tooltip-autocomplete ul li[aria-selected]": {
          background: "#347",
          color: "white"
        },
        "&dark .cm-tooltip-autocomplete-disabled ul li[aria-selected]": {
          background: "#444"
        },
        ".cm-completionListIncompleteTop:before, .cm-completionListIncompleteBottom:after": {
          content: '"\xb7\xb7\xb7"',
          opacity: .5,
          display: "block",
          textAlign: "center"
        },
        ".cm-tooltip.cm-completionInfo": {
          position: "absolute",
          padding: "3px 9px",
          width: "max-content",
          maxWidth: "400px",
          boxSizing: "border-box",
          whiteSpace: "pre-line"
        },
        ".cm-completionInfo.cm-completionInfo-left": {
          right: "100%"
        },
        ".cm-completionInfo.cm-completionInfo-right": {
          left: "100%"
        },
        ".cm-completionInfo.cm-completionInfo-left-narrow": {
          right: "30px"
        },
        ".cm-completionInfo.cm-completionInfo-right-narrow": {
          left: "30px"
        },
        "&light .cm-snippetField": {
          backgroundColor: "#00000022"
        },
        "&dark .cm-snippetField": {
          backgroundColor: "#ffffff22"
        },
        ".cm-snippetFieldPosition": {
          verticalAlign: "text-top",
          width: 0,
          height: "1.15em",
          display: "inline-block",
          margin: "0 -0.7px -.7em",
          borderLeft: "1.4px dotted #888"
        },
        ".cm-completionMatchedText": {
          textDecoration: "underline"
        },
        ".cm-completionDetail": {
          marginLeft: "0.5em",
          fontStyle: "italic"
        },
        ".cm-completionIcon": {
          fontSize: "90%",
          width: ".8em",
          display: "inline-block",
          textAlign: "center",
          paddingRight: ".6em",
          opacity: "0.6",
          boxSizing: "content-box"
        },
        ".cm-completionIcon-function, .cm-completionIcon-method": {
          "&:after": {
            content: "'\u0192'"
          }
        },
        ".cm-completionIcon-class": {
          "&:after": {
            content: "'\u25cb'"
          }
        },
        ".cm-completionIcon-interface": {
          "&:after": {
            content: "'\u25cc'"
          }
        },
        ".cm-completionIcon-variable": {
          "&:after": {
            content: "'\ud835\udc65'"
          }
        },
        ".cm-completionIcon-constant": {
          "&:after": {
            content: "'\ud835\udc36'"
          }
        },
        ".cm-completionIcon-type": {
          "&:after": {
            content: "'\ud835\udc61'"
          }
        },
        ".cm-completionIcon-enum": {
          "&:after": {
            content: "'\u222a'"
          }
        },
        ".cm-completionIcon-property": {
          "&:after": {
            content: "'\u25a1'"
          }
        },
        ".cm-completionIcon-keyword": {
          "&:after": {
            content: "'\ud83d\udd11\ufe0e'"
          }
        },
        ".cm-completionIcon-namespace": {
          "&:after": {
            content: "'\u25a2'"
          }
        },
        ".cm-completionIcon-text": {
          "&:after": {
            content: "'abc'",
            fontSize: "50%",
            verticalAlign: "middle"
          }
        }
      });
    class Ep {
      constructor(UU, pU, aU, EU) {
        this.field = UU, this.line = pU, this.from = aU, this.to = EU
      }
    }
    class cp {
      constructor(UU, pU, aU) {
        this.field = UU, this.from = pU, this.to = aU
      }
      map(UU) {
        let pU = UU.mapPos(this.from, -1, EU.w.TrackDel),
          aU = UU.mapPos(this.to, 1, EU.w.TrackDel);
        return null == pU || null == aU ? null : new cp(this.field, pU, aU)
      }
    }
    class Xp {
      constructor(UU, pU) {
        this.lines = UU, this.fieldPositions = pU
      }
      instantiate(UU, pU) {
        let aU = [],
          EU = [pU],
          cU = UU.doc.lineAt(pU),
          dU = /^\s*/.exec(cU.text)[0];
        for (let sU of this.lines) {
          if (aU.length) {
            let aU = dU,
              cU = /^\t*/.exec(sU)[0].length;
            for (let pU = 0; pU < cU; pU++) aU += UU.facet(XU._);
            EU.push(pU + aU.length - cU), sU = aU + sU.slice(cU)
          }
          aU.push(sU), pU += sU.length + 1
        }
        let HU = this.fieldPositions.map((UU => new cp(UU.field, EU[UU.line] + UU.from, EU[UU.line] + UU.to)));
        return {
          text: aU,
          LA: HU
        }
      }
      static parse(UU) {
        let pU, aU = [],
          EU = [],
          cU = [];
        for (let XU of UU.split(/\r\n?|\n/)) {
          for (; pU = /[#$]\{(?:(\d+)(?::([^{}]*))?|((?:\\[{}]|[^{}])*))\}/.exec(XU);) {
            let UU = pU[1] ? +pU[1] : null,
              dU = pU[2] || pU[3] || "",
              HU = -1,
              sU = dU.replace(/\\[{}]/g, (UU => UU[1]));
            for (let pU = 0; pU < aU.length; pU++)(null != UU ? aU[pU].seq == UU : sU && aU[pU].name == sU) && (HU = pU);
            if (HU < 0) {
              let pU = 0;
              for (; pU < aU.length && (null == UU || null != aU[pU].seq && aU[pU].seq < UU);) pU++;
              aU.splice(pU, 0, {
                seq: UU,
                name: sU
              }), HU = pU;
              for (let UU of cU) UU.field >= HU && UU.field++
            }
            for (let aU of cU)
              if (aU.line == EU.length && aU.from > pU.index) {
                let UU = pU[2] ? 3 + (pU[1] || "").length : 2;
                aU.from -= UU, aU.to -= UU
              } cU.push(new Ep(HU, EU.length, pU.index, pU.index + sU.length)), XU = XU.slice(0, pU.index) + dU + XU.slice(pU.index + pU[0].length)
          }
          XU = XU.replace(/\\([{}])/g, ((UU, pU, aU) => {
            for (let XU of cU) XU.line == EU.length && XU.from > aU && (XU.from--, XU.to--);
            return pU
          })), EU.push(XU)
        }
        return new Xp(EU, cU)
      }
    }
    let dp = cU.b.widget({
        widget: new class extends cU.r {
          toDOM() {
            let UU = document.createElement("span");
            return UU.className = "cm-snippetFieldPosition", UU
          }
          ignoreEvent() {
            return !1
          }
        }
      }),
      Hp = cU.b.mark({
        class: "cm-snippetField"
      });
    class sp {
      constructor(UU, pU) {
        this.LA = UU, this.active = pU, this.deco = cU.b.set(UU.map((UU => (UU.from == UU.to ? dp : Hp).range(UU.from, UU.to))), !0)
      }
      map(UU) {
        let pU = [];
        for (let aU of this.LA) {
          let EU = aU.map(UU);
          if (!EU) return null;
          pU.push(EU)
        }
        return new sp(pU, this.active)
      }
      selectionInsideField(UU) {
        return UU.LA.every((UU => this.LA.some((pU => pU.field == this.active && pU.from <= UU.from && pU.to >= UU.to))))
      }
    }
    const hp = EU.L.define({
        map: (UU, pU) => UU && UU.map(pU)
      }),
      Dp = EU.L.define(),
      vp = EU.P.define({
        create: () => null,
        update(UU, pU) {
          for (let aU of pU.effects) {
            if (aU.is(hp)) return aU.value;
            if (aU.is(Dp) && UU) return new sp(UU.LA, aU.value)
          }
          return UU && pU.docChanged && (UU = UU.map(pU.changes)), UU && pU.selection && !UU.selectionInsideField(pU.selection) && (UU = null), UU
        },
        provide: UU => cU.i.Gc.from(UU, (UU => UU ? UU.deco : cU.b.none))
      });

    function Ap(UU, pU) {
      return EU.n.create(UU.filter((UU => UU.field == pU)).map((UU => EU.n.range(UU.from, UU.to))))
    }

    function np(UU) {
      let pU = Xp.parse(UU);
      return (UU, aU, cU, XU) => {
        let {
          text: dU,
          LA: HU
        } = pU.instantiate(UU.state, cU), {
          main: sU
        } = UU.state.selection, hU = {
          changes: {
            from: cU,
            to: XU == sU.from ? sU.to : XU,
            insert: EU.T.of(dU)
          },
          scrollIntoView: !0,
          annotations: aU ? [MU.of(aU), EU.W.userEvent.of("input.complete")] : void 0
        };
        if (HU.length && (hU.selection = Ap(HU, 0)), HU.some((UU => UU.field > 0))) {
          let pU = new sp(HU, 0),
            aU = hU.effects = [hp.of(pU)];
          void 0 === UU.state.field(vp, !1) && aU.push(EU.L.appendConfig.of([vp, bp, rp, ap]))
        }
        UU.dispatch(UU.state.update(hU))
      }
    }

    function Mp(UU) {
      return pU => {
        let {
          state: aU,
          dispatch: EU
        } = pU, cU = aU.field(vp, !1);
        if (!cU || UU < 0 && 0 == cU.active) return !1;
        let XU = cU.active + UU,
          dU = UU > 0 && !cU.LA.some((pU => pU.field == XU + UU));
        return EU(aU.update({
          selection: Ap(cU.LA, XU),
          effects: hp.of(dU ? null : new sp(cU.LA, XU)),
          scrollIntoView: !0
        })), !0
      }
    }
    const Kp = [{
        key: "Tab",
        run: Mp(1),
        shift: Mp(-1)
      }, {
        key: "Escape",
        run: UU => {
          let {
            state: pU,
            dispatch: aU
          } = UU;
          return !!pU.field(vp, !1) && (aU(pU.update({
            effects: hp.of(null)
          })), !0)
        }
      }],
      Vp = EU.s.define({
        combine: UU => UU.length ? UU[0] : Kp
      }),
      bp = EU.A.highest(cU.X.compute([Vp], (UU => UU.facet(Vp))));

    function Cp(UU, pU) {
      return {
        ...pU,
        apply: np(UU)
      }
    }
    const rp = cU.i.domEventHandlers({
      mousedown(UU, pU) {
        let aU, EU = pU.state.field(vp, !1);
        if (!EU || null == (aU = pU.posAtCoords({
            x: UU.clientX,
            y: UU.clientY
          }))) return !1;
        let cU = EU.LA.find((UU => UU.from <= aU && UU.to >= aU));
        return !(!cU || cU.field == EU.active) && (pU.dispatch({
          selection: Ap(EU.LA, cU.field),
          effects: hp.of(EU.LA.some((UU => UU.field > cU.field)) ? new sp(EU.LA, cU.field) : null),
          scrollIntoView: !0
        }), !0)
      }
    });
    const Tp = {
        brackets: ["(", "[", "{", "'", '"'],
        before: ")]}:;>",
        stringPrefixes: []
      },
      fp = EU.L.define({
        map(UU, pU) {
          let aU = pU.mapPos(UU, -1, EU.w.TrackAfter);
          return null == aU ? void 0 : aU
        }
      }),
      Wp = new class extends EU.I {};
    Wp.startSide = 1, Wp.endSide = -1;
    const qp = EU.P.define({
      create: () => EU.F.empty,
      update(UU, pU) {
        if (UU = UU.map(pU.changes), pU.selection) {
          let aU = pU.state.doc.lineAt(pU.selection.main.head);
          UU = UU.update({
            filter: UU => UU >= aU.from && UU <= aU.to
          })
        }
        for (let aU of pU.effects) aU.is(fp) && (UU = UU.update({
          add: [Wp.range(aU.value, aU.value + 1)]
        }));
        return UU
      }
    });

    function lp() {
      return [Zp, qp]
    }
    const Rp = "()[]{}<>\xab\xbb\xbb\xab\uff3b\uff3d\uff5b\uff5d";

    function Fp(UU) {
      for (let pU = 0; pU < 16; pU += 2)
        if (Rp.charCodeAt(pU) == UU) return Rp.charAt(pU + 1);
      return (0, EU.mb)(UU < 128 ? UU : UU + 1)
    }

    function Pp(UU, pU) {
      return UU.languageDataAt("closeBrackets", pU)[0] || Tp
    }
    const Ip = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      Zp = cU.i.inputHandler.of(((UU, pU, aU, cU) => {
        if ((Ip ? UU.composing : UU.compositionStarted) || UU.state.readOnly) return !1;
        let XU = UU.state.selection.main;
        if (cU.length > 2 || 2 == cU.length && 1 == (0, EU.ab)((0, EU.Y)(cU, 0)) || pU != XU.from || aU != XU.to) return !1;
        let dU = zp(UU.state, cU);
        return !!dU && (UU.dispatch(dU), !0)
      })),
      xp = [{
        key: "Backspace",
        run: UU => {
          let {
            state: pU,
            dispatch: aU
          } = UU;
          if (pU.readOnly) return !1;
          let cU = Pp(pU, pU.selection.main.head).brackets || Tp.brackets,
            XU = null,
            dU = pU.changeByRange((UU => {
              if (UU.empty) {
                let aU = Np(pU.doc, UU.head);
                for (let XU of cU)
                  if (XU == aU && Yp(pU.doc, UU.head) == Fp((0, EU.Y)(XU, 0))) return {
                    changes: {
                      from: UU.head - XU.length,
                      to: UU.head + XU.length
                    },
                    range: EU.n.cursor(UU.head - XU.length)
                  }
              }
              return {
                range: XU = UU
              }
            }));
          return XU || aU(pU.update(dU, {
            scrollIntoView: !0,
            userEvent: "delete.backward"
          })), !XU
        }
      }];

    function zp(UU, pU) {
      let aU = Pp(UU, UU.selection.main.head),
        cU = aU.brackets || Tp.brackets;
      for (let XU of cU) {
        let dU = Fp((0, EU.Y)(XU, 0));
        if (pU == XU) return dU == XU ? Sp(UU, XU, cU.indexOf(XU + XU + XU) > -1, aU) : Lp(UU, XU, dU, aU.before || Tp.before);
        if (pU == dU && Bp(UU, UU.selection.main.from)) return Gp(UU, XU, dU)
      }
      return null
    }

    function Bp(UU, pU) {
      let aU = !1;
      return UU.field(qp).between(0, UU.doc.length, (UU => {
        UU == pU && (aU = !0)
      })), aU
    }

    function Yp(UU, pU) {
      let aU = UU.sliceString(pU, pU + 2);
      return aU.slice(0, (0, EU.ab)((0, EU.Y)(aU, 0)))
    }

    function Np(UU, pU) {
      let aU = UU.sliceString(pU - 2, pU);
      return (0, EU.ab)((0, EU.Y)(aU, 0)) == aU.length ? aU : aU.slice(1)
    }

    function Lp(UU, pU, aU, cU) {
      let XU = null,
        dU = UU.changeByRange((dU => {
          if (!dU.empty) return {
            changes: [{
              insert: pU,
              from: dU.from
            }, {
              insert: aU,
              from: dU.to
            }],
            effects: fp.of(dU.to + pU.length),
            range: EU.n.range(dU.anchor + pU.length, dU.head + pU.length)
          };
          let HU = Yp(UU.doc, dU.head);
          return !HU || /\s/.test(HU) || cU.indexOf(HU) > -1 ? {
            changes: {
              insert: pU + aU,
              from: dU.head
            },
            effects: fp.of(dU.head + pU.length),
            range: EU.n.cursor(dU.head + pU.length)
          } : {
            range: XU = dU
          }
        }));
      return XU ? null : UU.update(dU, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function Gp(UU, pU, aU) {
      let cU = null,
        XU = UU.changeByRange((pU => pU.empty && Yp(UU.doc, pU.head) == aU ? {
          changes: {
            from: pU.head,
            to: pU.head + aU.length,
            insert: aU
          },
          range: EU.n.cursor(pU.head + aU.length)
        } : cU = {
          range: pU
        }));
      return cU ? null : UU.update(XU, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function Sp(UU, pU, aU, cU) {
      let XU = cU.stringPrefixes || Tp.stringPrefixes,
        dU = null,
        HU = UU.changeByRange((cU => {
          if (!cU.empty) return {
            changes: [{
              insert: pU,
              from: cU.from
            }, {
              insert: pU,
              from: cU.to
            }],
            effects: fp.of(cU.to + pU.length),
            range: EU.n.range(cU.anchor + pU.length, cU.head + pU.length)
          };
          let HU, sU = cU.head,
            hU = Yp(UU.doc, sU);
          if (hU == pU) {
            if (ip(UU, sU)) return {
              changes: {
                insert: pU + pU,
                from: sU
              },
              effects: fp.of(sU + pU.length),
              range: EU.n.cursor(sU + pU.length)
            };
            if (Bp(UU, sU)) {
              let cU = aU && UU.sliceDoc(sU, sU + 3 * pU.length) == pU + pU + pU ? pU + pU + pU : pU;
              return {
                changes: {
                  from: sU,
                  to: sU + cU.length,
                  insert: cU
                },
                range: EU.n.cursor(sU + cU.length)
              }
            }
          } else {
            if (aU && UU.sliceDoc(sU - 2 * pU.length, sU) == pU + pU && (HU = ep(UU, sU - 2 * pU.length, XU)) > -1 && ip(UU, HU)) return {
              changes: {
                insert: pU + pU + pU + pU,
                from: sU
              },
              effects: fp.of(sU + pU.length),
              range: EU.n.cursor(sU + pU.length)
            };
            if (UU.charCategorizer(sU)(hU) != EU.j.Word && ep(UU, sU, XU) > -1 && !jp(UU, sU, pU, XU)) return {
              changes: {
                insert: pU + pU,
                from: sU
              },
              effects: fp.of(sU + pU.length),
              range: EU.n.cursor(sU + pU.length)
            }
          }
          return {
            range: dU = cU
          }
        }));
      return dU ? null : UU.update(HU, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function ip(UU, pU) {
      let aU = (0, XU.hb)(UU).resolveInner(pU + 1);
      return aU.parent && aU.from == pU
    }

    function jp(UU, pU, aU, EU) {
      let cU = (0, XU.hb)(UU).resolveInner(pU, -1),
        dU = EU.reduce(((UU, pU) => Math.max(UU, pU.length)), 0);
      for (let XU = 0; XU < 5; XU++) {
        let XU = UU.sliceDoc(cU.from, Math.min(cU.to, cU.from + aU.length + dU)),
          HU = XU.indexOf(aU);
        if (!HU || HU > -1 && EU.indexOf(XU.slice(0, HU)) > -1) {
          let pU = cU.firstChild;
          for (; pU && pU.from == cU.from && pU.to - pU.from > aU.length + HU;) {
            if (UU.sliceDoc(pU.to - aU.length, pU.to) == aU) return !1;
            pU = pU.firstChild
          }
          return !0
        }
        let sU = cU.to == pU && cU.parent;
        if (!sU) break;
        cU = sU
      }
      return !1
    }

    function ep(UU, pU, aU) {
      let cU = UU.charCategorizer(pU);
      if (cU(UU.sliceDoc(pU - 1, pU)) != EU.j.Word) return pU;
      for (let XU of aU) {
        let aU = pU - XU.length;
        if (UU.sliceDoc(aU, pU) == XU && cU(UU.sliceDoc(aU - 1, aU)) != EU.j.Word) return aU
      }
      return -1
    }

    function Qp() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [pp, yU, WU.of(UU), OU, Jp, ap]
    }
    const tp = [{
        key: "Ctrl-Space",
        run: mU
      }, {
        mac: "Alt-`",
        run: mU
      }, {
        mac: "Alt-i",
        run: mU
      }, {
        key: "Escape",
        run: UU => {
          let pU = UU.state.field(yU, !1);
          return !(!pU || !pU.active.some((UU => 0 != UU.state))) && (UU.dispatch({
            effects: rU.of(null)
          }), !0)
        }
      }, {
        key: "ArrowDown",
        run: gU(!0)
      }, {
        key: "ArrowUp",
        run: gU(!1)
      }, {
        key: "PageDown",
        run: gU(!0, "page")
      }, {
        key: "PageUp",
        run: gU(!1, "page")
      }, {
        key: "Enter",
        run: UU => {
          let pU = UU.state.field(yU, !1);
          return !(UU.state.readOnly || !pU || !pU.open || pU.open.selected < 0 || pU.open.disabled || Date.now() - pU.open.timestamp < UU.state.facet(WU).interactionDelay) && kU(UU, pU.open.options[pU.open.selected])
        }
      }],
      Jp = EU.A.highest(cU.X.computeN([WU], (UU => UU.facet(WU).defaultKeymap ? [tp] : [])))
  },
  55870: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => hU,
      g: () => AU,
      h: () => DU,
      j: () => vU
    });
    var EU = aU(55719);
    class cU {
      constructor(UU, pU, aU, EU) {
        this.origin = UU, this.changes = pU, this.effects = aU, this.clientID = EU
      }
    }
    class XU {
      constructor(UU, pU) {
        this.version = UU, this.unconfirmed = pU
      }
    }
    const dU = EU.s.define({
        combine(UU) {
          let pU = (0, EU.db)(UU, {
            startVersion: 0,
            clientID: null,
            sharedEffects: () => []
          }, {
            generatedID: UU => UU
          });
          return null == pU.clientID && (pU.clientID = UU.length && UU[0].generatedID || ""), pU
        }
      }),
      HU = EU.c.define(),
      sU = EU.P.define({
        create: UU => new XU(UU.facet(dU).startVersion, []),
        update(UU, pU) {
          let aU = pU.annotation(HU);
          if (aU) return aU;
          let {
            sharedEffects: EU,
            clientID: sU
          } = pU.startState.facet(dU), hU = EU(pU);
          return hU.length || !pU.changes.empty ? new XU(UU.version, UU.unconfirmed.concat(new cU(pU, pU.changes, hU, sU))) : UU
        }
      });

    function hU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [sU, dU.of(Object.assign({
        generatedID: Math.floor(1e9 * Math.random()).toString(36)
      }, UU))]
    }

    function DU(UU, pU) {
      let {
        version: aU,
        unconfirmed: hU
      } = UU.field(sU), {
        clientID: DU
      } = UU.facet(dU);
      aU += pU.length;
      let vU = [],
        AU = null,
        nU = 0;
      for (let cU of pU) {
        let UU = nU < hU.length ? hU[nU] : null;
        UU && UU.clientID == cU.clientID ? (AU && (AU = AU.map(UU.changes, !0)), vU = EU.L.mapEffects(vU, cU.changes), nU++) : (vU = EU.L.mapEffects(vU, cU.changes), cU.effects && (vU = vU.concat(cU.effects)), AU = AU ? AU.compose(cU.changes) : cU.changes)
      }
      if (nU && (hU = hU.slice(nU)), hU.length && (AU && (hU = hU.map((UU => {
          let pU = UU.changes.map(AU);
          return AU = AU.map(UU.changes, !0), new cU(UU.origin, pU, EU.L.mapEffects(UU.effects, AU), DU)
        }))), vU.length)) {
        let UU = hU.reduce(((UU, pU) => UU.compose(pU.changes)), EU.ChangeSet.empty(hU[0].changes.length));
        vU = EU.L.mapEffects(vU, UU)
      }
      return AU ? UU.update({
        changes: AU,
        effects: vU,
        annotations: [EU.W.addToHistory.of(!1), EU.W.remote.of(!0), HU.of(new XU(aU, hU))],
        filter: !1
      }) : UU.update({
        annotations: [HU.of(new XU(aU, hU))]
      })
    }

    function vU(UU) {
      return UU.field(sU).unconfirmed
    }

    function AU(UU) {
      return UU.field(sU).version
    }
  },
  55753: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => Vp
    });
    var EU = aU(55741);
    class cU {
      constructor(UU, pU, aU, EU, cU, XU, dU, HU, sU) {
        let hU = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          DU = arguments.length > 10 ? arguments[10] : void 0;
        this.p = UU, this.stack = pU, this.state = aU, this.reducePos = EU, this.pos = cU, this.score = XU, this.buffer = dU, this.bufferBase = HU, this.curContext = sU, this.lookAhead = hU, this.parent = DU
      }
      toString() {
        return `[${this.stack.filter(((UU,pU)=>pU%3==0)).concat(this.state)}]@${this.pos}${this.score?"!"+this.score:""}`
      }
      static start(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          EU = UU.parser.context;
        return new cU(UU, [], pU, aU, aU, 0, [], 0, EU ? new XU(EU, EU.start) : null, 0, null)
      }
      get context() {
        return this.curContext ? this.curContext.context : null
      }
      pushState(UU, pU) {
        this.stack.push(this.state, pU, this.bufferBase + this.buffer.length), this.state = UU
      }
      reduce(UU) {
        var pU;
        let aU = UU >> 19,
          EU = 65535 & UU,
          {
            parser: cU
          } = this.p,
          XU = this.reducePos < this.pos - 25 && this.setLookAhead(this.pos),
          dU = cU.dynamicPrecedence(EU);
        if (dU && (this.score += dU), 0 == aU) return this.pushState(cU.getGoto(this.state, EU, !0), this.reducePos), EU < cU.minRepeatTerm && this.storeNode(EU, this.reducePos, this.reducePos, XU ? 8 : 4, !0), void this.reduceContext(EU, this.reducePos);
        let HU = this.stack.length - 3 * (aU - 1) - (262144 & UU ? 6 : 0),
          sU = HU ? this.stack[HU - 2] : this.p.LA[0].from,
          hU = this.reducePos - sU;
        hU >= 2e3 && !(null === (pU = this.p.parser.nodeSet.types[EU]) || void 0 === pU ? void 0 : pU.isAnonymous) && (sU == this.p.lastBigReductionStart ? (this.p.bigReductionCount++, this.p.lastBigReductionSize = hU) : this.p.lastBigReductionSize < hU && (this.p.bigReductionCount = 1, this.p.lastBigReductionStart = sU, this.p.lastBigReductionSize = hU));
        let DU = HU ? this.stack[HU - 1] : 0,
          vU = this.bufferBase + this.buffer.length - DU;
        if (EU < cU.minRepeatTerm || 131072 & UU) {
          let UU = cU.stateFlag(this.state, 1) ? this.pos : this.reducePos;
          this.storeNode(EU, sU, UU, vU + 4, !0)
        }
        if (262144 & UU) this.state = this.stack[HU];
        else {
          let UU = this.stack[HU - 3];
          this.state = cU.getGoto(UU, EU, !0)
        }
        for (; this.stack.length > HU;) this.stack.pop();
        this.reduceContext(EU, sU)
      }
      storeNode(UU, pU, aU) {
        let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
          cU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (0 == UU && (!this.stack.length || this.stack[this.stack.length - 1] < this.buffer.length + this.bufferBase)) {
          let UU = this,
            EU = this.buffer.length;
          if (0 == EU && UU.parent && (EU = UU.bufferBase - UU.parent.bufferBase, UU = UU.parent), EU > 0 && 0 == UU.buffer[EU - 4] && UU.buffer[EU - 1] > -1) {
            if (pU == aU) return;
            if (UU.buffer[EU - 2] >= pU) return void(UU.buffer[EU - 2] = aU)
          }
        }
        if (cU && this.pos != aU) {
          let cU = this.buffer.length;
          if (cU > 0 && (0 != this.buffer[cU - 4] || this.buffer[cU - 1] < 0)) {
            let UU = !1;
            for (let pU = cU; pU > 0 && this.buffer[pU - 2] > aU; pU -= 4)
              if (this.buffer[pU - 1] >= 0) {
                UU = !0;
                break
              } if (UU)
              for (; cU > 0 && this.buffer[cU - 2] > aU;) this.buffer[cU] = this.buffer[cU - 4], this.buffer[cU + 1] = this.buffer[cU - 3], this.buffer[cU + 2] = this.buffer[cU - 2], this.buffer[cU + 3] = this.buffer[cU - 1], cU -= 4, EU > 4 && (EU -= 4)
          }
          this.buffer[cU] = UU, this.buffer[cU + 1] = pU, this.buffer[cU + 2] = aU, this.buffer[cU + 3] = EU
        } else this.buffer.push(UU, pU, aU, EU)
      }
      shift(UU, pU, aU, EU) {
        if (131072 & UU) this.pushState(65535 & UU, this.pos);
        else if (0 == (262144 & UU)) {
          let cU = UU,
            {
              parser: XU
            } = this.p;
          this.pos = EU;
          let dU = XU.stateFlag(cU, 1);
          !dU && (EU > aU || pU <= XU.maxNode) && (this.reducePos = EU), this.pushState(cU, dU ? aU : Math.min(aU, this.reducePos)), this.shiftContext(pU, aU), pU <= XU.maxNode && this.buffer.push(pU, aU, EU, 4)
        } else this.pos = EU, this.shiftContext(pU, aU), pU <= this.p.parser.maxNode && this.buffer.push(pU, aU, EU, 4)
      }
      apply(UU, pU, aU, EU) {
        65536 & UU ? this.reduce(UU) : this.shift(UU, pU, aU, EU)
      }
      useNode(UU, pU) {
        let aU = this.p.reused.length - 1;
        (aU < 0 || this.p.reused[aU] != UU) && (this.p.reused.push(UU), aU++);
        let EU = this.pos;
        this.reducePos = this.pos = EU + UU.length, this.pushState(pU, EU), this.buffer.push(aU, EU, this.reducePos, -1), this.curContext && this.updateContext(this.curContext.tracker.reuse(this.curContext.context, UU, this, this.p.stream.reset(this.pos - UU.length)))
      }
      split() {
        let UU = this,
          pU = UU.buffer.length;
        for (; pU > 0 && UU.buffer[pU - 2] > UU.reducePos;) pU -= 4;
        let aU = UU.buffer.slice(pU),
          EU = UU.bufferBase + pU;
        for (; UU && EU == UU.bufferBase;) UU = UU.parent;
        return new cU(this.p, this.stack.slice(), this.state, this.reducePos, this.pos, this.score, aU, EU, this.curContext, this.lookAhead, UU)
      }
      recoverByDelete(UU, pU) {
        let aU = UU <= this.p.parser.maxNode;
        aU && this.storeNode(UU, this.pos, pU, 4), this.storeNode(0, this.pos, pU, aU ? 8 : 4), this.pos = this.reducePos = pU, this.score -= 190
      }
      canShift(UU) {
        for (let pU = new dU(this);;) {
          let aU = this.p.parser.stateSlot(pU.state, 4) || this.p.parser.hasAction(pU.state, UU);
          if (0 == aU) return !1;
          if (0 == (65536 & aU)) return !0;
          pU.reduce(aU)
        }
      }
      recoverByInsert(UU) {
        if (this.stack.length >= 300) return [];
        let pU = this.p.parser.nextStates(this.state);
        if (pU.length > 8 || this.stack.length >= 120) {
          let aU = [];
          for (let EU, cU = 0; cU < pU.length; cU += 2)(EU = pU[cU + 1]) != this.state && this.p.parser.hasAction(EU, UU) && aU.push(pU[cU], EU);
          if (this.stack.length < 120)
            for (let UU = 0; aU.length < 8 && UU < pU.length; UU += 2) {
              let EU = pU[UU + 1];
              aU.some(((UU, pU) => 1 & pU && UU == EU)) || aU.push(pU[UU], EU)
            }
          pU = aU
        }
        let aU = [];
        for (let EU = 0; EU < pU.length && aU.length < 4; EU += 2) {
          let UU = pU[EU + 1];
          if (UU == this.state) continue;
          let cU = this.split();
          cU.pushState(UU, this.pos), cU.storeNode(0, cU.pos, cU.pos, 4, !0), cU.shiftContext(pU[EU], this.pos), cU.reducePos = this.pos, cU.score -= 200, aU.push(cU)
        }
        return aU
      }
      forceReduce() {
        let {
          parser: UU
        } = this.p, pU = UU.stateSlot(this.state, 5);
        if (0 == (65536 & pU)) return !1;
        if (!UU.validAction(this.state, pU)) {
          let aU = pU >> 19,
            EU = 65535 & pU,
            cU = this.stack.length - 3 * aU;
          if (cU < 0 || UU.getGoto(this.stack[cU], EU, !1) < 0) {
            let UU = this.findForcedReduction();
            if (null == UU) return !1;
            pU = UU
          }
          this.storeNode(0, this.pos, this.pos, 4, !0), this.score -= 100
        }
        return this.reducePos = this.pos, this.reduce(pU), !0
      }
      findForcedReduction() {
        let {
          parser: UU
        } = this.p, pU = [], aU = (EU, cU) => {
          if (!pU.includes(EU)) return pU.push(EU), UU.allActions(EU, (pU => {
            if (393216 & pU);
            else if (65536 & pU) {
              let aU = (pU >> 19) - cU;
              if (aU > 1) {
                let EU = 65535 & pU,
                  cU = this.stack.length - 3 * aU;
                if (cU >= 0 && UU.getGoto(this.stack[cU], EU, !1) >= 0) return aU << 19 | 65536 | EU
              }
            } else {
              let UU = aU(pU, cU + 1);
              if (null != UU) return UU
            }
          }))
        };
        return aU(this.state, 0)
      }
      forceAll() {
        for (; !this.p.parser.stateFlag(this.state, 2);)
          if (!this.forceReduce()) {
            this.storeNode(0, this.pos, this.pos, 4, !0);
            break
          } return this
      }
      get deadEnd() {
        if (3 != this.stack.length) return !1;
        let {
          parser: UU
        } = this.p;
        return 65535 == UU.data[UU.stateSlot(this.state, 1)] && !UU.stateSlot(this.state, 4)
      }
      restart() {
        this.storeNode(0, this.pos, this.pos, 4, !0), this.state = this.stack[0], this.stack.length = 0
      }
      sameState(UU) {
        if (this.state != UU.state || this.stack.length != UU.stack.length) return !1;
        for (let pU = 0; pU < this.stack.length; pU += 3)
          if (this.stack[pU] != UU.stack[pU]) return !1;
        return !0
      }
      get parser() {
        return this.p.parser
      }
      dialectEnabled(UU) {
        return this.p.parser.dialect.flags[UU]
      }
      shiftContext(UU, pU) {
        this.curContext && this.updateContext(this.curContext.tracker.shift(this.curContext.context, UU, this, this.p.stream.reset(pU)))
      }
      reduceContext(UU, pU) {
        this.curContext && this.updateContext(this.curContext.tracker.reduce(this.curContext.context, UU, this, this.p.stream.reset(pU)))
      }
      emitContext() {
        let UU = this.buffer.length - 1;
        (UU < 0 || -3 != this.buffer[UU]) && this.buffer.push(this.curContext.hash, this.pos, this.pos, -3)
      }
      emitLookAhead() {
        let UU = this.buffer.length - 1;
        (UU < 0 || -4 != this.buffer[UU]) && this.buffer.push(this.lookAhead, this.pos, this.pos, -4)
      }
      updateContext(UU) {
        if (UU != this.curContext.context) {
          let pU = new XU(this.curContext.tracker, UU);
          pU.hash != this.curContext.hash && this.emitContext(), this.curContext = pU
        }
      }
      setLookAhead(UU) {
        return !(UU <= this.lookAhead) && (this.emitLookAhead(), this.lookAhead = UU, !0)
      }
      close() {
        this.curContext && this.curContext.tracker.strict && this.emitContext(), this.lookAhead > 0 && this.emitLookAhead()
      }
    }
    class XU {
      constructor(UU, pU) {
        this.tracker = UU, this.context = pU, this.hash = UU.strict ? UU.hash(pU) : 0
      }
    }
    class dU {
      constructor(UU) {
        this.start = UU, this.state = UU.state, this.stack = UU.stack, this.base = this.stack.length
      }
      reduce(UU) {
        let pU = 65535 & UU,
          aU = UU >> 19;
        0 == aU ? (this.stack == this.start.stack && (this.stack = this.stack.slice()), this.stack.push(this.state, 0, 0), this.base += 3) : this.base -= 3 * (aU - 1);
        let EU = this.start.p.parser.getGoto(this.stack[this.base - 3], pU, !0);
        this.state = EU
      }
    }
    class HU {
      constructor(UU, pU, aU) {
        this.stack = UU, this.pos = pU, this.index = aU, this.buffer = UU.buffer, 0 == this.index && this.maybeNext()
      }
      static create(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU.bufferBase + UU.buffer.length;
        return new HU(UU, pU, pU - UU.bufferBase)
      }
      maybeNext() {
        let UU = this.stack.parent;
        null != UU && (this.index = this.stack.bufferBase - UU.bufferBase, this.stack = UU, this.buffer = UU.buffer)
      }
      get id() {
        return this.buffer[this.index - 4]
      }
      get start() {
        return this.buffer[this.index - 3]
      }
      get end() {
        return this.buffer[this.index - 2]
      }
      get size() {
        return this.buffer[this.index - 1]
      }
      next() {
        this.index -= 4, this.pos -= 4, 0 == this.index && this.maybeNext()
      }
      fork() {
        return new HU(this.stack, this.pos, this.index)
      }
    }

    function sU(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Uint16Array;
      if ("string" != typeof UU) return UU;
      let aU = null;
      for (let EU = 0, cU = 0; EU < UU.length;) {
        let XU = 0;
        for (;;) {
          let pU = UU.charCodeAt(EU++),
            aU = !1;
          if (126 == pU) {
            XU = 65535;
            break
          }
          pU >= 92 && pU--, pU >= 34 && pU--;
          let cU = pU - 32;
          if (cU >= 46 && (cU -= 46, aU = !0), XU += cU, aU) break;
          XU *= 46
        }
        aU ? aU[cU++] = XU : aU = new pU(XU)
      }
      return aU
    }
    class hU {
      constructor() {
        this.start = -1, this.value = -1, this.end = -1, this.extended = -1, this.lookAhead = 0, this.mask = 0, this.context = 0
      }
    }
    const DU = new hU;
    class vU {
      constructor(UU, pU) {
        this.input = UU, this.LA = pU, this.chunk = "", this.chunkOff = 0, this.chunk2 = "", this.chunk2Pos = 0, this.next = -1, this.token = DU, this.rangeIndex = 0, this.pos = this.chunkPos = pU[0].from, this.range = pU[0], this.end = pU[pU.length - 1].to, this.readNext()
      }
      resolveOffset(UU, pU) {
        let aU = this.range,
          EU = this.rangeIndex,
          cU = this.pos + UU;
        for (; cU < aU.from;) {
          if (!EU) return null;
          let UU = this.LA[--EU];
          cU -= aU.from - UU.to, aU = UU
        }
        for (; pU < 0 ? cU > aU.to : cU >= aU.to;) {
          if (EU == this.LA.length - 1) return null;
          let UU = this.LA[++EU];
          cU += UU.from - aU.to, aU = UU
        }
        return cU
      }
      clipPos(UU) {
        if (UU >= this.range.from && UU < this.range.to) return UU;
        for (let pU of this.LA)
          if (pU.to > UU) return Math.max(UU, pU.from);
        return this.end
      }
      peek(UU) {
        let pU, aU, EU = this.chunkOff + UU;
        if (EU >= 0 && EU < this.chunk.length) pU = this.pos + UU, aU = this.chunk.charCodeAt(EU);
        else {
          let EU = this.resolveOffset(UU, 1);
          if (null == EU) return -1;
          if (pU = EU, pU >= this.chunk2Pos && pU < this.chunk2Pos + this.chunk2.length) aU = this.chunk2.charCodeAt(pU - this.chunk2Pos);
          else {
            let UU = this.rangeIndex,
              EU = this.range;
            for (; EU.to <= pU;) EU = this.LA[++UU];
            this.chunk2 = this.input.chunk(this.chunk2Pos = pU), pU + this.chunk2.length > EU.to && (this.chunk2 = this.chunk2.slice(0, EU.to - pU)), aU = this.chunk2.charCodeAt(0)
          }
        }
        return pU >= this.token.lookAhead && (this.token.lookAhead = pU + 1), aU
      }
      acceptToken(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          aU = pU ? this.resolveOffset(pU, -1) : this.pos;
        if (null == aU || aU < this.token.start) throw new RangeError("Token end out of bounds");
        this.token.value = UU, this.token.end = aU
      }
      acceptTokenTo(UU, pU) {
        this.token.value = UU, this.token.end = pU
      }
      getChunk() {
        if (this.pos >= this.chunk2Pos && this.pos < this.chunk2Pos + this.chunk2.length) {
          let {
            chunk: UU,
            chunkPos: pU
          } = this;
          this.chunk = this.chunk2, this.chunkPos = this.chunk2Pos, this.chunk2 = UU, this.chunk2Pos = pU, this.chunkOff = this.pos - this.chunkPos
        } else {
          this.chunk2 = this.chunk, this.chunk2Pos = this.chunkPos;
          let UU = this.input.chunk(this.pos),
            pU = this.pos + UU.length;
          this.chunk = pU > this.range.to ? UU.slice(0, this.range.to - this.pos) : UU, this.chunkPos = this.pos, this.chunkOff = 0
        }
      }
      readNext() {
        return this.chunkOff >= this.chunk.length && (this.getChunk(), this.chunkOff == this.chunk.length) ? this.next = -1 : this.next = this.chunk.charCodeAt(this.chunkOff)
      }
      advance() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        for (this.chunkOff += UU; this.pos + UU >= this.range.to;) {
          if (this.rangeIndex == this.LA.length - 1) return this.setDone();
          UU -= this.range.to - this.pos, this.range = this.LA[++this.rangeIndex], this.pos = this.range.from
        }
        return this.pos += UU, this.pos >= this.token.lookAhead && (this.token.lookAhead = this.pos + 1), this.readNext()
      }
      setDone() {
        return this.pos = this.chunkPos = this.end, this.range = this.LA[this.rangeIndex = this.LA.length - 1], this.chunk = "", this.next = -1
      }
      reset(UU, pU) {
        if (pU ? (this.token = pU, pU.start = UU, pU.lookAhead = UU + 1, pU.value = pU.extended = -1) : this.token = DU, this.pos != UU) {
          if (this.pos = UU, UU == this.end) return this.setDone(), this;
          for (; UU < this.range.from;) this.range = this.LA[--this.rangeIndex];
          for (; UU >= this.range.to;) this.range = this.LA[++this.rangeIndex];
          UU >= this.chunkPos && UU < this.chunkPos + this.chunk.length ? this.chunkOff = UU - this.chunkPos : (this.chunk = "", this.chunkOff = 0), this.readNext()
        }
        return this
      }
      read(UU, pU) {
        if (UU >= this.chunkPos && pU <= this.chunkPos + this.chunk.length) return this.chunk.slice(UU - this.chunkPos, pU - this.chunkPos);
        if (UU >= this.chunk2Pos && pU <= this.chunk2Pos + this.chunk2.length) return this.chunk2.slice(UU - this.chunk2Pos, pU - this.chunk2Pos);
        if (UU >= this.range.from && pU <= this.range.to) return this.input.read(UU, pU);
        let aU = "";
        for (let EU of this.LA) {
          if (EU.from >= pU) break;
          EU.to > UU && (aU += this.input.read(Math.max(EU.from, UU), Math.min(EU.to, pU)))
        }
        return aU
      }
    }
    class AU {
      constructor(UU, pU) {
        this.data = UU, this.id = pU
      }
      token(UU, pU) {
        let {
          parser: aU
        } = pU.p;
        KU(this.data, UU, pU, this.id, aU.data, aU.tokenPrecTable)
      }
    }
    AU.prototype.contextual = AU.prototype.fallback = AU.prototype.extend = !1;
    class nU {
      constructor(UU, pU, aU) {
        this.precTable = pU, this.elseToken = aU, this.data = "string" == typeof UU ? sU(UU) : UU
      }
      token(UU, pU) {
        let aU = UU.pos,
          EU = 0;
        for (;;) {
          let aU = UU.next < 0,
            cU = UU.resolveOffset(1, 1);
          if (KU(this.data, UU, pU, 0, this.data, this.precTable), UU.token.value > -1) break;
          if (null == this.elseToken) return;
          if (aU || EU++, null == cU) break;
          UU.reset(cU, UU.token)
        }
        EU && (UU.reset(aU, UU.token), UU.acceptToken(this.elseToken, EU))
      }
    }
    nU.prototype.contextual = AU.prototype.fallback = AU.prototype.extend = !1;
    class MU {
      constructor(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.token = UU, this.contextual = !!pU.contextual, this.fallback = !!pU.fallback, this.extend = !!pU.extend
      }
    }

    function KU(UU, pU, aU, EU, cU, XU) {
      let dU = 0,
        HU = 1 << EU,
        {
          dialect: sU
        } = aU.p.parser;
      UU: for (; 0 != (HU & UU[dU]);) {
        let aU = UU[dU + 1];
        for (let vU = dU + 3; vU < aU; vU += 2)
          if ((UU[vU + 1] & HU) > 0) {
            let aU = UU[vU];
            if (sU.allows(aU) && (-1 == pU.token.value || pU.token.value == aU || bU(aU, pU.token.value, cU, XU))) {
              pU.acceptToken(aU);
              break
            }
          } let EU = pU.next,
          hU = 0,
          DU = UU[dU + 2];
        if (!(pU.next < 0 && DU > hU && 65535 == UU[aU + 3 * DU - 3])) {
          for (; hU < DU;) {
            let cU = hU + DU >> 1,
              XU = aU + cU + (cU << 1),
              HU = UU[XU],
              sU = UU[XU + 1] || 65536;
            if (EU < HU) DU = cU;
            else {
              if (!(EU >= sU)) {
                dU = UU[XU + 2], pU.advance();
                continue UU
              }
              hU = cU + 1
            }
          }
          break
        }
        dU = UU[aU + 3 * DU - 1]
      }
    }

    function VU(UU, pU, aU) {
      for (let EU, cU = pU; 65535 != (EU = UU[cU]); cU++)
        if (EU == aU) return cU - pU;
      return -1
    }

    function bU(UU, pU, aU, EU) {
      let cU = VU(aU, EU, pU);
      return cU < 0 || VU(aU, EU, UU) < cU
    }
    const CU = "undefined" != typeof process && {
      NODE_ENV: "production",
      PUBLIC_URL: "",
      WDS_SOCKET_HOST: void 0,
      WDS_SOCKET_PATH: void 0,
      WDS_SOCKET_PORT: void 0,
      FAST_REFRESH: !0,
      REACT_APP_DEV_URLS: "false"
    } && /\bparse\b/.test({
      NODE_ENV: "production",
      PUBLIC_URL: "",
      WDS_SOCKET_HOST: void 0,
      WDS_SOCKET_PATH: void 0,
      WDS_SOCKET_PORT: void 0,
      FAST_REFRESH: !0,
      REACT_APP_DEV_URLS: "false"
    }.LOG);
    let rU = null;

    function TU(UU, pU, aU) {
      let cU = UU.cursor(EU.f.IncludeAnonymous);
      for (cU.moveTo(pU);;)
        if (!(aU < 0 ? cU.childBefore(pU) : cU.childAfter(pU)))
          for (;;) {
            if ((aU < 0 ? cU.to < pU : cU.from > pU) && !cU.type.isError) return aU < 0 ? Math.max(0, Math.min(cU.to - 1, pU - 25)) : Math.min(UU.length, Math.max(cU.from + 1, pU + 25));
            if (aU < 0 ? cU.prevSibling() : cU.nextSibling()) break;
            if (!cU.parent()) return aU < 0 ? 0 : UU.length
          }
    }
    class fU {
      constructor(UU, pU) {
        this.fragments = UU, this.nodeSet = pU, this.i = 0, this.fragment = null, this.safeFrom = -1, this.safeTo = -1, this.trees = [], this.start = [], this.index = [], this.nextFragment()
      }
      nextFragment() {
        let UU = this.fragment = this.i == this.fragments.length ? null : this.fragments[this.i++];
        if (UU) {
          for (this.safeFrom = UU.openStart ? TU(UU.tree, UU.from + UU.offset, 1) - UU.offset : UU.from, this.safeTo = UU.openEnd ? TU(UU.tree, UU.to + UU.offset, -1) - UU.offset : UU.to; this.trees.length;) this.trees.pop(), this.start.pop(), this.index.pop();
          this.trees.push(UU.tree), this.start.push(-UU.offset), this.index.push(0), this.nextStart = this.safeFrom
        } else this.nextStart = 1e9
      }
      nodeAt(UU) {
        if (UU < this.nextStart) return null;
        for (; this.fragment && this.safeTo <= UU;) this.nextFragment();
        if (!this.fragment) return null;
        for (;;) {
          let pU = this.trees.length - 1;
          if (pU < 0) return this.nextFragment(), null;
          let aU = this.trees[pU],
            cU = this.index[pU];
          if (cU == aU.children.length) {
            this.trees.pop(), this.start.pop(), this.index.pop();
            continue
          }
          let XU = aU.children[cU],
            dU = this.start[pU] + aU.positions[cU];
          if (dU > UU) return this.nextStart = dU, null;
          if (XU instanceof EU.s) {
            if (dU == UU) {
              if (dU < this.safeFrom) return null;
              let UU = dU + XU.length;
              if (UU <= this.safeTo) {
                let pU = XU.prop(EU.i.lookAhead);
                if (!pU || UU + pU < this.fragment.to) return XU
              }
            }
            this.index[pU]++, dU + XU.length >= Math.max(this.safeFrom, UU) && (this.trees.push(XU), this.start.push(dU), this.index.push(0))
          } else this.index[pU]++, this.nextStart = dU + XU.length
        }
      }
    }
    class WU {
      constructor(UU, pU) {
        this.stream = pU, this.tokens = [], this.mainToken = null, this.actions = [], this.tokens = UU.tokenizers.map((UU => new hU))
      }
      getActions(UU) {
        let pU = 0,
          aU = null,
          {
            parser: EU
          } = UU.p,
          {
            tokenizers: cU
          } = EU,
          XU = EU.stateSlot(UU.state, 3),
          dU = UU.curContext ? UU.curContext.hash : 0,
          HU = 0;
        for (let sU = 0; sU < cU.length; sU++) {
          if (0 == (1 << sU & XU)) continue;
          let EU = cU[sU],
            hU = this.tokens[sU];
          if ((!aU || EU.fallback) && ((EU.contextual || hU.start != UU.pos || hU.mask != XU || hU.context != dU) && (this.updateCachedToken(hU, EU, UU), hU.mask = XU, hU.context = dU), hU.lookAhead > hU.end + 25 && (HU = Math.max(hU.lookAhead, HU)), 0 != hU.value)) {
            let cU = pU;
            if (hU.extended > -1 && (pU = this.addActions(UU, hU.extended, hU.end, pU)), pU = this.addActions(UU, hU.value, hU.end, pU), !EU.extend && (aU = hU, pU > cU)) break
          }
        }
        for (; this.actions.length > pU;) this.actions.pop();
        return HU && UU.setLookAhead(HU), aU || UU.pos != this.stream.end || (aU = new hU, aU.value = UU.p.parser.eofTerm, aU.start = aU.end = UU.pos, pU = this.addActions(UU, aU.value, aU.end, pU)), this.mainToken = aU, this.actions
      }
      getMainToken(UU) {
        if (this.mainToken) return this.mainToken;
        let pU = new hU,
          {
            pos: aU,
            p: EU
          } = UU;
        return pU.start = aU, pU.end = Math.min(aU + 1, EU.stream.end), pU.value = aU == EU.stream.end ? EU.parser.eofTerm : 0, pU
      }
      updateCachedToken(UU, pU, aU) {
        let EU = this.stream.clipPos(aU.pos);
        if (pU.token(this.stream.reset(EU, UU), aU), UU.value > -1) {
          let {
            parser: pU
          } = aU.p;
          for (let EU = 0; EU < pU.specialized.length; EU++)
            if (pU.specialized[EU] == UU.value) {
              let cU = pU.specializers[EU](this.stream.read(UU.start, UU.end), aU);
              if (cU >= 0 && aU.p.parser.dialect.allows(cU >> 1)) {
                0 == (1 & cU) ? UU.value = cU >> 1 : UU.extended = cU >> 1;
                break
              }
            }
        } else UU.value = 0, UU.end = this.stream.clipPos(EU + 1)
      }
      putAction(UU, pU, aU, EU) {
        for (let cU = 0; cU < EU; cU += 3)
          if (this.actions[cU] == UU) return EU;
        return this.actions[EU++] = UU, this.actions[EU++] = pU, this.actions[EU++] = aU, EU
      }
      addActions(UU, pU, aU, EU) {
        let {
          state: cU
        } = UU, {
          parser: XU
        } = UU.p, {
          data: dU
        } = XU;
        for (let HU = 0; HU < 2; HU++)
          for (let UU = XU.stateSlot(cU, HU ? 2 : 1);; UU += 3) {
            if (65535 == dU[UU]) {
              if (1 != dU[UU + 1]) {
                0 == EU && 2 == dU[UU + 1] && (EU = this.putAction(IU(dU, UU + 2), pU, aU, EU));
                break
              }
              UU = IU(dU, UU + 2)
            }
            dU[UU] == pU && (EU = this.putAction(IU(dU, UU + 1), pU, aU, EU))
          }
        return EU
      }
    }
    class qU {
      constructor(UU, pU, aU, EU) {
        this.parser = UU, this.input = pU, this.LA = EU, this.recovering = 0, this.nextStackID = 9812, this.minStackPos = 0, this.reused = [], this.stoppedAt = null, this.lastBigReductionStart = -1, this.lastBigReductionSize = 0, this.bigReductionCount = 0, this.stream = new vU(pU, EU), this.tokens = new WU(UU, this.stream), this.topTerm = UU.top[1];
        let {
          from: XU
        } = EU[0];
        this.stacks = [cU.start(this, UU.top[0], XU)], this.fragments = aU.length && this.stream.end - XU > 4 * UU.bufferLength ? new fU(aU, UU.nodeSet) : null
      }
      get parsedPos() {
        return this.minStackPos
      }
      advance() {
        let UU, pU, aU = this.stacks,
          EU = this.minStackPos,
          cU = this.stacks = [];
        if (this.bigReductionCount > 300 && 1 == aU.length) {
          let [UU] = aU;
          for (; UU.forceReduce() && UU.stack.length && UU.stack[UU.stack.length - 2] >= this.lastBigReductionStart;);
          this.bigReductionCount = this.lastBigReductionSize = 0
        }
        for (let XU = 0; XU < aU.length; XU++) {
          let dU = aU[XU];
          for (;;) {
            if (this.tokens.mainToken = null, dU.pos > EU) cU.push(dU);
            else {
              if (this.advanceStack(dU, cU, aU)) continue;
              {
                UU || (UU = [], pU = []), UU.push(dU);
                let aU = this.tokens.getMainToken(dU);
                pU.push(aU.value, aU.end)
              }
            }
            break
          }
        }
        if (!cU.length) {
          let pU = UU && ZU(UU);
          if (pU) return CU && console.log("Finish with " + this.stackID(pU)), this.stackToTree(pU);
          if (this.parser.strict) throw CU && UU && console.log("Stuck with token " + (this.tokens.mainToken ? this.parser.getName(this.tokens.mainToken.value) : "none")), new SyntaxError("No parse at " + EU);
          this.recovering || (this.recovering = 5)
        }
        if (this.recovering && UU) {
          let aU = null != this.stoppedAt && UU[0].pos > this.stoppedAt ? UU[0] : this.runRecovery(UU, pU, cU);
          if (aU) return CU && console.log("Force-finish " + this.stackID(aU)), this.stackToTree(aU.forceAll())
        }
        if (this.recovering) {
          let UU = 1 == this.recovering ? 1 : 3 * this.recovering;
          if (cU.length > UU)
            for (cU.sort(((UU, pU) => pU.score - UU.score)); cU.length > UU;) cU.pop();
          cU.some((UU => UU.reducePos > EU)) && this.recovering--
        } else if (cU.length > 1) {
          UU: for (let UU = 0; UU < cU.length - 1; UU++) {
            let pU = cU[UU];
            for (let aU = UU + 1; aU < cU.length; aU++) {
              let EU = cU[aU];
              if (pU.sameState(EU) || pU.buffer.length > 500 && EU.buffer.length > 500) {
                if (!((pU.score - EU.score || pU.buffer.length - EU.buffer.length) > 0)) {
                  cU.splice(UU--, 1);
                  continue UU
                }
                cU.splice(aU--, 1)
              }
            }
          }
          cU.length > 12 && (cU.sort(((UU, pU) => pU.score - UU.score)), cU.splice(12, cU.length - 12))
        }
        this.minStackPos = cU[0].pos;
        for (let XU = 1; XU < cU.length; XU++) cU[XU].pos < this.minStackPos && (this.minStackPos = cU[XU].pos);
        return null
      }
      stopAt(UU) {
        if (null != this.stoppedAt && this.stoppedAt < UU) throw new RangeError("Can't move stoppedAt forward");
        this.stoppedAt = UU
      }
      advanceStack(UU, pU, aU) {
        let cU = UU.pos,
          {
            parser: XU
          } = this,
          dU = CU ? this.stackID(UU) + " -> " : "";
        if (null != this.stoppedAt && cU > this.stoppedAt) return UU.forceReduce() ? UU : null;
        if (this.fragments) {
          let pU = UU.curContext && UU.curContext.tracker.strict,
            aU = pU ? UU.curContext.hash : 0;
          for (let HU = this.fragments.nodeAt(cU); HU;) {
            let cU = this.parser.nodeSet.types[HU.type.id] == HU.type ? XU.getGoto(UU.state, HU.type.id) : -1;
            if (cU > -1 && HU.length && (!pU || (HU.prop(EU.i.contextHash) || 0) == aU)) return UU.useNode(HU, cU), CU && console.log(dU + this.stackID(UU) + ` (via reuse of ${XU.getName(HU.type.id)})`), !0;
            if (!(HU instanceof EU.s) || 0 == HU.children.length || HU.positions[0] > 0) break;
            let sU = HU.children[0];
            if (!(sU instanceof EU.s && 0 == HU.positions[0])) break;
            HU = sU
          }
        }
        let HU = XU.stateSlot(UU.state, 4);
        if (HU > 0) return UU.reduce(HU), CU && console.log(dU + this.stackID(UU) + ` (via always-reduce ${XU.getName(65535&HU)})`), !0;
        if (UU.stack.length >= 8400)
          for (; UU.stack.length > 6e3 && UU.forceReduce(););
        let sU = this.tokens.getActions(UU);
        for (let EU = 0; EU < sU.length;) {
          let HU = sU[EU++],
            hU = sU[EU++],
            DU = sU[EU++],
            vU = EU == sU.length || !aU,
            AU = vU ? UU : UU.split(),
            nU = this.tokens.mainToken;
          if (AU.apply(HU, hU, nU ? nU.start : AU.pos, DU), CU && console.log(dU + this.stackID(AU) + ` (via ${0==(65536&HU)?"shift":`reduce of ${XU.getName(65535&HU)}`} for ${XU.getName(hU)} @ ${cU}${AU==UU?"":", split"})`), vU) return !0;
          AU.pos > cU ? pU.push(AU) : aU.push(AU)
        }
        return !1
      }
      advanceFully(UU, pU) {
        let aU = UU.pos;
        for (;;) {
          if (!this.advanceStack(UU, null, null)) return !1;
          if (UU.pos > aU) return lU(UU, pU), !0
        }
      }
      runRecovery(UU, pU, aU) {
        let EU = null,
          cU = !1;
        for (let XU = 0; XU < UU.length; XU++) {
          let dU = UU[XU],
            HU = pU[XU << 1],
            sU = pU[1 + (XU << 1)],
            hU = CU ? this.stackID(dU) + " -> " : "";
          if (dU.deadEnd) {
            if (cU) continue;
            if (cU = !0, dU.restart(), CU && console.log(hU + this.stackID(dU) + " (restarted)"), this.advanceFully(dU, aU)) continue
          }
          let DU = dU.split(),
            vU = hU;
          for (let UU = 0; UU < 10 && DU.forceReduce(); UU++) {
            if (CU && console.log(vU + this.stackID(DU) + " (via force-reduce)"), this.advanceFully(DU, aU)) break;
            CU && (vU = this.stackID(DU) + " -> ")
          }
          for (let UU of dU.recoverByInsert(HU)) CU && console.log(hU + this.stackID(UU) + " (via recover-insert)"), this.advanceFully(UU, aU);
          this.stream.end > dU.pos ? (sU == dU.pos && (sU++, HU = 0), dU.recoverByDelete(HU, sU), CU && console.log(hU + this.stackID(dU) + ` (via recover-delete ${this.parser.getName(HU)})`), lU(dU, aU)) : (!EU || EU.score < DU.score) && (EU = DU)
        }
        return EU
      }
      stackToTree(UU) {
        return UU.close(), EU.s.build({
          buffer: HU.create(UU),
          nodeSet: this.parser.nodeSet,
          topID: this.topTerm,
          maxBufferLength: this.parser.bufferLength,
          reused: this.reused,
          start: this.LA[0].from,
          length: UU.pos - this.LA[0].from,
          minRepeatType: this.parser.minRepeatTerm
        })
      }
      stackID(UU) {
        let pU = (rU || (rU = new WeakMap)).get(UU);
        return pU || rU.set(UU, pU = String.fromCodePoint(this.nextStackID++)), pU + UU
      }
    }

    function lU(UU, pU) {
      for (let aU = 0; aU < pU.length; aU++) {
        let EU = pU[aU];
        if (EU.pos == UU.pos && EU.sameState(UU)) return void(pU[aU].score < UU.score && (pU[aU] = UU))
      }
      pU.push(UU)
    }
    class RU {
      constructor(UU, pU, aU) {
        this.source = UU, this.flags = pU, this.disabled = aU
      }
      allows(UU) {
        return !this.disabled || 0 == this.disabled[UU]
      }
    }
    const FU = UU => UU;
    class PU extends EU.o {
      constructor(UU) {
        if (super(), this.wrappers = [], 14 != UU.version) throw new RangeError(`Parser version (${UU.version}) doesn't match runtime version (14)`);
        let pU = UU.nodeNames.split(" ");
        this.minRepeatTerm = pU.length;
        for (let EU = 0; EU < UU.repeatNodeCount; EU++) pU.push("");
        let aU = Object.keys(UU.topRules).map((pU => UU.topRules[pU][1])),
          cU = [];
        for (let EU = 0; EU < pU.length; EU++) cU.push([]);

        function XU(UU, pU, aU) {
          cU[UU].push([pU, pU.deserialize(String(aU))])
        }
        if (UU.nodeProps)
          for (let HU of UU.nodeProps) {
            let UU = HU[0];
            "string" == typeof UU && (UU = EU.i[UU]);
            for (let pU = 1; pU < HU.length;) {
              let aU = HU[pU++];
              if (aU >= 0) XU(aU, UU, HU[pU++]);
              else {
                let EU = HU[pU + -aU];
                for (let cU = -aU; cU > 0; cU--) XU(HU[pU++], UU, EU);
                pU++
              }
            }
          }
        this.nodeSet = new EU.l(pU.map(((pU, XU) => EU.m.define({
          name: XU >= this.minRepeatTerm ? void 0 : pU,
          id: XU,
          props: cU[XU],
          top: aU.indexOf(XU) > -1,
          error: 0 == XU,
          skipped: UU.skippedNodes && UU.skippedNodes.indexOf(XU) > -1
        })))), UU.propSources && (this.nodeSet = this.nodeSet.extend(...UU.propSources)), this.strict = !1, this.bufferLength = EU.c;
        let dU = sU(UU.tokenData);
        this.context = UU.context, this.specializerSpecs = UU.specialized || [], this.specialized = new Uint16Array(this.specializerSpecs.length);
        for (let EU = 0; EU < this.specializerSpecs.length; EU++) this.specialized[EU] = this.specializerSpecs[EU].term;
        this.specializers = this.specializerSpecs.map(xU), this.states = sU(UU.states, Uint32Array), this.data = sU(UU.stateData), this.goto = sU(UU.goto), this.maxTerm = UU.maxTerm, this.tokenizers = UU.tokenizers.map((UU => "number" == typeof UU ? new AU(dU, UU) : UU)), this.topRules = UU.topRules, this.dialects = UU.dialects || {}, this.dynamicPrecedences = UU.dynamicPrecedences || null, this.tokenPrecTable = UU.tokenPrec, this.termNames = UU.termNames || null, this.maxNode = this.nodeSet.types.length - 1, this.dialect = this.parseDialect(), this.top = this.topRules[Object.keys(this.topRules)[0]]
      }
      createParse(UU, pU, aU) {
        let EU = new qU(this, UU, pU, aU);
        for (let cU of this.wrappers) EU = cU(EU, UU, pU, aU);
        return EU
      }
      getGoto(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          EU = this.goto;
        if (pU >= EU[0]) return -1;
        for (let cU = EU[pU + 1];;) {
          let pU = EU[cU++],
            XU = 1 & pU,
            dU = EU[cU++];
          if (XU && aU) return dU;
          for (let aU = cU + (pU >> 1); cU < aU; cU++)
            if (EU[cU] == UU) return dU;
          if (XU) return -1
        }
      }
      hasAction(UU, pU) {
        let aU = this.data;
        for (let EU = 0; EU < 2; EU++)
          for (let cU, XU = this.stateSlot(UU, EU ? 2 : 1);; XU += 3) {
            if (65535 == (cU = aU[XU])) {
              if (1 != aU[XU + 1]) {
                if (2 == aU[XU + 1]) return IU(aU, XU + 2);
                break
              }
              cU = aU[XU = IU(aU, XU + 2)]
            }
            if (cU == pU || 0 == cU) return IU(aU, XU + 1)
          }
        return 0
      }
      stateSlot(UU, pU) {
        return this.states[6 * UU + pU]
      }
      stateFlag(UU, pU) {
        return (this.stateSlot(UU, 0) & pU) > 0
      }
      validAction(UU, pU) {
        return !!this.allActions(UU, (UU => UU == pU || null))
      }
      allActions(UU, pU) {
        let aU = this.stateSlot(UU, 4),
          EU = aU ? pU(aU) : void 0;
        for (let cU = this.stateSlot(UU, 1); null == EU; cU += 3) {
          if (65535 == this.data[cU]) {
            if (1 != this.data[cU + 1]) break;
            cU = IU(this.data, cU + 2)
          }
          EU = pU(IU(this.data, cU + 1))
        }
        return EU
      }
      nextStates(UU) {
        let pU = [];
        for (let aU = this.stateSlot(UU, 1);; aU += 3) {
          if (65535 == this.data[aU]) {
            if (1 != this.data[aU + 1]) break;
            aU = IU(this.data, aU + 2)
          }
          if (0 == (1 & this.data[aU + 2])) {
            let UU = this.data[aU + 1];
            pU.some(((pU, aU) => 1 & aU && pU == UU)) || pU.push(this.data[aU], UU)
          }
        }
        return pU
      }
      configure(UU) {
        let pU = Object.assign(Object.create(PU.prototype), this);
        if (UU.props && (pU.nodeSet = this.nodeSet.extend(...UU.props)), UU.top) {
          let aU = this.topRules[UU.top];
          if (!aU) throw new RangeError(`Invalid top rule name ${UU.top}`);
          pU.top = aU
        }
        return UU.tokenizers && (pU.tokenizers = this.tokenizers.map((pU => {
          let aU = UU.tokenizers.find((UU => UU.from == pU));
          return aU ? aU.to : pU
        }))), UU.specializers && (pU.specializers = this.specializers.slice(), pU.specializerSpecs = this.specializerSpecs.map(((aU, EU) => {
          let cU = UU.specializers.find((UU => UU.from == aU.external));
          if (!cU) return aU;
          let XU = Object.assign(Object.assign({}, aU), {
            external: cU.to
          });
          return pU.specializers[EU] = xU(XU), XU
        }))), UU.contextTracker && (pU.context = UU.contextTracker), UU.dialect && (pU.dialect = this.parseDialect(UU.dialect)), null != UU.strict && (pU.strict = UU.strict), UU.wrap && (pU.wrappers = pU.wrappers.concat(UU.wrap)), null != UU.bufferLength && (pU.bufferLength = UU.bufferLength), pU
      }
      hasWrappers() {
        return this.wrappers.length > 0
      }
      getName(UU) {
        return this.termNames ? this.termNames[UU] : String(UU <= this.maxNode && this.nodeSet.types[UU].name || UU)
      }
      get eofTerm() {
        return this.maxNode + 1
      }
      get topNode() {
        return this.nodeSet.types[this.top[1]]
      }
      dynamicPrecedence(UU) {
        let pU = this.dynamicPrecedences;
        return null == pU ? 0 : pU[UU] || 0
      }
      parseDialect(UU) {
        let pU = Object.keys(this.dialects),
          aU = pU.map((() => !1));
        if (UU)
          for (let cU of UU.split(" ")) {
            let UU = pU.indexOf(cU);
            UU >= 0 && (aU[UU] = !0)
          }
        let EU = null;
        for (let cU = 0; cU < pU.length; cU++)
          if (!aU[cU])
            for (let UU, aU = this.dialects[pU[cU]]; 65535 != (UU = this.data[aU++]);)(EU || (EU = new Uint8Array(this.maxTerm + 1)))[UU] = 1;
        return new RU(UU, aU, EU)
      }
      static deserialize(UU) {
        return new PU(UU)
      }
    }

    function IU(UU, pU) {
      return UU[pU] | UU[pU + 1] << 16
    }

    function ZU(UU) {
      let pU = null;
      for (let aU of UU) {
        let UU = aU.p.stoppedAt;
        (aU.pos == aU.p.stream.end || null != UU && aU.pos > UU) && aU.p.parser.stateFlag(aU.state, 2) && (!pU || pU.score < aU.score) && (pU = aU)
      }
      return pU
    }

    function xU(UU) {
      if (UU.external) {
        let pU = UU.extend ? 1 : 0;
        return (aU, EU) => UU.external(aU, EU) << 1 | pU
      }
      return UU.get
    }
    var zU = aU(55748);
    const BU = [9, 10, 11, 12, 13, 32, 133, 160, 5760, 8192, 8193, 8194, 8195, 8196, 8197, 8198, 8199, 8200, 8201, 8202, 8232, 8233, 8239, 8287, 12288],
      uU = new class {
        constructor(UU) {
          this.start = UU.start, this.shift = UU.shift || FU, this.reduce = UU.reduce || FU, this.reuse = UU.reuse || FU, this.hash = UU.hash || (() => 0), this.strict = !1 !== UU.strict
        }
      }({
        start: !1,
        shift: (UU, pU) => 5 == pU || 6 == pU || 320 == pU ? UU : 321 == pU,
        strict: !1
      }),
      YU = new MU(((UU, pU) => {
        let {
          next: aU
        } = UU;
        (125 == aU || -1 == aU || pU.context) && UU.acceptToken(318)
      }), {
        contextual: !0,
        fallback: !0
      }),
      NU = new MU(((UU, pU) => {
        let aU, {
          next: EU
        } = UU;
        BU.indexOf(EU) > -1 || (47 != EU || 47 != (aU = UU.peek(1)) && 42 != aU) && (125 == EU || 59 == EU || -1 == EU || pU.context || UU.acceptToken(316))
      }), {
        contextual: !0
      }),
      LU = new MU(((UU, pU) => {
        91 != UU.next || pU.context || UU.acceptToken(317)
      }), {
        contextual: !0
      }),
      GU = new MU(((UU, pU) => {
        let {
          next: aU
        } = UU;
        if (43 == aU || 45 == aU) {
          if (UU.advance(), aU == UU.next) {
            UU.advance();
            let aU = !pU.context && pU.canShift(1);
            UU.acceptToken(aU ? 1 : 2)
          }
        } else 63 == aU && 46 == UU.peek(1) && (UU.advance(), UU.advance(), (UU.next < 48 || UU.next > 57) && UU.acceptToken(3))
      }), {
        contextual: !0
      });

    function SU(UU, pU) {
      return UU >= 65 && UU <= 90 || UU >= 97 && UU <= 122 || 95 == UU || UU >= 192 || !pU && UU >= 48 && UU <= 57
    }
    const iU = new MU(((UU, pU) => {
        if (60 != UU.next || !pU.dialectEnabled(0)) return;
        if (UU.advance(), 47 == UU.next) return;
        let aU = 0;
        for (; BU.indexOf(UU.next) > -1;) UU.advance(), aU++;
        if (SU(UU.next, !0)) {
          for (UU.advance(), aU++; SU(UU.next, !1);) UU.advance(), aU++;
          for (; BU.indexOf(UU.next) > -1;) UU.advance(), aU++;
          if (44 == UU.next) return;
          for (let pU = 0;; pU++) {
            if (7 == pU) {
              if (!SU(UU.next, !0)) return;
              break
            }
            if (UU.next != "extends".charCodeAt(pU)) break;
            UU.advance(), aU++
          }
        }
        UU.acceptToken(4, -aU)
      })),
      jU = (0, zU.h)({
        "get set async static": zU.o.modifier,
        "for while do if else switch try catch finally return throw break continue default case defer": zU.o.controlKeyword,
        "in of await yield void typeof delete instanceof as satisfies": zU.o.operatorKeyword,
        "let var const using function class extends": zU.o.definitionKeyword,
        "import export from": zU.o.moduleKeyword,
        "with debugger new": zU.o.keyword,
        TemplateString: zU.o.special(zU.o.string),
        super: zU.o.atom,
        BooleanLiteral: zU.o.bool,
        this: zU.o.self,
        null: zU.o.null,
        Star: zU.o.modifier,
        VariableName: zU.o.variableName,
        "CallExpression/VariableName TaggedTemplateExpression/VariableName": zU.o.function(zU.o.variableName),
        VariableDefinition: zU.o.definition(zU.o.variableName),
        Label: zU.o.labelName,
        PropertyName: zU.o.propertyName,
        PrivatePropertyName: zU.o.special(zU.o.propertyName),
        "CallExpression/MemberExpression/PropertyName": zU.o.function(zU.o.propertyName),
        "FunctionDeclaration/VariableDefinition": zU.o.function(zU.o.definition(zU.o.variableName)),
        "ClassDeclaration/VariableDefinition": zU.o.definition(zU.o.className),
        "NewExpression/VariableName": zU.o.className,
        PropertyDefinition: zU.o.definition(zU.o.propertyName),
        PrivatePropertyDefinition: zU.o.definition(zU.o.special(zU.o.propertyName)),
        UpdateOp: zU.o.updateOperator,
        "LineComment Hashbang": zU.o.lineComment,
        BlockComment: zU.o.blockComment,
        Number: zU.o.number,
        String: zU.o.string,
        Escape: zU.o.escape,
        ArithOp: zU.o.arithmeticOperator,
        LogicOp: zU.o.logicOperator,
        BitOp: zU.o.bitwiseOperator,
        CompareOp: zU.o.compareOperator,
        RegExp: zU.o.regexp,
        Equals: zU.o.definitionOperator,
        Arrow: zU.o.function(zU.o.punctuation),
        ": Spread": zU.o.punctuation,
        "( )": zU.o.paren,
        "[ ]": zU.o.squareBracket,
        "{ }": zU.o.brace,
        "InterpolationStart InterpolationEnd": zU.o.special(zU.o.brace),
        ".": zU.o.derefOperator,
        ", ;": zU.o.separator,
        "@": zU.o.meta,
        TypeName: zU.o.typeName,
        TypeDefinition: zU.o.definition(zU.o.typeName),
        "type enum interface implements namespace module declare": zU.o.definitionKeyword,
        "abstract global Privacy readonly override": zU.o.modifier,
        "is keyof unique infer asserts": zU.o.operatorKeyword,
        JSXAttributeValue: zU.o.attributeValue,
        JSXText: zU.o.content,
        "JSXStartTag JSXStartCloseTag JSXSelfCloseEndTag JSXEndTag": zU.o.angleBracket,
        "JSXIdentifier JSXNameSpacedName": zU.o.tagName,
        "JSXAttribute/JSXIdentifier JSXAttribute/JSXNameSpacedName": zU.o.attributeName,
        "JSXBuiltin/JSXIdentifier": zU.o.standard(zU.o.tagName)
      }),
      eU = {
        __proto__: null,
        export: 20,
        as: 25,
        from: 33,
        default: 36,
        async: 41,
        function: 42,
        in: 52,
        out: 55,
        const: 56,
        extends: 60,
        this: 64,
        true: 72,
        false: 72,
        null: 84,
        void: 88,
        typeof: 92,
        super: 108,
        new: 142,
        delete: 154,
        yield: 163,
        await: 167,
        class: 172,
        public: 235,
        private: 235,
        protected: 235,
        readonly: 237,
        instanceof: 256,
        satisfies: 259,
        import: 292,
        keyof: 349,
        unique: 353,
        infer: 359,
        asserts: 395,
        is: 397,
        abstract: 417,
        implements: 419,
        type: 421,
        let: 424,
        var: 426,
        using: 429,
        interface: 435,
        enum: 439,
        namespace: 445,
        module: 447,
        declare: 451,
        global: 455,
        defer: 471,
        for: 476,
        of: 485,
        while: 488,
        with: 492,
        do: 496,
        if: 500,
        else: 502,
        switch: 506,
        case: 512,
        try: 518,
        catch: 522,
        finally: 526,
        return: 530,
        throw: 534,
        break: 538,
        continue: 542,
        debugger: 546
      },
      QU = {
        __proto__: null,
        async: 129,
        get: 131,
        set: 133,
        declare: 195,
        public: 197,
        private: 197,
        protected: 197,
        static: 199,
        abstract: 201,
        override: 203,
        readonly: 209,
        accessor: 211,
        new: 401
      },
      tU = {
        __proto__: null,
        "<": 193
      },
      JU = PU.deserialize({
        version: 14,
        states: "$F|Q%TQlOOO%[QlOOO'_QpOOP(lO`OOO*zQ!0MxO'#CiO+RO#tO'#CjO+aO&jO'#CjO+oO#@ItO'#DaO.QQlO'#DgO.bQlO'#DrO%[QlO'#DzO0fQlO'#ESOOQ!0Lf'#E['#E[O1PQ`O'#EXOOQO'#Ep'#EpOOQO'#Il'#IlO1XQ`O'#GsO1dQ`O'#EoO1iQ`O'#EoO3hQ!0MxO'#JrO6[Q!0MxO'#JsO6uQ`O'#F]O6zQ,UO'#FtOOQ!0Lf'#Ff'#FfO7VO7dO'#FfO9XQMhO'#F|O9`Q`O'#F{OOQ!0Lf'#Js'#JsOOQ!0Lb'#Jr'#JrO9eQ`O'#GwOOQ['#K_'#K_O9pQ`O'#IYO9uQ!0LrO'#IZOOQ['#J`'#J`OOQ['#I_'#I_Q`QlOOQ`QlOOO9}Q!L^O'#DvO:UQlO'#EOO:]QlO'#EQO9kQ`O'#GsO:dQMhO'#CoO:rQ`O'#EnO:}Q`O'#EyO;hQMhO'#FeO;xQ`O'#GsOOQO'#K`'#K`O;}Q`O'#K`O<]Q`O'#G{O<]Q`O'#G|O<]Q`O'#HOO9kQ`O'#HRO=SQ`O'#HUO>kQ`O'#CeO>{Q`O'#HcO?TQ`O'#HiO?TQ`O'#HkO`QlO'#HmO?TQ`O'#HoO?TQ`O'#HrO?YQ`O'#HxO?_Q!0LsO'#IOO%[QlO'#IQO?jQ!0LsO'#ISO?uQ!0LsO'#IUO9uQ!0LrO'#IWO@QQ!0MxO'#CiOASQpO'#DlQOQ`OOO%[QlO'#EQOAjQ`O'#ETO:dQMhO'#EnOAuQ`O'#EnOBQQ!bO'#FeOOQ['#Cg'#CgOOQ!0Lb'#Dq'#DqOOQ!0Lb'#Jv'#JvO%[QlO'#JvOOQO'#Jy'#JyOOQO'#Ih'#IhOCQQpO'#EgOOQ!0Lb'#Ef'#EfOOQ!0Lb'#J}'#J}OC|Q!0MSO'#EgODWQpO'#EWOOQO'#Jx'#JxODlQpO'#JyOEyQpO'#EWODWQpO'#EgPFWO&2DjO'#CbPOOO)CD})CD}OOOO'#I`'#I`OFcO#tO,59UOOQ!0Lh,59U,59UOOOO'#Ia'#IaOFqO&jO,59UOGPQ!L^O'#DcOOOO'#Ic'#IcOGWO#@ItO,59{OOQ!0Lf,59{,59{OGfQlO'#IdOGyQ`O'#JtOIxQ!fO'#JtO+}QlO'#JtOJPQ`O,5:ROJgQ`O'#EpOJtQ`O'#KTOKPQ`O'#KSOKPQ`O'#KSOKXQ`O,5;^OK^Q`O'#KROOQ!0Ln,5:^,5:^OKeQlO,5:^OMcQ!0MxO,5:fONSQ`O,5:nONmQ!0LrO'#KQONtQ`O'#KPO9eQ`O'#KPO! YQ`O'#KPO! bQ`O,5;]O! gQ`O'#KPO!#lQ!fO'#JsOOQ!0Lh'#Ci'#CiO%[QlO'#ESO!$[Q!fO,5:sOOQS'#Jz'#JzOOQO-E<j-E<jO9kQ`O,5=_O!$rQ`O,5=_O!$wQlO,5;ZO!&zQMhO'#EkO!(eQ`O,5;ZO!(jQlO'#DyO!(tQpO,5;dO!(|QpO,5;dO%[QlO,5;dOOQ['#FT'#FTOOQ['#FV'#FVO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eOOQ['#FZ'#FZO!)[QlO,5;tOOQ!0Lf,5;y,5;yOOQ!0Lf,5;z,5;zOOQ!0Lf,5;|,5;|O%[QlO'#IpO!+_Q!0LrO,5<iO%[QlO,5;eO!&zQMhO,5;eO!+|QMhO,5;eO!-nQMhO'#E^O%[QlO,5;wOOQ!0Lf,5;{,5;{O!-uQ,UO'#FjO!.rQ,UO'#KXO!.^Q,UO'#KXO!.yQ,UO'#KXOOQO'#KX'#KXO!/_Q,UO,5<SOOOW,5<`,5<`O!/pQlO'#FvOOOW'#Io'#IoO7VO7dO,5<QO!/wQ,UO'#FxOOQ!0Lf,5<Q,5<QO!0hQ$IUO'#CyOOQ!0Lh'#C}'#C}O!0{O#@ItO'#DRO!1iQMjO,5<eO!1pQ`O,5<hO!3YQ(CWO'#GXO!3jQ`O'#GYO!3oQ`O'#GYO!5_Q(CWO'#G^O!6dQpO'#GbOOQO'#Gn'#GnO!,TQMhO'#GmOOQO'#Gp'#GpO!,TQMhO'#GoO!7VQ$IUO'#JlOOQ!0Lh'#Jl'#JlO!7aQ`O'#JkO!7oQ`O'#JjO!7wQ`O'#CuOOQ!0Lh'#C{'#C{O!8YQ`O'#C}OOQ!0Lh'#DV'#DVOOQ!0Lh'#DX'#DXO!8_Q`O,5<eO1SQ`O'#DZO!,TQMhO'#GPO!,TQMhO'#GRO!8gQ`O'#GTO!8lQ`O'#GUO!3oQ`O'#G[O!,TQMhO'#GaO<]Q`O'#JkO!8qQ`O'#EqO!9`Q`O,5<gOOQ!0Lb'#Cr'#CrO!9hQ`O'#ErO!:bQpO'#EsOOQ!0Lb'#KR'#KRO!:iQ!0LrO'#KaO9uQ!0LrO,5=cO`QlO,5>tOOQ['#Jh'#JhOOQ[,5>u,5>uOOQ[-E<]-E<]O!<hQ!0MxO,5:bO!:]QpO,5:`O!?RQ!0MxO,5:jO%[QlO,5:jO!AiQ!0MxO,5:lOOQO,5@z,5@zO!BYQMhO,5=_O!BhQ!0LrO'#JiO9`Q`O'#JiO!ByQ!0LrO,59ZO!CUQpO,59ZO!C^QMhO,59ZO:dQMhO,59ZO!CiQ`O,5;ZO!CqQ`O'#HbO!DVQ`O'#KdO%[QlO,5;}O!:]QpO,5<PO!D_Q`O,5=zO!DdQ`O,5=zO!DiQ`O,5=zO!DwQ`O,5=zO9uQ!0LrO,5=zO<]Q`O,5=jOOQO'#Cy'#CyO!EOQpO,5=gO!EWQMhO,5=hO!EcQ`O,5=jO!EhQ!bO,5=mO!EpQ`O'#K`O?YQ`O'#HWO9kQ`O'#HYO!EuQ`O'#HYO:dQMhO'#H[O!EzQ`O'#H[OOQ[,5=p,5=pO!FPQ`O'#H]O!FbQ`O'#CoO!FgQ`O,59PO!FqQ`O,59PO!HvQlO,59POOQ[,59P,59PO!IWQ!0LrO,59PO%[QlO,59PO!KcQlO'#HeOOQ['#Hf'#HfOOQ['#Hg'#HgO`QlO,5=}O!KyQ`O,5=}O`QlO,5>TO`QlO,5>VO!LOQ`O,5>XO`QlO,5>ZO!LTQ`O,5>^O!LYQlO,5>dOOQ[,5>j,5>jO%[QlO,5>jO9uQ!0LrO,5>lOOQ[,5>n,5>nO#!dQ`O,5>nOOQ[,5>p,5>pO#!dQ`O,5>pOOQ[,5>r,5>rO##QQpO'#D_O%[QlO'#JvO##sQpO'#JvO##}QpO'#DmO#$`QpO'#DmO#&qQlO'#DmO#&xQ`O'#JuO#'QQ`O,5:WO#'VQ`O'#EtO#'eQ`O'#KUO#'mQ`O,5;_O#'rQpO'#DmO#(PQpO'#EVOOQ!0Lf,5:o,5:oO%[QlO,5:oO#(WQ`O,5:oO?YQ`O,5;YO!CUQpO,5;YO!C^QMhO,5;YO:dQMhO,5;YO#(`Q`O,5@bO#(eQ07dO,5:sOOQO-E<f-E<fO#)kQ!0MSO,5;RODWQpO,5:rO#)uQpO,5:rODWQpO,5;RO!ByQ!0LrO,5:rOOQ!0Lb'#Ej'#EjOOQO,5;R,5;RO%[QlO,5;RO#*SQ!0LrO,5;RO#*_Q!0LrO,5;RO!CUQpO,5:rOOQO,5;X,5;XO#*mQ!0LrO,5;RPOOO'#I^'#I^P#+RO&2DjO,58|POOO,58|,58|OOOO-E<^-E<^OOQ!0Lh1G.p1G.pOOOO-E<_-E<_OOOO,59},59}O#+^Q!bO,59}OOOO-E<a-E<aOOQ!0Lf1G/g1G/gO#+cQ!fO,5?OO+}QlO,5?OOOQO,5?U,5?UO#+mQlO'#IdOOQO-E<b-E<bO#+zQ`O,5@`O#,SQ!fO,5@`O#,ZQ`O,5@nOOQ!0Lf1G/m1G/mO%[QlO,5@oO#,cQ`O'#IjOOQO-E<h-E<hO#,ZQ`O,5@nOOQ!0Lb1G0x1G0xOOQ!0Ln1G/x1G/xOOQ!0Ln1G0Y1G0YO%[QlO,5@lO#,wQ!0LrO,5@lO#-YQ!0LrO,5@lO#-aQ`O,5@kO9eQ`O,5@kO#-iQ`O,5@kO#-wQ`O'#ImO#-aQ`O,5@kOOQ!0Lb1G0w1G0wO!(tQpO,5:uO!)PQpO,5:uOOQS,5:w,5:wO#.iQdO,5:wO#.qQMhO1G2yO9kQ`O1G2yOOQ!0Lf1G0u1G0uO#/PQ!0MxO1G0uO#0UQ!0MvO,5;VOOQ!0Lh'#GW'#GWO#0rQ!0MzO'#JlO!$wQlO1G0uO#2}Q!fO'#JwO%[QlO'#JwO#3XQ`O,5:eOOQ!0Lh'#D_'#D_OOQ!0Lf1G1O1G1OO%[QlO1G1OOOQ!0Lf1G1f1G1fO#3^Q`O1G1OO#5rQ!0MxO1G1PO#5yQ!0MxO1G1PO#8aQ!0MxO1G1PO#8hQ!0MxO1G1PO#;OQ!0MxO1G1PO#=fQ!0MxO1G1PO#=mQ!0MxO1G1PO#=tQ!0MxO1G1PO#@[Q!0MxO1G1PO#@cQ!0MxO1G1PO#BpQ?MtO'#CiO#DkQ?MtO1G1`O#DrQ?MtO'#JsO#EVQ!0MxO,5?[OOQ!0Lb-E<n-E<nO#GdQ!0MxO1G1PO#HaQ!0MzO1G1POOQ!0Lf1G1P1G1PO#IdQMjO'#J|O#InQ`O,5:xO#IsQ!0MxO1G1cO#JgQ,UO,5<WO#JoQ,UO,5<XO#JwQ,UO'#FoO#K`Q`O'#FnOOQO'#KY'#KYOOQO'#In'#InO#KeQ,UO1G1nOOQ!0Lf1G1n1G1nOOOW1G1y1G1yO#KvQ?MtO'#JrO#LQQ`O,5<bO!)[QlO,5<bOOOW-E<m-E<mOOQ!0Lf1G1l1G1lO#LVQpO'#KXOOQ!0Lf,5<d,5<dO#L_QpO,5<dO#LdQMhO'#DTOOOO'#Ib'#IbO#LkO#@ItO,59mOOQ!0Lh,59m,59mO%[QlO1G2PO!8lQ`O'#IrO#LvQ`O,5<zOOQ!0Lh,5<w,5<wO!,TQMhO'#IuO#MdQMjO,5=XO!,TQMhO'#IwO#NVQMjO,5=ZO!&zQMhO,5=]OOQO1G2S1G2SO#NaQ!dO'#CrO#NtQ(CWO'#ErO$ |QpO'#GbO$!dQ!dO,5<sO$!kQ`O'#K[O9eQ`O'#K[O$!yQ`O,5<uO$#aQ!dO'#C{O!,TQMhO,5<tO$#kQ`O'#GZO$$PQ`O,5<tO$$UQ!dO'#GWO$$cQ!dO'#K]O$$mQ`O'#K]O!&zQMhO'#K]O$$rQ`O,5<xO$$wQlO'#JvO$%RQpO'#GcO#$`QpO'#GcO$%dQ`O'#GgO!3oQ`O'#GkO$%iQ!0LrO'#ItO$%tQpO,5<|OOQ!0Lp,5<|,5<|O$%{QpO'#GcO$&YQpO'#GdO$&kQpO'#GdO$&pQMjO,5=XO$'QQMjO,5=ZOOQ!0Lh,5=^,5=^O!,TQMhO,5@VO!,TQMhO,5@VO$'bQ`O'#IyO$'vQ`O,5@UO$(OQ`O,59aOOQ!0Lh,59i,59iO$(TQ`O,5@VO$)TQ$IYO,59uOOQ!0Lh'#Jp'#JpO$)vQMjO,5<kO$*iQMjO,5<mO@zQ`O,5<oOOQ!0Lh,5<p,5<pO$*sQ`O,5<vO$*xQMjO,5<{O$+YQ`O'#KPO!$wQlO1G2RO$+_Q`O1G2RO9eQ`O'#KSO9eQ`O'#EtO%[QlO'#EtO9eQ`O'#I{O$+dQ!0LrO,5@{OOQ[1G2}1G2}OOQ[1G4`1G4`OOQ!0Lf1G/|1G/|OOQ!0Lf1G/z1G/zO$-fQ!0MxO1G0UOOQ[1G2y1G2yO!&zQMhO1G2yO%[QlO1G2yO#.tQ`O1G2yO$/jQMhO'#EkOOQ!0Lb,5@T,5@TO$/wQ!0LrO,5@TOOQ[1G.u1G.uO!ByQ!0LrO1G.uO!CUQpO1G.uO!C^QMhO1G.uO$0YQ`O1G0uO$0_Q`O'#CiO$0jQ`O'#KeO$0rQ`O,5=|O$0wQ`O'#KeO$0|Q`O'#KeO$1[Q`O'#JRO$1jQ`O,5AOO$1rQ!fO1G1iOOQ!0Lf1G1k1G1kO9kQ`O1G3fO@zQ`O1G3fO$1yQ`O1G3fO$2OQ`O1G3fO!DiQ`O1G3fO9uQ!0LrO1G3fOOQ[1G3f1G3fO!EcQ`O1G3UO!&zQMhO1G3RO$2TQ`O1G3ROOQ[1G3S1G3SO!&zQMhO1G3SO$2YQ`O1G3SO$2bQpO'#HQOOQ[1G3U1G3UO!6_QpO'#I}O!EhQ!bO1G3XOOQ[1G3X1G3XOOQ[,5=r,5=rO$2jQMhO,5=tO9kQ`O,5=tO$%dQ`O,5=vO9`Q`O,5=vO!CUQpO,5=vO!C^QMhO,5=vO:dQMhO,5=vO$2xQ`O'#KcO$3TQ`O,5=wOOQ[1G.k1G.kO$3YQ!0LrO1G.kO@zQ`O1G.kO$3eQ`O1G.kO9uQ!0LrO1G.kO$5mQ!fO,5AQO$5zQ`O,5AQO9eQ`O,5AQO$6VQlO,5>PO$6^Q`O,5>POOQ[1G3i1G3iO`QlO1G3iOOQ[1G3o1G3oOOQ[1G3q1G3qO?TQ`O1G3sO$6cQlO1G3uO$:gQlO'#HtOOQ[1G3x1G3xO$:tQ`O'#HzO?YQ`O'#H|OOQ[1G4O1G4OO$:|QlO1G4OO9uQ!0LrO1G4UOOQ[1G4W1G4WOOQ!0Lb'#G_'#G_O9uQ!0LrO1G4YO9uQ!0LrO1G4[O$?TQ`O,5@bO!)[QlO,5;`O9eQ`O,5;`O?YQ`O,5:XO!)[QlO,5:XO!CUQpO,5:XO$?YQ?MtO,5:XOOQO,5;`,5;`O$?dQpO'#IeO$?zQ`O,5@aOOQ!0Lf1G/r1G/rO$@SQpO'#IkO$@^Q`O,5@pOOQ!0Lb1G0y1G0yO#$`QpO,5:XOOQO'#Ig'#IgO$@fQpO,5:qOOQ!0Ln,5:q,5:qO#(ZQ`O1G0ZOOQ!0Lf1G0Z1G0ZO%[QlO1G0ZOOQ!0Lf1G0t1G0tO?YQ`O1G0tO!CUQpO1G0tO!C^QMhO1G0tOOQ!0Lb1G5|1G5|O!ByQ!0LrO1G0^OOQO1G0m1G0mO%[QlO1G0mO$@mQ!0LrO1G0mO$@xQ!0LrO1G0mO!CUQpO1G0^ODWQpO1G0^O$AWQ!0LrO1G0mOOQO1G0^1G0^O$AlQ!0MxO1G0mPOOO-E<[-E<[POOO1G.h1G.hOOOO1G/i1G/iO$AvQ!bO,5<iO$BOQ!fO1G4jOOQO1G4p1G4pO%[QlO,5?OO$BYQ`O1G5zO$BbQ`O1G6YO$BjQ!fO1G6ZO9eQ`O,5?UO$BtQ!0MxO1G6WO%[QlO1G6WO$CUQ!0LrO1G6WO$CgQ`O1G6VO$CgQ`O1G6VO9eQ`O1G6VO$CoQ`O,5?XO9eQ`O,5?XOOQO,5?X,5?XO$DTQ`O,5?XO$+YQ`O,5?XOOQO-E<k-E<kOOQS1G0a1G0aOOQS1G0c1G0cO#.lQ`O1G0cOOQ[7+(e7+(eO!&zQMhO7+(eO%[QlO7+(eO$DcQ`O7+(eO$DnQMhO7+(eO$D|Q!0MzO,5=XO$GXQ!0MzO,5=ZO$IdQ!0MzO,5=XO$KuQ!0MzO,5=ZO$NWQ!0MzO,59uO%!]Q!0MzO,5<kO%$hQ!0MzO,5<mO%&sQ!0MzO,5<{OOQ!0Lf7+&a7+&aO%)UQ!0MxO7+&aO%)xQlO'#IfO%*VQ`O,5@cO%*_Q!fO,5@cOOQ!0Lf1G0P1G0PO%*iQ`O7+&jOOQ!0Lf7+&j7+&jO%*nQ?MtO,5:fO%[QlO7+&zO%*xQ?MtO,5:bO%+VQ?MtO,5:jO%+aQ?MtO,5:lO%+kQMhO'#IiO%+uQ`O,5@hOOQ!0Lh1G0d1G0dOOQO1G1r1G1rOOQO1G1s1G1sO%+}Q!jO,5<ZO!)[QlO,5<YOOQO-E<l-E<lOOQ!0Lf7+'Y7+'YOOOW7+'e7+'eOOOW1G1|1G1|O%,YQ`O1G1|OOQ!0Lf1G2O1G2OOOOO,59o,59oO%,_Q!dO,59oOOOO-E<`-E<`OOQ!0Lh1G/X1G/XO%,fQ!0MxO7+'kOOQ!0Lh,5?^,5?^O%-YQMhO1G2fP%-aQ`O'#IrPOQ!0Lh-E<p-E<pO%-}QMjO,5?aOOQ!0Lh-E<s-E<sO%.pQMjO,5?cOOQ!0Lh-E<u-E<uO%.zQ!dO1G2wO%/RQ!dO'#CrO%/iQMhO'#KSO$$wQlO'#JvOOQ!0Lh1G2_1G2_O%/sQ`O'#IqO%0[Q`O,5@vO%0[Q`O,5@vO%0dQ`O,5@vO%0oQ`O,5@vOOQO1G2a1G2aO%0}QMjO1G2`O$+YQ`O'#K[O!,TQMhO1G2`O%1_Q(CWO'#IsO%1lQ`O,5@wO!&zQMhO,5@wO%1tQ!dO,5@wOOQ!0Lh1G2d1G2dO%4UQ!fO'#CiO%4`Q`O,5=POOQ!0Lb,5<},5<}O%4hQpO,5<}OOQ!0Lb,5=O,5=OOCwQ`O,5<}O%4sQpO,5<}OOQ!0Lb,5=R,5=RO$+YQ`O,5=VOOQO,5?`,5?`OOQO-E<r-E<rOOQ!0Lp1G2h1G2hO#$`QpO,5<}O$$wQlO,5=PO%5RQ`O,5=OO%5^QpO,5=OO!,TQMhO'#IuO%6WQMjO1G2sO!,TQMhO'#IwO%6yQMjO1G2uO%7TQMjO1G5qO%7_QMjO1G5qOOQO,5?e,5?eOOQO-E<w-E<wOOQO1G.{1G.{O!,TQMhO1G5qO!,TQMhO1G5qO!:]QpO,59wO%[QlO,59wOOQ!0Lh,5<j,5<jO%7lQ`O1G2ZO!,TQMhO1G2bO%7qQ!0MxO7+'mOOQ!0Lf7+'m7+'mO!$wQlO7+'mO%8eQ`O,5;`OOQ!0Lb,5?g,5?gOOQ!0Lb-E<y-E<yO%8jQ!dO'#K^O#(ZQ`O7+(eO4UQ!fO7+(eO$DfQ`O7+(eO%8tQ!0MvO'#CiO%9XQ!0MvO,5=SO%9lQ`O,5=SO%9tQ`O,5=SOOQ!0Lb1G5o1G5oOOQ[7+$a7+$aO!ByQ!0LrO7+$aO!CUQpO7+$aO!$wQlO7+&aO%9yQ`O'#JQO%:bQ`O,5APOOQO1G3h1G3hO9kQ`O,5APO%:bQ`O,5APO%:jQ`O,5APOOQO,5?m,5?mOOQO-E=P-E=POOQ!0Lf7+'T7+'TO%:oQ`O7+)QO9uQ!0LrO7+)QO9kQ`O7+)QO@zQ`O7+)QO%:tQ`O7+)QOOQ[7+)Q7+)QOOQ[7+(p7+(pO%:yQ!0MvO7+(mO!&zQMhO7+(mO!E^Q`O7+(nOOQ[7+(n7+(nO!&zQMhO7+(nO%;TQ`O'#KbO%;`Q`O,5=lOOQO,5?i,5?iOOQO-E<{-E<{OOQ[7+(s7+(sO%<rQpO'#HZOOQ[1G3`1G3`O!&zQMhO1G3`O%[QlO1G3`O%<yQ`O1G3`O%=UQMhO1G3`O9uQ!0LrO1G3bO$%dQ`O1G3bO9`Q`O1G3bO!CUQpO1G3bO!C^QMhO1G3bO%=dQ`O'#JPO%=xQ`O,5@}O%>QQpO,5@}OOQ!0Lb1G3c1G3cOOQ[7+$V7+$VO@zQ`O7+$VO9uQ!0LrO7+$VO%>]Q`O7+$VO%[QlO1G6lO%[QlO1G6mO%>bQ!0LrO1G6lO%>lQlO1G3kO%>sQ`O1G3kO%>xQlO1G3kOOQ[7+)T7+)TO9uQ!0LrO7+)_O`QlO7+)aOOQ['#Kh'#KhOOQ['#JS'#JSO%?PQlO,5>`OOQ[,5>`,5>`O%[QlO'#HuO%?^Q`O'#HwOOQ[,5>f,5>fO9eQ`O,5>fOOQ[,5>h,5>hOOQ[7+)j7+)jOOQ[7+)p7+)pOOQ[7+)t7+)tOOQ[7+)v7+)vO%?cQpO1G5|O%?}Q?MtO1G0zO%@XQ`O1G0zOOQO1G/s1G/sO%@dQ?MtO1G/sO?YQ`O1G/sO!)[QlO'#DmOOQO,5?P,5?POOQO-E<c-E<cOOQO,5?V,5?VOOQO-E<i-E<iO!CUQpO1G/sOOQO-E<e-E<eOOQ!0Ln1G0]1G0]OOQ!0Lf7+%u7+%uO#(ZQ`O7+%uOOQ!0Lf7+&`7+&`O?YQ`O7+&`O!CUQpO7+&`OOQO7+%x7+%xO$AlQ!0MxO7+&XOOQO7+&X7+&XO%[QlO7+&XO%@nQ!0LrO7+&XO!ByQ!0LrO7+%xO!CUQpO7+%xO%@yQ!0LrO7+&XO%AXQ!0MxO7++rO%[QlO7++rO%AiQ`O7++qO%AiQ`O7++qOOQO1G4s1G4sO9eQ`O1G4sO%AqQ`O1G4sOOQS7+%}7+%}O#(ZQ`O<<LPO4UQ!fO<<LPO%BPQ`O<<LPOOQ[<<LP<<LPO!&zQMhO<<LPO%[QlO<<LPO%BXQ`O<<LPO%BdQ!0MzO,5?aO%DoQ!0MzO,5?cO%FzQ!0MzO1G2`O%I]Q!0MzO1G2sO%KhQ!0MzO1G2uO%MsQ!fO,5?QO%[QlO,5?QOOQO-E<d-E<dO%M}Q`O1G5}OOQ!0Lf<<JU<<JUO%NVQ?MtO1G0uO&!^Q?MtO1G1PO&!eQ?MtO1G1PO&$fQ?MtO1G1PO&$mQ?MtO1G1PO&&nQ?MtO1G1PO&(oQ?MtO1G1PO&(vQ?MtO1G1PO&(}Q?MtO1G1PO&+OQ?MtO1G1PO&+VQ?MtO1G1PO&+^Q!0MxO<<JfO&-UQ?MtO1G1PO&.RQ?MvO1G1PO&/UQ?MvO'#JlO&1[Q?MtO1G1cO&1iQ?MtO1G0UO&1sQMjO,5?TOOQO-E<g-E<gO!)[QlO'#FqOOQO'#KZ'#KZOOQO1G1u1G1uO&1}Q`O1G1tO&2SQ?MtO,5?[OOOW7+'h7+'hOOOO1G/Z1G/ZO&2^Q!dO1G4xOOQ!0Lh7+(Q7+(QP!&zQMhO,5?^O!,TQMhO7+(cO&2eQ`O,5?]O9eQ`O,5?]O$+YQ`O,5?]OOQO-E<o-E<oO&2sQ`O1G6bO&2sQ`O1G6bO&2{Q`O1G6bO&3WQMjO7+'zO&3hQ!dO,5?_O&3rQ`O,5?_O!&zQMhO,5?_OOQO-E<q-E<qO&3wQ!dO1G6cO&4RQ`O1G6cO&4ZQ`O1G2kO!&zQMhO1G2kOOQ!0Lb1G2i1G2iOOQ!0Lb1G2j1G2jO%4hQpO1G2iO!CUQpO1G2iOCwQ`O1G2iOOQ!0Lb1G2q1G2qO&4`QpO1G2iO&4nQ`O1G2kO$+YQ`O1G2jOCwQ`O1G2jO$$wQlO1G2kO&4vQ`O1G2jO&5jQMjO,5?aOOQ!0Lh-E<t-E<tO&6]QMjO,5?cOOQ!0Lh-E<v-E<vO!,TQMhO7++]O&6gQMjO7++]O&6qQMjO7++]OOQ!0Lh1G/c1G/cO&7OQ`O1G/cOOQ!0Lh7+'u7+'uO&7TQMjO7+'|O&7eQ!0MxO<<KXOOQ!0Lf<<KX<<KXO&8XQ`O1G0zO!&zQMhO'#IzO&8^Q`O,5@xO&:`Q!fO<<LPO!&zQMhO1G2nO&:gQ!0LrO1G2nOOQ[<<G{<<G{O!ByQ!0LrO<<G{O&:xQ!0MxO<<I{OOQ!0Lf<<I{<<I{OOQO,5?l,5?lO&;lQ`O,5?lO&;qQ`O,5?lOOQO-E=O-E=OO&<PQ`O1G6kO&<PQ`O1G6kO9kQ`O1G6kO@zQ`O<<LlOOQ[<<Ll<<LlO&<XQ`O<<LlO9uQ!0LrO<<LlO9kQ`O<<LlOOQ[<<LX<<LXO%:yQ!0MvO<<LXOOQ[<<LY<<LYO!E^Q`O<<LYO&<^QpO'#I|O&<iQ`O,5@|O!)[QlO,5@|OOQ[1G3W1G3WOOQO'#JO'#JOO9uQ!0LrO'#JOO&<qQpO,5=uOOQ[,5=u,5=uO&<xQpO'#EgO&=PQpO'#GeO&=UQ`O7+(zO&=ZQ`O7+(zOOQ[7+(z7+(zO!&zQMhO7+(zO%[QlO7+(zO&=cQ`O7+(zOOQ[7+(|7+(|O9uQ!0LrO7+(|O$%dQ`O7+(|O9`Q`O7+(|O!CUQpO7+(|O&=nQ`O,5?kOOQO-E<}-E<}OOQO'#H^'#H^O&=yQ`O1G6iO9uQ!0LrO<<GqOOQ[<<Gq<<GqO@zQ`O<<GqO&>RQ`O7+,WO&>WQ`O7+,XO%[QlO7+,WO%[QlO7+,XOOQ[7+)V7+)VO&>]Q`O7+)VO&>bQlO7+)VO&>iQ`O7+)VOOQ[<<Ly<<LyOOQ[<<L{<<L{OOQ[-E=Q-E=QOOQ[1G3z1G3zO&>nQ`O,5>aOOQ[,5>c,5>cO&>sQ`O1G4QO9eQ`O7+&fO!)[QlO7+&fOOQO7+%_7+%_O&>xQ?MtO1G6ZO?YQ`O7+%_OOQ!0Lf<<Ia<<IaOOQ!0Lf<<Iz<<IzO?YQ`O<<IzOOQO<<Is<<IsO$AlQ!0MxO<<IsO%[QlO<<IsOOQO<<Id<<IdO!ByQ!0LrO<<IdO&?SQ!0LrO<<IsO&?_Q!0MxO<= ^O&?oQ`O<= ]OOQO7+*_7+*_O9eQ`O7+*_OOQ[ANAkANAkO&?wQ!fOANAkO!&zQMhOANAkO#(ZQ`OANAkO4UQ!fOANAkO&@OQ`OANAkO%[QlOANAkO&@WQ!0MzO7+'zO&BiQ!0MzO,5?aO&DtQ!0MzO,5?cO&GPQ!0MzO7+'|O&IbQ!fO1G4lO&IlQ?MtO7+&aO&KpQ?MvO,5=XO&MwQ?MvO,5=ZO&NXQ?MvO,5=XO&NiQ?MvO,5=ZO&NyQ?MvO,59uO'#PQ?MvO,5<kO'%SQ?MvO,5<mO''hQ?MvO,5<{O')^Q?MtO7+'kO')kQ?MtO7+'mO')xQ`O,5<]OOQO7+'`7+'`OOQ!0Lh7+*d7+*dO')}QMjO<<K}OOQO1G4w1G4wO'*UQ`O1G4wO'*aQ`O1G4wO'*oQ`O7++|O'*oQ`O7++|O!&zQMhO1G4yO'*wQ!dO1G4yO'+RQ`O7++}O'+ZQ`O7+(VO'+fQ!dO7+(VOOQ!0Lb7+(T7+(TOOQ!0Lb7+(U7+(UO!CUQpO7+(TOCwQ`O7+(TO'+pQ`O7+(VO!&zQMhO7+(VO$+YQ`O7+(UO'+uQ`O7+(VOCwQ`O7+(UO'+}QMjO<<NwO!,TQMhO<<NwOOQ!0Lh7+$}7+$}O',XQ!dO,5?fOOQO-E<x-E<xO',cQ!0MvO7+(YO!&zQMhO7+(YOOQ[AN=gAN=gO9kQ`O1G5WOOQO1G5W1G5WO',sQ`O1G5WO',xQ`O7+,VO',xQ`O7+,VO9uQ!0LrOANBWO@zQ`OANBWOOQ[ANBWANBWO'-QQ`OANBWOOQ[ANAsANAsOOQ[ANAtANAtO'-VQ`O,5?hOOQO-E<z-E<zO'-bQ?MtO1G6hOOQO,5?j,5?jOOQO-E<|-E<|OOQ[1G3a1G3aO'-lQ`O,5=POOQ[<<Lf<<LfO!&zQMhO<<LfO&=UQ`O<<LfO'-qQ`O<<LfO%[QlO<<LfOOQ[<<Lh<<LhO9uQ!0LrO<<LhO$%dQ`O<<LhO9`Q`O<<LhO'-yQpO1G5VO'.UQ`O7+,TOOQ[AN=]AN=]O9uQ!0LrOAN=]OOQ[<= r<= rOOQ[<= s<= sO'.^Q`O<= rO'.cQ`O<= sOOQ[<<Lq<<LqO'.hQ`O<<LqO'.mQlO<<LqOOQ[1G3{1G3{O?YQ`O7+)lO'.tQ`O<<JQO'/PQ?MtO<<JQOOQO<<Hy<<HyOOQ!0LfAN?fAN?fOOQOAN?_AN?_O$AlQ!0MxOAN?_OOQOAN?OAN?OO%[QlOAN?_OOQO<<My<<MyOOQ[G27VG27VO!&zQMhOG27VO#(ZQ`OG27VO'/ZQ!fOG27VO4UQ!fOG27VO'/bQ`OG27VO'/jQ?MtO<<JfO'/wQ?MvO1G2`O'1mQ?MvO,5?aO'3pQ?MvO,5?cO'5sQ?MvO1G2sO'7vQ?MvO1G2uO'9yQ?MtO<<KXO':WQ?MtO<<I{OOQO1G1w1G1wO!,TQMhOANAiOOQO7+*c7+*cO':eQ`O7+*cO':pQ`O<= hO':xQ!dO7+*eOOQ!0Lb<<Kq<<KqO$+YQ`O<<KqOCwQ`O<<KqO';SQ`O<<KqO!&zQMhO<<KqOOQ!0Lb<<Ko<<KoO!CUQpO<<KoO';_Q!dO<<KqOOQ!0Lb<<Kp<<KpO';iQ`O<<KqO!&zQMhO<<KqO$+YQ`O<<KpO';nQMjOANDcO';xQ!0MvO<<KtOOQO7+*r7+*rO9kQ`O7+*rO'<YQ`O<= qOOQ[G27rG27rO9uQ!0LrOG27rO@zQ`OG27rO!)[QlO1G5SO'<bQ`O7+,SO'<jQ`O1G2kO&=UQ`OANBQOOQ[ANBQANBQO!&zQMhOANBQO'<oQ`OANBQOOQ[ANBSANBSO9uQ!0LrOANBSO$%dQ`OANBSOOQO'#H_'#H_OOQO7+*q7+*qOOQ[G22wG22wOOQ[ANE^ANE^OOQ[ANE_ANE_OOQ[ANB]ANB]O'<wQ`OANB]OOQ[<<MW<<MWO!)[QlOAN?lOOQOG24yG24yO$AlQ!0MxOG24yO#(ZQ`OLD,qOOQ[LD,qLD,qO!&zQMhOLD,qO'<|Q!fOLD,qO'=TQ?MvO7+'zO'>yQ?MvO,5?aO'@|Q?MvO,5?cO'CPQ?MvO7+'|O'DuQMjOG27TOOQO<<M}<<M}OOQ!0LbANA]ANA]O$+YQ`OANA]OCwQ`OANA]O'EVQ!dOANA]OOQ!0LbANAZANAZO'E^Q`OANA]O!&zQMhOANA]O'EiQ!dOANA]OOQ!0LbANA[ANA[OOQO<<N^<<N^OOQ[LD-^LD-^O9uQ!0LrOLD-^O'EsQ?MtO7+*nOOQO'#Gf'#GfOOQ[G27lG27lO&=UQ`OG27lO!&zQMhOG27lOOQ[G27nG27nO9uQ!0LrOG27nOOQ[G27wG27wO'E}Q?MtOG25WOOQOLD*eLD*eOOQ[!$(!]!$(!]O#(ZQ`O!$(!]O!&zQMhO!$(!]O'FXQ!0MzOG27TOOQ!0LbG26wG26wO$+YQ`OG26wO'HjQ`OG26wOCwQ`OG26wO'HuQ!dOG26wO!&zQMhOG26wOOQ[!$(!x!$(!xOOQ[LD-WLD-WO&=UQ`OLD-WOOQ[LD-YLD-YOOQ[!)9Ew!)9EwO#(ZQ`O!)9EwOOQ!0LbLD,cLD,cO$+YQ`OLD,cOCwQ`OLD,cO'H|Q`OLD,cO'IXQ!dOLD,cOOQ[!$(!r!$(!rOOQ[!.K;c!.K;cO'I`Q?MvOG27TOOQ!0Lb!$( }!$( }O$+YQ`O!$( }OCwQ`O!$( }O'KUQ`O!$( }OOQ!0Lb!)9Ei!)9EiO$+YQ`O!)9EiOCwQ`O!)9EiOOQ!0Lb!.K;T!.K;TO$+YQ`O!.K;TOOQ!0Lb!4/0o!4/0oO!)[QlO'#DzO1PQ`O'#EXO'KaQ!fO'#JrO'KhQ!L^O'#DvO'KoQlO'#EOO'KvQ!fO'#CiO'N^Q!fO'#CiO!)[QlO'#EQO'NnQlO,5;ZO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO'#IpO(!qQ`O,5<iO!)[QlO,5;eO(!yQMhO,5;eO($dQMhO,5;eO!)[QlO,5;wO!&zQMhO'#GmO(!yQMhO'#GmO!&zQMhO'#GoO(!yQMhO'#GoO1SQ`O'#DZO1SQ`O'#DZO!&zQMhO'#GPO(!yQMhO'#GPO!&zQMhO'#GRO(!yQMhO'#GRO!&zQMhO'#GaO(!yQMhO'#GaO!)[QlO,5:jO($kQpO'#D_O($uQpO'#JvO!)[QlO,5@oO'NnQlO1G0uO(%PQ?MtO'#CiO!)[QlO1G2PO!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO(%ZQ!dO'#CrO!&zQMhO,5<tO(!yQMhO,5<tO'NnQlO1G2RO!)[QlO7+&zO!&zQMhO1G2`O(!yQMhO1G2`O!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO!&zQMhO1G2bO(!yQMhO1G2bO'NnQlO7+'mO'NnQlO7+&aO!&zQMhOANAiO(!yQMhOANAiO(%nQ`O'#EoO(%sQ`O'#EoO(%{Q`O'#F]O(&QQ`O'#EyO(&VQ`O'#KTO(&bQ`O'#KRO(&mQ`O,5;ZO(&rQMjO,5<eO(&yQ`O'#GYO('OQ`O'#GYO('TQ`O,5<eO(']Q`O,5<gO('eQ`O,5;ZO('mQ?MtO1G1`O('tQ`O,5<tO('yQ`O,5<tO((OQ`O,5<vO((TQ`O,5<vO((YQ`O1G2RO((_Q`O1G0uO((dQMjO<<K}O((kQMjO<<K}O((rQMhO'#F|O9`Q`O'#F{OAuQ`O'#EnO!)[QlO,5;tO!3oQ`O'#GYO!3oQ`O'#GYO!3oQ`O'#G[O!3oQ`O'#G[O!,TQMhO7+(cO!,TQMhO7+(cO%.zQ!dO1G2wO%.zQ!dO1G2wO!&zQMhO,5=]O!&zQMhO,5=]",
        stateData: "()x~O'|OS'}OSTOS(ORQ~OPYOQYOSfOY!VOaqOdzOeyOl!POpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!uwO!xxO!|]O$W|O$niO%h}O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO&W!WO&^!XO&`!YO&b!ZO&d![O&g!]O&m!^O&s!_O&u!`O&w!aO&y!bO&{!cO(TSO(VTO(YUO(aVO(o[O~OWtO~P`OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa!wOs!nO!S!oO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!xO#W!pO#X!pO#[!zO#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O(O!{O~OP]XR]X[]Xa]Xj]Xr]X!Q]X!S]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X'z]X(a]X(r]X(y]X(z]X~O!g%RX~P(qO_!}O(V#PO(W!}O(X#PO~O_#QO(X#PO(Y#PO(Z#QO~Ox#SO!U#TO(b#TO(c#VO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T<ZO(VTO(YUO(aVO(o[O~O![#ZO!]#WO!Y(hP!Y(vP~P+}O!^#cO~P`OPYOQYOSfOd!jOe!iOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(VTO(YUO(aVO(o[O~Op#mO![#iO!|]O#i#lO#j#iO(T<[O!k(sP~P.iO!l#oO(T#nO~O!x#sO!|]O%h#tO~O#k#uO~O!g#vO#k#uO~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!]$_O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa(fX'z(fX'w(fX!k(fX!Y(fX!_(fX%i(fX!g(fX~P1qO#S$dO#`$eO$Q$eOP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX!_(gX%i(gX~Oa(gX'z(gX'w(gX!Y(gX!k(gXv(gX!g(gX~P4UO#`$eO~O$]$hO$_$gO$f$mO~OSfO!_$nO$i$oO$k$qO~Oh%VOj%dOk%dOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T$sO(VTO(YUO(a$uO(y$}O(z%POg(^P~Ol%[O~P7eO!l%eO~O!S%hO!_%iO(T%gO~O!g%mO~Oa%nO'z%nO~O!Q%rO~P%[O(U!lO~P%[O%n%vO~P%[Oh%VO!l%eO(T%gO(U!lO~Oe%}O!l%eO(T%gO~Oj$RO~O!_&PO(T%gO(U!lO(VTO(YUO`)WP~O!Q&SO!l&RO%j&VO&T&WO~P;SO!x#sO~O%s&YO!S)SX!_)SX(T)SX~O(T&ZO~Ol!PO!u&`O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO~Od&eOe&dO!x&bO%h&cO%{&aO~P<bOd&hOeyOl!PO!_&gO!u&`O!xxO!|]O%h}O%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO~Ob&kO#`&nO%j&iO(U!lO~P=gO!l&oO!u&sO~O!l#oO~O!_XO~Oa%nO'x&{O'z%nO~Oa%nO'x'OO'z%nO~Oa%nO'x'QO'z%nO~O'w]X!Y]Xv]X!k]X&[]X!_]X%i]X!g]X~P(qO!b'_O!c'WO!d'WO(U!lO(VTO(YUO~Os'UO!S'TO!['XO(e'SO!^(iP!^(xP~P@nOn'bO!_'`O(T%gO~Oe'gO!l%eO(T%gO~O!Q&SO!l&RO~Os!nO!S!oO!|<VO#T!pO#U!pO#W!pO#X!pO(U!lO(VTO(YUO(e!mO(o!sO~O!b'mO!c'lO!d'lO#V!pO#['nO#]'nO~PBYOa%nOh%VO!g#vO!l%eO'z%nO(r'pO~O!p'tO#`'rO~PChOs!nO!S!oO(VTO(YUO(e!mO(o!sO~O!_XOs(mX!S(mX!b(mX!c(mX!d(mX!|(mX#T(mX#U(mX#V(mX#W(mX#X(mX#[(mX#](mX(U(mX(V(mX(Y(mX(e(mX(o(mX~O!c'lO!d'lO(U!lO~PDWO(P'xO(Q'xO(R'zO~O_!}O(V'|O(W!}O(X'|O~O_#QO(X'|O(Y'|O(Z#QO~Ov(OO~P%[Ox#SO!U#TO(b#TO(c(RO~O![(TO!Y'WX!Y'^X!]'WX!]'^X~P+}O!](VO!Y(hX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!](VO!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~O!Y(hX~PHRO!Y([O~O!Y(uX!](uX!g(uX!k(uX(r(uX~O#`(uX#k#dX!^(uX~PJUO#`(]O!Y(wX!](wX~O!](^O!Y(vX~O!Y(aO~O#`$eO~PJUO!^(bO~P`OR#zO!Q#yO!S#{O!l#xO(aVOP!na[!naj!nar!na!]!na!p!na#R!na#n!na#o!na#p!na#q!na#r!na#s!na#t!na#u!na#v!na#x!na#z!na#{!na(r!na(y!na(z!na~Oa!na'z!na'w!na!Y!na!k!nav!na!_!na%i!na!g!na~PKlO!k(cO~O!g#vO#`(dO(r'pO!](tXa(tX'z(tX~O!k(tX~PNXO!S%hO!_%iO!|]O#i(iO#j(hO(T%gO~O!](jO!k(sX~O!k(lO~O!S%hO!_%iO#j(hO(T%gO~OP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~O!g#vO!k(gX~P! uOR(nO!Q(mO!l#xO#S$dO!|!{a!S!{a~O!x!{a%h!{a!_!{a#i!{a#j!{a(T!{a~P!#vO!x(rO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~O#k(xO~O![(zO!k(kP~P%[O(e(|O(o[O~O!S)OO!l#xO(e(|O(o[O~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]$_Oa$qa'z$qa'w$qa!k$qa!Y$qa!_$qa%i$qa!g$qa~Ol)dO~P!&zOh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Og(pP~P!,TO!Q)iO!g)hO!_$^X$Z$^X$]$^X$_$^X$f$^X~O!g)hO!_({X$Z({X$]({X$_({X$f({X~O!Q)iO~P!.^O!Q)iO!_({X$Z({X$]({X$_({X$f({X~O!_)kO$Z)oO$])jO$_)jO$f)pO~O![)sO~P!)[O$]$hO$_$gO$f)wO~On$zX!Q$zX#S$zX'y$zX(y$zX(z$zX~OgmXg$zXnmX!]mX#`mX~P!0SOx)yO(b)zO(c)|O~On*VO!Q*OO'y*PO(y$}O(z%PO~Og)}O~P!1WOg*WO~Oh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S*YO!_*ZO!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op*`O![*^O(T*XO!k)OP~P!1uO#k*aO~O!l*bO~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T*dO(VTO(YUO(a$uO(y$}O(z%PO~O![*gO!Y)PP~P!3tOr*sOs!nO!S*iO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO(e!mO~O!^*pO~P!5iO#S$dOn(`X!Q(`X'y(`X(y(`X(z(`X!](`X#`(`X~Og(`X$O(`X~P!6kOn*xO#`*wOg(_X!](_X~O!]*yOg(^X~Oj%dOk%dOl%dO(T&ZOg(^P~Os*|O~Og)}O(T&ZO~O!l+SO~O(T(vO~Op+WO!S%hO![#iO!_%iO!|]O#i#lO#j#iO(T%gO!k(sP~O!g#vO#k+XO~O!S%hO![+ZO!](^O!_%iO(T%gO!Y(vP~Os'[O!S+]O![+[O(VTO(YUO(e(|O~O!^(xP~P!9|O!]+^Oa)TX'z)TX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa!ja!]!ja'z!ja'w!ja!Y!ja!k!jav!ja!_!ja%i!ja!g!ja~P!:tOR#zO!Q#yO!S#{O!l#xO(aVOP!ra[!raj!rar!ra!]!ra!p!ra#R!ra#n!ra#o!ra#p!ra#q!ra#r!ra#s!ra#t!ra#u!ra#v!ra#x!ra#z!ra#{!ra(r!ra(y!ra(z!ra~Oa!ra'z!ra'w!ra!Y!ra!k!rav!ra!_!ra%i!ra!g!ra~P!=[OR#zO!Q#yO!S#{O!l#xO(aVOP!ta[!taj!tar!ta!]!ta!p!ta#R!ta#n!ta#o!ta#p!ta#q!ta#r!ta#s!ta#t!ta#u!ta#v!ta#x!ta#z!ta#{!ta(r!ta(y!ta(z!ta~Oa!ta'z!ta'w!ta!Y!ta!k!tav!ta!_!ta%i!ta!g!ta~P!?rOh%VOn+gO!_'`O%i+fO~O!g+iOa(]X!_(]X'z(]X!](]X~Oa%nO!_XO'z%nO~Oh%VO!l%eO~Oh%VO!l%eO(T%gO~O!g#vO#k(xO~Ob+tO%j+uO(T+qO(VTO(YUO!^)XP~O!]+vO`)WX~O[+zO~O`+{O~O!_&PO(T%gO(U!lO`)WP~O%j,OO~P;SOh%VO#`,SO~Oh%VOn,VO!_$|O~O!_,XO~O!Q,ZO!_XO~O%n%vO~O!x,`O~Oe,eO~Ob,fO(T#nO(VTO(YUO!^)VP~Oe%}O~O%j!QO(T&ZO~P=gO[,kO`,jO~OPYOQYOSfOdzOeyOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!iuO!lZO!oYO!pYO!qYO!svO!xxO!|]O$niO%h}O(VTO(YUO(aVO(o[O~O!_!eO!u!gO$W!kO(T!dO~P!FyO`,jOa%nO'z%nO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa,pOl!OO!uwO%l!OO%m!OO%n!OO~P!IcO!l&oO~O&^,vO~O!_,xO~O&o,zO&q,{OP&laQ&laS&laY&laa&lad&lae&lal&lap&lar&las&lat&laz&la|&la!O&la!S&la!W&la!X&la!_&la!i&la!l&la!o&la!p&la!q&la!s&la!u&la!x&la!|&la$W&la$n&la%h&la%j&la%l&la%m&la%n&la%q&la%s&la%v&la%w&la%y&la&W&la&^&la&`&la&b&la&d&la&g&la&m&la&s&la&u&la&w&la&y&la&{&la'w&la(T&la(V&la(Y&la(a&la(o&la!^&la&e&lab&la&j&la~O(T-QO~Oh!eX!]!RX!^!RX!g!RX!g!eX!l!eX#`!RX~O!]!eX!^!eX~P#!iO!g-VO#`-UOh(jX!]#hX!^#hX!g(jX!l(jX~O!](jX!^(jX~P##[Oh%VO!g-XO!l%eO!]!aX!^!aX~Os!nO!S!oO(VTO(YUO(e!mO~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(VTO(YUO(aVO(o[O~O(T=QO~P#$qO!]-]O!^(iX~O!^-_O~O!g-VO#`-UO!]#hX!^#hX~O!]-`O!^(xX~O!^-bO~O!c-cO!d-cO(U!lO~P#$`O!^-fO~P'_On-iO!_'`O~O!Y-nO~Os!{a!b!{a!c!{a!d!{a#T!{a#U!{a#V!{a#W!{a#X!{a#[!{a#]!{a(U!{a(V!{a(Y!{a(e!{a(o!{a~P!#vO!p-sO#`-qO~PChO!c-uO!d-uO(U!lO~PDWOa%nO#`-qO'z%nO~Oa%nO!g#vO#`-qO'z%nO~Oa%nO!g#vO!p-sO#`-qO'z%nO(r'pO~O(P'xO(Q'xO(R-zO~Ov-{O~O!Y'Wa!]'Wa~P!:tO![.PO!Y'WX!]'WX~P%[O!](VO!Y(ha~O!Y(ha~PHRO!](^O!Y(va~O!S%hO![.TO!_%iO(T%gO!Y'^X!]'^X~O#`.VO!](ta!k(taa(ta'z(ta~O!g#vO~P#,wO!](jO!k(sa~O!S%hO!_%iO#j.ZO(T%gO~Op.`O!S%hO![.]O!_%iO!|]O#i._O#j.]O(T%gO!]'aX!k'aX~OR.dO!l#xO~Oh%VOn.gO!_'`O%i.fO~Oa#ci!]#ci'z#ci'w#ci!Y#ci!k#civ#ci!_#ci%i#ci!g#ci~P!:tOn>]O!Q*OO'y*PO(y$}O(z%PO~O#k#_aa#_a#`#_a'z#_a!]#_a!k#_a!_#_a!Y#_a~P#/sO#k(`XP(`XR(`X[(`Xa(`Xj(`Xr(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X'z(`X(a(`X(r(`X!k(`X!Y(`X'w(`Xv(`X!_(`X%i(`X!g(`X~P!6kO!].tO!k(kX~P!:tO!k.wO~O!Y.yO~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mia#mij#mir#mi!]#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#n#mi~P#3cO#n$OO~P#3cOP$[OR#zOr$aO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO[#mia#mij#mi!]#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#r#mi~P#6QO#r$QO~P#6QOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO(aVOa#mi!]#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#v#mi~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO(aVO(z#}Oa#mi!]#mi#z#mi#{#mi'z#mi(r#mi(y#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#x$UO~P#;VO#x#mi~P#;VO#v$SO~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO(aVO(y#|O(z#}Oa#mi!]#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#z#mi~P#={O#z$WO~P#={OP]XR]X[]Xj]Xr]X!Q]X!S]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X!]]X!^]X~O$O]X~P#@jOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO#z<gO#{<hO(aVO(r$YO(y#|O(z#}O~O$O.{O~P#BwO#S$dO#`<nO$Q<nO$O(gX!^(gX~P! uOa'da!]'da'z'da'w'da!k'da!Y'dav'da!_'da%i'da!g'da~P!:tO[#mia#mij#mir#mi!]#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO(y#mi(z#mi~P#EyOn>]O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P#EyO!]/POg(pX~P!1WOg/RO~Oa$Pi!]$Pi'z$Pi'w$Pi!Y$Pi!k$Piv$Pi!_$Pi%i$Pi!g$Pi~P!:tO$]/SO$_/SO~O$]/TO$_/TO~O!g)hO#`/UO!_$cX$Z$cX$]$cX$_$cX$f$cX~O![/VO~O!_)kO$Z/XO$])jO$_)jO$f/YO~O!]<iO!^(fX~P#BwO!^/ZO~O!g)hO$f({X~O$f/]O~Ov/^O~P!&zOx)yO(b)zO(c/aO~O!S/dO~O(y$}On%aa!Q%aa'y%aa(z%aa!]%aa#`%aa~Og%aa$O%aa~P#L{O(z%POn%ca!Q%ca'y%ca(y%ca!]%ca#`%ca~Og%ca$O%ca~P#MnO!]fX!gfX!kfX!k$zX(rfX~P!0SOp%WO![/mO!](^O(T/lO!Y(vP!Y)PP~P!1uOr*sO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO~Os<}O!S/nO![+[O!^*pO(e<|O!^(xP~P$ [O!k/oO~P#/sO!]/pO!g#vO(r'pO!k)OX~O!k/uO~OnoX!QoX'yoX(yoX(zoX~O!g#vO!koX~P$#OOp/wO!S%hO![*^O!_%iO(T%gO!k)OP~O#k/xO~O!Y$zX!]$zX!g%RX~P!0SO!]/yO!Y)PX~P#/sO!g/{O~O!Y/}O~OpkO(T0OO~P.iOh%VOr0TO!g#vO!l%eO(r'pO~O!g+iO~Oa%nO!]0XO'z%nO~O!^0ZO~P!5iO!c0[O!d0[O(U!lO~P#$`Os!nO!S0]O(VTO(YUO(e!mO~O#[0_O~Og%aa!]%aa#`%aa$O%aa~P!1WOg%ca!]%ca#`%ca$O%ca~P!1WOj%dOk%dOl%dO(T&ZOg'mX!]'mX~O!]*yOg(^a~Og0hO~On0jO#`0iOg(_a!](_a~OR0kO!Q0kO!S0lO#S$dOn}a'y}a(y}a(z}a!]}a#`}a~Og}a$O}a~P$(cO!Q*OO'y*POn$sa(y$sa(z$sa!]$sa#`$sa~Og$sa$O$sa~P$)_O!Q*OO'y*POn$ua(y$ua(z$ua!]$ua#`$ua~Og$ua$O$ua~P$*QO#k0oO~Og%Ta!]%Ta#`%Ta$O%Ta~P!1WO!g#vO~O#k0rO~O!]+^Oa)Ta'z)Ta~OR#zO!Q#yO!S#{O!l#xO(aVOP!ri[!rij!rir!ri!]!ri!p!ri#R!ri#n!ri#o!ri#p!ri#q!ri#r!ri#s!ri#t!ri#u!ri#v!ri#x!ri#z!ri#{!ri(r!ri(y!ri(z!ri~Oa!ri'z!ri'w!ri!Y!ri!k!riv!ri!_!ri%i!ri!g!ri~P$+oOh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op0{O%]0|O(T0zO~P$.VO!g+iOa(]a!_(]a'z(]a!](]a~O#k1SO~O[]X!]fX!^fX~O!]1TO!^)XX~O!^1VO~O[1WO~Ob1YO(T+qO(VTO(YUO~O!_&PO(T%gO`'uX!]'uX~O!]+vO`)Wa~O!k1]O~P!:tO[1`O~O`1aO~O#`1fO~On1iO!_$|O~O(e(|O!^)UP~Oh%VOn1rO!_1oO%i1qO~O[1|O!]1zO!^)VX~O!^1}O~O`2POa%nO'z%nO~O(T#nO(VTO(YUO~O#S$dO#`$eO$Q$eOP(gXR(gX[(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~Oj2SO&[2TOa(gX~P$3pOj2SO#`$eO&[2TO~Oa2VO~P%[Oa2XO~O&e2[OP&ciQ&ciS&ciY&cia&cid&cie&cil&cip&cir&cis&cit&ciz&ci|&ci!O&ci!S&ci!W&ci!X&ci!_&ci!i&ci!l&ci!o&ci!p&ci!q&ci!s&ci!u&ci!x&ci!|&ci$W&ci$n&ci%h&ci%j&ci%l&ci%m&ci%n&ci%q&ci%s&ci%v&ci%w&ci%y&ci&W&ci&^&ci&`&ci&b&ci&d&ci&g&ci&m&ci&s&ci&u&ci&w&ci&y&ci&{&ci'w&ci(T&ci(V&ci(Y&ci(a&ci(o&ci!^&cib&ci&j&ci~Ob2bO!^2`O&j2aO~P`O!_XO!l2dO~O&q,{OP&liQ&liS&liY&lia&lid&lie&lil&lip&lir&lis&lit&liz&li|&li!O&li!S&li!W&li!X&li!_&li!i&li!l&li!o&li!p&li!q&li!s&li!u&li!x&li!|&li$W&li$n&li%h&li%j&li%l&li%m&li%n&li%q&li%s&li%v&li%w&li%y&li&W&li&^&li&`&li&b&li&d&li&g&li&m&li&s&li&u&li&w&li&y&li&{&li'w&li(T&li(V&li(Y&li(a&li(o&li!^&li&e&lib&li&j&li~O!Y2jO~O!]!aa!^!aa~P#BwOs!nO!S!oO![2pO(e!mO!]'XX!^'XX~P@nO!]-]O!^(ia~O!]'_X!^'_X~P!9|O!]-`O!^(xa~O!^2wO~P'_Oa%nO#`3QO'z%nO~Oa%nO!g#vO#`3QO'z%nO~Oa%nO!g#vO!p3UO#`3QO'z%nO(r'pO~Oa%nO'z%nO~P!:tO!]$_Ov$qa~O!Y'Wi!]'Wi~P!:tO!](VO!Y(hi~O!](^O!Y(vi~O!Y(wi!](wi~P!:tO!](ti!k(tia(ti'z(ti~P!:tO#`3WO!](ti!k(tia(ti'z(ti~O!](jO!k(si~O!S%hO!_%iO!|]O#i3]O#j3[O(T%gO~O!S%hO!_%iO#j3[O(T%gO~On3dO!_'`O%i3cO~Oh%VOn3dO!_'`O%i3cO~O#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aav%aa!_%aa%i%aa!g%aa~P#L{O#k%caP%caR%ca[%caa%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%cav%ca!_%ca%i%ca!g%ca~P#MnO#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!]%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aa#`%aav%aa!_%aa%i%aa!g%aa~P#/sO#k%caP%caR%ca[%caa%caj%car%ca!S%ca!]%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%ca#`%cav%ca!_%ca%i%ca!g%ca~P#/sO#k}aP}a[}aa}aj}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a'z}a(a}a(r}a!k}a!Y}a'w}av}a!_}a%i}a!g}a~P$(cO#k$saP$saR$sa[$saa$saj$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa'z$sa(a$sa(r$sa!k$sa!Y$sa'w$sav$sa!_$sa%i$sa!g$sa~P$)_O#k$uaP$uaR$ua[$uaa$uaj$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua'z$ua(a$ua(r$ua!k$ua!Y$ua'w$uav$ua!_$ua%i$ua!g$ua~P$*QO#k%TaP%TaR%Ta[%Taa%Taj%Tar%Ta!S%Ta!]%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta'z%Ta(a%Ta(r%Ta!k%Ta!Y%Ta'w%Ta#`%Tav%Ta!_%Ta%i%Ta!g%Ta~P#/sOa#cq!]#cq'z#cq'w#cq!Y#cq!k#cqv#cq!_#cq%i#cq!g#cq~P!:tO![3lO!]'YX!k'YX~P%[O!].tO!k(ka~O!].tO!k(ka~P!:tO!Y3oO~O$O!na!^!na~PKlO$O!ja!]!ja!^!ja~P#BwO$O!ra!^!ra~P!=[O$O!ta!^!ta~P!?rOg']X!]']X~P!,TO!]/POg(pa~OSfO!_4TO$d4UO~O!^4YO~Ov4ZO~P#/sOa$mq!]$mq'z$mq'w$mq!Y$mq!k$mqv$mq!_$mq%i$mq!g$mq~P!:tO!Y4]O~P!&zO!S4^O~O!Q*OO'y*PO(z%POn'ia(y'ia!]'ia#`'ia~Og'ia$O'ia~P%-fO!Q*OO'y*POn'ka(y'ka(z'ka!]'ka#`'ka~Og'ka$O'ka~P%.XO(r$YO~P#/sO!YfX!Y$zX!]fX!]$zX!g%RX#`fX~P!0SOp%WO(T=WO~P!1uOp4bO!S%hO![4aO!_%iO(T%gO!]'eX!k'eX~O!]/pO!k)Oa~O!]/pO!g#vO!k)Oa~O!]/pO!g#vO(r'pO!k)Oa~Og$|i!]$|i#`$|i$O$|i~P!1WO![4jO!Y'gX!]'gX~P!3tO!]/yO!Y)Pa~O!]/yO!Y)Pa~P#/sOP]XR]X[]Xj]Xr]X!Q]X!S]X!Y]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~Oj%YX!g%YX~P%2OOj4oO!g#vO~Oh%VO!g#vO!l%eO~Oh%VOr4tO!l%eO(r'pO~Or4yO!g#vO(r'pO~Os!nO!S4zO(VTO(YUO(e!mO~O(y$}On%ai!Q%ai'y%ai(z%ai!]%ai#`%ai~Og%ai$O%ai~P%5oO(z%POn%ci!Q%ci'y%ci(y%ci!]%ci#`%ci~Og%ci$O%ci~P%6bOg(_i!](_i~P!1WO#`5QOg(_i!](_i~P!1WO!k5VO~Oa$oq!]$oq'z$oq'w$oq!Y$oq!k$oqv$oq!_$oq%i$oq!g$oq~P!:tO!Y5ZO~O!]5[O!_)QX~P#/sOa$zX!_$zX%^]X'z$zX!]$zX~P!0SO%^5_OaoX!_oX'zoX!]oX~P$#OOp5`O(T#nO~O%^5_O~Ob5fO%j5gO(T+qO(VTO(YUO!]'tX!^'tX~O!]1TO!^)Xa~O[5kO~O`5lO~O[5pO~Oa%nO'z%nO~P#/sO!]5uO#`5wO!^)UX~O!^5xO~Or6OOs!nO!S*iO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!pO#W!pO#X!pO#[5}O#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O!^5|O~P%;eOn6TO!_1oO%i6SO~Oh%VOn6TO!_1oO%i6SO~Ob6[O(T#nO(VTO(YUO!]'sX!^'sX~O!]1zO!^)Va~O(VTO(YUO(e6^O~O`6bO~Oj6eO&[6fO~PNXO!k6gO~P%[Oa6iO~Oa6iO~P%[Ob2bO!^6nO&j2aO~P`O!g6pO~O!g6rOh(ji!](ji!^(ji!g(ji!l(jir(ji(r(ji~O!]#hi!^#hi~P#BwO#`6sO!]#hi!^#hi~O!]!ai!^!ai~P#BwOa%nO#`6|O'z%nO~Oa%nO!g#vO#`6|O'z%nO~O!](tq!k(tqa(tq'z(tq~P!:tO!](jO!k(sq~O!S%hO!_%iO#j7TO(T%gO~O!_'`O%i7WO~On7[O!_'`O%i7WO~O#k'iaP'iaR'ia['iaa'iaj'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia'z'ia(a'ia(r'ia!k'ia!Y'ia'w'iav'ia!_'ia%i'ia!g'ia~P%-fO#k'kaP'kaR'ka['kaa'kaj'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka'z'ka(a'ka(r'ka!k'ka!Y'ka'w'kav'ka!_'ka%i'ka!g'ka~P%.XO#k$|iP$|iR$|i[$|ia$|ij$|ir$|i!S$|i!]$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i'z$|i(a$|i(r$|i!k$|i!Y$|i'w$|i#`$|iv$|i!_$|i%i$|i!g$|i~P#/sO#k%aiP%aiR%ai[%aia%aij%air%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai'z%ai(a%ai(r%ai!k%ai!Y%ai'w%aiv%ai!_%ai%i%ai!g%ai~P%5oO#k%ciP%ciR%ci[%cia%cij%cir%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci'z%ci(a%ci(r%ci!k%ci!Y%ci'w%civ%ci!_%ci%i%ci!g%ci~P%6bO!]'Ya!k'Ya~P!:tO!].tO!k(ki~O$O#ci!]#ci!^#ci~P#BwOP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mij#mir#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#n#mi~P%NdO#n<_O~P%NdOP$[OR#zOr<kO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO[#mij#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#r#mi~P&!lO#r<aO~P&!lOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO(aVO#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#v#mi~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO(aVO(z#}O#z#mi#{#mi$O#mi(r#mi(y#mi!]#mi!^#mi~O#x<eO~P&&uO#x#mi~P&&uO#v<cO~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO(aVO(y#|O(z#}O#{#mi$O#mi(r#mi!]#mi!^#mi~O#z#mi~P&)UO#z<gO~P&)UOa#|y!]#|y'z#|y'w#|y!Y#|y!k#|yv#|y!_#|y%i#|y!g#|y~P!:tO[#mij#mir#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi!]#mi!^#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO(y#mi(z#mi~P&,QOn>^O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P&,QO#S$dOP(`XR(`X[(`Xj(`Xn(`Xr(`X!Q(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X$O(`X'y(`X(a(`X(r(`X(y(`X(z(`X!](`X!^(`X~O$O$Pi!]$Pi!^$Pi~P#BwO$O!ri!^!ri~P$+oOg']a!]']a~P!1WO!^7nO~O!]'da!^'da~P#BwO!Y7oO~P#/sO!g#vO(r'pO!]'ea!k'ea~O!]/pO!k)Oi~O!]/pO!g#vO!k)Oi~Og$|q!]$|q#`$|q$O$|q~P!1WO!Y'ga!]'ga~P#/sO!g7vO~O!]/yO!Y)Pi~P#/sO!]/yO!Y)Pi~O!Y7yO~Oh%VOr8OO!l%eO(r'pO~Oj8QO!g#vO~Or8TO!g#vO(r'pO~O!Q*OO'y*PO(z%POn'ja(y'ja!]'ja#`'ja~Og'ja$O'ja~P&5RO!Q*OO'y*POn'la(y'la(z'la!]'la#`'la~Og'la$O'la~P&5tOg(_q!](_q~P!1WO#`8VOg(_q!](_q~P!1WO!Y8WO~Og%Oq!]%Oq#`%Oq$O%Oq~P!1WOa$oy!]$oy'z$oy'w$oy!Y$oy!k$oyv$oy!_$oy%i$oy!g$oy~P!:tO!g6rO~O!]5[O!_)Qa~O!_'`OP$TaR$Ta[$Taj$Tar$Ta!Q$Ta!S$Ta!]$Ta!l$Ta!p$Ta#R$Ta#n$Ta#o$Ta#p$Ta#q$Ta#r$Ta#s$Ta#t$Ta#u$Ta#v$Ta#x$Ta#z$Ta#{$Ta(a$Ta(r$Ta(y$Ta(z$Ta~O%i7WO~P&8fO%^8[Oa%[i!_%[i'z%[i!]%[i~Oa#cy!]#cy'z#cy'w#cy!Y#cy!k#cyv#cy!_#cy%i#cy!g#cy~P!:tO[8^O~Ob8`O(T+qO(VTO(YUO~O!]1TO!^)Xi~O`8dO~O(e(|O!]'pX!^'pX~O!]5uO!^)Ua~O!^8nO~P%;eO(o!sO~P$&YO#[8oO~O!_1oO~O!_1oO%i8qO~On8tO!_1oO%i8qO~O[8yO!]'sa!^'sa~O!]1zO!^)Vi~O!k8}O~O!k9OO~O!k9RO~O!k9RO~P%[Oa9TO~O!g9UO~O!k9VO~O!](wi!^(wi~P#BwOa%nO#`9_O'z%nO~O!](ty!k(tya(ty'z(ty~P!:tO!](jO!k(sy~O%i9bO~P&8fO!_'`O%i9bO~O#k$|qP$|qR$|q[$|qa$|qj$|qr$|q!S$|q!]$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q'z$|q(a$|q(r$|q!k$|q!Y$|q'w$|q#`$|qv$|q!_$|q%i$|q!g$|q~P#/sO#k'jaP'jaR'ja['jaa'jaj'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja'z'ja(a'ja(r'ja!k'ja!Y'ja'w'jav'ja!_'ja%i'ja!g'ja~P&5RO#k'laP'laR'la['laa'laj'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la'z'la(a'la(r'la!k'la!Y'la'w'lav'la!_'la%i'la!g'la~P&5tO#k%OqP%OqR%Oq[%Oqa%Oqj%Oqr%Oq!S%Oq!]%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq'z%Oq(a%Oq(r%Oq!k%Oq!Y%Oq'w%Oq#`%Oqv%Oq!_%Oq%i%Oq!g%Oq~P#/sO!]'Yi!k'Yi~P!:tO$O#cq!]#cq!^#cq~P#BwO(y$}OP%aaR%aa[%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa$O%aa(a%aa(r%aa!]%aa!^%aa~On%aa!Q%aa'y%aa(z%aa~P&IyO(z%POP%caR%ca[%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca$O%ca(a%ca(r%ca!]%ca!^%ca~On%ca!Q%ca'y%ca(y%ca~P&LQOn>^O!Q*OO'y*PO(z%PO~P&IyOn>^O!Q*OO'y*PO(y$}O~P&LQOR0kO!Q0kO!S0lO#S$dOP}a[}aj}an}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a$O}a'y}a(a}a(r}a(y}a(z}a!]}a!^}a~O!Q*OO'y*POP$saR$sa[$saj$san$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa$O$sa(a$sa(r$sa(y$sa(z$sa!]$sa!^$sa~O!Q*OO'y*POP$uaR$ua[$uaj$uan$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua$O$ua(a$ua(r$ua(y$ua(z$ua!]$ua!^$ua~On>^O!Q*OO'y*PO(y$}O(z%PO~OP%TaR%Ta[%Taj%Tar%Ta!S%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta$O%Ta(a%Ta(r%Ta!]%Ta!^%Ta~P''VO$O$mq!]$mq!^$mq~P#BwO$O$oq!]$oq!^$oq~P#BwO!^9oO~O$O9pO~P!1WO!g#vO!]'ei!k'ei~O!g#vO(r'pO!]'ei!k'ei~O!]/pO!k)Oq~O!Y'gi!]'gi~P#/sO!]/yO!Y)Pq~Or9wO!g#vO(r'pO~O[9yO!Y9xO~P#/sO!Y9xO~Oj:PO!g#vO~Og(_y!](_y~P!1WO!]'na!_'na~P#/sOa%[q!_%[q'z%[q!]%[q~P#/sO[:UO~O!]1TO!^)Xq~O`:YO~O#`:ZO!]'pa!^'pa~O!]5uO!^)Ui~P#BwO!S:]O~O!_1oO%i:`O~O(VTO(YUO(e:eO~O!]1zO!^)Vq~O!k:hO~O!k:iO~O!k:jO~O!k:jO~P%[O#`:mO!]#hy!^#hy~O!]#hy!^#hy~P#BwO%i:rO~P&8fO!_'`O%i:rO~O$O#|y!]#|y!^#|y~P#BwOP$|iR$|i[$|ij$|ir$|i!S$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i$O$|i(a$|i(r$|i!]$|i!^$|i~P''VO!Q*OO'y*PO(z%POP'iaR'ia['iaj'ian'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia$O'ia(a'ia(r'ia(y'ia!]'ia!^'ia~O!Q*OO'y*POP'kaR'ka['kaj'kan'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka$O'ka(a'ka(r'ka(y'ka(z'ka!]'ka!^'ka~O(y$}OP%aiR%ai[%aij%ain%air%ai!Q%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai$O%ai'y%ai(a%ai(r%ai(z%ai!]%ai!^%ai~O(z%POP%ciR%ci[%cij%cin%cir%ci!Q%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci$O%ci'y%ci(a%ci(r%ci(y%ci!]%ci!^%ci~O$O$oy!]$oy!^$oy~P#BwO$O#cy!]#cy!^#cy~P#BwO!g#vO!]'eq!k'eq~O!]/pO!k)Oy~O!Y'gq!]'gq~P#/sOr:|O!g#vO(r'pO~O[;QO!Y;PO~P#/sO!Y;PO~Og(_!R!](_!R~P!1WOa%[y!_%[y'z%[y!]%[y~P#/sO!]1TO!^)Xy~O!]5uO!^)Uq~O(T;XO~O!_1oO%i;[O~O!k;_O~O%i;dO~P&8fOP$|qR$|q[$|qj$|qr$|q!S$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q$O$|q(a$|q(r$|q!]$|q!^$|q~P''VO!Q*OO'y*PO(z%POP'jaR'ja['jaj'jan'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja$O'ja(a'ja(r'ja(y'ja!]'ja!^'ja~O!Q*OO'y*POP'laR'la['laj'lan'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la$O'la(a'la(r'la(y'la(z'la!]'la!^'la~OP%OqR%Oq[%Oqj%Oqr%Oq!S%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq$O%Oq(a%Oq(r%Oq!]%Oq!^%Oq~P''VOg%e!Z!]%e!Z#`%e!Z$O%e!Z~P!1WO!Y;hO~P#/sOr;iO!g#vO(r'pO~O[;kO!Y;hO~P#/sO!]'pq!^'pq~P#BwO!]#h!Z!^#h!Z~P#BwO#k%e!ZP%e!ZR%e!Z[%e!Za%e!Zj%e!Zr%e!Z!S%e!Z!]%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z'z%e!Z(a%e!Z(r%e!Z!k%e!Z!Y%e!Z'w%e!Z#`%e!Zv%e!Z!_%e!Z%i%e!Z!g%e!Z~P#/sOr;tO!g#vO(r'pO~O!Y;uO~P#/sOr;|O!g#vO(r'pO~O!Y;}O~P#/sOP%e!ZR%e!Z[%e!Zj%e!Zr%e!Z!S%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z$O%e!Z(a%e!Z(r%e!Z!]%e!Z!^%e!Z~P''VOr<QO!g#vO(r'pO~Ov(fX~P1qO!Q%rO~P!)[O(U!lO~P!)[O!YfX!]fX#`fX~P%2OOP]XR]X[]Xj]Xr]X!Q]X!S]X!]]X!]fX!l]X!p]X#R]X#S]X#`]X#`fX#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~O!gfX!k]X!kfX(rfX~P'LTOP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_XO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]<iO!^$qa~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<tO!S${O!_$|O!i>WO!l$xO#j<zO$W%`O$t<vO$v<xO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Ol)dO~P(!yOr!eX(r!eX~P#!iOr(jX(r(jX~P##[O!^]X!^fX~P'LTO!YfX!Y$zX!]fX!]$zX#`fX~P!0SO#k<^O~O!g#vO#k<^O~O#`<nO~Oj<bO~O#`=OO!](wX!^(wX~O#`<nO!](uX!^(uX~O#k=PO~Og=RO~P!1WO#k=XO~O#k=YO~Og=RO(T&ZO~O!g#vO#k=ZO~O!g#vO#k=PO~O$O=[O~P#BwO#k=]O~O#k=^O~O#k=cO~O#k=dO~O#k=eO~O#k=fO~O$O=gO~P!1WO$O=hO~P!1WOl=sO~P7eOk#S#T#U#W#X#[#i#j#u$n$t$v$y%]%^%h%i%j%q%s%v%w%y%{~(OT#o!X'|(U#ps#n#qr!Q'}$]'}(T$_(e~",
        goto: "$9Y)]PPPPPP)^PP)aP)rP+W/]PPPP6mPP7TPP=QPPP@tPA^PA^PPPA^PCfPA^PA^PA^PCjPCoPD^PIWPPPI[PPPPI[L_PPPLeMVPI[PI[PP! eI[PPPI[PI[P!#lI[P!'S!(X!(bP!)U!)Y!)U!,gPPPPPPP!-W!(XPP!-h!/YP!2iI[I[!2n!5z!:h!:h!>gPPP!>oI[PPPPPPPPP!BOP!C]PPI[!DnPI[PI[I[I[I[I[PI[!FQP!I[P!LbP!Lf!Lp!Lt!LtP!IXP!Lx!LxP#!OP#!SI[PI[#!Y#%_CjA^PA^PA^A^P#&lA^A^#)OA^#+vA^#.SA^A^#.r#1W#1W#1]#1f#1W#1qPP#1WPA^#2ZA^#6YA^A^6mPPP#:_PPP#:x#:xP#:xP#;`#:xPP#;fP#;]P#;]#;y#;]#<e#<k#<n)aP#<q)aP#<z#<z#<zP)aP)aP)aP)aPP)aP#=Q#=TP#=T)aP#=XP#=[P)aP)aP)aP)aP)aP)a)aPP#=b#=h#=s#=y#>P#>V#>]#>k#>q#>{#?R#?]#?c#?s#?y#@k#@}#AT#AZ#Ai#BO#Cs#DR#DY#Et#FS#Gt#HS#HY#H`#Hf#Hp#Hv#H|#IW#Ij#IpPPPPPPPPPPP#IvPPPPPPP#Jk#Mx$ b$ i$ qPPP$']P$'f$*_$0x$0{$1O$1}$2Q$2X$2aP$2g$2jP$3W$3[$4S$5b$5g$5}PP$6S$6Y$6^$6a$6e$6i$7e$7|$8e$8i$8l$8o$8y$8|$9Q$9UR!|RoqOXst!Z#d%m&r&t&u&w,s,x2[2_Y!vQ'`-e1o5{Q%tvQ%|yQ&T|Q&j!VS'W!e-]Q'f!iS'l!r!yU*k$|*Z*oQ+o%}S+|&V&WQ,d&dQ-c'_Q-m'gQ-u'mQ0[*qQ1b,OQ1y,eR<{<Y%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_S#q]<V!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU+P%]<s<tQ+t&PQ,f&gQ,m&oQ0x+gQ0}+iQ1Y+uQ2R,kQ3`.gQ5`0|Q5f1TQ6[1zQ7Y3dQ8`5gR9e7['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S!S!nQ!r!v!y!z$|'W'_'`'l'm'n*k*o*q*r-]-c-e-u0[0_1o5{5}%[$ti#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q&X|Q'U!eS'[%i-`Q+t&PQ,P&WQ,f&gQ0n+SQ1Y+uQ1_+{Q2Q,jQ2R,kQ5f1TQ5o1aQ6[1zQ6_1|Q6`2PQ8`5gQ8c5lQ8|6bQ:X8dQ:f8yQ;V:YR<}*ZrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R,h&k&z^OPXYstuvwz!Z!`!g!j!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'b'r(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>R>S[#]WZ#W#Z'X(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ%wxQ%{yW&Q|&V&W,OQ&_!TQ'c!hQ'e!iQ(q#sS+n%|%}Q+r&PQ,_&bQ,c&dS-l'f'gQ.i(rQ1R+oQ1X+uQ1Z+vQ1^+zQ1t,`S1x,d,eQ2|-mQ5e1TQ5i1WQ5n1`Q6Z1yQ8_5gQ8b5kQ8f5pQ:T8^R;T:U!U$zi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y!^%yy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{Q+h%wQ,T&[Q,W&]Q,b&dQ.h(qQ1s,_U1w,c,d,eQ3e.iQ6U1tS6Y1x1yQ8x6Z#f>T#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o>U<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hW%Ti%V*y>PS&[!Q&iQ&]!RQ&^!SU*}%[%d=sR,R&Y%]%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^T)z$u){V+P%]<s<tW'[!e%i*Z-`S(}#y#zQ+c%rQ+y&SS.b(m(nQ1j,XQ5T0kR8i5u'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S$i$^c#Y#e%q%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.|.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vT#TV#U'RkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ'Y!eR2q-]!W!nQ!e!r!v!y!z$|'W'_'`'l'm'n*Z*k*o*q*r-]-c-e-u0[0_1o5{5}R1l,ZnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&y!^Q'v!xS(s#u<^Q+l%zQ,]&_Q,^&aQ-j'dQ-w'oS.r(x=PS0q+X=ZQ1P+mQ1n,[Q2c,zQ2e,{Q2m-WQ2z-kQ2}-oS5Y0r=eQ5a1QS5d1S=fQ6t2oQ6x2{Q6}3SQ8]5bQ9Y6vQ9Z6yQ9^7OR:l9V$d$]c#Y#e%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vS(o#p'iQ)P#zS+b%q.|S.c(n(pR3^.d'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS#q]<VQ&t!XQ&u!YQ&w![Q&x!]R2Z,vQ'a!hQ+e%wQ-h'cS.e(q+hQ2x-gW3b.h.i0w0yQ6w2yW7U3_3a3e5^U9a7V7X7ZU:q9c9d9fS;b:p:sQ;p;cR;x;qU!wQ'`-eT5y1o5{!Q_OXZ`st!V!Z#d#h%e%m&i&k&r&t&u&w(j,s,x.[2[2_]!pQ!r'`-e1o5{T#q]<V%^{OPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S(}#y#zS.b(m(n!s=l$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU$fd)_,mS(p#p'iU*v%R(w4OU0m+O.n7gQ5^0xQ7V3`Q9d7YR:s9em!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}Q't!uS(f#g2US-s'k'wQ/s*]Q0R*jQ3U-vQ4f/tQ4r0TQ4s0UQ4x0^Q7r4`S7}4t4vS8R4y4{Q9r7sQ9v7yQ9{8OQ:Q8TS:{9w9xS;g:|;PS;s;h;iS;{;t;uS<P;|;}R<S<QQ#wbQ's!uS(e#g2US(g#m+WQ+Y%fQ+j%xQ+p&OU-r'k't'wQ.W(fU/r*]*`/wQ0S*jQ0V*lQ1O+kQ1u,aS3R-s-vQ3Z.`S4e/s/tQ4n0PS4q0R0^Q4u0WQ6W1vQ7P3US7q4`4bQ7u4fU7|4r4x4{Q8P4wQ8v6XS9q7r7sQ9u7yQ9}8RQ:O8SQ:c8wQ:y9rS:z9v9xQ;S:QQ;^:dS;f:{;PS;r;g;hS;z;s;uS<O;{;}Q<R<PQ<T<SQ=o=jQ={=tR=|=uV!wQ'`-e%^aOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S#wz!j!r=i$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=o>R%^bOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Q%fj!^%xy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{S&Oz!jQ+k%yQ,a&dW1v,b,c,d,eU6X1w1x1yS8w6Y6ZQ:d8x!r=j$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ=t>QR=u>R%QeOPXYstuvw!Z!`!g!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Y#bWZ#W#Z(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ,n&o!p=k$Z$n)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=n'XU']!e%i*ZR2s-`%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ,m&oQ0x+gQ3`.gQ7Y3dR9e7[!b$Tc#Y%q(S(Y(t(y)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!P<d)^)q-Z.|2k2n3p3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!f$Vc#Y%q(S(Y(t(y)W)X)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!T<f)^)q-Z.|2k2n3p3v3w3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!^$Zc#Y%q(S(Y(t(y)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<WQ4_/kz>S)^)q-Z.|2k2n3p4P4X6u7b7k7l8k9X9g9m9n;W;`=vQ>X>ZR>Y>['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS$oh$pR4U/U'XgOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$kf$qQ$ifS)j$l)nR)v$qT$jf$qT)l$l)n'XhOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$oh$pQ$rhR)u$p%^jOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_!s>Q$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S#glOPXZst!Z!`!o#S#d#o#{$n%m&k&n&o&r&t&u&w&{'T'b)O)s*i+]+g,p,s,x-i.g/V/n0]0l1r2S2T2V2X2[2_2a3d4T4z6T6e6f6i7[8t9T!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^Q+T%aQ/c*Oo4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!U$yi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>YQ*c$zU*l$|*Z*oQ+U%bQ0W*m#f=q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n=r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hQ=w>TQ=x>UQ=y>VR=z>W!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hnoOXst!Z#d%m&r&t&u&w,s,x2[2_S*f${*YQ-R'OQ-S'QR4i/y%[%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q,U&]Q1h,WQ5s1gR8h5tV*n$|*Z*oU*n$|*Z*oT5z1o5{S0P*i/nQ4w0]T8S4z:]Q+j%xQ0V*lQ1O+kQ1u,aQ6W1vQ8v6XQ:c8wR;^:d!U%Oi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Yx*R$v)e*S*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>OS0`*t0a#f<o#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<p<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!d=S(u)c*[*e.j.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[`=T3}7c7f7j9h:t:w;yS=_.l3iT=`7e9k!U%Qi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y|*T$v)e*U*t+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>OS0b*u0c#f<q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!h=U(u)c*[*e.k.l.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[d=V3}7d7e7j9h9i:t:u:w;yS=a.m3jT=b7f9lrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q&f!UR,p&ornOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R&f!UQ,Y&^R1d,RsnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q1p,_S6R1s1tU8p6P6Q6US:_8r8sS;Y:^:aQ;m;ZR;w;nQ&m!VR,i&iR6_1|R:f8yW&Q|&V&W,OR1Z+vQ&r!WR,s&sR,y&xT2],x2_R,}&yQ,|&yR2f,}Q'y!{R-y'ySsOtQ#dXT%ps#dQ#OTR'{#OQ#RUR'}#RQ){$uR/`){Q#UVR(Q#UQ#XWU(W#X(X.QQ(X#YR.Q(YQ-^'YR2r-^Q.u(yS3m.u3nR3n.vQ-e'`R2v-eY!rQ'`-e1o5{R'j!rQ/Q)eR4S/QU#_W%h*YU(_#_(`.RQ(`#`R.R(ZQ-a']R2t-at`OXst!V!Z#d%m&i&k&r&t&u&w,s,x2[2_S#hZ%eU#r`#h.[R.[(jQ(k#jQ.X(gW.a(k.X3X7RQ3X.YR7R3YQ)n$lR/W)nQ$phR)t$pQ$`cU)a$`-|<jQ-|<WR<j)qQ/q*]W4c/q4d7t9sU4d/r/s/tS7t4e4fR9s7u$e*Q$v(u)c)e*[*e*t*u+Q+R+V.l.m.o.p.q/_/g/i/k/v/|0d0e0v1e3f3g3h3}4R4[4g4h4l4|5O5R5S5W5r7]7^7_7`7e7f7h7i7j7p7w7z8U8X8Z9h9i9j9t9|:R:S:t:u:v:w:x:};R;e;j;v;y=p=}>O>Z>[Q/z*eU4k/z4m7xQ4m/|R7x4lS*o$|*ZR0Y*ox*S$v)e*t*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>O!d.j(u)c*[*e.l.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/h*S.j7ca7c3}7e7f7j9h:t:w;yQ0a*tQ3i.lU4}0a3i9kR9k7e|*U$v)e*t*u+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>O!h.k(u)c*[*e.l.m.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/j*U.k7de7d3}7e7f7j9h9i:t:u:w;yQ0c*uQ3j.mU5P0c3j9lR9l7fQ*z%UR0g*zQ5]0vR8Y5]Q+_%kR0u+_Q5v1jS8j5v:[R:[8kQ,[&_R1m,[Q5{1oR8m5{Q1{,fS6]1{8zR8z6_Q1U+rW5h1U5j8a:VQ5j1XQ8a5iR:V8bQ+w&QR1[+wQ2_,xR6m2_YrOXst#dQ&v!ZQ+a%mQ,r&rQ,t&tQ,u&uQ,w&wQ2Y,sS2],x2_R6l2[Q%opQ&z!_Q&}!aQ'P!bQ'R!cQ'q!uQ+`%lQ+l%zQ,Q&XQ,h&mQ-P&|W-p'k's't'wQ-w'oQ0X*nQ1P+mQ1c,PS2O,i,lQ2g-OQ2h-RQ2i-SQ2}-oW3P-r-s-v-xQ5a1QQ5m1_Q5q1eQ6V1uQ6a2QQ6k2ZU6z3O3R3UQ6}3SQ8]5bQ8e5oQ8g5rQ8l5zQ8u6WQ8{6`S9[6{7PQ9^7OQ:W8cQ:b8vQ:g8|Q:n9]Q;U:XQ;]:cQ;a:oQ;l;VR;o;^Q%zyQ'd!iQ'o!uU+m%{%|%}Q-W'VU-k'e'f'gS-o'k'uQ0Q*jS1Q+n+oQ2o-YS2{-l-mQ3S-tS4p0R0UQ5b1RQ6v2uQ6y2|Q7O3TU7{4r4s4vQ9z7}R;O9{S$wi>PR*{%VU%Ui%V>PR0f*yQ$viS(u#v+iS)c$b$cQ)e$dQ*[$xS*e${*YQ*t%OQ*u%QQ+Q%^Q+R%_Q+V%cQ.l<oQ.m<qQ.o<uQ.p<wQ.q<yQ/_)yQ/g*RQ/i*TQ/k*VQ/v*aS/|*g/mQ0d*wQ0e*xl0v+f,V.f1i1q3c6S7W8q9b:`:r;[;dQ1e,SQ3f=SQ3g=UQ3h=XS3}<l<mQ4R/PS4[/d4^Q4g/xQ4h/yQ4l/{Q4|0`Q5O0bQ5R0iQ5S0jQ5W0oQ5r1fQ7]=]Q7^=_Q7_=aQ7`=cQ7e<pQ7f<rQ7h<vQ7i<xQ7j<zQ7p4_Q7w4jQ7z4oQ8U5QQ8X5[Q8Z5_Q9h=YQ9i=TQ9j=VQ9t7vQ9|8QQ:R8VQ:S8[Q:t=^Q:u=`Q:v=bQ:w=dQ:x9pQ:}9yQ;R:PQ;e=gQ;j;QQ;v;kQ;y=hQ=p>PQ=}>XQ>O>YQ>Z>]R>[>^Q+O%]Q.n<sR7g<tnpOXst!Z#d%m&r&t&u&w,s,x2[2_Q!fPS#fZ#oQ&|!`W'h!o*i0]4zQ(P#SQ)Q#{Q)r$nS,l&k&nQ,q&oQ-O&{S-T'T/nQ-g'bQ.x)OQ/[)sQ0s+]Q0y+gQ2W,pQ2y-iQ3a.gQ4W/VQ5U0lQ6Q1rQ6c2SQ6d2TQ6h2VQ6j2XQ6o2aQ7Z3dQ7m4TQ8s6TQ9P6eQ9Q6fQ9S6iQ9f7[Q:a8tR:k9T#[cOPXZst!Z!`!o#d#o#{%m&k&n&o&r&t&u&w&{'T'b)O*i+]+g,p,s,x-i.g/n0]0l1r2S2T2V2X2[2_2a3d4z6T6e6f6i7[8t9TQ#YWQ#eYQ%quQ%svS%uw!gS(S#W(VQ(Y#ZQ(t#uQ(y#xQ)R$OQ)S$PQ)T$QQ)U$RQ)V$SQ)W$TQ)X$UQ)Y$VQ)Z$WQ)[$XQ)^$ZQ)`$_Q)b$aQ)g$eW)q$n)s/V4TQ+d%tQ+x&RS-Z'X2pQ-x'rS-}(T.PQ.S(]Q.U(dQ.s(xQ.v(zQ.z<UQ.|<XQ.}<YQ/O<]Q/b)}Q0p+XQ2k-UQ2n-XQ3O-qQ3V.VQ3k.tQ3p<^Q3q<_Q3r<`Q3s<aQ3t<bQ3u<cQ3v<dQ3w<eQ3x<fQ3y<gQ3z<hQ3{.{Q3|<kQ4P<nQ4Q<{Q4X<iQ5X0rQ5c1SQ6u=OQ6{3QQ7Q3WQ7a3lQ7b=PQ7k=RQ7l=ZQ8k5wQ9X6sQ9]6|Q9g=[Q9m=eQ9n=fQ:o9_Q;W:ZQ;`:mQ<W#SR=v>SR#[WR'Z!el!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}S'V!e-]U*j$|*Z*oS-Y'W'_S0U*k*qQ0^*rQ2u-cQ4v0[R4{0_R({#xQ!fQT-d'`-e]!qQ!r'`-e1o5{Q#p]R'i<VR)f$dY!uQ'`-e1o5{Q'k!rS'u!v!yS'w!z5}S-t'l'mQ-v'nR3T-uT#kZ%eS#jZ%eS%km,oU(g#h#i#lS.Y(h(iQ.^(jQ0t+^Q3Y.ZU3Z.[.]._S7S3[3]R9`7Td#^W#W#Z%h(T(^*Y+Z.T/mr#gZm#h#i#l%e(h(i(j+^.Z.[.]._3[3]7TS*]$x*bQ/t*^Q2U,oQ2l-VQ4`/pQ6q2dQ7s4aQ9W6rT=m'X+[V#aW%h*YU#`W%h*YS(U#W(^U(Z#Z+Z/mS-['X+[T.O(T.TV'^!e%i*ZQ$lfR)x$qT)m$l)nR4V/UT*_$x*bT*h${*YQ0w+fQ1g,VQ3_.fQ5t1iQ6P1qQ7X3cQ8r6SQ9c7WQ:^8qQ:p9bQ;Z:`Q;c:rQ;n;[R;q;dnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&l!VR,h&itmOXst!U!V!Z#d%m&i&r&t&u&w,s,x2[2_R,o&oT%lm,oR1k,XR,g&gQ&U|S+}&V&WR1^,OR+s&PT&p!W&sT&q!W&sT2^,x2_",
        nodeNames: "\u26a0 ArithOp ArithOp ?. JSXStartTag LineComment BlockComment Script Hashbang ExportDeclaration export Star as VariableName String Escape from ; default FunctionDeclaration async function VariableDefinition > < TypeParamList in out const TypeDefinition extends ThisType this LiteralType ArithOp Number BooleanLiteral TemplateType InterpolationEnd Interpolation InterpolationStart NullType null VoidType void TypeofType typeof MemberExpression . PropertyName [ TemplateString Escape Interpolation super RegExp ] ArrayExpression Spread , } { ObjectExpression Property async get set PropertyDefinition Block : NewTarget new NewExpression ) ( ArgList UnaryExpression delete LogicOp BitOp YieldExpression yield AwaitExpression await ParenthesizedExpression ClassExpression class ClassBody MethodDeclaration Decorator @ MemberExpression PrivatePropertyName CallExpression TypeArgList CompareOp < declare Privacy static abstract override PrivatePropertyDefinition PropertyDeclaration readonly accessor Optional TypeAnnotation Equals StaticBlock FunctionExpression ArrowFunction ParamList ParamList ArrayPattern ObjectPattern PatternProperty Privacy readonly Arrow MemberExpression BinaryExpression ArithOp ArithOp ArithOp ArithOp BitOp CompareOp instanceof satisfies CompareOp BitOp BitOp BitOp LogicOp LogicOp ConditionalExpression LogicOp LogicOp AssignmentExpression UpdateOp PostfixExpression CallExpression InstantiationExpression TaggedTemplateExpression DynamicImport import ImportMeta JSXElement JSXSelfCloseEndTag JSXSelfClosingTag JSXIdentifier JSXBuiltin JSXIdentifier JSXNamespacedName JSXMemberExpression JSXSpreadAttribute JSXAttribute JSXAttributeValue JSXEscape JSXEndTag JSXOpenTag JSXFragmentTag JSXText JSXEscape JSXStartCloseTag JSXCloseTag PrefixCast < ArrowFunction TypeParamList SequenceExpression InstantiationExpression KeyofType keyof UniqueType unique ImportType InferredType infer TypeName ParenthesizedType FunctionSignature ParamList NewSignature IndexedType TupleType Label ArrayType ReadonlyType ObjectType MethodType PropertyType IndexSignature PropertyDefinition CallSignature TypePredicate asserts is NewSignature new UnionType LogicOp IntersectionType LogicOp ConditionalType ParameterizedType ClassDeclaration abstract implements type VariableDeclaration let var using TypeAliasDeclaration InterfaceDeclaration interface EnumDeclaration enum EnumBody NamespaceDeclaration namespace module AmbientDeclaration declare GlobalDeclaration global ClassDeclaration ClassBody AmbientFunctionDeclaration ExportGroup VariableName VariableName ImportDeclaration defer ImportGroup ForStatement for ForSpec ForInSpec ForOfSpec of WhileStatement while WithStatement with DoStatement do IfStatement if else SwitchStatement switch SwitchBody CaseLabel case DefaultLabel TryStatement try CatchClause catch FinallyClause finally ReturnStatement return ThrowStatement throw BreakStatement break ContinueStatement continue DebuggerStatement debugger LabeledStatement ExpressionStatement SingleExpression SingleClassItem",
        maxTerm: 380,
        context: uU,
        nodeProps: [
          ["isolate", -8, 5, 6, 14, 37, 39, 51, 53, 55, ""],
          ["group", -26, 9, 17, 19, 68, 207, 211, 215, 216, 218, 221, 224, 234, 237, 243, 245, 247, 249, 252, 258, 264, 266, 268, 270, 272, 274, 275, "Statement", -34, 13, 14, 32, 35, 36, 42, 51, 54, 55, 57, 62, 70, 72, 76, 80, 82, 84, 85, 110, 111, 120, 121, 136, 139, 141, 142, 143, 144, 145, 147, 148, 167, 169, 171, "Expression", -23, 31, 33, 37, 41, 43, 45, 173, 175, 177, 178, 180, 181, 182, 184, 185, 186, 188, 189, 190, 201, 203, 205, 206, "Type", -3, 88, 103, 109, "ClassItem"],
          ["openedBy", 23, "<", 38, "InterpolationStart", 56, "[", 60, "{", 73, "(", 160, "JSXStartCloseTag"],
          ["closedBy", -2, 24, 168, ">", 40, "InterpolationEnd", 50, "]", 61, "}", 74, ")", 165, "JSXEndTag"]
        ],
        propSources: [jU],
        skippedNodes: [0, 5, 6, 278],
        repeatNodeCount: 37,
        tokenData: "$Fq07[R!bOX%ZXY+gYZ-yZ[+g[]%Z]^.c^p%Zpq+gqr/mrs3cst:_tuEruvJSvwLkwx! Yxy!'iyz!(sz{!)}{|!,q|}!.O}!O!,q!O!P!/Y!P!Q!9j!Q!R#:O!R![#<_![!]#I_!]!^#Jk!^!_#Ku!_!`$![!`!a$$v!a!b$*T!b!c$,r!c!}Er!}#O$-|#O#P$/W#P#Q$4o#Q#R$5y#R#SEr#S#T$7W#T#o$8b#o#p$<r#p#q$=h#q#r$>x#r#s$@U#s$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$I|Er$I|$I}$Dk$I}$JO$Dk$JO$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr(n%d_$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z&j&hT$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c&j&zP;=`<%l&c'|'U]$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!b(SU(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!b(iP;=`<%l'}'|(oP;=`<%l&}'[(y]$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(rp)wU(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)rp*^P;=`<%l)r'[*dP;=`<%l(r#S*nX(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g#S+^P;=`<%l*g(n+dP;=`<%l%Z07[+rq$i&j(Wp(Z!b'|0/lOX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p$f%Z$f$g+g$g#BY%Z#BY#BZ+g#BZ$IS%Z$IS$I_+g$I_$JT%Z$JT$JU+g$JU$KV%Z$KV$KW+g$KW&FU%Z&FU&FV+g&FV;'S%Z;'S;=`+a<%l?HT%Z?HT?HU+g?HUO%Z07[.ST(X#S$i&j'}0/lO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c07[.n_$i&j(Wp(Z!b'}0/lOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)3p/x`$i&j!p),Q(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW1V`#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`2X!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW2d_#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At3l_(V':f$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k(^4r_$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k&z5vX$i&jOr5qrs6cs!^5q!^!_6y!_#o5q#o#p6y#p;'S5q;'S;=`7h<%lO5q&z6jT$d`$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c`6|TOr6yrs7]s;'S6y;'S;=`7b<%lO6y`7bO$d``7eP;=`<%l6y&z7kP;=`<%l5q(^7w]$d`$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!r8uZ(Z!bOY8pYZ6yZr8prs9hsw8pwx6yx#O8p#O#P6y#P;'S8p;'S;=`:R<%lO8p!r9oU$d`(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!r:UP;=`<%l8p(^:[P;=`<%l4k%9[:hh$i&j(Wp(Z!bOY%ZYZ&cZq%Zqr<Srs&}st%ZtuCruw%Zwx(rx!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr(r<__WS$i&j(Wp(Z!bOY<SYZ&cZr<Srs=^sw<Swx@nx!^<S!^!_Bm!_#O<S#O#P>`#P#o<S#o#pBm#p;'S<S;'S;=`Cl<%lO<S(Q=g]WS$i&j(Z!bOY=^YZ&cZw=^wx>`x!^=^!^!_?q!_#O=^#O#P>`#P#o=^#o#p?q#p;'S=^;'S;=`@h<%lO=^&n>gXWS$i&jOY>`YZ&cZ!^>`!^!_?S!_#o>`#o#p?S#p;'S>`;'S;=`?k<%lO>`S?XSWSOY?SZ;'S?S;'S;=`?e<%lO?SS?hP;=`<%l?S&n?nP;=`<%l>`!f?xWWS(Z!bOY?qZw?qwx?Sx#O?q#O#P?S#P;'S?q;'S;=`@b<%lO?q!f@eP;=`<%l?q(Q@kP;=`<%l=^'`@w]WS$i&j(WpOY@nYZ&cZr@nrs>`s!^@n!^!_Ap!_#O@n#O#P>`#P#o@n#o#pAp#p;'S@n;'S;=`Bg<%lO@ntAwWWS(WpOYApZrAprs?Ss#OAp#O#P?S#P;'SAp;'S;=`Ba<%lOAptBdP;=`<%lAp'`BjP;=`<%l@n#WBvYWS(Wp(Z!bOYBmZrBmrs?qswBmwxApx#OBm#O#P?S#P;'SBm;'S;=`Cf<%lOBm#WCiP;=`<%lBm(rCoP;=`<%l<S%9[C}i$i&j(o%1l(Wp(Z!bOY%ZYZ&cZr%Zrs&}st%ZtuCruw%Zwx(rx!Q%Z!Q![Cr![!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr%9[EoP;=`<%lCr07[FRk$i&j(Wp(Z!b$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr+dHRk$i&j(Wp(Z!b$]#tOY%ZYZ&cZr%Zrs&}st%ZtuGvuw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Gv![!^%Z!^!_*g!_!c%Z!c!}Gv!}#O%Z#O#P&c#P#R%Z#R#SGv#S#T%Z#T#oGv#o#p*g#p$g%Z$g;'SGv;'S;=`Iv<%lOGv+dIyP;=`<%lGv07[JPP;=`<%lEr(KWJ_`$i&j(Wp(Z!b#p(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWKl_$i&j$Q(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,#xLva(z+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sv%ZvwM{wx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWNW`$i&j#z(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At! c_(Y';W$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b'l!!i_$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b&z!#mX$i&jOw!#hwx6cx!^!#h!^!_!$Y!_#o!#h#o#p!$Y#p;'S!#h;'S;=`!$r<%lO!#h`!$]TOw!$Ywx7]x;'S!$Y;'S;=`!$l<%lO!$Y`!$oP;=`<%l!$Y&z!$uP;=`<%l!#h'l!%R]$d`$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r!Q!&PZ(WpOY!%zYZ!$YZr!%zrs!$Ysw!%zwx!&rx#O!%z#O#P!$Y#P;'S!%z;'S;=`!']<%lO!%z!Q!&yU$d`(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)r!Q!'`P;=`<%l!%z'l!'fP;=`<%l!!b/5|!'t_!l/.^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#&U!)O_!k!Lf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z-!n!*[b$i&j(Wp(Z!b(U%&f#q(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rxz%Zz{!+d{!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW!+o`$i&j(Wp(Z!b#n(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;x!,|`$i&j(Wp(Z!br+4YOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,$U!.Z_!]+Jf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!/ec$i&j(Wp(Z!b!Q.2^OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!0p!P!Q%Z!Q![!3Y![!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!0ya$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!2O!P!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!2Z_![!L^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!3eg$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!3Y![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S!3Y#S#X%Z#X#Y!4|#Y#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!5Vg$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx{%Z{|!6n|}%Z}!O!6n!O!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!6wc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!8_c$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!9uf$i&j(Wp(Z!b#o(ChOY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcxz!;Zz{#-}{!P!;Z!P!Q#/d!Q!^!;Z!^!_#(i!_!`#7S!`!a#8i!a!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z?O!;fb$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z>^!<w`$i&j(Z!b!X7`OY!<nYZ&cZw!<nwx!=yx!P!<n!P!Q!Eq!Q!^!<n!^!_!Gr!_!}!<n!}#O!KS#O#P!Dy#P#o!<n#o#p!Gr#p;'S!<n;'S;=`!L]<%lO!<n<z!>Q^$i&j!X7`OY!=yYZ&cZ!P!=y!P!Q!>|!Q!^!=y!^!_!@c!_!}!=y!}#O!CW#O#P!Dy#P#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!?Td$i&j!X7`O!^&c!_#W&c#W#X!>|#X#Z&c#Z#[!>|#[#]&c#]#^!>|#^#a&c#a#b!>|#b#g&c#g#h!>|#h#i&c#i#j!>|#j#k!>|#k#m&c#m#n!>|#n#o&c#p;'S&c;'S;=`&w<%lO&c7`!@hX!X7`OY!@cZ!P!@c!P!Q!AT!Q!}!@c!}#O!Ar#O#P!Bq#P;'S!@c;'S;=`!CQ<%lO!@c7`!AYW!X7`#W#X!AT#Z#[!AT#]#^!AT#a#b!AT#g#h!AT#i#j!AT#j#k!AT#m#n!AT7`!AuVOY!ArZ#O!Ar#O#P!B[#P#Q!@c#Q;'S!Ar;'S;=`!Bk<%lO!Ar7`!B_SOY!ArZ;'S!Ar;'S;=`!Bk<%lO!Ar7`!BnP;=`<%l!Ar7`!BtSOY!@cZ;'S!@c;'S;=`!CQ<%lO!@c7`!CTP;=`<%l!@c<z!C][$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#O!CW#O#P!DR#P#Q!=y#Q#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DWX$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DvP;=`<%l!CW<z!EOX$i&jOY!=yYZ&cZ!^!=y!^!_!@c!_#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!EnP;=`<%l!=y>^!Ezl$i&j(Z!b!X7`OY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#W&}#W#X!Eq#X#Z&}#Z#[!Eq#[#]&}#]#^!Eq#^#a&}#a#b!Eq#b#g&}#g#h!Eq#h#i&}#i#j!Eq#j#k!Eq#k#m&}#m#n!Eq#n#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}8r!GyZ(Z!b!X7`OY!GrZw!Grwx!@cx!P!Gr!P!Q!Hl!Q!}!Gr!}#O!JU#O#P!Bq#P;'S!Gr;'S;=`!J|<%lO!Gr8r!Hse(Z!b!X7`OY'}Zw'}x#O'}#P#W'}#W#X!Hl#X#Z'}#Z#[!Hl#[#]'}#]#^!Hl#^#a'}#a#b!Hl#b#g'}#g#h!Hl#h#i'}#i#j!Hl#j#k!Hl#k#m'}#m#n!Hl#n;'S'};'S;=`(f<%lO'}8r!JZX(Z!bOY!JUZw!JUwx!Arx#O!JU#O#P!B[#P#Q!Gr#Q;'S!JU;'S;=`!Jv<%lO!JU8r!JyP;=`<%l!JU8r!KPP;=`<%l!Gr>^!KZ^$i&j(Z!bOY!KSYZ&cZw!KSwx!CWx!^!KS!^!_!JU!_#O!KS#O#P!DR#P#Q!<n#Q#o!KS#o#p!JU#p;'S!KS;'S;=`!LV<%lO!KS>^!LYP;=`<%l!KS>^!L`P;=`<%l!<n=l!Ll`$i&j(Wp!X7`OY!LcYZ&cZr!Lcrs!=ys!P!Lc!P!Q!Mn!Q!^!Lc!^!_# o!_!}!Lc!}#O#%P#O#P!Dy#P#o!Lc#o#p# o#p;'S!Lc;'S;=`#&Y<%lO!Lc=l!Mwl$i&j(Wp!X7`OY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#W(r#W#X!Mn#X#Z(r#Z#[!Mn#[#](r#]#^!Mn#^#a(r#a#b!Mn#b#g(r#g#h!Mn#h#i(r#i#j!Mn#j#k!Mn#k#m(r#m#n!Mn#n#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r8Q# vZ(Wp!X7`OY# oZr# ors!@cs!P# o!P!Q#!i!Q!}# o!}#O#$R#O#P!Bq#P;'S# o;'S;=`#$y<%lO# o8Q#!pe(Wp!X7`OY)rZr)rs#O)r#P#W)r#W#X#!i#X#Z)r#Z#[#!i#[#])r#]#^#!i#^#a)r#a#b#!i#b#g)r#g#h#!i#h#i)r#i#j#!i#j#k#!i#k#m)r#m#n#!i#n;'S)r;'S;=`*Z<%lO)r8Q#$WX(WpOY#$RZr#$Rrs!Ars#O#$R#O#P!B[#P#Q# o#Q;'S#$R;'S;=`#$s<%lO#$R8Q#$vP;=`<%l#$R8Q#$|P;=`<%l# o=l#%W^$i&j(WpOY#%PYZ&cZr#%Prs!CWs!^#%P!^!_#$R!_#O#%P#O#P!DR#P#Q!Lc#Q#o#%P#o#p#$R#p;'S#%P;'S;=`#&S<%lO#%P=l#&VP;=`<%l#%P=l#&]P;=`<%l!Lc?O#&kn$i&j(Wp(Z!b!X7`OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#W%Z#W#X#&`#X#Z%Z#Z#[#&`#[#]%Z#]#^#&`#^#a%Z#a#b#&`#b#g%Z#g#h#&`#h#i%Z#i#j#&`#j#k#&`#k#m%Z#m#n#&`#n#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z9d#(r](Wp(Z!b!X7`OY#(iZr#(irs!Grsw#(iwx# ox!P#(i!P!Q#)k!Q!}#(i!}#O#+`#O#P!Bq#P;'S#(i;'S;=`#,`<%lO#(i9d#)th(Wp(Z!b!X7`OY*gZr*grs'}sw*gwx)rx#O*g#P#W*g#W#X#)k#X#Z*g#Z#[#)k#[#]*g#]#^#)k#^#a*g#a#b#)k#b#g*g#g#h#)k#h#i*g#i#j#)k#j#k#)k#k#m*g#m#n#)k#n;'S*g;'S;=`+Z<%lO*g9d#+gZ(Wp(Z!bOY#+`Zr#+`rs!JUsw#+`wx#$Rx#O#+`#O#P!B[#P#Q#(i#Q;'S#+`;'S;=`#,Y<%lO#+`9d#,]P;=`<%l#+`9d#,cP;=`<%l#(i?O#,o`$i&j(Wp(Z!bOY#,fYZ&cZr#,frs!KSsw#,fwx#%Px!^#,f!^!_#+`!_#O#,f#O#P!DR#P#Q!;Z#Q#o#,f#o#p#+`#p;'S#,f;'S;=`#-q<%lO#,f?O#-tP;=`<%l#,f?O#-zP;=`<%l!;Z07[#.[b$i&j(Wp(Z!b(O0/l!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z07[#/o_$i&j(Wp(Z!bT0/lOY#/dYZ&cZr#/drs#0nsw#/dwx#4Ox!^#/d!^!_#5}!_#O#/d#O#P#1p#P#o#/d#o#p#5}#p;'S#/d;'S;=`#6|<%lO#/d06j#0w]$i&j(Z!bT0/lOY#0nYZ&cZw#0nwx#1px!^#0n!^!_#3R!_#O#0n#O#P#1p#P#o#0n#o#p#3R#p;'S#0n;'S;=`#3x<%lO#0n05W#1wX$i&jT0/lOY#1pYZ&cZ!^#1p!^!_#2d!_#o#1p#o#p#2d#p;'S#1p;'S;=`#2{<%lO#1p0/l#2iST0/lOY#2dZ;'S#2d;'S;=`#2u<%lO#2d0/l#2xP;=`<%l#2d05W#3OP;=`<%l#1p01O#3YW(Z!bT0/lOY#3RZw#3Rwx#2dx#O#3R#O#P#2d#P;'S#3R;'S;=`#3r<%lO#3R01O#3uP;=`<%l#3R06j#3{P;=`<%l#0n05x#4X]$i&j(WpT0/lOY#4OYZ&cZr#4Ors#1ps!^#4O!^!_#5Q!_#O#4O#O#P#1p#P#o#4O#o#p#5Q#p;'S#4O;'S;=`#5w<%lO#4O00^#5XW(WpT0/lOY#5QZr#5Qrs#2ds#O#5Q#O#P#2d#P;'S#5Q;'S;=`#5q<%lO#5Q00^#5tP;=`<%l#5Q05x#5zP;=`<%l#4O01p#6WY(Wp(Z!bT0/lOY#5}Zr#5}rs#3Rsw#5}wx#5Qx#O#5}#O#P#2d#P;'S#5};'S;=`#6v<%lO#5}01p#6yP;=`<%l#5}07[#7PP;=`<%l#/d)3h#7ab$i&j$Q(Ch(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;ZAt#8vb$Z#t$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z'Ad#:Zp$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#U%Z#U#V#?i#V#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#d#Bq#d#l%Z#l#m#Es#m#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#<jk$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#>j_$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#?rd$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#A]f$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Bzc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Dbe$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#E|g$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Gpi$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x#Il_!g$b$i&j$O)Lv(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)[#Jv_al$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f#LS^h#)`#R-<U(Wp(Z!b$n7`OY*gZr*grs'}sw*gwx)rx!P*g!P!Q#MO!Q!^*g!^!_#Mt!_!`$ f!`#O*g#P;'S*g;'S;=`+Z<%lO*g(n#MXX$k&j(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El#M}Z#r(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx!_*g!_!`#Np!`#O*g#P;'S*g;'S;=`+Z<%lO*g(El#NyX$Q(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El$ oX#s(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g*)x$!ga#`*!Y$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`!a$#l!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(K[$#w_#k(Cl$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x$%Vag!*r#s(Ch$f#|$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`$&[!`!a$'f!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$&g_#s(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$'qa#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`!a$(v!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$)R`#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(Kd$*`a(r(Ct$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!a%Z!a!b$+e!b#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$+p`$i&j#{(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z%#`$,}_!|$Ip$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f$.X_!S0,v$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(n$/]Z$i&jO!^$0O!^!_$0f!_#i$0O#i#j$0k#j#l$0O#l#m$2^#m#o$0O#o#p$0f#p;'S$0O;'S;=`$4i<%lO$0O(n$0VT_#S$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c#S$0kO_#S(n$0p[$i&jO!Q&c!Q![$1f![!^&c!_!c&c!c!i$1f!i#T&c#T#Z$1f#Z#o&c#o#p$3|#p;'S&c;'S;=`&w<%lO&c(n$1kZ$i&jO!Q&c!Q![$2^![!^&c!_!c&c!c!i$2^!i#T&c#T#Z$2^#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$2cZ$i&jO!Q&c!Q![$3U![!^&c!_!c&c!c!i$3U!i#T&c#T#Z$3U#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$3ZZ$i&jO!Q&c!Q![$0O![!^&c!_!c&c!c!i$0O!i#T&c#T#Z$0O#Z#o&c#p;'S&c;'S;=`&w<%lO&c#S$4PR!Q![$4Y!c!i$4Y#T#Z$4Y#S$4]S!Q![$4Y!c!i$4Y#T#Z$4Y#q#r$0f(n$4lP;=`<%l$0O#1[$4z_!Y#)l$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$6U`#x(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;p$7c_$i&j(Wp(Z!b(a+4QOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$8qk$i&j(Wp(Z!b(T,2j$_#t(e$I[OY%ZYZ&cZr%Zrs&}st%Ztu$8buw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$8b![!^%Z!^!_*g!_!c%Z!c!}$8b!}#O%Z#O#P&c#P#R%Z#R#S$8b#S#T%Z#T#o$8b#o#p*g#p$g%Z$g;'S$8b;'S;=`$<l<%lO$8b+d$:qk$i&j(Wp(Z!b$_#tOY%ZYZ&cZr%Zrs&}st%Ztu$:fuw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$:f![!^%Z!^!_*g!_!c%Z!c!}$:f!}#O%Z#O#P&c#P#R%Z#R#S$:f#S#T%Z#T#o$:f#o#p*g#p$g%Z$g;'S$:f;'S;=`$<f<%lO$:f+d$<iP;=`<%l$:f07[$<oP;=`<%l$8b#Jf$<{X!_#Hb(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g,#x$=sa(y+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p#q$+e#q;'S%Z;'S;=`+a<%lO%Z)>v$?V_!^(CdvBr$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z?O$@a_!q7`$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$Aq|$i&j(Wp(Z!b'|0/l$]#t(T,2j(e$I[OX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr07[$D|k$i&j(Wp(Z!b'}0/l$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr",
        tokenizers: [NU, LU, GU, iU, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, YU, new nU("$S~RRtu[#O#Pg#S#T#|~_P#o#pb~gOx~~jVO#i!P#i#j!U#j#l!P#l#m!q#m;'S!P;'S;=`#v<%lO!P~!UO!U~~!XS!Q![!e!c!i!e#T#Z!e#o#p#Z~!hR!Q![!q!c!i!q#T#Z!q~!tR!Q![!}!c!i!}#T#Z!}~#QR!Q![!P!c!i!P#T#Z!P~#^R!Q![#g!c!i#g#T#Z#g~#jS!Q![#g!c!i#g#T#Z#g#q#r!P~#yP;=`<%l!P~$RO(c~~", 141, 340), new nU("j~RQYZXz{^~^O(Q~~aP!P!Qd~iO(R~~", 25, 323)],
        topRules: {
          Script: [0, 7],
          SingleExpression: [1, 276],
          SingleClassItem: [2, 277]
        },
        dialects: {
          jsx: 0,
          ts: 15175
        },
        dynamicPrecedences: {
          80: 1,
          82: 1,
          94: 1,
          169: 1,
          199: 1
        },
        specialized: [{
          term: 327,
          get: UU => eU[UU] || -1
        }, {
          term: 343,
          get: UU => QU[UU] || -1
        }, {
          term: 95,
          get: UU => tU[UU] || -1
        }],
        tokenPrec: 15201
      });
    var yU = aU(55736),
      kU = aU(55719),
      oU = aU(55725),
      gU = aU(55715);
    const mU = [(0, gU.v)("function ${name}(${params}) {\n\t${}\n}", {
        label: "function",
        detail: "definition",
        type: "keyword"
      }), (0, gU.v)("for (let ${index} = 0; ${index} < ${bound}; ${index}++) {\n\t${}\n}", {
        label: "for",
        detail: "loop",
        type: "keyword"
      }), (0, gU.v)("for (let ${name} of ${collection}) {\n\t${}\n}", {
        label: "for",
        detail: "of loop",
        type: "keyword"
      }), (0, gU.v)("do {\n\t${}\n} while (${})", {
        label: "do",
        detail: "loop",
        type: "keyword"
      }), (0, gU.v)("while (${}) {\n\t${}\n}", {
        label: "while",
        detail: "loop",
        type: "keyword"
      }), (0, gU.v)("try {\n\t${}\n} catch (${error}) {\n\t${}\n}", {
        label: "try",
        detail: "/ catch block",
        type: "keyword"
      }), (0, gU.v)("if (${}) {\n\t${}\n}", {
        label: "if",
        detail: "block",
        type: "keyword"
      }), (0, gU.v)("if (${}) {\n\t${}\n} else {\n\t${}\n}", {
        label: "if",
        detail: "/ else block",
        type: "keyword"
      }), (0, gU.v)("class ${name} {\n\tconstructor(${params}) {\n\t\t${}\n\t}\n}", {
        label: "class",
        detail: "definition",
        type: "keyword"
      }), (0, gU.v)('import {${names}} from "${module}"\n${}', {
        label: "import",
        detail: "named",
        type: "keyword"
      }), (0, gU.v)('import ${name} from "${module}"\n${}', {
        label: "import",
        detail: "default",
        type: "keyword"
      })],
      wU = mU.concat([(0, gU.v)("interface ${name} {\n\t${}\n}", {
        label: "interface",
        detail: "definition",
        type: "keyword"
      }), (0, gU.v)("type ${name} = ${type}", {
        label: "type",
        detail: "definition",
        type: "keyword"
      }), (0, gU.v)("enum ${name} {\n\t${}\n}", {
        label: "enum",
        detail: "definition",
        type: "keyword"
      })]),
      OU = new EU.n,
      Up = new Set(["Script", "Block", "FunctionExpression", "FunctionDeclaration", "ArrowFunction", "MethodDeclaration", "ForStatement"]);

    function pp(UU) {
      return (pU, aU) => {
        let EU = pU.node.getChild("VariableDefinition");
        return EU && aU(EU, UU), !0
      }
    }
    const ap = ["FunctionDeclaration"],
      Ep = {
        FunctionDeclaration: pp("function"),
        ClassDeclaration: pp("class"),
        ClassExpression: () => !0,
        EnumDeclaration: pp("constant"),
        TypeAliasDeclaration: pp("type"),
        NamespaceDeclaration: pp("namespace"),
        VariableDefinition(UU, pU) {
          UU.matchContext(ap) || pU(UU, "variable")
        },
        TypeDefinition(UU, pU) {
          pU(UU, "type")
        },
        __proto__: null
      };

    function cp(UU, pU) {
      let aU = OU.get(pU);
      if (aU) return aU;
      let cU = [],
        XU = !0;

      function dU(pU, aU) {
        let EU = UU.sliceString(pU.from, pU.to);
        cU.push({
          label: EU,
          type: aU
        })
      }
      return pU.cursor(EU.f.IncludeAnonymous).iterate((pU => {
        if (XU) XU = !1;
        else if (pU.name) {
          let UU = Ep[pU.name];
          if (UU && UU(pU, dU) || Up.has(pU.name)) return !1
        } else if (pU.to - pU.from > 8192) {
          for (let aU of cp(UU, pU.node)) cU.push(aU);
          return !1
        }
      })), OU.set(pU, cU), cU
    }
    const Xp = /^[\w$\xa1-\uffff][\w$\d\xa1-\uffff]*$/,
      dp = ["TemplateString", "String", "RegExp", "LineComment", "BlockComment", "VariableDefinition", "TypeDefinition", "Label", "PropertyDefinition", "PropertyName", "PrivatePropertyDefinition", "PrivatePropertyName", "JSXText", "JSXAttributeValue", "JSXOpenTag", "JSXCloseTag", "JSXSelfClosingTag", ".", "?."];

    function Hp(UU) {
      let pU = (0, yU.hb)(UU.state).resolveInner(UU.pos, -1);
      if (dp.indexOf(pU.name) > -1) return null;
      let aU = "VariableName" == pU.name || pU.to - pU.from < 20 && Xp.test(UU.state.sliceDoc(pU.from, pU.to));
      if (!aU && !UU.explicit) return null;
      let EU = [];
      for (let cU = pU; cU; cU = cU.parent) Up.has(cU.name) && (EU = EU.concat(cp(UU.state.doc, cU)));
      return {
        options: EU,
        from: aU ? pU.from : UU.pos,
        validFor: Xp
      }
    }
    const sp = yU.h.define({
        name: "javascript",
        parser: JU.configure({
          props: [yU.X.add({
            IfStatement: (0, yU.p)({
              except: /^\s*({|else\b)/
            }),
            TryStatement: (0, yU.p)({
              except: /^\s*({|catch\b|finally\b)/
            }),
            LabeledStatement: yU.x,
            SwitchBody: UU => {
              let pU = UU.textAfter,
                aU = /^\s*\}/.test(pU),
                EU = /^\s*(case|default)\b/.test(pU);
              return UU.baseIndent + (aU ? 0 : EU ? 1 : 2) * UU.unit
            },
            Block: (0, yU.v)({
              closing: "}"
            }),
            ArrowFunction: UU => UU.baseIndent + UU.unit,
            "TemplateString BlockComment": () => null,
            "Statement Property": (0, yU.p)({
              except: /^\s*{/
            }),
            JSXElement(UU) {
              let pU = /^\s*<\//.test(UU.textAfter);
              return UU.lineIndent(UU.node.from) + (pU ? 0 : UU.unit)
            },
            JSXEscape(UU) {
              let pU = /\s*\}/.test(UU.textAfter);
              return UU.lineIndent(UU.node.from) + (pU ? 0 : UU.unit)
            },
            "JSXOpenTag JSXSelfClosingTag": UU => UU.column(UU.node.from) + UU.unit
          }), yU.H.add({
            "Block ClassBody SwitchBody EnumBody ObjectExpression ArrayExpression ObjectType": yU.B,
            BlockComment: UU => ({
              from: UU.from + 2,
              to: UU.to - 2
            }),
            JSXElement(UU) {
              let pU = UU.firstChild;
              if (!pU || "JSXSelfClosingTag" == pU.name) return null;
              let aU = UU.lastChild;
              return {
                from: pU.to,
                to: aU.type.isError ? UU.to : aU.from
              }
            },
            "JSXSelfClosingTag JSXOpenTag"(UU) {
              var pU;
              let aU = null === (pU = UU.firstChild) || void 0 === pU ? void 0 : pU.nextSibling,
                EU = UU.lastChild;
              return !aU || aU.type.isError ? null : {
                from: aU.to,
                to: EU.type.isError ? UU.to : EU.from
              }
            }
          })]
        }),
        languageData: {
          closeBrackets: {
            brackets: ["(", "[", "{", "'", '"', "`"]
          },
          commentTokens: {
            line: "//",
            block: {
              open: "/*",
              close: "*/"
            }
          },
          indentOnInput: /^\s*(?:case |default:|\{|\}|<\/)$/,
          wordChars: "$"
        }
      }),
      hp = {
        test: UU => /^JSX/.test(UU.name),
        facet: (0, yU.u)({
          commentTokens: {
            block: {
              open: "{/*",
              close: "*/}"
            }
          }
        })
      },
      Dp = sp.configure({
        dialect: "ts"
      }, "typescript"),
      vp = sp.configure({
        dialect: "jsx",
        props: [yU.bb.add((UU => UU.isTop ? [hp] : void 0))]
      }),
      Ap = sp.configure({
        dialect: "jsx ts",
        props: [yU.bb.add((UU => UU.isTop ? [hp] : void 0))]
      }, "typescript");
    let np = UU => ({
      label: UU,
      type: "keyword"
    });
    const Mp = "break case const continue default delete export extends false finally in instanceof let new return static super switch this throw true typeof var yield".split(" ").map(np),
      Kp = Mp.concat(["declare", "implements", "private", "protected", "public"].map(np));

    function Vp() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        pU = UU.jsx ? UU.typescript ? Ap : vp : UU.typescript ? Dp : sp,
        aU = UU.typescript ? wU.concat(Kp) : mU.concat(Mp);
      return new yU.j(pU, [sp.data.of({
        autocomplete: (0, gU.u)(dp, (0, gU.o)(aU))
      }), sp.data.of({
        autocomplete: Hp
      }), UU.jsx ? Tp : []])
    }

    function bp(UU) {
      for (;;) {
        if ("JSXOpenTag" == UU.name || "JSXSelfClosingTag" == UU.name || "JSXFragmentTag" == UU.name) return UU;
        if ("JSXEscape" == UU.name || !UU.parent) return null;
        UU = UU.parent
      }
    }

    function Cp(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : UU.length;
      for (let EU = null === pU || void 0 === pU ? void 0 : pU.firstChild; EU; EU = EU.nextSibling)
        if ("JSXIdentifier" == EU.name || "JSXBuiltin" == EU.name || "JSXNamespacedName" == EU.name || "JSXMemberExpression" == EU.name) return UU.sliceString(EU.from, Math.min(EU.to, aU));
      return ""
    }
    const rp = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      Tp = oU.i.inputHandler.of(((UU, pU, aU, EU, cU) => {
        if ((rp ? UU.composing : UU.compositionStarted) || UU.state.readOnly || pU != aU || ">" != EU && "/" != EU || !sp.isActiveAt(UU.state, pU, -1)) return !1;
        let XU = cU(),
          {
            state: dU
          } = XU,
          HU = dU.changeByRange((UU => {
            var pU;
            let aU, {
                head: cU
              } = UU,
              XU = (0, yU.hb)(dU).resolveInner(cU - 1, -1);
            if ("JSXStartTag" == XU.name && (XU = XU.parent), dU.doc.sliceString(cU - 1, cU) != EU || "JSXAttributeValue" == XU.name && XU.to > cU);
            else {
              if (">" == EU && "JSXFragmentTag" == XU.name) return {
                range: UU,
                changes: {
                  from: cU,
                  insert: "</>"
                }
              };
              if ("/" == EU && "JSXStartCloseTag" == XU.name) {
                let UU = XU.parent,
                  EU = UU.parent;
                if (EU && UU.from == cU - 2 && ((aU = Cp(dU.doc, EU.firstChild, cU)) || "JSXFragmentTag" == (null === (pU = EU.firstChild) || void 0 === pU ? void 0 : pU.name))) {
                  let UU = `${aU}>`;
                  return {
                    range: kU.n.cursor(cU + UU.length, -1),
                    changes: {
                      from: cU,
                      insert: UU
                    }
                  }
                }
              } else if (">" == EU) {
                let pU = bp(XU);
                if (pU && "JSXOpenTag" == pU.name && !/^\/?>|^<\//.test(dU.doc.sliceString(cU, cU + 2)) && (aU = Cp(dU.doc, pU, cU))) return {
                  range: UU,
                  changes: {
                    from: cU,
                    insert: `</${aU}>`
                  }
                }
              }
            }
            return {
              range: UU
            }
          }));
        return !HU.changes.empty && (UU.dispatch([XU, dU.update(HU, {
          userEvent: "input.complete",
          scrollIntoView: !0
        })]), !0)
      }))
  },
  55736: (UU, pU, aU) => {
    aU.d(pU, {
      $: () => op,
      A: () => qp,
      B: () => Up,
      E: () => Mp,
      H: () => OU,
      L: () => CU,
      P: () => zU,
      T: () => uU,
      X: () => NU,
      Y: () => mU,
      Z: () => BU,
      _: () => xU,
      bb: () => vU,
      c: () => Rp,
      db: () => Zp,
      eb: () => bU,
      f: () => YU,
      h: () => MU,
      hb: () => KU,
      j: () => IU,
      m: () => tp,
      p: () => oU,
      r: () => Bp,
      u: () => DU,
      v: () => JU,
      x: () => kU
    });
    var EU, cU = aU(55741),
      XU = aU(55719),
      dU = aU(55725),
      HU = aU(55748),
      sU = aU(55727);
    const hU = new cU.i;

    function DU(UU) {
      return XU.s.define({
        combine: UU ? pU => pU.concat(UU) : void 0
      })
    }
    const vU = new cU.i;
    class AU {
      constructor(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this.data = UU, this.name = EU, XU.o.prototype.hasOwnProperty("tree") || Object.defineProperty(XU.o.prototype, "tree", {
          get() {
            return KU(this)
          }
        }), this.parser = pU, this.extension = [PU.of(this), XU.o.languageData.of(((UU, pU, aU) => {
          let EU = nU(UU, pU, aU),
            cU = EU.type.prop(hU);
          if (!cU) return [];
          let XU = UU.facet(cU),
            dU = EU.type.prop(vU);
          if (dU) {
            let cU = EU.resolve(pU - EU.from, aU);
            for (let pU of dU)
              if (pU.test(cU, UU)) {
                let aU = UU.facet(pU.facet);
                return "replace" == pU.type ? aU : aU.concat(XU)
              }
          }
          return XU
        }))].concat(aU)
      }
      isActiveAt(UU, pU) {
        return nU(UU, pU, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1).type.prop(hU) == this.data
      }
      findRegions(UU) {
        let pU = UU.facet(PU);
        if ((null === pU || void 0 === pU ? void 0 : pU.data) == this.data) return [{
          from: 0,
          to: UU.doc.length
        }];
        if (!pU || !pU.allowsNesting) return [];
        let aU = [],
          EU = (UU, pU) => {
            if (UU.prop(hU) == this.data) return void aU.push({
              from: pU,
              to: pU + UU.length
            });
            let XU = UU.prop(cU.i.mounted);
            if (XU) {
              if (XU.tree.prop(hU) == this.data) {
                if (XU.overlay)
                  for (let UU of XU.overlay) aU.push({
                    from: UU.from + pU,
                    to: UU.to + pU
                  });
                else aU.push({
                  from: pU,
                  to: pU + UU.length
                });
                return
              }
              if (XU.overlay) {
                let UU = aU.length;
                if (EU(XU.tree, XU.overlay[0].from + pU), aU.length > UU) return
              }
            }
            for (let aU = 0; aU < UU.children.length; aU++) {
              let XU = UU.children[aU];
              XU instanceof cU.s && EU(XU, UU.positions[aU] + pU)
            }
          };
        return EU(KU(UU), 0), aU
      }
      get allowsNesting() {
        return !0
      }
    }

    function nU(UU, pU, aU) {
      let EU = UU.facet(PU),
        XU = KU(UU).topNode;
      if (!EU || EU.allowsNesting)
        for (let dU = XU; dU; dU = dU.enter(pU, aU, cU.f.ExcludeBuffers | cU.f.EnterBracketed)) dU.type.isTop && (XU = dU);
      return XU
    }
    AU.setState = XU.L.define();
    class MU extends AU {
      constructor(UU, pU, aU) {
        super(UU, pU, [], aU), this.parser = pU
      }
      static define(UU) {
        let pU = DU(UU.languageData);
        return new MU(pU, UU.parser.configure({
          props: [hU.add((UU => UU.isTop ? pU : void 0))]
        }), UU.name)
      }
      configure(UU, pU) {
        return new MU(this.data, this.parser.configure(UU), pU || this.name)
      }
      get allowsNesting() {
        return this.parser.hasWrappers()
      }
    }

    function KU(UU) {
      let pU = UU.field(AU.state, !1);
      return pU ? pU.tree : cU.s.empty
    }

    function VU(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
      var EU;
      let cU = null === (EU = UU.field(AU.state, !1)) || void 0 === EU ? void 0 : EU.context;
      if (!cU) return null;
      let XU = cU.viewport;
      cU.updateViewport({
        from: 0,
        to: pU
      });
      let dU = cU.isDone(pU) || cU.work(aU, pU) ? cU.tree : null;
      return cU.updateViewport(XU), dU
    }

    function bU(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU.doc.length;
      var aU;
      return (null === (aU = UU.field(AU.state, !1)) || void 0 === aU ? void 0 : aU.context.isDone(pU)) || !1
    }

    function CU(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU.viewport.to,
        aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        EU = VU(UU.state, pU, aU);
      return EU != KU(UU.state) && UU.dispatch({}), !!EU
    }
    class rU {
      constructor(UU) {
        this.doc = UU, this.cursorPos = 0, this.string = "", this.cursor = UU.iter()
      }
      get length() {
        return this.doc.length
      }
      syncTo(UU) {
        return this.string = this.cursor.next(UU - this.cursorPos).value, this.cursorPos = UU + this.string.length, this.cursorPos - this.string.length
      }
      chunk(UU) {
        return this.syncTo(UU), this.string
      }
      get lineChunks() {
        return !0
      }
      read(UU, pU) {
        let aU = this.cursorPos - this.string.length;
        return UU < aU || pU >= this.cursorPos ? this.doc.sliceString(UU, pU) : this.string.slice(UU - aU, pU - aU)
      }
    }
    let TU = null;
    class fU {
      constructor(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          EU = arguments.length > 3 ? arguments[3] : void 0,
          cU = arguments.length > 4 ? arguments[4] : void 0,
          XU = arguments.length > 5 ? arguments[5] : void 0,
          dU = arguments.length > 6 ? arguments[6] : void 0,
          HU = arguments.length > 7 ? arguments[7] : void 0;
        this.parser = UU, this.state = pU, this.fragments = aU, this.tree = EU, this.treeLen = cU, this.viewport = XU, this.skipped = dU, this.scheduleOn = HU, this.parse = null, this.tempSkipped = []
      }
      static create(UU, pU, aU) {
        return new fU(UU, pU, [], cU.s.empty, 0, aU, [], null)
      }
      startParse() {
        return this.parser.startParse(new rU(this.state.doc), this.fragments)
      }
      work(UU, pU) {
        return null != pU && pU >= this.state.doc.length && (pU = void 0), this.tree != cU.s.empty && this.isDone(null !== pU && void 0 !== pU ? pU : this.state.doc.length) ? (this.takeTree(), !0) : this.withContext((() => {
          var aU;
          if ("number" == typeof UU) {
            let pU = Date.now() + UU;
            UU = () => Date.now() > pU
          }
          for (this.parse || (this.parse = this.startParse()), null != pU && (null == this.parse.stoppedAt || this.parse.stoppedAt > pU) && pU < this.state.doc.length && this.parse.stopAt(pU);;) {
            let EU = this.parse.advance();
            if (EU) {
              if (this.fragments = this.withoutTempSkipped(cU.q.addTree(EU, this.fragments, null != this.parse.stoppedAt)), this.treeLen = null !== (aU = this.parse.stoppedAt) && void 0 !== aU ? aU : this.state.doc.length, this.tree = EU, this.parse = null, !(this.treeLen < (null !== pU && void 0 !== pU ? pU : this.state.doc.length))) return !0;
              this.parse = this.startParse()
            }
            if (UU()) return !1
          }
        }))
      }
      takeTree() {
        let UU, pU;
        this.parse && (UU = this.parse.parsedPos) >= this.treeLen && ((null == this.parse.stoppedAt || this.parse.stoppedAt > UU) && this.parse.stopAt(UU), this.withContext((() => {
          for (; !(pU = this.parse.advance()););
        })), this.treeLen = UU, this.tree = pU, this.fragments = this.withoutTempSkipped(cU.q.addTree(this.tree, this.fragments, !0)), this.parse = null)
      }
      withContext(UU) {
        let pU = TU;
        TU = this;
        try {
          return UU()
        } finally {
          TU = pU
        }
      }
      withoutTempSkipped(UU) {
        for (let pU; pU = this.tempSkipped.pop();) UU = WU(UU, pU.from, pU.to);
        return UU
      }
      changes(UU, pU) {
        let {
          fragments: aU,
          tree: EU,
          treeLen: XU,
          viewport: dU,
          skipped: HU
        } = this;
        if (this.takeTree(), !UU.empty) {
          let pU = [];
          if (UU.iterChangedRanges(((UU, aU, EU, cU) => pU.push({
              fromA: UU,
              toA: aU,
              fromB: EU,
              toB: cU
            }))), aU = cU.q.applyChanges(aU, pU), EU = cU.s.empty, XU = 0, dU = {
              from: UU.mapPos(dU.from, -1),
              to: UU.mapPos(dU.to, 1)
            }, this.skipped.length) {
            HU = [];
            for (let pU of this.skipped) {
              let aU = UU.mapPos(pU.from, 1),
                EU = UU.mapPos(pU.to, -1);
              aU < EU && HU.push({
                from: aU,
                to: EU
              })
            }
          }
        }
        return new fU(this.parser, pU, aU, EU, XU, dU, HU, this.scheduleOn)
      }
      updateViewport(UU) {
        if (this.viewport.from == UU.from && this.viewport.to == UU.to) return !1;
        this.viewport = UU;
        let pU = this.skipped.length;
        for (let aU = 0; aU < this.skipped.length; aU++) {
          let {
            from: pU,
            to: EU
          } = this.skipped[aU];
          pU < UU.to && EU > UU.from && (this.fragments = WU(this.fragments, pU, EU), this.skipped.splice(aU--, 1))
        }
        return !(this.skipped.length >= pU) && (this.reset(), !0)
      }
      reset() {
        this.parse && (this.takeTree(), this.parse = null)
      }
      skipUntilInView(UU, pU) {
        this.skipped.push({
          from: UU,
          to: pU
        })
      }
      static getSkippingParser(UU) {
        return new class extends cU.o {
          createParse(pU, aU, EU) {
            let XU = EU[0].from,
              dU = EU[EU.length - 1].to;
            return {
              parsedPos: XU,
              advance() {
                let pU = TU;
                if (pU) {
                  for (let UU of EU) pU.tempSkipped.push(UU);
                  UU && (pU.scheduleOn = pU.scheduleOn ? Promise.all([pU.scheduleOn, UU]) : UU)
                }
                return this.parsedPos = dU, new cU.s(cU.m.none, [], [], dU - XU)
              },
              stoppedAt: null,
              stopAt() {}
            }
          }
        }
      }
      isDone(UU) {
        UU = Math.min(UU, this.state.doc.length);
        let pU = this.fragments;
        return this.treeLen >= UU && pU.length && 0 == pU[0].from && pU[0].to >= UU
      }
      static get() {
        return TU
      }
    }

    function WU(UU, pU, aU) {
      return cU.q.applyChanges(UU, [{
        fromA: pU,
        toA: aU,
        fromB: pU,
        toB: aU
      }])
    }
    class qU {
      constructor(UU) {
        this.context = UU, this.tree = UU.tree
      }
      apply(UU) {
        if (!UU.docChanged && this.tree == this.context.tree) return this;
        let pU = this.context.changes(UU.changes, UU.state),
          aU = this.context.treeLen == UU.startState.doc.length ? void 0 : Math.max(UU.changes.mapPos(this.context.treeLen), pU.viewport.to);
        return pU.work(20, aU) || pU.takeTree(), new qU(pU)
      }
      static init(UU) {
        let pU = Math.min(3e3, UU.doc.length),
          aU = fU.create(UU.facet(PU).parser, UU, {
            from: 0,
            to: pU
          });
        return aU.work(20, pU) || aU.takeTree(), new qU(aU)
      }
    }
    AU.state = XU.P.define({
      create: qU.init,
      update(UU, pU) {
        for (let aU of pU.effects)
          if (aU.is(AU.setState)) return aU.value;
        return pU.startState.facet(PU) != pU.state.facet(PU) ? qU.init(pU.state) : UU.apply(pU)
      }
    });
    let lU = UU => {
      let pU = setTimeout((() => UU()), 500);
      return () => clearTimeout(pU)
    };
    "undefined" != typeof requestIdleCallback && (lU = UU => {
      let pU = -1,
        aU = setTimeout((() => {
          pU = requestIdleCallback(UU, {
            timeout: 400
          })
        }), 100);
      return () => pU < 0 ? clearTimeout(aU) : cancelIdleCallback(pU)
    });
    const RU = "undefined" != typeof navigator && (null === (EU = navigator.scheduling) || void 0 === EU ? void 0 : EU.isInputPending) ? () => navigator.scheduling.isInputPending() : null,
      FU = dU.o.fromClass(class {
        constructor(UU) {
          this.view = UU, this.working = null, this.workScheduled = 0, this.chunkEnd = -1, this.chunkBudget = -1, this.work = this.work.bind(this), this.scheduleWork()
        }
        update(UU) {
          let pU = this.view.state.field(AU.state).context;
          (pU.updateViewport(UU.view.viewport) || this.view.viewport.to > pU.treeLen) && this.scheduleWork(), (UU.docChanged || UU.selectionSet) && (this.view.hasFocus && (this.chunkBudget += 50), this.scheduleWork()), this.checkAsyncSchedule(pU)
        }
        scheduleWork() {
          if (this.working) return;
          let {
            state: UU
          } = this.view, pU = UU.field(AU.state);
          pU.tree == pU.context.tree && pU.context.isDone(UU.doc.length) || (this.working = lU(this.work))
        }
        work(UU) {
          this.working = null;
          let pU = Date.now();
          if (this.chunkEnd < pU && (this.chunkEnd < 0 || this.view.hasFocus) && (this.chunkEnd = pU + 3e4, this.chunkBudget = 3e3), this.chunkBudget <= 0) return;
          let {
            state: aU,
            viewport: {
              to: EU
            }
          } = this.view, cU = aU.field(AU.state);
          if (cU.tree == cU.context.tree && cU.context.isDone(EU + 1e5)) return;
          let XU = Date.now() + Math.min(this.chunkBudget, 100, UU && !RU ? Math.max(25, UU.timeRemaining() - 5) : 1e9),
            dU = cU.context.treeLen < EU && aU.doc.length > EU + 1e3,
            HU = cU.context.work((() => RU && RU() || Date.now() > XU), EU + (dU ? 0 : 1e5));
          this.chunkBudget -= Date.now() - pU, (HU || this.chunkBudget <= 0) && (cU.context.takeTree(), this.view.dispatch({
            effects: AU.setState.of(new qU(cU.context))
          })), this.chunkBudget > 0 && (!HU || dU) && this.scheduleWork(), this.checkAsyncSchedule(cU.context)
        }
        checkAsyncSchedule(UU) {
          UU.scheduleOn && (this.workScheduled++, UU.scheduleOn.then((() => this.scheduleWork())).catch((UU => (0, dU.db)(this.view.state, UU))).then((() => this.workScheduled--)), UU.scheduleOn = null)
        }
        destroy() {
          this.working && this.working()
        }
        isWorking() {
          return !!(this.working || this.workScheduled > 0)
        }
      }, {
        eventHandlers: {
          focus() {
            this.scheduleWork()
          }
        }
      }),
      PU = XU.s.define({
        combine: UU => UU.length ? UU[0] : null,
        enables: UU => [AU.state, FU, dU.i.contentAttributes.compute([UU], (pU => {
          let aU = pU.facet(UU);
          return aU && aU.name ? {
            "data-language": aU.name
          } : {}
        }))]
      });
    class IU {
      constructor(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        this.language = UU, this.support = pU, this.extension = [UU, pU]
      }
    }
    const ZU = XU.s.define(),
      xU = XU.s.define({
        combine: UU => {
          if (!UU.length) return "  ";
          let pU = UU[0];
          if (!pU || /\S/.test(pU) || Array.from(pU).some((UU => UU != pU[0]))) throw new Error("Invalid indent unit: " + JSON.stringify(UU[0]));
          return pU
        }
      });

    function zU(UU) {
      let pU = UU.facet(xU);
      return 9 == pU.charCodeAt(0) ? UU.tabSize * pU.length : pU.length
    }

    function BU(UU, pU) {
      let aU = "",
        EU = UU.tabSize,
        cU = UU.facet(xU)[0];
      if ("\t" == cU) {
        for (; pU >= EU;) aU += "\t", pU -= EU;
        cU = " "
      }
      for (let XU = 0; XU < pU; XU++) aU += cU;
      return aU
    }

    function uU(UU, pU) {
      UU instanceof XU.o && (UU = new YU(UU));
      for (let EU of UU.state.facet(ZU)) {
        let aU = EU(UU, pU);
        if (void 0 !== aU) return aU
      }
      let aU = KU(UU.state);
      return aU.length >= pU ? LU(UU, aU, pU) : null
    }
    class YU {
      constructor(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.state = UU, this.options = pU, this.unit = zU(UU)
      }
      lineAt(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          aU = this.state.doc.lineAt(UU),
          {
            simulateBreak: EU,
            simulateDoubleBreak: cU
          } = this.options;
        return null != EU && EU >= aU.from && EU <= aU.to ? cU && EU == UU ? {
          text: "",
          from: UU
        } : (pU < 0 ? EU < UU : EU <= UU) ? {
          text: aU.text.slice(EU - aU.from),
          from: EU
        } : {
          text: aU.text.slice(0, EU - aU.from),
          from: aU.from
        } : aU
      }
      textAfterPos(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        if (this.options.simulateDoubleBreak && UU == this.options.simulateBreak) return "";
        let {
          text: aU,
          from: EU
        } = this.lineAt(UU, pU);
        return aU.slice(UU - EU, Math.min(aU.length, UU + 100 - EU))
      }
      column(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: aU,
            from: EU
          } = this.lineAt(UU, pU),
          cU = this.countColumn(aU, UU - EU),
          XU = this.options.overrideIndentation ? this.options.overrideIndentation(EU) : -1;
        return XU > -1 && (cU += XU - this.countColumn(aU, aU.search(/\S|$/))), cU
      }
      countColumn(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU.length;
        return (0, XU.eb)(UU, this.state.tabSize, pU)
      }
      lineIndent(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: aU,
            from: EU
          } = this.lineAt(UU, pU),
          cU = this.options.overrideIndentation;
        if (cU) {
          let UU = cU(EU);
          if (UU > -1) return UU
        }
        return this.countColumn(aU, aU.search(/\S|$/))
      }
      get simulatedBreak() {
        return this.options.simulateBreak || null
      }
    }
    const NU = new cU.i;

    function LU(UU, pU, aU) {
      let EU = pU.resolveStack(aU),
        cU = pU.resolveInner(aU, -1).resolve(aU, 0).enterUnfinishedNodesBefore(aU);
      if (cU != EU.node) {
        let UU = [];
        for (let pU = cU; pU && !(pU.from < EU.node.from || pU.to > EU.node.to || pU.from == EU.node.from && pU.type == EU.node.type); pU = pU.parent) UU.push(pU);
        for (let pU = UU.length - 1; pU >= 0; pU--) EU = {
          node: UU[pU],
          next: EU
        }
      }
      return GU(EU, UU, aU)
    }

    function GU(UU, pU, aU) {
      for (let EU = UU; EU; EU = EU.next) {
        let UU = iU(EU.node);
        if (UU) return UU(eU.create(pU, aU, EU))
      }
      return 0
    }

    function SU(UU) {
      return UU.pos == UU.options.simulateBreak && UU.options.simulateDoubleBreak
    }

    function iU(UU) {
      let pU = UU.type.prop(NU);
      if (pU) return pU;
      let aU, EU = UU.firstChild;
      if (EU && (aU = EU.type.prop(cU.i.closedBy))) {
        let pU = UU.lastChild,
          EU = pU && aU.indexOf(pU.name) > -1;
        return UU => yU(UU, !0, 1, void 0, EU && !SU(UU) ? pU.from : void 0)
      }
      return null == UU.parent ? jU : null
    }

    function jU() {
      return 0
    }
    class eU extends YU {
      constructor(UU, pU, aU) {
        super(UU.state, UU.options), this.base = UU, this.pos = pU, this.context = aU
      }
      get node() {
        return this.context.node
      }
      static create(UU, pU, aU) {
        return new eU(UU, pU, aU)
      }
      get textAfter() {
        return this.textAfterPos(this.pos)
      }
      get baseIndent() {
        return this.baseIndentFor(this.node)
      }
      baseIndentFor(UU) {
        let pU = this.state.doc.lineAt(UU.from);
        for (;;) {
          let aU = UU.resolve(pU.from);
          for (; aU.parent && aU.parent.from == aU.from;) aU = aU.parent;
          if (QU(aU, UU)) break;
          pU = this.state.doc.lineAt(aU.from)
        }
        return this.lineIndent(pU.from)
      }
      continue () {
        return GU(this.context.next, this.base, this.pos)
      }
    }

    function QU(UU, pU) {
      for (let aU = pU; aU; aU = aU.parent)
        if (UU == aU) return !0;
      return !1
    }

    function tU(UU) {
      let pU = UU.node,
        aU = pU.childAfter(pU.from),
        EU = pU.lastChild;
      if (!aU) return null;
      let cU = UU.options.simulateBreak,
        XU = UU.state.doc.lineAt(aU.from),
        dU = null == cU || cU <= XU.from ? XU.to : Math.min(XU.to, cU);
      for (let HU = aU.to;;) {
        let UU = pU.childAfter(HU);
        if (!UU || UU == EU) return null;
        if (!UU.type.isSkipped) {
          if (UU.from >= dU) return null;
          let pU = /^ */.exec(XU.text.slice(aU.to - XU.from))[0].length;
          return {
            from: aU.from,
            to: aU.to + pU
          }
        }
        HU = UU.to
      }
    }

    function JU(UU) {
      let {
        closing: pU,
        align: aU = !0,
        units: EU = 1
      } = UU;
      return UU => yU(UU, aU, EU, pU)
    }

    function yU(UU, pU, aU, EU, cU) {
      let XU = UU.textAfter,
        dU = XU.match(/^\s*/)[0].length,
        HU = EU && XU.slice(dU, dU + EU.length) == EU || cU == UU.pos + dU,
        sU = pU ? tU(UU) : null;
      return sU ? HU ? UU.column(sU.from) : UU.column(sU.to) : UU.baseIndent + (HU ? 0 : UU.unit * aU)
    }
    const kU = UU => UU.baseIndent;

    function oU() {
      let {
        except: UU,
        units: pU = 1
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return aU => {
        let EU = UU && UU.test(aU.textAfter);
        return aU.baseIndent + (EU ? 0 : pU * aU.unit)
      }
    }
    const gU = 200;

    function mU() {
      return XU.o.transactionFilter.of((UU => {
        if (!UU.docChanged || !UU.isUserEvent("input.type") && !UU.isUserEvent("input.complete")) return UU;
        let pU = UU.startState.languageDataAt("indentOnInput", UU.startState.selection.main.head);
        if (!pU.length) return UU;
        let aU = UU.newDoc,
          {
            head: EU
          } = UU.newSelection.main,
          cU = aU.lineAt(EU);
        if (EU > cU.from + gU) return UU;
        let XU = aU.sliceString(cU.from, EU);
        if (!pU.some((UU => UU.test(XU)))) return UU;
        let {
          state: dU
        } = UU, HU = -1, sU = [];
        for (let {
            head: hU
          }
          of dU.selection.LA) {
          let UU = dU.doc.lineAt(hU);
          if (UU.from == HU) continue;
          HU = UU.from;
          let pU = uU(dU, UU.from);
          if (null == pU) continue;
          let aU = /^\s*/.exec(UU.text)[0],
            EU = BU(dU, pU);
          aU != EU && sU.push({
            from: UU.from,
            to: UU.from + aU.length,
            insert: EU
          })
        }
        return sU.length ? [UU, {
          changes: sU,
          sequential: !0
        }] : UU
      }))
    }
    const wU = XU.s.define(),
      OU = new cU.i;

    function Up(UU) {
      let pU = UU.firstChild,
        aU = UU.lastChild;
      return pU && pU.to < aU.from ? {
        from: pU.to,
        to: aU.type.isError ? UU.to : aU.from
      } : null
    }

    function pp(UU, pU, aU) {
      let EU = KU(UU);
      if (EU.length < aU) return null;
      let cU = null;
      for (let XU = EU.resolveStack(aU, 1); XU; XU = XU.next) {
        let dU = XU.node;
        if (dU.to <= aU || dU.from > aU) continue;
        if (cU && dU.from < pU) break;
        let HU = dU.type.prop(OU);
        if (HU && (dU.to < EU.length - 50 || EU.length == UU.doc.length || !ap(dU))) {
          let EU = HU(dU, UU);
          EU && EU.from <= aU && EU.from >= pU && EU.to > aU && (cU = EU)
        }
      }
      return cU
    }

    function ap(UU) {
      let pU = UU.lastChild;
      return pU && pU.to == UU.to && pU.type.isError
    }

    function Ep(UU, pU, aU) {
      for (let EU of UU.facet(wU)) {
        let cU = EU(UU, pU, aU);
        if (cU) return cU
      }
      return pp(UU, pU, aU)
    }

    function cp(UU, pU) {
      let aU = pU.mapPos(UU.from, 1),
        EU = pU.mapPos(UU.to, -1);
      return aU >= EU ? void 0 : {
        from: aU,
        to: EU
      }
    }
    const Xp = XU.L.define({
        map: cp
      }),
      dp = XU.L.define({
        map: cp
      });

    function Hp(UU) {
      let pU = [];
      for (let {
          head: aU
        }
        of UU.state.selection.LA) pU.some((UU => UU.from <= aU && UU.to >= aU)) || pU.push(UU.lineBlockAt(aU));
      return pU
    }
    const sp = XU.P.define({
      create: () => dU.b.none,
      update(UU, pU) {
        pU.isUserEvent("delete") && pU.changes.iterChangedRanges(((pU, aU) => UU = hp(UU, pU, aU))), UU = UU.map(pU.changes);
        for (let aU of pU.effects)
          if (aU.is(Xp) && !vp(UU, aU.value.from, aU.value.to)) {
            let {
              preparePlaceholder: EU
            } = pU.state.facet(Vp), cU = EU ? dU.b.replace({
              widget: new Tp(EU(pU.state, aU.value))
            }) : rp;
            UU = UU.update({
              add: [cU.range(aU.value.from, aU.value.to)]
            })
          } else aU.is(dp) && (UU = UU.update({
            filter: (UU, pU) => aU.value.from != UU || aU.value.to != pU,
            filterFrom: aU.value.from,
            filterTo: aU.value.to
          }));
        return pU.selection && (UU = hp(UU, pU.selection.main.head)), UU
      },
      provide: UU => dU.i.Gc.from(UU),
      toJSON(UU, pU) {
        let aU = [];
        return UU.between(0, pU.doc.length, ((UU, pU) => {
          aU.push(UU, pU)
        })), aU
      },
      fromJSON(UU) {
        if (!Array.isArray(UU) || UU.length % 2) throw new RangeError("Invalid JSON for fold state");
        let pU = [];
        for (let aU = 0; aU < UU.length;) {
          let EU = UU[aU++],
            cU = UU[aU++];
          if ("number" != typeof EU || "number" != typeof cU) throw new RangeError("Invalid JSON for fold state");
          pU.push(rp.range(EU, cU))
        }
        return dU.b.set(pU, !0)
      }
    });

    function hp(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pU,
        EU = !1;
      return UU.between(pU, aU, ((UU, cU) => {
        UU < aU && cU > pU && (EU = !0)
      })), EU ? UU.update({
        filterFrom: pU,
        filterTo: aU,
        filter: (UU, EU) => UU >= aU || EU <= pU
      }) : UU
    }

    function Dp(UU, pU, aU) {
      var EU;
      let cU = null;
      return null === (EU = UU.field(sp, !1)) || void 0 === EU || EU.between(pU, aU, ((UU, pU) => {
        (!cU || cU.from > UU) && (cU = {
          from: UU,
          to: pU
        })
      })), cU
    }

    function vp(UU, pU, aU) {
      let EU = !1;
      return UU.between(pU, pU, ((UU, cU) => {
        UU == pU && cU == aU && (EU = !0)
      })), EU
    }

    function Ap(UU, pU) {
      return UU.field(sp, !1) ? pU : pU.concat(XU.L.appendConfig.of(bp()))
    }

    function np(UU, pU) {
      let aU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
        EU = UU.state.doc.lineAt(pU.from).number,
        cU = UU.state.doc.lineAt(pU.to).number;
      return dU.i.announce.of(`${UU.state.phrase(aU?"Folded lines":"Unfolded lines")} ${EU} ${UU.state.phrase("to")} ${cU}.`)
    }
    const Mp = [{
        key: "Ctrl-Shift-[",
        mac: "Cmd-Alt-[",
        run: UU => {
          for (let pU of Hp(UU)) {
            let aU = Ep(UU.state, pU.from, pU.to);
            if (aU) return UU.dispatch({
              effects: Ap(UU.state, [Xp.of(aU), np(UU, aU)])
            }), !0
          }
          return !1
        }
      }, {
        key: "Ctrl-Shift-]",
        mac: "Cmd-Alt-]",
        run: UU => {
          if (!UU.state.field(sp, !1)) return !1;
          let pU = [];
          for (let aU of Hp(UU)) {
            let EU = Dp(UU.state, aU.from, aU.to);
            EU && pU.push(dp.of(EU), np(UU, EU, !1))
          }
          return pU.length && UU.dispatch({
            effects: pU
          }), pU.length > 0
        }
      }, {
        key: "Ctrl-Alt-[",
        run: UU => {
          let {
            state: pU
          } = UU, aU = [];
          for (let EU = 0; EU < pU.doc.length;) {
            let cU = UU.lineBlockAt(EU),
              XU = Ep(pU, cU.from, cU.to);
            XU && aU.push(Xp.of(XU)), EU = (XU ? UU.lineBlockAt(XU.to) : cU).to + 1
          }
          return aU.length && UU.dispatch({
            effects: Ap(UU.state, aU)
          }), !!aU.length
        }
      }, {
        key: "Ctrl-Alt-]",
        run: UU => {
          let pU = UU.state.field(sp, !1);
          if (!pU || !pU.size) return !1;
          let aU = [];
          return pU.between(0, UU.state.doc.length, ((UU, pU) => {
            aU.push(dp.of({
              from: UU,
              to: pU
            }))
          })), UU.dispatch({
            effects: aU
          }), !0
        }
      }],
      Kp = {
        placeholderDOM: null,
        preparePlaceholder: null,
        placeholderText: "\u2026"
      },
      Vp = XU.s.define({
        combine: UU => (0, XU.db)(UU, Kp)
      });

    function bp(UU) {
      let pU = [sp, lp];
      return UU && pU.push(Vp.of(UU)), pU
    }

    function Cp(UU, pU) {
      let {
        state: aU
      } = UU, EU = aU.facet(Vp), cU = pU => {
        let aU = UU.lineBlockAt(UU.posAtDOM(pU.target)),
          EU = Dp(UU.state, aU.from, aU.to);
        EU && UU.dispatch({
          effects: dp.of(EU)
        }), pU.preventDefault()
      };
      if (EU.placeholderDOM) return EU.placeholderDOM(UU, cU, pU);
      let XU = document.createElement("span");
      return XU.textContent = EU.placeholderText, XU.setAttribute("aria-label", aU.phrase("folded code")), XU.title = aU.phrase("unfold"), XU.className = "cm-foldPlaceholder", XU.onclick = cU, XU
    }
    const rp = dU.b.replace({
      widget: new class extends dU.r {
        toDOM(UU) {
          return Cp(UU, null)
        }
      }
    });
    class Tp extends dU.r {
      constructor(UU) {
        super(), this.value = UU
      }
      eq(UU) {
        return this.value == UU.value
      }
      toDOM(UU) {
        return Cp(UU, this.value)
      }
    }
    const fp = {
      openText: "\u2304",
      closedText: "\u203a",
      markerDOM: null,
      domEventHandlers: {},
      foldingChanged: () => !1
    };
    class Wp extends dU.l {
      constructor(UU, pU) {
        super(), this.config = UU, this.open = pU
      }
      eq(UU) {
        return this.config == UU.config && this.open == UU.open
      }
      toDOM(UU) {
        if (this.config.markerDOM) return this.config.markerDOM(this.open);
        let pU = document.createElement("span");
        return pU.textContent = this.open ? this.config.openText : this.config.closedText, pU.title = UU.state.phrase(this.open ? "Fold line" : "Unfold line"), pU
      }
    }

    function qp() {
      let UU = {
          ...fp,
          ...arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
        },
        pU = new Wp(UU, !0),
        aU = new Wp(UU, !1),
        EU = dU.o.fromClass(class {
          constructor(UU) {
            this.from = UU.viewport.from, this.markers = this.buildMarkers(UU)
          }
          update(pU) {
            (pU.docChanged || pU.viewportChanged || pU.startState.facet(PU) != pU.state.facet(PU) || pU.startState.field(sp, !1) != pU.state.field(sp, !1) || KU(pU.startState) != KU(pU.state) || UU.foldingChanged(pU)) && (this.markers = this.buildMarkers(pU.view))
          }
          buildMarkers(UU) {
            let EU = new XU.E;
            for (let cU of UU.viewportLineBlocks) {
              let XU = Dp(UU.state, cU.from, cU.to) ? aU : Ep(UU.state, cU.from, cU.to) ? pU : null;
              XU && EU.add(cU.from, cU.from, XU)
            }
            return EU.finish()
          }
        }),
        {
          domEventHandlers: cU
        } = UU;
      return [EU, (0, dU.J)({
        class: "cm-foldGutter",
        markers(UU) {
          var pU;
          return (null === (pU = UU.plugin(EU)) || void 0 === pU ? void 0 : pU.markers) || XU.F.empty
        },
        initialSpacer: () => new Wp(UU, !1),
        domEventHandlers: {
          ...cU,
          click: (UU, pU, aU) => {
            if (cU.click && cU.click(UU, pU, aU)) return !0;
            let EU = Dp(UU.state, pU.from, pU.to);
            if (EU) return UU.dispatch({
              effects: dp.of(EU)
            }), !0;
            let XU = Ep(UU.state, pU.from, pU.to);
            return !!XU && (UU.dispatch({
              effects: Xp.of(XU)
            }), !0)
          }
        }
      }), bp()]
    }
    const lp = dU.i.baseTheme({
      ".cm-foldPlaceholder": {
        backgroundColor: "#eee",
        border: "1px solid #ddd",
        color: "#888",
        borderRadius: ".2em",
        margin: "0 1px",
        padding: "0 1px",
        cursor: "pointer"
      },
      ".cm-foldGutter span": {
        padding: "0 1px",
        cursor: "pointer"
      }
    });
    class Rp {
      constructor(UU, pU) {
        let aU;

        function EU(UU) {
          let pU = sU.b.newName();
          return (aU || (aU = Object.create(null)))["." + pU] = UU, pU
        }
        this.specs = UU;
        const cU = "string" == typeof pU.all ? pU.all : pU.all ? EU(pU.all) : void 0,
          XU = pU.scope;
        this.scope = XU instanceof AU ? UU => UU.prop(hU) == XU.data : XU ? UU => UU == XU : void 0, this.style = (0, HU.k)(UU.map((UU => ({
          tag: UU.tag,
          class: UU.class || EU(Object.assign({}, UU, {
            tag: null
          }))
        }))), {
          all: cU
        }).style, this.module = aU ? new sU.b(aU) : null, this.themeType = pU.themeType
      }
      static define(UU, pU) {
        return new Rp(UU, pU || {})
      }
    }
    const Fp = XU.s.define(),
      Pp = XU.s.define({
        combine: UU => UU.length ? [UU[0]] : null
      });

    function Ip(UU) {
      let pU = UU.facet(Fp);
      return pU.length ? pU : UU.facet(Pp)
    }

    function Zp(UU, pU) {
      let aU, EU = [zp];
      return UU instanceof Rp && (UU.module && EU.push(dU.i.styleModule.of(UU.module)), aU = UU.themeType), (null === pU || void 0 === pU ? void 0 : pU.fallback) ? EU.push(Pp.of(UU)) : aU ? EU.push(Fp.computeN([dU.i.darkTheme], (pU => pU.facet(dU.i.darkTheme) == ("dark" == aU) ? [UU] : []))) : EU.push(Fp.of(UU)), EU
    }
    class xp {
      constructor(UU) {
        this.markCache = Object.create(null), this.tree = KU(UU.state), this.Gc = this.buildDeco(UU, Ip(UU.state)), this.decoratedTo = UU.viewport.to
      }
      update(UU) {
        let pU = KU(UU.state),
          aU = Ip(UU.state),
          EU = aU != Ip(UU.startState),
          {
            viewport: cU
          } = UU.view,
          XU = UU.changes.mapPos(this.decoratedTo, 1);
        pU.length < cU.to && !EU && pU.type == this.tree.type && XU >= cU.to ? (this.Gc = this.Gc.map(UU.changes), this.decoratedTo = XU) : (pU != this.tree || UU.viewportChanged || EU) && (this.tree = pU, this.Gc = this.buildDeco(UU.view, aU), this.decoratedTo = cU.to)
      }
      buildDeco(UU, pU) {
        if (!pU || !this.tree.length) return dU.b.none;
        let aU = new XU.E;
        for (let {
            from: EU,
            to: cU
          }
          of UU.MpU)(0, HU.d)(this.tree, pU, ((UU, pU, EU) => {
          aU.add(UU, pU, this.markCache[EU] || (this.markCache[EU] = dU.b.mark({
            class: EU
          })))
        }), EU, cU);
        return aU.finish()
      }
    }
    const zp = XU.A.high(dU.o.fromClass(xp, {
        Gc: UU => UU.Gc
      })),
      Bp = Rp.define([{
        tag: HU.o.meta,
        color: "#404740"
      }, {
        tag: HU.o.link,
        textDecoration: "underline"
      }, {
        tag: HU.o.heading,
        textDecoration: "underline",
        fontWeight: "bold"
      }, {
        tag: HU.o.emphasis,
        fontStyle: "italic"
      }, {
        tag: HU.o.strong,
        fontWeight: "bold"
      }, {
        tag: HU.o.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: HU.o.keyword,
        color: "#708"
      }, {
        tag: [HU.o.atom, HU.o.bool, HU.o.url, HU.o.contentSeparator, HU.o.labelName],
        color: "#219"
      }, {
        tag: [HU.o.literal, HU.o.inserted],
        color: "#164"
      }, {
        tag: [HU.o.string, HU.o.deleted],
        color: "#a11"
      }, {
        tag: [HU.o.regexp, HU.o.escape, HU.o.special(HU.o.string)],
        color: "#e40"
      }, {
        tag: HU.o.definition(HU.o.variableName),
        color: "#00f"
      }, {
        tag: HU.o.local(HU.o.variableName),
        color: "#30a"
      }, {
        tag: [HU.o.typeName, HU.o.namespace],
        color: "#085"
      }, {
        tag: HU.o.className,
        color: "#167"
      }, {
        tag: [HU.o.special(HU.o.variableName), HU.o.macroName],
        color: "#256"
      }, {
        tag: HU.o.definition(HU.o.propertyName),
        color: "#00c"
      }, {
        tag: HU.o.comment,
        color: "#940"
      }, {
        tag: HU.o.invalid,
        color: "#f00"
      }]),
      Yp = dU.i.baseTheme({
        "&.cm-focused .cm-matchingBracket": {
          backgroundColor: "#328c8252"
        },
        "&.cm-focused .cm-nonmatchingBracket": {
          backgroundColor: "#bb555544"
        }
      }),
      Np = 1e4,
      Lp = "()[]{}",
      Gp = XU.s.define({
        combine: UU => (0, XU.db)(UU, {
          afterCursor: !0,
          brackets: Lp,
          maxScanDistance: Np,
          renderMatch: jp
        })
      }),
      Sp = dU.b.mark({
        class: "cm-matchingBracket"
      }),
      ip = dU.b.mark({
        class: "cm-nonmatchingBracket"
      });

    function jp(UU) {
      let pU = [],
        aU = UU.matched ? Sp : ip;
      return pU.push(aU.range(UU.start.from, UU.start.to)), UU.end && pU.push(aU.range(UU.end.from, UU.end.to)), pU
    }

    function ep(UU) {
      let pU = [],
        aU = UU.facet(Gp);
      for (let EU of UU.selection.LA) {
        if (!EU.empty) continue;
        let cU = op(UU, EU.head, -1, aU) || EU.head > 0 && op(UU, EU.head - 1, 1, aU) || aU.afterCursor && (op(UU, EU.head, 1, aU) || EU.head < UU.doc.length && op(UU, EU.head + 1, -1, aU));
        cU && (pU = pU.concat(aU.renderMatch(cU, UU)))
      }
      return dU.b.set(pU, !0)
    }
    const Qp = [dU.o.fromClass(class {
      constructor(UU) {
        this.paused = !1, this.Gc = ep(UU.state)
      }
      update(UU) {
        (UU.docChanged || UU.selectionSet || this.paused) && (UU.view.composing ? (this.Gc = this.Gc.map(UU.changes), this.paused = !0) : (this.Gc = ep(UU.state), this.paused = !1))
      }
    }, {
      Gc: UU => UU.Gc
    }), Yp];

    function tp() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Gp.of(UU), Qp]
    }
    const Jp = new cU.i;

    function yp(UU, pU, aU) {
      let EU = UU.prop(pU < 0 ? cU.i.openedBy : cU.i.closedBy);
      if (EU) return EU;
      if (1 == UU.name.length) {
        let EU = aU.indexOf(UU.name);
        if (EU > -1 && EU % 2 == (pU < 0 ? 1 : 0)) return [aU[EU + pU]]
      }
      return null
    }

    function kp(UU) {
      let pU = UU.type.prop(Jp);
      return pU ? pU(UU.node) : UU
    }

    function op(UU, pU, aU) {
      let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        cU = EU.maxScanDistance || Np,
        XU = EU.brackets || Lp,
        dU = KU(UU),
        HU = dU.resolveInner(pU, aU);
      for (let sU = HU; sU; sU = sU.parent) {
        let EU = yp(sU.type, aU, XU);
        if (EU && sU.from < sU.to) {
          let cU = kp(sU);
          if (cU && (aU > 0 ? pU >= cU.from && pU < cU.to : pU > cU.from && pU <= cU.to)) return gp(UU, pU, aU, sU, cU, EU, XU)
        }
      }
      return mp(UU, pU, aU, dU, HU.type, cU, XU)
    }

    function gp(UU, pU, aU, EU, cU, XU, dU) {
      let HU = EU.parent,
        sU = {
          from: cU.from,
          to: cU.to
        },
        hU = 0,
        DU = null === HU || void 0 === HU ? void 0 : HU.cursor();
      if (DU && (aU < 0 ? DU.childBefore(EU.from) : DU.childAfter(EU.to)))
        do {
          if (aU < 0 ? DU.to <= EU.from : DU.from >= EU.to) {
            if (0 == hU && XU.indexOf(DU.type.name) > -1 && DU.from < DU.to) {
              let UU = kp(DU);
              return {
                start: sU,
                end: UU ? {
                  from: UU.from,
                  to: UU.to
                } : void 0,
                matched: !0
              }
            }
            if (yp(DU.type, aU, dU)) hU++;
            else if (yp(DU.type, -aU, dU)) {
              if (0 == hU) {
                let UU = kp(DU);
                return {
                  start: sU,
                  end: UU && UU.from < UU.to ? {
                    from: UU.from,
                    to: UU.to
                  } : void 0,
                  matched: !1
                }
              }
              hU--
            }
          }
        } while (aU < 0 ? DU.prevSibling() : DU.nextSibling());
      return {
        start: sU,
        matched: !1
      }
    }

    function mp(UU, pU, aU, EU, cU, XU, dU) {
      if (aU < 0 ? !pU : pU == UU.doc.length) return null;
      let HU = aU < 0 ? UU.sliceDoc(pU - 1, pU) : UU.sliceDoc(pU, pU + 1),
        sU = dU.indexOf(HU);
      if (sU < 0 || sU % 2 == 0 != aU > 0) return null;
      let hU = {
          from: aU < 0 ? pU - 1 : pU,
          to: aU > 0 ? pU + 1 : pU
        },
        DU = UU.doc.iterRange(pU, aU > 0 ? UU.doc.length : 0),
        vU = 0;
      for (let AU = 0; !DU.next().done && AU <= XU;) {
        let UU = DU.value;
        aU < 0 && (AU += UU.length);
        let XU = pU + AU * aU;
        for (let pU = aU > 0 ? 0 : UU.length - 1, HU = aU > 0 ? UU.length : -1; pU != HU; pU += aU) {
          let HU = dU.indexOf(UU[pU]);
          if (!(HU < 0 || EU.resolveInner(XU + pU, 1).type != cU))
            if (HU % 2 == 0 == aU > 0) vU++;
            else {
              if (1 == vU) return {
                start: hU,
                end: {
                  from: XU + pU,
                  to: XU + pU + 1
                },
                matched: HU >> 1 == sU >> 1
              };
              vU--
            }
        }
        aU > 0 && (AU += UU.length)
      }
      return DU.done ? {
        start: hU,
        matched: !1
      } : null
    }
    const wp = Object.create(null),
      Op = [cU.m.none],
      Ua = [],
      pa = Object.create(null),
      aa = Object.create(null);
    for (let [Xa, da] of [
        ["variable", "variableName"],
        ["variable-2", "variableName.special"],
        ["string-2", "string.special"],
        ["def", "variableName.definition"],
        ["tag", "tagName"],
        ["attribute", "attributeName"],
        ["type", "typeName"],
        ["builtin", "variableName.standard"],
        ["qualifier", "modifier"],
        ["error", "invalid"],
        ["header", "heading"],
        ["property", "propertyName"]
      ]) aa[Xa] = ca(wp, da);

    function Ea(UU, pU) {
      Ua.indexOf(UU) > -1 || (Ua.push(UU), console.warn(pU))
    }

    function ca(UU, pU) {
      let aU = [];
      for (let cU of pU.split(" ")) {
        let pU = [];
        for (let aU of cU.split(".")) {
          let EU = UU[aU] || HU.o[aU];
          EU ? "function" == typeof EU ? pU.length ? pU = pU.map(EU) : Ea(aU, `Modifier ${aU} used at start of tag`) : pU.length ? Ea(aU, `Tag ${aU} used as modifier`) : pU = Array.isArray(EU) ? EU : [EU] : Ea(aU, `Unknown highlighting tag ${aU}`)
        }
        for (let UU of pU) aU.push(UU)
      }
      if (!aU.length) return 0;
      let EU = pU.replace(/ /g, "_"),
        XU = EU + " " + aU.map((UU => UU.id)),
        dU = pa[XU];
      if (dU) return dU.id;
      let sU = pa[XU] = cU.m.define({
        id: Op.length,
        name: EU,
        props: [(0, HU.h)({
          [EU]: aU
        })]
      });
      return Op.push(sU), sU.id
    }
    dU.f.RTL, dU.f.LTR
  },
  55770: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => TU,
      g: () => RU
    });
    var EU = aU(55725),
      cU = aU(55719),
      XU = aU(55731);
    class dU {
      constructor(UU, pU, aU) {
        this.from = UU, this.to = pU, this.diagnostic = aU
      }
    }
    class HU {
      constructor(UU, pU, aU) {
        this.diagnostics = UU, this.panel = pU, this.selected = aU
      }
      static init(UU, pU, aU) {
        let XU = aU.facet(qU).markerFilter;
        XU && (UU = XU(UU, aU));
        let dU = UU.slice().sort(((UU, pU) => UU.from - pU.from || UU.to - pU.to)),
          hU = new cU.E,
          DU = [],
          vU = 0,
          AU = aU.doc.iter(),
          nU = 0,
          MU = aU.doc.length;
        for (let cU = 0;;) {
          let UU, pU, aU = cU == dU.length ? null : dU[cU];
          if (!aU && !DU.length) break;
          if (DU.length) UU = vU, pU = DU.reduce(((UU, pU) => Math.min(UU, pU.to)), aU && aU.from > UU ? aU.from : 1e8);
          else {
            if (UU = aU.from, UU > MU) break;
            pU = aU.to, DU.push(aU), cU++
          }
          for (; cU < dU.length;) {
            let aU = dU[cU];
            if (aU.from != UU || !(aU.to > aU.from || aU.to == UU)) {
              pU = Math.min(aU.from, pU);
              break
            }
            DU.push(aU), cU++, pU = Math.min(aU.to, pU)
          }
          pU = Math.min(pU, MU);
          let XU = !1;
          if (DU.some((aU => aU.from == UU && (aU.to == pU || pU == MU))) && (XU = UU == pU, !XU && pU - UU < 10)) {
            let aU = UU - (nU + AU.value.length);
            aU > 0 && (AU.next(aU), nU = UU);
            for (let EU = UU;;) {
              if (EU >= pU) {
                XU = !0;
                break
              }
              if (!AU.lineBreak && nU + AU.value.length > EU) break;
              EU = nU + AU.value.length, nU += AU.value.length, AU.next()
            }
          }
          let HU = NU(DU);
          if (XU) hU.add(UU, UU, EU.b.widget({
            widget: new IU(HU),
            diagnostics: DU.slice()
          }));
          else {
            let aU = DU.reduce(((UU, pU) => pU.markClass ? UU + " " + pU.markClass : UU), "");
            hU.add(UU, pU, EU.b.mark({
              class: "cm-lintRange cm-lintRange-" + HU + aU,
              diagnostics: DU.slice(),
              inclusiveEnd: DU.some((UU => UU.to > pU))
            }))
          }
          if (vU = pU, vU == MU) break;
          for (let EU = 0; EU < DU.length; EU++) DU[EU].to <= vU && DU.splice(EU--, 1)
        }
        let KU = hU.finish();
        return new HU(KU, pU, sU(KU))
      }
    }

    function sU(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        EU = null;
      return UU.between(aU, 1e9, ((UU, aU, cU) => {
        let {
          spec: XU
        } = cU;
        if (!(pU && XU.diagnostics.indexOf(pU) < 0))
          if (EU) {
            if (XU.diagnostics.indexOf(EU.diagnostic) < 0) return !1;
            EU = new dU(EU.from, aU, EU.diagnostic)
          } else EU = new dU(UU, aU, pU || XU.diagnostics[0])
      })), EU
    }

    function hU(UU, pU) {
      let aU = pU.pos,
        EU = pU.end || aU,
        cU = UU.state.facet(qU).hideOn(UU, aU, EU);
      if (null != cU) return cU;
      let XU = UU.startState.doc.lineAt(pU.pos);
      return !(!UU.effects.some((UU => UU.is(AU))) && !UU.changes.touchesRange(XU.from, Math.max(XU.to, EU)))
    }

    function DU(UU, pU) {
      return UU.field(KU, !1) ? pU : pU.concat(cU.L.appendConfig.of(LU))
    }

    function vU(UU, pU) {
      return {
        effects: DU(UU, [AU.of(pU)])
      }
    }
    const AU = cU.L.define(),
      nU = cU.L.define(),
      MU = cU.L.define(),
      KU = cU.P.define({
        create: () => new HU(EU.b.none, null, null),
        update(UU, pU) {
          if (pU.docChanged && UU.diagnostics.size) {
            let aU = UU.diagnostics.map(pU.changes),
              EU = null,
              cU = UU.panel;
            if (UU.selected) {
              let cU = pU.changes.mapPos(UU.selected.from, 1);
              EU = sU(aU, UU.selected.diagnostic, cU) || sU(aU, null, cU)
            }!aU.size && cU && pU.state.facet(qU).autoPanel && (cU = null), UU = new HU(aU, cU, EU)
          }
          for (let aU of pU.effects)
            if (aU.is(AU)) {
              let EU = pU.state.facet(qU).autoPanel ? aU.value.length ? xU.open : null : UU.panel;
              UU = HU.init(aU.value, EU, pU.state)
            } else aU.is(nU) ? UU = new HU(UU.diagnostics, aU.value ? xU.open : null, UU.selected) : aU.is(MU) && (UU = new HU(UU.diagnostics, UU.panel, aU.value));
          return UU
        },
        provide: UU => [EU.rb.from(UU, (UU => UU.panel)), EU.i.Gc.from(UU, (UU => UU.diagnostics))]
      });
    const VU = EU.b.mark({
      class: "cm-lintRange cm-lintRange-active"
    });

    function bU(UU, pU, aU) {
      let EU, {
          diagnostics: cU
        } = UU.state.field(KU),
        XU = -1,
        dU = -1;
      cU.between(pU - (aU < 0 ? 1 : 0), pU + (aU > 0 ? 1 : 0), ((UU, cU, HU) => {
        let {
          spec: sU
        } = HU;
        if (pU >= UU && pU <= cU && (UU == cU || (pU > UU || aU > 0) && (pU < cU || aU < 0))) return EU = sU.diagnostics, XU = UU, dU = cU, !1
      }));
      let HU = UU.state.facet(qU).tooltipFilter;
      return EU && HU && (EU = HU(EU, UU.state)), EU ? {
        pos: XU,
        end: dU,
        above: UU.state.doc.lineAt(XU).to < dU,
        create: () => ({
          dom: CU(UU, EU)
        })
      } : null
    }

    function CU(UU, pU) {
      return (0, XU.d)("ul", {
        class: "cm-tooltip-lint"
      }, pU.map((pU => PU(UU, pU, !1))))
    }
    const rU = UU => {
        let pU = UU.state.field(KU, !1);
        return !(!pU || !pU.panel) && (UU.dispatch({
          effects: nU.of(!1)
        }), !0)
      },
      TU = [{
        key: "Mod-Shift-m",
        run: UU => {
          let pU = UU.state.field(KU, !1);
          pU && pU.panel || UU.dispatch({
            effects: DU(UU.state, [nU.of(!0)])
          });
          let aU = (0, EU.E)(UU, xU.open);
          return aU && aU.dom.querySelector(".cm-panel-lint ul").focus(), !0
        },
        preventDefault: !0
      }, {
        key: "F8",
        run: UU => {
          let pU = UU.state.field(KU, !1);
          if (!pU) return !1;
          let aU = UU.state.selection.main,
            EU = sU(pU.diagnostics, null, aU.to + 1);
          return !(!EU && (EU = sU(pU.diagnostics, null, 0), !EU || EU.from == aU.from && EU.to == aU.to)) && (UU.dispatch({
            selection: {
              anchor: EU.from,
              head: EU.to
            },
            scrollIntoView: !0
          }), !0)
        }
      }],
      fU = EU.o.fromClass(class {
        constructor(UU) {
          this.view = UU, this.timeout = -1, this.set = !0;
          let {
            delay: pU
          } = UU.state.facet(qU);
          this.lintTime = Date.now() + pU, this.run = this.run.bind(this), this.timeout = setTimeout(this.run, pU)
        }
        run() {
          clearTimeout(this.timeout);
          let UU = Date.now();
          if (UU < this.lintTime - 10) this.timeout = setTimeout(this.run, this.lintTime - UU);
          else {
            this.set = !1;
            let {
              state: UU
            } = this.view, {
              sources: pU
            } = UU.facet(qU);
            pU.length && WU(pU.map((UU => Promise.resolve(UU(this.view)))), (pU => {
              this.view.state.doc == UU.doc && this.view.dispatch(vU(this.view.state, pU.reduce(((UU, pU) => UU.concat(pU)))))
            }), (UU => {
              (0, EU.db)(this.view.state, UU)
            }))
          }
        }
        update(UU) {
          let pU = UU.state.facet(qU);
          (UU.docChanged || pU != UU.startState.facet(qU) || pU.needsRefresh && pU.needsRefresh(UU)) && (this.lintTime = Date.now() + pU.delay, this.set || (this.set = !0, this.timeout = setTimeout(this.run, pU.delay)))
        }
        force() {
          this.set && (this.lintTime = Date.now(), this.run())
        }
        destroy() {
          clearTimeout(this.timeout)
        }
      });

    function WU(UU, pU, aU) {
      let EU = [],
        cU = -1;
      for (let XU of UU) XU.then((aU => {
        EU.push(aU), clearTimeout(cU), EU.length == UU.length ? pU(EU) : cU = setTimeout((() => pU(EU)), 200)
      }), aU)
    }
    const qU = cU.s.define({
      combine: UU => ({
        sources: UU.map((UU => UU.source)).filter((UU => null != UU)),
        ...(0, cU.db)(UU.map((UU => UU.config)), {
          delay: 750,
          markerFilter: null,
          tooltipFilter: null,
          needsRefresh: null,
          hideOn: () => null
        }, {
          delay: Math.max,
          markerFilter: lU,
          tooltipFilter: lU,
          needsRefresh: (UU, pU) => UU ? pU ? aU => UU(aU) || pU(aU) : UU : pU,
          hideOn: (UU, pU) => UU ? pU ? (aU, EU, cU) => UU(aU, EU, cU) || pU(aU, EU, cU) : UU : pU,
          autoPanel: (UU, pU) => UU || pU
        })
      })
    });

    function lU(UU, pU) {
      return UU ? pU ? (aU, EU) => pU(UU(aU, EU), EU) : UU : pU
    }

    function RU(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return [qU.of({
        source: UU,
        config: pU
      }), fU, LU]
    }

    function FU(UU) {
      let pU = [];
      if (UU) UU: for (let {
          name: aU
        }
        of UU) {
        for (let UU = 0; UU < aU.length; UU++) {
          let EU = aU[UU];
          if (/[a-zA-Z]/.test(EU) && !pU.some((UU => UU.toLowerCase() == EU.toLowerCase()))) {
            pU.push(EU);
            continue UU
          }
        }
        pU.push("")
      }
      return pU
    }

    function PU(UU, pU, aU) {
      var EU;
      let cU = aU ? FU(pU.actions) : [];
      return (0, XU.d)("li", {
        class: "cm-diagnostic cm-diagnostic-" + pU.severity
      }, (0, XU.d)("span", {
        class: "cm-diagnosticText"
      }, pU.renderMessage ? pU.renderMessage(UU) : pU.message), null === (EU = pU.actions) || void 0 === EU ? void 0 : EU.map(((aU, EU) => {
        let dU = !1,
          HU = EU => {
            if (EU.preventDefault(), dU) return;
            dU = !0;
            let cU = sU(UU.state.field(KU).diagnostics, pU);
            cU && aU.apply(UU, cU.from, cU.to)
          },
          {
            name: hU
          } = aU,
          DU = cU[EU] ? hU.indexOf(cU[EU]) : -1,
          vU = DU < 0 ? hU : [hU.slice(0, DU), (0, XU.d)("u", hU.slice(DU, DU + 1)), hU.slice(DU + 1)],
          AU = aU.markClass ? " " + aU.markClass : "";
        return (0, XU.d)("button", {
          type: "button",
          class: "cm-diagnosticAction" + AU,
          onclick: HU,
          onmousedown: HU,
          "aria-label": ` Action: ${hU}${DU<0?"":` (access key "${cU[EU]})"`}.`
        }, vU)
      })), pU.source && (0, XU.d)("div", {
        class: "cm-diagnosticSource"
      }, pU.source))
    }
    class IU extends EU.r {
      constructor(UU) {
        super(), this.sev = UU
      }
      eq(UU) {
        return UU.sev == this.sev
      }
      toDOM() {
        return (0, XU.d)("span", {
          class: "cm-lintPoint cm-lintPoint-" + this.sev
        })
      }
    }
    class ZU {
      constructor(UU, pU) {
        this.diagnostic = pU, this.id = "item_" + Math.floor(4294967295 * Math.random()).toString(16), this.dom = PU(UU, pU, !0), this.dom.id = this.id, this.dom.setAttribute("role", "option")
      }
    }
    class xU {
      constructor(UU) {
        this.view = UU, this.items = [];
        this.list = (0, XU.d)("ul", {
          tabIndex: 0,
          role: "listbox",
          "aria-label": this.view.state.phrase("Diagnostics"),
          onkeydown: pU => {
            if (!(pU.ctrlKey || pU.altKey || pU.metaKey)) {
              if (27 == pU.keyCode) rU(this.view), this.view.focus();
              else if (38 == pU.keyCode || 33 == pU.keyCode) this.moveSelection((this.selectedIndex - 1 + this.items.length) % this.items.length);
              else if (40 == pU.keyCode || 34 == pU.keyCode) this.moveSelection((this.selectedIndex + 1) % this.items.length);
              else if (36 == pU.keyCode) this.moveSelection(0);
              else if (35 == pU.keyCode) this.moveSelection(this.items.length - 1);
              else if (13 == pU.keyCode) this.view.focus();
              else {
                if (!(pU.keyCode >= 65 && pU.keyCode <= 90 && this.selectedIndex >= 0)) return;
                {
                  let {
                    diagnostic: aU
                  } = this.items[this.selectedIndex], EU = FU(aU.actions);
                  for (let cU = 0; cU < EU.length; cU++)
                    if (EU[cU].toUpperCase().charCodeAt(0) == pU.keyCode) {
                      let pU = sU(this.view.state.field(KU).diagnostics, aU);
                      pU && aU.actions[cU].apply(UU, pU.from, pU.to)
                    }
                }
              }
              pU.preventDefault()
            }
          },
          onclick: UU => {
            for (let pU = 0; pU < this.items.length; pU++) this.items[pU].dom.contains(UU.target) && this.moveSelection(pU)
          }
        }), this.dom = (0, XU.d)("div", {
          class: "cm-panel-lint"
        }, this.list, (0, XU.d)("button", {
          type: "button",
          name: "close",
          "aria-label": this.view.state.phrase("close"),
          onclick: () => rU(this.view)
        }, "\xd7")), this.update()
      }
      get selectedIndex() {
        let UU = this.view.state.field(KU).selected;
        if (!UU) return -1;
        for (let pU = 0; pU < this.items.length; pU++)
          if (this.items[pU].diagnostic == UU.diagnostic) return pU;
        return -1
      }
      update() {
        let {
          diagnostics: UU,
          selected: pU
        } = this.view.state.field(KU), aU = 0, EU = !1, cU = null, XU = new Set;
        for (UU.between(0, this.view.state.doc.length, ((UU, dU, HU) => {
            let {
              spec: sU
            } = HU;
            for (let hU of sU.diagnostics) {
              if (XU.has(hU)) continue;
              XU.add(hU);
              let UU, dU = -1;
              for (let pU = aU; pU < this.items.length; pU++)
                if (this.items[pU].diagnostic == hU) {
                  dU = pU;
                  break
                } dU < 0 ? (UU = new ZU(this.view, hU), this.items.splice(aU, 0, UU), EU = !0) : (UU = this.items[dU], dU > aU && (this.items.splice(aU, dU - aU), EU = !0)), pU && UU.diagnostic == pU.diagnostic ? UU.dom.hasAttribute("aria-selected") || (UU.dom.setAttribute("aria-selected", "true"), cU = UU) : UU.dom.hasAttribute("aria-selected") && UU.dom.removeAttribute("aria-selected"), aU++
            }
          })); aU < this.items.length && !(1 == this.items.length && this.items[0].diagnostic.from < 0);) EU = !0, this.items.pop();
        0 == this.items.length && (this.items.push(new ZU(this.view, {
          from: -1,
          to: -1,
          severity: "info",
          message: this.view.state.phrase("No diagnostics")
        })), EU = !0), cU ? (this.list.setAttribute("aria-activedescendant", cU.id), this.view.requestMeasure({
          key: this,
          read: () => ({
            sel: cU.dom.getBoundingClientRect(),
            panel: this.list.getBoundingClientRect()
          }),
          write: UU => {
            let {
              sel: pU,
              panel: aU
            } = UU, EU = aU.height / this.list.offsetHeight;
            pU.top < aU.top ? this.list.scrollTop -= (aU.top - pU.top) / EU : pU.bottom > aU.bottom && (this.list.scrollTop += (pU.bottom - aU.bottom) / EU)
          }
        })) : this.selectedIndex < 0 && this.list.removeAttribute("aria-activedescendant"), EU && this.sync()
      }
      sync() {
        let UU = this.list.firstChild;

        function pU() {
          let pU = UU;
          UU = pU.nextSibling, pU.remove()
        }
        for (let aU of this.items)
          if (aU.dom.parentNode == this.list) {
            for (; UU != aU.dom;) pU();
            UU = aU.dom.nextSibling
          } else this.list.insertBefore(aU.dom, UU);
        for (; UU;) pU()
      }
      moveSelection(UU) {
        if (this.selectedIndex < 0) return;
        let pU = sU(this.view.state.field(KU).diagnostics, this.items[UU].diagnostic);
        pU && this.view.dispatch({
          selection: {
            anchor: pU.from,
            head: pU.to
          },
          scrollIntoView: !0,
          effects: MU.of(pU)
        })
      }
      static open(UU) {
        return new xU(UU)
      }
    }

    function zU(UU) {
      return `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${arguments.length>1&&void 0!==arguments[1]?arguments[1]:'viewBox="0 0 40 40"'}>${encodeURIComponent(UU)}</svg>')`
    }

    function BU(UU) {
      return zU(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${UU}" fill="none" stroke-width=".7"/>`, 'width="6" height="3"')
    }
    const uU = EU.i.baseTheme({
      ".cm-diagnostic": {
        padding: "3px 6px 3px 8px",
        marginLeft: "-1px",
        display: "block",
        whiteSpace: "pre-wrap"
      },
      ".cm-diagnostic-error": {
        borderLeft: "5px solid #d11"
      },
      ".cm-diagnostic-warning": {
        borderLeft: "5px solid orange"
      },
      ".cm-diagnostic-info": {
        borderLeft: "5px solid #999"
      },
      ".cm-diagnostic-hint": {
        borderLeft: "5px solid #66d"
      },
      ".cm-diagnosticAction": {
        font: "inherit",
        border: "none",
        padding: "2px 4px",
        backgroundColor: "#444",
        color: "white",
        borderRadius: "3px",
        marginLeft: "8px",
        cursor: "pointer"
      },
      ".cm-diagnosticSource": {
        fontSize: "70%",
        opacity: .7
      },
      ".cm-lintRange": {
        backgroundPosition: "left bottom",
        backgroundRepeat: "repeat-x",
        paddingBottom: "0.7px"
      },
      ".cm-lintRange-error": {
        backgroundImage: BU("#d11")
      },
      ".cm-lintRange-warning": {
        backgroundImage: BU("orange")
      },
      ".cm-lintRange-info": {
        backgroundImage: BU("#999")
      },
      ".cm-lintRange-hint": {
        backgroundImage: BU("#66d")
      },
      ".cm-lintRange-active": {
        backgroundColor: "#ffdd9980"
      },
      ".cm-tooltip-lint": {
        padding: 0,
        margin: 0
      },
      ".cm-lintPoint": {
        position: "relative",
        "&:after": {
          content: '""',
          position: "absolute",
          bottom: 0,
          left: "-2px",
          borderLeft: "3px solid transparent",
          borderRight: "3px solid transparent",
          borderBottom: "4px solid #d11"
        }
      },
      ".cm-lintPoint-warning": {
        "&:after": {
          borderBottomColor: "orange"
        }
      },
      ".cm-lintPoint-info": {
        "&:after": {
          borderBottomColor: "#999"
        }
      },
      ".cm-lintPoint-hint": {
        "&:after": {
          borderBottomColor: "#66d"
        }
      },
      ".cm-panel.cm-panel-lint": {
        position: "relative",
        "& ul": {
          maxHeight: "100px",
          overflowY: "auto",
          "& [aria-selected]": {
            backgroundColor: "#ddd",
            "& u": {
              textDecoration: "underline"
            }
          },
          "&:focus [aria-selected]": {
            background_fallback: "#bdf",
            backgroundColor: "Highlight",
            color_fallback: "white",
            color: "HighlightText"
          },
          "& u": {
            textDecoration: "none"
          },
          padding: 0,
          margin: 0
        },
        "& [name=close]": {
          position: "absolute",
          top: "0",
          right: "2px",
          background: "inherit",
          border: "none",
          font: "inherit",
          padding: 0,
          margin: 0
        }
      },
      "&dark .cm-lintRange-active": {
        backgroundColor: "#86714a80"
      },
      "&dark .cm-panel.cm-panel-lint ul": {
        "& [aria-selected]": {
          backgroundColor: "#2e343e"
        }
      }
    });

    function YU(UU) {
      return "error" == UU ? 4 : "warning" == UU ? 3 : "info" == UU ? 2 : 1
    }

    function NU(UU) {
      let pU = "hint",
        aU = 1;
      for (let EU of UU) {
        let UU = YU(EU.severity);
        UU > aU && (aU = UU, pU = EU.severity)
      }
      return pU
    }
    EU.l;
    const LU = [KU, EU.i.Gc.compute([KU], (UU => {
      let {
        selected: pU,
        panel: aU
      } = UU.field(KU);
      return pU && aU && pU.from != pU.to ? EU.b.set([VU.range(pU.from, pU.to)]) : EU.b.none
    })), (0, EU.T)(bU, {
      hideOn: hU
    }), uU]
  },
  55768: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => cp,
      c: () => CU,
      f: () => Xp
    });
    var EU = aU(55725),
      cU = aU(55719),
      XU = aU(55731);
    const dU = "function" == typeof String.prototype.normalize ? UU => UU.normalize("NFKD") : UU => UU;
    class HU {
      constructor(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : UU.length,
          cU = arguments.length > 4 ? arguments[4] : void 0,
          XU = arguments.length > 5 ? arguments[5] : void 0;
        this.test = XU, this.value = {
          from: 0,
          to: 0
        }, this.done = !1, this.matches = [], this.buffer = "", this.bufferPos = 0, this.iter = UU.iterRange(aU, EU), this.bufferStart = aU, this.normalize = cU ? UU => cU(dU(UU)) : dU, this.query = this.normalize(pU)
      }
      peek() {
        if (this.bufferPos == this.buffer.length) {
          if (this.bufferStart += this.buffer.length, this.iter.next(), this.iter.done) return -1;
          this.bufferPos = 0, this.buffer = this.iter.value
        }
        return (0, cU.Y)(this.buffer, this.bufferPos)
      }
      next() {
        for (; this.matches.length;) this.matches.pop();
        return this.nextOverlapping()
      }
      nextOverlapping() {
        for (;;) {
          let UU = this.peek();
          if (UU < 0) return this.done = !0, this;
          let pU = (0, cU.mb)(UU),
            aU = this.bufferStart + this.bufferPos;
          this.bufferPos += (0, cU.ab)(UU);
          let EU = this.normalize(pU);
          if (EU.length)
            for (let cU = 0, XU = aU;; cU++) {
              let UU = EU.charCodeAt(cU),
                dU = this.match(UU, XU, this.bufferPos + this.bufferStart);
              if (cU == EU.length - 1) {
                if (dU) return this.value = dU, this;
                break
              }
              XU == aU && cU < pU.length && pU.charCodeAt(cU) == UU && XU++
            }
        }
      }
      match(UU, pU, aU) {
        let EU = null;
        for (let cU = 0; cU < this.matches.length; cU += 2) {
          let pU = this.matches[cU],
            XU = !1;
          this.query.charCodeAt(pU) == UU && (pU == this.query.length - 1 ? EU = {
            from: this.matches[cU + 1],
            to: aU
          } : (this.matches[cU]++, XU = !0)), XU || (this.matches.splice(cU, 2), cU -= 2)
        }
        return this.query.charCodeAt(0) == UU && (1 == this.query.length ? EU = {
          from: pU,
          to: aU
        } : this.matches.push(1, pU)), EU && this.test && !this.test(EU.from, EU.to, this.buffer, this.bufferStart) && (EU = null), EU
      }
    }
    "undefined" != typeof Symbol && (HU.prototype[Symbol.iterator] = function() {
      return this
    });
    const sU = {
        from: -1,
        to: -1,
        match: /.*/.exec("")
      },
      hU = "gm" + (null == /x/.unicode ? "" : "u");
    class DU {
      constructor(UU, pU, aU) {
        let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          cU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : UU.length;
        if (this.text = UU, this.to = cU, this.curLine = "", this.done = !1, this.value = sU, /\\[sWDnr]|\n|\r|\[\^/.test(pU)) return new nU(UU, pU, aU, EU, cU);
        this.re = new RegExp(pU, hU + ((null === aU || void 0 === aU ? void 0 : aU.ignoreCase) ? "i" : "")), this.test = null === aU || void 0 === aU ? void 0 : aU.test, this.iter = UU.iter();
        let XU = UU.lineAt(EU);
        this.curLineStart = XU.from, this.matchPos = KU(UU, EU), this.getLine(this.curLineStart)
      }
      getLine(UU) {
        this.iter.next(UU), this.iter.lineBreak ? this.curLine = "" : (this.curLine = this.iter.value, this.curLineStart + this.curLine.length > this.to && (this.curLine = this.curLine.slice(0, this.to - this.curLineStart)), this.iter.next())
      }
      nextLine() {
        this.curLineStart = this.curLineStart + this.curLine.length + 1, this.curLineStart > this.to ? this.curLine = "" : this.getLine(0)
      }
      next() {
        for (let UU = this.matchPos - this.curLineStart;;) {
          this.re.lastIndex = UU;
          let pU = this.matchPos <= this.to && this.re.exec(this.curLine);
          if (pU) {
            let aU = this.curLineStart + pU.index,
              EU = aU + pU[0].length;
            if (this.matchPos = KU(this.text, EU + (aU == EU ? 1 : 0)), aU == this.curLineStart + this.curLine.length && this.nextLine(), (aU < EU || aU > this.value.to) && (!this.test || this.test(aU, EU, pU))) return this.value = {
              from: aU,
              to: EU,
              match: pU
            }, this;
            UU = this.matchPos - this.curLineStart
          } else {
            if (!(this.curLineStart + this.curLine.length < this.to)) return this.done = !0, this;
            this.nextLine(), UU = 0
          }
        }
      }
    }
    const vU = new WeakMap;
    class AU {
      constructor(UU, pU) {
        this.from = UU, this.text = pU
      }
      get to() {
        return this.from + this.text.length
      }
      static get(UU, pU, aU) {
        let EU = vU.get(UU);
        if (!EU || EU.from >= aU || EU.to <= pU) {
          let EU = new AU(pU, UU.sliceString(pU, aU));
          return vU.set(UU, EU), EU
        }
        if (EU.from == pU && EU.to == aU) return EU;
        let {
          text: cU,
          from: XU
        } = EU;
        return XU > pU && (cU = UU.sliceString(pU, XU) + cU, XU = pU), EU.to < aU && (cU += UU.sliceString(EU.to, aU)), vU.set(UU, new AU(XU, cU)), new AU(pU, cU.slice(pU - XU, aU - XU))
      }
    }
    class nU {
      constructor(UU, pU, aU, EU, cU) {
        this.text = UU, this.to = cU, this.done = !1, this.value = sU, this.matchPos = KU(UU, EU), this.re = new RegExp(pU, hU + ((null === aU || void 0 === aU ? void 0 : aU.ignoreCase) ? "i" : "")), this.test = null === aU || void 0 === aU ? void 0 : aU.test, this.flat = AU.get(UU, EU, this.chunkEnd(EU + 5e3))
      }
      chunkEnd(UU) {
        return UU >= this.to ? this.to : this.text.lineAt(UU).to
      }
      next() {
        for (;;) {
          let UU = this.re.lastIndex = this.matchPos - this.flat.from,
            pU = this.re.exec(this.flat.text);
          if (pU && !pU[0] && pU.index == UU && (this.re.lastIndex = UU + 1, pU = this.re.exec(this.flat.text)), pU) {
            let UU = this.flat.from + pU.index,
              aU = UU + pU[0].length;
            if ((this.flat.to >= this.to || pU.index + pU[0].length <= this.flat.text.length - 10) && (!this.test || this.test(UU, aU, pU))) return this.value = {
              from: UU,
              to: aU,
              match: pU
            }, this.matchPos = KU(this.text, aU + (UU == aU ? 1 : 0)), this
          }
          if (this.flat.to == this.to) return this.done = !0, this;
          this.flat = AU.get(this.text, this.flat.from, this.chunkEnd(this.flat.from + 2 * this.flat.text.length))
        }
      }
    }

    function MU(UU) {
      try {
        return new RegExp(UU, hU), !0
      } catch (pU) {
        return !1
      }
    }

    function KU(UU, pU) {
      if (pU >= UU.length) return pU;
      let aU, EU = UU.lineAt(pU);
      for (; pU < EU.to && (aU = EU.text.charCodeAt(pU - EU.from)) >= 56320 && aU < 57344;) pU++;
      return pU
    }
    "undefined" != typeof Symbol && (DU.prototype[Symbol.iterator] = nU.prototype[Symbol.iterator] = function() {
      return this
    });
    const VU = {
        highlightWordAroundCursor: !1,
        minSelectionLength: 1,
        maxMatches: 100,
        wholeWords: !1
      },
      bU = cU.s.define({
        combine: UU => (0, cU.db)(UU, VU, {
          highlightWordAroundCursor: (UU, pU) => UU || pU,
          minSelectionLength: Math.min,
          maxMatches: Math.min
        })
      });

    function CU(UU) {
      let pU = [lU, qU];
      return UU && pU.push(bU.of(UU)), pU
    }
    const rU = EU.b.mark({
        class: "cm-selectionMatch"
      }),
      TU = EU.b.mark({
        class: "cm-selectionMatch cm-selectionMatch-main"
      });

    function fU(UU, pU, aU, EU) {
      return (0 == aU || UU(pU.sliceDoc(aU - 1, aU)) != cU.j.Word) && (EU == pU.doc.length || UU(pU.sliceDoc(EU, EU + 1)) != cU.j.Word)
    }

    function WU(UU, pU, aU, EU) {
      return UU(pU.sliceDoc(aU, aU + 1)) == cU.j.Word && UU(pU.sliceDoc(EU - 1, EU)) == cU.j.Word
    }
    const qU = EU.o.fromClass(class {
        constructor(UU) {
          this.Gc = this.getDeco(UU)
        }
        update(UU) {
          (UU.selectionSet || UU.docChanged || UU.viewportChanged) && (this.Gc = this.getDeco(UU.view))
        }
        getDeco(UU) {
          let pU = UU.state.facet(bU),
            {
              state: aU
            } = UU,
            cU = aU.selection;
          if (cU.LA.length > 1) return EU.b.none;
          let XU, dU = cU.main,
            sU = null;
          if (dU.empty) {
            if (!pU.highlightWordAroundCursor) return EU.b.none;
            let UU = aU.wordAt(dU.head);
            if (!UU) return EU.b.none;
            sU = aU.charCategorizer(dU.head), XU = aU.sliceDoc(UU.from, UU.to)
          } else {
            let UU = dU.to - dU.from;
            if (UU < pU.minSelectionLength || UU > 200) return EU.b.none;
            if (pU.wholeWords) {
              if (XU = aU.sliceDoc(dU.from, dU.to), sU = aU.charCategorizer(dU.head), !fU(sU, aU, dU.from, dU.to) || !WU(sU, aU, dU.from, dU.to)) return EU.b.none
            } else if (XU = aU.sliceDoc(dU.from, dU.to), !XU) return EU.b.none
          }
          let hU = [];
          for (let DU of UU.MpU) {
            let UU = new HU(aU.doc, XU, DU.from, DU.to);
            for (; !UU.next().done;) {
              let {
                from: cU,
                to: XU
              } = UU.value;
              if ((!sU || fU(sU, aU, cU, XU)) && (dU.empty && cU <= dU.from && XU >= dU.to ? hU.push(TU.range(cU, XU)) : (cU >= dU.to || XU <= dU.from) && hU.push(rU.range(cU, XU)), hU.length > pU.maxMatches)) return EU.b.none
            }
          }
          return EU.b.set(hU)
        }
      }, {
        Gc: UU => UU.Gc
      }),
      lU = EU.i.baseTheme({
        ".cm-selectionMatch": {
          backgroundColor: "#99ff7780"
        },
        ".cm-searchMatch .cm-selectionMatch": {
          backgroundColor: "transparent"
        }
      }),
      RU = UU => {
        let {
          state: pU,
          dispatch: aU
        } = UU, {
          selection: EU
        } = pU, XU = cU.n.create(EU.LA.map((UU => pU.wordAt(UU.head) || cU.n.cursor(UU.head))), EU.mainIndex);
        return !XU.eq(EU) && (aU(pU.update({
          selection: XU
        })), !0)
      };

    function FU(UU, pU) {
      let {
        main: aU,
        LA: EU
      } = UU.selection, cU = UU.wordAt(aU.head), XU = cU && cU.from == aU.from && cU.to == aU.to;
      for (let dU = !1, sU = new HU(UU.doc, pU, EU[EU.length - 1].to);;) {
        if (sU.next(), !sU.done) {
          if (dU && EU.some((UU => UU.from == sU.value.from))) continue;
          if (XU) {
            let pU = UU.wordAt(sU.value.from);
            if (!pU || pU.from != sU.value.from || pU.to != sU.value.to) continue
          }
          return sU.value
        }
        if (dU) return null;
        sU = new HU(UU.doc, pU, 0, Math.max(0, EU[EU.length - 1].from - 1)), dU = !0
      }
    }
    const PU = cU.s.define({
      combine: UU => (0, cU.db)(UU, {
        top: !1,
        caseSensitive: !1,
        literal: !1,
        regexp: !1,
        wholeWord: !1,
        createPanel: UU => new dp(UU),
        scrollToMatch: UU => EU.i.scrollIntoView(UU)
      })
    });
    class IU {
      constructor(UU) {
        this.search = UU.search, this.caseSensitive = !!UU.caseSensitive, this.literal = !!UU.literal, this.regexp = !!UU.regexp, this.replace = UU.replace || "", this.valid = !!this.search && (!this.regexp || MU(this.search)), this.unquoted = this.unquote(this.search), this.wholeWord = !!UU.wholeWord, this.test = UU.test
      }
      unquote(UU) {
        return this.literal ? UU : UU.replace(/\\([nrt\\])/g, ((UU, pU) => "n" == pU ? "\n" : "r" == pU ? "\r" : "t" == pU ? "\t" : "\\"))
      }
      eq(UU) {
        return this.search == UU.search && this.replace == UU.replace && this.caseSensitive == UU.caseSensitive && this.regexp == UU.regexp && this.wholeWord == UU.wholeWord && this.test == UU.test
      }
      create() {
        return this.regexp ? new GU(this) : new BU(this)
      }
      getCursor(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          aU = arguments.length > 2 ? arguments[2] : void 0,
          EU = UU.doc ? UU : cU.o.create({
            doc: UU
          });
        return null == aU && (aU = EU.doc.length), this.regexp ? YU(this, EU, pU, aU) : zU(this, EU, pU, aU)
      }
    }
    class ZU {
      constructor(UU) {
        this.spec = UU
      }
    }

    function xU(UU, pU, aU) {
      return (EU, cU, XU, dU) => {
        if (aU && !aU(EU, cU, XU, dU)) return !1;
        let HU = EU >= dU && cU <= dU + XU.length ? XU.slice(EU - dU, cU - dU) : pU.doc.sliceString(EU, cU);
        return UU(HU, pU, EU, cU)
      }
    }

    function zU(UU, pU, aU, EU) {
      let XU;
      var dU, sU;
      return UU.wholeWord && (dU = pU.doc, sU = pU.charCategorizer(pU.selection.main.head), XU = (UU, pU, aU, EU) => ((EU > UU || EU + aU.length < pU) && (EU = Math.max(0, UU - 2), aU = dU.sliceString(EU, Math.min(dU.length, pU + 2))), (sU(NU(aU, UU - EU)) != cU.j.Word || sU(LU(aU, UU - EU)) != cU.j.Word) && (sU(LU(aU, pU - EU)) != cU.j.Word || sU(NU(aU, pU - EU)) != cU.j.Word))), UU.test && (XU = xU(UU.test, pU, XU)), new HU(pU.doc, UU.unquoted, aU, EU, UU.caseSensitive ? void 0 : UU => UU.toLowerCase(), XU)
    }
    class BU extends ZU {
      constructor(UU) {
        super(UU)
      }
      nextMatch(UU, pU, aU) {
        let EU = zU(this.spec, UU, aU, UU.doc.length).nextOverlapping();
        if (EU.done) {
          let aU = Math.min(UU.doc.length, pU + this.spec.unquoted.length);
          EU = zU(this.spec, UU, 0, aU).nextOverlapping()
        }
        return EU.done || EU.value.from == pU && EU.value.to == aU ? null : EU.value
      }
      prevMatchInRange(UU, pU, aU) {
        for (let EU = aU;;) {
          let aU = Math.max(pU, EU - 1e4 - this.spec.unquoted.length),
            cU = zU(this.spec, UU, aU, EU),
            XU = null;
          for (; !cU.nextOverlapping().done;) XU = cU.value;
          if (XU) return XU;
          if (aU == pU) return null;
          EU -= 1e4
        }
      }
      prevMatch(UU, pU, aU) {
        let EU = this.prevMatchInRange(UU, 0, pU);
        return EU || (EU = this.prevMatchInRange(UU, Math.max(0, aU - this.spec.unquoted.length), UU.doc.length)), !EU || EU.from == pU && EU.to == aU ? null : EU
      }
      getReplacement(UU) {
        return this.spec.unquote(this.spec.replace)
      }
      matchAll(UU, pU) {
        let aU = zU(this.spec, UU, 0, UU.doc.length),
          EU = [];
        for (; !aU.next().done;) {
          if (EU.length >= pU) return null;
          EU.push(aU.value)
        }
        return EU
      }
      highlight(UU, pU, aU, EU) {
        let cU = zU(this.spec, UU, Math.max(0, pU - this.spec.unquoted.length), Math.min(aU + this.spec.unquoted.length, UU.doc.length));
        for (; !cU.next().done;) EU(cU.value.from, cU.value.to)
      }
    }

    function uU(UU, pU, aU) {
      return (EU, cU, XU) => (!aU || aU(EU, cU, XU)) && UU(XU[0], pU, EU, cU)
    }

    function YU(UU, pU, aU, EU) {
      let XU;
      var dU;
      return UU.wholeWord && (dU = pU.charCategorizer(pU.selection.main.head), XU = (UU, pU, aU) => !aU[0].length || (dU(NU(aU.input, aU.index)) != cU.j.Word || dU(LU(aU.input, aU.index)) != cU.j.Word) && (dU(LU(aU.input, aU.index + aU[0].length)) != cU.j.Word || dU(NU(aU.input, aU.index + aU[0].length)) != cU.j.Word)), UU.test && (XU = uU(UU.test, pU, XU)), new DU(pU.doc, UU.search, {
        ignoreCase: !UU.caseSensitive,
        test: XU
      }, aU, EU)
    }

    function NU(UU, pU) {
      return UU.slice((0, cU.ib)(UU, pU, !1), pU)
    }

    function LU(UU, pU) {
      return UU.slice(pU, (0, cU.ib)(UU, pU))
    }
    class GU extends ZU {
      nextMatch(UU, pU, aU) {
        let EU = YU(this.spec, UU, aU, UU.doc.length).next();
        return EU.done && (EU = YU(this.spec, UU, 0, pU).next()), EU.done ? null : EU.value
      }
      prevMatchInRange(UU, pU, aU) {
        for (let EU = 1;; EU++) {
          let cU = Math.max(pU, aU - 1e4 * EU),
            XU = YU(this.spec, UU, cU, aU),
            dU = null;
          for (; !XU.next().done;) dU = XU.value;
          if (dU && (cU == pU || dU.from > cU + 10)) return dU;
          if (cU == pU) return null
        }
      }
      prevMatch(UU, pU, aU) {
        return this.prevMatchInRange(UU, 0, pU) || this.prevMatchInRange(UU, aU, UU.doc.length)
      }
      getReplacement(UU) {
        return this.spec.unquote(this.spec.replace).replace(/\$([$&]|\d+)/g, ((pU, aU) => {
          if ("&" == aU) return UU.match[0];
          if ("$" == aU) return "$";
          for (let EU = aU.length; EU > 0; EU--) {
            let pU = +aU.slice(0, EU);
            if (pU > 0 && pU < UU.match.length) return UU.match[pU] + aU.slice(EU)
          }
          return pU
        }))
      }
      matchAll(UU, pU) {
        let aU = YU(this.spec, UU, 0, UU.doc.length),
          EU = [];
        for (; !aU.next().done;) {
          if (EU.length >= pU) return null;
          EU.push(aU.value)
        }
        return EU
      }
      highlight(UU, pU, aU, EU) {
        let cU = YU(this.spec, UU, Math.max(0, pU - 250), Math.min(aU + 250, UU.doc.length));
        for (; !cU.next().done;) EU(cU.value.from, cU.value.to)
      }
    }
    const SU = cU.L.define(),
      iU = cU.L.define(),
      jU = cU.P.define({
        create: UU => new eU(Up(UU).create(), null),
        update(UU, pU) {
          for (let aU of pU.effects) aU.is(SU) ? UU = new eU(aU.value.create(), UU.panel) : aU.is(iU) && (UU = new eU(UU.query, aU.value ? OU : null));
          return UU
        },
        provide: UU => EU.rb.from(UU, (UU => UU.panel))
      });
    class eU {
      constructor(UU, pU) {
        this.query = UU, this.panel = pU
      }
    }
    const QU = EU.b.mark({
        class: "cm-searchMatch"
      }),
      tU = EU.b.mark({
        class: "cm-searchMatch cm-searchMatch-selected"
      }),
      JU = EU.o.fromClass(class {
        constructor(UU) {
          this.view = UU, this.Gc = this.highlight(UU.state.field(jU))
        }
        update(UU) {
          let pU = UU.state.field(jU);
          (pU != UU.startState.field(jU) || UU.docChanged || UU.selectionSet || UU.viewportChanged) && (this.Gc = this.highlight(pU))
        }
        highlight(UU) {
          let {
            query: pU,
            panel: aU
          } = UU;
          if (!aU || !pU.spec.valid) return EU.b.none;
          let {
            view: XU
          } = this, dU = new cU.E;
          for (let EU = 0, cU = XU.MpU, HU = cU.length; EU < HU; EU++) {
            let {
              from: UU,
              to: aU
            } = cU[EU];
            for (; EU < HU - 1 && aU > cU[EU + 1].from - 500;) aU = cU[++EU].to;
            pU.highlight(XU.state, UU, aU, ((UU, pU) => {
              let aU = XU.state.selection.LA.some((aU => aU.from == UU && aU.to == pU));
              dU.add(UU, pU, aU ? tU : QU)
            }))
          }
          return dU.finish()
        }
      }, {
        Gc: UU => UU.Gc
      });

    function yU(UU) {
      return pU => {
        let aU = pU.state.field(jU, !1);
        return aU && aU.query.spec.valid ? UU(pU, aU) : Ep(pU)
      }
    }
    const kU = yU(((UU, pU) => {
        let {
          query: aU
        } = pU, {
          to: EU
        } = UU.state.selection.main, XU = aU.nextMatch(UU.state, EU, EU);
        if (!XU) return !1;
        let dU = cU.n.single(XU.from, XU.to),
          HU = UU.state.facet(PU);
        return UU.dispatch({
          selection: dU,
          effects: [Dp(UU, XU), HU.scrollToMatch(dU.main, UU)],
          userEvent: "select.search"
        }), ap(UU), !0
      })),
      oU = yU(((UU, pU) => {
        let {
          query: aU
        } = pU, {
          state: EU
        } = UU, {
          from: XU
        } = EU.selection.main, dU = aU.prevMatch(EU, XU, XU);
        if (!dU) return !1;
        let HU = cU.n.single(dU.from, dU.to),
          sU = UU.state.facet(PU);
        return UU.dispatch({
          selection: HU,
          effects: [Dp(UU, dU), sU.scrollToMatch(HU.main, UU)],
          userEvent: "select.search"
        }), ap(UU), !0
      })),
      gU = yU(((UU, pU) => {
        let {
          query: aU
        } = pU, EU = aU.matchAll(UU.state, 1e3);
        return !(!EU || !EU.length) && (UU.dispatch({
          selection: cU.n.create(EU.map((UU => cU.n.range(UU.from, UU.to)))),
          userEvent: "select.search.matches"
        }), !0)
      })),
      mU = yU(((UU, pU) => {
        let {
          query: aU
        } = pU, {
          state: XU
        } = UU, {
          from: dU,
          to: HU
        } = XU.selection.main;
        if (XU.readOnly) return !1;
        let sU = aU.nextMatch(XU, dU, dU);
        if (!sU) return !1;
        let hU, DU, vU = sU,
          AU = [],
          nU = [];
        vU.from == dU && vU.to == HU && (DU = XU.toText(aU.getReplacement(vU)), AU.push({
          from: vU.from,
          to: vU.to,
          insert: DU
        }), vU = aU.nextMatch(XU, vU.from, vU.to), nU.push(EU.i.announce.of(XU.phrase("replaced match on line $", XU.doc.lineAt(dU).number) + ".")));
        let MU = UU.state.changes(AU);
        return vU && (hU = cU.n.single(vU.from, vU.to).map(MU), nU.push(Dp(UU, vU)), nU.push(XU.facet(PU).scrollToMatch(hU.main, UU))), UU.dispatch({
          changes: MU,
          selection: hU,
          effects: nU,
          userEvent: "input.replace"
        }), !0
      })),
      wU = yU(((UU, pU) => {
        let {
          query: aU
        } = pU;
        if (UU.state.readOnly) return !1;
        let cU = aU.matchAll(UU.state, 1e9).map((UU => {
          let {
            from: pU,
            to: EU
          } = UU;
          return {
            from: pU,
            to: EU,
            insert: aU.getReplacement(UU)
          }
        }));
        if (!cU.length) return !1;
        let XU = UU.state.phrase("replaced $ matches", cU.length) + ".";
        return UU.dispatch({
          changes: cU,
          effects: EU.i.announce.of(XU),
          userEvent: "input.replace.all"
        }), !0
      }));

    function OU(UU) {
      return UU.state.facet(PU).createPanel(UU)
    }

    function Up(UU, pU) {
      var aU, EU, cU, XU, dU;
      let HU = UU.selection.main,
        sU = HU.empty || HU.to > HU.from + 100 ? "" : UU.sliceDoc(HU.from, HU.to);
      if (pU && !sU) return pU;
      let hU = UU.facet(PU);
      return new IU({
        search: (null !== (aU = null === pU || void 0 === pU ? void 0 : pU.literal) && void 0 !== aU ? aU : hU.literal) ? sU : sU.replace(/\n/g, "\\n"),
        caseSensitive: null !== (EU = null === pU || void 0 === pU ? void 0 : pU.caseSensitive) && void 0 !== EU ? EU : hU.caseSensitive,
        literal: null !== (cU = null === pU || void 0 === pU ? void 0 : pU.literal) && void 0 !== cU ? cU : hU.literal,
        regexp: null !== (XU = null === pU || void 0 === pU ? void 0 : pU.regexp) && void 0 !== XU ? XU : hU.regexp,
        wholeWord: null !== (dU = null === pU || void 0 === pU ? void 0 : pU.wholeWord) && void 0 !== dU ? dU : hU.wholeWord
      })
    }

    function pp(UU) {
      let pU = (0, EU.E)(UU, OU);
      return pU && pU.dom.querySelector("[main-field]")
    }

    function ap(UU) {
      let pU = pp(UU);
      pU && pU == UU.root.activeElement && pU.select()
    }
    const Ep = UU => {
        let pU = UU.state.field(jU, !1);
        if (pU && pU.panel) {
          let aU = pp(UU);
          if (aU && aU != UU.root.activeElement) {
            let EU = Up(UU.state, pU.query.spec);
            EU.valid && UU.dispatch({
              effects: SU.of(EU)
            }), aU.focus(), aU.select()
          }
        } else UU.dispatch({
          effects: [iU.of(!0), pU ? SU.of(Up(UU.state, pU.query.spec)) : cU.L.appendConfig.of(Ap)]
        });
        return !0
      },
      cp = UU => {
        let pU = UU.state.field(jU, !1);
        if (!pU || !pU.panel) return !1;
        let aU = (0, EU.E)(UU, OU);
        return aU && aU.dom.contains(UU.root.activeElement) && UU.focus(), UU.dispatch({
          effects: iU.of(!1)
        }), !0
      },
      Xp = [{
        key: "Mod-f",
        run: Ep,
        scope: "editor search-panel"
      }, {
        key: "F3",
        run: kU,
        shift: oU,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Mod-g",
        run: kU,
        shift: oU,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Escape",
        run: cp,
        scope: "editor search-panel"
      }, {
        key: "Mod-Shift-l",
        run: UU => {
          let {
            state: pU,
            dispatch: aU
          } = UU, EU = pU.selection;
          if (EU.LA.length > 1 || EU.main.empty) return !1;
          let {
            from: XU,
            to: dU
          } = EU.main, sU = [], hU = 0;
          for (let DU = new HU(pU.doc, pU.sliceDoc(XU, dU)); !DU.next().done;) {
            if (sU.length > 1e3) return !1;
            DU.value.from == XU && (hU = sU.length), sU.push(cU.n.range(DU.value.from, DU.value.to))
          }
          return aU(pU.update({
            selection: cU.n.create(sU, hU),
            userEvent: "select.search.matches"
          })), !0
        }
      }, {
        key: "Mod-Alt-g",
        run: UU => {
          let {
            state: pU
          } = UU, aU = String(pU.doc.lineAt(UU.state.selection.main.head).number), {
            close: XU,
            result: dU
          } = (0, EU.nb)(UU, {
            label: pU.phrase("Go to line"),
            input: {
              type: "text",
              name: "line",
              value: aU
            },
            focus: !0,
            submitLabel: pU.phrase("go")
          });
          return dU.then((aU => {
            let dU = aU && /^([+-])?(\d+)?(:\d+)?(%)?$/.exec(aU.elements.line.value);
            if (!dU) return void UU.dispatch({
              effects: XU
            });
            let HU = pU.doc.lineAt(pU.selection.main.head),
              [, sU, hU, DU, vU] = dU,
              AU = DU ? +DU.slice(1) : 0,
              nU = hU ? +hU : HU.number;
            if (hU && vU) {
              let UU = nU / 100;
              sU && (UU = UU * ("-" == sU ? -1 : 1) + HU.number / pU.doc.lines), nU = Math.round(pU.doc.lines * UU)
            } else hU && sU && (nU = nU * ("-" == sU ? -1 : 1) + HU.number);
            let MU = pU.doc.line(Math.max(1, Math.min(pU.doc.lines, nU))),
              KU = cU.n.cursor(MU.from + Math.max(0, Math.min(AU, MU.length)));
            UU.dispatch({
              effects: [XU, EU.i.scrollIntoView(KU.from, {
                y: "center"
              })],
              selection: KU
            })
          })), !0
        }
      }, {
        key: "Mod-d",
        run: UU => {
          let {
            state: pU,
            dispatch: aU
          } = UU, {
            LA: XU
          } = pU.selection;
          if (XU.some((UU => UU.from === UU.to))) return RU({
            state: pU,
            dispatch: aU
          });
          let dU = pU.sliceDoc(XU[0].from, XU[0].to);
          if (pU.selection.LA.some((UU => pU.sliceDoc(UU.from, UU.to) != dU))) return !1;
          let HU = FU(pU, dU);
          return !!HU && (aU(pU.update({
            selection: pU.selection.addRange(cU.n.range(HU.from, HU.to), !1),
            effects: EU.i.scrollIntoView(HU.to)
          })), !0)
        },
        preventDefault: !0
      }];
    class dp {
      constructor(UU) {
        this.view = UU;
        let pU = this.query = UU.state.field(jU).query.spec;

        function aU(UU, pU, aU) {
          return (0, XU.d)("button", {
            class: "cm-button",
            name: UU,
            onclick: pU,
            type: "button"
          }, aU)
        }
        this.commit = this.commit.bind(this), this.searchField = (0, XU.d)("input", {
          value: pU.search,
          placeholder: Hp(UU, "Find"),
          "aria-label": Hp(UU, "Find"),
          class: "cm-textfield",
          name: "search",
          form: "",
          "main-field": "true",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.replaceField = (0, XU.d)("input", {
          value: pU.replace,
          placeholder: Hp(UU, "Replace"),
          "aria-label": Hp(UU, "Replace"),
          class: "cm-textfield",
          name: "replace",
          form: "",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.caseField = (0, XU.d)("input", {
          type: "checkbox",
          name: "case",
          form: "",
          checked: pU.caseSensitive,
          onchange: this.commit
        }), this.reField = (0, XU.d)("input", {
          type: "checkbox",
          name: "re",
          form: "",
          checked: pU.regexp,
          onchange: this.commit
        }), this.wordField = (0, XU.d)("input", {
          type: "checkbox",
          name: "word",
          form: "",
          checked: pU.wholeWord,
          onchange: this.commit
        }), this.dom = (0, XU.d)("div", {
          onkeydown: UU => this.keydown(UU),
          class: "cm-search"
        }, [this.searchField, aU("next", (() => kU(UU)), [Hp(UU, "next")]), aU("prev", (() => oU(UU)), [Hp(UU, "previous")]), aU("select", (() => gU(UU)), [Hp(UU, "all")]), (0, XU.d)("label", null, [this.caseField, Hp(UU, "match case")]), (0, XU.d)("label", null, [this.reField, Hp(UU, "regexp")]), (0, XU.d)("label", null, [this.wordField, Hp(UU, "by word")]), ...UU.state.readOnly ? [] : [(0, XU.d)("br"), this.replaceField, aU("replace", (() => mU(UU)), [Hp(UU, "replace")]), aU("replaceAll", (() => wU(UU)), [Hp(UU, "replace all")])], (0, XU.d)("button", {
          name: "close",
          onclick: () => cp(UU),
          "aria-label": Hp(UU, "close"),
          type: "button"
        }, ["\xd7"])])
      }
      commit() {
        let UU = new IU({
          search: this.searchField.value,
          caseSensitive: this.caseField.checked,
          regexp: this.reField.checked,
          wholeWord: this.wordField.checked,
          replace: this.replaceField.value
        });
        UU.eq(this.query) || (this.query = UU, this.view.dispatch({
          effects: SU.of(UU)
        }))
      }
      keydown(UU) {
        (0, EU.mb)(this.view, UU, "search-panel") ? UU.preventDefault(): 13 == UU.keyCode && UU.target == this.searchField ? (UU.preventDefault(), (UU.shiftKey ? oU : kU)(this.view)) : 13 == UU.keyCode && UU.target == this.replaceField && (UU.preventDefault(), mU(this.view))
      }
      update(UU) {
        for (let pU of UU.transactions)
          for (let UU of pU.effects) UU.is(SU) && !UU.value.eq(this.query) && this.setQuery(UU.value)
      }
      setQuery(UU) {
        this.query = UU, this.searchField.value = UU.search, this.replaceField.value = UU.replace, this.caseField.checked = UU.caseSensitive, this.reField.checked = UU.regexp, this.wordField.checked = UU.wholeWord
      }
      mount() {
        this.searchField.select()
      }
      get pos() {
        return 80
      }
      get top() {
        return this.view.state.facet(PU).top
      }
    }

    function Hp(UU, pU) {
      return UU.state.phrase(pU)
    }
    const sp = 30,
      hp = /[\s\.,:;?!]/;

    function Dp(UU, pU) {
      let {
        from: aU,
        to: cU
      } = pU, XU = UU.state.doc.lineAt(aU), dU = UU.state.doc.lineAt(cU).to, HU = Math.max(XU.from, aU - sp), sU = Math.min(dU, cU + sp), hU = UU.state.sliceDoc(HU, sU);
      if (HU != XU.from)
        for (let EU = 0; EU < sp; EU++)
          if (!hp.test(hU[EU + 1]) && hp.test(hU[EU])) {
            hU = hU.slice(EU);
            break
          } if (sU != dU)
        for (let EU = hU.length - 1; EU > hU.length - sp; EU--)
          if (!hp.test(hU[EU - 1]) && hp.test(hU[EU])) {
            hU = hU.slice(0, EU);
            break
          } return EU.i.announce.of(`${UU.state.phrase("current match")}. ${hU} ${UU.state.phrase("on line")} ${XU.number}.`)
    }
    const vp = EU.i.baseTheme({
        ".cm-panel.cm-search": {
          padding: "2px 6px 4px",
          position: "relative",
          "& [name=close]": {
            position: "absolute",
            top: "0",
            right: "4px",
            backgroundColor: "inherit",
            border: "none",
            font: "inherit",
            padding: 0,
            margin: 0
          },
          "& input, & button, & label": {
            margin: ".2em .6em .2em 0"
          },
          "& input[type=checkbox]": {
            marginRight: ".2em"
          },
          "& label": {
            fontSize: "80%",
            whiteSpace: "pre"
          }
        },
        "&light .cm-searchMatch": {
          backgroundColor: "#ffff0054"
        },
        "&dark .cm-searchMatch": {
          backgroundColor: "#00ffff8a"
        },
        "&light .cm-searchMatch-selected": {
          backgroundColor: "#ff6a0054"
        },
        "&dark .cm-searchMatch-selected": {
          backgroundColor: "#ff00ff8a"
        }
      }),
      Ap = [jU, cU.A.low(JU), vp]
  },
  55725: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => uU,
      f: () => Mp,
      i: () => KX,
      l: () => sH,
      o: () => Xa,
      r: () => zU,
      v: () => Pd,
      x: () => eX,
      A: () => wX,
      E: () => wd,
      F: () => od,
      J: () => nH,
      O: () => Md,
      N: () => uH,
      Q: () => hd,
      T: () => kd,
      X: () => lX,
      $: () => ZH,
      db: () => pa,
      fb: () => Cd,
      ib: () => ld,
      mb: () => PX,
      nb: () => EH,
      rb: () => aH,
      tb: () => Gd
    });
    for (var EU = aU(55719), cU = aU(55727), XU = {
        8: "Backspace",
        9: "Tab",
        10: "Enter",
        12: "NumLock",
        13: "Enter",
        16: "Shift",
        17: "Control",
        18: "Alt",
        20: "CapsLock",
        27: "Escape",
        32: " ",
        33: "PageUp",
        34: "PageDown",
        35: "End",
        36: "Home",
        37: "ArrowLeft",
        38: "ArrowUp",
        39: "ArrowRight",
        40: "ArrowDown",
        44: "PrintScreen",
        45: "Insert",
        46: "Delete",
        59: ";",
        61: "=",
        91: "Meta",
        92: "Meta",
        106: "*",
        107: "+",
        108: ",",
        109: "-",
        110: ".",
        111: "/",
        144: "NumLock",
        145: "ScrollLock",
        160: "Shift",
        161: "Shift",
        162: "Control",
        163: "Control",
        164: "Alt",
        165: "Alt",
        173: "-",
        186: ";",
        187: "=",
        188: ",",
        189: "-",
        190: ".",
        191: "/",
        192: "`",
        219: "[",
        220: "\\",
        221: "]",
        222: "'"
      }, dU = {
        48: ")",
        49: "!",
        50: "@",
        51: "#",
        52: "$",
        53: "%",
        54: "^",
        55: "&",
        56: "*",
        57: "(",
        59: ":",
        61: "+",
        173: "_",
        186: ":",
        187: "+",
        188: "<",
        189: "_",
        190: ">",
        191: "?",
        192: "~",
        219: "{",
        220: "|",
        221: "}",
        222: '"'
      }, HU = "undefined" != typeof navigator && /Mac/.test(navigator.platform), sU = "undefined" != typeof navigator && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent), hU = 0; hU < 10; hU++) XU[48 + hU] = XU[96 + hU] = String(hU);
    for (hU = 1; hU <= 24; hU++) XU[hU + 111] = "F" + hU;
    for (hU = 65; hU <= 90; hU++) XU[hU] = String.fromCharCode(hU + 32), dU[hU] = String.fromCharCode(hU);
    for (var DU in XU) dU.hasOwnProperty(DU) || (dU[DU] = XU[DU]);

    function vU(UU) {
      var pU = !(HU && UU.metaKey && UU.shiftKey && !UU.ctrlKey && !UU.altKey || sU && UU.shiftKey && UU.key && 1 == UU.key.length || "Unidentified" == UU.key) && UU.key || (UU.shiftKey ? dU : XU)[UU.keyCode] || UU.key || "Unidentified";
      return "Esc" == pU && (pU = "Escape"), "Del" == pU && (pU = "Delete"), "Left" == pU && (pU = "ArrowLeft"), "Up" == pU && (pU = "ArrowUp"), "Right" == pU && (pU = "ArrowRight"), "Down" == pU && (pU = "ArrowDown"), pU
    }
    var AU = aU(55731);
    let nU = "undefined" != typeof navigator ? navigator : {
        userAgent: "",
        vendor: "",
        platform: ""
      },
      MU = "undefined" != typeof document ? document : {
        documentElement: {
          style: {}
        }
      };
    const KU = /Edge\/(\d+)/.exec(nU.userAgent),
      VU = /MSIE \d/.test(nU.userAgent),
      bU = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(nU.userAgent),
      CU = !!(VU || bU || KU),
      rU = !CU && /gecko\/(\d+)/i.test(nU.userAgent),
      TU = !CU && /Chrome\/(\d+)/.exec(nU.userAgent),
      fU = "webkitFontSmoothing" in MU.documentElement.style,
      WU = !CU && /Apple Computer/.test(nU.vendor),
      qU = WU && (/Mobile\/\w+/.test(nU.userAgent) || nU.maxTouchPoints > 2);
    var lU = {
      mac: qU || /Mac/.test(nU.platform),
      windows: /Win/.test(nU.platform),
      linux: /Linux|X11/.test(nU.platform),
      ie: CU,
      ie_version: VU ? MU.documentMode || 6 : bU ? +bU[1] : KU ? +KU[1] : 0,
      gecko: rU,
      gecko_version: rU ? +(/Firefox\/(\d+)/.exec(nU.userAgent) || [0, 0])[1] : 0,
      chrome: !!TU,
      chrome_version: TU ? +TU[1] : 0,
      ios: qU,
      android: /Android\b/.test(nU.userAgent),
      webkit: fU,
      webkit_version: fU ? +(/\bAppleWebKit\/(\d+)/.exec(nU.userAgent) || [0, 0])[1] : 0,
      safari: WU,
      safari_version: WU ? +(/\bVersion\/(\d+(\.\d+)?)/.exec(nU.userAgent) || [0, 0])[1] : 0,
      tabSize: null != MU.documentElement.style.tabSize ? "tab-size" : "-moz-tab-size"
    };

    function RU(UU, pU) {
      for (let aU in UU) "class" == aU && pU.class ? pU.class += " " + UU.class : "style" == aU && pU.style ? pU.style += ";" + UU.style : pU[aU] = UU[aU];
      return pU
    }
    const FU = Object.create(null);

    function PU(UU, pU, aU) {
      if (UU == pU) return !0;
      UU || (UU = FU), pU || (pU = FU);
      let EU = Object.keys(UU),
        cU = Object.keys(pU);
      if (EU.length - (aU && EU.indexOf(aU) > -1 ? 1 : 0) != cU.length - (aU && cU.indexOf(aU) > -1 ? 1 : 0)) return !1;
      for (let XU of EU)
        if (XU != aU && (-1 == cU.indexOf(XU) || UU[XU] !== pU[XU])) return !1;
      return !0
    }

    function IU(UU, pU) {
      for (let aU = UU.attributes.length - 1; aU >= 0; aU--) {
        let EU = UU.attributes[aU].name;
        null == pU[EU] && UU.removeAttribute(EU)
      }
      for (let aU in pU) {
        let EU = pU[aU];
        "style" == aU ? UU.style.cssText = EU : UU.getAttribute(aU) != EU && UU.setAttribute(aU, EU)
      }
    }

    function ZU(UU, pU, aU) {
      let EU = !1;
      if (pU)
        for (let cU in pU) aU && cU in aU || (EU = !0, "style" == cU ? UU.style.cssText = "" : UU.removeAttribute(cU));
      if (aU)
        for (let cU in aU) pU && pU[cU] == aU[cU] || (EU = !0, "style" == cU ? UU.style.cssText = aU[cU] : UU.setAttribute(cU, aU[cU]));
      return EU
    }

    function xU(UU) {
      let pU = Object.create(null);
      for (let aU = 0; aU < UU.attributes.length; aU++) {
        let EU = UU.attributes[aU];
        pU[EU.name] = EU.value
      }
      return pU
    }
    class zU {
      eq(UU) {
        return !1
      }
      updateDOM(UU, pU, aU) {
        return !1
      }
      compare(UU) {
        return this == UU || this.constructor == UU.constructor && this.eq(UU)
      }
      get estimatedHeight() {
        return -1
      }
      get lineBreaks() {
        return 0
      }
      ignoreEvent(UU) {
        return !0
      }
      coordsAt(UU, pU, aU) {
        return null
      }
      get isHidden() {
        return !1
      }
      get editable() {
        return !1
      }
      destroy(UU) {}
    }
    var BU = function(UU) {
      return UU[UU.Text = 0] = "Text", UU[UU.WidgetBefore = 1] = "WidgetBefore", UU[UU.WidgetAfter = 2] = "WidgetAfter", UU[UU.WidgetRange = 3] = "WidgetRange", UU
    }(BU || (BU = {}));
    class uU extends EU.I {
      constructor(UU, pU, aU, EU) {
        super(), this.startSide = UU, this.endSide = pU, this.widget = aU, this.spec = EU
      }
      get heightRelevant() {
        return !1
      }
      static mark(UU) {
        return new YU(UU)
      }
      static widget(UU) {
        let pU = Math.max(-1e4, Math.min(1e4, UU.side || 0)),
          aU = !!UU.block;
        return pU += aU && !UU.inlineOrder ? pU > 0 ? 3e8 : -4e8 : pU > 0 ? 1e8 : -1e8, new LU(UU, pU, pU, aU, UU.widget || null, !1)
      }
      static replace(UU) {
        let pU, aU, EU = !!UU.block;
        if (UU.isBlockGap) pU = -5e8, aU = 4e8;
        else {
          let {
            start: cU,
            end: XU
          } = GU(UU, EU);
          pU = (cU ? EU ? -3e8 : -1 : 5e8) - 1, aU = 1 + (XU ? EU ? 2e8 : 1 : -6e8)
        }
        return new LU(UU, pU, aU, EU, UU.widget || null, !0)
      }
      static line(UU) {
        return new NU(UU)
      }
      static set(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return EU.F.of(UU, pU)
      }
      hasHeight() {
        return !!this.widget && this.widget.estimatedHeight > -1
      }
    }
    uU.none = EU.F.empty;
    class YU extends uU {
      constructor(UU) {
        let {
          start: pU,
          end: aU
        } = GU(UU);
        super(pU ? -1 : 5e8, aU ? 1 : -6e8, null, UU), this.tagName = UU.tagName || "span", this.attrs = UU.class && UU.attributes ? RU(UU.attributes, {
          class: UU.class
        }) : UU.class ? {
          class: UU.class
        } : UU.attributes || FU
      }
      eq(UU) {
        return this == UU || UU instanceof YU && this.tagName == UU.tagName && PU(this.attrs, UU.attrs)
      }
      range(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU;
        if (UU >= pU) throw new RangeError("Mark decorations may not be empty");
        return super.range(UU, pU)
      }
    }
    YU.prototype.point = !1;
    class NU extends uU {
      constructor(UU) {
        super(-2e8, -2e8, null, UU)
      }
      eq(UU) {
        return UU instanceof NU && this.spec.class == UU.spec.class && PU(this.spec.attributes, UU.spec.attributes)
      }
      range(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU;
        if (pU != UU) throw new RangeError("Line decoration ranges must be zero-length");
        return super.range(UU, pU)
      }
    }
    NU.prototype.mapMode = EU.w.TrackBefore, NU.prototype.point = !0;
    class LU extends uU {
      constructor(UU, pU, aU, cU, XU, dU) {
        super(pU, aU, XU, UU), this.block = cU, this.isReplace = dU, this.mapMode = cU ? pU <= 0 ? EU.w.TrackBefore : EU.w.TrackAfter : EU.w.TrackDel
      }
      get type() {
        return this.startSide != this.endSide ? BU.WidgetRange : this.startSide <= 0 ? BU.WidgetBefore : BU.WidgetAfter
      }
      get heightRelevant() {
        return this.block || !!this.widget && (this.widget.estimatedHeight >= 5 || this.widget.lineBreaks > 0)
      }
      eq(UU) {
        return UU instanceof LU && (pU = this.widget, aU = UU.widget, pU == aU || !!(pU && aU && pU.compare(aU))) && this.block == UU.block && this.startSide == UU.startSide && this.endSide == UU.endSide;
        var pU, aU
      }
      range(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU;
        if (this.isReplace && (UU > pU || UU == pU && this.startSide > 0 && this.endSide <= 0)) throw new RangeError("Invalid range for replacement decoration");
        if (!this.isReplace && pU != UU) throw new RangeError("Widget decorations can only have zero-length ranges");
        return super.range(UU, pU)
      }
    }

    function GU(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        {
          inclusiveStart: aU,
          inclusiveEnd: EU
        } = UU;
      return null == aU && (aU = UU.inclusive), null == EU && (EU = UU.inclusive), {
        start: null !== aU && void 0 !== aU ? aU : pU,
        end: null !== EU && void 0 !== EU ? EU : pU
      }
    }

    function SU(UU, pU, aU) {
      let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        cU = aU.length - 1;
      cU >= 0 && aU[cU] + EU >= UU ? aU[cU] = Math.max(aU[cU], pU) : aU.push(UU, pU)
    }
    LU.prototype.point = !0;
    class iU extends EU.I {
      constructor(UU, pU) {
        super(), this.tagName = UU, this.attributes = pU
      }
      eq(UU) {
        return UU == this || UU instanceof iU && this.tagName == UU.tagName && PU(this.attributes, UU.attributes)
      }
      static create(UU) {
        return new iU(UU.tagName, UU.attributes || FU)
      }
      static set(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return EU.F.of(UU, pU)
      }
    }

    function jU(UU) {
      let pU;
      return pU = 11 == UU.nodeType ? UU.getSelection ? UU : UU.ownerDocument : UU, pU.getSelection()
    }

    function eU(UU, pU) {
      return !!pU && (UU == pU || UU.contains(1 != pU.nodeType ? pU.parentNode : pU))
    }

    function QU(UU, pU) {
      if (!pU.anchorNode) return !1;
      try {
        return eU(UU, pU.anchorNode)
      } catch (aU) {
        return !1
      }
    }

    function tU(UU) {
      return 3 == UU.nodeType ? dp(UU, 0, UU.nodeValue.length).getClientRects() : 1 == UU.nodeType ? UU.getClientRects() : []
    }

    function JU(UU, pU, aU, EU) {
      return !!aU && (oU(UU, pU, aU, EU, -1) || oU(UU, pU, aU, EU, 1))
    }

    function yU(UU) {
      for (var pU = 0;; pU++)
        if (!(UU = UU.previousSibling)) return pU
    }

    function kU(UU) {
      return 1 == UU.nodeType && /^(DIV|P|LI|UL|OL|BLOCKQUOTE|DD|DT|H\d|SECTION|PRE)$/.test(UU.nodeName)
    }

    function oU(UU, pU, aU, EU, cU) {
      for (;;) {
        if (UU == aU && pU == EU) return !0;
        if (pU == (cU < 0 ? 0 : gU(UU))) {
          if ("DIV" == UU.nodeName) return !1;
          let aU = UU.parentNode;
          if (!aU || 1 != aU.nodeType) return !1;
          pU = yU(UU) + (cU < 0 ? 0 : 1), UU = aU
        } else {
          if (1 != UU.nodeType) return !1;
          if (1 == (UU = UU.childNodes[pU + (cU < 0 ? -1 : 0)]).nodeType && "false" == UU.contentEditable) return !1;
          pU = cU < 0 ? gU(UU) : 0
        }
      }
    }

    function gU(UU) {
      return 3 == UU.nodeType ? UU.nodeValue.length : UU.childNodes.length
    }

    function mU(UU, pU) {
      let aU = pU ? UU.left : UU.right;
      return {
        left: aU,
        right: aU,
        top: UU.top,
        bottom: UU.bottom
      }
    }

    function wU(UU) {
      let pU = UU.visualViewport;
      return pU ? {
        left: 0,
        right: pU.width,
        top: 0,
        bottom: pU.height
      } : {
        left: 0,
        right: UU.innerWidth,
        top: 0,
        bottom: UU.innerHeight
      }
    }

    function OU(UU, pU) {
      let aU = pU.width / UU.offsetWidth,
        EU = pU.height / UU.offsetHeight;
      return (aU > .995 && aU < 1.005 || !isFinite(aU) || Math.abs(pU.width - UU.offsetWidth) < 1) && (aU = 1), (EU > .995 && EU < 1.005 || !isFinite(EU) || Math.abs(pU.height - UU.offsetHeight) < 1) && (EU = 1), {
        scaleX: aU,
        scaleY: EU
      }
    }

    function Up(UU, pU, aU, EU, cU, XU, dU, HU) {
      let sU = UU.ownerDocument,
        hU = sU.defaultView || window;
      for (let DU = UU, vU = !1; DU && !vU;)
        if (1 == DU.nodeType) {
          let UU, AU = DU == sU.body,
            nU = 1,
            MU = 1;
          if (AU) UU = wU(hU);
          else {
            if (/^(fixed|sticky)$/.test(getComputedStyle(DU).position) && (vU = !0), DU.scrollHeight <= DU.clientHeight && DU.scrollWidth <= DU.clientWidth) {
              DU = DU.assignedSlot || DU.parentNode;
              continue
            }
            let pU = DU.getBoundingClientRect();
            ({
              scaleX: nU,
              scaleY: MU
            } = OU(DU, pU)), UU = {
              left: pU.left,
              right: pU.left + DU.clientWidth * nU,
              top: pU.top,
              bottom: pU.top + DU.clientHeight * MU
            }
          }
          let KU = 0,
            VU = 0;
          if ("nearest" == cU) pU.top < UU.top + dU ? (VU = pU.top - (UU.top + dU), aU > 0 && pU.bottom > UU.bottom + VU && (VU = pU.bottom - UU.bottom + dU)) : pU.bottom > UU.bottom - dU && (VU = pU.bottom - UU.bottom + dU, aU < 0 && pU.top - VU < UU.top && (VU = pU.top - (UU.top + dU)));
          else {
            let EU = pU.bottom - pU.top,
              XU = UU.bottom - UU.top;
            VU = ("center" == cU && EU <= XU ? pU.top + EU / 2 - XU / 2 : "start" == cU || "center" == cU && aU < 0 ? pU.top - dU : pU.bottom - XU + dU) - UU.top
          }
          if ("nearest" == EU) pU.left < UU.left + XU ? (KU = pU.left - (UU.left + XU), aU > 0 && pU.right > UU.right + KU && (KU = pU.right - UU.right + XU)) : pU.right > UU.right - XU && (KU = pU.right - UU.right + XU, aU < 0 && pU.left < UU.left + KU && (KU = pU.left - (UU.left + XU)));
          else {
            KU = ("center" == EU ? pU.left + (pU.right - pU.left) / 2 - (UU.right - UU.left) / 2 : "start" == EU == HU ? pU.left - XU : pU.right - (UU.right - UU.left) + XU) - UU.left
          }
          if (KU || VU)
            if (AU) hU.scrollBy(KU, VU);
            else {
              let UU = 0,
                aU = 0;
              if (VU) {
                let UU = DU.scrollTop;
                DU.scrollTop += VU / MU, aU = (DU.scrollTop - UU) * MU
              }
              if (KU) {
                let pU = DU.scrollLeft;
                DU.scrollLeft += KU / nU, UU = (DU.scrollLeft - pU) * nU
              }
              pU = {
                left: pU.left - UU,
                top: pU.top - aU,
                right: pU.right - UU,
                bottom: pU.bottom - aU
              }, UU && Math.abs(UU - KU) < 1 && (EU = "nearest"), aU && Math.abs(aU - VU) < 1 && (cU = "nearest")
            } if (AU) break;
          (pU.top < UU.top || pU.bottom > UU.bottom || pU.left < UU.left || pU.right > UU.right) && (pU = {
            left: Math.max(pU.left, UU.left),
            right: Math.min(pU.right, UU.right),
            top: Math.max(pU.top, UU.top),
            bottom: Math.min(pU.bottom, UU.bottom)
          }), DU = DU.assignedSlot || DU.parentNode
        } else {
          if (11 != DU.nodeType) break;
          DU = DU.host
        }
    }

    function pp(UU) {
      let pU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
        aU = UU.ownerDocument,
        EU = null,
        cU = null;
      for (let XU = UU.parentNode; XU && (XU != aU.body && (pU && !EU || !cU));)
        if (1 == XU.nodeType) !cU && XU.scrollHeight > XU.clientHeight && (cU = XU), pU && !EU && XU.scrollWidth > XU.clientWidth && (EU = XU), XU = XU.assignedSlot || XU.parentNode;
        else {
          if (11 != XU.nodeType) break;
          XU = XU.host
        } return {
        x: EU,
        y: cU
      }
    }
    iU.prototype.startSide = iU.prototype.endSide = -1;
    class ap {
      constructor() {
        this.anchorNode = null, this.anchorOffset = 0, this.focusNode = null, this.focusOffset = 0
      }
      eq(UU) {
        return this.anchorNode == UU.anchorNode && this.anchorOffset == UU.anchorOffset && this.focusNode == UU.focusNode && this.focusOffset == UU.focusOffset
      }
      setRange(UU) {
        let {
          anchorNode: pU,
          focusNode: aU
        } = UU;
        this.set(pU, Math.min(UU.anchorOffset, pU ? gU(pU) : 0), aU, Math.min(UU.focusOffset, aU ? gU(aU) : 0))
      }
      set(UU, pU, aU, EU) {
        this.anchorNode = UU, this.anchorOffset = pU, this.focusNode = aU, this.focusOffset = EU
      }
    }
    let Ep, cp = null;

    function Xp(UU) {
      if (UU.setActive) return UU.setActive();
      if (cp) return UU.focus(cp);
      let pU = [];
      for (let aU = UU; aU && (pU.push(aU, aU.scrollTop, aU.scrollLeft), aU != aU.ownerDocument); aU = aU.parentNode);
      if (UU.focus(null == cp ? {
          get preventScroll() {
            return cp = {
              preventScroll: !0
            }, !0
          }
        } : void 0), !cp) {
        cp = !1;
        for (let UU = 0; UU < pU.length;) {
          let aU = pU[UU++],
            EU = pU[UU++],
            cU = pU[UU++];
          aU.scrollTop != EU && (aU.scrollTop = EU), aU.scrollLeft != cU && (aU.scrollLeft = cU)
        }
      }
    }

    function dp(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pU,
        EU = Ep || (Ep = document.createRange());
      return EU.setEnd(UU, aU), EU.setStart(UU, pU), EU
    }

    function Hp(UU, pU, aU, EU) {
      let cU = {
        key: pU,
        code: pU,
        keyCode: aU,
        which: aU,
        cancelable: !0
      };
      EU && ({
        altKey: cU.altKey,
        ctrlKey: cU.ctrlKey,
        shiftKey: cU.shiftKey,
        metaKey: cU.metaKey
      } = EU);
      let XU = new KeyboardEvent("keydown", cU);
      XU.synthetic = !0, UU.dispatchEvent(XU);
      let dU = new KeyboardEvent("keyup", cU);
      return dU.synthetic = !0, UU.dispatchEvent(dU), XU.defaultPrevented || dU.defaultPrevented
    }

    function sp(UU) {
      for (; UU;) {
        if (UU && (9 == UU.nodeType || 11 == UU.nodeType && UU.host)) return UU;
        UU = UU.assignedSlot || UU.parentNode
      }
      return null
    }

    function hp(UU, pU) {
      let aU = pU.focusNode,
        EU = pU.focusOffset;
      if (!aU || pU.anchorNode != aU || pU.anchorOffset != EU) return !1;
      for (EU = Math.min(EU, gU(aU));;)
        if (EU) {
          if (1 != aU.nodeType) return !1;
          let UU = aU.childNodes[EU - 1];
          "false" == UU.contentEditable ? EU-- : (aU = UU, EU = gU(aU))
        } else {
          if (aU == UU) return !0;
          EU = yU(aU), aU = aU.parentNode
        }
    }

    function Dp(UU) {
      return UU instanceof Window ? UU.pageYOffset > Math.max(0, UU.document.documentElement.scrollHeight - UU.innerHeight - 4) : UU.scrollTop > Math.max(1, UU.scrollHeight - UU.clientHeight - 4)
    }

    function vp(UU, pU) {
      for (let aU = UU, EU = pU;;) {
        if (3 == aU.nodeType && EU > 0) return {
          node: aU,
          offset: EU
        };
        if (1 == aU.nodeType && EU > 0) {
          if ("false" == aU.contentEditable) return null;
          aU = aU.childNodes[EU - 1], EU = gU(aU)
        } else {
          if (!aU.parentNode || kU(aU)) return null;
          EU = yU(aU), aU = aU.parentNode
        }
      }
    }

    function Ap(UU, pU) {
      for (let aU = UU, EU = pU;;) {
        if (3 == aU.nodeType && EU < aU.nodeValue.length) return {
          node: aU,
          offset: EU
        };
        if (1 == aU.nodeType && EU < aU.childNodes.length) {
          if ("false" == aU.contentEditable) return null;
          aU = aU.childNodes[EU], EU = 0
        } else {
          if (!aU.parentNode || kU(aU)) return null;
          EU = yU(aU) + 1, aU = aU.parentNode
        }
      }
    }
    lU.safari && lU.safari_version >= 26 && (cp = !1);
    class np {
      constructor(UU, pU) {
        let aU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.node = UU, this.offset = pU, this.precise = aU
      }
      static before(UU, pU) {
        return new np(UU.parentNode, yU(UU), pU)
      }
      static after(UU, pU) {
        return new np(UU.parentNode, yU(UU) + 1, pU)
      }
    }
    var Mp = function(UU) {
      return UU[UU.LTR = 0] = "LTR", UU[UU.RTL = 1] = "RTL", UU
    }(Mp || (Mp = {}));
    const Kp = Mp.LTR,
      Vp = Mp.RTL;

    function bp(UU) {
      let pU = [];
      for (let aU = 0; aU < UU.length; aU++) pU.push(1 << +UU[aU]);
      return pU
    }
    const Cp = bp("88888888888888888888888888888888888666888888787833333333337888888000000000000000000000000008888880000000000000000000000000088888888888888888888888888888888888887866668888088888663380888308888800000000000000000000000800000000000000000000000000000008"),
      rp = bp("4444448826627288999999999992222222222222222222222222222222222222222222222229999999999999999999994444444444644222822222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222999999949999999229989999223333333333"),
      Tp = Object.create(null),
      fp = [];
    for (let YH of ["()", "[]", "{}"]) {
      let UU = YH.charCodeAt(0),
        pU = YH.charCodeAt(1);
      Tp[UU] = pU, Tp[pU] = -UU
    }

    function Wp(UU) {
      return UU <= 247 ? Cp[UU] : 1424 <= UU && UU <= 1524 ? 2 : 1536 <= UU && UU <= 1785 ? rp[UU - 1536] : 1774 <= UU && UU <= 2220 ? 4 : 8192 <= UU && UU <= 8204 ? 256 : 64336 <= UU && UU <= 65023 ? 4 : 1
    }
    const qp = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac\ufb50-\ufdff]/;
    class lp {
      get dir() {
        return this.level % 2 ? Vp : Kp
      }
      constructor(UU, pU, aU) {
        this.from = UU, this.to = pU, this.level = aU
      }
      side(UU, pU) {
        return this.dir == pU == UU ? this.to : this.from
      }
      forward(UU, pU) {
        return UU == (this.dir == pU)
      }
      static find(UU, pU, aU, EU) {
        let cU = -1;
        for (let XU = 0; XU < UU.length; XU++) {
          let dU = UU[XU];
          if (dU.from <= pU && dU.to >= pU) {
            if (dU.level == aU) return XU;
            (cU < 0 || (0 != EU ? EU < 0 ? dU.from < pU : dU.to > pU : UU[cU].level > dU.level)) && (cU = XU)
          }
        }
        if (cU < 0) throw new RangeError("Index out of range");
        return cU
      }
    }

    function Rp(UU, pU) {
      if (UU.length != pU.length) return !1;
      for (let aU = 0; aU < UU.length; aU++) {
        let EU = UU[aU],
          cU = pU[aU];
        if (EU.from != cU.from || EU.to != cU.to || EU.direction != cU.direction || !Rp(EU.inner, cU.inner)) return !1
      }
      return !0
    }
    const Fp = [];

    function Pp(UU, pU, aU, EU, cU) {
      for (let XU = 0; XU <= EU.length; XU++) {
        let dU = XU ? EU[XU - 1].to : pU,
          HU = XU < EU.length ? EU[XU].from : aU,
          sU = XU ? 256 : cU;
        for (let pU = dU, aU = sU, EU = sU; pU < HU; pU++) {
          let cU = Wp(UU.charCodeAt(pU));
          512 == cU ? cU = aU : 8 == cU && 4 == EU && (cU = 16), Fp[pU] = 4 == cU ? 2 : cU, 7 & cU && (EU = cU), aU = cU
        }
        for (let UU = dU, pU = sU, EU = sU; UU < HU; UU++) {
          let cU = Fp[UU];
          if (128 == cU) UU < HU - 1 && pU == Fp[UU + 1] && 24 & pU ? cU = Fp[UU] = pU : Fp[UU] = 256;
          else if (64 == cU) {
            let cU = UU + 1;
            for (; cU < HU && 64 == Fp[cU];) cU++;
            let XU = UU && 8 == pU || cU < aU && 8 == Fp[cU] ? 1 == EU ? 1 : 8 : 256;
            for (let pU = UU; pU < cU; pU++) Fp[pU] = XU;
            UU = cU - 1
          } else 8 == cU && 1 == EU && (Fp[UU] = 1);
          pU = cU, 7 & cU && (EU = cU)
        }
      }
    }

    function Ip(UU, pU, aU, EU, cU) {
      let XU = 1 == cU ? 2 : 1;
      for (let dU = 0, HU = 0, sU = 0; dU <= EU.length; dU++) {
        let hU = dU ? EU[dU - 1].to : pU,
          DU = dU < EU.length ? EU[dU].from : aU;
        for (let pU, aU, EU, dU = hU; dU < DU; dU++)
          if (aU = Tp[pU = UU.charCodeAt(dU)])
            if (aU < 0) {
              for (let UU = HU - 3; UU >= 0; UU -= 3)
                if (fp[UU + 1] == -aU) {
                  let pU = fp[UU + 2],
                    aU = 2 & pU ? cU : 4 & pU ? 1 & pU ? XU : cU : 0;
                  aU && (Fp[dU] = Fp[fp[UU]] = aU), HU = UU;
                  break
                }
            } else {
              if (189 == fp.length) break;
              fp[HU++] = dU, fp[HU++] = pU, fp[HU++] = sU
            }
        else if (2 == (EU = Fp[dU]) || 1 == EU) {
          let UU = EU == cU;
          sU = UU ? 0 : 1;
          for (let pU = HU - 3; pU >= 0; pU -= 3) {
            let aU = fp[pU + 2];
            if (2 & aU) break;
            if (UU) fp[pU + 2] |= 2;
            else {
              if (4 & aU) break;
              fp[pU + 2] |= 4
            }
          }
        }
      }
    }

    function Zp(UU, pU, aU, EU) {
      for (let cU = 0, XU = EU; cU <= aU.length; cU++) {
        let dU = cU ? aU[cU - 1].to : UU,
          HU = cU < aU.length ? aU[cU].from : pU;
        for (let sU = dU; sU < HU;) {
          let dU = Fp[sU];
          if (256 == dU) {
            let dU = sU + 1;
            for (;;)
              if (dU == HU) {
                if (cU == aU.length) break;
                dU = aU[cU++].to, HU = cU < aU.length ? aU[cU].from : pU
              } else {
                if (256 != Fp[dU]) break;
                dU++
              } let hU = 1 == XU,
              DU = hU == (1 == (dU < pU ? Fp[dU] : EU)) ? hU ? 1 : 2 : EU;
            for (let pU = dU, EU = cU, XU = EU ? aU[EU - 1].to : UU; pU > sU;) pU == XU && (pU = aU[--EU].from, XU = EU ? aU[EU - 1].to : UU), Fp[--pU] = DU;
            sU = dU
          } else XU = dU, sU++
        }
      }
    }

    function xp(UU, pU, aU, EU, cU, XU, dU) {
      let HU = EU % 2 ? 2 : 1;
      if (EU % 2 == cU % 2)
        for (let sU = pU, hU = 0; sU < aU;) {
          let pU = !0,
            DU = !1;
          if (hU == XU.length || sU < XU[hU].from) {
            let UU = Fp[sU];
            UU != HU && (pU = !1, DU = 16 == UU)
          }
          let vU = pU || 1 != HU ? null : [],
            AU = pU ? EU : EU + 1,
            nU = sU;
          UU: for (;;)
            if (hU < XU.length && nU == XU[hU].from) {
              if (DU) break UU;
              let MU = XU[hU];
              if (!pU)
                for (let UU = MU.to, pU = hU + 1;;) {
                  if (UU == aU) break UU;
                  if (!(pU < XU.length && XU[pU].from == UU)) {
                    if (Fp[UU] == HU) break UU;
                    break
                  }
                  UU = XU[pU++].to
                }
              if (hU++, vU) vU.push(MU);
              else {
                MU.from > sU && dU.push(new lp(sU, MU.from, AU)), zp(UU, MU.direction == Kp != !(AU % 2) ? EU + 1 : EU, cU, MU.inner, MU.from, MU.to, dU), sU = MU.to
              }
              nU = MU.to
            } else {
              if (nU == aU || (pU ? Fp[nU] != HU : Fp[nU] == HU)) break;
              nU++
            } vU ? xp(UU, sU, nU, EU + 1, cU, vU, dU) : sU < nU && dU.push(new lp(sU, nU, AU)), sU = nU
        } else
          for (let sU = aU, hU = XU.length; sU > pU;) {
            let aU = !0,
              DU = !1;
            if (!hU || sU > XU[hU - 1].to) {
              let UU = Fp[sU - 1];
              UU != HU && (aU = !1, DU = 16 == UU)
            }
            let vU = aU || 1 != HU ? null : [],
              AU = aU ? EU : EU + 1,
              nU = sU;
            UU: for (;;)
              if (hU && nU == XU[hU - 1].to) {
                if (DU) break UU;
                let MU = XU[--hU];
                if (!aU)
                  for (let UU = MU.from, aU = hU;;) {
                    if (UU == pU) break UU;
                    if (!aU || XU[aU - 1].to != UU) {
                      if (Fp[UU - 1] == HU) break UU;
                      break
                    }
                    UU = XU[--aU].from
                  }
                if (vU) vU.push(MU);
                else {
                  MU.to < sU && dU.push(new lp(MU.to, sU, AU)), zp(UU, MU.direction == Kp != !(AU % 2) ? EU + 1 : EU, cU, MU.inner, MU.from, MU.to, dU), sU = MU.from
                }
                nU = MU.from
              } else {
                if (nU == pU || (aU ? Fp[nU - 1] != HU : Fp[nU - 1] == HU)) break;
                nU--
              } vU ? xp(UU, nU, sU, EU + 1, cU, vU, dU) : nU < sU && dU.push(new lp(nU, sU, AU)), sU = nU
          }
    }

    function zp(UU, pU, aU, EU, cU, XU, dU) {
      let HU = pU % 2 ? 2 : 1;
      Pp(UU, cU, XU, EU, HU), Ip(UU, cU, XU, EU, HU), Zp(cU, XU, EU, HU), xp(UU, cU, XU, pU, aU, EU, dU)
    }

    function Bp(UU, pU, aU) {
      if (!UU) return [new lp(0, 0, pU == Vp ? 1 : 0)];
      if (pU == Kp && !aU.length && !qp.test(UU)) return Yp(UU.length);
      if (aU.length)
        for (; UU.length > Fp.length;) Fp[Fp.length] = 256;
      let EU = [],
        cU = pU == Kp ? 0 : 1;
      return zp(UU, cU, cU, aU, 0, UU.length, EU), EU
    }

    function Yp(UU) {
      return [new lp(0, UU, 0)]
    }
    let Np = "";

    function Lp(UU, pU, aU, cU, XU) {
      var dU;
      let HU = cU.head - UU.from,
        sU = lp.find(pU, HU, null !== (dU = cU.bidiLevel) && void 0 !== dU ? dU : -1, cU.assoc),
        hU = pU[sU],
        DU = hU.side(XU, aU);
      if (HU == DU) {
        let UU = sU += XU ? 1 : -1;
        if (UU < 0 || UU >= pU.length) return null;
        hU = pU[sU = UU], HU = hU.side(!XU, aU), DU = hU.side(XU, aU)
      }
      let vU = (0, EU.ib)(UU.text, HU, hU.forward(XU, aU));
      (vU < hU.from || vU > hU.to) && (vU = DU), Np = UU.text.slice(Math.min(HU, vU), Math.max(HU, vU));
      let AU = sU == (XU ? pU.length - 1 : 0) ? null : pU[sU + (XU ? 1 : -1)];
      return AU && vU == DU && AU.level + (XU ? 0 : 1) < hU.level ? EU.n.cursor(AU.side(!XU, aU) + UU.from, AU.forward(XU, aU) ? 1 : -1, AU.level) : EU.n.cursor(vU + UU.from, hU.forward(XU, aU) ? -1 : 1, hU.level)
    }

    function Gp(UU, pU, aU) {
      for (let EU = pU; EU < aU; EU++) {
        let pU = Wp(UU.charCodeAt(EU));
        if (1 == pU) return Kp;
        if (2 == pU || 4 == pU) return Vp
      }
      return Kp
    }
    const Sp = EU.s.define(),
      ip = EU.s.define(),
      jp = EU.s.define(),
      ep = EU.s.define(),
      Qp = EU.s.define(),
      tp = EU.s.define(),
      Jp = EU.s.define(),
      yp = EU.s.define(),
      kp = EU.s.define(),
      op = EU.s.define({
        combine: UU => UU.some((UU => UU))
      }),
      gp = EU.s.define({
        combine: UU => UU.some((UU => UU))
      }),
      mp = EU.s.define();
    class wp {
      constructor(UU, pU, aU, EU, cU) {
        let XU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.range = UU, this.y = pU, this.x = aU, this.yMargin = EU, this.xMargin = cU, this.isSnapshot = XU
      }
      map(UU) {
        return UU.empty ? this : new wp(this.range.map(UU), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
      clip(UU) {
        return this.range.to <= UU.doc.length ? this : new wp(EU.n.cursor(UU.doc.length), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
    }
    const Op = EU.L.define({
        map: (UU, pU) => UU.map(pU)
      }),
      Ua = EU.L.define();

    function pa(UU, pU, aU) {
      let EU = UU.facet(ep);
      EU.length ? EU[0](pU) : window.onerror && window.onerror(String(pU), aU, void 0, void 0, pU) || (aU ? console.error(aU + ":", pU) : console.error(pU))
    }
    const aa = EU.s.define({
      combine: UU => !UU.length || UU[0]
    });
    let Ea = 0;
    const ca = EU.s.define({
      combine: UU => UU.filter(((pU, aU) => {
        for (let EU = 0; EU < aU; EU++)
          if (UU[EU].plugin == pU.plugin) return !1;
        return !0
      }))
    });
    class Xa {
      constructor(UU, pU, aU, EU, cU) {
        this.id = UU, this.create = pU, this.domEventHandlers = aU, this.domEventObservers = EU, this.baseExtensions = cU(this), this.extension = this.baseExtensions.concat(ca.of({
          plugin: this,
          arg: void 0
        }))
      }
      of(UU) {
        return this.baseExtensions.concat(ca.of({
          plugin: this,
          arg: UU
        }))
      }
      static define(UU, pU) {
        const {
          eventHandlers: aU,
          eventObservers: EU,
          provide: cU,
          Gc: XU
        } = pU || {};
        return new Xa(Ea++, UU, aU, EU, (UU => {
          let pU = [];
          return XU && pU.push(ha.of((pU => {
            let aU = pU.plugin(UU);
            return aU ? XU(aU) : uU.none
          }))), cU && pU.push(cU(UU)), pU
        }))
      }
      static fromClass(UU, pU) {
        return Xa.define(((pU, aU) => new UU(pU, aU)), pU)
      }
    }
    class da {
      constructor(UU) {
        this.spec = UU, this.mustUpdate = null, this.value = null
      }
      get plugin() {
        return this.spec && this.spec.plugin
      }
      update(UU) {
        if (this.value) {
          if (this.mustUpdate) {
            let UU = this.mustUpdate;
            if (this.mustUpdate = null, this.value.update) try {
              this.value.update(UU)
            } catch (pU) {
              if (pa(UU.state, pU, "CodeMirror plugin crashed"), this.value.destroy) try {
                this.value.destroy()
              } catch (aU) {}
              this.deactivate()
            }
          }
        } else if (this.spec) try {
          this.value = this.spec.plugin.create(UU, this.spec.arg)
        } catch (pU) {
          pa(UU.state, pU, "CodeMirror plugin crashed"), this.deactivate()
        }
        return this
      }
      destroy(UU) {
        var pU;
        if (null === (pU = this.value) || void 0 === pU ? void 0 : pU.destroy) try {
          this.value.destroy()
        } catch (aU) {
          pa(UU.state, aU, "CodeMirror plugin crashed")
        }
      }
      deactivate() {
        this.spec = this.value = null
      }
    }
    const Ha = EU.s.define(),
      sa = EU.s.define(),
      ha = EU.s.define(),
      Da = EU.s.define(),
      va = EU.s.define(),
      Aa = EU.s.define(),
      na = EU.s.define();

    function Ma(UU, pU) {
      let aU = UU.state.facet(na);
      if (!aU.length) return aU;
      let cU = aU.map((pU => pU instanceof Function ? pU(UU) : pU)),
        XU = [];
      return EU.F.spans(cU, pU.from, pU.to, {
        point() {},
        span(UU, aU, EU, cU) {
          let dU = UU - pU.from,
            HU = aU - pU.from,
            sU = XU;
          for (let XU = EU.length - 1; XU >= 0; XU--, cU--) {
            let UU, aU = EU[XU].spec.bidiIsolate;
            if (null == aU && (aU = Gp(pU.text, dU, HU)), cU > 0 && sU.length && (UU = sU[sU.length - 1]).to == dU && UU.direction == aU) UU.to = HU, sU = UU.inner;
            else {
              let UU = {
                from: dU,
                to: HU,
                direction: aU,
                inner: []
              };
              sU.push(UU), sU = UU.inner
            }
          }
        }
      }), XU
    }
    const Ka = EU.s.define();

    function Va(UU) {
      let pU = 0,
        aU = 0,
        EU = 0,
        cU = 0;
      for (let XU of UU.state.facet(Ka)) {
        let dU = XU(UU);
        dU && (null != dU.left && (pU = Math.max(pU, dU.left)), null != dU.right && (aU = Math.max(aU, dU.right)), null != dU.top && (EU = Math.max(EU, dU.top)), null != dU.bottom && (cU = Math.max(cU, dU.bottom)))
      }
      return {
        left: pU,
        right: aU,
        top: EU,
        bottom: cU
      }
    }
    const ba = EU.s.define();
    class Ca {
      constructor(UU, pU, aU, EU) {
        this.fromA = UU, this.toA = pU, this.fromB = aU, this.toB = EU
      }
      join(UU) {
        return new Ca(Math.min(this.fromA, UU.fromA), Math.max(this.toA, UU.toA), Math.min(this.fromB, UU.fromB), Math.max(this.toB, UU.toB))
      }
      addToSet(UU) {
        let pU = UU.length,
          aU = this;
        for (; pU > 0; pU--) {
          let EU = UU[pU - 1];
          if (!(EU.fromA > aU.toA)) {
            if (EU.toA < aU.fromA) break;
            aU = aU.join(EU), UU.splice(pU - 1, 1)
          }
        }
        return UU.splice(pU, 0, aU), UU
      }
      static extendWithRanges(UU, pU) {
        if (0 == pU.length) return UU;
        let aU = [];
        for (let EU = 0, cU = 0, XU = 0;;) {
          let dU = EU < UU.length ? UU[EU].fromB : 1e9,
            HU = cU < pU.length ? pU[cU] : 1e9,
            sU = Math.min(dU, HU);
          if (1e9 == sU) break;
          let hU = sU + XU,
            DU = sU,
            vU = hU;
          for (;;)
            if (cU < pU.length && pU[cU] <= DU) {
              let aU = pU[cU + 1];
              cU += 2, DU = Math.max(DU, aU);
              for (let pU = EU; pU < UU.length && UU[pU].fromB <= DU; pU++) XU = UU[pU].toA - UU[pU].toB;
              vU = Math.max(vU, aU + XU)
            } else {
              if (!(EU < UU.length && UU[EU].fromB <= DU)) break;
              {
                let pU = UU[EU++];
                DU = Math.max(DU, pU.toB), vU = Math.max(vU, pU.toA), XU = pU.toA - pU.toB
              }
            } aU.push(new Ca(hU, vU, sU, DU))
        }
        return aU
      }
    }
    class ra {
      constructor(UU, pU, aU) {
        this.view = UU, this.state = pU, this.transactions = aU, this.flags = 0, this.startState = UU.state, this.changes = EU.ChangeSet.empty(this.startState.doc.length);
        for (let EU of aU) this.changes = this.changes.compose(EU.changes);
        let cU = [];
        this.changes.iterChangedRanges(((UU, pU, aU, EU) => cU.push(new Ca(UU, pU, aU, EU)))), this.changedRanges = cU
      }
      static create(UU, pU, aU) {
        return new ra(UU, pU, aU)
      }
      get viewportChanged() {
        return (4 & this.flags) > 0
      }
      get viewportMoved() {
        return (8 & this.flags) > 0
      }
      get heightChanged() {
        return (2 & this.flags) > 0
      }
      get geometryChanged() {
        return this.docChanged || (18 & this.flags) > 0
      }
      get focusChanged() {
        return (1 & this.flags) > 0
      }
      get docChanged() {
        return !this.changes.empty
      }
      get selectionSet() {
        return this.transactions.some((UU => UU.selection))
      }
      get empty() {
        return 0 == this.flags && 0 == this.transactions.length
      }
    }
    const Ta = [];
    class fa {
      constructor(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.dom = UU, this.length = pU, this.flags = aU, this.parent = null, UU.cmTile = this
      }
      get breakAfter() {
        return 1 & this.flags
      }
      get children() {
        return Ta
      }
      isWidget() {
        return !1
      }
      get isHidden() {
        return !1
      }
      isComposite() {
        return !1
      }
      isLine() {
        return !1
      }
      isText() {
        return !1
      }
      isBlock() {
        return !1
      }
      get domAttrs() {
        return null
      }
      sync(UU) {
        if (this.flags |= 2, 4 & this.flags) {
          this.flags &= -5;
          let UU = this.domAttrs;
          UU && IU(this.dom, UU)
        }
      }
      toString() {
        return this.constructor.name + (this.children.length ? `(${this.children})` : "") + (this.breakAfter ? "#" : "")
      }
      destroy() {
        this.parent = null
      }
      setDOM(UU) {
        this.dom = UU, UU.cmTile = this
      }
      get posAtStart() {
        return this.parent ? this.parent.posBefore(this) : 0
      }
      get posAtEnd() {
        return this.posAtStart + this.length
      }
      posBefore(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.posAtStart;
        for (let aU of this.children) {
          if (aU == UU) return pU;
          pU += aU.length + aU.breakAfter
        }
        throw new RangeError("Invalid child in posBefore")
      }
      posAfter(UU) {
        return this.posBefore(UU) + UU.length
      }
      covers(UU) {
        return !0
      }
      coordsIn(UU, pU) {
        return null
      }
      domPosFor(UU, pU) {
        let aU = yU(this.dom),
          EU = this.length ? UU > 0 : pU > 0;
        return new np(this.parent.dom, aU + (EU ? 1 : 0), 0 == UU || UU == this.length)
      }
      markDirty(UU) {
        this.flags &= -3, UU && (this.flags |= 4), this.parent && 2 & this.parent.flags && this.parent.markDirty(!1)
      }
      get overrideDOMText() {
        return null
      }
      get root() {
        for (let UU = this; UU; UU = UU.parent)
          if (UU instanceof la) return UU;
        return null
      }
      static get(UU) {
        return UU.cmTile
      }
    }
    class Wa extends fa {
      constructor(UU) {
        super(UU, 0), this._children = []
      }
      isComposite() {
        return !0
      }
      get children() {
        return this._children
      }
      get lastChild() {
        return this.children.length ? this.children[this.children.length - 1] : null
      }
      append(UU) {
        this.children.push(UU), UU.parent = this
      }
      sync(UU) {
        if (2 & this.flags) return;
        super.sync(UU);
        let pU, aU = this.dom,
          EU = null,
          cU = (null === UU || void 0 === UU ? void 0 : UU.node) == aU ? UU : null,
          XU = 0;
        for (let dU of this.children) {
          if (dU.sync(UU), XU += dU.length + dU.breakAfter, pU = EU ? EU.nextSibling : aU.firstChild, cU && pU != dU.dom && (cU.written = !0), dU.dom.parentNode == aU)
            for (; pU && pU != dU.dom;) pU = qa(pU);
          else aU.insertBefore(dU.dom, pU);
          EU = dU.dom
        }
        for (pU = EU ? EU.nextSibling : aU.firstChild, cU && pU && (cU.written = !0); pU;) pU = qa(pU);
        this.length = XU
      }
    }

    function qa(UU) {
      let pU = UU.nextSibling;
      return UU.parentNode.removeChild(UU), pU
    }
    class la extends Wa {
      constructor(UU, pU) {
        super(pU), this.view = UU
      }
      owns(UU) {
        for (; UU; UU = UU.parent)
          if (UU == this) return !0;
        return !1
      }
      isBlock() {
        return !0
      }
      nearest(UU) {
        for (;;) {
          if (!UU) return null;
          let pU = fa.get(UU);
          if (pU && this.owns(pU)) return pU;
          UU = UU.parentNode
        }
      }
      blockTiles(UU) {
        for (let pU = [], aU = this, EU = 0, cU = 0;;)
          if (EU == aU.children.length) {
            if (!pU.length) return;
            aU = aU.parent, aU.breakAfter && cU++, EU = pU.pop()
          } else {
            let XU = aU.children[EU++];
            if (XU instanceof Ra) pU.push(EU), aU = XU, EU = 0;
            else {
              let pU = cU + XU.length,
                aU = UU(XU, cU);
              if (void 0 !== aU) return aU;
              cU = pU + XU.breakAfter
            }
          }
      }
      resolveBlock(UU, pU) {
        let aU, EU, cU = -1,
          XU = -1;
        if (this.blockTiles(((dU, HU) => {
            let sU = HU + dU.length;
            if (UU >= HU && UU <= sU) {
              if (dU.isWidget() && pU >= -1 && pU <= 1) {
                if (32 & dU.flags) return !0;
                16 & dU.flags && (aU = void 0)
              }(HU < UU || UU == sU && (pU < -1 ? dU.length : dU.covers(1))) && (!aU || !dU.isWidget() && aU.isWidget()) && (aU = dU, cU = UU - HU), (sU > UU || UU == HU && (pU > 1 ? dU.length : dU.covers(-1))) && (!EU || !dU.isWidget() && EU.isWidget()) && (EU = dU, XU = UU - HU)
            }
          })), !aU && !EU) throw new Error("No tile at position " + UU);
        return aU && pU < 0 || !EU ? {
          tile: aU,
          offset: cU
        } : {
          tile: EU,
          offset: XU
        }
      }
    }
    class Ra extends Wa {
      constructor(UU, pU) {
        super(UU), this.wrapper = pU
      }
      isBlock() {
        return !0
      }
      covers(UU) {
        return !!this.children.length && (UU < 0 ? this.children[0].covers(-1) : this.lastChild.covers(1))
      }
      get domAttrs() {
        return this.wrapper.attributes
      }
      static of (UU, pU) {
        let aU = new Ra(pU || document.createElement(UU.tagName), UU);
        return pU || (aU.flags |= 4), aU
      }
    }
    class Fa extends Wa {
      constructor(UU, pU) {
        super(UU), this.attrs = pU
      }
      isLine() {
        return !0
      }
      static start(UU, pU, aU) {
        let EU = new Fa(pU || document.createElement("div"), UU);
        return pU && aU || (EU.flags |= 4), EU
      }
      get domAttrs() {
        return this.attrs
      }
      resolveInline(UU, pU, aU) {
        let EU = null,
          cU = -1,
          XU = null,
          dU = -1;
        ! function UU(HU, sU) {
          for (let hU = 0, DU = 0; hU < HU.children.length && DU <= sU; hU++) {
            let vU = HU.children[hU],
              AU = DU + vU.length;
            AU >= sU && (vU.isComposite() ? UU(vU, sU - DU) : (!XU || XU.isHidden && (pU > 0 || aU && Ia(XU, vU))) && (AU > sU || 32 & vU.flags) ? (XU = vU, dU = sU - DU) : (DU < sU || 16 & vU.flags && !vU.isHidden) && (EU = vU, cU = sU - DU)), DU = AU
          }
        }(this, UU);
        let HU = (pU < 0 ? EU : XU) || EU || XU;
        return HU ? {
          tile: HU,
          offset: HU == EU ? cU : dU
        } : null
      }
      coordsIn(UU, pU) {
        let aU = this.resolveInline(UU, pU, !0);
        return aU ? aU.tile.coordsIn(Math.max(0, aU.offset), pU) : Pa(this)
      }
      domIn(UU, pU) {
        let aU = this.resolveInline(UU, pU);
        if (aU) {
          let {
            tile: UU,
            offset: EU
          } = aU;
          if (this.dom.contains(UU.dom)) return UU.isText() ? new np(UU.dom, Math.min(UU.dom.nodeValue.length, EU)) : UU.domPosFor(EU, 16 & UU.flags ? 1 : 32 & UU.flags ? -1 : pU);
          let cU = aU.tile.parent,
            XU = !1;
          for (let pU of cU.children) {
            if (XU) return new np(pU.dom, 0);
            pU == aU.tile && (XU = !0)
          }
        }
        return new np(this.dom, 0)
      }
    }

    function Pa(UU) {
      let pU = UU.dom.lastChild;
      if (!pU) return UU.dom.getBoundingClientRect();
      let aU = tU(pU);
      return aU[aU.length - 1] || null
    }

    function Ia(UU, pU) {
      let aU = UU.coordsIn(0, 1),
        EU = pU.coordsIn(0, 1);
      return aU && EU && EU.top < aU.bottom
    }
    class Za extends Wa {
      constructor(UU, pU) {
        super(UU), this.mark = pU
      }
      get domAttrs() {
        return this.mark.attrs
      }
      static of (UU, pU) {
        let aU = new Za(pU || document.createElement(UU.tagName), UU);
        return pU || (aU.flags |= 4), aU
      }
    }
    class xa extends fa {
      constructor(UU, pU) {
        super(UU, pU.length), this.text = pU
      }
      sync(UU) {
        2 & this.flags || (super.sync(UU), this.dom.nodeValue != this.text && (UU && UU.node == this.dom && (UU.written = !0), this.dom.nodeValue = this.text))
      }
      isText() {
        return !0
      }
      toString() {
        return JSON.stringify(this.text)
      }
      coordsIn(UU, pU) {
        let aU = this.dom.nodeValue.length;
        UU > aU && (UU = aU);
        let EU = UU,
          cU = UU,
          XU = 0;
        0 == UU && pU < 0 || UU == aU && pU >= 0 ? lU.chrome || lU.gecko || (UU ? (EU--, XU = 1) : cU < aU && (cU++, XU = -1)) : pU < 0 ? EU-- : cU < aU && cU++;
        let dU = dp(this.dom, EU, cU).getClientRects();
        if (!dU.length) return null;
        let HU = dU[(XU ? XU < 0 : pU >= 0) ? 0 : dU.length - 1];
        return lU.safari && !XU && 0 == HU.width && (HU = Array.prototype.find.call(dU, (UU => UU.width)) || HU), XU ? mU(HU, XU < 0) : HU || null
      }
      static of (UU, pU) {
        let aU = new xa(pU || document.createTextNode(UU), UU);
        return pU || (aU.flags |= 2), aU
      }
    }
    class za extends fa {
      constructor(UU, pU, aU, EU) {
        super(UU, pU, EU), this.widget = aU
      }
      isWidget() {
        return !0
      }
      get isHidden() {
        return this.widget.isHidden
      }
      covers(UU) {
        return !(48 & this.flags) && (this.flags & (UU < 0 ? 64 : 128)) > 0
      }
      coordsIn(UU, pU) {
        return this.coordsInWidget(UU, pU, !1)
      }
      coordsInWidget(UU, pU, aU) {
        let EU = this.widget.coordsAt(this.dom, UU, pU);
        if (EU) return EU;
        if (aU) return mU(this.dom.getBoundingClientRect(), this.length ? 0 == UU : pU <= 0);
        {
          let pU = this.dom.getClientRects(),
            aU = null;
          if (!pU.length) return null;
          let EU = !!(16 & this.flags) || !(32 & this.flags) && UU > 0;
          for (let cU = EU ? pU.length - 1 : 0; aU = pU[cU], !(UU > 0 ? 0 == cU : cU == pU.length - 1 || aU.top < aU.bottom); cU += EU ? -1 : 1);
          return mU(aU, !EU)
        }
      }
      get overrideDOMText() {
        if (!this.length) return EU.T.empty;
        let {
          root: UU
        } = this;
        if (!UU) return EU.T.empty;
        let pU = this.posAtStart;
        return UU.view.state.doc.slice(pU, pU + this.length)
      }
      destroy() {
        super.destroy(), this.widget.destroy(this.dom)
      }
      static of (UU, pU, aU, EU, cU) {
        return cU || (cU = UU.toDOM(pU), UU.editable || (cU.contentEditable = "false")), new za(cU, aU, UU, EU)
      }
    }
    class Ba extends fa {
      constructor(UU) {
        let pU = document.createElement("img");
        pU.className = "cm-widgetBuffer", pU.setAttribute("aria-hidden", "true"), super(pU, 0, UU)
      }
      get isHidden() {
        return !0
      }
      get overrideDOMText() {
        return EU.T.empty
      }
      coordsIn(UU) {
        return this.dom.getBoundingClientRect()
      }
    }
    class ua {
      constructor(UU) {
        this.index = 0, this.beforeBreak = !1, this.parents = [], this.tile = UU
      }
      advance(UU, pU, aU) {
        let {
          tile: EU,
          index: cU,
          beforeBreak: XU,
          parents: dU
        } = this;
        for (; UU || pU > 0;)
          if (EU.isComposite())
            if (XU) {
              if (!UU) break;
              aU && aU.break(), UU--, XU = !1
            } else if (cU == EU.children.length) {
          if (!UU && !dU.length) break;
          aU && aU.leave(EU), XU = !!EU.breakAfter, ({
            tile: EU,
            index: cU
          } = dU.pop()), cU++
        } else {
          let HU = EU.children[cU],
            sU = HU.breakAfter;
          !(pU > 0 ? HU.length <= UU : HU.length < UU) || aU && !1 === aU.skip(HU, 0, HU.length) && HU.isComposite ? (dU.push({
            tile: EU,
            index: cU
          }), EU = HU, cU = 0, aU && HU.isComposite() && aU.enter(HU)) : (XU = !!sU, cU++, UU -= HU.length)
        } else if (cU == EU.length) XU = !!EU.breakAfter, ({
          tile: EU,
          index: cU
        } = dU.pop()), cU++;
        else {
          if (!UU) break;
          {
            let pU = Math.min(UU, EU.length - cU);
            aU && aU.skip(EU, cU, cU + pU), UU -= pU, cU += pU
          }
        }
        return this.tile = EU, this.index = cU, this.beforeBreak = XU, this
      }
      get root() {
        return this.parents.length ? this.parents[0].tile : this.tile
      }
    }
    class Ya {
      constructor(UU, pU, aU, EU) {
        this.from = UU, this.to = pU, this.wrapper = aU, this.rank = EU
      }
    }
    class Na {
      constructor(UU, pU, aU) {
        this.cache = UU, this.root = pU, this.blockWrappers = aU, this.curLine = null, this.lastBlock = null, this.afterWidget = null, this.pos = 0, this.wrappers = [], this.wrapperPos = 0
      }
      addText(UU, pU, aU, EU) {
        var cU;
        this.flushBuffer();
        let XU = this.ensureMarks(pU, aU),
          dU = XU.lastChild;
        if (dU && dU.isText() && !(8 & dU.flags) && dU.length + UU.length < 512) {
          this.cache.reused.set(dU, 2), (XU.children[XU.children.length - 1] = new xa(dU.dom, dU.text + UU)).parent = XU
        } else XU.append(EU || xa.of(UU, null === (cU = this.cache.find(xa)) || void 0 === cU ? void 0 : cU.dom));
        this.pos += UU.length, this.afterWidget = null
      }
      addComposition(UU, pU) {
        let aU = this.curLine;
        aU.dom != pU.line.dom && (aU.setDOM(this.cache.reused.has(pU.line) ? ya(pU.line.dom) : pU.line.dom), this.cache.reused.set(pU.line, 2));
        let EU = aU;
        for (let dU = pU.marks.length - 1; dU >= 0; dU--) {
          let UU = pU.marks[dU],
            aU = EU.lastChild;
          if (aU instanceof Za && aU.mark.eq(UU.mark)) aU.dom != UU.dom && aU.setDOM(ya(UU.dom)), EU = aU;
          else {
            if (this.cache.reused.get(UU)) {
              let pU = fa.get(UU.dom);
              pU && pU.setDOM(ya(UU.dom))
            }
            let pU = Za.of(UU.mark, UU.dom);
            EU.append(pU), EU = pU
          }
          this.cache.reused.set(UU, 2)
        }
        let cU = fa.get(UU.text);
        cU && this.cache.reused.set(cU, 2);
        let XU = new xa(UU.text, UU.text.nodeValue);
        XU.flags |= 8, EU.append(XU)
      }
      addInlineWidget(UU, pU, aU) {
        let EU = this.afterWidget && 48 & UU.flags && (48 & this.afterWidget.flags) == (48 & UU.flags);
        EU || this.flushBuffer();
        let cU = this.ensureMarks(pU, aU);
        EU || 16 & UU.flags || cU.append(this.getBuffer(1)), cU.append(UU), this.pos += UU.length, this.afterWidget = UU
      }
      addMark(UU, pU, aU) {
        this.flushBuffer(), this.ensureMarks(pU, aU).append(UU), this.pos += UU.length, this.afterWidget = null
      }
      addBlockWidget(UU) {
        this.getBlockPos().append(UU), this.pos += UU.length, this.lastBlock = UU, this.endLine()
      }
      continueWidget(UU) {
        (this.afterWidget || this.lastBlock).length += UU, this.pos += UU
      }
      addLineStart(UU, pU) {
        var aU;
        UU || (UU = Qa);
        let EU = Fa.start(UU, pU || (null === (aU = this.cache.find(Fa)) || void 0 === aU ? void 0 : aU.dom), !!pU);
        this.getBlockPos().append(this.lastBlock = this.curLine = EU)
      }
      addLine(UU) {
        this.getBlockPos().append(UU), this.pos += UU.length, this.lastBlock = UU, this.endLine()
      }
      addBreak() {
        this.lastBlock.flags |= 1, this.endLine(), this.pos++
      }
      addLineStartIfNotCovered(UU) {
        this.blockPosCovered() || this.addLineStart(UU)
      }
      ensureLine(UU) {
        this.curLine || this.addLineStart(UU)
      }
      ensureMarks(UU, pU) {
        var aU;
        let EU = this.curLine;
        for (let cU = UU.length - 1; cU >= 0; cU--) {
          let XU, dU = UU[cU];
          if (pU > 0 && (XU = EU.lastChild) && XU instanceof Za && XU.mark.eq(dU)) EU = XU, pU--;
          else {
            let UU = Za.of(dU, null === (aU = this.cache.find(Za, (UU => UU.mark.eq(dU)))) || void 0 === aU ? void 0 : aU.dom);
            EU.append(UU), EU = UU, pU = 0
          }
        }
        return EU
      }
      endLine() {
        if (this.curLine) {
          this.flushBuffer();
          let UU = this.curLine.lastChild;
          UU && ja(this.curLine, !1) && ("BR" == UU.dom.nodeName || !UU.isWidget() || lU.ios && ja(this.curLine, !0)) || this.curLine.append(this.cache.findWidget(oa, 0, 32) || new za(oa.toDOM(), 0, oa, 32)), this.curLine = this.afterWidget = null
        }
      }
      updateBlockWrappers() {
        this.wrapperPos > this.pos + 1e4 && (this.blockWrappers.goto(this.pos), this.wrappers.length = 0);
        for (let UU = this.wrappers.length - 1; UU >= 0; UU--) this.wrappers[UU].to < this.pos && this.wrappers.splice(UU, 1);
        for (let UU = this.blockWrappers; UU.value && UU.from <= this.pos; UU.next())
          if (UU.to >= this.pos) {
            let pU = new Ya(UU.from, UU.to, UU.value, UU.rank),
              aU = this.wrappers.length;
            for (; aU > 0 && (this.wrappers[aU - 1].rank - pU.rank || this.wrappers[aU - 1].to - pU.to) < 0;) aU--;
            this.wrappers.splice(aU, 0, pU)
          } this.wrapperPos = this.pos
      }
      getBlockPos() {
        var UU;
        this.updateBlockWrappers();
        let pU = this.root;
        for (let aU of this.wrappers) {
          let EU = pU.lastChild;
          if (aU.from < this.pos && EU instanceof Ra && EU.wrapper.eq(aU.wrapper)) pU = EU;
          else {
            let EU = Ra.of(aU.wrapper, null === (UU = this.cache.find(Ra, (UU => UU.wrapper.eq(aU.wrapper)))) || void 0 === UU ? void 0 : UU.dom);
            pU.append(EU), pU = EU
          }
        }
        return pU
      }
      blockPosCovered() {
        let UU = this.lastBlock;
        return null != UU && !UU.breakAfter && (!UU.isWidget() || (160 & UU.flags) > 0)
      }
      getBuffer(UU) {
        let pU = 2 | (UU < 0 ? 16 : 32),
          aU = this.cache.find(Ba, void 0, 1);
        return aU && (aU.flags = pU), aU || new Ba(pU)
      }
      flushBuffer() {
        !this.afterWidget || 32 & this.afterWidget.flags || (this.afterWidget.parent.append(this.getBuffer(-1)), this.afterWidget = null)
      }
    }
    class La {
      constructor(UU) {
        this.skipCount = 0, this.text = "", this.textOff = 0, this.cursor = UU.iter()
      }
      skip(UU) {
        this.textOff + UU <= this.text.length ? this.textOff += UU : (this.skipCount += UU - (this.text.length - this.textOff), this.text = "", this.textOff = 0)
      }
      next(UU) {
        if (this.textOff == this.text.length) {
          let {
            value: pU,
            lineBreak: aU,
            done: EU
          } = this.cursor.next(this.skipCount);
          if (this.skipCount = 0, EU) throw new Error("Ran out of text content when drawing inline views");
          this.text = pU;
          let cU = this.textOff = Math.min(UU, pU.length);
          return aU ? null : pU.slice(0, cU)
        }
        let pU = Math.min(this.text.length, this.textOff + UU),
          aU = this.text.slice(this.textOff, pU);
        return this.textOff = pU, aU
      }
    }
    const Ga = [za, Fa, xa, Za, Ba, Ra, la];
    for (let YH = 0; YH < Ga.length; YH++) Ga[YH].bucket = YH;
    class Sa {
      constructor(UU) {
        this.view = UU, this.buckets = Ga.map((() => [])), this.index = Ga.map((() => 0)), this.reused = new Map
      }
      add(UU) {
        let pU = UU.constructor.bucket,
          aU = this.buckets[pU];
        aU.length < 6 ? aU.push(UU) : aU[this.index[pU] = (this.index[pU] + 1) % 6] = UU
      }
      find(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2,
          EU = UU.bucket,
          cU = this.buckets[EU],
          XU = this.index[EU];
        for (let dU = cU.length - 1; dU >= 0; dU--) {
          let UU = (dU + XU) % cU.length,
            HU = cU[UU];
          if ((!pU || pU(HU)) && !this.reused.has(HU)) return cU.splice(UU, 1), UU < XU && this.index[EU]--, this.reused.set(HU, aU), HU
        }
        return null
      }
      findWidget(UU, pU, aU) {
        let EU = this.buckets[0];
        if (EU.length)
          for (let cU = 0, XU = 0;; cU++) {
            if (cU == EU.length) {
              if (XU) return null;
              XU = 1, cU = 0
            }
            let dU = EU[cU];
            if (!this.reused.has(dU) && (0 == XU ? dU.widget.compare(UU) : dU.widget.constructor == UU.constructor && UU.updateDOM(dU.dom, this.view, dU.widget))) return EU.splice(cU, 1), cU < this.index[0] && this.index[0]--, dU.widget == UU && dU.length == pU && (497 & dU.flags) == aU ? (this.reused.set(dU, 1), dU) : (this.reused.set(dU, 2), new za(dU.dom, pU, UU, -498 & dU.flags | aU))
          }
      }
      reuse(UU) {
        return this.reused.set(UU, 1), UU
      }
      maybeReuse(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        if (!this.reused.has(UU)) return this.reused.set(UU, pU), UU.dom
      }
      clear() {
        for (let UU = 0; UU < this.buckets.length; UU++) this.buckets[UU].length = this.index[UU] = 0
      }
    }
    class ia {
      constructor(UU, pU, aU, cU, XU) {
        this.view = UU, this.Gc = cU, this.disallowBlockEffectsFor = XU, this.openWidget = !1, this.openMarks = 0, this.cache = new Sa(UU), this.text = new La(UU.state.doc), this.builder = new Na(this.cache, new la(UU, UU.contentDOM), EU.F.iter(aU)), this.cache.reused.set(pU, 2), this.old = new ua(pU), this.reuseWalker = {
          skip: (UU, pU, aU) => {
            if (this.cache.add(UU), UU.isComposite()) return !1
          },
          enter: UU => this.cache.add(UU),
          leave: () => {},
          break: () => {}
        }
      }
      run(UU, pU) {
        let aU = pU && this.getCompositionContext(pU.text);
        for (let EU = 0, cU = 0, XU = 0;;) {
          let dU = XU < UU.length ? UU[XU++] : null,
            HU = dU ? dU.fromA : this.old.root.length;
          if (HU > EU) {
            let UU = HU - EU;
            this.preserve(UU, !XU, !dU), EU = HU, cU += UU
          }
          if (!dU) break;
          pU && dU.fromA <= pU.range.fromA && dU.toA >= pU.range.toA ? (this.forward(dU.fromA, pU.range.fromA, pU.range.fromA < pU.range.toA ? 1 : -1), this.emit(cU, pU.range.fromB), this.cache.clear(), this.builder.addComposition(pU, aU), this.text.skip(pU.range.toB - pU.range.fromB), this.forward(pU.range.fromA, dU.toA), this.emit(pU.range.toB, dU.toB)) : (this.forward(dU.fromA, dU.toA), this.emit(cU, dU.toB)), cU = dU.toB, EU = dU.toA
        }
        return this.builder.curLine && this.builder.endLine(), this.builder.root
      }
      preserve(UU, pU, aU) {
        let EU = Ja(this.old),
          cU = this.openMarks;
        this.old.advance(UU, aU ? 1 : -1, {
          skip: (UU, pU, aU) => {
            if (UU.isWidget())
              if (this.openWidget) this.builder.continueWidget(aU - pU);
              else {
                let XU = aU > 0 || pU < UU.length ? za.of(UU.widget, this.view, aU - pU, 496 & UU.flags, this.cache.maybeReuse(UU)) : this.cache.reuse(UU);
                256 & XU.flags ? (XU.flags &= -2, this.builder.addBlockWidget(XU)) : (this.builder.ensureLine(null), this.builder.addInlineWidget(XU, EU, cU), cU = EU.length)
              }
            else if (UU.isText()) this.builder.ensureLine(null), pU || aU != UU.length || this.cache.reused.has(UU) ? (this.cache.add(UU), this.builder.addText(UU.text.slice(pU, aU), EU, cU)) : this.builder.addText(UU.text, EU, cU, this.cache.reuse(UU)), cU = EU.length;
            else if (UU.isLine()) UU.flags &= -2, this.cache.reused.set(UU, 1), this.builder.addLine(UU);
            else if (UU instanceof Ba) this.cache.add(UU);
            else {
              if (!(UU instanceof Za)) return !1;
              this.builder.ensureLine(null), this.builder.addMark(UU, EU, cU), this.cache.reused.set(UU, 1), cU = EU.length
            }
            this.openWidget = !1
          },
          enter: UU => {
            UU.isLine() ? this.builder.addLineStart(UU.attrs, this.cache.maybeReuse(UU)) : (this.cache.add(UU), UU instanceof Za && EU.unshift(UU.mark)), this.openWidget = !1
          },
          leave: UU => {
            UU.isLine() ? EU.length && (EU.length = cU = 0) : UU instanceof Za && (EU.shift(), cU = Math.min(cU, EU.length))
          },
          break: () => {
            this.builder.addBreak(), this.openWidget = !1
          }
        }), this.text.skip(UU)
      }
      emit(UU, pU) {
        let aU = null,
          cU = this.builder,
          XU = 0,
          dU = EU.F.spans(this.Gc, UU, pU, {
            point: (UU, pU, EU, dU, HU, sU) => {
              if (EU instanceof LU) {
                if (this.disallowBlockEffectsFor[sU]) {
                  if (EU.block) throw new RangeError("Block decorations may not be specified via plugins");
                  if (pU > this.view.state.doc.lineAt(UU).to) throw new RangeError("Decorations that replace line breaks may not be specified via plugins")
                }
                if (XU = dU.length, HU > dU.length) cU.continueWidget(pU - UU);
                else {
                  let XU = EU.widget || (EU.block ? ka.block : ka.inline),
                    sU = ea(EU),
                    hU = this.cache.findWidget(XU, pU - UU, sU) || za.of(XU, this.view, pU - UU, sU);
                  EU.block ? (EU.startSide > 0 && cU.addLineStartIfNotCovered(aU), cU.addBlockWidget(hU)) : (cU.ensureLine(aU), cU.addInlineWidget(hU, dU, HU))
                }
                aU = null
              } else aU = ta(aU, EU);
              pU > UU && this.text.skip(pU - UU)
            },
            span: (UU, pU, EU, XU) => {
              for (let dU = UU; dU < pU;) {
                let HU = this.text.next(Math.min(512, pU - dU));
                null == HU ? (cU.addLineStartIfNotCovered(aU), cU.addBreak(), dU++) : (cU.ensureLine(aU), cU.addText(HU, EU, dU == UU ? XU : EU.length), dU += HU.length), aU = null
              }
            }
          });
        cU.addLineStartIfNotCovered(aU), this.openWidget = dU > XU, this.openMarks = dU
      }
      forward(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        pU - UU <= 10 ? this.old.advance(pU - UU, aU, this.reuseWalker) : (this.old.advance(5, -1, this.reuseWalker), this.old.advance(pU - UU - 10, -1), this.old.advance(5, aU, this.reuseWalker))
      }
      getCompositionContext(UU) {
        let pU = [],
          aU = null;
        for (let EU = UU.parentNode;; EU = EU.parentNode) {
          let UU = fa.get(EU);
          if (EU == this.view.contentDOM) break;
          UU instanceof Za ? pU.push(UU) : (null === UU || void 0 === UU ? void 0 : UU.isLine()) ? aU = UU : UU instanceof Ra || ("DIV" != EU.nodeName || aU || EU == this.view.contentDOM ? aU || pU.push(Za.of(new YU({
            tagName: EU.nodeName.toLowerCase(),
            attributes: xU(EU)
          }), EU)) : aU = new Fa(EU, Qa))
        }
        return {
          line: aU,
          marks: pU
        }
      }
    }

    function ja(UU, pU) {
      let aU = UU => {
        for (let EU of UU.children)
          if ((pU ? EU.isText() : EU.length) || aU(EU)) return !0;
        return !1
      };
      return aU(UU)
    }

    function ea(UU) {
      let pU = UU.isReplace ? (UU.startSide < 0 ? 64 : 0) | (UU.endSide > 0 ? 128 : 0) : UU.startSide > 0 ? 32 : 16;
      return UU.block && (pU |= 256), pU
    }
    const Qa = {
      class: "cm-line"
    };

    function ta(UU, pU) {
      let aU = pU.spec.attributes,
        EU = pU.spec.class;
      return aU || EU ? (UU || (UU = {
        class: "cm-line"
      }), aU && RU(aU, UU), EU && (UU.class += " " + EU), UU) : UU
    }

    function Ja(UU) {
      let pU = [];
      for (let aU = UU.parents.length; aU > 1; aU--) {
        let EU = aU == UU.parents.length ? UU.tile : UU.parents[aU].tile;
        EU instanceof Za && pU.push(EU.mark)
      }
      return pU
    }

    function ya(UU) {
      let pU = fa.get(UU);
      return pU && pU.setDOM(UU.cloneNode()), UU
    }
    class ka extends zU {
      constructor(UU) {
        super(), this.tag = UU
      }
      eq(UU) {
        return UU.tag == this.tag
      }
      toDOM() {
        return document.createElement(this.tag)
      }
      updateDOM(UU) {
        return UU.nodeName.toLowerCase() == this.tag
      }
      get isHidden() {
        return !0
      }
    }
    ka.inline = new ka("span"), ka.block = new ka("div");
    const oa = new class extends zU {
      toDOM() {
        return document.createElement("br")
      }
      get isHidden() {
        return !0
      }
      get editable() {
        return !0
      }
    };
    class ga {
      constructor(UU) {
        this.view = UU, this.Gc = [], this.blockWrappers = [], this.dynamicDecorationMap = [!1], this.domChanged = null, this.hasComposition = null, this.editContextFormatting = uU.none, this.lastCompositionAfterCursor = !1, this.minWidth = 0, this.minWidthFrom = 0, this.minWidthTo = 0, this.impreciseAnchor = null, this.impreciseHead = null, this.forceSelection = !1, this.lastUpdate = Date.now(), this.updateDeco(), this.tile = new la(UU, UU.contentDOM), this.updateInner([new Ca(0, 0, 0, UU.state.doc.length)], null)
      }
      update(UU) {
        var pU;
        let aU = UU.changedRanges;
        this.minWidth > 0 && aU.length && (aU.every((UU => {
          let {
            fromA: pU,
            toA: aU
          } = UU;
          return aU < this.minWidthFrom || pU > this.minWidthTo
        })) ? (this.minWidthFrom = UU.changes.mapPos(this.minWidthFrom, 1), this.minWidthTo = UU.changes.mapPos(this.minWidthTo, 1)) : this.minWidth = this.minWidthFrom = this.minWidthTo = 0), this.updateEditContextFormatting(UU);
        let EU = -1;
        this.view.inputState.composing >= 0 && !this.view.observer.editContext && ((null === (pU = this.domChanged) || void 0 === pU ? void 0 : pU.newSel) ? EU = this.domChanged.newSel.head : dE(UU.changes, this.hasComposition) || UU.selectionSet || (EU = UU.state.selection.main.head));
        let cU = EU > -1 ? Oa(this.view, UU.changes, EU) : null;
        if (this.domChanged = null, this.hasComposition) {
          let {
            from: pU,
            to: EU
          } = this.hasComposition;
          aU = new Ca(pU, EU, UU.changes.mapPos(pU, -1), UU.changes.mapPos(EU, 1)).addToSet(aU.slice())
        }
        this.hasComposition = cU ? {
          from: cU.range.fromB,
          to: cU.range.toB
        } : null, (lU.ie || lU.chrome) && !cU && UU && UU.state.doc.lines != UU.startState.doc.lines && (this.forceSelection = !0);
        let XU = this.Gc,
          dU = this.blockWrappers;
        this.updateDeco();
        let HU = aE(XU, this.Gc, UU.changes);
        HU.length && (aU = Ca.extendWithRanges(aU, HU));
        let sU = cE(dU, this.blockWrappers, UU.changes);
        return sU.length && (aU = Ca.extendWithRanges(aU, sU)), cU && !aU.some((UU => UU.fromA <= cU.range.fromA && UU.toA >= cU.range.toA)) && (aU = cU.range.addToSet(aU.slice())), !(2 & this.tile.flags && 0 == aU.length) && (this.updateInner(aU, cU), UU.transactions.length && (this.lastUpdate = Date.now()), !0)
      }
      updateInner(UU, pU) {
        this.view.viewState.mustMeasureContent = !0;
        let {
          observer: aU
        } = this.view;
        aU.ignore((() => {
          if (pU || UU.length) {
            let aU = this.tile,
              EU = new ia(this.view, aU, this.blockWrappers, this.Gc, this.dynamicDecorationMap);
            pU && fa.get(pU.text) && EU.cache.reused.set(fa.get(pU.text), 2), this.tile = EU.run(UU, pU), ma(aU, EU.cache.reused)
          }
          this.tile.dom.style.height = this.view.viewState.contentHeight / this.view.scaleY + "px", this.tile.dom.style.flexBasis = this.minWidth ? this.minWidth + "px" : "";
          let EU = lU.chrome || lU.ios ? {
            node: aU.selectionRange.focusNode,
            written: !1
          } : void 0;
          this.tile.sync(EU), !EU || !EU.written && aU.selectionRange.focusNode == EU.node && this.tile.dom.contains(EU.node) || (this.forceSelection = !0), this.tile.dom.style.height = ""
        }));
        let EU = [];
        if (this.view.viewport.from || this.view.viewport.to < this.view.state.doc.length)
          for (let cU of this.tile.children) cU.isWidget() && cU.widget instanceof HE && EU.push(cU.dom);
        aU.updateGaps(EU)
      }
      updateEditContextFormatting(UU) {
        this.editContextFormatting = this.editContextFormatting.map(UU.changes);
        for (let pU of UU.transactions)
          for (let UU of pU.effects) UU.is(Ua) && (this.editContextFormatting = UU.value)
      }
      updateSelection() {
        let UU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this.view.observer.selectionRange.focusNode || this.view.observer.readSelectionRange();
        let {
          dom: pU
        } = this.tile, aU = this.view.root.activeElement, EU = aU == pU, cU = !EU && !(this.view.state.facet(aa) || pU.tabIndex > -1) && QU(pU, this.view.observer.selectionRange) && !(aU && pU.contains(aU));
        if (!(EU || UU || cU)) return;
        let XU = this.forceSelection;
        this.forceSelection = !1;
        let dU, HU, sU = this.view.state.selection.main;
        if (sU.empty ? HU = dU = this.inlineDOMNearPos(sU.anchor, sU.assoc || 1) : (HU = this.inlineDOMNearPos(sU.head, sU.head == sU.from ? 1 : -1), dU = this.inlineDOMNearPos(sU.anchor, sU.anchor == sU.from ? 1 : -1)), lU.gecko && sU.empty && !this.hasComposition && (1 == (hU = dU).node.nodeType && hU.node.firstChild && (0 == hU.offset || "false" == hU.node.childNodes[hU.offset - 1].contentEditable) && (hU.offset == hU.node.childNodes.length || "false" == hU.node.childNodes[hU.offset].contentEditable))) {
          let UU = document.createTextNode("");
          this.view.observer.ignore((() => dU.node.insertBefore(UU, dU.node.childNodes[dU.offset] || null))), dU = HU = new np(UU, 0), XU = !0
        }
        var hU;
        let DU = this.view.observer.selectionRange;
        !XU && DU.focusNode && (JU(dU.node, dU.offset, DU.anchorNode, DU.anchorOffset) && JU(HU.node, HU.offset, DU.focusNode, DU.focusOffset) || this.suppressWidgetCursorChange(DU, sU)) || (this.view.observer.ignore((() => {
          lU.android && lU.chrome && pU.contains(DU.focusNode) && XE(DU.focusNode, pU) && (pU.blur(), pU.focus({
            preventScroll: !0
          }));
          let UU = jU(this.view.root);
          if (UU)
            if (sU.empty) {
              if (lU.gecko) {
                let UU = UE(dU.node, dU.offset);
                if (UU && 3 != UU) {
                  let pU = (1 == UU ? vp : Ap)(dU.node, dU.offset);
                  pU && (dU = new np(pU.node, pU.offset))
                }
              }
              UU.collapse(dU.node, dU.offset), null != sU.bidiLevel && void 0 !== UU.caretBidiLevel && (UU.caretBidiLevel = sU.bidiLevel)
            } else if (UU.extend) {
            UU.collapse(dU.node, dU.offset);
            try {
              UU.extend(HU.node, HU.offset)
            } catch (EU) {}
          } else {
            let pU = document.createRange();
            sU.anchor > sU.head && ([dU, HU] = [HU, dU]), pU.setEnd(HU.node, HU.offset), pU.setStart(dU.node, dU.offset), UU.removeAllRanges(), UU.addRange(pU)
          } else;
          cU && this.view.root.activeElement == pU && (pU.blur(), aU && aU.focus())
        })), this.view.observer.setSelectionRange(dU, HU)), this.impreciseAnchor = dU.precise ? null : new np(DU.anchorNode, DU.anchorOffset), this.impreciseHead = HU.precise ? null : new np(DU.focusNode, DU.focusOffset)
      }
      suppressWidgetCursorChange(UU, pU) {
        return this.hasComposition && pU.empty && JU(UU.focusNode, UU.focusOffset, UU.anchorNode, UU.anchorOffset) && this.posFromDOM(UU.focusNode, UU.focusOffset) == pU.head
      }
      enforceCursorAssoc() {
        if (this.hasComposition) return;
        let {
          view: UU
        } = this, pU = UU.state.selection.main, aU = jU(UU.root), {
          anchorNode: EU,
          anchorOffset: cU
        } = UU.observer.selectionRange;
        if (!aU || !pU.empty || !pU.assoc || !aU.modify) return;
        let XU = this.lineAt(pU.head, pU.assoc);
        if (!XU) return;
        let dU = XU.posAtStart;
        if (pU.head == dU || pU.head == dU + XU.length) return;
        let HU = this.coordsAt(pU.head, -1),
          sU = this.coordsAt(pU.head, 1);
        if (!HU || !sU || HU.bottom > sU.top) return;
        let hU = this.domAtPos(pU.head + pU.assoc, pU.assoc);
        aU.collapse(hU.node, hU.offset), aU.modify("move", pU.assoc < 0 ? "forward" : "backward", "lineboundary"), UU.observer.readSelectionRange();
        let DU = UU.observer.selectionRange;
        UU.docView.posFromDOM(DU.anchorNode, DU.anchorOffset) != pU.from && aU.collapse(EU, cU)
      }
      posFromDOM(UU, pU) {
        let aU = this.tile.nearest(UU);
        if (!aU) return 2 & this.tile.dom.compareDocumentPosition(UU) ? 0 : this.view.state.doc.length;
        let EU = aU.posAtStart;
        if (!aU.isComposite()) return aU.isText() ? UU == aU.dom ? EU + pU : EU + (pU ? aU.length : 0) : EU;
        {
          let cU;
          if (UU == aU.dom) cU = aU.dom.childNodes[pU];
          else {
            let EU = 0 == gU(UU) ? 0 : 0 == pU ? -1 : 1;
            for (;;) {
              let pU = UU.parentNode;
              if (pU == aU.dom) break;
              0 == EU && pU.firstChild != pU.lastChild && (EU = UU == pU.firstChild ? -1 : 1), UU = pU
            }
            cU = EU < 0 ? UU : UU.nextSibling
          }
          if (cU == aU.dom.firstChild) return EU;
          for (; cU && !fa.get(cU);) cU = cU.nextSibling;
          if (!cU) return EU + aU.length;
          for (let UU = 0, pU = EU;; UU++) {
            let EU = aU.children[UU];
            if (EU.dom == cU) return pU;
            pU += EU.length + EU.breakAfter
          }
        }
      }
      domAtPos(UU, pU) {
        let {
          tile: aU,
          offset: EU
        } = this.tile.resolveBlock(UU, pU);
        return aU.isWidget() ? aU.domPosFor(UU, pU) : aU.domIn(EU, pU)
      }
      inlineDOMNearPos(UU, pU) {
        let aU, EU, cU = -1,
          XU = !1,
          dU = -1,
          HU = !1;
        return this.tile.blockTiles(((pU, sU) => {
          if (pU.isWidget()) {
            if (32 & pU.flags && sU >= UU) return !0;
            16 & pU.flags && (XU = !0)
          } else {
            let hU = sU + pU.length;
            if (sU <= UU && (aU = pU, cU = UU - sU, XU = hU < UU), hU >= UU && !EU && (EU = pU, dU = UU - sU, HU = sU > UU), sU > UU && EU) return !0
          }
        })), aU || EU ? (XU && EU ? aU = null : HU && aU && (EU = null), aU && pU < 0 || !EU ? aU.domIn(cU, pU) : EU.domIn(dU, pU)) : this.domAtPos(UU, pU)
      }
      coordsAt(UU, pU) {
        let {
          tile: aU,
          offset: EU
        } = this.tile.resolveBlock(UU, pU);
        return aU.isWidget() ? aU.widget instanceof HE ? null : aU.coordsInWidget(EU, pU, !0) : aU.coordsIn(EU, pU)
      }
      lineAt(UU, pU) {
        let {
          tile: aU
        } = this.tile.resolveBlock(UU, pU);
        return aU.isLine() ? aU : null
      }
      coordsForChar(UU) {
        let {
          tile: pU,
          offset: aU
        } = this.tile.resolveBlock(UU, 1);
        if (!pU.isLine()) return null;
        return function UU(pU, aU) {
          if (pU.isComposite())
            for (let EU of pU.children) {
              if (EU.length >= aU) {
                let pU = UU(EU, aU);
                if (pU) return pU
              }
              if ((aU -= EU.length) < 0) break
            } else if (pU.isText() && aU < pU.length) {
              let UU = (0, EU.ib)(pU.text, aU);
              if (UU == aU) return null;
              let cU = dp(pU.dom, aU, UU).getClientRects();
              for (let pU = 0; pU < cU.length; pU++) {
                let UU = cU[pU];
                if (pU == cU.length - 1 || UU.top < UU.bottom && UU.left < UU.right) return UU
              }
            } return null
        }(pU, aU)
      }
      measureVisibleLineHeights(UU) {
        let pU = [],
          {
            from: aU,
            to: EU
          } = UU,
          cU = this.view.contentDOM.clientWidth,
          XU = cU > Math.max(this.view.scrollDOM.clientWidth, this.minWidth) + 1,
          dU = -1,
          HU = this.view.textDirection == Mp.LTR,
          sU = 0,
          hU = (UU, DU, vU) => {
            for (let AU = 0; AU < UU.children.length && !(DU > EU); AU++) {
              let EU = UU.children[AU],
                nU = DU + EU.length,
                MU = EU.dom.getBoundingClientRect(),
                {
                  height: KU
                } = MU;
              if (vU && !AU && (sU += MU.top - vU.top), EU instanceof Ra) nU > aU && hU(EU, DU, MU);
              else if (DU >= aU && (sU > 0 && pU.push(-sU), pU.push(KU + sU), sU = 0, XU)) {
                let UU = EU.dom.lastChild,
                  pU = UU ? tU(UU) : [];
                if (pU.length) {
                  let UU = pU[pU.length - 1],
                    aU = HU ? UU.right - MU.left : MU.right - UU.left;
                  aU > dU && (dU = aU, this.minWidth = cU, this.minWidthFrom = DU, this.minWidthTo = nU)
                }
              }
              vU && AU == UU.children.length - 1 && (sU += vU.bottom - MU.bottom), DU = nU + EU.breakAfter
            }
          };
        return hU(this.tile, 0, null), pU
      }
      textDirectionAt(UU) {
        let {
          tile: pU
        } = this.tile.resolveBlock(UU, 1);
        return "rtl" == getComputedStyle(pU.dom).direction ? Mp.RTL : Mp.LTR
      }
      measureTextSize() {
        let UU = this.tile.blockTiles((UU => {
          if (UU.isLine() && UU.children.length && UU.length <= 20) {
            let pU, aU = 0;
            for (let EU of UU.children) {
              if (!EU.isText() || /[^ -~]/.test(EU.text)) return;
              let UU = tU(EU.dom);
              if (1 != UU.length) return;
              aU += UU[0].width, pU = UU[0].height
            }
            if (aU) return {
              lineHeight: UU.dom.getBoundingClientRect().height,
              charWidth: aU / UU.length,
              textHeight: pU
            }
          }
        }));
        if (UU) return UU;
        let pU, aU, EU, cU = document.createElement("div");
        return cU.className = "cm-line", cU.style.width = "99999px", cU.style.position = "absolute", cU.textContent = "abc def ghi jkl mno pqr stu", this.view.observer.ignore((() => {
          this.tile.dom.appendChild(cU);
          let UU = tU(cU.firstChild)[0];
          pU = cU.getBoundingClientRect().height, aU = UU && UU.width ? UU.width / 27 : 7, EU = UU && UU.height ? UU.height : pU, cU.remove()
        })), {
          lineHeight: pU,
          charWidth: aU,
          textHeight: EU
        }
      }
      computeBlockGapDeco() {
        let UU = [],
          pU = this.view.viewState;
        for (let aU = 0, EU = 0;; EU++) {
          let cU = EU == pU.viewports.length ? null : pU.viewports[EU],
            XU = cU ? cU.from - 1 : this.view.state.doc.length;
          if (XU > aU) {
            let EU = (pU.lineBlockAt(XU).bottom - pU.lineBlockAt(aU).top) / this.view.scaleY;
            UU.push(uU.replace({
              widget: new HE(EU),
              block: !0,
              inclusive: !0,
              isBlockGap: !0
            }).range(aU, XU))
          }
          if (!cU) break;
          aU = cU.to + 1
        }
        return uU.set(UU)
      }
      updateDeco() {
        let UU = 1,
          pU = this.view.state.facet(ha).map((pU => (this.dynamicDecorationMap[UU++] = "function" == typeof pU) ? pU(this.view) : pU)),
          aU = !1,
          cU = this.view.state.facet(va).map(((UU, pU) => {
            let EU = "function" == typeof UU;
            return EU && (aU = !0), EU ? UU(this.view) : UU
          }));
        for (cU.length && (this.dynamicDecorationMap[UU++] = aU, pU.push(EU.F.join(cU))), this.Gc = [this.editContextFormatting, ...pU, this.computeBlockGapDeco(), this.view.viewState.lineGapDeco]; UU < this.Gc.length;) this.dynamicDecorationMap[UU++] = !1;
        this.blockWrappers = this.view.state.facet(Da).map((UU => "function" == typeof UU ? UU(this.view) : UU))
      }
      scrollIntoView(UU) {
        var pU;
        if (UU.isSnapshot) {
          let pU = this.view.viewState.lineBlockAt(UU.range.head);
          return this.view.scrollDOM.scrollTop = pU.top - UU.yMargin, void(this.view.scrollDOM.scrollLeft = UU.xMargin)
        }
        for (let DU of this.view.state.facet(mp)) try {
          if (DU(this.view, UU.range, UU)) return !0
        } catch (hU) {
          pa(this.view.state, hU, "scroll handler")
        }
        let aU, {
            range: EU
          } = UU,
          cU = this.coordsAt(EU.head, null !== (pU = EU.assoc) && void 0 !== pU ? pU : EU.empty ? 0 : EU.head > EU.anchor ? -1 : 1);
        if (!cU) return;
        !EU.empty && (aU = this.coordsAt(EU.anchor, EU.anchor > EU.head ? -1 : 1)) && (cU = {
          left: Math.min(cU.left, aU.left),
          top: Math.min(cU.top, aU.top),
          right: Math.max(cU.right, aU.right),
          bottom: Math.max(cU.bottom, aU.bottom)
        });
        let XU = Va(this.view),
          dU = {
            left: cU.left - XU.left,
            top: cU.top - XU.top,
            right: cU.right + XU.right,
            bottom: cU.bottom + XU.bottom
          },
          {
            offsetWidth: HU,
            offsetHeight: sU
          } = this.view.scrollDOM;
        if (Up(this.view.scrollDOM, dU, EU.head < EU.anchor ? -1 : 1, UU.x, UU.y, Math.max(Math.min(UU.xMargin, HU), -HU), Math.max(Math.min(UU.yMargin, sU), -sU), this.view.textDirection == Mp.LTR), window.visualViewport && window.innerHeight - window.visualViewport.height > 1 && (cU.top > window.pageYOffset + window.visualViewport.offsetTop + window.visualViewport.height || cU.bottom < window.pageYOffset + window.visualViewport.offsetTop)) {
          let UU = this.view.docView.lineAt(EU.head, 1);
          UU && UU.dom.scrollIntoView({
            block: "nearest"
          })
        }
      }
      lineHasWidget(UU) {
        let pU = UU => UU.isWidget() || UU.children.some(pU);
        return pU(this.tile.resolveBlock(UU, 1).tile)
      }
      destroy() {
        ma(this.tile)
      }
    }

    function ma(UU, pU) {
      let aU = null === pU || void 0 === pU ? void 0 : pU.get(UU);
      if (1 != aU) {
        null == aU && UU.destroy();
        for (let aU of UU.children) ma(aU, pU)
      }
    }

    function wa(UU, pU) {
      let aU = UU.observer.selectionRange;
      if (!aU.focusNode) return null;
      let EU = vp(aU.focusNode, aU.focusOffset),
        cU = Ap(aU.focusNode, aU.focusOffset),
        XU = EU || cU;
      if (cU && EU && cU.node != EU.node) {
        let pU = fa.get(cU.node);
        if (!pU || pU.isText() && pU.text != cU.node.nodeValue) XU = cU;
        else if (UU.docView.lastCompositionAfterCursor) {
          let UU = fa.get(EU.node);
          !UU || UU.isText() && UU.text != EU.node.nodeValue || (XU = cU)
        }
      }
      if (UU.docView.lastCompositionAfterCursor = XU != EU, !XU) return null;
      let dU = pU - XU.offset;
      return {
        from: dU,
        to: dU + XU.node.nodeValue.length,
        node: XU.node
      }
    }

    function Oa(UU, pU, aU) {
      let EU = wa(UU, aU);
      if (!EU) return null;
      let {
        node: cU,
        from: XU,
        to: dU
      } = EU, HU = cU.nodeValue;
      if (/[\n\r]/.test(HU)) return null;
      if (UU.state.doc.sliceString(EU.from, EU.to) != HU) return null;
      let sU = pU.invertedDesc;
      return {
        range: new Ca(sU.mapPos(XU), sU.mapPos(dU), XU, dU),
        text: cU
      }
    }

    function UE(UU, pU) {
      return 1 != UU.nodeType ? 0 : (pU && "false" == UU.childNodes[pU - 1].contentEditable ? 1 : 0) | (pU < UU.childNodes.length && "false" == UU.childNodes[pU].contentEditable ? 2 : 0)
    }
    let pE = class {
      constructor() {
        this.changes = []
      }
      compareRange(UU, pU) {
        SU(UU, pU, this.changes)
      }
      comparePoint(UU, pU) {
        SU(UU, pU, this.changes)
      }
      boundChange(UU) {
        SU(UU, UU, this.changes)
      }
    };

    function aE(UU, pU, aU) {
      let cU = new pE;
      return EU.F.compare(UU, pU, aU, cU), cU.changes
    }
    class EE {
      constructor() {
        this.changes = []
      }
      compareRange(UU, pU) {
        SU(UU, pU, this.changes)
      }
      comparePoint() {}
      boundChange(UU) {
        SU(UU, UU, this.changes)
      }
    }

    function cE(UU, pU, aU) {
      let cU = new EE;
      return EU.F.compare(UU, pU, aU, cU), cU.changes
    }

    function XE(UU, pU) {
      for (let aU = UU; aU && aU != pU; aU = aU.assignedSlot || aU.parentNode)
        if (1 == aU.nodeType && "false" == aU.contentEditable) return !0;
      return !1
    }

    function dE(UU, pU) {
      let aU = !1;
      return pU && UU.iterChangedRanges(((UU, EU) => {
        UU < pU.to && EU > pU.from && (aU = !0)
      })), aU
    }
    class HE extends zU {
      constructor(UU) {
        super(), this.height = UU
      }
      toDOM() {
        let UU = document.createElement("div");
        return UU.className = "cm-gap", this.updateDOM(UU), UU
      }
      eq(UU) {
        return UU.height == this.height
      }
      updateDOM(UU) {
        return UU.style.height = this.height + "px", !0
      }
      get editable() {
        return !0
      }
      get estimatedHeight() {
        return this.height
      }
      ignoreEvent() {
        return !1
      }
    }

    function sE(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
        cU = UU.charCategorizer(pU),
        XU = UU.doc.lineAt(pU),
        dU = pU - XU.from;
      if (0 == XU.length) return EU.n.cursor(pU);
      0 == dU ? aU = 1 : dU == XU.length && (aU = -1);
      let HU = dU,
        sU = dU;
      aU < 0 ? HU = (0, EU.ib)(XU.text, dU, !1) : sU = (0, EU.ib)(XU.text, dU);
      let hU = cU(XU.text.slice(HU, sU));
      for (; HU > 0;) {
        let UU = (0, EU.ib)(XU.text, HU, !1);
        if (cU(XU.text.slice(UU, HU)) != hU) break;
        HU = UU
      }
      for (; sU < XU.length;) {
        let UU = (0, EU.ib)(XU.text, sU);
        if (cU(XU.text.slice(sU, UU)) != hU) break;
        sU = UU
      }
      return EU.n.range(HU + XU.from, sU + XU.from)
    }

    function hE(UU, pU, aU, cU, XU) {
      let dU = Math.round((cU - pU.left) * UU.defaultCharacterWidth);
      if (UU.lineWrapping && aU.height > 1.5 * UU.defaultLineHeight) {
        let pU = UU.viewState.heightOracle.textHeight;
        dU += Math.floor((XU - aU.top - .5 * (UU.defaultLineHeight - pU)) / pU) * UU.viewState.heightOracle.lineLength
      }
      let HU = UU.state.sliceDoc(aU.from, aU.to);
      return aU.from + (0, EU.kb)(HU, dU, UU.state.tabSize)
    }

    function DE(UU, pU, aU) {
      let EU = UU.lineBlockAt(pU);
      if (Array.isArray(EU.type)) {
        let UU;
        for (let cU of EU.type) {
          if (cU.from > pU) break;
          if (!(cU.to < pU)) {
            if (cU.from < pU && cU.to > pU) return cU;
            UU && (cU.type != BU.Text || UU.type == cU.type && !(aU < 0 ? cU.from < pU : cU.to > pU)) || (UU = cU)
          }
        }
        return UU || EU
      }
      return EU
    }

    function vE(UU, pU, aU, cU) {
      let XU = DE(UU, pU.head, pU.assoc || -1),
        dU = cU && XU.type == BU.Text && (UU.lineWrapping || XU.widgetLineBreaks) ? UU.coordsAtPos(pU.assoc < 0 && pU.head > XU.from ? pU.head - 1 : pU.head) : null;
      if (dU) {
        let pU = UU.dom.getBoundingClientRect(),
          cU = UU.textDirectionAt(XU.from),
          HU = UU.posAtCoords({
            x: aU == (cU == Mp.LTR) ? pU.right - 1 : pU.left + 1,
            y: (dU.top + dU.bottom) / 2
          });
        if (null != HU) return EU.n.cursor(HU, aU ? -1 : 1)
      }
      return EU.n.cursor(aU ? XU.to : XU.from, aU ? -1 : 1)
    }

    function AE(UU, pU, aU, EU) {
      let cU = UU.state.doc.lineAt(pU.head),
        XU = UU.bidiSpans(cU),
        dU = UU.textDirectionAt(cU.from);
      for (let HU = pU, sU = null;;) {
        let pU = Lp(cU, XU, dU, HU, aU),
          hU = Np;
        if (!pU) {
          if (cU.number == (aU ? UU.state.doc.lines : 1)) return HU;
          hU = "\n", cU = UU.state.doc.line(cU.number + (aU ? 1 : -1)), XU = UU.bidiSpans(cU), pU = UU.visualLineSide(cU, !aU)
        }
        if (sU) {
          if (!sU(hU)) return HU
        } else {
          if (!EU) return pU;
          sU = EU(hU)
        }
        HU = pU
      }
    }

    function nE(UU, pU, aU) {
      let cU = UU.state.charCategorizer(pU),
        XU = cU(aU);
      return UU => {
        let pU = cU(UU);
        return XU == EU.j.Space && (XU = pU), XU == pU
      }
    }

    function ME(UU, pU, aU, cU) {
      let XU = pU.head,
        dU = aU ? 1 : -1;
      if (XU == (aU ? UU.state.doc.length : 0)) return EU.n.cursor(XU, pU.assoc);
      let HU, sU = pU.goalColumn,
        hU = UU.contentDOM.getBoundingClientRect(),
        DU = UU.coordsAtPos(XU, pU.assoc || ((pU.empty ? aU : pU.head == pU.from) ? 1 : -1)),
        vU = UU.documentTop;
      if (DU) null == sU && (sU = DU.left - hU.left), HU = dU < 0 ? DU.top : DU.bottom;
      else {
        let pU = UU.viewState.lineBlockAt(XU);
        null == sU && (sU = Math.min(hU.right - hU.left, UU.defaultCharacterWidth * (XU - pU.from))), HU = (dU < 0 ? pU.top : pU.bottom) + vU
      }
      let AU = hU.left + sU,
        nU = UU.viewState.heightOracle.textHeight >> 1,
        MU = null !== cU && void 0 !== cU ? cU : nU;
      for (let KU = 0;; KU += nU) {
        let pU = HU + (MU + KU) * dU,
          cU = rE(UU, {
            x: AU,
            y: pU
          }, !1, dU);
        if (aU ? pU > hU.bottom : pU < hU.top) return EU.n.cursor(cU.pos, cU.assoc);
        let XU = UU.coordsAtPos(cU.pos, cU.assoc),
          DU = XU ? (XU.top + XU.bottom) / 2 : 0;
        if (!XU || (aU ? DU > HU : DU < HU)) return EU.n.cursor(cU.pos, cU.assoc, void 0, sU)
      }
    }

    function KE(UU, pU, aU) {
      for (;;) {
        let EU = 0;
        for (let cU of UU) cU.between(pU - 1, pU + 1, ((UU, cU, XU) => {
          if (pU > UU && pU < cU) {
            let XU = EU || aU || (pU - UU < cU - pU ? -1 : 1);
            pU = XU < 0 ? UU : cU, EU = XU
          }
        }));
        if (!EU) return pU
      }
    }

    function VE(UU, pU) {
      let aU = null;
      for (let cU = 0; cU < pU.LA.length; cU++) {
        let XU = pU.LA[cU],
          dU = null;
        if (XU.empty) {
          let pU = KE(UU, XU.from, 0);
          pU != XU.from && (dU = EU.n.cursor(pU, -1))
        } else {
          let pU = KE(UU, XU.from, -1),
            aU = KE(UU, XU.to, 1);
          pU == XU.from && aU == XU.to || (dU = EU.n.range(XU.from == XU.anchor ? pU : aU, XU.from == XU.head ? pU : aU))
        }
        dU && (aU || (aU = pU.LA.slice()), aU[cU] = dU)
      }
      return aU ? EU.n.create(aU, pU.mainIndex) : pU
    }

    function bE(UU, pU, aU) {
      let cU = KE(UU.state.facet(Aa).map((pU => pU(UU))), aU.from, pU.head > aU.from ? -1 : 1);
      return cU == aU.from ? aU : EU.n.cursor(cU, cU < aU.from ? 1 : -1)
    }
    class CE {
      constructor(UU, pU) {
        this.pos = UU, this.assoc = pU
      }
    }

    function rE(UU, pU, aU, EU) {
      let cU, XU = UU.contentDOM.getBoundingClientRect(),
        dU = XU.top + UU.viewState.paddingTop,
        {
          x: HU,
          y: sU
        } = pU,
        hU = sU - dU;
      for (;;) {
        if (hU < 0) return new CE(0, 1);
        if (hU > UU.viewState.docHeight) return new CE(UU.state.doc.length, -1);
        if (cU = UU.elementAtHeight(hU), null == EU) break;
        if (cU.type == BU.Text) {
          if (EU < 0 ? cU.to < UU.viewport.from : cU.from > UU.viewport.to) break;
          let pU = UU.docView.coordsAt(EU < 0 ? cU.from : cU.to, EU > 0 ? -1 : 1);
          if (pU && (EU < 0 ? pU.top <= hU + dU : pU.bottom >= hU + dU)) break
        }
        let pU = UU.viewState.heightOracle.textHeight / 2;
        hU = EU > 0 ? cU.bottom + pU : cU.top - pU
      }
      if (UU.viewport.from >= cU.to || UU.viewport.to <= cU.from) {
        if (aU) return null;
        if (cU.type == BU.Text) {
          let pU = hE(UU, XU, cU, HU, sU);
          return new CE(pU, pU == cU.from ? 1 : -1)
        }
      }
      if (cU.type != BU.Text) return hU < (cU.top + cU.bottom) / 2 ? new CE(cU.from, 1) : new CE(cU.to, -1);
      let DU = UU.docView.lineAt(cU.from, 2);
      return DU && DU.length == cU.length || (DU = UU.docView.lineAt(cU.from, -2)), new TE(UU, HU, sU, UU.textDirectionAt(cU.from)).scanTile(DU, cU.from)
    }
    class TE {
      constructor(UU, pU, aU, EU) {
        this.view = UU, this.x = pU, this.y = aU, this.baseDir = EU, this.line = null, this.spans = null
      }
      bidiSpansAt(UU) {
        return (!this.line || this.line.from > UU || this.line.to < UU) && (this.line = this.view.state.doc.lineAt(UU), this.spans = this.view.bidiSpans(this.line)), this
      }
      baseDirAt(UU, pU) {
        let {
          line: aU,
          spans: EU
        } = this.bidiSpansAt(UU);
        return EU[lp.find(EU, UU - aU.from, -1, pU)].level == this.baseDir
      }
      dirAt(UU, pU) {
        let {
          line: aU,
          spans: EU
        } = this.bidiSpansAt(UU);
        return EU[lp.find(EU, UU - aU.from, -1, pU)].dir
      }
      bidiIn(UU, pU) {
        let {
          spans: aU,
          line: EU
        } = this.bidiSpansAt(UU);
        return aU.length > 1 || aU.length && (aU[0].level != this.baseDir || aU[0].to + EU.from < pU)
      }
      scan(UU, pU) {
        let aU, EU, cU, XU = 0,
          dU = UU.length - 1,
          HU = new Set,
          sU = this.bidiIn(UU[0], UU[dU]),
          hU = -1,
          DU = 1e9;
        UU: for (; XU < dU;) {
          let vU = dU - XU,
            AU = XU + dU >> 1;
          pU: if (HU.has(AU)) {
            let UU = XU + Math.floor(Math.random() * vU);
            for (let pU = 0; pU < vU; pU++) {
              if (!HU.has(UU)) {
                AU = UU;
                break pU
              }
              UU++, UU == dU && (UU = XU)
            }
            break UU
          } HU.add(AU);
          let nU = pU(AU);
          if (nU)
            for (let pU = 0; pU < nU.length; pU++) {
              let HU = nU[pU],
                vU = 0;
              if (!(0 == HU.width && nU.length > 1)) {
                if (HU.bottom < this.y)(!aU || aU.bottom < HU.bottom) && (aU = HU), vU = 1;
                else if (HU.top > this.y)(!EU || EU.top > HU.top) && (EU = HU), vU = -1;
                else {
                  let UU = HU.left > this.x ? this.x - HU.left : HU.right < this.x ? this.x - HU.right : 0,
                    pU = Math.abs(UU);
                  pU < DU && (hU = AU, DU = pU, cU = HU), UU && (vU = UU < 0 == (this.baseDir == Mp.LTR) ? -1 : 1)
                } - 1 != vU || sU && !this.baseDirAt(UU[AU], 1) ? 1 != vU || sU && !this.baseDirAt(UU[AU + 1], -1) || (XU = AU + 1) : dU = AU
              }
            }
        }
        if (!cU) {
          let cU = aU && (!EU || this.y - aU.bottom < EU.top - this.y) ? aU : EU;
          return this.y = (cU.top + cU.bottom) / 2, this.scan(UU, pU)
        }
        if (DU) {
          if (aU && aU.bottom > cU.top) return this.y = aU.bottom - 1, this.scan(UU, pU);
          if (EU && EU.top < cU.bottom) return this.y = EU.top + 1, this.scan(UU, pU)
        }
        let vU = (sU ? this.dirAt(UU[hU], 1) : this.baseDir) == Mp.LTR;
        return {
          i: hU,
          after: this.x > (cU.left + cU.right) / 2 == vU
        }
      }
      scanText(UU, pU) {
        let aU = [];
        for (let XU = 0; XU < UU.length; XU = (0, EU.ib)(UU.text, XU)) aU.push(pU + XU);
        aU.push(pU + UU.length);
        let cU = this.scan(aU, (EU => {
          let cU = aU[EU] - pU,
            XU = aU[EU + 1] - pU;
          return dp(UU.dom, cU, XU).getClientRects()
        }));
        return cU.after ? new CE(aU[cU.i + 1], -1) : new CE(aU[cU.i], 1)
      }
      scanTile(UU, pU) {
        if (!UU.length) return new CE(pU, 1);
        if (1 == UU.children.length) {
          let aU = UU.children[0];
          if (aU.isText()) return this.scanText(aU, pU);
          if (aU.isComposite()) return this.scanTile(aU, pU)
        }
        let aU = [pU];
        for (let dU = 0, HU = pU; dU < UU.children.length; dU++) aU.push(HU += UU.children[dU].length);
        let EU = this.scan(aU, (pU => {
            let aU = UU.children[pU];
            return 48 & aU.flags ? null : (1 == aU.dom.nodeType ? aU.dom : dp(aU.dom, 0, aU.length)).getClientRects()
          })),
          cU = UU.children[EU.i],
          XU = aU[EU.i];
        return cU.isText() ? this.scanText(cU, XU) : cU.isComposite() ? this.scanTile(cU, XU) : EU.after ? new CE(aU[EU.i + 1], -1) : new CE(XU, 1)
      }
    }
    const fE = "\uffff";
    class WE {
      constructor(UU, pU) {
        this.points = UU, this.view = pU, this.text = "", this.lineSeparator = pU.state.facet(EU.o.lineSeparator)
      }
      append(UU) {
        this.text += UU
      }
      lineBreak() {
        this.text += fE
      }
      readRange(UU, pU) {
        if (!UU) return this;
        let aU = UU.parentNode;
        for (let EU = UU;;) {
          this.findPointBefore(aU, EU);
          let UU = this.text.length;
          this.readNode(EU);
          let cU = fa.get(EU),
            XU = EU.nextSibling;
          if (XU == pU) {
            (null === cU || void 0 === cU ? void 0 : cU.breakAfter) && !XU && aU != this.view.contentDOM && this.lineBreak();
            break
          }
          let dU = fa.get(XU);
          (cU && dU ? cU.breakAfter : (cU ? cU.breakAfter : kU(EU)) || kU(XU) && ("BR" != EU.nodeName || (null === cU || void 0 === cU ? void 0 : cU.isWidget())) && this.text.length > UU) && !lE(XU, pU) && this.lineBreak(), EU = XU
        }
        return this.findPointBefore(aU, pU), this
      }
      readTextNode(UU) {
        let pU = UU.nodeValue;
        for (let aU of this.points) aU.node == UU && (aU.pos = this.text.length + Math.min(aU.offset, pU.length));
        for (let aU = 0, EU = this.lineSeparator ? null : /\r\n?|\n/g;;) {
          let cU, XU = -1,
            dU = 1;
          if (this.lineSeparator ? (XU = pU.indexOf(this.lineSeparator, aU), dU = this.lineSeparator.length) : (cU = EU.exec(pU)) && (XU = cU.index, dU = cU[0].length), this.append(pU.slice(aU, XU < 0 ? pU.length : XU)), XU < 0) break;
          if (this.lineBreak(), dU > 1)
            for (let pU of this.points) pU.node == UU && pU.pos > this.text.length && (pU.pos -= dU - 1);
          aU = XU + dU
        }
      }
      readNode(UU) {
        let pU = fa.get(UU),
          aU = pU && pU.overrideDOMText;
        if (null != aU) {
          this.findPointInside(UU, aU.length);
          for (let UU = aU.iter(); !UU.next().done;) UU.lineBreak ? this.lineBreak() : this.append(UU.value)
        } else 3 == UU.nodeType ? this.readTextNode(UU) : "BR" == UU.nodeName ? UU.nextSibling && this.lineBreak() : 1 == UU.nodeType && this.readRange(UU.firstChild, null)
      }
      findPointBefore(UU, pU) {
        for (let aU of this.points) aU.node == UU && UU.childNodes[aU.offset] == pU && (aU.pos = this.text.length)
      }
      findPointInside(UU, pU) {
        for (let aU of this.points)(3 == UU.nodeType ? aU.node == UU : UU.contains(aU.node)) && (aU.pos = this.text.length + (qE(UU, aU.node, aU.offset) ? pU : 0))
      }
    }

    function qE(UU, pU, aU) {
      for (;;) {
        if (!pU || aU < gU(pU)) return !1;
        if (pU == UU) return !0;
        aU = yU(pU) + 1, pU = pU.parentNode
      }
    }

    function lE(UU, pU) {
      let aU;
      for (; UU != pU && UU; UU = UU.nextSibling) {
        let pU = fa.get(UU);
        if (!(null === pU || void 0 === pU ? void 0 : pU.isWidget())) return !1;
        pU && (aU || (aU = [])).push(pU)
      }
      if (aU)
        for (let EU of aU) {
          let UU = EU.overrideDOMText;
          if (null === UU || void 0 === UU ? void 0 : UU.length) return !1
        }
      return !0
    }
    class RE {
      constructor(UU, pU) {
        this.node = UU, this.offset = pU, this.pos = -1
      }
    }
    class FE {
      constructor(UU, pU, aU, cU) {
        this.typeOver = cU, this.bounds = null, this.text = "", this.domChanged = pU > -1;
        let {
          impreciseHead: XU,
          impreciseAnchor: dU
        } = UU.docView, HU = UU.state.selection;
        if (UU.state.readOnly && pU > -1) this.newSel = null;
        else if (pU > -1 && (this.bounds = PE(UU.docView.tile, pU, aU, 0))) {
          let pU = XU || dU ? [] : BE(UU),
            aU = new WE(pU, UU);
          aU.readRange(this.bounds.startDOM, this.bounds.endDOM), this.text = aU.text, this.newSel = uE(pU, this.bounds.from)
        } else {
          let pU = UU.observer.selectionRange,
            aU = XU && XU.node == pU.focusNode && XU.offset == pU.focusOffset || !eU(UU.contentDOM, pU.focusNode) ? HU.main.head : UU.docView.posFromDOM(pU.focusNode, pU.focusOffset),
            cU = dU && dU.node == pU.anchorNode && dU.offset == pU.anchorOffset || !eU(UU.contentDOM, pU.anchorNode) ? HU.main.anchor : UU.docView.posFromDOM(pU.anchorNode, pU.anchorOffset),
            sU = UU.viewport;
          if ((lU.ios || lU.chrome) && HU.main.empty && aU != cU && (sU.from > 0 || sU.to < UU.state.doc.length)) {
            let pU = Math.min(aU, cU),
              EU = Math.max(aU, cU),
              XU = sU.from - pU,
              dU = sU.to - EU;
            0 != XU && 1 != XU && 0 != pU || 0 != dU && -1 != dU && EU != UU.state.doc.length || (aU = 0, cU = UU.state.doc.length)
          }
          if (UU.inputState.composing > -1 && HU.LA.length > 1) this.newSel = HU.replaceRange(EU.n.range(cU, aU));
          else if (UU.lineWrapping && cU == aU && (!HU.main.empty || HU.main.head != aU) && UU.inputState.lastTouchTime > Date.now() - 100) {
            let pU = UU.coordsAtPos(aU, -1),
              cU = 0;
            pU && (cU = UU.inputState.lastTouchY <= pU.bottom ? -1 : 1), this.newSel = EU.n.create([EU.n.cursor(aU, cU)])
          } else this.newSel = EU.n.single(cU, aU)
        }
      }
    }

    function PE(UU, pU, aU, EU) {
      if (UU.isComposite()) {
        let cU = -1,
          XU = -1,
          dU = -1,
          HU = -1;
        for (let sU = 0, hU = EU, DU = EU; sU < UU.children.length; sU++) {
          let EU = UU.children[sU],
            vU = hU + EU.length;
          if (hU < pU && vU > aU) return PE(EU, pU, aU, hU);
          if (vU >= pU && -1 == cU && (cU = sU, XU = hU), hU > aU && EU.dom.parentNode == UU.dom) {
            dU = sU, HU = DU;
            break
          }
          DU = vU, hU = vU + EU.breakAfter
        }
        return {
          from: XU,
          to: HU < 0 ? EU + UU.length : HU,
          startDOM: (cU ? UU.children[cU - 1].dom.nextSibling : null) || UU.dom.firstChild,
          endDOM: dU < UU.children.length && dU >= 0 ? UU.children[dU].dom : null
        }
      }
      return UU.isText() ? {
        from: EU,
        to: EU + UU.length,
        startDOM: UU.dom,
        endDOM: UU.dom.nextSibling
      } : null
    }

    function IE(UU, pU) {
      let aU, {
          newSel: cU
        } = pU,
        {
          state: XU
        } = UU,
        dU = XU.selection.main,
        HU = UU.inputState.lastKeyTime > Date.now() - 100 ? UU.inputState.lastKeyCode : -1;
      if (pU.bounds) {
        let {
          from: UU,
          to: cU
        } = pU.bounds, sU = dU.from, hU = null;
        (8 === HU || lU.android && pU.text.length < cU - UU) && (sU = dU.to, hU = "end");
        let DU, vU, AU = XU.doc.sliceString(UU, cU, fE);
        !dU.empty && dU.from >= UU && dU.to <= cU && (pU.typeOver || AU != pU.text) && AU.slice(0, dU.from - UU) == pU.text.slice(0, dU.from - UU) && AU.slice(dU.to - UU) == pU.text.slice(DU = pU.text.length - (AU.length - (dU.to - UU))) ? aU = {
          from: dU.from,
          to: dU.to,
          insert: EU.T.of(pU.text.slice(dU.from - UU, DU).split(fE))
        } : (vU = zE(AU, pU.text, sU - UU, hU)) && (lU.chrome && 13 == HU && vU.toB == vU.from + 2 && pU.text.slice(vU.from, vU.toB) == fE + fE && vU.toB--, aU = {
          from: UU + vU.from,
          to: UU + vU.toA,
          insert: EU.T.of(pU.text.slice(vU.from, vU.toB).split(fE))
        })
      } else cU && (!UU.hasFocus && XU.facet(aa) || YE(cU, dU)) && (cU = null);
      if (!aU && !cU) return !1;
      if ((lU.mac || lU.android) && aU && aU.from == aU.to && aU.from == dU.head - 1 && /^\. ?$/.test(aU.insert.toString()) && "off" == UU.contentDOM.getAttribute("autocorrect") ? (cU && 2 == aU.insert.length && (cU = EU.n.single(cU.main.anchor - 1, cU.main.head - 1)), aU = {
          from: aU.from,
          to: aU.to,
          insert: EU.T.of([aU.insert.toString().replace(".", " ")])
        }) : XU.doc.lineAt(dU.from).to < dU.to && UU.docView.lineHasWidget(dU.to) && UU.inputState.insertingTextAt > Date.now() - 50 ? aU = {
          from: dU.from,
          to: dU.to,
          insert: XU.toText(UU.inputState.insertingText)
        } : lU.chrome && aU && aU.from == aU.to && aU.from == dU.head && "\n " == aU.insert.toString() && UU.lineWrapping && (cU && (cU = EU.n.single(cU.main.anchor - 1, cU.main.head - 1)), aU = {
          from: dU.from,
          to: dU.to,
          insert: EU.T.of([" "])
        }), aU) return ZE(UU, aU, cU, HU);
      if (cU && !YE(cU, dU)) {
        let pU = !1,
          aU = "select";
        return UU.inputState.lastSelectionTime > Date.now() - 50 && ("select" == UU.inputState.lastSelectionOrigin && (pU = !0), aU = UU.inputState.lastSelectionOrigin, "select.pointer" == aU && (cU = VE(XU.facet(Aa).map((pU => pU(UU))), cU))), UU.dispatch({
          selection: cU,
          scrollIntoView: pU,
          userEvent: aU
        }), !0
      }
      return !1
    }

    function ZE(UU, pU, aU) {
      let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1;
      if (lU.ios && UU.inputState.flushIOSKey(pU)) return !0;
      let cU = UU.state.selection.main;
      if (lU.android && (pU.to == cU.to && (pU.from == cU.from || pU.from == cU.from - 1 && " " == UU.state.sliceDoc(pU.from, cU.from)) && 1 == pU.insert.length && 2 == pU.insert.lines && Hp(UU.contentDOM, "Enter", 13) || (pU.from == cU.from - 1 && pU.to == cU.to && 0 == pU.insert.length || 8 == EU && pU.insert.length < pU.to - pU.from && pU.to > cU.head) && Hp(UU.contentDOM, "Backspace", 8) || pU.from == cU.from && pU.to == cU.to + 1 && 0 == pU.insert.length && Hp(UU.contentDOM, "Delete", 46))) return !0;
      let XU, dU = pU.insert.toString();
      UU.inputState.composing >= 0 && UU.inputState.composing++;
      let HU = () => XU || (XU = xE(UU, pU, aU));
      return UU.state.facet(tp).some((aU => aU(UU, pU.from, pU.to, dU, HU))) || UU.dispatch(HU()), !0
    }

    function xE(UU, pU, aU) {
      let cU, XU = UU.state,
        dU = XU.selection.main,
        HU = -1;
      if (pU.from == pU.to && pU.from < dU.from || pU.from > dU.to) {
        let aU = pU.from < dU.from ? -1 : 1,
          EU = aU < 0 ? dU.from : dU.to,
          cU = KE(XU.facet(Aa).map((pU => pU(UU))), EU, aU);
        pU.from == cU && (HU = cU)
      }
      if (HU > -1) cU = {
        changes: pU,
        selection: EU.n.cursor(pU.from + pU.insert.length, -1)
      };
      else if (pU.from >= dU.from && pU.to <= dU.to && pU.to - pU.from >= (dU.to - dU.from) / 3 && (!aU || aU.main.empty && aU.main.from == pU.from + pU.insert.length) && UU.inputState.composing < 0) {
        let aU = dU.from < pU.from ? XU.sliceDoc(dU.from, pU.from) : "",
          EU = dU.to > pU.to ? XU.sliceDoc(pU.to, dU.to) : "";
        cU = XU.replaceSelection(UU.state.toText(aU + pU.insert.sliceString(0, void 0, UU.state.lineBreak) + EU))
      } else {
        let HU = XU.changes(pU),
          sU = aU && aU.main.to <= HU.newLength ? aU.main : void 0;
        if (XU.selection.LA.length > 1 && (UU.inputState.composing >= 0 || UU.inputState.compositionPendingChange) && pU.to <= dU.to + 10 && pU.to >= dU.to - 10) {
          let hU, DU = UU.state.sliceDoc(pU.from, pU.to),
            vU = aU && wa(UU, aU.main.head);
          if (vU) {
            let UU = pU.insert.length - (pU.to - pU.from);
            hU = {
              from: vU.from,
              to: vU.to - UU
            }
          } else hU = UU.state.doc.lineAt(dU.head);
          let AU = dU.to - pU.to;
          cU = XU.changeByRange((aU => {
            if (aU.from == dU.from && aU.to == dU.to) return {
              changes: HU,
              range: sU || aU.map(HU)
            };
            let cU = aU.to - AU,
              vU = cU - DU.length;
            if (UU.state.sliceDoc(vU, cU) != DU || cU >= hU.from && vU <= hU.to) return {
              range: aU
            };
            let nU = XU.changes({
                from: vU,
                to: cU,
                insert: pU.insert
              }),
              MU = aU.to - dU.to;
            return {
              changes: nU,
              range: sU ? EU.n.range(Math.max(0, sU.anchor + MU), Math.max(0, sU.head + MU)) : aU.map(nU)
            }
          }))
        } else cU = {
          changes: HU,
          selection: sU && XU.selection.replaceRange(sU)
        }
      }
      let sU = "input.type";
      return (UU.composing || UU.inputState.compositionPendingChange && UU.inputState.compositionEndedAt > Date.now() - 50) && (UU.inputState.compositionPendingChange = !1, sU += ".compose", UU.inputState.compositionFirstChange && (sU += ".start", UU.inputState.compositionFirstChange = !1)), XU.update(cU, {
        userEvent: sU,
        scrollIntoView: !0
      })
    }

    function zE(UU, pU, aU, EU) {
      let cU = Math.min(UU.length, pU.length),
        XU = 0;
      for (; XU < cU && UU.charCodeAt(XU) == pU.charCodeAt(XU);) XU++;
      if (XU == cU && UU.length == pU.length) return null;
      let dU = UU.length,
        HU = pU.length;
      for (; dU > 0 && HU > 0 && UU.charCodeAt(dU - 1) == pU.charCodeAt(HU - 1);) dU--, HU--;
      if ("end" == EU) {
        aU -= dU + Math.max(0, XU - Math.min(dU, HU)) - XU
      }
      if (dU < XU && UU.length < pU.length) {
        XU -= aU <= XU && aU >= dU ? XU - aU : 0, HU = XU + (HU - dU), dU = XU
      } else if (HU < XU) {
        XU -= aU <= XU && aU >= HU ? XU - aU : 0, dU = XU + (dU - HU), HU = XU
      }
      return {
        from: XU,
        toA: dU,
        toB: HU
      }
    }

    function BE(UU) {
      let pU = [];
      if (UU.root.activeElement != UU.contentDOM) return pU;
      let {
        anchorNode: aU,
        anchorOffset: EU,
        focusNode: cU,
        focusOffset: XU
      } = UU.observer.selectionRange;
      return aU && (pU.push(new RE(aU, EU)), cU == aU && XU == EU || pU.push(new RE(cU, XU))), pU
    }

    function uE(UU, pU) {
      if (0 == UU.length) return null;
      let aU = UU[0].pos,
        cU = 2 == UU.length ? UU[1].pos : aU;
      return aU > -1 && cU > -1 ? EU.n.single(aU + pU, cU + pU) : null
    }

    function YE(UU, pU) {
      return pU.head == UU.main.head && pU.anchor == UU.main.anchor
    }
    class NE {
      setSelectionOrigin(UU) {
        this.lastSelectionOrigin = UU, this.lastSelectionTime = Date.now()
      }
      constructor(UU) {
        this.view = UU, this.lastKeyCode = 0, this.lastKeyTime = 0, this.lastTouchTime = 0, this.lastTouchX = 0, this.lastTouchY = 0, this.lastFocusTime = 0, this.lastScrollTop = 0, this.lastScrollLeft = 0, this.lastWheelEvent = 0, this.pendingIOSKey = void 0, this.tabFocusMode = -1, this.lastSelectionOrigin = null, this.lastSelectionTime = 0, this.lastContextMenu = 0, this.scrollHandlers = [], this.handlers = Object.create(null), this.composing = -1, this.compositionFirstChange = null, this.compositionEndedAt = 0, this.compositionPendingKey = !1, this.compositionPendingChange = !1, this.insertingText = "", this.insertingTextAt = 0, this.mouseSelection = null, this.draggedContent = null, this.handleEvent = this.handleEvent.bind(this), this.notifiedFocused = UU.hasFocus, lU.safari && UU.contentDOM.addEventListener("input", (() => null)), lU.gecko && bc(UU.contentDOM.ownerDocument)
      }
      handleEvent(UU) {
        kE(this.view, UU) && !this.ignoreDuringComposition(UU) && ("keydown" == UU.type && this.keydown(UU) || (0 != this.view.updateState ? Promise.resolve().then((() => this.runHandlers(UU.type, UU))) : this.runHandlers(UU.type, UU)))
      }
      runHandlers(UU, pU) {
        let aU = this.handlers[UU];
        if (aU) {
          for (let UU of aU.observers) UU(this.view, pU);
          for (let UU of aU.handlers) {
            if (pU.defaultPrevented) break;
            if (UU(this.view, pU)) {
              pU.preventDefault();
              break
            }
          }
        }
      }
      ensureHandlers(UU) {
        let pU = GE(UU),
          aU = this.handlers,
          EU = this.view.contentDOM;
        for (let cU in pU)
          if ("scroll" != cU) {
            let UU = !pU[cU].handlers.length,
              XU = aU[cU];
            XU && UU != !XU.handlers.length && (EU.removeEventListener(cU, this.handleEvent), XU = null), XU || EU.addEventListener(cU, this.handleEvent, {
              passive: UU
            })
          } for (let cU in aU) "scroll" == cU || pU[cU] || EU.removeEventListener(cU, this.handleEvent);
        this.handlers = pU
      }
      keydown(UU) {
        if (this.lastKeyCode = UU.keyCode, this.lastKeyTime = Date.now(), 9 == UU.keyCode && this.tabFocusMode > -1 && (!this.tabFocusMode || Date.now() <= this.tabFocusMode)) return !0;
        if (this.tabFocusMode > 0 && 27 != UU.keyCode && jE.indexOf(UU.keyCode) < 0 && (this.tabFocusMode = -1), lU.android && lU.chrome && !UU.synthetic && (13 == UU.keyCode || 8 == UU.keyCode)) return this.view.observer.delayAndroidKey(UU.key, UU.keyCode), !0;
        let pU;
        return !lU.ios || UU.synthetic || UU.altKey || UU.metaKey || UU.shiftKey || !((pU = SE.find((pU => pU.keyCode == UU.keyCode))) && !UU.ctrlKey || iE.indexOf(UU.key) > -1 && UU.ctrlKey) ? (229 != UU.keyCode && this.view.observer.forceFlush(), !1) : (this.pendingIOSKey = pU || UU, setTimeout((() => this.flushIOSKey()), 250), !0)
      }
      flushIOSKey(UU) {
        let pU = this.pendingIOSKey;
        return !!pU && (!("Enter" == pU.key && UU && UU.from < UU.to && /^\S+$/.test(UU.insert.toString())) && (this.pendingIOSKey = void 0, Hp(this.view.contentDOM, pU.key, pU.keyCode, pU instanceof KeyboardEvent ? pU : void 0)))
      }
      ignoreDuringComposition(UU) {
        return !(!/^key/.test(UU.type) || UU.synthetic) && (this.composing > 0 || !!(lU.safari && !lU.ios && this.compositionPendingKey && Date.now() - this.compositionEndedAt < 100) && (this.compositionPendingKey = !1, !0))
      }
      startMouseSelection(UU) {
        this.mouseSelection && this.mouseSelection.destroy(), this.mouseSelection = UU
      }
      update(UU) {
        this.view.observer.update(UU), this.mouseSelection && this.mouseSelection.update(UU), this.draggedContent && UU.docChanged && (this.draggedContent = this.draggedContent.map(UU.changes)), UU.transactions.length && (this.lastKeyCode = this.lastSelectionTime = 0)
      }
      destroy() {
        this.mouseSelection && this.mouseSelection.destroy()
      }
    }

    function LE(UU, pU) {
      return (aU, EU) => {
        try {
          return pU.call(UU, EU, aU)
        } catch (cU) {
          pa(aU.state, cU)
        }
      }
    }

    function GE(UU) {
      let pU = Object.create(null);

      function aU(UU) {
        return pU[UU] || (pU[UU] = {
          observers: [],
          handlers: []
        })
      }
      for (let EU of UU) {
        let UU = EU.spec,
          pU = UU && UU.plugin.domEventHandlers,
          cU = UU && UU.plugin.domEventObservers;
        if (pU)
          for (let XU in pU) {
            let UU = pU[XU];
            UU && aU(XU).handlers.push(LE(EU.value, UU))
          }
        if (cU)
          for (let XU in cU) {
            let UU = cU[XU];
            UU && aU(XU).observers.push(LE(EU.value, UU))
          }
      }
      for (let EU in oE) aU(EU).handlers.push(oE[EU]);
      for (let EU in gE) aU(EU).observers.push(gE[EU]);
      return pU
    }
    const SE = [{
        key: "Backspace",
        keyCode: 8,
        inputType: "deleteContentBackward"
      }, {
        key: "Enter",
        keyCode: 13,
        inputType: "insertParagraph"
      }, {
        key: "Enter",
        keyCode: 13,
        inputType: "insertLineBreak"
      }, {
        key: "Delete",
        keyCode: 46,
        inputType: "deleteContentForward"
      }],
      iE = "dthko",
      jE = [16, 17, 18, 20, 91, 92, 224, 225];

    function eE(UU) {
      return .7 * Math.max(0, UU) + 8
    }
    class QE {
      constructor(UU, pU, aU, cU) {
        this.view = UU, this.startEvent = pU, this.style = aU, this.mustSelect = cU, this.scrollSpeed = {
          x: 0,
          y: 0
        }, this.scrolling = -1, this.lastEvent = pU, this.scrollParents = pp(UU.contentDOM), this.atoms = UU.state.facet(Aa).map((pU => pU(UU)));
        let XU = UU.contentDOM.ownerDocument;
        XU.addEventListener("mousemove", this.move = this.move.bind(this)), XU.addEventListener("mouseup", this.up = this.up.bind(this)), this.extend = pU.shiftKey, this.multiple = UU.state.facet(EU.o.allowMultipleSelections) && tE(UU, pU), this.dragging = !(!yE(UU, pU) || 1 != dc(pU)) && null
      }
      start(UU) {
        !1 === this.dragging && this.select(UU)
      }
      move(UU) {
        if (0 == UU.buttons) return this.destroy();
        if (this.dragging || null == this.dragging && (pU = this.startEvent, aU = UU, Math.max(Math.abs(pU.clientX - aU.clientX), Math.abs(pU.clientY - aU.clientY)) < 10)) return;
        var pU, aU;
        this.select(this.lastEvent = UU);
        let EU = 0,
          cU = 0,
          XU = 0,
          dU = 0,
          HU = this.view.win.innerWidth,
          sU = this.view.win.innerHeight;
        this.scrollParents.x && ({
          left: XU,
          right: HU
        } = this.scrollParents.x.getBoundingClientRect()), this.scrollParents.y && ({
          top: dU,
          bottom: sU
        } = this.scrollParents.y.getBoundingClientRect());
        let hU = Va(this.view);
        UU.clientX - hU.left <= XU + 6 ? EU = -eE(XU - UU.clientX) : UU.clientX + hU.right >= HU - 6 && (EU = eE(UU.clientX - HU)), UU.clientY - hU.top <= dU + 6 ? cU = -eE(dU - UU.clientY) : UU.clientY + hU.bottom >= sU - 6 && (cU = eE(UU.clientY - sU)), this.setScrollSpeed(EU, cU)
      }
      up(UU) {
        null == this.dragging && this.select(this.lastEvent), this.dragging || UU.preventDefault(), this.destroy()
      }
      destroy() {
        this.setScrollSpeed(0, 0);
        let UU = this.view.contentDOM.ownerDocument;
        UU.removeEventListener("mousemove", this.move), UU.removeEventListener("mouseup", this.up), this.view.inputState.mouseSelection = this.view.inputState.draggedContent = null
      }
      setScrollSpeed(UU, pU) {
        this.scrollSpeed = {
          x: UU,
          y: pU
        }, UU || pU ? this.scrolling < 0 && (this.scrolling = setInterval((() => this.scroll()), 50)) : this.scrolling > -1 && (clearInterval(this.scrolling), this.scrolling = -1)
      }
      scroll() {
        let {
          x: UU,
          y: pU
        } = this.scrollSpeed;
        UU && this.scrollParents.x && (this.scrollParents.x.scrollLeft += UU, UU = 0), pU && this.scrollParents.y && (this.scrollParents.y.scrollTop += pU, pU = 0), (UU || pU) && this.view.win.scrollBy(UU, pU), !1 === this.dragging && this.select(this.lastEvent)
      }
      select(UU) {
        let {
          view: pU
        } = this, aU = VE(this.atoms, this.style.get(UU, this.extend, this.multiple));
        !this.mustSelect && aU.eq(pU.state.selection, !1 === this.dragging) || this.view.dispatch({
          selection: aU,
          userEvent: "select.pointer"
        }), this.mustSelect = !1
      }
      update(UU) {
        UU.transactions.some((UU => UU.isUserEvent("input.type"))) ? this.destroy() : this.style.update(UU) && setTimeout((() => this.select(this.lastEvent)), 20)
      }
    }

    function tE(UU, pU) {
      let aU = UU.state.facet(Sp);
      return aU.length ? aU[0](pU) : lU.mac ? pU.metaKey : pU.ctrlKey
    }

    function JE(UU, pU) {
      let aU = UU.state.facet(ip);
      return aU.length ? aU[0](pU) : lU.mac ? !pU.altKey : !pU.ctrlKey
    }

    function yE(UU, pU) {
      let {
        main: aU
      } = UU.state.selection;
      if (aU.empty) return !1;
      let EU = jU(UU.root);
      if (!EU || 0 == EU.rangeCount) return !0;
      let cU = EU.getRangeAt(0).getClientRects();
      for (let XU = 0; XU < cU.length; XU++) {
        let UU = cU[XU];
        if (UU.left <= pU.clientX && UU.right >= pU.clientX && UU.top <= pU.clientY && UU.bottom >= pU.clientY) return !0
      }
      return !1
    }

    function kE(UU, pU) {
      if (!pU.bubbles) return !0;
      if (pU.defaultPrevented) return !1;
      for (let aU, EU = pU.target; EU != UU.contentDOM; EU = EU.parentNode)
        if (!EU || 11 == EU.nodeType || (aU = fa.get(EU)) && aU.isWidget() && !aU.isHidden && aU.widget.ignoreEvent(pU)) return !1;
      return !0
    }
    const oE = Object.create(null),
      gE = Object.create(null),
      mE = lU.ie && lU.ie_version < 15 || lU.ios && lU.webkit_version < 604;

    function wE(UU) {
      let pU = UU.dom.parentNode;
      if (!pU) return;
      let aU = pU.appendChild(document.createElement("textarea"));
      aU.style.cssText = "position: fixed; left: -10000px; top: 10px", aU.focus(), setTimeout((() => {
        UU.focus(), aU.remove(), Uc(UU, aU.value)
      }), 50)
    }

    function OE(UU, pU, aU) {
      for (let EU of UU.facet(pU)) aU = EU(aU, UU);
      return aU
    }

    function Uc(UU, pU) {
      pU = OE(UU.state, yp, pU);
      let aU, {
          state: cU
        } = UU,
        XU = 1,
        dU = cU.toText(pU),
        HU = dU.lines == cU.selection.LA.length;
      if (null != Ac && cU.selection.LA.every((UU => UU.empty)) && Ac == dU.toString()) {
        let UU = -1;
        aU = cU.changeByRange((aU => {
          let sU = cU.doc.lineAt(aU.from);
          if (sU.from == UU) return {
            range: aU
          };
          UU = sU.from;
          let hU = cU.toText((HU ? dU.line(XU++).text : pU) + cU.lineBreak);
          return {
            changes: {
              from: sU.from,
              insert: hU
            },
            range: EU.n.cursor(aU.from + hU.length)
          }
        }))
      } else aU = HU ? cU.changeByRange((UU => {
        let pU = dU.line(XU++);
        return {
          changes: {
            from: UU.from,
            to: UU.to,
            insert: pU.text
          },
          range: EU.n.cursor(UU.from + pU.length)
        }
      })) : cU.replaceSelection(dU);
      UU.dispatch(aU, {
        userEvent: "input.paste",
        scrollIntoView: !0
      })
    }

    function pc(UU, pU, aU, cU) {
      if (1 == cU) return EU.n.cursor(pU, aU);
      if (2 == cU) return sE(UU.state, pU, aU);
      {
        let cU = UU.docView.lineAt(pU, aU),
          XU = UU.state.doc.lineAt(cU ? cU.posAtEnd : pU),
          dU = cU ? cU.posAtStart : XU.from,
          HU = cU ? cU.posAtEnd : XU.to;
        return HU < UU.state.doc.length && HU == XU.to && HU++, EU.n.range(dU, HU)
      }
    }
    gE.scroll = UU => {
      UU.inputState.lastScrollTop = UU.scrollDOM.scrollTop, UU.inputState.lastScrollLeft = UU.scrollDOM.scrollLeft
    }, gE.wheel = gE.mousewheel = UU => {
      UU.inputState.lastWheelEvent = Date.now()
    }, oE.keydown = (UU, pU) => (UU.inputState.setSelectionOrigin("select"), 27 == pU.keyCode && 0 != UU.inputState.tabFocusMode && (UU.inputState.tabFocusMode = Date.now() + 2e3), !1), gE.touchstart = (UU, pU) => {
      let aU = UU.inputState,
        EU = pU.targetTouches[0];
      aU.lastTouchTime = Date.now(), EU && (aU.lastTouchX = EU.clientX, aU.lastTouchY = EU.clientY), aU.setSelectionOrigin("select.pointer")
    }, gE.touchmove = UU => {
      UU.inputState.setSelectionOrigin("select.pointer")
    }, oE.mousedown = (UU, pU) => {
      if (UU.observer.flush(), UU.inputState.lastTouchTime > Date.now() - 2e3) return !1;
      let aU = null;
      for (let EU of UU.state.facet(jp))
        if (aU = EU(UU, pU), aU) break;
      if (aU || 0 != pU.button || (aU = Hc(UU, pU)), aU) {
        let EU = !UU.hasFocus;
        UU.inputState.startMouseSelection(new QE(UU, pU, aU, EU)), EU && UU.observer.ignore((() => {
          Xp(UU.contentDOM);
          let pU = UU.root.activeElement;
          pU && !pU.contains(UU.contentDOM) && pU.blur()
        }));
        let cU = UU.inputState.mouseSelection;
        if (cU) return cU.start(pU), !1 === cU.dragging
      } else UU.inputState.setSelectionOrigin("select.pointer");
      return !1
    };
    const ac = lU.ie && lU.ie_version <= 11;
    let Ec = null,
      cc = 0,
      Xc = 0;

    function dc(UU) {
      if (!ac) return UU.detail;
      let pU = Ec,
        aU = Xc;
      return Ec = UU, Xc = Date.now(), cc = !pU || aU > Date.now() - 400 && Math.abs(pU.clientX - UU.clientX) < 2 && Math.abs(pU.clientY - UU.clientY) < 2 ? (cc + 1) % 3 : 1
    }

    function Hc(UU, pU) {
      let aU = UU.posAndSideAtCoords({
          x: pU.clientX,
          y: pU.clientY
        }, !1),
        cU = dc(pU),
        XU = UU.state.selection;
      return {
        update(UU) {
          UU.docChanged && (aU.pos = UU.changes.mapPos(aU.pos), XU = XU.map(UU.changes))
        },
        get(pU, dU, HU) {
          let sU, hU = UU.posAndSideAtCoords({
              x: pU.clientX,
              y: pU.clientY
            }, !1),
            DU = pc(UU, hU.pos, hU.assoc, cU);
          if (aU.pos != hU.pos && !dU) {
            let pU = pc(UU, aU.pos, aU.assoc, cU),
              XU = Math.min(pU.from, DU.from),
              dU = Math.max(pU.to, DU.to);
            DU = XU < DU.from ? EU.n.range(XU, dU, DU.assoc) : EU.n.range(dU, XU, DU.assoc)
          }
          return dU ? XU.replaceRange(XU.main.extend(DU.from, DU.to, DU.assoc)) : HU && 1 == cU && XU.LA.length > 1 && (sU = sc(XU, hU.pos)) ? sU : HU ? XU.addRange(DU) : EU.n.create([DU])
        }
      }
    }

    function sc(UU, pU) {
      for (let aU = 0; aU < UU.LA.length; aU++) {
        let {
          from: cU,
          to: XU
        } = UU.LA[aU];
        if (cU <= pU && XU >= pU) return EU.n.create(UU.LA.slice(0, aU).concat(UU.LA.slice(aU + 1)), UU.mainIndex == aU ? 0 : UU.mainIndex - (UU.mainIndex > aU ? 1 : 0))
      }
      return null
    }

    function hc(UU, pU, aU, EU) {
      if (!(aU = OE(UU.state, yp, aU))) return;
      let cU = UU.posAtCoords({
          x: pU.clientX,
          y: pU.clientY
        }, !1),
        {
          draggedContent: XU
        } = UU.inputState,
        dU = EU && XU && JE(UU, pU) ? {
          from: XU.from,
          to: XU.to
        } : null,
        HU = {
          from: cU,
          insert: aU
        },
        sU = UU.state.changes(dU ? [dU, HU] : HU);
      UU.focus(), UU.dispatch({
        changes: sU,
        selection: {
          anchor: sU.mapPos(cU, -1),
          head: sU.mapPos(cU, 1)
        },
        userEvent: dU ? "move.drop" : "input.drop"
      }), UU.inputState.draggedContent = null
    }

    function Dc(UU, pU) {
      let aU = UU.dom.parentNode;
      if (!aU) return;
      let EU = aU.appendChild(document.createElement("textarea"));
      EU.style.cssText = "position: fixed; left: -10000px; top: 10px", EU.value = pU, EU.focus(), EU.selectionEnd = pU.length, EU.selectionStart = 0, setTimeout((() => {
        EU.remove(), UU.focus()
      }), 50)
    }

    function vc(UU) {
      let pU = [],
        aU = [],
        EU = !1;
      for (let cU of UU.selection.LA) cU.empty || (pU.push(UU.sliceDoc(cU.from, cU.to)), aU.push(cU));
      if (!pU.length) {
        let cU = -1;
        for (let {
            from: EU
          }
          of UU.selection.LA) {
          let XU = UU.doc.lineAt(EU);
          XU.number > cU && (pU.push(XU.text), aU.push({
            from: XU.from,
            to: Math.min(UU.doc.length, XU.to + 1)
          })), cU = XU.number
        }
        EU = !0
      }
      return {
        text: OE(UU, kp, pU.join(UU.lineBreak)),
        LA: aU,
        linewise: EU
      }
    }
    oE.dragstart = (UU, pU) => {
      let {
        selection: {
          main: aU
        }
      } = UU.state;
      if (pU.target.draggable) {
        let cU = UU.docView.tile.nearest(pU.target);
        if (cU && cU.isWidget()) {
          let UU = cU.posAtStart,
            pU = UU + cU.length;
          (UU >= aU.to || pU <= aU.from) && (aU = EU.n.range(UU, pU))
        }
      }
      let {
        inputState: cU
      } = UU;
      return cU.mouseSelection && (cU.mouseSelection.dragging = !0), cU.draggedContent = aU, pU.dataTransfer && (pU.dataTransfer.setData("Text", OE(UU.state, kp, UU.state.sliceDoc(aU.from, aU.to))), pU.dataTransfer.effectAllowed = "copyMove"), !1
    }, oE.dragend = UU => (UU.inputState.draggedContent = null, !1), oE.drop = (UU, pU) => {
      if (!pU.dataTransfer) return !1;
      if (UU.state.readOnly) return !0;
      let aU = pU.dataTransfer.files;
      if (aU && aU.length) {
        let EU = Array(aU.length),
          cU = 0,
          XU = () => {
            ++cU == aU.length && hc(UU, pU, EU.filter((UU => null != UU)).join(UU.state.lineBreak), !1)
          };
        for (let UU = 0; UU < aU.length; UU++) {
          let pU = new FileReader;
          pU.onerror = XU, pU.onload = () => {
            /[\x00-\x08\x0e-\x1f]{2}/.test(pU.result) || (EU[UU] = pU.result), XU()
          }, pU.readAsText(aU[UU])
        }
        return !0
      } {
        let aU = pU.dataTransfer.getData("Text");
        if (aU) return hc(UU, pU, aU, !0), !0
      }
      return !1
    }, oE.paste = (UU, pU) => {
      if (UU.state.readOnly) return !0;
      UU.observer.flush();
      let aU = mE ? null : pU.clipboardData;
      return aU ? (Uc(UU, aU.getData("text/plain") || aU.getData("text/uri-list")), !0) : (wE(UU), !1)
    };
    let Ac = null;
    oE.copy = oE.cut = (UU, pU) => {
      if (!QU(UU.contentDOM, UU.observer.selectionRange)) return !1;
      let {
        text: aU,
        LA: EU,
        linewise: cU
      } = vc(UU.state);
      if (!aU && !cU) return !1;
      Ac = cU ? aU : null, "cut" != pU.type || UU.state.readOnly || UU.dispatch({
        changes: EU,
        scrollIntoView: !0,
        userEvent: "delete.cut"
      });
      let XU = mE ? null : pU.clipboardData;
      return XU ? (XU.clearData(), XU.setData("text/plain", aU), !0) : (Dc(UU, aU), !1)
    };
    const nc = EU.c.define();

    function Mc(UU, pU) {
      let aU = [];
      for (let EU of UU.facet(Jp)) {
        let cU = EU(UU, pU);
        cU && aU.push(cU)
      }
      return aU.length ? UU.update({
        effects: aU,
        annotations: nc.of(!0)
      }) : null
    }

    function Kc(UU) {
      setTimeout((() => {
        let pU = UU.hasFocus;
        if (pU != UU.inputState.notifiedFocused) {
          let aU = Mc(UU.state, pU);
          aU ? UU.dispatch(aU) : UU.update([])
        }
      }), 10)
    }
    gE.focus = UU => {
      UU.inputState.lastFocusTime = Date.now(), UU.scrollDOM.scrollTop || !UU.inputState.lastScrollTop && !UU.inputState.lastScrollLeft || (UU.scrollDOM.scrollTop = UU.inputState.lastScrollTop, UU.scrollDOM.scrollLeft = UU.inputState.lastScrollLeft), Kc(UU)
    }, gE.blur = UU => {
      UU.observer.clearSelectionRange(), Kc(UU)
    }, gE.compositionstart = gE.compositionupdate = UU => {
      UU.observer.editContext || (null == UU.inputState.compositionFirstChange && (UU.inputState.compositionFirstChange = !0), UU.inputState.composing < 0 && (UU.inputState.composing = 0))
    }, gE.compositionend = UU => {
      UU.observer.editContext || (UU.inputState.composing = -1, UU.inputState.compositionEndedAt = Date.now(), UU.inputState.compositionPendingKey = !0, UU.inputState.compositionPendingChange = UU.observer.pendingRecords().length > 0, UU.inputState.compositionFirstChange = null, lU.chrome && lU.android ? UU.observer.flushSoon() : UU.inputState.compositionPendingChange ? Promise.resolve().then((() => UU.observer.flush())) : setTimeout((() => {
        UU.inputState.composing < 0 && UU.docView.hasComposition && UU.update([])
      }), 50))
    }, gE.contextmenu = UU => {
      UU.inputState.lastContextMenu = Date.now()
    }, oE.beforeinput = (UU, pU) => {
      var aU, EU;
      if ("insertText" != pU.inputType && "insertCompositionText" != pU.inputType || (UU.inputState.insertingText = pU.data, UU.inputState.insertingTextAt = Date.now()), "insertReplacementText" == pU.inputType && UU.observer.editContext) {
        let EU = null === (aU = pU.dataTransfer) || void 0 === aU ? void 0 : aU.getData("text/plain"),
          cU = pU.getTargetRanges();
        if (EU && cU.length) {
          let pU = cU[0],
            aU = UU.posAtDOM(pU.startContainer, pU.startOffset),
            XU = UU.posAtDOM(pU.endContainer, pU.endOffset);
          return ZE(UU, {
            from: aU,
            to: XU,
            insert: UU.state.toText(EU)
          }, null), !0
        }
      }
      let cU;
      if (lU.chrome && lU.android && (cU = SE.find((UU => UU.inputType == pU.inputType))) && (UU.observer.delayAndroidKey(cU.key, cU.keyCode), "Backspace" == cU.key || "Delete" == cU.key)) {
        let pU = (null === (EU = window.visualViewport) || void 0 === EU ? void 0 : EU.height) || 0;
        setTimeout((() => {
          var aU;
          ((null === (aU = window.visualViewport) || void 0 === aU ? void 0 : aU.height) || 0) > pU + 10 && UU.hasFocus && (UU.contentDOM.blur(), UU.focus())
        }), 100)
      }
      return lU.ios && "deleteContentForward" == pU.inputType && UU.observer.flushSoon(), lU.safari && "insertText" == pU.inputType && UU.inputState.composing >= 0 && setTimeout((() => gE.compositionend(UU, pU)), 20), !1
    };
    const Vc = new Set;

    function bc(UU) {
      Vc.has(UU) || (Vc.add(UU), UU.addEventListener("copy", (() => {})), UU.addEventListener("cut", (() => {})))
    }
    const Cc = ["pre-wrap", "normal", "pre-line", "break-spaces"];
    let rc = !1;

    function Tc() {
      rc = !1
    }
    class fc {
      constructor(UU) {
        this.lineWrapping = UU, this.doc = EU.T.empty, this.heightSamples = {}, this.lineHeight = 14, this.charWidth = 7, this.textHeight = 14, this.lineLength = 30
      }
      heightForGap(UU, pU) {
        let aU = this.doc.lineAt(pU).number - this.doc.lineAt(UU).number + 1;
        return this.lineWrapping && (aU += Math.max(0, Math.ceil((pU - UU - aU * this.lineLength * .5) / this.lineLength))), this.lineHeight * aU
      }
      heightForLine(UU) {
        if (!this.lineWrapping) return this.lineHeight;
        return (1 + Math.max(0, Math.ceil((UU - this.lineLength) / Math.max(1, this.lineLength - 5)))) * this.lineHeight
      }
      setDoc(UU) {
        return this.doc = UU, this
      }
      mustRefreshForWrapping(UU) {
        return Cc.indexOf(UU) > -1 != this.lineWrapping
      }
      mustRefreshForHeights(UU) {
        let pU = !1;
        for (let aU = 0; aU < UU.length; aU++) {
          let EU = UU[aU];
          EU < 0 ? aU++ : this.heightSamples[Math.floor(10 * EU)] || (pU = !0, this.heightSamples[Math.floor(10 * EU)] = !0)
        }
        return pU
      }
      refresh(UU, pU, aU, EU, cU, XU) {
        let dU = Cc.indexOf(UU) > -1,
          HU = Math.abs(pU - this.lineHeight) > .3 || this.lineWrapping != dU || Math.abs(aU - this.charWidth) > .1;
        if (this.lineWrapping = dU, this.lineHeight = pU, this.charWidth = aU, this.textHeight = EU, this.lineLength = cU, HU) {
          this.heightSamples = {};
          for (let UU = 0; UU < XU.length; UU++) {
            let pU = XU[UU];
            pU < 0 ? UU++ : this.heightSamples[Math.floor(10 * pU)] = !0
          }
        }
        return HU
      }
    }
    class Wc {
      constructor(UU, pU) {
        this.from = UU, this.heights = pU, this.index = 0
      }
      get more() {
        return this.index < this.heights.length
      }
    }
    class qc {
      constructor(UU, pU, aU, EU, cU) {
        this.from = UU, this.length = pU, this.top = aU, this.height = EU, this._content = cU
      }
      get type() {
        return "number" == typeof this._content ? BU.Text : Array.isArray(this._content) ? this._content : this._content.type
      }
      get to() {
        return this.from + this.length
      }
      get bottom() {
        return this.top + this.height
      }
      get widget() {
        return this._content instanceof LU ? this._content.widget : null
      }
      get widgetLineBreaks() {
        return "number" == typeof this._content ? this._content : 0
      }
      join(UU) {
        let pU = (Array.isArray(this._content) ? this._content : [this]).concat(Array.isArray(UU._content) ? UU._content : [UU]);
        return new qc(this.from, this.length + UU.length, this.top, this.height + UU.height, pU)
      }
    }
    var lc = function(UU) {
      return UU[UU.ByPos = 0] = "ByPos", UU[UU.ByHeight = 1] = "ByHeight", UU[UU.ByPosNoHeight = 2] = "ByPosNoHeight", UU
    }(lc || (lc = {}));
    const Rc = .001;
    class Fc {
      constructor(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.length = UU, this.height = pU, this.flags = aU
      }
      get outdated() {
        return (2 & this.flags) > 0
      }
      set outdated(UU) {
        this.flags = (UU ? 2 : 0) | -3 & this.flags
      }
      setHeight(UU) {
        this.height != UU && (Math.abs(this.height - UU) > Rc && (rc = !0), this.height = UU)
      }
      replace(UU, pU, aU) {
        return Fc.of(aU)
      }
      decomposeLeft(UU, pU) {
        pU.push(this)
      }
      decomposeRight(UU, pU) {
        pU.push(this)
      }
      applyChanges(UU, pU, aU, EU) {
        let cU = this,
          XU = aU.doc;
        for (let dU = EU.length - 1; dU >= 0; dU--) {
          let {
            fromA: HU,
            toA: sU,
            fromB: hU,
            toB: DU
          } = EU[dU], vU = cU.lineAt(HU, lc.ByPosNoHeight, aU.setDoc(pU), 0, 0), AU = vU.to >= sU ? vU : cU.lineAt(sU, lc.ByPosNoHeight, aU, 0, 0);
          for (DU += AU.to - sU, sU = AU.to; dU > 0 && vU.from <= EU[dU - 1].toA;) HU = EU[dU - 1].fromA, hU = EU[dU - 1].fromB, dU--, HU < vU.from && (vU = cU.lineAt(HU, lc.ByPosNoHeight, aU, 0, 0));
          hU += vU.from - HU, HU = vU.from;
          let nU = Yc.build(aU.setDoc(XU), UU, hU, DU);
          cU = Pc(cU, cU.replace(HU, sU, nU))
        }
        return cU.updateHeight(aU, 0)
      }
      static empty() {
        return new xc(0, 0, 0)
      }
      static of (UU) {
        if (1 == UU.length) return UU[0];
        let pU = 0,
          aU = UU.length,
          EU = 0,
          cU = 0;
        for (;;)
          if (pU == aU)
            if (EU > 2 * cU) {
              let cU = UU[pU - 1];
              cU.break ? UU.splice(--pU, 1, cU.left, null, cU.right) : UU.splice(--pU, 1, cU.left, cU.right), aU += 1 + cU.break, EU -= cU.size
            } else {
              if (!(cU > 2 * EU)) break;
              {
                let pU = UU[aU];
                pU.break ? UU.splice(aU, 1, pU.left, null, pU.right) : UU.splice(aU, 1, pU.left, pU.right), aU += 2 + pU.break, cU -= pU.size
              }
            }
        else if (EU < cU) {
          let aU = UU[pU++];
          aU && (EU += aU.size)
        } else {
          let pU = UU[--aU];
          pU && (cU += pU.size)
        }
        let XU = 0;
        return null == UU[pU - 1] ? (XU = 1, pU--) : null == UU[pU] && (XU = 1, aU++), new Bc(Fc.of(UU.slice(0, pU)), XU, Fc.of(UU.slice(aU)))
      }
    }

    function Pc(UU, pU) {
      return UU == pU ? UU : (UU.constructor != pU.constructor && (rc = !0), pU)
    }
    Fc.prototype.size = 1;
    const Ic = uU.replace({});
    class Zc extends Fc {
      constructor(UU, pU, aU) {
        super(UU, pU), this.deco = aU, this.spaceAbove = 0
      }
      mainBlock(UU, pU) {
        return new qc(pU, this.length, UU + this.spaceAbove, this.height - this.spaceAbove, this.deco || 0)
      }
      blockAt(UU, pU, aU, EU) {
        return this.spaceAbove && UU < aU + this.spaceAbove ? new qc(EU, 0, aU, this.spaceAbove, Ic) : this.mainBlock(aU, EU)
      }
      lineAt(UU, pU, aU, EU, cU) {
        let XU = this.mainBlock(EU, cU);
        return this.spaceAbove ? this.blockAt(0, aU, EU, cU).join(XU) : XU
      }
      forEachLine(UU, pU, aU, EU, cU, XU) {
        UU <= cU + this.length && pU >= cU && XU(this.lineAt(0, lc.ByPos, aU, EU, cU))
      }
      setMeasuredHeight(UU) {
        let pU = UU.heights[UU.index++];
        pU < 0 ? (this.spaceAbove = -pU, pU = UU.heights[UU.index++]) : this.spaceAbove = 0, this.setHeight(pU)
      }
      updateHeight(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          aU = arguments.length > 3 ? arguments[3] : void 0;
        return aU && aU.from <= pU && aU.more && this.setMeasuredHeight(aU), this.outdated = !1, this
      }
      toString() {
        return `block(${this.length})`
      }
    }
    class xc extends Zc {
      constructor(UU, pU, aU) {
        super(UU, pU, null), this.collapsed = 0, this.widgetHeight = 0, this.breaks = 0, this.spaceAbove = aU
      }
      mainBlock(UU, pU) {
        return new qc(pU, this.length, UU + this.spaceAbove, this.height - this.spaceAbove, this.breaks)
      }
      replace(UU, pU, aU) {
        let EU = aU[0];
        return 1 == aU.length && (EU instanceof xc || EU instanceof zc && 4 & EU.flags) && Math.abs(this.length - EU.length) < 10 ? (EU instanceof zc ? EU = new xc(EU.length, this.height, this.spaceAbove) : EU.height = this.height, this.outdated || (EU.outdated = !1), EU) : Fc.of(aU)
      }
      updateHeight(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          aU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          EU = arguments.length > 3 ? arguments[3] : void 0;
        return EU && EU.from <= pU && EU.more ? this.setMeasuredHeight(EU) : (aU || this.outdated) && (this.spaceAbove = 0, this.setHeight(Math.max(this.widgetHeight, UU.heightForLine(this.length - this.collapsed)) + this.breaks * UU.lineHeight)), this.outdated = !1, this
      }
      toString() {
        return `line(${this.length}${this.collapsed?-this.collapsed:""}${this.widgetHeight?":"+this.widgetHeight:""})`
      }
    }
    class zc extends Fc {
      constructor(UU) {
        super(UU, 0)
      }
      heightMetrics(UU, pU) {
        let aU, EU = UU.doc.lineAt(pU).number,
          cU = UU.doc.lineAt(pU + this.length).number,
          XU = cU - EU + 1,
          dU = 0;
        if (UU.lineWrapping) {
          let pU = Math.min(this.height, UU.lineHeight * XU);
          aU = pU / XU, this.length > XU + 1 && (dU = (this.height - pU) / (this.length - XU - 1))
        } else aU = this.height / XU;
        return {
          firstLine: EU,
          lastLine: cU,
          perLine: aU,
          perChar: dU
        }
      }
      blockAt(UU, pU, aU, EU) {
        let {
          firstLine: cU,
          lastLine: XU,
          perLine: dU,
          perChar: HU
        } = this.heightMetrics(pU, EU);
        if (pU.lineWrapping) {
          let cU = EU + (UU < pU.lineHeight ? 0 : Math.round(Math.max(0, Math.min(1, (UU - aU) / this.height)) * this.length)),
            XU = pU.doc.lineAt(cU),
            sU = dU + XU.length * HU,
            hU = Math.max(aU, UU - sU / 2);
          return new qc(XU.from, XU.length, hU, sU, 0)
        } {
          let EU = Math.max(0, Math.min(XU - cU, Math.floor((UU - aU) / dU))),
            {
              from: HU,
              length: sU
            } = pU.doc.line(cU + EU);
          return new qc(HU, sU, aU + dU * EU, dU, 0)
        }
      }
      lineAt(UU, pU, aU, EU, cU) {
        if (pU == lc.ByHeight) return this.blockAt(UU, aU, EU, cU);
        if (pU == lc.ByPosNoHeight) {
          let {
            from: pU,
            to: EU
          } = aU.doc.lineAt(UU);
          return new qc(pU, EU - pU, 0, 0, 0)
        }
        let {
          firstLine: XU,
          perLine: dU,
          perChar: HU
        } = this.heightMetrics(aU, cU), sU = aU.doc.lineAt(UU), hU = dU + sU.length * HU, DU = sU.number - XU, vU = EU + dU * DU + HU * (sU.from - cU - DU);
        return new qc(sU.from, sU.length, Math.max(EU, Math.min(vU, EU + this.height - hU)), hU, 0)
      }
      forEachLine(UU, pU, aU, EU, cU, XU) {
        UU = Math.max(UU, cU), pU = Math.min(pU, cU + this.length);
        let {
          firstLine: dU,
          perLine: HU,
          perChar: sU
        } = this.heightMetrics(aU, cU);
        for (let hU = UU, DU = EU; hU <= pU;) {
          let pU = aU.doc.lineAt(hU);
          if (hU == UU) {
            let aU = pU.number - dU;
            DU += HU * aU + sU * (UU - cU - aU)
          }
          let EU = HU + sU * pU.length;
          XU(new qc(pU.from, pU.length, DU, EU, 0)), DU += EU, hU = pU.to + 1
        }
      }
      replace(UU, pU, aU) {
        let EU = this.length - pU;
        if (EU > 0) {
          let UU = aU[aU.length - 1];
          UU instanceof zc ? aU[aU.length - 1] = new zc(UU.length + EU) : aU.push(null, new zc(EU - 1))
        }
        if (UU > 0) {
          let pU = aU[0];
          pU instanceof zc ? aU[0] = new zc(UU + pU.length) : aU.unshift(new zc(UU - 1), null)
        }
        return Fc.of(aU)
      }
      decomposeLeft(UU, pU) {
        pU.push(new zc(UU - 1), null)
      }
      decomposeRight(UU, pU) {
        pU.push(null, new zc(this.length - UU - 1))
      }
      updateHeight(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          aU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          EU = arguments.length > 3 ? arguments[3] : void 0,
          cU = pU + this.length;
        if (EU && EU.from <= pU + this.length && EU.more) {
          let aU = [],
            XU = Math.max(pU, EU.from),
            dU = -1;
          for (EU.from > pU && aU.push(new zc(EU.from - pU - 1).updateHeight(UU, pU)); XU <= cU && EU.more;) {
            let pU = UU.doc.lineAt(XU).length;
            aU.length && aU.push(null);
            let cU = EU.heights[EU.index++],
              HU = 0;
            cU < 0 && (HU = -cU, cU = EU.heights[EU.index++]), -1 == dU ? dU = cU : Math.abs(cU - dU) >= Rc && (dU = -2);
            let sU = new xc(pU, cU, HU);
            sU.outdated = !1, aU.push(sU), XU += pU + 1
          }
          XU <= cU && aU.push(null, new zc(cU - XU).updateHeight(UU, XU));
          let HU = Fc.of(aU);
          return (dU < 0 || Math.abs(HU.height - this.height) >= Rc || Math.abs(dU - this.heightMetrics(UU, pU).perLine) >= Rc) && (rc = !0), Pc(this, HU)
        }
        return (aU || this.outdated) && (this.setHeight(UU.heightForGap(pU, pU + this.length)), this.outdated = !1), this
      }
      toString() {
        return `gap(${this.length})`
      }
    }
    class Bc extends Fc {
      constructor(UU, pU, aU) {
        super(UU.length + pU + aU.length, UU.height + aU.height, pU | (UU.outdated || aU.outdated ? 2 : 0)), this.left = UU, this.right = aU, this.size = UU.size + aU.size
      }
      get break() {
        return 1 & this.flags
      }
      blockAt(UU, pU, aU, EU) {
        let cU = aU + this.left.height;
        return UU < cU ? this.left.blockAt(UU, pU, aU, EU) : this.right.blockAt(UU, pU, cU, EU + this.left.length + this.break)
      }
      lineAt(UU, pU, aU, EU, cU) {
        let XU = EU + this.left.height,
          dU = cU + this.left.length + this.break,
          HU = pU == lc.ByHeight ? UU < XU : UU < dU,
          sU = HU ? this.left.lineAt(UU, pU, aU, EU, cU) : this.right.lineAt(UU, pU, aU, XU, dU);
        if (this.break || (HU ? sU.to < dU : sU.from > dU)) return sU;
        let hU = pU == lc.ByPosNoHeight ? lc.ByPosNoHeight : lc.ByPos;
        return HU ? sU.join(this.right.lineAt(dU, hU, aU, XU, dU)) : this.left.lineAt(dU, hU, aU, EU, cU).join(sU)
      }
      forEachLine(UU, pU, aU, EU, cU, XU) {
        let dU = EU + this.left.height,
          HU = cU + this.left.length + this.break;
        if (this.break) UU < HU && this.left.forEachLine(UU, pU, aU, EU, cU, XU), pU >= HU && this.right.forEachLine(UU, pU, aU, dU, HU, XU);
        else {
          let sU = this.lineAt(HU, lc.ByPos, aU, EU, cU);
          UU < sU.from && this.left.forEachLine(UU, sU.from - 1, aU, EU, cU, XU), sU.to >= UU && sU.from <= pU && XU(sU), pU > sU.to && this.right.forEachLine(sU.to + 1, pU, aU, dU, HU, XU)
        }
      }
      replace(UU, pU, aU) {
        let EU = this.left.length + this.break;
        if (pU < EU) return this.balanced(this.left.replace(UU, pU, aU), this.right);
        if (UU > this.left.length) return this.balanced(this.left, this.right.replace(UU - EU, pU - EU, aU));
        let cU = [];
        UU > 0 && this.decomposeLeft(UU, cU);
        let XU = cU.length;
        for (let dU of aU) cU.push(dU);
        if (UU > 0 && uc(cU, XU - 1), pU < this.length) {
          let UU = cU.length;
          this.decomposeRight(pU, cU), uc(cU, UU)
        }
        return Fc.of(cU)
      }
      decomposeLeft(UU, pU) {
        let aU = this.left.length;
        if (UU <= aU) return this.left.decomposeLeft(UU, pU);
        pU.push(this.left), this.break && (aU++, UU >= aU && pU.push(null)), UU > aU && this.right.decomposeLeft(UU - aU, pU)
      }
      decomposeRight(UU, pU) {
        let aU = this.left.length,
          EU = aU + this.break;
        if (UU >= EU) return this.right.decomposeRight(UU - EU, pU);
        UU < aU && this.left.decomposeRight(UU, pU), this.break && UU < EU && pU.push(null), pU.push(this.right)
      }
      balanced(UU, pU) {
        return UU.size > 2 * pU.size || pU.size > 2 * UU.size ? Fc.of(this.break ? [UU, null, pU] : [UU, pU]) : (this.left = Pc(this.left, UU), this.right = Pc(this.right, pU), this.setHeight(UU.height + pU.height), this.outdated = UU.outdated || pU.outdated, this.size = UU.size + pU.size, this.length = UU.length + this.break+pU.length, this)
      }
      updateHeight(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          aU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          EU = arguments.length > 3 ? arguments[3] : void 0,
          {
            left: cU,
            right: XU
          } = this,
          dU = pU + cU.length + this.break,
          HU = null;
        return EU && EU.from <= pU + cU.length && EU.more ? HU = cU = cU.updateHeight(UU, pU, aU, EU) : cU.updateHeight(UU, pU, aU), EU && EU.from <= dU + XU.length && EU.more ? HU = XU = XU.updateHeight(UU, dU, aU, EU) : XU.updateHeight(UU, dU, aU), HU ? this.balanced(cU, XU) : (this.height = this.left.height + this.right.height, this.outdated = !1, this)
      }
      toString() {
        return this.left + (this.break ? " " : "-") + this.right
      }
    }

    function uc(UU, pU) {
      let aU, EU;
      null == UU[pU] && (aU = UU[pU - 1]) instanceof zc && (EU = UU[pU + 1]) instanceof zc && UU.splice(pU - 1, 3, new zc(aU.length + 1 + EU.length))
    }
    class Yc {
      constructor(UU, pU) {
        this.pos = UU, this.oracle = pU, this.nodes = [], this.lineStart = -1, this.lineEnd = -1, this.covering = null, this.writtenTo = UU
      }
      get isCovered() {
        return this.covering && this.nodes[this.nodes.length - 1] == this.covering
      }
      span(UU, pU) {
        if (this.lineStart > -1) {
          let UU = Math.min(pU, this.lineEnd),
            aU = this.nodes[this.nodes.length - 1];
          aU instanceof xc ? aU.length += UU - this.pos : (UU > this.pos || !this.isCovered) && this.nodes.push(new xc(UU - this.pos, -1, 0)), this.writtenTo = UU, pU > UU && (this.nodes.push(null), this.writtenTo++, this.lineStart = -1)
        }
        this.pos = pU
      }
      point(UU, pU, aU) {
        if (UU < pU || aU.heightRelevant) {
          let EU = aU.widget ? aU.widget.estimatedHeight : 0,
            cU = aU.widget ? aU.widget.lineBreaks : 0;
          EU < 0 && (EU = this.oracle.lineHeight);
          let XU = pU - UU;
          aU.block ? this.addBlock(new Zc(XU, EU, aU)) : (XU || cU || EU >= 5) && this.addLineDeco(EU, cU, XU)
        } else pU > UU && this.span(UU, pU);
        this.lineEnd > -1 && this.lineEnd < this.pos && (this.lineEnd = this.oracle.doc.lineAt(this.pos).to)
      }
      enterLine() {
        if (this.lineStart > -1) return;
        let {
          from: UU,
          to: pU
        } = this.oracle.doc.lineAt(this.pos);
        this.lineStart = UU, this.lineEnd = pU, this.writtenTo < UU && ((this.writtenTo < UU - 1 || null == this.nodes[this.nodes.length - 1]) && this.nodes.push(this.blankContent(this.writtenTo, UU - 1)), this.nodes.push(null)), this.pos > UU && this.nodes.push(new xc(this.pos - UU, -1, 0)), this.writtenTo = this.pos
      }
      blankContent(UU, pU) {
        let aU = new zc(pU - UU);
        return this.oracle.doc.lineAt(UU).to == pU && (aU.flags |= 4), aU
      }
      ensureLine() {
        this.enterLine();
        let UU = this.nodes.length ? this.nodes[this.nodes.length - 1] : null;
        if (UU instanceof xc) return UU;
        let pU = new xc(0, -1, 0);
        return this.nodes.push(pU), pU
      }
      addBlock(UU) {
        this.enterLine();
        let pU = UU.deco;
        pU && pU.startSide > 0 && !this.isCovered && this.ensureLine(), this.nodes.push(UU), this.writtenTo = this.pos = this.pos + UU.length, pU && pU.endSide > 0 && (this.covering = UU)
      }
      addLineDeco(UU, pU, aU) {
        let EU = this.ensureLine();
        EU.length += aU, EU.collapsed += aU, EU.widgetHeight = Math.max(EU.widgetHeight, UU), EU.breaks += pU, this.writtenTo = this.pos = this.pos + aU
      }
      finish(UU) {
        let pU = 0 == this.nodes.length ? null : this.nodes[this.nodes.length - 1];
        !(this.lineStart > -1) || pU instanceof xc || this.isCovered ? (this.writtenTo < this.pos || null == pU) && this.nodes.push(this.blankContent(this.writtenTo, this.pos)) : this.nodes.push(new xc(0, -1, 0));
        let aU = UU;
        for (let EU of this.nodes) EU instanceof xc && EU.updateHeight(this.oracle, aU), aU += EU ? EU.length : 1;
        return this.nodes
      }
      static build(UU, pU, aU, cU) {
        let XU = new Yc(aU, UU);
        return EU.F.spans(pU, aU, cU, XU, 0), XU.finish(aU)
      }
    }

    function Nc(UU, pU, aU) {
      let cU = new Lc;
      return EU.F.compare(UU, pU, aU, cU, 0), cU.changes
    }
    class Lc {
      constructor() {
        this.changes = []
      }
      compareRange() {}
      comparePoint(UU, pU, aU, EU) {
        (UU < pU || aU && aU.heightRelevant || EU && EU.heightRelevant) && SU(UU, pU, this.changes, 5)
      }
    }

    function Gc(UU, pU) {
      let aU = UU.getBoundingClientRect(),
        EU = UU.ownerDocument,
        cU = EU.defaultView || window,
        XU = Math.max(0, aU.left),
        dU = Math.min(cU.innerWidth, aU.right),
        HU = Math.max(0, aU.top),
        sU = Math.min(cU.innerHeight, aU.bottom);
      for (let hU = UU.parentNode; hU && hU != EU.body;)
        if (1 == hU.nodeType) {
          let pU = hU,
            aU = window.getComputedStyle(pU);
          if ((pU.scrollHeight > pU.clientHeight || pU.scrollWidth > pU.clientWidth) && "visible" != aU.overflow) {
            let aU = pU.getBoundingClientRect();
            XU = Math.max(XU, aU.left), dU = Math.min(dU, aU.right), HU = Math.max(HU, aU.top), sU = Math.min(hU == UU.parentNode ? cU.innerHeight : sU, aU.bottom)
          }
          hU = "absolute" == aU.position || "fixed" == aU.position ? pU.offsetParent : pU.parentNode
        } else {
          if (11 != hU.nodeType) break;
          hU = hU.host
        } return {
        left: XU - aU.left,
        right: Math.max(XU, dU) - aU.left,
        top: HU - (aU.top + pU),
        bottom: Math.max(HU, sU) - (aU.top + pU)
      }
    }

    function Sc(UU) {
      let pU = UU.getBoundingClientRect(),
        aU = UU.ownerDocument.defaultView || window;
      return pU.left < aU.innerWidth && pU.right > 0 && pU.top < aU.innerHeight && pU.bottom > 0
    }

    function ic(UU, pU) {
      let aU = UU.getBoundingClientRect();
      return {
        left: 0,
        right: aU.right - aU.left,
        top: pU,
        bottom: aU.bottom - (aU.top + pU)
      }
    }
    class jc {
      constructor(UU, pU, aU, EU) {
        this.from = UU, this.to = pU, this.size = aU, this.displaySize = EU
      }
      static same(UU, pU) {
        if (UU.length != pU.length) return !1;
        for (let aU = 0; aU < UU.length; aU++) {
          let EU = UU[aU],
            cU = pU[aU];
          if (EU.from != cU.from || EU.to != cU.to || EU.size != cU.size) return !1
        }
        return !0
      }
      draw(UU, pU) {
        return uU.replace({
          widget: new ec(this.displaySize * (pU ? UU.scaleY : UU.scaleX), pU)
        }).range(this.from, this.to)
      }
    }
    class ec extends zU {
      constructor(UU, pU) {
        super(), this.size = UU, this.vertical = pU
      }
      eq(UU) {
        return UU.size == this.size && UU.vertical == this.vertical
      }
      toDOM() {
        let UU = document.createElement("div");
        return this.vertical ? UU.style.height = this.size + "px" : (UU.style.width = this.size + "px", UU.style.height = "2px", UU.style.display = "inline-block"), UU
      }
      get estimatedHeight() {
        return this.vertical ? this.size : -1
      }
    }
    class Qc {
      constructor(UU, pU) {
        this.view = UU, this.state = pU, this.pixelViewport = {
          left: 0,
          right: window.innerWidth,
          top: 0,
          bottom: 0
        }, this.inView = !0, this.paddingTop = 0, this.paddingBottom = 0, this.contentDOMWidth = 0, this.contentDOMHeight = 0, this.editorHeight = 0, this.editorWidth = 0, this.scaleX = 1, this.scaleY = 1, this.scrollOffset = 0, this.scrolledToBottom = !1, this.scrollAnchorPos = 0, this.scrollAnchorHeight = -1, this.scaler = gc, this.scrollTarget = null, this.printing = !1, this.mustMeasureContent = !0, this.defaultTextDirection = Mp.LTR, this.MpU = [], this.mustEnforceCursorAssoc = !1;
        let aU = pU.facet(sa).some((UU => "function" != typeof UU && "cm-lineWrapping" == UU.class));
        this.heightOracle = new fc(aU), this.stateDeco = mc(pU), this.heightMap = Fc.empty().applyChanges(this.stateDeco, EU.T.empty, this.heightOracle.setDoc(pU.doc), [new Ca(0, 0, 0, pU.doc.length)]);
        for (let EU = 0; EU < 2 && (this.viewport = this.getViewport(0, null), this.updateForViewport()); EU++);
        this.updateViewportLines(), this.lineGaps = this.ensureLineGaps([]), this.lineGapDeco = uU.set(this.lineGaps.map((UU => UU.draw(this, !1)))), this.scrollParent = UU.scrollDOM, this.computeVisibleRanges()
      }
      updateForViewport() {
        let UU = [this.viewport],
          {
            main: pU
          } = this.state.selection;
        for (let aU = 0; aU <= 1; aU++) {
          let EU = aU ? pU.head : pU.anchor;
          if (!UU.some((UU => {
              let {
                from: pU,
                to: aU
              } = UU;
              return EU >= pU && EU <= aU
            }))) {
            let {
              from: pU,
              to: aU
            } = this.lineBlockAt(EU);
            UU.push(new tc(pU, aU))
          }
        }
        return this.viewports = UU.sort(((UU, pU) => UU.from - pU.from)), this.updateScaler()
      }
      updateScaler() {
        let UU = this.scaler;
        return this.scaler = this.heightMap.height <= 7e6 ? gc : new wc(this.heightOracle, this.heightMap, this.viewports), UU.eq(this.scaler) ? 0 : 2
      }
      updateViewportLines() {
        this.viewportLines = [], this.heightMap.forEachLine(this.viewport.from, this.viewport.to, this.heightOracle.setDoc(this.state.doc), 0, 0, (UU => {
          this.viewportLines.push(Oc(UU, this.scaler))
        }))
      }
      update(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.state = UU.state;
        let aU = this.stateDeco;
        this.stateDeco = mc(this.state);
        let cU = UU.changedRanges,
          XU = Ca.extendWithRanges(cU, Nc(aU, this.stateDeco, UU ? UU.changes : EU.ChangeSet.empty(this.state.doc.length))),
          dU = this.heightMap.height,
          HU = this.scrolledToBottom ? null : this.scrollAnchorAt(this.scrollOffset);
        Tc(), this.heightMap = this.heightMap.applyChanges(this.stateDeco, UU.startState.doc, this.heightOracle.setDoc(this.state.doc), XU), (this.heightMap.height != dU || rc) && (UU.flags |= 2), HU ? (this.scrollAnchorPos = UU.changes.mapPos(HU.from, -1), this.scrollAnchorHeight = HU.top) : (this.scrollAnchorPos = -1, this.scrollAnchorHeight = dU);
        let sU = XU.length ? this.mapViewport(this.viewport, UU.changes) : this.viewport;
        (pU && (pU.range.head < sU.from || pU.range.head > sU.to) || !this.viewportIsAppropriate(sU)) && (sU = this.getViewport(0, pU));
        let hU = sU.from != this.viewport.from || sU.to != this.viewport.to;
        this.viewport = sU, UU.flags |= this.updateForViewport(), (hU || !UU.changes.empty || 2 & UU.flags) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(this.mapLineGaps(this.lineGaps, UU.changes))), UU.flags |= this.computeVisibleRanges(UU.changes), pU && (this.scrollTarget = pU), !this.mustEnforceCursorAssoc && (UU.selectionSet || UU.focusChanged) && UU.view.lineWrapping && UU.state.selection.main.empty && UU.state.selection.main.assoc && !UU.state.facet(gp) && (this.mustEnforceCursorAssoc = !0)
      }
      measure() {
        let {
          view: UU
        } = this, pU = UU.contentDOM, aU = window.getComputedStyle(pU), cU = this.heightOracle, XU = aU.whiteSpace;
        this.defaultTextDirection = "rtl" == aU.direction ? Mp.RTL : Mp.LTR;
        let dU = this.heightOracle.mustRefreshForWrapping(XU) || "refresh" === this.mustMeasureContent,
          HU = pU.getBoundingClientRect(),
          sU = dU || this.mustMeasureContent || this.contentDOMHeight != HU.height;
        this.contentDOMHeight = HU.height, this.mustMeasureContent = !1;
        let hU = 0,
          DU = 0;
        if (HU.width && HU.height) {
          let {
            scaleX: UU,
            scaleY: aU
          } = OU(pU, HU);
          (UU > .005 && Math.abs(this.scaleX - UU) > .005 || aU > .005 && Math.abs(this.scaleY - aU) > .005) && (this.scaleX = UU, this.scaleY = aU, hU |= 16, dU = sU = !0)
        }
        let vU = (parseInt(aU.paddingTop) || 0) * this.scaleY,
          AU = (parseInt(aU.paddingBottom) || 0) * this.scaleY;
        this.paddingTop == vU && this.paddingBottom == AU || (this.paddingTop = vU, this.paddingBottom = AU, hU |= 18), this.editorWidth != UU.scrollDOM.clientWidth && (cU.lineWrapping && (sU = !0), this.editorWidth = UU.scrollDOM.clientWidth, hU |= 16);
        let nU = pp(this.view.contentDOM, !1).y;
        nU != this.scrollParent && (this.scrollParent = nU, this.scrollAnchorHeight = -1, this.scrollOffset = 0);
        let MU = this.getScrollOffset();
        this.scrollOffset != MU && (this.scrollAnchorHeight = -1, this.scrollOffset = MU), this.scrolledToBottom = Dp(this.scrollParent || UU.win);
        let KU = (this.printing ? ic : Gc)(pU, this.paddingTop),
          VU = KU.top - this.pixelViewport.top,
          bU = KU.bottom - this.pixelViewport.bottom;
        this.pixelViewport = KU;
        let CU = this.pixelViewport.bottom > this.pixelViewport.top && this.pixelViewport.right > this.pixelViewport.left;
        if (CU != this.inView && (this.inView = CU, CU && (sU = !0)), !this.inView && !this.scrollTarget && !Sc(UU.dom)) return 0;
        let rU = HU.width;
        if (this.contentDOMWidth == rU && this.editorHeight == UU.scrollDOM.clientHeight || (this.contentDOMWidth = HU.width, this.editorHeight = UU.scrollDOM.clientHeight, hU |= 16), sU) {
          let pU = UU.docView.measureVisibleLineHeights(this.viewport);
          if (cU.mustRefreshForHeights(pU) && (dU = !0), dU || cU.lineWrapping && Math.abs(rU - this.contentDOMWidth) > cU.charWidth) {
            let {
              lineHeight: aU,
              charWidth: EU,
              textHeight: HU
            } = UU.docView.measureTextSize();
            dU = aU > 0 && cU.refresh(XU, aU, EU, HU, Math.max(5, rU / EU), pU), dU && (UU.docView.minWidth = 0, hU |= 16)
          }
          VU > 0 && bU > 0 ? DU = Math.max(VU, bU) : VU < 0 && bU < 0 && (DU = Math.min(VU, bU)), Tc();
          for (let aU of this.viewports) {
            let XU = aU.from == this.viewport.from ? pU : UU.docView.measureVisibleLineHeights(aU);
            this.heightMap = (dU ? Fc.empty().applyChanges(this.stateDeco, EU.T.empty, this.heightOracle, [new Ca(0, 0, 0, UU.state.doc.length)]) : this.heightMap).updateHeight(cU, 0, dU, new Wc(aU.from, XU))
          }
          rc && (hU |= 2)
        }
        let TU = !this.viewportIsAppropriate(this.viewport, DU) || this.scrollTarget && (this.scrollTarget.range.head < this.viewport.from || this.scrollTarget.range.head > this.viewport.to);
        return TU && (2 & hU && (hU |= this.updateScaler()), this.viewport = this.getViewport(DU, this.scrollTarget), hU |= this.updateForViewport()), (2 & hU || TU) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(dU ? [] : this.lineGaps, UU)), hU |= this.computeVisibleRanges(), this.mustEnforceCursorAssoc && (this.mustEnforceCursorAssoc = !1, UU.docView.enforceCursorAssoc()), hU
      }
      get visibleTop() {
        return this.scaler.fromDOM(this.pixelViewport.top)
      }
      get visibleBottom() {
        return this.scaler.fromDOM(this.pixelViewport.bottom)
      }
      getViewport(UU, pU) {
        let aU = .5 - Math.max(-.5, Math.min(.5, UU / 1e3 / 2)),
          EU = this.heightMap,
          cU = this.heightOracle,
          {
            visibleTop: XU,
            visibleBottom: dU
          } = this,
          HU = new tc(EU.lineAt(XU - 1e3 * aU, lc.ByHeight, cU, 0, 0).from, EU.lineAt(dU + 1e3 * (1 - aU), lc.ByHeight, cU, 0, 0).to);
        if (pU) {
          let {
            head: UU
          } = pU.range;
          if (UU < HU.from || UU > HU.to) {
            let aU, XU = Math.min(this.editorHeight, this.pixelViewport.bottom - this.pixelViewport.top),
              dU = EU.lineAt(UU, lc.ByPos, cU, 0, 0);
            aU = "center" == pU.y ? (dU.top + dU.bottom) / 2 - XU / 2 : "start" == pU.y || "nearest" == pU.y && UU < HU.from ? dU.top : dU.bottom - XU, HU = new tc(EU.lineAt(aU - 500, lc.ByHeight, cU, 0, 0).from, EU.lineAt(aU + XU + 500, lc.ByHeight, cU, 0, 0).to)
          }
        }
        return HU
      }
      mapViewport(UU, pU) {
        let aU = pU.mapPos(UU.from, -1),
          EU = pU.mapPos(UU.to, 1);
        return new tc(this.heightMap.lineAt(aU, lc.ByPos, this.heightOracle, 0, 0).from, this.heightMap.lineAt(EU, lc.ByPos, this.heightOracle, 0, 0).to)
      }
      viewportIsAppropriate(UU) {
        let {
          from: pU,
          to: aU
        } = UU, EU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!this.inView) return !0;
        let {
          top: cU
        } = this.heightMap.lineAt(pU, lc.ByPos, this.heightOracle, 0, 0), {
          bottom: XU
        } = this.heightMap.lineAt(aU, lc.ByPos, this.heightOracle, 0, 0), {
          visibleTop: dU,
          visibleBottom: HU
        } = this;
        return (0 == pU || cU <= dU - Math.max(10, Math.min(-EU, 250))) && (aU == this.state.doc.length || XU >= HU + Math.max(10, Math.min(EU, 250))) && cU > dU - 2e3 && XU < HU + 2e3
      }
      mapLineGaps(UU, pU) {
        if (!UU.length || pU.empty) return UU;
        let aU = [];
        for (let EU of UU) pU.touchesRange(EU.from, EU.to) || aU.push(new jc(pU.mapPos(EU.from), pU.mapPos(EU.to), EU.size, EU.displaySize));
        return aU
      }
      ensureLineGaps(UU, pU) {
        let aU = this.heightOracle.lineWrapping,
          cU = aU ? 1e4 : 2e3,
          XU = cU >> 1,
          dU = cU << 1;
        if (this.defaultTextDirection != Mp.LTR && !aU) return [];
        let HU = [],
          sU = (cU, dU, hU, DU) => {
            if (dU - cU < XU) return;
            let vU = this.state.selection.main,
              AU = [vU.from];
            vU.empty || AU.push(vU.to);
            for (let UU of AU)
              if (UU > cU && UU < dU) return sU(cU, UU - 10, hU, DU), void sU(UU + 10, dU, hU, DU);
            let nU = oc(UU, (UU => UU.from >= hU.from && UU.to <= hU.to && Math.abs(UU.from - cU) < XU && Math.abs(UU.to - dU) < XU && !AU.some((pU => UU.from < pU && UU.to > pU))));
            if (!nU) {
              if (dU < hU.to && pU && aU && pU.MpU.some((UU => UU.from <= dU && UU.to >= dU))) {
                let UU = pU.moveToLineBoundary(EU.n.cursor(dU), !1, !0).head;
                UU > cU && (dU = UU)
              }
              let UU = this.gapSize(hU, cU, dU, DU);
              nU = new jc(cU, dU, UU, aU || UU < 2e6 ? UU : 2e6)
            }
            HU.push(nU)
          },
          hU = pU => {
            if (pU.length < dU || pU.type != BU.Text) return;
            let EU = Jc(pU.from, pU.to, this.stateDeco);
            if (EU.total < dU) return;
            let XU, HU, hU = this.scrollTarget ? this.scrollTarget.range.head : null;
            if (aU) {
              let UU, aU, dU = cU / this.heightOracle.lineLength * this.heightOracle.lineHeight;
              if (null != hU) {
                let cU = kc(EU, hU),
                  XU = ((this.visibleBottom - this.visibleTop) / 2 + dU) / pU.height;
                UU = cU - XU, aU = cU + XU
              } else UU = (this.visibleTop - pU.top - dU) / pU.height, aU = (this.visibleBottom - pU.top + dU) / pU.height;
              XU = yc(EU, UU), HU = yc(EU, aU)
            } else {
              let aU = EU.total * this.heightOracle.charWidth,
                dU = cU * this.heightOracle.charWidth,
                sU = 0;
              if (aU > 2e6)
                for (let EU of UU) EU.from >= pU.from && EU.from < pU.to && EU.size != EU.displaySize && EU.from * this.heightOracle.charWidth + sU < this.pixelViewport.left && (sU = EU.size - EU.displaySize);
              let DU, vU, AU = this.pixelViewport.left + sU,
                nU = this.pixelViewport.right + sU;
              if (null != hU) {
                let UU = kc(EU, hU),
                  pU = ((nU - AU) / 2 + dU) / aU;
                DU = UU - pU, vU = UU + pU
              } else DU = (AU - dU) / aU, vU = (nU + dU) / aU;
              XU = yc(EU, DU), HU = yc(EU, vU)
            }
            XU > pU.from && sU(pU.from, XU, pU, EU), HU < pU.to && sU(HU, pU.to, pU, EU)
          };
        for (let EU of this.viewportLines) Array.isArray(EU.type) ? EU.type.forEach(hU) : hU(EU);
        return HU
      }
      gapSize(UU, pU, aU, EU) {
        let cU = kc(EU, aU) - kc(EU, pU);
        return this.heightOracle.lineWrapping ? UU.height * cU : EU.total * this.heightOracle.charWidth * cU
      }
      updateLineGaps(UU) {
        jc.same(UU, this.lineGaps) || (this.lineGaps = UU, this.lineGapDeco = uU.set(UU.map((UU => UU.draw(this, this.heightOracle.lineWrapping)))))
      }
      computeVisibleRanges(UU) {
        let pU = this.stateDeco;
        this.lineGaps.length && (pU = pU.concat(this.lineGapDeco));
        let aU = [];
        EU.F.spans(pU, this.viewport.from, this.viewport.to, {
          span(UU, pU) {
            aU.push({
              from: UU,
              to: pU
            })
          },
          point() {}
        }, 20);
        let cU = 0;
        if (aU.length != this.MpU.length) cU = 12;
        else
          for (let EU = 0; EU < aU.length && !(8 & cU); EU++) {
            let pU = this.MpU[EU],
              XU = aU[EU];
            pU.from == XU.from && pU.to == XU.to || (cU |= 4, UU && UU.mapPos(pU.from, -1) == XU.from && UU.mapPos(pU.to, 1) == XU.to || (cU |= 8))
          }
        return this.MpU = aU, cU
      }
      lineBlockAt(UU) {
        return UU >= this.viewport.from && UU <= this.viewport.to && this.viewportLines.find((pU => pU.from <= UU && pU.to >= UU)) || Oc(this.heightMap.lineAt(UU, lc.ByPos, this.heightOracle, 0, 0), this.scaler)
      }
      lineBlockAtHeight(UU) {
        return UU >= this.viewportLines[0].top && UU <= this.viewportLines[this.viewportLines.length - 1].bottom && this.viewportLines.find((pU => pU.top <= UU && pU.bottom >= UU)) || Oc(this.heightMap.lineAt(this.scaler.fromDOM(UU), lc.ByHeight, this.heightOracle, 0, 0), this.scaler)
      }
      getScrollOffset() {
        return (this.scrollParent == this.view.scrollDOM ? this.scrollParent.scrollTop : (this.scrollParent ? this.scrollParent.getBoundingClientRect().top : 0) - this.view.contentDOM.getBoundingClientRect().top) * this.scaleY
      }
      scrollAnchorAt(UU) {
        let pU = this.lineBlockAtHeight(UU + 8);
        return pU.from >= this.viewport.from || this.viewportLines[0].top - UU > 200 ? pU : this.viewportLines[0]
      }
      elementAtHeight(UU) {
        return Oc(this.heightMap.blockAt(this.scaler.fromDOM(UU), this.heightOracle, 0, 0), this.scaler)
      }
      get docHeight() {
        return this.scaler.toDOM(this.heightMap.height)
      }
      get contentHeight() {
        return this.docHeight + this.paddingTop + this.paddingBottom
      }
    }
    class tc {
      constructor(UU, pU) {
        this.from = UU, this.to = pU
      }
    }

    function Jc(UU, pU, aU) {
      let cU = [],
        XU = UU,
        dU = 0;
      return EU.F.spans(aU, UU, pU, {
        span() {},
        point(UU, pU) {
          UU > XU && (cU.push({
            from: XU,
            to: UU
          }), dU += UU - XU), XU = pU
        }
      }, 20), XU < pU && (cU.push({
        from: XU,
        to: pU
      }), dU += pU - XU), {
        total: dU,
        LA: cU
      }
    }

    function yc(UU, pU) {
      let {
        total: aU,
        LA: EU
      } = UU;
      if (pU <= 0) return EU[0].from;
      if (pU >= 1) return EU[EU.length - 1].to;
      let cU = Math.floor(aU * pU);
      for (let XU = 0;; XU++) {
        let {
          from: UU,
          to: pU
        } = EU[XU], aU = pU - UU;
        if (cU <= aU) return UU + cU;
        cU -= aU
      }
    }

    function kc(UU, pU) {
      let aU = 0;
      for (let {
          from: EU,
          to: cU
        }
        of UU.LA) {
        if (pU <= cU) {
          aU += pU - EU;
          break
        }
        aU += cU - EU
      }
      return aU / UU.total
    }

    function oc(UU, pU) {
      for (let aU of UU)
        if (pU(aU)) return aU
    }
    const gc = {
      toDOM: UU => UU,
      fromDOM: UU => UU,
      scale: 1,
      eq(UU) {
        return UU == this
      }
    };

    function mc(UU) {
      let pU = UU.facet(ha).filter((UU => "function" != typeof UU)),
        aU = UU.facet(va).filter((UU => "function" != typeof UU));
      return aU.length && pU.push(EU.F.join(aU)), pU
    }
    class wc {
      constructor(UU, pU, aU) {
        let EU = 0,
          cU = 0,
          XU = 0;
        this.viewports = aU.map((aU => {
          let {
            from: cU,
            to: XU
          } = aU, dU = pU.lineAt(cU, lc.ByPos, UU, 0, 0).top, HU = pU.lineAt(XU, lc.ByPos, UU, 0, 0).bottom;
          return EU += HU - dU, {
            from: cU,
            to: XU,
            top: dU,
            bottom: HU,
            domTop: 0,
            domBottom: 0
          }
        })), this.scale = (7e6 - EU) / (pU.height - EU);
        for (let dU of this.viewports) dU.domTop = XU + (dU.top - cU) * this.scale, XU = dU.domBottom = dU.domTop + (dU.bottom - dU.top), cU = dU.bottom
      }
      toDOM(UU) {
        for (let pU = 0, aU = 0, EU = 0;; pU++) {
          let cU = pU < this.viewports.length ? this.viewports[pU] : null;
          if (!cU || UU < cU.top) return EU + (UU - aU) * this.scale;
          if (UU <= cU.bottom) return cU.domTop + (UU - cU.top);
          aU = cU.bottom, EU = cU.domBottom
        }
      }
      fromDOM(UU) {
        for (let pU = 0, aU = 0, EU = 0;; pU++) {
          let cU = pU < this.viewports.length ? this.viewports[pU] : null;
          if (!cU || UU < cU.domTop) return aU + (UU - EU) / this.scale;
          if (UU <= cU.domBottom) return cU.top + (UU - cU.domTop);
          aU = cU.bottom, EU = cU.domBottom
        }
      }
      eq(UU) {
        return UU instanceof wc && (this.scale == UU.scale && this.viewports.length == UU.viewports.length && this.viewports.every(((pU, aU) => pU.from == UU.viewports[aU].from && pU.to == UU.viewports[aU].to)))
      }
    }

    function Oc(UU, pU) {
      if (1 == pU.scale) return UU;
      let aU = pU.toDOM(UU.top),
        EU = pU.toDOM(UU.bottom);
      return new qc(UU.from, UU.length, aU, EU - aU, Array.isArray(UU._content) ? UU._content.map((UU => Oc(UU, pU))) : UU._content)
    }
    const UX = EU.s.define({
        combine: UU => UU.join(" ")
      }),
      pX = EU.s.define({
        combine: UU => UU.indexOf(!0) > -1
      }),
      aX = cU.b.newName(),
      EX = cU.b.newName(),
      cX = cU.b.newName(),
      XX = {
        "&light": "." + EX,
        "&dark": "." + cX
      };

    function dX(UU, pU, aU) {
      return new cU.b(pU, {
        finish: pU => /&/.test(pU) ? pU.replace(/&\w*/, (pU => {
          if ("&" == pU) return UU;
          if (!aU || !aU[pU]) throw new RangeError(`Unsupported selector: ${pU}`);
          return aU[pU]
        })) : UU + " " + pU
      })
    }
    const HX = dX("." + aX, {
        "&": {
          position: "relative !important",
          boxSizing: "border-box",
          "&.cm-focused": {
            outline: "1px dotted #212121"
          },
          display: "flex !important",
          flexDirection: "column"
        },
        ".cm-scroller": {
          display: "flex !important",
          alignItems: "flex-start !important",
          fontFamily: "monospace",
          lineHeight: 1.4,
          height: "100%",
          overflowX: "auto",
          position: "relative",
          zIndex: 0,
          overflowAnchor: "none"
        },
        ".cm-content": {
          margin: 0,
          flexGrow: 2,
          flexShrink: 0,
          display: "block",
          whiteSpace: "pre",
          wordWrap: "normal",
          boxSizing: "border-box",
          minHeight: "100%",
          padding: "4px 0",
          outline: "none",
          "&[contenteditable=true]": {
            WebkitUserModify: "read-write-plaintext-only"
          }
        },
        ".cm-lineWrapping": {
          whiteSpace_fallback: "pre-wrap",
          whiteSpace: "break-spaces",
          wordBreak: "break-word",
          overflowWrap: "anywhere",
          flexShrink: 1
        },
        "&light .cm-content": {
          caretColor: "black"
        },
        "&dark .cm-content": {
          caretColor: "white"
        },
        ".cm-line": {
          display: "block",
          padding: "0 2px 0 6px"
        },
        ".cm-layer": {
          position: "absolute",
          left: 0,
          top: 0,
          contain: "size style",
          "& > *": {
            position: "absolute"
          }
        },
        "&light .cm-selectionBackground": {
          background: "#d9d9d9"
        },
        "&dark .cm-selectionBackground": {
          background: "#222"
        },
        "&light.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground": {
          background: "#d7d4f0"
        },
        "&dark.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground": {
          background: "#233"
        },
        ".cm-cursorLayer": {
          pointerEvents: "none"
        },
        "&.cm-focused > .cm-scroller > .cm-cursorLayer": {
          animation: "steps(1) cm-blink 1.2s infinite"
        },
        "@keyframes cm-blink": {
          "0%": {},
          "50%": {
            opacity: 0
          },
          "100%": {}
        },
        "@keyframes cm-blink2": {
          "0%": {},
          "50%": {
            opacity: 0
          },
          "100%": {}
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeft: "1.2px solid black",
          marginLeft: "-0.6px",
          pointerEvents: "none"
        },
        ".cm-cursor": {
          display: "none"
        },
        "&dark .cm-cursor": {
          borderLeftColor: "#ddd"
        },
        ".cm-selectionHandle": {
          backgroundColor: "currentColor",
          width: "1.5px"
        },
        ".cm-selectionHandle-start::before, .cm-selectionHandle-end::before": {
          content: '""',
          backgroundColor: "inherit",
          borderRadius: "50%",
          width: "8px",
          height: "8px",
          position: "absolute",
          left: "-3.25px"
        },
        ".cm-selectionHandle-start::before": {
          top: "-8px"
        },
        ".cm-selectionHandle-end::before": {
          bottom: "-8px"
        },
        ".cm-dropCursor": {
          position: "absolute"
        },
        "&.cm-focused > .cm-scroller > .cm-cursorLayer .cm-cursor": {
          display: "block"
        },
        ".cm-iso": {
          unicodeBidi: "isolate"
        },
        ".cm-announced": {
          position: "fixed",
          top: "-10000px"
        },
        "@media print": {
          ".cm-announced": {
            display: "none"
          }
        },
        "&light .cm-activeLine": {
          backgroundColor: "#cceeff44"
        },
        "&dark .cm-activeLine": {
          backgroundColor: "#99eeff33"
        },
        "&light .cm-specialChar": {
          color: "red"
        },
        "&dark .cm-specialChar": {
          color: "#f78"
        },
        ".cm-gutters": {
          flexShrink: 0,
          display: "flex",
          height: "100%",
          boxSizing: "border-box",
          zIndex: 200
        },
        ".cm-gutters-before": {
          insetInlineStart: 0
        },
        ".cm-gutters-after": {
          insetInlineEnd: 0
        },
        "&light .cm-gutters": {
          backgroundColor: "#f5f5f5",
          color: "#6c6c6c",
          border: "0px solid #ddd",
          "&.cm-gutters-before": {
            borderRightWidth: "1px"
          },
          "&.cm-gutters-after": {
            borderLeftWidth: "1px"
          }
        },
        "&dark .cm-gutters": {
          backgroundColor: "#333338",
          color: "#ccc"
        },
        ".cm-gutter": {
          display: "flex !important",
          flexDirection: "column",
          flexShrink: 0,
          boxSizing: "border-box",
          minHeight: "100%",
          overflow: "hidden"
        },
        ".cm-gutterElement": {
          boxSizing: "border-box"
        },
        ".cm-lineNumbers .cm-gutterElement": {
          padding: "0 3px 0 5px",
          minWidth: "20px",
          textAlign: "right",
          whiteSpace: "nowrap"
        },
        "&light .cm-activeLineGutter": {
          backgroundColor: "#e2f2ff"
        },
        "&dark .cm-activeLineGutter": {
          backgroundColor: "#222227"
        },
        ".cm-panels": {
          boxSizing: "border-box",
          position: "sticky",
          left: 0,
          right: 0,
          zIndex: 300
        },
        "&light .cm-panels": {
          backgroundColor: "#f5f5f5",
          color: "black"
        },
        "&light .cm-panels-top": {
          borderBottom: "1px solid #ddd"
        },
        "&light .cm-panels-bottom": {
          borderTop: "1px solid #ddd"
        },
        "&dark .cm-panels": {
          backgroundColor: "#333338",
          color: "white"
        },
        ".cm-dialog": {
          padding: "2px 19px 4px 6px",
          position: "relative",
          "& label": {
            fontSize: "80%"
          }
        },
        ".cm-dialog-close": {
          position: "absolute",
          top: "3px",
          right: "4px",
          backgroundColor: "inherit",
          border: "none",
          font: "inherit",
          fontSize: "14px",
          padding: "0"
        },
        ".cm-tab": {
          display: "inline-block",
          overflow: "hidden",
          verticalAlign: "bottom"
        },
        ".cm-widgetBuffer": {
          verticalAlign: "text-top",
          height: "1em",
          width: 0,
          display: "inline"
        },
        ".cm-placeholder": {
          color: "#888",
          display: "inline-block",
          verticalAlign: "top",
          userSelect: "none"
        },
        ".cm-highlightSpace": {
          backgroundImage: "radial-gradient(circle at 50% 55%, #aaa 20%, transparent 5%)",
          backgroundPosition: "center"
        },
        ".cm-highlightTab": {
          backgroundImage: 'url(\'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="20"><path stroke="%23888" stroke-width="1" fill="none" d="M1 10H196L190 5M190 15L196 10M197 4L197 16"/></svg>\')',
          backgroundSize: "auto 100%",
          backgroundPosition: "right 90%",
          backgroundRepeat: "no-repeat"
        },
        ".cm-trailingSpace": {
          backgroundColor: "#ff332255"
        },
        ".cm-button": {
          verticalAlign: "middle",
          color: "inherit",
          fontSize: "70%",
          padding: ".2em 1em",
          borderRadius: "1px"
        },
        "&light .cm-button": {
          backgroundImage: "linear-gradient(#eff1f5, #d9d9df)",
          border: "1px solid #888",
          "&:active": {
            backgroundImage: "linear-gradient(#b4b4b4, #d0d3d6)"
          }
        },
        "&dark .cm-button": {
          backgroundImage: "linear-gradient(#393939, #111)",
          border: "1px solid #888",
          "&:active": {
            backgroundImage: "linear-gradient(#111, #333)"
          }
        },
        ".cm-textfield": {
          verticalAlign: "middle",
          color: "inherit",
          fontSize: "70%",
          border: "1px solid silver",
          padding: ".2em .5em"
        },
        "&light .cm-textfield": {
          backgroundColor: "white"
        },
        "&dark .cm-textfield": {
          border: "1px solid #555",
          backgroundColor: "inherit"
        }
      }, XX),
      sX = {
        childList: !0,
        characterData: !0,
        subtree: !0,
        attributes: !0,
        characterDataOldValue: !0
      },
      hX = lU.ie && lU.ie_version <= 11;
    class DX {
      constructor(UU) {
        this.view = UU, this.active = !1, this.editContext = null, this.selectionRange = new ap, this.selectionChanged = !1, this.delayedFlush = -1, this.resizeTimeout = -1, this.queue = [], this.delayedAndroidKey = null, this.flushingAndroidKey = -1, this.lastChange = 0, this.scrollTargets = [], this.intersection = null, this.resizeScroll = null, this.intersecting = !1, this.gapIntersection = null, this.gaps = [], this.printQuery = null, this.parentCheck = -1, this.dom = UU.contentDOM, this.observer = new MutationObserver((pU => {
          for (let UU of pU) this.queue.push(UU);
          (lU.ie && lU.ie_version <= 11 || lU.ios && UU.composing) && pU.some((UU => "childList" == UU.type && UU.removedNodes.length || "characterData" == UU.type && UU.oldValue.length > UU.target.nodeValue.length)) ? this.flushSoon() : this.flush()
        })), !window.EditContext || !lU.android || !1 === UU.constructor.EDIT_CONTEXT || lU.chrome && lU.chrome_version < 126 || (this.editContext = new MX(UU), UU.state.facet(aa) && (UU.contentDOM.editContext = this.editContext.editContext)), hX && (this.onCharData = UU => {
          this.queue.push({
            target: UU.target,
            type: "characterData",
            oldValue: UU.prevValue
          }), this.flushSoon()
        }), this.onSelectionChange = this.onSelectionChange.bind(this), this.mV = this.mV.bind(this), this.onPrint = this.onPrint.bind(this), this.onScroll = this.onScroll.bind(this), window.matchMedia && (this.printQuery = window.matchMedia("print")), "function" == typeof ResizeObserver && (this.resizeScroll = new ResizeObserver((() => {
          var UU;
          (null === (UU = this.view.docView) || void 0 === UU ? void 0 : UU.lastUpdate) < Date.now() - 75 && this.mV()
        })), this.resizeScroll.observe(UU.scrollDOM)), this.addWindowListeners(this.win = UU.win), this.start(), "function" == typeof IntersectionObserver && (this.intersection = new IntersectionObserver((UU => {
          this.parentCheck < 0 && (this.parentCheck = setTimeout(this.listenForScroll.bind(this), 1e3)), UU.length > 0 && UU[UU.length - 1].intersectionRatio > 0 != this.intersecting && (this.intersecting = !this.intersecting, this.intersecting != this.view.inView && this.onScrollChanged(document.createEvent("Event")))
        }), {
          threshold: [0, .001]
        }), this.intersection.observe(this.dom), this.gapIntersection = new IntersectionObserver((UU => {
          UU.length > 0 && UU[UU.length - 1].intersectionRatio > 0 && this.onScrollChanged(document.createEvent("Event"))
        }), {})), this.listenForScroll(), this.readSelectionRange()
      }
      onScrollChanged(UU) {
        this.view.inputState.runHandlers("scroll", UU), this.intersecting && this.view.measure()
      }
      onScroll(UU) {
        this.intersecting && this.flush(!1), this.editContext && this.view.requestMeasure(this.editContext.measureReq), this.onScrollChanged(UU)
      }
      mV() {
        this.resizeTimeout < 0 && (this.resizeTimeout = setTimeout((() => {
          this.resizeTimeout = -1, this.view.requestMeasure()
        }), 50))
      }
      onPrint(UU) {
        ("change" != UU.type && UU.type || UU.matches) && (this.view.viewState.printing = !0, this.view.measure(), setTimeout((() => {
          this.view.viewState.printing = !1, this.view.requestMeasure()
        }), 500))
      }
      updateGaps(UU) {
        if (this.gapIntersection && (UU.length != this.gaps.length || this.gaps.some(((pU, aU) => pU != UU[aU])))) {
          this.gapIntersection.disconnect();
          for (let pU of UU) this.gapIntersection.observe(pU);
          this.gaps = UU
        }
      }
      onSelectionChange(UU) {
        let pU = this.selectionChanged;
        if (!this.readSelectionRange() || this.delayedAndroidKey) return;
        let {
          view: aU
        } = this, EU = this.selectionRange;
        if (aU.state.facet(aa) ? aU.root.activeElement != this.dom : !QU(this.dom, EU)) return;
        let cU = EU.anchorNode && aU.docView.tile.nearest(EU.anchorNode);
        cU && cU.isWidget() && cU.widget.ignoreEvent(UU) ? pU || (this.selectionChanged = !1) : (lU.ie && lU.ie_version <= 11 || lU.android && lU.chrome) && !aU.state.selection.main.empty && EU.focusNode && JU(EU.focusNode, EU.focusOffset, EU.anchorNode, EU.anchorOffset) ? this.flushSoon() : this.flush(!1)
      }
      readSelectionRange() {
        let {
          view: UU
        } = this, pU = jU(UU.root);
        if (!pU) return !1;
        let aU = lU.safari && 11 == UU.root.nodeType && UU.root.activeElement == this.dom && nX(this.view, pU) || pU;
        if (!aU || this.selectionRange.eq(aU)) return !1;
        let EU = QU(this.dom, aU);
        return EU && !this.selectionChanged && UU.inputState.lastFocusTime > Date.now() - 200 && UU.inputState.lastTouchTime < Date.now() - 300 && hp(this.dom, aU) ? (this.view.inputState.lastFocusTime = 0, UU.docView.updateSelection(), !1) : (this.selectionRange.setRange(aU), EU && (this.selectionChanged = !0), !0)
      }
      setSelectionRange(UU, pU) {
        this.selectionRange.set(UU.node, UU.offset, pU.node, pU.offset), this.selectionChanged = !1
      }
      clearSelectionRange() {
        this.selectionRange.set(null, 0, null, 0)
      }
      listenForScroll() {
        this.parentCheck = -1;
        let UU = 0,
          pU = null;
        for (let aU = this.dom; aU;)
          if (1 == aU.nodeType) !pU && UU < this.scrollTargets.length && this.scrollTargets[UU] == aU ? UU++ : pU || (pU = this.scrollTargets.slice(0, UU)), pU && pU.push(aU), aU = aU.assignedSlot || aU.parentNode;
          else {
            if (11 != aU.nodeType) break;
            aU = aU.host
          } if (UU < this.scrollTargets.length && !pU && (pU = this.scrollTargets.slice(0, UU)), pU) {
          for (let UU of this.scrollTargets) UU.removeEventListener("scroll", this.onScroll);
          for (let UU of this.scrollTargets = pU) UU.addEventListener("scroll", this.onScroll)
        }
      }
      ignore(UU) {
        if (!this.active) return UU();
        try {
          return this.stop(), UU()
        } finally {
          this.start(), this.clear()
        }
      }
      start() {
        this.active || (this.observer.observe(this.dom, sX), hX && this.dom.addEventListener("DOMCharacterDataModified", this.onCharData), this.active = !0)
      }
      stop() {
        this.active && (this.active = !1, this.observer.disconnect(), hX && this.dom.removeEventListener("DOMCharacterDataModified", this.onCharData))
      }
      clear() {
        this.processRecords(), this.queue.length = 0, this.selectionChanged = !1
      }
      delayAndroidKey(UU, pU) {
        var aU;
        if (!this.delayedAndroidKey) {
          let UU = () => {
            let UU = this.delayedAndroidKey;
            if (UU) {
              this.clearDelayedAndroidKey(), this.view.inputState.lastKeyCode = UU.keyCode, this.view.inputState.lastKeyTime = Date.now(), !this.flush() && UU.force && Hp(this.dom, UU.key, UU.keyCode)
            }
          };
          this.flushingAndroidKey = this.view.win.requestAnimationFrame(UU)
        }
        this.delayedAndroidKey && "Enter" != UU || (this.delayedAndroidKey = {
          key: UU,
          keyCode: pU,
          force: this.lastChange < Date.now() - 50 || !!(null === (aU = this.delayedAndroidKey) || void 0 === aU ? void 0 : aU.force)
        })
      }
      clearDelayedAndroidKey() {
        this.win.cancelAnimationFrame(this.flushingAndroidKey), this.delayedAndroidKey = null, this.flushingAndroidKey = -1
      }
      flushSoon() {
        this.delayedFlush < 0 && (this.delayedFlush = this.view.win.requestAnimationFrame((() => {
          this.delayedFlush = -1, this.flush()
        })))
      }
      forceFlush() {
        this.delayedFlush >= 0 && (this.view.win.cancelAnimationFrame(this.delayedFlush), this.delayedFlush = -1), this.flush()
      }
      pendingRecords() {
        for (let UU of this.observer.takeRecords()) this.queue.push(UU);
        return this.queue
      }
      processRecords() {
        let UU = this.pendingRecords();
        UU.length && (this.queue = []);
        let pU = -1,
          aU = -1,
          EU = !1;
        for (let cU of UU) {
          let UU = this.readMutation(cU);
          UU && (UU.typeOver && (EU = !0), -1 == pU ? ({
            from: pU,
            to: aU
          } = UU) : (pU = Math.min(UU.from, pU), aU = Math.max(UU.to, aU)))
        }
        return {
          from: pU,
          to: aU,
          typeOver: EU
        }
      }
      readChange() {
        let {
          from: UU,
          to: pU,
          typeOver: aU
        } = this.processRecords(), EU = this.selectionChanged && QU(this.dom, this.selectionRange);
        if (UU < 0 && !EU) return null;
        UU > -1 && (this.lastChange = Date.now()), this.view.inputState.lastFocusTime = 0, this.selectionChanged = !1;
        let cU = new FE(this.view, UU, pU, aU);
        return this.view.docView.domChanged = {
          newSel: cU.newSel ? cU.newSel.main : null
        }, cU
      }
      flush() {
        let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.delayedFlush >= 0 || this.delayedAndroidKey) return !1;
        UU && this.readSelectionRange();
        let pU = this.readChange();
        if (!pU) return this.view.requestMeasure(), !1;
        let aU = this.view.state,
          EU = IE(this.view, pU);
        return this.view.state == aU && (pU.domChanged || pU.newSel && !YE(this.view.state.selection, pU.newSel.main)) && this.view.update([]), EU
      }
      readMutation(UU) {
        let pU = this.view.docView.tile.nearest(UU.target);
        if (!pU || pU.isWidget()) return null;
        if (pU.markDirty("attributes" == UU.type), "childList" == UU.type) {
          let aU = vX(pU, UU.previousSibling || UU.target.previousSibling, -1),
            EU = vX(pU, UU.nextSibling || UU.target.nextSibling, 1);
          return {
            from: aU ? pU.posAfter(aU) : pU.posAtStart,
            to: EU ? pU.posBefore(EU) : pU.posAtEnd,
            typeOver: !1
          }
        }
        return "characterData" == UU.type ? {
          from: pU.posAtStart,
          to: pU.posAtEnd,
          typeOver: UU.target.nodeValue == UU.oldValue
        } : null
      }
      setWindow(UU) {
        UU != this.win && (this.removeWindowListeners(this.win), this.win = UU, this.addWindowListeners(this.win))
      }
      addWindowListeners(UU) {
        UU.addEventListener("resize", this.mV), this.printQuery ? this.printQuery.addEventListener ? this.printQuery.addEventListener("change", this.onPrint) : this.printQuery.addListener(this.onPrint) : UU.addEventListener("beforeprint", this.onPrint), UU.addEventListener("scroll", this.onScroll), UU.document.addEventListener("selectionchange", this.onSelectionChange)
      }
      removeWindowListeners(UU) {
        UU.removeEventListener("scroll", this.onScroll), UU.removeEventListener("resize", this.mV), this.printQuery ? this.printQuery.removeEventListener ? this.printQuery.removeEventListener("change", this.onPrint) : this.printQuery.removeListener(this.onPrint) : UU.removeEventListener("beforeprint", this.onPrint), UU.document.removeEventListener("selectionchange", this.onSelectionChange)
      }
      update(UU) {
        this.editContext && (this.editContext.update(UU), UU.startState.facet(aa) != UU.state.facet(aa) && (UU.view.contentDOM.editContext = UU.state.facet(aa) ? this.editContext.editContext : null))
      }
      destroy() {
        var UU, pU, aU;
        this.stop(), null === (UU = this.intersection) || void 0 === UU || UU.disconnect(), null === (pU = this.gapIntersection) || void 0 === pU || pU.disconnect(), null === (aU = this.resizeScroll) || void 0 === aU || aU.disconnect();
        for (let EU of this.scrollTargets) EU.removeEventListener("scroll", this.onScroll);
        this.removeWindowListeners(this.win), clearTimeout(this.parentCheck), clearTimeout(this.resizeTimeout), this.win.cancelAnimationFrame(this.delayedFlush), this.win.cancelAnimationFrame(this.flushingAndroidKey), this.editContext && (this.view.contentDOM.editContext = null, this.editContext.destroy())
      }
    }

    function vX(UU, pU, aU) {
      for (; pU;) {
        let EU = fa.get(pU);
        if (EU && EU.parent == UU) return EU;
        let cU = pU.parentNode;
        pU = cU != UU.dom ? cU : aU > 0 ? pU.nextSibling : pU.previousSibling
      }
      return null
    }

    function AX(UU, pU) {
      let aU = pU.startContainer,
        EU = pU.startOffset,
        cU = pU.endContainer,
        XU = pU.endOffset,
        dU = UU.docView.domAtPos(UU.state.selection.main.anchor, 1);
      return JU(dU.node, dU.offset, cU, XU) && ([aU, EU, cU, XU] = [cU, XU, aU, EU]), {
        anchorNode: aU,
        anchorOffset: EU,
        focusNode: cU,
        focusOffset: XU
      }
    }

    function nX(UU, pU) {
      if (pU.getComposedRanges) {
        let aU = pU.getComposedRanges(UU.root)[0];
        if (aU) return AX(UU, aU)
      }
      let aU = null;

      function EU(UU) {
        UU.preventDefault(), UU.stopImmediatePropagation(), aU = UU.getTargetRanges()[0]
      }
      return UU.contentDOM.addEventListener("beforeinput", EU, !0), UU.dom.ownerDocument.execCommand("indent"), UU.contentDOM.removeEventListener("beforeinput", EU, !0), aU ? AX(UU, aU) : null
    }
    class MX {
      constructor(UU) {
        this.from = 0, this.to = 0, this.pendingContextChange = null, this.handlers = Object.create(null), this.composing = null, this.resetRange(UU.state);
        let pU = this.editContext = new window.EditContext({
          text: UU.state.doc.sliceString(this.from, this.to),
          selectionStart: this.toContextPos(Math.max(this.from, Math.min(this.to, UU.state.selection.main.anchor))),
          selectionEnd: this.toContextPos(UU.state.selection.main.head)
        });
        this.handlers.textupdate = aU => {
          let cU = UU.state.selection.main,
            {
              anchor: XU,
              head: dU
            } = cU,
            HU = this.toEditorPos(aU.updateRangeStart),
            sU = this.toEditorPos(aU.updateRangeEnd);
          UU.inputState.composing >= 0 && !this.composing && (this.composing = {
            contextBase: aU.updateRangeStart,
            editorBase: HU,
            drifted: !1
          });
          let hU = sU - HU > aU.text.length;
          HU == this.from && XU < this.from ? HU = XU : sU == this.to && XU > this.to && (sU = XU);
          let DU = zE(UU.state.sliceDoc(HU, sU), aU.text, (hU ? cU.from : cU.to) - HU, hU ? "end" : null);
          if (!DU) {
            let pU = EU.n.single(this.toEditorPos(aU.selectionStart), this.toEditorPos(aU.selectionEnd));
            return void(YE(pU, cU) || UU.dispatch({
              selection: pU,
              userEvent: "select"
            }))
          }
          let vU = {
            from: DU.from + HU,
            to: DU.toA + HU,
            insert: EU.T.of(aU.text.slice(DU.from, DU.toB).split("\n"))
          };
          if ((lU.mac || lU.android) && vU.from == dU - 1 && /^\. ?$/.test(aU.text) && "off" == UU.contentDOM.getAttribute("autocorrect") && (vU = {
              from: HU,
              to: sU,
              insert: EU.T.of([aU.text.replace(".", " ")])
            }), this.pendingContextChange = vU, !UU.state.readOnly) {
            let pU = this.to - this.from + (vU.to - vU.from + vU.insert.length);
            ZE(UU, vU, EU.n.single(this.toEditorPos(aU.selectionStart, pU), this.toEditorPos(aU.selectionEnd, pU)))
          }
          this.pendingContextChange && (this.revertPending(UU.state), this.setSelection(UU.state)), vU.from < vU.to && !vU.insert.length && UU.inputState.composing >= 0 && !/[\\p{Alphabetic}\\p{Number}_]/.test(pU.text.slice(Math.max(0, aU.updateRangeStart - 1), Math.min(pU.text.length, aU.updateRangeStart + 1))) && this.handlers.compositionend(aU)
        }, this.handlers.characterboundsupdate = aU => {
          let EU = [],
            cU = null;
          for (let pU = this.toEditorPos(aU.rangeStart), XU = this.toEditorPos(aU.rangeEnd); pU < XU; pU++) {
            let aU = UU.coordsForChar(pU);
            cU = aU && new DOMRect(aU.left, aU.top, aU.right - aU.left, aU.bottom - aU.top) || cU || new DOMRect, EU.push(cU)
          }
          pU.updateCharacterBounds(aU.rangeStart, EU)
        }, this.handlers.textformatupdate = pU => {
          let aU = [];
          for (let UU of pU.getTextFormats()) {
            let pU = UU.underlineStyle,
              EU = UU.underlineThickness;
            if (!/none/i.test(pU) && !/none/i.test(EU)) {
              let cU = this.toEditorPos(UU.rangeStart),
                XU = this.toEditorPos(UU.rangeEnd);
              if (cU < XU) {
                let UU = `text-decoration: underline ${/^[a-z]/.test(pU)?pU+" ":"Dashed"==pU?"dashed ":"Squiggle"==pU?"wavy ":""}${/thin/i.test(EU)?1:2}px`;
                aU.push(uU.mark({
                  attributes: {
                    style: UU
                  }
                }).range(cU, XU))
              }
            }
          }
          UU.dispatch({
            effects: Ua.of(uU.set(aU))
          })
        }, this.handlers.compositionstart = () => {
          UU.inputState.composing < 0 && (UU.inputState.composing = 0, UU.inputState.compositionFirstChange = !0)
        }, this.handlers.compositionend = () => {
          if (UU.inputState.composing = -1, UU.inputState.compositionFirstChange = null, this.composing) {
            let {
              drifted: pU
            } = this.composing;
            this.composing = null, pU && this.reset(UU.state)
          }
        };
        for (let aU in this.handlers) pU.addEventListener(aU, this.handlers[aU]);
        this.measureReq = {
          read: UU => {
            this.editContext.updateControlBounds(UU.contentDOM.getBoundingClientRect());
            let pU = jU(UU.root);
            pU && pU.rangeCount && this.editContext.updateSelectionBounds(pU.getRangeAt(0).getBoundingClientRect())
          }
        }
      }
      applyEdits(UU) {
        let pU = 0,
          aU = !1,
          EU = this.pendingContextChange;
        return UU.changes.iterChanges(((cU, XU, dU, HU, sU) => {
          if (aU) return;
          let hU = sU.length - (XU - cU);
          if (EU && XU >= EU.to) {
            if (EU.from == cU && EU.to == XU && EU.insert.eq(sU)) return EU = this.pendingContextChange = null, pU += hU, void(this.to += hU);
            EU = null, this.revertPending(UU.state)
          }
          if (cU += pU, (XU += pU) <= this.from) this.from += hU, this.to += hU;
          else if (cU < this.to) {
            if (cU < this.from || XU > this.to || this.to - this.from + sU.length > 3e4) return void(aU = !0);
            this.editContext.updateText(this.toContextPos(cU), this.toContextPos(XU), sU.toString()), this.to += hU
          }
          pU += hU
        })), EU && !aU && this.revertPending(UU.state), !aU
      }
      update(UU) {
        let pU = this.pendingContextChange,
          aU = UU.startState.selection.main;
        this.composing && (this.composing.drifted || !UU.changes.touchesRange(aU.from, aU.to) && UU.transactions.some((UU => !UU.isUserEvent("input.type") && UU.changes.touchesRange(this.from, this.to)))) ? (this.composing.drifted = !0, this.composing.editorBase = UU.changes.mapPos(this.composing.editorBase)) : this.applyEdits(UU) && this.rangeIsValid(UU.state) ? (UU.docChanged || UU.selectionSet || pU) && this.setSelection(UU.state) : (this.pendingContextChange = null, this.reset(UU.state)), (UU.geometryChanged || UU.docChanged || UU.selectionSet) && UU.view.requestMeasure(this.measureReq)
      }
      resetRange(UU) {
        let {
          head: pU
        } = UU.selection.main;
        this.from = Math.max(0, pU - 1e4), this.to = Math.min(UU.doc.length, pU + 1e4)
      }
      reset(UU) {
        this.resetRange(UU), this.editContext.updateText(0, this.editContext.text.length, UU.doc.sliceString(this.from, this.to)), this.setSelection(UU)
      }
      revertPending(UU) {
        let pU = this.pendingContextChange;
        this.pendingContextChange = null, this.editContext.updateText(this.toContextPos(pU.from), this.toContextPos(pU.from + pU.insert.length), UU.doc.sliceString(pU.from, pU.to))
      }
      setSelection(UU) {
        let {
          main: pU
        } = UU.selection, aU = this.toContextPos(Math.max(this.from, Math.min(this.to, pU.anchor))), EU = this.toContextPos(pU.head);
        this.editContext.selectionStart == aU && this.editContext.selectionEnd == EU || this.editContext.updateSelection(aU, EU)
      }
      rangeIsValid(UU) {
        let {
          head: pU
        } = UU.selection.main;
        return !(this.from > 0 && pU - this.from < 500 || this.to < UU.doc.length && this.to - pU < 500 || this.to - this.from > 3e4)
      }
      toEditorPos(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.to - this.from;
        UU = Math.min(UU, pU);
        let aU = this.composing;
        return aU && aU.drifted ? aU.editorBase + (UU - aU.contextBase) : UU + this.from
      }
      toContextPos(UU) {
        let pU = this.composing;
        return pU && pU.drifted ? pU.contextBase + (UU - pU.editorBase) : UU - this.from
      }
      destroy() {
        for (let UU in this.handlers) this.editContext.removeEventListener(UU, this.handlers[UU])
      }
    }
    class KX {
      get state() {
        return this.viewState.state
      }
      get viewport() {
        return this.viewState.viewport
      }
      get MpU() {
        return this.viewState.MpU
      }
      get inView() {
        return this.viewState.inView
      }
      get composing() {
        return !!this.inputState && this.inputState.composing > 0
      }
      get compositionStarted() {
        return !!this.inputState && this.inputState.composing >= 0
      }
      get root() {
        return this._root
      }
      get win() {
        return this.dom.ownerDocument.defaultView || window
      }
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var pU;
        this.plugins = [], this.pluginMap = new Map, this.editorAttrs = {}, this.contentAttrs = {}, this.bidiCache = [], this.destroyed = !1, this.updateState = 2, this.measureScheduled = -1, this.measureRequests = [], this.contentDOM = document.createElement("div"), this.scrollDOM = document.createElement("div"), this.scrollDOM.tabIndex = -1, this.scrollDOM.className = "cm-scroller", this.scrollDOM.appendChild(this.contentDOM), this.announceDOM = document.createElement("div"), this.announceDOM.className = "cm-announced", this.announceDOM.setAttribute("aria-live", "polite"), this.dom = document.createElement("div"), this.dom.appendChild(this.announceDOM), this.dom.appendChild(this.scrollDOM), UU.parent && UU.parent.appendChild(this.dom);
        let {
          dispatch: aU
        } = UU;
        this.dispatchTransactions = UU.dispatchTransactions || aU && (UU => UU.forEach((UU => aU(UU, this)))) || (UU => this.update(UU)), this.dispatch = this.dispatch.bind(this), this._root = UU.root || sp(UU.parent) || document, this.viewState = new Qc(this, UU.state || EU.o.create(UU)), UU.scrollTo && UU.scrollTo.is(Op) && (this.viewState.scrollTarget = UU.scrollTo.value.clip(this.viewState.state)), this.plugins = this.state.facet(ca).map((UU => new da(UU)));
        for (let EU of this.plugins) EU.update(this);
        this.observer = new DX(this), this.inputState = new NE(this), this.inputState.ensureHandlers(this.plugins), this.docView = new ga(this), this.mountStyles(), this.updateAttrs(), this.updateState = 0, this.requestMeasure(), (null === (pU = document.fonts) || void 0 === pU ? void 0 : pU.ready) && document.fonts.ready.then((() => {
          this.viewState.mustMeasureContent = "refresh", this.requestMeasure()
        }))
      }
      dispatch() {
        for (var UU = arguments.length, pU = new Array(UU), aU = 0; aU < UU; aU++) pU[aU] = arguments[aU];
        let cU = 1 == pU.length && pU[0] instanceof EU.W ? pU : 1 == pU.length && Array.isArray(pU[0]) ? pU[0] : [this.state.update(...pU)];
        this.dispatchTransactions(cU, this)
      }
      update(UU) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.update are not allowed while an update is in progress");
        let pU, aU = !1,
          cU = !1,
          XU = this.state;
        for (let EU of UU) {
          if (EU.startState != XU) throw new RangeError("Trying to update state with a transaction that doesn't start from the previous state.");
          XU = EU.state
        }
        if (this.destroyed) return void(this.viewState.state = XU);
        let dU = this.hasFocus,
          HU = 0,
          sU = null;
        UU.some((UU => UU.annotation(nc))) ? (this.inputState.notifiedFocused = dU, HU = 1) : dU != this.inputState.notifiedFocused && (this.inputState.notifiedFocused = dU, sU = Mc(XU, dU), sU || (HU = 1));
        let hU = this.observer.delayedAndroidKey,
          DU = null;
        if (hU ? (this.observer.clearDelayedAndroidKey(), DU = this.observer.readChange(), (DU && !this.state.doc.eq(XU.doc) || !this.state.selection.eq(XU.selection)) && (DU = null)) : this.observer.clear(), XU.facet(EU.o.phrases) != this.state.facet(EU.o.phrases)) return this.setState(XU);
        pU = ra.create(this, XU, UU), pU.flags |= HU;
        let vU = this.viewState.scrollTarget;
        try {
          this.updateState = 2;
          for (let pU of UU) {
            if (vU && (vU = vU.map(pU.changes)), pU.scrollIntoView) {
              let {
                main: UU
              } = pU.state.selection, {
                x: aU,
                y: cU
              } = this.state.facet(KX.cursorScrollMargin);
              vU = new wp(UU.empty ? UU : EU.n.cursor(UU.head, UU.head > UU.anchor ? -1 : 1), "nearest", "nearest", cU, aU)
            }
            for (let UU of pU.effects) UU.is(Op) && (vU = UU.value.clip(this.state))
          }
          this.viewState.update(pU, vU), this.bidiCache = CX.update(this.bidiCache, pU.changes), pU.empty || (this.updatePlugins(pU), this.inputState.update(pU)), aU = this.docView.update(pU), this.state.facet(ba) != this.styleModules && this.mountStyles(), cU = this.updateAttrs(), this.showAnnouncements(UU), this.docView.updateSelection(aU, UU.some((UU => UU.isUserEvent("select.pointer"))))
        } finally {
          this.updateState = 0
        }
        if (pU.startState.facet(UX) != pU.state.facet(UX) && (this.viewState.mustMeasureContent = !0), (aU || cU || vU || this.viewState.mustEnforceCursorAssoc || this.viewState.mustMeasureContent) && this.requestMeasure(), aU && this.docViewUpdate(), !pU.empty)
          for (let EU of this.state.facet(Qp)) try {
            EU(pU)
          } catch (AU) {
            pa(this.state, AU, "update listener")
          }(sU || DU) && Promise.resolve().then((() => {
            sU && this.state == sU.startState && this.dispatch(sU), DU && !IE(this, DU) && hU.force && Hp(this.contentDOM, hU.key, hU.keyCode)
          }))
      }
      setState(UU) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.setState are not allowed while an update is in progress");
        if (this.destroyed) return void(this.viewState.state = UU);
        this.updateState = 2;
        let pU = this.hasFocus;
        try {
          for (let UU of this.plugins) UU.destroy(this);
          this.viewState = new Qc(this, UU), this.plugins = UU.facet(ca).map((UU => new da(UU))), this.pluginMap.clear();
          for (let UU of this.plugins) UU.update(this);
          this.docView.destroy(), this.docView = new ga(this), this.inputState.ensureHandlers(this.plugins), this.mountStyles(), this.updateAttrs(), this.bidiCache = []
        } finally {
          this.updateState = 0
        }
        pU && this.focus(), this.requestMeasure()
      }
      updatePlugins(UU) {
        let pU = UU.startState.facet(ca),
          aU = UU.state.facet(ca);
        if (pU != aU) {
          let EU = [];
          for (let cU of aU) {
            let aU = pU.indexOf(cU);
            if (aU < 0) EU.push(new da(cU));
            else {
              let pU = this.plugins[aU];
              pU.mustUpdate = UU, EU.push(pU)
            }
          }
          for (let pU of this.plugins) pU.mustUpdate != UU && pU.destroy(this);
          this.plugins = EU, this.pluginMap.clear()
        } else
          for (let EU of this.plugins) EU.mustUpdate = UU;
        for (let EU = 0; EU < this.plugins.length; EU++) this.plugins[EU].update(this);
        pU != aU && this.inputState.ensureHandlers(this.plugins)
      }
      docViewUpdate() {
        for (let pU of this.plugins) {
          let aU = pU.value;
          if (aU && aU.docViewUpdate) try {
            aU.docViewUpdate(this)
          } catch (UU) {
            pa(this.state, UU, "doc view update listener")
          }
        }
      }
      measure() {
        let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.destroyed) return;
        if (this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.observer.delayedAndroidKey) return this.measureScheduled = -1, void this.requestMeasure();
        this.measureScheduled = 0, UU && this.observer.forceFlush();
        let pU = null,
          aU = this.viewState.scrollParent,
          EU = this.viewState.getScrollOffset(),
          {
            scrollAnchorPos: cU,
            scrollAnchorHeight: XU
          } = this.viewState;
        Math.abs(EU - this.viewState.scrollOffset) > 1 && (XU = -1), this.viewState.scrollAnchorHeight = -1;
        try {
          for (let UU = 0;; UU++) {
            if (XU < 0)
              if (Dp(aU || this.win)) cU = -1, XU = this.viewState.heightMap.height;
              else {
                let UU = this.viewState.scrollAnchorAt(EU);
                cU = UU.from, XU = UU.top
              } this.updateState = 1;
            let HU = this.viewState.measure();
            if (!HU && !this.measureRequests.length && null == this.viewState.scrollTarget) break;
            if (UU > 5) {
              console.warn(this.measureRequests.length ? "Measure loop restarted more than 5 times" : "Viewport failed to stabilize");
              break
            }
            let sU = [];
            4 & HU || ([this.measureRequests, sU] = [sU, this.measureRequests]);
            let hU = sU.map((UU => {
                try {
                  return UU.read(this)
                } catch (pU) {
                  return pa(this.state, pU), bX
                }
              })),
              DU = ra.create(this, this.state, []),
              vU = !1;
            DU.flags |= HU, pU ? pU.flags |= HU : pU = DU, this.updateState = 2, DU.empty || (this.updatePlugins(DU), this.inputState.update(DU), this.updateAttrs(), vU = this.docView.update(DU), vU && this.docViewUpdate());
            for (let UU = 0; UU < sU.length; UU++)
              if (hU[UU] != bX) try {
                let pU = sU[UU];
                pU.write && pU.write(hU[UU], this)
              } catch (dU) {
                pa(this.state, dU)
              }
            if (vU && this.docView.updateSelection(!0), !DU.viewportChanged && 0 == this.measureRequests.length) {
              if (this.viewState.editorHeight) {
                if (this.viewState.scrollTarget) {
                  this.docView.scrollIntoView(this.viewState.scrollTarget), this.viewState.scrollTarget = null, XU = -1;
                  continue
                } {
                  let UU = ((cU < 0 ? this.viewState.heightMap.height : this.viewState.lineBlockAt(cU).top) - XU) / this.scaleY;
                  if ((UU > 1 || UU < -1) && (aU == this.scrollDOM || this.hasFocus || Math.max(this.inputState.lastWheelEvent, this.inputState.lastTouchTime) > Date.now() - 100)) {
                    EU += UU, aU ? aU.scrollTop += UU : this.win.scrollBy(0, UU), XU = -1;
                    continue
                  }
                }
              }
              break
            }
          }
        } finally {
          this.updateState = 0, this.measureScheduled = -1
        }
        if (pU && !pU.empty)
          for (let HU of this.state.facet(Qp)) HU(pU)
      }
      get themeClasses() {
        return aX + " " + (this.state.facet(pX) ? cX : EX) + " " + this.state.facet(UX)
      }
      updateAttrs() {
        let UU = rX(this, Ha, {
            class: "cm-editor" + (this.hasFocus ? " cm-focused " : " ") + this.themeClasses
          }),
          pU = {
            spellcheck: "false",
            autocorrect: "off",
            autocapitalize: "off",
            writingsuggestions: "false",
            translate: "no",
            contenteditable: this.state.facet(aa) ? "true" : "false",
            class: "cm-content",
            style: `${lU.tabSize}: ${this.state.tabSize}`,
            role: "textbox",
            "aria-multiline": "true"
          };
        this.state.readOnly && (pU["aria-readonly"] = "true"), rX(this, sa, pU);
        let aU = this.observer.ignore((() => {
          let aU = ZU(this.contentDOM, this.contentAttrs, pU),
            EU = ZU(this.dom, this.editorAttrs, UU);
          return aU || EU
        }));
        return this.editorAttrs = UU, this.contentAttrs = pU, aU
      }
      showAnnouncements(UU) {
        let pU = !0;
        for (let aU of UU)
          for (let UU of aU.effects)
            if (UU.is(KX.announce)) {
              pU && (this.announceDOM.textContent = ""), pU = !1, this.announceDOM.appendChild(document.createElement("div")).textContent = UU.value
            }
      }
      mountStyles() {
        this.styleModules = this.state.facet(ba);
        let UU = this.state.facet(KX.cspNonce);
        cU.b.mount(this.root, this.styleModules.concat(HX).reverse(), UU ? {
          nonce: UU
        } : void 0)
      }
      readMeasured() {
        if (2 == this.updateState) throw new Error("Reading the editor layout isn't allowed during an update");
        0 == this.updateState && this.measureScheduled > -1 && this.measure(!1)
      }
      requestMeasure(UU) {
        if (this.measureScheduled < 0 && (this.measureScheduled = this.win.requestAnimationFrame((() => this.measure()))), UU) {
          if (this.measureRequests.indexOf(UU) > -1) return;
          if (null != UU.key)
            for (let pU = 0; pU < this.measureRequests.length; pU++)
              if (this.measureRequests[pU].key === UU.key) return void(this.measureRequests[pU] = UU);
          this.measureRequests.push(UU)
        }
      }
      plugin(UU) {
        let pU = this.pluginMap.get(UU);
        return (void 0 === pU || pU && pU.plugin != UU) && this.pluginMap.set(UU, pU = this.plugins.find((pU => pU.plugin == UU)) || null), pU && pU.update(this).value
      }
      get documentTop() {
        return this.contentDOM.getBoundingClientRect().top + this.viewState.paddingTop
      }
      get documentPadding() {
        return {
          top: this.viewState.paddingTop,
          bottom: this.viewState.paddingBottom
        }
      }
      get scaleX() {
        return this.viewState.scaleX
      }
      get scaleY() {
        return this.viewState.scaleY
      }
      elementAtHeight(UU) {
        return this.readMeasured(), this.viewState.elementAtHeight(UU)
      }
      lineBlockAtHeight(UU) {
        return this.readMeasured(), this.viewState.lineBlockAtHeight(UU)
      }
      get viewportLineBlocks() {
        return this.viewState.viewportLines
      }
      lineBlockAt(UU) {
        return this.viewState.lineBlockAt(UU)
      }
      get contentHeight() {
        return this.viewState.contentHeight
      }
      moveByChar(UU, pU, aU) {
        return bE(this, UU, AE(this, UU, pU, aU))
      }
      moveByGroup(UU, pU) {
        return bE(this, UU, AE(this, UU, pU, (pU => nE(this, UU.head, pU))))
      }
      visualLineSide(UU, pU) {
        let aU = this.bidiSpans(UU),
          cU = this.textDirectionAt(UU.from),
          XU = aU[pU ? aU.length - 1 : 0];
        return EU.n.cursor(XU.side(pU, cU) + UU.from, XU.forward(!pU, cU) ? 1 : -1)
      }
      moveToLineBoundary(UU, pU) {
        return vE(this, UU, pU, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2])
      }
      moveVertically(UU, pU, aU) {
        return bE(this, UU, ME(this, UU, pU, aU))
      }
      domAtPos(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return this.docView.domAtPos(UU, pU)
      }
      posAtDOM(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.docView.posFromDOM(UU, pU)
      }
      posAtCoords(UU) {
        let pU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this.readMeasured();
        let aU = rE(this, UU, pU);
        return aU && aU.pos
      }
      posAndSideAtCoords(UU) {
        let pU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return this.readMeasured(), rE(this, UU, pU)
      }
      coordsAtPos(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.readMeasured();
        let aU = this.docView.coordsAt(UU, pU);
        if (!aU || aU.left == aU.right) return aU;
        let EU = this.state.doc.lineAt(UU),
          cU = this.bidiSpans(EU);
        return mU(aU, cU[lp.find(cU, UU - EU.from, -1, pU)].dir == Mp.LTR == pU > 0)
      }
      coordsForChar(UU) {
        return this.readMeasured(), this.docView.coordsForChar(UU)
      }
      get defaultCharacterWidth() {
        return this.viewState.heightOracle.charWidth
      }
      get defaultLineHeight() {
        return this.viewState.heightOracle.lineHeight
      }
      get textDirection() {
        return this.viewState.defaultTextDirection
      }
      textDirectionAt(UU) {
        return !this.state.facet(op) || UU < this.viewport.from || UU > this.viewport.to ? this.textDirection : (this.readMeasured(), this.docView.textDirectionAt(UU))
      }
      get lineWrapping() {
        return this.viewState.heightOracle.lineWrapping
      }
      bidiSpans(UU) {
        if (UU.length > VX) return Yp(UU.length);
        let pU, aU = this.textDirectionAt(UU.from);
        for (let cU of this.bidiCache)
          if (cU.from == UU.from && cU.dir == aU && (cU.fresh || Rp(cU.isolates, pU = Ma(this, UU)))) return cU.order;
        pU || (pU = Ma(this, UU));
        let EU = Bp(UU.text, aU, pU);
        return this.bidiCache.push(new CX(UU.from, UU.to, aU, pU, !0, EU)), EU
      }
      get hasFocus() {
        var UU;
        return (this.dom.ownerDocument.hasFocus() || lU.safari && (null === (UU = this.inputState) || void 0 === UU ? void 0 : UU.lastContextMenu) > Date.now() - 3e4) && this.root.activeElement == this.contentDOM
      }
      focus() {
        this.observer.ignore((() => {
          Xp(this.contentDOM), this.docView.updateSelection()
        }))
      }
      setRoot(UU) {
        this._root != UU && (this._root = UU, this.observer.setWindow((9 == UU.nodeType ? UU : UU.ownerDocument).defaultView || window), this.mountStyles())
      }
      destroy() {
        this.root.activeElement == this.contentDOM && this.contentDOM.blur();
        for (let UU of this.plugins) UU.destroy(this);
        this.plugins = [], this.inputState.destroy(), this.docView.destroy(), this.dom.remove(), this.observer.destroy(), this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.destroyed = !0
      }
      static scrollIntoView(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var aU, cU, XU, dU;
        return Op.of(new wp("number" == typeof UU ? EU.n.cursor(UU) : UU, null !== (aU = pU.y) && void 0 !== aU ? aU : "nearest", null !== (cU = pU.x) && void 0 !== cU ? cU : "nearest", null !== (XU = pU.yMargin) && void 0 !== XU ? XU : 5, null !== (dU = pU.xMargin) && void 0 !== dU ? dU : 5))
      }
      scrollSnapshot() {
        let {
          scrollTop: UU,
          scrollLeft: pU
        } = this.scrollDOM, aU = this.viewState.scrollAnchorAt(UU);
        return Op.of(new wp(EU.n.cursor(aU.from), "start", "start", aU.top - UU, pU, !0))
      }
      setTabFocusMode(UU) {
        null == UU ? this.inputState.tabFocusMode = this.inputState.tabFocusMode < 0 ? 0 : -1 : "boolean" == typeof UU ? this.inputState.tabFocusMode = UU ? 0 : -1 : 0 != this.inputState.tabFocusMode && (this.inputState.tabFocusMode = Date.now() + UU)
      }
      static domEventHandlers(UU) {
        return Xa.define((() => ({})), {
          eventHandlers: UU
        })
      }
      static domEventObservers(UU) {
        return Xa.define((() => ({})), {
          eventObservers: UU
        })
      }
      static theme(UU, pU) {
        let aU = cU.b.newName(),
          EU = [UX.of(aU), ba.of(dX(`.${aU}`, UU))];
        return pU && pU.dark && EU.push(pX.of(!0)), EU
      }
      static baseTheme(UU) {
        return EU.A.lowest(ba.of(dX("." + aX, UU, XX)))
      }
      static findFromDOM(UU) {
        var pU;
        let aU = UU.querySelector(".cm-content"),
          EU = aU && fa.get(aU) || fa.get(UU);
        return (null === (pU = null === EU || void 0 === EU ? void 0 : EU.root) || void 0 === pU ? void 0 : pU.view) || null
      }
    }
    KX.styleModule = ba, KX.inputHandler = tp, KX.clipboardInputFilter = yp, KX.clipboardOutputFilter = kp, KX.scrollHandler = mp, KX.focusChangeEffect = Jp, KX.perLineTextDirection = op, KX.exceptionSink = ep, KX.updateListener = Qp, KX.editable = aa, KX.mouseSelectionStyle = jp, KX.dragMovesSelection = ip, KX.clickAddsSelectionRange = Sp, KX.Gc = ha, KX.blockWrappers = Da, KX.outerDecorations = va, KX.atomicRanges = Aa, KX.bidiIsolatedRanges = na, KX.cursorScrollMargin = EU.s.define({
      combine: UU => {
        let pU = 5,
          aU = 5;
        for (let EU of UU) "number" == typeof EU ? pU = aU = EU : ({
          x: pU,
          y: aU
        } = EU);
        return {
          x: pU,
          y: aU
        }
      }
    }), KX.scrollMargins = Ka, KX.darkTheme = pX, KX.cspNonce = EU.s.define({
      combine: UU => UU.length ? UU[0] : ""
    }), KX.contentAttributes = sa, KX.editorAttributes = Ha, KX.lineWrapping = KX.contentAttributes.of({
      class: "cm-lineWrapping"
    }), KX.announce = EU.L.define();
    const VX = 4096,
      bX = {};
    class CX {
      constructor(UU, pU, aU, EU, cU, XU) {
        this.from = UU, this.to = pU, this.dir = aU, this.isolates = EU, this.fresh = cU, this.order = XU
      }
      static update(UU, pU) {
        if (pU.empty && !UU.some((UU => UU.fresh))) return UU;
        let aU = [],
          EU = UU.length ? UU[UU.length - 1].dir : Mp.LTR;
        for (let cU = Math.max(0, UU.length - 10); cU < UU.length; cU++) {
          let XU = UU[cU];
          XU.dir != EU || pU.touchesRange(XU.from, XU.to) || aU.push(new CX(pU.mapPos(XU.from, 1), pU.mapPos(XU.to, -1), XU.dir, XU.isolates, !1, XU.order))
        }
        return aU
      }
    }

    function rX(UU, pU, aU) {
      for (let EU = UU.state.facet(pU), cU = EU.length - 1; cU >= 0; cU--) {
        let pU = EU[cU],
          XU = "function" == typeof pU ? pU(UU) : pU;
        XU && RU(XU, aU)
      }
      return aU
    }
    const TX = lU.mac ? "mac" : lU.windows ? "win" : lU.linux ? "linux" : "key";

    function fX(UU, pU) {
      const aU = UU.split(/-(?!$)/);
      let EU, cU, XU, dU, HU = aU[aU.length - 1];
      "Space" == HU && (HU = " ");
      for (let sU = 0; sU < aU.length - 1; ++sU) {
        const UU = aU[sU];
        if (/^(cmd|meta|m)$/i.test(UU)) dU = !0;
        else if (/^a(lt)?$/i.test(UU)) EU = !0;
        else if (/^(c|ctrl|control)$/i.test(UU)) cU = !0;
        else if (/^s(hift)?$/i.test(UU)) XU = !0;
        else {
          if (!/^mod$/i.test(UU)) throw new Error("Unrecognized modifier name: " + UU);
          "mac" == pU ? dU = !0 : cU = !0
        }
      }
      return EU && (HU = "Alt-" + HU), cU && (HU = "Ctrl-" + HU), dU && (HU = "Meta-" + HU), XU && (HU = "Shift-" + HU), HU
    }

    function WX(UU, pU, aU) {
      return pU.altKey && (UU = "Alt-" + UU), pU.ctrlKey && (UU = "Ctrl-" + UU), pU.metaKey && (UU = "Meta-" + UU), !1 !== aU && pU.shiftKey && (UU = "Shift-" + UU), UU
    }
    const qX = EU.A.default(KX.domEventHandlers({
        keydown: (UU, pU) => BX(FX(pU.state), UU, pU, "editor")
      })),
      lX = EU.s.define({
        enables: qX
      }),
      RX = new WeakMap;

    function FX(UU) {
      let pU = UU.facet(lX),
        aU = RX.get(pU);
      return aU || RX.set(pU, aU = xX(pU.reduce(((UU, pU) => UU.concat(pU)), []))), aU
    }

    function PX(UU, pU, aU) {
      return BX(FX(UU.state), pU, UU, aU)
    }
    let IX = null;
    const ZX = 4e3;

    function xX(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TX,
        aU = Object.create(null),
        EU = Object.create(null),
        cU = (UU, pU) => {
          let aU = EU[UU];
          if (null == aU) EU[UU] = pU;
          else if (aU != pU) throw new Error("Key binding " + UU + " is used both as a regular binding and as a multi-stroke prefix")
        },
        XU = (UU, EU, XU, dU, HU) => {
          var sU, hU;
          let DU = aU[UU] || (aU[UU] = Object.create(null)),
            vU = EU.split(/ (?!$)/).map((UU => fX(UU, pU)));
          for (let pU = 1; pU < vU.length; pU++) {
            let aU = vU.slice(0, pU).join(" ");
            cU(aU, !0), DU[aU] || (DU[aU] = {
              preventDefault: !0,
              stopPropagation: !1,
              run: [pU => {
                let EU = IX = {
                  view: pU,
                  prefix: aU,
                  scope: UU
                };
                return setTimeout((() => {
                  IX == EU && (IX = null)
                }), ZX), !0
              }]
            })
          }
          let AU = vU.join(" ");
          cU(AU, !1);
          let nU = DU[AU] || (DU[AU] = {
            preventDefault: !1,
            stopPropagation: !1,
            run: (null === (hU = null === (sU = DU._any) || void 0 === sU ? void 0 : sU.run) || void 0 === hU ? void 0 : hU.slice()) || []
          });
          XU && nU.run.push(XU), dU && (nU.preventDefault = !0), HU && (nU.stopPropagation = !0)
        };
      for (let dU of UU) {
        let UU = dU.scope ? dU.scope.split(" ") : ["editor"];
        if (dU.any)
          for (let pU of UU) {
            let UU = aU[pU] || (aU[pU] = Object.create(null));
            UU._any || (UU._any = {
              preventDefault: !1,
              stopPropagation: !1,
              run: []
            });
            let {
              any: EU
            } = dU;
            for (let pU in UU) UU[pU].run.push((UU => EU(UU, zX)))
          }
        let EU = dU[pU] || dU.key;
        if (EU)
          for (let pU of UU) XU(pU, EU, dU.run, dU.preventDefault, dU.stopPropagation), dU.shift && XU(pU, "Shift-" + EU, dU.shift, dU.preventDefault, dU.stopPropagation)
      }
      return aU
    }
    let zX = null;

    function BX(UU, pU, aU, cU) {
      zX = pU;
      let HU = vU(pU),
        sU = (0, EU.Y)(HU, 0),
        hU = (0, EU.ab)(sU) == HU.length && " " != HU,
        DU = "",
        AU = !1,
        nU = !1,
        MU = !1;
      IX && IX.view == aU && IX.scope == cU && (DU = IX.prefix + " ", jE.indexOf(pU.keyCode) < 0 && (nU = !0, IX = null));
      let KU, VU, bU = new Set,
        CU = UU => {
          if (UU) {
            for (let pU of UU.run)
              if (!bU.has(pU) && (bU.add(pU), pU(aU))) return UU.stopPropagation && (MU = !0), !0;
            UU.preventDefault && (UU.stopPropagation && (MU = !0), nU = !0)
          }
          return !1
        },
        rU = UU[cU];
      return rU && (CU(rU[DU + WX(HU, pU, !hU)]) ? AU = !0 : !hU || !(pU.altKey || pU.metaKey || pU.ctrlKey) || lU.windows && pU.ctrlKey && pU.altKey || lU.mac && pU.altKey && !pU.ctrlKey && !pU.metaKey || !(KU = XU[pU.keyCode]) || KU == HU ? hU && pU.shiftKey && CU(rU[DU + WX(HU, pU, !0)]) && (AU = !0) : (CU(rU[DU + WX(KU, pU, !0)]) || pU.shiftKey && (VU = dU[pU.keyCode]) != HU && VU != KU && CU(rU[DU + WX(VU, pU, !1)])) && (AU = !0), !AU && CU(rU._any) && (AU = !0)), nU && (AU = !0), AU && MU && pU.stopPropagation(), zX = null, AU
    }
    class uX {
      constructor(UU, pU, aU, EU, cU) {
        this.className = UU, this.left = pU, this.top = aU, this.width = EU, this.height = cU
      }
      draw() {
        let UU = document.createElement("div");
        return UU.className = this.className, this.adjust(UU), UU
      }
      update(UU, pU) {
        return pU.className == this.className && (this.adjust(UU), !0)
      }
      adjust(UU) {
        UU.style.left = this.left + "px", UU.style.top = this.top + "px", null != this.width && (UU.style.width = this.width + "px"), UU.style.height = this.height + "px"
      }
      eq(UU) {
        return this.left == UU.left && this.top == UU.top && this.width == UU.width && this.height == UU.height && this.className == UU.className
      }
      static forRange(UU, pU, aU) {
        if (aU.empty) {
          let EU = UU.coordsAtPos(aU.head, aU.assoc || 1);
          if (!EU) return [];
          let cU = YX(UU);
          return [new uX(pU, EU.left - cU.left, EU.top - cU.top, null, EU.bottom - EU.top)]
        }
        return LX(UU, pU, aU)
      }
    }

    function YX(UU) {
      let pU = UU.scrollDOM.getBoundingClientRect();
      return {
        left: (UU.textDirection == Mp.LTR ? pU.left : pU.right - UU.scrollDOM.clientWidth * UU.scaleX) - UU.scrollDOM.scrollLeft * UU.scaleX,
        top: pU.top - UU.scrollDOM.scrollTop * UU.scaleY
      }
    }

    function NX(UU, pU, aU, EU) {
      let cU = UU.coordsAtPos(pU, 2 * aU);
      if (!cU) return EU;
      let XU = UU.dom.getBoundingClientRect(),
        dU = (cU.top + cU.bottom) / 2,
        HU = UU.posAtCoords({
          x: XU.left + 1,
          y: dU
        }),
        sU = UU.posAtCoords({
          x: XU.right - 1,
          y: dU
        });
      return null == HU || null == sU ? EU : {
        from: Math.max(EU.from, Math.min(HU, sU)),
        to: Math.min(EU.to, Math.max(HU, sU))
      }
    }

    function LX(UU, pU, aU) {
      if (aU.to <= UU.viewport.from || aU.from >= UU.viewport.to) return [];
      let EU = Math.max(aU.from, UU.viewport.from),
        cU = Math.min(aU.to, UU.viewport.to),
        XU = UU.textDirection == Mp.LTR,
        dU = UU.contentDOM,
        HU = dU.getBoundingClientRect(),
        sU = YX(UU),
        hU = dU.querySelector(".cm-line"),
        DU = hU && window.getComputedStyle(hU),
        vU = HU.left + (DU ? parseInt(DU.paddingLeft) + Math.min(0, parseInt(DU.textIndent)) : 0),
        AU = HU.right - (DU ? parseInt(DU.paddingRight) : 0),
        nU = DE(UU, EU, 1),
        MU = DE(UU, cU, -1),
        KU = nU.type == BU.Text ? nU : null,
        VU = MU.type == BU.Text ? MU : null;
      if (KU && (UU.lineWrapping || nU.widgetLineBreaks) && (KU = NX(UU, EU, 1, KU)), VU && (UU.lineWrapping || MU.widgetLineBreaks) && (VU = NX(UU, cU, -1, VU)), KU && VU && KU.from == VU.from && KU.to == VU.to) return CU(rU(aU.from, aU.to, KU));
      {
        let pU = KU ? rU(aU.from, null, KU) : TU(nU, !1),
          EU = VU ? rU(null, aU.to, VU) : TU(MU, !0),
          cU = [];
        return (KU || nU).to < (VU || MU).from - (KU && VU ? 1 : 0) || nU.widgetLineBreaks > 1 && pU.bottom + UU.defaultLineHeight / 2 < EU.top ? cU.push(bU(vU, pU.bottom, AU, EU.top)) : pU.bottom < EU.top && UU.elementAtHeight((pU.bottom + EU.top) / 2).type == BU.Text && (pU.bottom = EU.top = (pU.bottom + EU.top) / 2), CU(pU).concat(cU).concat(CU(EU))
      }

      function bU(UU, aU, EU, cU) {
        return new uX(pU, UU - sU.left, aU - sU.top, Math.max(0, EU - UU), cU - aU)
      }

      function CU(UU) {
        let {
          top: pU,
          bottom: aU,
          horizontal: EU
        } = UU, cU = [];
        for (let XU = 0; XU < EU.length; XU += 2) cU.push(bU(EU[XU], pU, EU[XU + 1], aU));
        return cU
      }

      function rU(pU, aU, EU) {
        let cU = 1e9,
          dU = -1e9,
          HU = [];

        function sU(pU, aU, sU, hU, DU) {
          let nU = UU.coordsAtPos(pU, pU == EU.to ? -2 : 2),
            MU = UU.coordsAtPos(sU, sU == EU.from ? 2 : -2);
          nU && MU && (cU = Math.min(nU.top, MU.top, cU), dU = Math.max(nU.bottom, MU.bottom, dU), DU == Mp.LTR ? HU.push(XU && aU ? vU : nU.left, XU && hU ? AU : MU.right) : HU.push(!XU && hU ? vU : MU.left, !XU && aU ? AU : nU.right))
        }
        let hU = null !== pU && void 0 !== pU ? pU : EU.from,
          DU = null !== aU && void 0 !== aU ? aU : EU.to;
        for (let XU of UU.MpU)
          if (XU.to > hU && XU.from < DU)
            for (let EU = Math.max(XU.from, hU), cU = Math.min(XU.to, DU);;) {
              let XU = UU.state.doc.lineAt(EU);
              for (let dU of UU.bidiSpans(XU)) {
                let UU = dU.from + XU.from,
                  HU = dU.to + XU.from;
                if (UU >= cU) break;
                HU > EU && sU(Math.max(UU, EU), null == pU && UU <= hU, Math.min(HU, cU), null == aU && HU >= DU, dU.dir)
              }
              if (EU = XU.to + 1, EU >= cU) break
            }
        return 0 == HU.length && sU(hU, null == pU, DU, null == aU, UU.textDirection), {
          top: cU,
          bottom: dU,
          horizontal: HU
        }
      }

      function TU(UU, pU) {
        let aU = HU.top + (pU ? UU.top : UU.bottom);
        return {
          top: aU,
          bottom: aU,
          horizontal: []
        }
      }
    }
    class GX {
      constructor(UU, pU) {
        this.view = UU, this.layer = pU, this.drawn = [], this.scaleX = 1, this.scaleY = 1, this.measureReq = {
          read: this.measure.bind(this),
          write: this.draw.bind(this)
        }, this.dom = UU.scrollDOM.appendChild(document.createElement("div")), this.dom.classList.add("cm-layer"), pU.above && this.dom.classList.add("cm-layer-above"), pU.class && this.dom.classList.add(pU.class), this.scale(), this.dom.setAttribute("aria-hidden", "true"), this.setOrder(UU.state), UU.requestMeasure(this.measureReq), pU.mount && pU.mount(this.dom, UU)
      }
      update(UU) {
        UU.startState.facet(SX) != UU.state.facet(SX) && this.setOrder(UU.state), (this.layer.update(UU, this.dom) || UU.geometryChanged) && (this.scale(), UU.view.requestMeasure(this.measureReq))
      }
      docViewUpdate(UU) {
        !1 !== this.layer.updateOnDocViewUpdate && UU.requestMeasure(this.measureReq)
      }
      setOrder(UU) {
        let pU = 0,
          aU = UU.facet(SX);
        for (; pU < aU.length && aU[pU] != this.layer;) pU++;
        this.dom.style.zIndex = String((this.layer.above ? 150 : -1) - pU)
      }
      measure() {
        return this.layer.markers(this.view)
      }
      scale() {
        let {
          scaleX: UU,
          scaleY: pU
        } = this.view;
        UU == this.scaleX && pU == this.scaleY || (this.scaleX = UU, this.scaleY = pU, this.dom.style.transform = `scale(${1/UU}, ${1/pU})`)
      }
      draw(UU) {
        if (UU.length != this.drawn.length || UU.some(((UU, pU) => {
            return aU = UU, EU = this.drawn[pU], !(aU.constructor == EU.constructor && aU.eq(EU));
            var aU, EU
          }))) {
          let pU = this.dom.firstChild,
            aU = 0;
          for (let EU of UU) EU.update && pU && EU.constructor && this.drawn[aU].constructor && EU.update(pU, this.drawn[aU]) ? (pU = pU.nextSibling, aU++) : this.dom.insertBefore(EU.draw(), pU);
          for (; pU;) {
            let UU = pU.nextSibling;
            pU.remove(), pU = UU
          }
          this.drawn = UU, lU.webkit && (this.dom.style.display = this.dom.firstChild ? "" : "none")
        }
      }
      destroy() {
        this.layer.destroy && this.layer.destroy(this.dom, this.view), this.dom.remove()
      }
    }
    const SX = EU.s.define();

    function iX(UU) {
      return [Xa.define((pU => new GX(pU, UU))), SX.of(UU)]
    }
    const jX = EU.s.define({
      combine: UU => (0, EU.db)(UU, {
        cursorBlinkRate: 1200,
        drawRangeCursor: !0,
        iosSelectionHandles: !0
      }, {
        cursorBlinkRate: (UU, pU) => Math.min(UU, pU),
        drawRangeCursor: (UU, pU) => UU || pU
      })
    });

    function eX() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [jX.of(UU), tX, yX, kX, gp.of(!0)]
    }

    function QX(UU) {
      return UU.startState.facet(jX) != UU.state.facet(jX)
    }
    const tX = iX({
      above: !0,
      markers(UU) {
        let {
          state: pU
        } = UU, aU = pU.facet(jX), cU = [];
        for (let XU of pU.selection.LA) {
          let dU = XU == pU.selection.main;
          if (XU.empty || aU.drawRangeCursor && !(dU && lU.ios && aU.iosSelectionHandles)) {
            let pU = dU ? "cm-cursor cm-cursor-primary" : "cm-cursor cm-cursor-secondary",
              aU = XU.empty ? XU : EU.n.cursor(XU.head, XU.assoc);
            for (let EU of uX.forRange(UU, pU, aU)) cU.push(EU)
          }
        }
        return cU
      },
      update(UU, pU) {
        UU.transactions.some((UU => UU.selection)) && (pU.style.animationName = "cm-blink" == pU.style.animationName ? "cm-blink2" : "cm-blink");
        let aU = QX(UU);
        return aU && JX(UU.state, pU), UU.docChanged || UU.selectionSet || aU
      },
      mount(UU, pU) {
        JX(pU.state, UU)
      },
      class: "cm-cursorLayer"
    });

    function JX(UU, pU) {
      pU.style.animationDuration = UU.facet(jX).cursorBlinkRate + "ms"
    }
    const yX = iX({
        above: !1,
        markers(UU) {
          let pU = [],
            {
              main: aU,
              LA: cU
            } = UU.state.selection;
          for (let EU of cU)
            if (!EU.empty)
              for (let aU of uX.forRange(UU, "cm-selectionBackground", EU)) pU.push(aU);
          if (lU.ios && !aU.empty && UU.state.facet(jX).iosSelectionHandles) {
            for (let cU of uX.forRange(UU, "cm-selectionHandle cm-selectionHandle-start", EU.n.cursor(aU.from, 1))) pU.push(cU);
            for (let cU of uX.forRange(UU, "cm-selectionHandle cm-selectionHandle-end", EU.n.cursor(aU.to, 1))) pU.push(cU)
          }
          return pU
        },
        update: (UU, pU) => UU.docChanged || UU.selectionSet || UU.viewportChanged || QX(UU),
        class: "cm-selectionLayer"
      }),
      kX = EU.A.highest(KX.theme({
        ".cm-line": {
          "& ::selection, &::selection": {
            backgroundColor: "transparent !important"
          },
          caretColor: "transparent !important"
        },
        ".cm-content": {
          caretColor: "transparent !important",
          "& :focus": {
            caretColor: "initial !important",
            "&::selection, & ::selection": {
              backgroundColor: "Highlight !important"
            }
          }
        }
      })),
      oX = EU.L.define({
        map: (UU, pU) => null == UU ? null : pU.mapPos(UU)
      }),
      gX = EU.P.define({
        create: () => null,
        update: (UU, pU) => (null != UU && (UU = pU.changes.mapPos(UU)), pU.effects.reduce(((UU, pU) => pU.is(oX) ? pU.value : UU), UU))
      }),
      mX = Xa.fromClass(class {
        constructor(UU) {
          this.view = UU, this.cursor = null, this.measureReq = {
            read: this.readPos.bind(this),
            write: this.drawCursor.bind(this)
          }
        }
        update(UU) {
          var pU;
          let aU = UU.state.field(gX);
          null == aU ? null != this.cursor && (null === (pU = this.cursor) || void 0 === pU || pU.remove(), this.cursor = null) : (this.cursor || (this.cursor = this.view.scrollDOM.appendChild(document.createElement("div")), this.cursor.className = "cm-dropCursor"), (UU.startState.field(gX) != aU || UU.docChanged || UU.geometryChanged) && this.view.requestMeasure(this.measureReq))
        }
        readPos() {
          let {
            view: UU
          } = this, pU = UU.state.field(gX), aU = null != pU && UU.coordsAtPos(pU);
          if (!aU) return null;
          let EU = UU.scrollDOM.getBoundingClientRect();
          return {
            left: aU.left - EU.left + UU.scrollDOM.scrollLeft * UU.scaleX,
            top: aU.top - EU.top + UU.scrollDOM.scrollTop * UU.scaleY,
            height: aU.bottom - aU.top
          }
        }
        drawCursor(UU) {
          if (this.cursor) {
            let {
              scaleX: pU,
              scaleY: aU
            } = this.view;
            UU ? (this.cursor.style.left = UU.left / pU + "px", this.cursor.style.top = UU.top / aU + "px", this.cursor.style.height = UU.height / aU + "px") : this.cursor.style.left = "-100000px"
          }
        }
        destroy() {
          this.cursor && this.cursor.remove()
        }
        setDropPos(UU) {
          this.view.state.field(gX) != UU && this.view.dispatch({
            effects: oX.of(UU)
          })
        }
      }, {
        eventObservers: {
          dragover(UU) {
            this.setDropPos(this.view.posAtCoords({
              x: UU.clientX,
              y: UU.clientY
            }))
          },
          dragleave(UU) {
            UU.target != this.view.contentDOM && this.view.contentDOM.contains(UU.relatedTarget) || this.setDropPos(null)
          },
          dragend() {
            this.setDropPos(null)
          },
          drop() {
            this.setDropPos(null)
          }
        }
      });

    function wX() {
      return [gX, mX]
    }

    function OX(UU, pU, aU, EU, cU) {
      pU.lastIndex = 0;
      for (let XU, dU = UU.iterRange(aU, EU), HU = aU; !dU.next().done; HU += dU.value.length)
        if (!dU.lineBreak)
          for (; XU = pU.exec(dU.value);) cU(HU + XU.index, XU)
    }

    function Ud(UU, pU) {
      let aU = UU.MpU;
      if (1 == aU.length && aU[0].from == UU.viewport.from && aU[0].to == UU.viewport.to) return aU;
      let EU = [];
      for (let {
          from: cU,
          to: XU
        }
        of aU) cU = Math.max(UU.state.doc.lineAt(cU).from, cU - pU), XU = Math.min(UU.state.doc.lineAt(XU).to, XU + pU), EU.length && EU[EU.length - 1].to >= cU ? EU[EU.length - 1].to = XU : EU.push({
        from: cU,
        to: XU
      });
      return EU
    }
    class pd {
      constructor(UU) {
        const {
          regexp: pU,
          decoration: aU,
          decorate: EU,
          boundary: cU,
          maxLength: XU = 1e3
        } = UU;
        if (!pU.global) throw new RangeError("The regular expression given to MatchDecorator should have its 'g' flag set");
        if (this.regexp = pU, EU) this.addMatch = (UU, pU, aU, cU) => EU(cU, aU, aU + UU[0].length, UU, pU);
        else if ("function" == typeof aU) this.addMatch = (UU, pU, EU, cU) => {
          let XU = aU(UU, pU, EU);
          XU && cU(EU, EU + UU[0].length, XU)
        };
        else {
          if (!aU) throw new RangeError("Either 'decorate' or 'decoration' should be provided to MatchDecorator");
          this.addMatch = (UU, pU, EU, cU) => cU(EU, EU + UU[0].length, aU)
        }
        this.boundary = cU, this.maxLength = XU
      }
      createDeco(UU) {
        let pU = new EU.E,
          aU = pU.add.bind(pU);
        for (let {
            from: EU,
            to: cU
          }
          of Ud(UU, this.maxLength)) OX(UU.state.doc, this.regexp, EU, cU, ((pU, EU) => this.addMatch(EU, UU, pU, aU)));
        return pU.finish()
      }
      updateDeco(UU, pU) {
        let aU = 1e9,
          EU = -1;
        return UU.docChanged && UU.changes.iterChanges(((pU, cU, XU, dU) => {
          dU >= UU.view.viewport.from && XU <= UU.view.viewport.to && (aU = Math.min(XU, aU), EU = Math.max(dU, EU))
        })), UU.viewportMoved || EU - aU > 1e3 ? this.createDeco(UU.view) : EU > -1 ? this.updateRange(UU.view, pU.map(UU.changes), aU, EU) : pU
      }
      updateRange(UU, pU, aU, EU) {
        for (let cU of UU.MpU) {
          let XU = Math.max(cU.from, aU),
            dU = Math.min(cU.to, EU);
          if (dU >= XU) {
            let aU = UU.state.doc.lineAt(XU),
              EU = aU.to < dU ? UU.state.doc.lineAt(dU) : aU,
              HU = Math.max(cU.from, aU.from),
              sU = Math.min(cU.to, EU.to);
            if (this.boundary) {
              for (; XU > aU.from; XU--)
                if (this.boundary.test(aU.text[XU - 1 - aU.from])) {
                  HU = XU;
                  break
                } for (; dU < EU.to; dU++)
                if (this.boundary.test(EU.text[dU - EU.from])) {
                  sU = dU;
                  break
                }
            }
            let hU, DU = [],
              vU = (UU, pU, aU) => DU.push(aU.range(UU, pU));
            if (aU == EU)
              for (this.regexp.lastIndex = HU - aU.from;
                (hU = this.regexp.exec(aU.text)) && hU.index < sU - aU.from;) this.addMatch(hU, UU, hU.index + aU.from, vU);
            else OX(UU.state.doc, this.regexp, HU, sU, ((pU, aU) => this.addMatch(aU, UU, pU, vU)));
            pU = pU.update({
              filterFrom: HU,
              filterTo: sU,
              filter: (UU, pU) => UU < HU || pU > sU,
              add: DU
            })
          }
        }
        return pU
      }
    }
    const Ed = null != /x/.unicode ? "gu" : "g",
      cd = new RegExp("[\0-\b\n-\x1f\x7f-\x9f\xad\u061c\u200b\u200e\u200f\u2028\u2029\u202d\u202e\u2066\u2067\u2069\ufeff\ufff9-\ufffc]", Ed),
      Xd = {
        0: "null",
        7: "bell",
        8: "backspace",
        10: "newline",
        11: "vertical tab",
        13: "carriage return",
        27: "escape",
        8203: "zero width space",
        8204: "zero width non-joiner",
        8205: "zero width joiner",
        8206: "left-to-right mark",
        8207: "right-to-left mark",
        8232: "line separator",
        8237: "left-to-right override",
        8238: "right-to-left override",
        8294: "left-to-right isolate",
        8295: "right-to-left isolate",
        8297: "pop directional isolate",
        8233: "paragraph separator",
        65279: "zero width no-break space",
        65532: "object replacement"
      };
    let dd = null;

    function Hd() {
      var UU;
      if (null == dd && "undefined" != typeof document && document.body) {
        let pU = document.body.style;
        dd = null != (null !== (UU = pU.tabSize) && void 0 !== UU ? UU : pU.MozTabSize)
      }
      return dd || !1
    }
    const sd = EU.s.define({
      combine(UU) {
        let pU = (0, EU.db)(UU, {
          render: null,
          specialChars: cd,
          addSpecialChars: null
        });
        return (pU.replaceTabs = !Hd()) && (pU.specialChars = new RegExp("\t|" + pU.specialChars.source, Ed)), pU.addSpecialChars && (pU.specialChars = new RegExp(pU.specialChars.source + "|" + pU.addSpecialChars.source, Ed)), pU
      }
    });

    function hd() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [sd.of(UU), Dd || (Dd = Xa.fromClass(class {
        constructor(UU) {
          this.view = UU, this.Gc = uU.none, this.decorationCache = Object.create(null), this.decorator = this.makeDecorator(UU.state.facet(sd)), this.Gc = this.decorator.createDeco(UU)
        }
        makeDecorator(UU) {
          return new pd({
            regexp: UU.specialChars,
            decoration: (pU, aU, cU) => {
              let {
                doc: XU
              } = aU.state, dU = (0, EU.Y)(pU[0], 0);
              if (9 == dU) {
                let UU = XU.lineAt(cU),
                  pU = aU.state.tabSize,
                  dU = (0, EU.eb)(UU.text, pU, cU - UU.from);
                return uU.replace({
                  widget: new nd((pU - dU % pU) * this.view.defaultCharacterWidth / this.view.scaleX)
                })
              }
              return this.decorationCache[dU] || (this.decorationCache[dU] = uU.replace({
                widget: new Ad(UU, dU)
              }))
            },
            boundary: UU.replaceTabs ? void 0 : /[^]/
          })
        }
        update(UU) {
          let pU = UU.state.facet(sd);
          UU.startState.facet(sd) != pU ? (this.decorator = this.makeDecorator(pU), this.Gc = this.decorator.createDeco(UU.view)) : this.Gc = this.decorator.updateDeco(UU, this.Gc)
        }
      }, {
        Gc: UU => UU.Gc
      }))]
    }
    let Dd = null;

    function vd(UU) {
      return UU >= 32 ? "\u2022" : 10 == UU ? "\u2424" : String.fromCharCode(9216 + UU)
    }
    class Ad extends zU {
      constructor(UU, pU) {
        super(), this.options = UU, this.code = pU
      }
      eq(UU) {
        return UU.code == this.code
      }
      toDOM(UU) {
        let pU = vd(this.code),
          aU = UU.state.phrase("Control character") + " " + (Xd[this.code] || "0x" + this.code.toString(16)),
          EU = this.options.render && this.options.render(this.code, aU, pU);
        if (EU) return EU;
        let cU = document.createElement("span");
        return cU.textContent = pU, cU.title = aU, cU.setAttribute("aria-label", aU), cU.className = "cm-specialChar", cU
      }
      ignoreEvent() {
        return !1
      }
    }
    class nd extends zU {
      constructor(UU) {
        super(), this.width = UU
      }
      eq(UU) {
        return UU.width == this.width
      }
      toDOM() {
        let UU = document.createElement("span");
        return UU.textContent = "\t", UU.className = "cm-tab", UU.style.width = this.width + "px", UU
      }
      ignoreEvent() {
        return !1
      }
    }

    function Md() {
      return Vd
    }
    const Kd = uU.line({
        class: "cm-activeLine"
      }),
      Vd = Xa.fromClass(class {
        constructor(UU) {
          this.Gc = this.getDeco(UU)
        }
        update(UU) {
          (UU.docChanged || UU.selectionSet) && (this.Gc = this.getDeco(UU.view))
        }
        getDeco(UU) {
          let pU = -1,
            aU = [];
          for (let EU of UU.state.selection.LA) {
            let cU = UU.lineBlockAt(EU.head);
            cU.from > pU && (aU.push(Kd.range(cU.from)), pU = cU.from)
          }
          return uU.set(aU)
        }
      }, {
        Gc: UU => UU.Gc
      });
    class bd extends zU {
      constructor(UU) {
        super(), this.content = UU
      }
      toDOM(UU) {
        let pU = document.createElement("span");
        return pU.className = "cm-placeholder", pU.style.pointerEvents = "none", pU.appendChild("string" == typeof this.content ? document.createTextNode(this.content) : "function" == typeof this.content ? this.content(UU) : this.content.cloneNode(!0)), pU.setAttribute("aria-hidden", "true"), pU
      }
      coordsAt(UU) {
        let pU = UU.firstChild ? tU(UU.firstChild) : [];
        if (!pU.length) return null;
        let aU = window.getComputedStyle(UU.parentNode),
          EU = mU(pU[0], "rtl" != aU.direction),
          cU = parseInt(aU.lineHeight);
        return EU.bottom - EU.top > 1.5 * cU ? {
          left: EU.left,
          right: EU.right,
          top: EU.top,
          bottom: EU.top + cU
        } : EU
      }
      ignoreEvent() {
        return !1
      }
    }

    function Cd(UU) {
      let pU = Xa.fromClass(class {
        constructor(pU) {
          this.view = pU, this.placeholder = UU ? uU.set([uU.widget({
            widget: new bd(UU),
            side: 1
          }).range(0)]) : uU.none
        }
        get Gc() {
          return this.view.state.doc.length ? uU.none : this.placeholder
        }
      }, {
        Gc: UU => UU.Gc
      });
      return "string" == typeof UU ? [pU, KX.contentAttributes.of({
        "aria-placeholder": UU
      })] : pU
    }
    const rd = 2e3;

    function Td(UU, pU, aU) {
      let cU = Math.min(pU.line, aU.line),
        XU = Math.max(pU.line, aU.line),
        dU = [];
      if (pU.off > rd || aU.off > rd || pU.col < 0 || aU.col < 0) {
        let HU = Math.min(pU.off, aU.off),
          sU = Math.max(pU.off, aU.off);
        for (let pU = cU; pU <= XU; pU++) {
          let aU = UU.doc.line(pU);
          aU.length <= sU && dU.push(EU.n.range(aU.from + HU, aU.to + sU))
        }
      } else {
        let HU = Math.min(pU.col, aU.col),
          sU = Math.max(pU.col, aU.col);
        for (let pU = cU; pU <= XU; pU++) {
          let aU = UU.doc.line(pU),
            cU = (0, EU.kb)(aU.text, HU, UU.tabSize, !0);
          if (cU < 0) dU.push(EU.n.cursor(aU.to));
          else {
            let pU = (0, EU.kb)(aU.text, sU, UU.tabSize);
            dU.push(EU.n.range(aU.from + cU, aU.from + pU))
          }
        }
      }
      return dU
    }

    function fd(UU, pU) {
      let aU = UU.coordsAtPos(UU.viewport.from);
      return aU ? Math.round(Math.abs((aU.left - pU) / UU.defaultCharacterWidth)) : -1
    }

    function Wd(UU, pU) {
      let aU = UU.posAtCoords({
          x: pU.clientX,
          y: pU.clientY
        }, !1),
        cU = UU.state.doc.lineAt(aU),
        XU = aU - cU.from,
        dU = XU > rd ? -1 : XU == cU.length ? fd(UU, pU.clientX) : (0, EU.eb)(cU.text, UU.state.tabSize, aU - cU.from);
      return {
        line: cU.number,
        col: dU,
        off: XU
      }
    }

    function qd(UU, pU) {
      let aU = Wd(UU, pU),
        cU = UU.state.selection;
      return aU ? {
        update(UU) {
          if (UU.docChanged) {
            let pU = UU.changes.mapPos(UU.startState.doc.line(aU.line).from),
              EU = UU.state.doc.lineAt(pU);
            aU = {
              line: EU.number,
              col: aU.col,
              off: Math.min(aU.off, EU.length)
            }, cU = cU.map(UU.changes)
          }
        },
        get(pU, XU, dU) {
          let HU = Wd(UU, pU);
          if (!HU) return cU;
          let sU = Td(UU.state, aU, HU);
          return sU.length ? dU ? EU.n.create(sU.concat(cU.LA)) : EU.n.create(sU) : cU
        }
      } : null
    }

    function ld(UU) {
      let pU = (null === UU || void 0 === UU ? void 0 : UU.eventFilter) || (UU => UU.altKey && 0 == UU.button);
      return KX.mouseSelectionStyle.of(((UU, aU) => pU(aU) ? qd(UU, aU) : null))
    }
    const Rd = {
        Alt: [18, UU => !!UU.altKey],
        Control: [17, UU => !!UU.ctrlKey],
        Shift: [16, UU => !!UU.shiftKey],
        Meta: [91, UU => !!UU.metaKey]
      },
      Fd = {
        style: "cursor: crosshair"
      };

    function Pd() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        [pU, aU] = Rd[UU.key || "Alt"],
        EU = Xa.fromClass(class {
          constructor(UU) {
            this.view = UU, this.isDown = !1
          }
          set(UU) {
            this.isDown != UU && (this.isDown = UU, this.view.update([]))
          }
        }, {
          eventObservers: {
            keydown(UU) {
              this.set(UU.keyCode == pU || aU(UU))
            },
            keyup(UU) {
              UU.keyCode != pU && aU(UU) || this.set(!1)
            },
            mousemove(UU) {
              this.set(aU(UU))
            }
          }
        });
      return [EU, KX.contentAttributes.of((UU => {
        var pU;
        return (null === (pU = UU.plugin(EU)) || void 0 === pU ? void 0 : pU.isDown) ? Fd : null
      }))]
    }
    const Id = "-10000px";
    class Zd {
      constructor(UU, pU, aU, EU) {
        this.facet = pU, this.createTooltipView = aU, this.removeTooltipView = EU, this.input = UU.state.facet(pU), this.tooltips = this.input.filter((UU => UU));
        let cU = null;
        this.tooltipViews = this.tooltips.map((UU => cU = aU(UU, cU)))
      }
      update(UU, pU) {
        var aU;
        let EU = UU.state.facet(this.facet),
          cU = EU.filter((UU => UU));
        if (EU === this.input) {
          for (let pU of this.tooltipViews) pU.update && pU.update(UU);
          return !1
        }
        let XU = [],
          dU = pU ? [] : null;
        for (let HU = 0; HU < cU.length; HU++) {
          let aU = cU[HU],
            EU = -1;
          if (aU) {
            for (let UU = 0; UU < this.tooltips.length; UU++) {
              let pU = this.tooltips[UU];
              pU && pU.create == aU.create && (EU = UU)
            }
            if (EU < 0) XU[HU] = this.createTooltipView(aU, HU ? XU[HU - 1] : null), dU && (dU[HU] = !!aU.above);
            else {
              let aU = XU[HU] = this.tooltipViews[EU];
              dU && (dU[HU] = pU[EU]), aU.update && aU.update(UU)
            }
          }
        }
        for (let HU of this.tooltipViews) XU.indexOf(HU) < 0 && (this.removeTooltipView(HU), null === (aU = HU.destroy) || void 0 === aU || aU.call(HU));
        return pU && (dU.forEach(((UU, aU) => pU[aU] = UU)), pU.length = dU.length), this.input = EU, this.tooltips = cU, this.tooltipViews = XU, !0
      }
    }

    function xd(UU) {
      let pU = UU.dom.ownerDocument.documentElement;
      return {
        top: 0,
        left: 0,
        bottom: pU.clientHeight,
        right: pU.clientWidth
      }
    }
    const zd = EU.s.define({
        combine: UU => {
          var pU, aU, EU;
          return {
            position: lU.ios ? "absolute" : (null === (pU = UU.find((UU => UU.position))) || void 0 === pU ? void 0 : pU.position) || "fixed",
            parent: (null === (aU = UU.find((UU => UU.parent))) || void 0 === aU ? void 0 : aU.parent) || null,
            tooltipSpace: (null === (EU = UU.find((UU => UU.tooltipSpace))) || void 0 === EU ? void 0 : EU.tooltipSpace) || xd
          }
        }
      }),
      Bd = new WeakMap,
      ud = Xa.fromClass(class {
        constructor(UU) {
          this.view = UU, this.above = [], this.inView = !0, this.madeAbsolute = !1, this.lastTransaction = 0, this.measureTimeout = -1;
          let pU = UU.state.facet(zd);
          this.position = pU.position, this.parent = pU.parent, this.classes = UU.themeClasses, this.createContainer(), this.measureReq = {
            read: this.readMeasure.bind(this),
            write: this.writeMeasure.bind(this),
            key: this
          }, this.resizeObserver = "function" == typeof ResizeObserver ? new ResizeObserver((() => this.measureSoon())) : null, this.manager = new Zd(UU, Gd, ((UU, pU) => this.createTooltip(UU, pU)), (UU => {
            this.resizeObserver && this.resizeObserver.unobserve(UU.dom), UU.dom.remove()
          })), this.above = this.manager.tooltips.map((UU => !!UU.above)), this.intersectionObserver = "function" == typeof IntersectionObserver ? new IntersectionObserver((UU => {
            Date.now() > this.lastTransaction - 50 && UU.length > 0 && UU[UU.length - 1].intersectionRatio < 1 && this.measureSoon()
          }), {
            threshold: [1]
          }) : null, this.observeIntersection(), UU.win.addEventListener("resize", this.measureSoon = this.measureSoon.bind(this)), this.maybeMeasure()
        }
        createContainer() {
          this.parent ? (this.container = document.createElement("div"), this.container.style.position = "relative", this.container.className = this.view.themeClasses, this.parent.appendChild(this.container)) : this.container = this.view.dom
        }
        observeIntersection() {
          if (this.intersectionObserver) {
            this.intersectionObserver.disconnect();
            for (let UU of this.manager.tooltipViews) this.intersectionObserver.observe(UU.dom)
          }
        }
        measureSoon() {
          this.measureTimeout < 0 && (this.measureTimeout = setTimeout((() => {
            this.measureTimeout = -1, this.maybeMeasure()
          }), 50))
        }
        update(UU) {
          UU.transactions.length && (this.lastTransaction = Date.now());
          let pU = this.manager.update(UU, this.above);
          pU && this.observeIntersection();
          let aU = pU || UU.geometryChanged,
            EU = UU.state.facet(zd);
          if (EU.position != this.position && !this.madeAbsolute) {
            this.position = EU.position;
            for (let UU of this.manager.tooltipViews) UU.dom.style.position = this.position;
            aU = !0
          }
          if (EU.parent != this.parent) {
            this.parent && this.container.remove(), this.parent = EU.parent, this.createContainer();
            for (let UU of this.manager.tooltipViews) this.container.appendChild(UU.dom);
            aU = !0
          } else this.parent && this.view.themeClasses != this.classes && (this.classes = this.container.className = this.view.themeClasses);
          aU && this.maybeMeasure()
        }
        createTooltip(UU, pU) {
          let aU = UU.create(this.view),
            EU = pU ? pU.dom : null;
          if (aU.dom.classList.add("cm-tooltip"), UU.arrow && !aU.dom.querySelector(".cm-tooltip > .cm-tooltip-arrow")) {
            let UU = document.createElement("div");
            UU.className = "cm-tooltip-arrow", aU.dom.appendChild(UU)
          }
          return aU.dom.style.position = this.position, aU.dom.style.top = Id, aU.dom.style.left = "0px", this.container.insertBefore(aU.dom, EU), aU.mount && aU.mount(this.view), this.resizeObserver && this.resizeObserver.observe(aU.dom), aU
        }
        destroy() {
          var UU, pU, aU;
          this.view.win.removeEventListener("resize", this.measureSoon);
          for (let EU of this.manager.tooltipViews) EU.dom.remove(), null === (UU = EU.destroy) || void 0 === UU || UU.call(EU);
          this.parent && this.container.remove(), null === (pU = this.resizeObserver) || void 0 === pU || pU.disconnect(), null === (aU = this.intersectionObserver) || void 0 === aU || aU.disconnect(), clearTimeout(this.measureTimeout)
        }
        readMeasure() {
          let UU = 1,
            pU = 1,
            aU = !1;
          if ("fixed" == this.position && this.manager.tooltipViews.length) {
            let {
              dom: UU
            } = this.manager.tooltipViews[0];
            if (lU.safari) {
              let pU = UU.getBoundingClientRect();
              aU = Math.abs(pU.top + 1e4) > 1 || Math.abs(pU.left) > 1
            } else aU = !!UU.offsetParent && UU.offsetParent != this.container.ownerDocument.body
          }
          if (aU || "absolute" == this.position)
            if (this.parent) {
              let aU = this.parent.getBoundingClientRect();
              aU.width && aU.height && (UU = aU.width / this.parent.offsetWidth, pU = aU.height / this.parent.offsetHeight)
            } else({
              scaleX: UU,
              scaleY: pU
            } = this.view.viewState);
          let EU = this.view.scrollDOM.getBoundingClientRect(),
            cU = Va(this.view);
          return {
            visible: {
              left: EU.left + cU.left,
              top: EU.top + cU.top,
              right: EU.right - cU.right,
              bottom: EU.bottom - cU.bottom
            },
            parent: this.parent ? this.container.getBoundingClientRect() : this.view.dom.getBoundingClientRect(),
            pos: this.manager.tooltips.map(((UU, pU) => {
              let aU = this.manager.tooltipViews[pU];
              return aU.getCoords ? aU.getCoords(UU.pos) : this.view.coordsAtPos(UU.pos)
            })),
            size: this.manager.tooltipViews.map((UU => {
              let {
                dom: pU
              } = UU;
              return pU.getBoundingClientRect()
            })),
            space: this.view.state.facet(zd).tooltipSpace(this.view),
            scaleX: UU,
            scaleY: pU,
            makeAbsolute: aU
          }
        }
        writeMeasure(UU) {
          var pU;
          if (UU.makeAbsolute) {
            this.madeAbsolute = !0, this.position = "absolute";
            for (let UU of this.manager.tooltipViews) UU.dom.style.position = "absolute"
          }
          let {
            visible: aU,
            space: EU,
            scaleX: cU,
            scaleY: XU
          } = UU, dU = [];
          for (let HU = 0; HU < this.manager.tooltips.length; HU++) {
            let sU = this.manager.tooltips[HU],
              hU = this.manager.tooltipViews[HU],
              {
                dom: DU
              } = hU,
              vU = UU.pos[HU],
              AU = UU.size[HU];
            if (!vU || !1 !== sU.clip && (vU.bottom <= Math.max(aU.top, EU.top) || vU.top >= Math.min(aU.bottom, EU.bottom) || vU.right < Math.max(aU.left, EU.left) - .1 || vU.left > Math.min(aU.right, EU.right) + .1)) {
              DU.style.top = Id;
              continue
            }
            let nU = sU.arrow ? hU.dom.querySelector(".cm-tooltip-arrow") : null,
              MU = nU ? 7 : 0,
              KU = AU.right - AU.left,
              VU = null !== (pU = Bd.get(hU)) && void 0 !== pU ? pU : AU.bottom - AU.top,
              bU = hU.offset || Ld,
              CU = this.view.textDirection == Mp.LTR,
              rU = AU.width > EU.right - EU.left ? CU ? EU.left : EU.right - AU.width : CU ? Math.max(EU.left, Math.min(vU.left - (nU ? 14 : 0) + bU.x, EU.right - KU)) : Math.min(Math.max(EU.left, vU.left - KU + (nU ? 14 : 0) - bU.x), EU.right - KU),
              TU = this.above[HU];
            !sU.strictSide && (TU ? vU.top - VU - MU - bU.y < EU.top : vU.bottom + VU + MU + bU.y > EU.bottom) && TU == EU.bottom - vU.bottom > vU.top - EU.top && (TU = this.above[HU] = !TU);
            let fU = (TU ? vU.top - EU.top : EU.bottom - vU.bottom) - MU;
            if (fU < VU && !1 !== hU.resize) {
              if (fU < this.view.defaultLineHeight) {
                DU.style.top = Id;
                continue
              }
              Bd.set(hU, VU), DU.style.height = (VU = fU) / XU + "px"
            } else DU.style.height && (DU.style.height = "");
            let WU = TU ? vU.top - VU - MU - bU.y : vU.bottom + MU + bU.y,
              qU = rU + KU;
            if (!0 !== hU.overlap)
              for (let UU of dU) UU.left < qU && UU.right > rU && UU.top < WU + VU && UU.bottom > WU && (WU = TU ? UU.top - VU - 2 - MU : UU.bottom + MU + 2);
            if ("absolute" == this.position ? (DU.style.top = (WU - UU.parent.top) / XU + "px", Yd(DU, (rU - UU.parent.left) / cU)) : (DU.style.top = WU / XU + "px", Yd(DU, rU / cU)), nU) {
              let UU = vU.left + (CU ? bU.x : -bU.x) - (rU + 14 - 7);
              nU.style.left = UU / cU + "px"
            }!0 !== hU.overlap && dU.push({
              left: rU,
              top: WU,
              right: qU,
              bottom: WU + VU
            }), DU.classList.toggle("cm-tooltip-above", TU), DU.classList.toggle("cm-tooltip-below", !TU), hU.positioned && hU.positioned(UU.space)
          }
        }
        maybeMeasure() {
          if (this.manager.tooltips.length && (this.view.inView && this.view.requestMeasure(this.measureReq), this.inView != this.view.inView && (this.inView = this.view.inView, !this.inView)))
            for (let UU of this.manager.tooltipViews) UU.dom.style.top = Id
        }
      }, {
        eventObservers: {
          scroll() {
            this.maybeMeasure()
          }
        }
      });

    function Yd(UU, pU) {
      let aU = parseInt(UU.style.left, 10);
      (isNaN(aU) || Math.abs(pU - aU) > 1) && (UU.style.left = pU + "px")
    }
    const Nd = KX.baseTheme({
        ".cm-tooltip": {
          zIndex: 500,
          boxSizing: "border-box"
        },
        "&light .cm-tooltip": {
          border: "1px solid #bbb",
          backgroundColor: "#f5f5f5"
        },
        "&light .cm-tooltip-section:not(:first-child)": {
          borderTop: "1px solid #bbb"
        },
        "&dark .cm-tooltip": {
          backgroundColor: "#333338",
          color: "white"
        },
        ".cm-tooltip-arrow": {
          height: "7px",
          width: "14px",
          position: "absolute",
          zIndex: -1,
          overflow: "hidden",
          "&:before, &:after": {
            content: "''",
            position: "absolute",
            width: 0,
            height: 0,
            borderLeft: "7px solid transparent",
            borderRight: "7px solid transparent"
          },
          ".cm-tooltip-above &": {
            bottom: "-7px",
            "&:before": {
              borderTop: "7px solid #bbb"
            },
            "&:after": {
              borderTop: "7px solid #f5f5f5",
              bottom: "1px"
            }
          },
          ".cm-tooltip-below &": {
            top: "-7px",
            "&:before": {
              borderBottom: "7px solid #bbb"
            },
            "&:after": {
              borderBottom: "7px solid #f5f5f5",
              top: "1px"
            }
          }
        },
        "&dark .cm-tooltip .cm-tooltip-arrow": {
          "&:before": {
            borderTopColor: "#333338",
            borderBottomColor: "#333338"
          },
          "&:after": {
            borderTopColor: "transparent",
            borderBottomColor: "transparent"
          }
        }
      }),
      Ld = {
        x: 0,
        y: 0
      },
      Gd = EU.s.define({
        enables: [ud, Nd]
      }),
      Sd = EU.s.define({
        combine: UU => UU.reduce(((UU, pU) => UU.concat(pU)), [])
      });
    class jd {
      static create(UU) {
        return new jd(UU)
      }
      constructor(UU) {
        this.view = UU, this.mounted = !1, this.dom = document.createElement("div"), this.dom.classList.add("cm-tooltip-hover"), this.manager = new Zd(UU, Sd, ((UU, pU) => this.createHostedView(UU, pU)), (UU => UU.dom.remove()))
      }
      createHostedView(UU, pU) {
        let aU = UU.create(this.view);
        return aU.dom.classList.add("cm-tooltip-section"), this.dom.insertBefore(aU.dom, pU ? pU.dom.nextSibling : this.dom.firstChild), this.mounted && aU.mount && aU.mount(this.view), aU
      }
      mount(UU) {
        for (let pU of this.manager.tooltipViews) pU.mount && pU.mount(UU);
        this.mounted = !0
      }
      positioned(UU) {
        for (let pU of this.manager.tooltipViews) pU.positioned && pU.positioned(UU)
      }
      update(UU) {
        this.manager.update(UU)
      }
      destroy() {
        var UU;
        for (let pU of this.manager.tooltipViews) null === (UU = pU.destroy) || void 0 === UU || UU.call(pU)
      }
      passProp(UU) {
        let pU;
        for (let aU of this.manager.tooltipViews) {
          let EU = aU[UU];
          if (void 0 !== EU)
            if (void 0 === pU) pU = EU;
            else if (pU !== EU) return
        }
        return pU
      }
      get offset() {
        return this.passProp("offset")
      }
      get getCoords() {
        return this.passProp("getCoords")
      }
      get overlap() {
        return this.passProp("overlap")
      }
      get resize() {
        return this.passProp("resize")
      }
    }
    const ed = Gd.compute([Sd], (UU => {
      let pU = UU.facet(Sd);
      return 0 === pU.length ? null : {
        pos: Math.min(...pU.map((UU => UU.pos))),
        end: Math.max(...pU.map((UU => {
          var pU;
          return null !== (pU = UU.end) && void 0 !== pU ? pU : UU.pos
        }))),
        create: jd.create,
        above: pU[0].above,
        arrow: pU.some((UU => UU.arrow))
      }
    }));
    class Qd {
      constructor(UU, pU, aU, EU, cU) {
        this.view = UU, this.source = pU, this.field = aU, this.setHover = EU, this.hoverTime = cU, this.hoverTimeout = -1, this.restartTimeout = -1, this.pending = null, this.lastMove = {
          x: 0,
          y: 0,
          target: UU.dom,
          time: 0
        }, this.checkHover = this.checkHover.bind(this), UU.dom.addEventListener("mouseleave", this.mouseleave = this.mouseleave.bind(this)), UU.dom.addEventListener("mousemove", this.mousemove = this.mousemove.bind(this))
      }
      update() {
        this.pending && (this.pending = null, clearTimeout(this.restartTimeout), this.restartTimeout = setTimeout((() => this.startHover()), 20))
      }
      get active() {
        return this.view.state.field(this.field)
      }
      checkHover() {
        if (this.hoverTimeout = -1, this.active.length) return;
        let UU = Date.now() - this.lastMove.time;
        UU < this.hoverTime ? this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime - UU) : this.startHover()
      }
      startHover() {
        clearTimeout(this.restartTimeout);
        let {
          view: UU,
          lastMove: pU
        } = this, aU = UU.docView.tile.nearest(pU.target);
        if (!aU) return;
        let EU, cU = 1;
        if (aU.isWidget()) EU = aU.posAtStart;
        else {
          if (EU = UU.posAtCoords(pU), null == EU) return;
          let aU = UU.coordsAtPos(EU);
          if (!aU || pU.y < aU.top || pU.y > aU.bottom || pU.x < aU.left - UU.defaultCharacterWidth || pU.x > aU.right + UU.defaultCharacterWidth) return;
          let XU = UU.bidiSpans(UU.state.doc.lineAt(EU)).find((UU => UU.from <= EU && UU.to >= EU)),
            dU = XU && XU.dir == Mp.RTL ? -1 : 1;
          cU = pU.x < aU.left ? -dU : dU
        }
        let XU = this.source(UU, EU, cU);
        if (null === XU || void 0 === XU ? void 0 : XU.then) {
          let pU = this.pending = {
            pos: EU
          };
          XU.then((aU => {
            this.pending == pU && (this.pending = null, !aU || Array.isArray(aU) && !aU.length || UU.dispatch({
              effects: this.setHover.of(Array.isArray(aU) ? aU : [aU])
            }))
          }), (pU => pa(UU.state, pU, "hover tooltip")))
        } else !XU || Array.isArray(XU) && !XU.length || UU.dispatch({
          effects: this.setHover.of(Array.isArray(XU) ? XU : [XU])
        })
      }
      get tooltip() {
        let UU = this.view.plugin(ud),
          pU = UU ? UU.manager.tooltips.findIndex((UU => UU.create == jd.create)) : -1;
        return pU > -1 ? UU.manager.tooltipViews[pU] : null
      }
      mousemove(UU) {
        var pU, aU;
        this.lastMove = {
          x: UU.clientX,
          y: UU.clientY,
          target: UU.target,
          time: Date.now()
        }, this.hoverTimeout < 0 && (this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime));
        let {
          active: EU,
          tooltip: cU
        } = this;
        if (EU.length && cU && !Jd(cU.dom, UU) || this.pending) {
          let {
            pos: cU
          } = EU[0] || this.pending, XU = null !== (aU = null === (pU = EU[0]) || void 0 === pU ? void 0 : pU.end) && void 0 !== aU ? aU : cU;
          (cU == XU ? this.view.posAtCoords(this.lastMove) == cU : yd(this.view, cU, XU, UU.clientX, UU.clientY)) || (this.view.dispatch({
            effects: this.setHover.of([])
          }), this.pending = null)
        }
      }
      mouseleave(UU) {
        clearTimeout(this.hoverTimeout), this.hoverTimeout = -1;
        let {
          active: pU
        } = this;
        if (pU.length) {
          let {
            tooltip: pU
          } = this;
          pU && pU.dom.contains(UU.relatedTarget) ? this.watchTooltipLeave(pU.dom) : this.view.dispatch({
            effects: this.setHover.of([])
          })
        }
      }
      watchTooltipLeave(UU) {
        let pU = aU => {
          UU.removeEventListener("mouseleave", pU), this.active.length && !this.view.dom.contains(aU.relatedTarget) && this.view.dispatch({
            effects: this.setHover.of([])
          })
        };
        UU.addEventListener("mouseleave", pU)
      }
      destroy() {
        clearTimeout(this.hoverTimeout), clearTimeout(this.restartTimeout), this.view.dom.removeEventListener("mouseleave", this.mouseleave), this.view.dom.removeEventListener("mousemove", this.mousemove)
      }
    }
    const td = 4;

    function Jd(UU, pU) {
      let aU, {
        left: EU,
        right: cU,
        top: XU,
        bottom: dU
      } = UU.getBoundingClientRect();
      if (aU = UU.querySelector(".cm-tooltip-arrow")) {
        let UU = aU.getBoundingClientRect();
        XU = Math.min(UU.top, XU), dU = Math.max(UU.bottom, dU)
      }
      return pU.clientX >= EU - td && pU.clientX <= cU + td && pU.clientY >= XU - td && pU.clientY <= dU + td
    }

    function yd(UU, pU, aU, EU, cU, XU) {
      let dU = UU.scrollDOM.getBoundingClientRect(),
        HU = UU.documentTop + UU.documentPadding.top + UU.contentHeight;
      if (dU.left > EU || dU.right < EU || dU.top > cU || Math.min(dU.bottom, HU) < cU) return !1;
      let sU = UU.posAtCoords({
        x: EU,
        y: cU
      }, !1);
      return sU >= pU && sU <= aU
    }

    function kd(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        aU = EU.L.define(),
        cU = EU.P.define({
          create: () => [],
          update(UU, cU) {
            if (UU.length && (pU.hideOnChange && (cU.docChanged || cU.selection) ? UU = [] : pU.hideOn && (UU = UU.filter((UU => !pU.hideOn(cU, UU)))), cU.docChanged)) {
              let pU = [];
              for (let aU of UU) {
                let UU = cU.changes.mapPos(aU.pos, -1, EU.w.TrackDel);
                if (null != UU) {
                  let EU = Object.assign(Object.create(null), aU);
                  EU.pos = UU, null != EU.end && (EU.end = cU.changes.mapPos(EU.end)), pU.push(EU)
                }
              }
              UU = pU
            }
            for (let pU of cU.effects) pU.is(aU) && (UU = pU.value), pU.is(gd) && (UU = []);
            return UU
          },
          provide: UU => Sd.from(UU)
        });
      return {
        active: cU,
        extension: [cU, Xa.define((EU => new Qd(EU, UU, cU, aU, pU.hoverTime || 300))), ed]
      }
    }

    function od(UU, pU) {
      let aU = UU.plugin(ud);
      if (!aU) return null;
      let EU = aU.manager.tooltips.indexOf(pU);
      return EU < 0 ? null : aU.manager.tooltipViews[EU]
    }
    const gd = EU.L.define();
    const md = EU.s.define({
      combine(UU) {
        let pU, aU;
        for (let EU of UU) pU = pU || EU.topContainer, aU = aU || EU.bottomContainer;
        return {
          topContainer: pU,
          bottomContainer: aU
        }
      }
    });

    function wd(UU, pU) {
      let aU = UU.plugin(Od),
        EU = aU ? aU.specs.indexOf(pU) : -1;
      return EU > -1 ? aU.panels[EU] : null
    }
    const Od = Xa.fromClass(class {
      constructor(UU) {
        this.input = UU.state.facet(aH), this.specs = this.input.filter((UU => UU)), this.panels = this.specs.map((pU => pU(UU)));
        let pU = UU.state.facet(md);
        this.top = new UH(UU, !0, pU.topContainer), this.bottom = new UH(UU, !1, pU.bottomContainer), this.top.sync(this.panels.filter((UU => UU.top))), this.bottom.sync(this.panels.filter((UU => !UU.top)));
        for (let aU of this.panels) aU.dom.classList.add("cm-panel"), aU.mount && aU.mount()
      }
      update(UU) {
        let pU = UU.state.facet(md);
        this.top.container != pU.topContainer && (this.top.sync([]), this.top = new UH(UU.view, !0, pU.topContainer)), this.bottom.container != pU.bottomContainer && (this.bottom.sync([]), this.bottom = new UH(UU.view, !1, pU.bottomContainer)), this.top.syncClasses(), this.bottom.syncClasses();
        let aU = UU.state.facet(aH);
        if (aU != this.input) {
          let pU = aU.filter((UU => UU)),
            EU = [],
            cU = [],
            XU = [],
            dU = [];
          for (let aU of pU) {
            let pU, HU = this.specs.indexOf(aU);
            HU < 0 ? (pU = aU(UU.view), dU.push(pU)) : (pU = this.panels[HU], pU.update && pU.update(UU)), EU.push(pU), (pU.top ? cU : XU).push(pU)
          }
          this.specs = pU, this.panels = EU, this.top.sync(cU), this.bottom.sync(XU);
          for (let UU of dU) UU.dom.classList.add("cm-panel"), UU.mount && UU.mount()
        } else
          for (let EU of this.panels) EU.update && EU.update(UU)
      }
      destroy() {
        this.top.sync([]), this.bottom.sync([])
      }
    }, {
      provide: UU => KX.scrollMargins.of((pU => {
        let aU = pU.plugin(UU);
        return aU && {
          top: aU.top.scrollMargin(),
          bottom: aU.bottom.scrollMargin()
        }
      }))
    });
    class UH {
      constructor(UU, pU, aU) {
        this.view = UU, this.top = pU, this.container = aU, this.dom = void 0, this.classes = "", this.panels = [], this.syncClasses()
      }
      sync(UU) {
        for (let pU of this.panels) pU.destroy && UU.indexOf(pU) < 0 && pU.destroy();
        this.panels = UU, this.syncDOM()
      }
      syncDOM() {
        if (0 == this.panels.length) return void(this.dom && (this.dom.remove(), this.dom = void 0));
        if (!this.dom) {
          this.dom = document.createElement("div"), this.dom.className = this.top ? "cm-panels cm-panels-top" : "cm-panels cm-panels-bottom", this.dom.style[this.top ? "top" : "bottom"] = "0";
          let UU = this.container || this.view.dom;
          UU.insertBefore(this.dom, this.top ? UU.firstChild : null)
        }
        let UU = this.dom.firstChild;
        for (let pU of this.panels)
          if (pU.dom.parentNode == this.dom) {
            for (; UU != pU.dom;) UU = pH(UU);
            UU = UU.nextSibling
          } else this.dom.insertBefore(pU.dom, UU);
        for (; UU;) UU = pH(UU)
      }
      scrollMargin() {
        return !this.dom || this.container ? 0 : Math.max(0, this.top ? this.dom.getBoundingClientRect().bottom - Math.max(0, this.view.scrollDOM.getBoundingClientRect().top) : Math.min(innerHeight, this.view.scrollDOM.getBoundingClientRect().bottom) - this.dom.getBoundingClientRect().top)
      }
      syncClasses() {
        if (this.container && this.classes != this.view.themeClasses) {
          for (let UU of this.classes.split(" ")) UU && this.container.classList.remove(UU);
          for (let UU of (this.classes = this.view.themeClasses).split(" ")) UU && this.container.classList.add(UU)
        }
      }
    }

    function pH(UU) {
      let pU = UU.nextSibling;
      return UU.remove(), pU
    }
    const aH = EU.s.define({
      enables: Od
    });

    function EH(UU, pU) {
      let aU, cU = new Promise((UU => aU = UU)),
        XU = UU => HH(UU, pU, aU);
      UU.state.field(cH, !1) ? UU.dispatch({
        effects: XH.of(XU)
      }) : UU.dispatch({
        effects: EU.L.appendConfig.of(cH.init((() => [XU])))
      });
      let dU = dH.of(XU);
      return {
        close: dU,
        result: cU.then((pU => ((UU.win.queueMicrotask || (pU => UU.win.setTimeout(pU, 10)))((() => {
          UU.state.field(cH).indexOf(XU) > -1 && UU.dispatch({
            effects: dU
          })
        })), pU)))
      }
    }
    const cH = EU.P.define({
        create: () => [],
        update(UU, pU) {
          for (let aU of pU.effects) aU.is(XH) ? UU = [aU.value].concat(UU) : aU.is(dH) && (UU = UU.filter((UU => UU != aU.value)));
          return UU
        },
        provide: UU => aH.computeN([UU], (pU => pU.field(UU)))
      }),
      XH = EU.L.define(),
      dH = EU.L.define();

    function HH(UU, pU, aU) {
      let EU = pU.content ? pU.content(UU, (() => dU(null))) : null;
      if (!EU) {
        if (EU = (0, AU.d)("form"), pU.input) {
          let UU = (0, AU.d)("input", pU.input);
          /^(text|password|number|email|tel|url)$/.test(UU.type) && UU.classList.add("cm-textfield"), UU.name || (UU.name = "input"), EU.appendChild((0, AU.d)("label", (pU.label || "") + ": ", UU))
        } else EU.appendChild(document.createTextNode(pU.label || ""));
        EU.appendChild(document.createTextNode(" ")), EU.appendChild((0, AU.d)("button", {
          class: "cm-button",
          type: "submit"
        }, pU.submitLabel || "OK"))
      }
      let cU = "FORM" == EU.nodeName ? [EU] : EU.querySelectorAll("form");
      for (let HU = 0; HU < cU.length; HU++) {
        let UU = cU[HU];
        UU.addEventListener("keydown", (pU => {
          27 == pU.keyCode ? (pU.preventDefault(), dU(null)) : 13 == pU.keyCode && (pU.preventDefault(), dU(UU))
        })), UU.addEventListener("submit", (pU => {
          pU.preventDefault(), dU(UU)
        }))
      }
      let XU = (0, AU.d)("div", EU, (0, AU.d)("button", {
        onclick: () => dU(null),
        "aria-label": UU.state.phrase("close"),
        class: "cm-dialog-close",
        type: "button"
      }, ["\xd7"]));

      function dU(pU) {
        XU.contains(XU.ownerDocument.activeElement) && UU.focus(), aU(pU)
      }
      return pU.class && (XU.className = pU.class), XU.classList.add("cm-dialog"), {
        dom: XU,
        top: pU.top,
        mount: () => {
          if (pU.focus) {
            let UU;
            UU = "string" == typeof pU.focus ? EU.querySelector(pU.focus) : EU.querySelector("input") || EU.querySelector("button"), UU && "select" in UU ? UU.select() : UU && "focus" in UU && UU.focus()
          }
        }
      }
    }
    class sH extends EU.I {
      compare(UU) {
        return this == UU || this.constructor == UU.constructor && this.eq(UU)
      }
      eq(UU) {
        return !1
      }
      destroy(UU) {}
    }
    sH.prototype.elementClass = "", sH.prototype.toDOM = void 0, sH.prototype.mapMode = EU.w.TrackBefore, sH.prototype.startSide = sH.prototype.endSide = -1, sH.prototype.point = !0;
    const hH = EU.s.define(),
      DH = EU.s.define(),
      vH = {
        class: "",
        renderEmptyElements: !1,
        elementStyle: "",
        markers: () => EU.F.empty,
        lineMarker: () => null,
        widgetMarker: () => null,
        lineMarkerChange: null,
        initialSpacer: null,
        updateSpacer: null,
        domEventHandlers: {},
        side: "before"
      },
      AH = EU.s.define();

    function nH(UU) {
      return [KH(), AH.of({
        ...vH,
        ...UU
      })]
    }
    const MH = EU.s.define({
      combine: UU => UU.some((UU => UU))
    });

    function KH(UU) {
      let pU = [VH];
      return UU && !1 === UU.fixed && pU.push(MH.of(!0)), pU
    }
    const VH = Xa.fromClass(class {
      constructor(UU) {
        this.view = UU, this.domAfter = null, this.prevViewport = UU.viewport, this.dom = document.createElement("div"), this.dom.className = "cm-gutters cm-gutters-before", this.dom.setAttribute("aria-hidden", "true"), this.dom.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.gutters = UU.state.facet(AH).map((pU => new TH(UU, pU))), this.fixed = !UU.state.facet(MH);
        for (let pU of this.gutters) "after" == pU.config.side ? this.getDOMAfter().appendChild(pU.dom) : this.dom.appendChild(pU.dom);
        this.fixed && (this.dom.style.position = "sticky"), this.syncGutters(!1), UU.scrollDOM.insertBefore(this.dom, UU.contentDOM)
      }
      getDOMAfter() {
        return this.domAfter || (this.domAfter = document.createElement("div"), this.domAfter.className = "cm-gutters cm-gutters-after", this.domAfter.setAttribute("aria-hidden", "true"), this.domAfter.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.domAfter.style.position = this.fixed ? "sticky" : "", this.view.scrollDOM.appendChild(this.domAfter)), this.domAfter
      }
      update(UU) {
        if (this.updateGutters(UU)) {
          let pU = this.prevViewport,
            aU = UU.view.viewport,
            EU = Math.min(pU.to, aU.to) - Math.max(pU.from, aU.from);
          this.syncGutters(EU < .8 * (aU.to - aU.from))
        }
        if (UU.geometryChanged) {
          let UU = this.view.contentHeight / this.view.scaleY + "px";
          this.dom.style.minHeight = UU, this.domAfter && (this.domAfter.style.minHeight = UU)
        }
        this.view.state.facet(MH) != !this.fixed && (this.fixed = !this.fixed, this.dom.style.position = this.fixed ? "sticky" : "", this.domAfter && (this.domAfter.style.position = this.fixed ? "sticky" : "")), this.prevViewport = UU.view.viewport
      }
      syncGutters(UU) {
        let pU = this.dom.nextSibling;
        UU && (this.dom.remove(), this.domAfter && this.domAfter.remove());
        let aU = EU.F.iter(this.view.state.facet(hH), this.view.viewport.from),
          cU = [],
          XU = this.gutters.map((UU => new rH(UU, this.view.viewport, -this.view.documentPadding.top)));
        for (let EU of this.view.viewportLineBlocks)
          if (cU.length && (cU = []), Array.isArray(EU.type)) {
            let UU = !0;
            for (let pU of EU.type)
              if (pU.type == BU.Text && UU) {
                CH(aU, cU, pU.from);
                for (let UU of XU) UU.line(this.view, pU, cU);
                UU = !1
              } else if (pU.widget)
              for (let UU of XU) UU.widget(this.view, pU)
          } else if (EU.type == BU.Text) {
          CH(aU, cU, EU.from);
          for (let UU of XU) UU.line(this.view, EU, cU)
        } else if (EU.widget)
          for (let UU of XU) UU.widget(this.view, EU);
        for (let EU of XU) EU.finish();
        UU && (this.view.scrollDOM.insertBefore(this.dom, pU), this.domAfter && this.view.scrollDOM.appendChild(this.domAfter))
      }
      updateGutters(UU) {
        let pU = UU.startState.facet(AH),
          aU = UU.state.facet(AH),
          cU = UU.docChanged || UU.heightChanged || UU.viewportChanged || !EU.F.eq(UU.startState.facet(hH), UU.state.facet(hH), UU.view.viewport.from, UU.view.viewport.to);
        if (pU == aU)
          for (let EU of this.gutters) EU.update(UU) && (cU = !0);
        else {
          cU = !0;
          let EU = [];
          for (let cU of aU) {
            let aU = pU.indexOf(cU);
            aU < 0 ? EU.push(new TH(this.view, cU)) : (this.gutters[aU].update(UU), EU.push(this.gutters[aU]))
          }
          for (let UU of this.gutters) UU.dom.remove(), EU.indexOf(UU) < 0 && UU.destroy();
          for (let UU of EU) "after" == UU.config.side ? this.getDOMAfter().appendChild(UU.dom) : this.dom.appendChild(UU.dom);
          this.gutters = EU
        }
        return cU
      }
      destroy() {
        for (let UU of this.gutters) UU.destroy();
        this.dom.remove(), this.domAfter && this.domAfter.remove()
      }
    }, {
      provide: UU => KX.scrollMargins.of((pU => {
        let aU = pU.plugin(UU);
        if (!aU || 0 == aU.gutters.length || !aU.fixed) return null;
        let EU = aU.dom.offsetWidth * pU.scaleX,
          cU = aU.domAfter ? aU.domAfter.offsetWidth * pU.scaleX : 0;
        return pU.textDirection == Mp.LTR ? {
          left: EU,
          right: cU
        } : {
          right: EU,
          left: cU
        }
      }))
    });

    function bH(UU) {
      return Array.isArray(UU) ? UU : [UU]
    }

    function CH(UU, pU, aU) {
      for (; UU.value && UU.from <= aU;) UU.from == aU && pU.push(UU.value), UU.next()
    }
    class rH {
      constructor(UU, pU, aU) {
        this.gutter = UU, this.height = aU, this.i = 0, this.cursor = EU.F.iter(UU.markers, pU.from)
      }
      addElement(UU, pU, aU) {
        let {
          gutter: EU
        } = this, cU = (pU.top - this.height) / UU.scaleY, XU = pU.height / UU.scaleY;
        if (this.i == EU.elements.length) {
          let pU = new fH(UU, XU, cU, aU);
          EU.elements.push(pU), EU.dom.appendChild(pU.dom)
        } else EU.elements[this.i].update(UU, XU, cU, aU);
        this.height = pU.bottom, this.i++
      }
      line(UU, pU, aU) {
        let EU = [];
        CH(this.cursor, EU, pU.from), aU.length && (EU = EU.concat(aU));
        let cU = this.gutter.config.lineMarker(UU, pU, EU);
        cU && EU.unshift(cU);
        let XU = this.gutter;
        (0 != EU.length || XU.config.renderEmptyElements) && this.addElement(UU, pU, EU)
      }
      widget(UU, pU) {
        let aU = this.gutter.config.widgetMarker(UU, pU.widget, pU),
          EU = aU ? [aU] : null;
        for (let cU of UU.state.facet(DH)) {
          let aU = cU(UU, pU.widget, pU);
          aU && (EU || (EU = [])).push(aU)
        }
        EU && this.addElement(UU, pU, EU)
      }
      finish() {
        let UU = this.gutter;
        for (; UU.elements.length > this.i;) {
          let pU = UU.elements.pop();
          UU.dom.removeChild(pU.dom), pU.destroy()
        }
      }
    }
    class TH {
      constructor(UU, pU) {
        this.view = UU, this.config = pU, this.elements = [], this.spacer = null, this.dom = document.createElement("div"), this.dom.className = "cm-gutter" + (this.config.class ? " " + this.config.class : "");
        for (let aU in pU.domEventHandlers) this.dom.addEventListener(aU, (EU => {
          let cU, XU = EU.target;
          if (XU != this.dom && this.dom.contains(XU)) {
            for (; XU.parentNode != this.dom;) XU = XU.parentNode;
            let UU = XU.getBoundingClientRect();
            cU = (UU.top + UU.bottom) / 2
          } else cU = EU.clientY;
          let dU = UU.lineBlockAtHeight(cU - UU.documentTop);
          pU.domEventHandlers[aU](UU, dU, EU) && EU.preventDefault()
        }));
        this.markers = bH(pU.markers(UU)), pU.initialSpacer && (this.spacer = new fH(UU, 0, 0, [pU.initialSpacer(UU)]), this.dom.appendChild(this.spacer.dom), this.spacer.dom.style.cssText += "visibility: hidden; pointer-events: none")
      }
      update(UU) {
        let pU = this.markers;
        if (this.markers = bH(this.config.markers(UU.view)), this.spacer && this.config.updateSpacer) {
          let pU = this.config.updateSpacer(this.spacer.markers[0], UU);
          pU != this.spacer.markers[0] && this.spacer.update(UU.view, 0, 0, [pU])
        }
        let aU = UU.view.viewport;
        return !EU.F.eq(this.markers, pU, aU.from, aU.to) || !!this.config.lineMarkerChange && this.config.lineMarkerChange(UU)
      }
      destroy() {
        for (let UU of this.elements) UU.destroy()
      }
    }
    class fH {
      constructor(UU, pU, aU, EU) {
        this.height = -1, this.above = 0, this.markers = [], this.dom = document.createElement("div"), this.dom.className = "cm-gutterElement", this.update(UU, pU, aU, EU)
      }
      update(UU, pU, aU, EU) {
        this.height != pU && (this.height = pU, this.dom.style.height = pU + "px"), this.above != aU && (this.dom.style.marginTop = (this.above = aU) ? aU + "px" : ""), WH(this.markers, EU) || this.setMarkers(UU, EU)
      }
      setMarkers(UU, pU) {
        let aU = "cm-gutterElement",
          EU = this.dom.firstChild;
        for (let cU = 0, XU = 0;;) {
          let dU = XU,
            HU = cU < pU.length ? pU[cU++] : null,
            sU = !1;
          if (HU) {
            let UU = HU.elementClass;
            UU && (aU += " " + UU);
            for (let pU = XU; pU < this.markers.length; pU++)
              if (this.markers[pU].compare(HU)) {
                dU = pU, sU = !0;
                break
              }
          } else dU = this.markers.length;
          for (; XU < dU;) {
            let UU = this.markers[XU++];
            if (UU.toDOM) {
              UU.destroy(EU);
              let pU = EU.nextSibling;
              EU.remove(), EU = pU
            }
          }
          if (!HU) break;
          HU.toDOM && (sU ? EU = EU.nextSibling : this.dom.insertBefore(HU.toDOM(UU), EU)), sU && XU++
        }
        this.dom.className = aU, this.markers = pU
      }
      destroy() {
        this.setMarkers(null, [])
      }
    }

    function WH(UU, pU) {
      if (UU.length != pU.length) return !1;
      for (let aU = 0; aU < UU.length; aU++)
        if (!UU[aU].compare(pU[aU])) return !1;
      return !0
    }
    const qH = EU.s.define(),
      lH = EU.s.define(),
      RH = EU.s.define({
        combine: UU => (0, EU.db)(UU, {
          formatNumber: String,
          domEventHandlers: {}
        }, {
          domEventHandlers(UU, pU) {
            let aU = Object.assign({}, UU);
            for (let EU in pU) {
              let UU = aU[EU],
                cU = pU[EU];
              aU[EU] = UU ? (pU, aU, EU) => UU(pU, aU, EU) || cU(pU, aU, EU) : cU
            }
            return aU
          }
        })
      });
    class FH extends sH {
      constructor(UU) {
        super(), this.number = UU
      }
      eq(UU) {
        return this.number == UU.number
      }
      toDOM() {
        return document.createTextNode(this.number)
      }
    }

    function PH(UU, pU) {
      return UU.state.facet(RH).formatNumber(pU, UU.state)
    }
    const IH = AH.compute([RH], (UU => ({
      class: "cm-lineNumbers",
      renderEmptyElements: !1,
      markers: UU => UU.state.facet(qH),
      lineMarker: (UU, pU, aU) => aU.some((UU => UU.toDOM)) ? null : new FH(PH(UU, UU.state.doc.lineAt(pU.from).number)),
      widgetMarker: (UU, pU, aU) => {
        for (let EU of UU.state.facet(lH)) {
          let cU = EU(UU, pU, aU);
          if (cU) return cU
        }
        return null
      },
      lineMarkerChange: UU => UU.startState.facet(RH) != UU.state.facet(RH),
      initialSpacer: UU => new FH(PH(UU, xH(UU.state.doc.lines))),
      updateSpacer(UU, pU) {
        let aU = PH(pU.view, xH(pU.view.state.doc.lines));
        return aU == UU.number ? UU : new FH(aU)
      },
      domEventHandlers: UU.facet(RH).domEventHandlers,
      side: "before"
    })));

    function ZH() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [RH.of(UU), KH(), IH]
    }

    function xH(UU) {
      let pU = 9;
      for (; pU < UU;) pU = 10 * pU + 9;
      return pU
    }
    const zH = new class extends sH {
        constructor() {
          super(...arguments), this.elementClass = "cm-activeLineGutter"
        }
      },
      BH = hH.compute(["selection"], (UU => {
        let pU = [],
          aU = -1;
        for (let EU of UU.selection.LA) {
          let cU = UU.doc.lineAt(EU.head).from;
          cU > aU && (aU = cU, pU.push(zH.range(cU)))
        }
        return EU.F.of(pU)
      }));

    function uH() {
      return BH
    }
  },
  55741: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => EU,
      f: () => nU,
      i: () => dU,
      l: () => DU,
      m: () => hU,
      n: () => YU,
      o: () => LU,
      q: () => NU,
      s: () => MU
    });
    const EU = 1024;
    let cU = 0;
    class XU {
      constructor(UU, pU) {
        this.from = UU, this.to = pU
      }
    }
    class dU {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.id = cU++, this.perNode = !!UU.perNode, this.deserialize = UU.deserialize || (() => {
          throw new Error("This node type doesn't define a deserialize function")
        }), this.combine = UU.combine || null
      }
      add(UU) {
        if (this.perNode) throw new RangeError("Can't add per-node props to node types");
        return "function" != typeof UU && (UU = hU.match(UU)), pU => {
          let aU = UU(pU);
          return void 0 === aU ? null : [this, aU]
        }
      }
    }
    dU.closedBy = new dU({
      deserialize: UU => UU.split(" ")
    }), dU.openedBy = new dU({
      deserialize: UU => UU.split(" ")
    }), dU.group = new dU({
      deserialize: UU => UU.split(" ")
    }), dU.isolate = new dU({
      deserialize: UU => {
        if (UU && "rtl" != UU && "ltr" != UU && "auto" != UU) throw new RangeError("Invalid value for isolate: " + UU);
        return UU || "auto"
      }
    }), dU.contextHash = new dU({
      perNode: !0
    }), dU.lookAhead = new dU({
      perNode: !0
    }), dU.mounted = new dU({
      perNode: !0
    });
    class HU {
      constructor(UU, pU, aU) {
        let EU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.tree = UU, this.overlay = pU, this.parser = aU, this.bracketed = EU
      }
      static get(UU) {
        return UU && UU.props && UU.props[dU.mounted.id]
      }
    }
    const sU = Object.create(null);
    class hU {
      constructor(UU, pU, aU) {
        let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.name = UU, this.props = pU, this.id = aU, this.flags = EU
      }
      static define(UU) {
        let pU = UU.props && UU.props.length ? Object.create(null) : sU,
          aU = (UU.top ? 1 : 0) | (UU.skipped ? 2 : 0) | (UU.error ? 4 : 0) | (null == UU.name ? 8 : 0),
          EU = new hU(UU.name || "", pU, UU.id, aU);
        if (UU.props)
          for (let cU of UU.props)
            if (Array.isArray(cU) || (cU = cU(EU)), cU) {
              if (cU[0].perNode) throw new RangeError("Can't store a per-node prop on a node type");
              pU[cU[0].id] = cU[1]
            } return EU
      }
      prop(UU) {
        return this.props[UU.id]
      }
      get isTop() {
        return (1 & this.flags) > 0
      }
      get isSkipped() {
        return (2 & this.flags) > 0
      }
      get isError() {
        return (4 & this.flags) > 0
      }
      get isAnonymous() {
        return (8 & this.flags) > 0
      }
      is(UU) {
        if ("string" == typeof UU) {
          if (this.name == UU) return !0;
          let pU = this.prop(dU.group);
          return !!pU && pU.indexOf(UU) > -1
        }
        return this.id == UU
      }
      static match(UU) {
        let pU = Object.create(null);
        for (let aU in UU)
          for (let EU of aU.split(" ")) pU[EU] = UU[aU];
        return UU => {
          for (let aU = UU.prop(dU.group), EU = -1; EU < (aU ? aU.length : 0); EU++) {
            let cU = pU[EU < 0 ? UU.name : aU[EU]];
            if (cU) return cU
          }
        }
      }
    }
    hU.none = new hU("", Object.create(null), 0, 8);
    class DU {
      constructor(UU) {
        this.types = UU;
        for (let pU = 0; pU < UU.length; pU++)
          if (UU[pU].id != pU) throw new RangeError("Node type ids should correspond to array positions when creating a node set")
      }
      extend() {
        let UU = [];
        for (var pU = arguments.length, aU = new Array(pU), EU = 0; EU < pU; EU++) aU[EU] = arguments[EU];
        for (let cU of this.types) {
          let pU = null;
          for (let UU of aU) {
            let aU = UU(cU);
            if (aU) {
              pU || (pU = Object.assign({}, cU.props));
              let UU = aU[1],
                EU = aU[0];
              EU.combine && EU.id in pU && (UU = EU.combine(pU[EU.id], UU)), pU[EU.id] = UU
            }
          }
          UU.push(pU ? new hU(cU.name, pU, cU.id, cU.flags) : cU)
        }
        return new DU(UU)
      }
    }
    const vU = new WeakMap,
      AU = new WeakMap;
    var nU;
    ! function(UU) {
      UU[UU.ExcludeBuffers = 1] = "ExcludeBuffers", UU[UU.IncludeAnonymous = 2] = "IncludeAnonymous", UU[UU.IgnoreMounts = 4] = "IgnoreMounts", UU[UU.IgnoreOverlays = 8] = "IgnoreOverlays", UU[UU.EnterBracketed = 16] = "EnterBracketed"
    }(nU || (nU = {}));
    class MU {
      constructor(UU, pU, aU, EU, cU) {
        if (this.type = UU, this.children = pU, this.positions = aU, this.length = EU, this.props = null, cU && cU.length) {
          this.props = Object.create(null);
          for (let [UU, pU] of cU) this.props["number" == typeof UU ? UU : UU.id] = pU
        }
      }
      toString() {
        let UU = HU.get(this);
        if (UU && !UU.overlay) return UU.tree.toString();
        let pU = "";
        for (let aU of this.children) {
          let UU = aU.toString();
          UU && (pU && (pU += ","), pU += UU)
        }
        return this.type.name ? (/\W/.test(this.type.name) && !this.type.isError ? JSON.stringify(this.type.name) : this.type.name) + (pU.length ? "(" + pU + ")" : "") : pU
      }
      cursor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return new IU(this.topNode, UU)
      }
      cursorAt(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          aU = vU.get(this) || this.topNode,
          EU = new IU(aU);
        return EU.moveTo(UU, pU), vU.set(this, EU._tree), EU
      }
      get topNode() {
        return new TU(this, 0, 0, null)
      }
      resolve(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          aU = CU(vU.get(this) || this.topNode, UU, pU, !1);
        return vU.set(this, aU), aU
      }
      resolveInner(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          aU = CU(AU.get(this) || this.topNode, UU, pU, !0);
        return AU.set(this, aU), aU
      }
      resolveStack(UU) {
        return PU(this, UU, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0)
      }
      iterate(UU) {
        let {
          enter: pU,
          leave: aU,
          from: EU = 0,
          to: cU = this.length
        } = UU, XU = UU.mode || 0, dU = (XU & nU.IncludeAnonymous) > 0;
        for (let HU = this.cursor(XU | nU.IncludeAnonymous);;) {
          let UU = !1;
          if (HU.from <= cU && HU.to >= EU && (!dU && HU.type.isAnonymous || !1 !== pU(HU))) {
            if (HU.firstChild()) continue;
            UU = !0
          }
          for (; UU && aU && (dU || !HU.type.isAnonymous) && aU(HU), !HU.nextSibling();) {
            if (!HU.parent()) return;
            UU = !0
          }
        }
      }
      prop(UU) {
        return UU.perNode ? this.props ? this.props[UU.id] : void 0 : this.type.prop(UU)
      }
      get propValues() {
        let UU = [];
        if (this.props)
          for (let pU in this.props) UU.push([+pU, this.props[pU]]);
        return UU
      }
      balance() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return this.children.length <= 8 ? this : uU(hU.none, this.children, this.positions, 0, this.children.length, 0, this.length, ((UU, pU, aU) => new MU(this.type, UU, pU, aU, this.propValues)), UU.makeTree || ((UU, pU, aU) => new MU(hU.none, UU, pU, aU)))
      }
      static build(UU) {
        return xU(UU)
      }
    }
    MU.empty = new MU(hU.none, [], [], 0);
    class KU {
      constructor(UU, pU) {
        this.buffer = UU, this.index = pU
      }
      get id() {
        return this.buffer[this.index - 4]
      }
      get start() {
        return this.buffer[this.index - 3]
      }
      get end() {
        return this.buffer[this.index - 2]
      }
      get size() {
        return this.buffer[this.index - 1]
      }
      get pos() {
        return this.index
      }
      next() {
        this.index -= 4
      }
      fork() {
        return new KU(this.buffer, this.index)
      }
    }
    class VU {
      constructor(UU, pU, aU) {
        this.buffer = UU, this.length = pU, this.set = aU
      }
      get type() {
        return hU.none
      }
      toString() {
        let UU = [];
        for (let pU = 0; pU < this.buffer.length;) UU.push(this.childString(pU)), pU = this.buffer[pU + 3];
        return UU.join(",")
      }
      childString(UU) {
        let pU = this.buffer[UU],
          aU = this.buffer[UU + 3],
          EU = this.set.types[pU],
          cU = EU.name;
        if (/\W/.test(cU) && !EU.isError && (cU = JSON.stringify(cU)), aU == (UU += 4)) return cU;
        let XU = [];
        for (; UU < aU;) XU.push(this.childString(UU)), UU = this.buffer[UU + 3];
        return cU + "(" + XU.join(",") + ")"
      }
      findChild(UU, pU, aU, EU, cU) {
        let {
          buffer: XU
        } = this, dU = -1;
        for (let HU = UU; HU != pU && !(bU(cU, EU, XU[HU + 1], XU[HU + 2]) && (dU = HU, aU > 0)); HU = XU[HU + 3]);
        return dU
      }
      slice(UU, pU, aU) {
        let EU = this.buffer,
          cU = new Uint16Array(pU - UU),
          XU = 0;
        for (let dU = UU, HU = 0; dU < pU;) {
          cU[HU++] = EU[dU++], cU[HU++] = EU[dU++] - aU;
          let pU = cU[HU++] = EU[dU++] - aU;
          cU[HU++] = EU[dU++] - UU, XU = Math.max(XU, pU)
        }
        return new VU(cU, XU, this.set)
      }
    }

    function bU(UU, pU, aU, EU) {
      switch (UU) {
        case -2:
          return aU < pU;
        case -1:
          return EU >= pU && aU < pU;
        case 0:
          return aU < pU && EU > pU;
        case 1:
          return aU <= pU && EU > pU;
        case 2:
          return EU > pU;
        case 4:
          return !0
      }
    }

    function CU(UU, pU, aU, EU) {
      for (var cU; UU.from == UU.to || (aU < 1 ? UU.from >= pU : UU.from > pU) || (aU > -1 ? UU.to <= pU : UU.to < pU);) {
        let pU = !EU && UU instanceof TU && UU.index < 0 ? null : UU.parent;
        if (!pU) return UU;
        UU = pU
      }
      let XU = EU ? 0 : nU.IgnoreOverlays;
      if (EU)
        for (let dU = UU, HU = dU.parent; HU; dU = HU, HU = dU.parent) dU instanceof TU && dU.index < 0 && (null === (cU = HU.enter(pU, aU, XU)) || void 0 === cU ? void 0 : cU.from) != dU.from && (UU = HU);
      for (;;) {
        let EU = UU.enter(pU, aU, XU);
        if (!EU) return UU;
        UU = EU
      }
    }
    class rU {
      cursor() {
        return new IU(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)
      }
      getChild(UU) {
        let pU = fU(this, UU, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null);
        return pU.length ? pU[0] : null
      }
      getChildren(UU) {
        return fU(this, UU, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
      }
      resolve(UU) {
        return CU(this, UU, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !1)
      }
      resolveInner(UU) {
        return CU(this, UU, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !0)
      }
      matchContext(UU) {
        return WU(this.parent, UU)
      }
      enterUnfinishedNodesBefore(UU) {
        let pU = this.childBefore(UU),
          aU = this;
        for (; pU;) {
          let UU = pU.lastChild;
          if (!UU || UU.to != pU.to) break;
          UU.type.isError && UU.from == UU.to ? (aU = pU, pU = UU.prevSibling) : pU = UU
        }
        return aU
      }
      get node() {
        return this
      }
      get next() {
        return this.parent
      }
    }
    class TU extends rU {
      constructor(UU, pU, aU, EU) {
        super(), this._tree = UU, this.from = pU, this.index = aU, this._parent = EU
      }
      get type() {
        return this._tree.type
      }
      get name() {
        return this._tree.type.name
      }
      get to() {
        return this.from + this._tree.length
      }
      nextChild(UU, pU, aU, EU) {
        let cU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        for (let XU = this;;) {
          for (let {
              children: dU,
              positions: sU
            } = XU._tree, hU = pU > 0 ? dU.length : -1; UU != hU; UU += pU) {
            let hU, DU = dU[UU],
              vU = sU[UU] + XU.from;
            if (cU & nU.EnterBracketed && DU instanceof MU && (hU = HU.get(DU)) && !hU.overlay && hU.bracketed && aU >= vU && aU <= vU + DU.length || bU(EU, aU, vU, vU + DU.length))
              if (DU instanceof VU) {
                if (cU & nU.ExcludeBuffers) continue;
                let dU = DU.findChild(0, DU.buffer.length, pU, aU - vU, EU);
                if (dU > -1) return new lU(new qU(XU, DU, UU, vU), null, dU)
              } else if (cU & nU.IncludeAnonymous || !DU.type.isAnonymous || ZU(DU)) {
              let dU;
              if (!(cU & nU.IgnoreMounts) && (dU = HU.get(DU)) && !dU.overlay) return new TU(dU.tree, vU, UU, XU);
              let sU = new TU(DU, vU, UU, XU);
              return cU & nU.IncludeAnonymous || !sU.type.isAnonymous ? sU : sU.nextChild(pU < 0 ? DU.children.length - 1 : 0, pU, aU, EU, cU)
            }
          }
          if (cU & nU.IncludeAnonymous || !XU.type.isAnonymous) return null;
          if (UU = XU.index >= 0 ? XU.index + pU : pU < 0 ? -1 : XU._parent._tree.children.length, XU = XU._parent, !XU) return null
        }
      }
      get firstChild() {
        return this.nextChild(0, 1, 0, 4)
      }
      get lastChild() {
        return this.nextChild(this._tree.children.length - 1, -1, 0, 4)
      }
      childAfter(UU) {
        return this.nextChild(0, 1, UU, 2)
      }
      childBefore(UU) {
        return this.nextChild(this._tree.children.length - 1, -1, UU, -2)
      }
      prop(UU) {
        return this._tree.prop(UU)
      }
      enter(UU, pU) {
        let aU, EU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (!(EU & nU.IgnoreOverlays) && (aU = HU.get(this._tree)) && aU.overlay) {
          let cU = UU - this.from,
            XU = EU & nU.EnterBracketed && aU.bracketed;
          for (let {
              from: UU,
              to: EU
            }
            of aU.overlay)
            if ((pU > 0 || XU ? UU <= cU : UU < cU) && (pU < 0 || XU ? EU >= cU : EU > cU)) return new TU(aU.tree, aU.overlay[0].from + this.from, -1, this)
        }
        return this.nextChild(0, 1, UU, pU, EU)
      }
      nextSignificantParent() {
        let UU = this;
        for (; UU.type.isAnonymous && UU._parent;) UU = UU._parent;
        return UU
      }
      get parent() {
        return this._parent ? this._parent.nextSignificantParent() : null
      }
      get nextSibling() {
        return this._parent && this.index >= 0 ? this._parent.nextChild(this.index + 1, 1, 0, 4) : null
      }
      get prevSibling() {
        return this._parent && this.index >= 0 ? this._parent.nextChild(this.index - 1, -1, 0, 4) : null
      }
      get tree() {
        return this._tree
      }
      toTree() {
        return this._tree
      }
      toString() {
        return this._tree.toString()
      }
    }

    function fU(UU, pU, aU, EU) {
      let cU = UU.cursor(),
        XU = [];
      if (!cU.firstChild()) return XU;
      if (null != aU)
        for (let dU = !1; !dU;)
          if (dU = cU.type.is(aU), !cU.nextSibling()) return XU;
      for (;;) {
        if (null != EU && cU.type.is(EU)) return XU;
        if (cU.type.is(pU) && XU.push(cU.node), !cU.nextSibling()) return null == EU ? XU : []
      }
    }

    function WU(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pU.length - 1;
      for (let EU = UU; aU >= 0; EU = EU.parent) {
        if (!EU) return !1;
        if (!EU.type.isAnonymous) {
          if (pU[aU] && pU[aU] != EU.name) return !1;
          aU--
        }
      }
      return !0
    }
    class qU {
      constructor(UU, pU, aU, EU) {
        this.parent = UU, this.buffer = pU, this.index = aU, this.start = EU
      }
    }
    class lU extends rU {
      get name() {
        return this.type.name
      }
      get from() {
        return this.context.start + this.context.buffer.buffer[this.index + 1]
      }
      get to() {
        return this.context.start + this.context.buffer.buffer[this.index + 2]
      }
      constructor(UU, pU, aU) {
        super(), this.context = UU, this._parent = pU, this.index = aU, this.type = UU.buffer.set.types[UU.buffer.buffer[aU]]
      }
      child(UU, pU, aU) {
        let {
          buffer: EU
        } = this.context, cU = EU.findChild(this.index + 4, EU.buffer[this.index + 3], UU, pU - this.context.start, aU);
        return cU < 0 ? null : new lU(this.context, this, cU)
      }
      get firstChild() {
        return this.child(1, 0, 4)
      }
      get lastChild() {
        return this.child(-1, 0, 4)
      }
      childAfter(UU) {
        return this.child(1, UU, 2)
      }
      childBefore(UU) {
        return this.child(-1, UU, -2)
      }
      prop(UU) {
        return this.type.prop(UU)
      }
      enter(UU, pU) {
        if ((arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0) & nU.ExcludeBuffers) return null;
        let {
          buffer: aU
        } = this.context, EU = aU.findChild(this.index + 4, aU.buffer[this.index + 3], pU > 0 ? 1 : -1, UU - this.context.start, pU);
        return EU < 0 ? null : new lU(this.context, this, EU)
      }
      get parent() {
        return this._parent || this.context.parent.nextSignificantParent()
      }
      externalSibling(UU) {
        return this._parent ? null : this.context.parent.nextChild(this.context.index + UU, UU, 0, 4)
      }
      get nextSibling() {
        let {
          buffer: UU
        } = this.context, pU = UU.buffer[this.index + 3];
        return pU < (this._parent ? UU.buffer[this._parent.index + 3] : UU.buffer.length) ? new lU(this.context, this._parent, pU) : this.externalSibling(1)
      }
      get prevSibling() {
        let {
          buffer: UU
        } = this.context, pU = this._parent ? this._parent.index + 4 : 0;
        return this.index == pU ? this.externalSibling(-1) : new lU(this.context, this._parent, UU.findChild(pU, this.index, -1, 0, 4))
      }
      get tree() {
        return null
      }
      toTree() {
        let UU = [],
          pU = [],
          {
            buffer: aU
          } = this.context,
          EU = this.index + 4,
          cU = aU.buffer[this.index + 3];
        if (cU > EU) {
          let XU = aU.buffer[this.index + 1];
          UU.push(aU.slice(EU, cU, XU)), pU.push(0)
        }
        return new MU(this.type, UU, pU, this.to - this.from)
      }
      toString() {
        return this.context.buffer.childString(this.index)
      }
    }

    function RU(UU) {
      if (!UU.length) return null;
      let pU = 0,
        aU = UU[0];
      for (let XU = 1; XU < UU.length; XU++) {
        let EU = UU[XU];
        (EU.from > aU.from || EU.to < aU.to) && (aU = EU, pU = XU)
      }
      let EU = aU instanceof TU && aU.index < 0 ? null : aU.parent,
        cU = UU.slice();
      return EU ? cU[pU] = EU : cU.splice(pU, 1), new FU(cU, aU)
    }
    class FU {
      constructor(UU, pU) {
        this.heads = UU, this.node = pU
      }
      get next() {
        return RU(this.heads)
      }
    }

    function PU(UU, pU, aU) {
      let EU = UU.resolveInner(pU, aU),
        cU = null;
      for (let XU = EU instanceof TU ? EU : EU.context.parent; XU; XU = XU.parent)
        if (XU.index < 0) {
          let UU = XU.parent;
          (cU || (cU = [EU])).push(UU.resolve(pU, aU)), XU = UU
        } else {
          let UU = HU.get(XU.tree);
          if (UU && UU.overlay && UU.overlay[0].from <= pU && UU.overlay[UU.overlay.length - 1].to >= pU) {
            let dU = new TU(UU.tree, UU.overlay[0].from + XU.from, -1, XU);
            (cU || (cU = [EU])).push(CU(dU, pU, aU, !1))
          }
        } return cU ? RU(cU) : EU
    }
    class IU {
      get name() {
        return this.type.name
      }
      constructor(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.buffer = null, this.stack = [], this.index = 0, this.bufferNode = null, this.mode = pU & ~nU.EnterBracketed, UU instanceof TU) this.yieldNode(UU);
        else {
          this._tree = UU.context.parent, this.buffer = UU.context;
          for (let pU = UU._parent; pU; pU = pU._parent) this.stack.unshift(pU.index);
          this.bufferNode = UU, this.yieldBuf(UU.index)
        }
      }
      yieldNode(UU) {
        return !!UU && (this._tree = UU, this.type = UU.type, this.from = UU.from, this.to = UU.to, !0)
      }
      yieldBuf(UU, pU) {
        this.index = UU;
        let {
          start: aU,
          buffer: EU
        } = this.buffer;
        return this.type = pU || EU.set.types[EU.buffer[UU]], this.from = aU + EU.buffer[UU + 1], this.to = aU + EU.buffer[UU + 2], !0
      }
      yield(UU) {
        return !!UU && (UU instanceof TU ? (this.buffer = null, this.yieldNode(UU)) : (this.buffer = UU.context, this.yieldBuf(UU.index, UU.type)))
      }
      toString() {
        return this.buffer ? this.buffer.buffer.childString(this.index) : this._tree.toString()
      }
      enterChild(UU, pU, aU) {
        if (!this.buffer) return this.yield(this._tree.nextChild(UU < 0 ? this._tree._tree.children.length - 1 : 0, UU, pU, aU, this.mode));
        let {
          buffer: EU
        } = this.buffer, cU = EU.findChild(this.index + 4, EU.buffer[this.index + 3], UU, pU - this.buffer.start, aU);
        return !(cU < 0) && (this.stack.push(this.index), this.yieldBuf(cU))
      }
      firstChild() {
        return this.enterChild(1, 0, 4)
      }
      lastChild() {
        return this.enterChild(-1, 0, 4)
      }
      childAfter(UU) {
        return this.enterChild(1, UU, 2)
      }
      childBefore(UU) {
        return this.enterChild(-1, UU, -2)
      }
      enter(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.mode;
        return this.buffer ? !(aU & nU.ExcludeBuffers) && this.enterChild(1, UU, pU) : this.yield(this._tree.enter(UU, pU, aU))
      }
      parent() {
        if (!this.buffer) return this.yieldNode(this.mode & nU.IncludeAnonymous ? this._tree._parent : this._tree.parent);
        if (this.stack.length) return this.yieldBuf(this.stack.pop());
        let UU = this.mode & nU.IncludeAnonymous ? this.buffer.parent : this.buffer.parent.nextSignificantParent();
        return this.buffer = null, this.yieldNode(UU)
      }
      sibling(UU) {
        if (!this.buffer) return !!this._tree._parent && this.yield(this._tree.index < 0 ? null : this._tree._parent.nextChild(this._tree.index + UU, UU, 0, 4, this.mode));
        let {
          buffer: pU
        } = this.buffer, aU = this.stack.length - 1;
        if (UU < 0) {
          let UU = aU < 0 ? 0 : this.stack[aU] + 4;
          if (this.index != UU) return this.yieldBuf(pU.findChild(UU, this.index, -1, 0, 4))
        } else {
          let UU = pU.buffer[this.index + 3];
          if (UU < (aU < 0 ? pU.buffer.length : pU.buffer[this.stack[aU] + 3])) return this.yieldBuf(UU)
        }
        return aU < 0 && this.yield(this.buffer.parent.nextChild(this.buffer.index + UU, UU, 0, 4, this.mode))
      }
      nextSibling() {
        return this.sibling(1)
      }
      prevSibling() {
        return this.sibling(-1)
      }
      atLastNode(UU) {
        let pU, aU, {
          buffer: EU
        } = this;
        if (EU) {
          if (UU > 0) {
            if (this.index < EU.buffer.buffer.length) return !1
          } else
            for (let UU = 0; UU < this.index; UU++)
              if (EU.buffer.buffer[UU + 3] < this.index) return !1;
          ({
            index: pU,
            parent: aU
          } = EU)
        } else({
          index: pU,
          _parent: aU
        } = this._tree);
        for (; aU;
          ({
            index: pU,
            _parent: aU
          } = aU))
          if (pU > -1)
            for (let EU = pU + UU, cU = UU < 0 ? -1 : aU._tree.children.length; EU != cU; EU += UU) {
              let UU = aU._tree.children[EU];
              if (this.mode & nU.IncludeAnonymous || UU instanceof VU || !UU.type.isAnonymous || ZU(UU)) return !1
            }
        return !0
      }
      move(UU, pU) {
        if (pU && this.enterChild(UU, 0, 4)) return !0;
        for (;;) {
          if (this.sibling(UU)) return !0;
          if (this.atLastNode(UU) || !this.parent()) return !1
        }
      }
      next() {
        let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(1, UU)
      }
      prev() {
        let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(-1, UU)
      }
      moveTo(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        for (;
          (this.from == this.to || (pU < 1 ? this.from >= UU : this.from > UU) || (pU > -1 ? this.to <= UU : this.to < UU)) && this.parent(););
        for (; this.enterChild(1, UU, pU););
        return this
      }
      get node() {
        if (!this.buffer) return this._tree;
        let UU = this.bufferNode,
          pU = null,
          aU = 0;
        if (UU && UU.context == this.buffer) UU: for (let EU = this.index, cU = this.stack.length; cU >= 0;) {
          for (let XU = UU; XU; XU = XU._parent)
            if (XU.index == EU) {
              if (EU == this.index) return XU;
              pU = XU, aU = cU + 1;
              break UU
            } EU = this.stack[--cU]
        }
        for (let EU = aU; EU < this.stack.length; EU++) pU = new lU(this.buffer, pU, this.stack[EU]);
        return this.bufferNode = new lU(this.buffer, pU, this.index)
      }
      get tree() {
        return this.buffer ? null : this._tree._tree
      }
      iterate(UU, pU) {
        for (let aU = 0;;) {
          let EU = !1;
          if (this.type.isAnonymous || !1 !== UU(this)) {
            if (this.firstChild()) {
              aU++;
              continue
            }
            this.type.isAnonymous || (EU = !0)
          }
          for (;;) {
            if (EU && pU && pU(this), EU = this.type.isAnonymous, !aU) return;
            if (this.nextSibling()) break;
            this.parent(), aU--, EU = !0
          }
        }
      }
      matchContext(UU) {
        if (!this.buffer) return WU(this.node.parent, UU);
        let {
          buffer: pU
        } = this.buffer, {
          types: aU
        } = pU.set;
        for (let EU = UU.length - 1, cU = this.stack.length - 1; EU >= 0; cU--) {
          if (cU < 0) return WU(this._tree, UU, EU);
          let XU = aU[pU.buffer[this.stack[cU]]];
          if (!XU.isAnonymous) {
            if (UU[EU] && UU[EU] != XU.name) return !1;
            EU--
          }
        }
        return !0
      }
    }

    function ZU(UU) {
      return UU.children.some((UU => UU instanceof VU || !UU.type.isAnonymous || ZU(UU)))
    }

    function xU(UU) {
      var pU;
      let {
        buffer: aU,
        nodeSet: cU,
        maxBufferLength: XU = EU,
        reused: HU = [],
        minRepeatType: sU = cU.types.length
      } = UU, hU = Array.isArray(aU) ? new KU(aU, aU.length) : aU, DU = cU.types, vU = 0, AU = 0;

      function nU(UU, pU, aU, EU, dU, MU) {
        let {
          id: KU,
          start: qU,
          end: lU,
          size: RU
        } = hU, FU = AU, PU = vU;
        if (RU < 0) {
          if (hU.next(), -1 == RU) {
            let pU = HU[KU];
            return aU.push(pU), void EU.push(qU - UU)
          }
          if (-3 == RU) return void(vU = KU);
          if (-4 == RU) return void(AU = KU);
          throw new RangeError(`Unrecognized record size: ${RU}`)
        }
        let IU, ZU, xU = DU[KU],
          zU = qU - UU;
        if (lU - qU <= XU && (ZU = fU(hU.pos - pU, dU))) {
          let pU = new Uint16Array(ZU.size - ZU.skip),
            aU = hU.pos - ZU.size,
            EU = pU.length;
          for (; hU.pos > aU;) EU = WU(ZU.start, pU, EU);
          IU = new VU(pU, lU - ZU.start, cU), zU = ZU.start - UU
        } else {
          let UU = hU.pos - RU;
          hU.next();
          let pU = [],
            aU = [],
            EU = KU >= sU ? KU : -1,
            cU = 0,
            dU = lU;
          for (; hU.pos > UU;) EU >= 0 && hU.id == EU && hU.size >= 0 ? (hU.end <= dU - XU && (rU(pU, aU, qU, cU, hU.end, dU, EU, FU, PU), cU = pU.length, dU = hU.end), hU.next()) : MU > 2500 ? bU(qU, UU, pU, aU) : nU(qU, UU, pU, aU, EU, MU + 1);
          if (EU >= 0 && cU > 0 && cU < pU.length && rU(pU, aU, qU, cU, qU, dU, EU, FU, PU), pU.reverse(), aU.reverse(), EU > -1 && cU > 0) {
            let UU = CU(xU, PU);
            IU = uU(xU, pU, aU, 0, pU.length, 0, lU - qU, UU, UU)
          } else IU = TU(xU, pU, aU, lU - qU, FU - lU, PU)
        }
        aU.push(IU), EU.push(zU)
      }

      function bU(UU, pU, aU, EU) {
        let dU = [],
          HU = 0,
          sU = -1;
        for (; hU.pos > pU;) {
          let {
            id: UU,
            start: pU,
            end: aU,
            size: EU
          } = hU;
          if (EU > 4) hU.next();
          else {
            if (sU > -1 && pU < sU) break;
            sU < 0 && (sU = aU - XU), dU.push(UU, pU, aU), HU++, hU.next()
          }
        }
        if (HU) {
          let pU = new Uint16Array(4 * HU),
            XU = dU[dU.length - 2];
          for (let UU = dU.length - 3, aU = 0; UU >= 0; UU -= 3) pU[aU++] = dU[UU], pU[aU++] = dU[UU + 1] - XU, pU[aU++] = dU[UU + 2] - XU, pU[aU++] = aU;
          aU.push(new VU(pU, dU[2] - XU, cU)), EU.push(XU - UU)
        }
      }

      function CU(UU, pU) {
        return (aU, EU, cU) => {
          let XU, HU, sU = 0,
            hU = aU.length - 1;
          if (hU >= 0 && (XU = aU[hU]) instanceof MU) {
            if (!hU && XU.type == UU && XU.length == cU) return XU;
            (HU = XU.prop(dU.lookAhead)) && (sU = EU[hU] + XU.length + HU)
          }
          return TU(UU, aU, EU, cU, sU, pU)
        }
      }

      function rU(UU, pU, aU, EU, XU, dU, HU, sU, hU) {
        let DU = [],
          vU = [];
        for (; UU.length > EU;) DU.push(UU.pop()), vU.push(pU.pop() + aU - XU);
        UU.push(TU(cU.types[HU], DU, vU, dU - XU, sU - dU, hU)), pU.push(XU - aU)
      }

      function TU(UU, pU, aU, EU, cU, XU, HU) {
        if (XU) {
          let UU = [dU.contextHash, XU];
          HU = HU ? [UU].concat(HU) : [UU]
        }
        if (cU > 25) {
          let UU = [dU.lookAhead, cU];
          HU = HU ? [UU].concat(HU) : [UU]
        }
        return new MU(UU, pU, aU, EU, HU)
      }

      function fU(UU, pU) {
        let aU = hU.fork(),
          EU = 0,
          cU = 0,
          dU = 0,
          HU = aU.end - XU,
          DU = {
            size: 0,
            start: 0,
            skip: 0
          };
        UU: for (let XU = aU.pos - UU; aU.pos > XU;) {
          let UU = aU.size;
          if (aU.id == pU && UU >= 0) {
            DU.size = EU, DU.start = cU, DU.skip = dU, dU += 4, EU += 4, aU.next();
            continue
          }
          let hU = aU.pos - UU;
          if (UU < 0 || hU < XU || aU.start < HU) break;
          let vU = aU.id >= sU ? 4 : 0,
            AU = aU.start;
          for (aU.next(); aU.pos > hU;) {
            if (aU.size < 0) {
              if (-3 != aU.size && -4 != aU.size) break UU;
              vU += 4
            } else aU.id >= sU && (vU += 4);
            aU.next()
          }
          cU = AU, EU += UU, dU += vU
        }
        return (pU < 0 || EU == UU) && (DU.size = EU, DU.start = cU, DU.skip = dU), DU.size > 4 ? DU : void 0
      }

      function WU(UU, pU, aU) {
        let {
          id: EU,
          start: cU,
          end: XU,
          size: dU
        } = hU;
        if (hU.next(), dU >= 0 && EU < sU) {
          let HU = aU;
          if (dU > 4) {
            let EU = hU.pos - (dU - 4);
            for (; hU.pos > EU;) aU = WU(UU, pU, aU)
          }
          pU[--aU] = HU, pU[--aU] = XU - UU, pU[--aU] = cU - UU, pU[--aU] = EU
        } else - 3 == dU ? vU = EU : -4 == dU && (AU = EU);
        return aU
      }
      let qU = [],
        lU = [];
      for (; hU.pos > 0;) nU(UU.start || 0, UU.bufferStart || 0, qU, lU, -1, 0);
      let RU = null !== (pU = UU.length) && void 0 !== pU ? pU : qU.length ? lU[0] + qU[0].length : 0;
      return new MU(DU[UU.topID], qU.reverse(), lU.reverse(), RU)
    }
    const zU = new WeakMap;

    function BU(UU, pU) {
      if (!UU.isAnonymous || pU instanceof VU || pU.type != UU) return 1;
      let aU = zU.get(pU);
      if (null == aU) {
        aU = 1;
        for (let EU of pU.children) {
          if (EU.type != UU || !(EU instanceof MU)) {
            aU = 1;
            break
          }
          aU += BU(UU, EU)
        }
        zU.set(pU, aU)
      }
      return aU
    }

    function uU(UU, pU, aU, EU, cU, XU, dU, HU, sU) {
      let hU = 0;
      for (let nU = EU; nU < cU; nU++) hU += BU(UU, pU[nU]);
      let DU = Math.ceil(1.5 * hU / 8),
        vU = [],
        AU = [];
      return function pU(aU, EU, cU, dU, HU) {
        for (let hU = cU; hU < dU;) {
          let cU = hU,
            nU = EU[hU],
            MU = BU(UU, aU[hU]);
          for (hU++; hU < dU; hU++) {
            let pU = BU(UU, aU[hU]);
            if (MU + pU >= DU) break;
            MU += pU
          }
          if (hU == cU + 1) {
            if (MU > DU) {
              let UU = aU[cU];
              pU(UU.children, UU.positions, 0, UU.children.length, EU[cU] + HU);
              continue
            }
            vU.push(aU[cU])
          } else {
            let pU = EU[hU - 1] + aU[hU - 1].length - nU;
            vU.push(uU(UU, aU, EU, cU, hU, nU, pU, null, sU))
          }
          AU.push(nU + HU - XU)
        }
      }(pU, aU, EU, cU, 0), (HU || sU)(vU, AU, dU)
    }
    class YU {
      constructor() {
        this.map = new WeakMap
      }
      setBuffer(UU, pU, aU) {
        let EU = this.map.get(UU);
        EU || this.map.set(UU, EU = new Map), EU.set(pU, aU)
      }
      getBuffer(UU, pU) {
        let aU = this.map.get(UU);
        return aU && aU.get(pU)
      }
      set(UU, pU) {
        UU instanceof lU ? this.setBuffer(UU.context.buffer, UU.index, pU) : UU instanceof TU && this.map.set(UU.tree, pU)
      }
      get(UU) {
        return UU instanceof lU ? this.getBuffer(UU.context.buffer, UU.index) : UU instanceof TU ? this.map.get(UU.tree) : void 0
      }
      cursorSet(UU, pU) {
        UU.buffer ? this.setBuffer(UU.buffer.buffer, UU.index, pU) : this.map.set(UU.tree, pU)
      }
      cursorGet(UU) {
        return UU.buffer ? this.getBuffer(UU.buffer.buffer, UU.index) : this.map.get(UU.tree)
      }
    }
    class NU {
      constructor(UU, pU, aU, EU) {
        let cU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          XU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.from = UU, this.to = pU, this.tree = aU, this.offset = EU, this.open = (cU ? 1 : 0) | (XU ? 2 : 0)
      }
      get openStart() {
        return (1 & this.open) > 0
      }
      get openEnd() {
        return (2 & this.open) > 0
      }
      static addTree(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          aU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          EU = [new NU(0, UU.length, UU, 0, !1, aU)];
        for (let cU of pU) cU.to > UU.length && EU.push(cU);
        return EU
      }
      static applyChanges(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 128;
        if (!pU.length) return UU;
        let EU = [],
          cU = 1,
          XU = UU.length ? UU[0] : null;
        for (let dU = 0, HU = 0, sU = 0;; dU++) {
          let hU = dU < pU.length ? pU[dU] : null,
            DU = hU ? hU.fromA : 1e9;
          if (DU - HU >= aU)
            for (; XU && XU.from < DU;) {
              let pU = XU;
              if (HU >= pU.from || DU <= pU.to || sU) {
                let UU = Math.max(pU.from, HU) - sU,
                  aU = Math.min(pU.to, DU) - sU;
                pU = UU >= aU ? null : new NU(UU, aU, pU.tree, pU.offset + sU, dU > 0, !!hU)
              }
              if (pU && EU.push(pU), XU.to > DU) break;
              XU = cU < UU.length ? UU[cU++] : null
            }
          if (!hU) break;
          HU = hU.toA, sU = hU.toA - hU.toB
        }
        return EU
      }
    }
    class LU {
      startParse(UU, pU, aU) {
        return "string" == typeof UU && (UU = new GU(UU)), aU = aU ? aU.length ? aU.map((UU => new XU(UU.from, UU.to))) : [new XU(0, 0)] : [new XU(0, UU.length)], this.createParse(UU, pU || [], aU)
      }
      parse(UU, pU, aU) {
        let EU = this.startParse(UU, pU, aU);
        for (;;) {
          let UU = EU.advance();
          if (UU) return UU
        }
      }
    }
    class GU {
      constructor(UU) {
        this.string = UU
      }
      get length() {
        return this.string.length
      }
      chunk(UU) {
        return this.string.slice(UU)
      }
      get lineChunks() {
        return !1
      }
      read(UU, pU) {
        return this.string.slice(UU, pU)
      }
    }
    new dU({
      perNode: !0
    })
  },
  55748: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => MU,
      h: () => hU,
      k: () => AU,
      o: () => BU
    });
    var EU = aU(55741);
    let cU = 0;
    class XU {
      constructor(UU, pU, aU, EU) {
        this.name = UU, this.set = pU, this.base = aU, this.modified = EU, this.id = cU++
      }
      toString() {
        let {
          name: UU
        } = this;
        for (let pU of this.modified) pU.name && (UU = `${pU.name}(${UU})`);
        return UU
      }
      static define(UU, pU) {
        let aU = "string" == typeof UU ? UU : "?";
        if (UU instanceof XU && (pU = UU), null === pU || void 0 === pU ? void 0 : pU.base) throw new Error("Can not derive from a modified tag");
        let EU = new XU(aU, [], null, []);
        if (EU.set.push(EU), pU)
          for (let cU of pU.set) EU.set.push(cU);
        return EU
      }
      static defineModifier(UU) {
        let pU = new HU(UU);
        return UU => UU.modified.indexOf(pU) > -1 ? UU : HU.get(UU.base || UU, UU.modified.concat(pU).sort(((UU, pU) => UU.id - pU.id)))
      }
    }
    let dU = 0;
    class HU {
      constructor(UU) {
        this.name = UU, this.instances = [], this.id = dU++
      }
      static get(UU, pU) {
        if (!pU.length) return UU;
        let aU = pU[0].instances.find((aU => {
          return aU.base == UU && (EU = pU, cU = aU.modified, EU.length == cU.length && EU.every(((UU, pU) => UU == cU[pU])));
          var EU, cU
        }));
        if (aU) return aU;
        let EU = [],
          cU = new XU(UU.name, EU, UU, pU);
        for (let XU of pU) XU.instances.push(cU);
        let dU = sU(pU);
        for (let XU of UU.set)
          if (!XU.modified.length)
            for (let UU of dU) EU.push(HU.get(XU, UU));
        return cU
      }
    }

    function sU(UU) {
      let pU = [
        []
      ];
      for (let aU = 0; aU < UU.length; aU++)
        for (let EU = 0, cU = pU.length; EU < cU; EU++) pU.push(pU[EU].concat(UU[aU]));
      return pU.sort(((UU, pU) => pU.length - UU.length))
    }

    function hU(UU) {
      let pU = Object.create(null);
      for (let aU in UU) {
        let EU = UU[aU];
        Array.isArray(EU) || (EU = [EU]);
        for (let UU of aU.split(" "))
          if (UU) {
            let aU = [],
              cU = 2,
              XU = UU;
            for (let pU = 0;;) {
              if ("..." == XU && pU > 0 && pU + 3 == UU.length) {
                cU = 1;
                break
              }
              let EU = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(XU);
              if (!EU) throw new RangeError("Invalid path: " + UU);
              if (aU.push("*" == EU[0] ? "" : '"' == EU[0][0] ? JSON.parse(EU[0]) : EU[0]), pU += EU[0].length, pU == UU.length) break;
              let dU = UU[pU++];
              if (pU == UU.length && "!" == dU) {
                cU = 0;
                break
              }
              if ("/" != dU) throw new RangeError("Invalid path: " + UU);
              XU = UU.slice(pU)
            }
            let dU = aU.length - 1,
              HU = aU[dU];
            if (!HU) throw new RangeError("Invalid path: " + UU);
            let sU = new vU(EU, cU, dU > 0 ? aU.slice(0, dU) : null);
            pU[HU] = sU.sort(pU[HU])
          }
      }
      return DU.add(pU)
    }
    const DU = new EU.i({
      combine(UU, pU) {
        let aU, EU, cU;
        for (; UU || pU;) {
          if (!UU || pU && UU.depth >= pU.depth ? (cU = pU, pU = pU.next) : (cU = UU, UU = UU.next), aU && aU.mode == cU.mode && !cU.context && !aU.context) continue;
          let XU = new vU(cU.tags, cU.mode, cU.context);
          aU ? aU.next = XU : EU = XU, aU = XU
        }
        return EU
      }
    });
    class vU {
      constructor(UU, pU, aU, EU) {
        this.tags = UU, this.mode = pU, this.context = aU, this.next = EU
      }
      get opaque() {
        return 0 == this.mode
      }
      get inherit() {
        return 1 == this.mode
      }
      sort(UU) {
        return !UU || UU.depth < this.depth ? (this.next = UU, this) : (UU.next = this.sort(UU.next), UU)
      }
      get depth() {
        return this.context ? this.context.length : 0
      }
    }

    function AU(UU, pU) {
      let aU = Object.create(null);
      for (let XU of UU)
        if (Array.isArray(XU.tag))
          for (let UU of XU.tag) aU[UU.id] = XU.class;
        else aU[XU.tag.id] = XU.class;
      let {
        scope: EU,
        all: cU = null
      } = pU || {};
      return {
        style: UU => {
          let pU = cU;
          for (let EU of UU)
            for (let UU of EU.set) {
              let EU = aU[UU.id];
              if (EU) {
                pU = pU ? pU + " " + EU : EU;
                break
              }
            }
          return pU
        },
        scope: EU
      }
    }

    function nU(UU, pU) {
      let aU = null;
      for (let EU of UU) {
        let UU = EU.style(pU);
        UU && (aU = aU ? aU + " " + UU : UU)
      }
      return aU
    }

    function MU(UU, pU, aU) {
      let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        cU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : UU.length,
        XU = new KU(EU, Array.isArray(pU) ? pU : [pU], aU);
      XU.highlightRange(UU.cursor(), EU, cU, "", XU.highlighters), XU.flush(cU)
    }
    vU.empty = new vU([], 2, null);
    class KU {
      constructor(UU, pU, aU) {
        this.at = UU, this.highlighters = pU, this.span = aU, this.class = ""
      }
      startSpan(UU, pU) {
        pU != this.class && (this.flush(UU), UU > this.at && (this.at = UU), this.class = pU)
      }
      flush(UU) {
        UU > this.at && this.class && this.span(this.at, UU, this.class)
      }
      highlightRange(UU, pU, aU, cU, XU) {
        let {
          type: dU,
          from: HU,
          to: sU
        } = UU;
        if (HU >= aU || sU <= pU) return;
        dU.isTop && (XU = this.highlighters.filter((UU => !UU.scope || UU.scope(dU))));
        let hU = cU,
          DU = VU(UU) || vU.empty,
          AU = nU(XU, DU.tags);
        if (AU && (hU && (hU += " "), hU += AU, 1 == DU.mode && (cU += (cU ? " " : "") + AU)), this.startSpan(Math.max(pU, HU), hU), DU.opaque) return;
        let MU = UU.tree && UU.tree.prop(EU.i.mounted);
        if (MU && MU.overlay) {
          let EU = UU.node.enter(MU.overlay[0].from + HU, 1),
            dU = this.highlighters.filter((UU => !UU.scope || UU.scope(MU.tree.type))),
            DU = UU.firstChild();
          for (let vU = 0, AU = HU;; vU++) {
            let nU = vU < MU.overlay.length ? MU.overlay[vU] : null,
              KU = nU ? nU.from + HU : sU,
              VU = Math.max(pU, AU),
              bU = Math.min(aU, KU);
            if (VU < bU && DU)
              for (; UU.from < bU && (this.highlightRange(UU, VU, bU, cU, XU), this.startSpan(Math.min(bU, UU.to), hU), !(UU.to >= KU) && UU.nextSibling()););
            if (!nU || KU > aU) break;
            AU = nU.to + HU, AU > pU && (this.highlightRange(EU.cursor(), Math.max(pU, nU.from + HU), Math.min(aU, AU), "", dU), this.startSpan(Math.min(aU, AU), hU))
          }
          DU && UU.parent()
        } else if (UU.firstChild()) {
          MU && (cU = "");
          do {
            if (!(UU.to <= pU)) {
              if (UU.from >= aU) break;
              this.highlightRange(UU, pU, aU, cU, XU), this.startSpan(Math.min(aU, UU.to), hU)
            }
          } while (UU.nextSibling());
          UU.parent()
        }
      }
    }

    function VU(UU) {
      let pU = UU.type.prop(DU);
      for (; pU && pU.context && !UU.matchContext(pU.context);) pU = pU.next;
      return pU || null
    }
    const bU = XU.define,
      CU = bU(),
      rU = bU(),
      TU = bU(rU),
      fU = bU(rU),
      WU = bU(),
      qU = bU(WU),
      lU = bU(WU),
      RU = bU(),
      FU = bU(RU),
      PU = bU(),
      IU = bU(),
      ZU = bU(),
      xU = bU(ZU),
      zU = bU(),
      BU = {
        comment: CU,
        lineComment: bU(CU),
        blockComment: bU(CU),
        docComment: bU(CU),
        name: rU,
        variableName: bU(rU),
        typeName: TU,
        tagName: bU(TU),
        propertyName: fU,
        attributeName: bU(fU),
        className: bU(rU),
        labelName: bU(rU),
        namespace: bU(rU),
        macroName: bU(rU),
        literal: WU,
        string: qU,
        docString: bU(qU),
        character: bU(qU),
        attributeValue: bU(qU),
        number: lU,
        integer: bU(lU),
        float: bU(lU),
        bool: bU(WU),
        regexp: bU(WU),
        escape: bU(WU),
        color: bU(WU),
        url: bU(WU),
        keyword: PU,
        self: bU(PU),
        null: bU(PU),
        atom: bU(PU),
        unit: bU(PU),
        modifier: bU(PU),
        operatorKeyword: bU(PU),
        controlKeyword: bU(PU),
        definitionKeyword: bU(PU),
        moduleKeyword: bU(PU),
        operator: IU,
        derefOperator: bU(IU),
        arithmeticOperator: bU(IU),
        logicOperator: bU(IU),
        bitwiseOperator: bU(IU),
        compareOperator: bU(IU),
        updateOperator: bU(IU),
        definitionOperator: bU(IU),
        typeOperator: bU(IU),
        controlOperator: bU(IU),
        punctuation: ZU,
        separator: bU(ZU),
        bracket: xU,
        angleBracket: bU(xU),
        squareBracket: bU(xU),
        paren: bU(xU),
        brace: bU(xU),
        content: RU,
        heading: FU,
        heading1: bU(FU),
        heading2: bU(FU),
        heading3: bU(FU),
        heading4: bU(FU),
        heading5: bU(FU),
        heading6: bU(FU),
        contentSeparator: bU(RU),
        list: bU(RU),
        quote: bU(RU),
        emphasis: bU(RU),
        strong: bU(RU),
        link: bU(RU),
        monospace: bU(RU),
        strikethrough: bU(RU),
        inserted: bU(),
        deleted: bU(),
        changed: bU(),
        invalid: bU(),
        meta: zU,
        documentMeta: bU(zU),
        annotation: bU(zU),
        processingInstruction: bU(zU),
        definition: XU.defineModifier("definition"),
        constant: XU.defineModifier("constant"),
        function: XU.defineModifier("function"),
        standard: XU.defineModifier("standard"),
        local: XU.defineModifier("local"),
        special: XU.defineModifier("special")
      };
    for (let uU in BU) {
      let UU = BU[uU];
      UU instanceof XU && (UU.name = uU)
    }
    AU([{
      tag: BU.link,
      class: "tok-link"
    }, {
      tag: BU.heading,
      class: "tok-heading"
    }, {
      tag: BU.emphasis,
      class: "tok-emphasis"
    }, {
      tag: BU.strong,
      class: "tok-strong"
    }, {
      tag: BU.keyword,
      class: "tok-keyword"
    }, {
      tag: BU.atom,
      class: "tok-atom"
    }, {
      tag: BU.bool,
      class: "tok-bool"
    }, {
      tag: BU.url,
      class: "tok-url"
    }, {
      tag: BU.labelName,
      class: "tok-labelName"
    }, {
      tag: BU.inserted,
      class: "tok-inserted"
    }, {
      tag: BU.deleted,
      class: "tok-deleted"
    }, {
      tag: BU.literal,
      class: "tok-literal"
    }, {
      tag: BU.string,
      class: "tok-string"
    }, {
      tag: BU.number,
      class: "tok-number"
    }, {
      tag: [BU.regexp, BU.escape, BU.special(BU.string)],
      class: "tok-string2"
    }, {
      tag: BU.variableName,
      class: "tok-variableName"
    }, {
      tag: BU.local(BU.variableName),
      class: "tok-variableName tok-local"
    }, {
      tag: BU.definition(BU.variableName),
      class: "tok-variableName tok-definition"
    }, {
      tag: BU.special(BU.variableName),
      class: "tok-variableName2"
    }, {
      tag: BU.definition(BU.propertyName),
      class: "tok-propertyName tok-definition"
    }, {
      tag: BU.typeName,
      class: "tok-typeName"
    }, {
      tag: BU.namespace,
      class: "tok-namespace"
    }, {
      tag: BU.className,
      class: "tok-className"
    }, {
      tag: BU.macroName,
      class: "tok-macroName"
    }, {
      tag: BU.propertyName,
      class: "tok-propertyName"
    }, {
      tag: BU.operator,
      class: "tok-operator"
    }, {
      tag: BU.comment,
      class: "tok-comment"
    }, {
      tag: BU.meta,
      class: "tok-meta"
    }, {
      tag: BU.invalid,
      class: "tok-invalid"
    }, {
      tag: BU.punctuation,
      class: "tok-punctuation"
    }])
  },
  55762: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => HU.i,
      g: () => dU.A,
      h: () => dU.L,
      l: () => dU.P,
      n: () => HU.o,
      q: () => za,
      u: () => HU.T,
      x: () => HU.tb
    });
    var EU = aU(1916),
      cU = aU(1913),
      XU = aU(76),
      dU = aU(55719),
      HU = aU(55725),
      sU = aU(55736),
      hU = aU(55741);

    function DU(UU, pU) {
      return aU => {
        let {
          state: EU,
          dispatch: cU
        } = aU;
        if (EU.readOnly) return !1;
        let XU = UU(pU, EU);
        return !!XU && (cU(EU.update(XU)), !0)
      }
    }
    const vU = DU(rU, 0),
      AU = DU(CU, 0),
      nU = DU(((UU, pU) => CU(UU, pU, bU(pU))), 0);

    function MU(UU, pU) {
      let aU = UU.languageDataAt("commentTokens", pU, 1);
      return aU.length ? aU[0] : {}
    }
    const KU = 50;

    function VU(UU, pU, aU, EU) {
      let cU, XU, {
          open: dU,
          close: HU
        } = pU,
        sU = UU.sliceDoc(aU - KU, aU),
        hU = UU.sliceDoc(EU, EU + KU),
        DU = /\s*$/.exec(sU)[0].length,
        vU = /^\s*/.exec(hU)[0].length,
        AU = sU.length - DU;
      if (sU.slice(AU - dU.length, AU) == dU && hU.slice(vU, vU + HU.length) == HU) return {
        open: {
          pos: aU - DU,
          margin: DU && 1
        },
        close: {
          pos: EU + vU,
          margin: vU && 1
        }
      };
      EU - aU <= 2 * KU ? cU = XU = UU.sliceDoc(aU, EU) : (cU = UU.sliceDoc(aU, aU + KU), XU = UU.sliceDoc(EU - KU, EU));
      let nU = /^\s*/.exec(cU)[0].length,
        MU = /\s*$/.exec(XU)[0].length,
        VU = XU.length - MU - HU.length;
      return cU.slice(nU, nU + dU.length) == dU && XU.slice(VU, VU + HU.length) == HU ? {
        open: {
          pos: aU + nU + dU.length,
          margin: /\s/.test(cU.charAt(nU + dU.length)) ? 1 : 0
        },
        close: {
          pos: EU - MU - HU.length,
          margin: /\s/.test(XU.charAt(VU - 1)) ? 1 : 0
        }
      } : null
    }

    function bU(UU) {
      let pU = [];
      for (let aU of UU.selection.LA) {
        let EU = UU.doc.lineAt(aU.from),
          cU = aU.to <= EU.to ? EU : UU.doc.lineAt(aU.to);
        cU.from > EU.from && cU.from == aU.to && (cU = aU.to == EU.to + 1 ? EU : UU.doc.lineAt(aU.to - 1));
        let XU = pU.length - 1;
        XU >= 0 && pU[XU].to > EU.from ? pU[XU].to = cU.to : pU.push({
          from: EU.from + /^\s*/.exec(EU.text)[0].length,
          to: cU.to
        })
      }
      return pU
    }

    function CU(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pU.selection.LA,
        EU = aU.map((UU => MU(pU, UU.from).block));
      if (!EU.every((UU => UU))) return null;
      let cU = aU.map(((UU, aU) => VU(pU, EU[aU], UU.from, UU.to)));
      if (2 != UU && !cU.every((UU => UU))) return {
        changes: pU.changes(aU.map(((UU, pU) => cU[pU] ? [] : [{
          from: UU.from,
          insert: EU[pU].open + " "
        }, {
          from: UU.to,
          insert: " " + EU[pU].close
        }])))
      };
      if (1 != UU && cU.some((UU => UU))) {
        let UU = [];
        for (let pU, aU = 0; aU < cU.length; aU++)
          if (pU = cU[aU]) {
            let cU = EU[aU],
              {
                open: XU,
                close: dU
              } = pU;
            UU.push({
              from: XU.pos - cU.open.length,
              to: XU.pos + XU.margin
            }, {
              from: dU.pos - dU.margin,
              to: dU.pos + cU.close.length
            })
          } return {
          changes: UU
        }
      }
      return null
    }

    function rU(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pU.selection.LA,
        EU = [],
        cU = -1;
      UU: for (let {
          from: XU,
          to: dU
        }
        of aU) {
        let UU, aU = EU.length,
          HU = 1e9;
        for (let sU = XU; sU <= dU;) {
          let aU = pU.doc.lineAt(sU);
          if (void 0 == UU && (UU = MU(pU, aU.from).line, !UU)) continue UU;
          if (aU.from > cU && (XU == dU || dU > aU.from)) {
            cU = aU.from;
            let pU = /^\s*/.exec(aU.text)[0].length,
              XU = pU == aU.length,
              dU = aU.text.slice(pU, pU + UU.length) == UU ? pU : -1;
            pU < aU.text.length && pU < HU && (HU = pU), EU.push({
              line: aU,
              comment: dU,
              token: UU,
              indent: pU,
              empty: XU,
              single: !1
            })
          }
          sU = aU.to + 1
        }
        if (HU < 1e9)
          for (let pU = aU; pU < EU.length; pU++) EU[pU].indent < EU[pU].line.text.length && (EU[pU].indent = HU);
        EU.length == aU + 1 && (EU[aU].single = !0)
      }
      if (2 != UU && EU.some((UU => UU.comment < 0 && (!UU.empty || UU.single)))) {
        let UU = [];
        for (let {
            line: pU,
            token: cU,
            indent: XU,
            empty: dU,
            single: HU
          }
          of EU) !HU && dU || UU.push({
          from: pU.from + XU,
          insert: cU + " "
        });
        let aU = pU.changes(UU);
        return {
          changes: aU,
          selection: pU.selection.map(aU, 1)
        }
      }
      if (1 != UU && EU.some((UU => UU.comment >= 0))) {
        let UU = [];
        for (let {
            line: pU,
            comment: aU,
            token: cU
          }
          of EU)
          if (aU >= 0) {
            let EU = pU.from + aU,
              XU = EU + cU.length;
            " " == pU.text[XU - pU.from] && XU++, UU.push({
              from: EU,
              to: XU
            })
          } return {
          changes: UU
        }
      }
      return null
    }
    const TU = dU.c.define(),
      fU = dU.c.define(),
      WU = dU.s.define(),
      qU = dU.s.define({
        combine: UU => (0, dU.db)(UU, {
          minDepth: 100,
          newGroupDelay: 500,
          joinToEvent: (UU, pU) => pU
        }, {
          minDepth: Math.max,
          newGroupDelay: Math.min,
          joinToEvent: (UU, pU) => (aU, EU) => UU(aU, EU) || pU(aU, EU)
        })
      }),
      lU = dU.P.define({
        create: () => QU.empty,
        update(UU, pU) {
          let aU = pU.state.facet(qU),
            EU = pU.annotation(TU);
          if (EU) {
            let cU = zU.fromTransaction(pU, EU.selection),
              XU = EU.side,
              dU = 0 == XU ? UU.undone : UU.done;
            return dU = cU ? BU(dU, dU.length, aU.minDepth, cU) : GU(dU, pU.startState.selection), new QU(0 == XU ? EU.rest : dU, 0 == XU ? dU : EU.rest)
          }
          let cU = pU.annotation(fU);
          if ("full" != cU && "before" != cU || (UU = UU.isolate()), !1 === pU.annotation(dU.W.addToHistory)) return pU.changes.empty ? UU : UU.addMapping(pU.changes.desc);
          let XU = zU.fromTransaction(pU),
            HU = pU.annotation(dU.W.time),
            sU = pU.annotation(dU.W.userEvent);
          return XU ? UU = UU.addChanges(XU, HU, sU, aU, pU) : pU.selection && (UU = UU.addSelection(pU.startState.selection, HU, sU, aU.newGroupDelay)), "full" != cU && "after" != cU || (UU = UU.isolate()), UU
        },
        toJSON: UU => ({
          done: UU.done.map((UU => UU.toJSON())),
          undone: UU.undone.map((UU => UU.toJSON()))
        }),
        fromJSON: UU => new QU(UU.done.map(zU.fromJSON), UU.undone.map(zU.fromJSON))
      });

    function RU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [lU, qU.of(UU), HU.i.domEventHandlers({
        beforeinput(UU, pU) {
          let aU = "historyUndo" == UU.inputType ? PU : "historyRedo" == UU.inputType ? IU : null;
          return !!aU && (UU.preventDefault(), aU(pU))
        }
      })]
    }

    function FU(UU, pU) {
      return function(aU) {
        let {
          state: EU,
          dispatch: cU
        } = aU;
        if (!pU && EU.readOnly) return !1;
        let XU = EU.field(lU, !1);
        if (!XU) return !1;
        let dU = XU.pop(UU, EU, pU);
        return !!dU && (cU(dU), !0)
      }
    }
    const PU = FU(0, !1),
      IU = FU(1, !1),
      ZU = FU(0, !0),
      xU = FU(1, !0);
    class zU {
      constructor(UU, pU, aU, EU, cU) {
        this.changes = UU, this.effects = pU, this.mapped = aU, this.startSelection = EU, this.selectionsAfter = cU
      }
      setSelAfter(UU) {
        return new zU(this.changes, this.effects, this.mapped, this.startSelection, UU)
      }
      toJSON() {
        var UU, pU, aU;
        return {
          changes: null === (UU = this.changes) || void 0 === UU ? void 0 : UU.toJSON(),
          mapped: null === (pU = this.mapped) || void 0 === pU ? void 0 : pU.toJSON(),
          startSelection: null === (aU = this.startSelection) || void 0 === aU ? void 0 : aU.toJSON(),
          selectionsAfter: this.selectionsAfter.map((UU => UU.toJSON()))
        }
      }
      static fromJSON(UU) {
        return new zU(UU.changes && dU.ChangeSet.fromJSON(UU.changes), [], UU.mapped && dU.f.fromJSON(UU.mapped), UU.startSelection && dU.n.fromJSON(UU.startSelection), UU.selectionsAfter.map(dU.n.fromJSON))
      }
      static fromTransaction(UU, pU) {
        let aU = NU;
        for (let EU of UU.startState.facet(WU)) {
          let pU = EU(UU);
          pU.length && (aU = aU.concat(pU))
        }
        return !aU.length && UU.changes.empty ? null : new zU(UU.changes.invert(UU.startState.doc), aU, void 0, pU || UU.startState.selection, NU)
      }
      static selection(UU) {
        return new zU(void 0, NU, void 0, void 0, UU)
      }
    }

    function BU(UU, pU, aU, EU) {
      let cU = pU + 1 > aU + 20 ? pU - aU - 1 : 0,
        XU = UU.slice(cU, pU);
      return XU.push(EU), XU
    }

    function uU(UU, pU) {
      let aU = [],
        EU = !1;
      return UU.iterChangedRanges(((UU, pU) => aU.push(UU, pU))), pU.iterChangedRanges(((UU, pU, cU, XU) => {
        for (let dU = 0; dU < aU.length;) {
          let UU = aU[dU++],
            pU = aU[dU++];
          XU >= UU && cU <= pU && (EU = !0)
        }
      })), EU
    }

    function YU(UU, pU) {
      return UU.length ? pU.length ? UU.concat(pU) : UU : pU
    }
    const NU = [],
      LU = 200;

    function GU(UU, pU) {
      if (UU.length) {
        let aU = UU[UU.length - 1],
          EU = aU.selectionsAfter.slice(Math.max(0, aU.selectionsAfter.length - LU));
        return EU.length && EU[EU.length - 1].eq(pU) ? UU : (EU.push(pU), BU(UU, UU.length - 1, 1e9, aU.setSelAfter(EU)))
      }
      return [zU.selection([pU])]
    }

    function SU(UU) {
      let pU = UU[UU.length - 1],
        aU = UU.slice();
      return aU[UU.length - 1] = pU.setSelAfter(pU.selectionsAfter.slice(0, pU.selectionsAfter.length - 1)), aU
    }

    function iU(UU, pU) {
      if (!UU.length) return UU;
      let aU = UU.length,
        EU = NU;
      for (; aU;) {
        let cU = jU(UU[aU - 1], pU, EU);
        if (cU.changes && !cU.changes.empty || cU.effects.length) {
          let pU = UU.slice(0, aU);
          return pU[aU - 1] = cU, pU
        }
        pU = cU.mapped, aU--, EU = cU.selectionsAfter
      }
      return EU.length ? [zU.selection(EU)] : NU
    }

    function jU(UU, pU, aU) {
      let EU = YU(UU.selectionsAfter.length ? UU.selectionsAfter.map((UU => UU.map(pU))) : NU, aU);
      if (!UU.changes) return zU.selection(EU);
      let cU = UU.changes.map(pU),
        XU = pU.mapDesc(UU.changes, !0),
        HU = UU.mapped ? UU.mapped.composeDesc(XU) : XU;
      return new zU(cU, dU.L.mapEffects(UU.effects, pU), HU, UU.startSelection.map(XU), EU)
    }
    const eU = /^(input\.type|delete)($|\.)/;
    class QU {
      constructor(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : void 0;
        this.done = UU, this.undone = pU, this.prevTime = aU, this.prevUserEvent = EU
      }
      isolate() {
        return this.prevTime ? new QU(this.done, this.undone) : this
      }
      addChanges(UU, pU, aU, EU, cU) {
        let XU = this.done,
          HU = XU[XU.length - 1];
        return XU = HU && HU.changes && !HU.changes.empty && UU.changes && (!aU || eU.test(aU)) && (!HU.selectionsAfter.length && pU - this.prevTime < EU.newGroupDelay && EU.joinToEvent(cU, uU(HU.changes, UU.changes)) || "input.type.compose" == aU) ? BU(XU, XU.length - 1, EU.minDepth, new zU(UU.changes.compose(HU.changes), YU(dU.L.mapEffects(UU.effects, HU.changes), HU.effects), HU.mapped, HU.startSelection, NU)) : BU(XU, XU.length, EU.minDepth, UU), new QU(XU, NU, pU, aU)
      }
      addSelection(UU, pU, aU, EU) {
        let cU = this.done.length ? this.done[this.done.length - 1].selectionsAfter : NU;
        return cU.length > 0 && pU - this.prevTime < EU && aU == this.prevUserEvent && aU && /^select($|\.)/.test(aU) && (XU = cU[cU.length - 1], dU = UU, XU.LA.length == dU.LA.length && 0 === XU.LA.filter(((UU, pU) => UU.empty != dU.LA[pU].empty)).length) ? this : new QU(GU(this.done, UU), this.undone, pU, aU);
        var XU, dU
      }
      addMapping(UU) {
        return new QU(iU(this.done, UU), iU(this.undone, UU), this.prevTime, this.prevUserEvent)
      }
      pop(UU, pU, aU) {
        let EU = 0 == UU ? this.done : this.undone;
        if (0 == EU.length) return null;
        let cU = EU[EU.length - 1],
          XU = cU.selectionsAfter[0] || (cU.startSelection ? cU.startSelection.map(cU.changes.invertedDesc, 1) : pU.selection);
        if (aU && cU.selectionsAfter.length) return pU.update({
          selection: cU.selectionsAfter[cU.selectionsAfter.length - 1],
          annotations: TU.of({
            side: UU,
            rest: SU(EU),
            selection: XU
          }),
          userEvent: 0 == UU ? "select.undo" : "select.redo",
          scrollIntoView: !0
        });
        if (cU.changes) {
          let aU = 1 == EU.length ? NU : EU.slice(0, EU.length - 1);
          return cU.mapped && (aU = iU(aU, cU.mapped)), pU.update({
            changes: cU.changes,
            selection: cU.startSelection,
            effects: cU.effects,
            annotations: TU.of({
              side: UU,
              rest: aU,
              selection: XU
            }),
            filter: !1,
            userEvent: 0 == UU ? "undo" : "redo",
            scrollIntoView: !0
          })
        }
        return null
      }
    }
    QU.empty = new QU(NU, NU);
    const tU = [{
      key: "Mod-z",
      run: PU,
      preventDefault: !0
    }, {
      key: "Mod-y",
      mac: "Mod-Shift-z",
      run: IU,
      preventDefault: !0
    }, {
      linux: "Ctrl-Shift-z",
      run: IU,
      preventDefault: !0
    }, {
      key: "Mod-u",
      run: ZU,
      preventDefault: !0
    }, {
      key: "Alt-u",
      mac: "Mod-Shift-u",
      run: xU,
      preventDefault: !0
    }];

    function JU(UU, pU) {
      return dU.n.create(UU.LA.map(pU), UU.mainIndex)
    }

    function yU(UU, pU) {
      return UU.update({
        selection: pU,
        scrollIntoView: !0,
        userEvent: "select"
      })
    }

    function kU(UU, pU) {
      let {
        state: aU,
        dispatch: EU
      } = UU, cU = JU(aU.selection, pU);
      return !cU.eq(aU.selection, !0) && (EU(yU(aU, cU)), !0)
    }

    function oU(UU, pU) {
      return dU.n.cursor(pU ? UU.to : UU.from)
    }

    function gU(UU, pU) {
      return kU(UU, (aU => aU.empty ? UU.moveByChar(aU, pU) : oU(aU, pU)))
    }

    function mU(UU) {
      return UU.textDirectionAt(UU.state.selection.main.head) == HU.f.LTR
    }
    const wU = UU => gU(UU, !mU(UU)),
      OU = UU => gU(UU, mU(UU));

    function Up(UU, pU) {
      return kU(UU, (aU => aU.empty ? UU.moveByGroup(aU, pU) : oU(aU, pU)))
    }
    "undefined" != typeof Intl && Intl.Segmenter;

    function pp(UU, pU, aU) {
      if (pU.type.prop(aU)) return !0;
      let EU = pU.to - pU.from;
      return EU && (EU > 2 || /[^\s,.;:]/.test(UU.sliceDoc(pU.from, pU.to))) || pU.firstChild
    }

    function ap(UU, pU, aU) {
      let EU, cU, XU = (0, sU.hb)(UU).resolveInner(pU.head),
        HU = aU ? hU.i.closedBy : hU.i.openedBy;
      for (let dU = pU.head;;) {
        let pU = aU ? XU.childAfter(dU) : XU.childBefore(dU);
        if (!pU) break;
        pp(UU, pU, HU) ? XU = pU : dU = aU ? pU.to : pU.from
      }
      return cU = XU.type.prop(HU) && (EU = aU ? (0, sU.$)(UU, XU.from, 1) : (0, sU.$)(UU, XU.to, -1)) && EU.matched ? aU ? EU.end.to : EU.end.from : aU ? XU.to : XU.from, dU.n.cursor(cU, aU ? -1 : 1)
    }

    function Ep(UU, pU) {
      return kU(UU, (aU => {
        if (!aU.empty) return oU(aU, pU);
        let EU = UU.moveVertically(aU, pU);
        return EU.head != aU.head ? EU : UU.moveToLineBoundary(aU, pU)
      }))
    }
    const cp = UU => Ep(UU, !1),
      Xp = UU => Ep(UU, !0);

    function dp(UU) {
      let pU, aU = UU.scrollDOM.clientHeight < UU.scrollDOM.scrollHeight - 2,
        EU = 0,
        cU = 0;
      if (aU) {
        for (let pU of UU.state.facet(HU.i.scrollMargins)) {
          let aU = pU(UU);
          (null === aU || void 0 === aU ? void 0 : aU.top) && (EU = Math.max(null === aU || void 0 === aU ? void 0 : aU.top, EU)), (null === aU || void 0 === aU ? void 0 : aU.bottom) && (cU = Math.max(null === aU || void 0 === aU ? void 0 : aU.bottom, cU))
        }
        pU = UU.scrollDOM.clientHeight - EU - cU
      } else pU = (UU.dom.ownerDocument.defaultView || window).innerHeight;
      return {
        marginTop: EU,
        marginBottom: cU,
        selfScroll: aU,
        height: Math.max(UU.defaultLineHeight, pU - 5)
      }
    }

    function Hp(UU, pU) {
      let aU, EU = dp(UU),
        {
          state: cU
        } = UU,
        XU = JU(cU.selection, (aU => aU.empty ? UU.moveVertically(aU, pU, EU.height) : oU(aU, pU)));
      if (XU.eq(cU.selection)) return !1;
      if (EU.selfScroll) {
        let pU = UU.coordsAtPos(cU.selection.main.head),
          dU = UU.scrollDOM.getBoundingClientRect(),
          sU = dU.top + EU.marginTop,
          hU = dU.bottom - EU.marginBottom;
        pU && pU.top > sU && pU.bottom < hU && (aU = HU.i.scrollIntoView(XU.main.head, {
          y: "start",
          yMargin: pU.top - sU
        }))
      }
      return UU.dispatch(yU(cU, XU), {
        effects: aU
      }), !0
    }
    const sp = UU => Hp(UU, !1),
      hp = UU => Hp(UU, !0);

    function Dp(UU, pU, aU) {
      let EU = UU.lineBlockAt(pU.head),
        cU = UU.moveToLineBoundary(pU, aU);
      if (cU.head == pU.head && cU.head != (aU ? EU.to : EU.from) && (cU = UU.moveToLineBoundary(pU, aU, !1)), !aU && cU.head == EU.from && EU.length) {
        let aU = /^\s*/.exec(UU.state.sliceDoc(EU.from, Math.min(EU.from + 100, EU.to)))[0].length;
        aU && pU.head != EU.from + aU && (cU = dU.n.cursor(EU.from + aU))
      }
      return cU
    }

    function vp(UU, pU, aU) {
      let EU = !1,
        cU = JU(UU.selection, (pU => {
          let cU = (0, sU.$)(UU, pU.head, -1) || (0, sU.$)(UU, pU.head, 1) || pU.head > 0 && (0, sU.$)(UU, pU.head - 1, 1) || pU.head < UU.doc.length && (0, sU.$)(UU, pU.head + 1, -1);
          if (!cU || !cU.end) return pU;
          EU = !0;
          let XU = cU.start.from == pU.head ? cU.end.to : cU.end.from;
          return aU ? dU.n.range(pU.anchor, XU) : dU.n.cursor(XU)
        }));
      return !!EU && (pU(yU(UU, cU)), !0)
    }

    function Ap(UU, pU) {
      let aU = JU(UU.state.selection, (UU => {
        let aU = pU(UU);
        return dU.n.range(UU.anchor, aU.head, aU.goalColumn, aU.bidiLevel || void 0, aU.assoc)
      }));
      return !aU.eq(UU.state.selection) && (UU.dispatch(yU(UU.state, aU)), !0)
    }

    function np(UU, pU) {
      return Ap(UU, (aU => UU.moveByChar(aU, pU)))
    }
    const Mp = UU => np(UU, !mU(UU)),
      Kp = UU => np(UU, mU(UU));

    function Vp(UU, pU) {
      return Ap(UU, (aU => UU.moveByGroup(aU, pU)))
    }

    function bp(UU, pU) {
      return Ap(UU, (aU => UU.moveVertically(aU, pU)))
    }
    const Cp = UU => bp(UU, !1),
      rp = UU => bp(UU, !0);

    function Tp(UU, pU) {
      return Ap(UU, (aU => UU.moveVertically(aU, pU, dp(UU).height)))
    }
    const fp = UU => Tp(UU, !1),
      Wp = UU => Tp(UU, !0),
      qp = UU => {
        let {
          state: pU,
          dispatch: aU
        } = UU;
        return aU(yU(pU, {
          anchor: 0
        })), !0
      },
      lp = UU => {
        let {
          state: pU,
          dispatch: aU
        } = UU;
        return aU(yU(pU, {
          anchor: pU.doc.length
        })), !0
      },
      Rp = UU => {
        let {
          state: pU,
          dispatch: aU
        } = UU;
        return aU(yU(pU, {
          anchor: pU.selection.main.anchor,
          head: 0
        })), !0
      },
      Fp = UU => {
        let {
          state: pU,
          dispatch: aU
        } = UU;
        return aU(yU(pU, {
          anchor: pU.selection.main.anchor,
          head: pU.doc.length
        })), !0
      };

    function Pp(UU, pU) {
      let {
        state: aU
      } = UU, EU = aU.selection, cU = aU.selection.LA.slice();
      for (let XU of aU.selection.LA) {
        let EU = aU.doc.lineAt(XU.head);
        if (pU ? EU.to < UU.state.doc.length : EU.from > 0)
          for (let aU = XU;;) {
            let XU = UU.moveVertically(aU, pU);
            if (XU.head < EU.from || XU.head > EU.to) {
              cU.some((UU => UU.head == XU.head)) || cU.push(XU);
              break
            }
            if (XU.head == aU.head) break;
            aU = XU
          }
      }
      return cU.length != EU.LA.length && (UU.dispatch(yU(aU, dU.n.create(cU, cU.length - 1))), !0)
    }

    function Ip(UU, pU) {
      if (UU.state.readOnly) return !1;
      let aU = "delete.selection",
        {
          state: EU
        } = UU,
        cU = EU.changeByRange((EU => {
          let {
            from: cU,
            to: XU
          } = EU;
          if (cU == XU) {
            let dU = pU(EU);
            dU < cU ? (aU = "delete.backward", dU = Zp(UU, dU, !1)) : dU > cU && (aU = "delete.forward", dU = Zp(UU, dU, !0)), cU = Math.min(cU, dU), XU = Math.max(XU, dU)
          } else cU = Zp(UU, cU, !1), XU = Zp(UU, XU, !0);
          return cU == XU ? {
            range: EU
          } : {
            changes: {
              from: cU,
              to: XU
            },
            range: dU.n.cursor(cU, cU < EU.head ? -1 : 1)
          }
        }));
      return !cU.changes.empty && (UU.dispatch(EU.update(cU, {
        scrollIntoView: !0,
        userEvent: aU,
        effects: "delete.selection" == aU ? HU.i.announce.of(EU.phrase("Selection deleted")) : void 0
      })), !0)
    }

    function Zp(UU, pU, aU) {
      if (UU instanceof HU.i)
        for (let EU of UU.state.facet(HU.i.atomicRanges).map((pU => pU(UU)))) EU.between(pU, pU, ((UU, EU) => {
          UU < pU && EU > pU && (pU = aU ? EU : UU)
        }));
      return pU
    }
    const xp = (UU, pU, aU) => Ip(UU, (EU => {
        let cU, XU, HU = EU.from,
          {
            state: hU
          } = UU,
          DU = hU.doc.lineAt(HU);
        if (aU && !pU && HU > DU.from && HU < DU.from + 200 && !/[^ \t]/.test(cU = DU.text.slice(0, HU - DU.from))) {
          if ("\t" == cU[cU.length - 1]) return HU - 1;
          let UU = (0, dU.eb)(cU, hU.tabSize) % (0, sU.P)(hU) || (0, sU.P)(hU);
          for (let pU = 0; pU < UU && " " == cU[cU.length - 1 - pU]; pU++) HU--;
          XU = HU
        } else XU = (0, dU.ib)(DU.text, HU - DU.from, pU, pU) + DU.from, XU == HU && DU.number != (pU ? hU.doc.lines : 1) ? XU += pU ? 1 : -1 : !pU && /[\ufe00-\ufe0f]/.test(DU.text.slice(XU - DU.from, HU - DU.from)) && (XU = (0, dU.ib)(DU.text, XU - DU.from, !1, !1) + DU.from);
        return XU
      })),
      zp = UU => xp(UU, !1, !0),
      Bp = UU => xp(UU, !0, !1),
      Yp = (UU, pU) => Ip(UU, (aU => {
        let EU = aU.head,
          {
            state: cU
          } = UU,
          XU = cU.doc.lineAt(EU),
          HU = cU.charCategorizer(EU);
        for (let UU = null;;) {
          if (EU == (pU ? XU.to : XU.from)) {
            EU == aU.head && XU.number != (pU ? cU.doc.lines : 1) && (EU += pU ? 1 : -1);
            break
          }
          let sU = (0, dU.ib)(XU.text, EU - XU.from, pU) + XU.from,
            hU = XU.text.slice(Math.min(EU, sU) - XU.from, Math.max(EU, sU) - XU.from),
            DU = HU(hU);
          if (null != UU && DU != UU) break;
          " " == hU && EU == aU.head || (UU = DU), EU = sU
        }
        return EU
      })),
      Np = UU => Yp(UU, !1);

    function Lp(UU) {
      let pU = [],
        aU = -1;
      for (let EU of UU.selection.LA) {
        let cU = UU.doc.lineAt(EU.from),
          XU = UU.doc.lineAt(EU.to);
        if (EU.empty || EU.to != XU.from || (XU = UU.doc.lineAt(EU.to - 1)), aU >= cU.number) {
          let UU = pU[pU.length - 1];
          UU.to = XU.to, UU.LA.push(EU)
        } else pU.push({
          from: cU.from,
          to: XU.to,
          LA: [EU]
        });
        aU = XU.number + 1
      }
      return pU
    }

    function Gp(UU, pU, aU) {
      if (UU.readOnly) return !1;
      let EU = [],
        cU = [];
      for (let XU of Lp(UU)) {
        if (aU ? XU.to == UU.doc.length : 0 == XU.from) continue;
        let pU = UU.doc.lineAt(aU ? XU.to + 1 : XU.from - 1),
          HU = pU.length + 1;
        if (aU) {
          EU.push({
            from: XU.to,
            to: pU.to
          }, {
            from: XU.from,
            insert: pU.text + UU.lineBreak
          });
          for (let pU of XU.LA) cU.push(dU.n.range(Math.min(UU.doc.length, pU.anchor + HU), Math.min(UU.doc.length, pU.head + HU)))
        } else {
          EU.push({
            from: pU.from,
            to: XU.from
          }, {
            from: XU.to,
            insert: UU.lineBreak + pU.text
          });
          for (let UU of XU.LA) cU.push(dU.n.range(UU.anchor - HU, UU.head - HU))
        }
      }
      return !!EU.length && (pU(UU.update({
        changes: EU,
        scrollIntoView: !0,
        selection: dU.n.create(cU, UU.selection.mainIndex),
        userEvent: "move.line"
      })), !0)
    }

    function Sp(UU, pU, aU) {
      if (UU.readOnly) return !1;
      let EU = [];
      for (let XU of Lp(UU)) aU ? EU.push({
        from: XU.from,
        insert: UU.doc.slice(XU.from, XU.to) + UU.lineBreak
      }) : EU.push({
        from: XU.to,
        insert: UU.lineBreak + UU.doc.slice(XU.from, XU.to)
      });
      let cU = UU.changes(EU);
      return pU(UU.update({
        changes: cU,
        selection: UU.selection.map(cU, aU ? 1 : -1),
        scrollIntoView: !0,
        userEvent: "input.copyline"
      })), !0
    }

    function ip(UU, pU) {
      if (/\(\)|\[\]|\{\}/.test(UU.sliceDoc(pU - 1, pU + 1))) return {
        from: pU,
        to: pU
      };
      let aU, EU = (0, sU.hb)(UU).resolveInner(pU),
        cU = EU.childBefore(pU),
        XU = EU.childAfter(pU);
      return cU && XU && cU.to <= pU && XU.from >= pU && (aU = cU.type.prop(hU.i.closedBy)) && aU.indexOf(XU.name) > -1 && UU.doc.lineAt(cU.to).from == UU.doc.lineAt(XU.from).from && !/\S/.test(UU.sliceDoc(cU.to, XU.from)) ? {
        from: cU.to,
        to: XU.from
      } : null
    }
    const jp = ep(!1);

    function ep(UU) {
      return pU => {
        let {
          state: aU,
          dispatch: EU
        } = pU;
        if (aU.readOnly) return !1;
        let cU = aU.changeByRange((pU => {
          let {
            from: EU,
            to: cU
          } = pU, XU = aU.doc.lineAt(EU), HU = !UU && EU == cU && ip(aU, EU);
          UU && (EU = cU = (cU <= XU.to ? XU : aU.doc.lineAt(cU)).to);
          let hU = new sU.f(aU, {
              simulateBreak: EU,
              simulateDoubleBreak: !!HU
            }),
            DU = (0, sU.T)(hU, EU);
          for (null == DU && (DU = (0, dU.eb)(/^\s*/.exec(aU.doc.lineAt(EU).text)[0], aU.tabSize)); cU < XU.to && /\s/.test(XU.text[cU - XU.from]);) cU++;
          HU ? ({
            from: EU,
            to: cU
          } = HU) : EU > XU.from && EU < XU.from + 100 && !/\S/.test(XU.text.slice(0, EU)) && (EU = XU.from);
          let vU = ["", (0, sU.Z)(aU, DU)];
          return HU && vU.push((0, sU.Z)(aU, hU.lineIndent(XU.from, -1))), {
            changes: {
              from: EU,
              to: cU,
              insert: dU.T.of(vU)
            },
            range: dU.n.cursor(EU + 1 + vU[1].length)
          }
        }));
        return EU(aU.update(cU, {
          scrollIntoView: !0,
          userEvent: "input"
        })), !0
      }
    }

    function Qp(UU, pU) {
      let aU = -1;
      return UU.changeByRange((EU => {
        let cU = [];
        for (let dU = EU.from; dU <= EU.to;) {
          let XU = UU.doc.lineAt(dU);
          XU.number > aU && (EU.empty || EU.to > XU.from) && (pU(XU, cU, EU), aU = XU.number), dU = XU.to + 1
        }
        let XU = UU.changes(cU);
        return {
          changes: cU,
          range: dU.n.range(XU.mapPos(EU.anchor, 1), XU.mapPos(EU.head, 1))
        }
      }))
    }
    const tp = UU => {
        let {
          state: pU,
          dispatch: aU
        } = UU;
        return !pU.readOnly && (aU(pU.update(Qp(pU, ((UU, aU) => {
          aU.push({
            from: UU.from,
            insert: pU.facet(sU._)
          })
        })), {
          userEvent: "input.indent"
        })), !0)
      },
      Jp = UU => {
        let {
          state: pU,
          dispatch: aU
        } = UU;
        return !pU.readOnly && (aU(pU.update(Qp(pU, ((UU, aU) => {
          let EU = /^\s*/.exec(UU.text)[0];
          if (!EU) return;
          let cU = (0, dU.eb)(EU, pU.tabSize),
            XU = 0,
            HU = (0, sU.Z)(pU, Math.max(0, cU - (0, sU.P)(pU)));
          for (; XU < EU.length && XU < HU.length && EU.charCodeAt(XU) == HU.charCodeAt(XU);) XU++;
          aU.push({
            from: UU.from + XU,
            to: UU.from + EU.length,
            insert: HU.slice(XU)
          })
        })), {
          userEvent: "delete.dedent"
        })), !0)
      },
      yp = [{
        key: "Alt-ArrowLeft",
        mac: "Ctrl-ArrowLeft",
        run: UU => kU(UU, (pU => ap(UU.state, pU, !mU(UU)))),
        shift: UU => Ap(UU, (pU => ap(UU.state, pU, !mU(UU))))
      }, {
        key: "Alt-ArrowRight",
        mac: "Ctrl-ArrowRight",
        run: UU => kU(UU, (pU => ap(UU.state, pU, mU(UU)))),
        shift: UU => Ap(UU, (pU => ap(UU.state, pU, mU(UU))))
      }, {
        key: "Alt-ArrowUp",
        run: UU => {
          let {
            state: pU,
            dispatch: aU
          } = UU;
          return Gp(pU, aU, !1)
        }
      }, {
        key: "Shift-Alt-ArrowUp",
        run: UU => {
          let {
            state: pU,
            dispatch: aU
          } = UU;
          return Sp(pU, aU, !1)
        }
      }, {
        key: "Alt-ArrowDown",
        run: UU => {
          let {
            state: pU,
            dispatch: aU
          } = UU;
          return Gp(pU, aU, !0)
        }
      }, {
        key: "Shift-Alt-ArrowDown",
        run: UU => {
          let {
            state: pU,
            dispatch: aU
          } = UU;
          return Sp(pU, aU, !0)
        }
      }, {
        key: "Mod-Alt-ArrowUp",
        run: UU => Pp(UU, !1)
      }, {
        key: "Mod-Alt-ArrowDown",
        run: UU => Pp(UU, !0)
      }, {
        key: "Escape",
        run: UU => {
          let {
            state: pU,
            dispatch: aU
          } = UU, EU = pU.selection, cU = null;
          return EU.LA.length > 1 ? cU = dU.n.create([EU.main]) : EU.main.empty || (cU = dU.n.create([dU.n.cursor(EU.main.head)])), !!cU && (aU(yU(pU, cU)), !0)
        }
      }, {
        key: "Mod-Enter",
        run: ep(!0)
      }, {
        key: "Alt-l",
        mac: "Ctrl-l",
        run: UU => {
          let {
            state: pU,
            dispatch: aU
          } = UU, EU = Lp(pU).map((UU => {
            let {
              from: aU,
              to: EU
            } = UU;
            return dU.n.range(aU, Math.min(EU + 1, pU.doc.length))
          }));
          return aU(pU.update({
            selection: dU.n.create(EU),
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Mod-i",
        run: UU => {
          let {
            state: pU,
            dispatch: aU
          } = UU, EU = JU(pU.selection, (UU => {
            let aU = (0, sU.hb)(pU),
              EU = aU.resolveStack(UU.from, 1);
            if (UU.empty) {
              let pU = aU.resolveStack(UU.from, -1);
              pU.node.from >= EU.node.from && pU.node.to <= EU.node.to && (EU = pU)
            }
            for (let pU = EU; pU; pU = pU.next) {
              let {
                node: aU
              } = pU;
              if ((aU.from < UU.from && aU.to >= UU.to || aU.to > UU.to && aU.from <= UU.from) && pU.next) return dU.n.range(aU.to, aU.from)
            }
            return UU
          }));
          return !EU.eq(pU.selection) && (aU(yU(pU, EU)), !0)
        },
        preventDefault: !0
      }, {
        key: "Mod-[",
        run: Jp
      }, {
        key: "Mod-]",
        run: tp
      }, {
        key: "Mod-Alt-\\",
        run: UU => {
          let {
            state: pU,
            dispatch: aU
          } = UU;
          if (pU.readOnly) return !1;
          let EU = Object.create(null),
            cU = new sU.f(pU, {
              overrideIndentation: UU => {
                let pU = EU[UU];
                return null == pU ? -1 : pU
              }
            }),
            XU = Qp(pU, ((UU, aU, XU) => {
              let dU = (0, sU.T)(cU, UU.from);
              if (null == dU) return;
              /\S/.test(UU.text) || (dU = 0);
              let HU = /^\s*/.exec(UU.text)[0],
                hU = (0, sU.Z)(pU, dU);
              (HU != hU || XU.from < UU.from + HU.length) && (EU[UU.from] = dU, aU.push({
                from: UU.from,
                to: UU.from + HU.length,
                insert: hU
              }))
            }));
          return XU.changes.empty || aU(pU.update(XU, {
            userEvent: "indent"
          })), !0
        }
      }, {
        key: "Shift-Mod-k",
        run: UU => {
          if (UU.state.readOnly) return !1;
          let {
            state: pU
          } = UU, aU = pU.changes(Lp(pU).map((UU => {
            let {
              from: aU,
              to: EU
            } = UU;
            return aU > 0 ? aU-- : EU < pU.doc.length && EU++, {
              from: aU,
              to: EU
            }
          }))), EU = JU(pU.selection, (pU => {
            let aU;
            if (UU.lineWrapping) {
              let EU = UU.lineBlockAt(pU.head),
                cU = UU.coordsAtPos(pU.head, pU.assoc || 1);
              cU && (aU = EU.bottom + UU.documentTop - cU.bottom + UU.defaultLineHeight / 2)
            }
            return UU.moveVertically(pU, !0, aU)
          })).map(aU);
          return UU.dispatch({
            changes: aU,
            selection: EU,
            scrollIntoView: !0,
            userEvent: "delete.line"
          }), !0
        }
      }, {
        key: "Shift-Mod-\\",
        run: UU => {
          let {
            state: pU,
            dispatch: aU
          } = UU;
          return vp(pU, aU, !1)
        }
      }, {
        key: "Mod-/",
        run: UU => {
          let {
            state: pU
          } = UU, aU = pU.doc.lineAt(pU.selection.main.from), EU = MU(UU.state, aU.from);
          return EU.line ? vU(UU) : !!EU.block && nU(UU)
        }
      }, {
        key: "Alt-A",
        run: AU
      }, {
        key: "Ctrl-m",
        mac: "Shift-Alt-m",
        run: UU => (UU.setTabFocusMode(), !0)
      }].concat([{
        key: "ArrowLeft",
        run: wU,
        shift: Mp,
        preventDefault: !0
      }, {
        key: "Mod-ArrowLeft",
        mac: "Alt-ArrowLeft",
        run: UU => Up(UU, !mU(UU)),
        shift: UU => Vp(UU, !mU(UU)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowLeft",
        run: UU => kU(UU, (pU => Dp(UU, pU, !mU(UU)))),
        shift: UU => Ap(UU, (pU => Dp(UU, pU, !mU(UU)))),
        preventDefault: !0
      }, {
        key: "ArrowRight",
        run: OU,
        shift: Kp,
        preventDefault: !0
      }, {
        key: "Mod-ArrowRight",
        mac: "Alt-ArrowRight",
        run: UU => Up(UU, mU(UU)),
        shift: UU => Vp(UU, mU(UU)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowRight",
        run: UU => kU(UU, (pU => Dp(UU, pU, mU(UU)))),
        shift: UU => Ap(UU, (pU => Dp(UU, pU, mU(UU)))),
        preventDefault: !0
      }, {
        key: "ArrowUp",
        run: cp,
        shift: Cp,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowUp",
        run: qp,
        shift: Rp
      }, {
        mac: "Ctrl-ArrowUp",
        run: sp,
        shift: fp
      }, {
        key: "ArrowDown",
        run: Xp,
        shift: rp,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowDown",
        run: lp,
        shift: Fp
      }, {
        mac: "Ctrl-ArrowDown",
        run: hp,
        shift: Wp
      }, {
        key: "PageUp",
        run: sp,
        shift: fp
      }, {
        key: "PageDown",
        run: hp,
        shift: Wp
      }, {
        key: "Home",
        run: UU => kU(UU, (pU => Dp(UU, pU, !1))),
        shift: UU => Ap(UU, (pU => Dp(UU, pU, !1))),
        preventDefault: !0
      }, {
        key: "Mod-Home",
        run: qp,
        shift: Rp
      }, {
        key: "End",
        run: UU => kU(UU, (pU => Dp(UU, pU, !0))),
        shift: UU => Ap(UU, (pU => Dp(UU, pU, !0))),
        preventDefault: !0
      }, {
        key: "Mod-End",
        run: lp,
        shift: Fp
      }, {
        key: "Enter",
        run: jp,
        shift: jp
      }, {
        key: "Mod-a",
        run: UU => {
          let {
            state: pU,
            dispatch: aU
          } = UU;
          return aU(pU.update({
            selection: {
              anchor: 0,
              head: pU.doc.length
            },
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Backspace",
        run: zp,
        shift: zp,
        preventDefault: !0
      }, {
        key: "Delete",
        run: Bp,
        preventDefault: !0
      }, {
        key: "Mod-Backspace",
        mac: "Alt-Backspace",
        run: Np,
        preventDefault: !0
      }, {
        key: "Mod-Delete",
        mac: "Alt-Delete",
        run: UU => Yp(UU, !0),
        preventDefault: !0
      }, {
        mac: "Mod-Backspace",
        run: UU => Ip(UU, (pU => {
          let aU = UU.moveToLineBoundary(pU, !1).head;
          return pU.head > aU ? aU : Math.max(0, pU.head - 1)
        })),
        preventDefault: !0
      }, {
        mac: "Mod-Delete",
        run: UU => Ip(UU, (pU => {
          let aU = UU.moveToLineBoundary(pU, !0).head;
          return pU.head < aU ? aU : Math.min(UU.state.doc.length, pU.head + 1)
        })),
        preventDefault: !0
      }].concat([{
        key: "Ctrl-b",
        run: wU,
        shift: Mp,
        preventDefault: !0
      }, {
        key: "Ctrl-f",
        run: OU,
        shift: Kp
      }, {
        key: "Ctrl-p",
        run: cp,
        shift: Cp
      }, {
        key: "Ctrl-n",
        run: Xp,
        shift: rp
      }, {
        key: "Ctrl-a",
        run: UU => kU(UU, (pU => dU.n.cursor(UU.lineBlockAt(pU.head).from, 1))),
        shift: UU => Ap(UU, (pU => dU.n.cursor(UU.lineBlockAt(pU.head).from)))
      }, {
        key: "Ctrl-e",
        run: UU => kU(UU, (pU => dU.n.cursor(UU.lineBlockAt(pU.head).to, -1))),
        shift: UU => Ap(UU, (pU => dU.n.cursor(UU.lineBlockAt(pU.head).to)))
      }, {
        key: "Ctrl-d",
        run: Bp
      }, {
        key: "Ctrl-h",
        run: zp
      }, {
        key: "Ctrl-k",
        run: UU => Ip(UU, (pU => {
          let aU = UU.lineBlockAt(pU.head).to;
          return pU.head < aU ? aU : Math.min(UU.state.doc.length, pU.head + 1)
        }))
      }, {
        key: "Ctrl-Alt-h",
        run: Np
      }, {
        key: "Ctrl-o",
        run: UU => {
          let {
            state: pU,
            dispatch: aU
          } = UU;
          if (pU.readOnly) return !1;
          let EU = pU.changeByRange((UU => ({
            changes: {
              from: UU.from,
              to: UU.to,
              insert: dU.T.of(["", ""])
            },
            range: dU.n.cursor(UU.from)
          })));
          return aU(pU.update(EU, {
            scrollIntoView: !0,
            userEvent: "input"
          })), !0
        }
      }, {
        key: "Ctrl-t",
        run: UU => {
          let {
            state: pU,
            dispatch: aU
          } = UU;
          if (pU.readOnly) return !1;
          let EU = pU.changeByRange((UU => {
            if (!UU.empty || 0 == UU.from || UU.from == pU.doc.length) return {
              range: UU
            };
            let aU = UU.from,
              EU = pU.doc.lineAt(aU),
              cU = aU == EU.from ? aU - 1 : (0, dU.ib)(EU.text, aU - EU.from, !1) + EU.from,
              XU = aU == EU.to ? aU + 1 : (0, dU.ib)(EU.text, aU - EU.from, !0) + EU.from;
            return {
              changes: {
                from: cU,
                to: XU,
                insert: pU.doc.slice(aU, XU).append(pU.doc.slice(cU, aU))
              },
              range: dU.n.cursor(XU)
            }
          }));
          return !EU.changes.empty && (aU(pU.update(EU, {
            scrollIntoView: !0,
            userEvent: "move.character"
          })), !0)
        }
      }, {
        key: "Ctrl-v",
        run: hp
      }].map((UU => ({
        mac: UU.key,
        run: UU.run,
        shift: UU.shift
      }))))),
      kp = {
        key: "Tab",
        run: tp,
        shift: Jp
      };
    var op = aU(55768),
      gp = aU(55715),
      mp = aU(55770),
      wp = function(UU) {
        void 0 === UU && (UU = {});
        var {
          crosshairCursor: pU = !1
        } = UU, aU = [];
        !1 !== UU.closeBracketsKeymap && (aU = aU.concat(gp.i)), !1 !== UU.defaultKeymap && (aU = aU.concat(yp)), !1 !== UU.searchKeymap && (aU = aU.concat(op.f)), !1 !== UU.historyKeymap && (aU = aU.concat(tU)), !1 !== UU.foldKeymap && (aU = aU.concat(sU.E)), !1 !== UU.completionKeymap && (aU = aU.concat(gp.q)), !1 !== UU.lintKeymap && (aU = aU.concat(mp.d));
        var EU = [];
        return !1 !== UU.lineNumbers && EU.push((0, HU.$)()), !1 !== UU.highlightActiveLineGutter && EU.push((0, HU.N)()), !1 !== UU.highlightSpecialChars && EU.push((0, HU.Q)()), !1 !== UU.history && EU.push(RU()), !1 !== UU.foldGutter && EU.push((0, sU.A)()), !1 !== UU.drawSelection && EU.push((0, HU.x)()), !1 !== UU.dropCursor && EU.push((0, HU.A)()), !1 !== UU.allowMultipleSelections && EU.push(dU.o.allowMultipleSelections.of(!0)), !1 !== UU.indentOnInput && EU.push((0, sU.Y)()), !1 !== UU.syntaxHighlighting && EU.push((0, sU.db)(sU.r, {
          fallback: !0
        })), !1 !== UU.bracketMatching && EU.push((0, sU.m)()), !1 !== UU.closeBrackets && EU.push((0, gp.l)()), !1 !== UU.autocompletion && EU.push((0, gp.e)()), !1 !== UU.rectangularSelection && EU.push((0, HU.ib)()), !1 !== pU && EU.push((0, HU.v)()), !1 !== UU.highlightActiveLine && EU.push((0, HU.O)()), !1 !== UU.highlightSelectionMatches && EU.push((0, op.c)()), UU.tabSize && "number" === typeof UU.tabSize && EU.push(sU._.of(" ".repeat(UU.tabSize))), EU.concat([HU.X.of(aU.flat())]).filter(Boolean)
      },
      Op = aU(55748);
    const Ua = "#e5c07b",
      pa = "#e06c75",
      aa = "#56b6c2",
      Ea = "#ffffff",
      ca = "#abb2bf",
      Xa = "#7d8799",
      da = "#61afef",
      Ha = "#98c379",
      sa = "#d19a66",
      ha = "#c678dd",
      Da = "#21252b",
      va = "#2c313a",
      Aa = "#282c34",
      na = "#353a42",
      Ma = "#3E4451",
      Ka = "#528bff",
      Va = HU.i.theme({
        "&": {
          color: ca,
          backgroundColor: Aa
        },
        ".cm-content": {
          caretColor: Ka
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: Ka
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: Ma
        },
        ".cm-panels": {
          backgroundColor: Da,
          color: ca
        },
        ".cm-panels.cm-panels-top": {
          borderBottom: "2px solid black"
        },
        ".cm-panels.cm-panels-bottom": {
          borderTop: "2px solid black"
        },
        ".cm-searchMatch": {
          backgroundColor: "#72a1ff59",
          outline: "1px solid #457dff"
        },
        ".cm-searchMatch.cm-searchMatch-selected": {
          backgroundColor: "#6199ff2f"
        },
        ".cm-activeLine": {
          backgroundColor: "#6699ff0b"
        },
        ".cm-selectionMatch": {
          backgroundColor: "#aafe661a"
        },
        "&.cm-focused .cm-matchingBracket, &.cm-focused .cm-nonmatchingBracket": {
          backgroundColor: "#bad0f847"
        },
        ".cm-gutters": {
          backgroundColor: Aa,
          color: Xa,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: va
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#ddd"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: na
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: na,
          borderBottomColor: na
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: va,
            color: ca
          }
        }
      }, {
        dark: !0
      }),
      ba = sU.c.define([{
        tag: Op.o.keyword,
        color: ha
      }, {
        tag: [Op.o.name, Op.o.deleted, Op.o.character, Op.o.propertyName, Op.o.macroName],
        color: pa
      }, {
        tag: [Op.o.function(Op.o.variableName), Op.o.labelName],
        color: da
      }, {
        tag: [Op.o.color, Op.o.constant(Op.o.name), Op.o.standard(Op.o.name)],
        color: sa
      }, {
        tag: [Op.o.definition(Op.o.name), Op.o.separator],
        color: ca
      }, {
        tag: [Op.o.typeName, Op.o.className, Op.o.number, Op.o.changed, Op.o.annotation, Op.o.modifier, Op.o.self, Op.o.namespace],
        color: Ua
      }, {
        tag: [Op.o.operator, Op.o.operatorKeyword, Op.o.url, Op.o.escape, Op.o.regexp, Op.o.link, Op.o.special(Op.o.string)],
        color: aa
      }, {
        tag: [Op.o.meta, Op.o.comment],
        color: Xa
      }, {
        tag: Op.o.strong,
        fontWeight: "bold"
      }, {
        tag: Op.o.emphasis,
        fontStyle: "italic"
      }, {
        tag: Op.o.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: Op.o.link,
        color: Xa,
        textDecoration: "underline"
      }, {
        tag: Op.o.heading,
        fontWeight: "bold",
        color: pa
      }, {
        tag: [Op.o.atom, Op.o.bool, Op.o.special(Op.o.variableName)],
        color: sa
      }, {
        tag: [Op.o.processingInstruction, Op.o.string, Op.o.inserted],
        color: Ha
      }, {
        tag: Op.o.invalid,
        color: Ea
      }]),
      Ca = [Va, (0, sU.db)(ba)];
    var ra = HU.i.theme({
        "&": {
          backgroundColor: "#fff"
        }
      }, {
        dark: !1
      }),
      Ta = function(UU) {
        void 0 === UU && (UU = {});
        var {
          indentWithTab: pU = !0,
          editable: aU = !0,
          readOnly: EU = !1,
          theme: cU = "light",
          placeholder: XU = "",
          basicSetup: sU = !0
        } = UU, hU = [];
        switch (pU && hU.unshift(HU.X.of([kp])), sU && ("boolean" === typeof sU ? hU.unshift(wp()) : hU.unshift(wp(sU))), XU && hU.unshift((0, HU.fb)(XU)), cU) {
          case "light":
            hU.push(ra);
            break;
          case "dark":
            hU.push(Ca);
            break;
          case "none":
            break;
          default:
            hU.push(cU)
        }
        return !1 === aU && hU.push(HU.i.editable.of(!1)), EU && hU.push(dU.o.readOnly.of(!0)), [...hU]
      },
      fa = UU => ({
        line: UU.state.doc.lineAt(UU.state.selection.main.from),
        lineCount: UU.state.doc.lines,
        lineBreak: UU.state.lineBreak,
        length: UU.state.doc.length,
        readOnly: UU.state.readOnly,
        tabSize: UU.state.tabSize,
        selection: UU.state.selection,
        selectionAsSingle: UU.state.selection.asSingle().main,
        LA: UU.state.selection.LA,
        selectionCode: UU.state.sliceDoc(UU.state.selection.main.from, UU.state.selection.main.to),
        selections: UU.state.selection.LA.map((pU => UU.state.sliceDoc(pU.from, pU.to))),
        selectedText: UU.state.selection.LA.some((UU => !UU.empty))
      });
    class Wa {
      constructor(UU, pU) {
        this.timeLeftMS = void 0, this.timeoutMS = void 0, this.isCancelled = !1, this.isTimeExhausted = !1, this.callbacks = [], this.timeLeftMS = pU, this.timeoutMS = pU, this.callbacks.push(UU)
      }
      rA() {
        if (!this.isCancelled && !this.isTimeExhausted && (this.timeLeftMS--, this.timeLeftMS <= 0)) {
          this.isTimeExhausted = !0;
          var UU = this.callbacks.slice();
          this.callbacks.length = 0, UU.forEach((UU => {
            try {
              UU()
            } catch (pU) {
              console.error("TimeoutLatch callback error:", pU)
            }
          }))
        }
      }
      cancel() {
        this.isCancelled = !0, this.callbacks.length = 0
      }
      reset() {
        this.timeLeftMS = this.timeoutMS, this.isCancelled = !1, this.isTimeExhausted = !1
      }
      get isDone() {
        return this.isCancelled || this.isTimeExhausted
      }
    }
    class qa {
      constructor() {
        this.interval = null, this.latches = new Set
      }
      add(UU) {
        this.latches.add(UU), this.start()
      }
      remove(UU) {
        this.latches.delete(UU), 0 === this.latches.size && this.stop()
      }
      start() {
        null === this.interval && (this.interval = setInterval((() => {
          this.latches.forEach((UU => {
            UU.rA(), UU.isDone && this.remove(UU)
          }))
        }), 1))
      }
      stop() {
        null !== this.interval && (clearInterval(this.interval), this.interval = null)
      }
    }
    var la = null,
      Ra = dU.c.define(),
      Fa = [];

    function Pa(UU) {
      var {
        value: pU,
        selection: aU,
        onChange: EU,
        onStatistics: cU,
        onCreateEditor: sU,
        onUpdate: hU,
        extensions: DU = Fa,
        autoFocus: vU,
        theme: AU = "light",
        height: nU = null,
        minHeight: MU = null,
        maxHeight: KU = null,
        width: VU = null,
        minWidth: bU = null,
        maxWidth: CU = null,
        placeholder: rU = "",
        editable: TU = !0,
        readOnly: fU = !1,
        indentWithTab: WU = !0,
        basicSetup: qU = !0,
        root: lU,
        initialState: RU
      } = UU, [FU, PU] = (0, XU.useState)(), [IU, ZU] = (0, XU.useState)(), [xU, zU] = (0, XU.useState)(), BU = (0, XU.useState)((() => ({
        current: null
      })))[0], uU = (0, XU.useState)((() => ({
        current: null
      })))[0], YU = HU.i.theme({
        "&": {
          height: nU,
          minHeight: MU,
          maxHeight: KU,
          width: VU,
          minWidth: bU,
          maxWidth: CU
        },
        "& .cm-scroller": {
          height: "100% !important"
        }
      }), NU = [HU.i.updateListener.of((UU => {
        if (UU.docChanged && "function" === typeof EU && !UU.transactions.some((UU => UU.annotation(Ra)))) {
          BU.current ? BU.current.reset() : (BU.current = new Wa((() => {
            if (uU.current) {
              var UU = uU.current;
              uU.current = null, UU()
            }
            BU.current = null
          }), 200), ("undefined" === typeof window ? new qa : (la || (la = new qa), la)).add(BU.current));
          var pU = UU.state.doc.toString();
          EU(pU, UU)
        }
        cU && cU(fa(UU))
      })), YU, ...Ta({
        theme: AU,
        editable: TU,
        readOnly: fU,
        placeholder: rU,
        indentWithTab: WU,
        basicSetup: qU
      })];
      return hU && "function" === typeof hU && NU.push(HU.i.updateListener.of(hU)), NU = NU.concat(DU), (0, XU.useLayoutEffect)((() => {
        if (FU && !xU) {
          var UU = {
              doc: pU,
              selection: aU,
              extensions: NU
            },
            EU = RU ? dU.o.fromJSON(RU.json, UU, RU.fields) : dU.o.create(UU);
          if (zU(EU), !IU) {
            var cU = new HU.i({
              state: EU,
              parent: FU,
              root: lU
            });
            ZU(cU), sU && sU(cU, EU)
          }
        }
        return () => {
          IU && (zU(void 0), ZU(void 0))
        }
      }), [FU, xU]), (0, XU.useEffect)((() => {
        UU.container && PU(UU.container)
      }), [UU.container]), (0, XU.useEffect)((() => () => {
        IU && (IU.destroy(), ZU(void 0)), BU.current && (BU.current.cancel(), BU.current = null)
      }), [IU]), (0, XU.useEffect)((() => {
        vU && IU && IU.focus()
      }), [vU, IU]), (0, XU.useEffect)((() => {
        IU && IU.dispatch({
          effects: dU.L.reconfigure.of(NU)
        })
      }), [AU, DU, nU, MU, KU, VU, bU, CU, rU, TU, fU, WU, qU, EU, hU]), (0, XU.useEffect)((() => {
        if (void 0 !== pU) {
          var UU = IU ? IU.state.doc.toString() : "";
          if (IU && pU !== UU) {
            var aU = () => {
              IU && pU !== IU.state.doc.toString() && IU.dispatch({
                changes: {
                  from: 0,
                  to: IU.state.doc.toString().length,
                  insert: pU || ""
                },
                annotations: [Ra.of(!0)]
              })
            };
            BU.current && !BU.current.isDone ? uU.current = aU : aU()
          }
        }
      }), [pU, IU]), {
        state: xU,
        setState: zU,
        view: IU,
        setView: ZU,
        container: FU,
        setContainer: PU
      }
    }
    var Ia = aU(1455),
      Za = ["className", "value", "selection", "extensions", "onChange", "onStatistics", "onCreateEditor", "onUpdate", "autoFocus", "theme", "height", "minHeight", "maxHeight", "width", "minWidth", "maxWidth", "basicSetup", "placeholder", "indentWithTab", "editable", "readOnly", "root", "initialState"],
      xa = (0, XU.forwardRef)(((UU, pU) => {
        var {
          className: aU,
          value: dU = "",
          selection: HU,
          extensions: sU = [],
          onChange: hU,
          onStatistics: DU,
          onCreateEditor: vU,
          onUpdate: AU,
          autoFocus: nU,
          theme: MU = "light",
          height: KU,
          minHeight: VU,
          maxHeight: bU,
          width: CU,
          minWidth: rU,
          maxWidth: TU,
          basicSetup: fU,
          placeholder: WU,
          indentWithTab: qU,
          editable: lU,
          readOnly: RU,
          root: FU,
          initialState: PU
        } = UU, IU = (0, cU.e)(UU, Za), ZU = (0, XU.useRef)(null), {
          state: xU,
          view: zU,
          container: BU,
          setContainer: uU
        } = Pa({
          root: FU,
          value: dU,
          autoFocus: nU,
          theme: MU,
          height: KU,
          minHeight: VU,
          maxHeight: bU,
          width: CU,
          minWidth: rU,
          maxWidth: TU,
          basicSetup: fU,
          placeholder: WU,
          indentWithTab: qU,
          editable: lU,
          readOnly: RU,
          selection: HU,
          onChange: hU,
          onStatistics: DU,
          onCreateEditor: vU,
          onUpdate: AU,
          extensions: sU,
          initialState: PU
        });
        (0, XU.useImperativeHandle)(pU, (() => ({
          editor: ZU.current,
          state: xU,
          view: zU
        })), [ZU, BU, xU, zU]);
        var YU = (0, XU.useCallback)((UU => {
          ZU.current = UU, uU(UU)
        }), [uU]);
        if ("string" !== typeof dU) throw new Error("value must be typeof string but got " + typeof dU);
        var NU = "string" === typeof MU ? "cm-theme-" + MU : "cm-theme";
        return (0, Ia.jsx)("div", (0, EU.e)({
          ref: YU,
          className: NU + (aU ? " " + aU : "")
        }, IU))
      }));
    xa.displayName = "CodeMirror";
    const za = xa
  },
  55731: (UU, pU, aU) => {
    function EU() {
      var UU = arguments[0];
      "string" == typeof UU && (UU = document.createElement(UU));
      var pU = 1,
        aU = arguments[1];
      if (aU && "object" == typeof aU && null == aU.nodeType && !Array.isArray(aU)) {
        for (var EU in aU)
          if (Object.prototype.hasOwnProperty.call(aU, EU)) {
            var XU = aU[EU];
            "string" == typeof XU ? UU.setAttribute(EU, XU) : null != XU && (UU[EU] = XU)
          } pU++
      }
      for (; pU < arguments.length; pU++) cU(UU, arguments[pU]);
      return UU
    }

    function cU(UU, pU) {
      if ("string" == typeof pU) UU.appendChild(document.createTextNode(pU));
      else if (null == pU);
      else if (null != pU.nodeType) UU.appendChild(pU);
      else {
        if (!Array.isArray(pU)) throw new RangeError("Unsupported child node: " + pU);
        for (var aU = 0; aU < pU.length; aU++) cU(UU, pU[aU])
      }
    }
    aU.d(pU, {
      d: () => EU
    })
  },
  55727: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => dU
    });
    const EU = "undefined" == typeof Symbol ? "__\u037c" : Symbol.for("\u037c"),
      cU = "undefined" == typeof Symbol ? "__styleSet" + Math.floor(1e8 * Math.random()) : Symbol("styleSet"),
      XU = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : {};
    class dU {
      constructor(UU, pU) {
        this.rules = [];
        let {
          finish: aU
        } = pU || {};

        function EU(UU) {
          return /^@/.test(UU) ? [UU] : UU.split(/,\s*/)
        }

        function cU(UU, pU, XU, dU) {
          let HU = [],
            sU = /^@(\w+)\b/.exec(UU[0]),
            hU = sU && "keyframes" == sU[1];
          if (sU && null == pU) return XU.push(UU[0] + ";");
          for (let aU in pU) {
            let dU = pU[aU];
            if (/&/.test(aU)) cU(aU.split(/,\s*/).map((pU => UU.map((UU => pU.replace(/&/, UU))))).reduce(((UU, pU) => UU.concat(pU))), dU, XU);
            else if (dU && "object" == typeof dU) {
              if (!sU) throw new RangeError("The value of a property (" + aU + ") should be a primitive value.");
              cU(EU(aU), dU, HU, hU)
            } else null != dU && HU.push(aU.replace(/_.*/, "").replace(/[A-Z]/g, (UU => "-" + UU.toLowerCase())) + ": " + dU + ";")
          }(HU.length || hU) && XU.push((!aU || sU || dU ? UU : UU.map(aU)).join(", ") + " {" + HU.join(" ") + "}")
        }
        for (let XU in UU) cU(EU(XU), UU[XU], this.rules)
      }
      getRules() {
        return this.rules.join("\n")
      }
      static newName() {
        let UU = XU[EU] || 1;
        return XU[EU] = UU + 1, "\u037c" + UU.toString(36)
      }
      static mount(UU, pU, aU) {
        let EU = UU[cU],
          XU = aU && aU.nonce;
        EU ? XU && EU.setNonce(XU) : EU = new sU(UU, XU), EU.mount(Array.isArray(pU) ? pU : [pU], UU)
      }
    }
    let HU = new Map;
    class sU {
      constructor(UU, pU) {
        let aU = UU.ownerDocument || UU,
          EU = aU.defaultView;
        if (!UU.head && UU.adoptedStyleSheets && EU.CSSStyleSheet) {
          let pU = HU.get(aU);
          if (pU) return UU[cU] = pU;
          this.sheet = new EU.CSSStyleSheet, HU.set(aU, this)
        } else this.styleTag = aU.createElement("style"), pU && this.styleTag.setAttribute("nonce", pU);
        this.modules = [], UU[cU] = this
      }
      mount(UU, pU) {
        let aU = this.sheet,
          EU = 0,
          cU = 0;
        for (let XU = 0; XU < UU.length; XU++) {
          let pU = UU[XU],
            dU = this.modules.indexOf(pU);
          if (dU < cU && dU > -1 && (this.modules.splice(dU, 1), cU--, dU = -1), -1 == dU) {
            if (this.modules.splice(cU++, 0, pU), aU)
              for (let UU = 0; UU < pU.rules.length; UU++) aU.insertRule(pU.rules[UU], EU++)
          } else {
            for (; cU < dU;) EU += this.modules[cU++].rules.length;
            EU += pU.rules.length, cU++
          }
        }
        if (aU) pU.adoptedStyleSheets.indexOf(this.sheet) < 0 && (pU.adoptedStyleSheets = [this.sheet, ...pU.adoptedStyleSheets]);
        else {
          let UU = "";
          for (let pU = 0; pU < this.modules.length; pU++) UU += this.modules[pU].getRules() + "\n";
          this.styleTag.textContent = UU;
          let aU = pU.head || pU;
          this.styleTag.parentNode != aU && aU.insertBefore(this.styleTag, aU.firstChild)
        }
      }
      setNonce(UU) {
        this.styleTag && this.styleTag.getAttribute("nonce") != UU && this.styleTag.setAttribute("nonce", UU)
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);