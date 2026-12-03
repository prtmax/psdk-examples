var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var __await = (this && this.__await) || function (v) { return this instanceof __await ? (this.v = v, this) : new __await(v); }
var __asyncGenerator = (this && this.__asyncGenerator) || function (thisArg, _arguments, generator) {
    if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
    var g = generator.apply(thisArg, _arguments || []), i, q = [];
    return i = Object.create((typeof AsyncIterator === "function" ? AsyncIterator : Object).prototype), verb("next"), verb("throw"), verb("return", awaitReturn), i[Symbol.asyncIterator] = function () { return this; }, i;
    function awaitReturn(f) { return function (v) { return Promise.resolve(v).then(f, reject); }; }
    function verb(n, f) { if (g[n]) { i[n] = function (v) { return new Promise(function (a, b) { q.push([n, v, a, b]) > 1 || resume(n, v); }); }; if (f) i[n] = f(i[n]); } }
    function resume(n, v) { try { step(g[n](v)); } catch (e) { settle(q[0][3], e); } }
    function step(r) { r.value instanceof __await ? Promise.resolve(r.value.v).then(fulfill, reject) : settle(q[0][2], r); }
    function fulfill(value) { resume("next", value); }
    function reject(value) { resume("throw", value); }
    function settle(f, v) { if (f(v), q.shift(), q.length) resume(q[0][0], q[0][1]); }
};
var __values = (this && this.__values) || function(o) {
    var s = typeof Symbol === "function" && Symbol.iterator, m = s && o[s], i = 0;
    if (m) return m.call(o);
    if (o && typeof o.length === "number") return {
        next: function () {
            if (o && i >= o.length) o = void 0;
            return { value: o && o[i++], done: !o };
        }
    };
    throw new TypeError(s ? "Object is not iterable." : "Symbol.iterator is not defined.");
};
var __read = (this && this.__read) || function (o, n) {
    var m = typeof Symbol === "function" && o[Symbol.iterator];
    if (!m) return o;
    var i = m.call(o), r, ar = [], e;
    try {
        while ((n === void 0 || n-- > 0) && !(r = i.next()).done) ar.push(r.value);
    }
    catch (error) { e = { error: error }; }
    finally {
        try {
            if (r && !r.done && (m = i["return"])) m.call(i);
        }
        finally { if (e) throw e.error; }
    }
    return ar;
};
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
var Jr = Object.create;
var pe = Object.defineProperty;
var Qr = Object.getOwnPropertyDescriptor;
var Xr = Object.getOwnPropertyNames;
var Kr = Object.getPrototypeOf, Yr = Object.prototype.hasOwnProperty;
var Zr = function (i, e, t) { return e in i ? pe(i, e, { enumerable: !0, configurable: !0, writable: !0, value: t }) : i[e] = t; };
var y = function (i, e) { return function () { return (e || i((e = { exports: {} }).exports, e), e.exports); }; }, ei = function (i, e) { for (var t in e)
    pe(i, t, { get: e[t], enumerable: !0 }); }, Vt = function (i, e, t, r) {
    var e_1, _a;
    if (e && typeof e == "object" || typeof e == "function") {
        var _loop_1 = function (s) {
            !Yr.call(i, s) && s !== t && pe(i, s, { get: function () { return e[s]; }, enumerable: !(r = Qr(e, s)) || r.enumerable });
        };
        try {
            for (var _b = __values(Xr(e)), _c = _b.next(); !_c.done; _c = _b.next()) {
                var s = _c.value;
                _loop_1(s);
            }
        }
        catch (e_1_1) { e_1 = { error: e_1_1 }; }
        finally {
            try {
                if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
            }
            finally { if (e_1) throw e_1.error; }
        }
    }
    return i;
};
var ke = function (i, e, t) { return (t = i != null ? Jr(Kr(i)) : {}, Vt(e || !i || !i.__esModule ? pe(t, "default", { value: i, enumerable: !0 }) : t, i)); }, ti = function (i) { return Vt(pe({}, "__esModule", { value: !0 }), i); };
var u = function (i, e, t) { return Zr(i, typeof e != "symbol" ? e + "" : e, t); };
var Ye = y(function (m) {
    "use strict";
    Object.defineProperty(m, "__esModule", { value: !0 });
    m.CancelledError = m.ErrorCode = m.InternalError = m.IoError = m.BusyError = m.UnsupportedError = m.PacketTooBigError = m.DisconnectedError = m.TimeoutError = m.PermissionError = m.NotFoundError = m.InvalidArgumentError = m.ALLBlueError = void 0;
    m.abortError = $t;
    m.throwIfAborted = ri;
    m.errorFromStatus = si;
    var S = (function (_super) {
        __extends(S, _super);
        function S(t, r) {
            var _newTarget = this.constructor;
            var _this = _super.call(this, r) || this;
            u(_this, "status");
            _this.status = t, _this.name = _newTarget.name;
            return _this;
        }
        return S;
    }(Error));
    m.ALLBlueError = S;
    var Ie = (function (_super) {
        __extends(Ie, _super);
        function Ie(e) {
            return _super.call(this, -1, e) || this;
        }
        return Ie;
    }(S));
    m.InvalidArgumentError = Ie;
    var Ue = (function (_super) {
        __extends(Ue, _super);
        function Ue(e) {
            return _super.call(this, -2, e) || this;
        }
        return Ue;
    }(S));
    m.NotFoundError = Ue;
    var Oe = (function (_super) {
        __extends(Oe, _super);
        function Oe(e) {
            return _super.call(this, -3, e) || this;
        }
        return Oe;
    }(S));
    m.PermissionError = Oe;
    var we = (function (_super) {
        __extends(we, _super);
        function we(e) {
            return _super.call(this, -4, e) || this;
        }
        return we;
    }(S));
    m.TimeoutError = we;
    var je = (function (_super) {
        __extends(je, _super);
        function je(e) {
            return _super.call(this, -5, e) || this;
        }
        return je;
    }(S));
    m.DisconnectedError = je;
    var Te = (function (_super) {
        __extends(Te, _super);
        function Te(e) {
            return _super.call(this, -6, e) || this;
        }
        return Te;
    }(S));
    m.PacketTooBigError = Te;
    var qe = (function (_super) {
        __extends(qe, _super);
        function qe(e) {
            return _super.call(this, -7, e) || this;
        }
        return qe;
    }(S));
    m.UnsupportedError = qe;
    var We = (function (_super) {
        __extends(We, _super);
        function We(e) {
            return _super.call(this, -8, e) || this;
        }
        return We;
    }(S));
    m.BusyError = We;
    var Ne = (function (_super) {
        __extends(Ne, _super);
        function Ne(e) {
            return _super.call(this, -9, e) || this;
        }
        return Ne;
    }(S));
    m.IoError = Ne;
    var xe = (function (_super) {
        __extends(xe, _super);
        function xe(e) {
            return _super.call(this, -10, e) || this;
        }
        return xe;
    }(S));
    m.InternalError = xe;
    m.ErrorCode = { CANCELLED: -11 };
    var ve = (function (_super) {
        __extends(ve, _super);
        function ve(t) {
            if (t === void 0) { t = "Operation cancelled"; }
            var _this = _super.call(this, m.ErrorCode.CANCELLED, t) || this;
            u(_this, "code", m.ErrorCode.CANCELLED);
            return _this;
        }
        return ve;
    }(S));
    m.CancelledError = ve;
    function $t(i) { var e = i == null ? void 0 : i.reason, t = e instanceof Error ? e.message : String(e != null ? e : "Operation cancelled"); if (e instanceof Error && e.name === "TimeoutError")
        return new we(t); var r = new ve(t); return r.name = "AbortError", r.cause = e, r; }
    function ri(i) { if (i != null && i.aborted)
        throw $t(i); }
    var ii = [Ie, Ue, Oe, we, je, Te, qe, We, Ne, xe, ve];
    function si(i, e) { var t = ii[-i - 1]; return t ? new t(e) : new S(i, e); }
});
var Gt = y(function (et) {
    "use strict";
    Object.defineProperty(et, "__esModule", { value: !0 });
    et.abortable = ni;
    var Ze = Ye();
    function ni(i, e, t, r) {
        return __awaiter(this, void 0, void 0, function () {
            var s, n;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if ((0, Ze.throwIfAborted)(i), !i)
                            return [2, e()];
                        n = new Promise(function (o, c) { s = function () { c((0, Ze.abortError)(i)), t == null || t(); }, i.addEventListener("abort", s, { once: !0 }); });
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, , 3, 4]);
                        return [4, Promise.race([n, e().then(function (o) { return __awaiter(_this, void 0, void 0, function () { return __generator(this, function (_a) {
                                    switch (_a.label) {
                                        case 0:
                                            if (!i.aborted) return [3, 2];
                                            return [4, (r == null ? void 0 : r(o))];
                                        case 1: throw _a.sent(), (0, Ze.abortError)(i);
                                        case 2: return [2, o];
                                    }
                                }); }); })])];
                    case 2: return [2, _a.sent()];
                    case 3:
                        i.removeEventListener("abort", s);
                        return [7];
                    case 4: return [2];
                }
            });
        });
    }
});
var Qt = y(function (Jt) {
    "use strict";
    Object.defineProperty(Jt, "__esModule", { value: !0 });
});
var Xt = y(function (Fe) {
    "use strict";
    Object.defineProperty(Fe, "__esModule", { value: !0 });
    Fe.transports = void 0;
    Fe.transports = { all: 0, ble: 1, classic: 2, usb: 3, serial: 4, net: 5 };
});
var Yt = y(function (Kt) {
    "use strict";
    Object.defineProperty(Kt, "__esModule", { value: !0 });
});
var Zt = y(function (ie) {
    "use strict";
    Object.defineProperty(ie, "__esModule", { value: !0 });
    ie.bleProfiles = ie.writeModes = void 0;
    ie.writeModes = { default: 0, "single-packet": 1, chunked: 2, "ivt-ff03": 3, "custom-flow": 1e3 };
    ie.bleProfiles = { auto: 0, "ivt-ff00": 1, "fsc-uart": 2, custom: 1e3 };
});
var er = y(function (se) {
    "use strict";
    Object.defineProperty(se, "__esModule", { value: !0 });
    se.wifiSecurityCodes = void 0;
    se.wifiBandFromFrequencyMhz = oi;
    se.netDevice = ci;
    se.wifiSecurityCodes = { open: 0, wpa2Personal: 1, wpa3Personal: 2, unsupported: 3 };
    function oi(i) { if (i !== void 0) {
        if (i >= 2400 && i <= 2500)
            return "2.4ghz";
        if (i >= 4900 && i <= 5900)
            return "5ghz";
        if (i >= 5925 && i <= 7125)
            return "6ghz";
    } return "unknown"; }
    function ci(i) { var e = i.host, t = i.port, r = i.protocol, s = i.bind, n = s === void 0 ? {} : { bind: s }; return { id: "".concat(r, "://").concat(e.includes(":") ? "[" + e + "]" : e, ":").concat(t), name: i.serviceInstanceName || i.hostname || null, transport: "net", detail: i, toEndpoint: function () { return r === "tcp" ? __assign({ transport: "net", protocol: r, host: e, port: t }, n) : __assign({ transport: "net", protocol: r, remoteHost: e, remotePort: t }, n); } }; }
});
var D = y(function (A) {
    "use strict";
    var ai = A && A.__createBinding || (Object.create ? function (i, e, t, r) { r === void 0 && (r = t); var s = Object.getOwnPropertyDescriptor(e, t); (!s || ("get" in s ? !e.__esModule : s.writable || s.configurable)) && (s = { enumerable: !0, get: function () { return e[t]; } }), Object.defineProperty(i, r, s); } : function (i, e, t, r) { r === void 0 && (r = t), i[r] = e[t]; }), V = A && A.__exportStar || function (i, e) { for (var t in i)
        t !== "default" && !Object.prototype.hasOwnProperty.call(e, t) && ai(e, i, t); };
    Object.defineProperty(A, "__esModule", { value: !0 });
    V(Gt(), A);
    V(Qt(), A);
    V(Xt(), A);
    V(Yt(), A);
    V(Ye(), A);
    V(Zt(), A);
    V(er(), A);
});
var $ = y(function (W) {
    "use strict";
    Object.defineProperty(W, "__esModule", { value: !0 });
    W.DeviceUnavailableError = W.PermissionDeniedError = void 0;
    W.netError = ui;
    W.invoke = di;
    var U = D(), Re = (function (_super) {
        __extends(Re, _super);
        function Re() {
            return _super !== null && _super.apply(this, arguments) || this;
        }
        return Re;
    }(U.PermissionError));
    W.PermissionDeniedError = Re;
    var ze = (function (_super) {
        __extends(ze, _super);
        function ze() {
            return _super !== null && _super.apply(this, arguments) || this;
        }
        return ze;
    }(U.NotFoundError));
    W.DeviceUnavailableError = ze;
    function ui(i) { var s, n, o; if (i instanceof U.ALLBlueError)
        return i; var e = i, t = (n = (s = e == null ? void 0 : e.errMsg) != null ? s : e == null ? void 0 : e.message) != null ? n : String(i), r = Number((o = e == null ? void 0 : e.errCode) != null ? o : e == null ? void 0 : e.errno); return r === 12001 || /not support|unsupported|not available on ios/i.test(t) ? new U.UnsupportedError(t) : /(?:^|:)fail cancel(?:led)?$/i.test(t) ? new U.CancelledError(t) : r === 12004 ? new U.BusyError(t) : r === 12008 ? new U.InvalidArgumentError(t) : [12002, 12006, 12007, 12009, 12011, 12014].includes(r) || /permission|denied|auth deny|eacces/i.test(t) ? new Re(t) : [12003, 60, 110, 10060].includes(r) || /timed?\s*out/i.test(t) ? new U.TimeoutError(t) : [12e3, 12005, 12013, 61, 111, 10061].includes(r) || /unreachable|refused|not found|wifi.*disabled/i.test(t) ? new ze(t) : [32, 54, 104, 107, 10054, 10057].includes(r) || /disconnect|closed|reset|not connected|broken pipe/i.test(t) ? new U.DisconnectedError(t) : new U.IoError(t); }
    function di(i, e) { return new Promise(function (t, r) { var s = !1; function n(c) { s || (s = !0, r(e(c))); } function o(c) { if (!s) {
        if (c && "errCode" in c && Number(c.errCode) !== 0 || c != null && c.errMsg && !/\bok\b/i.test(c.errMsg))
            return n(c);
        s = !0, t(c);
    } } try {
        var c = i(o, n);
        typeof (c == null ? void 0 : c.then) == "function" && c.then(o, n);
    }
    catch (c) {
        n(c);
    } }); }
});
var ne = y(function (be) {
    "use strict";
    Object.defineProperty(be, "__esModule", { value: !0 });
    be.host = hi;
    be.call = tr;
    be.adapter = pi;
    var O = D(), li = $();
    function hi(i) { var r, s, n; var e = globalThis, t = (n = (s = (r = i.api) != null ? r : e.wx) != null ? s : e.uni) != null ? n : e.Taro; if (!t)
        throw new O.UnsupportedError("No mini-program host available"); return t; }
    var me = new WeakMap;
    function fi(i, e) { var s, n, o; if (i instanceof O.ALLBlueError)
        return i; var t = i, r = (n = (s = t == null ? void 0 : t.errMsg) != null ? s : t == null ? void 0 : t.message) != null ? n : String(i); switch (Number((o = t == null ? void 0 : t.errCode) != null ? o : t == null ? void 0 : t.errno)) {
        case 1e4: return me.delete(e), new O.IoError(r);
        case 10001: return me.delete(e), new O.PermissionError(r);
        case 10003: return new O.IoError(r);
        case 10012: return new O.TimeoutError(r);
        case 10004:
        case 10005: return new O.NotFoundError(r);
        case 10006: return new O.DisconnectedError(r);
        default: return new O.IoError(r);
    } }
    function tr(i, e, t) { var r = i[e]; return r ? (0, li.invoke)(function (s, n) { return r.call(i, __assign(__assign({}, t), { success: s, fail: n })); }, function (s) { return fi(s, i); }) : Promise.reject(new O.UnsupportedError("BLE host does not implement ".concat(e))); }
    function pi(i) { var e = me.get(i); return e || (e = tr(i, "openBluetoothAdapter", {}).catch(function (t) { if (!/already open/i.test(t.message))
        throw me.delete(i), t; }), me.set(i, e)), e; }
});
var tt = y(function (j) {
    "use strict";
    Object.defineProperty(j, "__esModule", { value: !0 });
    j.noResponse = j.notifies = void 0;
    j.uuid = G;
    j.resolveProfile = bi;
    var rr = D(), ir = ne();
    function G(i) { var e = i.toLowerCase().replace(/^0x/, ""); return /^[\da-f]{4}$/.test(e) ? "0000".concat(e, "-0000-1000-8000-00805f9b34fb") : e; }
    var wi = function (i) { return i.properties.notify || i.properties.indicate; };
    j.notifies = wi;
    var vi = function (i) { return i.properties.writeWithoutResponse || i.properties.writeNoResponse; };
    j.noResponse = vi;
    var sr = function (i) { return i.properties.write || (0, j.noResponse)(i); };
    function mi(i, e, t, r) { var a, d, l, f, v; var s = function (p) { return e.find(function (g) { return G(g.uuid) === G(p); }); }, n, o, c = r.flowUuid ? s(r.flowUuid) : void 0; if (t === "ivt-ff00" ? (n = s((a = r.writeUuid) != null ? a : "ff02"), o = s((d = r.notifyUuid) != null ? d : "ff01"), c = s((l = r.flowUuid) != null ? l : "ff03")) : t === "fsc-uart" ? (n = r.writeUuid ? s(r.writeUuid) : (f = s("fff2")) != null ? f : s("fff3"), o = r.notifyUuid ? s(r.notifyUuid) : (v = s("fff1")) != null ? v : s("fff3")) : (n = r.writeUuid ? s(r.writeUuid) : e.find(sr), o = r.notifyUuid ? s(r.notifyUuid) : e.find(function (p) { return p !== c && (0, j.notifies)(p); })), !(!n || !sr(n)) && !(r.notifyUuid && !o || r.flowUuid && !c))
        return o != null || (o = e.find(function (p) { return p !== c && p.properties.read; })), { serviceId: i, write: n, input: o, flow: c, ivt: t === "ivt-ff00" }; }
    function bi(i, e, t, r) {
        return __awaiter(this, void 0, void 0, function () {
            var d, s, n, o, c, a, a_1, a_1_1, l, _loop_2, o_1, o_1_1, f, state_1, e_2_1, e_3_1;
            var e_3, _a, e_2, _b;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0:
                        s = (d = t.profile) != null ? d : "auto";
                        if (s === "custom" && !t.serviceUuid)
                            throw new rr.InvalidArgumentError("Missing custom serviceUuid");
                        return [4, r(function () { return (0, ir.call)(i, "getBLEDeviceServices", { deviceId: e }); })];
                    case 1:
                        n = (_c.sent()).services, o = n.filter(function (l) { return !t.serviceUuid || G(t.serviceUuid) === G(l.uuid); }), c = new Map, a = s === "auto" ? ["ivt-ff00", "fsc-uart", "custom"] : [s];
                        _c.label = 2;
                    case 2:
                        _c.trys.push([2, 13, 14, 15]);
                        a_1 = __values(a), a_1_1 = a_1.next();
                        _c.label = 3;
                    case 3:
                        if (!!a_1_1.done) return [3, 12];
                        l = a_1_1.value;
                        _loop_2 = function (f) {
                            var v, _d, p;
                            return __generator(this, function (_f) {
                                switch (_f.label) {
                                    case 0:
                                        if (l !== "custom" && G(f) !== G(l === "ivt-ff00" ? "ff00" : "fff0") && (s === "auto" || !t.serviceUuid))
                                            return [2, "continue"];
                                        v = c.get(f);
                                        _d = v;
                                        if (_d) return [3, 2];
                                        return [4, r(function () { return (0, ir.call)(i, "getBLEDeviceCharacteristics", { deviceId: e, serviceId: f }); })];
                                    case 1:
                                        _d = (v = (_f.sent()).characteristics, c.set(f, v));
                                        _f.label = 2;
                                    case 2:
                                        _d;
                                        p = mi(f, v, l, t);
                                        if (p)
                                            return [2, { value: p }];
                                        return [2];
                                }
                            });
                        };
                        _c.label = 4;
                    case 4:
                        _c.trys.push([4, 9, 10, 11]);
                        o_1 = (e_2 = void 0, __values(o)), o_1_1 = o_1.next();
                        _c.label = 5;
                    case 5:
                        if (!!o_1_1.done) return [3, 8];
                        f = o_1_1.value.uuid;
                        return [5, _loop_2(f)];
                    case 6:
                        state_1 = _c.sent();
                        if (typeof state_1 === "object")
                            return [2, state_1.value];
                        _c.label = 7;
                    case 7:
                        o_1_1 = o_1.next();
                        return [3, 5];
                    case 8: return [3, 11];
                    case 9:
                        e_2_1 = _c.sent();
                        e_2 = { error: e_2_1 };
                        return [3, 11];
                    case 10:
                        try {
                            if (o_1_1 && !o_1_1.done && (_b = o_1.return)) _b.call(o_1);
                        }
                        finally { if (e_2) throw e_2.error; }
                        return [7];
                    case 11:
                        a_1_1 = a_1.next();
                        return [3, 3];
                    case 12: return [3, 15];
                    case 13:
                        e_3_1 = _c.sent();
                        e_3 = { error: e_3_1 };
                        return [3, 15];
                    case 14:
                        try {
                            if (a_1_1 && !a_1_1.done && (_a = a_1.return)) _a.call(a_1);
                        }
                        finally { if (e_3) throw e_3.error; }
                        return [7];
                    case 15: throw new rr.NotFoundError("No matching writable BLE characteristic");
                }
            });
        });
    }
});
var oe = y(function (ye) {
    "use strict";
    Object.defineProperty(ye, "__esModule", { value: !0 });
    ye.Ring = void 0;
    ye.size = rt;
    var yi = D();
    function rt(i, e) {
        if (e === void 0) { e = 0; }
        if (!Number.isSafeInteger(i) || i < e)
            throw new yi.InvalidArgumentError("Invalid byte count");
        return i;
    }
    var it = (function () {
        function it(e) {
            u(this, "bytes");
            u(this, "head", 0);
            u(this, "length", 0);
            this.bytes = new Uint8Array(rt(e, 1));
        }
        it.prototype.clear = function () { this.head = this.length = 0; };
        it.prototype.append = function (e) { var t = this.bytes.length, r = (this.head + this.length) % t, s = e.subarray(-t), n = Math.min(t - r, s.length); this.bytes.set(s.subarray(0, n), r), this.bytes.set(s.subarray(n), 0); var o = this.length + s.length; this.head = (this.head + Math.max(0, o - t)) % t, this.length = Math.min(o, t); };
        it.prototype.take = function (e) { var t = new Uint8Array(Math.min(rt(e), this.length)), r = Math.min(this.bytes.length - this.head, t.length); return t.set(this.bytes.subarray(this.head, this.head + r)), t.set(this.bytes.subarray(0, t.length - r), r), this.head = (this.head + t.length) % this.bytes.length, this.length -= t.length, t; };
        return it;
    }());
    ye.Ring = it;
});
var ot = y(function (nt) {
    "use strict";
    Object.defineProperty(nt, "__esModule", { value: !0 });
    nt.router = Ei;
    var gi = D(), st = (function () {
        function st(e) {
            var _this = this;
            u(this, "api");
            u(this, "receivers", new Map);
            u(this, "reserved", new Set);
            u(this, "values", !1);
            u(this, "states", !1);
            u(this, "mtus", !1);
            u(this, "value", function (e) { var t; return (t = _this.receivers.get(e.deviceId)) == null ? void 0 : t.value(e); });
            u(this, "state", function (e) { var t; e.connected || (t = _this.receivers.get(e.deviceId)) == null || t.disconnected(); });
            u(this, "mtu", function (e) { var t; return (t = _this.receivers.get(e.deviceId)) == null ? void 0 : t.mtu(e.mtu); });
            this.api = e;
        }
        st.prototype.reserve = function (e) { if (this.reserved.has(e))
            throw new gi.BusyError("Device already has an open connection"); this.reserved.add(e); };
        st.prototype.attach = function (e, t, r) { this.receivers.set(e, t), !this.values && this.api.onBLECharacteristicValueChange && (this.api.onBLECharacteristicValueChange(this.value), this.values = !0), !this.states && this.api.onBLEConnectionStateChange && (this.api.onBLEConnectionStateChange(this.state), this.states = !0), r && !this.mtus && this.api.onBLEMTUChange && (this.api.onBLEMTUChange(this.mtu), this.mtus = !0); };
        st.prototype.release = function (e) { this.reserved.delete(e), this.receivers.delete(e), !this.receivers.size && (this.values && this.api.offBLECharacteristicValueChange && (this.api.offBLECharacteristicValueChange(this.value), this.values = !1), this.states && this.api.offBLEConnectionStateChange && (this.api.offBLEConnectionStateChange(this.state), this.states = !1), this.mtus && this.api.offBLEMTUChange && (this.api.offBLEMTUChange(this.mtu), this.mtus = !1)); };
        return st;
    }()), nr = new WeakMap;
    function Ei(i) { var e = nr.get(i); return e || (e = new st(i), nr.set(i, e)), e; }
});
var ge = y(function (ce) {
    "use strict";
    Object.defineProperty(ce, "__esModule", { value: !0 });
    ce.Broadcast = void 0;
    ce.readable = or;
    ce.writable = Ci;
    function or(i, e, t) {
        var _a;
        if (t === void 0) { t = 1; }
        if (typeof globalThis.ReadableStream == "function")
            return new ReadableStream({ start: i, cancel: e }, { highWaterMark: t });
        var r = [], s = [], n = !1, o = !1, c, a = !1, d = { done: !0, value: void 0 }, l = { get desiredSize() { return t - r.length; }, enqueue: function (p) { if (n)
                return; var g = s.shift(); g ? g.resolve({ done: !1, value: p }) : r.push(p); }, close: function () {
                var e_4, _a;
                n = !0;
                try {
                    for (var _b = __values(s.splice(0)), _c = _b.next(); !_c.done; _c = _b.next()) {
                        var p = _c.value;
                        p.resolve(d);
                    }
                }
                catch (e_4_1) { e_4 = { error: e_4_1 }; }
                finally {
                    try {
                        if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
                    }
                    finally { if (e_4) throw e_4.error; }
                }
            }, error: function (p) {
                var e_5, _a;
                n = o = !0, c = p, r.length = 0;
                try {
                    for (var _b = __values(s.splice(0)), _c = _b.next(); !_c.done; _c = _b.next()) {
                        var g = _c.value;
                        g.reject(p);
                    }
                }
                catch (e_5_1) { e_5 = { error: e_5_1 }; }
                finally {
                    try {
                        if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
                    }
                    finally { if (e_5) throw e_5.error; }
                }
            } };
        function f() {
            return __awaiter(this, void 0, void 0, function () { var _a; return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        r.length = 0;
                        _a = !n;
                        if (!_a) return [3, 2];
                        l.close();
                        return [4, e()];
                    case 1:
                        _a = (_b.sent());
                        _b.label = 2;
                    case 2:
                        _a;
                        return [2];
                }
            }); });
        }
        var v = (_a = { get locked() { return a; }, cancel: f, getReader: function () { if (a)
                    throw new TypeError("Stream is locked"); a = !0; var p = !1; return { read: function () {
                        return __awaiter(this, void 0, void 0, function () { return __generator(this, function (_a) {
                            if (p)
                                throw new TypeError("Reader released");
                            if (o)
                                throw c;
                            return [2, r.length ? { done: !1, value: r.shift() } : n ? d : new Promise(function (g, h) { return s.push({ resolve: g, reject: h }); })];
                        }); });
                    }, cancel: f, releaseLock: function () {
                        var e_6, _a;
                        if (!p) {
                            try {
                                for (var _b = __values(s.splice(0)), _c = _b.next(); !_c.done; _c = _b.next()) {
                                    var g = _c.value;
                                    g.reject(new TypeError("Reader released"));
                                }
                            }
                            catch (e_6_1) { e_6 = { error: e_6_1 }; }
                            finally {
                                try {
                                    if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
                                }
                                finally { if (e_6) throw e_6.error; }
                            }
                            p = !0, a = !1;
                        }
                    } }; } }, _a[Symbol.asyncIterator] = function () { return __asyncGenerator(this, arguments, function _a() { var p, g; return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    p = this.getReader();
                    _b.label = 1;
                case 1:
                    _b.trys.push([1, , 10, 12]);
                    _b.label = 2;
                case 2: return [4, __await(p.read())];
                case 3:
                    g = _b.sent();
                    if (!g.done) return [3, 5];
                    return [4, __await(void 0)];
                case 4: return [2, _b.sent()];
                case 5: return [4, __await(g.value)];
                case 6: return [4, _b.sent()];
                case 7:
                    _b.sent();
                    _b.label = 8;
                case 8: return [3, 2];
                case 9: return [3, 12];
                case 10: return [4, __await(p.cancel())];
                case 11:
                    _b.sent(), p.releaseLock();
                    return [7];
                case 12: return [2];
            }
        }); }); }, _a);
        try {
            i(l);
        }
        catch (p) {
            l.error(p);
        }
        return v;
    }
    function Ci(i, e) { if (typeof globalThis.WritableStream == "function")
        return new WritableStream({ write: i, close: e, abort: e }); var t = !1; return { get locked() { return t; }, close: e, abort: e, getWriter: function () { if (t)
            throw new TypeError("Stream is locked"); t = !0; var r = !1; return { ready: Promise.resolve(), write: function (s) { return r ? Promise.reject(new TypeError("Writer released")) : i(s); }, close: e, abort: e, releaseLock: function () { r || (t = !1), r = !0; } }; } }; }
    var ct = (function () {
        function ct(e) {
            if (e === void 0) { e = function (t) { return t instanceof Uint8Array ? t.slice() : t; }; }
            u(this, "copy");
            u(this, "sinks", new Map);
            u(this, "ended", !1);
            this.copy = e;
        }
        ct.prototype.watch = function (e, t, r) {
            var _this = this;
            if (t === void 0) { t = 64; }
            var s = function () { };
            return or(function (n) { s = function () { e == null || e.removeEventListener("abort", o), _this.sinks.delete(n); }; var o = function () { s(), n.close(); }; if (r !== void 0 && !(e != null && e.aborted) && n.enqueue(r), _this.ended || e != null && e.aborted)
                return o(); _this.sinks.set(n, o), e == null || e.addEventListener("abort", o); }, function () { return s(); }, t);
        };
        ct.prototype.send = function (e) {
            var e_7, _a;
            var t;
            try {
                for (var _b = __values(this.sinks.keys()), _c = _b.next(); !_c.done; _c = _b.next()) {
                    var r = _c.value;
                    ((t = r.desiredSize) != null ? t : 0) > 0 && r.enqueue(this.copy(e));
                }
            }
            catch (e_7_1) { e_7 = { error: e_7_1 }; }
            finally {
                try {
                    if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
                }
                finally { if (e_7) throw e_7.error; }
            }
        };
        ct.prototype.close = function () {
            var e_8, _a;
            this.ended = !0;
            try {
                for (var _b = __values(this.sinks.values()), _c = _b.next(); !_c.done; _c = _b.next()) {
                    var e = _c.value;
                    e();
                }
            }
            catch (e_8_1) { e_8 = { error: e_8_1 }; }
            finally {
                try {
                    if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
                }
                finally { if (e_8) throw e_8.error; }
            }
        };
        return ct;
    }());
    ce.Broadcast = ct;
});
var J = y(function (ae) {
    "use strict";
    Object.defineProperty(ae, "__esModule", { value: !0 });
    ae.Wakeup = void 0;
    ae.check = ut;
    ae.bounded = cr;
    var at = D();
    function ut(i, e) {
        if (e === void 0) { e = 1 / 0; }
        if ((0, at.throwIfAborted)(i), Date.now() >= e)
            throw new at.TimeoutError("Mini-program operation timed out");
    }
    function cr(i, e, t) {
        if (t === void 0) { t = 1 / 0; }
        return new Promise(function (r, s) { ut(e, t); var n; function o() { clearTimeout(n), e == null || e.removeEventListener("abort", c); } function c() { o(); try {
            ut(e);
        }
        catch (a) {
            s(a);
            return;
        } s(new at.TimeoutError("Mini-program operation timed out")); } e == null || e.addEventListener("abort", c), Number.isFinite(t) && (n = setTimeout(c, t - Date.now())); try {
            i().then(r, s).then(o);
        }
        catch (a) {
            o(), s(a);
        } });
    }
    var dt = (function () {
        function class_1() {
            u(this, "waits", new Set);
        }
        class_1.prototype.wake = function () {
            var e_9, _a;
            try {
                for (var _b = __values(this.waits), _c = _b.next(); !_c.done; _c = _b.next()) {
                    var e = _c.value;
                    e();
                }
            }
            catch (e_9_1) { e_9 = { error: e_9_1 }; }
            finally {
                try {
                    if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
                }
                finally { if (e_9) throw e_9.error; }
            }
            this.waits.clear();
        };
        class_1.prototype.wait = function (e, t) {
            return __awaiter(this, void 0, void 0, function () {
                var r;
                var _this = this;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            _a.trys.push([0, , 2, 3]);
                            return [4, cr(function () { return new Promise(function (s) { r = s, _this.waits.add(s); }); }, e, t)];
                        case 1:
                            _a.sent();
                            return [3, 3];
                        case 2:
                            r && this.waits.delete(r);
                            return [7];
                        case 3: return [2];
                    }
                });
            });
        };
        return class_1;
    }());
    ae.Wakeup = dt;
});
var pt = y(function (He) {
    "use strict";
    Object.defineProperty(He, "__esModule", { value: !0 });
    He.MiniAppBleChannel = void 0;
    var lt = D(), Ee = ne(), Q = tt(), X = oe(), ar = ot(), ht = ge(), N = J(), ur, _i = (ur = Symbol.asyncDispose) != null ? ur : Symbol.for("Symbol.asyncDispose"), ft = (function () {
        function class_2(e, t, r, s, n) {
            var _this = this;
            u(this, "api");
            u(this, "deviceId");
            u(this, "ep");
            u(this, "handles");
            u(this, "android");
            u(this, "status", "connected");
            u(this, "ring");
            u(this, "data", new ht.Broadcast);
            u(this, "states", new ht.Broadcast);
            u(this, "reads", new N.Wakeup);
            u(this, "permits", new N.Wakeup);
            u(this, "ivt", { credits: 0, mtu: void 0 });
            u(this, "custom");
            u(this, "linkPayload");
            u(this, "mtuEvents", 0);
            u(this, "writes", Promise.resolve());
            u(this, "closing");
            u(this, "writable");
            var o, c;
            this.api = e, this.deviceId = t, this.ep = r, this.handles = s, this.android = n, this.ring = new X.Ring((o = r.ringCapacity) != null ? o : 65536), r.overrideChunkSize !== void 0 && (0, X.size)(r.overrideChunkSize, 1), this.configureFlow((c = r.customFlow) != null ? c : null), this.writable = (0, ht.writable)(function (a) { return _this.write(a); }, function () { return _this.close(); });
        }
        Object.defineProperty(class_2.prototype, "state", {
            get: function () { return this.status; },
            enumerable: false,
            configurable: true
        });
        class_2.prototype.address = function (e) { return { deviceId: this.deviceId, serviceId: this.handles.serviceId, characteristicId: e }; };
        class_2.prototype.connected = function () { if (this.state !== "connected")
            throw new lt.DisconnectedError("BLE device disconnected"); };
        class_2.prototype.start = function (e, t) {
            return __awaiter(this, void 0, void 0, function () {
                var n, o_2, c, a, _a, r, s, _loop_3, this_1, _b, _c, o, e_10_1;
                var e_10, _d;
                var _this = this;
                return __generator(this, function (_f) {
                    switch (_f.label) {
                        case 0:
                            if (!((0, ar.router)(this.api).attach(this.deviceId, this, this.android), this.android && this.api.setBLEMTU)) return [3, 2];
                            o_2 = Math.max(23, Math.min(512, Math.round(e) || 247)), c = this.mtuEvents;
                            return [4, t(function () { return (0, Ee.call)(_this.api, "setBLEMTU", { deviceId: _this.deviceId, mtu: o_2 }).catch(function () { return null; }); })];
                        case 1:
                            a = _f.sent();
                            a && this.mtuEvents === c && this.mtu((n = a.mtu) != null ? n : o_2);
                            _f.label = 2;
                        case 2:
                            _a = this.handles, r = _a.flow, s = _a.input;
                            _loop_3 = function (o) {
                                var _g;
                                return __generator(this, function (_h) {
                                    switch (_h.label) {
                                        case 0:
                                            this_1.connected();
                                            _g = o;
                                            if (!_g) return [3, 2];
                                            return [4, t(function () { return (0, Ee.call)(_this.api, "notifyBLECharacteristicValueChange", __assign(__assign({}, _this.address(o)), { state: !0 })); })];
                                        case 1:
                                            _g = (_h.sent());
                                            _h.label = 2;
                                        case 2:
                                            _g;
                                            return [2];
                                    }
                                });
                            };
                            this_1 = this;
                            _f.label = 3;
                        case 3:
                            _f.trys.push([3, 8, 9, 10]);
                            _b = __values(new Set([r == null ? void 0 : r.uuid, s && (0, Q.notifies)(s) ? s.uuid : void 0])), _c = _b.next();
                            _f.label = 4;
                        case 4:
                            if (!!_c.done) return [3, 7];
                            o = _c.value;
                            return [5, _loop_3(o)];
                        case 5:
                            _f.sent();
                            _f.label = 6;
                        case 6:
                            _c = _b.next();
                            return [3, 4];
                        case 7: return [3, 10];
                        case 8:
                            e_10_1 = _f.sent();
                            e_10 = { error: e_10_1 };
                            return [3, 10];
                        case 9:
                            try {
                                if (_c && !_c.done && (_d = _b.return)) _d.call(_b);
                            }
                            finally { if (e_10) throw e_10.error; }
                            return [7];
                        case 10:
                            this.connected();
                            return [2];
                    }
                });
            });
        };
        class_2.prototype.mtu = function (e) { this.android && Number.isInteger(e) && e >= 23 && (this.linkPayload = e - 3, this.mtuEvents++); };
        class_2.prototype.value = function (e) { var o; if (this.state !== "connected" || (0, Q.uuid)(e.serviceId) !== (0, Q.uuid)(this.handles.serviceId))
            return; var t = (0, Q.uuid)(e.characteristicId), r = new Uint8Array(e.value), _a = this.handles, s = _a.flow, n = _a.input; if (s && t === (0, Q.uuid)(s.uuid)) {
            r[0] === 1 && r.length >= 2 && (this.ivt.credits += r[1]), r[0] === 2 && r.length >= 3 && (this.ivt.mtu = r[1] | r[2] << 8 || void 0);
            var c = this.custom;
            if (c)
                try {
                    var a = c.config.parsePacket(r);
                    c.credits = Math.max(0, c.credits + ((o = a.creditDelta) != null ? o : 0)), a.newMtu && Number.isSafeInteger(a.newMtu) && a.newMtu > 0 && (c.mtu = a.newMtu);
                }
                catch (a) {
                    this.close().catch(function () { });
                }
            this.permits.wake();
        } n && t === (0, Q.uuid)(n.uuid) && r.length && (this.ring.append(r), this.data.send(r), this.reads.wake()); };
        class_2.prototype.mode = function (e) { var t = !e || e === "default" ? this.ep.writeMode : e; return (!t || t === "default") && (t = this.custom ? "custom-flow" : this.handles.ivt ? "ivt-ff03" : "chunked"), t === "ivt-ff03" && !this.handles.flow ? "chunked" : t; };
        class_2.prototype.packetSize = function (e) { var s, n, o, c, a; var t = e === "ivt-ff03" ? this.ivt.mtu : e === "custom-flow" ? (s = this.custom) == null ? void 0 : s.mtu : void 0, r = (c = (o = (n = this.linkPayload) != null ? n : this.ep.overrideChunkSize) != null ? o : t) != null ? c : 20; return Math.min(r, (a = this.ep.overrideChunkSize) != null ? a : 1 / 0, t != null ? t : 1 / 0); };
        Object.defineProperty(class_2.prototype, "maxPacketSize", {
            get: function () { return this.packetSize(this.mode()); },
            enumerable: false,
            configurable: true
        });
        class_2.prototype.write = function (e, _a) {
            var _this = this;
            var _b = _a === void 0 ? {} : _a, t = _b.mode, r = _b.signal, _c = _b.writeType, s = _c === void 0 ? this.ep.writeType : _c;
            var n = this.writes.then(function () { return (_this.connected(), (0, N.check)(r), t === "passthrough" ? _this.writePacket(e, s) : _this.send(e, _this.mode(t), s, r)); });
            return this.writes = n.catch(function () { }), (0, N.bounded)(function () { return n; }, r);
        };
        class_2.prototype.writePacket = function (e, t) {
            return __awaiter(this, void 0, void 0, function () { var r, s; return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        r = e.byteOffset === 0 && e.byteLength === e.buffer.byteLength && e.buffer instanceof ArrayBuffer ? e.buffer : e.slice().buffer, s = t != null ? t : this.ep.writeWithResponse === !1 ? "writeNoResponse" : "omit";
                        return [4, (0, Ee.call)(this.api, "writeBLECharacteristicValue", __assign(__assign(__assign({}, this.address(this.handles.write.uuid)), { value: r }), s !== "omit" && { writeType: s }))];
                    case 1:
                        _a.sent();
                        return [2];
                }
            }); });
        };
        class_2.prototype.send = function (e, t, r, s) {
            return __awaiter(this, void 0, void 0, function () { var n, o, c, a_2; return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (t === "single-packet" && e.length > this.packetSize(t))
                            throw new lt.PacketTooBigError("Payload exceeds MTU");
                        n = 0;
                        _a.label = 1;
                    case 1:
                        if (!(n < e.length)) return [3, 9];
                        this.connected(), (0, N.check)(s);
                        o = t === "ivt-ff03" ? this.ivt : t === "custom-flow" ? this.custom : void 0;
                        if (t === "custom-flow" && !o)
                            throw new lt.UnsupportedError("Custom flow is not configured");
                        if (!(o && o.credits <= 0)) return [3, 3];
                        return [4, this.permits.wait(s)];
                    case 2:
                        _a.sent();
                        return [3, 8];
                    case 3:
                        c = e.subarray(n, n + this.packetSize(t));
                        o && o.credits--;
                        _a.label = 4;
                    case 4:
                        _a.trys.push([4, 6, , 7]);
                        return [4, this.writePacket(c, r)];
                    case 5:
                        _a.sent();
                        return [3, 7];
                    case 6:
                        a_2 = _a.sent();
                        throw o && o.credits++, a_2;
                    case 7:
                        n += c.length;
                        _a.label = 8;
                    case 8: return [3, 1];
                    case 9: return [2];
                }
            }); });
        };
        class_2.prototype.receive = function (e, t, r) {
            return __awaiter(this, void 0, void 0, function () {
                var s, _loop_4, this_2;
                var _this = this;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            (0, N.check)(r), (0, X.size)(e);
                            s = !0;
                            _loop_4 = function () {
                                var n, _b;
                                return __generator(this, function (_c) {
                                    switch (_c.label) {
                                        case 0:
                                            this_2.connected();
                                            n = this_2.handles.input;
                                            if (!(s && (n != null && n.properties.read) && !(0, Q.notifies)(n))) return [3, 2];
                                            s = !1;
                                            return [4, (0, N.bounded)(function () { return (0, Ee.call)(_this.api, "readBLECharacteristicValue", _this.address(n.uuid)); }, r, t)];
                                        case 1:
                                            _b = (_c.sent());
                                            return [3, 4];
                                        case 2: return [4, this_2.reads.wait(r, t)];
                                        case 3:
                                            _b = _c.sent();
                                            _c.label = 4;
                                        case 4:
                                            _b;
                                            return [2];
                                    }
                                });
                            };
                            this_2 = this;
                            _a.label = 1;
                        case 1:
                            if (!(e > 0 && this.ring.length === 0)) return [3, 4];
                            return [5, _loop_4()];
                        case 2:
                            _a.sent();
                            _a.label = 3;
                        case 3: return [3, 1];
                        case 4: return [2, this.ring.take(e)];
                    }
                });
            });
        };
        class_2.prototype.read = function (e, _a) {
            if (e === void 0) { e = 65536; }
            var _b = _a === void 0 ? {} : _a, _c = _b.timeoutMs, t = _c === void 0 ? 3e4 : _c, r = _b.signal;
            return this.receive(e, Date.now() + t, r);
        };
        class_2.prototype.readExact = function (e_11) {
            return __awaiter(this, arguments, void 0, function (e, _a) {
                var s, n, o, c;
                var _b = _a === void 0 ? {} : _a, _c = _b.timeoutMs, t = _c === void 0 ? 3e4 : _c, r = _b.signal;
                return __generator(this, function (_d) {
                    switch (_d.label) {
                        case 0:
                            s = new Uint8Array((0, X.size)(e)), n = Date.now() + t;
                            o = 0;
                            _d.label = 1;
                        case 1:
                            if (!(o < e)) return [3, 4];
                            return [4, this.receive(e - o, n, r)];
                        case 2:
                            c = _d.sent();
                            s.set(c, o), o += c.length;
                            _d.label = 3;
                        case 3: return [3, 1];
                        case 4: return [2, s];
                    }
                });
            });
        };
        class_2.prototype.tryRead = function () {
            return __awaiter(this, arguments, void 0, function (e) {
                if (e === void 0) { e = 65536; }
                return __generator(this, function (_a) {
                    return [2, this.ring.take(e)];
                });
            });
        };
        class_2.prototype.clearReadBuffer = function () {
            return __awaiter(this, void 0, void 0, function () { return __generator(this, function (_a) {
                this.ring.clear();
                return [2];
            }); });
        };
        class_2.prototype.watch = function (_a) {
            var _b = _a === void 0 ? {} : _a, e = _b.signal, _c = _b.queueCapacity, t = _c === void 0 ? 64 : _c;
            return this.data.watch(e, (0, X.size)(t, 1));
        };
        class_2.prototype.watchState = function (_a) {
            var _b = _a === void 0 ? {} : _a, e = _b.signal;
            return this.states.watch(e, 8, this.state);
        };
        class_2.prototype.configureFlow = function (e) { this.custom = e ? { config: e, credits: (0, X.size)(e.initialCredits), mtu: e.initialMtu === void 0 ? void 0 : (0, X.size)(e.initialMtu, 1) } : void 0, this.permits.wake(); };
        class_2.prototype.setCustomFlow = function (e_11) {
            return __awaiter(this, arguments, void 0, function (e, _a) {
                var _b = _a === void 0 ? {} : _a, t = _b.signal;
                return __generator(this, function (_c) {
                    (0, N.check)(t), this.connected(), this.configureFlow(e);
                    return [2];
                });
            });
        };
        class_2.prototype.disconnected = function () { this.status !== "disconnected" && (this.status = "disconnected", (0, ar.router)(this.api).release(this.deviceId), this.states.send(this.status), this.states.close(), this.data.close(), this.reads.wake(), this.permits.wake()); };
        class_2.prototype.close = function () {
            var _this = this;
            return this.closing ? this.closing : this.state === "disconnected" ? Promise.resolve() : (this.status = "disconnecting", this.states.send(this.status), this.reads.wake(), this.permits.wake(), this.closing = (0, Ee.call)(this.api, "closeBLEConnection", { deviceId: this.deviceId }).then(function () { }).finally(function () { return _this.disconnected(); }), this.closing);
        };
        class_2.prototype[_i] = function () { return this.close(); };
        return class_2;
    }());
    He.MiniAppBleChannel = ft;
});
var wr = y(function (Ce) {
    "use strict";
    Object.defineProperty(Ce, "__esModule", { value: !0 });
    Ce.devices = Bi;
    Ce.scan = pr;
    Ce.discover = Di;
    var Mi = D(), ue = ne(), Pi = ge(), dr = J();
    function hr(i) { var o, c, a, d, l; var e = new Uint8Array((o = i.advertisData) != null ? o : new ArrayBuffer(0)), r = (c = (e.length >= 8 ? Array.from(e.subarray(2, 8), function (f) { return f.toString(16).padStart(2, "0"); }).join("") : /^(?:[\da-f]{12}|(?:[\da-f]{2}:){5}[\da-f]{2})$/i.test(i.deviceId) ? i.deviceId.replace(/:/g, "") : "").toUpperCase().match(/../g)) == null ? void 0 : c.join(":"), s = (a = i.advertisServiceUUIDs) != null ? a : [], n = { kind: "ble", rssi: (d = i.RSSI) != null ? d : 0, connectable: (l = i.connectable) != null ? l : !0, serviceUuids: s, advertisedServices: s, manufacturerData: e.length < 2 ? [] : [{ companyId: e[0] | e[1] << 8, data: e.slice(2) }] }; return __assign(__assign({ id: i.deviceId, deviceId: i.deviceId }, r && { macAddress: r }), { name: i.name || i.localName || "", transport: "ble", detail: n, toEndpoint: function () { return ({ transport: "ble", deviceId: i.deviceId }); } }); }
    function fr(i) { return !(i != null && i.transport) || i.transport === "ble" || i.transport === "all"; }
    function Bi(i, e) {
        return __awaiter(this, void 0, void 0, function () {
            var n, o, _a, t, r, s, _b, _c, c;
            var e_11, _d;
            return __generator(this, function (_f) {
                switch (_f.label) {
                    case 0:
                        if (!fr(e))
                            return [2, []];
                        return [4, (0, dr.bounded)(function () { return (0, ue.adapter)(i); }, e == null ? void 0 : e.signal)];
                    case 1:
                        _f.sent();
                        return [4, (0, dr.bounded)(function () { return Promise.all([i.getConnectedBluetoothDevices && (0, ue.call)(i, "getConnectedBluetoothDevices", { services: [] }), i.getBluetoothDevices && (0, ue.call)(i, "getBluetoothDevices", {})]); }, e == null ? void 0 : e.signal)];
                    case 2:
                        _a = __read.apply(void 0, [_f.sent(), 2]), t = _a[0], r = _a[1], s = new Map;
                        try {
                            for (_b = __values(__spreadArray(__spreadArray([], __read((n = t == null ? void 0 : t.devices) != null ? n : []), false), __read((o = r == null ? void 0 : r.devices) != null ? o : []), false)), _c = _b.next(); !_c.done; _c = _b.next()) {
                                c = _c.value;
                                s.set(c.deviceId, hr(c));
                            }
                        }
                        catch (e_11_1) { e_11 = { error: e_11_1 }; }
                        finally {
                            try {
                                if (_c && !_c.done && (_d = _b.return)) _d.call(_b);
                            }
                            finally { if (e_11) throw e_11.error; }
                        }
                        return [2, __spreadArray([], __read(s.values()), false).filter(function (c) { return !(e != null && e.filter) || e.filter(c); })];
                }
            });
        });
    }
    var wt = (function () {
        function class_3(e) {
            var _this = this;
            u(this, "api");
            u(this, "subscribers", new Set);
            u(this, "queue", Promise.resolve());
            u(this, "active", !1);
            u(this, "listening", !1);
            u(this, "receive", function (e) {
                var e_12, _a;
                try {
                    for (var _b = __values(_this.subscribers), _c = _b.next(); !_c.done; _c = _b.next()) {
                        var t = _c.value;
                        t.found(e.devices);
                    }
                }
                catch (e_12_1) { e_12 = { error: e_12_1 }; }
                finally {
                    try {
                        if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
                    }
                    finally { if (e_12) throw e_12.error; }
                }
            });
            this.api = e;
        }
        class_3.prototype.schedule = function (e) { var t = this.queue.then(e); return this.queue = t.catch(function () { }), t; };
        class_3.prototype.add = function (e) {
            var _this = this;
            return this.subscribers.add(e), this.schedule(function () { return __awaiter(_this, void 0, void 0, function () { var _a; return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        _a = !(!this.subscribers.has(e) || this.active);
                        if (!_a) return [3, 2];
                        return [4, (0, ue.adapter)(this.api)];
                    case 1:
                        _a = (_b.sent(), !!this.subscribers.has(e));
                        _b.label = 2;
                    case 2:
                        if (!_a) return [3, 4];
                        if (!this.api.onBluetoothDeviceFound)
                            throw new Mi.UnsupportedError("Discovery events unavailable");
                        this.listening || (this.api.onBluetoothDeviceFound(this.receive), this.listening = !0), this.active = !0;
                        return [4, (0, ue.call)(this.api, "startBluetoothDevicesDiscovery", { allowDuplicatesKey: !1, interval: 0, services: [] })];
                    case 3:
                        _b.sent();
                        _b.label = 4;
                    case 4: return [2];
                }
            }); }); }).catch(function (t) {
                var e_13, _a;
                try {
                    for (var _b = __values(_this.subscribers), _c = _b.next(); !_c.done; _c = _b.next()) {
                        var r = _c.value;
                        r.end(t);
                    }
                }
                catch (e_13_1) { e_13 = { error: e_13_1 }; }
                finally {
                    try {
                        if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
                    }
                    finally { if (e_13) throw e_13.error; }
                }
            });
        };
        class_3.prototype.remove = function (e) {
            var _this = this;
            return this.subscribers.delete(e), this.schedule(function () { return __awaiter(_this, void 0, void 0, function () { var _a; return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        _a = this.subscribers.size;
                        if (_a) return [3, 2];
                        return [4, this.stop()];
                    case 1:
                        _a = (_b.sent());
                        _b.label = 2;
                    case 2:
                        _a;
                        return [2];
                }
            }); }); });
        };
        class_3.prototype.beforeConnect = function () {
            var e_14, _a;
            var _this = this;
            var e = this.schedule(function () { return _this.stop(!0); });
            try {
                for (var _b = __values(this.subscribers), _c = _b.next(); !_c.done; _c = _b.next()) {
                    var t = _c.value;
                    t.end();
                }
            }
            catch (e_14_1) { e_14 = { error: e_14_1 }; }
            finally {
                try {
                    if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
                }
                finally { if (e_14) throw e_14.error; }
            }
            return e;
        };
        class_3.prototype.stop = function () {
            return __awaiter(this, arguments, void 0, function (e) {
                var _a;
                if (e === void 0) { e = !1; }
                return __generator(this, function (_b) {
                    switch (_b.label) {
                        case 0:
                            this.listening && this.api.offBluetoothDeviceFound && (this.api.offBluetoothDeviceFound(this.receive), this.listening = !1);
                            _a = !(!this.active && !e);
                            if (!_a) return [3, 2];
                            this.active = !1;
                            return [4, (0, ue.call)(this.api, "stopBluetoothDevicesDiscovery", {}).catch(function () { })];
                        case 1:
                            _a = (_b.sent());
                            _b.label = 2;
                        case 2:
                            _a;
                            return [2];
                    }
                });
            });
        };
        return class_3;
    }()), lr = new WeakMap;
    function pr(i) { var e = lr.get(i); return e || (e = new wt(i), lr.set(i, e)), e; }
    function Di(i, e, t) { var r = pr(i), s = function () { }; return (0, Pi.readable)(function (n) { var o = t == null ? void 0 : t.signal; if (o != null && o.aborted || !fr(t))
        return n.close(); var c = { found: function (d) {
            var e_15, _a;
            try {
                try {
                    for (var d_1 = __values(d), d_1_1 = d_1.next(); !d_1_1.done; d_1_1 = d_1.next()) {
                        var l = d_1_1.value;
                        var f = hr(l);
                        !f.name && e.allowUnnamedDevices === !1 || t != null && t.filter && !t.filter(f) || n.enqueue(f);
                    }
                }
                catch (e_15_1) { e_15 = { error: e_15_1 }; }
                finally {
                    try {
                        if (d_1_1 && !d_1_1.done && (_a = d_1.return)) _a.call(d_1);
                    }
                    finally { if (e_15) throw e_15.error; }
                }
            }
            catch (l) {
                c.end(l);
            }
        }, end: function (d) { s(), d !== void 0 ? n.error(d) : n.close(); } }, a = function () { return c.end(); }; s = function () { return (o == null || o.removeEventListener("abort", a), r.remove(c)); }, o == null || o.addEventListener("abort", a), r.add(c); }, function () { return s(); }); }
});
var bt = y(function (de) {
    "use strict";
    Object.defineProperty(de, "__esModule", { value: !0 });
    de.NetChannel = void 0;
    de.address = Li;
    de.exactBuffer = mr;
    var _e = D(), vt = $(), x = oe(), Ve = ge(), K = J(), vr, Si = (vr = Symbol.asyncDispose) != null ? vr : Symbol.for("Symbol.asyncDispose");
    function Li(i, e) { if (!(i != null && i.trim()) || !Number.isInteger(e) || e < 1 || e > 65535)
        throw new _e.InvalidArgumentError("A host and a valid destination port are required"); }
    function mr(i) { return i.buffer instanceof ArrayBuffer && i.byteOffset === 0 && i.byteLength === i.buffer.byteLength ? i.buffer : new Uint8Array(i).buffer; }
    var mt = (function () {
        function class_4(e, t, r, s, n) {
            var _this = this;
            u(this, "socket");
            u(this, "limit");
            u(this, "datagram");
            u(this, "status", "connecting");
            u(this, "failure", new _e.DisconnectedError("Socket disconnected"));
            u(this, "ring");
            u(this, "data", new Ve.Broadcast);
            u(this, "packets", new Ve.Broadcast(function (e) { return ({ data: e.data.slice() }); }));
            u(this, "states", new Ve.Broadcast);
            u(this, "reads", new K.Wakeup);
            u(this, "permits", new K.Wakeup);
            u(this, "pending", new Set);
            u(this, "flow");
            u(this, "writes", Promise.resolve());
            u(this, "writable", (0, Ve.writable)(function (e) { return _this.write(e); }, function () { return _this.close(); }));
            u(this, "onMessage", function (_a) {
                var e = _a.message;
                var r;
                if (_this.status === "disconnected" || _this.status === "disconnecting")
                    return;
                var t = new Uint8Array(e);
                if (_this.ring.append(t), _this.data.send(t), _this.packets.send({ data: t }), _this.reads.wake(), !!_this.flow)
                    try {
                        var s_1 = _this.flow.config.parsePacket(t);
                        _this.flow.credits = Math.max(0, _this.flow.credits + ((r = s_1.creditDelta) != null ? r : 0)), s_1.newMtu !== void 0 && (_this.flow.mtu = (0, x.size)(s_1.newMtu, 1)), _this.permits.wake();
                    }
                    catch (s) {
                        _this.onError(s);
                    }
            });
            u(this, "onError", function (e) { _this.failure = (0, vt.netError)(e), _this.close().catch(function () { }); });
            u(this, "onClose", function () {
                var e_16, _a;
                var e, t, r, s, n, o;
                if (_this.status !== "disconnected") {
                    _this.status = "disconnected", (t = (e = _this.socket).offClose) == null || t.call(e, _this.onClose), (s = (r = _this.socket).offError) == null || s.call(r, _this.onError), (o = (n = _this.socket).offMessage) == null || o.call(n, _this.onMessage), _this.states.send(_this.status), _this.states.close(), _this.data.close(), _this.packets.close(), _this.reads.wake(), _this.permits.wake();
                    try {
                        for (var _b = __values(_this.pending), _c = _b.next(); !_c.done; _c = _b.next()) {
                            var c = _c.value;
                            c(_this.failure);
                        }
                    }
                    catch (e_16_1) { e_16 = { error: e_16_1 }; }
                    finally {
                        try {
                            if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
                        }
                        finally { if (e_16) throw e_16.error; }
                    }
                    _this.pending.clear();
                }
            });
            this.socket = e, this.limit = r, this.datagram = s, this.ring = new x.Ring(t != null ? t : 65536), this.configure(n != null ? n : null);
        }
        class_4.prototype.listen = function () { this.socket.onError(this.onError), this.socket.onClose(this.onClose), this.socket.onMessage(this.onMessage); };
        class_4.prototype.connected = function () { if (this.status === "disconnected")
            throw this.failure; this.status = "connected", this.states.send(this.status); };
        class_4.prototype.whileOpen = function (e) {
            var _this = this;
            var t;
            return new Promise(function (r, s) { if (_this.status === "disconnected")
                throw _this.failure; _this.pending.add(t = s), e().then(r, s); }).finally(function () { return _this.pending.delete(t); });
        };
        Object.defineProperty(class_4.prototype, "state", {
            get: function () { return this.status; },
            enumerable: false,
            configurable: true
        });
        Object.defineProperty(class_4.prototype, "maxPacketSize", {
            get: function () { var e, t; return Math.min(this.limit, (t = (e = this.flow) == null ? void 0 : e.mtu) != null ? t : 1 / 0); },
            enumerable: false,
            configurable: true
        });
        class_4.prototype.ensureConnected = function () { if (this.status !== "connected")
            throw this.failure; };
        class_4.prototype.configure = function (e) { this.flow = e ? { config: e, credits: (0, x.size)(e.initialCredits), mtu: e.initialMtu === void 0 ? void 0 : (0, x.size)(e.initialMtu, 1) } : void 0, this.permits.wake(); };
        class_4.prototype.setCustomFlow = function (e_17) {
            return __awaiter(this, arguments, void 0, function (e, _a) {
                var _b = _a === void 0 ? {} : _a, t = _b.signal;
                return __generator(this, function (_c) {
                    (0, K.check)(t), this.ensureConnected(), this.configure(e);
                    return [2];
                });
            });
        };
        class_4.prototype.write = function (e, t) {
            var _this = this;
            if (t === void 0) { t = {}; }
            var r = this.writes.then(function () { return _this.send(e, t); });
            return this.writes = r.catch(function () { }), (0, K.bounded)(function () { return r; }, t.signal);
        };
        class_4.prototype.send = function (e_17, _a) {
            return __awaiter(this, arguments, void 0, function (e, _b) {
                var n, s, _loop_5, this_3, state_2;
                var _this = this;
                var t = _b.signal, _c = _b.mode, r = _c === void 0 ? "default" : _c;
                return __generator(this, function (_d) {
                    switch (_d.label) {
                        case 0:
                            if (r === "ivt-ff03")
                                throw new _e.UnsupportedError("IVT flow requires BLE");
                            s = 0;
                            _loop_5 = function () {
                                var o, c, a, d_2;
                                return __generator(this, function (_f) {
                                    switch (_f.label) {
                                        case 0:
                                            (0, K.check)(t), this_3.ensureConnected();
                                            o = r === "default" || r === "custom-flow" ? this_3.flow : void 0;
                                            if (!o && r === "custom-flow")
                                                throw new _e.UnsupportedError("Custom flow is not configured");
                                            c = Math.min(this_3.limit, (n = o == null ? void 0 : o.mtu) != null ? n : 1 / 0);
                                            if ((this_3.datagram || r === "single-packet") && e.length > c)
                                                throw new _e.PacketTooBigError("Payload exceeds the packet limit");
                                            if (!(o && o.credits <= 0)) return [3, 2];
                                            return [4, this_3.permits.wait(t)];
                                        case 1:
                                            _f.sent();
                                            return [2, "continue"];
                                        case 2:
                                            a = e.subarray(s, s + c);
                                            o && o.credits--;
                                            _f.label = 3;
                                        case 3:
                                            _f.trys.push([3, 5, , 6]);
                                            return [4, this_3.whileOpen(function () { return __awaiter(_this, void 0, void 0, function () { return __generator(this, function (_a) {
                                                    return [2, this.transmit(mr(a))];
                                                }); }); })];
                                        case 4:
                                            _f.sent();
                                            return [3, 6];
                                        case 5:
                                            d_2 = _f.sent();
                                            throw o && o.credits++, (0, vt.netError)(d_2);
                                        case 6:
                                            if (s += a.length, s === e.length)
                                                return [2, { value: void 0 }];
                                            return [2];
                                    }
                                });
                            };
                            this_3 = this;
                            _d.label = 1;
                        case 1: return [5, _loop_5()];
                        case 2:
                            state_2 = _d.sent();
                            if (typeof state_2 === "object")
                                return [2, state_2.value];
                            _d.label = 3;
                        case 3:
                            if (!0) return [3, 1];
                            _d.label = 4;
                        case 4: return [2];
                    }
                });
            });
        };
        class_4.prototype.receive = function (e, t, r) {
            return __awaiter(this, void 0, void 0, function () { return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        (0, K.check)(r), (0, x.size)(e);
                        _a.label = 1;
                    case 1:
                        if (!(e > 0 && !this.ring.length)) return [3, 4];
                        this.ensureConnected();
                        return [4, this.reads.wait(r, t)];
                    case 2:
                        _a.sent();
                        _a.label = 3;
                    case 3: return [3, 1];
                    case 4: return [2, this.ring.take(e)];
                }
            }); });
        };
        class_4.prototype.read = function (e, _a) {
            if (e === void 0) { e = 65536; }
            var _b = _a === void 0 ? {} : _a, _c = _b.timeoutMs, t = _c === void 0 ? 3e4 : _c, r = _b.signal;
            return this.receive(e, Date.now() + t, r);
        };
        class_4.prototype.readExact = function (e_17) {
            return __awaiter(this, arguments, void 0, function (e, _a) {
                var s, n, o, c;
                var _b = _a === void 0 ? {} : _a, _c = _b.timeoutMs, t = _c === void 0 ? 3e4 : _c, r = _b.signal;
                return __generator(this, function (_d) {
                    switch (_d.label) {
                        case 0:
                            (0, K.check)(r);
                            s = new Uint8Array((0, x.size)(e)), n = Date.now() + t;
                            o = 0;
                            _d.label = 1;
                        case 1:
                            if (!(o < e)) return [3, 4];
                            return [4, this.receive(e - o, n, r)];
                        case 2:
                            c = _d.sent();
                            s.set(c, o), o += c.length;
                            _d.label = 3;
                        case 3: return [3, 1];
                        case 4: return [2, s];
                    }
                });
            });
        };
        class_4.prototype.tryRead = function () {
            return __awaiter(this, arguments, void 0, function (e) {
                if (e === void 0) { e = 65536; }
                return __generator(this, function (_a) {
                    return [2, this.ring.take(e)];
                });
            });
        };
        class_4.prototype.clearReadBuffer = function () {
            return __awaiter(this, void 0, void 0, function () { return __generator(this, function (_a) {
                this.ring.clear();
                return [2];
            }); });
        };
        class_4.prototype.watch = function (_a) {
            var _b = _a === void 0 ? {} : _a, e = _b.signal, _c = _b.queueCapacity, t = _c === void 0 ? 64 : _c;
            return this.data.watch(e, (0, x.size)(t, 1));
        };
        class_4.prototype.watchPackets = function (_a) {
            var _b = _a === void 0 ? {} : _a, e = _b.signal, _c = _b.queueCapacity, t = _c === void 0 ? 64 : _c;
            return this.packets.watch(e, (0, x.size)(t, 1));
        };
        class_4.prototype.watchState = function (_a) {
            var _b = _a === void 0 ? {} : _a, e = _b.signal;
            return this.states.watch(e, 8, this.status);
        };
        class_4.prototype.close = function () {
            return __awaiter(this, void 0, void 0, function () { return __generator(this, function (_a) {
                if (!(this.status === "disconnected" || this.status === "disconnecting")) {
                    this.status = "disconnecting", this.states.send(this.status);
                    try {
                        this.socket.close();
                    }
                    catch (e) {
                        throw (0, vt.netError)(e);
                    }
                    finally {
                        this.onClose();
                    }
                }
                return [2];
            }); });
        };
        class_4.prototype[Si] = function () { return this.close(); };
        return class_4;
    }());
    de.NetChannel = mt;
});
var Pt = y(function ($e) {
    "use strict";
    Object.defineProperty($e, "__esModule", { value: !0 });
    $e.MiniAppWifiHotspot = void 0;
    var q = D(), yt = ne(), br = $(), gt = oe(), I = J();
    function Me(i, e, t) { var r = i[e]; return r ? (0, br.invoke)(function (s, n) { return r.call(i, __assign(__assign({}, t), { success: s, fail: n })); }, br.netError) : Promise.reject(new q.UnsupportedError("Host does not implement ".concat(e))); }
    var _t = (function () {
        function class_5(e) {
            u(this, "api");
            u(this, "users", 0);
            u(this, "queue", Promise.resolve());
            this.api = e;
        }
        class_5.prototype.schedule = function (e) { var t = this.queue.then(e); return this.queue = t.catch(function () { }), t; };
        class_5.prototype.acquire = function () {
            var _this = this;
            var e = !1, t;
            return { ready: this.schedule(function () { return __awaiter(_this, void 0, void 0, function () { var _a; return __generator(this, function (_b) {
                    switch (_b.label) {
                        case 0:
                            _a = this.users;
                            if (_a) return [3, 2];
                            return [4, Me(this.api, "startWifi", {})];
                        case 1:
                            _a = (_b.sent());
                            _b.label = 2;
                        case 2:
                            _a, e = !0, this.users++;
                            return [2];
                    }
                }); }); }), release: function () { return t != null ? t : t = _this.schedule(function () { return __awaiter(_this, void 0, void 0, function () { var _a; return __generator(this, function (_b) {
                    switch (_b.label) {
                        case 0:
                            _a = e && --this.users === 0;
                            if (!_a) return [3, 2];
                            return [4, Me(this.api, "stopWifi", {})];
                        case 1:
                            _a = (_b.sent());
                            _b.label = 2;
                        case 2:
                            _a;
                            return [2];
                    }
                }); }); }); } };
        };
        return class_5;
    }()), yr = new WeakMap;
    function Et(i) { var e = yr.get(i); return e || (e = new _t(i), yr.set(i, e)), e.acquire(); }
    function Er(i) { var s, n; var e = i.signalStrength, t = (s = i.RSSI) != null ? s : e === void 0 || !Number.isFinite(e) || e > 100 ? void 0 : e < 0 ? e : Math.round(e / 2 - 100), r = (n = i.seenTimestampMs) != null ? n : i.timestamp; return __assign(__assign(__assign(__assign(__assign(__assign(__assign({ ssid: i.SSID, band: (0, q.wifiBandFromFrequencyMhz)(i.frequency) }, t !== void 0 && Number.isFinite(t) && { rssiDbm: t }), r !== void 0 && Number.isSafeInteger(r) && r >= 0 && { seenTimestampMs: r }), i.BSSID !== void 0 && { bssid: i.BSSID }), i.security !== void 0 && { security: i.security }), i.secure !== void 0 && { secure: i.secure }), i.signalStrength !== void 0 && { signalStrength: i.signalStrength }), i.frequency !== void 0 && { frequency: i.frequency, frequencyMhz: i.frequency }); }
    function Cr(i) { return __assign(__assign(__assign(__assign({}, Er(i)), { binding: __assign({ bindWifi: !0 }, i.BSSID && { bssid: i.BSSID }) }), i.gatewayIp && { gatewayIp: i.gatewayIp }), i.localIp && { localIp: i.localIp }); }
    function gr(i, e) {
        return __awaiter(this, void 0, void 0, function () { var t, t_1; return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, 2, , 3]);
                    return [4, Me(i, "getConnectedWifi", e === void 0 ? {} : { partialInfo: e })];
                case 1:
                    t = _a.sent();
                    return [2, t.wifi ? Cr(t.wifi) : null];
                case 2:
                    t_1 = _a.sent();
                    if (t_1 instanceof q.DisconnectedError)
                        return [2, null];
                    throw t_1;
                case 3: return [2];
            }
        }); });
    }
    var Mt = (function () {
        function class_6(e) {
            if (e === void 0) { e = {}; }
            u(this, "config");
            u(this, "pending", new Set);
            this.config = e;
        }
        class_6.prototype.cancelConnect = function () {
            var e_17, _a;
            try {
                for (var _b = __values(this.pending), _c = _b.next(); !_c.done; _c = _b.next()) {
                    var e = _c.value;
                    e.abort();
                }
            }
            catch (e_17_1) { e_17 = { error: e_17_1 }; }
            finally {
                try {
                    if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
                }
                finally { if (e_17) throw e_17.error; }
            }
        };
        class_6.prototype.scan = function () {
            return __awaiter(this, arguments, void 0, function (_a) {
                var a, d, l, f, v, r, s, n, o, c;
                var _this = this;
                var _b = _a === void 0 ? {} : _a, e = _b.signal, _c = _b.timeoutMs, t = _c === void 0 ? 3e4 : _c;
                return __generator(this, function (_d) {
                    switch (_d.label) {
                        case 0:
                            r = (0, yt.host)(this.config), s = (f = (d = this.config.platform) != null ? d : (a = r.getDeviceInfo) == null ? void 0 : a.call(r).platform) != null ? f : (l = r.getSystemInfoSync) == null ? void 0 : l.call(r).platform;
                            if ((s == null ? void 0 : s.toLowerCase()) === "ios")
                                throw new q.UnsupportedError("iOS does not expose nearby Wi-Fi scans");
                            n = Date.now() + (0, gt.size)(t);
                            (0, I.check)(e, n);
                            o = Et(r);
                            _d.label = 1;
                        case 1:
                            _d.trys.push([1, , 4, 6]);
                            return [4, (0, I.bounded)(function () { return o.ready; }, e, n)];
                        case 2:
                            _d.sent();
                            return [4, (0, I.bounded)(function () { return __awaiter(_this, void 0, void 0, function () { var g, h; return __generator(this, function (_a) {
                                    switch (_a.label) {
                                        case 0:
                                            g = new Promise(function (w) { var b; c = function (B) { return w(B.wifiList); }, (b = r.onGetWifiList) == null || b.call(r, c); });
                                            return [4, Me(r, "getWifiList", {})];
                                        case 1:
                                            h = _a.sent();
                                            if (h != null && h.wifiList)
                                                return [2, h.wifiList];
                                            if (!r.onGetWifiList)
                                                throw new q.UnsupportedError("Wi-Fi list events are unavailable");
                                            return [2, g];
                                    }
                                }); }); }, e, n)];
                        case 3: return [2, (_d.sent()).map(Er)];
                        case 4:
                            c && ((v = r.offGetWifiList) == null || v.call(r, c));
                            return [4, Ct(o, e, n)];
                        case 5:
                            _d.sent();
                            return [7];
                        case 6: return [2];
                    }
                });
            });
        };
        class_6.prototype.currentNetwork = function () {
            return __awaiter(this, arguments, void 0, function (_a) {
                var r, s, n;
                var _b = _a === void 0 ? {} : _a, e = _b.signal, _c = _b.timeoutMs, t = _c === void 0 ? 3e4 : _c;
                return __generator(this, function (_d) {
                    switch (_d.label) {
                        case 0:
                            r = (0, yt.host)(this.config), s = Date.now() + (0, gt.size)(t);
                            (0, I.check)(e, s);
                            n = Et(r);
                            _d.label = 1;
                        case 1:
                            _d.trys.push([1, , 4, 6]);
                            return [4, (0, I.bounded)(function () { return n.ready; }, e, s)];
                        case 2:
                            _d.sent();
                            return [4, (0, I.bounded)(function () { return gr(r); }, e, s)];
                        case 3: return [2, _d.sent()];
                        case 4: return [4, Ct(n, e, s)];
                        case 5:
                            _d.sent();
                            return [7];
                        case 6: return [2];
                    }
                });
            });
        };
        class_6.prototype.connect = function (e) {
            return __awaiter(this, void 0, void 0, function () { var t, r, s; return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        t = new AbortController, r = e.signal, s = function () { return t.abort(r == null ? void 0 : r.reason); };
                        r != null && r.aborted && s(), r == null || r.addEventListener("abort", s, { once: !0 }), this.pending.add(t);
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, , 3, 4]);
                        return [4, this.join(__assign(__assign({}, e), { signal: t.signal }))];
                    case 2: return [2, _a.sent()];
                    case 3:
                        this.pending.delete(t), r == null || r.removeEventListener("abort", s);
                        return [7];
                    case 4: return [2];
                }
            }); });
        };
        class_6.prototype.join = function (_a) {
            return __awaiter(this, arguments, void 0, function (_b) {
                var c, a, d, l, f, _c, l_1;
                var e = _b.ssid, t = _b.security, r = _b.passphrase, s = _b.partialInfo, n = _b.signal, _d = _b.timeoutMs, o = _d === void 0 ? 3e4 : _d;
                return __generator(this, function (_f) {
                    switch (_f.label) {
                        case 0:
                            if ((0, I.check)(n), t === "unsupported")
                                throw new q.UnsupportedError("Unsupported Wi-Fi security");
                            if (typeof e != "string") {
                                if (e.kind === "prefix")
                                    throw new q.UnsupportedError("The host requires an exact SSID");
                                e = e.value;
                            }
                            if (!e)
                                throw new q.InvalidArgumentError("A hotspot SSID is required");
                            c = (0, yt.host)(this.config), a = Date.now() + (0, gt.size)(o);
                            (0, I.check)(n, a);
                            d = Et(c);
                            _f.label = 1;
                        case 1:
                            _f.trys.push([1, 7, , 9]);
                            return [4, (0, I.bounded)(function () { return d.ready; }, n, a)];
                        case 2:
                            _f.sent();
                            return [4, (0, I.bounded)(function () { return Me(c, "connectWifi", __assign({ SSID: e, password: r != null ? r : "" }, s !== void 0 && { partialInfo: s })); }, n, a)];
                        case 3:
                            l = _f.sent();
                            if (!(l != null && l.wifi)) return [3, 4];
                            _c = Cr(l.wifi);
                            return [3, 6];
                        case 4: return [4, (0, I.bounded)(function () { return gr(c, s); }, n, a)];
                        case 5:
                            _c = _f.sent();
                            _f.label = 6;
                        case 6:
                            f = _c;
                            if (!f)
                                throw new q.DisconnectedError("No connected Wi-Fi network");
                            return [2, { info: f, close: d.release }];
                        case 7:
                            l_1 = _f.sent();
                            return [4, Ct(d, n, a)];
                        case 8: throw _f.sent(), l_1;
                        case 9: return [2];
                    }
                });
            });
        };
        return class_6;
    }());
    $e.MiniAppWifiHotspot = Mt;
    function Ct(i, e, t) {
        return __awaiter(this, void 0, void 0, function () { var r, _a; return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    r = i.release();
                    r.catch(function () { });
                    _a = !(e != null && e.aborted) && Date.now() < t;
                    if (!_a) return [3, 2];
                    return [4, (0, I.bounded)(function () { return r; }, e, t)];
                case 1:
                    _a = (_b.sent());
                    _b.label = 2;
                case 2:
                    _a;
                    return [2];
            }
        }); });
    }
});
var Je = y(function (F) {
    "use strict";
    Object.defineProperty(F, "__esModule", { value: !0 });
    F.MiniAppUdpDriver = F.MiniAppTcpDriver = void 0;
    F.bindUdp = Mr;
    F.udpSocket = Pr;
    var le = D(), Pe = $(), Ge = bt(), Ai = Pt(), _r = oe(), Bt = J();
    function Mr(i, e, t) {
        if (t === void 0) { t = !1; }
        var r;
        if (e !== void 0 && (!Number.isInteger(e) || e < 0 || e > 65535))
            throw new le.InvalidArgumentError("Invalid local UDP port");
        if (i.bind(e) < 0)
            throw new le.IoError("UDP bind failed");
        t && ((r = i.setBroadcast) == null || r.call(i, !0));
    }
    function Pr(i) { if (!i.createUDPSocket)
        throw new le.UnsupportedError("Host does not implement createUDPSocket"); try {
        return i.createUDPSocket();
    }
    catch (e) {
        throw (0, Pe.netError)(e);
    } }
    var Dt = (function (_super) {
        __extends(i, _super);
        function i(t, r) {
            var _this = _super.call(this, t, r.ringCapacity, 65536, !1, r.customFlow) || this;
            u(_this, "tcp");
            _this.tcp = t;
            return _this;
        }
        i.open = function (t_2, r_1) {
            return __awaiter(this, arguments, void 0, function (t, r, _a) {
                var d, l, f, v, p, g, o, c, a, h_2, w, _b, h_1, _c;
                var _d = _a === void 0 ? {} : _a, s = _d.signal, n = _d.platform;
                return __generator(this, function (_f) {
                    switch (_f.label) {
                        case 0:
                            (0, Ge.address)(r.host, r.port);
                            o = Date.now() + (0, _r.size)((d = r.connectTimeoutMs) != null ? d : 5e3);
                            if ((0, Bt.check)(s, o), !t.createTCPSocket)
                                throw new le.UnsupportedError("Host does not implement createTCPSocket");
                            try {
                                c = t.createTCPSocket();
                            }
                            catch (h) {
                                throw (0, Pe.netError)(h);
                            }
                            _f.label = 1;
                        case 1:
                            _f.trys.push([1, 6, , 10]);
                            a = new i(c, r), a.listen();
                            h_2 = (f = r.bindWifi) != null ? f : (l = r.bind) == null ? void 0 : l.bindWifi;
                            if (!(h_2 && c.bindWifi)) return [3, 4];
                            w = (g = n != null ? n : (v = t.getDeviceInfo) == null ? void 0 : v.call(t).platform) != null ? g : (p = t.getSystemInfoSync) == null ? void 0 : p.call(t).platform;
                            _b = (w == null ? void 0 : w.toLowerCase()) !== "ios";
                            if (!_b) return [3, 3];
                            return [4, a.bind(t, r, o, s)];
                        case 2:
                            _b = (_f.sent());
                            _f.label = 3;
                        case 3:
                            _b;
                            _f.label = 4;
                        case 4: return [4, a.handshake(function (w) { return c.onConnect(w); }, function (w) { var b; return (b = c.offConnect) == null ? void 0 : b.call(c, w); }, function () { return c.connect(__assign({ address: r.host, port: r.port }, h_2 !== void 0 && { bindWifi: h_2 })); }, o, s)];
                        case 5: return [2, (_f.sent(), a.connected(), a)];
                        case 6:
                            h_1 = _f.sent();
                            if (!a) return [3, 8];
                            return [4, a.close().catch(function () { })];
                        case 7:
                            _c = _f.sent();
                            return [3, 9];
                        case 8:
                            _c = c.close();
                            _f.label = 9;
                        case 9: throw _c, s != null && s.aborted ? h_1 : (0, Pe.netError)(h_1);
                        case 10: return [2];
                    }
                });
            });
        };
        i.prototype.bind = function (t, r, s, n) {
            return __awaiter(this, void 0, void 0, function () { var a, o, c, d_3, l; return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        o = this.tcp;
                        if (!o.onBindWifi)
                            throw new le.UnsupportedError("Wi-Fi binding events are unavailable");
                        c = (a = r.bind) == null ? void 0 : a.bssid;
                        if (!!c) return [3, 2];
                        d_3 = new Ai.MiniAppWifiHotspot({ api: t });
                        return [4, this.whileOpen(function () { return d_3.currentNetwork(__assign(__assign({}, n && { signal: n }), { timeoutMs: Math.max(0, s - Date.now()) })); })];
                    case 1:
                        l = _a.sent();
                        c = l == null ? void 0 : l.bssid;
                        _a.label = 2;
                    case 2:
                        if (!c)
                            throw new Pe.DeviceUnavailableError("The host did not report a connected BSSID");
                        return [4, this.handshake(function (d) { return o.onBindWifi(d); }, function (d) { var l; return (l = o.offBindWifi) == null ? void 0 : l.call(o, d); }, function () { return o.bindWifi({ BSSID: c }); }, s, n)];
                    case 3:
                        _a.sent();
                        return [2];
                }
            }); });
        };
        i.prototype.handshake = function (t, r, s, n, o) {
            return __awaiter(this, void 0, void 0, function () {
                var c;
                var _this = this;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            _a.trys.push([0, , 2, 3]);
                            return [4, (0, Bt.bounded)(function () { return _this.whileOpen(function () { return new Promise(function (a, d) { var l; t(c = a), (l = s()) == null || l.then(a, d); }); }); }, o, n)];
                        case 1:
                            _a.sent();
                            return [3, 3];
                        case 2:
                            c && r(c);
                            return [7];
                        case 3: return [2];
                    }
                });
            });
        };
        i.prototype.transmit = function (t) { return this.tcp.write(t); };
        return i;
    }(Ge.NetChannel));
    F.MiniAppTcpDriver = Dt;
    var St = (function (_super) {
        __extends(i, _super);
        function i(t, r, s) {
            var _this = _super.call(this, t, r.ringCapacity, s, !0, r.customFlow) || this;
            u(_this, "udp");
            u(_this, "ep");
            _this.udp = t, _this.ep = r;
            return _this;
        }
        i.open = function (t_2, r_1) {
            return __awaiter(this, arguments, void 0, function (t, r, _a) {
                var a, n, o, c, d_4, _b;
                var _c = _a === void 0 ? {} : _a, s = _c.signal;
                return __generator(this, function (_d) {
                    switch (_d.label) {
                        case 0:
                            (0, Bt.check)(s), (0, Ge.address)(r.remoteHost, r.remotePort);
                            n = (0, _r.size)((a = r.maxDatagramSize) != null ? a : 1472, 1);
                            if (n > 65507)
                                throw new le.InvalidArgumentError("UDP datagram size exceeds 65507 bytes");
                            o = Pr(t);
                            _d.label = 1;
                        case 1:
                            _d.trys.push([1, 2, , 6]);
                            return [2, (c = new i(o, r, n), c.listen(), Mr(o, r.localPort, r.broadcast), c.connected(), c)];
                        case 2:
                            d_4 = _d.sent();
                            if (!c) return [3, 4];
                            return [4, c.close().catch(function () { })];
                        case 3:
                            _b = _d.sent();
                            return [3, 5];
                        case 4:
                            _b = o.close();
                            _d.label = 5;
                        case 5: throw _b, (0, Pe.netError)(d_4);
                        case 6: return [2];
                    }
                });
            });
        };
        i.prototype.transmit = function (t) { return this.udp.send({ address: this.ep.remoteHost, port: this.ep.remotePort, message: t }); };
        return i;
    }(Ge.NetChannel));
    F.MiniAppUdpDriver = St;
});
var Lr = y(function (At) {
    "use strict";
    Object.defineProperty(At, "__esModule", { value: !0 });
    At.discoverNet = Ui;
    var Br = $(), Y = D(), Dr = bt(), Lt = Je(), ki = oe(), Ii = ge();
    function Sr(i, e, t, r, s) { return { id: JSON.stringify([i, e]), name: null, transport: "net", detail: { kind: "net", host: i, port: e, protocol: t, rawProbeResponse: r }, toEndpoint: function () { return t === "tcp" ? __assign({ transport: "net", protocol: t, host: i, port: e }, s !== void 0 && { bindWifi: s }) : { transport: "net", protocol: t, remoteHost: i, remotePort: e }; } }; }
    function Ui(i, _a) {
        var _b = _a.net, e = _b === void 0 ? {} : _b, t = _a.signal, r = _a.filter;
        var _c = e.udpProbes, s = _c === void 0 ? [] : _c, _d = e.tcpCandidates, n = _d === void 0 ? [] : _d, o = function () { };
        return (0, Ii.readable)(function (c) {
            var e_18, _a;
            var M;
            if (t != null && t.aborted)
                return c.close();
            var a = new Map, d = new Set, l = [], f = !1, v = function (C) { f || (o(), C === void 0 ? c.close() : c.error(C)); }, p = function () { return v(); };
            o = function () {
                var e_19, _a;
                if (!f) {
                    f = !0, t == null || t.removeEventListener("abort", p);
                    try {
                        for (var _b = __values(l.reverse()), _c = _b.next(); !_c.done; _c = _b.next()) {
                            var C = _c.value;
                            C();
                        }
                    }
                    catch (e_19_1) { e_19 = { error: e_19_1 }; }
                    finally {
                        try {
                            if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
                        }
                        finally { if (e_19) throw e_19.error; }
                    }
                }
            }, t == null || t.addEventListener("abort", p);
            var g = function (C) { f || d.has(C.id) || r && !r(C) || (d.add(C.id), c.enqueue(C)); }, h = function (_a) {
                var C = _a.message, T = _a.remoteInfo;
                if (!(!T || f))
                    try {
                        g(Sr(T.address, T.port, "udp", new Uint8Array(C).slice()));
                    }
                    catch (P) {
                        v(P);
                    }
            }, w = function (C) { return v((0, Br.netError)(C)); }, b = function () { return v(new Y.DisconnectedError("UDP discovery socket closed")); };
            function B(C) { var T = a.get(C); if (T)
                return T; var P = (0, Lt.udpSocket)(i); return a.set(C, P), l.push(function () { var Ae, _, L; (Ae = P.offMessage) == null || Ae.call(P, h), (_ = P.offError) == null || _.call(P, w), (L = P.offClose) == null || L.call(P, b); try {
                P.close();
            }
            catch (zt) { } }), P.onMessage(h), P.onError(w), P.onClose(b), (0, Lt.bindUdp)(P, C, !0), P; }
            try {
                var _loop_6 = function (_) {
                    var L = typeof _.target == "string" ? _.target : "host" in _.target ? _.target.host : void 0;
                    if (!L)
                        throw new Y.UnsupportedError("The host requires an explicit broadcast address");
                    if ((0, Dr.address)(L, _.port), !(_.payload instanceof Uint8Array))
                        throw new Y.InvalidArgumentError("UDP probes need a byte payload");
                    _.intervalMs !== void 0 && (0, ki.size)(_.intervalMs, 1);
                    var zt = B((M = _.responsePort) != null ? M : 0), Ht = function () { if (!f)
                        try {
                            var fe = zt.send({ address: L, port: _.port, message: (0, Dr.exactBuffer)(_.payload) });
                            Promise.resolve(fe).catch(w);
                        }
                        catch (fe) {
                            w(fe);
                        } };
                    if (Ht(), f)
                        return { value: void 0 };
                    if (_.intervalMs !== void 0) {
                        var fe_1 = setInterval(Ht, _.intervalMs);
                        l.push(function () { return clearInterval(fe_1); });
                    }
                };
                try {
                    for (var s_2 = __values(s), s_2_1 = s_2.next(); !s_2_1.done; s_2_1 = s_2.next()) {
                        var _ = s_2_1.value;
                        var state_3 = _loop_6(_);
                        if (typeof state_3 === "object")
                            return state_3.value;
                    }
                }
                catch (e_18_1) { e_18 = { error: e_18_1 }; }
                finally {
                    try {
                        if (s_2_1 && !s_2_1.done && (_a = s_2.return)) _a.call(s_2);
                    }
                    finally { if (e_18) throw e_18.error; }
                }
                if (!n.length) {
                    s.length || v();
                    return;
                }
                if (!i.createTCPSocket)
                    throw new Y.UnsupportedError("TCP candidates require createTCPSocket");
                var C_1 = new AbortController;
                l.push(function () { return C_1.abort(); });
                var T_1 = 0;
                function P() {
                    return __awaiter(this, void 0, void 0, function () { var _, L_1; return __generator(this, function (_a) {
                        switch (_a.label) {
                            case 0:
                                if (!(!f && T_1 < n.length)) return [3, 7];
                                _ = n[T_1++];
                                _a.label = 1;
                            case 1:
                                _a.trys.push([1, 4, , 5]);
                                return [4, Lt.MiniAppTcpDriver.open(i, __assign(__assign({}, _), { transport: "net", protocol: "tcp" }), { signal: C_1.signal })];
                            case 2: return [4, (_a.sent()).close()];
                            case 3:
                                _a.sent();
                                return [3, 5];
                            case 4:
                                L_1 = _a.sent();
                                if (f)
                                    return [2];
                                if (L_1 instanceof Y.TimeoutError || L_1 instanceof Y.DisconnectedError || L_1 instanceof Br.DeviceUnavailableError || L_1 instanceof Y.IoError)
                                    return [3, 6];
                                throw L_1;
                            case 5:
                                g(Sr(_.host, _.port, "tcp", new Uint8Array, _.bindWifi));
                                _a.label = 6;
                            case 6: return [3, 0];
                            case 7: return [2];
                        }
                    }); });
                }
                var Ae = Array.from({ length: Math.min(4, n.length) }, P);
                Promise.all(Ae).then(function () { s.length || v(); }, v);
            }
            catch (C) {
                w(C);
            }
        }, function () { return o(); });
    }
});
var Or = y(function (he) {
    "use strict";
    Object.defineProperty(he, "__esModule", { value: !0 });
    he.ALLBlue = void 0;
    he.createMiniAppALLBlue = Ni;
    he.configureMiniApp = xi;
    var Be = D(), Oi = pt(), kt = wr(), R = ne(), ji = tt(), Ti = ot(), Ar = J(), kr = Je(), qi = Lr();
    function Wi(i_1, e_20) {
        return __awaiter(this, arguments, void 0, function (i, e, _a) {
            var l, f, v, p, g, h, r, s, n, o, c, a, d, B, M_1, w, b, w_1, b_1, b_2;
            var _b = _a === void 0 ? {} : _a, t = _b.signal;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0:
                        if (e.transport !== "ble")
                            throw new Be.UnsupportedError("Unsupported mini-program transport");
                        r = (0, R.host)(i), s = e.deviceId;
                        if (!s)
                            throw new Be.InvalidArgumentError("A BLE deviceId is required");
                        n = Date.now() + ((l = e.connectTimeoutMs) != null ? l : 15e3), o = function (w) { return (0, Ar.bounded)(w, t, n); }, c = (0, Ti.router)(r);
                        c.reserve(s);
                        a = !1;
                        _c.label = 1;
                    case 1:
                        _c.trys.push([1, 12, , 18]);
                        return [4, o(function () { return (0, R.adapter)(r); })];
                    case 2:
                        _c.sent();
                        return [4, o(function () { return (0, kt.scan)(r).beforeConnect(); })];
                    case 3:
                        _c.sent();
                        B = 1;
                        _c.label = 4;
                    case 4:
                        _c.trys.push([4, 6, , 8]);
                        return [4, o(function () { return (a = !0, (0, R.call)(r, "createBLEConnection", { deviceId: s, timeout: n - Date.now() })); })];
                    case 5:
                        _c.sent();
                        return [3, 9];
                    case 6:
                        M_1 = _c.sent();
                        if ((0, Ar.check)(t, n), B === 3 || !(M_1 instanceof Be.IoError || M_1 instanceof Be.TimeoutError))
                            throw M_1;
                        return [4, o(function () { return (0, R.call)(r, "closeBLEConnection", { deviceId: s }).catch(function () { }); })];
                    case 7:
                        _c.sent();
                        return [3, 8];
                    case 8:
                        B++;
                        return [3, 4];
                    case 9: return [4, (0, ji.resolveProfile)(r, s, e, o)];
                    case 10:
                        w = _c.sent(), b = (g = (v = i.platform) != null ? v : (f = r.getDeviceInfo) == null ? void 0 : f.call(r).platform) != null ? g : (p = r.getSystemInfoSync) == null ? void 0 : p.call(r).platform;
                        d = new Oi.MiniAppBleChannel(r, s, e, w, (b == null ? void 0 : b.toLowerCase()) === "android");
                        return [4, d.start((h = i.preferredMtu) != null ? h : 247, o)];
                    case 11: return [2, (_c.sent(), d)];
                    case 12:
                        w_1 = _c.sent();
                        if (!d) return [3, 14];
                        b_1 = d.close().catch(function () { });
                        return [4, o(function () { return b_1; }).catch(function () { })];
                    case 13:
                        _c.sent();
                        return [3, 17];
                    case 14:
                        if (!a) return [3, 16];
                        b_2 = (0, R.call)(r, "closeBLEConnection", { deviceId: s }).catch(function () { }).finally(function () { return c.release(s); });
                        return [4, o(function () { return b_2; }).catch(function () { })];
                    case 15:
                        _c.sent();
                        return [3, 17];
                    case 16:
                        c.release(s);
                        _c.label = 17;
                    case 17: throw w_1;
                    case 18: return [2];
                }
            });
        });
    }
    function Ir(i) {
        var _this = this;
        function e(r, s) {
            return __awaiter(this, void 0, void 0, function () { var n, o; return __generator(this, function (_a) {
                n = i();
                if (r.transport !== "net")
                    return [2, Wi(n, r, s)];
                o = (0, R.host)(n);
                if (r.protocol === "tcp")
                    return [2, kr.MiniAppTcpDriver.open(o, r, __assign(__assign({}, s), n.platform && { platform: n.platform }))];
                if (r.protocol === "udp")
                    return [2, kr.MiniAppUdpDriver.open(o, r, s)];
                throw new Be.UnsupportedError("Unknown net socket protocol");
            }); });
        }
        function t(r) { var s = i(), n = (0, R.host)(s); return (r == null ? void 0 : r.transport) === "net" ? (0, qi.discoverNet)(n, __assign(__assign({}, r), { transport: "net" })) : (0, kt.discover)(n, s, r); }
        return { open: e, devices: function (r) { return __awaiter(_this, void 0, void 0, function () { return __generator(this, function (_a) {
                return [2, (0, kt.devices)((0, R.host)(i()), r)];
            }); }); }, discover: t };
    }
    function Ni(i) {
        if (i === void 0) { i = {}; }
        return Ir(function () { return i; });
    }
    var Ur = {};
    function xi(i) { Ur = i; }
    he.ALLBlue = Ir(function () { return Ur; });
});
var jr = y(function (Z) {
    "use strict";
    var Fi = Z && Z.__createBinding || (Object.create ? function (i, e, t, r) { r === void 0 && (r = t); var s = Object.getOwnPropertyDescriptor(e, t); (!s || ("get" in s ? !e.__esModule : s.writable || s.configurable)) && (s = { enumerable: !0, get: function () { return e[t]; } }), Object.defineProperty(i, r, s); } : function (i, e, t, r) { r === void 0 && (r = t), i[r] = e[t]; }), Ri = Z && Z.__exportStar || function (i, e) { for (var t in i)
        t !== "default" && !Object.prototype.hasOwnProperty.call(e, t) && Fi(e, i, t); };
    Object.defineProperty(Z, "__esModule", { value: !0 });
    Ri(D(), Z);
});
var Ut = y(function (E) {
    "use strict";
    var zi = E && E.__createBinding || (Object.create ? function (i, e, t, r) { r === void 0 && (r = t); var s = Object.getOwnPropertyDescriptor(e, t); (!s || ("get" in s ? !e.__esModule : s.writable || s.configurable)) && (s = { enumerable: !0, get: function () { return e[t]; } }), Object.defineProperty(i, r, s); } : function (i, e, t, r) { r === void 0 && (r = t), i[r] = e[t]; }), Hi = E && E.__exportStar || function (i, e) { for (var t in i)
        t !== "default" && !Object.prototype.hasOwnProperty.call(e, t) && zi(e, i, t); };
    Object.defineProperty(E, "__esModule", { value: !0 });
    E.transports = E.PermissionDeniedError = E.DeviceUnavailableError = E.MiniAppWifiHotspot = E.MiniAppUdpDriver = E.MiniAppTcpDriver = E.MiniAppBleChannel = E.createMiniAppALLBlue = E.configureMiniApp = E.ALLBlue = void 0;
    Hi(D(), E);
    var It = Or();
    Object.defineProperty(E, "ALLBlue", { enumerable: !0, get: function () { return It.ALLBlue; } });
    Object.defineProperty(E, "configureMiniApp", { enumerable: !0, get: function () { return It.configureMiniApp; } });
    Object.defineProperty(E, "createMiniAppALLBlue", { enumerable: !0, get: function () { return It.createMiniAppALLBlue; } });
    var Vi = pt();
    Object.defineProperty(E, "MiniAppBleChannel", { enumerable: !0, get: function () { return Vi.MiniAppBleChannel; } });
    var Tr = Je();
    Object.defineProperty(E, "MiniAppTcpDriver", { enumerable: !0, get: function () { return Tr.MiniAppTcpDriver; } });
    Object.defineProperty(E, "MiniAppUdpDriver", { enumerable: !0, get: function () { return Tr.MiniAppUdpDriver; } });
    var $i = Pt();
    Object.defineProperty(E, "MiniAppWifiHotspot", { enumerable: !0, get: function () { return $i.MiniAppWifiHotspot; } });
    var qr = $();
    Object.defineProperty(E, "DeviceUnavailableError", { enumerable: !0, get: function () { return qr.DeviceUnavailableError; } });
    Object.defineProperty(E, "PermissionDeniedError", { enumerable: !0, get: function () { return qr.PermissionDeniedError; } });
    var Gi = jr();
    Object.defineProperty(E, "transports", { enumerable: !0, get: function () { return Gi.transports; } });
});
var Xe = y(function (Ks, xr) { var Qe = Object.defineProperty, Ji = Object.getOwnPropertyDescriptor, Qi = Object.getOwnPropertyNames, Xi = Object.prototype.hasOwnProperty, Ki = function (i, e, t) { return e in i ? Qe(i, e, { enumerable: !0, configurable: !0, writable: !0, value: t }) : i[e] = t; }, Yi = function (i, e) { for (var t in e)
    Qe(i, t, { get: e[t], enumerable: !0 }); }, Zi = function (i, e, t, r) {
    var e_20, _a;
    if (e && typeof e == "object" || typeof e == "function") {
        var _loop_7 = function (s) {
            !Xi.call(i, s) && s !== t && Qe(i, s, { get: function () { return e[s]; }, enumerable: !(r = Ji(e, s)) || r.enumerable });
        };
        try {
            for (var _b = __values(Qi(e)), _c = _b.next(); !_c.done; _c = _b.next()) {
                var s = _c.value;
                _loop_7(s);
            }
        }
        catch (e_20_1) { e_20 = { error: e_20_1 }; }
        finally {
            try {
                if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
            }
            finally { if (e_20) throw e_20.error; }
        }
    }
    return i;
}, es = function (i) { return Zi(Qe({}, "__esModule", { value: !0 }), i); }, k = function (i, e, t) { return Ki(i, typeof e != "symbol" ? e + "" : e, t); }, Wr = {}; Yi(Wr, { AllowRule: function () { return Nr; }, BleFlowControlWriter: function () { return os; }, DEFAULT_BLE_FLOW_CONTROL_OPTIONS: function () { return ee; }, Jluetooth: function () { return ts; }, JluetoothDevice: function () { return rs; }, TBluetoothHelpers: function () { return is; }, findBleFlowControlCharacteristics: function () { return ns; }, isBleShortUuidMatch: function () { return De; }, isBleUuidMatch: function () { return ss; }, normalizeBleUuid: function () { return Se; } }); xr.exports = es(Wr); var ts = (function () {
    function class_7() {
    }
    class_7.prototype.isDiscovery = function () {
        return __awaiter(this, void 0, void 0, function () { return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4, this.bluetoothAdapterState()];
                case 1: return [2, (_a.sent()).discovering || !1];
            }
        }); });
    };
    return class_7;
}()), rs = (function () {
    function rs(i) {
        k(this, "origin"), k(this, "name"), k(this, "deviceId"), k(this, "mac"), k(this, "rssi"), k(this, "advertisData"), this.origin = i.origin, this.name = i.name, this.deviceId = i.deviceId, this.mac = i.mac, this.rssi = i.rssi, this.advertisData = i.advertisData;
    }
    return rs;
}()), Nr = (function (i) { return (i.EQUALS = "EQUALS", i.START_WITH = "START_WITH", i.END_WITH = "END_WITH", i.REGEX = "REGEX", i); })(Nr || {}), ee = { enabled: !1, serviceUUID: "FF00", writeCharacteristicUUID: "FF02", readCharacteristicUUID: "FF01", flowControlCharacteristicUUID: "FF03", initialMtu: 20, mtuPayloadOverhead: 3, creditWaitTimeout: 0 }, is = (function () {
    function is() {
    }
    is.isAllowService = function (i, e) { return this.isAllowServices(i, e && [e]); };
    is.isAllowServices = function (i, e) {
        var e_21, _a;
        var t;
        if (e == null)
            return !0;
        try {
            for (var e_22 = __values(e), e_22_1 = e_22.next(); !e_22_1.done; e_22_1 = e_22.next()) {
                var r = e_22_1.value;
                switch ((t = r.rule) != null ? t : "EQUALS") {
                    case "EQUALS": {
                        if (i == r.uuid)
                            return !0;
                        break;
                    }
                    case "START_WITH": {
                        if (i.startsWith(r.uuid))
                            return !0;
                        break;
                    }
                    case "END_WITH": {
                        if (i.endsWith(r.uuid))
                            return !0;
                        break;
                    }
                    case "REGEX": {
                        if (new RegExp(r.uuid).test(i))
                            return !0;
                        break;
                    }
                }
            }
        }
        catch (e_21_1) { e_21 = { error: e_21_1 }; }
        finally {
            try {
                if (e_22_1 && !e_22_1.done && (_a = e_22.return)) _a.call(e_22);
            }
            finally { if (e_21) throw e_21.error; }
        }
    };
    return is;
}()); function Se(i) { return i.replace(/-/g, "").toLowerCase(); } function ss(i, e) { return Se(i) === Se(e); } function De(i, e) { var t = Se(i), r = Se(e); return t === r || t.startsWith("0000".concat(r)); } function ns(i) {
    var e_23, _a;
    var e = __assign(__assign({}, ee), i.flowControlOptions);
    try {
        for (var _b = __values(i.services), _c = _b.next(); !_c.done; _c = _b.next()) {
            var t = _c.value;
            if (i.isServiceAllowed && !i.isServiceAllowed(t) || !De(i.getServiceUuid(t), e.serviceUUID))
                continue;
            var r = i.getCharacteristics(t);
            if (!r)
                continue;
            var s = r.find(function (c) { return De(i.getCharacteristicUuid(c), e.writeCharacteristicUUID); }), n = r.find(function (c) { return De(i.getCharacteristicUuid(c), e.readCharacteristicUUID); }), o = r.find(function (c) { return De(i.getCharacteristicUuid(c), e.flowControlCharacteristicUUID); });
            if (s && n && o)
                return { service: t, write: s, read: n, flowControl: o };
        }
    }
    catch (e_23_1) { e_23 = { error: e_23_1 }; }
    finally {
        try {
            if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
        }
        finally { if (e_23) throw e_23.error; }
    }
} var os = (function () {
    function class_8(i) {
        if (i === void 0) { i = {}; }
        k(this, "mtu"), k(this, "mtuPayloadOverhead"), k(this, "credit", 0), k(this, "creditWaitTimeout"), k(this, "sleep"), k(this, "now"), k(this, "writePromise", Promise.resolve());
        var e, t, r, s, n;
        var o = (e = i.initialMtu) != null ? e : ee.initialMtu;
        this.mtu = o > 0 ? o : ee.initialMtu;
        var c = (t = i.mtuPayloadOverhead) != null ? t : ee.mtuPayloadOverhead;
        this.mtuPayloadOverhead = c >= 0 ? c : ee.mtuPayloadOverhead, this.creditWaitTimeout = (r = i.creditWaitTimeout) != null ? r : ee.creditWaitTimeout, this.sleep = (s = i.sleep) != null ? s : function (a) { return new Promise(function (d) { return setTimeout(d, a); }); }, this.now = (n = i.now) != null ? n : function () { return Date.now(); };
    }
    class_8.prototype.state = function () { return { mtu: this.mtu, payloadMtu: this.payloadMtu(), credit: this.credit }; };
    class_8.prototype.parseNotifyPacket = function (i) { if (i.length !== 0)
        switch ((console.log("[BLE FC] notify", Array.from(i)), i[0])) {
            case 1: {
                if (i.length >= 2) {
                    var e = i[1];
                    e > this.credit ? this.credit = e : this.credit += e, console.log("[BLE FC] credit:", this.credit);
                }
                break;
            }
            case 2: {
                if (i.length >= 3) {
                    var e = i[1] | i[2] << 8;
                    e > 0 && (this.mtu = e), console.log("[BLE FC] mtu:", this.mtu);
                }
                break;
            }
        } };
    class_8.prototype.onNotify = function (i) { this.parseNotifyPacket(i); };
    class_8.prototype.write = function (i, e) {
        return __awaiter(this, void 0, void 0, function () {
            var t;
            var _this = this;
            return __generator(this, function (_a) {
                t = this.writePromise.catch(function () { }).then(function () { return _this.writeUnlocked(i, e); });
                return [2, (this.writePromise = t, t)];
            });
        });
    };
    class_8.prototype.writeUnlocked = function (i, e) {
        return __awaiter(this, void 0, void 0, function () { var t, r, s; return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    t = 0;
                    _a.label = 1;
                case 1:
                    if (!(t < i.length)) return [3, 5];
                    return [4, this.waitForCredit()];
                case 2:
                    _a.sent();
                    r = this.payloadMtu();
                    this.credit -= 1;
                    s = i.slice(t, t + r);
                    console.log("[BLE FC] write chunk:", s.length, "credit:", this.credit);
                    return [4, e.writeChunk(s)];
                case 3:
                    _a.sent(), t += r;
                    _a.label = 4;
                case 4: return [3, 1];
                case 5: return [2];
            }
        }); });
    };
    class_8.prototype.payloadMtu = function () { var i = this.mtu - this.mtuPayloadOverhead; return i > 0 ? i : 1; };
    class_8.prototype.waitForCredit = function () {
        return __awaiter(this, void 0, void 0, function () { var i; return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    i = this.now();
                    _a.label = 1;
                case 1:
                    if (!(this.credit <= 0)) return [3, 4];
                    if (this.creditWaitTimeout > 0 && this.now() - i >= this.creditWaitTimeout)
                        throw new Error("Timeout waiting for BLE flow-control credit");
                    return [4, this.sleep(20)];
                case 2:
                    _a.sent();
                    _a.label = 3;
                case 3: return [3, 1];
                case 4: return [2];
            }
        }); });
    };
    return class_8;
}()); });
var Fr = y(function (Ot) { Ot.promiseFinally = function (i, e) { var t = function (s) { return (e(), s); }, r = function (s) { return (e(), Promise.reject(s)); }; return Promise.resolve(i).then(t, r); }; Ot.toError = function (i) { return (i = typeof i == "function" ? i() : i, typeof i == "string" ? new Error(i) : i); }; });
var Tt = y(function (sn, Rr) { var _a = Fr(), cs = _a.promiseFinally, as = _a.toError; Rr.exports = (function () {
    function jt() {
        this._id = null, this._delay = null;
    }
    jt.set = function (e, t) { return new jt().set(e, t); };
    jt.wrap = function (e, t, r) { return new jt().wrap(e, t, r); };
    Object.defineProperty(jt.prototype, "id", {
        get: function () { return this._id; },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(jt.prototype, "delay", {
        get: function () { return this._delay; },
        enumerable: false,
        configurable: true
    });
    jt.prototype.set = function (e, t) {
        var _this = this;
        if (t === void 0) { t = ""; }
        return new Promise(function (r, s) { _this.clear(); var n = t ? function () { return s(as(t)); } : r; _this._id = setTimeout(n, e), _this._delay = e; });
    };
    jt.prototype.wrap = function (e, t, r) {
        var _this = this;
        if (r === void 0) { r = ""; }
        var s = cs(e, function () { return _this.clear(); }), n = this.set(t, r);
        return Promise.race([s, n]);
    };
    jt.prototype.clear = function () { this._id && clearTimeout(this._id); };
    return jt;
}()); });
var zr = y(function (Ke) {
    "use strict";
    Object.defineProperty(Ke, "__esModule", { value: !0 });
    Ke.MiniAppDiscovery = void 0;
    var us = Ut(), ds = Xe();
    function ls(i) { var e = i.advertisData; if (e && !(e.byteLength < 8))
        return Array.from(new Uint8Array(e).slice(2, 8), function (r) { return r.toString(16).padStart(2, "0"); }).join(":").toUpperCase(); var t = i.deviceId; return t.includes(":") ? t.toUpperCase() : t.length === 12 ? t.match(/.{2}/g).join(":").toUpperCase() : t; }
    var qt = (function () {
        function class_9(e, t) {
            var _this = this;
            Object.defineProperty(this, "api", { enumerable: !0, configurable: !0, writable: !0, value: e }), Object.defineProperty(this, "options", { enumerable: !0, configurable: !0, writable: !0, value: t }), Object.defineProperty(this, "scan", { enumerable: !0, configurable: !0, writable: !0, value: void 0 }), Object.defineProperty(this, "callback", { enumerable: !0, configurable: !0, writable: !0, value: void 0 }), e.onBluetoothDeviceFound(function (r) { return _this.deliver(r.devices); });
        }
        class_9.prototype.discovered = function (e) { this.callback = e; };
        class_9.prototype.deliver = function (e) {
            return __awaiter(this, void 0, void 0, function () {
                var t, r, s, _a;
                var _this = this;
                return __generator(this, function (_b) {
                    switch (_b.label) {
                        case 0:
                            t = this.scan, r = [];
                            t != null && t.found && e.length && (t.batch = r, t.found({ devices: e }), t.batch = []);
                            s = [];
                            e.forEach(function (n, o) { var c, a, d; var l = ((c = r[o]) === null || c === void 0 ? void 0 : c.name) || n.name || n.localName; !l && ((a = _this.options) === null || a === void 0 ? void 0 : a.allowNoName) === !1 || s.push(new ds.JluetoothDevice({ origin: n, name: l || "Unknown", deviceId: n.deviceId, rssi: n.RSSI, mac: ((d = r[o]) === null || d === void 0 ? void 0 : d.macAddress) || ls(n), advertisData: n.advertisData })); });
                            _a = s.length && this.callback;
                            if (!_a) return [3, 2];
                            return [4, this.callback(s)];
                        case 1:
                            _a = (_b.sent());
                            _b.label = 2;
                        case 2:
                            _a;
                            return [2];
                    }
                });
            });
        };
        class_9.prototype.start = function (e) {
            var _this = this;
            var t = { batch: [] };
            return new Promise(function (r, s) { var n; var o = function (a, d) { _this.scan === t && (_this.scan = void 0), s(a), d(new Error("PSDK discovery setup failed")); }, c = { openBluetoothAdapter: function (_a) {
                    var a = _a.success, d = _a.fail;
                    e().then(function () { return a({}); }, function (l) { return o(l, d); });
                }, onBluetoothDeviceFound: function (a) { t.found = a; }, offBluetoothDeviceFound: function () { t.found = void 0; }, startBluetoothDevicesDiscovery: function (_a) {
                    var a = _a.allowDuplicatesKey, d = _a.interval, l = _a.success, f = _a.fail;
                    _this.release(), _this.scan = t;
                    try {
                        _this.api.startBluetoothDevicesDiscovery({ allowDuplicatesKey: a, interval: d, success: function () { l({}), r(); }, fail: function (v) { return o(v, f); } });
                    }
                    catch (v) {
                        o(v, f);
                    }
                }, stopBluetoothDevicesDiscovery: function (_a) {
                    var a = _a.success;
                    return a({});
                } }; t.reader = (0, us.createMiniAppALLBlue)({ api: c }).discover({ transport: "ble", filter: function (a) { return (t.batch.push(a), !1); } }).getReader(), (n = t.reader.closed) === null || n === void 0 || n.catch(function (a) { _this.scan === t && (_this.scan = void 0), s(a); }); });
        };
        class_9.prototype.stop = function () {
            return __awaiter(this, void 0, void 0, function () {
                var e, t;
                var _this = this;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            e = this.scan;
                            return [4, new Promise(function (r, s) { _this.api.stopBluetoothDevicesDiscovery({ success: r, fail: s }); })];
                        case 1:
                            t = _a.sent();
                            return [2, (this.scan === e && this.release(), t)];
                    }
                });
            });
        };
        class_9.prototype.release = function () { var e = this.scan; this.scan = void 0, e && e.reader.cancel().catch(function () { }); };
        return class_9;
    }());
    Ke.MiniAppDiscovery = qt;
});
var Ft = y(function (z) {
    "use strict";
    var hs = z && z.__importDefault || function (i) { return i && i.__esModule ? i : { default: i }; };
    Object.defineProperty(z, "__esModule", { value: !0 });
    z.MiniAppDiscovery = z.MiniAppConnection = void 0;
    var Hr = Ut(), Wt = Xe(), fs = hs(Tt()), te = (function (_super) {
        __extends(i, _super);
        function i(e) {
            var _this = this;
            _this = _super.call(this, String(e)) || this, Object.defineProperty(_this, "reason", { enumerable: !0, configurable: !0, writable: !0, value: e }), Object.setPrototypeOf(_this, i.prototype);
            return _this;
        }
        return i;
    }(Hr.IoError));
    function Nt(i) {
        return __awaiter(this, void 0, void 0, function () { var e_24; return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, 2, , 3]);
                    return [4, i];
                case 1: return [2, _a.sent()];
                case 2:
                    e_24 = _a.sent();
                    throw e_24 instanceof te ? e_24.reason : e_24;
                case 3: return [2];
            }
        }); });
    }
    var xt = (function () {
        function class_10(e, t, r) {
            var _this = this;
            var s;
            Object.defineProperty(this, "api", { enumerable: !0, configurable: !0, writable: !0, value: e }), Object.defineProperty(this, "platform", { enumerable: !0, configurable: !0, writable: !0, value: t }), Object.defineProperty(this, "channel", { enumerable: !0, configurable: !0, writable: !0, value: void 0 }), Object.defineProperty(this, "writing", { enumerable: !0, configurable: !0, writable: !0, value: !1 }), Object.defineProperty(this, "flow", { enumerable: !0, configurable: !0, writable: !0, value: void 0 }), Object.defineProperty(this, "ready", { enumerable: !0, configurable: !0, writable: !0, value: void 0 }), Object.defineProperty(this, "state", { enumerable: !0, configurable: !0, writable: !0, value: "CONNECTED" }), Object.defineProperty(this, "packets", { enumerable: !0, configurable: !0, writable: !0, value: [] }), Object.defineProperty(this, "callback", { enumerable: !0, configurable: !0, writable: !0, value: void 0 }), Object.defineProperty(this, "device", { enumerable: !0, configurable: !0, writable: !0, value: void 0 }), Object.defineProperty(this, "pair", { enumerable: !0, configurable: !0, writable: !0, value: void 0 }), Object.defineProperty(this, "negotiatedMtu", { enumerable: !0, configurable: !0, writable: !0, value: void 0 }), this.device = r.device, this.pair = r.scpair, this.negotiatedMtu = r.negotiatedMtu, !((s = r.flowControl) === null || s === void 0) && s.enabled && this.pair.flowControl && (this.flow = new Wt.BleFlowControlWriter(r.flowControl)), this.channel = this.createChannel(), e.onBLECharacteristicValueChange(function (n) { var o = _this.receive(n.characteristicId, n.value); if (_this.platform !== "uniapp")
                return o; }), e.onBLEConnectionStateChange(function (n) { _this.state = n.connected ? "CONNECTED" : "DISCONNECTED"; }), this.ready = this.subscribe(), this.ready.catch(function () { });
        }
        class_10.prototype.createChannel = function () {
            var _this = this;
            var _a = this.pair, e = _a.service, t = _a.write, r = _a.read, s = _a.flowControl, n = { writeBLECharacteristicValue: function (c) { _this.api.writeBLECharacteristicValue(__assign(__assign({}, c), { success: function (a) { return a.errMsg.indexOf("ok") === -1 ? c.fail(new te(a.errMsg)) : c.success({}); }, fail: function (a) { return c.fail(new te(a)); } })); }, notifyBLECharacteristicValueChange: function (c) { _this.api.notifyBLECharacteristicValueChange(__assign(__assign({}, c), { success: function () { return c.success({}); }, fail: function (a) { return c.fail(new te(a)); } })); }, closeBLEConnection: function (c) { _this.api.closeBLEConnection(__assign(__assign({}, c), { success: function () { return c.success({}); }, fail: function (a) { return c.fail(new te(a)); } })); } }, o = new Hr.MiniAppBleChannel(n, this.device.deviceId, { transport: "ble", deviceId: this.device.deviceId, writeWithResponse: !1, ringCapacity: 1 }, { serviceId: e.uuid, write: { uuid: t.uuid, properties: { write: !0 } }, input: r && { uuid: r.uuid, properties: { notify: !0 } }, flow: this.platform === "uniapp" && s ? { uuid: s.uuid, properties: { notify: !0 } } : void 0, ivt: !1 }, this.negotiatedMtu > 0);
            return this.negotiatedMtu > 0 && o.mtu(this.negotiatedMtu), o;
        };
        class_10.prototype.subscribe = function () {
            return __awaiter(this, void 0, void 0, function () {
                var e, _a;
                var _this = this;
                return __generator(this, function (_b) {
                    switch (_b.label) {
                        case 0: return [4, Nt(this.channel.start(0, function (t) { return t(); }))];
                        case 1:
                            _b.sent();
                            _a = this.pair.flowControl && (this.platform !== "uniapp" || ((e = this.pair.read) === null || e === void 0 ? void 0 : e.uuid) === this.pair.flowControl.uuid);
                            if (!_a) return [3, 3];
                            return [4, new Promise(function (t, r) { return _this.api.notifyBLECharacteristicValueChange(__assign(__assign({}, _this.address(_this.pair.flowControl.uuid)), { state: !0, success: function () { return t(); }, fail: r })); })];
                        case 2:
                            _a = (_b.sent());
                            _b.label = 3;
                        case 3:
                            _a;
                            return [2];
                    }
                });
            });
        };
        class_10.prototype.address = function (e) { return { deviceId: this.device.deviceId, serviceId: this.pair.service.uuid, characteristicId: e }; };
        class_10.prototype.receive = function (e, t) {
            return __awaiter(this, void 0, void 0, function () { var r, _a, _b, _c; return __generator(this, function (_d) {
                switch (_d.label) {
                    case 0:
                        if (!this.pair)
                            return [2];
                        r = new Uint8Array(t);
                        if (e && this.flow && (0, Wt.isBleUuidMatch)(e, this.pair.flowControl.uuid)) {
                            this.flow.onNotify(r);
                            return [2];
                        }
                        _a = !this.pair.read || e && !(0, Wt.isBleUuidMatch)(e, this.pair.read.uuid);
                        if (_a) return [3, 5];
                        _b = this.callback;
                        if (!_b) return [3, 4];
                        if (!(this.platform === "uniapp")) return [3, 1];
                        _c = this.callback(r);
                        return [3, 3];
                    case 1: return [4, this.callback(r)];
                    case 2:
                        _c = _d.sent();
                        _d.label = 3;
                    case 3:
                        _b = (_c);
                        _d.label = 4;
                    case 4:
                        _a = (_b, this.packets.push(r));
                        _d.label = 5;
                    case 5:
                        _a;
                        return [2];
                }
            }); });
        };
        class_10.prototype.notify = function (e) { this.callback = e; };
        class_10.prototype.origin = function () { return this.device; };
        class_10.prototype.connectionState = function () { return this.state; };
        class_10.prototype.deviceName = function () { return this.device.localName || this.device.name || "NONE"; };
        class_10.prototype.canRead = function () { return this.pair.read != null; };
        class_10.prototype.flush = function () { this.packets.length = 0; };
        class_10.prototype.read = function (e) {
            return __awaiter(this, void 0, void 0, function () {
                var t, r, s;
                var _this = this;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            if (this.flush(), !this.canRead())
                                throw "the connect device not support read operation: service id: [".concat(this.pair.service.uuid, "]");
                            return [4, new Promise(function (n, o) { return _this.api.readBLECharacteristicValue(__assign(__assign({}, _this.address(_this.pair.read.uuid)), { success: function (c) { return c.errMsg.indexOf("ok") === -1 ? o(c.errMsg) : n(); }, fail: o })); })];
                        case 1:
                            _a.sent();
                            r = (t = e == null ? void 0 : e.timeout) !== null && t !== void 0 ? t : 5e3, s = Date.now();
                            _a.label = 2;
                        case 2:
                            if (Date.now() - s > r)
                                return [2, new Uint8Array];
                            if (this.packets.length)
                                return [2, new Uint8Array(this.packets.pop())];
                            return [4, fs.default.set(100)];
                        case 3:
                            _a.sent();
                            _a.label = 4;
                        case 4: return [3, 2];
                        case 5: return [2];
                    }
                });
            });
        };
        class_10.prototype.write = function (e) {
            return __awaiter(this, void 0, void 0, function () {
                var _a;
                var _this = this;
                return __generator(this, function (_b) {
                    switch (_b.label) {
                        case 0:
                            _a = (this.flow || this.platform === "uniapp");
                            if (!_a) return [3, 2];
                            return [4, this.ready];
                        case 1:
                            _a = (_b.sent());
                            _b.label = 2;
                        case 2: return [2, (_a, this.flow ? this.flow.write(e, { writeChunk: function (t) { return _this.writePacket(t); } }) : this.writePacket(e))];
                    }
                });
            });
        };
        class_10.prototype.writePacket = function (e) {
            return __awaiter(this, void 0, void 0, function () {
                var t;
                var _this = this;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            t = this.platform === "uniapp" ? Uint8Array.from(e) : new Uint8Array(e.buffer);
                            if (!(!this.writing && t.length && t.length <= this.channel.maxPacketSize)) return [3, 4];
                            this.writing = !0;
                            _a.label = 1;
                        case 1:
                            _a.trys.push([1, , 3, 4]);
                            return [4, Nt(this.channel.write(t, { mode: "single-packet" }))];
                        case 2: return [2, _a.sent()];
                        case 3:
                            this.writing = !1;
                            return [7];
                        case 4: return [4, Promise.resolve()];
                        case 5:
                            _a.sent();
                            return [4, new Promise(function (r, s) { return _this.api.writeBLECharacteristicValue(__assign(__assign({}, _this.address(_this.pair.write.uuid)), { writeType: "writeNoResponse", value: t.buffer, success: function (n) { return n.errMsg.indexOf("ok") === -1 ? s(n.errMsg) : r(); }, fail: s })); })];
                        case 6:
                            _a.sent();
                            return [2];
                    }
                });
            });
        };
        class_10.prototype.disconnect = function () {
            return __awaiter(this, void 0, void 0, function () { var e_25; return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 3, , 4]);
                        return [4, Promise.resolve()];
                    case 1:
                        _a.sent();
                        return [4, Nt(this.channel.close())];
                    case 2:
                        _a.sent();
                        return [3, 4];
                    case 3:
                        e_25 = _a.sent();
                        throw this.channel = this.createChannel(), e_25;
                    case 4:
                        this.state = "DISCONNECTED", this.device = null, this.pair = null;
                        return [2];
                }
            }); });
        };
        return class_10;
    }());
    z.MiniAppConnection = xt;
    var ps = zr();
    Object.defineProperty(z, "MiniAppDiscovery", { enumerable: !0, get: function () { return ps.MiniAppDiscovery; } });
});
var ws = {};
ei(ws, { WechatBleBluetooth: function () { return Rt; }, WechatBleConnectedDevice: function () { return Le; } });
module.exports = ti(ws);
var Vr = ke(Ft());
var Le = (function () {
    function Le(e) {
        u(this, "connection");
        this.connection = new Vr.MiniAppConnection(wx, "wechat", e);
    }
    Le.prototype.notify = function (e) { this.connection.notify(e); };
    Le.prototype.origin = function () { return this.connection.origin(); };
    Le.prototype.connectionState = function () { return this.connection.connectionState(); };
    Le.prototype.deviceName = function () { return this.connection.deviceName(); };
    Le.prototype.disconnect = function () { return this.connection.disconnect(); };
    Le.prototype.canRead = function () { return this.connection.canRead(); };
    Le.prototype.read = function (e) { return this.connection.read(e); };
    Le.prototype.write = function (e) { return this.connection.write(e); };
    Le.prototype.flush = function () { this.connection.flush(); };
    return Le;
}());
var Gr = ke(Ft()), H = ke(Xe()), re = ke(Tt());
var $r = 247, Rt = (function () {
    function class_11(e) {
        u(this, "options");
        u(this, "discovery");
        u(this, "connectedDevice");
        this.options = e, this.discovery = new Gr.MiniAppDiscovery(wx, e);
    }
    class_11.prototype.isDiscovery = function () {
        return __awaiter(this, void 0, void 0, function () { return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4, this.bluetoothAdapterState()];
                case 1: return [2, (_a.sent()).discovering || !1];
            }
        }); });
    };
    class_11.prototype.isConnected = function () { return this.connectedDevice ? this.connectedDevice.connectionState() === "CONNECTED" : !1; };
    class_11.prototype.bluetoothAdapterState = function () { return new Promise(function (e, t) { wx.getBluetoothAdapterState({ success: function (r) { return e(r); }, fail: function (r) { return t(r); } }); }); };
    class_11.prototype.connect = function (e, t) {
        return __awaiter(this, void 0, void 0, function () { var d, l, r, s, n, o, c, a; return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if (!this.isConnected()) return [3, 2];
                    if (!((d = t == null ? void 0 : t.autoSwitchDevice) != null && d))
                        return [2, this.connectedDevice];
                    return [4, this.connectedDevice.disconnect()];
                case 1:
                    _a.sent();
                    _a.label = 2;
                case 2:
                    r = e.origin;
                    return [4, this.stopDiscovery().catch(function () { })];
                case 3:
                    _a.sent();
                    return [4, re.default.set(300)];
                case 4:
                    _a.sent();
                    return [4, this.createBLEConnectionWithRetry({ deviceId: r.deviceId, timeout: t == null ? void 0 : t.timeout })];
                case 5:
                    _a.sent();
                    return [4, re.default.set(500)];
                case 6:
                    _a.sent();
                    return [4, this.setBLEMTU(r.deviceId)];
                case 7:
                    s = _a.sent();
                    return [4, this.getBLEDeviceServices({ deviceId: r.deviceId })];
                case 8:
                    n = _a.sent();
                    return [4, this.findSCPair({ deviceId: r.deviceId, services: n })];
                case 9:
                    o = _a.sent();
                    if (!o)
                        return [2, Promise.reject("Can not get write characteristic by device: ".concat(e.name))];
                    c = (l = this.options) == null ? void 0 : l.flowControl;
                    c != null && c.enabled && s > 0 && (c = __assign(__assign({}, c), { initialMtu: s }));
                    a = { device: r, scpair: o, flowControl: c, negotiatedMtu: s };
                    this.connectedDevice = new Le(a);
                    return [4, this.stopDiscovery().catch(function () { })];
                case 10: return [2, (_a.sent(), Promise.resolve(this.connectedDevice))];
            }
        }); });
    };
    class_11.prototype.discovered = function (e) { this.discovery.discovered(e); };
    class_11.prototype.startDiscovery = function () {
        return __awaiter(this, void 0, void 0, function () {
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4, this.requestLocation()];
                    case 1:
                        _a.sent();
                        return [4, this.closeBluetoothAdapter()];
                    case 2:
                        _a.sent();
                        return [4, re.default.set(300)];
                    case 3: return [2, (_a.sent(), this.discovery.start(function () { return __awaiter(_this, void 0, void 0, function () { var e, _a, _b; return __generator(this, function (_c) {
                            switch (_c.label) {
                                case 0: return [4, this.openBluetoothAdapter()];
                                case 1:
                                    _c.sent();
                                    return [4, this.bluetoothAdapterState()];
                                case 2:
                                    e = _c.sent();
                                    _a = e.available;
                                    if (_a) return [3, 4];
                                    return [4, re.default.set(500)];
                                case 3:
                                    _a = (_c.sent());
                                    _c.label = 4;
                                case 4:
                                    _a;
                                    _b = e.discovering;
                                    if (!_b) return [3, 7];
                                    return [4, this.stopDiscovery()];
                                case 5:
                                    _c.sent();
                                    return [4, re.default.set(500)];
                                case 6:
                                    _b = (_c.sent());
                                    _c.label = 7;
                                case 7:
                                    _b;
                                    return [2];
                            }
                        }); }); }))];
                }
            });
        });
    };
    class_11.prototype.stopDiscovery = function () { return this.discovery.stop(); };
    class_11.prototype.openBluetoothAdapter = function () {
        return __awaiter(this, void 0, void 0, function () { return __generator(this, function (_a) {
            return [2, new Promise(function (e, t) { wx.openBluetoothAdapter({ success: function (r) { if (r.errMsg && r.errMsg.indexOf("ok") == -1) {
                        t(r);
                        return;
                    } e(); }, fail: function (r) { return t(r); } }); })];
        }); });
    };
    class_11.prototype.closeBluetoothAdapter = function () {
        return __awaiter(this, void 0, void 0, function () { return __generator(this, function (_a) {
            return [2, new Promise(function (e, t) { wx.closeBluetoothAdapter({ success: function (r) { if (r.errMsg && r.errMsg.indexOf("ok") == -1) {
                        t(r);
                        return;
                    } e(); }, fail: function (r) { return t(r); } }); })];
        }); });
    };
    class_11.prototype.createBLEConnection = function (e) {
        return __awaiter(this, void 0, void 0, function () { return __generator(this, function (_a) {
            return [2, new Promise(function (t, r) { wx.createBLEConnection({ deviceId: e.deviceId, timeout: e.timeout, success: function () { return t(); }, fail: function (s) { return r(s); } }); })];
        }); });
    };
    class_11.prototype.createBLEConnectionWithRetry = function (e) {
        return __awaiter(this, void 0, void 0, function () { var t, r, s_3; return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    r = 0;
                    _a.label = 1;
                case 1:
                    if (!(r < 3)) return [3, 8];
                    _a.label = 2;
                case 2:
                    _a.trys.push([2, 4, , 7]);
                    return [4, this.createBLEConnection(e)];
                case 3:
                    _a.sent();
                    return [2];
                case 4:
                    s_3 = _a.sent();
                    if (t = s_3, r === 2)
                        throw s_3;
                    console.log("[BLE] createBLEConnection failed, retry ".concat(r + 1, "/2"), s_3);
                    return [4, this.closeBLEConnection(e.deviceId)];
                case 5:
                    _a.sent();
                    return [4, re.default.set(500)];
                case 6:
                    _a.sent();
                    return [3, 7];
                case 7:
                    r += 1;
                    return [3, 1];
                case 8: throw t;
            }
        }); });
    };
    class_11.prototype.closeBLEConnection = function (e) {
        return __awaiter(this, void 0, void 0, function () { return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4, new Promise(function (t) { wx.closeBLEConnection({ deviceId: e, success: function () { return t(); }, fail: function () { return t(); } }); })];
                case 1:
                    _a.sent();
                    return [2];
            }
        }); });
    };
    class_11.prototype.setBLEMTU = function (e) {
        return __awaiter(this, void 0, void 0, function () { return __generator(this, function (_a) {
            try {
                if (String(wx.getSystemInfoSync().platform).toLowerCase() !== "android")
                    return [2, 0];
            }
            catch (t) {
                return [2, 0];
            }
            return [2, typeof wx.setBLEMTU != "function" ? 0 : new Promise(function (t) { wx.setBLEMTU({ deviceId: e, mtu: $r, success: function () { return t($r); }, fail: function (r) { console.warn("[BLE] setBLEMTU failed; using default MTU", r), t(0); } }); })];
        }); });
    };
    class_11.prototype.getBLEDeviceServices = function (e) {
        return __awaiter(this, void 0, void 0, function () { return __generator(this, function (_a) {
            return [2, new Promise(function (t, r) { wx.getBLEDeviceServices({ deviceId: e.deviceId, success: function (s) { if (s.errMsg.indexOf("ok") == -1) {
                        r(s.errMsg);
                        return;
                    } t(s.services); }, fail: function (s) { return r(s); } }); })];
        }); });
    };
    class_11.prototype.getBLEDeviceCharacteristics = function (e) {
        return __awaiter(this, void 0, void 0, function () { return __generator(this, function (_a) {
            return [2, new Promise(function (t, r) { wx.getBLEDeviceCharacteristics({ deviceId: e.deviceId, serviceId: e.serviceId, success: function (s) { if (s.errMsg.indexOf("ok") == -1) {
                        r(s.errMsg);
                        return;
                    } t(s.characteristics); }, fail: function (s) { return r(s); } }); })];
        }); });
    };
    class_11.prototype.requestLocation = function () {
        return __awaiter(this, void 0, void 0, function () { return __generator(this, function (_a) {
            return [2, new Promise(function (e, t) { wx.getLocation({ success: function () { return e(); }, fail: function (r) { return t(r); } }); })];
        }); });
    };
    class_11.prototype.findSCPair = function (e) {
        return __awaiter(this, void 0, void 0, function () {
            var r, s, n, o, c, a, d, l, f, v, p, g, t, _a, _b, h, w, e_26_1, _c, _d, h, w, b, B, w_2, w_2_1, M, w_3, w_3_1, M, _f, _g, h, b, _h, _j, h, w, b, B, _k, _l, h, b;
            var e_26, _m, e_27, _o, e_28, _p, e_29, _q, e_30, _s, e_31, _u, e_32, _v;
            var _this = this;
            return __generator(this, function (_w) {
                switch (_w.label) {
                    case 0:
                        t = new Map;
                        _w.label = 1;
                    case 1:
                        _w.trys.push([1, 6, 7, 8]);
                        _a = __values(e.services), _b = _a.next();
                        _w.label = 2;
                    case 2:
                        if (!!_b.done) return [3, 5];
                        h = _b.value;
                        return [4, this.getBLEDeviceCharacteristics({ deviceId: e.deviceId, serviceId: h.uuid })];
                    case 3:
                        w = _w.sent();
                        t.set(h.uuid, w);
                        _w.label = 4;
                    case 4:
                        _b = _a.next();
                        return [3, 2];
                    case 5: return [3, 8];
                    case 6:
                        e_26_1 = _w.sent();
                        e_26 = { error: e_26_1 };
                        return [3, 8];
                    case 7:
                        try {
                            if (_b && !_b.done && (_m = _a.return)) _m.call(_a);
                        }
                        finally { if (e_26) throw e_26.error; }
                        return [7];
                    case 8:
                        if ((s = (r = this.options) == null ? void 0 : r.flowControl) != null && s.enabled)
                            return [2, (0, H.findBleFlowControlCharacteristics)({ services: e.services, flowControlOptions: this.options.flowControl, isServiceAllowed: function (h) { var w; return H.TBluetoothHelpers.isAllowServices(h.uuid, (w = _this.options) == null ? void 0 : w.allowServices); }, getServiceUuid: function (h) { return h.uuid; }, getCharacteristics: function (h) { return t.get(h.uuid); }, getCharacteristicUuid: function (h) { return h.uuid; } })];
                        if ((n = this.options) != null && n.allowedWriteCharacteristic && ((o = this.options) != null && o.allowedReadCharacteristic))
                            try {
                                for (_c = __values(e.services), _d = _c.next(); !_d.done; _d = _c.next()) {
                                    h = _d.value;
                                    if (!H.TBluetoothHelpers.isAllowServices(h.uuid, (c = this.options) == null ? void 0 : c.allowServices))
                                        continue;
                                    w = t.get(h.uuid), b = null, B = null;
                                    try {
                                        for (w_2 = (e_28 = void 0, __values(w)), w_2_1 = w_2.next(); !w_2_1.done; w_2_1 = w_2.next()) {
                                            M = w_2_1.value;
                                            ((a = this.options) == null ? void 0 : a.allowedWriteCharacteristic.toLowerCase()) == M.uuid.toLowerCase() && (b = M);
                                        }
                                    }
                                    catch (e_28_1) { e_28 = { error: e_28_1 }; }
                                    finally {
                                        try {
                                            if (w_2_1 && !w_2_1.done && (_p = w_2.return)) _p.call(w_2);
                                        }
                                        finally { if (e_28) throw e_28.error; }
                                    }
                                    try {
                                        for (w_3 = (e_29 = void 0, __values(w)), w_3_1 = w_3.next(); !w_3_1.done; w_3_1 = w_3.next()) {
                                            M = w_3_1.value;
                                            ((d = this.options) == null ? void 0 : d.allowedReadCharacteristic.toLowerCase()) == M.uuid.toLowerCase() && (B = M);
                                        }
                                    }
                                    catch (e_29_1) { e_29 = { error: e_29_1 }; }
                                    finally {
                                        try {
                                            if (w_3_1 && !w_3_1.done && (_q = w_3.return)) _q.call(w_3);
                                        }
                                        finally { if (e_29) throw e_29.error; }
                                    }
                                    if (b != null && B != null)
                                        return [2, { service: h, write: b, read: B }];
                                }
                            }
                            catch (e_27_1) { e_27 = { error: e_27_1 }; }
                            finally {
                                try {
                                    if (_d && !_d.done && (_o = _c.return)) _o.call(_c);
                                }
                                finally { if (e_27) throw e_27.error; }
                            }
                        try {
                            for (_f = __values(e.services), _g = _f.next(); !_g.done; _g = _f.next()) {
                                h = _g.value;
                                if (!H.TBluetoothHelpers.isAllowServices(h.uuid, (l = this.options) == null ? void 0 : l.allowServices))
                                    continue;
                                b = t.get(h.uuid).find(function (B) { var M = B.properties; return M.write && M.notify; });
                                if (b)
                                    return [2, { service: h, write: b, read: b }];
                            }
                        }
                        catch (e_30_1) { e_30 = { error: e_30_1 }; }
                        finally {
                            try {
                                if (_g && !_g.done && (_s = _f.return)) _s.call(_f);
                            }
                            finally { if (e_30) throw e_30.error; }
                        }
                        if ((v = (f = this.options) == null ? void 0 : f.allowDetectDifferentCharacteristic) == null || v)
                            try {
                                for (_h = __values(e.services), _j = _h.next(); !_j.done; _j = _h.next()) {
                                    h = _j.value;
                                    if (!H.TBluetoothHelpers.isAllowServices(h.uuid, (p = this.options) == null ? void 0 : p.allowServices))
                                        continue;
                                    w = t.get(h.uuid), b = w.find(function (M) { return M.properties.write; }), B = w.find(function (M) { return M.properties.notify; });
                                    if (b && B)
                                        return [2, { service: h, write: b, read: B }];
                                }
                            }
                            catch (e_31_1) { e_31 = { error: e_31_1 }; }
                            finally {
                                try {
                                    if (_j && !_j.done && (_u = _h.return)) _u.call(_h);
                                }
                                finally { if (e_31) throw e_31.error; }
                            }
                        else
                            try {
                                for (_k = __values(e.services), _l = _k.next(); !_l.done; _l = _k.next()) {
                                    h = _l.value;
                                    if (!H.TBluetoothHelpers.isAllowServices(h.uuid, (g = this.options) == null ? void 0 : g.allowServices))
                                        continue;
                                    b = t.get(h.uuid).find(function (B) { return B.properties.write; });
                                    if (b)
                                        return [2, { service: h, write: b }];
                                }
                            }
                            catch (e_32_1) { e_32 = { error: e_32_1 }; }
                            finally {
                                try {
                                    if (_l && !_l.done && (_v = _k.return)) _v.call(_k);
                                }
                                finally { if (e_32) throw e_32.error; }
                            }
                        return [2];
                }
            });
        });
    };
    return class_11;
}());
