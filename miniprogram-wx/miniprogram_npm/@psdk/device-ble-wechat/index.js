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
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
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
var xn = Object.create;
var Xe = Object.defineProperty;
var Nn = Object.getOwnPropertyDescriptor;
var Rn = Object.getOwnPropertyNames;
var Fn = Object.getPrototypeOf, zn = Object.prototype.hasOwnProperty;
var Hn = function (r, e, t) { return e in r ? Xe(r, e, { enumerable: !0, configurable: !0, writable: !0, value: t }) : r[e] = t; };
var y = function (r, e) { return function () { return (e || r((e = { exports: {} }).exports, e), e.exports); }; }, $n = function (r, e) { for (var t in e)
    Xe(r, t, { get: e[t], enumerable: !0 }); }, Vi = function (r, e, t, i) {
    var e_1, _b;
    if (e && typeof e == "object" || typeof e == "function") {
        var _loop_1 = function (s) {
            !zn.call(r, s) && s !== t && Xe(r, s, { get: function () { return e[s]; }, enumerable: !(i = Nn(e, s)) || i.enumerable });
        };
        try {
            for (var _d = __values(Rn(e)), _f = _d.next(); !_f.done; _f = _d.next()) {
                var s = _f.value;
                _loop_1(s);
            }
        }
        catch (e_1_1) { e_1 = { error: e_1_1 }; }
        finally {
            try {
                if (_f && !_f.done && (_b = _d.return)) _b.call(_d);
            }
            finally { if (e_1) throw e_1.error; }
        }
    }
    return r;
};
var At = function (r, e, t) { return (t = r != null ? xn(Fn(r)) : {}, Vi(e || !r || !r.__esModule ? Xe(t, "default", { value: r, enumerable: !0 }) : t, r)); }, Gn = function (r) { return Vi(Xe({}, "__esModule", { value: !0 }), r); };
var d = function (r, e, t) { return Hn(r, typeof e != "symbol" ? e + "" : e, t); };
var Ji = y(function (Sr) {
    "use strict";
    Object.defineProperty(Sr, "__esModule", { value: !0 });
    Sr.isBleChannel = Vn;
    function Vn(r) { return "readCharacteristic" in r && "mtu" in r && "profileInfo" in r && "watchMtu" in r; }
});
var Qi = y(function (Dt) {
    "use strict";
    Object.defineProperty(Dt, "__esModule", { value: !0 });
    Dt.AccessRequest = void 0;
    Dt.AccessRequest = { discover: function (r) { return ({ operation: "discover", transport: r }); }, localNetwork: function () { return ({ operation: "localNetwork" }); }, open: function (r) { return ({ operation: "open", endpoint: r }); }, select: function (r) { return ({ operation: "select", endpoint: r }); }, pair: function (r, e) { return (__assign(__assign({}, e), { operation: "pair", endpoint: r })); } };
});
var oe = y(function (E) {
    "use strict";
    Object.defineProperty(E, "__esModule", { value: !0 });
    E.CancelledError = E.ErrorCode = E.InternalError = E.IoError = E.BusyError = E.UnsupportedError = E.PacketTooBigError = E.DisconnectedError = E.TimeoutError = E.PermissionError = E.NotFoundError = E.InvalidArgumentError = E.ALLBlueError = void 0;
    E.abortError = Xi;
    E.throwIfAborted = Jn;
    E.errorFromStatus = Xn;
    var x = (function (_super) {
        __extends(x, _super);
        function x(t, i) {
            var _newTarget = this.constructor;
            var _this = _super.call(this, i) || this;
            d(_this, "status");
            _this.status = t, _this.name = _newTarget.name;
            return _this;
        }
        return x;
    }(Error));
    E.ALLBlueError = x;
    var Bt = (function (_super) {
        __extends(Bt, _super);
        function Bt(e) {
            return _super.call(this, -1, e) || this;
        }
        return Bt;
    }(x));
    E.InvalidArgumentError = Bt;
    var It = (function (_super) {
        __extends(It, _super);
        function It(e) {
            return _super.call(this, -2, e) || this;
        }
        return It;
    }(x));
    E.NotFoundError = It;
    var Lt = (function (_super) {
        __extends(Lt, _super);
        function Lt(e) {
            return _super.call(this, -3, e) || this;
        }
        return Lt;
    }(x));
    E.PermissionError = Lt;
    var Ke = (function (_super) {
        __extends(Ke, _super);
        function Ke(e) {
            return _super.call(this, -4, e) || this;
        }
        return Ke;
    }(x));
    E.TimeoutError = Ke;
    var qt = (function (_super) {
        __extends(qt, _super);
        function qt(e) {
            return _super.call(this, -5, e) || this;
        }
        return qt;
    }(x));
    E.DisconnectedError = qt;
    var jt = (function (_super) {
        __extends(jt, _super);
        function jt(e) {
            return _super.call(this, -6, e) || this;
        }
        return jt;
    }(x));
    E.PacketTooBigError = jt;
    var Ut = (function (_super) {
        __extends(Ut, _super);
        function Ut(e) {
            return _super.call(this, -7, e) || this;
        }
        return Ut;
    }(x));
    E.UnsupportedError = Ut;
    var Tt = (function (_super) {
        __extends(Tt, _super);
        function Tt(e) {
            return _super.call(this, -8, e) || this;
        }
        return Tt;
    }(x));
    E.BusyError = Tt;
    var Ot = (function (_super) {
        __extends(Ot, _super);
        function Ot(e) {
            return _super.call(this, -9, e) || this;
        }
        return Ot;
    }(x));
    E.IoError = Ot;
    var Wt = (function (_super) {
        __extends(Wt, _super);
        function Wt(e) {
            return _super.call(this, -10, e) || this;
        }
        return Wt;
    }(x));
    E.InternalError = Wt;
    E.ErrorCode = { CANCELLED: -11 };
    var Ye = (function (_super) {
        __extends(Ye, _super);
        function Ye(t) {
            if (t === void 0) { t = "Operation cancelled"; }
            var _this = _super.call(this, E.ErrorCode.CANCELLED, t) || this;
            d(_this, "code", E.ErrorCode.CANCELLED);
            return _this;
        }
        return Ye;
    }(x));
    E.CancelledError = Ye;
    function Xi(r) { var e = r == null ? void 0 : r.reason, t = e instanceof Error ? e.message : String(e != null ? e : "Operation cancelled"); if (e instanceof Error && e.name === "TimeoutError")
        return new Ke(t); var i = new Ye(t); return i.name = "AbortError", i.cause = e, i; }
    function Jn(r) { if (r != null && r.aborted)
        throw Xi(r); }
    var Qn = [Bt, It, Lt, Ke, qt, jt, Ut, Tt, Ot, Wt, Ye];
    function Xn(r, e) { var t = Qn[-r - 1]; return t ? new t(e) : new x(r, e); }
});
var xt = y(function (Cr) {
    "use strict";
    Object.defineProperty(Cr, "__esModule", { value: !0 });
    Cr.abortable = Kn;
    var Pr = oe();
    function Kn(r, e, t, i) {
        return __awaiter(this, void 0, void 0, function () {
            var s, n;
            var _this = this;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        if ((0, Pr.throwIfAborted)(r), !r)
                            return [2, e()];
                        n = new Promise(function (o, c) { s = function () { c((0, Pr.abortError)(r)), t == null || t(); }, r.addEventListener("abort", s, { once: !0 }); });
                        _b.label = 1;
                    case 1:
                        _b.trys.push([1, , 3, 4]);
                        return [4, Promise.race([n, e().then(function (o) { return __awaiter(_this, void 0, void 0, function () { return __generator(this, function (_b) {
                                    switch (_b.label) {
                                        case 0:
                                            if (!r.aborted) return [3, 2];
                                            return [4, (i == null ? void 0 : i(o))];
                                        case 1: throw _b.sent(), (0, Pr.abortError)(r);
                                        case 2: return [2, o];
                                    }
                                }); }); })])];
                    case 2: return [2, _b.sent()];
                    case 3:
                        r.removeEventListener("abort", s);
                        return [7];
                    case 4: return [2];
                }
            });
        });
    }
});
var Yi = y(function (Ki) {
    "use strict";
    Object.defineProperty(Ki, "__esModule", { value: !0 });
});
var Ar = y(function (Ue) {
    "use strict";
    Object.defineProperty(Ue, "__esModule", { value: !0 });
    Ue.WriteProgress = Ue.SerialWrites = void 0;
    var ue = oe();
    function Zi(r) { return r.reason instanceof Error ? r.reason : (0, ue.abortError)(r); }
    var Mr = (function () {
        function Mr() {
            d(this, "tail", Promise.resolve());
            d(this, "tickets", new Set);
        }
        Mr.prototype.run = function (e, t) {
            var _this = this;
            if (e != null && e.aborted)
                return Promise.reject((0, ue.abortError)(e));
            var i = new AbortController, s = function () { return i.abort((0, ue.abortError)(e)); };
            e == null || e.addEventListener("abort", s, { once: !0 }), this.tickets.add(i);
            var n = !1, o = this.tail.then(function () { if (n = !0, i.signal.aborted)
                throw Zi(i.signal); return t(i.signal); });
            return this.tail = o.catch(function () { }), new Promise(function (c, a) { var u = function () { n || (_this.tickets.delete(i), a(Zi(i.signal))); }; i.signal.addEventListener("abort", u, { once: !0 }), o.then(c, a).then(function () { _this.tickets.delete(i), e == null || e.removeEventListener("abort", s), i.signal.removeEventListener("abort", u); }); });
        };
        Mr.prototype.cancel = function (e) {
            var e_2, _b;
            if (e === void 0) { e = new ue.CancelledError("Write cancelled"); }
            try {
                for (var _d = __values(Array.from(this.tickets)), _f = _d.next(); !_f.done; _f = _d.next()) {
                    var t = _f.value;
                    t.abort(e);
                }
            }
            catch (e_2_1) { e_2 = { error: e_2_1 }; }
            finally {
                try {
                    if (_f && !_f.done && (_b = _d.return)) _b.call(_d);
                }
                finally { if (e_2) throw e_2.error; }
            }
        };
        return Mr;
    }());
    Ue.SerialWrites = Mr;
    var kr = (function () {
        function class_1(e, t, i, s) {
            d(this, "total");
            d(this, "confirmation");
            d(this, "observable");
            d(this, "onSubmitted");
            d(this, "confirmed", 0);
            d(this, "attempted", 0);
            d(this, "observedAttempt", !1);
            d(this, "notified", !1);
            d(this, "callbackFailure");
            this.total = e, this.confirmation = t, this.observable = i, this.onSubmitted = s;
        }
        class_1.prototype.setConfirmation = function (e) { this.confirmation = e; };
        class_1.prototype.startPacket = function (e) { this.attempted = e, this.observedAttempt = !1; };
        class_1.prototype.submitted = function () { var e; if (this.observable && (this.observedAttempt = !0, !(this.notified || this.confirmed + this.attempted !== this.total))) {
            this.notified = !0;
            try {
                (e = this.onSubmitted) == null || e.call(this);
            }
            catch (t) {
                this.callbackFailure = { error: t };
            }
        } };
        class_1.prototype.completePacket = function (e, t) {
            if (e === void 0) { e = this.attempted; }
            if (t === void 0) { t = !1; }
            if (!Number.isSafeInteger(e) || e < 0 || e > this.attempted)
                throw new ue.InvalidArgumentError("Invalid host write count");
            this.confirmed += e, this.attempted = t ? this.attempted - e : 0;
        };
        class_1.prototype.result = function () { if (this.callbackFailure)
            throw this.callbackFailure.error; return this.finish(); };
        class_1.prototype.failure = function (e) { if (this.callbackFailure)
            throw this.callbackFailure.error; return e instanceof ue.CancelledError && e.cause instanceof ue.DisconnectedError && (e = e.cause), this.finish(e instanceof Error ? e : new Error(String(e))); };
        class_1.prototype.finish = function (e) { return __assign({ outcome: e instanceof ue.CancelledError || (e == null ? void 0 : e.name) === "AbortError" ? "cancelled" : e ? "failure" : "success", confirmation: this.confirmation, confirmedBytes: this.confirmed, submittedUnknownBytes: this.observedAttempt || !this.attempted ? this.attempted : null, unsubmittedBytes: this.total - this.confirmed - this.attempted, observesSubmission: this.observable }, e && { error: e }); };
        return class_1;
    }());
    Ue.WriteProgress = kr;
});
var Nt = y(function (Te) {
    "use strict";
    Object.defineProperty(Te, "__esModule", { value: !0 });
    Te.Broadcast = void 0;
    Te.readable = es;
    Te.writable = Yn;
    function es(r, e, t, i) {
        var _b;
        if (t === void 0) { t = 1; }
        if (typeof globalThis.ReadableStream == "function")
            return new ReadableStream(i ? { start: r, cancel: e, pull: i } : { start: r, cancel: e }, { highWaterMark: t });
        var s = [], n = [], o = !1, c = !1, a, u = !1, h = !1;
        function l() { !i || h || o || !n.length || (h = !0, Promise.resolve().then(function () { if (!o && n.length)
            return i(m); }).then(function () { h = !1, l(); }, function (f) { return m.error(f); })); }
        var p = { done: !0, value: void 0 }, m = { get desiredSize() { return t - s.length; }, enqueue: function (f) { if (o)
                return; var w = n.shift(); w ? w.resolve({ done: !1, value: f }) : s.push(f); }, close: function () {
                var e_3, _b;
                o = !0;
                try {
                    for (var _d = __values(n.splice(0)), _f = _d.next(); !_f.done; _f = _d.next()) {
                        var f = _f.value;
                        f.resolve(p);
                    }
                }
                catch (e_3_1) { e_3 = { error: e_3_1 }; }
                finally {
                    try {
                        if (_f && !_f.done && (_b = _d.return)) _b.call(_d);
                    }
                    finally { if (e_3) throw e_3.error; }
                }
            }, error: function (f) {
                var e_4, _b;
                o = c = !0, a = f, s.length = 0;
                try {
                    for (var _d = __values(n.splice(0)), _f = _d.next(); !_f.done; _f = _d.next()) {
                        var w = _f.value;
                        w.reject(f);
                    }
                }
                catch (e_4_1) { e_4 = { error: e_4_1 }; }
                finally {
                    try {
                        if (_f && !_f.done && (_b = _d.return)) _b.call(_d);
                    }
                    finally { if (e_4) throw e_4.error; }
                }
            } };
        function g() {
            return __awaiter(this, void 0, void 0, function () { var _b; return __generator(this, function (_d) {
                switch (_d.label) {
                    case 0:
                        s.length = 0;
                        _b = !o;
                        if (!_b) return [3, 2];
                        m.close();
                        return [4, e()];
                    case 1:
                        _b = (_d.sent());
                        _d.label = 2;
                    case 2:
                        _b;
                        return [2];
                }
            }); });
        }
        var v = (_b = { get locked() { return u; }, cancel: g, getReader: function () { if (u)
                    throw new TypeError("Stream is locked"); u = !0; var f = !1; return { read: function () {
                        return __awaiter(this, void 0, void 0, function () { return __generator(this, function (_b) {
                            if (f)
                                throw new TypeError("Reader released");
                            if (c)
                                throw a;
                            return [2, s.length ? { done: !1, value: s.shift() } : o ? p : new Promise(function (w, b) { n.push({ resolve: w, reject: b }), l(); })];
                        }); });
                    }, cancel: g, releaseLock: function () {
                        var e_5, _b;
                        if (!f) {
                            try {
                                for (var _d = __values(n.splice(0)), _f = _d.next(); !_f.done; _f = _d.next()) {
                                    var w = _f.value;
                                    w.reject(new TypeError("Reader released"));
                                }
                            }
                            catch (e_5_1) { e_5 = { error: e_5_1 }; }
                            finally {
                                try {
                                    if (_f && !_f.done && (_b = _d.return)) _b.call(_d);
                                }
                                finally { if (e_5) throw e_5.error; }
                            }
                            f = !0, u = !1;
                        }
                    } }; } }, _b[Symbol.asyncIterator] = function () { return __asyncGenerator(this, arguments, function _b() { var f, w; return __generator(this, function (_d) {
            switch (_d.label) {
                case 0:
                    f = this.getReader();
                    _d.label = 1;
                case 1:
                    _d.trys.push([1, , 10, 12]);
                    _d.label = 2;
                case 2: return [4, __await(f.read())];
                case 3:
                    w = _d.sent();
                    if (!w.done) return [3, 5];
                    return [4, __await(void 0)];
                case 4: return [2, _d.sent()];
                case 5: return [4, __await(w.value)];
                case 6: return [4, _d.sent()];
                case 7:
                    _d.sent();
                    _d.label = 8;
                case 8: return [3, 2];
                case 9: return [3, 12];
                case 10: return [4, __await(f.cancel())];
                case 11:
                    _d.sent(), f.releaseLock();
                    return [7];
                case 12: return [2];
            }
        }); }); }, _b);
        try {
            r(m);
        }
        catch (f) {
            m.error(f);
        }
        return v;
    }
    function Yn(r, e) { if (typeof globalThis.WritableStream == "function")
        return new WritableStream({ write: r, close: e, abort: e }); var t = !1; return { get locked() { return t; }, close: e, abort: e, getWriter: function () { if (t)
            throw new TypeError("Stream is locked"); t = !0; var i = !1; return { ready: Promise.resolve(), write: function (s) { return i ? Promise.reject(new TypeError("Writer released")) : r(s); }, close: e, abort: e, releaseLock: function () { i || (t = !1), i = !0; } }; } }; }
    var Dr = (function () {
        function Dr(e) {
            if (e === void 0) { e = function (t) { return t instanceof Uint8Array ? new Uint8Array(t) : t; }; }
            d(this, "copy");
            d(this, "sinks", new Map);
            d(this, "ended", !1);
            this.copy = e;
        }
        Dr.prototype.watch = function (e, t, i) {
            var _this = this;
            if (t === void 0) { t = 64; }
            var s = function () { };
            return es(function (n) { s = function () { e == null || e.removeEventListener("abort", o), _this.sinks.delete(n); }; var o = function () { s(), n.close(); }; if (i !== void 0 && !(e != null && e.aborted) && n.enqueue(i), _this.ended || e != null && e.aborted)
                return o(); _this.sinks.set(n, o), e == null || e.addEventListener("abort", o); }, function () { return s(); }, t);
        };
        Dr.prototype.send = function (e) {
            var e_6, _b;
            var t;
            try {
                for (var _d = __values(this.sinks.keys()), _f = _d.next(); !_f.done; _f = _d.next()) {
                    var i = _f.value;
                    ((t = i.desiredSize) != null ? t : 0) > 0 && i.enqueue(this.copy(e));
                }
            }
            catch (e_6_1) { e_6 = { error: e_6_1 }; }
            finally {
                try {
                    if (_f && !_f.done && (_b = _d.return)) _b.call(_d);
                }
                finally { if (e_6) throw e_6.error; }
            }
        };
        Dr.prototype.close = function () {
            var e_7, _b;
            this.ended = !0;
            try {
                for (var _d = __values(this.sinks.values()), _f = _d.next(); !_f.done; _f = _d.next()) {
                    var e = _f.value;
                    e();
                }
            }
            catch (e_7_1) { e_7 = { error: e_7_1 }; }
            finally {
                try {
                    if (_f && !_f.done && (_b = _d.return)) _b.call(_d);
                }
                finally { if (e_7) throw e_7.error; }
            }
        };
        return Dr;
    }());
    Te.Broadcast = Dr;
});
var Lr = y(function (Se) {
    "use strict";
    Object.defineProperty(Se, "__esModule", { value: !0 });
    Se.DatagramQueue = Se.Ring = void 0;
    Se.size = Ze;
    var ts = oe();
    function Ze(r, e) {
        if (e === void 0) { e = 0; }
        if (!Number.isSafeInteger(r) || r < e)
            throw new ts.InvalidArgumentError("Invalid byte count");
        return r;
    }
    var Br = (function () {
        function Br(e) {
            d(this, "bytes");
            d(this, "head", 0);
            d(this, "length", 0);
            this.bytes = new Uint8Array(Ze(e, 1));
        }
        Br.prototype.clear = function () { this.head = this.length = 0; };
        Br.prototype.append = function (e) { var t = this.bytes.length, i = (this.head + this.length) % t, s = e.subarray(-t), n = Math.min(t - i, s.length); this.bytes.set(s.subarray(0, n), i), this.bytes.set(s.subarray(n), 0); var o = this.length + s.length; this.head = (this.head + Math.max(0, o - t)) % t, this.length = Math.min(o, t); };
        Br.prototype.take = function (e) { var t = new Uint8Array(Math.min(Ze(e), this.length)), i = Math.min(this.bytes.length - this.head, t.length); return t.set(this.bytes.subarray(this.head, this.head + i)), t.set(this.bytes.subarray(0, t.length - i), i), this.head = (this.head + t.length) % this.bytes.length, this.length -= t.length, t; };
        return Br;
    }());
    Se.Ring = Br;
    var Ir = (function () {
        function Ir(e) {
            d(this, "capacity");
            d(this, "queue", []);
            d(this, "occupied", 0);
            this.capacity = e, Ze(e, 1);
        }
        Object.defineProperty(Ir.prototype, "length", {
            get: function () { return this.queue.length; },
            enumerable: false,
            configurable: true
        });
        Ir.prototype.append = function (e) { var t = Math.max(1, e.length); if (!(t > this.capacity)) {
            for (; this.occupied + t > this.capacity;)
                this.remove();
            this.queue.push(new Uint8Array(e)), this.occupied += t;
        } };
        Ir.prototype.take = function (e) { Ze(e); var t = this.queue[0]; if (!t || e === 0)
            return new Uint8Array; if (t.length > e)
            throw new ts.PacketTooBigError("Read buffer is smaller than the datagram"); return this.remove(), t; };
        Ir.prototype.clear = function () { this.queue.length = this.occupied = 0; };
        Ir.prototype.remove = function () { var e = this.queue.shift(); e && (this.occupied -= Math.max(1, e.length)); };
        return Ir;
    }());
    Se.DatagramQueue = Ir;
});
var Ur = y(function (jr) {
    "use strict";
    Object.defineProperty(jr, "__esModule", { value: !0 });
    jr.openWithRetry = to;
    var qr = xt(), de = oe(), rs = 2147483647;
    function Zn() { var r = globalThis.performance; return r == null ? void 0 : r.now.bind(r); }
    function eo(r, e) { return (0, de.throwIfAborted)(e), new Promise(function (t, i) { var s = function () { clearTimeout(n), i((0, de.abortError)(e)); }, n = setTimeout(function () { e.removeEventListener("abort", s), t(); }, r); e.addEventListener("abort", s, { once: !0 }); }); }
    function to(r_1, e_8, t_1, i_1) {
        return __awaiter(this, arguments, void 0, function (r, e, t, i, s) {
            function f() { var b = s && h !== void 0 ? Math.ceil(h - s()) : l; return b <= 0 && m(), (0, de.throwIfAborted)(p.signal), b; }
            function w() { var b = s && h !== void 0 ? h - s() : l; if (b <= 0)
                m();
            else {
                var _1 = Math.min(rs, Math.ceil(b));
                v = setTimeout(function () { l -= _1, w(); }, _1);
            } }
            var n, o, c, a, u, h, l, p, m, g, v, b_1, _2, _loop_2, A, state_1;
            var _this = this;
            if (s === void 0) { s = Zn(); }
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        n = r.retry, o = r.signal;
                        if ((0, de.throwIfAborted)(o), !n)
                            return [2, (0, qr.abortable)(o, function () { return __awaiter(_this, void 0, void 0, function () { var b; return __generator(this, function (_b) {
                                    switch (_b.label) {
                                        case 0: return [4, e(o)];
                                        case 1:
                                            b = _b.sent();
                                            return [2, ((0, de.throwIfAborted)(o), t(b, o))];
                                    }
                                }); }); }, void 0, function (b) { return b.close(); })];
                        c = n.maxAttempts, a = n.delayMs, u = n.timeoutMs;
                        if (!Number.isSafeInteger(c) || c < 1 || !Number.isSafeInteger(a) || a < 0 || !Number.isSafeInteger(u) || u < 1)
                            throw new de.InvalidArgumentError("Open retry requires positive attempts and timeout, and a nonnegative delay");
                        h = s ? s() + u : void 0, l = u, p = new AbortController, m = function () { return p.abort(new de.TimeoutError("Open deadline expired")); }, g = function () { var b; return p.abort((b = o == null ? void 0 : o.reason) != null ? b : new de.CancelledError); };
                        w(), o == null || o.addEventListener("abort", g, { once: !0 });
                        _b.label = 1;
                    case 1:
                        _b.trys.push([1, , 7, 8]);
                        b_1 = p.signal;
                        return [4, (0, qr.abortable)(b_1, function () { return e(b_1); })];
                    case 2:
                        _2 = _b.sent();
                        _loop_2 = function (A) {
                            var W, U, U_1, H, R, U;
                            return __generator(this, function (_d) {
                                switch (_d.label) {
                                    case 0:
                                        W = f();
                                        _d.label = 1;
                                    case 1:
                                        _d.trys.push([1, 3, , 4]);
                                        return [4, (0, qr.abortable)(b_1, function () { return t(_2, b_1, W); }, void 0, function (j) { return j.close(); })];
                                    case 2:
                                        U = _d.sent();
                                        try {
                                            f();
                                        }
                                        catch (j) {
                                            throw U.close().catch(function () { }), j;
                                        }
                                        return [2, { value: U }];
                                    case 3:
                                        U_1 = _d.sent();
                                        if (f(), A === c || !i(U_1))
                                            throw U_1;
                                        return [3, 4];
                                    case 4:
                                        H = s ? s() + a : void 0, R = a;
                                        _d.label = 5;
                                    case 5:
                                        if (!(R > 0)) return [3, 8];
                                        U = Math.min(rs, f(), R);
                                        return [4, eo(U, b_1)];
                                    case 6:
                                        _d.sent(), R = H !== void 0 && s ? Math.ceil(H - s()) : R - U;
                                        _d.label = 7;
                                    case 7: return [3, 5];
                                    case 8: return [2];
                                }
                            });
                        };
                        A = 1;
                        _b.label = 3;
                    case 3: return [5, _loop_2(A)];
                    case 4:
                        state_1 = _b.sent();
                        if (typeof state_1 === "object")
                            return [2, state_1.value];
                        _b.label = 5;
                    case 5:
                        A++;
                        return [3, 3];
                    case 6: return [3, 8];
                    case 7:
                        clearTimeout(v), o == null || o.removeEventListener("abort", g);
                        return [7];
                    case 8: return [2];
                }
            });
        });
    }
});
var os = y(function (Or) {
    "use strict";
    Object.defineProperty(Or, "__esModule", { value: !0 });
    Or.openCustomEndpoint = so;
    var is = xt(), $ = Lr(), Rt = Nt(), L = oe(), ro = Ur(), ss = Ar(), ns, io = (ns = Symbol.asyncDispose) != null ? ns : Symbol.for("Symbol.asyncDispose");
    function so(r, e) {
        var _this = this;
        if (e === void 0) { e = {}; }
        return (0, ro.openWithRetry)(e, function () { return __awaiter(_this, void 0, void 0, function () { return __generator(this, function (_b) {
            return [2, r];
        }); }); }, function (t, i) { return __awaiter(_this, void 0, void 0, function () { var s, n_1; return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    if (!t.driver)
                        throw new L.InvalidArgumentError("Missing custom driver");
                    if (t.ownership === "transferred" && !t.driver.close)
                        throw new L.InvalidArgumentError("Transferred driver requires close");
                    s = t.driver.gatt ? new Tr(t, t.driver.gatt) : new zt(t);
                    _b.label = 1;
                case 1:
                    _b.trys.push([1, 3, , 5]);
                    return [4, s.attach(i)];
                case 2: return [2, (_b.sent(), s)];
                case 3:
                    n_1 = _b.sent();
                    return [4, s.close().catch(function () { })];
                case 4: throw _b.sent(), n_1;
                case 5: return [2];
            }
        }); }); }, function () { return !1; });
    }
    var Ft = (function () {
        function Ft() {
            d(this, "waiters", new Set);
        }
        Ft.prototype.wake = function () {
            var e_8, _b;
            try {
                for (var _d = __values(this.waiters), _f = _d.next(); !_f.done; _f = _d.next()) {
                    var e = _f.value;
                    e();
                }
            }
            catch (e_8_1) { e_8 = { error: e_8_1 }; }
            finally {
                try {
                    if (_f && !_f.done && (_b = _d.return)) _b.call(_d);
                }
                finally { if (e_8) throw e_8.error; }
            }
        };
        Ft.prototype.wait = function (e, t) {
            var _this = this;
            if (t === void 0) { t = 1 / 0; }
            return new Promise(function (i, s) { if ((0, L.throwIfAborted)(e), Date.now() >= t)
                throw new L.TimeoutError("Channel read timed out"); var n, o = function () { _this.waiters.delete(c), e == null || e.removeEventListener("abort", a), clearTimeout(n); }, c = function () { o(), i(); }, a = function () { o(), s((0, L.abortError)(e)); }; _this.waiters.add(c), e == null || e.addEventListener("abort", a, { once: !0 }), Number.isFinite(t) && (n = setTimeout(function () { o(), s(new L.TimeoutError("Channel read timed out")); }, t - Date.now())); });
        };
        return Ft;
    }()), zt = (function () {
        function class_2(e) {
            var _this = this;
            d(this, "endpoint");
            d(this, "writable", (0, Rt.writable)(function (e) { return _this.write(e); }, function () { return _this.close(); }));
            d(this, "ring");
            d(this, "data", new Rt.Broadcast);
            d(this, "packets", new Rt.Broadcast(function (e) { return (__assign(__assign({}, e), { data: new Uint8Array(e.data) })); }));
            d(this, "states", new Rt.Broadcast);
            d(this, "reads", new Ft);
            d(this, "permits", new Ft);
            d(this, "writes", new ss.SerialWrites);
            d(this, "lifetime", new AbortController);
            d(this, "ivt", { credits: 0 });
            d(this, "flow");
            d(this, "status", "connecting");
            d(this, "reason");
            d(this, "attaching", !1);
            d(this, "attached", !1);
            d(this, "closing");
            d(this, "sink", { push: function (e, t) { _this.reason || (_this.ring.append(e), _this.data.send(e), _this.packets.send(__assign(__assign({}, t), { data: e })), _this.reads.wake()); }, pushFlowControl: function (e) { var t, i; if (!_this.reason) {
                    if (e.length >= 2 && e[0] === 1 && (_this.ivt.credits += e[1]), e.length >= 3 && e[0] === 2) {
                        var s_1 = e[1] | e[2] << 8;
                        s_1 && (_this.ivt.mtu = s_1);
                    }
                    if ((t = _this.flow) != null && t.parsePacket)
                        try {
                            var s_2 = _this.flow.parsePacket(e);
                            _this.flow.credits = Math.max(0, _this.flow.credits + ((i = s_2.creditDelta) != null ? i : 0)), s_2.newMtu !== void 0 && (_this.flow.mtu = (0, $.size)(s_2.newMtu, 1));
                        }
                        catch (s) {
                            _this.sink.disconnect({ kind: "transportError", message: String(s) });
                        }
                    _this.packets.send({ kind: "flowControl", data: e }), _this.permits.wake();
                } }, notifyWriteReady: function () { return _this.permits.wake(); }, disconnect: function (e) { _this.seal(e), _this.attaching || _this.close().catch(function () { }); } });
            var i, s;
            this.endpoint = e, (0, $.size)(e.driver.maxPacketSize, 1);
            var t = (i = e.ringCapacity) != null ? i : 65536;
            this.ring = e.framing === "datagram" ? new $.DatagramQueue(t) : new $.Ring(t), this.configureFlow((s = e.customFlow) != null ? s : null);
        }
        class_2.prototype.attach = function (e) {
            return __awaiter(this, void 0, void 0, function () { return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        (0, L.throwIfAborted)(e), this.attaching = this.attached = !0;
                        _b.label = 1;
                    case 1:
                        _b.trys.push([1, , 3, 4]);
                        return [4, this.endpoint.driver.attach(this.sink)];
                    case 2:
                        _b.sent();
                        return [3, 4];
                    case 3:
                        this.attaching = !1;
                        return [7];
                    case 4:
                        if (this.reason)
                            throw new L.DisconnectedError("Custom driver disconnected during attach");
                        this.status = "connected";
                        return [2];
                }
            }); });
        };
        Object.defineProperty(class_2.prototype, "state", {
            get: function () { return this.status; },
            enumerable: false,
            configurable: true
        });
        Object.defineProperty(class_2.prototype, "disconnectReason", {
            get: function () { return this.reason; },
            enumerable: false,
            configurable: true
        });
        Object.defineProperty(class_2.prototype, "maxPacketSize", {
            get: function () { return (0, $.size)(this.endpoint.driver.maxPacketSize, 1); },
            enumerable: false,
            configurable: true
        });
        class_2.prototype.connected = function () { if (this.status !== "connected")
            throw new L.DisconnectedError("Custom channel disconnected"); };
        class_2.prototype.receive = function (e, t, i) {
            return __awaiter(this, void 0, void 0, function () { return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        (0, $.size)(e), (0, L.throwIfAborted)(t);
                        _b.label = 1;
                    case 1:
                        if (!(e > 0 && !this.ring.length)) return [3, 4];
                        this.connected();
                        return [4, this.reads.wait(t, i)];
                    case 2:
                        _b.sent();
                        _b.label = 3;
                    case 3: return [3, 1];
                    case 4: return [2, this.ring.take(e)];
                }
            }); });
        };
        class_2.prototype.read = function (e, _b) {
            if (e === void 0) { e = 65536; }
            var _d = _b === void 0 ? {} : _b, _f = _d.timeoutMs, t = _f === void 0 ? 3e4 : _f, i = _d.signal;
            return this.receive(e, i, Date.now() + (0, $.size)(t));
        };
        class_2.prototype.readExact = function (e_9) {
            return __awaiter(this, arguments, void 0, function (e, _b) {
                var s, n, o, c;
                var _d = _b === void 0 ? {} : _b, _f = _d.timeoutMs, t = _f === void 0 ? 3e4 : _f, i = _d.signal;
                return __generator(this, function (_g) {
                    switch (_g.label) {
                        case 0:
                            s = Date.now() + (0, $.size)(t), n = new Uint8Array((0, $.size)(e));
                            (0, L.throwIfAborted)(i);
                            o = 0;
                            _g.label = 1;
                        case 1:
                            if (!(o < e)) return [3, 4];
                            return [4, this.receive(e - o, i, s)];
                        case 2:
                            c = _g.sent();
                            n.set(c, o), o += c.length;
                            _g.label = 3;
                        case 3: return [3, 1];
                        case 4: return [2, n];
                    }
                });
            });
        };
        class_2.prototype.tryRead = function () {
            return __awaiter(this, arguments, void 0, function (e) {
                if (e === void 0) { e = 65536; }
                return __generator(this, function (_b) {
                    return [2, this.ring.take(e)];
                });
            });
        };
        class_2.prototype.clearReadBuffer = function () {
            return __awaiter(this, void 0, void 0, function () { return __generator(this, function (_b) {
                this.ring.clear();
                return [2];
            }); });
        };
        class_2.prototype.watch = function (_b) {
            var _d = _b === void 0 ? {} : _b, e = _d.signal, _f = _d.queueCapacity, t = _f === void 0 ? 256 : _f;
            return this.data.watch(e, (0, $.size)(t, 1));
        };
        class_2.prototype.watchPackets = function (_b) {
            var _d = _b === void 0 ? {} : _b, e = _d.signal, _f = _d.queueCapacity, t = _f === void 0 ? 256 : _f;
            return this.packets.watch(e, (0, $.size)(t, 1));
        };
        class_2.prototype.watchState = function (_b) {
            var _d = _b === void 0 ? {} : _b, e = _d.signal;
            return this.states.watch(e, 8, this.status);
        };
        class_2.prototype.configureFlow = function (e) { e ? this.flow = __assign(__assign({ credits: (0, $.size)(e.initialCredits) }, e.initialMtu !== void 0 && { mtu: (0, $.size)(e.initialMtu, 1) }), { parsePacket: e.parsePacket }) : this.flow = void 0, this.permits.wake(); };
        class_2.prototype.setCustomFlow = function (e_9) {
            return __awaiter(this, arguments, void 0, function (e, _b) {
                var _d = _b === void 0 ? {} : _b, t = _d.signal;
                return __generator(this, function (_f) {
                    (0, L.throwIfAborted)(t), this.connected(), this.configureFlow(e);
                    return [2];
                });
            });
        };
        class_2.prototype.write = function (e_9) {
            return __awaiter(this, arguments, void 0, function (e, _b) {
                var s;
                var _this = this;
                if (_b === void 0) { _b = {}; }
                var t = _b.signal, i = __rest(_b, ["signal"]);
                return __generator(this, function (_d) {
                    switch (_d.label) {
                        case 0: return [4, (0, is.abortable)(t, function () { return _this.queueWrite(e, i, t); })];
                        case 1:
                            s = _d.sent();
                            if (s.error)
                                throw s.error;
                            return [2];
                    }
                });
            });
        };
        class_2.prototype.writeReport = function (e, t) {
            if (t === void 0) { t = {}; }
            return this.queueWrite(e, t);
        };
        class_2.prototype.cancelWrites = function () { this.writes.cancel(); };
        class_2.prototype.queueWrite = function (e, t, i) {
            var _this = this;
            var o;
            if (!(e instanceof Uint8Array))
                return Promise.reject(new L.InvalidArgumentError("Expected bytes to write"));
            var s = new Uint8Array(e), n = new ss.WriteProgress(s.length, (o = this.endpoint.confirmation) != null ? o : "driverAccepted", this.endpoint.observesSubmission === !0, t.onSubmitted);
            return this.writes.run(i, function (c) { return _this.send(s, t, c, n); }).then(function () { return n.result(); }, function (c) { return n.failure(c); });
        };
        class_2.prototype.send = function (e, t, i, s) {
            return __awaiter(this, void 0, void 0, function () {
                var h, l, p, n, o, c, a, u, _loop_3, this_1, state_2;
                var _this = this;
                return __generator(this, function (_b) {
                    switch (_b.label) {
                        case 0:
                            n = (l = (h = t.mode === "default" ? void 0 : t.mode) != null ? h : this.endpoint.writeMode) != null ? l : "default", o = t.characteristicUuid, c = t.withResponse;
                            if ((o !== void 0 || c !== void 0) && !this.endpoint.driver.gatt)
                                throw new L.UnsupportedError("Targeted writes require a custom GATT driver");
                            a = this.endpoint.framing === "datagram", u = 0;
                            _loop_3 = function () {
                                var m, g, v, f, w, b, w_1;
                                return __generator(this, function (_d) {
                                    switch (_d.label) {
                                        case 0:
                                            this_1.connected(), (0, L.throwIfAborted)(i);
                                            m = n === "ivt-ff03" ? this_1.ivt : n === "custom-flow" || n === "default" ? this_1.flow : void 0;
                                            if (n === "custom-flow" && !m)
                                                throw new L.UnsupportedError("Custom flow is not configured");
                                            g = Math.min(this_1.maxPacketSize, (p = m == null ? void 0 : m.mtu) != null ? p : 1 / 0);
                                            if ((a || n === "single-packet") && e.length > g)
                                                throw new L.PacketTooBigError("Payload exceeds the packet limit");
                                            if (!(this_1.endpoint.driver.writeReady === !1 || m && m.credits <= 0)) return [3, 2];
                                            return [4, this_1.permits.wait(i)];
                                        case 1:
                                            _d.sent();
                                            return [2, "continue"];
                                        case 2:
                                            v = e.subarray(u, u + g);
                                            if (!v.length && !a)
                                                return [2, { value: void 0 }];
                                            m && m.credits--, s.startPacket(v.length);
                                            f = !0;
                                            _d.label = 3;
                                        case 3:
                                            _d.trys.push([3, 5, 6, 7]);
                                            return [4, (0, is.abortable)(this_1.lifetime.signal, function () { return __awaiter(_this, void 0, void 0, function () { return __generator(this, function (_b) {
                                                    return [2, this.endpoint.driver.writePacket(v, { signal: i, submitted: function () { f && s.submitted(); } }, __assign(__assign({}, o !== void 0 && { characteristicUuid: o }), c !== void 0 && { withResponse: c }))];
                                                }); }); })];
                                        case 4:
                                            w = _d.sent(), b = typeof w == "number" ? { confirmedBytes: w } : w;
                                            if (s.completePacket(b.confirmedBytes, b.deliveryUnknown), b.error)
                                                throw b.error;
                                            if (b.confirmedBytes !== v.length)
                                                throw new L.IoError("Custom driver completed a partial write");
                                            return [3, 7];
                                        case 5:
                                            w_1 = _d.sent();
                                            throw m && m.credits++, w_1;
                                        case 6:
                                            f = !1;
                                            return [7];
                                        case 7:
                                            if (u += v.length, (0, L.throwIfAborted)(i), u === e.length)
                                                return [2, { value: void 0 }];
                                            return [2];
                                    }
                                });
                            };
                            this_1 = this;
                            _b.label = 1;
                        case 1: return [5, _loop_3()];
                        case 2:
                            state_2 = _b.sent();
                            if (typeof state_2 === "object")
                                return [2, state_2.value];
                            _b.label = 3;
                        case 3:
                            if (!0) return [3, 1];
                            _b.label = 4;
                        case 4: return [2];
                    }
                });
            });
        };
        class_2.prototype.seal = function (e) { if (this.reason)
            return; this.reason = Object.freeze(__assign({}, e)), this.status = "disconnected"; var t = new L.DisconnectedError("Custom channel disconnected"); this.writes.cancel(t), this.lifetime.abort(t), this.states.send(this.status), this.states.close(), this.data.close(), this.packets.close(), this.reads.wake(), this.permits.wake(); };
        class_2.prototype.close = function () {
            var _this = this;
            var e;
            return this.seal({ kind: "localClose" }), (e = this.closing) != null ? e : this.closing = Promise.resolve().then(function () { return __awaiter(_this, void 0, void 0, function () { var t, i, _b; return __generator(this, function (_d) {
                switch (_d.label) {
                    case 0:
                        if (!this.attached) return [3, 6];
                        _d.label = 1;
                    case 1:
                        _d.trys.push([1, , 3, 6]);
                        return [4, this.endpoint.driver.detach(this.sink)];
                    case 2:
                        _d.sent();
                        return [3, 6];
                    case 3:
                        _b = this.endpoint.ownership === "transferred";
                        if (!_b) return [3, 5];
                        return [4, ((i = (t = this.endpoint.driver).close) == null ? void 0 : i.call(t))];
                    case 4:
                        _b = (_d.sent());
                        _d.label = 5;
                    case 5:
                        _b;
                        return [7];
                    case 6: return [2];
                }
            }); }); });
        };
        class_2.prototype[io] = function () { return this.close(); };
        return class_2;
    }()), Tr = (function (_super) {
        __extends(class_3, _super);
        function class_3(t, i) {
            var _this = _super.call(this, t) || this;
            d(_this, "gatt");
            _this.gatt = i;
            return _this;
        }
        class_3.prototype.readCharacteristic = function (t, i) {
            return __awaiter(this, void 0, void 0, function () { return __generator(this, function (_b) {
                return [2, (this.connected(), this.gatt.readCharacteristic(t, i))];
            }); });
        };
        class_3.prototype.profileInfo = function () {
            return __awaiter(this, void 0, void 0, function () { return __generator(this, function (_b) {
                return [2, (this.connected(), this.gatt.profileInfo())];
            }); });
        };
        class_3.prototype.mtu = function () {
            return __awaiter(this, void 0, void 0, function () { return __generator(this, function (_b) {
                return [2, (this.connected(), this.gatt.mtu())];
            }); });
        };
        class_3.prototype.watchMtu = function (t) { if (this.connected(), !this.gatt.watchMtu)
            throw new L.UnsupportedError("Custom driver does not observe MTU changes"); return this.gatt.watchMtu(t); };
        return class_3;
    }(zt));
});
var as = y(function (cs) {
    "use strict";
    Object.defineProperty(cs, "__esModule", { value: !0 });
});
var ds = y(function (le) {
    "use strict";
    Object.defineProperty(le, "__esModule", { value: !0 });
    le.transports = void 0;
    le.supportedTransports = us;
    le.supportsTransport = no;
    le.transports = { all: 0, ble: 1, classic: 2, usb: 3, serial: 4, net: 5 };
    function us(r) {
        var e_9, _b;
        if (r === void 0) { r = 0; }
        var e = new Set;
        try {
            for (var _d = __values(Object.keys(le.transports)), _f = _d.next(); !_f.done; _f = _d.next()) {
                var t = _f.value;
                t !== "all" && r & 1 << le.transports[t] && e.add(t);
            }
        }
        catch (e_9_1) { e_9 = { error: e_9_1 }; }
        finally {
            try {
                if (_f && !_f.done && (_b = _d.return)) _b.call(_d);
            }
            finally { if (e_9) throw e_9.error; }
        }
        return e;
    }
    function no(r, e) {
        if (e === void 0) { e = us(); }
        return r === "all" ? e.size > 0 : e.has(r);
    }
});
var hs = y(function (ls) {
    "use strict";
    Object.defineProperty(ls, "__esModule", { value: !0 });
});
var fs = y(function (Oe) {
    "use strict";
    Object.defineProperty(Oe, "__esModule", { value: !0 });
    Oe.bleProfiles = Oe.writeModes = void 0;
    Oe.writeModes = { default: 0, "single-packet": 1, chunked: 2, "ivt-ff03": 3, "custom-flow": 1e3 };
    Oe.bleProfiles = { auto: 0, "ivt-ff00": 1, "fsc-uart": 2, custom: 1e3 };
});
var ps = y(function (We) {
    "use strict";
    Object.defineProperty(We, "__esModule", { value: !0 });
    We.wifiSecurityCodes = void 0;
    We.wifiBandFromFrequencyMhz = oo;
    We.netDevice = co;
    We.wifiSecurityCodes = { open: 0, wpa2Personal: 1, wpa3Personal: 2, unsupported: 3 };
    function oo(r) { if (r !== void 0) {
        if (r >= 2400 && r <= 2500)
            return "2.4ghz";
        if (r >= 4900 && r <= 5900)
            return "5ghz";
        if (r >= 5925 && r <= 7125)
            return "6ghz";
    } return "unknown"; }
    function co(r) { var e = r.host, t = r.port, i = r.protocol, s = r.bind, n = s === void 0 ? {} : { bind: s }; return { id: "".concat(i, "://").concat(e.includes(":") ? "[" + e + "]" : e, ":").concat(t), name: r.serviceInstanceName || r.hostname || null, transport: "net", detail: r, toEndpoint: function () { return i === "tcp" ? __assign({ transport: "net", protocol: i, host: e, port: t }, n) : __assign({ transport: "net", protocol: i, remoteHost: e, remotePort: t }, n); } }; }
});
var ws = y(function (xe) {
    "use strict";
    Object.defineProperty(xe, "__esModule", { value: !0 });
    xe.BleUuidMatch = void 0;
    xe.canonicalBleUuid = Pe;
    xe.selectBleCandidate = ao;
    var $t = oe();
    xe.BleUuidMatch = { exact: function (r) { return ({ kind: "exact", value: r }); }, prefix: function (r) { return ({ kind: "prefix", value: r }); }, pattern: function (r) { return ({ kind: "pattern", value: r }); } };
    function Pe(r) { var e = r.toLowerCase().replace(/^0x/, ""); return /^(?:[0-9a-f]{4}|[0-9a-f]{8})$/.test(e) ? e.padStart(8, "0") + "-0000-1000-8000-00805f9b34fb" : e; }
    function Ht(r) { var e = r.value.toLowerCase(); if (r.kind === "exact") {
        var i_1 = Pe(e);
        if (!/^[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}$/.test(i_1))
            throw new $t.InvalidArgumentError("Invalid exact UUID");
        return function (s) { return Pe(s) === i_1; };
    } if (!(r.kind === "prefix" ? /^[\da-f-]+$/.test(e) : r.kind === "pattern" && /^[\da-f?*-]+$/.test(e)) || e.length > 72)
        throw new $t.InvalidArgumentError("Invalid BLE UUID selector"); return r.kind === "prefix" ? function (i) { return Pe(i).startsWith(e); } : function (i) {
        var e_10, _b;
        var s = Pe(i), n = new Array(s.length + 1).fill(!1);
        n[0] = !0;
        try {
            for (var e_11 = __values(e), e_11_1 = e_11.next(); !e_11_1.done; e_11_1 = e_11.next()) {
                var o = e_11_1.value;
                var c = n[0];
                n[0] && (n[0] = o === "*");
                for (var a = 0; a < s.length; a++) {
                    var u = n[a + 1];
                    n[a + 1] = o === "*" ? u || n[a] : c && (o === "?" || o === s[a]), c = u;
                }
            }
        }
        catch (e_10_1) { e_10 = { error: e_10_1 }; }
        finally {
            try {
                if (e_11_1 && !e_11_1.done && (_b = e_11.return)) _b.call(e_11);
            }
            finally { if (e_10) throw e_10.error; }
        }
        return n[s.length];
    }; }
    function ao(r, e, t) {
        return __awaiter(this, void 0, void 0, function () {
            var s, i, _loop_4, r_1, r_1_1, n, state_3, e_12_1;
            var e_12, _b;
            return __generator(this, function (_d) {
                switch (_d.label) {
                    case 0:
                        i = new Map;
                        _loop_4 = function (n) {
                            var o, c, a, u, h, _f, _g, l, p, _h, m, g, v, _j, _k, f, w, b, _, g_1, g_1_1, A, v_1, v_1_1, W, e_13_1;
                            var e_13, _l, e_14, _m, e_15, _p, e_16, _q;
                            return __generator(this, function (_u) {
                                switch (_u.label) {
                                    case 0:
                                        o = Ht(n.service), c = Ht(n.write), a = n.notify && Ht(n.notify), u = n.flow && Ht(n.flow), h = void 0;
                                        _u.label = 1;
                                    case 1:
                                        _u.trys.push([1, 8, 9, 10]);
                                        _f = (e_13 = void 0, __values(e.filter(function (p) { return o(p.uuid); }))), _g = _f.next();
                                        _u.label = 2;
                                    case 2:
                                        if (!!_g.done) return [3, 7];
                                        l = _g.value;
                                        if (!((s = i.get(l)) != null)) return [3, 3];
                                        _h = s;
                                        return [3, 5];
                                    case 3: return [4, l.characteristics()];
                                    case 4:
                                        _h = _u.sent();
                                        _u.label = 5;
                                    case 5:
                                        p = _h;
                                        i.set(l, p);
                                        m = p.filter(function (f) { var w, b; return ((w = f.properties) == null ? void 0 : w.notify) || ((b = f.properties) == null ? void 0 : b.indicate); }), g = a ? m.filter(function (f) { return a(f.uuid); }) : [void 0], v = u ? m.filter(function (f) { return u(f.uuid); }) : [void 0];
                                        try {
                                            for (_j = (e_14 = void 0, __values(p.filter(function (w) { return c(w.uuid); }))), _k = _j.next(); !_k.done; _k = _j.next()) {
                                                f = _k.value;
                                                w = f.properties, b = (w == null ? void 0 : w.writeWithoutResponse) || (w == null ? void 0 : w.writeNoResponse), _ = t != null ? t : !b;
                                                if (_ ? w != null && w.write : b) {
                                                    try {
                                                        for (g_1 = (e_15 = void 0, __values(g)), g_1_1 = g_1.next(); !g_1_1.done; g_1_1 = g_1.next()) {
                                                            A = g_1_1.value;
                                                            try {
                                                                for (v_1 = (e_16 = void 0, __values(v)), v_1_1 = v_1.next(); !v_1_1.done; v_1_1 = v_1.next()) {
                                                                    W = v_1_1.value;
                                                                    if (!(W && A && Pe(W.uuid) === Pe(A.uuid))) {
                                                                        if (h)
                                                                            throw new $t.InvalidArgumentError("Ambiguous BLE profile candidate");
                                                                        h = { serviceId: l.uuid, write: f, input: A, flow: W, withResponse: _ };
                                                                    }
                                                                }
                                                            }
                                                            catch (e_16_1) { e_16 = { error: e_16_1 }; }
                                                            finally {
                                                                try {
                                                                    if (v_1_1 && !v_1_1.done && (_q = v_1.return)) _q.call(v_1);
                                                                }
                                                                finally { if (e_16) throw e_16.error; }
                                                            }
                                                        }
                                                    }
                                                    catch (e_15_1) { e_15 = { error: e_15_1 }; }
                                                    finally {
                                                        try {
                                                            if (g_1_1 && !g_1_1.done && (_p = g_1.return)) _p.call(g_1);
                                                        }
                                                        finally { if (e_15) throw e_15.error; }
                                                    }
                                                }
                                            }
                                        }
                                        catch (e_14_1) { e_14 = { error: e_14_1 }; }
                                        finally {
                                            try {
                                                if (_k && !_k.done && (_m = _j.return)) _m.call(_j);
                                            }
                                            finally { if (e_14) throw e_14.error; }
                                        }
                                        _u.label = 6;
                                    case 6:
                                        _g = _f.next();
                                        return [3, 2];
                                    case 7: return [3, 10];
                                    case 8:
                                        e_13_1 = _u.sent();
                                        e_13 = { error: e_13_1 };
                                        return [3, 10];
                                    case 9:
                                        try {
                                            if (_g && !_g.done && (_l = _f.return)) _l.call(_f);
                                        }
                                        finally { if (e_13) throw e_13.error; }
                                        return [7];
                                    case 10:
                                        if (h)
                                            return [2, { value: h }];
                                        return [2];
                                }
                            });
                        };
                        _d.label = 1;
                    case 1:
                        _d.trys.push([1, 6, 7, 8]);
                        r_1 = __values(r), r_1_1 = r_1.next();
                        _d.label = 2;
                    case 2:
                        if (!!r_1_1.done) return [3, 5];
                        n = r_1_1.value;
                        return [5, _loop_4(n)];
                    case 3:
                        state_3 = _d.sent();
                        if (typeof state_3 === "object")
                            return [2, state_3.value];
                        _d.label = 4;
                    case 4:
                        r_1_1 = r_1.next();
                        return [3, 2];
                    case 5: return [3, 8];
                    case 6:
                        e_12_1 = _d.sent();
                        e_12 = { error: e_12_1 };
                        return [3, 8];
                    case 7:
                        try {
                            if (r_1_1 && !r_1_1.done && (_b = r_1.return)) _b.call(r_1);
                        }
                        finally { if (e_12) throw e_12.error; }
                        return [7];
                    case 8: throw new $t.NotFoundError("No matching BLE profile candidate");
                }
            });
        });
    }
});
var vs = y(function (Wr) {
    "use strict";
    Object.defineProperty(Wr, "__esModule", { value: !0 });
    Wr.unsupportedAccessories = lo;
    var uo = oe();
    function lo(r) { var e = function () { return new uo.UnsupportedError(r + " has no ExternalAccessory API"); }; return { showAccessoryPicker: function () {
            return __awaiter(this, void 0, void 0, function () { return __generator(this, function (_b) {
                throw e();
            }); });
        }, watchAccessories: function () { return new ReadableStream({ start: function (t) { t.error(e()); } }); } }; }
});
var ms = y(function (xr) {
    "use strict";
    Object.defineProperty(xr, "__esModule", { value: !0 });
    xr.hotspotStateStream = po;
    var ho = Nt(), Ne = typeof FinalizationRegistry == "function" ? new FinalizationRegistry(function (r) { return r(); }) : void 0;
    function fo(r, e) { var t = r.getReader.bind(r); r.getReader = function (i) { var s = t(i), n = s.releaseLock.bind(s), o = !1; return s.releaseLock = function () { o || (n(), o = !0, e()); }, s; }; }
    function po(r, e, t) { var i = [], s, n, o, c = !1, a = !1; function u() { var f = n; n = void 0, f == null || f(); } function h() { var f = o; o = void 0, f == null || f(); } function l() { a || (a = c = !0, i.length = 0, u(), r == null || r.removeEventListener("abort", m), Ne == null || Ne.unregister(g), h()); } function p() { if (a)
        return; var f = s(); if (!f) {
        l();
        return;
    } if (o && i.length) {
        var w = o;
        o = void 0, f.enqueue(i.shift()), w();
    } c && !i.length && (f.close(), l()); } function m() { i.length = 0, g.finish(); } var g = { push: function (f) { c || (i.push(f), p()); }, finish: function () { c = !0, u(), p(); }, discard: m, fail: function (f) { var w; try {
            (w = s()) == null || w.error(f);
        }
        finally {
            l();
        } } }, v = (0, ho.readable)(function (f) { if (typeof WeakRef == "function" && typeof globalThis.ReadableStream == "function") {
        var w_2 = new WeakRef(f);
        s = function () { return w_2.deref(); };
    }
    else
        s = function () { return f; }; if (e() || r != null && r.aborted) {
        m();
        return;
    } r == null || r.addEventListener("abort", m, { once: !0 }); try {
        n = t(g), c && u();
    }
    catch (w) {
        g.fail(w);
    } }, l, 0, function () { if (e() || r != null && r.aborted) {
        m();
        return;
    } return new Promise(function (f) { o = f, p(); }); }); return fo(v, h), !a && typeof WeakRef == "function" && typeof globalThis.ReadableStream == "function" && (Ne == null || Ne.register(v, l, g)), v; }
});
var C = y(function (k) {
    "use strict";
    var wo = k && k.__createBinding || (Object.create ? function (r, e, t, i) { i === void 0 && (i = t); var s = Object.getOwnPropertyDescriptor(e, t); (!s || ("get" in s ? !e.__esModule : s.writable || s.configurable)) && (s = { enumerable: !0, get: function () { return e[t]; } }), Object.defineProperty(r, i, s); } : function (r, e, t, i) { i === void 0 && (i = t), r[i] = e[t]; }), O = k && k.__exportStar || function (r, e) { for (var t in r)
        t !== "default" && !Object.prototype.hasOwnProperty.call(e, t) && wo(e, r, t); };
    Object.defineProperty(k, "__esModule", { value: !0 });
    k.hotspotStateStream = void 0;
    O(Ji(), k);
    O(Qi(), k);
    O(xt(), k);
    O(Yi(), k);
    O(Ar(), k);
    O(Nt(), k);
    O(Lr(), k);
    O(os(), k);
    O(as(), k);
    O(ds(), k);
    O(hs(), k);
    O(oe(), k);
    O(fs(), k);
    O(ps(), k);
    O(Ur(), k);
    O(ws(), k);
    O(vs(), k);
    var vo = ms();
    Object.defineProperty(k, "hotspotStateStream", { enumerable: !0, get: function () { return vo.hotspotStateStream; } });
});
var et = y(function (Gt) {
    "use strict";
    Object.defineProperty(Gt, "__esModule", { value: !0 });
    Gt.connectFailure = mo;
    Gt.retryableConnect = bo;
    var bs = new WeakSet;
    function mo(r) { return bs.add(r), r; }
    function bo(r) { return r instanceof Error && bs.has(r); }
});
var ce = y(function (Q) {
    "use strict";
    Object.defineProperty(Q, "__esModule", { value: !0 });
    Q.SocketTimedOutError = Q.SocketRefusedError = Q.DeviceUnavailableError = Q.PermissionDeniedError = void 0;
    Q.netError = yo;
    Q.invoke = go;
    var Y = C(), Vt = (function (_super) {
        __extends(Vt, _super);
        function Vt() {
            return _super !== null && _super.apply(this, arguments) || this;
        }
        return Vt;
    }(Y.PermissionError));
    Q.PermissionDeniedError = Vt;
    var tt = (function (_super) {
        __extends(tt, _super);
        function tt() {
            return _super !== null && _super.apply(this, arguments) || this;
        }
        return tt;
    }(Y.NotFoundError));
    Q.DeviceUnavailableError = tt;
    var Jt = (function (_super) {
        __extends(Jt, _super);
        function Jt() {
            return _super !== null && _super.apply(this, arguments) || this;
        }
        return Jt;
    }(tt));
    Q.SocketRefusedError = Jt;
    var Qt = (function (_super) {
        __extends(Qt, _super);
        function Qt() {
            return _super !== null && _super.apply(this, arguments) || this;
        }
        return Qt;
    }(Y.TimeoutError));
    Q.SocketTimedOutError = Qt;
    function yo(r) { var s, n, o; if (r instanceof Y.ALLBlueError)
        return r; var e = r, t = (n = (s = e == null ? void 0 : e.errMsg) != null ? s : e == null ? void 0 : e.message) != null ? n : String(r), i = Number((o = e == null ? void 0 : e.errCode) != null ? o : e == null ? void 0 : e.errno); return i === 12001 || /not support|unsupported|not available on ios/i.test(t) ? new Y.UnsupportedError(t) : /(?:^|:)fail cancel(?:led)?$/i.test(t) ? new Y.CancelledError(t) : i === 12004 ? new Y.BusyError(t) : i === 12008 ? new Y.InvalidArgumentError(t) : [12002, 12006, 12007, 12009, 12011, 12014].includes(i) || /permission|denied|auth deny|eacces/i.test(t) ? new Vt(t) : [61, 111, 10061].includes(i) || /ECONNREFUSED|connection refused/i.test(t) ? new Jt(t) : [60, 110, 10060].includes(i) || /ETIMEDOUT/i.test(t) ? new Qt(t) : i === 12003 || /timed?\s*out/i.test(t) ? new Y.TimeoutError(t) : [12e3, 12005, 12013, 61, 111, 10061].includes(i) || /unreachable|refused|not found|wifi.*disabled/i.test(t) ? new tt(t) : [32, 54, 104, 107, 10054, 10057].includes(i) || /disconnect|closed|reset|not connected|broken pipe/i.test(t) ? new Y.DisconnectedError(t) : new Y.IoError(t); }
    function go(r, e) { return new Promise(function (t, i) { var s = !1; function n(c) { s || (s = !0, i(e(c))); } function o(c) { if (!s) {
        if (c && "errCode" in c && Number(c.errCode) !== 0 || c != null && c.errMsg && !/\bok\b/i.test(c.errMsg))
            return n(c);
        s = !0, t(c);
    } } try {
        var c = r(o, n);
        typeof (c == null ? void 0 : c.then) == "function" && c.then(o, n);
    }
    catch (c) {
        n(c);
    } }); }
});
var Z = y(function (Ce) {
    "use strict";
    Object.defineProperty(Ce, "__esModule", { value: !0 });
    Ce.AdapterUnavailableError = void 0;
    Ce.host = Eo;
    Ce.call = gs;
    Ce.adapter = Po;
    var N = C(), ys = et(), _o = ce();
    function Eo(r) { var i, s, n; var e = globalThis, t = (n = (s = (i = r.api) != null ? i : e.wx) != null ? s : e.uni) != null ? n : e.Taro; if (!t)
        throw new N.UnsupportedError("No mini-program host available"); return t; }
    var rt = new WeakMap, Xt = (function (_super) {
        __extends(Xt, _super);
        function Xt() {
            return _super !== null && _super.apply(this, arguments) || this;
        }
        return Xt;
    }(N.PermissionError));
    Ce.AdapterUnavailableError = Xt;
    function So(r, e, t) { var n, o, c; if (r instanceof N.ALLBlueError)
        return r; var i = r, s = (o = (n = i == null ? void 0 : i.errMsg) != null ? n : i == null ? void 0 : i.message) != null ? o : String(r); if (/auth(?:orize)?[ :_-]*(?:deny|denied)|permission denied/i.test(s))
        return new N.PermissionError(s); if (/fail cancel(?:led)?$/i.test(s))
        return new N.CancelledError(s); switch (Number((c = i == null ? void 0 : i.errCode) != null ? c : i == null ? void 0 : i.errno)) {
        case 1e4: return rt.delete(e), new N.IoError(s);
        case 10001: return rt.delete(e), t === "getBluetoothAdapterState" ? new Xt(s) : new N.PermissionError(s);
        case 10003: return t === "createBLEConnection" ? (0, ys.connectFailure)(new N.IoError(s)) : new N.IoError(s);
        case 10012: return t === "createBLEConnection" ? (0, ys.connectFailure)(new N.TimeoutError(s)) : new N.TimeoutError(s);
        case 10004:
        case 10005: return new N.NotFoundError(s);
        case 10006: return new N.DisconnectedError(s);
        default: return new N.IoError(s);
    } }
    function gs(r, e, t) { var i = r[e]; return i ? (0, _o.invoke)(function (s, n) { return i.call(r, __assign(__assign({}, t), { success: s, fail: n })); }, function (s) { return So(s, r, e); }) : Promise.reject(new N.UnsupportedError("BLE host does not implement ".concat(e))); }
    function Po(r) { var e = rt.get(r); return e || (e = gs(r, "openBluetoothAdapter", {}).catch(function (t) { if (!/already open/i.test(t.message))
        throw rt.delete(r), t; }), rt.set(r, e)), e; }
});
var G = y(function (Re) {
    "use strict";
    Object.defineProperty(Re, "__esModule", { value: !0 });
    Re.Wakeup = void 0;
    Re.check = Rr;
    Re.bounded = _s;
    var Nr = C();
    function Rr(r, e) {
        if (e === void 0) { e = 1 / 0; }
        if ((0, Nr.throwIfAborted)(r), Date.now() >= e)
            throw new Nr.TimeoutError("Mini-program operation timed out");
    }
    function _s(r, e, t) {
        if (t === void 0) { t = 1 / 0; }
        return new Promise(function (i, s) { Rr(e, t); var n; function o() { clearTimeout(n), e == null || e.removeEventListener("abort", c); } function c() { o(); try {
            Rr(e);
        }
        catch (a) {
            s(a);
            return;
        } s(new Nr.TimeoutError("Mini-program operation timed out")); } e == null || e.addEventListener("abort", c), Number.isFinite(t) && (n = setTimeout(c, t - Date.now())); try {
            r().then(i, s).then(o);
        }
        catch (a) {
            o(), s(a);
        } });
    }
    var Fr = (function () {
        function class_4() {
            d(this, "waits", new Set);
        }
        class_4.prototype.wake = function () {
            var e_17, _b;
            try {
                for (var _d = __values(this.waits), _f = _d.next(); !_f.done; _f = _d.next()) {
                    var e = _f.value;
                    e();
                }
            }
            catch (e_17_1) { e_17 = { error: e_17_1 }; }
            finally {
                try {
                    if (_f && !_f.done && (_b = _d.return)) _b.call(_d);
                }
                finally { if (e_17) throw e_17.error; }
            }
            this.waits.clear();
        };
        class_4.prototype.wait = function (e, t) {
            return __awaiter(this, void 0, void 0, function () {
                var i;
                var _this = this;
                return __generator(this, function (_b) {
                    switch (_b.label) {
                        case 0:
                            _b.trys.push([0, , 2, 3]);
                            return [4, _s(function () { return new Promise(function (s) { i = s, _this.waits.add(s); }); }, e, t)];
                        case 1:
                            _b.sent();
                            return [3, 3];
                        case 2:
                            i && this.waits.delete(i);
                            return [7];
                        case 3: return [2];
                    }
                });
            });
        };
        return class_4;
    }());
    Re.Wakeup = Fr;
});
var tr = y(function (er) {
    "use strict";
    Object.defineProperty(er, "__esModule", { value: !0 });
    er.supportsLocalDiscovery = Ss;
    er.browseLocalServices = Co;
    var Zt = C(), Kt = ce(), Es = G();
    function Ss(r) { var e; return !!(r.startLocalServiceDiscovery && r.stopLocalServiceDiscovery && r.onLocalServiceFound && r.offLocalServiceFound && r.onLocalServiceDiscoveryStop && r.offLocalServiceDiscoveryStop && ((e = r.canIUse) == null ? void 0 : e.call(r, "startLocalServiceDiscovery")) !== !1); }
    function Ps(r) { return r.trim().replace(/(?:\.local)?\.$|\.local$/i, "").toLowerCase(); }
    var Yt = new WeakMap;
    function Co(r, e, t, i, s) {
        var _this = this;
        var a;
        if (!Ss(r))
            throw new Zt.UnsupportedError("MiniApp host has no DNS-SD browser");
        var n = new Set(e.map(function (u) { return Ps(u); }));
        if (__spreadArray([], __read(n), false).some(function (u) { return !/^_[a-z0-9][a-z0-9-]*\._(?:tcp|udp)$/.test(u); }))
            throw new Zt.InvalidArgumentError("Expected a DNS-SD service type such as _printer._tcp");
        var o = ((a = Yt.get(r)) != null ? a : Promise.resolve()).then(function () { return __awaiter(_this, void 0, void 0, function () {
            var n_2, n_2_1, u, e_18_1;
            var e_18, _b;
            return __generator(this, function (_d) {
                switch (_d.label) {
                    case 0:
                        _d.trys.push([0, 5, 6, 7]);
                        n_2 = __values(n), n_2_1 = n_2.next();
                        _d.label = 1;
                    case 1:
                        if (!!n_2_1.done) return [3, 4];
                        u = n_2_1.value;
                        if (t.aborted)
                            return [3, 4];
                        return [4, Mo(r, u, t, i, s)];
                    case 2:
                        _d.sent();
                        _d.label = 3;
                    case 3:
                        n_2_1 = n_2.next();
                        return [3, 1];
                    case 4: return [3, 7];
                    case 5:
                        e_18_1 = _d.sent();
                        e_18 = { error: e_18_1 };
                        return [3, 7];
                    case 6:
                        try {
                            if (n_2_1 && !n_2_1.done && (_b = n_2.return)) _b.call(n_2);
                        }
                        finally { if (e_18) throw e_18.error; }
                        return [7];
                    case 7: return [2];
                }
            });
        }); }), c = o.catch(function () { });
        return Yt.set(r, c), o.finally(function () { Yt.get(r) === c && Yt.delete(r); });
    }
    function Mo(r, e, t, i, s) {
        return __awaiter(this, void 0, void 0, function () { function v() { a && r.offLocalServiceFound(g), u && r.offLocalServiceDiscoveryStop(p), a = u = !1; } var n, o, c, a, u, h, l, p, m, g, _b; return __generator(this, function (_d) {
            switch (_d.label) {
                case 0:
                    n = !0, o = !1, c = !1, a = !1, u = !1, l = new Promise(function (f) { h = f; }), p = function () { c = !0, n = !1, h(); }, m = function () { n = !1, h(), v(); }, g = function (_b) {
                        var f = _b.ip, w = _b.port, b = _b.serviceName, _ = _b.serviceType;
                        if (!n || !(f != null && f.trim()) || !b || !_ || Ps(_) !== e || !Number.isInteger(w) || w < 1 || w > 65535)
                            return;
                        var A = e.endsWith("._tcp") ? "tcp" : "udp", W = (0, Zt.netDevice)({ kind: "net", host: f, port: w, protocol: A, serviceType: e, serviceInstanceName: b, rawProbeResponse: new Uint8Array });
                        i(__assign(__assign({}, W), { id: JSON.stringify([e, b, f, w]) }));
                    };
                    t.addEventListener("abort", m);
                    _d.label = 1;
                case 1:
                    _d.trys.push([1, , 4, 10]);
                    r.onLocalServiceFound(g), a = !0, r.onLocalServiceDiscoveryStop(p), u = !0;
                    return [4, (0, Kt.invoke)(function (f, w) { return r.startLocalServiceDiscovery({ serviceType: e, success: f, fail: w }); }, function (f) { var w = (0, Kt.netError)(f); return /scan task already exist/i.test(w.message) ? new Zt.BusyError(w.message) : w; })];
                case 2:
                    _d.sent(), o = !0, n && s();
                    return [4, (0, Es.bounded)(function () { return l; }, void 0, Date.now() + 31e3)];
                case 3:
                    _d.sent();
                    return [3, 10];
                case 4:
                    n = !1, t.removeEventListener("abort", m);
                    _d.label = 5;
                case 5:
                    _d.trys.push([5, , 8, 9]);
                    _b = o && !c;
                    if (!_b) return [3, 7];
                    return [4, (0, Es.bounded)(function () { return (0, Kt.invoke)(function (f, w) { return r.stopLocalServiceDiscovery({ success: f, fail: w }); }, Kt.netError); }, void 0, Date.now() + 2e3)];
                case 6:
                    _b = (_d.sent());
                    _d.label = 7;
                case 7:
                    _b;
                    return [3, 9];
                case 8:
                    v();
                    return [7];
                case 9: return [7];
                case 10: return [2];
            }
        }); });
    }
});
var rr = y(function (it) {
    "use strict";
    Object.defineProperty(it, "__esModule", { value: !0 });
    it.supportsBleDiscovery = Ao;
    it.availableTransports = Do;
    it.unsupportedTransport = Bo;
    var ko = tr();
    function Ao(r) { return !!(r.openBluetoothAdapter && r.startBluetoothDevicesDiscovery && r.stopBluetoothDevicesDiscovery && r.onBluetoothDeviceFound); }
    function Do(r) { var e = new Set; return r.openBluetoothAdapter && (r.createBLEConnection || r.startBluetoothDevicesDiscovery || r.getBluetoothDevices || r.getConnectedBluetoothDevices) && e.add("ble"), (r.createTCPSocket || r.createUDPSocket || (0, ko.supportsLocalDiscovery)(r)) && e.add("net"), e; }
    function Bo(r) { return r === "all" ? "No ALLBlue transports are supported in this MiniApp host" : "Transport '".concat(r, "' is not supported in this MiniApp host"); }
});
var fe = y(function (he) {
    "use strict";
    Object.defineProperty(he, "__esModule", { value: !0 });
    he.writable = he.readable = he.Broadcast = void 0;
    var zr = C();
    Object.defineProperty(he, "Broadcast", { enumerable: !0, get: function () { return zr.Broadcast; } });
    Object.defineProperty(he, "readable", { enumerable: !0, get: function () { return zr.readable; } });
    Object.defineProperty(he, "writable", { enumerable: !0, get: function () { return zr.writable; } });
});
var nt = y(function (st) {
    "use strict";
    Object.defineProperty(st, "__esModule", { value: !0 });
    st.activity = Gr;
    st.requireDiscovery = Hr;
    st.discoveryState = Uo;
    var Io = C(), Cs = Z(), Lo = rr(), qo = tr(), jo = fe();
    function Hr(r, e) { var t = (0, Lo.supportsBleDiscovery)(r), i = !!(r.createTCPSocket || r.createUDPSocket || (0, qo.supportsLocalDiscovery)(r)); if (!(e === "all" && (t || i) || e === "ble" && t || e === "net" && i))
        throw new Io.UnsupportedError("Mini-program host lacks ".concat(e, " discovery")); }
    var $r = (function () {
        function $r() {
            d(this, "running", { ble: 0, net: 0 });
            d(this, "observers", new Set);
        }
        $r.prototype.current = function (e) { return e === "all" ? this.running.ble + this.running.net > 0 : this.running[e] > 0; };
        $r.prototype.begin = function (e) {
            var _this = this;
            this.running[e]++, this.observers.forEach(function (i) { return i(); });
            var t = !1;
            return function () { t || (t = !0, _this.running[e]--, _this.observers.forEach(function (i) { return i(); })); };
        };
        $r.prototype.watch = function (e, t) {
            var _this = this;
            var i = function () { };
            return (0, jo.readable)(function (s) { if (t != null && t.aborted)
                return s.close(); var n, o = function () { var a = _this.current(e); a !== n && (n = a, s.enqueue(a)); }, c = function () { i(), s.close(); }; i = function () { _this.observers.delete(o), t == null || t.removeEventListener("abort", c); }, _this.observers.add(o), t == null || t.addEventListener("abort", c), o(); }, function () { return i(); });
        };
        return $r;
    }()), Ms = new WeakMap;
    function Gr(r) { var e = Ms.get(r); return e || (e = new $r, Ms.set(r, e)), e; }
    function Uo(r) { return { isDiscovering: function (e) {
            if (e === void 0) { e = "all"; }
            var t = (0, Cs.host)(r());
            return Hr(t, e), Gr(t).current(e);
        }, watchDiscoveryState: function (e, _b) {
            if (e === void 0) { e = "all"; }
            var _d = _b === void 0 ? {} : _b, t = _d.signal;
            var i = (0, Cs.host)(r());
            return Hr(i, e), Gr(i).watch(e, t);
        } }; }
});
var ir = y(function (ct) {
    "use strict";
    Object.defineProperty(ct, "__esModule", { value: !0 });
    ct.requireSocketAccess = As;
    ct.miniAppAccess = xo;
    ct.requireMiniAppAccess = No;
    var ee = C(), To = nt(), ot = Z(), Me = G();
    function Oo(r) { var e = r instanceof Error ? r.message : String(r); if (r instanceof ee.TimeoutError)
        return { status: "timeout", message: e }; if (r instanceof ee.CancelledError)
        return { status: "cancelled", message: e }; if (r instanceof ee.UnsupportedError)
        return { status: "unsupported", message: e }; if (r instanceof ee.PermissionError)
        return { status: "denied", message: e }; throw r; }
    function As(r, e) { if (!(e.protocol === "tcp" ? r.createTCPSocket : r.createUDPSocket))
        throw new ee.UnsupportedError("Missing MiniApp socket API for " + e.protocol); }
    var ks = new WeakMap;
    function Wo(r, e, t) { var i = function () { return (0, ot.call)(r, "authorize", { scope: "scope.bluetooth" }); }; if (t)
        return (0, Me.bounded)(i, t); var s = e.operation === "discover" ? e.transport : e.endpoint.transport === "ble" ? e.endpoint.deviceId : "", n = JSON.stringify([e.operation, s]), o = ks.get(r); o || (o = new Map, ks.set(r, o)); var c = o.get(n); if (c)
        return c; var a = o, u = i().finally(function () { return a.delete(n); }); return a.set(n, u), u; }
    var Vr = rr();
    function Ds(r, e, t, i) {
        return __awaiter(this, void 0, void 0, function () { var a, u, h, s, n, o, c, p, l_1, _b, _d; return __generator(this, function (_f) {
            switch (_f.label) {
                case 0:
                    if ((0, Me.check)(i), e.operation === "localNetwork")
                        return [2, { status: "unsupported" }];
                    s = e.operation === "discover" ? void 0 : e.endpoint, n = e.operation === "discover" ? e.transport : e.endpoint.transport, o = (0, Vr.availableTransports)(r);
                    if (n === "all" ? !o.size : !o.has(n))
                        return [2, { status: "unsupported", message: (0, Vr.unsupportedTransport)(n) }];
                    if (n === "all" && !(0, Vr.supportsBleDiscovery)(r))
                        return [2, { status: "ready", endpoint: void 0 }];
                    if (e.operation === "pair" || e.operation === "select")
                        return [2, { status: "unsupported", message: "Select a discovered BLE device in the application; MiniApp has no device chooser or Classic pairing API" }];
                    if (e.operation === "discover" && (0, To.requireDiscovery)(r, n === "all" ? "ble" : n), n === "net")
                        return [2, ((s == null ? void 0 : s.transport) === "net" && As(r, s), { status: "ready", endpoint: s })];
                    if (n !== "ble" && n !== "all")
                        return [2, { status: "unsupported" }];
                    if (!r.openBluetoothAdapter || e.operation === "open" && !r.createBLEConnection)
                        return [2, { status: "unsupported", message: "Missing MiniApp Bluetooth operation" }];
                    if ((s == null ? void 0 : s.transport) === "ble" && !s.deviceId)
                        return [2, { status: "selectionNeeded", message: "Choose an exact deviceId from BLE discovery" }];
                    c = (a = r.getAppAuthorizeSetting) == null ? void 0 : a.call(r).bluetoothAuthorized;
                    if (c === "denied")
                        return [2, { status: "denied", message: "Bluetooth is denied in OS settings" }];
                    if (((u = r.getSystemSetting) == null ? void 0 : u.call(r).bluetoothEnabled) === !1)
                        return [2, { status: "poweredOff" }];
                    if (c === "not determined")
                        return [2, { status: "requiresOperation" }];
                    if (!r.getSetting) return [3, 2];
                    return [4, (0, Me.bounded)(function () { return (0, ot.call)(r, "getSetting", {}); }, i)];
                case 1:
                    p = (h = (_f.sent()).authSetting) == null ? void 0 : h["scope.bluetooth"];
                    if (p === !0)
                        return [2, { status: "ready", endpoint: s }];
                    if (p === !1)
                        return [2, { status: "denied", message: "Enable Bluetooth in the MiniApp settings" }];
                    if (t === "status")
                        return [2, { status: "permissionNeeded" }];
                    return [3, 6];
                case 2:
                    if (!r.getBluetoothAdapterState) return [3, 6];
                    _f.label = 3;
                case 3:
                    _f.trys.push([3, 5, , 6]);
                    return [4, (0, Me.bounded)(function () { return (0, ot.call)(r, "getBluetoothAdapterState", {}); }, i)];
                case 4:
                    if ((_f.sent()).available === !0)
                        return [2, { status: "ready", endpoint: s }];
                    return [3, 6];
                case 5:
                    l_1 = _f.sent();
                    if (!(l_1 instanceof Error) || l_1 instanceof ee.PermissionError && !(l_1 instanceof ot.AdapterUnavailableError) || l_1 instanceof ee.CancelledError || l_1 instanceof ee.TimeoutError)
                        throw l_1;
                    return [3, 6];
                case 6:
                    if (!(t === "status")) return [3, 7];
                    _b = { status: "unknown" };
                    return [3, 11];
                case 7:
                    if (!(!r.authorize || !r.getSetting)) return [3, 8];
                    _d = { status: "requiresOperation" };
                    return [3, 10];
                case 8: return [4, Wo(r, e, i)];
                case 9:
                    _d = (_f.sent(), (0, Me.check)(i), { status: "ready", endpoint: s });
                    _f.label = 10;
                case 10:
                    _b = _d;
                    _f.label = 11;
                case 11: return [2, _b];
            }
        }); });
    }
    function xo(r) { function e(i_2, s_3) {
        return __awaiter(this, arguments, void 0, function (i, s, n) {
            var _b, o_1;
            if (n === void 0) { n = {}; }
            return __generator(this, function (_d) {
                switch (_d.label) {
                    case 0:
                        _d.trys.push([0, 4, , 5]);
                        if (!(i.operation === "localNetwork")) return [3, 1];
                        _b = ((0, Me.check)(n.signal), { status: "unsupported" });
                        return [3, 3];
                    case 1: return [4, Ds((0, ot.host)(r()), i, s, n.signal)];
                    case 2:
                        _b = _d.sent();
                        _d.label = 3;
                    case 3: return [2, _b];
                    case 4:
                        o_1 = _d.sent();
                        return [2, Oo(o_1)];
                    case 5: return [2];
                }
            });
        });
    } function t(i, s) { return e(i, "request", s); } return { requestAccess: t, accessStatus: function (i, s) { return e(i, "status", s); } }; }
    function No(r_2, e_19) {
        return __awaiter(this, arguments, void 0, function (r, e, t, i) {
            var o, s, n;
            if (t === void 0) { t = !1; }
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0: return [4, Ds(r, e, t ? "request" : "status", i)];
                    case 1:
                        s = _b.sent();
                        if ((0, Me.check)(i), s.status === "ready" || t && s.status === "requiresOperation")
                            return [2];
                        n = (o = s.message) != null ? o : "MiniApp access: " + s.status;
                        throw s.status === "unsupported" ? new ee.UnsupportedError(n) : s.status === "selectionNeeded" ? new ee.InvalidArgumentError(n) : new ee.PermissionError(n);
                }
            });
        });
    }
});
var Ls = y(function (Jr) {
    "use strict";
    Object.defineProperty(Jr, "__esModule", { value: !0 });
    Jr.bleState = zo;
    var Ro = C(), Is = Z(), Fo = fe();
    function sr(r, e) { var i, s; if (((i = r.getAppAuthorizeSetting) == null ? void 0 : i.call(r).bluetoothAuthorized) === "denied")
        return "unauthorized"; var t = (s = r.getSystemSetting) == null ? void 0 : s.call(r).bluetoothEnabled; return typeof t == "boolean" ? t ? "on" : "off" : e === !0 ? "on" : "unknown"; }
    function Bs(r) {
        return __awaiter(this, void 0, void 0, function () { var e, _b, _d, t_1; return __generator(this, function (_f) {
            switch (_f.label) {
                case 0:
                    e = sr(r);
                    if (e !== "unknown")
                        return [2, e];
                    if (!r.getBluetoothAdapterState)
                        return [2, r.openBluetoothAdapter ? "unknown" : "unsupported"];
                    _f.label = 1;
                case 1:
                    _f.trys.push([1, 3, , 4]);
                    _b = sr;
                    _d = [r];
                    return [4, (0, Is.call)(r, "getBluetoothAdapterState", {})];
                case 2: return [2, _b.apply(void 0, _d.concat([(_f.sent()).available]))];
                case 3:
                    t_1 = _f.sent();
                    return [2, sr(r)];
                case 4: return [2];
            }
        }); });
    }
    function zo(r) { function e() { try {
        return (0, Is.host)(r());
    }
    catch (t) {
        if (!(t instanceof Ro.UnsupportedError))
            throw t;
    } } return { adapterState: function () {
            return __awaiter(this, void 0, void 0, function () { var t; return __generator(this, function (_b) {
                t = e();
                return [2, t ? Bs(t) : "unsupported"];
            }); });
        }, watchAdapterState: function (_b) {
            var _d = _b === void 0 ? {} : _b, t = _d.signal;
            var i = function () { };
            return (0, Fo.readable)(function (s) { if (t != null && t.aborted)
                return s.close(); var n = e(); if (!n)
                return s.enqueue("unsupported"), s.close(); var o = !1, c; function a(p) { !o && c !== p && (c = p, s.enqueue(p)); } var u = function (p) { return a(sr(n, p.available)); }, h = !!(n.onBluetoothAdapterStateChange && n.offBluetoothAdapterStateChange), l = function () { i(), s.close(); }; i = function () { o = !0, h && n.offBluetoothAdapterStateChange(u), t == null || t.removeEventListener("abort", l); }, t == null || t.addEventListener("abort", l), h && n.onBluetoothAdapterStateChange(u), Bs(n).then(function (p) { o || (c === void 0 && a(p), h || l()); }, function (p) { o || (i(), s.error(p)); }); }, function () { return i(); });
        } }; }
});
var Kr = y(function (ut) {
    "use strict";
    Object.defineProperty(ut, "__esModule", { value: !0 });
    ut.devices = Qo;
    ut.scan = Us;
    ut.discover = Xo;
    var Ho = C(), at = Z(), $o = ir(), Qr = nt(), Go = fe(), Vo = G();
    function js(r) { var u, h, l, p, m, g, v, f; var e = new Uint8Array((u = r.advertisData) != null ? u : new ArrayBuffer(0)), i = (h = (e.length >= 8 ? Array.from(e.subarray(2, 8), function (w) { return w.toString(16).padStart(2, "0"); }).join("") : /^(?:[\da-f]{12}|(?:[\da-f]{2}:){5}[\da-f]{2})$/i.test(r.deviceId) ? r.deviceId.replace(/:/g, "") : "").toUpperCase().match(/../g)) == null ? void 0 : h.join(":"), s = __spreadArray([], __read((l = r.advertisServiceUUIDs) != null ? l : []), false), n = (p = r.address) != null ? p : /^(?:[\da-f]{2}:){5}[\da-f]{2}$/i.test(r.deviceId) ? r.deviceId : void 0, o = e.length < 2 ? [] : [{ companyId: e[0] | e[1] << 8, data: e.slice(2) }], c = (g = (m = r.manufacturerData) == null ? void 0 : m.map(function (_b) {
        var w = _b.companyId, b = _b.data;
        return ({ companyId: w, data: new Uint8Array(b).slice() });
    })) != null ? g : o, a = __assign(__assign(__assign(__assign({ kind: "ble", rssi: (v = r.RSSI) != null ? v : 0, connectable: (f = r.connectable) != null ? f : !0, serviceUuids: s, advertisedServices: s, manufacturerData: c }, r.localName !== void 0 && { localName: r.localName }), n !== void 0 && { address: n }), r.txPowerLevel !== void 0 && { txPowerDbm: r.txPowerLevel }), r.serviceData && { serviceData: Object.fromEntries(Object.entries(r.serviceData).map(function (_b) {
            var _d = __read(_b, 2), w = _d[0], b = _d[1];
            return [w, new Uint8Array(b).slice()];
        })) }); return __assign(__assign({ id: r.deviceId, deviceId: r.deviceId }, i && { macAddress: i }), { name: r.name || r.localName || "", transport: "ble", detail: a, toEndpoint: function () { return ({ transport: "ble", deviceId: r.deviceId }); } }); }
    function Jo(r) { return !(r != null && r.transport) || r.transport === "ble" || r.transport === "all"; }
    function Qo(r, e) {
        return __awaiter(this, void 0, void 0, function () {
            var n, o, _b, t, i, s, _d, _f, c;
            var e_19, _g;
            return __generator(this, function (_h) {
                switch (_h.label) {
                    case 0:
                        if (!Jo(e))
                            return [2, []];
                        return [4, (0, Vo.bounded)(function () { return Promise.all([r.getConnectedBluetoothDevices && (0, at.call)(r, "getConnectedBluetoothDevices", { services: [] }), r.getBluetoothDevices && (0, at.call)(r, "getBluetoothDevices", {})]); }, e == null ? void 0 : e.signal)];
                    case 1:
                        _b = __read.apply(void 0, [_h.sent(), 2]), t = _b[0], i = _b[1], s = new Map;
                        try {
                            for (_d = __values(__spreadArray(__spreadArray([], __read((n = t == null ? void 0 : t.devices) != null ? n : []), false), __read((o = i == null ? void 0 : i.devices) != null ? o : []), false)), _f = _d.next(); !_f.done; _f = _d.next()) {
                                c = _f.value;
                                s.set(c.deviceId, js(c));
                            }
                        }
                        catch (e_19_1) { e_19 = { error: e_19_1 }; }
                        finally {
                            try {
                                if (_f && !_f.done && (_g = _d.return)) _g.call(_d);
                            }
                            finally { if (e_19) throw e_19.error; }
                        }
                        return [2, __spreadArray([], __read(s.values()), false).filter(function (c) { return !(e != null && e.filter) || e.filter(c); })];
                }
            });
        });
    }
    var Xr = (function () {
        function class_5(e) {
            d(this, "api");
            d(this, "subscribers", new Set);
            d(this, "queue", Promise.resolve());
            d(this, "finish");
            d(this, "stopPending", !1);
            d(this, "detach", function () { });
            this.api = e;
        }
        class_5.prototype.schedule = function (e) { var t = this.queue.then(e); return this.queue = t.catch(function () { }), t; };
        class_5.prototype.add = function (e) {
            var _this = this;
            return this.subscribers.add(e), this.schedule(function () { return __awaiter(_this, void 0, void 0, function () {
                var t, i, _b, s_4, n_3, o_2, s_3, _d, _f, n;
                var e_20, _g;
                var _this = this;
                return __generator(this, function (_h) {
                    switch (_h.label) {
                        case 0:
                            if (!!(!this.subscribers.has(e) || this.finish)) return [3, 7];
                            _h.label = 1;
                        case 1:
                            _h.trys.push([1, 6, , 7]);
                            (0, Qr.requireDiscovery)(this.api, "ble");
                            _b = this.stopPending;
                            if (!_b) return [3, 3];
                            return [4, this.stop()];
                        case 2:
                            _b = (_h.sent());
                            _h.label = 3;
                        case 3:
                            _b;
                            return [4, (0, at.adapter)(this.api)];
                        case 4:
                            if (_h.sent(), !this.subscribers.has(e))
                                return [2];
                            s_4 = !0, n_3 = function (c) {
                                var e_21, _b;
                                if (s_4)
                                    try {
                                        for (var _d = __values(_this.subscribers), _f = _d.next(); !_f.done; _f = _d.next()) {
                                            var a = _f.value;
                                            a.found(c.devices);
                                        }
                                    }
                                    catch (e_21_1) { e_21 = { error: e_21_1 }; }
                                    finally {
                                        try {
                                            if (_f && !_f.done && (_b = _d.return)) _b.call(_d);
                                        }
                                        finally { if (e_21) throw e_21.error; }
                                    }
                            }, o_2 = function (c) {
                                var e_22, _b;
                                var a;
                                if (!(!s_4 || c.discovering !== !1)) {
                                    _this.detach(), (a = _this.finish) == null || a.call(_this), _this.finish = void 0;
                                    try {
                                        for (var _d = __values(_this.subscribers), _f = _d.next(); !_f.done; _f = _d.next()) {
                                            var u = _f.value;
                                            u.end();
                                        }
                                    }
                                    catch (e_22_1) { e_22 = { error: e_22_1 }; }
                                    finally {
                                        try {
                                            if (_f && !_f.done && (_b = _d.return)) _b.call(_d);
                                        }
                                        finally { if (e_22) throw e_22.error; }
                                    }
                                }
                            };
                            this.detach = function () { var c, a, u, h; s_4 && (s_4 = !1, (a = (c = _this.api).offBluetoothDeviceFound) == null || a.call(c, n_3), (h = (u = _this.api).offBluetoothAdapterStateChange) == null || h.call(u, o_2)); }, this.api.onBluetoothDeviceFound(n_3), (i = (t = this.api).onBluetoothAdapterStateChange) == null || i.call(t, o_2);
                            return [4, (0, at.call)(this.api, "startBluetoothDevicesDiscovery", { allowDuplicatesKey: !1, interval: 0, services: [] })];
                        case 5:
                            _h.sent(), s_4 && (this.finish = (0, Qr.activity)(this.api).begin("ble"));
                            return [3, 7];
                        case 6:
                            s_3 = _h.sent();
                            this.detach();
                            try {
                                for (_d = __values(this.subscribers), _f = _d.next(); !_f.done; _f = _d.next()) {
                                    n = _f.value;
                                    n.end(s_3);
                                }
                            }
                            catch (e_20_1) { e_20 = { error: e_20_1 }; }
                            finally {
                                try {
                                    if (_f && !_f.done && (_g = _d.return)) _g.call(_d);
                                }
                                finally { if (e_20) throw e_20.error; }
                            }
                            return [3, 7];
                        case 7: return [2];
                    }
                });
            }); });
        };
        class_5.prototype.remove = function (e) {
            var _this = this;
            return this.subscribers.delete(e), this.schedule(function () { return __awaiter(_this, void 0, void 0, function () { var _b; return __generator(this, function (_d) {
                switch (_d.label) {
                    case 0:
                        _b = this.subscribers.size;
                        if (_b) return [3, 2];
                        return [4, this.stop()];
                    case 1:
                        _b = (_d.sent());
                        _d.label = 2;
                    case 2:
                        _b;
                        return [2];
                }
            }); }); });
        };
        class_5.prototype.beforeConnect = function () {
            var e_23, _b;
            var _this = this;
            var e = this.schedule(function () { return _this.stop(); });
            try {
                for (var _d = __values(this.subscribers), _f = _d.next(); !_f.done; _f = _d.next()) {
                    var t = _f.value;
                    t.end();
                }
            }
            catch (e_23_1) { e_23 = { error: e_23_1 }; }
            finally {
                try {
                    if (_f && !_f.done && (_b = _d.return)) _b.call(_d);
                }
                finally { if (e_23) throw e_23.error; }
            }
            return e;
        };
        class_5.prototype.stop = function () {
            return __awaiter(this, void 0, void 0, function () { var e; return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        if (!(this.detach(), !(!this.finish && !this.stopPending))) return [3, 4];
                        this.stopPending = !0;
                        _b.label = 1;
                    case 1:
                        _b.trys.push([1, , 3, 4]);
                        return [4, (0, at.call)(this.api, "stopBluetoothDevicesDiscovery", {})];
                    case 2:
                        _b.sent(), this.stopPending = !1;
                        return [3, 4];
                    case 3:
                        (e = this.finish) == null || e.call(this), this.finish = void 0;
                        return [7];
                    case 4: return [2];
                }
            }); });
        };
        return class_5;
    }()), qs = new WeakMap;
    function Us(r) { var e = qs.get(r); return e || (e = new Xr(r), qs.set(r, e)), e; }
    function Xo(r, e, t) { var i = Us(r), s = function () { }; return (0, Go.readable)(function (n) { var h; var o = t == null ? void 0 : t.signal; if (o != null && o.aborted)
        return n.close(); try {
        (0, Qr.requireDiscovery)(r, (t == null ? void 0 : t.transport) === "all" ? "ble" : (h = t == null ? void 0 : t.transport) != null ? h : "ble");
    }
    catch (l) {
        n.error(l);
        return;
    } var c = { found: function (l) {
            var e_24, _b;
            try {
                try {
                    for (var l_2 = __values(l), l_2_1 = l_2.next(); !l_2_1.done; l_2_1 = l_2.next()) {
                        var p = l_2_1.value;
                        var m = js(p);
                        !m.name && e.allowUnnamedDevices === !1 || t != null && t.filter && !t.filter(m) || n.enqueue(m);
                    }
                }
                catch (e_24_1) { e_24 = { error: e_24_1 }; }
                finally {
                    try {
                        if (l_2_1 && !l_2_1.done && (_b = l_2.return)) _b.call(l_2);
                    }
                    finally { if (e_24) throw e_24.error; }
                }
            }
            catch (p) {
                c.end(p);
            }
        }, end: function (l) { Promise.resolve(s()).catch(function () { }), l !== void 0 ? n.error(l) : n.close(); } }, a = new AbortController, u = function () { return c.end(); }; s = function () { return (a.abort(), o == null || o.removeEventListener("abort", u), i.remove(c)); }, o == null || o.addEventListener("abort", u), (0, $o.requireMiniAppAccess)(r, Ho.AccessRequest.discover("ble"), t == null ? void 0 : t.interactive, a.signal).then(function () { a.signal.aborted || i.add(c); }, function (l) { a.signal.aborted || c.end(l); }); }, function () { return s(); }); }
});
var ze = y(function (Fe) {
    "use strict";
    Object.defineProperty(Fe, "__esModule", { value: !0 });
    Fe.size = Fe.Ring = void 0;
    var Ts = C();
    Object.defineProperty(Fe, "Ring", { enumerable: !0, get: function () { return Ts.Ring; } });
    Object.defineProperty(Fe, "size", { enumerable: !0, get: function () { return Ts.size; } });
});
var xs = y(function (or) {
    "use strict";
    Object.defineProperty(or, "__esModule", { value: !0 });
    or.HotspotStateWatches = void 0;
    var nr = C(), Ko = dt(), Yo = G();
    function Os(r) { return r && r.toLowerCase() !== "<unknown ssid>" ? r : void 0; }
    function Ws(r) { var e = r == null ? void 0 : r.toLowerCase(); return e && !["00:00:00:00:00:00", "02:00:00:00:00:00"].includes(e) ? e : void 0; }
    function Zo(r, e) { var t = Os(r.ssid), i = Os(e == null ? void 0 : e.SSID), s = Ws(r.bssid), n = Ws(e == null ? void 0 : e.BSSID); return t && i && i !== t || s && n && s !== n || r.localIp && (e != null && e.localIp) && r.localIp !== e.localIp ? "lost" : !i || !t || s && !n || r.localIp && !(e != null && e.localIp) ? "unknown" : "connected"; }
    function ec(r) { return /^(?:getConnectedWifi:fail\s+)?(?:no (?:wi-fi |wifi )?(?:network )?(?:is )?connected|(?:wi-fi |wifi )?(?:network )?(?:is )?not connected)[.!]?$/i.test(r.trim()); }
    var Yr = (function () {
        function class_6(e, t, i) {
            var _this = this;
            d(this, "api");
            d(this, "original");
            d(this, "partialInfo");
            d(this, "listeners", new Set);
            d(this, "timer");
            d(this, "observing");
            d(this, "listening", !1);
            d(this, "ticket", 0);
            d(this, "closed", !1);
            d(this, "lost", !1);
            d(this, "refresh", function () { _this.ticket++, _this.schedule(0); });
            this.api = e, this.original = t, this.partialInfo = i;
        }
        class_6.prototype.watch = function (_b) {
            var _this = this;
            var _d = _b === void 0 ? {} : _b, e = _d.signal;
            return (0, nr.hotspotStateStream)(e, function () { return _this.closed; }, function (t) { if (!_this.api.getConnectedWifi)
                throw new nr.UnsupportedError("The MiniApp host does not expose a connected Wi-Fi read"); if (_this.lost)
                return t.push("lost"), t.finish(), function () { }; var i = { ticket: ++_this.ticket, emit: t.push, finish: t.finish, discard: t.discard, fail: t.fail }; if (_this.listeners.add(i), !_this.listening && _this.api.onWifiConnected && _this.api.offWifiConnected)
                try {
                    _this.api.onWifiConnected(_this.refresh), _this.listening = !0;
                }
                catch (s) { } return _this.schedule(0), function () { _this.listeners.delete(i), _this.listeners.size || _this.idle(); }; });
        };
        class_6.prototype.close = function () {
            var e_25, _b;
            this.closed = !0;
            try {
                for (var _d = __values(this.listeners), _f = _d.next(); !_f.done; _f = _d.next()) {
                    var e = _f.value;
                    e.discard();
                }
            }
            catch (e_25_1) { e_25 = { error: e_25_1 }; }
            finally {
                try {
                    if (_f && !_f.done && (_b = _d.return)) _b.call(_d);
                }
                finally { if (e_25) throw e_25.error; }
            }
        };
        class_6.prototype.idle = function () { var e, t, i; if (clearTimeout(this.timer), this.timer = void 0, (e = this.observing) == null || e.abort(), this.listening) {
            this.listening = !1;
            try {
                (i = (t = this.api).offWifiConnected) == null || i.call(t, this.refresh);
            }
            catch (s) { }
        } };
        class_6.prototype.schedule = function (e) {
            var _this = this;
            this.observing || !this.listeners.size || (clearTimeout(this.timer), this.timer = setTimeout(function () { _this.observe(); }, e));
        };
        class_6.prototype.observe = function () {
            return __awaiter(this, void 0, void 0, function () {
                var e, t, i, s, s_5, _b, _d, n, _f, _g, s;
                var e_26, _h, e_27, _j;
                var _this = this;
                return __generator(this, function (_k) {
                    switch (_k.label) {
                        case 0:
                            this.timer = void 0;
                            e = new AbortController, t = this.ticket;
                            this.observing = e;
                            i = "unknown";
                            _k.label = 1;
                        case 1:
                            _k.trys.push([1, 3, , 4]);
                            return [4, (0, Yo.bounded)(function () { return (0, Ko.call)(_this.api, "getConnectedWifi", _this.partialInfo === void 0 ? {} : { partialInfo: _this.partialInfo }); }, e.signal, Date.now() + 5e3)];
                        case 2:
                            s = _k.sent();
                            i = (s == null ? void 0 : s.connected) === !1 ? "lost" : Zo(this.original, s == null ? void 0 : s.wifi);
                            return [3, 4];
                        case 3:
                            s_5 = _k.sent();
                            if (!e.signal.aborted && (s_5 instanceof nr.DisconnectedError && ec(s_5.message) && (i = "lost"), s_5 instanceof nr.UnsupportedError))
                                try {
                                    for (_b = __values(this.listeners), _d = _b.next(); !_d.done; _d = _b.next()) {
                                        n = _d.value;
                                        n.fail(s_5);
                                    }
                                }
                                catch (e_26_1) { e_26 = { error: e_26_1 }; }
                                finally {
                                    try {
                                        if (_d && !_d.done && (_h = _b.return)) _h.call(_b);
                                    }
                                    finally { if (e_26) throw e_26.error; }
                                }
                            return [3, 4];
                        case 4:
                            if (this.observing = void 0, !e.signal.aborted) {
                                this.lost = i === "lost";
                                try {
                                    for (_f = __values(this.listeners), _g = _f.next(); !_g.done; _g = _f.next()) {
                                        s = _g.value;
                                        (this.lost || s.ticket <= t) && i !== s.last && (s.last = i, s.emit(i)), this.lost && s.finish();
                                    }
                                }
                                catch (e_27_1) { e_27 = { error: e_27_1 }; }
                                finally {
                                    try {
                                        if (_g && !_g.done && (_j = _f.return)) _j.call(_f);
                                    }
                                    finally { if (e_27) throw e_27.error; }
                                }
                            }
                            this.schedule(t === this.ticket ? 500 : 0);
                            return [2];
                    }
                });
            });
        };
        return class_6;
    }());
    or.HotspotStateWatches = Yr;
});
var dt = y(function (ke) {
    "use strict";
    Object.defineProperty(ke, "__esModule", { value: !0 });
    ke.MiniAppWifiHotspot = void 0;
    ke.call = He;
    ke.lease = cr;
    ke.current = ii;
    var ie = C(), Zr = Z(), Ns = ce(), ei = ze(), tc = xs(), X = G();
    function He(r, e, t) { var i = r[e]; return i ? (0, Ns.invoke)(function (s, n) { return i.call(r, __assign(__assign({}, t), { success: s, fail: n })); }, Ns.netError) : Promise.reject(new ie.UnsupportedError("Host does not implement ".concat(e))); }
    var ri = (function () {
        function class_7(e) {
            d(this, "api");
            d(this, "users", 0);
            d(this, "queue", Promise.resolve());
            this.api = e;
        }
        class_7.prototype.schedule = function (e) { var t = this.queue.then(e); return this.queue = t.catch(function () { }), t; };
        class_7.prototype.acquire = function () {
            var _this = this;
            var e = !1, t;
            return { ready: this.schedule(function () { return __awaiter(_this, void 0, void 0, function () { var _b; return __generator(this, function (_d) {
                    switch (_d.label) {
                        case 0:
                            _b = this.users;
                            if (_b) return [3, 2];
                            return [4, He(this.api, "startWifi", {})];
                        case 1:
                            _b = (_d.sent());
                            _d.label = 2;
                        case 2:
                            _b, e = !0, this.users++;
                            return [2];
                    }
                }); }); }), release: function () { return t != null ? t : t = _this.schedule(function () { return __awaiter(_this, void 0, void 0, function () { var _b; return __generator(this, function (_d) {
                    switch (_d.label) {
                        case 0:
                            _b = e && --this.users === 0;
                            if (!_b) return [3, 2];
                            return [4, He(this.api, "stopWifi", {})];
                        case 1:
                            _b = (_d.sent());
                            _d.label = 2;
                        case 2:
                            _b;
                            return [2];
                    }
                }); }); }); } };
        };
        return class_7;
    }()), Rs = new WeakMap;
    function cr(r) { var e = Rs.get(r); return e || (e = new ri(r), Rs.set(r, e)), e.acquire(); }
    function Fs(r) { var s, n; var e = r.signalStrength, t = (s = r.RSSI) != null ? s : e === void 0 || !Number.isFinite(e) || e > 100 ? void 0 : e < 0 ? e : Math.round(e / 2 - 100), i = (n = r.seenTimestampMs) != null ? n : r.timestamp; return __assign(__assign(__assign(__assign(__assign(__assign(__assign({ ssid: r.SSID, band: (0, ie.wifiBandFromFrequencyMhz)(r.frequency) }, t !== void 0 && Number.isFinite(t) && { rssiDbm: t }), i !== void 0 && Number.isSafeInteger(i) && i >= 0 && { seenTimestampMs: i }), r.BSSID !== void 0 && { bssid: r.BSSID }), r.security !== void 0 && { security: r.security }), r.secure !== void 0 && { secure: r.secure }), r.signalStrength !== void 0 && { signalStrength: r.signalStrength }), r.frequency !== void 0 && { frequency: r.frequency, frequencyMhz: r.frequency }); }
    function zs(r) { return __assign(__assign(__assign(__assign({}, Fs(r)), { binding: __assign({ bindWifi: !0 }, r.BSSID && { bssid: r.BSSID }) }), r.gatewayIp && { gatewayIp: r.gatewayIp }), r.localIp && { localIp: r.localIp }); }
    function ii(r_2, e_28) {
        return __awaiter(this, arguments, void 0, function (r, e, t) {
            var i, s, s_6;
            if (t === void 0) { t = !1; }
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        _b.trys.push([0, 2, , 3]);
                        return [4, He(r, "getConnectedWifi", e === void 0 ? {} : { partialInfo: e })];
                    case 1:
                        s = _b.sent();
                        if (t && !((i = s == null ? void 0 : s.wifi) != null && i.SSID))
                            throw new ie.UnsupportedError("Host did not expose the connected Wi-Fi identity");
                        return [2, s.wifi ? zs(s.wifi) : null];
                    case 2:
                        s_6 = _b.sent();
                        if (s_6 instanceof ie.DisconnectedError)
                            return [2, null];
                        throw s_6;
                    case 3: return [2];
                }
            });
        });
    }
    var si = (function () {
        function class_8(e) {
            if (e === void 0) { e = {}; }
            d(this, "config");
            d(this, "pending", new Set);
            this.config = e;
        }
        class_8.prototype.cancelConnect = function () {
            var e_28, _b;
            try {
                for (var _d = __values(this.pending), _f = _d.next(); !_f.done; _f = _d.next()) {
                    var e = _f.value;
                    e.abort();
                }
            }
            catch (e_28_1) { e_28 = { error: e_28_1 }; }
            finally {
                try {
                    if (_f && !_f.done && (_b = _d.return)) _b.call(_d);
                }
                finally { if (e_28) throw e_28.error; }
            }
        };
        class_8.prototype.scan = function () {
            return __awaiter(this, arguments, void 0, function (_b) {
                var a, u, h, l, p, i, s, n, o, c;
                var _this = this;
                var _d = _b === void 0 ? {} : _b, e = _d.signal, _f = _d.timeoutMs, t = _f === void 0 ? 3e4 : _f;
                return __generator(this, function (_g) {
                    switch (_g.label) {
                        case 0:
                            i = (0, Zr.host)(this.config), s = (l = (u = this.config.platform) != null ? u : (a = i.getDeviceInfo) == null ? void 0 : a.call(i).platform) != null ? l : (h = i.getSystemInfoSync) == null ? void 0 : h.call(i).platform;
                            if ((s == null ? void 0 : s.toLowerCase()) === "ios")
                                throw new ie.UnsupportedError("iOS does not expose nearby Wi-Fi scans");
                            n = Date.now() + (0, ei.size)(t);
                            (0, X.check)(e, n);
                            o = cr(i);
                            _g.label = 1;
                        case 1:
                            _g.trys.push([1, , 4, 6]);
                            return [4, (0, X.bounded)(function () { return o.ready; }, e, n)];
                        case 2:
                            _g.sent();
                            return [4, (0, X.bounded)(function () { return __awaiter(_this, void 0, void 0, function () { var g, v; return __generator(this, function (_b) {
                                    switch (_b.label) {
                                        case 0:
                                            g = new Promise(function (f) { var w; c = function (b) { return f(b.wifiList); }, (w = i.onGetWifiList) == null || w.call(i, c); });
                                            return [4, He(i, "getWifiList", {})];
                                        case 1:
                                            v = _b.sent();
                                            if (v != null && v.wifiList)
                                                return [2, v.wifiList];
                                            if (!i.onGetWifiList)
                                                throw new ie.UnsupportedError("Wi-Fi list events are unavailable");
                                            return [2, g];
                                    }
                                }); }); }, e, n)];
                        case 3: return [2, (_g.sent()).map(Fs)];
                        case 4:
                            c && ((p = i.offGetWifiList) == null || p.call(i, c));
                            return [4, ti(o, e, n)];
                        case 5:
                            _g.sent();
                            return [7];
                        case 6: return [2];
                    }
                });
            });
        };
        class_8.prototype.currentNetwork = function () {
            return __awaiter(this, arguments, void 0, function (_b) {
                var i, s, n;
                var _d = _b === void 0 ? {} : _b, e = _d.signal, _f = _d.timeoutMs, t = _f === void 0 ? 3e4 : _f;
                return __generator(this, function (_g) {
                    switch (_g.label) {
                        case 0:
                            i = (0, Zr.host)(this.config), s = Date.now() + (0, ei.size)(t);
                            (0, X.check)(e, s);
                            n = cr(i);
                            _g.label = 1;
                        case 1:
                            _g.trys.push([1, , 4, 6]);
                            return [4, (0, X.bounded)(function () { return n.ready; }, e, s)];
                        case 2:
                            _g.sent();
                            return [4, (0, X.bounded)(function () { return ii(i); }, e, s)];
                        case 3: return [2, _g.sent()];
                        case 4: return [4, ti(n, e, s)];
                        case 5:
                            _g.sent();
                            return [7];
                        case 6: return [2];
                    }
                });
            });
        };
        class_8.prototype.connect = function (e) {
            return __awaiter(this, void 0, void 0, function () { var t, i, s; return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        t = new AbortController, i = e.signal, s = function () { return t.abort(i == null ? void 0 : i.reason); };
                        i != null && i.aborted && s(), i == null || i.addEventListener("abort", s, { once: !0 }), this.pending.add(t);
                        _b.label = 1;
                    case 1:
                        _b.trys.push([1, , 3, 4]);
                        return [4, this.join(__assign(__assign({}, e), { signal: t.signal }))];
                    case 2: return [2, _b.sent()];
                    case 3:
                        this.pending.delete(t), i == null || i.removeEventListener("abort", s);
                        return [7];
                    case 4: return [2];
                }
            }); });
        };
        class_8.prototype.join = function (_b) {
            return __awaiter(this, arguments, void 0, function (_d) {
                var c, a, u, h, l, _f, p_1, h_1;
                var e = _d.ssid, t = _d.security, i = _d.passphrase, s = _d.partialInfo, n = _d.signal, _g = _d.timeoutMs, o = _g === void 0 ? 3e4 : _g;
                return __generator(this, function (_h) {
                    switch (_h.label) {
                        case 0:
                            if ((0, X.check)(n), t === "unsupported")
                                throw new ie.UnsupportedError("Unsupported Wi-Fi security");
                            if (typeof e != "string") {
                                if (e.kind === "prefix")
                                    throw new ie.UnsupportedError("The host requires an exact SSID");
                                e = e.value;
                            }
                            if (!e)
                                throw new ie.InvalidArgumentError("A hotspot SSID is required");
                            c = (0, Zr.host)(this.config), a = Date.now() + (0, ei.size)(o);
                            (0, X.check)(n, a);
                            u = cr(c);
                            _h.label = 1;
                        case 1:
                            _h.trys.push([1, 7, , 9]);
                            return [4, (0, X.bounded)(function () { return u.ready; }, n, a)];
                        case 2:
                            _h.sent();
                            return [4, (0, X.bounded)(function () { return He(c, "connectWifi", __assign({ SSID: e, password: i != null ? i : "" }, s !== void 0 && { partialInfo: s })); }, n, a)];
                        case 3:
                            h = _h.sent();
                            if (!(h != null && h.wifi)) return [3, 4];
                            _f = zs(h.wifi);
                            return [3, 6];
                        case 4: return [4, (0, X.bounded)(function () { return ii(c, s); }, n, a)];
                        case 5:
                            _f = _h.sent();
                            _h.label = 6;
                        case 6:
                            l = _f;
                            if (!l)
                                throw new ie.DisconnectedError("No connected Wi-Fi network");
                            p_1 = new tc.HotspotStateWatches(c, l, s);
                            return [2, { info: l, watchState: function (m) { return p_1.watch(m); }, close: function () { return (p_1.close(), u.release()); } }];
                        case 7:
                            h_1 = _h.sent();
                            return [4, ti(u, n, a)];
                        case 8: throw _h.sent(), h_1;
                        case 9: return [2];
                    }
                });
            });
        };
        return class_8;
    }());
    ke.MiniAppWifiHotspot = si;
    function ti(r, e, t) {
        return __awaiter(this, void 0, void 0, function () { var i, _b; return __generator(this, function (_d) {
            switch (_d.label) {
                case 0:
                    i = r.release();
                    i.catch(function () { });
                    _b = !(e != null && e.aborted) && Date.now() < t;
                    if (!_b) return [3, 2];
                    return [4, (0, X.bounded)(function () { return i; }, e, t)];
                case 1:
                    _b = (_d.sent());
                    _d.label = 2;
                case 2:
                    _b;
                    return [2];
            }
        }); });
    }
});
var ci = y(function (ft) {
    "use strict";
    Object.defineProperty(ft, "__esModule", { value: !0 });
    ft.HotspotOpen = void 0;
    ft.acquireHotspot = sc;
    var z = C(), lt = dt(), rc = ze(), ar = G(), ht = new WeakMap;
    function ic(r) { var e = r.ssid; if (typeof e != "string" && e.kind !== "exact")
        throw new z.UnsupportedError("Host requires an exact SSID"); var t = typeof e == "string" ? e : e.value; if (!t)
        throw new z.InvalidArgumentError("A hotspot SSID is required"); if (r.security === "unsupported")
        throw new z.UnsupportedError("Unsupported Wi-Fi security"); if (r.joinOnce === !1)
        throw new z.UnsupportedError("Host cannot request a persistent Wi-Fi configuration"); return t; }
    var ni = (function () {
        function class_9(e, t, i, s) {
            var _this = this;
            d(this, "api");
            d(this, "config");
            d(this, "ssid");
            d(this, "users", new Set);
            d(this, "ready");
            d(this, "radio");
            d(this, "checking");
            d(this, "timer");
            d(this, "lost", !1);
            d(this, "closing");
            d(this, "settled");
            d(this, "changed", function () { !_this.closing && !_this.lost && _this.verify().catch(function () { }); });
            this.api = e, this.config = t, this.ssid = i, this.radio = (0, lt.lease)(e), this.ready = this.prepare(s);
        }
        class_9.prototype.compatible = function (e, t) { return t === this.ssid && this.config.passphrase === e.passphrase && this.config.security === e.security && !!this.config.partialInfo == !!e.partialInfo; };
        class_9.prototype.prepare = function (e) {
            return __awaiter(this, void 0, void 0, function () { var i, s, n, t; return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0: return [4, this.radio.ready];
                    case 1:
                        if (_b.sent(), this.closing)
                            throw new z.DisconnectedError("Hotspot request released");
                        return [4, (0, lt.current)(this.api, this.config.partialInfo, !0)];
                    case 2:
                        t = _b.sent();
                        if (!((t == null ? void 0 : t.ssid) !== this.ssid)) return [3, 5];
                        if (!e)
                            throw new z.PermissionError("Wi-Fi association requires an interactive open");
                        if (this.closing)
                            throw new z.DisconnectedError("Hotspot request released");
                        return [4, (0, lt.call)(this.api, "connectWifi", __assign({ SSID: this.ssid, password: (i = this.config.passphrase) != null ? i : "" }, this.config.partialInfo !== void 0 && { partialInfo: this.config.partialInfo }))];
                    case 3:
                        _b.sent();
                        return [4, (0, lt.current)(this.api, this.config.partialInfo, !0)];
                    case 4:
                        t = _b.sent();
                        _b.label = 5;
                    case 5:
                        if (t && this.config.security && t.security && t.security !== this.config.security)
                            throw new z.PermissionError("Host reported a different Wi-Fi security mode");
                        if ((t == null ? void 0 : t.ssid) !== this.ssid)
                            throw new z.DisconnectedError("Host did not confirm the requested hotspot");
                        if (this.closing)
                            throw new z.DisconnectedError("Hotspot request released");
                        return [2, (this.api.offWifiConnected && ((n = (s = this.api).onWifiConnected) == null || n.call(s, this.changed)), this.timer = setInterval(this.changed, 1e3), t)];
                }
            }); });
        };
        class_9.prototype.verify = function () {
            var _this = this;
            var e;
            return (e = this.checking) != null || (this.checking = this.observe().finally(function () { delete _this.checking; })), this.checking;
        };
        class_9.prototype.observe = function () {
            return __awaiter(this, void 0, void 0, function () {
                var i, e, t, _b, _d, s;
                var e_29, _f;
                return __generator(this, function (_g) {
                    switch (_g.label) {
                        case 0: return [4, this.ready];
                        case 1:
                            e = _g.sent();
                            return [4, (0, lt.current)(this.api, this.config.partialInfo, !0)];
                        case 2:
                            t = _g.sent();
                            if (t && e.bssid && !t.bssid)
                                throw new z.UnsupportedError("Connected BSSID is hidden");
                            if (!t || t.ssid !== e.ssid || e.bssid && ((i = t.bssid) == null ? void 0 : i.toLowerCase()) !== e.bssid.toLowerCase()) {
                                this.lost = !0;
                                try {
                                    for (_b = __values(__spreadArray([], __read(this.users), false)), _d = _b.next(); !_d.done; _d = _b.next()) {
                                        s = _d.value;
                                        s();
                                    }
                                }
                                catch (e_29_1) { e_29 = { error: e_29_1 }; }
                                finally {
                                    try {
                                        if (_d && !_d.done && (_f = _b.return)) _f.call(_b);
                                    }
                                    finally { if (e_29) throw e_29.error; }
                                }
                            }
                            if (this.lost || this.closing || !t)
                                throw new z.DisconnectedError("Selected hotspot lost");
                            return [2, t];
                    }
                });
            });
        };
        class_9.prototype.release = function (e) {
            var _this = this;
            var t, i;
            return this.users.delete(e), this.users.size ? Promise.resolve() : (this.closing || (clearInterval(this.timer), (i = (t = this.api).offWifiConnected) == null || i.call(t, this.changed), this.closing = this.radio.release(), this.settled = Promise.allSettled([this.ready, this.closing]).then(function () { ht.get(_this.api) === _this && ht.delete(_this.api); })), this.closing);
        };
        return class_9;
    }()), oi = (function () {
        function class_10() {
            d(this, "release");
            d(this, "closed", !1);
        }
        class_10.prototype.retain = function (e) { if (this.closed || this.release)
            return; var t = function () { }; e.users.add(t), this.release = function () { return e.release(t); }; };
        class_10.prototype.close = function () {
            return __awaiter(this, void 0, void 0, function () { var e; return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        this.closed = !0;
                        return [4, ((e = this.release) == null ? void 0 : e.call(this))];
                    case 1:
                        _b.sent();
                        return [2];
                }
            }); });
        };
        return class_10;
    }());
    ft.HotspotOpen = oi;
    function sc(r, e, t, i, s, n, o) {
        return __awaiter(this, void 0, void 0, function () { var l, c, a, _loop_5, u, h, p, p_2; return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    c = ic(e);
                    if (n = Math.min(n, Date.now() + (0, rc.size)((l = e.timeoutMs) != null ? l : 3e4)), (0, ar.check)(s, n), !r.startWifi || !r.stopWifi || !r.getConnectedWifi)
                        throw new z.UnsupportedError("Host cannot manage or verify Wi-Fi");
                    a = ht.get(r);
                    _loop_5 = function () {
                        var p;
                        return __generator(this, function (_d) {
                            switch (_d.label) {
                                case 0:
                                    p = a.settled;
                                    return [4, (0, ar.bounded)(function () { return p; }, s, n)];
                                case 1:
                                    _d.sent(), a = ht.get(r);
                                    return [2];
                            }
                        });
                    };
                    _b.label = 1;
                case 1:
                    if (!(a != null && a.settled)) return [3, 4];
                    return [5, _loop_5()];
                case 2:
                    _b.sent();
                    _b.label = 3;
                case 3: return [3, 1];
                case 4:
                    if (a && !a.compatible(e, c))
                        throw new z.BusyError("A different hotspot request is active");
                    a || (a = new ni(r, __assign({}, e), c, t), ht.set(r, a));
                    u = a;
                    u.users.add(i);
                    h = function () { return u.release(i); };
                    _b.label = 5;
                case 5:
                    _b.trys.push([5, 7, , 8]);
                    return [4, (0, ar.bounded)(function () { return u.verify(); }, s, n)];
                case 6:
                    p = _b.sent();
                    return [2, (o == null || o.retain(u), { info: p, verify: function () { return (0, ar.bounded)(function () { return u.verify(); }, s, n); }, close: h })];
                case 7:
                    p_2 = _b.sent();
                    throw h().catch(function () { }), p_2;
                case 8: return [2];
            }
        }); });
    }
});
var dr = y(function (B) {
    "use strict";
    Object.defineProperty(B, "__esModule", { value: !0 });
    B.noResponse = B.notifies = B.uuid = void 0;
    B.resolveProfile = ac;
    var ur = C(), ai = Z();
    B.uuid = ur.canonicalBleUuid;
    var nc = function (r) { return r.properties.notify || r.properties.indicate; };
    B.notifies = nc;
    var oc = function (r) { return r.properties.writeWithoutResponse || r.properties.writeNoResponse; };
    B.noResponse = oc;
    var ui = function (r) { return r.properties.write || (0, B.noResponse)(r); };
    function cc(r, e, t, i) { var a, u, h; var s = function (l) { return e.find(function (p) { return (0, B.uuid)(p.uuid) === (0, B.uuid)(l); }); }, n, o, c = i.flowUuid ? s(i.flowUuid) : void 0; if (t === "ivt-ff00")
        n = s((a = i.writeUuid) != null ? a : "ff02"), o = s((u = i.notifyUuid) != null ? u : "ff01"), c = s((h = i.flowUuid) != null ? h : "ff03");
    else if (t === "fsc-uart") {
        var l = ["fff1", "fff2", "fff3", "fff4"].map(s).filter(function (p) { return !!p; });
        n = i.writeUuid ? s(i.writeUuid) : l.find(ui), o = i.notifyUuid ? s(i.notifyUuid) : l.find(B.notifies);
    }
    else
        n = i.writeUuid ? s(i.writeUuid) : e.find(ui), o = i.notifyUuid ? s(i.notifyUuid) : e.find(function (l) { return l !== c && (0, B.notifies)(l); }); if (!(!n || !ui(n)) && !(i.notifyUuid && !o || i.flowUuid && !c))
        return o != null || (o = e.find(function (l) { return l !== c && l.properties.read; })), { serviceId: r, write: n, input: o, flow: c, ivt: t === "ivt-ff00" }; }
    function ac(r, e, t, i) {
        return __awaiter(this, void 0, void 0, function () {
            var u, h, s, n, l, o, c, a, a_1, a_1_1, l, _loop_6, o_3, o_3_1, p, state_4, e_30_1, e_31_1;
            var e_31, _b, e_30, _d;
            var _this = this;
            return __generator(this, function (_f) {
                switch (_f.label) {
                    case 0:
                        s = (u = t.profile) != null ? u : "auto";
                        if (s === "custom" && !t.serviceUuid)
                            throw new ur.InvalidArgumentError("Missing custom serviceUuid");
                        return [4, i(function () { return (0, ai.call)(r, "getBLEDeviceServices", { deviceId: e }); })];
                    case 1:
                        n = (_f.sent()).services;
                        if (!(s === "auto" && !t.serviceUuid && ((h = t.profileCandidates) != null && h.length))) return [3, 3];
                        return [4, (0, ur.selectBleCandidate)(t.profileCandidates, n.map(function (p) { return ({ uuid: p.uuid, characteristics: function () { return __awaiter(_this, void 0, void 0, function () { return __generator(this, function (_b) {
                                    switch (_b.label) {
                                        case 0: return [4, i(function () { return (0, ai.call)(r, "getBLEDeviceCharacteristics", { deviceId: e, serviceId: p.uuid }); })];
                                        case 1: return [2, (_b.sent()).characteristics];
                                    }
                                }); }); } }); }), t.writeWithResponse)];
                    case 2:
                        l = _f.sent();
                        return [2, __assign(__assign({}, l), { ivt: (0, B.uuid)(l.serviceId) === (0, B.uuid)("ff00") && !!l.flow && (0, B.uuid)(l.flow.uuid) === (0, B.uuid)("ff03") })];
                    case 3:
                        o = n.filter(function (l) { return !t.serviceUuid || (0, B.uuid)(t.serviceUuid) === (0, B.uuid)(l.uuid); }), c = new Map, a = s === "auto" ? ["ivt-ff00", "fsc-uart", "custom"] : [s];
                        _f.label = 4;
                    case 4:
                        _f.trys.push([4, 15, 16, 17]);
                        a_1 = __values(a), a_1_1 = a_1.next();
                        _f.label = 5;
                    case 5:
                        if (!!a_1_1.done) return [3, 14];
                        l = a_1_1.value;
                        _loop_6 = function (p) {
                            var m, _g, g;
                            return __generator(this, function (_h) {
                                switch (_h.label) {
                                    case 0:
                                        if (l !== "custom" && (0, B.uuid)(p) !== (0, B.uuid)(l === "ivt-ff00" ? "ff00" : "fff0") && (s === "auto" || !t.serviceUuid))
                                            return [2, "continue"];
                                        m = c.get(p);
                                        _g = m;
                                        if (_g) return [3, 2];
                                        return [4, i(function () { return (0, ai.call)(r, "getBLEDeviceCharacteristics", { deviceId: e, serviceId: p }); })];
                                    case 1:
                                        _g = (m = (_h.sent()).characteristics, c.set(p, m));
                                        _h.label = 2;
                                    case 2:
                                        _g;
                                        g = cc(p, m, l, t);
                                        if (g)
                                            return [2, { value: g }];
                                        return [2];
                                }
                            });
                        };
                        _f.label = 6;
                    case 6:
                        _f.trys.push([6, 11, 12, 13]);
                        o_3 = (e_30 = void 0, __values(o)), o_3_1 = o_3.next();
                        _f.label = 7;
                    case 7:
                        if (!!o_3_1.done) return [3, 10];
                        p = o_3_1.value.uuid;
                        return [5, _loop_6(p)];
                    case 8:
                        state_4 = _f.sent();
                        if (typeof state_4 === "object")
                            return [2, state_4.value];
                        _f.label = 9;
                    case 9:
                        o_3_1 = o_3.next();
                        return [3, 7];
                    case 10: return [3, 13];
                    case 11:
                        e_30_1 = _f.sent();
                        e_30 = { error: e_30_1 };
                        return [3, 13];
                    case 12:
                        try {
                            if (o_3_1 && !o_3_1.done && (_d = o_3.return)) _d.call(o_3);
                        }
                        finally { if (e_30) throw e_30.error; }
                        return [7];
                    case 13:
                        a_1_1 = a_1.next();
                        return [3, 5];
                    case 14: return [3, 17];
                    case 15:
                        e_31_1 = _f.sent();
                        e_31 = { error: e_31_1 };
                        return [3, 17];
                    case 16:
                        try {
                            if (a_1_1 && !a_1_1.done && (_b = a_1.return)) _b.call(a_1);
                        }
                        finally { if (e_31) throw e_31.error; }
                        return [7];
                    case 17: throw new ur.NotFoundError("No matching writable BLE characteristic");
                }
            });
        });
    }
});
var $s = y(function (pt) {
    "use strict";
    Object.defineProperty(pt, "__esModule", { value: !0 });
    pt.GattReads = void 0;
    pt.readTarget = dc;
    var $e = C(), di = Z(), te = dr(), uc = G();
    function Hs(r) { return (0, te.uuid)(r.serviceId) + "/" + (0, te.uuid)(r.characteristicId); }
    function dc(r, e, t, i, s, n) {
        return __awaiter(this, void 0, void 0, function () {
            var o, c, _loop_7, o_4, o_4_1, l, e_32_1, _b, a, u, h;
            var e_32, _d;
            return __generator(this, function (_f) {
                switch (_f.label) {
                    case 0: return [4, n(function () { return (0, di.call)(r, "getBLEDeviceServices", { deviceId: e }); })];
                    case 1:
                        o = (_f.sent()).services, c = [];
                        _loop_7 = function (l) {
                            var p, p_3, p_3_1, m;
                            var e_33, _g;
                            return __generator(this, function (_h) {
                                switch (_h.label) {
                                    case 0:
                                        if (s !== void 0 && (0, te.uuid)(l) !== (0, te.uuid)(s))
                                            return [2, "continue"];
                                        return [4, n(function () { return (0, di.call)(r, "getBLEDeviceCharacteristics", { deviceId: e, serviceId: l }); })];
                                    case 1:
                                        p = (_h.sent()).characteristics;
                                        try {
                                            for (p_3 = (e_33 = void 0, __values(p)), p_3_1 = p_3.next(); !p_3_1.done; p_3_1 = p_3.next()) {
                                                m = p_3_1.value;
                                                (0, te.uuid)(m.uuid) === (0, te.uuid)(i) && c.push({ c: m, serviceId: l });
                                            }
                                        }
                                        catch (e_33_1) { e_33 = { error: e_33_1 }; }
                                        finally {
                                            try {
                                                if (p_3_1 && !p_3_1.done && (_g = p_3.return)) _g.call(p_3);
                                            }
                                            finally { if (e_33) throw e_33.error; }
                                        }
                                        return [2];
                                }
                            });
                        };
                        _f.label = 2;
                    case 2:
                        _f.trys.push([2, 7, 8, 9]);
                        o_4 = __values(o), o_4_1 = o_4.next();
                        _f.label = 3;
                    case 3:
                        if (!!o_4_1.done) return [3, 6];
                        l = o_4_1.value.uuid;
                        return [5, _loop_7(l)];
                    case 4:
                        _f.sent();
                        _f.label = 5;
                    case 5:
                        o_4_1 = o_4.next();
                        return [3, 3];
                    case 6: return [3, 9];
                    case 7:
                        e_32_1 = _f.sent();
                        e_32 = { error: e_32_1 };
                        return [3, 9];
                    case 8:
                        try {
                            if (o_4_1 && !o_4_1.done && (_d = o_4.return)) _d.call(o_4);
                        }
                        finally { if (e_32) throw e_32.error; }
                        return [7];
                    case 9:
                        if (!c.length)
                            throw new $e.NotFoundError("GATT characteristic not found");
                        if (c.length > 1)
                            throw new $e.InvalidArgumentError("Ambiguous GATT characteristic");
                        _b = c[0], a = _b.c, u = _b.serviceId, h = [t.flow, t.input && (0, te.notifies)(t.input) ? t.input : void 0];
                        if (!a.properties.read || (0, te.uuid)(u) === (0, te.uuid)(t.serviceId) && h.some(function (l) { return l && (0, te.uuid)(l.uuid) === (0, te.uuid)(a.uuid); }))
                            throw new $e.UnsupportedError("GATT read requires a readable characteristic with no active subscription");
                        return [2, { deviceId: e, serviceId: u, characteristicId: a.uuid }];
                }
            });
        });
    }
    var li = (function () {
        function class_11(e) {
            d(this, "api");
            d(this, "pending", new Map);
            this.api = e;
        }
        class_11.prototype.request = function (e, t, i) {
            return __awaiter(this, void 0, void 0, function () {
                var s;
                var _this = this;
                return __generator(this, function (_b) {
                    if (!this.api.onBLECharacteristicValueChange)
                        throw new $e.UnsupportedError("BLE value events unavailable");
                    s = Hs(e);
                    if (this.pending.has(s))
                        throw new $e.BusyError("Previous GATT response is still outstanding");
                    return [2, (0, uc.bounded)(function () { return new Promise(function (n, o) { var c = { resolve: n, reject: o }; _this.pending.set(s, c), (0, di.call)(_this.api, "readBLECharacteristicValue", e).catch(function (a) { _this.pending.get(s) === c && _this.pending.delete(s), o(a); }); }); }, i, t)];
                });
            });
        };
        class_11.prototype.value = function (e) { var t = Hs(e), i = this.pending.get(t); return i ? (this.pending.delete(t), i.resolve(new Uint8Array(e.value).slice()), !0) : !1; };
        class_11.prototype.close = function () {
            var e_34, _b;
            try {
                for (var _d = __values(this.pending.values()), _f = _d.next(); !_f.done; _f = _d.next()) {
                    var e = _f.value;
                    e.reject(new $e.DisconnectedError("BLE connection closed"));
                }
            }
            catch (e_34_1) { e_34 = { error: e_34_1 }; }
            finally {
                try {
                    if (_f && !_f.done && (_b = _d.return)) _b.call(_d);
                }
                finally { if (e_34) throw e_34.error; }
            }
            this.pending.clear();
        };
        return class_11;
    }());
    pt.GattReads = li;
});
var pi = y(function (fi) {
    "use strict";
    Object.defineProperty(fi, "__esModule", { value: !0 });
    fi.router = hc;
    var lc = C(), hi = (function () {
        function hi(e) {
            var _this = this;
            d(this, "api");
            d(this, "receivers", new Map);
            d(this, "reserved", new Set);
            d(this, "values", !1);
            d(this, "states", !1);
            d(this, "mtus", !1);
            d(this, "value", function (e) { var t; return (t = _this.receivers.get(e.deviceId)) == null ? void 0 : t.value(e); });
            d(this, "state", function (e) { var t; e.connected || (t = _this.receivers.get(e.deviceId)) == null || t.disconnected(); });
            d(this, "mtu", function (e) { var t; return (t = _this.receivers.get(e.deviceId)) == null ? void 0 : t.mtuChanged(e.mtu); });
            this.api = e;
        }
        hi.prototype.reserve = function (e) { if (this.reserved.has(e))
            throw new lc.BusyError("Device already has an open connection"); this.reserved.add(e); };
        hi.prototype.attach = function (e, t, i) { this.receivers.set(e, t), !this.values && this.api.onBLECharacteristicValueChange && (this.api.onBLECharacteristicValueChange(this.value), this.values = !0), !this.states && this.api.onBLEConnectionStateChange && (this.api.onBLEConnectionStateChange(this.state), this.states = !0), i && !this.mtus && this.api.onBLEMTUChange && (this.api.onBLEMTUChange(this.mtu), this.mtus = !0); };
        hi.prototype.release = function (e) { this.reserved.delete(e), this.receivers.delete(e), !this.receivers.size && (this.values && this.api.offBLECharacteristicValueChange && (this.api.offBLECharacteristicValueChange(this.value), this.values = !1), this.states && this.api.offBLEConnectionStateChange && (this.api.offBLEConnectionStateChange(this.state), this.states = !1), this.mtus && this.api.offBLEMTUChange && (this.api.offBLEMTUChange(this.mtu), this.mtus = !1)); };
        return hi;
    }()), Gs = new WeakMap;
    function hc(r) { var e = Gs.get(r); return e || (e = new hi(r), Gs.set(r, e)), e; }
});
var vi = y(function (hr) {
    "use strict";
    Object.defineProperty(hr, "__esModule", { value: !0 });
    hr.MiniAppBleChannel = void 0;
    var re = C(), Vs = $s(), wt = Z(), q = dr(), pe = ze(), Js = pi(), lr = fe(), V = G(), Qs, fc = (Qs = Symbol.asyncDispose) != null ? Qs : Symbol.for("Symbol.asyncDispose"), wi = (function () {
        function class_12(e, t, i, s, n) {
            var _this = this;
            d(this, "api");
            d(this, "deviceId");
            d(this, "ep");
            d(this, "handles");
            d(this, "android");
            d(this, "status", "connected");
            d(this, "terminal");
            d(this, "ring");
            d(this, "data", new lr.Broadcast);
            d(this, "states", new lr.Broadcast);
            d(this, "reads", new V.Wakeup);
            d(this, "permits", new V.Wakeup);
            d(this, "ivt", { credits: 0, mtu: void 0 });
            d(this, "custom");
            d(this, "linkPayload");
            d(this, "mtuEvents", 0);
            d(this, "limits", new lr.Broadcast(function (e) { return (__assign({}, e)); }));
            d(this, "gatt");
            d(this, "writes", new re.SerialWrites);
            d(this, "lifetime", new AbortController);
            d(this, "closing");
            d(this, "writable");
            var o, c;
            this.api = e, this.deviceId = t, this.ep = i, this.handles = s, this.android = n, this.gatt = new Vs.GattReads(e), this.ring = new pe.Ring((o = i.ringCapacity) != null ? o : 65536), i.overrideChunkSize !== void 0 && (0, pe.size)(i.overrideChunkSize, 1), this.configureFlow((c = i.customFlow) != null ? c : null), this.writable = (0, lr.writable)(function (a) { return _this.write(a); }, function () { return _this.close(); });
        }
        Object.defineProperty(class_12.prototype, "disconnectReason", {
            get: function () { return this.status === "disconnected" ? this.terminal : void 0; },
            enumerable: false,
            configurable: true
        });
        Object.defineProperty(class_12.prototype, "state", {
            get: function () { return this.status; },
            enumerable: false,
            configurable: true
        });
        class_12.prototype.address = function (e) { return { deviceId: this.deviceId, serviceId: this.handles.serviceId, characteristicId: e }; };
        class_12.prototype.connected = function () { if (this.state !== "connected")
            throw new re.DisconnectedError("BLE device disconnected"); };
        class_12.prototype.start = function (e, t) {
            return __awaiter(this, void 0, void 0, function () {
                var n_4, o, c, _b, i, s, _loop_8, this_2, _d, _f, n, e_35_1;
                var e_35, _g;
                var _this = this;
                return __generator(this, function (_h) {
                    switch (_h.label) {
                        case 0:
                            if (!((0, Js.router)(this.api).attach(this.deviceId, this, this.android), this.android && this.api.setBLEMTU)) return [3, 2];
                            n_4 = Math.max(23, Math.min(512, Math.round(e) || 247)), o = this.mtuEvents;
                            return [4, t(function () { return (0, wt.call)(_this.api, "setBLEMTU", { deviceId: _this.deviceId, mtu: n_4 }).catch(function () { return null; }); })];
                        case 1:
                            c = _h.sent();
                            (c == null ? void 0 : c.mtu) !== void 0 && this.mtuEvents === o && this.mtuChanged(c.mtu);
                            _h.label = 2;
                        case 2:
                            _b = this.handles, i = _b.flow, s = _b.input;
                            _loop_8 = function (n) {
                                var _j;
                                return __generator(this, function (_k) {
                                    switch (_k.label) {
                                        case 0:
                                            this_2.connected();
                                            _j = n;
                                            if (!_j) return [3, 2];
                                            return [4, t(function () { return (0, wt.call)(_this.api, "notifyBLECharacteristicValueChange", __assign(__assign({}, _this.address(n)), { state: !0 })); })];
                                        case 1:
                                            _j = (_k.sent());
                                            _k.label = 2;
                                        case 2:
                                            _j;
                                            return [2];
                                    }
                                });
                            };
                            this_2 = this;
                            _h.label = 3;
                        case 3:
                            _h.trys.push([3, 8, 9, 10]);
                            _d = __values(new Set([i == null ? void 0 : i.uuid, s && (0, q.notifies)(s) ? s.uuid : void 0])), _f = _d.next();
                            _h.label = 4;
                        case 4:
                            if (!!_f.done) return [3, 7];
                            n = _f.value;
                            return [5, _loop_8(n)];
                        case 5:
                            _h.sent();
                            _h.label = 6;
                        case 6:
                            _f = _d.next();
                            return [3, 4];
                        case 7: return [3, 10];
                        case 8:
                            e_35_1 = _h.sent();
                            e_35 = { error: e_35_1 };
                            return [3, 10];
                        case 9:
                            try {
                                if (_f && !_f.done && (_g = _d.return)) _g.call(_d);
                            }
                            finally { if (e_35) throw e_35.error; }
                            return [7];
                        case 10:
                            this.connected();
                            return [2];
                    }
                });
            });
        };
        class_12.prototype.snapshot = function () { return __assign(__assign(__assign({}, this.linkPayload !== void 0 && { attMtu: this.linkPayload + 3, maxWritePayload: this.linkPayload }), this.ivt.mtu !== void 0 && { peerLimit: this.ivt.mtu }), { effectivePayload: this.maxPacketSize }); };
        class_12.prototype.profileInfo = function () {
            return __awaiter(this, void 0, void 0, function () { var t, i, e; return __generator(this, function (_b) {
                this.connected();
                e = this.handles;
                return [2, __assign(__assign(__assign({ serviceUuid: (0, q.uuid)(e.serviceId), writeUuid: (0, q.uuid)(e.write.uuid) }, e.input && (0, q.notifies)(e.input) && { notifyUuid: (0, q.uuid)(e.input.uuid) }), e.flow && { flowUuid: (0, q.uuid)(e.flow.uuid) }), { writeWithResponse: this.ep.writeType === "write" || this.ep.writeType !== "writeNoResponse" && ((i = (t = e.withResponse) != null ? t : this.ep.writeWithResponse) != null ? i : !(0, q.noResponse)(e.write)), writeMode: this.mode() })];
            }); });
        };
        class_12.prototype.mtu = function () {
            return __awaiter(this, void 0, void 0, function () { return __generator(this, function (_b) {
                return [2, (this.connected(), this.snapshot())];
            }); });
        };
        class_12.prototype.watchMtu = function (_b) {
            var _d = _b === void 0 ? {} : _b, e = _d.signal;
            if (this.connected(), !this.android || !this.api.onBLEMTUChange)
                throw new re.UnsupportedError("Host cannot observe MTU changes");
            return this.limits.watch(e, 64, this.snapshot());
        };
        class_12.prototype.readCharacteristic = function (e_36) {
            return __awaiter(this, arguments, void 0, function (e, _b) {
                var n, o, c;
                var _this = this;
                var _d = _b === void 0 ? {} : _b, t = _d.serviceUuid, _f = _d.timeoutMs, i = _f === void 0 ? 3e4 : _f, s = _d.signal;
                return __generator(this, function (_g) {
                    switch (_g.label) {
                        case 0:
                            n = Date.now() + (0, pe.size)(i), o = function (a) { return (_this.connected(), (0, V.bounded)(a, s, n)); };
                            return [4, (0, Vs.readTarget)(this.api, this.deviceId, this.handles, e, t, o)];
                        case 1:
                            c = _g.sent();
                            return [2, (this.connected(), this.gatt.request(c, n, s))];
                    }
                });
            });
        };
        class_12.prototype.mtuChanged = function (e) { if (this.android && Number.isInteger(e) && e >= 23) {
            if (this.mtuEvents++, this.linkPayload === e - 3)
                return;
            this.linkPayload = e - 3, this.limits.send(this.snapshot());
        } };
        class_12.prototype.value = function (e) { var o, c; if (this.state !== "connected" || this.gatt.value(e) || (0, q.uuid)(e.serviceId) !== (0, q.uuid)(this.handles.serviceId))
            return; var t = (0, q.uuid)(e.characteristicId), i = new Uint8Array(e.value), _b = this.handles, s = _b.flow, n = _b.input; if (s && t === (0, q.uuid)(s.uuid)) {
            if (i[0] === 1 && i.length >= 2 && (this.ivt.credits += i[1]), i[0] === 2 && i.length >= 3) {
                var u = this.ivt.mtu;
                this.ivt.mtu = i[1] | i[2] << 8 || void 0, u !== this.ivt.mtu && this.limits.send(this.snapshot());
            }
            var a = this.custom;
            if (a)
                try {
                    var u = a.config.parsePacket(i);
                    a.credits = Math.max(0, a.credits + ((o = u.creditDelta) != null ? o : 0)), u.newMtu && Number.isSafeInteger(u.newMtu) && u.newMtu > 0 && (a.mtu = u.newMtu);
                }
                catch (u) {
                    (c = this.terminal) != null || (this.terminal = Object.freeze({ kind: "transportError", message: String(u) })), this.close().catch(function () { });
                }
            this.permits.wake();
        } n && t === (0, q.uuid)(n.uuid) && i.length && (this.ring.append(i), this.data.send(i), this.reads.wake()); };
        class_12.prototype.mode = function (e) { var t = !e || e === "default" ? this.ep.writeMode : e; return (!t || t === "default") && (t = this.custom ? "custom-flow" : this.handles.ivt ? "ivt-ff03" : "chunked"), t === "ivt-ff03" && !this.handles.flow ? "chunked" : t; };
        class_12.prototype.packetSize = function (e) { var s, n, o, c, a; var t = e === "ivt-ff03" ? this.ivt.mtu : e === "custom-flow" ? (s = this.custom) == null ? void 0 : s.mtu : void 0, i = (c = (o = (n = this.linkPayload) != null ? n : this.ep.overrideChunkSize) != null ? o : t) != null ? c : 20; return Math.min(i, (a = this.ep.overrideChunkSize) != null ? a : 1 / 0, t != null ? t : 1 / 0); };
        Object.defineProperty(class_12.prototype, "maxPacketSize", {
            get: function () { return this.packetSize(this.mode()); },
            enumerable: false,
            configurable: true
        });
        class_12.prototype.write = function (e, t) {
            var _this = this;
            if (t === void 0) { t = {}; }
            return (0, V.bounded)(function () { return _this.enqueueWrite(e, t); }, t.signal);
        };
        class_12.prototype.writeReport = function (e, t) {
            if (t === void 0) { t = {}; }
            var i = new Uint8Array(e), s = new re.WriteProgress(i.byteLength, "driverAccepted", !1, t.onSubmitted);
            return this.enqueueWrite(i, t, s).then(function () { return s.result(); }, function (n) { return s.failure(n); });
        };
        class_12.prototype.cancelWrites = function () { this.writes.cancel(); };
        class_12.prototype.enqueueWrite = function (e, t, i) {
            var _this = this;
            return this.writes.run(t.signal, function (s) { return __awaiter(_this, void 0, void 0, function () { var h, n, o, c, a, u, _b; return __generator(this, function (_d) {
                switch (_d.label) {
                    case 0:
                        this.connected();
                        n = t.mode, o = t.withResponse, c = t.characteristicUuid, a = (h = t.writeType) != null ? h : o === void 0 ? this.ep.writeType : o ? "write" : "writeNoResponse";
                        return [4, this.writeTarget(c, a, s)];
                    case 1:
                        u = _d.sent();
                        if (!(n === "passthrough")) return [3, 3];
                        i == null || i.startPacket(e.length);
                        return [4, this.writePacket(e, u.uuid, u.writeType)];
                    case 2:
                        _b = (_d.sent(), i == null || i.completePacket());
                        return [3, 5];
                    case 3: return [4, this.send(e, this.mode(n), u.uuid, u.writeType, s, i)];
                    case 4:
                        _b = _d.sent();
                        _d.label = 5;
                    case 5:
                        _b, (0, V.check)(s);
                        return [2];
                }
            }); }); });
        };
        class_12.prototype.writeTarget = function (e, t, i) {
            return __awaiter(this, void 0, void 0, function () {
                var s, n, o;
                var _this = this;
                return __generator(this, function (_b) {
                    switch (_b.label) {
                        case 0:
                            s = this.handles.write;
                            if (!(e !== void 0 && (0, q.uuid)(e) !== (0, q.uuid)(s.uuid))) return [3, 2];
                            return [4, (0, V.bounded)(function () { return (0, wt.call)(_this.api, "getBLEDeviceCharacteristics", { deviceId: _this.deviceId, serviceId: _this.handles.serviceId }); }, i)];
                        case 1:
                            n = (_b.sent()).characteristics, o = n.find(function (c) { return (0, q.uuid)(c.uuid) === (0, q.uuid)(e); });
                            if (!o)
                                throw new re.NotFoundError("Writable characteristic is absent from the selected BLE service");
                            s = o;
                            _b.label = 2;
                        case 2:
                            if (t != null || (t = s === this.handles.write ? void 0 : (0, q.noResponse)(s) ? "writeNoResponse" : "write"), e !== void 0 && (!s.properties.write && !(0, q.noResponse)(s) || t === "write" && !s.properties.write || t === "writeNoResponse" && !(0, q.noResponse)(s)))
                                throw new re.UnsupportedError("BLE characteristic does not support the requested write property");
                            return [2, ((0, V.check)(i), { uuid: s.uuid, writeType: t })];
                    }
                });
            });
        };
        class_12.prototype.writePacket = function (e, t, i) {
            return __awaiter(this, void 0, void 0, function () {
                var c, s, n, o;
                var _this = this;
                return __generator(this, function (_b) {
                    switch (_b.label) {
                        case 0:
                            s = e.byteOffset === 0 && e.byteLength === e.buffer.byteLength && e.buffer instanceof ArrayBuffer ? e.buffer : e.slice().buffer, n = (c = this.handles.withResponse) != null ? c : this.ep.writeWithResponse, o = i != null ? i : n === void 0 ? "omit" : n ? "write" : "writeNoResponse";
                            return [4, (0, V.bounded)(function () { return (0, wt.call)(_this.api, "writeBLECharacteristicValue", __assign(__assign(__assign({}, _this.address(t)), { value: s }), o !== "omit" && { writeType: o })); }, this.lifetime.signal)];
                        case 1:
                            _b.sent();
                            return [2];
                    }
                });
            });
        };
        class_12.prototype.send = function (e, t, i, s, n, o) {
            return __awaiter(this, void 0, void 0, function () { var c, a, u, h, p_4, l, p_5, p, m_1; return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        if (t === "single-packet" && e.length > this.packetSize(t))
                            throw new re.PacketTooBigError("Payload exceeds MTU");
                        c = 0, a = this.ep.writeStallTimeoutMs || 1 / 0, u = Date.now() + a;
                        _b.label = 1;
                    case 1:
                        if (!(c < e.length)) return [3, 18];
                        this.connected(), (0, V.check)(n);
                        h = t === "ivt-ff03" ? this.ivt : t === "custom-flow" ? this.custom : void 0;
                        if (t === "custom-flow" && !h)
                            throw new re.UnsupportedError("Custom flow is not configured");
                        if (!(h && h.credits <= 0)) return [3, 6];
                        _b.label = 2;
                    case 2:
                        _b.trys.push([2, 4, , 5]);
                        return [4, this.permits.wait(n, u)];
                    case 3:
                        _b.sent();
                        return [3, 5];
                    case 4:
                        p_4 = _b.sent();
                        if ((0, V.check)(n), this.connected(), !(p_4 instanceof re.TimeoutError) || t !== "ivt-ff03" || !this.ep.ivtFallbackOnCreditTimeout)
                            throw p_4;
                        t = "chunked";
                        return [3, 5];
                    case 5: return [3, 17];
                    case 6:
                        l = e.subarray(c, c + this.packetSize(t));
                        h && h.credits--, o == null || o.startPacket(l.length);
                        _b.label = 7;
                    case 7:
                        _b.trys.push([7, 9, , 10]);
                        return [4, this.writePacket(l, i, s)];
                    case 8:
                        _b.sent();
                        return [3, 10];
                    case 9:
                        p_5 = _b.sent();
                        throw h && h.credits++, p_5;
                    case 10:
                        if (!(o == null || o.completePacket(), c += l.length, c < e.length && this.ep.interChunkDelayMs)) return [3, 16];
                        p = Date.now() + this.ep.interChunkDelayMs;
                        _b.label = 11;
                    case 11:
                        if (!(Date.now() < p)) return [3, 16];
                        this.connected();
                        _b.label = 12;
                    case 12:
                        _b.trys.push([12, 14, , 15]);
                        return [4, this.permits.wait(n, p)];
                    case 13:
                        _b.sent();
                        return [3, 15];
                    case 14:
                        m_1 = _b.sent();
                        if ((0, V.check)(n), !(m_1 instanceof re.TimeoutError))
                            throw m_1;
                        return [3, 15];
                    case 15: return [3, 11];
                    case 16:
                        u = Date.now() + a;
                        _b.label = 17;
                    case 17: return [3, 1];
                    case 18: return [2];
                }
            }); });
        };
        class_12.prototype.receive = function (e, t, i) {
            return __awaiter(this, void 0, void 0, function () { var s, n, o; return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        (0, V.check)(i), (0, pe.size)(e);
                        s = !0;
                        _b.label = 1;
                    case 1:
                        if (!(e > 0 && this.ring.length === 0)) return [3, 6];
                        this.connected();
                        n = this.handles.input;
                        if (!(s && (n != null && n.properties.read) && !(0, q.notifies)(n))) return [3, 3];
                        s = !1;
                        return [4, this.gatt.request(this.address(n.uuid), t, i)];
                    case 2:
                        o = _b.sent();
                        o.length && (this.ring.append(o), this.data.send(o), this.reads.wake());
                        return [3, 5];
                    case 3: return [4, this.reads.wait(i, t)];
                    case 4:
                        _b.sent();
                        _b.label = 5;
                    case 5: return [3, 1];
                    case 6: return [2, this.ring.take(e)];
                }
            }); });
        };
        class_12.prototype.read = function (e, _b) {
            if (e === void 0) { e = 65536; }
            var _d = _b === void 0 ? {} : _b, _f = _d.timeoutMs, t = _f === void 0 ? 3e4 : _f, i = _d.signal;
            return this.receive(e, Date.now() + t, i);
        };
        class_12.prototype.readExact = function (e_36) {
            return __awaiter(this, arguments, void 0, function (e, _b) {
                var s, n, o, c;
                var _d = _b === void 0 ? {} : _b, _f = _d.timeoutMs, t = _f === void 0 ? 3e4 : _f, i = _d.signal;
                return __generator(this, function (_g) {
                    switch (_g.label) {
                        case 0:
                            s = new Uint8Array((0, pe.size)(e)), n = Date.now() + t;
                            o = 0;
                            _g.label = 1;
                        case 1:
                            if (!(o < e)) return [3, 4];
                            return [4, this.receive(e - o, n, i)];
                        case 2:
                            c = _g.sent();
                            s.set(c, o), o += c.length;
                            _g.label = 3;
                        case 3: return [3, 1];
                        case 4: return [2, s];
                    }
                });
            });
        };
        class_12.prototype.tryRead = function () {
            return __awaiter(this, arguments, void 0, function (e) {
                if (e === void 0) { e = 65536; }
                return __generator(this, function (_b) {
                    return [2, this.ring.take(e)];
                });
            });
        };
        class_12.prototype.clearReadBuffer = function () {
            return __awaiter(this, void 0, void 0, function () { return __generator(this, function (_b) {
                this.ring.clear();
                return [2];
            }); });
        };
        class_12.prototype.watch = function (_b) {
            var _d = _b === void 0 ? {} : _b, e = _d.signal, _f = _d.queueCapacity, t = _f === void 0 ? 64 : _f;
            return this.data.watch(e, (0, pe.size)(t, 1));
        };
        class_12.prototype.watchState = function (_b) {
            var _d = _b === void 0 ? {} : _b, e = _d.signal;
            return this.states.watch(e, 8, this.state);
        };
        class_12.prototype.configureFlow = function (e) { this.custom = e ? { config: e, credits: (0, pe.size)(e.initialCredits), mtu: e.initialMtu === void 0 ? void 0 : (0, pe.size)(e.initialMtu, 1) } : void 0, this.permits.wake(); };
        class_12.prototype.setCustomFlow = function (e_36) {
            return __awaiter(this, arguments, void 0, function (e, _b) {
                var _d = _b === void 0 ? {} : _b, t = _d.signal;
                return __generator(this, function (_f) {
                    (0, V.check)(t), this.connected(), this.configureFlow(e);
                    return [2];
                });
            });
        };
        class_12.prototype.disconnected = function () { var t; if (this.status === "disconnected")
            return; (t = this.terminal) != null || (this.terminal = Object.freeze({ kind: "bluetoothLinkLost" })), this.status = "disconnected"; var e = new re.DisconnectedError("BLE device disconnected"); this.writes.cancel(e), this.lifetime.abort(e), (0, Js.router)(this.api).release(this.deviceId), this.states.send(this.status), this.states.close(), this.data.close(), this.limits.close(), this.gatt.close(), this.reads.wake(), this.permits.wake(); };
        class_12.prototype.close = function () {
            var _this = this;
            var e;
            return this.closing ? this.closing : this.state === "disconnected" ? Promise.resolve() : ((e = this.terminal) != null || (this.terminal = Object.freeze({ kind: "localClose" })), this.status = "disconnecting", this.gatt.close(), this.states.send(this.status), this.reads.wake(), this.permits.wake(), this.closing = (0, wt.call)(this.api, "closeBLEConnection", { deviceId: this.deviceId }).then(function () { }).finally(function () { return _this.disconnected(); }), this.closing);
        };
        class_12.prototype[fc] = function () { return this.close(); };
        return class_12;
    }());
    hr.MiniAppBleChannel = wi;
});
var Xs = y(function (mi) {
    "use strict";
    Object.defineProperty(mi, "__esModule", { value: !0 });
    mi.openBle = gc;
    var ae = C(), pc = ir(), wc = vi(), vc = et(), mc = Kr(), fr = Z(), bc = dr(), yc = pi(), vt = G();
    function gc(r_2, e_36) {
        return __awaiter(this, arguments, void 0, function (r, e, t) {
            var a, u, i, s, n, o, c;
            var _this = this;
            if (t === void 0) { t = {}; }
            return __generator(this, function (_b) {
                if (e.transport !== "ble")
                    throw new ae.UnsupportedError("Unsupported mini-program transport");
                i = (0, fr.host)(r), s = e.deviceId;
                if (!s)
                    throw new ae.InvalidArgumentError("A BLE deviceId is required");
                if (e.preferredMtu !== void 0 && (!Number.isInteger(e.preferredMtu) || e.preferredMtu < 23 || e.preferredMtu > 517))
                    throw new ae.InvalidArgumentError("preferredMtu must be an ATT MTU between 23 and 517");
                if (e.writeStallTimeoutMs !== void 0 && (!Number.isSafeInteger(e.writeStallTimeoutMs) || e.writeStallTimeoutMs < 0 || e.writeStallTimeoutMs > 2147483647))
                    throw new ae.InvalidArgumentError("Invalid writeStallTimeoutMs");
                if (e.interChunkDelayMs !== void 0 && (!Number.isSafeInteger(e.interChunkDelayMs) || e.interChunkDelayMs < 0 || e.interChunkDelayMs > 2147483647))
                    throw new ae.InvalidArgumentError("Invalid interChunkDelayMs");
                n = (a = e.connectTimeoutMs) != null ? a : 15e3;
                if (!Number.isSafeInteger(n) || n <= 0 || n > 2147483647)
                    throw new ae.InvalidArgumentError("Invalid BLE connect timeout");
                o = (u = i.getPerformance) == null ? void 0 : u.call(i), c = (0, yc.router)(i);
                return [2, (0, ae.openWithRetry)(t, function (h) { return __awaiter(_this, void 0, void 0, function () { var l; return __generator(this, function (_b) {
                        switch (_b.label) {
                            case 0:
                                l = Date.now() + n;
                                return [4, (0, vt.bounded)(function () { return (0, pc.requireMiniAppAccess)(i, ae.AccessRequest.open(e), t.interactive, h); }, h, l)];
                            case 1:
                                _b.sent();
                                return [4, (0, vt.bounded)(function () { return (0, fr.adapter)(i); }, h, l)];
                            case 2:
                                _b.sent();
                                return [4, (0, vt.bounded)(function () { return (0, mc.scan)(i).beforeConnect(); }, h, l)];
                            case 3: return [2, (_b.sent(), s)];
                        }
                    }); }); }, function (h, l, p) { return __awaiter(_this, void 0, void 0, function () {
                        var A, W, H, R, U, j, m, g, v, f, w, b, _, P, T, P_1, T_1, T, Er, Ve_1;
                        var _this = this;
                        return __generator(this, function (_b) {
                            switch (_b.label) {
                                case 0:
                                    m = Math.min(n, p != null ? p : 1 / 0), g = Date.now() + m, v = function (P) { return (0, vt.bounded)(P, l, g); };
                                    (0, vt.check)(l, g), c.reserve(h);
                                    f = function () { return (0, fr.call)(i, "closeBLEConnection", { deviceId: h }).catch(function (P) { if (!(P instanceof ae.DisconnectedError))
                                        throw P; }); }, w = !1, b = (0, fr.call)(i, "createBLEConnection", { deviceId: h, timeout: m }).finally(function () { w = !0; });
                                    _b.label = 1;
                                case 1:
                                    _b.trys.push([1, 5, , 10]);
                                    return [4, v(function () { return b; })];
                                case 2:
                                    _b.sent();
                                    return [4, (0, bc.resolveProfile)(i, h, e, v)];
                                case 3:
                                    P = _b.sent(), T = (R = (W = r.platform) != null ? W : (A = i.getDeviceInfo) == null ? void 0 : A.call(i).platform) != null ? R : (H = i.getSystemInfoSync) == null ? void 0 : H.call(i).platform;
                                    _ = new wc.MiniAppBleChannel(i, h, e, P, (T == null ? void 0 : T.toLowerCase()) === "android");
                                    return [4, _.start((j = (U = e.preferredMtu) != null ? U : r.preferredMtu) != null ? j : 247, v)];
                                case 4: return [2, (_b.sent(), _)];
                                case 5:
                                    P_1 = _b.sent();
                                    if (!_) return [3, 7];
                                    T_1 = _.close();
                                    T_1.catch(function () { });
                                    return [4, v(function () { return T_1; })];
                                case 6:
                                    _b.sent();
                                    return [3, 9];
                                case 7:
                                    T = !w, Er = f(), Ve_1 = Promise.all([Er, T ? b.then(function () { return !0; }, function () { return !1; }) : !1]).then(function (_b) { return __awaiter(_this, [_b], void 0, function (_d) {
                                        var _f;
                                        var _g = __read(_d, 2), M = _g[1];
                                        return __generator(this, function (_h) {
                                            switch (_h.label) {
                                                case 0:
                                                    _f = M;
                                                    if (!_f) return [3, 2];
                                                    return [4, f()];
                                                case 1:
                                                    _f = (_h.sent());
                                                    _h.label = 2;
                                                case 2:
                                                    _f, c.release(h);
                                                    return [2];
                                            }
                                        });
                                    }); });
                                    Ve_1.catch(function () { });
                                    return [4, v(function () { return Ve_1; })];
                                case 8:
                                    _b.sent();
                                    _b.label = 9;
                                case 9: throw P_1;
                                case 10: return [2];
                            }
                        });
                    }); }, vc.retryableConnect, o == null ? void 0 : o.now.bind(o))];
            });
        });
    }
});
var wr = y(function (Ge) {
    "use strict";
    Object.defineProperty(Ge, "__esModule", { value: !0 });
    Ge.NetChannel = void 0;
    Ge.address = Ec;
    Ge.exactBuffer = Ys;
    var me = C(), bi = ce(), we = ze(), pr = fe(), ve = G(), Ks, _c = (Ks = Symbol.asyncDispose) != null ? Ks : Symbol.for("Symbol.asyncDispose");
    function Ec(r, e) { if (!(r != null && r.trim()) || !Number.isInteger(e) || e < 1 || e > 65535)
        throw new me.InvalidArgumentError("A host and a valid destination port are required"); }
    function Ys(r) { return r.buffer instanceof ArrayBuffer && r.byteOffset === 0 && r.byteLength === r.buffer.byteLength ? r.buffer : new Uint8Array(r).buffer; }
    var yi = (function () {
        function class_13(e, t, i, s, n) {
            var _this = this;
            d(this, "socket");
            d(this, "limit");
            d(this, "datagram");
            d(this, "status", "connecting");
            d(this, "terminal");
            d(this, "releases", []);
            d(this, "failure", new me.DisconnectedError("Socket disconnected"));
            d(this, "ring");
            d(this, "data", new pr.Broadcast);
            d(this, "packets", new pr.Broadcast(function (e) { return ({ data: e.data.slice() }); }));
            d(this, "states", new pr.Broadcast);
            d(this, "reads", new ve.Wakeup);
            d(this, "permits", new ve.Wakeup);
            d(this, "pending", new Set);
            d(this, "flow");
            d(this, "writes", new me.SerialWrites);
            d(this, "writable", (0, pr.writable)(function (e) { return _this.write(e); }, function () { return _this.close(); }));
            d(this, "onMessage", function (e) { var i; if (_this.status === "disconnected" || _this.status === "disconnecting")
                return; _this.observeMessage(e); var t = new Uint8Array(e.message); if (_this.ring.append(t), _this.data.send(t), _this.packets.send({ data: t }), _this.reads.wake(), !!_this.flow)
                try {
                    var s_7 = _this.flow.config.parsePacket(t);
                    _this.flow.credits = Math.max(0, _this.flow.credits + ((i = s_7.creditDelta) != null ? i : 0)), s_7.newMtu !== void 0 && (_this.flow.mtu = (0, we.size)(s_7.newMtu, 1)), _this.permits.wake();
                }
                catch (s) {
                    _this.onError(s);
                } });
            d(this, "onError", function (e) { _this.terminal || (_this.failure = (0, bi.netError)(e), _this.terminal = Object.freeze({ kind: "transportError", status: _this.failure.status, message: _this.failure.message }), _this.close().catch(function () { })); });
            d(this, "onClose", function () {
                var e_36, _b, e_37, _d;
                var e, t, i, s, n, o, c;
                if (_this.status !== "disconnected") {
                    (e = _this.terminal) != null || (_this.terminal = Object.freeze({ kind: "unknown" })), _this.status = "disconnected", (i = (t = _this.socket).offClose) == null || i.call(t, _this.onClose), (n = (s = _this.socket).offError) == null || n.call(s, _this.onError), (c = (o = _this.socket).offMessage) == null || c.call(o, _this.onMessage), _this.states.send(_this.status), _this.states.close(), _this.data.close(), _this.packets.close(), _this.reads.wake(), _this.permits.wake(), _this.writes.cancel(_this.failure);
                    try {
                        for (var _f = __values(_this.pending), _g = _f.next(); !_g.done; _g = _f.next()) {
                            var a = _g.value;
                            a(_this.failure);
                        }
                    }
                    catch (e_36_1) { e_36 = { error: e_36_1 }; }
                    finally {
                        try {
                            if (_g && !_g.done && (_b = _f.return)) _b.call(_f);
                        }
                        finally { if (e_36) throw e_36.error; }
                    }
                    _this.pending.clear();
                    try {
                        for (var _h = __values(_this.releases.splice(0)), _j = _h.next(); !_j.done; _j = _h.next()) {
                            var a = _j.value;
                            a();
                        }
                    }
                    catch (e_37_1) { e_37 = { error: e_37_1 }; }
                    finally {
                        try {
                            if (_j && !_j.done && (_d = _h.return)) _d.call(_h);
                        }
                        finally { if (e_37) throw e_37.error; }
                    }
                }
            });
            this.socket = e, this.limit = i, this.datagram = s, this.ring = new we.Ring(t != null ? t : 65536), this.configure(n != null ? n : null);
        }
        Object.defineProperty(class_13.prototype, "disconnectReason", {
            get: function () { return this.status === "disconnected" ? this.terminal : void 0; },
            enumerable: false,
            configurable: true
        });
        class_13.prototype.onTerminal = function (e) { this.status === "disconnected" ? e() : this.releases.push(e); };
        class_13.prototype.networkLost = function () { this.terminal || (this.terminal = Object.freeze({ kind: "networkLost" }), this.failure = new me.DisconnectedError("Associated network lost"), this.close().catch(function () { })); };
        class_13.prototype.listen = function () { this.socket.onError(this.onError), this.socket.onClose(this.onClose), this.socket.onMessage(this.onMessage); };
        class_13.prototype.connected = function () { if (this.status === "disconnected")
            throw this.failure; this.status = "connected", this.states.send(this.status); };
        class_13.prototype.whileOpen = function (e) {
            var _this = this;
            var t;
            return new Promise(function (i, s) { if (_this.status === "disconnected")
                throw _this.failure; _this.pending.add(t = s), e().then(i, s); }).finally(function () { return _this.pending.delete(t); });
        };
        class_13.prototype.observeMessage = function (e) { };
        Object.defineProperty(class_13.prototype, "state", {
            get: function () { return this.status; },
            enumerable: false,
            configurable: true
        });
        Object.defineProperty(class_13.prototype, "maxPacketSize", {
            get: function () { var e, t; return Math.min(this.limit, (t = (e = this.flow) == null ? void 0 : e.mtu) != null ? t : 1 / 0); },
            enumerable: false,
            configurable: true
        });
        class_13.prototype.ensureConnected = function () { if (this.status !== "connected")
            throw this.failure; };
        class_13.prototype.configure = function (e) { this.flow = e ? { config: e, credits: (0, we.size)(e.initialCredits), mtu: e.initialMtu === void 0 ? void 0 : (0, we.size)(e.initialMtu, 1) } : void 0, this.permits.wake(); };
        class_13.prototype.setCustomFlow = function (e_38) {
            return __awaiter(this, arguments, void 0, function (e, _b) {
                var _d = _b === void 0 ? {} : _b, t = _d.signal;
                return __generator(this, function (_f) {
                    (0, ve.check)(t), this.ensureConnected(), this.configure(e);
                    return [2];
                });
            });
        };
        class_13.prototype.write = function (e, t) {
            var _this = this;
            if (t === void 0) { t = {}; }
            var i = this.writes.run(t.signal, function (s) { return _this.send(e, __assign(__assign({}, t), { signal: s })); });
            return (0, ve.bounded)(function () { return i; }, t.signal);
        };
        class_13.prototype.writeReport = function (e, t) {
            var _this = this;
            if (t === void 0) { t = {}; }
            var i = new Uint8Array(e), s = new me.WriteProgress(i.byteLength, "driverAccepted", !1, t.onSubmitted);
            return this.writes.run(void 0, function (n) { return _this.send(i, __assign(__assign({}, t), { signal: n }), s); }).then(function () { return s.result(); }, function (n) { return s.failure(n); });
        };
        class_13.prototype.cancelWrites = function () { this.writes.cancel(); };
        class_13.prototype.send = function (e_38, _b, s_8) {
            return __awaiter(this, arguments, void 0, function (e, _d, s) {
                var o, n, _loop_9, this_3, state_5;
                var _this = this;
                var t = _d.signal, _f = _d.mode, i = _f === void 0 ? "default" : _f;
                return __generator(this, function (_g) {
                    switch (_g.label) {
                        case 0:
                            if (i === "ivt-ff03")
                                throw new me.UnsupportedError("IVT flow requires BLE");
                            n = 0;
                            _loop_9 = function () {
                                var c, a, u, h_2;
                                return __generator(this, function (_h) {
                                    switch (_h.label) {
                                        case 0:
                                            (0, ve.check)(t), this_3.ensureConnected();
                                            c = i === "default" || i === "custom-flow" ? this_3.flow : void 0;
                                            if (!c && i === "custom-flow")
                                                throw new me.UnsupportedError("Custom flow is not configured");
                                            a = Math.min(this_3.limit, (o = c == null ? void 0 : c.mtu) != null ? o : 1 / 0);
                                            if ((this_3.datagram || i === "single-packet") && e.length > a)
                                                throw new me.PacketTooBigError("Payload exceeds the packet limit");
                                            if (!(c && c.credits <= 0)) return [3, 2];
                                            return [4, this_3.permits.wait(t)];
                                        case 1:
                                            _h.sent();
                                            return [2, "continue"];
                                        case 2:
                                            u = e.subarray(n, n + a);
                                            c && c.credits--, s == null || s.startPacket(u.length);
                                            _h.label = 3;
                                        case 3:
                                            _h.trys.push([3, 5, , 6]);
                                            return [4, this_3.whileOpen(function () { return __awaiter(_this, void 0, void 0, function () { return __generator(this, function (_b) {
                                                    return [2, this.transmit(Ys(u))];
                                                }); }); })];
                                        case 4:
                                            _h.sent();
                                            return [3, 6];
                                        case 5:
                                            h_2 = _h.sent();
                                            throw c && c.credits++, (0, bi.netError)(h_2);
                                        case 6:
                                            if (s == null || s.completePacket(), n += u.length, (0, ve.check)(t), n === e.length)
                                                return [2, { value: void 0 }];
                                            return [2];
                                    }
                                });
                            };
                            this_3 = this;
                            _g.label = 1;
                        case 1: return [5, _loop_9()];
                        case 2:
                            state_5 = _g.sent();
                            if (typeof state_5 === "object")
                                return [2, state_5.value];
                            _g.label = 3;
                        case 3:
                            if (!0) return [3, 1];
                            _g.label = 4;
                        case 4: return [2];
                    }
                });
            });
        };
        class_13.prototype.receive = function (e, t, i) {
            return __awaiter(this, void 0, void 0, function () { return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        (0, ve.check)(i), (0, we.size)(e);
                        _b.label = 1;
                    case 1:
                        if (!(e > 0 && !this.ring.length)) return [3, 4];
                        this.ensureConnected();
                        return [4, this.reads.wait(i, t)];
                    case 2:
                        _b.sent();
                        _b.label = 3;
                    case 3: return [3, 1];
                    case 4: return [2, this.ring.take(e)];
                }
            }); });
        };
        class_13.prototype.read = function (e, _b) {
            if (e === void 0) { e = 65536; }
            var _d = _b === void 0 ? {} : _b, _f = _d.timeoutMs, t = _f === void 0 ? 3e4 : _f, i = _d.signal;
            return this.receive(e, Date.now() + t, i);
        };
        class_13.prototype.readExact = function (e_38) {
            return __awaiter(this, arguments, void 0, function (e, _b) {
                var s, n, o, c;
                var _d = _b === void 0 ? {} : _b, _f = _d.timeoutMs, t = _f === void 0 ? 3e4 : _f, i = _d.signal;
                return __generator(this, function (_g) {
                    switch (_g.label) {
                        case 0:
                            (0, ve.check)(i);
                            s = new Uint8Array((0, we.size)(e)), n = Date.now() + t;
                            o = 0;
                            _g.label = 1;
                        case 1:
                            if (!(o < e)) return [3, 4];
                            return [4, this.receive(e - o, n, i)];
                        case 2:
                            c = _g.sent();
                            s.set(c, o), o += c.length;
                            _g.label = 3;
                        case 3: return [3, 1];
                        case 4: return [2, s];
                    }
                });
            });
        };
        class_13.prototype.tryRead = function () {
            return __awaiter(this, arguments, void 0, function (e) {
                if (e === void 0) { e = 65536; }
                return __generator(this, function (_b) {
                    return [2, this.ring.take(e)];
                });
            });
        };
        class_13.prototype.clearReadBuffer = function () {
            return __awaiter(this, void 0, void 0, function () { return __generator(this, function (_b) {
                this.ring.clear();
                return [2];
            }); });
        };
        class_13.prototype.watch = function (_b) {
            var _d = _b === void 0 ? {} : _b, e = _d.signal, _f = _d.queueCapacity, t = _f === void 0 ? 64 : _f;
            return this.data.watch(e, (0, we.size)(t, 1));
        };
        class_13.prototype.watchPackets = function (_b) {
            var _d = _b === void 0 ? {} : _b, e = _d.signal, _f = _d.queueCapacity, t = _f === void 0 ? 64 : _f;
            return this.packets.watch(e, (0, we.size)(t, 1));
        };
        class_13.prototype.watchState = function (_b) {
            var _d = _b === void 0 ? {} : _b, e = _d.signal;
            return this.states.watch(e, 8, this.status);
        };
        class_13.prototype.close = function () {
            return __awaiter(this, void 0, void 0, function () { var e; return __generator(this, function (_b) {
                if (!(this.status === "disconnected" || this.status === "disconnecting")) {
                    (e = this.terminal) != null || (this.terminal = Object.freeze({ kind: "localClose" })), this.status = "disconnecting", this.states.send(this.status);
                    try {
                        this.socket.close();
                    }
                    catch (t) {
                        throw (0, bi.netError)(t);
                    }
                    finally {
                        this.onClose();
                    }
                }
                return [2];
            }); });
        };
        class_13.prototype[_c] = function () { return this.close(); };
        return class_13;
    }());
    Ge.NetChannel = yi;
});
var tn = y(function (mt) {
    "use strict";
    Object.defineProperty(mt, "__esModule", { value: !0 });
    mt.HotspotSocket = void 0;
    mt.validateWifi = Cc;
    var en = C(), Sc = ci(), Pc = wr(), Zs = G();
    function Cc(r, e, t) { if (r && (e !== void 0 || t !== void 0))
        throw new en.InvalidArgumentError("Supply either wifi or an explicit socket binding"); }
    var gi = (function (_super) {
        __extends(class_14, _super);
        function class_14() {
            var _this = _super.apply(this, __spreadArray([], __read(arguments), false)) || this;
            d(_this, "releasing");
            return _this;
        }
        class_14.prototype.associate = function (t, i, s, n) {
            return __awaiter(this, void 0, void 0, function () {
                var o, c, a, c_1, c_1_1, l, u, h, l_4, l_3;
                var e_38, _b;
                var _this = this;
                return __generator(this, function (_d) {
                    switch (_d.label) {
                        case 0:
                            o = new AbortController, c = [s.signal, i.signal].filter(function (l) { return l !== void 0; }), a = function () { var l; return o.abort((l = c.find(function (p) { return p.aborted; })) == null ? void 0 : l.reason); };
                            try {
                                for (c_1 = __values(c), c_1_1 = c_1.next(); !c_1_1.done; c_1_1 = c_1.next()) {
                                    l = c_1_1.value;
                                    l.aborted ? a() : l.addEventListener("abort", a, { once: !0 });
                                }
                            }
                            catch (e_38_1) { e_38 = { error: e_38_1 }; }
                            finally {
                                try {
                                    if (c_1_1 && !c_1_1.done && (_b = c_1.return)) _b.call(c_1);
                                }
                                finally { if (e_38) throw e_38.error; }
                            }
                            u = function () {
                                var e_39, _b;
                                try {
                                    for (var c_2 = __values(c), c_2_1 = c_2.next(); !c_2_1.done; c_2_1 = c_2.next()) {
                                        var l = c_2_1.value;
                                        l.removeEventListener("abort", a);
                                    }
                                }
                                catch (e_39_1) { e_39 = { error: e_39_1 }; }
                                finally {
                                    try {
                                        if (c_2_1 && !c_2_1.done && (_b = c_2.return)) _b.call(c_2);
                                    }
                                    finally { if (e_39) throw e_39.error; }
                                }
                            }, h = !0;
                            this.onTerminal(function () { h && o.abort(); });
                            _d.label = 1;
                        case 1:
                            _d.trys.push([1, 3, , 4]);
                            return [4, (0, Sc.acquireHotspot)(t, i, !!s.interactive, function () { return _this.networkLost(); }, o.signal, n, s.hotspotOpen)];
                        case 2:
                            l_4 = _d.sent();
                            return [2, (h = !1, this.onTerminal(function () { _this.releasing = l_4.close(), _this.releasing.catch(function () { }); }), { session: l_4, signal: o.signal, dispose: u })];
                        case 3:
                            l_3 = _d.sent();
                            throw u(), l_3;
                        case 4: return [2];
                    }
                });
            });
        };
        class_14.prototype.bindSelected = function (t, i, s, n) {
            return __awaiter(this, void 0, void 0, function () {
                var o;
                var _this = this;
                return __generator(this, function (_b) {
                    switch (_b.label) {
                        case 0:
                            if (!t.bindWifi || !t.onBindWifi || !t.offBindWifi || !i)
                                throw new en.UnsupportedError("Host cannot confirm this socket's BSSID binding");
                            (0, Zs.check)(n, s);
                            _b.label = 1;
                        case 1:
                            _b.trys.push([1, , 3, 4]);
                            return [4, (0, Zs.bounded)(function () { return _this.whileOpen(function () { return new Promise(function (c, a) { var u; t.onBindWifi(o = c), (u = t.bindWifi({ BSSID: i })) == null || u.then(void 0, a); }); }); }, n, s)];
                        case 2:
                            _b.sent();
                            return [3, 4];
                        case 3:
                            o && t.offBindWifi(o);
                            return [7];
                        case 4: return [2];
                    }
                });
            });
        };
        class_14.prototype.close = function () {
            return __awaiter(this, void 0, void 0, function () { return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        _b.trys.push([0, , 2, 4]);
                        return [4, _super.prototype.close.call(this)];
                    case 1:
                        _b.sent();
                        return [3, 4];
                    case 2: return [4, this.releasing];
                    case 3:
                        _b.sent();
                        return [7];
                    case 4: return [2];
                }
            }); });
        };
        return class_14;
    }(Pc.NetChannel));
    mt.HotspotSocket = gi;
});
var mr = y(function (ye) {
    "use strict";
    Object.defineProperty(ye, "__esModule", { value: !0 });
    ye.MiniAppUdpDriver = ye.MiniAppTcpDriver = void 0;
    ye.bindUdp = sn;
    ye.udpSocket = nn;
    var be = C(), Ae = ce(), Mc = et(), rn = wr(), vr = tn(), kc = dt(), _i = ze(), Ei = G();
    function sn(r, e, t) {
        if (t === void 0) { t = !1; }
        var i;
        if (e !== void 0 && (!Number.isInteger(e) || e < 0 || e > 65535))
            throw new be.InvalidArgumentError("Invalid local UDP port");
        if (r.bind(e) < 0)
            throw new be.IoError("UDP bind failed");
        t && ((i = r.setBroadcast) == null || i.call(r, !0));
    }
    function nn(r) { if (!r.createUDPSocket)
        throw new be.UnsupportedError("Host does not implement createUDPSocket"); try {
        return r.createUDPSocket();
    }
    catch (e) {
        throw (0, Ae.netError)(e);
    } }
    var Si = (function (_super) {
        __extends(r, _super);
        function r(t, i) {
            var _this = _super.call(this, t, i.ringCapacity, 65536, !1, i.customFlow) || this;
            d(_this, "tcp");
            d(_this, "observed", {});
            _this.tcp = t;
            return _this;
        }
        r.prototype.netInfo = function () {
            return __awaiter(this, void 0, void 0, function () { return __generator(this, function (_b) {
                return [2, __assign({}, this.observed)];
            }); });
        };
        r.prototype.observeMessage = function (_b) {
            var t = _b.localInfo, i = _b.remoteInfo;
            (t || i) && (this.observed = __assign(__assign(__assign({}, this.observed), t && { localIp: t.address, localPort: t.port }), i && { remoteIp: i.address, remotePort: i.port }));
        };
        r.open = function (t_2, i_2) {
            return __awaiter(this, arguments, void 0, function (t, i, s) {
                var p, m, g, v, f, w, b, _, A, W, H, R, U, n, o, c, a, u, h, l, j_2, P, T, _b, P, _d, _f, j_1, _g, P;
                if (s === void 0) { s = {}; }
                return __generator(this, function (_h) {
                    switch (_h.label) {
                        case 0:
                            n = s.signal, o = s.platform;
                            (0, vr.validateWifi)(i.wifi, i.bind, i.bindWifi), (0, rn.address)(i.host, i.port);
                            c = Date.now() + (0, _i.size)((p = i.connectTimeoutMs) != null ? p : i.wifi ? 3e4 : 5e3);
                            if ((0, Ei.check)(n, c), !t.createTCPSocket)
                                throw new be.UnsupportedError("Host does not implement createTCPSocket");
                            try {
                                a = t.createTCPSocket();
                            }
                            catch (j) {
                                throw (0, Ae.netError)(j);
                            }
                            l = !1;
                            _h.label = 1;
                        case 1:
                            _h.trys.push([1, 12, 16, 17]);
                            u = new r(a, i), u.listen();
                            j_2 = i.wifi ? !0 : (g = i.bindWifi) != null ? g : (m = i.bind) == null ? void 0 : m.bindWifi;
                            if (!i.wifi) return [3, 5];
                            P = (w = o != null ? o : (v = t.getDeviceInfo) == null ? void 0 : v.call(t).platform) != null ? w : (f = t.getSystemInfoSync) == null ? void 0 : f.call(t).platform, T = !!a.bindWifi && !!a.onBindWifi && !!a.offBindWifi && (P == null ? void 0 : P.toLowerCase()) !== "ios";
                            if (!T && !((b = t.canIUse) != null && b.call(t, "TCPSocket.connect.object.bindWifi")))
                                throw new be.UnsupportedError("Host does not confirm TCP Wi-Fi binding support");
                            return [4, u.associate(t, i.wifi, s, c)];
                        case 2:
                            h = _h.sent(), n = h.signal;
                            _b = T;
                            if (!_b) return [3, 4];
                            return [4, u.bindSelected(a, h.session.info.bssid, c, n)];
                        case 3:
                            _b = (_h.sent());
                            _h.label = 4;
                        case 4:
                            _b;
                            return [3, 8];
                        case 5:
                            if (!(j_2 && a.bindWifi)) return [3, 8];
                            P = (W = o != null ? o : (_ = t.getDeviceInfo) == null ? void 0 : _.call(t).platform) != null ? W : (A = t.getSystemInfoSync) == null ? void 0 : A.call(t).platform;
                            _d = (P == null ? void 0 : P.toLowerCase()) !== "ios";
                            if (!_d) return [3, 7];
                            return [4, u.bind(t, i, c, n)];
                        case 6:
                            _d = (_h.sent());
                            _h.label = 7;
                        case 7:
                            _d;
                            _h.label = 8;
                        case 8:
                            l = !0;
                            return [4, u.handshake(function (P) { return a.onConnect(P); }, function (P) { var T; return (T = a.offConnect) == null ? void 0 : T.call(a, P); }, function () { return a.connect(__assign({ address: i.host, port: i.port }, j_2 !== void 0 && { bindWifi: j_2 })); }, c, n)];
                        case 9:
                            _h.sent(), l = !1;
                            _f = h;
                            if (!_f) return [3, 11];
                            return [4, u.whileOpen(h.session.verify)];
                        case 10:
                            _f = (_h.sent());
                            _h.label = 11;
                        case 11: return [2, (_f, u.connected(), u)];
                        case 12:
                            j_1 = _h.sent();
                            if (!u) return [3, 14];
                            return [4, u.close().catch(function () { })];
                        case 13:
                            _g = _h.sent();
                            return [3, 15];
                        case 14:
                            _g = a.close();
                            _h.label = 15;
                        case 15:
                            if (_g, (H = s.signal) != null && H.aborted || (U = (R = i.wifi) == null ? void 0 : R.signal) != null && U.aborted)
                                throw j_1;
                            P = (0, Ae.netError)(j_1);
                            throw l && (P instanceof Ae.SocketRefusedError || P instanceof Ae.SocketTimedOutError) ? (0, Mc.connectFailure)(P) : P;
                        case 16:
                            h == null || h.dispose();
                            return [7];
                        case 17: return [2];
                    }
                });
            });
        };
        r.prototype.bind = function (t, i, s, n) {
            return __awaiter(this, void 0, void 0, function () { var a, o, c, u_1, h; return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        o = this.tcp;
                        if (!o.onBindWifi)
                            throw new be.UnsupportedError("Wi-Fi binding events are unavailable");
                        c = (a = i.bind) == null ? void 0 : a.bssid;
                        if (!!c) return [3, 2];
                        u_1 = new kc.MiniAppWifiHotspot({ api: t });
                        return [4, this.whileOpen(function () { return u_1.currentNetwork(__assign(__assign({}, n && { signal: n }), { timeoutMs: Math.max(0, s - Date.now()) })); })];
                    case 1:
                        h = _b.sent();
                        c = h == null ? void 0 : h.bssid;
                        _b.label = 2;
                    case 2:
                        if (!c)
                            throw new Ae.DeviceUnavailableError("The host did not report a connected BSSID");
                        return [4, this.handshake(function (u) { return o.onBindWifi(u); }, function (u) { var h; return (h = o.offBindWifi) == null ? void 0 : h.call(o, u); }, function () { return o.bindWifi({ BSSID: c }); }, s, n)];
                    case 3:
                        _b.sent();
                        return [2];
                }
            }); });
        };
        r.prototype.handshake = function (t, i, s, n, o) {
            return __awaiter(this, void 0, void 0, function () {
                var c;
                var _this = this;
                return __generator(this, function (_b) {
                    switch (_b.label) {
                        case 0:
                            _b.trys.push([0, , 2, 3]);
                            return [4, (0, Ei.bounded)(function () { return _this.whileOpen(function () { return new Promise(function (a, u) { var h; t(c = a), (h = s()) == null || h.then(a, u); }); }); }, o, n)];
                        case 1:
                            _b.sent();
                            return [3, 3];
                        case 2:
                            c && i(c);
                            return [7];
                        case 3: return [2];
                    }
                });
            });
        };
        r.prototype.transmit = function (t) { return this.tcp.write(t); };
        return r;
    }(vr.HotspotSocket));
    ye.MiniAppTcpDriver = Si;
    var Pi = (function (_super) {
        __extends(r, _super);
        function r(t, i, s) {
            var _this = _super.call(this, t, i.ringCapacity, s, !0, i.customFlow) || this;
            d(_this, "udp");
            d(_this, "ep");
            _this.udp = t, _this.ep = i;
            return _this;
        }
        r.open = function (t_2, i_2) {
            return __awaiter(this, arguments, void 0, function (t, i, s) {
                var u, h, n, o, c, a, l, _b, l_5, _d;
                if (s === void 0) { s = {}; }
                return __generator(this, function (_f) {
                    switch (_f.label) {
                        case 0:
                            (0, vr.validateWifi)(i.wifi, i.bind), (0, Ei.check)(s.signal), (0, rn.address)(i.remoteHost, i.remotePort);
                            n = (0, _i.size)((u = i.maxDatagramSize) != null ? u : 1472, 1);
                            if (n > 65507)
                                throw new be.InvalidArgumentError("UDP datagram size exceeds 65507 bytes");
                            o = nn(t);
                            _f.label = 1;
                        case 1:
                            _f.trys.push([1, 7, 11, 12]);
                            if (!(c = new r(o, i, n), c.listen(), i.wifi)) return [3, 4];
                            if (!o.bindWifi || !o.onBindWifi || !o.offBindWifi)
                                throw new be.UnsupportedError("Host UDP socket only binds a local port");
                            l = Date.now() + (0, _i.size)((h = i.wifi.timeoutMs) != null ? h : 3e4);
                            return [4, c.associate(t, i.wifi, s, l)];
                        case 2:
                            a = _f.sent();
                            return [4, c.bindSelected(o, a.session.info.bssid, l, a.signal)];
                        case 3:
                            _f.sent();
                            _f.label = 4;
                        case 4:
                            sn(o, i.localPort, i.broadcast);
                            _b = a;
                            if (!_b) return [3, 6];
                            return [4, c.whileOpen(a.session.verify)];
                        case 5:
                            _b = (_f.sent());
                            _f.label = 6;
                        case 6: return [2, (_b, c.connected(), c)];
                        case 7:
                            l_5 = _f.sent();
                            if (!c) return [3, 9];
                            return [4, c.close().catch(function () { })];
                        case 8:
                            _d = _f.sent();
                            return [3, 10];
                        case 9:
                            _d = o.close();
                            _f.label = 10;
                        case 10: throw _d, (0, Ae.netError)(l_5);
                        case 11:
                            a == null || a.dispose();
                            return [7];
                        case 12: return [2];
                    }
                });
            });
        };
        r.prototype.transmit = function (t) { return this.udp.send({ address: this.ep.remoteHost, port: this.ep.remotePort, message: t }); };
        return r;
    }(vr.HotspotSocket));
    ye.MiniAppUdpDriver = Pi;
});
var Ci = y(function (bt) {
    "use strict";
    Object.defineProperty(bt, "__esModule", { value: !0 });
    bt.milliseconds = Ac;
    bt.ipv4Number = cn;
    bt.probeTargets = Bc;
    var De = C();
    function Ac(r, e) {
        if (e === void 0) { e = 0; }
        if (!Number.isSafeInteger(r) || r < e || r > 2147483647)
            throw new De.InvalidArgumentError("Invalid probe timer duration");
        return r;
    }
    function on(r) { return [24, 16, 8, 0].map(function (e) { return r >>> e & 255; }).join("."); }
    function cn(r) { var e = r.split("."); if (e.length !== 4 || !e.every(function (t) { return /^(0|[1-9]\d{0,2})$/.test(t) && Number(t) <= 255; }))
        throw new De.InvalidArgumentError("Invalid IPv4 address"); return e.reduce(function (t, i) { return t * 256 + Number(i); }, 0); }
    function Dc(r) { var e = /^(\d{1,3}(?:\.\d{1,3}){3})\/(\d{1,2})$/.exec(r); if (!e)
        throw new De.InvalidArgumentError("Expected IPv4 CIDR"); var t = Number(e[2]); if (t > 32)
        throw new De.InvalidArgumentError("Invalid IPv4 prefix"); var i = cn(e[1]), s = Math.pow(2, (32 - t)); return { network: Math.floor(i / s) * s, count: s }; }
    function Bc(r) { if (typeof r == "string")
        return [r]; if ("host" in r)
        return [r.host]; if (r.kind === "globalBroadcast")
        return ["255.255.255.255"]; if (!("cidr" in r))
        throw new De.UnsupportedError("A subnet broadcast requires an explicit IPv4 CIDR"); var _b = Dc(r.cidr), e = _b.network, t = _b.count; if (r.kind === "directedBroadcast") {
        if (t < 4)
            throw new De.InvalidArgumentError("The CIDR has no directed broadcast address");
        return [on(e + t - 1)];
    } var i = r.maxHosts; if (!Number.isInteger(i) || i < 1 || i > 254)
        throw new De.InvalidArgumentError("A host sweep requires a limit between 1 and 254"); var s = t <= 2 ? e : e + 1, n = t <= 2 ? t : t - 2; return Array.from({ length: Math.min(i, n) }, function (o, c) { return on(s + c); }); }
});
var dn = y(function (ki) {
    "use strict";
    Object.defineProperty(ki, "__esModule", { value: !0 });
    ki.interfaces = Ic;
    var Mi = C(), an = ce(), un = Ci();
    function Ic(r) {
        return __awaiter(this, void 0, void 0, function () { var e, t, i; return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    e = r.getLocalIPAddress;
                    if (!e)
                        throw new Mi.UnsupportedError("The host does not expose getLocalIPAddress");
                    return [4, (0, an.invoke)(function (s, n) { return e.call(r, { success: s, fail: n }); }, an.netError)];
                case 1:
                    t = _b.sent();
                    if (!t.localip)
                        throw new Mi.UnsupportedError("The host did not report a local IPv4 address");
                    if ((0, un.ipv4Number)(t.localip), !t.netmask)
                        return [2, [{ localIp: t.localip }]];
                    i = (0, un.ipv4Number)(t.netmask).toString(2).padStart(32, "0");
                    if (!/^1*0*$/.test(i))
                        throw new Mi.InvalidArgumentError("The host returned a noncontiguous subnet mask");
                    return [2, [{ localIp: t.localip, prefixLen: i.replace(/0+$/, "").length }]];
            }
        }); });
    }
});
var wn = y(function (Bi) {
    "use strict";
    Object.defineProperty(Bi, "__esModule", { value: !0 });
    Bi.discoverNet = jc;
    var ln = ce(), ge = C(), hn = wr(), Lc = tr(), Ai = mr(), Di = Ci(), fn = nt(), qc = fe();
    function pn(r, e, t, i, s) { return { id: JSON.stringify([r, e]), name: null, transport: "net", detail: { kind: "net", host: r, port: e, protocol: t, rawProbeResponse: i }, toEndpoint: function () { return t === "tcp" ? __assign({ transport: "net", protocol: t, host: r, port: e }, s !== void 0 && { bindWifi: s }) : { transport: "net", protocol: t, remoteHost: r, remotePort: e }; } }; }
    function jc(r, _b) {
        var _d = _b.net, e = _d === void 0 ? {} : _d, t = _b.signal, i = _b.filter;
        var _f = e.udpProbes, s = _f === void 0 ? [] : _f, _g = e.tcpCandidates, n = _g === void 0 ? [] : _g, _h = e.mdnsServiceTypes, o = _h === void 0 ? [] : _h, c = function () { };
        return (0, qc.readable)(function (a) {
            var e_40, _b;
            var Ve;
            if (t != null && t.aborted)
                return a.close();
            var u = new Map, h = [], l = !1, p = !n.length, m = !o.length, g = function () {
                var e_41, _b;
                l = !0;
                try {
                    for (var _d = __values(h.splice(0).reverse()), _f = _d.next(); !_f.done; _f = _d.next()) {
                        var M = _f.value;
                        M();
                    }
                }
                catch (e_41_1) { e_41 = { error: e_41_1 }; }
                finally {
                    try {
                        if (_f && !_f.done && (_b = _d.return)) _b.call(_d);
                    }
                    finally { if (e_41) throw e_41.error; }
                }
                u.clear();
            }, v, f = function () { v != null || (v = (0, fn.activity)(r).begin("net")); }, w = new Set, b = [], _ = !1, A = function (M) { _ || (c(), M === void 0 ? a.close() : a.error(M)); }, W = function () { return A(); }, H = function () { !p || !m || (s.length ? l && (v == null || v()) : A()); };
            c = function () {
                var e_42, _b;
                if (!_) {
                    _ = !0, t == null || t.removeEventListener("abort", W);
                    try {
                        g();
                        try {
                            for (var _d = __values(b.reverse()), _f = _d.next(); !_f.done; _f = _d.next()) {
                                var M = _f.value;
                                M();
                            }
                        }
                        catch (e_42_1) { e_42 = { error: e_42_1 }; }
                        finally {
                            try {
                                if (_f && !_f.done && (_b = _d.return)) _b.call(_d);
                            }
                            finally { if (e_42) throw e_42.error; }
                        }
                    }
                    finally {
                        v == null || v();
                    }
                }
            }, t == null || t.addEventListener("abort", W);
            var R = function (M) { return _ || e.deduplicateResponses !== !1 && w.has(M.id) || i && !i(M) || _ ? !1 : (w.add(M.id), a.enqueue(M), !0); }, U = function (_b) {
                var M = _b.message, ne = _b.remoteInfo;
                if (!(!ne || l))
                    try {
                        R(pn(ne.address, ne.port, "udp", new Uint8Array(M).slice())) && e.stopUdpOnFirstMatch && (g(), H());
                    }
                    catch (I) {
                        A(I);
                    }
            }, j = function (M) { return A((0, ln.netError)(M)); }, P = function (M) { l || j(M); }, T = function () { return !l && A(new ge.DisconnectedError("UDP discovery socket closed")); };
            function Er(M) { var ne = u.get(M); if (ne)
                return ne; var I = (0, Ai.udpSocket)(r); return u.set(M, I), h.push(function () { var Ct, D, F; (Ct = I.offMessage) == null || Ct.call(I, U), (D = I.offError) == null || D.call(I, P), (F = I.offClose) == null || F.call(I, T); try {
                I.close();
            }
            catch (je) { } }), I.onMessage(U), I.onError(P), I.onClose(T), (0, Ai.bindUdp)(I, M, !0), f(), I; }
            try {
                if (e.bind && Object.keys(e.bind).length)
                    throw new ge.UnsupportedError("MiniApp discovery sockets cannot select a network interface");
                if ((0, fn.requireDiscovery)(r, "net"), o.length) {
                    if (e.mdnsDestination)
                        throw new ge.UnsupportedError("MiniApp DNS-SD uses the host's discovery destination");
                    var D_1 = new AbortController;
                    b.push(function () { return D_1.abort(); }), (0, Lc.browseLocalServices)(r, o, D_1.signal, function (je) { try {
                        R(je);
                    }
                    catch (Je) {
                        A(Je);
                    } }, f).then(function () { m = !0, H(); }, j);
                }
                var _loop_10 = function (D) {
                    var F = (0, Di.probeTargets)(D.target);
                    if ((0, hn.address)(F[0], D.port), !(D.payload instanceof Uint8Array))
                        throw new ge.InvalidArgumentError("UDP probes need a byte payload");
                    var je = (0, Di.milliseconds)((Ve = D.startAfterMs) != null ? Ve : 0), Je = typeof D.target == "object" && D.target.kind === "hostSweep", Qe = D.intervalMs === void 0 ? void 0 : (0, Di.milliseconds)(D.intervalMs, Je ? 25 : 1), zi = 0, Tn = Date.now() + je + 3e4, On = function () { var Hi, $i; if (!l)
                        try {
                            var Wn = Er(($i = (Hi = D.localPort) != null ? Hi : D.responsePort) != null ? $i : 0).send({ address: F[zi], port: D.port, message: (0, hn.exactBuffer)(D.payload) });
                            Promise.resolve(Wn).catch(P);
                        }
                        catch (Gi) {
                            P(Gi);
                        } }, Mt, kt = function () { l || Je && Date.now() > Tn || (On(), !l && (Je ? ++zi < F.length && (Mt = setTimeout(kt, Qe != null ? Qe : 50)) : Qe !== void 0 && (Mt = setTimeout(kt, Qe)))); };
                    if (h.push(function () { return clearTimeout(Mt); }), je ? Mt = setTimeout(kt, je) : kt(), l)
                        return "break";
                };
                try {
                    for (var s_8 = __values(s), s_8_1 = s_8.next(); !s_8_1.done; s_8_1 = s_8.next()) {
                        var D = s_8_1.value;
                        var state_6 = _loop_10(D);
                        if (state_6 === "break")
                            break;
                    }
                }
                catch (e_40_1) { e_40 = { error: e_40_1 }; }
                finally {
                    try {
                        if (s_8_1 && !s_8_1.done && (_b = s_8.return)) _b.call(s_8);
                    }
                    finally { if (e_40) throw e_40.error; }
                }
                if (!n.length) {
                    H();
                    return;
                }
                if (!r.createTCPSocket)
                    throw new ge.UnsupportedError("TCP candidates require createTCPSocket");
                var M_1 = new AbortController;
                b.push(function () { return M_1.abort(); });
                var ne_1 = 0;
                function I() {
                    return __awaiter(this, void 0, void 0, function () { var D, F_1; return __generator(this, function (_b) {
                        switch (_b.label) {
                            case 0:
                                if (!(!_ && ne_1 < n.length)) return [3, 7];
                                D = n[ne_1++];
                                _b.label = 1;
                            case 1:
                                _b.trys.push([1, 4, , 5]);
                                return [4, Ai.MiniAppTcpDriver.open(r, __assign(__assign({}, D), { transport: "net", protocol: "tcp" }), { signal: M_1.signal })];
                            case 2: return [4, (_b.sent()).close()];
                            case 3:
                                _b.sent();
                                return [3, 5];
                            case 4:
                                F_1 = _b.sent();
                                if (_)
                                    return [2];
                                if (F_1 instanceof ge.TimeoutError || F_1 instanceof ge.DisconnectedError || F_1 instanceof ln.DeviceUnavailableError || F_1 instanceof ge.IoError)
                                    return [3, 6];
                                throw F_1;
                            case 5:
                                R(pn(D.host, D.port, "tcp", new Uint8Array, D.bindWifi));
                                _b.label = 6;
                            case 6: return [3, 0];
                            case 7: return [2];
                        }
                    }); });
                }
                f();
                var Ct = Array.from({ length: Math.min(4, n.length) }, I);
                Promise.all(Ct).then(function () { p = !0, H(); }, A);
            }
            catch (M) {
                j(M);
            }
        }, function () { return c(); });
    }
});
var _n = y(function (K) {
    "use strict";
    Object.defineProperty(K, "__esModule", { value: !0 });
    K.supportsTransport = K.supportedTransports = K.ALLBlue = void 0;
    K.createMiniAppALLBlue = zc;
    K.configureMiniApp = Hc;
    var Uc = C(), Ii = ir(), se = C(), Tc = nt(), Oc = Ls(), vn = Kr(), yt = Z(), Wc = ci(), xc = Xs(), Nc = et(), mn = mr(), Rc = dn(), Fc = wn(), bn = fe(), gt = rr();
    function yn(r) {
        var _this = this;
        function e() { try {
            return (0, gt.availableTransports)((0, yt.host)(r()));
        }
        catch (n) {
            if (n instanceof se.UnsupportedError)
                return new Set;
            throw n;
        } }
        function t(n) { return (0, se.supportsTransport)(n, e()); }
        function i(n, o) {
            return __awaiter(this, void 0, void 0, function () {
                function h(m, g, v) { var w; var f = __assign(__assign(__assign({}, g && { signal: g }), (o == null ? void 0 : o.interactive) && { interactive: !0 }), u && { hotspotOpen: u }); if (m.protocol === "tcp")
                    return mn.MiniAppTcpDriver.open(a, __assign(__assign({}, m), { connectTimeoutMs: Math.min((w = m.connectTimeoutMs) != null ? w : m.wifi ? 3e4 : 5e3, v != null ? v : 1 / 0) }), __assign(__assign({}, f), c.platform && { platform: c.platform })); if (m.protocol === "udp")
                    return mn.MiniAppUdpDriver.open(a, m, f); throw new se.UnsupportedError("Unknown net socket protocol"); }
                var p, c, a, u, l;
                var _this = this;
                return __generator(this, function (_b) {
                    if (n.transport === "custom")
                        return [2, (0, se.openCustomEndpoint)(n, o)];
                    if (!t(n.transport))
                        throw new se.UnsupportedError((0, gt.unsupportedTransport)(n.transport));
                    c = r();
                    if (n.transport !== "net")
                        return [2, (0, xc.openBle)(c, n, o)];
                    a = (0, yt.host)(c), u = n.wifi && (o != null && o.retry) ? new Wc.HotspotOpen : void 0;
                    if (!(o != null && o.retry))
                        return [2, ((0, Ii.requireSocketAccess)(a, n), h(n, o == null ? void 0 : o.signal))];
                    l = (p = a.getPerformance) == null ? void 0 : p.call(a);
                    return [2, (0, se.openWithRetry)(o, function () { return __awaiter(_this, void 0, void 0, function () { return __generator(this, function (_b) {
                            return [2, ((0, Ii.requireSocketAccess)(a, n), n)];
                        }); }); }, h, Nc.retryableConnect, l == null ? void 0 : l.now.bind(l)).finally(function () { return u == null ? void 0 : u.close(); })];
                });
            });
        }
        function s(n) { var h; var o = (h = n == null ? void 0 : n.transport) != null ? h : "all", c = e(); if (!(0, se.supportsTransport)(o, c))
            return (0, bn.readable)(function (l) { return l.error(new se.UnsupportedError((0, gt.unsupportedTransport)(o))); }, function () { }); var a = r(), u = (0, yt.host)(a); return (n == null ? void 0 : n.transport) === "net" ? (0, Fc.discoverNet)(u, __assign(__assign({}, n), { transport: "net" })) : o === "all" && !(0, gt.supportsBleDiscovery)(u) ? (0, bn.readable)(function (l) { return l.close(); }, function () { }) : (0, vn.discover)(u, a, n); }
        return __assign(__assign(__assign({ supportedTransports: e, supportsTransport: t, classic: (0, Uc.unsupportedAccessories)("MiniApp Bluetooth"), net: { interfaces: function () { return (0, Rc.interfaces)((0, yt.host)(r())); } }, ble: (0, Oc.bleState)(r) }, (0, Tc.discoveryState)(r)), (0, Ii.miniAppAccess)(r)), { open: i, devices: function (n) { return __awaiter(_this, void 0, void 0, function () { var a, o, c; return __generator(this, function (_b) {
                o = (a = n == null ? void 0 : n.transport) != null ? a : "all", c = e();
                if (!(0, se.supportsTransport)(o, c))
                    throw new se.UnsupportedError((0, gt.unsupportedTransport)(o));
                return [2, !c.has("ble") || o === "net" ? [] : (0, vn.devices)((0, yt.host)(r()), n)];
            }); }); }, discover: s });
    }
    function zc(r) {
        if (r === void 0) { r = {}; }
        return yn(function () { return r; });
    }
    var gn = {};
    function Hc(r) { gn = r; }
    K.ALLBlue = yn(function () { return gn; });
    K.supportedTransports = K.ALLBlue.supportedTransports, K.supportsTransport = K.ALLBlue.supportsTransport;
});
var En = y(function (Be) {
    "use strict";
    var $c = Be && Be.__createBinding || (Object.create ? function (r, e, t, i) { i === void 0 && (i = t); var s = Object.getOwnPropertyDescriptor(e, t); (!s || ("get" in s ? !e.__esModule : s.writable || s.configurable)) && (s = { enumerable: !0, get: function () { return e[t]; } }), Object.defineProperty(r, i, s); } : function (r, e, t, i) { i === void 0 && (i = t), r[i] = e[t]; }), Gc = Be && Be.__exportStar || function (r, e) { for (var t in r)
        t !== "default" && !Object.prototype.hasOwnProperty.call(e, t) && $c(e, r, t); };
    Object.defineProperty(Be, "__esModule", { value: !0 });
    Gc(C(), Be);
});
var Sn = y(function (br) {
    "use strict";
    Object.defineProperty(br, "__esModule", { value: !0 });
    br.ProcessNetworkBinding = void 0;
    var Vc = C(), Li = (function () {
        function class_15() {
        }
        class_15.acquire = function (e) {
            return __awaiter(this, void 0, void 0, function () { return __generator(this, function (_b) {
                throw new Vc.UnsupportedError("MiniApp socket Wi-Fi binding cannot change the host process default");
            }); });
        };
        return class_15;
    }());
    br.ProcessNetworkBinding = Li;
});
var qi = y(function (S) {
    "use strict";
    var Jc = S && S.__createBinding || (Object.create ? function (r, e, t, i) { i === void 0 && (i = t); var s = Object.getOwnPropertyDescriptor(e, t); (!s || ("get" in s ? !e.__esModule : s.writable || s.configurable)) && (s = { enumerable: !0, get: function () { return e[t]; } }), Object.defineProperty(r, i, s); } : function (r, e, t, i) { i === void 0 && (i = t), r[i] = e[t]; }), Qc = S && S.__exportStar || function (r, e) { for (var t in r)
        t !== "default" && !Object.prototype.hasOwnProperty.call(e, t) && Jc(e, r, t); };
    Object.defineProperty(S, "__esModule", { value: !0 });
    S.ProcessNetworkBinding = S.transports = S.PermissionDeniedError = S.DeviceUnavailableError = S.MiniAppWifiHotspot = S.MiniAppUdpDriver = S.MiniAppTcpDriver = S.MiniAppBleChannel = S.supportsTransport = S.supportedTransports = S.createMiniAppALLBlue = S.configureMiniApp = S.ALLBlue = void 0;
    Qc(C(), S);
    var _t = _n();
    Object.defineProperty(S, "ALLBlue", { enumerable: !0, get: function () { return _t.ALLBlue; } });
    Object.defineProperty(S, "configureMiniApp", { enumerable: !0, get: function () { return _t.configureMiniApp; } });
    Object.defineProperty(S, "createMiniAppALLBlue", { enumerable: !0, get: function () { return _t.createMiniAppALLBlue; } });
    Object.defineProperty(S, "supportedTransports", { enumerable: !0, get: function () { return _t.supportedTransports; } });
    Object.defineProperty(S, "supportsTransport", { enumerable: !0, get: function () { return _t.supportsTransport; } });
    var Xc = vi();
    Object.defineProperty(S, "MiniAppBleChannel", { enumerable: !0, get: function () { return Xc.MiniAppBleChannel; } });
    var Pn = mr();
    Object.defineProperty(S, "MiniAppTcpDriver", { enumerable: !0, get: function () { return Pn.MiniAppTcpDriver; } });
    Object.defineProperty(S, "MiniAppUdpDriver", { enumerable: !0, get: function () { return Pn.MiniAppUdpDriver; } });
    var Kc = dt();
    Object.defineProperty(S, "MiniAppWifiHotspot", { enumerable: !0, get: function () { return Kc.MiniAppWifiHotspot; } });
    var Cn = ce();
    Object.defineProperty(S, "DeviceUnavailableError", { enumerable: !0, get: function () { return Cn.DeviceUnavailableError; } });
    Object.defineProperty(S, "PermissionDeniedError", { enumerable: !0, get: function () { return Cn.PermissionDeniedError; } });
    var Yc = En();
    Object.defineProperty(S, "transports", { enumerable: !0, get: function () { return Yc.transports; } });
    var Zc = Sn();
    Object.defineProperty(S, "ProcessNetworkBinding", { enumerable: !0, get: function () { return Zc.ProcessNetworkBinding; } });
});
var gr = y(function (Uu, An) { var yr = Object.defineProperty, ea = Object.getOwnPropertyDescriptor, ta = Object.getOwnPropertyNames, ra = Object.prototype.hasOwnProperty, ia = function (r, e, t) { return e in r ? yr(r, e, { enumerable: !0, configurable: !0, writable: !0, value: t }) : r[e] = t; }, sa = function (r, e) { for (var t in e)
    yr(r, t, { get: e[t], enumerable: !0 }); }, na = function (r, e, t, i) {
    var e_43, _b;
    if (e && typeof e == "object" || typeof e == "function") {
        var _loop_11 = function (s) {
            !ra.call(r, s) && s !== t && yr(r, s, { get: function () { return e[s]; }, enumerable: !(i = ea(e, s)) || i.enumerable });
        };
        try {
            for (var _d = __values(ta(e)), _f = _d.next(); !_f.done; _f = _d.next()) {
                var s = _f.value;
                _loop_11(s);
            }
        }
        catch (e_43_1) { e_43 = { error: e_43_1 }; }
        finally {
            try {
                if (_f && !_f.done && (_b = _d.return)) _b.call(_d);
            }
            finally { if (e_43) throw e_43.error; }
        }
    }
    return r;
}, oa = function (r) { return na(yr({}, "__esModule", { value: !0 }), r); }, J = function (r, e, t) { return ia(r, typeof e != "symbol" ? e + "" : e, t); }, Mn = {}; sa(Mn, { AllowRule: function () { return kn; }, BleFlowControlWriter: function () { return ha; }, DEFAULT_BLE_FLOW_CONTROL_OPTIONS: function () { return Ie; }, Jluetooth: function () { return ca; }, JluetoothDevice: function () { return aa; }, TBluetoothHelpers: function () { return ua; }, findBleFlowControlCharacteristics: function () { return la; }, isBleShortUuidMatch: function () { return Et; }, isBleUuidMatch: function () { return da; }, normalizeBleUuid: function () { return St; } }); An.exports = oa(Mn); var ca = (function () {
    function class_16() {
    }
    class_16.prototype.isDiscovery = function () {
        return __awaiter(this, void 0, void 0, function () { return __generator(this, function (_b) {
            switch (_b.label) {
                case 0: return [4, this.bluetoothAdapterState()];
                case 1: return [2, (_b.sent()).discovering || !1];
            }
        }); });
    };
    return class_16;
}()), aa = (function () {
    function aa(r) {
        J(this, "origin"), J(this, "name"), J(this, "deviceId"), J(this, "mac"), J(this, "rssi"), J(this, "advertisData"), this.origin = r.origin, this.name = r.name, this.deviceId = r.deviceId, this.mac = r.mac, this.rssi = r.rssi, this.advertisData = r.advertisData;
    }
    return aa;
}()), kn = (function (r) { return (r.EQUALS = "EQUALS", r.START_WITH = "START_WITH", r.END_WITH = "END_WITH", r.REGEX = "REGEX", r); })(kn || {}), Ie = { enabled: !1, serviceUUID: "FF00", writeCharacteristicUUID: "FF02", readCharacteristicUUID: "FF01", flowControlCharacteristicUUID: "FF03", initialMtu: 20, mtuPayloadOverhead: 3, creditWaitTimeout: 0 }, ua = (function () {
    function ua() {
    }
    ua.isAllowService = function (r, e) { return this.isAllowServices(r, e && [e]); };
    ua.isAllowServices = function (r, e) {
        var e_44, _b;
        var t;
        if (e == null)
            return !0;
        try {
            for (var e_45 = __values(e), e_45_1 = e_45.next(); !e_45_1.done; e_45_1 = e_45.next()) {
                var i = e_45_1.value;
                switch ((t = i.rule) != null ? t : "EQUALS") {
                    case "EQUALS": {
                        if (r == i.uuid)
                            return !0;
                        break;
                    }
                    case "START_WITH": {
                        if (r.startsWith(i.uuid))
                            return !0;
                        break;
                    }
                    case "END_WITH": {
                        if (r.endsWith(i.uuid))
                            return !0;
                        break;
                    }
                    case "REGEX": {
                        if (new RegExp(i.uuid).test(r))
                            return !0;
                        break;
                    }
                }
            }
        }
        catch (e_44_1) { e_44 = { error: e_44_1 }; }
        finally {
            try {
                if (e_45_1 && !e_45_1.done && (_b = e_45.return)) _b.call(e_45);
            }
            finally { if (e_44) throw e_44.error; }
        }
    };
    return ua;
}()); function St(r) { return r.replace(/-/g, "").toLowerCase(); } function da(r, e) { return St(r) === St(e); } function Et(r, e) { var t = St(r), i = St(e); return t === i || t.startsWith("0000".concat(i)); } function la(r) {
    var e_46, _b;
    var e = __assign(__assign({}, Ie), r.flowControlOptions);
    try {
        for (var _d = __values(r.services), _f = _d.next(); !_f.done; _f = _d.next()) {
            var t = _f.value;
            if (r.isServiceAllowed && !r.isServiceAllowed(t) || !Et(r.getServiceUuid(t), e.serviceUUID))
                continue;
            var i = r.getCharacteristics(t);
            if (!i)
                continue;
            var s = i.find(function (c) { return Et(r.getCharacteristicUuid(c), e.writeCharacteristicUUID); }), n = i.find(function (c) { return Et(r.getCharacteristicUuid(c), e.readCharacteristicUUID); }), o = i.find(function (c) { return Et(r.getCharacteristicUuid(c), e.flowControlCharacteristicUUID); });
            if (s && n && o)
                return { service: t, write: s, read: n, flowControl: o };
        }
    }
    catch (e_46_1) { e_46 = { error: e_46_1 }; }
    finally {
        try {
            if (_f && !_f.done && (_b = _d.return)) _b.call(_d);
        }
        finally { if (e_46) throw e_46.error; }
    }
} var ha = (function () {
    function class_17(r) {
        if (r === void 0) { r = {}; }
        J(this, "mtu"), J(this, "mtuPayloadOverhead"), J(this, "credit", 0), J(this, "creditWaitTimeout"), J(this, "sleep"), J(this, "now"), J(this, "writePromise", Promise.resolve());
        var e, t, i, s, n;
        var o = (e = r.initialMtu) != null ? e : Ie.initialMtu;
        this.mtu = o > 0 ? o : Ie.initialMtu;
        var c = (t = r.mtuPayloadOverhead) != null ? t : Ie.mtuPayloadOverhead;
        this.mtuPayloadOverhead = c >= 0 ? c : Ie.mtuPayloadOverhead, this.creditWaitTimeout = (i = r.creditWaitTimeout) != null ? i : Ie.creditWaitTimeout, this.sleep = (s = r.sleep) != null ? s : function (a) { return new Promise(function (u) { return setTimeout(u, a); }); }, this.now = (n = r.now) != null ? n : function () { return Date.now(); };
    }
    class_17.prototype.state = function () { return { mtu: this.mtu, payloadMtu: this.payloadMtu(), credit: this.credit }; };
    class_17.prototype.parseNotifyPacket = function (r) { if (r.length !== 0)
        switch ((console.log("[BLE FC] notify", Array.from(r)), r[0])) {
            case 1: {
                if (r.length >= 2) {
                    var e = r[1];
                    e > this.credit ? this.credit = e : this.credit += e, console.log("[BLE FC] credit:", this.credit);
                }
                break;
            }
            case 2: {
                if (r.length >= 3) {
                    var e = r[1] | r[2] << 8;
                    e > 0 && (this.mtu = e), console.log("[BLE FC] mtu:", this.mtu);
                }
                break;
            }
        } };
    class_17.prototype.onNotify = function (r) { this.parseNotifyPacket(r); };
    class_17.prototype.write = function (r, e) {
        return __awaiter(this, void 0, void 0, function () {
            var t;
            var _this = this;
            return __generator(this, function (_b) {
                t = this.writePromise.catch(function () { }).then(function () { return _this.writeUnlocked(r, e); });
                return [2, (this.writePromise = t, t)];
            });
        });
    };
    class_17.prototype.writeUnlocked = function (r, e) {
        return __awaiter(this, void 0, void 0, function () { var t, i, s; return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    t = 0;
                    _b.label = 1;
                case 1:
                    if (!(t < r.length)) return [3, 5];
                    return [4, this.waitForCredit()];
                case 2:
                    _b.sent();
                    i = this.payloadMtu();
                    this.credit -= 1;
                    s = r.slice(t, t + i);
                    console.log("[BLE FC] write chunk:", s.length, "credit:", this.credit);
                    return [4, e.writeChunk(s)];
                case 3:
                    _b.sent(), t += i;
                    _b.label = 4;
                case 4: return [3, 1];
                case 5: return [2];
            }
        }); });
    };
    class_17.prototype.payloadMtu = function () { var r = this.mtu - this.mtuPayloadOverhead; return r > 0 ? r : 1; };
    class_17.prototype.waitForCredit = function () {
        return __awaiter(this, void 0, void 0, function () { var r; return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    r = this.now();
                    _b.label = 1;
                case 1:
                    if (!(this.credit <= 0)) return [3, 4];
                    if (this.creditWaitTimeout > 0 && this.now() - r >= this.creditWaitTimeout)
                        throw new Error("Timeout waiting for BLE flow-control credit");
                    return [4, this.sleep(20)];
                case 2:
                    _b.sent();
                    _b.label = 3;
                case 3: return [3, 1];
                case 4: return [2];
            }
        }); });
    };
    return class_17;
}()); });
var Dn = y(function (ji) { ji.promiseFinally = function (r, e) { var t = function (s) { return (e(), s); }, i = function (s) { return (e(), Promise.reject(s)); }; return Promise.resolve(r).then(t, i); }; ji.toError = function (r) { return (r = typeof r == "function" ? r() : r, typeof r == "string" ? new Error(r) : r); }; });
var Ti = y(function (Ru, Bn) { var _b = Dn(), fa = _b.promiseFinally, pa = _b.toError; Bn.exports = (function () {
    function Ui() {
        this._id = null, this._delay = null;
    }
    Ui.set = function (e, t) { return new Ui().set(e, t); };
    Ui.wrap = function (e, t, i) { return new Ui().wrap(e, t, i); };
    Object.defineProperty(Ui.prototype, "id", {
        get: function () { return this._id; },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Ui.prototype, "delay", {
        get: function () { return this._delay; },
        enumerable: false,
        configurable: true
    });
    Ui.prototype.set = function (e, t) {
        var _this = this;
        if (t === void 0) { t = ""; }
        return new Promise(function (i, s) { _this.clear(); var n = t ? function () { return s(pa(t)); } : i; _this._id = setTimeout(n, e), _this._delay = e; });
    };
    Ui.prototype.wrap = function (e, t, i) {
        var _this = this;
        if (i === void 0) { i = ""; }
        var s = fa(e, function () { return _this.clear(); }), n = this.set(t, i);
        return Promise.race([s, n]);
    };
    Ui.prototype.clear = function () { this._id && clearTimeout(this._id); };
    return Ui;
}()); });
var In = y(function (_r) {
    "use strict";
    Object.defineProperty(_r, "__esModule", { value: !0 });
    _r.MiniAppDiscovery = void 0;
    var wa = qi(), va = gr();
    function ma(r) { var e = r.advertisData; if (e && !(e.byteLength < 8))
        return Array.from(new Uint8Array(e).slice(2, 8), function (i) { return i.toString(16).padStart(2, "0"); }).join(":").toUpperCase(); var t = r.deviceId; return t.includes(":") ? t.toUpperCase() : t.length === 12 ? t.match(/.{2}/g).join(":").toUpperCase() : t; }
    var Oi = (function () {
        function class_18(e, t) {
            var _this = this;
            Object.defineProperty(this, "api", { enumerable: !0, configurable: !0, writable: !0, value: e }), Object.defineProperty(this, "options", { enumerable: !0, configurable: !0, writable: !0, value: t }), Object.defineProperty(this, "scan", { enumerable: !0, configurable: !0, writable: !0, value: void 0 }), Object.defineProperty(this, "callback", { enumerable: !0, configurable: !0, writable: !0, value: void 0 }), e.onBluetoothDeviceFound(function (i) { return _this.deliver(i.devices); });
        }
        class_18.prototype.discovered = function (e) { this.callback = e; };
        class_18.prototype.deliver = function (e) {
            return __awaiter(this, void 0, void 0, function () {
                var t, i, s, _b;
                var _this = this;
                return __generator(this, function (_d) {
                    switch (_d.label) {
                        case 0:
                            t = this.scan, i = [];
                            t != null && t.found && e.length && (t.batch = i, t.found({ devices: e }), t.batch = []);
                            s = [];
                            e.forEach(function (n, o) { var c, a, u; var h = ((c = i[o]) === null || c === void 0 ? void 0 : c.name) || n.name || n.localName; !h && ((a = _this.options) === null || a === void 0 ? void 0 : a.allowNoName) === !1 || s.push(new va.JluetoothDevice({ origin: n, name: h || "Unknown", deviceId: n.deviceId, rssi: n.RSSI, mac: ((u = i[o]) === null || u === void 0 ? void 0 : u.macAddress) || ma(n), advertisData: n.advertisData })); });
                            _b = s.length && this.callback;
                            if (!_b) return [3, 2];
                            return [4, this.callback(s)];
                        case 1:
                            _b = (_d.sent());
                            _d.label = 2;
                        case 2:
                            _b;
                            return [2];
                    }
                });
            });
        };
        class_18.prototype.start = function (e) {
            var _this = this;
            var t = { batch: [] };
            return new Promise(function (i, s) { var n; var o = function (a, u) { _this.scan === t && (_this.scan = void 0), s(a), u(new Error("PSDK discovery setup failed")); }, c = __assign(__assign({}, _this.api), { openBluetoothAdapter: function (_b) {
                    var a = _b.success, u = _b.fail;
                    e().then(function () { return a({}); }, function (h) { return o(h, u); });
                }, onBluetoothDeviceFound: function (a) { t.found = a; }, offBluetoothDeviceFound: function () { t.found = void 0; }, startBluetoothDevicesDiscovery: function (_b) {
                    var a = _b.allowDuplicatesKey, u = _b.interval, h = _b.success, l = _b.fail;
                    _this.release(), _this.scan = t;
                    try {
                        _this.api.startBluetoothDevicesDiscovery({ allowDuplicatesKey: a, interval: u, success: function () { h({}), i(); }, fail: function (p) { return o(p, l); } });
                    }
                    catch (p) {
                        o(p, l);
                    }
                }, stopBluetoothDevicesDiscovery: function (_b) {
                    var a = _b.success;
                    return a({});
                } }); t.reader = (0, wa.createMiniAppALLBlue)({ api: c }).discover({ transport: "ble", filter: function (a) { return (t.batch.push(a), !1); } }).getReader(), (n = t.reader.closed) === null || n === void 0 || n.catch(function (a) { _this.scan === t && (_this.scan = void 0), s(a); }); });
        };
        class_18.prototype.stop = function () {
            return __awaiter(this, void 0, void 0, function () {
                var e, t;
                var _this = this;
                return __generator(this, function (_b) {
                    switch (_b.label) {
                        case 0:
                            e = this.scan;
                            return [4, new Promise(function (i, s) { _this.api.stopBluetoothDevicesDiscovery({ success: i, fail: s }); })];
                        case 1:
                            t = _b.sent();
                            return [2, (this.scan === e && this.release(), t)];
                    }
                });
            });
        };
        class_18.prototype.release = function () { var e = this.scan; this.scan = void 0, e && e.reader.cancel().catch(function () { }); };
        return class_18;
    }());
    _r.MiniAppDiscovery = Oi;
});
var Ri = y(function (_e) {
    "use strict";
    var ba = _e && _e.__importDefault || function (r) { return r && r.__esModule ? r : { default: r }; };
    Object.defineProperty(_e, "__esModule", { value: !0 });
    _e.MiniAppDiscovery = _e.MiniAppConnection = void 0;
    var Ln = qi(), Wi = gr(), ya = ba(Ti()), Le = (function (_super) {
        __extends(r, _super);
        function r(e) {
            var _this = this;
            _this = _super.call(this, String(e)) || this, Object.defineProperty(_this, "reason", { enumerable: !0, configurable: !0, writable: !0, value: e }), Object.setPrototypeOf(_this, r.prototype);
            return _this;
        }
        return r;
    }(Ln.IoError));
    function xi(r) {
        return __awaiter(this, void 0, void 0, function () { var e_47; return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    _b.trys.push([0, 2, , 3]);
                    return [4, r];
                case 1: return [2, _b.sent()];
                case 2:
                    e_47 = _b.sent();
                    throw e_47 instanceof Le ? e_47.reason : e_47;
                case 3: return [2];
            }
        }); });
    }
    var Ni = (function () {
        function class_19(e, t, i) {
            var _this = this;
            var s;
            Object.defineProperty(this, "api", { enumerable: !0, configurable: !0, writable: !0, value: e }), Object.defineProperty(this, "platform", { enumerable: !0, configurable: !0, writable: !0, value: t }), Object.defineProperty(this, "channel", { enumerable: !0, configurable: !0, writable: !0, value: void 0 }), Object.defineProperty(this, "writing", { enumerable: !0, configurable: !0, writable: !0, value: !1 }), Object.defineProperty(this, "flow", { enumerable: !0, configurable: !0, writable: !0, value: void 0 }), Object.defineProperty(this, "ready", { enumerable: !0, configurable: !0, writable: !0, value: void 0 }), Object.defineProperty(this, "state", { enumerable: !0, configurable: !0, writable: !0, value: "CONNECTED" }), Object.defineProperty(this, "packets", { enumerable: !0, configurable: !0, writable: !0, value: [] }), Object.defineProperty(this, "callback", { enumerable: !0, configurable: !0, writable: !0, value: void 0 }), Object.defineProperty(this, "device", { enumerable: !0, configurable: !0, writable: !0, value: void 0 }), Object.defineProperty(this, "pair", { enumerable: !0, configurable: !0, writable: !0, value: void 0 }), Object.defineProperty(this, "negotiatedMtu", { enumerable: !0, configurable: !0, writable: !0, value: void 0 }), this.device = i.device, this.pair = i.scpair, this.negotiatedMtu = i.negotiatedMtu, !((s = i.flowControl) === null || s === void 0) && s.enabled && this.pair.flowControl && (this.flow = new Wi.BleFlowControlWriter(i.flowControl)), this.channel = this.createChannel(), e.onBLECharacteristicValueChange(function (n) { var o = _this.receive(n.characteristicId, n.value); if (_this.platform !== "uniapp")
                return o; }), e.onBLEConnectionStateChange(function (n) { _this.state = n.connected ? "CONNECTED" : "DISCONNECTED"; }), this.ready = this.subscribe(), this.ready.catch(function () { });
        }
        class_19.prototype.createChannel = function () {
            var _this = this;
            var _b = this.pair, e = _b.service, t = _b.write, i = _b.read, s = _b.flowControl, n = { writeBLECharacteristicValue: function (c) { _this.api.writeBLECharacteristicValue(__assign(__assign({}, c), { success: function (a) { return a.errMsg.indexOf("ok") === -1 ? c.fail(new Le(a.errMsg)) : c.success({}); }, fail: function (a) { return c.fail(new Le(a)); } })); }, notifyBLECharacteristicValueChange: function (c) { _this.api.notifyBLECharacteristicValueChange(__assign(__assign({}, c), { success: function () { return c.success({}); }, fail: function (a) { return c.fail(new Le(a)); } })); }, closeBLEConnection: function (c) { _this.api.closeBLEConnection(__assign(__assign({}, c), { success: function () { return c.success({}); }, fail: function (a) { return c.fail(new Le(a)); } })); } };
            return new Ln.MiniAppBleChannel(n, this.device.deviceId, { transport: "ble", deviceId: this.device.deviceId, writeWithResponse: !1, ringCapacity: 1 }, { serviceId: e.uuid, write: { uuid: t.uuid, properties: { write: !0 } }, input: i && { uuid: i.uuid, properties: { notify: !0 } }, flow: this.platform === "uniapp" && s ? { uuid: s.uuid, properties: { notify: !0 } } : void 0, ivt: !1 }, this.negotiatedMtu > 0);
        };
        class_19.prototype.subscribe = function () {
            return __awaiter(this, void 0, void 0, function () {
                var e, t, _b;
                var _this = this;
                return __generator(this, function (_d) {
                    switch (_d.label) {
                        case 0:
                            t = this.negotiatedMtu !== void 0 && this.negotiatedMtu > 0 ? this.negotiatedMtu : 0;
                            return [4, xi(this.channel.start(t, function (i) { return i(); }))];
                        case 1:
                            _d.sent();
                            _b = this.pair.flowControl && (this.platform !== "uniapp" || ((e = this.pair.read) === null || e === void 0 ? void 0 : e.uuid) === this.pair.flowControl.uuid);
                            if (!_b) return [3, 3];
                            return [4, new Promise(function (i, s) { return _this.api.notifyBLECharacteristicValueChange(__assign(__assign({}, _this.address(_this.pair.flowControl.uuid)), { state: !0, success: function () { return i(); }, fail: s })); })];
                        case 2:
                            _b = (_d.sent());
                            _d.label = 3;
                        case 3:
                            _b;
                            return [2];
                    }
                });
            });
        };
        class_19.prototype.address = function (e) { return { deviceId: this.device.deviceId, serviceId: this.pair.service.uuid, characteristicId: e }; };
        class_19.prototype.receive = function (e, t) {
            return __awaiter(this, void 0, void 0, function () { var i, _b, _d, _f; return __generator(this, function (_g) {
                switch (_g.label) {
                    case 0:
                        if (!this.pair)
                            return [2];
                        i = new Uint8Array(t);
                        if (e && this.flow && (0, Wi.isBleUuidMatch)(e, this.pair.flowControl.uuid)) {
                            this.flow.onNotify(i);
                            return [2];
                        }
                        _b = !this.pair.read || e && !(0, Wi.isBleUuidMatch)(e, this.pair.read.uuid);
                        if (_b) return [3, 5];
                        _d = this.callback;
                        if (!_d) return [3, 4];
                        if (!(this.platform === "uniapp")) return [3, 1];
                        _f = this.callback(i);
                        return [3, 3];
                    case 1: return [4, this.callback(i)];
                    case 2:
                        _f = _g.sent();
                        _g.label = 3;
                    case 3:
                        _d = (_f);
                        _g.label = 4;
                    case 4:
                        _b = (_d, this.packets.push(i));
                        _g.label = 5;
                    case 5:
                        _b;
                        return [2];
                }
            }); });
        };
        class_19.prototype.notify = function (e) { this.callback = e; };
        class_19.prototype.origin = function () { return this.device; };
        class_19.prototype.connectionState = function () { return this.state; };
        class_19.prototype.deviceName = function () { return this.device.localName || this.device.name || "NONE"; };
        class_19.prototype.canRead = function () { return this.pair.read != null; };
        class_19.prototype.flush = function () { this.packets.length = 0; };
        class_19.prototype.read = function (e) {
            return __awaiter(this, void 0, void 0, function () {
                var t, i, s;
                var _this = this;
                return __generator(this, function (_b) {
                    switch (_b.label) {
                        case 0:
                            if (this.flush(), !this.canRead())
                                throw "the connect device not support read operation: service id: [".concat(this.pair.service.uuid, "]");
                            return [4, new Promise(function (n, o) { return _this.api.readBLECharacteristicValue(__assign(__assign({}, _this.address(_this.pair.read.uuid)), { success: function (c) { return c.errMsg.indexOf("ok") === -1 ? o(c.errMsg) : n(); }, fail: o })); })];
                        case 1:
                            _b.sent();
                            i = (t = e == null ? void 0 : e.timeout) !== null && t !== void 0 ? t : 5e3, s = Date.now();
                            _b.label = 2;
                        case 2:
                            if (Date.now() - s > i)
                                return [2, new Uint8Array];
                            if (this.packets.length)
                                return [2, new Uint8Array(this.packets.pop())];
                            return [4, ya.default.set(100)];
                        case 3:
                            _b.sent();
                            _b.label = 4;
                        case 4: return [3, 2];
                        case 5: return [2];
                    }
                });
            });
        };
        class_19.prototype.write = function (e) {
            return __awaiter(this, void 0, void 0, function () {
                var _b;
                var _this = this;
                return __generator(this, function (_d) {
                    switch (_d.label) {
                        case 0:
                            _b = (this.flow || this.platform === "uniapp");
                            if (!_b) return [3, 2];
                            return [4, this.ready];
                        case 1:
                            _b = (_d.sent());
                            _d.label = 2;
                        case 2: return [2, (_b, this.flow ? this.flow.write(e, { writeChunk: function (t) { return _this.writePacket(t); } }) : this.writePacket(e))];
                    }
                });
            });
        };
        class_19.prototype.writePacket = function (e) {
            return __awaiter(this, void 0, void 0, function () {
                var t;
                var _this = this;
                return __generator(this, function (_b) {
                    switch (_b.label) {
                        case 0:
                            t = this.platform === "uniapp" ? Uint8Array.from(e) : new Uint8Array(e.buffer);
                            if (!(!this.writing && t.length && t.length <= this.channel.maxPacketSize)) return [3, 4];
                            this.writing = !0;
                            _b.label = 1;
                        case 1:
                            _b.trys.push([1, , 3, 4]);
                            return [4, xi(this.channel.write(t, { mode: "single-packet" }))];
                        case 2: return [2, _b.sent()];
                        case 3:
                            this.writing = !1;
                            return [7];
                        case 4: return [4, Promise.resolve()];
                        case 5:
                            _b.sent();
                            return [4, new Promise(function (i, s) { return _this.api.writeBLECharacteristicValue(__assign(__assign({}, _this.address(_this.pair.write.uuid)), { writeType: "writeNoResponse", value: t.buffer, success: function (n) { return n.errMsg.indexOf("ok") === -1 ? s(n.errMsg) : i(); }, fail: s })); })];
                        case 6:
                            _b.sent();
                            return [2];
                    }
                });
            });
        };
        class_19.prototype.disconnect = function () {
            return __awaiter(this, void 0, void 0, function () { var e_48; return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        _b.trys.push([0, 3, , 4]);
                        return [4, Promise.resolve()];
                    case 1:
                        _b.sent();
                        return [4, xi(this.channel.close())];
                    case 2:
                        _b.sent();
                        return [3, 4];
                    case 3:
                        e_48 = _b.sent();
                        throw this.channel = this.createChannel(), e_48;
                    case 4:
                        this.state = "DISCONNECTED", this.device = null, this.pair = null;
                        return [2];
                }
            }); });
        };
        return class_19;
    }());
    _e.MiniAppConnection = Ni;
    var ga = In();
    Object.defineProperty(_e, "MiniAppDiscovery", { enumerable: !0, get: function () { return ga.MiniAppDiscovery; } });
});
var _a = {};
$n(_a, { WechatBleBluetooth: function () { return Fi; }, WechatBleConnectedDevice: function () { return Pt; } });
module.exports = Gn(_a);
var qn = At(Ri());
var Pt = (function () {
    function Pt(e) {
        d(this, "connection");
        this.connection = new qn.MiniAppConnection(wx, "wechat", e);
    }
    Pt.prototype.notify = function (e) { this.connection.notify(e); };
    Pt.prototype.origin = function () { return this.connection.origin(); };
    Pt.prototype.connectionState = function () { return this.connection.connectionState(); };
    Pt.prototype.deviceName = function () { return this.connection.deviceName(); };
    Pt.prototype.disconnect = function () { return this.connection.disconnect(); };
    Pt.prototype.canRead = function () { return this.connection.canRead(); };
    Pt.prototype.read = function (e) { return this.connection.read(e); };
    Pt.prototype.write = function (e) { return this.connection.write(e); };
    Pt.prototype.flush = function () { this.connection.flush(); };
    return Pt;
}());
var Un = At(Ri()), Ee = At(gr()), qe = At(Ti());
var jn = 247, Fi = (function () {
    function class_20(e) {
        d(this, "options");
        d(this, "discovery");
        d(this, "connectedDevice");
        this.options = e, this.discovery = new Un.MiniAppDiscovery(wx, e);
    }
    class_20.prototype.isDiscovery = function () {
        return __awaiter(this, void 0, void 0, function () { return __generator(this, function (_b) {
            switch (_b.label) {
                case 0: return [4, this.bluetoothAdapterState()];
                case 1: return [2, (_b.sent()).discovering || !1];
            }
        }); });
    };
    class_20.prototype.isConnected = function () { return this.connectedDevice ? this.connectedDevice.connectionState() === "CONNECTED" : !1; };
    class_20.prototype.bluetoothAdapterState = function () { return new Promise(function (e, t) { wx.getBluetoothAdapterState({ success: function (i) { return e(i); }, fail: function (i) { return t(i); } }); }); };
    class_20.prototype.connect = function (e, t) {
        return __awaiter(this, void 0, void 0, function () { var u, h, i, s, n, o, c, a; return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    if (!this.isConnected()) return [3, 2];
                    if (!((u = t == null ? void 0 : t.autoSwitchDevice) != null && u))
                        return [2, this.connectedDevice];
                    return [4, this.connectedDevice.disconnect()];
                case 1:
                    _b.sent();
                    _b.label = 2;
                case 2:
                    i = e.origin;
                    return [4, this.stopDiscovery().catch(function () { })];
                case 3:
                    _b.sent();
                    return [4, qe.default.set(300)];
                case 4:
                    _b.sent();
                    return [4, this.createBLEConnectionWithRetry({ deviceId: i.deviceId, timeout: t == null ? void 0 : t.timeout })];
                case 5:
                    _b.sent();
                    return [4, qe.default.set(500)];
                case 6:
                    _b.sent();
                    return [4, this.setBLEMTU(i.deviceId)];
                case 7:
                    s = _b.sent();
                    return [4, this.getBLEDeviceServices({ deviceId: i.deviceId })];
                case 8:
                    n = _b.sent();
                    return [4, this.findSCPair({ deviceId: i.deviceId, services: n })];
                case 9:
                    o = _b.sent();
                    if (!o)
                        return [2, Promise.reject("Can not get write characteristic by device: ".concat(e.name))];
                    c = (h = this.options) == null ? void 0 : h.flowControl;
                    c != null && c.enabled && s > 0 && (c = __assign(__assign({}, c), { initialMtu: s }));
                    a = { device: i, scpair: o, flowControl: c, negotiatedMtu: s };
                    this.connectedDevice = new Pt(a);
                    return [4, this.stopDiscovery().catch(function () { })];
                case 10: return [2, (_b.sent(), Promise.resolve(this.connectedDevice))];
            }
        }); });
    };
    class_20.prototype.discovered = function (e) { this.discovery.discovered(e); };
    class_20.prototype.startDiscovery = function () {
        return __awaiter(this, void 0, void 0, function () {
            var _this = this;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0: return [4, this.requestLocation()];
                    case 1:
                        _b.sent();
                        return [4, this.closeBluetoothAdapter()];
                    case 2:
                        _b.sent();
                        return [4, qe.default.set(300)];
                    case 3: return [2, (_b.sent(), this.discovery.start(function () { return __awaiter(_this, void 0, void 0, function () { var e, _b, _d; return __generator(this, function (_f) {
                            switch (_f.label) {
                                case 0: return [4, this.openBluetoothAdapter()];
                                case 1:
                                    _f.sent();
                                    return [4, this.bluetoothAdapterState()];
                                case 2:
                                    e = _f.sent();
                                    _b = e.available;
                                    if (_b) return [3, 4];
                                    return [4, qe.default.set(500)];
                                case 3:
                                    _b = (_f.sent());
                                    _f.label = 4;
                                case 4:
                                    _b;
                                    _d = e.discovering;
                                    if (!_d) return [3, 7];
                                    return [4, this.stopDiscovery()];
                                case 5:
                                    _f.sent();
                                    return [4, qe.default.set(500)];
                                case 6:
                                    _d = (_f.sent());
                                    _f.label = 7;
                                case 7:
                                    _d;
                                    return [2];
                            }
                        }); }); }))];
                }
            });
        });
    };
    class_20.prototype.stopDiscovery = function () { return this.discovery.stop(); };
    class_20.prototype.openBluetoothAdapter = function () {
        return __awaiter(this, void 0, void 0, function () { return __generator(this, function (_b) {
            return [2, new Promise(function (e, t) { wx.openBluetoothAdapter({ success: function (i) { if (i.errMsg && i.errMsg.indexOf("ok") == -1) {
                        t(i);
                        return;
                    } e(); }, fail: function (i) { return t(i); } }); })];
        }); });
    };
    class_20.prototype.closeBluetoothAdapter = function () {
        return __awaiter(this, void 0, void 0, function () { return __generator(this, function (_b) {
            return [2, new Promise(function (e, t) { wx.closeBluetoothAdapter({ success: function (i) { if (i.errMsg && i.errMsg.indexOf("ok") == -1) {
                        t(i);
                        return;
                    } e(); }, fail: function (i) { return t(i); } }); })];
        }); });
    };
    class_20.prototype.createBLEConnection = function (e) {
        return __awaiter(this, void 0, void 0, function () { return __generator(this, function (_b) {
            return [2, new Promise(function (t, i) { wx.createBLEConnection({ deviceId: e.deviceId, timeout: e.timeout, success: function () { return t(); }, fail: function (s) { return i(s); } }); })];
        }); });
    };
    class_20.prototype.createBLEConnectionWithRetry = function (e) {
        return __awaiter(this, void 0, void 0, function () { var t, i, s_9; return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    i = 0;
                    _b.label = 1;
                case 1:
                    if (!(i < 3)) return [3, 8];
                    _b.label = 2;
                case 2:
                    _b.trys.push([2, 4, , 7]);
                    return [4, this.createBLEConnection(e)];
                case 3:
                    _b.sent();
                    return [2];
                case 4:
                    s_9 = _b.sent();
                    if (t = s_9, i === 2)
                        throw s_9;
                    console.log("[BLE] createBLEConnection failed, retry ".concat(i + 1, "/2"), s_9);
                    return [4, this.closeBLEConnection(e.deviceId)];
                case 5:
                    _b.sent();
                    return [4, qe.default.set(500)];
                case 6:
                    _b.sent();
                    return [3, 7];
                case 7:
                    i += 1;
                    return [3, 1];
                case 8: throw t;
            }
        }); });
    };
    class_20.prototype.closeBLEConnection = function (e) {
        return __awaiter(this, void 0, void 0, function () { return __generator(this, function (_b) {
            switch (_b.label) {
                case 0: return [4, new Promise(function (t) { wx.closeBLEConnection({ deviceId: e, success: function () { return t(); }, fail: function () { return t(); } }); })];
                case 1:
                    _b.sent();
                    return [2];
            }
        }); });
    };
    class_20.prototype.setBLEMTU = function (e) {
        return __awaiter(this, void 0, void 0, function () { return __generator(this, function (_b) {
            try {
                if (String(wx.getSystemInfoSync().platform).toLowerCase() !== "android")
                    return [2, 0];
            }
            catch (t) {
                return [2, 0];
            }
            return [2, typeof wx.setBLEMTU != "function" ? 0 : new Promise(function (t) { wx.setBLEMTU({ deviceId: e, mtu: jn, success: function () { return t(jn); }, fail: function (i) { console.warn("[BLE] setBLEMTU failed; using default MTU", i), t(0); } }); })];
        }); });
    };
    class_20.prototype.getBLEDeviceServices = function (e) {
        return __awaiter(this, void 0, void 0, function () { return __generator(this, function (_b) {
            return [2, new Promise(function (t, i) { wx.getBLEDeviceServices({ deviceId: e.deviceId, success: function (s) { if (s.errMsg.indexOf("ok") == -1) {
                        i(s.errMsg);
                        return;
                    } t(s.services); }, fail: function (s) { return i(s); } }); })];
        }); });
    };
    class_20.prototype.getBLEDeviceCharacteristics = function (e) {
        return __awaiter(this, void 0, void 0, function () { return __generator(this, function (_b) {
            return [2, new Promise(function (t, i) { wx.getBLEDeviceCharacteristics({ deviceId: e.deviceId, serviceId: e.serviceId, success: function (s) { if (s.errMsg.indexOf("ok") == -1) {
                        i(s.errMsg);
                        return;
                    } t(s.characteristics); }, fail: function (s) { return i(s); } }); })];
        }); });
    };
    class_20.prototype.requestLocation = function () {
        return __awaiter(this, void 0, void 0, function () { return __generator(this, function (_b) {
            return [2, new Promise(function (e, t) { wx.getLocation({ success: function () { return e(); }, fail: function (i) { return t(i); } }); })];
        }); });
    };
    class_20.prototype.findSCPair = function (e) {
        return __awaiter(this, void 0, void 0, function () {
            var i, s, n, o, c, a, u, h, l, p, m, g, t, _b, _d, v, f, e_49_1, _f, _g, v, f, w, b, f_1, f_1_1, _, f_2, f_2_1, _, _h, _j, v, w, _k, _l, v, f, w, b, _m, _p, v, w;
            var e_49, _q, e_50, _u, e_51, _v, e_52, _w, e_53, _x, e_54, _y, e_55, _z;
            var _this = this;
            return __generator(this, function (_0) {
                switch (_0.label) {
                    case 0:
                        t = new Map;
                        _0.label = 1;
                    case 1:
                        _0.trys.push([1, 6, 7, 8]);
                        _b = __values(e.services), _d = _b.next();
                        _0.label = 2;
                    case 2:
                        if (!!_d.done) return [3, 5];
                        v = _d.value;
                        return [4, this.getBLEDeviceCharacteristics({ deviceId: e.deviceId, serviceId: v.uuid })];
                    case 3:
                        f = _0.sent();
                        t.set(v.uuid, f);
                        _0.label = 4;
                    case 4:
                        _d = _b.next();
                        return [3, 2];
                    case 5: return [3, 8];
                    case 6:
                        e_49_1 = _0.sent();
                        e_49 = { error: e_49_1 };
                        return [3, 8];
                    case 7:
                        try {
                            if (_d && !_d.done && (_q = _b.return)) _q.call(_b);
                        }
                        finally { if (e_49) throw e_49.error; }
                        return [7];
                    case 8:
                        if ((s = (i = this.options) == null ? void 0 : i.flowControl) != null && s.enabled)
                            return [2, (0, Ee.findBleFlowControlCharacteristics)({ services: e.services, flowControlOptions: this.options.flowControl, isServiceAllowed: function (v) { var f; return Ee.TBluetoothHelpers.isAllowServices(v.uuid, (f = _this.options) == null ? void 0 : f.allowServices); }, getServiceUuid: function (v) { return v.uuid; }, getCharacteristics: function (v) { return t.get(v.uuid); }, getCharacteristicUuid: function (v) { return v.uuid; } })];
                        if ((n = this.options) != null && n.allowedWriteCharacteristic && ((o = this.options) != null && o.allowedReadCharacteristic))
                            try {
                                for (_f = __values(e.services), _g = _f.next(); !_g.done; _g = _f.next()) {
                                    v = _g.value;
                                    if (!Ee.TBluetoothHelpers.isAllowServices(v.uuid, (c = this.options) == null ? void 0 : c.allowServices))
                                        continue;
                                    f = t.get(v.uuid), w = null, b = null;
                                    try {
                                        for (f_1 = (e_51 = void 0, __values(f)), f_1_1 = f_1.next(); !f_1_1.done; f_1_1 = f_1.next()) {
                                            _ = f_1_1.value;
                                            ((a = this.options) == null ? void 0 : a.allowedWriteCharacteristic.toLowerCase()) == _.uuid.toLowerCase() && (w = _);
                                        }
                                    }
                                    catch (e_51_1) { e_51 = { error: e_51_1 }; }
                                    finally {
                                        try {
                                            if (f_1_1 && !f_1_1.done && (_v = f_1.return)) _v.call(f_1);
                                        }
                                        finally { if (e_51) throw e_51.error; }
                                    }
                                    try {
                                        for (f_2 = (e_52 = void 0, __values(f)), f_2_1 = f_2.next(); !f_2_1.done; f_2_1 = f_2.next()) {
                                            _ = f_2_1.value;
                                            ((u = this.options) == null ? void 0 : u.allowedReadCharacteristic.toLowerCase()) == _.uuid.toLowerCase() && (b = _);
                                        }
                                    }
                                    catch (e_52_1) { e_52 = { error: e_52_1 }; }
                                    finally {
                                        try {
                                            if (f_2_1 && !f_2_1.done && (_w = f_2.return)) _w.call(f_2);
                                        }
                                        finally { if (e_52) throw e_52.error; }
                                    }
                                    if (w != null && b != null)
                                        return [2, { service: v, write: w, read: b }];
                                }
                            }
                            catch (e_50_1) { e_50 = { error: e_50_1 }; }
                            finally {
                                try {
                                    if (_g && !_g.done && (_u = _f.return)) _u.call(_f);
                                }
                                finally { if (e_50) throw e_50.error; }
                            }
                        try {
                            for (_h = __values(e.services), _j = _h.next(); !_j.done; _j = _h.next()) {
                                v = _j.value;
                                if (!Ee.TBluetoothHelpers.isAllowServices(v.uuid, (h = this.options) == null ? void 0 : h.allowServices))
                                    continue;
                                w = t.get(v.uuid).find(function (b) { var _ = b.properties; return _.write && _.notify; });
                                if (w)
                                    return [2, { service: v, write: w, read: w }];
                            }
                        }
                        catch (e_53_1) { e_53 = { error: e_53_1 }; }
                        finally {
                            try {
                                if (_j && !_j.done && (_x = _h.return)) _x.call(_h);
                            }
                            finally { if (e_53) throw e_53.error; }
                        }
                        if ((p = (l = this.options) == null ? void 0 : l.allowDetectDifferentCharacteristic) == null || p)
                            try {
                                for (_k = __values(e.services), _l = _k.next(); !_l.done; _l = _k.next()) {
                                    v = _l.value;
                                    if (!Ee.TBluetoothHelpers.isAllowServices(v.uuid, (m = this.options) == null ? void 0 : m.allowServices))
                                        continue;
                                    f = t.get(v.uuid), w = f.find(function (_) { return _.properties.write; }), b = f.find(function (_) { return _.properties.notify; });
                                    if (w && b)
                                        return [2, { service: v, write: w, read: b }];
                                }
                            }
                            catch (e_54_1) { e_54 = { error: e_54_1 }; }
                            finally {
                                try {
                                    if (_l && !_l.done && (_y = _k.return)) _y.call(_k);
                                }
                                finally { if (e_54) throw e_54.error; }
                            }
                        else
                            try {
                                for (_m = __values(e.services), _p = _m.next(); !_p.done; _p = _m.next()) {
                                    v = _p.value;
                                    if (!Ee.TBluetoothHelpers.isAllowServices(v.uuid, (g = this.options) == null ? void 0 : g.allowServices))
                                        continue;
                                    w = t.get(v.uuid).find(function (b) { return b.properties.write; });
                                    if (w)
                                        return [2, { service: v, write: w }];
                                }
                            }
                            catch (e_55_1) { e_55 = { error: e_55_1 }; }
                            finally {
                                try {
                                    if (_p && !_p.done && (_z = _m.return)) _z.call(_m);
                                }
                                finally { if (e_55) throw e_55.error; }
                            }
                        return [2];
                }
            });
        });
    };
    return class_20;
}());
