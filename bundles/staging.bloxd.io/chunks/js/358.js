export const id = 358;
export const ids = [358];
export const modules = {
  54587: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => IL,
      g: () => qL,
      k: () => vL,
      n: () => uF,
      r: () => DL,
      t: () => HF,
      v: () => AL
    });
    var EF = yF(54596),
      VF = yF(54602),
      UF = yF(54619);
    class ZF {
      constructor(FF, LF, yF, EF) {
        this.state = FF, this.pos = LF, this.explicit = yF, this.view = EF, this.abortListeners = [], this.abortOnDocChange = !1
      }
      tokenBefore(FF) {
        let LF = (0, UF.qb)(this.state).resolveInner(this.pos, -1);
        for (; LF && FF.indexOf(LF.name) < 0;) LF = LF.parent;
        return LF ? {
          from: LF.from,
          to: this.pos,
          text: this.state.sliceDoc(LF.from, this.pos),
          type: LF.type
        } : null
      }
      matchBefore(FF) {
        let LF = this.state.doc.lineAt(this.pos),
          yF = Math.max(LF.from, this.pos - 250),
          EF = LF.text.slice(yF - LF.from, this.pos - LF.from),
          VF = EF.search(AF(FF, !1));
        return VF < 0 ? null : {
          from: yF + VF,
          to: this.pos,
          text: EF.slice(VF)
        }
      }
      get aborted() {
        return null == this.abortListeners
      }
      addEventListener(FF, LF, yF) {
        "abort" == FF && this.abortListeners && (this.abortListeners.push(LF), yF && yF.onDocChange && (this.abortOnDocChange = !0))
      }
    }

    function pF(FF) {
      let LF = Object.keys(FF).join(""),
        yF = /\w/.test(LF);
      return yF && (LF = LF.replace(/\w/g, "")), `[${yF?"\\w":""}${LF.replace(/[^\w\s]/g,"\\$&")}]`
    }

    function uF(FF) {
      let LF = FF.map((FF => "string" == typeof FF ? {
          label: FF
        } : FF)),
        [yF, EF] = LF.every((FF => /^\w+$/.test(FF.label))) ? [/\w*$/, /\w+$/] : function(FF) {
          let LF = Object.create(null),
            yF = Object.create(null);
          for (let {
              label: VF
            }
            of FF) {
            LF[VF[0]] = !0;
            for (let FF = 1; FF < VF.length; FF++) yF[VF[FF]] = !0
          }
          let EF = pF(LF) + pF(yF) + "*$";
          return [new RegExp("^" + EF), new RegExp(EF)]
        }(LF);
      return FF => {
        let VF = FF.matchBefore(EF);
        return VF || FF.explicit ? {
          from: VF ? VF.from : FF.pos,
          options: LF,
          validFor: yF
        } : null
      }
    }

    function HF(FF, LF) {
      return yF => {
        for (let LF = (0, UF.qb)(yF.state).resolveInner(yF.pos, -1); LF; LF = LF.parent) {
          if (FF.indexOf(LF.name) > -1) return null;
          if (LF.type.isTop) break
        }
        return LF(yF)
      }
    }
    class NF {
      constructor(FF, LF, yF, EF) {
        this.completion = FF, this.source = LF, this.match = yF, this.score = EF
      }
    }

    function rF(FF) {
      return FF.selection.main.from
    }

    function AF(FF, LF) {
      var yF;
      let {
        source: EF
      } = FF, VF = LF && "^" != EF[0], UF = "$" != EF[EF.length - 1];
      return VF || UF ? new RegExp(`${VF?"^":""}(?:${EF})${UF?"$":""}`, null !== (yF = FF.flags) && void 0 !== yF ? yF : FF.ignoreCase ? "i" : "") : FF
    }
    const CF = EF.d.define();

    function JF(FF, LF, yF, VF) {
      let {
        main: UF
      } = FF.selection, ZF = yF - UF.from, pF = VF - UF.from;
      return {
        ...FF.changeByRange((uF => {
          if (uF != UF && yF != VF && FF.sliceDoc(uF.from + ZF, uF.from + pF) != FF.sliceDoc(yF, VF)) return {
            range: uF
          };
          let HF = FF.toText(LF);
          return {
            changes: {
              from: uF.from + ZF,
              to: VF == UF.from ? uF.to : uF.from + pF,
              insert: HF
            },
            range: EF.i.cursor(uF.from + ZF + HF.length)
          }
        })),
        scrollIntoView: !0,
        userEvent: "input.complete"
      }
    }
    const GF = new WeakMap;

    function eF(FF) {
      if (!Array.isArray(FF)) return FF;
      let LF = GF.get(FF);
      return LF || GF.set(FF, LF = uF(FF)), LF
    }
    const bF = EF.A.define(),
      vF = EF.A.define();
    class QF {
      constructor(FF) {
        this.pattern = FF, this.chars = [], this.folded = [], this.any = [], this.precise = [], this.byWord = [], this.score = 0, this.matched = [];
        for (let LF = 0; LF < FF.length;) {
          let yF = (0, EF.N)(FF, LF),
            VF = (0, EF.Q)(yF);
          this.chars.push(yF);
          let UF = FF.slice(LF, LF + VF),
            ZF = UF.toUpperCase();
          this.folded.push((0, EF.N)(ZF == UF ? UF.toLowerCase() : ZF, 0)), LF += VF
        }
        this.astral = FF.length != this.chars.length
      }
      ret(FF, LF) {
        return this.score = FF, this.matched = LF, this
      }
      match(FF) {
        if (0 == this.pattern.length) return this.ret(-100, []);
        if (FF.length < this.pattern.length) return null;
        let {
          chars: LF,
          folded: yF,
          any: VF,
          precise: UF,
          byWord: ZF
        } = this;
        if (1 == LF.length) {
          let VF = (0, EF.N)(FF, 0),
            UF = (0, EF.Q)(VF),
            ZF = UF == FF.length ? 0 : -100;
          if (VF == LF[0]);
          else {
            if (VF != yF[0]) return null;
            ZF += -200
          }
          return this.ret(ZF, [0, UF])
        }
        let pF = FF.indexOf(this.pattern);
        if (0 == pF) return this.ret(FF.length == this.pattern.length ? 0 : -100, [0, this.pattern.length]);
        let uF = LF.length,
          HF = 0;
        if (pF < 0) {
          for (let UF = 0, ZF = Math.min(FF.length, 200); UF < ZF && HF < uF;) {
            let ZF = (0, EF.N)(FF, UF);
            ZF != LF[HF] && ZF != yF[HF] || (VF[HF++] = UF), UF += (0, EF.Q)(ZF)
          }
          if (HF < uF) return null
        }
        let NF = 0,
          rF = 0,
          AF = !1,
          CF = 0,
          JF = -1,
          GF = -1,
          eF = /[a-z]/.test(FF),
          bF = !0;
        for (let vF = 0, QF = Math.min(FF.length, 200), MF = 0; vF < QF && rF < uF;) {
          let VF = (0, EF.N)(FF, vF);
          pF < 0 && (NF < uF && VF == LF[NF] && (UF[NF++] = vF), CF < uF && (VF == LF[CF] || VF == yF[CF] ? (0 == CF && (JF = vF), GF = vF + 1, CF++) : CF = 0));
          let HF, QF = VF < 255 ? VF >= 48 && VF <= 57 || VF >= 97 && VF <= 122 ? 2 : VF >= 65 && VF <= 90 ? 1 : 0 : (HF = (0, EF.ab)(VF)) != HF.toLowerCase() ? 1 : HF != HF.toUpperCase() ? 2 : 0;
          (!vF || 1 == QF && eF || 0 == MF && 0 != QF) && (LF[rF] == VF || yF[rF] == VF && (AF = !0) ? ZF[rF++] = vF : ZF.length && (bF = !1)), MF = QF, vF += (0, EF.Q)(VF)
        }
        return rF == uF && 0 == ZF[0] && bF ? this.result((AF ? -200 : 0) - 100, ZF, FF) : CF == uF && 0 == JF ? this.ret(-200 - FF.length + (GF == FF.length ? 0 : -100), [0, GF]) : pF > -1 ? this.ret(-700 - FF.length, [pF, pF + this.pattern.length]) : CF == uF ? this.ret(-900 - FF.length, [JF, GF]) : rF == uF ? this.result((AF ? -200 : 0) - 100 - 700 + (bF ? 0 : -1100), ZF, FF) : 2 == LF.length ? null : this.result((VF[0] ? -700 : 0) - 200 - 1100, VF, FF)
      }
      result(FF, LF, yF) {
        let VF = [],
          UF = 0;
        for (let ZF of LF) {
          let FF = ZF + (this.astral ? (0, EF.Q)((0, EF.N)(yF, ZF)) : 1);
          UF && VF[UF - 1] == ZF ? VF[UF - 1] = FF : (VF[UF++] = ZF, VF[UF++] = FF)
        }
        return this.ret(FF - yF.length, VF)
      }
    }
    class MF {
      constructor(FF) {
        this.pattern = FF, this.matched = [], this.score = 0, this.folded = FF.toLowerCase()
      }
      match(FF) {
        if (FF.length < this.pattern.length) return null;
        let LF = FF.slice(0, this.pattern.length),
          yF = LF == this.pattern ? 0 : LF.toLowerCase() == this.folded ? -200 : null;
        return null == yF ? null : (this.matched = [0, LF.length], this.score = yF + (FF.length == this.pattern.length ? 0 : -100), this)
      }
    }
    const wF = EF.l.define({
      combine: FF => (0, EF.R)(FF, {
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
        positionInfo: RF,
        filterStrict: !1,
        compareCompletions: (FF, LF) => (FF.sortText || FF.label).localeCompare(LF.sortText || LF.label),
        interactionDelay: 75,
        updateSyncTime: 100
      }, {
        defaultKeymap: (FF, LF) => FF && LF,
        closeOnBlur: (FF, LF) => FF && LF,
        icons: (FF, LF) => FF && LF,
        tooltipClass: (FF, LF) => yF => aF(FF(yF), LF(yF)),
        optionClass: (FF, LF) => yF => aF(FF(yF), LF(yF)),
        addToOptions: (FF, LF) => FF.concat(LF),
        filterStrict: (FF, LF) => FF || LF
      })
    });

    function aF(FF, LF) {
      return FF ? LF ? FF + " " + LF : FF : LF
    }

    function RF(FF, LF, yF, EF, UF, ZF) {
      let pF, uF, HF = FF.textDirection == VF.d.RTL,
        NF = HF,
        rF = !1,
        AF = "top",
        CF = LF.left - UF.left,
        JF = UF.right - LF.right,
        GF = EF.right - EF.left,
        eF = EF.bottom - EF.top;
      if (NF && CF < Math.min(GF, JF) ? NF = !1 : !NF && JF < Math.min(GF, CF) && (NF = !0), GF <= (NF ? CF : JF)) pF = Math.max(UF.top, Math.min(yF.top, UF.bottom - eF)) - LF.top, uF = Math.min(400, NF ? CF : JF);
      else {
        rF = !0, uF = Math.min(400, (HF ? LF.right : UF.right - LF.left) - 30);
        let FF = UF.bottom - LF.bottom;
        FF >= eF || FF > LF.top ? pF = yF.bottom - LF.top : (AF = "bottom", pF = LF.bottom - yF.top)
      }
      return {
        style: `${AF}: ${pF/((LF.bottom-LF.top)/ZF.offsetHeight)}px; max-width: ${uF/((LF.right-LF.left)/ZF.offsetWidth)}px`,
        class: "cm-completionInfo-" + (rF ? HF ? "left-narrow" : "right-narrow" : NF ? "left" : "right")
      }
    }
    const qF = EF.A.define();

    function gF(FF, LF, yF) {
      if (FF <= yF) return {
        from: 0,
        to: FF
      };
      if (LF < 0 && (LF = 0), LF <= FF >> 1) {
        let FF = Math.floor(LF / yF);
        return {
          from: FF * yF,
          to: (FF + 1) * yF
        }
      }
      let EF = Math.floor((FF - LF) / yF);
      return {
        from: FF - (EF + 1) * yF,
        to: FF - EF * yF
      }
    }
    class fF {
      constructor(FF, LF, yF) {
        this.view = FF, this.stateField = LF, this.applyCompletion = yF, this.info = null, this.infoDestroy = null, this.placeInfoReq = {
          read: () => this.measureInfo(),
          write: FF => this.placeInfo(FF),
          key: this
        }, this.space = null, this.currentClass = "";
        let EF = FF.state.field(LF),
          {
            options: VF,
            selected: UF
          } = EF.open,
          ZF = FF.state.facet(wF);
        this.optionContent = function(FF) {
          let LF = FF.addToOptions.slice();
          return FF.icons && LF.push({
            render(FF) {
              let LF = document.createElement("div");
              return LF.classList.add("cm-completionIcon"), FF.type && LF.classList.add(...FF.type.split(/\s+/g).map((FF => "cm-completionIcon-" + FF))), LF.setAttribute("aria-hidden", "true"), LF
            },
            position: 20
          }), LF.push({
            render(FF, LF, yF, EF) {
              let VF = document.createElement("span");
              VF.className = "cm-completionLabel";
              let UF = FF.displayLabel || FF.label,
                ZF = 0;
              for (let pF = 0; pF < EF.length;) {
                let FF = EF[pF++],
                  LF = EF[pF++];
                FF > ZF && VF.appendChild(document.createTextNode(UF.slice(ZF, FF)));
                let yF = VF.appendChild(document.createElement("span"));
                yF.appendChild(document.createTextNode(UF.slice(FF, LF))), yF.className = "cm-completionMatchedText", ZF = LF
              }
              return ZF < UF.length && VF.appendChild(document.createTextNode(UF.slice(ZF))), VF
            },
            position: 50
          }, {
            render(FF) {
              if (!FF.detail) return null;
              let LF = document.createElement("span");
              return LF.className = "cm-completionDetail", LF.textContent = FF.detail, LF
            },
            position: 80
          }), LF.sort(((FF, LF) => FF.position - LF.position)).map((FF => FF.render))
        }(ZF), this.optionClass = ZF.optionClass, this.tooltipClass = ZF.tooltipClass, this.range = gF(VF.length, UF, ZF.maxRenderedOptions), this.dom = document.createElement("div"), this.dom.className = "cm-tooltip-autocomplete", this.updateTooltipClass(FF.state), this.dom.addEventListener("mousedown", (yF => {
          let {
            options: EF
          } = FF.state.field(LF).open;
          for (let LF, VF = yF.target; VF && VF != this.dom; VF = VF.parentNode)
            if ("LI" == VF.nodeName && (LF = /-(\d+)$/.exec(VF.id)) && +LF[1] < EF.length) return this.applyCompletion(FF, EF[+LF[1]]), void yF.preventDefault();
          if (yF.target == this.list) {
            let LF = this.list.classList.contains("cm-completionListIncompleteTop") && yF.clientY < this.list.firstChild.getBoundingClientRect().top ? this.range.from - 1 : this.list.classList.contains("cm-completionListIncompleteBottom") && yF.clientY > this.list.lastChild.getBoundingClientRect().bottom ? this.range.to : null;
            null != LF && (FF.dispatch({
              effects: qF.of(LF)
            }), yF.preventDefault())
          }
        })), this.dom.addEventListener("focusout", (LF => {
          let yF = FF.state.field(this.stateField, !1);
          yF && yF.tooltip && FF.state.facet(wF).closeOnBlur && LF.relatedTarget != FF.contentDOM && FF.dispatch({
            effects: vF.of(null)
          })
        })), this.showOptions(VF, EF.id)
      }
      mount() {
        this.updateSel()
      }
      showOptions(FF, LF) {
        this.list && this.list.remove(), this.list = this.dom.appendChild(this.createListBox(FF, LF, this.range)), this.list.addEventListener("scroll", (() => {
          this.info && this.view.requestMeasure(this.placeInfoReq)
        }))
      }
      update(FF) {
        var LF;
        let yF = FF.state.field(this.stateField),
          EF = FF.startState.field(this.stateField);
        if (this.updateTooltipClass(FF.state), yF != EF) {
          let {
            options: VF,
            selected: UF,
            disabled: ZF
          } = yF.open;
          EF.open && EF.open.options == VF || (this.range = gF(VF.length, UF, FF.state.facet(wF).maxRenderedOptions), this.showOptions(VF, yF.id)), this.updateSel(), ZF != (null === (LF = EF.open) || void 0 === LF ? void 0 : LF.disabled) && this.dom.classList.toggle("cm-tooltip-autocomplete-disabled", !!ZF)
        }
      }
      updateTooltipClass(FF) {
        let LF = this.tooltipClass(FF);
        if (LF != this.currentClass) {
          for (let FF of this.currentClass.split(" ")) FF && this.dom.classList.remove(FF);
          for (let FF of LF.split(" ")) FF && this.dom.classList.add(FF);
          this.currentClass = LF
        }
      }
      positioned(FF) {
        this.space = FF, this.info && this.view.requestMeasure(this.placeInfoReq)
      }
      updateSel() {
        let FF = this.view.state.field(this.stateField),
          LF = FF.open;
        (LF.selected > -1 && LF.selected < this.range.from || LF.selected >= this.range.to) && (this.range = gF(LF.options.length, LF.selected, this.view.state.facet(wF).maxRenderedOptions), this.showOptions(LF.options, FF.id));
        let yF = this.updateSelectedOption(LF.selected);
        if (yF) {
          this.destroyInfo();
          let {
            completion: EF
          } = LF.options[LF.selected], {
            info: UF
          } = EF;
          if (!UF) return;
          let ZF = "string" === typeof UF ? document.createTextNode(UF) : UF(EF);
          if (!ZF) return;
          "then" in ZF ? ZF.then((LF => {
            LF && this.view.state.field(this.stateField, !1) == FF && this.addInfoPane(LF, EF)
          })).catch((FF => (0, VF.V)(this.view.state, FF, "completion info"))) : (this.addInfoPane(ZF, EF), yF.setAttribute("aria-describedby", this.info.id))
        }
      }
      addInfoPane(FF, LF) {
        this.destroyInfo();
        let yF = this.info = document.createElement("div");
        if (yF.className = "cm-tooltip cm-completionInfo", yF.id = "cm-completionInfo-" + Math.floor(65535 * Math.random()).toString(16), null != FF.nodeType) yF.appendChild(FF), this.infoDestroy = null;
        else {
          let {
            dom: LF,
            destroy: EF
          } = FF;
          yF.appendChild(LF), this.infoDestroy = EF || null
        }
        this.dom.appendChild(yF), this.view.requestMeasure(this.placeInfoReq)
      }
      updateSelectedOption(FF) {
        let LF = null;
        for (let yF = this.list.firstChild, EF = this.range.from; yF; yF = yF.nextSibling, EF++) "LI" == yF.nodeName && yF.id ? EF == FF ? yF.hasAttribute("aria-selected") || (yF.setAttribute("aria-selected", "true"), LF = yF) : yF.hasAttribute("aria-selected") && (yF.removeAttribute("aria-selected"), yF.removeAttribute("aria-describedby")) : EF--;
        return LF && function(FF, LF) {
          let yF = FF.getBoundingClientRect(),
            EF = LF.getBoundingClientRect(),
            VF = yF.height / FF.offsetHeight;
          EF.top < yF.top ? FF.scrollTop -= (yF.top - EF.top) / VF : EF.bottom > yF.bottom && (FF.scrollTop += (EF.bottom - yF.bottom) / VF)
        }(this.list, LF), LF
      }
      measureInfo() {
        let FF = this.dom.querySelector("[aria-selected]");
        if (!FF || !this.info) return null;
        let LF = this.dom.getBoundingClientRect(),
          yF = this.info.getBoundingClientRect(),
          EF = FF.getBoundingClientRect(),
          VF = this.space;
        if (!VF) {
          let FF = this.dom.ownerDocument.documentElement;
          VF = {
            left: 0,
            top: 0,
            right: FF.clientWidth,
            bottom: FF.clientHeight
          }
        }
        return EF.top > Math.min(VF.bottom, LF.bottom) - 10 || EF.bottom < Math.max(VF.top, LF.top) + 10 ? null : this.view.state.facet(wF).positionInfo(this.view, LF, EF, yF, VF, this.dom)
      }
      placeInfo(FF) {
        this.info && (FF ? (FF.style && (this.info.style.cssText = FF.style), this.info.className = "cm-tooltip cm-completionInfo " + (FF.class || "")) : this.info.style.cssText = "top: -1e6px")
      }
      createListBox(FF, LF, yF) {
        const EF = document.createElement("ul");
        EF.id = LF, EF.setAttribute("role", "listbox"), EF.setAttribute("aria-expanded", "true"), EF.setAttribute("aria-label", this.view.state.phrase("Completions")), EF.addEventListener("mousedown", (FF => {
          FF.target == EF && FF.preventDefault()
        }));
        let VF = null;
        for (let UF = yF.from; UF < yF.to; UF++) {
          let {
            completion: ZF,
            match: pF
          } = FF[UF], {
            section: uF
          } = ZF;
          if (uF) {
            let FF = "string" == typeof uF ? uF : uF.name;
            if (FF != VF && (UF > yF.from || 0 == yF.from))
              if (VF = FF, "string" != typeof uF && uF.header) EF.appendChild(uF.header(uF));
              else {
                EF.appendChild(document.createElement("completion-section")).textContent = FF
              }
          }
          const HF = EF.appendChild(document.createElement("li"));
          HF.id = LF + "-" + UF, HF.setAttribute("role", "option");
          let NF = this.optionClass(ZF);
          NF && (HF.className = NF);
          for (let FF of this.optionContent) {
            let LF = FF(ZF, this.view.state, this.view, pF);
            LF && HF.appendChild(LF)
          }
        }
        return yF.from && EF.classList.add("cm-completionListIncompleteTop"), yF.to < FF.length && EF.classList.add("cm-completionListIncompleteBottom"), EF
      }
      destroyInfo() {
        this.info && (this.infoDestroy && this.infoDestroy(), this.info.remove(), this.info = null)
      }
      destroy() {
        this.destroyInfo()
      }
    }

    function tF(FF, LF) {
      return yF => new fF(yF, FF, LF)
    }

    function XF(FF) {
      return 100 * (FF.boost || 0) + (FF.apply ? 10 : 0) + (FF.info ? 5 : 0) + (FF.type ? 1 : 0)
    }
    class kF {
      constructor(FF, LF, yF, EF, VF, UF) {
        this.options = FF, this.attrs = LF, this.tooltip = yF, this.timestamp = EF, this.selected = VF, this.disabled = UF
      }
      setSelected(FF, LF) {
        return FF == this.selected || FF >= this.options.length ? this : new kF(this.options, DF(LF, FF), this.tooltip, this.timestamp, FF, this.disabled)
      }
      static build(FF, LF, yF, EF, VF, UF) {
        if (EF && !UF && FF.some((FF => FF.isPending))) return EF.setDisabled();
        let ZF = function(FF, LF) {
          let yF = [],
            EF = null,
            VF = null,
            UF = FF => {
              yF.push(FF);
              let {
                section: LF
              } = FF.completion;
              if (LF) {
                EF || (EF = []);
                let FF = "string" == typeof LF ? LF : LF.name;
                EF.some((LF => LF.name == FF)) || EF.push("string" == typeof LF ? {
                  name: FF
                } : LF)
              }
            },
            ZF = LF.facet(wF);
          for (let rF of FF)
            if (rF.hasResult()) {
              let FF = rF.result.getMatch;
              if (!1 === rF.result.filter)
                for (let LF of rF.result.options) UF(new NF(LF, rF.source, FF ? FF(LF) : [], 1e9 - yF.length));
              else {
                let yF, EF = LF.sliceDoc(rF.from, rF.to),
                  pF = ZF.filterStrict ? new MF(EF) : new QF(EF);
                for (let LF of rF.result.options)
                  if (yF = pF.match(LF.label)) {
                    let EF = LF.displayLabel ? FF ? FF(LF, yF.matched) : [] : yF.matched,
                      ZF = yF.score + (LF.boost || 0);
                    if (UF(new NF(LF, rF.source, EF, ZF)), "object" == typeof LF.section && "dynamic" === LF.section.rank) {
                      let {
                        name: FF
                      } = LF.section;
                      VF || (VF = Object.create(null)), VF[FF] = Math.max(ZF, VF[FF] || -1e9)
                    }
                  }
              }
            } if (EF) {
            let FF = Object.create(null),
              LF = 0,
              UF = (FF, LF) => ("dynamic" === FF.rank && "dynamic" === LF.rank ? VF[LF.name] - VF[FF.name] : 0) || ("number" == typeof FF.rank ? FF.rank : 1e9) - ("number" == typeof LF.rank ? LF.rank : 1e9) || (FF.name < LF.name ? -1 : 1);
            for (let yF of EF.sort(UF)) LF -= 1e5, FF[yF.name] = LF;
            for (let EF of yF) {
              let {
                section: LF
              } = EF.completion;
              LF && (EF.score += FF["string" == typeof LF ? LF : LF.name])
            }
          }
          let pF = [],
            uF = null,
            HF = ZF.compareCompletions;
          for (let NF of yF.sort(((FF, LF) => LF.score - FF.score || HF(FF.completion, LF.completion)))) {
            let FF = NF.completion;
            !uF || uF.label != FF.label || uF.detail != FF.detail || null != uF.type && null != FF.type && uF.type != FF.type || uF.apply != FF.apply || uF.boost != FF.boost ? pF.push(NF) : XF(NF.completion) > XF(uF) && (pF[pF.length - 1] = NF), uF = NF.completion
          }
          return pF
        }(FF, LF);
        if (!ZF.length) return EF && FF.some((FF => FF.isPending)) ? EF.setDisabled() : null;
        let pF = LF.facet(wF).selectOnOpen ? 0 : -1;
        if (EF && EF.selected != pF && -1 != EF.selected) {
          let FF = EF.options[EF.selected].completion;
          for (let LF = 0; LF < ZF.length; LF++)
            if (ZF[LF].completion == FF) {
              pF = LF;
              break
            }
        }
        return new kF(ZF, DF(yF, pF), {
          pos: FF.reduce(((FF, LF) => LF.hasResult() ? Math.min(FF, LF.from) : FF), 1e8),
          create: oF,
          above: VF.aboveCursor
        }, EF ? EF.timestamp : Date.now(), pF, !1)
      }
      map(FF) {
        return new kF(this.options, this.attrs, {
          ...this.tooltip,
          pos: FF.mapPos(this.tooltip.pos)
        }, this.timestamp, this.selected, this.disabled)
      }
      setDisabled() {
        return new kF(this.options, this.attrs, this.tooltip, this.timestamp, this.selected, !0)
      }
    }
    class PF {
      constructor(FF, LF, yF) {
        this.active = FF, this.id = LF, this.open = yF
      }
      static start() {
        return new PF(WF, "cm-ac-" + Math.floor(2e6 * Math.random()).toString(36), null)
      }
      update(FF) {
        let {
          state: LF
        } = FF, yF = LF.facet(wF), EF = (yF.override || LF.languageDataAt("autocomplete", rF(LF)).map(eF)).map((LF => (this.active.find((FF => FF.source == LF)) || new cF(LF, this.active.some((FF => 0 != FF.state)) ? 1 : 0)).update(FF, yF)));
        EF.length == this.active.length && EF.every(((FF, LF) => FF == this.active[LF])) && (EF = this.active);
        let VF = this.open,
          UF = FF.effects.some((FF => FF.is(hF)));
        VF && FF.docChanged && (VF = VF.map(FF.changes)), FF.selection || EF.some((LF => LF.hasResult() && FF.changes.touchesRange(LF.from, LF.to))) || ! function(FF, LF) {
          if (FF == LF) return !0;
          for (let yF = 0, EF = 0;;) {
            for (; yF < FF.length && !FF[yF].hasResult();) yF++;
            for (; EF < LF.length && !LF[EF].hasResult();) EF++;
            let VF = yF == FF.length,
              UF = EF == LF.length;
            if (VF || UF) return VF == UF;
            if (FF[yF++].result != LF[EF++].result) return !1
          }
        }(EF, this.active) || UF ? VF = kF.build(EF, LF, this.id, VF, yF, UF) : VF && VF.disabled && !EF.some((FF => FF.isPending)) && (VF = null), !VF && EF.every((FF => !FF.isPending)) && EF.some((FF => FF.hasResult())) && (EF = EF.map((FF => FF.hasResult() ? new cF(FF.source, 0) : FF)));
        for (let ZF of FF.effects) ZF.is(qF) && (VF = VF && VF.setSelected(ZF.value, this.id));
        return EF == this.active && VF == this.open ? this : new PF(EF, this.id, VF)
      }
      get tooltip() {
        return this.open ? this.open.tooltip : null
      }
      get attrs() {
        return this.open ? this.open.attrs : this.active.length ? nF : IF
      }
    }
    const nF = {
        "aria-autocomplete": "list"
      },
      IF = {};

    function DF(FF, LF) {
      let yF = {
        "aria-autocomplete": "list",
        "aria-haspopup": "listbox",
        "aria-controls": FF
      };
      return LF > -1 && (yF["aria-activedescendant"] = FF + "-" + LF), yF
    }
    const WF = [];

    function KF(FF, LF) {
      if (FF.isUserEvent("input.complete")) {
        let yF = FF.annotation(CF);
        if (yF && LF.activateOnCompletion(yF)) return 12
      }
      let yF = FF.isUserEvent("input.type");
      return yF && LF.activateOnTyping ? 5 : yF ? 1 : FF.isUserEvent("delete.backward") ? 2 : FF.selection ? 8 : FF.docChanged ? 16 : 0
    }
    class cF {
      constructor(FF, LF) {
        let yF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.source = FF, this.state = LF, this.explicit = yF
      }
      hasResult() {
        return !1
      }
      get isPending() {
        return 1 == this.state
      }
      update(FF, LF) {
        let yF = KF(FF, LF),
          EF = this;
        (8 & yF || 16 & yF && this.touches(FF)) && (EF = new cF(EF.source, 0)), 4 & yF && 0 == EF.state && (EF = new cF(this.source, 1)), EF = EF.updateFor(FF, yF);
        for (let VF of FF.effects)
          if (VF.is(bF)) EF = new cF(EF.source, 1, VF.value);
          else if (VF.is(vF)) EF = new cF(EF.source, 0);
        else if (VF.is(hF))
          for (let FF of VF.value) FF.source == EF.source && (EF = FF);
        return EF
      }
      updateFor(FF, LF) {
        return this.map(FF.changes)
      }
      map(FF) {
        return this
      }
      touches(FF) {
        return FF.changes.touchesRange(rF(FF.state))
      }
    }
    class mF extends cF {
      constructor(FF, LF, yF, EF, VF, UF) {
        super(FF, 3, LF), this.limit = yF, this.result = EF, this.from = VF, this.to = UF
      }
      hasResult() {
        return !0
      }
      updateFor(FF, LF) {
        var yF;
        if (!(3 & LF)) return this.map(FF.changes);
        let EF = this.result;
        EF.map && !FF.changes.empty && (EF = EF.map(EF, FF.changes));
        let VF = FF.changes.mapPos(this.from),
          UF = FF.changes.mapPos(this.to, 1),
          pF = rF(FF.state);
        if (pF > UF || !EF || 2 & LF && (rF(FF.startState) == this.from || pF < this.limit)) return new cF(this.source, 4 & LF ? 1 : 0);
        let uF = FF.changes.mapPos(this.limit);
        return function(FF, LF, yF, EF) {
          if (!FF) return !1;
          let VF = LF.sliceDoc(yF, EF);
          return "function" == typeof FF ? FF(VF, yF, EF, LF) : AF(FF, !0).test(VF)
        }(EF.validFor, FF.state, VF, UF) ? new mF(this.source, this.explicit, uF, EF, VF, UF) : EF.update && (EF = EF.update(EF, VF, UF, new ZF(FF.state, pF, !1))) ? new mF(this.source, this.explicit, uF, EF, EF.from, null !== (yF = EF.to) && void 0 !== yF ? yF : rF(FF.state)) : new cF(this.source, 1, this.explicit)
      }
      map(FF) {
        if (FF.empty) return this;
        return (this.result.map ? this.result.map(this.result, FF) : this.result) ? new mF(this.source, this.explicit, FF.mapPos(this.limit), this.result, FF.mapPos(this.from), FF.mapPos(this.to, 1)) : new cF(this.source, 0)
      }
      touches(FF) {
        return FF.changes.touchesRange(this.from, this.to)
      }
    }
    const hF = EF.A.define({
        map: (FF, LF) => FF.map((FF => FF.map(LF)))
      }),
      zF = EF.D.define({
        create: () => PF.start(),
        update: (FF, LF) => FF.update(LF),
        provide: FF => [VF.jb.from(FF, (FF => FF.tooltip)), VF.f.contentAttributes.from(FF, (FF => FF.attrs))]
      });

    function BF(FF, LF) {
      const yF = LF.completion.apply || LF.completion.label;
      let EF = FF.state.field(zF).active.find((FF => FF.source == LF.source));
      return EF instanceof mF && ("string" == typeof yF ? FF.dispatch({
        ...JF(FF.state, yF, EF.from, EF.to),
        annotations: CF.of(LF.completion)
      }) : yF(FF, LF.completion, EF.from, EF.to), !0)
    }
    const oF = tF(zF, BF);

    function sF(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "option";
      return yF => {
        let EF = yF.state.field(zF, !1);
        if (!EF || !EF.open || EF.open.disabled || Date.now() - EF.open.timestamp < yF.state.facet(wF).interactionDelay) return !1;
        let UF, ZF = 1;
        "page" == LF && (UF = (0, VF.D)(yF, EF.open.tooltip)) && (ZF = Math.max(2, Math.floor(UF.dom.offsetHeight / UF.dom.querySelector("li").offsetHeight) - 1));
        let {
          length: pF
        } = EF.open.options, uF = EF.open.selected > -1 ? EF.open.selected + ZF * (FF ? 1 : -1) : FF ? 0 : pF - 1;
        return uF < 0 ? uF = "page" == LF ? 0 : pF - 1 : uF >= pF && (uF = "page" == LF ? pF - 1 : 0), yF.dispatch({
          effects: qF.of(uF)
        }), !0
      }
    }
    const SF = FF => !!FF.state.field(zF, !1) && (FF.dispatch({
      effects: bF.of(!0)
    }), !0);
    class lF {
      constructor(FF, LF) {
        this.active = FF, this.context = LF, this.time = Date.now(), this.updates = [], this.done = void 0
      }
    }
    const OF = VF.m.fromClass(class {
        constructor(FF) {
          this.view = FF, this.debounceUpdate = -1, this.running = [], this.debounceAccept = -1, this.pendingStart = !1, this.composing = 0;
          for (let LF of FF.state.field(zF).active) LF.isPending && this.startQuery(LF)
        }
        update(FF) {
          let LF = FF.state.field(zF),
            yF = FF.state.facet(wF);
          if (!FF.selectionSet && !FF.docChanged && FF.startState.field(zF) == LF) return;
          let EF = FF.transactions.some((FF => {
            let LF = KF(FF, yF);
            return 8 & LF || (FF.selection || FF.docChanged) && !(3 & LF)
          }));
          for (let pF = 0; pF < this.running.length; pF++) {
            let LF = this.running[pF];
            if (EF || LF.context.abortOnDocChange && FF.docChanged || LF.updates.length + FF.transactions.length > 50 && Date.now() - LF.time > 1e3) {
              for (let FF of LF.context.abortListeners) try {
                FF()
              } catch (ZF) {
                (0, VF.V)(this.view.state, ZF)
              }
              LF.context.abortListeners = null, this.running.splice(pF--, 1)
            } else LF.updates.push(...FF.transactions)
          }
          this.debounceUpdate > -1 && clearTimeout(this.debounceUpdate), FF.transactions.some((FF => FF.effects.some((FF => FF.is(bF))))) && (this.pendingStart = !0);
          let UF = this.pendingStart ? 50 : yF.activateOnTypingDelay;
          if (this.debounceUpdate = LF.active.some((FF => FF.isPending && !this.running.some((LF => LF.active.source == FF.source)))) ? setTimeout((() => this.startUpdate()), UF) : -1, 0 != this.composing)
            for (let VF of FF.transactions) VF.isUserEvent("input.type") ? this.composing = 2 : 2 == this.composing && VF.selection && (this.composing = 3)
        }
        startUpdate() {
          this.debounceUpdate = -1, this.pendingStart = !1;
          let {
            state: FF
          } = this.view, LF = FF.field(zF);
          for (let yF of LF.active) yF.isPending && !this.running.some((FF => FF.active.source == yF.source)) && this.startQuery(yF);
          this.running.length && LF.open && LF.open.disabled && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(wF).updateSyncTime))
        }
        startQuery(FF) {
          let {
            state: LF
          } = this.view, yF = rF(LF), EF = new ZF(LF, yF, FF.explicit, this.view), UF = new lF(FF, EF);
          this.running.push(UF), Promise.resolve(FF.source(EF)).then((FF => {
            UF.context.aborted || (UF.done = FF || null, this.scheduleAccept())
          }), (FF => {
            this.view.dispatch({
              effects: vF.of(null)
            }), (0, VF.V)(this.view.state, FF)
          }))
        }
        scheduleAccept() {
          this.running.every((FF => void 0 !== FF.done)) ? this.accept() : this.debounceAccept < 0 && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(wF).updateSyncTime))
        }
        accept() {
          var FF;
          this.debounceAccept > -1 && clearTimeout(this.debounceAccept), this.debounceAccept = -1;
          let LF = [],
            yF = this.view.state.facet(wF),
            EF = this.view.state.field(zF);
          for (let VF = 0; VF < this.running.length; VF++) {
            let UF = this.running[VF];
            if (void 0 === UF.done) continue;
            if (this.running.splice(VF--, 1), UF.done) {
              let EF = rF(UF.updates.length ? UF.updates[0].startState : this.view.state),
                VF = Math.min(EF, UF.done.from + (UF.active.explicit ? 0 : 1)),
                ZF = new mF(UF.active.source, UF.active.explicit, VF, UF.done, UF.done.from, null !== (FF = UF.done.to) && void 0 !== FF ? FF : EF);
              for (let FF of UF.updates) ZF = ZF.update(FF, yF);
              if (ZF.hasResult()) {
                LF.push(ZF);
                continue
              }
            }
            let ZF = EF.active.find((FF => FF.source == UF.active.source));
            if (ZF && ZF.isPending)
              if (null == UF.done) {
                let FF = new cF(UF.active.source, 0);
                for (let LF of UF.updates) FF = FF.update(LF, yF);
                FF.isPending || LF.push(FF)
              } else this.startQuery(ZF)
          }(LF.length || EF.open && EF.open.disabled) && this.view.dispatch({
            effects: hF.of(LF)
          })
        }
      }, {
        eventHandlers: {
          blur(FF) {
            let LF = this.view.state.field(zF, !1);
            if (LF && LF.tooltip && this.view.state.facet(wF).closeOnBlur) {
              let yF = LF.open && (0, VF.D)(this.view, LF.open.tooltip);
              yF && yF.dom.contains(FF.relatedTarget) || setTimeout((() => this.view.dispatch({
                effects: vF.of(null)
              })), 10)
            }
          },
          compositionstart() {
            this.composing = 1
          },
          compositionend() {
            3 == this.composing && setTimeout((() => this.view.dispatch({
              effects: bF.of(!1)
            })), 20), this.composing = 0
          }
        }
      }),
      jF = "object" == typeof navigator && /Win/.test(navigator.platform),
      YF = EF.q.highest(VF.f.domEventHandlers({
        keydown(FF, LF) {
          let yF = LF.state.field(zF, !1);
          if (!yF || !yF.open || yF.open.disabled || yF.open.selected < 0 || FF.key.length > 1 || FF.ctrlKey && (!jF || !FF.altKey) || FF.metaKey) return !1;
          let EF = yF.open.options[yF.open.selected],
            VF = yF.active.find((FF => FF.source == EF.source)),
            UF = EF.completion.commitCharacters || VF.result.commitCharacters;
          return UF && UF.indexOf(FF.key) > -1 && BF(LF, EF), !1
        }
      })),
      xF = VF.f.baseTheme({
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
    class TF {
      constructor(FF, LF, yF, EF) {
        this.field = FF, this.line = LF, this.from = yF, this.to = EF
      }
    }
    class iF {
      constructor(FF, LF, yF) {
        this.field = FF, this.from = LF, this.to = yF
      }
      map(FF) {
        let LF = FF.mapPos(this.from, -1, EF.m.TrackDel),
          yF = FF.mapPos(this.to, 1, EF.m.TrackDel);
        return null == LF || null == yF ? null : new iF(this.field, LF, yF)
      }
    }
    class dF {
      constructor(FF, LF) {
        this.lines = FF, this.fieldPositions = LF
      }
      instantiate(FF, LF) {
        let yF = [],
          EF = [LF],
          VF = FF.doc.lineAt(LF),
          ZF = /^\s*/.exec(VF.text)[0];
        for (let uF of this.lines) {
          if (yF.length) {
            let yF = ZF,
              VF = /^\t*/.exec(uF)[0].length;
            for (let LF = 0; LF < VF; LF++) yF += FF.facet(UF._);
            EF.push(LF + yF.length - VF), uF = yF + uF.slice(VF)
          }
          yF.push(uF), LF += uF.length + 1
        }
        let pF = this.fieldPositions.map((FF => new iF(FF.field, EF[FF.line] + FF.from, EF[FF.line] + FF.to)));
        return {
          text: yF,
          AA: pF
        }
      }
      static parse(FF) {
        let LF, yF = [],
          EF = [],
          VF = [];
        for (let UF of FF.split(/\r\n?|\n/)) {
          for (; LF = /[#$]\{(?:(\d+)(?::([^{}]*))?|((?:\\[{}]|[^{}])*))\}/.exec(UF);) {
            let FF = LF[1] ? +LF[1] : null,
              ZF = LF[2] || LF[3] || "",
              pF = -1,
              uF = ZF.replace(/\\[{}]/g, (FF => FF[1]));
            for (let LF = 0; LF < yF.length; LF++)(null != FF ? yF[LF].seq == FF : uF && yF[LF].name == uF) && (pF = LF);
            if (pF < 0) {
              let LF = 0;
              for (; LF < yF.length && (null == FF || null != yF[LF].seq && yF[LF].seq < FF);) LF++;
              yF.splice(LF, 0, {
                seq: FF,
                name: uF
              }), pF = LF;
              for (let FF of VF) FF.field >= pF && FF.field++
            }
            for (let yF of VF)
              if (yF.line == EF.length && yF.from > LF.index) {
                let FF = LF[2] ? 3 + (LF[1] || "").length : 2;
                yF.from -= FF, yF.to -= FF
              } VF.push(new TF(pF, EF.length, LF.index, LF.index + uF.length)), UF = UF.slice(0, LF.index) + ZF + UF.slice(LF.index + LF[0].length)
          }
          UF = UF.replace(/\\([{}])/g, ((FF, LF, yF) => {
            for (let UF of VF) UF.line == EF.length && UF.from > yF && (UF.from--, UF.to--);
            return LF
          })), EF.push(UF)
        }
        return new dF(EF, VF)
      }
    }
    let FL = VF.b.widget({
        widget: new class extends VF.q {
          toDOM() {
            let FF = document.createElement("span");
            return FF.className = "cm-snippetFieldPosition", FF
          }
          ignoreEvent() {
            return !1
          }
        }
      }),
      LL = VF.b.mark({
        class: "cm-snippetField"
      });
    class yL {
      constructor(FF, LF) {
        this.AA = FF, this.active = LF, this.deco = VF.b.set(FF.map((FF => (FF.from == FF.to ? FL : LL).range(FF.from, FF.to))), !0)
      }
      map(FF) {
        let LF = [];
        for (let yF of this.AA) {
          let EF = yF.map(FF);
          if (!EF) return null;
          LF.push(EF)
        }
        return new yL(LF, this.active)
      }
      selectionInsideField(FF) {
        return FF.AA.every((FF => this.AA.some((LF => LF.field == this.active && LF.from <= FF.from && LF.to >= FF.to))))
      }
    }
    const EL = EF.A.define({
        map: (FF, LF) => FF && FF.map(LF)
      }),
      VL = EF.A.define(),
      UL = EF.D.define({
        create: () => null,
        update(FF, LF) {
          for (let yF of LF.effects) {
            if (yF.is(EL)) return yF.value;
            if (yF.is(VL) && FF) return new yL(FF.AA, yF.value)
          }
          return FF && LF.docChanged && (FF = FF.map(LF.changes)), FF && LF.selection && !FF.selectionInsideField(LF.selection) && (FF = null), FF
        },
        provide: FF => VF.f.ny.from(FF, (FF => FF ? FF.deco : VF.b.none))
      });

    function ZL(FF, LF) {
      return EF.i.create(FF.filter((FF => FF.field == LF)).map((FF => EF.i.range(FF.from, FF.to))))
    }

    function pL(FF) {
      let LF = dF.parse(FF);
      return (FF, yF, VF, UF) => {
        let {
          text: ZF,
          AA: pF
        } = LF.instantiate(FF.state, VF), {
          main: uF
        } = FF.state.selection, HF = {
          changes: {
            from: VF,
            to: UF == uF.from ? uF.to : UF,
            insert: EF.H.of(ZF)
          },
          scrollIntoView: !0,
          annotations: yF ? [CF.of(yF), EF.J.userEvent.of("input.complete")] : void 0
        };
        if (pF.length && (HF.selection = ZL(pF, 0)), pF.some((FF => FF.field > 0))) {
          let LF = new yL(pF, 0),
            yF = HF.effects = [EL.of(LF)];
          void 0 === FF.state.field(UL, !1) && yF.push(EF.A.appendConfig.of([UL, rL, CL, xF]))
        }
        FF.dispatch(FF.state.update(HF))
      }
    }

    function uL(FF) {
      return LF => {
        let {
          state: yF,
          dispatch: EF
        } = LF, VF = yF.field(UL, !1);
        if (!VF || FF < 0 && 0 == VF.active) return !1;
        let UF = VF.active + FF,
          ZF = FF > 0 && !VF.AA.some((LF => LF.field == UF + FF));
        return EF(yF.update({
          selection: ZL(VF.AA, UF),
          effects: EL.of(ZF ? null : new yL(VF.AA, UF)),
          scrollIntoView: !0
        })), !0
      }
    }
    const HL = [{
        key: "Tab",
        run: uL(1),
        shift: uL(-1)
      }, {
        key: "Escape",
        run: FF => {
          let {
            state: LF,
            dispatch: yF
          } = FF;
          return !!LF.field(UL, !1) && (yF(LF.update({
            effects: EL.of(null)
          })), !0)
        }
      }],
      NL = EF.l.define({
        combine: FF => FF.length ? FF[0] : HL
      }),
      rL = EF.q.highest(VF.T.compute([NL], (FF => FF.facet(NL))));

    function AL(FF, LF) {
      return {
        ...LF,
        apply: pL(FF)
      }
    }
    const CL = VF.f.domEventHandlers({
      mousedown(FF, LF) {
        let yF, EF = LF.state.field(UL, !1);
        if (!EF || null == (yF = LF.posAtCoords({
            x: FF.clientX,
            y: FF.clientY
          }))) return !1;
        let VF = EF.AA.find((FF => FF.from <= yF && FF.to >= yF));
        return !(!VF || VF.field == EF.active) && (LF.dispatch({
          selection: ZL(EF.AA, VF.field),
          effects: EL.of(EF.AA.some((FF => FF.field > VF.field)) ? new yL(EF.AA, VF.field) : null),
          scrollIntoView: !0
        }), !0)
      }
    });
    const JL = {
        brackets: ["(", "[", "{", "'", '"'],
        before: ")]}:;>",
        stringPrefixes: []
      },
      GL = EF.A.define({
        map(FF, LF) {
          let yF = LF.mapPos(FF, -1, EF.m.TrackAfter);
          return null == yF ? void 0 : yF
        }
      }),
      eL = new class extends EF.y {};
    eL.startSide = 1, eL.endSide = -1;
    const bL = EF.D.define({
      create: () => EF.u.empty,
      update(FF, LF) {
        if (FF = FF.map(LF.changes), LF.selection) {
          let yF = LF.state.doc.lineAt(LF.selection.main.head);
          FF = FF.update({
            filter: FF => FF >= yF.from && FF <= yF.to
          })
        }
        for (let yF of LF.effects) yF.is(GL) && (FF = FF.update({
          add: [eL.range(yF.value, yF.value + 1)]
        }));
        return FF
      }
    });

    function vL() {
      return [RL, bL]
    }
    const QL = "()[]{}<>\xab\xbb\xbb\xab\uff3b\uff3d\uff5b\uff5d";

    function ML(FF) {
      for (let LF = 0; LF < 16; LF += 2)
        if (QL.charCodeAt(LF) == FF) return QL.charAt(LF + 1);
      return (0, EF.ab)(FF < 128 ? FF : FF + 1)
    }

    function wL(FF, LF) {
      return FF.languageDataAt("closeBrackets", LF)[0] || JL
    }
    const aL = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      RL = VF.f.inputHandler.of(((FF, LF, yF, VF) => {
        if ((aL ? FF.composing : FF.compositionStarted) || FF.state.readOnly) return !1;
        let UF = FF.state.selection.main;
        if (VF.length > 2 || 2 == VF.length && 1 == (0, EF.Q)((0, EF.N)(VF, 0)) || LF != UF.from || yF != UF.to) return !1;
        let ZF = function(FF, LF) {
          let yF = wL(FF, FF.selection.main.head),
            VF = yF.brackets || JL.brackets;
          for (let UF of VF) {
            let ZF = ML((0, EF.N)(UF, 0));
            if (LF == UF) return ZF == UF ? kL(FF, UF, VF.indexOf(UF + UF + UF) > -1, yF) : tL(FF, UF, ZF, yF.before || JL.before);
            if (LF == ZF && gL(FF, FF.selection.main.from)) return XL(FF, UF, ZF)
          }
          return null
        }(FF.state, VF);
        return !!ZF && (FF.dispatch(ZF), !0)
      })),
      qL = [{
        key: "Backspace",
        run: FF => {
          let {
            state: LF,
            dispatch: yF
          } = FF;
          if (LF.readOnly) return !1;
          let VF = wL(LF, LF.selection.main.head).brackets || JL.brackets,
            UF = null,
            ZF = LF.changeByRange((FF => {
              if (FF.empty) {
                let yF = function(FF, LF) {
                  let yF = FF.sliceString(LF - 2, LF);
                  return (0, EF.Q)((0, EF.N)(yF, 0)) == yF.length ? yF : yF.slice(1)
                }(LF.doc, FF.head);
                for (let UF of VF)
                  if (UF == yF && fL(LF.doc, FF.head) == ML((0, EF.N)(UF, 0))) return {
                    changes: {
                      from: FF.head - UF.length,
                      to: FF.head + UF.length
                    },
                    range: EF.i.cursor(FF.head - UF.length)
                  }
              }
              return {
                range: UF = FF
              }
            }));
          return UF || yF(LF.update(ZF, {
            scrollIntoView: !0,
            userEvent: "delete.backward"
          })), !UF
        }
      }];

    function gL(FF, LF) {
      let yF = !1;
      return FF.field(bL).between(0, FF.doc.length, (FF => {
        FF == LF && (yF = !0)
      })), yF
    }

    function fL(FF, LF) {
      let yF = FF.sliceString(LF, LF + 2);
      return yF.slice(0, (0, EF.Q)((0, EF.N)(yF, 0)))
    }

    function tL(FF, LF, yF, VF) {
      let UF = null,
        ZF = FF.changeByRange((ZF => {
          if (!ZF.empty) return {
            changes: [{
              insert: LF,
              from: ZF.from
            }, {
              insert: yF,
              from: ZF.to
            }],
            effects: GL.of(ZF.to + LF.length),
            range: EF.i.range(ZF.anchor + LF.length, ZF.head + LF.length)
          };
          let pF = fL(FF.doc, ZF.head);
          return !pF || /\s/.test(pF) || VF.indexOf(pF) > -1 ? {
            changes: {
              insert: LF + yF,
              from: ZF.head
            },
            effects: GL.of(ZF.head + LF.length),
            range: EF.i.cursor(ZF.head + LF.length)
          } : {
            range: UF = ZF
          }
        }));
      return UF ? null : FF.update(ZF, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function XL(FF, LF, yF) {
      let VF = null,
        UF = FF.changeByRange((LF => LF.empty && fL(FF.doc, LF.head) == yF ? {
          changes: {
            from: LF.head,
            to: LF.head + yF.length,
            insert: yF
          },
          range: EF.i.cursor(LF.head + yF.length)
        } : VF = {
          range: LF
        }));
      return VF ? null : FF.update(UF, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function kL(FF, LF, yF, VF) {
      let ZF = VF.stringPrefixes || JL.stringPrefixes,
        pF = null,
        uF = FF.changeByRange((VF => {
          if (!VF.empty) return {
            changes: [{
              insert: LF,
              from: VF.from
            }, {
              insert: LF,
              from: VF.to
            }],
            effects: GL.of(VF.to + LF.length),
            range: EF.i.range(VF.anchor + LF.length, VF.head + LF.length)
          };
          let uF, HF = VF.head,
            NF = fL(FF.doc, HF);
          if (NF == LF) {
            if (PL(FF, HF)) return {
              changes: {
                insert: LF + LF,
                from: HF
              },
              effects: GL.of(HF + LF.length),
              range: EF.i.cursor(HF + LF.length)
            };
            if (gL(FF, HF)) {
              let VF = yF && FF.sliceDoc(HF, HF + 3 * LF.length) == LF + LF + LF ? LF + LF + LF : LF;
              return {
                changes: {
                  from: HF,
                  to: HF + VF.length,
                  insert: VF
                },
                range: EF.i.cursor(HF + VF.length)
              }
            }
          } else {
            if (yF && FF.sliceDoc(HF - 2 * LF.length, HF) == LF + LF && (uF = nL(FF, HF - 2 * LF.length, ZF)) > -1 && PL(FF, uF)) return {
              changes: {
                insert: LF + LF + LF + LF,
                from: HF
              },
              effects: GL.of(HF + LF.length),
              range: EF.i.cursor(HF + LF.length)
            };
            if (FF.charCategorizer(HF)(NF) != EF.g.Word && nL(FF, HF, ZF) > -1 && ! function(FF, LF, yF, EF) {
                let VF = (0, UF.qb)(FF).resolveInner(LF, -1),
                  ZF = EF.reduce(((FF, LF) => Math.max(FF, LF.length)), 0);
                for (let UF = 0; UF < 5; UF++) {
                  let UF = FF.sliceDoc(VF.from, Math.min(VF.to, VF.from + yF.length + ZF)),
                    pF = UF.indexOf(yF);
                  if (!pF || pF > -1 && EF.indexOf(UF.slice(0, pF)) > -1) {
                    let LF = VF.firstChild;
                    for (; LF && LF.from == VF.from && LF.to - LF.from > yF.length + pF;) {
                      if (FF.sliceDoc(LF.to - yF.length, LF.to) == yF) return !1;
                      LF = LF.firstChild
                    }
                    return !0
                  }
                  let uF = VF.to == LF && VF.parent;
                  if (!uF) break;
                  VF = uF
                }
                return !1
              }(FF, HF, LF, ZF)) return {
              changes: {
                insert: LF + LF,
                from: HF
              },
              effects: GL.of(HF + LF.length),
              range: EF.i.cursor(HF + LF.length)
            }
          }
          return {
            range: pF = VF
          }
        }));
      return pF ? null : FF.update(uF, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function PL(FF, LF) {
      let yF = (0, UF.qb)(FF).resolveInner(LF + 1);
      return yF.parent && yF.from == LF
    }

    function nL(FF, LF, yF) {
      let VF = FF.charCategorizer(LF);
      if (VF(FF.sliceDoc(LF - 1, LF)) != EF.g.Word) return LF;
      for (let UF of yF) {
        let yF = LF - UF.length;
        if (FF.sliceDoc(yF, LF) == UF && VF(FF.sliceDoc(yF - 1, yF)) != EF.g.Word) return yF
      }
      return -1
    }

    function IL() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [YF, zF, wF.of(FF), OF, WL, xF]
    }
    const DL = [{
        key: "Ctrl-Space",
        run: SF
      }, {
        mac: "Alt-`",
        run: SF
      }, {
        mac: "Alt-i",
        run: SF
      }, {
        key: "Escape",
        run: FF => {
          let LF = FF.state.field(zF, !1);
          return !(!LF || !LF.active.some((FF => 0 != FF.state))) && (FF.dispatch({
            effects: vF.of(null)
          }), !0)
        }
      }, {
        key: "ArrowDown",
        run: sF(!0)
      }, {
        key: "ArrowUp",
        run: sF(!1)
      }, {
        key: "PageDown",
        run: sF(!0, "page")
      }, {
        key: "PageUp",
        run: sF(!1, "page")
      }, {
        key: "Enter",
        run: FF => {
          let LF = FF.state.field(zF, !1);
          return !(FF.state.readOnly || !LF || !LF.open || LF.open.selected < 0 || LF.open.disabled || Date.now() - LF.open.timestamp < FF.state.facet(wF).interactionDelay) && BF(FF, LF.open.options[LF.open.selected])
        }
      }],
      WL = EF.q.highest(VF.T.computeN([wF], (FF => FF.facet(wF).defaultKeymap ? [DL] : [])))
  },
  54753: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => HF,
      c: () => AF,
      e: () => NF,
      g: () => rF
    });
    var EF = yF(54596);
    class VF {
      constructor(FF, LF, yF, EF) {
        this.origin = FF, this.changes = LF, this.effects = yF, this.clientID = EF
      }
    }
    class UF {
      constructor(FF, LF) {
        this.version = FF, this.unconfirmed = LF
      }
    }
    const ZF = EF.l.define({
        combine(FF) {
          let LF = (0, EF.R)(FF, {
            startVersion: 0,
            clientID: null,
            sharedEffects: () => []
          }, {
            generatedID: FF => FF
          });
          return null == LF.clientID && (LF.clientID = FF.length && FF[0].generatedID || ""), LF
        }
      }),
      pF = EF.d.define(),
      uF = EF.D.define({
        create: FF => new UF(FF.facet(ZF).startVersion, []),
        update(FF, LF) {
          let yF = LF.annotation(pF);
          if (yF) return yF;
          let {
            sharedEffects: EF,
            clientID: uF
          } = LF.startState.facet(ZF), HF = EF(LF);
          return HF.length || !LF.changes.empty ? new UF(FF.version, FF.unconfirmed.concat(new VF(LF, LF.changes, HF, uF))) : FF
        }
      });

    function HF() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [uF, ZF.of(Object.assign({
        generatedID: Math.floor(1e9 * Math.random()).toString(36)
      }, FF))]
    }

    function NF(FF, LF) {
      let {
        version: yF,
        unconfirmed: HF
      } = FF.field(uF), {
        clientID: NF
      } = FF.facet(ZF);
      yF += LF.length;
      let rF = [],
        AF = null,
        CF = 0;
      for (let VF of LF) {
        let FF = CF < HF.length ? HF[CF] : null;
        FF && FF.clientID == VF.clientID ? (AF && (AF = AF.map(FF.changes, !0)), rF = EF.A.mapEffects(rF, VF.changes), CF++) : (rF = EF.A.mapEffects(rF, VF.changes), VF.effects && (rF = rF.concat(VF.effects)), AF = AF ? AF.compose(VF.changes) : VF.changes)
      }
      if (CF && (HF = HF.slice(CF)), HF.length && (AF && (HF = HF.map((FF => {
          let LF = FF.changes.map(AF);
          return AF = AF.map(FF.changes, !0), new VF(FF.origin, LF, EF.A.mapEffects(FF.effects, AF), NF)
        }))), rF.length)) {
        let FF = HF.reduce(((FF, LF) => FF.compose(LF.changes)), EF.ChangeSet.empty(HF[0].changes.length));
        rF = EF.A.mapEffects(rF, FF)
      }
      return AF ? FF.update({
        changes: AF,
        effects: rF,
        annotations: [EF.J.addToHistory.of(!1), EF.J.remote.of(!0), pF.of(new UF(yF, HF))],
        filter: !1
      }) : FF.update({
        annotations: [pF.of(new UF(yF, HF))]
      })
    }

    function rF(FF) {
      return FF.field(uF).unconfirmed
    }

    function AF(FF) {
      return FF.field(uF).version
    }
  },
  54640: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => GL
    });
    var EF = yF(54627);
    class VF {
      constructor(FF, LF, yF, EF, VF, UF, ZF, pF, uF) {
        let HF = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          NF = arguments.length > 10 ? arguments[10] : void 0;
        this.p = FF, this.stack = LF, this.state = yF, this.reducePos = EF, this.pos = VF, this.score = UF, this.buffer = ZF, this.bufferBase = pF, this.curContext = uF, this.lookAhead = HF, this.parent = NF
      }
      toString() {
        return `[${this.stack.filter(((FF,LF)=>LF%3==0)).concat(this.state)}]@${this.pos}${this.score?"!"+this.score:""}`
      }
      static start(FF, LF) {
        let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          EF = FF.parser.context;
        return new VF(FF, [], LF, yF, yF, 0, [], 0, EF ? new UF(EF, EF.start) : null, 0, null)
      }
      get context() {
        return this.curContext ? this.curContext.context : null
      }
      pushState(FF, LF) {
        this.stack.push(this.state, LF, this.bufferBase + this.buffer.length), this.state = FF
      }
      reduce(FF) {
        var LF;
        let yF = FF >> 19,
          EF = 65535 & FF,
          {
            parser: VF
          } = this.p,
          UF = this.reducePos < this.pos - 25 && this.setLookAhead(this.pos),
          ZF = VF.dynamicPrecedence(EF);
        if (ZF && (this.score += ZF), 0 == yF) return this.pushState(VF.getGoto(this.state, EF, !0), this.reducePos), EF < VF.minRepeatTerm && this.storeNode(EF, this.reducePos, this.reducePos, UF ? 8 : 4, !0), void this.reduceContext(EF, this.reducePos);
        let pF = this.stack.length - 3 * (yF - 1) - (262144 & FF ? 6 : 0),
          uF = pF ? this.stack[pF - 2] : this.p.AA[0].from,
          HF = this.reducePos - uF;
        HF >= 2e3 && !(null === (LF = this.p.parser.nodeSet.types[EF]) || void 0 === LF ? void 0 : LF.isAnonymous) && (uF == this.p.lastBigReductionStart ? (this.p.bigReductionCount++, this.p.lastBigReductionSize = HF) : this.p.lastBigReductionSize < HF && (this.p.bigReductionCount = 1, this.p.lastBigReductionStart = uF, this.p.lastBigReductionSize = HF));
        let NF = pF ? this.stack[pF - 1] : 0,
          rF = this.bufferBase + this.buffer.length - NF;
        if (EF < VF.minRepeatTerm || 131072 & FF) {
          let FF = VF.stateFlag(this.state, 1) ? this.pos : this.reducePos;
          this.storeNode(EF, uF, FF, rF + 4, !0)
        }
        if (262144 & FF) this.state = this.stack[pF];
        else {
          let FF = this.stack[pF - 3];
          this.state = VF.getGoto(FF, EF, !0)
        }
        for (; this.stack.length > pF;) this.stack.pop();
        this.reduceContext(EF, uF)
      }
      storeNode(FF, LF, yF) {
        let EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
          VF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (0 == FF && (!this.stack.length || this.stack[this.stack.length - 1] < this.buffer.length + this.bufferBase)) {
          let FF = this,
            EF = this.buffer.length;
          if (0 == EF && FF.parent && (EF = FF.bufferBase - FF.parent.bufferBase, FF = FF.parent), EF > 0 && 0 == FF.buffer[EF - 4] && FF.buffer[EF - 1] > -1) {
            if (LF == yF) return;
            if (FF.buffer[EF - 2] >= LF) return void(FF.buffer[EF - 2] = yF)
          }
        }
        if (VF && this.pos != yF) {
          let VF = this.buffer.length;
          if (VF > 0 && (0 != this.buffer[VF - 4] || this.buffer[VF - 1] < 0)) {
            let FF = !1;
            for (let LF = VF; LF > 0 && this.buffer[LF - 2] > yF; LF -= 4)
              if (this.buffer[LF - 1] >= 0) {
                FF = !0;
                break
              } if (FF)
              for (; VF > 0 && this.buffer[VF - 2] > yF;) this.buffer[VF] = this.buffer[VF - 4], this.buffer[VF + 1] = this.buffer[VF - 3], this.buffer[VF + 2] = this.buffer[VF - 2], this.buffer[VF + 3] = this.buffer[VF - 1], VF -= 4, EF > 4 && (EF -= 4)
          }
          this.buffer[VF] = FF, this.buffer[VF + 1] = LF, this.buffer[VF + 2] = yF, this.buffer[VF + 3] = EF
        } else this.buffer.push(FF, LF, yF, EF)
      }
      shift(FF, LF, yF, EF) {
        if (131072 & FF) this.pushState(65535 & FF, this.pos);
        else if (0 == (262144 & FF)) {
          let VF = FF,
            {
              parser: UF
            } = this.p;
          this.pos = EF;
          let ZF = UF.stateFlag(VF, 1);
          !ZF && (EF > yF || LF <= UF.maxNode) && (this.reducePos = EF), this.pushState(VF, ZF ? yF : Math.min(yF, this.reducePos)), this.shiftContext(LF, yF), LF <= UF.maxNode && this.buffer.push(LF, yF, EF, 4)
        } else this.pos = EF, this.shiftContext(LF, yF), LF <= this.p.parser.maxNode && this.buffer.push(LF, yF, EF, 4)
      }
      apply(FF, LF, yF, EF) {
        65536 & FF ? this.reduce(FF) : this.shift(FF, LF, yF, EF)
      }
      useNode(FF, LF) {
        let yF = this.p.reused.length - 1;
        (yF < 0 || this.p.reused[yF] != FF) && (this.p.reused.push(FF), yF++);
        let EF = this.pos;
        this.reducePos = this.pos = EF + FF.length, this.pushState(LF, EF), this.buffer.push(yF, EF, this.reducePos, -1), this.curContext && this.updateContext(this.curContext.tracker.reuse(this.curContext.context, FF, this, this.p.stream.reset(this.pos - FF.length)))
      }
      split() {
        let FF = this,
          LF = FF.buffer.length;
        for (; LF > 0 && FF.buffer[LF - 2] > FF.reducePos;) LF -= 4;
        let yF = FF.buffer.slice(LF),
          EF = FF.bufferBase + LF;
        for (; FF && EF == FF.bufferBase;) FF = FF.parent;
        return new VF(this.p, this.stack.slice(), this.state, this.reducePos, this.pos, this.score, yF, EF, this.curContext, this.lookAhead, FF)
      }
      recoverByDelete(FF, LF) {
        let yF = FF <= this.p.parser.maxNode;
        yF && this.storeNode(FF, this.pos, LF, 4), this.storeNode(0, this.pos, LF, yF ? 8 : 4), this.pos = this.reducePos = LF, this.score -= 190
      }
      canShift(FF) {
        for (let LF = new ZF(this);;) {
          let yF = this.p.parser.stateSlot(LF.state, 4) || this.p.parser.hasAction(LF.state, FF);
          if (0 == yF) return !1;
          if (0 == (65536 & yF)) return !0;
          LF.reduce(yF)
        }
      }
      recoverByInsert(FF) {
        if (this.stack.length >= 300) return [];
        let LF = this.p.parser.nextStates(this.state);
        if (LF.length > 8 || this.stack.length >= 120) {
          let yF = [];
          for (let EF, VF = 0; VF < LF.length; VF += 2)(EF = LF[VF + 1]) != this.state && this.p.parser.hasAction(EF, FF) && yF.push(LF[VF], EF);
          if (this.stack.length < 120)
            for (let FF = 0; yF.length < 8 && FF < LF.length; FF += 2) {
              let EF = LF[FF + 1];
              yF.some(((FF, LF) => 1 & LF && FF == EF)) || yF.push(LF[FF], EF)
            }
          LF = yF
        }
        let yF = [];
        for (let EF = 0; EF < LF.length && yF.length < 4; EF += 2) {
          let FF = LF[EF + 1];
          if (FF == this.state) continue;
          let VF = this.split();
          VF.pushState(FF, this.pos), VF.storeNode(0, VF.pos, VF.pos, 4, !0), VF.shiftContext(LF[EF], this.pos), VF.reducePos = this.pos, VF.score -= 200, yF.push(VF)
        }
        return yF
      }
      forceReduce() {
        let {
          parser: FF
        } = this.p, LF = FF.stateSlot(this.state, 5);
        if (0 == (65536 & LF)) return !1;
        if (!FF.validAction(this.state, LF)) {
          let yF = LF >> 19,
            EF = 65535 & LF,
            VF = this.stack.length - 3 * yF;
          if (VF < 0 || FF.getGoto(this.stack[VF], EF, !1) < 0) {
            let FF = this.findForcedReduction();
            if (null == FF) return !1;
            LF = FF
          }
          this.storeNode(0, this.pos, this.pos, 4, !0), this.score -= 100
        }
        return this.reducePos = this.pos, this.reduce(LF), !0
      }
      findForcedReduction() {
        let {
          parser: FF
        } = this.p, LF = [], yF = (EF, VF) => {
          if (!LF.includes(EF)) return LF.push(EF), FF.allActions(EF, (LF => {
            if (393216 & LF);
            else if (65536 & LF) {
              let yF = (LF >> 19) - VF;
              if (yF > 1) {
                let EF = 65535 & LF,
                  VF = this.stack.length - 3 * yF;
                if (VF >= 0 && FF.getGoto(this.stack[VF], EF, !1) >= 0) return yF << 19 | 65536 | EF
              }
            } else {
              let FF = yF(LF, VF + 1);
              if (null != FF) return FF
            }
          }))
        };
        return yF(this.state, 0)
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
          parser: FF
        } = this.p;
        return 65535 == FF.data[FF.stateSlot(this.state, 1)] && !FF.stateSlot(this.state, 4)
      }
      restart() {
        this.storeNode(0, this.pos, this.pos, 4, !0), this.state = this.stack[0], this.stack.length = 0
      }
      sameState(FF) {
        if (this.state != FF.state || this.stack.length != FF.stack.length) return !1;
        for (let LF = 0; LF < this.stack.length; LF += 3)
          if (this.stack[LF] != FF.stack[LF]) return !1;
        return !0
      }
      get parser() {
        return this.p.parser
      }
      dialectEnabled(FF) {
        return this.p.parser.dialect.flags[FF]
      }
      shiftContext(FF, LF) {
        this.curContext && this.updateContext(this.curContext.tracker.shift(this.curContext.context, FF, this, this.p.stream.reset(LF)))
      }
      reduceContext(FF, LF) {
        this.curContext && this.updateContext(this.curContext.tracker.reduce(this.curContext.context, FF, this, this.p.stream.reset(LF)))
      }
      emitContext() {
        let FF = this.buffer.length - 1;
        (FF < 0 || -3 != this.buffer[FF]) && this.buffer.push(this.curContext.hash, this.pos, this.pos, -3)
      }
      emitLookAhead() {
        let FF = this.buffer.length - 1;
        (FF < 0 || -4 != this.buffer[FF]) && this.buffer.push(this.lookAhead, this.pos, this.pos, -4)
      }
      updateContext(FF) {
        if (FF != this.curContext.context) {
          let LF = new UF(this.curContext.tracker, FF);
          LF.hash != this.curContext.hash && this.emitContext(), this.curContext = LF
        }
      }
      setLookAhead(FF) {
        return !(FF <= this.lookAhead) && (this.emitLookAhead(), this.lookAhead = FF, !0)
      }
      close() {
        this.curContext && this.curContext.tracker.strict && this.emitContext(), this.lookAhead > 0 && this.emitLookAhead()
      }
    }
    class UF {
      constructor(FF, LF) {
        this.tracker = FF, this.context = LF, this.hash = FF.strict ? FF.hash(LF) : 0
      }
    }
    class ZF {
      constructor(FF) {
        this.start = FF, this.state = FF.state, this.stack = FF.stack, this.base = this.stack.length
      }
      reduce(FF) {
        let LF = 65535 & FF,
          yF = FF >> 19;
        0 == yF ? (this.stack == this.start.stack && (this.stack = this.stack.slice()), this.stack.push(this.state, 0, 0), this.base += 3) : this.base -= 3 * (yF - 1);
        let EF = this.start.p.parser.getGoto(this.stack[this.base - 3], LF, !0);
        this.state = EF
      }
    }
    class pF {
      constructor(FF, LF, yF) {
        this.stack = FF, this.pos = LF, this.index = yF, this.buffer = FF.buffer, 0 == this.index && this.maybeNext()
      }
      static create(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF.bufferBase + FF.buffer.length;
        return new pF(FF, LF, LF - FF.bufferBase)
      }
      maybeNext() {
        let FF = this.stack.parent;
        null != FF && (this.index = this.stack.bufferBase - FF.bufferBase, this.stack = FF, this.buffer = FF.buffer)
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
        return new pF(this.stack, this.pos, this.index)
      }
    }

    function uF(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Uint16Array;
      if ("string" != typeof FF) return FF;
      let yF = null;
      for (let EF = 0, VF = 0; EF < FF.length;) {
        let UF = 0;
        for (;;) {
          let LF = FF.charCodeAt(EF++),
            yF = !1;
          if (126 == LF) {
            UF = 65535;
            break
          }
          LF >= 92 && LF--, LF >= 34 && LF--;
          let VF = LF - 32;
          if (VF >= 46 && (VF -= 46, yF = !0), UF += VF, yF) break;
          UF *= 46
        }
        yF ? yF[VF++] = UF : yF = new LF(UF)
      }
      return yF
    }
    class HF {
      constructor() {
        this.start = -1, this.value = -1, this.end = -1, this.extended = -1, this.lookAhead = 0, this.mask = 0, this.context = 0
      }
    }
    const NF = new HF;
    class rF {
      constructor(FF, LF) {
        this.input = FF, this.AA = LF, this.chunk = "", this.chunkOff = 0, this.chunk2 = "", this.chunk2Pos = 0, this.next = -1, this.token = NF, this.rangeIndex = 0, this.pos = this.chunkPos = LF[0].from, this.range = LF[0], this.end = LF[LF.length - 1].to, this.readNext()
      }
      resolveOffset(FF, LF) {
        let yF = this.range,
          EF = this.rangeIndex,
          VF = this.pos + FF;
        for (; VF < yF.from;) {
          if (!EF) return null;
          let FF = this.AA[--EF];
          VF -= yF.from - FF.to, yF = FF
        }
        for (; LF < 0 ? VF > yF.to : VF >= yF.to;) {
          if (EF == this.AA.length - 1) return null;
          let FF = this.AA[++EF];
          VF += FF.from - yF.to, yF = FF
        }
        return VF
      }
      clipPos(FF) {
        if (FF >= this.range.from && FF < this.range.to) return FF;
        for (let LF of this.AA)
          if (LF.to > FF) return Math.max(FF, LF.from);
        return this.end
      }
      peek(FF) {
        let LF, yF, EF = this.chunkOff + FF;
        if (EF >= 0 && EF < this.chunk.length) LF = this.pos + FF, yF = this.chunk.charCodeAt(EF);
        else {
          let EF = this.resolveOffset(FF, 1);
          if (null == EF) return -1;
          if (LF = EF, LF >= this.chunk2Pos && LF < this.chunk2Pos + this.chunk2.length) yF = this.chunk2.charCodeAt(LF - this.chunk2Pos);
          else {
            let FF = this.rangeIndex,
              EF = this.range;
            for (; EF.to <= LF;) EF = this.AA[++FF];
            this.chunk2 = this.input.chunk(this.chunk2Pos = LF), LF + this.chunk2.length > EF.to && (this.chunk2 = this.chunk2.slice(0, EF.to - LF)), yF = this.chunk2.charCodeAt(0)
          }
        }
        return LF >= this.token.lookAhead && (this.token.lookAhead = LF + 1), yF
      }
      acceptToken(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          yF = LF ? this.resolveOffset(LF, -1) : this.pos;
        if (null == yF || yF < this.token.start) throw new RangeError("Token end out of bounds");
        this.token.value = FF, this.token.end = yF
      }
      acceptTokenTo(FF, LF) {
        this.token.value = FF, this.token.end = LF
      }
      getChunk() {
        if (this.pos >= this.chunk2Pos && this.pos < this.chunk2Pos + this.chunk2.length) {
          let {
            chunk: FF,
            chunkPos: LF
          } = this;
          this.chunk = this.chunk2, this.chunkPos = this.chunk2Pos, this.chunk2 = FF, this.chunk2Pos = LF, this.chunkOff = this.pos - this.chunkPos
        } else {
          this.chunk2 = this.chunk, this.chunk2Pos = this.chunkPos;
          let FF = this.input.chunk(this.pos),
            LF = this.pos + FF.length;
          this.chunk = LF > this.range.to ? FF.slice(0, this.range.to - this.pos) : FF, this.chunkPos = this.pos, this.chunkOff = 0
        }
      }
      readNext() {
        return this.chunkOff >= this.chunk.length && (this.getChunk(), this.chunkOff == this.chunk.length) ? this.next = -1 : this.next = this.chunk.charCodeAt(this.chunkOff)
      }
      advance() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        for (this.chunkOff += FF; this.pos + FF >= this.range.to;) {
          if (this.rangeIndex == this.AA.length - 1) return this.setDone();
          FF -= this.range.to - this.pos, this.range = this.AA[++this.rangeIndex], this.pos = this.range.from
        }
        return this.pos += FF, this.pos >= this.token.lookAhead && (this.token.lookAhead = this.pos + 1), this.readNext()
      }
      setDone() {
        return this.pos = this.chunkPos = this.end, this.range = this.AA[this.rangeIndex = this.AA.length - 1], this.chunk = "", this.next = -1
      }
      reset(FF, LF) {
        if (LF ? (this.token = LF, LF.start = FF, LF.lookAhead = FF + 1, LF.value = LF.extended = -1) : this.token = NF, this.pos != FF) {
          if (this.pos = FF, FF == this.end) return this.setDone(), this;
          for (; FF < this.range.from;) this.range = this.AA[--this.rangeIndex];
          for (; FF >= this.range.to;) this.range = this.AA[++this.rangeIndex];
          FF >= this.chunkPos && FF < this.chunkPos + this.chunk.length ? this.chunkOff = FF - this.chunkPos : (this.chunk = "", this.chunkOff = 0), this.readNext()
        }
        return this
      }
      read(FF, LF) {
        if (FF >= this.chunkPos && LF <= this.chunkPos + this.chunk.length) return this.chunk.slice(FF - this.chunkPos, LF - this.chunkPos);
        if (FF >= this.chunk2Pos && LF <= this.chunk2Pos + this.chunk2.length) return this.chunk2.slice(FF - this.chunk2Pos, LF - this.chunk2Pos);
        if (FF >= this.range.from && LF <= this.range.to) return this.input.read(FF, LF);
        let yF = "";
        for (let EF of this.AA) {
          if (EF.from >= LF) break;
          EF.to > FF && (yF += this.input.read(Math.max(EF.from, FF), Math.min(EF.to, LF)))
        }
        return yF
      }
    }
    class AF {
      constructor(FF, LF) {
        this.data = FF, this.id = LF
      }
      token(FF, LF) {
        let {
          parser: yF
        } = LF.p;
        GF(this.data, FF, LF, this.id, yF.data, yF.tokenPrecTable)
      }
    }
    AF.prototype.contextual = AF.prototype.fallback = AF.prototype.extend = !1;
    class CF {
      constructor(FF, LF, yF) {
        this.precTable = LF, this.elseToken = yF, this.data = "string" == typeof FF ? uF(FF) : FF
      }
      token(FF, LF) {
        let yF = FF.pos,
          EF = 0;
        for (;;) {
          let yF = FF.next < 0,
            VF = FF.resolveOffset(1, 1);
          if (GF(this.data, FF, LF, 0, this.data, this.precTable), FF.token.value > -1) break;
          if (null == this.elseToken) return;
          if (yF || EF++, null == VF) break;
          FF.reset(VF, FF.token)
        }
        EF && (FF.reset(yF, FF.token), FF.acceptToken(this.elseToken, EF))
      }
    }
    CF.prototype.contextual = AF.prototype.fallback = AF.prototype.extend = !1;
    class JF {
      constructor(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.token = FF, this.contextual = !!LF.contextual, this.fallback = !!LF.fallback, this.extend = !!LF.extend
      }
    }

    function GF(FF, LF, yF, EF, VF, UF) {
      let ZF = 0,
        pF = 1 << EF,
        {
          dialect: uF
        } = yF.p.parser;
      FF: for (; 0 != (pF & FF[ZF]);) {
        let yF = FF[ZF + 1];
        for (let rF = ZF + 3; rF < yF; rF += 2)
          if ((FF[rF + 1] & pF) > 0) {
            let yF = FF[rF];
            if (uF.allows(yF) && (-1 == LF.token.value || LF.token.value == yF || bF(yF, LF.token.value, VF, UF))) {
              LF.acceptToken(yF);
              break
            }
          } let EF = LF.next,
          HF = 0,
          NF = FF[ZF + 2];
        if (!(LF.next < 0 && NF > HF && 65535 == FF[yF + 3 * NF - 3])) {
          for (; HF < NF;) {
            let VF = HF + NF >> 1,
              UF = yF + VF + (VF << 1),
              pF = FF[UF],
              uF = FF[UF + 1] || 65536;
            if (EF < pF) NF = VF;
            else {
              if (!(EF >= uF)) {
                ZF = FF[UF + 2], LF.advance();
                continue FF
              }
              HF = VF + 1
            }
          }
          break
        }
        ZF = FF[yF + 3 * NF - 1]
      }
    }

    function eF(FF, LF, yF) {
      for (let EF, VF = LF; 65535 != (EF = FF[VF]); VF++)
        if (EF == yF) return VF - LF;
      return -1
    }

    function bF(FF, LF, yF, EF) {
      let VF = eF(yF, EF, LF);
      return VF < 0 || eF(yF, EF, FF) < VF
    }
    const vF = "undefined" != typeof process && {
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
    let QF = null;

    function MF(FF, LF, yF) {
      let VF = FF.cursor(EF.f.IncludeAnonymous);
      for (VF.moveTo(LF);;)
        if (!(yF < 0 ? VF.childBefore(LF) : VF.childAfter(LF)))
          for (;;) {
            if ((yF < 0 ? VF.to < LF : VF.from > LF) && !VF.type.isError) return yF < 0 ? Math.max(0, Math.min(VF.to - 1, LF - 25)) : Math.min(FF.length, Math.max(VF.from + 1, LF + 25));
            if (yF < 0 ? VF.prevSibling() : VF.nextSibling()) break;
            if (!VF.parent()) return yF < 0 ? 0 : FF.length
          }
    }
    class wF {
      constructor(FF, LF) {
        this.fragments = FF, this.nodeSet = LF, this.i = 0, this.fragment = null, this.safeFrom = -1, this.safeTo = -1, this.trees = [], this.start = [], this.index = [], this.nextFragment()
      }
      nextFragment() {
        let FF = this.fragment = this.i == this.fragments.length ? null : this.fragments[this.i++];
        if (FF) {
          for (this.safeFrom = FF.openStart ? MF(FF.tree, FF.from + FF.offset, 1) - FF.offset : FF.from, this.safeTo = FF.openEnd ? MF(FF.tree, FF.to + FF.offset, -1) - FF.offset : FF.to; this.trees.length;) this.trees.pop(), this.start.pop(), this.index.pop();
          this.trees.push(FF.tree), this.start.push(-FF.offset), this.index.push(0), this.nextStart = this.safeFrom
        } else this.nextStart = 1e9
      }
      nodeAt(FF) {
        if (FF < this.nextStart) return null;
        for (; this.fragment && this.safeTo <= FF;) this.nextFragment();
        if (!this.fragment) return null;
        for (;;) {
          let LF = this.trees.length - 1;
          if (LF < 0) return this.nextFragment(), null;
          let yF = this.trees[LF],
            VF = this.index[LF];
          if (VF == yF.children.length) {
            this.trees.pop(), this.start.pop(), this.index.pop();
            continue
          }
          let UF = yF.children[VF],
            ZF = this.start[LF] + yF.positions[VF];
          if (ZF > FF) return this.nextStart = ZF, null;
          if (UF instanceof EF.y) {
            if (ZF == FF) {
              if (ZF < this.safeFrom) return null;
              let FF = ZF + UF.length;
              if (FF <= this.safeTo) {
                let LF = UF.prop(EF.j.lookAhead);
                if (!LF || FF + LF < this.fragment.to) return UF
              }
            }
            this.index[LF]++, ZF + UF.length >= Math.max(this.safeFrom, FF) && (this.trees.push(UF), this.start.push(ZF), this.index.push(0))
          } else this.index[LF]++, this.nextStart = ZF + UF.length
        }
      }
    }
    class aF {
      constructor(FF, LF) {
        this.stream = LF, this.tokens = [], this.mainToken = null, this.actions = [], this.tokens = FF.tokenizers.map((FF => new HF))
      }
      getActions(FF) {
        let LF = 0,
          yF = null,
          {
            parser: EF
          } = FF.p,
          {
            tokenizers: VF
          } = EF,
          UF = EF.stateSlot(FF.state, 3),
          ZF = FF.curContext ? FF.curContext.hash : 0,
          pF = 0;
        for (let uF = 0; uF < VF.length; uF++) {
          if (0 == (1 << uF & UF)) continue;
          let EF = VF[uF],
            HF = this.tokens[uF];
          if ((!yF || EF.fallback) && ((EF.contextual || HF.start != FF.pos || HF.mask != UF || HF.context != ZF) && (this.updateCachedToken(HF, EF, FF), HF.mask = UF, HF.context = ZF), HF.lookAhead > HF.end + 25 && (pF = Math.max(HF.lookAhead, pF)), 0 != HF.value)) {
            let VF = LF;
            if (HF.extended > -1 && (LF = this.addActions(FF, HF.extended, HF.end, LF)), LF = this.addActions(FF, HF.value, HF.end, LF), !EF.extend && (yF = HF, LF > VF)) break
          }
        }
        for (; this.actions.length > LF;) this.actions.pop();
        return pF && FF.setLookAhead(pF), yF || FF.pos != this.stream.end || (yF = new HF, yF.value = FF.p.parser.eofTerm, yF.start = yF.end = FF.pos, LF = this.addActions(FF, yF.value, yF.end, LF)), this.mainToken = yF, this.actions
      }
      getMainToken(FF) {
        if (this.mainToken) return this.mainToken;
        let LF = new HF,
          {
            pos: yF,
            p: EF
          } = FF;
        return LF.start = yF, LF.end = Math.min(yF + 1, EF.stream.end), LF.value = yF == EF.stream.end ? EF.parser.eofTerm : 0, LF
      }
      updateCachedToken(FF, LF, yF) {
        let EF = this.stream.clipPos(yF.pos);
        if (LF.token(this.stream.reset(EF, FF), yF), FF.value > -1) {
          let {
            parser: LF
          } = yF.p;
          for (let EF = 0; EF < LF.specialized.length; EF++)
            if (LF.specialized[EF] == FF.value) {
              let VF = LF.specializers[EF](this.stream.read(FF.start, FF.end), yF);
              if (VF >= 0 && yF.p.parser.dialect.allows(VF >> 1)) {
                0 == (1 & VF) ? FF.value = VF >> 1 : FF.extended = VF >> 1;
                break
              }
            }
        } else FF.value = 0, FF.end = this.stream.clipPos(EF + 1)
      }
      putAction(FF, LF, yF, EF) {
        for (let VF = 0; VF < EF; VF += 3)
          if (this.actions[VF] == FF) return EF;
        return this.actions[EF++] = FF, this.actions[EF++] = LF, this.actions[EF++] = yF, EF
      }
      addActions(FF, LF, yF, EF) {
        let {
          state: VF
        } = FF, {
          parser: UF
        } = FF.p, {
          data: ZF
        } = UF;
        for (let pF = 0; pF < 2; pF++)
          for (let FF = UF.stateSlot(VF, pF ? 2 : 1);; FF += 3) {
            if (65535 == ZF[FF]) {
              if (1 != ZF[FF + 1]) {
                0 == EF && 2 == ZF[FF + 1] && (EF = this.putAction(XF(ZF, FF + 2), LF, yF, EF));
                break
              }
              FF = XF(ZF, FF + 2)
            }
            ZF[FF] == LF && (EF = this.putAction(XF(ZF, FF + 1), LF, yF, EF))
          }
        return EF
      }
    }
    class RF {
      constructor(FF, LF, yF, EF) {
        this.parser = FF, this.input = LF, this.AA = EF, this.recovering = 0, this.nextStackID = 9812, this.minStackPos = 0, this.reused = [], this.stoppedAt = null, this.lastBigReductionStart = -1, this.lastBigReductionSize = 0, this.bigReductionCount = 0, this.stream = new rF(LF, EF), this.tokens = new aF(FF, this.stream), this.topTerm = FF.top[1];
        let {
          from: UF
        } = EF[0];
        this.stacks = [VF.start(this, FF.top[0], UF)], this.fragments = yF.length && this.stream.end - UF > 4 * FF.bufferLength ? new wF(yF, FF.nodeSet) : null
      }
      get parsedPos() {
        return this.minStackPos
      }
      advance() {
        let FF, LF, yF = this.stacks,
          EF = this.minStackPos,
          VF = this.stacks = [];
        if (this.bigReductionCount > 300 && 1 == yF.length) {
          let [FF] = yF;
          for (; FF.forceReduce() && FF.stack.length && FF.stack[FF.stack.length - 2] >= this.lastBigReductionStart;);
          this.bigReductionCount = this.lastBigReductionSize = 0
        }
        for (let UF = 0; UF < yF.length; UF++) {
          let ZF = yF[UF];
          for (;;) {
            if (this.tokens.mainToken = null, ZF.pos > EF) VF.push(ZF);
            else {
              if (this.advanceStack(ZF, VF, yF)) continue;
              {
                FF || (FF = [], LF = []), FF.push(ZF);
                let yF = this.tokens.getMainToken(ZF);
                LF.push(yF.value, yF.end)
              }
            }
            break
          }
        }
        if (!VF.length) {
          let LF = FF && function(FF) {
            let LF = null;
            for (let yF of FF) {
              let FF = yF.p.stoppedAt;
              (yF.pos == yF.p.stream.end || null != FF && yF.pos > FF) && yF.p.parser.stateFlag(yF.state, 2) && (!LF || LF.score < yF.score) && (LF = yF)
            }
            return LF
          }(FF);
          if (LF) return vF && console.log("Finish with " + this.stackID(LF)), this.stackToTree(LF);
          if (this.parser.strict) throw vF && FF && console.log("Stuck with token " + (this.tokens.mainToken ? this.parser.getName(this.tokens.mainToken.value) : "none")), new SyntaxError("No parse at " + EF);
          this.recovering || (this.recovering = 5)
        }
        if (this.recovering && FF) {
          let yF = null != this.stoppedAt && FF[0].pos > this.stoppedAt ? FF[0] : this.runRecovery(FF, LF, VF);
          if (yF) return vF && console.log("Force-finish " + this.stackID(yF)), this.stackToTree(yF.forceAll())
        }
        if (this.recovering) {
          let FF = 1 == this.recovering ? 1 : 3 * this.recovering;
          if (VF.length > FF)
            for (VF.sort(((FF, LF) => LF.score - FF.score)); VF.length > FF;) VF.pop();
          VF.some((FF => FF.reducePos > EF)) && this.recovering--
        } else if (VF.length > 1) {
          FF: for (let FF = 0; FF < VF.length - 1; FF++) {
            let LF = VF[FF];
            for (let yF = FF + 1; yF < VF.length; yF++) {
              let EF = VF[yF];
              if (LF.sameState(EF) || LF.buffer.length > 500 && EF.buffer.length > 500) {
                if (!((LF.score - EF.score || LF.buffer.length - EF.buffer.length) > 0)) {
                  VF.splice(FF--, 1);
                  continue FF
                }
                VF.splice(yF--, 1)
              }
            }
          }
          VF.length > 12 && (VF.sort(((FF, LF) => LF.score - FF.score)), VF.splice(12, VF.length - 12))
        }
        this.minStackPos = VF[0].pos;
        for (let UF = 1; UF < VF.length; UF++) VF[UF].pos < this.minStackPos && (this.minStackPos = VF[UF].pos);
        return null
      }
      stopAt(FF) {
        if (null != this.stoppedAt && this.stoppedAt < FF) throw new RangeError("Can't move stoppedAt forward");
        this.stoppedAt = FF
      }
      advanceStack(FF, LF, yF) {
        let VF = FF.pos,
          {
            parser: UF
          } = this,
          ZF = vF ? this.stackID(FF) + " -> " : "";
        if (null != this.stoppedAt && VF > this.stoppedAt) return FF.forceReduce() ? FF : null;
        if (this.fragments) {
          let LF = FF.curContext && FF.curContext.tracker.strict,
            yF = LF ? FF.curContext.hash : 0;
          for (let pF = this.fragments.nodeAt(VF); pF;) {
            let VF = this.parser.nodeSet.types[pF.type.id] == pF.type ? UF.getGoto(FF.state, pF.type.id) : -1;
            if (VF > -1 && pF.length && (!LF || (pF.prop(EF.j.contextHash) || 0) == yF)) return FF.useNode(pF, VF), vF && console.log(ZF + this.stackID(FF) + ` (via reuse of ${UF.getName(pF.type.id)})`), !0;
            if (!(pF instanceof EF.y) || 0 == pF.children.length || pF.positions[0] > 0) break;
            let uF = pF.children[0];
            if (!(uF instanceof EF.y && 0 == pF.positions[0])) break;
            pF = uF
          }
        }
        let pF = UF.stateSlot(FF.state, 4);
        if (pF > 0) return FF.reduce(pF), vF && console.log(ZF + this.stackID(FF) + ` (via always-reduce ${UF.getName(65535&pF)})`), !0;
        if (FF.stack.length >= 8400)
          for (; FF.stack.length > 6e3 && FF.forceReduce(););
        let uF = this.tokens.getActions(FF);
        for (let EF = 0; EF < uF.length;) {
          let pF = uF[EF++],
            HF = uF[EF++],
            NF = uF[EF++],
            rF = EF == uF.length || !yF,
            AF = rF ? FF : FF.split(),
            CF = this.tokens.mainToken;
          if (AF.apply(pF, HF, CF ? CF.start : AF.pos, NF), vF && console.log(ZF + this.stackID(AF) + ` (via ${0==(65536&pF)?"shift":`reduce of ${UF.getName(65535&pF)}`} for ${UF.getName(HF)} @ ${VF}${AF==FF?"":", split"})`), rF) return !0;
          AF.pos > VF ? LF.push(AF) : yF.push(AF)
        }
        return !1
      }
      advanceFully(FF, LF) {
        let yF = FF.pos;
        for (;;) {
          if (!this.advanceStack(FF, null, null)) return !1;
          if (FF.pos > yF) return qF(FF, LF), !0
        }
      }
      runRecovery(FF, LF, yF) {
        let EF = null,
          VF = !1;
        for (let UF = 0; UF < FF.length; UF++) {
          let ZF = FF[UF],
            pF = LF[UF << 1],
            uF = LF[1 + (UF << 1)],
            HF = vF ? this.stackID(ZF) + " -> " : "";
          if (ZF.deadEnd) {
            if (VF) continue;
            if (VF = !0, ZF.restart(), vF && console.log(HF + this.stackID(ZF) + " (restarted)"), this.advanceFully(ZF, yF)) continue
          }
          let NF = ZF.split(),
            rF = HF;
          for (let FF = 0; FF < 10 && NF.forceReduce(); FF++) {
            if (vF && console.log(rF + this.stackID(NF) + " (via force-reduce)"), this.advanceFully(NF, yF)) break;
            vF && (rF = this.stackID(NF) + " -> ")
          }
          for (let FF of ZF.recoverByInsert(pF)) vF && console.log(HF + this.stackID(FF) + " (via recover-insert)"), this.advanceFully(FF, yF);
          this.stream.end > ZF.pos ? (uF == ZF.pos && (uF++, pF = 0), ZF.recoverByDelete(pF, uF), vF && console.log(HF + this.stackID(ZF) + ` (via recover-delete ${this.parser.getName(pF)})`), qF(ZF, yF)) : (!EF || EF.score < NF.score) && (EF = NF)
        }
        return EF
      }
      stackToTree(FF) {
        return FF.close(), EF.y.build({
          buffer: pF.create(FF),
          nodeSet: this.parser.nodeSet,
          topID: this.topTerm,
          maxBufferLength: this.parser.bufferLength,
          reused: this.reused,
          start: this.AA[0].from,
          length: FF.pos - this.AA[0].from,
          minRepeatType: this.parser.minRepeatTerm
        })
      }
      stackID(FF) {
        let LF = (QF || (QF = new WeakMap)).get(FF);
        return LF || QF.set(FF, LF = String.fromCodePoint(this.nextStackID++)), LF + FF
      }
    }

    function qF(FF, LF) {
      for (let yF = 0; yF < LF.length; yF++) {
        let EF = LF[yF];
        if (EF.pos == FF.pos && EF.sameState(FF)) return void(LF[yF].score < FF.score && (LF[yF] = FF))
      }
      LF.push(FF)
    }
    class gF {
      constructor(FF, LF, yF) {
        this.source = FF, this.flags = LF, this.disabled = yF
      }
      allows(FF) {
        return !this.disabled || 0 == this.disabled[FF]
      }
    }
    const fF = FF => FF;
    class tF extends EF.t {
      constructor(FF) {
        if (super(), this.wrappers = [], 14 != FF.version) throw new RangeError(`Parser version (${FF.version}) doesn't match runtime version (14)`);
        let LF = FF.nodeNames.split(" ");
        this.minRepeatTerm = LF.length;
        for (let EF = 0; EF < FF.repeatNodeCount; EF++) LF.push("");
        let yF = Object.keys(FF.topRules).map((LF => FF.topRules[LF][1])),
          VF = [];
        for (let EF = 0; EF < LF.length; EF++) VF.push([]);

        function UF(FF, LF, yF) {
          VF[FF].push([LF, LF.deserialize(String(yF))])
        }
        if (FF.nodeProps)
          for (let pF of FF.nodeProps) {
            let FF = pF[0];
            "string" == typeof FF && (FF = EF.j[FF]);
            for (let LF = 1; LF < pF.length;) {
              let yF = pF[LF++];
              if (yF >= 0) UF(yF, FF, pF[LF++]);
              else {
                let EF = pF[LF + -yF];
                for (let VF = -yF; VF > 0; VF--) UF(pF[LF++], FF, EF);
                LF++
              }
            }
          }
        this.nodeSet = new EF.m(LF.map(((LF, UF) => EF.o.define({
          name: UF >= this.minRepeatTerm ? void 0 : LF,
          id: UF,
          props: VF[UF],
          top: yF.indexOf(UF) > -1,
          error: 0 == UF,
          skipped: FF.skippedNodes && FF.skippedNodes.indexOf(UF) > -1
        })))), FF.propSources && (this.nodeSet = this.nodeSet.extend(...FF.propSources)), this.strict = !1, this.bufferLength = EF.c;
        let ZF = uF(FF.tokenData);
        this.context = FF.context, this.specializerSpecs = FF.specialized || [], this.specialized = new Uint16Array(this.specializerSpecs.length);
        for (let EF = 0; EF < this.specializerSpecs.length; EF++) this.specialized[EF] = this.specializerSpecs[EF].term;
        this.specializers = this.specializerSpecs.map(kF), this.states = uF(FF.states, Uint32Array), this.data = uF(FF.stateData), this.goto = uF(FF.goto), this.maxTerm = FF.maxTerm, this.tokenizers = FF.tokenizers.map((FF => "number" == typeof FF ? new AF(ZF, FF) : FF)), this.topRules = FF.topRules, this.dialects = FF.dialects || {}, this.dynamicPrecedences = FF.dynamicPrecedences || null, this.tokenPrecTable = FF.tokenPrec, this.termNames = FF.termNames || null, this.maxNode = this.nodeSet.types.length - 1, this.dialect = this.parseDialect(), this.top = this.topRules[Object.keys(this.topRules)[0]]
      }
      createParse(FF, LF, yF) {
        let EF = new RF(this, FF, LF, yF);
        for (let VF of this.wrappers) EF = VF(EF, FF, LF, yF);
        return EF
      }
      getGoto(FF, LF) {
        let yF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          EF = this.goto;
        if (LF >= EF[0]) return -1;
        for (let VF = EF[LF + 1];;) {
          let LF = EF[VF++],
            UF = 1 & LF,
            ZF = EF[VF++];
          if (UF && yF) return ZF;
          for (let yF = VF + (LF >> 1); VF < yF; VF++)
            if (EF[VF] == FF) return ZF;
          if (UF) return -1
        }
      }
      hasAction(FF, LF) {
        let yF = this.data;
        for (let EF = 0; EF < 2; EF++)
          for (let VF, UF = this.stateSlot(FF, EF ? 2 : 1);; UF += 3) {
            if (65535 == (VF = yF[UF])) {
              if (1 != yF[UF + 1]) {
                if (2 == yF[UF + 1]) return XF(yF, UF + 2);
                break
              }
              VF = yF[UF = XF(yF, UF + 2)]
            }
            if (VF == LF || 0 == VF) return XF(yF, UF + 1)
          }
        return 0
      }
      stateSlot(FF, LF) {
        return this.states[6 * FF + LF]
      }
      stateFlag(FF, LF) {
        return (this.stateSlot(FF, 0) & LF) > 0
      }
      validAction(FF, LF) {
        return !!this.allActions(FF, (FF => FF == LF || null))
      }
      allActions(FF, LF) {
        let yF = this.stateSlot(FF, 4),
          EF = yF ? LF(yF) : void 0;
        for (let VF = this.stateSlot(FF, 1); null == EF; VF += 3) {
          if (65535 == this.data[VF]) {
            if (1 != this.data[VF + 1]) break;
            VF = XF(this.data, VF + 2)
          }
          EF = LF(XF(this.data, VF + 1))
        }
        return EF
      }
      nextStates(FF) {
        let LF = [];
        for (let yF = this.stateSlot(FF, 1);; yF += 3) {
          if (65535 == this.data[yF]) {
            if (1 != this.data[yF + 1]) break;
            yF = XF(this.data, yF + 2)
          }
          if (0 == (1 & this.data[yF + 2])) {
            let FF = this.data[yF + 1];
            LF.some(((LF, yF) => 1 & yF && LF == FF)) || LF.push(this.data[yF], FF)
          }
        }
        return LF
      }
      configure(FF) {
        let LF = Object.assign(Object.create(tF.prototype), this);
        if (FF.props && (LF.nodeSet = this.nodeSet.extend(...FF.props)), FF.top) {
          let yF = this.topRules[FF.top];
          if (!yF) throw new RangeError(`Invalid top rule name ${FF.top}`);
          LF.top = yF
        }
        return FF.tokenizers && (LF.tokenizers = this.tokenizers.map((LF => {
          let yF = FF.tokenizers.find((FF => FF.from == LF));
          return yF ? yF.to : LF
        }))), FF.specializers && (LF.specializers = this.specializers.slice(), LF.specializerSpecs = this.specializerSpecs.map(((yF, EF) => {
          let VF = FF.specializers.find((FF => FF.from == yF.external));
          if (!VF) return yF;
          let UF = Object.assign(Object.assign({}, yF), {
            external: VF.to
          });
          return LF.specializers[EF] = kF(UF), UF
        }))), FF.contextTracker && (LF.context = FF.contextTracker), FF.dialect && (LF.dialect = this.parseDialect(FF.dialect)), null != FF.strict && (LF.strict = FF.strict), FF.wrap && (LF.wrappers = LF.wrappers.concat(FF.wrap)), null != FF.bufferLength && (LF.bufferLength = FF.bufferLength), LF
      }
      hasWrappers() {
        return this.wrappers.length > 0
      }
      getName(FF) {
        return this.termNames ? this.termNames[FF] : String(FF <= this.maxNode && this.nodeSet.types[FF].name || FF)
      }
      get eofTerm() {
        return this.maxNode + 1
      }
      get topNode() {
        return this.nodeSet.types[this.top[1]]
      }
      dynamicPrecedence(FF) {
        let LF = this.dynamicPrecedences;
        return null == LF ? 0 : LF[FF] || 0
      }
      parseDialect(FF) {
        let LF = Object.keys(this.dialects),
          yF = LF.map((() => !1));
        if (FF)
          for (let VF of FF.split(" ")) {
            let FF = LF.indexOf(VF);
            FF >= 0 && (yF[FF] = !0)
          }
        let EF = null;
        for (let VF = 0; VF < LF.length; VF++)
          if (!yF[VF])
            for (let FF, yF = this.dialects[LF[VF]]; 65535 != (FF = this.data[yF++]);)(EF || (EF = new Uint8Array(this.maxTerm + 1)))[FF] = 1;
        return new gF(FF, yF, EF)
      }
      static deserialize(FF) {
        return new tF(FF)
      }
    }

    function XF(FF, LF) {
      return FF[LF] | FF[LF + 1] << 16
    }

    function kF(FF) {
      if (FF.external) {
        let LF = FF.extend ? 1 : 0;
        return (yF, EF) => FF.external(yF, EF) << 1 | LF
      }
      return FF.get
    }
    var PF = yF(54633);
    const nF = [9, 10, 11, 12, 13, 32, 133, 160, 5760, 8192, 8193, 8194, 8195, 8196, 8197, 8198, 8199, 8200, 8201, 8202, 8232, 8233, 8239, 8287, 12288],
      IF = new class {
        constructor(FF) {
          this.start = FF.start, this.shift = FF.shift || fF, this.reduce = FF.reduce || fF, this.reuse = FF.reuse || fF, this.hash = FF.hash || (() => 0), this.strict = !1 !== FF.strict
        }
      }({
        start: !1,
        shift: (FF, LF) => 5 == LF || 6 == LF || 320 == LF ? FF : 321 == LF,
        strict: !1
      }),
      DF = new JF(((FF, LF) => {
        let {
          next: yF
        } = FF;
        (125 == yF || -1 == yF || LF.context) && FF.acceptToken(318)
      }), {
        contextual: !0,
        fallback: !0
      }),
      WF = new JF(((FF, LF) => {
        let yF, {
          next: EF
        } = FF;
        nF.indexOf(EF) > -1 || (47 != EF || 47 != (yF = FF.peek(1)) && 42 != yF) && (125 == EF || 59 == EF || -1 == EF || LF.context || FF.acceptToken(316))
      }), {
        contextual: !0
      }),
      KF = new JF(((FF, LF) => {
        91 != FF.next || LF.context || FF.acceptToken(317)
      }), {
        contextual: !0
      }),
      cF = new JF(((FF, LF) => {
        let {
          next: yF
        } = FF;
        if (43 == yF || 45 == yF) {
          if (FF.advance(), yF == FF.next) {
            FF.advance();
            let yF = !LF.context && LF.canShift(1);
            FF.acceptToken(yF ? 1 : 2)
          }
        } else 63 == yF && 46 == FF.peek(1) && (FF.advance(), FF.advance(), (FF.next < 48 || FF.next > 57) && FF.acceptToken(3))
      }), {
        contextual: !0
      });

    function mF(FF, LF) {
      return FF >= 65 && FF <= 90 || FF >= 97 && FF <= 122 || 95 == FF || FF >= 192 || !LF && FF >= 48 && FF <= 57
    }
    const hF = new JF(((FF, LF) => {
        if (60 != FF.next || !LF.dialectEnabled(0)) return;
        if (FF.advance(), 47 == FF.next) return;
        let yF = 0;
        for (; nF.indexOf(FF.next) > -1;) FF.advance(), yF++;
        if (mF(FF.next, !0)) {
          for (FF.advance(), yF++; mF(FF.next, !1);) FF.advance(), yF++;
          for (; nF.indexOf(FF.next) > -1;) FF.advance(), yF++;
          if (44 == FF.next) return;
          for (let LF = 0;; LF++) {
            if (7 == LF) {
              if (!mF(FF.next, !0)) return;
              break
            }
            if (FF.next != "extends".charCodeAt(LF)) break;
            FF.advance(), yF++
          }
        }
        FF.acceptToken(4, -yF)
      })),
      zF = (0, PF.h)({
        "get set async static": PF.n.modifier,
        "for while do if else switch try catch finally return throw break continue default case defer": PF.n.controlKeyword,
        "in of await yield void typeof delete instanceof as satisfies": PF.n.operatorKeyword,
        "let var const using function class extends": PF.n.definitionKeyword,
        "import export from": PF.n.moduleKeyword,
        "with debugger new": PF.n.keyword,
        TemplateString: PF.n.special(PF.n.string),
        super: PF.n.atom,
        BooleanLiteral: PF.n.bool,
        this: PF.n.self,
        null: PF.n.null,
        Star: PF.n.modifier,
        VariableName: PF.n.variableName,
        "CallExpression/VariableName TaggedTemplateExpression/VariableName": PF.n.function(PF.n.variableName),
        VariableDefinition: PF.n.definition(PF.n.variableName),
        Label: PF.n.labelName,
        PropertyName: PF.n.propertyName,
        PrivatePropertyName: PF.n.special(PF.n.propertyName),
        "CallExpression/MemberExpression/PropertyName": PF.n.function(PF.n.propertyName),
        "FunctionDeclaration/VariableDefinition": PF.n.function(PF.n.definition(PF.n.variableName)),
        "ClassDeclaration/VariableDefinition": PF.n.definition(PF.n.className),
        "NewExpression/VariableName": PF.n.className,
        PropertyDefinition: PF.n.definition(PF.n.propertyName),
        PrivatePropertyDefinition: PF.n.definition(PF.n.special(PF.n.propertyName)),
        UpdateOp: PF.n.updateOperator,
        "LineComment Hashbang": PF.n.lineComment,
        BlockComment: PF.n.blockComment,
        Number: PF.n.number,
        String: PF.n.string,
        Escape: PF.n.escape,
        ArithOp: PF.n.arithmeticOperator,
        LogicOp: PF.n.logicOperator,
        BitOp: PF.n.bitwiseOperator,
        CompareOp: PF.n.compareOperator,
        RegExp: PF.n.regexp,
        Equals: PF.n.definitionOperator,
        Arrow: PF.n.function(PF.n.punctuation),
        ": Spread": PF.n.punctuation,
        "( )": PF.n.paren,
        "[ ]": PF.n.squareBracket,
        "{ }": PF.n.brace,
        "InterpolationStart InterpolationEnd": PF.n.special(PF.n.brace),
        ".": PF.n.derefOperator,
        ", ;": PF.n.separator,
        "@": PF.n.meta,
        TypeName: PF.n.typeName,
        TypeDefinition: PF.n.definition(PF.n.typeName),
        "type enum interface implements namespace module declare": PF.n.definitionKeyword,
        "abstract global Privacy readonly override": PF.n.modifier,
        "is keyof unique infer asserts": PF.n.operatorKeyword,
        JSXAttributeValue: PF.n.attributeValue,
        JSXText: PF.n.content,
        "JSXStartTag JSXStartCloseTag JSXSelfCloseEndTag JSXEndTag": PF.n.angleBracket,
        "JSXIdentifier JSXNameSpacedName": PF.n.tagName,
        "JSXAttribute/JSXIdentifier JSXAttribute/JSXNameSpacedName": PF.n.attributeName,
        "JSXBuiltin/JSXIdentifier": PF.n.standard(PF.n.tagName)
      }),
      BF = {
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
      oF = {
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
      sF = {
        __proto__: null,
        "<": 193
      },
      SF = tF.deserialize({
        version: 14,
        states: "$F|Q%TQlOOO%[QlOOO'_QpOOP(lO`OOO*zQ!0MxO'#CiO+RO#tO'#CjO+aO&jO'#CjO+oO#@ItO'#DaO.QQlO'#DgO.bQlO'#DrO%[QlO'#DzO0fQlO'#ESOOQ!0Lf'#E['#E[O1PQ`O'#EXOOQO'#Ep'#EpOOQO'#Il'#IlO1XQ`O'#GsO1dQ`O'#EoO1iQ`O'#EoO3hQ!0MxO'#JrO6[Q!0MxO'#JsO6uQ`O'#F]O6zQ,UO'#FtOOQ!0Lf'#Ff'#FfO7VO7dO'#FfO9XQMhO'#F|O9`Q`O'#F{OOQ!0Lf'#Js'#JsOOQ!0Lb'#Jr'#JrO9eQ`O'#GwOOQ['#K_'#K_O9pQ`O'#IYO9uQ!0LrO'#IZOOQ['#J`'#J`OOQ['#I_'#I_Q`QlOOQ`QlOOO9}Q!L^O'#DvO:UQlO'#EOO:]QlO'#EQO9kQ`O'#GsO:dQMhO'#CoO:rQ`O'#EnO:}Q`O'#EyO;hQMhO'#FeO;xQ`O'#GsOOQO'#K`'#K`O;}Q`O'#K`O<]Q`O'#G{O<]Q`O'#G|O<]Q`O'#HOO9kQ`O'#HRO=SQ`O'#HUO>kQ`O'#CeO>{Q`O'#HcO?TQ`O'#HiO?TQ`O'#HkO`QlO'#HmO?TQ`O'#HoO?TQ`O'#HrO?YQ`O'#HxO?_Q!0LsO'#IOO%[QlO'#IQO?jQ!0LsO'#ISO?uQ!0LsO'#IUO9uQ!0LrO'#IWO@QQ!0MxO'#CiOASQpO'#DlQOQ`OOO%[QlO'#EQOAjQ`O'#ETO:dQMhO'#EnOAuQ`O'#EnOBQQ!bO'#FeOOQ['#Cg'#CgOOQ!0Lb'#Dq'#DqOOQ!0Lb'#Jv'#JvO%[QlO'#JvOOQO'#Jy'#JyOOQO'#Ih'#IhOCQQpO'#EgOOQ!0Lb'#Ef'#EfOOQ!0Lb'#J}'#J}OC|Q!0MSO'#EgODWQpO'#EWOOQO'#Jx'#JxODlQpO'#JyOEyQpO'#EWODWQpO'#EgPFWO&2DjO'#CbPOOO)CD})CD}OOOO'#I`'#I`OFcO#tO,59UOOQ!0Lh,59U,59UOOOO'#Ia'#IaOFqO&jO,59UOGPQ!L^O'#DcOOOO'#Ic'#IcOGWO#@ItO,59{OOQ!0Lf,59{,59{OGfQlO'#IdOGyQ`O'#JtOIxQ!fO'#JtO+}QlO'#JtOJPQ`O,5:ROJgQ`O'#EpOJtQ`O'#KTOKPQ`O'#KSOKPQ`O'#KSOKXQ`O,5;^OK^Q`O'#KROOQ!0Ln,5:^,5:^OKeQlO,5:^OMcQ!0MxO,5:fONSQ`O,5:nONmQ!0LrO'#KQONtQ`O'#KPO9eQ`O'#KPO! YQ`O'#KPO! bQ`O,5;]O! gQ`O'#KPO!#lQ!fO'#JsOOQ!0Lh'#Ci'#CiO%[QlO'#ESO!$[Q!fO,5:sOOQS'#Jz'#JzOOQO-E<j-E<jO9kQ`O,5=_O!$rQ`O,5=_O!$wQlO,5;ZO!&zQMhO'#EkO!(eQ`O,5;ZO!(jQlO'#DyO!(tQpO,5;dO!(|QpO,5;dO%[QlO,5;dOOQ['#FT'#FTOOQ['#FV'#FVO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eOOQ['#FZ'#FZO!)[QlO,5;tOOQ!0Lf,5;y,5;yOOQ!0Lf,5;z,5;zOOQ!0Lf,5;|,5;|O%[QlO'#IpO!+_Q!0LrO,5<iO%[QlO,5;eO!&zQMhO,5;eO!+|QMhO,5;eO!-nQMhO'#E^O%[QlO,5;wOOQ!0Lf,5;{,5;{O!-uQ,UO'#FjO!.rQ,UO'#KXO!.^Q,UO'#KXO!.yQ,UO'#KXOOQO'#KX'#KXO!/_Q,UO,5<SOOOW,5<`,5<`O!/pQlO'#FvOOOW'#Io'#IoO7VO7dO,5<QO!/wQ,UO'#FxOOQ!0Lf,5<Q,5<QO!0hQ$IUO'#CyOOQ!0Lh'#C}'#C}O!0{O#@ItO'#DRO!1iQMjO,5<eO!1pQ`O,5<hO!3YQ(CWO'#GXO!3jQ`O'#GYO!3oQ`O'#GYO!5_Q(CWO'#G^O!6dQpO'#GbOOQO'#Gn'#GnO!,TQMhO'#GmOOQO'#Gp'#GpO!,TQMhO'#GoO!7VQ$IUO'#JlOOQ!0Lh'#Jl'#JlO!7aQ`O'#JkO!7oQ`O'#JjO!7wQ`O'#CuOOQ!0Lh'#C{'#C{O!8YQ`O'#C}OOQ!0Lh'#DV'#DVOOQ!0Lh'#DX'#DXO!8_Q`O,5<eO1SQ`O'#DZO!,TQMhO'#GPO!,TQMhO'#GRO!8gQ`O'#GTO!8lQ`O'#GUO!3oQ`O'#G[O!,TQMhO'#GaO<]Q`O'#JkO!8qQ`O'#EqO!9`Q`O,5<gOOQ!0Lb'#Cr'#CrO!9hQ`O'#ErO!:bQpO'#EsOOQ!0Lb'#KR'#KRO!:iQ!0LrO'#KaO9uQ!0LrO,5=cO`QlO,5>tOOQ['#Jh'#JhOOQ[,5>u,5>uOOQ[-E<]-E<]O!<hQ!0MxO,5:bO!:]QpO,5:`O!?RQ!0MxO,5:jO%[QlO,5:jO!AiQ!0MxO,5:lOOQO,5@z,5@zO!BYQMhO,5=_O!BhQ!0LrO'#JiO9`Q`O'#JiO!ByQ!0LrO,59ZO!CUQpO,59ZO!C^QMhO,59ZO:dQMhO,59ZO!CiQ`O,5;ZO!CqQ`O'#HbO!DVQ`O'#KdO%[QlO,5;}O!:]QpO,5<PO!D_Q`O,5=zO!DdQ`O,5=zO!DiQ`O,5=zO!DwQ`O,5=zO9uQ!0LrO,5=zO<]Q`O,5=jOOQO'#Cy'#CyO!EOQpO,5=gO!EWQMhO,5=hO!EcQ`O,5=jO!EhQ!bO,5=mO!EpQ`O'#K`O?YQ`O'#HWO9kQ`O'#HYO!EuQ`O'#HYO:dQMhO'#H[O!EzQ`O'#H[OOQ[,5=p,5=pO!FPQ`O'#H]O!FbQ`O'#CoO!FgQ`O,59PO!FqQ`O,59PO!HvQlO,59POOQ[,59P,59PO!IWQ!0LrO,59PO%[QlO,59PO!KcQlO'#HeOOQ['#Hf'#HfOOQ['#Hg'#HgO`QlO,5=}O!KyQ`O,5=}O`QlO,5>TO`QlO,5>VO!LOQ`O,5>XO`QlO,5>ZO!LTQ`O,5>^O!LYQlO,5>dOOQ[,5>j,5>jO%[QlO,5>jO9uQ!0LrO,5>lOOQ[,5>n,5>nO#!dQ`O,5>nOOQ[,5>p,5>pO#!dQ`O,5>pOOQ[,5>r,5>rO##QQpO'#D_O%[QlO'#JvO##sQpO'#JvO##}QpO'#DmO#$`QpO'#DmO#&qQlO'#DmO#&xQ`O'#JuO#'QQ`O,5:WO#'VQ`O'#EtO#'eQ`O'#KUO#'mQ`O,5;_O#'rQpO'#DmO#(PQpO'#EVOOQ!0Lf,5:o,5:oO%[QlO,5:oO#(WQ`O,5:oO?YQ`O,5;YO!CUQpO,5;YO!C^QMhO,5;YO:dQMhO,5;YO#(`Q`O,5@bO#(eQ07dO,5:sOOQO-E<f-E<fO#)kQ!0MSO,5;RODWQpO,5:rO#)uQpO,5:rODWQpO,5;RO!ByQ!0LrO,5:rOOQ!0Lb'#Ej'#EjOOQO,5;R,5;RO%[QlO,5;RO#*SQ!0LrO,5;RO#*_Q!0LrO,5;RO!CUQpO,5:rOOQO,5;X,5;XO#*mQ!0LrO,5;RPOOO'#I^'#I^P#+RO&2DjO,58|POOO,58|,58|OOOO-E<^-E<^OOQ!0Lh1G.p1G.pOOOO-E<_-E<_OOOO,59},59}O#+^Q!bO,59}OOOO-E<a-E<aOOQ!0Lf1G/g1G/gO#+cQ!fO,5?OO+}QlO,5?OOOQO,5?U,5?UO#+mQlO'#IdOOQO-E<b-E<bO#+zQ`O,5@`O#,SQ!fO,5@`O#,ZQ`O,5@nOOQ!0Lf1G/m1G/mO%[QlO,5@oO#,cQ`O'#IjOOQO-E<h-E<hO#,ZQ`O,5@nOOQ!0Lb1G0x1G0xOOQ!0Ln1G/x1G/xOOQ!0Ln1G0Y1G0YO%[QlO,5@lO#,wQ!0LrO,5@lO#-YQ!0LrO,5@lO#-aQ`O,5@kO9eQ`O,5@kO#-iQ`O,5@kO#-wQ`O'#ImO#-aQ`O,5@kOOQ!0Lb1G0w1G0wO!(tQpO,5:uO!)PQpO,5:uOOQS,5:w,5:wO#.iQdO,5:wO#.qQMhO1G2yO9kQ`O1G2yOOQ!0Lf1G0u1G0uO#/PQ!0MxO1G0uO#0UQ!0MvO,5;VOOQ!0Lh'#GW'#GWO#0rQ!0MzO'#JlO!$wQlO1G0uO#2}Q!fO'#JwO%[QlO'#JwO#3XQ`O,5:eOOQ!0Lh'#D_'#D_OOQ!0Lf1G1O1G1OO%[QlO1G1OOOQ!0Lf1G1f1G1fO#3^Q`O1G1OO#5rQ!0MxO1G1PO#5yQ!0MxO1G1PO#8aQ!0MxO1G1PO#8hQ!0MxO1G1PO#;OQ!0MxO1G1PO#=fQ!0MxO1G1PO#=mQ!0MxO1G1PO#=tQ!0MxO1G1PO#@[Q!0MxO1G1PO#@cQ!0MxO1G1PO#BpQ?MtO'#CiO#DkQ?MtO1G1`O#DrQ?MtO'#JsO#EVQ!0MxO,5?[OOQ!0Lb-E<n-E<nO#GdQ!0MxO1G1PO#HaQ!0MzO1G1POOQ!0Lf1G1P1G1PO#IdQMjO'#J|O#InQ`O,5:xO#IsQ!0MxO1G1cO#JgQ,UO,5<WO#JoQ,UO,5<XO#JwQ,UO'#FoO#K`Q`O'#FnOOQO'#KY'#KYOOQO'#In'#InO#KeQ,UO1G1nOOQ!0Lf1G1n1G1nOOOW1G1y1G1yO#KvQ?MtO'#JrO#LQQ`O,5<bO!)[QlO,5<bOOOW-E<m-E<mOOQ!0Lf1G1l1G1lO#LVQpO'#KXOOQ!0Lf,5<d,5<dO#L_QpO,5<dO#LdQMhO'#DTOOOO'#Ib'#IbO#LkO#@ItO,59mOOQ!0Lh,59m,59mO%[QlO1G2PO!8lQ`O'#IrO#LvQ`O,5<zOOQ!0Lh,5<w,5<wO!,TQMhO'#IuO#MdQMjO,5=XO!,TQMhO'#IwO#NVQMjO,5=ZO!&zQMhO,5=]OOQO1G2S1G2SO#NaQ!dO'#CrO#NtQ(CWO'#ErO$ |QpO'#GbO$!dQ!dO,5<sO$!kQ`O'#K[O9eQ`O'#K[O$!yQ`O,5<uO$#aQ!dO'#C{O!,TQMhO,5<tO$#kQ`O'#GZO$$PQ`O,5<tO$$UQ!dO'#GWO$$cQ!dO'#K]O$$mQ`O'#K]O!&zQMhO'#K]O$$rQ`O,5<xO$$wQlO'#JvO$%RQpO'#GcO#$`QpO'#GcO$%dQ`O'#GgO!3oQ`O'#GkO$%iQ!0LrO'#ItO$%tQpO,5<|OOQ!0Lp,5<|,5<|O$%{QpO'#GcO$&YQpO'#GdO$&kQpO'#GdO$&pQMjO,5=XO$'QQMjO,5=ZOOQ!0Lh,5=^,5=^O!,TQMhO,5@VO!,TQMhO,5@VO$'bQ`O'#IyO$'vQ`O,5@UO$(OQ`O,59aOOQ!0Lh,59i,59iO$(TQ`O,5@VO$)TQ$IYO,59uOOQ!0Lh'#Jp'#JpO$)vQMjO,5<kO$*iQMjO,5<mO@zQ`O,5<oOOQ!0Lh,5<p,5<pO$*sQ`O,5<vO$*xQMjO,5<{O$+YQ`O'#KPO!$wQlO1G2RO$+_Q`O1G2RO9eQ`O'#KSO9eQ`O'#EtO%[QlO'#EtO9eQ`O'#I{O$+dQ!0LrO,5@{OOQ[1G2}1G2}OOQ[1G4`1G4`OOQ!0Lf1G/|1G/|OOQ!0Lf1G/z1G/zO$-fQ!0MxO1G0UOOQ[1G2y1G2yO!&zQMhO1G2yO%[QlO1G2yO#.tQ`O1G2yO$/jQMhO'#EkOOQ!0Lb,5@T,5@TO$/wQ!0LrO,5@TOOQ[1G.u1G.uO!ByQ!0LrO1G.uO!CUQpO1G.uO!C^QMhO1G.uO$0YQ`O1G0uO$0_Q`O'#CiO$0jQ`O'#KeO$0rQ`O,5=|O$0wQ`O'#KeO$0|Q`O'#KeO$1[Q`O'#JRO$1jQ`O,5AOO$1rQ!fO1G1iOOQ!0Lf1G1k1G1kO9kQ`O1G3fO@zQ`O1G3fO$1yQ`O1G3fO$2OQ`O1G3fO!DiQ`O1G3fO9uQ!0LrO1G3fOOQ[1G3f1G3fO!EcQ`O1G3UO!&zQMhO1G3RO$2TQ`O1G3ROOQ[1G3S1G3SO!&zQMhO1G3SO$2YQ`O1G3SO$2bQpO'#HQOOQ[1G3U1G3UO!6_QpO'#I}O!EhQ!bO1G3XOOQ[1G3X1G3XOOQ[,5=r,5=rO$2jQMhO,5=tO9kQ`O,5=tO$%dQ`O,5=vO9`Q`O,5=vO!CUQpO,5=vO!C^QMhO,5=vO:dQMhO,5=vO$2xQ`O'#KcO$3TQ`O,5=wOOQ[1G.k1G.kO$3YQ!0LrO1G.kO@zQ`O1G.kO$3eQ`O1G.kO9uQ!0LrO1G.kO$5mQ!fO,5AQO$5zQ`O,5AQO9eQ`O,5AQO$6VQlO,5>PO$6^Q`O,5>POOQ[1G3i1G3iO`QlO1G3iOOQ[1G3o1G3oOOQ[1G3q1G3qO?TQ`O1G3sO$6cQlO1G3uO$:gQlO'#HtOOQ[1G3x1G3xO$:tQ`O'#HzO?YQ`O'#H|OOQ[1G4O1G4OO$:|QlO1G4OO9uQ!0LrO1G4UOOQ[1G4W1G4WOOQ!0Lb'#G_'#G_O9uQ!0LrO1G4YO9uQ!0LrO1G4[O$?TQ`O,5@bO!)[QlO,5;`O9eQ`O,5;`O?YQ`O,5:XO!)[QlO,5:XO!CUQpO,5:XO$?YQ?MtO,5:XOOQO,5;`,5;`O$?dQpO'#IeO$?zQ`O,5@aOOQ!0Lf1G/r1G/rO$@SQpO'#IkO$@^Q`O,5@pOOQ!0Lb1G0y1G0yO#$`QpO,5:XOOQO'#Ig'#IgO$@fQpO,5:qOOQ!0Ln,5:q,5:qO#(ZQ`O1G0ZOOQ!0Lf1G0Z1G0ZO%[QlO1G0ZOOQ!0Lf1G0t1G0tO?YQ`O1G0tO!CUQpO1G0tO!C^QMhO1G0tOOQ!0Lb1G5|1G5|O!ByQ!0LrO1G0^OOQO1G0m1G0mO%[QlO1G0mO$@mQ!0LrO1G0mO$@xQ!0LrO1G0mO!CUQpO1G0^ODWQpO1G0^O$AWQ!0LrO1G0mOOQO1G0^1G0^O$AlQ!0MxO1G0mPOOO-E<[-E<[POOO1G.h1G.hOOOO1G/i1G/iO$AvQ!bO,5<iO$BOQ!fO1G4jOOQO1G4p1G4pO%[QlO,5?OO$BYQ`O1G5zO$BbQ`O1G6YO$BjQ!fO1G6ZO9eQ`O,5?UO$BtQ!0MxO1G6WO%[QlO1G6WO$CUQ!0LrO1G6WO$CgQ`O1G6VO$CgQ`O1G6VO9eQ`O1G6VO$CoQ`O,5?XO9eQ`O,5?XOOQO,5?X,5?XO$DTQ`O,5?XO$+YQ`O,5?XOOQO-E<k-E<kOOQS1G0a1G0aOOQS1G0c1G0cO#.lQ`O1G0cOOQ[7+(e7+(eO!&zQMhO7+(eO%[QlO7+(eO$DcQ`O7+(eO$DnQMhO7+(eO$D|Q!0MzO,5=XO$GXQ!0MzO,5=ZO$IdQ!0MzO,5=XO$KuQ!0MzO,5=ZO$NWQ!0MzO,59uO%!]Q!0MzO,5<kO%$hQ!0MzO,5<mO%&sQ!0MzO,5<{OOQ!0Lf7+&a7+&aO%)UQ!0MxO7+&aO%)xQlO'#IfO%*VQ`O,5@cO%*_Q!fO,5@cOOQ!0Lf1G0P1G0PO%*iQ`O7+&jOOQ!0Lf7+&j7+&jO%*nQ?MtO,5:fO%[QlO7+&zO%*xQ?MtO,5:bO%+VQ?MtO,5:jO%+aQ?MtO,5:lO%+kQMhO'#IiO%+uQ`O,5@hOOQ!0Lh1G0d1G0dOOQO1G1r1G1rOOQO1G1s1G1sO%+}Q!jO,5<ZO!)[QlO,5<YOOQO-E<l-E<lOOQ!0Lf7+'Y7+'YOOOW7+'e7+'eOOOW1G1|1G1|O%,YQ`O1G1|OOQ!0Lf1G2O1G2OOOOO,59o,59oO%,_Q!dO,59oOOOO-E<`-E<`OOQ!0Lh1G/X1G/XO%,fQ!0MxO7+'kOOQ!0Lh,5?^,5?^O%-YQMhO1G2fP%-aQ`O'#IrPOQ!0Lh-E<p-E<pO%-}QMjO,5?aOOQ!0Lh-E<s-E<sO%.pQMjO,5?cOOQ!0Lh-E<u-E<uO%.zQ!dO1G2wO%/RQ!dO'#CrO%/iQMhO'#KSO$$wQlO'#JvOOQ!0Lh1G2_1G2_O%/sQ`O'#IqO%0[Q`O,5@vO%0[Q`O,5@vO%0dQ`O,5@vO%0oQ`O,5@vOOQO1G2a1G2aO%0}QMjO1G2`O$+YQ`O'#K[O!,TQMhO1G2`O%1_Q(CWO'#IsO%1lQ`O,5@wO!&zQMhO,5@wO%1tQ!dO,5@wOOQ!0Lh1G2d1G2dO%4UQ!fO'#CiO%4`Q`O,5=POOQ!0Lb,5<},5<}O%4hQpO,5<}OOQ!0Lb,5=O,5=OOCwQ`O,5<}O%4sQpO,5<}OOQ!0Lb,5=R,5=RO$+YQ`O,5=VOOQO,5?`,5?`OOQO-E<r-E<rOOQ!0Lp1G2h1G2hO#$`QpO,5<}O$$wQlO,5=PO%5RQ`O,5=OO%5^QpO,5=OO!,TQMhO'#IuO%6WQMjO1G2sO!,TQMhO'#IwO%6yQMjO1G2uO%7TQMjO1G5qO%7_QMjO1G5qOOQO,5?e,5?eOOQO-E<w-E<wOOQO1G.{1G.{O!,TQMhO1G5qO!,TQMhO1G5qO!:]QpO,59wO%[QlO,59wOOQ!0Lh,5<j,5<jO%7lQ`O1G2ZO!,TQMhO1G2bO%7qQ!0MxO7+'mOOQ!0Lf7+'m7+'mO!$wQlO7+'mO%8eQ`O,5;`OOQ!0Lb,5?g,5?gOOQ!0Lb-E<y-E<yO%8jQ!dO'#K^O#(ZQ`O7+(eO4UQ!fO7+(eO$DfQ`O7+(eO%8tQ!0MvO'#CiO%9XQ!0MvO,5=SO%9lQ`O,5=SO%9tQ`O,5=SOOQ!0Lb1G5o1G5oOOQ[7+$a7+$aO!ByQ!0LrO7+$aO!CUQpO7+$aO!$wQlO7+&aO%9yQ`O'#JQO%:bQ`O,5APOOQO1G3h1G3hO9kQ`O,5APO%:bQ`O,5APO%:jQ`O,5APOOQO,5?m,5?mOOQO-E=P-E=POOQ!0Lf7+'T7+'TO%:oQ`O7+)QO9uQ!0LrO7+)QO9kQ`O7+)QO@zQ`O7+)QO%:tQ`O7+)QOOQ[7+)Q7+)QOOQ[7+(p7+(pO%:yQ!0MvO7+(mO!&zQMhO7+(mO!E^Q`O7+(nOOQ[7+(n7+(nO!&zQMhO7+(nO%;TQ`O'#KbO%;`Q`O,5=lOOQO,5?i,5?iOOQO-E<{-E<{OOQ[7+(s7+(sO%<rQpO'#HZOOQ[1G3`1G3`O!&zQMhO1G3`O%[QlO1G3`O%<yQ`O1G3`O%=UQMhO1G3`O9uQ!0LrO1G3bO$%dQ`O1G3bO9`Q`O1G3bO!CUQpO1G3bO!C^QMhO1G3bO%=dQ`O'#JPO%=xQ`O,5@}O%>QQpO,5@}OOQ!0Lb1G3c1G3cOOQ[7+$V7+$VO@zQ`O7+$VO9uQ!0LrO7+$VO%>]Q`O7+$VO%[QlO1G6lO%[QlO1G6mO%>bQ!0LrO1G6lO%>lQlO1G3kO%>sQ`O1G3kO%>xQlO1G3kOOQ[7+)T7+)TO9uQ!0LrO7+)_O`QlO7+)aOOQ['#Kh'#KhOOQ['#JS'#JSO%?PQlO,5>`OOQ[,5>`,5>`O%[QlO'#HuO%?^Q`O'#HwOOQ[,5>f,5>fO9eQ`O,5>fOOQ[,5>h,5>hOOQ[7+)j7+)jOOQ[7+)p7+)pOOQ[7+)t7+)tOOQ[7+)v7+)vO%?cQpO1G5|O%?}Q?MtO1G0zO%@XQ`O1G0zOOQO1G/s1G/sO%@dQ?MtO1G/sO?YQ`O1G/sO!)[QlO'#DmOOQO,5?P,5?POOQO-E<c-E<cOOQO,5?V,5?VOOQO-E<i-E<iO!CUQpO1G/sOOQO-E<e-E<eOOQ!0Ln1G0]1G0]OOQ!0Lf7+%u7+%uO#(ZQ`O7+%uOOQ!0Lf7+&`7+&`O?YQ`O7+&`O!CUQpO7+&`OOQO7+%x7+%xO$AlQ!0MxO7+&XOOQO7+&X7+&XO%[QlO7+&XO%@nQ!0LrO7+&XO!ByQ!0LrO7+%xO!CUQpO7+%xO%@yQ!0LrO7+&XO%AXQ!0MxO7++rO%[QlO7++rO%AiQ`O7++qO%AiQ`O7++qOOQO1G4s1G4sO9eQ`O1G4sO%AqQ`O1G4sOOQS7+%}7+%}O#(ZQ`O<<LPO4UQ!fO<<LPO%BPQ`O<<LPOOQ[<<LP<<LPO!&zQMhO<<LPO%[QlO<<LPO%BXQ`O<<LPO%BdQ!0MzO,5?aO%DoQ!0MzO,5?cO%FzQ!0MzO1G2`O%I]Q!0MzO1G2sO%KhQ!0MzO1G2uO%MsQ!fO,5?QO%[QlO,5?QOOQO-E<d-E<dO%M}Q`O1G5}OOQ!0Lf<<JU<<JUO%NVQ?MtO1G0uO&!^Q?MtO1G1PO&!eQ?MtO1G1PO&$fQ?MtO1G1PO&$mQ?MtO1G1PO&&nQ?MtO1G1PO&(oQ?MtO1G1PO&(vQ?MtO1G1PO&(}Q?MtO1G1PO&+OQ?MtO1G1PO&+VQ?MtO1G1PO&+^Q!0MxO<<JfO&-UQ?MtO1G1PO&.RQ?MvO1G1PO&/UQ?MvO'#JlO&1[Q?MtO1G1cO&1iQ?MtO1G0UO&1sQMjO,5?TOOQO-E<g-E<gO!)[QlO'#FqOOQO'#KZ'#KZOOQO1G1u1G1uO&1}Q`O1G1tO&2SQ?MtO,5?[OOOW7+'h7+'hOOOO1G/Z1G/ZO&2^Q!dO1G4xOOQ!0Lh7+(Q7+(QP!&zQMhO,5?^O!,TQMhO7+(cO&2eQ`O,5?]O9eQ`O,5?]O$+YQ`O,5?]OOQO-E<o-E<oO&2sQ`O1G6bO&2sQ`O1G6bO&2{Q`O1G6bO&3WQMjO7+'zO&3hQ!dO,5?_O&3rQ`O,5?_O!&zQMhO,5?_OOQO-E<q-E<qO&3wQ!dO1G6cO&4RQ`O1G6cO&4ZQ`O1G2kO!&zQMhO1G2kOOQ!0Lb1G2i1G2iOOQ!0Lb1G2j1G2jO%4hQpO1G2iO!CUQpO1G2iOCwQ`O1G2iOOQ!0Lb1G2q1G2qO&4`QpO1G2iO&4nQ`O1G2kO$+YQ`O1G2jOCwQ`O1G2jO$$wQlO1G2kO&4vQ`O1G2jO&5jQMjO,5?aOOQ!0Lh-E<t-E<tO&6]QMjO,5?cOOQ!0Lh-E<v-E<vO!,TQMhO7++]O&6gQMjO7++]O&6qQMjO7++]OOQ!0Lh1G/c1G/cO&7OQ`O1G/cOOQ!0Lh7+'u7+'uO&7TQMjO7+'|O&7eQ!0MxO<<KXOOQ!0Lf<<KX<<KXO&8XQ`O1G0zO!&zQMhO'#IzO&8^Q`O,5@xO&:`Q!fO<<LPO!&zQMhO1G2nO&:gQ!0LrO1G2nOOQ[<<G{<<G{O!ByQ!0LrO<<G{O&:xQ!0MxO<<I{OOQ!0Lf<<I{<<I{OOQO,5?l,5?lO&;lQ`O,5?lO&;qQ`O,5?lOOQO-E=O-E=OO&<PQ`O1G6kO&<PQ`O1G6kO9kQ`O1G6kO@zQ`O<<LlOOQ[<<Ll<<LlO&<XQ`O<<LlO9uQ!0LrO<<LlO9kQ`O<<LlOOQ[<<LX<<LXO%:yQ!0MvO<<LXOOQ[<<LY<<LYO!E^Q`O<<LYO&<^QpO'#I|O&<iQ`O,5@|O!)[QlO,5@|OOQ[1G3W1G3WOOQO'#JO'#JOO9uQ!0LrO'#JOO&<qQpO,5=uOOQ[,5=u,5=uO&<xQpO'#EgO&=PQpO'#GeO&=UQ`O7+(zO&=ZQ`O7+(zOOQ[7+(z7+(zO!&zQMhO7+(zO%[QlO7+(zO&=cQ`O7+(zOOQ[7+(|7+(|O9uQ!0LrO7+(|O$%dQ`O7+(|O9`Q`O7+(|O!CUQpO7+(|O&=nQ`O,5?kOOQO-E<}-E<}OOQO'#H^'#H^O&=yQ`O1G6iO9uQ!0LrO<<GqOOQ[<<Gq<<GqO@zQ`O<<GqO&>RQ`O7+,WO&>WQ`O7+,XO%[QlO7+,WO%[QlO7+,XOOQ[7+)V7+)VO&>]Q`O7+)VO&>bQlO7+)VO&>iQ`O7+)VOOQ[<<Ly<<LyOOQ[<<L{<<L{OOQ[-E=Q-E=QOOQ[1G3z1G3zO&>nQ`O,5>aOOQ[,5>c,5>cO&>sQ`O1G4QO9eQ`O7+&fO!)[QlO7+&fOOQO7+%_7+%_O&>xQ?MtO1G6ZO?YQ`O7+%_OOQ!0Lf<<Ia<<IaOOQ!0Lf<<Iz<<IzO?YQ`O<<IzOOQO<<Is<<IsO$AlQ!0MxO<<IsO%[QlO<<IsOOQO<<Id<<IdO!ByQ!0LrO<<IdO&?SQ!0LrO<<IsO&?_Q!0MxO<= ^O&?oQ`O<= ]OOQO7+*_7+*_O9eQ`O7+*_OOQ[ANAkANAkO&?wQ!fOANAkO!&zQMhOANAkO#(ZQ`OANAkO4UQ!fOANAkO&@OQ`OANAkO%[QlOANAkO&@WQ!0MzO7+'zO&BiQ!0MzO,5?aO&DtQ!0MzO,5?cO&GPQ!0MzO7+'|O&IbQ!fO1G4lO&IlQ?MtO7+&aO&KpQ?MvO,5=XO&MwQ?MvO,5=ZO&NXQ?MvO,5=XO&NiQ?MvO,5=ZO&NyQ?MvO,59uO'#PQ?MvO,5<kO'%SQ?MvO,5<mO''hQ?MvO,5<{O')^Q?MtO7+'kO')kQ?MtO7+'mO')xQ`O,5<]OOQO7+'`7+'`OOQ!0Lh7+*d7+*dO')}QMjO<<K}OOQO1G4w1G4wO'*UQ`O1G4wO'*aQ`O1G4wO'*oQ`O7++|O'*oQ`O7++|O!&zQMhO1G4yO'*wQ!dO1G4yO'+RQ`O7++}O'+ZQ`O7+(VO'+fQ!dO7+(VOOQ!0Lb7+(T7+(TOOQ!0Lb7+(U7+(UO!CUQpO7+(TOCwQ`O7+(TO'+pQ`O7+(VO!&zQMhO7+(VO$+YQ`O7+(UO'+uQ`O7+(VOCwQ`O7+(UO'+}QMjO<<NwO!,TQMhO<<NwOOQ!0Lh7+$}7+$}O',XQ!dO,5?fOOQO-E<x-E<xO',cQ!0MvO7+(YO!&zQMhO7+(YOOQ[AN=gAN=gO9kQ`O1G5WOOQO1G5W1G5WO',sQ`O1G5WO',xQ`O7+,VO',xQ`O7+,VO9uQ!0LrOANBWO@zQ`OANBWOOQ[ANBWANBWO'-QQ`OANBWOOQ[ANAsANAsOOQ[ANAtANAtO'-VQ`O,5?hOOQO-E<z-E<zO'-bQ?MtO1G6hOOQO,5?j,5?jOOQO-E<|-E<|OOQ[1G3a1G3aO'-lQ`O,5=POOQ[<<Lf<<LfO!&zQMhO<<LfO&=UQ`O<<LfO'-qQ`O<<LfO%[QlO<<LfOOQ[<<Lh<<LhO9uQ!0LrO<<LhO$%dQ`O<<LhO9`Q`O<<LhO'-yQpO1G5VO'.UQ`O7+,TOOQ[AN=]AN=]O9uQ!0LrOAN=]OOQ[<= r<= rOOQ[<= s<= sO'.^Q`O<= rO'.cQ`O<= sOOQ[<<Lq<<LqO'.hQ`O<<LqO'.mQlO<<LqOOQ[1G3{1G3{O?YQ`O7+)lO'.tQ`O<<JQO'/PQ?MtO<<JQOOQO<<Hy<<HyOOQ!0LfAN?fAN?fOOQOAN?_AN?_O$AlQ!0MxOAN?_OOQOAN?OAN?OO%[QlOAN?_OOQO<<My<<MyOOQ[G27VG27VO!&zQMhOG27VO#(ZQ`OG27VO'/ZQ!fOG27VO4UQ!fOG27VO'/bQ`OG27VO'/jQ?MtO<<JfO'/wQ?MvO1G2`O'1mQ?MvO,5?aO'3pQ?MvO,5?cO'5sQ?MvO1G2sO'7vQ?MvO1G2uO'9yQ?MtO<<KXO':WQ?MtO<<I{OOQO1G1w1G1wO!,TQMhOANAiOOQO7+*c7+*cO':eQ`O7+*cO':pQ`O<= hO':xQ!dO7+*eOOQ!0Lb<<Kq<<KqO$+YQ`O<<KqOCwQ`O<<KqO';SQ`O<<KqO!&zQMhO<<KqOOQ!0Lb<<Ko<<KoO!CUQpO<<KoO';_Q!dO<<KqOOQ!0Lb<<Kp<<KpO';iQ`O<<KqO!&zQMhO<<KqO$+YQ`O<<KpO';nQMjOANDcO';xQ!0MvO<<KtOOQO7+*r7+*rO9kQ`O7+*rO'<YQ`O<= qOOQ[G27rG27rO9uQ!0LrOG27rO@zQ`OG27rO!)[QlO1G5SO'<bQ`O7+,SO'<jQ`O1G2kO&=UQ`OANBQOOQ[ANBQANBQO!&zQMhOANBQO'<oQ`OANBQOOQ[ANBSANBSO9uQ!0LrOANBSO$%dQ`OANBSOOQO'#H_'#H_OOQO7+*q7+*qOOQ[G22wG22wOOQ[ANE^ANE^OOQ[ANE_ANE_OOQ[ANB]ANB]O'<wQ`OANB]OOQ[<<MW<<MWO!)[QlOAN?lOOQOG24yG24yO$AlQ!0MxOG24yO#(ZQ`OLD,qOOQ[LD,qLD,qO!&zQMhOLD,qO'<|Q!fOLD,qO'=TQ?MvO7+'zO'>yQ?MvO,5?aO'@|Q?MvO,5?cO'CPQ?MvO7+'|O'DuQMjOG27TOOQO<<M}<<M}OOQ!0LbANA]ANA]O$+YQ`OANA]OCwQ`OANA]O'EVQ!dOANA]OOQ!0LbANAZANAZO'E^Q`OANA]O!&zQMhOANA]O'EiQ!dOANA]OOQ!0LbANA[ANA[OOQO<<N^<<N^OOQ[LD-^LD-^O9uQ!0LrOLD-^O'EsQ?MtO7+*nOOQO'#Gf'#GfOOQ[G27lG27lO&=UQ`OG27lO!&zQMhOG27lOOQ[G27nG27nO9uQ!0LrOG27nOOQ[G27wG27wO'E}Q?MtOG25WOOQOLD*eLD*eOOQ[!$(!]!$(!]O#(ZQ`O!$(!]O!&zQMhO!$(!]O'FXQ!0MzOG27TOOQ!0LbG26wG26wO$+YQ`OG26wO'HjQ`OG26wOCwQ`OG26wO'HuQ!dOG26wO!&zQMhOG26wOOQ[!$(!x!$(!xOOQ[LD-WLD-WO&=UQ`OLD-WOOQ[LD-YLD-YOOQ[!)9Ew!)9EwO#(ZQ`O!)9EwOOQ!0LbLD,cLD,cO$+YQ`OLD,cOCwQ`OLD,cO'H|Q`OLD,cO'IXQ!dOLD,cOOQ[!$(!r!$(!rOOQ[!.K;c!.K;cO'I`Q?MvOG27TOOQ!0Lb!$( }!$( }O$+YQ`O!$( }OCwQ`O!$( }O'KUQ`O!$( }OOQ!0Lb!)9Ei!)9EiO$+YQ`O!)9EiOCwQ`O!)9EiOOQ!0Lb!.K;T!.K;TO$+YQ`O!.K;TOOQ!0Lb!4/0o!4/0oO!)[QlO'#DzO1PQ`O'#EXO'KaQ!fO'#JrO'KhQ!L^O'#DvO'KoQlO'#EOO'KvQ!fO'#CiO'N^Q!fO'#CiO!)[QlO'#EQO'NnQlO,5;ZO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO'#IpO(!qQ`O,5<iO!)[QlO,5;eO(!yQMhO,5;eO($dQMhO,5;eO!)[QlO,5;wO!&zQMhO'#GmO(!yQMhO'#GmO!&zQMhO'#GoO(!yQMhO'#GoO1SQ`O'#DZO1SQ`O'#DZO!&zQMhO'#GPO(!yQMhO'#GPO!&zQMhO'#GRO(!yQMhO'#GRO!&zQMhO'#GaO(!yQMhO'#GaO!)[QlO,5:jO($kQpO'#D_O($uQpO'#JvO!)[QlO,5@oO'NnQlO1G0uO(%PQ?MtO'#CiO!)[QlO1G2PO!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO(%ZQ!dO'#CrO!&zQMhO,5<tO(!yQMhO,5<tO'NnQlO1G2RO!)[QlO7+&zO!&zQMhO1G2`O(!yQMhO1G2`O!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO!&zQMhO1G2bO(!yQMhO1G2bO'NnQlO7+'mO'NnQlO7+&aO!&zQMhOANAiO(!yQMhOANAiO(%nQ`O'#EoO(%sQ`O'#EoO(%{Q`O'#F]O(&QQ`O'#EyO(&VQ`O'#KTO(&bQ`O'#KRO(&mQ`O,5;ZO(&rQMjO,5<eO(&yQ`O'#GYO('OQ`O'#GYO('TQ`O,5<eO(']Q`O,5<gO('eQ`O,5;ZO('mQ?MtO1G1`O('tQ`O,5<tO('yQ`O,5<tO((OQ`O,5<vO((TQ`O,5<vO((YQ`O1G2RO((_Q`O1G0uO((dQMjO<<K}O((kQMjO<<K}O((rQMhO'#F|O9`Q`O'#F{OAuQ`O'#EnO!)[QlO,5;tO!3oQ`O'#GYO!3oQ`O'#GYO!3oQ`O'#G[O!3oQ`O'#G[O!,TQMhO7+(cO!,TQMhO7+(cO%.zQ!dO1G2wO%.zQ!dO1G2wO!&zQMhO,5=]O!&zQMhO,5=]",
        stateData: "()x~O'|OS'}OSTOS(ORQ~OPYOQYOSfOY!VOaqOdzOeyOl!POpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!uwO!xxO!|]O$W|O$niO%h}O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO&W!WO&^!XO&`!YO&b!ZO&d![O&g!]O&m!^O&s!_O&u!`O&w!aO&y!bO&{!cO(TSO(VTO(YUO(aVO(o[O~OWtO~P`OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa!wOs!nO!S!oO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!xO#W!pO#X!pO#[!zO#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O(O!{O~OP]XR]X[]Xa]Xj]Xr]X!Q]X!S]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X'z]X(a]X(r]X(y]X(z]X~O!g%RX~P(qO_!}O(V#PO(W!}O(X#PO~O_#QO(X#PO(Y#PO(Z#QO~Ox#SO!U#TO(b#TO(c#VO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T<ZO(VTO(YUO(aVO(o[O~O![#ZO!]#WO!Y(hP!Y(vP~P+}O!^#cO~P`OPYOQYOSfOd!jOe!iOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(VTO(YUO(aVO(o[O~Op#mO![#iO!|]O#i#lO#j#iO(T<[O!k(sP~P.iO!l#oO(T#nO~O!x#sO!|]O%h#tO~O#k#uO~O!g#vO#k#uO~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!]$_O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa(fX'z(fX'w(fX!k(fX!Y(fX!_(fX%i(fX!g(fX~P1qO#S$dO#`$eO$Q$eOP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX!_(gX%i(gX~Oa(gX'z(gX'w(gX!Y(gX!k(gXv(gX!g(gX~P4UO#`$eO~O$]$hO$_$gO$f$mO~OSfO!_$nO$i$oO$k$qO~Oh%VOj%dOk%dOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T$sO(VTO(YUO(a$uO(y$}O(z%POg(^P~Ol%[O~P7eO!l%eO~O!S%hO!_%iO(T%gO~O!g%mO~Oa%nO'z%nO~O!Q%rO~P%[O(U!lO~P%[O%n%vO~P%[Oh%VO!l%eO(T%gO(U!lO~Oe%}O!l%eO(T%gO~Oj$RO~O!_&PO(T%gO(U!lO(VTO(YUO`)WP~O!Q&SO!l&RO%j&VO&T&WO~P;SO!x#sO~O%s&YO!S)SX!_)SX(T)SX~O(T&ZO~Ol!PO!u&`O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO~Od&eOe&dO!x&bO%h&cO%{&aO~P<bOd&hOeyOl!PO!_&gO!u&`O!xxO!|]O%h}O%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO~Ob&kO#`&nO%j&iO(U!lO~P=gO!l&oO!u&sO~O!l#oO~O!_XO~Oa%nO'x&{O'z%nO~Oa%nO'x'OO'z%nO~Oa%nO'x'QO'z%nO~O'w]X!Y]Xv]X!k]X&[]X!_]X%i]X!g]X~P(qO!b'_O!c'WO!d'WO(U!lO(VTO(YUO~Os'UO!S'TO!['XO(e'SO!^(iP!^(xP~P@nOn'bO!_'`O(T%gO~Oe'gO!l%eO(T%gO~O!Q&SO!l&RO~Os!nO!S!oO!|<VO#T!pO#U!pO#W!pO#X!pO(U!lO(VTO(YUO(e!mO(o!sO~O!b'mO!c'lO!d'lO#V!pO#['nO#]'nO~PBYOa%nOh%VO!g#vO!l%eO'z%nO(r'pO~O!p'tO#`'rO~PChOs!nO!S!oO(VTO(YUO(e!mO(o!sO~O!_XOs(mX!S(mX!b(mX!c(mX!d(mX!|(mX#T(mX#U(mX#V(mX#W(mX#X(mX#[(mX#](mX(U(mX(V(mX(Y(mX(e(mX(o(mX~O!c'lO!d'lO(U!lO~PDWO(P'xO(Q'xO(R'zO~O_!}O(V'|O(W!}O(X'|O~O_#QO(X'|O(Y'|O(Z#QO~Ov(OO~P%[Ox#SO!U#TO(b#TO(c(RO~O![(TO!Y'WX!Y'^X!]'WX!]'^X~P+}O!](VO!Y(hX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!](VO!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~O!Y(hX~PHRO!Y([O~O!Y(uX!](uX!g(uX!k(uX(r(uX~O#`(uX#k#dX!^(uX~PJUO#`(]O!Y(wX!](wX~O!](^O!Y(vX~O!Y(aO~O#`$eO~PJUO!^(bO~P`OR#zO!Q#yO!S#{O!l#xO(aVOP!na[!naj!nar!na!]!na!p!na#R!na#n!na#o!na#p!na#q!na#r!na#s!na#t!na#u!na#v!na#x!na#z!na#{!na(r!na(y!na(z!na~Oa!na'z!na'w!na!Y!na!k!nav!na!_!na%i!na!g!na~PKlO!k(cO~O!g#vO#`(dO(r'pO!](tXa(tX'z(tX~O!k(tX~PNXO!S%hO!_%iO!|]O#i(iO#j(hO(T%gO~O!](jO!k(sX~O!k(lO~O!S%hO!_%iO#j(hO(T%gO~OP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~O!g#vO!k(gX~P! uOR(nO!Q(mO!l#xO#S$dO!|!{a!S!{a~O!x!{a%h!{a!_!{a#i!{a#j!{a(T!{a~P!#vO!x(rO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~O#k(xO~O![(zO!k(kP~P%[O(e(|O(o[O~O!S)OO!l#xO(e(|O(o[O~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]$_Oa$qa'z$qa'w$qa!k$qa!Y$qa!_$qa%i$qa!g$qa~Ol)dO~P!&zOh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Og(pP~P!,TO!Q)iO!g)hO!_$^X$Z$^X$]$^X$_$^X$f$^X~O!g)hO!_({X$Z({X$]({X$_({X$f({X~O!Q)iO~P!.^O!Q)iO!_({X$Z({X$]({X$_({X$f({X~O!_)kO$Z)oO$])jO$_)jO$f)pO~O![)sO~P!)[O$]$hO$_$gO$f)wO~On$zX!Q$zX#S$zX'y$zX(y$zX(z$zX~OgmXg$zXnmX!]mX#`mX~P!0SOx)yO(b)zO(c)|O~On*VO!Q*OO'y*PO(y$}O(z%PO~Og)}O~P!1WOg*WO~Oh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S*YO!_*ZO!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op*`O![*^O(T*XO!k)OP~P!1uO#k*aO~O!l*bO~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T*dO(VTO(YUO(a$uO(y$}O(z%PO~O![*gO!Y)PP~P!3tOr*sOs!nO!S*iO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO(e!mO~O!^*pO~P!5iO#S$dOn(`X!Q(`X'y(`X(y(`X(z(`X!](`X#`(`X~Og(`X$O(`X~P!6kOn*xO#`*wOg(_X!](_X~O!]*yOg(^X~Oj%dOk%dOl%dO(T&ZOg(^P~Os*|O~Og)}O(T&ZO~O!l+SO~O(T(vO~Op+WO!S%hO![#iO!_%iO!|]O#i#lO#j#iO(T%gO!k(sP~O!g#vO#k+XO~O!S%hO![+ZO!](^O!_%iO(T%gO!Y(vP~Os'[O!S+]O![+[O(VTO(YUO(e(|O~O!^(xP~P!9|O!]+^Oa)TX'z)TX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa!ja!]!ja'z!ja'w!ja!Y!ja!k!jav!ja!_!ja%i!ja!g!ja~P!:tOR#zO!Q#yO!S#{O!l#xO(aVOP!ra[!raj!rar!ra!]!ra!p!ra#R!ra#n!ra#o!ra#p!ra#q!ra#r!ra#s!ra#t!ra#u!ra#v!ra#x!ra#z!ra#{!ra(r!ra(y!ra(z!ra~Oa!ra'z!ra'w!ra!Y!ra!k!rav!ra!_!ra%i!ra!g!ra~P!=[OR#zO!Q#yO!S#{O!l#xO(aVOP!ta[!taj!tar!ta!]!ta!p!ta#R!ta#n!ta#o!ta#p!ta#q!ta#r!ta#s!ta#t!ta#u!ta#v!ta#x!ta#z!ta#{!ta(r!ta(y!ta(z!ta~Oa!ta'z!ta'w!ta!Y!ta!k!tav!ta!_!ta%i!ta!g!ta~P!?rOh%VOn+gO!_'`O%i+fO~O!g+iOa(]X!_(]X'z(]X!](]X~Oa%nO!_XO'z%nO~Oh%VO!l%eO~Oh%VO!l%eO(T%gO~O!g#vO#k(xO~Ob+tO%j+uO(T+qO(VTO(YUO!^)XP~O!]+vO`)WX~O[+zO~O`+{O~O!_&PO(T%gO(U!lO`)WP~O%j,OO~P;SOh%VO#`,SO~Oh%VOn,VO!_$|O~O!_,XO~O!Q,ZO!_XO~O%n%vO~O!x,`O~Oe,eO~Ob,fO(T#nO(VTO(YUO!^)VP~Oe%}O~O%j!QO(T&ZO~P=gO[,kO`,jO~OPYOQYOSfOdzOeyOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!iuO!lZO!oYO!pYO!qYO!svO!xxO!|]O$niO%h}O(VTO(YUO(aVO(o[O~O!_!eO!u!gO$W!kO(T!dO~P!FyO`,jOa%nO'z%nO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa,pOl!OO!uwO%l!OO%m!OO%n!OO~P!IcO!l&oO~O&^,vO~O!_,xO~O&o,zO&q,{OP&laQ&laS&laY&laa&lad&lae&lal&lap&lar&las&lat&laz&la|&la!O&la!S&la!W&la!X&la!_&la!i&la!l&la!o&la!p&la!q&la!s&la!u&la!x&la!|&la$W&la$n&la%h&la%j&la%l&la%m&la%n&la%q&la%s&la%v&la%w&la%y&la&W&la&^&la&`&la&b&la&d&la&g&la&m&la&s&la&u&la&w&la&y&la&{&la'w&la(T&la(V&la(Y&la(a&la(o&la!^&la&e&lab&la&j&la~O(T-QO~Oh!eX!]!RX!^!RX!g!RX!g!eX!l!eX#`!RX~O!]!eX!^!eX~P#!iO!g-VO#`-UOh(jX!]#hX!^#hX!g(jX!l(jX~O!](jX!^(jX~P##[Oh%VO!g-XO!l%eO!]!aX!^!aX~Os!nO!S!oO(VTO(YUO(e!mO~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(VTO(YUO(aVO(o[O~O(T=QO~P#$qO!]-]O!^(iX~O!^-_O~O!g-VO#`-UO!]#hX!^#hX~O!]-`O!^(xX~O!^-bO~O!c-cO!d-cO(U!lO~P#$`O!^-fO~P'_On-iO!_'`O~O!Y-nO~Os!{a!b!{a!c!{a!d!{a#T!{a#U!{a#V!{a#W!{a#X!{a#[!{a#]!{a(U!{a(V!{a(Y!{a(e!{a(o!{a~P!#vO!p-sO#`-qO~PChO!c-uO!d-uO(U!lO~PDWOa%nO#`-qO'z%nO~Oa%nO!g#vO#`-qO'z%nO~Oa%nO!g#vO!p-sO#`-qO'z%nO(r'pO~O(P'xO(Q'xO(R-zO~Ov-{O~O!Y'Wa!]'Wa~P!:tO![.PO!Y'WX!]'WX~P%[O!](VO!Y(ha~O!Y(ha~PHRO!](^O!Y(va~O!S%hO![.TO!_%iO(T%gO!Y'^X!]'^X~O#`.VO!](ta!k(taa(ta'z(ta~O!g#vO~P#,wO!](jO!k(sa~O!S%hO!_%iO#j.ZO(T%gO~Op.`O!S%hO![.]O!_%iO!|]O#i._O#j.]O(T%gO!]'aX!k'aX~OR.dO!l#xO~Oh%VOn.gO!_'`O%i.fO~Oa#ci!]#ci'z#ci'w#ci!Y#ci!k#civ#ci!_#ci%i#ci!g#ci~P!:tOn>]O!Q*OO'y*PO(y$}O(z%PO~O#k#_aa#_a#`#_a'z#_a!]#_a!k#_a!_#_a!Y#_a~P#/sO#k(`XP(`XR(`X[(`Xa(`Xj(`Xr(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X'z(`X(a(`X(r(`X!k(`X!Y(`X'w(`Xv(`X!_(`X%i(`X!g(`X~P!6kO!].tO!k(kX~P!:tO!k.wO~O!Y.yO~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mia#mij#mir#mi!]#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#n#mi~P#3cO#n$OO~P#3cOP$[OR#zOr$aO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO[#mia#mij#mi!]#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#r#mi~P#6QO#r$QO~P#6QOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO(aVOa#mi!]#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#v#mi~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO(aVO(z#}Oa#mi!]#mi#z#mi#{#mi'z#mi(r#mi(y#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#x$UO~P#;VO#x#mi~P#;VO#v$SO~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO(aVO(y#|O(z#}Oa#mi!]#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#z#mi~P#={O#z$WO~P#={OP]XR]X[]Xj]Xr]X!Q]X!S]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X!]]X!^]X~O$O]X~P#@jOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO#z<gO#{<hO(aVO(r$YO(y#|O(z#}O~O$O.{O~P#BwO#S$dO#`<nO$Q<nO$O(gX!^(gX~P! uOa'da!]'da'z'da'w'da!k'da!Y'dav'da!_'da%i'da!g'da~P!:tO[#mia#mij#mir#mi!]#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO(y#mi(z#mi~P#EyOn>]O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P#EyO!]/POg(pX~P!1WOg/RO~Oa$Pi!]$Pi'z$Pi'w$Pi!Y$Pi!k$Piv$Pi!_$Pi%i$Pi!g$Pi~P!:tO$]/SO$_/SO~O$]/TO$_/TO~O!g)hO#`/UO!_$cX$Z$cX$]$cX$_$cX$f$cX~O![/VO~O!_)kO$Z/XO$])jO$_)jO$f/YO~O!]<iO!^(fX~P#BwO!^/ZO~O!g)hO$f({X~O$f/]O~Ov/^O~P!&zOx)yO(b)zO(c/aO~O!S/dO~O(y$}On%aa!Q%aa'y%aa(z%aa!]%aa#`%aa~Og%aa$O%aa~P#L{O(z%POn%ca!Q%ca'y%ca(y%ca!]%ca#`%ca~Og%ca$O%ca~P#MnO!]fX!gfX!kfX!k$zX(rfX~P!0SOp%WO![/mO!](^O(T/lO!Y(vP!Y)PP~P!1uOr*sO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO~Os<}O!S/nO![+[O!^*pO(e<|O!^(xP~P$ [O!k/oO~P#/sO!]/pO!g#vO(r'pO!k)OX~O!k/uO~OnoX!QoX'yoX(yoX(zoX~O!g#vO!koX~P$#OOp/wO!S%hO![*^O!_%iO(T%gO!k)OP~O#k/xO~O!Y$zX!]$zX!g%RX~P!0SO!]/yO!Y)PX~P#/sO!g/{O~O!Y/}O~OpkO(T0OO~P.iOh%VOr0TO!g#vO!l%eO(r'pO~O!g+iO~Oa%nO!]0XO'z%nO~O!^0ZO~P!5iO!c0[O!d0[O(U!lO~P#$`Os!nO!S0]O(VTO(YUO(e!mO~O#[0_O~Og%aa!]%aa#`%aa$O%aa~P!1WOg%ca!]%ca#`%ca$O%ca~P!1WOj%dOk%dOl%dO(T&ZOg'mX!]'mX~O!]*yOg(^a~Og0hO~On0jO#`0iOg(_a!](_a~OR0kO!Q0kO!S0lO#S$dOn}a'y}a(y}a(z}a!]}a#`}a~Og}a$O}a~P$(cO!Q*OO'y*POn$sa(y$sa(z$sa!]$sa#`$sa~Og$sa$O$sa~P$)_O!Q*OO'y*POn$ua(y$ua(z$ua!]$ua#`$ua~Og$ua$O$ua~P$*QO#k0oO~Og%Ta!]%Ta#`%Ta$O%Ta~P!1WO!g#vO~O#k0rO~O!]+^Oa)Ta'z)Ta~OR#zO!Q#yO!S#{O!l#xO(aVOP!ri[!rij!rir!ri!]!ri!p!ri#R!ri#n!ri#o!ri#p!ri#q!ri#r!ri#s!ri#t!ri#u!ri#v!ri#x!ri#z!ri#{!ri(r!ri(y!ri(z!ri~Oa!ri'z!ri'w!ri!Y!ri!k!riv!ri!_!ri%i!ri!g!ri~P$+oOh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op0{O%]0|O(T0zO~P$.VO!g+iOa(]a!_(]a'z(]a!](]a~O#k1SO~O[]X!]fX!^fX~O!]1TO!^)XX~O!^1VO~O[1WO~Ob1YO(T+qO(VTO(YUO~O!_&PO(T%gO`'uX!]'uX~O!]+vO`)Wa~O!k1]O~P!:tO[1`O~O`1aO~O#`1fO~On1iO!_$|O~O(e(|O!^)UP~Oh%VOn1rO!_1oO%i1qO~O[1|O!]1zO!^)VX~O!^1}O~O`2POa%nO'z%nO~O(T#nO(VTO(YUO~O#S$dO#`$eO$Q$eOP(gXR(gX[(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~Oj2SO&[2TOa(gX~P$3pOj2SO#`$eO&[2TO~Oa2VO~P%[Oa2XO~O&e2[OP&ciQ&ciS&ciY&cia&cid&cie&cil&cip&cir&cis&cit&ciz&ci|&ci!O&ci!S&ci!W&ci!X&ci!_&ci!i&ci!l&ci!o&ci!p&ci!q&ci!s&ci!u&ci!x&ci!|&ci$W&ci$n&ci%h&ci%j&ci%l&ci%m&ci%n&ci%q&ci%s&ci%v&ci%w&ci%y&ci&W&ci&^&ci&`&ci&b&ci&d&ci&g&ci&m&ci&s&ci&u&ci&w&ci&y&ci&{&ci'w&ci(T&ci(V&ci(Y&ci(a&ci(o&ci!^&cib&ci&j&ci~Ob2bO!^2`O&j2aO~P`O!_XO!l2dO~O&q,{OP&liQ&liS&liY&lia&lid&lie&lil&lip&lir&lis&lit&liz&li|&li!O&li!S&li!W&li!X&li!_&li!i&li!l&li!o&li!p&li!q&li!s&li!u&li!x&li!|&li$W&li$n&li%h&li%j&li%l&li%m&li%n&li%q&li%s&li%v&li%w&li%y&li&W&li&^&li&`&li&b&li&d&li&g&li&m&li&s&li&u&li&w&li&y&li&{&li'w&li(T&li(V&li(Y&li(a&li(o&li!^&li&e&lib&li&j&li~O!Y2jO~O!]!aa!^!aa~P#BwOs!nO!S!oO![2pO(e!mO!]'XX!^'XX~P@nO!]-]O!^(ia~O!]'_X!^'_X~P!9|O!]-`O!^(xa~O!^2wO~P'_Oa%nO#`3QO'z%nO~Oa%nO!g#vO#`3QO'z%nO~Oa%nO!g#vO!p3UO#`3QO'z%nO(r'pO~Oa%nO'z%nO~P!:tO!]$_Ov$qa~O!Y'Wi!]'Wi~P!:tO!](VO!Y(hi~O!](^O!Y(vi~O!Y(wi!](wi~P!:tO!](ti!k(tia(ti'z(ti~P!:tO#`3WO!](ti!k(tia(ti'z(ti~O!](jO!k(si~O!S%hO!_%iO!|]O#i3]O#j3[O(T%gO~O!S%hO!_%iO#j3[O(T%gO~On3dO!_'`O%i3cO~Oh%VOn3dO!_'`O%i3cO~O#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aav%aa!_%aa%i%aa!g%aa~P#L{O#k%caP%caR%ca[%caa%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%cav%ca!_%ca%i%ca!g%ca~P#MnO#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!]%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aa#`%aav%aa!_%aa%i%aa!g%aa~P#/sO#k%caP%caR%ca[%caa%caj%car%ca!S%ca!]%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%ca#`%cav%ca!_%ca%i%ca!g%ca~P#/sO#k}aP}a[}aa}aj}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a'z}a(a}a(r}a!k}a!Y}a'w}av}a!_}a%i}a!g}a~P$(cO#k$saP$saR$sa[$saa$saj$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa'z$sa(a$sa(r$sa!k$sa!Y$sa'w$sav$sa!_$sa%i$sa!g$sa~P$)_O#k$uaP$uaR$ua[$uaa$uaj$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua'z$ua(a$ua(r$ua!k$ua!Y$ua'w$uav$ua!_$ua%i$ua!g$ua~P$*QO#k%TaP%TaR%Ta[%Taa%Taj%Tar%Ta!S%Ta!]%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta'z%Ta(a%Ta(r%Ta!k%Ta!Y%Ta'w%Ta#`%Tav%Ta!_%Ta%i%Ta!g%Ta~P#/sOa#cq!]#cq'z#cq'w#cq!Y#cq!k#cqv#cq!_#cq%i#cq!g#cq~P!:tO![3lO!]'YX!k'YX~P%[O!].tO!k(ka~O!].tO!k(ka~P!:tO!Y3oO~O$O!na!^!na~PKlO$O!ja!]!ja!^!ja~P#BwO$O!ra!^!ra~P!=[O$O!ta!^!ta~P!?rOg']X!]']X~P!,TO!]/POg(pa~OSfO!_4TO$d4UO~O!^4YO~Ov4ZO~P#/sOa$mq!]$mq'z$mq'w$mq!Y$mq!k$mqv$mq!_$mq%i$mq!g$mq~P!:tO!Y4]O~P!&zO!S4^O~O!Q*OO'y*PO(z%POn'ia(y'ia!]'ia#`'ia~Og'ia$O'ia~P%-fO!Q*OO'y*POn'ka(y'ka(z'ka!]'ka#`'ka~Og'ka$O'ka~P%.XO(r$YO~P#/sO!YfX!Y$zX!]fX!]$zX!g%RX#`fX~P!0SOp%WO(T=WO~P!1uOp4bO!S%hO![4aO!_%iO(T%gO!]'eX!k'eX~O!]/pO!k)Oa~O!]/pO!g#vO!k)Oa~O!]/pO!g#vO(r'pO!k)Oa~Og$|i!]$|i#`$|i$O$|i~P!1WO![4jO!Y'gX!]'gX~P!3tO!]/yO!Y)Pa~O!]/yO!Y)Pa~P#/sOP]XR]X[]Xj]Xr]X!Q]X!S]X!Y]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~Oj%YX!g%YX~P%2OOj4oO!g#vO~Oh%VO!g#vO!l%eO~Oh%VOr4tO!l%eO(r'pO~Or4yO!g#vO(r'pO~Os!nO!S4zO(VTO(YUO(e!mO~O(y$}On%ai!Q%ai'y%ai(z%ai!]%ai#`%ai~Og%ai$O%ai~P%5oO(z%POn%ci!Q%ci'y%ci(y%ci!]%ci#`%ci~Og%ci$O%ci~P%6bOg(_i!](_i~P!1WO#`5QOg(_i!](_i~P!1WO!k5VO~Oa$oq!]$oq'z$oq'w$oq!Y$oq!k$oqv$oq!_$oq%i$oq!g$oq~P!:tO!Y5ZO~O!]5[O!_)QX~P#/sOa$zX!_$zX%^]X'z$zX!]$zX~P!0SO%^5_OaoX!_oX'zoX!]oX~P$#OOp5`O(T#nO~O%^5_O~Ob5fO%j5gO(T+qO(VTO(YUO!]'tX!^'tX~O!]1TO!^)Xa~O[5kO~O`5lO~O[5pO~Oa%nO'z%nO~P#/sO!]5uO#`5wO!^)UX~O!^5xO~Or6OOs!nO!S*iO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!pO#W!pO#X!pO#[5}O#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O!^5|O~P%;eOn6TO!_1oO%i6SO~Oh%VOn6TO!_1oO%i6SO~Ob6[O(T#nO(VTO(YUO!]'sX!^'sX~O!]1zO!^)Va~O(VTO(YUO(e6^O~O`6bO~Oj6eO&[6fO~PNXO!k6gO~P%[Oa6iO~Oa6iO~P%[Ob2bO!^6nO&j2aO~P`O!g6pO~O!g6rOh(ji!](ji!^(ji!g(ji!l(jir(ji(r(ji~O!]#hi!^#hi~P#BwO#`6sO!]#hi!^#hi~O!]!ai!^!ai~P#BwOa%nO#`6|O'z%nO~Oa%nO!g#vO#`6|O'z%nO~O!](tq!k(tqa(tq'z(tq~P!:tO!](jO!k(sq~O!S%hO!_%iO#j7TO(T%gO~O!_'`O%i7WO~On7[O!_'`O%i7WO~O#k'iaP'iaR'ia['iaa'iaj'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia'z'ia(a'ia(r'ia!k'ia!Y'ia'w'iav'ia!_'ia%i'ia!g'ia~P%-fO#k'kaP'kaR'ka['kaa'kaj'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka'z'ka(a'ka(r'ka!k'ka!Y'ka'w'kav'ka!_'ka%i'ka!g'ka~P%.XO#k$|iP$|iR$|i[$|ia$|ij$|ir$|i!S$|i!]$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i'z$|i(a$|i(r$|i!k$|i!Y$|i'w$|i#`$|iv$|i!_$|i%i$|i!g$|i~P#/sO#k%aiP%aiR%ai[%aia%aij%air%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai'z%ai(a%ai(r%ai!k%ai!Y%ai'w%aiv%ai!_%ai%i%ai!g%ai~P%5oO#k%ciP%ciR%ci[%cia%cij%cir%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci'z%ci(a%ci(r%ci!k%ci!Y%ci'w%civ%ci!_%ci%i%ci!g%ci~P%6bO!]'Ya!k'Ya~P!:tO!].tO!k(ki~O$O#ci!]#ci!^#ci~P#BwOP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mij#mir#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#n#mi~P%NdO#n<_O~P%NdOP$[OR#zOr<kO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO[#mij#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#r#mi~P&!lO#r<aO~P&!lOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO(aVO#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#v#mi~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO(aVO(z#}O#z#mi#{#mi$O#mi(r#mi(y#mi!]#mi!^#mi~O#x<eO~P&&uO#x#mi~P&&uO#v<cO~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO(aVO(y#|O(z#}O#{#mi$O#mi(r#mi!]#mi!^#mi~O#z#mi~P&)UO#z<gO~P&)UOa#|y!]#|y'z#|y'w#|y!Y#|y!k#|yv#|y!_#|y%i#|y!g#|y~P!:tO[#mij#mir#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi!]#mi!^#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO(y#mi(z#mi~P&,QOn>^O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P&,QO#S$dOP(`XR(`X[(`Xj(`Xn(`Xr(`X!Q(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X$O(`X'y(`X(a(`X(r(`X(y(`X(z(`X!](`X!^(`X~O$O$Pi!]$Pi!^$Pi~P#BwO$O!ri!^!ri~P$+oOg']a!]']a~P!1WO!^7nO~O!]'da!^'da~P#BwO!Y7oO~P#/sO!g#vO(r'pO!]'ea!k'ea~O!]/pO!k)Oi~O!]/pO!g#vO!k)Oi~Og$|q!]$|q#`$|q$O$|q~P!1WO!Y'ga!]'ga~P#/sO!g7vO~O!]/yO!Y)Pi~P#/sO!]/yO!Y)Pi~O!Y7yO~Oh%VOr8OO!l%eO(r'pO~Oj8QO!g#vO~Or8TO!g#vO(r'pO~O!Q*OO'y*PO(z%POn'ja(y'ja!]'ja#`'ja~Og'ja$O'ja~P&5RO!Q*OO'y*POn'la(y'la(z'la!]'la#`'la~Og'la$O'la~P&5tOg(_q!](_q~P!1WO#`8VOg(_q!](_q~P!1WO!Y8WO~Og%Oq!]%Oq#`%Oq$O%Oq~P!1WOa$oy!]$oy'z$oy'w$oy!Y$oy!k$oyv$oy!_$oy%i$oy!g$oy~P!:tO!g6rO~O!]5[O!_)Qa~O!_'`OP$TaR$Ta[$Taj$Tar$Ta!Q$Ta!S$Ta!]$Ta!l$Ta!p$Ta#R$Ta#n$Ta#o$Ta#p$Ta#q$Ta#r$Ta#s$Ta#t$Ta#u$Ta#v$Ta#x$Ta#z$Ta#{$Ta(a$Ta(r$Ta(y$Ta(z$Ta~O%i7WO~P&8fO%^8[Oa%[i!_%[i'z%[i!]%[i~Oa#cy!]#cy'z#cy'w#cy!Y#cy!k#cyv#cy!_#cy%i#cy!g#cy~P!:tO[8^O~Ob8`O(T+qO(VTO(YUO~O!]1TO!^)Xi~O`8dO~O(e(|O!]'pX!^'pX~O!]5uO!^)Ua~O!^8nO~P%;eO(o!sO~P$&YO#[8oO~O!_1oO~O!_1oO%i8qO~On8tO!_1oO%i8qO~O[8yO!]'sa!^'sa~O!]1zO!^)Vi~O!k8}O~O!k9OO~O!k9RO~O!k9RO~P%[Oa9TO~O!g9UO~O!k9VO~O!](wi!^(wi~P#BwOa%nO#`9_O'z%nO~O!](ty!k(tya(ty'z(ty~P!:tO!](jO!k(sy~O%i9bO~P&8fO!_'`O%i9bO~O#k$|qP$|qR$|q[$|qa$|qj$|qr$|q!S$|q!]$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q'z$|q(a$|q(r$|q!k$|q!Y$|q'w$|q#`$|qv$|q!_$|q%i$|q!g$|q~P#/sO#k'jaP'jaR'ja['jaa'jaj'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja'z'ja(a'ja(r'ja!k'ja!Y'ja'w'jav'ja!_'ja%i'ja!g'ja~P&5RO#k'laP'laR'la['laa'laj'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la'z'la(a'la(r'la!k'la!Y'la'w'lav'la!_'la%i'la!g'la~P&5tO#k%OqP%OqR%Oq[%Oqa%Oqj%Oqr%Oq!S%Oq!]%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq'z%Oq(a%Oq(r%Oq!k%Oq!Y%Oq'w%Oq#`%Oqv%Oq!_%Oq%i%Oq!g%Oq~P#/sO!]'Yi!k'Yi~P!:tO$O#cq!]#cq!^#cq~P#BwO(y$}OP%aaR%aa[%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa$O%aa(a%aa(r%aa!]%aa!^%aa~On%aa!Q%aa'y%aa(z%aa~P&IyO(z%POP%caR%ca[%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca$O%ca(a%ca(r%ca!]%ca!^%ca~On%ca!Q%ca'y%ca(y%ca~P&LQOn>^O!Q*OO'y*PO(z%PO~P&IyOn>^O!Q*OO'y*PO(y$}O~P&LQOR0kO!Q0kO!S0lO#S$dOP}a[}aj}an}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a$O}a'y}a(a}a(r}a(y}a(z}a!]}a!^}a~O!Q*OO'y*POP$saR$sa[$saj$san$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa$O$sa(a$sa(r$sa(y$sa(z$sa!]$sa!^$sa~O!Q*OO'y*POP$uaR$ua[$uaj$uan$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua$O$ua(a$ua(r$ua(y$ua(z$ua!]$ua!^$ua~On>^O!Q*OO'y*PO(y$}O(z%PO~OP%TaR%Ta[%Taj%Tar%Ta!S%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta$O%Ta(a%Ta(r%Ta!]%Ta!^%Ta~P''VO$O$mq!]$mq!^$mq~P#BwO$O$oq!]$oq!^$oq~P#BwO!^9oO~O$O9pO~P!1WO!g#vO!]'ei!k'ei~O!g#vO(r'pO!]'ei!k'ei~O!]/pO!k)Oq~O!Y'gi!]'gi~P#/sO!]/yO!Y)Pq~Or9wO!g#vO(r'pO~O[9yO!Y9xO~P#/sO!Y9xO~Oj:PO!g#vO~Og(_y!](_y~P!1WO!]'na!_'na~P#/sOa%[q!_%[q'z%[q!]%[q~P#/sO[:UO~O!]1TO!^)Xq~O`:YO~O#`:ZO!]'pa!^'pa~O!]5uO!^)Ui~P#BwO!S:]O~O!_1oO%i:`O~O(VTO(YUO(e:eO~O!]1zO!^)Vq~O!k:hO~O!k:iO~O!k:jO~O!k:jO~P%[O#`:mO!]#hy!^#hy~O!]#hy!^#hy~P#BwO%i:rO~P&8fO!_'`O%i:rO~O$O#|y!]#|y!^#|y~P#BwOP$|iR$|i[$|ij$|ir$|i!S$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i$O$|i(a$|i(r$|i!]$|i!^$|i~P''VO!Q*OO'y*PO(z%POP'iaR'ia['iaj'ian'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia$O'ia(a'ia(r'ia(y'ia!]'ia!^'ia~O!Q*OO'y*POP'kaR'ka['kaj'kan'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka$O'ka(a'ka(r'ka(y'ka(z'ka!]'ka!^'ka~O(y$}OP%aiR%ai[%aij%ain%air%ai!Q%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai$O%ai'y%ai(a%ai(r%ai(z%ai!]%ai!^%ai~O(z%POP%ciR%ci[%cij%cin%cir%ci!Q%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci$O%ci'y%ci(a%ci(r%ci(y%ci!]%ci!^%ci~O$O$oy!]$oy!^$oy~P#BwO$O#cy!]#cy!^#cy~P#BwO!g#vO!]'eq!k'eq~O!]/pO!k)Oy~O!Y'gq!]'gq~P#/sOr:|O!g#vO(r'pO~O[;QO!Y;PO~P#/sO!Y;PO~Og(_!R!](_!R~P!1WOa%[y!_%[y'z%[y!]%[y~P#/sO!]1TO!^)Xy~O!]5uO!^)Uq~O(T;XO~O!_1oO%i;[O~O!k;_O~O%i;dO~P&8fOP$|qR$|q[$|qj$|qr$|q!S$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q$O$|q(a$|q(r$|q!]$|q!^$|q~P''VO!Q*OO'y*PO(z%POP'jaR'ja['jaj'jan'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja$O'ja(a'ja(r'ja(y'ja!]'ja!^'ja~O!Q*OO'y*POP'laR'la['laj'lan'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la$O'la(a'la(r'la(y'la(z'la!]'la!^'la~OP%OqR%Oq[%Oqj%Oqr%Oq!S%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq$O%Oq(a%Oq(r%Oq!]%Oq!^%Oq~P''VOg%e!Z!]%e!Z#`%e!Z$O%e!Z~P!1WO!Y;hO~P#/sOr;iO!g#vO(r'pO~O[;kO!Y;hO~P#/sO!]'pq!^'pq~P#BwO!]#h!Z!^#h!Z~P#BwO#k%e!ZP%e!ZR%e!Z[%e!Za%e!Zj%e!Zr%e!Z!S%e!Z!]%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z'z%e!Z(a%e!Z(r%e!Z!k%e!Z!Y%e!Z'w%e!Z#`%e!Zv%e!Z!_%e!Z%i%e!Z!g%e!Z~P#/sOr;tO!g#vO(r'pO~O!Y;uO~P#/sOr;|O!g#vO(r'pO~O!Y;}O~P#/sOP%e!ZR%e!Z[%e!Zj%e!Zr%e!Z!S%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z$O%e!Z(a%e!Z(r%e!Z!]%e!Z!^%e!Z~P''VOr<QO!g#vO(r'pO~Ov(fX~P1qO!Q%rO~P!)[O(U!lO~P!)[O!YfX!]fX#`fX~P%2OOP]XR]X[]Xj]Xr]X!Q]X!S]X!]]X!]fX!l]X!p]X#R]X#S]X#`]X#`fX#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~O!gfX!k]X!kfX(rfX~P'LTOP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_XO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]<iO!^$qa~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<tO!S${O!_$|O!i>WO!l$xO#j<zO$W%`O$t<vO$v<xO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Ol)dO~P(!yOr!eX(r!eX~P#!iOr(jX(r(jX~P##[O!^]X!^fX~P'LTO!YfX!Y$zX!]fX!]$zX#`fX~P!0SO#k<^O~O!g#vO#k<^O~O#`<nO~Oj<bO~O#`=OO!](wX!^(wX~O#`<nO!](uX!^(uX~O#k=PO~Og=RO~P!1WO#k=XO~O#k=YO~Og=RO(T&ZO~O!g#vO#k=ZO~O!g#vO#k=PO~O$O=[O~P#BwO#k=]O~O#k=^O~O#k=cO~O#k=dO~O#k=eO~O#k=fO~O$O=gO~P!1WO$O=hO~P!1WOl=sO~P7eOk#S#T#U#W#X#[#i#j#u$n$t$v$y%]%^%h%i%j%q%s%v%w%y%{~(OT#o!X'|(U#ps#n#qr!Q'}$]'}(T$_(e~",
        goto: "$9Y)]PPPPPP)^PP)aP)rP+W/]PPPP6mPP7TPP=QPPP@tPA^PA^PPPA^PCfPA^PA^PA^PCjPCoPD^PIWPPPI[PPPPI[L_PPPLeMVPI[PI[PP! eI[PPPI[PI[P!#lI[P!'S!(X!(bP!)U!)Y!)U!,gPPPPPPP!-W!(XPP!-h!/YP!2iI[I[!2n!5z!:h!:h!>gPPP!>oI[PPPPPPPPP!BOP!C]PPI[!DnPI[PI[I[I[I[I[PI[!FQP!I[P!LbP!Lf!Lp!Lt!LtP!IXP!Lx!LxP#!OP#!SI[PI[#!Y#%_CjA^PA^PA^A^P#&lA^A^#)OA^#+vA^#.SA^A^#.r#1W#1W#1]#1f#1W#1qPP#1WPA^#2ZA^#6YA^A^6mPPP#:_PPP#:x#:xP#:xP#;`#:xPP#;fP#;]P#;]#;y#;]#<e#<k#<n)aP#<q)aP#<z#<z#<zP)aP)aP)aP)aPP)aP#=Q#=TP#=T)aP#=XP#=[P)aP)aP)aP)aP)aP)a)aPP#=b#=h#=s#=y#>P#>V#>]#>k#>q#>{#?R#?]#?c#?s#?y#@k#@}#AT#AZ#Ai#BO#Cs#DR#DY#Et#FS#Gt#HS#HY#H`#Hf#Hp#Hv#H|#IW#Ij#IpPPPPPPPPPPP#IvPPPPPPP#Jk#Mx$ b$ i$ qPPP$']P$'f$*_$0x$0{$1O$1}$2Q$2X$2aP$2g$2jP$3W$3[$4S$5b$5g$5}PP$6S$6Y$6^$6a$6e$6i$7e$7|$8e$8i$8l$8o$8y$8|$9Q$9UR!|RoqOXst!Z#d%m&r&t&u&w,s,x2[2_Y!vQ'`-e1o5{Q%tvQ%|yQ&T|Q&j!VS'W!e-]Q'f!iS'l!r!yU*k$|*Z*oQ+o%}S+|&V&WQ,d&dQ-c'_Q-m'gQ-u'mQ0[*qQ1b,OQ1y,eR<{<Y%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_S#q]<V!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU+P%]<s<tQ+t&PQ,f&gQ,m&oQ0x+gQ0}+iQ1Y+uQ2R,kQ3`.gQ5`0|Q5f1TQ6[1zQ7Y3dQ8`5gR9e7['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S!S!nQ!r!v!y!z$|'W'_'`'l'm'n*k*o*q*r-]-c-e-u0[0_1o5{5}%[$ti#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q&X|Q'U!eS'[%i-`Q+t&PQ,P&WQ,f&gQ0n+SQ1Y+uQ1_+{Q2Q,jQ2R,kQ5f1TQ5o1aQ6[1zQ6_1|Q6`2PQ8`5gQ8c5lQ8|6bQ:X8dQ:f8yQ;V:YR<}*ZrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R,h&k&z^OPXYstuvwz!Z!`!g!j!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'b'r(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>R>S[#]WZ#W#Z'X(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ%wxQ%{yW&Q|&V&W,OQ&_!TQ'c!hQ'e!iQ(q#sS+n%|%}Q+r&PQ,_&bQ,c&dS-l'f'gQ.i(rQ1R+oQ1X+uQ1Z+vQ1^+zQ1t,`S1x,d,eQ2|-mQ5e1TQ5i1WQ5n1`Q6Z1yQ8_5gQ8b5kQ8f5pQ:T8^R;T:U!U$zi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y!^%yy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{Q+h%wQ,T&[Q,W&]Q,b&dQ.h(qQ1s,_U1w,c,d,eQ3e.iQ6U1tS6Y1x1yQ8x6Z#f>T#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o>U<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hW%Ti%V*y>PS&[!Q&iQ&]!RQ&^!SU*}%[%d=sR,R&Y%]%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^T)z$u){V+P%]<s<tW'[!e%i*Z-`S(}#y#zQ+c%rQ+y&SS.b(m(nQ1j,XQ5T0kR8i5u'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S$i$^c#Y#e%q%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.|.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vT#TV#U'RkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ'Y!eR2q-]!W!nQ!e!r!v!y!z$|'W'_'`'l'm'n*Z*k*o*q*r-]-c-e-u0[0_1o5{5}R1l,ZnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&y!^Q'v!xS(s#u<^Q+l%zQ,]&_Q,^&aQ-j'dQ-w'oS.r(x=PS0q+X=ZQ1P+mQ1n,[Q2c,zQ2e,{Q2m-WQ2z-kQ2}-oS5Y0r=eQ5a1QS5d1S=fQ6t2oQ6x2{Q6}3SQ8]5bQ9Y6vQ9Z6yQ9^7OR:l9V$d$]c#Y#e%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vS(o#p'iQ)P#zS+b%q.|S.c(n(pR3^.d'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS#q]<VQ&t!XQ&u!YQ&w![Q&x!]R2Z,vQ'a!hQ+e%wQ-h'cS.e(q+hQ2x-gW3b.h.i0w0yQ6w2yW7U3_3a3e5^U9a7V7X7ZU:q9c9d9fS;b:p:sQ;p;cR;x;qU!wQ'`-eT5y1o5{!Q_OXZ`st!V!Z#d#h%e%m&i&k&r&t&u&w(j,s,x.[2[2_]!pQ!r'`-e1o5{T#q]<V%^{OPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S(}#y#zS.b(m(n!s=l$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU$fd)_,mS(p#p'iU*v%R(w4OU0m+O.n7gQ5^0xQ7V3`Q9d7YR:s9em!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}Q't!uS(f#g2US-s'k'wQ/s*]Q0R*jQ3U-vQ4f/tQ4r0TQ4s0UQ4x0^Q7r4`S7}4t4vS8R4y4{Q9r7sQ9v7yQ9{8OQ:Q8TS:{9w9xS;g:|;PS;s;h;iS;{;t;uS<P;|;}R<S<QQ#wbQ's!uS(e#g2US(g#m+WQ+Y%fQ+j%xQ+p&OU-r'k't'wQ.W(fU/r*]*`/wQ0S*jQ0V*lQ1O+kQ1u,aS3R-s-vQ3Z.`S4e/s/tQ4n0PS4q0R0^Q4u0WQ6W1vQ7P3US7q4`4bQ7u4fU7|4r4x4{Q8P4wQ8v6XS9q7r7sQ9u7yQ9}8RQ:O8SQ:c8wQ:y9rS:z9v9xQ;S:QQ;^:dS;f:{;PS;r;g;hS;z;s;uS<O;{;}Q<R<PQ<T<SQ=o=jQ={=tR=|=uV!wQ'`-e%^aOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S#wz!j!r=i$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=o>R%^bOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Q%fj!^%xy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{S&Oz!jQ+k%yQ,a&dW1v,b,c,d,eU6X1w1x1yS8w6Y6ZQ:d8x!r=j$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ=t>QR=u>R%QeOPXYstuvw!Z!`!g!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Y#bWZ#W#Z(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ,n&o!p=k$Z$n)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=n'XU']!e%i*ZR2s-`%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ,m&oQ0x+gQ3`.gQ7Y3dR9e7[!b$Tc#Y%q(S(Y(t(y)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!P<d)^)q-Z.|2k2n3p3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!f$Vc#Y%q(S(Y(t(y)W)X)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!T<f)^)q-Z.|2k2n3p3v3w3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!^$Zc#Y%q(S(Y(t(y)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<WQ4_/kz>S)^)q-Z.|2k2n3p4P4X6u7b7k7l8k9X9g9m9n;W;`=vQ>X>ZR>Y>['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS$oh$pR4U/U'XgOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$kf$qQ$ifS)j$l)nR)v$qT$jf$qT)l$l)n'XhOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$oh$pQ$rhR)u$p%^jOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_!s>Q$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S#glOPXZst!Z!`!o#S#d#o#{$n%m&k&n&o&r&t&u&w&{'T'b)O)s*i+]+g,p,s,x-i.g/V/n0]0l1r2S2T2V2X2[2_2a3d4T4z6T6e6f6i7[8t9T!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^Q+T%aQ/c*Oo4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!U$yi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>YQ*c$zU*l$|*Z*oQ+U%bQ0W*m#f=q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n=r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hQ=w>TQ=x>UQ=y>VR=z>W!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hnoOXst!Z#d%m&r&t&u&w,s,x2[2_S*f${*YQ-R'OQ-S'QR4i/y%[%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q,U&]Q1h,WQ5s1gR8h5tV*n$|*Z*oU*n$|*Z*oT5z1o5{S0P*i/nQ4w0]T8S4z:]Q+j%xQ0V*lQ1O+kQ1u,aQ6W1vQ8v6XQ:c8wR;^:d!U%Oi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Yx*R$v)e*S*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>OS0`*t0a#f<o#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<p<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!d=S(u)c*[*e.j.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[`=T3}7c7f7j9h:t:w;yS=_.l3iT=`7e9k!U%Qi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y|*T$v)e*U*t+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>OS0b*u0c#f<q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!h=U(u)c*[*e.k.l.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[d=V3}7d7e7j9h9i:t:u:w;yS=a.m3jT=b7f9lrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q&f!UR,p&ornOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R&f!UQ,Y&^R1d,RsnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q1p,_S6R1s1tU8p6P6Q6US:_8r8sS;Y:^:aQ;m;ZR;w;nQ&m!VR,i&iR6_1|R:f8yW&Q|&V&W,OR1Z+vQ&r!WR,s&sR,y&xT2],x2_R,}&yQ,|&yR2f,}Q'y!{R-y'ySsOtQ#dXT%ps#dQ#OTR'{#OQ#RUR'}#RQ){$uR/`){Q#UVR(Q#UQ#XWU(W#X(X.QQ(X#YR.Q(YQ-^'YR2r-^Q.u(yS3m.u3nR3n.vQ-e'`R2v-eY!rQ'`-e1o5{R'j!rQ/Q)eR4S/QU#_W%h*YU(_#_(`.RQ(`#`R.R(ZQ-a']R2t-at`OXst!V!Z#d%m&i&k&r&t&u&w,s,x2[2_S#hZ%eU#r`#h.[R.[(jQ(k#jQ.X(gW.a(k.X3X7RQ3X.YR7R3YQ)n$lR/W)nQ$phR)t$pQ$`cU)a$`-|<jQ-|<WR<j)qQ/q*]W4c/q4d7t9sU4d/r/s/tS7t4e4fR9s7u$e*Q$v(u)c)e*[*e*t*u+Q+R+V.l.m.o.p.q/_/g/i/k/v/|0d0e0v1e3f3g3h3}4R4[4g4h4l4|5O5R5S5W5r7]7^7_7`7e7f7h7i7j7p7w7z8U8X8Z9h9i9j9t9|:R:S:t:u:v:w:x:};R;e;j;v;y=p=}>O>Z>[Q/z*eU4k/z4m7xQ4m/|R7x4lS*o$|*ZR0Y*ox*S$v)e*t*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>O!d.j(u)c*[*e.l.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/h*S.j7ca7c3}7e7f7j9h:t:w;yQ0a*tQ3i.lU4}0a3i9kR9k7e|*U$v)e*t*u+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>O!h.k(u)c*[*e.l.m.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/j*U.k7de7d3}7e7f7j9h9i:t:u:w;yQ0c*uQ3j.mU5P0c3j9lR9l7fQ*z%UR0g*zQ5]0vR8Y5]Q+_%kR0u+_Q5v1jS8j5v:[R:[8kQ,[&_R1m,[Q5{1oR8m5{Q1{,fS6]1{8zR8z6_Q1U+rW5h1U5j8a:VQ5j1XQ8a5iR:V8bQ+w&QR1[+wQ2_,xR6m2_YrOXst#dQ&v!ZQ+a%mQ,r&rQ,t&tQ,u&uQ,w&wQ2Y,sS2],x2_R6l2[Q%opQ&z!_Q&}!aQ'P!bQ'R!cQ'q!uQ+`%lQ+l%zQ,Q&XQ,h&mQ-P&|W-p'k's't'wQ-w'oQ0X*nQ1P+mQ1c,PS2O,i,lQ2g-OQ2h-RQ2i-SQ2}-oW3P-r-s-v-xQ5a1QQ5m1_Q5q1eQ6V1uQ6a2QQ6k2ZU6z3O3R3UQ6}3SQ8]5bQ8e5oQ8g5rQ8l5zQ8u6WQ8{6`S9[6{7PQ9^7OQ:W8cQ:b8vQ:g8|Q:n9]Q;U:XQ;]:cQ;a:oQ;l;VR;o;^Q%zyQ'd!iQ'o!uU+m%{%|%}Q-W'VU-k'e'f'gS-o'k'uQ0Q*jS1Q+n+oQ2o-YS2{-l-mQ3S-tS4p0R0UQ5b1RQ6v2uQ6y2|Q7O3TU7{4r4s4vQ9z7}R;O9{S$wi>PR*{%VU%Ui%V>PR0f*yQ$viS(u#v+iS)c$b$cQ)e$dQ*[$xS*e${*YQ*t%OQ*u%QQ+Q%^Q+R%_Q+V%cQ.l<oQ.m<qQ.o<uQ.p<wQ.q<yQ/_)yQ/g*RQ/i*TQ/k*VQ/v*aS/|*g/mQ0d*wQ0e*xl0v+f,V.f1i1q3c6S7W8q9b:`:r;[;dQ1e,SQ3f=SQ3g=UQ3h=XS3}<l<mQ4R/PS4[/d4^Q4g/xQ4h/yQ4l/{Q4|0`Q5O0bQ5R0iQ5S0jQ5W0oQ5r1fQ7]=]Q7^=_Q7_=aQ7`=cQ7e<pQ7f<rQ7h<vQ7i<xQ7j<zQ7p4_Q7w4jQ7z4oQ8U5QQ8X5[Q8Z5_Q9h=YQ9i=TQ9j=VQ9t7vQ9|8QQ:R8VQ:S8[Q:t=^Q:u=`Q:v=bQ:w=dQ:x9pQ:}9yQ;R:PQ;e=gQ;j;QQ;v;kQ;y=hQ=p>PQ=}>XQ>O>YQ>Z>]R>[>^Q+O%]Q.n<sR7g<tnpOXst!Z#d%m&r&t&u&w,s,x2[2_Q!fPS#fZ#oQ&|!`W'h!o*i0]4zQ(P#SQ)Q#{Q)r$nS,l&k&nQ,q&oQ-O&{S-T'T/nQ-g'bQ.x)OQ/[)sQ0s+]Q0y+gQ2W,pQ2y-iQ3a.gQ4W/VQ5U0lQ6Q1rQ6c2SQ6d2TQ6h2VQ6j2XQ6o2aQ7Z3dQ7m4TQ8s6TQ9P6eQ9Q6fQ9S6iQ9f7[Q:a8tR:k9T#[cOPXZst!Z!`!o#d#o#{%m&k&n&o&r&t&u&w&{'T'b)O*i+]+g,p,s,x-i.g/n0]0l1r2S2T2V2X2[2_2a3d4z6T6e6f6i7[8t9TQ#YWQ#eYQ%quQ%svS%uw!gS(S#W(VQ(Y#ZQ(t#uQ(y#xQ)R$OQ)S$PQ)T$QQ)U$RQ)V$SQ)W$TQ)X$UQ)Y$VQ)Z$WQ)[$XQ)^$ZQ)`$_Q)b$aQ)g$eW)q$n)s/V4TQ+d%tQ+x&RS-Z'X2pQ-x'rS-}(T.PQ.S(]Q.U(dQ.s(xQ.v(zQ.z<UQ.|<XQ.}<YQ/O<]Q/b)}Q0p+XQ2k-UQ2n-XQ3O-qQ3V.VQ3k.tQ3p<^Q3q<_Q3r<`Q3s<aQ3t<bQ3u<cQ3v<dQ3w<eQ3x<fQ3y<gQ3z<hQ3{.{Q3|<kQ4P<nQ4Q<{Q4X<iQ5X0rQ5c1SQ6u=OQ6{3QQ7Q3WQ7a3lQ7b=PQ7k=RQ7l=ZQ8k5wQ9X6sQ9]6|Q9g=[Q9m=eQ9n=fQ:o9_Q;W:ZQ;`:mQ<W#SR=v>SR#[WR'Z!el!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}S'V!e-]U*j$|*Z*oS-Y'W'_S0U*k*qQ0^*rQ2u-cQ4v0[R4{0_R({#xQ!fQT-d'`-e]!qQ!r'`-e1o5{Q#p]R'i<VR)f$dY!uQ'`-e1o5{Q'k!rS'u!v!yS'w!z5}S-t'l'mQ-v'nR3T-uT#kZ%eS#jZ%eS%km,oU(g#h#i#lS.Y(h(iQ.^(jQ0t+^Q3Y.ZU3Z.[.]._S7S3[3]R9`7Td#^W#W#Z%h(T(^*Y+Z.T/mr#gZm#h#i#l%e(h(i(j+^.Z.[.]._3[3]7TS*]$x*bQ/t*^Q2U,oQ2l-VQ4`/pQ6q2dQ7s4aQ9W6rT=m'X+[V#aW%h*YU#`W%h*YS(U#W(^U(Z#Z+Z/mS-['X+[T.O(T.TV'^!e%i*ZQ$lfR)x$qT)m$l)nR4V/UT*_$x*bT*h${*YQ0w+fQ1g,VQ3_.fQ5t1iQ6P1qQ7X3cQ8r6SQ9c7WQ:^8qQ:p9bQ;Z:`Q;c:rQ;n;[R;q;dnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&l!VR,h&itmOXst!U!V!Z#d%m&i&r&t&u&w,s,x2[2_R,o&oT%lm,oR1k,XR,g&gQ&U|S+}&V&WR1^,OR+s&PT&p!W&sT&q!W&sT2^,x2_",
        nodeNames: "\u26a0 ArithOp ArithOp ?. JSXStartTag LineComment BlockComment Script Hashbang ExportDeclaration export Star as VariableName String Escape from ; default FunctionDeclaration async function VariableDefinition > < TypeParamList in out const TypeDefinition extends ThisType this LiteralType ArithOp Number BooleanLiteral TemplateType InterpolationEnd Interpolation InterpolationStart NullType null VoidType void TypeofType typeof MemberExpression . PropertyName [ TemplateString Escape Interpolation super RegExp ] ArrayExpression Spread , } { ObjectExpression Property async get set PropertyDefinition Block : NewTarget new NewExpression ) ( ArgList UnaryExpression delete LogicOp BitOp YieldExpression yield AwaitExpression await ParenthesizedExpression ClassExpression class ClassBody MethodDeclaration Decorator @ MemberExpression PrivatePropertyName CallExpression TypeArgList CompareOp < declare Privacy static abstract override PrivatePropertyDefinition PropertyDeclaration readonly accessor Optional TypeAnnotation Equals StaticBlock FunctionExpression ArrowFunction ParamList ParamList ArrayPattern ObjectPattern PatternProperty Privacy readonly Arrow MemberExpression BinaryExpression ArithOp ArithOp ArithOp ArithOp BitOp CompareOp instanceof satisfies CompareOp BitOp BitOp BitOp LogicOp LogicOp ConditionalExpression LogicOp LogicOp AssignmentExpression UpdateOp PostfixExpression CallExpression InstantiationExpression TaggedTemplateExpression DynamicImport import ImportMeta JSXElement JSXSelfCloseEndTag JSXSelfClosingTag JSXIdentifier JSXBuiltin JSXIdentifier JSXNamespacedName JSXMemberExpression JSXSpreadAttribute JSXAttribute JSXAttributeValue JSXEscape JSXEndTag JSXOpenTag JSXFragmentTag JSXText JSXEscape JSXStartCloseTag JSXCloseTag PrefixCast < ArrowFunction TypeParamList SequenceExpression InstantiationExpression KeyofType keyof UniqueType unique ImportType InferredType infer TypeName ParenthesizedType FunctionSignature ParamList NewSignature IndexedType TupleType Label ArrayType ReadonlyType ObjectType MethodType PropertyType IndexSignature PropertyDefinition CallSignature TypePredicate asserts is NewSignature new UnionType LogicOp IntersectionType LogicOp ConditionalType ParameterizedType ClassDeclaration abstract implements type VariableDeclaration let var using TypeAliasDeclaration InterfaceDeclaration interface EnumDeclaration enum EnumBody NamespaceDeclaration namespace module AmbientDeclaration declare GlobalDeclaration global ClassDeclaration ClassBody AmbientFunctionDeclaration ExportGroup VariableName VariableName ImportDeclaration defer ImportGroup ForStatement for ForSpec ForInSpec ForOfSpec of WhileStatement while WithStatement with DoStatement do IfStatement if else SwitchStatement switch SwitchBody CaseLabel case DefaultLabel TryStatement try CatchClause catch FinallyClause finally ReturnStatement return ThrowStatement throw BreakStatement break ContinueStatement continue DebuggerStatement debugger LabeledStatement ExpressionStatement SingleExpression SingleClassItem",
        maxTerm: 380,
        context: IF,
        nodeProps: [
          ["isolate", -8, 5, 6, 14, 37, 39, 51, 53, 55, ""],
          ["group", -26, 9, 17, 19, 68, 207, 211, 215, 216, 218, 221, 224, 234, 237, 243, 245, 247, 249, 252, 258, 264, 266, 268, 270, 272, 274, 275, "Statement", -34, 13, 14, 32, 35, 36, 42, 51, 54, 55, 57, 62, 70, 72, 76, 80, 82, 84, 85, 110, 111, 120, 121, 136, 139, 141, 142, 143, 144, 145, 147, 148, 167, 169, 171, "Expression", -23, 31, 33, 37, 41, 43, 45, 173, 175, 177, 178, 180, 181, 182, 184, 185, 186, 188, 189, 190, 201, 203, 205, 206, "Type", -3, 88, 103, 109, "ClassItem"],
          ["openedBy", 23, "<", 38, "InterpolationStart", 56, "[", 60, "{", 73, "(", 160, "JSXStartCloseTag"],
          ["closedBy", -2, 24, 168, ">", 40, "InterpolationEnd", 50, "]", 61, "}", 74, ")", 165, "JSXEndTag"]
        ],
        propSources: [zF],
        skippedNodes: [0, 5, 6, 278],
        repeatNodeCount: 37,
        tokenData: "$Fq07[R!bOX%ZXY+gYZ-yZ[+g[]%Z]^.c^p%Zpq+gqr/mrs3cst:_tuEruvJSvwLkwx! Yxy!'iyz!(sz{!)}{|!,q|}!.O}!O!,q!O!P!/Y!P!Q!9j!Q!R#:O!R![#<_![!]#I_!]!^#Jk!^!_#Ku!_!`$![!`!a$$v!a!b$*T!b!c$,r!c!}Er!}#O$-|#O#P$/W#P#Q$4o#Q#R$5y#R#SEr#S#T$7W#T#o$8b#o#p$<r#p#q$=h#q#r$>x#r#s$@U#s$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$I|Er$I|$I}$Dk$I}$JO$Dk$JO$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr(n%d_$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z&j&hT$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c&j&zP;=`<%l&c'|'U]$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!b(SU(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!b(iP;=`<%l'}'|(oP;=`<%l&}'[(y]$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(rp)wU(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)rp*^P;=`<%l)r'[*dP;=`<%l(r#S*nX(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g#S+^P;=`<%l*g(n+dP;=`<%l%Z07[+rq$i&j(Wp(Z!b'|0/lOX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p$f%Z$f$g+g$g#BY%Z#BY#BZ+g#BZ$IS%Z$IS$I_+g$I_$JT%Z$JT$JU+g$JU$KV%Z$KV$KW+g$KW&FU%Z&FU&FV+g&FV;'S%Z;'S;=`+a<%l?HT%Z?HT?HU+g?HUO%Z07[.ST(X#S$i&j'}0/lO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c07[.n_$i&j(Wp(Z!b'}0/lOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)3p/x`$i&j!p),Q(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW1V`#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`2X!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW2d_#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At3l_(V':f$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k(^4r_$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k&z5vX$i&jOr5qrs6cs!^5q!^!_6y!_#o5q#o#p6y#p;'S5q;'S;=`7h<%lO5q&z6jT$d`$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c`6|TOr6yrs7]s;'S6y;'S;=`7b<%lO6y`7bO$d``7eP;=`<%l6y&z7kP;=`<%l5q(^7w]$d`$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!r8uZ(Z!bOY8pYZ6yZr8prs9hsw8pwx6yx#O8p#O#P6y#P;'S8p;'S;=`:R<%lO8p!r9oU$d`(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!r:UP;=`<%l8p(^:[P;=`<%l4k%9[:hh$i&j(Wp(Z!bOY%ZYZ&cZq%Zqr<Srs&}st%ZtuCruw%Zwx(rx!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr(r<__WS$i&j(Wp(Z!bOY<SYZ&cZr<Srs=^sw<Swx@nx!^<S!^!_Bm!_#O<S#O#P>`#P#o<S#o#pBm#p;'S<S;'S;=`Cl<%lO<S(Q=g]WS$i&j(Z!bOY=^YZ&cZw=^wx>`x!^=^!^!_?q!_#O=^#O#P>`#P#o=^#o#p?q#p;'S=^;'S;=`@h<%lO=^&n>gXWS$i&jOY>`YZ&cZ!^>`!^!_?S!_#o>`#o#p?S#p;'S>`;'S;=`?k<%lO>`S?XSWSOY?SZ;'S?S;'S;=`?e<%lO?SS?hP;=`<%l?S&n?nP;=`<%l>`!f?xWWS(Z!bOY?qZw?qwx?Sx#O?q#O#P?S#P;'S?q;'S;=`@b<%lO?q!f@eP;=`<%l?q(Q@kP;=`<%l=^'`@w]WS$i&j(WpOY@nYZ&cZr@nrs>`s!^@n!^!_Ap!_#O@n#O#P>`#P#o@n#o#pAp#p;'S@n;'S;=`Bg<%lO@ntAwWWS(WpOYApZrAprs?Ss#OAp#O#P?S#P;'SAp;'S;=`Ba<%lOAptBdP;=`<%lAp'`BjP;=`<%l@n#WBvYWS(Wp(Z!bOYBmZrBmrs?qswBmwxApx#OBm#O#P?S#P;'SBm;'S;=`Cf<%lOBm#WCiP;=`<%lBm(rCoP;=`<%l<S%9[C}i$i&j(o%1l(Wp(Z!bOY%ZYZ&cZr%Zrs&}st%ZtuCruw%Zwx(rx!Q%Z!Q![Cr![!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr%9[EoP;=`<%lCr07[FRk$i&j(Wp(Z!b$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr+dHRk$i&j(Wp(Z!b$]#tOY%ZYZ&cZr%Zrs&}st%ZtuGvuw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Gv![!^%Z!^!_*g!_!c%Z!c!}Gv!}#O%Z#O#P&c#P#R%Z#R#SGv#S#T%Z#T#oGv#o#p*g#p$g%Z$g;'SGv;'S;=`Iv<%lOGv+dIyP;=`<%lGv07[JPP;=`<%lEr(KWJ_`$i&j(Wp(Z!b#p(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWKl_$i&j$Q(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,#xLva(z+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sv%ZvwM{wx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWNW`$i&j#z(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At! c_(Y';W$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b'l!!i_$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b&z!#mX$i&jOw!#hwx6cx!^!#h!^!_!$Y!_#o!#h#o#p!$Y#p;'S!#h;'S;=`!$r<%lO!#h`!$]TOw!$Ywx7]x;'S!$Y;'S;=`!$l<%lO!$Y`!$oP;=`<%l!$Y&z!$uP;=`<%l!#h'l!%R]$d`$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r!Q!&PZ(WpOY!%zYZ!$YZr!%zrs!$Ysw!%zwx!&rx#O!%z#O#P!$Y#P;'S!%z;'S;=`!']<%lO!%z!Q!&yU$d`(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)r!Q!'`P;=`<%l!%z'l!'fP;=`<%l!!b/5|!'t_!l/.^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#&U!)O_!k!Lf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z-!n!*[b$i&j(Wp(Z!b(U%&f#q(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rxz%Zz{!+d{!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW!+o`$i&j(Wp(Z!b#n(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;x!,|`$i&j(Wp(Z!br+4YOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,$U!.Z_!]+Jf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!/ec$i&j(Wp(Z!b!Q.2^OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!0p!P!Q%Z!Q![!3Y![!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!0ya$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!2O!P!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!2Z_![!L^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!3eg$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!3Y![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S!3Y#S#X%Z#X#Y!4|#Y#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!5Vg$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx{%Z{|!6n|}%Z}!O!6n!O!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!6wc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!8_c$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!9uf$i&j(Wp(Z!b#o(ChOY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcxz!;Zz{#-}{!P!;Z!P!Q#/d!Q!^!;Z!^!_#(i!_!`#7S!`!a#8i!a!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z?O!;fb$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z>^!<w`$i&j(Z!b!X7`OY!<nYZ&cZw!<nwx!=yx!P!<n!P!Q!Eq!Q!^!<n!^!_!Gr!_!}!<n!}#O!KS#O#P!Dy#P#o!<n#o#p!Gr#p;'S!<n;'S;=`!L]<%lO!<n<z!>Q^$i&j!X7`OY!=yYZ&cZ!P!=y!P!Q!>|!Q!^!=y!^!_!@c!_!}!=y!}#O!CW#O#P!Dy#P#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!?Td$i&j!X7`O!^&c!_#W&c#W#X!>|#X#Z&c#Z#[!>|#[#]&c#]#^!>|#^#a&c#a#b!>|#b#g&c#g#h!>|#h#i&c#i#j!>|#j#k!>|#k#m&c#m#n!>|#n#o&c#p;'S&c;'S;=`&w<%lO&c7`!@hX!X7`OY!@cZ!P!@c!P!Q!AT!Q!}!@c!}#O!Ar#O#P!Bq#P;'S!@c;'S;=`!CQ<%lO!@c7`!AYW!X7`#W#X!AT#Z#[!AT#]#^!AT#a#b!AT#g#h!AT#i#j!AT#j#k!AT#m#n!AT7`!AuVOY!ArZ#O!Ar#O#P!B[#P#Q!@c#Q;'S!Ar;'S;=`!Bk<%lO!Ar7`!B_SOY!ArZ;'S!Ar;'S;=`!Bk<%lO!Ar7`!BnP;=`<%l!Ar7`!BtSOY!@cZ;'S!@c;'S;=`!CQ<%lO!@c7`!CTP;=`<%l!@c<z!C][$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#O!CW#O#P!DR#P#Q!=y#Q#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DWX$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DvP;=`<%l!CW<z!EOX$i&jOY!=yYZ&cZ!^!=y!^!_!@c!_#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!EnP;=`<%l!=y>^!Ezl$i&j(Z!b!X7`OY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#W&}#W#X!Eq#X#Z&}#Z#[!Eq#[#]&}#]#^!Eq#^#a&}#a#b!Eq#b#g&}#g#h!Eq#h#i&}#i#j!Eq#j#k!Eq#k#m&}#m#n!Eq#n#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}8r!GyZ(Z!b!X7`OY!GrZw!Grwx!@cx!P!Gr!P!Q!Hl!Q!}!Gr!}#O!JU#O#P!Bq#P;'S!Gr;'S;=`!J|<%lO!Gr8r!Hse(Z!b!X7`OY'}Zw'}x#O'}#P#W'}#W#X!Hl#X#Z'}#Z#[!Hl#[#]'}#]#^!Hl#^#a'}#a#b!Hl#b#g'}#g#h!Hl#h#i'}#i#j!Hl#j#k!Hl#k#m'}#m#n!Hl#n;'S'};'S;=`(f<%lO'}8r!JZX(Z!bOY!JUZw!JUwx!Arx#O!JU#O#P!B[#P#Q!Gr#Q;'S!JU;'S;=`!Jv<%lO!JU8r!JyP;=`<%l!JU8r!KPP;=`<%l!Gr>^!KZ^$i&j(Z!bOY!KSYZ&cZw!KSwx!CWx!^!KS!^!_!JU!_#O!KS#O#P!DR#P#Q!<n#Q#o!KS#o#p!JU#p;'S!KS;'S;=`!LV<%lO!KS>^!LYP;=`<%l!KS>^!L`P;=`<%l!<n=l!Ll`$i&j(Wp!X7`OY!LcYZ&cZr!Lcrs!=ys!P!Lc!P!Q!Mn!Q!^!Lc!^!_# o!_!}!Lc!}#O#%P#O#P!Dy#P#o!Lc#o#p# o#p;'S!Lc;'S;=`#&Y<%lO!Lc=l!Mwl$i&j(Wp!X7`OY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#W(r#W#X!Mn#X#Z(r#Z#[!Mn#[#](r#]#^!Mn#^#a(r#a#b!Mn#b#g(r#g#h!Mn#h#i(r#i#j!Mn#j#k!Mn#k#m(r#m#n!Mn#n#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r8Q# vZ(Wp!X7`OY# oZr# ors!@cs!P# o!P!Q#!i!Q!}# o!}#O#$R#O#P!Bq#P;'S# o;'S;=`#$y<%lO# o8Q#!pe(Wp!X7`OY)rZr)rs#O)r#P#W)r#W#X#!i#X#Z)r#Z#[#!i#[#])r#]#^#!i#^#a)r#a#b#!i#b#g)r#g#h#!i#h#i)r#i#j#!i#j#k#!i#k#m)r#m#n#!i#n;'S)r;'S;=`*Z<%lO)r8Q#$WX(WpOY#$RZr#$Rrs!Ars#O#$R#O#P!B[#P#Q# o#Q;'S#$R;'S;=`#$s<%lO#$R8Q#$vP;=`<%l#$R8Q#$|P;=`<%l# o=l#%W^$i&j(WpOY#%PYZ&cZr#%Prs!CWs!^#%P!^!_#$R!_#O#%P#O#P!DR#P#Q!Lc#Q#o#%P#o#p#$R#p;'S#%P;'S;=`#&S<%lO#%P=l#&VP;=`<%l#%P=l#&]P;=`<%l!Lc?O#&kn$i&j(Wp(Z!b!X7`OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#W%Z#W#X#&`#X#Z%Z#Z#[#&`#[#]%Z#]#^#&`#^#a%Z#a#b#&`#b#g%Z#g#h#&`#h#i%Z#i#j#&`#j#k#&`#k#m%Z#m#n#&`#n#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z9d#(r](Wp(Z!b!X7`OY#(iZr#(irs!Grsw#(iwx# ox!P#(i!P!Q#)k!Q!}#(i!}#O#+`#O#P!Bq#P;'S#(i;'S;=`#,`<%lO#(i9d#)th(Wp(Z!b!X7`OY*gZr*grs'}sw*gwx)rx#O*g#P#W*g#W#X#)k#X#Z*g#Z#[#)k#[#]*g#]#^#)k#^#a*g#a#b#)k#b#g*g#g#h#)k#h#i*g#i#j#)k#j#k#)k#k#m*g#m#n#)k#n;'S*g;'S;=`+Z<%lO*g9d#+gZ(Wp(Z!bOY#+`Zr#+`rs!JUsw#+`wx#$Rx#O#+`#O#P!B[#P#Q#(i#Q;'S#+`;'S;=`#,Y<%lO#+`9d#,]P;=`<%l#+`9d#,cP;=`<%l#(i?O#,o`$i&j(Wp(Z!bOY#,fYZ&cZr#,frs!KSsw#,fwx#%Px!^#,f!^!_#+`!_#O#,f#O#P!DR#P#Q!;Z#Q#o#,f#o#p#+`#p;'S#,f;'S;=`#-q<%lO#,f?O#-tP;=`<%l#,f?O#-zP;=`<%l!;Z07[#.[b$i&j(Wp(Z!b(O0/l!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z07[#/o_$i&j(Wp(Z!bT0/lOY#/dYZ&cZr#/drs#0nsw#/dwx#4Ox!^#/d!^!_#5}!_#O#/d#O#P#1p#P#o#/d#o#p#5}#p;'S#/d;'S;=`#6|<%lO#/d06j#0w]$i&j(Z!bT0/lOY#0nYZ&cZw#0nwx#1px!^#0n!^!_#3R!_#O#0n#O#P#1p#P#o#0n#o#p#3R#p;'S#0n;'S;=`#3x<%lO#0n05W#1wX$i&jT0/lOY#1pYZ&cZ!^#1p!^!_#2d!_#o#1p#o#p#2d#p;'S#1p;'S;=`#2{<%lO#1p0/l#2iST0/lOY#2dZ;'S#2d;'S;=`#2u<%lO#2d0/l#2xP;=`<%l#2d05W#3OP;=`<%l#1p01O#3YW(Z!bT0/lOY#3RZw#3Rwx#2dx#O#3R#O#P#2d#P;'S#3R;'S;=`#3r<%lO#3R01O#3uP;=`<%l#3R06j#3{P;=`<%l#0n05x#4X]$i&j(WpT0/lOY#4OYZ&cZr#4Ors#1ps!^#4O!^!_#5Q!_#O#4O#O#P#1p#P#o#4O#o#p#5Q#p;'S#4O;'S;=`#5w<%lO#4O00^#5XW(WpT0/lOY#5QZr#5Qrs#2ds#O#5Q#O#P#2d#P;'S#5Q;'S;=`#5q<%lO#5Q00^#5tP;=`<%l#5Q05x#5zP;=`<%l#4O01p#6WY(Wp(Z!bT0/lOY#5}Zr#5}rs#3Rsw#5}wx#5Qx#O#5}#O#P#2d#P;'S#5};'S;=`#6v<%lO#5}01p#6yP;=`<%l#5}07[#7PP;=`<%l#/d)3h#7ab$i&j$Q(Ch(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;ZAt#8vb$Z#t$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z'Ad#:Zp$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#U%Z#U#V#?i#V#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#d#Bq#d#l%Z#l#m#Es#m#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#<jk$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#>j_$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#?rd$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#A]f$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Bzc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Dbe$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#E|g$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Gpi$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x#Il_!g$b$i&j$O)Lv(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)[#Jv_al$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f#LS^h#)`#R-<U(Wp(Z!b$n7`OY*gZr*grs'}sw*gwx)rx!P*g!P!Q#MO!Q!^*g!^!_#Mt!_!`$ f!`#O*g#P;'S*g;'S;=`+Z<%lO*g(n#MXX$k&j(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El#M}Z#r(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx!_*g!_!`#Np!`#O*g#P;'S*g;'S;=`+Z<%lO*g(El#NyX$Q(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El$ oX#s(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g*)x$!ga#`*!Y$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`!a$#l!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(K[$#w_#k(Cl$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x$%Vag!*r#s(Ch$f#|$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`$&[!`!a$'f!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$&g_#s(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$'qa#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`!a$(v!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$)R`#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(Kd$*`a(r(Ct$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!a%Z!a!b$+e!b#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$+p`$i&j#{(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z%#`$,}_!|$Ip$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f$.X_!S0,v$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(n$/]Z$i&jO!^$0O!^!_$0f!_#i$0O#i#j$0k#j#l$0O#l#m$2^#m#o$0O#o#p$0f#p;'S$0O;'S;=`$4i<%lO$0O(n$0VT_#S$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c#S$0kO_#S(n$0p[$i&jO!Q&c!Q![$1f![!^&c!_!c&c!c!i$1f!i#T&c#T#Z$1f#Z#o&c#o#p$3|#p;'S&c;'S;=`&w<%lO&c(n$1kZ$i&jO!Q&c!Q![$2^![!^&c!_!c&c!c!i$2^!i#T&c#T#Z$2^#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$2cZ$i&jO!Q&c!Q![$3U![!^&c!_!c&c!c!i$3U!i#T&c#T#Z$3U#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$3ZZ$i&jO!Q&c!Q![$0O![!^&c!_!c&c!c!i$0O!i#T&c#T#Z$0O#Z#o&c#p;'S&c;'S;=`&w<%lO&c#S$4PR!Q![$4Y!c!i$4Y#T#Z$4Y#S$4]S!Q![$4Y!c!i$4Y#T#Z$4Y#q#r$0f(n$4lP;=`<%l$0O#1[$4z_!Y#)l$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$6U`#x(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;p$7c_$i&j(Wp(Z!b(a+4QOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$8qk$i&j(Wp(Z!b(T,2j$_#t(e$I[OY%ZYZ&cZr%Zrs&}st%Ztu$8buw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$8b![!^%Z!^!_*g!_!c%Z!c!}$8b!}#O%Z#O#P&c#P#R%Z#R#S$8b#S#T%Z#T#o$8b#o#p*g#p$g%Z$g;'S$8b;'S;=`$<l<%lO$8b+d$:qk$i&j(Wp(Z!b$_#tOY%ZYZ&cZr%Zrs&}st%Ztu$:fuw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$:f![!^%Z!^!_*g!_!c%Z!c!}$:f!}#O%Z#O#P&c#P#R%Z#R#S$:f#S#T%Z#T#o$:f#o#p*g#p$g%Z$g;'S$:f;'S;=`$<f<%lO$:f+d$<iP;=`<%l$:f07[$<oP;=`<%l$8b#Jf$<{X!_#Hb(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g,#x$=sa(y+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p#q$+e#q;'S%Z;'S;=`+a<%lO%Z)>v$?V_!^(CdvBr$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z?O$@a_!q7`$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$Aq|$i&j(Wp(Z!b'|0/l$]#t(T,2j(e$I[OX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr07[$D|k$i&j(Wp(Z!b'}0/l$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr",
        tokenizers: [WF, KF, cF, hF, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, DF, new CF("$S~RRtu[#O#Pg#S#T#|~_P#o#pb~gOx~~jVO#i!P#i#j!U#j#l!P#l#m!q#m;'S!P;'S;=`#v<%lO!P~!UO!U~~!XS!Q![!e!c!i!e#T#Z!e#o#p#Z~!hR!Q![!q!c!i!q#T#Z!q~!tR!Q![!}!c!i!}#T#Z!}~#QR!Q![!P!c!i!P#T#Z!P~#^R!Q![#g!c!i#g#T#Z#g~#jS!Q![#g!c!i#g#T#Z#g#q#r!P~#yP;=`<%l!P~$RO(c~~", 141, 340), new CF("j~RQYZXz{^~^O(Q~~aP!P!Qd~iO(R~~", 25, 323)],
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
          get: FF => BF[FF] || -1
        }, {
          term: 343,
          get: FF => oF[FF] || -1
        }, {
          term: 95,
          get: FF => sF[FF] || -1
        }],
        tokenPrec: 15201
      });
    var lF = yF(54619),
      OF = yF(54596),
      jF = yF(54602),
      YF = yF(54587);
    const xF = [(0, YF.v)("function ${name}(${params}) {\n\t${}\n}", {
        label: "function",
        detail: "definition",
        type: "keyword"
      }), (0, YF.v)("for (let ${index} = 0; ${index} < ${bound}; ${index}++) {\n\t${}\n}", {
        label: "for",
        detail: "loop",
        type: "keyword"
      }), (0, YF.v)("for (let ${name} of ${collection}) {\n\t${}\n}", {
        label: "for",
        detail: "of loop",
        type: "keyword"
      }), (0, YF.v)("do {\n\t${}\n} while (${})", {
        label: "do",
        detail: "loop",
        type: "keyword"
      }), (0, YF.v)("while (${}) {\n\t${}\n}", {
        label: "while",
        detail: "loop",
        type: "keyword"
      }), (0, YF.v)("try {\n\t${}\n} catch (${error}) {\n\t${}\n}", {
        label: "try",
        detail: "/ catch block",
        type: "keyword"
      }), (0, YF.v)("if (${}) {\n\t${}\n}", {
        label: "if",
        detail: "block",
        type: "keyword"
      }), (0, YF.v)("if (${}) {\n\t${}\n} else {\n\t${}\n}", {
        label: "if",
        detail: "/ else block",
        type: "keyword"
      }), (0, YF.v)("class ${name} {\n\tconstructor(${params}) {\n\t\t${}\n\t}\n}", {
        label: "class",
        detail: "definition",
        type: "keyword"
      }), (0, YF.v)('import {${names}} from "${module}"\n${}', {
        label: "import",
        detail: "named",
        type: "keyword"
      }), (0, YF.v)('import ${name} from "${module}"\n${}', {
        label: "import",
        detail: "default",
        type: "keyword"
      })],
      TF = xF.concat([(0, YF.v)("interface ${name} {\n\t${}\n}", {
        label: "interface",
        detail: "definition",
        type: "keyword"
      }), (0, YF.v)("type ${name} = ${type}", {
        label: "type",
        detail: "definition",
        type: "keyword"
      }), (0, YF.v)("enum ${name} {\n\t${}\n}", {
        label: "enum",
        detail: "definition",
        type: "keyword"
      })]),
      iF = new EF.p,
      dF = new Set(["Script", "Block", "FunctionExpression", "FunctionDeclaration", "ArrowFunction", "MethodDeclaration", "ForStatement"]);

    function FL(FF) {
      return (LF, yF) => {
        let EF = LF.node.getChild("VariableDefinition");
        return EF && yF(EF, FF), !0
      }
    }
    const LL = ["FunctionDeclaration"],
      yL = {
        FunctionDeclaration: FL("function"),
        ClassDeclaration: FL("class"),
        ClassExpression: () => !0,
        EnumDeclaration: FL("constant"),
        TypeAliasDeclaration: FL("type"),
        NamespaceDeclaration: FL("namespace"),
        VariableDefinition(FF, LF) {
          FF.matchContext(LL) || LF(FF, "variable")
        },
        TypeDefinition(FF, LF) {
          LF(FF, "type")
        },
        __proto__: null
      };

    function EL(FF, LF) {
      let yF = iF.get(LF);
      if (yF) return yF;
      let VF = [],
        UF = !0;

      function ZF(LF, yF) {
        let EF = FF.sliceString(LF.from, LF.to);
        VF.push({
          label: EF,
          type: yF
        })
      }
      return LF.cursor(EF.f.IncludeAnonymous).iterate((LF => {
        if (UF) UF = !1;
        else if (LF.name) {
          let FF = yL[LF.name];
          if (FF && FF(LF, ZF) || dF.has(LF.name)) return !1
        } else if (LF.to - LF.from > 8192) {
          for (let yF of EL(FF, LF.node)) VF.push(yF);
          return !1
        }
      })), iF.set(LF, VF), VF
    }
    const VL = /^[\w$\xa1-\uffff][\w$\d\xa1-\uffff]*$/,
      UL = ["TemplateString", "String", "RegExp", "LineComment", "BlockComment", "VariableDefinition", "TypeDefinition", "Label", "PropertyDefinition", "PropertyName", "PrivatePropertyDefinition", "PrivatePropertyName", "JSXText", "JSXAttributeValue", "JSXOpenTag", "JSXCloseTag", "JSXSelfClosingTag", ".", "?."];

    function ZL(FF) {
      let LF = (0, lF.qb)(FF.state).resolveInner(FF.pos, -1);
      if (UL.indexOf(LF.name) > -1) return null;
      let yF = "VariableName" == LF.name || LF.to - LF.from < 20 && VL.test(FF.state.sliceDoc(LF.from, LF.to));
      if (!yF && !FF.explicit) return null;
      let EF = [];
      for (let VF = LF; VF; VF = VF.parent) dF.has(VF.name) && (EF = EF.concat(EL(FF.state.doc, VF)));
      return {
        options: EF,
        from: yF ? LF.from : FF.pos,
        validFor: VL
      }
    }
    const pL = lF.k.define({
        name: "javascript",
        parser: SF.configure({
          props: [lF.R.add({
            IfStatement: (0, lF.s)({
              except: /^\s*({|else\b)/
            }),
            TryStatement: (0, lF.s)({
              except: /^\s*({|catch\b|finally\b)/
            }),
            LabeledStatement: lF.z,
            SwitchBody: FF => {
              let LF = FF.textAfter,
                yF = /^\s*\}/.test(LF),
                EF = /^\s*(case|default)\b/.test(LF);
              return FF.baseIndent + (yF ? 0 : EF ? 1 : 2) * FF.unit
            },
            Block: (0, lF.x)({
              closing: "}"
            }),
            ArrowFunction: FF => FF.baseIndent + FF.unit,
            "TemplateString BlockComment": () => null,
            "Statement Property": (0, lF.s)({
              except: /^\s*{/
            }),
            JSXElement(FF) {
              let LF = /^\s*<\//.test(FF.textAfter);
              return FF.lineIndent(FF.node.from) + (LF ? 0 : FF.unit)
            },
            JSXEscape(FF) {
              let LF = /\s*\}/.test(FF.textAfter);
              return FF.lineIndent(FF.node.from) + (LF ? 0 : FF.unit)
            },
            "JSXOpenTag JSXSelfClosingTag": FF => FF.column(FF.node.from) + FF.unit
          }), lF.K.add({
            "Block ClassBody SwitchBody EnumBody ObjectExpression ArrayExpression ObjectType": lF.E,
            BlockComment: FF => ({
              from: FF.from + 2,
              to: FF.to - 2
            }),
            JSXElement(FF) {
              let LF = FF.firstChild;
              if (!LF || "JSXSelfClosingTag" == LF.name) return null;
              let yF = FF.lastChild;
              return {
                from: LF.to,
                to: yF.type.isError ? FF.to : yF.from
              }
            },
            "JSXSelfClosingTag JSXOpenTag"(FF) {
              var LF;
              let yF = null === (LF = FF.firstChild) || void 0 === LF ? void 0 : LF.nextSibling,
                EF = FF.lastChild;
              return !yF || yF.type.isError ? null : {
                from: yF.to,
                to: EF.type.isError ? FF.to : EF.from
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
      uL = {
        test: FF => /^JSX/.test(FF.name),
        facet: (0, lF.v)({
          commentTokens: {
            block: {
              open: "{/*",
              close: "*/}"
            }
          }
        })
      },
      HL = pL.configure({
        dialect: "ts"
      }, "typescript"),
      NL = pL.configure({
        dialect: "jsx",
        props: [lF.fb.add((FF => FF.isTop ? [uL] : void 0))]
      }),
      rL = pL.configure({
        dialect: "jsx ts",
        props: [lF.fb.add((FF => FF.isTop ? [uL] : void 0))]
      }, "typescript");
    let AL = FF => ({
      label: FF,
      type: "keyword"
    });
    const CL = "break case const continue default delete export extends false finally in instanceof let new return static super switch this throw true typeof var yield".split(" ").map(AL),
      JL = CL.concat(["declare", "implements", "private", "protected", "public"].map(AL));

    function GL() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        LF = FF.jsx ? FF.typescript ? rL : NL : FF.typescript ? HL : pL,
        yF = FF.typescript ? TF.concat(JL) : xF.concat(CL);
      return new lF.m(LF, [pL.data.of({
        autocomplete: (0, YF.t)(UL, (0, YF.n)(yF))
      }), pL.data.of({
        autocomplete: ZL
      }), FF.jsx ? vL : []])
    }

    function eL(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : FF.length;
      for (let EF = null === LF || void 0 === LF ? void 0 : LF.firstChild; EF; EF = EF.nextSibling)
        if ("JSXIdentifier" == EF.name || "JSXBuiltin" == EF.name || "JSXNamespacedName" == EF.name || "JSXMemberExpression" == EF.name) return FF.sliceString(EF.from, Math.min(EF.to, yF));
      return ""
    }
    const bL = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      vL = jF.f.inputHandler.of(((FF, LF, yF, EF, VF) => {
        if ((bL ? FF.composing : FF.compositionStarted) || FF.state.readOnly || LF != yF || ">" != EF && "/" != EF || !pL.isActiveAt(FF.state, LF, -1)) return !1;
        let UF = VF(),
          {
            state: ZF
          } = UF,
          pF = ZF.changeByRange((FF => {
            var LF;
            let yF, {
                head: VF
              } = FF,
              UF = (0, lF.qb)(ZF).resolveInner(VF - 1, -1);
            if ("JSXStartTag" == UF.name && (UF = UF.parent), ZF.doc.sliceString(VF - 1, VF) != EF || "JSXAttributeValue" == UF.name && UF.to > VF);
            else {
              if (">" == EF && "JSXFragmentTag" == UF.name) return {
                range: FF,
                changes: {
                  from: VF,
                  insert: "</>"
                }
              };
              if ("/" == EF && "JSXStartCloseTag" == UF.name) {
                let FF = UF.parent,
                  EF = FF.parent;
                if (EF && FF.from == VF - 2 && ((yF = eL(ZF.doc, EF.firstChild, VF)) || "JSXFragmentTag" == (null === (LF = EF.firstChild) || void 0 === LF ? void 0 : LF.name))) {
                  let FF = `${yF}>`;
                  return {
                    range: OF.i.cursor(VF + FF.length, -1),
                    changes: {
                      from: VF,
                      insert: FF
                    }
                  }
                }
              } else if (">" == EF) {
                let LF = function(FF) {
                  for (;;) {
                    if ("JSXOpenTag" == FF.name || "JSXSelfClosingTag" == FF.name || "JSXFragmentTag" == FF.name) return FF;
                    if ("JSXEscape" == FF.name || !FF.parent) return null;
                    FF = FF.parent
                  }
                }(UF);
                if (LF && "JSXOpenTag" == LF.name && !/^\/?>|^<\//.test(ZF.doc.sliceString(VF, VF + 2)) && (yF = eL(ZF.doc, LF, VF))) return {
                  range: FF,
                  changes: {
                    from: VF,
                    insert: `</${yF}>`
                  }
                }
              }
            }
            return {
              range: FF
            }
          }));
        return !pF.changes.empty && (FF.dispatch([UF, ZF.update(pF, {
          userEvent: "input.complete",
          scrollIntoView: !0
        })]), !0)
      }))
  },
  54619: (FF, LF, yF) => {
    yF.d(LF, {
      A: () => vL,
      E: () => xF,
      H: () => HL,
      K: () => YF,
      M: () => bF,
      N: () => PF,
      Q: () => IF,
      R: () => WF,
      U: () => OF,
      W: () => nF,
      _: () => kF,
      cb: () => oL,
      d: () => ML,
      fb: () => rF,
      g: () => DF,
      jb: () => qL,
      k: () => JF,
      m: () => tF,
      nb: () => eF,
      q: () => mL,
      qb: () => GF,
      s: () => SF,
      u: () => tL,
      v: () => NF,
      x: () => BF,
      z: () => sF
    });
    var EF, VF = yF(54627),
      UF = yF(54596),
      ZF = yF(54602),
      pF = yF(54633),
      uF = yF(54607);
    const HF = new VF.j;

    function NF(FF) {
      return UF.l.define({
        combine: FF ? LF => LF.concat(FF) : void 0
      })
    }
    const rF = new VF.j;
    class AF {
      constructor(FF, LF) {
        let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this.data = FF, this.name = EF, UF.j.prototype.hasOwnProperty("tree") || Object.defineProperty(UF.j.prototype, "tree", {
          get() {
            return GF(this)
          }
        }), this.parser = LF, this.extension = [fF.of(this), UF.j.languageData.of(((FF, LF, yF) => {
          let EF = CF(FF, LF, yF),
            VF = EF.type.prop(HF);
          if (!VF) return [];
          let UF = FF.facet(VF),
            ZF = EF.type.prop(rF);
          if (ZF) {
            let VF = EF.resolve(LF - EF.from, yF);
            for (let LF of ZF)
              if (LF.test(VF, FF)) {
                let yF = FF.facet(LF.facet);
                return "replace" == LF.type ? yF : yF.concat(UF)
              }
          }
          return UF
        }))].concat(yF)
      }
      isActiveAt(FF, LF) {
        return CF(FF, LF, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1).type.prop(HF) == this.data
      }
      findRegions(FF) {
        let LF = FF.facet(fF);
        if ((null === LF || void 0 === LF ? void 0 : LF.data) == this.data) return [{
          from: 0,
          to: FF.doc.length
        }];
        if (!LF || !LF.allowsNesting) return [];
        let yF = [],
          EF = (FF, LF) => {
            if (FF.prop(HF) == this.data) return void yF.push({
              from: LF,
              to: LF + FF.length
            });
            let UF = FF.prop(VF.j.mounted);
            if (UF) {
              if (UF.tree.prop(HF) == this.data) {
                if (UF.overlay)
                  for (let FF of UF.overlay) yF.push({
                    from: FF.from + LF,
                    to: FF.to + LF
                  });
                else yF.push({
                  from: LF,
                  to: LF + FF.length
                });
                return
              }
              if (UF.overlay) {
                let FF = yF.length;
                if (EF(UF.tree, UF.overlay[0].from + LF), yF.length > FF) return
              }
            }
            for (let yF = 0; yF < FF.children.length; yF++) {
              let UF = FF.children[yF];
              UF instanceof VF.y && EF(UF, FF.positions[yF] + LF)
            }
          };
        return EF(GF(FF), 0), yF
      }
      get allowsNesting() {
        return !0
      }
    }

    function CF(FF, LF, yF) {
      let EF = FF.facet(fF),
        UF = GF(FF).topNode;
      if (!EF || EF.allowsNesting)
        for (let ZF = UF; ZF; ZF = ZF.enter(LF, yF, VF.f.ExcludeBuffers | VF.f.EnterBracketed)) ZF.type.isTop && (UF = ZF);
      return UF
    }
    AF.setState = UF.A.define();
    class JF extends AF {
      constructor(FF, LF, yF) {
        super(FF, LF, [], yF), this.parser = LF
      }
      static define(FF) {
        let LF = NF(FF.languageData);
        return new JF(LF, FF.parser.configure({
          props: [HF.add((FF => FF.isTop ? LF : void 0))]
        }), FF.name)
      }
      configure(FF, LF) {
        return new JF(this.data, this.parser.configure(FF), LF || this.name)
      }
      get allowsNesting() {
        return this.parser.hasWrappers()
      }
    }

    function GF(FF) {
      let LF = FF.field(AF.state, !1);
      return LF ? LF.tree : VF.y.empty
    }

    function eF(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF.doc.length;
      var yF;
      return (null === (yF = FF.field(AF.state, !1)) || void 0 === yF ? void 0 : yF.context.isDone(LF)) || !1
    }

    function bF(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF.viewport.to,
        yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        EF = function(FF, LF) {
          let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
          var EF;
          let VF = null === (EF = FF.field(AF.state, !1)) || void 0 === EF ? void 0 : EF.context;
          if (!VF) return null;
          let UF = VF.viewport;
          VF.updateViewport({
            from: 0,
            to: LF
          });
          let ZF = VF.isDone(LF) || VF.work(yF, LF) ? VF.tree : null;
          return VF.updateViewport(UF), ZF
        }(FF.state, LF, yF);
      return EF != GF(FF.state) && FF.dispatch({}), !!EF
    }
    class vF {
      constructor(FF) {
        this.doc = FF, this.cursorPos = 0, this.string = "", this.cursor = FF.iter()
      }
      get length() {
        return this.doc.length
      }
      syncTo(FF) {
        return this.string = this.cursor.next(FF - this.cursorPos).value, this.cursorPos = FF + this.string.length, this.cursorPos - this.string.length
      }
      chunk(FF) {
        return this.syncTo(FF), this.string
      }
      get lineChunks() {
        return !0
      }
      read(FF, LF) {
        let yF = this.cursorPos - this.string.length;
        return FF < yF || LF >= this.cursorPos ? this.doc.sliceString(FF, LF) : this.string.slice(FF - yF, LF - yF)
      }
    }
    let QF = null;
    class MF {
      constructor(FF, LF) {
        let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          EF = arguments.length > 3 ? arguments[3] : void 0,
          VF = arguments.length > 4 ? arguments[4] : void 0,
          UF = arguments.length > 5 ? arguments[5] : void 0,
          ZF = arguments.length > 6 ? arguments[6] : void 0,
          pF = arguments.length > 7 ? arguments[7] : void 0;
        this.parser = FF, this.state = LF, this.fragments = yF, this.tree = EF, this.treeLen = VF, this.viewport = UF, this.skipped = ZF, this.scheduleOn = pF, this.parse = null, this.tempSkipped = []
      }
      static create(FF, LF, yF) {
        return new MF(FF, LF, [], VF.y.empty, 0, yF, [], null)
      }
      startParse() {
        return this.parser.startParse(new vF(this.state.doc), this.fragments)
      }
      work(FF, LF) {
        return null != LF && LF >= this.state.doc.length && (LF = void 0), this.tree != VF.y.empty && this.isDone(null !== LF && void 0 !== LF ? LF : this.state.doc.length) ? (this.takeTree(), !0) : this.withContext((() => {
          var yF;
          if ("number" == typeof FF) {
            let LF = Date.now() + FF;
            FF = () => Date.now() > LF
          }
          for (this.parse || (this.parse = this.startParse()), null != LF && (null == this.parse.stoppedAt || this.parse.stoppedAt > LF) && LF < this.state.doc.length && this.parse.stopAt(LF);;) {
            let EF = this.parse.advance();
            if (EF) {
              if (this.fragments = this.withoutTempSkipped(VF.x.addTree(EF, this.fragments, null != this.parse.stoppedAt)), this.treeLen = null !== (yF = this.parse.stoppedAt) && void 0 !== yF ? yF : this.state.doc.length, this.tree = EF, this.parse = null, !(this.treeLen < (null !== LF && void 0 !== LF ? LF : this.state.doc.length))) return !0;
              this.parse = this.startParse()
            }
            if (FF()) return !1
          }
        }))
      }
      takeTree() {
        let FF, LF;
        this.parse && (FF = this.parse.parsedPos) >= this.treeLen && ((null == this.parse.stoppedAt || this.parse.stoppedAt > FF) && this.parse.stopAt(FF), this.withContext((() => {
          for (; !(LF = this.parse.advance()););
        })), this.treeLen = FF, this.tree = LF, this.fragments = this.withoutTempSkipped(VF.x.addTree(this.tree, this.fragments, !0)), this.parse = null)
      }
      withContext(FF) {
        let LF = QF;
        QF = this;
        try {
          return FF()
        } finally {
          QF = LF
        }
      }
      withoutTempSkipped(FF) {
        for (let LF; LF = this.tempSkipped.pop();) FF = wF(FF, LF.from, LF.to);
        return FF
      }
      changes(FF, LF) {
        let {
          fragments: yF,
          tree: EF,
          treeLen: UF,
          viewport: ZF,
          skipped: pF
        } = this;
        if (this.takeTree(), !FF.empty) {
          let LF = [];
          if (FF.iterChangedRanges(((FF, yF, EF, VF) => LF.push({
              fromA: FF,
              toA: yF,
              fromB: EF,
              toB: VF
            }))), yF = VF.x.applyChanges(yF, LF), EF = VF.y.empty, UF = 0, ZF = {
              from: FF.mapPos(ZF.from, -1),
              to: FF.mapPos(ZF.to, 1)
            }, this.skipped.length) {
            pF = [];
            for (let LF of this.skipped) {
              let yF = FF.mapPos(LF.from, 1),
                EF = FF.mapPos(LF.to, -1);
              yF < EF && pF.push({
                from: yF,
                to: EF
              })
            }
          }
        }
        return new MF(this.parser, LF, yF, EF, UF, ZF, pF, this.scheduleOn)
      }
      updateViewport(FF) {
        if (this.viewport.from == FF.from && this.viewport.to == FF.to) return !1;
        this.viewport = FF;
        let LF = this.skipped.length;
        for (let yF = 0; yF < this.skipped.length; yF++) {
          let {
            from: LF,
            to: EF
          } = this.skipped[yF];
          LF < FF.to && EF > FF.from && (this.fragments = wF(this.fragments, LF, EF), this.skipped.splice(yF--, 1))
        }
        return !(this.skipped.length >= LF) && (this.reset(), !0)
      }
      reset() {
        this.parse && (this.takeTree(), this.parse = null)
      }
      skipUntilInView(FF, LF) {
        this.skipped.push({
          from: FF,
          to: LF
        })
      }
      static getSkippingParser(FF) {
        return new class extends VF.t {
          createParse(LF, yF, EF) {
            let UF = EF[0].from,
              ZF = EF[EF.length - 1].to;
            return {
              parsedPos: UF,
              advance() {
                let LF = QF;
                if (LF) {
                  for (let FF of EF) LF.tempSkipped.push(FF);
                  FF && (LF.scheduleOn = LF.scheduleOn ? Promise.all([LF.scheduleOn, FF]) : FF)
                }
                return this.parsedPos = ZF, new VF.y(VF.o.none, [], [], ZF - UF)
              },
              stoppedAt: null,
              stopAt() {}
            }
          }
        }
      }
      isDone(FF) {
        FF = Math.min(FF, this.state.doc.length);
        let LF = this.fragments;
        return this.treeLen >= FF && LF.length && 0 == LF[0].from && LF[0].to >= FF
      }
      static get() {
        return QF
      }
    }

    function wF(FF, LF, yF) {
      return VF.x.applyChanges(FF, [{
        fromA: LF,
        toA: yF,
        fromB: LF,
        toB: yF
      }])
    }
    class aF {
      constructor(FF) {
        this.context = FF, this.tree = FF.tree
      }
      apply(FF) {
        if (!FF.docChanged && this.tree == this.context.tree) return this;
        let LF = this.context.changes(FF.changes, FF.state),
          yF = this.context.treeLen == FF.startState.doc.length ? void 0 : Math.max(FF.changes.mapPos(this.context.treeLen), LF.viewport.to);
        return LF.work(20, yF) || LF.takeTree(), new aF(LF)
      }
      static init(FF) {
        let LF = Math.min(3e3, FF.doc.length),
          yF = MF.create(FF.facet(fF).parser, FF, {
            from: 0,
            to: LF
          });
        return yF.work(20, LF) || yF.takeTree(), new aF(yF)
      }
    }
    AF.state = UF.D.define({
      create: aF.init,
      update(FF, LF) {
        for (let yF of LF.effects)
          if (yF.is(AF.setState)) return yF.value;
        return LF.startState.facet(fF) != LF.state.facet(fF) ? aF.init(LF.state) : FF.apply(LF)
      }
    });
    let RF = FF => {
      let LF = setTimeout((() => FF()), 500);
      return () => clearTimeout(LF)
    };
    "undefined" != typeof requestIdleCallback && (RF = FF => {
      let LF = -1,
        yF = setTimeout((() => {
          LF = requestIdleCallback(FF, {
            timeout: 400
          })
        }), 100);
      return () => LF < 0 ? clearTimeout(yF) : cancelIdleCallback(LF)
    });
    const qF = "undefined" != typeof navigator && (null === (EF = navigator.scheduling) || void 0 === EF ? void 0 : EF.isInputPending) ? () => navigator.scheduling.isInputPending() : null,
      gF = ZF.m.fromClass(class {
        constructor(FF) {
          this.view = FF, this.working = null, this.workScheduled = 0, this.chunkEnd = -1, this.chunkBudget = -1, this.work = this.work.bind(this), this.scheduleWork()
        }
        update(FF) {
          let LF = this.view.state.field(AF.state).context;
          (LF.updateViewport(FF.view.viewport) || this.view.viewport.to > LF.treeLen) && this.scheduleWork(), (FF.docChanged || FF.selectionSet) && (this.view.hasFocus && (this.chunkBudget += 50), this.scheduleWork()), this.checkAsyncSchedule(LF)
        }
        scheduleWork() {
          if (this.working) return;
          let {
            state: FF
          } = this.view, LF = FF.field(AF.state);
          LF.tree == LF.context.tree && LF.context.isDone(FF.doc.length) || (this.working = RF(this.work))
        }
        work(FF) {
          this.working = null;
          let LF = Date.now();
          if (this.chunkEnd < LF && (this.chunkEnd < 0 || this.view.hasFocus) && (this.chunkEnd = LF + 3e4, this.chunkBudget = 3e3), this.chunkBudget <= 0) return;
          let {
            state: yF,
            viewport: {
              to: EF
            }
          } = this.view, VF = yF.field(AF.state);
          if (VF.tree == VF.context.tree && VF.context.isDone(EF + 1e5)) return;
          let UF = Date.now() + Math.min(this.chunkBudget, 100, FF && !qF ? Math.max(25, FF.timeRemaining() - 5) : 1e9),
            ZF = VF.context.treeLen < EF && yF.doc.length > EF + 1e3,
            pF = VF.context.work((() => qF && qF() || Date.now() > UF), EF + (ZF ? 0 : 1e5));
          this.chunkBudget -= Date.now() - LF, (pF || this.chunkBudget <= 0) && (VF.context.takeTree(), this.view.dispatch({
            effects: AF.setState.of(new aF(VF.context))
          })), this.chunkBudget > 0 && (!pF || ZF) && this.scheduleWork(), this.checkAsyncSchedule(VF.context)
        }
        checkAsyncSchedule(FF) {
          FF.scheduleOn && (this.workScheduled++, FF.scheduleOn.then((() => this.scheduleWork())).catch((FF => (0, ZF.V)(this.view.state, FF))).then((() => this.workScheduled--)), FF.scheduleOn = null)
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
      fF = UF.l.define({
        combine: FF => FF.length ? FF[0] : null,
        enables: FF => [AF.state, gF, ZF.f.contentAttributes.compute([FF], (LF => {
          let yF = LF.facet(FF);
          return yF && yF.name ? {
            "data-language": yF.name
          } : {}
        }))]
      });
    class tF {
      constructor(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        this.language = FF, this.support = LF, this.extension = [FF, LF]
      }
    }
    const XF = UF.l.define(),
      kF = UF.l.define({
        combine: FF => {
          if (!FF.length) return "  ";
          let LF = FF[0];
          if (!LF || /\S/.test(LF) || Array.from(LF).some((FF => FF != LF[0]))) throw new Error("Invalid indent unit: " + JSON.stringify(FF[0]));
          return LF
        }
      });

    function PF(FF) {
      let LF = FF.facet(kF);
      return 9 == LF.charCodeAt(0) ? FF.tabSize * LF.length : LF.length
    }

    function nF(FF, LF) {
      let yF = "",
        EF = FF.tabSize,
        VF = FF.facet(kF)[0];
      if ("\t" == VF) {
        for (; LF >= EF;) yF += "\t", LF -= EF;
        VF = " "
      }
      for (let UF = 0; UF < LF; UF++) yF += VF;
      return yF
    }

    function IF(FF, LF) {
      FF instanceof UF.j && (FF = new DF(FF));
      for (let EF of FF.state.facet(XF)) {
        let yF = EF(FF, LF);
        if (void 0 !== yF) return yF
      }
      let yF = GF(FF.state);
      return yF.length >= LF ? function(FF, LF, yF) {
        let EF = LF.resolveStack(yF),
          VF = LF.resolveInner(yF, -1).resolve(yF, 0).enterUnfinishedNodesBefore(yF);
        if (VF != EF.node) {
          let FF = [];
          for (let LF = VF; LF && !(LF.from < EF.node.from || LF.to > EF.node.to || LF.from == EF.node.from && LF.type == EF.node.type); LF = LF.parent) FF.push(LF);
          for (let LF = FF.length - 1; LF >= 0; LF--) EF = {
            node: FF[LF],
            next: EF
          }
        }
        return KF(EF, FF, yF)
      }(FF, yF, LF) : null
    }
    class DF {
      constructor(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.state = FF, this.options = LF, this.unit = PF(FF)
      }
      lineAt(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          yF = this.state.doc.lineAt(FF),
          {
            simulateBreak: EF,
            simulateDoubleBreak: VF
          } = this.options;
        return null != EF && EF >= yF.from && EF <= yF.to ? VF && EF == FF ? {
          text: "",
          from: FF
        } : (LF < 0 ? EF < FF : EF <= FF) ? {
          text: yF.text.slice(EF - yF.from),
          from: EF
        } : {
          text: yF.text.slice(0, EF - yF.from),
          from: yF.from
        } : yF
      }
      textAfterPos(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        if (this.options.simulateDoubleBreak && FF == this.options.simulateBreak) return "";
        let {
          text: yF,
          from: EF
        } = this.lineAt(FF, LF);
        return yF.slice(FF - EF, Math.min(yF.length, FF + 100 - EF))
      }
      column(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: yF,
            from: EF
          } = this.lineAt(FF, LF),
          VF = this.countColumn(yF, FF - EF),
          UF = this.options.overrideIndentation ? this.options.overrideIndentation(EF) : -1;
        return UF > -1 && (VF += UF - this.countColumn(yF, yF.search(/\S|$/))), VF
      }
      countColumn(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF.length;
        return (0, UF.V)(FF, this.state.tabSize, LF)
      }
      lineIndent(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: yF,
            from: EF
          } = this.lineAt(FF, LF),
          VF = this.options.overrideIndentation;
        if (VF) {
          let FF = VF(EF);
          if (FF > -1) return FF
        }
        return this.countColumn(yF, yF.search(/\S|$/))
      }
      get simulatedBreak() {
        return this.options.simulateBreak || null
      }
    }
    const WF = new VF.j;

    function KF(FF, LF, yF) {
      for (let EF = FF; EF; EF = EF.next) {
        let FF = cF(EF.node);
        if (FF) return FF(hF.create(LF, yF, EF))
      }
      return 0
    }

    function cF(FF) {
      let LF = FF.type.prop(WF);
      if (LF) return LF;
      let yF, EF = FF.firstChild;
      if (EF && (yF = EF.type.prop(VF.j.closedBy))) {
        let LF = FF.lastChild,
          EF = LF && yF.indexOf(LF.name) > -1;
        return FF => oF(FF, !0, 1, void 0, EF && ! function(FF) {
          return FF.pos == FF.options.simulateBreak && FF.options.simulateDoubleBreak
        }(FF) ? LF.from : void 0)
      }
      return null == FF.parent ? mF : null
    }

    function mF() {
      return 0
    }
    class hF extends DF {
      constructor(FF, LF, yF) {
        super(FF.state, FF.options), this.base = FF, this.pos = LF, this.context = yF
      }
      get node() {
        return this.context.node
      }
      static create(FF, LF, yF) {
        return new hF(FF, LF, yF)
      }
      get textAfter() {
        return this.textAfterPos(this.pos)
      }
      get baseIndent() {
        return this.baseIndentFor(this.node)
      }
      baseIndentFor(FF) {
        let LF = this.state.doc.lineAt(FF.from);
        for (;;) {
          let yF = FF.resolve(LF.from);
          for (; yF.parent && yF.parent.from == yF.from;) yF = yF.parent;
          if (zF(yF, FF)) break;
          LF = this.state.doc.lineAt(yF.from)
        }
        return this.lineIndent(LF.from)
      }
      continue () {
        return KF(this.context.next, this.base, this.pos)
      }
    }

    function zF(FF, LF) {
      for (let yF = LF; yF; yF = yF.parent)
        if (FF == yF) return !0;
      return !1
    }

    function BF(FF) {
      let {
        closing: LF,
        align: yF = !0,
        units: EF = 1
      } = FF;
      return FF => oF(FF, yF, EF, LF)
    }

    function oF(FF, LF, yF, EF, VF) {
      let UF = FF.textAfter,
        ZF = UF.match(/^\s*/)[0].length,
        pF = EF && UF.slice(ZF, ZF + EF.length) == EF || VF == FF.pos + ZF,
        uF = LF ? function(FF) {
          let LF = FF.node,
            yF = LF.childAfter(LF.from),
            EF = LF.lastChild;
          if (!yF) return null;
          let VF = FF.options.simulateBreak,
            UF = FF.state.doc.lineAt(yF.from),
            ZF = null == VF || VF <= UF.from ? UF.to : Math.min(UF.to, VF);
          for (let pF = yF.to;;) {
            let FF = LF.childAfter(pF);
            if (!FF || FF == EF) return null;
            if (!FF.type.isSkipped) {
              if (FF.from >= ZF) return null;
              let LF = /^ */.exec(UF.text.slice(yF.to - UF.from))[0].length;
              return {
                from: yF.from,
                to: yF.to + LF
              }
            }
            pF = FF.to
          }
        }(FF) : null;
      return uF ? pF ? FF.column(uF.from) : FF.column(uF.to) : FF.baseIndent + (pF ? 0 : FF.unit * yF)
    }
    const sF = FF => FF.baseIndent;

    function SF() {
      let {
        except: FF,
        units: LF = 1
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return yF => {
        let EF = FF && FF.test(yF.textAfter);
        return yF.baseIndent + (EF ? 0 : LF * yF.unit)
      }
    }
    const lF = 200;

    function OF() {
      return UF.j.transactionFilter.of((FF => {
        if (!FF.docChanged || !FF.isUserEvent("input.type") && !FF.isUserEvent("input.complete")) return FF;
        let LF = FF.startState.languageDataAt("indentOnInput", FF.startState.selection.main.head);
        if (!LF.length) return FF;
        let yF = FF.newDoc,
          {
            head: EF
          } = FF.newSelection.main,
          VF = yF.lineAt(EF);
        if (EF > VF.from + lF) return FF;
        let UF = yF.sliceString(VF.from, EF);
        if (!LF.some((FF => FF.test(UF)))) return FF;
        let {
          state: ZF
        } = FF, pF = -1, uF = [];
        for (let {
            head: HF
          }
          of ZF.selection.AA) {
          let FF = ZF.doc.lineAt(HF);
          if (FF.from == pF) continue;
          pF = FF.from;
          let LF = IF(ZF, FF.from);
          if (null == LF) continue;
          let yF = /^\s*/.exec(FF.text)[0],
            EF = nF(ZF, LF);
          yF != EF && uF.push({
            from: FF.from,
            to: FF.from + yF.length,
            insert: EF
          })
        }
        return uF.length ? [FF, {
          changes: uF,
          sequential: !0
        }] : FF
      }))
    }
    const jF = UF.l.define(),
      YF = new VF.j;

    function xF(FF) {
      let LF = FF.firstChild,
        yF = FF.lastChild;
      return LF && LF.to < yF.from ? {
        from: LF.to,
        to: yF.type.isError ? FF.to : yF.from
      } : null
    }

    function TF(FF) {
      let LF = FF.lastChild;
      return LF && LF.to == FF.to && LF.type.isError
    }

    function iF(FF, LF, yF) {
      for (let EF of FF.facet(jF)) {
        let VF = EF(FF, LF, yF);
        if (VF) return VF
      }
      return function(FF, LF, yF) {
        let EF = GF(FF);
        if (EF.length < yF) return null;
        let VF = null;
        for (let UF = EF.resolveStack(yF, 1); UF; UF = UF.next) {
          let ZF = UF.node;
          if (ZF.to <= yF || ZF.from > yF) continue;
          if (VF && ZF.from < LF) break;
          let pF = ZF.type.prop(YF);
          if (pF && (ZF.to < EF.length - 50 || EF.length == FF.doc.length || !TF(ZF))) {
            let EF = pF(ZF, FF);
            EF && EF.from <= yF && EF.from >= LF && EF.to > yF && (VF = EF)
          }
        }
        return VF
      }(FF, LF, yF)
    }

    function dF(FF, LF) {
      let yF = LF.mapPos(FF.from, 1),
        EF = LF.mapPos(FF.to, -1);
      return yF >= EF ? void 0 : {
        from: yF,
        to: EF
      }
    }
    const FL = UF.A.define({
        map: dF
      }),
      LL = UF.A.define({
        map: dF
      });

    function yL(FF) {
      let LF = [];
      for (let {
          head: yF
        }
        of FF.state.selection.AA) LF.some((FF => FF.from <= yF && FF.to >= yF)) || LF.push(FF.lineBlockAt(yF));
      return LF
    }
    const EL = UF.D.define({
      create: () => ZF.b.none,
      update(FF, LF) {
        LF.isUserEvent("delete") && LF.changes.iterChangedRanges(((LF, yF) => FF = VL(FF, LF, yF))), FF = FF.map(LF.changes);
        for (let yF of LF.effects)
          if (yF.is(FL) && !ZL(FF, yF.value.from, yF.value.to)) {
            let {
              preparePlaceholder: EF
            } = LF.state.facet(rL), VF = EF ? ZF.b.replace({
              widget: new GL(EF(LF.state, yF.value))
            }) : JL;
            FF = FF.update({
              add: [VF.range(yF.value.from, yF.value.to)]
            })
          } else yF.is(LL) && (FF = FF.update({
            filter: (FF, LF) => yF.value.from != FF || yF.value.to != LF,
            filterFrom: yF.value.from,
            filterTo: yF.value.to
          }));
        return LF.selection && (FF = VL(FF, LF.selection.main.head)), FF
      },
      provide: FF => ZF.f.ny.from(FF),
      toJSON(FF, LF) {
        let yF = [];
        return FF.between(0, LF.doc.length, ((FF, LF) => {
          yF.push(FF, LF)
        })), yF
      },
      fromJSON(FF) {
        if (!Array.isArray(FF) || FF.length % 2) throw new RangeError("Invalid JSON for fold state");
        let LF = [];
        for (let yF = 0; yF < FF.length;) {
          let EF = FF[yF++],
            VF = FF[yF++];
          if ("number" != typeof EF || "number" != typeof VF) throw new RangeError("Invalid JSON for fold state");
          LF.push(JL.range(EF, VF))
        }
        return ZF.b.set(LF, !0)
      }
    });

    function VL(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : LF,
        EF = !1;
      return FF.between(LF, yF, ((FF, VF) => {
        FF < yF && VF > LF && (EF = !0)
      })), EF ? FF.update({
        filterFrom: LF,
        filterTo: yF,
        filter: (FF, EF) => FF >= yF || EF <= LF
      }) : FF
    }

    function UL(FF, LF, yF) {
      var EF;
      let VF = null;
      return null === (EF = FF.field(EL, !1)) || void 0 === EF || EF.between(LF, yF, ((FF, LF) => {
        (!VF || VF.from > FF) && (VF = {
          from: FF,
          to: LF
        })
      })), VF
    }

    function ZL(FF, LF, yF) {
      let EF = !1;
      return FF.between(LF, LF, ((FF, VF) => {
        FF == LF && VF == yF && (EF = !0)
      })), EF
    }

    function pL(FF, LF) {
      return FF.field(EL, !1) ? LF : LF.concat(UF.A.appendConfig.of(AL()))
    }

    function uL(FF, LF) {
      let yF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
        EF = FF.state.doc.lineAt(LF.from).number,
        VF = FF.state.doc.lineAt(LF.to).number;
      return ZF.f.announce.of(`${FF.state.phrase(yF?"Folded lines":"Unfolded lines")} ${EF} ${FF.state.phrase("to")} ${VF}.`)
    }
    const HL = [{
        key: "Ctrl-Shift-[",
        mac: "Cmd-Alt-[",
        run: FF => {
          for (let LF of yL(FF)) {
            let yF = iF(FF.state, LF.from, LF.to);
            if (yF) return FF.dispatch({
              effects: pL(FF.state, [FL.of(yF), uL(FF, yF)])
            }), !0
          }
          return !1
        }
      }, {
        key: "Ctrl-Shift-]",
        mac: "Cmd-Alt-]",
        run: FF => {
          if (!FF.state.field(EL, !1)) return !1;
          let LF = [];
          for (let yF of yL(FF)) {
            let EF = UL(FF.state, yF.from, yF.to);
            EF && LF.push(LL.of(EF), uL(FF, EF, !1))
          }
          return LF.length && FF.dispatch({
            effects: LF
          }), LF.length > 0
        }
      }, {
        key: "Ctrl-Alt-[",
        run: FF => {
          let {
            state: LF
          } = FF, yF = [];
          for (let EF = 0; EF < LF.doc.length;) {
            let VF = FF.lineBlockAt(EF),
              UF = iF(LF, VF.from, VF.to);
            UF && yF.push(FL.of(UF)), EF = (UF ? FF.lineBlockAt(UF.to) : VF).to + 1
          }
          return yF.length && FF.dispatch({
            effects: pL(FF.state, yF)
          }), !!yF.length
        }
      }, {
        key: "Ctrl-Alt-]",
        run: FF => {
          let LF = FF.state.field(EL, !1);
          if (!LF || !LF.size) return !1;
          let yF = [];
          return LF.between(0, FF.state.doc.length, ((FF, LF) => {
            yF.push(LL.of({
              from: FF,
              to: LF
            }))
          })), FF.dispatch({
            effects: yF
          }), !0
        }
      }],
      NL = {
        placeholderDOM: null,
        preparePlaceholder: null,
        placeholderText: "\u2026"
      },
      rL = UF.l.define({
        combine: FF => (0, UF.R)(FF, NL)
      });

    function AL(FF) {
      let LF = [EL, QL];
      return FF && LF.push(rL.of(FF)), LF
    }

    function CL(FF, LF) {
      let {
        state: yF
      } = FF, EF = yF.facet(rL), VF = LF => {
        let yF = FF.lineBlockAt(FF.posAtDOM(LF.target)),
          EF = UL(FF.state, yF.from, yF.to);
        EF && FF.dispatch({
          effects: LL.of(EF)
        }), LF.preventDefault()
      };
      if (EF.placeholderDOM) return EF.placeholderDOM(FF, VF, LF);
      let UF = document.createElement("span");
      return UF.textContent = EF.placeholderText, UF.setAttribute("aria-label", yF.phrase("folded code")), UF.title = yF.phrase("unfold"), UF.className = "cm-foldPlaceholder", UF.onclick = VF, UF
    }
    const JL = ZF.b.replace({
      widget: new class extends ZF.q {
        toDOM(FF) {
          return CL(FF, null)
        }
      }
    });
    class GL extends ZF.q {
      constructor(FF) {
        super(), this.value = FF
      }
      eq(FF) {
        return this.value == FF.value
      }
      toDOM(FF) {
        return CL(FF, this.value)
      }
    }
    const eL = {
      openText: "\u2304",
      closedText: "\u203a",
      markerDOM: null,
      domEventHandlers: {},
      foldingChanged: () => !1
    };
    class bL extends ZF.j {
      constructor(FF, LF) {
        super(), this.config = FF, this.open = LF
      }
      eq(FF) {
        return this.config == FF.config && this.open == FF.open
      }
      toDOM(FF) {
        if (this.config.markerDOM) return this.config.markerDOM(this.open);
        let LF = document.createElement("span");
        return LF.textContent = this.open ? this.config.openText : this.config.closedText, LF.title = FF.state.phrase(this.open ? "Fold line" : "Unfold line"), LF
      }
    }

    function vL() {
      let FF = {
          ...eL,
          ...arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
        },
        LF = new bL(FF, !0),
        yF = new bL(FF, !1),
        EF = ZF.m.fromClass(class {
          constructor(FF) {
            this.from = FF.viewport.from, this.markers = this.buildMarkers(FF)
          }
          update(LF) {
            (LF.docChanged || LF.viewportChanged || LF.startState.facet(fF) != LF.state.facet(fF) || LF.startState.field(EL, !1) != LF.state.field(EL, !1) || GF(LF.startState) != GF(LF.state) || FF.foldingChanged(LF)) && (this.markers = this.buildMarkers(LF.view))
          }
          buildMarkers(FF) {
            let EF = new UF.s;
            for (let VF of FF.viewportLineBlocks) {
              let UF = UL(FF.state, VF.from, VF.to) ? yF : iF(FF.state, VF.from, VF.to) ? LF : null;
              UF && EF.add(VF.from, VF.from, UF)
            }
            return EF.finish()
          }
        }),
        {
          domEventHandlers: VF
        } = FF;
      return [EF, (0, ZF.G)({
        class: "cm-foldGutter",
        markers(FF) {
          var LF;
          return (null === (LF = FF.plugin(EF)) || void 0 === LF ? void 0 : LF.markers) || UF.u.empty
        },
        initialSpacer: () => new bL(FF, !1),
        domEventHandlers: {
          ...VF,
          click: (FF, LF, yF) => {
            if (VF.click && VF.click(FF, LF, yF)) return !0;
            let EF = UL(FF.state, LF.from, LF.to);
            if (EF) return FF.dispatch({
              effects: LL.of(EF)
            }), !0;
            let UF = iF(FF.state, LF.from, LF.to);
            return !!UF && (FF.dispatch({
              effects: FL.of(UF)
            }), !0)
          }
        }
      }), AL()]
    }
    const QL = ZF.f.baseTheme({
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
    class ML {
      constructor(FF, LF) {
        let yF;

        function EF(FF) {
          let LF = uF.c.newName();
          return (yF || (yF = Object.create(null)))["." + LF] = FF, LF
        }
        this.specs = FF;
        const VF = "string" == typeof LF.all ? LF.all : LF.all ? EF(LF.all) : void 0,
          UF = LF.scope;
        this.scope = UF instanceof AF ? FF => FF.prop(HF) == UF.data : UF ? FF => FF == UF : void 0, this.style = (0, pF.k)(FF.map((FF => ({
          tag: FF.tag,
          class: FF.class || EF(Object.assign({}, FF, {
            tag: null
          }))
        }))), {
          all: VF
        }).style, this.module = yF ? new uF.c(yF) : null, this.themeType = LF.themeType
      }
      static define(FF, LF) {
        return new ML(FF, LF || {})
      }
    }
    const wL = UF.l.define(),
      aL = UF.l.define({
        combine: FF => FF.length ? [FF[0]] : null
      });

    function RL(FF) {
      let LF = FF.facet(wL);
      return LF.length ? LF : FF.facet(aL)
    }

    function qL(FF, LF) {
      let yF, EF = [fL];
      return FF instanceof ML && (FF.module && EF.push(ZF.f.styleModule.of(FF.module)), yF = FF.themeType), (null === LF || void 0 === LF ? void 0 : LF.fallback) ? EF.push(aL.of(FF)) : yF ? EF.push(wL.computeN([ZF.f.darkTheme], (LF => LF.facet(ZF.f.darkTheme) == ("dark" == yF) ? [FF] : []))) : EF.push(wL.of(FF)), EF
    }
    class gL {
      constructor(FF) {
        this.markCache = Object.create(null), this.tree = GF(FF.state), this.ny = this.buildDeco(FF, RL(FF.state)), this.decoratedTo = FF.viewport.to
      }
      update(FF) {
        let LF = GF(FF.state),
          yF = RL(FF.state),
          EF = yF != RL(FF.startState),
          {
            viewport: VF
          } = FF.view,
          UF = FF.changes.mapPos(this.decoratedTo, 1);
        LF.length < VF.to && !EF && LF.type == this.tree.type && UF >= VF.to ? (this.ny = this.ny.map(FF.changes), this.decoratedTo = UF) : (LF != this.tree || FF.viewportChanged || EF) && (this.tree = LF, this.ny = this.buildDeco(FF.view, yF), this.decoratedTo = VF.to)
      }
      buildDeco(FF, LF) {
        if (!LF || !this.tree.length) return ZF.b.none;
        let yF = new UF.s;
        for (let {
            from: EF,
            to: VF
          }
          of FF.kyF)(0, pF.e)(this.tree, LF, ((FF, LF, EF) => {
          yF.add(FF, LF, this.markCache[EF] || (this.markCache[EF] = ZF.b.mark({
            class: EF
          })))
        }), EF, VF);
        return yF.finish()
      }
    }
    const fL = UF.q.high(ZF.m.fromClass(gL, {
        ny: FF => FF.ny
      })),
      tL = ML.define([{
        tag: pF.n.meta,
        color: "#404740"
      }, {
        tag: pF.n.link,
        textDecoration: "underline"
      }, {
        tag: pF.n.heading,
        textDecoration: "underline",
        fontWeight: "bold"
      }, {
        tag: pF.n.emphasis,
        fontStyle: "italic"
      }, {
        tag: pF.n.strong,
        fontWeight: "bold"
      }, {
        tag: pF.n.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: pF.n.keyword,
        color: "#708"
      }, {
        tag: [pF.n.atom, pF.n.bool, pF.n.url, pF.n.contentSeparator, pF.n.labelName],
        color: "#219"
      }, {
        tag: [pF.n.literal, pF.n.inserted],
        color: "#164"
      }, {
        tag: [pF.n.string, pF.n.deleted],
        color: "#a11"
      }, {
        tag: [pF.n.regexp, pF.n.escape, pF.n.special(pF.n.string)],
        color: "#e40"
      }, {
        tag: pF.n.definition(pF.n.variableName),
        color: "#00f"
      }, {
        tag: pF.n.local(pF.n.variableName),
        color: "#30a"
      }, {
        tag: [pF.n.typeName, pF.n.namespace],
        color: "#085"
      }, {
        tag: pF.n.className,
        color: "#167"
      }, {
        tag: [pF.n.special(pF.n.variableName), pF.n.macroName],
        color: "#256"
      }, {
        tag: pF.n.definition(pF.n.propertyName),
        color: "#00c"
      }, {
        tag: pF.n.comment,
        color: "#940"
      }, {
        tag: pF.n.invalid,
        color: "#f00"
      }]),
      XL = ZF.f.baseTheme({
        "&.cm-focused .cm-matchingBracket": {
          backgroundColor: "#328c8252"
        },
        "&.cm-focused .cm-nonmatchingBracket": {
          backgroundColor: "#bb555544"
        }
      }),
      kL = 1e4,
      PL = "()[]{}",
      nL = UF.l.define({
        combine: FF => (0, UF.R)(FF, {
          afterCursor: !0,
          brackets: PL,
          maxScanDistance: kL,
          renderMatch: WL
        })
      }),
      IL = ZF.b.mark({
        class: "cm-matchingBracket"
      }),
      DL = ZF.b.mark({
        class: "cm-nonmatchingBracket"
      });

    function WL(FF) {
      let LF = [],
        yF = FF.matched ? IL : DL;
      return LF.push(yF.range(FF.start.from, FF.start.to)), FF.end && LF.push(yF.range(FF.end.from, FF.end.to)), LF
    }

    function KL(FF) {
      let LF = [],
        yF = FF.facet(nL);
      for (let EF of FF.selection.AA) {
        if (!EF.empty) continue;
        let VF = oL(FF, EF.head, -1, yF) || EF.head > 0 && oL(FF, EF.head - 1, 1, yF) || yF.afterCursor && (oL(FF, EF.head, 1, yF) || EF.head < FF.doc.length && oL(FF, EF.head + 1, -1, yF));
        VF && (LF = LF.concat(yF.renderMatch(VF, FF)))
      }
      return ZF.b.set(LF, !0)
    }
    const cL = [ZF.m.fromClass(class {
      constructor(FF) {
        this.paused = !1, this.ny = KL(FF.state)
      }
      update(FF) {
        (FF.docChanged || FF.selectionSet || this.paused) && (FF.view.composing ? (this.ny = this.ny.map(FF.changes), this.paused = !0) : (this.ny = KL(FF.state), this.paused = !1))
      }
    }, {
      ny: FF => FF.ny
    }), XL];

    function mL() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [nL.of(FF), cL]
    }
    const hL = new VF.j;

    function zL(FF, LF, yF) {
      let EF = FF.prop(LF < 0 ? VF.j.openedBy : VF.j.closedBy);
      if (EF) return EF;
      if (1 == FF.name.length) {
        let EF = yF.indexOf(FF.name);
        if (EF > -1 && EF % 2 == (LF < 0 ? 1 : 0)) return [yF[EF + LF]]
      }
      return null
    }

    function BL(FF) {
      let LF = FF.type.prop(hL);
      return LF ? LF(FF.node) : FF
    }

    function oL(FF, LF, yF) {
      let EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        VF = EF.maxScanDistance || kL,
        UF = EF.brackets || PL,
        ZF = GF(FF),
        pF = ZF.resolveInner(LF, yF);
      for (let uF = pF; uF; uF = uF.parent) {
        let EF = zL(uF.type, yF, UF);
        if (EF && uF.from < uF.to) {
          let VF = BL(uF);
          if (VF && (yF > 0 ? LF >= VF.from && LF < VF.to : LF > VF.from && LF <= VF.to)) return sL(FF, LF, yF, uF, VF, EF, UF)
        }
      }
      return function(FF, LF, yF, EF, VF, UF, ZF) {
        if (yF < 0 ? !LF : LF == FF.doc.length) return null;
        let pF = yF < 0 ? FF.sliceDoc(LF - 1, LF) : FF.sliceDoc(LF, LF + 1),
          uF = ZF.indexOf(pF);
        if (uF < 0 || uF % 2 == 0 != yF > 0) return null;
        let HF = {
            from: yF < 0 ? LF - 1 : LF,
            to: yF > 0 ? LF + 1 : LF
          },
          NF = FF.doc.iterRange(LF, yF > 0 ? FF.doc.length : 0),
          rF = 0;
        for (let AF = 0; !NF.next().done && AF <= UF;) {
          let FF = NF.value;
          yF < 0 && (AF += FF.length);
          let UF = LF + AF * yF;
          for (let LF = yF > 0 ? 0 : FF.length - 1, pF = yF > 0 ? FF.length : -1; LF != pF; LF += yF) {
            let pF = ZF.indexOf(FF[LF]);
            if (!(pF < 0 || EF.resolveInner(UF + LF, 1).type != VF))
              if (pF % 2 == 0 == yF > 0) rF++;
              else {
                if (1 == rF) return {
                  start: HF,
                  end: {
                    from: UF + LF,
                    to: UF + LF + 1
                  },
                  matched: pF >> 1 == uF >> 1
                };
                rF--
              }
          }
          yF > 0 && (AF += FF.length)
        }
        return NF.done ? {
          start: HF,
          matched: !1
        } : null
      }(FF, LF, yF, ZF, pF.type, VF, UF)
    }

    function sL(FF, LF, yF, EF, VF, UF, ZF) {
      let pF = EF.parent,
        uF = {
          from: VF.from,
          to: VF.to
        },
        HF = 0,
        NF = null === pF || void 0 === pF ? void 0 : pF.cursor();
      if (NF && (yF < 0 ? NF.childBefore(EF.from) : NF.childAfter(EF.to)))
        do {
          if (yF < 0 ? NF.to <= EF.from : NF.from >= EF.to) {
            if (0 == HF && UF.indexOf(NF.type.name) > -1 && NF.from < NF.to) {
              let FF = BL(NF);
              return {
                start: uF,
                end: FF ? {
                  from: FF.from,
                  to: FF.to
                } : void 0,
                matched: !0
              }
            }
            if (zL(NF.type, yF, ZF)) HF++;
            else if (zL(NF.type, -yF, ZF)) {
              if (0 == HF) {
                let FF = BL(NF);
                return {
                  start: uF,
                  end: FF && FF.from < FF.to ? {
                    from: FF.from,
                    to: FF.to
                  } : void 0,
                  matched: !1
                }
              }
              HF--
            }
          }
        } while (yF < 0 ? NF.prevSibling() : NF.nextSibling());
      return {
        start: uF,
        matched: !1
      }
    }
    const SL = Object.create(null),
      lL = [VF.o.none],
      OL = [],
      jL = Object.create(null),
      YL = Object.create(null);
    for (let [iL, dL] of [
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
      ]) YL[iL] = TL(SL, dL);

    function xL(FF, LF) {
      OL.indexOf(FF) > -1 || (OL.push(FF), console.warn(LF))
    }

    function TL(FF, LF) {
      let yF = [];
      for (let VF of LF.split(" ")) {
        let LF = [];
        for (let yF of VF.split(".")) {
          let EF = FF[yF] || pF.n[yF];
          EF ? "function" == typeof EF ? LF.length ? LF = LF.map(EF) : xL(yF, `Modifier ${yF} used at start of tag`) : LF.length ? xL(yF, `Tag ${yF} used as modifier`) : LF = Array.isArray(EF) ? EF : [EF] : xL(yF, `Unknown highlighting tag ${yF}`)
        }
        for (let FF of LF) yF.push(FF)
      }
      if (!yF.length) return 0;
      let EF = LF.replace(/ /g, "_"),
        UF = EF + " " + yF.map((FF => FF.id)),
        ZF = jL[UF];
      if (ZF) return ZF.id;
      let uF = jL[UF] = VF.o.define({
        id: lL.length,
        name: EF,
        props: [(0, pF.h)({
          [EF]: yF
        })]
      });
      return lL.push(uF), uF.id
    }
    ZF.d.RTL, ZF.d.LTR
  },
  54658: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => QF,
      d: () => RF
    });
    var EF = yF(54602),
      VF = yF(54596),
      UF = yF(54610);
    class ZF {
      constructor(FF, LF, yF) {
        this.from = FF, this.to = LF, this.diagnostic = yF
      }
    }
    class pF {
      constructor(FF, LF, yF) {
        this.diagnostics = FF, this.panel = LF, this.selected = yF
      }
      static init(FF, LF, yF) {
        let UF = yF.facet(wF).markerFilter;
        UF && (FF = UF(FF, yF));
        let ZF = FF.slice().sort(((FF, LF) => FF.from - LF.from || FF.to - LF.to)),
          HF = new VF.s,
          NF = [],
          rF = 0,
          AF = yF.doc.iter(),
          CF = 0,
          JF = yF.doc.length;
        for (let VF = 0;;) {
          let FF, LF, yF = VF == ZF.length ? null : ZF[VF];
          if (!yF && !NF.length) break;
          if (NF.length) FF = rF, LF = NF.reduce(((FF, LF) => Math.min(FF, LF.to)), yF && yF.from > FF ? yF.from : 1e8);
          else {
            if (FF = yF.from, FF > JF) break;
            LF = yF.to, NF.push(yF), VF++
          }
          for (; VF < ZF.length;) {
            let yF = ZF[VF];
            if (yF.from != FF || !(yF.to > yF.from || yF.to == FF)) {
              LF = Math.min(yF.from, LF);
              break
            }
            NF.push(yF), VF++, LF = Math.min(yF.to, LF)
          }
          LF = Math.min(LF, JF);
          let UF = !1;
          if (NF.some((yF => yF.from == FF && (yF.to == LF || LF == JF))) && (UF = FF == LF, !UF && LF - FF < 10)) {
            let yF = FF - (CF + AF.value.length);
            yF > 0 && (AF.next(yF), CF = FF);
            for (let EF = FF;;) {
              if (EF >= LF) {
                UF = !0;
                break
              }
              if (!AF.lineBreak && CF + AF.value.length > EF) break;
              EF = CF + AF.value.length, CF += AF.value.length, AF.next()
            }
          }
          let pF = DF(NF);
          if (UF) HF.add(FF, FF, EF.b.widget({
            widget: new fF(pF),
            diagnostics: NF.slice()
          }));
          else {
            let yF = NF.reduce(((FF, LF) => LF.markClass ? FF + " " + LF.markClass : FF), "");
            HF.add(FF, LF, EF.b.mark({
              class: "cm-lintRange cm-lintRange-" + pF + yF,
              diagnostics: NF.slice(),
              inclusiveEnd: NF.some((FF => FF.to > LF))
            }))
          }
          if (rF = LF, rF == JF) break;
          for (let EF = 0; EF < NF.length; EF++) NF[EF].to <= rF && NF.splice(EF--, 1)
        }
        let GF = HF.finish();
        return new pF(GF, LF, uF(GF))
      }
    }

    function uF(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        EF = null;
      return FF.between(yF, 1e9, ((FF, yF, VF) => {
        let {
          spec: UF
        } = VF;
        if (!(LF && UF.diagnostics.indexOf(LF) < 0))
          if (EF) {
            if (UF.diagnostics.indexOf(EF.diagnostic) < 0) return !1;
            EF = new ZF(EF.from, yF, EF.diagnostic)
          } else EF = new ZF(FF, yF, LF || UF.diagnostics[0])
      })), EF
    }

    function HF(FF, LF) {
      let yF = LF.pos,
        EF = LF.end || yF,
        VF = FF.state.facet(wF).hideOn(FF, yF, EF);
      if (null != VF) return VF;
      let UF = FF.startState.doc.lineAt(LF.pos);
      return !(!FF.effects.some((FF => FF.is(rF))) && !FF.changes.touchesRange(UF.from, Math.max(UF.to, EF)))
    }

    function NF(FF, LF) {
      return FF.field(JF, !1) ? LF : LF.concat(VF.A.appendConfig.of(WF))
    }
    const rF = VF.A.define(),
      AF = VF.A.define(),
      CF = VF.A.define(),
      JF = VF.D.define({
        create: () => new pF(EF.b.none, null, null),
        update(FF, LF) {
          if (LF.docChanged && FF.diagnostics.size) {
            let yF = FF.diagnostics.map(LF.changes),
              EF = null,
              VF = FF.panel;
            if (FF.selected) {
              let VF = LF.changes.mapPos(FF.selected.from, 1);
              EF = uF(yF, FF.selected.diagnostic, VF) || uF(yF, null, VF)
            }!yF.size && VF && LF.state.facet(wF).autoPanel && (VF = null), FF = new pF(yF, VF, EF)
          }
          for (let yF of LF.effects)
            if (yF.is(rF)) {
              let EF = LF.state.facet(wF).autoPanel ? yF.value.length ? XF.open : null : FF.panel;
              FF = pF.init(yF.value, EF, LF.state)
            } else yF.is(AF) ? FF = new pF(FF.diagnostics, yF.value ? XF.open : null, FF.selected) : yF.is(CF) && (FF = new pF(FF.diagnostics, FF.panel, yF.value));
          return FF
        },
        provide: FF => [EF.hb.from(FF, (FF => FF.panel)), EF.f.ny.from(FF, (FF => FF.diagnostics))]
      });
    const GF = EF.b.mark({
      class: "cm-lintRange cm-lintRange-active"
    });

    function eF(FF, LF, yF) {
      let EF, {
          diagnostics: VF
        } = FF.state.field(JF),
        UF = -1,
        ZF = -1;
      VF.between(LF - (yF < 0 ? 1 : 0), LF + (yF > 0 ? 1 : 0), ((FF, VF, pF) => {
        let {
          spec: uF
        } = pF;
        if (LF >= FF && LF <= VF && (FF == VF || (LF > FF || yF > 0) && (LF < VF || yF < 0))) return EF = uF.diagnostics, UF = FF, ZF = VF, !1
      }));
      let pF = FF.state.facet(wF).tooltipFilter;
      return EF && pF && (EF = pF(EF, FF.state)), EF ? {
        pos: UF,
        end: ZF,
        above: FF.state.doc.lineAt(UF).to < ZF,
        create: () => ({
          dom: bF(FF, EF)
        })
      } : null
    }

    function bF(FF, LF) {
      return (0, UF.b)("ul", {
        class: "cm-tooltip-lint"
      }, LF.map((LF => gF(FF, LF, !1))))
    }
    const vF = FF => {
        let LF = FF.state.field(JF, !1);
        return !(!LF || !LF.panel) && (FF.dispatch({
          effects: AF.of(!1)
        }), !0)
      },
      QF = [{
        key: "Mod-Shift-m",
        run: FF => {
          let LF = FF.state.field(JF, !1);
          LF && LF.panel || FF.dispatch({
            effects: NF(FF.state, [AF.of(!0)])
          });
          let yF = (0, EF.z)(FF, XF.open);
          return yF && yF.dom.querySelector(".cm-panel-lint ul").focus(), !0
        },
        preventDefault: !0
      }, {
        key: "F8",
        run: FF => {
          let LF = FF.state.field(JF, !1);
          if (!LF) return !1;
          let yF = FF.state.selection.main,
            EF = uF(LF.diagnostics, null, yF.to + 1);
          return !(!EF && (EF = uF(LF.diagnostics, null, 0), !EF || EF.from == yF.from && EF.to == yF.to)) && (FF.dispatch({
            selection: {
              anchor: EF.from,
              head: EF.to
            },
            scrollIntoView: !0
          }), !0)
        }
      }],
      MF = EF.m.fromClass(class {
        constructor(FF) {
          this.view = FF, this.timeout = -1, this.set = !0;
          let {
            delay: LF
          } = FF.state.facet(wF);
          this.lintTime = Date.now() + LF, this.run = this.run.bind(this), this.timeout = setTimeout(this.run, LF)
        }
        run() {
          clearTimeout(this.timeout);
          let FF = Date.now();
          if (FF < this.lintTime - 10) this.timeout = setTimeout(this.run, this.lintTime - FF);
          else {
            this.set = !1;
            let {
              state: FF
            } = this.view, {
              sources: LF
            } = FF.facet(wF);
            LF.length && function(FF, LF, yF) {
              let EF = [],
                VF = -1;
              for (let UF of FF) UF.then((yF => {
                EF.push(yF), clearTimeout(VF), EF.length == FF.length ? LF(EF) : VF = setTimeout((() => LF(EF)), 200)
              }), yF)
            }(LF.map((FF => Promise.resolve(FF(this.view)))), (LF => {
              this.view.state.doc == FF.doc && this.view.dispatch(function(FF, LF) {
                return {
                  effects: NF(FF, [rF.of(LF)])
                }
              }(this.view.state, LF.reduce(((FF, LF) => FF.concat(LF)))))
            }), (FF => {
              (0, EF.V)(this.view.state, FF)
            }))
          }
        }
        update(FF) {
          let LF = FF.state.facet(wF);
          (FF.docChanged || LF != FF.startState.facet(wF) || LF.needsRefresh && LF.needsRefresh(FF)) && (this.lintTime = Date.now() + LF.delay, this.set || (this.set = !0, this.timeout = setTimeout(this.run, LF.delay)))
        }
        force() {
          this.set && (this.lintTime = Date.now(), this.run())
        }
        destroy() {
          clearTimeout(this.timeout)
        }
      });
    const wF = VF.l.define({
      combine: FF => ({
        sources: FF.map((FF => FF.source)).filter((FF => null != FF)),
        ...(0, VF.R)(FF.map((FF => FF.config)), {
          delay: 750,
          markerFilter: null,
          tooltipFilter: null,
          needsRefresh: null,
          hideOn: () => null
        }, {
          delay: Math.max,
          markerFilter: aF,
          tooltipFilter: aF,
          needsRefresh: (FF, LF) => FF ? LF ? yF => FF(yF) || LF(yF) : FF : LF,
          hideOn: (FF, LF) => FF ? LF ? (yF, EF, VF) => FF(yF, EF, VF) || LF(yF, EF, VF) : FF : LF,
          autoPanel: (FF, LF) => FF || LF
        })
      })
    });

    function aF(FF, LF) {
      return FF ? LF ? (yF, EF) => LF(FF(yF, EF), EF) : FF : LF
    }

    function RF(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return [wF.of({
        source: FF,
        config: LF
      }), MF, WF]
    }

    function qF(FF) {
      let LF = [];
      if (FF) FF: for (let {
          name: yF
        }
        of FF) {
        for (let FF = 0; FF < yF.length; FF++) {
          let EF = yF[FF];
          if (/[a-zA-Z]/.test(EF) && !LF.some((FF => FF.toLowerCase() == EF.toLowerCase()))) {
            LF.push(EF);
            continue FF
          }
        }
        LF.push("")
      }
      return LF
    }

    function gF(FF, LF, yF) {
      var EF;
      let VF = yF ? qF(LF.actions) : [];
      return (0, UF.b)("li", {
        class: "cm-diagnostic cm-diagnostic-" + LF.severity
      }, (0, UF.b)("span", {
        class: "cm-diagnosticText"
      }, LF.renderMessage ? LF.renderMessage(FF) : LF.message), null === (EF = LF.actions) || void 0 === EF ? void 0 : EF.map(((yF, EF) => {
        let ZF = !1,
          pF = EF => {
            if (EF.preventDefault(), ZF) return;
            ZF = !0;
            let VF = uF(FF.state.field(JF).diagnostics, LF);
            VF && yF.apply(FF, VF.from, VF.to)
          },
          {
            name: HF
          } = yF,
          NF = VF[EF] ? HF.indexOf(VF[EF]) : -1,
          rF = NF < 0 ? HF : [HF.slice(0, NF), (0, UF.b)("u", HF.slice(NF, NF + 1)), HF.slice(NF + 1)],
          AF = yF.markClass ? " " + yF.markClass : "";
        return (0, UF.b)("button", {
          type: "button",
          class: "cm-diagnosticAction" + AF,
          onclick: pF,
          onmousedown: pF,
          "aria-label": ` Action: ${HF}${NF<0?"":` (access key "${VF[EF]})"`}.`
        }, rF)
      })), LF.source && (0, UF.b)("div", {
        class: "cm-diagnosticSource"
      }, LF.source))
    }
    class fF extends EF.q {
      constructor(FF) {
        super(), this.sev = FF
      }
      eq(FF) {
        return FF.sev == this.sev
      }
      toDOM() {
        return (0, UF.b)("span", {
          class: "cm-lintPoint cm-lintPoint-" + this.sev
        })
      }
    }
    class tF {
      constructor(FF, LF) {
        this.diagnostic = LF, this.id = "item_" + Math.floor(4294967295 * Math.random()).toString(16), this.dom = gF(FF, LF, !0), this.dom.id = this.id, this.dom.setAttribute("role", "option")
      }
    }
    class XF {
      constructor(FF) {
        this.view = FF, this.items = [];
        this.list = (0, UF.b)("ul", {
          tabIndex: 0,
          role: "listbox",
          "aria-label": this.view.state.phrase("Diagnostics"),
          onkeydown: LF => {
            if (!(LF.ctrlKey || LF.altKey || LF.metaKey)) {
              if (27 == LF.keyCode) vF(this.view), this.view.focus();
              else if (38 == LF.keyCode || 33 == LF.keyCode) this.moveSelection((this.selectedIndex - 1 + this.items.length) % this.items.length);
              else if (40 == LF.keyCode || 34 == LF.keyCode) this.moveSelection((this.selectedIndex + 1) % this.items.length);
              else if (36 == LF.keyCode) this.moveSelection(0);
              else if (35 == LF.keyCode) this.moveSelection(this.items.length - 1);
              else if (13 == LF.keyCode) this.view.focus();
              else {
                if (!(LF.keyCode >= 65 && LF.keyCode <= 90 && this.selectedIndex >= 0)) return;
                {
                  let {
                    diagnostic: yF
                  } = this.items[this.selectedIndex], EF = qF(yF.actions);
                  for (let VF = 0; VF < EF.length; VF++)
                    if (EF[VF].toUpperCase().charCodeAt(0) == LF.keyCode) {
                      let LF = uF(this.view.state.field(JF).diagnostics, yF);
                      LF && yF.actions[VF].apply(FF, LF.from, LF.to)
                    }
                }
              }
              LF.preventDefault()
            }
          },
          onclick: FF => {
            for (let LF = 0; LF < this.items.length; LF++) this.items[LF].dom.contains(FF.target) && this.moveSelection(LF)
          }
        }), this.dom = (0, UF.b)("div", {
          class: "cm-panel-lint"
        }, this.list, (0, UF.b)("button", {
          type: "button",
          name: "close",
          "aria-label": this.view.state.phrase("close"),
          onclick: () => vF(this.view)
        }, "\xd7")), this.update()
      }
      get selectedIndex() {
        let FF = this.view.state.field(JF).selected;
        if (!FF) return -1;
        for (let LF = 0; LF < this.items.length; LF++)
          if (this.items[LF].diagnostic == FF.diagnostic) return LF;
        return -1
      }
      update() {
        let {
          diagnostics: FF,
          selected: LF
        } = this.view.state.field(JF), yF = 0, EF = !1, VF = null, UF = new Set;
        for (FF.between(0, this.view.state.doc.length, ((FF, ZF, pF) => {
            let {
              spec: uF
            } = pF;
            for (let HF of uF.diagnostics) {
              if (UF.has(HF)) continue;
              UF.add(HF);
              let FF, ZF = -1;
              for (let LF = yF; LF < this.items.length; LF++)
                if (this.items[LF].diagnostic == HF) {
                  ZF = LF;
                  break
                } ZF < 0 ? (FF = new tF(this.view, HF), this.items.splice(yF, 0, FF), EF = !0) : (FF = this.items[ZF], ZF > yF && (this.items.splice(yF, ZF - yF), EF = !0)), LF && FF.diagnostic == LF.diagnostic ? FF.dom.hasAttribute("aria-selected") || (FF.dom.setAttribute("aria-selected", "true"), VF = FF) : FF.dom.hasAttribute("aria-selected") && FF.dom.removeAttribute("aria-selected"), yF++
            }
          })); yF < this.items.length && !(1 == this.items.length && this.items[0].diagnostic.from < 0);) EF = !0, this.items.pop();
        0 == this.items.length && (this.items.push(new tF(this.view, {
          from: -1,
          to: -1,
          severity: "info",
          message: this.view.state.phrase("No diagnostics")
        })), EF = !0), VF ? (this.list.setAttribute("aria-activedescendant", VF.id), this.view.requestMeasure({
          key: this,
          read: () => ({
            sel: VF.dom.getBoundingClientRect(),
            panel: this.list.getBoundingClientRect()
          }),
          write: FF => {
            let {
              sel: LF,
              panel: yF
            } = FF, EF = yF.height / this.list.offsetHeight;
            LF.top < yF.top ? this.list.scrollTop -= (yF.top - LF.top) / EF : LF.bottom > yF.bottom && (this.list.scrollTop += (LF.bottom - yF.bottom) / EF)
          }
        })) : this.selectedIndex < 0 && this.list.removeAttribute("aria-activedescendant"), EF && this.sync()
      }
      sync() {
        let FF = this.list.firstChild;

        function LF() {
          let LF = FF;
          FF = LF.nextSibling, LF.remove()
        }
        for (let yF of this.items)
          if (yF.dom.parentNode == this.list) {
            for (; FF != yF.dom;) LF();
            FF = yF.dom.nextSibling
          } else this.list.insertBefore(yF.dom, FF);
        for (; FF;) LF()
      }
      moveSelection(FF) {
        if (this.selectedIndex < 0) return;
        let LF = uF(this.view.state.field(JF).diagnostics, this.items[FF].diagnostic);
        LF && this.view.dispatch({
          selection: {
            anchor: LF.from,
            head: LF.to
          },
          scrollIntoView: !0,
          effects: CF.of(LF)
        })
      }
      static open(FF) {
        return new XF(FF)
      }
    }

    function kF(FF) {
      return `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${arguments.length>1&&void 0!==arguments[1]?arguments[1]:'viewBox="0 0 40 40"'}>${encodeURIComponent(FF)}</svg>')`
    }

    function PF(FF) {
      return kF(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${FF}" fill="none" stroke-width=".7"/>`, 'width="6" height="3"')
    }
    const nF = EF.f.baseTheme({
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
        backgroundImage: PF("#d11")
      },
      ".cm-lintRange-warning": {
        backgroundImage: PF("orange")
      },
      ".cm-lintRange-info": {
        backgroundImage: PF("#999")
      },
      ".cm-lintRange-hint": {
        backgroundImage: PF("#66d")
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

    function IF(FF) {
      return "error" == FF ? 4 : "warning" == FF ? 3 : "info" == FF ? 2 : 1
    }

    function DF(FF) {
      let LF = "hint",
        yF = 1;
      for (let EF of FF) {
        let FF = IF(EF.severity);
        FF > yF && (yF = FF, LF = EF.severity)
      }
      return LF
    }
    EF.j;
    const WF = [JF, EF.f.ny.compute([JF], (FF => {
      let {
        selected: LF,
        panel: yF
      } = FF.field(JF);
      return LF && yF && LF.from != LF.to ? EF.b.set([GF.range(LF.from, LF.to)]) : EF.b.none
    })), (0, EF.R)(eF, {
      hideOn: HF
    }), nF]
  },
  54653: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => iF,
      g: () => bF,
      h: () => dF
    });
    var EF = yF(54602),
      VF = yF(54596),
      UF = yF(54610);
    const ZF = "function" == typeof String.prototype.normalize ? FF => FF.normalize("NFKD") : FF => FF;
    class pF {
      constructor(FF, LF) {
        let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : FF.length,
          VF = arguments.length > 4 ? arguments[4] : void 0,
          UF = arguments.length > 5 ? arguments[5] : void 0;
        this.test = UF, this.value = {
          from: 0,
          to: 0
        }, this.done = !1, this.matches = [], this.buffer = "", this.bufferPos = 0, this.iter = FF.iterRange(yF, EF), this.bufferStart = yF, this.normalize = VF ? FF => VF(ZF(FF)) : ZF, this.query = this.normalize(LF)
      }
      peek() {
        if (this.bufferPos == this.buffer.length) {
          if (this.bufferStart += this.buffer.length, this.iter.next(), this.iter.done) return -1;
          this.bufferPos = 0, this.buffer = this.iter.value
        }
        return (0, VF.N)(this.buffer, this.bufferPos)
      }
      next() {
        for (; this.matches.length;) this.matches.pop();
        return this.nextOverlapping()
      }
      nextOverlapping() {
        for (;;) {
          let FF = this.peek();
          if (FF < 0) return this.done = !0, this;
          let LF = (0, VF.ab)(FF),
            yF = this.bufferStart + this.bufferPos;
          this.bufferPos += (0, VF.Q)(FF);
          let EF = this.normalize(LF);
          if (EF.length)
            for (let VF = 0, UF = yF;; VF++) {
              let FF = EF.charCodeAt(VF),
                ZF = this.match(FF, UF, this.bufferPos + this.bufferStart);
              if (VF == EF.length - 1) {
                if (ZF) return this.value = ZF, this;
                break
              }
              UF == yF && VF < LF.length && LF.charCodeAt(VF) == FF && UF++
            }
        }
      }
      match(FF, LF, yF) {
        let EF = null;
        for (let VF = 0; VF < this.matches.length; VF += 2) {
          let LF = this.matches[VF],
            UF = !1;
          this.query.charCodeAt(LF) == FF && (LF == this.query.length - 1 ? EF = {
            from: this.matches[VF + 1],
            to: yF
          } : (this.matches[VF]++, UF = !0)), UF || (this.matches.splice(VF, 2), VF -= 2)
        }
        return this.query.charCodeAt(0) == FF && (1 == this.query.length ? EF = {
          from: LF,
          to: yF
        } : this.matches.push(1, LF)), EF && this.test && !this.test(EF.from, EF.to, this.buffer, this.bufferStart) && (EF = null), EF
      }
    }
    "undefined" != typeof Symbol && (pF.prototype[Symbol.iterator] = function() {
      return this
    });
    const uF = {
        from: -1,
        to: -1,
        match: /.*/.exec("")
      },
      HF = "gm" + (null == /x/.unicode ? "" : "u");
    class NF {
      constructor(FF, LF, yF) {
        let EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          VF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : FF.length;
        if (this.text = FF, this.to = VF, this.curLine = "", this.done = !1, this.value = uF, /\\[sWDnr]|\n|\r|\[\^/.test(LF)) return new CF(FF, LF, yF, EF, VF);
        this.re = new RegExp(LF, HF + ((null === yF || void 0 === yF ? void 0 : yF.ignoreCase) ? "i" : "")), this.test = null === yF || void 0 === yF ? void 0 : yF.test, this.iter = FF.iter();
        let UF = FF.lineAt(EF);
        this.curLineStart = UF.from, this.matchPos = JF(FF, EF), this.getLine(this.curLineStart)
      }
      getLine(FF) {
        this.iter.next(FF), this.iter.lineBreak ? this.curLine = "" : (this.curLine = this.iter.value, this.curLineStart + this.curLine.length > this.to && (this.curLine = this.curLine.slice(0, this.to - this.curLineStart)), this.iter.next())
      }
      nextLine() {
        this.curLineStart = this.curLineStart + this.curLine.length + 1, this.curLineStart > this.to ? this.curLine = "" : this.getLine(0)
      }
      next() {
        for (let FF = this.matchPos - this.curLineStart;;) {
          this.re.lastIndex = FF;
          let LF = this.matchPos <= this.to && this.re.exec(this.curLine);
          if (LF) {
            let yF = this.curLineStart + LF.index,
              EF = yF + LF[0].length;
            if (this.matchPos = JF(this.text, EF + (yF == EF ? 1 : 0)), yF == this.curLineStart + this.curLine.length && this.nextLine(), (yF < EF || yF > this.value.to) && (!this.test || this.test(yF, EF, LF))) return this.value = {
              from: yF,
              to: EF,
              match: LF
            }, this;
            FF = this.matchPos - this.curLineStart
          } else {
            if (!(this.curLineStart + this.curLine.length < this.to)) return this.done = !0, this;
            this.nextLine(), FF = 0
          }
        }
      }
    }
    const rF = new WeakMap;
    class AF {
      constructor(FF, LF) {
        this.from = FF, this.text = LF
      }
      get to() {
        return this.from + this.text.length
      }
      static get(FF, LF, yF) {
        let EF = rF.get(FF);
        if (!EF || EF.from >= yF || EF.to <= LF) {
          let EF = new AF(LF, FF.sliceString(LF, yF));
          return rF.set(FF, EF), EF
        }
        if (EF.from == LF && EF.to == yF) return EF;
        let {
          text: VF,
          from: UF
        } = EF;
        return UF > LF && (VF = FF.sliceString(LF, UF) + VF, UF = LF), EF.to < yF && (VF += FF.sliceString(EF.to, yF)), rF.set(FF, new AF(UF, VF)), new AF(LF, VF.slice(LF - UF, yF - UF))
      }
    }
    class CF {
      constructor(FF, LF, yF, EF, VF) {
        this.text = FF, this.to = VF, this.done = !1, this.value = uF, this.matchPos = JF(FF, EF), this.re = new RegExp(LF, HF + ((null === yF || void 0 === yF ? void 0 : yF.ignoreCase) ? "i" : "")), this.test = null === yF || void 0 === yF ? void 0 : yF.test, this.flat = AF.get(FF, EF, this.chunkEnd(EF + 5e3))
      }
      chunkEnd(FF) {
        return FF >= this.to ? this.to : this.text.lineAt(FF).to
      }
      next() {
        for (;;) {
          let FF = this.re.lastIndex = this.matchPos - this.flat.from,
            LF = this.re.exec(this.flat.text);
          if (LF && !LF[0] && LF.index == FF && (this.re.lastIndex = FF + 1, LF = this.re.exec(this.flat.text)), LF) {
            let FF = this.flat.from + LF.index,
              yF = FF + LF[0].length;
            if ((this.flat.to >= this.to || LF.index + LF[0].length <= this.flat.text.length - 10) && (!this.test || this.test(FF, yF, LF))) return this.value = {
              from: FF,
              to: yF,
              match: LF
            }, this.matchPos = JF(this.text, yF + (FF == yF ? 1 : 0)), this
          }
          if (this.flat.to == this.to) return this.done = !0, this;
          this.flat = AF.get(this.text, this.flat.from, this.chunkEnd(this.flat.from + 2 * this.flat.text.length))
        }
      }
    }

    function JF(FF, LF) {
      if (LF >= FF.length) return LF;
      let yF, EF = FF.lineAt(LF);
      for (; LF < EF.to && (yF = EF.text.charCodeAt(LF - EF.from)) >= 56320 && yF < 57344;) LF++;
      return LF
    }
    "undefined" != typeof Symbol && (NF.prototype[Symbol.iterator] = CF.prototype[Symbol.iterator] = function() {
      return this
    });
    const GF = {
        highlightWordAroundCursor: !1,
        minSelectionLength: 1,
        maxMatches: 100,
        wholeWords: !1
      },
      eF = VF.l.define({
        combine: FF => (0, VF.R)(FF, GF, {
          highlightWordAroundCursor: (FF, LF) => FF || LF,
          minSelectionLength: Math.min,
          maxMatches: Math.min
        })
      });

    function bF(FF) {
      let LF = [aF, wF];
      return FF && LF.push(eF.of(FF)), LF
    }
    const vF = EF.b.mark({
        class: "cm-selectionMatch"
      }),
      QF = EF.b.mark({
        class: "cm-selectionMatch cm-selectionMatch-main"
      });

    function MF(FF, LF, yF, EF) {
      return (0 == yF || FF(LF.sliceDoc(yF - 1, yF)) != VF.g.Word) && (EF == LF.doc.length || FF(LF.sliceDoc(EF, EF + 1)) != VF.g.Word)
    }
    const wF = EF.m.fromClass(class {
        constructor(FF) {
          this.ny = this.getDeco(FF)
        }
        update(FF) {
          (FF.selectionSet || FF.docChanged || FF.viewportChanged) && (this.ny = this.getDeco(FF.view))
        }
        getDeco(FF) {
          let LF = FF.state.facet(eF),
            {
              state: yF
            } = FF,
            UF = yF.selection;
          if (UF.AA.length > 1) return EF.b.none;
          let ZF, uF = UF.main,
            HF = null;
          if (uF.empty) {
            if (!LF.highlightWordAroundCursor) return EF.b.none;
            let FF = yF.wordAt(uF.head);
            if (!FF) return EF.b.none;
            HF = yF.charCategorizer(uF.head), ZF = yF.sliceDoc(FF.from, FF.to)
          } else {
            let FF = uF.to - uF.from;
            if (FF < LF.minSelectionLength || FF > 200) return EF.b.none;
            if (LF.wholeWords) {
              if (ZF = yF.sliceDoc(uF.from, uF.to), HF = yF.charCategorizer(uF.head), !MF(HF, yF, uF.from, uF.to) || ! function(FF, LF, yF, EF) {
                  return FF(LF.sliceDoc(yF, yF + 1)) == VF.g.Word && FF(LF.sliceDoc(EF - 1, EF)) == VF.g.Word
                }(HF, yF, uF.from, uF.to)) return EF.b.none
            } else if (ZF = yF.sliceDoc(uF.from, uF.to), !ZF) return EF.b.none
          }
          let NF = [];
          for (let VF of FF.kyF) {
            let FF = new pF(yF.doc, ZF, VF.from, VF.to);
            for (; !FF.next().done;) {
              let {
                from: VF,
                to: UF
              } = FF.value;
              if ((!HF || MF(HF, yF, VF, UF)) && (uF.empty && VF <= uF.from && UF >= uF.to ? NF.push(QF.range(VF, UF)) : (VF >= uF.to || UF <= uF.from) && NF.push(vF.range(VF, UF)), NF.length > LF.maxMatches)) return EF.b.none
            }
          }
          return EF.b.set(NF)
        }
      }, {
        ny: FF => FF.ny
      }),
      aF = EF.f.baseTheme({
        ".cm-selectionMatch": {
          backgroundColor: "#99ff7780"
        },
        ".cm-searchMatch .cm-selectionMatch": {
          backgroundColor: "transparent"
        }
      });
    const RF = VF.l.define({
      combine: FF => (0, VF.R)(FF, {
        top: !1,
        caseSensitive: !1,
        literal: !1,
        regexp: !1,
        wholeWord: !1,
        createPanel: FF => new FL(FF),
        scrollToMatch: FF => EF.f.scrollIntoView(FF)
      })
    });
    class qF {
      constructor(FF) {
        this.search = FF.search, this.caseSensitive = !!FF.caseSensitive, this.literal = !!FF.literal, this.regexp = !!FF.regexp, this.replace = FF.replace || "", this.valid = !!this.search && (!this.regexp || function(FF) {
          try {
            return new RegExp(FF, HF), !0
          } catch (LF) {
            return !1
          }
        }(this.search)), this.unquoted = this.unquote(this.search), this.wholeWord = !!FF.wholeWord, this.test = FF.test
      }
      unquote(FF) {
        return this.literal ? FF : FF.replace(/\\([nrt\\])/g, ((FF, LF) => "n" == LF ? "\n" : "r" == LF ? "\r" : "t" == LF ? "\t" : "\\"))
      }
      eq(FF) {
        return this.search == FF.search && this.replace == FF.replace && this.caseSensitive == FF.caseSensitive && this.regexp == FF.regexp && this.wholeWord == FF.wholeWord && this.test == FF.test
      }
      create() {
        return this.regexp ? new nF(this) : new tF(this)
      }
      getCursor(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          yF = arguments.length > 2 ? arguments[2] : void 0,
          EF = FF.doc ? FF : VF.j.create({
            doc: FF
          });
        return null == yF && (yF = EF.doc.length), this.regexp ? XF(this, EF, LF, yF) : fF(this, EF, LF, yF)
      }
    }
    class gF {
      constructor(FF) {
        this.spec = FF
      }
    }

    function fF(FF, LF, yF, EF) {
      let UF;
      var ZF, uF;
      return FF.wholeWord && (ZF = LF.doc, uF = LF.charCategorizer(LF.selection.main.head), UF = (FF, LF, yF, EF) => ((EF > FF || EF + yF.length < LF) && (EF = Math.max(0, FF - 2), yF = ZF.sliceString(EF, Math.min(ZF.length, LF + 2))), (uF(kF(yF, FF - EF)) != VF.g.Word || uF(PF(yF, FF - EF)) != VF.g.Word) && (uF(PF(yF, LF - EF)) != VF.g.Word || uF(kF(yF, LF - EF)) != VF.g.Word))), FF.test && (UF = function(FF, LF, yF) {
        return (EF, VF, UF, ZF) => {
          if (yF && !yF(EF, VF, UF, ZF)) return !1;
          let pF = EF >= ZF && VF <= ZF + UF.length ? UF.slice(EF - ZF, VF - ZF) : LF.doc.sliceString(EF, VF);
          return FF(pF, LF, EF, VF)
        }
      }(FF.test, LF, UF)), new pF(LF.doc, FF.unquoted, yF, EF, FF.caseSensitive ? void 0 : FF => FF.toLowerCase(), UF)
    }
    class tF extends gF {
      constructor(FF) {
        super(FF)
      }
      nextMatch(FF, LF, yF) {
        let EF = fF(this.spec, FF, yF, FF.doc.length).nextOverlapping();
        if (EF.done) {
          let yF = Math.min(FF.doc.length, LF + this.spec.unquoted.length);
          EF = fF(this.spec, FF, 0, yF).nextOverlapping()
        }
        return EF.done || EF.value.from == LF && EF.value.to == yF ? null : EF.value
      }
      prevMatchInRange(FF, LF, yF) {
        for (let EF = yF;;) {
          let yF = Math.max(LF, EF - 1e4 - this.spec.unquoted.length),
            VF = fF(this.spec, FF, yF, EF),
            UF = null;
          for (; !VF.nextOverlapping().done;) UF = VF.value;
          if (UF) return UF;
          if (yF == LF) return null;
          EF -= 1e4
        }
      }
      prevMatch(FF, LF, yF) {
        let EF = this.prevMatchInRange(FF, 0, LF);
        return EF || (EF = this.prevMatchInRange(FF, Math.max(0, yF - this.spec.unquoted.length), FF.doc.length)), !EF || EF.from == LF && EF.to == yF ? null : EF
      }
      getReplacement(FF) {
        return this.spec.unquote(this.spec.replace)
      }
      matchAll(FF, LF) {
        let yF = fF(this.spec, FF, 0, FF.doc.length),
          EF = [];
        for (; !yF.next().done;) {
          if (EF.length >= LF) return null;
          EF.push(yF.value)
        }
        return EF
      }
      highlight(FF, LF, yF, EF) {
        let VF = fF(this.spec, FF, Math.max(0, LF - this.spec.unquoted.length), Math.min(yF + this.spec.unquoted.length, FF.doc.length));
        for (; !VF.next().done;) EF(VF.value.from, VF.value.to)
      }
    }

    function XF(FF, LF, yF, EF) {
      let UF;
      var ZF;
      return FF.wholeWord && (ZF = LF.charCategorizer(LF.selection.main.head), UF = (FF, LF, yF) => !yF[0].length || (ZF(kF(yF.input, yF.index)) != VF.g.Word || ZF(PF(yF.input, yF.index)) != VF.g.Word) && (ZF(PF(yF.input, yF.index + yF[0].length)) != VF.g.Word || ZF(kF(yF.input, yF.index + yF[0].length)) != VF.g.Word)), FF.test && (UF = function(FF, LF, yF) {
        return (EF, VF, UF) => (!yF || yF(EF, VF, UF)) && FF(UF[0], LF, EF, VF)
      }(FF.test, LF, UF)), new NF(LF.doc, FF.search, {
        ignoreCase: !FF.caseSensitive,
        test: UF
      }, yF, EF)
    }

    function kF(FF, LF) {
      return FF.slice((0, VF.Y)(FF, LF, !1), LF)
    }

    function PF(FF, LF) {
      return FF.slice(LF, (0, VF.Y)(FF, LF))
    }
    class nF extends gF {
      nextMatch(FF, LF, yF) {
        let EF = XF(this.spec, FF, yF, FF.doc.length).next();
        return EF.done && (EF = XF(this.spec, FF, 0, LF).next()), EF.done ? null : EF.value
      }
      prevMatchInRange(FF, LF, yF) {
        for (let EF = 1;; EF++) {
          let VF = Math.max(LF, yF - 1e4 * EF),
            UF = XF(this.spec, FF, VF, yF),
            ZF = null;
          for (; !UF.next().done;) ZF = UF.value;
          if (ZF && (VF == LF || ZF.from > VF + 10)) return ZF;
          if (VF == LF) return null
        }
      }
      prevMatch(FF, LF, yF) {
        return this.prevMatchInRange(FF, 0, LF) || this.prevMatchInRange(FF, yF, FF.doc.length)
      }
      getReplacement(FF) {
        return this.spec.unquote(this.spec.replace).replace(/\$([$&]|\d+)/g, ((LF, yF) => {
          if ("&" == yF) return FF.match[0];
          if ("$" == yF) return "$";
          for (let EF = yF.length; EF > 0; EF--) {
            let LF = +yF.slice(0, EF);
            if (LF > 0 && LF < FF.match.length) return FF.match[LF] + yF.slice(EF)
          }
          return LF
        }))
      }
      matchAll(FF, LF) {
        let yF = XF(this.spec, FF, 0, FF.doc.length),
          EF = [];
        for (; !yF.next().done;) {
          if (EF.length >= LF) return null;
          EF.push(yF.value)
        }
        return EF
      }
      highlight(FF, LF, yF, EF) {
        let VF = XF(this.spec, FF, Math.max(0, LF - 250), Math.min(yF + 250, FF.doc.length));
        for (; !VF.next().done;) EF(VF.value.from, VF.value.to)
      }
    }
    const IF = VF.A.define(),
      DF = VF.A.define(),
      WF = VF.D.define({
        create: FF => new KF(jF(FF).create(), null),
        update(FF, LF) {
          for (let yF of LF.effects) yF.is(IF) ? FF = new KF(yF.value.create(), FF.panel) : yF.is(DF) && (FF = new KF(FF.query, yF.value ? OF : null));
          return FF
        },
        provide: FF => EF.hb.from(FF, (FF => FF.panel))
      });
    class KF {
      constructor(FF, LF) {
        this.query = FF, this.panel = LF
      }
    }
    const cF = EF.b.mark({
        class: "cm-searchMatch"
      }),
      mF = EF.b.mark({
        class: "cm-searchMatch cm-searchMatch-selected"
      }),
      hF = EF.m.fromClass(class {
        constructor(FF) {
          this.view = FF, this.ny = this.highlight(FF.state.field(WF))
        }
        update(FF) {
          let LF = FF.state.field(WF);
          (LF != FF.startState.field(WF) || FF.docChanged || FF.selectionSet || FF.viewportChanged) && (this.ny = this.highlight(LF))
        }
        highlight(FF) {
          let {
            query: LF,
            panel: yF
          } = FF;
          if (!yF || !LF.spec.valid) return EF.b.none;
          let {
            view: UF
          } = this, ZF = new VF.s;
          for (let EF = 0, VF = UF.kyF, pF = VF.length; EF < pF; EF++) {
            let {
              from: FF,
              to: yF
            } = VF[EF];
            for (; EF < pF - 1 && yF > VF[EF + 1].from - 500;) yF = VF[++EF].to;
            LF.highlight(UF.state, FF, yF, ((FF, LF) => {
              let yF = UF.state.selection.AA.some((yF => yF.from == FF && yF.to == LF));
              ZF.add(FF, LF, yF ? mF : cF)
            }))
          }
          return ZF.finish()
        }
      }, {
        ny: FF => FF.ny
      });

    function zF(FF) {
      return LF => {
        let yF = LF.state.field(WF, !1);
        return yF && yF.query.spec.valid ? FF(LF, yF) : TF(LF)
      }
    }
    const BF = zF(((FF, LF) => {
        let {
          query: yF
        } = LF, {
          to: EF
        } = FF.state.selection.main, UF = yF.nextMatch(FF.state, EF, EF);
        if (!UF) return !1;
        let ZF = VF.i.single(UF.from, UF.to),
          pF = FF.state.facet(RF);
        return FF.dispatch({
          selection: ZF,
          effects: [VL(FF, UF), pF.scrollToMatch(ZF.main, FF)],
          userEvent: "select.search"
        }), xF(FF), !0
      })),
      oF = zF(((FF, LF) => {
        let {
          query: yF
        } = LF, {
          state: EF
        } = FF, {
          from: UF
        } = EF.selection.main, ZF = yF.prevMatch(EF, UF, UF);
        if (!ZF) return !1;
        let pF = VF.i.single(ZF.from, ZF.to),
          uF = FF.state.facet(RF);
        return FF.dispatch({
          selection: pF,
          effects: [VL(FF, ZF), uF.scrollToMatch(pF.main, FF)],
          userEvent: "select.search"
        }), xF(FF), !0
      })),
      sF = zF(((FF, LF) => {
        let {
          query: yF
        } = LF, EF = yF.matchAll(FF.state, 1e3);
        return !(!EF || !EF.length) && (FF.dispatch({
          selection: VF.i.create(EF.map((FF => VF.i.range(FF.from, FF.to)))),
          userEvent: "select.search.matches"
        }), !0)
      })),
      SF = zF(((FF, LF) => {
        let {
          query: yF
        } = LF, {
          state: UF
        } = FF, {
          from: ZF,
          to: pF
        } = UF.selection.main;
        if (UF.readOnly) return !1;
        let uF = yF.nextMatch(UF, ZF, ZF);
        if (!uF) return !1;
        let HF, NF, rF = uF,
          AF = [],
          CF = [];
        rF.from == ZF && rF.to == pF && (NF = UF.toText(yF.getReplacement(rF)), AF.push({
          from: rF.from,
          to: rF.to,
          insert: NF
        }), rF = yF.nextMatch(UF, rF.from, rF.to), CF.push(EF.f.announce.of(UF.phrase("replaced match on line $", UF.doc.lineAt(ZF).number) + ".")));
        let JF = FF.state.changes(AF);
        return rF && (HF = VF.i.single(rF.from, rF.to).map(JF), CF.push(VL(FF, rF)), CF.push(UF.facet(RF).scrollToMatch(HF.main, FF))), FF.dispatch({
          changes: JF,
          selection: HF,
          effects: CF,
          userEvent: "input.replace"
        }), !0
      })),
      lF = zF(((FF, LF) => {
        let {
          query: yF
        } = LF;
        if (FF.state.readOnly) return !1;
        let VF = yF.matchAll(FF.state, 1e9).map((FF => {
          let {
            from: LF,
            to: EF
          } = FF;
          return {
            from: LF,
            to: EF,
            insert: yF.getReplacement(FF)
          }
        }));
        if (!VF.length) return !1;
        let UF = FF.state.phrase("replaced $ matches", VF.length) + ".";
        return FF.dispatch({
          changes: VF,
          effects: EF.f.announce.of(UF),
          userEvent: "input.replace.all"
        }), !0
      }));

    function OF(FF) {
      return FF.state.facet(RF).createPanel(FF)
    }

    function jF(FF, LF) {
      var yF, EF, VF, UF, ZF;
      let pF = FF.selection.main,
        uF = pF.empty || pF.to > pF.from + 100 ? "" : FF.sliceDoc(pF.from, pF.to);
      if (LF && !uF) return LF;
      let HF = FF.facet(RF);
      return new qF({
        search: (null !== (yF = null === LF || void 0 === LF ? void 0 : LF.literal) && void 0 !== yF ? yF : HF.literal) ? uF : uF.replace(/\n/g, "\\n"),
        caseSensitive: null !== (EF = null === LF || void 0 === LF ? void 0 : LF.caseSensitive) && void 0 !== EF ? EF : HF.caseSensitive,
        literal: null !== (VF = null === LF || void 0 === LF ? void 0 : LF.literal) && void 0 !== VF ? VF : HF.literal,
        regexp: null !== (UF = null === LF || void 0 === LF ? void 0 : LF.regexp) && void 0 !== UF ? UF : HF.regexp,
        wholeWord: null !== (ZF = null === LF || void 0 === LF ? void 0 : LF.wholeWord) && void 0 !== ZF ? ZF : HF.wholeWord
      })
    }

    function YF(FF) {
      let LF = (0, EF.z)(FF, OF);
      return LF && LF.dom.querySelector("[main-field]")
    }

    function xF(FF) {
      let LF = YF(FF);
      LF && LF == FF.root.activeElement && LF.select()
    }
    const TF = FF => {
        let LF = FF.state.field(WF, !1);
        if (LF && LF.panel) {
          let yF = YF(FF);
          if (yF && yF != FF.root.activeElement) {
            let EF = jF(FF.state, LF.query.spec);
            EF.valid && FF.dispatch({
              effects: IF.of(EF)
            }), yF.focus(), yF.select()
          }
        } else FF.dispatch({
          effects: [DF.of(!0), LF ? IF.of(jF(FF.state, LF.query.spec)) : VF.A.appendConfig.of(ZL)]
        });
        return !0
      },
      iF = FF => {
        let LF = FF.state.field(WF, !1);
        if (!LF || !LF.panel) return !1;
        let yF = (0, EF.z)(FF, OF);
        return yF && yF.dom.contains(FF.root.activeElement) && FF.focus(), FF.dispatch({
          effects: DF.of(!1)
        }), !0
      },
      dF = [{
        key: "Mod-f",
        run: TF,
        scope: "editor search-panel"
      }, {
        key: "F3",
        run: BF,
        shift: oF,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Mod-g",
        run: BF,
        shift: oF,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Escape",
        run: iF,
        scope: "editor search-panel"
      }, {
        key: "Mod-Shift-l",
        run: FF => {
          let {
            state: LF,
            dispatch: yF
          } = FF, EF = LF.selection;
          if (EF.AA.length > 1 || EF.main.empty) return !1;
          let {
            from: UF,
            to: ZF
          } = EF.main, uF = [], HF = 0;
          for (let NF = new pF(LF.doc, LF.sliceDoc(UF, ZF)); !NF.next().done;) {
            if (uF.length > 1e3) return !1;
            NF.value.from == UF && (HF = uF.length), uF.push(VF.i.range(NF.value.from, NF.value.to))
          }
          return yF(LF.update({
            selection: VF.i.create(uF, HF),
            userEvent: "select.search.matches"
          })), !0
        }
      }, {
        key: "Mod-Alt-g",
        run: FF => {
          let {
            state: LF
          } = FF, yF = String(LF.doc.lineAt(FF.state.selection.main.head).number), {
            close: UF,
            result: ZF
          } = (0, EF.gb)(FF, {
            label: LF.phrase("Go to line"),
            input: {
              type: "text",
              name: "line",
              value: yF
            },
            focus: !0,
            submitLabel: LF.phrase("go")
          });
          return ZF.then((yF => {
            let ZF = yF && /^([+-])?(\d+)?(:\d+)?(%)?$/.exec(yF.elements.line.value);
            if (!ZF) return void FF.dispatch({
              effects: UF
            });
            let pF = LF.doc.lineAt(LF.selection.main.head),
              [, uF, HF, NF, rF] = ZF,
              AF = NF ? +NF.slice(1) : 0,
              CF = HF ? +HF : pF.number;
            if (HF && rF) {
              let FF = CF / 100;
              uF && (FF = FF * ("-" == uF ? -1 : 1) + pF.number / LF.doc.lines), CF = Math.round(LF.doc.lines * FF)
            } else HF && uF && (CF = CF * ("-" == uF ? -1 : 1) + pF.number);
            let JF = LF.doc.line(Math.max(1, Math.min(LF.doc.lines, CF))),
              GF = VF.i.cursor(JF.from + Math.max(0, Math.min(AF, JF.length)));
            FF.dispatch({
              effects: [UF, EF.f.scrollIntoView(GF.from, {
                y: "center"
              })],
              selection: GF
            })
          })), !0
        }
      }, {
        key: "Mod-d",
        run: FF => {
          let {
            state: LF,
            dispatch: yF
          } = FF, {
            AA: UF
          } = LF.selection;
          if (UF.some((FF => FF.from === FF.to))) return (FF => {
            let {
              state: LF,
              dispatch: yF
            } = FF, {
              selection: EF
            } = LF, UF = VF.i.create(EF.AA.map((FF => LF.wordAt(FF.head) || VF.i.cursor(FF.head))), EF.mainIndex);
            return !UF.eq(EF) && (yF(LF.update({
              selection: UF
            })), !0)
          })({
            state: LF,
            dispatch: yF
          });
          let ZF = LF.sliceDoc(UF[0].from, UF[0].to);
          if (LF.selection.AA.some((FF => LF.sliceDoc(FF.from, FF.to) != ZF))) return !1;
          let uF = function(FF, LF) {
            let {
              main: yF,
              AA: EF
            } = FF.selection, VF = FF.wordAt(yF.head), UF = VF && VF.from == yF.from && VF.to == yF.to;
            for (let ZF = !1, uF = new pF(FF.doc, LF, EF[EF.length - 1].to);;) {
              if (uF.next(), !uF.done) {
                if (ZF && EF.some((FF => FF.from == uF.value.from))) continue;
                if (UF) {
                  let LF = FF.wordAt(uF.value.from);
                  if (!LF || LF.from != uF.value.from || LF.to != uF.value.to) continue
                }
                return uF.value
              }
              if (ZF) return null;
              uF = new pF(FF.doc, LF, 0, Math.max(0, EF[EF.length - 1].from - 1)), ZF = !0
            }
          }(LF, ZF);
          return !!uF && (yF(LF.update({
            selection: LF.selection.addRange(VF.i.range(uF.from, uF.to), !1),
            effects: EF.f.scrollIntoView(uF.to)
          })), !0)
        },
        preventDefault: !0
      }];
    class FL {
      constructor(FF) {
        this.view = FF;
        let LF = this.query = FF.state.field(WF).query.spec;

        function yF(FF, LF, yF) {
          return (0, UF.b)("button", {
            class: "cm-button",
            name: FF,
            onclick: LF,
            type: "button"
          }, yF)
        }
        this.commit = this.commit.bind(this), this.searchField = (0, UF.b)("input", {
          value: LF.search,
          placeholder: LL(FF, "Find"),
          "aria-label": LL(FF, "Find"),
          class: "cm-textfield",
          name: "search",
          form: "",
          "main-field": "true",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.replaceField = (0, UF.b)("input", {
          value: LF.replace,
          placeholder: LL(FF, "Replace"),
          "aria-label": LL(FF, "Replace"),
          class: "cm-textfield",
          name: "replace",
          form: "",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.caseField = (0, UF.b)("input", {
          type: "checkbox",
          name: "case",
          form: "",
          checked: LF.caseSensitive,
          onchange: this.commit
        }), this.reField = (0, UF.b)("input", {
          type: "checkbox",
          name: "re",
          form: "",
          checked: LF.regexp,
          onchange: this.commit
        }), this.wordField = (0, UF.b)("input", {
          type: "checkbox",
          name: "word",
          form: "",
          checked: LF.wholeWord,
          onchange: this.commit
        }), this.dom = (0, UF.b)("div", {
          onkeydown: FF => this.keydown(FF),
          class: "cm-search"
        }, [this.searchField, yF("next", (() => BF(FF)), [LL(FF, "next")]), yF("prev", (() => oF(FF)), [LL(FF, "previous")]), yF("select", (() => sF(FF)), [LL(FF, "all")]), (0, UF.b)("label", null, [this.caseField, LL(FF, "match case")]), (0, UF.b)("label", null, [this.reField, LL(FF, "regexp")]), (0, UF.b)("label", null, [this.wordField, LL(FF, "by word")]), ...FF.state.readOnly ? [] : [(0, UF.b)("br"), this.replaceField, yF("replace", (() => SF(FF)), [LL(FF, "replace")]), yF("replaceAll", (() => lF(FF)), [LL(FF, "replace all")])], (0, UF.b)("button", {
          name: "close",
          onclick: () => iF(FF),
          "aria-label": LL(FF, "close"),
          type: "button"
        }, ["\xd7"])])
      }
      commit() {
        let FF = new qF({
          search: this.searchField.value,
          caseSensitive: this.caseField.checked,
          regexp: this.reField.checked,
          wholeWord: this.wordField.checked,
          replace: this.replaceField.value
        });
        FF.eq(this.query) || (this.query = FF, this.view.dispatch({
          effects: IF.of(FF)
        }))
      }
      keydown(FF) {
        (0, EF.db)(this.view, FF, "search-panel") ? FF.preventDefault(): 13 == FF.keyCode && FF.target == this.searchField ? (FF.preventDefault(), (FF.shiftKey ? oF : BF)(this.view)) : 13 == FF.keyCode && FF.target == this.replaceField && (FF.preventDefault(), SF(this.view))
      }
      update(FF) {
        for (let LF of FF.transactions)
          for (let FF of LF.effects) FF.is(IF) && !FF.value.eq(this.query) && this.setQuery(FF.value)
      }
      setQuery(FF) {
        this.query = FF, this.searchField.value = FF.search, this.replaceField.value = FF.replace, this.caseField.checked = FF.caseSensitive, this.reField.checked = FF.regexp, this.wordField.checked = FF.wholeWord
      }
      mount() {
        this.searchField.select()
      }
      get pos() {
        return 80
      }
      get top() {
        return this.view.state.facet(RF).top
      }
    }

    function LL(FF, LF) {
      return FF.state.phrase(LF)
    }
    const yL = 30,
      EL = /[\s\.,:;?!]/;

    function VL(FF, LF) {
      let {
        from: yF,
        to: VF
      } = LF, UF = FF.state.doc.lineAt(yF), ZF = FF.state.doc.lineAt(VF).to, pF = Math.max(UF.from, yF - yL), uF = Math.min(ZF, VF + yL), HF = FF.state.sliceDoc(pF, uF);
      if (pF != UF.from)
        for (let EF = 0; EF < yL; EF++)
          if (!EL.test(HF[EF + 1]) && EL.test(HF[EF])) {
            HF = HF.slice(EF);
            break
          } if (uF != ZF)
        for (let EF = HF.length - 1; EF > HF.length - yL; EF--)
          if (!EL.test(HF[EF - 1]) && EL.test(HF[EF])) {
            HF = HF.slice(0, EF);
            break
          } return EF.f.announce.of(`${FF.state.phrase("current match")}. ${HF} ${FF.state.phrase("on line")} ${UF.number}.`)
    }
    const UL = EF.f.baseTheme({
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
      ZL = [WF, VF.q.low(hF), UL]
  },
  54602: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => nF,
      d: () => HL,
      f: () => gV,
      j: () => UZ,
      m: () => xL,
      q: () => kF,
      t: () => XU,
      x: () => xV,
      y: () => UU,
      z: () => xU,
      D: () => OU,
      G: () => NZ,
      K: () => bU,
      I: () => kZ,
      N: () => CU,
      R: () => lU,
      T: () => DV,
      U: () => gZ,
      V: () => lL,
      Z: () => wU,
      ab: () => gU,
      db: () => cV,
      gb: () => LZ,
      hb: () => FZ,
      jb: () => hU
    });
    for (var EF = yF(54596), VF = yF(54607), UF = {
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
      }, ZF = {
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
      }, pF = "undefined" != typeof navigator && /Mac/.test(navigator.platform), uF = "undefined" != typeof navigator && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent), HF = 0; HF < 10; HF++) UF[48 + HF] = UF[96 + HF] = String(HF);
    for (HF = 1; HF <= 24; HF++) UF[HF + 111] = "F" + HF;
    for (HF = 65; HF <= 90; HF++) UF[HF] = String.fromCharCode(HF + 32), ZF[HF] = String.fromCharCode(HF);
    for (var NF in UF) ZF.hasOwnProperty(NF) || (ZF[NF] = UF[NF]);
    var rF = yF(54610);
    let AF = "undefined" != typeof navigator ? navigator : {
        userAgent: "",
        vendor: "",
        platform: ""
      },
      CF = "undefined" != typeof document ? document : {
        documentElement: {
          style: {}
        }
      };
    const JF = /Edge\/(\d+)/.exec(AF.userAgent),
      GF = /MSIE \d/.test(AF.userAgent),
      eF = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(AF.userAgent),
      bF = !!(GF || eF || JF),
      vF = !bF && /gecko\/(\d+)/i.test(AF.userAgent),
      QF = !bF && /Chrome\/(\d+)/.exec(AF.userAgent),
      MF = "webkitFontSmoothing" in CF.documentElement.style,
      wF = !bF && /Apple Computer/.test(AF.vendor),
      aF = wF && (/Mobile\/\w+/.test(AF.userAgent) || AF.maxTouchPoints > 2);
    var RF = {
      mac: aF || /Mac/.test(AF.platform),
      windows: /Win/.test(AF.platform),
      linux: /Linux|X11/.test(AF.platform),
      ie: bF,
      ie_version: GF ? CF.documentMode || 6 : eF ? +eF[1] : JF ? +JF[1] : 0,
      gecko: vF,
      gecko_version: vF ? +(/Firefox\/(\d+)/.exec(AF.userAgent) || [0, 0])[1] : 0,
      chrome: !!QF,
      chrome_version: QF ? +QF[1] : 0,
      ios: aF,
      android: /Android\b/.test(AF.userAgent),
      webkit: MF,
      webkit_version: MF ? +(/\bAppleWebKit\/(\d+)/.exec(AF.userAgent) || [0, 0])[1] : 0,
      safari: wF,
      safari_version: wF ? +(/\bVersion\/(\d+(\.\d+)?)/.exec(AF.userAgent) || [0, 0])[1] : 0,
      tabSize: null != CF.documentElement.style.tabSize ? "tab-size" : "-moz-tab-size"
    };

    function qF(FF, LF) {
      for (let yF in FF) "class" == yF && LF.class ? LF.class += " " + FF.class : "style" == yF && LF.style ? LF.style += ";" + FF.style : LF[yF] = FF[yF];
      return LF
    }
    const gF = Object.create(null);

    function fF(FF, LF, yF) {
      if (FF == LF) return !0;
      FF || (FF = gF), LF || (LF = gF);
      let EF = Object.keys(FF),
        VF = Object.keys(LF);
      if (EF.length - (yF && EF.indexOf(yF) > -1 ? 1 : 0) != VF.length - (yF && VF.indexOf(yF) > -1 ? 1 : 0)) return !1;
      for (let UF of EF)
        if (UF != yF && (-1 == VF.indexOf(UF) || FF[UF] !== LF[UF])) return !1;
      return !0
    }

    function tF(FF, LF, yF) {
      let EF = !1;
      if (LF)
        for (let VF in LF) yF && VF in yF || (EF = !0, "style" == VF ? FF.style.cssText = "" : FF.removeAttribute(VF));
      if (yF)
        for (let VF in yF) LF && LF[VF] == yF[VF] || (EF = !0, "style" == VF ? FF.style.cssText = yF[VF] : FF.setAttribute(VF, yF[VF]));
      return EF
    }

    function XF(FF) {
      let LF = Object.create(null);
      for (let yF = 0; yF < FF.attributes.length; yF++) {
        let EF = FF.attributes[yF];
        LF[EF.name] = EF.value
      }
      return LF
    }
    class kF {
      eq(FF) {
        return !1
      }
      updateDOM(FF, LF, yF) {
        return !1
      }
      compare(FF) {
        return this == FF || this.constructor == FF.constructor && this.eq(FF)
      }
      get estimatedHeight() {
        return -1
      }
      get lineBreaks() {
        return 0
      }
      ignoreEvent(FF) {
        return !0
      }
      coordsAt(FF, LF, yF) {
        return null
      }
      get isHidden() {
        return !1
      }
      get editable() {
        return !1
      }
      destroy(FF) {}
    }
    var PF = function(FF) {
      return FF[FF.Text = 0] = "Text", FF[FF.WidgetBefore = 1] = "WidgetBefore", FF[FF.WidgetAfter = 2] = "WidgetAfter", FF[FF.WidgetRange = 3] = "WidgetRange", FF
    }(PF || (PF = {}));
    class nF extends EF.y {
      constructor(FF, LF, yF, EF) {
        super(), this.startSide = FF, this.endSide = LF, this.widget = yF, this.spec = EF
      }
      get heightRelevant() {
        return !1
      }
      static mark(FF) {
        return new IF(FF)
      }
      static widget(FF) {
        let LF = Math.max(-1e4, Math.min(1e4, FF.side || 0)),
          yF = !!FF.block;
        return LF += yF && !FF.inlineOrder ? LF > 0 ? 3e8 : -4e8 : LF > 0 ? 1e8 : -1e8, new WF(FF, LF, LF, yF, FF.widget || null, !1)
      }
      static replace(FF) {
        let LF, yF, EF = !!FF.block;
        if (FF.isBlockGap) LF = -5e8, yF = 4e8;
        else {
          let {
            start: VF,
            end: UF
          } = KF(FF, EF);
          LF = (VF ? EF ? -3e8 : -1 : 5e8) - 1, yF = 1 + (UF ? EF ? 2e8 : 1 : -6e8)
        }
        return new WF(FF, LF, yF, EF, FF.widget || null, !0)
      }
      static line(FF) {
        return new DF(FF)
      }
      static set(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return EF.u.of(FF, LF)
      }
      hasHeight() {
        return !!this.widget && this.widget.estimatedHeight > -1
      }
    }
    nF.none = EF.u.empty;
    class IF extends nF {
      constructor(FF) {
        let {
          start: LF,
          end: yF
        } = KF(FF);
        super(LF ? -1 : 5e8, yF ? 1 : -6e8, null, FF), this.tagName = FF.tagName || "span", this.attrs = FF.class && FF.attributes ? qF(FF.attributes, {
          class: FF.class
        }) : FF.class ? {
          class: FF.class
        } : FF.attributes || gF
      }
      eq(FF) {
        return this == FF || FF instanceof IF && this.tagName == FF.tagName && fF(this.attrs, FF.attrs)
      }
      range(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF;
        if (FF >= LF) throw new RangeError("Mark decorations may not be empty");
        return super.range(FF, LF)
      }
    }
    IF.prototype.point = !1;
    class DF extends nF {
      constructor(FF) {
        super(-2e8, -2e8, null, FF)
      }
      eq(FF) {
        return FF instanceof DF && this.spec.class == FF.spec.class && fF(this.spec.attributes, FF.spec.attributes)
      }
      range(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF;
        if (LF != FF) throw new RangeError("Line decoration ranges must be zero-length");
        return super.range(FF, LF)
      }
    }
    DF.prototype.mapMode = EF.m.TrackBefore, DF.prototype.point = !0;
    class WF extends nF {
      constructor(FF, LF, yF, VF, UF, ZF) {
        super(LF, yF, UF, FF), this.block = VF, this.isReplace = ZF, this.mapMode = VF ? LF <= 0 ? EF.m.TrackBefore : EF.m.TrackAfter : EF.m.TrackDel
      }
      get type() {
        return this.startSide != this.endSide ? PF.WidgetRange : this.startSide <= 0 ? PF.WidgetBefore : PF.WidgetAfter
      }
      get heightRelevant() {
        return this.block || !!this.widget && (this.widget.estimatedHeight >= 5 || this.widget.lineBreaks > 0)
      }
      eq(FF) {
        return FF instanceof WF && (LF = this.widget, yF = FF.widget, LF == yF || !!(LF && yF && LF.compare(yF))) && this.block == FF.block && this.startSide == FF.startSide && this.endSide == FF.endSide;
        var LF, yF
      }
      range(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF;
        if (this.isReplace && (FF > LF || FF == LF && this.startSide > 0 && this.endSide <= 0)) throw new RangeError("Invalid range for replacement decoration");
        if (!this.isReplace && LF != FF) throw new RangeError("Widget decorations can only have zero-length ranges");
        return super.range(FF, LF)
      }
    }

    function KF(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        {
          inclusiveStart: yF,
          inclusiveEnd: EF
        } = FF;
      return null == yF && (yF = FF.inclusive), null == EF && (EF = FF.inclusive), {
        start: null !== yF && void 0 !== yF ? yF : LF,
        end: null !== EF && void 0 !== EF ? EF : LF
      }
    }

    function cF(FF, LF, yF) {
      let EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        VF = yF.length - 1;
      VF >= 0 && yF[VF] + EF >= FF ? yF[VF] = Math.max(yF[VF], LF) : yF.push(FF, LF)
    }
    WF.prototype.point = !0;
    class mF extends EF.y {
      constructor(FF, LF) {
        super(), this.tagName = FF, this.attributes = LF
      }
      eq(FF) {
        return FF == this || FF instanceof mF && this.tagName == FF.tagName && fF(this.attributes, FF.attributes)
      }
      static create(FF) {
        return new mF(FF.tagName, FF.attributes || gF)
      }
      static set(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return EF.u.of(FF, LF)
      }
    }

    function hF(FF) {
      let LF;
      return LF = 11 == FF.nodeType ? FF.getSelection ? FF : FF.ownerDocument : FF, LF.getSelection()
    }

    function zF(FF, LF) {
      return !!LF && (FF == LF || FF.contains(1 != LF.nodeType ? LF.parentNode : LF))
    }

    function BF(FF, LF) {
      if (!LF.anchorNode) return !1;
      try {
        return zF(FF, LF.anchorNode)
      } catch (yF) {
        return !1
      }
    }

    function oF(FF) {
      return 3 == FF.nodeType ? EL(FF, 0, FF.nodeValue.length).getClientRects() : 1 == FF.nodeType ? FF.getClientRects() : []
    }

    function sF(FF, LF, yF, EF) {
      return !!yF && (OF(FF, LF, yF, EF, -1) || OF(FF, LF, yF, EF, 1))
    }

    function SF(FF) {
      for (var LF = 0;; LF++)
        if (!(FF = FF.previousSibling)) return LF
    }

    function lF(FF) {
      return 1 == FF.nodeType && /^(DIV|P|LI|UL|OL|BLOCKQUOTE|DD|DT|H\d|SECTION|PRE)$/.test(FF.nodeName)
    }

    function OF(FF, LF, yF, EF, VF) {
      for (;;) {
        if (FF == yF && LF == EF) return !0;
        if (LF == (VF < 0 ? 0 : jF(FF))) {
          if ("DIV" == FF.nodeName) return !1;
          let yF = FF.parentNode;
          if (!yF || 1 != yF.nodeType) return !1;
          LF = SF(FF) + (VF < 0 ? 0 : 1), FF = yF
        } else {
          if (1 != FF.nodeType) return !1;
          if (1 == (FF = FF.childNodes[LF + (VF < 0 ? -1 : 0)]).nodeType && "false" == FF.contentEditable) return !1;
          LF = VF < 0 ? jF(FF) : 0
        }
      }
    }

    function jF(FF) {
      return 3 == FF.nodeType ? FF.nodeValue.length : FF.childNodes.length
    }

    function YF(FF, LF) {
      let yF = LF ? FF.left : FF.right;
      return {
        left: yF,
        right: yF,
        top: FF.top,
        bottom: FF.bottom
      }
    }

    function xF(FF) {
      let LF = FF.visualViewport;
      return LF ? {
        left: 0,
        right: LF.width,
        top: 0,
        bottom: LF.height
      } : {
        left: 0,
        right: FF.innerWidth,
        top: 0,
        bottom: FF.innerHeight
      }
    }

    function TF(FF, LF) {
      let yF = LF.width / FF.offsetWidth,
        EF = LF.height / FF.offsetHeight;
      return (yF > .995 && yF < 1.005 || !isFinite(yF) || Math.abs(LF.width - FF.offsetWidth) < 1) && (yF = 1), (EF > .995 && EF < 1.005 || !isFinite(EF) || Math.abs(LF.height - FF.offsetHeight) < 1) && (EF = 1), {
        scaleX: yF,
        scaleY: EF
      }
    }

    function iF(FF) {
      let LF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
        yF = FF.ownerDocument,
        EF = null,
        VF = null;
      for (let UF = FF.parentNode; UF && (UF != yF.body && (LF && !EF || !VF));)
        if (1 == UF.nodeType) !VF && UF.scrollHeight > UF.clientHeight && (VF = UF), LF && !EF && UF.scrollWidth > UF.clientWidth && (EF = UF), UF = UF.assignedSlot || UF.parentNode;
        else {
          if (11 != UF.nodeType) break;
          UF = UF.host
        } return {
        x: EF,
        y: VF
      }
    }
    mF.prototype.startSide = mF.prototype.endSide = -1;
    class dF {
      constructor() {
        this.anchorNode = null, this.anchorOffset = 0, this.focusNode = null, this.focusOffset = 0
      }
      eq(FF) {
        return this.anchorNode == FF.anchorNode && this.anchorOffset == FF.anchorOffset && this.focusNode == FF.focusNode && this.focusOffset == FF.focusOffset
      }
      setRange(FF) {
        let {
          anchorNode: LF,
          focusNode: yF
        } = FF;
        this.set(LF, Math.min(FF.anchorOffset, LF ? jF(LF) : 0), yF, Math.min(FF.focusOffset, yF ? jF(yF) : 0))
      }
      set(FF, LF, yF, EF) {
        this.anchorNode = FF, this.anchorOffset = LF, this.focusNode = yF, this.focusOffset = EF
      }
    }
    let FL, LL = null;

    function yL(FF) {
      if (FF.setActive) return FF.setActive();
      if (LL) return FF.focus(LL);
      let LF = [];
      for (let yF = FF; yF && (LF.push(yF, yF.scrollTop, yF.scrollLeft), yF != yF.ownerDocument); yF = yF.parentNode);
      if (FF.focus(null == LL ? {
          get preventScroll() {
            return LL = {
              preventScroll: !0
            }, !0
          }
        } : void 0), !LL) {
        LL = !1;
        for (let FF = 0; FF < LF.length;) {
          let yF = LF[FF++],
            EF = LF[FF++],
            VF = LF[FF++];
          yF.scrollTop != EF && (yF.scrollTop = EF), yF.scrollLeft != VF && (yF.scrollLeft = VF)
        }
      }
    }

    function EL(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : LF,
        EF = FL || (FL = document.createRange());
      return EF.setEnd(FF, yF), EF.setStart(FF, LF), EF
    }

    function VL(FF, LF, yF, EF) {
      let VF = {
        key: LF,
        code: LF,
        keyCode: yF,
        which: yF,
        cancelable: !0
      };
      EF && ({
        altKey: VF.altKey,
        ctrlKey: VF.ctrlKey,
        shiftKey: VF.shiftKey,
        metaKey: VF.metaKey
      } = EF);
      let UF = new KeyboardEvent("keydown", VF);
      UF.synthetic = !0, FF.dispatchEvent(UF);
      let ZF = new KeyboardEvent("keyup", VF);
      return ZF.synthetic = !0, FF.dispatchEvent(ZF), UF.defaultPrevented || ZF.defaultPrevented
    }

    function UL(FF) {
      return FF instanceof Window ? FF.pageYOffset > Math.max(0, FF.document.documentElement.scrollHeight - FF.innerHeight - 4) : FF.scrollTop > Math.max(1, FF.scrollHeight - FF.clientHeight - 4)
    }

    function ZL(FF, LF) {
      for (let yF = FF, EF = LF;;) {
        if (3 == yF.nodeType && EF > 0) return {
          node: yF,
          offset: EF
        };
        if (1 == yF.nodeType && EF > 0) {
          if ("false" == yF.contentEditable) return null;
          yF = yF.childNodes[EF - 1], EF = jF(yF)
        } else {
          if (!yF.parentNode || lF(yF)) return null;
          EF = SF(yF), yF = yF.parentNode
        }
      }
    }

    function pL(FF, LF) {
      for (let yF = FF, EF = LF;;) {
        if (3 == yF.nodeType && EF < yF.nodeValue.length) return {
          node: yF,
          offset: EF
        };
        if (1 == yF.nodeType && EF < yF.childNodes.length) {
          if ("false" == yF.contentEditable) return null;
          yF = yF.childNodes[EF], EF = 0
        } else {
          if (!yF.parentNode || lF(yF)) return null;
          EF = SF(yF) + 1, yF = yF.parentNode
        }
      }
    }
    RF.safari && RF.safari_version >= 26 && (LL = !1);
    class uL {
      constructor(FF, LF) {
        let yF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.node = FF, this.offset = LF, this.precise = yF
      }
      static before(FF, LF) {
        return new uL(FF.parentNode, SF(FF), LF)
      }
      static after(FF, LF) {
        return new uL(FF.parentNode, SF(FF) + 1, LF)
      }
    }
    var HL = function(FF) {
      return FF[FF.LTR = 0] = "LTR", FF[FF.RTL = 1] = "RTL", FF
    }(HL || (HL = {}));
    const NL = HL.LTR,
      rL = HL.RTL;

    function AL(FF) {
      let LF = [];
      for (let yF = 0; yF < FF.length; yF++) LF.push(1 << +FF[yF]);
      return LF
    }
    const CL = AL("88888888888888888888888888888888888666888888787833333333337888888000000000000000000000000008888880000000000000000000000000088888888888888888888888888888888888887866668888088888663380888308888800000000000000000000000800000000000000000000000000000008"),
      JL = AL("4444448826627288999999999992222222222222222222222222222222222222222222222229999999999999999999994444444444644222822222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222999999949999999229989999223333333333"),
      GL = Object.create(null),
      eL = [];
    for (let PZ of ["()", "[]", "{}"]) {
      let FF = PZ.charCodeAt(0),
        LF = PZ.charCodeAt(1);
      GL[FF] = LF, GL[LF] = -FF
    }

    function bL(FF) {
      return FF <= 247 ? CL[FF] : 1424 <= FF && FF <= 1524 ? 2 : 1536 <= FF && FF <= 1785 ? JL[FF - 1536] : 1774 <= FF && FF <= 2220 ? 4 : 8192 <= FF && FF <= 8204 ? 256 : 64336 <= FF && FF <= 65023 ? 4 : 1
    }
    const vL = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac\ufb50-\ufdff]/;
    class QL {
      get dir() {
        return this.level % 2 ? rL : NL
      }
      constructor(FF, LF, yF) {
        this.from = FF, this.to = LF, this.level = yF
      }
      side(FF, LF) {
        return this.dir == LF == FF ? this.to : this.from
      }
      forward(FF, LF) {
        return FF == (this.dir == LF)
      }
      static find(FF, LF, yF, EF) {
        let VF = -1;
        for (let UF = 0; UF < FF.length; UF++) {
          let ZF = FF[UF];
          if (ZF.from <= LF && ZF.to >= LF) {
            if (ZF.level == yF) return UF;
            (VF < 0 || (0 != EF ? EF < 0 ? ZF.from < LF : ZF.to > LF : FF[VF].level > ZF.level)) && (VF = UF)
          }
        }
        if (VF < 0) throw new RangeError("Index out of range");
        return VF
      }
    }

    function ML(FF, LF) {
      if (FF.length != LF.length) return !1;
      for (let yF = 0; yF < FF.length; yF++) {
        let EF = FF[yF],
          VF = LF[yF];
        if (EF.from != VF.from || EF.to != VF.to || EF.direction != VF.direction || !ML(EF.inner, VF.inner)) return !1
      }
      return !0
    }
    const wL = [];

    function aL(FF, LF, yF, EF, VF, UF, ZF) {
      let pF = EF % 2 ? 2 : 1;
      if (EF % 2 == VF % 2)
        for (let uF = LF, HF = 0; uF < yF;) {
          let LF = !0,
            NF = !1;
          if (HF == UF.length || uF < UF[HF].from) {
            let FF = wL[uF];
            FF != pF && (LF = !1, NF = 16 == FF)
          }
          let rF = LF || 1 != pF ? null : [],
            AF = LF ? EF : EF + 1,
            CF = uF;
          FF: for (;;)
            if (HF < UF.length && CF == UF[HF].from) {
              if (NF) break FF;
              let JF = UF[HF];
              if (!LF)
                for (let FF = JF.to, LF = HF + 1;;) {
                  if (FF == yF) break FF;
                  if (!(LF < UF.length && UF[LF].from == FF)) {
                    if (wL[FF] == pF) break FF;
                    break
                  }
                  FF = UF[LF++].to
                }
              if (HF++, rF) rF.push(JF);
              else {
                JF.from > uF && ZF.push(new QL(uF, JF.from, AF)), RL(FF, JF.direction == NL != !(AF % 2) ? EF + 1 : EF, VF, JF.inner, JF.from, JF.to, ZF), uF = JF.to
              }
              CF = JF.to
            } else {
              if (CF == yF || (LF ? wL[CF] != pF : wL[CF] == pF)) break;
              CF++
            } rF ? aL(FF, uF, CF, EF + 1, VF, rF, ZF) : uF < CF && ZF.push(new QL(uF, CF, AF)), uF = CF
        } else
          for (let uF = yF, HF = UF.length; uF > LF;) {
            let yF = !0,
              NF = !1;
            if (!HF || uF > UF[HF - 1].to) {
              let FF = wL[uF - 1];
              FF != pF && (yF = !1, NF = 16 == FF)
            }
            let rF = yF || 1 != pF ? null : [],
              AF = yF ? EF : EF + 1,
              CF = uF;
            FF: for (;;)
              if (HF && CF == UF[HF - 1].to) {
                if (NF) break FF;
                let JF = UF[--HF];
                if (!yF)
                  for (let FF = JF.from, yF = HF;;) {
                    if (FF == LF) break FF;
                    if (!yF || UF[yF - 1].to != FF) {
                      if (wL[FF - 1] == pF) break FF;
                      break
                    }
                    FF = UF[--yF].from
                  }
                if (rF) rF.push(JF);
                else {
                  JF.to < uF && ZF.push(new QL(JF.to, uF, AF)), RL(FF, JF.direction == NL != !(AF % 2) ? EF + 1 : EF, VF, JF.inner, JF.from, JF.to, ZF), uF = JF.from
                }
                CF = JF.from
              } else {
                if (CF == LF || (yF ? wL[CF - 1] != pF : wL[CF - 1] == pF)) break;
                CF--
              } rF ? aL(FF, CF, uF, EF + 1, VF, rF, ZF) : CF < uF && ZF.push(new QL(CF, uF, AF)), uF = CF
          }
    }

    function RL(FF, LF, yF, EF, VF, UF, ZF) {
      let pF = LF % 2 ? 2 : 1;
      ! function(FF, LF, yF, EF, VF) {
        for (let UF = 0; UF <= EF.length; UF++) {
          let ZF = UF ? EF[UF - 1].to : LF,
            pF = UF < EF.length ? EF[UF].from : yF,
            uF = UF ? 256 : VF;
          for (let LF = ZF, yF = uF, EF = uF; LF < pF; LF++) {
            let VF = bL(FF.charCodeAt(LF));
            512 == VF ? VF = yF : 8 == VF && 4 == EF && (VF = 16), wL[LF] = 4 == VF ? 2 : VF, 7 & VF && (EF = VF), yF = VF
          }
          for (let FF = ZF, LF = uF, EF = uF; FF < pF; FF++) {
            let VF = wL[FF];
            if (128 == VF) FF < pF - 1 && LF == wL[FF + 1] && 24 & LF ? VF = wL[FF] = LF : wL[FF] = 256;
            else if (64 == VF) {
              let VF = FF + 1;
              for (; VF < pF && 64 == wL[VF];) VF++;
              let UF = FF && 8 == LF || VF < yF && 8 == wL[VF] ? 1 == EF ? 1 : 8 : 256;
              for (let LF = FF; LF < VF; LF++) wL[LF] = UF;
              FF = VF - 1
            } else 8 == VF && 1 == EF && (wL[FF] = 1);
            LF = VF, 7 & VF && (EF = VF)
          }
        }
      }(FF, VF, UF, EF, pF),
      function(FF, LF, yF, EF, VF) {
        let UF = 1 == VF ? 2 : 1;
        for (let ZF = 0, pF = 0, uF = 0; ZF <= EF.length; ZF++) {
          let HF = ZF ? EF[ZF - 1].to : LF,
            NF = ZF < EF.length ? EF[ZF].from : yF;
          for (let LF, yF, EF, ZF = HF; ZF < NF; ZF++)
            if (yF = GL[LF = FF.charCodeAt(ZF)])
              if (yF < 0) {
                for (let FF = pF - 3; FF >= 0; FF -= 3)
                  if (eL[FF + 1] == -yF) {
                    let LF = eL[FF + 2],
                      yF = 2 & LF ? VF : 4 & LF ? 1 & LF ? UF : VF : 0;
                    yF && (wL[ZF] = wL[eL[FF]] = yF), pF = FF;
                    break
                  }
              } else {
                if (189 == eL.length) break;
                eL[pF++] = ZF, eL[pF++] = LF, eL[pF++] = uF
              }
          else if (2 == (EF = wL[ZF]) || 1 == EF) {
            let FF = EF == VF;
            uF = FF ? 0 : 1;
            for (let LF = pF - 3; LF >= 0; LF -= 3) {
              let yF = eL[LF + 2];
              if (2 & yF) break;
              if (FF) eL[LF + 2] |= 2;
              else {
                if (4 & yF) break;
                eL[LF + 2] |= 4
              }
            }
          }
        }
      }(FF, VF, UF, EF, pF),
      function(FF, LF, yF, EF) {
        for (let VF = 0, UF = EF; VF <= yF.length; VF++) {
          let ZF = VF ? yF[VF - 1].to : FF,
            pF = VF < yF.length ? yF[VF].from : LF;
          for (let uF = ZF; uF < pF;) {
            let ZF = wL[uF];
            if (256 == ZF) {
              let ZF = uF + 1;
              for (;;)
                if (ZF == pF) {
                  if (VF == yF.length) break;
                  ZF = yF[VF++].to, pF = VF < yF.length ? yF[VF].from : LF
                } else {
                  if (256 != wL[ZF]) break;
                  ZF++
                } let HF = 1 == UF,
                NF = HF == (1 == (ZF < LF ? wL[ZF] : EF)) ? HF ? 1 : 2 : EF;
              for (let LF = ZF, EF = VF, UF = EF ? yF[EF - 1].to : FF; LF > uF;) LF == UF && (LF = yF[--EF].from, UF = EF ? yF[EF - 1].to : FF), wL[--LF] = NF;
              uF = ZF
            } else UF = ZF, uF++
          }
        }
      }(VF, UF, EF, pF), aL(FF, VF, UF, LF, yF, EF, ZF)
    }

    function qL(FF, LF, yF) {
      if (!FF) return [new QL(0, 0, LF == rL ? 1 : 0)];
      if (LF == NL && !yF.length && !vL.test(FF)) return gL(FF.length);
      if (yF.length)
        for (; FF.length > wL.length;) wL[wL.length] = 256;
      let EF = [],
        VF = LF == NL ? 0 : 1;
      return RL(FF, VF, VF, yF, 0, FF.length, EF), EF
    }

    function gL(FF) {
      return [new QL(0, FF, 0)]
    }
    let fL = "";

    function tL(FF, LF, yF, VF, UF) {
      var ZF;
      let pF = VF.head - FF.from,
        uF = QL.find(LF, pF, null !== (ZF = VF.bidiLevel) && void 0 !== ZF ? ZF : -1, VF.assoc),
        HF = LF[uF],
        NF = HF.side(UF, yF);
      if (pF == NF) {
        let FF = uF += UF ? 1 : -1;
        if (FF < 0 || FF >= LF.length) return null;
        HF = LF[uF = FF], pF = HF.side(!UF, yF), NF = HF.side(UF, yF)
      }
      let rF = (0, EF.Y)(FF.text, pF, HF.forward(UF, yF));
      (rF < HF.from || rF > HF.to) && (rF = NF), fL = FF.text.slice(Math.min(pF, rF), Math.max(pF, rF));
      let AF = uF == (UF ? LF.length - 1 : 0) ? null : LF[uF + (UF ? 1 : -1)];
      return AF && rF == NF && AF.level + (UF ? 0 : 1) < HF.level ? EF.i.cursor(AF.side(!UF, yF) + FF.from, AF.forward(UF, yF) ? 1 : -1, AF.level) : EF.i.cursor(rF + FF.from, HF.forward(UF, yF) ? -1 : 1, HF.level)
    }

    function XL(FF, LF, yF) {
      for (let EF = LF; EF < yF; EF++) {
        let LF = bL(FF.charCodeAt(EF));
        if (1 == LF) return NL;
        if (2 == LF || 4 == LF) return rL
      }
      return NL
    }
    const kL = EF.l.define(),
      PL = EF.l.define(),
      nL = EF.l.define(),
      IL = EF.l.define(),
      DL = EF.l.define(),
      WL = EF.l.define(),
      KL = EF.l.define(),
      cL = EF.l.define(),
      mL = EF.l.define(),
      hL = EF.l.define({
        combine: FF => FF.some((FF => FF))
      }),
      zL = EF.l.define({
        combine: FF => FF.some((FF => FF))
      }),
      BL = EF.l.define();
    class oL {
      constructor(FF, LF, yF, EF, VF) {
        let UF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.range = FF, this.y = LF, this.x = yF, this.yMargin = EF, this.xMargin = VF, this.isSnapshot = UF
      }
      map(FF) {
        return FF.empty ? this : new oL(this.range.map(FF), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
      clip(FF) {
        return this.range.to <= FF.doc.length ? this : new oL(EF.i.cursor(FF.doc.length), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
    }
    const sL = EF.A.define({
        map: (FF, LF) => FF.map(LF)
      }),
      SL = EF.A.define();

    function lL(FF, LF, yF) {
      let EF = FF.facet(IL);
      EF.length ? EF[0](LF) : window.onerror && window.onerror(String(LF), yF, void 0, void 0, LF) || (yF ? console.error(yF + ":", LF) : console.error(LF))
    }
    const OL = EF.l.define({
      combine: FF => !FF.length || FF[0]
    });
    let jL = 0;
    const YL = EF.l.define({
      combine: FF => FF.filter(((LF, yF) => {
        for (let EF = 0; EF < yF; EF++)
          if (FF[EF].plugin == LF.plugin) return !1;
        return !0
      }))
    });
    class xL {
      constructor(FF, LF, yF, EF, VF) {
        this.id = FF, this.create = LF, this.domEventHandlers = yF, this.domEventObservers = EF, this.baseExtensions = VF(this), this.extension = this.baseExtensions.concat(YL.of({
          plugin: this,
          arg: void 0
        }))
      }
      of(FF) {
        return this.baseExtensions.concat(YL.of({
          plugin: this,
          arg: FF
        }))
      }
      static define(FF, LF) {
        const {
          eventHandlers: yF,
          eventObservers: EF,
          provide: VF,
          ny: UF
        } = LF || {};
        return new xL(jL++, FF, yF, EF, (FF => {
          let LF = [];
          return UF && LF.push(Fy.of((LF => {
            let yF = LF.plugin(FF);
            return yF ? UF(yF) : nF.none
          }))), VF && LF.push(VF(FF)), LF
        }))
      }
      static fromClass(FF, LF) {
        return xL.define(((LF, yF) => new FF(LF, yF)), LF)
      }
    }
    class TL {
      constructor(FF) {
        this.spec = FF, this.mustUpdate = null, this.value = null
      }
      get plugin() {
        return this.spec && this.spec.plugin
      }
      update(FF) {
        if (this.value) {
          if (this.mustUpdate) {
            let FF = this.mustUpdate;
            if (this.mustUpdate = null, this.value.update) try {
              this.value.update(FF)
            } catch (LF) {
              if (lL(FF.state, LF, "CodeMirror plugin crashed"), this.value.destroy) try {
                this.value.destroy()
              } catch (yF) {}
              this.deactivate()
            }
          }
        } else if (this.spec) try {
          this.value = this.spec.plugin.create(FF, this.spec.arg)
        } catch (LF) {
          lL(FF.state, LF, "CodeMirror plugin crashed"), this.deactivate()
        }
        return this
      }
      destroy(FF) {
        var LF;
        if (null === (LF = this.value) || void 0 === LF ? void 0 : LF.destroy) try {
          this.value.destroy()
        } catch (yF) {
          lL(FF.state, yF, "CodeMirror plugin crashed")
        }
      }
      deactivate() {
        this.spec = this.value = null
      }
    }
    const iL = EF.l.define(),
      dL = EF.l.define(),
      Fy = EF.l.define(),
      Ly = EF.l.define(),
      yy = EF.l.define(),
      Ey = EF.l.define(),
      Vy = EF.l.define();

    function Uy(FF, LF) {
      let yF = FF.state.facet(Vy);
      if (!yF.length) return yF;
      let VF = yF.map((LF => LF instanceof Function ? LF(FF) : LF)),
        UF = [];
      return EF.u.spans(VF, LF.from, LF.to, {
        point() {},
        span(FF, yF, EF, VF) {
          let ZF = FF - LF.from,
            pF = yF - LF.from,
            uF = UF;
          for (let UF = EF.length - 1; UF >= 0; UF--, VF--) {
            let FF, yF = EF[UF].spec.bidiIsolate;
            if (null == yF && (yF = XL(LF.text, ZF, pF)), VF > 0 && uF.length && (FF = uF[uF.length - 1]).to == ZF && FF.direction == yF) FF.to = pF, uF = FF.inner;
            else {
              let FF = {
                from: ZF,
                to: pF,
                direction: yF,
                inner: []
              };
              uF.push(FF), uF = FF.inner
            }
          }
        }
      }), UF
    }
    const Zy = EF.l.define();

    function py(FF) {
      let LF = 0,
        yF = 0,
        EF = 0,
        VF = 0;
      for (let UF of FF.state.facet(Zy)) {
        let ZF = UF(FF);
        ZF && (null != ZF.left && (LF = Math.max(LF, ZF.left)), null != ZF.right && (yF = Math.max(yF, ZF.right)), null != ZF.top && (EF = Math.max(EF, ZF.top)), null != ZF.bottom && (VF = Math.max(VF, ZF.bottom)))
      }
      return {
        left: LF,
        right: yF,
        top: EF,
        bottom: VF
      }
    }
    const uy = EF.l.define();
    class Hy {
      constructor(FF, LF, yF, EF) {
        this.fromA = FF, this.toA = LF, this.fromB = yF, this.toB = EF
      }
      join(FF) {
        return new Hy(Math.min(this.fromA, FF.fromA), Math.max(this.toA, FF.toA), Math.min(this.fromB, FF.fromB), Math.max(this.toB, FF.toB))
      }
      addToSet(FF) {
        let LF = FF.length,
          yF = this;
        for (; LF > 0; LF--) {
          let EF = FF[LF - 1];
          if (!(EF.fromA > yF.toA)) {
            if (EF.toA < yF.fromA) break;
            yF = yF.join(EF), FF.splice(LF - 1, 1)
          }
        }
        return FF.splice(LF, 0, yF), FF
      }
      static extendWithRanges(FF, LF) {
        if (0 == LF.length) return FF;
        let yF = [];
        for (let EF = 0, VF = 0, UF = 0;;) {
          let ZF = EF < FF.length ? FF[EF].fromB : 1e9,
            pF = VF < LF.length ? LF[VF] : 1e9,
            uF = Math.min(ZF, pF);
          if (1e9 == uF) break;
          let HF = uF + UF,
            NF = uF,
            rF = HF;
          for (;;)
            if (VF < LF.length && LF[VF] <= NF) {
              let yF = LF[VF + 1];
              VF += 2, NF = Math.max(NF, yF);
              for (let LF = EF; LF < FF.length && FF[LF].fromB <= NF; LF++) UF = FF[LF].toA - FF[LF].toB;
              rF = Math.max(rF, yF + UF)
            } else {
              if (!(EF < FF.length && FF[EF].fromB <= NF)) break;
              {
                let LF = FF[EF++];
                NF = Math.max(NF, LF.toB), rF = Math.max(rF, LF.toA), UF = LF.toA - LF.toB
              }
            } yF.push(new Hy(HF, rF, uF, NF))
        }
        return yF
      }
    }
    class Ny {
      constructor(FF, LF, yF) {
        this.view = FF, this.state = LF, this.transactions = yF, this.flags = 0, this.startState = FF.state, this.changes = EF.ChangeSet.empty(this.startState.doc.length);
        for (let EF of yF) this.changes = this.changes.compose(EF.changes);
        let VF = [];
        this.changes.iterChangedRanges(((FF, LF, yF, EF) => VF.push(new Hy(FF, LF, yF, EF)))), this.changedRanges = VF
      }
      static create(FF, LF, yF) {
        return new Ny(FF, LF, yF)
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
        return this.transactions.some((FF => FF.selection))
      }
      get empty() {
        return 0 == this.flags && 0 == this.transactions.length
      }
    }
    const ry = [];
    class Ay {
      constructor(FF, LF) {
        let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.dom = FF, this.length = LF, this.flags = yF, this.parent = null, FF.cmTile = this
      }
      get breakAfter() {
        return 1 & this.flags
      }
      get children() {
        return ry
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
      sync(FF) {
        if (this.flags |= 2, 4 & this.flags) {
          this.flags &= -5;
          let FF = this.domAttrs;
          FF && function(FF, LF) {
            for (let yF = FF.attributes.length - 1; yF >= 0; yF--) {
              let EF = FF.attributes[yF].name;
              null == LF[EF] && FF.removeAttribute(EF)
            }
            for (let yF in LF) {
              let EF = LF[yF];
              "style" == yF ? FF.style.cssText = EF : FF.getAttribute(yF) != EF && FF.setAttribute(yF, EF)
            }
          }(this.dom, FF)
        }
      }
      toString() {
        return this.constructor.name + (this.children.length ? `(${this.children})` : "") + (this.breakAfter ? "#" : "")
      }
      destroy() {
        this.parent = null
      }
      setDOM(FF) {
        this.dom = FF, FF.cmTile = this
      }
      get posAtStart() {
        return this.parent ? this.parent.posBefore(this) : 0
      }
      get posAtEnd() {
        return this.posAtStart + this.length
      }
      posBefore(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.posAtStart;
        for (let yF of this.children) {
          if (yF == FF) return LF;
          LF += yF.length + yF.breakAfter
        }
        throw new RangeError("Invalid child in posBefore")
      }
      posAfter(FF) {
        return this.posBefore(FF) + FF.length
      }
      covers(FF) {
        return !0
      }
      coordsIn(FF, LF) {
        return null
      }
      domPosFor(FF, LF) {
        let yF = SF(this.dom),
          EF = this.length ? FF > 0 : LF > 0;
        return new uL(this.parent.dom, yF + (EF ? 1 : 0), 0 == FF || FF == this.length)
      }
      markDirty(FF) {
        this.flags &= -3, FF && (this.flags |= 4), this.parent && 2 & this.parent.flags && this.parent.markDirty(!1)
      }
      get overrideDOMText() {
        return null
      }
      get root() {
        for (let FF = this; FF; FF = FF.parent)
          if (FF instanceof Gy) return FF;
        return null
      }
      static get(FF) {
        return FF.cmTile
      }
    }
    class Cy extends Ay {
      constructor(FF) {
        super(FF, 0), this._children = []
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
      append(FF) {
        this.children.push(FF), FF.parent = this
      }
      sync(FF) {
        if (2 & this.flags) return;
        super.sync(FF);
        let LF, yF = this.dom,
          EF = null,
          VF = (null === FF || void 0 === FF ? void 0 : FF.node) == yF ? FF : null,
          UF = 0;
        for (let ZF of this.children) {
          if (ZF.sync(FF), UF += ZF.length + ZF.breakAfter, LF = EF ? EF.nextSibling : yF.firstChild, VF && LF != ZF.dom && (VF.written = !0), ZF.dom.parentNode == yF)
            for (; LF && LF != ZF.dom;) LF = Jy(LF);
          else yF.insertBefore(ZF.dom, LF);
          EF = ZF.dom
        }
        for (LF = EF ? EF.nextSibling : yF.firstChild, VF && LF && (VF.written = !0); LF;) LF = Jy(LF);
        this.length = UF
      }
    }

    function Jy(FF) {
      let LF = FF.nextSibling;
      return FF.parentNode.removeChild(FF), LF
    }
    class Gy extends Cy {
      constructor(FF, LF) {
        super(LF), this.view = FF
      }
      owns(FF) {
        for (; FF; FF = FF.parent)
          if (FF == this) return !0;
        return !1
      }
      isBlock() {
        return !0
      }
      nearest(FF) {
        for (;;) {
          if (!FF) return null;
          let LF = Ay.get(FF);
          if (LF && this.owns(LF)) return LF;
          FF = FF.parentNode
        }
      }
      blockTiles(FF) {
        for (let LF = [], yF = this, EF = 0, VF = 0;;)
          if (EF == yF.children.length) {
            if (!LF.length) return;
            yF = yF.parent, yF.breakAfter && VF++, EF = LF.pop()
          } else {
            let UF = yF.children[EF++];
            if (UF instanceof ey) LF.push(EF), yF = UF, EF = 0;
            else {
              let LF = VF + UF.length,
                yF = FF(UF, VF);
              if (void 0 !== yF) return yF;
              VF = LF + UF.breakAfter
            }
          }
      }
      resolveBlock(FF, LF) {
        let yF, EF, VF = -1,
          UF = -1;
        if (this.blockTiles(((ZF, pF) => {
            let uF = pF + ZF.length;
            if (FF >= pF && FF <= uF) {
              if (ZF.isWidget() && LF >= -1 && LF <= 1) {
                if (32 & ZF.flags) return !0;
                16 & ZF.flags && (yF = void 0)
              }(pF < FF || FF == uF && (LF < -1 ? ZF.length : ZF.covers(1))) && (!yF || !ZF.isWidget() && yF.isWidget()) && (yF = ZF, VF = FF - pF), (uF > FF || FF == pF && (LF > 1 ? ZF.length : ZF.covers(-1))) && (!EF || !ZF.isWidget() && EF.isWidget()) && (EF = ZF, UF = FF - pF)
            }
          })), !yF && !EF) throw new Error("No tile at position " + FF);
        return yF && LF < 0 || !EF ? {
          tile: yF,
          offset: VF
        } : {
          tile: EF,
          offset: UF
        }
      }
    }
    class ey extends Cy {
      constructor(FF, LF) {
        super(FF), this.wrapper = LF
      }
      isBlock() {
        return !0
      }
      covers(FF) {
        return !!this.children.length && (FF < 0 ? this.children[0].covers(-1) : this.lastChild.covers(1))
      }
      get domAttrs() {
        return this.wrapper.attributes
      }
      static of (FF, LF) {
        let yF = new ey(LF || document.createElement(FF.tagName), FF);
        return LF || (yF.flags |= 4), yF
      }
    }
    class by extends Cy {
      constructor(FF, LF) {
        super(FF), this.attrs = LF
      }
      isLine() {
        return !0
      }
      static start(FF, LF, yF) {
        let EF = new by(LF || document.createElement("div"), FF);
        return LF && yF || (EF.flags |= 4), EF
      }
      get domAttrs() {
        return this.attrs
      }
      resolveInline(FF, LF, yF) {
        let EF = null,
          VF = -1,
          UF = null,
          ZF = -1;
        ! function FF(pF, uF) {
          for (let HF = 0, NF = 0; HF < pF.children.length && NF <= uF; HF++) {
            let rF = pF.children[HF],
              AF = NF + rF.length;
            AF >= uF && (rF.isComposite() ? FF(rF, uF - NF) : (!UF || UF.isHidden && (LF > 0 || yF && vy(UF, rF))) && (AF > uF || 32 & rF.flags) ? (UF = rF, ZF = uF - NF) : (NF < uF || 16 & rF.flags && !rF.isHidden) && (EF = rF, VF = uF - NF)), NF = AF
          }
        }(this, FF);
        let pF = (LF < 0 ? EF : UF) || EF || UF;
        return pF ? {
          tile: pF,
          offset: pF == EF ? VF : ZF
        } : null
      }
      coordsIn(FF, LF) {
        let yF = this.resolveInline(FF, LF, !0);
        return yF ? yF.tile.coordsIn(Math.max(0, yF.offset), LF) : function(FF) {
          let LF = FF.dom.lastChild;
          if (!LF) return FF.dom.getBoundingClientRect();
          let yF = oF(LF);
          return yF[yF.length - 1] || null
        }(this)
      }
      domIn(FF, LF) {
        let yF = this.resolveInline(FF, LF);
        if (yF) {
          let {
            tile: FF,
            offset: EF
          } = yF;
          if (this.dom.contains(FF.dom)) return FF.isText() ? new uL(FF.dom, Math.min(FF.dom.nodeValue.length, EF)) : FF.domPosFor(EF, 16 & FF.flags ? 1 : 32 & FF.flags ? -1 : LF);
          let VF = yF.tile.parent,
            UF = !1;
          for (let LF of VF.children) {
            if (UF) return new uL(LF.dom, 0);
            LF == yF.tile && (UF = !0)
          }
        }
        return new uL(this.dom, 0)
      }
    }

    function vy(FF, LF) {
      let yF = FF.coordsIn(0, 1),
        EF = LF.coordsIn(0, 1);
      return yF && EF && EF.top < yF.bottom
    }
    class Qy extends Cy {
      constructor(FF, LF) {
        super(FF), this.mark = LF
      }
      get domAttrs() {
        return this.mark.attrs
      }
      static of (FF, LF) {
        let yF = new Qy(LF || document.createElement(FF.tagName), FF);
        return LF || (yF.flags |= 4), yF
      }
    }
    class My extends Ay {
      constructor(FF, LF) {
        super(FF, LF.length), this.text = LF
      }
      sync(FF) {
        2 & this.flags || (super.sync(FF), this.dom.nodeValue != this.text && (FF && FF.node == this.dom && (FF.written = !0), this.dom.nodeValue = this.text))
      }
      isText() {
        return !0
      }
      toString() {
        return JSON.stringify(this.text)
      }
      coordsIn(FF, LF) {
        let yF = this.dom.nodeValue.length;
        FF > yF && (FF = yF);
        let EF = FF,
          VF = FF,
          UF = 0;
        0 == FF && LF < 0 || FF == yF && LF >= 0 ? RF.chrome || RF.gecko || (FF ? (EF--, UF = 1) : VF < yF && (VF++, UF = -1)) : LF < 0 ? EF-- : VF < yF && VF++;
        let ZF = EL(this.dom, EF, VF).getClientRects();
        if (!ZF.length) return null;
        let pF = ZF[(UF ? UF < 0 : LF >= 0) ? 0 : ZF.length - 1];
        return RF.safari && !UF && 0 == pF.width && (pF = Array.prototype.find.call(ZF, (FF => FF.width)) || pF), UF ? YF(pF, UF < 0) : pF || null
      }
      static of (FF, LF) {
        let yF = new My(LF || document.createTextNode(FF), FF);
        return LF || (yF.flags |= 2), yF
      }
    }
    class wy extends Ay {
      constructor(FF, LF, yF, EF) {
        super(FF, LF, EF), this.widget = yF
      }
      isWidget() {
        return !0
      }
      get isHidden() {
        return this.widget.isHidden
      }
      covers(FF) {
        return !(48 & this.flags) && (this.flags & (FF < 0 ? 64 : 128)) > 0
      }
      coordsIn(FF, LF) {
        return this.coordsInWidget(FF, LF, !1)
      }
      coordsInWidget(FF, LF, yF) {
        let EF = this.widget.coordsAt(this.dom, FF, LF);
        if (EF) return EF;
        if (yF) return YF(this.dom.getBoundingClientRect(), this.length ? 0 == FF : LF <= 0);
        {
          let LF = this.dom.getClientRects(),
            yF = null;
          if (!LF.length) return null;
          let EF = !!(16 & this.flags) || !(32 & this.flags) && FF > 0;
          for (let VF = EF ? LF.length - 1 : 0; yF = LF[VF], !(FF > 0 ? 0 == VF : VF == LF.length - 1 || yF.top < yF.bottom); VF += EF ? -1 : 1);
          return YF(yF, !EF)
        }
      }
      get overrideDOMText() {
        if (!this.length) return EF.H.empty;
        let {
          root: FF
        } = this;
        if (!FF) return EF.H.empty;
        let LF = this.posAtStart;
        return FF.view.state.doc.slice(LF, LF + this.length)
      }
      destroy() {
        super.destroy(), this.widget.destroy(this.dom)
      }
      static of (FF, LF, yF, EF, VF) {
        return VF || (VF = FF.toDOM(LF), FF.editable || (VF.contentEditable = "false")), new wy(VF, yF, FF, EF)
      }
    }
    class ay extends Ay {
      constructor(FF) {
        let LF = document.createElement("img");
        LF.className = "cm-widgetBuffer", LF.setAttribute("aria-hidden", "true"), super(LF, 0, FF)
      }
      get isHidden() {
        return !0
      }
      get overrideDOMText() {
        return EF.H.empty
      }
      coordsIn(FF) {
        return this.dom.getBoundingClientRect()
      }
    }
    class Ry {
      constructor(FF) {
        this.index = 0, this.beforeBreak = !1, this.parents = [], this.tile = FF
      }
      advance(FF, LF, yF) {
        let {
          tile: EF,
          index: VF,
          beforeBreak: UF,
          parents: ZF
        } = this;
        for (; FF || LF > 0;)
          if (EF.isComposite())
            if (UF) {
              if (!FF) break;
              yF && yF.break(), FF--, UF = !1
            } else if (VF == EF.children.length) {
          if (!FF && !ZF.length) break;
          yF && yF.leave(EF), UF = !!EF.breakAfter, ({
            tile: EF,
            index: VF
          } = ZF.pop()), VF++
        } else {
          let pF = EF.children[VF],
            uF = pF.breakAfter;
          !(LF > 0 ? pF.length <= FF : pF.length < FF) || yF && !1 === yF.skip(pF, 0, pF.length) && pF.isComposite ? (ZF.push({
            tile: EF,
            index: VF
          }), EF = pF, VF = 0, yF && pF.isComposite() && yF.enter(pF)) : (UF = !!uF, VF++, FF -= pF.length)
        } else if (VF == EF.length) UF = !!EF.breakAfter, ({
          tile: EF,
          index: VF
        } = ZF.pop()), VF++;
        else {
          if (!FF) break;
          {
            let LF = Math.min(FF, EF.length - VF);
            yF && yF.skip(EF, VF, VF + LF), FF -= LF, VF += LF
          }
        }
        return this.tile = EF, this.index = VF, this.beforeBreak = UF, this
      }
      get root() {
        return this.parents.length ? this.parents[0].tile : this.tile
      }
    }
    class qy {
      constructor(FF, LF, yF, EF) {
        this.from = FF, this.to = LF, this.wrapper = yF, this.rank = EF
      }
    }
    class gy {
      constructor(FF, LF, yF) {
        this.cache = FF, this.root = LF, this.blockWrappers = yF, this.curLine = null, this.lastBlock = null, this.afterWidget = null, this.pos = 0, this.wrappers = [], this.wrapperPos = 0
      }
      addText(FF, LF, yF, EF) {
        var VF;
        this.flushBuffer();
        let UF = this.ensureMarks(LF, yF),
          ZF = UF.lastChild;
        if (ZF && ZF.isText() && !(8 & ZF.flags) && ZF.length + FF.length < 512) {
          this.cache.reused.set(ZF, 2), (UF.children[UF.children.length - 1] = new My(ZF.dom, ZF.text + FF)).parent = UF
        } else UF.append(EF || My.of(FF, null === (VF = this.cache.find(My)) || void 0 === VF ? void 0 : VF.dom));
        this.pos += FF.length, this.afterWidget = null
      }
      addComposition(FF, LF) {
        let yF = this.curLine;
        yF.dom != LF.line.dom && (yF.setDOM(this.cache.reused.has(LF.line) ? Iy(LF.line.dom) : LF.line.dom), this.cache.reused.set(LF.line, 2));
        let EF = yF;
        for (let ZF = LF.marks.length - 1; ZF >= 0; ZF--) {
          let FF = LF.marks[ZF],
            yF = EF.lastChild;
          if (yF instanceof Qy && yF.mark.eq(FF.mark)) yF.dom != FF.dom && yF.setDOM(Iy(FF.dom)), EF = yF;
          else {
            if (this.cache.reused.get(FF)) {
              let LF = Ay.get(FF.dom);
              LF && LF.setDOM(Iy(FF.dom))
            }
            let LF = Qy.of(FF.mark, FF.dom);
            EF.append(LF), EF = LF
          }
          this.cache.reused.set(FF, 2)
        }
        let VF = Ay.get(FF.text);
        VF && this.cache.reused.set(VF, 2);
        let UF = new My(FF.text, FF.text.nodeValue);
        UF.flags |= 8, EF.append(UF)
      }
      addInlineWidget(FF, LF, yF) {
        let EF = this.afterWidget && 48 & FF.flags && (48 & this.afterWidget.flags) == (48 & FF.flags);
        EF || this.flushBuffer();
        let VF = this.ensureMarks(LF, yF);
        EF || 16 & FF.flags || VF.append(this.getBuffer(1)), VF.append(FF), this.pos += FF.length, this.afterWidget = FF
      }
      addMark(FF, LF, yF) {
        this.flushBuffer(), this.ensureMarks(LF, yF).append(FF), this.pos += FF.length, this.afterWidget = null
      }
      addBlockWidget(FF) {
        this.getBlockPos().append(FF), this.pos += FF.length, this.lastBlock = FF, this.endLine()
      }
      continueWidget(FF) {
        (this.afterWidget || this.lastBlock).length += FF, this.pos += FF
      }
      addLineStart(FF, LF) {
        var yF;
        FF || (FF = ny);
        let EF = by.start(FF, LF || (null === (yF = this.cache.find(by)) || void 0 === yF ? void 0 : yF.dom), !!LF);
        this.getBlockPos().append(this.lastBlock = this.curLine = EF)
      }
      addLine(FF) {
        this.getBlockPos().append(FF), this.pos += FF.length, this.lastBlock = FF, this.endLine()
      }
      addBreak() {
        this.lastBlock.flags |= 1, this.endLine(), this.pos++
      }
      addLineStartIfNotCovered(FF) {
        this.blockPosCovered() || this.addLineStart(FF)
      }
      ensureLine(FF) {
        this.curLine || this.addLineStart(FF)
      }
      ensureMarks(FF, LF) {
        var yF;
        let EF = this.curLine;
        for (let VF = FF.length - 1; VF >= 0; VF--) {
          let UF, ZF = FF[VF];
          if (LF > 0 && (UF = EF.lastChild) && UF instanceof Qy && UF.mark.eq(ZF)) EF = UF, LF--;
          else {
            let FF = Qy.of(ZF, null === (yF = this.cache.find(Qy, (FF => FF.mark.eq(ZF)))) || void 0 === yF ? void 0 : yF.dom);
            EF.append(FF), EF = FF, LF = 0
          }
        }
        return EF
      }
      endLine() {
        if (this.curLine) {
          this.flushBuffer();
          let FF = this.curLine.lastChild;
          FF && Py(this.curLine, !1) && ("BR" == FF.dom.nodeName || !FF.isWidget() || RF.ios && Py(this.curLine, !0)) || this.curLine.append(this.cache.findWidget(Wy, 0, 32) || new wy(Wy.toDOM(), 0, Wy, 32)), this.curLine = this.afterWidget = null
        }
      }
      updateBlockWrappers() {
        this.wrapperPos > this.pos + 1e4 && (this.blockWrappers.goto(this.pos), this.wrappers.length = 0);
        for (let FF = this.wrappers.length - 1; FF >= 0; FF--) this.wrappers[FF].to < this.pos && this.wrappers.splice(FF, 1);
        for (let FF = this.blockWrappers; FF.value && FF.from <= this.pos; FF.next())
          if (FF.to >= this.pos) {
            let LF = new qy(FF.from, FF.to, FF.value, FF.rank),
              yF = this.wrappers.length;
            for (; yF > 0 && (this.wrappers[yF - 1].rank - LF.rank || this.wrappers[yF - 1].to - LF.to) < 0;) yF--;
            this.wrappers.splice(yF, 0, LF)
          } this.wrapperPos = this.pos
      }
      getBlockPos() {
        var FF;
        this.updateBlockWrappers();
        let LF = this.root;
        for (let yF of this.wrappers) {
          let EF = LF.lastChild;
          if (yF.from < this.pos && EF instanceof ey && EF.wrapper.eq(yF.wrapper)) LF = EF;
          else {
            let EF = ey.of(yF.wrapper, null === (FF = this.cache.find(ey, (FF => FF.wrapper.eq(yF.wrapper)))) || void 0 === FF ? void 0 : FF.dom);
            LF.append(EF), LF = EF
          }
        }
        return LF
      }
      blockPosCovered() {
        let FF = this.lastBlock;
        return null != FF && !FF.breakAfter && (!FF.isWidget() || (160 & FF.flags) > 0)
      }
      getBuffer(FF) {
        let LF = 2 | (FF < 0 ? 16 : 32),
          yF = this.cache.find(ay, void 0, 1);
        return yF && (yF.flags = LF), yF || new ay(LF)
      }
      flushBuffer() {
        !this.afterWidget || 32 & this.afterWidget.flags || (this.afterWidget.parent.append(this.getBuffer(-1)), this.afterWidget = null)
      }
    }
    class fy {
      constructor(FF) {
        this.skipCount = 0, this.text = "", this.textOff = 0, this.cursor = FF.iter()
      }
      skip(FF) {
        this.textOff + FF <= this.text.length ? this.textOff += FF : (this.skipCount += FF - (this.text.length - this.textOff), this.text = "", this.textOff = 0)
      }
      next(FF) {
        if (this.textOff == this.text.length) {
          let {
            value: LF,
            lineBreak: yF,
            done: EF
          } = this.cursor.next(this.skipCount);
          if (this.skipCount = 0, EF) throw new Error("Ran out of text content when drawing inline views");
          this.text = LF;
          let VF = this.textOff = Math.min(FF, LF.length);
          return yF ? null : LF.slice(0, VF)
        }
        let LF = Math.min(this.text.length, this.textOff + FF),
          yF = this.text.slice(this.textOff, LF);
        return this.textOff = LF, yF
      }
    }
    const ty = [wy, by, My, Qy, ay, ey, Gy];
    for (let PZ = 0; PZ < ty.length; PZ++) ty[PZ].bucket = PZ;
    class Xy {
      constructor(FF) {
        this.view = FF, this.buckets = ty.map((() => [])), this.index = ty.map((() => 0)), this.reused = new Map
      }
      add(FF) {
        let LF = FF.constructor.bucket,
          yF = this.buckets[LF];
        yF.length < 6 ? yF.push(FF) : yF[this.index[LF] = (this.index[LF] + 1) % 6] = FF
      }
      find(FF, LF) {
        let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2,
          EF = FF.bucket,
          VF = this.buckets[EF],
          UF = this.index[EF];
        for (let ZF = VF.length - 1; ZF >= 0; ZF--) {
          let FF = (ZF + UF) % VF.length,
            pF = VF[FF];
          if ((!LF || LF(pF)) && !this.reused.has(pF)) return VF.splice(FF, 1), FF < UF && this.index[EF]--, this.reused.set(pF, yF), pF
        }
        return null
      }
      findWidget(FF, LF, yF) {
        let EF = this.buckets[0];
        if (EF.length)
          for (let VF = 0, UF = 0;; VF++) {
            if (VF == EF.length) {
              if (UF) return null;
              UF = 1, VF = 0
            }
            let ZF = EF[VF];
            if (!this.reused.has(ZF) && (0 == UF ? ZF.widget.compare(FF) : ZF.widget.constructor == FF.constructor && FF.updateDOM(ZF.dom, this.view, ZF.widget))) return EF.splice(VF, 1), VF < this.index[0] && this.index[0]--, ZF.widget == FF && ZF.length == LF && (497 & ZF.flags) == yF ? (this.reused.set(ZF, 1), ZF) : (this.reused.set(ZF, 2), new wy(ZF.dom, LF, FF, -498 & ZF.flags | yF))
          }
      }
      reuse(FF) {
        return this.reused.set(FF, 1), FF
      }
      maybeReuse(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        if (!this.reused.has(FF)) return this.reused.set(FF, LF), FF.dom
      }
      clear() {
        for (let FF = 0; FF < this.buckets.length; FF++) this.buckets[FF].length = this.index[FF] = 0
      }
    }
    class ky {
      constructor(FF, LF, yF, VF, UF) {
        this.view = FF, this.ny = VF, this.disallowBlockEffectsFor = UF, this.openWidget = !1, this.openMarks = 0, this.cache = new Xy(FF), this.text = new fy(FF.state.doc), this.builder = new gy(this.cache, new Gy(FF, FF.contentDOM), EF.u.iter(yF)), this.cache.reused.set(LF, 2), this.old = new Ry(LF), this.reuseWalker = {
          skip: (FF, LF, yF) => {
            if (this.cache.add(FF), FF.isComposite()) return !1
          },
          enter: FF => this.cache.add(FF),
          leave: () => {},
          break: () => {}
        }
      }
      run(FF, LF) {
        let yF = LF && this.getCompositionContext(LF.text);
        for (let EF = 0, VF = 0, UF = 0;;) {
          let ZF = UF < FF.length ? FF[UF++] : null,
            pF = ZF ? ZF.fromA : this.old.root.length;
          if (pF > EF) {
            let FF = pF - EF;
            this.preserve(FF, !UF, !ZF), EF = pF, VF += FF
          }
          if (!ZF) break;
          LF && ZF.fromA <= LF.range.fromA && ZF.toA >= LF.range.toA ? (this.forward(ZF.fromA, LF.range.fromA, LF.range.fromA < LF.range.toA ? 1 : -1), this.emit(VF, LF.range.fromB), this.cache.clear(), this.builder.addComposition(LF, yF), this.text.skip(LF.range.toB - LF.range.fromB), this.forward(LF.range.fromA, ZF.toA), this.emit(LF.range.toB, ZF.toB)) : (this.forward(ZF.fromA, ZF.toA), this.emit(VF, ZF.toB)), VF = ZF.toB, EF = ZF.toA
        }
        return this.builder.curLine && this.builder.endLine(), this.builder.root
      }
      preserve(FF, LF, yF) {
        let EF = function(FF) {
            let LF = [];
            for (let yF = FF.parents.length; yF > 1; yF--) {
              let EF = yF == FF.parents.length ? FF.tile : FF.parents[yF].tile;
              EF instanceof Qy && LF.push(EF.mark)
            }
            return LF
          }(this.old),
          VF = this.openMarks;
        this.old.advance(FF, yF ? 1 : -1, {
          skip: (FF, LF, yF) => {
            if (FF.isWidget())
              if (this.openWidget) this.builder.continueWidget(yF - LF);
              else {
                let UF = yF > 0 || LF < FF.length ? wy.of(FF.widget, this.view, yF - LF, 496 & FF.flags, this.cache.maybeReuse(FF)) : this.cache.reuse(FF);
                256 & UF.flags ? (UF.flags &= -2, this.builder.addBlockWidget(UF)) : (this.builder.ensureLine(null), this.builder.addInlineWidget(UF, EF, VF), VF = EF.length)
              }
            else if (FF.isText()) this.builder.ensureLine(null), LF || yF != FF.length || this.cache.reused.has(FF) ? (this.cache.add(FF), this.builder.addText(FF.text.slice(LF, yF), EF, VF)) : this.builder.addText(FF.text, EF, VF, this.cache.reuse(FF)), VF = EF.length;
            else if (FF.isLine()) FF.flags &= -2, this.cache.reused.set(FF, 1), this.builder.addLine(FF);
            else if (FF instanceof ay) this.cache.add(FF);
            else {
              if (!(FF instanceof Qy)) return !1;
              this.builder.ensureLine(null), this.builder.addMark(FF, EF, VF), this.cache.reused.set(FF, 1), VF = EF.length
            }
            this.openWidget = !1
          },
          enter: FF => {
            FF.isLine() ? this.builder.addLineStart(FF.attrs, this.cache.maybeReuse(FF)) : (this.cache.add(FF), FF instanceof Qy && EF.unshift(FF.mark)), this.openWidget = !1
          },
          leave: FF => {
            FF.isLine() ? EF.length && (EF.length = VF = 0) : FF instanceof Qy && (EF.shift(), VF = Math.min(VF, EF.length))
          },
          break: () => {
            this.builder.addBreak(), this.openWidget = !1
          }
        }), this.text.skip(FF)
      }
      emit(FF, LF) {
        let yF = null,
          VF = this.builder,
          UF = 0,
          ZF = EF.u.spans(this.ny, FF, LF, {
            point: (FF, LF, EF, ZF, pF, uF) => {
              if (EF instanceof WF) {
                if (this.disallowBlockEffectsFor[uF]) {
                  if (EF.block) throw new RangeError("Block decorations may not be specified via plugins");
                  if (LF > this.view.state.doc.lineAt(FF).to) throw new RangeError("Decorations that replace line breaks may not be specified via plugins")
                }
                if (UF = ZF.length, pF > ZF.length) VF.continueWidget(LF - FF);
                else {
                  let UF = EF.widget || (EF.block ? Dy.block : Dy.inline),
                    uF = function(FF) {
                      let LF = FF.isReplace ? (FF.startSide < 0 ? 64 : 0) | (FF.endSide > 0 ? 128 : 0) : FF.startSide > 0 ? 32 : 16;
                      FF.block && (LF |= 256);
                      return LF
                    }(EF),
                    HF = this.cache.findWidget(UF, LF - FF, uF) || wy.of(UF, this.view, LF - FF, uF);
                  EF.block ? (EF.startSide > 0 && VF.addLineStartIfNotCovered(yF), VF.addBlockWidget(HF)) : (VF.ensureLine(yF), VF.addInlineWidget(HF, ZF, pF))
                }
                yF = null
              } else yF = function(FF, LF) {
                let yF = LF.spec.attributes,
                  EF = LF.spec.class;
                if (!yF && !EF) return FF;
                FF || (FF = {
                  class: "cm-line"
                });
                yF && qF(yF, FF);
                EF && (FF.class += " " + EF);
                return FF
              }(yF, EF);
              LF > FF && this.text.skip(LF - FF)
            },
            span: (FF, LF, EF, UF) => {
              for (let ZF = FF; ZF < LF;) {
                let pF = this.text.next(Math.min(512, LF - ZF));
                null == pF ? (VF.addLineStartIfNotCovered(yF), VF.addBreak(), ZF++) : (VF.ensureLine(yF), VF.addText(pF, EF, ZF == FF ? UF : EF.length), ZF += pF.length), yF = null
              }
            }
          });
        VF.addLineStartIfNotCovered(yF), this.openWidget = ZF > UF, this.openMarks = ZF
      }
      forward(FF, LF) {
        let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        LF - FF <= 10 ? this.old.advance(LF - FF, yF, this.reuseWalker) : (this.old.advance(5, -1, this.reuseWalker), this.old.advance(LF - FF - 10, -1), this.old.advance(5, yF, this.reuseWalker))
      }
      getCompositionContext(FF) {
        let LF = [],
          yF = null;
        for (let EF = FF.parentNode;; EF = EF.parentNode) {
          let FF = Ay.get(EF);
          if (EF == this.view.contentDOM) break;
          FF instanceof Qy ? LF.push(FF) : (null === FF || void 0 === FF ? void 0 : FF.isLine()) ? yF = FF : FF instanceof ey || ("DIV" != EF.nodeName || yF || EF == this.view.contentDOM ? yF || LF.push(Qy.of(new IF({
            tagName: EF.nodeName.toLowerCase(),
            attributes: XF(EF)
          }), EF)) : yF = new by(EF, ny))
        }
        return {
          line: yF,
          marks: LF
        }
      }
    }

    function Py(FF, LF) {
      let yF = FF => {
        for (let EF of FF.children)
          if ((LF ? EF.isText() : EF.length) || yF(EF)) return !0;
        return !1
      };
      return yF(FF)
    }
    const ny = {
      class: "cm-line"
    };

    function Iy(FF) {
      let LF = Ay.get(FF);
      return LF && LF.setDOM(FF.cloneNode()), FF
    }
    class Dy extends kF {
      constructor(FF) {
        super(), this.tag = FF
      }
      eq(FF) {
        return FF.tag == this.tag
      }
      toDOM() {
        return document.createElement(this.tag)
      }
      updateDOM(FF) {
        return FF.nodeName.toLowerCase() == this.tag
      }
      get isHidden() {
        return !0
      }
    }
    Dy.inline = new Dy("span"), Dy.block = new Dy("div");
    const Wy = new class extends kF {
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
    class Ky {
      constructor(FF) {
        this.view = FF, this.ny = [], this.blockWrappers = [], this.dynamicDecorationMap = [!1], this.domChanged = null, this.hasComposition = null, this.editContextFormatting = nF.none, this.lastCompositionAfterCursor = !1, this.minWidth = 0, this.minWidthFrom = 0, this.minWidthTo = 0, this.impreciseAnchor = null, this.impreciseHead = null, this.forceSelection = !1, this.lastUpdate = Date.now(), this.updateDeco(), this.tile = new Gy(FF, FF.contentDOM), this.updateInner([new Hy(0, 0, 0, FF.state.doc.length)], null)
      }
      update(FF) {
        var LF;
        let yF = FF.changedRanges;
        this.minWidth > 0 && yF.length && (yF.every((FF => {
          let {
            fromA: LF,
            toA: yF
          } = FF;
          return yF < this.minWidthFrom || LF > this.minWidthTo
        })) ? (this.minWidthFrom = FF.changes.mapPos(this.minWidthFrom, 1), this.minWidthTo = FF.changes.mapPos(this.minWidthTo, 1)) : this.minWidth = this.minWidthFrom = this.minWidthTo = 0), this.updateEditContextFormatting(FF);
        let VF = -1;
        this.view.inputState.composing >= 0 && !this.view.observer.editContext && ((null === (LF = this.domChanged) || void 0 === LF ? void 0 : LF.newSel) ? VF = this.domChanged.newSel.head : function(FF, LF) {
          let yF = !1;
          LF && FF.iterChangedRanges(((FF, EF) => {
            FF < LF.to && EF > LF.from && (yF = !0)
          }));
          return yF
        }(FF.changes, this.hasComposition) || FF.selectionSet || (VF = FF.state.selection.main.head));
        let UF = VF > -1 ? function(FF, LF, yF) {
          let EF = my(FF, yF);
          if (!EF) return null;
          let {
            node: VF,
            from: UF,
            to: ZF
          } = EF, pF = VF.nodeValue;
          if (/[\n\r]/.test(pF)) return null;
          if (FF.state.doc.sliceString(EF.from, EF.to) != pF) return null;
          let uF = LF.invertedDesc;
          return {
            range: new Hy(uF.mapPos(UF), uF.mapPos(ZF), UF, ZF),
            text: VF
          }
        }(this.view, FF.changes, VF) : null;
        if (this.domChanged = null, this.hasComposition) {
          let {
            from: LF,
            to: EF
          } = this.hasComposition;
          yF = new Hy(LF, EF, FF.changes.mapPos(LF, -1), FF.changes.mapPos(EF, 1)).addToSet(yF.slice())
        }
        this.hasComposition = UF ? {
          from: UF.range.fromB,
          to: UF.range.toB
        } : null, (RF.ie || RF.chrome) && !UF && FF && FF.state.doc.lines != FF.startState.doc.lines && (this.forceSelection = !0);
        let ZF = this.ny,
          pF = this.blockWrappers;
        this.updateDeco();
        let uF = function(FF, LF, yF) {
          let VF = new hy;
          return EF.u.compare(FF, LF, yF, VF), VF.changes
        }(ZF, this.ny, FF.changes);
        uF.length && (yF = Hy.extendWithRanges(yF, uF));
        let HF = function(FF, LF, yF) {
          let VF = new zy;
          return EF.u.compare(FF, LF, yF, VF), VF.changes
        }(pF, this.blockWrappers, FF.changes);
        return HF.length && (yF = Hy.extendWithRanges(yF, HF)), UF && !yF.some((FF => FF.fromA <= UF.range.fromA && FF.toA >= UF.range.toA)) && (yF = UF.range.addToSet(yF.slice())), !(2 & this.tile.flags && 0 == yF.length) && (this.updateInner(yF, UF), FF.transactions.length && (this.lastUpdate = Date.now()), !0)
      }
      updateInner(FF, LF) {
        this.view.viewState.mustMeasureContent = !0;
        let {
          observer: yF
        } = this.view;
        yF.ignore((() => {
          if (LF || FF.length) {
            let yF = this.tile,
              EF = new ky(this.view, yF, this.blockWrappers, this.ny, this.dynamicDecorationMap);
            LF && Ay.get(LF.text) && EF.cache.reused.set(Ay.get(LF.text), 2), this.tile = EF.run(FF, LF), cy(yF, EF.cache.reused)
          }
          this.tile.dom.style.height = this.view.viewState.contentHeight / this.view.scaleY + "px", this.tile.dom.style.flexBasis = this.minWidth ? this.minWidth + "px" : "";
          let EF = RF.chrome || RF.ios ? {
            node: yF.selectionRange.focusNode,
            written: !1
          } : void 0;
          this.tile.sync(EF), !EF || !EF.written && yF.selectionRange.focusNode == EF.node && this.tile.dom.contains(EF.node) || (this.forceSelection = !0), this.tile.dom.style.height = ""
        }));
        let EF = [];
        if (this.view.viewport.from || this.view.viewport.to < this.view.state.doc.length)
          for (let VF of this.tile.children) VF.isWidget() && VF.widget instanceof By && EF.push(VF.dom);
        yF.updateGaps(EF)
      }
      updateEditContextFormatting(FF) {
        this.editContextFormatting = this.editContextFormatting.map(FF.changes);
        for (let LF of FF.transactions)
          for (let FF of LF.effects) FF.is(SL) && (this.editContextFormatting = FF.value)
      }
      updateSelection() {
        let FF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this.view.observer.selectionRange.focusNode || this.view.observer.readSelectionRange();
        let {
          dom: LF
        } = this.tile, yF = this.view.root.activeElement, EF = yF == LF, VF = !EF && !(this.view.state.facet(OL) || LF.tabIndex > -1) && BF(LF, this.view.observer.selectionRange) && !(yF && LF.contains(yF));
        if (!(EF || FF || VF)) return;
        let UF = this.forceSelection;
        this.forceSelection = !1;
        let ZF, pF, uF = this.view.state.selection.main;
        if (uF.empty ? pF = ZF = this.inlineDOMNearPos(uF.anchor, uF.assoc || 1) : (pF = this.inlineDOMNearPos(uF.head, uF.head == uF.from ? 1 : -1), ZF = this.inlineDOMNearPos(uF.anchor, uF.anchor == uF.from ? 1 : -1)), RF.gecko && uF.empty && !this.hasComposition && (1 == (HF = ZF).node.nodeType && HF.node.firstChild && (0 == HF.offset || "false" == HF.node.childNodes[HF.offset - 1].contentEditable) && (HF.offset == HF.node.childNodes.length || "false" == HF.node.childNodes[HF.offset].contentEditable))) {
          let FF = document.createTextNode("");
          this.view.observer.ignore((() => ZF.node.insertBefore(FF, ZF.node.childNodes[ZF.offset] || null))), ZF = pF = new uL(FF, 0), UF = !0
        }
        var HF;
        let NF = this.view.observer.selectionRange;
        !UF && NF.focusNode && (sF(ZF.node, ZF.offset, NF.anchorNode, NF.anchorOffset) && sF(pF.node, pF.offset, NF.focusNode, NF.focusOffset) || this.suppressWidgetCursorChange(NF, uF)) || (this.view.observer.ignore((() => {
          RF.android && RF.chrome && LF.contains(NF.focusNode) && function(FF, LF) {
            for (let yF = FF; yF && yF != LF; yF = yF.assignedSlot || yF.parentNode)
              if (1 == yF.nodeType && "false" == yF.contentEditable) return !0;
            return !1
          }(NF.focusNode, LF) && (LF.blur(), LF.focus({
            preventScroll: !0
          }));
          let FF = hF(this.view.root);
          if (FF)
            if (uF.empty) {
              if (RF.gecko) {
                let FF = (EF = ZF.node, UF = ZF.offset, 1 != EF.nodeType ? 0 : (UF && "false" == EF.childNodes[UF - 1].contentEditable ? 1 : 0) | (UF < EF.childNodes.length && "false" == EF.childNodes[UF].contentEditable ? 2 : 0));
                if (FF && 3 != FF) {
                  let LF = (1 == FF ? ZL : pL)(ZF.node, ZF.offset);
                  LF && (ZF = new uL(LF.node, LF.offset))
                }
              }
              FF.collapse(ZF.node, ZF.offset), null != uF.bidiLevel && void 0 !== FF.caretBidiLevel && (FF.caretBidiLevel = uF.bidiLevel)
            } else if (FF.extend) {
            FF.collapse(ZF.node, ZF.offset);
            try {
              FF.extend(pF.node, pF.offset)
            } catch (HF) {}
          } else {
            let LF = document.createRange();
            uF.anchor > uF.head && ([ZF, pF] = [pF, ZF]), LF.setEnd(pF.node, pF.offset), LF.setStart(ZF.node, ZF.offset), FF.removeAllRanges(), FF.addRange(LF)
          } else;
          var EF, UF;
          VF && this.view.root.activeElement == LF && (LF.blur(), yF && yF.focus())
        })), this.view.observer.setSelectionRange(ZF, pF)), this.impreciseAnchor = ZF.precise ? null : new uL(NF.anchorNode, NF.anchorOffset), this.impreciseHead = pF.precise ? null : new uL(NF.focusNode, NF.focusOffset)
      }
      suppressWidgetCursorChange(FF, LF) {
        return this.hasComposition && LF.empty && sF(FF.focusNode, FF.focusOffset, FF.anchorNode, FF.anchorOffset) && this.posFromDOM(FF.focusNode, FF.focusOffset) == LF.head
      }
      enforceCursorAssoc() {
        if (this.hasComposition) return;
        let {
          view: FF
        } = this, LF = FF.state.selection.main, yF = hF(FF.root), {
          anchorNode: EF,
          anchorOffset: VF
        } = FF.observer.selectionRange;
        if (!yF || !LF.empty || !LF.assoc || !yF.modify) return;
        let UF = this.lineAt(LF.head, LF.assoc);
        if (!UF) return;
        let ZF = UF.posAtStart;
        if (LF.head == ZF || LF.head == ZF + UF.length) return;
        let pF = this.coordsAt(LF.head, -1),
          uF = this.coordsAt(LF.head, 1);
        if (!pF || !uF || pF.bottom > uF.top) return;
        let HF = this.domAtPos(LF.head + LF.assoc, LF.assoc);
        yF.collapse(HF.node, HF.offset), yF.modify("move", LF.assoc < 0 ? "forward" : "backward", "lineboundary"), FF.observer.readSelectionRange();
        let NF = FF.observer.selectionRange;
        FF.docView.posFromDOM(NF.anchorNode, NF.anchorOffset) != LF.from && yF.collapse(EF, VF)
      }
      posFromDOM(FF, LF) {
        let yF = this.tile.nearest(FF);
        if (!yF) return 2 & this.tile.dom.compareDocumentPosition(FF) ? 0 : this.view.state.doc.length;
        let EF = yF.posAtStart;
        if (!yF.isComposite()) return yF.isText() ? FF == yF.dom ? EF + LF : EF + (LF ? yF.length : 0) : EF;
        {
          let VF;
          if (FF == yF.dom) VF = yF.dom.childNodes[LF];
          else {
            let EF = 0 == jF(FF) ? 0 : 0 == LF ? -1 : 1;
            for (;;) {
              let LF = FF.parentNode;
              if (LF == yF.dom) break;
              0 == EF && LF.firstChild != LF.lastChild && (EF = FF == LF.firstChild ? -1 : 1), FF = LF
            }
            VF = EF < 0 ? FF : FF.nextSibling
          }
          if (VF == yF.dom.firstChild) return EF;
          for (; VF && !Ay.get(VF);) VF = VF.nextSibling;
          if (!VF) return EF + yF.length;
          for (let FF = 0, LF = EF;; FF++) {
            let EF = yF.children[FF];
            if (EF.dom == VF) return LF;
            LF += EF.length + EF.breakAfter
          }
        }
      }
      domAtPos(FF, LF) {
        let {
          tile: yF,
          offset: EF
        } = this.tile.resolveBlock(FF, LF);
        return yF.isWidget() ? yF.domPosFor(FF, LF) : yF.domIn(EF, LF)
      }
      inlineDOMNearPos(FF, LF) {
        let yF, EF, VF = -1,
          UF = !1,
          ZF = -1,
          pF = !1;
        return this.tile.blockTiles(((LF, uF) => {
          if (LF.isWidget()) {
            if (32 & LF.flags && uF >= FF) return !0;
            16 & LF.flags && (UF = !0)
          } else {
            let HF = uF + LF.length;
            if (uF <= FF && (yF = LF, VF = FF - uF, UF = HF < FF), HF >= FF && !EF && (EF = LF, ZF = FF - uF, pF = uF > FF), uF > FF && EF) return !0
          }
        })), yF || EF ? (UF && EF ? yF = null : pF && yF && (EF = null), yF && LF < 0 || !EF ? yF.domIn(VF, LF) : EF.domIn(ZF, LF)) : this.domAtPos(FF, LF)
      }
      coordsAt(FF, LF) {
        let {
          tile: yF,
          offset: EF
        } = this.tile.resolveBlock(FF, LF);
        return yF.isWidget() ? yF.widget instanceof By ? null : yF.coordsInWidget(EF, LF, !0) : yF.coordsIn(EF, LF)
      }
      lineAt(FF, LF) {
        let {
          tile: yF
        } = this.tile.resolveBlock(FF, LF);
        return yF.isLine() ? yF : null
      }
      coordsForChar(FF) {
        let {
          tile: LF,
          offset: yF
        } = this.tile.resolveBlock(FF, 1);
        if (!LF.isLine()) return null;
        return function FF(LF, yF) {
          if (LF.isComposite())
            for (let EF of LF.children) {
              if (EF.length >= yF) {
                let LF = FF(EF, yF);
                if (LF) return LF
              }
              if ((yF -= EF.length) < 0) break
            } else if (LF.isText() && yF < LF.length) {
              let FF = (0, EF.Y)(LF.text, yF);
              if (FF == yF) return null;
              let VF = EL(LF.dom, yF, FF).getClientRects();
              for (let LF = 0; LF < VF.length; LF++) {
                let FF = VF[LF];
                if (LF == VF.length - 1 || FF.top < FF.bottom && FF.left < FF.right) return FF
              }
            } return null
        }(LF, yF)
      }
      measureVisibleLineHeights(FF) {
        let LF = [],
          {
            from: yF,
            to: EF
          } = FF,
          VF = this.view.contentDOM.clientWidth,
          UF = VF > Math.max(this.view.scrollDOM.clientWidth, this.minWidth) + 1,
          ZF = -1,
          pF = this.view.textDirection == HL.LTR,
          uF = 0,
          HF = (FF, NF, rF) => {
            for (let AF = 0; AF < FF.children.length && !(NF > EF); AF++) {
              let EF = FF.children[AF],
                CF = NF + EF.length,
                JF = EF.dom.getBoundingClientRect(),
                {
                  height: GF
                } = JF;
              if (rF && !AF && (uF += JF.top - rF.top), EF instanceof ey) CF > yF && HF(EF, NF, JF);
              else if (NF >= yF && (uF > 0 && LF.push(-uF), LF.push(GF + uF), uF = 0, UF)) {
                let FF = EF.dom.lastChild,
                  LF = FF ? oF(FF) : [];
                if (LF.length) {
                  let FF = LF[LF.length - 1],
                    yF = pF ? FF.right - JF.left : JF.right - FF.left;
                  yF > ZF && (ZF = yF, this.minWidth = VF, this.minWidthFrom = NF, this.minWidthTo = CF)
                }
              }
              rF && AF == FF.children.length - 1 && (uF += rF.bottom - JF.bottom), NF = CF + EF.breakAfter
            }
          };
        return HF(this.tile, 0, null), LF
      }
      textDirectionAt(FF) {
        let {
          tile: LF
        } = this.tile.resolveBlock(FF, 1);
        return "rtl" == getComputedStyle(LF.dom).direction ? HL.RTL : HL.LTR
      }
      measureTextSize() {
        let FF = this.tile.blockTiles((FF => {
          if (FF.isLine() && FF.children.length && FF.length <= 20) {
            let LF, yF = 0;
            for (let EF of FF.children) {
              if (!EF.isText() || /[^ -~]/.test(EF.text)) return;
              let FF = oF(EF.dom);
              if (1 != FF.length) return;
              yF += FF[0].width, LF = FF[0].height
            }
            if (yF) return {
              lineHeight: FF.dom.getBoundingClientRect().height,
              charWidth: yF / FF.length,
              textHeight: LF
            }
          }
        }));
        if (FF) return FF;
        let LF, yF, EF, VF = document.createElement("div");
        return VF.className = "cm-line", VF.style.width = "99999px", VF.style.position = "absolute", VF.textContent = "abc def ghi jkl mno pqr stu", this.view.observer.ignore((() => {
          this.tile.dom.appendChild(VF);
          let FF = oF(VF.firstChild)[0];
          LF = VF.getBoundingClientRect().height, yF = FF && FF.width ? FF.width / 27 : 7, EF = FF && FF.height ? FF.height : LF, VF.remove()
        })), {
          lineHeight: LF,
          charWidth: yF,
          textHeight: EF
        }
      }
      computeBlockGapDeco() {
        let FF = [],
          LF = this.view.viewState;
        for (let yF = 0, EF = 0;; EF++) {
          let VF = EF == LF.viewports.length ? null : LF.viewports[EF],
            UF = VF ? VF.from - 1 : this.view.state.doc.length;
          if (UF > yF) {
            let EF = (LF.lineBlockAt(UF).bottom - LF.lineBlockAt(yF).top) / this.view.scaleY;
            FF.push(nF.replace({
              widget: new By(EF),
              block: !0,
              inclusive: !0,
              isBlockGap: !0
            }).range(yF, UF))
          }
          if (!VF) break;
          yF = VF.to + 1
        }
        return nF.set(FF)
      }
      updateDeco() {
        let FF = 1,
          LF = this.view.state.facet(Fy).map((LF => (this.dynamicDecorationMap[FF++] = "function" == typeof LF) ? LF(this.view) : LF)),
          yF = !1,
          VF = this.view.state.facet(yy).map(((FF, LF) => {
            let EF = "function" == typeof FF;
            return EF && (yF = !0), EF ? FF(this.view) : FF
          }));
        for (VF.length && (this.dynamicDecorationMap[FF++] = yF, LF.push(EF.u.join(VF))), this.ny = [this.editContextFormatting, ...LF, this.computeBlockGapDeco(), this.view.viewState.lineGapDeco]; FF < this.ny.length;) this.dynamicDecorationMap[FF++] = !1;
        this.blockWrappers = this.view.state.facet(Ly).map((FF => "function" == typeof FF ? FF(this.view) : FF))
      }
      scrollIntoView(FF) {
        var LF;
        if (FF.isSnapshot) {
          let LF = this.view.viewState.lineBlockAt(FF.range.head);
          return this.view.scrollDOM.scrollTop = LF.top - FF.yMargin, void(this.view.scrollDOM.scrollLeft = FF.xMargin)
        }
        for (let NF of this.view.state.facet(BL)) try {
          if (NF(this.view, FF.range, FF)) return !0
        } catch (HF) {
          lL(this.view.state, HF, "scroll handler")
        }
        let yF, {
            range: EF
          } = FF,
          VF = this.coordsAt(EF.head, null !== (LF = EF.assoc) && void 0 !== LF ? LF : EF.empty ? 0 : EF.head > EF.anchor ? -1 : 1);
        if (!VF) return;
        !EF.empty && (yF = this.coordsAt(EF.anchor, EF.anchor > EF.head ? -1 : 1)) && (VF = {
          left: Math.min(VF.left, yF.left),
          top: Math.min(VF.top, yF.top),
          right: Math.max(VF.right, yF.right),
          bottom: Math.max(VF.bottom, yF.bottom)
        });
        let UF = py(this.view),
          ZF = {
            left: VF.left - UF.left,
            top: VF.top - UF.top,
            right: VF.right + UF.right,
            bottom: VF.bottom + UF.bottom
          },
          {
            offsetWidth: pF,
            offsetHeight: uF
          } = this.view.scrollDOM;
        if (function(FF, LF, yF, EF, VF, UF, ZF, pF) {
            let uF = FF.ownerDocument,
              HF = uF.defaultView || window;
            for (let NF = FF, rF = !1; NF && !rF;)
              if (1 == NF.nodeType) {
                let FF, AF = NF == uF.body,
                  CF = 1,
                  JF = 1;
                if (AF) FF = xF(HF);
                else {
                  if (/^(fixed|sticky)$/.test(getComputedStyle(NF).position) && (rF = !0), NF.scrollHeight <= NF.clientHeight && NF.scrollWidth <= NF.clientWidth) {
                    NF = NF.assignedSlot || NF.parentNode;
                    continue
                  }
                  let LF = NF.getBoundingClientRect();
                  ({
                    scaleX: CF,
                    scaleY: JF
                  } = TF(NF, LF)), FF = {
                    left: LF.left,
                    right: LF.left + NF.clientWidth * CF,
                    top: LF.top,
                    bottom: LF.top + NF.clientHeight * JF
                  }
                }
                let GF = 0,
                  eF = 0;
                if ("nearest" == VF) LF.top < FF.top + ZF ? (eF = LF.top - (FF.top + ZF), yF > 0 && LF.bottom > FF.bottom + eF && (eF = LF.bottom - FF.bottom + ZF)) : LF.bottom > FF.bottom - ZF && (eF = LF.bottom - FF.bottom + ZF, yF < 0 && LF.top - eF < FF.top && (eF = LF.top - (FF.top + ZF)));
                else {
                  let EF = LF.bottom - LF.top,
                    UF = FF.bottom - FF.top;
                  eF = ("center" == VF && EF <= UF ? LF.top + EF / 2 - UF / 2 : "start" == VF || "center" == VF && yF < 0 ? LF.top - ZF : LF.bottom - UF + ZF) - FF.top
                }
                if ("nearest" == EF ? LF.left < FF.left + UF ? (GF = LF.left - (FF.left + UF), yF > 0 && LF.right > FF.right + GF && (GF = LF.right - FF.right + UF)) : LF.right > FF.right - UF && (GF = LF.right - FF.right + UF, yF < 0 && LF.left < FF.left + GF && (GF = LF.left - (FF.left + UF))) : GF = ("center" == EF ? LF.left + (LF.right - LF.left) / 2 - (FF.right - FF.left) / 2 : "start" == EF == pF ? LF.left - UF : LF.right - (FF.right - FF.left) + UF) - FF.left, GF || eF)
                  if (AF) HF.scrollBy(GF, eF);
                  else {
                    let FF = 0,
                      yF = 0;
                    if (eF) {
                      let FF = NF.scrollTop;
                      NF.scrollTop += eF / JF, yF = (NF.scrollTop - FF) * JF
                    }
                    if (GF) {
                      let LF = NF.scrollLeft;
                      NF.scrollLeft += GF / CF, FF = (NF.scrollLeft - LF) * CF
                    }
                    LF = {
                      left: LF.left - FF,
                      top: LF.top - yF,
                      right: LF.right - FF,
                      bottom: LF.bottom - yF
                    }, FF && Math.abs(FF - GF) < 1 && (EF = "nearest"), yF && Math.abs(yF - eF) < 1 && (VF = "nearest")
                  } if (AF) break;
                (LF.top < FF.top || LF.bottom > FF.bottom || LF.left < FF.left || LF.right > FF.right) && (LF = {
                  left: Math.max(LF.left, FF.left),
                  right: Math.min(LF.right, FF.right),
                  top: Math.max(LF.top, FF.top),
                  bottom: Math.min(LF.bottom, FF.bottom)
                }), NF = NF.assignedSlot || NF.parentNode
              } else {
                if (11 != NF.nodeType) break;
                NF = NF.host
              }
          }(this.view.scrollDOM, ZF, EF.head < EF.anchor ? -1 : 1, FF.x, FF.y, Math.max(Math.min(FF.xMargin, pF), -pF), Math.max(Math.min(FF.yMargin, uF), -uF), this.view.textDirection == HL.LTR), window.visualViewport && window.innerHeight - window.visualViewport.height > 1 && (VF.top > window.pageYOffset + window.visualViewport.offsetTop + window.visualViewport.height || VF.bottom < window.pageYOffset + window.visualViewport.offsetTop)) {
          let FF = this.view.docView.lineAt(EF.head, 1);
          FF && FF.dom.scrollIntoView({
            block: "nearest"
          })
        }
      }
      lineHasWidget(FF) {
        let LF = FF => FF.isWidget() || FF.children.some(LF);
        return LF(this.tile.resolveBlock(FF, 1).tile)
      }
      destroy() {
        cy(this.tile)
      }
    }

    function cy(FF, LF) {
      let yF = null === LF || void 0 === LF ? void 0 : LF.get(FF);
      if (1 != yF) {
        null == yF && FF.destroy();
        for (let yF of FF.children) cy(yF, LF)
      }
    }

    function my(FF, LF) {
      let yF = FF.observer.selectionRange;
      if (!yF.focusNode) return null;
      let EF = ZL(yF.focusNode, yF.focusOffset),
        VF = pL(yF.focusNode, yF.focusOffset),
        UF = EF || VF;
      if (VF && EF && VF.node != EF.node) {
        let LF = Ay.get(VF.node);
        if (!LF || LF.isText() && LF.text != VF.node.nodeValue) UF = VF;
        else if (FF.docView.lastCompositionAfterCursor) {
          let FF = Ay.get(EF.node);
          !FF || FF.isText() && FF.text != EF.node.nodeValue || (UF = VF)
        }
      }
      if (FF.docView.lastCompositionAfterCursor = UF != EF, !UF) return null;
      let ZF = LF - UF.offset;
      return {
        from: ZF,
        to: ZF + UF.node.nodeValue.length,
        node: UF.node
      }
    }
    let hy = class {
      constructor() {
        this.changes = []
      }
      compareRange(FF, LF) {
        cF(FF, LF, this.changes)
      }
      comparePoint(FF, LF) {
        cF(FF, LF, this.changes)
      }
      boundChange(FF) {
        cF(FF, FF, this.changes)
      }
    };
    class zy {
      constructor() {
        this.changes = []
      }
      compareRange(FF, LF) {
        cF(FF, LF, this.changes)
      }
      comparePoint() {}
      boundChange(FF) {
        cF(FF, FF, this.changes)
      }
    }
    class By extends kF {
      constructor(FF) {
        super(), this.height = FF
      }
      toDOM() {
        let FF = document.createElement("div");
        return FF.className = "cm-gap", this.updateDOM(FF), FF
      }
      eq(FF) {
        return FF.height == this.height
      }
      updateDOM(FF) {
        return FF.style.height = this.height + "px", !0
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

    function oy(FF, LF, yF) {
      let EF = FF.lineBlockAt(LF);
      if (Array.isArray(EF.type)) {
        let FF;
        for (let VF of EF.type) {
          if (VF.from > LF) break;
          if (!(VF.to < LF)) {
            if (VF.from < LF && VF.to > LF) return VF;
            FF && (VF.type != PF.Text || FF.type == VF.type && !(yF < 0 ? VF.from < LF : VF.to > LF)) || (FF = VF)
          }
        }
        return FF || EF
      }
      return EF
    }

    function sy(FF, LF, yF, EF) {
      let VF = FF.state.doc.lineAt(LF.head),
        UF = FF.bidiSpans(VF),
        ZF = FF.textDirectionAt(VF.from);
      for (let pF = LF, uF = null;;) {
        let LF = tL(VF, UF, ZF, pF, yF),
          HF = fL;
        if (!LF) {
          if (VF.number == (yF ? FF.state.doc.lines : 1)) return pF;
          HF = "\n", VF = FF.state.doc.line(VF.number + (yF ? 1 : -1)), UF = FF.bidiSpans(VF), LF = FF.visualLineSide(VF, !yF)
        }
        if (uF) {
          if (!uF(HF)) return pF
        } else {
          if (!EF) return LF;
          uF = EF(HF)
        }
        pF = LF
      }
    }

    function Sy(FF, LF, yF) {
      for (;;) {
        let EF = 0;
        for (let VF of FF) VF.between(LF - 1, LF + 1, ((FF, VF, UF) => {
          if (LF > FF && LF < VF) {
            let UF = EF || yF || (LF - FF < VF - LF ? -1 : 1);
            LF = UF < 0 ? FF : VF, EF = UF
          }
        }));
        if (!EF) return LF
      }
    }

    function ly(FF, LF) {
      let yF = null;
      for (let VF = 0; VF < LF.AA.length; VF++) {
        let UF = LF.AA[VF],
          ZF = null;
        if (UF.empty) {
          let LF = Sy(FF, UF.from, 0);
          LF != UF.from && (ZF = EF.i.cursor(LF, -1))
        } else {
          let LF = Sy(FF, UF.from, -1),
            yF = Sy(FF, UF.to, 1);
          LF == UF.from && yF == UF.to || (ZF = EF.i.range(UF.from == UF.anchor ? LF : yF, UF.from == UF.head ? LF : yF))
        }
        ZF && (yF || (yF = LF.AA.slice()), yF[VF] = ZF)
      }
      return yF ? EF.i.create(yF, LF.mainIndex) : LF
    }

    function Oy(FF, LF, yF) {
      let VF = Sy(FF.state.facet(Ey).map((LF => LF(FF))), yF.from, LF.head > yF.from ? -1 : 1);
      return VF == yF.from ? yF : EF.i.cursor(VF, VF < yF.from ? 1 : -1)
    }
    class jy {
      constructor(FF, LF) {
        this.pos = FF, this.assoc = LF
      }
    }

    function Yy(FF, LF, yF, VF) {
      let UF, ZF = FF.contentDOM.getBoundingClientRect(),
        pF = ZF.top + FF.viewState.paddingTop,
        {
          x: uF,
          y: HF
        } = LF,
        NF = HF - pF;
      for (;;) {
        if (NF < 0) return new jy(0, 1);
        if (NF > FF.viewState.docHeight) return new jy(FF.state.doc.length, -1);
        if (UF = FF.elementAtHeight(NF), null == VF) break;
        if (UF.type == PF.Text) {
          if (VF < 0 ? UF.to < FF.viewport.from : UF.from > FF.viewport.to) break;
          let LF = FF.docView.coordsAt(VF < 0 ? UF.from : UF.to, VF > 0 ? -1 : 1);
          if (LF && (VF < 0 ? LF.top <= NF + pF : LF.bottom >= NF + pF)) break
        }
        let LF = FF.viewState.heightOracle.textHeight / 2;
        NF = VF > 0 ? UF.bottom + LF : UF.top - LF
      }
      if (FF.viewport.from >= UF.to || FF.viewport.to <= UF.from) {
        if (yF) return null;
        if (UF.type == PF.Text) {
          let LF = function(FF, LF, yF, VF, UF) {
            let ZF = Math.round((VF - LF.left) * FF.defaultCharacterWidth);
            if (FF.lineWrapping && yF.height > 1.5 * FF.defaultLineHeight) {
              let LF = FF.viewState.heightOracle.textHeight;
              ZF += Math.floor((UF - yF.top - .5 * (FF.defaultLineHeight - LF)) / LF) * FF.viewState.heightOracle.lineLength
            }
            let pF = FF.state.sliceDoc(yF.from, yF.to);
            return yF.from + (0, EF.Z)(pF, ZF, FF.state.tabSize)
          }(FF, ZF, UF, uF, HF);
          return new jy(LF, LF == UF.from ? 1 : -1)
        }
      }
      if (UF.type != PF.Text) return NF < (UF.top + UF.bottom) / 2 ? new jy(UF.from, 1) : new jy(UF.to, -1);
      let rF = FF.docView.lineAt(UF.from, 2);
      return rF && rF.length == UF.length || (rF = FF.docView.lineAt(UF.from, -2)), new xy(FF, uF, HF, FF.textDirectionAt(UF.from)).scanTile(rF, UF.from)
    }
    class xy {
      constructor(FF, LF, yF, EF) {
        this.view = FF, this.x = LF, this.y = yF, this.baseDir = EF, this.line = null, this.spans = null
      }
      bidiSpansAt(FF) {
        return (!this.line || this.line.from > FF || this.line.to < FF) && (this.line = this.view.state.doc.lineAt(FF), this.spans = this.view.bidiSpans(this.line)), this
      }
      baseDirAt(FF, LF) {
        let {
          line: yF,
          spans: EF
        } = this.bidiSpansAt(FF);
        return EF[QL.find(EF, FF - yF.from, -1, LF)].level == this.baseDir
      }
      dirAt(FF, LF) {
        let {
          line: yF,
          spans: EF
        } = this.bidiSpansAt(FF);
        return EF[QL.find(EF, FF - yF.from, -1, LF)].dir
      }
      bidiIn(FF, LF) {
        let {
          spans: yF,
          line: EF
        } = this.bidiSpansAt(FF);
        return yF.length > 1 || yF.length && (yF[0].level != this.baseDir || yF[0].to + EF.from < LF)
      }
      scan(FF, LF) {
        let yF, EF, VF, UF = 0,
          ZF = FF.length - 1,
          pF = new Set,
          uF = this.bidiIn(FF[0], FF[ZF]),
          HF = -1,
          NF = 1e9;
        FF: for (; UF < ZF;) {
          let rF = ZF - UF,
            AF = UF + ZF >> 1;
          LF: if (pF.has(AF)) {
            let FF = UF + Math.floor(Math.random() * rF);
            for (let LF = 0; LF < rF; LF++) {
              if (!pF.has(FF)) {
                AF = FF;
                break LF
              }
              FF++, FF == ZF && (FF = UF)
            }
            break FF
          } pF.add(AF);
          let CF = LF(AF);
          if (CF)
            for (let LF = 0; LF < CF.length; LF++) {
              let pF = CF[LF],
                rF = 0;
              if (!(0 == pF.width && CF.length > 1)) {
                if (pF.bottom < this.y)(!yF || yF.bottom < pF.bottom) && (yF = pF), rF = 1;
                else if (pF.top > this.y)(!EF || EF.top > pF.top) && (EF = pF), rF = -1;
                else {
                  let FF = pF.left > this.x ? this.x - pF.left : pF.right < this.x ? this.x - pF.right : 0,
                    LF = Math.abs(FF);
                  LF < NF && (HF = AF, NF = LF, VF = pF), FF && (rF = FF < 0 == (this.baseDir == HL.LTR) ? -1 : 1)
                } - 1 != rF || uF && !this.baseDirAt(FF[AF], 1) ? 1 != rF || uF && !this.baseDirAt(FF[AF + 1], -1) || (UF = AF + 1) : ZF = AF
              }
            }
        }
        if (!VF) {
          let VF = yF && (!EF || this.y - yF.bottom < EF.top - this.y) ? yF : EF;
          return this.y = (VF.top + VF.bottom) / 2, this.scan(FF, LF)
        }
        if (NF) {
          if (yF && yF.bottom > VF.top) return this.y = yF.bottom - 1, this.scan(FF, LF);
          if (EF && EF.top < VF.bottom) return this.y = EF.top + 1, this.scan(FF, LF)
        }
        let rF = (uF ? this.dirAt(FF[HF], 1) : this.baseDir) == HL.LTR;
        return {
          i: HF,
          after: this.x > (VF.left + VF.right) / 2 == rF
        }
      }
      scanText(FF, LF) {
        let yF = [];
        for (let UF = 0; UF < FF.length; UF = (0, EF.Y)(FF.text, UF)) yF.push(LF + UF);
        yF.push(LF + FF.length);
        let VF = this.scan(yF, (EF => {
          let VF = yF[EF] - LF,
            UF = yF[EF + 1] - LF;
          return EL(FF.dom, VF, UF).getClientRects()
        }));
        return VF.after ? new jy(yF[VF.i + 1], -1) : new jy(yF[VF.i], 1)
      }
      scanTile(FF, LF) {
        if (!FF.length) return new jy(LF, 1);
        if (1 == FF.children.length) {
          let yF = FF.children[0];
          if (yF.isText()) return this.scanText(yF, LF);
          if (yF.isComposite()) return this.scanTile(yF, LF)
        }
        let yF = [LF];
        for (let ZF = 0, pF = LF; ZF < FF.children.length; ZF++) yF.push(pF += FF.children[ZF].length);
        let EF = this.scan(yF, (LF => {
            let yF = FF.children[LF];
            return 48 & yF.flags ? null : (1 == yF.dom.nodeType ? yF.dom : EL(yF.dom, 0, yF.length)).getClientRects()
          })),
          VF = FF.children[EF.i],
          UF = yF[EF.i];
        return VF.isText() ? this.scanText(VF, UF) : VF.isComposite() ? this.scanTile(VF, UF) : EF.after ? new jy(yF[EF.i + 1], -1) : new jy(UF, 1)
      }
    }
    const Ty = "\uffff";
    class iy {
      constructor(FF, LF) {
        this.points = FF, this.view = LF, this.text = "", this.lineSeparator = LF.state.facet(EF.j.lineSeparator)
      }
      append(FF) {
        this.text += FF
      }
      lineBreak() {
        this.text += Ty
      }
      readRange(FF, LF) {
        if (!FF) return this;
        let yF = FF.parentNode;
        for (let EF = FF;;) {
          this.findPointBefore(yF, EF);
          let FF = this.text.length;
          this.readNode(EF);
          let VF = Ay.get(EF),
            UF = EF.nextSibling;
          if (UF == LF) {
            (null === VF || void 0 === VF ? void 0 : VF.breakAfter) && !UF && yF != this.view.contentDOM && this.lineBreak();
            break
          }
          let ZF = Ay.get(UF);
          (VF && ZF ? VF.breakAfter : (VF ? VF.breakAfter : lF(EF)) || lF(UF) && ("BR" != EF.nodeName || (null === VF || void 0 === VF ? void 0 : VF.isWidget())) && this.text.length > FF) && !FE(UF, LF) && this.lineBreak(), EF = UF
        }
        return this.findPointBefore(yF, LF), this
      }
      readTextNode(FF) {
        let LF = FF.nodeValue;
        for (let yF of this.points) yF.node == FF && (yF.pos = this.text.length + Math.min(yF.offset, LF.length));
        for (let yF = 0, EF = this.lineSeparator ? null : /\r\n?|\n/g;;) {
          let VF, UF = -1,
            ZF = 1;
          if (this.lineSeparator ? (UF = LF.indexOf(this.lineSeparator, yF), ZF = this.lineSeparator.length) : (VF = EF.exec(LF)) && (UF = VF.index, ZF = VF[0].length), this.append(LF.slice(yF, UF < 0 ? LF.length : UF)), UF < 0) break;
          if (this.lineBreak(), ZF > 1)
            for (let LF of this.points) LF.node == FF && LF.pos > this.text.length && (LF.pos -= ZF - 1);
          yF = UF + ZF
        }
      }
      readNode(FF) {
        let LF = Ay.get(FF),
          yF = LF && LF.overrideDOMText;
        if (null != yF) {
          this.findPointInside(FF, yF.length);
          for (let FF = yF.iter(); !FF.next().done;) FF.lineBreak ? this.lineBreak() : this.append(FF.value)
        } else 3 == FF.nodeType ? this.readTextNode(FF) : "BR" == FF.nodeName ? FF.nextSibling && this.lineBreak() : 1 == FF.nodeType && this.readRange(FF.firstChild, null)
      }
      findPointBefore(FF, LF) {
        for (let yF of this.points) yF.node == FF && FF.childNodes[yF.offset] == LF && (yF.pos = this.text.length)
      }
      findPointInside(FF, LF) {
        for (let yF of this.points)(3 == FF.nodeType ? yF.node == FF : FF.contains(yF.node)) && (yF.pos = this.text.length + (dy(FF, yF.node, yF.offset) ? LF : 0))
      }
    }

    function dy(FF, LF, yF) {
      for (;;) {
        if (!LF || yF < jF(LF)) return !1;
        if (LF == FF) return !0;
        yF = SF(LF) + 1, LF = LF.parentNode
      }
    }

    function FE(FF, LF) {
      let yF;
      for (; FF != LF && FF; FF = FF.nextSibling) {
        let LF = Ay.get(FF);
        if (!(null === LF || void 0 === LF ? void 0 : LF.isWidget())) return !1;
        LF && (yF || (yF = [])).push(LF)
      }
      if (yF)
        for (let EF of yF) {
          let FF = EF.overrideDOMText;
          if (null === FF || void 0 === FF ? void 0 : FF.length) return !1
        }
      return !0
    }
    class LE {
      constructor(FF, LF) {
        this.node = FF, this.offset = LF, this.pos = -1
      }
    }
    class yE {
      constructor(FF, LF, yF, VF) {
        this.typeOver = VF, this.bounds = null, this.text = "", this.domChanged = LF > -1;
        let {
          impreciseHead: UF,
          impreciseAnchor: ZF
        } = FF.docView, pF = FF.state.selection;
        if (FF.state.readOnly && LF > -1) this.newSel = null;
        else if (LF > -1 && (this.bounds = EE(FF.docView.tile, LF, yF, 0))) {
          let LF = UF || ZF ? [] : function(FF) {
              let LF = [];
              if (FF.root.activeElement != FF.contentDOM) return LF;
              let {
                anchorNode: yF,
                anchorOffset: EF,
                focusNode: VF,
                focusOffset: UF
              } = FF.observer.selectionRange;
              yF && (LF.push(new LE(yF, EF)), VF == yF && UF == EF || LF.push(new LE(VF, UF)));
              return LF
            }(FF),
            yF = new iy(LF, FF);
          yF.readRange(this.bounds.startDOM, this.bounds.endDOM), this.text = yF.text, this.newSel = function(FF, LF) {
            if (0 == FF.length) return null;
            let yF = FF[0].pos,
              VF = 2 == FF.length ? FF[1].pos : yF;
            return yF > -1 && VF > -1 ? EF.i.single(yF + LF, VF + LF) : null
          }(LF, this.bounds.from)
        } else {
          let LF = FF.observer.selectionRange,
            yF = UF && UF.node == LF.focusNode && UF.offset == LF.focusOffset || !zF(FF.contentDOM, LF.focusNode) ? pF.main.head : FF.docView.posFromDOM(LF.focusNode, LF.focusOffset),
            VF = ZF && ZF.node == LF.anchorNode && ZF.offset == LF.anchorOffset || !zF(FF.contentDOM, LF.anchorNode) ? pF.main.anchor : FF.docView.posFromDOM(LF.anchorNode, LF.anchorOffset),
            uF = FF.viewport;
          if ((RF.ios || RF.chrome) && pF.main.empty && yF != VF && (uF.from > 0 || uF.to < FF.state.doc.length)) {
            let LF = Math.min(yF, VF),
              EF = Math.max(yF, VF),
              UF = uF.from - LF,
              ZF = uF.to - EF;
            0 != UF && 1 != UF && 0 != LF || 0 != ZF && -1 != ZF && EF != FF.state.doc.length || (yF = 0, VF = FF.state.doc.length)
          }
          if (FF.inputState.composing > -1 && pF.AA.length > 1) this.newSel = pF.replaceRange(EF.i.range(VF, yF));
          else if (FF.lineWrapping && VF == yF && (!pF.main.empty || pF.main.head != yF) && FF.inputState.lastTouchTime > Date.now() - 100) {
            let LF = FF.coordsAtPos(yF, -1),
              VF = 0;
            LF && (VF = FF.inputState.lastTouchY <= LF.bottom ? -1 : 1), this.newSel = EF.i.create([EF.i.cursor(yF, VF)])
          } else this.newSel = EF.i.single(VF, yF)
        }
      }
    }

    function EE(FF, LF, yF, EF) {
      if (FF.isComposite()) {
        let VF = -1,
          UF = -1,
          ZF = -1,
          pF = -1;
        for (let uF = 0, HF = EF, NF = EF; uF < FF.children.length; uF++) {
          let EF = FF.children[uF],
            rF = HF + EF.length;
          if (HF < LF && rF > yF) return EE(EF, LF, yF, HF);
          if (rF >= LF && -1 == VF && (VF = uF, UF = HF), HF > yF && EF.dom.parentNode == FF.dom) {
            ZF = uF, pF = NF;
            break
          }
          NF = rF, HF = rF + EF.breakAfter
        }
        return {
          from: UF,
          to: pF < 0 ? EF + FF.length : pF,
          startDOM: (VF ? FF.children[VF - 1].dom.nextSibling : null) || FF.dom.firstChild,
          endDOM: ZF < FF.children.length && ZF >= 0 ? FF.children[ZF].dom : null
        }
      }
      return FF.isText() ? {
        from: EF,
        to: EF + FF.length,
        startDOM: FF.dom,
        endDOM: FF.dom.nextSibling
      } : null
    }

    function VE(FF, LF) {
      let yF, {
          newSel: VF
        } = LF,
        {
          state: UF
        } = FF,
        ZF = UF.selection.main,
        pF = FF.inputState.lastKeyTime > Date.now() - 100 ? FF.inputState.lastKeyCode : -1;
      if (LF.bounds) {
        let {
          from: FF,
          to: VF
        } = LF.bounds, uF = ZF.from, HF = null;
        (8 === pF || RF.android && LF.text.length < VF - FF) && (uF = ZF.to, HF = "end");
        let NF, rF, AF = UF.doc.sliceString(FF, VF, Ty);
        !ZF.empty && ZF.from >= FF && ZF.to <= VF && (LF.typeOver || AF != LF.text) && AF.slice(0, ZF.from - FF) == LF.text.slice(0, ZF.from - FF) && AF.slice(ZF.to - FF) == LF.text.slice(NF = LF.text.length - (AF.length - (ZF.to - FF))) ? yF = {
          from: ZF.from,
          to: ZF.to,
          insert: EF.H.of(LF.text.slice(ZF.from - FF, NF).split(Ty))
        } : (rF = ZE(AF, LF.text, uF - FF, HF)) && (RF.chrome && 13 == pF && rF.toB == rF.from + 2 && LF.text.slice(rF.from, rF.toB) == Ty + Ty && rF.toB--, yF = {
          from: FF + rF.from,
          to: FF + rF.toA,
          insert: EF.H.of(LF.text.slice(rF.from, rF.toB).split(Ty))
        })
      } else VF && (!FF.hasFocus && UF.facet(OL) || pE(VF, ZF)) && (VF = null);
      if (!yF && !VF) return !1;
      if ((RF.mac || RF.android) && yF && yF.from == yF.to && yF.from == ZF.head - 1 && /^\. ?$/.test(yF.insert.toString()) && "off" == FF.contentDOM.getAttribute("autocorrect") ? (VF && 2 == yF.insert.length && (VF = EF.i.single(VF.main.anchor - 1, VF.main.head - 1)), yF = {
          from: yF.from,
          to: yF.to,
          insert: EF.H.of([yF.insert.toString().replace(".", " ")])
        }) : UF.doc.lineAt(ZF.from).to < ZF.to && FF.docView.lineHasWidget(ZF.to) && FF.inputState.insertingTextAt > Date.now() - 50 ? yF = {
          from: ZF.from,
          to: ZF.to,
          insert: UF.toText(FF.inputState.insertingText)
        } : RF.chrome && yF && yF.from == yF.to && yF.from == ZF.head && "\n " == yF.insert.toString() && FF.lineWrapping && (VF && (VF = EF.i.single(VF.main.anchor - 1, VF.main.head - 1)), yF = {
          from: ZF.from,
          to: ZF.to,
          insert: EF.H.of([" "])
        }), yF) return UE(FF, yF, VF, pF);
      if (VF && !pE(VF, ZF)) {
        let LF = !1,
          yF = "select";
        return FF.inputState.lastSelectionTime > Date.now() - 50 && ("select" == FF.inputState.lastSelectionOrigin && (LF = !0), yF = FF.inputState.lastSelectionOrigin, "select.pointer" == yF && (VF = ly(UF.facet(Ey).map((LF => LF(FF))), VF))), FF.dispatch({
          selection: VF,
          scrollIntoView: LF,
          userEvent: yF
        }), !0
      }
      return !1
    }

    function UE(FF, LF, yF) {
      let VF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1;
      if (RF.ios && FF.inputState.flushIOSKey(LF)) return !0;
      let UF = FF.state.selection.main;
      if (RF.android && (LF.to == UF.to && (LF.from == UF.from || LF.from == UF.from - 1 && " " == FF.state.sliceDoc(LF.from, UF.from)) && 1 == LF.insert.length && 2 == LF.insert.lines && VL(FF.contentDOM, "Enter", 13) || (LF.from == UF.from - 1 && LF.to == UF.to && 0 == LF.insert.length || 8 == VF && LF.insert.length < LF.to - LF.from && LF.to > UF.head) && VL(FF.contentDOM, "Backspace", 8) || LF.from == UF.from && LF.to == UF.to + 1 && 0 == LF.insert.length && VL(FF.contentDOM, "Delete", 46))) return !0;
      let ZF, pF = LF.insert.toString();
      FF.inputState.composing >= 0 && FF.inputState.composing++;
      let uF = () => ZF || (ZF = function(FF, LF, yF) {
        let VF, UF = FF.state,
          ZF = UF.selection.main,
          pF = -1;
        if (LF.from == LF.to && LF.from < ZF.from || LF.from > ZF.to) {
          let yF = LF.from < ZF.from ? -1 : 1,
            EF = yF < 0 ? ZF.from : ZF.to,
            VF = Sy(UF.facet(Ey).map((LF => LF(FF))), EF, yF);
          LF.from == VF && (pF = VF)
        }
        if (pF > -1) VF = {
          changes: LF,
          selection: EF.i.cursor(LF.from + LF.insert.length, -1)
        };
        else if (LF.from >= ZF.from && LF.to <= ZF.to && LF.to - LF.from >= (ZF.to - ZF.from) / 3 && (!yF || yF.main.empty && yF.main.from == LF.from + LF.insert.length) && FF.inputState.composing < 0) {
          let yF = ZF.from < LF.from ? UF.sliceDoc(ZF.from, LF.from) : "",
            EF = ZF.to > LF.to ? UF.sliceDoc(LF.to, ZF.to) : "";
          VF = UF.replaceSelection(FF.state.toText(yF + LF.insert.sliceString(0, void 0, FF.state.lineBreak) + EF))
        } else {
          let pF = UF.changes(LF),
            uF = yF && yF.main.to <= pF.newLength ? yF.main : void 0;
          if (UF.selection.AA.length > 1 && (FF.inputState.composing >= 0 || FF.inputState.compositionPendingChange) && LF.to <= ZF.to + 10 && LF.to >= ZF.to - 10) {
            let HF, NF = FF.state.sliceDoc(LF.from, LF.to),
              rF = yF && my(FF, yF.main.head);
            if (rF) {
              let FF = LF.insert.length - (LF.to - LF.from);
              HF = {
                from: rF.from,
                to: rF.to - FF
              }
            } else HF = FF.state.doc.lineAt(ZF.head);
            let AF = ZF.to - LF.to;
            VF = UF.changeByRange((yF => {
              if (yF.from == ZF.from && yF.to == ZF.to) return {
                changes: pF,
                range: uF || yF.map(pF)
              };
              let VF = yF.to - AF,
                rF = VF - NF.length;
              if (FF.state.sliceDoc(rF, VF) != NF || VF >= HF.from && rF <= HF.to) return {
                range: yF
              };
              let CF = UF.changes({
                  from: rF,
                  to: VF,
                  insert: LF.insert
                }),
                JF = yF.to - ZF.to;
              return {
                changes: CF,
                range: uF ? EF.i.range(Math.max(0, uF.anchor + JF), Math.max(0, uF.head + JF)) : yF.map(CF)
              }
            }))
          } else VF = {
            changes: pF,
            selection: uF && UF.selection.replaceRange(uF)
          }
        }
        let uF = "input.type";
        (FF.composing || FF.inputState.compositionPendingChange && FF.inputState.compositionEndedAt > Date.now() - 50) && (FF.inputState.compositionPendingChange = !1, uF += ".compose", FF.inputState.compositionFirstChange && (uF += ".start", FF.inputState.compositionFirstChange = !1));
        return UF.update(VF, {
          userEvent: uF,
          scrollIntoView: !0
        })
      }(FF, LF, yF));
      return FF.state.facet(WL).some((yF => yF(FF, LF.from, LF.to, pF, uF))) || FF.dispatch(uF()), !0
    }

    function ZE(FF, LF, yF, EF) {
      let VF = Math.min(FF.length, LF.length),
        UF = 0;
      for (; UF < VF && FF.charCodeAt(UF) == LF.charCodeAt(UF);) UF++;
      if (UF == VF && FF.length == LF.length) return null;
      let ZF = FF.length,
        pF = LF.length;
      for (; ZF > 0 && pF > 0 && FF.charCodeAt(ZF - 1) == LF.charCodeAt(pF - 1);) ZF--, pF--;
      if ("end" == EF) {
        yF -= ZF + Math.max(0, UF - Math.min(ZF, pF)) - UF
      }
      if (ZF < UF && FF.length < LF.length) {
        UF -= yF <= UF && yF >= ZF ? UF - yF : 0, pF = UF + (pF - ZF), ZF = UF
      } else if (pF < UF) {
        UF -= yF <= UF && yF >= pF ? UF - yF : 0, ZF = UF + (ZF - pF), pF = UF
      }
      return {
        from: UF,
        toA: ZF,
        toB: pF
      }
    }

    function pE(FF, LF) {
      return LF.head == FF.main.head && LF.anchor == FF.main.anchor
    }
    class uE {
      setSelectionOrigin(FF) {
        this.lastSelectionOrigin = FF, this.lastSelectionTime = Date.now()
      }
      constructor(FF) {
        this.view = FF, this.lastKeyCode = 0, this.lastKeyTime = 0, this.lastTouchTime = 0, this.lastTouchX = 0, this.lastTouchY = 0, this.lastFocusTime = 0, this.lastScrollTop = 0, this.lastScrollLeft = 0, this.lastWheelEvent = 0, this.pendingIOSKey = void 0, this.tabFocusMode = -1, this.lastSelectionOrigin = null, this.lastSelectionTime = 0, this.lastContextMenu = 0, this.scrollHandlers = [], this.handlers = Object.create(null), this.composing = -1, this.compositionFirstChange = null, this.compositionEndedAt = 0, this.compositionPendingKey = !1, this.compositionPendingChange = !1, this.insertingText = "", this.insertingTextAt = 0, this.mouseSelection = null, this.draggedContent = null, this.handleEvent = this.handleEvent.bind(this), this.notifiedFocused = FF.hasFocus, RF.safari && FF.contentDOM.addEventListener("input", (() => null)), RF.gecko && function(FF) {
          IE.has(FF) || (IE.add(FF), FF.addEventListener("copy", (() => {})), FF.addEventListener("cut", (() => {})))
        }(FF.contentDOM.ownerDocument)
      }
      handleEvent(FF) {
        (function(FF, LF) {
          if (!LF.bubbles) return !0;
          if (LF.defaultPrevented) return !1;
          for (let yF, EF = LF.target; EF != FF.contentDOM; EF = EF.parentNode)
            if (!EF || 11 == EF.nodeType || (yF = Ay.get(EF)) && yF.isWidget() && !yF.isHidden && yF.widget.ignoreEvent(LF)) return !1;
          return !0
        })(this.view, FF) && !this.ignoreDuringComposition(FF) && ("keydown" == FF.type && this.keydown(FF) || (0 != this.view.updateState ? Promise.resolve().then((() => this.runHandlers(FF.type, FF))) : this.runHandlers(FF.type, FF)))
      }
      runHandlers(FF, LF) {
        let yF = this.handlers[FF];
        if (yF) {
          for (let FF of yF.observers) FF(this.view, LF);
          for (let FF of yF.handlers) {
            if (LF.defaultPrevented) break;
            if (FF(this.view, LF)) {
              LF.preventDefault();
              break
            }
          }
        }
      }
      ensureHandlers(FF) {
        let LF = NE(FF),
          yF = this.handlers,
          EF = this.view.contentDOM;
        for (let VF in LF)
          if ("scroll" != VF) {
            let FF = !LF[VF].handlers.length,
              UF = yF[VF];
            UF && FF != !UF.handlers.length && (EF.removeEventListener(VF, this.handleEvent), UF = null), UF || EF.addEventListener(VF, this.handleEvent, {
              passive: FF
            })
          } for (let VF in yF) "scroll" == VF || LF[VF] || EF.removeEventListener(VF, this.handleEvent);
        this.handlers = LF
      }
      keydown(FF) {
        if (this.lastKeyCode = FF.keyCode, this.lastKeyTime = Date.now(), 9 == FF.keyCode && this.tabFocusMode > -1 && (!this.tabFocusMode || Date.now() <= this.tabFocusMode)) return !0;
        if (this.tabFocusMode > 0 && 27 != FF.keyCode && CE.indexOf(FF.keyCode) < 0 && (this.tabFocusMode = -1), RF.android && RF.chrome && !FF.synthetic && (13 == FF.keyCode || 8 == FF.keyCode)) return this.view.observer.delayAndroidKey(FF.key, FF.keyCode), !0;
        let LF;
        return !RF.ios || FF.synthetic || FF.altKey || FF.metaKey || FF.shiftKey || !((LF = rE.find((LF => LF.keyCode == FF.keyCode))) && !FF.ctrlKey || AE.indexOf(FF.key) > -1 && FF.ctrlKey) ? (229 != FF.keyCode && this.view.observer.forceFlush(), !1) : (this.pendingIOSKey = LF || FF, setTimeout((() => this.flushIOSKey()), 250), !0)
      }
      flushIOSKey(FF) {
        let LF = this.pendingIOSKey;
        return !!LF && (!("Enter" == LF.key && FF && FF.from < FF.to && /^\S+$/.test(FF.insert.toString())) && (this.pendingIOSKey = void 0, VL(this.view.contentDOM, LF.key, LF.keyCode, LF instanceof KeyboardEvent ? LF : void 0)))
      }
      ignoreDuringComposition(FF) {
        return !(!/^key/.test(FF.type) || FF.synthetic) && (this.composing > 0 || !!(RF.safari && !RF.ios && this.compositionPendingKey && Date.now() - this.compositionEndedAt < 100) && (this.compositionPendingKey = !1, !0))
      }
      startMouseSelection(FF) {
        this.mouseSelection && this.mouseSelection.destroy(), this.mouseSelection = FF
      }
      update(FF) {
        this.view.observer.update(FF), this.mouseSelection && this.mouseSelection.update(FF), this.draggedContent && FF.docChanged && (this.draggedContent = this.draggedContent.map(FF.changes)), FF.transactions.length && (this.lastKeyCode = this.lastSelectionTime = 0)
      }
      destroy() {
        this.mouseSelection && this.mouseSelection.destroy()
      }
    }

    function HE(FF, LF) {
      return (yF, EF) => {
        try {
          return LF.call(FF, EF, yF)
        } catch (VF) {
          lL(yF.state, VF)
        }
      }
    }

    function NE(FF) {
      let LF = Object.create(null);

      function yF(FF) {
        return LF[FF] || (LF[FF] = {
          observers: [],
          handlers: []
        })
      }
      for (let EF of FF) {
        let FF = EF.spec,
          LF = FF && FF.plugin.domEventHandlers,
          VF = FF && FF.plugin.domEventObservers;
        if (LF)
          for (let UF in LF) {
            let FF = LF[UF];
            FF && yF(UF).handlers.push(HE(EF.value, FF))
          }
        if (VF)
          for (let UF in VF) {
            let FF = VF[UF];
            FF && yF(UF).observers.push(HE(EF.value, FF))
          }
      }
      for (let EF in eE) yF(EF).handlers.push(eE[EF]);
      for (let EF in bE) yF(EF).observers.push(bE[EF]);
      return LF
    }
    const rE = [{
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
      AE = "dthko",
      CE = [16, 17, 18, 20, 91, 92, 224, 225];

    function JE(FF) {
      return .7 * Math.max(0, FF) + 8
    }
    class GE {
      constructor(FF, LF, yF, VF) {
        this.view = FF, this.startEvent = LF, this.style = yF, this.mustSelect = VF, this.scrollSpeed = {
          x: 0,
          y: 0
        }, this.scrolling = -1, this.lastEvent = LF, this.scrollParents = iF(FF.contentDOM), this.atoms = FF.state.facet(Ey).map((LF => LF(FF)));
        let UF = FF.contentDOM.ownerDocument;
        UF.addEventListener("mousemove", this.move = this.move.bind(this)), UF.addEventListener("mouseup", this.up = this.up.bind(this)), this.extend = LF.shiftKey, this.multiple = FF.state.facet(EF.j.allowMultipleSelections) && function(FF, LF) {
          let yF = FF.state.facet(kL);
          return yF.length ? yF[0](LF) : RF.mac ? LF.metaKey : LF.ctrlKey
        }(FF, LF), this.dragging = !(! function(FF, LF) {
          let {
            main: yF
          } = FF.state.selection;
          if (yF.empty) return !1;
          let EF = hF(FF.root);
          if (!EF || 0 == EF.rangeCount) return !0;
          let VF = EF.getRangeAt(0).getClientRects();
          for (let UF = 0; UF < VF.length; UF++) {
            let FF = VF[UF];
            if (FF.left <= LF.clientX && FF.right >= LF.clientX && FF.top <= LF.clientY && FF.bottom >= LF.clientY) return !0
          }
          return !1
        }(FF, LF) || 1 != fE(LF)) && null
      }
      start(FF) {
        !1 === this.dragging && this.select(FF)
      }
      move(FF) {
        if (0 == FF.buttons) return this.destroy();
        if (this.dragging || null == this.dragging && (LF = this.startEvent, yF = FF, Math.max(Math.abs(LF.clientX - yF.clientX), Math.abs(LF.clientY - yF.clientY)) < 10)) return;
        var LF, yF;
        this.select(this.lastEvent = FF);
        let EF = 0,
          VF = 0,
          UF = 0,
          ZF = 0,
          pF = this.view.win.innerWidth,
          uF = this.view.win.innerHeight;
        this.scrollParents.x && ({
          left: UF,
          right: pF
        } = this.scrollParents.x.getBoundingClientRect()), this.scrollParents.y && ({
          top: ZF,
          bottom: uF
        } = this.scrollParents.y.getBoundingClientRect());
        let HF = py(this.view);
        FF.clientX - HF.left <= UF + 6 ? EF = -JE(UF - FF.clientX) : FF.clientX + HF.right >= pF - 6 && (EF = JE(FF.clientX - pF)), FF.clientY - HF.top <= ZF + 6 ? VF = -JE(ZF - FF.clientY) : FF.clientY + HF.bottom >= uF - 6 && (VF = JE(FF.clientY - uF)), this.setScrollSpeed(EF, VF)
      }
      up(FF) {
        null == this.dragging && this.select(this.lastEvent), this.dragging || FF.preventDefault(), this.destroy()
      }
      destroy() {
        this.setScrollSpeed(0, 0);
        let FF = this.view.contentDOM.ownerDocument;
        FF.removeEventListener("mousemove", this.move), FF.removeEventListener("mouseup", this.up), this.view.inputState.mouseSelection = this.view.inputState.draggedContent = null
      }
      setScrollSpeed(FF, LF) {
        this.scrollSpeed = {
          x: FF,
          y: LF
        }, FF || LF ? this.scrolling < 0 && (this.scrolling = setInterval((() => this.scroll()), 50)) : this.scrolling > -1 && (clearInterval(this.scrolling), this.scrolling = -1)
      }
      scroll() {
        let {
          x: FF,
          y: LF
        } = this.scrollSpeed;
        FF && this.scrollParents.x && (this.scrollParents.x.scrollLeft += FF, FF = 0), LF && this.scrollParents.y && (this.scrollParents.y.scrollTop += LF, LF = 0), (FF || LF) && this.view.win.scrollBy(FF, LF), !1 === this.dragging && this.select(this.lastEvent)
      }
      select(FF) {
        let {
          view: LF
        } = this, yF = ly(this.atoms, this.style.get(FF, this.extend, this.multiple));
        !this.mustSelect && yF.eq(LF.state.selection, !1 === this.dragging) || this.view.dispatch({
          selection: yF,
          userEvent: "select.pointer"
        }), this.mustSelect = !1
      }
      update(FF) {
        FF.transactions.some((FF => FF.isUserEvent("input.type"))) ? this.destroy() : this.style.update(FF) && setTimeout((() => this.select(this.lastEvent)), 20)
      }
    }
    const eE = Object.create(null),
      bE = Object.create(null),
      vE = RF.ie && RF.ie_version < 15 || RF.ios && RF.webkit_version < 604;

    function QE(FF, LF, yF) {
      for (let EF of FF.facet(LF)) yF = EF(yF, FF);
      return yF
    }

    function ME(FF, LF) {
      LF = QE(FF.state, cL, LF);
      let yF, {
          state: VF
        } = FF,
        UF = 1,
        ZF = VF.toText(LF),
        pF = ZF.lines == VF.selection.AA.length;
      if (null != XE && VF.selection.AA.every((FF => FF.empty)) && XE == ZF.toString()) {
        let FF = -1;
        yF = VF.changeByRange((yF => {
          let uF = VF.doc.lineAt(yF.from);
          if (uF.from == FF) return {
            range: yF
          };
          FF = uF.from;
          let HF = VF.toText((pF ? ZF.line(UF++).text : LF) + VF.lineBreak);
          return {
            changes: {
              from: uF.from,
              insert: HF
            },
            range: EF.i.cursor(yF.from + HF.length)
          }
        }))
      } else yF = pF ? VF.changeByRange((FF => {
        let LF = ZF.line(UF++);
        return {
          changes: {
            from: FF.from,
            to: FF.to,
            insert: LF.text
          },
          range: EF.i.cursor(FF.from + LF.length)
        }
      })) : VF.replaceSelection(ZF);
      FF.dispatch(yF, {
        userEvent: "input.paste",
        scrollIntoView: !0
      })
    }

    function wE(FF, LF, yF, VF) {
      if (1 == VF) return EF.i.cursor(LF, yF);
      if (2 == VF) return function(FF, LF) {
        let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          VF = FF.charCategorizer(LF),
          UF = FF.doc.lineAt(LF),
          ZF = LF - UF.from;
        if (0 == UF.length) return EF.i.cursor(LF);
        0 == ZF ? yF = 1 : ZF == UF.length && (yF = -1);
        let pF = ZF,
          uF = ZF;
        yF < 0 ? pF = (0, EF.Y)(UF.text, ZF, !1) : uF = (0, EF.Y)(UF.text, ZF);
        let HF = VF(UF.text.slice(pF, uF));
        for (; pF > 0;) {
          let FF = (0, EF.Y)(UF.text, pF, !1);
          if (VF(UF.text.slice(FF, pF)) != HF) break;
          pF = FF
        }
        for (; uF < UF.length;) {
          let FF = (0, EF.Y)(UF.text, uF);
          if (VF(UF.text.slice(uF, FF)) != HF) break;
          uF = FF
        }
        return EF.i.range(pF + UF.from, uF + UF.from)
      }(FF.state, LF, yF);
      {
        let VF = FF.docView.lineAt(LF, yF),
          UF = FF.state.doc.lineAt(VF ? VF.posAtEnd : LF),
          ZF = VF ? VF.posAtStart : UF.from,
          pF = VF ? VF.posAtEnd : UF.to;
        return pF < FF.state.doc.length && pF == UF.to && pF++, EF.i.range(ZF, pF)
      }
    }
    bE.scroll = FF => {
      FF.inputState.lastScrollTop = FF.scrollDOM.scrollTop, FF.inputState.lastScrollLeft = FF.scrollDOM.scrollLeft
    }, bE.wheel = bE.mousewheel = FF => {
      FF.inputState.lastWheelEvent = Date.now()
    }, eE.keydown = (FF, LF) => (FF.inputState.setSelectionOrigin("select"), 27 == LF.keyCode && 0 != FF.inputState.tabFocusMode && (FF.inputState.tabFocusMode = Date.now() + 2e3), !1), bE.touchstart = (FF, LF) => {
      let yF = FF.inputState,
        EF = LF.targetTouches[0];
      yF.lastTouchTime = Date.now(), EF && (yF.lastTouchX = EF.clientX, yF.lastTouchY = EF.clientY), yF.setSelectionOrigin("select.pointer")
    }, bE.touchmove = FF => {
      FF.inputState.setSelectionOrigin("select.pointer")
    }, eE.mousedown = (FF, LF) => {
      if (FF.observer.flush(), FF.inputState.lastTouchTime > Date.now() - 2e3) return !1;
      let yF = null;
      for (let EF of FF.state.facet(nL))
        if (yF = EF(FF, LF), yF) break;
      if (yF || 0 != LF.button || (yF = function(FF, LF) {
          let yF = FF.posAndSideAtCoords({
              x: LF.clientX,
              y: LF.clientY
            }, !1),
            VF = fE(LF),
            UF = FF.state.selection;
          return {
            update(FF) {
              FF.docChanged && (yF.pos = FF.changes.mapPos(yF.pos), UF = UF.map(FF.changes))
            },
            get(LF, ZF, pF) {
              let uF, HF = FF.posAndSideAtCoords({
                  x: LF.clientX,
                  y: LF.clientY
                }, !1),
                NF = wE(FF, HF.pos, HF.assoc, VF);
              if (yF.pos != HF.pos && !ZF) {
                let LF = wE(FF, yF.pos, yF.assoc, VF),
                  UF = Math.min(LF.from, NF.from),
                  ZF = Math.max(LF.to, NF.to);
                NF = UF < NF.from ? EF.i.range(UF, ZF, NF.assoc) : EF.i.range(ZF, UF, NF.assoc)
              }
              return ZF ? UF.replaceRange(UF.main.extend(NF.from, NF.to, NF.assoc)) : pF && 1 == VF && UF.AA.length > 1 && (uF = function(FF, LF) {
                for (let yF = 0; yF < FF.AA.length; yF++) {
                  let {
                    from: VF,
                    to: UF
                  } = FF.AA[yF];
                  if (VF <= LF && UF >= LF) return EF.i.create(FF.AA.slice(0, yF).concat(FF.AA.slice(yF + 1)), FF.mainIndex == yF ? 0 : FF.mainIndex - (FF.mainIndex > yF ? 1 : 0))
                }
                return null
              }(UF, HF.pos)) ? uF : pF ? UF.addRange(NF) : EF.i.create([NF])
            }
          }
        }(FF, LF)), yF) {
        let EF = !FF.hasFocus;
        FF.inputState.startMouseSelection(new GE(FF, LF, yF, EF)), EF && FF.observer.ignore((() => {
          yL(FF.contentDOM);
          let LF = FF.root.activeElement;
          LF && !LF.contains(FF.contentDOM) && LF.blur()
        }));
        let VF = FF.inputState.mouseSelection;
        if (VF) return VF.start(LF), !1 === VF.dragging
      } else FF.inputState.setSelectionOrigin("select.pointer");
      return !1
    };
    const aE = RF.ie && RF.ie_version <= 11;
    let RE = null,
      qE = 0,
      gE = 0;

    function fE(FF) {
      if (!aE) return FF.detail;
      let LF = RE,
        yF = gE;
      return RE = FF, gE = Date.now(), qE = !LF || yF > Date.now() - 400 && Math.abs(LF.clientX - FF.clientX) < 2 && Math.abs(LF.clientY - FF.clientY) < 2 ? (qE + 1) % 3 : 1
    }

    function tE(FF, LF, yF, EF) {
      if (!(yF = QE(FF.state, cL, yF))) return;
      let VF = FF.posAtCoords({
          x: LF.clientX,
          y: LF.clientY
        }, !1),
        {
          draggedContent: UF
        } = FF.inputState,
        ZF = EF && UF && function(FF, LF) {
          let yF = FF.state.facet(PL);
          return yF.length ? yF[0](LF) : RF.mac ? !LF.altKey : !LF.ctrlKey
        }(FF, LF) ? {
          from: UF.from,
          to: UF.to
        } : null,
        pF = {
          from: VF,
          insert: yF
        },
        uF = FF.state.changes(ZF ? [ZF, pF] : pF);
      FF.focus(), FF.dispatch({
        changes: uF,
        selection: {
          anchor: uF.mapPos(VF, -1),
          head: uF.mapPos(VF, 1)
        },
        userEvent: ZF ? "move.drop" : "input.drop"
      }), FF.inputState.draggedContent = null
    }
    eE.dragstart = (FF, LF) => {
      let {
        selection: {
          main: yF
        }
      } = FF.state;
      if (LF.target.draggable) {
        let VF = FF.docView.tile.nearest(LF.target);
        if (VF && VF.isWidget()) {
          let FF = VF.posAtStart,
            LF = FF + VF.length;
          (FF >= yF.to || LF <= yF.from) && (yF = EF.i.range(FF, LF))
        }
      }
      let {
        inputState: VF
      } = FF;
      return VF.mouseSelection && (VF.mouseSelection.dragging = !0), VF.draggedContent = yF, LF.dataTransfer && (LF.dataTransfer.setData("Text", QE(FF.state, mL, FF.state.sliceDoc(yF.from, yF.to))), LF.dataTransfer.effectAllowed = "copyMove"), !1
    }, eE.dragend = FF => (FF.inputState.draggedContent = null, !1), eE.drop = (FF, LF) => {
      if (!LF.dataTransfer) return !1;
      if (FF.state.readOnly) return !0;
      let yF = LF.dataTransfer.files;
      if (yF && yF.length) {
        let EF = Array(yF.length),
          VF = 0,
          UF = () => {
            ++VF == yF.length && tE(FF, LF, EF.filter((FF => null != FF)).join(FF.state.lineBreak), !1)
          };
        for (let FF = 0; FF < yF.length; FF++) {
          let LF = new FileReader;
          LF.onerror = UF, LF.onload = () => {
            /[\x00-\x08\x0e-\x1f]{2}/.test(LF.result) || (EF[FF] = LF.result), UF()
          }, LF.readAsText(yF[FF])
        }
        return !0
      } {
        let yF = LF.dataTransfer.getData("Text");
        if (yF) return tE(FF, LF, yF, !0), !0
      }
      return !1
    }, eE.paste = (FF, LF) => {
      if (FF.state.readOnly) return !0;
      FF.observer.flush();
      let yF = vE ? null : LF.clipboardData;
      return yF ? (ME(FF, yF.getData("text/plain") || yF.getData("text/uri-list")), !0) : (function(FF) {
        let LF = FF.dom.parentNode;
        if (!LF) return;
        let yF = LF.appendChild(document.createElement("textarea"));
        yF.style.cssText = "position: fixed; left: -10000px; top: 10px", yF.focus(), setTimeout((() => {
          FF.focus(), yF.remove(), ME(FF, yF.value)
        }), 50)
      }(FF), !1)
    };
    let XE = null;
    eE.copy = eE.cut = (FF, LF) => {
      if (!BF(FF.contentDOM, FF.observer.selectionRange)) return !1;
      let {
        text: yF,
        AA: EF,
        linewise: VF
      } = function(FF) {
        let LF = [],
          yF = [],
          EF = !1;
        for (let VF of FF.selection.AA) VF.empty || (LF.push(FF.sliceDoc(VF.from, VF.to)), yF.push(VF));
        if (!LF.length) {
          let VF = -1;
          for (let {
              from: EF
            }
            of FF.selection.AA) {
            let UF = FF.doc.lineAt(EF);
            UF.number > VF && (LF.push(UF.text), yF.push({
              from: UF.from,
              to: Math.min(FF.doc.length, UF.to + 1)
            })), VF = UF.number
          }
          EF = !0
        }
        return {
          text: QE(FF, mL, LF.join(FF.lineBreak)),
          AA: yF,
          linewise: EF
        }
      }(FF.state);
      if (!yF && !VF) return !1;
      XE = VF ? yF : null, "cut" != LF.type || FF.state.readOnly || FF.dispatch({
        changes: EF,
        scrollIntoView: !0,
        userEvent: "delete.cut"
      });
      let UF = vE ? null : LF.clipboardData;
      return UF ? (UF.clearData(), UF.setData("text/plain", yF), !0) : (function(FF, LF) {
        let yF = FF.dom.parentNode;
        if (!yF) return;
        let EF = yF.appendChild(document.createElement("textarea"));
        EF.style.cssText = "position: fixed; left: -10000px; top: 10px", EF.value = LF, EF.focus(), EF.selectionEnd = LF.length, EF.selectionStart = 0, setTimeout((() => {
          EF.remove(), FF.focus()
        }), 50)
      }(FF, yF), !1)
    };
    const kE = EF.d.define();

    function PE(FF, LF) {
      let yF = [];
      for (let EF of FF.facet(KL)) {
        let VF = EF(FF, LF);
        VF && yF.push(VF)
      }
      return yF.length ? FF.update({
        effects: yF,
        annotations: kE.of(!0)
      }) : null
    }

    function nE(FF) {
      setTimeout((() => {
        let LF = FF.hasFocus;
        if (LF != FF.inputState.notifiedFocused) {
          let yF = PE(FF.state, LF);
          yF ? FF.dispatch(yF) : FF.update([])
        }
      }), 10)
    }
    bE.focus = FF => {
      FF.inputState.lastFocusTime = Date.now(), FF.scrollDOM.scrollTop || !FF.inputState.lastScrollTop && !FF.inputState.lastScrollLeft || (FF.scrollDOM.scrollTop = FF.inputState.lastScrollTop, FF.scrollDOM.scrollLeft = FF.inputState.lastScrollLeft), nE(FF)
    }, bE.blur = FF => {
      FF.observer.clearSelectionRange(), nE(FF)
    }, bE.compositionstart = bE.compositionupdate = FF => {
      FF.observer.editContext || (null == FF.inputState.compositionFirstChange && (FF.inputState.compositionFirstChange = !0), FF.inputState.composing < 0 && (FF.inputState.composing = 0))
    }, bE.compositionend = FF => {
      FF.observer.editContext || (FF.inputState.composing = -1, FF.inputState.compositionEndedAt = Date.now(), FF.inputState.compositionPendingKey = !0, FF.inputState.compositionPendingChange = FF.observer.pendingRecords().length > 0, FF.inputState.compositionFirstChange = null, RF.chrome && RF.android ? FF.observer.flushSoon() : FF.inputState.compositionPendingChange ? Promise.resolve().then((() => FF.observer.flush())) : setTimeout((() => {
        FF.inputState.composing < 0 && FF.docView.hasComposition && FF.update([])
      }), 50))
    }, bE.contextmenu = FF => {
      FF.inputState.lastContextMenu = Date.now()
    }, eE.beforeinput = (FF, LF) => {
      var yF, EF;
      if ("insertText" != LF.inputType && "insertCompositionText" != LF.inputType || (FF.inputState.insertingText = LF.data, FF.inputState.insertingTextAt = Date.now()), "insertReplacementText" == LF.inputType && FF.observer.editContext) {
        let EF = null === (yF = LF.dataTransfer) || void 0 === yF ? void 0 : yF.getData("text/plain"),
          VF = LF.getTargetRanges();
        if (EF && VF.length) {
          let LF = VF[0],
            yF = FF.posAtDOM(LF.startContainer, LF.startOffset),
            UF = FF.posAtDOM(LF.endContainer, LF.endOffset);
          return UE(FF, {
            from: yF,
            to: UF,
            insert: FF.state.toText(EF)
          }, null), !0
        }
      }
      let VF;
      if (RF.chrome && RF.android && (VF = rE.find((FF => FF.inputType == LF.inputType))) && (FF.observer.delayAndroidKey(VF.key, VF.keyCode), "Backspace" == VF.key || "Delete" == VF.key)) {
        let LF = (null === (EF = window.visualViewport) || void 0 === EF ? void 0 : EF.height) || 0;
        setTimeout((() => {
          var yF;
          ((null === (yF = window.visualViewport) || void 0 === yF ? void 0 : yF.height) || 0) > LF + 10 && FF.hasFocus && (FF.contentDOM.blur(), FF.focus())
        }), 100)
      }
      return RF.ios && "deleteContentForward" == LF.inputType && FF.observer.flushSoon(), RF.safari && "insertText" == LF.inputType && FF.inputState.composing >= 0 && setTimeout((() => bE.compositionend(FF, LF)), 20), !1
    };
    const IE = new Set;
    const DE = ["pre-wrap", "normal", "pre-line", "break-spaces"];
    let WE = !1;

    function KE() {
      WE = !1
    }
    class cE {
      constructor(FF) {
        this.lineWrapping = FF, this.doc = EF.H.empty, this.heightSamples = {}, this.lineHeight = 14, this.charWidth = 7, this.textHeight = 14, this.lineLength = 30
      }
      heightForGap(FF, LF) {
        let yF = this.doc.lineAt(LF).number - this.doc.lineAt(FF).number + 1;
        return this.lineWrapping && (yF += Math.max(0, Math.ceil((LF - FF - yF * this.lineLength * .5) / this.lineLength))), this.lineHeight * yF
      }
      heightForLine(FF) {
        if (!this.lineWrapping) return this.lineHeight;
        return (1 + Math.max(0, Math.ceil((FF - this.lineLength) / Math.max(1, this.lineLength - 5)))) * this.lineHeight
      }
      setDoc(FF) {
        return this.doc = FF, this
      }
      mustRefreshForWrapping(FF) {
        return DE.indexOf(FF) > -1 != this.lineWrapping
      }
      mustRefreshForHeights(FF) {
        let LF = !1;
        for (let yF = 0; yF < FF.length; yF++) {
          let EF = FF[yF];
          EF < 0 ? yF++ : this.heightSamples[Math.floor(10 * EF)] || (LF = !0, this.heightSamples[Math.floor(10 * EF)] = !0)
        }
        return LF
      }
      refresh(FF, LF, yF, EF, VF, UF) {
        let ZF = DE.indexOf(FF) > -1,
          pF = Math.abs(LF - this.lineHeight) > .3 || this.lineWrapping != ZF || Math.abs(yF - this.charWidth) > .1;
        if (this.lineWrapping = ZF, this.lineHeight = LF, this.charWidth = yF, this.textHeight = EF, this.lineLength = VF, pF) {
          this.heightSamples = {};
          for (let FF = 0; FF < UF.length; FF++) {
            let LF = UF[FF];
            LF < 0 ? FF++ : this.heightSamples[Math.floor(10 * LF)] = !0
          }
        }
        return pF
      }
    }
    class mE {
      constructor(FF, LF) {
        this.from = FF, this.heights = LF, this.index = 0
      }
      get more() {
        return this.index < this.heights.length
      }
    }
    class hE {
      constructor(FF, LF, yF, EF, VF) {
        this.from = FF, this.length = LF, this.top = yF, this.height = EF, this._content = VF
      }
      get type() {
        return "number" == typeof this._content ? PF.Text : Array.isArray(this._content) ? this._content : this._content.type
      }
      get to() {
        return this.from + this.length
      }
      get bottom() {
        return this.top + this.height
      }
      get widget() {
        return this._content instanceof WF ? this._content.widget : null
      }
      get widgetLineBreaks() {
        return "number" == typeof this._content ? this._content : 0
      }
      join(FF) {
        let LF = (Array.isArray(this._content) ? this._content : [this]).concat(Array.isArray(FF._content) ? FF._content : [FF]);
        return new hE(this.from, this.length + FF.length, this.top, this.height + FF.height, LF)
      }
    }
    var zE = function(FF) {
      return FF[FF.ByPos = 0] = "ByPos", FF[FF.ByHeight = 1] = "ByHeight", FF[FF.ByPosNoHeight = 2] = "ByPosNoHeight", FF
    }(zE || (zE = {}));
    const BE = .001;
    class oE {
      constructor(FF, LF) {
        let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.length = FF, this.height = LF, this.flags = yF
      }
      get outdated() {
        return (2 & this.flags) > 0
      }
      set outdated(FF) {
        this.flags = (FF ? 2 : 0) | -3 & this.flags
      }
      setHeight(FF) {
        this.height != FF && (Math.abs(this.height - FF) > BE && (WE = !0), this.height = FF)
      }
      replace(FF, LF, yF) {
        return oE.of(yF)
      }
      decomposeLeft(FF, LF) {
        LF.push(this)
      }
      decomposeRight(FF, LF) {
        LF.push(this)
      }
      applyChanges(FF, LF, yF, EF) {
        let VF = this,
          UF = yF.doc;
        for (let ZF = EF.length - 1; ZF >= 0; ZF--) {
          let {
            fromA: pF,
            toA: uF,
            fromB: HF,
            toB: NF
          } = EF[ZF], rF = VF.lineAt(pF, zE.ByPosNoHeight, yF.setDoc(LF), 0, 0), AF = rF.to >= uF ? rF : VF.lineAt(uF, zE.ByPosNoHeight, yF, 0, 0);
          for (NF += AF.to - uF, uF = AF.to; ZF > 0 && rF.from <= EF[ZF - 1].toA;) pF = EF[ZF - 1].fromA, HF = EF[ZF - 1].fromB, ZF--, pF < rF.from && (rF = VF.lineAt(pF, zE.ByPosNoHeight, yF, 0, 0));
          HF += rF.from - pF, pF = rF.from;
          let CF = TE.build(yF.setDoc(UF), FF, HF, NF);
          VF = sE(VF, VF.replace(pF, uF, CF))
        }
        return VF.updateHeight(yF, 0)
      }
      static empty() {
        return new OE(0, 0, 0)
      }
      static of (FF) {
        if (1 == FF.length) return FF[0];
        let LF = 0,
          yF = FF.length,
          EF = 0,
          VF = 0;
        for (;;)
          if (LF == yF)
            if (EF > 2 * VF) {
              let VF = FF[LF - 1];
              VF.break ? FF.splice(--LF, 1, VF.left, null, VF.right) : FF.splice(--LF, 1, VF.left, VF.right), yF += 1 + VF.break, EF -= VF.size
            } else {
              if (!(VF > 2 * EF)) break;
              {
                let LF = FF[yF];
                LF.break ? FF.splice(yF, 1, LF.left, null, LF.right) : FF.splice(yF, 1, LF.left, LF.right), yF += 2 + LF.break, VF -= LF.size
              }
            }
        else if (EF < VF) {
          let yF = FF[LF++];
          yF && (EF += yF.size)
        } else {
          let LF = FF[--yF];
          LF && (VF += LF.size)
        }
        let UF = 0;
        return null == FF[LF - 1] ? (UF = 1, LF--) : null == FF[LF] && (UF = 1, yF++), new YE(oE.of(FF.slice(0, LF)), UF, oE.of(FF.slice(yF)))
      }
    }

    function sE(FF, LF) {
      return FF == LF ? FF : (FF.constructor != LF.constructor && (WE = !0), LF)
    }
    oE.prototype.size = 1;
    const SE = nF.replace({});
    class lE extends oE {
      constructor(FF, LF, yF) {
        super(FF, LF), this.deco = yF, this.spaceAbove = 0
      }
      mainBlock(FF, LF) {
        return new hE(LF, this.length, FF + this.spaceAbove, this.height - this.spaceAbove, this.deco || 0)
      }
      blockAt(FF, LF, yF, EF) {
        return this.spaceAbove && FF < yF + this.spaceAbove ? new hE(EF, 0, yF, this.spaceAbove, SE) : this.mainBlock(yF, EF)
      }
      lineAt(FF, LF, yF, EF, VF) {
        let UF = this.mainBlock(EF, VF);
        return this.spaceAbove ? this.blockAt(0, yF, EF, VF).join(UF) : UF
      }
      forEachLine(FF, LF, yF, EF, VF, UF) {
        FF <= VF + this.length && LF >= VF && UF(this.lineAt(0, zE.ByPos, yF, EF, VF))
      }
      setMeasuredHeight(FF) {
        let LF = FF.heights[FF.index++];
        LF < 0 ? (this.spaceAbove = -LF, LF = FF.heights[FF.index++]) : this.spaceAbove = 0, this.setHeight(LF)
      }
      updateHeight(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          yF = arguments.length > 3 ? arguments[3] : void 0;
        return yF && yF.from <= LF && yF.more && this.setMeasuredHeight(yF), this.outdated = !1, this
      }
      toString() {
        return `block(${this.length})`
      }
    }
    class OE extends lE {
      constructor(FF, LF, yF) {
        super(FF, LF, null), this.collapsed = 0, this.widgetHeight = 0, this.breaks = 0, this.spaceAbove = yF
      }
      mainBlock(FF, LF) {
        return new hE(LF, this.length, FF + this.spaceAbove, this.height - this.spaceAbove, this.breaks)
      }
      replace(FF, LF, yF) {
        let EF = yF[0];
        return 1 == yF.length && (EF instanceof OE || EF instanceof jE && 4 & EF.flags) && Math.abs(this.length - EF.length) < 10 ? (EF instanceof jE ? EF = new OE(EF.length, this.height, this.spaceAbove) : EF.height = this.height, this.outdated || (EF.outdated = !1), EF) : oE.of(yF)
      }
      updateHeight(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          yF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          EF = arguments.length > 3 ? arguments[3] : void 0;
        return EF && EF.from <= LF && EF.more ? this.setMeasuredHeight(EF) : (yF || this.outdated) && (this.spaceAbove = 0, this.setHeight(Math.max(this.widgetHeight, FF.heightForLine(this.length - this.collapsed)) + this.breaks * FF.lineHeight)), this.outdated = !1, this
      }
      toString() {
        return `line(${this.length}${this.collapsed?-this.collapsed:""}${this.widgetHeight?":"+this.widgetHeight:""})`
      }
    }
    class jE extends oE {
      constructor(FF) {
        super(FF, 0)
      }
      heightMetrics(FF, LF) {
        let yF, EF = FF.doc.lineAt(LF).number,
          VF = FF.doc.lineAt(LF + this.length).number,
          UF = VF - EF + 1,
          ZF = 0;
        if (FF.lineWrapping) {
          let LF = Math.min(this.height, FF.lineHeight * UF);
          yF = LF / UF, this.length > UF + 1 && (ZF = (this.height - LF) / (this.length - UF - 1))
        } else yF = this.height / UF;
        return {
          firstLine: EF,
          lastLine: VF,
          perLine: yF,
          perChar: ZF
        }
      }
      blockAt(FF, LF, yF, EF) {
        let {
          firstLine: VF,
          lastLine: UF,
          perLine: ZF,
          perChar: pF
        } = this.heightMetrics(LF, EF);
        if (LF.lineWrapping) {
          let VF = EF + (FF < LF.lineHeight ? 0 : Math.round(Math.max(0, Math.min(1, (FF - yF) / this.height)) * this.length)),
            UF = LF.doc.lineAt(VF),
            uF = ZF + UF.length * pF,
            HF = Math.max(yF, FF - uF / 2);
          return new hE(UF.from, UF.length, HF, uF, 0)
        } {
          let EF = Math.max(0, Math.min(UF - VF, Math.floor((FF - yF) / ZF))),
            {
              from: pF,
              length: uF
            } = LF.doc.line(VF + EF);
          return new hE(pF, uF, yF + ZF * EF, ZF, 0)
        }
      }
      lineAt(FF, LF, yF, EF, VF) {
        if (LF == zE.ByHeight) return this.blockAt(FF, yF, EF, VF);
        if (LF == zE.ByPosNoHeight) {
          let {
            from: LF,
            to: EF
          } = yF.doc.lineAt(FF);
          return new hE(LF, EF - LF, 0, 0, 0)
        }
        let {
          firstLine: UF,
          perLine: ZF,
          perChar: pF
        } = this.heightMetrics(yF, VF), uF = yF.doc.lineAt(FF), HF = ZF + uF.length * pF, NF = uF.number - UF, rF = EF + ZF * NF + pF * (uF.from - VF - NF);
        return new hE(uF.from, uF.length, Math.max(EF, Math.min(rF, EF + this.height - HF)), HF, 0)
      }
      forEachLine(FF, LF, yF, EF, VF, UF) {
        FF = Math.max(FF, VF), LF = Math.min(LF, VF + this.length);
        let {
          firstLine: ZF,
          perLine: pF,
          perChar: uF
        } = this.heightMetrics(yF, VF);
        for (let HF = FF, NF = EF; HF <= LF;) {
          let LF = yF.doc.lineAt(HF);
          if (HF == FF) {
            let yF = LF.number - ZF;
            NF += pF * yF + uF * (FF - VF - yF)
          }
          let EF = pF + uF * LF.length;
          UF(new hE(LF.from, LF.length, NF, EF, 0)), NF += EF, HF = LF.to + 1
        }
      }
      replace(FF, LF, yF) {
        let EF = this.length - LF;
        if (EF > 0) {
          let FF = yF[yF.length - 1];
          FF instanceof jE ? yF[yF.length - 1] = new jE(FF.length + EF) : yF.push(null, new jE(EF - 1))
        }
        if (FF > 0) {
          let LF = yF[0];
          LF instanceof jE ? yF[0] = new jE(FF + LF.length) : yF.unshift(new jE(FF - 1), null)
        }
        return oE.of(yF)
      }
      decomposeLeft(FF, LF) {
        LF.push(new jE(FF - 1), null)
      }
      decomposeRight(FF, LF) {
        LF.push(null, new jE(this.length - FF - 1))
      }
      updateHeight(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          yF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          EF = arguments.length > 3 ? arguments[3] : void 0,
          VF = LF + this.length;
        if (EF && EF.from <= LF + this.length && EF.more) {
          let yF = [],
            UF = Math.max(LF, EF.from),
            ZF = -1;
          for (EF.from > LF && yF.push(new jE(EF.from - LF - 1).updateHeight(FF, LF)); UF <= VF && EF.more;) {
            let LF = FF.doc.lineAt(UF).length;
            yF.length && yF.push(null);
            let VF = EF.heights[EF.index++],
              pF = 0;
            VF < 0 && (pF = -VF, VF = EF.heights[EF.index++]), -1 == ZF ? ZF = VF : Math.abs(VF - ZF) >= BE && (ZF = -2);
            let uF = new OE(LF, VF, pF);
            uF.outdated = !1, yF.push(uF), UF += LF + 1
          }
          UF <= VF && yF.push(null, new jE(VF - UF).updateHeight(FF, UF));
          let pF = oE.of(yF);
          return (ZF < 0 || Math.abs(pF.height - this.height) >= BE || Math.abs(ZF - this.heightMetrics(FF, LF).perLine) >= BE) && (WE = !0), sE(this, pF)
        }
        return (yF || this.outdated) && (this.setHeight(FF.heightForGap(LF, LF + this.length)), this.outdated = !1), this
      }
      toString() {
        return `gap(${this.length})`
      }
    }
    class YE extends oE {
      constructor(FF, LF, yF) {
        super(FF.length + LF + yF.length, FF.height + yF.height, LF | (FF.outdated || yF.outdated ? 2 : 0)), this.left = FF, this.right = yF, this.size = FF.size + yF.size
      }
      get break() {
        return 1 & this.flags
      }
      blockAt(FF, LF, yF, EF) {
        let VF = yF + this.left.height;
        return FF < VF ? this.left.blockAt(FF, LF, yF, EF) : this.right.blockAt(FF, LF, VF, EF + this.left.length + this.break)
      }
      lineAt(FF, LF, yF, EF, VF) {
        let UF = EF + this.left.height,
          ZF = VF + this.left.length + this.break,
          pF = LF == zE.ByHeight ? FF < UF : FF < ZF,
          uF = pF ? this.left.lineAt(FF, LF, yF, EF, VF) : this.right.lineAt(FF, LF, yF, UF, ZF);
        if (this.break || (pF ? uF.to < ZF : uF.from > ZF)) return uF;
        let HF = LF == zE.ByPosNoHeight ? zE.ByPosNoHeight : zE.ByPos;
        return pF ? uF.join(this.right.lineAt(ZF, HF, yF, UF, ZF)) : this.left.lineAt(ZF, HF, yF, EF, VF).join(uF)
      }
      forEachLine(FF, LF, yF, EF, VF, UF) {
        let ZF = EF + this.left.height,
          pF = VF + this.left.length + this.break;
        if (this.break) FF < pF && this.left.forEachLine(FF, LF, yF, EF, VF, UF), LF >= pF && this.right.forEachLine(FF, LF, yF, ZF, pF, UF);
        else {
          let uF = this.lineAt(pF, zE.ByPos, yF, EF, VF);
          FF < uF.from && this.left.forEachLine(FF, uF.from - 1, yF, EF, VF, UF), uF.to >= FF && uF.from <= LF && UF(uF), LF > uF.to && this.right.forEachLine(uF.to + 1, LF, yF, ZF, pF, UF)
        }
      }
      replace(FF, LF, yF) {
        let EF = this.left.length + this.break;
        if (LF < EF) return this.balanced(this.left.replace(FF, LF, yF), this.right);
        if (FF > this.left.length) return this.balanced(this.left, this.right.replace(FF - EF, LF - EF, yF));
        let VF = [];
        FF > 0 && this.decomposeLeft(FF, VF);
        let UF = VF.length;
        for (let ZF of yF) VF.push(ZF);
        if (FF > 0 && xE(VF, UF - 1), LF < this.length) {
          let FF = VF.length;
          this.decomposeRight(LF, VF), xE(VF, FF)
        }
        return oE.of(VF)
      }
      decomposeLeft(FF, LF) {
        let yF = this.left.length;
        if (FF <= yF) return this.left.decomposeLeft(FF, LF);
        LF.push(this.left), this.break && (yF++, FF >= yF && LF.push(null)), FF > yF && this.right.decomposeLeft(FF - yF, LF)
      }
      decomposeRight(FF, LF) {
        let yF = this.left.length,
          EF = yF + this.break;
        if (FF >= EF) return this.right.decomposeRight(FF - EF, LF);
        FF < yF && this.left.decomposeRight(FF, LF), this.break && FF < EF && LF.push(null), LF.push(this.right)
      }
      balanced(FF, LF) {
        return FF.size > 2 * LF.size || LF.size > 2 * FF.size ? oE.of(this.break ? [FF, null, LF] : [FF, LF]) : (this.left = sE(this.left, FF), this.right = sE(this.right, LF), this.setHeight(FF.height + LF.height), this.outdated = FF.outdated || LF.outdated, this.size = FF.size + LF.size, this.length = FF.length + this.break+LF.length, this)
      }
      updateHeight(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          yF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          EF = arguments.length > 3 ? arguments[3] : void 0,
          {
            left: VF,
            right: UF
          } = this,
          ZF = LF + VF.length + this.break,
          pF = null;
        return EF && EF.from <= LF + VF.length && EF.more ? pF = VF = VF.updateHeight(FF, LF, yF, EF) : VF.updateHeight(FF, LF, yF), EF && EF.from <= ZF + UF.length && EF.more ? pF = UF = UF.updateHeight(FF, ZF, yF, EF) : UF.updateHeight(FF, ZF, yF), pF ? this.balanced(VF, UF) : (this.height = this.left.height + this.right.height, this.outdated = !1, this)
      }
      toString() {
        return this.left + (this.break ? " " : "-") + this.right
      }
    }

    function xE(FF, LF) {
      let yF, EF;
      null == FF[LF] && (yF = FF[LF - 1]) instanceof jE && (EF = FF[LF + 1]) instanceof jE && FF.splice(LF - 1, 3, new jE(yF.length + 1 + EF.length))
    }
    class TE {
      constructor(FF, LF) {
        this.pos = FF, this.oracle = LF, this.nodes = [], this.lineStart = -1, this.lineEnd = -1, this.covering = null, this.writtenTo = FF
      }
      get isCovered() {
        return this.covering && this.nodes[this.nodes.length - 1] == this.covering
      }
      span(FF, LF) {
        if (this.lineStart > -1) {
          let FF = Math.min(LF, this.lineEnd),
            yF = this.nodes[this.nodes.length - 1];
          yF instanceof OE ? yF.length += FF - this.pos : (FF > this.pos || !this.isCovered) && this.nodes.push(new OE(FF - this.pos, -1, 0)), this.writtenTo = FF, LF > FF && (this.nodes.push(null), this.writtenTo++, this.lineStart = -1)
        }
        this.pos = LF
      }
      point(FF, LF, yF) {
        if (FF < LF || yF.heightRelevant) {
          let EF = yF.widget ? yF.widget.estimatedHeight : 0,
            VF = yF.widget ? yF.widget.lineBreaks : 0;
          EF < 0 && (EF = this.oracle.lineHeight);
          let UF = LF - FF;
          yF.block ? this.OEF(new lE(UF, EF, yF)) : (UF || VF || EF >= 5) && this.addLineDeco(EF, VF, UF)
        } else LF > FF && this.span(FF, LF);
        this.lineEnd > -1 && this.lineEnd < this.pos && (this.lineEnd = this.oracle.doc.lineAt(this.pos).to)
      }
      enterLine() {
        if (this.lineStart > -1) return;
        let {
          from: FF,
          to: LF
        } = this.oracle.doc.lineAt(this.pos);
        this.lineStart = FF, this.lineEnd = LF, this.writtenTo < FF && ((this.writtenTo < FF - 1 || null == this.nodes[this.nodes.length - 1]) && this.nodes.push(this.blankContent(this.writtenTo, FF - 1)), this.nodes.push(null)), this.pos > FF && this.nodes.push(new OE(this.pos - FF, -1, 0)), this.writtenTo = this.pos
      }
      blankContent(FF, LF) {
        let yF = new jE(LF - FF);
        return this.oracle.doc.lineAt(FF).to == LF && (yF.flags |= 4), yF
      }
      ensureLine() {
        this.enterLine();
        let FF = this.nodes.length ? this.nodes[this.nodes.length - 1] : null;
        if (FF instanceof OE) return FF;
        let LF = new OE(0, -1, 0);
        return this.nodes.push(LF), LF
      }
      OEF(FF) {
        this.enterLine();
        let LF = FF.deco;
        LF && LF.startSide > 0 && !this.isCovered && this.ensureLine(), this.nodes.push(FF), this.writtenTo = this.pos = this.pos + FF.length, LF && LF.endSide > 0 && (this.covering = FF)
      }
      addLineDeco(FF, LF, yF) {
        let EF = this.ensureLine();
        EF.length += yF, EF.collapsed += yF, EF.widgetHeight = Math.max(EF.widgetHeight, FF), EF.breaks += LF, this.writtenTo = this.pos = this.pos + yF
      }
      finish(FF) {
        let LF = 0 == this.nodes.length ? null : this.nodes[this.nodes.length - 1];
        !(this.lineStart > -1) || LF instanceof OE || this.isCovered ? (this.writtenTo < this.pos || null == LF) && this.nodes.push(this.blankContent(this.writtenTo, this.pos)) : this.nodes.push(new OE(0, -1, 0));
        let yF = FF;
        for (let EF of this.nodes) EF instanceof OE && EF.updateHeight(this.oracle, yF), yF += EF ? EF.length : 1;
        return this.nodes
      }
      static build(FF, LF, yF, VF) {
        let UF = new TE(yF, FF);
        return EF.u.spans(LF, yF, VF, UF, 0), UF.finish(yF)
      }
    }
    class iE {
      constructor() {
        this.changes = []
      }
      compareRange() {}
      comparePoint(FF, LF, yF, EF) {
        (FF < LF || yF && yF.heightRelevant || EF && EF.heightRelevant) && cF(FF, LF, this.changes, 5)
      }
    }

    function dE(FF, LF) {
      let yF = FF.getBoundingClientRect(),
        EF = FF.ownerDocument,
        VF = EF.defaultView || window,
        UF = Math.max(0, yF.left),
        ZF = Math.min(VF.innerWidth, yF.right),
        pF = Math.max(0, yF.top),
        uF = Math.min(VF.innerHeight, yF.bottom);
      for (let HF = FF.parentNode; HF && HF != EF.body;)
        if (1 == HF.nodeType) {
          let LF = HF,
            yF = window.getComputedStyle(LF);
          if ((LF.scrollHeight > LF.clientHeight || LF.scrollWidth > LF.clientWidth) && "visible" != yF.overflow) {
            let yF = LF.getBoundingClientRect();
            UF = Math.max(UF, yF.left), ZF = Math.min(ZF, yF.right), pF = Math.max(pF, yF.top), uF = Math.min(HF == FF.parentNode ? VF.innerHeight : uF, yF.bottom)
          }
          HF = "absolute" == yF.position || "fixed" == yF.position ? LF.offsetParent : LF.parentNode
        } else {
          if (11 != HF.nodeType) break;
          HF = HF.host
        } return {
        left: UF - yF.left,
        right: Math.max(UF, ZF) - yF.left,
        top: pF - (yF.top + LF),
        bottom: Math.max(pF, uF) - (yF.top + LF)
      }
    }

    function FV(FF, LF) {
      let yF = FF.getBoundingClientRect();
      return {
        left: 0,
        right: yF.right - yF.left,
        top: LF,
        bottom: yF.bottom - (yF.top + LF)
      }
    }
    class LV {
      constructor(FF, LF, yF, EF) {
        this.from = FF, this.to = LF, this.size = yF, this.displaySize = EF
      }
      static same(FF, LF) {
        if (FF.length != LF.length) return !1;
        for (let yF = 0; yF < FF.length; yF++) {
          let EF = FF[yF],
            VF = LF[yF];
          if (EF.from != VF.from || EF.to != VF.to || EF.size != VF.size) return !1
        }
        return !0
      }
      draw(FF, LF) {
        return nF.replace({
          widget: new yV(this.displaySize * (LF ? FF.scaleY : FF.scaleX), LF)
        }).range(this.from, this.to)
      }
    }
    class yV extends kF {
      constructor(FF, LF) {
        super(), this.size = FF, this.vertical = LF
      }
      eq(FF) {
        return FF.size == this.size && FF.vertical == this.vertical
      }
      toDOM() {
        let FF = document.createElement("div");
        return this.vertical ? FF.style.height = this.size + "px" : (FF.style.width = this.size + "px", FF.style.height = "2px", FF.style.display = "inline-block"), FF
      }
      get estimatedHeight() {
        return this.vertical ? this.size : -1
      }
    }
    class EV {
      constructor(FF, LF) {
        this.view = FF, this.state = LF, this.pixelViewport = {
          left: 0,
          right: window.innerWidth,
          top: 0,
          bottom: 0
        }, this.inView = !0, this.paddingTop = 0, this.paddingBottom = 0, this.contentDOMWidth = 0, this.contentDOMHeight = 0, this.editorHeight = 0, this.editorWidth = 0, this.scaleX = 1, this.scaleY = 1, this.scrollOffset = 0, this.scrolledToBottom = !1, this.scrollAnchorPos = 0, this.scrollAnchorHeight = -1, this.scaler = pV, this.scrollTarget = null, this.printing = !1, this.mustMeasureContent = !0, this.defaultTextDirection = HL.LTR, this.kyF = [], this.mustEnforceCursorAssoc = !1;
        let yF = LF.facet(dL).some((FF => "function" != typeof FF && "cm-lineWrapping" == FF.class));
        this.heightOracle = new cE(yF), this.stateDeco = uV(LF), this.heightMap = oE.empty().applyChanges(this.stateDeco, EF.H.empty, this.heightOracle.setDoc(LF.doc), [new Hy(0, 0, 0, LF.doc.length)]);
        for (let EF = 0; EF < 2 && (this.viewport = this.getViewport(0, null), this.updateForViewport()); EF++);
        this.updateViewportLines(), this.lineGaps = this.ensureLineGaps([]), this.lineGapDeco = nF.set(this.lineGaps.map((FF => FF.draw(this, !1)))), this.scrollParent = FF.scrollDOM, this.computeVisibleRanges()
      }
      updateForViewport() {
        let FF = [this.viewport],
          {
            main: LF
          } = this.state.selection;
        for (let yF = 0; yF <= 1; yF++) {
          let EF = yF ? LF.head : LF.anchor;
          if (!FF.some((FF => {
              let {
                from: LF,
                to: yF
              } = FF;
              return EF >= LF && EF <= yF
            }))) {
            let {
              from: LF,
              to: yF
            } = this.lineBlockAt(EF);
            FF.push(new VV(LF, yF))
          }
        }
        return this.viewports = FF.sort(((FF, LF) => FF.from - LF.from)), this.updateScaler()
      }
      updateScaler() {
        let FF = this.scaler;
        return this.scaler = this.heightMap.height <= 7e6 ? pV : new HV(this.heightOracle, this.heightMap, this.viewports), FF.eq(this.scaler) ? 0 : 2
      }
      updateViewportLines() {
        this.viewportLines = [], this.heightMap.forEachLine(this.viewport.from, this.viewport.to, this.heightOracle.setDoc(this.state.doc), 0, 0, (FF => {
          this.viewportLines.push(NV(FF, this.scaler))
        }))
      }
      update(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.state = FF.state;
        let yF = this.stateDeco;
        this.stateDeco = uV(this.state);
        let VF = FF.changedRanges,
          UF = Hy.extendWithRanges(VF, function(FF, LF, yF) {
            let VF = new iE;
            return EF.u.compare(FF, LF, yF, VF, 0), VF.changes
          }(yF, this.stateDeco, FF ? FF.changes : EF.ChangeSet.empty(this.state.doc.length))),
          ZF = this.heightMap.height,
          pF = this.scrolledToBottom ? null : this.scrollAnchorAt(this.scrollOffset);
        KE(), this.heightMap = this.heightMap.applyChanges(this.stateDeco, FF.startState.doc, this.heightOracle.setDoc(this.state.doc), UF), (this.heightMap.height != ZF || WE) && (FF.flags |= 2), pF ? (this.scrollAnchorPos = FF.changes.mapPos(pF.from, -1), this.scrollAnchorHeight = pF.top) : (this.scrollAnchorPos = -1, this.scrollAnchorHeight = ZF);
        let uF = UF.length ? this.mapViewport(this.viewport, FF.changes) : this.viewport;
        (LF && (LF.range.head < uF.from || LF.range.head > uF.to) || !this.viewportIsAppropriate(uF)) && (uF = this.getViewport(0, LF));
        let HF = uF.from != this.viewport.from || uF.to != this.viewport.to;
        this.viewport = uF, FF.flags |= this.updateForViewport(), (HF || !FF.changes.empty || 2 & FF.flags) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(this.mapLineGaps(this.lineGaps, FF.changes))), FF.flags |= this.computeVisibleRanges(FF.changes), LF && (this.scrollTarget = LF), !this.mustEnforceCursorAssoc && (FF.selectionSet || FF.focusChanged) && FF.view.lineWrapping && FF.state.selection.main.empty && FF.state.selection.main.assoc && !FF.state.facet(zL) && (this.mustEnforceCursorAssoc = !0)
      }
      measure() {
        let {
          view: FF
        } = this, LF = FF.contentDOM, yF = window.getComputedStyle(LF), VF = this.heightOracle, UF = yF.whiteSpace;
        this.defaultTextDirection = "rtl" == yF.direction ? HL.RTL : HL.LTR;
        let ZF = this.heightOracle.mustRefreshForWrapping(UF) || "refresh" === this.mustMeasureContent,
          pF = LF.getBoundingClientRect(),
          uF = ZF || this.mustMeasureContent || this.contentDOMHeight != pF.height;
        this.contentDOMHeight = pF.height, this.mustMeasureContent = !1;
        let HF = 0,
          NF = 0;
        if (pF.width && pF.height) {
          let {
            scaleX: FF,
            scaleY: yF
          } = TF(LF, pF);
          (FF > .005 && Math.abs(this.scaleX - FF) > .005 || yF > .005 && Math.abs(this.scaleY - yF) > .005) && (this.scaleX = FF, this.scaleY = yF, HF |= 16, ZF = uF = !0)
        }
        let rF = (parseInt(yF.paddingTop) || 0) * this.scaleY,
          AF = (parseInt(yF.paddingBottom) || 0) * this.scaleY;
        this.paddingTop == rF && this.paddingBottom == AF || (this.paddingTop = rF, this.paddingBottom = AF, HF |= 18), this.editorWidth != FF.scrollDOM.clientWidth && (VF.lineWrapping && (uF = !0), this.editorWidth = FF.scrollDOM.clientWidth, HF |= 16);
        let CF = iF(this.view.contentDOM, !1).y;
        CF != this.scrollParent && (this.scrollParent = CF, this.scrollAnchorHeight = -1, this.scrollOffset = 0);
        let JF = this.getScrollOffset();
        this.scrollOffset != JF && (this.scrollAnchorHeight = -1, this.scrollOffset = JF), this.scrolledToBottom = UL(this.scrollParent || FF.win);
        let GF = (this.printing ? FV : dE)(LF, this.paddingTop),
          eF = GF.top - this.pixelViewport.top,
          bF = GF.bottom - this.pixelViewport.bottom;
        this.pixelViewport = GF;
        let vF = this.pixelViewport.bottom > this.pixelViewport.top && this.pixelViewport.right > this.pixelViewport.left;
        if (vF != this.inView && (this.inView = vF, vF && (uF = !0)), !this.inView && !this.scrollTarget && ! function(FF) {
            let LF = FF.getBoundingClientRect(),
              yF = FF.ownerDocument.defaultView || window;
            return LF.left < yF.innerWidth && LF.right > 0 && LF.top < yF.innerHeight && LF.bottom > 0
          }(FF.dom)) return 0;
        let QF = pF.width;
        if (this.contentDOMWidth == QF && this.editorHeight == FF.scrollDOM.clientHeight || (this.contentDOMWidth = pF.width, this.editorHeight = FF.scrollDOM.clientHeight, HF |= 16), uF) {
          let LF = FF.docView.measureVisibleLineHeights(this.viewport);
          if (VF.mustRefreshForHeights(LF) && (ZF = !0), ZF || VF.lineWrapping && Math.abs(QF - this.contentDOMWidth) > VF.charWidth) {
            let {
              lineHeight: yF,
              charWidth: EF,
              textHeight: pF
            } = FF.docView.measureTextSize();
            ZF = yF > 0 && VF.refresh(UF, yF, EF, pF, Math.max(5, QF / EF), LF), ZF && (FF.docView.minWidth = 0, HF |= 16)
          }
          eF > 0 && bF > 0 ? NF = Math.max(eF, bF) : eF < 0 && bF < 0 && (NF = Math.min(eF, bF)), KE();
          for (let yF of this.viewports) {
            let UF = yF.from == this.viewport.from ? LF : FF.docView.measureVisibleLineHeights(yF);
            this.heightMap = (ZF ? oE.empty().applyChanges(this.stateDeco, EF.H.empty, this.heightOracle, [new Hy(0, 0, 0, FF.state.doc.length)]) : this.heightMap).updateHeight(VF, 0, ZF, new mE(yF.from, UF))
          }
          WE && (HF |= 2)
        }
        let MF = !this.viewportIsAppropriate(this.viewport, NF) || this.scrollTarget && (this.scrollTarget.range.head < this.viewport.from || this.scrollTarget.range.head > this.viewport.to);
        return MF && (2 & HF && (HF |= this.updateScaler()), this.viewport = this.getViewport(NF, this.scrollTarget), HF |= this.updateForViewport()), (2 & HF || MF) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(ZF ? [] : this.lineGaps, FF)), HF |= this.computeVisibleRanges(), this.mustEnforceCursorAssoc && (this.mustEnforceCursorAssoc = !1, FF.docView.enforceCursorAssoc()), HF
      }
      get visibleTop() {
        return this.scaler.fromDOM(this.pixelViewport.top)
      }
      get visibleBottom() {
        return this.scaler.fromDOM(this.pixelViewport.bottom)
      }
      getViewport(FF, LF) {
        let yF = .5 - Math.max(-.5, Math.min(.5, FF / 1e3 / 2)),
          EF = this.heightMap,
          VF = this.heightOracle,
          {
            visibleTop: UF,
            visibleBottom: ZF
          } = this,
          pF = new VV(EF.lineAt(UF - 1e3 * yF, zE.ByHeight, VF, 0, 0).from, EF.lineAt(ZF + 1e3 * (1 - yF), zE.ByHeight, VF, 0, 0).to);
        if (LF) {
          let {
            head: FF
          } = LF.range;
          if (FF < pF.from || FF > pF.to) {
            let yF, UF = Math.min(this.editorHeight, this.pixelViewport.bottom - this.pixelViewport.top),
              ZF = EF.lineAt(FF, zE.ByPos, VF, 0, 0);
            yF = "center" == LF.y ? (ZF.top + ZF.bottom) / 2 - UF / 2 : "start" == LF.y || "nearest" == LF.y && FF < pF.from ? ZF.top : ZF.bottom - UF, pF = new VV(EF.lineAt(yF - 500, zE.ByHeight, VF, 0, 0).from, EF.lineAt(yF + UF + 500, zE.ByHeight, VF, 0, 0).to)
          }
        }
        return pF
      }
      mapViewport(FF, LF) {
        let yF = LF.mapPos(FF.from, -1),
          EF = LF.mapPos(FF.to, 1);
        return new VV(this.heightMap.lineAt(yF, zE.ByPos, this.heightOracle, 0, 0).from, this.heightMap.lineAt(EF, zE.ByPos, this.heightOracle, 0, 0).to)
      }
      viewportIsAppropriate(FF) {
        let {
          from: LF,
          to: yF
        } = FF, EF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!this.inView) return !0;
        let {
          top: VF
        } = this.heightMap.lineAt(LF, zE.ByPos, this.heightOracle, 0, 0), {
          bottom: UF
        } = this.heightMap.lineAt(yF, zE.ByPos, this.heightOracle, 0, 0), {
          visibleTop: ZF,
          visibleBottom: pF
        } = this;
        return (0 == LF || VF <= ZF - Math.max(10, Math.min(-EF, 250))) && (yF == this.state.doc.length || UF >= pF + Math.max(10, Math.min(EF, 250))) && VF > ZF - 2e3 && UF < pF + 2e3
      }
      mapLineGaps(FF, LF) {
        if (!FF.length || LF.empty) return FF;
        let yF = [];
        for (let EF of FF) LF.touchesRange(EF.from, EF.to) || yF.push(new LV(LF.mapPos(EF.from), LF.mapPos(EF.to), EF.size, EF.displaySize));
        return yF
      }
      ensureLineGaps(FF, LF) {
        let yF = this.heightOracle.lineWrapping,
          VF = yF ? 1e4 : 2e3,
          UF = VF >> 1,
          ZF = VF << 1;
        if (this.defaultTextDirection != HL.LTR && !yF) return [];
        let pF = [],
          uF = (VF, ZF, HF, NF) => {
            if (ZF - VF < UF) return;
            let rF = this.state.selection.main,
              AF = [rF.from];
            rF.empty || AF.push(rF.to);
            for (let FF of AF)
              if (FF > VF && FF < ZF) return uF(VF, FF - 10, HF, NF), void uF(FF + 10, ZF, HF, NF);
            let CF = function(FF, LF) {
              for (let yF of FF)
                if (LF(yF)) return yF;
              return
            }(FF, (FF => FF.from >= HF.from && FF.to <= HF.to && Math.abs(FF.from - VF) < UF && Math.abs(FF.to - ZF) < UF && !AF.some((LF => FF.from < LF && FF.to > LF))));
            if (!CF) {
              if (ZF < HF.to && LF && yF && LF.kyF.some((FF => FF.from <= ZF && FF.to >= ZF))) {
                let FF = LF.moveToLineBoundary(EF.i.cursor(ZF), !1, !0).head;
                FF > VF && (ZF = FF)
              }
              let FF = this.gapSize(HF, VF, ZF, NF);
              CF = new LV(VF, ZF, FF, yF || FF < 2e6 ? FF : 2e6)
            }
            pF.push(CF)
          },
          HF = LF => {
            if (LF.length < ZF || LF.type != PF.Text) return;
            let UF = function(FF, LF, yF) {
              let VF = [],
                UF = FF,
                ZF = 0;
              EF.u.spans(yF, FF, LF, {
                span() {},
                point(FF, LF) {
                  FF > UF && (VF.push({
                    from: UF,
                    to: FF
                  }), ZF += FF - UF), UF = LF
                }
              }, 20), UF < LF && (VF.push({
                from: UF,
                to: LF
              }), ZF += LF - UF);
              return {
                total: ZF,
                AA: VF
              }
            }(LF.from, LF.to, this.stateDeco);
            if (UF.total < ZF) return;
            let pF, HF, NF = this.scrollTarget ? this.scrollTarget.range.head : null;
            if (yF) {
              let FF, yF, EF = VF / this.heightOracle.lineLength * this.heightOracle.lineHeight;
              if (null != NF) {
                let VF = ZV(UF, NF),
                  ZF = ((this.visibleBottom - this.visibleTop) / 2 + EF) / LF.height;
                FF = VF - ZF, yF = VF + ZF
              } else FF = (this.visibleTop - LF.top - EF) / LF.height, yF = (this.visibleBottom - LF.top + EF) / LF.height;
              pF = UV(UF, FF), HF = UV(UF, yF)
            } else {
              let yF = UF.total * this.heightOracle.charWidth,
                EF = VF * this.heightOracle.charWidth,
                ZF = 0;
              if (yF > 2e6)
                for (let VF of FF) VF.from >= LF.from && VF.from < LF.to && VF.size != VF.displaySize && VF.from * this.heightOracle.charWidth + ZF < this.pixelViewport.left && (ZF = VF.size - VF.displaySize);
              let uF, rF, AF = this.pixelViewport.left + ZF,
                CF = this.pixelViewport.right + ZF;
              if (null != NF) {
                let FF = ZV(UF, NF),
                  LF = ((CF - AF) / 2 + EF) / yF;
                uF = FF - LF, rF = FF + LF
              } else uF = (AF - EF) / yF, rF = (CF + EF) / yF;
              pF = UV(UF, uF), HF = UV(UF, rF)
            }
            pF > LF.from && uF(LF.from, pF, LF, UF), HF < LF.to && uF(HF, LF.to, LF, UF)
          };
        for (let EF of this.viewportLines) Array.isArray(EF.type) ? EF.type.forEach(HF) : HF(EF);
        return pF
      }
      gapSize(FF, LF, yF, EF) {
        let VF = ZV(EF, yF) - ZV(EF, LF);
        return this.heightOracle.lineWrapping ? FF.height * VF : EF.total * this.heightOracle.charWidth * VF
      }
      updateLineGaps(FF) {
        LV.same(FF, this.lineGaps) || (this.lineGaps = FF, this.lineGapDeco = nF.set(FF.map((FF => FF.draw(this, this.heightOracle.lineWrapping)))))
      }
      computeVisibleRanges(FF) {
        let LF = this.stateDeco;
        this.lineGaps.length && (LF = LF.concat(this.lineGapDeco));
        let yF = [];
        EF.u.spans(LF, this.viewport.from, this.viewport.to, {
          span(FF, LF) {
            yF.push({
              from: FF,
              to: LF
            })
          },
          point() {}
        }, 20);
        let VF = 0;
        if (yF.length != this.kyF.length) VF = 12;
        else
          for (let EF = 0; EF < yF.length && !(8 & VF); EF++) {
            let LF = this.kyF[EF],
              UF = yF[EF];
            LF.from == UF.from && LF.to == UF.to || (VF |= 4, FF && FF.mapPos(LF.from, -1) == UF.from && FF.mapPos(LF.to, 1) == UF.to || (VF |= 8))
          }
        return this.kyF = yF, VF
      }
      lineBlockAt(FF) {
        return FF >= this.viewport.from && FF <= this.viewport.to && this.viewportLines.find((LF => LF.from <= FF && LF.to >= FF)) || NV(this.heightMap.lineAt(FF, zE.ByPos, this.heightOracle, 0, 0), this.scaler)
      }
      lineBlockAtHeight(FF) {
        return FF >= this.viewportLines[0].top && FF <= this.viewportLines[this.viewportLines.length - 1].bottom && this.viewportLines.find((LF => LF.top <= FF && LF.bottom >= FF)) || NV(this.heightMap.lineAt(this.scaler.fromDOM(FF), zE.ByHeight, this.heightOracle, 0, 0), this.scaler)
      }
      getScrollOffset() {
        return (this.scrollParent == this.view.scrollDOM ? this.scrollParent.scrollTop : (this.scrollParent ? this.scrollParent.getBoundingClientRect().top : 0) - this.view.contentDOM.getBoundingClientRect().top) * this.scaleY
      }
      scrollAnchorAt(FF) {
        let LF = this.lineBlockAtHeight(FF + 8);
        return LF.from >= this.viewport.from || this.viewportLines[0].top - FF > 200 ? LF : this.viewportLines[0]
      }
      elementAtHeight(FF) {
        return NV(this.heightMap.blockAt(this.scaler.fromDOM(FF), this.heightOracle, 0, 0), this.scaler)
      }
      get docHeight() {
        return this.scaler.toDOM(this.heightMap.height)
      }
      get contentHeight() {
        return this.docHeight + this.paddingTop + this.paddingBottom
      }
    }
    class VV {
      constructor(FF, LF) {
        this.from = FF, this.to = LF
      }
    }

    function UV(FF, LF) {
      let {
        total: yF,
        AA: EF
      } = FF;
      if (LF <= 0) return EF[0].from;
      if (LF >= 1) return EF[EF.length - 1].to;
      let VF = Math.floor(yF * LF);
      for (let UF = 0;; UF++) {
        let {
          from: FF,
          to: LF
        } = EF[UF], yF = LF - FF;
        if (VF <= yF) return FF + VF;
        VF -= yF
      }
    }

    function ZV(FF, LF) {
      let yF = 0;
      for (let {
          from: EF,
          to: VF
        }
        of FF.AA) {
        if (LF <= VF) {
          yF += LF - EF;
          break
        }
        yF += VF - EF
      }
      return yF / FF.total
    }
    const pV = {
      toDOM: FF => FF,
      fromDOM: FF => FF,
      scale: 1,
      eq(FF) {
        return FF == this
      }
    };

    function uV(FF) {
      let LF = FF.facet(Fy).filter((FF => "function" != typeof FF)),
        yF = FF.facet(yy).filter((FF => "function" != typeof FF));
      return yF.length && LF.push(EF.u.join(yF)), LF
    }
    class HV {
      constructor(FF, LF, yF) {
        let EF = 0,
          VF = 0,
          UF = 0;
        this.viewports = yF.map((yF => {
          let {
            from: VF,
            to: UF
          } = yF, ZF = LF.lineAt(VF, zE.ByPos, FF, 0, 0).top, pF = LF.lineAt(UF, zE.ByPos, FF, 0, 0).bottom;
          return EF += pF - ZF, {
            from: VF,
            to: UF,
            top: ZF,
            bottom: pF,
            domTop: 0,
            domBottom: 0
          }
        })), this.scale = (7e6 - EF) / (LF.height - EF);
        for (let ZF of this.viewports) ZF.domTop = UF + (ZF.top - VF) * this.scale, UF = ZF.domBottom = ZF.domTop + (ZF.bottom - ZF.top), VF = ZF.bottom
      }
      toDOM(FF) {
        for (let LF = 0, yF = 0, EF = 0;; LF++) {
          let VF = LF < this.viewports.length ? this.viewports[LF] : null;
          if (!VF || FF < VF.top) return EF + (FF - yF) * this.scale;
          if (FF <= VF.bottom) return VF.domTop + (FF - VF.top);
          yF = VF.bottom, EF = VF.domBottom
        }
      }
      fromDOM(FF) {
        for (let LF = 0, yF = 0, EF = 0;; LF++) {
          let VF = LF < this.viewports.length ? this.viewports[LF] : null;
          if (!VF || FF < VF.domTop) return yF + (FF - EF) / this.scale;
          if (FF <= VF.domBottom) return VF.top + (FF - VF.domTop);
          yF = VF.bottom, EF = VF.domBottom
        }
      }
      eq(FF) {
        return FF instanceof HV && (this.scale == FF.scale && this.viewports.length == FF.viewports.length && this.viewports.every(((LF, yF) => LF.from == FF.viewports[yF].from && LF.to == FF.viewports[yF].to)))
      }
    }

    function NV(FF, LF) {
      if (1 == LF.scale) return FF;
      let yF = LF.toDOM(FF.top),
        EF = LF.toDOM(FF.bottom);
      return new hE(FF.from, FF.length, yF, EF - yF, Array.isArray(FF._content) ? FF._content.map((FF => NV(FF, LF))) : FF._content)
    }
    const rV = EF.l.define({
        combine: FF => FF.join(" ")
      }),
      AV = EF.l.define({
        combine: FF => FF.indexOf(!0) > -1
      }),
      CV = VF.c.newName(),
      JV = VF.c.newName(),
      GV = VF.c.newName(),
      eV = {
        "&light": "." + JV,
        "&dark": "." + GV
      };

    function bV(FF, LF, yF) {
      return new VF.c(LF, {
        finish: LF => /&/.test(LF) ? LF.replace(/&\w*/, (LF => {
          if ("&" == LF) return FF;
          if (!yF || !yF[LF]) throw new RangeError(`Unsupported selector: ${LF}`);
          return yF[LF]
        })) : FF + " " + LF
      })
    }
    const vV = bV("." + CV, {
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
      }, eV),
      QV = {
        childList: !0,
        characterData: !0,
        subtree: !0,
        attributes: !0,
        characterDataOldValue: !0
      },
      MV = RF.ie && RF.ie_version <= 11;
    class wV {
      constructor(FF) {
        this.view = FF, this.active = !1, this.editContext = null, this.selectionRange = new dF, this.selectionChanged = !1, this.delayedFlush = -1, this.resizeTimeout = -1, this.queue = [], this.delayedAndroidKey = null, this.flushingAndroidKey = -1, this.lastChange = 0, this.scrollTargets = [], this.intersection = null, this.resizeScroll = null, this.intersecting = !1, this.gapIntersection = null, this.gaps = [], this.printQuery = null, this.parentCheck = -1, this.dom = FF.contentDOM, this.observer = new MutationObserver((LF => {
          for (let FF of LF) this.queue.push(FF);
          (RF.ie && RF.ie_version <= 11 || RF.ios && FF.composing) && LF.some((FF => "childList" == FF.type && FF.removedNodes.length || "characterData" == FF.type && FF.oldValue.length > FF.target.nodeValue.length)) ? this.flushSoon() : this.flush()
        })), !window.EditContext || !RF.android || !1 === FF.constructor.EDIT_CONTEXT || RF.chrome && RF.chrome_version < 126 || (this.editContext = new qV(FF), FF.state.facet(OL) && (FF.contentDOM.editContext = this.editContext.editContext)), MV && (this.onCharData = FF => {
          this.queue.push({
            target: FF.target,
            type: "characterData",
            oldValue: FF.prevValue
          }), this.flushSoon()
        }), this.onSelectionChange = this.onSelectionChange.bind(this), this.YG = this.YG.bind(this), this.onPrint = this.onPrint.bind(this), this.onScroll = this.onScroll.bind(this), window.matchMedia && (this.printQuery = window.matchMedia("print")), "function" == typeof ResizeObserver && (this.resizeScroll = new ResizeObserver((() => {
          var FF;
          (null === (FF = this.view.docView) || void 0 === FF ? void 0 : FF.lastUpdate) < Date.now() - 75 && this.YG()
        })), this.resizeScroll.observe(FF.scrollDOM)), this.addWindowListeners(this.win = FF.win), this.start(), "function" == typeof IntersectionObserver && (this.intersection = new IntersectionObserver((FF => {
          this.parentCheck < 0 && (this.parentCheck = setTimeout(this.listenForScroll.bind(this), 1e3)), FF.length > 0 && FF[FF.length - 1].intersectionRatio > 0 != this.intersecting && (this.intersecting = !this.intersecting, this.intersecting != this.view.inView && this.onScrollChanged(document.createEvent("Event")))
        }), {
          threshold: [0, .001]
        }), this.intersection.observe(this.dom), this.gapIntersection = new IntersectionObserver((FF => {
          FF.length > 0 && FF[FF.length - 1].intersectionRatio > 0 && this.onScrollChanged(document.createEvent("Event"))
        }), {})), this.listenForScroll(), this.readSelectionRange()
      }
      onScrollChanged(FF) {
        this.view.inputState.runHandlers("scroll", FF), this.intersecting && this.view.measure()
      }
      onScroll(FF) {
        this.intersecting && this.flush(!1), this.editContext && this.view.requestMeasure(this.editContext.measureReq), this.onScrollChanged(FF)
      }
      YG() {
        this.resizeTimeout < 0 && (this.resizeTimeout = setTimeout((() => {
          this.resizeTimeout = -1, this.view.requestMeasure()
        }), 50))
      }
      onPrint(FF) {
        ("change" != FF.type && FF.type || FF.matches) && (this.view.viewState.printing = !0, this.view.measure(), setTimeout((() => {
          this.view.viewState.printing = !1, this.view.requestMeasure()
        }), 500))
      }
      updateGaps(FF) {
        if (this.gapIntersection && (FF.length != this.gaps.length || this.gaps.some(((LF, yF) => LF != FF[yF])))) {
          this.gapIntersection.disconnect();
          for (let LF of FF) this.gapIntersection.observe(LF);
          this.gaps = FF
        }
      }
      onSelectionChange(FF) {
        let LF = this.selectionChanged;
        if (!this.readSelectionRange() || this.delayedAndroidKey) return;
        let {
          view: yF
        } = this, EF = this.selectionRange;
        if (yF.state.facet(OL) ? yF.root.activeElement != this.dom : !BF(this.dom, EF)) return;
        let VF = EF.anchorNode && yF.docView.tile.nearest(EF.anchorNode);
        VF && VF.isWidget() && VF.widget.ignoreEvent(FF) ? LF || (this.selectionChanged = !1) : (RF.ie && RF.ie_version <= 11 || RF.android && RF.chrome) && !yF.state.selection.main.empty && EF.focusNode && sF(EF.focusNode, EF.focusOffset, EF.anchorNode, EF.anchorOffset) ? this.flushSoon() : this.flush(!1)
      }
      readSelectionRange() {
        let {
          view: FF
        } = this, LF = hF(FF.root);
        if (!LF) return !1;
        let yF = RF.safari && 11 == FF.root.nodeType && FF.root.activeElement == this.dom && function(FF, LF) {
          if (LF.getComposedRanges) {
            let yF = LF.getComposedRanges(FF.root)[0];
            if (yF) return RV(FF, yF)
          }
          let yF = null;

          function EF(FF) {
            FF.preventDefault(), FF.stopImmediatePropagation(), yF = FF.getTargetRanges()[0]
          }
          return FF.contentDOM.addEventListener("beforeinput", EF, !0), FF.dom.ownerDocument.execCommand("indent"), FF.contentDOM.removeEventListener("beforeinput", EF, !0), yF ? RV(FF, yF) : null
        }(this.view, LF) || LF;
        if (!yF || this.selectionRange.eq(yF)) return !1;
        let EF = BF(this.dom, yF);
        return EF && !this.selectionChanged && FF.inputState.lastFocusTime > Date.now() - 200 && FF.inputState.lastTouchTime < Date.now() - 300 && function(FF, LF) {
          let yF = LF.focusNode,
            EF = LF.focusOffset;
          if (!yF || LF.anchorNode != yF || LF.anchorOffset != EF) return !1;
          for (EF = Math.min(EF, jF(yF));;)
            if (EF) {
              if (1 != yF.nodeType) return !1;
              let FF = yF.childNodes[EF - 1];
              "false" == FF.contentEditable ? EF-- : (yF = FF, EF = jF(yF))
            } else {
              if (yF == FF) return !0;
              EF = SF(yF), yF = yF.parentNode
            }
        }(this.dom, yF) ? (this.view.inputState.lastFocusTime = 0, FF.docView.updateSelection(), !1) : (this.selectionRange.setRange(yF), EF && (this.selectionChanged = !0), !0)
      }
      setSelectionRange(FF, LF) {
        this.selectionRange.set(FF.node, FF.offset, LF.node, LF.offset), this.selectionChanged = !1
      }
      clearSelectionRange() {
        this.selectionRange.set(null, 0, null, 0)
      }
      listenForScroll() {
        this.parentCheck = -1;
        let FF = 0,
          LF = null;
        for (let yF = this.dom; yF;)
          if (1 == yF.nodeType) !LF && FF < this.scrollTargets.length && this.scrollTargets[FF] == yF ? FF++ : LF || (LF = this.scrollTargets.slice(0, FF)), LF && LF.push(yF), yF = yF.assignedSlot || yF.parentNode;
          else {
            if (11 != yF.nodeType) break;
            yF = yF.host
          } if (FF < this.scrollTargets.length && !LF && (LF = this.scrollTargets.slice(0, FF)), LF) {
          for (let FF of this.scrollTargets) FF.removeEventListener("scroll", this.onScroll);
          for (let FF of this.scrollTargets = LF) FF.addEventListener("scroll", this.onScroll)
        }
      }
      ignore(FF) {
        if (!this.active) return FF();
        try {
          return this.stop(), FF()
        } finally {
          this.start(), this.clear()
        }
      }
      start() {
        this.active || (this.observer.observe(this.dom, QV), MV && this.dom.addEventListener("DOMCharacterDataModified", this.onCharData), this.active = !0)
      }
      stop() {
        this.active && (this.active = !1, this.observer.disconnect(), MV && this.dom.removeEventListener("DOMCharacterDataModified", this.onCharData))
      }
      clear() {
        this.processRecords(), this.queue.length = 0, this.selectionChanged = !1
      }
      delayAndroidKey(FF, LF) {
        var yF;
        if (!this.delayedAndroidKey) {
          let FF = () => {
            let FF = this.delayedAndroidKey;
            if (FF) {
              this.clearDelayedAndroidKey(), this.view.inputState.lastKeyCode = FF.keyCode, this.view.inputState.lastKeyTime = Date.now(), !this.flush() && FF.force && VL(this.dom, FF.key, FF.keyCode)
            }
          };
          this.flushingAndroidKey = this.view.win.requestAnimationFrame(FF)
        }
        this.delayedAndroidKey && "Enter" != FF || (this.delayedAndroidKey = {
          key: FF,
          keyCode: LF,
          force: this.lastChange < Date.now() - 50 || !!(null === (yF = this.delayedAndroidKey) || void 0 === yF ? void 0 : yF.force)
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
        for (let FF of this.observer.takeRecords()) this.queue.push(FF);
        return this.queue
      }
      processRecords() {
        let FF = this.pendingRecords();
        FF.length && (this.queue = []);
        let LF = -1,
          yF = -1,
          EF = !1;
        for (let VF of FF) {
          let FF = this.readMutation(VF);
          FF && (FF.typeOver && (EF = !0), -1 == LF ? ({
            from: LF,
            to: yF
          } = FF) : (LF = Math.min(FF.from, LF), yF = Math.max(FF.to, yF)))
        }
        return {
          from: LF,
          to: yF,
          typeOver: EF
        }
      }
      readChange() {
        let {
          from: FF,
          to: LF,
          typeOver: yF
        } = this.processRecords(), EF = this.selectionChanged && BF(this.dom, this.selectionRange);
        if (FF < 0 && !EF) return null;
        FF > -1 && (this.lastChange = Date.now()), this.view.inputState.lastFocusTime = 0, this.selectionChanged = !1;
        let VF = new yE(this.view, FF, LF, yF);
        return this.view.docView.domChanged = {
          newSel: VF.newSel ? VF.newSel.main : null
        }, VF
      }
      flush() {
        let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.delayedFlush >= 0 || this.delayedAndroidKey) return !1;
        FF && this.readSelectionRange();
        let LF = this.readChange();
        if (!LF) return this.view.requestMeasure(), !1;
        let yF = this.view.state,
          EF = VE(this.view, LF);
        return this.view.state == yF && (LF.domChanged || LF.newSel && !pE(this.view.state.selection, LF.newSel.main)) && this.view.update([]), EF
      }
      readMutation(FF) {
        let LF = this.view.docView.tile.nearest(FF.target);
        if (!LF || LF.isWidget()) return null;
        if (LF.markDirty("attributes" == FF.type), "childList" == FF.type) {
          let yF = aV(LF, FF.previousSibling || FF.target.previousSibling, -1),
            EF = aV(LF, FF.nextSibling || FF.target.nextSibling, 1);
          return {
            from: yF ? LF.posAfter(yF) : LF.posAtStart,
            to: EF ? LF.posBefore(EF) : LF.posAtEnd,
            typeOver: !1
          }
        }
        return "characterData" == FF.type ? {
          from: LF.posAtStart,
          to: LF.posAtEnd,
          typeOver: FF.target.nodeValue == FF.oldValue
        } : null
      }
      setWindow(FF) {
        FF != this.win && (this.removeWindowListeners(this.win), this.win = FF, this.addWindowListeners(this.win))
      }
      addWindowListeners(FF) {
        FF.addEventListener("resize", this.YG), this.printQuery ? this.printQuery.addEventListener ? this.printQuery.addEventListener("change", this.onPrint) : this.printQuery.addListener(this.onPrint) : FF.addEventListener("beforeprint", this.onPrint), FF.addEventListener("scroll", this.onScroll), FF.document.addEventListener("selectionchange", this.onSelectionChange)
      }
      removeWindowListeners(FF) {
        FF.removeEventListener("scroll", this.onScroll), FF.removeEventListener("resize", this.YG), this.printQuery ? this.printQuery.removeEventListener ? this.printQuery.removeEventListener("change", this.onPrint) : this.printQuery.removeListener(this.onPrint) : FF.removeEventListener("beforeprint", this.onPrint), FF.document.removeEventListener("selectionchange", this.onSelectionChange)
      }
      update(FF) {
        this.editContext && (this.editContext.update(FF), FF.startState.facet(OL) != FF.state.facet(OL) && (FF.view.contentDOM.editContext = FF.state.facet(OL) ? this.editContext.editContext : null))
      }
      destroy() {
        var FF, LF, yF;
        this.stop(), null === (FF = this.intersection) || void 0 === FF || FF.disconnect(), null === (LF = this.gapIntersection) || void 0 === LF || LF.disconnect(), null === (yF = this.resizeScroll) || void 0 === yF || yF.disconnect();
        for (let EF of this.scrollTargets) EF.removeEventListener("scroll", this.onScroll);
        this.removeWindowListeners(this.win), clearTimeout(this.parentCheck), clearTimeout(this.resizeTimeout), this.win.cancelAnimationFrame(this.delayedFlush), this.win.cancelAnimationFrame(this.flushingAndroidKey), this.editContext && (this.view.contentDOM.editContext = null, this.editContext.destroy())
      }
    }

    function aV(FF, LF, yF) {
      for (; LF;) {
        let EF = Ay.get(LF);
        if (EF && EF.parent == FF) return EF;
        let VF = LF.parentNode;
        LF = VF != FF.dom ? VF : yF > 0 ? LF.nextSibling : LF.previousSibling
      }
      return null
    }

    function RV(FF, LF) {
      let yF = LF.startContainer,
        EF = LF.startOffset,
        VF = LF.endContainer,
        UF = LF.endOffset,
        ZF = FF.docView.domAtPos(FF.state.selection.main.anchor, 1);
      return sF(ZF.node, ZF.offset, VF, UF) && ([yF, EF, VF, UF] = [VF, UF, yF, EF]), {
        anchorNode: yF,
        anchorOffset: EF,
        focusNode: VF,
        focusOffset: UF
      }
    }
    class qV {
      constructor(FF) {
        this.from = 0, this.to = 0, this.pendingContextChange = null, this.handlers = Object.create(null), this.composing = null, this.resetRange(FF.state);
        let LF = this.editContext = new window.EditContext({
          text: FF.state.doc.sliceString(this.from, this.to),
          selectionStart: this.toContextPos(Math.max(this.from, Math.min(this.to, FF.state.selection.main.anchor))),
          selectionEnd: this.toContextPos(FF.state.selection.main.head)
        });
        this.handlers.textupdate = yF => {
          let VF = FF.state.selection.main,
            {
              anchor: UF,
              head: ZF
            } = VF,
            pF = this.toEditorPos(yF.updateRangeStart),
            uF = this.toEditorPos(yF.updateRangeEnd);
          FF.inputState.composing >= 0 && !this.composing && (this.composing = {
            contextBase: yF.updateRangeStart,
            editorBase: pF,
            drifted: !1
          });
          let HF = uF - pF > yF.text.length;
          pF == this.from && UF < this.from ? pF = UF : uF == this.to && UF > this.to && (uF = UF);
          let NF = ZE(FF.state.sliceDoc(pF, uF), yF.text, (HF ? VF.from : VF.to) - pF, HF ? "end" : null);
          if (!NF) {
            let LF = EF.i.single(this.toEditorPos(yF.selectionStart), this.toEditorPos(yF.selectionEnd));
            return void(pE(LF, VF) || FF.dispatch({
              selection: LF,
              userEvent: "select"
            }))
          }
          let rF = {
            from: NF.from + pF,
            to: NF.toA + pF,
            insert: EF.H.of(yF.text.slice(NF.from, NF.toB).split("\n"))
          };
          if ((RF.mac || RF.android) && rF.from == ZF - 1 && /^\. ?$/.test(yF.text) && "off" == FF.contentDOM.getAttribute("autocorrect") && (rF = {
              from: pF,
              to: uF,
              insert: EF.H.of([yF.text.replace(".", " ")])
            }), this.pendingContextChange = rF, !FF.state.readOnly) {
            let LF = this.to - this.from + (rF.to - rF.from + rF.insert.length);
            UE(FF, rF, EF.i.single(this.toEditorPos(yF.selectionStart, LF), this.toEditorPos(yF.selectionEnd, LF)))
          }
          this.pendingContextChange && (this.revertPending(FF.state), this.setSelection(FF.state)), rF.from < rF.to && !rF.insert.length && FF.inputState.composing >= 0 && !/[\\p{Alphabetic}\\p{Number}_]/.test(LF.text.slice(Math.max(0, yF.updateRangeStart - 1), Math.min(LF.text.length, yF.updateRangeStart + 1))) && this.handlers.compositionend(yF)
        }, this.handlers.characterboundsupdate = yF => {
          let EF = [],
            VF = null;
          for (let LF = this.toEditorPos(yF.rangeStart), UF = this.toEditorPos(yF.rangeEnd); LF < UF; LF++) {
            let yF = FF.coordsForChar(LF);
            VF = yF && new DOMRect(yF.left, yF.top, yF.right - yF.left, yF.bottom - yF.top) || VF || new DOMRect, EF.push(VF)
          }
          LF.updateCharacterBounds(yF.rangeStart, EF)
        }, this.handlers.textformatupdate = LF => {
          let yF = [];
          for (let FF of LF.getTextFormats()) {
            let LF = FF.underlineStyle,
              EF = FF.underlineThickness;
            if (!/none/i.test(LF) && !/none/i.test(EF)) {
              let VF = this.toEditorPos(FF.rangeStart),
                UF = this.toEditorPos(FF.rangeEnd);
              if (VF < UF) {
                let FF = `text-decoration: underline ${/^[a-z]/.test(LF)?LF+" ":"Dashed"==LF?"dashed ":"Squiggle"==LF?"wavy ":""}${/thin/i.test(EF)?1:2}px`;
                yF.push(nF.mark({
                  attributes: {
                    style: FF
                  }
                }).range(VF, UF))
              }
            }
          }
          FF.dispatch({
            effects: SL.of(nF.set(yF))
          })
        }, this.handlers.compositionstart = () => {
          FF.inputState.composing < 0 && (FF.inputState.composing = 0, FF.inputState.compositionFirstChange = !0)
        }, this.handlers.compositionend = () => {
          if (FF.inputState.composing = -1, FF.inputState.compositionFirstChange = null, this.composing) {
            let {
              drifted: LF
            } = this.composing;
            this.composing = null, LF && this.reset(FF.state)
          }
        };
        for (let yF in this.handlers) LF.addEventListener(yF, this.handlers[yF]);
        this.measureReq = {
          read: FF => {
            this.editContext.updateControlBounds(FF.contentDOM.getBoundingClientRect());
            let LF = hF(FF.root);
            LF && LF.rangeCount && this.editContext.updateSelectionBounds(LF.getRangeAt(0).getBoundingClientRect())
          }
        }
      }
      applyEdits(FF) {
        let LF = 0,
          yF = !1,
          EF = this.pendingContextChange;
        return FF.changes.iterChanges(((VF, UF, ZF, pF, uF) => {
          if (yF) return;
          let HF = uF.length - (UF - VF);
          if (EF && UF >= EF.to) {
            if (EF.from == VF && EF.to == UF && EF.insert.eq(uF)) return EF = this.pendingContextChange = null, LF += HF, void(this.to += HF);
            EF = null, this.revertPending(FF.state)
          }
          if (VF += LF, (UF += LF) <= this.from) this.from += HF, this.to += HF;
          else if (VF < this.to) {
            if (VF < this.from || UF > this.to || this.to - this.from + uF.length > 3e4) return void(yF = !0);
            this.editContext.updateText(this.toContextPos(VF), this.toContextPos(UF), uF.toString()), this.to += HF
          }
          LF += HF
        })), EF && !yF && this.revertPending(FF.state), !yF
      }
      update(FF) {
        let LF = this.pendingContextChange,
          yF = FF.startState.selection.main;
        this.composing && (this.composing.drifted || !FF.changes.touchesRange(yF.from, yF.to) && FF.transactions.some((FF => !FF.isUserEvent("input.type") && FF.changes.touchesRange(this.from, this.to)))) ? (this.composing.drifted = !0, this.composing.editorBase = FF.changes.mapPos(this.composing.editorBase)) : this.applyEdits(FF) && this.rangeIsValid(FF.state) ? (FF.docChanged || FF.selectionSet || LF) && this.setSelection(FF.state) : (this.pendingContextChange = null, this.reset(FF.state)), (FF.geometryChanged || FF.docChanged || FF.selectionSet) && FF.view.requestMeasure(this.measureReq)
      }
      resetRange(FF) {
        let {
          head: LF
        } = FF.selection.main;
        this.from = Math.max(0, LF - 1e4), this.to = Math.min(FF.doc.length, LF + 1e4)
      }
      reset(FF) {
        this.resetRange(FF), this.editContext.updateText(0, this.editContext.text.length, FF.doc.sliceString(this.from, this.to)), this.setSelection(FF)
      }
      revertPending(FF) {
        let LF = this.pendingContextChange;
        this.pendingContextChange = null, this.editContext.updateText(this.toContextPos(LF.from), this.toContextPos(LF.from + LF.insert.length), FF.doc.sliceString(LF.from, LF.to))
      }
      setSelection(FF) {
        let {
          main: LF
        } = FF.selection, yF = this.toContextPos(Math.max(this.from, Math.min(this.to, LF.anchor))), EF = this.toContextPos(LF.head);
        this.editContext.selectionStart == yF && this.editContext.selectionEnd == EF || this.editContext.updateSelection(yF, EF)
      }
      rangeIsValid(FF) {
        let {
          head: LF
        } = FF.selection.main;
        return !(this.from > 0 && LF - this.from < 500 || this.to < FF.doc.length && this.to - LF < 500 || this.to - this.from > 3e4)
      }
      toEditorPos(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.to - this.from;
        FF = Math.min(FF, LF);
        let yF = this.composing;
        return yF && yF.drifted ? yF.editorBase + (FF - yF.contextBase) : FF + this.from
      }
      toContextPos(FF) {
        let LF = this.composing;
        return LF && LF.drifted ? LF.contextBase + (FF - LF.editorBase) : FF - this.from
      }
      destroy() {
        for (let FF in this.handlers) this.editContext.removeEventListener(FF, this.handlers[FF])
      }
    }
    class gV {
      get state() {
        return this.viewState.state
      }
      get viewport() {
        return this.viewState.viewport
      }
      get kyF() {
        return this.viewState.kyF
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
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var LF;
        this.plugins = [], this.pluginMap = new Map, this.editorAttrs = {}, this.contentAttrs = {}, this.bidiCache = [], this.destroyed = !1, this.updateState = 2, this.measureScheduled = -1, this.measureRequests = [], this.contentDOM = document.createElement("div"), this.scrollDOM = document.createElement("div"), this.scrollDOM.tabIndex = -1, this.scrollDOM.className = "cm-scroller", this.scrollDOM.appendChild(this.contentDOM), this.announceDOM = document.createElement("div"), this.announceDOM.className = "cm-announced", this.announceDOM.setAttribute("aria-live", "polite"), this.dom = document.createElement("div"), this.dom.appendChild(this.announceDOM), this.dom.appendChild(this.scrollDOM), FF.parent && FF.parent.appendChild(this.dom);
        let {
          dispatch: yF
        } = FF;
        this.dispatchTransactions = FF.dispatchTransactions || yF && (FF => FF.forEach((FF => yF(FF, this)))) || (FF => this.update(FF)), this.dispatch = this.dispatch.bind(this), this._root = FF.root || function(FF) {
          for (; FF;) {
            if (FF && (9 == FF.nodeType || 11 == FF.nodeType && FF.host)) return FF;
            FF = FF.assignedSlot || FF.parentNode
          }
          return null
        }(FF.parent) || document, this.viewState = new EV(this, FF.state || EF.j.create(FF)), FF.scrollTo && FF.scrollTo.is(sL) && (this.viewState.scrollTarget = FF.scrollTo.value.clip(this.viewState.state)), this.plugins = this.state.facet(YL).map((FF => new TL(FF)));
        for (let EF of this.plugins) EF.update(this);
        this.observer = new wV(this), this.inputState = new uE(this), this.inputState.ensureHandlers(this.plugins), this.docView = new Ky(this), this.mountStyles(), this.updateAttrs(), this.updateState = 0, this.requestMeasure(), (null === (LF = document.fonts) || void 0 === LF ? void 0 : LF.ready) && document.fonts.ready.then((() => {
          this.viewState.mustMeasureContent = "refresh", this.requestMeasure()
        }))
      }
      dispatch() {
        for (var FF = arguments.length, LF = new Array(FF), yF = 0; yF < FF; yF++) LF[yF] = arguments[yF];
        let VF = 1 == LF.length && LF[0] instanceof EF.J ? LF : 1 == LF.length && Array.isArray(LF[0]) ? LF[0] : [this.state.update(...LF)];
        this.dispatchTransactions(VF, this)
      }
      update(FF) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.update are not allowed while an update is in progress");
        let LF, yF = !1,
          VF = !1,
          UF = this.state;
        for (let EF of FF) {
          if (EF.startState != UF) throw new RangeError("Trying to update state with a transaction that doesn't start from the previous state.");
          UF = EF.state
        }
        if (this.destroyed) return void(this.viewState.state = UF);
        let ZF = this.hasFocus,
          pF = 0,
          uF = null;
        FF.some((FF => FF.annotation(kE))) ? (this.inputState.notifiedFocused = ZF, pF = 1) : ZF != this.inputState.notifiedFocused && (this.inputState.notifiedFocused = ZF, uF = PE(UF, ZF), uF || (pF = 1));
        let HF = this.observer.delayedAndroidKey,
          NF = null;
        if (HF ? (this.observer.clearDelayedAndroidKey(), NF = this.observer.readChange(), (NF && !this.state.doc.eq(UF.doc) || !this.state.selection.eq(UF.selection)) && (NF = null)) : this.observer.clear(), UF.facet(EF.j.phrases) != this.state.facet(EF.j.phrases)) return this.setState(UF);
        LF = Ny.create(this, UF, FF), LF.flags |= pF;
        let rF = this.viewState.scrollTarget;
        try {
          this.updateState = 2;
          for (let LF of FF) {
            if (rF && (rF = rF.map(LF.changes)), LF.scrollIntoView) {
              let {
                main: FF
              } = LF.state.selection, {
                x: yF,
                y: VF
              } = this.state.facet(gV.cursorScrollMargin);
              rF = new oL(FF.empty ? FF : EF.i.cursor(FF.head, FF.head > FF.anchor ? -1 : 1), "nearest", "nearest", VF, yF)
            }
            for (let FF of LF.effects) FF.is(sL) && (rF = FF.value.clip(this.state))
          }
          this.viewState.update(LF, rF), this.bidiCache = XV.update(this.bidiCache, LF.changes), LF.empty || (this.updatePlugins(LF), this.inputState.update(LF)), yF = this.docView.update(LF), this.state.facet(uy) != this.styleModules && this.mountStyles(), VF = this.updateAttrs(), this.showAnnouncements(FF), this.docView.updateSelection(yF, FF.some((FF => FF.isUserEvent("select.pointer"))))
        } finally {
          this.updateState = 0
        }
        if (LF.startState.facet(rV) != LF.state.facet(rV) && (this.viewState.mustMeasureContent = !0), (yF || VF || rF || this.viewState.mustEnforceCursorAssoc || this.viewState.mustMeasureContent) && this.requestMeasure(), yF && this.docViewUpdate(), !LF.empty)
          for (let EF of this.state.facet(DL)) try {
            EF(LF)
          } catch (AF) {
            lL(this.state, AF, "update listener")
          }(uF || NF) && Promise.resolve().then((() => {
            uF && this.state == uF.startState && this.dispatch(uF), NF && !VE(this, NF) && HF.force && VL(this.contentDOM, HF.key, HF.keyCode)
          }))
      }
      setState(FF) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.setState are not allowed while an update is in progress");
        if (this.destroyed) return void(this.viewState.state = FF);
        this.updateState = 2;
        let LF = this.hasFocus;
        try {
          for (let FF of this.plugins) FF.destroy(this);
          this.viewState = new EV(this, FF), this.plugins = FF.facet(YL).map((FF => new TL(FF))), this.pluginMap.clear();
          for (let FF of this.plugins) FF.update(this);
          this.docView.destroy(), this.docView = new Ky(this), this.inputState.ensureHandlers(this.plugins), this.mountStyles(), this.updateAttrs(), this.bidiCache = []
        } finally {
          this.updateState = 0
        }
        LF && this.focus(), this.requestMeasure()
      }
      updatePlugins(FF) {
        let LF = FF.startState.facet(YL),
          yF = FF.state.facet(YL);
        if (LF != yF) {
          let EF = [];
          for (let VF of yF) {
            let yF = LF.indexOf(VF);
            if (yF < 0) EF.push(new TL(VF));
            else {
              let LF = this.plugins[yF];
              LF.mustUpdate = FF, EF.push(LF)
            }
          }
          for (let LF of this.plugins) LF.mustUpdate != FF && LF.destroy(this);
          this.plugins = EF, this.pluginMap.clear()
        } else
          for (let EF of this.plugins) EF.mustUpdate = FF;
        for (let EF = 0; EF < this.plugins.length; EF++) this.plugins[EF].update(this);
        LF != yF && this.inputState.ensureHandlers(this.plugins)
      }
      docViewUpdate() {
        for (let LF of this.plugins) {
          let yF = LF.value;
          if (yF && yF.docViewUpdate) try {
            yF.docViewUpdate(this)
          } catch (FF) {
            lL(this.state, FF, "doc view update listener")
          }
        }
      }
      measure() {
        let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.destroyed) return;
        if (this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.observer.delayedAndroidKey) return this.measureScheduled = -1, void this.requestMeasure();
        this.measureScheduled = 0, FF && this.observer.forceFlush();
        let LF = null,
          yF = this.viewState.scrollParent,
          EF = this.viewState.getScrollOffset(),
          {
            scrollAnchorPos: VF,
            scrollAnchorHeight: UF
          } = this.viewState;
        Math.abs(EF - this.viewState.scrollOffset) > 1 && (UF = -1), this.viewState.scrollAnchorHeight = -1;
        try {
          for (let FF = 0;; FF++) {
            if (UF < 0)
              if (UL(yF || this.win)) VF = -1, UF = this.viewState.heightMap.height;
              else {
                let FF = this.viewState.scrollAnchorAt(EF);
                VF = FF.from, UF = FF.top
              } this.updateState = 1;
            let pF = this.viewState.measure();
            if (!pF && !this.measureRequests.length && null == this.viewState.scrollTarget) break;
            if (FF > 5) {
              console.warn(this.measureRequests.length ? "Measure loop restarted more than 5 times" : "Viewport failed to stabilize");
              break
            }
            let uF = [];
            4 & pF || ([this.measureRequests, uF] = [uF, this.measureRequests]);
            let HF = uF.map((FF => {
                try {
                  return FF.read(this)
                } catch (LF) {
                  return lL(this.state, LF), tV
                }
              })),
              NF = Ny.create(this, this.state, []),
              rF = !1;
            NF.flags |= pF, LF ? LF.flags |= pF : LF = NF, this.updateState = 2, NF.empty || (this.updatePlugins(NF), this.inputState.update(NF), this.updateAttrs(), rF = this.docView.update(NF), rF && this.docViewUpdate());
            for (let FF = 0; FF < uF.length; FF++)
              if (HF[FF] != tV) try {
                let LF = uF[FF];
                LF.write && LF.write(HF[FF], this)
              } catch (ZF) {
                lL(this.state, ZF)
              }
            if (rF && this.docView.updateSelection(!0), !NF.viewportChanged && 0 == this.measureRequests.length) {
              if (this.viewState.editorHeight) {
                if (this.viewState.scrollTarget) {
                  this.docView.scrollIntoView(this.viewState.scrollTarget), this.viewState.scrollTarget = null, UF = -1;
                  continue
                } {
                  let FF = ((VF < 0 ? this.viewState.heightMap.height : this.viewState.lineBlockAt(VF).top) - UF) / this.scaleY;
                  if ((FF > 1 || FF < -1) && (yF == this.scrollDOM || this.hasFocus || Math.max(this.inputState.lastWheelEvent, this.inputState.lastTouchTime) > Date.now() - 100)) {
                    EF += FF, yF ? yF.scrollTop += FF : this.win.scrollBy(0, FF), UF = -1;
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
        if (LF && !LF.empty)
          for (let pF of this.state.facet(DL)) pF(LF)
      }
      get themeClasses() {
        return CV + " " + (this.state.facet(AV) ? GV : JV) + " " + this.state.facet(rV)
      }
      updateAttrs() {
        let FF = kV(this, iL, {
            class: "cm-editor" + (this.hasFocus ? " cm-focused " : " ") + this.themeClasses
          }),
          LF = {
            spellcheck: "false",
            autocorrect: "off",
            autocapitalize: "off",
            writingsuggestions: "false",
            translate: "no",
            contenteditable: this.state.facet(OL) ? "true" : "false",
            class: "cm-content",
            style: `${RF.tabSize}: ${this.state.tabSize}`,
            role: "textbox",
            "aria-multiline": "true"
          };
        this.state.readOnly && (LF["aria-readonly"] = "true"), kV(this, dL, LF);
        let yF = this.observer.ignore((() => {
          let yF = tF(this.contentDOM, this.contentAttrs, LF),
            EF = tF(this.dom, this.editorAttrs, FF);
          return yF || EF
        }));
        return this.editorAttrs = FF, this.contentAttrs = LF, yF
      }
      showAnnouncements(FF) {
        let LF = !0;
        for (let yF of FF)
          for (let FF of yF.effects)
            if (FF.is(gV.announce)) {
              LF && (this.announceDOM.textContent = ""), LF = !1, this.announceDOM.appendChild(document.createElement("div")).textContent = FF.value
            }
      }
      mountStyles() {
        this.styleModules = this.state.facet(uy);
        let FF = this.state.facet(gV.cspNonce);
        VF.c.mount(this.root, this.styleModules.concat(vV).reverse(), FF ? {
          nonce: FF
        } : void 0)
      }
      readMeasured() {
        if (2 == this.updateState) throw new Error("Reading the editor layout isn't allowed during an update");
        0 == this.updateState && this.measureScheduled > -1 && this.measure(!1)
      }
      requestMeasure(FF) {
        if (this.measureScheduled < 0 && (this.measureScheduled = this.win.requestAnimationFrame((() => this.measure()))), FF) {
          if (this.measureRequests.indexOf(FF) > -1) return;
          if (null != FF.key)
            for (let LF = 0; LF < this.measureRequests.length; LF++)
              if (this.measureRequests[LF].key === FF.key) return void(this.measureRequests[LF] = FF);
          this.measureRequests.push(FF)
        }
      }
      plugin(FF) {
        let LF = this.pluginMap.get(FF);
        return (void 0 === LF || LF && LF.plugin != FF) && this.pluginMap.set(FF, LF = this.plugins.find((LF => LF.plugin == FF)) || null), LF && LF.update(this).value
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
      elementAtHeight(FF) {
        return this.readMeasured(), this.viewState.elementAtHeight(FF)
      }
      lineBlockAtHeight(FF) {
        return this.readMeasured(), this.viewState.lineBlockAtHeight(FF)
      }
      get viewportLineBlocks() {
        return this.viewState.viewportLines
      }
      lineBlockAt(FF) {
        return this.viewState.lineBlockAt(FF)
      }
      get contentHeight() {
        return this.viewState.contentHeight
      }
      moveByChar(FF, LF, yF) {
        return Oy(this, FF, sy(this, FF, LF, yF))
      }
      moveByGroup(FF, LF) {
        return Oy(this, FF, sy(this, FF, LF, (LF => function(FF, LF, yF) {
          let VF = FF.state.charCategorizer(LF),
            UF = VF(yF);
          return FF => {
            let LF = VF(FF);
            return UF == EF.g.Space && (UF = LF), UF == LF
          }
        }(this, FF.head, LF))))
      }
      visualLineSide(FF, LF) {
        let yF = this.bidiSpans(FF),
          VF = this.textDirectionAt(FF.from),
          UF = yF[LF ? yF.length - 1 : 0];
        return EF.i.cursor(UF.side(LF, VF) + FF.from, UF.forward(!LF, VF) ? 1 : -1)
      }
      moveToLineBoundary(FF, LF) {
        return function(FF, LF, yF, VF) {
          let UF = oy(FF, LF.head, LF.assoc || -1),
            ZF = VF && UF.type == PF.Text && (FF.lineWrapping || UF.widgetLineBreaks) ? FF.coordsAtPos(LF.assoc < 0 && LF.head > UF.from ? LF.head - 1 : LF.head) : null;
          if (ZF) {
            let LF = FF.dom.getBoundingClientRect(),
              VF = FF.textDirectionAt(UF.from),
              pF = FF.posAtCoords({
                x: yF == (VF == HL.LTR) ? LF.right - 1 : LF.left + 1,
                y: (ZF.top + ZF.bottom) / 2
              });
            if (null != pF) return EF.i.cursor(pF, yF ? -1 : 1)
          }
          return EF.i.cursor(yF ? UF.to : UF.from, yF ? -1 : 1)
        }(this, FF, LF, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2])
      }
      moveVertically(FF, LF, yF) {
        return Oy(this, FF, function(FF, LF, yF, VF) {
          let UF = LF.head,
            ZF = yF ? 1 : -1;
          if (UF == (yF ? FF.state.doc.length : 0)) return EF.i.cursor(UF, LF.assoc);
          let pF, uF = LF.goalColumn,
            HF = FF.contentDOM.getBoundingClientRect(),
            NF = FF.coordsAtPos(UF, LF.assoc || ((LF.empty ? yF : LF.head == LF.from) ? 1 : -1)),
            rF = FF.documentTop;
          if (NF) null == uF && (uF = NF.left - HF.left), pF = ZF < 0 ? NF.top : NF.bottom;
          else {
            let LF = FF.viewState.lineBlockAt(UF);
            null == uF && (uF = Math.min(HF.right - HF.left, FF.defaultCharacterWidth * (UF - LF.from))), pF = (ZF < 0 ? LF.top : LF.bottom) + rF
          }
          let AF = HF.left + uF,
            CF = FF.viewState.heightOracle.textHeight >> 1,
            JF = null !== VF && void 0 !== VF ? VF : CF;
          for (let GF = 0;; GF += CF) {
            let LF = pF + (JF + GF) * ZF,
              VF = Yy(FF, {
                x: AF,
                y: LF
              }, !1, ZF);
            if (yF ? LF > HF.bottom : LF < HF.top) return EF.i.cursor(VF.pos, VF.assoc);
            let UF = FF.coordsAtPos(VF.pos, VF.assoc),
              NF = UF ? (UF.top + UF.bottom) / 2 : 0;
            if (!UF || (yF ? NF > pF : NF < pF)) return EF.i.cursor(VF.pos, VF.assoc, void 0, uF)
          }
        }(this, FF, LF, yF))
      }
      domAtPos(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return this.docView.domAtPos(FF, LF)
      }
      posAtDOM(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.docView.posFromDOM(FF, LF)
      }
      posAtCoords(FF) {
        let LF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this.readMeasured();
        let yF = Yy(this, FF, LF);
        return yF && yF.pos
      }
      posAndSideAtCoords(FF) {
        let LF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return this.readMeasured(), Yy(this, FF, LF)
      }
      coordsAtPos(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.readMeasured();
        let yF = this.docView.coordsAt(FF, LF);
        if (!yF || yF.left == yF.right) return yF;
        let EF = this.state.doc.lineAt(FF),
          VF = this.bidiSpans(EF);
        return YF(yF, VF[QL.find(VF, FF - EF.from, -1, LF)].dir == HL.LTR == LF > 0)
      }
      coordsForChar(FF) {
        return this.readMeasured(), this.docView.coordsForChar(FF)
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
      textDirectionAt(FF) {
        return !this.state.facet(hL) || FF < this.viewport.from || FF > this.viewport.to ? this.textDirection : (this.readMeasured(), this.docView.textDirectionAt(FF))
      }
      get lineWrapping() {
        return this.viewState.heightOracle.lineWrapping
      }
      bidiSpans(FF) {
        if (FF.length > fV) return gL(FF.length);
        let LF, yF = this.textDirectionAt(FF.from);
        for (let VF of this.bidiCache)
          if (VF.from == FF.from && VF.dir == yF && (VF.fresh || ML(VF.isolates, LF = Uy(this, FF)))) return VF.order;
        LF || (LF = Uy(this, FF));
        let EF = qL(FF.text, yF, LF);
        return this.bidiCache.push(new XV(FF.from, FF.to, yF, LF, !0, EF)), EF
      }
      get hasFocus() {
        var FF;
        return (this.dom.ownerDocument.hasFocus() || RF.safari && (null === (FF = this.inputState) || void 0 === FF ? void 0 : FF.lastContextMenu) > Date.now() - 3e4) && this.root.activeElement == this.contentDOM
      }
      focus() {
        this.observer.ignore((() => {
          yL(this.contentDOM), this.docView.updateSelection()
        }))
      }
      setRoot(FF) {
        this._root != FF && (this._root = FF, this.observer.setWindow((9 == FF.nodeType ? FF : FF.ownerDocument).defaultView || window), this.mountStyles())
      }
      destroy() {
        this.root.activeElement == this.contentDOM && this.contentDOM.blur();
        for (let FF of this.plugins) FF.destroy(this);
        this.plugins = [], this.inputState.destroy(), this.docView.destroy(), this.dom.remove(), this.observer.destroy(), this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.destroyed = !0
      }
      static scrollIntoView(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var yF, VF, UF, ZF;
        return sL.of(new oL("number" == typeof FF ? EF.i.cursor(FF) : FF, null !== (yF = LF.y) && void 0 !== yF ? yF : "nearest", null !== (VF = LF.x) && void 0 !== VF ? VF : "nearest", null !== (UF = LF.yMargin) && void 0 !== UF ? UF : 5, null !== (ZF = LF.xMargin) && void 0 !== ZF ? ZF : 5))
      }
      scrollSnapshot() {
        let {
          scrollTop: FF,
          scrollLeft: LF
        } = this.scrollDOM, yF = this.viewState.scrollAnchorAt(FF);
        return sL.of(new oL(EF.i.cursor(yF.from), "start", "start", yF.top - FF, LF, !0))
      }
      setTabFocusMode(FF) {
        null == FF ? this.inputState.tabFocusMode = this.inputState.tabFocusMode < 0 ? 0 : -1 : "boolean" == typeof FF ? this.inputState.tabFocusMode = FF ? 0 : -1 : 0 != this.inputState.tabFocusMode && (this.inputState.tabFocusMode = Date.now() + FF)
      }
      static domEventHandlers(FF) {
        return xL.define((() => ({})), {
          eventHandlers: FF
        })
      }
      static domEventObservers(FF) {
        return xL.define((() => ({})), {
          eventObservers: FF
        })
      }
      static theme(FF, LF) {
        let yF = VF.c.newName(),
          EF = [rV.of(yF), uy.of(bV(`.${yF}`, FF))];
        return LF && LF.dark && EF.push(AV.of(!0)), EF
      }
      static baseTheme(FF) {
        return EF.q.lowest(uy.of(bV("." + CV, FF, eV)))
      }
      static findFromDOM(FF) {
        var LF;
        let yF = FF.querySelector(".cm-content"),
          EF = yF && Ay.get(yF) || Ay.get(FF);
        return (null === (LF = null === EF || void 0 === EF ? void 0 : EF.root) || void 0 === LF ? void 0 : LF.view) || null
      }
    }
    gV.styleModule = uy, gV.inputHandler = WL, gV.clipboardInputFilter = cL, gV.clipboardOutputFilter = mL, gV.scrollHandler = BL, gV.focusChangeEffect = KL, gV.perLineTextDirection = hL, gV.exceptionSink = IL, gV.updateListener = DL, gV.editable = OL, gV.mouseSelectionStyle = nL, gV.dragMovesSelection = PL, gV.clickAddsSelectionRange = kL, gV.ny = Fy, gV.blockWrappers = Ly, gV.outerDecorations = yy, gV.atomicRanges = Ey, gV.bidiIsolatedRanges = Vy, gV.cursorScrollMargin = EF.l.define({
      combine: FF => {
        let LF = 5,
          yF = 5;
        for (let EF of FF) "number" == typeof EF ? LF = yF = EF : ({
          x: LF,
          y: yF
        } = EF);
        return {
          x: LF,
          y: yF
        }
      }
    }), gV.scrollMargins = Zy, gV.darkTheme = AV, gV.cspNonce = EF.l.define({
      combine: FF => FF.length ? FF[0] : ""
    }), gV.contentAttributes = dL, gV.editorAttributes = iL, gV.lineWrapping = gV.contentAttributes.of({
      class: "cm-lineWrapping"
    }), gV.announce = EF.A.define();
    const fV = 4096,
      tV = {};
    class XV {
      constructor(FF, LF, yF, EF, VF, UF) {
        this.from = FF, this.to = LF, this.dir = yF, this.isolates = EF, this.fresh = VF, this.order = UF
      }
      static update(FF, LF) {
        if (LF.empty && !FF.some((FF => FF.fresh))) return FF;
        let yF = [],
          EF = FF.length ? FF[FF.length - 1].dir : HL.LTR;
        for (let VF = Math.max(0, FF.length - 10); VF < FF.length; VF++) {
          let UF = FF[VF];
          UF.dir != EF || LF.touchesRange(UF.from, UF.to) || yF.push(new XV(LF.mapPos(UF.from, 1), LF.mapPos(UF.to, -1), UF.dir, UF.isolates, !1, UF.order))
        }
        return yF
      }
    }

    function kV(FF, LF, yF) {
      for (let EF = FF.state.facet(LF), VF = EF.length - 1; VF >= 0; VF--) {
        let LF = EF[VF],
          UF = "function" == typeof LF ? LF(FF) : LF;
        UF && qF(UF, yF)
      }
      return yF
    }
    const PV = RF.mac ? "mac" : RF.windows ? "win" : RF.linux ? "linux" : "key";

    function nV(FF, LF, yF) {
      return LF.altKey && (FF = "Alt-" + FF), LF.ctrlKey && (FF = "Ctrl-" + FF), LF.metaKey && (FF = "Meta-" + FF), !1 !== yF && LF.shiftKey && (FF = "Shift-" + FF), FF
    }
    const IV = EF.q.default(gV.domEventHandlers({
        keydown: (FF, LF) => BV(KV(LF.state), FF, LF, "editor")
      })),
      DV = EF.l.define({
        enables: IV
      }),
      WV = new WeakMap;

    function KV(FF) {
      let LF = FF.facet(DV),
        yF = WV.get(LF);
      return yF || WV.set(LF, yF = function(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PV,
          yF = Object.create(null),
          EF = Object.create(null),
          VF = (FF, LF) => {
            let yF = EF[FF];
            if (null == yF) EF[FF] = LF;
            else if (yF != LF) throw new Error("Key binding " + FF + " is used both as a regular binding and as a multi-stroke prefix")
          },
          UF = (FF, EF, UF, ZF, pF) => {
            var uF, HF;
            let NF = yF[FF] || (yF[FF] = Object.create(null)),
              rF = EF.split(/ (?!$)/).map((FF => function(FF, LF) {
                const yF = FF.split(/-(?!$)/);
                let EF, VF, UF, ZF, pF = yF[yF.length - 1];
                "Space" == pF && (pF = " ");
                for (let uF = 0; uF < yF.length - 1; ++uF) {
                  const FF = yF[uF];
                  if (/^(cmd|meta|m)$/i.test(FF)) ZF = !0;
                  else if (/^a(lt)?$/i.test(FF)) EF = !0;
                  else if (/^(c|ctrl|control)$/i.test(FF)) VF = !0;
                  else if (/^s(hift)?$/i.test(FF)) UF = !0;
                  else {
                    if (!/^mod$/i.test(FF)) throw new Error("Unrecognized modifier name: " + FF);
                    "mac" == LF ? ZF = !0 : VF = !0
                  }
                }
                return EF && (pF = "Alt-" + pF), VF && (pF = "Ctrl-" + pF), ZF && (pF = "Meta-" + pF), UF && (pF = "Shift-" + pF), pF
              }(FF, LF)));
            for (let LF = 1; LF < rF.length; LF++) {
              let yF = rF.slice(0, LF).join(" ");
              VF(yF, !0), NF[yF] || (NF[yF] = {
                preventDefault: !0,
                stopPropagation: !1,
                run: [LF => {
                  let EF = mV = {
                    view: LF,
                    prefix: yF,
                    scope: FF
                  };
                  return setTimeout((() => {
                    mV == EF && (mV = null)
                  }), hV), !0
                }]
              })
            }
            let AF = rF.join(" ");
            VF(AF, !1);
            let CF = NF[AF] || (NF[AF] = {
              preventDefault: !1,
              stopPropagation: !1,
              run: (null === (HF = null === (uF = NF._any) || void 0 === uF ? void 0 : uF.run) || void 0 === HF ? void 0 : HF.slice()) || []
            });
            UF && CF.run.push(UF), ZF && (CF.preventDefault = !0), pF && (CF.stopPropagation = !0)
          };
        for (let ZF of FF) {
          let FF = ZF.scope ? ZF.scope.split(" ") : ["editor"];
          if (ZF.any)
            for (let LF of FF) {
              let FF = yF[LF] || (yF[LF] = Object.create(null));
              FF._any || (FF._any = {
                preventDefault: !1,
                stopPropagation: !1,
                run: []
              });
              let {
                any: EF
              } = ZF;
              for (let LF in FF) FF[LF].run.push((FF => EF(FF, zV)))
            }
          let EF = ZF[LF] || ZF.key;
          if (EF)
            for (let LF of FF) UF(LF, EF, ZF.run, ZF.preventDefault, ZF.stopPropagation), ZF.shift && UF(LF, "Shift-" + EF, ZF.shift, ZF.preventDefault, ZF.stopPropagation)
        }
        return yF
      }(LF.reduce(((FF, LF) => FF.concat(LF)), []))), yF
    }

    function cV(FF, LF, yF) {
      return BV(KV(FF.state), LF, FF, yF)
    }
    let mV = null;
    const hV = 4e3;
    let zV = null;

    function BV(FF, LF, yF, VF) {
      zV = LF;
      let HF = function(FF) {
          var LF = !(pF && FF.metaKey && FF.shiftKey && !FF.ctrlKey && !FF.altKey || uF && FF.shiftKey && FF.key && 1 == FF.key.length || "Unidentified" == FF.key) && FF.key || (FF.shiftKey ? ZF : UF)[FF.keyCode] || FF.key || "Unidentified";
          return "Esc" == LF && (LF = "Escape"), "Del" == LF && (LF = "Delete"), "Left" == LF && (LF = "ArrowLeft"), "Up" == LF && (LF = "ArrowUp"), "Right" == LF && (LF = "ArrowRight"), "Down" == LF && (LF = "ArrowDown"), LF
        }(LF),
        NF = (0, EF.N)(HF, 0),
        rF = (0, EF.Q)(NF) == HF.length && " " != HF,
        AF = "",
        CF = !1,
        JF = !1,
        GF = !1;
      mV && mV.view == yF && mV.scope == VF && (AF = mV.prefix + " ", CE.indexOf(LF.keyCode) < 0 && (JF = !0, mV = null));
      let eF, bF, vF = new Set,
        QF = FF => {
          if (FF) {
            for (let LF of FF.run)
              if (!vF.has(LF) && (vF.add(LF), LF(yF))) return FF.stopPropagation && (GF = !0), !0;
            FF.preventDefault && (FF.stopPropagation && (GF = !0), JF = !0)
          }
          return !1
        },
        MF = FF[VF];
      return MF && (QF(MF[AF + nV(HF, LF, !rF)]) ? CF = !0 : !rF || !(LF.altKey || LF.metaKey || LF.ctrlKey) || RF.windows && LF.ctrlKey && LF.altKey || RF.mac && LF.altKey && !LF.ctrlKey && !LF.metaKey || !(eF = UF[LF.keyCode]) || eF == HF ? rF && LF.shiftKey && QF(MF[AF + nV(HF, LF, !0)]) && (CF = !0) : (QF(MF[AF + nV(eF, LF, !0)]) || LF.shiftKey && (bF = ZF[LF.keyCode]) != HF && bF != eF && QF(MF[AF + nV(bF, LF, !1)])) && (CF = !0), !CF && QF(MF._any) && (CF = !0)), JF && (CF = !0), CF && GF && LF.stopPropagation(), zV = null, CF
    }
    class oV {
      constructor(FF, LF, yF, EF, VF) {
        this.className = FF, this.left = LF, this.top = yF, this.width = EF, this.height = VF
      }
      draw() {
        let FF = document.createElement("div");
        return FF.className = this.className, this.adjust(FF), FF
      }
      update(FF, LF) {
        return LF.className == this.className && (this.adjust(FF), !0)
      }
      adjust(FF) {
        FF.style.left = this.left + "px", FF.style.top = this.top + "px", null != this.width && (FF.style.width = this.width + "px"), FF.style.height = this.height + "px"
      }
      eq(FF) {
        return this.left == FF.left && this.top == FF.top && this.width == FF.width && this.height == FF.height && this.className == FF.className
      }
      static forRange(FF, LF, yF) {
        if (yF.empty) {
          let EF = FF.coordsAtPos(yF.head, yF.assoc || 1);
          if (!EF) return [];
          let VF = sV(FF);
          return [new oV(LF, EF.left - VF.left, EF.top - VF.top, null, EF.bottom - EF.top)]
        }
        return function(FF, LF, yF) {
          if (yF.to <= FF.viewport.from || yF.from >= FF.viewport.to) return [];
          let EF = Math.max(yF.from, FF.viewport.from),
            VF = Math.min(yF.to, FF.viewport.to),
            UF = FF.textDirection == HL.LTR,
            ZF = FF.contentDOM,
            pF = ZF.getBoundingClientRect(),
            uF = sV(FF),
            HF = ZF.querySelector(".cm-line"),
            NF = HF && window.getComputedStyle(HF),
            rF = pF.left + (NF ? parseInt(NF.paddingLeft) + Math.min(0, parseInt(NF.textIndent)) : 0),
            AF = pF.right - (NF ? parseInt(NF.paddingRight) : 0),
            CF = oy(FF, EF, 1),
            JF = oy(FF, VF, -1),
            GF = CF.type == PF.Text ? CF : null,
            eF = JF.type == PF.Text ? JF : null;
          GF && (FF.lineWrapping || CF.widgetLineBreaks) && (GF = SV(FF, EF, 1, GF));
          eF && (FF.lineWrapping || JF.widgetLineBreaks) && (eF = SV(FF, VF, -1, eF));
          if (GF && eF && GF.from == eF.from && GF.to == eF.to) return vF(QF(yF.from, yF.to, GF));
          {
            let LF = GF ? QF(yF.from, null, GF) : MF(CF, !1),
              EF = eF ? QF(null, yF.to, eF) : MF(JF, !0),
              VF = [];
            return (GF || CF).to < (eF || JF).from - (GF && eF ? 1 : 0) || CF.widgetLineBreaks > 1 && LF.bottom + FF.defaultLineHeight / 2 < EF.top ? VF.push(bF(rF, LF.bottom, AF, EF.top)) : LF.bottom < EF.top && FF.elementAtHeight((LF.bottom + EF.top) / 2).type == PF.Text && (LF.bottom = EF.top = (LF.bottom + EF.top) / 2), vF(LF).concat(VF).concat(vF(EF))
          }

          function bF(FF, yF, EF, VF) {
            return new oV(LF, FF - uF.left, yF - uF.top, Math.max(0, EF - FF), VF - yF)
          }

          function vF(FF) {
            let {
              top: LF,
              bottom: yF,
              horizontal: EF
            } = FF, VF = [];
            for (let UF = 0; UF < EF.length; UF += 2) VF.push(bF(EF[UF], LF, EF[UF + 1], yF));
            return VF
          }

          function QF(LF, yF, EF) {
            let VF = 1e9,
              ZF = -1e9,
              pF = [];

            function uF(LF, yF, uF, HF, NF) {
              let CF = FF.coordsAtPos(LF, LF == EF.to ? -2 : 2),
                JF = FF.coordsAtPos(uF, uF == EF.from ? 2 : -2);
              CF && JF && (VF = Math.min(CF.top, JF.top, VF), ZF = Math.max(CF.bottom, JF.bottom, ZF), NF == HL.LTR ? pF.push(UF && yF ? rF : CF.left, UF && HF ? AF : JF.right) : pF.push(!UF && HF ? rF : JF.left, !UF && yF ? AF : CF.right))
            }
            let HF = null !== LF && void 0 !== LF ? LF : EF.from,
              NF = null !== yF && void 0 !== yF ? yF : EF.to;
            for (let UF of FF.kyF)
              if (UF.to > HF && UF.from < NF)
                for (let EF = Math.max(UF.from, HF), VF = Math.min(UF.to, NF);;) {
                  let UF = FF.state.doc.lineAt(EF);
                  for (let ZF of FF.bidiSpans(UF)) {
                    let FF = ZF.from + UF.from,
                      pF = ZF.to + UF.from;
                    if (FF >= VF) break;
                    pF > EF && uF(Math.max(FF, EF), null == LF && FF <= HF, Math.min(pF, VF), null == yF && pF >= NF, ZF.dir)
                  }
                  if (EF = UF.to + 1, EF >= VF) break
                }
            return 0 == pF.length && uF(HF, null == LF, NF, null == yF, FF.textDirection), {
              top: VF,
              bottom: ZF,
              horizontal: pF
            }
          }

          function MF(FF, LF) {
            let yF = pF.top + (LF ? FF.top : FF.bottom);
            return {
              top: yF,
              bottom: yF,
              horizontal: []
            }
          }
        }(FF, LF, yF)
      }
    }

    function sV(FF) {
      let LF = FF.scrollDOM.getBoundingClientRect();
      return {
        left: (FF.textDirection == HL.LTR ? LF.left : LF.right - FF.scrollDOM.clientWidth * FF.scaleX) - FF.scrollDOM.scrollLeft * FF.scaleX,
        top: LF.top - FF.scrollDOM.scrollTop * FF.scaleY
      }
    }

    function SV(FF, LF, yF, EF) {
      let VF = FF.coordsAtPos(LF, 2 * yF);
      if (!VF) return EF;
      let UF = FF.dom.getBoundingClientRect(),
        ZF = (VF.top + VF.bottom) / 2,
        pF = FF.posAtCoords({
          x: UF.left + 1,
          y: ZF
        }),
        uF = FF.posAtCoords({
          x: UF.right - 1,
          y: ZF
        });
      return null == pF || null == uF ? EF : {
        from: Math.max(EF.from, Math.min(pF, uF)),
        to: Math.min(EF.to, Math.max(pF, uF))
      }
    }
    class lV {
      constructor(FF, LF) {
        this.view = FF, this.layer = LF, this.drawn = [], this.scaleX = 1, this.scaleY = 1, this.measureReq = {
          read: this.measure.bind(this),
          write: this.draw.bind(this)
        }, this.dom = FF.scrollDOM.appendChild(document.createElement("div")), this.dom.classList.add("cm-layer"), LF.above && this.dom.classList.add("cm-layer-above"), LF.class && this.dom.classList.add(LF.class), this.scale(), this.dom.setAttribute("aria-hidden", "true"), this.setOrder(FF.state), FF.requestMeasure(this.measureReq), LF.mount && LF.mount(this.dom, FF)
      }
      update(FF) {
        FF.startState.facet(OV) != FF.state.facet(OV) && this.setOrder(FF.state), (this.layer.update(FF, this.dom) || FF.geometryChanged) && (this.scale(), FF.view.requestMeasure(this.measureReq))
      }
      docViewUpdate(FF) {
        !1 !== this.layer.updateOnDocViewUpdate && FF.requestMeasure(this.measureReq)
      }
      setOrder(FF) {
        let LF = 0,
          yF = FF.facet(OV);
        for (; LF < yF.length && yF[LF] != this.layer;) LF++;
        this.dom.style.zIndex = String((this.layer.above ? 150 : -1) - LF)
      }
      measure() {
        return this.layer.markers(this.view)
      }
      scale() {
        let {
          scaleX: FF,
          scaleY: LF
        } = this.view;
        FF == this.scaleX && LF == this.scaleY || (this.scaleX = FF, this.scaleY = LF, this.dom.style.transform = `scale(${1/FF}, ${1/LF})`)
      }
      draw(FF) {
        if (FF.length != this.drawn.length || FF.some(((FF, LF) => {
            return yF = FF, EF = this.drawn[LF], !(yF.constructor == EF.constructor && yF.eq(EF));
            var yF, EF
          }))) {
          let LF = this.dom.firstChild,
            yF = 0;
          for (let EF of FF) EF.update && LF && EF.constructor && this.drawn[yF].constructor && EF.update(LF, this.drawn[yF]) ? (LF = LF.nextSibling, yF++) : this.dom.insertBefore(EF.draw(), LF);
          for (; LF;) {
            let FF = LF.nextSibling;
            LF.remove(), LF = FF
          }
          this.drawn = FF, RF.webkit && (this.dom.style.display = this.dom.firstChild ? "" : "none")
        }
      }
      destroy() {
        this.layer.destroy && this.layer.destroy(this.dom, this.view), this.dom.remove()
      }
    }
    const OV = EF.l.define();

    function jV(FF) {
      return [xL.define((LF => new lV(LF, FF))), OV.of(FF)]
    }
    const YV = EF.l.define({
      combine: FF => (0, EF.R)(FF, {
        cursorBlinkRate: 1200,
        drawRangeCursor: !0,
        iosSelectionHandles: !0
      }, {
        cursorBlinkRate: (FF, LF) => Math.min(FF, LF),
        drawRangeCursor: (FF, LF) => FF || LF
      })
    });

    function xV() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [YV.of(FF), iV, FU, LU, zL.of(!0)]
    }

    function TV(FF) {
      return FF.startState.facet(YV) != FF.state.facet(YV)
    }
    const iV = jV({
      above: !0,
      markers(FF) {
        let {
          state: LF
        } = FF, yF = LF.facet(YV), VF = [];
        for (let UF of LF.selection.AA) {
          let ZF = UF == LF.selection.main;
          if (UF.empty || yF.drawRangeCursor && !(ZF && RF.ios && yF.iosSelectionHandles)) {
            let LF = ZF ? "cm-cursor cm-cursor-primary" : "cm-cursor cm-cursor-secondary",
              yF = UF.empty ? UF : EF.i.cursor(UF.head, UF.assoc);
            for (let EF of oV.forRange(FF, LF, yF)) VF.push(EF)
          }
        }
        return VF
      },
      update(FF, LF) {
        FF.transactions.some((FF => FF.selection)) && (LF.style.animationName = "cm-blink" == LF.style.animationName ? "cm-blink2" : "cm-blink");
        let yF = TV(FF);
        return yF && dV(FF.state, LF), FF.docChanged || FF.selectionSet || yF
      },
      mount(FF, LF) {
        dV(LF.state, FF)
      },
      class: "cm-cursorLayer"
    });

    function dV(FF, LF) {
      LF.style.animationDuration = FF.facet(YV).cursorBlinkRate + "ms"
    }
    const FU = jV({
        above: !1,
        markers(FF) {
          let LF = [],
            {
              main: yF,
              AA: VF
            } = FF.state.selection;
          for (let EF of VF)
            if (!EF.empty)
              for (let yF of oV.forRange(FF, "cm-selectionBackground", EF)) LF.push(yF);
          if (RF.ios && !yF.empty && FF.state.facet(YV).iosSelectionHandles) {
            for (let VF of oV.forRange(FF, "cm-selectionHandle cm-selectionHandle-start", EF.i.cursor(yF.from, 1))) LF.push(VF);
            for (let VF of oV.forRange(FF, "cm-selectionHandle cm-selectionHandle-end", EF.i.cursor(yF.to, 1))) LF.push(VF)
          }
          return LF
        },
        update: (FF, LF) => FF.docChanged || FF.selectionSet || FF.viewportChanged || TV(FF),
        class: "cm-selectionLayer"
      }),
      LU = EF.q.highest(gV.theme({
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
      yU = EF.A.define({
        map: (FF, LF) => null == FF ? null : LF.mapPos(FF)
      }),
      EU = EF.D.define({
        create: () => null,
        update: (FF, LF) => (null != FF && (FF = LF.changes.mapPos(FF)), LF.effects.reduce(((FF, LF) => LF.is(yU) ? LF.value : FF), FF))
      }),
      VU = xL.fromClass(class {
        constructor(FF) {
          this.view = FF, this.cursor = null, this.measureReq = {
            read: this.readPos.bind(this),
            write: this.drawCursor.bind(this)
          }
        }
        update(FF) {
          var LF;
          let yF = FF.state.field(EU);
          null == yF ? null != this.cursor && (null === (LF = this.cursor) || void 0 === LF || LF.remove(), this.cursor = null) : (this.cursor || (this.cursor = this.view.scrollDOM.appendChild(document.createElement("div")), this.cursor.className = "cm-dropCursor"), (FF.startState.field(EU) != yF || FF.docChanged || FF.geometryChanged) && this.view.requestMeasure(this.measureReq))
        }
        readPos() {
          let {
            view: FF
          } = this, LF = FF.state.field(EU), yF = null != LF && FF.coordsAtPos(LF);
          if (!yF) return null;
          let EF = FF.scrollDOM.getBoundingClientRect();
          return {
            left: yF.left - EF.left + FF.scrollDOM.scrollLeft * FF.scaleX,
            top: yF.top - EF.top + FF.scrollDOM.scrollTop * FF.scaleY,
            height: yF.bottom - yF.top
          }
        }
        drawCursor(FF) {
          if (this.cursor) {
            let {
              scaleX: LF,
              scaleY: yF
            } = this.view;
            FF ? (this.cursor.style.left = FF.left / LF + "px", this.cursor.style.top = FF.top / yF + "px", this.cursor.style.height = FF.height / yF + "px") : this.cursor.style.left = "-100000px"
          }
        }
        destroy() {
          this.cursor && this.cursor.remove()
        }
        setDropPos(FF) {
          this.view.state.field(EU) != FF && this.view.dispatch({
            effects: yU.of(FF)
          })
        }
      }, {
        eventObservers: {
          dragover(FF) {
            this.setDropPos(this.view.posAtCoords({
              x: FF.clientX,
              y: FF.clientY
            }))
          },
          dragleave(FF) {
            FF.target != this.view.contentDOM && this.view.contentDOM.contains(FF.relatedTarget) || this.setDropPos(null)
          },
          dragend() {
            this.setDropPos(null)
          },
          drop() {
            this.setDropPos(null)
          }
        }
      });

    function UU() {
      return [EU, VU]
    }

    function ZU(FF, LF, yF, EF, VF) {
      LF.lastIndex = 0;
      for (let UF, ZF = FF.iterRange(yF, EF), pF = yF; !ZF.next().done; pF += ZF.value.length)
        if (!ZF.lineBreak)
          for (; UF = LF.exec(ZF.value);) VF(pF + UF.index, UF)
    }
    class pU {
      constructor(FF) {
        const {
          regexp: LF,
          decoration: yF,
          decorate: EF,
          boundary: VF,
          maxLength: UF = 1e3
        } = FF;
        if (!LF.global) throw new RangeError("The regular expression given to MatchDecorator should have its 'g' flag set");
        if (this.regexp = LF, EF) this.addMatch = (FF, LF, yF, VF) => EF(VF, yF, yF + FF[0].length, FF, LF);
        else if ("function" == typeof yF) this.addMatch = (FF, LF, EF, VF) => {
          let UF = yF(FF, LF, EF);
          UF && VF(EF, EF + FF[0].length, UF)
        };
        else {
          if (!yF) throw new RangeError("Either 'decorate' or 'decoration' should be provided to MatchDecorator");
          this.addMatch = (FF, LF, EF, VF) => VF(EF, EF + FF[0].length, yF)
        }
        this.boundary = VF, this.maxLength = UF
      }
      createDeco(FF) {
        let LF = new EF.s,
          yF = LF.add.bind(LF);
        for (let {
            from: EF,
            to: VF
          }
          of
          function(FF, LF) {
            let yF = FF.kyF;
            if (1 == yF.length && yF[0].from == FF.viewport.from && yF[0].to == FF.viewport.to) return yF;
            let EF = [];
            for (let {
                from: VF,
                to: UF
              }
              of yF) VF = Math.max(FF.state.doc.lineAt(VF).from, VF - LF), UF = Math.min(FF.state.doc.lineAt(UF).to, UF + LF), EF.length && EF[EF.length - 1].to >= VF ? EF[EF.length - 1].to = UF : EF.push({
              from: VF,
              to: UF
            });
            return EF
          }(FF, this.maxLength)) ZU(FF.state.doc, this.regexp, EF, VF, ((LF, EF) => this.addMatch(EF, FF, LF, yF)));
        return LF.finish()
      }
      updateDeco(FF, LF) {
        let yF = 1e9,
          EF = -1;
        return FF.docChanged && FF.changes.iterChanges(((LF, VF, UF, ZF) => {
          ZF >= FF.view.viewport.from && UF <= FF.view.viewport.to && (yF = Math.min(UF, yF), EF = Math.max(ZF, EF))
        })), FF.viewportMoved || EF - yF > 1e3 ? this.createDeco(FF.view) : EF > -1 ? this.updateRange(FF.view, LF.map(FF.changes), yF, EF) : LF
      }
      updateRange(FF, LF, yF, EF) {
        for (let VF of FF.kyF) {
          let UF = Math.max(VF.from, yF),
            ZF = Math.min(VF.to, EF);
          if (ZF >= UF) {
            let yF = FF.state.doc.lineAt(UF),
              EF = yF.to < ZF ? FF.state.doc.lineAt(ZF) : yF,
              pF = Math.max(VF.from, yF.from),
              uF = Math.min(VF.to, EF.to);
            if (this.boundary) {
              for (; UF > yF.from; UF--)
                if (this.boundary.test(yF.text[UF - 1 - yF.from])) {
                  pF = UF;
                  break
                } for (; ZF < EF.to; ZF++)
                if (this.boundary.test(EF.text[ZF - EF.from])) {
                  uF = ZF;
                  break
                }
            }
            let HF, NF = [],
              rF = (FF, LF, yF) => NF.push(yF.range(FF, LF));
            if (yF == EF)
              for (this.regexp.lastIndex = pF - yF.from;
                (HF = this.regexp.exec(yF.text)) && HF.index < uF - yF.from;) this.addMatch(HF, FF, HF.index + yF.from, rF);
            else ZU(FF.state.doc, this.regexp, pF, uF, ((LF, yF) => this.addMatch(yF, FF, LF, rF)));
            LF = LF.update({
              filterFrom: pF,
              filterTo: uF,
              filter: (FF, LF) => FF < pF || LF > uF,
              add: NF
            })
          }
        }
        return LF
      }
    }
    const uU = null != /x/.unicode ? "gu" : "g",
      HU = new RegExp("[\0-\b\n-\x1f\x7f-\x9f\xad\u061c\u200b\u200e\u200f\u2028\u2029\u202d\u202e\u2066\u2067\u2069\ufeff\ufff9-\ufffc]", uU),
      NU = {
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
    let rU = null;
    const AU = EF.l.define({
      combine(FF) {
        let LF = (0, EF.R)(FF, {
          render: null,
          specialChars: HU,
          addSpecialChars: null
        });
        return (LF.replaceTabs = ! function() {
          var FF;
          if (null == rU && "undefined" != typeof document && document.body) {
            let LF = document.body.style;
            rU = null != (null !== (FF = LF.tabSize) && void 0 !== FF ? FF : LF.MozTabSize)
          }
          return rU || !1
        }()) && (LF.specialChars = new RegExp("\t|" + LF.specialChars.source, uU)), LF.addSpecialChars && (LF.specialChars = new RegExp(LF.specialChars.source + "|" + LF.addSpecialChars.source, uU)), LF
      }
    });

    function CU() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [AU.of(FF), JU || (JU = xL.fromClass(class {
        constructor(FF) {
          this.view = FF, this.ny = nF.none, this.decorationCache = Object.create(null), this.decorator = this.makeDecorator(FF.state.facet(AU)), this.ny = this.decorator.createDeco(FF)
        }
        makeDecorator(FF) {
          return new pU({
            regexp: FF.specialChars,
            decoration: (LF, yF, VF) => {
              let {
                doc: UF
              } = yF.state, ZF = (0, EF.N)(LF[0], 0);
              if (9 == ZF) {
                let FF = UF.lineAt(VF),
                  LF = yF.state.tabSize,
                  ZF = (0, EF.V)(FF.text, LF, VF - FF.from);
                return nF.replace({
                  widget: new eU((LF - ZF % LF) * this.view.defaultCharacterWidth / this.view.scaleX)
                })
              }
              return this.decorationCache[ZF] || (this.decorationCache[ZF] = nF.replace({
                widget: new GU(FF, ZF)
              }))
            },
            boundary: FF.replaceTabs ? void 0 : /[^]/
          })
        }
        update(FF) {
          let LF = FF.state.facet(AU);
          FF.startState.facet(AU) != LF ? (this.decorator = this.makeDecorator(LF), this.ny = this.decorator.createDeco(FF.view)) : this.ny = this.decorator.updateDeco(FF, this.ny)
        }
      }, {
        ny: FF => FF.ny
      }))]
    }
    let JU = null;
    class GU extends kF {
      constructor(FF, LF) {
        super(), this.options = FF, this.code = LF
      }
      eq(FF) {
        return FF.code == this.code
      }
      toDOM(FF) {
        let LF = function(FF) {
            return FF >= 32 ? "\u2022" : 10 == FF ? "\u2424" : String.fromCharCode(9216 + FF)
          }(this.code),
          yF = FF.state.phrase("Control character") + " " + (NU[this.code] || "0x" + this.code.toString(16)),
          EF = this.options.render && this.options.render(this.code, yF, LF);
        if (EF) return EF;
        let VF = document.createElement("span");
        return VF.textContent = LF, VF.title = yF, VF.setAttribute("aria-label", yF), VF.className = "cm-specialChar", VF
      }
      ignoreEvent() {
        return !1
      }
    }
    class eU extends kF {
      constructor(FF) {
        super(), this.width = FF
      }
      eq(FF) {
        return FF.width == this.width
      }
      toDOM() {
        let FF = document.createElement("span");
        return FF.textContent = "\t", FF.className = "cm-tab", FF.style.width = this.width + "px", FF
      }
      ignoreEvent() {
        return !1
      }
    }

    function bU() {
      return QU
    }
    const vU = nF.line({
        class: "cm-activeLine"
      }),
      QU = xL.fromClass(class {
        constructor(FF) {
          this.ny = this.getDeco(FF)
        }
        update(FF) {
          (FF.docChanged || FF.selectionSet) && (this.ny = this.getDeco(FF.view))
        }
        getDeco(FF) {
          let LF = -1,
            yF = [];
          for (let EF of FF.state.selection.AA) {
            let VF = FF.lineBlockAt(EF.head);
            VF.from > LF && (yF.push(vU.range(VF.from)), LF = VF.from)
          }
          return nF.set(yF)
        }
      }, {
        ny: FF => FF.ny
      });
    class MU extends kF {
      constructor(FF) {
        super(), this.content = FF
      }
      toDOM(FF) {
        let LF = document.createElement("span");
        return LF.className = "cm-placeholder", LF.style.pointerEvents = "none", LF.appendChild("string" == typeof this.content ? document.createTextNode(this.content) : "function" == typeof this.content ? this.content(FF) : this.content.cloneNode(!0)), LF.setAttribute("aria-hidden", "true"), LF
      }
      coordsAt(FF) {
        let LF = FF.firstChild ? oF(FF.firstChild) : [];
        if (!LF.length) return null;
        let yF = window.getComputedStyle(FF.parentNode),
          EF = YF(LF[0], "rtl" != yF.direction),
          VF = parseInt(yF.lineHeight);
        return EF.bottom - EF.top > 1.5 * VF ? {
          left: EF.left,
          right: EF.right,
          top: EF.top,
          bottom: EF.top + VF
        } : EF
      }
      ignoreEvent() {
        return !1
      }
    }

    function wU(FF) {
      let LF = xL.fromClass(class {
        constructor(LF) {
          this.view = LF, this.placeholder = FF ? nF.set([nF.widget({
            widget: new MU(FF),
            side: 1
          }).range(0)]) : nF.none
        }
        get ny() {
          return this.view.state.doc.length ? nF.none : this.placeholder
        }
      }, {
        ny: FF => FF.ny
      });
      return "string" == typeof FF ? [LF, gV.contentAttributes.of({
        "aria-placeholder": FF
      })] : LF
    }
    const aU = 2e3;

    function RU(FF, LF) {
      let yF = FF.posAtCoords({
          x: LF.clientX,
          y: LF.clientY
        }, !1),
        VF = FF.state.doc.lineAt(yF),
        UF = yF - VF.from,
        ZF = UF > aU ? -1 : UF == VF.length ? function(FF, LF) {
          let yF = FF.coordsAtPos(FF.viewport.from);
          return yF ? Math.round(Math.abs((yF.left - LF) / FF.defaultCharacterWidth)) : -1
        }(FF, LF.clientX) : (0, EF.V)(VF.text, FF.state.tabSize, yF - VF.from);
      return {
        line: VF.number,
        col: ZF,
        off: UF
      }
    }

    function qU(FF, LF) {
      let yF = RU(FF, LF),
        VF = FF.state.selection;
      return yF ? {
        update(FF) {
          if (FF.docChanged) {
            let LF = FF.changes.mapPos(FF.startState.doc.line(yF.line).from),
              EF = FF.state.doc.lineAt(LF);
            yF = {
              line: EF.number,
              col: yF.col,
              off: Math.min(yF.off, EF.length)
            }, VF = VF.map(FF.changes)
          }
        },
        get(LF, UF, ZF) {
          let pF = RU(FF, LF);
          if (!pF) return VF;
          let uF = function(FF, LF, yF) {
            let VF = Math.min(LF.line, yF.line),
              UF = Math.max(LF.line, yF.line),
              ZF = [];
            if (LF.off > aU || yF.off > aU || LF.col < 0 || yF.col < 0) {
              let pF = Math.min(LF.off, yF.off),
                uF = Math.max(LF.off, yF.off);
              for (let LF = VF; LF <= UF; LF++) {
                let yF = FF.doc.line(LF);
                yF.length <= uF && ZF.push(EF.i.range(yF.from + pF, yF.to + uF))
              }
            } else {
              let pF = Math.min(LF.col, yF.col),
                uF = Math.max(LF.col, yF.col);
              for (let LF = VF; LF <= UF; LF++) {
                let yF = FF.doc.line(LF),
                  VF = (0, EF.Z)(yF.text, pF, FF.tabSize, !0);
                if (VF < 0) ZF.push(EF.i.cursor(yF.to));
                else {
                  let LF = (0, EF.Z)(yF.text, uF, FF.tabSize);
                  ZF.push(EF.i.range(yF.from + VF, yF.from + LF))
                }
              }
            }
            return ZF
          }(FF.state, yF, pF);
          return uF.length ? ZF ? EF.i.create(uF.concat(VF.AA)) : EF.i.create(uF) : VF
        }
      } : null
    }

    function gU(FF) {
      let LF = (null === FF || void 0 === FF ? void 0 : FF.eventFilter) || (FF => FF.altKey && 0 == FF.button);
      return gV.mouseSelectionStyle.of(((FF, yF) => LF(yF) ? qU(FF, yF) : null))
    }
    const fU = {
        Alt: [18, FF => !!FF.altKey],
        Control: [17, FF => !!FF.ctrlKey],
        Shift: [16, FF => !!FF.shiftKey],
        Meta: [91, FF => !!FF.metaKey]
      },
      tU = {
        style: "cursor: crosshair"
      };

    function XU() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        [LF, yF] = fU[FF.key || "Alt"],
        EF = xL.fromClass(class {
          constructor(FF) {
            this.view = FF, this.isDown = !1
          }
          set(FF) {
            this.isDown != FF && (this.isDown = FF, this.view.update([]))
          }
        }, {
          eventObservers: {
            keydown(FF) {
              this.set(FF.keyCode == LF || yF(FF))
            },
            keyup(FF) {
              FF.keyCode != LF && yF(FF) || this.set(!1)
            },
            mousemove(FF) {
              this.set(yF(FF))
            }
          }
        });
      return [EF, gV.contentAttributes.of((FF => {
        var LF;
        return (null === (LF = FF.plugin(EF)) || void 0 === LF ? void 0 : LF.isDown) ? tU : null
      }))]
    }
    const kU = "-10000px";
    class PU {
      constructor(FF, LF, yF, EF) {
        this.facet = LF, this.createTooltipView = yF, this.removeTooltipView = EF, this.input = FF.state.facet(LF), this.tooltips = this.input.filter((FF => FF));
        let VF = null;
        this.tooltipViews = this.tooltips.map((FF => VF = yF(FF, VF)))
      }
      update(FF, LF) {
        var yF;
        let EF = FF.state.facet(this.facet),
          VF = EF.filter((FF => FF));
        if (EF === this.input) {
          for (let LF of this.tooltipViews) LF.update && LF.update(FF);
          return !1
        }
        let UF = [],
          ZF = LF ? [] : null;
        for (let pF = 0; pF < VF.length; pF++) {
          let yF = VF[pF],
            EF = -1;
          if (yF) {
            for (let FF = 0; FF < this.tooltips.length; FF++) {
              let LF = this.tooltips[FF];
              LF && LF.create == yF.create && (EF = FF)
            }
            if (EF < 0) UF[pF] = this.createTooltipView(yF, pF ? UF[pF - 1] : null), ZF && (ZF[pF] = !!yF.above);
            else {
              let yF = UF[pF] = this.tooltipViews[EF];
              ZF && (ZF[pF] = LF[EF]), yF.update && yF.update(FF)
            }
          }
        }
        for (let pF of this.tooltipViews) UF.indexOf(pF) < 0 && (this.removeTooltipView(pF), null === (yF = pF.destroy) || void 0 === yF || yF.call(pF));
        return LF && (ZF.forEach(((FF, yF) => LF[yF] = FF)), LF.length = ZF.length), this.input = EF, this.tooltips = VF, this.tooltipViews = UF, !0
      }
    }

    function nU(FF) {
      let LF = FF.dom.ownerDocument.documentElement;
      return {
        top: 0,
        left: 0,
        bottom: LF.clientHeight,
        right: LF.clientWidth
      }
    }
    const IU = EF.l.define({
        combine: FF => {
          var LF, yF, EF;
          return {
            position: RF.ios ? "absolute" : (null === (LF = FF.find((FF => FF.position))) || void 0 === LF ? void 0 : LF.position) || "fixed",
            parent: (null === (yF = FF.find((FF => FF.parent))) || void 0 === yF ? void 0 : yF.parent) || null,
            tooltipSpace: (null === (EF = FF.find((FF => FF.tooltipSpace))) || void 0 === EF ? void 0 : EF.tooltipSpace) || nU
          }
        }
      }),
      DU = new WeakMap,
      WU = xL.fromClass(class {
        constructor(FF) {
          this.view = FF, this.above = [], this.inView = !0, this.madeAbsolute = !1, this.lastTransaction = 0, this.measureTimeout = -1;
          let LF = FF.state.facet(IU);
          this.position = LF.position, this.parent = LF.parent, this.classes = FF.themeClasses, this.createContainer(), this.measureReq = {
            read: this.readMeasure.bind(this),
            write: this.writeMeasure.bind(this),
            key: this
          }, this.resizeObserver = "function" == typeof ResizeObserver ? new ResizeObserver((() => this.measureSoon())) : null, this.manager = new PU(FF, hU, ((FF, LF) => this.createTooltip(FF, LF)), (FF => {
            this.resizeObserver && this.resizeObserver.unobserve(FF.dom), FF.dom.remove()
          })), this.above = this.manager.tooltips.map((FF => !!FF.above)), this.intersectionObserver = "function" == typeof IntersectionObserver ? new IntersectionObserver((FF => {
            Date.now() > this.lastTransaction - 50 && FF.length > 0 && FF[FF.length - 1].intersectionRatio < 1 && this.measureSoon()
          }), {
            threshold: [1]
          }) : null, this.observeIntersection(), FF.win.addEventListener("resize", this.measureSoon = this.measureSoon.bind(this)), this.maybeMeasure()
        }
        createContainer() {
          this.parent ? (this.container = document.createElement("div"), this.container.style.position = "relative", this.container.className = this.view.themeClasses, this.parent.appendChild(this.container)) : this.container = this.view.dom
        }
        observeIntersection() {
          if (this.intersectionObserver) {
            this.intersectionObserver.disconnect();
            for (let FF of this.manager.tooltipViews) this.intersectionObserver.observe(FF.dom)
          }
        }
        measureSoon() {
          this.measureTimeout < 0 && (this.measureTimeout = setTimeout((() => {
            this.measureTimeout = -1, this.maybeMeasure()
          }), 50))
        }
        update(FF) {
          FF.transactions.length && (this.lastTransaction = Date.now());
          let LF = this.manager.update(FF, this.above);
          LF && this.observeIntersection();
          let yF = LF || FF.geometryChanged,
            EF = FF.state.facet(IU);
          if (EF.position != this.position && !this.madeAbsolute) {
            this.position = EF.position;
            for (let FF of this.manager.tooltipViews) FF.dom.style.position = this.position;
            yF = !0
          }
          if (EF.parent != this.parent) {
            this.parent && this.container.remove(), this.parent = EF.parent, this.createContainer();
            for (let FF of this.manager.tooltipViews) this.container.appendChild(FF.dom);
            yF = !0
          } else this.parent && this.view.themeClasses != this.classes && (this.classes = this.container.className = this.view.themeClasses);
          yF && this.maybeMeasure()
        }
        createTooltip(FF, LF) {
          let yF = FF.create(this.view),
            EF = LF ? LF.dom : null;
          if (yF.dom.classList.add("cm-tooltip"), FF.arrow && !yF.dom.querySelector(".cm-tooltip > .cm-tooltip-arrow")) {
            let FF = document.createElement("div");
            FF.className = "cm-tooltip-arrow", yF.dom.appendChild(FF)
          }
          return yF.dom.style.position = this.position, yF.dom.style.top = kU, yF.dom.style.left = "0px", this.container.insertBefore(yF.dom, EF), yF.mount && yF.mount(this.view), this.resizeObserver && this.resizeObserver.observe(yF.dom), yF
        }
        destroy() {
          var FF, LF, yF;
          this.view.win.removeEventListener("resize", this.measureSoon);
          for (let EF of this.manager.tooltipViews) EF.dom.remove(), null === (FF = EF.destroy) || void 0 === FF || FF.call(EF);
          this.parent && this.container.remove(), null === (LF = this.resizeObserver) || void 0 === LF || LF.disconnect(), null === (yF = this.intersectionObserver) || void 0 === yF || yF.disconnect(), clearTimeout(this.measureTimeout)
        }
        readMeasure() {
          let FF = 1,
            LF = 1,
            yF = !1;
          if ("fixed" == this.position && this.manager.tooltipViews.length) {
            let {
              dom: FF
            } = this.manager.tooltipViews[0];
            if (RF.safari) {
              let LF = FF.getBoundingClientRect();
              yF = Math.abs(LF.top + 1e4) > 1 || Math.abs(LF.left) > 1
            } else yF = !!FF.offsetParent && FF.offsetParent != this.container.ownerDocument.body
          }
          if (yF || "absolute" == this.position)
            if (this.parent) {
              let yF = this.parent.getBoundingClientRect();
              yF.width && yF.height && (FF = yF.width / this.parent.offsetWidth, LF = yF.height / this.parent.offsetHeight)
            } else({
              scaleX: FF,
              scaleY: LF
            } = this.view.viewState);
          let EF = this.view.scrollDOM.getBoundingClientRect(),
            VF = py(this.view);
          return {
            visible: {
              left: EF.left + VF.left,
              top: EF.top + VF.top,
              right: EF.right - VF.right,
              bottom: EF.bottom - VF.bottom
            },
            parent: this.parent ? this.container.getBoundingClientRect() : this.view.dom.getBoundingClientRect(),
            pos: this.manager.tooltips.map(((FF, LF) => {
              let yF = this.manager.tooltipViews[LF];
              return yF.getCoords ? yF.getCoords(FF.pos) : this.view.coordsAtPos(FF.pos)
            })),
            size: this.manager.tooltipViews.map((FF => {
              let {
                dom: LF
              } = FF;
              return LF.getBoundingClientRect()
            })),
            space: this.view.state.facet(IU).tooltipSpace(this.view),
            scaleX: FF,
            scaleY: LF,
            makeAbsolute: yF
          }
        }
        writeMeasure(FF) {
          var LF;
          if (FF.makeAbsolute) {
            this.madeAbsolute = !0, this.position = "absolute";
            for (let FF of this.manager.tooltipViews) FF.dom.style.position = "absolute"
          }
          let {
            visible: yF,
            space: EF,
            scaleX: VF,
            scaleY: UF
          } = FF, ZF = [];
          for (let pF = 0; pF < this.manager.tooltips.length; pF++) {
            let uF = this.manager.tooltips[pF],
              HF = this.manager.tooltipViews[pF],
              {
                dom: NF
              } = HF,
              rF = FF.pos[pF],
              AF = FF.size[pF];
            if (!rF || !1 !== uF.clip && (rF.bottom <= Math.max(yF.top, EF.top) || rF.top >= Math.min(yF.bottom, EF.bottom) || rF.right < Math.max(yF.left, EF.left) - .1 || rF.left > Math.min(yF.right, EF.right) + .1)) {
              NF.style.top = kU;
              continue
            }
            let CF = uF.arrow ? HF.dom.querySelector(".cm-tooltip-arrow") : null,
              JF = CF ? 7 : 0,
              GF = AF.right - AF.left,
              eF = null !== (LF = DU.get(HF)) && void 0 !== LF ? LF : AF.bottom - AF.top,
              bF = HF.offset || mU,
              vF = this.view.textDirection == HL.LTR,
              QF = AF.width > EF.right - EF.left ? vF ? EF.left : EF.right - AF.width : vF ? Math.max(EF.left, Math.min(rF.left - (CF ? 14 : 0) + bF.x, EF.right - GF)) : Math.min(Math.max(EF.left, rF.left - GF + (CF ? 14 : 0) - bF.x), EF.right - GF),
              MF = this.above[pF];
            !uF.strictSide && (MF ? rF.top - eF - JF - bF.y < EF.top : rF.bottom + eF + JF + bF.y > EF.bottom) && MF == EF.bottom - rF.bottom > rF.top - EF.top && (MF = this.above[pF] = !MF);
            let wF = (MF ? rF.top - EF.top : EF.bottom - rF.bottom) - JF;
            if (wF < eF && !1 !== HF.resize) {
              if (wF < this.view.defaultLineHeight) {
                NF.style.top = kU;
                continue
              }
              DU.set(HF, eF), NF.style.height = (eF = wF) / UF + "px"
            } else NF.style.height && (NF.style.height = "");
            let aF = MF ? rF.top - eF - JF - bF.y : rF.bottom + JF + bF.y,
              RF = QF + GF;
            if (!0 !== HF.overlap)
              for (let FF of ZF) FF.left < RF && FF.right > QF && FF.top < aF + eF && FF.bottom > aF && (aF = MF ? FF.top - eF - 2 - JF : FF.bottom + JF + 2);
            if ("absolute" == this.position ? (NF.style.top = (aF - FF.parent.top) / UF + "px", KU(NF, (QF - FF.parent.left) / VF)) : (NF.style.top = aF / UF + "px", KU(NF, QF / VF)), CF) {
              let FF = rF.left + (vF ? bF.x : -bF.x) - (QF + 14 - 7);
              CF.style.left = FF / VF + "px"
            }!0 !== HF.overlap && ZF.push({
              left: QF,
              top: aF,
              right: RF,
              bottom: aF + eF
            }), NF.classList.toggle("cm-tooltip-above", MF), NF.classList.toggle("cm-tooltip-below", !MF), HF.positioned && HF.positioned(FF.space)
          }
        }
        maybeMeasure() {
          if (this.manager.tooltips.length && (this.view.inView && this.view.requestMeasure(this.measureReq), this.inView != this.view.inView && (this.inView = this.view.inView, !this.inView)))
            for (let FF of this.manager.tooltipViews) FF.dom.style.top = kU
        }
      }, {
        eventObservers: {
          scroll() {
            this.maybeMeasure()
          }
        }
      });

    function KU(FF, LF) {
      let yF = parseInt(FF.style.left, 10);
      (isNaN(yF) || Math.abs(LF - yF) > 1) && (FF.style.left = LF + "px")
    }
    const cU = gV.baseTheme({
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
      mU = {
        x: 0,
        y: 0
      },
      hU = EF.l.define({
        enables: [WU, cU]
      }),
      zU = EF.l.define({
        combine: FF => FF.reduce(((FF, LF) => FF.concat(LF)), [])
      });
    class BU {
      static create(FF) {
        return new BU(FF)
      }
      constructor(FF) {
        this.view = FF, this.mounted = !1, this.dom = document.createElement("div"), this.dom.classList.add("cm-tooltip-hover"), this.manager = new PU(FF, zU, ((FF, LF) => this.createHostedView(FF, LF)), (FF => FF.dom.remove()))
      }
      createHostedView(FF, LF) {
        let yF = FF.create(this.view);
        return yF.dom.classList.add("cm-tooltip-section"), this.dom.insertBefore(yF.dom, LF ? LF.dom.nextSibling : this.dom.firstChild), this.mounted && yF.mount && yF.mount(this.view), yF
      }
      mount(FF) {
        for (let LF of this.manager.tooltipViews) LF.mount && LF.mount(FF);
        this.mounted = !0
      }
      positioned(FF) {
        for (let LF of this.manager.tooltipViews) LF.positioned && LF.positioned(FF)
      }
      update(FF) {
        this.manager.update(FF)
      }
      destroy() {
        var FF;
        for (let LF of this.manager.tooltipViews) null === (FF = LF.destroy) || void 0 === FF || FF.call(LF)
      }
      passProp(FF) {
        let LF;
        for (let yF of this.manager.tooltipViews) {
          let EF = yF[FF];
          if (void 0 !== EF)
            if (void 0 === LF) LF = EF;
            else if (LF !== EF) return
        }
        return LF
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
    const oU = hU.compute([zU], (FF => {
      let LF = FF.facet(zU);
      return 0 === LF.length ? null : {
        pos: Math.min(...LF.map((FF => FF.pos))),
        end: Math.max(...LF.map((FF => {
          var LF;
          return null !== (LF = FF.end) && void 0 !== LF ? LF : FF.pos
        }))),
        create: BU.create,
        above: LF[0].above,
        arrow: LF.some((FF => FF.arrow))
      }
    }));
    class sU {
      constructor(FF, LF, yF, EF, VF) {
        this.view = FF, this.source = LF, this.field = yF, this.setHover = EF, this.hoverTime = VF, this.hoverTimeout = -1, this.restartTimeout = -1, this.pending = null, this.lastMove = {
          x: 0,
          y: 0,
          target: FF.dom,
          time: 0
        }, this.checkHover = this.checkHover.bind(this), FF.dom.addEventListener("mouseleave", this.mouseleave = this.mouseleave.bind(this)), FF.dom.addEventListener("mousemove", this.mousemove = this.mousemove.bind(this))
      }
      update() {
        this.pending && (this.pending = null, clearTimeout(this.restartTimeout), this.restartTimeout = setTimeout((() => this.startHover()), 20))
      }
      get active() {
        return this.view.state.field(this.field)
      }
      checkHover() {
        if (this.hoverTimeout = -1, this.active.length) return;
        let FF = Date.now() - this.lastMove.time;
        FF < this.hoverTime ? this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime - FF) : this.startHover()
      }
      startHover() {
        clearTimeout(this.restartTimeout);
        let {
          view: FF,
          lastMove: LF
        } = this, yF = FF.docView.tile.nearest(LF.target);
        if (!yF) return;
        let EF, VF = 1;
        if (yF.isWidget()) EF = yF.posAtStart;
        else {
          if (EF = FF.posAtCoords(LF), null == EF) return;
          let yF = FF.coordsAtPos(EF);
          if (!yF || LF.y < yF.top || LF.y > yF.bottom || LF.x < yF.left - FF.defaultCharacterWidth || LF.x > yF.right + FF.defaultCharacterWidth) return;
          let UF = FF.bidiSpans(FF.state.doc.lineAt(EF)).find((FF => FF.from <= EF && FF.to >= EF)),
            ZF = UF && UF.dir == HL.RTL ? -1 : 1;
          VF = LF.x < yF.left ? -ZF : ZF
        }
        let UF = this.source(FF, EF, VF);
        if (null === UF || void 0 === UF ? void 0 : UF.then) {
          let LF = this.pending = {
            pos: EF
          };
          UF.then((yF => {
            this.pending == LF && (this.pending = null, !yF || Array.isArray(yF) && !yF.length || FF.dispatch({
              effects: this.setHover.of(Array.isArray(yF) ? yF : [yF])
            }))
          }), (LF => lL(FF.state, LF, "hover tooltip")))
        } else !UF || Array.isArray(UF) && !UF.length || FF.dispatch({
          effects: this.setHover.of(Array.isArray(UF) ? UF : [UF])
        })
      }
      get tooltip() {
        let FF = this.view.plugin(WU),
          LF = FF ? FF.manager.tooltips.findIndex((FF => FF.create == BU.create)) : -1;
        return LF > -1 ? FF.manager.tooltipViews[LF] : null
      }
      mousemove(FF) {
        var LF, yF;
        this.lastMove = {
          x: FF.clientX,
          y: FF.clientY,
          target: FF.target,
          time: Date.now()
        }, this.hoverTimeout < 0 && (this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime));
        let {
          active: EF,
          tooltip: VF
        } = this;
        if (EF.length && VF && ! function(FF, LF) {
            let yF, {
              left: EF,
              right: VF,
              top: UF,
              bottom: ZF
            } = FF.getBoundingClientRect();
            if (yF = FF.querySelector(".cm-tooltip-arrow")) {
              let FF = yF.getBoundingClientRect();
              UF = Math.min(FF.top, UF), ZF = Math.max(FF.bottom, ZF)
            }
            return LF.clientX >= EF - SU && LF.clientX <= VF + SU && LF.clientY >= UF - SU && LF.clientY <= ZF + SU
          }(VF.dom, FF) || this.pending) {
          let {
            pos: VF
          } = EF[0] || this.pending, UF = null !== (yF = null === (LF = EF[0]) || void 0 === LF ? void 0 : LF.end) && void 0 !== yF ? yF : VF;
          (VF == UF ? this.view.posAtCoords(this.lastMove) == VF : function(FF, LF, yF, EF, VF) {
            let UF = FF.scrollDOM.getBoundingClientRect(),
              ZF = FF.documentTop + FF.documentPadding.top + FF.contentHeight;
            if (UF.left > EF || UF.right < EF || UF.top > VF || Math.min(UF.bottom, ZF) < VF) return !1;
            let pF = FF.posAtCoords({
              x: EF,
              y: VF
            }, !1);
            return pF >= LF && pF <= yF
          }(this.view, VF, UF, FF.clientX, FF.clientY)) || (this.view.dispatch({
            effects: this.setHover.of([])
          }), this.pending = null)
        }
      }
      mouseleave(FF) {
        clearTimeout(this.hoverTimeout), this.hoverTimeout = -1;
        let {
          active: LF
        } = this;
        if (LF.length) {
          let {
            tooltip: LF
          } = this;
          LF && LF.dom.contains(FF.relatedTarget) ? this.watchTooltipLeave(LF.dom) : this.view.dispatch({
            effects: this.setHover.of([])
          })
        }
      }
      watchTooltipLeave(FF) {
        let LF = yF => {
          FF.removeEventListener("mouseleave", LF), this.active.length && !this.view.dom.contains(yF.relatedTarget) && this.view.dispatch({
            effects: this.setHover.of([])
          })
        };
        FF.addEventListener("mouseleave", LF)
      }
      destroy() {
        clearTimeout(this.hoverTimeout), clearTimeout(this.restartTimeout), this.view.dom.removeEventListener("mouseleave", this.mouseleave), this.view.dom.removeEventListener("mousemove", this.mousemove)
      }
    }
    const SU = 4;

    function lU(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        yF = EF.A.define(),
        VF = EF.D.define({
          create: () => [],
          update(FF, VF) {
            if (FF.length && (LF.hideOnChange && (VF.docChanged || VF.selection) ? FF = [] : LF.hideOn && (FF = FF.filter((FF => !LF.hideOn(VF, FF)))), VF.docChanged)) {
              let LF = [];
              for (let yF of FF) {
                let FF = VF.changes.mapPos(yF.pos, -1, EF.m.TrackDel);
                if (null != FF) {
                  let EF = Object.assign(Object.create(null), yF);
                  EF.pos = FF, null != EF.end && (EF.end = VF.changes.mapPos(EF.end)), LF.push(EF)
                }
              }
              FF = LF
            }
            for (let LF of VF.effects) LF.is(yF) && (FF = LF.value), LF.is(jU) && (FF = []);
            return FF
          },
          provide: FF => zU.from(FF)
        });
      return {
        active: VF,
        extension: [VF, xL.define((EF => new sU(EF, FF, VF, yF, LF.hoverTime || 300))), oU]
      }
    }

    function OU(FF, LF) {
      let yF = FF.plugin(WU);
      if (!yF) return null;
      let EF = yF.manager.tooltips.indexOf(LF);
      return EF < 0 ? null : yF.manager.tooltipViews[EF]
    }
    const jU = EF.A.define();
    const YU = EF.l.define({
      combine(FF) {
        let LF, yF;
        for (let EF of FF) LF = LF || EF.topContainer, yF = yF || EF.bottomContainer;
        return {
          topContainer: LF,
          bottomContainer: yF
        }
      }
    });

    function xU(FF, LF) {
      let yF = FF.plugin(TU),
        EF = yF ? yF.specs.indexOf(LF) : -1;
      return EF > -1 ? yF.panels[EF] : null
    }
    const TU = xL.fromClass(class {
      constructor(FF) {
        this.input = FF.state.facet(FZ), this.specs = this.input.filter((FF => FF)), this.panels = this.specs.map((LF => LF(FF)));
        let LF = FF.state.facet(YU);
        this.top = new iU(FF, !0, LF.topContainer), this.bottom = new iU(FF, !1, LF.bottomContainer), this.top.sync(this.panels.filter((FF => FF.top))), this.bottom.sync(this.panels.filter((FF => !FF.top)));
        for (let yF of this.panels) yF.dom.classList.add("cm-panel"), yF.mount && yF.mount()
      }
      update(FF) {
        let LF = FF.state.facet(YU);
        this.top.container != LF.topContainer && (this.top.sync([]), this.top = new iU(FF.view, !0, LF.topContainer)), this.bottom.container != LF.bottomContainer && (this.bottom.sync([]), this.bottom = new iU(FF.view, !1, LF.bottomContainer)), this.top.syncClasses(), this.bottom.syncClasses();
        let yF = FF.state.facet(FZ);
        if (yF != this.input) {
          let LF = yF.filter((FF => FF)),
            EF = [],
            VF = [],
            UF = [],
            ZF = [];
          for (let yF of LF) {
            let LF, pF = this.specs.indexOf(yF);
            pF < 0 ? (LF = yF(FF.view), ZF.push(LF)) : (LF = this.panels[pF], LF.update && LF.update(FF)), EF.push(LF), (LF.top ? VF : UF).push(LF)
          }
          this.specs = LF, this.panels = EF, this.top.sync(VF), this.bottom.sync(UF);
          for (let FF of ZF) FF.dom.classList.add("cm-panel"), FF.mount && FF.mount()
        } else
          for (let EF of this.panels) EF.update && EF.update(FF)
      }
      destroy() {
        this.top.sync([]), this.bottom.sync([])
      }
    }, {
      provide: FF => gV.scrollMargins.of((LF => {
        let yF = LF.plugin(FF);
        return yF && {
          top: yF.top.scrollMargin(),
          bottom: yF.bottom.scrollMargin()
        }
      }))
    });
    class iU {
      constructor(FF, LF, yF) {
        this.view = FF, this.top = LF, this.container = yF, this.dom = void 0, this.classes = "", this.panels = [], this.syncClasses()
      }
      sync(FF) {
        for (let LF of this.panels) LF.destroy && FF.indexOf(LF) < 0 && LF.destroy();
        this.panels = FF, this.syncDOM()
      }
      syncDOM() {
        if (0 == this.panels.length) return void(this.dom && (this.dom.remove(), this.dom = void 0));
        if (!this.dom) {
          this.dom = document.createElement("div"), this.dom.className = this.top ? "cm-panels cm-panels-top" : "cm-panels cm-panels-bottom", this.dom.style[this.top ? "top" : "bottom"] = "0";
          let FF = this.container || this.view.dom;
          FF.insertBefore(this.dom, this.top ? FF.firstChild : null)
        }
        let FF = this.dom.firstChild;
        for (let LF of this.panels)
          if (LF.dom.parentNode == this.dom) {
            for (; FF != LF.dom;) FF = dU(FF);
            FF = FF.nextSibling
          } else this.dom.insertBefore(LF.dom, FF);
        for (; FF;) FF = dU(FF)
      }
      scrollMargin() {
        return !this.dom || this.container ? 0 : Math.max(0, this.top ? this.dom.getBoundingClientRect().bottom - Math.max(0, this.view.scrollDOM.getBoundingClientRect().top) : Math.min(innerHeight, this.view.scrollDOM.getBoundingClientRect().bottom) - this.dom.getBoundingClientRect().top)
      }
      syncClasses() {
        if (this.container && this.classes != this.view.themeClasses) {
          for (let FF of this.classes.split(" ")) FF && this.container.classList.remove(FF);
          for (let FF of (this.classes = this.view.themeClasses).split(" ")) FF && this.container.classList.add(FF)
        }
      }
    }

    function dU(FF) {
      let LF = FF.nextSibling;
      return FF.remove(), LF
    }
    const FZ = EF.l.define({
      enables: TU
    });

    function LZ(FF, LF) {
      let yF, VF = new Promise((FF => yF = FF)),
        UF = FF => function(FF, LF, yF) {
          let EF = LF.content ? LF.content(FF, (() => ZF(null))) : null;
          if (!EF) {
            if (EF = (0, rF.b)("form"), LF.input) {
              let FF = (0, rF.b)("input", LF.input);
              /^(text|password|number|email|tel|url)$/.test(FF.type) && FF.classList.add("cm-textfield"), FF.name || (FF.name = "input"), EF.appendChild((0, rF.b)("label", (LF.label || "") + ": ", FF))
            } else EF.appendChild(document.createTextNode(LF.label || ""));
            EF.appendChild(document.createTextNode(" ")), EF.appendChild((0, rF.b)("button", {
              class: "cm-button",
              type: "submit"
            }, LF.submitLabel || "OK"))
          }
          let VF = "FORM" == EF.nodeName ? [EF] : EF.querySelectorAll("form");
          for (let pF = 0; pF < VF.length; pF++) {
            let FF = VF[pF];
            FF.addEventListener("keydown", (LF => {
              27 == LF.keyCode ? (LF.preventDefault(), ZF(null)) : 13 == LF.keyCode && (LF.preventDefault(), ZF(FF))
            })), FF.addEventListener("submit", (LF => {
              LF.preventDefault(), ZF(FF)
            }))
          }
          let UF = (0, rF.b)("div", EF, (0, rF.b)("button", {
            onclick: () => ZF(null),
            "aria-label": FF.state.phrase("close"),
            class: "cm-dialog-close",
            type: "button"
          }, ["\xd7"]));
          LF.class && (UF.className = LF.class);

          function ZF(LF) {
            UF.contains(UF.ownerDocument.activeElement) && FF.focus(), yF(LF)
          }
          return UF.classList.add("cm-dialog"), {
            dom: UF,
            top: LF.top,
            mount: () => {
              if (LF.focus) {
                let FF;
                FF = "string" == typeof LF.focus ? EF.querySelector(LF.focus) : EF.querySelector("input") || EF.querySelector("button"), FF && "select" in FF ? FF.select() : FF && "focus" in FF && FF.focus()
              }
            }
          }
        }(FF, LF, yF);
      FF.state.field(yZ, !1) ? FF.dispatch({
        effects: EZ.of(UF)
      }) : FF.dispatch({
        effects: EF.A.appendConfig.of(yZ.init((() => [UF])))
      });
      let ZF = VZ.of(UF);
      return {
        close: ZF,
        result: VF.then((LF => ((FF.win.queueMicrotask || (LF => FF.win.setTimeout(LF, 10)))((() => {
          FF.state.field(yZ).indexOf(UF) > -1 && FF.dispatch({
            effects: ZF
          })
        })), LF)))
      }
    }
    const yZ = EF.D.define({
        create: () => [],
        update(FF, LF) {
          for (let yF of LF.effects) yF.is(EZ) ? FF = [yF.value].concat(FF) : yF.is(VZ) && (FF = FF.filter((FF => FF != yF.value)));
          return FF
        },
        provide: FF => FZ.computeN([FF], (LF => LF.field(FF)))
      }),
      EZ = EF.A.define(),
      VZ = EF.A.define();
    class UZ extends EF.y {
      compare(FF) {
        return this == FF || this.constructor == FF.constructor && this.eq(FF)
      }
      eq(FF) {
        return !1
      }
      destroy(FF) {}
    }
    UZ.prototype.elementClass = "", UZ.prototype.toDOM = void 0, UZ.prototype.mapMode = EF.m.TrackBefore, UZ.prototype.startSide = UZ.prototype.endSide = -1, UZ.prototype.point = !0;
    const ZZ = EF.l.define(),
      pZ = EF.l.define(),
      uZ = {
        class: "",
        renderEmptyElements: !1,
        elementStyle: "",
        markers: () => EF.u.empty,
        lineMarker: () => null,
        widgetMarker: () => null,
        lineMarkerChange: null,
        initialSpacer: null,
        updateSpacer: null,
        domEventHandlers: {},
        side: "before"
      },
      HZ = EF.l.define();

    function NZ(FF) {
      return [AZ(), HZ.of({
        ...uZ,
        ...FF
      })]
    }
    const rZ = EF.l.define({
      combine: FF => FF.some((FF => FF))
    });

    function AZ(FF) {
      let LF = [CZ];
      return FF && !1 === FF.fixed && LF.push(rZ.of(!0)), LF
    }
    const CZ = xL.fromClass(class {
      constructor(FF) {
        this.view = FF, this.domAfter = null, this.prevViewport = FF.viewport, this.dom = document.createElement("div"), this.dom.className = "cm-gutters cm-gutters-before", this.dom.setAttribute("aria-hidden", "true"), this.dom.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.gutters = FF.state.facet(HZ).map((LF => new bZ(FF, LF))), this.fixed = !FF.state.facet(rZ);
        for (let LF of this.gutters) "after" == LF.config.side ? this.getDOMAfter().appendChild(LF.dom) : this.dom.appendChild(LF.dom);
        this.fixed && (this.dom.style.position = "sticky"), this.syncGutters(!1), FF.scrollDOM.insertBefore(this.dom, FF.contentDOM)
      }
      getDOMAfter() {
        return this.domAfter || (this.domAfter = document.createElement("div"), this.domAfter.className = "cm-gutters cm-gutters-after", this.domAfter.setAttribute("aria-hidden", "true"), this.domAfter.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.domAfter.style.position = this.fixed ? "sticky" : "", this.view.scrollDOM.appendChild(this.domAfter)), this.domAfter
      }
      update(FF) {
        if (this.updateGutters(FF)) {
          let LF = this.prevViewport,
            yF = FF.view.viewport,
            EF = Math.min(LF.to, yF.to) - Math.max(LF.from, yF.from);
          this.syncGutters(EF < .8 * (yF.to - yF.from))
        }
        if (FF.geometryChanged) {
          let FF = this.view.contentHeight / this.view.scaleY + "px";
          this.dom.style.minHeight = FF, this.domAfter && (this.domAfter.style.minHeight = FF)
        }
        this.view.state.facet(rZ) != !this.fixed && (this.fixed = !this.fixed, this.dom.style.position = this.fixed ? "sticky" : "", this.domAfter && (this.domAfter.style.position = this.fixed ? "sticky" : "")), this.prevViewport = FF.view.viewport
      }
      syncGutters(FF) {
        let LF = this.dom.nextSibling;
        FF && (this.dom.remove(), this.domAfter && this.domAfter.remove());
        let yF = EF.u.iter(this.view.state.facet(ZZ), this.view.viewport.from),
          VF = [],
          UF = this.gutters.map((FF => new eZ(FF, this.view.viewport, -this.view.documentPadding.top)));
        for (let EF of this.view.viewportLineBlocks)
          if (VF.length && (VF = []), Array.isArray(EF.type)) {
            let FF = !0;
            for (let LF of EF.type)
              if (LF.type == PF.Text && FF) {
                GZ(yF, VF, LF.from);
                for (let FF of UF) FF.line(this.view, LF, VF);
                FF = !1
              } else if (LF.widget)
              for (let FF of UF) FF.widget(this.view, LF)
          } else if (EF.type == PF.Text) {
          GZ(yF, VF, EF.from);
          for (let FF of UF) FF.line(this.view, EF, VF)
        } else if (EF.widget)
          for (let FF of UF) FF.widget(this.view, EF);
        for (let EF of UF) EF.finish();
        FF && (this.view.scrollDOM.insertBefore(this.dom, LF), this.domAfter && this.view.scrollDOM.appendChild(this.domAfter))
      }
      updateGutters(FF) {
        let LF = FF.startState.facet(HZ),
          yF = FF.state.facet(HZ),
          VF = FF.docChanged || FF.heightChanged || FF.viewportChanged || !EF.u.eq(FF.startState.facet(ZZ), FF.state.facet(ZZ), FF.view.viewport.from, FF.view.viewport.to);
        if (LF == yF)
          for (let EF of this.gutters) EF.update(FF) && (VF = !0);
        else {
          VF = !0;
          let EF = [];
          for (let VF of yF) {
            let yF = LF.indexOf(VF);
            yF < 0 ? EF.push(new bZ(this.view, VF)) : (this.gutters[yF].update(FF), EF.push(this.gutters[yF]))
          }
          for (let FF of this.gutters) FF.dom.remove(), EF.indexOf(FF) < 0 && FF.destroy();
          for (let FF of EF) "after" == FF.config.side ? this.getDOMAfter().appendChild(FF.dom) : this.dom.appendChild(FF.dom);
          this.gutters = EF
        }
        return VF
      }
      destroy() {
        for (let FF of this.gutters) FF.destroy();
        this.dom.remove(), this.domAfter && this.domAfter.remove()
      }
    }, {
      provide: FF => gV.scrollMargins.of((LF => {
        let yF = LF.plugin(FF);
        if (!yF || 0 == yF.gutters.length || !yF.fixed) return null;
        let EF = yF.dom.offsetWidth * LF.scaleX,
          VF = yF.domAfter ? yF.domAfter.offsetWidth * LF.scaleX : 0;
        return LF.textDirection == HL.LTR ? {
          left: EF,
          right: VF
        } : {
          right: EF,
          left: VF
        }
      }))
    });

    function JZ(FF) {
      return Array.isArray(FF) ? FF : [FF]
    }

    function GZ(FF, LF, yF) {
      for (; FF.value && FF.from <= yF;) FF.from == yF && LF.push(FF.value), FF.next()
    }
    class eZ {
      constructor(FF, LF, yF) {
        this.gutter = FF, this.height = yF, this.i = 0, this.cursor = EF.u.iter(FF.markers, LF.from)
      }
      addElement(FF, LF, yF) {
        let {
          gutter: EF
        } = this, VF = (LF.top - this.height) / FF.scaleY, UF = LF.height / FF.scaleY;
        if (this.i == EF.elements.length) {
          let LF = new vZ(FF, UF, VF, yF);
          EF.elements.push(LF), EF.dom.appendChild(LF.dom)
        } else EF.elements[this.i].update(FF, UF, VF, yF);
        this.height = LF.bottom, this.i++
      }
      line(FF, LF, yF) {
        let EF = [];
        GZ(this.cursor, EF, LF.from), yF.length && (EF = EF.concat(yF));
        let VF = this.gutter.config.lineMarker(FF, LF, EF);
        VF && EF.unshift(VF);
        let UF = this.gutter;
        (0 != EF.length || UF.config.renderEmptyElements) && this.addElement(FF, LF, EF)
      }
      widget(FF, LF) {
        let yF = this.gutter.config.widgetMarker(FF, LF.widget, LF),
          EF = yF ? [yF] : null;
        for (let VF of FF.state.facet(pZ)) {
          let yF = VF(FF, LF.widget, LF);
          yF && (EF || (EF = [])).push(yF)
        }
        EF && this.addElement(FF, LF, EF)
      }
      finish() {
        let FF = this.gutter;
        for (; FF.elements.length > this.i;) {
          let LF = FF.elements.pop();
          FF.dom.removeChild(LF.dom), LF.destroy()
        }
      }
    }
    class bZ {
      constructor(FF, LF) {
        this.view = FF, this.config = LF, this.elements = [], this.spacer = null, this.dom = document.createElement("div"), this.dom.className = "cm-gutter" + (this.config.class ? " " + this.config.class : "");
        for (let yF in LF.domEventHandlers) this.dom.addEventListener(yF, (EF => {
          let VF, UF = EF.target;
          if (UF != this.dom && this.dom.contains(UF)) {
            for (; UF.parentNode != this.dom;) UF = UF.parentNode;
            let FF = UF.getBoundingClientRect();
            VF = (FF.top + FF.bottom) / 2
          } else VF = EF.clientY;
          let ZF = FF.lineBlockAtHeight(VF - FF.documentTop);
          LF.domEventHandlers[yF](FF, ZF, EF) && EF.preventDefault()
        }));
        this.markers = JZ(LF.markers(FF)), LF.initialSpacer && (this.spacer = new vZ(FF, 0, 0, [LF.initialSpacer(FF)]), this.dom.appendChild(this.spacer.dom), this.spacer.dom.style.cssText += "visibility: hidden; pointer-events: none")
      }
      update(FF) {
        let LF = this.markers;
        if (this.markers = JZ(this.config.markers(FF.view)), this.spacer && this.config.updateSpacer) {
          let LF = this.config.updateSpacer(this.spacer.markers[0], FF);
          LF != this.spacer.markers[0] && this.spacer.update(FF.view, 0, 0, [LF])
        }
        let yF = FF.view.viewport;
        return !EF.u.eq(this.markers, LF, yF.from, yF.to) || !!this.config.lineMarkerChange && this.config.lineMarkerChange(FF)
      }
      destroy() {
        for (let FF of this.elements) FF.destroy()
      }
    }
    class vZ {
      constructor(FF, LF, yF, EF) {
        this.height = -1, this.above = 0, this.markers = [], this.dom = document.createElement("div"), this.dom.className = "cm-gutterElement", this.update(FF, LF, yF, EF)
      }
      update(FF, LF, yF, EF) {
        this.height != LF && (this.height = LF, this.dom.style.height = LF + "px"), this.above != yF && (this.dom.style.marginTop = (this.above = yF) ? yF + "px" : ""),
          function(FF, LF) {
            if (FF.length != LF.length) return !1;
            for (let yF = 0; yF < FF.length; yF++)
              if (!FF[yF].compare(LF[yF])) return !1;
            return !0
          }(this.markers, EF) || this.setMarkers(FF, EF)
      }
      setMarkers(FF, LF) {
        let yF = "cm-gutterElement",
          EF = this.dom.firstChild;
        for (let VF = 0, UF = 0;;) {
          let ZF = UF,
            pF = VF < LF.length ? LF[VF++] : null,
            uF = !1;
          if (pF) {
            let FF = pF.elementClass;
            FF && (yF += " " + FF);
            for (let LF = UF; LF < this.markers.length; LF++)
              if (this.markers[LF].compare(pF)) {
                ZF = LF, uF = !0;
                break
              }
          } else ZF = this.markers.length;
          for (; UF < ZF;) {
            let FF = this.markers[UF++];
            if (FF.toDOM) {
              FF.destroy(EF);
              let LF = EF.nextSibling;
              EF.remove(), EF = LF
            }
          }
          if (!pF) break;
          pF.toDOM && (uF ? EF = EF.nextSibling : this.dom.insertBefore(pF.toDOM(FF), EF)), uF && UF++
        }
        this.dom.className = yF, this.markers = LF
      }
      destroy() {
        this.setMarkers(null, [])
      }
    }
    const QZ = EF.l.define(),
      MZ = EF.l.define(),
      wZ = EF.l.define({
        combine: FF => (0, EF.R)(FF, {
          formatNumber: String,
          domEventHandlers: {}
        }, {
          domEventHandlers(FF, LF) {
            let yF = Object.assign({}, FF);
            for (let EF in LF) {
              let FF = yF[EF],
                VF = LF[EF];
              yF[EF] = FF ? (LF, yF, EF) => FF(LF, yF, EF) || VF(LF, yF, EF) : VF
            }
            return yF
          }
        })
      });
    class aZ extends UZ {
      constructor(FF) {
        super(), this.number = FF
      }
      eq(FF) {
        return this.number == FF.number
      }
      toDOM() {
        return document.createTextNode(this.number)
      }
    }

    function RZ(FF, LF) {
      return FF.state.facet(wZ).formatNumber(LF, FF.state)
    }
    const qZ = HZ.compute([wZ], (FF => ({
      class: "cm-lineNumbers",
      renderEmptyElements: !1,
      markers: FF => FF.state.facet(QZ),
      lineMarker: (FF, LF, yF) => yF.some((FF => FF.toDOM)) ? null : new aZ(RZ(FF, FF.state.doc.lineAt(LF.from).number)),
      widgetMarker: (FF, LF, yF) => {
        for (let EF of FF.state.facet(MZ)) {
          let VF = EF(FF, LF, yF);
          if (VF) return VF
        }
        return null
      },
      lineMarkerChange: FF => FF.startState.facet(wZ) != FF.state.facet(wZ),
      initialSpacer: FF => new aZ(RZ(FF, fZ(FF.state.doc.lines))),
      updateSpacer(FF, LF) {
        let yF = RZ(LF.view, fZ(LF.view.state.doc.lines));
        return yF == FF.number ? FF : new aZ(yF)
      },
      domEventHandlers: FF.facet(wZ).domEventHandlers,
      side: "before"
    })));

    function gZ() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [wZ.of(FF), AZ(), qZ]
    }

    function fZ(FF) {
      let LF = 9;
      for (; LF < FF;) LF = 10 * LF + 9;
      return LF
    }
    const tZ = new class extends UZ {
        constructor() {
          super(...arguments), this.elementClass = "cm-activeLineGutter"
        }
      },
      XZ = ZZ.compute(["selection"], (FF => {
        let LF = [],
          yF = -1;
        for (let EF of FF.selection.AA) {
          let VF = FF.doc.lineAt(EF.head).from;
          VF > yF && (yF = VF, LF.push(tZ.range(VF)))
        }
        return EF.u.of(LF)
      }));

    function kZ() {
      return XZ
    }
  },
  54627: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => EF,
      f: () => CF,
      j: () => ZF,
      m: () => NF,
      o: () => HF,
      p: () => IF,
      t: () => WF,
      x: () => DF,
      y: () => JF
    });
    const EF = 1024;
    let VF = 0;
    class UF {
      constructor(FF, LF) {
        this.from = FF, this.to = LF
      }
    }
    class ZF {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.id = VF++, this.perNode = !!FF.perNode, this.deserialize = FF.deserialize || (() => {
          throw new Error("This node type doesn't define a deserialize function")
        }), this.combine = FF.combine || null
      }
      add(FF) {
        if (this.perNode) throw new RangeError("Can't add per-node props to node types");
        return "function" != typeof FF && (FF = HF.match(FF)), LF => {
          let yF = FF(LF);
          return void 0 === yF ? null : [this, yF]
        }
      }
    }
    ZF.closedBy = new ZF({
      deserialize: FF => FF.split(" ")
    }), ZF.openedBy = new ZF({
      deserialize: FF => FF.split(" ")
    }), ZF.group = new ZF({
      deserialize: FF => FF.split(" ")
    }), ZF.isolate = new ZF({
      deserialize: FF => {
        if (FF && "rtl" != FF && "ltr" != FF && "auto" != FF) throw new RangeError("Invalid value for isolate: " + FF);
        return FF || "auto"
      }
    }), ZF.contextHash = new ZF({
      perNode: !0
    }), ZF.lookAhead = new ZF({
      perNode: !0
    }), ZF.mounted = new ZF({
      perNode: !0
    });
    class pF {
      constructor(FF, LF, yF) {
        let EF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.tree = FF, this.overlay = LF, this.parser = yF, this.bracketed = EF
      }
      static get(FF) {
        return FF && FF.props && FF.props[ZF.mounted.id]
      }
    }
    const uF = Object.create(null);
    class HF {
      constructor(FF, LF, yF) {
        let EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.name = FF, this.props = LF, this.id = yF, this.flags = EF
      }
      static define(FF) {
        let LF = FF.props && FF.props.length ? Object.create(null) : uF,
          yF = (FF.top ? 1 : 0) | (FF.skipped ? 2 : 0) | (FF.error ? 4 : 0) | (null == FF.name ? 8 : 0),
          EF = new HF(FF.name || "", LF, FF.id, yF);
        if (FF.props)
          for (let VF of FF.props)
            if (Array.isArray(VF) || (VF = VF(EF)), VF) {
              if (VF[0].perNode) throw new RangeError("Can't store a per-node prop on a node type");
              LF[VF[0].id] = VF[1]
            } return EF
      }
      prop(FF) {
        return this.props[FF.id]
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
      is(FF) {
        if ("string" == typeof FF) {
          if (this.name == FF) return !0;
          let LF = this.prop(ZF.group);
          return !!LF && LF.indexOf(FF) > -1
        }
        return this.id == FF
      }
      static match(FF) {
        let LF = Object.create(null);
        for (let yF in FF)
          for (let EF of yF.split(" ")) LF[EF] = FF[yF];
        return FF => {
          for (let yF = FF.prop(ZF.group), EF = -1; EF < (yF ? yF.length : 0); EF++) {
            let VF = LF[EF < 0 ? FF.name : yF[EF]];
            if (VF) return VF
          }
        }
      }
    }
    HF.none = new HF("", Object.create(null), 0, 8);
    class NF {
      constructor(FF) {
        this.types = FF;
        for (let LF = 0; LF < FF.length; LF++)
          if (FF[LF].id != LF) throw new RangeError("Node type ids should correspond to array positions when creating a node set")
      }
      extend() {
        let FF = [];
        for (var LF = arguments.length, yF = new Array(LF), EF = 0; EF < LF; EF++) yF[EF] = arguments[EF];
        for (let VF of this.types) {
          let LF = null;
          for (let FF of yF) {
            let yF = FF(VF);
            if (yF) {
              LF || (LF = Object.assign({}, VF.props));
              let FF = yF[1],
                EF = yF[0];
              EF.combine && EF.id in LF && (FF = EF.combine(LF[EF.id], FF)), LF[EF.id] = FF
            }
          }
          FF.push(LF ? new HF(VF.name, LF, VF.id, VF.flags) : VF)
        }
        return new NF(FF)
      }
    }
    const rF = new WeakMap,
      AF = new WeakMap;
    var CF;
    ! function(FF) {
      FF[FF.ExcludeBuffers = 1] = "ExcludeBuffers", FF[FF.IncludeAnonymous = 2] = "IncludeAnonymous", FF[FF.IgnoreMounts = 4] = "IgnoreMounts", FF[FF.IgnoreOverlays = 8] = "IgnoreOverlays", FF[FF.EnterBracketed = 16] = "EnterBracketed"
    }(CF || (CF = {}));
    class JF {
      constructor(FF, LF, yF, EF, VF) {
        if (this.type = FF, this.children = LF, this.positions = yF, this.length = EF, this.props = null, VF && VF.length) {
          this.props = Object.create(null);
          for (let [FF, LF] of VF) this.props["number" == typeof FF ? FF : FF.id] = LF
        }
      }
      toString() {
        let FF = pF.get(this);
        if (FF && !FF.overlay) return FF.tree.toString();
        let LF = "";
        for (let yF of this.children) {
          let FF = yF.toString();
          FF && (LF && (LF += ","), LF += FF)
        }
        return this.type.name ? (/\W/.test(this.type.name) && !this.type.isError ? JSON.stringify(this.type.name) : this.type.name) + (LF.length ? "(" + LF + ")" : "") : LF
      }
      cursor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return new tF(this.topNode, FF)
      }
      cursorAt(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          yF = rF.get(this) || this.topNode,
          EF = new tF(yF);
        return EF.moveTo(FF, LF), rF.set(this, EF._tree), EF
      }
      get topNode() {
        return new MF(this, 0, 0, null)
      }
      resolve(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          yF = vF(rF.get(this) || this.topNode, FF, LF, !1);
        return rF.set(this, yF), yF
      }
      resolveInner(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          yF = vF(AF.get(this) || this.topNode, FF, LF, !0);
        return AF.set(this, yF), yF
      }
      resolveStack(FF) {
        return function(FF, LF, yF) {
          let EF = FF.resolveInner(LF, yF),
            VF = null;
          for (let UF = EF instanceof MF ? EF : EF.context.parent; UF; UF = UF.parent)
            if (UF.index < 0) {
              let FF = UF.parent;
              (VF || (VF = [EF])).push(FF.resolve(LF, yF)), UF = FF
            } else {
              let FF = pF.get(UF.tree);
              if (FF && FF.overlay && FF.overlay[0].from <= LF && FF.overlay[FF.overlay.length - 1].to >= LF) {
                let ZF = new MF(FF.tree, FF.overlay[0].from + UF.from, -1, UF);
                (VF || (VF = [EF])).push(vF(ZF, LF, yF, !1))
              }
            } return VF ? gF(VF) : EF
        }(this, FF, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0)
      }
      iterate(FF) {
        let {
          enter: LF,
          leave: yF,
          from: EF = 0,
          to: VF = this.length
        } = FF, UF = FF.mode || 0, ZF = (UF & CF.IncludeAnonymous) > 0;
        for (let pF = this.cursor(UF | CF.IncludeAnonymous);;) {
          let FF = !1;
          if (pF.from <= VF && pF.to >= EF && (!ZF && pF.type.isAnonymous || !1 !== LF(pF))) {
            if (pF.firstChild()) continue;
            FF = !0
          }
          for (; FF && yF && (ZF || !pF.type.isAnonymous) && yF(pF), !pF.nextSibling();) {
            if (!pF.parent()) return;
            FF = !0
          }
        }
      }
      prop(FF) {
        return FF.perNode ? this.props ? this.props[FF.id] : void 0 : this.type.prop(FF)
      }
      get propValues() {
        let FF = [];
        if (this.props)
          for (let LF in this.props) FF.push([+LF, this.props[LF]]);
        return FF
      }
      balance() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return this.children.length <= 8 ? this : nF(HF.none, this.children, this.positions, 0, this.children.length, 0, this.length, ((FF, LF, yF) => new JF(this.type, FF, LF, yF, this.propValues)), FF.makeTree || ((FF, LF, yF) => new JF(HF.none, FF, LF, yF)))
      }
      static build(FF) {
        return function(FF) {
          var LF;
          let {
            buffer: yF,
            nodeSet: VF,
            maxBufferLength: UF = EF,
            reused: pF = [],
            minRepeatType: uF = VF.types.length
          } = FF, HF = Array.isArray(yF) ? new GF(yF, yF.length) : yF, NF = VF.types, rF = 0, AF = 0;

          function CF(FF, LF, yF, EF, ZF, JF) {
            let {
              id: GF,
              start: RF,
              end: qF,
              size: gF
            } = HF, fF = AF, tF = rF;
            if (gF < 0) {
              if (HF.next(), -1 == gF) {
                let LF = pF[GF];
                return yF.push(LF), void EF.push(RF - FF)
              }
              if (-3 == gF) return void(rF = GF);
              if (-4 == gF) return void(AF = GF);
              throw new RangeError(`Unrecognized record size: ${gF}`)
            }
            let XF, kF, PF = NF[GF],
              IF = RF - FF;
            if (qF - RF <= UF && (kF = wF(HF.pos - LF, ZF))) {
              let LF = new Uint16Array(kF.size - kF.skip),
                yF = HF.pos - kF.size,
                EF = LF.length;
              for (; HF.pos > yF;) EF = aF(kF.start, LF, EF);
              XF = new eF(LF, qF - kF.start, VF), IF = kF.start - FF
            } else {
              let FF = HF.pos - gF;
              HF.next();
              let LF = [],
                yF = [],
                EF = GF >= uF ? GF : -1,
                VF = 0,
                ZF = qF;
              for (; HF.pos > FF;) EF >= 0 && HF.id == EF && HF.size >= 0 ? (HF.end <= ZF - UF && (QF(LF, yF, RF, VF, HF.end, ZF, EF, fF, tF), VF = LF.length, ZF = HF.end), HF.next()) : JF > 2500 ? bF(RF, FF, LF, yF) : CF(RF, FF, LF, yF, EF, JF + 1);
              if (EF >= 0 && VF > 0 && VF < LF.length && QF(LF, yF, RF, VF, RF, ZF, EF, fF, tF), LF.reverse(), yF.reverse(), EF > -1 && VF > 0) {
                let FF = vF(PF, tF);
                XF = nF(PF, LF, yF, 0, LF.length, 0, qF - RF, FF, FF)
              } else XF = MF(PF, LF, yF, qF - RF, fF - qF, tF)
            }
            yF.push(XF), EF.push(IF)
          }

          function bF(FF, LF, yF, EF) {
            let ZF = [],
              pF = 0,
              uF = -1;
            for (; HF.pos > LF;) {
              let {
                id: FF,
                start: LF,
                end: yF,
                size: EF
              } = HF;
              if (EF > 4) HF.next();
              else {
                if (uF > -1 && LF < uF) break;
                uF < 0 && (uF = yF - UF), ZF.push(FF, LF, yF), pF++, HF.next()
              }
            }
            if (pF) {
              let LF = new Uint16Array(4 * pF),
                UF = ZF[ZF.length - 2];
              for (let FF = ZF.length - 3, yF = 0; FF >= 0; FF -= 3) LF[yF++] = ZF[FF], LF[yF++] = ZF[FF + 1] - UF, LF[yF++] = ZF[FF + 2] - UF, LF[yF++] = yF;
              yF.push(new eF(LF, ZF[2] - UF, VF)), EF.push(UF - FF)
            }
          }

          function vF(FF, LF) {
            return (yF, EF, VF) => {
              let UF, pF, uF = 0,
                HF = yF.length - 1;
              if (HF >= 0 && (UF = yF[HF]) instanceof JF) {
                if (!HF && UF.type == FF && UF.length == VF) return UF;
                (pF = UF.prop(ZF.lookAhead)) && (uF = EF[HF] + UF.length + pF)
              }
              return MF(FF, yF, EF, VF, uF, LF)
            }
          }

          function QF(FF, LF, yF, EF, UF, ZF, pF, uF, HF) {
            let NF = [],
              rF = [];
            for (; FF.length > EF;) NF.push(FF.pop()), rF.push(LF.pop() + yF - UF);
            FF.push(MF(VF.types[pF], NF, rF, ZF - UF, uF - ZF, HF)), LF.push(UF - yF)
          }

          function MF(FF, LF, yF, EF, VF, UF, pF) {
            if (UF) {
              let FF = [ZF.contextHash, UF];
              pF = pF ? [FF].concat(pF) : [FF]
            }
            if (VF > 25) {
              let FF = [ZF.lookAhead, VF];
              pF = pF ? [FF].concat(pF) : [FF]
            }
            return new JF(FF, LF, yF, EF, pF)
          }

          function wF(FF, LF) {
            let yF = HF.fork(),
              EF = 0,
              VF = 0,
              ZF = 0,
              pF = yF.end - UF,
              NF = {
                size: 0,
                start: 0,
                skip: 0
              };
            FF: for (let UF = yF.pos - FF; yF.pos > UF;) {
              let FF = yF.size;
              if (yF.id == LF && FF >= 0) {
                NF.size = EF, NF.start = VF, NF.skip = ZF, ZF += 4, EF += 4, yF.next();
                continue
              }
              let HF = yF.pos - FF;
              if (FF < 0 || HF < UF || yF.start < pF) break;
              let rF = yF.id >= uF ? 4 : 0,
                AF = yF.start;
              for (yF.next(); yF.pos > HF;) {
                if (yF.size < 0) {
                  if (-3 != yF.size && -4 != yF.size) break FF;
                  rF += 4
                } else yF.id >= uF && (rF += 4);
                yF.next()
              }
              VF = AF, EF += FF, ZF += rF
            }
            return (LF < 0 || EF == FF) && (NF.size = EF, NF.start = VF, NF.skip = ZF), NF.size > 4 ? NF : void 0
          }

          function aF(FF, LF, yF) {
            let {
              id: EF,
              start: VF,
              end: UF,
              size: ZF
            } = HF;
            if (HF.next(), ZF >= 0 && EF < uF) {
              let pF = yF;
              if (ZF > 4) {
                let EF = HF.pos - (ZF - 4);
                for (; HF.pos > EF;) yF = aF(FF, LF, yF)
              }
              LF[--yF] = pF, LF[--yF] = UF - FF, LF[--yF] = VF - FF, LF[--yF] = EF
            } else - 3 == ZF ? rF = EF : -4 == ZF && (AF = EF);
            return yF
          }
          let RF = [],
            qF = [];
          for (; HF.pos > 0;) CF(FF.start || 0, FF.bufferStart || 0, RF, qF, -1, 0);
          let gF = null !== (LF = FF.length) && void 0 !== LF ? LF : RF.length ? qF[0] + RF[0].length : 0;
          return new JF(NF[FF.topID], RF.reverse(), qF.reverse(), gF)
        }(FF)
      }
    }
    JF.empty = new JF(HF.none, [], [], 0);
    class GF {
      constructor(FF, LF) {
        this.buffer = FF, this.index = LF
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
        return new GF(this.buffer, this.index)
      }
    }
    class eF {
      constructor(FF, LF, yF) {
        this.buffer = FF, this.length = LF, this.set = yF
      }
      get type() {
        return HF.none
      }
      toString() {
        let FF = [];
        for (let LF = 0; LF < this.buffer.length;) FF.push(this.childString(LF)), LF = this.buffer[LF + 3];
        return FF.join(",")
      }
      childString(FF) {
        let LF = this.buffer[FF],
          yF = this.buffer[FF + 3],
          EF = this.set.types[LF],
          VF = EF.name;
        if (/\W/.test(VF) && !EF.isError && (VF = JSON.stringify(VF)), yF == (FF += 4)) return VF;
        let UF = [];
        for (; FF < yF;) UF.push(this.childString(FF)), FF = this.buffer[FF + 3];
        return VF + "(" + UF.join(",") + ")"
      }
      findChild(FF, LF, yF, EF, VF) {
        let {
          buffer: UF
        } = this, ZF = -1;
        for (let pF = FF; pF != LF && !(bF(VF, EF, UF[pF + 1], UF[pF + 2]) && (ZF = pF, yF > 0)); pF = UF[pF + 3]);
        return ZF
      }
      slice(FF, LF, yF) {
        let EF = this.buffer,
          VF = new Uint16Array(LF - FF),
          UF = 0;
        for (let ZF = FF, pF = 0; ZF < LF;) {
          VF[pF++] = EF[ZF++], VF[pF++] = EF[ZF++] - yF;
          let LF = VF[pF++] = EF[ZF++] - yF;
          VF[pF++] = EF[ZF++] - FF, UF = Math.max(UF, LF)
        }
        return new eF(VF, UF, this.set)
      }
    }

    function bF(FF, LF, yF, EF) {
      switch (FF) {
        case -2:
          return yF < LF;
        case -1:
          return EF >= LF && yF < LF;
        case 0:
          return yF < LF && EF > LF;
        case 1:
          return yF <= LF && EF > LF;
        case 2:
          return EF > LF;
        case 4:
          return !0
      }
    }

    function vF(FF, LF, yF, EF) {
      for (var VF; FF.from == FF.to || (yF < 1 ? FF.from >= LF : FF.from > LF) || (yF > -1 ? FF.to <= LF : FF.to < LF);) {
        let LF = !EF && FF instanceof MF && FF.index < 0 ? null : FF.parent;
        if (!LF) return FF;
        FF = LF
      }
      let UF = EF ? 0 : CF.IgnoreOverlays;
      if (EF)
        for (let ZF = FF, pF = ZF.parent; pF; ZF = pF, pF = ZF.parent) ZF instanceof MF && ZF.index < 0 && (null === (VF = pF.enter(LF, yF, UF)) || void 0 === VF ? void 0 : VF.from) != ZF.from && (FF = pF);
      for (;;) {
        let EF = FF.enter(LF, yF, UF);
        if (!EF) return FF;
        FF = EF
      }
    }
    class QF {
      cursor() {
        return new tF(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)
      }
      getChild(FF) {
        let LF = wF(this, FF, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null);
        return LF.length ? LF[0] : null
      }
      getChildren(FF) {
        return wF(this, FF, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
      }
      resolve(FF) {
        return vF(this, FF, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !1)
      }
      resolveInner(FF) {
        return vF(this, FF, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !0)
      }
      matchContext(FF) {
        return aF(this.parent, FF)
      }
      enterUnfinishedNodesBefore(FF) {
        let LF = this.childBefore(FF),
          yF = this;
        for (; LF;) {
          let FF = LF.lastChild;
          if (!FF || FF.to != LF.to) break;
          FF.type.isError && FF.from == FF.to ? (yF = LF, LF = FF.prevSibling) : LF = FF
        }
        return yF
      }
      get node() {
        return this
      }
      get next() {
        return this.parent
      }
    }
    class MF extends QF {
      constructor(FF, LF, yF, EF) {
        super(), this._tree = FF, this.from = LF, this.index = yF, this._parent = EF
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
      nextChild(FF, LF, yF, EF) {
        let VF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        for (let UF = this;;) {
          for (let {
              children: ZF,
              positions: uF
            } = UF._tree, HF = LF > 0 ? ZF.length : -1; FF != HF; FF += LF) {
            let HF, NF = ZF[FF],
              rF = uF[FF] + UF.from;
            if (VF & CF.EnterBracketed && NF instanceof JF && (HF = pF.get(NF)) && !HF.overlay && HF.bracketed && yF >= rF && yF <= rF + NF.length || bF(EF, yF, rF, rF + NF.length))
              if (NF instanceof eF) {
                if (VF & CF.ExcludeBuffers) continue;
                let ZF = NF.findChild(0, NF.buffer.length, LF, yF - rF, EF);
                if (ZF > -1) return new qF(new RF(UF, NF, FF, rF), null, ZF)
              } else if (VF & CF.IncludeAnonymous || !NF.type.isAnonymous || XF(NF)) {
              let ZF;
              if (!(VF & CF.IgnoreMounts) && (ZF = pF.get(NF)) && !ZF.overlay) return new MF(ZF.tree, rF, FF, UF);
              let uF = new MF(NF, rF, FF, UF);
              return VF & CF.IncludeAnonymous || !uF.type.isAnonymous ? uF : uF.nextChild(LF < 0 ? NF.children.length - 1 : 0, LF, yF, EF, VF)
            }
          }
          if (VF & CF.IncludeAnonymous || !UF.type.isAnonymous) return null;
          if (FF = UF.index >= 0 ? UF.index + LF : LF < 0 ? -1 : UF._parent._tree.children.length, UF = UF._parent, !UF) return null
        }
      }
      get firstChild() {
        return this.nextChild(0, 1, 0, 4)
      }
      get lastChild() {
        return this.nextChild(this._tree.children.length - 1, -1, 0, 4)
      }
      childAfter(FF) {
        return this.nextChild(0, 1, FF, 2)
      }
      childBefore(FF) {
        return this.nextChild(this._tree.children.length - 1, -1, FF, -2)
      }
      prop(FF) {
        return this._tree.prop(FF)
      }
      enter(FF, LF) {
        let yF, EF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (!(EF & CF.IgnoreOverlays) && (yF = pF.get(this._tree)) && yF.overlay) {
          let VF = FF - this.from,
            UF = EF & CF.EnterBracketed && yF.bracketed;
          for (let {
              from: FF,
              to: EF
            }
            of yF.overlay)
            if ((LF > 0 || UF ? FF <= VF : FF < VF) && (LF < 0 || UF ? EF >= VF : EF > VF)) return new MF(yF.tree, yF.overlay[0].from + this.from, -1, this)
        }
        return this.nextChild(0, 1, FF, LF, EF)
      }
      nextSignificantParent() {
        let FF = this;
        for (; FF.type.isAnonymous && FF._parent;) FF = FF._parent;
        return FF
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

    function wF(FF, LF, yF, EF) {
      let VF = FF.cursor(),
        UF = [];
      if (!VF.firstChild()) return UF;
      if (null != yF)
        for (let ZF = !1; !ZF;)
          if (ZF = VF.type.is(yF), !VF.nextSibling()) return UF;
      for (;;) {
        if (null != EF && VF.type.is(EF)) return UF;
        if (VF.type.is(LF) && UF.push(VF.node), !VF.nextSibling()) return null == EF ? UF : []
      }
    }

    function aF(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : LF.length - 1;
      for (let EF = FF; yF >= 0; EF = EF.parent) {
        if (!EF) return !1;
        if (!EF.type.isAnonymous) {
          if (LF[yF] && LF[yF] != EF.name) return !1;
          yF--
        }
      }
      return !0
    }
    class RF {
      constructor(FF, LF, yF, EF) {
        this.parent = FF, this.buffer = LF, this.index = yF, this.start = EF
      }
    }
    class qF extends QF {
      get name() {
        return this.type.name
      }
      get from() {
        return this.context.start + this.context.buffer.buffer[this.index + 1]
      }
      get to() {
        return this.context.start + this.context.buffer.buffer[this.index + 2]
      }
      constructor(FF, LF, yF) {
        super(), this.context = FF, this._parent = LF, this.index = yF, this.type = FF.buffer.set.types[FF.buffer.buffer[yF]]
      }
      child(FF, LF, yF) {
        let {
          buffer: EF
        } = this.context, VF = EF.findChild(this.index + 4, EF.buffer[this.index + 3], FF, LF - this.context.start, yF);
        return VF < 0 ? null : new qF(this.context, this, VF)
      }
      get firstChild() {
        return this.child(1, 0, 4)
      }
      get lastChild() {
        return this.child(-1, 0, 4)
      }
      childAfter(FF) {
        return this.child(1, FF, 2)
      }
      childBefore(FF) {
        return this.child(-1, FF, -2)
      }
      prop(FF) {
        return this.type.prop(FF)
      }
      enter(FF, LF) {
        if ((arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0) & CF.ExcludeBuffers) return null;
        let {
          buffer: yF
        } = this.context, EF = yF.findChild(this.index + 4, yF.buffer[this.index + 3], LF > 0 ? 1 : -1, FF - this.context.start, LF);
        return EF < 0 ? null : new qF(this.context, this, EF)
      }
      get parent() {
        return this._parent || this.context.parent.nextSignificantParent()
      }
      externalSibling(FF) {
        return this._parent ? null : this.context.parent.nextChild(this.context.index + FF, FF, 0, 4)
      }
      get nextSibling() {
        let {
          buffer: FF
        } = this.context, LF = FF.buffer[this.index + 3];
        return LF < (this._parent ? FF.buffer[this._parent.index + 3] : FF.buffer.length) ? new qF(this.context, this._parent, LF) : this.externalSibling(1)
      }
      get prevSibling() {
        let {
          buffer: FF
        } = this.context, LF = this._parent ? this._parent.index + 4 : 0;
        return this.index == LF ? this.externalSibling(-1) : new qF(this.context, this._parent, FF.findChild(LF, this.index, -1, 0, 4))
      }
      get tree() {
        return null
      }
      toTree() {
        let FF = [],
          LF = [],
          {
            buffer: yF
          } = this.context,
          EF = this.index + 4,
          VF = yF.buffer[this.index + 3];
        if (VF > EF) {
          let UF = yF.buffer[this.index + 1];
          FF.push(yF.slice(EF, VF, UF)), LF.push(0)
        }
        return new JF(this.type, FF, LF, this.to - this.from)
      }
      toString() {
        return this.context.buffer.childString(this.index)
      }
    }

    function gF(FF) {
      if (!FF.length) return null;
      let LF = 0,
        yF = FF[0];
      for (let UF = 1; UF < FF.length; UF++) {
        let EF = FF[UF];
        (EF.from > yF.from || EF.to < yF.to) && (yF = EF, LF = UF)
      }
      let EF = yF instanceof MF && yF.index < 0 ? null : yF.parent,
        VF = FF.slice();
      return EF ? VF[LF] = EF : VF.splice(LF, 1), new fF(VF, yF)
    }
    class fF {
      constructor(FF, LF) {
        this.heads = FF, this.node = LF
      }
      get next() {
        return gF(this.heads)
      }
    }
    class tF {
      get name() {
        return this.type.name
      }
      constructor(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.buffer = null, this.stack = [], this.index = 0, this.bufferNode = null, this.mode = LF & ~CF.EnterBracketed, FF instanceof MF) this.yieldNode(FF);
        else {
          this._tree = FF.context.parent, this.buffer = FF.context;
          for (let LF = FF._parent; LF; LF = LF._parent) this.stack.unshift(LF.index);
          this.bufferNode = FF, this.yieldBuf(FF.index)
        }
      }
      yieldNode(FF) {
        return !!FF && (this._tree = FF, this.type = FF.type, this.from = FF.from, this.to = FF.to, !0)
      }
      yieldBuf(FF, LF) {
        this.index = FF;
        let {
          start: yF,
          buffer: EF
        } = this.buffer;
        return this.type = LF || EF.set.types[EF.buffer[FF]], this.from = yF + EF.buffer[FF + 1], this.to = yF + EF.buffer[FF + 2], !0
      }
      yield(FF) {
        return !!FF && (FF instanceof MF ? (this.buffer = null, this.yieldNode(FF)) : (this.buffer = FF.context, this.yieldBuf(FF.index, FF.type)))
      }
      toString() {
        return this.buffer ? this.buffer.buffer.childString(this.index) : this._tree.toString()
      }
      enterChild(FF, LF, yF) {
        if (!this.buffer) return this.yield(this._tree.nextChild(FF < 0 ? this._tree._tree.children.length - 1 : 0, FF, LF, yF, this.mode));
        let {
          buffer: EF
        } = this.buffer, VF = EF.findChild(this.index + 4, EF.buffer[this.index + 3], FF, LF - this.buffer.start, yF);
        return !(VF < 0) && (this.stack.push(this.index), this.yieldBuf(VF))
      }
      firstChild() {
        return this.enterChild(1, 0, 4)
      }
      lastChild() {
        return this.enterChild(-1, 0, 4)
      }
      childAfter(FF) {
        return this.enterChild(1, FF, 2)
      }
      childBefore(FF) {
        return this.enterChild(-1, FF, -2)
      }
      enter(FF, LF) {
        let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.mode;
        return this.buffer ? !(yF & CF.ExcludeBuffers) && this.enterChild(1, FF, LF) : this.yield(this._tree.enter(FF, LF, yF))
      }
      parent() {
        if (!this.buffer) return this.yieldNode(this.mode & CF.IncludeAnonymous ? this._tree._parent : this._tree.parent);
        if (this.stack.length) return this.yieldBuf(this.stack.pop());
        let FF = this.mode & CF.IncludeAnonymous ? this.buffer.parent : this.buffer.parent.nextSignificantParent();
        return this.buffer = null, this.yieldNode(FF)
      }
      sibling(FF) {
        if (!this.buffer) return !!this._tree._parent && this.yield(this._tree.index < 0 ? null : this._tree._parent.nextChild(this._tree.index + FF, FF, 0, 4, this.mode));
        let {
          buffer: LF
        } = this.buffer, yF = this.stack.length - 1;
        if (FF < 0) {
          let FF = yF < 0 ? 0 : this.stack[yF] + 4;
          if (this.index != FF) return this.yieldBuf(LF.findChild(FF, this.index, -1, 0, 4))
        } else {
          let FF = LF.buffer[this.index + 3];
          if (FF < (yF < 0 ? LF.buffer.length : LF.buffer[this.stack[yF] + 3])) return this.yieldBuf(FF)
        }
        return yF < 0 && this.yield(this.buffer.parent.nextChild(this.buffer.index + FF, FF, 0, 4, this.mode))
      }
      nextSibling() {
        return this.sibling(1)
      }
      prevSibling() {
        return this.sibling(-1)
      }
      atLastNode(FF) {
        let LF, yF, {
          buffer: EF
        } = this;
        if (EF) {
          if (FF > 0) {
            if (this.index < EF.buffer.buffer.length) return !1
          } else
            for (let FF = 0; FF < this.index; FF++)
              if (EF.buffer.buffer[FF + 3] < this.index) return !1;
          ({
            index: LF,
            parent: yF
          } = EF)
        } else({
          index: LF,
          _parent: yF
        } = this._tree);
        for (; yF;
          ({
            index: LF,
            _parent: yF
          } = yF))
          if (LF > -1)
            for (let EF = LF + FF, VF = FF < 0 ? -1 : yF._tree.children.length; EF != VF; EF += FF) {
              let FF = yF._tree.children[EF];
              if (this.mode & CF.IncludeAnonymous || FF instanceof eF || !FF.type.isAnonymous || XF(FF)) return !1
            }
        return !0
      }
      move(FF, LF) {
        if (LF && this.enterChild(FF, 0, 4)) return !0;
        for (;;) {
          if (this.sibling(FF)) return !0;
          if (this.atLastNode(FF) || !this.parent()) return !1
        }
      }
      next() {
        let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(1, FF)
      }
      prev() {
        let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(-1, FF)
      }
      moveTo(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        for (;
          (this.from == this.to || (LF < 1 ? this.from >= FF : this.from > FF) || (LF > -1 ? this.to <= FF : this.to < FF)) && this.parent(););
        for (; this.enterChild(1, FF, LF););
        return this
      }
      get node() {
        if (!this.buffer) return this._tree;
        let FF = this.bufferNode,
          LF = null,
          yF = 0;
        if (FF && FF.context == this.buffer) FF: for (let EF = this.index, VF = this.stack.length; VF >= 0;) {
          for (let UF = FF; UF; UF = UF._parent)
            if (UF.index == EF) {
              if (EF == this.index) return UF;
              LF = UF, yF = VF + 1;
              break FF
            } EF = this.stack[--VF]
        }
        for (let EF = yF; EF < this.stack.length; EF++) LF = new qF(this.buffer, LF, this.stack[EF]);
        return this.bufferNode = new qF(this.buffer, LF, this.index)
      }
      get tree() {
        return this.buffer ? null : this._tree._tree
      }
      iterate(FF, LF) {
        for (let yF = 0;;) {
          let EF = !1;
          if (this.type.isAnonymous || !1 !== FF(this)) {
            if (this.firstChild()) {
              yF++;
              continue
            }
            this.type.isAnonymous || (EF = !0)
          }
          for (;;) {
            if (EF && LF && LF(this), EF = this.type.isAnonymous, !yF) return;
            if (this.nextSibling()) break;
            this.parent(), yF--, EF = !0
          }
        }
      }
      matchContext(FF) {
        if (!this.buffer) return aF(this.node.parent, FF);
        let {
          buffer: LF
        } = this.buffer, {
          types: yF
        } = LF.set;
        for (let EF = FF.length - 1, VF = this.stack.length - 1; EF >= 0; VF--) {
          if (VF < 0) return aF(this._tree, FF, EF);
          let UF = yF[LF.buffer[this.stack[VF]]];
          if (!UF.isAnonymous) {
            if (FF[EF] && FF[EF] != UF.name) return !1;
            EF--
          }
        }
        return !0
      }
    }

    function XF(FF) {
      return FF.children.some((FF => FF instanceof eF || !FF.type.isAnonymous || XF(FF)))
    }
    const kF = new WeakMap;

    function PF(FF, LF) {
      if (!FF.isAnonymous || LF instanceof eF || LF.type != FF) return 1;
      let yF = kF.get(LF);
      if (null == yF) {
        yF = 1;
        for (let EF of LF.children) {
          if (EF.type != FF || !(EF instanceof JF)) {
            yF = 1;
            break
          }
          yF += PF(FF, EF)
        }
        kF.set(LF, yF)
      }
      return yF
    }

    function nF(FF, LF, yF, EF, VF, UF, ZF, pF, uF) {
      let HF = 0;
      for (let CF = EF; CF < VF; CF++) HF += PF(FF, LF[CF]);
      let NF = Math.ceil(1.5 * HF / 8),
        rF = [],
        AF = [];
      return function LF(yF, EF, VF, ZF, pF) {
        for (let HF = VF; HF < ZF;) {
          let VF = HF,
            CF = EF[HF],
            JF = PF(FF, yF[HF]);
          for (HF++; HF < ZF; HF++) {
            let LF = PF(FF, yF[HF]);
            if (JF + LF >= NF) break;
            JF += LF
          }
          if (HF == VF + 1) {
            if (JF > NF) {
              let FF = yF[VF];
              LF(FF.children, FF.positions, 0, FF.children.length, EF[VF] + pF);
              continue
            }
            rF.push(yF[VF])
          } else {
            let LF = EF[HF - 1] + yF[HF - 1].length - CF;
            rF.push(nF(FF, yF, EF, VF, HF, CF, LF, null, uF))
          }
          AF.push(CF + pF - UF)
        }
      }(LF, yF, EF, VF, 0), (pF || uF)(rF, AF, ZF)
    }
    class IF {
      constructor() {
        this.map = new WeakMap
      }
      setBuffer(FF, LF, yF) {
        let EF = this.map.get(FF);
        EF || this.map.set(FF, EF = new Map), EF.set(LF, yF)
      }
      getBuffer(FF, LF) {
        let yF = this.map.get(FF);
        return yF && yF.get(LF)
      }
      set(FF, LF) {
        FF instanceof qF ? this.setBuffer(FF.context.buffer, FF.index, LF) : FF instanceof MF && this.map.set(FF.tree, LF)
      }
      get(FF) {
        return FF instanceof qF ? this.getBuffer(FF.context.buffer, FF.index) : FF instanceof MF ? this.map.get(FF.tree) : void 0
      }
      cursorSet(FF, LF) {
        FF.buffer ? this.setBuffer(FF.buffer.buffer, FF.index, LF) : this.map.set(FF.tree, LF)
      }
      cursorGet(FF) {
        return FF.buffer ? this.getBuffer(FF.buffer.buffer, FF.index) : this.map.get(FF.tree)
      }
    }
    class DF {
      constructor(FF, LF, yF, EF) {
        let VF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          UF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.from = FF, this.to = LF, this.tree = yF, this.offset = EF, this.open = (VF ? 1 : 0) | (UF ? 2 : 0)
      }
      get openStart() {
        return (1 & this.open) > 0
      }
      get openEnd() {
        return (2 & this.open) > 0
      }
      static addTree(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          yF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          EF = [new DF(0, FF.length, FF, 0, !1, yF)];
        for (let VF of LF) VF.to > FF.length && EF.push(VF);
        return EF
      }
      static applyChanges(FF, LF) {
        let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 128;
        if (!LF.length) return FF;
        let EF = [],
          VF = 1,
          UF = FF.length ? FF[0] : null;
        for (let ZF = 0, pF = 0, uF = 0;; ZF++) {
          let HF = ZF < LF.length ? LF[ZF] : null,
            NF = HF ? HF.fromA : 1e9;
          if (NF - pF >= yF)
            for (; UF && UF.from < NF;) {
              let LF = UF;
              if (pF >= LF.from || NF <= LF.to || uF) {
                let FF = Math.max(LF.from, pF) - uF,
                  yF = Math.min(LF.to, NF) - uF;
                LF = FF >= yF ? null : new DF(FF, yF, LF.tree, LF.offset + uF, ZF > 0, !!HF)
              }
              if (LF && EF.push(LF), UF.to > NF) break;
              UF = VF < FF.length ? FF[VF++] : null
            }
          if (!HF) break;
          pF = HF.toA, uF = HF.toA - HF.toB
        }
        return EF
      }
    }
    class WF {
      startParse(FF, LF, yF) {
        return "string" == typeof FF && (FF = new KF(FF)), yF = yF ? yF.length ? yF.map((FF => new UF(FF.from, FF.to))) : [new UF(0, 0)] : [new UF(0, FF.length)], this.createParse(FF, LF || [], yF)
      }
      parse(FF, LF, yF) {
        let EF = this.startParse(FF, LF, yF);
        for (;;) {
          let FF = EF.advance();
          if (FF) return FF
        }
      }
    }
    class KF {
      constructor(FF) {
        this.string = FF
      }
      get length() {
        return this.string.length
      }
      chunk(FF) {
        return this.string.slice(FF)
      }
      get lineChunks() {
        return !1
      }
      read(FF, LF) {
        return this.string.slice(FF, LF)
      }
    }
    new ZF({
      perNode: !0
    })
  },
  54633: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => AF,
      h: () => uF,
      k: () => rF,
      n: () => kF
    });
    var EF = yF(54627);
    let VF = 0;
    class UF {
      constructor(FF, LF, yF, EF) {
        this.name = FF, this.set = LF, this.base = yF, this.modified = EF, this.id = VF++
      }
      toString() {
        let {
          name: FF
        } = this;
        for (let LF of this.modified) LF.name && (FF = `${LF.name}(${FF})`);
        return FF
      }
      static define(FF, LF) {
        let yF = "string" == typeof FF ? FF : "?";
        if (FF instanceof UF && (LF = FF), null === LF || void 0 === LF ? void 0 : LF.base) throw new Error("Can not derive from a modified tag");
        let EF = new UF(yF, [], null, []);
        if (EF.set.push(EF), LF)
          for (let VF of LF.set) EF.set.push(VF);
        return EF
      }
      static defineModifier(FF) {
        let LF = new pF(FF);
        return FF => FF.modified.indexOf(LF) > -1 ? FF : pF.get(FF.base || FF, FF.modified.concat(LF).sort(((FF, LF) => FF.id - LF.id)))
      }
    }
    let ZF = 0;
    class pF {
      constructor(FF) {
        this.name = FF, this.instances = [], this.id = ZF++
      }
      static get(FF, LF) {
        if (!LF.length) return FF;
        let yF = LF[0].instances.find((yF => {
          return yF.base == FF && (EF = LF, VF = yF.modified, EF.length == VF.length && EF.every(((FF, LF) => FF == VF[LF])));
          var EF, VF
        }));
        if (yF) return yF;
        let EF = [],
          VF = new UF(FF.name, EF, FF, LF);
        for (let UF of LF) UF.instances.push(VF);
        let ZF = function(FF) {
          let LF = [
            []
          ];
          for (let yF = 0; yF < FF.length; yF++)
            for (let EF = 0, VF = LF.length; EF < VF; EF++) LF.push(LF[EF].concat(FF[yF]));
          return LF.sort(((FF, LF) => LF.length - FF.length))
        }(LF);
        for (let UF of FF.set)
          if (!UF.modified.length)
            for (let FF of ZF) EF.push(pF.get(UF, FF));
        return VF
      }
    }

    function uF(FF) {
      let LF = Object.create(null);
      for (let yF in FF) {
        let EF = FF[yF];
        Array.isArray(EF) || (EF = [EF]);
        for (let FF of yF.split(" "))
          if (FF) {
            let yF = [],
              VF = 2,
              UF = FF;
            for (let LF = 0;;) {
              if ("..." == UF && LF > 0 && LF + 3 == FF.length) {
                VF = 1;
                break
              }
              let EF = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(UF);
              if (!EF) throw new RangeError("Invalid path: " + FF);
              if (yF.push("*" == EF[0] ? "" : '"' == EF[0][0] ? JSON.parse(EF[0]) : EF[0]), LF += EF[0].length, LF == FF.length) break;
              let ZF = FF[LF++];
              if (LF == FF.length && "!" == ZF) {
                VF = 0;
                break
              }
              if ("/" != ZF) throw new RangeError("Invalid path: " + FF);
              UF = FF.slice(LF)
            }
            let ZF = yF.length - 1,
              pF = yF[ZF];
            if (!pF) throw new RangeError("Invalid path: " + FF);
            let uF = new NF(EF, VF, ZF > 0 ? yF.slice(0, ZF) : null);
            LF[pF] = uF.sort(LF[pF])
          }
      }
      return HF.add(LF)
    }
    const HF = new EF.j({
      combine(FF, LF) {
        let yF, EF, VF;
        for (; FF || LF;) {
          if (!FF || LF && FF.depth >= LF.depth ? (VF = LF, LF = LF.next) : (VF = FF, FF = FF.next), yF && yF.mode == VF.mode && !VF.context && !yF.context) continue;
          let UF = new NF(VF.tags, VF.mode, VF.context);
          yF ? yF.next = UF : EF = UF, yF = UF
        }
        return EF
      }
    });
    class NF {
      constructor(FF, LF, yF, EF) {
        this.tags = FF, this.mode = LF, this.context = yF, this.next = EF
      }
      get opaque() {
        return 0 == this.mode
      }
      get inherit() {
        return 1 == this.mode
      }
      sort(FF) {
        return !FF || FF.depth < this.depth ? (this.next = FF, this) : (FF.next = this.sort(FF.next), FF)
      }
      get depth() {
        return this.context ? this.context.length : 0
      }
    }

    function rF(FF, LF) {
      let yF = Object.create(null);
      for (let UF of FF)
        if (Array.isArray(UF.tag))
          for (let FF of UF.tag) yF[FF.id] = UF.class;
        else yF[UF.tag.id] = UF.class;
      let {
        scope: EF,
        all: VF = null
      } = LF || {};
      return {
        style: FF => {
          let LF = VF;
          for (let EF of FF)
            for (let FF of EF.set) {
              let EF = yF[FF.id];
              if (EF) {
                LF = LF ? LF + " " + EF : EF;
                break
              }
            }
          return LF
        },
        scope: EF
      }
    }

    function AF(FF, LF, yF) {
      let EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        VF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : FF.length,
        UF = new CF(EF, Array.isArray(LF) ? LF : [LF], yF);
      UF.highlightRange(FF.cursor(), EF, VF, "", UF.highlighters), UF.flush(VF)
    }
    NF.empty = new NF([], 2, null);
    class CF {
      constructor(FF, LF, yF) {
        this.at = FF, this.highlighters = LF, this.span = yF, this.class = ""
      }
      startSpan(FF, LF) {
        LF != this.class && (this.flush(FF), FF > this.at && (this.at = FF), this.class = LF)
      }
      flush(FF) {
        FF > this.at && this.class && this.span(this.at, FF, this.class)
      }
      highlightRange(FF, LF, yF, VF, UF) {
        let {
          type: ZF,
          from: pF,
          to: uF
        } = FF;
        if (pF >= yF || uF <= LF) return;
        ZF.isTop && (UF = this.highlighters.filter((FF => !FF.scope || FF.scope(ZF))));
        let rF = VF,
          AF = function(FF) {
            let LF = FF.type.prop(HF);
            for (; LF && LF.context && !FF.matchContext(LF.context);) LF = LF.next;
            return LF || null
          }(FF) || NF.empty,
          CF = function(FF, LF) {
            let yF = null;
            for (let EF of FF) {
              let FF = EF.style(LF);
              FF && (yF = yF ? yF + " " + FF : FF)
            }
            return yF
          }(UF, AF.tags);
        if (CF && (rF && (rF += " "), rF += CF, 1 == AF.mode && (VF += (VF ? " " : "") + CF)), this.startSpan(Math.max(LF, pF), rF), AF.opaque) return;
        let JF = FF.tree && FF.tree.prop(EF.j.mounted);
        if (JF && JF.overlay) {
          let EF = FF.node.enter(JF.overlay[0].from + pF, 1),
            ZF = this.highlighters.filter((FF => !FF.scope || FF.scope(JF.tree.type))),
            HF = FF.firstChild();
          for (let NF = 0, AF = pF;; NF++) {
            let CF = NF < JF.overlay.length ? JF.overlay[NF] : null,
              GF = CF ? CF.from + pF : uF,
              eF = Math.max(LF, AF),
              bF = Math.min(yF, GF);
            if (eF < bF && HF)
              for (; FF.from < bF && (this.highlightRange(FF, eF, bF, VF, UF), this.startSpan(Math.min(bF, FF.to), rF), !(FF.to >= GF) && FF.nextSibling()););
            if (!CF || GF > yF) break;
            AF = CF.to + pF, AF > LF && (this.highlightRange(EF.cursor(), Math.max(LF, CF.from + pF), Math.min(yF, AF), "", ZF), this.startSpan(Math.min(yF, AF), rF))
          }
          HF && FF.parent()
        } else if (FF.firstChild()) {
          JF && (VF = "");
          do {
            if (!(FF.to <= LF)) {
              if (FF.from >= yF) break;
              this.highlightRange(FF, LF, yF, VF, UF), this.startSpan(Math.min(yF, FF.to), rF)
            }
          } while (FF.nextSibling());
          FF.parent()
        }
      }
    }
    const JF = UF.define,
      GF = JF(),
      eF = JF(),
      bF = JF(eF),
      vF = JF(eF),
      QF = JF(),
      MF = JF(QF),
      wF = JF(QF),
      aF = JF(),
      RF = JF(aF),
      qF = JF(),
      gF = JF(),
      fF = JF(),
      tF = JF(fF),
      XF = JF(),
      kF = {
        comment: GF,
        lineComment: JF(GF),
        blockComment: JF(GF),
        docComment: JF(GF),
        name: eF,
        variableName: JF(eF),
        typeName: bF,
        tagName: JF(bF),
        propertyName: vF,
        attributeName: JF(vF),
        className: JF(eF),
        labelName: JF(eF),
        namespace: JF(eF),
        macroName: JF(eF),
        literal: QF,
        string: MF,
        docString: JF(MF),
        character: JF(MF),
        attributeValue: JF(MF),
        number: wF,
        integer: JF(wF),
        float: JF(wF),
        bool: JF(QF),
        regexp: JF(QF),
        escape: JF(QF),
        color: JF(QF),
        url: JF(QF),
        keyword: qF,
        self: JF(qF),
        null: JF(qF),
        atom: JF(qF),
        unit: JF(qF),
        modifier: JF(qF),
        operatorKeyword: JF(qF),
        controlKeyword: JF(qF),
        definitionKeyword: JF(qF),
        moduleKeyword: JF(qF),
        operator: gF,
        derefOperator: JF(gF),
        arithmeticOperator: JF(gF),
        logicOperator: JF(gF),
        bitwiseOperator: JF(gF),
        compareOperator: JF(gF),
        updateOperator: JF(gF),
        definitionOperator: JF(gF),
        typeOperator: JF(gF),
        controlOperator: JF(gF),
        punctuation: fF,
        separator: JF(fF),
        bracket: tF,
        angleBracket: JF(tF),
        squareBracket: JF(tF),
        paren: JF(tF),
        brace: JF(tF),
        content: aF,
        heading: RF,
        heading1: JF(RF),
        heading2: JF(RF),
        heading3: JF(RF),
        heading4: JF(RF),
        heading5: JF(RF),
        heading6: JF(RF),
        contentSeparator: JF(aF),
        list: JF(aF),
        quote: JF(aF),
        emphasis: JF(aF),
        strong: JF(aF),
        link: JF(aF),
        monospace: JF(aF),
        strikethrough: JF(aF),
        inserted: JF(),
        deleted: JF(),
        changed: JF(),
        invalid: JF(),
        meta: XF,
        documentMeta: JF(XF),
        annotation: JF(XF),
        processingInstruction: JF(XF),
        definition: UF.defineModifier("definition"),
        constant: UF.defineModifier("constant"),
        function: UF.defineModifier("function"),
        standard: UF.defineModifier("standard"),
        local: UF.defineModifier("local"),
        special: UF.defineModifier("special")
      };
    for (let PF in kF) {
      let FF = kF[PF];
      FF instanceof UF && (FF.name = PF)
    }
    rF([{
      tag: kF.link,
      class: "tok-link"
    }, {
      tag: kF.heading,
      class: "tok-heading"
    }, {
      tag: kF.emphasis,
      class: "tok-emphasis"
    }, {
      tag: kF.strong,
      class: "tok-strong"
    }, {
      tag: kF.keyword,
      class: "tok-keyword"
    }, {
      tag: kF.atom,
      class: "tok-atom"
    }, {
      tag: kF.bool,
      class: "tok-bool"
    }, {
      tag: kF.url,
      class: "tok-url"
    }, {
      tag: kF.labelName,
      class: "tok-labelName"
    }, {
      tag: kF.inserted,
      class: "tok-inserted"
    }, {
      tag: kF.deleted,
      class: "tok-deleted"
    }, {
      tag: kF.literal,
      class: "tok-literal"
    }, {
      tag: kF.string,
      class: "tok-string"
    }, {
      tag: kF.number,
      class: "tok-number"
    }, {
      tag: [kF.regexp, kF.escape, kF.special(kF.string)],
      class: "tok-string2"
    }, {
      tag: kF.variableName,
      class: "tok-variableName"
    }, {
      tag: kF.local(kF.variableName),
      class: "tok-variableName tok-local"
    }, {
      tag: kF.definition(kF.variableName),
      class: "tok-variableName tok-definition"
    }, {
      tag: kF.special(kF.variableName),
      class: "tok-variableName2"
    }, {
      tag: kF.definition(kF.propertyName),
      class: "tok-propertyName tok-definition"
    }, {
      tag: kF.typeName,
      class: "tok-typeName"
    }, {
      tag: kF.namespace,
      class: "tok-namespace"
    }, {
      tag: kF.className,
      class: "tok-className"
    }, {
      tag: kF.macroName,
      class: "tok-macroName"
    }, {
      tag: kF.propertyName,
      class: "tok-propertyName"
    }, {
      tag: kF.operator,
      class: "tok-operator"
    }, {
      tag: kF.comment,
      class: "tok-comment"
    }, {
      tag: kF.meta,
      class: "tok-meta"
    }, {
      tag: kF.invalid,
      class: "tok-invalid"
    }, {
      tag: kF.punctuation,
      class: "tok-punctuation"
    }])
  },
  54646: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => pF.f,
      f: () => ZF.q,
      h: () => ZF.A,
      i: () => ZF.D,
      j: () => pF.m,
      l: () => Ry,
      p: () => pF.R,
      r: () => pF.jb
    });
    var EF = yF(1813),
      VF = yF(1810),
      UF = yF(70),
      ZF = yF(54596),
      pF = yF(54602),
      uF = yF(54619),
      HF = yF(54627);

    function NF(FF, LF) {
      return yF => {
        let {
          state: EF,
          dispatch: VF
        } = yF;
        if (EF.readOnly) return !1;
        let UF = FF(LF, EF);
        return !!UF && (VF(EF.update(UF)), !0)
      }
    }
    const rF = NF(bF, 0),
      AF = NF(eF, 0),
      CF = NF(((FF, LF) => eF(FF, LF, function(FF) {
        let LF = [];
        for (let yF of FF.selection.AA) {
          let EF = FF.doc.lineAt(yF.from),
            VF = yF.to <= EF.to ? EF : FF.doc.lineAt(yF.to);
          VF.from > EF.from && VF.from == yF.to && (VF = yF.to == EF.to + 1 ? EF : FF.doc.lineAt(yF.to - 1));
          let UF = LF.length - 1;
          UF >= 0 && LF[UF].to > EF.from ? LF[UF].to = VF.to : LF.push({
            from: EF.from + /^\s*/.exec(EF.text)[0].length,
            to: VF.to
          })
        }
        return LF
      }(LF))), 0);

    function JF(FF, LF) {
      let yF = FF.languageDataAt("commentTokens", LF, 1);
      return yF.length ? yF[0] : {}
    }
    const GF = 50;

    function eF(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : LF.selection.AA,
        EF = yF.map((FF => JF(LF, FF.from).block));
      if (!EF.every((FF => FF))) return null;
      let VF = yF.map(((FF, yF) => function(FF, LF, yF, EF) {
        let VF, UF, {
            open: ZF,
            close: pF
          } = LF,
          uF = FF.sliceDoc(yF - GF, yF),
          HF = FF.sliceDoc(EF, EF + GF),
          NF = /\s*$/.exec(uF)[0].length,
          rF = /^\s*/.exec(HF)[0].length,
          AF = uF.length - NF;
        if (uF.slice(AF - ZF.length, AF) == ZF && HF.slice(rF, rF + pF.length) == pF) return {
          open: {
            pos: yF - NF,
            margin: NF && 1
          },
          close: {
            pos: EF + rF,
            margin: rF && 1
          }
        };
        EF - yF <= 2 * GF ? VF = UF = FF.sliceDoc(yF, EF) : (VF = FF.sliceDoc(yF, yF + GF), UF = FF.sliceDoc(EF - GF, EF));
        let CF = /^\s*/.exec(VF)[0].length,
          JF = /\s*$/.exec(UF)[0].length,
          eF = UF.length - JF - pF.length;
        return VF.slice(CF, CF + ZF.length) == ZF && UF.slice(eF, eF + pF.length) == pF ? {
          open: {
            pos: yF + CF + ZF.length,
            margin: /\s/.test(VF.charAt(CF + ZF.length)) ? 1 : 0
          },
          close: {
            pos: EF - JF - pF.length,
            margin: /\s/.test(UF.charAt(eF - 1)) ? 1 : 0
          }
        } : null
      }(LF, EF[yF], FF.from, FF.to)));
      if (2 != FF && !VF.every((FF => FF))) return {
        changes: LF.changes(yF.map(((FF, LF) => VF[LF] ? [] : [{
          from: FF.from,
          insert: EF[LF].open + " "
        }, {
          from: FF.to,
          insert: " " + EF[LF].close
        }])))
      };
      if (1 != FF && VF.some((FF => FF))) {
        let FF = [];
        for (let LF, yF = 0; yF < VF.length; yF++)
          if (LF = VF[yF]) {
            let VF = EF[yF],
              {
                open: UF,
                close: ZF
              } = LF;
            FF.push({
              from: UF.pos - VF.open.length,
              to: UF.pos + UF.margin
            }, {
              from: ZF.pos - ZF.margin,
              to: ZF.pos + VF.close.length
            })
          } return {
          changes: FF
        }
      }
      return null
    }

    function bF(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : LF.selection.AA,
        EF = [],
        VF = -1;
      FF: for (let {
          from: UF,
          to: ZF
        }
        of yF) {
        let FF, yF = EF.length,
          pF = 1e9;
        for (let uF = UF; uF <= ZF;) {
          let yF = LF.doc.lineAt(uF);
          if (void 0 == FF && (FF = JF(LF, yF.from).line, !FF)) continue FF;
          if (yF.from > VF && (UF == ZF || ZF > yF.from)) {
            VF = yF.from;
            let LF = /^\s*/.exec(yF.text)[0].length,
              UF = LF == yF.length,
              ZF = yF.text.slice(LF, LF + FF.length) == FF ? LF : -1;
            LF < yF.text.length && LF < pF && (pF = LF), EF.push({
              line: yF,
              comment: ZF,
              token: FF,
              indent: LF,
              empty: UF,
              single: !1
            })
          }
          uF = yF.to + 1
        }
        if (pF < 1e9)
          for (let LF = yF; LF < EF.length; LF++) EF[LF].indent < EF[LF].line.text.length && (EF[LF].indent = pF);
        EF.length == yF + 1 && (EF[yF].single = !0)
      }
      if (2 != FF && EF.some((FF => FF.comment < 0 && (!FF.empty || FF.single)))) {
        let FF = [];
        for (let {
            line: LF,
            token: VF,
            indent: UF,
            empty: ZF,
            single: pF
          }
          of EF) !pF && ZF || FF.push({
          from: LF.from + UF,
          insert: VF + " "
        });
        let yF = LF.changes(FF);
        return {
          changes: yF,
          selection: LF.selection.map(yF, 1)
        }
      }
      if (1 != FF && EF.some((FF => FF.comment >= 0))) {
        let FF = [];
        for (let {
            line: LF,
            comment: yF,
            token: VF
          }
          of EF)
          if (yF >= 0) {
            let EF = LF.from + yF,
              UF = EF + VF.length;
            " " == LF.text[UF - LF.from] && UF++, FF.push({
              from: EF,
              to: UF
            })
          } return {
          changes: FF
        }
      }
      return null
    }
    const vF = ZF.d.define(),
      QF = ZF.d.define(),
      MF = ZF.l.define(),
      wF = ZF.l.define({
        combine: FF => (0, ZF.R)(FF, {
          minDepth: 100,
          newGroupDelay: 500,
          joinToEvent: (FF, LF) => LF
        }, {
          minDepth: Math.max,
          newGroupDelay: Math.min,
          joinToEvent: (FF, LF) => (yF, EF) => FF(yF, EF) || LF(yF, EF)
        })
      }),
      aF = ZF.D.define({
        create: () => hF.empty,
        update(FF, LF) {
          let yF = LF.state.facet(wF),
            EF = LF.annotation(vF);
          if (EF) {
            let VF = XF.fromTransaction(LF, EF.selection),
              UF = EF.side,
              ZF = 0 == UF ? FF.undone : FF.done;
            return ZF = VF ? kF(ZF, ZF.length, yF.minDepth, VF) : DF(ZF, LF.startState.selection), new hF(0 == UF ? EF.rest : ZF, 0 == UF ? ZF : EF.rest)
          }
          let VF = LF.annotation(QF);
          if ("full" != VF && "before" != VF || (FF = FF.isolate()), !1 === LF.annotation(ZF.J.addToHistory)) return LF.changes.empty ? FF : FF.addMapping(LF.changes.desc);
          let UF = XF.fromTransaction(LF),
            pF = LF.annotation(ZF.J.time),
            uF = LF.annotation(ZF.J.userEvent);
          return UF ? FF = FF.addChanges(UF, pF, uF, yF, LF) : LF.selection && (FF = FF.addSelection(LF.startState.selection, pF, uF, yF.newGroupDelay)), "full" != VF && "after" != VF || (FF = FF.isolate()), FF
        },
        toJSON: FF => ({
          done: FF.done.map((FF => FF.toJSON())),
          undone: FF.undone.map((FF => FF.toJSON()))
        }),
        fromJSON: FF => new hF(FF.done.map(XF.fromJSON), FF.undone.map(XF.fromJSON))
      });

    function RF(FF, LF) {
      return function(yF) {
        let {
          state: EF,
          dispatch: VF
        } = yF;
        if (!LF && EF.readOnly) return !1;
        let UF = EF.field(aF, !1);
        if (!UF) return !1;
        let ZF = UF.pop(FF, EF, LF);
        return !!ZF && (VF(ZF), !0)
      }
    }
    const qF = RF(0, !1),
      gF = RF(1, !1),
      fF = RF(0, !0),
      tF = RF(1, !0);
    class XF {
      constructor(FF, LF, yF, EF, VF) {
        this.changes = FF, this.effects = LF, this.mapped = yF, this.startSelection = EF, this.selectionsAfter = VF
      }
      setSelAfter(FF) {
        return new XF(this.changes, this.effects, this.mapped, this.startSelection, FF)
      }
      toJSON() {
        var FF, LF, yF;
        return {
          changes: null === (FF = this.changes) || void 0 === FF ? void 0 : FF.toJSON(),
          mapped: null === (LF = this.mapped) || void 0 === LF ? void 0 : LF.toJSON(),
          startSelection: null === (yF = this.startSelection) || void 0 === yF ? void 0 : yF.toJSON(),
          selectionsAfter: this.selectionsAfter.map((FF => FF.toJSON()))
        }
      }
      static fromJSON(FF) {
        return new XF(FF.changes && ZF.ChangeSet.fromJSON(FF.changes), [], FF.mapped && ZF.e.fromJSON(FF.mapped), FF.startSelection && ZF.i.fromJSON(FF.startSelection), FF.selectionsAfter.map(ZF.i.fromJSON))
      }
      static fromTransaction(FF, LF) {
        let yF = nF;
        for (let EF of FF.startState.facet(MF)) {
          let LF = EF(FF);
          LF.length && (yF = yF.concat(LF))
        }
        return !yF.length && FF.changes.empty ? null : new XF(FF.changes.invert(FF.startState.doc), yF, void 0, LF || FF.startState.selection, nF)
      }
      static selection(FF) {
        return new XF(void 0, nF, void 0, void 0, FF)
      }
    }

    function kF(FF, LF, yF, EF) {
      let VF = LF + 1 > yF + 20 ? LF - yF - 1 : 0,
        UF = FF.slice(VF, LF);
      return UF.push(EF), UF
    }

    function PF(FF, LF) {
      return FF.length ? LF.length ? FF.concat(LF) : FF : LF
    }
    const nF = [],
      IF = 200;

    function DF(FF, LF) {
      if (FF.length) {
        let yF = FF[FF.length - 1],
          EF = yF.selectionsAfter.slice(Math.max(0, yF.selectionsAfter.length - IF));
        return EF.length && EF[EF.length - 1].eq(LF) ? FF : (EF.push(LF), kF(FF, FF.length - 1, 1e9, yF.setSelAfter(EF)))
      }
      return [XF.selection([LF])]
    }

    function WF(FF) {
      let LF = FF[FF.length - 1],
        yF = FF.slice();
      return yF[FF.length - 1] = LF.setSelAfter(LF.selectionsAfter.slice(0, LF.selectionsAfter.length - 1)), yF
    }

    function KF(FF, LF) {
      if (!FF.length) return FF;
      let yF = FF.length,
        EF = nF;
      for (; yF;) {
        let VF = cF(FF[yF - 1], LF, EF);
        if (VF.changes && !VF.changes.empty || VF.effects.length) {
          let LF = FF.slice(0, yF);
          return LF[yF - 1] = VF, LF
        }
        LF = VF.mapped, yF--, EF = VF.selectionsAfter
      }
      return EF.length ? [XF.selection(EF)] : nF
    }

    function cF(FF, LF, yF) {
      let EF = PF(FF.selectionsAfter.length ? FF.selectionsAfter.map((FF => FF.map(LF))) : nF, yF);
      if (!FF.changes) return XF.selection(EF);
      let VF = FF.changes.map(LF),
        UF = LF.mapDesc(FF.changes, !0),
        pF = FF.mapped ? FF.mapped.composeDesc(UF) : UF;
      return new XF(VF, ZF.A.mapEffects(FF.effects, LF), pF, FF.startSelection.map(UF), EF)
    }
    const mF = /^(input\.type|delete)($|\.)/;
    class hF {
      constructor(FF, LF) {
        let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : void 0;
        this.done = FF, this.undone = LF, this.prevTime = yF, this.prevUserEvent = EF
      }
      isolate() {
        return this.prevTime ? new hF(this.done, this.undone) : this
      }
      addChanges(FF, LF, yF, EF, VF) {
        let UF = this.done,
          pF = UF[UF.length - 1];
        return UF = pF && pF.changes && !pF.changes.empty && FF.changes && (!yF || mF.test(yF)) && (!pF.selectionsAfter.length && LF - this.prevTime < EF.newGroupDelay && EF.joinToEvent(VF, function(FF, LF) {
          let yF = [],
            EF = !1;
          return FF.iterChangedRanges(((FF, LF) => yF.push(FF, LF))), LF.iterChangedRanges(((FF, LF, VF, UF) => {
            for (let ZF = 0; ZF < yF.length;) {
              let FF = yF[ZF++],
                LF = yF[ZF++];
              UF >= FF && VF <= LF && (EF = !0)
            }
          })), EF
        }(pF.changes, FF.changes)) || "input.type.compose" == yF) ? kF(UF, UF.length - 1, EF.minDepth, new XF(FF.changes.compose(pF.changes), PF(ZF.A.mapEffects(FF.effects, pF.changes), pF.effects), pF.mapped, pF.startSelection, nF)) : kF(UF, UF.length, EF.minDepth, FF), new hF(UF, nF, LF, yF)
      }
      addSelection(FF, LF, yF, EF) {
        let VF = this.done.length ? this.done[this.done.length - 1].selectionsAfter : nF;
        return VF.length > 0 && LF - this.prevTime < EF && yF == this.prevUserEvent && yF && /^select($|\.)/.test(yF) && (UF = VF[VF.length - 1], ZF = FF, UF.AA.length == ZF.AA.length && 0 === UF.AA.filter(((FF, LF) => FF.empty != ZF.AA[LF].empty)).length) ? this : new hF(DF(this.done, FF), this.undone, LF, yF);
        var UF, ZF
      }
      addMapping(FF) {
        return new hF(KF(this.done, FF), KF(this.undone, FF), this.prevTime, this.prevUserEvent)
      }
      pop(FF, LF, yF) {
        let EF = 0 == FF ? this.done : this.undone;
        if (0 == EF.length) return null;
        let VF = EF[EF.length - 1],
          UF = VF.selectionsAfter[0] || (VF.startSelection ? VF.startSelection.map(VF.changes.invertedDesc, 1) : LF.selection);
        if (yF && VF.selectionsAfter.length) return LF.update({
          selection: VF.selectionsAfter[VF.selectionsAfter.length - 1],
          annotations: vF.of({
            side: FF,
            rest: WF(EF),
            selection: UF
          }),
          userEvent: 0 == FF ? "select.undo" : "select.redo",
          scrollIntoView: !0
        });
        if (VF.changes) {
          let yF = 1 == EF.length ? nF : EF.slice(0, EF.length - 1);
          return VF.mapped && (yF = KF(yF, VF.mapped)), LF.update({
            changes: VF.changes,
            selection: VF.startSelection,
            effects: VF.effects,
            annotations: vF.of({
              side: FF,
              rest: yF,
              selection: UF
            }),
            filter: !1,
            userEvent: 0 == FF ? "undo" : "redo",
            scrollIntoView: !0
          })
        }
        return null
      }
    }
    hF.empty = new hF(nF, nF);
    const zF = [{
      key: "Mod-z",
      run: qF,
      preventDefault: !0
    }, {
      key: "Mod-y",
      mac: "Mod-Shift-z",
      run: gF,
      preventDefault: !0
    }, {
      linux: "Ctrl-Shift-z",
      run: gF,
      preventDefault: !0
    }, {
      key: "Mod-u",
      run: fF,
      preventDefault: !0
    }, {
      key: "Alt-u",
      mac: "Mod-Shift-u",
      run: tF,
      preventDefault: !0
    }];

    function BF(FF, LF) {
      return ZF.i.create(FF.AA.map(LF), FF.mainIndex)
    }

    function oF(FF, LF) {
      return FF.update({
        selection: LF,
        scrollIntoView: !0,
        userEvent: "select"
      })
    }

    function sF(FF, LF) {
      let {
        state: yF,
        dispatch: EF
      } = FF, VF = BF(yF.selection, LF);
      return !VF.eq(yF.selection, !0) && (EF(oF(yF, VF)), !0)
    }

    function SF(FF, LF) {
      return ZF.i.cursor(LF ? FF.to : FF.from)
    }

    function lF(FF, LF) {
      return sF(FF, (yF => yF.empty ? FF.moveByChar(yF, LF) : SF(yF, LF)))
    }

    function OF(FF) {
      return FF.textDirectionAt(FF.state.selection.main.head) == pF.d.LTR
    }
    const jF = FF => lF(FF, !OF(FF)),
      YF = FF => lF(FF, OF(FF));

    function xF(FF, LF) {
      return sF(FF, (yF => yF.empty ? FF.moveByGroup(yF, LF) : SF(yF, LF)))
    }
    "undefined" != typeof Intl && Intl.Segmenter;

    function TF(FF, LF, yF) {
      if (LF.type.prop(yF)) return !0;
      let EF = LF.to - LF.from;
      return EF && (EF > 2 || /[^\s,.;:]/.test(FF.sliceDoc(LF.from, LF.to))) || LF.firstChild
    }

    function iF(FF, LF, yF) {
      let EF, VF, UF = (0, uF.qb)(FF).resolveInner(LF.head),
        pF = yF ? HF.j.closedBy : HF.j.openedBy;
      for (let ZF = LF.head;;) {
        let LF = yF ? UF.childAfter(ZF) : UF.childBefore(ZF);
        if (!LF) break;
        TF(FF, LF, pF) ? UF = LF : ZF = yF ? LF.to : LF.from
      }
      return VF = UF.type.prop(pF) && (EF = yF ? (0, uF.cb)(FF, UF.from, 1) : (0, uF.cb)(FF, UF.to, -1)) && EF.matched ? yF ? EF.end.to : EF.end.from : yF ? UF.to : UF.from, ZF.i.cursor(VF, yF ? -1 : 1)
    }

    function dF(FF, LF) {
      return sF(FF, (yF => {
        if (!yF.empty) return SF(yF, LF);
        let EF = FF.moveVertically(yF, LF);
        return EF.head != yF.head ? EF : FF.moveToLineBoundary(yF, LF)
      }))
    }
    const FL = FF => dF(FF, !1),
      LL = FF => dF(FF, !0);

    function yL(FF) {
      let LF, yF = FF.scrollDOM.clientHeight < FF.scrollDOM.scrollHeight - 2,
        EF = 0,
        VF = 0;
      if (yF) {
        for (let LF of FF.state.facet(pF.f.scrollMargins)) {
          let yF = LF(FF);
          (null === yF || void 0 === yF ? void 0 : yF.top) && (EF = Math.max(null === yF || void 0 === yF ? void 0 : yF.top, EF)), (null === yF || void 0 === yF ? void 0 : yF.bottom) && (VF = Math.max(null === yF || void 0 === yF ? void 0 : yF.bottom, VF))
        }
        LF = FF.scrollDOM.clientHeight - EF - VF
      } else LF = (FF.dom.ownerDocument.defaultView || window).innerHeight;
      return {
        marginTop: EF,
        marginBottom: VF,
        selfScroll: yF,
        height: Math.max(FF.defaultLineHeight, LF - 5)
      }
    }

    function EL(FF, LF) {
      let yF, EF = yL(FF),
        {
          state: VF
        } = FF,
        UF = BF(VF.selection, (yF => yF.empty ? FF.moveVertically(yF, LF, EF.height) : SF(yF, LF)));
      if (UF.eq(VF.selection)) return !1;
      if (EF.selfScroll) {
        let LF = FF.coordsAtPos(VF.selection.main.head),
          ZF = FF.scrollDOM.getBoundingClientRect(),
          uF = ZF.top + EF.marginTop,
          HF = ZF.bottom - EF.marginBottom;
        LF && LF.top > uF && LF.bottom < HF && (yF = pF.f.scrollIntoView(UF.main.head, {
          y: "start",
          yMargin: LF.top - uF
        }))
      }
      return FF.dispatch(oF(VF, UF), {
        effects: yF
      }), !0
    }
    const VL = FF => EL(FF, !1),
      UL = FF => EL(FF, !0);

    function ZL(FF, LF, yF) {
      let EF = FF.lineBlockAt(LF.head),
        VF = FF.moveToLineBoundary(LF, yF);
      if (VF.head == LF.head && VF.head != (yF ? EF.to : EF.from) && (VF = FF.moveToLineBoundary(LF, yF, !1)), !yF && VF.head == EF.from && EF.length) {
        let yF = /^\s*/.exec(FF.state.sliceDoc(EF.from, Math.min(EF.from + 100, EF.to)))[0].length;
        yF && LF.head != EF.from + yF && (VF = ZF.i.cursor(EF.from + yF))
      }
      return VF
    }

    function pL(FF, LF, yF) {
      let EF = !1,
        VF = BF(FF.selection, (LF => {
          let VF = (0, uF.cb)(FF, LF.head, -1) || (0, uF.cb)(FF, LF.head, 1) || LF.head > 0 && (0, uF.cb)(FF, LF.head - 1, 1) || LF.head < FF.doc.length && (0, uF.cb)(FF, LF.head + 1, -1);
          if (!VF || !VF.end) return LF;
          EF = !0;
          let UF = VF.start.from == LF.head ? VF.end.to : VF.end.from;
          return yF ? ZF.i.range(LF.anchor, UF) : ZF.i.cursor(UF)
        }));
      return !!EF && (LF(oF(FF, VF)), !0)
    }

    function uL(FF, LF) {
      let yF = BF(FF.state.selection, (FF => {
        let yF = LF(FF);
        return ZF.i.range(FF.anchor, yF.head, yF.goalColumn, yF.bidiLevel || void 0, yF.assoc)
      }));
      return !yF.eq(FF.state.selection) && (FF.dispatch(oF(FF.state, yF)), !0)
    }

    function HL(FF, LF) {
      return uL(FF, (yF => FF.moveByChar(yF, LF)))
    }
    const NL = FF => HL(FF, !OF(FF)),
      rL = FF => HL(FF, OF(FF));

    function AL(FF, LF) {
      return uL(FF, (yF => FF.moveByGroup(yF, LF)))
    }

    function CL(FF, LF) {
      return uL(FF, (yF => FF.moveVertically(yF, LF)))
    }
    const JL = FF => CL(FF, !1),
      GL = FF => CL(FF, !0);

    function eL(FF, LF) {
      return uL(FF, (yF => FF.moveVertically(yF, LF, yL(FF).height)))
    }
    const bL = FF => eL(FF, !1),
      vL = FF => eL(FF, !0),
      QL = FF => {
        let {
          state: LF,
          dispatch: yF
        } = FF;
        return yF(oF(LF, {
          anchor: 0
        })), !0
      },
      ML = FF => {
        let {
          state: LF,
          dispatch: yF
        } = FF;
        return yF(oF(LF, {
          anchor: LF.doc.length
        })), !0
      },
      wL = FF => {
        let {
          state: LF,
          dispatch: yF
        } = FF;
        return yF(oF(LF, {
          anchor: LF.selection.main.anchor,
          head: 0
        })), !0
      },
      aL = FF => {
        let {
          state: LF,
          dispatch: yF
        } = FF;
        return yF(oF(LF, {
          anchor: LF.selection.main.anchor,
          head: LF.doc.length
        })), !0
      };

    function RL(FF, LF) {
      let {
        state: yF
      } = FF, EF = yF.selection, VF = yF.selection.AA.slice();
      for (let UF of yF.selection.AA) {
        let EF = yF.doc.lineAt(UF.head);
        if (LF ? EF.to < FF.state.doc.length : EF.from > 0)
          for (let yF = UF;;) {
            let UF = FF.moveVertically(yF, LF);
            if (UF.head < EF.from || UF.head > EF.to) {
              VF.some((FF => FF.head == UF.head)) || VF.push(UF);
              break
            }
            if (UF.head == yF.head) break;
            yF = UF
          }
      }
      return VF.length != EF.AA.length && (FF.dispatch(oF(yF, ZF.i.create(VF, VF.length - 1))), !0)
    }

    function qL(FF, LF) {
      if (FF.state.readOnly) return !1;
      let yF = "delete.selection",
        {
          state: EF
        } = FF,
        VF = EF.changeByRange((EF => {
          let {
            from: VF,
            to: UF
          } = EF;
          if (VF == UF) {
            let ZF = LF(EF);
            ZF < VF ? (yF = "delete.backward", ZF = gL(FF, ZF, !1)) : ZF > VF && (yF = "delete.forward", ZF = gL(FF, ZF, !0)), VF = Math.min(VF, ZF), UF = Math.max(UF, ZF)
          } else VF = gL(FF, VF, !1), UF = gL(FF, UF, !0);
          return VF == UF ? {
            range: EF
          } : {
            changes: {
              from: VF,
              to: UF
            },
            range: ZF.i.cursor(VF, VF < EF.head ? -1 : 1)
          }
        }));
      return !VF.changes.empty && (FF.dispatch(EF.update(VF, {
        scrollIntoView: !0,
        userEvent: yF,
        effects: "delete.selection" == yF ? pF.f.announce.of(EF.phrase("Selection deleted")) : void 0
      })), !0)
    }

    function gL(FF, LF, yF) {
      if (FF instanceof pF.f)
        for (let EF of FF.state.facet(pF.f.atomicRanges).map((LF => LF(FF)))) EF.between(LF, LF, ((FF, EF) => {
          FF < LF && EF > LF && (LF = yF ? EF : FF)
        }));
      return LF
    }
    const fL = (FF, LF, yF) => qL(FF, (EF => {
        let VF, UF, pF = EF.from,
          {
            state: HF
          } = FF,
          NF = HF.doc.lineAt(pF);
        if (yF && !LF && pF > NF.from && pF < NF.from + 200 && !/[^ \t]/.test(VF = NF.text.slice(0, pF - NF.from))) {
          if ("\t" == VF[VF.length - 1]) return pF - 1;
          let FF = (0, ZF.V)(VF, HF.tabSize) % (0, uF.N)(HF) || (0, uF.N)(HF);
          for (let LF = 0; LF < FF && " " == VF[VF.length - 1 - LF]; LF++) pF--;
          UF = pF
        } else UF = (0, ZF.Y)(NF.text, pF - NF.from, LF, LF) + NF.from, UF == pF && NF.number != (LF ? HF.doc.lines : 1) ? UF += LF ? 1 : -1 : !LF && /[\ufe00-\ufe0f]/.test(NF.text.slice(UF - NF.from, pF - NF.from)) && (UF = (0, ZF.Y)(NF.text, UF - NF.from, !1, !1) + NF.from);
        return UF
      })),
      tL = FF => fL(FF, !1, !0),
      XL = FF => fL(FF, !0, !1),
      kL = (FF, LF) => qL(FF, (yF => {
        let EF = yF.head,
          {
            state: VF
          } = FF,
          UF = VF.doc.lineAt(EF),
          pF = VF.charCategorizer(EF);
        for (let FF = null;;) {
          if (EF == (LF ? UF.to : UF.from)) {
            EF == yF.head && UF.number != (LF ? VF.doc.lines : 1) && (EF += LF ? 1 : -1);
            break
          }
          let uF = (0, ZF.Y)(UF.text, EF - UF.from, LF) + UF.from,
            HF = UF.text.slice(Math.min(EF, uF) - UF.from, Math.max(EF, uF) - UF.from),
            NF = pF(HF);
          if (null != FF && NF != FF) break;
          " " == HF && EF == yF.head || (FF = NF), EF = uF
        }
        return EF
      })),
      PL = FF => kL(FF, !1);

    function nL(FF) {
      let LF = [],
        yF = -1;
      for (let EF of FF.selection.AA) {
        let VF = FF.doc.lineAt(EF.from),
          UF = FF.doc.lineAt(EF.to);
        if (EF.empty || EF.to != UF.from || (UF = FF.doc.lineAt(EF.to - 1)), yF >= VF.number) {
          let FF = LF[LF.length - 1];
          FF.to = UF.to, FF.AA.push(EF)
        } else LF.push({
          from: VF.from,
          to: UF.to,
          AA: [EF]
        });
        yF = UF.number + 1
      }
      return LF
    }

    function IL(FF, LF, yF) {
      if (FF.readOnly) return !1;
      let EF = [],
        VF = [];
      for (let UF of nL(FF)) {
        if (yF ? UF.to == FF.doc.length : 0 == UF.from) continue;
        let LF = FF.doc.lineAt(yF ? UF.to + 1 : UF.from - 1),
          pF = LF.length + 1;
        if (yF) {
          EF.push({
            from: UF.to,
            to: LF.to
          }, {
            from: UF.from,
            insert: LF.text + FF.lineBreak
          });
          for (let LF of UF.AA) VF.push(ZF.i.range(Math.min(FF.doc.length, LF.anchor + pF), Math.min(FF.doc.length, LF.head + pF)))
        } else {
          EF.push({
            from: LF.from,
            to: UF.from
          }, {
            from: UF.to,
            insert: FF.lineBreak + LF.text
          });
          for (let FF of UF.AA) VF.push(ZF.i.range(FF.anchor - pF, FF.head - pF))
        }
      }
      return !!EF.length && (LF(FF.update({
        changes: EF,
        scrollIntoView: !0,
        selection: ZF.i.create(VF, FF.selection.mainIndex),
        userEvent: "move.line"
      })), !0)
    }

    function DL(FF, LF, yF) {
      if (FF.readOnly) return !1;
      let EF = [];
      for (let UF of nL(FF)) yF ? EF.push({
        from: UF.from,
        insert: FF.doc.slice(UF.from, UF.to) + FF.lineBreak
      }) : EF.push({
        from: UF.to,
        insert: FF.lineBreak + FF.doc.slice(UF.from, UF.to)
      });
      let VF = FF.changes(EF);
      return LF(FF.update({
        changes: VF,
        selection: FF.selection.map(VF, yF ? 1 : -1),
        scrollIntoView: !0,
        userEvent: "input.copyline"
      })), !0
    }
    const WL = KL(!1);

    function KL(FF) {
      return LF => {
        let {
          state: yF,
          dispatch: EF
        } = LF;
        if (yF.readOnly) return !1;
        let VF = yF.changeByRange((LF => {
          let {
            from: EF,
            to: VF
          } = LF, UF = yF.doc.lineAt(EF), pF = !FF && EF == VF && function(FF, LF) {
            if (/\(\)|\[\]|\{\}/.test(FF.sliceDoc(LF - 1, LF + 1))) return {
              from: LF,
              to: LF
            };
            let yF, EF = (0, uF.qb)(FF).resolveInner(LF),
              VF = EF.childBefore(LF),
              UF = EF.childAfter(LF);
            return VF && UF && VF.to <= LF && UF.from >= LF && (yF = VF.type.prop(HF.j.closedBy)) && yF.indexOf(UF.name) > -1 && FF.doc.lineAt(VF.to).from == FF.doc.lineAt(UF.from).from && !/\S/.test(FF.sliceDoc(VF.to, UF.from)) ? {
              from: VF.to,
              to: UF.from
            } : null
          }(yF, EF);
          FF && (EF = VF = (VF <= UF.to ? UF : yF.doc.lineAt(VF)).to);
          let NF = new uF.g(yF, {
              simulateBreak: EF,
              simulateDoubleBreak: !!pF
            }),
            rF = (0, uF.Q)(NF, EF);
          for (null == rF && (rF = (0, ZF.V)(/^\s*/.exec(yF.doc.lineAt(EF).text)[0], yF.tabSize)); VF < UF.to && /\s/.test(UF.text[VF - UF.from]);) VF++;
          pF ? ({
            from: EF,
            to: VF
          } = pF) : EF > UF.from && EF < UF.from + 100 && !/\S/.test(UF.text.slice(0, EF)) && (EF = UF.from);
          let AF = ["", (0, uF.W)(yF, rF)];
          return pF && AF.push((0, uF.W)(yF, NF.lineIndent(UF.from, -1))), {
            changes: {
              from: EF,
              to: VF,
              insert: ZF.H.of(AF)
            },
            range: ZF.i.cursor(EF + 1 + AF[1].length)
          }
        }));
        return EF(yF.update(VF, {
          scrollIntoView: !0,
          userEvent: "input"
        })), !0
      }
    }

    function cL(FF, LF) {
      let yF = -1;
      return FF.changeByRange((EF => {
        let VF = [];
        for (let ZF = EF.from; ZF <= EF.to;) {
          let UF = FF.doc.lineAt(ZF);
          UF.number > yF && (EF.empty || EF.to > UF.from) && (LF(UF, VF, EF), yF = UF.number), ZF = UF.to + 1
        }
        let UF = FF.changes(VF);
        return {
          changes: VF,
          range: ZF.i.range(UF.mapPos(EF.anchor, 1), UF.mapPos(EF.head, 1))
        }
      }))
    }
    const mL = FF => {
        let {
          state: LF,
          dispatch: yF
        } = FF;
        return !LF.readOnly && (yF(LF.update(cL(LF, ((FF, yF) => {
          yF.push({
            from: FF.from,
            insert: LF.facet(uF._)
          })
        })), {
          userEvent: "input.indent"
        })), !0)
      },
      hL = FF => {
        let {
          state: LF,
          dispatch: yF
        } = FF;
        return !LF.readOnly && (yF(LF.update(cL(LF, ((FF, yF) => {
          let EF = /^\s*/.exec(FF.text)[0];
          if (!EF) return;
          let VF = (0, ZF.V)(EF, LF.tabSize),
            UF = 0,
            pF = (0, uF.W)(LF, Math.max(0, VF - (0, uF.N)(LF)));
          for (; UF < EF.length && UF < pF.length && EF.charCodeAt(UF) == pF.charCodeAt(UF);) UF++;
          yF.push({
            from: FF.from + UF,
            to: FF.from + EF.length,
            insert: pF.slice(UF)
          })
        })), {
          userEvent: "delete.dedent"
        })), !0)
      },
      zL = [{
        key: "Alt-ArrowLeft",
        mac: "Ctrl-ArrowLeft",
        run: FF => sF(FF, (LF => iF(FF.state, LF, !OF(FF)))),
        shift: FF => uL(FF, (LF => iF(FF.state, LF, !OF(FF))))
      }, {
        key: "Alt-ArrowRight",
        mac: "Ctrl-ArrowRight",
        run: FF => sF(FF, (LF => iF(FF.state, LF, OF(FF)))),
        shift: FF => uL(FF, (LF => iF(FF.state, LF, OF(FF))))
      }, {
        key: "Alt-ArrowUp",
        run: FF => {
          let {
            state: LF,
            dispatch: yF
          } = FF;
          return IL(LF, yF, !1)
        }
      }, {
        key: "Shift-Alt-ArrowUp",
        run: FF => {
          let {
            state: LF,
            dispatch: yF
          } = FF;
          return DL(LF, yF, !1)
        }
      }, {
        key: "Alt-ArrowDown",
        run: FF => {
          let {
            state: LF,
            dispatch: yF
          } = FF;
          return IL(LF, yF, !0)
        }
      }, {
        key: "Shift-Alt-ArrowDown",
        run: FF => {
          let {
            state: LF,
            dispatch: yF
          } = FF;
          return DL(LF, yF, !0)
        }
      }, {
        key: "Mod-Alt-ArrowUp",
        run: FF => RL(FF, !1)
      }, {
        key: "Mod-Alt-ArrowDown",
        run: FF => RL(FF, !0)
      }, {
        key: "Escape",
        run: FF => {
          let {
            state: LF,
            dispatch: yF
          } = FF, EF = LF.selection, VF = null;
          return EF.AA.length > 1 ? VF = ZF.i.create([EF.main]) : EF.main.empty || (VF = ZF.i.create([ZF.i.cursor(EF.main.head)])), !!VF && (yF(oF(LF, VF)), !0)
        }
      }, {
        key: "Mod-Enter",
        run: KL(!0)
      }, {
        key: "Alt-l",
        mac: "Ctrl-l",
        run: FF => {
          let {
            state: LF,
            dispatch: yF
          } = FF, EF = nL(LF).map((FF => {
            let {
              from: yF,
              to: EF
            } = FF;
            return ZF.i.range(yF, Math.min(EF + 1, LF.doc.length))
          }));
          return yF(LF.update({
            selection: ZF.i.create(EF),
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Mod-i",
        run: FF => {
          let {
            state: LF,
            dispatch: yF
          } = FF, EF = BF(LF.selection, (FF => {
            let yF = (0, uF.qb)(LF),
              EF = yF.resolveStack(FF.from, 1);
            if (FF.empty) {
              let LF = yF.resolveStack(FF.from, -1);
              LF.node.from >= EF.node.from && LF.node.to <= EF.node.to && (EF = LF)
            }
            for (let LF = EF; LF; LF = LF.next) {
              let {
                node: yF
              } = LF;
              if ((yF.from < FF.from && yF.to >= FF.to || yF.to > FF.to && yF.from <= FF.from) && LF.next) return ZF.i.range(yF.to, yF.from)
            }
            return FF
          }));
          return !EF.eq(LF.selection) && (yF(oF(LF, EF)), !0)
        },
        preventDefault: !0
      }, {
        key: "Mod-[",
        run: hL
      }, {
        key: "Mod-]",
        run: mL
      }, {
        key: "Mod-Alt-\\",
        run: FF => {
          let {
            state: LF,
            dispatch: yF
          } = FF;
          if (LF.readOnly) return !1;
          let EF = Object.create(null),
            VF = new uF.g(LF, {
              overrideIndentation: FF => {
                let LF = EF[FF];
                return null == LF ? -1 : LF
              }
            }),
            UF = cL(LF, ((FF, yF, UF) => {
              let ZF = (0, uF.Q)(VF, FF.from);
              if (null == ZF) return;
              /\S/.test(FF.text) || (ZF = 0);
              let pF = /^\s*/.exec(FF.text)[0],
                HF = (0, uF.W)(LF, ZF);
              (pF != HF || UF.from < FF.from + pF.length) && (EF[FF.from] = ZF, yF.push({
                from: FF.from,
                to: FF.from + pF.length,
                insert: HF
              }))
            }));
          return UF.changes.empty || yF(LF.update(UF, {
            userEvent: "indent"
          })), !0
        }
      }, {
        key: "Shift-Mod-k",
        run: FF => {
          if (FF.state.readOnly) return !1;
          let {
            state: LF
          } = FF, yF = LF.changes(nL(LF).map((FF => {
            let {
              from: yF,
              to: EF
            } = FF;
            return yF > 0 ? yF-- : EF < LF.doc.length && EF++, {
              from: yF,
              to: EF
            }
          }))), EF = BF(LF.selection, (LF => {
            let yF;
            if (FF.lineWrapping) {
              let EF = FF.lineBlockAt(LF.head),
                VF = FF.coordsAtPos(LF.head, LF.assoc || 1);
              VF && (yF = EF.bottom + FF.documentTop - VF.bottom + FF.defaultLineHeight / 2)
            }
            return FF.moveVertically(LF, !0, yF)
          })).map(yF);
          return FF.dispatch({
            changes: yF,
            selection: EF,
            scrollIntoView: !0,
            userEvent: "delete.line"
          }), !0
        }
      }, {
        key: "Shift-Mod-\\",
        run: FF => {
          let {
            state: LF,
            dispatch: yF
          } = FF;
          return pL(LF, yF, !1)
        }
      }, {
        key: "Mod-/",
        run: FF => {
          let {
            state: LF
          } = FF, yF = LF.doc.lineAt(LF.selection.main.from), EF = JF(FF.state, yF.from);
          return EF.line ? rF(FF) : !!EF.block && CF(FF)
        }
      }, {
        key: "Alt-A",
        run: AF
      }, {
        key: "Ctrl-m",
        mac: "Shift-Alt-m",
        run: FF => (FF.setTabFocusMode(), !0)
      }].concat([{
        key: "ArrowLeft",
        run: jF,
        shift: NL,
        preventDefault: !0
      }, {
        key: "Mod-ArrowLeft",
        mac: "Alt-ArrowLeft",
        run: FF => xF(FF, !OF(FF)),
        shift: FF => AL(FF, !OF(FF)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowLeft",
        run: FF => sF(FF, (LF => ZL(FF, LF, !OF(FF)))),
        shift: FF => uL(FF, (LF => ZL(FF, LF, !OF(FF)))),
        preventDefault: !0
      }, {
        key: "ArrowRight",
        run: YF,
        shift: rL,
        preventDefault: !0
      }, {
        key: "Mod-ArrowRight",
        mac: "Alt-ArrowRight",
        run: FF => xF(FF, OF(FF)),
        shift: FF => AL(FF, OF(FF)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowRight",
        run: FF => sF(FF, (LF => ZL(FF, LF, OF(FF)))),
        shift: FF => uL(FF, (LF => ZL(FF, LF, OF(FF)))),
        preventDefault: !0
      }, {
        key: "ArrowUp",
        run: FL,
        shift: JL,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowUp",
        run: QL,
        shift: wL
      }, {
        mac: "Ctrl-ArrowUp",
        run: VL,
        shift: bL
      }, {
        key: "ArrowDown",
        run: LL,
        shift: GL,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowDown",
        run: ML,
        shift: aL
      }, {
        mac: "Ctrl-ArrowDown",
        run: UL,
        shift: vL
      }, {
        key: "PageUp",
        run: VL,
        shift: bL
      }, {
        key: "PageDown",
        run: UL,
        shift: vL
      }, {
        key: "Home",
        run: FF => sF(FF, (LF => ZL(FF, LF, !1))),
        shift: FF => uL(FF, (LF => ZL(FF, LF, !1))),
        preventDefault: !0
      }, {
        key: "Mod-Home",
        run: QL,
        shift: wL
      }, {
        key: "End",
        run: FF => sF(FF, (LF => ZL(FF, LF, !0))),
        shift: FF => uL(FF, (LF => ZL(FF, LF, !0))),
        preventDefault: !0
      }, {
        key: "Mod-End",
        run: ML,
        shift: aL
      }, {
        key: "Enter",
        run: WL,
        shift: WL
      }, {
        key: "Mod-a",
        run: FF => {
          let {
            state: LF,
            dispatch: yF
          } = FF;
          return yF(LF.update({
            selection: {
              anchor: 0,
              head: LF.doc.length
            },
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Backspace",
        run: tL,
        shift: tL,
        preventDefault: !0
      }, {
        key: "Delete",
        run: XL,
        preventDefault: !0
      }, {
        key: "Mod-Backspace",
        mac: "Alt-Backspace",
        run: PL,
        preventDefault: !0
      }, {
        key: "Mod-Delete",
        mac: "Alt-Delete",
        run: FF => kL(FF, !0),
        preventDefault: !0
      }, {
        mac: "Mod-Backspace",
        run: FF => qL(FF, (LF => {
          let yF = FF.moveToLineBoundary(LF, !1).head;
          return LF.head > yF ? yF : Math.max(0, LF.head - 1)
        })),
        preventDefault: !0
      }, {
        mac: "Mod-Delete",
        run: FF => qL(FF, (LF => {
          let yF = FF.moveToLineBoundary(LF, !0).head;
          return LF.head < yF ? yF : Math.min(FF.state.doc.length, LF.head + 1)
        })),
        preventDefault: !0
      }].concat([{
        key: "Ctrl-b",
        run: jF,
        shift: NL,
        preventDefault: !0
      }, {
        key: "Ctrl-f",
        run: YF,
        shift: rL
      }, {
        key: "Ctrl-p",
        run: FL,
        shift: JL
      }, {
        key: "Ctrl-n",
        run: LL,
        shift: GL
      }, {
        key: "Ctrl-a",
        run: FF => sF(FF, (LF => ZF.i.cursor(FF.lineBlockAt(LF.head).from, 1))),
        shift: FF => uL(FF, (LF => ZF.i.cursor(FF.lineBlockAt(LF.head).from)))
      }, {
        key: "Ctrl-e",
        run: FF => sF(FF, (LF => ZF.i.cursor(FF.lineBlockAt(LF.head).to, -1))),
        shift: FF => uL(FF, (LF => ZF.i.cursor(FF.lineBlockAt(LF.head).to)))
      }, {
        key: "Ctrl-d",
        run: XL
      }, {
        key: "Ctrl-h",
        run: tL
      }, {
        key: "Ctrl-k",
        run: FF => qL(FF, (LF => {
          let yF = FF.lineBlockAt(LF.head).to;
          return LF.head < yF ? yF : Math.min(FF.state.doc.length, LF.head + 1)
        }))
      }, {
        key: "Ctrl-Alt-h",
        run: PL
      }, {
        key: "Ctrl-o",
        run: FF => {
          let {
            state: LF,
            dispatch: yF
          } = FF;
          if (LF.readOnly) return !1;
          let EF = LF.changeByRange((FF => ({
            changes: {
              from: FF.from,
              to: FF.to,
              insert: ZF.H.of(["", ""])
            },
            range: ZF.i.cursor(FF.from)
          })));
          return yF(LF.update(EF, {
            scrollIntoView: !0,
            userEvent: "input"
          })), !0
        }
      }, {
        key: "Ctrl-t",
        run: FF => {
          let {
            state: LF,
            dispatch: yF
          } = FF;
          if (LF.readOnly) return !1;
          let EF = LF.changeByRange((FF => {
            if (!FF.empty || 0 == FF.from || FF.from == LF.doc.length) return {
              range: FF
            };
            let yF = FF.from,
              EF = LF.doc.lineAt(yF),
              VF = yF == EF.from ? yF - 1 : (0, ZF.Y)(EF.text, yF - EF.from, !1) + EF.from,
              UF = yF == EF.to ? yF + 1 : (0, ZF.Y)(EF.text, yF - EF.from, !0) + EF.from;
            return {
              changes: {
                from: VF,
                to: UF,
                insert: LF.doc.slice(yF, UF).append(LF.doc.slice(VF, yF))
              },
              range: ZF.i.cursor(UF)
            }
          }));
          return !EF.changes.empty && (yF(LF.update(EF, {
            scrollIntoView: !0,
            userEvent: "move.character"
          })), !0)
        }
      }, {
        key: "Ctrl-v",
        run: UL
      }].map((FF => ({
        mac: FF.key,
        run: FF.run,
        shift: FF.shift
      }))))),
      BL = {
        key: "Tab",
        run: mL,
        shift: hL
      };
    var oL = yF(54653),
      sL = yF(54587),
      SL = yF(54658),
      lL = function(FF) {
        void 0 === FF && (FF = {});
        var {
          crosshairCursor: LF = !1
        } = FF, yF = [];
        !1 !== FF.closeBracketsKeymap && (yF = yF.concat(sL.g)), !1 !== FF.defaultKeymap && (yF = yF.concat(zL)), !1 !== FF.searchKeymap && (yF = yF.concat(oL.h)), !1 !== FF.historyKeymap && (yF = yF.concat(zF)), !1 !== FF.foldKeymap && (yF = yF.concat(uF.H)), !1 !== FF.completionKeymap && (yF = yF.concat(sL.r)), !1 !== FF.lintKeymap && (yF = yF.concat(SL.c));
        var EF = [];
        return !1 !== FF.lineNumbers && EF.push((0, pF.U)()), !1 !== FF.highlightActiveLineGutter && EF.push((0, pF.I)()), !1 !== FF.highlightSpecialChars && EF.push((0, pF.N)()), !1 !== FF.history && EF.push(function() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return [aF, wF.of(FF), pF.f.domEventHandlers({
            beforeinput(FF, LF) {
              let yF = "historyUndo" == FF.inputType ? qF : "historyRedo" == FF.inputType ? gF : null;
              return !!yF && (FF.preventDefault(), yF(LF))
            }
          })]
        }()), !1 !== FF.foldGutter && EF.push((0, uF.A)()), !1 !== FF.drawSelection && EF.push((0, pF.x)()), !1 !== FF.dropCursor && EF.push((0, pF.y)()), !1 !== FF.allowMultipleSelections && EF.push(ZF.j.allowMultipleSelections.of(!0)), !1 !== FF.indentOnInput && EF.push((0, uF.U)()), !1 !== FF.syntaxHighlighting && EF.push((0, uF.jb)(uF.u, {
          fallback: !0
        })), !1 !== FF.bracketMatching && EF.push((0, uF.q)()), !1 !== FF.closeBrackets && EF.push((0, sL.k)()), !1 !== FF.autocompletion && EF.push((0, sL.d)()), !1 !== FF.rectangularSelection && EF.push((0, pF.ab)()), !1 !== LF && EF.push((0, pF.t)()), !1 !== FF.highlightActiveLine && EF.push((0, pF.K)()), !1 !== FF.highlightSelectionMatches && EF.push((0, oL.g)()), FF.tabSize && "number" === typeof FF.tabSize && EF.push(uF._.of(" ".repeat(FF.tabSize))), EF.concat([pF.T.of(yF.flat())]).filter(Boolean)
      },
      OL = yF(54633);
    const jL = "#e5c07b",
      YL = "#e06c75",
      xL = "#56b6c2",
      TL = "#ffffff",
      iL = "#abb2bf",
      dL = "#7d8799",
      Fy = "#61afef",
      Ly = "#98c379",
      yy = "#d19a66",
      Ey = "#c678dd",
      Vy = "#21252b",
      Uy = "#2c313a",
      Zy = "#282c34",
      py = "#353a42",
      uy = "#3E4451",
      Hy = "#528bff",
      Ny = pF.f.theme({
        "&": {
          color: iL,
          backgroundColor: Zy
        },
        ".cm-content": {
          caretColor: Hy
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: Hy
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: uy
        },
        ".cm-panels": {
          backgroundColor: Vy,
          color: iL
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
          backgroundColor: Zy,
          color: dL,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: Uy
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#ddd"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: py
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: py,
          borderBottomColor: py
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: Uy,
            color: iL
          }
        }
      }, {
        dark: !0
      }),
      ry = uF.d.define([{
        tag: OL.n.keyword,
        color: Ey
      }, {
        tag: [OL.n.name, OL.n.deleted, OL.n.character, OL.n.propertyName, OL.n.macroName],
        color: YL
      }, {
        tag: [OL.n.function(OL.n.variableName), OL.n.labelName],
        color: Fy
      }, {
        tag: [OL.n.color, OL.n.constant(OL.n.name), OL.n.standard(OL.n.name)],
        color: yy
      }, {
        tag: [OL.n.definition(OL.n.name), OL.n.separator],
        color: iL
      }, {
        tag: [OL.n.typeName, OL.n.className, OL.n.number, OL.n.changed, OL.n.annotation, OL.n.modifier, OL.n.self, OL.n.namespace],
        color: jL
      }, {
        tag: [OL.n.operator, OL.n.operatorKeyword, OL.n.url, OL.n.escape, OL.n.regexp, OL.n.link, OL.n.special(OL.n.string)],
        color: xL
      }, {
        tag: [OL.n.meta, OL.n.comment],
        color: dL
      }, {
        tag: OL.n.strong,
        fontWeight: "bold"
      }, {
        tag: OL.n.emphasis,
        fontStyle: "italic"
      }, {
        tag: OL.n.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: OL.n.link,
        color: dL,
        textDecoration: "underline"
      }, {
        tag: OL.n.heading,
        fontWeight: "bold",
        color: YL
      }, {
        tag: [OL.n.atom, OL.n.bool, OL.n.special(OL.n.variableName)],
        color: yy
      }, {
        tag: [OL.n.processingInstruction, OL.n.string, OL.n.inserted],
        color: Ly
      }, {
        tag: OL.n.invalid,
        color: TL
      }]),
      Ay = [Ny, (0, uF.jb)(ry)];
    var Cy = pF.f.theme({
      "&": {
        backgroundColor: "#fff"
      }
    }, {
      dark: !1
    });
    class Jy {
      constructor(FF, LF) {
        this.timeLeftMS = void 0, this.timeoutMS = void 0, this.isCancelled = !1, this.isTimeExhausted = !1, this.callbacks = [], this.timeLeftMS = LF, this.timeoutMS = LF, this.callbacks.push(FF)
      }
      Kr() {
        if (!this.isCancelled && !this.isTimeExhausted && (this.timeLeftMS--, this.timeLeftMS <= 0)) {
          this.isTimeExhausted = !0;
          var FF = this.callbacks.slice();
          this.callbacks.length = 0, FF.forEach((FF => {
            try {
              FF()
            } catch (LF) {
              console.error("TimeoutLatch callback error:", LF)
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
    class Gy {
      constructor() {
        this.interval = null, this.latches = new Set
      }
      add(FF) {
        this.latches.add(FF), this.start()
      }
      remove(FF) {
        this.latches.delete(FF), 0 === this.latches.size && this.stop()
      }
      start() {
        null === this.interval && (this.interval = setInterval((() => {
          this.latches.forEach((FF => {
            FF.Kr(), FF.isDone && this.remove(FF)
          }))
        }), 1))
      }
      stop() {
        null !== this.interval && (clearInterval(this.interval), this.interval = null)
      }
    }
    var ey = null,
      by = ZF.d.define(),
      vy = [];

    function Qy(FF) {
      var {
        value: LF,
        selection: yF,
        onChange: EF,
        onStatistics: VF,
        onCreateEditor: uF,
        onUpdate: HF,
        extensions: NF = vy,
        autoFocus: rF,
        theme: AF = "light",
        height: CF = null,
        minHeight: JF = null,
        maxHeight: GF = null,
        width: eF = null,
        minWidth: bF = null,
        maxWidth: vF = null,
        placeholder: QF = "",
        editable: MF = !0,
        readOnly: wF = !1,
        indentWithTab: aF = !0,
        basicSetup: RF = !0,
        root: qF,
        initialState: gF
      } = FF, [fF, tF] = (0, UF.useState)(), [XF, kF] = (0, UF.useState)(), [PF, nF] = (0, UF.useState)(), IF = (0, UF.useState)((() => ({
        current: null
      })))[0], DF = (0, UF.useState)((() => ({
        current: null
      })))[0], WF = pF.f.theme({
        "&": {
          height: CF,
          minHeight: JF,
          maxHeight: GF,
          width: eF,
          minWidth: bF,
          maxWidth: vF
        },
        "& .cm-scroller": {
          height: "100% !important"
        }
      }), KF = pF.f.updateListener.of((FF => {
        if (FF.docChanged && "function" === typeof EF && !FF.transactions.some((FF => FF.annotation(by)))) {
          IF.current ? IF.current.reset() : (IF.current = new Jy((() => {
            if (DF.current) {
              var FF = DF.current;
              DF.current = null, FF()
            }
            IF.current = null
          }), 200), ("undefined" === typeof window ? new Gy : (ey || (ey = new Gy), ey)).add(IF.current));
          var LF = FF.state.doc.toString();
          EF(LF, FF)
        }
        VF && VF((FF => ({
          line: FF.state.doc.lineAt(FF.state.selection.main.from),
          lineCount: FF.state.doc.lines,
          lineBreak: FF.state.lineBreak,
          length: FF.state.doc.length,
          readOnly: FF.state.readOnly,
          tabSize: FF.state.tabSize,
          selection: FF.state.selection,
          selectionAsSingle: FF.state.selection.asSingle().main,
          AA: FF.state.selection.AA,
          selectionCode: FF.state.sliceDoc(FF.state.selection.main.from, FF.state.selection.main.to),
          selections: FF.state.selection.AA.map((LF => FF.state.sliceDoc(LF.from, LF.to))),
          selectedText: FF.state.selection.AA.some((FF => !FF.empty))
        }))(FF))
      })), cF = function(FF) {
        void 0 === FF && (FF = {});
        var {
          indentWithTab: LF = !0,
          editable: yF = !0,
          readOnly: EF = !1,
          theme: VF = "light",
          placeholder: UF = "",
          basicSetup: uF = !0
        } = FF, HF = [];
        switch (LF && HF.unshift(pF.T.of([BL])), uF && ("boolean" === typeof uF ? HF.unshift(lL()) : HF.unshift(lL(uF))), UF && HF.unshift((0, pF.Z)(UF)), VF) {
          case "light":
            HF.push(Cy);
            break;
          case "dark":
            HF.push(Ay);
            break;
          case "none":
            break;
          default:
            HF.push(VF)
        }
        return !1 === yF && HF.push(pF.f.editable.of(!1)), EF && HF.push(ZF.j.readOnly.of(!0)), [...HF]
      }({
        theme: AF,
        editable: MF,
        readOnly: wF,
        placeholder: QF,
        indentWithTab: aF,
        basicSetup: RF
      }), mF = [KF, WF, ...cF];
      return HF && "function" === typeof HF && mF.push(pF.f.updateListener.of(HF)), mF = mF.concat(NF), (0, UF.useLayoutEffect)((() => {
        if (fF && !PF) {
          var FF = {
              doc: LF,
              selection: yF,
              extensions: mF
            },
            EF = gF ? ZF.j.fromJSON(gF.json, FF, gF.fields) : ZF.j.create(FF);
          if (nF(EF), !XF) {
            var VF = new pF.f({
              state: EF,
              parent: fF,
              root: qF
            });
            kF(VF), uF && uF(VF, EF)
          }
        }
        return () => {
          XF && (nF(void 0), kF(void 0))
        }
      }), [fF, PF]), (0, UF.useEffect)((() => {
        FF.container && tF(FF.container)
      }), [FF.container]), (0, UF.useEffect)((() => () => {
        XF && (XF.destroy(), kF(void 0)), IF.current && (IF.current.cancel(), IF.current = null)
      }), [XF]), (0, UF.useEffect)((() => {
        rF && XF && XF.focus()
      }), [rF, XF]), (0, UF.useEffect)((() => {
        XF && XF.dispatch({
          effects: ZF.A.reconfigure.of(mF)
        })
      }), [AF, NF, CF, JF, GF, eF, bF, vF, QF, MF, wF, aF, RF, EF, HF]), (0, UF.useEffect)((() => {
        if (void 0 !== LF) {
          var FF = XF ? XF.state.doc.toString() : "";
          if (XF && LF !== FF) {
            var yF = () => {
              XF && LF !== XF.state.doc.toString() && XF.dispatch({
                changes: {
                  from: 0,
                  to: XF.state.doc.toString().length,
                  insert: LF || ""
                },
                annotations: [by.of(!0)]
              })
            };
            IF.current && !IF.current.isDone ? DF.current = yF : yF()
          }
        }
      }), [LF, XF]), {
        state: PF,
        setState: nF,
        view: XF,
        setView: kF,
        container: fF,
        setContainer: tF
      }
    }
    var My = yF(1343),
      wy = ["className", "value", "selection", "extensions", "onChange", "onStatistics", "onCreateEditor", "onUpdate", "autoFocus", "theme", "height", "minHeight", "maxHeight", "width", "minWidth", "maxWidth", "basicSetup", "placeholder", "indentWithTab", "editable", "readOnly", "root", "initialState"],
      ay = (0, UF.forwardRef)(((FF, LF) => {
        var {
          className: yF,
          value: ZF = "",
          selection: pF,
          extensions: uF = [],
          onChange: HF,
          onStatistics: NF,
          onCreateEditor: rF,
          onUpdate: AF,
          autoFocus: CF,
          theme: JF = "light",
          height: GF,
          minHeight: eF,
          maxHeight: bF,
          width: vF,
          minWidth: QF,
          maxWidth: MF,
          basicSetup: wF,
          placeholder: aF,
          indentWithTab: RF,
          editable: qF,
          readOnly: gF,
          root: fF,
          initialState: tF
        } = FF, XF = (0, VF.d)(FF, wy), kF = (0, UF.useRef)(null), {
          state: PF,
          view: nF,
          container: IF,
          setContainer: DF
        } = Qy({
          root: fF,
          value: ZF,
          autoFocus: CF,
          theme: JF,
          height: GF,
          minHeight: eF,
          maxHeight: bF,
          width: vF,
          minWidth: QF,
          maxWidth: MF,
          basicSetup: wF,
          placeholder: aF,
          indentWithTab: RF,
          editable: qF,
          readOnly: gF,
          selection: pF,
          onChange: HF,
          onStatistics: NF,
          onCreateEditor: rF,
          onUpdate: AF,
          extensions: uF,
          initialState: tF
        });
        (0, UF.useImperativeHandle)(LF, (() => ({
          editor: kF.current,
          state: PF,
          view: nF
        })), [kF, IF, PF, nF]);
        var WF = (0, UF.useCallback)((FF => {
          kF.current = FF, DF(FF)
        }), [DF]);
        if ("string" !== typeof ZF) throw new Error("value must be typeof string but got " + typeof ZF);
        var KF = "string" === typeof JF ? "cm-theme-" + JF : "cm-theme";
        return (0, My.jsx)("div", (0, EF.b)({
          ref: WF,
          className: KF + (yF ? " " + yF : "")
        }, XF))
      }));
    ay.displayName = "CodeMirror";
    const Ry = ay
  },
  54610: (FF, LF, yF) => {
    function EF() {
      var FF = arguments[0];
      "string" == typeof FF && (FF = document.createElement(FF));
      var LF = 1,
        yF = arguments[1];
      if (yF && "object" == typeof yF && null == yF.nodeType && !Array.isArray(yF)) {
        for (var EF in yF)
          if (Object.prototype.hasOwnProperty.call(yF, EF)) {
            var UF = yF[EF];
            "string" == typeof UF ? FF.setAttribute(EF, UF) : null != UF && (FF[EF] = UF)
          } LF++
      }
      for (; LF < arguments.length; LF++) VF(FF, arguments[LF]);
      return FF
    }

    function VF(FF, LF) {
      if ("string" == typeof LF) FF.appendChild(document.createTextNode(LF));
      else if (null == LF);
      else if (null != LF.nodeType) FF.appendChild(LF);
      else {
        if (!Array.isArray(LF)) throw new RangeError("Unsupported child node: " + LF);
        for (var yF = 0; yF < LF.length; yF++) VF(FF, LF[yF])
      }
    }
    yF.d(LF, {
      b: () => EF
    })
  },
  54607: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => ZF
    });
    const EF = "undefined" == typeof Symbol ? "__\u037c" : Symbol.for("\u037c"),
      VF = "undefined" == typeof Symbol ? "__styleSet" + Math.floor(1e8 * Math.random()) : Symbol("styleSet"),
      UF = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : {};
    class ZF {
      constructor(FF, LF) {
        this.rules = [];
        let {
          finish: yF
        } = LF || {};

        function EF(FF) {
          return /^@/.test(FF) ? [FF] : FF.split(/,\s*/)
        }

        function VF(FF, LF, UF, ZF) {
          let pF = [],
            uF = /^@(\w+)\b/.exec(FF[0]),
            HF = uF && "keyframes" == uF[1];
          if (uF && null == LF) return UF.push(FF[0] + ";");
          for (let yF in LF) {
            let ZF = LF[yF];
            if (/&/.test(yF)) VF(yF.split(/,\s*/).map((LF => FF.map((FF => LF.replace(/&/, FF))))).reduce(((FF, LF) => FF.concat(LF))), ZF, UF);
            else if (ZF && "object" == typeof ZF) {
              if (!uF) throw new RangeError("The value of a property (" + yF + ") should be a primitive value.");
              VF(EF(yF), ZF, pF, HF)
            } else null != ZF && pF.push(yF.replace(/_.*/, "").replace(/[A-Z]/g, (FF => "-" + FF.toLowerCase())) + ": " + ZF + ";")
          }(pF.length || HF) && UF.push((!yF || uF || ZF ? FF : FF.map(yF)).join(", ") + " {" + pF.join(" ") + "}")
        }
        for (let UF in FF) VF(EF(UF), FF[UF], this.rules)
      }
      getRules() {
        return this.rules.join("\n")
      }
      static newName() {
        let FF = UF[EF] || 1;
        return UF[EF] = FF + 1, "\u037c" + FF.toString(36)
      }
      static mount(FF, LF, yF) {
        let EF = FF[VF],
          UF = yF && yF.nonce;
        EF ? UF && EF.setNonce(UF) : EF = new uF(FF, UF), EF.mount(Array.isArray(LF) ? LF : [LF], FF)
      }
    }
    let pF = new Map;
    class uF {
      constructor(FF, LF) {
        let yF = FF.ownerDocument || FF,
          EF = yF.defaultView;
        if (!FF.head && FF.adoptedStyleSheets && EF.CSSStyleSheet) {
          let LF = pF.get(yF);
          if (LF) return FF[VF] = LF;
          this.sheet = new EF.CSSStyleSheet, pF.set(yF, this)
        } else this.styleTag = yF.createElement("style"), LF && this.styleTag.setAttribute("nonce", LF);
        this.modules = [], FF[VF] = this
      }
      mount(FF, LF) {
        let yF = this.sheet,
          EF = 0,
          VF = 0;
        for (let UF = 0; UF < FF.length; UF++) {
          let LF = FF[UF],
            ZF = this.modules.indexOf(LF);
          if (ZF < VF && ZF > -1 && (this.modules.splice(ZF, 1), VF--, ZF = -1), -1 == ZF) {
            if (this.modules.splice(VF++, 0, LF), yF)
              for (let FF = 0; FF < LF.rules.length; FF++) yF.insertRule(LF.rules[FF], EF++)
          } else {
            for (; VF < ZF;) EF += this.modules[VF++].rules.length;
            EF += LF.rules.length, VF++
          }
        }
        if (yF) LF.adoptedStyleSheets.indexOf(this.sheet) < 0 && (LF.adoptedStyleSheets = [this.sheet, ...LF.adoptedStyleSheets]);
        else {
          let FF = "";
          for (let LF = 0; LF < this.modules.length; LF++) FF += this.modules[LF].getRules() + "\n";
          this.styleTag.textContent = FF;
          let yF = LF.head || LF;
          this.styleTag.parentNode != yF && yF.insertBefore(this.styleTag, yF.firstChild)
        }
      }
      setNonce(FF) {
        this.styleTag && this.styleTag.getAttribute("nonce") != FF && this.styleTag.setAttribute("nonce", FF)
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);