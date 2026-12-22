export const id = 153;
export const ids = [153, 709];
export const modules = {
  10319: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      default: () => Zk
    });
    var Qk = Gk(1976),
      hk = Gk(1913),
      ck = Gk(1424),
      xk = Gk(10326),
      Hk = Gk(10299),
      Jk = Gk(7863),
      dk = Gk(1322);

    function Zk() {
      const {
        t: kk
      } = (0, ck.F)(), mk = (0, Qk.useNavigatePreserveSearch)();
      return (0, Hk.d)(), (0, dk.jsxs)("div", {
        className: "ShaderPackPublishPage AnimFadeIn",
        children: [(0, dk.jsx)("div", {
          className: "ShaderPackPublishBack",
          children: (0, dk.jsx)(hk.b, {
            onClick: () => {
              mk(Jk.W)
            },
            children: kk("shaderPackListing:backToPacks")
          })
        }), (0, dk.jsx)("h1", {
          className: "ShaderPackPublishTitle",
          children: kk("shaderPackListing:publishTitle")
        }), (0, dk.jsx)(xk.ShaderPackPublishForm, {
          existing: null,
          onPublished: kk => {
            mk((0, Jk.$)(kk.packId), {
              replace: !0
            })
          }
        })]
      })
    }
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
  8002: (kk, mk, Gk) => {
    var Qk = Gk(8008);

    function hk() {}

    function ck() {}
    ck.resetWarningCache = hk, kk.exports = function() {
      function kk(kk, mk, Gk, hk, ck, xk) {
        if (xk !== Qk) {
          var Hk = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw Hk.name = "Invariant Violation", Hk
        }
      }

      function mk() {
        return kk
      }
      kk.isRequired = kk;
      var Gk = {
        array: kk,
        bigint: kk,
        bool: kk,
        func: kk,
        number: kk,
        object: kk,
        string: kk,
        symbol: kk,
        any: kk,
        arrayOf: mk,
        element: kk,
        elementType: kk,
        instanceOf: mk,
        node: kk,
        objectOf: mk,
        oneOf: mk,
        oneOfType: mk,
        shape: mk,
        exact: mk,
        checkPropTypes: ck,
        resetWarningCache: hk
      };
      return Gk.PropTypes = Gk, Gk
    }
  },
  7997: (kk, mk, Gk) => {
    kk.exports = Gk(8002)()
  },
  8008: kk => {
    kk.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);