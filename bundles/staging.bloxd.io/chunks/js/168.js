/*! For license information please see damc28.168.d93da6d5.chunk.js.LICENSE.txt */
export const id = 168;
export const ids = [168];
export const modules = {
  10130: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      Graph: () => kw,
      debug: () => ax,
      default: () => jx,
      graphlib: () => ow,
      layout: () => tx,
      util: () => Ax,
      version: () => vd
    });
    var sw = Object.defineProperty,
      Kw = (ww, dw, xw) => ((ww, dw, xw) => dw in ww ? sw(ww, dw, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: xw
      }) : ww[dw] = xw)(ww, "symbol" != typeof dw ? dw + "" : dw, xw),
      ow = {};
    ((ww, dw) => {
      for (var xw in dw) sw(ww, xw, {
        get: dw[xw],
        enumerable: !0
      })
    })(ow, {
      Graph: () => kw,
      alg: () => Mw
    });
    var vw = Object.defineProperty,
      Ow = (ww, dw) => {
        for (var xw in dw) vw(ww, xw, {
          get: dw[xw],
          enumerable: !0
        })
      },
      Ww = class {
        constructor(ww) {
          this._isDirected = !0, this._isMultigraph = !1, this._isCompound = !1, this._nodes = {}, this._in = {}, this._preds = {}, this._out = {}, this._sucs = {}, this._edgeObjs = {}, this._edgeLabels = {}, this._nodeCount = 0, this._edgeCount = 0, this._defaultNodeLabelFn = () => {}, this._defaultEdgeLabelFn = () => {}, ww && (this._isDirected = !("directed" in ww) || ww.directed, this._isMultigraph = "multigraph" in ww && ww.multigraph, this._isCompound = "compound" in ww && ww.compound), this._isCompound && (this._parent = {}, this._children = {}, this._children["\0"] = {})
        }
        isDirected() {
          return this._isDirected
        }
        isMultigraph() {
          return this._isMultigraph
        }
        isCompound() {
          return this._isCompound
        }
        setGraph(ww) {
          return this._label = ww, this
        }
        graph() {
          return this._label
        }
        setDefaultNodeLabel(ww) {
          return this._defaultNodeLabelFn = "function" != typeof ww ? () => ww : ww, this
        }
        nodeCount() {
          return this._nodeCount
        }
        nodes() {
          return Object.keys(this._nodes)
        }
        sources() {
          return this.nodes().filter((ww => 0 === Object.keys(this._in[ww]).length))
        }
        sinks() {
          return this.nodes().filter((ww => 0 === Object.keys(this._out[ww]).length))
        }
        setNodes(ww, dw) {
          return ww.forEach((ww => {
            void 0 !== dw ? this.setNode(ww, dw) : this.setNode(ww)
          })), this
        }
        setNode(ww, dw) {
          return ww in this._nodes ? (arguments.length > 1 && (this._nodes[ww] = dw), this) : (this._nodes[ww] = arguments.length > 1 ? dw : this._defaultNodeLabelFn(ww), this._isCompound && (this._parent[ww] = "\0", this._children[ww] = {}, this._children["\0"][ww] = !0), this._in[ww] = {}, this._preds[ww] = {}, this._out[ww] = {}, this._sucs[ww] = {}, ++this._nodeCount, this)
        }
        node(ww) {
          return this._nodes[ww]
        }
        hasNode(ww) {
          return ww in this._nodes
        }
        removeNode(ww) {
          if (ww in this._nodes) {
            let dw = ww => this.removeEdge(this._edgeObjs[ww]);
            delete this._nodes[ww], this._isCompound && (this._removeFromParentsChildList(ww), delete this._parent[ww], this.children(ww).forEach((ww => {
              this.setParent(ww)
            })), delete this._children[ww]), Object.keys(this._in[ww]).forEach(dw), delete this._in[ww], delete this._preds[ww], Object.keys(this._out[ww]).forEach(dw), delete this._out[ww], delete this._sucs[ww], --this._nodeCount
          }
          return this
        }
        setParent(ww, dw) {
          if (!this._isCompound) throw new Error("Cannot set parent in a non-compound graph");
          if (void 0 === dw) dw = "\0";
          else {
            for (let xw = dw += ""; void 0 !== xw; xw = this.parent(xw))
              if (xw === ww) throw new Error("Setting " + dw + " as parent of " + ww + " would create a cycle");
            this.setNode(dw)
          }
          return this.setNode(ww), this._removeFromParentsChildList(ww), this._parent[ww] = dw, this._children[dw][ww] = !0, this
        }
        parent(ww) {
          if (this._isCompound) {
            let dw = this._parent[ww];
            if ("\0" !== dw) return dw
          }
        }
        children() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "\0";
          if (this._isCompound) {
            let dw = this._children[ww];
            if (dw) return Object.keys(dw)
          } else {
            if ("\0" === ww) return this.nodes();
            if (this.hasNode(ww)) return []
          }
          return []
        }
        predecessors(ww) {
          let dw = this._preds[ww];
          if (dw) return Object.keys(dw)
        }
        successors(ww) {
          let dw = this._sucs[ww];
          if (dw) return Object.keys(dw)
        }
        neighbors(ww) {
          let dw = this.predecessors(ww);
          if (dw) {
            let xw = new Set(dw),
              sw = this.successors(ww);
            if (sw)
              for (let ww of sw) xw.add(ww);
            return Array.from(xw.values())
          }
        }
        isLeaf(ww) {
          var dw;
          let xw;
          return xw = this.isDirected() ? this.successors(ww) : this.neighbors(ww), 0 === (null != (dw = null == xw ? void 0 : xw.length) ? dw : 0)
        }
        filterNodes(ww) {
          let dw = new this.constructor({
            directed: this._isDirected,
            multigraph: this._isMultigraph,
            compound: this._isCompound
          });
          dw.setGraph(this.graph()), Object.entries(this._nodes).forEach((xw => {
            let [sw, Kw] = xw;
            ww(sw) && dw.setNode(sw, Kw)
          })), Object.values(this._edgeObjs).forEach((ww => {
            dw.hasNode(ww.v) && dw.hasNode(ww.w) && dw.setEdge(ww, this.edge(ww))
          }));
          let xw = {},
            sw = ww => {
              let Kw = this.parent(ww);
              return !Kw || dw.hasNode(Kw) ? (xw[ww] = Kw, Kw) : Kw in xw ? xw[Kw] : sw(Kw)
            };
          return this._isCompound && dw.nodes().forEach((ww => dw.setParent(ww, sw(ww)))), dw
        }
        setDefaultEdgeLabel(ww) {
          return this._defaultEdgeLabelFn = "function" != typeof ww ? () => ww : ww, this
        }
        edgeCount() {
          return this._edgeCount
        }
        edges() {
          return Object.values(this._edgeObjs)
        }
        setPath(ww, dw) {
          return ww.reduce(((ww, xw) => (void 0 !== dw ? this.setEdge(ww, xw, dw) : this.setEdge(ww, xw), xw))), this
        }
        setEdge(ww, dw, xw, sw) {
          let Kw, ow, vw, Ow, Ww = !1;
          "object" == typeof ww && null !== ww && "v" in ww ? (Kw = ww.v, ow = ww.w, vw = ww.name, 2 === arguments.length && (Ow = dw, Ww = !0)) : (Kw = ww, ow = dw, vw = sw, arguments.length > 2 && (Ow = xw, Ww = !0)), Kw = "" + Kw, ow = "" + ow, void 0 !== vw && (vw = "" + vw);
          let Cw = Hw(this._isDirected, Kw, ow, vw);
          if (Cw in this._edgeLabels) return Ww && (this._edgeLabels[Cw] = Ow), this;
          if (void 0 !== vw && !this._isMultigraph) throw new Error("Cannot set a named edge when isMultigraph = false");
          this.setNode(Kw), this.setNode(ow), this._edgeLabels[Cw] = Ww ? Ow : this._defaultEdgeLabelFn(Kw, ow, vw);
          let bw = function(ww, dw, xw, sw) {
            let Kw = "" + dw,
              ow = "" + xw;
            if (!ww && Kw > ow) {
              let ww = Kw;
              Kw = ow, ow = ww
            }
            let vw = {
              v: Kw,
              w: ow
            };
            return sw && (vw.name = sw), vw
          }(this._isDirected, Kw, ow, vw);
          return Kw = bw.v, ow = bw.w, Object.freeze(bw), this._edgeObjs[Cw] = bw, Sw(this._preds[ow], Kw), Sw(this._sucs[Kw], ow), this._in[ow][Cw] = bw, this._out[Kw][Cw] = bw, this._edgeCount++, this
        }
        edge(ww, dw, xw) {
          let sw = 1 === arguments.length ? bw(this._isDirected, ww) : Hw(this._isDirected, ww, dw, xw);
          return this._edgeLabels[sw]
        }
        edgeAsObj(ww, dw, xw) {
          let sw = 1 === arguments.length ? this.edge(ww) : this.edge(ww, dw, xw);
          return "object" != typeof sw || null === sw ? {
            label: sw
          } : sw
        }
        hasEdge(ww, dw, xw) {
          return (1 === arguments.length ? bw(this._isDirected, ww) : Hw(this._isDirected, ww, dw, xw)) in this._edgeLabels
        }
        removeEdge(ww, dw, xw) {
          let sw = 1 === arguments.length ? bw(this._isDirected, ww) : Hw(this._isDirected, ww, dw, xw),
            Kw = this._edgeObjs[sw];
          if (Kw) {
            let ww = Kw.v,
              dw = Kw.w;
            delete this._edgeLabels[sw], delete this._edgeObjs[sw], Cw(this._preds[dw], ww), Cw(this._sucs[ww], dw), delete this._in[dw][sw], delete this._out[ww][sw], this._edgeCount--
          }
          return this
        }
        inEdges(ww, dw) {
          return this.isDirected() ? this.filterEdges(this._in[ww], ww, dw) : this.nodeEdges(ww, dw)
        }
        outEdges(ww, dw) {
          return this.isDirected() ? this.filterEdges(this._out[ww], ww, dw) : this.nodeEdges(ww, dw)
        }
        nodeEdges(ww, dw) {
          if (ww in this._nodes) return this.filterEdges({
            ...this._in[ww],
            ...this._out[ww]
          }, ww, dw)
        }
        _removeFromParentsChildList(ww) {
          delete this._children[this._parent[ww]][ww]
        }
        filterEdges(ww, dw, xw) {
          if (!ww) return;
          let sw = Object.values(ww);
          return xw ? sw.filter((ww => ww.v === dw && ww.w === xw || ww.v === xw && ww.w === dw)) : sw
        }
      };

    function Sw(ww, dw) {
      ww[dw] ? ww[dw]++ : ww[dw] = 1
    }

    function Cw(ww, dw) {
      void 0 !== ww[dw] && !--ww[dw] && delete ww[dw]
    }

    function Hw(ww, dw, xw, sw) {
      let Kw = "" + dw,
        ow = "" + xw;
      if (!ww && Kw > ow) {
        let ww = Kw;
        Kw = ow, ow = ww
      }
      return Kw + "\x01" + ow + "\x01" + (void 0 === sw ? "\0" : sw)
    }

    function bw(ww, dw) {
      return Hw(ww, dw.v, dw.w, dw.name)
    }

    function mw(ww) {
      let dw = {
          options: {
            directed: ww.isDirected(),
            multigraph: ww.isMultigraph(),
            compound: ww.isCompound()
          },
          nodes: Dw(ww),
          edges: Yw(ww)
        },
        xw = ww.graph();
      return void 0 !== xw && (dw.value = structuredClone(xw)), dw
    }

    function Dw(ww) {
      return ww.nodes().map((dw => {
        let xw = ww.node(dw),
          sw = ww.parent(dw),
          Kw = {
            v: dw
          };
        return void 0 !== xw && (Kw.value = xw), void 0 !== sw && (Kw.parent = sw), Kw
      }))
    }

    function Yw(ww) {
      return ww.edges().map((dw => {
        let xw = ww.edge(dw),
          sw = {
            v: dw.v,
            w: dw.w
          };
        return void 0 !== dw.name && (sw.name = dw.name), void 0 !== xw && (sw.value = xw), sw
      }))
    }

    function tw(ww) {
      let dw = new Ww(ww.options);
      return void 0 !== ww.value && dw.setGraph(ww.value), ww.nodes.forEach((ww => {
        dw.setNode(ww.v, ww.value), ww.parent && dw.setParent(ww.v, ww.parent)
      })), ww.edges.forEach((ww => {
        dw.setEdge({
          v: ww.v,
          w: ww.w,
          name: ww.name
        }, ww.value)
      })), dw
    }
    Ow({}, {
      read: () => tw,
      write: () => mw
    });
    var Mw = {};
    Ow(Mw, {
      CycleException: () => Uw,
      bellmanFord: () => Vw,
      components: () => Iw,
      dijkstra: () => yw,
      dijkstraAll: () => Ew,
      findCycles: () => Jw,
      floydWarshall: () => Tw,
      isAcyclic: () => aw,
      postorder: () => qw,
      preorder: () => uw,
      prim: () => rw,
      shortestPaths: () => lw,
      tarjan: () => fw,
      topsort: () => iw
    });
    var nw = () => 1;

    function Vw(ww, dw, xw, sw) {
      return function(ww, dw, xw, sw) {
        let Kw, ow = {},
          vw = 0,
          Ow = ww.nodes(),
          Ww = function(ww) {
            let dw = ow[ww.v],
              sw = ow[ww.w];
            if (!dw || !sw) return;
            let vw = xw(ww);
            dw.distance + vw < sw.distance && (ow[ww.w] = {
              distance: dw.distance + vw,
              predecessor: ww.v
            }, Kw = !0)
          },
          Sw = function() {
            Ow.forEach((function(ww) {
              sw(ww).forEach((function(dw) {
                let xw = dw.v === ww ? dw.v : dw.w,
                  sw = xw === dw.v ? dw.w : dw.v;
                Ww({
                  v: xw,
                  w: sw
                })
              }))
            }))
          };
        Ow.forEach((function(ww) {
          let xw = ww === dw ? 0 : Number.POSITIVE_INFINITY;
          ow[ww] = {
            distance: xw,
            predecessor: ""
          }
        }));
        let Cw = Ow.length;
        for (let Hw = 1; Hw < Cw && (Kw = !1, vw++, Sw(), Kw); Hw++);
        if (vw === Cw - 1 && (Kw = !1, Sw(), Kw)) throw new Error("The graph contains a negative weight cycle");
        return ow
      }(ww, String(dw), xw || nw, sw || function(dw) {
        var xw;
        return null != (xw = ww.outEdges(dw)) ? xw : []
      })
    }

    function Iw(ww) {
      let dw, xw = {},
        sw = [];

      function Kw(sw) {
        var ow, vw;
        sw in xw || (xw[sw] = !0, dw.push(sw), null == (ow = ww.successors(sw)) || ow.forEach(Kw), null == (vw = ww.predecessors(sw)) || vw.forEach(Kw))
      }
      return ww.nodes().forEach((function(ww) {
        dw = [], Kw(ww), dw.length && sw.push(dw)
      })), sw
    }
    var Nw = class {
        constructor() {
          this._arr = [], this._keyIndices = {}
        }
        size() {
          return this._arr.length
        }
        keys() {
          return this._arr.map((ww => ww.key))
        }
        has(ww) {
          return ww in this._keyIndices
        }
        priority(ww) {
          let dw = this._keyIndices[ww];
          if (void 0 !== dw) return this._arr[dw].priority
        }
        min() {
          if (0 === this.size()) throw new Error("Queue underflow");
          return this._arr[0].key
        }
        add(ww, dw) {
          let xw = this._keyIndices,
            sw = String(ww);
          if (!(sw in xw)) {
            let ww = this._arr,
              Kw = ww.length;
            return xw[sw] = Kw, ww.push({
              key: sw,
              priority: dw
            }), this._decrease(Kw), !0
          }
          return !1
        }
        removeMin() {
          if (0 === this.size()) throw new Error("Queue underflow");
          this._swap(0, this._arr.length - 1);
          let ww = this._arr.pop();
          return delete this._keyIndices[ww.key], this._heapify(0), ww.key
        }
        decrease(ww, dw) {
          let xw = this._keyIndices[ww];
          if (void 0 === xw) throw new Error(`Key not found: ${ww}`);
          let sw = this._arr[xw].priority;
          if (dw > sw) throw new Error(`New priority is greater than current priority. Key: ${ww} Old: ${sw} New: ${dw}`);
          this._arr[xw].priority = dw, this._decrease(xw)
        }
        _heapify(ww) {
          let dw = this._arr,
            xw = 2 * ww,
            sw = xw + 1,
            Kw = ww;
          xw < dw.length && (Kw = dw[xw].priority < dw[Kw].priority ? xw : Kw, sw < dw.length && (Kw = dw[sw].priority < dw[Kw].priority ? sw : Kw), Kw !== ww && (this._swap(ww, Kw), this._heapify(Kw)))
        }
        _decrease(ww) {
          let dw, xw = this._arr,
            sw = xw[ww].priority;
          for (; 0 !== ww && (dw = ww >> 1, !(xw[dw].priority < sw));) this._swap(ww, dw), ww = dw
        }
        _swap(ww, dw) {
          let xw = this._arr,
            sw = this._keyIndices,
            Kw = xw[ww],
            ow = xw[dw];
          xw[ww] = ow, xw[dw] = Kw, sw[ow.key] = ww, sw[Kw.key] = dw
        }
      },
      Pw = () => 1;

    function yw(ww, dw, xw, sw) {
      return function(ww, dw, xw, sw) {
        let Kw, ow, vw = {},
          Ow = new Nw,
          Ww = function(ww) {
            let dw = ww.v !== Kw ? ww.v : ww.w,
              sw = vw[dw];
            if (!sw) return;
            let Ww = xw(ww),
              Sw = ow.distance + Ww;
            if (Ww < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + ww + " Weight: " + Ww);
            Sw < sw.distance && (sw.distance = Sw, sw.predecessor = Kw, Ow.decrease(dw, Sw))
          };
        for (ww.nodes().forEach((function(ww) {
            let xw = ww === dw ? 0 : Number.POSITIVE_INFINITY;
            vw[ww] = {
              distance: xw,
              predecessor: ""
            }, Ow.add(ww, xw)
          })); Ow.size() > 0;) {
          Kw = Ow.removeMin();
          let ww = vw[Kw];
          if (!ww || ww.distance === Number.POSITIVE_INFINITY) break;
          ow = ww, sw(Kw).forEach(Ww)
        }
        return vw
      }(ww, String(dw), xw || Pw, sw || function(dw) {
        var xw;
        return null != (xw = ww.outEdges(dw)) ? xw : []
      })
    }

    function Ew(ww, dw, xw) {
      return ww.nodes().reduce((function(sw, Kw) {
        return sw[Kw] = yw(ww, Kw, dw, xw), sw
      }), {})
    }

    function fw(ww) {
      let dw = 0,
        xw = [],
        sw = {},
        Kw = [];

      function ow(vw) {
        var Ow;
        let Ww = sw[vw] = {
          onStack: !0,
          lowlink: dw,
          index: dw++
        };
        if (xw.push(vw), null == (Ow = ww.successors(vw)) || Ow.forEach((function(ww) {
            if (ww in sw) {
              let dw = sw[ww];
              null != dw && dw.onStack && (Ww.lowlink = Math.min(Ww.lowlink, dw.index))
            } else {
              ow(ww);
              let dw = sw[ww];
              dw && (Ww.lowlink = Math.min(Ww.lowlink, dw.lowlink))
            }
          })), Ww.lowlink === Ww.index) {
          let ww, dw = [];
          do {
            ww = xw.pop();
            let Kw = sw[ww];
            Kw && (Kw.onStack = !1), dw.push(ww)
          } while (vw !== ww);
          Kw.push(dw)
        }
      }
      return ww.nodes().forEach((function(ww) {
        ww in sw || ow(ww)
      })), Kw
    }

    function Jw(ww) {
      return fw(ww).filter((function(dw) {
        var xw;
        let sw = dw[0];
        return !!sw && (dw.length > 1 || 1 === dw.length && (null != (xw = ww.outEdges(sw, sw)) ? xw : []).length > 0)
      }))
    }
    var pw = () => 1;

    function Tw(ww, dw, xw) {
      return function(ww, dw, xw) {
        let sw = {},
          Kw = ww.nodes();
        return Kw.forEach((function(ww) {
          let ow = {};
          sw[ww] = ow, ow[ww] = {
            distance: 0,
            predecessor: ""
          }, Kw.forEach((function(dw) {
            ww !== dw && (ow[dw] = {
              distance: Number.POSITIVE_INFINITY,
              predecessor: ""
            })
          })), xw(ww).forEach((function(xw) {
            let sw = xw.v === ww ? xw.w : xw.v,
              Kw = dw(xw);
            ow[sw] = {
              distance: Kw,
              predecessor: ww
            }
          }))
        })), Kw.forEach((function(ww) {
          let dw = sw[ww];
          dw && Kw.forEach((function(xw) {
            let ow = sw[xw];
            ow && Kw.forEach((function(xw) {
              let sw = ow[ww],
                Kw = dw[xw],
                vw = ow[xw];
              if (sw && Kw && vw) {
                let ww = sw.distance + Kw.distance;
                ww < vw.distance && (vw.distance = ww, vw.predecessor = Kw.predecessor)
              }
            }))
          }))
        })), sw
      }(ww, dw || pw, xw || function(dw) {
        var xw;
        return null != (xw = ww.outEdges(dw)) ? xw : []
      })
    }
    var Uw = class extends Error {
      constructor(ww) {
        super(ww), this.name = "CycleException"
      }
    };

    function iw(ww) {
      let dw = {},
        xw = {},
        sw = [];
      if (ww.sinks().forEach((function Kw(ow) {
          var vw;
          if (ow in xw) throw new Uw;
          ow in dw || (xw[ow] = !0, dw[ow] = !0, null == (vw = ww.predecessors(ow)) || vw.forEach(Kw), delete xw[ow], sw.push(ow))
        })), Object.keys(dw).length !== ww.nodeCount()) throw new Uw;
      return sw
    }

    function aw(ww) {
      try {
        iw(ww)
      } catch (dw) {
        if (dw instanceof Uw) return !1;
        throw dw
      }
      return !0
    }

    function Aw(ww, dw, xw, sw, Kw) {
      Array.isArray(dw) || (dw = [dw]);
      let ow = dw => {
          var xw;
          return null != (xw = ww.isDirected() ? ww.successors(dw) : ww.neighbors(dw)) ? xw : []
        },
        vw = {};
      return dw.forEach((function(dw) {
        if (!ww.hasNode(dw)) throw new Error("Graph does not have node: " + dw);
        Kw = jw(ww, dw, "post" === xw, vw, ow, sw, Kw)
      })), Kw
    }

    function jw(ww, dw, xw, sw, Kw, ow, vw) {
      return dw in sw || (sw[dw] = !0, xw || (vw = ow(vw, dw)), Kw(dw).forEach((function(dw) {
        vw = jw(ww, dw, xw, sw, Kw, ow, vw)
      })), xw && (vw = ow(vw, dw))), vw
    }

    function hw(ww, dw, xw) {
      return Aw(ww, dw, xw, (function(ww, dw) {
        return ww.push(dw), ww
      }), [])
    }

    function qw(ww, dw) {
      return hw(ww, dw, "post")
    }

    function uw(ww, dw) {
      return hw(ww, dw, "pre")
    }

    function rw(ww, dw) {
      var xw;
      let sw, Kw = new Ww,
        ow = {},
        vw = new Nw;

      function Ow(ww) {
        let xw = ww.v === sw ? ww.w : ww.v,
          Kw = vw.priority(xw);
        if (void 0 !== Kw) {
          let Ow = dw(ww);
          Ow < Kw && (ow[xw] = sw, vw.decrease(xw, Ow))
        }
      }
      if (0 === ww.nodeCount()) return Kw;
      ww.nodes().forEach((function(ww) {
        vw.add(ww, Number.POSITIVE_INFINITY), Kw.setNode(ww)
      }));
      let Sw = ww.nodes()[0];
      void 0 !== Sw && vw.decrease(Sw, 0);
      let Cw = !1;
      for (; vw.size() > 0;) {
        if (sw = vw.removeMin(), sw in ow) Kw.setEdge(sw, ow[sw]);
        else {
          if (Cw) throw new Error("Input graph is not connected: " + ww);
          Cw = !0
        }
        null == (xw = ww.nodeEdges(sw)) || xw.forEach(Ow)
      }
      return Kw
    }

    function lw(ww, dw, xw, sw) {
      return function(ww, dw, xw, sw) {
        if (void 0 === xw) return yw(ww, dw, xw, sw);
        let Kw = !1,
          ow = ww.nodes();
        for (let vw = 0; vw < ow.length; vw++) {
          let Ow = ow[vw];
          if (void 0 === Ow) continue;
          let Ww = sw(Ow);
          for (let ww = 0; ww < Ww.length; ww++) {
            let dw = Ww[ww];
            if (!dw) continue;
            let sw = dw.v === Ow ? dw.v : dw.w;
            xw({
              v: sw,
              w: sw === dw.v ? dw.w : dw.v
            }) < 0 && (Kw = !0)
          }
          if (Kw) return Vw(ww, dw, xw, sw)
        }
        return yw(ww, dw, xw, sw)
      }(ww, dw, xw, null != sw ? sw : dw => {
        var xw;
        return null != (xw = ww.outEdges(dw)) ? xw : []
      })
    }
    var kw = Ww;

    function Qw(ww, dw, xw, sw) {
      let Kw = sw;
      for (; ww.hasNode(Kw);) Kw = wd(sw);
      return xw.dummy = dw, ww.setNode(Kw, xw), Kw
    }

    function Rw(ww) {
      let dw = new kw({
        multigraph: ww.isMultigraph()
      }).setGraph(ww.graph());
      return ww.nodes().forEach((xw => {
        ww.children(xw).length || dw.setNode(xw, ww.node(xw))
      })), ww.edges().forEach((xw => {
        dw.setEdge(xw, ww.edge(xw))
      })), dw
    }

    function zw(ww, dw) {
      let xw, sw, Kw = ww.x,
        ow = ww.y,
        vw = dw.x - Kw,
        Ow = dw.y - ow,
        Ww = ww.width / 2,
        Sw = ww.height / 2;
      if (!vw && !Ow) throw new Error("Not possible to find intersection inside of the rectangle");
      return Math.abs(Ow) * Ww > Math.abs(vw) * Sw ? (Ow < 0 && (Sw = -Sw), xw = Sw * vw / Ow, sw = Sw) : (vw < 0 && (Ww = -Ww), xw = Ww, sw = Ww * Ow / vw), {
        x: Kw + xw,
        y: ow + sw
      }
    }

    function ew(ww) {
      let dw = dd(Xw(ww) + 1).map((() => []));
      return ww.nodes().forEach((xw => {
        let sw = ww.node(xw),
          Kw = sw.rank;
        void 0 !== Kw && (dw[Kw] || (dw[Kw] = []), dw[Kw][sw.order] = xw)
      })), dw
    }

    function Gw(ww, dw, xw, sw) {
      let Kw = {
        width: 0,
        height: 0
      };
      return arguments.length >= 4 && (Kw.rank = xw, Kw.order = sw), Qw(ww, "border", Kw, dw)
    }
    var Fw = 65535;

    function Zw(ww, dw) {
      if (dw.length > Fw) {
        let xw = function(ww) {
          let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Fw,
            xw = [];
          for (let sw = 0; sw < ww.length; sw += dw) {
            let Kw = ww.slice(sw, sw + dw);
            xw.push(Kw)
          }
          return xw
        }(dw);
        return ww(...xw.map((dw => ww(...dw))))
      }
      return ww(...dw)
    }

    function Xw(ww) {
      let dw = ww.nodes().map((dw => {
        let xw = ww.node(dw).rank;
        return void 0 === xw ? Number.MIN_VALUE : xw
      }));
      return Zw(Math.max, dw)
    }

    function Bw(ww, dw) {
      let xw = Date.now();
      try {
        return dw()
      } finally {
        console.log(ww + " time: " + (Date.now() - xw) + "ms")
      }
    }

    function Lw(ww, dw) {
      return dw()
    }
    var gw = 0;

    function wd(ww) {
      return ww + "" + ++gw
    }

    function dd(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      null == dw && (dw = ww, ww = 0);
      let sw = ww => ww < dw;
      xw < 0 && (sw = ww => dw < ww);
      let Kw = [];
      for (let ow = ww; sw(ow); ow += xw) Kw.push(ow);
      return Kw
    }

    function xd(ww, dw) {
      let xw = {};
      for (let sw of dw) void 0 !== ww[sw] && (xw[sw] = ww[sw]);
      return xw
    }

    function sd(ww, dw) {
      let xw;
      return xw = "string" == typeof dw ? ww => ww[dw] : dw, Object.entries(ww).reduce(((ww, dw) => {
        let [sw, Kw] = dw;
        return ww[sw] = xw(Kw, sw), ww
      }), {})
    }
    var Kd = "\0";

    function od(ww, dw, xw) {
      var sw, Kw, ow, vw, Ow, Ww;
      if (!(ww && dw && xw && "edge" === dw.dummy && "edge" === xw.dummy && dw.edgeObj && xw.edgeObj && ww[dw.edgeObj.v] && ww[xw.edgeObj.v] && ww[dw.edgeObj.w] && ww[xw.edgeObj.w])) return 0;
      let Sw = !0;
      dw.edgeObj.w === xw.edgeObj.w && (Sw = !1);
      let Cw = Sw ? null != (Kw = null == (sw = ww[dw.edgeObj.v]) ? void 0 : sw.rank) ? Kw : NaN : null != (vw = null == (ow = ww[dw.edgeObj.w]) ? void 0 : ow.rank) ? vw : NaN,
        Hw = Object.entries(ww).find((ww => {
          var xw, sw;
          return (null == (xw = ww[1].edgeObj) ? void 0 : xw.v) === dw.edgeObj.v && (null == (sw = ww[1].edgeObj) ? void 0 : sw.w) === dw.edgeObj.w && ww[1].rank === Cw
        })),
        bw = Object.entries(ww).find((ww => {
          var dw, sw;
          return (null == (dw = ww[1].edgeObj) ? void 0 : dw.v) === xw.edgeObj.v && (null == (sw = ww[1].edgeObj) ? void 0 : sw.w) === xw.edgeObj.w && ww[1].rank === Cw
        }));
      if (!Hw || !bw) return 0;
      let mw = null != (Ow = Hw[1].order) ? Ow : NaN,
        Dw = null != (Ww = bw[1].order) ? Ww : NaN;
      return isNaN(mw - Dw) ? 0 : mw - Dw
    }
    var vd = "3.1.1";

    function Od(ww) {
      ww._prev._next = ww._next, ww._next._prev = ww._prev, delete ww._next, delete ww._prev
    }

    function Wd(ww, dw) {
      if ("_next" !== ww && "_prev" !== ww) return dw
    }
    var Sd = class {
        constructor() {
          Kw(this, "_sentinel");
          let ww = {};
          ww._next = ww._prev = ww, this._sentinel = ww
        }
        dequeue() {
          let ww = this._sentinel,
            dw = ww._prev;
          if (dw !== ww) return Od(dw), dw
        }
        enqueue(ww) {
          let dw = this._sentinel;
          ww._prev && ww._next && Od(ww), ww._next = dw._next, dw._next._prev = ww, dw._next = ww, ww._prev = dw
        }
        toString() {
          let ww = [],
            dw = this._sentinel,
            xw = dw._prev;
          for (; xw !== dw;) ww.push(JSON.stringify(xw, Wd)), xw = xw._prev;
          return "[" + ww.join(", ") + "]"
        }
      },
      Cd = () => 1;

    function Hd(ww, dw) {
      if (ww.nodeCount() <= 1) return [];
      let xw = function(ww, dw) {
        let xw = new kw,
          sw = 0,
          Kw = 0;
        ww.nodes().forEach((ww => {
          xw.setNode(ww, {
            v: ww,
            in: 0,
            out: 0
          })
        })), ww.edges().forEach((ww => {
          let ow = xw.edge(ww.v, ww.w) || 0,
            vw = dw(ww),
            Ow = ow + vw;
          xw.setEdge(ww.v, ww.w, Ow);
          let Ww = xw.node(ww.v),
            Sw = xw.node(ww.w);
          Kw = Math.max(Kw, Ww.out += vw), sw = Math.max(sw, Sw.in += vw)
        }));
        let ow = function(ww) {
            let dw = [];
            for (let xw = 0; xw < ww; xw++) dw.push(xw);
            return dw
          }(Kw + sw + 3).map((() => new Sd)),
          vw = sw + 1;
        return xw.nodes().forEach((ww => {
          md(ow, vw, xw.node(ww))
        })), {
          graph: xw,
          buckets: ow,
          zeroIdx: vw
        }
      }(ww, dw || Cd);
      return function(ww, dw, xw) {
        var sw;
        let Kw, ow = [],
          vw = dw[dw.length - 1],
          Ow = dw[0];
        for (; ww.nodeCount();) {
          for (; Kw = Ow.dequeue();) bd(ww, dw, xw, Kw);
          for (; Kw = vw.dequeue();) bd(ww, dw, xw, Kw);
          if (ww.nodeCount())
            for (let vw = dw.length - 2; vw > 0; --vw)
              if (Kw = null == (sw = dw[vw]) ? void 0 : sw.dequeue(), Kw) {
                ow = ow.concat(bd(ww, dw, xw, Kw, !0) || []);
                break
              }
        }
        return ow
      }(xw.graph, xw.buckets, xw.zeroIdx).flatMap((dw => ww.outEdges(dw.v, dw.w) || []))
    }

    function bd(ww, dw, xw, sw, Kw) {
      let ow = [],
        vw = Kw ? ow : void 0;
      return (ww.inEdges(sw.v) || []).forEach((sw => {
        let vw = ww.edge(sw),
          Ow = ww.node(sw.v);
        Kw && ow.push({
          v: sw.v,
          w: sw.w
        }), Ow.out -= vw, md(dw, xw, Ow)
      })), (ww.outEdges(sw.v) || []).forEach((sw => {
        let Kw = ww.edge(sw),
          ow = sw.w,
          vw = ww.node(ow);
        vw.in -= Kw, md(dw, xw, vw)
      })), ww.removeNode(sw.v), vw
    }

    function md(ww, dw, xw) {
      var sw, Kw, ow;
      xw.out ? xw.in ? null == (ow = ww[xw.out - xw.in + dw]) || ow.enqueue(xw) : null == (Kw = ww[ww.length - 1]) || Kw.enqueue(xw) : null == (sw = ww[0]) || sw.enqueue(xw)
    }

    function Dd(ww, dw) {
      var xw;
      ("greedy" === ww.graph().acyclicer ? Hd(ww, (xw = ww, ww => xw.edge(ww).weight)) : function(ww, dw) {
        let xw = [],
          sw = {},
          Kw = {};

        function ow(dw) {
          Object.hasOwn(Kw, dw) || (Kw[dw] = !0, sw[dw] = !0, ww.outEdges(dw).forEach((ww => {
            Object.hasOwn(sw, ww.w) ? xw.push(ww) : ow(ww.w)
          })), delete sw[dw])
        }

        function vw(ow) {
          var Ow;
          Object.hasOwn(Kw, ow) || (Kw[ow] = !0, sw[ow] = !0, null == (Ow = ww.outEdges(ow)) || Ow.forEach((Kw => {
            var Ow, Ww;
            Object.hasOwn(sw, Kw.w) || (null == (Ow = dw.node(ow)) ? void 0 : Ow.rank) > (null == (Ww = dw.node(Kw.w)) ? void 0 : Ww.rank) && function(ww, dw, xw) {
              let sw = new Set;

              function Kw(dw) {
                var ow;
                if (ww.sources().includes(dw)) return !0;
                sw.add(dw);
                for (let vw of null != (ow = ww.inEdges(dw)) ? ow : [])
                  if ((vw.v !== xw.v || vw.w !== xw.w) && !sw.has(vw.v) && Kw(vw.v)) return !0;
                return !1
              }
              return Kw(dw)
            }(ww, Kw.w, Kw) ? xw.push(Kw) : vw(Kw.w)
          })), delete sw[ow])
        }
        let Ow = ow;
        return dw && "function" == typeof dw.node && (Ow = vw), ww.sources().forEach(Ow), ww.nodes().forEach(Ow), xw
      }(ww, null != dw ? dw : null)).forEach((dw => {
        let xw = ww.edge(dw);
        ww.removeEdge(dw), xw.forwardName = dw.name, xw.reversed = !0, ww.setEdge(dw.w, dw.v, xw, wd("rev"))
      }))
    }

    function Yd(ww) {
      ww.graph().dummyChains = [], ww.edges().forEach((dw => function(ww, dw) {
        let xw, sw, Kw, ow = dw.v,
          vw = ww.node(ow).rank,
          Ow = dw.w,
          Ww = ww.node(Ow).rank,
          Sw = dw.name,
          Cw = ww.edge(dw),
          Hw = Cw.labelRank;
        if (Ww === vw + 1) return;
        for (ww.removeEdge(dw), Kw = 0, ++vw; vw < Ww; ++Kw, ++vw) Cw.points = [], sw = {
          width: 0,
          height: 0,
          edgeLabel: Cw,
          edgeObj: dw,
          rank: vw
        }, xw = Qw(ww, "edge", sw, "_d"), vw === Hw && (sw.width = Cw.width, sw.height = Cw.height, sw.dummy = "edge-label", sw.labelpos = Cw.labelpos), ww.setEdge(ow, xw, {
          weight: Cw.weight
        }, Sw), 0 === Kw && ww.graph().dummyChains.push(xw), ow = xw;
        ww.setEdge(ow, Ow, {
          weight: Cw.weight
        }, Sw)
      }(ww, dw)))
    }

    function td(ww) {
      let dw = {};
      ww.sources().forEach((function xw(sw) {
        let Kw = ww.node(sw);
        if (Object.hasOwn(dw, sw)) return Kw.rank;
        dw[sw] = !0;
        let ow = ww.outEdges(sw),
          vw = ow ? ow.map((dw => null == dw ? Number.POSITIVE_INFINITY : xw(dw.w) - ww.edge(dw).minlen)) : [],
          Ow = Zw(Math.min, vw);
        return Ow === Number.POSITIVE_INFINITY && (Ow = 0), Kw.rank = Ow
      }))
    }

    function cd(ww, dw) {
      return ww.node(dw.w).rank - ww.node(dw.v).rank - ww.edge(dw).minlen
    }
    var Md = function(ww) {
      let dw = new kw({
          directed: !1
        }),
        xw = ww.nodes();
      if (0 === xw.length) throw new Error("Graph must have at least one node");
      let sw, Kw, ow = xw[0],
        vw = ww.nodeCount();
      for (dw.setNode(ow, {}); nd(dw, ww) < vw && (sw = Vd(dw, ww), sw);) Kw = dw.hasNode(sw.v) ? cd(ww, sw) : -cd(ww, sw), Id(dw, ww, Kw);
      return dw
    };

    function nd(ww, dw) {
      return ww.nodes().forEach((function xw(sw) {
        let Kw = dw.nodeEdges(sw);
        Kw && Kw.forEach((Kw => {
          let ow = Kw.v,
            vw = sw === ow ? Kw.w : ow;
          !ww.hasNode(vw) && !cd(dw, Kw) && (ww.setNode(vw, {}), ww.setEdge(sw, vw, {}), xw(vw))
        }))
      })), ww.nodeCount()
    }

    function Vd(ww, dw) {
      return dw.edges().reduce(((xw, sw) => {
        let Kw = Number.POSITIVE_INFINITY;
        return ww.hasNode(sw.v) !== ww.hasNode(sw.w) && (Kw = cd(dw, sw)), Kw < xw[0] ? [Kw, sw] : xw
      }), [Number.POSITIVE_INFINITY, null])[1]
    }

    function Id(ww, dw, xw) {
      ww.nodes().forEach((ww => dw.node(ww).rank += xw))
    }
    var {
      preorder: Nd,
      postorder: Pd
    } = Mw, yd = Ed;

    function Ed(ww) {
      ww = function(ww) {
        let dw = (new kw).setGraph(ww.graph());
        return ww.nodes().forEach((xw => dw.setNode(xw, ww.node(xw)))), ww.edges().forEach((xw => {
          let sw = dw.edge(xw.v, xw.w) || {
              weight: 0,
              minlen: 1
            },
            Kw = ww.edge(xw);
          dw.setEdge(xw.v, xw.w, {
            weight: sw.weight + Kw.weight,
            minlen: Math.max(sw.minlen, Kw.minlen)
          })
        })), dw
      }(ww), td(ww);
      let dw, xw, sw = Md(ww);
      for (pd(sw), fd(sw, ww); dw = Ud(sw);) xw = Ad(sw, ww, dw), jd(sw, ww, dw, xw)
    }

    function fd(ww, dw) {
      let xw = Pd(ww, ww.nodes());
      xw = xw.slice(0, xw.length - 1), xw.forEach((xw => function(ww, dw, xw) {
        let sw = ww.node(xw).parent,
          Kw = ww.edge(xw, sw);
        Kw.cutvalue = Jd(ww, dw, xw)
      }(ww, dw, xw)))
    }

    function Jd(ww, dw, xw) {
      let sw = ww.node(xw).parent,
        Kw = !0,
        ow = dw.edge(xw, sw),
        vw = 0;
      ow || (Kw = !1, ow = dw.edge(sw, xw)), vw = ow.weight;
      let Ow = dw.nodeEdges(xw);
      return Ow && Ow.forEach((ow => {
        let Ow = ow.v === xw,
          Ww = Ow ? ow.w : ow.v;
        if (Ww !== sw) {
          let sw = Ow === Kw,
            Sw = dw.edge(ow).weight;
          if (vw += sw ? Sw : -Sw, function(ww, dw, xw) {
              return ww.hasEdge(dw, xw)
            }(ww, xw, Ww)) {
            let dw = ww.edge(xw, Ww).cutvalue;
            vw += sw ? -dw : dw
          }
        }
      })), vw
    }

    function pd(ww, dw) {
      arguments.length < 2 && (dw = ww.nodes()[0]), Td(ww, {}, 1, dw)
    }

    function Td(ww, dw, xw, sw, Kw) {
      let ow = xw,
        vw = ww.node(sw);
      dw[sw] = !0;
      let Ow = ww.neighbors(sw);
      return Ow && Ow.forEach((Kw => {
        Object.hasOwn(dw, Kw) || (xw = Td(ww, dw, xw, Kw, sw))
      })), vw.low = ow, vw.lim = xw++, Kw ? vw.parent = Kw : delete vw.parent, xw
    }

    function Ud(ww) {
      return ww.edges().find((dw => ww.edge(dw).cutvalue < 0))
    }

    function Ad(ww, dw, xw) {
      let sw = xw.v,
        Kw = xw.w;
      dw.hasEdge(sw, Kw) || (sw = xw.w, Kw = xw.v);
      let ow = ww.node(sw),
        vw = ww.node(Kw),
        Ow = ow,
        Ww = !1;
      return ow.lim > vw.lim && (Ow = vw, Ww = !0), dw.edges().filter((dw => Ww === hd(ww, ww.node(dw.v), Ow) && Ww !== hd(ww, ww.node(dw.w), Ow))).reduce(((ww, xw) => cd(dw, xw) < cd(dw, ww) ? xw : ww))
    }

    function jd(ww, dw, xw, sw) {
      let Kw = xw.v,
        ow = xw.w;
      ww.removeEdge(Kw, ow), ww.setEdge(sw.v, sw.w, {}), pd(ww), fd(ww, dw),
        function(ww, dw) {
          let xw = ww.nodes().find((dw => !ww.node(dw).parent));
          if (!xw) return;
          let sw = Nd(ww, [xw]);
          sw = sw.slice(1), sw.forEach((xw => {
            let sw = ww.node(xw).parent,
              Kw = dw.edge(xw, sw),
              ow = !1;
            Kw || (Kw = dw.edge(sw, xw), ow = !0), dw.node(xw).rank = dw.node(sw).rank + (ow ? Kw.minlen : -Kw.minlen)
          }))
        }(ww, dw)
    }

    function hd(ww, dw, xw) {
      return xw.low <= dw.lim && dw.lim <= xw.lim
    }
    Ed.initLowLimValues = pd, Ed.initCutValues = fd, Ed.calcCutValue = Jd, Ed.leaveEdge = Ud, Ed.enterEdge = Ad, Ed.exchangeEdges = jd;
    var qd = function(ww) {
      let dw = ww.graph().ranker;
      if ("function" == typeof dw) return dw(ww);
      switch (dw) {
        case "network-simplex":
        default:
          rd(ww);
          break;
        case "tight-tree":
          ! function(ww) {
            td(ww), Md(ww)
          }(ww);
          break;
        case "longest-path":
          ud(ww);
        case "none":
      }
    };
    var ud = td;

    function rd(ww) {
      yd(ww)
    }
    var ld = function(ww) {
      let dw = function(ww) {
          let dw = {},
            xw = 0;

          function sw(Kw) {
            let ow = xw;
            ww.children(Kw).forEach(sw), dw[Kw] = {
              low: ow,
              lim: xw++
            }
          }
          return ww.children(Kd).forEach(sw), dw
        }(ww),
        xw = ww.graph();
      if (!Array.isArray(xw.dummyChains)) return;
      xw.dummyChains.forEach((xw => {
        let sw = ww.node(xw),
          Kw = sw.edgeObj,
          ow = function(ww, dw, xw, sw) {
            let Kw, ow = [],
              vw = [],
              Ow = Math.min(dw[xw].low, dw[sw].low),
              Ww = Math.max(dw[xw].lim, dw[sw].lim);
            Kw = xw;
            do {
              Kw = ww.parent(Kw), ow.push(Kw)
            } while (Kw && (dw[Kw].low > Ow || Ww > dw[Kw].lim));
            let Sw = Kw,
              Cw = sw;
            for (;
              (Cw = ww.parent(Cw)) !== Sw;) vw.push(Cw);
            return {
              path: ow.concat(vw.reverse()),
              lca: Sw
            }
          }(ww, dw, Kw.v, Kw.w),
          vw = ow.path,
          Ow = ow.lca,
          Ww = 0,
          Sw = vw[Ww],
          Cw = !0;
        for (; xw !== Kw.w;) {
          if (sw = ww.node(xw), Cw) {
            for (;
              (Sw = vw[Ww]) !== Ow && ww.node(Sw).maxRank < sw.rank;) Ww++;
            Sw === Ow && (Cw = !1)
          }
          if (!Cw) {
            for (; Ww < vw.length - 1 && ww.node(vw[Ww + 1]).minRank <= sw.rank;) Ww++;
            Sw = vw[Ww]
          }
          void 0 !== Sw && ww.setParent(xw, Sw), xw = ww.successors(xw)[0]
        }
      }))
    };

    function kd(ww) {
      let dw = Qw(ww, "root", {}, "_root"),
        xw = function(ww) {
          let dw = {};

          function xw(sw, Kw) {
            let ow = ww.children(sw);
            ow && ow.length && ow.forEach((ww => xw(ww, Kw + 1))), dw[sw] = Kw
          }
          return ww.children(Kd).forEach((ww => xw(ww, 1))), dw
        }(ww),
        sw = Object.values(xw),
        Kw = Zw(Math.max, sw) - 1,
        ow = 2 * Kw + 1;
      ww.graph().nestingRoot = dw, ww.edges().forEach((dw => ww.edge(dw).minlen *= ow));
      let vw = function(ww) {
        return ww.edges().reduce(((dw, xw) => dw + ww.edge(xw).weight), 0)
      }(ww) + 1;
      ww.children(Kd).forEach((sw => {
        Qd(ww, dw, ow, vw, Kw, xw, sw)
      })), ww.graph().nodeRankFactor = ow
    }

    function Qd(ww, dw, xw, sw, Kw, ow, vw) {
      var Ow;
      let Ww = ww.children(vw);
      if (!Ww.length) return void(vw !== dw && ww.setEdge(dw, vw, {
        weight: 0,
        minlen: xw
      }));
      let Sw = Gw(ww, "_bt"),
        Cw = Gw(ww, "_bb"),
        Hw = ww.node(vw);
      ww.setParent(Sw, vw), Hw.borderTop = Sw, ww.setParent(Cw, vw), Hw.borderBottom = Cw, Ww.forEach((Ow => {
        var Ww;
        Qd(ww, dw, xw, sw, Kw, ow, Ow);
        let Hw = ww.node(Ow),
          bw = Hw.borderTop ? Hw.borderTop : Ow,
          mw = Hw.borderBottom ? Hw.borderBottom : Ow,
          Dw = Hw.borderTop ? sw : 2 * sw,
          Yw = bw !== mw ? 1 : Kw - (null != (Ww = ow[vw]) ? Ww : 0) + 1;
        ww.setEdge(Sw, bw, {
          weight: Dw,
          minlen: Yw,
          nestingEdge: !0
        }), ww.setEdge(mw, Cw, {
          weight: Dw,
          minlen: Yw,
          nestingEdge: !0
        })
      })), ww.parent(vw) || ww.setEdge(dw, Sw, {
        weight: 0,
        minlen: Kw + (null != (Ow = ow[vw]) ? Ow : 0)
      })
    }
    var Rd = function(ww) {
      ww.children(Kd).forEach((function dw(xw) {
        let sw = ww.children(xw),
          Kw = ww.node(xw);
        if (sw.length && sw.forEach(dw), Kw && Object.hasOwn(Kw, "minRank")) {
          Kw.borderLeft = [], Kw.borderRight = [];
          for (let dw = Kw.minRank, sw = Kw.maxRank + 1; dw < sw; ++dw) zd(ww, "borderLeft", "_bl", xw, Kw, dw), zd(ww, "borderRight", "_br", xw, Kw, dw)
        }
      }))
    };

    function zd(ww, dw, xw, sw, Kw, ow) {
      let vw = {
          width: 0,
          height: 0,
          rank: ow,
          borderType: dw
        },
        Ow = Kw[dw][ow - 1],
        Ww = Qw(ww, "border", vw, xw);
      Kw[dw][ow] = Ww, ww.setParent(Ww, sw), Ow && ww.setEdge(Ow, Ww, {
        weight: 1
      })
    }

    function ed(ww) {
      var dw;
      let xw = null == (dw = ww.graph().rankdir) ? void 0 : dw.toLowerCase();
      ("bt" === xw || "rl" === xw) && function(ww) {
        ww.nodes().forEach((dw => Zd(ww.node(dw)))), ww.edges().forEach((dw => {
          var xw;
          let sw = ww.edge(dw);
          null == (xw = sw.points) || xw.forEach(Zd), Object.hasOwn(sw, "y") && Zd(sw)
        }))
      }(ww), ("lr" === xw || "rl" === xw) && (function(ww) {
        ww.nodes().forEach((dw => Xd(ww.node(dw)))), ww.edges().forEach((dw => {
          var xw;
          let sw = ww.edge(dw);
          null == (xw = sw.points) || xw.forEach(Xd), Object.hasOwn(sw, "x") && Xd(sw)
        }))
      }(ww), Gd(ww))
    }

    function Gd(ww) {
      ww.nodes().forEach((dw => Fd(ww.node(dw)))), ww.edges().forEach((dw => Fd(ww.edge(dw))))
    }

    function Fd(ww) {
      let dw = ww.width;
      ww.width = ww.height, ww.height = dw
    }

    function Zd(ww) {
      ww.y = -ww.y
    }

    function Xd(ww) {
      let dw = ww.x;
      ww.x = ww.y, ww.y = dw
    }

    function Bd(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        xw = {},
        sw = ww.nodes().filter((dw => !ww.children(dw).length)),
        Kw = sw.map((dw => ww.node(dw).rank)),
        ow = dd(Zw(Math.max, Kw) + 1).map((() => []));
      return sw.sort(((dw, xw) => ww.node(dw).rank - ww.node(xw).rank)).forEach((function sw(Kw) {
        if (xw[Kw]) return;
        xw[Kw] = !0;
        let vw = ww.node(Kw);
        ow[vw.rank].push(Kw);
        let Ow = ww.successors(Kw);
        Ow && [...Ow].sort(((xw, sw) => function(xw, sw) {
          let Kw = ww.node(xw),
            ow = ww.node(sw);
          return od(dw, Kw, ow)
        }(xw, sw))).forEach(sw)
      })), ow
    }

    function Ld(ww, dw) {
      let xw = 0;
      for (let sw = 1; sw < dw.length; ++sw) xw += gd(ww, dw[sw - 1], dw[sw]);
      return xw
    }

    function gd(ww, dw, xw) {
      let sw = function(ww, dw) {
          return ww.reduce(((ww, xw, sw) => (ww[xw] = dw[sw], ww)), {})
        }(xw, xw.map(((ww, dw) => dw))),
        Kw = dw.flatMap((dw => {
          let xw = ww.outEdges(dw);
          return xw ? xw.map((dw => ({
            pos: sw[dw.w],
            weight: ww.edge(dw).weight
          }))).sort(((ww, dw) => ww.pos - dw.pos)) : []
        })),
        ow = 1;
      for (; ow < xw.length;) ow <<= 1;
      let vw = 2 * ow - 1;
      ow -= 1;
      let Ow = new Array(vw).fill(0),
        Ww = 0;
      return Kw.forEach((ww => {
        let dw = ww.pos + ow;
        Ow[dw] += ww.weight;
        let xw = 0;
        for (; dw > 0;) dw % 2 && (xw += Ow[dw + 1]), dw = dw - 1 >> 1, Ow[dw] += ww.weight;
        Ww += ww.weight * xw
      })), Ww
    }

    function wx(ww, dw) {
      let xw = {};
      return ww.forEach(((ww, dw) => {
          let sw = {
            indegree: 0,
            in: [],
            out: [],
            vs: [ww.v],
            i: dw
          };
          void 0 !== ww.barycenter && (sw.barycenter = ww.barycenter, sw.weight = ww.weight), xw[ww.v] = sw
        })), dw.edges().forEach((ww => {
          let dw = xw[ww.v],
            sw = xw[ww.w];
          void 0 !== dw && void 0 !== sw && (sw.indegree++, dw.out.push(sw))
        })),
        function(ww) {
          let dw = [];

          function xw(ww) {
            return dw => {
              dw.merged || (void 0 === dw.barycenter || void 0 === ww.barycenter || dw.barycenter >= ww.barycenter) && function(ww, dw) {
                let xw = 0,
                  sw = 0;
                ww.weight && (xw += ww.barycenter * ww.weight, sw += ww.weight), dw.weight && (xw += dw.barycenter * dw.weight, sw += dw.weight), ww.vs = dw.vs.concat(ww.vs), ww.barycenter = xw / sw, ww.weight = sw, ww.i = Math.min(dw.i, ww.i), dw.merged = !0
              }(ww, dw)
            }
          }

          function sw(dw) {
            return xw => {
              xw.in.push(dw), 0 === --xw.indegree && ww.push(xw)
            }
          }
          for (; ww.length;) {
            let Kw = ww.pop();
            dw.push(Kw), Kw.in.reverse().forEach(xw(Kw)), Kw.out.forEach(sw(Kw))
          }
          return dw.filter((ww => !ww.merged)).map((ww => xd(ww, ["vs", "i", "barycenter", "weight"])))
        }(Object.values(xw).filter((ww => !ww.indegree)))
    }

    function dx(ww, dw, xw, sw, Kw) {
      let ow = {},
        vw = null,
        Ow = null,
        Ww = Kw;
      "boolean" == typeof dw ? (Ww = dw, ow = {}) : dw && (ow = dw, vw = null != xw ? xw : null, Ow = null != sw ? sw : null);
      let Sw = function(ww, dw) {
          let xw = {
            lhs: [],
            rhs: []
          };
          return ww.forEach((ww => {
            dw(ww) ? xw.lhs.push(ww) : xw.rhs.push(ww)
          })), xw
        }(ww, (ww => Object.hasOwn(ww, "barycenter"))),
        Cw = Sw.lhs,
        Hw = Sw.rhs.sort(((ww, dw) => dw.i - ww.i)),
        bw = [],
        mw = 0,
        Dw = 0,
        Yw = 0;
      Cw.sort(function(ww, dw, xw) {
        return (sw, Kw) => {
          if (sw.barycenter < Kw.barycenter) return -1;
          if (sw.barycenter > Kw.barycenter) return 1;
          if (ww && ("string" == typeof sw.vs[0] || "string" == typeof Kw.vs[0])) {
            let xw = ww.node(sw.vs[0]),
              ow = ww.node(Kw.vs[0]),
              vw = od(dw, xw, ow);
            if (0 !== vw) return vw
          }
          return xw ? Kw.i - sw.i : sw.i - Kw.i
        }
      }(Ow, vw, !!Ww));
      for (let [Mw, nw] of Object.entries(ow)) {
        let ww = Cw.findIndex((ww => ww.vs[0] === Mw));
        Cw.splice(ww + 1, 0, nw)
      }
      Yw = xx(bw, Hw, Yw), Cw.forEach((ww => {
        Yw += ww.vs.length, bw.push(ww.vs), mw += ww.barycenter * ww.weight, Dw += ww.weight, Yw = xx(bw, Hw, Yw)
      }));
      let tw = {
        vs: bw.flat(1)
      };
      return Dw && (tw.barycenter = mw / Dw, tw.weight = Dw), tw
    }

    function xx(ww, dw, xw) {
      let sw;
      for (; dw.length && (sw = dw[dw.length - 1]).i <= xw;) dw.pop(), ww.push(sw.vs), xw++;
      return xw
    }

    function sx(ww, dw, xw, sw, Kw) {
      var ow, vw, Ow, Ww, Sw, Cw, Hw, bw, mw, Dw, Yw;
      let tw = null,
        Mw = Kw;
      "boolean" == typeof sw ? (Mw = sw, tw = null) : void 0 !== sw && (tw = sw);
      let nw = ww.children(dw),
        Vw = ww.node(dw),
        Iw = Vw ? Vw.borderLeft : void 0,
        Nw = Vw ? Vw.borderRight : void 0,
        Pw = {};
      Iw && (nw = nw.filter((ww => ww !== Iw && ww !== Nw)));
      let yw = function(ww) {
        return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : []).map((dw => {
          let xw = ww.inEdges(dw);
          if (!xw || !xw.length) return {
            v: dw
          };
          {
            let sw = xw.reduce(((dw, xw) => {
              let sw = ww.edge(xw),
                Kw = ww.node(xw.v);
              return {
                sum: dw.sum + sw.weight * Kw.order,
                weight: dw.weight + sw.weight
              }
            }), {
              sum: 0,
              weight: 0
            });
            return {
              v: dw,
              barycenter: sw.sum / sw.weight,
              weight: sw.weight
            }
          }
        }))
      }(ww, nw);
      yw.forEach((dw => {
        if (ww.children(dw.v).length) {
          let {
            result: sw
          } = sx(ww, dw.v, xw, tw, Mw);
          Pw[dw.v] = sw, Object.hasOwn(sw, "barycenter") && function(ww, dw) {
            void 0 !== ww.barycenter ? (ww.barycenter = (ww.barycenter * ww.weight + dw.barycenter * dw.weight) / (ww.weight + dw.weight), ww.weight += dw.weight) : (ww.barycenter = dw.barycenter, ww.weight = dw.weight)
          }(dw, sw)
        }
      }));
      let Ew = wx(yw, xw);
      ! function(ww, dw) {
        ww.forEach((ww => {
          ww.vs = ww.vs.flatMap((ww => dw[ww] ? dw[ww].vs : ww))
        }))
      }(Ew, Pw);
      let fw = {},
        Jw = !1;
      for (let Tw = 0; Tw < Ew.length; Tw++)
        for (let dw = Tw + 1; dw < Ew.length; dw++)
          if (Ew[Tw] && Ew[dw] && null != (ow = Ew[Tw]) && ow.barycenter && null != (vw = Ew[dw]) && vw.barycenter && (null == (Ow = Ew[Tw]) ? void 0 : Ow.barycenter) === Ew[dw].barycenter) {
            let xw = null != (Sw = null == (Ww = Ew[Tw]) ? void 0 : Ww.vs[0]) ? Sw : "",
              sw = null != (Hw = null == (Cw = Ew[dw]) ? void 0 : Cw.vs[0]) ? Hw : "",
              Kw = ww.node(xw),
              ow = ww.node(sw);
            if ("edge" === Kw.dummy && "edge" === ow.dummy && (null == (bw = Kw.edgeObj) ? void 0 : bw.v) === (null == (mw = ow.edgeObj) ? void 0 : mw.v) && (null == (Dw = Kw.edgeObj) ? void 0 : Dw.w) === (null == (Yw = ow.edgeObj) ? void 0 : Yw.w)) {
              if (Kw.edgeLabel.reversed) {
                fw[sw] = Ew[Tw], Ew.splice(Tw, 1), Tw--;
                break
              }
              fw[xw] = Ew[dw], Ew.splice(dw, 1), dw--
            } else Jw = !0
          } let pw = dx(Ew, fw, tw, ww, Mw);
      if (Iw && Nw) {
        pw.vs = [Iw, pw.vs, Nw].flat(1);
        let dw = ww.predecessors(Iw);
        if (dw && dw.length) {
          let xw = ww.node(dw[0]),
            sw = ww.predecessors(Nw),
            Kw = ww.node(sw[0]);
          Object.hasOwn(pw, "barycenter") || (pw.barycenter = 0, pw.weight = 0), pw.barycenter = (pw.barycenter * pw.weight + xw.order + Kw.order) / (pw.weight + 2), pw.weight += 2
        }
      }
      return Object.defineProperty(pw, "result", {
        value: pw,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), Object.defineProperty(pw, "usedBias", {
        value: Jw,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), pw
    }

    function Kx(ww, dw, xw, sw) {
      sw || (sw = ww.nodes());
      let Kw = function(ww) {
          let dw;
          for (; ww.hasNode(dw = wd("_root")););
          return dw
        }(ww),
        ow = new kw({
          compound: !0
        }).setGraph({
          root: Kw
        }).setDefaultNodeLabel((dw => ww.node(dw)));
      return sw.forEach((sw => {
        let vw = ww.node(sw),
          Ow = ww.parent(sw);
        if (vw.rank === dw || vw.minRank <= dw && dw <= vw.maxRank) {
          ow.setNode(sw), ow.setParent(sw, Ow || Kw);
          let Ww = ww[xw](sw);
          Ww && Ww.forEach((dw => {
            let xw = dw.v === sw ? dw.w : dw.v,
              Kw = ow.edge(xw, sw),
              vw = void 0 !== Kw ? Kw.weight : 0;
            ow.setEdge(xw, sw, {
              weight: ww.edge(dw).weight + vw
            })
          })), Object.hasOwn(vw, "minRank") && ow.setNode(sw, {
            borderLeft: vw.borderLeft[dw],
            borderRight: vw.borderRight[dw]
          })
        }
      })), ow
    }

    function ox(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      if ("function" == typeof dw.customOrder) return void dw.customOrder(ww, ox);
      let sw = Xw(ww),
        Kw = vx(ww, dd(1, sw + 1), "inEdges"),
        ow = vx(ww, dd(sw - 1, -1, -1), "outEdges"),
        vw = Bd(ww, xw);
      if (Wx(ww, vw), dw.disableOptimalOrderHeuristic) return;
      let Ow, Ww = Number.POSITIVE_INFINITY,
        Sw = dw.constraints || [];
      for (let Cw = 0, Hw = 0; Hw < 4; ++Cw, ++Hw) {
        Ox(Cw % 2 ? Kw : ow, Cw % 4 >= 2, Sw, xw), vw = ew(ww);
        let dw = Ld(ww, vw);
        dw < Ww ? (Hw = 0, Ow = Object.assign({}, vw), Ww = dw) : dw === Ww && (Ow = structuredClone(vw))
      }
      Wx(ww, Ow)
    }

    function vx(ww, dw, xw) {
      let sw = new Map,
        Kw = (ww, dw) => {
          sw.has(ww) || sw.set(ww, []), sw.get(ww).push(dw)
        };
      for (let ow of ww.nodes()) {
        let dw = ww.node(ow);
        if ("number" == typeof dw.rank && Kw(dw.rank, ow), "number" == typeof dw.minRank && "number" == typeof dw.maxRank)
          for (let ww = dw.minRank; ww <= dw.maxRank; ww++) ww !== dw.rank && Kw(ww, ow)
      }
      return dw.map((function(dw) {
        return Kx(ww, dw, xw, sw.get(dw) || [])
      }))
    }

    function Ox(ww, dw, xw, sw) {
      let Kw = !0,
        ow = new kw;
      ww.forEach((function(ww) {
        xw.forEach((ww => ow.setEdge(ww.left, ww.right)));
        let vw = ww.graph().root,
          {
            result: Ow,
            usedBias: Ww
          } = sx(ww, vw, ow, sw, Kw);
        dw && Ww && (Kw = !Kw), Ow.vs.forEach(((dw, xw) => ww.node(dw).order = xw)),
          function(ww, dw, xw) {
            let sw, Kw = {};
            xw.forEach((xw => {
              let ow, vw, Ow = ww.parent(xw);
              for (; Ow;) {
                if (ow = ww.parent(Ow), ow ? (vw = Kw[ow], Kw[ow] = Ow) : (vw = sw, sw = Ow), vw && vw !== Ow) return void dw.setEdge(vw, Ow);
                Ow = ow
              }
            }))
          }(ww, ow, Ow.vs)
      }))
    }

    function Wx(ww, dw) {
      Object.values(dw).forEach((dw => dw.forEach(((dw, xw) => ww.node(dw).order = xw))))
    }

    function Sx(ww, dw, xw) {
      if (dw > xw) {
        let ww = dw;
        dw = xw, xw = ww
      }
      let sw = ww[dw];
      sw || (ww[dw] = sw = {}), sw[xw] = !0
    }

    function Cx(ww, dw, xw) {
      if (dw > xw) {
        let ww = dw;
        dw = xw, xw = ww
      }
      let sw = ww[dw];
      return void 0 !== sw && Object.hasOwn(sw, xw)
    }

    function Hx(ww, dw, xw, sw) {
      let Kw = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        ow = {},
        vw = function(ww, dw, xw, sw) {
          let Kw = new kw,
            ow = ww.graph(),
            vw = function(ww, dw, xw) {
              return (sw, Kw, ow) => {
                let vw, Ow = sw.node(Kw),
                  Ww = sw.node(ow),
                  Sw = 0;
                if (Sw += Ow.width / 2, Object.hasOwn(Ow, "labelpos")) switch (Ow.labelpos.toLowerCase()) {
                  case "l":
                    vw = -Ow.width / 2;
                    break;
                  case "r":
                    vw = Ow.width / 2
                }
                if (vw && (Sw += xw ? vw : -vw), vw = void 0, Sw += (Ow.dummy ? dw : ww) / 2, Sw += (Ww.dummy ? dw : ww) / 2, Sw += Ww.width / 2, Object.hasOwn(Ww, "labelpos")) switch (Ww.labelpos.toLowerCase()) {
                  case "l":
                    vw = Ww.width / 2;
                    break;
                  case "r":
                    vw = -Ww.width / 2
                }
                return vw && (Sw += xw ? vw : -vw), Sw
              }
            }(ow.nodesep, ow.edgesep, sw);
          return dw.forEach((dw => {
            let sw;
            dw.forEach((dw => {
              let ow = xw[dw];
              if (void 0 !== ow) {
                if (Kw.setNode(ow), void 0 !== sw) {
                  let Ow = xw[sw];
                  if (void 0 !== Ow) {
                    let xw = Kw.edge(Ow, ow);
                    Kw.setEdge(Ow, ow, Math.max(vw(ww, dw, sw), xw || 0))
                  }
                }
                sw = dw
              }
            }))
          })), Kw
        }(ww, dw, xw, Kw),
        Ow = Kw ? "borderLeft" : "borderRight";

      function Ww(ww, dw) {
        let xw = vw.nodes().slice(),
          sw = {},
          Kw = xw.pop();
        for (; Kw;) {
          if (sw[Kw]) ww(Kw);
          else {
            sw[Kw] = !0, xw.push(Kw);
            for (let ww of dw(Kw)) xw.push(ww)
          }
          Kw = xw.pop()
        }
      }
      return Ww((function(ww) {
        let dw = vw.inEdges(ww);
        ow[ww] = dw ? dw.reduce(((ww, dw) => {
          var xw;
          let sw = null != (xw = ow[dw.v]) ? xw : 0,
            Kw = vw.edge(dw);
          return Math.max(ww, sw + (void 0 !== Kw ? Kw : 0))
        }), 0) : 0
      }), (function(ww) {
        return vw.predecessors(ww) || []
      })), Ww((function(dw) {
        let xw = vw.outEdges(dw),
          sw = Number.POSITIVE_INFINITY;
        xw && (sw = xw.reduce(((ww, dw) => {
          let xw = ow[dw.w],
            sw = vw.edge(dw);
          return Math.min(ww, (void 0 !== xw ? xw : 0) - (void 0 !== sw ? sw : 0))
        }), Number.POSITIVE_INFINITY));
        let Kw = ww.node(dw);
        sw !== Number.POSITIVE_INFINITY && Kw.borderType !== Ow && (ow[dw] = Math.max(void 0 !== ow[dw] ? ow[dw] : 0, sw))
      }), (function(ww) {
        return vw.successors(ww) || []
      })), Object.keys(sw).forEach((ww => {
        var dw;
        let sw = xw[ww];
        void 0 !== sw && (ow[ww] = null != (dw = ow[sw]) ? dw : 0)
      })), ow
    }

    function bx(ww, dw) {
      let xw, sw = ew(ww),
        Kw = Object.assign(function(ww, dw) {
          let xw = {};
          return dw.length && dw.reduce((function(dw, sw) {
            let Kw = 0,
              ow = 0,
              vw = dw.length,
              Ow = sw[sw.length - 1];
            return sw.forEach(((dw, Ww) => {
              let Sw = function(ww, dw) {
                  if (ww.node(dw).dummy) {
                    let xw = ww.predecessors(dw);
                    if (xw) return xw.find((dw => ww.node(dw).dummy))
                  }
                }(ww, dw),
                Cw = Sw ? ww.node(Sw).order : vw;
              (Sw || dw === Ow) && (sw.slice(ow, Ww + 1).forEach((dw => {
                let sw = ww.predecessors(dw);
                sw && sw.forEach((sw => {
                  let ow = ww.node(sw),
                    vw = ow.order;
                  (vw < Kw || Cw < vw) && (!ow.dummy || !ww.node(dw).dummy) && Sx(xw, sw, dw)
                }))
              })), ow = Ww + 1, Kw = Cw)
            })), sw
          })), xw
        }(ww, sw), function(ww, dw) {
          let xw = {};

          function sw(dw, sw, Kw, ow, vw) {
            dd(sw, Kw).forEach((sw => {
              let Kw = dw[sw];
              if (void 0 !== Kw && ww.node(Kw).dummy) {
                let dw = ww.predecessors(Kw);
                dw && dw.forEach((dw => {
                  if (void 0 === dw) return;
                  let sw = ww.node(dw);
                  sw.dummy && (sw.order < ow || sw.order > vw) && Sx(xw, dw, Kw)
                }))
              }
            }))
          }
          return dw.length && dw.reduce((function(dw, xw) {
            let Kw = -1,
              ow = -1,
              vw = 0;
            return xw.forEach(((Ow, Ww) => {
              if ("border" === ww.node(Ow).dummy) {
                let dw = ww.predecessors(Ow);
                if (dw && dw.length) {
                  let Ow = dw[0];
                  if (void 0 === Ow) return;
                  ow = ww.node(Ow).order, sw(xw, vw, Ww, Kw, ow), vw = Ww, Kw = ow
                }
              }
              sw(xw, vw, xw.length, ow, dw.length)
            })), xw
          })), xw
        }(ww, sw)),
        ow = {};
      ["u", "d"].forEach((vw => {
        xw = "u" === vw ? sw : Object.values(sw).reverse(), ["l", "r"].forEach((sw => {
          "r" === sw && (xw = xw.map((ww => Object.values(ww).reverse())));
          let Ow = function(ww, dw, xw, sw, Kw) {
              let ow = {},
                vw = {},
                Ow = {};
              return dw.forEach((ww => {
                ww.forEach(((ww, dw) => {
                  ow[ww] = ww, vw[ww] = ww, Ow[ww] = dw
                }))
              })), dw.forEach((dw => {
                let Ww = -1,
                  Sw = -1,
                  Cw = !1,
                  Hw = dw,
                  bw = dw.findIndex((dw => (null == Kw ? void 0 : Kw.includes(dw)) || mx(dw, ww, Kw)));
                bw > 0 && (Hw = [dw[bw], ...dw.slice(0, bw), ...dw.slice(bw + 1)], Cw = !0), Hw.forEach((dw => {
                  var Hw;
                  let bw = sw(dw);
                  if (bw && bw.length) {
                    null != Kw && Kw.includes(dw) && (bw = bw.filter((dw => mx(dw, ww, Kw))));
                    let sw = bw.sort(((ww, dw) => {
                        let xw = Ow[ww],
                          sw = Ow[dw];
                        return (void 0 !== xw ? xw : 0) - (void 0 !== sw ? sw : 0)
                      })),
                      mw = (sw.length - 1) / 2;
                    for (let ww = Math.floor(mw), Kw = Math.ceil(mw); ww <= Kw; ++ww) {
                      let Kw = sw[ww];
                      if (void 0 === Kw) continue;
                      let bw = Ow[Kw];
                      if (void 0 !== bw && vw[dw] === dw && Ww < bw && Ow[Kw] !== Sw && !Cx(xw, dw, Kw)) {
                        let ww = ow[Kw];
                        void 0 !== ww && (vw[Kw] = dw, vw[dw] = ow[dw] = ww, Ww = bw, Cw && (Ww = -1, Sw = null != (Hw = Ow[Kw]) ? Hw : -1, Cw = !1))
                      }
                    }
                  }
                }))
              })), {
                root: ow,
                align: vw
              }
            }(ww, xw, Kw, (dw => ("u" === vw ? ww.predecessors(dw) : ww.successors(dw)) || []), dw),
            Ww = Hx(ww, xw, Ow.root, Ow.align, "r" === sw);
          "r" === sw && (Ww = sd(Ww, (ww => -ww))), ow[vw + sw] = Ww
        }))
      }));
      let vw = function(ww, dw) {
        return Object.values(dw).reduce(((dw, xw) => {
          let sw = Number.NEGATIVE_INFINITY,
            Kw = Number.POSITIVE_INFINITY;
          Object.entries(xw).forEach((dw => {
            let [xw, ow] = dw, vw = function(ww, dw) {
              return ww.node(dw).width
            }(ww, xw) / 2;
            sw = Math.max(ow + vw, sw), Kw = Math.min(ow - vw, Kw)
          }));
          let ow = sw - Kw;
          return ow < dw[0] && (dw = [ow, xw]), dw
        }), [Number.POSITIVE_INFINITY, null])[1]
      }(ww, ow);
      return function(ww, dw) {
          let xw = Object.values(dw),
            sw = Zw(Math.min, xw),
            Kw = Zw(Math.max, xw);
          ["u", "d"].forEach((xw => {
            ["l", "r"].forEach((ow => {
              let vw = xw + ow,
                Ow = ww[vw];
              if (!Ow || Ow === dw) return;
              let Ww = Object.values(Ow),
                Sw = sw - Zw(Math.min, Ww);
              "l" !== ow && (Sw = Kw - Zw(Math.max, Ww)), Sw && (ww[vw] = sd(Ow, (ww => ww + Sw)))
            }))
          }))
        }(ow, vw),
        function(ww) {
          let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
            xw = ww.ul;
          return xw ? sd(xw, ((xw, sw) => {
            var Kw, ow;
            if (dw) {
              let xw = dw.toLowerCase(),
                Kw = ww[xw];
              if (Kw && void 0 !== Kw[sw]) return Kw[sw]
            }
            let vw = Object.values(ww).map((ww => {
              let dw = ww[sw];
              return void 0 !== dw ? dw : 0
            })).sort(((ww, dw) => ww - dw));
            return ((null != (Kw = vw[1]) ? Kw : 0) + (null != (ow = vw[2]) ? ow : 0)) / 2
          })) : {}
        }(ow, ww.graph().align)
    }

    function mx(ww, dw, xw) {
      var sw;
      if (!xw) return !1;
      let Kw = null == (sw = dw.node(ww)) ? void 0 : sw.edgeObj;
      if (!Kw || dw.node(ww).edgeLabel.reversed) return !1;
      let ow = xw.indexOf(null == Kw ? void 0 : Kw.v),
        vw = xw.indexOf(null == Kw ? void 0 : Kw.w);
      return -1 !== ow && -1 !== vw && ow === (vw + 1) % xw.length || ow === (vw - 1) % xw.length
    }

    function Dx(ww, dw) {
      (function(ww) {
        let dw = ew(ww),
          xw = ww.graph(),
          sw = xw.ranksep,
          Kw = xw.rankalign,
          ow = 0;
        dw.forEach((dw => {
          let xw = dw.reduce(((dw, xw) => {
            var sw;
            let Kw = null != (sw = ww.node(xw).height) ? sw : 0;
            return dw > Kw ? dw : Kw
          }), 0);
          dw.forEach((dw => {
            let sw = ww.node(dw);
            sw.y = "top" === Kw ? ow + sw.height / 2 : "bottom" === Kw ? ow + xw - sw.height / 2 : ow + xw / 2
          })), ow += xw + sw
        }))
      })(ww = Rw(ww)), Object.entries(bx(ww, dw)).forEach((dw => {
        let [xw, sw] = dw;
        return ww.node(xw).x = sw
      }))
    }
    var Yx = new WeakMap;

    function tx(ww) {
      return Mx(ww, Lw, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}), ww
    }

    function cx(ww, dw, xw) {
      let sw = dw;
      for (; void 0 !== sw;) {
        let dw = ww.parent(sw);
        if (dw === xw) return sw;
        sw = dw
      }
    }

    function Mx(ww, dw, xw) {
      var sw;
      let Kw = ww.nodes().filter((dw => ww.children(dw).length)),
        ow = {};
      Kw.forEach((sw => {
        let Kw = ww.node(sw);
        if (Kw && Kw.rankdir) {
          let vw = new kw({
            multigraph: !0,
            compound: !0
          });
          vw.setGraph({
            rankdir: Kw.rankdir
          });
          let Ow = ww.children(sw);
          Ow.forEach((dw => {
            let xw = {
              ...ww.node(dw)
            };
            vw.setNode(dw, xw);
            let Kw = ww.parent(dw);
            Kw && Kw !== sw && Ow.includes(Kw) && vw.setParent(dw, Kw)
          }));
          let Ww = new Set;
          ww.edges().forEach((dw => {
            let xw = cx(ww, dw.v, sw),
              Kw = cx(ww, dw.w, sw);
            if (xw && Kw && xw !== Kw) {
              let sw = `${xw}\0${Kw}`;
              Ww.has(sw) || (Ww.add(sw), vw.setEdge(xw, Kw, {
                ...ww.edge(dw)
              }))
            }
          })), Mx(vw, dw, xw);
          let Sw = Tx(vw);
          nx(Sw, dw, xw, null), Vx(vw, Sw);
          let Cw = 1 / 0,
            Hw = 1 / 0,
            bw = -1 / 0,
            mw = -1 / 0;
          vw.nodes().forEach((ww => {
            if (ww === sw) return;
            let dw = vw.node(ww);
            dw && "number" == typeof dw.x && "number" == typeof dw.y && "number" == typeof dw.width && "number" == typeof dw.height && (Cw = Math.min(Cw, dw.x - dw.width / 2), bw = Math.max(bw, dw.x + dw.width / 2), Hw = Math.min(Hw, dw.y - dw.height / 2), mw = Math.max(mw, dw.y + dw.height / 2))
          })), (!isFinite(Cw) || !isFinite(Hw) || !isFinite(bw) || !isFinite(mw)) && (Cw = Hw = 0, bw = mw = 0);
          let Dw = bw - Cw,
            Yw = mw - Hw;
          ow[sw] = {
            minX: Cw,
            bd: Hw,
            maxX: bw,
            Dd: mw,
            width: Dw,
            height: Yw,
            offsetX: Cw,
            offsetY: Hw
          }, Kw._dagreClusterSubgraph = vw
        }
      }));
      let vw = [],
        Ow = new Map;
      Kw.forEach((dw => {
        let xw = ww.node(dw);
        xw && xw.rankdir && ow[dw] && Ow.set(dw, (ww.children(dw) || []).filter((ww => ww !== dw)))
      }));
      let Ww = new Set([...Ow.values()].flat()),
        Sw = new Map;
      Ow.forEach(((dw, xw) => {
        Ww.has(xw) || Sw.set(xw, (dw => {
          let xw = [],
            sw = (ww.children(dw) || []).filter((ww => ww !== dw));
          for (; sw.length > 0;) {
            let dw = sw.shift();
            xw.push(dw), (ww.children(dw) || []).filter((ww => ww !== dw)).forEach((ww => sw.push(ww)))
          }
          return xw
        })(xw))
      }));
      let Cw = new Set([...Sw.values()].flat()),
        Hw = ww => {
          for (let [dw, xw] of Sw)
            if (xw.includes(ww)) return dw;
          return ww
        },
        bw = [];
      ww.edges().forEach((dw => {
        (Cw.has(dw.v) || Cw.has(dw.w)) && bw.push({
          edge: dw,
          label: ww.edge(dw)
        })
      }));
      let mw = new Map;
      Cw.forEach((dw => {
        let xw = ww.parent(dw);
        mw.set(dw, "string" == typeof xw ? xw : void 0)
      })), Sw.forEach(((dw, xw) => {
        let sw = ww.node(xw),
          Kw = [];
        dw.forEach((dw => {
          let xw = ww.node(dw);
          xw && (Kw.push({
            id: dw,
            node: xw,
            parent: mw.get(dw)
          }), ww.removeNode(dw))
        }));
        let Ow = bw.filter((ww => {
            let {
              edge: xw
            } = ww;
            return dw.includes(xw.v) || dw.includes(xw.w)
          })),
          Ww = ow[xw];
        sw && (vw.push({
          clusterId: xw,
          subgraph: sw._dagreClusterSubgraph,
          bounds: Ww,
          children: dw,
          removedNodes: Kw,
          removedEdges: Ow
        }), sw.width = Ww.width, sw.height = Ww.height)
      }));
      let Dw = new Set;
      bw.forEach((dw => {
        let {
          edge: xw,
          label: sw
        } = dw, Kw = Hw(xw.v), ow = Hw(xw.w);
        if (Kw !== ow && ww.hasNode(Kw) && ww.hasNode(ow)) {
          let dw = `${Kw}\0${ow}`;
          Dw.has(dw) || (Dw.add(dw), ww.setEdge(Kw, ow, {
            ...sw,
            width: 0,
            height: 0
          }))
        }
      }));
      let Yw = Tx(ww),
        tw = nx(Yw, dw, xw, null != (sw = Yx.get(ww)) ? sw : null);
      Yx.set(ww, tw), Vx(ww, Yw), Dw.forEach((dw => {
        let xw = dw.indexOf("\0"),
          sw = dw.slice(0, xw),
          Kw = dw.slice(xw + 1);
        ww.hasEdge(sw, Kw) && ww.removeEdge(sw, Kw)
      })), vw.forEach((dw => {
        let {
          clusterId: xw,
          subgraph: sw,
          bounds: Kw,
          removedNodes: ow,
          removedEdges: vw
        } = dw;
        var Ow, Ww;
        let Sw = ww.node(xw),
          Cw = null != (Ow = null == Sw ? void 0 : Sw.x) ? Ow : 0,
          Hw = null != (Ww = null == Sw ? void 0 : Sw.y) ? Ww : 0,
          bw = (Kw.minX + Kw.maxX) / 2,
          mw = (Kw.bd + Kw.Dd) / 2;
        ow.forEach((dw => {
          let {
            id: xw,
            node: sw,
            parent: Kw
          } = dw;
          ww.setNode(xw, sw), void 0 !== Kw && ww.setParent(xw, Kw)
        })), vw.forEach((dw => {
          let {
            edge: xw,
            label: sw
          } = dw;
          ww.setEdge(xw, sw)
        })), sw.nodes().forEach((dw => {
          if (dw === xw) return;
          let Kw = sw.node(dw),
            ow = ww.node(dw);
          ow && Kw && "number" == typeof Kw.x && "number" == typeof Kw.y && (ow.x = Cw + (Kw.x - bw), ow.y = Hw + (Kw.y - mw))
        })), delete Sw._dagreClusterSubgraph
      })), Kw.forEach((dw => {
        var xw, sw;
        let Kw = ww.node(dw),
          vw = ow[dw];
        if (Kw && Kw.rankdir && Kw._dagreClusterSubgraph && vw) {
          let ow = Kw._dagreClusterSubgraph,
            Ow = null != (xw = Kw.x) ? xw : 0,
            Ww = null != (sw = Kw.y) ? sw : 0,
            Sw = (vw.minX + vw.maxX) / 2,
            Cw = (vw.bd + vw.Dd) / 2;
          ow.nodes().forEach((xw => {
            if (xw === dw) return;
            let sw = ow.node(xw),
              Kw = ww.node(xw);
            if (Kw && sw && "number" == typeof sw.x && "number" == typeof sw.y) {
              let ww = sw.x - Sw,
                dw = sw.y - Cw;
              Kw.x = Ow + ww, Kw.y = Ww + dw
            }
          })), delete Kw._dagreClusterSubgraph
        }
      }))
    }

    function nx(ww, dw, xw) {
      let sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      var Kw, ow;
      let vw = !1 !== (null == xw ? void 0 : xw.useDynamic),
        Ow = vw && null != (Kw = null == sw ? void 0 : sw.graph) ? Kw : null,
        Ww = vw && null != (ow = null == sw ? void 0 : sw.rawNodes) ? ow : null;
      dw("    makeSpaceForEdgeLabels", (() => function(ww) {
        let dw = ww.graph();
        dw.ranksep /= 2, ww.edges().forEach((xw => {
          var sw;
          let Kw = ww.edge(xw);
          Kw.minlen *= 2, "c" !== (null != (sw = Kw.labelpos) ? sw : "r").toLowerCase() && ("TB" === dw.rankdir || "BT" === dw.rankdir ? Kw.width += Kw.labeloffset : Kw.height += Kw.labeloffset)
        }))
      }(ww))), dw("    removeSelfEdges", (() => function(ww) {
        ww.edges().forEach((dw => {
          if (dw.v === dw.w) {
            let xw = ww.node(dw.v);
            xw.selfEdges || (xw.selfEdges = []), xw.selfEdges.push({
              e: dw,
              label: ww.edge(dw)
            }), ww.removeEdge(dw)
          }
        }))
      }(ww))), dw("    acyclic", (() => Dd(ww, Ow))), dw("    nestingGraph.run", (() => kd(ww))), dw("    rank", (() => qd(Rw(ww)))), dw("    injectEdgeLabelProxies", (() => function(ww) {
        ww.edges().forEach((dw => {
          let xw = ww.edge(dw);
          if (xw.width && xw.height) {
            let xw = ww.node(dw.v),
              sw = {
                rank: (ww.node(dw.w).rank - xw.rank) / 2 + xw.rank,
                e: dw
              };
            Qw(ww, "edge-proxy", sw, "_ep")
          }
        }))
      }(ww))), dw("    removeEmptyRanks", (() => function(ww) {
        let dw = ww.nodes().map((dw => ww.node(dw).rank)).filter((ww => void 0 !== ww)),
          xw = Zw(Math.min, dw),
          sw = [];
        ww.nodes().forEach((dw => {
          let Kw = ww.node(dw).rank - xw;
          sw[Kw] || (sw[Kw] = []), sw[Kw].push(dw)
        }));
        let Kw = 0,
          ow = ww.graph().nodeRankFactor;
        Array.from(sw).forEach(((dw, xw) => {
          void 0 === dw && xw % ow !== 0 ? --Kw : void 0 !== dw && Kw && dw.forEach((dw => ww.node(dw).rank += Kw))
        }))
      }(ww))), dw("    nestingGraph.cleanup", (() => function(ww) {
        let dw = ww.graph();
        ww.removeNode(dw.nestingRoot), delete dw.nestingRoot, ww.edges().forEach((dw => {
          ww.edge(dw).nestingEdge && ww.removeEdge(dw)
        }))
      }(ww))), dw("    normalizeRanks", (() => function(ww) {
        let dw = ww.nodes().map((dw => {
            let xw = ww.node(dw).rank;
            return void 0 === xw ? Number.MAX_VALUE : xw
          })),
          xw = Zw(Math.min, dw);
        ww.nodes().forEach((dw => {
          let sw = ww.node(dw);
          Object.hasOwn(sw, "rank") && (sw.rank -= xw)
        }))
      }(ww))), dw("    assignRankMinMax", (() => function(ww) {
        let dw = 0;
        ww.nodes().forEach((xw => {
          let sw = ww.node(xw);
          sw.borderTop && (sw.minRank = ww.node(sw.borderTop).rank, sw.maxRank = ww.node(sw.borderBottom).rank, dw = Math.max(dw, sw.maxRank))
        })), ww.graph().maxRank = dw
      }(ww))), dw("    removeEdgeLabelProxies", (() => function(ww) {
        ww.nodes().forEach((dw => {
          let xw = ww.node(dw);
          if ("edge-proxy" === xw.dummy) {
            let sw = xw;
            ww.edge(sw.e).labelRank = xw.rank, ww.removeNode(dw)
          }
        }))
      }(ww))), dw("    normalize.run", (() => Yd(ww))), dw("    parentDummyChains", (() => ld(ww))), dw("    addBorderSegments", (() => Rd(ww))), dw("    order", (() => ox(ww, xw, Ww))), dw("    insertSelfEdges", (() => function(ww) {
        ew(ww).forEach((dw => {
          let xw = 0;
          dw.forEach(((dw, sw) => {
            let Kw = ww.node(dw);
            "number" != typeof Kw.rank && (Kw.rank = 0), Kw.order = sw + xw, (Kw.selfEdges || []).forEach((dw => {
              Qw(ww, "selfedge", {
                width: dw.label.width,
                height: dw.label.height,
                rank: Kw.rank,
                order: sw + ++xw,
                e: dw.e,
                edgeLabel: dw.label
              }, "_se"), (!Array.isArray(dw.label.points) || 7 !== dw.label.points.length) && (dw.label.points = [{
                x: 0,
                y: -10
              }, {
                x: 0,
                y: -10
              }, {
                x: 0,
                y: 0
              }, {
                x: 0,
                y: 10
              }, {
                x: 0,
                y: 10
              }, {
                x: 0,
                y: 0
              }, {
                x: 0,
                y: 0
              }])
            })), delete Kw.selfEdges
          }))
        }))
      }(ww))), dw("    adjustCoordinateSystem", (() => function(ww) {
        var dw;
        let xw = null == (dw = ww.graph().rankdir) ? void 0 : dw.toLowerCase();
        ("lr" === xw || "rl" === xw) && Gd(ww)
      }(ww))), dw("    position", (() => Dx(ww, xw.corePath))), dw("    positionSelfEdges", (() => function(ww) {
        ww.nodes().forEach((dw => {
          let xw = ww.node(dw),
            sw = ww => "number" == typeof ww && isFinite(ww);
          if ("selfedge" === xw.dummy) {
            let Kw = xw,
              ow = ww.node(Kw.e.v),
              vw = sw(null == ow ? void 0 : ow.x) ? ow.x : 0,
              Ow = sw(null == ow ? void 0 : ow.y) ? ow.y : 0,
              Ww = sw(null == ow ? void 0 : ow.width) ? ow.width : 0,
              Sw = sw(null == ow ? void 0 : ow.height) ? ow.height : 0,
              Cw = sw(xw.x) ? xw.x : vw,
              Hw = sw(xw.y) ? xw.y : Ow,
              bw = Ww / 2,
              mw = Sw / 2;
            Kw.edgeLabel.points = [{
              x: Cw + bw,
              y: Hw - mw
            }, {
              x: Cw + bw,
              y: Hw - mw
            }, {
              x: Cw,
              y: Hw
            }, {
              x: Cw - bw,
              y: Hw + mw
            }, {
              x: Cw - bw,
              y: Hw + mw
            }, {
              x: Cw,
              y: Hw
            }, {
              x: Cw,
              y: Hw
            }], Kw.edgeLabel.x = Cw, Kw.edgeLabel.y = Hw, ww.setEdge(Kw.e, Kw.edgeLabel), ww.removeNode(dw)
          } else xw && Array.isArray(xw.selfEdges) && xw.selfEdges.forEach((ww => {
            if (!Array.isArray(ww.label.points) || 7 !== ww.label.points.length) {
              let dw = sw(xw.x) ? xw.x : 0,
                Kw = sw(xw.y) ? xw.y : 0,
                ow = (sw(xw.width) ? xw.width : 0) / 2,
                vw = (sw(xw.height) ? xw.height : 0) / 2;
              ww.label.points = [{
                x: dw + ow,
                y: Kw - vw
              }, {
                x: dw + ow,
                y: Kw - vw
              }, {
                x: dw,
                y: Kw
              }, {
                x: dw - ow,
                y: Kw + vw
              }, {
                x: dw - ow,
                y: Kw + vw
              }, {
                x: dw,
                y: Kw
              }, {
                x: dw,
                y: Kw
              }]
            }
          }))
        }))
      }(ww)));
      let Sw = JSON.parse(JSON.stringify(ww._nodes));
      return dw("    removeBorderNodes", (() => function(ww) {
        ww.nodes().forEach((dw => {
          if (ww.children(dw).length) {
            let xw = ww.node(dw),
              sw = ww.node(xw.borderTop),
              Kw = ww.node(xw.borderBottom),
              ow = ww.node(xw.borderLeft[xw.borderLeft.length - 1]),
              vw = ww.node(xw.borderRight[xw.borderRight.length - 1]);
            xw.width = Math.abs(vw.x - ow.x), xw.height = Math.abs(Kw.y - sw.y), xw.x = ow.x + xw.width / 2, xw.y = sw.y + xw.height / 2
          }
        })), ww.nodes().forEach((dw => {
          "border" === ww.node(dw).dummy && ww.removeNode(dw)
        }))
      }(ww))), dw("    normalize.undo", (() => function(ww) {
        ww.graph().dummyChains.forEach((dw => {
          let xw, sw = ww.node(dw),
            Kw = sw.edgeLabel;
          for (ww.setEdge(sw.edgeObj, Kw); sw.dummy;) xw = ww.successors(dw)[0], ww.removeNode(dw), Kw.points.push({
            x: sw.x,
            y: sw.y
          }), "edge-label" === sw.dummy && (Kw.x = sw.x, Kw.y = sw.y, Kw.width = sw.width, Kw.height = sw.height), dw = xw, sw = ww.node(dw)
        }))
      }(ww))), dw("    fixupEdgeLabelCoords", (() => function(ww) {
        ww.edges().forEach((dw => {
          let xw = ww.edge(dw);
          if (Object.hasOwn(xw, "x")) switch (("l" === xw.labelpos || "r" === xw.labelpos) && (xw.width -= xw.labeloffset), xw.labelpos) {
            case "l":
              xw.x -= xw.width / 2 + xw.labeloffset;
              break;
            case "r":
              xw.x += xw.width / 2 + xw.labeloffset
          }
        }))
      }(ww))), dw("    undoCoordinateSystem", (() => ed(ww))), dw("    translateGraph", (() => function(ww) {
        let dw = Number.POSITIVE_INFINITY,
          xw = 0,
          sw = Number.POSITIVE_INFINITY,
          Kw = 0,
          ow = ww.graph(),
          vw = ow.marginx || 0,
          Ow = ow.marginy || 0;

        function Ww(ww) {
          let ow = ww.x,
            vw = ww.y,
            Ow = ww.width,
            Ww = ww.height;
          dw = Math.min(dw, ow - Ow / 2), xw = Math.max(xw, ow + Ow / 2), sw = Math.min(sw, vw - Ww / 2), Kw = Math.max(Kw, vw + Ww / 2)
        }
        ww.nodes().forEach((dw => Ww(ww.node(dw)))), ww.edges().forEach((dw => {
          let xw = ww.edge(dw);
          Object.hasOwn(xw, "x") && Ww(xw)
        })), dw -= vw, sw -= Ow, ww.nodes().forEach((xw => {
          let Kw = ww.node(xw);
          Kw.x -= dw, Kw.y -= sw
        })), ww.edges().forEach((xw => {
          let Kw = ww.edge(xw);
          Kw.points.forEach((ww => {
            ww.x -= dw, ww.y -= sw
          })), Object.hasOwn(Kw, "x") && (Kw.x -= dw), Object.hasOwn(Kw, "y") && (Kw.y -= sw)
        })), ow.width = xw - dw + vw, ow.height = Kw - sw + Ow
      }(ww))), dw("    assignNodeIntersects", (() => function(ww) {
        ww.edges().forEach((dw => {
          if (dw.v === dw.w) return;
          let xw, sw, Kw = ww.edge(dw),
            ow = ww.node(dw.v),
            vw = ww.node(dw.w);
          Kw.points ? (xw = Kw.points[0], sw = Kw.points[Kw.points.length - 1]) : (Kw.points = [], xw = vw, sw = ow), Kw.points.unshift(zw(ow, xw)), Kw.points.push(zw(vw, sw))
        }))
      }(ww))), dw("    reversePoints", (() => function(ww) {
        ww.edges().forEach((dw => {
          let xw = ww.edge(dw);
          xw.reversed && xw.points.reverse()
        }))
      }(ww))), dw("    acyclic.undo", (() => function(ww) {
        ww.edges().forEach((dw => {
          let xw = ww.edge(dw);
          if (xw.reversed) {
            ww.removeEdge(dw);
            let sw = xw.forwardName;
            delete xw.reversed, delete xw.forwardName, ww.setEdge(dw.w, dw.v, xw, sw)
          }
        }))
      }(ww))), {
        graph: ww,
        rawNodes: Sw
      }
    }

    function Vx(ww, dw) {
      ww.nodes().forEach((xw => {
        let sw = ww.node(xw),
          Kw = dw.node(xw);
        sw && (sw.x = Kw.x, sw.y = Kw.y, sw.order = Kw.order, sw.rank = Kw.rank, dw.children(xw).length && (sw.width = Kw.width, sw.height = Kw.height))
      })), ww.edges().forEach((xw => {
        let sw = ww.edge(xw),
          Kw = dw.edge(xw);
        sw.points = Kw.points, Object.hasOwn(Kw, "x") && (sw.x = Kw.x, sw.y = Kw.y)
      })), ww.graph().width = dw.graph().width, ww.graph().height = dw.graph().height
    }
    var Ix = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"],
      Nx = {
        ranksep: 50,
        edgesep: 20,
        nodesep: 50,
        rankdir: "TB",
        rankalign: "center"
      },
      Px = ["acyclicer", "ranker", "rankdir", "align", "rankalign"],
      yx = ["width", "height", "rank"],
      Ex = {
        width: 0,
        height: 0
      },
      fx = ["minlen", "weight", "width", "height", "labeloffset"],
      Jx = {
        minlen: 1,
        weight: 1,
        width: 0,
        height: 0,
        labeloffset: 10,
        labelpos: "r"
      },
      px = ["labelpos"];

    function Tx(ww) {
      let dw = new kw({
          multigraph: !0,
          compound: !0
        }),
        xw = ix(ww.graph());
      return dw.setGraph(Object.assign({}, Nx, Ux(xw, Ix), xd(xw, Px))), ww.nodes().forEach((xw => {
        let sw = Ux(ix(ww.node(xw)), yx);
        Object.keys(Ex).forEach((ww => {
          void 0 === sw[ww] && (sw[ww] = Ex[ww])
        })), dw.setNode(xw, sw);
        let Kw = ww.parent(xw);
        void 0 !== Kw && dw.setParent(xw, Kw)
      })), ww.edges().forEach((xw => {
        let sw = ix(ww.edge(xw));
        dw.setEdge(xw, Object.assign({}, Jx, Ux(sw, fx), xd(sw, px)))
      })), dw
    }

    function Ux(ww, dw) {
      return sd(xd(ww, dw), Number)
    }

    function ix(ww) {
      let dw = {};
      return ww && Object.entries(ww).forEach((ww => {
        let [xw, sw] = ww;
        "string" == typeof xw && (xw = xw.toLowerCase()), dw[xw] = sw
      })), dw
    }

    function ax(ww) {
      let dw = ew(ww),
        xw = new kw({
          compound: !0,
          multigraph: !0
        }).setGraph({});
      return ww.nodes().forEach((dw => {
        xw.setNode(dw, {
          label: dw
        }), xw.setParent(dw, "layer" + ww.node(dw).rank)
      })), ww.edges().forEach((ww => xw.setEdge(ww.v, ww.w, {}, ww.name))), dw.forEach(((ww, dw) => {
        let sw = "layer" + dw;
        xw.setNode(sw, {
          rank: "same"
        }), ww.reduce(((ww, dw) => (xw.setEdge(ww, dw, {
          style: "invis"
        }), dw)))
      })), xw
    }
    var Ax = {
        time: Bw,
        notime: Lw
      },
      jx = {
        graphlib: ow,
        version: vd,
        layout: tx,
        debug: ax,
        util: {
          time: Bw,
          notime: Lw
        }
      }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);